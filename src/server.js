import { existsSync, readFileSync } from "node:fs";
import http from "node:http";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";
import chalk from "chalk";
import mime from "mime";
import config from "../config.js";
// import { mountAnalytics } from "./analytics.js";
import { ghGamesProxies, mountGhGames } from "./games.js";
import { injectVersionInfo, resolveVersionInfo } from "./version.js";
import { handleChatUpgrade } from "./chat.js";
import { handleWispUpgrade } from "./workers/wisp.js";

const IS_WORKERS = typeof WebSocketPair !== "undefined";
const { connect } = IS_WORKERS ? await import("cloudflare:sockets") : { connect: undefined };

const routes = [
  { path: "/apps", file: "apps.html" },
  { path: "/chat", file: "chat.html" },
  { path: "/ai", file: "ai.html" },
  { path: "/games", file: "games.html" },
  { path: "/play.html", file: "games.html" },
  { path: "/settings", file: "settings.html" },
  { path: "/tabs", file: "tabs.html" },
  { path: "/newtab", file: "newtab.html" },
  { path: "/newtab.html", file: "newtab.html" },
  { path: "/home", file: "home.html" },
  { path: "/", file: "home.html" },
];

const escapeRegExp = text => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const blockedSiteMatchers = config.blockedSites.map(host => new RegExp(`(^|\\.)${escapeRegExp(host.trim().toLowerCase())}$`, "i"));

const vendorMap = IS_WORKERS ? (await import("../dist/.runtime/vendor-map.cjs")).default : loadNodeVendorMap();

const WISP_PATH = vendorMap?.wisp ?? "/wisp/";
const BUILD_MARKER = vendorMap?.build ? `.${vendorMap.build}` : null;
const IMMUTABLE_CACHE = "public, max-age=31536000, immutable";
const REVALIDATE_CACHE = "no-cache";
const cacheEnabled = config.cache?.enabled === true;

const pageFiles = new Map(routes.map(route => [vendorMap?.routes?.[route.path] || route.path, route.file]));

function projectRoot() {
  return path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
}

function loadNodeVendorMap() {
  const require = createRequire(import.meta.url);
  const file = path.join(projectRoot(), "dist", ".runtime", "vendor-map.cjs");
  return existsSync(file) ? require(file) : null;
}

async function startNodeServer() {
  const { server: wisp } = await import("@mercuryworkshop/wisp-js/server");
  const { createBlockVerdict, setupFiltering } = await import("./filtering/index.js");
  const { default: express } = await import("express");
  const { default: basicAuth } = await import("express-basic-auth");
  const { mountMasqr } = await import("./Masqr.js");
  console.log(chalk.yellow("🚀 Starting server..."));
  const NETLIFY = process.argv.includes("--netlify");

  const require = createRequire(import.meta.url);
  const root = projectRoot();

  const DIST_DIR = path.join(root, "dist");
  const STATIC_DIR = path.join(root, "static");

  if (!vendorMap && process.env.VERCEL) {
    throw new Error("dist/.runtime/vendor-map.cjs is missing on Vercel. The build did not run before the function was packaged.");
  }

  if (NETLIFY && !vendorMap?.netlify) {
    console.log(chalk.red("--netlify needs a Netlify build in dist/. Run `pnpm build:netlify` first."));
    process.exit(1);
  }
  if (!NETLIFY && vendorMap?.netlify) {
    console.log(chalk.red("dist/ is a Netlify build (no server-side Wisp). Run `pnpm start:netlify` to preview it, or `pnpm build` for the normal server build."));
    process.exit(1);
  }

  const SERVE_DIR = vendorMap ? DIST_DIR : STATIC_DIR;
  console.log(chalk.blue(`Serving from ${path.relative(root, SERVE_DIR)}/`));
  if (vendorMap) {
    console.log(chalk.blue(`Build ${vendorMap.build}, proxy scope ${vendorMap.scopes.uv}, scramjet ${vendorMap.scopes.scramjet}`));
  } else if (existsSync(DIST_DIR)) {
    console.log(chalk.yellow("dist/ exists but has no .runtime/vendor-map.cjs, run `pnpm build`. Falling back to static/."));
  }

  const server = http.createServer();
  const app = express();

  function resolvePort() {
    const args = process.argv.slice(2);
    let flag = null;

    for (let i = 0; i < args.length; i++) {
      const arg = args[i];
      if (arg === "--port" || arg === "-p") flag = args[i + 1];
      else if (arg.startsWith("--port=")) flag = arg.slice("--port=".length);
      else continue;

      if (!/^\d+$/.test(flag ?? "") || Number(flag) < 1 || Number(flag) > 65535) {
        console.log(chalk.red(`Invalid port ${JSON.stringify(flag ?? null)}, expected 1-65535.`));
        process.exit(1);
      }
      break;
    }

    return flag ? Number(flag) : process.env.PORT || 3000;
  }

  const PORT = resolvePort();

  wisp.options.allow_loopback_ips = false;
  wisp.options.allow_private_ips = false;

  wisp.options.hostname_blacklist = blockedSiteMatchers.length ? blockedSiteMatchers : null;

  const filteringState = await setupFiltering({ wisp, filtering: config.filtering });
  const blockVerdict = createBlockVerdict({ blocklist: blockedSiteMatchers, policy: filteringState.policy });

  if (NETLIFY) console.log(chalk.yellow("Netlify preview: static files only (plus the /gh-games proxy, which Netlify does with _redirects). No Wisp, password protection or Masqr, as on a static host."));

  if (!NETLIFY && config.challenge !== false) {
    console.log(chalk.green("🔒 Password protection is enabled."));
    app.use(basicAuth({ users: config.users, challenge: true }));
  }

  let masqr = null;
  if (!NETLIFY && config.masqr?.enabled) {
    masqr = mountMasqr(app, {
      decoyBase: path.join(STATIC_DIR, "decoy"),
      decoySet: config.masqr.decoy ?? "default",
      trigger: process.env.MASQR_TRIGGER ?? config.masqr.trigger ?? null,
      searchTrigger: process.env.MASQR_SEARCH_TRIGGER ?? config.masqr.searchTrigger ?? null,
      cloaks: config.masqr.cloaks ?? {},
      sites: config.masqr.sites ?? [],
      decoyOnly: config.masqr.decoyOnly === true,
      secureCookie: config.masqr.secureCookie !== false,
      sessionMs: (config.masqr.sessionDays ?? 30) * 24 * 60 * 60 * 1000,
    });
    console.log(chalk.green("🔑 Masqr gate is enabled"));
  }

  // Hydrogen Hybrid CORS (allows Cloudflare Pages frontend to reach Node backend)
  app.use((req, res, next) => {
    if (req.path.startsWith("/api/") || req.path.startsWith("/filter/")) {
      res.setHeader("Access-Control-Allow-Origin", req.headers.origin || "*");
      res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
      res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
      if (req.method === "OPTIONS") return res.status(204).end();
    }
    next();
  });

  app.post("/masqr/lock", (_req, res) => {
    res.clearCookie("m", { path: "/" });
    res.json({ ok: true });
  });

  const aiDailyUsage = new Map();
  const AI_DAILY_USER_LIMIT = Number(process.env.AI_DAILY_USER_LIMIT || 15);

  function checkAiUserLimit(req) {
    const today = new Date().toISOString().slice(0, 10);
    const ip = String(req.headers["x-forwarded-for"] || req.socket?.remoteAddress || "anon").split(",")[0].trim();
    const key = `${today}:${ip}`;
    const count = aiDailyUsage.get(key) || 0;
    if (count >= AI_DAILY_USER_LIMIT) return { allowed: false, remaining: 0 };
    aiDailyUsage.set(key, count + 1);
    if (aiDailyUsage.size > 5000) {
      for (const k of aiDailyUsage.keys()) {
        if (!k.startsWith(today)) aiDailyUsage.delete(k);
      }
    }
    return { allowed: true, remaining: AI_DAILY_USER_LIMIT - (count + 1) };
  }

  async function callOpenAiCompat(endpoint, apiKey, model, messages) {
    const r = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
      body: JSON.stringify({ model, messages }),
    });
    const j = await r.json().catch(() => ({}));
    const reply = j.choices?.[0]?.message?.content;
    if (r.ok && reply) return { ok: true, reply };
    return { ok: false, status: r.status, error: j.error?.message || `HTTP ${r.status}` };
  }

  app.post("/api/ai", async (req, res) => {
    try {
      const chunks = [];
      for await (const chunk of req) chunks.push(chunk);
      const body = JSON.parse(Buffer.concat(chunks).toString("utf8") || "{}");
      const messages = Array.isArray(body.messages) ? body.messages : [];
      const mode = String(body.mode || "chat");
      const model = String(body.model || "openai");
      const userKey = String(body.apiKey || "").trim();
      const customEndpoint = String(body.endpoint || "").trim();

      const sysPrompts = {
        chat: "You are Hydrogen AI, a helpful, concise, friendly assistant.",
        build: "You are Hydrogen AI App Builder. When asked to build a website, app, or game, output a complete, working, self-contained single-file HTML/CSS/JS inside a single ```html ... ``` code block with modern styling.",
        code: "You are Hydrogen AI Coder. Provide clean, working code with brief explanations.",
        study: "You are Hydrogen AI Study Tutor. Explain concepts clearly step-by-step for students.",
      };
      const fullMessages = [{ role: "system", content: sysPrompts[mode] || sysPrompts.chat }, ...messages];

      // 1. User-supplied personal key (no daily limit)
      if (userKey) {
        let ep = customEndpoint;
        let mdl = model;
        if (!ep) {
          if (/^[a-f0-9]{20,}\.[A-Za-z0-9_-]{10,}$/.test(userKey)) {
            ep = "https://ollama.com/v1/chat/completions";
            mdl = model === "openai" ? "gpt-oss:120b" : model;
          } else if (userKey.startsWith("gsk_")) {
            ep = "https://api.groq.com/openai/v1/chat/completions";
            mdl = "openai/gpt-oss-120b";
          } else if (userKey.startsWith("sk-or-")) {
            ep = "https://openrouter.ai/api/v1/chat/completions";
            mdl = "nvidia/nemotron-3.5-super-vl:free";
          } else if (userKey.startsWith("AIza")) {
            ep = "https://generativelanguage.googleapis.com/v1beta/openai/chat/completions";
            mdl = "gemini-2.5-flash";
          } else if (userKey.startsWith("sk_") || userKey.startsWith("pk_")) {
            ep = "https://gen.pollinations.ai/v1/chat/completions";
            mdl = model === "openai" ? "openai/gpt-5.4-nano" : model;
          } else {
            ep = "https://api.openai.com/v1/chat/completions";
            mdl = model === "openai" ? "gpt-4o-mini" : model;
          }
        }
        const out = await callOpenAiCompat(ep, userKey, mdl, fullMessages);
        if (out.ok) return res.json({ ok: true, reply: out.reply });
        return res.status(502).json({ error: out.error || "API key request failed." });
      }

      // 2. Shared server keys with per-user daily cap & multi-provider fallback
      const providers = [];
      if (process.env.GROQ_API_KEY) {
        providers.push({
          ep: "https://api.groq.com/openai/v1/chat/completions",
          key: process.env.GROQ_API_KEY.trim(),
          mdl: "openai/gpt-oss-120b",
        });
        providers.push({
          ep: "https://api.groq.com/openai/v1/chat/completions",
          key: process.env.GROQ_API_KEY.trim(),
          mdl: "openai/gpt-oss-20b",
        });
      }
      if (process.env.OPENROUTER_API_KEY) {
        providers.push({
          ep: "https://openrouter.ai/api/v1/chat/completions",
          key: process.env.OPENROUTER_API_KEY.trim(),
          mdl: "nvidia/nemotron-3.5-super-vl:free",
        });
      }
      if (process.env.REQUESTY_API_KEY) {
        providers.push({
          ep: "https://router.requesty.ai/v1/chat/completions",
          key: process.env.REQUESTY_API_KEY.trim(),
          mdl: "nvidia/nemotron-3.5-lightning-30b-a3b",
        });
      }
      if (process.env.GEMINI_API_KEY) {
        providers.push({
          ep: "https://generativelanguage.googleapis.com/v1beta/openai/chat/completions",
          key: process.env.GEMINI_API_KEY.trim(),
          mdl: "gemini-2.5-flash",
        });
      }
      if (process.env.OPENAI_API_KEY) {
        providers.push({
          ep: "https://api.openai.com/v1/chat/completions",
          key: process.env.OPENAI_API_KEY.trim(),
          mdl: model === "openai" ? "gpt-4o-mini" : model,
        });
      }
      if (process.env.OLLAMA_API_KEY) {
        providers.push({
          ep: "https://ollama.com/v1/chat/completions",
          key: process.env.OLLAMA_API_KEY.trim(),
          mdl: "gpt-oss:120b",
        });
      }

      if (providers.length > 0) {
        const limit = checkAiUserLimit(req);
        if (!limit.allowed) {
          return res.status(429).json({
            error: `You've used all ${AI_DAILY_USER_LIMIT} free shared messages for today! Click the ⚙️ Sliders icon to paste your own free Groq/Gemini key for unlimited chats, or come back tomorrow.`
          });
        }
        let lastErr = "";
        for (const p of providers) {
          const out = await callOpenAiCompat(p.ep, p.key, p.mdl, fullMessages);
          if (out.ok) return res.json({ ok: true, reply: out.reply, remaining: limit.remaining });
          lastErr = out.error;
        }
        return res.status(502).json({ error: `All AI providers are busy right now (${lastErr}). Try again in a moment!` });
      }

      return res.status(502).json({
        error: "No AI key configured yet. Click the ⚙️ Sliders icon and paste a free Groq (gsk_...), OpenRouter (sk-or-...), or Gemini (AIza...) key!"
      });
    } catch (err) {
      res.status(500).json({ error: "AI request failed: " + (err?.message || "unknown error") });
    }
  });

  mountGhGames(app);

  // --- News Reader proxy (/api/news?src=hn|gaming) ---
  const NEWS_FALLBACK = {
    hn: [
      { title: "WebGPU compute shaders unlock real-time physics in the browser", url: "https://developer.mozilla.org/en-US/docs/Web/API/WebGPU_API", source: "MDN", meta: "Tech" },
      { title: "Inside Node.js 22: native fetch, WebSocket client, and watch mode", url: "https://nodejs.org/en/blog", source: "Node.js", meta: "Runtime" },
      { title: "Building fast glassmorphic desktop UIs with pure CSS variables", url: "https://web.dev/learn/css", source: "web.dev", meta: "Design" },
      { title: "WebAudio API guide: synthesizers, filters, and beat sequencers", url: "https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API", source: "MDN", meta: "Audio" },
      { title: "SQLite, localStorage, and IndexedDB: choosing browser storage", url: "https://developer.mozilla.org/en-US/docs/Web/API/Storage_API", source: "MDN", meta: "Web" },
    ],
    gaming: [
      { title: "Indie spotlight: cozy pixel art builders dominating this season", url: "https://store.steampowered.com/tags/en/Indie/", source: "Steam", meta: "Indie" },
      { title: "Esports weekend recap: major upsets and clutch finals", url: "https://liquipedia.net/", source: "Liquipedia", meta: "Esports" },
      { title: "Retro game preservation hits a new milestone for classic arcade ROMs", url: "https://archive.org/details/internetarcade", source: "Archive", meta: "Retro" },
      { title: "Open-source engines: Godot 4 showcases 2D/3D lighting upgrades", url: "https://godotengine.org/news/", source: "Godot", meta: "Dev" },
      { title: "Speedrunning records fall across classic platformers", url: "https://www.speedrun.com/", source: "Speedrun", meta: "Community" },
    ],
  };
  const safeHttpUrl = (u) => {
    try {
      const parsed = new URL(String(u || ""));
      return parsed.protocol === "http:" || parsed.protocol === "https:" ? parsed.href : "";
    } catch {
      return "";
    }
  };
  app.get("/api/news", async (req, res) => {
    const src = req.query.src === "gaming" ? "gaming" : "hn";
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 5000);
    try {
      if (src === "gaming") {
        const r = await fetch("https://www.reddit.com/r/gaming/top.json?limit=12&t=day", {
          headers: { "User-Agent": "HydrogenOS/1.0" },
          signal: ctrl.signal,
        });
        if (!r.ok) throw new Error("upstream " + r.status);
        const json = await r.json();
        const items = (json?.data?.children || [])
          .map((c) => c?.data)
          .filter((d) => d && d.title && !d.over_18)
          .slice(0, 12)
          .map((d) => ({
            title: String(d.title).slice(0, 160),
            url: safeHttpUrl(d.url_overridden_by_dest || `https://www.reddit.com${d.permalink}`),
            source: "r/gaming",
            meta: `${Number(d.score || 0).toLocaleString()} pts · ${Number(d.num_comments || 0)} comments`,
          }))
          .filter((it) => it.url);
        if (items.length) return res.json({ src, items });
        throw new Error("empty");
      }
      const idsRes = await fetch("https://hacker-news.firebaseio.com/v0/topstories.json", { signal: ctrl.signal });
      if (!idsRes.ok) throw new Error("upstream " + idsRes.status);
      const ids = (await idsRes.json()).slice(0, 12);
      const stories = await Promise.all(
        ids.map((id) =>
          fetch(`https://hacker-news.firebaseio.com/v0/item/${encodeURIComponent(id)}.json`, { signal: ctrl.signal })
            .then((r) => (r.ok ? r.json() : null))
            .catch(() => null),
        ),
      );
      const items = stories
        .filter((s) => s && s.title)
        .map((s) => ({
          title: String(s.title).slice(0, 160),
          url: safeHttpUrl(s.url || `https://news.ycombinator.com/item?id=${s.id}`),
          source: "Hacker News",
          meta: `${Number(s.score || 0)} pts · ${Number(s.descendants || 0)} comments`,
        }))
        .filter((it) => it.url);
      if (items.length) return res.json({ src, items });
      throw new Error("empty");
    } catch {
      return res.json({ src, items: NEWS_FALLBACK[src] || NEWS_FALLBACK.hn, fallback: true });
    } finally {
      clearTimeout(timer);
    }
  });

  const useAssetCache = cacheEnabled && Boolean(vendorMap?.build);
  if (cacheEnabled) {
    console.log(useAssetCache ? chalk.green("📦 Asset caching is enabled (assets cached until the HTML changes)") : chalk.yellow("config.cache.enabled is set but this is not a dist build, so caching is off. Run `pnpm build`."));
  }
  const buildMarker = useAssetCache ? BUILD_MARKER : null;

  function cacheControlFor(filePath) {
    return filePath.includes(buildMarker) ? IMMUTABLE_CACHE : REVALIDATE_CACHE;
  }

  const jsStaticOptions = {
    setHeaders: (res, filePath) => {
      if (useAssetCache && filePath.startsWith(SERVE_DIR)) res.setHeader("Cache-Control", cacheControlFor(filePath));
      const ext = path.extname(filePath);
      if (ext === ".js" || ext === ".mjs") {
        res.type("text/javascript");
        res.setHeader("Service-Worker-Allowed", "/");
      } else if (ext === ".wasm") {
        res.type("application/wasm");
      }
    },
  };

  app.use("/.runtime", (_req, res) => {
    res.sendStatus(404);
  });

  if (!NETLIFY)
    app.post("/filter/verdict", express.json(), async (req, res) => {
      const host = typeof req.body?.host === "string" ? req.body.host.slice(0, 254) : "";
      res.set("Cache-Control", "no-store").json(await blockVerdict(host));
    });

  // if (vendorMap?.analytics) mountAnalytics(app, vendorMap.analytics);

  if (!vendorMap) {
    try {
      const info = await resolveVersionInfo();
      const settingsHtml = injectVersionInfo(readFileSync(path.join(SERVE_DIR, "settings.html"), "utf8"), info).html;
      const sendSettings = (_req, res) => res.type("html").send(settingsHtml);
      app.get("/settings", sendSettings);
      app.get("/settings.html", sendSettings);
    } catch (err) {
      console.warn(chalk.yellow(`Settings version injection skipped, serving placeholders: ${err.message}`));
    }
  }

  app.use(express.static(SERVE_DIR, { ...jsStaticOptions, dotfiles: "ignore", index: false }));

  if (!vendorMap) {
    const { epoxyPath } = require("@mercuryworkshop/epoxy-transport");
    const { baremuxPath } = require("@mercuryworkshop/bare-mux/node");
    const { libcurlPath } = require("@mercuryworkshop/libcurl-transport");
    const { uvPath } = require("@titaniumnetwork-dev/ultraviolet");
    const { scramjetPath } = require("@useinterstellar/scramjet/path");

    const vendorCache = { maxAge: "7d" };
    app.use("/epoxy/", express.static(epoxyPath, vendorCache));
    app.use("/libcurl/", express.static(libcurlPath, vendorCache));
    app.use("/baremux/", express.static(baremuxPath, vendorCache));
    app.use("/assets/ultraviolet/", express.static(uvPath, { ...jsStaticOptions, ...vendorCache }));
    app.use("/assets/scramjet/", express.static(scramjetPath, { ...jsStaticOptions, ...vendorCache }));
  }

  for (const [servePath, file] of pageFiles) {
    app.get(servePath, (_req, res) => {
      if (useAssetCache) res.setHeader("Cache-Control", REVALIDATE_CACHE);
      res.sendFile(path.join(SERVE_DIR, file));
    });
  }

  app.get("/uv/*", (_req, res) => {
    res.setHeader("Cache-Control", "no-store");
    res.type("html").send(`<!doctype html><html><body style="background:#050814;color:#e2e8f0;font-family:sans-serif;display:grid;place-items:center;height:100vh;margin:0"><p>Starting proxy...</p><script>(async()=>{const t=setTimeout(()=>location.reload(),2500);try{const reg=await navigator.serviceWorker.register("/sw.js",{scope:"/uv/"});if(reg.active){clearTimeout(t);location.reload();return;}const w=reg.installing||reg.waiting;if(w){w.addEventListener("statechange",()=>{if(w.state==="activated"){clearTimeout(t);location.reload();}});}}catch{clearTimeout(t);location.reload();}})();</script></body></html>`);
  });

  app.use((_req, res) => {
    res.status(404).sendFile(path.join(SERVE_DIR, "404.html"));
  });

  app.use((err, _req, res, _next) => {
    console.error(err.stack);
    res.status(500).sendFile(path.join(SERVE_DIR, "404.html"));
  });

  server.on("request", (req, res) => {
    app(req, res);
  });

  server.on("upgrade", (req, socket, head) => {
    if (NETLIFY) return socket.destroy();
    const allowedCrossOrigin = [".workers.dev",".xubi.org",".github.io"].some(d=>(req.headers.origin||"").endsWith(d));
    if (!allowedCrossOrigin && masqr && masqr.isGated(req) && !masqr.isAuthorized(req)) return socket.destroy();
    const pathname = new URL(req.url, "http://localhost").pathname;
    if (pathname === "/chat-ws") return handleChatUpgrade(req, socket, head);
    if (pathname !== WISP_PATH) return socket.destroy();
    wisp.routeRequest(req, socket, head);
  });

  server.on("listening", () => {
    console.log(chalk.green(`🌍 Server is running on http://0.0.0.0:${PORT}`));
  });

  server.listen({ port: PORT, host: "0.0.0.0" });
}

const WORKER_NO_MIME_EXTS = new Set([".unityweb"]);

const isBlockedHost = host => blockedSiteMatchers.some(matcher => matcher.test(host));

function plainText(body, status) {
  return new Response(body, { status, headers: { "Content-Type": "text/plain; charset=UTF-8" } });
}

function workerBasicAuthFailure(request) {
  if (!config.challenge) return null;
  const [scheme, value] = (request.headers.get("Authorization") ?? "").split(" ");
  if (scheme === "Basic" && value) {
    const decoded = atob(value);
    const separator = decoded.indexOf(":");
    const user = decoded.slice(0, separator);
    const password = decoded.slice(separator + 1);
    if (separator >= 0 && Object.hasOwn(config.users, user) && config.users[user] === password) return null;
  }
  return new Response("Unauthorized", {
    status: 401,
    headers: { "WWW-Authenticate": 'Basic realm="Interstellar", charset="UTF-8"' },
  });
}

function withWorkerCacheHeaders(response, pathname, { page = false } = {}) {
  if (!cacheEnabled && !page) return response;
  const headers = new Headers(response.headers);
  const immutable = !page && BUILD_MARKER && pathname.includes(BUILD_MARKER);
  headers.set("Cache-Control", immutable ? IMMUTABLE_CACHE : REVALIDATE_CACHE);
  if (pathname.endsWith(".js") || pathname.endsWith(".mjs")) {
    headers.set("Content-Type", "text/javascript");
    headers.set("Service-Worker-Allowed", "/");
  }
  return new Response(response.body, { status: response.status, headers });
}

async function workerNotFound(env, url) {
  const page = await env.ASSETS.fetch(new Request(new URL("/404.html", url)));
  return new Response(page.body, { status: 404, headers: { "Content-Type": "text/html; charset=UTF-8" } });
}

async function workerFilterVerdict(request) {
  let host = "";
  try {
    const body = await request.json();
    host = typeof body?.host === "string" ? body.host.slice(0, 254) : "";
  } catch {}
  const normalized = host.trim().toLowerCase().replace(/\.$/, "");
  const result = normalized && isBlockedHost(normalized) ? { blocked: true, source: "blocklist" } : { blocked: false };
  return new Response(JSON.stringify(result), {
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
  });
}

async function workerGameAsset(pathname, request, env, url) {
  const sources = ghGamesProxies();
  const prefix = Object.keys(sources).find(base => pathname.startsWith(base));
  if (!prefix) return workerNotFound(env, url);
  const target = sources[prefix] + pathname.slice(prefix.length);
  const upstreamHeaders = {};
  const ifNoneMatch = request.headers.get("if-none-match");
  if (ifNoneMatch) upstreamHeaders["If-None-Match"] = ifNoneMatch;

  const upstream = await fetch(target, { headers: upstreamHeaders });
  if (upstream.status === 304) return new Response(null, { status: 304 });
  if (!upstream.ok) return workerNotFound(env, url);

  const ext = new URL(target).pathname.match(/\.[^./]*$/)?.[0] ?? "";
  const headers = {
    "Content-Type": WORKER_NO_MIME_EXTS.has(ext) ? "application/octet-stream" : (mime.getType(ext) ?? "application/octet-stream"),
    "Cache-Control": IMMUTABLE_CACHE,
  };
  const etag = upstream.headers.get("etag");
  const lastModified = upstream.headers.get("last-modified");
  if (etag) headers.ETag = etag;
  if (lastModified) headers["Last-Modified"] = lastModified;
  return new Response(upstream.body, { status: 200, headers });
}

async function workersFetch(request, env) {
  const url = new URL(request.url);
  const { pathname } = url;

  if (pathname === "/.runtime" || pathname.startsWith("/.runtime/")) return plainText("Not found", 404);

  if (pathname === WISP_PATH) return handleWispUpgrade(request, { connect, isBlockedHost });

  const denied = workerBasicAuthFailure(request);
  if (denied) return denied;

  if (request.method === "POST" && pathname === "/filter/verdict") return workerFilterVerdict(request);
  if (pathname.startsWith("/gh-games/")) return workerGameAsset(pathname, request, env, url);

  if (request.method !== "GET" && request.method !== "HEAD") return workerNotFound(env, url);

  const page = pageFiles.get(pathname);
  if (page) {
    const response = await env.ASSETS.fetch(new Request(new URL(`/${page}`, url), request));
    if (!response.ok) return workerNotFound(env, url);
    return withWorkerCacheHeaders(response, pathname, { page: true });
  }

  const response = await env.ASSETS.fetch(request);
  if (response.status === 404) return workerNotFound(env, url);
  return withWorkerCacheHeaders(response, pathname);
}

export default {
  fetch: (request, env) => workersFetch(request, env),
};

if (!IS_WORKERS) await startNodeServer();
