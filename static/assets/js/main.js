// Theme is applied immediately, to prevent flashing on page load
(() => {
  const themes = {
    black: "/assets/css/themes/dark/black.css",
    midnight: "/assets/css/themes/dark/midnight.css",
    tokyo: "/assets/css/themes/dark/tokyo-night.css",
    sky: "/assets/css/themes/dark/sky.css",
    arctic: "/assets/css/themes/dark/arctic.css",
    forest: "/assets/css/themes/dark/forest.css",
    rose: "/assets/css/themes/dark/rose.css",
    retro: "/assets/css/themes/dark/retro.css",
    neon: "/assets/css/themes/dark/neon.css",
    ocean: "/assets/css/themes/dark/deep-ocean.css",
    synthwave: "/assets/css/themes/dark/synthwave.css",
    light: "/assets/css/themes/light/light.css",
    cream: "/assets/css/themes/light/cream.css",
    parchment: "/assets/css/themes/light/parchment.css",
    red: "/assets/css/themes/color/red.css",
    orange: "/assets/css/themes/color/orange.css",
    yellow: "/assets/css/themes/color/yellow.css",
    green: "/assets/css/themes/color/green.css",
    turquoise: "/assets/css/themes/color/turquoise.css",
    blue: "/assets/css/themes/color/blue.css",
    purple: "/assets/css/themes/color/purple.css",
    pink: "/assets/css/themes/color/pink.css",
    pastelRed: "/assets/css/themes/pastel/red.css",
    pastelOrange: "/assets/css/themes/pastel/orange.css",
    pastelYellow: "/assets/css/themes/pastel/yellow.css",
    pastelGreen: "/assets/css/themes/pastel/green.css",
    pastelTurquoise: "/assets/css/themes/pastel/turquoise.css",
    pastelBlue: "/assets/css/themes/pastel/blue.css",
    pastelPurple: "/assets/css/themes/pastel/purple.css",
    pastelPink: "/assets/css/themes/pastel/pink.css",
    mocha: "/assets/css/themes/catppuccin/mocha.css",
    macchiato: "/assets/css/themes/catppuccin/macchiato.css",
    frappe: "/assets/css/themes/catppuccin/frappe.css",
    latte: "/assets/css/themes/catppuccin/latte.css",
  };

  const legacyThemes = {
    d: "default",
    oled: "black",
    oneDark: "midnight",
    tokyoNight: "tokyo",
    nord: "arctic",
    everforest: "forest",
    rosePine: "rose",
    gruvbox: "retro",
    monokai: "neon",
    solarized: "ocean",
    Inverted: "light",
    gruvboxLight: "cream",
    solarizedLight: "parchment",
    colorRed: "red",
    colorOrange: "orange",
    colorYellow: "yellow",
    colorGreen: "green",
    colorTurquoise: "turquoise",
    colorBlue: "blue",
    colorPurple: "purple",
    colorPink: "pink",
    catppuccinMocha: "mocha",
    catppuccinMacchiato: "macchiato",
    catppuccinFrappe: "frappe",
    catppuccinLatte: "latte",
  };

  let themeid = store.get("theme");
  if (Object.hasOwn(legacyThemes, themeid)) {
    themeid = legacyThemes[themeid];
    store.set("theme", themeid);
  }

  function applyTheme(themeId) {
    let themeLink = document.getElementById("active-theme");
    let customThemeStyle = document.getElementById("active-custom-theme");

    if (themes[themeId]) {
      if (!themeLink) {
        themeLink = document.createElement("link");
        themeLink.id = "active-theme";
        themeLink.rel = "stylesheet";
        document.head.appendChild(themeLink);
      }
      themeLink.href = themes[themeId];
      customThemeStyle?.remove();
    } else {
      themeLink?.remove();
      const customThemeCss = store.getRaw(`t${themeId}`);
      if (customThemeCss) {
        if (!customThemeStyle) {
          customThemeStyle = document.createElement("style");
          customThemeStyle.id = "active-custom-theme";
          document.head.appendChild(customThemeStyle);
        }
        customThemeStyle.textContent = customThemeCss;
      } else {
        customThemeStyle?.remove();
      }
    }

    const isPastelTheme = String(themeId).startsWith("pastel");
    const isLightTheme = ["light", "cream", "parchment", "latte"].includes(themeId);
    const navLogo = document.getElementById("nav-logo");
    if (navLogo) {
      navLogo.src = isPastelTheme || !isLightTheme ? "/assets/media/favicon/main.png" : "/assets/media/favicon/main-inverted.png";
    }
  }

  window.applyTheme = applyTheme;
  applyTheme(themeid);

  const PROXY_KEY = "proxy";
  const ALLOWED = ["uv", "sj"];
  const DEFAULT = "sj";

  function initProxy() {
    const current = store.get(PROXY_KEY);
    if (current === null) {
      store.set(PROXY_KEY, DEFAULT);
      return DEFAULT;
    }
    if (ALLOWED.includes(current)) {
      return current;
    }
    store.set(PROXY_KEY, DEFAULT);
    return DEFAULT;
  }

  window.resolveProxyChoice = initProxy;
  window.resolveProxyChoice();
})();

for (const cloakKey of ["name", "CustomName"]) {
  if (store.get(cloakKey) === "Home") store.set(cloakKey, "Нome");
}

// Background library. Stored preferences hold the key, not the path, so the build can randomise asset paths.
window.BACKGROUND_LIBRARY = {
  "anime-tokyo-night": { label: "Anime Tokyo Night", url: "/assets/media/background/anime-tokyo-night.webp" },
  "anime-sakura-sunset": { label: "Anime Sakura Sunset", url: "/assets/media/background/anime-sakura-sunset.webp" },
  "anime-starry-lighthouse": { label: "Anime Starry Coast", url: "/assets/media/background/anime-starry-lighthouse.webp" },
  "anime-aurora-peaks": { label: "Anime Aurora Peaks", url: "/assets/media/background/anime-aurora-peaks.webp" },
  "v5-wallpaper": { label: "V5 Wallpaper", url: "/assets/media/background/v5-wallpaper.webp" },
  "v5-inverted": { label: "V5 Inverted", url: "/assets/media/background/v5-inverted.webp" },
  "minecraft-aesthetic": { label: "Aesthetic", url: "/assets/media/background/minecraft-aesthetic.webp" },
  "minecraft-ancient-city": { label: "Ancient City", url: "/assets/media/background/minecraft-ancient-city.webp" },
  "minecraft-bees": { label: "Bees", url: "/assets/media/background/minecraft-bees.webp" },
  "minecraft-birch-with-rainbow": { label: "Birch with Rainbow", url: "/assets/media/background/minecraft-birch-with-rainbow.webp" },
  "minecraft-blue-night": { label: "Blue Night", url: "/assets/media/background/minecraft-blue-night.webp" },
  "minecraft-cathedral": { label: "Cathedral", url: "/assets/media/background/minecraft-cathedral.webp" },
  "minecraft-cave-flowers": { label: "Cave Flowers", url: "/assets/media/background/minecraft-cave-flowers.webp" },
  "minecraft-cave-v2": { label: "Cave V2", url: "/assets/media/background/minecraft-cave-v2.webp" },
  "minecraft-cave": { label: "Cave", url: "/assets/media/background/minecraft-cave.webp" },
  "minecraft-cherry-blossom-sunrise": { label: "Cherry Blossom Sunrise", url: "/assets/media/background/minecraft-cherry-blossom-sunrise.webp" },
  "minecraft-cherry-with-sheep": { label: "Cherry with Sheep", url: "/assets/media/background/minecraft-cherry-with-sheep.webp" },
  "minecraft-dappled-forest": { label: "Dappled Forest", url: "/assets/media/background/minecraft-dappled-forest.webp" },
  "minecraft-desert-fog": { label: "Desert Fog", url: "/assets/media/background/minecraft-desert-fog.webp" },
  "minecraft-desert": { label: "Desert", url: "/assets/media/background/minecraft-desert.webp" },
  "minecraft-dock": { label: "Dock", url: "/assets/media/background/minecraft-dock.webp" },
  "minecraft-end": { label: "The End", url: "/assets/media/background/minecraft-end.webp" },
  "minecraft-firefly-bush": { label: "Firefly Bush", url: "/assets/media/background/minecraft-firefly-bush.webp" },
  "minecraft-frozen-ocean": { label: "Frozen Ocean", url: "/assets/media/background/minecraft-frozen-ocean.webp" },
  "minecraft-gloomy": { label: "Gloomy", url: "/assets/media/background/minecraft-gloomy.webp" },
  "minecraft-golden-hour": { label: "Golden Hour", url: "/assets/media/background/minecraft-golden-hour.webp" },
  "minecraft-house": { label: "House", url: "/assets/media/background/minecraft-house.webp" },
  "minecraft-ice-spikes-sunset": { label: "Ice Spikes Sunset", url: "/assets/media/background/minecraft-ice-spikes-sunset.webp" },
  "minecraft-jungle": { label: "Jungle", url: "/assets/media/background/minecraft-jungle.webp" },
  "minecraft-lukewarm-ocean": { label: "Lukewarm Ocean", url: "/assets/media/background/minecraft-lukewarm-ocean.webp" },
  "minecraft-lush-cave-v2": { label: "Lush Cave V2", url: "/assets/media/background/minecraft-lush-cave-v2.webp" },
  "minecraft-lush-cave-v3": { label: "Lush Cave V3", url: "/assets/media/background/minecraft-lush-cave-v3.webp" },
  "minecraft-lush-cave": { label: "Lush Cave", url: "/assets/media/background/minecraft-lush-cave.webp" },
  "minecraft-mangrove-swamp": { label: "Mangrove Swamp", url: "/assets/media/background/minecraft-mangrove-swamp.webp" },
  "minecraft-nether-crimson-forest": { label: "Nether Crimson Forest", url: "/assets/media/background/minecraft-nether-crimson-forest.webp" },
  "minecraft-nether-warped-forest": { label: "Nether Warped Forest", url: "/assets/media/background/minecraft-nether-warped-forest.webp" },
  "minecraft-night-desert-village": { label: "Night Desert Village", url: "/assets/media/background/minecraft-night-desert-village.webp" },
  "minecraft-night-mountain": { label: "Night Mountain", url: "/assets/media/background/minecraft-night-mountain.webp" },
  "minecraft-night-scary": { label: "Night Scary", url: "/assets/media/background/minecraft-night-scary.webp" },
  "minecraft-night": { label: "Night", url: "/assets/media/background/minecraft-night.webp" },
  "minecraft-pale-garden": { label: "Pale Garden", url: "/assets/media/background/minecraft-pale-garden.webp" },
  "minecraft-plains-lake": { label: "Plains Lake", url: "/assets/media/background/minecraft-plains-lake.webp" },
  "minecraft-plains": { label: "Plains", url: "/assets/media/background/minecraft-plains.webp" },
  "minecraft-rainy-plains": { label: "Rainy Plains", url: "/assets/media/background/minecraft-rainy-plains.webp" },
  "minecraft-realistic": { label: "Realistic", url: "/assets/media/background/minecraft-realistic.webp" },
  "minecraft-savannah-shores": { label: "Savannah Shores", url: "/assets/media/background/minecraft-savannah-shores.webp" },
  "minecraft-savannah": { label: "Savannah", url: "/assets/media/background/minecraft-savannah.webp" },
  "minecraft-ships": { label: "Ships", url: "/assets/media/background/minecraft-ships.webp" },
  "minecraft-snowy-mountain-cloudy": { label: "Snowy Mountain Cloudy", url: "/assets/media/background/minecraft-snowy-mountain-cloudy.webp" },
  "minecraft-snowy-mountains": { label: "Snowy Mountains", url: "/assets/media/background/minecraft-snowy-mountains.webp" },
  "minecraft-spruce-forest": { label: "Spruce Forest", url: "/assets/media/background/minecraft-spruce-forest.webp" },
  "minecraft-spruce-realistic": { label: "Realistic Spruce", url: "/assets/media/background/minecraft-spruce-realistic.webp" },
  "minecraft-swamp-green-fog": { label: "Swamp Green Fog", url: "/assets/media/background/minecraft-swamp-green-fog.webp" },
  "minecraft-swamp-sunrise": { label: "Swamp Sunrise", url: "/assets/media/background/minecraft-swamp-sunrise.webp" },
  "minecraft-swamp-sunset": { label: "Swamp Sunset", url: "/assets/media/background/minecraft-swamp-sunset.webp" },
  "minecraft-swamp": { label: "Swamp", url: "/assets/media/background/minecraft-swamp.webp" },
  "minecraft-town-v2": { label: "Town V2", url: "/assets/media/background/minecraft-town-v2.webp" },
  "minecraft-town": { label: "Town", url: "/assets/media/background/minecraft-town.webp" },
  "minecraft-underwater-foggy": { label: "Underwater Foggy", url: "/assets/media/background/minecraft-underwater-foggy.webp" },
  "minecraft-underwater-v2": { label: "Underwater V2", url: "/assets/media/background/minecraft-underwater-v2.webp" },
  "minecraft-underwater": { label: "Underwater", url: "/assets/media/background/minecraft-underwater.webp" },
  "minecraft-village": { label: "Village", url: "/assets/media/background/minecraft-village.webp" },
  "minecraft-wheat-mountain": { label: "Wheat Mountain", url: "/assets/media/background/minecraft-wheat-mountain.webp" },
};

window.backgroundUrlFor = key => (key && window.BACKGROUND_LIBRARY[key]?.url) || "";

Object.defineProperty(window, "isInTabMode", { get: () => Boolean(document.getElementById("frame-container")) });

function inShell() {
  return document.body?.dataset.shell === "true";
}

let shellFrame = null;

function isFramed() {
  try {
    return window.top !== window.self;
  } catch {
    return true;
  }
}

function shellEnabled() {
  try {
    return window.store?.get("shell") === "true";
  } catch {
    return false;
  }
}

if (!isFramed() && shellEnabled() && location.pathname !== "/") {
  window.shellRedirecting = true;
  location.replace("/");
}

function applyShell() {
  if (isFramed() || !document.body) return;
  const enabled = shellEnabled();
  if (enabled && location.pathname !== "/") {
    window.shellRedirecting = true;
    location.replace("/");
    return;
  }
  if (enabled && !shellFrame) {
    shellFrame = document.createElement("iframe");
    shellFrame.src = "/";
    shellFrame.setAttribute("style", "position:fixed;top:0;left:0;width:100vw;height:100vh;border:0;margin:0;z-index:2147483647");
    document.body.dataset.shell = "true";
    document.body.appendChild(shellFrame);
  } else if (!enabled && shellFrame) {
    shellFrame.remove();
    shellFrame = null;
    delete document.body.dataset.shell;
  }
}
window.applyShell = applyShell;
document.addEventListener("DOMContentLoaded", applyShell);
window.addEventListener("storage", event => {
  if (event.key === "cfg" || event.key === null) applyShell();
});

function reconstructSafeUrl(raw) {
  if (!raw || typeof raw !== "string") return null;
  try {
    const parsed = new URL(raw);
    if (parsed.protocol === "data:") return /^data:image\/(?!svg)/i.test(raw) ? parsed.href : null;
    return ["https:", "http:"].includes(parsed.protocol) ? parsed.href : null;
  } catch {
    return /^(?!\/\/)[\w\-./~%]+$/.test(raw) ? raw : null;
  }
}

function reconstructNavigationUrl(raw) {
  const text = typeof raw === "string" ? raw.trim() : "";
  if (!text) return null;
  if (text.startsWith("/") && !text.startsWith("//")) return text;
  try {
    const parsed = new URL(/^[a-z][a-z0-9+.-]*:/i.test(text) ? text : `https://${text}`);
    return parsed.protocol === "https:" || parsed.protocol === "http:" ? parsed.href : null;
  } catch {
    return null;
  }
}

function absoluteUrl(raw) {
  try {
    return new URL(raw, location.href).href;
  } catch {
    return raw;
  }
}

const titleHomoglyphs = {
  a: "а",
  c: "с",
  e: "е",
  i: "і",
  j: "ј",
  o: "о",
  p: "р",
  s: "ѕ",
  x: "х",
  y: "у",
  A: "А",
  B: "В",
  C: "С",
  E: "Е",
  H: "Н",
  I: "І",
  J: "Ј",
  K: "К",
  M: "М",
  O: "О",
  P: "Р",
  S: "Ѕ",
  T: "Т",
  X: "Х",
  Y: "Ү",
};

const keywordLookalikes = {
  ...titleHomoglyphs,
  u: "ս",
  U: "Ս",
  r: "ր",
  R: "Ր",
  l: "Ӏ",
  L: "Ӏ",
};

const triggerTokens = ["ultraviolet", "scramjet", "baremux", "libcurl", "unblock", "proxy", "epoxy", "wisp", "bare", "enter", "url"];

function laceTitle(text, homoglyphs = true) {
  const points = Array.from(text || "");
  const lower = points
    .map(p => {
      const l = p.toLowerCase();
      return [...l].length === 1 ? l : p;
    })
    .join("");
  const keywordGlyph = new Map();
  for (const tok of triggerTokens) {
    let from = 0;
    for (let idx = lower.indexOf(tok, from); idx !== -1; idx = lower.indexOf(tok, from)) {
      from = idx + 1;
      for (let j = 0; j < tok.length; j++) {
        const glyph = keywordLookalikes[points[idx + j]];
        if (glyph) {
          keywordGlyph.set(idx + j, glyph);
          break;
        }
      }
    }
  }
  let out = "";
  for (let i = 0; i < points.length; i++) {
    if (keywordGlyph.has(i)) {
      out += keywordGlyph.get(i);
      continue;
    }
    const swap = homoglyphs && titleHomoglyphs[points[i]] && Math.random() < 0.5;
    out += swap ? titleHomoglyphs[points[i]] : points[i];
  }
  return out;
}
window.laceTitle = laceTitle;

const NAV_HOMOGLYPHS = { a: "а", c: "с", e: "е", i: "і", k: "к", m: "м", o: "о", p: "р", s: "ѕ", t: "т", x: "х", y: "у" };

function obfuscateNav(text) {
  return [...text]
    .map(ch => {
      const glyph = NAV_HOMOGLYPHS[ch.toLowerCase()];
      return glyph && Math.random() < 0.6 ? glyph : ch;
    })
    .join("");
}

document.addEventListener("DOMContentLoaded", () => {


  const isOsWindow = (() => {
    try {
      if (new URLSearchParams(window.location.search).get("os") === "1") return true;
      return window.self !== window.top && window.parent?.document?.body?.classList?.contains("os-body");
    } catch {
      return false;
    }
  })();

  if (isOsWindow && document.body) {
    document.body.classList.add("in-os-win");
    const existingNav = document.querySelector(".nav-bar");
    if (existingNav) existingNav.style.display = "none";
  }

  const nav = document.querySelector(".nav-bar");

  if (nav && !isOsWindow) {
    const html = `
      <div id="icon-container">
        <a class="nh-brand" href="/home">
          <span class="nh-logo-orb" aria-hidden="true">
            <svg viewBox="0 0 36 36" width="36" height="36" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="nhOrbGrad" x1="4" y1="4" x2="32" y2="32" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stop-color="#00e5ff"/>
                  <stop offset="55%" stop-color="#38bdf8"/>
                  <stop offset="100%" stop-color="#818cf8"/>
                </linearGradient>
                <radialGradient id="nhCoreGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stop-color="#00e5ff" stop-opacity="0.35"/>
                  <stop offset="100%" stop-color="#00e5ff" stop-opacity="0"/>
                </radialGradient>
              </defs>
              <circle cx="18" cy="18" r="16" fill="url(#nhCoreGlow)"/>
              <g class="nh-orb-rings">
                <ellipse cx="18" cy="18" rx="14.5" ry="6.2" transform="rotate(-32 18 18)" stroke="url(#nhOrbGrad)" stroke-width="1.5" stroke-opacity="0.9"/>
                <ellipse cx="18" cy="18" rx="14.5" ry="6.2" transform="rotate(32 18 18)" stroke="url(#nhOrbGrad)" stroke-width="1.5" stroke-opacity="0.65"/>
                <circle cx="29.5" cy="11" r="1.7" fill="#e0f2fe"/>
              </g>
              <text x="18" y="21.5" text-anchor="middle" fill="#f8fafc" font-family="Inter,system-ui,sans-serif" font-size="11.5" font-weight="900" letter-spacing="-0.4">H<tspan dy="2" font-size="8" fill="#38bdf8">2</tspan></text>
            </svg>
          </span>
          <span class="nh-brand-text">Hydrogen</span>
        </a>
      </div>
      <div class="nav-bar-right">
        <a class="navbar-link" href="/./games"><i class="fa-solid fa-gamepad navbar-icon"></i><span>${obfuscateNav("Games")}</span></a>
        <a class="navbar-link" href="/./apps"><i class="fa-solid fa-border-all navbar-icon"></i><span>${obfuscateNav("Apps")}</span></a>
        <a class="navbar-link" href="/./chat"><i class="fa-solid fa-comments navbar-icon"></i><span>${obfuscateNav("Chat")}</span></a>
        <a class="navbar-link" href="/./ai"><i class="fa-solid fa-wand-magic-sparkles navbar-icon"></i><span>${obfuscateNav("AI")}</span></a>
        <a class="navbar-link" href="/./settings"><i class="fa-solid fa-gear navbar-icon settings-icon"></i><span>${obfuscateNav("Settings")}</span></a>
        <button type="button" id="nh-cmd-btn" class="navbar-link nh-nav-btn" title="Command Palette (Ctrl+K)"><i class="fa-solid fa-terminal"></i><span>⌘K</span></button>
        <button type="button" id="nh-theme-btn" class="navbar-link nh-nav-btn" title="Themes & Quick Settings"><i class="fa-solid fa-palette"></i><span>Themes</span></button>
        <button type="button" id="nh-term-btn" class="navbar-link nh-nav-btn" title="Hydrogen Terminal (Alt+T)"><i class="fa-solid fa-code"></i></button>
        <button type="button" id="nh-fs-btn" class="navbar-link nh-nav-btn" title="Toggle Fullscreen"><i class="fa-solid fa-expand"></i></button>
        <button type="button" id="nh-lock-btn" class="navbar-link nh-nav-btn nh-lock-btn" title="Lock Back to Calculator"><i class="fa-solid fa-calculator"></i><span>Lock</span></button>
      </div>`;
    nav.innerHTML = html;
  }

  // Favicon and Name Logic.
  const icon = document.getElementById("tab-favicon");
  const title = document.getElementById("page-title");
  const defaultTitle = title?.textContent ?? "";
  const defaultIcon = icon?.getAttribute("href") ?? "";
  function applyCloak() {
    const cloakName = store.get("CustomName") || store.get("name");
    const cloakIcon = store.get("CustomIcon") || store.get("icon");
    if (title) title.textContent = laceTitle(cloakName || defaultTitle);
    const safeIcon = cloakIcon ? reconstructSafeUrl(cloakIcon) : null;
    if (icon) icon.setAttribute("href", safeIcon || defaultIcon);
  }
  applyCloak();
  if (inShell()) window.addEventListener("storage", applyCloak);

  const DEFAULT_PANIC_KEYS = ["`"];
  const DEFAULT_PANIC_LINK = "https://classroom.google.com/";

  let panicKeysRaw;
  let panicKeys = DEFAULT_PANIC_KEYS;
  function currentPanicKeys() {
    const raw = store.get("eventKey");
    if (raw !== panicKeysRaw) {
      panicKeysRaw = raw;
      let parsed = null;
      try {
        parsed = JSON.parse(raw);
      } catch {
        parsed = null;
      }
      panicKeys = Array.isArray(parsed) && parsed.length ? parsed : DEFAULT_PANIC_KEYS;
    }
    return panicKeys;
  }

  function currentPanicLink() {
    return reconstructNavigationUrl(store.get("pLink")) ?? DEFAULT_PANIC_LINK;
  }

  const panicAnchor = document.createElement("a");
  panicAnchor.style.display = "none";
  document.body.appendChild(panicAnchor);

  let pressedKeys = [];
  document.addEventListener("keydown", event => {
    const keys = currentPanicKeys();
    pressedKeys.push(event.key);
    if (pressedKeys.length > keys.length) pressedKeys = pressedKeys.slice(-keys.length);
    if (pressedKeys.length === keys.length && keys.every((key, i) => key === pressedKeys[i])) {
      panicAnchor.href = currentPanicLink();
      panicAnchor.target = "_top";
      panicAnchor.click();
      pressedKeys = [];
    }
  });

  const savedBackgroundImage = store.get("backgroundImage");
  const isTabsPage = Boolean(document.getElementById("frame-container"));
  const storedMode = store.get("backgroundMode");
  const legacyCustom = storedMode === "custom" || (!storedMode && savedBackgroundImage && savedBackgroundImage !== "none");
  const backgroundMode = legacyCustom ? "default" : storedMode || (savedBackgroundImage === "none" ? "none" : "gradient");
  if (store.get("backgroundImageMode") == null) store.set("backgroundImageMode", "all");
  if (store.get("backgroundKey") == null) store.set("backgroundKey", "minecraft-blue-night");
  const storedImageMode = store.get("backgroundImageMode");
  const imageMode = legacyCustom || storedImageMode === "custom" ? "custom" : storedImageMode === "all" ? "all" : "none";
  const backgroundBlur = Math.max(0, Math.min(100, Number(store.get("backgroundBlur")) || 0));
  document.body.style.setProperty("--background-blur", backgroundBlur);

  if (backgroundMode === "gradient") {
    document.body.dataset.background = "gradient";
    document.body.dataset.gradient = store.get("gradientStyle") || "multi";
  } else if (backgroundMode === "none") {
    document.body.dataset.background = "solid";
  }

  const libraryBackground = imageMode === "all" ? backgroundUrlFor(store.get("backgroundKey")) : "";
  if (!isTabsPage && ((imageMode === "custom" && savedBackgroundImage && savedBackgroundImage !== "none") || libraryBackground)) {
    const safeBackground = libraryBackground || reconstructSafeUrl(savedBackgroundImage);
    if (safeBackground) {
      document.body.dataset.customBackground = "true";
      document.body.style.setProperty("--custom-background-image", `url('${safeBackground}')`);
    }
  }

  if (!inShell() && !document.querySelector('script[src="/assets/js/particles.js"]')) {
    const particleScript = document.createElement("script");
    particleScript.src = "/assets/js/particles.js";
    document.head.appendChild(particleScript);
  }

  // Pointer Effects — cursor.js is only loaded when an effect is active
  const CURSOR_EFFECTS = [
    "rainbow-stars",
    "white-orbs",
    "rainbow-trail",
    "blue-orbs-trail",
    "blue-orbs-cursor",
    "the-sims",
    "curly-cursor",
    "rainbow-ribbon",
    "fairy-dust",
    "echo-trail",
    "chasing-cursors",
    "dot-trail",
    "bubble-trail",
    "snowflake-trail",
    "afterglow",
    "magnetic-trail",
    "magnetic-cursor",
    "color-trail",
    "falling-stars",
    "tubes-trail",
    "pixel-cursor",
    "pixel-trail",
    "pixel-reveal",
    "drawing-trail",
    "tidal-trail",
    "fluid-trail",
    "particle-dots",
    "spring-cursor",
    "inverted-cursor",
    "spotlight-cursor",
    "spring-squash",
  ];

  function anyCursorEffectActive() {
    const activePointer = store.get("pointer");
    const activeTrail = store.get("pointerTrail") || (activePointer === "blue-orbs" || store.get("pointerCustom") === "blue-orbs" ? "blue-orbs-trail" : CURSOR_EFFECTS.includes(activePointer) ? activePointer : "default");
    const activeCustom = store.get("pointerCustom") || "default";
    const activeClickEffect = store.get("pointerClickEffect") || "none";
    const idlePointerMotion = store.get("pointerIdleMotion") === "true";
    return CURSOR_EFFECTS.includes(activeTrail) || CURSOR_EFFECTS.includes(activeCustom) || CURSOR_EFFECTS.includes(activeClickEffect) || idlePointerMotion;
  }

  let cursorScriptLoad = null;
  function loadCursorScript() {
    if (inShell()) return Promise.resolve();
    if (!cursorScriptLoad) {
      cursorScriptLoad = new Promise((resolve, reject) => {
        const cursorScript = document.createElement("script");
        cursorScript.src = "/assets/js/cursor.js";
        cursorScript.onload = resolve;
        cursorScript.onerror = reject;
        document.head.appendChild(cursorScript);
      });
    }
    return cursorScriptLoad;
  }

  window.applyCursorEffects = () => {
    if (!anyCursorEffectActive()) {
      window.destroyCursorEffects?.();
      return Promise.resolve();
    }
    return loadCursorScript()
      .then(() => window.refreshCursorEffects())
      .catch(() => {});
  };

  window.applyCursorEffects();
});

document.addEventListener('DOMContentLoaded', () => {
// --- Noah's Hub Themes, Starfield & Quick Settings ---
(() => {
  const HUB_THEMES = [
    { id: "hydrogen", name: "Hydrogen Core", accent: "#00e5ff", bg: "radial-gradient(circle at 20% 20%, #0b1e3b 0%, #050918 60%, #02040a 100%)" },
    { id: "cosmic", name: "Cosmic Cyan", accent: "#38bdf8", bg: "radial-gradient(circle at 20% 20%, #0f172a 0%, #05070e 60%, #020308 100%)" },
    { id: "violet", name: "Shadow Violet", accent: "#a855f7", bg: "radial-gradient(circle at 25% 20%, #1e1035 0%, #090514 60%, #04020a 100%)" },
    { id: "crimson", name: "Crimson Inferno", accent: "#f43f5e", bg: "radial-gradient(circle at 20% 20%, #2a0a14 0%, #0d0407 60%, #050203 100%)" },
    { id: "emerald", name: "Emerald Matrix", accent: "#34d399", bg: "radial-gradient(circle at 20% 20%, #042f2e 0%, #021210 60%, #010807 100%)" },
    { id: "sakura", name: "Sakura Night", accent: "#f472b6", bg: "radial-gradient(circle at 25% 20%, #2d1024 0%, #11060e 60%, #080306 100%)" },
    { id: "gold", name: "Solar Gold", accent: "#facc15", bg: "radial-gradient(circle at 20% 20%, #271f07 0%, #0c0a04 60%, #050402 100%)" },
    { id: "arctic", name: "Arctic Frost", accent: "#7dd3fc", bg: "radial-gradient(circle at 20% 20%, #0c2438 0%, #05101a 60%, #02080e 100%)" },
    { id: "sunset", name: "Sunset Synth", accent: "#fb923c", bg: "radial-gradient(circle at 25% 20%, #3b1224 0%, #14081c 60%, #07030c 100%)" },
    { id: "midnight", name: "Midnight Void", accent: "#e2e8f0", bg: "radial-gradient(circle at 50% 50%, #09090b 0%, #000000 100%)" },
    { id: "rgb", name: "RGB Gamer", accent: "#22d3ee", bg: "radial-gradient(circle at 20% 20%, #0f172a 0%, #05070e 60%, #020308 100%)" },
  ];

  const CLOAK_PRESETS = [
    { name: "Drive", title: "My Drive - Google Drive", icon: "https://ssl.gstatic.com/docs/doclist/images/drive_2022q3_32dp.png" },
    { name: "Classroom", title: "Classes", icon: "https://ssl.gstatic.com/classroom/favicon.png" },
    { name: "Desmos", title: "Desmos | Graphing Calculator", icon: "https://www.desmos.com/assets/img/apps/graphing/favicon.ico" },
    { name: "Docs", title: "Google Docs", icon: "https://ssl.gstatic.com/docs/documents/images/kix-favicon7.ico" },
    { name: "Khan", title: "Dashboard | Khan Academy", icon: "https://www.khanacademy.org/favicon.ico" },
  ];

  function applyHubTheme(id) {
    const t = HUB_THEMES.find((x) => x.id === id) || HUB_THEMES[0];
    localStorage.setItem("nh-theme", t.id);
    document.documentElement.setAttribute("data-hub-theme", t.id);
    document.documentElement.style.setProperty("--nh-accent", t.accent);
    document.documentElement.style.setProperty("--nh-bg", t.bg);
  }

  function applyBlur(lvl) {
    localStorage.setItem("nh-blur", lvl);
    const px = lvl === "low" ? "8px" : lvl === "ultra" ? "26px" : "18px";
    document.documentElement.style.setProperty("--nh-blur", px);
  }

  applyHubTheme(localStorage.getItem("nh-theme") || "hydrogen");
  applyBlur(localStorage.getItem("nh-blur") || "medium");

  // Cosmic VFX Engine (Constellations, Shooting Stars, Fireflies, Matrix, Click Shockwaves)
  const canvas = document.createElement("canvas");
  canvas.id = "nh-starfield";
  document.body.prepend(canvas);
  const ctx = canvas.getContext("2d");
  let vfxMode = localStorage.getItem("nh-vfx") || "constellation";
  if (localStorage.getItem("nh-stars") === "0" && !localStorage.getItem("nh-vfx")) vfxMode = "off";

  let stars = [], meteors = [], ripples = [], matrixCols = [];
  let mouse = { x: -9999, y: -9999 };

  window.addEventListener("pointermove", (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  }, { passive: true });

  window.addEventListener("pointerdown", (e) => {
    if (vfxMode === "off") return;
    const accent = getComputedStyle(document.documentElement).getPropertyValue("--nh-accent").trim() || "#38bdf8";
    ripples.push({ x: e.clientX, y: e.clientY, r: 4, alpha: 0.75, color: accent });
  }, { passive: true });

  function resizeStars() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    stars = Array.from({ length: 85 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.9 + 0.5,
      vx: (Math.random() - 0.5) * 0.3,
      vy: -(Math.random() * 0.35 + 0.08),
      a: Math.random() * 0.65 + 0.25,
      phase: Math.random() * Math.PI * 2,
    }));
    const cols = Math.floor(canvas.width / 22);
    matrixCols = Array.from({ length: cols }, () => Math.random() * canvas.height);
  }
  resizeStars();
  window.addEventListener("resize", resizeStars);

  function spawnMeteor() {
    if (meteors.length > 4) return;
    meteors.push({
      x: Math.random() * canvas.width * 1.2,
      y: -20,
      vx: -(Math.random() * 6 + 7),
      vy: Math.random() * 4 + 5,
      len: Math.random() * 90 + 60,
      alpha: 1,
    });
  }

  function drawStars() {
    const accent = getComputedStyle(document.documentElement).getPropertyValue("--nh-accent").trim() || "#38bdf8";

    if (vfxMode === "matrix") {
      ctx.fillStyle = "rgba(2, 6, 18, 0.16)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = accent;
      ctx.font = "14px monospace";
      for (let i = 0; i < matrixCols.length; i++) {
        const ch = String.fromCharCode(0x30A0 + Math.floor(Math.random() * 96));
        ctx.fillText(ch, i * 22, matrixCols[i]);
        if (matrixCols[i] > canvas.height && Math.random() > 0.975) matrixCols[i] = 0;
        else matrixCols[i] += 16;
      }
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }

    if (vfxMode === "constellation" || vfxMode === "meteor") {
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        s.x += s.vx;
        s.y += s.vy;
        s.phase += 0.03;
        if (s.y < -5) { s.y = canvas.height + 5; s.x = Math.random() * canvas.width; }
        if (s.x < -5) s.x = canvas.width + 5;
        if (s.x > canvas.width + 5) s.x = -5;

        const tw = s.a * (0.7 + 0.3 * Math.sin(s.phase));
        ctx.fillStyle = `rgba(255,255,255,${tw})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();

        if (vfxMode === "constellation") {
          const mdx = s.x - mouse.x, mdy = s.y - mouse.y;
          const mdist = Math.hypot(mdx, mdy);
          if (mdist < 145) {
            ctx.strokeStyle = accent;
            ctx.globalAlpha = (1 - mdist / 145) * 0.48;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(s.x, s.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
            ctx.globalAlpha = 1;
          }
          for (let j = i + 1; j < stars.length; j++) {
            const s2 = stars[j];
            const dist = Math.hypot(s.x - s2.x, s.y - s2.y);
            if (dist < 105) {
              ctx.strokeStyle = `rgba(255,255,255,${(1 - dist / 105) * 0.14})`;
              ctx.lineWidth = 0.7;
              ctx.beginPath();
              ctx.moveTo(s.x, s.y);
              ctx.lineTo(s2.x, s2.y);
              ctx.stroke();
            }
          }
        }
      }

      const meteorChance = vfxMode === "meteor" ? 0.07 : 0.014;
      if (Math.random() < meteorChance) spawnMeteor();

      for (let i = meteors.length - 1; i >= 0; i--) {
        const m = meteors[i];
        m.x += m.vx;
        m.y += m.vy;
        m.alpha -= 0.015;
        if (m.alpha <= 0) { meteors.splice(i, 1); continue; }
        const grad = ctx.createLinearGradient(m.x, m.y, m.x - m.vx * 6, m.y - m.vy * 6);
        grad.addColorStop(0, "#ffffff");
        grad.addColorStop(0.3, accent);
        grad.addColorStop(1, "transparent");
        ctx.save();
        ctx.globalAlpha = m.alpha;
        ctx.strokeStyle = grad;
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(m.x, m.y);
        ctx.lineTo(m.x - m.vx * 6, m.y - m.vy * 6);
        ctx.stroke();
        ctx.restore();
      }
    }

    // Click shockwave ripples
    for (let i = ripples.length - 1; i >= 0; i--) {
      const rp = ripples[i];
      rp.r += 4.2;
      rp.alpha -= 0.025;
      if (rp.alpha <= 0) { ripples.splice(i, 1); continue; }
      ctx.save();
      ctx.globalAlpha = rp.alpha;
      ctx.strokeStyle = rp.color;
      ctx.lineWidth = 2;
      ctx.shadowBlur = 14;
      ctx.shadowColor = rp.color;
      ctx.beginPath();
      ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    requestAnimationFrame(drawStars);
  }
  drawStars();

  // Ambient Space Synth
  let synthNodes = null;
  function toggleSynth(on) {
    if (on && !synthNodes) {
      try {
        const ac = new (window.AudioContext || window.webkitAudioContext)();
        const gain = ac.createGain();
        gain.gain.value = 0.035;
        gain.connect(ac.destination);
        const osc1 = ac.createOscillator();
        const osc2 = ac.createOscillator();
        osc1.type = "sine"; osc1.frequency.value = 110;
        osc2.type = "triangle"; osc2.frequency.value = 164.81;
        osc1.connect(gain); osc2.connect(gain);
        osc1.start(); osc2.start();
        synthNodes = { ac, osc1, osc2 };
      } catch {}
    } else if (!on && synthNodes) {
      try { synthNodes.osc1.stop(); synthNodes.osc2.stop(); synthNodes.ac.close(); } catch {}
      synthNodes = null;
    }
  }

  // Drawer UI
  const drawer = document.createElement("div");
  drawer.id = "nh-drawer";
  drawer.className = "nh-drawer hidden";
  drawer.innerHTML = `
    <div class="nh-drawer-head">
      <strong>⚛️ Hydrogen Studio</strong>
      <button type="button" id="nh-drawer-close" class="nh-close-btn">✕</button>
    </div>
    <div class="nh-sec-label">Themes</div>
    <div class="nh-theme-grid" id="nh-theme-grid"></div>
    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
      <span style="font-size:12px;color:#cbd5e1;font-weight:600;">Custom Accent</span>
      <input type="color" id="nh-custom-accent" value="#00e5ff" style="width:42px;height:26px;border:none;border-radius:8px;background:transparent;cursor:pointer;">
    </div>
    <div class="nh-sec-label">Visuals & Audio</div>
    <div class="nh-row-btns">
      <button type="button" id="nh-toggle-stars" class="nh-pill">🌌 VFX: ${vfxMode}</button>
      <button type="button" id="nh-blue-night-btn" class="nh-pill">🌃 Blue Night BG</button>
      <button type="button" id="nh-toggle-synth" class="nh-pill">🎵 Space Hum: OFF</button>
      <button type="button" id="nh-toggle-cursor" class="nh-pill">✨ Cursor Glow: ON</button>
      <button type="button" id="nh-toggle-beat" class="nh-pill">🥁 Chill Beat: OFF</button>
      <button type="button" id="nh-toggle-keys" class="nh-pill">⌨️ Mech Keys: OFF</button>
    </div>
    <div class="nh-sec-label">Glass Blur</div>
    <div class="nh-row-btns">
      <button type="button" class="nh-pill" data-blur="low">Soft</button>
      <button type="button" class="nh-pill" data-blur="medium">Medium</button>
      <button type="button" class="nh-pill" data-blur="ultra">Ultra</button>
    </div>
    <div class="nh-sec-label">Wallpaper Brightness</div>
    <input type="range" id="nh-bg-dim" min="0.2" max="1.2" step="0.05" value="1" style="width:100%;accent-color:var(--nh-accent);cursor:pointer;">
    <div class="nh-row-btns">
      <button type="button" id="nh-party-btn" class="nh-pill">🎉 Confetti Burst</button>
      <button type="button" id="nh-open-term" class="nh-pill">💻 Terminal (Alt+T)</button>
    </div>
    <div class="nh-sec-label">Search Engine</div>
    <div class="nh-row-btns" id="nh-engine-presets"></div>
    <div class="nh-sec-label">1-Click Tab Cloak</div>
    <div class="nh-row-btns" id="nh-cloak-presets"></div>
  `;
  document.body.appendChild(drawer);

  const tGrid = drawer.querySelector("#nh-theme-grid");
  for (const t of HUB_THEMES) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "nh-theme-chip";
    b.innerHTML = `<span class="nh-swatch" style="background:${t.accent}"></span>${t.name}`;
    b.addEventListener("click", () => applyHubTheme(t.id));
    tGrid.appendChild(b);
  }

  const ENGINE_PRESETS = [
    { name: "Brave", url: "https://search.brave.com/search?q=" },
    { name: "Google", url: "https://www.google.com/search?q=" },
    { name: "DuckDuckGo", url: "https://duckduckgo.com/?q=" },
    { name: "Bing", url: "https://www.bing.com/search?q=" },
    { name: "Startpage", url: "https://www.startpage.com/sp/search?query=" },
    { name: "Yahoo", url: "https://search.yahoo.com/search?p=" },
  ];
  const eWrap = drawer.querySelector("#nh-engine-presets");
  for (const ep of ENGINE_PRESETS) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "nh-pill";
    b.textContent = ep.name;
    b.addEventListener("click", () => {
      store.set("engine", ep.url);
      ["home-engine-select", "tabs-engine-select"].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.value = ep.url;
      });
    });
    eWrap?.appendChild(b);
  }

  const cWrap = drawer.querySelector("#nh-cloak-presets");
  for (const p of CLOAK_PRESETS) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "nh-pill";
    b.textContent = p.name;
    b.addEventListener("click", () => {
      store.set("CustomName", p.title);
      store.set("CustomIcon", p.icon);
      document.title = p.title;
      const fav = document.getElementById("tab-favicon");
      if (fav) fav.href = p.icon;
    });
    cWrap.appendChild(b);
  }

  drawer.querySelector("#nh-drawer-close").addEventListener("click", () => drawer.classList.add("hidden"));
  const VFX_MODES = ["constellation", "meteor", "matrix", "off"];
  drawer.querySelector("#nh-toggle-stars").addEventListener("click", (e) => {
    const idx = (VFX_MODES.indexOf(vfxMode) + 1) % VFX_MODES.length;
    vfxMode = VFX_MODES[idx];
    localStorage.setItem("nh-vfx", vfxMode);
    e.currentTarget.textContent = `🌌 VFX: ${vfxMode}`;
  });
  drawer.querySelector("#nh-blue-night-btn")?.addEventListener("click", () => {
    store.set("backgroundImageMode", "all");
    store.set("backgroundKey", "minecraft-blue-night");
    document.body.dataset.customBackground = "true";
    document.body.style.setProperty("--custom-background-image", "url('/assets/media/background/minecraft-blue-night.webp')");
  });
  let synthOn = false;
  drawer.querySelector("#nh-toggle-synth").addEventListener("click", (e) => {
    synthOn = !synthOn;
    toggleSynth(synthOn);
    e.currentTarget.textContent = `🎵 Space Hum: ${synthOn ? "ON" : "OFF"}`;
  });
  drawer.querySelectorAll("[data-blur]").forEach((b) => b.addEventListener("click", () => applyBlur(b.dataset.blur)));

  document.getElementById("nh-theme-btn")?.addEventListener("click", () => drawer.classList.toggle("hidden"));
  document.getElementById("nh-fs-btn")?.addEventListener("click", () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  });

  // Neon Cursor Glow / Sparkle Trail
  let cursorOn = localStorage.getItem("nh-cursor") !== "0";
  const cursorBtn = drawer.querySelector("#nh-toggle-cursor");
  if (cursorBtn) {
    cursorBtn.textContent = `✨ Cursor Glow: ${cursorOn ? "ON" : "OFF"}`;
    cursorBtn.addEventListener("click", () => {
      cursorOn = !cursorOn;
      localStorage.setItem("nh-cursor", cursorOn ? "1" : "0");
      cursorBtn.textContent = `✨ Cursor Glow: ${cursorOn ? "ON" : "OFF"}`;
    });
  }

  const cCanvas = document.createElement("canvas");
  cCanvas.id = "nh-cursor-canvas";
  document.body.appendChild(cCanvas);
  const cCtx = cCanvas.getContext("2d");
  const cParticles = [];

  function resizeCursorCanvas() {
    cCanvas.width = window.innerWidth;
    cCanvas.height = window.innerHeight;
  }
  resizeCursorCanvas();
  window.addEventListener("resize", resizeCursorCanvas);

  window.addEventListener("pointermove", (e) => {
    if (!cursorOn) return;
    const accent = getComputedStyle(document.documentElement).getPropertyValue("--nh-accent").trim() || "#38bdf8";
    for (let i = 0; i < 2; i++) {
      cParticles.push({
        x: e.clientX + (Math.random() - 0.5) * 6,
        y: e.clientY + (Math.random() - 0.5) * 6,
        vx: (Math.random() - 0.5) * 1.4,
        vy: (Math.random() - 0.5) * 1.4 - 0.3,
        r: Math.random() * 3.2 + 1.4,
        alpha: 0.9,
        color: accent,
      });
    }
    if (cParticles.length > 70) cParticles.splice(0, cParticles.length - 70);
  }, { passive: true });

  function drawCursorTrail() {
    cCtx.clearRect(0, 0, cCanvas.width, cCanvas.height);
    if (cursorOn && cParticles.length) {
      for (let i = cParticles.length - 1; i >= 0; i--) {
        const p = cParticles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= 0.032;
        p.r *= 0.97;
        if (p.alpha <= 0.02) {
          cParticles.splice(i, 1);
          continue;
        }
        cCtx.save();
        cCtx.globalAlpha = p.alpha;
        cCtx.shadowBlur = 12;
        cCtx.shadowColor = p.color;
        cCtx.fillStyle = p.color;
        cCtx.beginPath();
        cCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        cCtx.fill();
        cCtx.restore();
      }
    }
    requestAnimationFrame(drawCursorTrail);
  }
  drawCursorTrail();

  document.getElementById("nh-lock-btn")?.addEventListener("click", async () => {
    try { await fetch("/masqr/lock", { method: "POST" }); } catch {}
    window.location.replace("/");
  });
})();

(() => {
  const s = document.createElement("script");
  s.src = "/assets/js/hubPower.js";
  document.body.appendChild(s);
  document.getElementById("nh-cmd-btn")?.addEventListener("click", () => window.openNoahsPalette?.());
})();

// --- Hydrogen Audio Visualizer, Chill Beat Loop & Mech Keys ---
(() => {
  let mechKeys = localStorage.getItem("nh-mech-keys") === "1";
  let keyAc = null;
  const keyBtn = document.getElementById("nh-toggle-keys");
  if (keyBtn) {
    keyBtn.textContent = `⌨️ Mech Keys: ${mechKeys ? "ON" : "OFF"}`;
    keyBtn.addEventListener("click", () => {
      mechKeys = !mechKeys;
      localStorage.setItem("nh-mech-keys", mechKeys ? "1" : "0");
      keyBtn.textContent = `⌨️ Mech Keys: ${mechKeys ? "ON" : "OFF"}`;
    });
  }

  document.addEventListener("keydown", (e) => {
    if (!mechKeys || e.repeat) return;
    try {
      keyAc = keyAc || new (window.AudioContext || window.webkitAudioContext)();
      const osc = keyAc.createOscillator();
      const gain = keyAc.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(e.key === "Backspace" ? 210 : e.key === " " ? 170 : 310 + Math.random() * 70, keyAc.currentTime);
      gain.gain.setValueAtTime(0.055, keyAc.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, keyAc.currentTime + 0.045);
      osc.connect(gain);
      gain.connect(keyAc.destination);
      osc.start();
      osc.stop(keyAc.currentTime + 0.05);
    } catch {}
  }, { passive: true });

  // Live Neon Audio Visualizer + Chill Beat Loop
  const vCanvas = document.createElement("canvas");
  vCanvas.id = "nh-viz-canvas";
  document.body.appendChild(vCanvas);
  const vCtx = vCanvas.getContext("2d");
  const resizeViz = () => { vCanvas.width = window.innerWidth; vCanvas.height = 90; };
  resizeViz();
  window.addEventListener("resize", resizeViz);

  let beatOn = false, beatAc = null, beatTimer = null, analyser = null, dataArr = null;
  const beatBtn = document.getElementById("nh-toggle-beat");

  function playKick(ac, dest) {
    const o = ac.createOscillator(), g = ac.createGain();
    o.frequency.setValueAtTime(135, ac.currentTime);
    o.frequency.exponentialRampToValueAtTime(38, ac.currentTime + 0.16);
    g.gain.setValueAtTime(0.22, ac.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + 0.22);
    o.connect(g); g.connect(dest); o.start(); o.stop(ac.currentTime + 0.23);
  }
  function playHat(ac, dest) {
    const buf = ac.createBuffer(1, ac.sampleRate * 0.05, ac.sampleRate);
    const ch = buf.getChannelData(0);
    for (let i = 0; i < ch.length; i++) ch[i] = Math.random() * 2 - 1;
    const src = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
    src.buffer = buf; f.type = "highpass"; f.frequency.value = 6500;
    g.gain.setValueAtTime(0.04, ac.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + 0.045);
    src.connect(f); f.connect(g); g.connect(dest); src.start();
  }
  function playChord(ac, dest, freq) {
    const o = ac.createOscillator(), g = ac.createGain();
    o.type = "sine"; o.frequency.value = freq;
    g.gain.setValueAtTime(0.045, ac.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + 0.65);
    o.connect(g); g.connect(dest); o.start(); o.stop(ac.currentTime + 0.66);
  }

  beatBtn?.addEventListener("click", () => {
    beatOn = !beatOn;
    beatBtn.textContent = `🥁 Chill Beat: ${beatOn ? "ON" : "OFF"}`;
    if (beatOn) {
      beatAc = new (window.AudioContext || window.webkitAudioContext)();
      analyser = beatAc.createAnalyser();
      analyser.fftSize = 64;
      dataArr = new Uint8Array(analyser.frequencyBinCount);
      analyser.connect(beatAc.destination);
      let step = 0;
      const notes = [220, 261.63, 196, 246.94];
      beatTimer = setInterval(() => {
        if (!beatOn || !beatAc) return;
        if (step % 4 === 0) playKick(beatAc, analyser);
        if (step % 2 === 1) playHat(beatAc, analyser);
        if (step % 8 === 0) playChord(beatAc, analyser, notes[(step / 8) % notes.length]);
        step++;
      }, 240);
    } else {
      clearInterval(beatTimer);
      try { beatAc?.close(); } catch {}
      beatAc = null; analyser = null;
    }
  });

  function drawViz() {
    vCtx.clearRect(0, 0, vCanvas.width, vCanvas.height);
    if (beatOn && analyser && dataArr) {
      analyser.getByteFrequencyData(dataArr);
      const accent = getComputedStyle(document.documentElement).getPropertyValue("--nh-accent").trim() || "#00e5ff";
      const bars = dataArr.length;
      const w = vCanvas.width / bars;
      vCtx.fillStyle = accent;
      for (let i = 0; i < bars; i++) {
        const h = (dataArr[i] / 255) * 78;
        vCtx.globalAlpha = 0.55;
        vCtx.fillRect(i * w + 2, vCanvas.height - h, Math.max(2, w - 4), h);
      }
      vCtx.globalAlpha = 1;
    }
    requestAnimationFrame(drawViz);
  }
  drawViz();
})();

});

// --- Hydrogen Confetti Cannon, Wallpaper Brightness & Mini-Terminal (Alt+T) ---
document.addEventListener("DOMContentLoaded", () => {
  // Wallpaper Brightness
  const dimSlider = document.getElementById("nh-bg-dim");
  const savedDim = localStorage.getItem("nh-bg-dim") || "1";
  document.documentElement.style.setProperty("--nh-bg-bright", savedDim);
  if (dimSlider) {
    dimSlider.value = savedDim;
    dimSlider.addEventListener("input", () => {
      localStorage.setItem("nh-bg-dim", dimSlider.value);
      document.documentElement.style.setProperty("--nh-bg-bright", dimSlider.value);
    });
  }

  // Confetti Cannon
  function fireConfetti() {
    const c = document.createElement("canvas");
    c.style.cssText = "position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:99999;";
    c.width = window.innerWidth;
    c.height = window.innerHeight;
    document.body.appendChild(c);
    const ctx = c.getContext("2d");
    const colors = ["#00e5ff", "#a855f7", "#f43f5e", "#34d399", "#facc15", "#ffffff"];
    const pieces = Array.from({ length: 120 }, () => ({
      x: c.width / 2 + (Math.random() - 0.5) * 160,
      y: c.height * 0.55,
      vx: (Math.random() - 0.5) * 16,
      vy: -(Math.random() * 14 + 6),
      w: Math.random() * 9 + 5,
      h: Math.random() * 6 + 4,
      rot: Math.random() * 360,
      vr: (Math.random() - 0.5) * 14,
      color: colors[Math.floor(Math.random() * colors.length)],
    }));
    let frame = 0;
    function tick() {
      ctx.clearRect(0, 0, c.width, c.height);
      let alive = false;
      for (const p of pieces) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.38;
        p.rot += p.vr;
        if (p.y < c.height + 30) alive = true;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rot * Math.PI) / 180);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      }
      frame++;
      if (alive && frame < 180) requestAnimationFrame(tick);
      else c.remove();
    }
    tick();
  }
  window.fireHydrogenConfetti = fireConfetti;
  document.getElementById("nh-party-btn")?.addEventListener("click", fireConfetti);

  // Hydrogen Mini-Terminal (Alt+T)
  const term = document.createElement("div");
  term.id = "nh-terminal";
  term.className = "nh-terminal hidden";
  term.innerHTML = `
    <div class="nh-term-head">
      <span>⚛️ Hydrogen OS Terminal</span>
      <button type="button" id="nh-term-close" class="nh-close-btn">✕</button>
    </div>
    <div id="nh-term-out" class="nh-term-out">Type <b>help</b> for commands. Press <b>Alt+T</b> to toggle.</div>
    <form id="nh-term-form" class="nh-term-form">
      <span class="nh-term-prompt">hydrogen&gt;</span>
      <input id="nh-term-in" type="text" autocomplete="off" placeholder="help, neofetch, party, matrix, go youtube.com..." />
    </form>
  `;
  document.body.appendChild(term);

  const tOut = term.querySelector("#nh-term-out");
  const tIn = term.querySelector("#nh-term-in");
  const toggleTerm = () => {
    term.classList.toggle("hidden");
    if (!term.classList.contains("hidden")) tIn.focus();
  };
  document.getElementById("nh-term-btn")?.addEventListener("click", toggleTerm);
  document.getElementById("nh-open-term")?.addEventListener("click", toggleTerm);
  term.querySelector("#nh-term-close")?.addEventListener("click", () => term.classList.add("hidden"));
  document.addEventListener("keydown", (e) => {
    if (e.altKey && e.key.toLowerCase() === "t") {
      e.preventDefault();
      toggleTerm();
    }
  });

  function logTerm(html) {
    const line = document.createElement("div");
    line.innerHTML = html;
    tOut.appendChild(line);
    tOut.scrollTop = tOut.scrollHeight;
  }

  term.querySelector("#nh-term-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const raw = tIn.value.trim();
    if (!raw) return;
    tIn.value = "";
    logTerm(`<span style="color:var(--nh-accent)">hydrogen&gt;</span> ${raw.replace(/</g, "&lt;")}`);
    const [cmd, ...rest] = raw.split(/\s+/);
    const arg = rest.join(" ");
    switch (cmd.toLowerCase()) {
      case "help":
        logTerm("Commands: <b>neofetch</b>, <b>party</b>, <b>matrix</b>, <b>roll</b>, <b>go &lt;url&gt;</b>, <b>clear</b>");
        break;
      case "neofetch":
        logTerm(`<b>Hydrogen OS v2</b> | Screen: ${innerWidth}x${innerHeight} | Theme: ${localStorage.getItem("nh-theme") || "hydrogen"} | VFX: ${localStorage.getItem("nh-vfx") || "constellation"}`);
        break;
      case "party":
        fireConfetti();
        logTerm("🎉 Confetti launched!");
        break;
      case "matrix":
        localStorage.setItem("nh-vfx", "matrix");
        logTerm("🟢 Matrix VFX enabled (refresh or cycle VFX in Studio to switch).");
        location.reload();
        break;
      case "roll":
        logTerm(`🎲 Rolled: <b>${Math.floor(Math.random() * 100) + 1}</b> / 100`);
        break;
      case "go":
        if (!arg) logTerm("Usage: go &lt;url&gt;");
        else if (typeof go === "function") go(arg);
        else location.href = "/home";
        break;
      case "clear":
        tOut.innerHTML = "";
        break;
      default:
        logTerm(`Unknown command: ${cmd}. Type <b>help</b>.`);
    }
  });
});

// --- Custom Accent Color Picker & Double-Click Neon Starburst ---
document.addEventListener("DOMContentLoaded", () => {
  const picker = document.getElementById("nh-custom-accent");
  const savedAccent = localStorage.getItem("nh-custom-accent");
  if (savedAccent) {
    document.documentElement.style.setProperty("--nh-accent", savedAccent);
    if (picker) picker.value = savedAccent;
  }
  picker?.addEventListener("input", () => {
    localStorage.setItem("nh-custom-accent", picker.value);
    document.documentElement.style.setProperty("--nh-accent", picker.value);
  });

  window.addEventListener("dblclick", (e) => {
    if (["INPUT", "TEXTAREA", "BUTTON", "SELECT"].includes(e.target.tagName)) return;
    const accent = getComputedStyle(document.documentElement).getPropertyValue("--nh-accent").trim() || "#00e5ff";
    for (let i = 0; i < 14; i++) {
      const dot = document.createElement("div");
      const ang = (Math.PI * 2 * i) / 14;
      const dist = 35 + Math.random() * 45;
      dot.style.cssText = `position:fixed;left:${e.clientX}px;top:${e.clientY}px;width:6px;height:6px;border-radius:50%;background:${accent};box-shadow:0 0 10px ${accent};pointer-events:none;z-index:99999;transition:transform 0.55s cubic-bezier(.16,1,.3,1),opacity 0.55s ease;`;
      document.body.appendChild(dot);
      requestAnimationFrame(() => {
        dot.style.transform = `translate(${Math.cos(ang) * dist}px, ${Math.sin(ang) * dist}px) scale(0.2)`;
        dot.style.opacity = "0";
      });
      setTimeout(() => dot.remove(), 580);
    }
  });
});
