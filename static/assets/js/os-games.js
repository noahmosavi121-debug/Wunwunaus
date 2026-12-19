(() => {
  window.OS_EXTRA_GAMES = [
    { id: "snake", title: "Neon Snake", icon: "fa-staff-snake", type: "game", w: 460, h: 520 },
    { id: "g2048", title: "2048 Glass", icon: "fa-table-cells", type: "game", w: 390, h: 490 },
    { id: "mines", title: "Minesweeper", icon: "fa-bomb", type: "game", w: 440, h: 500 },
    { id: "type", title: "Typing Test", icon: "fa-keyboard", type: "game", w: 580, h: 430 },
    { id: "flappy", title: "Flappy Atom", icon: "fa-atom", type: "game", w: 420, h: 520 },
    { id: "board", title: "Chess & TTT", icon: "fa-chess-knight", type: "game", w: 420, h: 500 },
  ];

  const getNum = (k, d = 0) => Number(localStorage.getItem(k) || d) || d;
  const setNum = (k, v) => localStorage.setItem(k, String(v));
  const esc = (s) =>
    String(s || "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

  // 1) NEON SNAKE
  function buildSnake(wrap) {
    wrap.innerHTML = `
      <div class="os-app-flex">
        <div class="os-app-toolbar" style="justify-content:space-between;">
          <div style="display:flex;gap:6px;align-items:center;">
            <span class="os-stat-pill">Score: <strong id="sn-score">0</strong></span>
            <span class="os-stat-pill">Best: <strong id="sn-best">${getNum("os-snake-best")}</strong></span>
            <span class="os-stat-pill" id="sn-boost" style="color:#fde047;">Hold Space = Boost</span>
          </div>
          <button type="button" class="os-app-btn primary" id="sn-start">Restart</button>
        </div>
        <div class="gm-stage"><canvas id="sn-cv" width="380" height="380"></canvas></div>
      </div>`;
    const cv = wrap.querySelector("#sn-cv");
    const ctx = cv.getContext("2d");
    const scoreEl = wrap.querySelector("#sn-score");
    const bestEl = wrap.querySelector("#sn-best");
    const SIZE = 19, CELL = 20;
    let snake, dir, nextDir, food, score, dead, boost = false, trail = [], last = 0, acc = 0, raf = 0;

    const placeFood = () => {
      let fx, fy;
      do {
        fx = Math.floor(Math.random() * SIZE);
        fy = Math.floor(Math.random() * SIZE);
      } while (snake.some((s) => s.x === fx && s.y === fy));
      food = { x: fx, y: fy };
    };
    const reset = () => {
      snake = [{ x: 9, y: 9 }, { x: 8, y: 9 }, { x: 7, y: 9 }];
      dir = { x: 1, y: 0 };
      nextDir = { x: 1, y: 0 };
      score = 0;
      dead = false;
      trail = [];
      scoreEl.textContent = "0";
      placeFood();
    };
    const onKey = (e) => {
      if (!wrap.isConnected) return window.removeEventListener("keydown", onKey);
      if (e.target.closest("input,textarea")) return;
      const win = wrap.closest(".os-win");
      if (!win || win.classList.contains("minimized")) return;
      const k = e.key.toLowerCase();
      if (k === " " || k === "shift") { boost = true; e.preventDefault(); }
      if ((k === "arrowup" || k === "w") && dir.y !== 1) nextDir = { x: 0, y: -1 };
      else if ((k === "arrowdown" || k === "s") && dir.y !== -1) nextDir = { x: 0, y: 1 };
      else if ((k === "arrowleft" || k === "a") && dir.x !== 1) nextDir = { x: -1, y: 0 };
      else if ((k === "arrowright" || k === "d") && dir.x !== -1) nextDir = { x: 1, y: 0 };
      else if (k === "r" && dead) reset();
    };
    const onKeyUp = (e) => {
      if (!wrap.isConnected) return window.removeEventListener("keyup", onKeyUp);
      if (e.key === " " || e.key === "Shift") boost = false;
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("keyup", onKeyUp);
    wrap.querySelector("#sn-start").addEventListener("click", reset);

    const step = () => {
      if (dead) return;
      dir = nextDir;
      const head = { x: snake[0].x + dir.x, y: snake[0].y + dir.y };
      if (head.x < 0 || head.y < 0 || head.x >= SIZE || head.y >= SIZE || snake.some((s) => s.x === head.x && s.y === head.y)) {
        dead = true;
        if (score > getNum("os-snake-best")) { setNum("os-snake-best", score); bestEl.textContent = String(score); }
        return;
      }
      trail.push({ x: snake[snake.length - 1].x, y: snake[snake.length - 1].y, a: 0.7 });
      if (trail.length > 18) trail.shift();
      snake.unshift(head);
      if (head.x === food.x && head.y === food.y) {
        score += boost ? 20 : 10;
        scoreEl.textContent = String(score);
        placeFood();
      } else {
        snake.pop();
      }
    };
    const draw = (ts) => {
      if (!wrap.isConnected) return;
      const dt = Math.min(0.05, (ts - (last || ts)) / 1000);
      last = ts;
      acc += dt;
      const interval = boost ? 0.055 : Math.max(0.07, 0.135 - Math.floor(score / 60) * 0.008);
      while (acc >= interval) { acc -= interval; step(); }

      ctx.fillStyle = "#050a18";
      ctx.fillRect(0, 0, cv.width, cv.height);
      ctx.strokeStyle = "rgba(56,189,248,0.08)";
      for (let i = 0; i <= SIZE; i++) {
        ctx.beginPath(); ctx.moveTo(i * CELL, 0); ctx.lineTo(i * CELL, cv.height); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(0, i * CELL); ctx.lineTo(cv.width, i * CELL); ctx.stroke();
      }
      trail.forEach((t) => {
        t.a *= 0.9;
        ctx.fillStyle = `rgba(0,229,255,${t.a * 0.35})`;
        ctx.fillRect(t.x * CELL + 3, t.y * CELL + 3, CELL - 6, CELL - 6);
      });
      // food
      ctx.save();
      ctx.shadowColor = "#f43f5e";
      ctx.shadowBlur = 14;
      ctx.fillStyle = "#fb7185";
      ctx.beginPath();
      ctx.arc(food.x * CELL + CELL / 2, food.y * CELL + CELL / 2, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      // snake
      snake.forEach((s, i) => {
        ctx.save();
        ctx.shadowColor = i === 0 ? "#00e5ff" : "#818cf8";
        ctx.shadowBlur = i === 0 ? 16 : 6;
        ctx.fillStyle = i === 0 ? "#00e5ff" : `hsl(${190 + i * 4}, 90%, ${Math.max(42, 65 - i * 1.4)}%)`;
        ctx.beginPath();
        ctx.roundRect(s.x * CELL + 1.5, s.y * CELL + 1.5, CELL - 3, CELL - 3, 5);
        ctx.fill();
        ctx.restore();
      });
      if (dead) {
        ctx.fillStyle = "rgba(2,6,23,0.72)";
        ctx.fillRect(0, 0, cv.width, cv.height);
        ctx.fillStyle = "#fff";
        ctx.font = "800 26px Inter, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("Game Over", cv.width / 2, cv.height / 2 - 10);
        ctx.font = "600 14px Inter, sans-serif";
        ctx.fillStyle = "#38bdf8";
        ctx.fillText(`Score ${score} — Press R or Restart`, cv.width / 2, cv.height / 2 + 20);
      }
      raf = requestAnimationFrame(draw);
    };
    reset();
    raf = requestAnimationFrame(draw);
  }

  // 2) 2048 GLASS EDITION
  function build2048(wrap) {
    const COLORS = {
      0: "rgba(255,255,255,0.05)", 2: "rgba(56,189,248,0.22)", 4: "rgba(99,102,241,0.3)",
      8: "rgba(14,165,233,0.52)", 16: "rgba(168,85,247,0.58)", 32: "rgba(236,72,153,0.62)",
      64: "rgba(244,63,94,0.7)", 128: "rgba(245,158,11,0.72)", 256: "rgba(16,185,129,0.72)",
      512: "rgba(6,182,212,0.8)", 1024: "rgba(250,204,21,0.85)", 2048: "rgba(255,255,255,0.92)",
    };
    wrap.innerHTML = `
      <div class="os-app-flex">
        <div class="os-app-toolbar" style="justify-content:space-between;">
          <div style="display:flex;gap:6px;">
            <span class="os-stat-pill">Score: <strong id="g2-score">0</strong></span>
            <span class="os-stat-pill">Best: <strong id="g2-best">${getNum("os-2048-best")}</strong></span>
          </div>
          <div style="display:flex;gap:5px;">
            <button type="button" class="os-app-btn" id="g2-undo">Undo</button>
            <button type="button" class="os-app-btn primary" id="g2-new">New</button>
          </div>
        </div>
        <div class="gm-stage" style="flex-direction:column;gap:10px;">
          <div class="g2048-board" id="g2-board"></div>
          <div style="font-size:11px;color:#94a3b8;">Use Arrow Keys or WASD to slide tiles</div>
        </div>
      </div>`;
    const boardEl = wrap.querySelector("#g2-board");
    const scoreEl = wrap.querySelector("#g2-score");
    const bestEl = wrap.querySelector("#g2-best");
    let grid = [], score = 0, prev = null;

    const spawn = () => {
      const empties = [];
      for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) if (!grid[r][c]) empties.push([r, c]);
      if (!empties.length) return;
      const [r, c] = empties[Math.floor(Math.random() * empties.length)];
      grid[r][c] = Math.random() < 0.9 ? 2 : 4;
    };
    const render = () => {
      boardEl.innerHTML = "";
      for (let r = 0; r < 4; r++) {
        for (let c = 0; c < 4; c++) {
          const v = grid[r][c];
          const d = document.createElement("div");
          d.className = "g2048-cell";
          d.textContent = v ? String(v) : "";
          d.style.background = COLORS[v] || "rgba(255,255,255,0.9)";
          d.style.color = v >= 1024 ? "#0f172a" : "#fff";
          d.style.fontSize = v >= 1024 ? "18px" : v >= 128 ? "20px" : "24px";
          boardEl.appendChild(d);
        }
      }
      scoreEl.textContent = String(score);
      if (score > getNum("os-2048-best")) { setNum("os-2048-best", score); bestEl.textContent = String(score); }
    };
    const slideRow = (row) => {
      const arr = row.filter(Boolean);
      for (let i = 0; i < arr.length - 1; i++) {
        if (arr[i] === arr[i + 1]) { arr[i] *= 2; score += arr[i]; arr.splice(i + 1, 1); }
      }
      while (arr.length < 4) arr.push(0);
      return arr;
    };
    const move = (dir) => {
      const snap = JSON.stringify(grid);
      const oldScore = score;
      if (dir === "left") grid = grid.map((r) => slideRow(r));
      else if (dir === "right") grid = grid.map((r) => slideRow([...r].reverse()).reverse());
      else if (dir === "up") {
        for (let c = 0; c < 4; c++) {
          const col = slideRow([grid[0][c], grid[1][c], grid[2][c], grid[3][c]]);
          for (let r = 0; r < 4; r++) grid[r][c] = col[r];
        }
      } else if (dir === "down") {
        for (let c = 0; c < 4; c++) {
          const col = slideRow([grid[3][c], grid[2][c], grid[1][c], grid[0][c]]).reverse();
          for (let r = 0; r < 4; r++) grid[r][c] = col[r];
        }
      }
      if (JSON.stringify(grid) !== snap) {
        prev = { grid: JSON.parse(snap), score: oldScore };
        spawn();
        render();
      }
    };
    const reset = () => {
      grid = Array.from({ length: 4 }, () => [0, 0, 0, 0]);
      score = 0;
      prev = null;
      spawn(); spawn();
      render();
    };
    const onKey = (e) => {
      if (!wrap.isConnected) return window.removeEventListener("keydown", onKey);
      if (e.target.closest("input,textarea")) return;
      const win = wrap.closest(".os-win");
      if (!win || win.classList.contains("minimized")) return;
      const k = e.key.toLowerCase();
      if (k === "arrowleft" || k === "a") { e.preventDefault(); move("left"); }
      else if (k === "arrowright" || k === "d") { e.preventDefault(); move("right"); }
      else if (k === "arrowup" || k === "w") { e.preventDefault(); move("up"); }
      else if (k === "arrowdown" || k === "s") { e.preventDefault(); move("down"); }
    };
    window.addEventListener("keydown", onKey);
    wrap.querySelector("#g2-undo").addEventListener("click", () => {
      if (!prev) return;
      grid = prev.grid; score = prev.score; prev = null; render();
    });
    wrap.querySelector("#g2-new").addEventListener("click", reset);
    reset();
  }

  // 3) MINESWEEPER
  function buildMines(wrap) {
    wrap.innerHTML = `
      <div class="os-app-flex">
        <div class="os-app-toolbar" style="justify-content:space-between;">
          <div style="display:flex;gap:5px;align-items:center;">
            <select id="ms-diff" class="os-app-sel">
              <option value="8,10">Easy 8×8</option>
              <option value="10,18">Med 10×10</option>
              <option value="12,26">Hard 12×12</option>
            </select>
            <button type="button" class="os-app-btn" id="ms-flag-mode">🚩 Flag: Off</button>
          </div>
          <div style="display:flex;gap:6px;align-items:center;">
            <span class="os-stat-pill">💣 <span id="ms-left">10</span></span>
            <span class="os-stat-pill">⏱ <span id="ms-time">0</span>s</span>
            <button type="button" class="os-app-btn primary" id="ms-new">Reset</button>
          </div>
        </div>
        <div class="gm-stage" style="flex-direction:column;gap:8px;">
          <div class="ms-grid" id="ms-grid"></div>
          <div id="ms-status" style="font-size:12px;font-weight:700;color:#94a3b8;">Left-click to reveal · Right-click to flag</div>
        </div>
      </div>`;
    const gridEl = wrap.querySelector("#ms-grid");
    const statusEl = wrap.querySelector("#ms-status");
    const leftEl = wrap.querySelector("#ms-left");
    const timeEl = wrap.querySelector("#ms-time");
    const diffEl = wrap.querySelector("#ms-diff");
    const flagBtn = wrap.querySelector("#ms-flag-mode");
    const NCOLORS = ["", "#38bdf8", "#34d399", "#fb7185", "#818cf8", "#f59e0b", "#22d3ee", "#f472b6", "#e2e8f0"];
    let N = 8, M = 10, board = [], over = false, started = false, flagMode = false, secs = 0, timer = null;

    const stopTimer = () => { if (timer) { clearInterval(timer); timer = null; } };
    const startTimer = () => {
      if (started) return;
      started = true;
      timer = setInterval(() => {
        if (!wrap.isConnected) return stopTimer();
        secs++; timeEl.textContent = String(secs);
      }, 1000);
    };
    const neighbors = (r, c) => {
      const out = [];
      for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) {
        if (!dr && !dc) continue;
        const nr = r + dr, nc = c + dc;
        if (nr >= 0 && nc >= 0 && nr < N && nc < N) out.push([nr, nc]);
      }
      return out;
    };
    const render = () => {
      gridEl.style.gridTemplateColumns = `repeat(${N}, 28px)`;
      gridEl.innerHTML = "";
      let flags = 0;
      for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
        const cell = board[r][c];
        if (cell.flag) flags++;
        const b = document.createElement("button");
        b.type = "button";
        b.className = "ms-cell" + (cell.open ? " open" : "") + (cell.open && cell.mine ? " mine" : "");
        if (cell.open) {
          if (cell.mine) b.textContent = "💣";
          else if (cell.adj > 0) { b.textContent = String(cell.adj); b.style.color = NCOLORS[cell.adj]; }
        } else if (cell.flag) b.textContent = "🚩";
        b.addEventListener("click", () => {
          if (over) return;
          if (flagMode) return toggleFlag(r, c);
          reveal(r, c);
        });
        b.addEventListener("contextmenu", (e) => {
          e.preventDefault();
          if (!over) toggleFlag(r, c);
        });
        gridEl.appendChild(b);
      }
      leftEl.textContent = String(Math.max(0, M - flags));
    };
    const toggleFlag = (r, c) => {
      const cell = board[r][c];
      if (cell.open) return;
      cell.flag = !cell.flag;
      render();
    };
    const checkWin = () => {
      const closedSafe = board.flat().filter((x) => !x.mine && !x.open).length;
      if (closedSafe === 0) {
        over = true; stopTimer();
        statusEl.textContent = `You cleared the grid in ${secs}s! 🎉`;
        statusEl.style.color = "#34d399";
      }
    };
    const reveal = (r, c) => {
      const cell = board[r][c];
      if (cell.open || cell.flag) return;
      startTimer();
      cell.open = true;
      if (cell.mine) {
        over = true; stopTimer();
        board.flat().forEach((x) => { if (x.mine) x.open = true; });
        statusEl.textContent = "Boom! Hit Reset to try again.";
        statusEl.style.color = "#fb7185";
        return render();
      }
      if (cell.adj === 0) neighbors(r, c).forEach(([nr, nc]) => reveal(nr, nc));
      checkWin();
      render();
    };
    const init = () => {
      stopTimer();
      const [n, m] = diffEl.value.split(",").map(Number);
      N = n; M = m; over = false; started = false; secs = 0; timeEl.textContent = "0";
      statusEl.textContent = "Left-click to reveal · Right-click to flag";
      statusEl.style.color = "#94a3b8";
      board = Array.from({ length: N }, () => Array.from({ length: N }, () => ({ mine: false, open: false, flag: false, adj: 0 })));
      let placed = 0;
      while (placed < M) {
        const r = Math.floor(Math.random() * N), c = Math.floor(Math.random() * N);
        if (!board[r][c].mine) { board[r][c].mine = true; placed++; }
      }
      for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
        board[r][c].adj = neighbors(r, c).filter(([nr, nc]) => board[nr][nc].mine).length;
      }
      render();
    };
    flagBtn.addEventListener("click", () => {
      flagMode = !flagMode;
      flagBtn.classList.toggle("active", flagMode);
      flagBtn.textContent = flagMode ? "🚩 Flag: On" : "🚩 Flag: Off";
    });
    diffEl.addEventListener("change", init);
    wrap.querySelector("#ms-new").addEventListener("click", init);
    init();
  }

  // 4) TYPING SPEED TEST
  function buildTyping(wrap) {
    const QUOTES = [
      "Hydrogen OS brings glass windows, ambient synth chords, and fast offline mini games right inside your browser desktop.",
      "Clean code is easy to read, quick to debug, and built with care so the next developer feels right at home.",
      "Smooth animations and thoughtful shortcuts turn a simple web app into a workspace you actually enjoy using every day.",
      "Space stations orbit Earth every ninety minutes, giving astronauts sixteen sunrises and sunsets in a single day.",
      "Practice accuracy before raw speed: consistent rhythm beats frantic mashing on every keyboard test.",
    ];
    let quote = QUOTES[0], startTs = 0, done = false;
    const getBoard = () => { try { return JSON.parse(localStorage.getItem("os-type-best") || "[]"); } catch { return []; } };
    const saveScore = (wpm, acc) => {
      const list = [...getBoard(), { wpm, acc, d: new Date().toLocaleDateString() }].sort((a, b) => b.wpm - a.wpm).slice(0, 5);
      localStorage.setItem("os-type-best", JSON.stringify(list));
      return list;
    };
    wrap.innerHTML = `
      <div class="os-app-flex">
        <div class="os-app-toolbar" style="justify-content:space-between;">
          <div style="display:flex;gap:6px;">
            <span class="os-stat-pill">WPM: <strong id="ty-wpm">0</strong></span>
            <span class="os-stat-pill">Acc: <strong id="ty-acc">100%</strong></span>
          </div>
          <button type="button" class="os-app-btn primary" id="ty-new">New Prompt</button>
        </div>
        <div class="ty-prompt" id="ty-prompt"></div>
        <input id="ty-in" class="os-app-in" placeholder="Start typing here to begin the timer..." autocomplete="off" spellcheck="false" />
        <div id="ty-lb" style="font-size:12px;color:#cbd5e1;overflow-y:auto;"></div>
      </div>`;
    const pEl = wrap.querySelector("#ty-prompt");
    const inEl = wrap.querySelector("#ty-in");
    const wpmEl = wrap.querySelector("#ty-wpm");
    const accEl = wrap.querySelector("#ty-acc");
    const lbEl = wrap.querySelector("#ty-lb");

    const renderBoard = (list = getBoard()) => {
      lbEl.innerHTML = `<div style="font-weight:700;margin-bottom:4px;color:#94a3b8;">Personal Best Leaderboard</div>` +
        (list.length ? list.map((x, i) => `<div>#${i + 1} — <strong>${x.wpm} WPM</strong> · ${x.acc}% · <span style="color:#64748b">${esc(x.d)}</span></div>`).join("") : "<div style='color:#64748b'>Finish a run to record your best WPM!</div>");
    };
    const renderPrompt = (val = "") => {
      let html = "";
      for (let i = 0; i < quote.length; i++) {
        const ch = esc(quote[i]);
        if (i < val.length) html += `<span class="${val[i] === quote[i] ? "ty-ok" : "ty-bad"}">${ch}</span>`;
        else if (i === val.length) html += `<span class="ty-cur">${ch}</span>`;
        else html += ch;
      }
      pEl.innerHTML = html;
    };
    const reset = () => {
      quote = QUOTES[Math.floor(Math.random() * QUOTES.length)];
      startTs = 0; done = false; inEl.value = ""; inEl.disabled = false;
      wpmEl.textContent = "0"; accEl.textContent = "100%";
      renderPrompt(""); renderBoard(); inEl.focus();
    };
    inEl.addEventListener("input", () => {
      if (done) return;
      const val = inEl.value;
      if (!startTs && val.length > 0) startTs = Date.now();
      let ok = 0;
      for (let i = 0; i < val.length; i++) if (val[i] === quote[i]) ok++;
      const acc = val.length ? Math.round((ok / val.length) * 100) : 100;
      const mins = Math.max(0.01, (Date.now() - startTs) / 60000);
      const wpm = Math.round((ok / 5) / mins);
      wpmEl.textContent = String(wpm);
      accEl.textContent = `${acc}%`;
      renderPrompt(val);
      if (val === quote) {
        done = true; inEl.disabled = true;
        renderBoard(saveScore(wpm, acc));
      }
    });
    wrap.querySelector("#ty-new").addEventListener("click", reset);
    reset();
  }

  // 5) FLAPPY ATOM (H2)
  function buildFlappy(wrap) {
    wrap.innerHTML = `
      <div class="os-app-flex">
        <div class="os-app-toolbar" style="justify-content:space-between;">
          <div style="display:flex;gap:6px;">
            <span class="os-stat-pill">Score: <strong id="fl-score">0</strong></span>
            <span class="os-stat-pill">Best: <strong id="fl-best">${getNum("os-flappy-best")}</strong></span>
          </div>
          <button type="button" class="os-app-btn primary" id="fl-reset">Restart</button>
        </div>
        <div class="gm-stage"><canvas id="fl-cv" width="360" height="400"></canvas></div>
      </div>`;
    const cv = wrap.querySelector("#fl-cv");
    const ctx = cv.getContext("2d");
    const scoreEl = wrap.querySelector("#fl-score");
    const bestEl = wrap.querySelector("#fl-best");
    let y, vy, pipes, score, state, t = 0, raf = 0;

    const reset = () => {
      y = 190; vy = 0; pipes = []; score = 0; state = "ready";
      scoreEl.textContent = "0";
    };
    const flap = () => {
      if (state === "dead") return reset();
      if (state === "ready") state = "play";
      vy = -5.4;
    };
    cv.addEventListener("pointerdown", flap);
    wrap.querySelector("#fl-reset").addEventListener("click", reset);
    const onKey = (e) => {
      if (!wrap.isConnected) return window.removeEventListener("keydown", onKey);
      if (e.target.closest("input,textarea")) return;
      const win = wrap.closest(".os-win");
      if (!win || win.classList.contains("minimized")) return;
      if (e.code === "Space" || e.key === "ArrowUp") { e.preventDefault(); flap(); }
    };
    window.addEventListener("keydown", onKey);

    const loop = () => {
      if (!wrap.isConnected) return;
      t += 0.08;
      ctx.fillStyle = "#040816";
      ctx.fillRect(0, 0, cv.width, cv.height);
      // subtle stars
      ctx.fillStyle = "rgba(226,232,240,0.35)";
      for (let i = 0; i < 18; i++) {
        const sx = ((i * 73 - t * 18) % cv.width + cv.width) % cv.width;
        const sy = (i * 59) % cv.height;
        ctx.fillRect(sx, sy, 2, 2);
      }

      if (state === "play") {
        vy += 0.27;
        y += vy;
        if (!pipes.length || pipes[pipes.length - 1].x < cv.width - 175) {
          const gapY = 90 + Math.random() * (cv.height - 200);
          pipes.push({ x: cv.width + 20, gapY, gap: 112, scored: false });
        }
        pipes.forEach((p) => {
          p.x -= 2.35;
          if (!p.scored && p.x + 28 < 90) {
            p.scored = true; score++; scoreEl.textContent = String(score);
          }
          if (Math.abs(p.x + 14 - 90) < 26 && (y - 12 < p.gapY - p.gap / 2 || y + 12 > p.gapY + p.gap / 2)) {
            state = "dead";
          }
        });
        pipes = pipes.filter((p) => p.x > -60);
        if (y < 10 || y > cv.height - 10) state = "dead";
        if (state === "dead" && score > getNum("os-flappy-best")) {
          setNum("os-flappy-best", score); bestEl.textContent = String(score);
        }
      }

      // energy ring gates
      pipes.forEach((p) => {
        ctx.save();
        ctx.strokeStyle = "#38bdf8";
        ctx.shadowColor = "#00e5ff";
        ctx.shadowBlur = 12;
        ctx.lineWidth = 8;
        ctx.beginPath(); ctx.moveTo(p.x + 14, 0); ctx.lineTo(p.x + 14, p.gapY - p.gap / 2); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(p.x + 14, p.gapY + p.gap / 2); ctx.lineTo(p.x + 14, cv.height); ctx.stroke();
        ctx.restore();
      });

      // H2 Atom player
      ctx.save();
      ctx.translate(90, state === "ready" ? 190 + Math.sin(t) * 8 : y);
      ctx.strokeStyle = "rgba(0,229,255,0.65)";
      ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.ellipse(0, 0, 20, 8, t * 0.8, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(0, 0, 20, 8, -t * 0.8, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = "#00e5ff";
      ctx.beginPath(); ctx.arc(0, 0, 10, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#030712";
      ctx.font = "900 9px Inter, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("H₂", 0, 3);
      ctx.restore();

      if (state !== "play") {
        ctx.fillStyle = "rgba(2,6,23,0.55)";
        ctx.fillRect(0, 0, cv.width, cv.height);
        ctx.fillStyle = "#fff";
        ctx.font = "800 22px Inter, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(state === "ready" ? "Flappy Atom (H₂)" : "Atom Collapsed!", cv.width / 2, cv.height / 2 - 12);
        ctx.fillStyle = "#38bdf8";
        ctx.font = "600 13px Inter, sans-serif";
        ctx.fillText("Click or press Space to fly", cv.width / 2, cv.height / 2 + 18);
      }
      raf = requestAnimationFrame(loop);
    };
    reset();
    raf = requestAnimationFrame(loop);
  }

  // 6) CHESS & TIC-TAC-TOE VS AI
  function buildBoard(wrap) {
    wrap.innerHTML = `
      <div class="os-app-flex">
        <div class="os-app-toolbar" style="justify-content:space-between;">
          <div style="display:flex;gap:5px;">
            <button type="button" class="os-app-btn active" id="bd-tab-ttt">Tic-Tac-Toe AI</button>
            <button type="button" class="os-app-btn" id="bd-tab-chess">Chess AI</button>
          </div>
          <button type="button" class="os-app-btn primary" id="bd-new">Reset</button>
        </div>
        <div id="bd-status" style="font-size:12px;font-weight:700;color:#94a3b8;text-align:center;">Your turn (X)</div>
        <div class="gm-stage" id="bd-stage"></div>
      </div>`;
    const stage = wrap.querySelector("#bd-stage");
    const statusEl = wrap.querySelector("#bd-status");
    const tabTtt = wrap.querySelector("#bd-tab-ttt");
    const tabChess = wrap.querySelector("#bd-tab-chess");
    let mode = "ttt";

    // Tic-Tac-Toe with minimax
    let cells = Array(9).fill("");
    const LINES = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
    const tttWinner = (b) => {
      for (const [a, c, d] of LINES) if (b[a] && b[a] === b[c] && b[c] === b[d]) return b[a];
      return b.includes("") ? null : "draw";
    };
    const minimax = (b, isMax) => {
      const w = tttWinner(b);
      if (w === "O") return 10;
      if (w === "X") return -10;
      if (w === "draw") return 0;
      let best = isMax ? -99 : 99;
      for (let i = 0; i < 9; i++) {
        if (b[i]) continue;
        b[i] = isMax ? "O" : "X";
        const val = minimax(b, !isMax);
        b[i] = "";
        best = isMax ? Math.max(best, val) : Math.min(best, val);
      }
      return best;
    };
    const renderTtt = () => {
      const w = tttWinner(cells);
      statusEl.textContent = w === "draw" ? "Draw!" : w ? `${w} wins!` : "Your turn (X)";
      const el = document.createElement("div");
      el.className = "ttt-board";
      cells.forEach((v, i) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "ttt-cell";
        b.textContent = v;
        b.style.color = v === "X" ? "#00e5ff" : "#f472b6";
        b.addEventListener("click", () => {
          if (v || tttWinner(cells)) return;
          cells[i] = "X";
          if (!tttWinner(cells)) {
            let bestS = -99, bestI = -1;
            for (let j = 0; j < 9; j++) {
              if (cells[j]) continue;
              cells[j] = "O";
              const s = minimax(cells, false);
              cells[j] = "";
              if (s > bestS) { bestS = s; bestI = j; }
            }
            if (bestI >= 0) cells[bestI] = "O";
          }
          renderTtt();
        });
        el.appendChild(b);
      });
      stage.innerHTML = "";
      stage.appendChild(el);
    };

    // Simple 8x8 Chess vs AI
    const GLYPH = { K:"♔",Q:"♕",R:"♖",B:"♗",N:"♘",P:"♙",k:"♚",q:"♛",r:"♜",b:"♝",n:"♞",p:"♟" };
    const VAL = { p:1,n:3,b:3,r:5,q:9,k:100 };
    let cb = [], sel = null, hints = [], cOver = false;
    const isWhite = (p) => p && p === p.toUpperCase();
    const initChess = () => {
      cb = [
        ["r","n","b","q","k","b","n","r"],
        ["p","p","p","p","p","p","p","p"],
        [...Array(8).fill("")],[...Array(8).fill("")],[...Array(8).fill("")],[...Array(8).fill("")],
        ["P","P","P","P","P","P","P","P"],
        ["R","N","B","Q","K","B","N","R"],
      ];
      sel = null; hints = []; cOver = false;
      renderChess();
    };
    const legalMoves = (r, c) => {
      const p = cb[r][c]; if (!p) return [];
      const w = isWhite(p), t = p.toLowerCase(), out = [];
      const add = (nr, nc) => {
        if (nr < 0 || nc < 0 || nr > 7 || nc > 7) return false;
        const tp = cb[nr][nc];
        if (!tp) { out.push([nr, nc]); return true; }
        if (isWhite(tp) !== w) out.push([nr, nc]);
        return false;
      };
      const slide = (dirs) => dirs.forEach(([dr, dc]) => { for (let k = 1; k < 8; k++) if (!add(r + dr * k, c + dc * k)) break; });
      if (t === "p") {
        const d = w ? -1 : 1, start = w ? 6 : 1;
        if (r + d >= 0 && r + d < 8 && !cb[r + d][c]) {
          out.push([r + d, c]);
          if (r === start && !cb[r + 2 * d][c]) out.push([r + 2 * d, c]);
        }
        [-1, 1].forEach((dc) => {
          const nr = r + d, nc = c + dc;
          if (nr >= 0 && nr < 8 && nc >= 0 && nc < 8 && cb[nr][nc] && isWhite(cb[nr][nc]) !== w) out.push([nr, nc]);
        });
      } else if (t === "n") [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]].forEach(([dr, dc]) => add(r + dr, c + dc));
      else if (t === "b") slide([[-1,-1],[-1,1],[1,-1],[1,1]]);
      else if (t === "r") slide([[-1,0],[1,0],[0,-1],[0,1]]);
      else if (t === "q") slide([[-1,-1],[-1,1],[1,-1],[1,1],[-1,0],[1,0],[0,-1],[0,1]]);
      else if (t === "k") for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) if (dr || dc) add(r + dr, c + dc);
      return out;
    };
    const applyMove = (r1, c1, r2, c2) => {
      const cap = cb[r2][c2];
      let p = cb[r1][c1];
      if (p === "P" && r2 === 0) p = "Q";
      if (p === "p" && r2 === 7) p = "q";
      cb[r2][c2] = p; cb[r1][c1] = "";
      if (cap === "k") { cOver = true; statusEl.textContent = "Checkmate — You win! 🎉"; }
      else if (cap === "K") { cOver = true; statusEl.textContent = "AI captured your King!"; }
    };
    const aiTurn = () => {
      if (cOver) return;
      const moves = [];
      for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
        if (cb[r][c] && !isWhite(cb[r][c])) {
          legalMoves(r, c).forEach(([nr, nc]) => {
            const cap = cb[nr][nc];
            const score = (cap ? VAL[cap.toLowerCase()] * 10 : 0) + (nr >= 2 && nr <= 5 && nc >= 2 && nc <= 5 ? 0.5 : 0) + Math.random() * 0.4;
            moves.push({ r, c, nr, nc, score });
          });
        }
      }
      if (!moves.length) { cOver = true; statusEl.textContent = "No AI moves left — You win!"; return; }
      moves.sort((a, b) => b.score - a.score);
      const best = moves[0];
      applyMove(best.r, best.c, best.nr, best.nc);
      if (!cOver) statusEl.textContent = "Your turn (White)";
      renderChess();
    };
    const renderChess = () => {
      if (!cOver) statusEl.textContent = "Your turn (White)";
      const el = document.createElement("div");
      el.className = "chess-board";
      for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
        const sq = document.createElement("div");
        const isSel = sel && sel[0] === r && sel[1] === c;
        const isHint = hints.some(([hr, hc]) => hr === r && hc === c);
        sq.className = `chess-sq ${(r + c) % 2 ? "dark" : "light"}${isSel ? " sel" : ""}${isHint ? " hint" : ""}`;
        sq.textContent = GLYPH[cb[r][c]] || "";
        sq.addEventListener("click", () => {
          if (cOver) return;
          if (sel && isHint) {
            applyMove(sel[0], sel[1], r, c);
            sel = null; hints = [];
            renderChess();
            if (!cOver) setTimeout(aiTurn, 260);
            return;
          }
          if (cb[r][c] && isWhite(cb[r][c])) {
            sel = [r, c]; hints = legalMoves(r, c);
          } else { sel = null; hints = []; }
          renderChess();
        });
        el.appendChild(sq);
      }
      stage.innerHTML = "";
      stage.appendChild(el);
    };

    const show = (m) => {
      mode = m;
      tabTtt.classList.toggle("active", m === "ttt");
      tabChess.classList.toggle("active", m === "chess");
      if (m === "ttt") { cells = Array(9).fill(""); renderTtt(); }
      else initChess();
    };
    tabTtt.addEventListener("click", () => show("ttt"));
    tabChess.addEventListener("click", () => show("chess"));
    wrap.querySelector("#bd-new").addEventListener("click", () => show(mode));
    show("ttt");
  }

  window.osBuildExtraGame = (app, wrap) => {
    switch (app.id) {
      case "snake": buildSnake(wrap); return true;
      case "g2048": build2048(wrap); return true;
      case "mines": buildMines(wrap); return true;
      case "type": buildTyping(wrap); return true;
      case "flappy": buildFlappy(wrap); return true;
      case "board": buildBoard(wrap); return true;
      default: return false;
    }
  };
})();
