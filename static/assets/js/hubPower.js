(() => {
  if (window.__nhPowerLoaded) return;
  window.__nhPowerLoaded = true;

  const SCRIPTS_KEY = "nh-custom-scripts";
  const IDLE_KEY = "nh-idle-lock";

  // --- 1. STYLES FOR POWER FEATURES ---
  const style = document.createElement("style");
  style.textContent = `
    .nh-modal-bg { position:fixed; inset:0; z-index:9990; background:rgba(0,0,0,0.68); backdrop-filter:blur(8px); display:flex; align-items:center; justify-content:center; padding:16px; }
    .nh-modal-bg.hidden { display:none !important; }
    .nh-pal { width:100%; max-width:560px; background:rgba(15,23,42,0.94); border:1px solid rgba(255,255,255,0.16); border-radius:20px; padding:14px; color:#f8fafc; box-shadow:0 24px 60px rgba(0,0,0,0.7); font-family:"Inter",sans-serif; }
    .nh-pal-in { width:100%; box-sizing:border-box; padding:12px 16px; border-radius:999px; border:1px solid rgba(255,255,255,0.18); background:rgba(255,255,255,0.08); color:#fff; font-size:15px; outline:none; margin-bottom:10px; }
    .nh-pal-list { max-height:320px; overflow-y:auto; display:flex; flex-direction:column; gap:5px; }
    .nh-pal-item { display:flex; justify-content:space-between; align-items:center; padding:9px 14px; border-radius:12px; background:rgba(255,255,255,0.05); border:1px solid transparent; color:#e2e8f0; cursor:pointer; font-size:13px; font-weight:600; text-align:left; }
    .nh-pal-item:hover { background:rgba(56,189,248,0.18); border-color:rgba(56,189,248,0.5); color:#fff; }
    .nh-decoy-ov { position:fixed; inset:0; z-index:99999; background:#f8fafc; color:#1e293b; font-family:Arial,sans-serif; display:flex; flex-direction:column; }
    .nh-decoy-ov.hidden { display:none !important; }
    .nh-idle-ov { position:fixed; inset:0; z-index:99998; background:rgba(241,245,249,0.92); backdrop-filter:blur(22px); color:#0f172a; display:flex; flex-direction:column; align-items:center; justify-content:center; font-family:Arial,sans-serif; text-align:center; }
    .nh-idle-ov.hidden { display:none !important; }
    .nh-pip { position:fixed; bottom:18px; right:18px; width:380px; height:260px; z-index:9000; background:#0f172a; border:1px solid rgba(56,189,248,0.55); border-radius:16px; overflow:hidden; box-shadow:0 16px 40px rgba(0,0,0,0.6); display:flex; flex-direction:column; }
    .nh-pip.split { top:78px; right:12px; bottom:12px; width:46vw; height:auto; }
    .nh-pip.hidden { display:none !important; }
    .nh-pip-bar { display:flex; justify-content:space-between; align-items:center; padding:6px 10px; background:rgba(15,23,42,0.95); color:#e2e8f0; font-size:12px; gap:6px; }
    .nh-pip iframe { flex:1; border:none; width:100%; background:#000; }
    .nh-sfx-dock { position:fixed; bottom:18px; left:18px; z-index:9000; background:rgba(15,23,42,0.92); border:1px solid rgba(255,255,255,0.16); border-radius:18px; padding:12px; color:#f8fafc; width:250px; box-shadow:0 16px 40px rgba(0,0,0,0.5); font-family:"Inter",sans-serif; }
    .nh-sfx-dock.hidden { display:none !important; }
    .nh-sfx-grid { display:grid; grid-template-columns:1fr 1fr; gap:6px; margin-top:8px; }
    .nh-btn { padding:6px 10px; border-radius:999px; border:1px solid rgba(255,255,255,0.16); background:rgba(255,255,255,0.08); color:#fff; font-size:12px; font-weight:600; cursor:pointer; }
    .nh-btn:hover { border-color:#38bdf8; background:rgba(56,189,248,0.2); }
    .nh-ta { width:100%; box-sizing:border-box; min-height:90px; border-radius:12px; border:1px solid rgba(255,255,255,0.16); background:rgba(0,0,0,0.35); color:#f8fafc; padding:10px; font-family:monospace; font-size:12px; }
  `;
  document.head.appendChild(style);

  // --- 2. BLOB LAUNCHER ---
  function launchBlob() {
    const html = `<!doctype html><html><head><title>${document.title}</title><style>html,body,iframe{margin:0;padding:0;width:100%;height:100%;border:0;overflow:hidden}</style></head><body><iframe src="${location.href}"></iframe></body></html>`;
    const url = URL.createObjectURL(new Blob([html], { type: "text/html" }));
    window.open(url, "_blank");
  }
  window.launchNoahsBlob = launchBlob;

  // --- 3. FAKE DECOY OVERLAY (Alt+D) ---
  const decoy = document.createElement("div");
  decoy.className = "nh-decoy-ov hidden";
  decoy.innerHTML = `
    <div style="background:#fff;border-bottom:1px solid #cbd5e1;padding:10px 20px;display:flex;justify-content:space-between;align-items:center">
      <div style="display:flex;align-items:center;gap:10px"><span style="color:#2563eb;font-weight:800;font-size:18px">📄</span><strong>AP Research — Source Analysis Draft.docx</strong></div>
      <div style="font-size:12px;color:#64748b">Saved to Google Drive • <button type="button" id="nh-decoy-exit" style="border:none;background:transparent;color:#94a3b8;cursor:pointer">Alt+D to resume</button></div>
    </div>
    <div style="max-width:740px;margin:32px auto;background:#fff;padding:48px;border:1px solid #e2e8f0;box-shadow:0 4px 16px rgba(0,0,0,0.06);line-height:1.7;flex:1;width:90%">
      <h2 style="margin-top:0">Impact of Urban Transit Policy on Regional Emissions</h2>
      <p contenteditable="true">Recent municipal transit expansions demonstrate a measurable reduction in per-capita commuter emissions across metropolitan corridors. By comparing ridership elasticity between 2021 and 2025, longitudinal studies indicate that dedicated bus rapid transit lanes outperform unbundled fare subsidies in peak-hour mode shift.</p>
      <p contenteditable="true">Further data collection will evaluate last-mile micro-mobility integration and off-peak scheduling reliability...</p>
    </div>`;
  document.body.appendChild(decoy);
  decoy.querySelector("#nh-decoy-exit").addEventListener("click", () => decoy.classList.add("hidden"));

  // --- 4. IDLE AUTO-LOCK (60s) ---
  const idleOv = document.createElement("div");
  idleOv.className = "nh-idle-ov hidden";
  idleOv.innerHTML = `<h2>Session Timed Out — Google Classroom</h2><p>Click anywhere or press any key to verify your student session.</p>`;
  document.body.appendChild(idleOv);
  idleOv.addEventListener("click", () => idleOv.classList.add("hidden"));

  let idleTimer = null;
  function resetIdle() {
    idleOv.classList.add("hidden");
    clearTimeout(idleTimer);
    if (localStorage.getItem(IDLE_KEY) === "1") {
      idleTimer = setTimeout(() => idleOv.classList.remove("hidden"), 60000);
    }
  }
  ["mousemove", "keydown", "touchstart"].forEach((ev) => window.addEventListener(ev, resetIdle, { passive: true }));
  resetIdle();

  // --- 5. SPLIT-SCREEN / PiP VIEWER ---
  const pip = document.createElement("div");
  pip.className = "nh-pip hidden";
  pip.innerHTML = `
    <div class="nh-pip-bar">
      <span>📺 Split / PiP</span>
      <div style="display:flex;gap:4px">
        <button type="button" id="nh-pip-chat" class="nh-btn">Chat</button>
        <button type="button" id="nh-pip-mode" class="nh-btn">50/50</button>
        <button type="button" id="nh-pip-close" class="nh-btn">✕</button>
      </div>
    </div>
    <iframe id="nh-pip-frame" src="about:blank"></iframe>`;
  document.body.appendChild(pip);
  pip.querySelector("#nh-pip-close").addEventListener("click", () => { pip.classList.add("hidden"); pip.querySelector("iframe").src = "about:blank"; });
  pip.querySelector("#nh-pip-mode").addEventListener("click", () => pip.classList.toggle("split"));
  pip.querySelector("#nh-pip-chat").addEventListener("click", () => { pip.querySelector("iframe").src = "/chat"; });

  // --- 6. SOUNDBOARD & LO-FI RADIO ---
  const sfx = document.createElement("div");
  sfx.className = "nh-sfx-dock hidden";
  sfx.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center">
      <strong>🎛️ Soundboard & Lo-Fi</strong>
      <button type="button" id="nh-sfx-close" class="nh-btn">✕</button>
    </div>
    <div class="nh-sfx-grid">
      <button type="button" class="nh-btn" data-sfx="horn">📢 Airhorn</button>
      <button type="button" class="nh-btn" data-sfx="boom">💥 Boom</button>
      <button type="button" class="nh-btn" data-sfx="bell">🔔 Bell</button>
      <button type="button" class="nh-btn" data-sfx="win">🏆 Victory</button>
      <button type="button" class="nh-btn" id="nh-lofi-btn" style="grid-column:span 2">🎧 Lo-Fi Chord: OFF</button>
    </div>`;
  document.body.appendChild(sfx);
  sfx.querySelector("#nh-sfx-close").addEventListener("click", () => sfx.classList.add("hidden"));

  let lofiTimer = null;
  function playSfx(type) {
    try {
      const ac = new (window.AudioContext || window.webkitAudioContext)();
      const o = ac.createOscillator(), g = ac.createGain();
      o.connect(g); g.connect(ac.destination);
      const t = ac.currentTime;
      if (type === "horn") { o.type = "sawtooth"; o.frequency.setValueAtTime(380, t); o.frequency.linearRampToValueAtTime(420, t + 0.35); g.gain.setValueAtTime(0.18, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.45); o.start(); o.stop(t + 0.45); }
      else if (type === "boom") { o.type = "sine"; o.frequency.setValueAtTime(140, t); o.frequency.exponentialRampToValueAtTime(32, t + 0.5); g.gain.setValueAtTime(0.35, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.55); o.start(); o.stop(t + 0.55); }
      else if (type === "bell") { o.type = "triangle"; o.frequency.setValueAtTime(1046, t); g.gain.setValueAtTime(0.2, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.4); o.start(); o.stop(t + 0.4); }
      else { o.type = "triangle"; o.frequency.setValueAtTime(523, t); o.frequency.setValueAtTime(659, t + 0.12); o.frequency.setValueAtTime(784, t + 0.24); g.gain.setValueAtTime(0.18, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.55); o.start(); o.stop(t + 0.55); }
    } catch {}
  }
  sfx.querySelectorAll("[data-sfx]").forEach((b) => b.addEventListener("click", () => playSfx(b.dataset.sfx)));
  sfx.querySelector("#nh-lofi-btn").addEventListener("click", (e) => {
    if (lofiTimer) {
      clearInterval(lofiTimer); lofiTimer = null;
      e.currentTarget.textContent = "🎧 Lo-Fi Chord: OFF";
    } else {
      const chords = [[261.6, 329.6, 392], [220, 261.6, 329.6], [174.6, 220, 261.6], [196, 246.9, 293.6]];
      let i = 0;
      const playChord = () => {
        try {
          const ac = new (window.AudioContext || window.webkitAudioContext)();
          for (const f of chords[i % chords.length]) {
            const o = ac.createOscillator(), g = ac.createGain();
            o.type = "sine"; o.frequency.value = f;
            g.gain.setValueAtTime(0.03, ac.currentTime);
            g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + 1.8);
            o.connect(g); g.connect(ac.destination); o.start(); o.stop(ac.currentTime + 1.8);
          }
          i++;
        } catch {}
      };
      playChord();
      lofiTimer = setInterval(playChord, 2000);
      e.currentTarget.textContent = "🎧 Lo-Fi Chord: ON";
    }
  });

  // --- 7. TOOL MODAL (Profiles, Script Injector, Game Saves, Mirror Check) ---
  const toolBg = document.createElement("div");
  toolBg.className = "nh-modal-bg hidden";
  toolBg.innerHTML = `<div class="nh-pal"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px"><strong id="nh-tool-title">Tool</strong><button type="button" id="nh-tool-close" class="nh-btn">✕</button></div><div id="nh-tool-body"></div></div>`;
  document.body.appendChild(toolBg);
  toolBg.querySelector("#nh-tool-close").addEventListener("click", () => toolBg.classList.add("hidden"));

  function openTool(title, html, bindFn) {
    toolBg.querySelector("#nh-tool-title").textContent = title;
    const body = toolBg.querySelector("#nh-tool-body");
    body.innerHTML = html;
    toolBg.classList.remove("hidden");
    bindFn(body);
  }

  function openProfileManager() {
    openTool("Session Profile Export / Import", `
      <p style="font-size:12px;color:#94a3b8;margin-top:0">Back up your themes, panic key, cloak, and custom scripts to survive Chromebook wipes.</p>
      <div style="display:flex;gap:8px;margin-bottom:10px;flex-wrap:wrap">
        <button type="button" id="prof-dl" class="nh-btn">⬇ Download .json</button>
        <button type="button" id="prof-copy" class="nh-btn">📋 Copy Base64</button>
      </div>
      <textarea id="prof-in" class="nh-ta" placeholder="Paste Base64 or JSON profile here to restore..."></textarea>
      <button type="button" id="prof-imp" class="nh-btn" style="margin-top:8px">⬆ Restore Profile</button>
    `, (b) => {
      const exportData = () => JSON.stringify(localStorage);
      b.querySelector("#prof-dl").addEventListener("click", () => {
        const a = document.createElement("a");
        a.href = URL.createObjectURL(new Blob([exportData()], { type: "application/json" }));
        a.download = "noahs-hub-profile.json";
        a.click();
      });
      b.querySelector("#prof-copy").addEventListener("click", () => {
        navigator.clipboard.writeText(btoa(unescape(encodeURIComponent(exportData()))));
        alert("Profile Base64 copied!");
      });
      b.querySelector("#prof-imp").addEventListener("click", () => {
        try {
          const raw = b.querySelector("#prof-in").value.trim();
          const json = raw.startsWith("{") ? raw : decodeURIComponent(escape(atob(raw)));
          const obj = JSON.parse(json);
          for (const [k, v] of Object.entries(obj)) localStorage.setItem(k, v);
          alert("Profile restored! Reloading...");
          location.reload();
        } catch { alert("Invalid profile data."); }
      });
    });
  }

  function openScriptInjector() {
    const scripts = JSON.parse(localStorage.getItem(SCRIPTS_KEY) || "[]");
    openTool("Custom Script / Bookmarklet Injector", `
      <textarea id="inj-code" class="nh-ta" placeholder="Paste JS snippet to run in active proxied iframe..."></textarea>
      <div style="display:flex;gap:8px;margin:8px 0">
        <input id="inj-name" placeholder="Script name..." style="flex:1;padding:6px 10px;border-radius:999px;border:1px solid rgba(255,255,255,0.2);background:rgba(0,0,0,0.3);color:#fff" />
        <button type="button" id="inj-save" class="nh-btn">Save</button>
        <button type="button" id="inj-run" class="nh-btn">▶ Run Now</button>
      </div>
      <div id="inj-list" style="display:flex;flex-direction:column;gap:6px"></div>
    `, (b) => {
      const runJs = (code) => {
        const frame = document.querySelector("#frame-container iframe, iframe");
        if (frame && frame.contentWindow) {
          try { frame.contentWindow.eval(code); return; } catch {}
        }
        try { eval(code); } catch (e) { alert(e.message); }
      };
      const draw = () => {
        const list = b.querySelector("#inj-list");
        list.innerHTML = "";
        scripts.forEach((s, i) => {
          const r = document.createElement("div");
          r.style.cssText = "display:flex;justify-content:space-between;align-items:center;padding:6px 10px;background:rgba(255,255,255,0.06);border-radius:10px";
          r.innerHTML = `<span>${s.name}</span><div><button type="button" class="nh-btn">Run</button> <button type="button" class="nh-btn">✕</button></div>`;
          r.querySelectorAll("button")[0].addEventListener("click", () => runJs(s.code));
          r.querySelectorAll("button")[1].addEventListener("click", () => { scripts.splice(i, 1); localStorage.setItem(SCRIPTS_KEY, JSON.stringify(scripts)); draw(); });
          list.appendChild(r);
        });
      };
      b.querySelector("#inj-save").addEventListener("click", () => {
        const name = b.querySelector("#inj-name").value.trim() || "Script";
        const code = b.querySelector("#inj-code").value.trim();
        if (!code) return;
        scripts.push({ name, code });
        localStorage.setItem(SCRIPTS_KEY, JSON.stringify(scripts));
        draw();
      });
      b.querySelector("#inj-run").addEventListener("click", () => runJs(b.querySelector("#inj-code").value));
      draw();
    });
  }

  function openGameSaves() {
    openTool("Game Save Manager", `
      <p style="font-size:12px;color:#94a3b8;margin-top:0">Export or import HTML5/WebGL game saves across mirrors.</p>
      <button type="button" id="gs-exp" class="nh-btn">⬇ Export Game Saves (.json)</button>
      <textarea id="gs-in" class="nh-ta" style="margin-top:8px" placeholder="Paste exported game save JSON..."></textarea>
      <button type="button" id="gs-imp" class="nh-btn" style="margin-top:8px">⬆ Import Game Saves</button>
    `, (b) => {
      b.querySelector("#gs-exp").addEventListener("click", () => {
        const out = {};
        for (let i = 0; i < localStorage.length; i++) {
          const k = localStorage.key(i);
          if (!k.startsWith("nh-") && !k.startsWith("chat-")) out[k] = localStorage.getItem(k);
        }
        const a = document.createElement("a");
        a.href = URL.createObjectURL(new Blob([JSON.stringify(out)], { type: "application/json" }));
        a.download = "noahs-hub-game-saves.json";
        a.click();
      });
      b.querySelector("#gs-imp").addEventListener("click", () => {
        try {
          const obj = JSON.parse(b.querySelector("#gs-in").value);
          for (const [k, v] of Object.entries(obj)) localStorage.setItem(k, v);
          alert("Game saves imported!");
        } catch { alert("Invalid JSON."); }
      });
    });
  }

  // --- 8. COMMAND PALETTE (Ctrl+K / Cmd+K) ---
  const palBg = document.createElement("div");
  palBg.className = "nh-modal-bg hidden";
  palBg.innerHTML = `<div class="nh-pal"><input id="nh-pal-in" class="nh-pal-in" placeholder="Type a command... (Ctrl+K / Cmd+K)" /><div id="nh-pal-list" class="nh-pal-list"></div></div>`;
  document.body.appendChild(palBg);

  const COMMANDS = [
    { name: "🏠 Go to Home", action: () => (location.href = "/home") },
    { name: "💬 Go to Live Chat", action: () => (location.href = "/chat") },
    { name: "🎮 Go to Games", action: () => (location.href = "/games") },
    { name: "📱 Go to Apps", action: () => (location.href = "/apps") },
    { name: "⚙️ Go to Settings", action: () => (location.href = "/settings") },
    { name: "🫧 Launch in blob: URL (Anti-Block)", action: launchBlob },
    { name: "📄 Toggle Fake Google Doc Decoy (Alt+D)", action: () => decoy.classList.toggle("hidden") },
    { name: "📺 Open Split-Screen / PiP Chat", action: () => { pip.classList.remove("hidden"); pip.querySelector("iframe").src = "/chat"; } },
    { name: "🎛️ Toggle Soundboard & Lo-Fi", action: () => sfx.classList.toggle("hidden") },
    { name: "💾 Export / Import Session Profile", action: openProfileManager },
    { name: "🧩 Custom Script / Bookmarklet Injector", action: openScriptInjector },
    { name: "🎮 Game Save Manager", action: openGameSaves },
    { name: `⏱️ Toggle 60s Idle Auto-Lock (${localStorage.getItem(IDLE_KEY) === "1" ? "ON" : "OFF"})`, action: () => {
      const next = localStorage.getItem(IDLE_KEY) === "1" ? "0" : "1";
      localStorage.setItem(IDLE_KEY, next);
      resetIdle();
      alert(`Idle Auto-Lock is now ${next === "1" ? "ON (60s)" : "OFF"}`);
    }},
    { name: "🔒 Lock Back to School Calculator", action: async () => { try { await fetch("/masqr/lock", { method: "POST" }); } catch {} location.replace("/"); } },
  ];

  function openPalette() {
    palBg.classList.remove("hidden");
    const inp = palBg.querySelector("#nh-pal-in");
    inp.value = "";
    renderPal("");
    inp.focus();
  }
  window.openNoahsPalette = openPalette;

  function renderPal(q) {
    const list = palBg.querySelector("#nh-pal-list");
    list.innerHTML = "";
    for (const c of COMMANDS) {
      if (q && !c.name.toLowerCase().includes(q.toLowerCase())) continue;
      const b = document.createElement("button");
      b.type = "button";
      b.className = "nh-pal-item";
      b.textContent = c.name;
      b.addEventListener("click", () => { palBg.classList.add("hidden"); c.action(); });
      list.appendChild(b);
    }
  }
  palBg.querySelector("#nh-pal-in").addEventListener("input", (e) => renderPal(e.target.value));
  palBg.addEventListener("click", (e) => { if (e.target === palBg) palBg.classList.add("hidden"); });

  window.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      palBg.classList.contains("hidden") ? openPalette() : palBg.classList.add("hidden");
    }
    if (e.altKey && e.key.toLowerCase() === "d") {
      e.preventDefault();
      decoy.classList.toggle("hidden");
    }
  });

  // --- 9. SMART WISP AUTO-FAILOVER ---
  (async function wispHealthCheck() {
    const endpoints = [`${location.protocol === "https:" ? "wss:" : "ws:"}//${location.host}/wisp/`];
    for (const ep of endpoints) {
      try {
        const test = new WebSocket(ep);
        test.onopen = () => { localStorage.setItem("nh-fastest-wisp", ep); test.close(); };
        test.onerror = () => {};
      } catch {}
    }
  })();
})();
