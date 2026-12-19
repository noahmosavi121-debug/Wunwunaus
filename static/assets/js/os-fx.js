/* Hydrogen OS FX, Physics, Wallpapers, Folders, Widgets, Screensaver & QoL Engine */
(() => {
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // ---------------- Shared Now Playing Broadcaster ----------------
  window.osSetNowPlaying = function osSetNowPlaying(label) {
    const clean = String(label || "").trim().slice(0, 60);
    if (clean) localStorage.setItem("os-now-playing", clean);
    else localStorage.removeItem("os-now-playing");
    const sub = document.querySelector("#os-w-synth small");
    if (sub && clean) sub.textContent = clean;
    else if (sub) sub.textContent = "Tap to play";
    document.querySelectorAll("iframe").forEach((f) => {
      try { f.contentWindow?.postMessage({ type: "hydrogen-now-playing", value: clean }, "*"); } catch {}
    });
  };

  window.osGetProfileMeta = function osGetProfileMeta() {
    const accent = getComputedStyle(document.documentElement).getPropertyValue("--os-accent").trim() || "#00e5ff";
    const streak = Number(localStorage.getItem("os-streak") || 1);
    const nowPlaying = localStorage.getItem("os-now-playing") || "";
    const status = localStorage.getItem("os-custom-status") || "Online on Hydrogen OS";
    return { accent, streak, nowPlaying, status };
  };

  window.addEventListener("message", (e) => {
    if (e.data?.type === "hydrogen-request-meta") {
      try { e.source?.postMessage({ type: "hydrogen-meta-reply", meta: window.osGetProfileMeta() }, "*"); } catch {}
    }
  });

  // ---------------- Clipboard History Tracker ----------------
  const CLIP_KEY = "os-clip-history";
  window.osGetClipboardHistory = () => {
    try { return JSON.parse(localStorage.getItem(CLIP_KEY) || "[]"); } catch { return []; }
  };
  window.osPushClip = (text) => {
    const clean = String(text || "").trim();
    if (!clean) return;
    const list = window.osGetClipboardHistory().filter((x) => x.text !== clean);
    list.unshift({ text: clean.slice(0, 2000), ts: Date.now() });
    localStorage.setItem(CLIP_KEY, JSON.stringify(list.slice(0, 20)));
  };
  document.addEventListener("copy", () => {
    const sel = String(window.getSelection?.() || "").trim();
    if (sel) window.osPushClip(sel);
  });
  if (navigator.clipboard?.writeText) {
    const origWrite = navigator.clipboard.writeText.bind(navigator.clipboard);
    navigator.clipboard.writeText = (t) => {
      try { window.osPushClip(t); } catch {}
      return origWrite(t);
    };
  }

  // ---------------- Boot Chime & Custom Tagline ----------------
  window.osPlayBootChime = function osPlayBootChime() {
    if (localStorage.getItem("os-boot-sound") === "0") return;
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const now = ctx.currentTime;
      const notes = [261.63, 329.63, 392.0, 523.25];
      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = i === 3 ? "triangle" : "sine";
        osc.frequency.setValueAtTime(freq, now + i * 0.09);
        g.gain.setValueAtTime(0.0001, now + i * 0.09);
        g.gain.exponentialRampToValueAtTime(0.08, now + i * 0.09 + 0.03);
        g.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.09 + 0.72);
        osc.connect(g);
        g.connect(ctx.destination);
        osc.start(now + i * 0.09);
        osc.stop(now + i * 0.09 + 0.78);
      });
    } catch {}
  };

  function applyBootTagline() {
    const card = document.querySelector(".os-boot-card");
    if (!card) return;
    let el = document.getElementById("os-boot-tagline");
    if (!el) {
      el = document.createElement("div");
      el.id = "os-boot-tagline";
      el.className = "os-boot-tagline";
      const sub = card.querySelector(".os-boot-sub");
      sub?.after(el);
    }
    el.textContent = localStorage.getItem("os-boot-tagline") || "Your personal glass desktop in the browser.";
  }

  // ---------------- Animated Video & Live Scene Wallpapers ----------------
  let sceneRaf = null;
  let videoEl = null;
  let sceneCanvas = null;

  function ensureWallLayers() {
    if (!videoEl) {
      videoEl = document.createElement("video");
      videoEl.id = "os-video-wall";
      videoEl.className = "os-video-wall hidden";
      videoEl.autoplay = true;
      videoEl.loop = true;
      videoEl.muted = true;
      videoEl.playsInline = true;
      document.body.prepend(videoEl);
    }
    if (!sceneCanvas) {
      sceneCanvas = document.createElement("canvas");
      sceneCanvas.id = "os-scene-wall";
      sceneCanvas.className = "os-scene-wall hidden";
      document.body.prepend(sceneCanvas);
    }
  }

  window.osSetVideoWallpaper = function (url) {
    ensureWallLayers();
    stopScene();
    if (!url) {
      videoEl.pause();
      videoEl.removeAttribute("src");
      videoEl.classList.add("hidden");
      localStorage.removeItem("os-video-wall-url");
      return;
    }
    videoEl.src = url;
    videoEl.classList.remove("hidden");
    videoEl.play?.().catch(() => {});
    localStorage.setItem("os-video-wall-url", url);
    localStorage.removeItem("os-scene-wall");
  };

  function stopScene() {
    if (sceneRaf) { cancelAnimationFrame(sceneRaf); sceneRaf = null; }
    sceneCanvas?.classList.add("hidden");
  }

  window.osSetLiveScene = function (mode) {
    ensureWallLayers();
    if (videoEl) { videoEl.pause(); videoEl.classList.add("hidden"); }
    stopScene();
    if (!mode || mode === "off") {
      localStorage.removeItem("os-scene-wall");
      return;
    }
    localStorage.setItem("os-scene-wall", mode);
    localStorage.removeItem("os-video-wall-url");
    sceneCanvas.classList.remove("hidden");
    const ctx = sceneCanvas.getContext("2d");
    const resize = () => { sceneCanvas.width = innerWidth; sceneCanvas.height = innerHeight; };
    resize();

    const drops = Array.from({ length: 140 }, () => ({ x: Math.random() * innerWidth, y: Math.random() * innerHeight, l: 12 + Math.random() * 24, s: 7 + Math.random() * 10 }));
    const embers = Array.from({ length: 85 }, () => ({ x: innerWidth * (0.2 + Math.random() * 0.6), y: innerHeight * (0.65 + Math.random() * 0.35), r: 1.5 + Math.random() * 3.5, vx: (Math.random() - 0.5) * 1.1, vy: -1 - Math.random() * 2.2, a: 0.4 + Math.random() * 0.6 }));
    let t = 0;

    const frame = () => {
      if (sceneCanvas.classList.contains("hidden")) return;
      const w = sceneCanvas.width, h = sceneCanvas.height;
      t += 0.016;
      if (mode === "tokyo") {
        const g = ctx.createLinearGradient(0, 0, 0, h);
        g.addColorStop(0, "#050516");
        g.addColorStop(0.55, "#150e32");
        g.addColorStop(1, "#0b1a2e");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
        // Neon reflections
        const signs = [
          { x: w * 0.14, y: h * 0.25, c: "#ff2a85" },
          { x: w * 0.32, y: h * 0.34, c: "#00e5ff" },
          { x: w * 0.68, y: h * 0.22, c: "#a855f7" },
          { x: w * 0.84, y: h * 0.36, c: "#f59e0b" },
        ];
        signs.forEach((s, i) => {
          const pulse = 0.65 + 0.35 * Math.sin(t * 2.2 + i * 1.7);
          const rg = ctx.createRadialGradient(s.x, s.y, 10, s.x, s.y, 210);
          rg.addColorStop(0, s.c + Math.round(pulse * 95).toString(16).padStart(2, "0"));
          rg.addColorStop(1, "rgba(0,0,0,0)");
          ctx.fillStyle = rg;
          ctx.fillRect(0, 0, w, h);
          // Street puddle reflection
          ctx.fillStyle = s.c + "22";
          ctx.fillRect(s.x - 45, h * 0.72, 90, h * 0.28);
        });
        // Silhouettes
        ctx.fillStyle = "rgba(4,6,18,0.85)";
        ctx.fillRect(0, 0, w * 0.12, h);
        ctx.fillRect(w * 0.88, 0, w * 0.12, h);
        ctx.strokeStyle = "rgba(186,230,253,0.42)";
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        drops.forEach((d) => {
          ctx.moveTo(d.x, d.y);
          ctx.lineTo(d.x - 3, d.y + d.l);
          d.y += d.s;
          d.x -= 1.2;
          if (d.y > h) { d.y = -30; d.x = Math.random() * (w + 100); }
        });
        ctx.stroke();
      } else if (mode === "neon") {
        const g = ctx.createLinearGradient(0, 0, 0, h);
        g.addColorStop(0, "#090218");
        g.addColorStop(0.55, "#230a3f");
        g.addColorStop(1, "#020617");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
        // Synth sun
        const sunY = h * 0.44;
        const sg = ctx.createLinearGradient(0, sunY - 120, 0, sunY + 120);
        sg.addColorStop(0, "#fde047");
        sg.addColorStop(0.5, "#f43f5e");
        sg.addColorStop(1, "#a855f7");
        ctx.fillStyle = sg;
        ctx.beginPath();
        ctx.arc(w / 2, sunY, 110, 0, Math.PI * 2);
        ctx.fill();
        // Moving perspective grid
        ctx.fillStyle = "#080416";
        ctx.fillRect(0, h * 0.52, w, h * 0.48);
        ctx.strokeStyle = "rgba(0,229,255,0.45)";
        ctx.lineWidth = 1.2;
        const horizon = h * 0.52;
        for (let i = -14; i <= 14; i++) {
          ctx.beginPath();
          ctx.moveTo(w / 2 + i * 32, horizon);
          ctx.lineTo(w / 2 + i * 190, h);
          ctx.stroke();
        }
        const scroll = (t * 60) % 45;
        for (let y = 0; y < 12; y++) {
          const p = (y * 45 + scroll) / (12 * 45);
          const yy = horizon + p * p * (h - horizon);
          ctx.beginPath();
          ctx.moveTo(0, yy);
          ctx.lineTo(w, yy);
          ctx.stroke();
        }
      } else if (mode === "fireplace") {
        const g = ctx.createRadialGradient(w / 2, h * 0.85, 30, w / 2, h * 0.72, Math.max(w, h) * 0.75);
        g.addColorStop(0, "#7c2d12");
        g.addColorStop(0.35, "#3b0f0a");
        g.addColorStop(1, "#090405");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
        // Flames
        for (let i = 0; i < 6; i++) {
          const sway = Math.sin(t * 4.5 + i * 1.4) * 28;
          const fh = 130 + 60 * Math.sin(t * 6 + i * 2.1);
          const fx = w / 2 + (i - 2.5) * 44;
          const fg = ctx.createRadialGradient(fx, h - 40, 8, fx + sway * 0.4, h - fh * 0.7, fh);
          fg.addColorStop(0, "rgba(254,240,138,0.68)");
          fg.addColorStop(0.4, "rgba(249,115,22,0.45)");
          fg.addColorStop(1, "rgba(185,28,28,0)");
          ctx.fillStyle = fg;
          ctx.beginPath();
          ctx.arc(fx + sway * 0.3, h - fh * 0.4, fh * 0.75, 0, Math.PI * 2);
          ctx.fill();
        }
        embers.forEach((e) => {
          e.x += e.vx + Math.sin(t * 3 + e.y * 0.02) * 0.5;
          e.y += e.vy;
          e.a -= 0.003;
          if (e.y < h * 0.1 || e.a <= 0) {
            e.x = w * (0.3 + Math.random() * 0.4);
            e.y = h * (0.82 + Math.random() * 0.18);
            e.a = 0.7 + Math.random() * 0.3;
          }
          ctx.fillStyle = `rgba(253,186,116,${e.a.toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
          ctx.fill();
        });
      }
      sceneRaf = requestAnimationFrame(frame);
    };
    sceneRaf = requestAnimationFrame(frame);
  };

  // ---------------- Cursor Trail FX ----------------
  const trailCanvas = document.createElement("canvas");
  trailCanvas.id = "os-trail-canvas";
  document.body.appendChild(trailCanvas);
  const tCtx = trailCanvas.getContext("2d");
  const resizeTrail = () => { trailCanvas.width = innerWidth; trailCanvas.height = innerHeight; };
  resizeTrail();
  window.addEventListener("resize", resizeTrail);

  let trailPts = [];
  window.addEventListener("pointermove", (e) => {
    const mode = localStorage.getItem("os-cursor-trail") || "off";
    if (mode === "off") return;
    if (mode === "spark") {
      for (let i = 0; i < 2; i++) {
        trailPts.push({ x: e.clientX, y: e.clientY, vx: (Math.random() - 0.5) * 2.5, vy: (Math.random() - 0.5) * 2.5, life: 1, r: 2 + Math.random() * 2.5, mode });
      }
    } else {
      trailPts.push({ x: e.clientX, y: e.clientY, vx: 0, vy: 0, life: 1, r: mode === "pixel" ? 7 : 6, mode });
    }
    if (trailPts.length > 90) trailPts.splice(0, trailPts.length - 90);
  });

  function renderTrail() {
    tCtx.clearRect(0, 0, trailCanvas.width, trailCanvas.height);
    const accent = getComputedStyle(document.documentElement).getPropertyValue("--os-accent").trim() || "#00e5ff";
    const mode = localStorage.getItem("os-cursor-trail") || "off";
    if (mode === "comet" && trailPts.length > 1) {
      for (let i = 1; i < trailPts.length; i++) {
        const a = trailPts[i - 1], b = trailPts[i];
        tCtx.strokeStyle = accent;
        tCtx.globalAlpha = b.life * 0.7;
        tCtx.lineWidth = Math.max(1, b.life * 7);
        tCtx.lineCap = "round";
        tCtx.beginPath();
        tCtx.moveTo(a.x, a.y);
        tCtx.lineTo(b.x, b.y);
        tCtx.stroke();
      }
      tCtx.globalAlpha = 1;
    }
    trailPts = trailPts.filter((p) => {
      p.life -= p.mode === "comet" ? 0.045 : 0.035;
      p.x += p.vx;
      p.y += p.vy;
      if (p.life <= 0) return false;
      if (p.mode !== "comet") {
        tCtx.globalAlpha = p.life;
        tCtx.fillStyle = accent;
        if (p.mode === "pixel") {
          const s = p.r * p.life;
          tCtx.fillRect(Math.round(p.x / 6) * 6, Math.round(p.y / 6) * 6, s, s);
        } else {
          tCtx.beginPath();
          tCtx.arc(p.x, p.y, p.r * p.life, 0, Math.PI * 2);
          tCtx.fill();
        }
      }
      return true;
    });
    tCtx.globalAlpha = 1;
    requestAnimationFrame(renderTrail);
  }
  renderTrail();

  // ---------------- Window Genie Physics ----------------
  function setGenieVars(win, appId) {
    const dockBtn = document.querySelector(`.os-dock-btn[data-app="${appId}"], .os-dock-folder`);
    const wr = win.getBoundingClientRect();
    const dr = dockBtn ? dockBtn.getBoundingClientRect() : { left: innerWidth / 2, top: innerHeight - 36, width: 40, height: 40 };
    const gx = Math.round((dr.left + dr.width / 2) - (wr.left + wr.width / 2));
    const gy = Math.round((dr.top + dr.height / 2) - (wr.top + wr.height / 2));
    win.style.setProperty("--gx", `${gx}px`);
    win.style.setProperty("--gy", `${gy}px`);
  }
  window.osGenieMinimize = function (win, appId) {
    if (!win) return;
    setGenieVars(win, appId);
    win.classList.remove("genie-in");
    win.classList.add("genie-out");
    setTimeout(() => {
      win.classList.add("minimized");
      win.classList.remove("genie-out");
    }, 330);
  };
  window.osGenieRestore = function (win, appId) {
    if (!win) return;
    win.classList.remove("minimized", "genie-out");
    setGenieVars(win, appId);
    win.classList.remove("genie-in");
    void win.offsetWidth;
    win.classList.add("genie-in");
    setTimeout(() => win.classList.remove("genie-in"), 450);
  };

  // ---------------- 3D Tilt on Desktop Cards ----------------
  function applyTilt() {
    document.addEventListener("pointermove", (e) => {
      if (localStorage.getItem("os-3d-tilt") === "0") return;
      document.querySelectorAll(".os-widget, .os-desk-icon, .os-hero").forEach((el) => {
        if (el.classList.contains("os-w-floating") && el.dataset.dragging === "1") return;
        const r = el.getBoundingClientRect();
        const inside = e.clientX >= r.left - 18 && e.clientX <= r.right + 18 && e.clientY >= r.top - 18 && e.clientY <= r.bottom + 18;
        if (!inside) {
          if (el.dataset.tilted === "1") { el.style.transform = ""; el.dataset.tilted = "0"; }
          return;
        }
        const px = (e.clientX - r.left) / Math.max(1, r.width) - 0.5;
        const py = (e.clientY - r.top) / Math.max(1, r.height) - 0.5;
        const strength = el.classList.contains("os-hero") ? 5 : 14;
        el.classList.add("os-tilt-on");
        el.style.transform = `perspective(700px) rotateX(${(-py * strength).toFixed(2)}deg) rotateY(${(px * strength).toFixed(2)}deg)`;
        el.dataset.tilted = "1";
      });
    });
  }

  // ---------------- Auto Day/Night Theme ----------------
  window.osApplyAutoTheme = function osApplyAutoTheme() {
    if (localStorage.getItem("os-auto-theme") !== "1") return;
    const h = new Date().getHours();
    let accent = "#00e5ff", accent2 = "#818cf8", dim = 38;
    if (h >= 6 && h < 12) { accent = "#67e8f9"; accent2 = "#f9a8d4"; dim = 14; } // Morning Pastel
    else if (h >= 12 && h < 17) { accent = "#38bdf8"; accent2 = "#34d399"; dim = 18; } // Daylight Crisp
    else if (h >= 17 && h < 21) { accent = "#fb923c"; accent2 = "#ec4899"; dim = 28; } // Sunset Warm
    else { accent = "#a855f7"; accent2 = "#00e5ff"; dim = 46; } // Midnight Neon
    document.documentElement.style.setProperty("--os-accent", accent);
    document.documentElement.style.setProperty("--os-accent-2", accent2);
    document.documentElement.style.setProperty("--os-wall-dim", (dim / 100).toFixed(2));
  };
  setInterval(() => window.osApplyAutoTheme(), 60000);

  // ---------------- Screensaver Mode ----------------
  let ssOverlay = null, ssRaf = null, idleTimer = null;
  function buildScreensaver() {
    if (ssOverlay) return;
    ssOverlay = document.createElement("div");
    ssOverlay.id = "os-screensaver";
    ssOverlay.className = "os-screensaver hidden";
    ssOverlay.innerHTML = `<canvas id="os-ss-canvas"></canvas><div class="os-ss-hint">Tap or press any key to wake</div>`;
    document.body.appendChild(ssOverlay);
    const wake = () => window.osHideScreensaver();
    ssOverlay.addEventListener("click", wake);
    ssOverlay.addEventListener("touchstart", wake, { passive: true });
    window.addEventListener("keydown", () => { if (!ssOverlay.classList.contains("hidden")) wake(); });
  }

  window.osShowScreensaver = function (forcedMode) {
    buildScreensaver();
    const mode = forcedMode || localStorage.getItem("os-ss-mode") || "dvd";
    if (mode === "off") return;
    ssOverlay.classList.remove("hidden");
    const cv = ssOverlay.querySelector("#os-ss-canvas");
    const ctx = cv.getContext("2d");
    cv.width = innerWidth; cv.height = innerHeight;
    let dx = 3.2, dy = 2.6, bx = 120, by = 120, hue = 185;
    const cols = Math.floor(cv.width / 16);
    const drops = Array(cols).fill(1);
    const stars = Array.from({ length: 180 }, () => ({ x: (Math.random() - 0.5) * cv.width, y: (Math.random() - 0.5) * cv.height, z: Math.random() * cv.width }));

    const loop = () => {
      if (ssOverlay.classList.contains("hidden")) return;
      const w = cv.width, h = cv.height;
      if (mode === "dvd") {
        ctx.fillStyle = "rgba(2,4,10,0.28)";
        ctx.fillRect(0, 0, w, h);
        bx += dx; by += dy;
        const bw = 150, bh = 58;
        if (bx <= 0 || bx + bw >= w) { dx = -dx; hue = (hue + 55) % 360; }
        if (by <= 0 || by + bh >= h) { dy = -dy; hue = (hue + 55) % 360; }
        ctx.fillStyle = `hsl(${hue}, 95%, 62%)`;
        ctx.font = "900 32px Inter, sans-serif";
        ctx.fillText("HYDROGEN", bx, by + 32);
        ctx.font = "700 13px Inter, sans-serif";
        ctx.fillText("OS • DVD", bx + 42, by + 50);
      } else if (mode === "matrix") {
        ctx.fillStyle = "rgba(0,0,0,0.08)";
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = "#10b981";
        ctx.font = "15px monospace";
        drops.forEach((y, i) => {
          ctx.fillText(String.fromCharCode(0x30a0 + Math.random() * 96), i * 16, y * 16);
          if (y * 16 > h && Math.random() > 0.975) drops[i] = 0;
          drops[i]++;
        });
      } else if (mode === "clock") {
        ctx.fillStyle = "#030712";
        ctx.fillRect(0, 0, w, h);
        const now = new Date();
        const fx = Math.sin(now.getTime() / 5500) * 60;
        const fy = Math.cos(now.getTime() / 4200) * 40;
        ctx.textAlign = "center";
        ctx.fillStyle = "#f8fafc";
        ctx.font = "800 84px Inter, sans-serif";
        ctx.fillText(now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }), w / 2 + fx, h / 2 + fy);
        ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue("--os-accent").trim() || "#00e5ff";
        ctx.font = "600 20px Inter, sans-serif";
        ctx.fillText(now.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" }), w / 2 + fx, h / 2 + fy + 40);
        ctx.textAlign = "left";
      } else if (mode === "warp") {
        ctx.fillStyle = "rgba(2,4,12,0.3)";
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = "#e0f2fe";
        stars.forEach((s) => {
          s.z -= 12;
          if (s.z <= 1) { s.z = w; s.x = (Math.random() - 0.5) * w; s.y = (Math.random() - 0.5) * h; }
          const k = 260 / s.z;
          const sx = s.x * k + w / 2, sy = s.y * k + h / 2;
          const r = Math.max(0.8, (1 - s.z / w) * 4);
          ctx.beginPath(); ctx.arc(sx, sy, r, 0, Math.PI * 2); ctx.fill();
        });
      }
      ssRaf = requestAnimationFrame(loop);
    };
    ssRaf = requestAnimationFrame(loop);
  };

  window.osHideScreensaver = function () {
    if (ssRaf) { cancelAnimationFrame(ssRaf); ssRaf = null; }
    ssOverlay?.classList.add("hidden");
    resetIdle();
  };

  function resetIdle() {
    clearTimeout(idleTimer);
    const mins = Number(localStorage.getItem("os-ss-mins") || 5);
    if (mins <= 0) return;
    idleTimer = setTimeout(() => {
      if (document.getElementById("os-boot")?.classList.contains("hidden")) window.osShowScreensaver();
    }, mins * 60 * 1000);
  }
  ["pointerdown", "pointermove", "keydown"].forEach((ev) => window.addEventListener(ev, resetIdle, { passive: true }));
  resetIdle();

  // ---------------- Drag-and-Drop Files into Vault ----------------
  function initDesktopDrop() {
    const veil = document.createElement("div");
    veil.id = "os-drop-veil";
    veil.className = "os-drop-veil hidden";
    veil.innerHTML = `<i class="fa-solid fa-folder-plus"></i><span>Drop files to save into Hydrogen Vault</span>`;
    document.body.appendChild(veil);
    let depth = 0;
    window.addEventListener("dragenter", (e) => {
      if (!e.dataTransfer?.types?.includes("Files")) return;
      depth++;
      veil.classList.remove("hidden");
    });
    window.addEventListener("dragleave", () => {
      depth = Math.max(0, depth - 1);
      if (depth === 0) veil.classList.add("hidden");
    });
    window.addEventListener("dragover", (e) => {
      if (e.dataTransfer?.types?.includes("Files")) e.preventDefault();
    });
    window.addEventListener("drop", (e) => {
      if (!e.dataTransfer?.files?.length) return;
      e.preventDefault();
      depth = 0;
      veil.classList.add("hidden");
      Array.from(e.dataTransfer.files).slice(0, 8).forEach((file) => {
        const reader = new FileReader();
        const isImg = file.type.startsWith("image/");
        reader.onload = () => {
          let vault = [];
          try { vault = JSON.parse(localStorage.getItem("os-vault") || "[]"); } catch {}
          vault.unshift({
            name: file.name,
            type: file.type || (isImg ? "image/*" : "text/plain"),
            size: file.size,
            data: String(reader.result || "").slice(0, 600000),
            ts: Date.now(),
          });
          try {
            localStorage.setItem("os-vault", JSON.stringify(vault.slice(0, 25)));
            window.osNotify?.("Vault Saved", `Added ${file.name}`, "fa-folder-open");
          } catch {
            window.osNotify?.("Vault Full", `${file.name} exceeded browser storage`, "fa-triangle-exclamation");
          }
        };
        if (isImg) reader.readAsDataURL(file);
        else reader.readAsText(file);
      });
    });
  }

  // ---------------- Save / Restore Window Layouts ----------------
  const DEFAULT_LAYOUTS = {
    "Chill Mode": [
      { id: "music", x: 30, y: 70, w: 360, h: 320 },
      { id: "movies", x: 420, y: 60, w: 680, h: 480 },
    ],
    "Grind Mode": [
      { id: "md", x: 24, y: 54, w: 580, h: 490 },
      { id: "focus", x: 624, y: 54, w: 340, h: 370 },
      { id: "habits", x: 624, y: 440, w: 340, h: 250 },
    ],
    "Watch Mode": [
      { id: "movies", x: 12, y: 46, w: Math.floor(innerWidth * 0.62), h: innerHeight - 130 },
      { id: "chat", x: Math.floor(innerWidth * 0.64), y: 46, w: Math.floor(innerWidth * 0.35), h: innerHeight - 130 },
    ],
  };

  window.osGetLayouts = function () {
    let custom = {};
    try { custom = JSON.parse(localStorage.getItem("os-layouts") || "{}"); } catch {}
    return { ...DEFAULT_LAYOUTS, ...custom };
  };

  window.osSaveCurrentLayout = function (name) {
    const clean = String(name || "").trim();
    if (!clean) return;
    const wins = [];
    document.querySelectorAll(".os-win").forEach((w) => {
      const id = w.dataset.appId;
      if (!id) return;
      const r = w.getBoundingClientRect();
      wins.push({ id, x: Math.round(r.left), y: Math.round(r.top), w: Math.round(r.width), h: Math.round(r.height) });
    });
    let custom = {};
    try { custom = JSON.parse(localStorage.getItem("os-layouts") || "{}"); } catch {}
    custom[clean] = wins;
    localStorage.setItem("os-layouts", JSON.stringify(custom));
    window.osNotify?.("Layout Saved", `Saved "${clean}" (${wins.length} window${wins.length === 1 ? "" : "s"})`, "fa-layer-group");
  };

  window.osApplyLayout = function (name) {
    const preset = window.osGetLayouts()[name];
    if (!preset?.length) return;
    preset.forEach((item, idx) => {
      setTimeout(() => {
        window.openApp?.(item.id);
        setTimeout(() => {
          const w = document.querySelector(`.os-win[data-app-id="${item.id}"]`);
          if (!w) return;
          w.classList.remove("maximized", "minimized");
          w.style.left = `${Math.max(6, Math.min(innerWidth - 180, item.x))}px`;
          w.style.top = `${Math.max(40, Math.min(innerHeight - 120, item.y))}px`;
          w.style.width = `${Math.min(innerWidth - 16, item.w)}px`;
          w.style.height = `${Math.min(innerHeight - 120, item.h)}px`;
        }, 60);
      }, idx * 70);
    });
    window.osNotify?.("Layout Applied", `Launched ${name}`, "fa-layer-group");
  };

  // ---------------- Draggable & Customizable Desktop Widgets ----------------
  function initWidgets() {
    const bar = document.getElementById("os-widgets");
    if (!bar) return;

    // Add Next Event, Battery & Quick Habit widgets
    if (!document.getElementById("os-w-event")) {
      const ev = document.createElement("button");
      ev.type = "button";
      ev.className = "os-widget";
      ev.id = "os-w-event";
      ev.title = "Open Calendar";
      ev.innerHTML = `<i class="fa-solid fa-calendar-day"></i><div><strong id="os-w-event-t">No Events</strong><small>Calendar</small></div>`;
      ev.addEventListener("click", () => { if (ev.dataset.moved !== "1") window.openApp?.("calendar"); });
      bar.appendChild(ev);
    }
    if (!document.getElementById("os-w-battery")) {
      const bt = document.createElement("div");
      bt.className = "os-widget";
      bt.id = "os-w-battery";
      bt.innerHTML = `<i class="fa-solid fa-battery-three-quarters"></i><div><strong id="os-w-bat-val">--%</strong><small id="os-w-bat-sub">Power</small></div>`;
      bar.appendChild(bt);
      navigator.getBattery?.().then((b) => {
        const up = () => {
          document.getElementById("os-w-bat-val").textContent = `${Math.round(b.level * 100)}%`;
          document.getElementById("os-w-bat-sub").textContent = b.charging ? "Charging" : "Battery";
        };
        up(); b.addEventListener("levelchange", up); b.addEventListener("chargingchange", up);
      }).catch(() => { document.getElementById("os-w-bat-val").textContent = "AC"; });
    }
    if (!document.getElementById("os-w-habit")) {
      const hb = document.createElement("button");
      hb.type = "button";
      hb.className = "os-widget";
      hb.id = "os-w-habit";
      hb.title = "Quick Habit Check-In";
      hb.innerHTML = `<i class="fa-solid fa-circle-check"></i><div><strong id="os-w-hab-val">0 / 0</strong><small>Daily Habits</small></div>`;
      hb.addEventListener("click", () => { if (hb.dataset.moved !== "1") window.openApp?.("habits"); });
      bar.appendChild(hb);
    }

    const syncWidgetVis = () => {
      let prefs = {};
      try { prefs = JSON.parse(localStorage.getItem("os-widget-prefs") || "{}"); } catch {}
      ["os-w-weather", "os-w-synth", "os-w-perf", "os-w-event", "os-w-battery", "os-w-habit"].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.classList.toggle("os-w-hidden", prefs[id] === false);
      });
      // Update habit summary
      try {
        const habits = JSON.parse(localStorage.getItem("os-habits") || "[]");
        const today = new Date().toISOString().slice(0, 10);
        const done = habits.filter((h) => h.days?.includes(today)).length;
        const hv = document.getElementById("os-w-hab-val");
        if (hv) hv.textContent = `${done} / ${habits.length}`;
      } catch {}
    };
    window.osSyncWidgets = syncWidgetVis;
    syncWidgetVis();

    // Drag any widget anywhere on desktop
    let posMap = {};
    try { posMap = JSON.parse(localStorage.getItem("os-widget-pos") || "{}"); } catch {}
    bar.querySelectorAll(".os-widget").forEach((w) => {
      if (posMap[w.id]) {
        w.classList.add("os-w-floating");
        w.style.left = `${posMap[w.id].x}px`;
        w.style.top = `${posMap[w.id].y}px`;
        document.body.appendChild(w);
      }
      let dragging = false, sx = 0, sy = 0, ox = 0, oy = 0, moved = false;
      w.addEventListener("pointerdown", (e) => {
        if (e.button !== 0) return;
        const r = w.getBoundingClientRect();
        dragging = true; moved = false;
        sx = e.clientX; sy = e.clientY; ox = r.left; oy = r.top;
        w.dataset.dragging = "1";
      });
      window.addEventListener("pointermove", (e) => {
        if (!dragging) return;
        const dx = e.clientX - sx, dy = e.clientY - sy;
        if (Math.abs(dx) + Math.abs(dy) > 6) moved = true;
        if (!moved) return;
        w.classList.add("os-w-floating");
        if (w.parentElement !== document.body) document.body.appendChild(w);
        const nx = Math.max(6, Math.min(innerWidth - 150, ox + dx));
        const ny = Math.max(42, Math.min(innerHeight - 90, oy + dy));
        w.style.left = `${nx}px`; w.style.top = `${ny}px`;
      });
      window.addEventListener("pointerup", () => {
        if (!dragging) return;
        dragging = false;
        w.dataset.dragging = "0";
        w.dataset.moved = moved ? "1" : "0";
        if (moved) {
          posMap[w.id] = { x: parseInt(w.style.left, 10) || 16, y: parseInt(w.style.top, 10) || 80 };
          localStorage.setItem("os-widget-pos", JSON.stringify(posMap));
          setTimeout(() => { w.dataset.moved = "0"; }, 80);
        }
      });
    });
  }

  // ---------------- Dynamic Dock Folders ----------------
  const DOCK_FOLDERS = [
    {
      name: "Create",
      icon: "fa-wand-magic-sparkles",
      apps: ["md", "sheets", "photos", "pixel", "piano", "draw", "code"],
    },
    {
      name: "Play",
      icon: "fa-gamepad",
      apps: ["snake", "g2048", "mines", "type", "flappy", "board", "games"],
    },
    {
      name: "Tools",
      icon: "fa-toolbox",
      apps: ["study", "wallet", "news", "graph", "habits", "clip", "snip", "calendar", "kanban", "convert", "sysmon", "tools"],
    },
  ];

  function initDockFolders() {
    const dock = document.getElementById("os-dock");
    if (!dock || dock.dataset.foldersInit === "1") return;
    dock.dataset.foldersInit = "1";

    const pop = document.createElement("div");
    pop.id = "os-folder-pop";
    pop.className = "os-folder-pop hidden";
    document.body.appendChild(pop);

    const sep = document.createElement("div");
    sep.className = "os-dock-sep";
    dock.appendChild(sep);

    DOCK_FOLDERS.forEach((folder) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "os-dock-folder";
      btn.title = `${folder.name} Folder`;
      const previews = folder.apps.slice(0, 4).map((id) => window.OS_ALL_APPS?.find((a) => a.id === id)?.icon || "fa-cube");
      btn.innerHTML = previews.map((ic) => `<i class="fa-solid ${ic}"></i>`).join("");
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const isOpen = !pop.classList.contains("hidden") && pop.dataset.folder === folder.name;
        if (isOpen) { pop.classList.add("hidden"); btn.classList.remove("active-folder"); return; }
        document.querySelectorAll(".os-dock-folder").forEach((x) => x.classList.remove("active-folder"));
        btn.classList.add("active-folder");
        pop.dataset.folder = folder.name;
        const r = btn.getBoundingClientRect();
        pop.style.left = `${Math.max(12, Math.min(innerWidth - 290, r.left - 100))}px`;
        pop.innerHTML = `<div class="os-folder-head"><span><i class="fa-solid ${folder.icon}" style="color:var(--os-accent)"></i> ${esc(folder.name)}</span><span style="color:#64748b;font-size:11px;">${folder.apps.length} apps</span></div><div class="os-folder-grid"></div>`;
        const grid = pop.querySelector(".os-folder-grid");
        folder.apps.forEach((id) => {
          const a = window.OS_ALL_APPS?.find((x) => x.id === id);
          if (!a) return;
          const item = document.createElement("button");
          item.type = "button";
          item.className = "os-folder-item";
          item.innerHTML = `<i class="fa-solid ${a.icon}"></i><span>${esc(a.title.replace(" Editor", "").replace(" Edition", "").replace(" Speed Test", "").replace(" / Meme Maker", "").replace(" / Grapher", ""))}</span>`;
          item.addEventListener("click", () => { pop.classList.add("hidden"); btn.classList.remove("active-folder"); window.openApp?.(a.id); });
          grid.appendChild(item);
        });
        pop.classList.remove("hidden");
      });
      dock.appendChild(btn);
    });

    document.addEventListener("click", (e) => {
      if (!pop.contains(e.target) && !e.target.closest(".os-dock-folder")) {
        pop.classList.add("hidden");
        document.querySelectorAll(".os-dock-folder").forEach((x) => x.classList.remove("active-folder"));
      }
    });
  }

  // ---------------- Control Center Upgrades ----------------
  function initControlCenterUpgrades() {
    const cc = document.getElementById("os-cc");
    if (!cc || cc.dataset.upgraded === "1") return;
    cc.dataset.upgraded = "1";

    const addSection = (title, html) => {
      const s = document.createElement("div");
      s.className = "os-cc-section";
      s.innerHTML = `<div class="os-cc-lbl">${title}</div>${html}`;
      cc.appendChild(s);
      return s;
    };

    // Animated Wallpaper Scenes + Video upload/URL
    const wpSec = addSection("Animated Wallpapers", `
      <div class="os-cc-mini-row">
        <button type="button" class="os-cc-mini-btn" data-scene="tokyo">Tokyo Rain</button>
        <button type="button" class="os-cc-mini-btn" data-scene="neon">Neon City</button>
        <button type="button" class="os-cc-mini-btn" data-scene="fireplace">Fireplace</button>
        <button type="button" class="os-cc-mini-btn" data-scene="off">Static</button>
      </div>
      <div class="os-cc-mini-row" style="margin-top:6px;">
        <button type="button" class="os-cc-mini-btn" id="os-cc-vid-url">+ Video URL</button>
        <label class="os-cc-mini-btn" style="text-align:center;">+ .mp4/.webm<input id="os-cc-vid-file" type="file" accept="video/mp4,video/webm" hidden /></label>
      </div>
    `);
    wpSec.querySelectorAll("[data-scene]").forEach((b) => b.onclick = () => {
      window.osSetLiveScene(b.dataset.scene);
      wpSec.querySelectorAll("[data-scene]").forEach((x) => x.classList.toggle("active", x === b));
      window.osNotify?.("Wallpaper", b.textContent, "fa-film");
    });
    wpSec.querySelector("#os-cc-vid-url").onclick = () => {
      const url = prompt("Paste direct .mp4 or .webm wallpaper URL:");
      if (url?.trim()) window.osSetVideoWallpaper(url.trim());
    };
    wpSec.querySelector("#os-cc-vid-file").onchange = (e) => {
      const f = e.target.files?.[0];
      if (!f) return;
      window.osSetVideoWallpaper(URL.createObjectURL(f));
    };

    // Cursor Trail FX
    const trSec = addSection("Cursor Trail FX", `
      <div class="os-cc-mini-row">
        <button type="button" class="os-cc-mini-btn" data-trail="off">Off</button>
        <button type="button" class="os-cc-mini-btn" data-trail="spark">Sparks</button>
        <button type="button" class="os-cc-mini-btn" data-trail="comet">Comet</button>
        <button type="button" class="os-cc-mini-btn" data-trail="pixel">Pixel</button>
      </div>
    `);
    const syncTrail = () => {
      const cur = localStorage.getItem("os-cursor-trail") || "off";
      trSec.querySelectorAll("[data-trail]").forEach((b) => b.classList.toggle("active", b.dataset.trail === cur));
    };
    syncTrail();
    trSec.querySelectorAll("[data-trail]").forEach((b) => b.onclick = () => {
      localStorage.setItem("os-cursor-trail", b.dataset.trail);
      syncTrail();
    });

    // Display Physics + Auto Theme + Screensaver
    const exSec = addSection("Effects & Screensaver", `
      <div class="os-cc-mini-row">
        <button type="button" class="os-cc-mini-btn" id="os-cc-auto-theme">Auto Day/Night</button>
        <button type="button" class="os-cc-mini-btn" id="os-cc-tilt">3D Tilt</button>
        <button type="button" class="os-cc-mini-btn" id="os-cc-boot-sfx">Boot Chime</button>
      </div>
      <div class="os-cc-mini-row" style="margin-top:6px;">
        <button type="button" class="os-cc-mini-btn" data-ss="dvd">DVD</button>
        <button type="button" class="os-cc-mini-btn" data-ss="matrix">Matrix</button>
        <button type="button" class="os-cc-mini-btn" data-ss="clock">Clock</button>
        <button type="button" class="os-cc-mini-btn" data-ss="warp">Warp</button>
      </div>
    `);
    const atBtn = exSec.querySelector("#os-cc-auto-theme");
    atBtn.classList.toggle("active", localStorage.getItem("os-auto-theme") === "1");
    atBtn.onclick = () => {
      const next = localStorage.getItem("os-auto-theme") !== "1";
      localStorage.setItem("os-auto-theme", next ? "1" : "0");
      atBtn.classList.toggle("active", next);
      if (next) window.osApplyAutoTheme();
    };
    const tiltBtn = exSec.querySelector("#os-cc-tilt");
    tiltBtn.classList.toggle("active", localStorage.getItem("os-3d-tilt") !== "0");
    tiltBtn.onclick = () => {
      const next = localStorage.getItem("os-3d-tilt") === "0";
      localStorage.setItem("os-3d-tilt", next ? "1" : "0");
      tiltBtn.classList.toggle("active", next);
    };
    const bsBtn = exSec.querySelector("#os-cc-boot-sfx");
    bsBtn.classList.toggle("active", localStorage.getItem("os-boot-sound") !== "0");
    bsBtn.onclick = () => {
      const next = localStorage.getItem("os-boot-sound") === "0";
      localStorage.setItem("os-boot-sound", next ? "1" : "0");
      bsBtn.classList.toggle("active", next);
      if (next) window.osPlayBootChime();
    };
    exSec.querySelectorAll("[data-ss]").forEach((b) => b.onclick = () => {
      localStorage.setItem("os-ss-mode", b.dataset.ss);
      cc.classList.add("hidden");
      window.osShowScreensaver(b.dataset.ss);
    });

    // Layouts
    const laySec = addSection("Window Layouts", `
      <div class="os-cc-mini-row" id="os-cc-layouts"></div>
      <div class="os-cc-mini-row" style="margin-top:6px;">
        <button type="button" class="os-cc-mini-btn" id="os-cc-save-lay">+ Save Current Layout</button>
      </div>
    `);
    const renderLayouts = () => {
      const box = laySec.querySelector("#os-cc-layouts");
      box.innerHTML = "";
      Object.keys(window.osGetLayouts()).forEach((name) => {
        const b = document.createElement("button");
        b.type = "button"; b.className = "os-cc-mini-btn"; b.textContent = name;
        b.onclick = () => { cc.classList.add("hidden"); window.osApplyLayout(name); };
        box.appendChild(b);
      });
    };
    renderLayouts();
    laySec.querySelector("#os-cc-save-lay").onclick = () => {
      const name = prompt("Name this layout preset (e.g. Coding Setup):");
      if (name?.trim()) { window.osSaveCurrentLayout(name.trim()); renderLayouts(); }
    };

    // Widget visibility picker
    const wgSec = addSection("Desktop Widgets", `
      <div class="os-cc-mini-row">
        <button type="button" class="os-cc-mini-btn" data-wpick="os-w-weather">Weather</button>
        <button type="button" class="os-cc-mini-btn" data-wpick="os-w-synth">Synth</button>
        <button type="button" class="os-cc-mini-btn" data-wpick="os-w-event">Event</button>
        <button type="button" class="os-cc-mini-btn" data-wpick="os-w-battery">Battery</button>
        <button type="button" class="os-cc-mini-btn" data-wpick="os-w-habit">Habits</button>
        <button type="button" class="os-cc-mini-btn" data-wpick="os-w-perf">Streak</button>
      </div>
    `);
    const syncWPick = () => {
      let prefs = {};
      try { prefs = JSON.parse(localStorage.getItem("os-widget-prefs") || "{}"); } catch {}
      wgSec.querySelectorAll("[data-wpick]").forEach((b) => b.classList.toggle("active", prefs[b.dataset.wpick] !== false));
    };
    syncWPick();
    wgSec.querySelectorAll("[data-wpick]").forEach((b) => b.onclick = () => {
      let prefs = {};
      try { prefs = JSON.parse(localStorage.getItem("os-widget-prefs") || "{}"); } catch {}
      prefs[b.dataset.wpick] = prefs[b.dataset.wpick] === false;
      localStorage.setItem("os-widget-prefs", JSON.stringify(prefs));
      syncWPick();
      window.osSyncWidgets?.();
    });
  }

  // ---------------- Command Palette (Ctrl+K) Smart Evaluator ----------------
  const UNITS = {
    "mph->km/h": (v) => v * 1.60934,
    "km/h->mph": (v) => v / 1.60934,
    "mi->km": (v) => v * 1.60934,
    "km->mi": (v) => v / 1.60934,
    "lb->kg": (v) => v * 0.453592,
    "kg->lb": (v) => v / 0.453592,
    "ft->m": (v) => v * 0.3048,
    "m->ft": (v) => v / 0.3048,
    "c->f": (v) => (v * 9) / 5 + 32,
    "f->c": (v) => ((v - 32) * 5) / 9,
  };

  window.osSmartSpotlightItems = function (raw) {
    const q = String(raw || "").trim();
    const out = [];
    if (!q) return out;

    // 1. Safe Math expression (digits + operators only)
    if (/^[0-9+\-*/().%\s^]+$/.test(q) && /[+\-*/%^]/.test(q)) {
      try {
        const expr = q.replace(/\^/g, "**");
        const val = Function(`"use strict"; return (${expr});`)();
        if (Number.isFinite(val)) {
          const pretty = Number(val.toFixed(6));
          out.push({
            icon: "fa-equals",
            title: `${q} = ${pretty}  (Click to copy)`,
            run: () => { navigator.clipboard?.writeText(String(pretty)); window.osNotify?.("Math", `Copied ${pretty}`, "fa-equals"); },
          });
        }
      } catch {}
    }

    // 2. Unit converter: "50 mph to km/h"
    const um = q.toLowerCase().match(/^(-?\d+(?:\.\d+)?)\s*([a-z/]+)\s+(?:to|in)\s+([a-z/]+)$/);
    if (um) {
      const fn = UNITS[`${um[2]}->${um[3]}`];
      if (fn) {
        const res = fn(Number(um[1])).toFixed(2);
        out.push({
          icon: "fa-right-left",
          title: `${um[1]} ${um[2]} = ${res} ${um[3]}  (Click to copy)`,
          run: () => { navigator.clipboard?.writeText(`${res} ${um[3]}`); window.osNotify?.("Converter", `${res} ${um[3]}`, "fa-right-left"); },
        });
      }
    }

    // 3. FX command: "fx matrix" / "fx aurora" / "fx off" / "fx tokyo" / "fx neon" / "fx fireplace"
    const fm = q.toLowerCase().match(/^fx\s+(\w+)$/);
    if (fm) {
      const mode = fm[1];
      out.push({
        icon: "fa-wand-magic-sparkles",
        title: `Set FX / Scene → ${mode}`,
        run: () => {
          if (["tokyo", "neon", "fireplace"].includes(mode)) window.osSetLiveScene(mode);
          else if (mode === "off") { localStorage.setItem("os-particles", "0"); window.osSetLiveScene("off"); }
          else { localStorage.setItem("os-particles", "1"); localStorage.setItem("os-fx-mode", mode); }
          window.osNotify?.("FX Updated", `Switched to ${mode}`, "fa-wand-magic-sparkles");
        },
      });
    }

    // 4. Timer command: "timer 10m" / "timer 30s"
    const tm = q.toLowerCase().match(/^timer\s+(\d+)\s*(s|m|h)?$/);
    if (tm) {
      const mult = tm[2] === "h" ? 3600 : tm[2] === "s" ? 1 : 60;
      const secs = Number(tm[1]) * mult;
      const label = `${tm[1]}${tm[2] || "m"}`;
      out.push({
        icon: "fa-stopwatch",
        title: `Start ${label} countdown timer`,
        run: () => {
          window.osNotify?.("Timer Started", `Alert in ${label}`, "fa-stopwatch");
          setTimeout(() => {
            window.osPlayBootChime();
            window.osNotify?.("⏰ Timer Done!", `Your ${label} timer finished.`, "fa-bell");
          }, secs * 1000);
        },
      });
    }

    // 5. Layouts: "chill", "grind", "watch"
    Object.keys(window.osGetLayouts()).forEach((name) => {
      if (name.toLowerCase().includes(q.toLowerCase())) {
        out.push({
          icon: "fa-layer-group",
          title: `Launch Layout: ${name}`,
          run: () => window.osApplyLayout(name),
        });
      }
    });

    // 6. Screensaver
    if ("screensaver".includes(q.toLowerCase()) || "dvd".includes(q.toLowerCase())) {
      out.push({ icon: "fa-moon", title: "Start Screensaver", run: () => window.osShowScreensaver() });
    }

    return out;
  };

  // ---------------- Boot Everything ----------------
  document.addEventListener("DOMContentLoaded", () => {
    applyBootTagline();
    applyTilt();
    initDesktopDrop();
    initWidgets();
    initControlCenterUpgrades();
    window.osApplyAutoTheme();

    const savedVid = localStorage.getItem("os-video-wall-url");
    const savedScene = localStorage.getItem("os-scene-wall");
    if (savedVid) window.osSetVideoWallpaper(savedVid);
    else if (savedScene) window.osSetLiveScene(savedScene);

    // Defer dock folders slightly so os.js finishes building dock first
    setTimeout(initDockFolders, 80);

    document.getElementById("os-boot-enter")?.addEventListener("click", () => window.osPlayBootChime());
  });
})();
