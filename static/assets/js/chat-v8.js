(() => {
  const tag = localStorage.getItem("os-clan-tag") || "H2";
  const bits = Number(localStorage.getItem("os-bits") || 1500);

  const bar = document.createElement("div");
  bar.className = "chat-v8-bar";
  bar.innerHTML = `
    <span class="chat-v8-pill" style="cursor:default;background:rgba(255,255,255,0.12);">[${tag}] • ${bits} bits</span>
    <button type="button" class="chat-v8-pill" id="cv8-mic" title="Record Voice Message"><i class="fa-solid fa-microphone"></i> Voice</button>
    <button type="button" class="chat-v8-pill" id="cv8-ga" title="Giveaway Card"><i class="fa-solid fa-gift"></i> Giveaway</button>
  `;
  document.body.appendChild(bar);

  const panel = document.createElement("div");
  panel.className = "chat-v8-overlay hidden";
  document.body.appendChild(panel);

  // Voice Recorder
  let recorder = null, chunks = [];
  const micBtn = bar.querySelector("#cv8-mic");
  micBtn.addEventListener("click", async () => {
    if (recorder && recorder.state === "recording") {
      recorder.stop();
      micBtn.classList.remove("rec");
      micBtn.innerHTML = `<i class="fa-solid fa-microphone"></i> Voice`;
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      chunks = [];
      recorder = new MediaRecorder(stream);
      recorder.ondataavailable = (e) => { if (e.data.size) chunks.push(e.data); };
      recorder.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        const blob = new Blob(chunks, { type: "audio/webm" });
        const url = URL.createObjectURL(blob);
        panel.classList.remove("hidden");
        panel.innerHTML = `
          <div style="display:flex;justify-content:space-between;align-items:center;font-size:15px;">
            <strong>Voice Clip Ready</strong>
            <button type="button" class="chat-v8-pill" id="cv8-close" style="padding:2px 8px;">×</button>
          </div>
          <audio controls src="${url}" style="width:100%;height:34px;"></audio>
          <a href="${url}" download="hydrogen-voice.webm" class="chat-v8-ga-btn" style="text-align:center;text-decoration:none;">Save Voice Clip</a>
        `;
        panel.querySelector("#cv8-close").onclick = () => panel.classList.add("hidden");
      };
      recorder.start();
      micBtn.classList.add("rec");
      micBtn.innerHTML = `<i class="fa-solid fa-stop"></i> Stop`;
    } catch {
      panel.classList.remove("hidden");
      panel.innerHTML = `<div style="font-size:14px;">Microphone permission denied or unavailable.</div><button type="button" class="chat-v8-pill" id="cv8-close">Close</button>`;
      panel.querySelector("#cv8-close").onclick = () => panel.classList.add("hidden");
    }
  });

  // Giveaway Card Widget
  bar.querySelector("#cv8-ga").addEventListener("click", () => {
    panel.classList.toggle("hidden");
    if (panel.classList.contains("hidden")) return;
    const host = localStorage.getItem("nh-display-name") || "Guest";
    let joined = false, count = 7;
    panel.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;font-size:15px;">
        <strong><i class="fa-solid fa-gift"></i> giveaway by ${host}</strong>
        <button type="button" class="chat-v8-pill" id="cv8-close" style="padding:2px 8px;">×</button>
      </div>
      <div class="chat-v8-giveaway">
        <div style="font-size:26px;font-weight:800;">2,500 <span style="font-size:15px;opacity:.7;">bits each</span></div>
        <div style="font-size:13px;opacity:.68;margin-bottom:10px;">3 winners • <span id="cv8-cnt">${count}</span> people in</div>
        <div style="display:flex;justify-content:flex-end;">
          <button type="button" class="chat-v8-ga-btn" id="cv8-join">join</button>
        </div>
      </div>
    `;
    panel.querySelector("#cv8-close").onclick = () => panel.classList.add("hidden");
    panel.querySelector("#cv8-join").onclick = (e) => {
      joined = !joined;
      count += joined ? 1 : -1;
      e.currentTarget.textContent = joined ? "you are in ✓" : "join";
      panel.querySelector("#cv8-cnt").textContent = String(count);
    };
  });
})();
