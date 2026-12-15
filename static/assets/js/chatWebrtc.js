window.ChatRTC = (() => {
  const ICE = { iceServers: [{ urls: "stun:stun.l.google.com:19302" }] };
  let sendWs = () => {};
  let getSelfName = () => "";

  let inVc = false;
  let vcStream = null;
  let vcScreenStream = null;
  let camOn = false;
  let screenOn = false;
  let muted = false;
  const vcPeersMap = new Map(); // connId -> RTCPeerConnection
  const remoteStreams = new Map(); // connId -> MediaStream
  let latestVcPeers = [];

  // 1-on-1 call state
  let activeCallPeer = null;
  let callPc = null;
  let callStream = null;
  let callScreenStream = null;
  let callCam = false;

  function init(opts) {
    sendWs = opts.sendWs;
    getSelfName = opts.getSelfName;
  }

  function playRing() {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(660, ctx.currentTime);
      osc.frequency.setValueAtTime(880, ctx.currentTime + 0.15);
      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.45);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.45);
    } catch {}
  }

  function attachVideoToTile(tile, stream, isSelf) {
    if (!tile || !stream) return;
    const hasVideo = stream.getVideoTracks().some((t) => t.readyState === "live" && t.enabled);
    if (!hasVideo && !isSelf) return;
    let vid = tile.querySelector("video");
    if (!vid) {
      vid = document.createElement("video");
      vid.autoplay = true;
      vid.playsInline = true;
      vid.setAttribute("playsinline", "");
      tile.prepend(vid);
    }
    vid.muted = isSelf;
    if (isSelf) vid.style.transform = "scaleX(-1)";
    if (vid.srcObject !== stream) vid.srcObject = stream;
    vid.play().catch(() => {});
  }

  function syncVcMiniBar() {
    const topBtn = document.getElementById("btn-open-vc");
    if (topBtn) topBtn.classList.toggle("vc-connected-btn", inVc);

    let bar = document.getElementById("vc-mini-bar");
    if (!inVc) {
      bar?.remove();
      return;
    }
    if (!bar) {
      bar = document.createElement("div");
      bar.id = "vc-mini-bar";
      bar.className = "vc-mini-bar";
      document.body.appendChild(bar);
    }
    const count = latestVcPeers.length || 1;
    bar.innerHTML = `
      <div class="vc-mini-info">
        <span class="vc-mini-dot"></span>
        <div>
          <strong>Voice Connected</strong>
          <small>${count} in channel${camOn ? " • Cam On" : ""}${muted ? " • Muted" : ""}</small>
        </div>
      </div>
      <div class="vc-mini-actions">
        <button type="button" id="vc-mini-mute" class="circle-icon-btn" title="${muted ? "Unmute" : "Mute"}"><i class="fa-solid ${muted ? "fa-microphone-slash" : "fa-microphone"}"></i></button>
        <button type="button" id="vc-mini-cam" class="circle-icon-btn" title="${camOn ? "Camera Off" : "Camera On"}"><i class="fa-solid ${camOn ? "fa-video" : "fa-video-slash"}"></i></button>
        <button type="button" id="vc-mini-open" class="circle-icon-btn" title="Open VC Window"><i class="fa-solid fa-up-right-and-down-left-from-center"></i></button>
        <button type="button" id="vc-mini-leave" class="circle-icon-btn danger" title="Leave VC"><i class="fa-solid fa-phone-slash"></i></button>
      </div>`;

    bar.querySelector("#vc-mini-mute").addEventListener("click", () => toggleVcMute());
    bar.querySelector("#vc-mini-cam").addEventListener("click", () => toggleVcCam());
    bar.querySelector("#vc-mini-open").addEventListener("click", () => {
      document.getElementById("btn-open-vc")?.click();
    });
    bar.querySelector("#vc-mini-leave").addEventListener("click", () => {
      leaveVc();
      const vcBox = document.getElementById("vc-content");
      if (vcBox && !vcBox.closest(".modal-card").classList.contains("hidden")) renderVcModal(vcBox);
    });
  }

  // --- VC CHANNEL UI ---
  function updateVcPeers(peers) {
    latestVcPeers = peers || [];
    const pill = document.getElementById("vc-count-pill");
    if (pill) pill.textContent = String(latestVcPeers.length);
    const vcBox = document.getElementById("vc-content");
    if (vcBox && !vcBox.closest(".modal-card").classList.contains("hidden")) {
      renderVcModal(vcBox);
    }
    if (inVc) {
      for (const p of latestVcPeers) {
        if (p.username !== getSelfName() && !vcPeersMap.has(p.connId)) {
          createVcPeer(p.connId, true);
        }
      }
    }
    syncVcMiniBar();
  }

  async function ensureVcAudio() {
    if (!vcStream) {
      try {
        vcStream = await navigator.mediaDevices.getUserMedia({ audio: true, video: camOn });
      } catch {
        vcStream = new MediaStream();
      }
    }
  }

  async function renegotiateVcPeer(connId, pc) {
    try {
      const offer = await pc.createOffer();
      await pc.setLocalDescription(offer);
      sendWs({ type: "rtc_signal", toConnId: connId, context: "vc", signal: { sdp: pc.localDescription } });
    } catch {}
  }

  async function createVcPeer(connId, initiator) {
    if (vcPeersMap.has(connId)) return vcPeersMap.get(connId);
    const pc = new RTCPeerConnection(ICE);
    vcPeersMap.set(connId, pc);
    if (vcStream) vcStream.getTracks().forEach((t) => pc.addTrack(t, vcStream));
    if (vcScreenStream) vcScreenStream.getTracks().forEach((t) => pc.addTrack(t, vcScreenStream));

    pc.onicecandidate = (e) => {
      if (e.candidate) sendWs({ type: "rtc_signal", toConnId: connId, context: "vc", signal: { candidate: e.candidate } });
    };
    pc.ontrack = (e) => {
      const stream = e.streams[0] || new MediaStream([e.track]);
      remoteStreams.set(connId, stream);
      const tile = document.getElementById(`vc-tile-${connId}`);
      if (tile) attachVideoToTile(tile, stream, false);
    };
    if (initiator) {
      await renegotiateVcPeer(connId, pc);
    }
    return pc;
  }

  function toggleVcMute() {
    muted = !muted;
    if (vcStream) vcStream.getAudioTracks().forEach((t) => (t.enabled = !muted));
    sendWs({ type: "vc_state", cam: camOn, screen: screenOn, muted });
    syncVcMiniBar();
    const vcBox = document.getElementById("vc-content");
    if (vcBox && !vcBox.closest(".modal-card").classList.contains("hidden")) renderVcModal(vcBox);
  }

  async function toggleVcCam() {
    await ensureVcAudio();
    camOn = !camOn;
    if (camOn) {
      try {
        const camStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" } });
        const track = camStream.getVideoTracks()[0];
        if (track) {
          vcStream.addTrack(track);
          for (const [cid, pc] of vcPeersMap) {
            pc.addTrack(track, vcStream);
            await renegotiateVcPeer(cid, pc);
          }
        }
      } catch {
        camOn = false;
      }
    } else if (vcStream) {
      vcStream.getVideoTracks().forEach((t) => {
        t.stop();
        vcStream.removeTrack(t);
      });
    }
    sendWs({ type: "vc_state", cam: camOn, screen: screenOn, muted });
    syncVcMiniBar();
    const vcBox = document.getElementById("vc-content");
    if (vcBox && !vcBox.closest(".modal-card").classList.contains("hidden")) renderVcModal(vcBox);
  }

  function renderVcModal(container) {
    const selfName = getSelfName();
    container.innerHTML = `
      <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
        <button type="button" id="vc-join-btn" class="circle-pill-btn primary-btn">${inVc ? "Leave VC" : "Join Voice Channel"}</button>
        <button type="button" id="vc-mute-btn" class="circle-pill-btn ${inVc ? "" : "hidden"}">${muted ? "Unmute Mic" : "Mute Mic"}</button>
        <button type="button" id="vc-cam-btn" class="circle-pill-btn ${inVc ? "" : "hidden"}">${camOn ? "Camera Off" : "Camera On"}</button>
        <button type="button" id="vc-screen-btn" class="circle-pill-btn ${inVc ? "" : "hidden"}">${screenOn ? "Stop Share" : "Screen Share"}</button>
      </div>
      <div class="vc-grid" id="vc-grid">
        ${latestVcPeers.map((p) => `<div class="vc-tile" id="vc-tile-${p.connId}"><span class="vc-label">${p.username} ${p.cam ? "📷" : ""} ${p.screen ? "🖥️" : ""} ${p.muted ? "🔇" : ""}</span></div>`).join("") || "<p style='color:var(--text-muted)'>No one in VC right now. Join to talk, share camera, or screen share!</p>"}
      </div>`;

    // Re-attach live streams after DOM rebuild so camera/screen never turn black
    for (const p of latestVcPeers) {
      const tile = container.querySelector(`#vc-tile-${p.connId}`);
      if (!tile) continue;
      if (p.username === selfName) {
        if (camOn && vcStream && vcStream.getVideoTracks().length) {
          attachVideoToTile(tile, vcStream, true);
        } else if (screenOn && vcScreenStream) {
          attachVideoToTile(tile, vcScreenStream, true);
        }
      } else {
        const rs = remoteStreams.get(p.connId);
        if (rs) attachVideoToTile(tile, rs, false);
      }
    }

    container.querySelector("#vc-join-btn").addEventListener("click", async () => {
      if (inVc) {
        leaveVc();
      } else {
        await ensureVcAudio();
        inVc = true;
        sendWs({ type: "vc_join", cam: camOn, screen: screenOn, muted });
      }
      syncVcMiniBar();
      renderVcModal(container);
    });

    container.querySelector("#vc-mute-btn")?.addEventListener("click", () => toggleVcMute());
    container.querySelector("#vc-cam-btn")?.addEventListener("click", () => toggleVcCam());

    container.querySelector("#vc-screen-btn")?.addEventListener("click", async () => {
      if (!screenOn) {
        try {
          vcScreenStream = await navigator.mediaDevices.getDisplayMedia({ video: true, audio: true });
          screenOn = true;
          for (const [cid, pc] of vcPeersMap) {
            vcScreenStream.getTracks().forEach((t) => pc.addTrack(t, vcScreenStream));
            await renegotiateVcPeer(cid, pc);
          }
          vcScreenStream.getVideoTracks()[0].onended = () => {
            screenOn = false;
            sendWs({ type: "vc_state", cam: camOn, screen: false, muted });
            syncVcMiniBar();
            renderVcModal(container);
          };
        } catch {
          screenOn = false;
        }
      } else {
        vcScreenStream?.getTracks().forEach((t) => t.stop());
        vcScreenStream = null;
        screenOn = false;
      }
      sendWs({ type: "vc_state", cam: camOn, screen: screenOn, muted });
      syncVcMiniBar();
      renderVcModal(container);
    });
  }

  function leaveVc() {
    inVc = false;
    camOn = false;
    screenOn = false;
    vcStream?.getTracks().forEach((t) => t.stop());
    vcScreenStream?.getTracks().forEach((t) => t.stop());
    vcStream = null;
    vcScreenStream = null;
    for (const [, pc] of vcPeersMap) pc.close();
    vcPeersMap.clear();
    remoteStreams.clear();
    sendWs({ type: "vc_leave" });
    syncVcMiniBar();
  }

  // --- 1-ON-1 PRIVATE CALL ---
  function startPrivateCall(targetUsername) {
    activeCallPeer = targetUsername;
    showCallPopup(`Calling ${targetUsername}...`, "outgoing");
    sendWs({ type: "call_invite", toUser: targetUsername });
  }

  function handleCallEvent(msg) {
    if (msg.type === "call_invite") {
      playRing();
      activeCallPeer = msg.fromUser;
      showCallPopup(`Incoming call from ${msg.fromUser}`, "incoming");
    } else if (msg.type === "call_accept") {
      startCallMedia(true);
    } else if (msg.type === "call_reject" || msg.type === "call_hangup") {
      endPrivateCall(false);
    }
  }

  async function startCallMedia(initiator) {
    showCallPopup(`In call with ${activeCallPeer}`, "active");
    document.getElementById("call-video-grid").classList.remove("hidden");
    try {
      callStream = await navigator.mediaDevices.getUserMedia({ audio: true, video: false });
    } catch {
      callStream = new MediaStream();
    }
    const localVid = document.getElementById("call-local-video");
    localVid.srcObject = callStream;
    localVid.play().catch(() => {});
    callPc = new RTCPeerConnection(ICE);
    callStream.getTracks().forEach((t) => callPc.addTrack(t, callStream));
    callPc.onicecandidate = (e) => {
      if (e.candidate && activeCallPeer) sendWs({ type: "rtc_signal", toUser: activeCallPeer, context: "dm", signal: { candidate: e.candidate } });
    };
    callPc.ontrack = (e) => {
      const remoteVid = document.getElementById("call-remote-video");
      remoteVid.srcObject = e.streams[0];
      remoteVid.play().catch(() => {});
    };
    if (initiator) {
      const offer = await callPc.createOffer();
      await callPc.setLocalDescription(offer);
      sendWs({ type: "rtc_signal", toUser: activeCallPeer, context: "dm", signal: { sdp: callPc.localDescription } });
    }
  }

  function showCallPopup(label, mode) {
    const pop = document.getElementById("call-popup");
    const info = document.getElementById("call-popup-info");
    const acts = document.getElementById("call-popup-actions");
    pop.classList.remove("hidden");
    info.textContent = label;
    acts.innerHTML = "";

    if (mode === "incoming") {
      const pick = document.createElement("button");
      pick.type = "button";
      pick.className = "circle-pill-btn primary-btn";
      pick.textContent = "📞 Pick Up";
      pick.addEventListener("click", () => {
        sendWs({ type: "call_accept", toUser: activeCallPeer });
        startCallMedia(false);
      });
      const hang = document.createElement("button");
      hang.type = "button";
      hang.className = "circle-pill-btn danger";
      hang.textContent = "Hang Up";
      hang.addEventListener("click", () => {
        sendWs({ type: "call_reject", toUser: activeCallPeer });
        endPrivateCall(false);
      });
      acts.append(pick, hang);
    } else if (mode === "outgoing") {
      const hang = document.createElement("button");
      hang.type = "button";
      hang.className = "circle-pill-btn danger";
      hang.textContent = "Cancel";
      hang.addEventListener("click", () => endPrivateCall(true));
      acts.append(hang);
    } else {
      const camBtn = document.createElement("button");
      camBtn.type = "button";
      camBtn.className = "mini-btn";
      camBtn.textContent = "📷 Camera";
      camBtn.addEventListener("click", async () => {
        if (!callCam) {
          try {
            const vs = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" } });
            const tr = vs.getVideoTracks()[0];
            callStream.addTrack(tr);
            const localVid = document.getElementById("call-local-video");
            localVid.srcObject = null;
            localVid.srcObject = callStream;
            localVid.play().catch(() => {});
            callPc?.addTrack(tr, callStream);
            callCam = true;
            const offer = await callPc.createOffer();
            await callPc.setLocalDescription(offer);
            sendWs({ type: "rtc_signal", toUser: activeCallPeer, context: "dm", signal: { sdp: callPc.localDescription } });
          } catch {}
        }
      });

      const scrBtn = document.createElement("button");
      scrBtn.type = "button";
      scrBtn.className = "mini-btn";
      scrBtn.textContent = "🖥️ Screen Share";
      scrBtn.addEventListener("click", async () => {
        try {
          callScreenStream = await navigator.mediaDevices.getDisplayMedia({ video: true, audio: true });
          callScreenStream.getTracks().forEach((t) => callPc?.addTrack(t, callScreenStream));
          const offer = await callPc.createOffer();
          await callPc.setLocalDescription(offer);
          sendWs({ type: "rtc_signal", toUser: activeCallPeer, context: "dm", signal: { sdp: callPc.localDescription } });
        } catch {}
      });

      const hang = document.createElement("button");
      hang.type = "button";
      hang.className = "mini-btn danger";
      hang.textContent = "Hang Up";
      hang.addEventListener("click", () => endPrivateCall(true));
      acts.append(camBtn, scrBtn, hang);
    }
  }

  function endPrivateCall(notify = true) {
    if (notify && activeCallPeer) sendWs({ type: "call_hangup", toUser: activeCallPeer });
    activeCallPeer = null;
    callCam = false;
    callStream?.getTracks().forEach((t) => t.stop());
    callScreenStream?.getTracks().forEach((t) => t.stop());
    callPc?.close();
    callStream = null;
    callScreenStream = null;
    callPc = null;
    document.getElementById("call-video-grid").classList.add("hidden");
    document.getElementById("call-popup").classList.add("hidden");
  }

  async function handleRtcSignal(msg) {
    const pc = msg.context === "dm" ? callPc : await createVcPeer(msg.fromConnId, false);
    if (!pc) return;
    if (msg.signal.sdp) {
      await pc.setRemoteDescription(new RTCSessionDescription(msg.signal.sdp));
      if (msg.signal.sdp.type === "offer") {
        const ans = await pc.createAnswer();
        await pc.setLocalDescription(ans);
        if (msg.context === "dm") sendWs({ type: "rtc_signal", toUser: msg.fromUser, context: "dm", signal: { sdp: pc.localDescription } });
        else sendWs({ type: "rtc_signal", toConnId: msg.fromConnId, context: "vc", signal: { sdp: pc.localDescription } });
      }
    } else if (msg.signal.candidate) {
      try { await pc.addIceCandidate(new RTCIceCandidate(msg.signal.candidate)); } catch {}
    }
  }

  return { init, updateVcPeers, renderVcModal, startPrivateCall, handleCallEvent, handleRtcSignal };
})();
