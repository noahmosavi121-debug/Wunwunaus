(() => {
  const RING_MAP = {
    aurora: "conic-gradient(#00e5ff, #818cf8, #34d399, #00e5ff)",
    crown: "conic-gradient(#fbbf24, #f59e0b, #fef08a, #fbbf24)",
    butterfly: "conic-gradient(#f472b6, #a855f7, #38bdf8, #f472b6)",
    starlight: "conic-gradient(#e0f2fe, #60a5fa, #1e293b, #e0f2fe)",
    void: "conic-gradient(#a855f7, #09090b, #ec4899, #a855f7)",
    ice: "conic-gradient(#cffafe, #22d3ee, #0284c7, #cffafe)",
    ember: "conic-gradient(#fb923c, #ef4444, #fde047, #fb923c)",
    sakura: "conic-gradient(#fbcfe8, #f472b6, #fda4af, #fbcfe8)",
    cyber: "conic-gradient(#22c55e, #00e5ff, #0f172a, #22c55e)",
    mono: "conic-gradient(#ffffff, #52525b, #a1a1aa, #ffffff)",
  };

  const getTag = () => (localStorage.getItem("os-clan-tag") || "H2").toUpperCase();
  const getRingBg = () => RING_MAP[localStorage.getItem("os-equipped-deco") || "butterfly"] || RING_MAP.butterfly;
  const getMe = () => (localStorage.getItem("nh-display-name") || "Jsaguy").trim() || "Jsaguy";

  // Enable exact 4-column Discord/Huddle layout
  document.body.classList.add("dc-mode");

  // Helper to click an existing button or open an existing modal by selector
  const openModal = (id) => document.querySelector(`[data-modal="${id}"]`)?.click();
  const triggerBtn = (id) => document.getElementById(id)?.click();

  // Build 4-column shell inside .chat-body while preserving every original DOM ID
  const chatBody = document.querySelector(".chat-body");
  const legacySide = chatBody?.querySelector(".chat-sidebar");
  const chatMain = chatBody?.querySelector(".chat-main");
  const chList = document.getElementById("channel-list");
  const addChBtn = document.getElementById("btn-add-channel");
  const userList = document.getElementById("user-list");

  if (chatBody && chatMain && !document.getElementById("dc-rail")) {
    // COL 1: Far-Left Server Rail (54px)
    const rail = document.createElement("nav");
    rail.id = "dc-rail";
    rail.className = "dc-rail";
    rail.innerHTML = `
      <button type="button" class="dc-rail-btn active" id="dc-r-home" title="Hydrogen">H</button>
      <div class="dc-rail-sep"></div>
      <button type="button" class="dc-rail-btn" id="dc-r-dms" title="Direct Messages"><i class="fa-solid fa-envelope"></i></button>
      <button type="button" class="dc-rail-btn" id="dc-r-friends" title="Friends"><i class="fa-solid fa-user-group"></i></button>
      <button type="button" class="dc-rail-btn" id="dc-r-addch" title="Create Channel"><i class="fa-solid fa-plus"></i></button>
      <button type="button" class="dc-rail-btn" id="dc-r-explore" title="Arcade & RNG"><i class="fa-solid fa-compass"></i></button>
      <button type="button" class="dc-rail-btn" id="dc-r-store" title="Shop"><i class="fa-solid fa-store"></i></button>
      <button type="button" class="dc-rail-btn" id="dc-r-bp" title="Battle Pass"><i class="fa-solid fa-trophy"></i></button>
      <button type="button" class="dc-rail-btn" id="dc-r-casino" title="Casino"><i class="fa-solid fa-clover"></i></button>
      <button type="button" class="dc-rail-btn" id="dc-r-pets" title="Pets & Plaza"><i class="fa-solid fa-paw"></i></button>
      <div class="dc-rail-spacer"></div>
      <button type="button" class="dc-rail-btn" id="dc-r-utils" title="All Tools / Top Bar"><i class="fa-solid fa-sliders"></i></button>
      <button type="button" class="dc-rail-btn" id="dc-r-logout" title="Log Out"><i class="fa-solid fa-right-from-bracket"></i></button>
    `;

    // COL 2: Channel Sidebar (222px)
    const chCol = document.createElement("aside");
    chCol.id = "dc-channels";
    chCol.className = "dc-channels";
    const me = getMe();
    chCol.innerHTML = `
      <div class="dc-server-banner">
        <div class="dc-server-name">Hydrogen</div>
        <button type="button" class="dc-server-chev" id="dc-srv-menu" title="Toggle Utilities"><i class="fa-solid fa-chevron-down"></i></button>
      </div>
      <div class="dc-ch-scroll">
        <div id="dc-text-sec">
          <div class="dc-sec-hdr"><span>▾ Text Channels</span><span id="dc-add-ch-slot"></span></div>
        </div>
        <div>
          <div class="dc-sec-hdr"><span>▾ Voice Channels</span></div>
          <button type="button" class="dc-vc-btn" data-vc-room="Hangout"><i class="fa-solid fa-volume-high"></i> Hangout</button>
          <button type="button" class="dc-vc-btn" data-vc-room="Movie Night"><i class="fa-solid fa-volume-high"></i> Movie Night</button>
        </div>
      </div>
      <div class="dc-user-strip">
        <div class="dc-me-av" id="dc-me-av">${me[0].toUpperCase()}<span class="dc-me-dot"></span></div>
        <div class="dc-me-meta">
          <div class="dc-me-name" id="dc-me-name">${me}</div>
          <div class="dc-me-status">Online</div>
        </div>
        <div class="dc-me-icons">
          <button type="button" class="dc-me-ic" id="dc-me-mic" title="Mute Mic"><i class="fa-solid fa-microphone"></i></button>
          <button type="button" class="dc-me-ic" id="dc-me-head" title="Deafen"><i class="fa-solid fa-headphones"></i></button>
          <button type="button" class="dc-me-ic" id="dc-me-gear" title="Settings & PFP"><i class="fa-solid fa-gear"></i></button>
        </div>
      </div>
      <div class="dc-conn-bar">
        <span class="dc-conn-sq ok" id="dc-conn-sq"></span>
        <span>CONNECTED</span>
        <span id="dc-conn-ch" style="color:#a1a1aa;">#general</span>
        <span id="dc-conn-on" style="margin-left:auto;"></span>
      </div>
    `;

    // COL 4: Right Member Sidebar (222px)
    const memCol = document.createElement("aside");
    memCol.id = "dc-members";
    memCol.className = "dc-members";
    memCol.innerHTML = `<div class="dc-mem-hdr" id="dc-online-hdr">ONLINE</div>`;

    // Move live DOM lists so chat.js keeps updating them seamlessly
    if (chList) chCol.querySelector("#dc-text-sec").appendChild(chList);
    if (addChBtn) chCol.querySelector("#dc-add-ch-slot").appendChild(addChBtn);
    if (userList) memCol.appendChild(userList);

    // Hide empty legacy wrapper and assemble exact 4-column grid
    if (legacySide) legacySide.style.display = "none";
    chatBody.innerHTML = "";
    chatBody.appendChild(rail);
    chatBody.appendChild(chCol);
    chatBody.appendChild(chatMain);
    chatBody.appendChild(memCol);

    // Wire Server Rail buttons
    rail.querySelector("#dc-r-home").onclick = () => document.body.classList.remove("dc-utils-open");
    rail.querySelector("#dc-r-dms").onclick = () => triggerBtn("btn-open-dms");
    rail.querySelector("#dc-r-friends").onclick = () => triggerBtn("btn-open-friends");
    rail.querySelector("#dc-r-addch").onclick = () => triggerBtn("btn-add-channel");
    rail.querySelector("#dc-r-explore").onclick = () => openModal("modal-arcade");
    rail.querySelector("#dc-r-store").onclick = () => openModal("modal-shop");
    rail.querySelector("#dc-r-bp").onclick = () => triggerBtn("btn-open-bp");
    rail.querySelector("#dc-r-casino").onclick = () => openModal("modal-casino");
    rail.querySelector("#dc-r-pets").onclick = () => openModal("modal-pets");
    rail.querySelector("#dc-r-utils").onclick = () => document.body.classList.toggle("dc-utils-open");
    rail.querySelector("#dc-r-logout").onclick = () => triggerBtn("btn-logout");
    chCol.querySelector("#dc-srv-menu").onclick = () => document.body.classList.toggle("dc-utils-open");

    // Wire Voice Channel buttons → existing VC modal
    chCol.querySelectorAll(".dc-vc-btn").forEach((b) => {
      b.onclick = () => triggerBtn("btn-open-vc");
    });

    // Wire bottom profile strip buttons
    chCol.querySelector("#dc-me-mic").onclick = (e) => {
      e.currentTarget.classList.toggle("muted");
      const ic = e.currentTarget.querySelector("i");
      ic.className = e.currentTarget.classList.contains("muted") ? "fa-solid fa-microphone-slash" : "fa-solid fa-microphone";
    };
    chCol.querySelector("#dc-me-head").onclick = (e) => e.currentTarget.classList.toggle("muted");
    chCol.querySelector("#dc-me-gear").onclick = () => openModal("modal-bg");

    // Sync channel name & online count into bottom status bar + right sidebar header
    const syncMeta = () => {
      const chName = document.getElementById("active-channel-name")?.textContent?.trim() || "#general";
      const connCh = document.getElementById("dc-conn-ch");
      if (connCh) connCh.textContent = chName;
      const inputEl = document.getElementById("chat-input");
      if (inputEl) inputEl.placeholder = `Message ${chName}`;
      const pText = document.getElementById("presence-counts")?.textContent || "";
      const onMatch = pText.match(/(\d+)\s*on/i);
      const onCount = onMatch ? onMatch[1] : (userList ? userList.querySelectorAll(".user-row:not(.offline)").length : 0);
      const connOn = document.getElementById("dc-conn-on");
      if (connOn) connOn.textContent = `${onCount} ONLINE`;
      const onHdr = document.getElementById("dc-online-hdr");
      if (onHdr) onHdr.textContent = `ONLINE — ${onCount}`;
      const dot = document.getElementById("ws-status-dot");
      const sq = document.getElementById("dc-conn-sq");
      if (dot && sq) sq.classList.toggle("ok", !dot.classList.contains("off"));
    };
    setInterval(syncMeta, 1200);
    syncMeta();
  }

  // Upgrade Center Channel Header (topic, icons, members toggle, live Search box)
  const chBar = document.querySelector(".chat-channel-bar");
  const titleWrap = chBar?.querySelector(".channel-title-wrap");
  const actionsWrap = chBar?.querySelector(".channel-actions");
  if (chBar && titleWrap && actionsWrap && !document.getElementById("dc-hdr-search")) {
    const topic = document.createElement("span");
    topic.className = "dc-ch-topic";
    topic.textContent = "The main room.";
    titleWrap.appendChild(topic);

    const docBtn = document.createElement("button");
    docBtn.type = "button"; docBtn.className = "dc-hdr-ic"; docBtn.title = "Shared Doc";
    docBtn.innerHTML = `<i class="fa-regular fa-comment-dots"></i>`;
    docBtn.onclick = () => triggerBtn("btn-shared-doc");

    const bellBtn = document.createElement("button");
    bellBtn.type = "button"; bellBtn.className = "dc-hdr-ic"; bellBtn.title = "Notifications";
    bellBtn.innerHTML = `<i class="fa-regular fa-bell"></i>`;
    bellBtn.onclick = () => bellBtn.classList.toggle("muted");

    const pinBtn = document.createElement("button");
    pinBtn.type = "button"; pinBtn.className = "dc-hdr-ic"; pinBtn.title = "Quests & Pins";
    pinBtn.innerHTML = `<i class="fa-solid fa-thumbtack"></i>`;
    pinBtn.onclick = () => openModal("modal-quests");

    const memBtn = document.createElement("button");
    memBtn.type = "button"; memBtn.className = "dc-hdr-ic"; memBtn.title = "Toggle Members";
    memBtn.innerHTML = `<i class="fa-solid fa-users"></i>`;
    memBtn.onclick = () => document.body.classList.toggle("dc-hide-members");

    const searchWrap = document.createElement("div");
    searchWrap.id = "dc-hdr-search";
    searchWrap.className = "dc-hdr-search";
    searchWrap.innerHTML = `<input type="text" id="dc-search-inp" placeholder="Search" autocomplete="off" /><i class="fa-solid fa-magnifying-glass"></i>`;

    // Keep legacy buttons intact & compact
    const oldDoc = document.getElementById("btn-shared-doc");
    if (oldDoc) oldDoc.style.display = "none";

    actionsWrap.prepend(memBtn);
    actionsWrap.prepend(pinBtn);
    actionsWrap.prepend(bellBtn);
    actionsWrap.prepend(docBtn);
    actionsWrap.appendChild(searchWrap);

    searchWrap.querySelector("#dc-search-inp").addEventListener("input", (e) => {
      const q = e.target.value.trim().toLowerCase();
      document.querySelectorAll("#chat-messages .msg-row").forEach((row) => {
        row.style.display = !q || row.textContent.toLowerCase().includes(q) ? "" : "none";
      });
    });
  }

  // Profile Popover (click any author name or avatar)
  const pop = document.createElement("div");
  pop.className = "g-prof-pop hidden";
  document.body.appendChild(pop);
  document.addEventListener("click", (e) => {
    if (!pop.classList.contains("hidden") && !pop.contains(e.target) && !e.target.closest(".msg-author,.avatar-circle")) {
      pop.classList.add("hidden");
    }
  });
  function showProfile(name, anchor) {
    const clean = (name || "user").trim();
    const initial = clean[0]?.toUpperCase() || "H";
    const r = anchor.getBoundingClientRect();
    const tag = getTag();
    pop.innerHTML = `
      <div class="g-prof-banner"></div>
      <div class="g-prof-body">
        <div class="g-prof-av g-ring avatar-circle" style="--g-ring-bg:${getRingBg()};">
          ${initial}<span class="g-prof-online"></span>
        </div>
        <div style="display:flex;align-items:center;gap:6px;">
          <strong style="font-size:21px;">${clean}</strong>
          <span class="g-clan-pill">${tag}</span>
        </div>
        <div style="font-size:14px;opacity:.6;">@${clean.toLowerCase().replace(/\s+/g, "")}</div>
        <div style="font-size:15px;margin-top:6px;opacity:.88;">building on hydrogen</div>
        <div class="g-prof-badge">👑 member</div>
      </div>`;
    pop.style.left = `${Math.min(window.innerWidth - 276, Math.max(10, r.left))}px`;
    pop.style.top = `${Math.min(window.innerHeight - 250, Math.max(10, r.top - 10))}px`;
    pop.classList.remove("hidden");
  }

  // Enhance every live message row (left timestamp gutter + 8px square-rounded avatar + tag pill)
  function enhanceRow(row) {
    if (row.dataset.gDone) return;
    row.dataset.gDone = "1";

    // Left timestamp gutter (23:34 format)
    if (!row.querySelector(".dc-ts-gutter")) {
      const ts = document.createElement("div");
      ts.className = "dc-ts-gutter";
      const raw = row.querySelector(".msg-time")?.textContent?.trim() || "";
      const m = raw.match(/(\d{1,2}:\d{2})/);
      ts.textContent = m ? m[1] : new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: false });
      row.prepend(ts);
    }

    const av = row.querySelector(".avatar-circle");
    if (av) {
      av.classList.add("g-ring");
      av.style.setProperty("--g-ring-bg", getRingBg());
      av.addEventListener("click", (e) => {
        e.stopPropagation();
        showProfile(row.querySelector(".msg-author")?.textContent || "user", av);
      });
    }
    const author = row.querySelector(".msg-author");
    const head = row.querySelector(".msg-head");
    if (author && head && !head.querySelector(".g-clan-pill")) {
      const pill = document.createElement("span");
      pill.className = "g-clan-pill";
      pill.textContent = getTag();
      author.after(pill);
      author.addEventListener("click", (e) => {
        e.stopPropagation();
        showProfile(author.textContent, author);
      });
    }
  }

  const msgBox = document.getElementById("chat-messages");
  if (msgBox) {
    if (!msgBox.querySelector(".dc-date-div")) {
      const d = document.createElement("div");
      d.className = "dc-date-div";
      d.textContent = "TODAY";
      msgBox.prepend(d);
    }
    msgBox.querySelectorAll(".msg-row").forEach(enhanceRow);
    const mo = new MutationObserver((muts) => {
      muts.forEach((m) => m.addedNodes.forEach((n) => {
        if (n.nodeType === 1) {
          if (n.classList?.contains("msg-row")) enhanceRow(n);
          n.querySelectorAll?.(".msg-row").forEach(enhanceRow);
        }
      }));
    });
    mo.observe(msgBox, { childList: true, subtree: true });
  }

  // Upgrade the real #chat-form composer to match Discord/Huddle ([+] Message #general | mic wave GIF gift emoji)
  const form = document.getElementById("chat-form");
  const input = document.getElementById("chat-input");
  if (form && input && !document.getElementById("g-mic-btn")) {
    input.placeholder = "Message #general";
    const uploadLbl = form.querySelector("label.circle-icon-btn i");
    if (uploadLbl) uploadLbl.className = "fa-solid fa-plus";

    const recBar = document.createElement("div");
    recBar.className = "g-rec-bar hidden";
    recBar.innerHTML = `<span id="g-rec-lbl">● recording 0:00 — tap mic to send</span><button type="button" id="g-rec-cancel" style="border:none;background:transparent;color:#fff;cursor:pointer;font-size:14px;">cancel</button>`;
    form.parentElement?.insertBefore(recBar, form);

    const micBtn = document.createElement("button");
    micBtn.type = "button"; micBtn.id = "g-mic-btn"; micBtn.className = "g-comp-btn";
    micBtn.title = "Record voice message";
    micBtn.innerHTML = `<i class="fa-solid fa-microphone"></i>`;

    const gaBtn = document.createElement("button");
    gaBtn.type = "button"; gaBtn.id = "g-ga-btn"; gaBtn.className = "g-comp-btn";
    gaBtn.title = "Post giveaway card";
    gaBtn.innerHTML = `<i class="fa-solid fa-chart-simple"></i>`;

    const gifBtn = document.createElement("button");
    gifBtn.type = "button"; gifBtn.className = "g-comp-btn dc-gif-btn";
    gifBtn.title = "Insert reaction tag";
    gifBtn.textContent = "GIF";
    gifBtn.onclick = () => {
      input.value = (input.value ? input.value + " " : "") + "🔥";
      input.focus();
    };

    const emojiBtn = document.createElement("button");
    emojiBtn.type = "button"; emojiBtn.className = "g-comp-btn";
    emojiBtn.title = "Emoji";
    emojiBtn.innerHTML = `<i class="fa-regular fa-face-smile"></i>`;
    emojiBtn.onclick = () => {
      const picks = ["👍", "😂", "🔥", "💀", "✨", "👑"];
      input.value += picks[Math.floor(Math.random() * picks.length)];
      input.focus();
    };

    const submitBtn = form.querySelector('button[type="submit"]');
    form.insertBefore(micBtn, submitBtn);
    form.insertBefore(gaBtn, submitBtn);
    form.insertBefore(gifBtn, submitBtn);
    form.insertBefore(emojiBtn, submitBtn);

    // Real Voice Recording → inserts inline voice bubble with timestamp gutter
    let rec = null, chunks = [], sec = 0, secIv = null, cancelRec = false;
    recBar.querySelector("#g-rec-cancel").onclick = () => {
      cancelRec = true;
      if (rec && rec.state === "recording") rec.stop();
    };
    micBtn.onclick = async () => {
      if (rec && rec.state === "recording") { rec.stop(); return; }
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        chunks = []; sec = 0; cancelRec = false;
        rec = new MediaRecorder(stream);
        rec.ondataavailable = (e) => { if (e.data.size) chunks.push(e.data); };
        rec.onstop = () => {
          stream.getTracks().forEach((t) => t.stop());
          clearInterval(secIv);
          recBar.classList.add("hidden");
          micBtn.classList.remove("rec");
          if (cancelRec || !msgBox) return;
          const url = URL.createObjectURL(new Blob(chunks, { type: "audio/webm" }));
          const dur = `0:${String(Math.max(1, sec)).padStart(2, "0")}`;
          const me = getMe();
          const hhmm = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: false });
          const row = document.createElement("div");
          row.className = "msg-row";
          const bars = Array.from({ length: 18 }, () => `<span style="height:${5 + Math.floor(Math.random() * 14)}px;"></span>`).join("");
          row.innerHTML = `
            <div class="dc-ts-gutter">${hhmm}</div>
            <div class="avatar-circle g-ring" style="background:#18181b;--g-ring-bg:${getRingBg()};">${me[0].toUpperCase()}</div>
            <div class="msg-body">
              <div class="msg-head"><span class="msg-author">${me}</span><span class="g-clan-pill">${getTag()}</span></div>
              <div class="g-voice-pill">
                <button type="button" class="g-voice-play"><i class="fa-solid fa-play" style="font-size:11px;"></i></button>
                <div class="g-voice-wave">${bars}</div>
                <span style="font-size:13px;opacity:.75;">${dur}</span>
              </div>
              <audio src="${url}" preload="metadata" style="display:none;"></audio>
            </div>`;
          const aud = row.querySelector("audio");
          row.querySelector(".g-voice-play").onclick = (e) => {
            if (aud.paused) { aud.play(); e.currentTarget.innerHTML = `<i class="fa-solid fa-pause" style="font-size:11px;"></i>`; }
            else { aud.pause(); e.currentTarget.innerHTML = `<i class="fa-solid fa-play" style="font-size:11px;"></i>`; }
          };
          aud.onended = () => { row.querySelector(".g-voice-play").innerHTML = `<i class="fa-solid fa-play" style="font-size:11px;"></i>`; };
          row.dataset.gDone = "1";
          msgBox.appendChild(row);
          msgBox.scrollTop = msgBox.scrollHeight;
        };
        rec.start();
        micBtn.classList.add("rec");
        recBar.classList.remove("hidden");
        recBar.querySelector("#g-rec-lbl").textContent = "● recording 0:00 — tap mic to send";
        secIv = setInterval(() => {
          sec++;
          recBar.querySelector("#g-rec-lbl").textContent = `● recording 0:${String(sec).padStart(2, "0")} — tap mic to send`;
        }, 1000);
      } catch {
        alert("Allow microphone access in Safari to send voice messages.");
      }
    };

    // Inline Giveaway Card → inserts right into #chat-messages
    gaBtn.onclick = () => {
      if (!msgBox) return;
      const host = getMe();
      const hhmm = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: false });
      let joined = false, count = 7;
      const row = document.createElement("div");
      row.className = "msg-row";
      row.dataset.gDone = "1";
      row.innerHTML = `
        <div class="dc-ts-gutter">${hhmm}</div>
        <div class="avatar-circle" style="background:#27272a;color:#fff;">H</div>
        <div class="msg-body">
          <div class="msg-head"><span class="msg-author">hydrobot</span><span class="g-clan-pill">BOT</span></div>
          <div class="g-ga-card">
            <div class="g-ga-top"><i class="fa-solid fa-gift"></i> <strong>giveaway</strong> by ${host}</div>
            <div class="g-ga-amt">2,500<span>bits each</span></div>
            <div class="g-ga-meta">3 winners</div>
            <div class="g-ga-foot">
              <span><span class="g-ga-cnt">${count}</span> people in • ends soon</span>
              <button type="button" class="g-ga-join">join</button>
            </div>
          </div>
        </div>`;
      row.querySelector(".g-ga-join").onclick = (e) => {
        joined = !joined;
        count += joined ? 1 : -1;
        e.currentTarget.textContent = joined ? "you are in" : "join";
        e.currentTarget.classList.toggle("in", joined);
        row.querySelector(".g-ga-cnt").textContent = String(count);
      };
      msgBox.appendChild(row);
      msgBox.scrollTop = msgBox.scrollHeight;
    };
  }
})();
