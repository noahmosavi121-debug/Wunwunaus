function isUrl(val = "") {
  return /^http(s?):\/\//.test(val) || (val.includes(".") && val[0] !== " ");
}

function prependHttps(url) {
  return url.startsWith("http://") || url.startsWith("https://") ? url : `https://${url}`;
}

function isScramjetEnabled() {
  return store.get("proxy") === "sj";
}

async function encodeProxyUrl(url) {
  if (isScramjetEnabled()) {
    if (window.__ready) await window.__ready;
    if (window.__urls?.encodeUrl) return window.__urls.encodeUrl(url);
  }
  return `/uv/${__uv$config.encodeUrl ? __uv$config.encodeUrl(url) : window.encode.xor(url)}`;
}

function encodeProxyUrlSync(url) {
  if (isScramjetEnabled() && window.__urls?.encodeUrl) return window.__urls.encodeUrl(url);
  return `/uv/${__uv$config.encodeUrl ? __uv$config.encodeUrl(url) : window.encode.xor(url)}`;
}

window.__mkurl = encodeProxyUrlSync;

function realUrlOf(frame) {
  try {
    const href = frame.contentWindow.location.href;
    if (href.includes("/uv/scramjet/")) return window.__urls?.decodeUrl ? window.__urls.decodeUrl(href) : null;
    if (href.includes("/uv/")) {
      const path = href.replace(window.location.origin, "").replace("/uv/", "");
      return __uv$config.decodeUrl ? __uv$config.decodeUrl(path) : window.decode.xor(path);
    }
    return href;
  } catch {
    return null;
  }
}

function realDestinationOf(url, base) {
  const absolute = resolveAgainst(url, base);
  if (absolute.includes("/uv/scramjet/") && window.__urls?.decodeUrl) return window.__urls.decodeUrl(absolute);
  return absolute;
}

function resolveAgainst(url, base) {
  try {
    return new URL(url, base).href;
  } catch {
    return url;
  }
}

const addressBar = (() => {
  const ZERO_WIDTH_RE = /​|‌|‍|‎|‏|⁠|﻿/g;
  let addressValue = "";
  let addressEditing = false;

  const INTERNAL_PAGES = {
    home: { route: "/newtab", title: "New Tab", displayUrl: "hydrogen://newtab" },
    apps: { route: "/apps", title: "Apps", displayUrl: "hydrogen://apps" },
    games: { route: "/games", title: "Games", displayUrl: "hydrogen://games" },
    settings: { route: "/settings", title: "Settings", displayUrl: "hydrogen://settings" },
  };

  function internalPageForUrl(href) {
    let url;
    try {
      url = new URL(href, window.location.origin);
    } catch {
      return null;
    }
    if (url.origin !== window.location.origin) return null;
    return Object.values(INTERNAL_PAGES).find(page => new URL(page.route, window.location.origin).pathname === url.pathname) ?? null;
  }

  function internalPageOf(frame) {
    try {
      return internalPageForUrl(frame.contentWindow.location.href);
    } catch {
      return null;
    }
  }

  function addrInput() {
    return document.getElementById("input");
  }

  function stripZeroWidth(text) {
    return text.replace(ZERO_WIDTH_RE, "");
  }

  function laceKeywords(url) {
    return window.laceTitle ? window.laceTitle(url, false) : url;
  }

  function renderAddress() {
    const input = addrInput();
    if (!input) return;
    if (!addressValue) input.value = "";
    else input.value = addressEditing ? addressValue : laceKeywords(addressValue);
  }

  function setAddress(url) {
    addressValue = url || "";
    const isInternalApp = /^hydrogen:\/\/(games|apps|settings|chat|ai)$/i.test(addressValue.trim());
    document.body.classList.toggle("app-no-omnibox", isInternalApp);
    renderAddress();
  }

  function setupAddressBar() {
    const input = addrInput();
    if (!input) return;
    input.addEventListener("focus", () => {
      addressEditing = true;
      renderAddress();
      input.select();
    });
    input.addEventListener("blur", () => {
      addressEditing = false;
      renderAddress();
    });

    input.addEventListener("copy", event => {
      try {
        const start = input.selectionStart;
        const end = input.selectionEnd;
        if (start == null || end == null || start === end) return;
        const selected = input.value.slice(start, end);
        const cleaned = stripZeroWidth(selected);
        if (cleaned === selected) return;
        if (event.clipboardData && typeof event.clipboardData.setData === "function") {
          event.clipboardData.setData("text/plain", cleaned);
          event.preventDefault();
        }
      } catch {}
    });
    input.addEventListener("paste", event => {
      try {
        const pasted = event.clipboardData ? event.clipboardData.getData("text/plain") : null;
        if (pasted == null) return;
        const cleaned = stripZeroWidth(pasted);
        if (cleaned === pasted) return;
        event.preventDefault();
        insertCleanText(input, cleaned);
      } catch {}
    });
    renderAddress();
  }

  function insertCleanText(input, text) {
    if (typeof input.setRangeText === "function") {
      const start = input.selectionStart ?? input.value.length;
      const end = input.selectionEnd ?? input.value.length;
      input.setRangeText(text, start, end, "end");
    } else {
      input.value += text;
    }
  }

  function updateAddressBar() {
    const activeIframe = document.querySelector("#frame-container iframe.active");
    if (!activeIframe) return;
    if (activeIframe.dataset.blockedUrl) {
      addressBar.setAddress(activeIframe.dataset.blockedUrl);
      return;
    }

    let currentUrl;
    try {
      if (activeIframe.contentWindow.document.readyState !== "complete") return;
      currentUrl = activeIframe.contentWindow.document.location.href;
    } catch {
      return;
    }

    const input = document.getElementById("input");
    if (!input) return;

    const blockedFrom = new URL(currentUrl).pathname === "/block.html" ? decodeURIComponent(new URL(currentUrl).hash.slice(1)) : "";
    if (blockedFrom.includes("|")) {
      addressBar.setAddress(blockedFrom.slice(blockedFrom.indexOf("|") + 1));
      return;
    }

    const page = internalPageOf(activeIframe);
    if (page) {
      setAddress(page.displayUrl);
      return;
    }

    if (currentUrl.includes("/uv/scramjet/")) {
      if (window.__urls?.decodeUrl) {
        setAddress(window.__urls.decodeUrl(currentUrl));
      } else {
        setAddress(currentUrl);
      }
    } else if (currentUrl.includes("/uv/")) {
      const path = currentUrl.replace(window.location.origin, "").replace("/uv/", "");
      setAddress(__uv$config.decodeUrl ? __uv$config.decodeUrl(path) : window.decode.xor(path));
    } else {
      setAddress(currentUrl.replace(window.location.origin, ""));
    }
  }

  return {
    INTERNAL_PAGES,
    internalPageForUrl,
    internalPageOf,
    setAddress,
    updateAddressBar,
    setupAddressBar,
    stripZeroWidth,
    laceKeywords,
  };
})();

function reload() {
  const activeIframe = document.querySelector("#frame-container iframe.active");
  if (activeIframe) {
    activeIframe.contentWindow.location.reload();
    addressBar.updateAddressBar();
  } else {
    console.error("No active iframe found");
  }
}

function popoutTab() {
  const activeIframe = document.querySelector("#frame-container iframe.active");
  if (!activeIframe) {
    console.error("No active iframe found");
    return;
  }

  const newWindow = window.open("about:blank", "_blank");
  if (!newWindow) return;

  const cloakName = store.get("name") || "My Drive - Google Drive";
  const cloakIcon = store.get("icon") || "https://ssl.gstatic.com/docs/doclist/images/drive_2022q3_32dp.png";

  newWindow.document.title = (window.laceTitle || addressBar.laceKeywords)(cloakName);

  const link = newWindow.document.createElement("link");
  link.rel = "icon";
  link.href = absoluteUrl(encodeURI(cloakIcon));
  newWindow.document.head.appendChild(link);

  const newIframe = newWindow.document.createElement("iframe");
  const style = newIframe.style;
  style.position = "fixed";
  style.top = style.bottom = style.left = style.right = 0;
  style.border = style.outline = "none";
  style.width = style.height = "100%";
  newIframe.src = activeIframe.src;

  newWindow.document.body.appendChild(newIframe);
}

function toggleDevTools() {
  const activeIframe = document.querySelector("#frame-container iframe.active");
  if (!activeIframe) {
    console.error("No active iframe found");
    return;
  }

  const iframeWindow = activeIframe.contentWindow;
  if (!iframeWindow) {
    console.error("No content window found for the active iframe");
    return;
  }

  if (iframeWindow.eruda) {
    if (iframeWindow.eruda._isInit) {
      iframeWindow.eruda.destroy();
    } else {
      console.error("Eruda is not initialized in the active iframe");
    }
    return;
  }

  const iframeDocument = activeIframe.contentDocument;
  if (!iframeDocument) {
    console.error("No content document found for the active iframe");
    return;
  }

  const script = iframeDocument.createElement("script");
  script.src = "https://cdn.jsdelivr.net/npm/eruda";
  script.onload = () => {
    if (!iframeWindow.eruda) {
      console.error("Failed to load Eruda in the active iframe");
      return;
    }
    iframeWindow.eruda.init();
    iframeWindow.eruda.show();
  };
  iframeDocument.head.appendChild(script);
}

function toggleFullscreen() {
  const activeIframe = document.querySelector("#frame-container iframe.active");
  if (!activeIframe) {
    console.error("No active iframe found");
    return;
  }

  if (activeIframe.contentDocument.fullscreenElement) {
    activeIframe.contentDocument.exitFullscreen();
  } else {
    activeIframe.contentDocument.documentElement.requestFullscreen();
  }
}

function goHome() {
  window.location.href = addressBar.INTERNAL_PAGES.home.route;
}

function goBack() {
  const activeIframe = document.querySelector("#frame-container iframe.active");
  if (activeIframe) {
    activeIframe.contentWindow.history.back();
    addressBar.updateAddressBar();
  } else {
    console.error("No active iframe found");
  }
}

function goForward() {
  const activeIframe = document.querySelector("#frame-container iframe.active");
  if (activeIframe) {
    activeIframe.contentWindow.history.forward();
    addressBar.updateAddressBar();
  } else {
    console.error("No active iframe found");
  }
}

window.addEventListener("load", () => {
  navigator.serviceWorker.register("../sw.js", { scope: "/uv/" }).catch(err => console.error("[SW] registration failed:", err));

  const form = document.getElementById("search-form");
  const input = document.getElementById("input");

  addressBar.setupAddressBar();

  if (form && input) {
    form.addEventListener("submit", async event => {
      event.preventDefault();
      await navigateActiveTab(toTargetUrl(input.value));
      input.blur();
    });
  }

  async function navigateFrame(frame, url) {
    if (typeof waitForServiceWorker === "function") await waitForServiceWorker();
    if (window.__settled) await window.__settled();
    const verdict = await window.blockPages.check(url);
    if (verdict) {
      frame.dataset.blockedUrl = url;
      frame.src = window.blockPages.pageUrl(url, verdict);
      frame.dataset.tabUrl = url;
      if (frame.classList.contains("active")) addressBar.setAddress(url);
      return;
    }
    const proxyUrl = await encodeProxyUrl(url);
    delete frame.dataset.blockedUrl;
    frame.src = proxyUrl;
    frame.dataset.tabUrl = url;
    if (frame.classList.contains("active")) addressBar.setAddress(url);
  }

  async function navigateActiveTab(url) {
    const activeIframe = Array.from(document.getElementById("frame-container").querySelectorAll("iframe")).find(f => f.classList.contains("active"));
    if (!activeIframe) {
      console.error("No active iframe found");
      return;
    }
    await navigateFrame(activeIframe, url);
  }

  function toTargetUrl(raw) {
    const formValue = addressBar.stripZeroWidth(String(raw)).trim();
    const engine = store.get("engine") || localStorage.getItem("nh-search-engine") || "https://search.yahoo.com/search?p=";
    return isUrl(formValue) ? prependHttps(formValue) : `${engine}${formValue}`;
  }

  window.addEventListener("message", event => {
    const data = event.data;
    if (event.origin !== location.origin || !data || data.type !== "interstellar:tabs-navigate") return;
    const frame = Array.from(document.querySelectorAll("#frame-container iframe")).find(f => f.contentWindow === event.source);
    if (!frame || !addressBar.stripZeroWidth(String(data.value ?? "")).trim()) return;
    navigateFrame(frame, toTargetUrl(data.value));
  });
});

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("fullscreen-button")?.addEventListener("click", toggleFullscreen);
  document.getElementById("home-page")?.addEventListener("click", goHome);

  const tabToggleBtn = document.getElementById("tabs-button");
  function syncToggleIcon() {
    tabToggleBtn.title = document.body.classList.contains("tabs-collapsed") ? "Show tabs" : "Hide tabs";
  }
  function applyTabsLayout() {
    const vertical = window.store.get("tabsLayout") === "vertical";
    document.body.classList.toggle("tabs-vertical", vertical);
    document.getElementById("layout-button").title = vertical ? "Use horizontal tabs" : "Use vertical tabs";
    syncToggleIcon();
  }
  document.getElementById("layout-button")?.addEventListener("click", () => {
    const next = window.store.get("tabsLayout") === "vertical" ? "horizontal" : "vertical";
    window.store.set("tabsLayout", next);
    applyTabsLayout();
  });
  tabToggleBtn?.addEventListener("click", () => {
    document.body.classList.toggle("tabs-collapsed");
    syncToggleIcon();
  });
  applyTabsLayout();
  window.addEventListener("storage", applyTabsLayout);

  const addTabButton = document.getElementById("add-tab");
  const tabList = document.getElementById("tab-list");
  const iframeContainer = document.getElementById("frame-container");
  let tabCounter = 1;

  addTabButton.addEventListener("click", () => createNewTab(addressBar.INTERNAL_PAGES.home.route));

  function resolveStoredUrl(value) {
    if (!value) return null;
    return value.startsWith("/") ? window.location.origin + value : value;
  }

  function takeHandoffUrl() {
    const url = sessionStorage.getItem("GoUrl");
    sessionStorage.removeItem("GoUrl");
    return url;
  }

  function setAllInactive() {
    for (const tab of tabList.querySelectorAll("li")) tab.classList.remove("active");
    for (const frame of iframeContainer.querySelectorAll("iframe")) frame.classList.remove("active");
  }

  async function openInNewTab(destination) {
    const verdict = await window.blockPages.check(destination);
    if (verdict) {
      createNewTab(window.blockPages.pageUrl(destination, verdict)).dataset.blockedUrl = destination;
      return;
    }
    const proxyUrl = destination.startsWith("/") || destination.startsWith(window.location.origin) ? destination : window.__mkurl ? window.__mkurl(destination) : `/uv/${__uv$config.encodeUrl(destination)}`;
    createNewTab(proxyUrl);
  }

  function handleTopNavigation(event) {
    const isSubmit = event.type === "submit";
    const source = isSubmit ? event.target : event.target?.closest?.("a[target], area[target]");
    if (source?.target?.toLowerCase() !== "_top") return;

    let destination;
    if (isSubmit) {
      if ((source.method || "get").toLowerCase() !== "get") {
        source.target = "_self";
        return;
      }
      const action = new URL(source.action, source.ownerDocument.baseURI);
      action.search = new URLSearchParams(new FormData(source)).toString();
      destination = action.href;
    } else {
      destination = source.href;
    }
    if (!destination) return;

    event.preventDefault();
    openInNewTab(destination);
  }

  function createNewTab(startUrl = null) {
    const newTab = document.createElement("li");
    const tabTitle = document.createElement("span");
    const newIframe = document.createElement("iframe");

    newIframe.sandbox = "allow-same-origin allow-scripts allow-forms allow-pointer-lock allow-modals allow-orientation-lock allow-presentation allow-storage-access-by-user-activation";

    const src = (startUrl && resolveStoredUrl(startUrl)) || window.location.origin + addressBar.INTERNAL_PAGES.home.route;
    const _addrPre = document.getElementById("input"); if (_addrPre && (!startUrl || startUrl.includes("/newtab"))) _addrPre.value = "hydrogen://newtab";
    const startPage = addressBar.internalPageForUrl(src);

    tabTitle.textContent = addressBar.laceKeywords(startPage ? startPage.title : `New Tab ${tabCounter}`);
    tabTitle.className = "t";
    newTab.dataset.tabId = tabCounter;
    newTab.addEventListener("click", switchTab);
    newTab.setAttribute("draggable", true);

    const closeButton = document.createElement("button");
    closeButton.classList.add("close-tab");
    closeButton.innerHTML = "&#10005;";
    closeButton.addEventListener("click", closeTab);

    newTab.appendChild(tabTitle);
    newTab.appendChild(closeButton);
    tabList.appendChild(newTab);

    setAllInactive();
    newTab.classList.add("active");

    newIframe.dataset.tabId = tabCounter;
    newIframe.classList.add("active");
    if (startPage) addressBar.setAddress(startPage.displayUrl);

    newIframe.addEventListener("load", () => {
      const page = addressBar.internalPageOf(newIframe);
      try {
        const title = newIframe.contentDocument?.title;
        tabTitle.textContent = addressBar.laceKeywords(page ? page.title : title && title.length > 1 ? title : "New Tab");

        newIframe.contentWindow.open = url => {
          const blank = !url || url === "about:blank";
          const target = blank ? null : realDestinationOf(String(url), realUrlOf(newIframe));
          const proxyUrl = blank ? null : window.__mkurl ? window.__mkurl(target) : `/uv/${__uv$config.encodeUrl(target)}`;
          return createNewTab(proxyUrl).contentWindow;
        };

        const formProto = newIframe.contentWindow.HTMLFormElement.prototype;
        for (const method of ["submit", "requestSubmit"]) {
          const original = formProto[method];
          formProto[method] = function (...args) {
            if (this.target?.toLowerCase() === "_top") this.target = "_self";
            return original.apply(this, args);
          };
        }

        const doc = newIframe.contentDocument;
        doc.addEventListener("click", handleTopNavigation, true);
        doc.addEventListener("submit", handleTopNavigation, true);
      } catch {}
      addressBar.updateAddressBar();
    });

    iframeContainer.appendChild(newIframe);

    if (window.__settled) {
      window.__settled().then(() => {
        newIframe.src = src;
      });
    } else {
      newIframe.src = src;
    }
    tabCounter += 1;
    return newIframe;
  }

  function closeTab(event) {
    event.stopPropagation();
    const tabId = event.target.closest("li").dataset.tabId;
    const tabToRemove = tabList.querySelector(`[data-tab-id='${tabId}']`);
    const iframeToRemove = iframeContainer.querySelector(`[data-tab-id='${tabId}']`);

    if (!tabToRemove || !iframeToRemove) return;

    tabToRemove.remove();
    iframeToRemove.remove();

    const remainingTabs = Array.from(tabList.querySelectorAll("li"));
    if (remainingTabs.length === 0) {
      tabCounter = 0;
      addressBar.setAddress("");
      return;
    }

    const nextTab = remainingTabs[0];
    const nextIframe = iframeContainer.querySelector(`[data-tab-id='${nextTab.dataset.tabId}']`);
    setAllInactive();
    nextTab.classList.add("active");
    if (nextIframe) nextIframe.classList.add("active");
  }

  function switchTab(event) {
    const tabId = event.target.closest("li").dataset.tabId;
    setAllInactive();

    const selectedTab = tabList.querySelector(`[data-tab-id='${tabId}']`);
    const selectedIframe = iframeContainer.querySelector(`[data-tab-id='${tabId}']`);

    if (selectedTab) {
      selectedTab.classList.add("active");
    } else {
      console.error("No selected tab found with ID:", tabId);
    }

    if (selectedIframe) {
      selectedIframe.classList.add("active");
      addressBar.updateAddressBar();
      const _ai = document.getElementById("input");
      if (_ai && (!_ai.value || _ai.value === "about:blank")) _ai.value = "hydrogen://newtab";
    } else {
      console.error("No selected iframe found with ID:", tabId);
    }
  }

  let dragTab = null;

  tabList.addEventListener("dragstart", event => {
    dragTab = event.target;
  });
  tabList.addEventListener("dragover", event => {
    event.preventDefault();
    const targetTab = event.target;
    if (targetTab.tagName === "LI" && targetTab !== dragTab) {
      const children = Array.from(tabList.children);
      const targetIndex = children.indexOf(targetTab);
      const dragIndex = children.indexOf(dragTab);
      tabList.insertBefore(dragTab, targetIndex < dragIndex ? targetTab : targetTab.nextSibling);
    }
  });
  tabList.addEventListener("dragend", () => {
    dragTab = null;
  });

  createNewTab(takeHandoffUrl());
});

if (navigator.userAgent.includes("Chrome")) {
  window.addEventListener("resize", () => {
    navigator.keyboard.lock(["Escape"]);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const sel = document.getElementById("tabs-engine-select");
  if (!sel || !window.store) return;
  const cur = store.get("engine") || localStorage.getItem("nh-search-engine") || "https://search.yahoo.com/search?p=";
  if (Array.from(sel.options).some(o => o.value === cur)) sel.value = cur;
  sel.addEventListener("change", () => { store.set("engine", sel.value); localStorage.setItem("nh-search-engine", sel.value); });
});


// Hydrogen 100x Tabs Upgrade: Progress Bar, Bookmarks, Duplicate & Reopen Closed Tab
(() => {
  const closedStack = [];
  const prog = document.getElementById("tabs-progress");
  let progTimer = null;

  window.flashTabProgress = function () {
    if (!prog) return;
    clearTimeout(progTimer);
    prog.style.opacity = "1";
    prog.style.width = "35%";
    setTimeout(() => { prog.style.width = "75%"; }, 140);
    progTimer = setTimeout(() => {
      prog.style.width = "100%";
      setTimeout(() => {
        prog.style.opacity = "0";
        prog.style.width = "0%";
      }, 220);
    }, 800);
  };

  // Track closed tabs via click delegation on .close-tab
  document.addEventListener("click", (e) => {
    const closeBtn = e.target?.closest?.(".close-tab");
    if (!closeBtn) return;
    const li = closeBtn.closest("li");
    const id = li?.dataset?.tabId;
    const frame = id ? document.querySelector(`#frame-container iframe[data-tab-id="${id}"]`) : null;
    if (frame?.src) closedStack.push(frame.src);
  }, true);

  window.reopenClosedTab = function () {
    const last = closedStack.pop();
    if (!last) return;
    if (typeof window.openInNewTab === "function") window.openInNewTab(last);
    else {
      const addBtn = document.getElementById("add-tab");
      addBtn?.click();
      setTimeout(() => {
        const active = document.querySelector("#frame-container iframe.active");
        if (active) active.src = last;
      }, 60);
    }
  };

  window.duplicateActiveTab = function () {
    const active = document.querySelector("#frame-container iframe.active");
    if (!active) return;
    const targetSrc = active.src || "/newtab";
    const addBtn = document.getElementById("add-tab");
    addBtn?.click();
    setTimeout(() => {
      const nextActive = document.querySelector("#frame-container iframe.active");
      if (nextActive) nextActive.src = targetSrc;
    }, 60);
  };

  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === "t") {
      e.preventDefault();
      window.reopenClosedTab();
    }
  });

  function getBookmarks() {
    try { return JSON.parse(localStorage.getItem("nh-bookmarks") || "[]"); } catch { return []; }
  }
  function saveBookmarks(list) {
    localStorage.setItem("nh-bookmarks", JSON.stringify(list));
    renderBookmarksBar();
    syncBookmarkStar();
  }
  function currentTabAddress() {
    const inp = document.getElementById("input");
    return (inp?.value || "").replace(/[\u200B-\u200D\uFEFF]/g, "").trim();
  }
  function syncBookmarkStar() {
    const btn = document.getElementById("bookmark-btn");
    if (!btn) return;
    const url = currentTabAddress();
    const exists = url && getBookmarks().some((b) => b.url === url);
    btn.innerHTML = exists ? '<i class="fa-solid fa-star" style="color:#facc15;"></i>' : '<i class="fa-regular fa-star"></i>';
  }
  function renderBookmarksBar() {
    const bar = document.getElementById("tabs-bookmarks-bar");
    if (!bar) return;
    const list = getBookmarks();
    bar.innerHTML = "";
    if (!list.length) {
      bar.innerHTML = '<span style="font-size:11.5px;color:#64748b;">No bookmarks yet — click ☆ in the address bar to save a site!</span>';
      return;
    }
    list.forEach((bm) => {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "tabs-bm-chip";
      chip.textContent = bm.title || bm.url;
      chip.addEventListener("click", () => {
        const inp = document.getElementById("input");
        const form = document.getElementById("search-form");
        if (inp && form) {
          inp.value = bm.url;
          form.dispatchEvent(new Event("submit", { cancelable: true, bubbles: true }));
        }
      });
      bar.appendChild(chip);
    });
  }

  window.toggleBookmarkCurrent = function () {
    const url = currentTabAddress();
    if (!url) return;
    const list = getBookmarks();
    const idx = list.findIndex((b) => b.url === url);
    if (idx >= 0) {
      list.splice(idx, 1);
    } else {
      let title = url;
      try {
        if (url.startsWith("http")) title = new URL(url).hostname.replace(/^www\./, "");
      } catch {}
      list.unshift({ title, url });
    }
    saveBookmarks(list.slice(0, 20));
  };

  window.toggleBookmarksBar = function () {
    const bar = document.getElementById("tabs-bookmarks-bar");
    const container = document.getElementById("frame-container");
    if (!bar) return;
    const show = bar.style.display === "none";
    bar.style.display = show ? "flex" : "none";
    if (container) container.style.marginTop = show ? "32px" : "";
    renderBookmarksBar();
  };

  document.getElementById("search-form")?.addEventListener("submit", () => {
    window.flashTabProgress();
    setTimeout(syncBookmarkStar, 350);
  });
  setInterval(syncBookmarkStar, 1500);
})();


// Hydrogen v3 Cosmic: Zen Mode & Floating Notes
(() => {
  let zen = false;
  window.toggleZenMode = function () {
    zen = !zen;
    const nav = document.getElementById("right-side-nav");
    const bar = document.querySelector(".browser-bar");
    const bm = document.getElementById("tabs-bookmarks-bar");
    const frame = document.getElementById("frame-container");
    const exitPill = document.getElementById("zen-exit-pill");
    if (nav) nav.style.display = zen ? "none" : "";
    if (bar) bar.style.display = zen ? "none" : "";
    if (bm && zen) bm.style.display = "none";
    if (frame) {
      frame.style.top = zen ? "0" : "";
      frame.style.height = zen ? "100vh" : "";
    }
    if (exitPill) exitPill.style.display = zen ? "inline-flex" : "none";
  };

  document.addEventListener("keydown", (e) => {
    if (e.altKey && e.key.toLowerCase() === "z") {
      e.preventDefault();
      window.toggleZenMode();
    }
  });

  const notesArea = document.getElementById("tabs-notes-area");
  if (notesArea) {
    notesArea.value = localStorage.getItem("nh-tabs-notes") || "";
    notesArea.addEventListener("input", () => {
      localStorage.setItem("nh-tabs-notes", notesArea.value);
    });
  }
  window.toggleTabsNotes = function () {
    const panel = document.getElementById("tabs-notes-panel");
    if (!panel) return;
    panel.style.display = panel.style.display === "none" ? "block" : "none";
  };
})();


// Hydrogen Hideable Omnibox
(() => {
  window.toggleOmnibox = function () {
    const hidden = document.body.classList.toggle("omnibox-hidden");
    const restore = document.getElementById("omnibox-restore-pill");
    const bm = document.getElementById("tabs-bookmarks-bar");
    if (hidden && bm) bm.style.display = "none";
    if (restore) {
      restore.style.display = hidden ? "inline-flex" : "none";
      restore.style.top = document.body.classList.contains("tabs-collapsed") ? "10px" : "44px";
    }
    localStorage.setItem("nh-omnibox-hidden", hidden ? "1" : "0");
  };

  if (localStorage.getItem("nh-omnibox-hidden") === "1") {
    document.body.classList.add("omnibox-hidden");
    const restore = document.getElementById("omnibox-restore-pill");
    if (restore) restore.style.display = "inline-flex";
  }

  document.addEventListener("keydown", (e) => {
    if (e.altKey && e.key.toLowerCase() === "o") {
      e.preventDefault();
      window.toggleOmnibox();
    }
  });
})();

// Hide tab chrome when opened with ?embed=1 inside an OS window
(() => {
  try {
    const params = new URLSearchParams(window.location.search);
    if (params.get("embed") === "1") {
      document.body.classList.add("os-embed");
    }
  } catch {}
})();
