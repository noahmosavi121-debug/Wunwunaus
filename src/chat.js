import crypto from "node:crypto";
import {
  BATTLE_PASS_PREMIUM_COST,
  BATTLE_PASS_TIERS,
  DAILY_REWARDS,
  EGGS,
  GEM_SHOP_ITEMS,
  NAME_EFFECTS,
  OWNER_USERNAME,
  PET_MUTATIONS,
  QUEST_TEMPLATES,
  RANK_LEVEL,
  RNG_AUTO_UNLOCK_COST,
  RNG_ROLL_COST,
  RNG_TABLE,
  TAG_SHOP,
  VOID_SHOP_ITEMS,
  addXp,
  canActOn,
  containsSlur,
  createUserRecord,
  getDb,
  getEffectiveMultipliers,
  getUserByName,
  incrementQuest,
  loadDb,
  normalizeUsername,
  publicUser,
  rollPetFromEgg,
  scheduleSave,
  verifyPassword,
} from "./chatData.js";

const WS_GUID = "258EAFA5-E914-47DA-95CA-C5AB0DC85B11";
const MAX_PAYLOAD = 2 * 1024 * 1024; // 2MB for image uploads
const MAX_MSG_LEN = 600;
const MAX_CHANNEL_HISTORY = 120;

loadDb();

const clients = new Set();
const vcMembers = new Set(); // clientIds in VC
let serverLuckBoostUntil = 0;

function encodeFrame(opcode, payloadBuffer) {
  const len = payloadBuffer.length;
  let header;
  if (len < 126) {
    header = Buffer.allocUnsafe(2);
    header[0] = 0x80 | opcode;
    header[1] = len;
  } else if (len < 65536) {
    header = Buffer.allocUnsafe(4);
    header[0] = 0x80 | opcode;
    header[1] = 126;
    header.writeUInt16BE(len, 2);
  } else {
    header = Buffer.allocUnsafe(10);
    header[0] = 0x80 | opcode;
    header[1] = 127;
    header.writeBigUInt64BE(BigInt(len), 2);
  }
  return Buffer.concat([header, payloadBuffer]);
}

function sendJson(client, data) {
  if (!client || client.closed || client.socket.destroyed) return;
  try {
    const buf = Buffer.from(JSON.stringify(data), "utf8");
    client.socket.write(encodeFrame(0x1, buf));
  } catch {
    cleanupClient(client);
  }
}

function broadcastAll(data) {
  for (const c of clients) {
    if (c.user) sendJson(c, data);
  }
}

function broadcastChannel(channelId, data) {
  for (const c of clients) {
    if (c.user && c.channel === channelId) sendJson(c, data);
  }
}

function sendToUser(username, data) {
  const key = normalizeUsername(username);
  for (const c of clients) {
    if (c.user && normalizeUsername(c.user.username) === key) {
      sendJson(c, data);
    }
  }
}

function getOnlineKeys() {
  const set = new Set();
  for (const c of clients) {
    if (c.user) set.add(normalizeUsername(c.user.username));
  }
  return set;
}

function buildPresenceSnapshot() {
  const db = getDb();
  const onlineKeys = getOnlineKeys();
  const online = [];
  const offline = [];
  for (const [key, u] of Object.entries(db.users)) {
    const info = publicUser(u, false);
    if (onlineKeys.has(key)) online.push(info);
    else offline.push(info);
  }
  return { online, offline, onlineCount: online.length, offlineCount: offline.length };
}

function broadcastPresence() {
  broadcastAll({ type: "presence", ...buildPresenceSnapshot() });
}

function formatMessageAuthor(u) {
  return {
    username: u.username,
    avatarColor: u.avatarColor,
    pfp: u.pfp || "",
    nameColor: u.nameColor || "",
    nameEffect: u.nameEffect || "none",
    rank: normalizeUsername(u.username) === OWNER_USERNAME ? "owner" : u.rank || "user",
    equippedTags: u.equippedTags || [],
    customTags: u.customTags || [],
    equippedTitle: u.equippedTitle || "",
    level: u.level || 1,
    osVibeColor: u.osVibeColor || "",
    osStatus: u.osStatus || "",
    osStreak: u.osStreak || u.dailyStreak || 0,
    nowPlaying: u.nowPlaying || "",
  };
}

function pushChannelMessage(channelId, msg) {
  const db = getDb();
  if (!db.messages[channelId]) db.messages[channelId] = [];
  db.messages[channelId].push(msg);
  if (db.messages[channelId].length > MAX_CHANNEL_HISTORY) {
    db.messages[channelId].shift();
  }
  scheduleSave();
}

async function callChatAi(prompt) {
  const providers = [];
  if (process.env.GROQ_API_KEY) {
    providers.push({ ep: "https://api.groq.com/openai/v1/chat/completions", key: process.env.GROQ_API_KEY.trim(), mdl: "openai/gpt-oss-120b" });
    providers.push({ ep: "https://api.groq.com/openai/v1/chat/completions", key: process.env.GROQ_API_KEY.trim(), mdl: "openai/gpt-oss-20b" });
  }
  if (process.env.OPENROUTER_API_KEY) {
    providers.push({ ep: "https://openrouter.ai/api/v1/chat/completions", key: process.env.OPENROUTER_API_KEY.trim(), mdl: "nvidia/nemotron-3.5-super-vl:free" });
  }
  if (process.env.REQUESTY_API_KEY) {
    providers.push({ ep: "https://router.requesty.ai/v1/chat/completions", key: process.env.REQUESTY_API_KEY.trim(), mdl: "nvidia/nemotron-3.5-lightning-30b-a3b" });
  }
  if (process.env.GEMINI_API_KEY) {
    providers.push({ ep: "https://generativelanguage.googleapis.com/v1beta/openai/chat/completions", key: process.env.GEMINI_API_KEY.trim(), mdl: "gemini-2.5-flash" });
  }
  for (const p of providers) {
    try {
      const r = await fetch(p.ep, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${p.key}` },
        body: JSON.stringify({
          model: p.mdl,
          messages: [
            { role: "system", content: "You are Hydrogen Bot inside a group chat. Keep answers concise, helpful, and fun (under 350 chars when possible)." },
            { role: "user", content: prompt },
          ],
        }),
      });
      const j = await r.json().catch(() => ({}));
      const reply = j.choices?.[0]?.message?.content;
      if (r.ok && reply) return reply.trim().slice(0, 700);
    } catch {}
  }
  return null;
}

function postBotMessage(channelId, text, extra = {}) {
  const botMsg = {
    id: `m_${crypto.randomBytes(6).toString("hex")}`,
    channel: channelId,
    ts: Date.now(),
    isBot: true,
    author: {
      username: "Hydrogen Bot",
      avatarColor: "#00e5ff",
      pfp: "",
      nameColor: "#00e5ff",
      nameEffect: "neon",
      rank: "bot",
      equippedTags: [],
      customTags: [{ name: "BOT", color: "#00e5ff" }],
      equippedTitle: "",
      level: 99,
    },
    text,
    image: "",
    replyTo: null,
    reactions: {},
    ...extra,
  };
  pushChannelMessage(channelId, botMsg);
  broadcastChannel(channelId, { type: "message", message: botMsg });
}

function syncSelf(client) {
  if (!client.user) return;
  sendJson(client, {
    type: "self_update",
    user: publicUser(client.user, true),
    multipliers: getEffectiveMultipliers(client.user),
    serverLuckBoostUntil,
  });
}

function getDmKey(a, b) {
  return [normalizeUsername(a), normalizeUsername(b)].sort().join("::");
}

function getCatalogs() {
  return {
    nameEffects: NAME_EFFECTS,
    tagShop: TAG_SHOP,
    gemShop: GEM_SHOP_ITEMS,
    voidShop: VOID_SHOP_ITEMS,
    eggs: EGGS,
    mutations: PET_MUTATIONS,
    rngTable: RNG_TABLE,
    rngRollCost: RNG_ROLL_COST,
    rngAutoCost: RNG_AUTO_UNLOCK_COST,
    dailyRewards: DAILY_REWARDS,
    bpTiers: BATTLE_PASS_TIERS,
    bpPremiumCost: BATTLE_PASS_PREMIUM_COST,
    questTemplates: QUEST_TEMPLATES,
  };
}

function buildLeaderboards() {
  const db = getDb();
  const list = Object.values(db.users).filter((u) => !u.terminated);
  const top = (fn) =>
    [...list]
      .sort((a, b) => fn(b) - fn(a))
      .slice(0, 15)
      .map((u) => ({ username: u.username, rank: u.rank, value: fn(u), avatarColor: u.avatarColor, pfp: u.pfp || "" }));

  return {
    coins: top((u) => u.coins || 0),
    gems: top((u) => u.gems || 0),
    voidCoins: top((u) => u.voidCoins || 0),
    level: top((u) => u.level || 1),
    messages: top((u) => u.stats?.messages || 0),
    dinoBest: top((u) => u.stats?.dinoBest || 0),
  };
}

function cleanupClient(client) {
  if (client.closed) return;
  client.closed = true;
  clearInterval(client.pingTimer);
  if (client.user && client.joinedAt) {
    client.user.stats.timeOnlineMs = (client.user.stats.timeOnlineMs || 0) + (Date.now() - client.joinedAt);
    client.user.lastSeen = Date.now();
    scheduleSave();
  }
  if (vcMembers.has(client.connId)) {
    vcMembers.delete(client.connId);
    broadcastAll({ type: "vc_peers", peers: getVcPeers() });
  }
  clients.delete(client);
  if (client.user) broadcastPresence();
  try {
    if (!client.socket.destroyed) client.socket.end();
  } catch {}
}

function getVcPeers() {
  const peers = [];
  for (const c of clients) {
    if (c.user && vcMembers.has(c.connId)) {
      peers.push({
        connId: c.connId,
        username: c.user.username,
        avatarColor: c.user.avatarColor,
        pfp: c.user.pfp || "",
        cam: Boolean(c.vcState?.cam),
        screen: Boolean(c.vcState?.screen),
        muted: Boolean(c.vcState?.muted),
      });
    }
  }
  return peers;
}

function handleCommand(client, rawText) {
  const user = client.user;
  const db = getDb();
  const parts = rawText.trim().split(/\s+/);
  const cmd = parts[0].toLowerCase();
  const isOwner = normalizeUsername(user.username) === OWNER_USERNAME;
  const rank = isOwner ? "owner" : user.rank || "user";
  const rankLvl = RANK_LEVEL[rank] || 0;

  const reply = (text) => sendJson(client, { type: "cmd_notice", text });

  if (cmd === "/help") {
    const lines = [
      "Fun & Utility: /ai <ask>, /poll <q | a | b>, /pay <@user> <amt>, /slots [bet], /rps <rock|paper|scissors>, /roll [max], /flip, /8ball <q>, /choose <a | b>, /me <action>, /shrug [msg], /tableflip, /roast [@user], /fact",
      rankLvl >= 1 ? "Admin (1m cd, 15m max): /mute <user> <min>, /unmute <user>" : "",
      rankLvl >= 2 ? "Mod (100m max): /mute <user> <min>, /unmute <user>, /ban <user> <min>" : "",
      rankLvl >= 3 ? "Manager: /mute, /unmute, /ban, /permban <user>" : "",
      rankLvl >= 4 ? "Co-Owner: /admin abuse [disco|coins|gems|void|luck]" : "",
      isOwner ? "Owner Only: /rank <admin|mod|manager|co-owner> <user>, /unrank <user>, /set coins <user> <amt>, /set void coins <user> <amt>, /customtag <color> <user> <tag>, /username color <color>, /terminate <user>" : "",
    ].filter(Boolean);
    return reply(lines.join("\n"));
  }

  if (cmd === "/ai") {
    const q = rawText.slice(3).trim();
    if (!q) return reply("Usage: /ai <your question>");
    const ch = client.channel;
    reply("⚛️ Asking Hydrogen AI...");
    callChatAi(q).then((ans) => {
      if (!ans) return sendJson(client, { type: "cmd_notice", text: "AI is busy right now—try again in a second!" });
      postBotMessage(ch, `⚛️ ${user.username} asked: "${q.slice(0, 90)}"\n\n${ans}`);
    });
    return;
  }

  if (cmd === "/poll") {
    const body = rawText.slice(5).trim();
    const segs = body.split("|").map((s) => s.trim()).filter(Boolean);
    if (segs.length < 3) return reply("Usage: /poll Question | Option 1 | Option 2");
    const question = segs[0].slice(0, 120);
    const options = segs.slice(1, 6).map((t) => ({ text: t.slice(0, 60), votes: [] }));
    postBotMessage(client.channel, `📊 Poll by ${user.username}: ${question}`, {
      poll: { question, options },
    });
    return;
  }

  if (cmd === "/pay") {
    const targetName = (parts[1] || "").replace(/^@/, "");
    const amt = Number.parseInt(parts[2], 10);
    if (!targetName || !Number.isFinite(amt) || amt <= 0) return reply("Usage: /pay @username <amount>");
    const target = db.users[normalizeUsername(targetName)];
    if (!target || target.terminated) return reply(`User "${targetName}" not found.`);
    if (normalizeUsername(target.username) === normalizeUsername(user.username)) return reply("You can't pay yourself!");
    if ((user.coins || 0) < amt) return reply(`You only have ${(user.coins || 0).toLocaleString()} coins.`);
    user.coins -= amt;
    target.coins = (target.coins || 0) + amt;
    scheduleSave();
    syncSelf(client);
    for (const c of clients) {
      if (c.user && normalizeUsername(c.user.username) === normalizeUsername(target.username)) syncSelf(c);
    }
    postBotMessage(client.channel, `💸 ${user.username} sent ${amt.toLocaleString()} Hydrogen Coins to ${target.username}!`);
    return;
  }

  if (cmd === "/slots") {
    const bet = Math.max(10, Math.min(100000, Number.parseInt(parts[1], 10) || 50));
    if ((user.coins || 0) < bet) return reply(`Not enough coins! You have ${(user.coins || 0).toLocaleString()} coins.`);
    const icons = ["🍒", "🍋", "⚡", "💎", "7️⃣"];
    const r = [0, 1, 2].map(() => icons[Math.floor(Math.random() * icons.length)]);
    let delta = -bet;
    let outcome = `Lost ${bet.toLocaleString()} coins`;
    if (r[0] === r[1] && r[1] === r[2]) {
      const mult = r[0] === "7️⃣" ? 12 : r[0] === "💎" ? 8 : 5;
      delta = bet * mult;
      outcome = `JACKPOT! Won +${delta.toLocaleString()} coins (${mult}x)!`;
    } else if (r[0] === r[1] || r[1] === r[2] || r[0] === r[2]) {
      delta = bet * 2;
      outcome = `Nice! Won +${delta.toLocaleString()} coins (2x)!`;
    }
    user.coins = Math.max(0, (user.coins || 0) + delta);
    scheduleSave();
    syncSelf(client);
    postBotMessage(client.channel, `🎰 ${user.username} spun [ ${r.join(" | ")} ] — ${outcome}`);
    return;
  }

  if (cmd === "/rps") {
    const pick = (parts[1] || "").toLowerCase();
    const valid = { rock: "🪨", paper: "📄", scissors: "✂️" };
    if (!valid[pick]) return reply("Usage: /rps <rock|paper|scissors>");
    const keys = Object.keys(valid);
    const bot = keys[Math.floor(Math.random() * 3)];
    let resText = "It's a tie! (+15 coins)";
    let delta = 15;
    if (
      (pick === "rock" && bot === "scissors") ||
      (pick === "paper" && bot === "rock") ||
      (pick === "scissors" && bot === "paper")
    ) {
      delta = 75;
      resText = `${user.username} wins! (+75 coins)`;
    } else if (pick !== bot) {
      delta = -20;
      resText = `Hydrogen Bot wins! (-20 coins)`;
    }
    user.coins = Math.max(0, (user.coins || 0) + delta);
    scheduleSave();
    syncSelf(client);
    postBotMessage(client.channel, `✊ ${user.username} (${valid[pick]}) vs Bot (${valid[bot]}) — ${resText}`);
    return;
  }

  if (cmd === "/8ball") {
    const q = rawText.slice(6).trim();
    if (!q) return reply("Usage: /8ball <question>");
    const answers = ["Yes, 100%", "Most likely", "Without a doubt", "Ask again later", "Outlook hazy", "Don't count on it", "No way", "Definitely not"];
    const ans = answers[Math.floor(Math.random() * answers.length)];
    postBotMessage(client.channel, `🎱 ${user.username}: "${q.slice(0, 80)}" → ${ans}`);
    return;
  }

  if (cmd === "/choose") {
    const opts = rawText.slice(7).split(/[|,]/).map((s) => s.trim()).filter(Boolean);
    if (opts.length < 2) return reply("Usage: /choose pizza | tacos | sushi");
    const chosen = opts[Math.floor(Math.random() * opts.length)];
    postBotMessage(client.channel, `🎯 ${user.username} asked me to choose → ${chosen}`);
    return;
  }

  if (cmd === "/me") {
    const action = rawText.slice(3).trim();
    if (!action) return reply("Usage: /me <action>");
    postBotMessage(client.channel, `✨ *${user.username} ${action}*`);
    return;
  }

  if (cmd === "/shrug") {
    const extra = rawText.slice(6).trim();
    postBotMessage(client.channel, `${user.username}: ${extra ? extra + " " : ""}¯\\_(ツ)_/¯`);
    return;
  }

  if (cmd === "/tableflip") {
    postBotMessage(client.channel, `${user.username}: (╯°□°)╯︵ ┻━┻`);
    return;
  }

  if (cmd === "/roast") {
    const who = (parts[1] || user.username).replace(/^@/, "");
    const roasts = [
      `${who} types like they're using a smart fridge.`,
      `${who} has two brain cells and both are fighting for third place.`,
      `${who}'s Wi-Fi is faster than their comebacks.`,
      `${who} brings a spoon to a math test.`,
      `${who} still looks up "how to spell Wednesday."`,
    ];
    postBotMessage(client.channel, `🔥 ${roasts[Math.floor(Math.random() * roasts.length)]}`);
    return;
  }

  if (cmd === "/fact") {
    const facts = [
      "Honey never spoils—archaeologists found 3,000-year-old honey in Egyptian tombs that's still edible.",
      "Octopuses have three hearts and blue blood.",
      "A day on Venus is longer than a year on Venus.",
      "Bananas are berries, but strawberries aren't.",
      "Sharks are older than trees.",
    ];
    postBotMessage(client.channel, `💡 ${facts[Math.floor(Math.random() * facts.length)]}`);
    return;
  }

  if (cmd === "/roll") {
    const max = Math.max(2, Math.min(1000000, Number.parseInt(parts[1], 10) || 100));
    const rolled = Math.floor(Math.random() * max) + 1;
    postBotMessage(client.channel, `🎲 ${user.username} rolled ${rolled} (1–${max})`);
    return;
  }

  if (cmd === "/flip") {
    const side = Math.random() < 0.5 ? "Heads" : "Tails";
    postBotMessage(client.channel, `🪙 ${user.username} flipped a coin: ${side}!`);
    return;
  }

  // Admin Abuse variants (Owner + Co-Owner)
  if (cmd === "/admin" && parts[1]?.toLowerCase() === "abuse") {
    if (rankLvl < RANK_LEVEL["co-owner"]) return reply("Only Owner or Co-Owner can run /admin abuse.");
    const mode = (parts[2] || "disco").toLowerCase();
    if (mode === "coins") {
      for (const u of Object.values(db.users)) {
        if (!u.terminated) u.coins = (u.coins || 0) + 50000;
      }
      scheduleSave();
      broadcastAll({ type: "admin_abuse", mode: "coins", by: user.username, message: `💰 ${user.username} triggered COIN RAIN! Everyone got +50,000 coins!` });
      for (const c of clients) if (c.user) syncSelf(c);
      return;
    }
    if (mode === "gems") {
      const amt = Math.floor(Math.random() * 100) + 1;
      for (const u of Object.values(db.users)) {
        if (!u.terminated) u.gems = (u.gems || 0) + amt;
      }
      scheduleSave();
      broadcastAll({ type: "admin_abuse", mode: "gems", by: user.username, message: `💎 ${user.username} triggered GEM STORM! Everyone got +${amt} gems!` });
      for (const c of clients) if (c.user) syncSelf(c);
      return;
    }
    if (mode === "void") {
      for (const u of Object.values(db.users)) {
        if (!u.terminated) u.voidCoins = (u.voidCoins || 0) + 1;
      }
      scheduleSave();
      broadcastAll({ type: "admin_abuse", mode: "void", by: user.username, message: `🌀 ${user.username} triggered VOID SURGE! Everyone got +1 Void Coin!` });
      for (const c of clients) if (c.user) syncSelf(c);
      return;
    }
    if (mode === "luck") {
      serverLuckBoostUntil = Date.now() + 5 * 60 * 1000;
      broadcastAll({ type: "admin_abuse", mode: "luck", serverLuckBoostUntil, by: user.username, message: `🍀 ${user.username} activated 2x SERVER LUCK for 5 minutes!` });
      for (const c of clients) if (c.user) syncSelf(c);
      return;
    }
    // Default disco + 500 coins
    for (const u of Object.values(db.users)) {
      if (!u.terminated) u.coins = (u.coins || 0) + 500;
    }
    scheduleSave();
    broadcastAll({ type: "admin_abuse", mode: "disco", by: user.username, message: `🪩 ${user.username} started a DISCO PARTY! Everyone got +500 coins!` });
    for (const c of clients) if (c.user) syncSelf(c);
    return;
  }

  // Owner-only commands
  if (cmd === "/rank") {
    if (!isOwner) return reply("Only the Owner (Jsaguy) can use /rank.");
    const newRank = parts[1]?.toLowerCase();
    const targetName = parts[2];
    if (!["admin", "mod", "manager", "co-owner"].includes(newRank) || !targetName) {
      return reply("Usage: /rank <admin|mod|manager|co-owner> <username>");
    }
    const target = getUserByName(targetName);
    if (!target) return reply(`User "${targetName}" not found.`);
    if (normalizeUsername(target.username) === OWNER_USERNAME) return reply("Cannot change Owner's rank.");
    target.rank = newRank;
    scheduleSave();
    sendToUser(target.username, { type: "self_update", user: publicUser(target, true) });
    broadcastPresence();
    return reply(`Set ${target.username}'s rank to ${newRank}.`);
  }

  if (cmd === "/unrank") {
    if (!isOwner) return reply("Only the Owner (Jsaguy) can use /unrank.");
    const target = getUserByName(parts[1]);
    if (!target) return reply("Usage: /unrank <username>");
    if (normalizeUsername(target.username) === OWNER_USERNAME) return reply("Cannot unrank Owner.");
    target.rank = "user";
    scheduleSave();
    sendToUser(target.username, { type: "self_update", user: publicUser(target, true) });
    broadcastPresence();
    return reply(`Unranked ${target.username}.`);
  }

  if (cmd === "/setcoins" || (cmd === "/set" && parts[1]?.toLowerCase() === "coins")) {
    if (!isOwner) return reply("Only the Owner (Jsaguy) can set coins.");
    const isTwoWord = cmd === "/set";
    const targetName = parts[isTwoWord ? 2 : 1];
    const amt = Number(parts[isTwoWord ? 3 : 2]);
    const target = getUserByName(targetName);
    if (!target || !Number.isFinite(amt) || amt < 0) return reply("Usage: /set coins <username> <amount>");
    target.coins = Math.floor(amt);
    scheduleSave();
    sendToUser(target.username, { type: "self_update", user: publicUser(target, true) });
    return reply(`Set ${target.username}'s coins to ${target.coins.toLocaleString()}.`);
  }

  if (cmd === "/set" && parts[1]?.toLowerCase() === "void" && parts[2]?.toLowerCase() === "coins") {
    if (!isOwner) return reply("Only the Owner (Jsaguy) can set void coins.");
    const target = getUserByName(parts[3]);
    const amt = Number(parts[4]);
    if (!target || !Number.isFinite(amt) || amt < 0) return reply("Usage: /set void coins <username> <amount>");
    target.voidCoins = Math.floor(amt);
    scheduleSave();
    sendToUser(target.username, { type: "self_update", user: publicUser(target, true) });
    return reply(`Set ${target.username}'s Void Coins to ${target.voidCoins.toLocaleString()}.`);
  }

  if (cmd === "/customtag") {
    if (!isOwner) return reply("Only the Owner (Jsaguy) can use /customtag.");
    const color = parts[1];
    const target = getUserByName(parts[2]);
    const tagName = parts.slice(3).join(" ").trim();
    if (!color || !target || !tagName) return reply("Usage: /customtag <color> <username> <tagname>");
    if (!Array.isArray(target.customTags)) target.customTags = [];
    target.customTags.push({ name: tagName.slice(0, 20), color });
    scheduleSave();
    sendToUser(target.username, { type: "self_update", user: publicUser(target, true) });
    return reply(`Gave custom tag [${tagName}] (${color}) to ${target.username}.`);
  }

  if (cmd === "/username" && parts[1]?.toLowerCase() === "color") {
    if (!isOwner) return reply("Only the Owner (Jsaguy) can use /username color.");
    const color = parts[2];
    if (!color) return reply("Usage: /username color <color>");
    user.nameColor = color;
    scheduleSave();
    syncSelf(client);
    return reply(`Updated your username color to ${color}.`);
  }

  if (cmd === "/terminate") {
    if (!isOwner) return reply("Only the Owner (Jsaguy) can use /terminate.");
    const target = getUserByName(parts[1]);
    if (!target) return reply("Usage: /terminate <username>");
    if (normalizeUsername(target.username) === OWNER_USERNAME) return reply("Cannot terminate Owner.");
    target.terminated = true;
    target.permBanned = true;
    target.mutedUntil = Date.now() + 100 * 365 * 24 * 60 * 60 * 1000;
    if (target.lastIp && !db.terminatedTokens.includes(target.lastIp)) {
      db.terminatedTokens.push(target.lastIp);
    }
    scheduleSave();
    sendToUser(target.username, { type: "terminated", reason: "Your account has been terminated by the Owner." });
    return reply(`Terminated ${target.username}.`);
  }

  // Staff moderation commands: /mute, /unmute, /ban, /permban
  if (["/mute", "/unmute", "/ban", "/permban"].includes(cmd)) {
    if (rankLvl < 1) return reply("You do not have permission to use moderation commands.");

    if (rank === "admin") {
      const now = Date.now();
      if (client.lastAdminCmd && now - client.lastAdminCmd < 60000) {
        const waitSec = Math.ceil((60000 - (now - client.lastAdminCmd)) / 1000);
        return reply(`Admin command cooldown: wait ${waitSec}s.`);
      }
      client.lastAdminCmd = now;
    }

    const target = getUserByName(parts[1]);
    if (!target) return reply(`User "${parts[1] || ""}" not found.`);
    if (!canActOn(user, target)) return reply("You cannot use moderation commands on this user's rank.");

    if (cmd === "/mute") {
      if (rankLvl < 1) return reply("No permission.");
      let mins = Math.max(1, Number.parseInt(parts[2], 10) || 10);
      if (rank === "admin") mins = Math.min(15, mins);
      if (rank === "mod") mins = Math.min(100, mins);
      target.mutedUntil = Date.now() + mins * 60 * 1000;
      scheduleSave();
      sendToUser(target.username, { type: "self_update", user: publicUser(target, true) });
      sendToUser(target.username, { type: "cmd_notice", text: `You were muted for ${mins} minute(s) by ${user.username}.` });
      return reply(`Muted ${target.username} for ${mins} minute(s).`);
    }

    if (cmd === "/unmute") {
      target.mutedUntil = 0;
      scheduleSave();
      sendToUser(target.username, { type: "self_update", user: publicUser(target, true) });
      return reply(`Unmuted ${target.username}.`);
    }

    if (cmd === "/ban") {
      if (rankLvl < 2) return reply("Only Mods, Managers, Co-Owners, and Owner can /ban.");
      let mins = Math.max(1, Number.parseInt(parts[2], 10) || 10);
      if (rank === "mod") mins = Math.min(100, mins);
      target.bannedUntil = Date.now() + mins * 60 * 1000;
      scheduleSave();
      sendToUser(target.username, { type: "banned", until: target.bannedUntil, reason: `Banned for ${mins} minute(s) by ${user.username}.` });
      return reply(`Banned ${target.username} for ${mins} minute(s).`);
    }

    if (cmd === "/permban") {
      if (rankLvl < 3) return reply("Only Managers, Co-Owners, and Owner can /permban.");
      target.permBanned = true;
      scheduleSave();
      sendToUser(target.username, { type: "banned", perm: true, reason: `Permanently banned by ${user.username}.` });
      return reply(`Permanently banned ${target.username}.`);
    }
  }

  reply(`Unknown command "${cmd}". Type /help for a list of commands.`);
}

export function handleChatUpgrade(req, socket, head) {
  const key = req.headers["sec-websocket-key"];
  if (!key || typeof key !== "string") {
    socket.destroy();
    return;
  }

  const accept = crypto.createHash("sha1").update(key + WS_GUID).digest("base64");
  socket.write(
    [
      "HTTP/1.1 101 Switching Protocols",
      "Upgrade: websocket",
      "Connection: Upgrade",
      `Sec-WebSocket-Accept: ${accept}`,
      "",
      "",
    ].join("\r\n"),
  );

  const ip = (req.headers["x-forwarded-for"] || req.socket.remoteAddress || "").split(",")[0].trim();
  const client = {
    connId: `c_${crypto.randomBytes(5).toString("hex")}`,
    ip,
    user: null,
    channel: "general",
    joinedAt: 0,
    lastAdminCmd: 0,
    spamTimestamps: [],
    recentMessages: [],
    vcState: { cam: false, screen: false, muted: false },
    closed: false,
    socket,
    buffer: head && head.length ? Buffer.from(head) : Buffer.alloc(0),
    fragments: [],
    fragmentOpcode: null,
    pingTimer: null,
  };

  clients.add(client);

  client.pingTimer = setInterval(() => {
    if (client.closed || socket.destroyed) return cleanupClient(client);
    try {
      socket.write(encodeFrame(0x9, Buffer.alloc(0)));
    } catch {
      cleanupClient(client);
    }
  }, 25000);

  function onMessage(raw) {
    let msg;
    try {
      msg = JSON.parse(raw);
    } catch {
      return;
    }
    if (!msg || typeof msg !== "object") return;
    const db = getDb();

    // --- AUTH ---
    if (msg.type === "register") {
      if (db.terminatedTokens.includes(client.ip) || msg.deviceTerminated) {
        return sendJson(client, { type: "auth_error", text: "This device is barred from creating new accounts." });
      }
      const username = String(msg.username || "").trim();
      const password = String(msg.password || "");
      if (username.length < 2 || username.length > 20 || !/^[a-zA-Z0-9_.-]+$/.test(username)) {
        return sendJson(client, { type: "auth_error", text: "Username must be 2-20 characters (letters, numbers, _ . -)." });
      }
      if (password.length < 3) {
        return sendJson(client, { type: "auth_error", text: "Password must be at least 3 characters." });
      }
      if (getUserByName(username)) {
        return sendJson(client, { type: "auth_error", text: "That username is already taken." });
      }
      const user = createUserRecord({
        username,
        password,
        avatarColor: msg.avatarColor || "#60a5fa",
        pfpDataUrl: typeof msg.pfp === "string" && msg.pfp.startsWith("data:image/") ? msg.pfp.slice(0, 300000) : "",
      });
      user.lastIp = client.ip;
      client.user = user;
      client.joinedAt = Date.now();
      sendAuthSuccess(client);
      postBotMessage("general", `👋 Welcome ${user.username} to the chat!`);
      broadcastPresence();
      return;
    }

    if (msg.type === "login") {
      const user = getUserByName(msg.username);
      if (!user || !verifyPassword(msg.password || "", user.passwordHash)) {
        return sendJson(client, { type: "auth_error", text: "Invalid username or password." });
      }
      if (user.terminated) {
        return sendJson(client, { type: "terminated", reason: "Your account has been terminated." });
      }
      if (user.permBanned) {
        return sendJson(client, { type: "banned", perm: true, reason: "Your account is permanently banned." });
      }
      if (user.bannedUntil && user.bannedUntil > Date.now()) {
        return sendJson(client, { type: "banned", until: user.bannedUntil, reason: "You are temporarily banned." });
      }
      user.lastIp = client.ip;
      user.lastSeen = Date.now();
      client.user = user;
      client.joinedAt = Date.now();
      scheduleSave();
      sendAuthSuccess(client);
      broadcastPresence();
      return;
    }

    const user = client.user;
    if (!user) return;
    if (user.terminated) return sendJson(client, { type: "terminated", reason: "Your account has been terminated." });
    if (user.permBanned || (user.bannedUntil && user.bannedUntil > Date.now())) {
      return sendJson(client, { type: "banned", perm: user.permBanned, until: user.bannedUntil, reason: "You are banned." });
    }

    const isOwner = normalizeUsername(user.username) === OWNER_USERNAME;
    const rank = isOwner ? "owner" : user.rank || "user";
    const isStaff = RANK_LEVEL[rank] >= 1;

    // --- CHANNELS ---
    if (msg.type === "switch_channel") {
      const ch = db.channels.find((c) => c.id === msg.channel);
      if (!ch) return;
      client.channel = ch.id;
      return sendJson(client, { type: "channel_history", channel: ch.id, messages: db.messages[ch.id] || [] });
    }

    if (msg.type === "channel_manage") {
      if (!isOwner) return sendJson(client, { type: "cmd_notice", text: "Only Owner can manage channels." });
      if (msg.action === "create") {
        const clean = String(msg.name || "").toLowerCase().replace(/[^a-z0-9-]/g, "-").replace(/^-+|-+$/g, "").slice(0, 20);
        if (!clean || db.channels.some((c) => c.id === clean)) return;
        db.channels.push({ id: clean, name: clean, locked: false });
        db.messages[clean] = [];
      } else if (msg.action === "delete" && msg.channel !== "general") {
        db.channels = db.channels.filter((c) => c.id !== msg.channel);
        delete db.messages[msg.channel];
      } else if (msg.action === "toggle_lock") {
        const ch = db.channels.find((c) => c.id === msg.channel);
        if (ch) ch.locked = !ch.locked;
      }
      scheduleSave();
      broadcastAll({ type: "channels_update", channels: db.channels });
      return;
    }

    // --- CHAT MESSAGE ---
    if (msg.type === "chat_message") {
      const rawText = String(msg.text || "").trim().slice(0, MAX_MSG_LEN);
      const image = typeof msg.image === "string" && msg.image.startsWith("data:image/") ? msg.image.slice(0, 900000) : "";
      const audio = typeof msg.audio === "string" && msg.audio.startsWith("data:audio/") ? msg.audio.slice(0, 900000) : "";
      if (!rawText && !image && !audio) return;

      if (rawText.startsWith("/")) {
        return handleCommand(client, rawText);
      }

      const ch = db.channels.find((c) => c.id === client.channel);
      if (ch?.locked && !isStaff) {
        return sendJson(client, { type: "cmd_notice", text: "This channel is locked to staff only." });
      }
      if (user.mutedUntil && user.mutedUntil > Date.now()) {
        const mins = Math.ceil((user.mutedUntil - Date.now()) / 60000);
        return sendJson(client, { type: "cmd_notice", text: `You are muted for ${mins} more minute(s).` });
      }

      // Auto-moderation (Owner and Admins/Staff are exempt)
      if (!isOwner && !isStaff) {
        if (containsSlur(rawText)) {
          user.slurStrikes = (user.slurStrikes || 0) + 1;
          scheduleSave();
          if (user.slurStrikes === 1) {
            return sendJson(client, { type: "cmd_notice", text: "⚠️ Warning (1/4): Slurs are not allowed." });
          }
          if (user.slurStrikes === 2) {
            user.mutedUntil = Date.now() + 10 * 60 * 1000;
            syncSelf(client);
            return sendJson(client, { type: "cmd_notice", text: "🔇 Strike 2: Muted for 10 minutes for using a slur." });
          }
          if (user.slurStrikes === 3) {
            user.mutedUntil = Date.now() + 24 * 60 * 60 * 1000;
            syncSelf(client);
            return sendJson(client, { type: "cmd_notice", text: "🔇 Strike 3: Muted for 24 hours + FINAL WARNING. Next offense is a perm ban." });
          }
          user.permBanned = true;
          scheduleSave();
          return sendJson(client, { type: "banned", perm: true, reason: "Permanently banned (4th slur offense)." });
        }

        const now = Date.now();
        client.spamTimestamps = client.spamTimestamps.filter((t) => now - t < 2000);
        client.spamTimestamps.push(now);
        client.recentMessages = client.recentMessages.filter((m) => now - m.ts < 30000);
        client.recentMessages.push({ text: rawText.toLowerCase(), ts: now });
        const sameCount = client.recentMessages.filter((m) => m.text === rawText.toLowerCase()).length;

        if (client.spamTimestamps.length >= 5 || (rawText && sameCount >= 4)) {
          user.spamStrikes = (user.spamStrikes || 0) + 1;
          client.spamTimestamps = [];
          client.recentMessages = [];
          scheduleSave();
          if (user.spamStrikes <= 2) {
            return sendJson(client, { type: "cmd_notice", text: `⚠️ Spam Warning (${user.spamStrikes}/2): Slow down!` });
          }
          if (user.spamStrikes === 3) {
            user.bannedUntil = Date.now() + 3 * 60 * 1000;
            return sendJson(client, { type: "banned", until: user.bannedUntil, reason: "Banned for 3 minutes for spamming." });
          }
          user.bannedUntil = Date.now() + 10 * 60 * 1000;
          return sendJson(client, { type: "banned", until: user.bannedUntil, reason: "Banned for 10 minutes for repeated spamming." });
        }
      }

      // @everyone check
      let pingEveryone = false;
      if (/@everyone\b/i.test(rawText)) {
        if (isOwner || user.bananaUnlocked) {
          pingEveryone = true;
        } else {
          return sendJson(client, { type: "cmd_notice", text: "Only the Owner (or BANANA item holders) can use @everyone." });
        }
      }

      // Reward coins & XP for chatting
      const { coinMult } = getEffectiveMultipliers(user);
      const earnedCoins = Math.max(1, Math.round(5 * coinMult));
      user.coins = (user.coins || 0) + earnedCoins;
      if (Math.random() < 0.015) user.gems = (user.gems || 0) + 1; // 1.5% rare gem drop
      user.stats.messages = (user.stats.messages || 0) + 1;
      addXp(user, 15);
      incrementQuest(user, "messages", 1);

      const message = {
        id: `m_${crypto.randomBytes(6).toString("hex")}`,
        channel: client.channel,
        ts: Date.now(),
        author: formatMessageAuthor(user),
        text: rawText,
        image,
        audio,
        pingEveryone,
        replyTo: msg.replyTo && typeof msg.replyTo === "object"
          ? { id: String(msg.replyTo.id || ""), username: String(msg.replyTo.username || ""), text: String(msg.replyTo.text || "").slice(0, 80) }
          : null,
        reactions: {},
      };
      pushChannelMessage(client.channel, message);
      broadcastChannel(client.channel, { type: "message", message });
      syncSelf(client);
      return;
    }

    if (msg.type === "delete_message") {
      const list = db.messages[client.channel] || [];
      const idx = list.findIndex((m) => m.id === msg.id);
      if (idx === -1) return;
      const targetMsg = list[idx];
      if (normalizeUsername(targetMsg.author?.username) !== normalizeUsername(user.username) && !isOwner) return;
      list.splice(idx, 1);
      scheduleSave();
      broadcastChannel(client.channel, { type: "message_deleted", channel: client.channel, id: msg.id });
      return;
    }

    if (msg.type === "poll_vote") {
      const list = db.messages[client.channel] || [];
      const target = list.find((m) => m.id === msg.messageId && m.poll);
      if (!target) return;
      const idx = Number(msg.optionIndex);
      if (!Number.isInteger(idx) || idx < 0 || idx >= target.poll.options.length) return;
      const uName = user.username.toLowerCase();
      for (const opt of target.poll.options) {
        opt.votes = (opt.votes || []).filter((v) => v !== uName);
      }
      target.poll.options[idx].votes.push(uName);
      scheduleSave();
      broadcastChannel(client.channel, { type: "poll_updated", channel: client.channel, id: target.id, poll: target.poll });
      return;
    }

    if (msg.type === "doc_get") {
      const chId = String(msg.channel || client.channel || "general");
      const doc = db.docs?.[chId] || { text: "", editedBy: "", updatedAt: 0 };
      return sendJson(client, { type: "doc_sync", channel: chId, ...doc });
    }

    if (msg.type === "doc_update") {
      const chId = String(msg.channel || client.channel || "general");
      if (!db.docs) db.docs = {};
      db.docs[chId] = {
        text: String(msg.text || "").slice(0, 12000),
        editedBy: user.username,
        updatedAt: Date.now(),
      };
      scheduleSave();
      broadcastChannel(chId, { type: "doc_sync", channel: chId, ...db.docs[chId] });
      return;
    }

    if (msg.type === "react_message") {
      const list = db.messages[client.channel] || [];
      const targetMsg = list.find((m) => m.id === msg.id);
      const emoji = String(msg.emoji || "").slice(0, 8);
      if (!targetMsg || !emoji) return;
      if (!targetMsg.reactions) targetMsg.reactions = {};
      if (!targetMsg.reactions[emoji]) targetMsg.reactions[emoji] = [];
      const uKey = normalizeUsername(user.username);
      const pos = targetMsg.reactions[emoji].indexOf(uKey);
      if (pos >= 0) {
        targetMsg.reactions[emoji].splice(pos, 1);
        if (!targetMsg.reactions[emoji].length) delete targetMsg.reactions[emoji];
      } else {
        targetMsg.reactions[emoji].push(uKey);
      }
      scheduleSave();
      broadcastChannel(client.channel, { type: "message_reacted", channel: client.channel, id: msg.id, reactions: targetMsg.reactions });
      return;
    }

    if (msg.type === "typing") {
      broadcastChannel(client.channel, { type: "typing", channel: client.channel, username: user.username, active: Boolean(msg.active) });
      return;
    }

    // --- PROFILE ---
    if (msg.type === "update_profile") {
      if (typeof msg.avatarColor === "string") user.avatarColor = msg.avatarColor.slice(0, 20);
      if (typeof msg.pfp === "string" && (msg.pfp === "" || msg.pfp.startsWith("data:image/"))) {
        user.pfp = msg.pfp.slice(0, 300000);
      }
      if (typeof msg.equippedTitle === "string" && (msg.equippedTitle === "" || user.titles.includes(msg.equippedTitle))) {
        user.equippedTitle = msg.equippedTitle;
      }
      if (msg.meta && typeof msg.meta === "object") {
        const vc = String(msg.meta.vibeColor || "").trim();
        if (/^#[0-9a-fA-F]{3,8}$/.test(vc)) user.osVibeColor = vc;
        if (typeof msg.meta.status === "string") user.osStatus = msg.meta.status.trim().slice(0, 40);
        if (Number.isFinite(Number(msg.meta.streak))) user.osStreak = Math.max(0, Math.min(9999, Math.floor(Number(msg.meta.streak))));
        if (typeof msg.meta.nowPlaying === "string") user.nowPlaying = msg.meta.nowPlaying.trim().slice(0, 80);
      }
      scheduleSave();
      syncSelf(client);
      broadcastPresence();
      return;
    }

    if (msg.type === "now_playing") {
      user.nowPlaying = typeof msg.label === "string" ? msg.label.trim().slice(0, 80) : "";
      scheduleSave();
      broadcastPresence();
      return;
    }

    if (msg.type === "watch_party") {
      const action = msg.action === "sync" ? "sync" : "countdown";
      const title = String(msg.title || "Movie Night").trim().slice(0, 80);
      const startAt = Number(msg.startAt) || Date.now() + 3400;
      broadcastAll({
        type: "watch_party",
        action,
        title,
        startAt,
        from: user.username,
      });
      return;
    }

    // --- SHOPS ---
    if (msg.type === "buy_effect") {
      const item = NAME_EFFECTS.find((e) => e.id === msg.id);
      if (!item) return;
      if (user.ownedEffects.includes(item.id)) {
        user.nameEffect = item.id;
        scheduleSave();
        return syncSelf(client);
      }
      if (!deductCurrency(user, item.currency, item.cost)) {
        return sendJson(client, { type: "cmd_notice", text: "Not enough funds!" });
      }
      user.ownedEffects.push(item.id);
      user.nameEffect = item.id;
      scheduleSave();
      syncSelf(client);
      return;
    }

    if (msg.type === "buy_tag") {
      const tag = TAG_SHOP.find((t) => t.id === msg.id);
      if (!tag) return;
      if (!user.ownedTags.includes(tag.id)) {
        if (!deductCurrency(user, tag.currency, tag.cost)) {
          return sendJson(client, { type: "cmd_notice", text: "Not enough funds!" });
        }
        user.ownedTags.push(tag.id);
        if (tag.grantsEveryone) user.bananaUnlocked = true;
      }
      toggleEquipTag(user, tag.id);
      scheduleSave();
      syncSelf(client);
      return;
    }

    if (msg.type === "toggle_tag") {
      if (!user.ownedTags.includes(msg.id)) return;
      toggleEquipTag(user, msg.id);
      scheduleSave();
      syncSelf(client);
      return;
    }

    if (msg.type === "buy_gem_item") {
      const item = GEM_SHOP_ITEMS.find((i) => i.id === msg.id);
      if (!item || !deductCurrency(user, "gems", item.cost)) return sendJson(client, { type: "cmd_notice", text: "Not enough Gems!" });
      if (item.kind === "mult") user.permMult = (user.permMult || 1) + item.value;
      if (item.kind === "luck") user.permLuck = (user.permLuck || 0) + item.value;
      if (item.kind === "xpMult") user.xpMult = (user.xpMult || 1) + item.value;
      if (item.kind === "bundle") {
        user.coins = (user.coins || 0) + item.coins;
        addXp(user, item.xp);
      }
      scheduleSave();
      syncSelf(client);
      return sendJson(client, { type: "cmd_notice", text: `Purchased ${item.name}!` });
    }

    if (msg.type === "buy_void_item") {
      const item = VOID_SHOP_ITEMS.find((i) => i.id === msg.id);
      if (!item || !deductCurrency(user, "void", item.cost)) return sendJson(client, { type: "cmd_notice", text: "Not enough Void Coins!" });
      if (item.kind === "mult") user.permMult = (user.permMult || 1) + item.value;
      if (item.kind === "luck") user.permLuck = (user.permLuck || 0) + item.value;
      if (item.kind === "xpMult") user.xpMult = (user.xpMult || 1) + item.value;
      if (item.kind === "coins") user.coins = (user.coins || 0) + item.value;
      if (item.kind === "timeskip") user.lastDailyAt = 0;
      if (item.kind === "banana") {
        user.bananaUnlocked = true;
        if (!user.ownedTags.includes("banana_king")) user.ownedTags.push("banana_king");
      }
      scheduleSave();
      syncSelf(client);
      return sendJson(client, { type: "cmd_notice", text: `Purchased ${item.name}!` });
    }

    if (msg.type === "convert_void") {
      // 1 Void Coin = 1000 Gems
      const count = Math.max(1, Math.floor(Number(msg.amount) || 1));
      if (msg.direction === "gems_to_void") {
        if (!deductCurrency(user, "gems", count * 1000)) return sendJson(client, { type: "cmd_notice", text: "Need 1,000 Gems per Void Coin." });
        user.voidCoins = (user.voidCoins || 0) + count;
      } else {
        if (!deductCurrency(user, "void", count)) return sendJson(client, { type: "cmd_notice", text: "Not enough Void Coins." });
        user.gems = (user.gems || 0) + count * 1000;
      }
      scheduleSave();
      syncSelf(client);
      return;
    }

    // --- RNG ROLL ---
    if (msg.type === "unlock_auto_roll") {
      if (user.autoRollUnlocked) return;
      if (!deductCurrency(user, "coins", RNG_AUTO_UNLOCK_COST)) return sendJson(client, { type: "cmd_notice", text: "Need 500 coins!" });
      user.autoRollUnlocked = true;
      scheduleSave();
      syncSelf(client);
      return;
    }

    if (msg.type === "rng_roll") {
      if (!deductCurrency(user, "coins", RNG_ROLL_COST)) return sendJson(client, { type: "rng_result", error: "Not enough coins!" });
      const { luckBonus, coinMult } = getEffectiveMultipliers(user);
      const serverMult = serverLuckBoostUntil > Date.now() ? 2 : 1;
      const totalLuck = (1 + luckBonus) * serverMult;

      // Roll weighted toward rarer items with luck
      const weights = RNG_TABLE.map((r, idx) => (idx < RNG_TABLE.length - 2 ? r.chance * totalLuck : r.chance));
      const total = weights.reduce((a, b) => a + b, 0);
      let roll = Math.random() * total;
      let hit = RNG_TABLE[RNG_TABLE.length - 1];
      for (let i = 0; i < RNG_TABLE.length; i++) {
        roll -= weights[i];
        if (roll <= 0) {
          hit = RNG_TABLE[i];
          break;
        }
      }

      const gainedCoins = hit.coins ? Math.round(hit.coins * Math.min(coinMult, 10)) : 0;
      user.coins += gainedCoins;
      if (hit.gems) user.gems = (user.gems || 0) + hit.gems;
      if (hit.voidCoins) user.voidCoins = (user.voidCoins || 0) + hit.voidCoins;
      if (hit.title && !user.titles.includes(hit.title)) {
        user.titles.push(hit.title);
        if (!user.equippedTitle) user.equippedTitle = hit.title;
      }
      user.stats.rngRolls = (user.stats.rngRolls || 0) + 1;
      addXp(user, 8);
      incrementQuest(user, "rng_rolls", 1);
      scheduleSave();
      syncSelf(client);
      // NO BIG WINS IN MAIN CHAT: only send result to the roller!
      return sendJson(client, { type: "rng_result", result: { ...hit, gainedCoins } });
    }

    // --- PETS & EGGS ---
    if (msg.type === "hatch_egg") {
      const egg = EGGS.find((e) => e.id === msg.eggId);
      if (!egg || !deductCurrency(user, egg.currency, egg.cost)) {
        return sendJson(client, { type: "pet_result", error: "Not enough currency!" });
      }
      const { luckBonus } = getEffectiveMultipliers(user);
      const pet = rollPetFromEgg(egg, luckBonus + (serverLuckBoostUntil > Date.now() ? 1 : 0));
      user.pets.push(pet);
      user.stats.eggsHatched = (user.stats.eggsHatched || 0) + 1;
      addXp(user, 20);
      incrementQuest(user, "eggs_hatched", 1);
      scheduleSave();
      syncSelf(client);
      return sendJson(client, { type: "pet_result", pet });
    }

    if (msg.type === "toggle_pet") {
      const exists = user.pets.some((p) => p.id === msg.petId);
      if (!exists) return;
      const idx = user.equippedPetIds.indexOf(msg.petId);
      if (idx >= 0) user.equippedPetIds.splice(idx, 1);
      else if (user.equippedPetIds.length < 3) user.equippedPetIds.push(msg.petId);
      else return sendJson(client, { type: "cmd_notice", text: "Max 3 pets equipped!" });
      scheduleSave();
      syncSelf(client);
      return;
    }

    if (msg.type === "fuse_pets") {
      const result = fuseGroup(user, msg.petId ? [msg.petId] : null, Boolean(msg.all));
      scheduleSave();
      syncSelf(client);
      return sendJson(client, { type: "cmd_notice", text: result });
    }

    if (msg.type === "sell_pets_rarity") {
      const rarity = String(msg.rarity || "");
      const eq = new Set(user.equippedPetIds);
      const values = { Common: 25, Uncommon: 100, Rare: 500, Epic: 2500, Legendary: 15000, Mythic: 60000, Cosmic: 150000 };
      let sold = 0;
      let earned = 0;
      user.pets = user.pets.filter((p) => {
        if (!eq.has(p.id) && p.rarity === rarity) {
          sold++;
          earned += values[p.rarity] || 50;
          return false;
        }
        return true;
      });
      user.coins += earned;
      scheduleSave();
      syncSelf(client);
      return sendJson(client, { type: "cmd_notice", text: `Sold ${sold} ${rarity} pet(s) for ${earned.toLocaleString()} coins.` });
    }

    // --- TRADING PLAZA ---
    if (msg.type === "create_trade") {
      const pet = user.pets.find((p) => p.id === msg.petId);
      const price = Math.max(1, Math.floor(Number(msg.price) || 0));
      const currency = ["coins", "gems"].includes(msg.currency) ? msg.currency : "coins";
      if (!pet || !price) return;
      user.pets = user.pets.filter((p) => p.id !== pet.id);
      user.equippedPetIds = user.equippedPetIds.filter((id) => id !== pet.id);
      db.trades.push({
        id: `tr_${crypto.randomBytes(5).toString("hex")}`,
        seller: user.username,
        pet,
        price,
        currency,
        createdAt: Date.now(),
      });
      scheduleSave();
      syncSelf(client);
      broadcastAll({ type: "trades_update", trades: db.trades });
      return;
    }

    if (msg.type === "buy_trade") {
      const idx = db.trades.findIndex((t) => t.id === msg.tradeId);
      if (idx === -1) return;
      const trade = db.trades[idx];
      if (normalizeUsername(trade.seller) === normalizeUsername(user.username)) {
        // Cancel own listing
        db.trades.splice(idx, 1);
        user.pets.push(trade.pet);
        scheduleSave();
        syncSelf(client);
        broadcastAll({ type: "trades_update", trades: db.trades });
        return;
      }
      if (!deductCurrency(user, trade.currency, trade.price)) {
        return sendJson(client, { type: "cmd_notice", text: "Not enough funds for this trade!" });
      }
      db.trades.splice(idx, 1);
      user.pets.push(trade.pet);
      const seller = getUserByName(trade.seller);
      if (seller) {
        if (trade.currency === "gems") seller.gems = (seller.gems || 0) + trade.price;
        else seller.coins = (seller.coins || 0) + trade.price;
        sendToUser(seller.username, { type: "self_update", user: publicUser(seller, true) });
      }
      scheduleSave();
      syncSelf(client);
      broadcastAll({ type: "trades_update", trades: db.trades });
      return;
    }

    // --- DAILY, QUESTS, BATTLE PASS ---
    if (msg.type === "claim_daily") {
      const now = Date.now();
      const dayMs = 24 * 60 * 60 * 1000;
      if (user.lastDailyAt && now - user.lastDailyAt < dayMs) {
        const hrs = Math.ceil((dayMs - (now - user.lastDailyAt)) / 3600000);
        return sendJson(client, { type: "cmd_notice", text: `Daily reward ready in ~${hrs} hour(s).` });
      }
      const nextStreak = user.lastDailyAt && now - user.lastDailyAt < dayMs * 2 ? (user.dailyStreak % 7) + 1 : 1;
      const reward = DAILY_REWARDS[nextStreak - 1];
      user.dailyStreak = nextStreak;
      user.lastDailyAt = now;
      user.coins += reward.coins || 0;
      user.gems += reward.gems || 0;
      user.voidCoins += reward.voidCoins || 0;
      if (reward.tag && !user.ownedTags.includes(reward.tag)) user.ownedTags.push(reward.tag);
      scheduleSave();
      syncSelf(client);
      return sendJson(client, { type: "cmd_notice", text: `🎁 Day ${nextStreak} Daily Claimed: ${reward.label}` });
    }

    if (msg.type === "claim_quest") {
      const qState = user.quests.find((q) => q.id === msg.questId);
      const tpl = QUEST_TEMPLATES.find((t) => t.id === msg.questId);
      if (!qState || !tpl || qState.claimed || qState.progress < tpl.target) return;
      qState.claimed = true;
      user.coins += tpl.coins;
      user.gems += tpl.gems;
      user.bpXp = (user.bpXp || 0) + tpl.bpXp;
      scheduleSave();
      syncSelf(client);
      return sendJson(client, { type: "cmd_notice", text: `Quest Complete! +${tpl.coins.toLocaleString()} Coins, +${tpl.gems} Gems, +${tpl.bpXp} BP XP` });
    }

    if (msg.type === "buy_bp_premium") {
      if (user.bpPremium) return;
      if (!deductCurrency(user, "coins", BATTLE_PASS_PREMIUM_COST)) {
        return sendJson(client, { type: "cmd_notice", text: "Need 5,000,000 Coins for Premium Battle Pass!" });
      }
      user.bpPremium = true;
      scheduleSave();
      syncSelf(client);
      return sendJson(client, { type: "cmd_notice", text: "🌟 Unlocked Premium Battle Pass!" });
    }

    if (msg.type === "claim_bp_tier") {
      const tier = BATTLE_PASS_TIERS.find((t) => t.tier === msg.tier);
      if (!tier || user.bpXp < tier.xp) return;
      const track = msg.track === "premium" ? "premium" : "free";
      if (track === "premium" && !user.bpPremium) return;
      const claimedArr = track === "premium" ? user.bpClaimedPrem : user.bpClaimedFree;
      if (claimedArr.includes(tier.tier)) return;
      claimedArr.push(tier.tier);
      const r = tier[track];
      if (r.coins) user.coins += r.coins;
      if (r.gems) user.gems += r.gems;
      if (r.voidCoins) user.voidCoins += r.voidCoins;
      if (r.mult) user.permMult = (user.permMult || 1) + r.mult;
      if (r.luck) user.permLuck = (user.permLuck || 0) + r.luck;
      if (r.tag && !user.ownedTags.includes(r.tag)) user.ownedTags.push(r.tag);
      if (r.effect && !user.ownedEffects.includes(r.effect)) user.ownedEffects.push(r.effect);
      if (r.egg) {
        const egg = EGGS.find((e) => e.id === r.egg);
        if (egg) user.pets.push(rollPetFromEgg(egg, getEffectiveMultipliers(user).luckBonus));
      }
      scheduleSave();
      syncSelf(client);
      return sendJson(client, { type: "cmd_notice", text: `Claimed Tier ${tier.tier} (${track}): ${r.label}` });
    }

    // --- GAMES & CASINO ---
    if (msg.type === "game_bet") {
      const stake = Math.max(0, Math.floor(Number(msg.stake) || 0));
      const payout = Math.max(0, Math.floor(Number(msg.payout) || 0));
      const gemsWon = Math.max(0, Math.floor(Number(msg.gems) || 0));
      if (stake > user.coins) return sendJson(client, { type: "cmd_notice", text: "Not enough coins for bet." });
      const { coinMult } = getEffectiveMultipliers(user);
      const finalPayout = payout > 0 ? Math.round(payout * (1 + Math.min(coinMult - 1, 5) * 0.25)) : 0;
      user.coins = user.coins - stake + finalPayout;
      user.gems += gemsWon;
      user.stats.gamesPlayed = (user.stats.gamesPlayed || 0) + 1;
      if (msg.game === "coinflip" && finalPayout > stake) incrementQuest(user, "coinflips_won", 1);
      if (msg.game === "dino" && Number(msg.score) > (user.stats.dinoBest || 0)) {
        user.stats.dinoBest = Number(msg.score);
      }
      if (typeof msg.unlockTag === "string" && msg.unlockTag) {
        if (!user.titles.includes(msg.unlockTag)) user.titles.push(msg.unlockTag);
      }
      addXp(user, 20);
      incrementQuest(user, "games_played", 1);
      scheduleSave();
      syncSelf(client);
      return;
    }

    if (msg.type === "get_leaderboards") {
      return sendJson(client, { type: "leaderboards", data: buildLeaderboards() });
    }

    // --- FRIENDS & DMs & GROUP CHATS ---
    if (msg.type === "friend_action") {
      const target = getUserByName(msg.username);
      if (!target || normalizeUsername(target.username) === normalizeUsername(user.username)) return;
      const tKey = normalizeUsername(target.username);
      const uKey = normalizeUsername(user.username);
      if (msg.action === "request") {
        if (!user.friends.includes(tKey) && !target.friendRequests.includes(uKey)) {
          target.friendRequests.push(uKey);
          sendToUser(target.username, { type: "self_update", user: publicUser(target, true) });
        }
      } else if (msg.action === "accept") {
        user.friendRequests = user.friendRequests.filter((f) => f !== tKey);
        if (!user.friends.includes(tKey)) user.friends.push(tKey);
        if (!target.friends.includes(uKey)) target.friends.push(uKey);
        sendToUser(target.username, { type: "self_update", user: publicUser(target, true) });
      } else if (msg.action === "decline") {
        user.friendRequests = user.friendRequests.filter((f) => f !== tKey);
      }
      scheduleSave();
      syncSelf(client);
      return;
    }

    if (msg.type === "pin_dm") {
      const tKey = normalizeUsername(msg.username);
      const idx = user.pinnedDms.indexOf(tKey);
      if (idx >= 0) user.pinnedDms.splice(idx, 1);
      else user.pinnedDms.push(tKey);
      scheduleSave();
      syncSelf(client);
      return;
    }

    if (msg.type === "get_dm_history") {
      const key = getDmKey(user.username, msg.withUser);
      return sendJson(client, { type: "dm_history", withUser: msg.withUser, messages: db.dms[key] || [] });
    }

    if (msg.type === "send_dm") {
      const target = getUserByName(msg.to);
      const text = String(msg.text || "").trim().slice(0, MAX_MSG_LEN);
      if (!target || !text) return;
      const key = getDmKey(user.username, target.username);
      if (!db.dms[key]) db.dms[key] = [];
      const dm = { id: `dm_${crypto.randomBytes(5).toString("hex")}`, from: user.username, to: target.username, text, ts: Date.now() };
      db.dms[key].push(dm);
      if (db.dms[key].length > 100) db.dms[key].shift();
      scheduleSave();
      sendJson(client, { type: "dm_message", dm });
      sendToUser(target.username, { type: "dm_message", dm });
      return;
    }

    if (msg.type === "create_group") {
      const name = String(msg.name || "Group Chat").trim().slice(0, 24);
      const members = Array.from(new Set([normalizeUsername(user.username), ...(msg.members || []).map(normalizeUsername)])).filter((m) => db.users[m]);
      if (members.length < 2) return sendJson(client, { type: "cmd_notice", text: "Pick at least 1 other user for a group chat." });
      const gid = `grp_${crypto.randomBytes(5).toString("hex")}`;
      db.groups[gid] = { id: gid, name, members, messages: [] };
      scheduleSave();
      for (const m of members) {
        sendToUser(m, { type: "group_created", group: db.groups[gid] });
      }
      return;
    }

    if (msg.type === "send_group_dm") {
      const grp = db.groups[msg.groupId];
      const text = String(msg.text || "").trim().slice(0, MAX_MSG_LEN);
      if (!grp || !text || !grp.members.includes(normalizeUsername(user.username))) return;
      const entry = { id: `gm_${crypto.randomBytes(5).toString("hex")}`, from: user.username, text, ts: Date.now() };
      grp.messages.push(entry);
      if (grp.messages.length > 100) grp.messages.shift();
      scheduleSave();
      for (const m of grp.members) {
        sendToUser(m, { type: "group_message", groupId: grp.id, message: entry });
      }
      return;
    }

    // --- VC & PRIVATE WEBRTC SIGNALING ---
    if (msg.type === "vc_join") {
      vcMembers.add(client.connId);
      client.vcState = { cam: Boolean(msg.cam), screen: Boolean(msg.screen), muted: Boolean(msg.muted) };
      broadcastAll({ type: "vc_peers", peers: getVcPeers() });
      return;
    }

    if (msg.type === "vc_leave") {
      vcMembers.delete(client.connId);
      broadcastAll({ type: "vc_peers", peers: getVcPeers() });
      return;
    }

    if (msg.type === "vc_state") {
      client.vcState = { cam: Boolean(msg.cam), screen: Boolean(msg.screen), muted: Boolean(msg.muted) };
      broadcastAll({ type: "vc_peers", peers: getVcPeers() });
      return;
    }

    if (msg.type === "rtc_signal") {
      // Relay WebRTC offer/answer/ice to target connId or target username
      if (msg.toConnId) {
        for (const c of clients) {
          if (c.connId === msg.toConnId) {
            sendJson(c, { type: "rtc_signal", fromConnId: client.connId, fromUser: user.username, signal: msg.signal, context: msg.context });
          }
        }
      } else if (msg.toUser) {
        sendToUser(msg.toUser, { type: "rtc_signal", fromConnId: client.connId, fromUser: user.username, signal: msg.signal, context: msg.context });
      }
      return;
    }

    if (msg.type === "call_invite" || msg.type === "call_accept" || msg.type === "call_reject" || msg.type === "call_hangup") {
      sendToUser(msg.toUser, {
        type: msg.type,
        fromUser: user.username,
        fromConnId: client.connId,
        avatarColor: user.avatarColor,
        pfp: user.pfp || "",
      });
    }
  }

  function sendAuthSuccess(c) {
    const db = getDb();
    const uKey = normalizeUsername(c.user.username);
    const userGroups = Object.values(db.groups).filter((g) => g.members.includes(uKey));
    sendJson(c, {
      type: "auth_ok",
      user: publicUser(c.user, true),
      multipliers: getEffectiveMultipliers(c.user),
      channels: db.channels,
      channel: c.channel,
      messages: db.messages[c.channel] || [],
      catalogs: getCatalogs(),
      trades: db.trades,
      groups: userGroups,
      vcPeers: getVcPeers(),
      serverLuckBoostUntil,
      presence: buildPresenceSnapshot(),
    });
  }

  function processFrames() {
    while (client.buffer.length >= 2) {
      const b0 = client.buffer[0];
      const b1 = client.buffer[1];
      const fin = (b0 & 0x80) !== 0;
      const opcode = b0 & 0x0f;
      const masked = (b1 & 0x80) !== 0;
      let payloadLen = b1 & 0x7f;
      let offset = 2;

      if (payloadLen === 126) {
        if (client.buffer.length < 4) return;
        payloadLen = client.buffer.readUInt16BE(2);
        offset = 4;
      } else if (payloadLen === 127) {
        if (client.buffer.length < 10) return;
        const bigLen = client.buffer.readBigUInt64BE(2);
        if (bigLen > BigInt(MAX_PAYLOAD)) return cleanupClient(client);
        payloadLen = Number(bigLen);
        offset = 10;
      }

      if (payloadLen > MAX_PAYLOAD) return cleanupClient(client);
      const maskLen = masked ? 4 : 0;
      if (client.buffer.length < offset + maskLen + payloadLen) return;

      let payload = client.buffer.subarray(offset + maskLen, offset + maskLen + payloadLen);
      if (masked) {
        const mask = client.buffer.subarray(offset, offset + 4);
        const unmasked = Buffer.allocUnsafe(payloadLen);
        for (let i = 0; i < payloadLen; i++) unmasked[i] = payload[i] ^ mask[i & 3];
        payload = unmasked;
      }
      client.buffer = client.buffer.subarray(offset + maskLen + payloadLen);

      if (opcode === 0x8) {
        try {
          socket.write(encodeFrame(0x8, Buffer.alloc(0)));
        } catch {}
        return cleanupClient(client);
      }
      if (opcode === 0x9) {
        try {
          socket.write(encodeFrame(0xa, payload));
        } catch {
          return cleanupClient(client);
        }
        continue;
      }
      if (opcode === 0xa) continue;

      if (opcode === 0x1 || opcode === 0x2) {
        if (fin) onMessage(payload.toString("utf8"));
        else {
          client.fragmentOpcode = opcode;
          client.fragments = [payload];
        }
      } else if (opcode === 0x0 && client.fragmentOpcode !== null) {
        client.fragments.push(payload);
        if (fin) {
          const full = Buffer.concat(client.fragments);
          client.fragments = [];
          client.fragmentOpcode = null;
          onMessage(full.toString("utf8"));
        }
      }
    }
  }

  socket.on("data", (chunk) => {
    client.buffer = Buffer.concat([client.buffer, chunk]);
    if (client.buffer.length > MAX_PAYLOAD * 2) return cleanupClient(client);
    processFrames();
  });
  socket.on("close", () => cleanupClient(client));
  socket.on("error", () => cleanupClient(client));
  if (client.buffer.length) processFrames();
}

function deductCurrency(user, currency, amount) {
  if (currency === "gems") {
    if ((user.gems || 0) < amount) return false;
    user.gems -= amount;
    return true;
  }
  if (currency === "void") {
    if ((user.voidCoins || 0) < amount) return false;
    user.voidCoins -= amount;
    return true;
  }
  if ((user.coins || 0) < amount) return false;
  user.coins -= amount;
  return true;
}

function toggleEquipTag(user, tagId) {
  const idx = user.equippedTags.indexOf(tagId);
  if (idx >= 0) {
    user.equippedTags.splice(idx, 1);
  } else {
    if (user.equippedTags.length >= 2) user.equippedTags.shift();
    user.equippedTags.push(tagId);
  }
}

function fuseGroup(user, petIds, all) {
  const mutOrder = PET_MUTATIONS.map((m) => m.id);
  const eq = new Set(user.equippedPetIds);
  let fusedCount = 0;

  const groups = new Map();
  for (const p of user.pets) {
    if (eq.has(p.id)) continue;
    const key = `${p.name}::${p.mutation}`;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(p);
  }

  for (const [, list] of groups) {
    const mutIdx = mutOrder.indexOf(list[0].mutation);
    if (mutIdx === -1 || mutIdx >= mutOrder.length - 1) continue;
    if (!all && petIds && !list.some((p) => petIds.includes(p.id))) continue;

    while (list.length >= 3) {
      const consumed = list.splice(0, 3);
      const ids = new Set(consumed.map((c) => c.id));
      user.pets = user.pets.filter((p) => !ids.has(p.id));
      user.pets.push({
        ...consumed[0],
        id: `pet_${crypto.randomBytes(5).toString("hex")}`,
        mutation: mutOrder[mutIdx + 1],
        hatchedAt: Date.now(),
      });
      fusedCount++;
      if (!all) break;
    }
  }
  return fusedCount ? `Fused ${fusedCount} upgraded pet(s)!` : "Need 3 unequipped identical pets of the same mutation to fuse.";
}
