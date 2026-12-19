// Hydrogen Hybrid Backend Config
// Automatically uses same-origin ("") on Node/Render/localhost,
// and points to your Render backend on static hosts (GitHub Pages / Cloudflare Workers).
const _h = typeof location !== "undefined" ? location.hostname : "";
const _isNodeSelf = _h === "localhost" || _h === "127.0.0.1" || _h.endsWith(".onrender.com");
window.HYDROGEN_BACKEND = _isNodeSelf ? "" : "https://wunwunaus-7oxk.onrender.com";

window.hydrogenApiUrl = function (path) {
  const base = (window.HYDROGEN_BACKEND || "").replace(/\/+$/, "");
  return base ? `${base}${path}` : path;
};

window.hydrogenWsUrl = function (path) {
  const base = (window.HYDROGEN_BACKEND || "").replace(/\/+$/, "");
  if (base) {
    return base.replace(/^https:/i, "wss:").replace(/^http:/i, "ws:") + path;
  }
  const proto = location.protocol === "https:" ? "wss:" : "ws:";
  return `${proto}//${location.host}${path}`;
};
