(() => {
  const APPS = [
    { id: "browser", title: "Browser", icon: "fa-globe", type: "iframe", src: "/tabs", w: 980, h: 610 },
    { id: "movies", title: "Movies", icon: "fa-film", type: "movies", url: "https://www.movy.sx", w: 980, h: 600 },
    { id: "games", title: "Games", icon: "fa-gamepad", type: "iframe", src: "/games?os=1", w: 920, h: 580 },
    { id: "apps", title: "Apps", icon: "fa-border-all", type: "iframe", src: "/apps?os=1", w: 900, h: 560 },
    { id: "chat", title: "Chat", icon: "fa-comments", type: "iframe", src: "/chat?os=1", w: 880, h: 580 },
    { id: "ai", title: "Hydrogen AI", icon: "fa-wand-magic-sparkles", type: "iframe", src: "/ai?os=1", w: 860, h: 580 },
    { id: "music", title: "Synth Player", icon: "fa-music", type: "music", w: 360, h: 320 },
    { id: "notes", title: "Notes & Quests", icon: "fa-note-sticky", type: "notes", w: 400, h: 460 },
    { id: "calc", title: "Calculator", icon: "fa-calculator", type: "calc", w: 310, h: 420 },
    { id: "terminal", title: "Terminal", icon: "fa-terminal", type: "terminal", w: 540, h: 370 },
    { id: "draw", title: "Draw", icon: "fa-paintbrush", type: "draw", w: 660, h: 480 },
    { id: "focus", title: "Focus Timer", icon: "fa-clock", type: "focus", w: 340, h: 410 },
    { id: "vault", title: "Vault", icon: "fa-folder-open", type: "vault", w: 520, h: 440 },
    { id: "profile", title: "Profile", icon: "fa-user-astronaut", type: "profile", w: 460, h: 480 },
    { id: "code", title: "Code Studio", icon: "fa-code", type: "code", w: 760, h: 500 },
    { id: "calendar", title: "Calendar", icon: "fa-calendar-days", type: "calendar", w: 460, h: 500 },
    { id: "kanban", title: "Kanban Board", icon: "fa-list-check", type: "kanban", w: 680, h: 460 },
    { id: "beats", title: "Beat Pad", icon: "fa-drum", type: "beats", w: 660, h: 390 },
    { id: "clock", title: "Clock & Timer", icon: "fa-stopwatch", type: "clock", w: 400, h: 490 },
    { id: "convert", title: "Converter", icon: "fa-right-left", type: "convert", w: 380, h: 360 },
    { id: "sysmon", title: "System Monitor", icon: "fa-chart-line", type: "sysmon", w: 440, h: 440 },
    { id: "bits", title: "Bits Shop", icon: "fa-coins", type: "bits", w: 620, h: 500 },
    { id: "chess", title: "Chess Puzzle", icon: "fa-chess-knight", type: "chess", w: 440, h: 520 },
    { id: "store", title: "App Store", icon: "fa-bag-shopping", type: "store", w: 620, h: 480 },
    { id: "soundboard", title: "Soundboard", icon: "fa-volume-high", type: "soundboard", w: 520, h: 440 },
    { id: "themes", title: "Themes", icon: "fa-swatchbook", type: "themes", w: 540, h: 460 },
    { id: "achievements", title: "Achievements", icon: "fa-trophy", type: "achievements", w: 460, h: 480 },
    { id: "clans", title: "Clans", icon: "fa-shield-halved", type: "clans", w: 540, h: 490 },
    { id: "tools", title: "Dev Toolkit", icon: "fa-toolbox", type: "tools", w: 460, h: 460 },
    { id: "settings", title: "OS Settings", icon: "fa-gear", type: "settings", w: 540, h: 540 },
  ];

  const VIBES = [
    { name: "Cyan", accent: "#00e5ff", accent2: "#818cf8" },
    { name: "Violet", accent: "#a855f7", accent2: "#38bdf8" },
    { name: "Emerald", accent: "#10b981", accent2: "#22d3ee" },
    { name: "Solar", accent: "#f59e0b", accent2: "#ec4899" },
    { name: "Crimson", accent: "#f43f5e", accent2: "#fb923c" },
  ];

  const GRADIENT_WALLS = [
    { id: "aurora", name: "Aurora Forest", type: "gradient" },
    { id: "midnight", name: "Cosmic Midnight", type: "gradient" },
    { id: "crimson", name: "Crimson Dusk", type: "gradient" },
    { id: "matrix", name: "Emerald Matrix", type: "gradient" },
    { id: "solar", name: "Solar Eclipse", type: "gradient" },
  ];

  const ANIME_WALLS = [
    { id: "custom-blue-eyes", name: "Ember Eyes", url: "/assets/media/background/custom-blue-eyes.webp", cat: "anime" },
    { id: "custom-sunset-pier", name: "Sunset Pier", url: "/assets/media/background/custom-sunset-pier.webp", cat: "anime" },
    { id: "anime-tokyo-night", name: "Tokyo Night", url: "/assets/media/background/anime-tokyo-night.webp", cat: "anime" },
    { id: "anime-sakura-sunset", name: "Sakura Sunset", url: "/assets/media/background/anime-sakura-sunset.webp", cat: "anime" },
    { id: "anime-starry-lighthouse", name: "Starry Coast", url: "/assets/media/background/anime-starry-lighthouse.webp", cat: "anime" },
    { id: "anime-aurora-peaks", name: "Aurora Peaks", url: "/assets/media/background/anime-aurora-peaks.webp", cat: "anime" },
  ];

  const OG_WALLS = [
    ...ANIME_WALLS,
    { id: "minecraft-blue-night", name: "Blue Night", url: "/assets/media/background/minecraft-blue-night.webp" },
    { id: "v5-wallpaper", name: "V5 Wallpaper", url: "/assets/media/background/v5-wallpaper.webp" },
    { id: "v5-inverted", name: "V5 Inverted", url: "/assets/media/background/v5-inverted.webp" },
    { id: "minecraft-aesthetic", name: "Aesthetic", url: "/assets/media/background/minecraft-aesthetic.webp" },
    { id: "minecraft-ancient-city", name: "Ancient City", url: "/assets/media/background/minecraft-ancient-city.webp" },
    { id: "minecraft-bees", name: "Bees", url: "/assets/media/background/minecraft-bees.webp" },
    { id: "minecraft-birch-with-rainbow", name: "Birch Rainbow", url: "/assets/media/background/minecraft-birch-with-rainbow.webp" },
    { id: "minecraft-cathedral", name: "Cathedral", url: "/assets/media/background/minecraft-cathedral.webp" },
    { id: "minecraft-cave-flowers", name: "Cave Flowers", url: "/assets/media/background/minecraft-cave-flowers.webp" },
    { id: "minecraft-cave-v2", name: "Cave V2", url: "/assets/media/background/minecraft-cave-v2.webp" },
    { id: "minecraft-cave", name: "Cave", url: "/assets/media/background/minecraft-cave.webp" },
    { id: "minecraft-cherry-blossom-sunrise", name: "Cherry Sunrise", url: "/assets/media/background/minecraft-cherry-blossom-sunrise.webp" },
    { id: "minecraft-cherry-with-sheep", name: "Cherry Sheep", url: "/assets/media/background/minecraft-cherry-with-sheep.webp" },
    { id: "minecraft-dappled-forest", name: "Dappled Forest", url: "/assets/media/background/minecraft-dappled-forest.webp" },
    { id: "minecraft-desert-fog", name: "Desert Fog", url: "/assets/media/background/minecraft-desert-fog.webp" },
    { id: "minecraft-desert", name: "Desert", url: "/assets/media/background/minecraft-desert.webp" },
    { id: "minecraft-dock", name: "Dock", url: "/assets/media/background/minecraft-dock.webp" },
    { id: "minecraft-end", name: "The End", url: "/assets/media/background/minecraft-end.webp" },
    { id: "minecraft-firefly-bush", name: "Firefly Bush", url: "/assets/media/background/minecraft-firefly-bush.webp" },
    { id: "minecraft-frozen-ocean", name: "Frozen Ocean", url: "/assets/media/background/minecraft-frozen-ocean.webp" },
    { id: "minecraft-gloomy", name: "Gloomy", url: "/assets/media/background/minecraft-gloomy.webp" },
    { id: "minecraft-golden-hour", name: "Golden Hour", url: "/assets/media/background/minecraft-golden-hour.webp" },
    { id: "minecraft-house", name: "House", url: "/assets/media/background/minecraft-house.webp" },
    { id: "minecraft-ice-spikes-sunset", name: "Ice Spikes", url: "/assets/media/background/minecraft-ice-spikes-sunset.webp" },
    { id: "minecraft-jungle", name: "Jungle", url: "/assets/media/background/minecraft-jungle.webp" },
    { id: "minecraft-lukewarm-ocean", name: "Lukewarm Ocean", url: "/assets/media/background/minecraft-lukewarm-ocean.webp" },
    { id: "minecraft-lush-cave-v2", name: "Lush Cave V2", url: "/assets/media/background/minecraft-lush-cave-v2.webp" },
    { id: "minecraft-lush-cave-v3", name: "Lush Cave V3", url: "/assets/media/background/minecraft-lush-cave-v3.webp" },
    { id: "minecraft-lush-cave", name: "Lush Cave", url: "/assets/media/background/minecraft-lush-cave.webp" },
    { id: "minecraft-mangrove-swamp", name: "Mangrove Swamp", url: "/assets/media/background/minecraft-mangrove-swamp.webp" },
    { id: "minecraft-nether-crimson-forest", name: "Crimson Forest", url: "/assets/media/background/minecraft-nether-crimson-forest.webp" },
    { id: "minecraft-nether-warped-forest", name: "Warped Forest", url: "/assets/media/background/minecraft-nether-warped-forest.webp" },
    { id: "minecraft-night-desert-village", name: "Night Desert", url: "/assets/media/background/minecraft-night-desert-village.webp" },
    { id: "minecraft-night-mountain", name: "Night Mountain", url: "/assets/media/background/minecraft-night-mountain.webp" },
    { id: "minecraft-night-scary", name: "Night Scary", url: "/assets/media/background/minecraft-night-scary.webp" },
    { id: "minecraft-night", name: "Night", url: "/assets/media/background/minecraft-night.webp" },
    { id: "minecraft-pale-garden", name: "Pale Garden", url: "/assets/media/background/minecraft-pale-garden.webp" },
    { id: "minecraft-plains-lake", name: "Plains Lake", url: "/assets/media/background/minecraft-plains-lake.webp" },
    { id: "minecraft-plains", name: "Plains", url: "/assets/media/background/minecraft-plains.webp" },
    { id: "minecraft-rainy-plains", name: "Rainy Plains", url: "/assets/media/background/minecraft-rainy-plains.webp" },
    { id: "minecraft-realistic", name: "Realistic", url: "/assets/media/background/minecraft-realistic.webp" },
    { id: "minecraft-savannah-shores", name: "Savannah Shores", url: "/assets/media/background/minecraft-savannah-shores.webp" },
    { id: "minecraft-savannah", name: "Savannah", url: "/assets/media/background/minecraft-savannah.webp" },
    { id: "minecraft-ships", name: "Ships", url: "/assets/media/background/minecraft-ships.webp" },
    { id: "minecraft-snowy-mountain-cloudy", name: "Snowy Cloudy", url: "/assets/media/background/minecraft-snowy-mountain-cloudy.webp" },
    { id: "minecraft-snowy-mountains", name: "Snowy Mountains", url: "/assets/media/background/minecraft-snowy-mountains.webp" },
    { id: "minecraft-spruce-forest", name: "Spruce Forest", url: "/assets/media/background/minecraft-spruce-forest.webp" },
    { id: "minecraft-spruce-realistic", name: "Spruce Realistic", url: "/assets/media/background/minecraft-spruce-realistic.webp" },
    { id: "minecraft-swamp-green-fog", name: "Swamp Fog", url: "/assets/media/background/minecraft-swamp-green-fog.webp" },
    { id: "minecraft-swamp-sunrise", name: "Swamp Sunrise", url: "/assets/media/background/minecraft-swamp-sunrise.webp" },
    { id: "minecraft-swamp-sunset", name: "Swamp Sunset", url: "/assets/media/background/minecraft-swamp-sunset.webp" },
    { id: "minecraft-swamp", name: "Swamp", url: "/assets/media/background/minecraft-swamp.webp" },
    { id: "minecraft-town-v2", name: "Town V2", url: "/assets/media/background/minecraft-town-v2.webp" },
    { id: "minecraft-town", name: "Town", url: "/assets/media/background/minecraft-town.webp" },
    { id: "minecraft-underwater-foggy", name: "Underwater Fog", url: "/assets/media/background/minecraft-underwater-foggy.webp" },
    { id: "minecraft-underwater-v2", name: "Underwater V2", url: "/assets/media/background/minecraft-underwater-v2.webp" },
    { id: "minecraft-underwater", name: "Underwater", url: "/assets/media/background/minecraft-underwater.webp" },
    { id: "minecraft-village", name: "Village", url: "/assets/media/background/minecraft-village.webp" },
    { id: "minecraft-wheat-mountain", name: "Wheat Mountain", url: "/assets/media/background/minecraft-wheat-mountain.webp" },
  ];

  const ALL_WALLS = [...OG_WALLS, ...GRADIENT_WALLS];

  const TUTORIAL_STEPS = [
    {
      icon: "fa-atom",
      title: "Welcome to Hydrogen OS",
      desc: "Your clean, fast desktop in the browser — built with floating windows, live vibes, and zero clutter.",
      tips: [
        { icon: "fa-bolt", text: "Click any desktop icon or dock app to launch it in a draggable window." },
        { icon: "fa-bolt", text: "Tip: Yahoo is usually the fastest search engine inside Browser!" },
      ],
    },
    {
      icon: "fa-palette",
      title: "Anime & OG Wallpapers",
      desc: "Hydrogen picks a fresh random Anime or Minecraft wallpaper every time you visit — tap below to try it live!",
      tips: [
        { icon: "fa-sliders", text: "Open OS Settings anytime to filter Anime vs. Minecraft, adjust blur & dim, or lock your favorite." },
      ],
      tryWall: true,
    },
    {
      icon: "fa-film",
      title: "Movies, Games & Clean Apps",
      desc: "No more messy double navbars or omnibars inside your apps — everything opens full-bleed inside its window.",
      tips: [
        { icon: "fa-film", text: "Movies opens movy.sx cleanly with tiny corner pills for Proxy, Direct, or Popout." },
        { icon: "fa-wand-magic-sparkles", text: "Hydrogen AI, Chat, Games, and Apps all run sleek. Use Yahoo in Browser for the fastest searches!" },
      ],
    },
    {
      icon: "fa-keyboard",
      title: "Power Shortcuts",
      desc: "Fly around Hydrogen OS like a pro:",
      tips: [
        { icon: "fa-magnifying-glass", html: '<span class="os-kbd">Ctrl+K</span> Open the Spotlight app launcher' },
        { icon: "fa-eye-slash", html: '<span class="os-kbd">Alt+O</span> Hide/show the Browser omnibar' },
        { icon: "fa-expand", html: '<span class="os-kbd">Alt+Z</span> Toggle distraction-free Zen Mode' },
        { icon: "fa-computer-mouse", text: "Right-click the desktop for quick actions (Random Wallpaper, Movies, Show Desktop)." },
      ],
    },
    {
      icon: "fa-user-astronaut",
      title: "Set Up Your Profile",
      desc: "Create a quick Hydrogen account to personalize your desktop and save your Chat login, or jump right in as a Guest.",
      tips: [],
      isAccount: true,
    },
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

  function proxyUrlFor(targetUrl) {
    try {
      const useSj = window.store && store.get("proxy") === "sj";
      if (useSj && window.__urls?.encodeUrl) return window.__urls.encodeUrl(targetUrl);
      if (window.__uv$config?.encodeUrl) return `/uv/${__uv$config.encodeUrl(targetUrl)}`;
      if (window.encode?.xor) return `/uv/${window.encode.xor(targetUrl)}`;
    } catch {}
    return targetUrl;
  }

  // ---- Apply Theme / OG Wallpaper ----
  const wallEl = document.getElementById("os-wallpaper");

  function applyWallBlur(px) {
    const val = Math.max(0, Math.min(20, Number(px) || 0));
    document.documentElement.style.setProperty("--os-wall-blur", `${val}px`);
    localStorage.setItem("os-wall-blur", String(val));
  }

  function applyWallDim(pct) {
    const val = Math.max(0, Math.min(80, Number(pct)));
    document.documentElement.style.setProperty("--os-wall-dim", (val / 100).toFixed(2));
    localStorage.setItem("os-wall-dim", String(val));
  }

  function applyWall(id) {
    const og = OG_WALLS.find((w) => w.id === id);
    const grad = GRADIENT_WALLS.find((w) => w.id === id);
    const chosen = og || grad || OG_WALLS[0];
    document.body.dataset.wall = chosen.id;
    if (wallEl) {
      if (chosen.url) {
        wallEl.style.backgroundImage = `url('${chosen.url}')`;
      } else {
        wallEl.style.backgroundImage = "";
      }
    }
    localStorage.setItem("os-wall", chosen.id);
    if (og && window.store?.set) {
      try {
        store.set("backgroundKey", og.id);
        store.set("backgroundImageMode", "all");
      } catch {}
    }
  }
  function applyCustomWallUrl(url) {
    if (!url || !wallEl) return;
    wallEl.style.backgroundImage = `url('${url}')`;
    document.body.dataset.wall = "custom";
    try { localStorage.setItem("os-custom-wall", url); localStorage.setItem("os-wall", "custom"); } catch {}
  }

  function applyRandomOgWall() {
    const cur = document.body.dataset.wall;
    const pool = OG_WALLS.filter((w) => w.id !== cur);
    const pick = pool[Math.floor(Math.random() * pool.length)] || OG_WALLS[0];
    applyWall(pick.id);
    return pick;
  }

  function applyVibe(idx) {
    const v = VIBES[idx % VIBES.length];
    document.documentElement.style.setProperty("--os-accent", v.accent);
    document.documentElement.style.setProperty("--os-accent-2", v.accent2);
    localStorage.setItem("os-vibe", String(idx % VIBES.length));
  }

  const randOnLoad = localStorage.getItem("os-wall-rand") !== "0";
  if (localStorage.getItem("os-wall") === "custom" && localStorage.getItem("os-custom-wall")) {
    applyCustomWallUrl(localStorage.getItem("os-custom-wall"));
  } else if (randOnLoad) {
    applyRandomOgWall();
  } else {
    const initialWall =
      localStorage.getItem("os-wall") ||
      (window.store?.get ? store.get("backgroundKey") : null) ||
      OG_WALLS[Math.floor(Math.random() * OG_WALLS.length)].id;
    applyWall(initialWall);
  }
  applyWallBlur(localStorage.getItem("os-wall-blur") ?? 0);
  applyWallDim(localStorage.getItem("os-wall-dim") ?? 32);
  applyVibe(Number(localStorage.getItem("os-vibe") || 0));

  // ---- Tutorial Modal ----
  const tutEl = document.getElementById("os-tut");
  const tutBadge = document.getElementById("os-tut-step-badge");
  const tutBar = document.getElementById("os-tut-progress-bar");
  const tutIcon = document.getElementById("os-tut-icon");
  const tutTitle = document.getElementById("os-tut-title");
  const tutDesc = document.getElementById("os-tut-desc");
  const tutTips = document.getElementById("os-tut-tips");
  const tutTry = document.getElementById("os-tut-interactive");
  const tutAcct = document.getElementById("os-tut-acct");
  const tutActions = document.getElementById("os-tut-actions");
  const tutDots = document.getElementById("os-tut-dots");
  const tutPrev = document.getElementById("os-tut-prev");
  const tutNext = document.getElementById("os-tut-next");
  const tutUser = document.getElementById("os-tut-user");
  const tutPass = document.getElementById("os-tut-pass");
  const tutErr = document.getElementById("os-tut-err");
  let tutStep = 0;

  function renderTut() {
    const s = TUTORIAL_STEPS[tutStep];
    if (!s || !tutEl) return;
    tutBadge.textContent = `Step ${tutStep + 1} of ${TUTORIAL_STEPS.length}`;
    if (tutBar) tutBar.style.width = `${Math.round(((tutStep + 1) / TUTORIAL_STEPS.length) * 100)}%`;
    tutIcon.innerHTML = `<i class="fa-solid ${s.icon}"></i>`;
    tutTitle.textContent = s.title;
    tutDesc.textContent = s.desc;
    tutTips.innerHTML = "";
    (s.tips || []).forEach((t) => {
      const row = document.createElement("div");
      row.className = "os-tut-tip";
      row.innerHTML = `<i class="fa-solid ${t.icon}"></i><span>${t.html ? t.html : t.text}</span>`;
      tutTips.appendChild(row);
    });
    if (tutTry) {
      tutTry.innerHTML = "";
      if (s.tryWall) {
        const randBtn = document.createElement("button");
        randBtn.type = "button";
        randBtn.className = "os-chip active";
        randBtn.textContent = "🎲 Shuffle Wallpaper";
        randBtn.addEventListener("click", () => applyRandomOgWall());
        const animeBtn = document.createElement("button");
        animeBtn.type = "button";
        animeBtn.className = "os-chip";
        animeBtn.textContent = "✨ Try Anime Scene";
        animeBtn.addEventListener("click", () => {
          const pick = ANIME_WALLS[Math.floor(Math.random() * ANIME_WALLS.length)];
          applyWall(pick.id);
        });
        tutTry.append(randBtn, animeBtn);
        VIBES.forEach((v, idx) => {
          const sw = document.createElement("button");
          sw.type = "button";
          sw.className = "os-chip";
          sw.style.borderColor = v.accent;
          sw.style.color = v.accent;
          sw.textContent = v.name;
          sw.addEventListener("click", () => applyVibe(idx));
          tutTry.appendChild(sw);
        });
      }
    }
    if (tutAcct && tutActions) {
      if (s.isAccount) {
        tutAcct.classList.remove("hidden");
        tutActions.style.display = "none";
        if (tutErr) tutErr.textContent = "";
        const cur = getUsername();
        if (tutUser && cur !== "Guest" && !tutUser.value) tutUser.value = cur;
      } else {
        tutAcct.classList.add("hidden");
        tutActions.style.display = "flex";
      }
    }
    tutDots.innerHTML = "";
    TUTORIAL_STEPS.forEach((_, idx) => {
      const d = document.createElement("button");
      d.type = "button";
      d.className = "os-tut-dot" + (idx === tutStep ? " active" : "");
      d.addEventListener("click", () => { tutStep = idx; renderTut(); });
      tutDots.appendChild(d);
    });
    tutPrev.style.visibility = tutStep === 0 ? "hidden" : "visible";
    tutNext.textContent = tutStep === TUTORIAL_STEPS.length - 1 ? "Finish" : "Next →";
  }

  function openTutorial() {
    tutStep = 0;
    renderTut();
    tutEl?.classList.remove("hidden");
  }

  function closeTutorial(markDone = true) {
    tutEl?.classList.add("hidden");
    if (markDone) localStorage.setItem("os-tut-done", "1");
  }

  window.openTutorial = openTutorial;
  tutPrev?.addEventListener("click", () => { if (tutStep > 0) { tutStep--; renderTut(); } });
  tutNext?.addEventListener("click", () => {
    if (tutStep < TUTORIAL_STEPS.length - 1) { tutStep++; renderTut(); }
    else closeTutorial(true);
  });
  document.getElementById("os-tut-skip")?.addEventListener("click", () => closeTutorial(true));
  document.getElementById("os-tut-guest")?.addEventListener("click", () => closeTutorial(true));
  document.getElementById("os-tut-create")?.addEventListener("click", () => {
    const uname = (tutUser?.value || "").trim().slice(0, 24);
    const pwd = tutPass?.value || "";
    if (!uname) {
      if (tutErr) tutErr.textContent = "Pick a username or tap Continue as Guest.";
      return;
    }
    localStorage.setItem("nh-display-name", uname);
    if (pwd) {
      try {
        localStorage.setItem("chat-saved-auth", JSON.stringify({ username: uname, password: pwd }));
      } catch {}
    }
    if (bootName) bootName.textContent = uname;
    updateClock();
    closeTutorial(true);
  });
  document.getElementById("os-tb-guide")?.addEventListener("click", openTutorial);
  tutEl?.addEventListener("click", (e) => { if (e.target === tutEl) closeTutorial(true); });

  // ---- Boot Screen & Animated Loader ----
  const boot = document.getElementById("os-boot");
  const bootName = document.getElementById("os-boot-name");
  const bootFill = document.getElementById("os-boot-fill");
  const bootStatus = document.getElementById("os-boot-status");
  if (bootName) bootName.textContent = getUsername();

  const revealDesktop = () => {
    boot?.classList.add("hidden");
    requestAnimationFrame(() => document.body.classList.add("os-ready"));
  };

  const enterDesktop = () => {
    revealDesktop();
    sessionStorage.setItem("os-unlocked", "1");
    if (localStorage.getItem("os-tut-done") !== "1") {
      setTimeout(openTutorial, 450);
    }
  };

  document.getElementById("os-boot-enter")?.addEventListener("click", enterDesktop);

  if (sessionStorage.getItem("os-unlocked") === "1") {
    revealDesktop();
  } else if (bootFill && bootStatus) {
    const stages = [
      [25, "Loading wallpapers & vibes..."],
      [58, "Starting window manager..."],
      [84, "Connecting Hydrogen apps..."],
      [100, "Ready!"],
    ];
    stages.forEach(([pct, msg], i) => {
      setTimeout(() => {
        if (bootFill) bootFill.style.width = `${pct}%`;
        if (bootStatus) bootStatus.textContent = msg;
      }, 180 + i * 260);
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

  // ---- Multi-FX Ambient Canvas Engine (v7.0) ----
  const canvas = document.getElementById("os-particles");
  if (canvas) {
    const ctx = canvas.getContext("2d");
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);
    let mx = w / 2, my = h / 2;
    const pts = Array.from({ length: Math.min(48, Math.max(22, Math.floor((w * h) / 28000))) }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.4, vy: (Math.random() - 0.5) * 0.4,
      r: 1.1 + Math.random() * 1.6,
    }));
    const glyphs = "01H2ΔΩ∑λアイウエオカキクケコ";
    let drops = Array.from({ length: Math.ceil(w / 18) }, () => Math.random() * -40);
    const orbs = Array.from({ length: 4 }, (_, i) => ({
      x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.28,
      r: 180 + Math.random() * 140, hue: i % 2,
    }));
    const flies = Array.from({ length: 34 }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.55, vy: (Math.random() - 0.5) * 0.45,
      p: Math.random() * Math.PI * 2, r: 1.8 + Math.random() * 2.2,
    }));
    const stars = Array.from({ length: 90 }, () => ({
      x: (Math.random() - 0.5) * w, y: (Math.random() - 0.5) * h, z: Math.random() * w,
    }));
    const getAccent = () => getComputedStyle(document.documentElement).getPropertyValue("--os-accent").trim() || "#00e5ff";
    const getFxMode = () => {
      if (localStorage.getItem("os-particles") === "0") return "off";
      return localStorage.getItem("os-fx-mode") || "constellation";
    };
    window.addEventListener("pointermove", (e) => { mx = e.clientX; my = e.clientY; }, { passive: true });
    window.addEventListener("resize", () => {
      w = canvas.width = window.innerWidth; h = canvas.height = window.innerHeight;
      drops = Array.from({ length: Math.ceil(w / 18) }, () => Math.random() * -40);
    });
    let frameN = 0;
    function tick() {
      const mode = getFxMode();
      const acc = getAccent();
      frameN++;
      if (mode === "off") {
        ctx.clearRect(0, 0, w, h);
      } else if (mode === "matrix") {
        if (frameN % 2 === 0) {
          ctx.fillStyle = "rgba(2, 6, 23, 0.14)";
          ctx.fillRect(0, 0, w, h);
          ctx.fillStyle = acc;
          ctx.font = "14px ui-monospace, monospace";
          for (let i = 0; i < drops.length; i++) {
            const ch = glyphs[(Math.random() * glyphs.length) | 0];
            ctx.globalAlpha = 0.72;
            ctx.fillText(ch, i * 18, drops[i] * 18);
            if (drops[i] * 18 > h && Math.random() > 0.965) drops[i] = 0;
            drops[i] += 0.95;
          }
          ctx.globalAlpha = 1;
        }
      } else if (mode === "aurora") {
        ctx.clearRect(0, 0, w, h);
        orbs.forEach((o) => {
          o.x += o.vx; o.y += o.vy;
          if (o.x < -100 || o.x > w + 100) o.vx *= -1;
          if (o.y < -100 || o.y > h + 100) o.vy *= -1;
          const g = ctx.createRadialGradient(o.x, o.y, 10, o.x, o.y, o.r);
          g.addColorStop(0, o.hue ? "rgba(129,140,248,0.22)" : "rgba(0,229,255,0.2)");
          g.addColorStop(1, "rgba(0,0,0,0)");
          ctx.fillStyle = g;
          ctx.beginPath(); ctx.arc(o.x, o.y, o.r, 0, Math.PI * 2); ctx.fill();
        });
      } else if (mode === "fireflies") {
        ctx.clearRect(0, 0, w, h);
        flies.forEach((f) => {
          f.p += 0.04;
          const dx = f.x - mx, dy = f.y - my, d2 = dx * dx + dy * dy;
          if (d2 < 12000 && d2 > 1) { f.x += dx / Math.sqrt(d2) * 1.1; f.y += dy / Math.sqrt(d2) * 1.1; }
          f.x += f.vx; f.y += f.vy;
          if (f.x < 0 || f.x > w) f.vx *= -1;
          if (f.y < 0 || f.y > h) f.vy *= -1;
          const a = 0.25 + (Math.sin(f.p) * 0.5 + 0.5) * 0.65;
          ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
          ctx.fillStyle = acc; ctx.globalAlpha = a;
          ctx.shadowColor = acc; ctx.shadowBlur = 14;
          ctx.fill();
        });
        ctx.shadowBlur = 0; ctx.globalAlpha = 1;
      } else if (mode === "starfield") {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = "#e0f2fe";
        stars.forEach((s) => {
          s.z -= 2.4;
          if (s.z <= 1) { s.x = (Math.random() - 0.5) * w; s.y = (Math.random() - 0.5) * h; s.z = w; }
          const k = 220 / s.z;
          const px = s.x * k + w / 2, py = s.y * k + h / 2;
          if (px < 0 || px > w || py < 0 || py > h) return;
          const sz = Math.min(2.8, (1 - s.z / w) * 2.8);
          ctx.globalAlpha = Math.min(0.95, 1 - s.z / w);
          ctx.beginPath(); ctx.arc(px, py, sz, 0, Math.PI * 2); ctx.fill();
        });
        ctx.globalAlpha = 1;
      } else {
        ctx.clearRect(0, 0, w, h);
        for (let i = 0; i < pts.length; i++) {
          const p = pts[i];
          p.x += p.vx; p.y += p.vy;
          if (p.x < 0 || p.x > w) p.vx *= -1;
          if (p.y < 0 || p.y > h) p.vy *= -1;
          ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(186,230,253,0.55)"; ctx.fill();
          const md = (p.x - mx) ** 2 + (p.y - my) ** 2;
          if (md < 19000) {
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(mx, my);
            ctx.strokeStyle = acc; ctx.globalAlpha = (1 - md / 19000) * 0.25;
            ctx.lineWidth = 1; ctx.stroke(); ctx.globalAlpha = 1;
          }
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
      const loader = document.createElement("div");
      loader.className = "os-win-loader";
      loader.innerHTML = `<div class="os-spinner"></div><span>Loading ${app.title}...</span>`;
      const f = document.createElement("iframe");
      f.src = app.src;
      f.setAttribute("allowfullscreen", "true");
      const hideL = () => loader.classList.add("done");
      f.addEventListener("load", hideL);
      setTimeout(hideL, 5000);
      wrap.append(loader, f);
      return wrap;
    }

    if (app.type === "movies") {
      const container = document.createElement("div");
      container.className = "os-movies-wrap";
      const pills = document.createElement("div");
      pills.className = "os-movies-pills";
      const proxyBtn = document.createElement("button");
      proxyBtn.type = "button";
      proxyBtn.className = "os-movie-pill active";
      proxyBtn.textContent = "Proxy";
      const directBtn = document.createElement("button");
      directBtn.type = "button";
      directBtn.className = "os-movie-pill";
      directBtn.textContent = "Direct";
      const popBtn = document.createElement("button");
      popBtn.type = "button";
      popBtn.className = "os-movie-pill";
      popBtn.textContent = "↗";
      popBtn.title = "Open in new tab";
      const partyBtn = document.createElement("button");
      partyBtn.type = "button";
      partyBtn.className = "os-movie-pill";
      partyBtn.textContent = "🎉 Party";
      pills.append(proxyBtn, directBtn, partyBtn, popBtn);

      const partyDrawer = document.createElement("div");
      partyDrawer.className = "os-party-drawer hidden";
      partyDrawer.innerHTML = `
        <div style="font-size:12px;font-weight:800;color:#fff;">Watch-Party</div>
        <input type="text" class="os-wall-search" id="os-wp-title" placeholder="What are you watching?" />
        <button type="button" class="os-chip active" id="os-wp-split">Split: Movies + Chat</button>
        <button type="button" class="os-chip" id="os-wp-copy">Copy Invite Message</button>
      `;
      partyBtn.addEventListener("click", () => partyDrawer.classList.toggle("hidden"));
      partyDrawer.querySelector("#os-wp-split").addEventListener("click", () => {
        partyDrawer.classList.add("hidden");
        window.openApp("chat");
        setTimeout(() => {
          const mw = openWins.get("movies"), cw = openWins.get("chat");
          const half = Math.floor(window.innerWidth / 2);
          const h = window.innerHeight - 120;
          if (mw) { mw.classList.remove("maximized"); mw.style.left = "8px"; mw.style.top = "42px"; mw.style.width = (half - 12) + "px"; mw.style.height = h + "px"; }
          if (cw) { cw.classList.remove("maximized"); cw.style.left = (half + 4) + "px"; cw.style.top = "42px"; cw.style.width = (half - 12) + "px"; cw.style.height = h + "px"; }
        }, 100);
      });
      partyDrawer.querySelector("#os-wp-copy").addEventListener("click", () => {
        const t = partyDrawer.querySelector("#os-wp-title").value.trim() || "a movie";
        const msg = `🎬 Watch Party: Join me in Hydrogen OS Chat — watching "${t}" on Movies!`;
        navigator.clipboard?.writeText(msg).catch(() => {});
        partyDrawer.querySelector("#os-wp-copy").textContent = "Copied ✓";
        setTimeout(() => { partyDrawer.querySelector("#os-wp-copy").textContent = "Copy Invite Message"; }, 1800);
      });

      const f = document.createElement("iframe");
      f.setAttribute("allowfullscreen", "true");
      f.setAttribute("allow", "autoplay; fullscreen; encrypted-media; picture-in-picture");

      const loadMode = (mode) => {
        proxyBtn.classList.toggle("active", mode === "proxy");
        directBtn.classList.toggle("active", mode === "direct");
        f.src = mode === "proxy" ? proxyUrlFor(app.url) : app.url;
      };
      loadMode(localStorage.getItem("os-movies-mode") || "proxy");
      proxyBtn.addEventListener("click", () => { localStorage.setItem("os-movies-mode", "proxy"); loadMode("proxy"); });
      directBtn.addEventListener("click", () => { localStorage.setItem("os-movies-mode", "direct"); loadMode("direct"); });
      popBtn.addEventListener("click", () => {
        const mode = localStorage.getItem("os-movies-mode") || "proxy";
        window.open(mode === "proxy" ? proxyUrlFor(app.url) : app.url, "_blank", "noopener");
      });

      container.append(pills, partyDrawer, f);
      wrap.appendChild(container);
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
        if (cmd === "help") print("Commands: help, whoami, date, neofetch, tutorial, wall <id|random>, open <browser|movies|games|apps|chat|ai|music|notes|calc|settings>, clear");
        else if (cmd === "whoami") print(getUsername());
        else if (cmd === "date") print(new Date().toString());
        else if (cmd === "clear") out.textContent = "";
        else if (cmd === "tutorial") { openTutorial(); print("Opened tutorial guide."); }
        else if (cmd === "neofetch") print(`OS: Hydrogen OS v5\nUser: ${getUsername()}\nWallpaper: ${document.body.dataset.wall}\nOpen Windows: ${openWins.size}\nScreen: ${innerWidth}x${innerHeight}`);
        else if (cmd === "wall") {
          if (arg === "random") {
            const p = applyRandomOgWall();
            print(`Wallpaper set to ${p.name} (${p.id})`);
          } else {
            const found = ALL_WALLS.find((w) => w.id === arg || w.name.toLowerCase() === arg);
            if (found) { applyWall(found.id); print(`Wallpaper set to ${found.name}`); }
            else print("Try: wall random, wall minecraft-blue-night, wall minecraft-cherry-blossom-sunrise, wall aurora");
          }
        } else if (cmd === "open") {
          const target = APPS.find((a) => a.id === arg);
          if (target) { openApp(target.id); print(`Launched ${target.title}`); }
          else print("Unknown app. Try: browser, movies, games, apps, chat, ai, music, notes, calc, settings");
        } else print(`Command not found: ${cmd}`);
      });
      wrap.appendChild(pad);
      return wrap;
    }

    if (app.type === "settings") {
      const pad = document.createElement("div");
      pad.className = "os-app-pad";
      const curBlur = Number(localStorage.getItem("os-wall-blur") ?? 0);
      const curDim = Number(localStorage.getItem("os-wall-dim") ?? 32);
      pad.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
          <div style="font-size:12px;font-weight:700;color:#94a3b8;text-transform:uppercase;">Wallpapers (${OG_WALLS.length})</div>
          <div style="display:flex;gap:6px;">
            <button type="button" class="os-chip ${localStorage.getItem("os-wall-rand") !== "0" ? "active" : ""}" id="os-set-rand-load">Auto-Random: ${localStorage.getItem("os-wall-rand") !== "0" ? "On" : "Off"}</button>
            <button type="button" class="os-chip active" id="os-set-rand-wall">🎲 Random</button>
          </div>
        </div>
        <div class="os-cat-tabs" id="os-wall-cats">
          <button type="button" class="os-cat-tab active" data-cat="all">All (${OG_WALLS.length})</button>
          <button type="button" class="os-cat-tab" data-cat="anime">✨ Anime (${ANIME_WALLS.length})</button>
          <button type="button" class="os-cat-tab" data-cat="mc">⛏️ Minecraft (${OG_WALLS.length - ANIME_WALLS.length})</button>
        </div>
        <input type="text" class="os-wall-search" id="os-wall-search" placeholder="Search wallpapers (e.g. tokyo, sakura, cherry, cave)..." />
        <div class="os-wall-grid" id="os-set-og-walls"></div>
        <div style="font-size:12px;font-weight:700;color:#94a3b8;text-transform:uppercase;margin-top:4px;">Custom Wallpaper (URL or Photo)</div>
        <div style="display:flex;gap:6px;">
          <input type="text" class="os-wall-search" id="os-custom-wall-in" placeholder="Paste image URL..." />
          <button type="button" class="os-chip active" id="os-custom-wall-set">Set</button>
          <label class="os-chip" style="cursor:pointer;">Upload<input type="file" id="os-custom-wall-file" accept="image/*" style="display:none;"></label>
        </div>
        <div style="font-size:12px;font-weight:700;color:#94a3b8;text-transform:uppercase;margin-top:4px;">Gradient Presets</div>
        <div class="os-chip-row" id="os-set-walls"></div>
        <div style="font-size:12px;font-weight:700;color:#94a3b8;text-transform:uppercase;margin-top:4px;">Wallpaper Adjustments</div>
        <div class="os-slider-row"><span>Blur</span><input type="range" id="os-set-blur" min="0" max="16" value="${curBlur}"><span id="os-set-blur-v">${curBlur}px</span></div>
        <div class="os-slider-row"><span>Dim</span><input type="range" id="os-set-dim" min="0" max="75" value="${curDim}"><span id="os-set-dim-v">${curDim}%</span></div>
        <div style="font-size:12px;font-weight:700;color:#94a3b8;text-transform:uppercase;margin-top:4px;">Accent Vibe</div>
        <div class="os-chip-row" id="os-set-vibes"></div>
        <div style="font-size:12px;font-weight:700;color:#94a3b8;text-transform:uppercase;margin-top:4px;">Desktop Options</div>
        <div class="os-chip-row">
          <button type="button" class="os-chip" id="os-set-24h">Clock: ${localStorage.getItem("os-24h") === "1" ? "24h" : "12h"}</button>
          <button type="button" class="os-chip" id="os-set-pts">Particles: ${localStorage.getItem("os-particles") === "0" ? "Off" : "On"}</button>
          <button type="button" class="os-chip" id="os-set-cur">Cursor: ${localStorage.getItem("os-cursor") === "0" ? "Classic" : "Custom"}</button>
          <button type="button" class="os-chip" id="os-set-sfx">Sounds: ${localStorage.getItem("os-sfx") === "0" ? "Off" : "On"}</button>
          <button type="button" class="os-chip" id="os-set-wid">Widgets: ${localStorage.getItem("os-widgets") === "0" ? "Off" : "On"}</button>
          <button type="button" class="os-chip" id="os-set-tut">? Open Tutorial</button>
          <button type="button" class="os-chip" id="os-set-full-page">Full Settings</button>
        </div>
      `;

      const ogGrid = pad.querySelector("#os-set-og-walls");
      const wr = pad.querySelector("#os-set-walls");
      const syncActiveWalls = () => {
        const cur = document.body.dataset.wall;
        ogGrid.querySelectorAll(".os-wall-card").forEach((c) => c.classList.toggle("active", c.dataset.id === cur));
        wr.querySelectorAll(".os-chip").forEach((c) => c.classList.toggle("active", c.dataset.id === cur));
      };

      let wallCat = "all";
      const renderOgWalls = (q = "") => {
        const term = q.trim().toLowerCase();
        ogGrid.innerHTML = "";
        OG_WALLS.filter((w) => {
          if (wallCat === "anime" && w.cat !== "anime") return false;
          if (wallCat === "mc" && w.cat === "anime") return false;
          return !term || w.name.toLowerCase().includes(term) || w.id.toLowerCase().includes(term);
        }).forEach((w) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.dataset.id = w.id;
          btn.className = "os-wall-card" + (document.body.dataset.wall === w.id ? " active" : "");
          const badge = w.cat === "anime" ? '<span class="os-wall-tag">Anime</span>' : "";
          btn.innerHTML = `${badge}<span class="os-wall-thumb" style="background-image:url('${w.url}')"></span><span class="os-wall-label">${w.name}</span>`;
          btn.addEventListener("click", () => { applyWall(w.id); syncActiveWalls(); });
          ogGrid.appendChild(btn);
        });
      };
      renderOgWalls();

      const searchEl = pad.querySelector("#os-wall-search");
      searchEl.addEventListener("input", (e) => renderOgWalls(e.target.value));
      pad.querySelectorAll("#os-wall-cats .os-cat-tab").forEach((tab) => {
        tab.addEventListener("click", () => {
          wallCat = tab.dataset.cat;
          pad.querySelectorAll("#os-wall-cats .os-cat-tab").forEach((t) => t.classList.remove("active"));
          tab.classList.add("active");
          renderOgWalls(searchEl.value);
        });
      });
      pad.querySelector("#os-set-rand-load").addEventListener("click", (e) => {
        const next = localStorage.getItem("os-wall-rand") === "0" ? "1" : "0";
        localStorage.setItem("os-wall-rand", next);
        e.target.textContent = `Auto-Random: ${next === "1" ? "On" : "Off"}`;
        e.target.classList.toggle("active", next === "1");
      });
      pad.querySelector("#os-set-rand-wall").addEventListener("click", () => { applyRandomOgWall(); syncActiveWalls(); });

      GRADIENT_WALLS.forEach((w) => {
        const b = document.createElement("button");
        b.type = "button";
        b.dataset.id = w.id;
        b.className = "os-chip" + (document.body.dataset.wall === w.id ? " active" : "");
        b.textContent = w.name;
        b.addEventListener("click", () => { applyWall(w.id); syncActiveWalls(); });
        wr.appendChild(b);
      });

      const blurIn = pad.querySelector("#os-set-blur");
      const blurV = pad.querySelector("#os-set-blur-v");
      blurIn.addEventListener("input", () => { applyWallBlur(blurIn.value); blurV.textContent = `${blurIn.value}px`; });

      const dimIn = pad.querySelector("#os-set-dim");
      const dimV = pad.querySelector("#os-set-dim-v");
      dimIn.addEventListener("input", () => { applyWallDim(dimIn.value); dimV.textContent = `${dimIn.value}%`; });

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
      pad.querySelector("#os-set-cur")?.addEventListener("click", (e) => {
        const next = localStorage.getItem("os-cursor") === "0" ? "1" : "0";
        localStorage.setItem("os-cursor", next);
        document.documentElement.classList.toggle("os-custom-cursor", next === "1");
        e.target.textContent = `Cursor: ${next === "1" ? "Custom" : "Classic"}`;
      });
      pad.querySelector("#os-set-tut").addEventListener("click", openTutorial);
      pad.querySelector("#os-set-full-page").addEventListener("click", () => { location.href = "/settings"; });

      wrap.appendChild(pad);
      return wrap;
    }


    if (app.type === "draw") {
      const wrapDraw = document.createElement("div");
      wrapDraw.className = "os-draw-wrap";
      wrapDraw.innerHTML = `
        <div class="os-draw-bar">
          <button type="button" class="os-swatch active" data-c="#00e5ff" style="background:#00e5ff;"></button>
          <button type="button" class="os-swatch" data-c="#a855f7" style="background:#a855f7;"></button>
          <button type="button" class="os-swatch" data-c="#10b981" style="background:#10b981;"></button>
          <button type="button" class="os-swatch" data-c="#f59e0b" style="background:#f59e0b;"></button>
          <button type="button" class="os-swatch" data-c="#f43f5e" style="background:#f43f5e;"></button>
          <button type="button" class="os-swatch" data-c="#ffffff" style="background:#ffffff;"></button>
          <input type="range" id="os-draw-sz" min="2" max="28" value="5" style="width:76px;accent-color:var(--os-accent);" />
          <button type="button" class="os-chip" id="os-draw-erase">Eraser</button>
          <button type="button" class="os-chip" id="os-draw-undo">Undo</button>
          <button type="button" class="os-chip" id="os-draw-clear">Clear</button>
          <button type="button" class="os-chip active" id="os-draw-save">Export PNG</button>
        </div>
        <canvas class="os-draw-canvas"></canvas>
      `;
      const cvs = wrapDraw.querySelector("canvas");
      const ctx = cvs.getContext("2d");
      let color = "#00e5ff", erasing = false, drawing = false, history = [];
      const sizeCanvas = () => {
        const snap = history.length ? cvs.toDataURL() : null;
        cvs.width = cvs.clientWidth || 620;
        cvs.height = cvs.clientHeight || 390;
        ctx.fillStyle = "#060913";
        ctx.fillRect(0, 0, cvs.width, cvs.height);
        if (snap) { const img = new Image(); img.onload = () => ctx.drawImage(img, 0, 0); img.src = snap; }
      };
      setTimeout(sizeCanvas, 30);
      const getPos = (e) => {
        const r = cvs.getBoundingClientRect();
        const p = e.touches ? e.touches[0] : e;
        return [p.clientX - r.left, p.clientY - r.top];
      };
      const start = (e) => {
        drawing = true;
        history.push(cvs.toDataURL());
        if (history.length > 20) history.shift();
        const [x, y] = getPos(e);
        ctx.beginPath(); ctx.moveTo(x, y);
      };
      const move = (e) => {
        if (!drawing) return;
        const [x, y] = getPos(e);
        ctx.lineCap = "round"; ctx.lineJoin = "round";
        ctx.lineWidth = Number(wrapDraw.querySelector("#os-draw-sz").value);
        ctx.strokeStyle = erasing ? "#060913" : color;
        ctx.lineTo(x, y); ctx.stroke();
      };
      const end = () => { drawing = false; };
      cvs.addEventListener("mousedown", start); cvs.addEventListener("mousemove", move); window.addEventListener("mouseup", end);
      cvs.addEventListener("touchstart", start, { passive: true }); cvs.addEventListener("touchmove", move, { passive: true }); window.addEventListener("touchend", end);
      wrapDraw.querySelectorAll(".os-swatch").forEach((sw) => sw.addEventListener("click", () => {
        erasing = false; color = sw.dataset.c;
        wrapDraw.querySelector("#os-draw-erase").classList.remove("active");
        wrapDraw.querySelectorAll(".os-swatch").forEach((x) => x.classList.remove("active"));
        sw.classList.add("active");
      }));
      wrapDraw.querySelector("#os-draw-erase").addEventListener("click", (e) => {
        erasing = !erasing; e.target.classList.toggle("active", erasing);
      });
      wrapDraw.querySelector("#os-draw-undo").addEventListener("click", () => {
        const prev = history.pop();
        if (!prev) return;
        const img = new Image(); img.onload = () => { ctx.clearRect(0, 0, cvs.width, cvs.height); ctx.drawImage(img, 0, 0); }; img.src = prev;
      });
      wrapDraw.querySelector("#os-draw-clear").addEventListener("click", () => {
        history.push(cvs.toDataURL());
        ctx.fillStyle = "#060913"; ctx.fillRect(0, 0, cvs.width, cvs.height);
      });
      wrapDraw.querySelector("#os-draw-save").addEventListener("click", () => {
        const a = document.createElement("a"); a.download = "hydrogen-sketch.png"; a.href = cvs.toDataURL("image/png"); a.click();
      });
      wrap.appendChild(wrapDraw);
      return wrap;
    }

    if (app.type === "focus") {
      const box = document.createElement("div");
      box.className = "os-focus-wrap";
      const C = 2 * Math.PI * 68;
      let total = 25 * 60, left = total, timer = null;
      box.innerHTML = `
        <div class="os-chip-row">
          <button type="button" class="os-chip active" data-m="25">25m Focus</button>
          <button type="button" class="os-chip" data-m="5">5m Break</button>
          <button type="button" class="os-chip" data-m="15">15m Long</button>
        </div>
        <div class="os-focus-ring">
          <svg width="168" height="168"><circle cx="84" cy="84" r="68" stroke="rgba(255,255,255,0.1)" stroke-width="8" fill="none"/><circle id="os-f-arc" cx="84" cy="84" r="68" stroke="var(--os-accent)" stroke-width="8" fill="none" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="0"/></svg>
          <div class="os-focus-time" id="os-f-disp">25:00</div>
        </div>
        <div style="font-size:12px;color:#94a3b8;">Sessions completed: <strong id="os-f-done" style="color:var(--os-accent);">${localStorage.getItem("os-focus-done") || 0}</strong></div>
        <div class="os-chip-row">
          <button type="button" class="os-boot-btn" id="os-f-go" style="width:auto;padding:9px 22px;margin-top:0;">▶ Start</button>
          <button type="button" class="os-chip" id="os-f-rst">Reset</button>
        </div>
      `;
      const disp = box.querySelector("#os-f-disp"), arc = box.querySelector("#os-f-arc"), go = box.querySelector("#os-f-go");
      const paint = () => {
        const m = String(Math.floor(left / 60)).padStart(2, "0"), sec = String(left % 60).padStart(2, "0");
        disp.textContent = `${m}:${sec}`;
        arc.style.strokeDashoffset = String(C * (1 - left / total));
      };
      box.querySelectorAll("[data-m]").forEach((b) => b.addEventListener("click", () => {
        clearInterval(timer); timer = null; go.textContent = "▶ Start";
        total = Number(b.dataset.m) * 60; left = total; paint();
        box.querySelectorAll("[data-m]").forEach((x) => x.classList.remove("active")); b.classList.add("active");
      }));
      go.addEventListener("click", () => {
        if (timer) { clearInterval(timer); timer = null; go.textContent = "▶ Start"; return; }
        go.textContent = "⏸ Pause";
        timer = setInterval(() => {
          left--;
          if (left <= 0) {
            clearInterval(timer); timer = null; left = 0; go.textContent = "▶ Start";
            const d = Number(localStorage.getItem("os-focus-done") || 0) + 1;
            localStorage.setItem("os-focus-done", String(d));
            box.querySelector("#os-f-done").textContent = String(d);
            window.osPlaySfx?.("chime");
          }
          paint();
        }, 1000);
      });
      box.querySelector("#os-f-rst").addEventListener("click", () => { clearInterval(timer); timer = null; left = total; go.textContent = "▶ Start"; paint(); });
      wrap.appendChild(box);
      return wrap;
    }

    if (app.type === "vault") {
      const pad = document.createElement("div");
      pad.className = "os-app-pad";
      let notes = localStorage.getItem("nh-tabs-notes") || "";
      let todos = []; try { todos = JSON.parse(localStorage.getItem("nh-hub-todos") || "[]"); } catch {}
      let dial = []; try { dial = JSON.parse(localStorage.getItem("nt-speed-dial") || "[]"); } catch {}
      pad.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <div style="font-size:12px;font-weight:800;color:#94a3b8;text-transform:uppercase;">Hydrogen Vault</div>
          <button type="button" class="os-chip active" id="os-v-export">Export Backup (.json)</button>
        </div>
        <div class="os-vault-list">
          <div class="os-vault-row"><span><i class="fa-solid fa-bookmark" style="color:var(--os-accent);margin-right:6px;"></i>Saved Speed Dial Sites</span><strong>${dial.length}</strong></div>
          <div class="os-vault-row"><span><i class="fa-solid fa-list-check" style="color:var(--os-accent);margin-right:6px;"></i>Quests (${todos.filter((t) => t.done).length} done)</span><strong>${todos.length}</strong></div>
          <div class="os-vault-row"><span><i class="fa-solid fa-note-sticky" style="color:var(--os-accent);margin-right:6px;"></i>Notes Length</span><strong>${notes.length} chars</strong></div>
          <div class="os-vault-row"><span><i class="fa-solid fa-image" style="color:var(--os-accent);margin-right:6px;"></i>Active Wallpaper</span><strong>${document.body.dataset.wall || "random"}</strong></div>
          <div class="os-vault-row"><span><i class="fa-solid fa-fire" style="color:var(--os-accent);margin-right:6px;"></i>Daily Streak</span><strong>${localStorage.getItem("os-streak") || 1} day(s)</strong></div>
          <div class="os-vault-row"><span><i class="fa-solid fa-rocket" style="color:var(--os-accent);margin-right:6px;"></i>Apps Launched</span><strong>${localStorage.getItem("os-launches") || 0}</strong></div>
        </div>
      `;
      pad.querySelector("#os-v-export").addEventListener("click", () => {
        const dump = {};
        for (let i = 0; i < localStorage.length; i++) {
          const k = localStorage.key(i);
          if (k && (k.startsWith("os-") || k.startsWith("nh-") || k.startsWith("nt-"))) dump[k] = localStorage.getItem(k);
        }
        const blob = new Blob([JSON.stringify(dump, null, 2)], { type: "application/json" });
        const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "hydrogen-os-backup.json"; a.click();
      });
      wrap.appendChild(pad);
      return wrap;
    }

    if (app.type === "profile") {
      const pad = document.createElement("div");
      pad.className = "os-app-pad";
      const wallObj = OG_WALLS.find((w) => w.id === document.body.dataset.wall) || OG_WALLS[0];
      const status = localStorage.getItem("os-status") || "Vibing";
      const bio = localStorage.getItem("os-bio") || "";
      let questsDone = 0; try { questsDone = JSON.parse(localStorage.getItem("nh-hub-todos") || "[]").filter((x) => x.done).length; } catch {}
      pad.innerHTML = `
        <div class="os-prof-banner" style="background-image:url('${wallObj.url}');">
          <div class="os-prof-banner-info">
            <div style="width:42px;height:42px;border-radius:50%;background:var(--os-accent);color:#040711;font-weight:900;font-size:18px;display:flex;align-items:center;justify-content:center;">${getUsername().slice(0, 1).toUpperCase()}</div>
            <div><div style="font-size:15px;font-weight:800;color:#fff;">${getUsername()}</div><div style="font-size:11px;color:#bae6fd;" id="os-p-st-view">${status}</div></div>
          </div>
        </div>
        <div class="os-prof-stats">
          <div class="os-stat-box"><strong>🔥 ${localStorage.getItem("os-streak") || 1}</strong><small>Day Streak</small></div>
          <div class="os-stat-box"><strong>${questsDone}</strong><small>Quests Done</small></div>
          <div class="os-stat-box"><strong>${localStorage.getItem("os-focus-done") || 0}</strong><small>Focus Hits</small></div>
        </div>
        <input class="os-wall-search" id="os-p-name" value="${getUsername() === "Guest" ? "" : getUsername()}" placeholder="Display Name" />
        <input class="os-wall-search" id="os-p-bio" value="${bio.replace(/"/g, "&quot;")}" placeholder="Short bio..." />
        <div class="os-chip-row" id="os-p-statuses">
          ${["Vibing", "Playing Games", "Watching Movies", "Studying", "AFK"].map((st) => `<button type="button" class="os-chip ${st === status ? "active" : ""}" data-st="${st}">${st}</button>`).join("")}
        </div>
        <button type="button" class="os-boot-btn" id="os-p-save" style="margin-top:0;">Save Profile</button>
      `;
      let pickedStatus = status;
      pad.querySelectorAll("[data-st]").forEach((b) => b.addEventListener("click", () => {
        pickedStatus = b.dataset.st;
        pad.querySelectorAll("[data-st]").forEach((x) => x.classList.remove("active")); b.classList.add("active");
        pad.querySelector("#os-p-st-view").textContent = pickedStatus;
      }));
      pad.querySelector("#os-p-save").addEventListener("click", () => {
        const n = pad.querySelector("#os-p-name").value.trim().slice(0, 24);
        if (n) localStorage.setItem("nh-display-name", n);
        localStorage.setItem("os-bio", pad.querySelector("#os-p-bio").value.trim().slice(0, 120));
        localStorage.setItem("os-status", pickedStatus);
        updateClock();
        pad.querySelector("#os-p-save").textContent = "Saved ✓";
        setTimeout(() => { pad.querySelector("#os-p-save").textContent = "Save Profile"; }, 1400);
      });
      wrap.appendChild(pad);
      return wrap;
    }

    if (app.type === "soundboard") {
      let ac = null;
      const getAc = () => (ac = ac || new (window.AudioContext || window.webkitAudioContext)());
      const playFx = (kind) => {
        const ctx = getAc(), t = ctx.currentTime;
        const beep = (f1, f2, dur, type = "sine", vol = 0.22) => {
          const o = ctx.createOscillator(), g = ctx.createGain();
          o.type = type; o.frequency.setValueAtTime(f1, t);
          if (f2) o.frequency.exponentialRampToValueAtTime(Math.max(20, f2), t + dur);
          g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
          o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + dur + 0.02);
        };
        if (kind === "boom") beep(140, 28, 0.48, "sine", 0.5);
        else if (kind === "coin") { beep(988, 988, 0.08, "square", 0.14); setTimeout(() => beep(1319, 1319, 0.18, "square", 0.14), 70); }
        else if (kind === "laser") beep(1200, 120, 0.22, "sawtooth", 0.18);
        else if (kind === "horn") { beep(440, 435, 0.45, "sawtooth", 0.14); beep(554, 550, 0.45, "sawtooth", 0.12); beep(659, 655, 0.45, "sawtooth", 0.12); }
        else if (kind === "level") { [523,659,784,1046].forEach((n,i) => setTimeout(() => beep(n, n, 0.14, "triangle", 0.18), i * 85)); }
        else if (kind === "boing") beep(180, 520, 0.26, "triangle", 0.25);
        else if (kind === "error") { beep(220, 180, 0.16, "sawtooth", 0.2); setTimeout(() => beep(165, 120, 0.25, "sawtooth", 0.2), 140); }
        else if (kind === "glitch") { for (let i=0;i<6;i++) setTimeout(() => beep(200 + Math.random()*1400, 100, 0.04, "square", 0.12), i*38); }
        else if (kind === "bell") beep(880, 440, 0.65, "sine", 0.25);
        else if (kind === "ping") beep(1320, 1760, 0.12, "sine", 0.2);
        else if (kind === "zap") beep(900, 60, 0.12, "square", 0.16);
        else beep(660, 990, 0.2, "triangle", 0.2);
      };
      const SOUNDS = [
        ["boom","Bass Boom","fa-explosion"],["coin","Coin","fa-coins"],["laser","Laser","fa-bolt"],
        ["horn","Airhorn","fa-bullhorn"],["level","Level Up","fa-arrow-up"],["boing","Boing","fa-circle-dot"],
        ["error","Error Buzz","fa-circle-xmark"],["glitch","Glitch","fa-wave-square"],["bell","Gong Bell","fa-bell"],
        ["ping","Ping","fa-message"],["zap","Zap","fa-plug"],["chime","Chime","fa-music"],
      ];
      const pad = document.createElement("div"); pad.className = "os-v7-pad";
      pad.innerHTML = `<div class="os-v7-row" style="justify-content:space-between;"><strong style="font-size:18px;">Soundboard</strong><span style="font-size:13px;opacity:.65;">Instant WebAudio SFX</span></div><div class="os-sb-grid" id="sb-g"></div>`;
      const g = pad.querySelector("#sb-g");
      SOUNDS.forEach(([id, label, icon]) => {
        const b = document.createElement("button"); b.type = "button"; b.className = "os-sb-pad";
        b.innerHTML = `<i class="fa-solid ${icon}"></i><span>${label}</span>`;
        b.onclick = () => { playFx(id); localStorage.setItem("os-ach-sb", "1"); };
        g.appendChild(b);
      });
      wrap.appendChild(pad);
      return wrap;
    }

    if (app.type === "themes") {
      const THEMES = [
        { name: "Obsidian", bg: "#090a0e", a1: "#ffffff", a2: "#52525b" },
        { name: "Aqua", bg: "#061b24", a1: "#00e5ff", a2: "#0284c7" },
        { name: "Glacier", bg: "#0c192c", a1: "#bae6fd", a2: "#38bdf8" },
        { name: "Azure", bg: "#091326", a1: "#3b82f6", a2: "#60a5fa" },
        { name: "Indigo Veil", bg: "#13112b", a1: "#818cf8", a2: "#6366f1" },
        { name: "Violet", bg: "#190c2a", a1: "#a855f7", a2: "#c084fc" },
        { name: "Amethyst", bg: "#1c0e24", a1: "#e879f9", a2: "#a855f7" },
        { name: "Ember Dusk", bg: "#21100f", a1: "#fb923c", a2: "#ef4444" },
        { name: "Tangerine", bg: "#241406", a1: "#f97316", a2: "#fbbf24" },
        { name: "Marigold", bg: "#231a05", a1: "#facc15", a2: "#f59e0b" },
        { name: "Emerald", bg: "#062016", a1: "#10b981", a2: "#34d399" },
        { name: "Sakura", bg: "#240e19", a1: "#f472b6", a2: "#fbcfe8" },
      ];
      const pad = document.createElement("div"); pad.className = "os-v7-pad";
      pad.innerHTML = `<div style="font-size:18px;font-weight:800;">Theme Gallery</div><div style="font-size:13px;opacity:.65;">Tap any card to restyle Hydrogen OS immediately.</div><div class="os-theme-grid" id="th-g"></div>`;
      const g = pad.querySelector("#th-g");
      THEMES.forEach((t) => {
        const c = document.createElement("button"); c.type = "button"; c.className = "os-theme-card";
        c.style.background = t.bg;
        c.innerHTML = `<strong style="font-size:16px;color:#fff;">${t.name}</strong><div class="os-theme-swatches"><span style="background:${t.a1};"></span><span style="background:${t.a2};"></span><span style="background:rgba(255,255,255,0.2);"></span></div>`;
        c.onclick = () => {
          document.documentElement.style.setProperty("--os-accent", t.a1);
          document.documentElement.style.setProperty("--os-accent2", t.a2);
          localStorage.setItem("os-v9-theme", JSON.stringify(t));
          localStorage.setItem("os-ach-theme", "1");
          window.osNotify?.("Theme Applied", t.name, "fa-swatchbook");
        };
        g.appendChild(c);
      });
      wrap.appendChild(pad);
      return wrap;
    }

    if (app.type === "achievements") {
      const launches = Number(localStorage.getItem("os-launches") || 0);
      const streak = Number(localStorage.getItem("os-streak") || 1);
      const bits = Number(localStorage.getItem("os-bits") || 1500);
      const ACHS = [
        { t: "First Boot", d: "Launched Hydrogen OS", ok: true, i: "fa-rocket" },
        { t: "Power User", d: "Open 5+ app windows", ok: launches >= 5, i: "fa-bolt" },
        { t: "Style Master", d: "Try a theme in Theme Gallery", ok: localStorage.getItem("os-ach-theme") === "1", i: "fa-swatchbook" },
        { t: "DJ Mode", d: "Trigger a sound in Soundboard", ok: localStorage.getItem("os-ach-sb") === "1", i: "fa-volume-high" },
        { t: "Collector", d: "Reach 1,800+ Bits", ok: bits >= 1800, i: "fa-coins" },
        { t: "Streak Keeper", d: "Keep a 2+ day streak", ok: streak >= 2, i: "fa-fire" },
      ];
      const done = ACHS.filter((a) => a.ok).length;
      const pad = document.createElement("div"); pad.className = "os-v7-pad";
      pad.innerHTML = `<div class="os-bits-bal"><div><div style="font-size:12px;opacity:.65;">PROGRESS</div><strong>${done} / ${ACHS.length} unlocked</strong></div><i class="fa-solid fa-trophy" style="font-size:24px;color:#fbbf24;"></i></div>` +
        ACHS.map((a) => `<div class="os-ach-item ${a.ok ? "done" : ""}"><div class="os-ach-ico"><i class="fa-solid ${a.i}"></i></div><div><strong style="font-size:17px;display:block;">${a.t}</strong><small style="font-size:13px;opacity:.7;">${a.d}</small></div></div>`).join("");
      wrap.appendChild(pad);
      return wrap;
    }

        if (app.type === "bits") {
      const DECOS = [
        { id: "mono", name: "Obsidian Ring", price: 0, cls: "os-deco-mono" },
        { id: "aurora", name: "Aurora Pulse", price: 250, cls: "os-deco-aurora" },
        { id: "crown", name: "Gold Crown", price: 350, cls: "os-deco-crown" },
        { id: "butterfly", name: "Prism Butterfly", price: 450, cls: "os-deco-butterfly" },
        { id: "starlight", name: "Starlight Halo", price: 300, cls: "os-deco-starlight" },
        { id: "void", name: "Void Eclipse", price: 500, cls: "os-deco-void" },
        { id: "ice", name: "Glacier Ice", price: 320, cls: "os-deco-ice" },
        { id: "ember", name: "Ember Flare", price: 400, cls: "os-deco-ember" },
        { id: "sakura", name: "Sakura Mist", price: 380, cls: "os-deco-sakura" },
        { id: "cyber", name: "Cyber Grid", price: 420, cls: "os-deco-cyber" },
      ];
      const getBits = () => Number(localStorage.getItem("os-bits") || 1500);
      const setBits = (n) => localStorage.setItem("os-bits", String(Math.max(0, n)));
      const getOwned = () => { try { return JSON.parse(localStorage.getItem("os-owned-decos") || '["mono"]'); } catch { return ["mono"]; } };
      const saveOwned = (a) => localStorage.setItem("os-owned-decos", JSON.stringify(a));
      const pad = document.createElement("div"); pad.className = "os-v7-pad";
      pad.innerHTML = `
        <div class="os-bits-bal">
          <div><div style="font-size:12px;opacity:.65;">YOUR BITS</div><strong id="bt-bal">${getBits()} bits</strong></div>
          <button type="button" class="os-v7-btn pri" id="bt-daily">+150 Daily</button>
        </div>
        <div class="os-v7-tabs">
          <button type="button" class="os-v7-tab active" data-bt="shop">Decorations</button>
          <button type="button" class="os-v7-tab" data-bt="codes">Codes</button>
          <button type="button" class="os-v7-tab" data-bt="trade">Trade</button>
        </div>
        <div id="bt-shop" class="os-deco-grid"></div>
        <div id="bt-codes" class="os-v7-card" style="display:none;flex-direction:column;gap:8px;">
          <div style="font-size:14px;">Redeem a promo code for free bits:</div>
          <div class="os-v7-row">
            <input id="bt-code-in" class="os-v7-in" style="flex:1;" placeholder="Try HYDROGEN8, SMOOCH, or WINTER" />
            <button type="button" id="bt-code-go" class="os-v7-btn pri">Redeem</button>
          </div>
          <div id="bt-code-msg" style="font-size:13px;opacity:.8;"></div>
        </div>
        <div id="bt-trade" class="os-v7-card" style="display:none;flex-direction:column;gap:8px;">
          <div style="font-size:14px;">Send bits or propose a trade with a friend:</div>
          <input id="bt-tr-user" class="os-v7-in" placeholder="friend username (e.g. nova)" />
          <input id="bt-tr-amt" class="os-v7-in" type="number" min="10" value="100" />
          <button type="button" id="bt-tr-go" class="os-v7-btn pri">Send Trade Offer</button>
          <div id="bt-tr-msg" style="font-size:13px;opacity:.8;"></div>
        </div>`;
      const uInit = (localStorage.getItem("nh-display-name") || "H")[0].toUpperCase();
      const renderShop = () => {
        pad.querySelector("#bt-bal").textContent = `${getBits()} bits`;
        const owned = getOwned(), eq = localStorage.getItem("os-equipped-deco") || "mono";
        const root = pad.querySelector("#bt-shop"); root.innerHTML = "";
        DECOS.forEach((d) => {
          const isOwned = owned.includes(d.id), isEq = eq === d.id;
          const card = document.createElement("div"); card.className = "os-deco-card";
          card.innerHTML = `
            <div class="os-deco-wrap"><div class="os-deco-ring ${d.cls}"></div><div class="os-deco-core">${uInit}</div></div>
            <strong>${d.name}</strong>
            <small>${isOwned ? (isEq ? "equipped" : "owned") : `${d.price} bits`}</small>
            <button type="button" class="os-v7-btn ${isEq ? "" : "pri"}" style="width:100%;padding:5px 8px;">${isEq ? "equipped" : isOwned ? "equip" : "buy"}</button>`;
          card.querySelector("button").onclick = () => {
            if (isOwned) {
              localStorage.setItem("os-equipped-deco", d.id);
              localStorage.setItem("os-equipped-deco-cls", d.cls);
              window.osNotify?.("Bits Shop", `Equipped ${d.name}`, "fa-sparkles");
            } else if (getBits() >= d.price) {
              setBits(getBits() - d.price);
              const o = getOwned(); o.push(d.id); saveOwned(o);
              localStorage.setItem("os-equipped-deco", d.id);
              localStorage.setItem("os-equipped-deco-cls", d.cls);
              window.osNotify?.("Bits Shop", `Bought & equipped ${d.name}!`, "fa-coins");
            } else {
              window.osNotify?.("Bits Shop", "Not enough bits yet", "fa-coins");
            }
            renderShop();
          };
          root.appendChild(card);
        });
      };
      pad.querySelector("#bt-daily").onclick = () => {
        const key = new Date().toISOString().slice(0, 10);
        if (localStorage.getItem("os-bits-daily") === key) return window.osNotify?.("Bits Shop", "Already claimed today!", "fa-clock");
        localStorage.setItem("os-bits-daily", key); setBits(getBits() + 150); renderShop();
        window.osNotify?.("Daily Bonus", "+150 bits claimed!", "fa-coins");
      };
      pad.querySelectorAll("[data-bt]").forEach((b) => b.onclick = () => {
        pad.querySelectorAll("[data-bt]").forEach((x) => x.classList.toggle("active", x === b));
        pad.querySelector("#bt-shop").style.display = b.dataset.bt === "shop" ? "grid" : "none";
        pad.querySelector("#bt-codes").style.display = b.dataset.bt === "codes" ? "flex" : "none";
        pad.querySelector("#bt-trade").style.display = b.dataset.bt === "trade" ? "flex" : "none";
      });
      pad.querySelector("#bt-code-go").onclick = () => {
        const code = pad.querySelector("#bt-code-in").value.trim().toUpperCase();
        const rewards = { HYDROGEN8: 500, SMOOCH: 300, WINTER: 400 };
        let used = []; try { used = JSON.parse(localStorage.getItem("os-used-codes") || "[]"); } catch {}
        const msg = pad.querySelector("#bt-code-msg");
        if (!rewards[code]) msg.textContent = "Invalid code.";
        else if (used.includes(code)) msg.textContent = "Already redeemed!";
        else {
          used.push(code); localStorage.setItem("os-used-codes", JSON.stringify(used));
          setBits(getBits() + rewards[code]); msg.textContent = `Redeemed +${rewards[code]} bits!`; renderShop();
        }
      };
      pad.querySelector("#bt-tr-go").onclick = () => {
        const u = pad.querySelector("#bt-tr-user").value.trim() || "friend";
        const amt = Math.max(1, Number(pad.querySelector("#bt-tr-amt").value || 0));
        pad.querySelector("#bt-tr-msg").textContent = `Created trade offer: ${amt} bits to @${u}`;
        window.osNotify?.("Trade", `Offer sent to @${u}`, "fa-right-left");
      };
      renderShop();
      wrap.appendChild(pad);
      return wrap;
    }

    if (app.type === "chess") {
      const PUZZLES = [
        {
          title: "mate in 1 — white to move",
          hint: "Slide the queen right in front of the king.",
          board: { 0:"r",4:"k",7:"r", 15:"p",14:"p", 20:"Q", 60:"K", 52:"R" },
          from: 20, to: 12,
        },
        {
          title: "mate in 1 — back rank",
          hint: "Drop your rook to the top row.",
          board: { 6:"k", 13:"p",14:"p",15:"p", 56:"R", 62:"K" },
          from: 56, to: 0,
        },
        {
          title: "mate in 1 — queen corner",
          hint: "Move the queen to f7!",
          board: { 6:"k", 7:"r", 14:"p", 22:"Q", 28:"B", 62:"K" },
          from: 22, to: 13,
        },
      ];
      const GLYPH = { K:"♔",Q:"♕",R:"♖",B:"♗",N:"♘",P:"♙",k:"♚",q:"♛",r:"♜",b:"♝",n:"♞",p:"♟" };
      let pIdx = 0, sel = null, solved = false;
      const pad = document.createElement("div"); pad.className = "os-v7-pad";
      pad.innerHTML = `
        <div class="os-v7-row" style="justify-content:space-between;">
          <div><strong id="ch-title" style="font-size:17px;"></strong><div id="ch-sub" style="font-size:13px;opacity:.68;">Daily Puzzle • +60 bits</div></div>
          <button type="button" id="ch-next" class="os-v7-btn">Next</button>
        </div>
        <div id="ch-board" class="os-chess-board"></div>
        <div class="os-v7-row" style="justify-content:space-between;">
          <span id="ch-msg" style="font-size:14px;">Tap the winning piece to move.</span>
          <button type="button" id="ch-hint" class="os-v7-btn">Hint</button>
        </div>`;
      const render = () => {
        const pz = PUZZLES[pIdx];
        pad.querySelector("#ch-title").textContent = pz.title;
        const b = pad.querySelector("#ch-board"); b.innerHTML = "";
        for (let i = 0; i < 64; i++) {
          const r = Math.floor(i / 8), c = i % 8;
          const sq = document.createElement("button");
          sq.type = "button";
          sq.className = `os-sq ${(r + c) % 2 ? "dark" : "light"} ${sel === i ? "sel" : ""}`;
          const pc = pz.board[i];
          sq.textContent = pc ? GLYPH[pc] : "";
          sq.onclick = () => {
            if (solved) return;
            if (sel === null) {
              if (pc && pc === pc.toUpperCase()) { sel = i; render(); }
            } else if (sel === i) {
              sel = null; render();
            } else if (sel === pz.from && i === pz.to) {
              solved = true;
              const moved = pz.board[sel];
              const copy = { ...pz.board }; delete copy[sel]; copy[i] = moved;
              pz._solvedBoard = copy;
              const curBits = Number(localStorage.getItem("os-bits") || 1500);
              localStorage.setItem("os-bits", String(curBits + 60));
              pad.querySelector("#ch-msg").textContent = "✓ Checkmate! +60 bits earned";
              window.osNotify?.("Chess Puzzle", "Solved! +60 bits", "fa-chess-knight");
              sel = null;
              const nb = pad.querySelector("#ch-board"); nb.innerHTML = "";
              for (let k = 0; k < 64; k++) {
                const rr = Math.floor(k / 8), cc = k % 8;
                const s2 = document.createElement("button"); s2.type = "button";
                s2.className = `os-sq ${(rr + cc) % 2 ? "dark" : "light"} ${k === i ? "hint" : ""}`;
                s2.textContent = copy[k] ? GLYPH[copy[k]] : "";
                nb.appendChild(s2);
              }
            } else {
              pad.querySelector("#ch-msg").textContent = "Not quite — try again!";
              sel = null; render();
            }
          };
          b.appendChild(sq);
        }
      };
      pad.querySelector("#ch-hint").onclick = () => { pad.querySelector("#ch-msg").textContent = PUZZLES[pIdx].hint; };
      pad.querySelector("#ch-next").onclick = () => { pIdx = (pIdx + 1) % PUZZLES.length; sel = null; solved = false; pad.querySelector("#ch-msg").textContent = "Tap the winning piece to move."; render(); };
      render();
      wrap.appendChild(pad);
      return wrap;
    }

    if (app.type === "store") {
      const STORE_APPS = [
        { id: "beats", title: "Beat Pad", cat: "music", icon: "fa-drum", desc: "16-step synth sequencer" },
        { id: "code", title: "Code Studio", cat: "creative", icon: "fa-code", desc: "HTML/CSS/JS live editor" },
        { id: "chess", title: "Chess Puzzle", cat: "games", icon: "fa-chess-knight", desc: "Daily mate puzzles" },
        { id: "calendar", title: "Calendar", cat: "school", icon: "fa-calendar-days", desc: "Month planner & events" },
        { id: "kanban", title: "Kanban Board", cat: "school", icon: "fa-list-check", desc: "Task columns & priority" },
        { id: "draw", title: "Draw", cat: "creative", icon: "fa-paintbrush", desc: "Canvas sketching pad" },
        { id: "focus", title: "Focus Timer", cat: "school", icon: "fa-clock", desc: "Pomodoro study timer" },
        { id: "bits", title: "Bits Shop", cat: "games", icon: "fa-coins", desc: "Animated avatar rings" },
        { id: "clans", title: "Clans", cat: "games", icon: "fa-shield-halved", desc: "Team board & weekly stats" },
      ];
      let cat = "all";
      const pad = document.createElement("div"); pad.className = "os-v7-pad";
      pad.innerHTML = `
        <div class="os-v7-tabs" id="st-tabs">
          <button type="button" class="os-v7-tab active" data-sc="all">everything</button>
          <button type="button" class="os-v7-tab" data-sc="games">games</button>
          <button type="button" class="os-v7-tab" data-sc="school">school</button>
          <button type="button" class="os-v7-tab" data-sc="creative">creative</button>
          <button type="button" class="os-v7-tab" data-sc="music">music</button>
        </div>
        <div class="os-store-grid" id="st-grid"></div>
        <div class="os-v7-card">
          <div style="font-size:14px;font-weight:700;margin-bottom:6px;">+ Create Custom Web App</div>
          <div class="os-v7-row">
            <input id="st-cname" class="os-v7-in" placeholder="App name" style="width:140px;" />
            <input id="st-curl" class="os-v7-in" placeholder="https://example.com" style="flex:1;" />
            <button type="button" id="st-cadd" class="os-v7-btn pri">Add</button>
          </div>
        </div>`;
      const render = () => {
        const g = pad.querySelector("#st-grid"); g.innerHTML = "";
        let custom = []; try { custom = JSON.parse(localStorage.getItem("os-custom-apps") || "[]"); } catch {}
        const list = [...STORE_APPS, ...custom].filter((a) => cat === "all" || a.cat === cat);
        list.forEach((a) => {
          const c = document.createElement("div"); c.className = "os-store-card";
          c.innerHTML = `
            <div class="os-store-ico"><i class="fa-solid ${a.icon || "fa-cube"}"></i></div>
            <div style="flex:1;min-width:0;"><strong style="font-size:16px;display:block;">${a.title}</strong><small style="font-size:12px;opacity:.65;">${a.desc || a.url || "custom app"}</small></div>
            <button type="button" class="os-v7-btn pri" style="padding:5px 11px;">open</button>`;
          c.querySelector("button").onclick = () => {
            if (a.url) window.open(a.url, "_blank", "noopener");
            else window.openApp(a.id);
          };
          g.appendChild(c);
        });
      };
      pad.querySelectorAll("[data-sc]").forEach((b) => b.onclick = () => {
        cat = b.dataset.sc; pad.querySelectorAll("[data-sc]").forEach((x) => x.classList.toggle("active", x === b)); render();
      });
      pad.querySelector("#st-cadd").onclick = () => {
        const title = pad.querySelector("#st-cname").value.trim();
        const url = pad.querySelector("#st-curl").value.trim();
        if (!title || !url) return;
        let custom = []; try { custom = JSON.parse(localStorage.getItem("os-custom-apps") || "[]"); } catch {}
        custom.push({ id: "c-" + Date.now(), title, url, cat: "creative", icon: "fa-globe", desc: url });
        localStorage.setItem("os-custom-apps", JSON.stringify(custom));
        pad.querySelector("#st-cname").value = ""; pad.querySelector("#st-curl").value = "";
        render(); window.osNotify?.("App Store", `Added ${title}`, "fa-bag-shopping");
      };
      render();
      wrap.appendChild(pad);
      return wrap;
    }

    if (app.type === "clans") {
      const me = localStorage.getItem("nh-display-name") || "Guest";
      const tag = localStorage.getItem("os-clan-tag") || "H2";
      const clanName = localStorage.getItem("os-clan-name") || "hydrogen crew";
      const pad = document.createElement("div"); pad.className = "os-v7-pad";
      pad.innerHTML = `
        <div class="os-v7-card" style="display:flex;justify-content:space-between;align-items:center;">
          <div>
            <div style="display:flex;align-items:center;gap:8px;"><span class="os-clan-tag" id="cl-tag-show">${tag}</span><strong style="font-size:20px;" id="cl-name-show">${clanName}</strong></div>
            <div style="font-size:13px;opacity:.68;">led by @${me} • #1 of 5 clans</div>
          </div>
          <button type="button" class="os-v7-btn pri" id="cl-chat">clan chat</button>
        </div>
        <div class="os-sys-stats">
          <div class="os-sys-stat"><strong>#1</strong><small>rank</small></div>
          <div class="os-sys-stat"><strong>3,701</strong><small>points</small></div>
          <div class="os-sys-stat"><strong>135</strong><small>msgs/wk</small></div>
        </div>
        <div class="os-v7-card">
          <div style="font-size:12px;font-weight:700;opacity:.7;margin-bottom:4px;">MESSAGES THIS WEEK</div>
          <div class="os-clan-bars">
            ${[42,58,36,74,62,88,96].map((h) => `<div class="os-clan-bar" style="height:${h}%;"></div>`).join("")}
          </div>
        </div>
        <div class="os-v7-card" style="display:flex;flex-direction:column;gap:7px;">
          <div style="font-size:12px;font-weight:700;opacity:.7;">EDIT YOUR CLAN</div>
          <div class="os-v7-row">
            <input id="cl-tag-in" class="os-v7-in" maxlength="4" value="${tag}" style="width:76px;" placeholder="TAG" />
            <input id="cl-name-in" class="os-v7-in" value="${clanName}" style="flex:1;" placeholder="Clan name" />
            <button type="button" id="cl-save" class="os-v7-btn pri">Save</button>
          </div>
        </div>`;
      pad.querySelector("#cl-chat").onclick = () => window.openApp("chat");
      pad.querySelector("#cl-save").onclick = () => {
        const nt = pad.querySelector("#cl-tag-in").value.trim().toUpperCase() || "H2";
        const nn = pad.querySelector("#cl-name-in").value.trim() || "hydrogen crew";
        localStorage.setItem("os-clan-tag", nt);
        localStorage.setItem("os-clan-name", nn);
        pad.querySelector("#cl-tag-show").textContent = nt;
        pad.querySelector("#cl-name-show").textContent = nn;
        window.osNotify?.("Clans", `Updated [${nt}] ${nn}`, "fa-shield-halved");
      };
      wrap.appendChild(pad);
      return wrap;
    }

        if (app.type === "code") {
      const defHtml = `<div class="card"><h2>Hydrogen Code Studio</h2><p>Edit HTML, CSS, or JS and hit <b>Run</b>!</p><button onclick="alert('Nice!')">Click Me</button></div>`;
      const defCss = `body{margin:0;height:100vh;display:grid;place-items:center;background:#020617;color:#f8fafc;font-family:system-ui}.card{padding:24px;border-radius:16px;background:rgba(56,189,248,.1);border:1px solid rgba(56,189,248,.4);text-align:center}button{padding:8px 16px;border-radius:99px;border:none;background:#00e5ff;color:#020617;font-weight:700;cursor:pointer}`;
      const defJs = `console.log("Code Studio ready");`;
      let codeData = { html: defHtml, css: defCss, js: defJs };
      try { codeData = { ...codeData, ...JSON.parse(localStorage.getItem("os-code-proj") || "{}") }; } catch {}
      let curTab = "html";
      const pad = document.createElement("div");
      pad.className = "os-v7-pad";
      pad.innerHTML = `
        <div class="os-v7-row" style="justify-content:space-between;">
          <div class="os-v7-tabs" style="width:210px;">
            <button type="button" class="os-v7-tab active" data-ct="html">HTML</button>
            <button type="button" class="os-v7-tab" data-ct="css">CSS</button>
            <button type="button" class="os-v7-tab" data-ct="js">JS</button>
          </div>
          <div class="os-v7-row">
            <select class="os-v7-sel" id="cs-tpl" style="padding:5px 8px;font-size:11px;">
              <option value="">Templates…</option>
              <option value="neon">Neon Card</option>
              <option value="counter">Click Counter</option>
              <option value="blank">Blank</option>
            </select>
            <button type="button" class="os-v7-btn pri" id="cs-run"><i class="fa-solid fa-play"></i> Run</button>
            <button type="button" class="os-v7-btn" id="cs-dl"><i class="fa-solid fa-download"></i></button>
          </div>
        </div>
        <div class="os-code-split">
          <textarea id="cs-ed" class="os-code-ed" spellcheck="false"></textarea>
          <iframe id="cs-prev" class="os-code-prev" sandbox="allow-scripts allow-modals"></iframe>
        </div>`;
      const ed = pad.querySelector("#cs-ed");
      const prev = pad.querySelector("#cs-prev");
      const run = () => {
        codeData[curTab] = ed.value;
        localStorage.setItem("os-code-proj", JSON.stringify(codeData));
        prev.srcdoc = `<!doctype html><html><head><style>${codeData.css}</style></head><body>${codeData.html}<script>${codeData.js}<\/script></body></html>`;
      };
      ed.value = codeData[curTab];
      run();
      pad.querySelectorAll("[data-ct]").forEach((b) => {
        b.addEventListener("click", () => {
          codeData[curTab] = ed.value;
          curTab = b.dataset.ct;
          ed.value = codeData[curTab];
          pad.querySelectorAll("[data-ct]").forEach((x) => x.classList.toggle("active", x === b));
        });
      });
      pad.querySelector("#cs-run").addEventListener("click", () => { run(); window.osNotify?.("Code Studio", "Preview updated", "fa-code"); });
      pad.querySelector("#cs-tpl").addEventListener("change", (e) => {
        const t = e.target.value;
        if (t === "neon") codeData = { html: defHtml, css: defCss, js: defJs };
        else if (t === "counter") codeData = {
          html: `<div class="c"><h1 id="n">0</h1><button id="b">+1</button></div>`,
          css: `body{margin:0;height:100vh;display:grid;place-items:center;background:#09090b;color:#fff;font-family:system-ui}.c{text-align:center}button{padding:10px 26px;font-size:18px;border:none;border-radius:12px;background:#a855f7;color:#fff;cursor:pointer}`,
          js: `let c=0;document.getElementById("b").onclick=()=>document.getElementById("n").textContent=++c;`
        };
        else if (t === "blank") codeData = { html: "", css: "", js: "" };
        ed.value = codeData[curTab]; run(); e.target.value = "";
      });
      pad.querySelector("#cs-dl").addEventListener("click", () => {
        codeData[curTab] = ed.value;
        const blob = new Blob([`<!doctype html><html><head><meta charset="utf-8"><style>${codeData.css}</style></head><body>${codeData.html}<script>${codeData.js}<\/script></body></html>`], { type: "text/html" });
        const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "hydrogen-project.html"; a.click();
        window.osNotify?.("Code Studio", "Downloaded hydrogen-project.html", "fa-download");
      });
      wrap.appendChild(pad);
      return wrap;
    }

    if (app.type === "calendar") {
      let cur = new Date();
      let selKey = cur.toISOString().slice(0, 10);
      const loadEv = () => { try { return JSON.parse(localStorage.getItem("os-cal-events") || "{}"); } catch { return {}; } };
      const saveEv = (d) => localStorage.setItem("os-cal-events", JSON.stringify(d));
      const pad = document.createElement("div");
      pad.className = "os-v7-pad";
      pad.innerHTML = `
        <div class="os-v7-row" style="justify-content:space-between;">
          <button type="button" class="os-v7-btn" id="cal-prev">←</button>
          <strong id="cal-title" style="font-size:14px;"></strong>
          <button type="button" class="os-v7-btn" id="cal-next">→</button>
        </div>
        <div class="os-cal-grid" id="cal-grid"></div>
        <div class="os-v7-card" style="margin-top:4px;">
          <div style="font-size:12px;font-weight:700;margin-bottom:6px;" id="cal-sel-lbl"></div>
          <div class="os-v7-row" style="margin-bottom:8px;">
            <input type="text" id="cal-in" class="os-v7-in" style="flex:1;" placeholder="Add event..." />
            <button type="button" id="cal-add" class="os-v7-btn pri">Add</button>
          </div>
          <div id="cal-evs" style="display:flex;flex-direction:column;gap:5px;"></div>
        </div>`;
      const render = () => {
        const evs = loadEv();
        const y = cur.getFullYear(), m = cur.getMonth();
        const todayKey = new Date().toISOString().slice(0, 10);
        pad.querySelector("#cal-title").textContent = cur.toLocaleString("en-US", { month: "long", year: "numeric" });
        const grid = pad.querySelector("#cal-grid");
        grid.innerHTML = ["Su","Mo","Tu","We","Th","Fr","Sa"].map((d) => `<div class="os-cal-dow">${d}</div>`).join("");
        const first = new Date(y, m, 1).getDay();
        const days = new Date(y, m + 1, 0).getDate();
        for (let i = 0; i < first; i++) grid.innerHTML += `<div></div>`;
        for (let d = 1; d <= days; d++) {
          const key = `${y}-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
          const cls = ["os-cal-day", key === todayKey ? "today" : "", key === selKey ? "sel" : "", (evs[key] || []).length ? "has-ev" : ""].join(" ");
          const b = document.createElement("button");
          b.type = "button"; b.className = cls; b.textContent = d;
          b.addEventListener("click", () => { selKey = key; render(); });
          grid.appendChild(b);
        }
        pad.querySelector("#cal-sel-lbl").textContent = `Events on ${selKey}`;
        const list = pad.querySelector("#cal-evs");
        const arr = evs[selKey] || [];
        list.innerHTML = arr.length ? "" : `<div style="font-size:11px;opacity:.55;">No events scheduled.</div>`;
        arr.forEach((txt, idx) => {
          const row = document.createElement("div"); row.className = "os-cal-ev";
          row.innerHTML = `<span>${txt}</span><button type="button" class="os-v7-btn danger" style="padding:2px 7px;font-size:10px;">×</button>`;
          row.querySelector("button").addEventListener("click", () => {
            const all = loadEv(); all[selKey].splice(idx, 1); saveEv(all); render();
          });
          list.appendChild(row);
        });
      };
      pad.querySelector("#cal-prev").addEventListener("click", () => { cur.setMonth(cur.getMonth() - 1); render(); });
      pad.querySelector("#cal-next").addEventListener("click", () => { cur.setMonth(cur.getMonth() + 1); render(); });
      pad.querySelector("#cal-add").addEventListener("click", () => {
        const inp = pad.querySelector("#cal-in"); const v = inp.value.trim(); if (!v) return;
        const all = loadEv(); all[selKey] = all[selKey] || []; all[selKey].push(v); saveEv(all);
        inp.value = ""; render(); window.osNotify?.("Calendar", `Added "${v}"`, "fa-calendar-days");
      });
      render();
      wrap.appendChild(pad);
      return wrap;
    }

    if (app.type === "kanban") {
      const load = () => {
        try { return JSON.parse(localStorage.getItem("os-kanban") || "null") || [
          { id: 1, col: "todo", p: "high", t: "Explore Hydrogen OS v7.0" },
          { id: 2, col: "doing", p: "med", t: "Customize Control Center FX" },
          { id: 3, col: "done", p: "low", t: "Set custom domain" },
        ]; } catch { return []; }
      };
      const save = (items) => localStorage.setItem("os-kanban", JSON.stringify(items));
      const pad = document.createElement("div");
      pad.className = "os-v7-pad";
      pad.innerHTML = `
        <div class="os-v7-row">
          <input type="text" id="kb-in" class="os-v7-in" style="flex:1;" placeholder="New task…" />
          <select id="kb-p" class="os-v7-sel"><option value="med">Med</option><option value="high">High</option><option value="low">Low</option></select>
          <button type="button" id="kb-add" class="os-v7-btn pri">+ Add</button>
        </div>
        <div class="os-kb-cols" id="kb-cols"></div>`;
      const render = () => {
        const items = load();
        const cols = [{ k: "todo", t: "To Do" }, { k: "doing", t: "In Progress" }, { k: "done", t: "Done" }];
        const root = pad.querySelector("#kb-cols"); root.innerHTML = "";
        cols.forEach((c) => {
          const list = items.filter((x) => x.col === c.k);
          const colEl = document.createElement("div"); colEl.className = "os-kb-col";
          colEl.innerHTML = `<div class="os-kb-title"><span>${c.t}</span><span>${list.length}</span></div>`;
          list.forEach((it) => {
            const card = document.createElement("div"); card.className = "os-kb-card"; card.dataset.p = it.p;
            card.innerHTML = `<div>${it.t}</div><div class="os-kb-btns"></div>`;
            const btns = card.querySelector(".os-kb-btns");
            if (c.k !== "todo") {
              const bl = document.createElement("button"); bl.textContent = "←";
              bl.onclick = () => { const all = load(); const f = all.find((z) => z.id === it.id); f.col = c.k === "done" ? "doing" : "todo"; save(all); render(); };
              btns.appendChild(bl);
            }
            if (c.k !== "done") {
              const br = document.createElement("button"); br.textContent = "→";
              br.onclick = () => { const all = load(); const f = all.find((z) => z.id === it.id); f.col = c.k === "todo" ? "doing" : "done"; save(all); render(); };
              btns.appendChild(br);
            }
            const bd = document.createElement("button"); bd.textContent = "×";
            bd.onclick = () => { save(load().filter((z) => z.id !== it.id)); render(); };
            btns.appendChild(bd);
            colEl.appendChild(card);
          });
          root.appendChild(colEl);
        });
      };
      pad.querySelector("#kb-add").addEventListener("click", () => {
        const inp = pad.querySelector("#kb-in"); const v = inp.value.trim(); if (!v) return;
        const all = load(); all.unshift({ id: Date.now(), col: "todo", p: pad.querySelector("#kb-p").value, t: v }); save(all);
        inp.value = ""; render();
      });
      render();
      wrap.appendChild(pad);
      return wrap;
    }

    if (app.type === "beats") {
      const tracks = ["Kick", "Snare", "Hat", "Clap", "Bass"];
      let grid = tracks.map(() => Array(16).fill(0));
      grid[0] = [1,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0];
      grid[1] = [0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,0];
      grid[2] = [1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,1];
      let bpm = 116, step = 0, timer = null, ac = null;
      const playHit = (row) => {
        ac = ac || new (window.AudioContext || window.webkitAudioContext)();
        const t = ac.currentTime;
        const osc = ac.createOscillator(), g = ac.createGain();
        if (row === 0) {
          osc.frequency.setValueAtTime(150, t); osc.frequency.exponentialRampToValueAtTime(42, t + 0.14);
          g.gain.setValueAtTime(0.45, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.18);
          osc.connect(g).connect(ac.destination); osc.start(t); osc.stop(t + 0.2);
        } else if (row === 1 || row === 3) {
          osc.type = "triangle"; osc.frequency.setValueAtTime(row === 1 ? 220 : 340, t);
          g.gain.setValueAtTime(0.18, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.09);
          osc.connect(g).connect(ac.destination); osc.start(t); osc.stop(t + 0.1);
        } else if (row === 2) {
          osc.type = "square"; osc.frequency.setValueAtTime(1600, t);
          g.gain.setValueAtTime(0.05, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.04);
          osc.connect(g).connect(ac.destination); osc.start(t); osc.stop(t + 0.05);
        } else {
          osc.type = "sawtooth"; const notes = [65.4, 73.4, 82.4, 98.0];
          osc.frequency.setValueAtTime(notes[step % 4], t);
          g.gain.setValueAtTime(0.14, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
          osc.connect(g).connect(ac.destination); osc.start(t); osc.stop(t + 0.24);
        }
      };
      const pad = document.createElement("div"); pad.className = "os-v7-pad";
      pad.innerHTML = `
        <div class="os-v7-row" style="justify-content:space-between;">
          <div class="os-v7-row">
            <button type="button" id="bp-play" class="os-v7-btn pri"><i class="fa-solid fa-play"></i> Play</button>
            <button type="button" id="bp-clear" class="os-v7-btn">Clear</button>
            <button type="button" id="bp-rand" class="os-v7-btn">Randomize</button>
          </div>
          <label style="font-size:12px;">BPM <strong id="bp-bpm-v">${bpm}</strong>
            <input type="range" id="bp-bpm" min="70" max="170" value="${bpm}" style="width:90px;accent-color:var(--os-accent);" />
          </label>
        </div>
        <div class="os-beat-grid" id="bp-grid"></div>`;
      const gEl = pad.querySelector("#bp-grid");
      const drawGrid = () => {
        gEl.innerHTML = "";
        tracks.forEach((name, r) => {
          const row = document.createElement("div"); row.className = "os-beat-row";
          row.innerHTML = `<span class="os-beat-lbl">${name}</span>`;
          for (let c = 0; c < 16; c++) {
            const b = document.createElement("button");
            b.type = "button";
            b.className = `os-beat-step ${Math.floor(c / 4) % 2 ? "alt" : ""} ${grid[r][c] ? "on" : ""} ${timer && c === step ? "now" : ""}`;
            b.onclick = () => { grid[r][c] = grid[r][c] ? 0 : 1; b.classList.toggle("on", !!grid[r][c]); if (grid[r][c]) playHit(r); };
            row.appendChild(b);
          }
          gEl.appendChild(row);
        });
      };
      const tickBeat = () => {
        if (!document.body.contains(pad)) { clearInterval(timer); timer = null; return; }
        gEl.querySelectorAll(".os-beat-step.now").forEach((el) => el.classList.remove("now"));
        gEl.querySelectorAll(".os-beat-row").forEach((row, r) => {
          const cell = row.children[step + 1];
          if (cell) cell.classList.add("now");
          if (grid[r][step]) playHit(r);
        });
        step = (step + 1) % 16;
      };
      const restart = () => { if (timer) { clearInterval(timer); timer = setInterval(tickBeat, (60000 / bpm) / 4); } };
      pad.querySelector("#bp-play").addEventListener("click", (e) => {
        if (timer) { clearInterval(timer); timer = null; e.currentTarget.innerHTML = `<i class="fa-solid fa-play"></i> Play`; gEl.querySelectorAll(".now").forEach((x) => x.classList.remove("now")); }
        else { step = 0; timer = setInterval(tickBeat, (60000 / bpm) / 4); e.currentTarget.innerHTML = `<i class="fa-solid fa-stop"></i> Stop`; }
      });
      pad.querySelector("#bp-clear").addEventListener("click", () => { grid = tracks.map(() => Array(16).fill(0)); drawGrid(); });
      pad.querySelector("#bp-rand").addEventListener("click", () => {
        grid = tracks.map((_, r) => Array.from({ length: 16 }, () => (Math.random() < (r === 2 ? 0.45 : 0.22) ? 1 : 0)));
        drawGrid();
      });
      pad.querySelector("#bp-bpm").addEventListener("input", (e) => { bpm = Number(e.target.value); pad.querySelector("#bp-bpm-v").textContent = bpm; restart(); });
      drawGrid();
      wrap.appendChild(pad);
      return wrap;
    }

    if (app.type === "clock") {
      const pad = document.createElement("div"); pad.className = "os-v7-pad";
      pad.innerHTML = `
        <div class="os-analog">
          <div class="os-hand h" id="ck-h"></div>
          <div class="os-hand m" id="ck-m"></div>
          <div class="os-hand s" id="ck-s"></div>
          <div class="os-analog-dot"></div>
        </div>
        <div id="ck-dig" style="text-align:center;font-size:22px;font-weight:800;">--:--:--</div>
        <div class="os-wc-grid" id="ck-wc"></div>
        <div class="os-v7-card">
          <div class="os-v7-row" style="justify-content:space-between;">
            <strong id="sw-disp" style="font-size:18px;font-variant-numeric:tabular-nums;">00:00.00</strong>
            <div class="os-v7-row">
              <button type="button" class="os-v7-btn pri" id="sw-go">Start</button>
              <button type="button" class="os-v7-btn" id="sw-lap">Lap</button>
              <button type="button" class="os-v7-btn" id="sw-rst">Reset</button>
            </div>
          </div>
          <div id="sw-laps" style="max-height:70px;overflow-y:auto;font-size:11px;color:#cbd5e1;margin-top:6px;"></div>
        </div>`;
      const zones = [
        ["Los Angeles", "America/Los_Angeles"],
        ["New York", "America/New_York"],
        ["London", "Europe/London"],
        ["Tokyo", "Asia/Tokyo"],
      ];
      let swRun = false, swMs = 0, swLast = 0, laps = [];
      const iv = setInterval(() => {
        if (!document.body.contains(pad)) return clearInterval(iv);
        const d = new Date();
        const s = d.getSeconds(), m = d.getMinutes(), h = d.getHours() % 12;
        pad.querySelector("#ck-s").style.transform = `rotate(${s * 6}deg)`;
        pad.querySelector("#ck-m").style.transform = `rotate(${m * 6 + s * 0.1}deg)`;
        pad.querySelector("#ck-h").style.transform = `rotate(${h * 30 + m * 0.5}deg)`;
        pad.querySelector("#ck-dig").textContent = d.toLocaleTimeString();
        pad.querySelector("#ck-wc").innerHTML = zones.map(([lbl, tz]) =>
          `<div class="os-wc-item"><span>${lbl}</span><strong>${d.toLocaleTimeString("en-US", { timeZone: tz, hour: "2-digit", minute: "2-digit" })}</strong></div>`
        ).join("");
        if (swRun) {
          swMs += performance.now() - swLast; swLast = performance.now();
          const mins = String(Math.floor(swMs / 60000)).padStart(2, "0");
          const secs = String(Math.floor((swMs % 60000) / 1000)).padStart(2, "0");
          const cs = String(Math.floor((swMs % 1000) / 10)).padStart(2, "0");
          pad.querySelector("#sw-disp").textContent = `${mins}:${secs}.${cs}`;
        }
      }, 60);
      pad.querySelector("#sw-go").onclick = (e) => {
        swRun = !swRun; if (swRun) swLast = performance.now();
        e.currentTarget.textContent = swRun ? "Pause" : "Start";
      };
      pad.querySelector("#sw-lap").onclick = () => {
        if (!swMs) return;
        laps.unshift(`#${laps.length + 1} — ${pad.querySelector("#sw-disp").textContent}`);
        pad.querySelector("#sw-laps").innerHTML = laps.map((l) => `<div>${l}</div>`).join("");
      };
      pad.querySelector("#sw-rst").onclick = () => {
        swRun = false; swMs = 0; laps = [];
        pad.querySelector("#sw-disp").textContent = "00:00.00";
        pad.querySelector("#sw-go").textContent = "Start";
        pad.querySelector("#sw-laps").innerHTML = "";
      };
      wrap.appendChild(pad);
      return wrap;
    }

    if (app.type === "convert") {
      const units = {
        Length: { m: 1, km: 1000, cm: 0.01, mm: 0.001, mi: 1609.344, yd: 0.9144, ft: 0.3048, in: 0.0254 },
        Weight: { kg: 1, g: 0.001, lb: 0.453592, oz: 0.0283495, ton: 907.185 },
        Data: { B: 1, KB: 1024, MB: 1048576, GB: 1073741824, TB: 1099511627776 },
        Speed: { "m/s": 1, "km/h": 0.277778, mph: 0.44704, knot: 0.514444 },
        Temp: { C: "C", F: "F", K: "K" },
      };
      const pad = document.createElement("div"); pad.className = "os-v7-pad";
      pad.innerHTML = `
        <div class="os-v7-tabs" id="cv-tabs">${Object.keys(units).map((k, i) => `<button type="button" class="os-v7-tab ${i === 0 ? "active" : ""}" data-cat="${k}">${k}</button>`).join("")}</div>
        <div class="os-v7-card" style="display:flex;flex-direction:column;gap:10px;">
          <div class="os-v7-row"><input id="cv-v" class="os-v7-in" type="number" value="1" style="flex:1;" /><select id="cv-f" class="os-v7-sel"></select></div>
          <div style="text-align:center;color:var(--os-accent);font-size:14px;"><i class="fa-solid fa-arrow-down"></i></div>
          <div class="os-v7-row"><input id="cv-out" class="os-v7-in" type="text" readonly style="flex:1;font-weight:700;color:var(--os-accent);" /><select id="cv-t" class="os-v7-sel"></select></div>
        </div>
        <button type="button" id="cv-copy" class="os-v7-btn pri"><i class="fa-solid fa-copy"></i> Copy Result</button>`;
      let cat = "Length";
      const fill = () => {
        const keys = Object.keys(units[cat]);
        const opts = keys.map((k) => `<option value="${k}">${k}</option>`).join("");
        pad.querySelector("#cv-f").innerHTML = opts;
        pad.querySelector("#cv-t").innerHTML = opts;
        pad.querySelector("#cv-t").selectedIndex = Math.min(1, keys.length - 1);
        calc();
      };
      const calc = () => {
        const v = Number(pad.querySelector("#cv-v").value || 0);
        const f = pad.querySelector("#cv-f").value, t = pad.querySelector("#cv-t").value;
        let res = 0;
        if (cat === "Temp") {
          const c = f === "C" ? v : f === "F" ? (v - 32) * 5 / 9 : v - 273.15;
          res = t === "C" ? c : t === "F" ? c * 9 / 5 + 32 : c + 273.15;
        } else {
          res = (v * units[cat][f]) / units[cat][t];
        }
        pad.querySelector("#cv-out").value = Number.isFinite(res) ? String(Number(res.toFixed(6))) : "0";
      };
      pad.querySelectorAll("[data-cat]").forEach((b) => b.onclick = () => {
        cat = b.dataset.cat; pad.querySelectorAll("[data-cat]").forEach((x) => x.classList.toggle("active", x === b)); fill();
      });
      ["#cv-v", "#cv-f", "#cv-t"].forEach((s) => pad.querySelector(s).addEventListener("input", calc));
      pad.querySelector("#cv-copy").onclick = () => {
        navigator.clipboard?.writeText(pad.querySelector("#cv-out").value);
        window.osNotify?.("Converter", `Copied ${pad.querySelector("#cv-out").value}`, "fa-copy");
      };
      fill();
      wrap.appendChild(pad);
      return wrap;
    }

    if (app.type === "sysmon") {
      const pad = document.createElement("div"); pad.className = "os-v7-pad";
      pad.innerHTML = `
        <canvas id="sm-cvs" class="os-sys-graph" width="390" height="90"></canvas>
        <div class="os-sys-stats">
          <div class="os-sys-stat"><strong id="sm-fps">--</strong><small>Live FPS</small></div>
          <div class="os-sys-stat"><strong id="sm-wins">0</strong><small>Open Apps</small></div>
          <div class="os-sys-stat"><strong id="sm-stor">0 KB</strong><small>Storage Used</small></div>
        </div>
        <div class="os-v7-card">
          <div style="font-size:11px;font-weight:700;margin-bottom:6px;opacity:.7;">RUNNING PROCESSES</div>
          <div id="sm-procs" style="display:flex;flex-direction:column;gap:5px;"></div>
        </div>`;
      const cvs = pad.querySelector("#sm-cvs"), ctx = cvs.getContext("2d");
      const hist = Array(40).fill(60);
      let frames = 0, lastT = performance.now();
      const raf = () => {
        if (!document.body.contains(pad)) return;
        frames++;
        const now = performance.now();
        if (now - lastT >= 500) {
          const fps = Math.round((frames * 1000) / (now - lastT));
          frames = 0; lastT = now;
          hist.push(Math.min(120, fps)); hist.shift();
          pad.querySelector("#sm-fps").textContent = fps;
          ctx.clearRect(0, 0, cvs.width, cvs.height);
          ctx.beginPath();
          hist.forEach((v, i) => {
            const x = (i / (hist.length - 1)) * cvs.width;
            const y = cvs.height - (v / 120) * (cvs.height - 12) - 4;
            i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
          });
          ctx.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue("--os-accent").trim() || "#00e5ff";
          ctx.lineWidth = 2.2; ctx.stroke();
          let bytes = 0;
          for (let i = 0; i < localStorage.length; i++) bytes += (localStorage.getItem(localStorage.key(i)) || "").length * 2;
          pad.querySelector("#sm-stor").textContent = `${(bytes / 1024).toFixed(1)} KB`;
          pad.querySelector("#sm-wins").textContent = openWins.size;
          const procs = pad.querySelector("#sm-procs"); procs.innerHTML = "";
          openWins.forEach((wEl, wid) => {
            const a = APPS.find((z) => z.id === wid);
            const row = document.createElement("div"); row.className = "os-sys-proc";
            row.innerHTML = `<span><i class="fa-solid ${a?.icon || "fa-window-maximize"}"></i> ${a?.title || wid}</span>
              <div style="display:flex;gap:4px;"><button type="button" class="os-v7-btn" style="padding:2px 7px;font-size:10px;">Focus</button>
              <button type="button" class="os-v7-btn danger" style="padding:2px 7px;font-size:10px;">Kill</button></div>`;
            const [bf, bk] = row.querySelectorAll("button");
            bf.onclick = () => { wEl.classList.remove("minimized"); focusWin(wEl, a?.title || wid); };
            bk.onclick = () => { wEl.remove(); openWins.delete(wid); syncDockDots(); };
            procs.appendChild(row);
          });
        }
        requestAnimationFrame(raf);
      };
      requestAnimationFrame(raf);
      wrap.appendChild(pad);
      return wrap;
    }

    if (app.type === "tools") {
      const pad = document.createElement("div"); pad.className = "os-v7-pad";
      pad.innerHTML = `
        <div class="os-v7-tabs">
          <button type="button" class="os-v7-tab active" data-tt="pw">Password</button>
          <button type="button" class="os-v7-tab" data-tt="txt">Text Tools</button>
        </div>
        <div id="tt-pw" class="os-v7-card" style="display:flex;flex-direction:column;gap:9px;">
          <input id="pw-out" class="os-v7-in" readonly style="font-family:ui-monospace,monospace;font-size:13px;" />
          <label style="font-size:12px;">Length: <strong id="pw-len-v">18</strong>
            <input type="range" id="pw-len" min="8" max="40" value="18" style="width:100%;accent-color:var(--os-accent);" />
          </label>
          <div class="os-v7-row">
            <label style="font-size:12px;"><input type="checkbox" id="pw-sym" checked /> Symbols</label>
            <label style="font-size:12px;"><input type="checkbox" id="pw-num" checked /> Numbers</label>
          </div>
          <div class="os-v7-row">
            <button type="button" id="pw-gen" class="os-v7-btn pri" style="flex:1;">Generate</button>
            <button type="button" id="pw-copy" class="os-v7-btn">Copy</button>
          </div>
        </div>
        <div id="tt-txt" class="os-v7-card" style="display:none;flex-direction:column;gap:8px;">
          <textarea id="tx-in" class="os-v7-ta" style="height:120px;" placeholder="Paste text or JSON…"></textarea>
          <div id="tx-stats" style="font-size:11px;opacity:.7;">0 chars • 0 words</div>
          <div class="os-v7-row">
            <button type="button" class="os-v7-btn" data-tx="up">UPPER</button>
            <button type="button" class="os-v7-btn" data-tx="lo">lower</button>
            <button type="button" class="os-v7-btn" data-tx="b64e">Base64+</button>
            <button type="button" class="os-v7-btn" data-tx="b64d">Base64-</button>
            <button type="button" class="os-v7-btn" data-tx="json">JSON</button>
          </div>
        </div>`;
      const genPw = () => {
        const len = Number(pad.querySelector("#pw-len").value);
        let pool = "abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ";
        if (pad.querySelector("#pw-num").checked) pool += "23456789";
        if (pad.querySelector("#pw-sym").checked) pool += "!@#$%^&*-_=+?";
        let out = "";
        for (let i = 0; i < len; i++) out += pool[(Math.random() * pool.length) | 0];
        pad.querySelector("#pw-out").value = out;
        pad.querySelector("#pw-len-v").textContent = len;
      };
      genPw();
      pad.querySelector("#pw-len").oninput = genPw;
      pad.querySelector("#pw-gen").onclick = genPw;
      pad.querySelector("#pw-copy").onclick = () => {
        navigator.clipboard?.writeText(pad.querySelector("#pw-out").value);
        window.osNotify?.("Dev Toolkit", "Password copied to clipboard", "fa-key");
      };
      pad.querySelectorAll("[data-tt]").forEach((b) => b.onclick = () => {
        pad.querySelectorAll("[data-tt]").forEach((x) => x.classList.toggle("active", x === b));
        pad.querySelector("#tt-pw").style.display = b.dataset.tt === "pw" ? "flex" : "none";
        pad.querySelector("#tt-txt").style.display = b.dataset.tt === "txt" ? "flex" : "none";
      });
      const tx = pad.querySelector("#tx-in");
      tx.oninput = () => {
        const s = tx.value;
        pad.querySelector("#tx-stats").textContent = `${s.length} chars • ${s.trim() ? s.trim().split(/\s+/).length : 0} words`;
      };
      pad.querySelectorAll("[data-tx]").forEach((b) => b.onclick = () => {
        const a = b.dataset.tx;
        try {
          if (a === "up") tx.value = tx.value.toUpperCase();
          else if (a === "lo") tx.value = tx.value.toLowerCase();
          else if (a === "b64e") tx.value = btoa(unescape(encodeURIComponent(tx.value)));
          else if (a === "b64d") tx.value = decodeURIComponent(escape(atob(tx.value.trim())));
          else if (a === "json") tx.value = JSON.stringify(JSON.parse(tx.value), null, 2);
          tx.oninput();
        } catch { window.osNotify?.("Dev Toolkit", "Invalid input format", "fa-triangle-exclamation"); }
      });
      wrap.appendChild(pad);
      return wrap;
    }

        return wrap;
  }

  function makeDraggable(win, handle, appTitle) {
    let dragging = false, sx = 0, sy = 0, ox = 0, oy = 0;
    let snapZone = null;
    const snapPrev = document.getElementById("os-snap-preview");
    const onMove = (e) => {
      if (!dragging) return;
      const p = e.touches ? e.touches[0] : e;
      win.style.left = Math.max(0, Math.min(window.innerWidth - 120, ox + (p.clientX - sx))) + "px";
      win.style.top = Math.max(36, Math.min(window.innerHeight - 90, oy + (p.clientY - sy))) + "px";
      if (snapPrev) {
        if (p.clientX < 20) {
          snapZone = "left";
          snapPrev.style.cssText = "left:6px;top:40px;width:calc(50vw - 10px);height:calc(100vh - 120px);";
          snapPrev.classList.remove("hidden");
        } else if (p.clientX > window.innerWidth - 20) {
          snapZone = "right";
          snapPrev.style.cssText = "left:calc(50vw + 4px);top:40px;width:calc(50vw - 10px);height:calc(100vh - 120px);";
          snapPrev.classList.remove("hidden");
        } else if (p.clientY < 42) {
          snapZone = "max";
          snapPrev.style.cssText = "left:4px;top:40px;width:calc(100vw - 8px);height:calc(100vh - 120px);";
          snapPrev.classList.remove("hidden");
        } else {
          snapZone = null;
          snapPrev.classList.add("hidden");
        }
      }
    };
    const onUp = () => {
      dragging = false;
      if (snapPrev) snapPrev.classList.add("hidden");
      if (snapZone === "left") {
        win.classList.remove("maximized");
        win.style.left = "6px"; win.style.top = "40px";
        win.style.width = (Math.floor(window.innerWidth / 2) - 10) + "px";
        win.style.height = (window.innerHeight - 120) + "px";
      } else if (snapZone === "right") {
        win.classList.remove("maximized");
        win.style.left = (Math.floor(window.innerWidth / 2) + 4) + "px"; win.style.top = "40px";
        win.style.width = (Math.floor(window.innerWidth / 2) - 10) + "px";
        win.style.height = (window.innerHeight - 120) + "px";
      } else if (snapZone === "max") {
        win.classList.add("maximized");
      }
      snapZone = null;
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
    localStorage.setItem("os-launches", String(Number(localStorage.getItem("os-launches") || 0) + 1));
    window.osPlaySfx?.("open");
    syncDockDots();
    focusWin(win, app.title);

    win.addEventListener("mousedown", () => focusWin(win, app.title));
    head.querySelector(".os-dot-close").addEventListener("click", () => {
      win.classList.add("closing");
      setTimeout(() => {
        win.remove();
        openWins.delete(id);
        syncDockDots();
        if (activeTitle) activeTitle.textContent = "Hydrogen OS";
      }, 150);
    });
    head.querySelector(".os-dot-min").addEventListener("click", () => {
      win.classList.add("minimized");
      if (activeTitle) activeTitle.textContent = "Hydrogen OS";
    });
    head.querySelector(".os-dot-max").addEventListener("click", () => {
      win.classList.toggle("maximized");
    });

    head.addEventListener("dblclick", (e) => { if (!e.target.closest(".os-dot")) win.classList.toggle("maximized"); });
    makeDraggable(win, head, app.title);
    makeResizable(win, resizer);
  };

  // ---- Render Desktop Icons & Dock ----
  const deskIcons = document.getElementById("os-desktop-icons");
  if (deskIcons) {
    ["browser", "movies", "games", "apps", "chat", "ai", "music", "notes", "settings"].forEach((id) => {
      const a = APPS.find((x) => x.id === id);
      if (!a) return;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "os-desk-icon";
      btn.innerHTML = `<i class="fa-solid ${a.icon}"></i><span>${a.title.replace("Hydrogen ", "").replace(" & Quests", "").replace("OS ", "")}</span>`;
      btn.addEventListener("click", () => window.openApp(a.id));
      deskIcons.appendChild(btn);
    });
  }

  const dock = document.getElementById("os-dock");
  if (dock) {
    APPS.forEach((a, i) => {
      if (i === 6) {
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

  // Desktop search bar removed — launch apps directly from icons or dock.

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
    if (e.key === "Escape") { spot?.classList.add("hidden"); ctx?.classList.add("hidden"); closeTutorial(false); }
  });

  // ---- Fullscreen ----
  document.getElementById("os-tb-fs")?.addEventListener("click", () => {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(() => {});
    else document.exitFullscreen?.().catch(() => {});
  });

  // ---- Desktop Context Menu ----
  const ctx = document.getElementById("os-ctx");
  document.addEventListener("contextmenu", (e) => {
    if (e.target.closest(".os-win") || e.target.closest(".os-dock")) return;
    e.preventDefault();
    ctx.style.left = Math.min(window.innerWidth - 200, e.clientX) + "px";
    ctx.style.top = Math.min(window.innerHeight - 220, e.clientY) + "px";
    ctx.classList.remove("hidden");
  });
  document.addEventListener("click", () => ctx?.classList.add("hidden"));
  ctx?.querySelectorAll("[data-ctx]").forEach((b) => {
    b.addEventListener("click", () => {
      const a = b.dataset.ctx;
      if (a === "term") window.openApp("terminal");
      else if (a === "settings") window.openApp("settings");
      else if (a === "movies") window.openApp("movies");
      else if (a === "tut") openTutorial();
      else if (a === "wall") applyRandomOgWall();
      else if (a === "desktop") openWins.forEach((w) => w.classList.add("minimized"));
      else if (a === "closeall") {
        openWins.forEach((w) => w.remove());
        openWins.clear();
        syncDockDots();
        if (activeTitle) activeTitle.textContent = "Hydrogen OS";
      } else if (a === "tile") {
        const list = Array.from(openWins.values()).filter((w) => !w.classList.contains("minimized"));
        if (!list.length) return;
        const cols = Math.ceil(Math.sqrt(list.length));
        const rows = Math.ceil(list.length / cols);
        const cellW = Math.floor((window.innerWidth - 20) / cols);
        const cellH = Math.floor((window.innerHeight - 124) / rows);
        list.forEach((w, i) => {
          const r = Math.floor(i / cols), c = i % cols;
          w.classList.remove("maximized");
          w.style.left = (10 + c * cellW) + "px";
          w.style.top = (42 + r * cellH) + "px";
          w.style.width = (cellW - 8) + "px";
          w.style.height = (cellH - 8) + "px";
        });
      }
    });
  });

  // ---- Custom Modern Cursor & Click Ripple ----
  const isFinePointer = window.matchMedia && window.matchMedia("(pointer: fine)").matches;
  const curDot = document.getElementById("os-cur-dot");
  const curRing = document.getElementById("os-cur-ring");
  if (localStorage.getItem("os-cursor") !== "0" && isFinePointer) {
    document.documentElement.classList.add("os-custom-cursor");
  }
  if (isFinePointer && curDot && curRing) {
    let mx = -100, my = -100, rx = -100, ry = -100;
    const isInteractive = (el) => el?.closest?.("button, a, input, textarea, select, .os-dock-btn, .os-desk-icon, .os-wall-card, .os-dot, .os-greet, .os-tut-dot");
    document.addEventListener("mousemove", (e) => {
      mx = e.clientX; my = e.clientY;
      curDot.style.left = mx + "px"; curDot.style.top = my + "px";
      curDot.classList.add("vis"); curRing.classList.add("vis");
      curRing.classList.toggle("hover", Boolean(isInteractive(e.target)));
    });
    document.addEventListener("mouseleave", () => {
      curDot.classList.remove("vis"); curRing.classList.remove("vis");
    });
    document.addEventListener("mousedown", () => curRing.classList.add("down"));
    document.addEventListener("mouseup", () => curRing.classList.remove("down"));
    const lerp = () => {
      rx += (mx - rx) * 0.22;
      ry += (my - ry) * 0.22;
      curRing.style.left = rx.toFixed(1) + "px";
      curRing.style.top = ry.toFixed(1) + "px";
      requestAnimationFrame(lerp);
    };
    requestAnimationFrame(lerp);
  }

  // Expanding click ripple on desktop clicks
  document.addEventListener("pointerdown", (e) => {
    if (e.target.closest("input, textarea, iframe")) return;
    const rip = document.createElement("div");
    rip.className = "os-ripple";
    rip.style.left = e.clientX + "px";
    rip.style.top = e.clientY + "px";
    document.body.appendChild(rip);
    setTimeout(() => rip.remove(), 580);
  });


  // ---- Client-Side EduCalc Lock Screen (for Cloudflare Workers static hosting) ----
  (() => {
    const lockEl = document.getElementById("os-calc-lock");
    if (!lockEl) return;
    const isOnWorkers = /\.workers\.dev$/i.test(location.hostname) || !window.hydrogenApiUrl || Boolean(window.HYDROGEN_BACKEND);
    const shouldLock = () => isOnWorkers && localStorage.getItem("os-calc-unlocked") !== "1";

    const showLock = () => {
      lockEl.classList.remove("hidden");
      document.documentElement.classList.remove("os-custom-cursor");
    };
    const unlockCalc = () => {
      localStorage.setItem("os-calc-unlocked", "1");
      lockEl.classList.add("hidden");
      if (localStorage.getItem("os-cursor") !== "0" && window.matchMedia?.("(pointer: fine)").matches) {
        document.documentElement.classList.add("os-custom-cursor");
      }
    };

    if (shouldLock()) {
      showLock();
    }

    document.getElementById("os-tb-lock")?.addEventListener("click", () => {
      localStorage.removeItem("os-calc-unlocked");
      showLock();
    });

    const exprEl = document.getElementById("ec-expr");
    const valEl = document.getElementById("ec-val");
    let expr = "";
    let plusClicks = 0;

    const render = (out) => {
      if (exprEl) exprEl.textContent = expr;
      if (valEl) valEl.textContent = out !== undefined ? String(out) : (expr || "0");
    };

    lockEl.querySelectorAll(".ec-grid button").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (btn.id === "ec-btn-plus") {
          plusClicks++;
          if (plusClicks >= 3) {
            plusClicks = 0;
            expr = "";
            render("0");
            unlockCalc();
            return;
          }
        } else {
          plusClicks = 0;
        }
        const act = btn.dataset.act;
        const v = btn.dataset.val;
        if (act === "clear") { expr = ""; render("0"); }
        else if (act === "back") { expr = expr.slice(0, -1); render(); }
        else if (act === "eq") {
          if (!expr) return;
          try {
            const safe = expr.replace(/[^0-9+\-*/.%() ]/g, "");
            const result = Function(`"use strict"; return (${safe})`)();
            render(Number.isFinite(result) ? result : "Error");
            expr = Number.isFinite(result) ? String(result) : "";
          } catch {
            render("Error");
            expr = "";
          }
        } else if (v) {
          expr += v;
          render();
        }
      });
    });
  })();


  // ==================== HYDROGEN OS v7.0 SYSTEMS ====================
  // 1. Live Toast Notifications + Notification Center
  const notifHistory = [];
  const toastRoot = document.getElementById("os-toasts");
  const notifPanel = document.getElementById("os-notif-panel");
  const notifList = document.getElementById("os-notif-list");
  const notifDot = document.getElementById("os-notif-dot");
  window.osNotify = function (title, body = "", icon = "fa-sparkles") {
    const time = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    notifHistory.unshift({ title, body, icon, time });
    if (notifHistory.length > 25) notifHistory.pop();
    if (notifDot) notifDot.classList.remove("hidden");
    if (notifList) {
      notifList.innerHTML = notifHistory.map((n) => `
        <div class="os-notif-item">
          <i class="fa-solid ${n.icon}"></i>
          <div><strong>${n.title}</strong><span>${n.body}</span><small>${n.time}</small></div>
        </div>`).join("");
    }
    if (!toastRoot) return;
    const t = document.createElement("div");
    t.className = "os-toast";
    t.innerHTML = `<i class="fa-solid ${icon}"></i><div><strong>${title}</strong>${body ? `<span>${body}</span>` : ""}</div>`;
    toastRoot.appendChild(t);
    setTimeout(() => { t.classList.add("out"); setTimeout(() => t.remove(), 240); }, 2800);
  };
  document.getElementById("os-tb-notif")?.addEventListener("click", (e) => {
    e.stopPropagation();
    document.getElementById("os-cc")?.classList.add("hidden");
    notifPanel?.classList.toggle("hidden");
    notifDot?.classList.add("hidden");
  });
  document.getElementById("os-notif-clear")?.addEventListener("click", () => {
    notifHistory.length = 0;
    if (notifList) notifList.innerHTML = `<div class="os-notif-empty">No notifications yet.</div>`;
  });

  // 2. Virtual Desktops (Spaces 1 / 2 / 3)
  let currentWs = 1;
  const setWorkspace = (num) => {
    currentWs = num;
    document.querySelectorAll(".os-ws-btn").forEach((b) => b.classList.toggle("active", Number(b.dataset.ws) === num));
    const lbl = document.getElementById("os-cc-ws-label");
    if (lbl) lbl.textContent = `Space ${num}`;
    openWins.forEach((win) => {
      const wWs = Number(win.dataset.ws || 1);
      win.classList.toggle("ws-hidden", wWs !== num);
    });
    window.osNotify?.(`Space ${num}`, "Switched virtual desktop", "fa-layer-group");
  };
  document.querySelectorAll(".os-ws-btn").forEach((b) => b.addEventListener("click", () => setWorkspace(Number(b.dataset.ws))));
  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && ["1", "2", "3"].includes(e.key)) {
      e.preventDefault();
      setWorkspace(Number(e.key));
    }
  });
  // Tag newly opened windows with active workspace & bounce dock icon
  const _origOpenApp = window.openApp;
  window.openApp = function (id, q) {
    _origOpenApp(id, q);
    const w = openWins.get(id);
    if (w) {
      if (!w.dataset.ws) w.dataset.ws = String(currentWs);
      w.classList.remove("ws-hidden");
      if (Number(w.dataset.ws) !== currentWs) setWorkspace(Number(w.dataset.ws));
    }
    const dBtn = document.querySelector(`.os-dock-btn[data-app="${id}"]`);
    if (dBtn) { dBtn.classList.remove("bouncing"); void dBtn.offsetWidth; dBtn.classList.add("bouncing"); }
  };

  // 3. Control Center
  const ccEl = document.getElementById("os-cc");
  document.getElementById("os-tb-cc")?.addEventListener("click", (e) => {
    e.stopPropagation();
    notifPanel?.classList.add("hidden");
    ccEl?.classList.toggle("hidden");
  });
  document.addEventListener("click", (e) => {
    if (ccEl && !ccEl.classList.contains("hidden") && !ccEl.contains(e.target) && !e.target.closest("#os-tb-cc")) ccEl.classList.add("hidden");
    if (notifPanel && !notifPanel.classList.contains("hidden") && !notifPanel.contains(e.target) && !e.target.closest("#os-tb-notif")) notifPanel.classList.add("hidden");
  });
  const fxBtns = document.querySelectorAll("#os-cc-fx button");
  const syncFxBtns = () => {
    const m = localStorage.getItem("os-particles") === "0" ? "off" : (localStorage.getItem("os-fx-mode") || "constellation");
    fxBtns.forEach((b) => b.classList.toggle("active", b.dataset.fx === m));
  };
  syncFxBtns();
  fxBtns.forEach((b) => b.addEventListener("click", () => {
    const fx = b.dataset.fx;
    if (fx === "off") localStorage.setItem("os-particles", "0");
    else { localStorage.setItem("os-particles", "1"); localStorage.setItem("os-fx-mode", fx); }
    syncFxBtns();
    window.osNotify?.("Background FX", `Set to ${b.textContent}`, "fa-wand-magic-sparkles");
  }));
  const brightIn = document.getElementById("os-cc-bright");
  const brightVeil = document.getElementById("os-bright-veil");
  const applyBright = (v) => {
    if (brightVeil) brightVeil.style.opacity = String(Math.max(0, (100 - v) / 100));
    const lbl = document.getElementById("os-cc-bright-val");
    if (lbl) lbl.textContent = `${v}%`;
    localStorage.setItem("os-brightness", String(v));
  };
  if (brightIn) {
    const savedB = Number(localStorage.getItem("os-brightness") || 100);
    brightIn.value = String(savedB); applyBright(savedB);
    brightIn.addEventListener("input", () => applyBright(Number(brightIn.value)));
  }
  const ccBlur = document.getElementById("os-cc-blur");
  if (ccBlur) {
    const savedBl = Number(localStorage.getItem("os-wall-blur") || 0);
    ccBlur.value = String(savedBl);
    document.getElementById("os-cc-blur-val").textContent = `${savedBl}px`;
    ccBlur.addEventListener("input", () => {
      applyWallBlur(Number(ccBlur.value));
      document.getElementById("os-cc-blur-val").textContent = `${ccBlur.value}px`;
    });
  }
  const ccVibes = document.getElementById("os-cc-vibes");
  if (ccVibes) {
    VIBES.forEach((v, idx) => {
      const d = document.createElement("button");
      d.type = "button"; d.className = "os-cc-vibe-dot"; d.title = v.name;
      d.style.background = `linear-gradient(135deg, ${v.accent}, ${v.accent2})`;
      d.addEventListener("click", () => { applyVibe(idx); window.osNotify?.("Vibe Changed", v.name, "fa-palette"); });
      ccVibes.appendChild(d);
    });
  }
  const sfxTile = document.getElementById("os-cc-sfx");
  const widTile = document.getElementById("os-cc-widgets");
  const stkTile = document.getElementById("os-cc-sticky");
  const zenTile = document.getElementById("os-cc-zen");
  const stickyEl = document.getElementById("os-sticky");
  if (sfxTile) {
    sfxTile.classList.toggle("active", localStorage.getItem("os-sfx") !== "0");
    sfxTile.onclick = () => {
      const on = localStorage.getItem("os-sfx") === "0";
      localStorage.setItem("os-sfx", on ? "1" : "0");
      sfxTile.classList.toggle("active", on);
    };
  }
  if (widTile) {
    const widEl = document.getElementById("os-widgets");
    widTile.classList.toggle("active", localStorage.getItem("os-widgets-hide") !== "1");
    widTile.onclick = () => {
      const show = localStorage.getItem("os-widgets-hide") === "1";
      localStorage.setItem("os-widgets-hide", show ? "0" : "1");
      if (widEl) widEl.style.display = show ? "" : "none";
      widTile.classList.toggle("active", show);
    };
  }
  if (stkTile && stickyEl) {
    const showSt = localStorage.getItem("os-sticky-show") === "1";
    stickyEl.classList.toggle("hidden", !showSt);
    stkTile.classList.toggle("active", showSt);
    stkTile.onclick = () => {
      const next = stickyEl.classList.contains("hidden");
      stickyEl.classList.toggle("hidden", !next);
      localStorage.setItem("os-sticky-show", next ? "1" : "0");
      stkTile.classList.toggle("active", next);
    };
  }
  if (zenTile) {
    zenTile.onclick = () => {
      const on = document.body.classList.toggle("os-zen");
      zenTile.classList.toggle("active", on);
    };
  }
  document.getElementById("os-cc-wall")?.addEventListener("click", () => {
    applyRandomOgWall();
    window.osNotify?.("Wallpaper", "Shuffled background", "fa-image");
  });
  document.getElementById("os-cc-synth")?.addEventListener("click", () => {
    document.getElementById("os-w-synth")?.click();
  });

  // 4. Draggable Desktop Sticky Note
  if (stickyEl) {
    const stText = document.getElementById("os-sticky-text");
    const stDrag = document.getElementById("os-sticky-drag");
    stickyEl.dataset.tint = localStorage.getItem("os-sticky-tint") || "cyan";
    if (stText) {
      stText.value = localStorage.getItem("os-sticky-text") || "";
      stText.addEventListener("input", () => localStorage.setItem("os-sticky-text", stText.value));
    }
    stickyEl.querySelectorAll("[data-stint]").forEach((b) => b.onclick = () => {
      stickyEl.dataset.tint = b.dataset.stint;
      localStorage.setItem("os-sticky-tint", b.dataset.stint);
    });
    document.getElementById("os-sticky-close")?.addEventListener("click", () => {
      stickyEl.classList.add("hidden");
      localStorage.setItem("os-sticky-show", "0");
      stkTile?.classList.remove("active");
    });
    let sDrag = false, sx = 0, sy = 0, ox = 0, oy = 0;
    stDrag?.addEventListener("pointerdown", (e) => {
      if (e.target.closest("button")) return;
      sDrag = true;
      const r = stickyEl.getBoundingClientRect();
      sx = e.clientX; sy = e.clientY; ox = r.left; oy = r.top;
      stickyEl.style.bottom = "auto";
    });
    window.addEventListener("pointermove", (e) => {
      if (!sDrag) return;
      stickyEl.style.left = `${Math.max(4, Math.min(window.innerWidth - 100, ox + e.clientX - sx))}px`;
      stickyEl.style.top = `${Math.max(42, Math.min(window.innerHeight - 80, oy + e.clientY - sy))}px`;
    });
    window.addEventListener("pointerup", () => { sDrag = false; });
  }

  // Welcome toast once desktop renders
  setTimeout(() => window.osNotify?.("Hydrogen OS v7.0", "Control Center, FX & 8 new apps ready", "fa-atom"), 1400);

  // ==================== HYDROGEN OS v8.0 (ASCII CLOCK + SIGN-IN) ====================
  const DM_MAP = {
    "0": ["1111","1001","1001","1001","1111"],
    "1": ["0010","0110","0010","0010","0111"],
    "2": ["1111","0001","1111","1000","1111"],
    "3": ["1111","0001","1111","0001","1111"],
    "4": ["1001","1001","1111","0001","0001"],
    "5": ["1111","1000","1111","0001","1111"],
    "6": ["1111","1000","1111","1001","1111"],
    "7": ["1111","0001","0010","0100","0100"],
    "8": ["1111","1001","1111","1001","1111"],
    "9": ["1111","1001","1111","0001","1111"],
  };
  const renderAsciiClock = () => {
    const el = document.getElementById("os-ascii-clock");
    const sub = document.getElementById("os-ascii-sub");
    if (!el) return;
    const now = new Date();
    let hr = now.getHours();
    const ampm = hr >= 12 ? "pm" : "am";
    hr = hr % 12 || 12;
    const min = String(now.getMinutes()).padStart(2, "0");
    const str = `${hr}:${min}`;
    el.innerHTML = str.split("").map((ch) => {
      if (ch === ":") {
        return `<div class="os-dm-colon">${[0,1,0,1,0].map((v) => `<span class="os-dm-px ${v ? "on" : ""}"></span>`).join("")}</div>`;
      }
      const rows = DM_MAP[ch] || DM_MAP["0"];
      return `<div class="os-dm-digit">${rows.join("").split("").map((p) => `<span class="os-dm-px ${p === "1" ? "on" : ""}"></span>`).join("")}</div>`;
    }).join("");
    if (sub) {
      sub.textContent = `${ampm} · ${now.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" }).toLowerCase()}`;
    }
  };
  renderAsciiClock();
  setInterval(renderAsciiClock, 1000);

  // Wire minimal obsidian sign-in card
  const siUser = document.getElementById("os-signin-user");
  const siGuest = document.getElementById("os-signin-guest");
  const siEnter = document.getElementById("os-boot-enter");
  if (siUser) {
    siUser.value = localStorage.getItem("nh-display-name") || "";
    siEnter?.addEventListener("click", () => {
      const v = siUser.value.trim();
      if (v) localStorage.setItem("nh-display-name", v);
    });
  }
  siGuest?.addEventListener("click", () => {
    siEnter?.click();
  });

  // ==================== HYDROGEN OS v8.2 (POLISH & FX) ====================
  // 1. Live Wallpaper Ken-Burns Drift (enabled by default, toggle in Control Center)
  if (localStorage.getItem("os-live-wall") !== "0") document.body.classList.add("os-live-wall");

  // 2. Cursor Trail FX Canvas (Off / Comet / Sparks)
  const trCvs = document.createElement("canvas");
  trCvs.id = "os-trail-canvas";
  document.body.appendChild(trCvs);
  const trCtx = trCvs.getContext("2d");
  const resizeTr = () => { trCvs.width = window.innerWidth; trCvs.height = window.innerHeight; };
  resizeTr(); window.addEventListener("resize", resizeTr);
  const trail = [];
  window.addEventListener("pointermove", (e) => {
    const mode = localStorage.getItem("os-cursor-trail") || "comet";
    if (mode === "off") return;
    if (mode === "sparks") {
      for (let i = 0; i < 2; i++) trail.push({ x: e.clientX, y: e.clientY, vx: (Math.random() - 0.5) * 2.2, vy: (Math.random() - 0.5) * 2.2, life: 1, r: 1.5 + Math.random() * 2.5 });
    } else {
      trail.push({ x: e.clientX, y: e.clientY, vx: 0, vy: 0, life: 1, r: 4.5 });
    }
    if (trail.length > 65) trail.splice(0, trail.length - 65);
  }, { passive: true });
  (function trTick() {
    trCtx.clearRect(0, 0, trCvs.width, trCvs.height);
    const acc = getComputedStyle(document.documentElement).getPropertyValue("--os-accent").trim() || "#00e5ff";
    const mode = localStorage.getItem("os-cursor-trail") || "comet";
    if (mode !== "off" && trail.length) {
      for (let i = trail.length - 1; i >= 0; i--) {
        const p = trail[i];
        p.x += p.vx; p.y += p.vy; p.life -= mode === "sparks" ? 0.045 : 0.06;
        if (p.life <= 0) { trail.splice(i, 1); continue; }
        trCtx.beginPath(); trCtx.arc(p.x, p.y, p.r * p.life, 0, Math.PI * 2);
        trCtx.fillStyle = acc; trCtx.globalAlpha = p.life * 0.55;
        trCtx.fill();
      }
      trCtx.globalAlpha = 1;
    }
    requestAnimationFrame(trTick);
  })();

  // 3. Soft WebAudio Boot Chime on Sign-In
  const playBootChime = () => {
    if (localStorage.getItem("os-sfx") === "0") return;
    try {
      const ac = new (window.AudioContext || window.webkitAudioContext)();
      const notes = [261.63, 329.63, 392.0, 523.25];
      notes.forEach((hz, i) => {
        const osc = ac.createOscillator(), g = ac.createGain();
        osc.type = "sine"; osc.frequency.value = hz;
        const t = ac.currentTime + i * 0.075;
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(0.07, t + 0.04);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.9);
        osc.connect(g).connect(ac.destination);
        osc.start(t); osc.stop(t + 0.95);
      });
    } catch {}
  };
  document.getElementById("os-boot-enter")?.addEventListener("click", playBootChime);

  // 4. Floating Clock Screensaver (idle 2 min or trigger from Control Center)
  const saver = document.createElement("div");
  saver.className = "os-saver hidden";
  saver.innerHTML = `<div class="os-saver-time" id="os-sv-time">00:00</div><div class="os-saver-sub">tap anywhere to wake</div>`;
  document.body.appendChild(saver);
  const updateSaver = () => {
    const d = new Date();
    const el = document.getElementById("os-sv-time");
    if (el) el.textContent = d.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
  };
  let idleTimer = null;
  const resetIdle = () => {
    clearTimeout(idleTimer);
    if (!saver.classList.contains("hidden")) saver.classList.add("hidden");
    idleTimer = setTimeout(() => { updateSaver(); saver.classList.remove("hidden"); }, 120000);
  };
  ["pointerdown", "keydown", "mousemove", "touchstart"].forEach((ev) => window.addEventListener(ev, resetIdle, { passive: true }));
  saver.addEventListener("click", () => { saver.classList.add("hidden"); resetIdle(); });
  setInterval(() => { if (!saver.classList.contains("hidden")) updateSaver(); }, 10000);
  resetIdle();

  // Add Trail + Screensaver + Drift buttons into Control Center
  const ccToggles = document.querySelector(".os-cc-toggles");
  if (ccToggles && !document.getElementById("os-cc-trail")) {
    const trBtn = document.createElement("button");
    trBtn.type = "button"; trBtn.id = "os-cc-trail"; trBtn.className = "os-cc-tile";
    const syncTr = () => {
      const m = localStorage.getItem("os-cursor-trail") || "comet";
      trBtn.classList.toggle("active", m !== "off");
      trBtn.innerHTML = `<i class="fa-solid fa-wand-sparkles"></i><span>Trail: ${m}</span>`;
    };
    syncTr();
    trBtn.onclick = () => {
      const cur = localStorage.getItem("os-cursor-trail") || "comet";
      const next = cur === "comet" ? "sparks" : cur === "sparks" ? "off" : "comet";
      localStorage.setItem("os-cursor-trail", next); syncTr();
    };
    const drBtn = document.createElement("button");
    drBtn.type = "button"; drBtn.id = "os-cc-drift"; drBtn.className = "os-cc-tile";
    drBtn.classList.toggle("active", document.body.classList.contains("os-live-wall"));
    drBtn.innerHTML = `<i class="fa-solid fa-film"></i><span>Drift</span>`;
    drBtn.onclick = () => {
      const on = document.body.classList.toggle("os-live-wall");
      localStorage.setItem("os-live-wall", on ? "1" : "0");
      drBtn.classList.toggle("active", on);
    };
    const svBtn = document.createElement("button");
    svBtn.type = "button"; svBtn.id = "os-cc-saver"; svBtn.className = "os-cc-tile";
    svBtn.innerHTML = `<i class="fa-solid fa-moon"></i><span>Sleep</span>`;
    svBtn.onclick = () => {
      document.getElementById("os-cc")?.classList.add("hidden");
      updateSaver(); saver.classList.remove("hidden");
    };
    ccToggles.appendChild(trBtn);
    ccToggles.appendChild(drBtn);
    ccToggles.appendChild(svBtn);
  }

  // ==================== HYDROGEN OS v9.0 (THEMES, MODE PICKER, WHATS NEW) ====================
  try {
    const st = JSON.parse(localStorage.getItem("os-v9-theme") || "null");
    if (st?.a1) {
      document.documentElement.style.setProperty("--os-accent", st.a1);
      document.documentElement.style.setProperty("--os-accent2", st.a2 || st.a1);
    }
  } catch {}

  // Galaxy-style Mode Picker inside sign-in card
  const siCard = document.querySelector(".os-signin-card");
  if (siCard && !document.getElementById("os-mode-pick")) {
    let pickedMode = "os";
    const mp = document.createElement("div");
    mp.id = "os-mode-pick"; mp.className = "os-mode-pick";
    mp.innerHTML = `<button type="button" class="os-mode-opt active" data-m="os"><i class="fa-solid fa-desktop"></i><span>OS Mode</span></button><button type="button" class="os-mode-opt" data-m="games"><i class="fa-solid fa-gamepad"></i><span>Games Only</span></button>`;
    const enterBtn = document.getElementById("os-boot-enter");
    if (enterBtn) siCard.insertBefore(mp, enterBtn);
    mp.querySelectorAll(".os-mode-opt").forEach((b) => b.onclick = () => {
      pickedMode = b.dataset.m;
      mp.querySelectorAll(".os-mode-opt").forEach((x) => x.classList.toggle("active", x === b));
    });
    enterBtn?.addEventListener("click", () => {
      if (pickedMode === "games") setTimeout(() => window.openApp("games"), 380);
    });
  }

  // What's New v9.0 modal (once per version)
  if (localStorage.getItem("os-seen-v9") !== "1") {
    const wn = document.createElement("div");
    wn.className = "os-whatsnew";
    wn.innerHTML = `<div class="os-wn-card">
      <h3>What's New in v9.0</h3>
      <div style="font-size:14px;opacity:.68;">Hydrogen OS • Obsidian Edition</div>
      <ul class="os-wn-list">
        <li><strong>OS Mode / Games Only</strong> picker on launch</li>
        <li><strong>Theme Gallery</strong> with 12 visual preset cards</li>
        <li><strong>Soundboard</strong> with 12 instant WebAudio SFX pads</li>
        <li><strong>Achievements</strong> tracker with unlockable badges</li>
        <li><strong>Discord / Huddle Chat Redesign</strong> (4-column layout!)</li>
      </ul>
      <button type="button" id="os-wn-ok" class="os-signin-btn">let's go</button>
    </div>`;
    document.body.appendChild(wn);
    wn.querySelector("#os-wn-ok").onclick = () => {
      localStorage.setItem("os-seen-v9", "1");
      wn.classList.add("hidden");
    };
  }
})();

/* ==================== HYDROGEN OS v10.0 (GALLIUM-INSPIRED SUITE) ==================== */
(() => {
  if (window.__h10Loaded) return;
  window.__h10Loaded = true;

  const KEY = "h10-cfg";
  const PACKS = {
    hydrogen:  { mode: "dark",    accent: "#38bdf8", font: "default", radius: 16, opacity: 0.88, blur: true  },
    aero:      { mode: "light",   accent: "#0ea5e9", font: "system",  radius: 14, opacity: 0.82, blur: true  },
    "retro 95":{ mode: "light",   accent: "#008080", font: "mono",    radius: 2,  opacity: 0.98, blur: false },
    terminal:  { mode: "dark",    accent: "#22c55e", font: "mono",    radius: 4,  opacity: 0.94, blur: false },
    vaporwave: { mode: "dark",    accent: "#e879f9", font: "default", radius: 18, opacity: 0.84, blur: true  },
    midnight:  { mode: "dark",    accent: "#818cf8", font: "default", radius: 16, opacity: 0.92, blur: true  },
    sunset:    { mode: "dark",    accent: "#fb923c", font: "default", radius: 16, opacity: 0.86, blur: true  },
    forest:    { mode: "dark",    accent: "#34d399", font: "serif",   radius: 16, opacity: 0.88, blur: true  },
    winter:    { mode: "dark",    accent: "#bae6fd", font: "default", radius: 18, opacity: 0.84, blur: true  },
    minimal:   { mode: "minimal", accent: "#e4e4e7", font: "system",  radius: 10, opacity: 0.95, blur: false },
  };
  const SWATCHES = ["#38bdf8", "#818cf8", "#e879f9", "#f472b6", "#fb7185", "#fb923c", "#facc15", "#22c55e", "#e4e4e7"];

  const defaults = {
    pack: "hydrogen", mode: "dark", accent: "#38bdf8", font: "default",
    radius: 16, opacity: 0.88, blur: true, anim: true, hideDock: false,
    companion: "hydro", showCal: true, showBat: true, region: "Los Angeles",
    clock24: false, clockSec: false, dnd: false, sfx: true,
  };
  let cfg = { ...defaults, ...(() => { try { return JSON.parse(localStorage.getItem(KEY) || "{}"); } catch { return {}; } })() };
  const saveCfg = () => localStorage.setItem(KEY, JSON.stringify(cfg));

  function applyCfg() {
    const b = document.body;
    const r = document.documentElement.style;
    r.setProperty("--h10-accent", cfg.accent);
    r.setProperty("--os-accent", cfg.accent);
    r.setProperty("--h10-radius", `${cfg.radius}px`);
    r.setProperty("--h10-opacity", String(cfg.opacity));
    b.classList.toggle("h10-light", cfg.mode === "light");
    b.classList.toggle("h10-minimal", cfg.mode === "minimal");
    b.classList.toggle("h10-no-blur", !cfg.blur);
    b.classList.toggle("h10-no-anim", !cfg.anim);
    b.classList.toggle("h10-hide-dock", !!cfg.hideDock);
    b.classList.remove("h10-font-mono", "h10-font-system", "h10-font-serif");
    if (cfg.font !== "default") b.classList.add(`h10-font-${cfg.font}`);
    const cw = document.getElementById("h10-w-cal");
    const bw = document.getElementById("h10-w-bat");
    if (cw) cw.classList.toggle("hidden", !cfg.showCal);
    if (bw) bw.classList.toggle("hidden", !cfg.showBat);
    renderCompanions();
  }

  function applyPack(name) {
    const p = PACKS[name];
    if (!p) return;
    cfg = { ...cfg, pack: name, ...p };
    saveCfg();
    applyCfg();
    showMiniToast(`${name} theme on`);
  }

  function showMiniToast(msg) {
    let t = document.getElementById("h10-toast");
    if (!t) {
      t = document.createElement("div");
      t.id = "h10-toast";
      t.style.cssText = "position:fixed;top:48px;right:16px;z-index:9900;padding:8px 14px;border-radius:12px;background:rgba(13,15,20,0.92);border:1px solid rgba(255,255,255,0.14);color:#fff;font-size:14px;font-weight:700;backdrop-filter:blur(12px);transition:opacity .25s ease;pointer-events:none;opacity:0;";
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.style.opacity = "1";
    clearTimeout(t._tm);
    t._tm = setTimeout(() => { t.style.opacity = "0"; }, 1800);
  }

  // Dock hover-reveal strip for auto-hide dock
  const dockZone = document.createElement("div");
  dockZone.className = "h10-dock-zone";
  document.body.appendChild(dockZone);

  // Right-side Desktop Widgets (Calendar + Live Battery)
  const wWrap = document.createElement("div");
  wWrap.className = "h10-widgets";
  const now = new Date();
  const y = now.getFullYear(), m = now.getMonth(), today = now.getDate();
  const monthName = now.toLocaleString("en-US", { month: "long" }).toLowerCase();
  const firstDow = new Date(y, m, 1).getDay();
  const daysInMonth = new Date(y, m + 1, 0).getDate();
  let calCells = ["s","m","t","w","t","f","s"].map((d) => `<div class="h10-cal-dow">${d}</div>`).join("");
  for (let i = 0; i < firstDow; i++) calCells += `<div class="h10-cal-day dim"></div>`;
  for (let d = 1; d <= daysInMonth; d++) calCells += `<div class="h10-cal-day${d === today ? " today" : ""}">${d}</div>`;
  wWrap.innerHTML = `
    <div class="h10-widget" id="h10-w-cal">
      <div class="h10-cal-hdr"><span>${monthName} ${y}</span><span style="opacity:.5;font-size:12px;">${cfg.region}</span></div>
      <div class="h10-cal-grid">${calCells}</div>
    </div>
    <div class="h10-widget" id="h10-w-bat">
      <div style="font-size:12px;font-weight:700;opacity:.6;text-transform:uppercase;letter-spacing:.08em;">battery</div>
      <div class="h10-bat-val" id="h10-bat-val">n/a</div>
      <div style="font-size:11.5px;opacity:.55;" id="h10-bat-sub">Checking battery status…</div>
      <div class="h10-bat-bar"><div class="h10-bat-fill" id="h10-bat-fill" style="width:0%"></div></div>
    </div>`;
  document.body.appendChild(wWrap);

  if (navigator.getBattery) {
    navigator.getBattery().then((bat) => {
      const upd = () => {
        const pct = Math.round(bat.level * 100);
        const val = document.getElementById("h10-bat-val");
        const sub = document.getElementById("h10-bat-sub");
        const fill = document.getElementById("h10-bat-fill");
        if (val) val.textContent = `${pct}%`;
        if (sub) sub.textContent = bat.charging ? "Charging" : "On battery";
        if (fill) fill.style.width = `${pct}%`;
      };
      upd();
      bat.addEventListener("levelchange", upd);
      bat.addEventListener("chargingchange", upd);
    }).catch(() => {});
  } else {
    const sub = document.getElementById("h10-bat-sub");
    if (sub) sub.textContent = "battery info is not available in this browser";
  }

  // Animated Desktop Companions (Hydro & His Brother)
  const compLayer = document.createElement("div");
  compLayer.className = "h10-comp-layer";
  document.body.appendChild(compLayer);

  const buddySvg = (hat, shirt, hair) => `
    <svg viewBox="0 0 60 76" width="58" height="74" fill="none">
      <ellipse cx="30" cy="70" rx="14" ry="4" fill="rgba(0,0,0,0.35)"/>
      <rect x="20" y="54" width="8" height="15" rx="4" fill="#1e293b"/>
      <rect x="32" y="54" width="8" height="15" rx="4" fill="#1e293b"/>
      <rect x="17" y="34" width="26" height="23" rx="8" fill="${shirt}"/>
      <rect x="11" y="36" width="7" height="16" rx="3.5" fill="${shirt}"/>
      <rect x="42" y="36" width="7" height="16" rx="3.5" fill="${shirt}"/>
      <circle cx="30" cy="22" r="14" fill="#fde68a"/>
      <path d="M16 20c0-8 6-13 14-13s14 5 14 13v2H16v-2z" fill="${hair}"/>
      <path d="M15 16c2-9 28-9 30 0z" fill="${hat}"/>
      <rect x="14" y="15" width="32" height="5" rx="2.5" fill="#e2e8f0"/>
      <circle cx="25" cy="23" r="1.8" fill="#09090b"/>
      <circle cx="35" cy="23" r="1.8" fill="#09090b"/>
      <path d="M27 28q3 2.5 6 0" stroke="#09090b" stroke-width="1.6" stroke-linecap="round"/>
    </svg>`;

  const TIPS = [
    "hey! try Settings → Appearance for 10 instant theme packs.",
    "press Ctrl+K (or open Helium AI) to jump anywhere fast.",
    "click any theme pack — winter & vaporwave go crazy.",
    "right-click the desktop to tweak your workspace anytime.",
    "tap me again whenever you wanna wave!",
  ];

  function makeBuddy(id, hat, shirt, hair, leftPct) {
    const el = document.createElement("div");
    el.className = "h10-buddy";
    el.style.left = `${leftPct}%`;
    el.innerHTML = `<div class="h10-buddy-bubble hidden"></div>${buddySvg(hat, shirt, hair)}`;
    const bub = el.querySelector(".h10-buddy-bubble");
    el.onclick = (e) => {
      e.stopPropagation();
      el.classList.remove("wave"); void el.offsetWidth; el.classList.add("wave");
      bub.textContent = TIPS[Math.floor(Math.random() * TIPS.length)];
      bub.classList.remove("hidden");
      clearTimeout(el._bt);
      el._bt = setTimeout(() => bub.classList.add("hidden"), 3800);
    };
    return el;
  }

  function renderCompanions() {
    compLayer.innerHTML = "";
    if (cfg.companion === "hydro" || cfg.companion === "both") {
      compLayer.appendChild(makeBuddy("hydro", "#2563eb", "#1d4ed8", "#78350f", 26));
    }
    if (cfg.companion === "brother" || cfg.companion === "both") {
      compLayer.appendChild(makeBuddy("brother", "#b91c1c", "#991b1b", "#451a03", 70));
    }
  }
  setInterval(() => {
    if (!cfg.anim) return;
    compLayer.querySelectorAll(".h10-buddy").forEach((b) => {
      if (Math.random() > 0.55) return;
      const cur = parseFloat(b.style.left) || 30;
      const nxt = Math.max(8, Math.min(86, cur + (Math.random() * 14 - 7)));
      b.style.left = `${nxt}%`;
    });
  }, 5500);

  // Floating Window Helper for new v10.0 apps (Settings, Helium AI, Event)
  function openH10Win(id, title, w, h, buildFn) {
    let win = document.getElementById(`h10-win-${id}`);
    if (win) { win.style.display = "flex"; win.style.zIndex = String(Date.now() % 9000 + 600); return; }
    win = document.createElement("div");
    win.id = `h10-win-${id}`;
    win.className = "os-window";
    win.style.cssText = `position:fixed;left:calc(50% - ${w / 2}px);top:calc(50% - ${h / 2}px);width:min(${w}px,94vw);height:min(${h}px,84vh);display:flex;flex-direction:column;border-radius:var(--h10-radius);overflow:hidden;background:rgba(13,15,20,0.94);border:1px solid rgba(255,255,255,0.14);box-shadow:0 28px 75px rgba(0,0,0,0.68);z-index:8200;color:#f4f4f5;backdrop-filter:blur(var(--h10-blur));`;
    win.innerHTML = `
      <div class="h10-win-hdr" style="height:36px;padding:0 12px;display:flex;align-items:center;justify-content:space-between;background:rgba(255,255,255,0.04);border-bottom:1px solid rgba(255,255,255,0.08);cursor:move;flex-shrink:0;">
        <div style="display:flex;align-items:center;gap:6px;">
          <button type="button" data-cl style="width:12px;height:12px;border-radius:50%;border:none;background:#ff5f57;cursor:pointer;"></button>
          <span style="width:12px;height:12px;border-radius:50%;background:#febc2e;display:inline-block;"></span>
          <span style="width:12px;height:12px;border-radius:50%;background:#28c840;display:inline-block;"></span>
          <strong style="margin-left:8px;font-size:15px;">${title}</strong>
        </div>
      </div>
      <div class="h10-win-body" style="flex:1;min-height:0;overflow:hidden;"></div>`;
    document.body.appendChild(win);
    win.querySelector("[data-cl]").onclick = () => win.remove();
    // Simple drag
    const hdr = win.querySelector(".h10-win-hdr");
    hdr.onpointerdown = (e) => {
      if (e.target.closest("button")) return;
      const sx = e.clientX - win.offsetLeft, sy = e.clientY - win.offsetTop;
      const mv = (ev) => { win.style.left = `${ev.clientX - sx}px`; win.style.top = `${Math.max(32, ev.clientY - sy)}px`; };
      const up = () => { window.removeEventListener("pointermove", mv); window.removeEventListener("pointerup", up); };
      window.addEventListener("pointermove", mv);
      window.addEventListener("pointerup", up);
    };
    buildFn(win.querySelector(".h10-win-body"));
  }

  // Categorized macOS-style Settings App
  function openGSettings() {
    openH10Win("gsettings", "settings", 760, 500, (body) => {
      const tabs = [
        ["appearance", "fa-palette", "appearance"],
        ["desktop", "fa-desktop", "desktop"],
        ["dock", "fa-grip", "dock"],
        ["accounts", "fa-user", "accounts"],
        ["storage", "fa-hard-drive", "storage"],
        ["shortcuts", "fa-keyboard", "shortcuts"],
        ["about", "fa-circle-info", "about"],
      ];
      let active = "appearance";
      const render = () => {
        const nav = tabs.map(([id, ic, lbl]) => `<button type="button" class="h10-gset-tab${active === id ? " active" : ""}" data-t="${id}"><i class="fa-solid ${ic}" style="width:16px;"></i> ${lbl}</button>`).join("");
        let pane = "";
        if (active === "appearance") {
          pane = `
            <h3 class="h10-gset-title">appearance</h3>
            <div class="h10-gset-sec">theme pack</div>
            <div class="h10-pack-grid">${Object.keys(PACKS).map((p) => `<button type="button" class="h10-pack-btn${cfg.pack === p ? " active" : ""}" data-pack="${p}">${p}</button>`).join("")}</div>
            <div class="h10-gset-sec">fine tuning</div>
            <div class="h10-gset-row"><div><strong>theme mode</strong><small>dark, light, or flat minimal look</small></div>
              <div class="h10-seg">${["dark","light","minimal"].map((m) => `<button type="button" class="${cfg.mode === m ? "active" : ""}" data-mode="${m}">${m}</button>`).join("")}</div>
            </div>
            <div class="h10-gset-row"><div><strong>accent colour</strong><small>selected items, buttons and sliders</small></div>
              <div class="h10-swatches">${SWATCHES.map((c) => `<button type="button" class="h10-swatch${cfg.accent.toLowerCase() === c ? " active" : ""}" style="background:${c}" data-ac="${c}"></button>`).join("")}<input type="color" id="h10-ac-pick" value="${cfg.accent}" style="width:24px;height:24px;border:none;background:none;cursor:pointer;"/></div>
            </div>
            <div class="h10-gset-row"><div><strong>interface font</strong><small>typeface used across the system</small></div>
              <div class="h10-seg">${["default","mono","system","serif"].map((f) => `<button type="button" class="${cfg.font === f ? "active" : ""}" data-font="${f}">${f}</button>`).join("")}</div>
            </div>
            <div class="h10-gset-row"><div><strong>corner roundness</strong><small>${cfg.radius}px radius</small></div>
              <input type="range" id="h10-rad" min="2" max="26" value="${cfg.radius}"/>
            </div>
            <div class="h10-gset-row"><div><strong>window opacity</strong><small>${Math.round(cfg.opacity * 100)}%</small></div>
              <input type="range" id="h10-op" min="55" max="100" value="${Math.round(cfg.opacity * 100)}"/>
            </div>
            <div class="h10-gset-row"><div><strong>glass blur</strong><small>frosted panels & windows</small></div>
              <input type="checkbox" id="h10-blur" ${cfg.blur ? "checked" : ""}/>
            </div>
            <div class="h10-gset-row"><div><strong>companion</strong><small>who hangs out on your desktop</small></div>
              <div class="h10-seg">${["hydro","brother","both","none"].map((c) => `<button type="button" class="${cfg.companion === c ? "active" : ""}" data-comp="${c}">${c}</button>`).join("")}</div>
            </div>
            <div class="h10-gset-row"><div><strong>animations</strong><small>window motion and buddy idle</small></div>
              <input type="checkbox" id="h10-anim" ${cfg.anim ? "checked" : ""}/>
            </div>
            <button type="button" class="h10-btn" id="h10-reset">reset appearance</button>`;
        } else if (active === "desktop") {
          pane = `
            <h3 class="h10-gset-title">desktop & widgets</h3>
            <div class="h10-gset-row"><div><strong>calendar widget</strong><small>monthly grid in top right</small></div><input type="checkbox" id="h10-scal" ${cfg.showCal ? "checked" : ""}/></div>
            <div class="h10-gset-row"><div><strong>battery widget</strong><small>live battery level card</small></div><input type="checkbox" id="h10-sbat" ${cfg.showBat ? "checked" : ""}/></div>
            <div class="h10-gset-row"><div><strong>region</strong><small>displayed on calendar header</small></div><input type="text" id="h10-reg" value="${cfg.region}" style="background:rgba(255,255,255,0.07);border:1px solid rgba(255,255,255,0.12);border-radius:8px;padding:4px 8px;color:#fff;width:130px;"/></div>
            <button type="button" class="h10-btn primary" id="h10-open-ev">preview 2x bits event card</button>`;
        } else if (active === "dock") {
          pane = `
            <h3 class="h10-gset-title">dock</h3>
            <div class="h10-gset-row"><div><strong>auto-hide dock</strong><small>reveal when pointer hits bottom edge</small></div><input type="checkbox" id="h10-hd" ${cfg.hideDock ? "checked" : ""}/></div>`;
        } else if (active === "accounts") {
          const me = localStorage.getItem("nh-display-name") || "Jsaguy";
          pane = `
            <h3 class="h10-gset-title">accounts</h3>
            <div class="h10-gset-row"><div><strong>${me}</strong><small>signed in locally</small></div><button type="button" class="h10-btn" id="h10-edit-name">rename</button></div>`;
        } else if (active === "storage") {
          pane = `
            <h3 class="h10-gset-title">storage</h3>
            <div class="h10-gset-row"><div><strong>browser storage</strong><small id="h10-stor-info">checking quota…</small></div><button type="button" class="h10-btn" id="h10-clr-cache">clear cached prefs</button></div>`;
          navigator.storage?.estimate?.().then((e) => {
            const el = body.querySelector("#h10-stor-info");
            if (el) el.textContent = `${((e.usage || 0) / 1e6).toFixed(2)} MB used of ${((e.quota || 0) / 1e9).toFixed(1)} GB`;
          });
        } else if (active === "shortcuts") {
          pane = `
            <h3 class="h10-gset-title">shortcuts</h3>
            <div class="h10-gset-row"><strong>alt + tab</strong><small>switch open windows</small></div>
            <div class="h10-gset-row"><strong>ctrl + k</strong><small>quick spotlight search</small></div>
            <div class="h10-gset-row"><strong>double-click titlebar</strong><small>maximize window</small></div>`;
        } else {
          pane = `
            <h3 class="h10-gset-title">about hydrogen OS</h3>
            <div class="h10-gset-row"><strong>version</strong><small>10.0 obsidian</small></div>
            <div class="h10-gset-row"><strong>platform</strong><small>${navigator.platform || "web"}</small></div>
            <div class="h10-gset-row"><strong>cpu cores</strong><small>${navigator.hardwareConcurrency || "n/a"}</small></div>
            <div class="h10-gset-row"><strong>display</strong><small>${screen.width} × ${screen.height}</small></div>
            <div class="h10-gset-row"><strong>timezone</strong><small>${Intl.DateTimeFormat().resolvedOptions().timeZone}</small></div>
            <button type="button" class="h10-btn primary" id="h10-replay-wiz">replay setup tour</button>`;
        }
        body.innerHTML = `<div class="h10-gset"><div class="h10-gset-nav">${nav}</div><div class="h10-gset-body">${pane}</div></div>`;
        body.querySelectorAll("[data-t]").forEach((b) => b.onclick = () => { active = b.dataset.t; render(); });
        body.querySelectorAll("[data-pack]").forEach((b) => b.onclick = () => { applyPack(b.dataset.pack); render(); });
        body.querySelectorAll("[data-mode]").forEach((b) => b.onclick = () => { cfg.mode = b.dataset.mode; saveCfg(); applyCfg(); render(); });
        body.querySelectorAll("[data-ac]").forEach((b) => b.onclick = () => { cfg.accent = b.dataset.ac; saveCfg(); applyCfg(); render(); });
        body.querySelectorAll("[data-font]").forEach((b) => b.onclick = () => { cfg.font = b.dataset.font; saveCfg(); applyCfg(); render(); });
        body.querySelectorAll("[data-comp]").forEach((b) => b.onclick = () => { cfg.companion = b.dataset.comp; saveCfg(); applyCfg(); render(); });
        const acp = body.querySelector("#h10-ac-pick"); if (acp) acp.oninput = (e) => { cfg.accent = e.target.value; saveCfg(); applyCfg(); };
        const rad = body.querySelector("#h10-rad"); if (rad) rad.oninput = (e) => { cfg.radius = +e.target.value; saveCfg(); applyCfg(); };
        const op = body.querySelector("#h10-op"); if (op) op.oninput = (e) => { cfg.opacity = +e.target.value / 100; saveCfg(); applyCfg(); };
        const bl = body.querySelector("#h10-blur"); if (bl) bl.onchange = (e) => { cfg.blur = e.target.checked; saveCfg(); applyCfg(); };
        const an = body.querySelector("#h10-anim"); if (an) an.onchange = (e) => { cfg.anim = e.target.checked; saveCfg(); applyCfg(); };
        const rst = body.querySelector("#h10-reset"); if (rst) rst.onclick = () => { cfg = { ...defaults }; saveCfg(); applyCfg(); render(); };
        const sc = body.querySelector("#h10-scal"); if (sc) sc.onchange = (e) => { cfg.showCal = e.target.checked; saveCfg(); applyCfg(); };
        const sb = body.querySelector("#h10-sbat"); if (sb) sb.onchange = (e) => { cfg.showBat = e.target.checked; saveCfg(); applyCfg(); };
        const rg = body.querySelector("#h10-reg"); if (rg) rg.onchange = (e) => { cfg.region = e.target.value.trim() || "Los Angeles"; saveCfg(); showMiniToast("region updated"); };
        const hd = body.querySelector("#h10-hd"); if (hd) hd.onchange = (e) => { cfg.hideDock = e.target.checked; saveCfg(); applyCfg(); };
        const oe = body.querySelector("#h10-open-ev"); if (oe) oe.onclick = () => showEventCard();
        const en = body.querySelector("#h10-edit-name"); if (en) en.onclick = () => { const n = prompt("Display name:", localStorage.getItem("nh-display-name") || "Jsaguy"); if (n) { localStorage.setItem("nh-display-name", n.trim()); render(); } };
        const cc = body.querySelector("#h10-clr-cache"); if (cc) cc.onclick = () => { localStorage.removeItem(KEY); cfg = { ...defaults }; applyCfg(); showMiniToast("preferences reset"); render(); };
        const rw = body.querySelector("#h10-replay-wiz"); if (rw) rw.onclick = () => openSetupWizard();
      };
      render();
    });
  }

  // Helium AI Assistant App (built-in local OS command helper)
  function openHeliumAI() {
    openH10Win("helium", "helium", 680, 460, (body) => {
      const me = localStorage.getItem("nh-display-name") || "guest";
      body.innerHTML = `
        <div class="h10-ai">
          <div class="h10-ai-side">
            <button type="button" class="h10-btn" id="h10-ai-new" style="width:100%;">+ new chat</button>
            <div style="font-size:11px;opacity:.45;margin:8px 4px 2px;text-transform:uppercase;letter-spacing:.08em;">tips</div>
            <div style="font-size:12.5px;opacity:.68;padding:0 4px;">Try: "winter theme", "open settings", "what time is it", "show event"</div>
          </div>
          <div class="h10-ai-main">
            <div class="h10-ai-msgs" id="h10-ai-msgs">
              <div class="h10-ai-empty"><div class="h10-ai-spin">✦</div><h3 style="margin:0;font-size:26px;">good evening, ${me.toLowerCase()}</h3><div style="opacity:.55;font-size:14px;">helium • local assistant</div></div>
            </div>
            <form class="h10-ai-form" id="h10-ai-form">
              <input id="h10-ai-inp" type="text" placeholder="how can helium help?" autocomplete="off"/>
              <button type="submit" class="h10-btn primary">↑</button>
            </form>
          </div>
        </div>`;
      const msgs = body.querySelector("#h10-ai-msgs");
      const add = (txt, who) => {
        msgs.querySelector(".h10-ai-empty")?.remove();
        const d = document.createElement("div");
        d.className = `h10-ai-msg ${who}`;
        d.textContent = txt;
        msgs.appendChild(d);
        msgs.scrollTop = msgs.scrollHeight;
      };
      body.querySelector("#h10-ai-new").onclick = () => {
        msgs.innerHTML = `<div class="h10-ai-empty"><div class="h10-ai-spin">✦</div><h3 style="margin:0;font-size:26px;">good evening, ${me.toLowerCase()}</h3><div style="opacity:.55;font-size:14px;">helium • local assistant</div></div>`;
      };
      body.querySelector("#h10-ai-form").onsubmit = (e) => {
        e.preventDefault();
        const inp = body.querySelector("#h10-ai-inp");
        const q = inp.value.trim();
        if (!q) return;
        inp.value = "";
        add(q, "user");
        const ql = q.toLowerCase();
        const packHit = Object.keys(PACKS).find((p) => ql.includes(p));
        let reply = `Got it — I'm running locally on Hydrogen OS v10.0. Ask me to switch themes (like "winter theme"), open "settings", check the "time", or "show event"!`;
        if (packHit) { applyPack(packHit); reply = `Switched your theme pack to "${packHit}"!`; }
        else if (ql.includes("setting")) { openGSettings(); reply = "Opened Settings for you."; }
        else if (ql.includes("event") || ql.includes("bits")) { showEventCard(); reply = "Popped up the 2x bits event card!"; }
        else if (ql.includes("time")) { reply = `It's currently ${new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })} (${cfg.region}).`; }
        else if (ql.includes("tour") || ql.includes("setup")) { openSetupWizard(); reply = "Launched the setup tour!"; }
        setTimeout(() => add(reply, "bot"), 180);
      };
    });
  }

  // 2x Bits Event Countdown Card
  function showEventCard() {
    document.getElementById("h10-ev-ov")?.remove();
    const ov = document.createElement("div");
    ov.id = "h10-ev-ov";
    ov.className = "h10-overlay";
    const target = Date.now() + 8 * 86400000 + 17 * 3600000 + 3600000;
    ov.innerHTML = `
      <div class="h10-event-card">
        <span class="h10-ev-badge">limited event</span>
        <div class="h10-ev-title">2x bits</div>
        <div style="opacity:.7;font-size:15px;margin-top:4px;">on everything you earn</div>
        <div class="h10-ev-timer">
          <div class="h10-ev-box"><strong id="ev-d">8</strong><span>DAYS</span></div>
          <div class="h10-ev-box"><strong id="ev-h">17</strong><span>HRS</span></div>
          <div class="h10-ev-box"><strong id="ev-m">00</strong><span>MIN</span></div>
          <div class="h10-ev-box"><strong id="ev-s">00</strong><span>SEC</span></div>
        </div>
        <div style="display:flex;gap:8px;justify-content:center;">
          <button type="button" class="h10-btn primary" id="h10-ev-winter">try winter theme</button>
          <button type="button" class="h10-btn" id="h10-ev-close">close</button>
        </div>
      </div>`;
    document.body.appendChild(ov);
    const iv = setInterval(() => {
      if (!document.body.contains(ov)) { clearInterval(iv); return; }
      const diff = Math.max(0, target - Date.now());
      ov.querySelector("#ev-d").textContent = String(Math.floor(diff / 86400000));
      ov.querySelector("#ev-h").textContent = String(Math.floor((diff % 86400000) / 3600000)).padStart(2, "0");
      ov.querySelector("#ev-m").textContent = String(Math.floor((diff % 3600000) / 60000)).padStart(2, "0");
      ov.querySelector("#ev-s").textContent = String(Math.floor((diff % 60000) / 1000)).padStart(2, "0");
    }, 1000);
    ov.querySelector("#h10-ev-winter").onclick = () => { applyPack("winter"); ov.remove(); };
    ov.querySelector("#h10-ev-close").onclick = () => ov.remove();
  }

  // First-Boot Setup Wizard (account → companion → region → finish)
  function openSetupWizard() {
    document.getElementById("h10-wiz-ov")?.remove();
    const ov = document.createElement("div");
    ov.id = "h10-wiz-ov";
    ov.className = "h10-overlay";
    let step = 0;
    const render = () => {
      let content = "";
      if (step === 0) {
        content = `<h2>your account</h2><div class="h10-wiz-sub">pick a display name or continue as guest</div>
          <input id="h10-w-name" type="text" placeholder="username" value="${localStorage.getItem("nh-display-name") || "Jsaguy"}" style="width:100%;box-sizing:border-box;padding:10px 14px;border-radius:12px;border:1px solid rgba(255,255,255,0.14);background:rgba(255,255,255,0.06);color:#fff;font-size:16px;"/>`;
      } else if (step === 1) {
        content = `<h2>companion</h2><div class="h10-wiz-sub">they hang out on your desktop — switch anytime in settings</div>
          <div class="h10-wiz-grid">${[["hydro","hydro","blue beanie buddy"],["brother","his brother","red cap buddy"],["both","both","the whole squad"],["none","nobody","clean desktop"]].map(([k,t,s]) => `<button type="button" class="h10-wiz-opt${cfg.companion === k ? " active" : ""}" data-wc="${k}"><strong>${t}</strong><div style="font-size:12px;opacity:.6;">${s}</div></button>`).join("")}</div>`;
      } else if (step === 2) {
        content = `<h2>theme pack</h2><div class="h10-wiz-sub">one click sets colours, fonts & vibe</div>
          <div class="h10-pack-grid">${["hydrogen","winter","vaporwave","midnight","terminal","aero","sunset","minimal"].map((p) => `<button type="button" class="h10-pack-btn${cfg.pack === p ? " active" : ""}" data-wp="${p}">${p}</button>`).join("")}</div>`;
      }
      ov.innerHTML = `<div class="h10-wiz-card">
        <div class="h10-wiz-top"><span class="h10-wiz-brand">hydrogen</span><button type="button" class="h10-btn" id="h10-w-skip" style="padding:4px 10px;font-size:12.5px;">skip</button></div>
        ${content}
        <div class="h10-wiz-foot">
          <button type="button" class="h10-btn" id="h10-w-back" ${step === 0 ? "disabled style='opacity:.35'" : ""}>← back</button>
          <button type="button" class="h10-btn primary" id="h10-w-next">${step === 2 ? "finish" : "continue →"}</button>
        </div>
      </div>`;
      ov.querySelector("#h10-w-skip").onclick = () => { localStorage.setItem("h10-seen-setup", "1"); ov.remove(); };
      ov.querySelector("#h10-w-back").onclick = () => { if (step > 0) { step--; render(); } };
      ov.querySelectorAll("[data-wc]").forEach((b) => b.onclick = () => { cfg.companion = b.dataset.wc; saveCfg(); applyCfg(); render(); });
      ov.querySelectorAll("[data-wp]").forEach((b) => b.onclick = () => { applyPack(b.dataset.wp); render(); });
      ov.querySelector("#h10-w-next").onclick = () => {
        if (step === 0) {
          const v = ov.querySelector("#h10-w-name")?.value?.trim();
          if (v) localStorage.setItem("nh-display-name", v);
        }
        if (step < 2) { step++; render(); }
        else { localStorage.setItem("h10-seen-setup", "1"); ov.remove(); showMiniToast("welcome to hydrogen v10!"); }
      };
    };
    document.body.appendChild(ov);
    render();
  }

  // Add compact quick-launch pills for Settings v10 & Helium AI on the dock
  const dock = document.getElementById("os-dock");
  if (dock && !document.getElementById("h10-dk-set")) {
    const mk = (id, title, ic, fn) => {
      const b = document.createElement("button");
      b.type = "button"; b.id = id; b.className = "os-dock-item"; b.title = title;
      b.innerHTML = `<i class="fa-solid ${ic}"></i>`;
      b.onclick = fn;
      return b;
    };
    dock.appendChild(mk("h10-dk-ai", "Helium AI", "fa-sparkles", openHeliumAI));
    dock.appendChild(mk("h10-dk-set", "Settings v10", "fa-sliders", openGSettings));
  }

  // Expose globally
  window.openH10Settings = openGSettings;
  window.openHeliumAI = openHeliumAI;
  window.openH10Event = showEventCard;
  window.openH10Setup = openSetupWizard;

  applyCfg();
  if (localStorage.getItem("h10-seen-setup") !== "1") {
    setTimeout(openSetupWizard, 900);
  }
})();
