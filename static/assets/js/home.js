function shellTop() {
  try {
    return top.document.body?.dataset.shell === "true" ? top : null;
  } catch {
    return null;
  }
}
const cloakHost = shellTop() ?? window;

let inFrame;

try {
  inFrame = window !== top || window.shellRedirecting === true;
} catch (e) {
  inFrame = true;
}
if (store.get("ab") == null) store.set("ab", "true");
if (!inFrame && !navigator.userAgent.includes("Firefox") && store.get("ab") === "true") {
  const popup = open("about:blank", "_blank");
  if (popup && !popup.closed) {
    const doc = popup.document;
    const iframe = doc.createElement("iframe");
    const style = iframe.style;
    const link = doc.createElement("link");
    const script = doc.createElement("script");

    const name = store.get("name") || "My Drive - Google Drive";
    const icon = store.get("icon") || "https://ssl.gstatic.com/docs/doclist/images/drive_2022q3_32dp.png";

    doc.title = (window.laceTitle || (s => s))(name);
    link.rel = "icon";
    link.href = absoluteUrl(icon);

    iframe.src = cloakHost.location.href;
    style.position = "fixed";
    style.top = style.bottom = style.left = style.right = 0;
    style.border = style.outline = "none";
    style.width = style.height = "100%";

    script.textContent = `
      window.onbeforeunload = function (event) {
        const confirmationMessage = 'Leave Site?';
        (event || window.event).returnValue = confirmationMessage;
        return confirmationMessage;
      };
    `;

    doc.head.appendChild(link);
    doc.head.appendChild(script);
    doc.body.appendChild(iframe);

    const pLink = reconstructNavigationUrl(store.get("pLink")) ?? getRandomUrl();
    cloakHost.location.replace(pLink);
  }
}

const SplashT = [
  "Welcome to Hydrogen",
  "Fast, clean & unblocked",
  "Live Chat • Casino • Arcade • Proxy",
  "Real people only in Chat",
  "Check out Dino Overdrive in Chat Arcade",
  "Customize your theme in Settings",
];

let SplashI = Math.floor(Math.random() * SplashT.length);
const SplashE = document.getElementById("splash");

const laceSplash = window.laceTitle ? s => window.laceTitle(s, false) : s => s;
function paintSplash() {
  SplashE.innerText = laceSplash(SplashT[SplashI]);
}

function cycleSplash() {
  SplashI = (SplashI + 1) % SplashT.length;
  paintSplash();
  SplashE.style.animation = "none";
  void SplashE.offsetWidth;
  SplashE.style.animation = "";
}

paintSplash();
SplashE.addEventListener("click", cycleSplash);

function getRandomUrl() {
  const randomUrls = [
    "https://kahoot.it",
    "https://classroom.google.com",
    "https://drive.google.com",
    "https://google.com",
    "https://docs.google.com",
    "https://slides.google.com",
    "https://www.nasa.gov",
    "https://blooket.com",
    "https://clever.com",
    "https://edpuzzle.com",
    "https://khanacademy.org",
    "https://wikipedia.org",
    "https://dictionary.com",
  ];
  return randomUrls[randRange(0, randomUrls.length)];
}

function randRange(min, max) {
  return Math.floor(Math.random() * (max - min) + min);
}

function openHomeAboutBlank() {
  if (navigator.userAgent.includes("Firefox")) {
    return;
  }

  const popup = open("about:blank", "_blank");
  if (!popup || popup.closed) {
    alert("Window blocked. Please allow popups for this site.");
    return;
  }

  const doc = popup.document;
  const iframe = doc.createElement("iframe");
  const link = doc.createElement("link");
  const script = doc.createElement("script");
  doc.title = (window.laceTitle || (s => s))(store.get("name") || "My Drive - Google Drive");
  link.rel = "icon";
  link.href = absoluteUrl(store.get("icon") || "https://ssl.gstatic.com/docs/doclist/images/drive_2022q3_32dp.png");
  iframe.src = cloakHost.location.href;
  Object.assign(iframe.style, { position: "fixed", inset: "0", border: "none", outline: "none", width: "100%", height: "100%" });
  script.textContent = "window.onbeforeunload = event => { const message = 'Leave Site?'; (event || window.event).returnValue = message; return message; };";
  doc.head.append(link, script);
  doc.body.appendChild(iframe);

  const panicLink = reconstructNavigationUrl(store.get("pLink")) ?? getRandomUrl();
  cloakHost.location.replace(panicLink);
}

document.getElementById("about-blank-button")?.addEventListener("click", openHomeAboutBlank);

(function buildHeading() {
  const heading = document.querySelector("h1.title");
  if (!heading) return;
  heading.textContent = "Hydrogen";
})();

(function initHomeWidgets() {
  const clockEl = document.getElementById("hub-clock");
  if (clockEl) {
    const tick = () => {
      clockEl.textContent = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    };
    tick();
    setInterval(tick, 15000);
  }
  document.querySelectorAll(".hub-shortcut[data-url]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const url = btn.dataset.url;
      if (typeof go === "function") go(url);
      else window.open(url, "_blank");
    });
  });

  function toggleFullscreen() {
    const target = document.documentElement;
    if (!document.fullscreenElement) {
      target.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }
  document.getElementById("hub-fs-pill")?.addEventListener("click", toggleFullscreen);
  document.getElementById("dock-fs-btn")?.addEventListener("click", toggleFullscreen);
  document.getElementById("hub-palette-btn")?.addEventListener("click", () => window.openNoahsPalette?.());

  const pad = document.getElementById("hub-scratchpad");
  if (pad) {
    pad.value = localStorage.getItem("nh-scratchpad") || "";
    pad.addEventListener("input", () => {
      localStorage.setItem("nh-scratchpad", pad.value);
    });
  }
})();

document.getElementById("blob-launch-button")?.addEventListener("click", () => window.launchNoahsBlob?.());

document.querySelectorAll(".hub-bento-card").forEach((card) => {
  card.addEventListener("pointermove", (e) => {
    const r = card.getBoundingClientRect();
    const rx = ((e.clientY - r.top) / r.height - 0.5) * -7;
    const ry = ((e.clientX - r.left) / r.width - 0.5) * 7;
    card.style.transform = `perspective(700px) rotateX(${rx}deg) rotateY(${ry}deg)`;
  });
  card.addEventListener("pointerleave", () => {
    card.style.transform = "";
  });
});

// Live FPS HUD & 25m Focus Timer
(() => {
  const fpsEl = document.getElementById("hub-fps");
  if (fpsEl) {
    let frames = 0, last = performance.now();
    const tickFps = (now) => {
      frames++;
      if (now - last >= 1000) {
        fpsEl.textContent = `${Math.round((frames * 1000) / (now - last))} FPS`;
        frames = 0;
        last = now;
      }
      requestAnimationFrame(tickFps);
    };
    requestAnimationFrame(tickFps);
  }

  const timerEl = document.getElementById("hub-timer");
  if (timerEl) {
    let secs = 25 * 60, running = false, iv = null;
    const render = () => {
      const m = String(Math.floor(secs / 60)).padStart(2, "0");
      const s = String(secs % 60).padStart(2, "0");
      timerEl.textContent = `${running ? "⏸️" : "⏱️"} ${m}:${s}`;
    };
    timerEl.addEventListener("click", () => {
      running = !running;
      if (running && !iv) {
        iv = setInterval(() => {
          if (!running) return;
          if (secs > 0) secs--;
          else { running = false; clearInterval(iv); iv = null; }
          render();
        }, 1000);
      }
      render();
    });
    timerEl.addEventListener("dblclick", () => {
      running = false;
      secs = 25 * 60;
      render();
    });
  }
})();

(() => {
  const sel = document.getElementById("home-engine-select");
  if (!sel || !window.store) return;
  const cur = store.get("engine") || "https://search.brave.com/search?q=";
  if (Array.from(sel.options).some(o => o.value === cur)) sel.value = cur;
  sel.addEventListener("change", () => store.set("engine", sel.value));
})();

// Greeting & Custom Shortcuts Manager
(() => {
  const greetEl = document.getElementById("hub-greeting");
  if (greetEl) {
    const h = new Date().getHours();
    greetEl.textContent = h < 12 ? "☀️ Good Morning" : h < 18 ? "⚡ Good Afternoon" : "🌙 Good Night";
  }

  const wrap = document.querySelector(".hub-shortcuts");
  const addBtn = document.getElementById("hub-add-shortcut");
  if (!wrap || !addBtn) return;

  function loadCustom() {
    try { return JSON.parse(localStorage.getItem("nh-custom-shortcuts") || "[]"); } catch { return []; }
  }
  function saveCustom(list) {
    localStorage.setItem("nh-custom-shortcuts", JSON.stringify(list));
  }
  function renderCustom() {
    wrap.querySelectorAll(".hub-shortcut-custom").forEach(el => el.remove());
    const list = loadCustom();
    list.forEach((item, idx) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "hub-shortcut hub-shortcut-custom";
      b.title = `${item.name} (Right-click to remove)`;
      b.innerHTML = `<i class="fa-solid fa-globe"></i><span></span>`;
      b.querySelector("span").textContent = item.name;
      b.addEventListener("click", () => {
        if (typeof go === "function") go(item.url);
        else window.open(item.url, "_blank");
      });
      b.addEventListener("contextmenu", (e) => {
        e.preventDefault();
        if (confirm(`Remove "${item.name}" shortcut?`)) {
          const next = loadCustom();
          next.splice(idx, 1);
          saveCustom(next);
          renderCustom();
        }
      });
      wrap.insertBefore(b, addBtn);
    });
  }
  renderCustom();

  addBtn.addEventListener("click", () => {
    const name = prompt("Shortcut name (e.g., Coolmath):");
    if (!name || !name.trim()) return;
    let url = prompt("Website URL (e.g., https://coolmathgames.com):");
    if (!url || !url.trim()) return;
    url = url.trim();
    if (!/^https?:\/\//i.test(url)) url = "https://" + url;
    const list = loadCustom();
    list.push({ name: name.trim().slice(0, 14), url });
    saveCustom(list);
    renderCustom();
  });
})();

// Live Seconds Clock, Date, Personalized Greeting, Battery HUD & Home Mini Arcade
(() => {
  const clockEl = document.getElementById("hub-clock");
  const dateEl = document.getElementById("hub-date");
  const heroGreet = document.getElementById("hub-hero-greeting");

  function getUsername() {
    try {
      const saved = localStorage.getItem("nh-display-name");
      if (saved && saved.trim()) return saved.trim();
      const authRaw = localStorage.getItem("chat-saved-auth");
      if (authRaw) {
        const parsedAuth = JSON.parse(authRaw);
        if (parsedAuth && parsedAuth.username) return parsedAuth.username;
      }
      const chatRaw = localStorage.getItem("chat_user") || localStorage.getItem("username") || sessionStorage.getItem("username");
      if (chatRaw) {
        if (chatRaw.trim().startsWith("{")) {
          const parsed = JSON.parse(chatRaw);
          if (parsed && parsed.username) return parsed.username;
        } else if (chatRaw.trim()) {
          return chatRaw.trim();
        }
      }
    } catch {}
    return "Guest";
  }

  function updateTimeAndGreeting() {
    const now = new Date();
    if (clockEl) {
      clockEl.textContent = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
    }
    if (dateEl) {
      dateEl.textContent = now.toLocaleDateString([], { weekday: "short", month: "short", day: "numeric" });
    }
    if (heroGreet) {
      const h = now.getHours();
      const part = h < 5 ? "Good Night" : h < 12 ? "Good Morning" : h < 17 ? "Good Afternoon" : h < 21 ? "Good Evening" : "Good Night";
      const icon = h < 5 ? "🌙" : h < 12 ? "☀️" : h < 17 ? "⚡" : h < 21 ? "🌆" : "🌙";
      const uname = getUsername();
      heroGreet.innerHTML = `${icon} ${part}, <span id="hub-username"></span>!`;
      heroGreet.querySelector("#hub-username").textContent = uname;
    }
  }
  updateTimeAndGreeting();
  setInterval(updateTimeAndGreeting, 1000);

  heroGreet?.addEventListener("click", () => {
    const cur = getUsername();
    const next = prompt("Enter your display name for Hydrogen OS:", cur === "Guest" ? "" : cur);
    if (next !== null) {
      const clean = next.trim().slice(0, 24);
      if (clean) localStorage.setItem("nh-display-name", clean);
      else localStorage.removeItem("nh-display-name");
      updateTimeAndGreeting();
    }
  });

  // Live Battery HUD (when supported)
  const batEl = document.getElementById("hub-battery");
  if (batEl && navigator.getBattery) {
    navigator.getBattery().then((bat) => {
      const renderBat = () => {
        batEl.style.display = "inline-flex";
        batEl.textContent = `${bat.charging ? "⚡" : "🔋"} ${Math.round(bat.level * 100)}%`;
      };
      renderBat();
      bat.addEventListener("levelchange", renderBat);
      bat.addEventListener("chargingchange", renderBat);
    }).catch(() => {});
  }

  // Home Mini Arcade (Reaction Test, Coin Flip, d20)
  const reactBtn = document.getElementById("hub-react-btn");
  const flipBtn = document.getElementById("hub-flip-btn");
  const diceBtn = document.getElementById("hub-dice-btn");
  const miniOut = document.getElementById("hub-mini-out");

  let reactState = "idle", reactStart = 0, reactTimer = null;
  reactBtn?.addEventListener("click", () => {
    if (reactState === "idle") {
      reactState = "wait";
      reactBtn.textContent = "⏳ Wait for green...";
      reactBtn.style.borderColor = "#f59e0b";
      miniOut.textContent = "Hold steady... click when it turns green!";
      reactTimer = setTimeout(() => {
        reactState = "go";
        reactStart = performance.now();
        reactBtn.textContent = "🟢 CLICK NOW!";
        reactBtn.style.background = "#22c55e";
        reactBtn.style.color = "#052e16";
      }, 1200 + Math.random() * 2200);
    } else if (reactState === "wait") {
      clearTimeout(reactTimer);
      reactState = "idle";
      reactBtn.textContent = "🎯 Reaction Test";
      reactBtn.style.borderColor = "";
      miniOut.textContent = "Too early! Try again.";
    } else if (reactState === "go") {
      const ms = Math.round(performance.now() - reactStart);
      reactState = "idle";
      reactBtn.textContent = "🎯 Reaction Test";
      reactBtn.style.background = "";
      reactBtn.style.color = "";
      reactBtn.style.borderColor = "";
      const best = Number(localStorage.getItem("nh-best-react") || 9999);
      if (ms < best) localStorage.setItem("nh-best-react", String(ms));
      miniOut.textContent = `⚡ ${ms} ms! (Best: ${Math.min(ms, best)} ms)`;
    }
  });

  flipBtn?.addEventListener("click", () => {
    const res = Math.random() < 0.5 ? "HEADS 👑" : "TAILS 🦅";
    miniOut.textContent = `Coin Flip: ${res}`;
  });

  diceBtn?.addEventListener("click", () => {
    const r = Math.floor(Math.random() * 20) + 1;
    miniOut.textContent = r === 20 ? "🎲 NAT 20! 🔥" : r === 1 ? "🎲 Nat 1... 💀" : `🎲 Rolled a ${r} / 20`;
  });
})();


// Hydrogen 100x Upgrade: Particle Constellation, Recent Sites, Omnibox & CPS Test
(() => {
  // 1. Lightweight Constellation Particle Canvas
  const canvas = document.getElementById("hub-particles");
  if (canvas) {
    const ctx = canvas.getContext("2d");
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);
    const count = Math.min(48, Math.max(20, Math.floor((w * h) / 28000)));
    const pts = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.38,
      vy: (Math.random() - 0.5) * 0.38,
      r: 1.2 + Math.random() * 1.6,
    }));
    const mouse = { x: -9999, y: -9999 };
    window.addEventListener("resize", () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    });
    window.addEventListener("mousemove", (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    }, { passive: true });

    function tick() {
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < pts.length; i++) {
        const p = pts[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(56, 189, 248, 0.55)";
        ctx.fill();

        for (let j = i + 1; j < pts.length; j++) {
          const q = pts[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = dx * dx + dy * dy;
          if (dist < 16500) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(56, 189, 248, ${(1 - dist / 16500) * 0.18})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
        const mdx = p.x - mouse.x;
        const mdy = p.y - mouse.y;
        const mdist = mdx * mdx + mdy * mdy;
        if (mdist < 22000) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(129, 140, 248, ${(1 - mdist / 22000) * 0.28})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  // 2. Recent Sites Strip + Smart Omnibox
  const recentRow = document.getElementById("hub-recent-row");
  const searchInput = document.getElementById("input");
  const searchForm = document.getElementById("search-form");
  const omniDrop = document.getElementById("hub-omnibox-drop");

  function getRecent() {
    try { return JSON.parse(localStorage.getItem("nh-recent-sites") || "[]"); } catch { return []; }
  }
  function saveRecent(url) {
    if (!url || url.startsWith("/")) return;
    let clean = url.trim();
    if (!/^https?:\/\//i.test(clean) && clean.includes(".") && !clean.includes(" ")) {
      clean = "https://" + clean;
    }
    if (!/^https?:\/\//i.test(clean)) return;
    try {
      const host = new URL(clean).hostname.replace(/^www\./, "");
      const list = getRecent().filter((x) => x.url !== clean);
      list.unshift({ label: host, url: clean });
      localStorage.setItem("nh-recent-sites", JSON.stringify(list.slice(0, 6)));
      renderRecent();
    } catch {}
  }

  function launchTarget(val) {
    if (val.startsWith("/")) {
      window.location.href = val;
      return;
    }
    saveRecent(val);
    if (typeof openUrl === "function") openUrl(val);
    else if (searchInput && searchForm) {
      searchInput.value = val;
      searchForm.dispatchEvent(new Event("submit", { cancelable: true, bubbles: true }));
    }
  }

  function renderRecent() {
    if (!recentRow) return;
    const list = getRecent();
    if (!list.length) {
      recentRow.style.display = "none";
      return;
    }
    recentRow.style.display = "flex";
    recentRow.innerHTML = '<span style="font-size:11px;color:#64748b;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;">Recent</span>';
    list.forEach((item) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "hub-recent-chip";
      btn.innerHTML = `<i class="fa-solid fa-clock-rotate-left" style="font-size:10px;color:#38bdf8;"></i>`;
      const sp = document.createElement("span");
      sp.textContent = item.label;
      btn.appendChild(sp);
      btn.addEventListener("click", () => launchTarget(item.url));
      recentRow.appendChild(btn);
    });
    const clr = document.createElement("button");
    clr.type = "button";
    clr.className = "hub-recent-clear";
    clr.title = "Clear recent sites";
    clr.textContent = "Clear";
    clr.addEventListener("click", () => {
      localStorage.removeItem("nh-recent-sites");
      renderRecent();
    });
    recentRow.appendChild(clr);
  }
  renderRecent();

  searchForm?.addEventListener("submit", () => {
    if (searchInput?.value) saveRecent(searchInput.value);
    if (omniDrop) omniDrop.style.display = "none";
  });

  const QUICK_ROUTES = [
    { label: "Hydrogen Chat", url: "/chat", tag: "Page" },
    { label: "Hydrogen AI", url: "/ai", tag: "Page" },
    { label: "Games Library", url: "/games", tag: "Page" },
    { label: "Apps Hub", url: "/apps", tag: "Page" },
    { label: "Settings & Themes", url: "/settings", tag: "Page" },
    { label: "YouTube", url: "https://youtube.com", tag: "Site" },
    { label: "Discord", url: "https://discord.com", tag: "Site" },
    { label: "Spotify", url: "https://open.spotify.com", tag: "Site" },
    { label: "GitHub", url: "https://github.com", tag: "Site" },
  ];

  function renderOmni(q) {
    if (!omniDrop) return;
    const term = (q || "").trim().toLowerCase();
    if (!term) {
      omniDrop.style.display = "none";
      return;
    }
    let bookmarks = [];
    try { bookmarks = JSON.parse(localStorage.getItem("nh-bookmarks") || "[]"); } catch {}
    const pool = [
      ...bookmarks.map((b) => ({ label: b.title || b.url, url: b.url, tag: "★ Bookmark" })),
      ...getRecent().map((r) => ({ label: r.label, url: r.url, tag: "Recent" })),
      ...QUICK_ROUTES,
    ];
    const cleanTerm = term.replace(/^\//, "");
    const matches = [];
    const seen = new Set();
    for (const item of pool) {
      if (seen.has(item.url)) continue;
      if (item.label.toLowerCase().includes(cleanTerm) || item.url.toLowerCase().includes(cleanTerm)) {
        seen.add(item.url);
        matches.push(item);
      }
      if (matches.length >= 5) break;
    }
    if (!matches.length) {
      omniDrop.style.display = "none";
      return;
    }
    omniDrop.innerHTML = "";
    matches.forEach((m) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "hub-omni-item";
      const left = document.createElement("span");
      left.textContent = m.label;
      const right = document.createElement("span");
      right.className = "hub-omni-tag";
      right.textContent = m.tag;
      btn.appendChild(left);
      btn.appendChild(right);
      btn.addEventListener("mousedown", (e) => {
        e.preventDefault();
        omniDrop.style.display = "none";
        launchTarget(m.url);
      });
      omniDrop.appendChild(btn);
    });
    omniDrop.style.display = "flex";
  }

  searchInput?.addEventListener("input", () => renderOmni(searchInput.value));
  searchInput?.addEventListener("blur", () => setTimeout(() => { if (omniDrop) omniDrop.style.display = "none"; }, 150));

  // 3. 5s CPS (Clicks Per Second) Mini Arcade Test
  const cpsBtn = document.getElementById("hub-cps-btn");
  const miniOut = document.getElementById("hub-mini-out");
  let cpsState = "idle", cpsClicks = 0, cpsTimer = null;
  cpsBtn?.addEventListener("click", () => {
    if (cpsState === "idle") {
      cpsState = "running";
      cpsClicks = 1;
      cpsBtn.textContent = "🔥 CLICK! (1)";
      cpsBtn.style.borderColor = "#38bdf8";
      miniOut.textContent = "5-second CPS sprint started — click fast!";
      cpsTimer = setTimeout(() => {
        cpsState = "cooldown";
        const cps = (cpsClicks / 5).toFixed(1);
        const best = Number(localStorage.getItem("nh-best-cps") || 0);
        if (Number(cps) > best) localStorage.setItem("nh-best-cps", cps);
        const top = Math.max(Number(cps), best).toFixed(1);
        cpsBtn.textContent = "🖱️ CPS Test";
        cpsBtn.style.borderColor = "";
        miniOut.textContent = `🔥 ${cps} CPS (${cpsClicks} clicks in 5s) • Best: ${top}`;
        setTimeout(() => { cpsState = "idle"; }, 600);
      }, 5000);
    } else if (cpsState === "running") {
      cpsClicks++;
      cpsBtn.textContent = `🔥 CLICK! (${cpsClicks})`;
    }
  });
})();


// Hydrogen v3 Cosmic: 3D Spotlight Tilt, Live Omnibox Math, Vibe Switcher & Procedural Ambient Synth
(() => {
  // 1. 3D Holographic Card Tilt & Spotlight
  document.querySelectorAll(".hub-bento-card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const r = card.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      card.style.setProperty("--mx", `${x}px`);
      card.style.setProperty("--my", `${y}px`);
      const rx = ((y / r.height) - 0.5) * -6;
      const ry = ((x / r.width) - 0.5) * 6;
      card.style.transform = `perspective(700px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-2px)`;
    });
    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });

  // 2. Live Math Evaluator inside Home Omnibox
  const searchInput = document.getElementById("input");
  const omniDrop = document.getElementById("hub-omnibox-drop");
  function safeMathEval(raw) {
    const cleaned = raw.replace(/^=/, "").trim();
    if (!cleaned || !/^[0-9+\-*/().%\s^]+$/.test(cleaned) || !/[+\-*/%^]/.test(cleaned)) return null;
    try {
      const expr = cleaned.replace(/\^/g, "**");
      const val = Function(`"use strict"; return (${expr});`)();
      if (typeof val === "number" && Number.isFinite(val)) return Number(val.toFixed(6));
    } catch {}
    return null;
  }

  searchInput?.addEventListener("input", () => {
    const val = safeMathEval(searchInput.value);
    if (val === null || !omniDrop) return;
    const row = document.createElement("button");
    row.type = "button";
    row.className = "hub-omni-item";
    row.innerHTML = `<span>= <strong>${val}</strong></span><span class="hub-omni-tag">Click to Copy</span>`;
    row.addEventListener("mousedown", (e) => {
      e.preventDefault();
      navigator.clipboard?.writeText(String(val));
      row.querySelector(".hub-omni-tag").textContent = "Copied!";
    });
    omniDrop.prepend(row);
    omniDrop.style.display = "flex";
  });

  // 3. Hydrogen Vibe Switcher (Accent + Aurora)
  const VIBES = [
    { name: "Cyan", accent: "#00e5ff", bg: "#05070e" },
    { name: "Violet", accent: "#a855f7", bg: "#090514" },
    { name: "Emerald", accent: "#10b981", bg: "#03100b" },
    { name: "Solar", accent: "#f59e0b", bg: "#120a03" },
    { name: "Crimson", accent: "#f43f5e", bg: "#13040a" },
  ];
  let vibeIdx = Number(localStorage.getItem("nh-vibe-idx") || 0) % VIBES.length;
  const vibeBtn = document.getElementById("hub-vibe-pill");
  function applyVibe(idx) {
    const v = VIBES[idx];
    document.documentElement.style.setProperty("--nh-accent", v.accent);
    document.documentElement.style.setProperty("--nh-bg", v.bg);
    if (vibeBtn) vibeBtn.textContent = `🎨 Vibe: ${v.name}`;
    localStorage.setItem("nh-vibe-idx", String(idx));
  }
  applyVibe(vibeIdx);
  vibeBtn?.addEventListener("click", () => {
    vibeIdx = (vibeIdx + 1) % VIBES.length;
    applyVibe(vibeIdx);
  });

  // 4. Procedural WebAudio Ambient Synth ("Hydrogen Radio")
  const radioBtn = document.getElementById("hub-radio-pill");
  let audioCtx = null, synthTimer = null, synthOn = false;
  const CHORDS = [
    [261.63, 329.63, 392.00, 493.88], // Cmaj7
    [220.00, 261.63, 329.63, 392.00], // Am7
    [174.61, 220.00, 261.63, 329.63], // Fmaj7
    [196.00, 246.94, 293.66, 349.23], // G7
  ];
  let chordStep = 0;

  function playPadChord() {
    if (!audioCtx || !synthOn) return;
    const now = audioCtx.currentTime;
    const notes = CHORDS[chordStep % CHORDS.length];
    chordStep++;
    notes.forEach((freq) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.025, now + 0.9);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 3.6);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 3.7);
    });
  }

  radioBtn?.addEventListener("click", () => {
    synthOn = !synthOn;
    if (synthOn) {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === "suspended") audioCtx.resume();
      playPadChord();
      synthTimer = setInterval(playPadChord, 3400);
      radioBtn.textContent = "🎧 Synth: On";
      radioBtn.classList.add("hub-pill-active");
    } else {
      clearInterval(synthTimer);
      radioBtn.textContent = "🎧 Synth: Off";
      radioBtn.classList.remove("hub-pill-active");
    }
  });
})();


// Hydrogen v4 Nebula: Cursor Halo, Neon Equalizer, Dock Magnification, Quests Todo & Backend Ping
(() => {
  // 1. Ambient Cursor Halo
  const halo = document.getElementById("hub-cursor-halo");
  if (halo) {
    window.addEventListener("mousemove", (e) => {
      halo.style.left = `${e.clientX}px`;
      halo.style.top = `${e.clientY}px`;
      halo.style.opacity = "1";
    }, { passive: true });
    window.addEventListener("mouseleave", () => { halo.style.opacity = "0"; });
  }

  // 2. 16-Bar Neon Equalizer (syncs with Synth button)
  const eq = document.getElementById("hub-eq");
  const radioBtn = document.getElementById("hub-radio-pill");
  if (eq) {
    for (let i = 0; i < 16; i++) {
      const bar = document.createElement("span");
      bar.className = "hub-eq-bar";
      bar.style.setProperty("--eq-h", `${10 + ((i * 7 + 5) % 13)}px`);
      bar.style.setProperty("--eq-dur", `${0.42 + ((i * 13) % 5) * 0.11}s`);
      bar.style.setProperty("--eq-del", `${(i % 6) * 0.08}s`);
      eq.appendChild(bar);
    }
    const syncEq = () => {
      const on = radioBtn?.classList.contains("hub-pill-active");
      eq.classList.toggle("active", Boolean(on));
    };
    radioBtn?.addEventListener("click", () => setTimeout(syncEq, 20));
    syncEq();
  }

  // 3. macOS-style Dock Magnification + Active Page Dot
  const dock = document.querySelector(".hub-dock");
  if (dock) {
    const items = Array.from(dock.querySelectorAll(".dock-item"));
    const curPath = location.pathname.replace(/\/+$/, "") || "/home";
    items.forEach((el) => {
      const href = el.getAttribute("href") || "";
      if (href && (curPath.endsWith(href.replace(/^\/\.\//, "/")) || (curPath === "/" && href.includes("home")))) {
        el.classList.add("dock-active");
      }
    });
    dock.addEventListener("mousemove", (e) => {
      items.forEach((item) => {
        const r = item.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        const dist = Math.abs(e.clientX - cx);
        const scale = dist < 110 ? 1 + (1 - dist / 110) * 0.28 : 1;
        const lift = dist < 110 ? -(1 - dist / 110) * 6 : 0;
        item.style.transform = `translateY(${lift.toFixed(1)}px) scale(${scale.toFixed(2)})`;
      });
    });
    dock.addEventListener("mouseleave", () => {
      items.forEach((item) => { item.style.transform = ""; });
    });
  }

  // 4. Daily Quests / Mini Todo Widget
  const todoForm = document.getElementById("hub-todo-form");
  const todoInput = document.getElementById("hub-todo-input");
  const todoList = document.getElementById("hub-todo-list");
  const todoCount = document.getElementById("hub-todo-count");

  function getTodos() {
    try { return JSON.parse(localStorage.getItem("nh-hub-todos") || "[]"); } catch { return []; }
  }
  function saveTodos(list) {
    localStorage.setItem("nh-hub-todos", JSON.stringify(list));
    renderTodos();
  }
  function renderTodos() {
    if (!todoList) return;
    const list = getTodos();
    const doneCount = list.filter((t) => t.done).length;
    if (todoCount) todoCount.textContent = `${doneCount}/${list.length}`;
    todoList.innerHTML = "";
    if (!list.length) {
      todoList.innerHTML = '<li style="font-size:11.5px;color:#64748b;padding:4px 2px;">No quests yet — add one above!</li>';
      return;
    }
    list.forEach((t, idx) => {
      const li = document.createElement("li");
      li.className = "hub-todo-item" + (t.done ? " done" : "");
      const label = document.createElement("span");
      label.textContent = (t.done ? "✓ " : "○ ") + t.text;
      label.style.flex = "1";
      label.style.overflow = "hidden";
      label.style.textOverflow = "ellipsis";
      label.style.whiteSpace = "nowrap";
      li.addEventListener("click", () => {
        const next = getTodos();
        next[idx].done = !next[idx].done;
        saveTodos(next);
      });
      const del = document.createElement("button");
      del.type = "button";
      del.className = "hub-todo-del";
      del.textContent = "✕";
      del.addEventListener("click", (e) => {
        e.stopPropagation();
        const next = getTodos();
        next.splice(idx, 1);
        saveTodos(next);
      });
      li.appendChild(label);
      li.appendChild(del);
      todoList.appendChild(li);
    });
  }
  renderTodos();

  todoForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = (todoInput?.value || "").trim().slice(0, 80);
    if (!text) return;
    const next = getTodos();
    next.unshift({ text, done: false });
    saveTodos(next.slice(0, 20));
    todoInput.value = "";
  });

  // 5. Live Backend Latency Ping Pill
  const pingEl = document.getElementById("hub-ping");
  async function checkPing() {
    if (!pingEl) return;
    const target = window.hydrogenApiUrl ? window.hydrogenApiUrl("/") : "/";
    const t0 = performance.now();
    try {
      await fetch(target, { method: "HEAD", mode: "no-cors", cache: "no-store" });
      const ms = Math.round(performance.now() - t0);
      pingEl.textContent = `⚡ ${ms} ms`;
      pingEl.style.color = ms < 180 ? "#4ade80" : ms < 450 ? "#facc15" : "#f87171";
    } catch {
      pingEl.textContent = "⚡ Offline";
      pingEl.style.color = "#f87171";
    }
  }
  checkPing();
  setInterval(checkPing, 20000);
})();
