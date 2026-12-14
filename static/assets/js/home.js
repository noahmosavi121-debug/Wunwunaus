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
