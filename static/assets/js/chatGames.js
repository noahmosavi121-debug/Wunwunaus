window.ChatGames = (() => {
  let sendBet = () => {};
  let getCoins = () => 0;
  let activeCleanup = null;

  function cleanup() {
    if (activeCleanup) { try { activeCleanup(); } catch {} activeCleanup = null; }
  }

  function init(opts) {
    sendBet = opts.sendBet;
    getCoins = opts.getCoins;
  }

  // --- CASINO ---
  function renderCasino(tab, container) {
    container.innerHTML = "";
    if (tab === "blackjack") renderBlackjack(container);
    else if (tab === "plinko") renderPlinko(container);
    else if (tab === "horses") renderHorses(container);
    else renderCoinFlip(container);
  }

  function renderBlackjack(el) {
    el.innerHTML = `
      <div class="item-card">
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
          <input id="bj-bet" type="number" min="10" value="100" style="width:120px;padding:6px 10px;border-radius:999px;border:1px solid var(--border);background:var(--surface-input);color:var(--text)" />
          <button type="button" id="bj-deal" class="circle-pill-btn primary-btn">Deal Hand</button>
          <button type="button" id="bj-hit" class="circle-pill-btn hidden">Hit</button>
          <button type="button" id="bj-stand" class="circle-pill-btn hidden">Stand</button>
          <button type="button" id="bj-double" class="circle-pill-btn hidden">Double</button>
        </div>
        <div id="bj-dealer" style="font-size:15px;margin-top:8px"></div>
        <div id="bj-player" style="font-size:15px"></div>
        <div id="bj-status" style="font-weight:700;color:#fde047"></div>
      </div>`;

    const suits = ["♠", "♥", "♦", "♣"];
    const vals = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];
    let deck = [], player = [], dealer = [], bet = 0, active = false;

    const draw = () => deck.pop();
    const score = (hand) => {
      let total = 0, aces = 0;
      for (const c of hand) {
        if (c.v === "A") { aces++; total += 11; }
        else if (["K", "Q", "J"].includes(c.v)) total += 10;
        else total += Number(c.v);
      }
      while (total > 21 && aces > 0) { total -= 10; aces--; }
      return total;
    };
    const fmt = (h) => h.map((c) => `${c.v}${c.s}`).join(" ");

    const updateUI = (reveal = false) => {
      el.querySelector("#bj-dealer").textContent = `Dealer: ${reveal ? fmt(dealer) + ` (${score(dealer)})` : `${dealer[0].v}${dealer[0].s} [?]`}`;
      el.querySelector("#bj-player").textContent = `You: ${fmt(player)} (${score(player)})`;
    };

    const endHand = (msg, payout, gems = 0) => {
      active = false;
      el.querySelector("#bj-hit").classList.add("hidden");
      el.querySelector("#bj-stand").classList.add("hidden");
      el.querySelector("#bj-double").classList.add("hidden");
      updateUI(true);
      el.querySelector("#bj-status").textContent = msg;
      sendBet({ game: "blackjack", stake: bet, payout, gems });
    };

    el.querySelector("#bj-deal").addEventListener("click", () => {
      bet = Math.max(10, Math.floor(Number(el.querySelector("#bj-bet").value) || 100));
      if (bet > getCoins()) return (el.querySelector("#bj-status").textContent = "Not enough coins!");
      deck = [];
      for (const s of suits) for (const v of vals) deck.push({ s, v });
      deck.sort(() => Math.random() - 0.5);
      player = [draw(), draw()];
      dealer = [draw(), draw()];
      active = true;
      el.querySelector("#bj-status").textContent = "";
      el.querySelector("#bj-hit").classList.remove("hidden");
      el.querySelector("#bj-stand").classList.remove("hidden");
      el.querySelector("#bj-double").classList.remove("hidden");
      updateUI(false);
      if (score(player) === 21) endHand("BLACKJACK! 2.5x Payout + 1 Gem!", Math.round(bet * 2.5), 1);
    });

    el.querySelector("#bj-hit").addEventListener("click", () => {
      if (!active) return;
      player.push(draw());
      updateUI(false);
      if (score(player) > 21) endHand("Bust! You lost.", 0);
    });

    el.querySelector("#bj-double").addEventListener("click", () => {
      if (!active || bet * 2 > getCoins()) return;
      bet *= 2;
      player.push(draw());
      if (score(player) > 21) return endHand("Bust on Double!", 0);
      el.querySelector("#bj-stand").click();
    });

    el.querySelector("#bj-stand").addEventListener("click", () => {
      if (!active) return;
      while (score(dealer) < 17) dealer.push(draw());
      const ps = score(player), ds = score(dealer);
      if (ds > 21 || ps > ds) endHand(`You Win! +${(bet * 2).toLocaleString()} Coins`, bet * 2, Math.random() < 0.25 ? 1 : 0);
      else if (ps === ds) endHand("Push! Bet returned.", bet);
      else endHand("Dealer Wins.", 0);
    });
  }

  function renderPlinko(el) {
    const mults = [10, 3, 1.5, 0.5, 0.2, 0.5, 1.5, 3, 10];
    el.innerHTML = `
      <div class="item-card" style="align-items:center">
        <div style="display:flex;gap:8px;align-items:center">
          <input id="plinko-bet" type="number" min="10" value="100" style="width:120px;padding:6px 10px;border-radius:999px;border:1px solid var(--border);background:var(--surface-input);color:var(--text)" />
          <button type="button" id="plinko-drop" class="circle-pill-btn primary-btn">Drop Ball</button>
        </div>
        <canvas id="plinko-canvas" width="420" height="300" style="background:#0f172a;border-radius:16px;border:1px solid var(--border)"></canvas>
        <div id="plinko-res" style="font-weight:700"></div>
      </div>`;
    const canvas = el.querySelector("#plinko-canvas");
    const ctx = canvas.getContext("2d");

    const drawBoard = (bx = -1, by = -1) => {
      ctx.clearRect(0, 0, 420, 300);
      ctx.fillStyle = "#94a3b8";
      for (let r = 0; r < 8; r++) {
        const cols = r + 3;
        const startX = 210 - ((cols - 1) * 34) / 2;
        for (let c = 0; c < cols; c++) {
          ctx.beginPath();
          ctx.arc(startX + c * 34, 34 + r * 28, 3.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      mults.forEach((m, i) => {
        const x = 30 + i * 40;
        ctx.fillStyle = m >= 3 ? "#f59e0b" : m >= 1 ? "#10b981" : "#475569";
        ctx.fillRect(x, 266, 36, 26);
        ctx.fillStyle = "#fff";
        ctx.font = "bold 11px sans-serif";
        ctx.fillText(`${m}x`, x + 7, 283);
      });
      if (bx >= 0) {
        ctx.fillStyle = "#f472b6";
        ctx.beginPath();
        ctx.arc(bx, by, 7, 0, Math.PI * 2);
        ctx.fill();
      }
    };
    drawBoard();

    el.querySelector("#plinko-drop").addEventListener("click", () => {
      const stake = Math.max(10, Math.floor(Number(el.querySelector("#plinko-bet").value) || 100));
      if (stake > getCoins()) return (el.querySelector("#plinko-res").textContent = "Not enough coins!");
      let row = 0, x = 210, y = 14;
      const step = () => {
        if (row < 8) {
          y += 28;
          x += (Math.random() < 0.5 ? -1 : 1) * 17;
          row++;
          drawBoard(x, y);
          setTimeout(step, 90);
        } else {
          const idx = Math.max(0, Math.min(mults.length - 1, Math.floor((x - 30) / 40)));
          const mult = mults[idx];
          const payout = Math.round(stake * mult);
          const gems = mult >= 10 ? 2 : 0;
          el.querySelector("#plinko-res").textContent = `Landed on ${mult}x! Won ${payout.toLocaleString()} Coins${gems ? " + 2 Gems!" : ""}`;
          sendBet({ game: "plinko", stake, payout, gems });
        }
      };
      step();
    });
  }

  function renderHorses(el) {
    const horses = [
      { name: "⚡ Thunder", odds: 2, color: "#facc15" },
      { name: "🔥 Blaze", odds: 3, color: "#ef4444" },
      { name: "💎 Sapphire", odds: 4, color: "#38bdf8" },
      { name: "🌀 Void Runner", odds: 6, color: "#a855f7" },
    ];
    el.innerHTML = `
      <div class="item-card">
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
          <input id="horse-bet" type="number" min="10" value="200" style="width:110px;padding:6px 10px;border-radius:999px;border:1px solid var(--border);background:var(--surface-input);color:var(--text)" />
          <select id="horse-pick" style="padding:6px 10px;border-radius:999px;background:var(--surface-input);color:var(--text);border:1px solid var(--border)">
            ${horses.map((h, i) => `<option value="${i}">${h.name} (${h.odds}x)</option>`).join("")}
          </select>
          <button type="button" id="horse-start" class="circle-pill-btn primary-btn">Start Race</button>
        </div>
        <div id="horse-track" style="display:flex;flex-direction:column;gap:8px;margin-top:10px">
          ${horses.map((h, i) => `<div style="background:var(--surface);border-radius:999px;padding:6px 10px;position:relative;overflow:hidden"><span id="h-bar-${i}" style="display:inline-block;transition:margin-left 0.1s;font-weight:700;color:${h.color}">${h.name}</span></div>`).join("")}
        </div>
        <div id="horse-res" style="font-weight:700;margin-top:6px"></div>
      </div>`;

    el.querySelector("#horse-start").addEventListener("click", () => {
      const stake = Math.max(10, Math.floor(Number(el.querySelector("#horse-bet").value) || 200));
      const pick = Number(el.querySelector("#horse-pick").value);
      if (stake > getCoins()) return (el.querySelector("#horse-res").textContent = "Not enough coins!");
      const pos = [0, 0, 0, 0];
      const timer = setInterval(() => {
        for (let i = 0; i < 4; i++) {
          pos[i] += Math.random() * 9;
          el.querySelector(`#h-bar-${i}`).style.marginLeft = `${Math.min(82, pos[i])}%`;
          if (pos[i] >= 82) {
            clearInterval(timer);
            const win = i === pick;
            const payout = win ? stake * horses[i].odds : 0;
            el.querySelector("#horse-res").textContent = `${horses[i].name} won! ${win ? `You won ${payout.toLocaleString()} Coins!` : "Better luck next race!"}`;
            sendBet({ game: "horses", stake, payout, gems: win && horses[i].odds >= 4 ? 1 : 0 });
            return;
          }
        }
      }, 90);
    });
  }

  function renderCoinFlip(el) {
    el.innerHTML = `
      <div class="item-card" style="align-items:center">
        <input id="cf-bet" type="number" min="10" value="100" style="width:130px;padding:6px 10px;border-radius:999px;border:1px solid var(--border);background:var(--surface-input);color:var(--text)" />
        <div style="display:flex;gap:10px">
          <button type="button" id="cf-heads" class="circle-pill-btn primary-btn">Heads</button>
          <button type="button" id="cf-tails" class="circle-pill-btn primary-btn">Tails</button>
        </div>
        <div id="cf-res" style="font-weight:700"></div>
      </div>`;
    const flip = (choice) => {
      const stake = Math.max(10, Math.floor(Number(el.querySelector("#cf-bet").value) || 100));
      if (stake > getCoins()) return (el.querySelector("#cf-res").textContent = "Not enough coins!");
      const res = Math.random() < 0.5 ? "Heads" : "Tails";
      const win = res === choice;
      el.querySelector("#cf-res").textContent = `Coin landed on ${res}! ${win ? `+${(stake * 2).toLocaleString()} Coins` : "Lost!"}`;
      sendBet({ game: "coinflip", stake, payout: win ? stake * 2 : 0 });
    };
    el.querySelector("#cf-heads").addEventListener("click", () => flip("Heads"));
    el.querySelector("#cf-tails").addEventListener("click", () => flip("Tails"));
  }

  // --- ARCADE ---
  function renderArcade(tab, container) {
    cleanup();
    container.innerHTML = "";
    if (tab === "dino") renderDinoOverdrive(container);
    else if (tab === "mines") renderMinesweeper(container);
    else if (tab === "snake") renderSnake(container);
    else if (tab === "2048") render2048(container);
    else renderAim(container);
  }

  function renderDinoOverdrive(el) {
    el.innerHTML = `
      <div class="item-card" style="align-items:center">
        <div style="display:flex;justify-content:space-between;width:100%;font-size:13px">
          <span><strong>Dino Overdrive</strong> — Space/Up: Double Jump | Down: Dash/Duck | Collect Coins, Shields & Jetpacks!</span>
          <span id="dino-hud">Score: 0</span>
        </div>
        <canvas id="dino-canvas" width="640" height="240" style="width:100%;max-width:640px;border-radius:16px;border:1px solid var(--border);background:#090d16"></canvas>
        <div style="display:flex;gap:10px">
          <button type="button" id="dino-start" class="circle-pill-btn primary-btn">Start / Restart</button>
          <span style="font-size:12px;color:var(--text-muted)">Reach 500+ to unlock <strong>DINO GOD</strong> tag + Gems!</span>
        </div>
      </div>`;
    const canvas = el.querySelector("#dino-canvas");
    const ctx = canvas.getContext("2d");
    let anim = null;

    const start = () => {
      cancelAnimationFrame(anim);
      let y = 180, vy = 0, jumps = 0, duck = false, score = 0, speed = 5.5, shield = false, jetpack = 0;
      const obstacles = [], pickups = [], stars = Array.from({ length: 40 }, () => ({ x: Math.random() * 640, y: Math.random() * 140, s: Math.random() * 2 + 1 }));
      let frame = 0, dead = false;

      const onKey = (e) => {
        const tag = document.activeElement?.tagName;
        if (tag === "INPUT" || tag === "TEXTAREA" || document.getElementById("modal-arcade")?.classList.contains("hidden")) return;
        if (e.code === "Space" || e.code === "ArrowUp") {
          e.preventDefault();
          if (jumps < 2) { vy = -11.5; jumps++; }
        } else if (e.code === "ArrowDown") {
          duck = e.type === "keydown";
          if (duck && y < 180) vy += 6;
        }
      };
      window.addEventListener("keydown", onKey);
      window.addEventListener("keyup", onKey);
      activeCleanup = () => {
        dead = true;
        cancelAnimationFrame(anim);
        window.removeEventListener("keydown", onKey);
        window.removeEventListener("keyup", onKey);
      };

      const loop = () => {
        frame++;
        score += 1 + Math.floor(speed / 4);
        speed = Math.min(14, 5.5 + score * 0.002);
        el.querySelector("#dino-hud").textContent = `Score: ${score} ${shield ? "🛡️" : ""} ${jetpack > 0 ? "🚀" : ""}`;

        // Physics
        if (jetpack > 0) { jetpack--; y = Math.max(55, y - 4); vy = 0; }
        else { vy += 0.62; y += vy; }
        if (y >= 180) { y = 180; vy = 0; jumps = 0; }

        if (frame % Math.max(38, Math.floor(75 - speed * 2)) === 0) {
          const fly = Math.random() < 0.3;
          obstacles.push({ x: 660, y: fly ? 132 : 174, w: fly ? 34 : 22, h: fly ? 22 : 34, fly });
        }
        if (frame % 95 === 0) {
          const kind = Math.random() < 0.15 ? "shield" : Math.random() < 0.12 ? "jet" : "coin";
          pickups.push({ x: 660, y: 100 + Math.random() * 80, kind });
        }

        // Draw neon sky
        const grad = ctx.createLinearGradient(0, 0, 0, 240);
        grad.addColorStop(0, "#0f172a");
        grad.addColorStop(1, "#311042");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, 640, 240);

        ctx.fillStyle = "#e2e8f0";
        for (const st of stars) {
          st.x -= 0.6;
          if (st.x < 0) st.x = 640;
          ctx.fillRect(st.x, st.y, st.s, st.s);
        }

        ctx.fillStyle = "#22d3ee";
        ctx.fillRect(0, 208, 640, 3);

        // Dino
        const dh = duck ? 18 : 30;
        const dy = duck ? y + 12 : y;
        ctx.fillStyle = shield ? "#38bdf8" : "#4ade80";
        ctx.fillRect(60, dy, 26, dh);
        ctx.fillStyle = "#111";
        ctx.fillRect(78, dy + 4, 5, 5);

        // Pickups
        for (let i = pickups.length - 1; i >= 0; i--) {
          const p = pickups[i];
          p.x -= speed;
          ctx.fillStyle = p.kind === "coin" ? "#facc15" : p.kind === "shield" ? "#38bdf8" : "#f472b6";
          ctx.beginPath();
          ctx.arc(p.x, p.y, 9, 0, Math.PI * 2);
          ctx.fill();
          if (Math.abs(p.x - 73) < 22 && Math.abs(p.y - (dy + dh / 2)) < 24) {
            if (p.kind === "coin") score += 50;
            if (p.kind === "shield") shield = true;
            if (p.kind === "jet") jetpack = 100;
            pickups.splice(i, 1);
          } else if (p.x < -20) pickups.splice(i, 1);
        }

        // Obstacles
        for (let i = obstacles.length - 1; i >= 0; i--) {
          const o = obstacles[i];
          o.x -= speed;
          ctx.fillStyle = o.fly ? "#f43f5e" : "#fb923c";
          ctx.fillRect(o.x, o.y, o.w, o.h);
          if (60 < o.x + o.w && 86 > o.x && dy < o.y + o.h && dy + dh > o.y) {
            if (shield) { shield = false; obstacles.splice(i, 1); continue; }
            dead = true;
          }
          if (o.x < -40) obstacles.splice(i, 1);
        }

        if (dead) {
          window.removeEventListener("keydown", onKey);
          window.removeEventListener("keyup", onKey);
          const coins = Math.max(20, Math.floor(score / 4));
          const gems = Math.floor(score / 400);
          ctx.fillStyle = "rgba(0,0,0,0.65)";
          ctx.fillRect(0, 0, 640, 240);
          ctx.fillStyle = "#fff";
          ctx.font = "bold 20px sans-serif";
          ctx.fillText(`GAME OVER! Score: ${score} (+${coins} Coins, +${gems} Gems)`, 120, 125);
          sendBet({ game: "dino", stake: 0, payout: coins, gems, score, unlockTag: score >= 500 ? "DINO GOD" : "" });
          return;
        }
        anim = requestAnimationFrame(loop);
      };
      anim = requestAnimationFrame(loop);
    };

    el.querySelector("#dino-start").addEventListener("click", start);
    start();
  }

  function renderMinesweeper(el) {
    const size = 8, minesCount = 10;
    let board = [], revealed = [], over = false;
    el.innerHTML = `<div class="item-card" style="align-items:center">
      <div style="display:flex;gap:10px;align-items:center"><strong>Minesweeper 8x8</strong><button type="button" id="ms-reset" class="mini-btn">New Board</button><span id="ms-status"></span></div>
      <div id="ms-grid" style="display:grid;grid-template-columns:repeat(8,32px);gap:4px"></div>
    </div>`;

    const initBoard = () => {
      over = false;
      board = Array.from({ length: size * size }, () => 0);
      revealed = Array.from({ length: size * size }, () => false);
      let placed = 0;
      while (placed < minesCount) {
        const idx = Math.floor(Math.random() * board.length);
        if (board[idx] !== -1) { board[idx] = -1; placed++; }
      }
      for (let i = 0; i < board.length; i++) {
        if (board[i] === -1) continue;
        const r = Math.floor(i / size), c = i % size;
        let cnt = 0;
        for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) {
          const nr = r + dr, nc = c + dc;
          if (nr >= 0 && nr < size && nc >= 0 && nc < size && board[nr * size + nc] === -1) cnt++;
        }
        board[i] = cnt;
      }
      el.querySelector("#ms-status").textContent = "Win to earn 1,500 Coins + 3 Gems + BOMB SQUAD tag!";
      draw();
    };

    const reveal = (i) => {
      if (over || revealed[i]) return;
      revealed[i] = true;
      if (board[i] === -1) {
        over = true;
        el.querySelector("#ms-status").textContent = "💥 Boom! +25 Coins for trying.";
        sendBet({ game: "mines", stake: 0, payout: 25 });
        draw(true);
        return;
      }
      if (board[i] === 0) {
        const r = Math.floor(i / size), c = i % size;
        for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) {
          const nr = r + dr, nc = c + dc;
          if (nr >= 0 && nr < size && nc >= 0 && nc < size) reveal(nr * size + nc);
        }
      }
      if (revealed.filter(Boolean).length === board.length - minesCount) {
        over = true;
        el.querySelector("#ms-status").textContent = "🎉 Cleared! +1,500 Coins + 3 Gems + BOMB SQUAD!";
        sendBet({ game: "mines", stake: 0, payout: 1500, gems: 3, unlockTag: "BOMB SQUAD" });
      }
      draw();
    };

    const draw = (showAll = false) => {
      const g = el.querySelector("#ms-grid");
      g.innerHTML = "";
      board.forEach((v, i) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.style.cssText = "width:32px;height:32px;border-radius:8px;border:1px solid var(--border);font-weight:700;cursor:pointer;";
        if (revealed[i] || (showAll && v === -1)) {
          btn.style.background = v === -1 ? "#ef4444" : "var(--surface)";
          btn.style.color = "#fff";
          btn.textContent = v === -1 ? "💣" : v || "";
        } else {
          btn.style.background = "var(--surface-button)";
        }
        btn.addEventListener("click", () => reveal(i));
        g.appendChild(btn);
      });
    };
    el.querySelector("#ms-reset").addEventListener("click", initBoard);
    initBoard();
  }

  function renderSnake(el) {
    el.innerHTML = `<div class="item-card" style="align-items:center">
      <div style="display:flex;gap:10px;align-items:center"><strong>Snake (Arrow Keys)</strong><button type="button" id="snk-start" class="mini-btn">Start</button><span id="snk-score">Score: 0</span></div>
      <canvas id="snk-canvas" width="320" height="320" style="background:#0f172a;border-radius:14px;border:1px solid var(--border)"></canvas>
    </div>`;
    const ctx = el.querySelector("#snk-canvas").getContext("2d");
    let timer = null;
    const start = () => {
      clearInterval(timer);
      let snake = [{ x: 8, y: 8 }], dir = { x: 1, y: 0 }, food = { x: 12, y: 8 }, score = 0;
      const onKey = (e) => {
        if (e.key === "ArrowUp" && dir.y !== 1) dir = { x: 0, y: -1 };
        if (e.key === "ArrowDown" && dir.y !== -1) dir = { x: 0, y: 1 };
        if (e.key === "ArrowLeft" && dir.x !== 1) dir = { x: -1, y: 0 };
        if (e.key === "ArrowRight" && dir.x !== -1) dir = { x: 1, y: 0 };
      };
      window.addEventListener("keydown", onKey);
      activeCleanup = () => {
        clearInterval(timer);
        window.removeEventListener("keydown", onKey);
      };
      timer = setInterval(() => {
        const head = { x: snake[0].x + dir.x, y: snake[0].y + dir.y };
        if (head.x < 0 || head.x >= 16 || head.y < 0 || head.y >= 16 || snake.some((s) => s.x === head.x && s.y === head.y)) {
          clearInterval(timer);
          window.removeEventListener("keydown", onKey);
          const coins = Math.max(20, score * 40);
          const gems = Math.floor(score / 8);
          el.querySelector("#snk-score").textContent = `Game Over! Score ${score} (+${coins} Coins, +${gems} Gems)`;
          sendBet({ game: "snake", stake: 0, payout: coins, gems, unlockTag: score >= 10 ? "SERPENT" : "" });
          return;
        }
        snake.unshift(head);
        if (head.x === food.x && head.y === food.y) {
          score++;
          food = { x: Math.floor(Math.random() * 16), y: Math.floor(Math.random() * 16) };
        } else snake.pop();
        el.querySelector("#snk-score").textContent = `Score: ${score}`;
        ctx.fillStyle = "#0f172a";
        ctx.fillRect(0, 0, 320, 320);
        ctx.fillStyle = "#ef4444";
        ctx.fillRect(food.x * 20 + 2, food.y * 20 + 2, 16, 16);
        ctx.fillStyle = "#4ade80";
        snake.forEach((s) => ctx.fillRect(s.x * 20 + 1, s.y * 20 + 1, 18, 18));
      }, 110);
    };
    el.querySelector("#snk-start").addEventListener("click", start);
    start();
  }

  function render2048(el) {
    el.innerHTML = `<div class="item-card" style="align-items:center">
      <div style="display:flex;gap:10px;align-items:center"><strong>2048 (Use Buttons or Arrows)</strong><button type="button" id="g2-new" class="mini-btn">Reset</button><span id="g2-score">Score: 0</span></div>
      <div id="g2-grid" style="display:grid;grid-template-columns:repeat(4,62px);gap:6px"></div>
      <div style="display:flex;gap:6px"><button type="button" class="mini-btn" data-dir="left">◀</button><button type="button" class="mini-btn" data-dir="up">▲</button><button type="button" class="mini-btn" data-dir="down">▼</button><button type="button" class="mini-btn" data-dir="right">▶</button></div>
    </div>`;
    let grid = Array(16).fill(0), score = 0;
    const spawn = () => {
      const empty = grid.map((v, i) => (v === 0 ? i : -1)).filter((i) => i >= 0);
      if (empty.length) grid[empty[Math.floor(Math.random() * empty.length)]] = Math.random() < 0.9 ? 2 : 4;
    };
    const slide = (arr) => {
      const f = arr.filter(Boolean);
      for (let i = 0; i < f.length - 1; i++) {
        if (f[i] === f[i + 1]) { f[i] *= 2; score += f[i]; f.splice(i + 1, 1); }
      }
      while (f.length < 4) f.push(0);
      return f;
    };
    const move = (dir) => {
      const old = grid.join(",");
      for (let i = 0; i < 4; i++) {
        let line = [];
        for (let j = 0; j < 4; j++) {
          const idx = dir === "left" ? i * 4 + j : dir === "right" ? i * 4 + (3 - j) : dir === "up" ? j * 4 + i : (3 - j) * 4 + i;
          line.push(grid[idx]);
        }
        line = slide(line);
        for (let j = 0; j < 4; j++) {
          const idx = dir === "left" ? i * 4 + j : dir === "right" ? i * 4 + (3 - j) : dir === "up" ? j * 4 + i : (3 - j) * 4 + i;
          grid[idx] = line[j];
        }
      }
      if (grid.join(",") !== old) {
        spawn();
        if (score >= 256) sendBet({ game: "2048", stake: 0, payout: 300, gems: 1, unlockTag: "GENIUS" });
      }
      draw();
    };
    const draw = () => {
      el.querySelector("#g2-score").textContent = `Score: ${score}`;
      const g = el.querySelector("#g2-grid");
      g.innerHTML = "";
      grid.forEach((v) => {
        const d = document.createElement("div");
        d.style.cssText = "width:62px;height:62px;border-radius:12px;background:var(--surface);border:1px solid var(--border);display:flex;align-items:center;justify-content:center;font-weight:800;font-size:16px";
        d.textContent = v || "";
        g.appendChild(d);
      });
    };
    el.querySelectorAll("[data-dir]").forEach((b) => b.addEventListener("click", () => move(b.dataset.dir)));
    el.querySelector("#g2-new").addEventListener("click", () => { grid = Array(16).fill(0); score = 0; spawn(); spawn(); draw(); });
    spawn(); spawn(); draw();
  }

  function renderAim(el) {
    el.innerHTML = `<div class="item-card" style="align-items:center">
      <div><strong>Aim Reflex</strong> — Click 10 targets fast! <span id="aim-info"></span></div>
      <div id="aim-arena" style="width:100%;max-width:500px;height:260px;background:#0f172a;border-radius:16px;position:relative;overflow:hidden;border:1px solid var(--border)"></div>
      <button type="button" id="aim-start" class="circle-pill-btn primary-btn">Start Round</button>
    </div>`;
    const arena = el.querySelector("#aim-arena");
    el.querySelector("#aim-start").addEventListener("click", () => {
      let left = 10, startT = performance.now();
      const next = () => {
        arena.innerHTML = "";
        if (left <= 0) {
          const ms = Math.round(performance.now() - startT);
          const coins = Math.max(100, Math.round(5000000 / Math.max(1500, ms)));
          el.querySelector("#aim-info").textContent = `Finished in ${ms}ms! +${coins} Coins + 2 Gems!`;
          sendBet({ game: "aim", stake: 0, payout: coins, gems: 2, unlockTag: ms < 5500 ? "LIGHTNING" : "" });
          return;
        }
        const dot = document.createElement("button");
        dot.type = "button";
        dot.style.cssText = `position:absolute;width:34px;height:34px;border-radius:50%;border:none;background:#f43f5e;cursor:pointer;left:${Math.random() * 88}%;top:${Math.random() * 82}%`;
        dot.addEventListener("click", () => { left--; next(); });
        arena.appendChild(dot);
      };
      next();
    });
  }

  return { init, renderCasino, renderArcade, cleanup };
})();
