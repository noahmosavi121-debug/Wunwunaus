(() => {
  const AVATAR_COLORS = ["#60a5fa", "#34d399", "#f472b6", "#fbbf24", "#a78bfa", "#fb7185", "#2dd4bf", "#f97316"];
  const BG_PRESETS = [
    { name: "Default", val: "" },
    { name: "Midnight Blue", val: "linear-gradient(135deg, #0f172a, #1e1b4b)" },
    { name: "Cyber Violet", val: "linear-gradient(135deg, #2e1065, #701a75)" },
    { name: "Emerald Night", val: "linear-gradient(135deg, #022c22, #064e3b)" },
    { name: "Crimson Dark", val: "linear-gradient(135deg, #450a0a, #18181b)" },
  ];

  let ws = null;
  let state = {
    user: null,
    multipliers: { coinMult: 1, luckBonus: 0, xpMult: 1 },
    channels: [],
    channel: "general",
    messages: [],
    catalogs: null,
    trades: [],
    groups: [],
    presence: { online: [], offline: [], onlineCount: 0, offlineCount: 0 },
    serverLuckBoostUntil: 0,
    dmMessages: {},
    unreadDms: 0,
    activeDmUser: null,
    activeGroupId: null,
    replyTo: null,
    pendingImage: "",
    pendingAudio: "",
    authMode: "login",
    signupColor: AVATAR_COLORS[0],
    signupPfp: "",
    autoRollTimer: null,
    petAutoTimer: null,
  };

  const $ = (id) => document.getElementById(id);

  function playBell() {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(987.77, ctx.currentTime);
      osc.frequency.setValueAtTime(1318.51, ctx.currentTime + 0.08);
      gain.gain.setValueAtTime(0.18, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.5);
    } catch {}
  }

  function sendWs(obj) {
    if (ws && ws.readyState === WebSocket.OPEN) ws.send(JSON.stringify(obj));
  }

  function applyPersonalBg() {
    const bg = localStorage.getItem("interstellar-chat-bg") || "";
    const main = $("chat-main-bg");
    if (!main) return;
    if (!bg) main.style.background = "";
    else if (bg.startsWith("linear-gradient") || bg.startsWith("#")) main.style.background = bg;
    else main.style.background = `url("${bg}") center/cover no-repeat`;
  }

  // --- AUTH UI ---
  function initAuthUi() {
    const picker = $("auth-color-picker");
    AVATAR_COLORS.forEach((c, idx) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = `color-dot ${idx === 0 ? "active" : ""}`;
      dot.style.background = c;
      dot.addEventListener("click", () => {
        state.signupColor = c;
        picker.querySelectorAll(".color-dot").forEach((d) => d.classList.remove("active"));
        dot.classList.add("active");
      });
      picker.appendChild(dot);
    });

    $("tab-login").addEventListener("click", () => {
      state.authMode = "login";
      $("tab-login").classList.add("active");
      $("tab-register").classList.remove("active");
      $("auth-heading").textContent = "Welcome Back";
      $("auth-submit").textContent = "Log In";
      $("auth-setup-extra").classList.add("hidden");
    });

    $("tab-register").addEventListener("click", () => {
      state.authMode = "register";
      $("tab-register").classList.add("active");
      $("tab-login").classList.remove("active");
      $("auth-heading").textContent = "Create Account";
      $("auth-submit").textContent = "Sign Up & Enter";
      $("auth-setup-extra").classList.remove("hidden");
    });

    $("auth-pfp-input").addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        state.signupPfp = String(reader.result || "");
        $("auth-pfp-preview").src = state.signupPfp;
        $("auth-pfp-preview").classList.remove("hidden");
      };
      reader.readAsDataURL(file);
    });

    $("auth-form").addEventListener("submit", (e) => {
      e.preventDefault();
      $("auth-error").textContent = "";
      const username = $("auth-username").value.trim();
      const password = $("auth-password").value;
      if (state.authMode === "login") {
        localStorage.setItem("chat-saved-auth", JSON.stringify({ username, password }));
        sendWs({ type: "login", username, password });
      } else {
        localStorage.setItem("chat-saved-auth", JSON.stringify({ username, password }));
        sendWs({
          type: "register",
          username,
          password,
          avatarColor: state.signupColor,
          pfp: state.signupPfp,
          deviceTerminated: localStorage.getItem("chat-terminated") === "1",
        });
      }
    });
  }

  // --- WEBSOCKET ---
  function connectWs() {
    const proto = location.protocol === "https:" ? "wss:" : "ws:";
    ws = new WebSocket(window.hydrogenWsUrl ? window.hydrogenWsUrl("/chat-ws") : `${proto}//${location.host}/chat-ws`);

    ws.addEventListener("open", () => {
      $("ws-status-dot")?.classList.remove("off");
      const saved = localStorage.getItem("chat-saved-auth");
      if (saved && !state.user) {
        try {
          const { username, password } = JSON.parse(saved);
          if (username && password) sendWs({ type: "login", username, password });
        } catch {}
      }
    });

    ws.addEventListener("close", () => {
      $("ws-status-dot")?.classList.add("off");
      setTimeout(connectWs, 2500);
    });

    ws.addEventListener("message", (ev) => {
      let msg;
      try { msg = JSON.parse(ev.data); } catch { return; }

      if (msg.type === "auth_error") {
        $("auth-error").textContent = msg.text;
        return;
      }

      if (msg.type === "terminated") {
        localStorage.setItem("chat-terminated", "1");
        $("btn-logout").disabled = true;
        $("btn-logout").title = "Logout disabled (Terminated)";
        alert(msg.reason || "Account terminated.");
        location.reload();
        return;
      }

      if (msg.type === "banned") {
        alert(msg.reason || "You are banned.");
        localStorage.removeItem("chat-saved-auth");
        location.reload();
        return;
      }

      if (msg.type === "auth_ok") {
        state.user = msg.user;
        state.multipliers = msg.multipliers;
        state.channels = msg.channels;
        state.channel = msg.channel;
        state.messages = msg.messages;
        state.catalogs = msg.catalogs;
        state.trades = msg.trades || [];
        state.groups = msg.groups || [];
        state.presence = msg.presence;
        state.serverLuckBoostUntil = msg.serverLuckBoostUntil || 0;

        $("auth-overlay").classList.add("hidden");
        $("chat-app").classList.remove("hidden");
        applyPersonalBg();
        renderAll();
        window.ChatRTC.updateVcPeers(msg.vcPeers || []);
        try { window.parent?.postMessage({ type: "hydrogen-request-meta" }, "*"); } catch {}
        return;
      }

      if (msg.type === "self_update") {
        state.user = msg.user;
        if (msg.multipliers) state.multipliers = msg.multipliers;
        if (msg.serverLuckBoostUntil !== undefined) state.serverLuckBoostUntil = msg.serverLuckBoostUntil;
        renderTopbar();
        refreshOpenModal();
        return;
      }

      if (msg.type === "presence") {
        state.presence = msg;
        renderPresence();
        return;
      }

      if (msg.type === "channels_update") {
        state.channels = msg.channels;
        renderChannels();
        return;
      }

      if (msg.type === "channel_history") {
        state.channel = msg.channel;
        state.messages = msg.messages || [];
        renderChannels();
        renderMessages();
        return;
      }

      if (msg.type === "message") {
        if (msg.message.channel === state.channel) {
          state.messages.push(msg.message);
          appendMessageEl(msg.message);
        }
        const myName = state.user?.username?.toLowerCase();
        const txt = (msg.message.text || "").toLowerCase();
        if (msg.message.pingEveryone || (myName && txt.includes(`@${myName}`) && msg.message.author?.username?.toLowerCase() !== myName)) {
          playBell();
        }
        return;
      }

      if (msg.type === "message_deleted") {
        if (msg.channel === state.channel) {
          state.messages = state.messages.filter((m) => m.id !== msg.id);
          renderMessages();
        }
        return;
      }

      if (msg.type === "message_reacted") {
        const m = state.messages.find((x) => x.id === msg.id);
        if (m) { m.reactions = msg.reactions; renderMessages(); }
        return;
      }

      if (msg.type === "poll_updated") {
        const m = state.messages.find((x) => x.id === msg.id);
        if (m) { m.poll = msg.poll; renderMessages(); }
        return;
      }

      if (msg.type === "doc_sync") {
        if (msg.channel === state.channel) {
          const ta = $("shared-doc-text");
          if (ta && document.activeElement !== ta) ta.value = msg.text || "";
          const st = $("shared-doc-status");
          if (st) {
            st.textContent = msg.editedBy
              ? `Last edited by ${msg.editedBy} • ${new Date(msg.updatedAt || Date.now()).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}`
              : "Empty doc — start typing to share live!";
          }
        }
        return;
      }

      if (msg.type === "typing") {
        if (msg.channel !== state.channel || msg.username === state.user?.username) return;
        $("typing-bubbles").classList.toggle("hidden", !msg.active);
        $("typing-text").textContent = msg.active ? `${msg.username} is typing...` : "";
        return;
      }

      if (msg.type === "cmd_notice") {
        appendSystemNotice(msg.text);
        return;
      }

      if (msg.type === "admin_abuse") {
        appendSystemNotice(msg.message);
        if (msg.mode === "disco") {
          document.body.classList.add("disco-abuse");
          setTimeout(() => document.body.classList.remove("disco-abuse"), 7000);
        }
        return;
      }

      if (msg.type === "rng_result") {
        handleRngResult(msg);
        return;
      }

      if (msg.type === "pet_result") {
        handlePetResult(msg);
        return;
      }

      if (msg.type === "trades_update") {
        state.trades = msg.trades || [];
        refreshOpenModal();
        return;
      }

      if (msg.type === "leaderboards") {
        renderLeaderboardsData(msg.data);
        return;
      }

      if (msg.type === "dm_history") {
        state.dmMessages[msg.withUser.toLowerCase()] = msg.messages || [];
        renderDmThread();
        return;
      }

      if (msg.type === "dm_message") {
        const other = msg.dm.from.toLowerCase() === state.user.username.toLowerCase() ? msg.dm.to : msg.dm.from;
        const key = other.toLowerCase();
        if (!state.dmMessages[key]) state.dmMessages[key] = [];
        state.dmMessages[key].push(msg.dm);
        if (msg.dm.from.toLowerCase() !== state.user.username.toLowerCase()) {
          if ($("modal-dms").classList.contains("hidden") || state.activeDmUser?.toLowerCase() !== key) {
            state.unreadDms++;
            updateDmBadge();
            playBell();
          }
        }
        renderDmThread();
        return;
      }

      if (msg.type === "group_created") {
        state.groups.push(msg.group);
        refreshOpenModal();
        return;
      }

      if (msg.type === "group_message") {
        const g = state.groups.find((x) => x.id === msg.groupId);
        if (g) {
          g.messages.push(msg.message);
          if ($("modal-dms").classList.contains("hidden") || state.activeGroupId !== g.id) {
            state.unreadDms++;
            updateDmBadge();
          }
          renderDmThread();
        }
        return;
      }

      if (msg.type === "vc_peers") {
        window.ChatRTC.updateVcPeers(msg.peers);
        return;
      }

      if (msg.type === "rtc_signal") {
        window.ChatRTC.handleRtcSignal(msg);
        return;
      }

      if (["call_invite", "call_accept", "call_reject", "call_hangup"].includes(msg.type)) {
        window.ChatRTC.handleCallEvent(msg);
        return;
      }

      if (msg.type === "watch_party") {
        appendSystemNotice(`🎬 ${msg.from || "Someone"} started a Watch-Party countdown for "${msg.title || "Movie Night"}"!`);
        try { window.parent?.postMessage({ type: "hydrogen-watch-party", data: msg }, "*"); } catch {}
        return;
      }
    });
  }

  function updateDmBadge() {
    const b = $("dm-unread-badge");
    if (state.unreadDms > 0) {
      b.textContent = String(state.unreadDms);
      b.classList.remove("hidden");
    } else {
      b.classList.add("hidden");
    }
  }

  // --- RENDERING ---
  function renderAll() {
    renderTopbar();
    renderChannels();
    renderPresence();
    renderMessages();
  }

  function renderTopbar() {
    const u = state.user;
    if (!u) return;
    $("top-coins-short").textContent = (u.coins || 0).toLocaleString();
    $("curr-coins").textContent = (u.coins || 0).toLocaleString();
    $("curr-gems").textContent = (u.gems || 0).toLocaleString();
    $("curr-void").textContent = (u.voidCoins || 0).toLocaleString();
    $("curr-mult").textContent = `${state.multipliers.coinMult.toFixed(1)}x`;
    $("curr-luck").textContent = `+${Math.round(state.multipliers.luckBonus * 100)}%`;

    const reqCount = (u.friendRequests || []).length;
    $("friend-req-badge").textContent = String(reqCount);
    $("friend-req-badge").classList.toggle("hidden", reqCount === 0);

    const tier = state.catalogs?.bpTiers?.filter((t) => u.bpXp >= t.xp).length || 0;
    $("bp-mini-tier").textContent = `Tier ${tier}/25${u.bpPremium ? " ★" : ""}`;
    $("luck-boost-pill").classList.toggle("hidden", !(state.serverLuckBoostUntil > Date.now()));
  }

  function renderChannels() {
    const list = $("channel-list");
    list.innerHTML = "";
    const isOwner = state.user?.rank === "owner";
    $("btn-add-channel").classList.toggle("hidden", !isOwner);
    $("btn-lock-channel").classList.toggle("hidden", !isOwner);
    $("btn-del-channel").classList.toggle("hidden", !isOwner || state.channel === "general");

    const active = state.channels.find((c) => c.id === state.channel);
    $("active-channel-name").textContent = `#${state.channel}`;
    $("active-channel-lock").classList.toggle("hidden", !active?.locked);
    $("chat-input").placeholder = `Message #${state.channel}... (type /help for commands)`;

    for (const ch of state.channels) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `ch-btn ${ch.id === state.channel ? "active" : ""}`;
      btn.textContent = `# ${ch.name}${ch.locked ? " 🔒" : ""}`;
      btn.addEventListener("click", () => sendWs({ type: "switch_channel", channel: ch.id }));
      list.appendChild(btn);
    }
  }

  function showUserCard(u, anchorEl) {
    document.getElementById("chat-user-card")?.remove();
    if (!u || !u.username) return;
    const card = document.createElement("div");
    card.id = "chat-user-card";
    card.className = "chat-user-card";
    const accent = u.osVibeColor || u.avatarColor || "#00e5ff";
    card.style.borderColor = accent;
    card.style.boxShadow = `0 18px 42px rgba(0,0,0,0.65), 0 0 0 1px ${accent}55`;

    const head = document.createElement("div");
    head.className = "chat-user-card-head";
    head.appendChild(createAvatarEl(u, false));
    const info = document.createElement("div");
    const nameEl = document.createElement("div");
    nameEl.style.fontWeight = "800";
    nameEl.style.fontSize = "14px";
    nameEl.style.color = accent;
    nameEl.textContent = u.username;
    const subEl = document.createElement("div");
    subEl.style.fontSize = "11px";
    subEl.style.opacity = "0.75";
    subEl.textContent = `${(u.rank || "user").toUpperCase()} · Lv ${u.level || 1}`;
    info.append(nameEl, subEl);
    head.appendChild(info);
    card.appendChild(head);

    const meta = document.createElement("div");
    meta.className = "chat-user-card-meta";
    if (u.osStatus) {
      const s = document.createElement("span");
      s.className = "cuc-chip";
      s.textContent = u.osStatus;
      meta.appendChild(s);
    }
    const streak = u.osStreak || u.dailyStreak || 0;
    if (streak > 0) {
      const st = document.createElement("span");
      st.className = "cuc-chip";
      st.textContent = `🔥 ${streak}d streak`;
      meta.appendChild(st);
    }
    if (u.nowPlaying) {
      const np = document.createElement("span");
      np.className = "user-np-pill";
      np.textContent = `♪ ${u.nowPlaying}`;
      meta.appendChild(np);
    }
    if (meta.childNodes.length) card.appendChild(meta);

    if (state.user && u.username !== state.user.username) {
      const dmBtn = document.createElement("button");
      dmBtn.type = "button";
      dmBtn.className = "circle-pill-btn primary-btn";
      dmBtn.style.justifyContent = "center";
      dmBtn.textContent = `Message ${u.username}`;
      dmBtn.addEventListener("click", () => {
        card.remove();
        state.activeDmUser = u.username;
        state.activeGroupId = null;
        openModal("modal-dms");
      });
      card.appendChild(dmBtn);
    }

    document.body.appendChild(card);
    const r = anchorEl?.getBoundingClientRect?.() || { left: 120, top: 120, bottom: 120 };
    card.style.left = `${Math.min(window.innerWidth - 256, Math.max(10, r.left))}px`;
    card.style.top = `${Math.min(window.innerHeight - 190, Math.max(10, r.bottom + 6))}px`;
    const dismiss = (ev) => {
      if (!card.contains(ev.target) && ev.target !== anchorEl) {
        card.remove();
        document.removeEventListener("mousedown", dismiss);
      }
    };
    setTimeout(() => document.addEventListener("mousedown", dismiss), 0);
  }

  function renderPresence() {
    const p = state.presence;
    $("presence-counts").textContent = `${p.onlineCount} on / ${p.offlineCount} off`;
    const list = $("user-list");
    list.innerHTML = "";

    const renderGroup = (arr, isOnline) => {
      for (const u of arr) {
        const row = document.createElement("div");
        row.className = `user-row ${isOnline ? "" : "offline"}`;
        const av = createAvatarEl(u, true);
        if (u.osVibeColor) av.style.borderColor = u.osVibeColor;
        const wrap = document.createElement("div");
        wrap.style.minWidth = "0";
        const name = document.createElement("span");
        name.textContent = `${u.rank === "owner" ? "👑 " : u.rank === "admin" ? "🔧 " : ""}${u.username}`;
        if (u.osStreak > 0) name.textContent += ` 🔥${u.osStreak}`;
        wrap.appendChild(name);
        if (u.nowPlaying || u.osStatus) {
          const sub = document.createElement("span");
          sub.className = "user-sub-meta";
          sub.textContent = u.nowPlaying ? `♪ ${u.nowPlaying}` : u.osStatus;
          wrap.appendChild(sub);
        }
        row.append(av, wrap);
        row.addEventListener("click", () => showUserCard(u, row));
        list.appendChild(row);
      }
    };
    renderGroup(p.online || [], true);
    renderGroup(p.offline || [], false);
  }

  function createAvatarEl(u, small = false) {
    const div = document.createElement("div");
    div.className = `avatar-circle ${small ? "sm" : ""}`;
    div.style.background = u.avatarColor || "#60a5fa";
    if (u.pfp) {
      const img = document.createElement("img");
      img.src = u.pfp;
      img.alt = u.username;
      div.appendChild(img);
    } else {
      div.textContent = (u.username || "?")[0].toUpperCase();
    }
    return div;
  }

  function appendSystemNotice(text) {
    const box = $("chat-messages");
    const div = document.createElement("div");
    div.style.cssText = "align-self:center;font-size:12px;color:#fde047;background:rgba(0,0,0,0.45);padding:6px 14px;border-radius:999px;white-space:pre-wrap;text-align:center";
    div.textContent = text;
    box.appendChild(div);
    box.scrollTop = box.scrollHeight;
  }

  function renderMessages() {
    const box = $("chat-messages");
    box.innerHTML = "";
    for (const m of state.messages) appendMessageEl(m);
  }

  function appendMessageEl(m) {
    const box = $("chat-messages");
    const row = document.createElement("div");
    const myName = state.user?.username?.toLowerCase();
    const isPing = m.pingEveryone || (myName && (m.text || "").toLowerCase().includes(`@${myName}`));
    row.className = `msg-row ${isPing ? "pinged" : ""}`;

    const av = createAvatarEl(m.author || {});
    const body = document.createElement("div");
    body.className = "msg-body";

    const head = document.createElement("div");
    head.className = "msg-head";

    // Rank icon
    if (m.author.rank === "owner") {
      const crown = document.createElement("i");
      crown.className = "fa-solid fa-crown crown-glow";
      crown.title = "Owner";
      head.appendChild(crown);
    } else if (m.author.rank === "admin") {
      const wrench = document.createElement("i");
      wrench.className = "fa-solid fa-wrench";
      wrench.style.color = "#38bdf8";
      wrench.title = "Admin";
      head.appendChild(wrench);
    } else if (["mod", "manager", "co-owner"].includes(m.author.rank)) {
      const rBadge = document.createElement("span");
      rBadge.className = "tag-badge";
      rBadge.style.background = m.author.rank === "co-owner" ? "#f43f5e" : "#a78bfa";
      rBadge.textContent = m.author.rank.toUpperCase();
      head.appendChild(rBadge);
    }

    const nameSpan = document.createElement("span");
    nameSpan.className = "msg-author " + (m.author.nameEffect && m.author.nameEffect !== "none" ? "fx-" + m.author.nameEffect : "");
    if (m.author.nameColor && (!m.author.nameEffect || m.author.nameEffect === "none")) {
      nameSpan.style.color = m.author.nameColor;
    }
    nameSpan.textContent = m.author.username;
    nameSpan.style.cursor = "pointer";
    nameSpan.addEventListener("click", () => showUserCard(m.author, nameSpan));
    av.style.cursor = "pointer";
    av.addEventListener("click", () => showUserCard(m.author, av));
    if (m.author.osVibeColor) av.style.borderColor = m.author.osVibeColor;
    head.appendChild(nameSpan);

    if (m.author.nowPlaying) {
      const np = document.createElement("span");
      np.className = "user-np-pill";
      np.textContent = `♪ ${m.author.nowPlaying}`;
      head.appendChild(np);
    }

    // Equipped title
    if (m.author.equippedTitle) {
      const tb = document.createElement("span");
      tb.className = "title-badge";
      tb.textContent = m.author.equippedTitle;
      head.appendChild(tb);
    }

    // Equipped shop tags (max 2)
    for (const tid of m.author.equippedTags || []) {
      const tObj = state.catalogs?.tagShop?.find((t) => t.id === tid);
      if (tObj) {
        const b = document.createElement("span");
        b.className = "tag-badge";
        b.style.background = tObj.color;
        b.textContent = tObj.name;
        head.appendChild(b);
      }
    }
    for (const ct of m.author.customTags || []) {
      const b = document.createElement("span");
      b.className = "tag-badge";
      b.style.background = ct.color || "#38bdf8";
      b.textContent = ct.name;
      head.appendChild(b);
    }

    const time = document.createElement("span");
    time.className = "msg-time";
    time.textContent = new Date(m.ts).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    head.appendChild(time);
    body.appendChild(head);

    if (m.replyTo) {
      const rq = document.createElement("div");
      rq.className = "msg-reply-quote";
      rq.textContent = `Replying to ${m.replyTo.username}: ${m.replyTo.text}`;
      body.appendChild(rq);
    }

    if (m.text) {
      const txt = document.createElement("div");
      txt.className = "msg-text";
      txt.textContent = m.text;
      body.appendChild(txt);
    }

    if (m.image) {
      const img = document.createElement("img");
      img.className = "msg-img";
      img.src = m.image;
      body.appendChild(img);
    }

    if (typeof m.audio === "string" && m.audio.startsWith("data:audio/")) {
      const au = document.createElement("audio");
      au.className = "msg-audio";
      au.controls = true;
      au.src = m.audio;
      body.appendChild(au);
    }

    if (m.poll && Array.isArray(m.poll.options)) {
      const pCard = document.createElement("div");
      pCard.className = "poll-card";
      const totalVotes = m.poll.options.reduce((sum, o) => sum + (o.votes?.length || 0), 0);
      m.poll.options.forEach((opt, idx) => {
        const count = opt.votes?.length || 0;
        const pct = totalVotes ? Math.round((count / totalVotes) * 100) : 0;
        const voted = (opt.votes || []).includes(myName);
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `poll-opt-btn ${voted ? "voted" : ""}`;
        btn.innerHTML = `<span class="poll-bar" style="width:${pct}%"></span><span class="poll-opt-label"></span><span class="poll-opt-meta">${count} (${pct}%)</span>`;
        btn.querySelector(".poll-opt-label").textContent = opt.text;
        btn.addEventListener("click", () => sendWs({ type: "poll_vote", messageId: m.id, optionIndex: idx }));
        pCard.appendChild(btn);
      });
      body.appendChild(pCard);
    }

    // Reactions
    const reactWrap = document.createElement("div");
    reactWrap.className = "msg-reactions";
    for (const [emoji, users] of Object.entries(m.reactions || {})) {
      const pill = document.createElement("button");
      pill.type = "button";
      pill.className = `react-pill ${users.includes(myName) ? "mine" : ""}`;
      pill.textContent = `${emoji} ${users.length}`;
      pill.addEventListener("click", () => sendWs({ type: "react_message", id: m.id, emoji }));
      reactWrap.appendChild(pill);
    }
    body.appendChild(reactWrap);

    // Hover actions
    const acts = document.createElement("div");
    acts.className = "msg-actions";
    for (const em of ["👍", "😂", "🔥", "❤️"]) {
      const eb = document.createElement("button");
      eb.type = "button";
      eb.className = "mini-icon-btn";
      eb.textContent = em;
      eb.addEventListener("click", () => sendWs({ type: "react_message", id: m.id, emoji: em }));
      acts.appendChild(eb);
    }
    const repBtn = document.createElement("button");
    repBtn.type = "button";
    repBtn.className = "mini-icon-btn";
    repBtn.innerHTML = '<i class="fa-solid fa-reply"></i>';
    repBtn.addEventListener("click", () => {
      state.replyTo = { id: m.id, username: m.author.username, text: m.text || "[Image]" };
      $("reply-preview-text").textContent = `Replying to ${m.author.username}: ${state.replyTo.text}`;
      $("reply-preview").classList.remove("hidden");
      $("chat-input").focus();
    });
    acts.appendChild(repBtn);

    if (m.author.username?.toLowerCase() === myName || state.user?.rank === "owner") {
      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "mini-icon-btn";
      delBtn.innerHTML = '<i class="fa-solid fa-trash"></i>';
      delBtn.addEventListener("click", () => sendWs({ type: "delete_message", id: m.id }));
      acts.appendChild(delBtn);
    }

    row.append(av, body, acts);
    box.appendChild(row);
    box.scrollTop = box.scrollHeight;
  }

  // --- MODALS ---
  let currentModal = null;
  let shopTab = "effects";
  let petsTab = "eggs";
  let casinoTab = "blackjack";
  let arcadeTab = "dino";

  function openModal(id) {
    currentModal = id;
    $("modal-backdrop").classList.remove("hidden");
    document.querySelectorAll(".modal-card").forEach((c) => c.classList.add("hidden"));
    $(id).classList.remove("hidden");
    if (id === "modal-dms") {
      state.unreadDms = 0;
      updateDmBadge();
    }
    refreshOpenModal();
  }

  function closeModals() {
    currentModal = null;
    $("modal-backdrop").classList.add("hidden");
    window.ChatGames?.cleanup?.();
  }

  function refreshOpenModal() {
    if (!currentModal || !state.user) return;
    if (currentModal === "modal-shop") renderShop();
    if (currentModal === "modal-rng") renderRng();
    if (currentModal === "modal-pets") renderPets();
    if (currentModal === "modal-casino") window.ChatGames.renderCasino(casinoTab, $("casino-content"));
    if (currentModal === "modal-arcade") window.ChatGames.renderArcade(arcadeTab, $("arcade-content"));
    if (currentModal === "modal-bp") renderBattlePass();
    if (currentModal === "modal-quests") renderQuests();
    if (currentModal === "modal-leaderboard") sendWs({ type: "get_leaderboards" });
    if (currentModal === "modal-stats") renderStats();
    if (currentModal === "modal-bg") renderBgSettings();
    if (currentModal === "modal-dms") renderDms();
    if (currentModal === "modal-friends") renderFriends();
    if (currentModal === "modal-vc") window.ChatRTC.renderVcModal($("vc-content"));
  }

  function renderShop() {
    const el = $("shop-content");
    el.innerHTML = "";
    const u = state.user;
    if (shopTab === "effects") {
      for (const fx of state.catalogs.nameEffects) {
        const owned = u.ownedEffects.includes(fx.id);
        const equipped = u.nameEffect === fx.id;
        const card = document.createElement("div");
        card.className = "item-card";
        const fxLabel = owned ? (equipped ? "Equipped" : "Owned") : (fx.cost.toLocaleString() + " " + fx.currency);
        card.innerHTML = `<div class="fx-${fx.id}" style="font-weight:800;font-size:15px">${fx.name}</div><div>${fxLabel}</div>`;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "mini-btn";
        btn.textContent = equipped ? "Equipped" : owned ? "Equip" : "Buy";
        btn.addEventListener("click", () => sendWs({ type: "buy_effect", id: fx.id }));
        card.appendChild(btn);
        el.appendChild(card);
      }
    } else if (shopTab === "tags") {
      for (const tag of state.catalogs.tagShop) {
        const owned = u.ownedTags.includes(tag.id);
        const equipped = u.equippedTags.includes(tag.id);
        const card = document.createElement("div");
        card.className = "item-card";
        card.innerHTML = `<div><span class="tag-badge" style="background:${tag.color}">${tag.name}</span></div><div>${owned ? (equipped ? "Equipped" : "Owned") : `${tag.cost.toLocaleString()} ${tag.currency}`}</div>`;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "mini-btn";
        btn.textContent = equipped ? "Unequip" : owned ? "Equip" : "Buy";
        btn.addEventListener("click", () => sendWs({ type: owned ? "toggle_tag" : "buy_tag", id: tag.id }));
        card.appendChild(btn);
        el.appendChild(card);
      }
    } else if (shopTab === "gems") {
      for (const g of state.catalogs.gemShop) {
        const card = document.createElement("div");
        card.className = "item-card";
        card.innerHTML = `<strong>💎 ${g.name}</strong><small style="color:var(--text-muted)">${g.desc}</small><div>${g.cost} Gems</div>`;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "mini-btn";
        btn.textContent = "Buy";
        btn.addEventListener("click", () => sendWs({ type: "buy_gem_item", id: g.id }));
        card.appendChild(btn);
        el.appendChild(card);
      }
    } else {
      for (const v of state.catalogs.voidShop) {
        const card = document.createElement("div");
        card.className = "item-card";
        card.innerHTML = `<strong>🌀 ${v.name}</strong><small style="color:var(--text-muted)">${v.desc}</small><div>${v.cost.toLocaleString()} Void Coins</div>`;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "mini-btn";
        btn.textContent = "Buy";
        btn.addEventListener("click", () => sendWs({ type: "buy_void_item", id: v.id }));
        card.appendChild(btn);
        el.appendChild(card);
      }
    }
  }

  function renderRng() {
    const unlocked = state.user.autoRollUnlocked;
    $("btn-rng-unlock").classList.toggle("hidden", unlocked);
    $("wrap-auto-roll").classList.toggle("hidden", !unlocked);
    $("wrap-quick-roll").classList.toggle("hidden", !unlocked);

    const list = $("rng-table-list");
    list.innerHTML = "";
    for (const r of state.catalogs.rngTable) {
      const c = document.createElement("div");
      c.className = "item-card";
      c.innerHTML = `<strong style="color:${r.color}">${r.name}</strong><small>${r.rarity}</small><small>${r.coins ? `+${r.coins} Coins` : ""} ${r.gems ? `+${r.gems} Gems` : ""} ${r.voidCoins ? `+${r.voidCoins} Void` : ""}</small>`;
      list.appendChild(c);
    }
  }

  function handleRngResult(msg) {
    if (msg.error) {
      $("rng-result-box").textContent = msg.error;
      $("chk-auto-roll").checked = false;
      clearInterval(state.autoRollTimer);
      return;
    }
    const r = msg.result;
    $("rng-result-box").innerHTML = `<span style="color:${r.color}">Rolled: ${r.name} (${r.rarity}) — +${r.gainedCoins.toLocaleString()} Coins${r.gems ? `, +${r.gems} Gems` : ""}${r.voidCoins ? `, +${r.voidCoins} Void` : ""}!</span>`;
  }

  function renderPets() {
    const el = $("pets-content");
    el.innerHTML = "";
    const u = state.user;

    if (petsTab === "eggs") {
      const autoRow = document.createElement("div");
      autoRow.style.cssText = "display:flex;gap:10px;align-items:center;margin-bottom:10px";
      autoRow.innerHTML = `<label class="toggle-chip"><input type="checkbox" id="chk-pet-auto" ${state.petAutoTimer ? "checked" : ""}/> Auto-Roll Basic Egg</label><span id="pet-hatch-res" style="font-weight:700;color:#fde047"></span>`;
      el.appendChild(autoRow);
      autoRow.querySelector("#chk-pet-auto").addEventListener("change", (e) => {
        clearInterval(state.petAutoTimer);
        if (e.target.checked) {
          state.petAutoTimer = setInterval(() => sendWs({ type: "hatch_egg", eggId: "basic_egg" }), 700);
        } else state.petAutoTimer = null;
      });

      const grid = document.createElement("div");
      grid.className = "grid-cards";
      for (const egg of state.catalogs.eggs) {
        const c = document.createElement("div");
        c.className = "item-card";
        c.innerHTML = `<strong style="color:${egg.color}">🥚 ${egg.name}</strong><small>${egg.cost.toLocaleString()} ${egg.currency}</small>`;
        const b = document.createElement("button");
        b.type = "button";
        b.className = "mini-btn";
        b.textContent = "Hatch";
        b.addEventListener("click", () => sendWs({ type: "hatch_egg", eggId: egg.id }));
        c.appendChild(b);
        grid.appendChild(c);
      }
      el.appendChild(grid);
    } else if (petsTab === "inv") {
      const bar = document.createElement("div");
      bar.style.cssText = "display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px";
      const fuseAll = document.createElement("button");
      fuseAll.type = "button";
      fuseAll.className = "circle-pill-btn primary-btn";
      fuseAll.textContent = "⚡ Fuse All (3 Same -> Upgrade Mutation)";
      fuseAll.addEventListener("click", () => sendWs({ type: "fuse_pets", all: true }));
      bar.appendChild(fuseAll);

      for (const rar of ["Common", "Uncommon", "Rare", "Epic"]) {
        const sb = document.createElement("button");
        sb.type = "button";
        sb.className = "mini-btn";
        sb.textContent = `Sell All ${rar}`;
        sb.addEventListener("click", () => sendWs({ type: "sell_pets_rarity", rarity: rar }));
        bar.appendChild(sb);
      }
      el.appendChild(bar);

      const grid = document.createElement("div");
      grid.className = "grid-cards";
      for (const p of u.pets || []) {
        const eq = u.equippedPetIds.includes(p.id);
        const mut = state.catalogs.mutations.find((m) => m.id === p.mutation) || state.catalogs.mutations[0];
        const c = document.createElement("div");
        c.className = "item-card";
        c.innerHTML = `<strong>🐾 ${p.name}</strong><span class="tag-badge" style="background:${mut.color};align-self:flex-start">${p.mutation}</span><small>${p.rarity} | +${Math.round(p.luck * mut.mult * 100)}% Luck | +${(p.mult * mut.mult).toFixed(2)}x</small>`;
        const row = document.createElement("div");
        row.style.display = "flex";
        row.style.gap = "6px";
        const eqBtn = document.createElement("button");
        eqBtn.type = "button";
        eqBtn.className = "mini-btn";
        eqBtn.textContent = eq ? "Unequip" : "Equip";
        eqBtn.addEventListener("click", () => sendWs({ type: "toggle_pet", petId: p.id }));

        const fuseBtn = document.createElement("button");
        fuseBtn.type = "button";
        fuseBtn.className = "mini-btn";
        fuseBtn.textContent = "Fuse";
        fuseBtn.addEventListener("click", () => sendWs({ type: "fuse_pets", petId: p.id }));

        const sellBtn = document.createElement("button");
        sellBtn.type = "button";
        sellBtn.className = "mini-btn";
        sellBtn.textContent = "List Trade";
        sellBtn.addEventListener("click", () => {
          const price = Number(prompt("Price in Coins?", "1000"));
          if (price > 0) sendWs({ type: "create_trade", petId: p.id, price, currency: "coins" });
        });
        row.append(eqBtn, fuseBtn, sellBtn);
        c.appendChild(row);
        grid.appendChild(c);
      }
      el.appendChild(grid);
    } else {
      const grid = document.createElement("div");
      grid.className = "grid-cards";
      for (const tr of state.trades) {
        const c = document.createElement("div");
        c.className = "item-card";
        c.innerHTML = `<strong>${tr.pet.mutation} ${tr.pet.name}</strong><small>Seller: ${tr.seller}</small><strong>${tr.price.toLocaleString()} ${tr.currency}</strong>`;
        const b = document.createElement("button");
        b.type = "button";
        b.className = "mini-btn";
        b.textContent = tr.seller === u.username ? "Cancel" : "Buy";
        b.addEventListener("click", () => sendWs({ type: "buy_trade", tradeId: tr.id }));
        c.appendChild(b);
        grid.appendChild(c);
      }
      if (!state.trades.length) grid.innerHTML = "<p>No active listings in Trading Plaza.</p>";
      el.appendChild(grid);
    }
  }

  function handlePetResult(msg) {
    const res = document.getElementById("pet-hatch-res");
    if (!res) return;
    if (msg.error) {
      res.textContent = msg.error;
      clearInterval(state.petAutoTimer);
      state.petAutoTimer = null;
      return;
    }
    res.textContent = `Hatched ${msg.pet.mutation} ${msg.pet.name} (${msg.pet.rarity})!`;
  }

  function renderBattlePass() {
    const u = state.user;
    const hdr = $("bp-header-bar");
    hdr.innerHTML = `<div><strong>BP XP: ${u.bpXp.toLocaleString()}</strong> | ${u.bpPremium ? "🌟 Premium Active" : "Free Track"}</div>`;
    if (!u.bpPremium) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "circle-pill-btn primary-btn";
      btn.textContent = `Unlock Premium (${state.catalogs.bpPremiumCost.toLocaleString()} Coins)`;
      btn.addEventListener("click", () => sendWs({ type: "buy_bp_premium" }));
      hdr.appendChild(btn);
    }

    const list = $("bp-tiers-list");
    list.innerHTML = "";
    for (const t of state.catalogs.bpTiers) {
      const unlocked = u.bpXp >= t.xp;
      const freeClaimed = u.bpClaimedFree.includes(t.tier);
      const premClaimed = u.bpClaimedPrem.includes(t.tier);
      const row = document.createElement("div");
      row.className = "bp-tier-row";
      row.innerHTML = `<div><strong>Tier ${t.tier}</strong><br><small>${t.xp} XP</small></div>`;

      const fBtn = document.createElement("button");
      fBtn.type = "button";
      fBtn.className = "mini-btn";
      fBtn.disabled = !unlocked || freeClaimed;
      fBtn.textContent = freeClaimed ? `✓ ${t.free.label}` : `Free: ${t.free.label}`;
      fBtn.addEventListener("click", () => sendWs({ type: "claim_bp_tier", tier: t.tier, track: "free" }));

      const pBtn = document.createElement("button");
      pBtn.type = "button";
      pBtn.className = "mini-btn";
      pBtn.disabled = !unlocked || !u.bpPremium || premClaimed;
      pBtn.textContent = premClaimed ? `✓ ${t.premium.label}` : `★ Prem: ${t.premium.label}`;
      pBtn.addEventListener("click", () => sendWs({ type: "claim_bp_tier", tier: t.tier, track: "premium" }));

      row.append(fBtn, pBtn);
      list.appendChild(row);
    }
  }

  function renderQuests() {
    const el = $("quests-content");
    const u = state.user;
    el.innerHTML = `<div class="item-card" style="margin-bottom:12px">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px">
        <div><strong>🔥 Daily Streak: Day ${u.dailyStreak}/7</strong><br><small>Day 5 gives 10,000,000 Coins + ADDICTED tag!</small></div>
        <button type="button" id="btn-claim-daily" class="circle-pill-btn primary-btn">Claim Daily Reward</button>
      </div>
    </div><div class="grid-cards" id="quest-grid"></div>`;
    el.querySelector("#btn-claim-daily").addEventListener("click", () => sendWs({ type: "claim_daily" }));

    const grid = el.querySelector("#quest-grid");
    for (const tpl of state.catalogs.questTemplates) {
      const qs = u.quests.find((q) => q.id === tpl.id) || { progress: 0, claimed: false };
      const c = document.createElement("div");
      c.className = "item-card";
      c.innerHTML = `<strong>${tpl.title}</strong><small>${tpl.desc}</small><div>${qs.progress}/${tpl.target}</div><small>+${tpl.coins.toLocaleString()} Coins, +${tpl.gems} Gems, +${tpl.bpXp} BP XP</small>`;
      const b = document.createElement("button");
      b.type = "button";
      b.className = "mini-btn";
      b.disabled = qs.claimed || qs.progress < tpl.target;
      b.textContent = qs.claimed ? "Claimed" : qs.progress >= tpl.target ? "Claim" : "In Progress";
      b.addEventListener("click", () => sendWs({ type: "claim_quest", questId: tpl.id }));
      c.appendChild(b);
      grid.appendChild(c);
    }
  }

  function renderLeaderboardsData(data) {
    const el = $("leaderboard-content");
    el.innerHTML = `<div class="grid-cards">
      ${[
        ["🪙 Top Coins", data.coins],
        ["💎 Top Gems", data.gems],
        ["🌀 Top Void Coins", data.voidCoins],
        ["⭐ Top Levels", data.level],
        ["💬 Most Messages", data.messages],
        ["🦖 Dino High Scores", data.dinoBest],
      ]
        .map(
          ([title, rows]) => `<div class="item-card"><strong>${title}</strong>${(rows || [])
            .map((r, i) => `<div style="display:flex;justify-content:space-between;font-size:13px"><span>#${i + 1} ${r.username}</span><strong>${Number(r.value).toLocaleString()}</strong></div>`)
            .join("")}</div>`,
        )
        .join("")}
    </div>`;
  }

  function renderStats() {
    const u = state.user;
    const el = $("stats-content");
    const mins = Math.round((u.stats?.timeOnlineMs || 0) / 60000);
    el.innerHTML = `<div class="grid-cards">
      <div class="item-card"><strong>Level ${u.level}</strong><small>XP: ${u.xp}/${u.level * 150}</small></div>
      <div class="item-card"><strong>Messages Sent</strong><span>${u.stats?.messages || 0}</span></div>
      <div class="item-card"><strong>Games Played</strong><span>${u.stats?.gamesPlayed || 0}</span></div>
      <div class="item-card"><strong>Eggs Hatched</strong><span>${u.stats?.eggsHatched || 0}</span></div>
      <div class="item-card"><strong>Lucky Rolls</strong><span>${u.stats?.rngRolls || 0}</span></div>
      <div class="item-card"><strong>Time Online</strong><span>${mins} min</span></div>
    </div>
    <h4 style="margin:14px 0 8px">Unlocked Titles</h4>
    <div style="display:flex;gap:8px;flex-wrap:wrap" id="titles-wrap"></div>`;
    const tw = el.querySelector("#titles-wrap");
    for (const t of ["", ...(u.titles || [])]) {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "mini-btn";
      b.textContent = t || "No Title";
      b.addEventListener("click", () => sendWs({ type: "update_profile", equippedTitle: t }));
      tw.appendChild(b);
    }
  }

  function renderBgSettings() {
    const el = $("bg-content");
    el.innerHTML = `
      <div class="item-card" style="margin-bottom:10px">
        <strong>Your Profile Picture (PFP)</strong>
        <label class="pfp-upload-btn"><i class="fa-solid fa-upload"></i> Upload New PFP<input id="set-pfp-file" type="file" accept="image/*" hidden /></label>
      </div>
      <div class="item-card">
        <strong>Your Personal Chat Background (Only Affects You)</strong>
        <div style="display:flex;gap:8px;flex-wrap:wrap" id="bg-presets"></div>
        <label class="pfp-upload-btn"><i class="fa-solid fa-image"></i> Upload Custom Background Image<input id="set-bg-file" type="file" accept="image/*" hidden /></label>
      </div>`;
    el.querySelector("#set-pfp-file").addEventListener("change", (e) => {
      const f = e.target.files[0];
      if (!f) return;
      const r = new FileReader();
      r.onload = () => sendWs({ type: "update_profile", pfp: String(r.result || "") });
      r.readAsDataURL(f);
    });
    const bp = el.querySelector("#bg-presets");
    for (const p of BG_PRESETS) {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "mini-btn";
      b.textContent = p.name;
      b.addEventListener("click", () => {
        localStorage.setItem("interstellar-chat-bg", p.val);
        applyPersonalBg();
      });
      bp.appendChild(b);
    }
    el.querySelector("#set-bg-file").addEventListener("change", (e) => {
      const f = e.target.files[0];
      if (!f) return;
      const r = new FileReader();
      r.onload = () => {
        localStorage.setItem("interstellar-chat-bg", String(r.result || ""));
        applyPersonalBg();
      };
      r.readAsDataURL(f);
    });
  }

  function renderDms() {
    const el = $("dms-content");
    const allUsers = [...(state.presence.online || []), ...(state.presence.offline || [])]
      .filter((u) => u.username.toLowerCase() !== state.user.username.toLowerCase());
    const pinned = new Set(state.user.pinnedDms || []);
    allUsers.sort((a, b) => (pinned.has(b.username.toLowerCase()) ? 1 : 0) - (pinned.has(a.username.toLowerCase()) ? 1 : 0));

    el.innerHTML = `
      <div class="dm-sidebar">
        <input id="dm-search" type="text" placeholder="Search username..." style="padding:7px 10px;border-radius:999px;border:1px solid var(--border);background:var(--surface-input);color:var(--text)" />
        <button type="button" id="btn-new-group" class="mini-btn">+ New Group Chat</button>
        <div id="dm-user-list" style="display:flex;flex-direction:column;gap:4px"></div>
      </div>
      <div class="dm-thread">
        <div id="dm-thread-head" style="display:flex;justify-content:space-between;align-items:center;padding-bottom:8px;border-bottom:1px solid var(--border)"></div>
        <div id="dm-messages" class="dm-messages"></div>
        <form id="dm-form" style="display:flex;gap:8px;padding-top:8px">
          <input id="dm-input" type="text" placeholder="Type a DM..." style="flex:1;padding:8px 14px;border-radius:999px;border:1px solid var(--border);background:var(--surface-input);color:var(--text)" />
          <button type="submit" class="circle-pill-btn primary-btn">Send</button>
        </form>
      </div>`;

    const drawList = (q = "") => {
      const list = el.querySelector("#dm-user-list");
      list.innerHTML = "";
      for (const g of state.groups) {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "ch-btn";
        b.textContent = `👥 ${g.name}`;
        b.addEventListener("click", () => { state.activeGroupId = g.id; state.activeDmUser = null; renderDmThread(); });
        list.appendChild(b);
      }
      for (const u of allUsers) {
        if (q && !u.username.toLowerCase().includes(q.toLowerCase())) continue;
        const row = document.createElement("div");
        row.style.cssText = "display:flex;align-items:center;justify-content:space-between;gap:4px";
        const b = document.createElement("button");
        b.type = "button";
        b.className = "ch-btn";
        b.textContent = `${pinned.has(u.username.toLowerCase()) ? "📌 " : ""}${u.username}`;
        b.addEventListener("click", () => {
          state.activeDmUser = u.username;
          state.activeGroupId = null;
          sendWs({ type: "get_dm_history", withUser: u.username });
          renderDmThread();
        });
        const pin = document.createElement("button");
        pin.type = "button";
        pin.className = "mini-icon-btn";
        pin.textContent = "📌";
        pin.addEventListener("click", () => sendWs({ type: "pin_dm", username: u.username }));
        row.append(b, pin);
        list.appendChild(row);
      }
    };
    drawList();
    el.querySelector("#dm-search").addEventListener("input", (e) => drawList(e.target.value));
    el.querySelector("#btn-new-group").addEventListener("click", () => {
      const name = prompt("Group chat name?");
      const membersRaw = prompt("Usernames to add (comma separated):");
      if (name && membersRaw) {
        sendWs({ type: "create_group", name, members: membersRaw.split(",").map((s) => s.trim()).filter(Boolean) });
      }
    });
    el.querySelector("#dm-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const text = el.querySelector("#dm-input").value.trim();
      if (!text) return;
      if (state.activeGroupId) sendWs({ type: "send_group_dm", groupId: state.activeGroupId, text });
      else if (state.activeDmUser) sendWs({ type: "send_dm", to: state.activeDmUser, text });
      el.querySelector("#dm-input").value = "";
    });
    if (state.activeDmUser) sendWs({ type: "get_dm_history", withUser: state.activeDmUser });
    renderDmThread();
  }

  function renderDmThread() {
    const head = document.getElementById("dm-thread-head");
    const box = document.getElementById("dm-messages");
    if (!head || !box) return;
    head.innerHTML = "";
    box.innerHTML = "";

    if (state.activeGroupId) {
      const g = state.groups.find((x) => x.id === state.activeGroupId);
      if (!g) return;
      head.innerHTML = `<strong>👥 ${g.name}</strong><small>${g.members.join(", ")}</small>`;
      for (const m of g.messages) {
        const d = document.createElement("div");
        d.textContent = `${m.from}: ${m.text}`;
        box.appendChild(d);
      }
    } else if (state.activeDmUser) {
      const title = document.createElement("strong");
      title.textContent = `@${state.activeDmUser}`;
      const callBtn = document.createElement("button");
      callBtn.type = "button";
      callBtn.className = "circle-pill-btn primary-btn";
      callBtn.innerHTML = '<i class="fa-solid fa-phone"></i> Call';
      callBtn.addEventListener("click", () => window.ChatRTC.startPrivateCall(state.activeDmUser));
      head.append(title, callBtn);

      const msgs = state.dmMessages[state.activeDmUser.toLowerCase()] || [];
      for (const m of msgs) {
        const d = document.createElement("div");
        d.textContent = `${m.from}: ${m.text}`;
        box.appendChild(d);
      }
    } else {
      head.textContent = "Select a person or group to chat";
    }
    box.scrollTop = box.scrollHeight;
  }

  function renderFriends() {
    const el = $("friends-content");
    const u = state.user;
    el.innerHTML = `
      <div style="display:flex;gap:8px;margin-bottom:12px">
        <input id="friend-add-input" type="text" placeholder="Enter username to add..." style="flex:1;padding:8px 14px;border-radius:999px;border:1px solid var(--border);background:var(--surface-input);color:var(--text)" />
        <button type="button" id="btn-friend-req" class="circle-pill-btn primary-btn">Send Request</button>
      </div>
      <h4>Friend Requests</h4>
      <div id="fr-reqs" class="grid-cards" style="margin-bottom:12px"></div>
      <h4>Your Friends</h4>
      <div id="fr-list" class="grid-cards"></div>`;
    el.querySelector("#btn-friend-req").addEventListener("click", () => {
      const name = el.querySelector("#friend-add-input").value.trim();
      if (name) sendWs({ type: "friend_action", action: "request", username: name });
    });
    const reqBox = el.querySelector("#fr-reqs");
    for (const r of u.friendRequests || []) {
      const c = document.createElement("div");
      c.className = "item-card";
      c.innerHTML = `<strong>${r}</strong>`;
      const acc = document.createElement("button");
      acc.type = "button";
      acc.className = "mini-btn";
      acc.textContent = "Accept";
      acc.addEventListener("click", () => sendWs({ type: "friend_action", action: "accept", username: r }));
      c.appendChild(acc);
      reqBox.appendChild(c);
    }
    const fl = el.querySelector("#fr-list");
    for (const f of u.friends || []) {
      const c = document.createElement("div");
      c.className = "item-card";
      c.innerHTML = `<strong>${f}</strong>`;
      fl.appendChild(c);
    }
  }

  // --- EVENTS ---
  function bindEvents() {
    $("currency-toggle").addEventListener("click", () => $("currency-drawer").classList.toggle("hidden"));
    $("btn-convert-void").addEventListener("click", () => sendWs({ type: "convert_void", direction: "gems_to_void", amount: 1 }));
    $("btn-open-dms").addEventListener("click", () => openModal("modal-dms"));
    $("btn-open-friends").addEventListener("click", () => openModal("modal-friends"));
    $("btn-open-vc").addEventListener("click", () => openModal("modal-vc"));
    $("btn-open-bp").addEventListener("click", () => openModal("modal-bp"));

    document.querySelectorAll("[data-modal]").forEach((b) => b.addEventListener("click", () => openModal(b.dataset.modal)));
    document.querySelectorAll(".close-modal").forEach((b) => b.addEventListener("click", closeModals));

    document.querySelectorAll("[data-shop]").forEach((b) => b.addEventListener("click", (e) => {
      shopTab = b.dataset.shop;
      b.parentElement.querySelectorAll(".m-tab").forEach((x) => x.classList.remove("active"));
      e.currentTarget.classList.add("active");
      renderShop();
    }));
    document.querySelectorAll("[data-pets]").forEach((b) => b.addEventListener("click", (e) => {
      petsTab = b.dataset.pets;
      b.parentElement.querySelectorAll(".m-tab").forEach((x) => x.classList.remove("active"));
      e.currentTarget.classList.add("active");
      renderPets();
    }));
    document.querySelectorAll("[data-casino]").forEach((b) => b.addEventListener("click", (e) => {
      casinoTab = b.dataset.casino;
      b.parentElement.querySelectorAll(".m-tab").forEach((x) => x.classList.remove("active"));
      e.currentTarget.classList.add("active");
      window.ChatGames.renderCasino(casinoTab, $("casino-content"));
    }));
    document.querySelectorAll("[data-arcade]").forEach((b) => b.addEventListener("click", (e) => {
      arcadeTab = b.dataset.arcade;
      b.parentElement.querySelectorAll(".m-tab").forEach((x) => x.classList.remove("active"));
      e.currentTarget.classList.add("active");
      window.ChatGames.renderArcade(arcadeTab, $("arcade-content"));
    }));

    $("btn-rng-roll").addEventListener("click", () => sendWs({ type: "rng_roll" }));
    $("btn-rng-unlock").addEventListener("click", () => sendWs({ type: "unlock_auto_roll" }));
    const restartAutoRoll = () => {
      clearInterval(state.autoRollTimer);
      if ($("chk-auto-roll").checked) {
        const delay = $("chk-quick-roll").checked ? 160 : 650;
        state.autoRollTimer = setInterval(() => sendWs({ type: "rng_roll" }), delay);
      }
    };
    $("chk-auto-roll").addEventListener("change", restartAutoRoll);
    $("chk-quick-roll").addEventListener("change", restartAutoRoll);

    $("btn-add-channel").addEventListener("click", () => {
      const name = prompt("New channel name:");
      if (name) sendWs({ type: "channel_manage", action: "create", name });
    });
    $("btn-lock-channel").addEventListener("click", () => sendWs({ type: "channel_manage", action: "toggle_lock", channel: state.channel }));
    $("btn-del-channel").addEventListener("click", () => sendWs({ type: "channel_manage", action: "delete", channel: state.channel }));

    $("btn-logout").addEventListener("click", () => {
      if (state.user?.terminated) return;
      localStorage.removeItem("chat-saved-auth");
      location.reload();
    });

    $("reply-cancel").addEventListener("click", () => {
      state.replyTo = null;
      $("reply-preview").classList.add("hidden");
    });
    $("img-cancel").addEventListener("click", () => {
      state.pendingImage = "";
      $("image-preview-bar").classList.add("hidden");
    });

    $("chat-image-input").addEventListener("change", (e) => {
      const f = e.target.files[0];
      if (!f) return;
      const r = new FileReader();
      r.onload = () => {
        state.pendingImage = String(r.result || "");
        $("chat-img-preview").src = state.pendingImage;
        $("image-preview-bar").classList.remove("hidden");
      };
      r.readAsDataURL(f);
    });

    let typingTimeout = null;
    let isTyping = false;
    $("chat-input").addEventListener("input", () => {
      if (!isTyping) {
        isTyping = true;
        sendWs({ type: "typing", active: true });
      }
      clearTimeout(typingTimeout);
      typingTimeout = setTimeout(() => {
        isTyping = false;
        sendWs({ type: "typing", active: false });
      }, 1500);
    });

    // Voice clip recording (MediaRecorder)
    let mediaRec = null, recChunks = [], recStopTimer = null;
    const micBtn = $("chat-mic-btn");
    const audioBar = $("audio-preview-bar");
    const audioPreview = $("chat-audio-preview");
    $("audio-cancel")?.addEventListener("click", () => {
      state.pendingAudio = "";
      audioPreview.src = "";
      audioBar?.classList.add("hidden");
    });
    micBtn?.addEventListener("click", async () => {
      if (mediaRec && mediaRec.state === "recording") {
        mediaRec.stop();
        return;
      }
      if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === "undefined") {
        appendSystemNotice("Voice recording is not supported in this browser.");
        return;
      }
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        recChunks = [];
        mediaRec = new MediaRecorder(stream);
        mediaRec.ondataavailable = (ev) => { if (ev.data.size) recChunks.push(ev.data); };
        mediaRec.onstop = () => {
          clearTimeout(recStopTimer);
          micBtn.classList.remove("recording");
          stream.getTracks().forEach((tr) => tr.stop());
          const blob = new Blob(recChunks, { type: mediaRec.mimeType || "audio/webm" });
          const reader = new FileReader();
          reader.onload = () => {
            state.pendingAudio = String(reader.result || "").slice(0, 900000);
            if (state.pendingAudio.startsWith("data:audio/")) {
              audioPreview.src = state.pendingAudio;
              audioBar?.classList.remove("hidden");
            }
          };
          reader.readAsDataURL(blob);
        };
        mediaRec.start();
        micBtn.classList.add("recording");
        recStopTimer = setTimeout(() => { if (mediaRec?.state === "recording") mediaRec.stop(); }, 15000);
      } catch {
        appendSystemNotice("Microphone permission denied.");
      }
    });

    // Bridge with Hydrogen OS parent frame (meta, Now Playing, Watch-Party)
    window.addEventListener("message", (ev) => {
      const d = ev.data;
      if (!d || typeof d !== "object") return;
      if (d.type === "hydrogen-now-playing") {
        sendWs({ type: "now_playing", label: String(d.label || "").slice(0, 80) });
      } else if (d.type === "hydrogen-meta-reply" && d.meta) {
        sendWs({ type: "update_profile", meta: d.meta });
      } else if (d.type === "hydrogen-watch-party-send") {
        sendWs({ type: "watch_party", action: d.action || "countdown", title: String(d.title || "Movie Night"), startAt: d.startAt });
      }
    });

    $("chat-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const text = $("chat-input").value.trim();
      if (!text && !state.pendingImage && !state.pendingAudio) return;
      sendWs({
        type: "chat_message",
        text,
        image: state.pendingImage,
        audio: state.pendingAudio,
        replyTo: state.replyTo,
      });
      $("chat-input").value = "";
      state.replyTo = null;
      state.pendingImage = "";
      state.pendingAudio = "";
      $("reply-preview").classList.add("hidden");
      $("image-preview-bar").classList.add("hidden");
      audioBar?.classList.add("hidden");
      if (audioPreview) audioPreview.src = "";
      if (isTyping) {
        isTyping = false;
        clearTimeout(typingTimeout);
        sendWs({ type: "typing", active: false });
      }
      $("slash-menu")?.classList.add("hidden");
    });

    // Slash Command Autocomplete
    const SLASH_CMDS = [
      { cmd: "/ai", usage: "/ai <question>", desc: "Ask Hydrogen AI right in chat" },
      { cmd: "/poll", usage: "/poll Question | Opt 1 | Opt 2", desc: "Create a live clickable poll" },
      { cmd: "/pay", usage: "/pay @user <amount>", desc: "Send Hydrogen Coins to someone" },
      { cmd: "/slots", usage: "/slots [bet]", desc: "Spin the 3-reel neon slot machine" },
      { cmd: "/rps", usage: "/rps <rock|paper|scissors>", desc: "Play Rock Paper Scissors for coins" },
      { cmd: "/roll", usage: "/roll [max]", desc: "Roll a random number" },
      { cmd: "/flip", usage: "/flip", desc: "Flip a coin (Heads/Tails)" },
      { cmd: "/8ball", usage: "/8ball <question>", desc: "Ask the Magic 8-Ball" },
      { cmd: "/choose", usage: "/choose a | b | c", desc: "Pick randomly between options" },
      { cmd: "/me", usage: "/me <action>", desc: "Send an italicized action" },
      { cmd: "/shrug", usage: "/shrug [text]", desc: "Append ¯\\_(ツ)_/¯" },
      { cmd: "/tableflip", usage: "/tableflip", desc: "Flip a table (╯°□°)╯︵ ┻━┻" },
      { cmd: "/roast", usage: "/roast [@user]", desc: "Lighthearted roast" },
      { cmd: "/fact", usage: "/fact", desc: "Random fun fact" },
      { cmd: "/help", usage: "/help", desc: "Show all commands" },
    ];

    const slashMenu = $("slash-menu");
    const chatInput = $("chat-input");
    if (slashMenu && chatInput) {
      chatInput.addEventListener("input", () => {
        const val = chatInput.value;
        if (!val.startsWith("/") || val.includes(" ")) {
          slashMenu.classList.add("hidden");
          return;
        }
        const q = val.toLowerCase();
        const matches = SLASH_CMDS.filter((c) => c.cmd.startsWith(q)).slice(0, 8);
        if (!matches.length) {
          slashMenu.classList.add("hidden");
          return;
        }
        slashMenu.innerHTML = "";
        for (const item of matches) {
          const b = document.createElement("button");
          b.type = "button";
          b.className = "slash-item";
          b.innerHTML = `<strong>${item.usage}</strong><span>${item.desc}</span>`;
          b.addEventListener("click", () => {
            chatInput.value = item.cmd + " ";
            slashMenu.classList.add("hidden");
            chatInput.focus();
          });
          slashMenu.appendChild(b);
        }
        slashMenu.classList.remove("hidden");
      });
    }

    // Shared Live Doc
    let docTimer = null;
    $("btn-shared-doc")?.addEventListener("click", () => {
      $("shared-doc-title").textContent = `Shared Doc — #${state.channel}`;
      sendWs({ type: "doc_get", channel: state.channel });
      openModal("modal-shared-doc");
    });
    $("shared-doc-text")?.addEventListener("input", (e) => {
      clearTimeout(docTimer);
      const text = e.target.value;
      docTimer = setTimeout(() => {
        sendWs({ type: "doc_update", channel: state.channel, text });
      }, 220);
    });
    $("btn-doc-copy")?.addEventListener("click", () => {
      const txt = $("shared-doc-text")?.value || "";
      navigator.clipboard?.writeText(txt);
      $("shared-doc-status").textContent = "Copied to clipboard!";
    });
    $("btn-doc-clear")?.addEventListener("click", () => {
      if ($("shared-doc-text")) $("shared-doc-text").value = "";
      sendWs({ type: "doc_update", channel: state.channel, text: "" });
    });
  }

  window.ChatGames.init({
    sendBet: (payload) => sendWs({ type: "game_bet", ...payload }),
    getCoins: () => state.user?.coins || 0,
  });
  window.ChatRTC.init({
    sendWs,
    getSelfName: () => state.user?.username || "",
  });

  initAuthUi();
  bindEvents();
  connectWs();
})();
