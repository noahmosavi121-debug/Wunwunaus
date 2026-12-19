(() => {
  // ---- Signature Wallpapers (matching minimal dark OLED aesthetic) ----
  window.OS_SIGNATURE_WALLS = [
    { id: "wall-crown-crimson", name: "Crown Crimson", url: "/assets/media/background/wall-crown-crimson.jpg", cat: "featured" },
    { id: "wall-monochrome-fall", name: "Monochrome Drift", url: "/assets/media/background/wall-monochrome-fall.jpg", cat: "featured" },
    { id: "wall-ruins-dusk", name: "Ruins Dusk", url: "/assets/media/background/wall-ruins-dusk.jpg", cat: "featured" },
    { id: "wall-eclipse-hole", name: "Black Hole", url: "/assets/media/background/wall-eclipse-hole.jpg", cat: "featured" },
  ];

  // Live toast notification helper in bottom-right System card
  function showSystemToast(title, sub) {
    const card = document.getElementById("lm-welcome-card");
    const tEl = document.getElementById("lm-wc-title");
    const sEl = document.getElementById("lm-wc-sub");
    if (!card || !tEl || !sEl) return;
    tEl.textContent = title;
    sEl.textContent = sub;
    card.classList.remove("hidden");
  }
  window.osShowSystemCard = showSystemToast;

  // ---- Wallpapers App (Desktop / Lock / Both) ----
  window.osBuildWallpapersApp = (wrap, walls, applyWallFn) => {
    let target = "desktop";
    const curWall = () => localStorage.getItem("os-wall") || "wall-crown-crimson";
    const scenes = [
      { id: "scene:tokyo", name: "Rainy Tokyo (Live)", label: "LIVE · TOKYO", bg: "linear-gradient(135deg,#091224,#1d1433)" },
      { id: "scene:neon", name: "Neon City (Live)", label: "LIVE · NEON", bg: "linear-gradient(135deg,#0d1021,#0a2c38)" },
      { id: "scene:fireplace", name: "Cozy Fireplace (Live)", label: "LIVE · FIRE", bg: "linear-gradient(135deg,#241008,#0b0706)" },
    ];

    wrap.innerHTML = `
      <div class="lm-wp-app">
        <div class="lm-wp-head">
          <h2>Hydrogen Wallpapers</h2>
          <p>Curated dark & anime backdrops. Choose target, then tap a tile.</p>
        </div>
        <div class="lm-wp-tabs" role="tablist">
          <button type="button" class="lm-wp-tab active" data-t="desktop">Desktop</button>
          <button type="button" class="lm-wp-tab" data-t="lock">Lock</button>
          <button type="button" class="lm-wp-tab" data-t="both">Both</button>
        </div>
        <div class="lm-wp-grid" id="lm-wp-grid"></div>
      </div>`;

    const grid = wrap.querySelector("#lm-wp-grid");
    wrap.querySelectorAll(".lm-wp-tab").forEach((b) => {
      b.addEventListener("click", () => {
        target = b.dataset.t;
        wrap.querySelectorAll(".lm-wp-tab").forEach((x) => x.classList.toggle("active", x === b));
      });
    });

    const applyLock = (url) => {
      const bootEl = document.getElementById("os-boot");
      if (url) {
        localStorage.setItem("os-lock-wall", url);
        if (bootEl) bootEl.style.background = `linear-gradient(rgba(0,0,0,0.62), rgba(0,0,0,0.75)), url('${url}') center/cover no-repeat`;
      } else {
        localStorage.removeItem("os-lock-wall");
        if (bootEl) bootEl.style.background = "#000000";
      }
    };

    const renderGrid = () => {
      grid.innerHTML = "";
      const activeId = curWall();
      const activeScene = localStorage.getItem("os-scene-wall") || "off";

      // Featured & standard image wallpapers
      walls.forEach((w) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "lm-wp-card" + (activeId === w.id && activeScene === "off" ? " active" : "");
        const thumb = document.createElement("div");
        thumb.className = "lm-wp-thumb";
        if (w.url) {
          thumb.style.backgroundImage = `url('${w.url}')`;
        } else {
          thumb.textContent = w.name;
          thumb.style.background = "linear-gradient(135deg,#18181b,#09090b)";
        }
        const label = document.createElement("div");
        label.className = "lm-wp-name";
        label.textContent = w.name;
        btn.append(thumb, label);
        btn.addEventListener("click", () => {
          if (target === "desktop" || target === "both") {
            window.osSetLiveScene?.("off");
            localStorage.setItem("os-wall-rand", "0");
            applyWallFn(w.id);
          }
          if (target === "lock" || target === "both") {
            applyLock(w.url || "");
          }
          showSystemToast("Wallpaper", `Applied ${w.name} (${target})`);
          renderGrid();
        });
        grid.appendChild(btn);
      });

      // Live animated scenes
      scenes.forEach((sc) => {
        const key = sc.id.split(":")[1];
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "lm-wp-card" + (activeScene === key ? " active" : "");
        const thumb = document.createElement("div");
        thumb.className = "lm-wp-thumb";
        thumb.style.background = sc.bg;
        thumb.textContent = sc.label;
        const label = document.createElement("div");
        label.className = "lm-wp-name";
        label.textContent = sc.name;
        btn.append(thumb, label);
        btn.addEventListener("click", () => {
          window.osSetLiveScene?.(key);
          showSystemToast("Wallpaper", `Enabled ${sc.name}`);
          renderGrid();
        });
        grid.appendChild(btn);
      });
    };

    renderGrid();
  };

  // ---- Spotify-Inspired Dark Music Player ----
  const MUSIC_TRACKS = [
    { id: 0, title: "Midnight Lo-Fi", sub: "Warm Rhodes chords", icon: "fa-moon", bg: "linear-gradient(135deg,#312e81,#0f172a)" },
    { id: 1, title: "Dreamy Drift", sub: "Soft atmospheric pads", icon: "fa-cloud-moon", bg: "linear-gradient(135deg,#065f46,#0f172a)" },
    { id: 2, title: "Deep Focus", sub: "Minimal minor progression", icon: "fa-headphones", bg: "linear-gradient(135deg,#881337,#18181b)" },
    { id: 3, title: "Rainy Tokyo", sub: "Slow dusk synth wash", icon: "fa-city", bg: "linear-gradient(135deg,#1e3a8a,#111827)" },
    { id: 4, title: "Solar Ember", sub: "Golden hour analog swell", icon: "fa-sun", bg: "linear-gradient(135deg,#92400e,#18181b)" },
    { id: 5, title: "Void Pulse", sub: "Dark ambient drone", icon: "fa-atom", bg: "linear-gradient(135deg,#4c1d95,#09090b)" },
  ];

  const EXTRA_CHORDS = [
    [[261.63, 329.63, 392, 493.88], [220, 261.63, 329.63, 392], [174.61, 220, 261.63, 329.63], [196, 246.94, 293.66, 349.23]],
    [[293.66, 349.23, 440, 523.25], [233.08, 293.66, 349.23, 440], [196, 246.94, 293.66, 392], [220, 261.63, 329.63, 392]],
    [[164.81, 246.94, 329.63, 392], [196, 246.94, 293.66, 369.99], [146.83, 220, 293.66, 369.99], [130.81, 196, 246.94, 329.63]],
    [[174.61, 261.63, 329.63, 392], [164.81, 246.94, 293.66, 392], [146.83, 220, 261.63, 349.23], [130.81, 196, 246.94, 329.63]],
    [[220, 277.18, 329.63, 415.3], [196, 246.94, 293.66, 369.99], [185, 220, 277.18, 329.63], [164.81, 196, 246.94, 329.63]],
    [[110, 164.81, 220, 261.63], [98, 146.83, 196, 246.94], [87.31, 130.81, 174.61, 220], [82.41, 123.47, 164.81, 196]],
  ];

  let mCtx = null, mTimer = null, mPlaying = false, mIdx = 0, mVol = 0.035;
  const syncQuickPlay = () => {
    const qpTitle = document.getElementById("lm-qp-title");
    const qpSub = document.getElementById("lm-qp-sub");
    const t = MUSIC_TRACKS[mIdx];
    if (qpTitle) qpTitle.textContent = mPlaying ? t.title : "Not Playing";
    if (qpSub) qpSub.textContent = mPlaying ? "Playing · Hydrofy" : "Hydrofy";
    window.osSetNowPlaying?.(mPlaying ? `Hydrofy · ${t.title}` : "");
  };
  const playChordStep = (state) => {
    if (!mPlaying || !mCtx) return;
    const set = EXTRA_CHORDS[mIdx % EXTRA_CHORDS.length];
    const notes = set[state.step++ % set.length];
    const now = mCtx.currentTime;
    notes.forEach((freq) => {
      const osc = mCtx.createOscillator();
      const g = mCtx.createGain();
      osc.type = mIdx >= 4 ? "triangle" : "sine";
      osc.frequency.setValueAtTime(freq, now);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.exponentialRampToValueAtTime(Math.max(0.001, mVol), now + 0.75);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 3.4);
      osc.connect(g);
      g.connect(mCtx.destination);
      osc.start(now);
      osc.stop(now + 3.5);
    });
  };
  window.osToggleHydrofy = (forceIdx) => {
    if (typeof forceIdx === "number") {
      if (mPlaying && mIdx === forceIdx) mPlaying = false;
      else { mIdx = forceIdx; mPlaying = true; }
    } else {
      mPlaying = !mPlaying;
    }
    clearInterval(mTimer);
    if (mPlaying) {
      mCtx = mCtx || new (window.AudioContext || window.webkitAudioContext)();
      if (mCtx.state === "suspended") mCtx.resume();
      const st = { step: 0 };
      playChordStep(st);
      mTimer = setInterval(() => playChordStep(st), 3300);
    }
    syncQuickPlay();
    window.dispatchEvent(new CustomEvent("lm-music-state", { detail: { playing: mPlaying, idx: mIdx } }));
  };

  window.osBuildLumenMusic = (wrap) => {
    wrap.innerHTML = `
      <div class="lm-music">
        <aside class="lm-music-side">
          <div class="lm-m-brand"><i class="fa-brands fa-spotify"></i><span>Hydrofy</span></div>
          <button type="button" class="lm-m-nav active" data-mn="home"><i class="fa-solid fa-house"></i> Home</button>
          <button type="button" class="lm-m-nav" data-mn="piano"><i class="fa-solid fa-keyboard"></i> Synth Keys</button>
          <button type="button" class="lm-m-nav" data-mn="beats"><i class="fa-solid fa-drum"></i> Beat Pad</button>
          <div style="margin-top:auto;font-size:10.5px;color:#71717a;padding:6px;">Ambient WebAudio Radio · Zero ads</div>
        </aside>
        <section class="lm-music-main">
          <h2>Good listening</h2>
          <div class="lm-m-grid" id="lm-m-grid"></div>
        </section>
        <footer class="lm-music-bar">
          <div style="min-width:130px;">
            <strong id="lm-mb-title" style="display:block;font-size:12.5px;">${MUSIC_TRACKS[mIdx].title}</strong>
            <small id="lm-mb-sub" style="font-size:10.5px;color:#a1a1aa;">${mPlaying ? "Playing" : "Paused"}</small>
          </div>
          <div style="display:flex;align-items:center;gap:12px;">
            <button type="button" id="lm-mb-prev" class="os-app-btn" style="padding:4px 9px;"><i class="fa-solid fa-backward-step"></i></button>
            <button type="button" id="lm-mb-play" class="lm-mb-play"><i class="fa-solid ${mPlaying ? "fa-pause" : "fa-play"}"></i></button>
            <button type="button" id="lm-mb-next" class="os-app-btn" style="padding:4px 9px;"><i class="fa-solid fa-forward-step"></i></button>
          </div>
          <label style="display:flex;align-items:center;gap:6px;font-size:11px;color:#a1a1aa;">
            <i class="fa-solid fa-volume-high"></i>
            <input type="range" id="lm-mb-vol" min="1" max="10" value="${Math.round(mVol * 200)}" style="width:74px;accent-color:#22c55e;" />
          </label>
        </footer>
      </div>`;

    const grid = wrap.querySelector("#lm-m-grid");
    const renderCards = () => {
      grid.innerHTML = "";
      MUSIC_TRACKS.forEach((tr) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "lm-m-card" + (mPlaying && mIdx === tr.id ? " active" : "");
        b.innerHTML = `
          <div class="lm-m-art" style="background:${tr.bg}"><i class="fa-solid ${tr.icon}"></i></div>
          <strong>${tr.title}</strong>
          <small>${tr.sub}</small>`;
        b.addEventListener("click", () => window.osToggleHydrofy(tr.id));
        grid.appendChild(b);
      });
      const pt = wrap.querySelector("#lm-mb-title");
      const ps = wrap.querySelector("#lm-mb-sub");
      const pb = wrap.querySelector("#lm-mb-play");
      if (pt) pt.textContent = MUSIC_TRACKS[mIdx].title;
      if (ps) ps.textContent = mPlaying ? "Playing" : "Paused";
      if (pb) pb.innerHTML = `<i class="fa-solid ${mPlaying ? "fa-pause" : "fa-play"}"></i>`;
    };
    const onState = () => {
      if (!wrap.isConnected) return window.removeEventListener("lm-music-state", onState);
      renderCards();
    };
    window.addEventListener("lm-music-state", onState);

    wrap.querySelector("#lm-mb-play").addEventListener("click", () => window.osToggleHydrofy());
    wrap.querySelector("#lm-mb-prev").addEventListener("click", () => window.osToggleHydrofy((mIdx + MUSIC_TRACKS.length - 1) % MUSIC_TRACKS.length));
    wrap.querySelector("#lm-mb-next").addEventListener("click", () => window.osToggleHydrofy((mIdx + 1) % MUSIC_TRACKS.length));
    wrap.querySelector("#lm-mb-vol").addEventListener("input", (e) => { mVol = Number(e.target.value) / 200; });
    wrap.querySelector('[data-mn="piano"]').addEventListener("click", () => window.openApp?.("piano"));
    wrap.querySelector('[data-mn="beats"]').addEventListener("click", () => window.openApp?.("beats"));
    renderCards();
  };

  // ---- Cinematic 2-Stage Boot Sequence ----
  window.osRunCinematicBoot = (onDone) => {
    const ov = document.getElementById("lm-cinematic");
    const grid = document.getElementById("lm-boot-grid");
    const kern = document.getElementById("lm-kernel-wrap");
    const log = document.getElementById("lm-kernel-log");
    if (!ov || !grid || !kern || !log) return onDone?.();

    window.osPlayBootChime?.();
    ov.classList.remove("hidden", "fade-out");
    grid.classList.remove("hidden");
    kern.classList.add("hidden");
    log.textContent = "";

    const lines = [
      "_info init_groups = { .usage = ATOMIC_INIT(2) };",
      "_info *groups_alloc(int gidsetsize){",
      "  group_info *group_info;",
      "  blocks;",
      "  nblocks = (gidsetsize + NGROUPS_PER_BLOCK - 1) / NGROUPS_PER_BLOCK;",
      "  alloc desktop_compositor [OK]",
      "  mount local_vault, wallpapers, audio_engine [OK]",
      "  hydrogen_shell ready.",
    ];

    setTimeout(() => {
      grid.classList.add("hidden");
      kern.classList.remove("hidden");
      let i = 0;
      const tick = setInterval(() => {
        if (i < lines.length) {
          log.textContent += (i ? "\n" : "") + lines[i++];
        } else {
          clearInterval(tick);
          setTimeout(() => {
            onDone?.();
            ov.classList.add("fade-out");
            setTimeout(() => ov.classList.add("hidden"), 460);
          }, 260);
        }
      }, 115);
    }, 620);
  };

  // ---- Desktop HUD Wiring (Clock, FPS, Right Widgets, Welcome Toast, Battery) ----
  document.addEventListener("DOMContentLoaded", () => {
    // Apply saved lock wallpaper on boot screen
    const lockUrl = localStorage.getItem("os-lock-wall");
    const bootEl = document.getElementById("os-boot");
    if (lockUrl && bootEl) {
      bootEl.style.background = `linear-gradient(rgba(0,0,0,0.62), rgba(0,0,0,0.75)), url('${lockUrl}') center/cover no-repeat`;
    }

    // Minimal clock left-side topbar + uppercase DAY hero + full uppercase date
    const updateMinimalClock = () => {
      const now = new Date();
      const use24 = localStorage.getItem("os-24h") === "1";
      const timeCompact = now.toLocaleTimeString([], { hour: "numeric", minute: "2-digit", hour12: !use24 }).replace(" ", "");
      const dateTop = now.toLocaleDateString([], { weekday: "short", month: "short", day: "numeric" });
      const dayBig = now.toLocaleDateString([], { weekday: "long" }).toUpperCase();
      const dateLong = now.toLocaleDateString([], { day: "numeric", month: "long", year: "numeric" }).toUpperCase();
      const tPlain = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: !use24 });

      const topLeft = document.getElementById("os-tb-clock-left");
      const heroDay = document.getElementById("os-date-big");
      const heroDate = document.getElementById("lm-date-sub");
      const heroTime = document.getElementById("os-time-sub");
      if (topLeft) topLeft.textContent = `${timeCompact}  ${dateTop}`;
      if (heroDay) heroDay.textContent = dayBig;
      if (heroDate) heroDate.textContent = dateLong;
      if (heroTime) heroTime.textContent = tPlain;
    };
    updateMinimalClock();
    setInterval(updateMinimalClock, 1000);

    // Battery pill in top right
    const batBadge = document.getElementById("lm-bat-badge");
    if (batBadge && navigator.getBattery) {
      navigator.getBattery().then((bat) => {
        const upd = () => {
          const pct = Math.round(bat.level * 100);
          batBadge.textContent = `${pct}%`;
          batBadge.classList.toggle("ok", pct > 25 || bat.charging);
        };
        upd();
        bat.addEventListener("levelchange", upd);
        bat.addEventListener("chargingchange", upd);
      }).catch(() => {});
    }

    // Bottom-left FPS counter
    const fpsEl = document.getElementById("lm-fps");
    if (fpsEl) {
      let frames = 0, lastT = performance.now();
      const loop = (t) => {
        frames++;
        if (t - lastT >= 1000) {
          fpsEl.textContent = `${frames} FPS`;
          frames = 0;
          lastT = t;
        }
        requestAnimationFrame(loop);
      };
      requestAnimationFrame(loop);
    }

    // Right-side widgets actions
    document.getElementById("lm-w-games")?.addEventListener("click", () => window.openApp?.("games"));
    document.getElementById("lm-w-music")?.addEventListener("click", () => window.osToggleHydrofy());
    document.getElementById("lm-w-status")?.addEventListener("click", () => {
      document.getElementById("os-cc")?.classList.toggle("hidden");
    });

    // Welcome card
    const dayName = new Date().toLocaleDateString([], { weekday: "long" });
    showSystemToast("Welcome To Hydrogen OS", `Started Testing ${dayName}`);
    document.getElementById("lm-wc-close")?.addEventListener("click", () => {
      document.getElementById("lm-welcome-card")?.classList.add("hidden");
    });

    // Spotlight/Launcher tab filtering
    document.querySelectorAll(".lm-spot-tab").forEach((b) => {
      b.addEventListener("click", () => {
        document.querySelectorAll(".lm-spot-tab").forEach((x) => x.classList.toggle("active", x === b));
        window.lmSpotFilter = b.dataset.st;
        const inp = document.getElementById("os-spot-in");
        if (inp) inp.dispatchEvent(new Event("input"));
      });
    });

    syncQuickPlay();
  });
})();
