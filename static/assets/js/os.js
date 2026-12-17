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

})();
