import { cpSync, rmSync, mkdirSync } from "node:fs";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { epoxyPath } = require("@mercuryworkshop/epoxy-transport");
const { baremuxPath } = require("@mercuryworkshop/bare-mux/node");
const { libcurlPath } = require("@mercuryworkshop/libcurl-transport");
const { uvPath } = require("@titaniumnetwork-dev/ultraviolet");
const { scramjetPath } = require("@useinterstellar/scramjet/path");

rmSync("dist", { recursive: true, force: true });
mkdirSync("dist", { recursive: true });
cpSync(epoxyPath, "dist/epoxy", { recursive: true });
cpSync(libcurlPath, "dist/libcurl", { recursive: true });
cpSync(baremuxPath, "dist/baremux", { recursive: true });
cpSync(uvPath, "dist/assets/ultraviolet", { recursive: true });
cpSync(scramjetPath, "dist/assets/scramjet", { recursive: true });
cpSync("static", "dist", { recursive: true });
cpSync("static/home.html", "dist/index.html");
console.log("Cloudflare dist/ ready!");
