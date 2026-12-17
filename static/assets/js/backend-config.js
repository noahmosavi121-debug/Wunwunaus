// Hydrogen Hybrid Backend Config
// Leave empty ("") when running directly on your Node.js server.
// When hosting static/ on Cloudflare Pages, set this to your Node.js backend URL (no trailing slash):
// Example: window.HYDROGEN_BACKEND = "https://wunwunaus.onrender.com";
window.HYDROGEN_BACKEND = (window.HYDROGEN_BACKEND || "").replace(/\/+$/, "");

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
