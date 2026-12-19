/* Hydrogen OS — 12 Real Built-In Desktop Apps */
(() => {
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const download = (name, content, type = "text/plain") => {
    const a = document.createElement("a");
    const url = URL.createObjectURL(new Blob([content], { type }));
    a.href = url; a.download = name; a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const EXTRA_APPS = [
    { id: "md", title: "Markdown Editor", icon: "fa-file-lines", type: "ext", w: 780, h: 520 },
    { id: "sheets", title: "Spreadsheet Lite", icon: "fa-table", type: "ext", w: 780, h: 510 },
    { id: "photos", title: "Photo Studio / Meme Maker", icon: "fa-wand-magic-sparkles", type: "ext", w: 780, h: 560 },
    { id: "pixel", title: "Pixel Art Editor", icon: "fa-border-all", type: "ext", w: 620, h: 520 },
    { id: "study", title: "Flashcards & Study Deck", icon: "fa-layer-group", type: "ext", w: 620, h: 490 },
    { id: "wallet", title: "Budget / Wallet", icon: "fa-wallet", type: "ext", w: 640, h: 470 },
    { id: "news", title: "Tech & Gaming News", icon: "fa-newspaper", type: "ext", w: 640, h: 520 },
    { id: "graph", title: "Calculator Pro / Grapher", icon: "fa-chart-area", type: "ext", w: 680, h: 500 },
    { id: "piano", title: "Piano / Synth Keyboard", icon: "fa-keyboard", type: "ext", w: 760, h: 360 },
    { id: "habits", title: "Habit Tracker", icon: "fa-circle-check", type: "ext", w: 600, h: 500 },
    { id: "clip", title: "Clipboard History", icon: "fa-clipboard", type: "ext", w: 460, h: 460 },
    { id: "snip", title: "Screenshot / Snip Tool", icon: "fa-camera", type: "ext", w: 500, h: 420 },
  ];

  window.OS_EXTRA_APPS = EXTRA_APPS;

  // Lightweight safe Markdown -> HTML renderer
  function renderMd(md) {
    let html = esc(md);
    html = html.replace(/```([\s\S]*?)```/g, (_, code) => `<pre><code>${code.trim()}</code></pre>`);
    html = html.replace(/`([^`]+)`/g, "<code>$1</code>");
    html = html.replace(/^### (.*)$/gm, "<h3>$1</h3>");
    html = html.replace(/^## (.*)$/gm, "<h2>$1</h2>");
    html = html.replace(/^# (.*)$/gm, "<h1>$1</h1>");
    html = html.replace(/^&gt; (.*)$/gm, "<blockquote>$1</blockquote>");
    html = html.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    html = html.replace(/\*([^*]+)\*/g, "<em>$1</em>");
    html = html.replace(/^- (.*)$/gm, "• $1<br>");
    html = html.replace(/\n/g, "<br>");
    return html;
  }

  window.osBuildExtraApp = function (app, wrap) {
    // 1. Markdown Editor
    if (app.id === "md") {
      wrap.innerHTML = `
        <div class="os-app-flex">
          <div class="os-app-toolbar">
            <span class="os-stat-pill" id="md-wc">0 words</span>
            <button class="os-app-btn" id="md-dl-md">Download .md</button>
            <button class="os-app-btn primary" id="md-dl-html">Export Dark .html</button>
          </div>
          <div class="md-split">
            <textarea class="os-app-ta" id="md-in" placeholder="# Write Markdown..."></textarea>
            <div class="md-preview" id="md-out"></div>
          </div>
        </div>`;
      const ta = wrap.querySelector("#md-in"), out = wrap.querySelector("#md-out"), wc = wrap.querySelector("#md-wc");
      ta.value = localStorage.getItem("os-md-doc") || "# Hydrogen Notes\n\nWrite **bold**, *italic*, `code`, or lists:\n- Fast offline editor\n- Auto-saved locally\n\n> Tip: Export as a dark HTML page!";
      const sync = () => {
        localStorage.setItem("os-md-doc", ta.value);
        out.innerHTML = renderMd(ta.value);
        const words = ta.value.trim() ? ta.value.trim().split(/\s+/).length : 0;
        wc.textContent = `${words} words • ${ta.value.length} chars`;
      };
      ta.addEventListener("input", sync); sync();
      wrap.querySelector("#md-dl-md").onclick = () => download("note.md", ta.value, "text/markdown");
      wrap.querySelector("#md-dl-html").onclick = () => {
        const doc = `<!doctype html><html><head><meta charset="utf-8"><title>Note</title><style>body{background:#050816;color:#e2e8f0;font-family:system-ui,sans-serif;max-width:760px;margin:40px auto;padding:0 20px;line-height:1.6}code{background:#1e293b;padding:2px 6px;border-radius:4px}pre{background:#0b1120;padding:12px;border-radius:8px}blockquote{border-left:3px solid #00e5ff;padding-left:12px;color:#94a3b8}</style></head><body>${renderMd(ta.value)}</body></html>`;
        download("note.html", doc, "text/html");
      };
      return true;
    }

    // 2. Spreadsheet Lite
    if (app.id === "sheets") {
      const ROWS = 14, COLS = 7;
      const letters = "ABCDEFG";
      let data = {};
      try { data = JSON.parse(localStorage.getItem("os-sheet-data") || "{}"); } catch {}
      if (!Object.keys(data).length) {
        data = { A1: "Item", B1: "Cost", A2: "Lunch", B2: "12", A3: "Game", B3: "25", A4: "Snacks", B4: "8", A5: "Total", B5: "=SUM(B2:B4)", A6: "Average", B6: "=AVG(B2:B4)" };
      }
      wrap.innerHTML = `
        <div class="os-app-flex">
          <div class="os-app-toolbar">
            <span class="os-stat-pill" id="sh-cell">A1</span>
            <input class="os-app-in" id="sh-fx" style="flex:1;min-width:140px;" placeholder="Value or =SUM(B2:B4) / =AVG(B2:B4) / =A2+B2" />
            <label class="os-app-btn">Import CSV<input id="sh-imp" type="file" accept=".csv,text/csv" hidden /></label>
            <button class="os-app-btn primary" id="sh-exp">Export CSV</button>
          </div>
          <div class="sh-wrap"><table class="sh-table" id="sh-tbl"></table></div>
        </div>`;
      const tbl = wrap.querySelector("#sh-tbl"), fx = wrap.querySelector("#sh-fx"), pill = wrap.querySelector("#sh-cell");
      let activeKey = "A1";

      const rangeVals = (ref) => {
        const m = ref.match(/^([A-G])(\d+):([A-G])(\d+)$/i);
        if (!m) return [];
        const c1 = letters.indexOf(m[1].toUpperCase()), c2 = letters.indexOf(m[3].toUpperCase());
        const r1 = Number(m[2]), r2 = Number(m[4]);
        const vals = [];
        for (let r = Math.min(r1, r2); r <= Math.max(r1, r2); r++) {
          for (let c = Math.min(c1, c2); c <= Math.max(c1, c2); c++) {
            const n = parseFloat(evalCell(`${letters[c]}${r}`, 1));
            if (Number.isFinite(n)) vals.push(n);
          }
        }
        return vals;
      };
      const evalCell = (k, depth = 0) => {
        if (depth > 6) return "#LOOP";
        const raw = String(data[k] ?? "");
        if (!raw.startsWith("=")) return raw;
        const body = raw.slice(1).trim();
        const sm = body.match(/^SUM\(([^)]+)\)$/i);
        if (sm) return String(Number(rangeVals(sm[1].trim()).reduce((a, b) => a + b, 0).toFixed(4)));
        const am = body.match(/^AVG\(([^)]+)\)$/i);
        if (am) { const vs = rangeVals(am[1].trim()); return vs.length ? String(Number((vs.reduce((a, b) => a + b, 0) / vs.length).toFixed(4))) : "0"; }
        try {
          const expr = body.replace(/\b([A-G])(\d+)\b/gi, (_, col, row) => String(parseFloat(evalCell(`${col.toUpperCase()}${row}`, depth + 1)) || 0));
          if (!/^[0-9+\-*/().%\s]+$/.test(expr)) return "#ERR";
          const val = Function(`"use strict"; return (${expr});`)();
          return Number.isFinite(val) ? String(Number(val.toFixed(4))) : "#ERR";
        } catch { return "#ERR"; }
      };

      const render = () => {
        localStorage.setItem("os-sheet-data", JSON.stringify(data));
        let h = `<thead><tr><th style="min-width:34px;"></th>`;
        for (let c = 0; c < COLS; c++) h += `<th>${letters[c]}</th>`;
        h += `</tr></thead><tbody>`;
        for (let r = 1; r <= ROWS; r++) {
          h += `<tr><th>${r}</th>`;
          for (let c = 0; c < COLS; c++) {
            const k = `${letters[c]}${r}`;
            h += `<td><input data-k="${k}" value="${esc(evalCell(k))}" /></td>`;
          }
          h += `</tr>`;
        }
        h += `</tbody>`;
        tbl.innerHTML = h;
        tbl.querySelectorAll("input").forEach((inp) => {
          inp.addEventListener("focus", () => {
            activeKey = inp.dataset.k;
            pill.textContent = activeKey;
            fx.value = data[activeKey] || "";
            inp.value = data[activeKey] || "";
          });
          inp.addEventListener("blur", () => {
            data[inp.dataset.k] = inp.value;
            render();
          });
          inp.addEventListener("keydown", (e) => { if (e.key === "Enter") inp.blur(); });
        });
      };
      fx.addEventListener("keydown", (e) => {
        if (e.key === "Enter") { data[activeKey] = fx.value; render(); }
      });
      wrap.querySelector("#sh-exp").onclick = () => {
        const lines = [];
        for (let r = 1; r <= ROWS; r++) {
          lines.push(Array.from({ length: COLS }, (_, c) => `"${evalCell(`${letters[c]}${r}`).replace(/"/g, '""')}"`).join(","));
        }
        download("sheet.csv", lines.join("\n"), "text/csv");
      };
      wrap.querySelector("#sh-imp").onchange = (e) => {
        const f = e.target.files?.[0];
        if (!f) return;
        f.text().then((txt) => {
          data = {};
          txt.split(/\r?\n/).slice(0, ROWS).forEach((line, ri) => {
            line.split(",").slice(0, COLS).forEach((val, ci) => { data[`${letters[ci]}${ri + 1}`] = val.replace(/^"|"$/g, ""); });
          });
          render();
        });
      };
      render();
      return true;
    }

    // 3. Photo Studio / Meme Maker
    if (app.id === "photos") {
      wrap.innerHTML = `
        <div class="os-app-flex">
          <div class="os-app-toolbar">
            <label class="os-app-btn primary">Upload Photo<input id="ph-file" type="file" accept="image/*" hidden /></label>
            <select class="os-app-sel" id="ph-flt">
              <option value="none">Normal</option>
              <option value="blur(4px)">Blur</option>
              <option value="contrast(1.65) saturate(1.25)">High Contrast</option>
              <option value="hue-rotate(285deg) saturate(1.9) contrast(1.2)">Vaporwave</option>
              <option value="grayscale(1) contrast(1.15)">B &amp; W</option>
              <option value="sepia(0.85) contrast(1.1)">Vintage</option>
            </select>
            <input class="os-app-in" id="ph-top" placeholder="Top meme text" style="width:120px;" />
            <input class="os-app-in" id="ph-bot" placeholder="Bottom meme text" style="width:120px;" />
            <input type="color" id="ph-col" value="#00e5ff" title="Brush color" />
            <button class="os-app-btn" id="ph-draw">Draw: Off</button>
            <button class="os-app-btn" id="ph-crop">Crop 10%</button>
            <button class="os-app-btn primary" id="ph-dl">Download PNG</button>
          </div>
          <div class="ph-stage"><canvas id="ph-cv" width="640" height="400"></canvas></div>
        </div>`;
      const cv = wrap.querySelector("#ph-cv"), ctx = cv.getContext("2d");
      let img = null, drawOn = false, drawing = false;
      const strokes = [];

      const render = () => {
        ctx.clearRect(0, 0, cv.width, cv.height);
        ctx.save();
        ctx.filter = wrap.querySelector("#ph-flt").value;
        if (img) ctx.drawImage(img, 0, 0, cv.width, cv.height);
        else {
          const g = ctx.createLinearGradient(0, 0, cv.width, cv.height);
          g.addColorStop(0, "#0f172a"); g.addColorStop(0.5, "#1e1b4b"); g.addColorStop(1, "#064e3b");
          ctx.fillStyle = g; ctx.fillRect(0, 0, cv.width, cv.height);
          ctx.fillStyle = "rgba(255,255,255,0.65)"; ctx.font = "700 20px Inter,sans-serif"; ctx.textAlign = "center";
          ctx.fillText("Upload a photo or draw & add meme text!", cv.width / 2, cv.height / 2);
        }
        ctx.restore();
        strokes.forEach((s) => {
          ctx.strokeStyle = s.c; ctx.lineWidth = 4; ctx.lineCap = "round";
          ctx.beginPath(); s.pts.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y))); ctx.stroke();
        });
        const top = wrap.querySelector("#ph-top").value.trim().toUpperCase();
        const bot = wrap.querySelector("#ph-bot").value.trim().toUpperCase();
        ctx.textAlign = "center"; ctx.font = "900 36px Impact, Inter, sans-serif";
        ctx.lineWidth = 5; ctx.strokeStyle = "#000"; ctx.fillStyle = "#fff";
        if (top) { ctx.strokeText(top, cv.width / 2, 46); ctx.fillText(top, cv.width / 2, 46); }
        if (bot) { ctx.strokeText(bot, cv.width / 2, cv.height - 20); ctx.fillText(bot, cv.width / 2, cv.height - 20); }
      };
      wrap.querySelector("#ph-file").onchange = (e) => {
        const f = e.target.files?.[0]; if (!f) return;
        const im = new Image();
        im.onload = () => { img = im; render(); };
        im.src = URL.createObjectURL(f);
      };
      ["#ph-flt", "#ph-top", "#ph-bot"].forEach((id) => wrap.querySelector(id).addEventListener("input", render));
      wrap.querySelector("#ph-draw").onclick = (e) => { drawOn = !drawOn; e.target.textContent = `Draw: ${drawOn ? "On" : "Off"}`; e.target.classList.toggle("active", drawOn); };
      wrap.querySelector("#ph-crop").onclick = () => {
        if (!img) return;
        const temp = document.createElement("canvas");
        temp.width = Math.round(cv.width * 0.8); temp.height = Math.round(cv.height * 0.8);
        temp.getContext("2d").drawImage(img, img.width * 0.1, img.height * 0.1, img.width * 0.8, img.height * 0.8, 0, 0, temp.width, temp.height);
        const im2 = new Image(); im2.onload = () => { img = im2; render(); }; im2.src = temp.toDataURL();
      };
      const pt = (e) => { const r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) * (cv.width / r.width), y: (e.clientY - r.top) * (cv.height / r.height) }; };
      cv.addEventListener("pointerdown", (e) => { if (!drawOn) return; drawing = true; strokes.push({ c: wrap.querySelector("#ph-col").value, pts: [pt(e)] }); render(); });
      cv.addEventListener("pointermove", (e) => { if (!drawing) return; strokes[strokes.length - 1].pts.push(pt(e)); render(); });
      window.addEventListener("pointerup", () => { drawing = false; });
      wrap.querySelector("#ph-dl").onclick = () => { const a = document.createElement("a"); a.download = "hydrogen-studio.png"; a.href = cv.toDataURL("image/png"); a.click(); };
      render();
      return true;
    }

    // 4. Pixel Art Editor
    if (app.id === "pixel") {
      let size = 16, tool = "pen", color = "#00e5ff", onion = false;
      let grid = Array(size * size).fill("");
      let prevGrid = Array(size * size).fill("");
      const palette = ["#00e5ff", "#38bdf8", "#818cf8", "#a855f7", "#ec4899", "#f43f5e", "#f97316", "#facc15", "#34d399", "#10b981", "#ffffff", "#94a3b8", "#334155", "#0f172a", "#78350f", "#000000"];
      wrap.innerHTML = `
        <div class="os-app-flex">
          <div class="os-app-toolbar">
            <select class="os-app-sel" id="px-sz"><option value="16">16×16</option><option value="32">32×32</option></select>
            <button class="os-app-btn active" data-t="pen">Pen</button>
            <button class="os-app-btn" data-t="fill">Bucket</button>
            <button class="os-app-btn" data-t="erase">Erase</button>
            <button class="os-app-btn" id="px-onion">Onion</button>
            <button class="os-app-btn" id="px-clr">Clear</button>
            <button class="os-app-btn primary" id="px-dl">PNG</button>
          </div>
          <div class="px-body">
            <div class="px-canvas-wrap"><canvas id="px-cv" width="352" height="352"></canvas></div>
            <div><div class="px-palette" id="px-pal"></div><input type="color" id="px-col" value="#00e5ff" style="margin-top:10px;width:100%;" /></div>
          </div>
        </div>`;
      const cv = wrap.querySelector("#px-cv"), ctx = cv.getContext("2d");
      const draw = () => {
        const cell = cv.width / size;
        ctx.clearRect(0, 0, cv.width, cv.height);
        for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
          const i = y * size + x;
          if (onion && prevGrid[i] && !grid[i]) { ctx.globalAlpha = 0.25; ctx.fillStyle = prevGrid[i]; ctx.fillRect(x * cell, y * cell, cell, cell); ctx.globalAlpha = 1; }
          if (grid[i]) { ctx.fillStyle = grid[i]; ctx.fillRect(x * cell, y * cell, cell, cell); }
        }
        ctx.strokeStyle = "rgba(255,255,255,0.06)";
        for (let i = 0; i <= size; i++) {
          ctx.beginPath(); ctx.moveTo(i * cell, 0); ctx.lineTo(i * cell, cv.height); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(0, i * cell); ctx.lineTo(cv.width, i * cell); ctx.stroke();
        }
      };
      const flood = (sx, sy, target, rep) => {
        if (target === rep) return;
        const st = [[sx, sy]];
        while (st.length) {
          const [x, y] = st.pop();
          if (x < 0 || y < 0 || x >= size || y >= size) continue;
          const idx = y * size + x;
          if (grid[idx] !== target) continue;
          grid[idx] = rep;
          st.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]);
        }
      };
      const apply = (e) => {
        const r = cv.getBoundingClientRect();
        const x = Math.floor(((e.clientX - r.left) / r.width) * size);
        const y = Math.floor(((e.clientY - r.top) / r.height) * size);
        if (x < 0 || y < 0 || x >= size || y >= size) return;
        const idx = y * size + x;
        if (tool === "pen") grid[idx] = color;
        else if (tool === "erase") grid[idx] = "";
        else if (tool === "fill") flood(x, y, grid[idx], color);
        draw();
      };
      let down = false;
      cv.addEventListener("pointerdown", (e) => { down = true; apply(e); });
      cv.addEventListener("pointermove", (e) => { if (down && tool !== "fill") apply(e); });
      window.addEventListener("pointerup", () => { down = false; });

      const pal = wrap.querySelector("#px-pal");
      palette.forEach((c) => {
        const sw = document.createElement("button");
        sw.type = "button"; sw.className = `px-swatch ${c === color ? "active" : ""}`; sw.style.background = c;
        sw.onclick = () => { color = c; wrap.querySelector("#px-col").value = c; pal.querySelectorAll(".px-swatch").forEach((x) => x.classList.toggle("active", x === sw)); };
        pal.appendChild(sw);
      });
      wrap.querySelector("#px-col").oninput = (e) => { color = e.target.value; };
      wrap.querySelectorAll("[data-t]").forEach((b) => b.onclick = () => { tool = b.dataset.t; wrap.querySelectorAll("[data-t]").forEach((x) => x.classList.toggle("active", x === b)); });
      wrap.querySelector("#px-sz").onchange = (e) => { size = Number(e.target.value); grid = Array(size * size).fill(""); prevGrid = Array(size * size).fill(""); draw(); };
      wrap.querySelector("#px-onion").onclick = (e) => { onion = !onion; e.target.classList.toggle("active", onion); draw(); };
      wrap.querySelector("#px-clr").onclick = () => { prevGrid = [...grid]; grid = Array(size * size).fill(""); draw(); };
      wrap.querySelector("#px-dl").onclick = () => {
        const out = document.createElement("canvas"); out.width = size * 16; out.height = size * 16;
        const ox = out.getContext("2d");
        for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) if (grid[y * size + x]) { ox.fillStyle = grid[y * size + x]; ox.fillRect(x * 16, y * 16, 16, 16); }
        const a = document.createElement("a"); a.download = "sprite.png"; a.href = out.toDataURL(); a.click();
      };
      draw();
      return true;
    }

    // 5. Flashcards & Study Deck
    if (app.id === "study") {
      let cards = [];
      try { cards = JSON.parse(localStorage.getItem("os-flashcards") || "[]"); } catch {}
      if (!cards.length) {
        cards = [
          { q: "What is H₂O?", a: "Water (two hydrogen atoms bonded to one oxygen atom)" },
          { q: "Speed of light in vacuum?", a: "~299,792 km/s" },
          { q: "What does HTML stand for?", a: "HyperText Markup Language" },
        ];
      }
      let idx = 0, streak = Number(localStorage.getItem("os-study-streak") || 0);
      wrap.innerHTML = `
        <div class="os-app-flex">
          <div class="os-app-toolbar">
            <span class="os-stat-pill" id="fc-pos">1 / 3</span>
            <span class="os-stat-pill" id="fc-str">🔥 ${streak} streak</span>
            <button class="os-app-btn" id="fc-shuf">Shuffle</button>
            <button class="os-app-btn" id="fc-prev">← Prev</button>
            <button class="os-app-btn primary" id="fc-next">Next →</button>
          </div>
          <div class="fc-scene">
            <div class="fc-card" id="fc-card">
              <div class="fc-face front"><small>Question (tap to flip)</small><span id="fc-q"></span></div>
              <div class="fc-face back"><small>Answer</small><span id="fc-a"></span></div>
            </div>
          </div>
          <div class="os-app-toolbar">
            <input class="os-app-in" id="fc-nq" placeholder="New question..." style="flex:1;" />
            <input class="os-app-in" id="fc-na" placeholder="Answer..." style="flex:1;" />
            <button class="os-app-btn primary" id="fc-add">+ Add</button>
          </div>
        </div>`;
      const cardEl = wrap.querySelector("#fc-card");
      const show = () => {
        localStorage.setItem("os-flashcards", JSON.stringify(cards));
        cardEl.classList.remove("flipped");
        const c = cards[idx] || { q: "Add a card below", a: "Ready!" };
        wrap.querySelector("#fc-q").textContent = c.q;
        wrap.querySelector("#fc-a").textContent = c.a;
        wrap.querySelector("#fc-pos").textContent = `${cards.length ? idx + 1 : 0} / ${cards.length}`;
        wrap.querySelector("#fc-str").textContent = `🔥 ${streak} streak`;
      };
      cardEl.onclick = () => {
        cardEl.classList.toggle("flipped");
        if (cardEl.classList.contains("flipped")) { streak++; localStorage.setItem("os-study-streak", String(streak)); wrap.querySelector("#fc-str").textContent = `🔥 ${streak} streak`; }
      };
      wrap.querySelector("#fc-prev").onclick = () => { idx = (idx - 1 + cards.length) % Math.max(1, cards.length); show(); };
      wrap.querySelector("#fc-next").onclick = () => { idx = (idx + 1) % Math.max(1, cards.length); show(); };
      wrap.querySelector("#fc-shuf").onclick = () => { cards.sort(() => Math.random() - 0.5); idx = 0; show(); };
      wrap.querySelector("#fc-add").onclick = () => {
        const q = wrap.querySelector("#fc-nq").value.trim(), a = wrap.querySelector("#fc-na").value.trim();
        if (!q || !a) return;
        cards.push({ q, a }); idx = cards.length - 1;
        wrap.querySelector("#fc-nq").value = ""; wrap.querySelector("#fc-na").value = "";
        show();
      };
      show();
      return true;
    }

    // 6. Budget / Wallet Tracker
    if (app.id === "wallet") {
      let entries = [];
      try { entries = JSON.parse(localStorage.getItem("os-wallet") || "[]"); } catch {}
      const cats = { Food: "#f97316", Gaming: "#818cf8", Tech: "#00e5ff", Fun: "#ec4899", Other: "#34d399" };
      wrap.innerHTML = `
        <div class="os-app-flex">
          <div class="os-app-toolbar">
            <input class="os-app-in" id="wl-nm" placeholder="Expense..." style="flex:1;" />
            <input class="os-app-in" id="wl-am" type="number" step="0.01" placeholder="$" style="width:76px;" />
            <select class="os-app-sel" id="wl-ct">${Object.keys(cats).map((c) => `<option>${c}</option>`).join("")}</select>
            <button class="os-app-btn primary" id="wl-add">+ Add</button>
          </div>
          <div class="wl-grid">
            <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;">
              <canvas id="wl-ring" width="160" height="160"></canvas>
              <strong id="wl-tot" style="margin-top:8px;font-size:15px;">$0.00</strong>
            </div>
            <div class="wl-list" id="wl-list"></div>
          </div>
        </div>`;
      const render = () => {
        localStorage.setItem("os-wallet", JSON.stringify(entries));
        const list = wrap.querySelector("#wl-list"); list.innerHTML = "";
        const totals = {}; let sum = 0;
        entries.forEach((e, i) => {
          totals[e.cat] = (totals[e.cat] || 0) + e.amt; sum += e.amt;
          const row = document.createElement("div"); row.className = "wl-item";
          row.innerHTML = `<span><span style="color:${cats[e.cat] || "#fff"}">●</span> ${esc(e.name)}</span><span><strong>$${e.amt.toFixed(2)}</strong> <button class="os-app-btn" style="padding:2px 6px;margin-left:4px;">×</button></span>`;
          row.querySelector("button").onclick = () => { entries.splice(i, 1); render(); };
          list.appendChild(row);
        });
        wrap.querySelector("#wl-tot").textContent = `$${sum.toFixed(2)}`;
        const ctx = wrap.querySelector("#wl-ring").getContext("2d");
        ctx.clearRect(0, 0, 160, 160);
        if (!sum) {
          ctx.strokeStyle = "rgba(255,255,255,0.12)"; ctx.lineWidth = 18;
          ctx.beginPath(); ctx.arc(80, 80, 58, 0, Math.PI * 2); ctx.stroke();
          return;
        }
        let a = -Math.PI / 2;
        Object.entries(totals).forEach(([cat, val]) => {
          const span = (val / sum) * Math.PI * 2;
          ctx.strokeStyle = cats[cat] || "#00e5ff"; ctx.lineWidth = 18;
          ctx.beginPath(); ctx.arc(80, 80, 58, a, a + span); ctx.stroke();
          a += span;
        });
      };
      wrap.querySelector("#wl-add").onclick = () => {
        const name = wrap.querySelector("#wl-nm").value.trim(), amt = parseFloat(wrap.querySelector("#wl-am").value);
        if (!name || !Number.isFinite(amt) || amt <= 0) return;
        entries.unshift({ name, amt, cat: wrap.querySelector("#wl-ct").value, ts: Date.now() });
        wrap.querySelector("#wl-nm").value = ""; wrap.querySelector("#wl-am").value = "";
        render();
      };
      render();
      return true;
    }

    // 7. RSS / Tech News Reader
    if (app.id === "news") {
      wrap.innerHTML = `
        <div class="os-app-flex">
          <div class="os-app-toolbar">
            <button class="os-app-btn active" data-src="hn">Tech Headlines</button>
            <button class="os-app-btn" data-src="gaming">Gaming Feed</button>
            <button class="os-app-btn" id="nw-ref"><i class="fa-solid fa-rotate-right"></i> Refresh</button>
          </div>
          <div class="nw-list" id="nw-list"><div style="color:#94a3b8;font-size:12px;">Loading headlines...</div></div>
        </div>`;
      const list = wrap.querySelector("#nw-list");
      let src = "hn";
      const load = async () => {
        list.innerHTML = `<div style="color:#94a3b8;font-size:12px;">Fetching latest stories...</div>`;
        try {
          const r = await fetch(`/api/news?src=${encodeURIComponent(src)}`);
          const j = await r.json();
          if (!j.items?.length) throw new Error("empty");
          list.innerHTML = "";
          j.items.forEach((it) => {
            const a = document.createElement("a");
            a.className = "nw-card"; a.href = it.url; a.target = "_blank"; a.rel = "noopener noreferrer";
            a.innerHTML = `<h4>${esc(it.title)}</h4><small>${esc(it.source || "Feed")} • ${esc(it.meta || "")}</small>`;
            list.appendChild(a);
          });
        } catch {
          list.innerHTML = `<div style="color:#94a3b8;font-size:12px;">Live feed unavailable right now — check back in a moment.</div>`;
        }
      };
      wrap.querySelectorAll("[data-src]").forEach((b) => b.onclick = () => {
        src = b.dataset.src;
        wrap.querySelectorAll("[data-src]").forEach((x) => x.classList.toggle("active", x === b));
        load();
      });
      wrap.querySelector("#nw-ref").onclick = load;
      load();
      return true;
    }

    // 8. Calculator Pro / Grapher
    if (app.id === "graph") {
      wrap.innerHTML = `
        <div class="os-app-flex">
          <div class="os-app-toolbar">
            <span class="os-stat-pill">y =</span>
            <input class="os-app-in" id="gr-fn" value="sin(x)" style="flex:1;" placeholder="e.g. sin(x), x^2, cos(x)*2" />
            <button class="os-app-btn" id="gr-zi">+</button>
            <button class="os-app-btn" id="gr-zo">−</button>
            <button class="os-app-btn primary" id="gr-go">Plot</button>
          </div>
          <div class="gr-wrap"><canvas id="gr-cv"></canvas></div>
        </div>`;
      const cv = wrap.querySelector("#gr-cv"), ctx = cv.getContext("2d");
      let scale = 42, ox = 0, oy = 0;
      const plot = () => {
        const w = cv.width = cv.clientWidth || 620, h = cv.height = cv.clientHeight || 380;
        ctx.clearRect(0, 0, w, h);
        const cx = w / 2 + ox, cy = h / 2 + oy;
        ctx.strokeStyle = "rgba(255,255,255,0.06)"; ctx.lineWidth = 1;
        for (let x = cx % scale; x < w; x += scale) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
        for (let y = cy % scale; y < h; y += scale) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }
        ctx.strokeStyle = "rgba(255,255,255,0.35)"; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(0, cy); ctx.lineTo(w, cy); ctx.moveTo(cx, 0); ctx.lineTo(cx, h); ctx.stroke();

        const raw = wrap.querySelector("#gr-fn").value.trim().toLowerCase().replace(/\^/g, "**");
        if (!/^[x0-9+\-*/().,\s_a-z]+$/.test(raw)) return;
        const safe = raw.replace(/\b(sin|cos|tan|abs|sqrt|log|exp|floor|ceil|pow|pi|e)\b/g, (m) => m === "pi" ? "Math.PI" : m === "e" ? "Math.E" : `Math.${m}`);
        let fn;
        try { fn = Function("x", `"use strict"; return (${safe});`); } catch { return; }
        ctx.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue("--os-accent").trim() || "#00e5ff";
        ctx.lineWidth = 2.5; ctx.beginPath();
        let started = false;
        for (let px = 0; px < w; px++) {
          const x = (px - cx) / scale;
          let y;
          try { y = fn(x); } catch { y = NaN; }
          if (!Number.isFinite(y) || Math.abs(y) > 1e5) { started = false; continue; }
          const py = cy - y * scale;
          if (!started) { ctx.moveTo(px, py); started = true; } else ctx.lineTo(px, py);
        }
        ctx.stroke();
      };
      wrap.querySelector("#gr-go").onclick = plot;
      wrap.querySelector("#gr-fn").addEventListener("input", plot);
      wrap.querySelector("#gr-zi").onclick = () => { scale = Math.min(200, scale * 1.25); plot(); };
      wrap.querySelector("#gr-zo").onclick = () => { scale = Math.max(10, scale / 1.25); plot(); };
      let drag = false, sx = 0, sy = 0;
      cv.addEventListener("pointerdown", (e) => { drag = true; sx = e.clientX - ox; sy = e.clientY - oy; });
      window.addEventListener("pointermove", (e) => { if (!drag) return; ox = e.clientX - sx; oy = e.clientY - sy; plot(); });
      window.addEventListener("pointerup", () => { drag = false; });
      setTimeout(plot, 60);
      return true;
    }

    // 9. Piano / Synth Keyboard
    if (app.id === "piano") {
      wrap.innerHTML = `
        <div class="os-app-flex">
          <div class="os-app-toolbar">
            <select class="os-app-sel" id="pn-wave">
              <option value="sine">Sine</option><option value="sawtooth">Sawtooth</option><option value="square">Square</option><option value="triangle">Triangle</option>
            </select>
            <button class="os-app-btn" id="pn-rev">Reverb: On</button>
            <button class="os-app-btn" id="pn-rec">● Record</button>
            <button class="os-app-btn primary" id="pn-play">▶ Replay</button>
            <span class="os-stat-pill">Keys: A–L</span>
          </div>
          <div class="pn-keys" id="pn-keys"></div>
        </div>`;
      const keysEl = wrap.querySelector("#pn-keys");
      let actx = null, reverb = true, recording = false, recStart = 0, events = [];
      const whites = [
        ["C4", 261.63, "a"], ["D4", 293.66, "s"], ["E4", 329.63, "d"], ["F4", 349.23, "f"], ["G4", 392.0, "g"],
        ["A4", 440.0, "h"], ["B4", 493.88, "j"], ["C5", 523.25, "k"], ["D5", 587.33, "l"], ["E5", 659.25, ";"],
      ];
      const blacks = [
        ["C#4", 277.18, 0.7], ["D#4", 311.13, 1.7], ["F#4", 369.99, 3.7], ["G#4", 415.3, 4.7], ["A#4", 466.16, 5.7], ["C#5", 554.37, 7.7], ["D#5", 622.25, 8.7],
      ];
      const playTone = (name, freq, el, fromReplay = false) => {
        actx = actx || new (window.AudioContext || window.webkitAudioContext)();
        if (actx.state === "suspended") actx.resume();
        const wave = wrap.querySelector("#pn-wave").value;
        const osc = actx.createOscillator(), g = actx.createGain();
        osc.type = wave; osc.frequency.value = freq;
        const now = actx.currentTime;
        g.gain.setValueAtTime(0.001, now);
        g.gain.exponentialRampToValueAtTime(0.22, now + 0.02);
        g.gain.exponentialRampToValueAtTime(0.001, now + (reverb ? 0.9 : 0.35));
        osc.connect(g); g.connect(actx.destination);
        osc.start(now); osc.stop(now + (reverb ? 0.95 : 0.4));
        if (el) { el.classList.add("pressed"); setTimeout(() => el.classList.remove("pressed"), 180); }
        if (!fromReplay) {
          window.osSetNowPlaying?.(`🎹 Playing Piano (${name} • ${wave})`);
          if (recording) events.push({ name, freq, t: performance.now() - recStart });
        }
      };
      whites.forEach(([n, f, k]) => {
        const b = document.createElement("div"); b.className = "pn-white"; b.textContent = `${n}\n[${k}]`;
        b.addEventListener("pointerdown", () => playTone(n, f, b));
        keysEl.appendChild(b);
      });
      blacks.forEach(([n, f, pos]) => {
        const b = document.createElement("div"); b.className = "pn-black"; b.textContent = n;
        b.style.left = `calc(${(pos / whites.length) * 100}% + 4px)`; b.style.width = `${68 / whites.length}%`;
        b.addEventListener("pointerdown", (e) => { e.stopPropagation(); playTone(n, f, b); });
        keysEl.appendChild(b);
      });
      wrap.querySelector("#pn-rev").onclick = (e) => { reverb = !reverb; e.target.textContent = `Reverb: ${reverb ? "On" : "Off"}`; };
      wrap.querySelector("#pn-rec").onclick = (e) => {
        recording = !recording;
        if (recording) { events = []; recStart = performance.now(); e.target.textContent = "■ Stop"; e.target.classList.add("danger"); }
        else { e.target.textContent = "● Record"; e.target.classList.remove("danger"); }
      };
      wrap.querySelector("#pn-play").onclick = () => {
        events.forEach((ev) => setTimeout(() => playTone(ev.name, ev.freq, null, true), ev.t));
      };
      return true;
    }

    // 10. Habit Tracker
    if (app.id === "habits") {
      let habits = [];
      try { habits = JSON.parse(localStorage.getItem("os-habits") || "[]"); } catch {}
      if (!habits.length) habits = [{ name: "Drink Water", days: [] }, { name: "Read 20 min", days: [] }];
      const last14 = Array.from({ length: 14 }, (_, i) => {
        const d = new Date(); d.setDate(d.getDate() - (13 - i)); return d.toISOString().slice(0, 10);
      });
      wrap.innerHTML = `
        <div class="os-app-flex">
          <div class="os-app-toolbar">
            <input class="os-app-in" id="hb-in" placeholder="New daily habit..." style="flex:1;" />
            <button class="os-app-btn primary" id="hb-add">+ Add Habit</button>
          </div>
          <div class="hb-list" id="hb-list"></div>
        </div>`;
      const render = () => {
        localStorage.setItem("os-habits", JSON.stringify(habits));
        window.osSyncWidgets?.();
        const list = wrap.querySelector("#hb-list"); list.innerHTML = "";
        const today = last14[last14.length - 1];
        habits.forEach((h, i) => {
          const done = h.days?.includes(today);
          const card = document.createElement("div"); card.className = "hb-card";
          card.innerHTML = `
            <div class="hb-top">
              <strong>${esc(h.name)} <small style="color:#34d399;">(${h.days?.length || 0}d)</small></strong>
              <div style="display:flex;gap:5px;">
                <button class="os-app-btn ${done ? "primary" : ""}" data-chk="1">${done ? "✓ Done Today" : "Check In"}</button>
                <button class="os-app-btn danger" data-del="1">×</button>
              </div>
            </div>
            <div class="hb-heat">${last14.map((d) => `<div class="hb-sq ${h.days?.includes(d) ? "on" : ""}" data-d="${d}" title="${d}"></div>`).join("")}</div>`;
          card.querySelector("[data-chk]").onclick = () => {
            if (!h.days) h.days = [];
            const idx = h.days.indexOf(today);
            if (idx >= 0) h.days.splice(idx, 1); else h.days.push(today);
            render();
          };
          card.querySelector("[data-del]").onclick = () => { habits.splice(i, 1); render(); };
          card.querySelectorAll(".hb-sq").forEach((sq) => sq.onclick = () => {
            const d = sq.dataset.d;
            if (!h.days) h.days = [];
            const idx = h.days.indexOf(d);
            if (idx >= 0) h.days.splice(idx, 1); else h.days.push(d);
            render();
          });
          list.appendChild(card);
        });
      };
      wrap.querySelector("#hb-add").onclick = () => {
        const name = wrap.querySelector("#hb-in").value.trim(); if (!name) return;
        habits.push({ name, days: [] }); wrap.querySelector("#hb-in").value = ""; render();
      };
      render();
      return true;
    }

    // 11. Clipboard History
    if (app.id === "clip") {
      wrap.innerHTML = `
        <div class="os-app-flex">
          <div class="os-app-toolbar">
            <span class="os-stat-pill">Last 20 items</span>
            <button class="os-app-btn danger" id="cl-clr">Clear History</button>
          </div>
          <div class="cl-list" id="cl-list"></div>
        </div>`;
      const render = () => {
        const list = wrap.querySelector("#cl-list"); list.innerHTML = "";
        const items = window.osGetClipboardHistory?.() || [];
        if (!items.length) { list.innerHTML = `<div style="color:#94a3b8;font-size:12px;">Copy text anywhere in Hydrogen OS and it will appear here.</div>`; return; }
        items.forEach((it) => {
          const row = document.createElement("div"); row.className = "cl-item";
          row.innerHTML = `<span class="cl-text" title="${esc(it.text)}">${esc(it.text)}</span><button class="os-app-btn primary">Copy</button>`;
          row.querySelector("button").onclick = () => { navigator.clipboard?.writeText(it.text); window.osNotify?.("Clipboard", "Re-copied item", "fa-clipboard"); };
          list.appendChild(row);
        });
      };
      wrap.querySelector("#cl-clr").onclick = () => { localStorage.removeItem("os-clip-history"); render(); };
      render();
      return true;
    }

    // 12. Screenshot / Snip Tool
    if (app.id === "snip") {
      wrap.innerHTML = `
        <div class="os-app-flex">
          <div class="os-app-toolbar">
            <button class="os-app-btn primary" id="sn-cap">Capture Layout PNG</button>
            <button class="os-app-btn" id="sn-exp">Export OS Config JSON</button>
            <label class="os-app-btn">Import JSON<input id="sn-imp" type="file" accept=".json,application/json" hidden /></label>
          </div>
          <div class="ph-stage"><canvas id="sn-cv" width="460" height="260"></canvas></div>
        </div>`;
      const cv = wrap.querySelector("#sn-cv"), ctx = cv.getContext("2d");
      const drawSnapshot = () => {
        const accent = getComputedStyle(document.documentElement).getPropertyValue("--os-accent").trim() || "#00e5ff";
        ctx.fillStyle = "#060b19"; ctx.fillRect(0, 0, cv.width, cv.height);
        ctx.strokeStyle = accent; ctx.lineWidth = 2; ctx.strokeRect(4, 4, cv.width - 8, cv.height - 8);
        ctx.fillStyle = "#f8fafc"; ctx.font = "800 14px Inter,sans-serif";
        ctx.fillText(`Hydrogen OS Layout • ${new Date().toLocaleTimeString()}`, 14, 24);
        const sx = cv.width / innerWidth, sy = cv.height / innerHeight;
        document.querySelectorAll(".os-win:not(.minimized)").forEach((w) => {
          const r = w.getBoundingClientRect();
          const title = w.querySelector(".os-win-title")?.textContent?.trim() || "App";
          ctx.fillStyle = "rgba(30,41,59,0.88)"; ctx.strokeStyle = accent; ctx.lineWidth = 1.5;
          ctx.fillRect(r.left * sx, r.top * sy, r.width * sx, r.height * sy);
          ctx.strokeRect(r.left * sx, r.top * sy, r.width * sx, r.height * sy);
          ctx.fillStyle = "#e2e8f0"; ctx.font = "700 10px Inter,sans-serif";
          ctx.fillText(title, r.left * sx + 6, r.top * sy + 14);
        });
      };
      drawSnapshot();
      wrap.querySelector("#sn-cap").onclick = () => {
        drawSnapshot();
        const a = document.createElement("a"); a.download = "hydrogen-layout.png"; a.href = cv.toDataURL("image/png"); a.click();
      };
      wrap.querySelector("#sn-exp").onclick = () => {
        const dump = {};
        for (let i = 0; i < localStorage.length; i++) {
          const k = localStorage.key(i);
          if (k && k.startsWith("os-")) dump[k] = localStorage.getItem(k);
        }
        download("hydrogen-os-config.json", JSON.stringify(dump, null, 2), "application/json");
      };
      wrap.querySelector("#sn-imp").onchange = (e) => {
        const f = e.target.files?.[0]; if (!f) return;
        f.text().then((txt) => {
          try {
            const obj = JSON.parse(txt);
            Object.entries(obj).forEach(([k, v]) => { if (k.startsWith("os-")) localStorage.setItem(k, String(v)); });
            window.osNotify?.("Config Imported", "Reloading desktop...", "fa-check");
            setTimeout(() => location.reload(), 900);
          } catch { window.osNotify?.("Import Failed", "Invalid JSON file", "fa-triangle-exclamation"); }
        });
      };
      return true;
    }

    return false;
  };
})();
