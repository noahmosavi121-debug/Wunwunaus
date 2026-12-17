(() => {
  const APPS = [
    { id: "browser", title: "Browser", icon: "fa-globe", type: "iframe", src: "/tabs", w: 960, h: 600 },
    { id: "games", title: "Games", icon: "fa-gamepad", type: "iframe", src: "/games", w: 920, h: 580 },
    { id: "apps", title: "Apps", icon: "fa-border-all", type: "iframe", src: "/apps", w: 900, h: 560 },
    { id: "chat", title: "Chat", icon: "fa-comments", type: "iframe", src: "/chat", w: 880, h: 580 },
    { id: "ai", title: "Hydrogen AI", icon: "fa-wand-magic-sparkles", type: "iframe", src: "/ai", w: 860, h: 580 },
    { id: "music", title: "Synth Player", icon: "fa-music", type: "music", w: 360, h: 320 },
    { id: "notes", title: "Notes & Quests", icon: "fa-note-sticky", type: "notes", w: 400, h: 460 },
    { id: "calc", title: "Calculator", icon: "fa-calculator", type: "calc", w: 310, h: 420 },
    { id: "terminal", title: "Terminal", icon: "fa-terminal", type: "terminal", w: 540, h: 370 },
    { id: "settings", title: "OS Settings", icon: "fa-gear", type: "settings", w: 480, h: 420 },
  ];

  const VIBES = [
    { name: "Cyan", accent: "#00e5ff", accent2: "#818cf8" },
    { name: "Violet", accent: "#a855f7", accent2: "#38bdf8" },
    { name: "Emerald", accent: "#10b981", accent2: "#22d3ee" },
    { name: "Solar", accent: "#f59e0b", accent2: "#ec4899" },
    { name: "Crimson", accent: "#f43f5e", accent2: "#fb923c" },
  ];

  const WALLS = [
    { id: "aurora", name: "Aurora Forest" },
    { id: "midnight", name: "Cosmic Midnight" },
    { id: "crimson", name: "Crimson Dusk" },
    { id: "matrix", name: "Emerald Matrix" },
    { id: "solar", name: "Solar Eclipse" },
  ];

  const openWins = new Map();
  let topZ = 120;
  let synthCtx = null, synthTimer = null, synthOn = false, synthMood = 0;

  const CHORD_SETS = [
    [[261.63, 329.63, 392, 493.88], [220, 261.63, 329.63, 392], [174.61, 220, 261.63, 329.63], [196, 246.94, 293.66, 349.23]],
    [[293.66, 349.23, 440, 523.25], [233.08, 293.66, 349.23, 440], [196, 246.94, 293.66, 392], [220, 261.63, 329.63, 392]],
    [[164.81, 246.94, 329.63, 392], [196, 246.94, 293.66, 369.99], [146.83, 220, 293.66, 369.99], [130.81, 196, 246.94, 329.63]],
  ];

  function getUsername() {
    try {
      const saved = localStorage.getItem("nh-display-name");
      if (saved && saved.trim()) return saved.trim();
      const authRaw = localStorage.getItem("chat-saved-auth");
      if (authRaw) {
        const parsed = JSON.parse(authRaw);
        if (parsed && parsed.username) return parsed.username;
      }
      const chatRaw = localStorage.getItem("chat_user") || localStorage.getItem("username");
      if (chatRaw) {
        if (chatRaw.trim().startsWith("{")) {
          const p = JSON.parse(chatRaw);
          if (p && p.username) return p.username;
        } else if (chatRaw.trim()) return chatRaw.trim();
      }
    } catch {}
    return "Guest";
  }

  // ---- Apply Theme / Wallpaper ----
  function applyWall(id) {
    document.body.dataset.wall = id;
    localStorage.setItem("os-wall", id);
  }
  function applyVibe(idx) {
    const v = VIBES[idx % VIBES.length];
    document.documentElement.style.setProperty("--os-accent", v.accent);
    document.documentElement.style.setProperty("--os-accent-2", v.accent2);
    localStorage.setItem("os-vibe", String(idx % VIBES.length));
  }
  applyWall(localStorage.getItem("os-wall") || "aurora");
  applyVibe(Number(localStorage.getItem("os-vibe") || 0));

  // ---- Boot Screen ----
  const boot = document.getElementById("os-boot");
  const bootName = document.getElementById("os-boot-name");
  if (bootName) bootName.textContent = getUsername();
  document.getElementById("os-boot-enter")?.addEventListener("click", () => {
    boot?.classList.add("hidden");
  });
  if (sessionStorage.getItem("os-unlocked") === "1") {
    boot?.classList.add("hidden");
  } else {
    document.getElementById("os-boot-enter")?.addEventListener("click", () => {
      sessionStorage.setItem("os-unlocked", "1");
    });
  }

  // ---- Clock & Greeting ----
  function updateClock() {
    const now = new Date();
    const use24 = localStorage.getItem("os-24h") === "1";
    const tStr = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: !use24 });
    const dShort = now.toLocaleDateString([], { weekday: "short", month: "short", day: "numeric" });
    const dBig = now.toLocaleDateString([], { weekday: "long", month: "short", day: "numeric" });
    const h = now.getHours();
    const part = h < 5 ? "Good Night" : h < 12 ? "Good Morning" : h < 17 ? "Good Afternoon" : h < 21 ? "Good Evening" : "Good Night";

    const tbClock = document.getElementById("os-tb-clock");
    const dateBig = document.getElementById("os-date-big");
    const timeSub = document.getElementById("os-time-sub");
    const greet = document.getElementById("os-greet");
    if (tbClock) tbClock.textContent = `${dShort}  ${now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: !use24 })}`;
    if (dateBig) dateBig.textContent = dBig;
    if (timeSub) timeSub.textContent = tStr;
    if (greet) greet.textContent = `${part}, ${getUsername()}`;
  }
  updateClock();
  setInterval(updateClock, 1000);

  document.getElementById("os-greet")?.addEventListener("click", () => {
    const cur = getUsername();
    const next = prompt("Set your Hydrogen OS display name:", cur === "Guest" ? "" : cur);
    if (next !== null) {
      const clean = next.trim().slice(0, 24);
      if (clean) localStorage.setItem("nh-display-name", clean);
      else localStorage.removeItem("nh-display-name");
      updateClock();
      if (bootName) bootName.textContent = getUsername();
    }
  });

  // ---- Battery & Backend Ping ----
  const batEl = document.getElementById("os-tb-bat");
  if (batEl && navigator.getBattery) {
    navigator.getBattery().then((bat) => {
      const render = () => {
        batEl.style.display = "inline-flex";
        batEl.textContent = `${bat.charging ? "⚡" : "🔋"} ${Math.round(bat.level * 100)}%`;
      };
      render();
      bat.addEventListener("levelchange", render);
      bat.addEventListener("chargingchange", render);
    }).catch(() => {});
  }

  const pingEl = document.getElementById("os-tb-ping");
  async function checkPing() {
    if (!pingEl) return;
    const target = window.hydrogenApiUrl ? window.hydrogenApiUrl("/") : "/";
    const t0 = performance.now();
    try {
      await fetch(target, { method: "HEAD", mode: "no-cors", cache: "no-store" });
      const ms = Math.round(performance.now() - t0);
      pingEl.textContent = `● ${ms}ms`;
      pingEl.style.color = ms < 200 ? "#4ade80" : ms < 450 ? "#facc15" : "#f87171";
    } catch {
      pingEl.textContent = "● off";
      pingEl.style.color = "#f87171";
    }
  }
  checkPing();
  setInterval(checkPing, 20000);

  // ---- Constellation Particles ----
  const canvas = document.getElementById("os-particles");
  if (canvas) {
    const ctx = canvas.getContext("2d");
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);
    const pts = Array.from({ length: Math.min(46, Math.max(20, Math.floor((w * h) / 29000))) }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35,
      r: 1.1 + Math.random() * 1.5,
    }));
    window.addEventListener("resize", () => { w = canvas.width = window.innerWidth; h = canvas.height = window.innerHeight; });
    function tick() {
      if (localStorage.getItem("os-particles") !== "0") {
        ctx.clearRect(0, 0, w, h);
        for (let i = 0; i < pts.length; i++) {
          const p = pts[i];
          p.x += p.vx; p.y += p.vy;
          if (p.x < 0 || p.x > w) p.vx *= -1;
          if (p.y < 0 || p.y > h) p.vy *= -1;
          ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(186,230,253,0.5)"; ctx.fill();
          for (let j = i + 1; j < pts.length; j++) {
            const q = pts[j];
            const d = (p.x - q.x) ** 2 + (p.y - q.y) ** 2;
            if (d < 15000) {
              ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y);
              ctx.strokeStyle = `rgba(56,189,248,${(1 - d / 15000) * 0.16})`;
              ctx.lineWidth = 1; ctx.stroke();
            }
          }
        }
      } else {
        ctx.clearRect(0, 0, w, h);
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  // ---- Window Manager ----
  const winLayer = document.getElementById("os-windows");
  const activeTitle = document.getElementById("os-tb-active");

  function syncDockDots() {
    document.querySelectorAll(".os-dock-btn[data-app]").forEach((btn) => {
      btn.classList.toggle("running", openWins.has(btn.dataset.app));
    });
  }

  function focusWin(win, appTitle) {
    document.querySelectorAll(".os-win").forEach((w) => w.classList.remove("focused"));
    win.classList.add("focused");
    win.style.zIndex = String(++topZ);
    if (activeTitle) activeTitle.textContent = appTitle || "Hydrogen OS";
  }

  function buildAppBody(app) {
    const wrap = document.createElement("div");
    wrap.className = "os-win-body";

    if (app.type === "iframe") {
      const f = document.createElement("iframe");
      f.src = app.src;
      f.setAttribute("allowfullscreen", "true");
      wrap.appendChild(f);
      return wrap;
    }

    if (app.type === "music") {
      const pad = document.createElement("div");
      pad.className = "os-app-pad";
      pad.innerHTML = `
        <div style="text-align:center;">
          <div style="font-size:15px;font-weight:800;">Hydrogen Ambient Synth</div>
          <div style="font-size:12px;color:#94a3b8;margin-top:2px;">Procedural WebAudio Lo-Fi Chords</div>
        </div>
        <div class="os-eq ${synthOn ? "playing" : ""}" id="os-music-eq"></div>
        <div class="os-chip-row" style="justify-content:center;">
          <button type="button" class="os-chip ${synthMood === 0 ? "active" : ""}" data-mood="0">Chill</button>
          <button type="button" class="os-chip ${synthMood === 1 ? "active" : ""}" data-mood="1">Dreamy</button>
          <button type="button" class="os-chip ${synthMood === 2 ? "active" : ""}" data-mood="2">Deep</button>
        </div>
        <button type="button" class="os-boot-btn" id="os-music-toggle">${synthOn ? "⏸ Pause Synth" : "▶ Play Synth"}</button>
      `;
      const eq = pad.querySelector("#os-music-eq");
      for (let i = 0; i < 14; i++) {
        const s = document.createElement("span");
        s.style.setProperty("--h", `${18 + ((i * 11) % 30)}px`);
        s.style.setProperty("--d", `${0.4 + ((i * 7) % 5) * 0.1}s`);
        s.style.setProperty("--del", `${(i % 6) * 0.08}s`);
        eq.appendChild(s);
      }
      const toggleBtn = pad.querySelector("#os-music-toggle");
      pad.querySelectorAll("[data-mood]").forEach((b) => {
        b.addEventListener("click", () => {
          synthMood = Number(b.dataset.mood);
          pad.querySelectorAll("[data-mood]").forEach((x) => x.classList.remove("active"));
          b.classList.add("active");
        });
      });
      toggleBtn.addEventListener("click", () => {
        synthOn = !synthOn;
        if (synthOn) {
          synthCtx = synthCtx || new (window.AudioContext || window.webkitAudioContext)();
          if (synthCtx.state === "suspended") synthCtx.resume();
          let step = 0;
          const play = () => {
            if (!synthOn || !synthCtx) return;
            const chords = CHORD_SETS[synthMood % CHORD_SETS.length];
            const notes = chords[step++ % chords.length];
            const now = synthCtx.currentTime;
            notes.forEach((freq) => {
              const osc = synthCtx.createOscillator();
              const g = synthCtx.createGain();
              osc.type = "sine"; osc.frequency.setValueAtTime(freq, now);
              g.gain.setValueAtTime(0.0001, now);
              g.gain.exponentialRampToValueAtTime(0.03, now + 0.8);
              g.gain.exponentialRampToValueAtTime(0.0001, now + 3.4);
              osc.connect(g); g.connect(synthCtx.destination);
              osc.start(now); osc.stop(now + 3.5);
            });
          };
          play();
          synthTimer = setInterval(play, 3300);
        } else {
          clearInterval(synthTimer);
        }
        eq.classList.toggle("playing", synthOn);
        toggleBtn.textContent = synthOn ? "⏸ Pause Synth" : "▶ Play Synth";
      });
      wrap.appendChild(pad);
      return wrap;
    }

    if (app.type === "notes") {
      const pad = document.createElement("div");
      pad.className = "os-app-pad";
      pad.innerHTML = `
        <div style="font-size:12px;font-weight:700;color:#94a3b8;text-transform:uppercase;">Scratchpad (Auto-Saved)</div>
        <textarea id="os-notes-ta" placeholder="Write notes, links, or ideas..." style="width:100%;height:140px;background:rgba(0,0,0,0.35);border:1px solid rgba(255,255,255,0.1);border-radius:12px;padding:10px;color:#f8fafc;font-family:inherit;font-size:13px;resize:vertical;outline:none;"></textarea>
        <div style="display:flex;justify-content:space-between;font-size:12px;font-weight:700;color:#94a3b8;text-transform:uppercase;">
          <span>Quests</span><span id="os-q-cnt" style="color:var(--os-accent);">0/0</span>
        </div>
        <form id="os-q-form" style="display:flex;gap:6px;">
          <input id="os-q-in" placeholder="Add a quest..." style="flex:1;background:rgba(0,0,0,0.35);border:1px solid rgba(255,255,255,0.12);border-radius:10px;padding:7px 10px;color:#fff;font-size:12.5px;outline:none;">
          <button type="submit" class="os-chip active">+</button>
        </form>
        <div id="os-q-list" style="display:flex;flex-direction:column;gap:5px;overflow-y:auto;"></div>
      `;
      const ta = pad.querySelector("#os-notes-ta");
      ta.value = localStorage.getItem("nh-tabs-notes") || "";
      ta.addEventListener("input", () => localStorage.setItem("nh-tabs-notes", ta.value));

      const qList = pad.querySelector("#os-q-list");
      const qCnt = pad.querySelector("#os-q-cnt");
      const getQ = () => { try { return JSON.parse(localStorage.getItem("nh-hub-todos") || "[]"); } catch { return []; } };
      const saveQ = (l) => { localStorage.setItem("nh-hub-todos", JSON.stringify(l)); renderQ(); };
      const renderQ = () => {
        const l = getQ();
        qCnt.textContent = `${l.filter((x) => x.done).length}/${l.length}`;
        qList.innerHTML = "";
        l.forEach((t, i) => {
          const row = document.createElement("div");
          row.style.cssText = "display:flex;justify-content:space-between;align-items:center;padding:6px 10px;border-radius:9px;background:rgba(255,255,255,0.05);font-size:12.5px;cursor:pointer;";
          const sp = document.createElement("span");
          sp.textContent = (t.done ? "✓ " : "○ ") + t.text;
          if (t.done) sp.style.cssText = "text-decoration:line-through;color:#64748b;";
          row.addEventListener("click", () => { const n = getQ(); n[i].done = !n[i].done; saveQ(n); });
          const del = document.createElement("button");
          del.textContent = "✕"; del.style.cssText = "background:none;border:none;color:#64748b;cursor:pointer;";
          del.addEventListener("click", (e) => { e.stopPropagation(); const n = getQ(); n.splice(i, 1); saveQ(n); });
          row.appendChild(sp); row.appendChild(del); qList.appendChild(row);
        });
      };
      renderQ();
      pad.querySelector("#os-q-form").addEventListener("submit", (e) => {
        e.preventDefault();
        const inp = pad.querySelector("#os-q-in");
        const v = inp.value.trim(); if (!v) return;
        const n = getQ(); n.unshift({ text: v, done: false }); saveQ(n); inp.value = "";
      });
      wrap.appendChild(pad);
      return wrap;
    }

    if (app.type === "calc") {
      const pad = document.createElement("div");
      pad.className = "os-app-pad";
      let expr = "";
      pad.innerHTML = `<div class="os-calc-disp" id="os-calc-d">0</div><div class="os-calc-grid"></div>`;
      const disp = pad.querySelector("#os-calc-d");
      const grid = pad.querySelector(".os-calc-grid");
      const keys = ["C","(",")","/","7","8","9","*","4","5","6","-","1","2","3","+","0",".","⌫","="];
      keys.forEach((k) => {
        const b = document.createElement("button");
        b.type = "button";
        b.textContent = k;
        b.className = "os-calc-btn" + (k === "=" ? " eq" : ["+","-","*","/","(",")","C","⌫"].includes(k) ? " op" : "");
        b.addEventListener("click", () => {
          if (k === "C") expr = "";
          else if (k === "⌫") expr = expr.slice(0, -1);
          else if (k === "=") {
            try {
              if (/^[0-9+\-*/().\s]+$/.test(expr)) {
                const v = Function(`"use strict";return (${expr})`)();
                expr = Number.isFinite(v) ? String(Number(v.toFixed(6))) : "";
              }
            } catch { expr = ""; }
          } else expr += k;
          disp.textContent = expr || "0";
        });
        grid.appendChild(b);
      });
      wrap.appendChild(pad);
      return wrap;
    }

    if (app.type === "terminal") {
      const pad = document.createElement("div");
      pad.className = "os-app-pad";
      pad.innerHTML = `
        <div class="os-term-out" id="os-tout">Hydrogen OS v5 Terminal\nType 'help' for commands.\n</div>
        <form class="os-term-in" id="os-tform"><span style="color:var(--os-accent);">$</span><input id="os-tin" autocomplete="off" placeholder="enter command..."></form>
      `;
      const out = pad.querySelector("#os-tout");
      const inp = pad.querySelector("#os-tin");
      const print = (t) => { out.textContent += t + "\n"; out.scrollTop = out.scrollHeight; };
      pad.querySelector("#os-tform").addEventListener("submit", (e) => {
        e.preventDefault();
        const raw = inp.value.trim(); inp.value = "";
        if (!raw) return;
        print(`$ ${raw}`);
        const [cmd, ...rest] = raw.split(/\s+/);
        const arg = rest.join(" ").toLowerCase();
        if (cmd === "help") print("Commands: help, whoami, date, neofetch, wall <aurora|midnight|crimson|matrix|solar>, open <browser|games|apps|chat|ai|music|notes|calc|settings>, clear");
        else if (cmd === "whoami") print(getUsername());
        else if (cmd === "date") print(new Date().toString());
        else if (cmd === "clear") out.textContent = "";
        else if (cmd === "neofetch") print(`OS: Hydrogen OS v5\nUser: ${getUsername()}\nWallpaper: ${document.body.dataset.wall}\nOpen Windows: ${openWins.size}\nScreen: ${innerWidth}x${innerHeight}`);
        else if (cmd === "wall") {
          const found = WALLS.find((w) => w.id === arg);
          if (found) { applyWall(found.id); print(`Wallpaper set to ${found.name}`); }
          else print("Available: " + WALLS.map((w) => w.id).join(", "));
        } else if (cmd === "open") {
          const target = APPS.find((a) => a.id === arg);
          if (target) { openApp(target.id); print(`Launched ${target.title}`); }
          else print("Unknown app. Try: browser, games, apps, chat, ai, music, notes, calc, settings");
        } else print(`Command not found: ${cmd}`);
      });
      wrap.appendChild(pad);
      return wrap;
    }

    if (app.type === "settings") {
      const pad = document.createElement("div");
      pad.className = "os-app-pad";
      pad.innerHTML = `
        <div style="font-size:12px;font-weight:700;color:#94a3b8;text-transform:uppercase;">Wallpaper</div>
        <div class="os-chip-row" id="os-set-walls"></div>
        <div style="font-size:12px;font-weight:700;color:#94a3b8;text-transform:uppercase;margin-top:6px;">Accent Vibe</div>
        <div class="os-chip-row" id="os-set-vibes"></div>
        <div style="font-size:12px;font-weight:700;color:#94a3b8;text-transform:uppercase;margin-top:6px;">Desktop Options</div>
        <div class="os-chip-row">
          <button type="button" class="os-chip" id="os-set-24h">Clock: ${localStorage.getItem("os-24h") === "1" ? "24h" : "12h"}</button>
          <button type="button" class="os-chip" id="os-set-pts">Particles: ${localStorage.getItem("os-particles") === "0" ? "Off" : "On"}</button>
          <button type="button" class="os-chip" id="os-set-full-page">Open Full Settings Page</button>
        </div>
      `;
      const wr = pad.querySelector("#os-set-walls");
      WALLS.forEach((w) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "os-chip" + (document.body.dataset.wall === w.id ? " active" : "");
        b.textContent = w.name;
        b.addEventListener("click", () => {
          applyWall(w.id);
          wr.querySelectorAll(".os-chip").forEach((x) => x.classList.remove("active"));
          b.classList.add("active");
        });
        wr.appendChild(b);
      });
      const vr = pad.querySelector("#os-set-vibes");
      VIBES.forEach((v, idx) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "os-chip" + (Number(localStorage.getItem("os-vibe") || 0) === idx ? " active" : "");
        b.textContent = v.name;
        b.addEventListener("click", () => {
          applyVibe(idx);
          vr.querySelectorAll(".os-chip").forEach((x) => x.classList.remove("active"));
          b.classList.add("active");
        });
        vr.appendChild(b);
      });
      pad.querySelector("#os-set-24h").addEventListener("click", (e) => {
        const next = localStorage.getItem("os-24h") === "1" ? "0" : "1";
        localStorage.setItem("os-24h", next);
        e.target.textContent = `Clock: ${next === "1" ? "24h" : "12h"}`;
        updateClock();
      });
      pad.querySelector("#os-set-pts").addEventListener("click", (e) => {
        const next = localStorage.getItem("os-particles") === "0" ? "1" : "0";
        localStorage.setItem("os-particles", next);
        e.target.textContent = `Particles: ${next === "1" ? "On" : "Off"}`;
      });
      pad.querySelector("#os-set-full-page").addEventListener("click", () => {
        location.href = "/settings";
      });
      wrap.appendChild(pad);
      return wrap;
    }

    return wrap;
  }

  function makeDraggable(win, handle, appTitle) {
    let dragging = false, sx = 0, sy = 0, ox = 0, oy = 0;
    const onMove = (e) => {
      if (!dragging) return;
      const p = e.touches ? e.touches[0] : e;
      win.style.left = Math.max(0, Math.min(window.innerWidth - 120, ox + (p.clientX - sx))) + "px";
      win.style.top = Math.max(36, Math.min(window.innerHeight - 90, oy + (p.clientY - sy))) + "px";
    };
    const onUp = () => {
      dragging = false;
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
      window.removeEventListener("touchmove", onMove);
      window.removeEventListener("touchend", onUp);
    };
    const onDown = (e) => {
      if (e.target.closest(".os-dot") || win.classList.contains("maximized")) return;
      focusWin(win, appTitle);
      const p = e.touches ? e.touches[0] : e;
      dragging = true;
      sx = p.clientX; sy = p.clientY;
      ox = win.offsetLeft; oy = win.offsetTop;
      window.addEventListener("mousemove", onMove);
      window.addEventListener("mouseup", onUp);
      window.addEventListener("touchmove", onMove, { passive: true });
      window.addEventListener("touchend", onUp);
    };
    handle.addEventListener("mousedown", onDown);
    handle.addEventListener("touchstart", onDown, { passive: true });
  }

  function makeResizable(win, handle) {
    let resizing = false, sx = 0, sy = 0, sw = 0, sh = 0;
    const onMove = (e) => {
      if (!resizing) return;
      const p = e.touches ? e.touches[0] : e;
      win.style.width = Math.max(280, sw + (p.clientX - sx)) + "px";
      win.style.height = Math.max(200, sh + (p.clientY - sy)) + "px";
    };
    const onUp = () => {
      resizing = false;
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
      window.removeEventListener("touchmove", onMove);
      window.removeEventListener("touchend", onUp);
    };
    const onDown = (e) => {
      e.stopPropagation();
      const p = e.touches ? e.touches[0] : e;
      resizing = true;
      sx = p.clientX; sy = p.clientY;
      sw = win.offsetWidth; sh = win.offsetHeight;
      window.addEventListener("mousemove", onMove);
      window.addEventListener("mouseup", onUp);
      window.addEventListener("touchmove", onMove, { passive: true });
      window.addEventListener("touchend", onUp);
    };
    handle.addEventListener("mousedown", onDown);
    handle.addEventListener("touchstart", onDown, { passive: true });
  }

  window.openApp = function openApp(id, queryOverride) {
    const app = APPS.find((a) => a.id === id);
    if (!app) return;

    if (openWins.has(id) && !queryOverride) {
      const existing = openWins.get(id);
      existing.classList.remove("minimized");
      focusWin(existing, app.title);
      return;
    }
    if (openWins.has(id) && queryOverride) {
      openWins.get(id).remove();
      openWins.delete(id);
    }

    const win = document.createElement("div");
    win.className = "os-win";
    const w = Math.min(app.w, window.innerWidth - 28);
    const h = Math.min(app.h, window.innerHeight - 130);
    const offset = (openWins.size % 6) * 24;
    win.style.width = `${w}px`;
    win.style.height = `${h}px`;
    win.style.left = `${Math.max(12, Math.round((window.innerWidth - w) / 2) + offset - 30)}px`;
    win.style.top = `${Math.max(46, Math.round((window.innerHeight - h) / 2) + offset - 20)}px`;

    const head = document.createElement("div");
    head.className = "os-win-head";
    head.innerHTML = `
      <div class="os-dots">
        <button type="button" class="os-dot os-dot-close" title="Close"></button>
        <button type="button" class="os-dot os-dot-min" title="Minimize"></button>
        <button type="button" class="os-dot os-dot-max" title="Maximize"></button>
      </div>
      <div class="os-win-title"><i class="fa-solid ${app.icon}" style="color:var(--os-accent)"></i> ${app.title}</div>
      <div style="width:48px;"></div>
    `;

    const body = buildAppBody(app);
    const resizer = document.createElement("div");
    resizer.className = "os-win-resize";

    win.appendChild(head);
    win.appendChild(body);
    win.appendChild(resizer);
    winLayer.appendChild(win);

    openWins.set(id, win);
    syncDockDots();
    focusWin(win, app.title);

    win.addEventListener("mousedown", () => focusWin(win, app.title));
    head.querySelector(".os-dot-close").addEventListener("click", () => {
      win.remove();
      openWins.delete(id);
      syncDockDots();
      if (activeTitle) activeTitle.textContent = "Hydrogen OS";
    });
    head.querySelector(".os-dot-min").addEventListener("click", () => {
      win.classList.add("minimized");
      if (activeTitle) activeTitle.textContent = "Hydrogen OS";
    });
    head.querySelector(".os-dot-max").addEventListener("click", () => {
      win.classList.toggle("maximized");
    });

    makeDraggable(win, head, app.title);
    makeResizable(win, resizer);
  };

  // ---- Render Desktop Icons & Dock ----
  const deskIcons = document.getElementById("os-desktop-icons");
  if (deskIcons) {
    ["browser","games","apps","chat","ai","music","notes","calc"].forEach((id) => {
      const a = APPS.find((x) => x.id === id);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "os-desk-icon";
      btn.innerHTML = `<i class="fa-solid ${a.icon}"></i><span>${a.title.replace("Hydrogen ", "").replace(" & Quests", "")}</span>`;
      btn.addEventListener("click", () => window.openApp(a.id));
      deskIcons.appendChild(btn);
    });
  }

  const dock = document.getElementById("os-dock");
  if (dock) {
    APPS.forEach((a, i) => {
      if (i === 5) {
        const sep = document.createElement("div");
        sep.className = "os-dock-sep";
        dock.appendChild(sep);
      }
      const b = document.createElement("button");
      b.type = "button";
      b.className = "os-dock-btn";
      b.dataset.app = a.id;
      b.title = a.title;
      b.innerHTML = `<i class="fa-solid ${a.icon}"></i>`;
      b.addEventListener("click", () => window.openApp(a.id));
      dock.appendChild(b);
    });
    const btns = Array.from(dock.querySelectorAll(".os-dock-btn"));
    dock.addEventListener("mousemove", (e) => {
      btns.forEach((btn) => {
        const r = btn.getBoundingClientRect();
        const dist = Math.abs(e.clientX - (r.left + r.width / 2));
        const sc = dist < 100 ? 1 + (1 - dist / 100) * 0.34 : 1;
        btn.style.transform = `scale(${sc.toFixed(2)}) translateY(${dist < 100 ? -(1 - dist / 100) * 6 : 0}px)`;
      });
    });
    dock.addEventListener("mouseleave", () => btns.forEach((b) => { b.style.transform = ""; }));
  }

  // ---- Desktop Search Bar -> Launch in Browser Window ----
  document.getElementById("os-search-form")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const q = (document.getElementById("os-search-input")?.value || "").trim();
    if (!q) { window.openApp("browser"); return; }
    if (typeof navigate === "function") {
      await navigate(q, "/tabs");
    } else {
      window.openApp("browser");
    }
  });

  // ---- Spotlight Launcher (Ctrl/Cmd+K) ----
  const spot = document.getElementById("os-spotlight");
  const spotIn = document.getElementById("os-spot-in");
  const spotList = document.getElementById("os-spot-list");
  function renderSpot(q = "") {
    if (!spotList) return;
    const term = q.toLowerCase().trim();
    spotList.innerHTML = "";
    APPS.filter((a) => a.title.toLowerCase().includes(term) || a.id.includes(term)).forEach((a) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "os-spot-item";
      b.innerHTML = `<i class="fa-solid ${a.icon}"></i><span>${a.title}</span>`;
      b.addEventListener("click", () => { spot.classList.add("hidden"); window.openApp(a.id); });
      spotList.appendChild(b);
    });
  }
  function toggleSpot() {
    spot.classList.toggle("hidden");
    if (!spot.classList.contains("hidden")) {
      spotIn.value = ""; renderSpot(""); setTimeout(() => spotIn.focus(), 20);
    }
  }
  document.getElementById("os-tb-logo")?.addEventListener("click", toggleSpot);
  document.getElementById("os-tb-spot")?.addEventListener("click", toggleSpot);
  spot?.addEventListener("click", (e) => { if (e.target === spot) spot.classList.add("hidden"); });
  spotIn?.addEventListener("input", () => renderSpot(spotIn.value));
  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); toggleSpot(); }
    if (e.key === "Escape") { spot?.classList.add("hidden"); ctx?.classList.add("hidden"); }
  });

  // ---- Fullscreen & Show Desktop ----
  document.getElementById("os-tb-fs")?.addEventListener("click", () => {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(() => {});
    else document.exitFullscreen?.().catch(() => {});
  });

  // ---- Desktop Context Menu ----
  const ctx = document.getElementById("os-ctx");
  document.addEventListener("contextmenu", (e) => {
    if (e.target.closest(".os-win") || e.target.closest(".os-dock")) return;
    e.preventDefault();
    ctx.style.left = Math.min(window.innerWidth - 190, e.clientX) + "px";
    ctx.style.top = Math.min(window.innerHeight - 170, e.clientY) + "px";
    ctx.classList.remove("hidden");
  });
  document.addEventListener("click", () => ctx?.classList.add("hidden"));
  ctx?.querySelectorAll("[data-ctx]").forEach((b) => {
    b.addEventListener("click", () => {
      const a = b.dataset.ctx;
      if (a === "term") window.openApp("terminal");
      else if (a === "settings") window.openApp("settings");
      else if (a === "wall") {
        const cur = WALLS.findIndex((w) => w.id === document.body.dataset.wall);
        applyWall(WALLS[(cur + 1) % WALLS.length].id);
      } else if (a === "desktop") {
        openWins.forEach((w) => w.classList.add("minimized"));
      }
    });
  });
})();
