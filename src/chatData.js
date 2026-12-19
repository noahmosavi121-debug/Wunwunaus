import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DATA_DIR = path.join(ROOT_DIR, "data");
const DB_PATH = path.join(DATA_DIR, "chat-db.json");

export const OWNER_USERNAME = "jsaguy";

export const RANK_LEVEL = {
  user: 0,
  admin: 1,
  mod: 2,
  manager: 3,
  "co-owner": 4,
  owner: 5,
};

export const ALLOWED_SWEARS = new Set(["fu@k", "s^it", "dang"]);

const SLUR_PATTERNS = [
  /\bn[i1!|]gg[ae3r]s?\b/i,
  /\bf[a@4]gg?[o0]ts?\b/i,
  /\bk[i1!]k[e3]s?\b/i,
  /\bch[i1!]nks?\b/i,
  /\bsp[i1!]cs?\b/i,
  /\btr[a@4]nn[y1i]e?s?\b/i,
  /\br[e3]t[a@4]rds?\b/i,
  /\bw[e3]tb[a@4]cks?\b/i,
];

export const NAME_EFFECTS = [
  { id: "none", name: "Default", cost: 0, currency: "coins" },
  { id: "rainbow", name: "Rainbow Wave", cost: 250, currency: "coins" },
  { id: "neon", name: "Neon Cyan Glow", cost: 400, currency: "coins" },
  { id: "fire", name: "Inferno Fire", cost: 600, currency: "coins" },
  { id: "ice", name: "Frostbite Ice", cost: 600, currency: "coins" },
  { id: "gold", name: "24K Gold Shimmer", cost: 1000, currency: "coins" },
  { id: "glitch", name: "Cyber Glitch", cost: 1200, currency: "coins" },
  { id: "matrix", name: "Matrix Code", cost: 1500, currency: "coins" },
  { id: "sunset", name: "Sunset Gradient", cost: 1800, currency: "coins" },
  { id: "toxic", name: "Toxic Slime", cost: 2000, currency: "coins" },
  { id: "galaxy", name: "Deep Galaxy", cost: 2500, currency: "coins" },
  { id: "bloodmoon", name: "Bloodmoon Pulse", cost: 3000, currency: "coins" },
  { id: "electric", name: "Electric Volt", cost: 3500, currency: "coins" },
  { id: "pastel", name: "Pastel Dream", cost: 4000, currency: "coins" },
  { id: "shadow", name: "Shadow Smoke", cost: 5000, currency: "coins" },
  { id: "holo", name: "Holographic Prism", cost: 7500, currency: "coins" },
  { id: "plasma", name: "Plasma Core", cost: 10000, currency: "coins" },
  { id: "diamond", name: "Diamond Sparkle", cost: 15000, currency: "coins" },
  { id: "emerald", name: "Emerald Aura", cost: 20000, currency: "coins" },
  { id: "crimson", name: "Crimson Royal", cost: 25000, currency: "coins" },
  { id: "starlight", name: "Starlight Twinkle", cost: 35000, currency: "coins" },
  { id: "obsidian", name: "Obsidian Edge", cost: 50000, currency: "coins" },
  { id: "celestial", name: "Celestial Halo", cost: 50, currency: "gems" },
  { id: "supernova", name: "Supernova Burst", cost: 150, currency: "gems" },
  { id: "voidpulse", name: "Void Pulse", cost: 5, currency: "void" },
  { id: "singularity", name: "Singularity God", cost: 50, currency: "void" },
];

export const TAG_SHOP = [
  { id: "cool", name: "COOL", color: "#38bdf8", cost: 100, currency: "coins" },
  { id: "hungry", name: "HUNGRY", color: "#fb923c", cost: 100, currency: "coins" },
  { id: "gamer", name: "GAMER", color: "#a78bfa", cost: 250, currency: "coins" },
  { id: "chill", name: "CHILL", color: "#34d399", cost: 300, currency: "coins" },
  { id: "sleepy", name: "SLEEPY", color: "#94a3b8", cost: 350, currency: "coins" },
  { id: "pro", name: "PRO", color: "#facc15", cost: 500, currency: "coins" },
  { id: "noob", name: "NOOB", color: "#f87171", cost: 500, currency: "coins" },
  { id: "vip", name: "VIP", color: "#fbbf24", cost: 1500, currency: "coins" },
  { id: "rich", name: "RICH", color: "#22c55e", cost: 5000, currency: "coins" },
  { id: "sigma", name: "SIGMA", color: "#6366f1", cost: 7500, currency: "coins" },
  { id: "demon", name: "DEMON", color: "#ef4444", cost: 10000, currency: "coins" },
  { id: "angel", name: "ANGEL", color: "#e0f2fe", cost: 10000, currency: "coins" },
  { id: "billionaire", name: "BILLIONAIRE", color: "#10b981", cost: 250000, currency: "coins" },
  { id: "addicted", name: "ADDICTED", color: "#ec4899", cost: 500000, currency: "coins", special: true },
  { id: "gemlord", name: "GEM LORD", color: "#06b6d4", cost: 100, currency: "gems" },
  { id: "mythic", name: "MYTHIC", color: "#d946ef", cost: 500, currency: "gems" },
  { id: "reality", name: "REALITY BENDER", color: "#8b5cf6", cost: 10, currency: "void" },
  { id: "banana_king", name: "BANANA", color: "#fde047", cost: 1000000, currency: "void", grantsEveryone: true },
];

export const GEM_SHOP_ITEMS = [
  { id: "gem_mult_2x", name: "2x Coin Multiplier (Perm)", desc: "Stacks +1x coin multiplier forever", cost: 25, kind: "mult", value: 1 },
  { id: "gem_mult_5x", name: "5x Coin Multiplier (Perm)", desc: "Stacks +4x coin multiplier forever", cost: 100, kind: "mult", value: 4 },
  { id: "gem_luck_25", name: "Lucky Clover (+25% Luck)", desc: "Permanent +25% RNG & Egg luck", cost: 40, kind: "luck", value: 0.25 },
  { id: "gem_luck_100", name: "Golden Horseshoe (+100% Luck)", desc: "Permanent +100% RNG & Egg luck", cost: 150, kind: "luck", value: 1.0 },
  { id: "gem_xp_2x", name: "2x XP Core", desc: "Permanent +100% XP gain", cost: 50, kind: "xpMult", value: 1 },
  { id: "gem_auto_roll", name: "Gem Overclock", desc: "Instant 25,000 Coins + 500 XP", cost: 15, kind: "bundle", coins: 25000, xp: 500 },
];

export const VOID_SHOP_ITEMS = [
  { id: "void_mult_25x", name: "Cosmic Multiplier (+25x)", desc: "Insane permanent +25x coin multiplier", cost: 5, kind: "mult", value: 25 },
  { id: "void_luck_200", name: "Infinite Luck Core (+200%)", desc: "Permanent +200% RNG & Pet luck", cost: 8, kind: "luck", value: 2.0 },
  { id: "void_xp_10x", name: "Hyper XP Singularity (+10x)", desc: "Permanent +10x XP gain", cost: 6, kind: "xpMult", value: 10 },
  { id: "void_coin_vault", name: "Void Vault (50M Coins)", desc: "Grants 50,000,000 Coins instantly", cost: 10, kind: "coins", value: 50000000 },
  { id: "void_timeskip", name: "Time Skip Token", desc: "Resets your daily cooldown so you can claim again", cost: 3, kind: "timeskip" },
  { id: "banana_troll", name: "BANANA (Troll Item)", desc: "Allows you to use @everyone in chat + BANANA tag!", cost: 1000000, kind: "banana" },
];

export const PET_MUTATIONS = [
  { id: "Normal", mult: 1.0, weight: 70, color: "#94a3b8" },
  { id: "Shiny", mult: 1.5, weight: 16, color: "#38bdf8" },
  { id: "Golden", mult: 2.2, weight: 8, color: "#facc15" },
  { id: "Rainbow", mult: 3.5, weight: 4, color: "#f472b6" },
  { id: "Void", mult: 6.0, weight: 1.5, color: "#a855f7" },
  { id: "Glitched", mult: 10.0, weight: 0.5, color: "#22d3ee" },
];

export const EGGS = [
  {
    id: "basic_egg",
    name: "Basic Egg",
    cost: 100,
    currency: "coins",
    color: "#cbd5e1",
    pets: [
      { name: "Slime", rarity: "Common", luck: 0.02, mult: 0.05, weight: 60 },
      { name: "Puppy", rarity: "Uncommon", luck: 0.04, mult: 0.1, weight: 30 },
      { name: "Fox", rarity: "Rare", luck: 0.08, mult: 0.2, weight: 10 },
    ],
  },
  {
    id: "forest_egg",
    name: "Forest Egg",
    cost: 1000,
    currency: "coins",
    color: "#4ade80",
    pets: [
      { name: "Owl", rarity: "Common", luck: 0.05, mult: 0.12, weight: 55 },
      { name: "Wolf", rarity: "Uncommon", luck: 0.1, mult: 0.22, weight: 30 },
      { name: "Spirit Deer", rarity: "Rare", luck: 0.18, mult: 0.4, weight: 12 },
      { name: "Forest Dragon", rarity: "Epic", luck: 0.35, mult: 0.75, weight: 3 },
    ],
  },
  {
    id: "ocean_egg",
    name: "Ocean Egg",
    cost: 5000,
    currency: "coins",
    color: "#38bdf8",
    pets: [
      { name: "Pufferfish", rarity: "Uncommon", luck: 0.12, mult: 0.28, weight: 50 },
      { name: "Shark", rarity: "Rare", luck: 0.22, mult: 0.5, weight: 32 },
      { name: "Kraken", rarity: "Epic", luck: 0.45, mult: 0.9, weight: 15 },
      { name: "Leviathan", rarity: "Legendary", luck: 0.8, mult: 1.6, weight: 3 },
    ],
  },
  {
    id: "volcano_egg",
    name: "Volcano Egg",
    cost: 20000,
    currency: "coins",
    color: "#f97316",
    pets: [
      { name: "Magma Imp", rarity: "Rare", luck: 0.28, mult: 0.65, weight: 50 },
      { name: "Phoenix", rarity: "Epic", luck: 0.55, mult: 1.2, weight: 35 },
      { name: "Inferno Wyrm", rarity: "Legendary", luck: 1.0, mult: 2.2, weight: 15 },
    ],
  },
  {
    id: "cyber_egg",
    name: "Cyber Egg",
    cost: 50000,
    currency: "coins",
    color: "#22d3ee",
    pets: [
      { name: "Mecha Cat", rarity: "Rare", luck: 0.4, mult: 0.9, weight: 48 },
      { name: "Cyber Falcon", rarity: "Epic", luck: 0.8, mult: 1.8, weight: 34 },
      { name: "Quantum Droid", rarity: "Legendary", luck: 1.5, mult: 3.0, weight: 15 },
      { name: "AI Overlord", rarity: "Mythic", luck: 2.5, mult: 5.0, weight: 3 },
    ],
  },
  {
    id: "celestial_egg",
    name: "Celestial Egg",
    cost: 100000,
    currency: "coins",
    color: "#facc15",
    pets: [
      { name: "Star Sprite", rarity: "Epic", luck: 1.0, mult: 2.2, weight: 45 },
      { name: "Solar Griffin", rarity: "Legendary", luck: 1.8, mult: 4.0, weight: 38 },
      { name: "Astral Seraph", rarity: "Mythic", luck: 3.2, mult: 7.0, weight: 17 },
    ],
  },
  {
    id: "omega_egg",
    name: "Omega Galaxy Egg",
    cost: 200000,
    currency: "coins",
    color: "#c084fc",
    pets: [
      { name: "Nebula Kitsune", rarity: "Legendary", luck: 2.2, mult: 5.0, weight: 50 },
      { name: "Supernova Dragon", rarity: "Mythic", luck: 4.0, mult: 9.0, weight: 38 },
      { name: "Cosmic Titan", rarity: "Cosmic", luck: 7.5, mult: 16.0, weight: 12 },
    ],
  },
  {
    id: "gem_egg",
    name: "Crystal Gem Egg",
    cost: 50,
    currency: "gems",
    color: "#06b6d4",
    pets: [
      { name: "Diamond Golem", rarity: "Mythic", luck: 5.0, mult: 12.0, weight: 70 },
      { name: "Prism Phoenix", rarity: "Cosmic", luck: 10.0, mult: 24.0, weight: 30 },
    ],
  },
  {
    id: "void_egg",
    name: "Void Singularity Egg",
    cost: 5,
    currency: "void",
    color: "#7c3aed",
    pets: [
      { name: "Void Stalker", rarity: "Cosmic", luck: 15.0, mult: 35.0, weight: 65 },
      { name: "Abyssal God", rarity: "Void", luck: 30.0, mult: 75.0, weight: 35 },
    ],
  },
];

export const RNG_ROLL_COST = 10;
export const RNG_AUTO_UNLOCK_COST = 500;

export const RNG_TABLE = [
  { id: "gambler", name: "GAMBLER", rarity: "0.1% Exclusive", chance: 0.001, title: "GAMBLER", coins: 50000, gems: 25, color: "#fde047" },
  { id: "void_shard", name: "Void Shard", rarity: "0.4% Cosmic", chance: 0.004, voidCoins: 1, coins: 10000, color: "#a855f7" },
  { id: "diamond_jackpot", name: "Diamond Jackpot", rarity: "1.0% Mythic", chance: 0.01, gems: 15, coins: 15000, color: "#22d3ee" },
  { id: "royal_crown", name: "High Roller", rarity: "2.5% Legendary", chance: 0.025, title: "HIGH ROLLER", coins: 5000, gems: 5, color: "#facc15" },
  { id: "lucky_star", name: "Lucky Star", rarity: "4% Epic", chance: 0.04, title: "LUCKY STAR", coins: 2000, gems: 2, color: "#f472b6" },
  { id: "emerald_stash", name: "Emerald Stash", rarity: "7% Rare", chance: 0.07, coins: 800, gems: 1, color: "#34d399" },
  { id: "gold_pouch", name: "Gold Pouch", rarity: "15% Uncommon", chance: 0.15, coins: 250, color: "#fbbf24" },
  { id: "silver_coin", name: "Silver Coins", rarity: "25% Common", chance: 0.25, coins: 50, color: "#cbd5e1" },
  { id: "pocket_lint", name: "Pocket Lint", rarity: "45% Dud", chance: 0.45, coins: 5, color: "#64748b" },
];

export const DAILY_REWARDS = [
  { day: 1, coins: 1000, gems: 1, label: "1,000 Coins + 1 Gem" },
  { day: 2, coins: 5000, gems: 3, label: "5,000 Coins + 3 Gems" },
  { day: 3, coins: 25000, gems: 8, label: "25,000 Coins + 8 Gems" },
  { day: 4, coins: 150000, gems: 20, label: "150,000 Coins + 20 Gems" },
  { day: 5, coins: 10000000, gems: 100, tag: "addicted", label: "10,000,000 Coins + 100 Gems + ADDICTED Tag!" },
  { day: 6, coins: 15000000, gems: 150, label: "15,000,000 Coins + 150 Gems" },
  { day: 7, coins: 25000000, gems: 300, voidCoins: 2, label: "25M Coins + 300 Gems + 2 Void Coins!" },
];

export const BATTLE_PASS_PREMIUM_COST = 5000000;
export const BATTLE_PASS_TIERS = [
  { tier: 1, xp: 100, free: { coins: 500, label: "500 Coins" }, premium: { coins: 5000, gems: 2, label: "5,000 Coins + 2 Gems" } },
  { tier: 2, xp: 220, free: { coins: 1000, label: "1,000 Coins" }, premium: { tag: "pro", coins: 10000, label: "PRO Tag + 10K Coins" } },
  { tier: 3, xp: 360, free: { gems: 1, label: "1 Gem" }, premium: { effect: "neon", gems: 5, label: "Neon Effect + 5 Gems" } },
  { tier: 4, xp: 520, free: { coins: 2500, label: "2,500 Coins" }, premium: { egg: "forest_egg", label: "Free Forest Egg" } },
  { tier: 5, xp: 700, free: { tag: "chill", label: "CHILL Tag" }, premium: { coins: 50000, gems: 10, label: "50K Coins + 10 Gems" } },
  { tier: 6, xp: 900, free: { coins: 5000, label: "5,000 Coins" }, premium: { effect: "fire", label: "Inferno Fire Effect" } },
  { tier: 7, xp: 1150, free: { gems: 2, label: "2 Gems" }, premium: { mult: 1, label: "+1x Coin Multiplier" } },
  { tier: 8, xp: 1450, free: { coins: 10000, label: "10,000 Coins" }, premium: { egg: "ocean_egg", gems: 15, label: "Ocean Egg + 15 Gems" } },
  { tier: 9, xp: 1800, free: { effect: "rainbow", label: "Rainbow Wave Effect" }, premium: { coins: 150000, label: "150,000 Coins" } },
  { tier: 10, xp: 2200, free: { gems: 5, coins: 25000, label: "25K Coins + 5 Gems" }, premium: { luck: 0.25, gems: 25, label: "+25% Luck + 25 Gems" } },
  { tier: 11, xp: 2650, free: { coins: 35000, label: "35,000 Coins" }, premium: { effect: "galaxy", label: "Deep Galaxy Effect" } },
  { tier: 12, xp: 3150, free: { tag: "gamer", label: "GAMER Tag" }, premium: { egg: "volcano_egg", label: "Free Volcano Egg" } },
  { tier: 13, xp: 3700, free: { coins: 50000, label: "50,000 Coins" }, premium: { gems: 40, label: "40 Gems" } },
  { tier: 14, xp: 4300, free: { gems: 8, label: "8 Gems" }, premium: { effect: "holo", coins: 300000, label: "Holo Effect + 300K Coins" } },
  { tier: 15, xp: 5000, free: { egg: "ocean_egg", label: "Free Ocean Egg" }, premium: { voidCoins: 1, label: "1 Void Coin!" } },
  { tier: 16, xp: 5800, free: { coins: 100000, label: "100,000 Coins" }, premium: { egg: "cyber_egg", label: "Free Cyber Egg" } },
  { tier: 17, xp: 6700, free: { gems: 12, label: "12 Gems" }, premium: { mult: 2, label: "+2x Coin Multiplier" } },
  { tier: 18, xp: 7700, free: { effect: "gold", label: "24K Gold Shimmer" }, premium: { gems: 75, coins: 500000, label: "75 Gems + 500K Coins" } },
  { tier: 19, xp: 8800, free: { coins: 250000, label: "250,000 Coins" }, premium: { egg: "celestial_egg", label: "Celestial Egg" } },
  { tier: 20, xp: 10000, free: { gems: 25, label: "25 Gems" }, premium: { voidCoins: 2, tag: "mythic", label: "2 Void Coins + MYTHIC Tag" } },
  { tier: 21, xp: 11500, free: { coins: 500000, label: "500,000 Coins" }, premium: { effect: "celestial", label: "Celestial Halo Effect" } },
  { tier: 22, xp: 13200, free: { egg: "volcano_egg", label: "Volcano Egg" }, premium: { egg: "omega_egg", label: "Omega Galaxy Egg (200K)" } },
  { tier: 23, xp: 15000, free: { gems: 40, label: "40 Gems" }, premium: { luck: 0.5, gems: 120, label: "+50% Luck + 120 Gems" } },
  { tier: 24, xp: 17000, free: { coins: 1000000, label: "1,000,000 Coins" }, premium: { voidCoins: 3, label: "3 Void Coins" } },
  { tier: 25, xp: 20000, free: { gems: 100, coins: 2000000, label: "2M Coins + 100 Gems" }, premium: { voidCoins: 10, effect: "singularity", tag: "reality", label: "10 Void Coins + Singularity + REALITY BENDER" } },
];

export const QUEST_TEMPLATES = [
  { id: "q_msg_30", title: "Chatterbox", desc: "Send 30 messages (Battle Pass Quest)", type: "messages", target: 30, coins: 5000, gems: 2, bpXp: 250 },
  { id: "q_msg_50", title: "Active Member", desc: "Send 50 messages", type: "messages", target: 50, coins: 12000, gems: 5, bpXp: 400 },
  { id: "q_flip_3", title: "Coin Tosser", desc: "Win 3 coin flips", type: "coinflips_won", target: 3, coins: 3000, gems: 2, bpXp: 200 },
  { id: "q_games_5", title: "Arcade Regular", desc: "Play 5 arcade or casino games", type: "games_played", target: 5, coins: 8000, gems: 4, bpXp: 350 },
  { id: "q_hatch_3", title: "Pet Breeder", desc: "Hatch 3 pet eggs", type: "eggs_hatched", target: 3, coins: 6000, gems: 3, bpXp: 300 },
  { id: "q_roll_10", title: "Risk Taker", desc: "Do 10 Lucky Rolls", type: "rng_rolls", target: 10, coins: 4000, gems: 2, bpXp: 250 },
];

export const DEFAULT_CHANNELS = [
  { id: "general", name: "general", locked: false },
  { id: "games", name: "games", locked: false },
  { id: "off-topic", name: "off-topic", locked: false },
  { id: "trading", name: "trading", locked: false },
];

const defaultDb = () => ({
  users: {},
  terminatedTokens: [],
  channels: [...DEFAULT_CHANNELS],
  messages: {
    general: [],
    games: [],
    "off-topic": [],
    trading: [],
  },
  dms: {},
  groups: {},
  docs: {},
  trades: [],
  nextId: 1,
});

let db = defaultDb();
let saveTimer = null;

const RAW_UPSTASH_URL = (process.env.UPSTASH_REDIS_REST_URL || "").trim().replace(/\/$/, "");
const UPSTASH_URL = (() => {
  if (!RAW_UPSTASH_URL) return "";
  try {
    const parsed = new URL(RAW_UPSTASH_URL);
    if (parsed.protocol === "https:" || parsed.protocol === "http:") return RAW_UPSTASH_URL;
  } catch {}
  console.warn("Upstash sync disabled: UPSTASH_REDIS_REST_URL is not a valid http(s) URL. Using local JSON storage.");
  return "";
})();
const UPSTASH_TOKEN = (process.env.UPSTASH_REDIS_REST_TOKEN || "").trim();
const UPSTASH_KEY = "hydrogen_chat_db_v1";

function hydrateDb(parsed) {
  db = { ...defaultDb(), ...parsed };
  if (!db.docs) db.docs = {};
  if (!db.channels?.length) db.channels = [...DEFAULT_CHANNELS];
  for (const ch of db.channels) {
    if (!db.messages[ch.id]) db.messages[ch.id] = [];
  }
}

export function loadDb() {
  try {
    if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
    if (fs.existsSync(DB_PATH)) {
      hydrateDb(JSON.parse(fs.readFileSync(DB_PATH, "utf8")));
    }
  } catch (err) {
    console.error("Failed to load chat DB, starting fresh:", err.message);
  }
  if (UPSTASH_URL && UPSTASH_TOKEN) {
    fetch(`${UPSTASH_URL}/get/${UPSTASH_KEY}`, {
      headers: { Authorization: `Bearer ${UPSTASH_TOKEN}` },
    })
      .then((r) => r.json())
      .then((j) => {
        if (j?.result) {
          hydrateDb(JSON.parse(j.result));
          console.log("☁️ Synced chat DB from Upstash Redis");
        }
      })
      .catch((e) => console.error("Upstash load error:", e.message));
  }
  return db;
}

export function scheduleSave() {
  if (saveTimer) return;
  saveTimer = setTimeout(() => {
    saveTimer = null;
    const raw = JSON.stringify(db);
    try {
      if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
      const tmp = `${DB_PATH}.tmp`;
      fs.writeFileSync(tmp, raw, "utf8");
      fs.renameSync(tmp, DB_PATH);
    } catch (err) {
      console.error("Failed to save chat DB:", err.message);
    }
    if (UPSTASH_URL && UPSTASH_TOKEN) {
      fetch(`${UPSTASH_URL}/set/${UPSTASH_KEY}`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${UPSTASH_TOKEN}`,
          "Content-Type": "text/plain",
        },
        body: raw,
      }).catch((e) => console.error("Upstash save error:", e.message));
    }
  }, 400);
}

export function getDb() {
  return db;
}

export function hashPassword(password, salt = null) {
  const s = salt || crypto.randomBytes(16).toString("hex");
  const hash = crypto.pbkdf2Sync(String(password), s, 10000, 32, "sha256").toString("hex");
  return `${s}:${hash}`;
}

export function verifyPassword(password, stored) {
  if (!stored || !stored.includes(":")) return false;
  const [s, orig] = stored.split(":");
  const hash = crypto.pbkdf2Sync(String(password), s, 10000, 32, "sha256").toString("hex");
  return crypto.timingSafeEqual(Buffer.from(hash, "hex"), Buffer.from(orig, "hex"));
}

export function normalizeUsername(name) {
  return String(name || "").trim().toLowerCase();
}

export function getUserByName(name) {
  return db.users[normalizeUsername(name)] || null;
}

export function createUserRecord({ username, password, avatarColor, pfpDataUrl }) {
  const key = normalizeUsername(username);
  const isOwner = key === OWNER_USERNAME;
  const now = Date.now();
  const user = {
    id: `u_${db.nextId++}`,
    username: username.trim(),
    passwordHash: hashPassword(password),
    avatarColor: avatarColor || "#60a5fa",
    pfp: pfpDataUrl || "",
    nameColor: "",
    nameEffect: "none",
    ownedEffects: ["none"],
    ownedTags: [],
    equippedTags: [],
    customTags: [],
    titles: [],
    equippedTitle: "",
    rank: isOwner ? "owner" : "user",
    coins: isOwner ? 1000000 : 100,
    gems: isOwner ? 1000 : 0,
    voidCoins: isOwner ? 100 : 0,
    permMult: 1,
    permLuck: 0,
    xpMult: 1,
    xp: 0,
    level: 1,
    autoRollUnlocked: false,
    bananaUnlocked: isOwner,
    pets: [],
    equippedPetIds: [],
    friends: [],
    friendRequests: [],
    pinnedDms: [],
    mutedUntil: 0,
    bannedUntil: 0,
    permBanned: false,
    terminated: false,
    slurStrikes: 0,
    spamStrikes: 0,
    dailyStreak: 0,
    lastDailyAt: 0,
    bpXp: 0,
    bpPremium: false,
    bpClaimedFree: [],
    bpClaimedPrem: [],
    quests: QUEST_TEMPLATES.map((q) => ({ id: q.id, progress: 0, claimed: false })),
    stats: {
      messages: 0,
      timeOnlineMs: 0,
      gamesPlayed: 0,
      coinflipsWon: 0,
      eggsHatched: 0,
      rngRolls: 0,
      dinoBest: 0,
      joinedAt: now,
    },
    lastSeen: now,
  };
  db.users[key] = user;
  scheduleSave();
  return user;
}

export function publicUser(u, includePrivate = false) {
  if (!u) return null;
  const base = {
    id: u.id,
    username: u.username,
    avatarColor: u.avatarColor,
    pfp: u.pfp || "",
    nameColor: u.nameColor || "",
    nameEffect: u.nameEffect || "none",
    equippedTags: u.equippedTags || [],
    customTags: u.customTags || [],
    equippedTitle: u.equippedTitle || "",
    rank: normalizeUsername(u.username) === OWNER_USERNAME ? "owner" : u.rank || "user",
    level: u.level || 1,
    osVibeColor: u.osVibeColor || "",
    osStatus: u.osStatus || "",
    osStreak: u.osStreak || u.dailyStreak || 0,
    nowPlaying: u.nowPlaying || "",
    coins: u.coins || 0,
    gems: u.gems || 0,
    voidCoins: u.voidCoins || 0,
    xp: u.xp || 0,
    stats: u.stats || {},
    lastSeen: u.lastSeen || 0,
    terminated: Boolean(u.terminated),
    permBanned: Boolean(u.permBanned),
  };
  if (includePrivate) {
    Object.assign(base, {
      ownedEffects: u.ownedEffects || ["none"],
      ownedTags: u.ownedTags || [],
      titles: u.titles || [],
      permMult: u.permMult || 1,
      permLuck: u.permLuck || 0,
      xpMult: u.xpMult || 1,
      autoRollUnlocked: Boolean(u.autoRollUnlocked),
      bananaUnlocked: Boolean(u.bananaUnlocked) || base.rank === "owner",
      pets: u.pets || [],
      equippedPetIds: u.equippedPetIds || [],
      friends: u.friends || [],
      friendRequests: u.friendRequests || [],
      pinnedDms: u.pinnedDms || [],
      dailyStreak: u.dailyStreak || 0,
      lastDailyAt: u.lastDailyAt || 0,
      bpXp: u.bpXp || 0,
      bpPremium: Boolean(u.bpPremium),
      bpClaimedFree: u.bpClaimedFree || [],
      bpClaimedPrem: u.bpClaimedPrem || [],
      quests: u.quests || [],
      mutedUntil: u.mutedUntil || 0,
      bannedUntil: u.bannedUntil || 0,
    });
  }
  return base;
}

export function getEffectiveMultipliers(user) {
  let coinMult = user.permMult || 1;
  let luckBonus = user.permLuck || 0;
  const equipped = new Set(user.equippedPetIds || []);
  for (const p of user.pets || []) {
    if (equipped.has(p.id)) {
      const mut = PET_MUTATIONS.find((m) => m.id === p.mutation) || PET_MUTATIONS[0];
      coinMult += p.mult * mut.mult;
      luckBonus += p.luck * mut.mult;
    }
  }
  return { coinMult, luckBonus, xpMult: user.xpMult || 1 };
}

export function addXp(user, amount) {
  const { xpMult } = getEffectiveMultipliers(user);
  user.xp = (user.xp || 0) + Math.round(amount * xpMult);
  user.bpXp = (user.bpXp || 0) + Math.round(amount * xpMult);
  while (user.xp >= (user.level || 1) * 150) {
    user.xp -= (user.level || 1) * 150;
    user.level = (user.level || 1) + 1;
  }
}

export function incrementQuest(user, type, amount = 1) {
  if (!Array.isArray(user.quests)) {
    user.quests = QUEST_TEMPLATES.map((q) => ({ id: q.id, progress: 0, claimed: false }));
  }
  for (const qState of user.quests) {
    const tpl = QUEST_TEMPLATES.find((t) => t.id === qState.id);
    if (tpl && tpl.type === type && !qState.claimed) {
      qState.progress = Math.min(tpl.target, (qState.progress || 0) + amount);
    }
  }
}

export function containsSlur(text) {
  if (!text) return false;
  const cleaned = String(text)
    .split(/\s+/)
    .filter((w) => !ALLOWED_SWEARS.has(w.toLowerCase()))
    .join(" ");
  return SLUR_PATTERNS.some((re) => re.test(cleaned));
}

export function canActOn(actor, target) {
  const actorRank = normalizeUsername(actor.username) === OWNER_USERNAME ? "owner" : actor.rank || "user";
  const targetRank = normalizeUsername(target.username) === OWNER_USERNAME ? "owner" : target.rank || "user";
  if (actorRank === "owner") return targetRank !== "owner" || actor.id === target.id;
  if (targetRank === "owner") return false;
  return (RANK_LEVEL[actorRank] || 0) > (RANK_LEVEL[targetRank] || 0);
}

export function rollPetFromEgg(egg, luckBonus = 0) {
  const weights = egg.pets.map((p, idx) => {
    const boost = idx > 0 ? 1 + luckBonus : 1;
    return p.weight * boost;
  });
  const total = weights.reduce((a, b) => a + b, 0);
  let r = Math.random() * total;
  let chosen = egg.pets[0];
  for (let i = 0; i < egg.pets.length; i++) {
    r -= weights[i];
    if (r <= 0) {
      chosen = egg.pets[i];
      break;
    }
  }

  // Roll mutation
  const mutWeights = PET_MUTATIONS.map((m, idx) => (idx > 0 ? m.weight * (1 + luckBonus * 0.5) : m.weight));
  const mutTotal = mutWeights.reduce((a, b) => a + b, 0);
  let mr = Math.random() * mutTotal;
  let mutation = "Normal";
  for (let i = 0; i < PET_MUTATIONS.length; i++) {
    mr -= mutWeights[i];
    if (mr <= 0) {
      mutation = PET_MUTATIONS[i].id;
      break;
    }
  }

  return {
    id: `pet_${crypto.randomBytes(5).toString("hex")}`,
    name: chosen.name,
    rarity: chosen.rarity,
    luck: chosen.luck,
    mult: chosen.mult,
    mutation,
    eggId: egg.id,
    hatchedAt: Date.now(),
  };
}
