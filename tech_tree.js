// --- Player Tech Tree Optimizer Module (F2P, Tiers 1-5: 235 Nodes) ---

const TECH_TIER_COST_DATA = [
  {
    tier: 0, label: "T1",
    costs: [30, 42, 59, 82, 115],
    times: [300, 600, 1200, 2400, 4800]
  },
  {
    tier: 1, label: "T2",
    costs: [161, 226, 316, 443, 620],
    times: [9600, 19200, 38400, 76800, 84480]
  },
  {
    tier: 2, label: "T3",
    costs: [868, 1007, 1168, 1354, 1571],
    times: [92928, 102221, 112443, 123687, 136056]
  },
  {
    tier: 3, label: "T4",
    costs: [1823, 2114, 2452, 2845, 3300],
    times: [149661, 164628, 181090, 199199, 219119]
  },
  {
    tier: 4, label: "T5",
    costs: [3828, 4441, 5151, 5975, 6931],
    times: [241031, 265134, 291648, 320813, 352894]
  }
];

const RED_POTION_SVG = `<svg class="tech-potion-ico" viewBox="0 0 24 24" aria-hidden="true"><rect x="9.5" y="2" width="5" height="3" rx="1" fill="#b97a49" stroke="#111" stroke-width="1.2"/><rect x="8" y="4.5" width="8" height="2.4" rx="1" fill="#bdc3c7" stroke="#111" stroke-width="1.1"/><path d="M9.5 7 L6 12.2 A6.8 6.8 0 1 0 18 12.2 L14.5 7 Z" fill="#2c3340" stroke="#111" stroke-width="1.4"/><path d="M6.7 13.3 A5.8 5.8 0 1 0 17.3 13.3 Z" fill="#e74c3c"/><circle cx="9.8" cy="14.5" r="1.4" fill="#ff8a80" opacity="0.85"/></svg>`;

const TECH_NODE_META = {
  // Forge Branch
  ForgeTimerSpeed: { name: "Forge Timer Speed", short: "Forge Spd", perLvl: 2, unit: "%" },
  ForgeUpgradeCost: { name: "Forge Upgrade Cost", short: "Forge Cost", perLvl: 1, unit: "%" },
  EquipmentSellPrice: { name: "Equipment Sell Price", short: "Sell Price", perLvl: 1, unit: "%" },
  HammerThiefHammerReward: { name: "Hammer Thief Hammer", short: "Thief Ham.", perLvl: 1, unit: "%" },
  HammerThiefCoinReward: { name: "Hammer Thief Coin", short: "Thief Coin", perLvl: 1, unit: "%" },
  AutoForge: { name: "Auto Forge", short: "Auto Forge", perLvl: 1, unit: " Batch", maxLvl: 1 },
  FreeForgeChance: { name: "Free Forge Chance", short: "Free Forge", perLvl: 1, unit: "%" },
  MaxOfflineReward: { name: "Max Offline Reward", short: "Max Offline", perLvl: 16, unit: "%" },
  CoinOfflineReward: { name: "Coin Offline Reward", short: "Offline Coin", perLvl: 1, unit: "%" },
  HammerOfflineReward: { name: "Hammer Offline Reward", short: "Offline Ham.", perLvl: 1, unit: "%" },

  // Power Branch
  WeaponBonus: { name: "Weapon Bonus", short: "Weapon", perLvl: 2, unit: "%" },
  HelmetBonus: { name: "Helmet Bonus", short: "Helmet", perLvl: 2, unit: "%" },
  GloveBonus: { name: "Glove Bonus", short: "Glove", perLvl: 2, unit: "%" },
  BodyBonus: { name: "Body Bonus", short: "Body", perLvl: 2, unit: "%" },
  NecklaceBonus: { name: "Necklace Bonus", short: "Necklace", perLvl: 2, unit: "%" },
  ShoeBonus: { name: "Shoe Bonus", short: "Shoe", perLvl: 2, unit: "%" },
  RingBonus: { name: "Ring Bonus", short: "Ring", perLvl: 2, unit: "%" },
  BeltBonus: { name: "Belt Bonus", short: "Belt", perLvl: 2, unit: "%" },
  MountDamage: { name: "Mount Damage", short: "Mount DMG", perLvl: 2, unit: "%" },
  MountHealth: { name: "Mount Health", short: "Mount HP", perLvl: 2, unit: "%" },
  WeaponLevelUp: { name: "Weapon Level Up", short: "Weapon Lv", perLvl: 2, unit: " Lvl" },
  HelmetLevelUp: { name: "Helmet Level Up", short: "Helmet Lv", perLvl: 2, unit: " Lvl" },
  GloveLevelUp: { name: "Glove Level Up", short: "Glove Lv", perLvl: 2, unit: " Lvl" },
  BodyLevelUp: { name: "Body Level Up", short: "Body Lv", perLvl: 2, unit: " Lvl" },
  NecklaceLevelUp: { name: "Necklace Level Up", short: "Neck Lv", perLvl: 2, unit: " Lvl" },
  ShoeLevelUp: { name: "Shoe Level Up", short: "Shoe Lv", perLvl: 2, unit: " Lvl" },
  RingLevelUp: { name: "Ring Level Up", short: "Ring Lv", perLvl: 2, unit: " Lvl" },
  BeltLevelUp: { name: "Belt Level Up", short: "Belt Lv", perLvl: 2, unit: " Lvl" },
  MountSummonCost: { name: "Mount Summon Cost", short: "Mount Cost", perLvl: 1, unit: "%" },
  ExtraMountChance: { name: "Extra Mount Chance", short: "Extra Mount", perLvl: 2, unit: "%" },

  // Skills, Pets & Tech Branch
  TechResearchTimer: { name: "Tech Research Timer", short: "Tech Speed", perLvl: 4, unit: "%" },
  SkillDamage: { name: "Skill Damage", short: "Skill DMG", perLvl: 2, unit: "%" },
  SkillPassiveDamage: { name: "Skill Passive Damage", short: "Skill Pas. DMG", perLvl: 2, unit: "%" },
  SkillPassiveHealth: { name: "Skill Passive Health", short: "Skill Pas. HP", perLvl: 2, unit: "%" },
  TechNodeUpgradeCost: { name: "Tech Upgrade Cost", short: "Tech Cost", perLvl: 2, unit: "%" },
  PetBonusDamage: { name: "Pet Bonus Damage", short: "Pet DMG", perLvl: 2, unit: "%" },
  PetBonusHealth: { name: "Pet Bonus Health", short: "Pet HP", perLvl: 2, unit: "%" },
  SkillSummonCost: { name: "Skill Summon Cost", short: "Skill Cost", perLvl: 1, unit: "%" },
  CommonEggTimer: { name: "Common Egg Timer", short: "Common Egg", perLvl: 10, unit: "%" },
  RareEggTimer: { name: "Rare Egg Timer", short: "Rare Egg", perLvl: 10, unit: "%" },
  EpicEggTimer: { name: "Epic Egg Timer", short: "Epic Egg", perLvl: 10, unit: "%" },
  LegendaryEggTimer: { name: "Legendary Egg Timer", short: "Leg. Egg", perLvl: 10, unit: "%" },
  UltimateEggTimer: { name: "Ultimate Egg Timer", short: "Ult. Egg", perLvl: 10, unit: "%" },
  MythicEggTimer: { name: "Mythic Egg Timer", short: "Mythic Egg", perLvl: 10, unit: "%" },
  ExtraEggChance: { name: "Extra Egg Chance", short: "Extra Egg", perLvl: 2, unit: "%" },
  GhostTownSkillBonus: { name: "Ghost Town Skill Bonus", short: "Ghost Skill", perLvl: 1, unit: "%" },
  ZombieRushTechPotions: { name: "Zombie Rush Tech Potions", short: "Zombie Pot.", perLvl: 2, unit: "%" }
};

/**
 * Generates Tiers 1-5 Player Tech Tree nodes (235 nodes total) matching the exact in-game layout.
 */
function buildPlayerTechBranches() {
  function makeNode(branch, id, tier, layer, col, type, reqs) {
    const meta = TECH_NODE_META[type];
    const maxLvl = meta.maxLvl || 5;
    const perLvl = type === "AutoForge" ? (tier + 1) : meta.perLvl;
    return {
      branch,
      id,
      key: `${branch}:${id}`,
      tier,
      layer,
      col,
      type,
      name: meta.name,
      short: meta.short,
      maxLvl,
      perLvl,
      unit: meta.unit,
      reqs: reqs || [],
      children: []
    };
  }

  // 1. FORGE (50 nodes, Tiers 1-5)
  const forge = [];
  for (let t = 0; t < 5; t++) {
    const b = t * 10;
    const l = t * 7;
    forge.push(makeNode("forge", b + 0, t, l + 0, 0, "ForgeTimerSpeed", t === 0 ? [] : [b - 2]));
    forge.push(makeNode("forge", b + 1, t, l + 0, 2, "ForgeUpgradeCost", t === 0 ? [] : [b - 1]));
    forge.push(makeNode("forge", b + 2, t, l + 1, 1, "EquipmentSellPrice", [b + 0, b + 1]));
    forge.push(makeNode("forge", b + 3, t, l + 2, 0, "HammerThiefHammerReward", [b + 2]));
    forge.push(makeNode("forge", b + 4, t, l + 2, 2, "HammerThiefCoinReward", [b + 2]));
    forge.push(makeNode("forge", b + 5, t, l + 3, 1, "AutoForge", [b + 3, b + 4]));
    forge.push(makeNode("forge", b + 6, t, l + 4, 1, "FreeForgeChance", [b + 5]));
    forge.push(makeNode("forge", b + 7, t, l + 5, 1, "MaxOfflineReward", [b + 6]));
    forge.push(makeNode("forge", b + 8, t, l + 6, 0, "CoinOfflineReward", [b + 7]));
    forge.push(makeNode("forge", b + 9, t, l + 6, 2, "HammerOfflineReward", [b + 7]));
  }

  // 2. POWER (100 nodes, Tiers 1-5)
  const power = [];
  for (let t = 0; t < 5; t++) {
    const b = t * 20;
    const l = t * 12;
    power.push(makeNode("power", b + 0, t, l + 0, 0, "WeaponBonus", t === 0 ? [] : [b - 1]));
    power.push(makeNode("power", b + 1, t, l + 0, 2, "HelmetBonus", t === 0 ? [] : [b - 1]));
    power.push(makeNode("power", b + 2, t, l + 1, 0, "GloveBonus", [b + 0]));
    power.push(makeNode("power", b + 3, t, l + 1, 2, "BodyBonus", [b + 1]));
    power.push(makeNode("power", b + 4, t, l + 2, 0, "NecklaceBonus", [b + 2]));
    power.push(makeNode("power", b + 5, t, l + 2, 2, "ShoeBonus", [b + 3]));
    power.push(makeNode("power", b + 6, t, l + 3, 0, "RingBonus", [b + 4]));
    power.push(makeNode("power", b + 7, t, l + 3, 2, "BeltBonus", [b + 5]));
    power.push(makeNode("power", b + 8, t, l + 4, 1, "MountDamage", [b + 6, b + 7]));
    power.push(makeNode("power", b + 9, t, l + 5, 1, "MountHealth", [b + 8]));
    power.push(makeNode("power", b + 10, t, l + 6, 0, "WeaponLevelUp", [b + 9]));
    power.push(makeNode("power", b + 11, t, l + 6, 2, "HelmetLevelUp", [b + 9]));
    power.push(makeNode("power", b + 12, t, l + 7, 0, "GloveLevelUp", [b + 10]));
    power.push(makeNode("power", b + 13, t, l + 7, 2, "BodyLevelUp", [b + 11]));
    power.push(makeNode("power", b + 14, t, l + 8, 0, "NecklaceLevelUp", [b + 12]));
    power.push(makeNode("power", b + 15, t, l + 8, 2, "ShoeLevelUp", [b + 13]));
    power.push(makeNode("power", b + 16, t, l + 9, 0, "RingLevelUp", [b + 14]));
    power.push(makeNode("power", b + 17, t, l + 9, 2, "BeltLevelUp", [b + 15]));
    power.push(makeNode("power", b + 18, t, l + 10, 1, "MountSummonCost", [b + 16, b + 17]));
    power.push(makeNode("power", b + 19, t, l + 11, 1, "ExtraMountChance", [b + 18]));
  }

  // 3. SKILLS, PETS & TECH (85 nodes, Tiers 1-5)
  const skills = [];
  for (let t = 0; t < 5; t++) {
    const b = t * 17;
    const l = t * 11;
    skills.push(makeNode("skills", b + 0, t, l + 0, 1, "TechResearchTimer", t === 0 ? [] : [b - 2, b - 1]));
    skills.push(makeNode("skills", b + 1, t, l + 1, 1, "SkillDamage", [b + 0]));
    skills.push(makeNode("skills", b + 2, t, l + 2, 0, "SkillPassiveDamage", [b + 1]));
    skills.push(makeNode("skills", b + 3, t, l + 2, 2, "SkillPassiveHealth", [b + 1]));
    skills.push(makeNode("skills", b + 4, t, l + 3, 1, "TechNodeUpgradeCost", [b + 2, b + 3]));
    skills.push(makeNode("skills", b + 5, t, l + 4, 0, "PetBonusDamage", [b + 4]));
    skills.push(makeNode("skills", b + 6, t, l + 4, 2, "PetBonusHealth", [b + 4]));
    skills.push(makeNode("skills", b + 7, t, l + 5, 1, "SkillSummonCost", [b + 5, b + 6]));
    skills.push(makeNode("skills", b + 8, t, l + 6, 0, "CommonEggTimer", [b + 7]));
    skills.push(makeNode("skills", b + 9, t, l + 6, 2, "RareEggTimer", [b + 7]));
    skills.push(makeNode("skills", b + 10, t, l + 7, 0, "EpicEggTimer", [b + 8]));
    skills.push(makeNode("skills", b + 11, t, l + 7, 2, "LegendaryEggTimer", [b + 9]));
    skills.push(makeNode("skills", b + 12, t, l + 8, 0, "UltimateEggTimer", [b + 10]));
    skills.push(makeNode("skills", b + 13, t, l + 8, 2, "MythicEggTimer", [b + 11]));
    skills.push(makeNode("skills", b + 14, t, l + 9, 1, "ExtraEggChance", [b + 12, b + 13]));
    skills.push(makeNode("skills", b + 15, t, l + 10, 0, "GhostTownSkillBonus", [b + 14]));
    skills.push(makeNode("skills", b + 16, t, l + 10, 2, "ZombieRushTechPotions", [b + 14]));
  }

  const branches = { forge, power, skills };
  for (const bKey in branches) {
    const arr = branches[bKey];
    for (const node of arr) {
      for (const reqId of node.reqs) {
        arr[reqId].children.push(node.id);
      }
    }
  }
  return branches;
}

const PLAYER_TECH_BRANCHES = buildPlayerTechBranches();

// --- Clan Tech Definitions (5% per level, 20 levels max each — compounds multiplicatively with Personal Tech) ---
const CLAN_TECH_NODES = [
  { key: "mountHp",  name: "Mount Health", iconType: "MountHealth",    personalKey: "MountHealth",    perLvl: 5, maxLvl: 20, unit: "%" },
  { key: "mountDmg", name: "Mount Damage", iconType: "MountDamage",    personalKey: "MountDamage",    perLvl: 5, maxLvl: 20, unit: "%" },
  { key: "petHp",    name: "Pet Health",   iconType: "PetBonusHealth", personalKey: "PetBonusHealth", perLvl: 5, maxLvl: 20, unit: "%" },
  { key: "petDmg",   name: "Pet Damage",   iconType: "PetBonusDamage", personalKey: "PetBonusDamage", perLvl: 5, maxLvl: 20, unit: "%" }
];

function getDefaultClanTechState() {
  const obj = {};
  for (const n of CLAN_TECH_NODES) obj[n.key] = 0;
  return obj;
}

function ensureClanTechState() {
  if (!appState.clan_tech || typeof appState.clan_tech !== "object") {
    appState.clan_tech = getDefaultClanTechState();
  }
  const ct = appState.clan_tech;
  for (const n of CLAN_TECH_NODES) {
    ct[n.key] = Math.max(0, Math.min(parseInt(ct[n.key], 10) || 0, n.maxLvl));
  }
  return ct;
}

function computeClanTechModifiers(clanState) {
  const ct = clanState || ensureClanTechState();
  const out = {};
  for (const n of CLAN_TECH_NODES) {
    out[n.key] = (ct[n.key] || 0) * n.perLvl;
  }
  return out;
}

function setClanTechLevel(key, targetLvl) {
  const node = CLAN_TECH_NODES.find(n => n.key === key);
  if (!node) return;
  const ct = ensureClanTechState();
  ct[key] = Math.max(0, Math.min(parseInt(targetLvl, 10) || 0, node.maxLvl));
  saveState();
  refreshTechTreeUI();
  if (typeof updateUI === "function") updateUI();
}

function adjustClanTechLevel(key, delta) {
  const ct = ensureClanTechState();
  setClanTechLevel(key, (ct[key] || 0) + delta);
}

function quickFillClanTech(mode) {
  const ct = ensureClanTechState();
  for (const n of CLAN_TECH_NODES) {
    ct[n.key] = mode === "max" ? n.maxLvl : 0;
  }
  saveState();
  refreshTechTreeUI();
  if (typeof updateUI === "function") updateUI();
}

function renderClanTechPanel(st) {
  const container = document.getElementById("tech-tree-canvas");
  if (!container) return;
  const ct = ensureClanTechState();
  const personalMods = computeTechModifiers(st);

  const cardsHtml = CLAN_TECH_NODES.map(n => {
    const cur = ct[n.key] || 0;
    const isMaxed = cur >= n.maxLvl;
    const clanPct = cur * n.perLvl;
    const maxPct = n.maxLvl * n.perLvl;
    const persPct = personalMods[n.personalKey] || 0;
    const totalMult = (1.0 + persPct / 100.0) * (1.0 + clanPct / 100.0);
    const totalBonusPct = (totalMult - 1.0) * 100.0;
    const cardCls = isMaxed ? "clan-tech-card is-maxed" : (cur > 0 ? "clan-tech-card is-active" : "clan-tech-card");
    const lvlText = isMaxed ? "Max" : `${cur}/${n.maxLvl}`;

    return `
      <div class="${cardCls}">
        <div class="clan-tech-card-top">
          <div class="clan-tech-icon-ring">${getTechNodeIconSvg(n.iconType)}</div>
          <div class="clan-tech-meta">
            <div class="clan-tech-name">${n.name}</div>
            <div class="clan-tech-bonus-line">Clan Bonus: +${clanPct}% <span style="color:#7f8c8d; font-weight:600;">/ +${maxPct}% (+${n.perLvl}%/lvl)</span></div>
            <div class="clan-tech-compound">Compounded w/ Personal (+${persPct}%): <b style="color:#7ef9df;">+${Number(totalBonusPct.toFixed(1))}% (${totalMult.toFixed(2)}x)</b></div>
          </div>
        </div>
        <div class="clan-tech-slider-row">
          <input type="range" class="clan-tech-range" min="0" max="${n.maxLvl}" step="1" value="${cur}" oninput="setClanTechLevel('${n.key}', this.value)">
          <span class="clan-tech-lvl-badge">${lvlText}</span>
        </div>
        <div class="clan-tech-controls">
          <button type="button" class="tech-ins-btn" onclick="setClanTechLevel('${n.key}', 0)" ${cur <= 0 ? "disabled" : ""}>0</button>
          <button type="button" class="tech-ins-btn" onclick="adjustClanTechLevel('${n.key}', -1)" ${cur <= 0 ? "disabled" : ""}>−1</button>
          <button type="button" class="tech-ins-btn btn-ins-plus" onclick="adjustClanTechLevel('${n.key}', 1)" ${isMaxed ? "disabled" : ""}>+1</button>
          <button type="button" class="tech-ins-btn btn-ins-max" onclick="setClanTechLevel('${n.key}', ${n.maxLvl})" ${isMaxed ? "disabled" : ""}>Max</button>
        </div>
      </div>
    `;
  }).join("");

  container.innerHTML = `
    <div class="clan-tech-shell">
      <div class="clan-tech-banner">
        <div class="clan-tech-banner-text">
          <span class="clan-tech-banner-title">🛡️ Clan Tech Bonuses (Mounts &amp; Pets)</span>
          <span class="clan-tech-banner-sub">Each Clan Tech grants <b>+5% per level</b> (up to <b>+100%</b> at Lv. 20) and compounds multiplicatively with Personal Tech: <code>(1 + Personal%) × (1 + Clan%)</code>.</span>
        </div>
        <div class="clan-tech-quick-btns">
          <button type="button" class="tech-q-btn q-zero" onclick="quickFillClanTech('zero')">Reset Clan</button>
          <button type="button" class="tech-q-btn q-max" onclick="quickFillClanTech('max')">Max All (20)</button>
        </div>
      </div>
      <div class="clan-tech-grid">${cardsHtml}</div>
    </div>
  `;
}

// UI State for Tech Tree Subpage
let activeTechTab = "forge";
let activeTechPlan = { steps: [], byKey: {}, totalCost: 0, totalTimeSec: 0 };
let selectedTechNode = { branch: "forge", id: 0 };

// --- Custom Game-Style Vector Icons for Each Node Type ---

function getTechNodeIconSvg(type) {
  const anvil = `<path d="M7 18 H28 L25 22 H21 L23 27 H12 L14 22 H10 Z" fill="#7f8c8d" stroke="#111" stroke-width="1.3"/><rect x="6" y="15" width="22" height="3.5" rx="1" fill="#95a5a6" stroke="#111" stroke-width="1.3"/>`;
  const hourglassSmall = (x, y) => `<g transform="translate(${x},${y})"><path d="M0 0 H8 L5.2 4.5 L8 9 H0 L2.8 4.5 Z" fill="#5ce1e6" stroke="#111" stroke-width="1.1"/><rect x="-0.5" y="-1" width="9" height="1.5" rx="0.5" fill="#7f8c8d" stroke="#111" stroke-width="0.8"/><rect x="-0.5" y="8.5" width="9" height="1.5" rx="0.5" fill="#7f8c8d" stroke="#111" stroke-width="0.8"/></g>`;
  const cloverSmall = (x, y) => `<g transform="translate(${x},${y})"><circle cx="3" cy="3" r="2.6" fill="#2ecc71" stroke="#111" stroke-width="1"/><circle cx="7" cy="3" r="2.6" fill="#2ecc71" stroke="#111" stroke-width="1"/><circle cx="3" cy="7" r="2.6" fill="#2ecc71" stroke="#111" stroke-width="1"/><circle cx="7" cy="7" r="2.6" fill="#2ecc71" stroke="#111" stroke-width="1"/><path d="M5 7 L6 12" stroke="#1e8449" stroke-width="1.4" stroke-linecap="round"/></g>`;
  const priceTag = (x, y, col = "#e74c3c", sym = "$") => `<g transform="translate(${x},${y}) rotate(-18)"><rect x="0" y="0" width="12" height="8" rx="1.5" fill="${col}" stroke="#111" stroke-width="1.2"/><circle cx="2.6" cy="4" r="1.1" fill="#fff"/><text x="7.6" y="6.2" font-size="6.8" font-weight="900" fill="#fff" text-anchor="middle">${sym}</text></g>`;
  const starBadge = `<polygon points="27,19 28.6,22.4 32.3,22.9 29.6,25.5 30.2,29.2 27,27.4 23.8,29.2 24.4,25.5 21.7,22.9 25.4,22.4" fill="#f1c40f" stroke="#111" stroke-width="1.1"/>`;
  const miniSword = (x, y) => `<g transform="translate(${x},${y}) rotate(-45)"><rect x="3" y="0" width="3.2" height="11" rx="1" fill="#ecf0f1" stroke="#111" stroke-width="1.1"/><rect x="1.2" y="9" width="6.8" height="2" rx="0.8" fill="#d4ac0d" stroke="#111" stroke-width="1"/><rect x="3.5" y="11" width="2.2" height="3.2" fill="#8e5a2b" stroke="#111" stroke-width="0.9"/></g>`;
  const miniHeart = (x, y) => `<g transform="translate(${x},${y})"><path d="M6 10.5 C6 10.5 1 7.2 1 3.7 A2.7 2.7 0 0 1 6 2.3 A2.7 2.7 0 0 1 11 3.7 C11 7.2 6 10.5 6 10.5 Z" fill="#e74c3c" stroke="#111" stroke-width="1.2"/></g>`;
  const keyLeft = (col = "#bdc3c7") => `<g transform="translate(5,10) rotate(-35)"><circle cx="4.5" cy="5.5" r="4" fill="none" stroke="${col}" stroke-width="3"/><circle cx="4.5" cy="5.5" r="4" fill="none" stroke="#111" stroke-width="1.2"/><rect x="8" y="4.2" width="11" height="2.8" fill="${col}" stroke="#111" stroke-width="1.1"/><rect x="14" y="7" width="2.4" height="3" fill="${col}" stroke="#111" stroke-width="1"/></g>`;
  const horseshoe = `<path d="M10 11 V19 A8 8 0 0 0 26 19 V11 H22 V19 A4 4 0 0 1 14 19 V11 Z" fill="#d0d7de" stroke="#111" stroke-width="1.3"/>`;
  const paw = (col = "#3498db") => `<g fill="${col}" stroke="#111" stroke-width="1.1"><ellipse cx="14" cy="21" rx="5.2" ry="4.4"/><circle cx="9.2" cy="14" r="2.2"/><circle cx="13.8" cy="12" r="2.2"/><circle cx="18.6" cy="14" r="2.2"/></g>`;
  const swirl = (col = "#2ecc71") => `<path d="M23 11 A8.5 8.5 0 1 0 25 22 L21 20 A4.5 4.5 0 1 1 20 14 Z" fill="${col}" stroke="#111" stroke-width="1.3"/>`;
  const zzz = `<text x="24.5" y="13" font-size="7.5" font-weight="900" fill="#ecf0f1" stroke="#111" stroke-width="0.7" font-family="sans-serif">Zzz</text>`;
  const hammer = `<g transform="translate(8,8) rotate(-35)"><rect x="6" y="8" width="3.5" height="14" rx="1" fill="#b97a49" stroke="#111" stroke-width="1.1"/><rect x="2" y="3" width="12" height="6" rx="1.2" fill="#bdc3c7" stroke="#111" stroke-width="1.2"/></g>`;

  let body = "";
  const baseType = type.replace("LevelUp", "Bonus");

  if (type === "ForgeTimerSpeed") body = anvil + hourglassSmall(19, 17);
  else if (type === "ForgeUpgradeCost") body = anvil + priceTag(16, 18, "#e74c3c", "$");
  else if (type === "EquipmentSellPrice") body = `<path d="M13 13 C10 17 10 25 18 26 C26 25 26 17 23 13 L24 9 H12 Z" fill="#a67c52" stroke="#111" stroke-width="1.3"/><circle cx="13" cy="24" r="4" fill="#f1c40f" stroke="#111" stroke-width="1.2"/><circle cx="18" cy="26" r="4" fill="#f1c40f" stroke="#111" stroke-width="1.2"/>`;
  else if (type === "HammerThiefHammerReward") body = keyLeft("#bdc3c7") + `<g transform="translate(11,10)">${hammer}</g>`;
  else if (type === "HammerThiefCoinReward") body = keyLeft("#bdc3c7") + `<circle cx="24" cy="22" r="5" fill="#f1c40f" stroke="#111" stroke-width="1.3"/><text x="24" y="24.5" font-size="7" font-weight="900" fill="#9a7d0a" text-anchor="middle">$</text>`;
  else if (type === "AutoForge") body = hammer + `<path d="M23 19 V27 M19 23 H27" stroke="#fff" stroke-width="3.2" stroke-linecap="round"/><path d="M23 19 V27 M19 23 H27" stroke="#111" stroke-width="1" stroke-linecap="round"/>`;
  else if (type === "FreeForgeChance") body = anvil + cloverSmall(18, 17);
  else if (type === "MaxOfflineReward") body = hourglassSmall(12, 13) + zzz;
  else if (type === "CoinOfflineReward") body = `<circle cx="13" cy="21" r="5" fill="#f1c40f" stroke="#111" stroke-width="1.3"/><circle cx="20" cy="24" r="5" fill="#f1c40f" stroke="#111" stroke-width="1.3"/>` + zzz;
  else if (type === "HammerOfflineReward") body = hammer + zzz;
  else if (baseType === "WeaponBonus") body = `<g transform="translate(8,8) scale(1.25)">${miniSword(2, 2)}</g>`;
  else if (baseType === "HelmetBonus") body = `<path d="M11 24 V16 A7 7 0 0 1 25 16 V24 H21 V18 H15 V24 Z" fill="#e5e8ec" stroke="#111" stroke-width="1.3"/><rect x="16.5" y="13" width="3" height="6" fill="#111"/>`;
  else if (baseType === "GloveBonus") body = `<rect x="9" y="12" width="8" height="12" rx="3" fill="#ecf0f1" stroke="#111" stroke-width="1.2"/><rect x="19" y="12" width="8" height="12" rx="3" fill="#dfe6e9" stroke="#111" stroke-width="1.2"/>`;
  else if (baseType === "BodyBonus") body = `<path d="M11 11 L15 9 H21 L25 11 L27 16 L23 18 V26 H13 V18 L9 16 Z" fill="#ecf0f1" stroke="#111" stroke-width="1.3"/>`;
  else if (baseType === "NecklaceBonus") body = `<path d="M11 10 Q18 24 25 10" fill="none" stroke="#bdc3c7" stroke-width="2.4" stroke-linecap="round"/><polygon points="18,17 21,22 18,27 15,22" fill="#5ce1e6" stroke="#111" stroke-width="1.2"/>`;
  else if (baseType === "ShoeBonus") body = `<ellipse cx="13" cy="18" rx="3.8" ry="6.5" fill="#ecf0f1" stroke="#111" stroke-width="1.3"/><ellipse cx="23" cy="19" rx="3.8" ry="6.5" fill="#dfe6e9" stroke="#111" stroke-width="1.3"/>`;
  else if (baseType === "RingBonus") body = `<circle cx="18" cy="20" r="6.5" fill="none" stroke="#f1c40f" stroke-width="3.6"/><circle cx="18" cy="20" r="6.5" fill="none" stroke="#111" stroke-width="1.1"/><polygon points="18,10 21,13 18,16 15,13" fill="#5ce1e6" stroke="#111" stroke-width="1.1"/>`;
  else if (baseType === "BeltBonus") body = `<ellipse cx="18" cy="18" rx="10" ry="5.5" fill="#d0d7de" stroke="#111" stroke-width="1.3"/><rect x="14.5" y="14.5" width="7" height="7" rx="1.2" fill="#f1c40f" stroke="#111" stroke-width="1.2"/>`;
  else if (type === "MountDamage") body = horseshoe + miniSword(19, 17);
  else if (type === "MountHealth") body = horseshoe + miniHeart(18, 17);
  else if (type === "MountSummonCost") body = horseshoe + `<g transform="translate(18,17) rotate(-25)"><circle cx="5" cy="5" r="4" fill="#c88a55" stroke="#111" stroke-width="1.2"/><rect x="8.5" y="4" width="6" height="2.2" fill="#c88a55" stroke="#111" stroke-width="1"/></g>`;
  else if (type === "ExtraMountChance") body = horseshoe + cloverSmall(18, 17);
  else if (type === "TechResearchTimer") body = `<g transform="translate(12,11) scale(1.5)">${hourglassSmall(0, 0)}</g>`;
  else if (type === "SkillDamage") body = swirl("#2ecc71") + miniSword(19, 17);
  else if (type === "SkillPassiveDamage") body = swirl("#c88a55") + miniSword(19, 17);
  else if (type === "SkillPassiveHealth") body = swirl("#c88a55") + miniHeart(18, 17);
  else if (type === "TechNodeUpgradeCost") body = `<g transform="translate(8,12) scale(1.55)">${priceTag(0, 0, "#e74c3c", "$")}</g>`;
  else if (type === "PetBonusDamage") body = paw("#3498db") + miniSword(19, 17);
  else if (type === "PetBonusHealth") body = paw("#3498db") + miniHeart(18, 17);
  else if (type === "SkillSummonCost") body = swirl("#2ecc71") + priceTag(16, 17, "#27ae60", "%");
  else if (type.endsWith("EggTimer")) {
    const eggColors = {
      CommonEggTimer: ["#f5e6c8", "#c8a97e"],
      RareEggTimer: ["#89c4d7", "#527988"],
      EpicEggTimer: ["#68d391", "#2f855a"],
      LegendaryEggTimer: ["#f6e05e", "#d69e2e"],
      UltimateEggTimer: ["#f56565", "#9b2c2c"],
      MythicEggTimer: ["#b794f4", "#6b46c1"]
    };
    const [shell, spot] = eggColors[type] || ["#ddd", "#888"];
    body = `<path d="M16 8 C11 8 8 15 8 21 A8 7.5 0 0 0 24 21 C24 15 21 8 16 8 Z" fill="${shell}" stroke="#111" stroke-width="1.3"/><circle cx="13" cy="16" r="2.1" fill="${spot}"/><circle cx="19" cy="19" r="1.8" fill="${spot}"/>` + hourglassSmall(20, 17);
  }
  else if (type === "ExtraEggChance") body = paw("#3498db") + cloverSmall(18, 17);
  else if (type === "GhostTownSkillBonus") body = keyLeft("#2ecc71") + priceTag(17, 17, "#27ae60", "+");
  else if (type === "ZombieRushTechPotions") {
    body = keyLeft("#e74c3c") + `<g transform="translate(15,13)">${RED_POTION_SVG.replace('class="tech-potion-ico"', 'width="16" height="16"')}</g>`;
  }

  if (type.endsWith("LevelUp")) body += starBadge;
  return `<svg class="tech-node-svg" viewBox="0 0 36 36" aria-hidden="true">${body}</svg>`;
}

// --- State Management (Tiers 1-5) ---

function getDefaultPlayerTechState() {
  return {
    goal: "pet_asc",
    bottleneck: "balanced",
    potions: 0,
    forge: new Array(PLAYER_TECH_BRANCHES.forge.length).fill(0),
    power: new Array(PLAYER_TECH_BRANCHES.power.length).fill(0),
    skills: new Array(PLAYER_TECH_BRANCHES.skills.length).fill(0)
  };
}

function ensurePlayerTechState() {
  if (!appState.player_tech_tree || typeof appState.player_tech_tree !== "object") {
    appState.player_tech_tree = getDefaultPlayerTechState();
  }
  const st = appState.player_tech_tree;
  if (!["pet_asc", "mount_asc", "forge_asc", "combat"].includes(st.goal)) st.goal = "pet_asc";
  if (!["balanced", "potions", "time"].includes(st.bottleneck)) st.bottleneck = "balanced";
  if (typeof st.potions !== "number" || isNaN(st.potions) || st.potions < 0) st.potions = 0;

  for (const bKey of ["forge", "power", "skills"]) {
    const expectedLen = PLAYER_TECH_BRANCHES[bKey].length;
    if (!Array.isArray(st[bKey]) || st[bKey].length !== expectedLen) {
      const next = new Array(expectedLen).fill(0);
      if (Array.isArray(st[bKey])) {
        for (let i = 0; i < Math.min(expectedLen, st[bKey].length); i++) {
          next[i] = Math.max(0, Math.min(parseInt(st[bKey][i], 10) || 0, PLAYER_TECH_BRANCHES[bKey][i].maxLvl));
        }
      }
      st[bKey] = next;
    }
  }
  return st;
}

function arePrereqsMet(branchKey, nodeId, levelsArr) {
  const node = PLAYER_TECH_BRANCHES[branchKey][nodeId];
  return node.reqs.every(reqId => (levelsArr[reqId] || 0) >= 1);
}

function unlockAncestorsToOne(branchKey, nodeId, levelsArr) {
  const node = PLAYER_TECH_BRANCHES[branchKey][nodeId];
  for (const reqId of node.reqs) {
    if ((levelsArr[reqId] || 0) < 1) {
      unlockAncestorsToOne(branchKey, reqId, levelsArr);
      levelsArr[reqId] = 1;
    }
  }
}

function cascadeZeroDependents(branchKey, nodeId, levelsArr) {
  const node = PLAYER_TECH_BRANCHES[branchKey][nodeId];
  for (const childId of node.children) {
    if ((levelsArr[childId] || 0) > 0) {
      levelsArr[childId] = 0;
      cascadeZeroDependents(branchKey, childId, levelsArr);
    }
  }
}

function selectAndIncrementTechNode(branchKey, nodeId) {
  selectedTechNode = { branch: branchKey, id: nodeId };
  incrementTechNode(branchKey, nodeId);
}

function handleTechNodeRightClick(event, branchKey, nodeId) {
  event.preventDefault();
  selectedTechNode = { branch: branchKey, id: nodeId };
  decrementTechNode(branchKey, nodeId);
}

function incrementTechNode(branchKey, nodeId) {
  const st = ensurePlayerTechState();
  const node = PLAYER_TECH_BRANCHES[branchKey][nodeId];
  const cur = st[branchKey][nodeId] || 0;
  selectedTechNode = { branch: branchKey, id: nodeId };
  if (cur >= node.maxLvl) {
    renderSelectedNodeInspector(st, activeTechPlan);
    renderSelectedHighlightOnly();
    return;
  }
  if (cur === 0) {
    unlockAncestorsToOne(branchKey, nodeId, st[branchKey]);
  }
  st[branchKey][nodeId] = cur + 1;
  saveState();
  refreshTechTreeUI();
}

function decrementTechNode(branchKey, nodeId) {
  const st = ensurePlayerTechState();
  const cur = st[branchKey][nodeId] || 0;
  selectedTechNode = { branch: branchKey, id: nodeId };
  if (cur <= 0) {
    renderSelectedNodeInspector(st, activeTechPlan);
    renderSelectedHighlightOnly();
    return;
  }
  st[branchKey][nodeId] = cur - 1;
  if (st[branchKey][nodeId] === 0) {
    cascadeZeroDependents(branchKey, nodeId, st[branchKey]);
  }
  saveState();
  refreshTechTreeUI();
}

function setTechNodeExactLevel(branchKey, nodeId, targetLvl) {
  const st = ensurePlayerTechState();
  const node = PLAYER_TECH_BRANCHES[branchKey][nodeId];
  selectedTechNode = { branch: branchKey, id: nodeId };
  const clamped = Math.max(0, Math.min(targetLvl, node.maxLvl));
  if (clamped > 0) {
    unlockAncestorsToOne(branchKey, nodeId, st[branchKey]);
    st[branchKey][nodeId] = clamped;
  } else {
    st[branchKey][nodeId] = 0;
    cascadeZeroDependents(branchKey, nodeId, st[branchKey]);
  }
  saveState();
  refreshTechTreeUI();
}

function quickFillTechTier(branchKey, tierIdx, mode) {
  const st = ensurePlayerTechState();
  const nodes = PLAYER_TECH_BRANCHES[branchKey];
  const arr = st[branchKey];

  if (mode === "zero") {
    for (const n of nodes) {
      if (n.tier === tierIdx) {
        arr[n.id] = 0;
        cascadeZeroDependents(branchKey, n.id, arr);
      }
    }
  } else {
    for (const n of nodes) {
      if (n.tier === tierIdx) {
        unlockAncestorsToOne(branchKey, n.id, arr);
        const target = mode === "max" ? n.maxLvl : 1;
        arr[n.id] = Math.max(arr[n.id] || 0, target);
      }
    }
  }
  saveState();
  refreshTechTreeUI();
}

function renderSelectedHighlightOnly() {
  document.querySelectorAll(".tech-circle-node.is-selected").forEach(el => el.classList.remove("is-selected"));
  if (selectedTechNode && selectedTechNode.branch === activeTechTab) {
    const el = document.getElementById(`tech-node-${selectedTechNode.branch}-${selectedTechNode.id}`);
    if (el) el.classList.add("is-selected");
  }
}

/**
 * Computes combined Player Tech Tree modifiers from all 3 branches.
 */
function computeTechModifiers(treeState) {
  const totals = {};
  for (const k in TECH_NODE_META) totals[k] = 0;

  for (const bKey of ["forge", "power", "skills"]) {
    const nodes = PLAYER_TECH_BRANCHES[bKey];
    const arr = treeState[bKey];
    for (let i = 0; i < nodes.length; i++) {
      const lvl = arr[i] || 0;
      if (lvl > 0) {
        totals[nodes[i].type] += lvl * nodes[i].perLvl;
      }
    }
  }
  return totals;
}

function formatDurationCompact(totalSec) {
  const s = Math.max(0, Math.round(totalSec));
  if (s < 60) return `${s}s`;
  const mTotal = Math.floor(s / 60);
  if (mTotal < 60) {
    const remS = s % 60;
    return remS > 0 ? `${mTotal}m ${remS}s` : `${mTotal}m`;
  }
  const hTotal = Math.floor(mTotal / 60);
  const remM = mTotal % 60;
  if (hTotal < 24) {
    return remM > 0 ? `${hTotal}h ${remM}m` : `${hTotal}h`;
  }
  const days = Math.floor(hTotal / 24);
  const remH = hTotal % 24;
  return remH > 0 ? `${days}d ${remH}h` : `${days}d`;
}

// --- F2P Lookahead DAG Pathfinder ---

function getBaseLevelCostAndTime(tier, targetLvl) {
  const cfg = TECH_TIER_COST_DATA[tier];
  const idx = Math.max(0, Math.min(targetLvl - 1, 4));
  return { cost: cfg.costs[idx], time: cfg.times[idx] };
}

function getAdjustedCostAndTime(tier, targetLvl, costDiscountPct, speedBonusPct) {
  const base = getBaseLevelCostAndTime(tier, targetLvl);
  const costMult = Math.max(0.1, 1.0 - (costDiscountPct / 100.0));
  const speedDiv = 1.0 + (speedBonusPct / 100.0);
  return {
    cost: Math.max(1, Math.round(base.cost * costMult)),
    time: Math.max(1, Math.floor(base.time / speedDiv))
  };
}

function getMissingClosure(branchKey, nodeId, simLevels) {
  const nodes = PLAYER_TECH_BRANCHES[branchKey];
  const visited = new Set();
  const order = [];

  function dfs(id) {
    if (visited.has(id)) return;
    visited.add(id);
    const n = nodes[id];
    for (const rId of n.reqs) {
      if ((simLevels[rId] || 0) === 0) {
        dfs(rId);
      }
    }
    order.push(n);
  }

  dfs(nodeId);
  return order;
}

function getGoalWeightMap(goal) {
  const w = {};
  for (const k in TECH_NODE_META) w[k] = 0;

  if (goal === "pet_asc") {
    w.ExtraEggChance = 155;
    w.MythicEggTimer = 110;
    w.UltimateEggTimer = 80;
    w.LegendaryEggTimer = 50;
    w.EpicEggTimer = 26;
    w.RareEggTimer = 10;
    w.CommonEggTimer = 4;
  } else if (goal === "mount_asc") {
    w.ExtraMountChance = 155;
    w.MountSummonCost = 145;
  } else if (goal === "forge_asc") {
    w.ForgeTimerSpeed = 130;
    w.ForgeUpgradeCost = 125;
    w.FreeForgeChance = 115;
    w.EquipmentSellPrice = 105;
    w.HammerThiefHammerReward = 72;
    w.HammerThiefCoinReward = 72;
    w.AutoForge = 55;
    w.MaxOfflineReward = 48;
    w.CoinOfflineReward = 42;
    w.HammerOfflineReward = 42;
  } else {
    const core = computeCoreStats(appState.items);
    let slotDmgSum = 0, slotHpSum = 0, petDmg = 0, petHp = 0, mountDmg = 0, mountHp = 0;
    const perSlotDmg = [0, 0, 0, 0, 0, 0, 0, 0];
    const perSlotHp = [0, 0, 0, 0, 0, 0, 0, 0];

    for (let i = 0; i < 12; i++) {
      if (!appState.items[i]) continue;
      const d = parseHybridItemDetails(appState.items[i], i === 8);
      if (i < 8) {
        perSlotDmg[i] = d.baseDmg;
        perSlotHp[i] = d.baseHp;
        slotDmgSum += d.baseDmg;
        slotHpSum += d.baseHp;
      } else if (i === 8) {
        mountDmg += d.baseDmg;
        mountHp += d.baseHp;
      } else {
        petDmg += d.baseDmg;
        petHp += d.baseHp;
      }
    }

    const totalBaseD = Math.max(core.totalDmg, 1);
    const totalBaseH = Math.max(core.totalHp, 1);
    const hasEquippedGear = (slotDmgSum + slotHpSum + mountDmg + mountHp + petDmg + petHp) > 0;

    const isHpFocus = appState.fairy_type === "Tira" || (appState.target_build && (appState.target_build.includes("Tira") || appState.target_build.includes("Anti-Mira")));
    const dmgFocusMult = isHpFocus ? 0.72 : 1.0;
    const hpFocusMult = isHpFocus ? 1.05 : 0.45;

    const dmgShare = (val, fallback) => hasEquippedGear ? (0.35 + 1.65 * (val / totalBaseD)) : fallback;
    const hpShare = (val, fallback) => hasEquippedGear ? (0.35 + 1.65 * (val / totalBaseH)) : fallback;

    w.WeaponBonus = (75 * dmgShare(perSlotDmg[5], 0.85) * dmgFocusMult) + (45 * hpShare(perSlotHp[5], 0.4) * hpFocusMult);
    w.GloveBonus = 85 * dmgShare(perSlotDmg[2], 0.7) * dmgFocusMult;
    w.NecklaceBonus = 85 * dmgShare(perSlotDmg[3], 0.7) * dmgFocusMult;
    w.RingBonus = 85 * dmgShare(perSlotDmg[4], 0.7) * dmgFocusMult;

    w.HelmetBonus = 80 * hpShare(perSlotHp[0], 0.65) * hpFocusMult;
    w.BodyBonus = 80 * hpShare(perSlotHp[1], 0.65) * hpFocusMult;
    w.ShoeBonus = 80 * hpShare(perSlotHp[6], 0.65) * hpFocusMult;
    w.BeltBonus = 80 * hpShare(perSlotHp[7], 0.65) * hpFocusMult;

    w.MountDamage = 95 * dmgShare(mountDmg, 0.85) * dmgFocusMult;
    w.MountHealth = 95 * hpShare(mountHp, 0.85) * hpFocusMult;
    w.PetBonusDamage = 105 * dmgShare(petDmg, 1.1) * dmgFocusMult;
    w.PetBonusHealth = 105 * hpShare(petHp, 1.1) * hpFocusMult;

    w.SkillDamage = 70 * (isHpFocus ? 0.9 : 0.85);
    w.SkillPassiveDamage = 65 * dmgFocusMult;
    w.SkillPassiveHealth = 65 * hpFocusMult;

    w.WeaponLevelUp = 50 * dmgShare(perSlotDmg[5], 0.8) * dmgFocusMult;
    w.GloveLevelUp = 45 * dmgShare(perSlotDmg[2], 0.7) * dmgFocusMult;
    w.NecklaceLevelUp = 45 * dmgShare(perSlotDmg[3], 0.7) * dmgFocusMult;
    w.RingLevelUp = 45 * dmgShare(perSlotDmg[4], 0.7) * dmgFocusMult;
    w.HelmetLevelUp = 42 * hpShare(perSlotHp[0], 0.65) * hpFocusMult;
    w.BodyLevelUp = 42 * hpShare(perSlotHp[1], 0.65) * hpFocusMult;
    w.ShoeLevelUp = 42 * hpShare(perSlotHp[6], 0.65) * hpFocusMult;
    w.BeltLevelUp = 42 * hpShare(perSlotHp[7], 0.65) * hpFocusMult;

    w.FreeForgeChance = 20;
    w.EquipmentSellPrice = 15;
    w.ForgeUpgradeCost = 18;
    w.ForgeTimerSpeed = 16;
    w.ExtraMountChance = 24;
    w.ExtraEggChance = 24;
  }
  return w;
}

function estimateRemainingGoalHorizon(simTree, weights) {
  let remBaseCost = 0;
  let remBaseTime = 0;
  for (const bKey of ["forge", "power", "skills"]) {
    const nodes = PLAYER_TECH_BRANCHES[bKey];
    const arr = simTree[bKey];
    for (const n of nodes) {
      if ((weights[n.type] || 0) <= 0) continue;
      const cur = arr[n.id] || 0;
      for (let l = cur + 1; l <= n.maxLvl; l++) {
        const bt = getBaseLevelCostAndTime(n.tier, l);
        remBaseCost += bt.cost;
        remBaseTime += bt.time;
      }
    }
  }
  return { remBaseCost, remBaseTime };
}

function getDynamicNodeLevelUtility(nodeType, weights, simTree, horizon, bottleneck) {
  if (weights[nodeType] && weights[nodeType] > 0) {
    return weights[nodeType];
  }

  const mods = computeTechModifiers(simTree);
  const curCostRed = Math.min(mods.TechNodeUpgradeCost || 0, 75);
  const curSpeed = mods.TechResearchTimer || 0;
  const curZombie = mods.ZombieRushTechPotions || 0;

  if (nodeType === "TechNodeUpgradeCost") {
    const effHorizonCost = Math.min(horizon.remBaseCost, 150000);
    const savePct = 2.0 / Math.max(100 - curCostRed, 25);
    const bottleMult = bottleneck === "potions" ? 1.55 : (bottleneck === "time" ? 0.55 : 1.0);
    return (effHorizonCost / 1000.0) * savePct * 42.0 * bottleMult;
  }

  if (nodeType === "TechResearchTimer") {
    const effHorizonHours = Math.min(horizon.remBaseTime / 3600.0, 1600);
    const speedGain = 4.0 / (100 + curSpeed);
    const bottleMult = bottleneck === "time" ? 1.75 : (bottleneck === "potions" ? 0.65 : 1.0);
    return (effHorizonHours / 24.0) * speedGain * 65.0 * bottleMult;
  }

  if (nodeType === "ZombieRushTechPotions") {
    const effHorizonCost = Math.min(horizon.remBaseCost, 150000);
    const incomeGain = 2.0 / (100 + curZombie);
    const bottleMult = bottleneck === "potions" ? 1.65 : (bottleneck === "time" ? 0.35 : 0.9);
    return (effHorizonCost / 1000.0) * incomeGain * 24.0 * bottleMult;
  }

  return 0;
}

function computeOptimalTechPath(maxAtomicSteps = 22) {
  const st = ensurePlayerTechState();
  const simTree = {
    forge: [...st.forge],
    power: [...st.power],
    skills: [...st.skills]
  };

  const weights = getGoalWeightMap(st.goal);
  const rawSteps = [];

  for (let iter = 0; iter < maxAtomicSteps; iter++) {
    const mods = computeTechModifiers(simTree);
    const curCostDiscount = mods.TechNodeUpgradeCost || 0;
    const curSpeedBonus = mods.TechResearchTimer || 0;
    const curZombieBonus = mods.ZombieRushTechPotions || 0;
    const horizon = estimateRemainingGoalHorizon(simTree, weights);

    let bestBundle = null;

    for (const bKey of ["forge", "power", "skills"]) {
      const nodes = PLAYER_TECH_BRANCHES[bKey];
      const arr = simTree[bKey];

      for (const n of nodes) {
        const curLvl = arr[n.id] || 0;
        if (curLvl >= n.maxLvl) continue;

        const directUtil = getDynamicNodeLevelUtility(n.type, weights, simTree, horizon, st.bottleneck);
        if (directUtil <= 0) continue;

        const isUnlocked = curLvl > 0 || arePrereqsMet(bKey, n.id, arr);
        const actions = [];

        if (isUnlocked) {
          actions.push({ branch: bKey, node: n, toLvl: curLvl + 1, isRush: false });
        } else {
          const closure = getMissingClosure(bKey, n.id, arr);
          if (closure.length > 22) continue;
          for (let ci = 0; ci < closure.length; ci++) {
            const cn = closure[ci];
            const isTarget = cn.id === n.id;
            actions.push({ branch: bKey, node: cn, toLvl: 1, isRush: !isTarget });
          }
        }

        let sumCost = 0;
        let sumTime = 0;
        let sumUtil = 0;
        let localCostDisc = curCostDiscount;
        let localSpeed = curSpeedBonus;

        for (const act of actions) {
          const adj = getAdjustedCostAndTime(act.node.tier, act.toLvl, localCostDisc, localSpeed);
          sumCost += adj.cost;
          sumTime += adj.time;
          sumUtil += getDynamicNodeLevelUtility(act.node.type, weights, simTree, horizon, st.bottleneck);
          if (act.node.type === "TechNodeUpgradeCost") localCostDisc += act.node.perLvl;
          if (act.node.type === "TechResearchTimer") localSpeed += act.node.perLvl;
        }

        const effectivePotionCost = sumCost / (1.0 + curZombieBonus / 100.0);
        const sumHours = Math.max(sumTime / 3600.0, 0.05);

        let denom = 1.0;
        if (st.bottleneck === "potions") {
          denom = effectivePotionCost * (1.0 + 0.04 * (sumHours / 24.0));
        } else if (st.bottleneck === "time") {
          denom = sumHours + (effectivePotionCost / 15000.0) * 0.2;
        } else {
          denom = Math.pow(effectivePotionCost, 0.58) * Math.pow(sumHours * 45.0, 0.42);
        }

        const roi = sumUtil / Math.max(denom, 0.0001);
        if (!bestBundle || roi > bestBundle.roi) {
          bestBundle = { branch: bKey, actions, roi, sumCost, sumTime };
        }
      }
    }

    if (!bestBundle) break;

    for (const act of bestBundle.actions) {
      const m = computeTechModifiers(simTree);
      const adj = getAdjustedCostAndTime(act.node.tier, act.toLvl, m.TechNodeUpgradeCost || 0, m.TechResearchTimer || 0);
      const fromLvl = simTree[act.branch][act.node.id] || 0;
      simTree[act.branch][act.node.id] = act.toLvl;

      rawSteps.push({
        branch: act.branch,
        node: act.node,
        fromLvl,
        toLvl: act.toLvl,
        cost: adj.cost,
        time: adj.time,
        isRush: act.isRush
      });
    }
    if (rawSteps.length >= maxAtomicSteps) break;
  }

  const groupedSteps = [];
  for (const s of rawSteps) {
    const prev = groupedSteps[groupedSteps.length - 1];
    if (prev && prev.branch === s.branch && prev.node.id === s.node.id && prev.toLvl === s.fromLvl) {
      prev.toLvl = s.toLvl;
      prev.cost += s.cost;
      prev.time += s.time;
      prev.isRush = prev.isRush && s.isRush;
    } else {
      groupedSteps.push({ ...s });
    }
  }

  const byKey = {};
  let totalCost = 0;
  let totalTimeSec = 0;
  groupedSteps.forEach((step, idx) => {
    totalCost += step.cost;
    totalTimeSec += step.time;
    const stepNum = idx + 1;
    step.stepNum = stepNum;
    step.actionBadge = step.toLvl === step.node.maxLvl ? "MAX" : (step.toLvl === 1 && step.fromLvl === 0 ? "RUSH 1" : `➔ ${step.toLvl}/${step.node.maxLvl}`);
    if (!byKey[step.node.key]) {
      byKey[step.node.key] = {
        stepNum,
        targetLvl: step.toLvl,
        actionBadge: step.actionBadge,
        isNext: stepNum === 1,
        cost: step.cost,
        time: step.time
      };
    }
  });

  return { steps: groupedSteps, byKey, totalCost, totalTimeSec };
}

// --- Full-Page Subpage Opening / Closing & Rendering ---

function openTechTreePage() {
  ensurePlayerTechState();
  ensureClanTechState();
  syncTechTreeControls();

  const header = document.getElementById("app-header");
  const main = document.getElementById("main-optimizer-view");
  const footer = document.getElementById("app-footer");
  const page = document.getElementById("tech-tree-page");

  if (header) header.classList.add("hidden");
  if (main) main.classList.add("hidden");
  if (footer) footer.classList.add("hidden");
  if (page) page.classList.remove("hidden");

  window.scrollTo(0, 0);
  refreshTechTreeUI();
}

function closeTechTreePage() {
  const header = document.getElementById("app-header");
  const main = document.getElementById("main-optimizer-view");
  const footer = document.getElementById("app-footer");
  const page = document.getElementById("tech-tree-page");

  if (page) page.classList.add("hidden");
  if (header) header.classList.remove("hidden");
  if (main) main.classList.remove("hidden");
  if (footer) footer.classList.remove("hidden");

  if (typeof updateUI === "function") updateUI();
  window.scrollTo(0, 0);
}

function syncTechTreeControls() {
  const st = ensurePlayerTechState();
  const goalSel = document.getElementById("select-tech-goal");
  const bottleSel = document.getElementById("select-tech-bottleneck");
  const potInp = document.getElementById("inp-tech-potions");

  if (goalSel) goalSel.value = st.goal;
  if (bottleSel) bottleSel.value = st.bottleneck;
  if (potInp) potInp.value = st.potions > 0 ? String(st.potions) : "";
}

function refreshTechTreeUI() {
  const st = ensurePlayerTechState();
  ensureClanTechState();
  activeTechPlan = computeOptimalTechPath(24);
  const isClanTab = activeTechTab === "clan";

  const controlsShell = document.getElementById("tech-controls-shell");
  const legendBar = document.getElementById("tech-stage-legend");
  const inspectorBar = document.getElementById("tech-node-inspector");
  if (controlsShell) controlsShell.classList.toggle("hidden", isClanTab);
  if (legendBar) legendBar.classList.toggle("hidden", isClanTab);
  if (inspectorBar) inspectorBar.classList.toggle("hidden", isClanTab);

  renderTechTabsBadges(st, activeTechPlan);

  if (isClanTab) {
    renderClanTechPanel(st);
    return;
  }

  if (!selectedTechNode || !PLAYER_TECH_BRANCHES[selectedTechNode.branch] || !PLAYER_TECH_BRANCHES[selectedTechNode.branch][selectedTechNode.id]) {
    const first = activeTechPlan.steps[0];
    selectedTechNode = first ? { branch: first.branch, id: first.node.id } : { branch: activeTechTab, id: 0 };
  }
  renderTechSummaryBanner(st, activeTechPlan);
  renderTechNextQueue(st, activeTechPlan);
  renderActiveTechBranchCanvas(activeTechTab, st, activeTechPlan);
  renderSelectedNodeInspector(st, activeTechPlan);
}

function renderTechSummaryBanner(st, plan) {
  const banner = document.getElementById("tech-live-summary");
  if (!banner) return;
  const mods = computeTechModifiers(st);

  const forgeCostDisc = mods.ForgeUpgradeCost || 0;
  const forgeSpd = mods.ForgeTimerSpeed || 0;
  const techCostDisc = mods.TechNodeUpgradeCost || 0;
  const techSpd = mods.TechResearchTimer || 0;
  const mountCost = Math.round(50 * (1 - (mods.MountSummonCost || 0) / 100));
  const extraEgg = mods.ExtraEggChance || 0;
  const extraMount = mods.ExtraMountChance || 0;
  const mythEggSpd = mods.MythicEggTimer || 0;

  banner.innerHTML = `
    <div class="tech-stat-chips">
      <span class="tech-chip">${RED_POTION_SVG} Tech Cost: <b>-${techCostDisc}%</b></span>
      <span class="tech-chip">⚡ Tech Speed: <b>+${techSpd}%</b></span>
      <span class="tech-chip">🔨 Forge: <b>-${forgeCostDisc}% / +${forgeSpd}%</b></span>
      <span class="tech-chip">🐎 Mount: <b>${mountCost} CW (+${extraMount}%)</b></span>
      <span class="tech-chip">🥚 Extra/Mythic: <b>+${extraEgg}% / +${mythEggSpd}%</b></span>
    </div>
    <div class="tech-path-totals">
      Green Path (${plan.steps.length} steps): <b>${RED_POTION_SVG} ${plan.totalCost.toLocaleString("en-US")}</b> • <b>⏱️ ${formatDurationCompact(plan.totalTimeSec)}</b>
    </div>
  `;
}

function renderTechTabsBadges(st, plan) {
  const counts = { forge: 0, power: 0, skills: 0 };
  for (const s of plan.steps) counts[s.branch]++;

  for (const bKey of ["forge", "power", "skills"]) {
    const btn = document.getElementById(`btn-tech-tab-${bKey}`);
    if (!btn) continue;
    const isAct = activeTechTab === bKey;
    btn.classList.toggle("active", isAct);

    const lvlSum = st[bKey].reduce((a, b) => a + b, 0);
    const maxSum = PLAYER_TECH_BRANCHES[bKey].reduce((a, n) => a + n.maxLvl, 0);
    const pct = maxSum > 0 ? ((lvlSum / maxSum) * 100).toFixed(1) : "0.0";
    const labels = { forge: "🔨 Forge", power: "⚔️ Power", skills: "🐾 Skills, Pets & Tech" };
    const badge = counts[bKey] > 0 ? ` <span class="tech-tab-green-dot">${counts[bKey]}</span>` : "";
    btn.innerHTML = `${labels[bKey]} <span class="tech-tab-pct">${pct}%</span>${badge}`;
  }

  const clanBtn = document.getElementById("btn-tech-tab-clan");
  if (clanBtn) {
    clanBtn.classList.toggle("active", activeTechTab === "clan");
    const ct = ensureClanTechState();
    const cSum = CLAN_TECH_NODES.reduce((s, n) => s + (ct[n.key] || 0), 0);
    const cMax = CLAN_TECH_NODES.reduce((s, n) => s + n.maxLvl, 0);
    const cPct = cMax > 0 ? ((cSum / cMax) * 100).toFixed(1) : "0.0";
    clanBtn.innerHTML = `🛡️ Clan Tech <span class="tech-tab-pct">${cPct}%</span>`;
  }
}

function renderTechNextQueue(st, plan) {
  const container = document.getElementById("tech-next-queue");
  if (!container) return;

  if (!plan.steps || plan.steps.length === 0) {
    container.innerHTML = `<div style="color:#27ae60; font-weight:700; font-size:0.82rem; padding:4px;">🏆 All Tier 1–5 target nodes for this Goal are maxed!</div>`;
    return;
  }

  const branchTags = { forge: "Forge", power: "Power", skills: "Skills" };
  let runningPotions = 0;

  container.innerHTML = plan.steps.slice(0, 8).map(step => {
    runningPotions += step.cost;
    const canAfford = st.potions > 0 && runningPotions <= st.potions;
    const affordTag = st.potions > 0
      ? `<span class="tq-afford ${canAfford ? "ok" : "no"}">${canAfford ? "READY" : "LOW"}</span>`
      : "";
    const isNext = step.stepNum === 1;
    const tierLbl = TECH_TIER_COST_DATA[step.node.tier].label;

    return `
      <button class="tech-queue-pill ${isNext ? "is-next" : ""}" onclick="focusTechNode('${step.branch}', ${step.node.id})">
        <div class="tq-top">
          <span class="tq-num">#${step.stepNum}</span>
          <span class="tq-branch">${branchTags[step.branch]} ${tierLbl}</span>
          <span class="tq-badge ${step.actionBadge === 'MAX' ? 'badge-max' : 'badge-rush'}">${step.actionBadge}</span>
        </div>
        <div class="tq-name">${step.node.short} <span style="opacity:0.8;">(${step.fromLvl}➔${step.toLvl})</span></div>
        <div class="tq-cost">${affordTag}${RED_POTION_SVG}${step.cost.toLocaleString("en-US")} • ⏱️${formatDurationCompact(step.time)}</div>
      </button>
    `;
  }).join("");
}

function focusTechNode(branchKey, nodeId) {
  selectedTechNode = { branch: branchKey, id: nodeId };
  if (activeTechTab !== branchKey) {
    activeTechTab = branchKey;
    refreshTechTreeUI();
  } else {
    renderSelectedNodeInspector(ensurePlayerTechState(), activeTechPlan);
    renderSelectedHighlightOnly();
  }
  const el = document.getElementById(`tech-node-${branchKey}-${nodeId}`);
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "center" });
    el.classList.add("tech-node-ping");
    setTimeout(() => el.classList.remove("tech-node-ping"), 1100);
  }
}

function renderActiveTechBranchCanvas(branchKey, st, plan) {
  const container = document.getElementById("tech-tree-canvas");
  if (!container) return;

  const nodes = PLAYER_TECH_BRANCHES[branchKey];
  const arr = st[branchKey];

  const layersMap = {};
  const tierStartLayer = {};
  for (const n of nodes) {
    if (!layersMap[n.layer]) layersMap[n.layer] = [];
    layersMap[n.layer].push(n);
    if (tierStartLayer[n.tier] === undefined || n.layer < tierStartLayer[n.tier]) {
      tierStartLayer[n.tier] = n.layer;
    }
  }
  const sortedLayers = Object.keys(layersMap).map(Number).sort((a, b) => a - b);

  // Reverse lookup: which tier begins at layer L
  const tierStartingAtLayer = {};
  for (let t = 0; t < 5; t++) {
    if (tierStartLayer[t] !== undefined) tierStartingAtLayer[tierStartLayer[t]] = t;
  }

  let rowsHtml = "";
  for (const l of sortedLayers) {
    if (tierStartingAtLayer[l] !== undefined) {
      const t = tierStartingAtLayer[l];
      const tierNodes = nodes.filter(n => n.tier === t);
      const tierLvls = tierNodes.reduce((sum, n) => sum + (arr[n.id] || 0), 0);
      const tierMax = tierNodes.reduce((sum, n) => sum + n.maxLvl, 0);
      rowsHtml += `
        <div class="tech-tier-marker" data-tier="${t}">
          <div class="tech-tier-left">
            <span class="tech-tier-badge">TIER ${t + 1}</span>
            <span class="tech-tier-prog">${tierLvls}/${tierMax}</span>
          </div>
          <div class="tech-tier-line-gap"></div>
          <div class="tech-tier-quick">
            <button class="tech-q-btn q-zero" onclick="quickFillTechTier('${branchKey}', ${t}, 'zero')" title="Reset Tier ${t + 1}">0</button>
            <button class="tech-q-btn q-one" onclick="quickFillTechTier('${branchKey}', ${t}, 'one')" title="Set Tier ${t + 1} unlocked to 1/5">1/5</button>
            <button class="tech-q-btn q-max" onclick="quickFillTechTier('${branchKey}', ${t}, 'max')" title="Max Tier ${t + 1}">Max</button>
          </div>
        </div>
      `;
    }

    const cols = [null, null, null];
    for (const n of layersMap[l]) cols[n.col] = n;

    const cellsHtml = cols.map(n => {
      if (!n) return `<div class="tech-cell-empty"></div>`;

      const cur = arr[n.id] || 0;
      const unlocked = cur > 0 || arePrereqsMet(branchKey, n.id, arr);
      const pathInfo = plan.byKey[n.key] || null;
      const isNext = pathInfo && pathInfo.isNext;
      const isOnPath = !!pathInfo;
      const isMaxed = cur >= n.maxLvl;
      const isSelected = selectedTechNode && selectedTechNode.branch === branchKey && selectedTechNode.id === n.id;

      let cls = "tech-circle-node";
      if (isMaxed) cls += " is-maxed";
      else if (cur > 0) cls += " is-active";
      else if (unlocked) cls += " is-unlocked";
      else cls += " is-locked";

      if (isNext) cls += " path-next";
      else if (isOnPath) cls += " path-green";
      if (isSelected) cls += " is-selected";

      const pathBadge = pathInfo
        ? `<span class="tech-path-pill ${isNext ? "pill-next" : ""}">#${pathInfo.stepNum}</span>`
        : "";
      const lvlLabel = isMaxed ? "Max" : `${cur}/${n.maxLvl}`;

      return `
        <div class="tech-node-slot">
          <div id="tech-node-${branchKey}-${n.id}"
               class="${cls}"
               title="${n.name} (${lvlLabel}) — Left click: +1 | Right click: -1"
               onclick="selectAndIncrementTechNode('${branchKey}', ${n.id})"
               oncontextmenu="handleTechNodeRightClick(event, '${branchKey}', ${n.id})">
            ${pathBadge}
            ${getTechNodeIconSvg(n.type)}
          </div>
          <div class="tech-circle-lbl ${isMaxed ? "lbl-max" : (isOnPath ? "lbl-path" : "")}">${lvlLabel}</div>
        </div>
      `;
    }).join("");

    rowsHtml += `<div class="tech-layer-row" data-layer="${l}">${cellsHtml}</div>`;
  }

  container.innerHTML = `
    <div class="tech-tree-graph-wrap" id="tech-tree-graph-wrap">
      <svg class="tech-svg-lines" id="tech-tree-svg"></svg>
      <div class="tech-layers-stack">${rowsHtml}</div>
    </div>
  `;

  drawTechTreeSvgEdges(branchKey, st, plan);
  requestAnimationFrame(() => drawTechTreeSvgEdges(branchKey, st, plan));
}

/**
 * Renders orthogonal game-style connector pipes (straight, T-split, T-merge, and + cross junctions)
 * continuously from Tier 1 through Tier 5.
 */
function drawTechTreeSvgEdges(branchKey, st, plan) {
  const wrap = document.getElementById("tech-tree-graph-wrap");
  const svg = document.getElementById("tech-tree-svg");
  if (!wrap || !svg) return;

  const wrapRect = wrap.getBoundingClientRect();
  if (wrapRect.width === 0) return;

  svg.setAttribute("width", wrapRect.width);
  svg.setAttribute("height", wrapRect.height);
  svg.setAttribute("viewBox", `0 0 ${wrapRect.width} ${wrapRect.height}`);

  const nodes = PLAYER_TECH_BRANCHES[branchKey];
  const arr = st[branchKey];

  const coords = {};
  for (const n of nodes) {
    const el = document.getElementById(`tech-node-${branchKey}-${n.id}`);
    if (!el) continue;
    const r = el.getBoundingClientRect();
    coords[n.id] = {
      cx: (r.left - wrapRect.left) + (r.width / 2),
      cy: (r.top - wrapRect.top) + (r.height / 2),
      top: r.top - wrapRect.top,
      bottom: r.bottom - wrapRect.top
    };
  }

  let pathsHtml = "";
  const spineCenterX = wrapRect.width / 2;

  for (const child of nodes) {
    const c = coords[child.id];
    if (!c) continue;

    for (const pId of child.reqs) {
      const parent = nodes[pId];
      const p = coords[pId];
      if (!p) continue;

      const childOnPath = !!plan.byKey[child.key];
      const parentOnPath = !!plan.byKey[parent.key];
      const parentActive = (arr[parent.id] || 0) >= 1;
      const childActive = (arr[child.id] || 0) >= 1;

      let stroke = "#4b5568";
      let strokeWidth = "2.5";

      if (childOnPath && (parentActive || parentOnPath)) {
        stroke = "#27ae60";
        strokeWidth = "3.4";
      } else if (parentActive && childActive) {
        stroke = "#b87b48";
        strokeWidth = "3";
      } else if (parentActive) {
        stroke = "#6c7a96";
        strokeWidth = "2.5";
      }

      let d = "";
      if (parent.col === child.col) {
        // Straight vertical segment (even across tier headers)
        d = `M ${p.cx.toFixed(1)} ${p.cy.toFixed(1)} L ${c.cx.toFixed(1)} ${c.cy.toFixed(1)}`;
      } else if (parent.col === 1 && child.col !== 1) {
        // Check if child belongs to a + diamond (child feeds back into col 1 next row)
        const isDiamond = child.children.some(cid => nodes[cid] && nodes[cid].col === 1);
        if (isDiamond) {
          d = `M ${p.cx.toFixed(1)} ${p.cy.toFixed(1)} L ${p.cx.toFixed(1)} ${c.cy.toFixed(1)} L ${c.cx.toFixed(1)} ${c.cy.toFixed(1)}`;
        } else {
          // T-split cleanly above child row
          const midY = (p.bottom + c.top) / 2;
          d = `M ${p.cx.toFixed(1)} ${p.cy.toFixed(1)} L ${p.cx.toFixed(1)} ${midY.toFixed(1)} L ${c.cx.toFixed(1)} ${midY.toFixed(1)} L ${c.cx.toFixed(1)} ${c.cy.toFixed(1)}`;
        }
      } else {
        // Side parent -> center child (T-merge through parent row center Y, matching game screenshots!)
        d = `M ${p.cx.toFixed(1)} ${p.cy.toFixed(1)} L ${(spineCenterX).toFixed(1)} ${p.cy.toFixed(1)} L ${c.cx.toFixed(1)} ${c.cy.toFixed(1)}`;
      }

      // Draw priority order cleanly so active/green pipes overlay grey pipes
      pathsHtml += `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round" data-prio="${stroke === '#27ae60' ? 3 : (stroke === '#b87b48' ? 2 : 1)}" />`;
    }
  }

  // Reorder paths by priority cleanly so green highlights stay crisp on top of neutral grey intersections
  const wrapper = document.createElementNS("http://www.w3.org/2000/svg", "g");
  wrapper.innerHTML = pathsHtml;
  const allPaths = Array.from(wrapper.querySelectorAll("path"));
  allPaths.sort((a, b) => Number(a.getAttribute("data-prio")) - Number(b.getAttribute("data-prio")));
  svg.innerHTML = "";
  allPaths.forEach(pEl => svg.appendChild(pEl));
}

function renderSelectedNodeInspector(st, plan) {
  const bar = document.getElementById("tech-node-inspector");
  if (!bar) return;

  const branchKey = selectedTechNode ? selectedTechNode.branch : activeTechTab;
  const nodeId = selectedTechNode ? selectedTechNode.id : 0;
  const node = PLAYER_TECH_BRANCHES[branchKey][nodeId] || PLAYER_TECH_BRANCHES[activeTechTab][0];
  const cur = st[node.branch][node.id] || 0;
  const isMaxed = cur >= node.maxLvl;
  const mods = computeTechModifiers(st);
  const nextAdj = !isMaxed
    ? getAdjustedCostAndTime(node.tier, cur + 1, mods.TechNodeUpgradeCost || 0, mods.TechResearchTimer || 0)
    : null;

  const curBonus = `+${cur * node.perLvl}${node.unit}`;
  const nextBonus = !isMaxed ? `+${(cur + 1) * node.perLvl}${node.unit}` : "Maxed";
  const pathInfo = plan.byKey[node.key];
  const recTag = pathInfo ? `<span class="ins-rec-badge">#${pathInfo.stepNum} ${pathInfo.actionBadge}</span>` : "";
  const branchNames = { forge: "Forge", power: "Power", skills: "Skills, Pets & Tech" };

  let ringCls = "ins-ico-ring";
  if (isMaxed) ringCls += " is-maxed";
  else if (cur > 0) ringCls += " is-active";
  else if (pathInfo) ringCls += " path-green";

  bar.innerHTML = `
    <div class="ins-left">
      <div class="${ringCls}">${getTechNodeIconSvg(node.type)}</div>
      <div class="ins-meta">
        <div class="ins-title">${node.name} ${recTag}</div>
        <div class="ins-sub">${branchNames[node.branch]} • Tier ${node.tier + 1} • Lvl <b>${cur}/${node.maxLvl}</b> • Effect: <b>${curBonus}</b> ${!isMaxed ? `➔ <span style="color:#27ae60;">${nextBonus}</span>` : ""}</div>
      </div>
    </div>
    <div class="ins-right">
      <div class="ins-cost">
        ${nextAdj ? `${RED_POTION_SVG} <b>${nextAdj.cost.toLocaleString("en-US")}</b> • ⏱️ ${formatDurationCompact(nextAdj.time)}` : `<span style="color:#d94343; font-weight:800;">MAXED</span>`}
      </div>
      <div class="ins-btns">
        <button class="tech-ins-btn" onclick="decrementTechNode('${node.branch}', ${node.id})" ${cur <= 0 ? "disabled" : ""}>−1</button>
        <button class="tech-ins-btn btn-ins-plus" onclick="incrementTechNode('${node.branch}', ${node.id})" ${isMaxed ? "disabled" : ""}>+1</button>
        <button class="tech-ins-btn" onclick="setTechNodeExactLevel('${node.branch}', ${node.id}, 1)" ${cur === 1 ? "disabled" : ""}>1/${node.maxLvl}</button>
        <button class="tech-ins-btn btn-ins-max" onclick="setTechNodeExactLevel('${node.branch}', ${node.id}, ${node.maxLvl})" ${isMaxed ? "disabled" : ""}>Max</button>
      </div>
    </div>
  `;
}

function resetAllPlayerTech() {
  const st = ensurePlayerTechState();
  const ct = ensureClanTechState();
  st.forge.fill(0);
  st.power.fill(0);
  st.skills.fill(0);
  for (const n of CLAN_TECH_NODES) ct[n.key] = 0;
  saveState();
  refreshTechTreeUI();
  if (typeof updateUI === "function") updateUI();
}

function openTechImportExport() {
  const st = ensurePlayerTechState();
  const ct = ensureClanTechState();
  const area = document.getElementById("tech-json-area");
  const panel = document.getElementById("tech-json-panel");
  if (!area || !panel) return;
  area.value = JSON.stringify({
    forge: st.forge,
    power: st.power,
    skills: st.skills,
    clan: ct
  });
  panel.classList.toggle("hidden");
}

function applyTechJsonImport() {
  const area = document.getElementById("tech-json-area");
  if (!area) return;
  try {
    const raw = JSON.parse(area.value.trim());
    if (!raw || typeof raw !== "object") throw new Error("Invalid JSON");
    const st = ensurePlayerTechState();
    const ct = ensureClanTechState();

    const treeSrc = raw.techTree && typeof raw.techTree === "object" ? raw.techTree : raw;
    const mapKeys = {
      forge: ["forge", "Forge", "forgeTech"],
      power: ["power", "Power", "powerTech"],
      skills: ["skills", "Skills", "SkillsPetTech", "skillsPetTech", "skills_pets"]
    };

    for (const bKey of ["forge", "power", "skills"]) {
      let arr = null;
      for (const k of mapKeys[bKey]) {
        if (Array.isArray(treeSrc[k])) {
          arr = treeSrc[k];
          break;
        }
        if (treeSrc[k] && typeof treeSrc[k] === "object") {
          const obj = treeSrc[k];
          const maxLen = PLAYER_TECH_BRANCHES[bKey].length;
          const conv = new Array(maxLen).fill(0);
          for (let i = 0; i < maxLen; i++) {
            conv[i] = parseInt(obj[i] || obj[String(i)] || 0, 10) || 0;
          }
          arr = conv;
          break;
        }
      }
      if (arr) {
        const nodes = PLAYER_TECH_BRANCHES[bKey];
        for (let i = 0; i < nodes.length; i++) {
          st[bKey][i] = Math.max(0, Math.min(parseInt(arr[i], 10) || 0, nodes[i].maxLvl));
        }
      }
    }

    const clanSrc = treeSrc.clan || treeSrc.clan_tech || raw.clan || raw.clan_tech;
    if (clanSrc && typeof clanSrc === "object") {
      for (const n of CLAN_TECH_NODES) {
        if (clanSrc[n.key] !== undefined) {
          ct[n.key] = Math.max(0, Math.min(parseInt(clanSrc[n.key], 10) || 0, n.maxLvl));
        }
      }
    }

    for (const bKey of ["forge", "power", "skills"]) {
      const nodes = PLAYER_TECH_BRANCHES[bKey];
      for (const n of nodes) {
        if ((st[bKey][n.id] || 0) > 0 && !arePrereqsMet(bKey, n.id, st[bKey])) {
          st[bKey][n.id] = 0;
          cascadeZeroDependents(bKey, n.id, st[bKey]);
        }
      }
    }

    saveState();
    document.getElementById("tech-json-panel").classList.add("hidden");
    refreshTechTreeUI();
    if (typeof updateUI === "function") updateUI();
  } catch (e) {
    alert("Error parsing Tech Tree JSON: " + e.message);
  }
}

window.addEventListener("DOMContentLoaded", () => {
  const btnOpen = document.getElementById("btn-open-tech-tree");
  if (btnOpen) btnOpen.addEventListener("click", openTechTreePage);

  const btnBack = document.getElementById("btn-tech-back");
  if (btnBack) btnBack.addEventListener("click", closeTechTreePage);

  for (const bKey of ["forge", "power", "skills", "clan"]) {
    const tabBtn = document.getElementById(`btn-tech-tab-${bKey}`);
    if (tabBtn) {
      tabBtn.addEventListener("click", () => {
        activeTechTab = bKey;
        if (bKey !== "clan") {
          selectedTechNode = { branch: bKey, id: 0 };
        }
        refreshTechTreeUI();
      });
    }
  }

  const goalSel = document.getElementById("select-tech-goal");
  if (goalSel) {
    goalSel.addEventListener("change", (e) => {
      const st = ensurePlayerTechState();
      st.goal = e.target.value;
      saveState();
      refreshTechTreeUI();
    });
  }

  const bottleSel = document.getElementById("select-tech-bottleneck");
  if (bottleSel) {
    bottleSel.addEventListener("change", (e) => {
      const st = ensurePlayerTechState();
      st.bottleneck = e.target.value;
      saveState();
      refreshTechTreeUI();
    });
  }

  const potInp = document.getElementById("inp-tech-potions");
  if (potInp) {
    potInp.addEventListener("input", (e) => {
      const st = ensurePlayerTechState();
      st.potions = Math.max(0, parseInt(e.target.value, 10) || 0);
      saveState();
      renderTechNextQueue(st, activeTechPlan);
    });
  }

  const btnReset = document.getElementById("btn-tech-reset");
  if (btnReset) btnReset.addEventListener("click", resetAllPlayerTech);

  const btnToggleJson = document.getElementById("btn-tech-json");
  if (btnToggleJson) btnToggleJson.addEventListener("click", openTechImportExport);

  const btnApplyJson = document.getElementById("btn-tech-apply-json");
  if (btnApplyJson) btnApplyJson.addEventListener("click", applyTechJsonImport);

  window.addEventListener("resize", () => {
    const page = document.getElementById("tech-tree-page");
    if (page && !page.classList.contains("hidden") && activeTechTab !== "clan") {
      drawTechTreeSvgEdges(activeTechTab, ensurePlayerTechState(), activeTechPlan);
    }
  });
});
