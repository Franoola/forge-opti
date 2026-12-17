

const ITEM_RARITIES = {
  "Primitive": { name: "Primitive", color: "#95a5a6", border: "#95a5a6" },
  "Medieval": { name: "Medieval", color: "#3498db", border: "#3498db" },
  "Early-Modern": { name: "Early-Modern", color: "#2ecc71", border: "#2ecc71" },
  "Modern": { name: "Modern", color: "#f1c40f", border: "#f1c40f" },
  "Space": { name: "Space", color: "#e74c3c", border: "#e74c3c" },
  "Interstellar": { name: "Interstellar", color: "#d980fa", border: "#d980fa" },
  "Multiverse": { name: "Multiverse", color: "#00d2d3", border: "#00d2d3" },
  "Quantum": { name: "Quantum", color: "#6c5ce7", border: "#6c5ce7" },
  "Underworld": { name: "Underworld", color: "#3d2a29", border: "#3d2a29" },
  "Divine": { name: "Divine", color: "#ff8c00", border: "#ff8c00" }
};

const PET_RARITIES = {
  "Common": { name: "Common", color: "#bdc3c7", border: "#bdc3c7" },
  "Rare": { name: "Rare", color: "#3498db", border: "#3498db" },
  "Epic": { name: "Epic", color: "#2ecc71", border: "#2ecc71" },
  "Legendary": { name: "Legendary", color: "#f1c40f", border: "#f1c40f" },
  "Ultimate": { name: "Ultimate", color: "#e74c3c", border: "#e74c3c" },
  "Mythic": { name: "Mythic", color: "#9b59b6", border: "#9b59b6" }
};

const ALL_RARITIES_MAP = {};
for (const k in ITEM_RARITIES) {
  ALL_RARITIES_MAP[k.toLowerCase()] = ITEM_RARITIES[k];
}
for (const k in PET_RARITIES) {
  ALL_RARITIES_MAP[k.toLowerCase()] = PET_RARITIES[k];
}
ALL_RARITIES_MAP["earlymodern"] = ITEM_RARITIES["Early-Modern"];

const STAT_NAMES = {
  md: "Melee DMG", as: "Attack Speed", ls: "Lifesteal",
  dc: "Double Chance", cc: "Crit Chance", cd: "Crit Damage",
  sd: "Skill Damage", bc: "Block Chance", hr: "HP Regen",
  dmg: "Damage %", rd: "Ranged DMG", scd: "Skill CD", hp: "Health %"
};

const ITEM_CAPS = {
  md: 50.0, sd: 30.0, bc: 5.0, hr: 4.0, dmg: 15.0, rd: 15.0, scd: 7.0, hp: 15.0
};

const MAX_ROLLS = {
  cc: 12.0, cd: 80.0, as: 40.0, md: 50.0, rd: 15.0, dmg: 15.0,
  sd: 30.0, dc: 20.0, ls: 20.0, bc: 5.0, hr: 4.0, hp: 15.0, scd: 7.0
};

const BENCHMARKS = {
  "Lora Crit Nuke": 16.3,
  "Ranged Flex (Mira/Lora)": 12.4,
  "Melee Flex Hybrid (Max DPS)": 22.1,
  "Melee Anti-Mira (Full MD)": 12.5,
  "Melee Anti-Mira (MD + DC)": 14.5,
  "Melee Tira Bruiser (MD + HP + DC)": 25.7,
  "Post-Quantum Ranged (No Fairy)": 12.2,
  "Post-Quantum Melee (No Fairy)": 23.3,
  "Pre-Quantum Melee": 9.0
};

const TARGET_BUILD_SPECS = {
  "Lora Crit Nuke": {
    name: "Lora Crit Nuke",
    weapon: "R",
    fairy: "Lora",
    altFairies: [],
    isAdvisorBuild: true,
    totalSlots: 24,
    slots: { cc: 9, as: 6, ls: 2, cd: 7 },
    variants: [
      { cc: 9, as: 6, ls: 2, cd: 7 },
      { cc: 9, as: 6, ls: 3, cd: 6 }
    ],
    coreTags: ["cc", "cd"],
    summary: "9 CC, 6 AS, 2–3 LS, 6–7 CD"
  },
  "Ranged Flex (Mira/Lora)": {
    name: "Ranged Flex (Mira/Lora)",
    weapon: "R",
    fairy: "Mira",
    altFairies: ["Lora"],
    isAdvisorBuild: true,
    totalSlots: 24,
    slots: { as: 6, cc: 6, scd: 3, ls: 2, cd: 7 },
    coreTags: ["cc", "cd", "scd"],
    summary: "6 AS, 6 CC, 3 SCD, 2 LS, 7 CD"
  },
  "Melee Flex Hybrid (Max DPS)": {
    name: "Melee Flex Hybrid (Max DPS)",
    weapon: "M",
    fairy: "Mira",
    altFairies: ["Lora"],
    isAdvisorBuild: true,
    totalSlots: 24,
    slots: { as: 6, scd: 3, ls: 2, md: 5, cc: 4, cd: 4 },
    coreTags: ["md", "cc", "cd", "scd"],
    summary: "6 AS, 3 SCD, 2 LS, 5 MD, 4 CC, 4 CD"
  },
  "Melee Anti-Mira (Full MD)": {
    name: "Melee Anti-Mira (Full MD)",
    weapon: "M",
    fairy: "Mira",
    altFairies: [],
    isAdvisorBuild: true,
    totalSlots: 24,
    slots: { as: 6, scd: 3, ls: 2, md: 13 },
    variants: [
      { as: 6, scd: 3, ls: 2, md: 13 },
      { as: 6, scd: 3, ls: 3, md: 12 }
    ],
    coreTags: ["md", "scd"],
    summary: "6 AS, 3 SCD, 2–3 LS, 12–13 MD"
  },
  "Melee Anti-Mira (MD + DC)": {
    name: "Melee Anti-Mira (MD + DC)",
    weapon: "M",
    fairy: "Mira",
    altFairies: [],
    isAdvisorBuild: true,
    totalSlots: 24,
    slots: { as: 6, scd: 3, ls: 2, md: 10, dc: 3 },
    coreTags: ["md", "scd", "dc"],
    summary: "6 AS, 3 SCD, 2 LS, 10 MD, 3 DC"
  },
  "Melee Tira Bruiser (MD + HP + DC)": {
    name: "Melee Tira Bruiser (MD + HP + DC)",
    weapon: "M",
    fairy: "Tira",
    altFairies: [],
    isAdvisorBuild: true,
    totalSlots: 24,
    slots: { as: 6, ls: 2, md: 8, hp: 6, dc: 2 },
    variants: [
      { as: 6, ls: 2, md: 8, hp: 6, dc: 2 },
      { as: 6, ls: 2, md: 7, hp: 6, dc: 3 }
    ],
    coreTags: ["md", "hp", "dc"],
    summary: "6 AS, 2 LS, 7–8 MD, 6 HP, 2–3 DC"
  },
  "Post-Quantum Ranged (No Fairy)": {
    name: "Post-Quantum Ranged (No Fairy)",
    weapon: "R",
    fairy: "None",
    isAdvisorBuild: false,
    totalSlots: 24,
    slots: { cc: 8, as: 6, ls: 2, cd: 8 }
  },
  "Post-Quantum Melee (No Fairy)": {
    name: "Post-Quantum Melee (No Fairy)",
    weapon: "M",
    fairy: "None",
    isAdvisorBuild: false,
    totalSlots: 24,
    slots: { md: 5, as: 6, cc: 5, ls: 2, cd: 6 }
  },
  "Pre-Quantum Melee": {
    name: "Pre-Quantum Melee",
    weapon: "M",
    fairy: "None",
    isAdvisorBuild: false,
    totalSlots: 24,
    slots: { md: 6, as: 6, ls: 3, dc: 5, cd: 4 }
  }
};

function evaluateSlotSaturationForMap(rollsByTag, targetSlots) {
  let totalSaturated = 0.0;
  let totalTargetSlots = 0;
  const breakdown = {};

  for (const tag in targetSlots) {
    const requiredCount = targetSlots[tag];
    totalTargetSlots += requiredCount;
    const maxRoll = MAX_ROLLS[tag] || 1.0;

    // Prioritize highest rolls first
    const rolls = (rollsByTag[tag] || []).slice().sort((a, b) => b - a);
    let satSum = 0.0;

    for (let i = 0; i < requiredCount; i++) {
      if (i < rolls.length) {
        const sat = Math.min(rolls[i] / maxRoll, 1.0);
        satSum += sat;
      }
    }

    totalSaturated += satSum;
    breakdown[tag] = {
      required: requiredCount,
      filled: Math.min(rolls.length, requiredCount),
      satSum: satSum,
      pct: (satSum / requiredCount) * 100.0
    };
  }

  const matchPct = totalTargetSlots > 0 ? (totalSaturated / totalTargetSlots) * 100.0 : 0.0;
  return { matchPct, totalSaturated, totalTargetSlots, breakdown, slots: targetSlots };
}

function calculateSlotSaturationMatch(itemsArr, targetBuildName) {
  const spec = TARGET_BUILD_SPECS[targetBuildName] || TARGET_BUILD_SPECS["Ranged Flex (Mira/Lora)"];

  // Extract all substat rolls from items (ignoring base health/damage)
  const rollsByTag = {};
  for (let i = 0; i < 12; i++) {
    const raw = itemsArr[i];
    if (!raw) continue;
    const parts = raw.split(",").map(p => p.trim());
    for (const p of parts) {
      const m = p.toLowerCase().match(/^([0-9.]+)([a-z]+)$/);
      if (m) {
        const val = parseFloat(m[1]);
        const tag = m[2];
        if (['h', 'kh', 'mh', 'bh', 'th', 'd', 'kd', 'bd', 'td'].includes(tag)) continue;
        if (!rollsByTag[tag]) rollsByTag[tag] = [];
        rollsByTag[tag].push(val);
      }
    }
  }

  const variants = spec.variants && spec.variants.length > 0 ? spec.variants : [spec.slots];
  let bestRes = null;
  for (const vSlots of variants) {
    const res = evaluateSlotSaturationForMap(rollsByTag, vSlots);
    if (!bestRes || res.matchPct > bestRes.matchPct) {
      bestRes = res;
    }
  }

  return bestRes;
}

const BPS = [
  { req: 400.1, interval: 0.4, delay: 0.1 },
  { req: 275.1, interval: 0.5, delay: 0.1 },
  { req: 200.1, interval: 0.6, delay: 0.1 },
  { req: 150.1, interval: 0.7, delay: 0.1 },
  { req: 114.3, interval: 0.8, delay: 0.1 },
  { req: 87.6, interval: 0.9, delay: 0.1 },
  { req: 66.7, interval: 1.0, delay: 0.1 },
  { req: 50.1, interval: 1.1, delay: 0.1 },
  { req: 36.4, interval: 1.2, delay: 0.1 },
  { req: 25.1, interval: 1.3, delay: 0.1 },
  { req: 15.4, interval: 1.4, delay: 0.2 },
  { req: 7.2, interval: 1.5, delay: 0.2 },
  { req: 0.1, interval: 1.6, delay: 0.2 },
  { req: 0.0, interval: 1.7, delay: 0.2 }
];

const ITEM_RARITY_ORDER = Object.keys(ITEM_RARITIES);
const CURRENT_NOTES_VERSION = 'v26';
const NOTES_DISMISS_STORAGE_KEY = 'forge_master_dismissed_notes_v';
const FORGE_GODROLL_THRESHOLD = 0.95;
const FORGE_BASE_DROP_MAX_PCT = 0.15;
// Forge Slots 1, 2, 7, 8 (indices 0, 1, 6, 7) are Base HP only; Slots 3, 4, 5, 6 (indices 2, 3, 4, 5) are Base DMG only
const FORGE_HP_ONLY_SLOTS = new Set([0, 1, 6, 7]);

// Verified 1vcian/fm Lv.1 Base DMG per Rarity (Base HP = 8 * Base DMG on every level)
// Mount scaling: +0.6%/lvl (1.006^(L-1)); Pet scaling: +1.0%/lvl (1.01^(L-1))
const MOUNT_BASE_DMG_LV1 = {
  "Common": 300,
  "Rare": 10000,
  "Epic": 200000,
  "Legendary": 1000000,
  "Ultimate": 3500000,
  "Mythic": 8000000
};

const PET_BASE_DMG_LV1 = {
  "Common": 100,
  "Rare": 500,
  "Epic": 15000,
  "Legendary": 150000,
  "Ultimate": 750000,
  "Mythic": 1600000
};

const PET_TYPE_MULTIS = {
  "Balanced": { label: "Balanced", short: "BAL", dmg: 1.0, hp: 1.0 },
  "Damage":   { label: "Damage",   short: "DMG", dmg: 1.5, hp: 0.5 },
  "Health":   { label: "Health",   short: "HP",  dmg: 0.5, hp: 1.5 }
};

const PET_CATALOG_BY_RARITY = {
  "Common": [
    { name: "Dog", type: "Damage" },
    { name: "Chicken", type: "Balanced" },
    { name: "Cat", type: "Balanced" },
    { name: "Mouse", type: "Balanced" },
    { name: "Turtle", type: "Health" },
    { name: "Snail", type: "Health" }
  ],
  "Rare": [
    { name: "Spider", type: "Damage" },
    { name: "Scorpion", type: "Damage" },
    { name: "Ostrich", type: "Balanced" },
    { name: "Hedgehog", type: "Health" },
    { name: "Bear", type: "Health" }
  ],
  "Epic": [
    { name: "Tiger", type: "Damage" },
    { name: "Sabertooth", type: "Damage" },
    { name: "Unicorn", type: "Balanced" },
    { name: "Panda", type: "Health" },
    { name: "Griffon", type: "Health" }
  ],
  "Legendary": [
    { name: "Snake", type: "Damage" },
    { name: "Kitsune", type: "Damage" },
    { name: "Cerberus", type: "Health" }
  ],
  "Ultimate": [
    { name: "Electry", type: "Damage" },
    { name: "Enchanted Elk", type: "Balanced" },
    { name: "Treant", type: "Health" }
  ],
  "Mythic": [
    { name: "Spectral Tiger", type: "Damage" },
    { name: "Dragon", type: "Balanced" },
    { name: "Genie", type: "Health" }
  ]
};

const PET_CATALOG_BY_NAME = {};
for (const rName in PET_CATALOG_BY_RARITY) {
  for (const pet of PET_CATALOG_BY_RARITY[rName]) {
    PET_CATALOG_BY_NAME[pet.name.toLowerCase()] = { name: pet.name, type: pet.type, rarity: rName };
  }
}

function resolvePetSelection(petVal, rarity = "Common") {
  const raw = String(petVal || "").trim();
  const low = raw.toLowerCase();
  if (PET_CATALOG_BY_NAME[low]) {
    return { petName: PET_CATALOG_BY_NAME[low].name, petType: PET_CATALOG_BY_NAME[low].type };
  }
  if (low === "balanced" || low === "damage" || low === "health") {
    const typeKey = low.charAt(0).toUpperCase() + low.slice(1);
    return { petName: null, petType: typeKey };
  }
  const list = PET_CATALOG_BY_RARITY[rarity] || PET_CATALOG_BY_RARITY.Common;
  const first = list[0];
  return first ? { petName: first.name, petType: first.type } : { petName: null, petType: "Balanced" };
}

function populatePetSelectForRarity(selectEl, rarity, preferredVal = null) {
  if (!selectEl) return;
  const rName = PET_CATALOG_BY_RARITY[rarity] ? rarity : "Common";
  const list = PET_CATALOG_BY_RARITY[rName];

  const prevVal = preferredVal !== null ? preferredVal : selectEl.value;
  const prevInfo = resolvePetSelection(prevVal, rName);

  selectEl.innerHTML = list.map(pet => {
    const shortTag = PET_TYPE_MULTIS[pet.type] ? PET_TYPE_MULTIS[pet.type].short : pet.type;
    return `<option value="${pet.name}">${pet.name} (${shortTag})</option>`;
  }).join("");

  // 1. Exact pet name match within this rarity
  if (prevInfo.petName && list.some(p => p.name === prevInfo.petName)) {
    selectEl.value = prevInfo.petName;
    return;
  }
  // 2. Preserve archetype (Damage / Balanced / Health) if available in the newly chosen rarity
  const sameType = list.find(p => p.type === prevInfo.petType);
  if (sameType) {
    selectEl.value = sameType.name;
    return;
  }
  // 3. Fallback to first pet of this rarity
  if (list.length > 0) {
    selectEl.value = list[0].name;
  }
}

// Exact Ascension multipliers: Asc 0 = 1x, Asc 1 = 50x, Asc 2 = 2,500x, Asc 3 = 125,000x
const ASCENSION_STAT_MULTIS = [1, 50, 2500, 125000];

const DEFAULT_STATE = {
  format_version: 3,
  fairy_type: "Lora",
  fairy_lvl: 20.0,
  target_build: "Ranged Flex (Mira/Lora)",
  forge_audit_enabled: false,
  mount_asc_lvl: 0,
  pet_asc_lvl: 0,
  clan_tech: { mountHp: 0, mountDmg: 0, petHp: 0, petDmg: 0 },
  locked_slots: [false, false, false, false, false, false, false, false],
  items: [
    "", "", "", "", "", "",
    "", "", "", "", "", ""
  ],
  mount_storage: [],
  pet_storage: []
};

// Global Application State
let appState = JSON.parse(JSON.stringify(DEFAULT_STATE));
let activeStorageCombo = null;
let activeRiskStorageCombo = null;
let activeAuditStorageTipCombo = null;

// --- Helper Functions ---

function parseMetricValue(valStr) {
  if (!valStr) return 0.0;
  const s = String(valStr).trim().toLowerCase().replace(',', '.');
  if (!s || s === '0') return 0.0;
  try {
    if (s.endsWith('q')) {
      return parseFloat(s.slice(0, -1)) * 1e15;
    } else if (s.endsWith('t')) {
      return parseFloat(s.slice(0, -1)) * 1e12;
    } else if (s.endsWith('b')) {
      return parseFloat(s.slice(0, -1)) * 1e9;
    } else if (s.endsWith('m')) {
      return parseFloat(s.slice(0, -1)) * 1e6;
    } else if (s.endsWith('k')) {
      return parseFloat(s.slice(0, -1)) * 1e3;
    } else {
      return parseFloat(s) || 0.0;
    }
  } catch (e) {
    return 0.0;
  }
}

function formatMetricValue(val) {
  if (!val || val === 0) return "";
  if (typeof val === 'string') val = parseMetricValue(val);
  if (val <= 0) return "";
  if (val >= 1e15) {
    return `${parseFloat((val / 1e15).toFixed(2))}q`;
  } else if (val >= 1e12) {
    return `${parseFloat((val / 1e12).toFixed(2))}t`;
  } else if (val >= 1e9) {
    return `${parseFloat((val / 1e9).toFixed(2))}b`;
  } else if (val >= 1e6) {
    return `${parseFloat((val / 1e6).toFixed(3))}m`;
  } else if (val >= 1e3) {
    return `${parseFloat((val / 1e3).toFixed(3))}k`;
  } else {
    return Number.isInteger(val) ? String(val) : String(parseFloat(val.toFixed(2)));
  }
}

function formatCombatNumber(val, decimals = 1) {
  if (!isFinite(val)) return "0";
  const abs = Math.abs(val);
  if (abs >= 1e15) return `${(val / 1e15).toFixed(2)}Q`;
  if (abs >= 1e12) return `${(val / 1e12).toFixed(2)}T`;
  if (abs >= 1e9) return `${(val / 1e9).toFixed(2)}B`;
  return val.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
}

function getActiveHybridTechBonuses() {
  let personalMountHp = 0, personalMountDmg = 0, personalPetHp = 0, personalPetDmg = 0;
  if (typeof ensurePlayerTechState === "function" && typeof computeTechModifiers === "function") {
    const mods = computeTechModifiers(ensurePlayerTechState());
    personalMountHp = mods.MountHealth || 0;
    personalMountDmg = mods.MountDamage || 0;
    personalPetHp = mods.PetBonusHealth || 0;
    personalPetDmg = mods.PetBonusDamage || 0;
  }
  const ct = (appState && appState.clan_tech && typeof appState.clan_tech === "object") ? appState.clan_tech : {};
  const clamp20 = (v) => Math.max(0, Math.min(parseInt(v, 10) || 0, 20));
  return {
    personalMountHp,
    personalMountDmg,
    personalPetHp,
    personalPetDmg,
    clanMountHp: clamp20(ct.mountHp) * 5,
    clanMountDmg: clamp20(ct.mountDmg) * 5,
    clanPetHp: clamp20(ct.petHp) * 5,
    clanPetDmg: clamp20(ct.petDmg) * 5
  };
}

/**
 * Exact Mount/Pet Base HP & DMG calculation from Rarity + Level (1..100) + Pet Type + Personal Tech + Clan Tech + Ascension.
 * Personal & Clan Tech compound multiplicatively: (1 + Personal%) * (1 + Clan%).
 */
function computeHybridAutoBaseStats(isMount, rarity, level, petType = "Balanced") {
  const rName = rarity && PET_RARITIES[rarity] ? rarity : "Common";
  const lvl = Math.max(1, Math.min(100, parseInt(level, 10) || 1));
  const tech = getActiveHybridTechBonuses();

  if (isMount) {
    const baseDmg1 = MOUNT_BASE_DMG_LV1[rName] || 0;
    const rawDmg = Math.round(baseDmg1 * Math.pow(1.006, lvl - 1));
    const rawHp = rawDmg * 8;
    const persDmgPct = tech.personalMountDmg;
    const persHpPct = tech.personalMountHp;
    const clanDmgPct = tech.clanMountDmg;
    const clanHpPct = tech.clanMountHp;
    const techDmgMult = (1.0 + persDmgPct / 100.0) * (1.0 + clanDmgPct / 100.0);
    const techHpMult = (1.0 + persHpPct / 100.0) * (1.0 + clanHpPct / 100.0);
    const ascLvl = Math.max(0, Math.min(3, parseInt(appState && appState.mount_asc_lvl, 10) || 0));
    const ascMult = ASCENSION_STAT_MULTIS[ascLvl] || 1;
    return {
      baseDmg: rawDmg * techDmgMult * ascMult,
      baseHp: rawHp * techHpMult * ascMult,
      rawDmg, rawHp, techDmgMult, techHpMult, ascLvl, ascMult,
      persDmgPct, persHpPct, clanDmgPct, clanHpPct,
      typeMulti: { label: "Mount", short: "", dmg: 1.0, hp: 1.0 }
    };
  }

  const baseDmg1 = PET_BASE_DMG_LV1[rName] || 0;
  const rawDmg = Math.round(baseDmg1 * Math.pow(1.01, lvl - 1));
  const rawHp = rawDmg * 8;
  const tm = PET_TYPE_MULTIS[petType] || PET_TYPE_MULTIS.Balanced;
  const persDmgPct = tech.personalPetDmg;
  const persHpPct = tech.personalPetHp;
  const clanDmgPct = tech.clanPetDmg;
  const clanHpPct = tech.clanPetHp;
  const techDmgMult = (1.0 + persDmgPct / 100.0) * (1.0 + clanDmgPct / 100.0);
  const techHpMult = (1.0 + persHpPct / 100.0) * (1.0 + clanHpPct / 100.0);
  const ascLvl = Math.max(0, Math.min(3, parseInt(appState && appState.pet_asc_lvl, 10) || 0));
  const ascMult = ASCENSION_STAT_MULTIS[ascLvl] || 1;
  return {
    baseDmg: rawDmg * tm.dmg * techDmgMult * ascMult,
    baseHp: rawHp * tm.hp * techHpMult * ascMult,
    rawDmg, rawHp, techDmgMult, techHpMult, ascLvl, ascMult,
    persDmgPct, persHpPct, clanDmgPct, clanHpPct,
    typeMulti: tm
  };
}

/**
 * Extracts Rarity, Level (Lv1..Lv100), Pet Name & Type (Balanced/Damage/Health), and substats from a Mount/Pet string.
 */
function parseHybridMeta(rawStr) {
  const { rarity, cleanStr } = parseItemRarity(rawStr || "", false);
  let level = null;
  let petName = null;
  let petType = null;
  let hasLegacyBase = false;
  const substatParts = [];
  const otherParts = [];

  if (cleanStr) {
    const parts = cleanStr.split(",").map(p => p.trim()).filter(Boolean);
    for (const p of parts) {
      const low = p.toLowerCase();
      const lvMatch = low.match(/^lv\.?\s*([0-9]+)$/);
      if (lvMatch) {
        level = Math.max(1, Math.min(100, parseInt(lvMatch[1], 10) || 1));
        continue;
      }
      if (PET_CATALOG_BY_NAME[low]) {
        petName = PET_CATALOG_BY_NAME[low].name;
        petType = PET_CATALOG_BY_NAME[low].type;
        continue;
      }
      if (low === "balanced" || low === "damage" || low === "health") {
        petType = low.charAt(0).toUpperCase() + low.slice(1);
        continue;
      }
      const m = low.match(/^([0-9.]+)([a-z]+)$/);
      if (m && ['h', 'kh', 'mh', 'bh', 'th', 'd', 'kd', 'bd', 'td'].includes(m[2])) {
        hasLegacyBase = true;
        otherParts.push(p);
      } else {
        substatParts.push(p);
        otherParts.push(p);
      }
    }
  }

  return {
    rarity: rarity || null,
    level,
    petName,
    petType: petType || "Balanced",
    hasExplicitType: petType !== null,
    hasLegacyBase,
    substatParts,
    cleanStr
  };
}

function parseItemRarity(itemStr, isWeapon = false) {
  if (!itemStr) return { rarity: null, weapon: null, cleanStr: "" };
  let parts = itemStr.split(",").map(p => p.trim());
  let rarity = null;
  let weapon = null;

  for (let step = 0; step < 2 && parts.length > 0; step++) {
    const token = parts[0];
    const tokenLower = token.toLowerCase();
    if (isWeapon && ['M', 'R'].includes(token.toUpperCase()) && !weapon) {
      weapon = token.toUpperCase();
      parts = parts.slice(1);
    } else if (ALL_RARITIES_MAP[tokenLower] && !rarity) {
      rarity = ALL_RARITIES_MAP[tokenLower].name;
      parts = parts.slice(1);
    }
  }

  return { rarity, weapon, cleanStr: parts.join(", ") };
}

function formatItemSummary(rawStr, isMount = null) {
  if (!rawStr) return "(Empty)";
  const meta = parseHybridMeta(rawStr);
  const rarityPrefix = meta.rarity ? `[${meta.rarity.toUpperCase()}] ` : "";
  if (meta.level !== null) {
    const inferredMount = isMount !== null ? isMount : !meta.hasExplicitType;
    const auto = computeHybridAutoBaseStats(inferredMount, meta.rarity || "Common", meta.level, meta.petType);
    const petTag = !inferredMount ? ` ${meta.petName || PET_TYPE_MULTIS[meta.petType].short}` : "";
    const parts = [`Lv.${meta.level}${petTag}`, `${formatMetricValue(auto.baseHp)}h`, `${formatMetricValue(auto.baseDmg)}d`, ...meta.substatParts];
    return `${rarityPrefix}${parts.join(", ")}`;
  }
  const formattedStats = formatDisplayItemString(meta.cleanStr);
  return `${rarityPrefix}${formattedStats}`;
}

function formatDisplayToken(part) {
  const p = String(part || "").trim();
  if (!p) return "";
  const m = p.toLowerCase().match(/^([0-9.]+)([a-z]+)$/);
  if (m) {
    const val = parseFloat(m[1]);
    const tag = m[2];
    if (['h', 'kh', 'mh', 'bh', 'th'].includes(tag)) {
      const mult = tag === 'th' ? 1e12 : (tag === 'bh' ? 1e9 : (tag === 'mh' ? 1e6 : (tag === 'kh' ? 1e3 : 1.0)));
      return `${formatMetricValue(val * mult)}h`;
    } else if (['d', 'kd', 'bd', 'td'].includes(tag)) {
      const mult = tag === 'td' ? 1e12 : (tag === 'bd' ? 1e9 : (tag === 'kd' ? 1e3 : 1.0));
      return `${formatMetricValue(val * mult)}d`;
    }
  }
  return p;
}

function formatDisplayItemString(cleanStr) {
  if (!cleanStr) return "";
  return cleanStr.split(",").map(formatDisplayToken).filter(Boolean).join(", ");
}

function migrateLegacyItemString(itemStr) {
  if (!itemStr) return "";
  const parts = itemStr.split(",").map(p => p.trim());
  const newParts = [];
  for (const p of parts) {
    const m = p.toLowerCase().match(/^([0-9.]+)([a-z]+)$/);
    if (m) {
      let val = parseFloat(m[1]);
      const tag = m[2];
      if (['h', 'd'].includes(tag) && val <= 6000.0) {
        val = val * 1000.0;
        const valStr = Number.isInteger(val) ? String(val) : String(val);
        newParts.push(`${valStr}${tag}`);
      } else {
        newParts.push(p);
      }
    } else {
      newParts.push(p);
    }
  }
  return newParts.join(", ");
}

function getAttackTiming(asPercent) {
  for (let i = 0; i < BPS.length; i++) {
    if (asPercent >= BPS[i].req) {
      const nextBp = i > 0 ? BPS[i - 1].req : 400.1;
      return { interval: BPS[i].interval, delay: BPS[i].delay, nextBp };
    }
  }
  return { interval: 1.7, delay: 0.2, nextBp: 0.1 };
}

// --- Engine Math Calculations ---

function computeCoreStats(targetBuild) {
  let totalDmg = 0.0;
  let totalHp = 0.0;
  const stats = {};
  for (const k in STAT_NAMES) stats[k] = 0.0;
  const logs = [];
  let weaponType = 'R';

  for (let i = 0; i < 12; i++) {
    const rawText = targetBuild[i];
    const isWeapon = (i === 5);
    const isHybrid = (i >= 8);
    const isMount = (i === 8);
    if (!rawText) continue;

    try {
      const { rarity, weapon, cleanStr } = parseItemRarity(rawText, isWeapon);
      if (isWeapon) {
        if (weapon) {
          weaponType = weapon;
        } else {
          throw new Error("Requires 'M' or 'R' weapon flag!");
        }
      }

      let hybridLevel = null;
      let hybridPetType = "Balanced";
      let manualHp = 0.0;
      let manualDmg = 0.0;

      const parts = cleanStr.split(",").map(p => p.trim());
      for (let p of parts) {
        p = p.toLowerCase();
        if (p === '0' || !p) continue;

        if (isHybrid) {
          const lvMatch = p.match(/^lv\.?\s*([0-9]+)$/);
          if (lvMatch) {
            hybridLevel = Math.max(1, Math.min(100, parseInt(lvMatch[1], 10) || 1));
            continue;
          }
          if (PET_CATALOG_BY_NAME[p]) {
            hybridPetType = PET_CATALOG_BY_NAME[p].type;
            continue;
          }
          if (p === 'balanced' || p === 'damage' || p === 'health') {
            hybridPetType = p.charAt(0).toUpperCase() + p.slice(1);
            continue;
          }
        }

        const m = p.match(/^([0-9.]+)([a-z]+)$/);
        if (!m) throw new Error(`Invalid format: '${p}'`);

        let val = parseFloat(m[1]);
        const tag = m[2];

        if (tag === 'h') {
          manualHp += val;
        } else if (tag === 'kh') {
          manualHp += val * 1e3;
        } else if (tag === 'mh') {
          manualHp += val * 1e6;
        } else if (tag === 'bh') {
          manualHp += val * 1e9;
        } else if (tag === 'th') {
          manualHp += val * 1e12;
        } else if (tag === 'd') {
          manualDmg += val;
        } else if (tag === 'kd') {
          manualDmg += val * 1e3;
        } else if (tag === 'bd') {
          manualDmg += val * 1e9;
        } else if (tag === 'td') {
          manualDmg += val * 1e12;
        } else if (STAT_NAMES[tag] !== undefined) {
          if (ITEM_CAPS[tag] && val > ITEM_CAPS[tag]) {
            val = ITEM_CAPS[tag];
          }
          stats[tag] += val;
        } else {
          throw new Error(`Invalid param: '${tag}'`);
        }
      }

      if (isHybrid && hybridLevel !== null) {
        const auto = computeHybridAutoBaseStats(isMount, rarity || "Common", hybridLevel, hybridPetType);
        totalHp += auto.baseHp;
        totalDmg += auto.baseDmg;
      } else {
        totalHp += manualHp;
        totalDmg += manualDmg;
      }
    } catch (e) {
      logs.push(`S${i + 1} INVALID INPUT: ${e.message}`);
    }
  }

  return { totalDmg, totalHp, stats, weaponType, logs };
}

function computeMultipliers(stats, weaponType, fairyLvl, fairyType = (appState ? appState.fairy_type : 'Lora')) {
  let realMd = stats.md / 100.0;
  let realRd = stats.rd / 100.0;

  if (weaponType === 'R') {
    realMd = 0.0;
  } else if (weaponType === 'M') {
    realRd = 0.0;
  }

  // Tira: Gain +5.5% (+0.5% per level, up to +15.0% at lvl 20) Damage for every 10% Health equipped.
  let tiraPerBlock = 0.0;
  let hpBlocks = 0;
  let tiraDmgBoost = 0.0;
  if (fairyType === 'Tira' && fairyLvl > 0) {
    const effLvl = Math.min(Math.max(fairyLvl, 1), 20);
    tiraPerBlock = 5.5 + (effLvl - 1) * 0.5;
    hpBlocks = Math.floor(stats.hp / 10.0);
    tiraDmgBoost = hpBlocks * tiraPerBlock;
  }

  const realDmg = (stats.dmg + tiraDmgBoost) / 100.0;
  const realDc = Math.min(stats.dc / 100.0, 1.00);

  // Crit calculations: Crit Chance is rolled directly on gear up to 100%
  const realCc = Math.min(stats.cc / 100.0, 1.00);
  const realCd = 1.20 + (stats.cd / 100.0);

  const timing = getAttackTiming(stats.as);
  const timePerHit = (timing.interval + realDc * timing.delay) / (1.0 + realDc);

  const ampMult = (1.0 + realDmg) * (1.0 + realMd + realRd);
  const critMult = 1.0 + (realCc * (realCd - 1.0));

  let baseDpsMult = (ampMult * critMult) / timePerHit;

  // Lora: Every 5th attack deals +30% (+10% per level, up to +220% at lvl 20) more Damage
  let loraBoost = 0.0;
  let loraMult = 1.0;
  if (fairyType === 'Lora' && fairyLvl > 0) {
    const effLvl = Math.min(Math.max(fairyLvl, 1), 20);
    loraBoost = 30.0 + (effLvl - 1) * 10.0; // 30% at lvl 1, 220% at lvl 20
    loraMult = 1.0 + (loraBoost / 500.0); // average over 5 attacks: (4*1 + 1*(1 + boost/100)) / 5
  }

  // Mira: Reduce incoming Damage from Critical Hits by 4.5% (+0.5% per level, up to 14.0% at lvl 20) for every -4% SCD. Capped at 70%.
  let miraReductionPerBlock = 0.0;
  let scdBlocks = 0;
  let critReduction = 0.0;
  if (fairyType === 'Mira' && fairyLvl > 0) {
    const effLvl = Math.min(Math.max(fairyLvl, 1), 20);
    miraReductionPerBlock = 4.5 + (effLvl - 1) * 0.5; // 4.5% at lvl 1, 14.0% at lvl 20
    scdBlocks = Math.floor(stats.scd / 4.0);
    critReduction = Math.min(scdBlocks * miraReductionPerBlock, 70.0);
  }

  const dpsMult = baseDpsMult * loraMult;

  return {
    dpsMult,
    baseDpsMult,
    realCc,
    realCd,
    interval: timing.interval,
    delay: timing.delay,
    nextBp: timing.nextBp,
    timePerHit,
    fairyType,
    fairyLvl,
    loraBoost,
    loraMult,
    miraReductionPerBlock,
    scdBlocks,
    critReduction,
    tiraPerBlock,
    hpBlocks,
    tiraDmgBoost
  };
}

function calculateBuildScore(realDps, realHp, realHps, critReduction = 0.0) {
  const sustainRatio = Math.min(realHps / (realDps + 1.0), 1.5);
  const ehpFactor = Math.min(realHp / 8000000.0, 2.0);
  const critMitigation = 1.0 + (critReduction / 100.0) * 0.15;
  const compositeWeight = (1.0 + (0.10 * sustainRatio) + (0.05 * ehpFactor)) * critMitigation;
  return realDps * compositeWeight;
}

function calculateEffectiveQuality(itemStr, isWeapon, oldStats, newStats, fairyLvl, weaponType = 'R', fairyType = (appState ? appState.fairy_type : 'Lora')) {
  const { cleanStr } = parseItemRarity(itemStr, isWeapon);
  const parts = cleanStr.split(",").map(p => p.trim());

  const pctScores = [];
  for (let p of parts) {
    p = p.toLowerCase();
    if (p === '0' || !p) continue;
    const m = p.match(/^([0-9.]+)([a-z]+)$/);
    if (m) {
      const val = parseFloat(m[1]);
      const tag = m[2];
      if (MAX_ROLLS[tag] !== undefined) {
        let effVal = val;

        // 1. Melee DMG is 100% useless on Ranged weapons
        if (tag === 'md') {
          if (weaponType !== 'M') {
            effVal = 0.0;
          } else {
            effVal = Math.max(0.0, newStats.md - oldStats.md);
          }
        }
        // 2. Ranged DMG is 100% useless on Melee weapons
        else if (tag === 'rd') {
          if (weaponType !== 'R') {
            effVal = 0.0;
          } else {
            effVal = Math.max(0.0, newStats.rd - oldStats.rd);
          }
        }
        // 3. Crit Chance: capped at 100%
        else if (tag === 'cc') {
          effVal = Math.min(newStats.cc, 100.0) - Math.min(oldStats.cc, 100.0);
        }
        // 4. Skill Cooldown: valuable for Mira up to 20% SCD (5 blocks of 4% = 70% cap)
        else if (tag === 'scd') {
          if (fairyType === 'Mira' && fairyLvl > 0) {
            const oldScdBlocks = Math.min(Math.floor(oldStats.scd / 4.0), 5);
            const newScdBlocks = Math.min(Math.floor(newStats.scd / 4.0), 5);
            effVal = (newScdBlocks - oldScdBlocks) * 4.0;
          } else {
            effVal = Math.min(newStats.scd, 21.0) - Math.min(oldStats.scd, 21.0);
          }
        }
        // 5. Skill Damage: no longer converts to CC
        else if (tag === 'sd') {
          effVal = 0.0;
        }
        // 6. Double Chance: capped at 100%
        else if (tag === 'dc') {
          effVal = Math.min(newStats.dc, 100.0) - Math.min(oldStats.dc, 100.0);
        }
        // 7. Attack Speed: only useful if it hits a lower attack interval breakpoint
        else if (tag === 'as') {
          const oldInt = getAttackTiming(oldStats.as).interval;
          const newInt = getAttackTiming(newStats.as).interval;
          if (newInt >= oldInt) {
            effVal = 0.0;
          }
        }

        effVal = Math.max(effVal, 0.0);
        effVal = Math.min(effVal, val);
        const score = Math.min(effVal / MAX_ROLLS[tag], 1.0);
        pctScores.push(score);
      }
    }
  }
  if (pctScores.length === 0) return 0.0;
  return (pctScores.reduce((a, b) => a + b, 0) / pctScores.length) * 100.0;
}

function combinations(arr, k) {
  const result = [];
  function backtrack(start, path) {
    if (path.length === k) {
      result.push([...path]);
      return;
    }
    for (let i = start; i < arr.length; i++) {
      path.push(arr[i]);
      backtrack(i + 1, path);
      path.pop();
    }
  }
  backtrack(0, []);
  return result;
}

// --- High-Speed Numeric Engine & Pareto Dominance Pruning ---

const FAST_STAT_KEYS = ['md', 'as', 'ls', 'dc', 'cc', 'cd', 'sd', 'bc', 'hr', 'dmg', 'rd', 'scd', 'hp'];
const ACTIVE_COMBAT_KEYS_MELEE = ['md', 'as', 'ls', 'dc', 'cc', 'cd', 'bc', 'hr', 'dmg', 'scd', 'hp'];
const ACTIVE_COMBAT_KEYS_RANGED = ['rd', 'as', 'ls', 'dc', 'cc', 'cd', 'bc', 'hr', 'dmg', 'scd', 'hp'];

function parseItemNumericFast(rawStr, isWeapon = false, hybridKind = null) {
  const obj = {
    raw: rawStr || "",
    weapon: null,
    baseHp: 0.0,
    baseDmg: 0.0,
    md: 0.0, as: 0.0, ls: 0.0, dc: 0.0, cc: 0.0, cd: 0.0,
    sd: 0.0, bc: 0.0, hr: 0.0, dmg: 0.0, rd: 0.0, scd: 0.0, hp: 0.0,
    rolls: []
  };
  if (!rawStr) return obj;

  const { rarity, weapon, cleanStr } = parseItemRarity(rawStr, isWeapon);
  obj.weapon = weapon;
  if (!cleanStr) return obj;

  let hybridLevel = null;
  let hybridPetType = "Balanced";
  const parts = cleanStr.split(",");
  for (let i = 0; i < parts.length; i++) {
    const p = parts[i].trim().toLowerCase();
    if (!p || p === '0') continue;

    if (hybridKind) {
      const lvMatch = p.match(/^lv\.?\s*([0-9]+)$/);
      if (lvMatch) {
        hybridLevel = Math.max(1, Math.min(100, parseInt(lvMatch[1], 10) || 1));
        continue;
      }
      if (PET_CATALOG_BY_NAME[p]) {
        hybridPetType = PET_CATALOG_BY_NAME[p].type;
        continue;
      }
      if (p === 'balanced' || p === 'damage' || p === 'health') {
        hybridPetType = p.charAt(0).toUpperCase() + p.slice(1);
        continue;
      }
    }

    const m = p.match(/^([0-9.]+)([a-z]+)$/);
    if (!m) continue;
    let val = parseFloat(m[1]);
    const tag = m[2];
    if (tag === 'h') obj.baseHp += val;
    else if (tag === 'kh') obj.baseHp += val * 1e3;
    else if (tag === 'mh') obj.baseHp += val * 1e6;
    else if (tag === 'bh') obj.baseHp += val * 1e9;
    else if (tag === 'th') obj.baseHp += val * 1e12;
    else if (tag === 'd') obj.baseDmg += val;
    else if (tag === 'kd') obj.baseDmg += val * 1e3;
    else if (tag === 'bd') obj.baseDmg += val * 1e9;
    else if (tag === 'td') obj.baseDmg += val * 1e12;
    else if (STAT_NAMES[tag] !== undefined) {
      if (ITEM_CAPS[tag] && val > ITEM_CAPS[tag]) val = ITEM_CAPS[tag];
      obj[tag] += val;
      if (MAX_ROLLS[tag] !== undefined) {
        obj.rolls.push({ tag, val, sat: Math.min(val / MAX_ROLLS[tag], 1.0) });
      }
    }
  }

  if (hybridKind && hybridLevel !== null) {
    const auto = computeHybridAutoBaseStats(hybridKind === 'mount', rarity || "Common", hybridLevel, hybridPetType);
    obj.baseHp = auto.baseHp;
    obj.baseDmg = auto.baseDmg;
  }
  return obj;
}

function sumForgeBaseNumeric(itemsArr) {
  const base = {
    weaponType: 'R',
    baseHp: 0.0,
    baseDmg: 0.0,
    md: 0.0, as: 0.0, ls: 0.0, dc: 0.0, cc: 0.0, cd: 0.0,
    sd: 0.0, bc: 0.0, hr: 0.0, dmg: 0.0, rd: 0.0, scd: 0.0, hp: 0.0
  };
  for (let i = 0; i < 8; i++) {
    const raw = itemsArr[i];
    if (!raw) continue;
    const p = parseItemNumericFast(raw, i === 5);
    if (i === 5 && p.weapon) base.weaponType = p.weapon;
    base.baseHp += p.baseHp;
    base.baseDmg += p.baseDmg;
    base.md += p.md; base.as += p.as; base.ls += p.ls; base.dc += p.dc;
    base.cc += p.cc; base.cd += p.cd; base.sd += p.sd; base.bc += p.bc;
    base.hr += p.hr; base.dmg += p.dmg; base.rd += p.rd; base.scd += p.scd; base.hp += p.hp;
  }
  return base;
}

function makeFairyFastParams(fairyLvl, fairyType = (appState ? appState.fairy_type : 'Lora')) {
  const active = fairyLvl > 0;
  const effLvl = active ? Math.min(Math.max(fairyLvl, 1), 20) : 0;
  const isLora = active && fairyType === 'Lora';
  const isMira = active && fairyType === 'Mira';
  const isTira = active && fairyType === 'Tira';
  return {
    isLora,
    loraMult: isLora ? 1.0 + ((30.0 + (effLvl - 1) * 10.0) / 500.0) : 1.0,
    isMira,
    miraPerBlock: isMira ? (4.5 + (effLvl - 1) * 0.5) : 0.0,
    isTira,
    tiraPerBlock: isTira ? (5.5 + (effLvl - 1) * 0.5) : 0.0
  };
}

function evalCombatMetricsFast(totalDmg, totalHp, md, rd, dmg, dc, cc, cd, asVal, ls, hr, scd, hp, isMelee, isRanged, fp) {
  const realMd = isRanged ? 0.0 : (md / 100.0);
  const realRd = isMelee ? 0.0 : (rd / 100.0);
  const tiraDmgBoost = fp.isTira ? (Math.floor(hp / 10.0) * fp.tiraPerBlock) : 0.0;
  const realDmg = (dmg + tiraDmgBoost) / 100.0;
  const realDc = dc >= 100.0 ? 1.0 : (dc / 100.0);
  const realCc = cc >= 100.0 ? 1.0 : (cc / 100.0);
  const realCd = 1.20 + (cd / 100.0);

  let interval = 1.7;
  let delay = 0.2;
  for (let b = 0; b < BPS.length; b++) {
    if (asVal >= BPS[b].req) {
      interval = BPS[b].interval;
      delay = BPS[b].delay;
      break;
    }
  }
  const timePerHit = (interval + realDc * delay) / (1.0 + realDc);
  const ampMult = (1.0 + realDmg) * (1.0 + realMd + realRd);
  const critMult = 1.0 + (realCc * (realCd - 1.0));
  const dpsMult = ((ampMult * critMult) / timePerHit) * fp.loraMult;

  let critReduction = 0.0;
  if (fp.isMira) {
    critReduction = Math.floor(scd / 4.0) * fp.miraPerBlock;
    if (critReduction > 70.0) critReduction = 70.0;
  }

  const dps = totalDmg * dpsMult;
  const realHp = totalHp * (1.0 + (hp / 100.0));
  const hps = (dps * (ls / 100.0)) + (realHp * (hr / 100.0));
  const sustainRatio = Math.min(hps / (dps + 1.0), 1.5);
  const ehpFactor = Math.min(realHp / 8000000.0, 2.0);
  const critMitigation = 1.0 + (critReduction / 100.0) * 0.15;
  const score = dps * (1.0 + (0.10 * sustainRatio) + (0.05 * ehpFactor)) * critMitigation;

  return { dps, mult: dpsMult, hp: realHp, hps, ls, score };
}

/**
 * Lossless duplicate cap + exact Pareto dominance pruning + hard-capped stratified fallback.
 * Guarantees worst-case <5ms combat optimization even with 100+ storage pets.
 */
function pruneCombatPoolFast(rawItems, slotCount, weaponType, maxTotal, alwaysKeepRawList = [], hybridKind = null) {
  const validRaw = rawItems.filter(Boolean);
  if (validRaw.length === 0) return [];

  const kind = hybridKind || (slotCount === 1 ? 'mount' : 'pet');
  const parsed = validRaw.map(r => parseItemNumericFast(r, false, kind));
  const activeKeys = weaponType === 'M' ? ACTIVE_COMBAT_KEYS_MELEE : ACTIVE_COMBAT_KEYS_RANGED;
  const alwaysKeepSet = new Set(alwaysKeepRawList.filter(Boolean));

  // 1. Exact duplicate cap: keep at most `slotCount` identical numeric signatures (prioritize equipped strings)
  const sortedForDedup = parsed.slice().sort((a, b) => (alwaysKeepSet.has(b.raw) ? 1 : 0) - (alwaysKeepSet.has(a.raw) ? 1 : 0));
  const sigCounts = new Map();
  const deduped = [];
  for (let i = 0; i < sortedForDedup.length; i++) {
    const it = sortedForDedup[i];
    let sig = `${it.baseHp}|${it.baseDmg}`;
    for (let k = 0; k < activeKeys.length; k++) {
      const v = it[activeKeys[k]];
      if (v > 0) sig += `|${activeKeys[k]}:${v}`;
    }
    const cnt = sigCounts.get(sig) || 0;
    if (cnt < slotCount) {
      sigCounts.set(sig, cnt + 1);
      deduped.push(it);
    }
  }

  // 2. Exact Pareto dominance pruning: drop item B if >= slotCount items strictly dominate B on ALL active dims
  let survivors = deduped;
  if (deduped.length > slotCount) {
    const kept = [];
    for (let i = 0; i < deduped.length; i++) {
      const b = deduped[i];
      if (alwaysKeepSet.has(b.raw)) {
        kept.push(b);
        continue;
      }
      let dominators = 0;
      for (let j = 0; j < deduped.length; j++) {
        if (i === j) continue;
        const a = deduped[j];
        if (a.baseHp < b.baseHp || a.baseDmg < b.baseDmg) continue;
        let strict = (a.baseHp > b.baseHp || a.baseDmg > b.baseDmg);
        let allGe = true;
        for (let k = 0; k < activeKeys.length; k++) {
          const key = activeKeys[k];
          if (a[key] < b[key]) { allGe = false; break; }
          if (a[key] > b[key]) strict = true;
        }
        if (allGe && strict) {
          dominators++;
          if (dominators >= slotCount) break;
        }
      }
      if (dominators < slotCount) kept.push(b);
    }
    survivors = kept;
  }

  if (survivors.length <= maxTotal) return survivors;

  // 3. Hard-capped stratified fallback (preserves LS safety, top per active stat, top base stats)
  const selected = [];
  const used = new Set();
  function tryAdd(it) {
    if (selected.length >= maxTotal || used.has(it)) return false;
    used.add(it);
    selected.push(it);
    return true;
  }

  for (let i = 0; i < survivors.length; i++) {
    if (alwaysKeepSet.has(survivors[i].raw)) tryAdd(survivors[i]);
  }

  // Prioritize LS (up to slotCount) so LS >= 30% Safe Loadouts are never missed
  const byLs = survivors.filter(it => it.ls > 0).sort((a, b) => b.ls - a.ls || b.baseDmg - a.baseDmg);
  for (let i = 0; i < Math.min(slotCount, byLs.length); i++) tryAdd(byLs[i]);

  // Top 2 per active stat (offensive + utility order)
  const statPriority = weaponType === 'M'
    ? ['as', 'md', 'cd', 'cc', 'dc', 'scd', 'hp', 'dmg', 'hr']
    : ['as', 'cd', 'cc', 'scd', 'rd', 'dc', 'hp', 'dmg', 'hr'];
  for (let s = 0; s < statPriority.length && selected.length < maxTotal; s++) {
    const key = statPriority[s];
    const byKey = survivors.filter(it => it[key] > 0).sort((a, b) => b[key] - a[key] || b.baseDmg - a.baseDmg);
    for (let i = 0; i < Math.min(2, byKey.length); i++) tryAdd(byKey[i]);
  }

  // Top base DMG & base HP
  const byDmg = survivors.slice().sort((a, b) => b.baseDmg - a.baseDmg);
  for (let i = 0; i < Math.min(2, byDmg.length); i++) tryAdd(byDmg[i]);
  const byHp = survivors.slice().sort((a, b) => b.baseHp - a.baseHp);
  for (let i = 0; i < Math.min(2, byHp.length); i++) tryAdd(byHp[i]);

  // Fill remaining budget up to maxTotal by scale-invariant active roll saturation + relative base
  if (selected.length < maxTotal) {
    const activeSet = new Set(activeKeys);
    const maxPoolDmg = Math.max(1.0, ...survivors.map(it => it.baseDmg));
    const maxPoolHp = Math.max(1.0, ...survivors.map(it => it.baseHp));
    const ranked = survivors.map(it => {
      let sc = (it.baseDmg / maxPoolDmg) * 0.25 + (it.baseHp / maxPoolHp) * 0.12;
      for (let r = 0; r < it.rolls.length; r++) {
        if (activeSet.has(it.rolls[r].tag)) sc += it.rolls[r].sat;
      }
      return { it, sc };
    }).sort((a, b) => b.sc - a.sc);
    for (let i = 0; i < ranked.length && selected.length < maxTotal; i++) {
      tryAdd(ranked[i].it);
    }
  }

  return selected;
}

// --- Persistence & Storage ---

function loadState() {
  try {
    const raw = localStorage.getItem('forge_master_build_web');
    if (raw) {
      const data = JSON.parse(raw);
      if (data && typeof data === 'object') {
        const version = data.format_version || 1;
        appState.fairy_type = data.fairy_type || "Lora";
        appState.fairy_lvl = data.fairy_lvl !== undefined ? Math.min(parseFloat(data.fairy_lvl) || 0, 20.0) : 20.0;
        let loadedTarget = data.target_build || "Ranged Flex (Mira/Lora)";
        if (loadedTarget === "Post-Quantum Ranged" || loadedTarget === "Post-Quantum Ranged (Fairy)") loadedTarget = "Ranged Flex (Mira/Lora)";
        if (loadedTarget === "Post-Quantum Melee" || loadedTarget === "Post-Quantum Melee (Fairy)" || loadedTarget === "Melee Flex Hybryda (Max DPS)") loadedTarget = "Melee Flex Hybrid (Max DPS)";
        if (!BENCHMARKS[loadedTarget]) loadedTarget = "Ranged Flex (Mira/Lora)";
        appState.target_build = loadedTarget;
        appState.items = Array.isArray(data.items) ? data.items : [...DEFAULT_STATE.items];
        while (appState.items.length < 12) appState.items.push("");
        appState.mount_storage = Array.isArray(data.mount_storage) ? data.mount_storage : [];
        appState.pet_storage = Array.isArray(data.pet_storage) ? data.pet_storage : [];
        appState.player_tech_tree = (data.player_tech_tree && typeof data.player_tech_tree === 'object') ? data.player_tech_tree : null;
        appState.ascension_calc = (data.ascension_calc && typeof data.ascension_calc === 'object') ? data.ascension_calc : null;
        appState.forge_audit_enabled = !!data.forge_audit_enabled;
        appState.mount_asc_lvl = Math.max(0, Math.min(3, parseInt(data.mount_asc_lvl, 10) || 0));
        appState.pet_asc_lvl = Math.max(0, Math.min(3, parseInt(data.pet_asc_lvl, 10) || 0));
        const ct = (data.clan_tech && typeof data.clan_tech === 'object') ? data.clan_tech : {};
        appState.clan_tech = {
          mountHp: Math.max(0, Math.min(20, parseInt(ct.mountHp, 10) || 0)),
          mountDmg: Math.max(0, Math.min(20, parseInt(ct.mountDmg, 10) || 0)),
          petHp: Math.max(0, Math.min(20, parseInt(ct.petHp, 10) || 0)),
          petDmg: Math.max(0, Math.min(20, parseInt(ct.petDmg, 10) || 0))
        };
        appState.locked_slots = Array.isArray(data.locked_slots)
          ? Array.from({ length: 8 }, (_, idx) => Boolean(data.locked_slots[idx]) && Boolean(appState.items[idx]))
          : [false, false, false, false, false, false, false, false];

        if (version < 2) {
          appState.items = appState.items.map(migrateLegacyItemString);
          appState.mount_storage = appState.mount_storage.map(migrateLegacyItemString);
          appState.pet_storage = appState.pet_storage.map(migrateLegacyItemString);
        }
        appState.format_version = 3;
        return;
      }
    }
  } catch (e) {
    console.error("Failed to load localStorage:", e);
  }
  appState = JSON.parse(JSON.stringify(DEFAULT_STATE));
  saveState();
}

function saveState() {
  appState.format_version = 3;
  localStorage.setItem('forge_master_build_web', JSON.stringify(appState));
}

// --- Global Mount & Pet Ascension Toggle Controls ---

function syncAscensionToggleUI() {
  const mLvl = Math.max(0, Math.min(3, parseInt(appState.mount_asc_lvl, 10) || 0));
  const pLvl = Math.max(0, Math.min(3, parseInt(appState.pet_asc_lvl, 10) || 0));

  for (let lv = 1; lv <= 3; lv++) {
    const mChk = document.getElementById(`chk-mount-asc-${lv}`);
    if (mChk) mChk.checked = (mLvl === lv);
    const pChk = document.getElementById(`chk-pet-asc-${lv}`);
    if (pChk) pChk.checked = (pLvl === lv);
  }

  const mPill = document.getElementById('lbl-mount-asc-mult');
  if (mPill) {
    const mult = ASCENSION_STAT_MULTIS[mLvl] || 1;
    mPill.textContent = `${mult.toLocaleString('en-US')}x`;
    mPill.classList.toggle('is-active', mLvl > 0);
  }
  const pPill = document.getElementById('lbl-pet-asc-mult');
  if (pPill) {
    const mult = ASCENSION_STAT_MULTIS[pLvl] || 1;
    pPill.textContent = `${mult.toLocaleString('en-US')}x`;
    pPill.classList.toggle('is-active', pLvl > 0);
  }
}

function setAscensionToggle(kind, lvl, isChecked) {
  const nextLvl = isChecked ? Math.max(1, Math.min(3, parseInt(lvl, 10) || 0)) : 0;
  if (kind === 'mount') {
    appState.mount_asc_lvl = nextLvl;
  } else {
    appState.pet_asc_lvl = nextLvl;
  }
  syncAscensionToggleUI();
  saveState();
  updateUI();
}

// --- UI Rendering ---

function updateUI() {
  syncAscensionToggleUI();

  const core = computeCoreStats(appState.items);
  const multObj = computeMultipliers(core.stats, core.weaponType, appState.fairy_lvl);

  const realDps = core.totalDmg * multObj.dpsMult;
  const realTotalHp = core.totalHp * (1.0 + (core.stats.hp / 100.0));
  const realHps = (realDps * (core.stats.ls / 100.0)) + (realTotalHp * (core.stats.hr / 100.0));

  const matchObj = calculateSlotSaturationMatch(appState.items, appState.target_build);
  const matchProg = matchObj.matchPct;

  // Desktop Hero stats
  const lblDps = document.getElementById('lbl-dps');
  lblDps.textContent = `REAL DPS: ${formatCombatNumber(realDps, 1)}`;
  lblDps.title = `Exact Real DPS: ${realDps.toLocaleString('en-US', { maximumFractionDigits: 1 })}`;
  const lblHps = document.getElementById('lbl-hps');
  lblHps.textContent = `${formatCombatNumber(realHps, 1)}`;
  lblHps.title = `Exact Real HPS: ${realHps.toLocaleString('en-US', { maximumFractionDigits: 1 })}`;
  document.getElementById('lbl-mult').textContent = `${multObj.dpsMult.toFixed(1)}x`;
  document.getElementById('lbl-match').textContent = `OPTIMAL BUILD MATCH: ${matchProg.toFixed(1)}% (${matchObj.totalSaturated.toFixed(1)}/24 SLOTS)`;

  const breakdownParts = [];
  for (const t in matchObj.breakdown) {
    const b = matchObj.breakdown[t];
    breakdownParts.push(`${t.toUpperCase()}: ${b.satSum.toFixed(1)}/${b.required}`);
  }
  document.getElementById('lbl-match').title = `Saturated target slots: ${breakdownParts.join(" | ")}`;
  const lblBaseSummary = document.getElementById('lbl-base-summary');
  lblBaseSummary.textContent = `BASE DMG: ${formatCombatNumber(core.totalDmg, 1)} | TOTAL HP: ${formatCombatNumber(realTotalHp, 1)} (+${core.stats.hp.toFixed(1)}%)`;
  lblBaseSummary.title = `Base DMG: ${core.totalDmg.toLocaleString('en-US', { maximumFractionDigits: 1 })} | Total HP: ${realTotalHp.toLocaleString('en-US', { maximumFractionDigits: 1 })}`;

  // Mobile Sticky Header stats
  document.getElementById('mob-lbl-dps').textContent = `DPS: ${formatCombatNumber(realDps, 1)}`;
  document.getElementById('mob-lbl-hps').textContent = `HPS: ${formatCombatNumber(realHps, 1)}`;
  document.getElementById('mob-lbl-mult').textContent = `MULT: ${multObj.dpsMult.toFixed(1)}x`;
  document.getElementById('mob-lbl-match').textContent = `MATCH: ${matchProg.toFixed(1)}%`;

  document.getElementById('lbl-time-per-hit').textContent = `TIME PER HIT: ${multObj.timePerHit.toFixed(2)}s`;
  document.getElementById('lbl-crit-dmg').textContent = `CRIT DMG: ${core.stats.cd.toFixed(1)}% -> ${multObj.realCd.toFixed(2)}x`;

  const fairyEffectLbl = document.getElementById('lbl-fairy-effect');
  if (fairyEffectLbl) {
    if (appState.fairy_type === 'Lora' && appState.fairy_lvl > 0) {
      fairyEffectLbl.textContent = `✨ LORA (Lvl ${appState.fairy_lvl}): +${multObj.loraBoost.toFixed(0)}% on 5th hit (${multObj.loraMult.toFixed(2)}x DPS)`;
    } else if (appState.fairy_type === 'Mira' && appState.fairy_lvl > 0) {
      fairyEffectLbl.textContent = `🛡️ MIRA (Lvl ${appState.fairy_lvl}): -${multObj.critReduction.toFixed(1)}% Crit Dmg Taken (${multObj.scdBlocks} blk / max 70%)`;
    } else if (appState.fairy_type === 'Tira' && appState.fairy_lvl > 0) {
      fairyEffectLbl.textContent = `🌿 TIRA (Lvl ${appState.fairy_lvl}): +${multObj.tiraDmgBoost.toFixed(1)}% DMG (${multObj.hpBlocks}x ${multObj.tiraPerBlock.toFixed(1)}% from HP)`;
    } else {
      fairyEffectLbl.textContent = `FAIRY: None (Inactive)`;
    }
  }

  const fairyLabel = document.getElementById('lbl-fairy-lvl');
  if (fairyLabel) {
    if (appState.fairy_type === 'Lora') {
      fairyLabel.textContent = `Lora Lvl (10%/lvl, Max 20)`;
    } else if (appState.fairy_type === 'Mira') {
      fairyLabel.textContent = `Mira Lvl (0.5%/lvl, Max 20)`;
    } else if (appState.fairy_type === 'Tira') {
      fairyLabel.textContent = `Tira Lvl (5.5% + 0.5%/lvl, Max 20)`;
    } else {
      fairyLabel.textContent = `Fairy Lvl (Disabled)`;
    }
  }

  // Saturation Monitor Progress Bars
  const mdCap = (matchObj.slots && matchObj.slots.md) ? matchObj.slots.md * 50.0 : 250.0;
  updateProgressBar('md', core.stats.md, mdCap, core.weaponType === 'R');
  updateProgressBar('rd', core.stats.rd, 100.0, core.weaponType === 'M');

  const asVal = core.stats.as;
  let asText = `${asVal.toFixed(1)}% (Next BP: ${multObj.nextBp}%)`;
  if (asVal >= 400.1) asText = `${asVal.toFixed(1)}% (MAX TIER)`;
  updateProgressBar('as', asVal, 400.1, false, asText);

  updateProgressBar('dc', core.stats.dc, 100.0);
  const lsText = core.stats.ls < 30.0 ? `${core.stats.ls.toFixed(1)}% (⚠️ Below 30% Risk)` : `${core.stats.ls.toFixed(1)}% (Min 30.0%)`;
  updateProgressBar('ls', core.stats.ls, 100.0, false, lsText);
  updateProgressBar('sd', core.stats.sd, 100.0, false, `${core.stats.sd.toFixed(1)}%`);

  const hpTargetCap = (matchObj.slots && matchObj.slots.hp) ? matchObj.slots.hp * 15.0 : 90.0;
  const hpText = (appState.fairy_type === 'Tira' && appState.fairy_lvl > 0)
    ? `${core.stats.hp.toFixed(1)}% (+${multObj.tiraDmgBoost.toFixed(1)}% Tira DMG)`
    : `${core.stats.hp.toFixed(1)}% / ${hpTargetCap.toFixed(0)}%`;
  updateProgressBar('hp', core.stats.hp, hpTargetCap, false, hpText);

  const scdVal = core.stats.scd;
  let scdText = `${scdVal.toFixed(1)}% / 20.0%`;
  if (appState.fairy_type === 'Mira' && appState.fairy_lvl > 0) {
    scdText = `${scdVal.toFixed(1)}% (${multObj.critReduction.toFixed(1)}% / 70% Anti-Crit)`;
  } else if (appState.fairy_type === 'Lora' || appState.fairy_type === 'Tira') {
    scdText = `${scdVal.toFixed(1)}% (20% Mira Cap)`;
  }
  updateProgressBar('scd', scdVal, 20.0, false, scdText);

  updateProgressBar('cc', multObj.realCc * 100.0, 100.0, false, `${(multObj.realCc * 100.0).toFixed(1)}% / 100%`);

  // Normalize locks so empty Forge slots can never stay locked
  if (!Array.isArray(appState.locked_slots) || appState.locked_slots.length !== 8) {
    appState.locked_slots = [false, false, false, false, false, false, false, false];
  }
  for (let i = 0; i < 8; i++) {
    if (!appState.items[i]) appState.locked_slots[i] = false;
  }

  // Compute Remaining Target Pool (Pets + Locked Forge) & Forge Gear Audit (Slots 1-8)
  const poolSummary = selectBestTargetVariantForPool(appState.items, appState.locked_slots, appState.target_build);
  const forgeAudit = appState.forge_audit_enabled
    ? computeForgeGearAudit(appState.items, appState.target_build)
    : null;

  // Render Gear Grid (Slots 1-8)
  for (let i = 0; i < 8; i++) {
    renderSlotButton(i, forgeAudit ? forgeAudit.slots[i] : null);
  }
  renderForgePoolBar(poolSummary);
  renderForgeAuditPanel(forgeAudit);

  // Render Mount & Pets (Slots 9-12)
  for (let i = 8; i < 12; i++) {
    renderSlotButton(i, null);
  }

  // Render Errors if any
  const errContainer = document.getElementById('error-logs');
  if (core.logs.length > 0) {
    errContainer.innerHTML = core.logs.map(l => `<div class="error-msg">⚠️ ${l}</div>`).join("");
    errContainer.classList.remove('hidden');
  } else {
    errContainer.innerHTML = "";
    errContainer.classList.add('hidden');
  }

  saveState();
}

function updateProgressBar(key, cur, cap, isCut = false, customText = null) {
  const fill = document.getElementById(`pb-fill-${key}`);
  const lbl = document.getElementById(`pb-lbl-${key}`);
  if (!fill || !lbl) return;

  const pct = Math.min((cur / cap) * 100.0, 100.0);
  fill.style.width = `${pct}%`;

  if (isCut) {
    fill.style.backgroundColor = '#dc3545';
    lbl.textContent = `${cur.toFixed(1)}% [CUT]`;
    lbl.style.color = '#dc3545';
  } else if (key === 'ls' && cur < 30.0) {
    fill.style.backgroundColor = '#e67e22';
    lbl.style.color = '#f39c12';
    lbl.textContent = customText ? customText : `${cur.toFixed(1)}% / ${cap.toFixed(1)}%`;
  } else {
    fill.style.backgroundColor = pct >= 100.0 ? '#2ecc71' : (pct > 0 ? '#27ae60' : '#1f538d');
    lbl.style.color = '#ffffff';
    lbl.textContent = customText ? customText : `${cur.toFixed(1)}% / ${cap.toFixed(1)}%`;
  }
}

const FORGE_AUDIT_GOOD_THRESHOLD = 0.80;
const FORGE_AUDIT_TAG_PRIORITY = ["ls", "scd", "as", "hp", "md", "dc", "cc", "cd", "rd", "dmg", "hr", "bc", "sd"];

function getForgeSlotLabel(idx) {
  if (idx === 5) return "WEAPON";
  return `S${idx + 1}`;
}

function formatAuditTagShort(tag) {
  return tag.toUpperCase();
}

function toggleForgeSlotLock(idx) {
  if (idx < 0 || idx >= 8) return;
  if (!Array.isArray(appState.locked_slots) || appState.locked_slots.length !== 8) {
    appState.locked_slots = [false, false, false, false, false, false, false, false];
  }
  if (!appState.items[idx]) {
    appState.locked_slots[idx] = false;
    return;
  }
  appState.locked_slots[idx] = !appState.locked_slots[idx];
  saveState();
  updateUI();
}

function parseForgeItemMetrics(rawStr, isWeapon = false) {
  const raw = rawStr || "";
  if (!raw.trim()) {
    return { raw: "", isEmpty: true, rarity: null, rarityIdx: -1, weapon: null, baseHp: 0.0, baseDmg: 0.0, rolls: [] };
  }
  const { rarity, weapon, cleanStr } = parseItemRarity(raw, isWeapon);
  const rarityIdx = rarity ? ITEM_RARITY_ORDER.indexOf(rarity) : -1;
  let baseHp = 0.0;
  let baseDmg = 0.0;
  const rolls = [];

  if (cleanStr) {
    const parts = cleanStr.split(",").map(p => p.trim());
    for (const p of parts) {
      const m = p.toLowerCase().match(/^([0-9.]+)([a-z]+)$/);
      if (!m) continue;
      const val = parseFloat(m[1]);
      const tag = m[2];
      if (tag === "h") baseHp += val;
      else if (tag === "kh") baseHp += val * 1000.0;
      else if (tag === "mh") baseHp += val * 1000000.0;
      else if (tag === "d") baseDmg += val;
      else if (tag === "kd") baseDmg += val * 1000.0;
      else if (MAX_ROLLS[tag] !== undefined) {
        const effectiveVal = (ITEM_CAPS[tag] && val > ITEM_CAPS[tag]) ? ITEM_CAPS[tag] : val;
        const sat = Math.min(effectiveVal / MAX_ROLLS[tag], 1.0);
        rolls.push({
          rollIdx: rolls.length,
          tag,
          val: effectiveVal,
          rawText: p,
          sat
        });
      }
    }
  }

  return { raw, isEmpty: false, rarity, rarityIdx, weapon, baseHp, baseDmg, rolls };
}

function extractPetComboRolls(petCombo) {
  const rolls = [];
  for (let k = 0; k < 4; k++) {
    const raw = petCombo[k];
    if (!raw) continue;
    const { cleanStr } = parseItemRarity(raw, false);
    if (!cleanStr) continue;
    const parts = cleanStr.split(",").map(p => p.trim());
    for (const p of parts) {
      const m = p.toLowerCase().match(/^([0-9.]+)([a-z]+)$/);
      if (!m) continue;
      const val = parseFloat(m[1]);
      const tag = m[2];
      if (MAX_ROLLS[tag] === undefined) continue;
      const effectiveVal = (ITEM_CAPS[tag] && val > ITEM_CAPS[tag]) ? ITEM_CAPS[tag] : val;
      rolls.push({ tag, val: effectiveVal, sat: Math.min(effectiveVal / MAX_ROLLS[tag], 1.0) });
    }
  }
  return rolls;
}

/**
 * Selects the best Target Build variant and computes Remaining Target Pool
 * after subtracting: (1) Mount & Pets (9-12) and (2) Locked Forge slots (1-8).
 */
function selectBestTargetVariantForPool(itemsArr, lockedArr, targetBuildName, opts = {}) {
  const spec = TARGET_BUILD_SPECS[targetBuildName] || TARGET_BUILD_SPECS["Ranged Flex (Mira/Lora)"];
  const variants = spec.variants && spec.variants.length > 0 ? spec.variants : [spec.slots];
  const excludeForgeSlot = opts.excludeForgeSlot !== undefined ? opts.excludeForgeSlot : -1;
  const petCombo = opts.overridePetCombo || [itemsArr[8] || "", itemsArr[9] || "", itemsArr[10] || "", itemsArr[11] || ""];
  const candidateRolls = Array.isArray(opts.candidateRolls) ? opts.candidateRolls : null;
  const locks = Array.isArray(lockedArr) ? lockedArr : [];

  const petRolls = extractPetComboRolls(petCombo);
  const lockedItems = [];
  for (let i = 0; i < 8; i++) {
    if (i === excludeForgeSlot) continue;
    if (locks[i] && itemsArr[i]) {
      const parsed = parseForgeItemMetrics(itemsArr[i], i === 5);
      if (!parsed.isEmpty) lockedItems.push({ slotIdx: i, parsed });
    }
  }

  // Build full rolls map for tie-breaking using current build saturation
  const evalItems = [...itemsArr];
  for (let k = 0; k < 4; k++) evalItems[8 + k] = petCombo[k] || "";
  const fullRollsByTag = {};
  for (let i = 0; i < 12; i++) {
    const raw = evalItems[i];
    if (!raw) continue;
    const parts = raw.split(",").map(p => p.trim());
    for (const p of parts) {
      const m = p.toLowerCase().match(/^([0-9.]+)([a-z]+)$/);
      if (!m) continue;
      const tag = m[2];
      if (MAX_ROLLS[tag] === undefined) continue;
      if (!fullRollsByTag[tag]) fullRollsByTag[tag] = [];
      fullRollsByTag[tag].push(parseFloat(m[1]));
    }
  }

  let best = null;
  for (const vSlots of variants) {
    const rem = {};
    for (const t in vSlots) rem[t] = vSlots[t];

    // 1. Mount & Pets subtract from quota first (sort highest roll per tag first for accurate sat)
    const petByTag = {};
    for (const r of petRolls) {
      if (!petByTag[r.tag]) petByTag[r.tag] = [];
      petByTag[r.tag].push(r);
    }
    let petUsed = 0;
    let petWasted = 0;
    let petUsableSat = 0.0;
    for (const tag in petByTag) {
      const sorted = petByTag[tag].slice().sort((a, b) => b.val - a.val);
      for (const r of sorted) {
        if ((rem[tag] || 0) > 0) {
          rem[tag]--;
          petUsed++;
          petUsableSat += r.sat;
        } else {
          petWasted++;
        }
      }
    }
    const remainingAfterPets = { ...rem };

    // 2. Locked Forge slots subtract from quota next (by slot count)
    const lockedRollsByTag = {};
    for (const li of lockedItems) {
      for (const r of li.parsed.rolls) {
        if (!lockedRollsByTag[r.tag]) lockedRollsByTag[r.tag] = [];
        lockedRollsByTag[r.tag].push(r);
      }
    }
    let lockedUsed = 0;
    let lockedOverflow = 0;
    for (const tag in lockedRollsByTag) {
      const sorted = lockedRollsByTag[tag].slice().sort((a, b) => b.val - a.val);
      for (const r of sorted) {
        if ((rem[tag] || 0) > 0) {
          rem[tag]--;
          lockedUsed++;
        } else {
          lockedOverflow++;
        }
      }
    }
    const remainingAfterLocked = { ...rem };

    // 3. Optional candidate check
    let candidateFits = false;
    let remainingAfterCandidate = { ...rem };
    if (candidateRolls && candidateRolls.length > 0) {
      const remTest = { ...rem };
      let ok = true;
      for (const r of candidateRolls) {
        if ((remTest[r.tag] || 0) > 0) {
          remTest[r.tag]--;
        } else {
          ok = false;
          break;
        }
      }
      candidateFits = ok;
      if (ok) remainingAfterCandidate = remTest;
    }

    const fullMatchPct = evaluateSlotSaturationForMap(fullRollsByTag, vSlots).matchPct;
    const rankObj = {
      spec,
      targetSlots: vSlots,
      remainingAfterPets,
      remainingAfterLocked,
      remainingAfterCandidate,
      candidateFits,
      petUsed,
      petWastedCount: petWasted,
      petUsableSat,
      lockedUsed,
      lockedOverflow,
      lockedCount: lockedItems.length,
      freeForgeSlots: Math.max(0, 8 - lockedItems.length),
      fullMatchPct
    };

    if (!best) {
      best = rankObj;
    } else {
      const candFitDiff = (candidateRolls ? ((rankObj.candidateFits ? 1 : 0) - (best.candidateFits ? 1 : 0)) : 0);
      if (candFitDiff !== 0) {
        if (candFitDiff > 0) best = rankObj;
      } else if (rankObj.lockedOverflow !== best.lockedOverflow) {
        if (rankObj.lockedOverflow < best.lockedOverflow) best = rankObj;
      } else if ((rankObj.petUsed + rankObj.lockedUsed) !== (best.petUsed + best.lockedUsed)) {
        if ((rankObj.petUsed + rankObj.lockedUsed) > (best.petUsed + best.lockedUsed)) best = rankObj;
      } else if (rankObj.fullMatchPct > best.fullMatchPct) {
        best = rankObj;
      }
    }
  }

  return best;
}

function checkForgeDeadlockOnLock(remBefore, remAfter, freeForgeSlotsBefore) {
  const freeAfter = Math.max(0, freeForgeSlotsBefore - 1);
  const deadlocks = [];
  const allTags = new Set([...Object.keys(remBefore || {}), ...Object.keys(remAfter || {})]);
  for (const tag of allTags) {
    const needBefore = remBefore[tag] || 0;
    const needAfter = remAfter[tag] || 0;
    const excessBefore = Math.max(0, needBefore - freeForgeSlotsBefore);
    const excessAfter = Math.max(0, needAfter - freeAfter);
    if (excessAfter > excessBefore) {
      deadlocks.push({ tag, needed: needAfter, freeSlots: freeAfter });
    }
  }
  return deadlocks;
}

function findUnlockedSlotsFreedByCandidate(slotIdx, candRolls) {
  const candTags = new Set(candRolls.map(r => r.tag));
  const candValByTag = {};
  for (const r of candRolls) candValByTag[r.tag] = r.val;
  const freed = [];

  for (let j = 0; j < 8; j++) {
    if (j === slotIdx) continue;
    if (appState.locked_slots[j]) continue;
    const raw = appState.items[j];
    if (!raw) continue;
    const parsed = parseForgeItemMetrics(raw, j === 5);
    for (const r of parsed.rolls) {
      if (candTags.has(r.tag) && r.val < candValByTag[r.tag]) {
        freed.push({
          slotIdx: j,
          label: getForgeSlotLabel(j),
          tag: r.tag,
          val: r.val,
          sat: r.sat
        });
      }
    }
  }

  freed.sort((a, b) => a.sat - b.sat || a.slotIdx - b.slotIdx);
  return freed.slice(0, 3);
}

let auditStorageTipCacheKey = null;
let auditStorageTipCacheVal = null;

function getPrunedStoragePools(targetBuildName) {
  const mountsRaw = appState.mount_storage.filter(Boolean);
  const petsRaw = appState.pet_storage.filter(Boolean);
  if (mountsRaw.length === 0 || petsRaw.length < 3) {
    return { hasStorage: false, mounts: mountsRaw, pets: petsRaw };
  }

  const spec = TARGET_BUILD_SPECS[targetBuildName] || TARGET_BUILD_SPECS["Ranged Flex (Mira/Lora)"];
  const variants = spec.variants && spec.variants.length > 0 ? spec.variants : [spec.slots];
  const allowedTags = new Set();
  for (const v of variants) {
    for (const t in v) allowedTags.add(t);
  }
  const parsedMounts = mountsRaw.map(m => parseHybridItemDetails(m, true));
  const parsedPets = petsRaw.map(p => parseHybridItemDetails(p, false));
  const prunedMounts = pruneCandidatesForArchetype(parsedMounts, allowedTags, 10, 6, 2, 1, 10).map(x => x.raw);
  const prunedPets = pruneCandidatesForArchetype(parsedPets, allowedTags, 16, 10, 2, 3, 16).map(x => x.raw);
  return { hasStorage: true, mounts: prunedMounts, pets: prunedPets };
}

function arePetCombosEquivalent(comboA, comboB) {
  if ((comboA[0] || "") !== (comboB[0] || "")) return false;
  const pA = [comboA[1] || "", comboA[2] || "", comboA[3] || ""].sort();
  const pB = [comboB[1] || "", comboB[2] || "", comboB[3] || ""].sort();
  return pA[0] === pB[0] && pA[1] === pB[1] && pA[2] === pB[2];
}

/**
 * Ultra-fast numeric evaluation of a (Mount + 3 Pets) combo against Target Build variants + locked Forge counts.
 * Avoids all regex/string parsing inside nested loops.
 */
function evalPetPoolMetricsFast(mItem, p0, p1, p2, variants, lockedCountsByTag, candRolls) {
  // Collect pet rolls (max 8 rolls across 4 items) into tiny tag buckets
  const petByTag = {};
  const comboItems = [mItem, p0, p1, p2];
  for (let c = 0; c < 4; c++) {
    const rolls = comboItems[c].rolls;
    for (let r = 0; r < rolls.length; r++) {
      const rl = rolls[r];
      if (!petByTag[rl.tag]) petByTag[rl.tag] = [rl.sat];
      else petByTag[rl.tag].push(rl.sat);
    }
  }
  const petTags = Object.keys(petByTag);
  for (let t = 0; t < petTags.length; t++) {
    const arr = petByTag[petTags[t]];
    if (arr.length > 1) arr.sort((a, b) => b - a);
  }

  let bestFit = false;
  let bestLockedOverflow = 999;
  let bestTotalUsed = -1;
  let bestUsableSat = -1.0;
  let bestWasted = 999;

  for (let vi = 0; vi < variants.length; vi++) {
    const vSlots = variants[vi];
    const rem = {};
    for (const tag in vSlots) rem[tag] = vSlots[tag];

    let petUsed = 0;
    let petWasted = 0;
    let petUsableSat = 0.0;

    for (let t = 0; t < petTags.length; t++) {
      const tag = petTags[t];
      const sats = petByTag[tag];
      let avail = rem[tag] || 0;
      for (let i = 0; i < sats.length; i++) {
        if (avail > 0) {
          avail--;
          petUsed++;
          petUsableSat += sats[i];
        } else {
          petWasted++;
        }
      }
      if (rem[tag] !== undefined) rem[tag] = avail;
    }

    let lockedUsed = 0;
    let lockedOverflow = 0;
    for (const tag in lockedCountsByTag) {
      const need = lockedCountsByTag[tag];
      const avail = rem[tag] || 0;
      const used = need < avail ? need : avail;
      lockedUsed += used;
      lockedOverflow += (need - used);
      if (rem[tag] !== undefined) rem[tag] = avail - used;
    }

    let candidateFits = false;
    if (candRolls && candRolls.length > 0) {
      candidateFits = true;
      for (let r = 0; r < candRolls.length; r++) {
        const tg = candRolls[r].tag;
        if ((rem[tg] || 0) > 0) {
          rem[tg]--;
        } else {
          candidateFits = false;
          break;
        }
      }
    }

    const totalUsed = petUsed + lockedUsed;
    const better =
      (bestTotalUsed === -1) ||
      (candRolls && candidateFits !== bestFit ? candidateFits :
        (lockedOverflow !== bestLockedOverflow ? lockedOverflow < bestLockedOverflow :
          (totalUsed !== bestTotalUsed ? totalUsed > bestTotalUsed : petUsableSat > bestUsableSat)));

    if (better) {
      bestFit = candidateFits;
      bestLockedOverflow = lockedOverflow;
      bestTotalUsed = totalUsed;
      bestUsableSat = petUsableSat;
      bestWasted = petWasted;
    }
  }

  return {
    candidateFits: bestFit,
    lockedOverflow: bestLockedOverflow,
    petUsableSat: bestUsableSat,
    petWastedCount: bestWasted
  };
}

function findBestStorageCoreForTargetPool(itemsArr, lockedArr, targetBuildName, excludeForgeSlot = -1, candidateItem = null) {
  // Fast memoization cache for Mode 2 (Gear Audit Storage Tip on every updateUI)
  let cacheKey = null;
  if (!candidateItem && excludeForgeSlot === -1) {
    cacheKey = JSON.stringify([
      itemsArr, lockedArr, targetBuildName, appState.fairy_type, appState.fairy_lvl,
      appState.mount_asc_lvl, appState.pet_asc_lvl, appState.player_tech_tree, appState.clan_tech,
      appState.mount_storage, appState.pet_storage
    ]);
    if (cacheKey === auditStorageTipCacheKey) {
      return auditStorageTipCacheVal;
    }
  }

  const storage = getPrunedStoragePools(targetBuildName);
  if (!storage.hasStorage) {
    if (cacheKey) { auditStorageTipCacheKey = cacheKey; auditStorageTipCacheVal = null; }
    return null;
  }

  const mountsParsed = storage.mounts.map(r => parseItemNumericFast(r, false, 'mount'));
  const petsParsed = storage.pets.map(r => parseItemNumericFast(r, false, 'pet'));
  const mLen = mountsParsed.length;
  const pLen = petsParsed.length;
  if (mLen === 0 || pLen < 3) {
    if (cacheKey) { auditStorageTipCacheKey = cacheKey; auditStorageTipCacheVal = null; }
    return null;
  }

  const spec = TARGET_BUILD_SPECS[targetBuildName] || TARGET_BUILD_SPECS["Ranged Flex (Mira/Lora)"];
  const variants = spec.variants && spec.variants.length > 0 ? spec.variants : [spec.slots];
  const locks = Array.isArray(lockedArr) ? lockedArr : [];

  // Pre-count locked Forge rolls ONCE
  const lockedCountsByTag = {};
  for (let i = 0; i < 8; i++) {
    if (i === excludeForgeSlot) continue;
    if (locks[i] && itemsArr[i]) {
      const parsed = parseItemNumericFast(itemsArr[i], i === 5);
      for (let r = 0; r < parsed.rolls.length; r++) {
        const tg = parsed.rolls[r].tag;
        lockedCountsByTag[tg] = (lockedCountsByTag[tg] || 0) + 1;
      }
    }
  }

  // Pre-sum Forge base stats ONCE
  const baseItems = [...itemsArr];
  if (candidateItem && excludeForgeSlot >= 0 && excludeForgeSlot < 8) {
    baseItems[excludeForgeSlot] = candidateItem.raw;
  }
  const fb = sumForgeBaseNumeric(baseItems);
  const isMelee = fb.weaponType === 'M';
  const isRanged = fb.weaponType === 'R';
  const fp = makeFairyFastParams(appState.fairy_lvl, appState.fairy_type);
  const eqCombo = [itemsArr[8] || "", itemsArr[9] || "", itemsArr[10] || "", itemsArr[11] || ""];

  // Mode 1: Find Storage combo that allows candidateItem to fit the 24-slot Target Build pool
  if (candidateItem) {
    let bestCompat = null;
    for (let mi = 0; mi < mLen; mi++) {
      const m = mountsParsed[mi];
      const mDmg = fb.baseDmg + m.baseDmg, mHp = fb.baseHp + m.baseHp;
      const mMd = fb.md + m.md, mRd = fb.rd + m.rd, mDmgP = fb.dmg + m.dmg;
      const mDc = fb.dc + m.dc, mCc = fb.cc + m.cc, mCd = fb.cd + m.cd;
      const mAs = fb.as + m.as, mLs = fb.ls + m.ls, mHr = fb.hr + m.hr;
      const mScd = fb.scd + m.scd, mHpP = fb.hp + m.hp;

      for (let i = 0; i < pLen - 2; i++) {
        const p0 = petsParsed[i];
        const aDmg = mDmg + p0.baseDmg, aHp = mHp + p0.baseHp;
        const aMd = mMd + p0.md, aRd = mRd + p0.rd, aDmgP = mDmgP + p0.dmg;
        const aDc = mDc + p0.dc, aCc = mCc + p0.cc, aCd = mCd + p0.cd;
        const aAs = mAs + p0.as, aLs = mLs + p0.ls, aHr = mHr + p0.hr;
        const aScd = mScd + p0.scd, aHpP = mHpP + p0.hp;

        for (let j = i + 1; j < pLen - 1; j++) {
          const p1 = petsParsed[j];
          const bDmg = aDmg + p1.baseDmg, bHp = aHp + p1.baseHp;
          const bMd = aMd + p1.md, bRd = aRd + p1.rd, bDmgP = aDmgP + p1.dmg;
          const bDc = aDc + p1.dc, bCc = aCc + p1.cc, bCd = aCd + p1.cd;
          const bAs = aAs + p1.as, bLs = aLs + p1.ls, bHr = aHr + p1.hr;
          const bScd = aScd + p1.scd, bHpP = aHpP + p1.hp;

          for (let k = j + 1; k < pLen; k++) {
            const p2 = petsParsed[k];
            const pm = evalPetPoolMetricsFast(m, p0, p1, p2, variants, lockedCountsByTag, candidateItem.rolls);
            if (!pm.candidateFits) continue;

            const met = evalCombatMetricsFast(
              bDmg + p2.baseDmg, bHp + p2.baseHp,
              bMd + p2.md, bRd + p2.rd, bDmgP + p2.dmg,
              bDc + p2.dc, bCc + p2.cc, bCd + p2.cd,
              bAs + p2.as, bLs + p2.ls, bHr + p2.hr,
              bScd + p2.scd, bHpP + p2.hp,
              isMelee, isRanged, fp
            );
            const isSafe = met.ls >= 30.0;

            if (!bestCompat ||
                (pm.lockedOverflow !== bestCompat.lockedOverflow ? pm.lockedOverflow < bestCompat.lockedOverflow :
                  (isSafe !== bestCompat.isSafe ? isSafe :
                    (isSafe ? met.score > bestCompat.score : met.dps > bestCompat.dps)))) {
              bestCompat = {
                combo: [m.raw, p0.raw, p1.raw, p2.raw],
                lockedOverflow: pm.lockedOverflow,
                dps: met.dps,
                mult: met.mult,
                hp: met.hp,
                hps: met.hps,
                ls: met.ls,
                score: met.score,
                isSafe
              };
            }
          }
        }
      }
    }

    if (!bestCompat) return null;
    const trialBuild = [...baseItems];
    trialBuild[8] = bestCompat.combo[0];
    trialBuild[9] = bestCompat.combo[1];
    trialBuild[10] = bestCompat.combo[2];
    trialBuild[11] = bestCompat.combo[3];
    bestCompat.pool = selectBestTargetVariantForPool(itemsArr, lockedArr, targetBuildName, {
      excludeForgeSlot,
      overridePetCombo: bestCompat.combo,
      candidateRolls: candidateItem.rolls
    });
    bestCompat.matchPct = calculateSlotSaturationMatch(trialBuild, targetBuildName).matchPct;
    return bestCompat;
  }

  // Mode 2: Gear Audit Storage Tip — fast numeric scan, only computing combat stats for strictly better fits
  const eqPool = selectBestTargetVariantForPool(itemsArr, lockedArr, targetBuildName);
  const eqCore = computeCoreStats(itemsArr);
  const eqMult = computeMultipliers(eqCore.stats, eqCore.weaponType, appState.fairy_lvl);
  const eqDps = eqCore.totalDmg * eqMult.dpsMult;

  let bestTip = null;
  for (let mi = 0; mi < mLen; mi++) {
    const m = mountsParsed[mi];
    const mDmg = fb.baseDmg + m.baseDmg, mHp = fb.baseHp + m.baseHp;
    const mMd = fb.md + m.md, mRd = fb.rd + m.rd, mDmgP = fb.dmg + m.dmg;
    const mDc = fb.dc + m.dc, mCc = fb.cc + m.cc, mCd = fb.cd + m.cd;
    const mAs = fb.as + m.as, mLs = fb.ls + m.ls, mHr = fb.hr + m.hr;
    const mScd = fb.scd + m.scd, mHpP = fb.hp + m.hp;

    for (let i = 0; i < pLen - 2; i++) {
      const p0 = petsParsed[i];
      const aDmg = mDmg + p0.baseDmg, aHp = mHp + p0.baseHp;
      const aMd = mMd + p0.md, aRd = mRd + p0.rd, aDmgP = mDmgP + p0.dmg;
      const aDc = mDc + p0.dc, aCc = mCc + p0.cc, aCd = mCd + p0.cd;
      const aAs = mAs + p0.as, aLs = mLs + p0.ls, aHr = mHr + p0.hr;
      const aScd = mScd + p0.scd, aHpP = mHpP + p0.hp;

      for (let j = i + 1; j < pLen - 1; j++) {
        const p1 = petsParsed[j];
        const bDmg = aDmg + p1.baseDmg, bHp = aHp + p1.baseHp;
        const bMd = aMd + p1.md, bRd = aRd + p1.rd, bDmgP = aDmgP + p1.dmg;
        const bDc = aDc + p1.dc, bCc = aCc + p1.cc, bCd = aCd + p1.cd;
        const bAs = aAs + p1.as, bLs = aLs + p1.ls, bHr = aHr + p1.hr;
        const bScd = aScd + p1.scd, bHpP = aHpP + p1.hp;

        for (let k = j + 1; k < pLen; k++) {
          const p2 = petsParsed[k];
          const pm = evalPetPoolMetricsFast(m, p0, p1, p2, variants, lockedCountsByTag, null);

          const improvesOverflow = pm.lockedOverflow < eqPool.lockedOverflow;
          const improvesSat = pm.lockedOverflow <= eqPool.lockedOverflow && (pm.petUsableSat > eqPool.petUsableSat + 0.25);
          const reducesWaste = pm.lockedOverflow <= eqPool.lockedOverflow && (pm.petUsableSat >= eqPool.petUsableSat - 0.05) && (pm.petWastedCount < eqPool.petWastedCount);
          if (!improvesOverflow && !improvesSat && !reducesWaste) continue;

          const combo = [m.raw, p0.raw, p1.raw, p2.raw];
          if (arePetCombosEquivalent(combo, eqCombo)) continue;

          const met = evalCombatMetricsFast(
            bDmg + p2.baseDmg, bHp + p2.baseHp,
            bMd + p2.md, bRd + p2.rd, bDmgP + p2.dmg,
            bDc + p2.dc, bCc + p2.cc, bCd + p2.cd,
            bAs + p2.as, bLs + p2.ls, bHr + p2.hr,
            bScd + p2.scd, bHpP + p2.hp,
            isMelee, isRanged, fp
          );
          const isSafe = met.ls >= 30.0;

          if (!bestTip ||
              (pm.lockedOverflow !== bestTip.lockedOverflow ? pm.lockedOverflow < bestTip.lockedOverflow :
                (Math.abs(pm.petUsableSat - bestTip.petUsableSat) > 0.05 ? pm.petUsableSat > bestTip.petUsableSat :
                  (pm.petWastedCount !== bestTip.petWastedCount ? pm.petWastedCount < bestTip.petWastedCount :
                    (isSafe !== bestTip.isSafe ? isSafe : met.dps > bestTip.dps))))) {
            bestTip = {
              combo,
              lockedOverflow: pm.lockedOverflow,
              petUsableSat: pm.petUsableSat,
              petWastedCount: pm.petWastedCount,
              dps: met.dps,
              dpsDiffPct: eqDps > 0 ? ((met.dps / eqDps) - 1.0) * 100.0 : 0.0,
              ls: met.ls,
              isSafe,
              satGain: pm.petUsableSat - eqPool.petUsableSat,
              wasteReduced: eqPool.petWastedCount - pm.petWastedCount,
              overflowReduced: eqPool.lockedOverflow - pm.lockedOverflow
            };
          }
        }
      }
    }
  }

  if (bestTip) {
    bestTip.pool = selectBestTargetVariantForPool(itemsArr, lockedArr, targetBuildName, {
      overridePetCombo: bestTip.combo
    });
  }
  if (cacheKey) {
    auditStorageTipCacheKey = cacheKey;
    auditStorageTipCacheVal = bestTip;
  }
  return bestTip;
}

function applyAuditStorageTip() {
  if (!activeAuditStorageTipCombo || activeAuditStorageTipCombo.length !== 4) return;
  appState.items[8] = activeAuditStorageTipCombo[0];
  appState.items[9] = activeAuditStorageTipCombo[1];
  appState.items[10] = activeAuditStorageTipCombo[2];
  appState.items[11] = activeAuditStorageTipCombo[3];
  saveState();
  updateUI();
}

function renderForgePoolBar(poolInfo) {
  const bar = document.getElementById('forge-pool-bar');
  if (!bar) return;

  const lockedCount = poolInfo ? poolInfo.lockedCount : 0;
  if (!appState.forge_audit_enabled && lockedCount === 0) {
    bar.classList.add('hidden');
    bar.innerHTML = "";
    return;
  }

  bar.classList.remove('hidden');
  const rem = poolInfo.remainingAfterLocked || {};
  const orderedTags = Object.keys(rem)
    .filter(t => rem[t] > 0)
    .sort((a, b) => rem[b] - rem[a] || (FORGE_AUDIT_TAG_PRIORITY.indexOf(a) - FORGE_AUDIT_TAG_PRIORITY.indexOf(b)));

  const chipsHtml = orderedTags.length > 0
    ? orderedTags.map(t => `<span class="pool-chip">${rem[t]}x ${formatAuditTagShort(t)}</span>`).join("")
    : `<span class="pool-chip pool-done">✓ All Target Build slots covered by Pets &amp; Locked Forge!</span>`;

  const overflowBadge = poolInfo.lockedOverflow > 0
    ? `<span class="pool-chip pool-warn">⚠ ${poolInfo.lockedOverflow} locked excess/off-build</span>`
    : "";

  bar.innerHTML = `
    <span class="forge-pool-label">🔒 Locked: ${lockedCount}/8 Forge</span>
    <span class="forge-pool-meta">Still needed (after Pets &amp; Locks):</span>
    ${chipsHtml}
    ${overflowBadge}
  `;
}

/**
 * Pure Target-Build Forge Gear Audit (Slots 1-8):
 * - Mount & Pets (Slots 9-12) claim Target Build quota first.
 * - Locked Forge items (Slots 1-8 with lock ON) claim Target Build quota second.
 * - Remaining quota is filled by the highest unlocked Forge rolls per stat:
 *   >= 80% of max roll => good (green), < 80% => low (yellow), excess / off-build => bad (red).
 * - Both matching substats with combined average >= 95% => GODROLL badge.
 * - Assigns missing Target Build stats to unlocked bad/empty Forge slots with strict no-duplicate-per-item enforcement.
 */
function computeForgeGearAudit(itemsArr, targetBuildName) {
  const poolInfo = selectBestTargetVariantForPool(itemsArr, appState.locked_slots, targetBuildName);
  const spec = poolInfo.spec;
  const targetSlots = poolInfo.targetSlots;

  const remainingQuota = {};
  for (const tag in targetSlots) {
    remainingQuota[tag] = targetSlots[tag];
  }

  // 1. Mount & Pets (slots 8..11) claim Target Build quota first
  let petWastedCount = 0;
  for (let i = 8; i < 12; i++) {
    const raw = itemsArr[i];
    if (!raw) continue;
    const { cleanStr } = parseItemRarity(raw, false);
    const parts = cleanStr.split(",").map(p => p.trim());
    for (const p of parts) {
      const m = p.toLowerCase().match(/^([0-9.]+)([a-z]+)$/);
      if (!m) continue;
      const tag = m[2];
      if (MAX_ROLLS[tag] === undefined) continue;
      if ((remainingQuota[tag] || 0) > 0) {
        remainingQuota[tag]--;
      } else {
        petWastedCount++;
      }
    }
  }

  // 2. Parse Forge slots (0..7)
  const slotData = [];
  const lockedRollsByTag = {};
  const unlockedRollsByTag = {};
  for (let i = 0; i < 8; i++) {
    const raw = itemsArr[i] || "";
    const isWeapon = (i === 5);
    const parsed = parseForgeItemMetrics(raw, isWeapon);
    const isLocked = Boolean(appState.locked_slots[i]) && !parsed.isEmpty;
    const rolls = parsed.rolls.map(r => ({
      slotIdx: i,
      rollIdx: r.rollIdx,
      tag: r.tag,
      val: r.val,
      rawText: r.rawText,
      sat: r.sat,
      status: "bad",
      reason: targetSlots[r.tag] ? "excess" : "offbuild"
    }));

    const bucket = isLocked ? lockedRollsByTag : unlockedRollsByTag;
    for (const rollObj of rolls) {
      if (!bucket[rollObj.tag]) bucket[rollObj.tag] = [];
      bucket[rollObj.tag].push(rollObj);
    }

    const weaponMismatch = isWeapon && !parsed.isEmpty && !!parsed.weapon && !!spec.weapon && parsed.weapon !== spec.weapon;
    slotData.push({
      slotIdx: i,
      label: getForgeSlotLabel(i),
      isEmpty: parsed.isEmpty,
      isLocked,
      weapon: parsed.weapon,
      expectedWeapon: isWeapon ? (spec.weapon || null) : null,
      weaponMismatch,
      rolls,
      avgSat: 0.0,
      isGodroll: false,
      assignedTargets: [],
      unassignedBadCount: 0,
      conflictTags: []
    });
  }

  // 3a. Locked Forge items claim Target Build quota BEFORE unlocked Forge items
  for (const tag in lockedRollsByTag) {
    const quota = remainingQuota[tag] || 0;
    const sorted = lockedRollsByTag[tag].slice().sort((a, b) => b.val - a.val);
    let used = 0;
    for (const r of sorted) {
      if (used < quota) {
        r.status = r.sat >= FORGE_AUDIT_GOOD_THRESHOLD ? "good" : "low";
        r.reason = r.status === "good" ? "good" : "low";
        used++;
      } else {
        r.status = "bad";
        r.reason = targetSlots[tag] ? "excess" : "offbuild";
      }
    }
    if (remainingQuota[tag] !== undefined) {
      remainingQuota[tag] = Math.max(0, quota - used);
    }
  }

  // 3b. Unlocked Forge items claim remaining Target Build quota (highest rolls first)
  for (const tag in unlockedRollsByTag) {
    const quota = remainingQuota[tag] || 0;
    const sorted = unlockedRollsByTag[tag].slice().sort((a, b) => b.val - a.val);
    let used = 0;
    for (const r of sorted) {
      if (used < quota) {
        r.status = r.sat >= FORGE_AUDIT_GOOD_THRESHOLD ? "good" : "low";
        r.reason = r.status === "good" ? "good" : "low";
        used++;
      } else {
        r.status = "bad";
        r.reason = targetSlots[tag] ? "excess" : "offbuild";
      }
    }
    if (remainingQuota[tag] !== undefined) {
      remainingQuota[tag] = Math.max(0, quota - used);
    }
  }

  // 3c. Compute combined avg saturation & GODROLL (>= 95% avg on 2 matching substats)
  for (const sd of slotData) {
    if (!sd.isEmpty && sd.rolls.length === 2) {
      sd.avgSat = (sd.rolls[0].sat + sd.rolls[1].sat) / 2.0;
      const bothMatch = sd.rolls.every(r => r.status === "good" || r.status === "low");
      sd.isGodroll = !sd.weaponMismatch && bothMatch && sd.avgSat >= (FORGE_GODROLL_THRESHOLD - 1e-6);
    }
  }

  // 4. Compute open Forge openings on UNLOCKED slots & assign missing Target Build tags (strictly distinct per item)
  const slotTrackers = slotData.map(sd => {
    const keptTags = [];
    const keptSet = new Set();
    let keptRollCount = 0;
    for (const r of sd.rolls) {
      if (r.status === "good" || r.status === "low") {
        keptRollCount++;
        if (!keptSet.has(r.tag)) {
          keptSet.add(r.tag);
          keptTags.push(r.tag);
        }
      }
    }
    const openCount = sd.isLocked ? 0 : Math.max(0, 2 - keptRollCount);
    return {
      sd,
      keptTags,
      usedSet: new Set(keptTags),
      openCount
    };
  });

  const totalOpenSlots = slotTrackers.reduce((s, t) => s + t.openCount, 0);
  const totalMissingBefore = Object.values(remainingQuota).reduce((s, c) => s + c, 0);
  const tightMode = totalMissingBefore > totalOpenSlots;

  const orderedTrackers = slotTrackers
    .filter(t => t.openCount > 0)
    .sort((a, b) => a.openCount - b.openCount || a.sd.slotIdx - b.sd.slotIdx);

  function pickNextTagForTracker(tracker) {
    const candidates = Object.keys(remainingQuota).filter(
      tag => remainingQuota[tag] > 0 && !tracker.usedSet.has(tag)
    );
    if (candidates.length === 0) return null;

    candidates.sort((a, b) => {
      const pa = FORGE_AUDIT_TAG_PRIORITY.indexOf(a);
      const pb = FORGE_AUDIT_TAG_PRIORITY.indexOf(b);
      const prioA = pa === -1 ? 99 : pa;
      const prioB = pb === -1 ? 99 : pb;

      if (tightMode) {
        const critA = prioA <= 2 ? 0 : 1;
        const critB = prioB <= 2 ? 0 : 1;
        if (critA !== critB) return critA - critB;
      }
      if (remainingQuota[b] !== remainingQuota[a]) return remainingQuota[b] - remainingQuota[a];
      return prioA - prioB;
    });

    return candidates[0];
  }

  for (const tracker of orderedTrackers) {
    while (tracker.sd.assignedTargets.length < tracker.openCount) {
      const picked = pickNextTagForTracker(tracker);
      if (picked) {
        tracker.sd.assignedTargets.push(picked);
        tracker.usedSet.add(picked);
        remainingQuota[picked]--;
        continue;
      }

      const leftoverMissing = Object.keys(remainingQuota).filter(t => remainingQuota[t] > 0);
      if (leftoverMissing.length === 0) break;

      let resolved = false;
      for (const conflictTag of leftoverMissing) {
        for (const other of orderedTrackers) {
          if (other === tracker) continue;
          if (other.usedSet.has(conflictTag)) continue;
          const swapIdx = other.sd.assignedTargets.findIndex(t => !tracker.usedSet.has(t));
          if (swapIdx !== -1) {
            const movedTag = other.sd.assignedTargets[swapIdx];
            other.sd.assignedTargets[swapIdx] = conflictTag;
            other.usedSet.delete(movedTag);
            other.usedSet.add(conflictTag);

            tracker.sd.assignedTargets.push(movedTag);
            tracker.usedSet.add(movedTag);
            remainingQuota[conflictTag]--;
            resolved = true;
            break;
          }
        }
        if (resolved) break;
      }

      if (!resolved) {
        tracker.sd.conflictTags = leftoverMissing.slice();
        break;
      }
    }
    tracker.sd.unassignedBadCount = Math.max(0, tracker.openCount - tracker.sd.assignedTargets.length);
  }

  // 5. Build ranked reforge & lock recommendation list
  const actionList = [];
  for (const tracker of slotTrackers) {
    const sd = tracker.sd;
    const badRolls = sd.rolls.filter(r => r.status === "bad");
    const lowRolls = sd.rolls.filter(r => r.status === "low");
    const goodRolls = sd.rolls.filter(r => r.status === "good");

    // Unlocked Godroll => promote lock suggestion at top of guide
    if (sd.isGodroll && !sd.isLocked) {
      actionList.push({
        slotIdx: sd.slotIdx,
        label: sd.label,
        severity: 600,
        severityClass: "sev-godroll",
        actionBadge: `💎 GODROLL (${(sd.avgSat * 100).toFixed(1)}%) — Lock`,
        isGodrollSuggest: true,
        isLockedWarning: false,
        sd,
        keptTags: tracker.keptTags,
        badRolls,
        lowRolls,
        goodRolls
      });
      continue;
    }

    // Locked slot: skip if valid; warn only if off-build / excess / weapon mismatch
    if (sd.isLocked) {
      if (badRolls.length > 0 || sd.weaponMismatch) {
        actionList.push({
          slotIdx: sd.slotIdx,
          label: sd.label,
          severity: 550,
          severityClass: "sev-bad",
          actionBadge: "⚠ Locked Off-Build",
          isGodrollSuggest: false,
          isLockedWarning: true,
          sd,
          keptTags: tracker.keptTags,
          badRolls,
          lowRolls,
          goodRolls
        });
      }
      continue;
    }

    const needsAction = sd.isEmpty || badRolls.length > 0 || lowRolls.length > 0 || sd.assignedTargets.length > 0 || sd.weaponMismatch;
    if (!needsAction) continue;

    let severity = 0;
    let actionBadge = "Upgrade Roll";
    let severityClass = "sev-low";

    if (sd.isEmpty || badRolls.length >= 2) {
      severity = 500;
      actionBadge = sd.isEmpty ? "Empty Slot" : "Reforge Both";
      severityClass = "sev-bad";
    } else if (sd.weaponMismatch) {
      severity = 460;
      actionBadge = "Wrong Weapon";
      severityClass = "sev-bad";
    } else if (badRolls.length === 1 && lowRolls.length >= 1) {
      severity = 400;
      actionBadge = "Replace 1 + Upgrade";
      severityClass = "sev-bad";
    } else if (badRolls.length === 1) {
      severity = 320;
      actionBadge = "Replace 1 Stat";
      severityClass = "sev-bad";
    } else if (sd.assignedTargets.length > 0) {
      severity = 280;
      actionBadge = "Add Missing Stat";
      severityClass = "sev-bad";
    } else {
      const worstSat = Math.min(...lowRolls.map(r => r.sat));
      severity = 100 + Math.round((1.0 - worstSat) * 100);
      actionBadge = lowRolls.length >= 2 ? "Upgrade 2 Rolls" : "Upgrade Roll";
      severityClass = "sev-low";
    }

    actionList.push({
      slotIdx: sd.slotIdx,
      label: sd.label,
      severity,
      severityClass,
      actionBadge,
      isGodrollSuggest: false,
      isLockedWarning: false,
      sd,
      keptTags: tracker.keptTags,
      badRolls,
      lowRolls,
      goodRolls
    });
  }

  actionList.sort((a, b) => b.severity - a.severity || a.slotIdx - b.slotIdx);

  const remainingUnfilled = Object.values(remainingQuota).reduce((s, c) => s + c, 0);
  const storageTip = findBestStorageCoreForTargetPool(itemsArr, appState.locked_slots, targetBuildName);

  return {
    targetBuildName: spec.name,
    spec,
    targetSlots,
    slots: slotData,
    actionList,
    remainingQuota,
    remainingUnfilled,
    petWastedCount,
    storageTip
  };
}

function renderForgeAuditPanel(audit) {
  const panel = document.getElementById('forge-audit-panel');
  if (!panel) return;

  if (!audit) {
    activeAuditStorageTipCombo = null;
    panel.classList.add('hidden');
    panel.innerHTML = "";
    return;
  }

  panel.classList.remove('hidden');

  let storageTipHtml = "";
  if (audit.storageTip) {
    activeAuditStorageTipCombo = audit.storageTip.combo;
    const tip = audit.storageTip;
    const dpsSign = tip.dpsDiffPct >= 0 ? "+" : "";
    const reasonParts = [];
    if (tip.overflowReduced > 0) reasonParts.push(`resolves ${tip.overflowReduced} locked conflict`);
    if (tip.satGain > 0.05) reasonParts.push(`+${tip.satGain.toFixed(1)} target slots`);
    if (tip.wasteReduced > 0) reasonParts.push(`${tip.wasteReduced} fewer wasted pet roll${tip.wasteReduced > 1 ? 's' : ''}`);
    const lsNote = tip.isSafe ? `LS ${tip.ls.toFixed(1)}%` : `⚠️ LS ${tip.ls.toFixed(1)}%`;
    storageTipHtml = `
      <div class="forge-audit-storage-tip">
        <span>⚡ <b>Storage Tip:</b> A Mount &amp; Pet combo in Storage fits <b>${audit.targetBuildName}</b> better (${reasonParts.join(", ")} • ${dpsSign}${tip.dpsDiffPct.toFixed(1)}% DPS, ${lsNote}).</span>
        <button type="button" class="btn-audit-apply-storage" onclick="applyAuditStorageTip()">⚡ Apply Storage Core</button>
      </div>
    `;
  } else {
    activeAuditStorageTipCombo = null;
  }

  let bodyHtml = "";
  if (audit.actionList.length === 0) {
    bodyHtml = `<div class="forge-audit-perfect">✨ All 8 Forge slots match <b>${audit.targetBuildName}</b> at &ge;80% roll quality!</div>`;
  } else {
    let reforgeRank = 0;
    bodyHtml = `<div class="forge-audit-list">` + audit.actionList.map((item) => {
      const sd = item.sd;
      const isBadAction = item.severityClass === "sev-bad";
      const tagClass = item.isGodrollSuggest ? "tag-godroll" : (isBadAction ? "tag-replace" : "tag-upgrade");

      let currChips = "";
      if (sd.isEmpty || sd.rolls.length === 0) {
        currChips = `<span class="audit-chip chip-bad">No % stats</span>`;
      } else {
        currChips = sd.rolls.map(r => {
          const pctOfMax = Math.round(r.sat * 100);
          const cls = r.status === "good" ? "chip-good" : (r.status === "low" ? "chip-low" : "chip-bad");
          const suffix = r.status === "low"
            ? ` (${pctOfMax}%)`
            : (r.status === "bad" ? (r.reason === "excess" ? " excess" : "") : (item.isGodrollSuggest ? ` (${pctOfMax}%)` : ""));
          return `<span class="audit-chip ${cls}">${r.val}% ${formatAuditTagShort(r.tag)}${suffix}</span>`;
        }).join("");
      }

      if (item.isGodrollSuggest) {
        return `
          <div class="forge-audit-row sev-godroll" onclick="openCalibrationModal(${item.slotIdx})" title="Click to open Calibration for ${item.label}">
            <div class="forge-audit-row-top">
              <div class="forge-audit-slot-info">
                <span class="forge-audit-prio">💎</span>
                <span>${item.label}</span>
              </div>
              <div style="display:flex; align-items:center; gap:6px;">
                <span class="forge-audit-action-tag ${tagClass}">${item.actionBadge}</span>
                <button type="button" class="btn-audit-lock" onclick="event.stopPropagation(); toggleForgeSlotLock(${item.slotIdx})">🔒 Lock Slot</button>
              </div>
            </div>
            <div class="forge-audit-swap-line">
              ${currChips}
              <span class="forge-audit-arrow">➔</span>
              <span style="color:#7ef9df; font-size:0.74rem; font-weight:700;">Endgame Keeper (&ge;95% avg) — lock to subtract its 2 substats from your remaining Target Build pool!</span>
            </div>
          </div>
        `;
      }

      if (item.isLockedWarning) {
        return `
          <div class="forge-audit-row sev-bad" onclick="openCalibrationModal(${item.slotIdx})" title="Click to open Calibration for ${item.label}">
            <div class="forge-audit-row-top">
              <div class="forge-audit-slot-info">
                <span class="forge-audit-prio">🔒</span>
                <span>${item.label}</span>
              </div>
              <div style="display:flex; align-items:center; gap:6px;">
                <span class="forge-audit-action-tag tag-replace">${item.actionBadge}</span>
                <button type="button" class="btn-audit-lock" onclick="event.stopPropagation(); toggleForgeSlotLock(${item.slotIdx})">🔓 Unlock</button>
              </div>
            </div>
            <div class="forge-audit-swap-line">
              ${currChips}
              <span class="forge-audit-arrow">➔</span>
              <span style="color:#ff9f9f; font-size:0.74rem; font-weight:700;">This locked slot has off-build or excess stats for <b>${audit.targetBuildName}</b>. Unlock to include it in reforge planning.</span>
            </div>
          </div>
        `;
      }

      const targetChipsArr = [];
      if (sd.weaponMismatch && sd.expectedWeapon) {
        const expName = sd.expectedWeapon === "M" ? "⚔️ MELEE" : "🏹 RANGED";
        targetChipsArr.push(`<span class="audit-chip chip-target">${expName}</span>`);
      }

      for (const tTag of sd.assignedTargets) {
        const minGood = Number((MAX_ROLLS[tTag] * FORGE_AUDIT_GOOD_THRESHOLD).toFixed(1));
        targetChipsArr.push(`<span class="audit-chip chip-target">+ ${formatAuditTagShort(tTag)} (&ge;${minGood}%)</span>`);
      }

      for (const r of sd.rolls) {
        if (r.status === "good") {
          targetChipsArr.push(`<span class="audit-chip chip-good">${formatAuditTagShort(r.tag)}</span>`);
        } else if (r.status === "low") {
          const minGood = Number((MAX_ROLLS[r.tag] * FORGE_AUDIT_GOOD_THRESHOLD).toFixed(1));
          targetChipsArr.push(`<span class="audit-chip chip-low">${formatAuditTagShort(r.tag)} &ge;${minGood}%</span>`);
        }
      }

      if (targetChipsArr.length === 0 && sd.conflictTags.length > 0) {
        const cList = sd.conflictTags.map(formatAuditTagShort).join("/");
        targetChipsArr.push(`<span class="audit-chip chip-target">Any target stat (missing ${cList} already on slot)</span>`);
      } else if (targetChipsArr.length === 0) {
        targetChipsArr.push(`<span class="audit-chip chip-good">Target slots covered</span>`);
      }

      reforgeRank++;
      return `
        <div class="forge-audit-row ${item.severityClass}" onclick="openCalibrationModal(${item.slotIdx})" title="Click to open Calibration for ${item.label}">
          <div class="forge-audit-row-top">
            <div class="forge-audit-slot-info">
              <span class="forge-audit-prio">#${reforgeRank}</span>
              <span>${item.label}</span>
            </div>
            <span class="forge-audit-action-tag ${tagClass}">${item.actionBadge}</span>
          </div>
          <div class="forge-audit-swap-line">
            ${currChips}
            <span class="forge-audit-arrow">➔</span>
            <span style="color:#95a5a6; font-size:0.72rem; font-weight:700;">Look for:</span>
            ${targetChipsArr.join("")}
          </div>
        </div>
      `;
    }).join("") + `</div>`;
  }

  let noteHtml = "";
  if (audit.remainingUnfilled > 0) {
    const remParts = Object.entries(audit.remainingQuota)
      .filter(([, cnt]) => cnt > 0)
      .map(([tag, cnt]) => `${cnt}x ${formatAuditTagShort(tag)}`);
    if (remParts.length > 0) {
      noteHtml = `<div class="forge-audit-note">ℹ️ Remaining target stats not fittable in unlocked Forge slots alone (${remParts.join(", ")}) depend on Mount/Pet swaps or rearranging locked/duplicate stats across items.</div>`;
    }
  }

  panel.innerHTML = `
    <div class="forge-audit-header">
      <span class="forge-audit-title">🔍 Forge Reforge Guide — ${audit.targetBuildName}</span>
      <div class="forge-audit-legend">
        <span class="audit-leg-godroll">💎 &ge;95% Godroll</span>
        <span class="audit-leg-good">● &ge;80% Good</span>
        <span class="audit-leg-low">● &lt;80% Low Roll</span>
        <span class="audit-leg-bad">● Replace</span>
      </div>
    </div>
    ${storageTipHtml}
    ${bodyHtml}
    ${noteHtml}
  `;
}

function renderSlotButton(idx, slotAudit = null) {
  const btn = document.getElementById(`slot-btn-${idx}`);
  if (!btn) return;

  const raw = appState.items[idx];
  const isWeapon = (idx === 5);
  const isHybrid = (idx >= 8);
  const isLocked = !isHybrid && Boolean(appState.locked_slots && appState.locked_slots[idx]) && Boolean(raw);

  btn.classList.toggle('slot-locked', isLocked);
  btn.classList.toggle('slot-godroll', Boolean(slotAudit && slotAudit.isGodroll));

  let title = `S${idx + 1}`;
  if (isWeapon) title = "WEAPON";
  else if (idx === 8) title = "MOUNT";
  else if (idx === 9) title = "PET 1";
  else if (idx === 10) title = "PET 2";
  else if (idx === 11) title = "PET 3";

  if (!raw) {
    let emptyHint = "";
    if (slotAudit && slotAudit.assignedTargets.length > 0) {
      const lookStr = slotAudit.assignedTargets.map(formatAuditTagShort).join(", ");
      emptyHint = `<div class="slot-footer"><span class="slot-audit-hint hint-bad">➔ ${lookStr}</span></div>`;
    }
    btn.innerHTML = `<div class="slot-header"><span class="slot-title">${title}</span></div><div class="slot-empty">(EMPTY)</div>${emptyHint}`;
    btn.style.borderColor = '#2c3e50';
    btn.style.boxShadow = 'none';
    return;
  }

  const { rarity, weapon, cleanStr } = parseItemRarity(raw, isWeapon);
  let lines = "";

  if (isHybrid) {
    const meta = parseHybridMeta(raw);
    if (meta.level !== null) {
      const isMount = (idx === 8);
      const auto = computeHybridAutoBaseStats(isMount, meta.rarity || "Common", meta.level, meta.petType);
      const metaLabel = isMount ? `Lv.${meta.level}` : `Lv.${meta.level} • ${meta.petName || PET_TYPE_MULTIS[meta.petType].short}`;
      const hybridLines = [
        `<div class="slot-meta-tag" title="${metaLabel}">${metaLabel}</div>`,
        `<div class="slot-stat">${formatMetricValue(auto.baseHp)}h</div>`,
        `<div class="slot-stat">${formatMetricValue(auto.baseDmg)}d</div>`
      ];
      for (const sp of meta.substatParts) {
        hybridLines.push(`<div class="slot-stat">${formatDisplayToken(sp)}</div>`);
      }
      lines = hybridLines.join("");
    } else {
      const rawParts = cleanStr ? cleanStr.split(",").map(p => p.trim()).filter(Boolean) : [];
      lines = rawParts.map(rawPart => `<div class="slot-stat">${formatDisplayToken(rawPart)}</div>`).join("");
    }
  } else {
    const rawParts = cleanStr ? cleanStr.split(",").map(p => p.trim()).filter(Boolean) : [];
    let substatIdx = 0;
    lines = rawParts.map(rawPart => {
      const displayText = formatDisplayToken(rawPart);
      const m = rawPart.toLowerCase().match(/^([0-9.]+)([a-z]+)$/);
      let cls = "slot-stat";
      let inlineStyle = "";
      let tip = "";
      // Match against RAW token so flat DMG formatted as "1.3md" never collides with Melee DMG ("md")
      if (slotAudit && m && MAX_ROLLS[m[2]] !== undefined) {
        const rInfo = slotAudit.rolls[substatIdx++];
        if (rInfo) {
          const pct = Math.round(rInfo.sat * 100);
          if (rInfo.status === "good") {
            cls += " audit-good";
            inlineStyle = ` style="color:#2ecc71; background:rgba(46,204,113,0.18); border-left:3px solid #2ecc71; padding:1px 5px; border-radius:4px; font-weight:700;"`;
            tip = ` title="${pct}% of max ${STAT_NAMES[rInfo.tag]} — Keep"`;
          } else if (rInfo.status === "low") {
            cls += " audit-low";
            inlineStyle = ` style="color:#f1c40f; background:rgba(241,196,15,0.18); border-left:3px solid #f1c40f; padding:1px 5px; border-radius:4px; font-weight:700;"`;
            tip = ` title="${pct}% of max ${STAT_NAMES[rInfo.tag]} — Low roll (aim for ≥80%)"`;
          } else {
            cls += " audit-bad";
            inlineStyle = ` style="color:#ff6b6b; background:rgba(231,76,60,0.20); border-left:3px solid #e74c3c; padding:1px 5px; border-radius:4px; font-weight:700;"`;
            tip = ` title="${rInfo.reason === "excess" ? "Excess roll beyond Target Build cap" : "Off-build stat"} — Replace"`;
          }
        }
      }
      return `<div class="${cls}"${inlineStyle}${tip}>${displayText}</div>`;
    }).join("");
  }

  let auditHintHtml = "";
  if (slotAudit) {
    const hasBad = slotAudit.rolls.some(r => r.status === "bad");
    const hasLow = slotAudit.rolls.some(r => r.status === "low");
    if (slotAudit.isGodroll) {
      auditHintHtml = `<span class="slot-audit-hint hint-godroll" title="Combined substat roll avg: ${(slotAudit.avgSat * 100).toFixed(1)}%">💎 GODROLL</span>`;
    } else if (isLocked && (hasBad || slotAudit.weaponMismatch)) {
      auditHintHtml = `<span class="slot-audit-hint hint-bad">⚠ Off-build</span>`;
    } else if (isLocked) {
      auditHintHtml = `<span class="slot-audit-hint hint-locked">🔒 Locked</span>`;
    } else if (slotAudit.weaponMismatch && slotAudit.expectedWeapon) {
      auditHintHtml = `<span class="slot-audit-hint hint-bad">⚠ ${slotAudit.expectedWeapon === "M" ? "MELEE" : "RANGED"}</span>`;
    } else if ((hasBad || slotAudit.assignedTargets.length > 0) && slotAudit.assignedTargets.length > 0) {
      auditHintHtml = `<span class="slot-audit-hint hint-bad">➔ ${slotAudit.assignedTargets.map(formatAuditTagShort).join(", ")}</span>`;
    } else if (hasBad) {
      auditHintHtml = `<span class="slot-audit-hint hint-bad">✕ Replace</span>`;
    } else if (hasLow) {
      const lowTags = slotAudit.rolls.filter(r => r.status === "low").map(r => formatAuditTagShort(r.tag));
      auditHintHtml = `<span class="slot-audit-hint hint-low">▲ ${lowTags.join(", ")}</span>`;
    } else if (slotAudit.rolls.length >= 2) {
      auditHintHtml = `<span class="slot-audit-hint hint-good">✓ Good</span>`;
    }
  } else if (isLocked) {
    auditHintHtml = `<span class="slot-audit-hint hint-locked">Locked</span>`;
  }

  let footerHtml = "";
  if (!isHybrid) {
    const lockBtnHtml = `<button type="button" class="slot-lock-btn ${isLocked ? 'is-locked' : ''}" onclick="event.stopPropagation(); toggleForgeSlotLock(${idx})" title="${isLocked ? 'Unlock slot (stops reserving Target Build pool)' : 'Lock slot (subtracts substats from Remaining Target Pool)'}" aria-label="${isLocked ? 'Unlock' : 'Lock'} ${title}">${isLocked ? '🔒' : '🔓'}</button>`;
    const hasHint = Boolean(auditHintHtml);
    footerHtml = `<div class="slot-footer${hasHint ? '' : ' no-divider'}">${auditHintHtml}${lockBtnHtml}</div>`;
  }

  const raritiesMap = isHybrid ? PET_RARITIES : ITEM_RARITIES;
  const rCfg = rarity && raritiesMap[rarity] ? raritiesMap[rarity] : (rarity && ALL_RARITIES_MAP[rarity.toLowerCase()] ? ALL_RARITIES_MAP[rarity.toLowerCase()] : null);

  let badge = "";
  let border = isWeapon ? '#e74c3c' : '#3498db';
  let glow = 'none';

  if (rCfg) {
    border = rCfg.border;
    glow = `0 0 12px ${rCfg.border}55`;
    badge = `<span class="rarity-badge" style="background:${rCfg.color}; color:#121217;">${rCfg.name.toUpperCase()}</span>`;
  }

  if (isWeapon && weapon) {
    const wpColor = weapon === 'M' ? '#e74c3c' : '#3498db';
    const wpBadge = `<span class="weapon-flag-badge" style="background:${wpColor}; color:#fff;">${weapon}</span>`;
    badge = `${wpBadge} ${badge}`;
  }

  if (slotAudit && slotAudit.isGodroll) {
    glow = `0 0 14px rgba(26, 188, 156, 0.55)`;
  }

  btn.style.borderColor = border;
  btn.style.boxShadow = glow;
  btn.innerHTML = `
    <div class="slot-header">
      <span class="slot-title">${title}</span>
      <div class="slot-badges">${badge}</div>
    </div>
    <div class="slot-body">${lines}</div>
    ${footerHtml}
  `;
}

// --- Modals & Calibration Logic ---

let currentCalibrationSlot = null;
let currentStorageItem = null;

const SUBSTAT_OPTION_ORDER = [
  'cc', 'cd', 'as', 'md', 'rd', 'dmg', 'sd', 'dc', 'ls', 'bc', 'hr', 'scd', 'hp'
];

function populateSubstatSelects(prefix) {
  const optsHtml = `<option value="">— None —</option>` + SUBSTAT_OPTION_ORDER.map(tag => {
    return `<option value="${tag}">${STAT_NAMES[tag]}</option>`;
  }).join("");
  for (const idx of [1, 2]) {
    const sel = document.getElementById(`sel-${prefix}-sub-${idx}`);
    if (sel && sel.options.length < SUBSTAT_OPTION_ORDER.length + 1) {
      sel.innerHTML = optsHtml;
    }
  }
}

function syncSubstatPairControls(prefix) {
  const sel1 = document.getElementById(`sel-${prefix}-sub-1`);
  const sel2 = document.getElementById(`sel-${prefix}-sub-2`);
  const inp1 = document.getElementById(`inp-${prefix}-sub-1`);
  const inp2 = document.getElementById(`inp-${prefix}-sub-2`);
  if (!sel1 || !sel2 || !inp1 || !inp2) return;

  const v1 = sel1.value;
  const v2 = sel2.value;

  Array.from(sel1.options).forEach(opt => {
    opt.disabled = !!(opt.value && opt.value === v2 && opt.value !== v1);
  });
  Array.from(sel2.options).forEach(opt => {
    opt.disabled = !!(opt.value && opt.value === v1 && opt.value !== v2);
  });

  if (!v1) {
    inp1.value = "";
    inp1.disabled = true;
  } else {
    inp1.disabled = false;
  }

  if (!v2) {
    inp2.value = "";
    inp2.disabled = true;
  } else {
    inp2.disabled = false;
  }
}

function bindSubstatPairListeners(prefix) {
  populateSubstatSelects(prefix);
  for (const idx of [1, 2]) {
    const sel = document.getElementById(`sel-${prefix}-sub-${idx}`);
    if (sel && sel.dataset.bound !== '1') {
      sel.dataset.bound = '1';
      sel.addEventListener('change', () => syncSubstatPairControls(prefix));
    }
  }
  syncSubstatPairControls(prefix);
}

function setSubstatPairFromCleanStr(prefix, cleanStr) {
  bindSubstatPairListeners(prefix);
  const sel1 = document.getElementById(`sel-${prefix}-sub-1`);
  const sel2 = document.getElementById(`sel-${prefix}-sub-2`);
  const inp1 = document.getElementById(`inp-${prefix}-sub-1`);
  const inp2 = document.getElementById(`inp-${prefix}-sub-2`);

  if (sel1) sel1.value = "";
  if (sel2) sel2.value = "";
  if (inp1) inp1.value = "";
  if (inp2) inp2.value = "";

  const found = [];
  const seen = new Set();
  if (cleanStr) {
    const parts = cleanStr.split(",").map(p => p.trim());
    for (const p of parts) {
      const m = p.toLowerCase().match(/^([0-9.]+)([a-z]+)$/);
      if (!m) continue;
      const val = parseFloat(m[1]);
      const tag = m[2];
      if (STAT_NAMES[tag] !== undefined && !seen.has(tag)) {
        seen.add(tag);
        found.push({ tag, val });
        if (found.length >= 2) break;
      }
    }
  }

  if (found[0] && sel1 && inp1) {
    sel1.value = found[0].tag;
    inp1.value = String(found[0].val);
  }
  if (found[1] && sel2 && inp2) {
    sel2.value = found[1].tag;
    inp2.value = String(found[1].val);
  }
  syncSubstatPairControls(prefix);
}

function readSubstatPairTokens(prefix) {
  const tokens = [];
  const seen = new Set();
  for (const idx of [1, 2]) {
    const sel = document.getElementById(`sel-${prefix}-sub-${idx}`);
    const inp = document.getElementById(`inp-${prefix}-sub-${idx}`);
    if (!sel || !inp) continue;
    const tag = sel.value;
    if (!tag || STAT_NAMES[tag] === undefined || seen.has(tag)) continue;
    const v = parseFloat(String(inp.value).replace(',', '.'));
    if (!isNaN(v) && v > 0) {
      seen.add(tag);
      tokens.push(`${v}${tag}`);
    }
  }
  return tokens;
}

function buildHybridAutoPreviewHtml(isMount, rarity, levelVal, petSelection, isLegacyWarning = false) {
  const lvlRaw = parseInt(levelVal, 10);
  const lvl = isNaN(lvlRaw) ? 1 : Math.max(1, Math.min(100, lvlRaw));
  const resolved = isMount ? { petName: null, petType: "Balanced" } : resolvePetSelection(petSelection, rarity || "Common");
  const auto = computeHybridAutoBaseStats(isMount, rarity || "Common", lvl, resolved.petType);
  const petDisplay = resolved.petName
    ? `${resolved.petName} [${auto.typeMulti.label}: ${auto.typeMulti.dmg.toFixed(1)}x DMG / ${auto.typeMulti.hp.toFixed(1)}x HP]`
    : `${auto.typeMulti.label} (${auto.typeMulti.dmg.toFixed(1)}x DMG / ${auto.typeMulti.hp.toFixed(1)}x HP)`;
  const typeText = !isMount ? `${petDisplay} • ` : "";
  const persHp = auto.persHpPct.toFixed(0);
  const persDmg = auto.persDmgPct.toFixed(0);
  const clanHp = auto.clanHpPct.toFixed(0);
  const clanDmg = auto.clanDmgPct.toFixed(0);
  const ascLabel = auto.ascLvl > 0
    ? `ASC ${auto.ascLvl} (${auto.ascMult.toLocaleString('en-US')}x)`
    : `ASC 0 (1x)`;
  const legacyNote = isLegacyWarning
    ? `<div class="auto-preview-sub" style="color:#f1c40f; margin-top:4px;">ℹ️ Legacy flat HP/DMG item detected — set Level (1–100) and Save to migrate to auto-scaling.</div>`
    : "";

  return `
    <div class="auto-preview-main">⚡ Auto Base Stats: ${formatMetricValue(auto.baseHp)} HP | ${formatMetricValue(auto.baseDmg)} DMG</div>
    <div class="auto-preview-sub">
      Lv.${lvl} • ${typeText}Tech: (+${persHp}% / +${persDmg}%) × Clan: (+${clanHp}% / +${clanDmg}%) • ${ascLabel}
    </div>
    ${legacyNote}
  `;
}

let calibHybridLegacyFlag = false;

function updateCalibAutoStatsPreview() {
  if (currentCalibrationSlot === null || currentCalibrationSlot < 8) return;
  const previewEl = document.getElementById('calib-auto-stats-preview');
  if (!previewEl) return;
  const isMount = (currentCalibrationSlot === 8);
  const rarity = document.getElementById('calib-rarity-select').value || "Common";
  const lvlInp = document.getElementById('inp-calib-lvl');
  const petTypeSel = document.getElementById('sel-calib-pet-type');
  const lvlStr = lvlInp ? lvlInp.value.trim() : "";

  if (lvlStr === "") {
    previewEl.classList.remove('is-legacy-warn');
    previewEl.innerHTML = `<div class="auto-preview-sub">Slot cleared — enter Level (1–100) to calculate stats, or click <b>Save to Build</b> to leave empty.</div>`;
    return;
  }

  previewEl.classList.toggle('is-legacy-warn', calibHybridLegacyFlag);
  previewEl.innerHTML = buildHybridAutoPreviewHtml(
    isMount,
    rarity,
    lvlStr,
    petTypeSel ? petTypeSel.value : "",
    calibHybridLegacyFlag
  );
}

function clearCalibrationForm() {
  const inpH = document.getElementById('inp-calib-h');
  const inpD = document.getElementById('inp-calib-d');
  const inpLvl = document.getElementById('inp-calib-lvl');
  const selPetType = document.getElementById('sel-calib-pet-type');
  if (inpH) inpH.value = "";
  if (inpD) inpD.value = "";
  if (inpLvl) inpLvl.value = "";
  if (selPetType && currentCalibrationSlot !== null && currentCalibrationSlot >= 9) {
    const rarity = document.getElementById('calib-rarity-select').value || "Common";
    populatePetSelectForRarity(selPetType, rarity, "");
  }
  calibHybridLegacyFlag = false;
  const sel1 = document.getElementById('sel-calib-sub-1');
  const sel2 = document.getElementById('sel-calib-sub-2');
  const inp1 = document.getElementById('inp-calib-sub-1');
  const inp2 = document.getElementById('inp-calib-sub-2');
  if (sel1) sel1.value = "";
  if (sel2) sel2.value = "";
  if (inp1) inp1.value = "";
  if (inp2) inp2.value = "";
  syncSubstatPairControls('calib');
  if (currentCalibrationSlot !== null && currentCalibrationSlot >= 8) {
    updateCalibAutoStatsPreview();
  }
  const simRes = document.getElementById('sim-swap-result');
  if (simRes) simRes.innerHTML = "";
}

function openCalibrationModal(idx) {
  currentCalibrationSlot = idx;
  const modal = document.getElementById('calibration-modal');
  const isWeapon = (idx === 5);
  const isHybrid = (idx >= 8);
  const isMount = (idx === 8);
  const isForgeHpSlot = !isHybrid && FORGE_HP_ONLY_SLOTS.has(idx);

  let title = `Slot ${idx + 1}`;
  if (isWeapon) title = "Slot 6 (WEAPON)";
  else if (isMount) title = "MOUNT Slot";
  else if (idx >= 9) title = `PET ${idx - 8} Slot`;
  document.getElementById('calib-modal-title').textContent = `Calibration - ${title}`;

  // Weapon controls
  const wpSection = document.getElementById('calib-weapon-toggle');
  wpSection.classList.toggle('hidden', !isWeapon);

  // Toggle Forge Base HP (Slots 1,2,7,8) / Base DMG (Slots 3,4,5,6) vs Mount/Pet Level+Pet controls
  const forgeBaseGroup = document.getElementById('calib-forge-base-inputs');
  const hpGroup = document.getElementById('calib-hp-group');
  const dmgGroup = document.getElementById('calib-dmg-group');
  const hybridLvlGroup = document.getElementById('calib-hybrid-level-inputs');
  const hybridGrid = document.getElementById('calib-hybrid-inputs-grid');
  const petTypeGroup = document.getElementById('calib-pet-type-group');
  if (forgeBaseGroup) forgeBaseGroup.classList.toggle('hidden', isHybrid);
  if (hpGroup) hpGroup.classList.toggle('hidden', isHybrid || !isForgeHpSlot);
  if (dmgGroup) dmgGroup.classList.toggle('hidden', isHybrid || isForgeHpSlot);
  if (hybridLvlGroup) hybridLvlGroup.classList.toggle('hidden', !isHybrid);
  if (hybridGrid) hybridGrid.classList.toggle('single-col', isMount);
  if (petTypeGroup) petTypeGroup.classList.toggle('hidden', isMount);

  // Parse existing data
  const raw = appState.items[idx] || "";
  const { rarity: loadedRarity, weapon: loadedWeapon, cleanStr } = parseItemRarity(raw, isWeapon);

  // Populate Rarity options
  const raritySelect = document.getElementById('calib-rarity-select');
  const raritiesObj = isHybrid ? PET_RARITIES : ITEM_RARITIES;

  let optionsHtml = "";
  if (!isHybrid) {
    optionsHtml += `<option value="None" style="color:#7f8c8d;">(None)</option>`;
  }
  optionsHtml += Object.keys(raritiesObj).map(rName => {
    const cfg = raritiesObj[rName];
    return `<option value="${rName}" style="color:${cfg.color}; font-weight:bold;">${rName}</option>`;
  }).join("");

  raritySelect.innerHTML = optionsHtml;
  raritySelect.value = (loadedRarity && raritiesObj[loadedRarity])
    ? loadedRarity
    : (isHybrid ? "Common" : Object.keys(ITEM_RARITIES)[0]);

  setWeaponButtonActive(loadedWeapon || "R");

  // Reset Base HP & Base DMG fields
  document.getElementById('inp-calib-h').value = "";
  document.getElementById('inp-calib-d').value = "";
  calibHybridLegacyFlag = false;

  if (isHybrid) {
    const meta = parseHybridMeta(raw);
    const inpLvl = document.getElementById('inp-calib-lvl');
    const selPetType = document.getElementById('sel-calib-pet-type');
    if (meta.level !== null) {
      if (inpLvl) inpLvl.value = String(meta.level);
      if (!isMount && selPetType) {
        populatePetSelectForRarity(selPetType, raritySelect.value, meta.petName || meta.petType);
      }
    } else {
      if (inpLvl) inpLvl.value = "1";
      if (!isMount && selPetType) {
        populatePetSelectForRarity(selPetType, raritySelect.value, meta.petName || meta.petType);
      }
      if (raw && meta.hasLegacyBase) calibHybridLegacyFlag = true;
    }
    updateCalibAutoStatsPreview();
  } else {
    // Populate Base HP (Slots 1,2,7,8) or Base DMG (Slots 3,4,5,6)
    const parts = cleanStr.split(",").map(p => p.trim());
    for (const p of parts) {
      const m = p.toLowerCase().match(/^([0-9.]+)([a-z]+)$/);
      if (m) {
        const val = parseFloat(m[1]);
        const tag = m[2];
        if (isForgeHpSlot && ['h', 'kh', 'mh', 'bh', 'th'].includes(tag)) {
          const mult = tag === 'th' ? 1e12 : (tag === 'bh' ? 1e9 : (tag === 'mh' ? 1e6 : (tag === 'kh' ? 1e3 : 1.0)));
          document.getElementById('inp-calib-h').value = formatMetricValue(val * mult);
        } else if (!isForgeHpSlot && ['d', 'kd', 'bd', 'td'].includes(tag)) {
          const mult = tag === 'td' ? 1e12 : (tag === 'bd' ? 1e9 : (tag === 'kd' ? 1e3 : 1.0));
          document.getElementById('inp-calib-d').value = formatMetricValue(val * mult);
        }
      }
    }
  }

  // Populate Substat 1 & 2 dropdowns + values
  setSubstatPairFromCleanStr('calib', cleanStr);

  document.getElementById('sim-swap-result').innerHTML = "";
  modal.classList.remove('hidden');
}

function setWeaponButtonActive(type) {
  const btnM = document.getElementById('btn-wp-m');
  const btnR = document.getElementById('btn-wp-r');
  if (type === 'M') {
    btnM.classList.add('active-melee');
    btnR.classList.remove('active-ranged');
  } else {
    btnR.classList.add('active-ranged');
    btnM.classList.remove('active-melee');
  }
}

function constructItemStringFromCalibrationForm(isWeapon, isHybrid) {
  const substatTokens = readSubstatPairTokens('calib');

  if (isHybrid) {
    const isMount = (currentCalibrationSlot === 8);
    const inpLvl = document.getElementById('inp-calib-lvl');
    const lvlStr = inpLvl ? inpLvl.value.trim() : "";
    if (!lvlStr && substatTokens.length === 0) {
      return "";
    }
    const lvl = Math.max(1, Math.min(100, parseInt(lvlStr, 10) || 1));
    const rarity = document.getElementById('calib-rarity-select').value || "Common";
    const parts = [rarity];
    if (!isMount) {
      const petTypeSel = document.getElementById('sel-calib-pet-type');
      const resolved = resolvePetSelection(petTypeSel ? petTypeSel.value : "", rarity);
      parts.push(resolved.petName || resolved.petType);
    }
    parts.push(`Lv${lvl}`);
    parts.push(...substatTokens);
    return parts.join(", ");
  }

  const isForgeHpSlot = FORGE_HP_ONLY_SLOTS.has(currentCalibrationSlot);
  const hVal = isForgeHpSlot ? parseMetricValue(document.getElementById('inp-calib-h').value) : 0;
  const dVal = !isForgeHpSlot ? parseMetricValue(document.getElementById('inp-calib-d').value) : 0;

  if (hVal <= 0 && dVal <= 0 && substatTokens.length === 0) {
    return "";
  }

  const parts = [];
  if (isWeapon) {
    const isMelee = document.getElementById('btn-wp-m').classList.contains('active-melee');
    parts.push(isMelee ? "M" : "R");
  }

  const rarity = document.getElementById('calib-rarity-select').value;
  if (rarity && rarity !== "None") {
    parts.push(rarity);
  }

  if (isForgeHpSlot && hVal > 0) parts.push(`${Math.round(hVal)}h`);
  if (!isForgeHpSlot && dVal > 0) parts.push(`${Math.round(dVal)}d`);
  parts.push(...substatTokens);

  return parts.join(", ");
}

function hasRequiredStorageSwaps(combo, currentSlot) {
  if (!combo || combo.length < 4) return false;
  const currentMount = appState.items[8] || "";
  const winningMount = combo[0] || "";
  if (currentMount !== winningMount && currentSlot !== 8) return true;

  const currPets = [appState.items[9] || "", appState.items[10] || "", appState.items[11] || ""].sort();
  const winPets = [combo[1] || "", combo[2] || "", combo[3] || ""].sort();
  for (let i = 0; i < 3; i++) {
    if (currPets[i] !== winPets[i]) return true;
  }
  return false;
}

function generateBuildSwapsHtml(combo, currentSlot) {
  const currentMount = appState.items[8] || "";
  const winningMount = combo[0] || "";
  let mountChanged = (currentMount !== winningMount && currentSlot !== 8);

  const currPets = [appState.items[9] || "", appState.items[10] || "", appState.items[11] || ""];
  const winningPets = [combo[1] || "", combo[2] || "", combo[3] || ""];

  // Pair up swapped pets
  const remainingWinning = [...winningPets];
  const retainedCurr = [];
  for (const cp of currPets) {
    const idx = remainingWinning.indexOf(cp);
    if (idx !== -1) {
      retainedCurr.push(cp);
      remainingWinning.splice(idx, 1);
    }
  }
  const removedPets = currPets.filter(cp => !retainedCurr.includes(cp));
  const addedPets = remainingWinning;

  let swapsHtml = "";
  let hasSwaps = false;

  if (mountChanged) {
    hasSwaps = true;
    swapsHtml += `
      <div class="swap-item">
        <span class="swap-type">Mount</span>
        <span class="swap-old">${formatItemSummary(currentMount, true)}</span>
        <span class="swap-arrow">➔</span>
        <span class="swap-new">${formatItemSummary(winningMount, true)}</span>
      </div>
    `;
  }

  if (addedPets.length > 0) {
    hasSwaps = true;
    for (let i = 0; i < addedPets.length; i++) {
      const oldP = removedPets[i] || "(Empty)";
      const newP = addedPets[i];
      swapsHtml += `
        <div class="swap-item">
          <span class="swap-type">Pet</span>
          <span class="swap-old">${formatItemSummary(oldP, false)}</span>
          <span class="swap-arrow">➔</span>
          <span class="swap-new">${formatItemSummary(newP, false)}</span>
        </div>
      `;
    }
  }

  return hasSwaps ? `
    <div class="swaps-section">
      <div class="swaps-title">⚡ REQUIRED STORAGE SWAPS:</div>
      ${swapsHtml}
    </div>
  ` : `
    <div class="swaps-section">
      <div class="swaps-none">✨ No pet or mount swaps required — your currently equipped loadout is already optimal!</div>
    </div>
  `;
}

/**
 * Long-Term Forge Godroll Evaluator (Slots 1-8):
 * - Requires 2 matching substats from the Target Build's Remaining Pool (after Pets + other Locked Forge items),
 *   with combined average >= 95% (automatically guarantees both rolls >= 90%).
 * - Strictly rejects lower Rarity or Base HP/DMG drops > 15% vs current slot item.
 * - Ignores temporary overload/underload caused by other unlocked Forge slots.
 * - Uses StorageSim fallback if equipped pets currently fill the quota but Storage pets can free it cleanly.
 * - Performs No-Duplicate Deadlock Check & identifies unlocked Forge slots freed by this item.
 */
function evaluateForgeGodrollCandidate(slotIdx, testItemStr, simContext) {
  if (slotIdx < 0 || slotIdx >= 8) return { status: "none" };
  const spec = TARGET_BUILD_SPECS[appState.target_build] || TARGET_BUILD_SPECS["Ranged Flex (Mira/Lora)"];
  const cand = parseForgeItemMetrics(testItemStr, slotIdx === 5);
  const curr = parseForgeItemMetrics(appState.items[slotIdx] || "", slotIdx === 5);

  if (cand.isEmpty || cand.rolls.length < 2) return { status: "none" };
  const avgSat = (cand.rolls[0].sat + cand.rolls[1].sat) / 2.0;
  if (avgSat < FORGE_GODROLL_THRESHOLD - 1e-6) return { status: "none" };

  // Check if both stats exist in at least one variant of the selected Target Build
  const variants = spec.variants && spec.variants.length > 0 ? spec.variants : [spec.slots];
  const allowedTags = new Set();
  for (const v of variants) {
    for (const t in v) allowedTags.add(t);
  }
  const bothTagsInBuild = cand.rolls.every(r => allowedTags.has(r.tag));
  if (!bothTagsInBuild) return { status: "none" };

  // Weapon type mismatch gate (Slot 6)
  if (slotIdx === 5 && spec.weapon && cand.weapon && cand.weapon !== spec.weapon) {
    const expName = spec.weapon === "M" ? "MELEE [M]" : "RANGED [R]";
    return {
      status: "rejected",
      avgSat,
      cand,
      reason: `Substats average ${(avgSat * 100).toFixed(1)}%, but weapon type does not match ${spec.name} (requires ${expName}).`
    };
  }

  // Strict Rarity Gate: NEVER downgrade Rarity for better substats
  if (!curr.isEmpty && curr.rarityIdx >= 0 && cand.rarityIdx >= 0 && cand.rarityIdx < curr.rarityIdx) {
    return {
      status: "rejected",
      avgSat,
      cand,
      reason: `Substats average ${(avgSat * 100).toFixed(1)}%, but rejected for Lock due to lower Rarity (${cand.rarity} vs current ${curr.rarity}).`
    };
  }

  // Strict Base HP / Base DMG Gate: reject drops > 15% vs current slot item
  if (!curr.isEmpty && curr.baseHp > 0 && cand.baseHp < curr.baseHp * (1.0 - FORGE_BASE_DROP_MAX_PCT - 1e-6)) {
    const dropPct = ((curr.baseHp - cand.baseHp) / curr.baseHp) * 100.0;
    return {
      status: "rejected",
      avgSat,
      cand,
      reason: `Substats average ${(avgSat * 100).toFixed(1)}%, but rejected for Lock due to Base HP drop of -${dropPct.toFixed(1)}% (max allowed: 15%).`
    };
  }
  if (!curr.isEmpty && curr.baseDmg > 0 && cand.baseDmg < curr.baseDmg * (1.0 - FORGE_BASE_DROP_MAX_PCT - 1e-6)) {
    const dropPct = ((curr.baseDmg - cand.baseDmg) / curr.baseDmg) * 100.0;
    return {
      status: "rejected",
      avgSat,
      cand,
      reason: `Substats average ${(avgSat * 100).toFixed(1)}%, but rejected for Lock due to Base DMG drop of -${dropPct.toFixed(1)}% (max allowed: 15%).`
    };
  }

  // Pool Fit Check 1: Equipped Mount & Pets + other Locked Forge items
  const poolEq = selectBestTargetVariantForPool(appState.items, appState.locked_slots, appState.target_build, {
    excludeForgeSlot: slotIdx,
    candidateRolls: cand.rolls
  });

  let usedPool = null;
  let storagePoolSwap = null;

  if (poolEq.candidateFits) {
    usedPool = poolEq;
  } else {
    // Pool Fit Check 2: StorageSim fallback — can a Storage Mount+Pets combo free the quota cleanly?
    const poolNoPets = selectBestTargetVariantForPool(appState.items, appState.locked_slots, appState.target_build, {
      excludeForgeSlot: slotIdx,
      overridePetCombo: ["", "", "", ""],
      candidateRolls: cand.rolls
    });
    if (poolNoPets.candidateFits) {
      const compatStorage = findBestStorageCoreForTargetPool(appState.items, appState.locked_slots, appState.target_build, slotIdx, cand);
      if (compatStorage) {
        usedPool = compatStorage.pool;
        storagePoolSwap = compatStorage;
      }
    }
  }

  if (!usedPool) {
    const fullTags = cand.rolls
      .filter(r => (poolEq.remainingAfterLocked[r.tag] || 0) <= 0)
      .map(r => formatAuditTagShort(r.tag));
    const tagList = fullTags.length > 0 ? fullTags.join(" & ") : cand.rolls.map(r => formatAuditTagShort(r.tag)).join(" & ");
    return {
      status: "quota_full",
      avgSat,
      cand,
      reason: `Substats average ${(avgSat * 100).toFixed(1)}%, but ${tagList} quota for ${spec.name} is already filled by your Mount/Pets & other Locked Forge slots.`
    };
  }

  // If this slot is ALREADY locked, compare New vs Current Locked item
  const isSlotCurrentlyLocked = Boolean(appState.locked_slots[slotIdx]) && !curr.isEmpty;
  let isUpgradeOverLocked = false;
  if (isSlotCurrentlyLocked) {
    const currAvgSat = curr.rolls.length === 2 ? (curr.rolls[0].sat + curr.rolls[1].sat) / 2.0 : 0.0;
    const currWeaponOk = !(slotIdx === 5 && spec.weapon && curr.weapon && curr.weapon !== spec.weapon);
    const remTestCurr = { ...usedPool.remainingAfterLocked };
    let currFits = curr.rolls.length === 2;
    if (currFits) {
      for (const r of curr.rolls) {
        if ((remTestCurr[r.tag] || 0) > 0) remTestCurr[r.tag]--;
        else { currFits = false; break; }
      }
    }
    const currValidGodroll = currWeaponOk && currFits && currAvgSat >= (FORGE_GODROLL_THRESHOLD - 1e-6);
    if (currValidGodroll) {
      const higherRarity = cand.rarityIdx > curr.rarityIdx;
      const higherRolls = (cand.rarityIdx === curr.rarityIdx || cand.rarityIdx < 0 || curr.rarityIdx < 0) && avgSat > currAvgSat + 0.002;
      const tieBetterBase = Math.abs(avgSat - currAvgSat) <= 0.002 && (cand.baseDmg > curr.baseDmg || cand.baseHp > curr.baseHp);
      if (higherRarity || higherRolls || tieBetterBase) {
        isUpgradeOverLocked = true;
      } else {
        return {
          status: "locked_keep_current",
          avgSat,
          currAvgSat,
          cand,
          reason: `Current locked ${getForgeSlotLabel(slotIdx)} is already equal or stronger (${(currAvgSat * 100).toFixed(1)}% vs new ${(avgSat * 100).toFixed(1)}%). Keep your current locked piece.`
        };
      }
    } else {
      isUpgradeOverLocked = true;
    }
  }

  // Deadlock / Feasibility Check & Unlock Insight
  const deadlocks = checkForgeDeadlockOnLock(usedPool.remainingAfterLocked, usedPool.remainingAfterCandidate, usedPool.freeForgeSlots);
  const freedSlots = findUnlockedSlotsFreedByCandidate(slotIdx, cand.rolls);

  // Pick the combat loadout to pair with the Lock action
  let combatCand = null;
  if (storagePoolSwap) {
    combatCand = storagePoolSwap;
  } else {
    // Prefer best immediate Safe combo if it STILL preserves pool fit, else best Risk, else initial equipped pets
    const preferredOrder = [simContext.bestSafe, simContext.bestRisk, simContext.initialCand].filter(Boolean);
    for (const c of preferredOrder) {
      const checkP = selectBestTargetVariantForPool(appState.items, appState.locked_slots, appState.target_build, {
        excludeForgeSlot: slotIdx,
        overridePetCombo: c.combo,
        candidateRolls: cand.rolls
      });
      if (checkP.candidateFits) {
        combatCand = c;
        usedPool = checkP;
        break;
      }
    }
    if (!combatCand) combatCand = simContext.initialCand;
  }

  return {
    status: "godroll",
    spec,
    cand,
    avgSat,
    usedPool,
    storagePoolSwap,
    combatCand,
    deadlocks,
    freedSlots,
    isUpgradeOverLocked
  };
}

function renderGodrollSectionHtml(godrollEval, currDps, currHps, slotIdx) {
  if (!godrollEval || godrollEval.status === "none") return "";

  if (godrollEval.status === "rejected" || godrollEval.status === "quota_full") {
    return `
      <div class="godroll-reject-note">
        <b>ℹ️ Long-Term Godroll Check:</b> ${godrollEval.reason}
      </div>
    `;
  }

  if (godrollEval.status === "locked_keep_current") {
    return `
      <div class="godroll-reject-note is-locked-keep">
        <b>🔒 Locked Slot Protection:</b> ${godrollEval.reason}
      </div>
    `;
  }

  // status === "godroll"
  const c = godrollEval.combatCand;
  const dpsDiff = currDps > 0 ? ((c.dps / currDps) - 1.0) * 100.0 : 0.0;
  const dpsSign = dpsDiff >= 0 ? "+" : "";
  const rollBreakdown = godrollEval.cand.rolls
    .map(r => `${r.val}% ${formatAuditTagShort(r.tag)} (${(r.sat * 100).toFixed(1)}%)`)
    .join(" + ");

  const remAfter = godrollEval.usedPool.remainingAfterCandidate || {};
  const remList = Object.keys(remAfter)
    .filter(t => remAfter[t] > 0)
    .sort((a, b) => remAfter[b] - remAfter[a])
    .map(t => `${remAfter[t]}x ${formatAuditTagShort(t)}`);

  const poolAfterText = remList.length > 0
    ? `Remaining pool after locking ${getForgeSlotLabel(slotIdx)}: <b>${remList.join(", ")}</b>`
    : `✨ Locking ${getForgeSlotLabel(slotIdx)} completes your entire 24-slot Target Build pool!`;

  const freedHtml = godrollEval.freedSlots.length > 0
    ? `<div>🔓 <b>Opens Swap Freedom:</b> Frees unlocked ${godrollEval.freedSlots.map(f => `<b>${f.label}</b> (${f.val}% ${formatAuditTagShort(f.tag)})`).join(", ")} to be rolled into other missing stats.</div>`
    : "";

  const storagePoolNote = godrollEval.storagePoolSwap
    ? `<div>⚡ <b>Storage Pool Synergy:</b> Swapping Storage Mount/Pets frees the Target Build quota cleanly for this Godroll!</div>`
    : "";

  const deadlockHtml = godrollEval.deadlocks.length > 0
    ? `<div class="godroll-deadlock-banner">⚠️ DEADLOCK WARNING: Locking this item leaves ${godrollEval.deadlocks.map(d => `<b>${d.needed}x ${formatAuditTagShort(d.tag)}</b> needed across only <b>${d.freeSlots}</b> free Forge slot(s)`).join(", ")} (max 1 per item). You will need those stats on Mount/Pets!</div>`
    : "";

  const lsWarnHtml = c.ls < 30.0
    ? `<div class="risk-warning-banner">⚠️ TEMPORARY LIFESTEAL BELOW 30% (${c.ls.toFixed(1)}%) — SHORT-TERM DROP FOR ENDGAME GODROLL</div>`
    : "";

  const swapsNeeded = hasRequiredStorageSwaps(c.combo, slotIdx);
  const swapsHtml = swapsNeeded ? generateBuildSwapsHtml(c.combo, slotIdx) : "";
  const titleText = godrollEval.isUpgradeOverLocked
    ? `💎 GODROLL UPGRADE — REPLACE LOCK (${(godrollEval.avgSat * 100).toFixed(1)}% AVG)`
    : (dpsDiff >= 0
      ? `💎 GODROLL UPGRADE — TAKE & LOCK (${(godrollEval.avgSat * 100).toFixed(1)}% AVG)`
      : `💎 LONG-TERM GODROLL — CONSIDER LOCKING (${(godrollEval.avgSat * 100).toFixed(1)}% AVG)`);

  const btnText = swapsNeeded
    ? `🔒 Equip, Apply Swaps & Lock ${getForgeSlotLabel(slotIdx)}`
    : `🔒 Equip & Lock ${getForgeSlotLabel(slotIdx)}`;

  return `
    <div class="sim-verdict-card verdict-godroll">
      <div class="verdict-header">
        <span class="verdict-badge godroll">${titleText}</span>
        <span class="verdict-diff" style="color:${dpsDiff >= 0 ? '#2ecc71' : '#f39c12'};">${dpsSign}${dpsDiff.toFixed(1)}% DPS now</span>
      </div>
      <div class="verdict-stats">
        <div><strong>Endgame Rolls:</strong> ${rollBreakdown} &rarr; <b>${(godrollEval.avgSat * 100).toFixed(1)}% Avg</b></div>
        <div><strong>Immediate Impact:</strong> ${formatCombatNumber(c.dps, 1)} DPS (${dpsSign}${dpsDiff.toFixed(1)}%) | Mult: ${c.mult.toFixed(2)}x | LS: ${c.ls.toFixed(1)}% | Match: ${c.matchPct.toFixed(1)}%</div>
      </div>
      <div class="godroll-insight-box">
        <div>🎯 ${poolAfterText}</div>
        ${freedHtml}
        ${storagePoolNote}
      </div>
      ${deadlockHtml}
      ${lsWarnHtml}
      ${swapsHtml}
      <button id="btn-apply-godroll-lock" class="btn-godroll-lock btn-apply-all">${btnText}</button>
    </div>
  `;
}

function runUnifiedSwapSimulation() {
  const isWeapon = (currentCalibrationSlot === 5);
  const isHybrid = (currentCalibrationSlot >= 8);
  const testItemStr = constructItemStringFromCalibrationForm(isWeapon, isHybrid);

  // 1. Current Baseline stats
  const currCore = computeCoreStats(appState.items);
  const currMultObj = computeMultipliers(currCore.stats, currCore.weaponType, appState.fairy_lvl);
  const currDps = currCore.totalDmg * currMultObj.dpsMult;
  const currHp = currCore.totalHp * (1.0 + (currCore.stats.hp / 100.0));
  const currHps = (currDps * (currCore.stats.ls / 100.0)) + (currHp * (currCore.stats.hr / 100.0));
  const currScore = calculateBuildScore(currDps, currHp, currHps, currMultObj.critReduction);

  // 2. Base test build with new item in currentCalibrationSlot + pre-parsed Forge numeric totals
  const tempBuild = [...appState.items];
  tempBuild[currentCalibrationSlot] = testItemStr;
  const fb = sumForgeBaseNumeric(tempBuild);
  const isMelee = fb.weaponType === 'M';
  const isRanged = fb.weaponType === 'R';
  const fp = makeFairyFastParams(appState.fairy_lvl, appState.fairy_type);

  // 3. Candidate Mounts (Pareto-pruned & pre-parsed ONCE)
  let candidateMounts = [];
  if (currentCalibrationSlot === 8) {
    candidateMounts = [parseItemNumericFast(testItemStr, false, 'mount')];
  } else {
    const rawStorageMounts = appState.mount_storage.filter(Boolean);
    if (rawStorageMounts.length > 0) {
      candidateMounts = pruneCombatPoolFast(rawStorageMounts, 1, fb.weaponType, 12, [tempBuild[8]], 'mount');
    } else {
      candidateMounts = [parseItemNumericFast(tempBuild[8] || "", false, 'mount')];
    }
  }

  // 4. High-speed zero-allocation optimization tracking: Safe (LS >= 30%) and Risk (LS < 30%)
  let bestSafe = null;
  let bestRisk = null;
  let initialCand = null;

  function checkAndRecordFast(mRaw, p0Raw, p1Raw, p2Raw, met, isInitial = false) {
    if (isInitial) {
      initialCand = {
        combo: [mRaw, p0Raw, p1Raw, p2Raw],
        score: met.score, dps: met.dps, mult: met.mult, hp: met.hp, hps: met.hps, ls: met.ls
      };
    }
    if (met.ls >= 30.0) {
      if (!bestSafe || met.score > bestSafe.score) {
        bestSafe = {
          combo: [mRaw, p0Raw, p1Raw, p2Raw],
          score: met.score, dps: met.dps, mult: met.mult, hp: met.hp, hps: met.hps, ls: met.ls
        };
      }
    } else {
      if (!bestRisk || met.dps > bestRisk.dps || (Math.abs(met.dps - bestRisk.dps) < 1e-4 && met.score > bestRisk.score)) {
        bestRisk = {
          combo: [mRaw, p0Raw, p1Raw, p2Raw],
          score: met.score, dps: met.dps, mult: met.mult, hp: met.hp, hps: met.hps, ls: met.ls
        };
      }
    }
  }

  // Evaluate unswapped candidate first
  const initM = parseItemNumericFast(tempBuild[8] || "", false, 'mount');
  const initP0 = parseItemNumericFast(tempBuild[9] || "", false, 'pet');
  const initP1 = parseItemNumericFast(tempBuild[10] || "", false, 'pet');
  const initP2 = parseItemNumericFast(tempBuild[11] || "", false, 'pet');
  const initMet = evalCombatMetricsFast(
    fb.baseDmg + initM.baseDmg + initP0.baseDmg + initP1.baseDmg + initP2.baseDmg,
    fb.baseHp + initM.baseHp + initP0.baseHp + initP1.baseHp + initP2.baseHp,
    fb.md + initM.md + initP0.md + initP1.md + initP2.md,
    fb.rd + initM.rd + initP0.rd + initP1.rd + initP2.rd,
    fb.dmg + initM.dmg + initP0.dmg + initP1.dmg + initP2.dmg,
    fb.dc + initM.dc + initP0.dc + initP1.dc + initP2.dc,
    fb.cc + initM.cc + initP0.cc + initP1.cc + initP2.cc,
    fb.cd + initM.cd + initP0.cd + initP1.cd + initP2.cd,
    fb.as + initM.as + initP0.as + initP1.as + initP2.as,
    fb.ls + initM.ls + initP0.ls + initP1.ls + initP2.ls,
    fb.hr + initM.hr + initP0.hr + initP1.hr + initP2.hr,
    fb.scd + initM.scd + initP0.scd + initP1.scd + initP2.scd,
    fb.hp + initM.hp + initP0.hp + initP1.hp + initP2.hp,
    isMelee, isRanged, fp
  );
  checkAndRecordFast(initM.raw, initP0.raw, initP1.raw, initP2.raw, initMet, true);

  // Evaluate Storage combinations with hoisted partial sums (ZERO regex inside loop)
  if (currentCalibrationSlot >= 9) {
    let rawPetPool = appState.pet_storage.filter(Boolean);
    if (rawPetPool.length < 2) {
      rawPetPool = [];
      for (let pIdx = 9; pIdx <= 11; pIdx++) {
        if (pIdx !== currentCalibrationSlot && tempBuild[pIdx]) rawPetPool.push(tempBuild[pIdx]);
      }
      for (const sp of appState.pet_storage.filter(Boolean)) {
        if (!rawPetPool.includes(sp)) rawPetPool.push(sp);
      }
    }
    const otherPets = pruneCombatPoolFast(rawPetPool, 2, fb.weaponType, 28, [tempBuild[9], tempBuild[10], tempBuild[11]], 'pet');
    const testPet = parseItemNumericFast(testItemStr, false, 'pet');
    const opLen = otherPets.length;

    for (let mi = 0; mi < candidateMounts.length; mi++) {
      const m = candidateMounts[mi];
      if (opLen >= 2) {
        const aDmg = fb.baseDmg + m.baseDmg + testPet.baseDmg, aHp = fb.baseHp + m.baseHp + testPet.baseHp;
        const aMd = fb.md + m.md + testPet.md, aRd = fb.rd + m.rd + testPet.rd, aDmgP = fb.dmg + m.dmg + testPet.dmg;
        const aDc = fb.dc + m.dc + testPet.dc, aCc = fb.cc + m.cc + testPet.cc, aCd = fb.cd + m.cd + testPet.cd;
        const aAs = fb.as + m.as + testPet.as, aLs = fb.ls + m.ls + testPet.ls, aHr = fb.hr + m.hr + testPet.hr;
        const aScd = fb.scd + m.scd + testPet.scd, aHpP = fb.hp + m.hp + testPet.hp;

        for (let i = 0; i < opLen - 1; i++) {
          const pA = otherPets[i];
          const bDmg = aDmg + pA.baseDmg, bHp = aHp + pA.baseHp;
          const bMd = aMd + pA.md, bRd = aRd + pA.rd, bDmgP = aDmgP + pA.dmg;
          const bDc = aDc + pA.dc, bCc = aCc + pA.cc, bCd = aCd + pA.cd;
          const bAs = aAs + pA.as, bLs = aLs + pA.ls, bHr = aHr + pA.hr;
          const bScd = aScd + pA.scd, bHpP = aHpP + pA.hp;

          for (let j = i + 1; j < opLen; j++) {
            const pB = otherPets[j];
            const met = evalCombatMetricsFast(
              bDmg + pB.baseDmg, bHp + pB.baseHp,
              bMd + pB.md, bRd + pB.rd, bDmgP + pB.dmg,
              bDc + pB.dc, bCc + pB.cc, bCd + pB.cd,
              bAs + pB.as, bLs + pB.ls, bHr + pB.hr,
              bScd + pB.scd, bHpP + pB.hp,
              isMelee, isRanged, fp
            );
            checkAndRecordFast(m.raw, testPet.raw, pA.raw, pB.raw, met);
          }
        }
      } else {
        const met = evalCombatMetricsFast(
          fb.baseDmg + m.baseDmg + initP0.baseDmg + initP1.baseDmg + initP2.baseDmg,
          fb.baseHp + m.baseHp + initP0.baseHp + initP1.baseHp + initP2.baseHp,
          fb.md + m.md + initP0.md + initP1.md + initP2.md,
          fb.rd + m.rd + initP0.rd + initP1.rd + initP2.rd,
          fb.dmg + m.dmg + initP0.dmg + initP1.dmg + initP2.dmg,
          fb.dc + m.dc + initP0.dc + initP1.dc + initP2.dc,
          fb.cc + m.cc + initP0.cc + initP1.cc + initP2.cc,
          fb.cd + m.cd + initP0.cd + initP1.cd + initP2.cd,
          fb.as + m.as + initP0.as + initP1.as + initP2.as,
          fb.ls + m.ls + initP0.ls + initP1.ls + initP2.ls,
          fb.hr + m.hr + initP0.hr + initP1.hr + initP2.hr,
          fb.scd + m.scd + initP0.scd + initP1.scd + initP2.scd,
          fb.hp + m.hp + initP0.hp + initP1.hp + initP2.hp,
          isMelee, isRanged, fp
        );
        checkAndRecordFast(m.raw, initP0.raw, initP1.raw, initP2.raw, met);
      }
    }
  } else {
    let rawPetPool = appState.pet_storage.filter(Boolean);
    if (rawPetPool.length < 3) {
      rawPetPool = [];
      for (let pIdx = 9; pIdx <= 11; pIdx++) {
        if (tempBuild[pIdx]) rawPetPool.push(tempBuild[pIdx]);
      }
      for (const sp of appState.pet_storage.filter(Boolean)) {
        if (!rawPetPool.includes(sp)) rawPetPool.push(sp);
      }
    }
    const petsParsed = pruneCombatPoolFast(rawPetPool, 3, fb.weaponType, 24, [tempBuild[9], tempBuild[10], tempBuild[11]], 'pet');
    const pLen = petsParsed.length;

    for (let mi = 0; mi < candidateMounts.length; mi++) {
      const m = candidateMounts[mi];
      if (pLen >= 3) {
        const mDmg = fb.baseDmg + m.baseDmg, mHp = fb.baseHp + m.baseHp;
        const mMd = fb.md + m.md, mRd = fb.rd + m.rd, mDmgP = fb.dmg + m.dmg;
        const mDc = fb.dc + m.dc, mCc = fb.cc + m.cc, mCd = fb.cd + m.cd;
        const mAs = fb.as + m.as, mLs = fb.ls + m.ls, mHr = fb.hr + m.hr;
        const mScd = fb.scd + m.scd, mHpP = fb.hp + m.hp;

        for (let i = 0; i < pLen - 2; i++) {
          const p0 = petsParsed[i];
          const aDmg = mDmg + p0.baseDmg, aHp = mHp + p0.baseHp;
          const aMd = mMd + p0.md, aRd = mRd + p0.rd, aDmgP = mDmgP + p0.dmg;
          const aDc = mDc + p0.dc, aCc = mCc + p0.cc, aCd = mCd + p0.cd;
          const aAs = mAs + p0.as, aLs = mLs + p0.ls, aHr = mHr + p0.hr;
          const aScd = mScd + p0.scd, aHpP = mHpP + p0.hp;

          for (let j = i + 1; j < pLen - 1; j++) {
            const p1 = petsParsed[j];
            const bDmg = aDmg + p1.baseDmg, bHp = aHp + p1.baseHp;
            const bMd = aMd + p1.md, bRd = aRd + p1.rd, bDmgP = aDmgP + p1.dmg;
            const bDc = aDc + p1.dc, bCc = aCc + p1.cc, bCd = aCd + p1.cd;
            const bAs = aAs + p1.as, bLs = aLs + p1.ls, bHr = aHr + p1.hr;
            const bScd = aScd + p1.scd, bHpP = aHpP + p1.hp;

            for (let k = j + 1; k < pLen; k++) {
              const p2 = petsParsed[k];
              const met = evalCombatMetricsFast(
                bDmg + p2.baseDmg, bHp + p2.baseHp,
                bMd + p2.md, bRd + p2.rd, bDmgP + p2.dmg,
                bDc + p2.dc, bCc + p2.cc, bCd + p2.cd,
                bAs + p2.as, bLs + p2.ls, bHr + p2.hr,
                bScd + p2.scd, bHpP + p2.hp,
                isMelee, isRanged, fp
              );
              checkAndRecordFast(m.raw, p0.raw, p1.raw, p2.raw, met);
            }
          }
        }
      } else {
        const met = evalCombatMetricsFast(
          fb.baseDmg + m.baseDmg + initP0.baseDmg + initP1.baseDmg + initP2.baseDmg,
          fb.baseHp + m.baseHp + initP0.baseHp + initP1.baseHp + initP2.baseHp,
          fb.md + m.md + initP0.md + initP1.md + initP2.md,
          fb.rd + m.rd + initP0.rd + initP1.rd + initP2.rd,
          fb.dmg + m.dmg + initP0.dmg + initP1.dmg + initP2.dmg,
          fb.dc + m.dc + initP0.dc + initP1.dc + initP2.dc,
          fb.cc + m.cc + initP0.cc + initP1.cc + initP2.cc,
          fb.cd + m.cd + initP0.cd + initP1.cd + initP2.cd,
          fb.as + m.as + initP0.as + initP1.as + initP2.as,
          fb.ls + m.ls + initP0.ls + initP1.ls + initP2.ls,
          fb.hr + m.hr + initP0.hr + initP1.hr + initP2.hr,
          fb.scd + m.scd + initP0.scd + initP1.scd + initP2.scd,
          fb.hp + m.hp + initP0.hp + initP1.hp + initP2.hp,
          isMelee, isRanged, fp
        );
        checkAndRecordFast(m.raw, initP0.raw, initP1.raw, initP2.raw, met);
      }
    }
  }

  // Hydrate matchPct & coreStats ONLY for the final winning candidates (<= 3 calls total)
  function hydrateWinningCandidate(cand) {
    if (!cand || cand.matchPct !== undefined) return;
    const trial = [...tempBuild];
    trial[8] = cand.combo[0];
    trial[9] = cand.combo[1];
    trial[10] = cand.combo[2];
    trial[11] = cand.combo[3];
    const c = computeCoreStats(trial);
    cand.coreStats = c.stats;
    cand.weaponType = c.weaponType;
    cand.matchPct = calculateSlotSaturationMatch(trial, appState.target_build).matchPct;
  }
  hydrateWinningCandidate(initialCand);
  hydrateWinningCandidate(bestSafe);
  hydrateWinningCandidate(bestRisk);

  // Helper to compute Immediate Item Quality Score for any winning candidate
  function computeCandItemQuality(cand) {
    if (!cand || !testItemStr) return 0.0;
    const trialWith = [...tempBuild];
    trialWith[8] = cand.combo[0];
    trialWith[9] = cand.combo[1];
    trialWith[10] = cand.combo[2];
    trialWith[11] = cand.combo[3];
    const trialWithout = [...trialWith];
    trialWithout[currentCalibrationSlot] = "";
    const baseWithout = computeCoreStats(trialWithout);
    return calculateEffectiveQuality(testItemStr, isWeapon, baseWithout.stats, cand.coreStats, appState.fairy_lvl, cand.weaponType, appState.fairy_type);
  }

  // 5. Long-Term Forge Godroll Evaluation (Slots 1-8)
  const godrollEval = !isHybrid
    ? evaluateForgeGodrollCandidate(currentCalibrationSlot, testItemStr, { bestSafe, bestRisk, initialCand })
    : { status: "none" };
  const godrollHtml = renderGodrollSectionHtml(godrollEval, currDps, currHps, currentCalibrationSlot);

  // 6. Immediate Combat Verdict HTML
  const container = document.getElementById('sim-swap-result');
  const hasHigherDpsRisk = (bestRisk !== null) &&
    (bestSafe === null || bestRisk.dps > bestSafe.dps * 1.0001);

  let immediateHtml = "";
  let bindMode = "none";

  if (bestSafe && hasHigherDpsRisk && (bestRisk.dps >= currDps * 0.98)) {
    const safeDpsDiff = currDps > 0 ? ((bestSafe.dps / currDps) - 1.0) * 100.0 : 0.0;
    const safeHpsDiff = currHps > 0 ? ((bestSafe.hps / currHps) - 1.0) * 100.0 : 0.0;
    const safeDpsSign = safeDpsDiff >= 0 ? "+" : "";
    const safeHpsSign = safeHpsDiff >= 0 ? "+" : "";
    const safeSwapsHtml = generateBuildSwapsHtml(bestSafe.combo, currentCalibrationSlot);
    const safeQuality = computeCandItemQuality(bestSafe);

    const riskDpsDiff = currDps > 0 ? ((bestRisk.dps / currDps) - 1.0) * 100.0 : 0.0;
    const riskHpsDiff = currHps > 0 ? ((bestRisk.hps / currHps) - 1.0) * 100.0 : 0.0;
    const riskDpsSign = riskDpsDiff >= 0 ? "+" : "";
    const riskHpsSign = riskHpsDiff >= 0 ? "+" : "";
    const riskAdvantage = ((bestRisk.dps / bestSafe.dps) - 1.0) * 100.0;
    const riskSwapsHtml = generateBuildSwapsHtml(bestRisk.combo, currentCalibrationSlot);
    const riskQuality = computeCandItemQuality(bestRisk);

    bindMode = "dual";
    immediateHtml = `
      <!-- Option A: Safe Build -->
      <div class="sim-verdict-card verdict-take">
        <div class="verdict-header">
          <span class="verdict-badge take">🛡️ OPTION A: SAFE LOADOUT (LS ≥ 30%)</span>
          <span class="verdict-diff">${safeDpsSign}${safeDpsDiff.toFixed(1)}% DPS</span>
        </div>
        <div class="verdict-stats">
          <div><strong>New Real DPS:</strong> ${formatCombatNumber(bestSafe.dps, 1)} (Current: ${formatCombatNumber(currDps, 1)})</div>
          <div><strong>Multiplier:</strong> ${bestSafe.mult.toFixed(2)}x | <strong>HPS:</strong> ${formatCombatNumber(bestSafe.hps, 1)} (${safeHpsSign}${safeHpsDiff.toFixed(1)}%) | <strong>LS:</strong> ${bestSafe.ls.toFixed(1)}%</div>
          <div><strong>Immediate Quality:</strong> ${safeQuality.toFixed(1)}% | <strong>Optimal Build Match:</strong> ${bestSafe.matchPct.toFixed(1)}%</div>
        </div>
        ${safeSwapsHtml}
        <button id="btn-apply-safe" class="btn-primary btn-apply-all">⚡ Equip Safe Build (LS ≥ 30%)</button>
      </div>

      <!-- Option B: Glass-Cannon Build -->
      <div class="sim-verdict-card verdict-risk">
        <div class="verdict-header">
          <span class="verdict-badge risk">🔥 OPTION B: MAX DPS (GLASS CANNON)</span>
          <span class="verdict-diff" style="color:#e67e22;">+${riskAdvantage.toFixed(1)}% vs Safe</span>
        </div>
        <div class="risk-warning-banner">⚠️ LIFESTEAL BELOW 30% — TAKE AT YOUR OWN RISK (${bestRisk.ls.toFixed(1)}%)</div>
        <div class="verdict-stats">
          <div><strong>New Real DPS:</strong> ${formatCombatNumber(bestRisk.dps, 1)} (${riskDpsSign}${riskDpsDiff.toFixed(1)}% vs Current)</div>
          <div><strong>Multiplier:</strong> ${bestRisk.mult.toFixed(2)}x | <strong>HPS:</strong> ${formatCombatNumber(bestRisk.hps, 1)} (${riskHpsSign}${riskHpsDiff.toFixed(1)}%) | <strong>LS:</strong> ${bestRisk.ls.toFixed(1)}%</div>
          <div><strong>Immediate Quality:</strong> ${riskQuality.toFixed(1)}% | <strong>Optimal Build Match:</strong> ${bestRisk.matchPct.toFixed(1)}%</div>
        </div>
        ${riskSwapsHtml}
        <button id="btn-apply-risk" class="btn-glass-cannon btn-apply-all">🔥 Equip Glass Cannon (Higher DPS, LS &lt; 30%)</button>
      </div>
    `;
  } else if (bestSafe) {
    const dpsDiff = currDps > 0 ? ((bestSafe.dps / currDps) - 1.0) * 100.0 : 0.0;
    const hpsDiff = currHps > 0 ? ((bestSafe.hps / currHps) - 1.0) * 100.0 : 0.0;
    const dpsSign = dpsDiff >= 0 ? "+" : "";
    const hpsSign = hpsDiff >= 0 ? "+" : "";
    const isUpgrade = (bestSafe.score > currScore && bestSafe.dps >= currDps * 0.98);
    const swapsHtml = generateBuildSwapsHtml(bestSafe.combo, currentCalibrationSlot);
    const itemQual = computeCandItemQuality(bestSafe);

    if (isUpgrade) {
      bindMode = "safe";
      immediateHtml = `
        <div class="sim-verdict-card verdict-take">
          <div class="verdict-header">
            <span class="verdict-badge take">✅ IMMEDIATE VERDICT: TAKE THIS ITEM!</span>
            <span class="verdict-diff">${dpsSign}${dpsDiff.toFixed(1)}% DPS</span>
          </div>
          <div class="verdict-stats">
            <div><strong>New Real DPS:</strong> ${formatCombatNumber(bestSafe.dps, 1)} (was ${formatCombatNumber(currDps, 1)})</div>
            <div><strong>Multiplier:</strong> ${bestSafe.mult.toFixed(2)}x | <strong>HPS:</strong> ${formatCombatNumber(bestSafe.hps, 1)} (${hpsSign}${hpsDiff.toFixed(1)}%) | <strong>LS:</strong> ${bestSafe.ls.toFixed(1)}%</div>
            <div><strong>Immediate Quality:</strong> ${itemQual.toFixed(1)}% | <strong>Optimal Build Match:</strong> ${bestSafe.matchPct.toFixed(1)}%</div>
          </div>
          ${swapsHtml}
          <button id="btn-apply-sim-all" class="btn-primary btn-apply-all">⚡ Equip Item &amp; Apply Swaps</button>
        </div>
      `;
    } else {
      immediateHtml = `
        <div class="sim-verdict-card verdict-reject">
          <div class="verdict-header">
            <span class="verdict-badge reject">❌ IMMEDIATE VERDICT: DO NOT TAKE</span>
            <span class="verdict-diff">${dpsSign}${dpsDiff.toFixed(1)}% DPS</span>
          </div>
          <div class="verdict-stats">
            <div><strong>Best Possible DPS:</strong> ${formatCombatNumber(bestSafe.dps, 1)} (Current: ${formatCombatNumber(currDps, 1)})</div>
            <div><strong>Immediate Quality:</strong> ${itemQual.toFixed(1)}% | <strong>Optimal Build Match:</strong> ${bestSafe.matchPct.toFixed(1)}%</div>
            <div><strong>Reason:</strong> New item results in a weaker build right now (${dpsSign}${dpsDiff.toFixed(1)}% DPS).${godrollEval.status === "godroll" ? " See Long-Term Godroll card above if you want to lock it for Endgame." : " Storage pets & mount cannot compensate for the stat loss."}</div>
          </div>
          ${swapsHtml}
        </div>
      `;
    }
  } else if (bestRisk) {
    const dpsDiff = currDps > 0 ? ((bestRisk.dps / currDps) - 1.0) * 100.0 : 0.0;
    const hpsDiff = currHps > 0 ? ((bestRisk.hps / currHps) - 1.0) * 100.0 : 0.0;
    const dpsSign = dpsDiff >= 0 ? "+" : "";
    const hpsSign = hpsDiff >= 0 ? "+" : "";
    const isViable = (bestRisk.dps >= currDps * 0.98);
    const swapsHtml = generateBuildSwapsHtml(bestRisk.combo, currentCalibrationSlot);
    const itemQual = computeCandItemQuality(bestRisk);

    if (isViable) {
      bindMode = "risk";
      immediateHtml = `
        <div class="sim-verdict-card verdict-risk">
          <div class="verdict-header">
            <span class="verdict-badge risk">⚠️ IMMEDIATE VERDICT: TAKE AT YOUR OWN RISK (GLASS CANNON)</span>
            <span class="verdict-diff">${dpsSign}${dpsDiff.toFixed(1)}% DPS</span>
          </div>
          <div class="risk-warning-banner">⚠️ LIFESTEAL BELOW 30% — TAKE AT YOUR OWN RISK (${bestRisk.ls.toFixed(1)}%)</div>
          <div class="verdict-stats">
            <div><strong>New Real DPS:</strong> ${formatCombatNumber(bestRisk.dps, 1)} (was ${formatCombatNumber(currDps, 1)})</div>
            <div><strong>Multiplier:</strong> ${bestRisk.mult.toFixed(2)}x | <strong>HPS:</strong> ${formatCombatNumber(bestRisk.hps, 1)} (${hpsSign}${hpsDiff.toFixed(1)}%) | <strong>LS:</strong> ${bestRisk.ls.toFixed(1)}%</div>
            <div><strong>Immediate Quality:</strong> ${itemQual.toFixed(1)}% | <strong>Optimal Build Match:</strong> ${bestRisk.matchPct.toFixed(1)}%</div>
          </div>
          ${swapsHtml}
          <button id="btn-apply-risk-only" class="btn-glass-cannon btn-apply-all">🔥 Equip Item &amp; Apply Swaps (At Your Own Risk)</button>
        </div>
      `;
    } else {
      immediateHtml = `
        <div class="sim-verdict-card verdict-reject">
          <div class="verdict-header">
            <span class="verdict-badge reject">❌ IMMEDIATE VERDICT: DO NOT TAKE</span>
            <span class="verdict-diff">${dpsSign}${dpsDiff.toFixed(1)}% DPS</span>
          </div>
          <div class="risk-warning-banner">⚠️ LIFESTEAL BELOW 30% — TAKE AT YOUR OWN RISK (${bestRisk.ls.toFixed(1)}%)</div>
          <div class="verdict-stats">
            <div><strong>Best Possible DPS:</strong> ${formatCombatNumber(bestRisk.dps, 1)} (Current: ${formatCombatNumber(currDps, 1)})</div>
            <div><strong>Immediate Quality:</strong> ${itemQual.toFixed(1)}% | <strong>Optimal Build Match:</strong> ${bestRisk.matchPct.toFixed(1)}%</div>
            <div><strong>Reason:</strong> New item results in a weaker build right now (${dpsSign}${dpsDiff.toFixed(1)}% DPS) even when dropping Lifesteal below 30%.${godrollEval.status === "godroll" ? " See Long-Term Godroll card above if you want to lock it for Endgame." : ""}</div>
          </div>
          ${swapsHtml}
        </div>
      `;
    }
  } else {
    immediateHtml = `
      <div class="sim-verdict-card verdict-reject">
        <div class="verdict-header"><span class="verdict-badge reject">❌ ERROR</span></div>
        <div class="verdict-stats"><div>No valid combination of mounts and pets could be evaluated.</div></div>
      </div>
    `;
  }

  container.innerHTML = `<div class="dual-results-container">${godrollHtml}${immediateHtml}</div>`;

  // Bind Godroll Equip & Lock button
  if (godrollEval.status === "godroll") {
    const btnLock = document.getElementById('btn-apply-godroll-lock');
    if (btnLock) {
      btnLock.addEventListener('click', () => {
        appState.items[currentCalibrationSlot] = testItemStr;
        if (godrollEval.combatCand && godrollEval.combatCand.combo) {
          appState.items[8] = godrollEval.combatCand.combo[0];
          appState.items[9] = godrollEval.combatCand.combo[1];
          appState.items[10] = godrollEval.combatCand.combo[2];
          appState.items[11] = godrollEval.combatCand.combo[3];
        }
        if (currentCalibrationSlot < 8) {
          appState.locked_slots[currentCalibrationSlot] = true;
        }
        saveState();
        closeModals();
        updateUI();
      });
    }
  }

  // Bind Immediate Combat Equip buttons
  if (bindMode === "dual") {
    document.getElementById('btn-apply-safe').addEventListener('click', () => {
      appState.items[currentCalibrationSlot] = testItemStr;
      appState.items[8] = bestSafe.combo[0];
      appState.items[9] = bestSafe.combo[1];
      appState.items[10] = bestSafe.combo[2];
      appState.items[11] = bestSafe.combo[3];
      saveState();
      closeModals();
      updateUI();
    });
    document.getElementById('btn-apply-risk').addEventListener('click', () => {
      appState.items[currentCalibrationSlot] = testItemStr;
      appState.items[8] = bestRisk.combo[0];
      appState.items[9] = bestRisk.combo[1];
      appState.items[10] = bestRisk.combo[2];
      appState.items[11] = bestRisk.combo[3];
      saveState();
      closeModals();
      updateUI();
    });
  } else if (bindMode === "safe") {
    document.getElementById('btn-apply-sim-all').addEventListener('click', () => {
      appState.items[currentCalibrationSlot] = testItemStr;
      appState.items[8] = bestSafe.combo[0];
      appState.items[9] = bestSafe.combo[1];
      appState.items[10] = bestSafe.combo[2];
      appState.items[11] = bestSafe.combo[3];
      saveState();
      closeModals();
      updateUI();
    });
  } else if (bindMode === "risk") {
    document.getElementById('btn-apply-risk-only').addEventListener('click', () => {
      appState.items[currentCalibrationSlot] = testItemStr;
      appState.items[8] = bestRisk.combo[0];
      appState.items[9] = bestRisk.combo[1];
      appState.items[10] = bestRisk.combo[2];
      appState.items[11] = bestRisk.combo[3];
      saveState();
      closeModals();
      updateUI();
    });
  }
}

function saveCalibrationToBuild() {
  const isWeapon = (currentCalibrationSlot === 5);
  const isHybrid = (currentCalibrationSlot >= 8);
  const itemStr = constructItemStringFromCalibrationForm(isWeapon, isHybrid);

  appState.items[currentCalibrationSlot] = itemStr;
  if (!isHybrid && !itemStr) {
    appState.locked_slots[currentCalibrationSlot] = false;
  }
  closeModals();
  updateUI();
}

// --- Storage Optimizer Dialog & Calculations ---

function openStorageModal() {
  renderStorageLists();
  document.getElementById('storage-modal').classList.remove('hidden');
}

function renderStorageLists() {
  const mountContainer = document.getElementById('mount-storage-list');
  const petContainer = document.getElementById('pet-storage-list');

  mountContainer.innerHTML = appState.mount_storage.map((m, idx) => createStorageItemRow(m, idx, true)).join("");
  petContainer.innerHTML = appState.pet_storage.map((p, idx) => createStorageItemRow(p, idx, false)).join("");
}

function createStorageItemRow(itemStr, idx, isMount) {
  const meta = parseHybridMeta(itemStr || "");
  const rarity = meta.rarity;
  const rCfg = rarity && PET_RARITIES[rarity]
    ? PET_RARITIES[rarity]
    : (rarity && ALL_RARITIES_MAP[rarity.toLowerCase()] ? ALL_RARITIES_MAP[rarity.toLowerCase()] : { color: '#bdc3c7', name: rarity || 'Common' });
  const badge = `<span class="rarity-badge" style="background:${rCfg.color}; color:#121217; margin-right:6px;">${rCfg.name.toUpperCase()}</span>`;

  let formatted = "";
  if (meta.level !== null) {
    const auto = computeHybridAutoBaseStats(isMount, rCfg.name, meta.level, meta.petType);
    const typeTag = !isMount ? ` • ${meta.petName || PET_TYPE_MULTIS[meta.petType].short}` : "";
    const metaTag = `<span class="slot-meta-tag" style="margin-right:6px; margin-bottom:0;">Lv.${meta.level}${typeTag}</span>`;
    const statParts = [`${formatMetricValue(auto.baseHp)}h`, `${formatMetricValue(auto.baseDmg)}d`, ...meta.substatParts.map(formatDisplayToken)];
    formatted = `${metaTag}${statParts.join(", ")}`;
  } else {
    formatted = formatDisplayItemString(meta.cleanStr || itemStr);
  }

  return `
    <div class="storage-row" style="border-left: 4px solid ${rCfg.color};">
      <div class="storage-info" onclick="openStorageItemEdit(${idx}, ${isMount})">
        ${badge} <span class="storage-stats">${formatted}</span>
      </div>
      <div class="storage-actions">
        <button class="btn-sm btn-edit" onclick="openStorageItemEdit(${idx}, ${isMount})">Edit</button>
        <button class="btn-sm btn-del" onclick="deleteStorageItem(${idx}, ${isMount})">✕</button>
      </div>
    </div>
  `;
}

function deleteStorageItem(idx, isMount) {
  if (isMount) {
    appState.mount_storage.splice(idx, 1);
  } else {
    appState.pet_storage.splice(idx, 1);
  }
  saveState();
  renderStorageLists();
}

function updateStorageAutoStatsPreview() {
  if (!currentStorageItem) return;
  const previewEl = document.getElementById('storage-auto-stats-preview');
  if (!previewEl) return;
  const isMount = !!currentStorageItem.isMount;
  const rarity = document.getElementById('storage-rarity-select').value || "Common";
  const inpLvl = document.getElementById('inp-storage-lvl');
  const selType = document.getElementById('sel-storage-pet-type');
  const isLegacy = !!currentStorageItem.isLegacy;

  previewEl.classList.toggle('is-legacy-warn', isLegacy);
  previewEl.innerHTML = buildHybridAutoPreviewHtml(
    isMount,
    rarity,
    inpLvl ? inpLvl.value : "1",
    selType ? selType.value : "",
    isLegacy
  );
}

function openStorageItemEdit(idx, isMount) {
  const isEdit = idx !== null;
  const itemType = isMount ? "Mount" : "Pet";
  document.getElementById('storage-item-modal-title').textContent = `${isEdit ? "Edit" : "Add"} ${itemType}`;

  const storageGrid = document.getElementById('storage-hybrid-inputs-grid');
  const petTypeGroup = document.getElementById('storage-pet-type-group');
  if (storageGrid) storageGrid.classList.toggle('single-col', isMount);
  if (petTypeGroup) petTypeGroup.classList.toggle('hidden', isMount);

  // Populate pet rarities
  const raritySelect = document.getElementById('storage-rarity-select');
  raritySelect.innerHTML = Object.keys(PET_RARITIES).map(rName => {
    const cfg = PET_RARITIES[rName];
    return `<option value="${rName}" style="color:${cfg.color}; font-weight:bold;">${rName}</option>`;
  }).join("");
  raritySelect.value = "Common";

  const inpLvl = document.getElementById('inp-storage-lvl');
  const selPetType = document.getElementById('sel-storage-pet-type');
  if (inpLvl) inpLvl.value = "1";

  let loadedCleanStr = "";
  let isLegacy = false;
  let preferredPet = "";
  if (isEdit) {
    const raw = isMount ? appState.mount_storage[idx] : appState.pet_storage[idx];
    const meta = parseHybridMeta(raw || "");
    loadedCleanStr = meta.cleanStr;
    if (meta.rarity && PET_RARITIES[meta.rarity]) {
      raritySelect.value = meta.rarity;
    }
    if (meta.level !== null) {
      if (inpLvl) inpLvl.value = String(meta.level);
      preferredPet = meta.petName || meta.petType;
    } else if (raw && meta.hasLegacyBase) {
      isLegacy = true;
    }
  }

  if (!isMount && selPetType) {
    populatePetSelectForRarity(selPetType, raritySelect.value, preferredPet);
  }

  currentStorageItem = { idx, isMount, isLegacy };
  setSubstatPairFromCleanStr('storage', loadedCleanStr);
  updateStorageAutoStatsPreview();
  document.getElementById('storage-item-modal').classList.remove('hidden');
}

function saveStorageItem() {
  if (!currentStorageItem) return;
  const parts = [];
  const rarity = document.getElementById('storage-rarity-select').value || "Common";
  const rName = PET_RARITIES[rarity] ? rarity : "Common";
  parts.push(rName);

  if (!currentStorageItem.isMount) {
    const selPetType = document.getElementById('sel-storage-pet-type');
    const resolved = resolvePetSelection(selPetType ? selPetType.value : "", rName);
    parts.push(resolved.petName || resolved.petType);
  }

  const inpLvl = document.getElementById('inp-storage-lvl');
  const lvl = Math.max(1, Math.min(100, parseInt(inpLvl ? inpLvl.value : "1", 10) || 1));
  parts.push(`Lv${lvl}`);

  parts.push(...readSubstatPairTokens('storage'));

  const itemStr = parts.join(", ");
  if (currentStorageItem.isMount) {
    if (currentStorageItem.idx !== null) {
      appState.mount_storage[currentStorageItem.idx] = itemStr;
    } else {
      appState.mount_storage.push(itemStr);
    }
  } else {
    if (currentStorageItem.idx !== null) {
      appState.pet_storage[currentStorageItem.idx] = itemStr;
    } else {
      appState.pet_storage.push(itemStr);
    }
  }

  saveState();
  closeStorageItemModal();
  renderStorageLists();
}

function runStorageOptimization() {
  const mounts = appState.mount_storage.filter(Boolean);
  const pets = appState.pet_storage.filter(Boolean);

  const resLbl = document.getElementById('opti-result-lbl');
  const btnApply = document.getElementById('btn-apply-opti');
  const btnApplyRisk = document.getElementById('btn-apply-risk-opti');

  if (mounts.length === 0 || pets.length < 3) {
    resLbl.innerHTML = `<span style="color:#dc3545;">ERROR: You need at least 1 Mount and 3 Pets in Storage!</span>`;
    btnApply.disabled = true;
    if (btnApplyRisk) btnApplyRisk.classList.add('hidden');
    return;
  }

  const currCore = computeCoreStats(appState.items);
  const currMultObj = computeMultipliers(currCore.stats, currCore.weaponType, appState.fairy_lvl);
  const currDps = currCore.totalDmg * currMultObj.dpsMult;
  const currHp = currCore.totalHp * (1.0 + (currCore.stats.hp / 100.0));
  const currHps = (currDps * (currCore.stats.ls / 100.0)) + (currHp * (currCore.stats.hr / 100.0));
  const currScore = calculateBuildScore(currDps, currHp, currHps, currMultObj.critReduction);

  let bestSafe = null;
  let bestRisk = null;

  // High-speed numeric Storage Optimizer: pre-parse Forge & Pareto-pruned Storage ONCE
  const fb = sumForgeBaseNumeric(appState.items);
  const isMelee = fb.weaponType === 'M';
  const isRanged = fb.weaponType === 'R';
  const fp = makeFairyFastParams(appState.fairy_lvl, appState.fairy_type);

  const mountsParsed = pruneCombatPoolFast(mounts, 1, fb.weaponType, 12, [appState.items[8]], 'mount');
  const petsParsed = pruneCombatPoolFast(pets, 3, fb.weaponType, 24, [appState.items[9], appState.items[10], appState.items[11]], 'pet');
  const mLen = mountsParsed.length;
  const pLen = petsParsed.length;

  for (let mi = 0; mi < mLen; mi++) {
    const m = mountsParsed[mi];
    const mDmg = fb.baseDmg + m.baseDmg, mHp = fb.baseHp + m.baseHp;
    const mMd = fb.md + m.md, mRd = fb.rd + m.rd, mDmgP = fb.dmg + m.dmg;
    const mDc = fb.dc + m.dc, mCc = fb.cc + m.cc, mCd = fb.cd + m.cd;
    const mAs = fb.as + m.as, mLs = fb.ls + m.ls, mHr = fb.hr + m.hr;
    const mScd = fb.scd + m.scd, mHpP = fb.hp + m.hp;

    for (let i = 0; i < pLen - 2; i++) {
      const p0 = petsParsed[i];
      const aDmg = mDmg + p0.baseDmg, aHp = mHp + p0.baseHp;
      const aMd = mMd + p0.md, aRd = mRd + p0.rd, aDmgP = mDmgP + p0.dmg;
      const aDc = mDc + p0.dc, aCc = mCc + p0.cc, aCd = mCd + p0.cd;
      const aAs = mAs + p0.as, aLs = mLs + p0.ls, aHr = mHr + p0.hr;
      const aScd = mScd + p0.scd, aHpP = mHpP + p0.hp;

      for (let j = i + 1; j < pLen - 1; j++) {
        const p1 = petsParsed[j];
        const bDmg = aDmg + p1.baseDmg, bHp = aHp + p1.baseHp;
        const bMd = aMd + p1.md, bRd = aRd + p1.rd, bDmgP = aDmgP + p1.dmg;
        const bDc = aDc + p1.dc, bCc = aCc + p1.cc, bCd = aCd + p1.cd;
        const bAs = aAs + p1.as, bLs = aLs + p1.ls, bHr = aHr + p1.hr;
        const bScd = aScd + p1.scd, bHpP = aHpP + p1.hp;

        for (let k = j + 1; k < pLen; k++) {
          const p2 = petsParsed[k];
          const met = evalCombatMetricsFast(
            bDmg + p2.baseDmg, bHp + p2.baseHp,
            bMd + p2.md, bRd + p2.rd, bDmgP + p2.dmg,
            bDc + p2.dc, bCc + p2.cc, bCd + p2.cd,
            bAs + p2.as, bLs + p2.ls, bHr + p2.hr,
            bScd + p2.scd, bHpP + p2.hp,
            isMelee, isRanged, fp
          );

          if (met.ls >= 30.0) {
            if (!bestSafe || met.score > bestSafe.score) {
              bestSafe = {
                combo: [m.raw, p0.raw, p1.raw, p2.raw],
                score: met.score, dps: met.dps, mult: met.mult, hp: met.hp, hps: met.hps, ls: met.ls
              };
            }
          } else {
            if (!bestRisk || met.dps > bestRisk.dps || (Math.abs(met.dps - bestRisk.dps) < 1e-4 && met.score > bestRisk.score)) {
              bestRisk = {
                combo: [m.raw, p0.raw, p1.raw, p2.raw],
                score: met.score, dps: met.dps, mult: met.mult, hp: met.hp, hps: met.hps, ls: met.ls
              };
            }
          }
        }
      }
    }
  }

  // Compute matchPct ONLY for the 1-2 winning combinations (instead of inside the inner loop)
  if (bestSafe) {
    const tSafe = [...appState.items];
    tSafe[8] = bestSafe.combo[0]; tSafe[9] = bestSafe.combo[1]; tSafe[10] = bestSafe.combo[2]; tSafe[11] = bestSafe.combo[3];
    bestSafe.matchPct = calculateSlotSaturationMatch(tSafe, appState.target_build).matchPct;
  }
  if (bestRisk) {
    const tRisk = [...appState.items];
    tRisk[8] = bestRisk.combo[0]; tRisk[9] = bestRisk.combo[1]; tRisk[10] = bestRisk.combo[2]; tRisk[11] = bestRisk.combo[3];
    bestRisk.matchPct = calculateSlotSaturationMatch(tRisk, appState.target_build).matchPct;
  }

  const hasHigherDpsRisk = (bestRisk !== null) && 
    (bestSafe === null || bestRisk.dps > bestSafe.dps * 1.0001);

  if (bestSafe && hasHigherDpsRisk && (bestRisk.dps >= currDps * 0.98)) {
    activeStorageCombo = bestSafe.combo;
    activeRiskStorageCombo = bestRisk.combo;

    const safeDpsDiff = currDps > 0 ? ((bestSafe.dps / currDps) - 1.0) * 100.0 : 0.0;
    const safeHpsDiff = currHps > 0 ? ((bestSafe.hps / currHps) - 1.0) * 100.0 : 0.0;
    const safeDpsSign = safeDpsDiff >= 0 ? "+" : "";
    const safeHpsSign = safeHpsDiff >= 0 ? "+" : "";
    const safeSwapsHtml = generateBuildSwapsHtml(bestSafe.combo);

    const riskDpsDiff = currDps > 0 ? ((bestRisk.dps / currDps) - 1.0) * 100.0 : 0.0;
    const riskHpsDiff = currHps > 0 ? ((bestRisk.hps / currHps) - 1.0) * 100.0 : 0.0;
    const riskDpsSign = riskDpsDiff >= 0 ? "+" : "";
    const riskHpsSign = riskHpsDiff >= 0 ? "+" : "";
    const riskAdvantage = ((bestRisk.dps / bestSafe.dps) - 1.0) * 100.0;
    const riskSwapsHtml = generateBuildSwapsHtml(bestRisk.combo);

    resLbl.innerHTML = `
      <div class="dual-results-container">
        <!-- Option A: Safe Build -->
        <div class="sim-verdict-card verdict-take">
          <div class="verdict-header">
            <span class="verdict-badge take">\uD83D\uDEE1\uFE0F OPTION A: SAFE LOADOUT (LS \u2265 30%)</span>
            <span class="verdict-diff">${safeDpsSign}${safeDpsDiff.toFixed(1)}% DPS</span>
          </div>
          <div class="verdict-stats">
            <div><strong>New Real DPS:</strong> ${formatCombatNumber(bestSafe.dps, 1)} (Current: ${formatCombatNumber(currDps, 1)})</div>
            <div><strong>Multiplier:</strong> ${bestSafe.mult.toFixed(2)}x | <strong>HPS:</strong> ${formatCombatNumber(bestSafe.hps, 1)} (${safeHpsSign}${safeHpsDiff.toFixed(1)}%) | <strong>LS:</strong> ${bestSafe.ls.toFixed(1)}%</div>
            <div><strong>Optimal Build Match:</strong> ${bestSafe.matchPct.toFixed(1)}%</div>
          </div>
          ${safeSwapsHtml}
          <button id="btn-opti-card-safe" class="btn-primary btn-apply-all">\u26A1 Apply Safe Loadout (LS \u2265 30%)</button>
        </div>

        <!-- Option B: Glass-Cannon Build -->
        <div class="sim-verdict-card verdict-risk">
          <div class="verdict-header">
            <span class="verdict-badge risk">\uD83D\uDD25 OPTION B: MAX DPS (GLASS CANNON)</span>
            <span class="verdict-diff" style="color:#e67e22;">+${riskAdvantage.toFixed(1)}% vs Safe</span>
          </div>
          <div class="risk-warning-banner">\u26A0\uFE0F LIFESTEAL BELOW 30% — TAKE AT YOUR OWN RISK (${bestRisk.ls.toFixed(1)}%)</div>
          <div class="verdict-stats">
            <div><strong>New Real DPS:</strong> ${formatCombatNumber(bestRisk.dps, 1)} (${riskDpsSign}${riskDpsDiff.toFixed(1)}% vs Current)</div>
            <div><strong>Multiplier:</strong> ${bestRisk.mult.toFixed(2)}x | <strong>HPS:</strong> ${formatCombatNumber(bestRisk.hps, 1)} (${riskHpsSign}${riskHpsDiff.toFixed(1)}%) | <strong>LS:</strong> ${bestRisk.ls.toFixed(1)}%</div>
            <div><strong>Optimal Build Match:</strong> ${bestRisk.matchPct.toFixed(1)}%</div>
          </div>
          ${riskSwapsHtml}
          <button id="btn-opti-card-risk" class="btn-glass-cannon btn-apply-all">\uD83D\uDD25 Apply Glass-Cannon Loadout (LS &lt; 30%)</button>
        </div>
      </div>
    `;

    btnApply.textContent = "\u26A1 Apply Safe Loadout";
    btnApply.disabled = false;
    if (btnApplyRisk) {
      btnApplyRisk.classList.remove('hidden');
    }

    document.getElementById('btn-opti-card-safe').addEventListener('click', applyOptimizedCombo);
    document.getElementById('btn-opti-card-risk').addEventListener('click', applyRiskCombo);
    return;
  }

  // If we only have Safe Build (or Risk build does not beat Safe in DPS):
  if (btnApplyRisk) btnApplyRisk.classList.add('hidden');

  if (bestSafe) {
    activeStorageCombo = bestSafe.combo;
    activeRiskStorageCombo = null;

    const dpsDiff = currDps > 0 ? ((bestSafe.dps / currDps) - 1.0) * 100.0 : 0.0;
    const hpsDiff = currHps > 0 ? ((bestSafe.hps / currHps) - 1.0) * 100.0 : 0.0;
    const dpsSign = dpsDiff >= 0 ? "+" : "";
    const hpsSign = hpsDiff >= 0 ? "+" : "";
    const safeSwapsHtml = generateBuildSwapsHtml(bestSafe.combo);
    const isUpgrade = (bestSafe.score > currScore && bestSafe.dps >= currDps * 0.98);

    if (isUpgrade) {
      resLbl.innerHTML = `
        <div class="sim-verdict-card verdict-take">
          <div class="verdict-header">
            <span class="verdict-badge take">\uD83D\uDEE1\uFE0F FOUND BETTER STORAGE LOADOUT!</span>
            <span class="verdict-diff">${dpsSign}${dpsDiff.toFixed(1)}% DPS</span>
          </div>
          <div class="verdict-stats">
            <div><strong>New Real DPS:</strong> ${formatCombatNumber(bestSafe.dps, 1)} (Current: ${formatCombatNumber(currDps, 1)})</div>
            <div><strong>Multiplier:</strong> ${bestSafe.mult.toFixed(2)}x | <strong>HPS:</strong> ${formatCombatNumber(bestSafe.hps, 1)} (${hpsSign}${hpsDiff.toFixed(1)}%) | <strong>LS:</strong> ${bestSafe.ls.toFixed(1)}%</div>
            <div><strong>Optimal Build Match:</strong> ${bestSafe.matchPct.toFixed(1)}%</div>
          </div>
          ${safeSwapsHtml}
          <button id="btn-opti-card-safe" class="btn-primary btn-apply-all">\u26A1 Apply to Build</button>
        </div>
      `;
      btnApply.textContent = "Apply to Build";
      btnApply.disabled = false;
      document.getElementById('btn-opti-card-safe').addEventListener('click', applyOptimizedCombo);
    } else {
      activeStorageCombo = null;
      resLbl.innerHTML = `
        <div class="sim-verdict-card verdict-neutral">
          <div class="verdict-header">
            <span class="verdict-badge" style="color:#f39c12;">\u2728 CURRENT LOADOUT IS ALREADY OPTIMAL</span>
            <span class="verdict-diff">${dpsSign}${dpsDiff.toFixed(1)}% DPS</span>
          </div>
          <div class="verdict-stats">
            <div><strong>Current DPS:</strong> ${formatCombatNumber(currDps, 1)} | <strong>Mult:</strong> ${currMultObj.dpsMult.toFixed(2)}x | <strong>LS:</strong> ${currCore.stats.ls.toFixed(1)}%</div>
            <div><strong>Best Storage DPS:</strong> ${formatCombatNumber(bestSafe.dps, 1)} | <strong>Match:</strong> ${bestSafe.matchPct.toFixed(1)}%</div>
            <div>Storage pets & mount cannot beat your currently equipped loadout.</div>
          </div>
          ${safeSwapsHtml}
        </div>
      `;
      btnApply.disabled = true;
    }
    return;
  }

  // If no Safe combo reaches 30% LS, but Risk combo exists:
  if (bestRisk) {
    activeStorageCombo = null;
    activeRiskStorageCombo = bestRisk.combo;
    const riskDpsDiff = currDps > 0 ? ((bestRisk.dps / currDps) - 1.0) * 100.0 : 0.0;
    const riskHpsDiff = currHps > 0 ? ((bestRisk.hps / currHps) - 1.0) * 100.0 : 0.0;
    const riskDpsSign = riskDpsDiff >= 0 ? "+" : "";
    const riskHpsSign = riskHpsDiff >= 0 ? "+" : "";
    const riskSwapsHtml = generateBuildSwapsHtml(bestRisk.combo);

    resLbl.innerHTML = `
      <div class="sim-verdict-card verdict-risk">
        <div class="verdict-header">
          <span class="verdict-badge risk">\u26A0\uFE0F NO COMBO REACHES 30% LS \u2014 BEST DPS LOADOUT</span>
          <span class="verdict-diff">${riskDpsSign}${riskDpsDiff.toFixed(1)}% DPS</span>
        </div>
        <div class="risk-warning-banner">\u26A0\uFE0F LIFESTEAL BELOW 30% — TAKE AT YOUR OWN RISK (${bestRisk.ls.toFixed(1)}%)</div>
        <div class="verdict-stats">
          <div><strong>New Real DPS:</strong> ${formatCombatNumber(bestRisk.dps, 1)} (${riskDpsSign}${riskDpsDiff.toFixed(1)}% vs Current)</div>
          <div><strong>Multiplier:</strong> ${bestRisk.mult.toFixed(2)}x | <strong>HPS:</strong> ${formatCombatNumber(bestRisk.hps, 1)} (${riskHpsSign}${riskHpsDiff.toFixed(1)}%) | <strong>LS:</strong> ${bestRisk.ls.toFixed(1)}%</div>
          <div><strong>Optimal Build Match:</strong> ${bestRisk.matchPct.toFixed(1)}%</div>
        </div>
        ${riskSwapsHtml}
        <button id="btn-opti-card-risk" class="btn-glass-cannon btn-apply-all">\uD83D\uDD25 Apply Glass-Cannon Loadout</button>
      </div>
    `;

    btnApply.disabled = true;
    if (btnApplyRisk) {
      btnApplyRisk.classList.remove('hidden');
    }
    document.getElementById('btn-opti-card-risk').addEventListener('click', applyRiskCombo);
    return;
  }

  // Fallback
  activeStorageCombo = null;
  activeRiskStorageCombo = null;
  resLbl.innerHTML = `<span style="color:#dc3545;">No valid combinations found.</span>`;
  btnApply.disabled = true;
  if (btnApplyRisk) btnApplyRisk.classList.add('hidden');
}

function applyOptimizedCombo() {
  if (activeStorageCombo) {
    appState.items[8] = activeStorageCombo[0];
    appState.items[9] = activeStorageCombo[1];
    appState.items[10] = activeStorageCombo[2];
    appState.items[11] = activeStorageCombo[3];
    saveState();
    updateUI();
    closeModals();
  }
}

function applyRiskCombo() {
  if (activeRiskStorageCombo) {
    appState.items[8] = activeRiskStorageCombo[0];
    appState.items[9] = activeRiskStorageCombo[1];
    appState.items[10] = activeRiskStorageCombo[2];
    appState.items[11] = activeRiskStorageCombo[3];
    saveState();
    updateUI();
    closeModals();
  }
}

// --- Build Advisor Engine (Storage Mount & Pets Synergy Analysis) ---

let lastAdvisorResults = [];

/**
 * Parses a single Mount or Pet item string into its rarity, base HP/DMG, and substat rolls.
 */
function parseHybridItemDetails(rawStr, isMount = false) {
  const { rarity, cleanStr } = parseItemRarity(rawStr || "", false);
  let baseHp = 0.0;
  let baseDmg = 0.0;
  let hybridLevel = null;
  let hybridPetType = "Balanced";
  const substats = [];

  if (cleanStr) {
    const parts = cleanStr.split(",").map(p => p.trim());
    for (let p of parts) {
      p = p.toLowerCase();
      if (!p || p === "0") continue;
      const lvMatch = p.match(/^lv\.?\s*([0-9]+)$/);
      if (lvMatch) {
        hybridLevel = Math.max(1, Math.min(100, parseInt(lvMatch[1], 10) || 1));
        continue;
      }
      if (PET_CATALOG_BY_NAME[p]) {
        hybridPetType = PET_CATALOG_BY_NAME[p].type;
        continue;
      }
      if (p === "balanced" || p === "damage" || p === "health") {
        hybridPetType = p.charAt(0).toUpperCase() + p.slice(1);
        continue;
      }
      const m = p.match(/^([0-9.]+)([a-z]+)$/);
      if (!m) continue;
      let val = parseFloat(m[1]);
      const tag = m[2];
      if (tag === "h") baseHp += val;
      else if (tag === "kh") baseHp += val * 1e3;
      else if (tag === "mh") baseHp += val * 1e6;
      else if (tag === "bh") baseHp += val * 1e9;
      else if (tag === "th") baseHp += val * 1e12;
      else if (tag === "d") baseDmg += val;
      else if (tag === "kd") baseDmg += val * 1e3;
      else if (tag === "bd") baseDmg += val * 1e9;
      else if (tag === "td") baseDmg += val * 1e12;
      else if (STAT_NAMES[tag] !== undefined) {
        if (ITEM_CAPS[tag] && val > ITEM_CAPS[tag]) val = ITEM_CAPS[tag];
        substats.push({ tag, val });
      }
    }
  }

  if (hybridLevel !== null) {
    const auto = computeHybridAutoBaseStats(isMount, rarity || "Common", hybridLevel, hybridPetType);
    baseHp = auto.baseHp;
    baseDmg = auto.baseDmg;
  }

  return { raw: rawStr, rarity: rarity || "Common", level: hybridLevel, petType: hybridPetType, baseHp, baseDmg, substats };
}

/**
 * Reduces large storage pools via exact duplicate cap + Pareto dominance + strict hard-capped top/per-tag selection.
 */
function pruneCandidatesForArchetype(parsedList, allowedTagsSet, exactLimit, topLimit, perTagLimit, slotCount = 3, maxTotal = exactLimit) {
  if (!parsedList || parsedList.length === 0) return [];
  const tagsArr = Array.from(allowedTagsSet);

  // 1. Exact duplicate cap on relevant archetype stats + baseHp/baseDmg
  const sigCounts = new Map();
  const deduped = [];
  for (let i = 0; i < parsedList.length; i++) {
    const it = parsedList[i];
    const tagMap = {};
    for (let r = 0; r < it.substats.length; r++) {
      const s = it.substats[r];
      if (allowedTagsSet.has(s.tag)) tagMap[s.tag] = (tagMap[s.tag] || 0) + s.val;
    }
    let sig = `${it.baseHp}|${it.baseDmg}`;
    for (let t = 0; t < tagsArr.length; t++) {
      const v = tagMap[tagsArr[t]];
      if (v > 0) sig += `|${tagsArr[t]}:${v}`;
    }
    const cnt = sigCounts.get(sig) || 0;
    if (cnt < slotCount) {
      sigCounts.set(sig, cnt + 1);
      deduped.push({ it, tagMap });
    }
  }

  // 2. Exact Pareto dominance pruning on allowedTagsSet + baseHp/baseDmg
  let survivors = deduped;
  if (deduped.length > slotCount) {
    const kept = [];
    for (let i = 0; i < deduped.length; i++) {
      const b = deduped[i];
      let doms = 0;
      for (let j = 0; j < deduped.length; j++) {
        if (i === j) continue;
        const a = deduped[j];
        if (a.it.baseHp < b.it.baseHp || a.it.baseDmg < b.it.baseDmg) continue;
        let strict = (a.it.baseHp > b.it.baseHp || a.it.baseDmg > b.it.baseDmg);
        let allGe = true;
        for (let t = 0; t < tagsArr.length; t++) {
          const tg = tagsArr[t];
          const av = a.tagMap[tg] || 0;
          const bv = b.tagMap[tg] || 0;
          if (av < bv) { allGe = false; break; }
          if (av > bv) strict = true;
        }
        if (allGe && strict) {
          doms++;
          if (doms >= slotCount) break;
        }
      }
      if (doms < slotCount) kept.push(b);
    }
    survivors = kept;
  }

  const survivorItems = survivors.map(x => x.it);
  if (survivorItems.length <= exactLimit) return survivorItems;

  const hardCap = Math.max(maxTotal || exactLimit, slotCount);
  let maxPoolHp = 1.0;
  let maxPoolDmg = 1.0;
  for (let i = 0; i < survivorItems.length; i++) {
    if (survivorItems[i].baseHp > maxPoolHp) maxPoolHp = survivorItems[i].baseHp;
    if (survivorItems[i].baseDmg > maxPoolDmg) maxPoolDmg = survivorItems[i].baseDmg;
  }
  const scored = survivorItems.map(item => {
    let score = (item.baseHp / maxPoolHp) * 0.05 + (item.baseDmg / maxPoolDmg) * 0.05;
    for (const r of item.substats) {
      if (allowedTagsSet.has(r.tag)) {
        score += Math.min(r.val / (MAX_ROLLS[r.tag] || 1.0), 1.0);
      }
    }
    return { item, score };
  }).sort((a, b) => b.score - a.score);

  const selected = [];
  const used = new Set();
  for (let i = 0; i < Math.min(topLimit, hardCap, scored.length); i++) {
    selected.push(scored[i].item);
    used.add(scored[i].item);
  }

  for (const tag of allowedTagsSet) {
    if (selected.length >= hardCap) break;
    const byTag = survivorItems
      .filter(it => it.substats.some(s => s.tag === tag))
      .sort((a, b) => {
        const aMax = Math.max(...a.substats.filter(s => s.tag === tag).map(s => s.val));
        const bMax = Math.max(...b.substats.filter(s => s.tag === tag).map(s => s.val));
        return bMax - aMax;
      });
    let added = 0;
    for (const cand of byTag) {
      if (added >= perTagLimit || selected.length >= hardCap) break;
      if (!used.has(cand)) {
        selected.push(cand);
        used.add(cand);
      }
      added++;
    }
  }
  return selected;
}

/**
 * Evaluates a (Mount + 3 Pets) combo against a single 24-slot target variant and simulates 16 Forge slots.
 */
function evaluateComboAgainstVariant(comboItems, variantSlots, archSpec, evalFairyLvl) {
  let baseHp = 0.0;
  let baseDmg = 0.0;
  const rawRolls = [];
  const rawByTag = {};

  for (const item of comboItems) {
    baseHp += item.baseHp;
    baseDmg += item.baseDmg;
    for (const r of item.substats) {
      rawRolls.push(r);
      if (!rawByTag[r.tag]) rawByTag[r.tag] = [];
      rawByTag[r.tag].push(r.val);
    }
  }

  let usableSat = 0.0;
  let usableCount = 0;
  let totalRawSat = 0.0;
  const wastedRolls = [];

  for (const tag in rawByTag) {
    const maxAllowed = variantSlots[tag] || 0;
    const maxRoll = MAX_ROLLS[tag] || 1.0;
    const sorted = rawByTag[tag].slice().sort((a, b) => b - a);
    for (let i = 0; i < sorted.length; i++) {
      const sat = Math.min(sorted[i] / maxRoll, 1.0);
      totalRawSat += sat;
      if (i < maxAllowed) {
        usableSat += sat;
        usableCount++;
      } else {
        wastedRolls.push({ tag, val: sorted[i] });
      }
    }
  }

  const missingByTag = {};
  let missingTotal = 0;
  for (const tag in variantSlots) {
    const req = variantSlots[tag];
    const have = Math.min((rawByTag[tag] || []).length, req);
    const miss = req - have;
    if (miss > 0) {
      missingByTag[tag] = miss;
      missingTotal += miss;
    }
  }

  const coreTags = archSpec.coreTags || [];
  let coreSatSum = 0.0;
  for (const cTag of coreTags) {
    const reqCore = Math.min(variantSlots[cTag] || 0, 2);
    if (reqCore > 0) {
      const rolls = (rawByTag[cTag] || []).slice().sort((a, b) => b - a);
      const maxRoll = MAX_ROLLS[cTag] || 1.0;
      let tagSat = 0.0;
      for (let i = 0; i < Math.min(rolls.length, reqCore); i++) {
        tagSat += Math.min(rolls[i] / maxRoll, 1.0);
      }
      coreSatSum += Math.min(tagSat / reqCore, 1.0);
    }
  }

  const slotBasis = Math.max(rawRolls.length, 7);
  const synergyPct = (usableSat / slotBasis) * 100.0;
  const purityPct = totalRawSat > 0 ? (usableSat / totalRawSat) * 100.0 : 0.0;
  const coreCoveragePct = coreTags.length > 0 ? (coreSatSum / coreTags.length) * 100.0 : 100.0;
  const filledByForge = Math.min(16, missingTotal);
  const forgeShortfall = Math.max(0, missingTotal - 16);
  const maxCeilingPct = ((usableSat + filledByForge) / 24.0) * 100.0;

  // Virtual Forge completion: prioritize essential sustain/fairy/speed stats up to 16 slots
  const priorityOrder = ["ls", "scd", "as", "hp", "md", "dc", "cc", "cd"];
  const virtualForgeRolls = [];
  for (const tag of priorityOrder) {
    const count = missingByTag[tag] || 0;
    for (let i = 0; i < count && virtualForgeRolls.length < 16; i++) {
      virtualForgeRolls.push(`${MAX_ROLLS[tag]}${tag}`);
    }
  }
  for (const tag in missingByTag) {
    if (!priorityOrder.includes(tag)) {
      for (let i = 0; i < missingByTag[tag] && virtualForgeRolls.length < 16; i++) {
        virtualForgeRolls.push(`${MAX_ROLLS[tag]}${tag}`);
      }
    }
  }

  const virtualItems = new Array(12).fill("");
  for (let s = 0; s < 8; s++) {
    const rA = virtualForgeRolls[s * 2] || "";
    const rB = virtualForgeRolls[s * 2 + 1] || "";
    const baseTag = (s === 0 || s === 1 || s === 6 || s === 7) ? "2000000h" : "250000d";
    const parts = [];
    if (s === 5) parts.push(archSpec.weapon || "R");
    parts.push("Quantum");
    parts.push(baseTag);
    if (rA) parts.push(rA);
    if (rB) parts.push(rB);
    virtualItems[s] = parts.join(", ");
  }
  for (let k = 0; k < 4; k++) {
    virtualItems[8 + k] = comboItems[k].raw;
  }

  const vCore = computeCoreStats(virtualItems);
  const vMult = computeMultipliers(vCore.stats, vCore.weaponType, evalFairyLvl, archSpec.fairy);
  const simDps = vCore.totalDmg * vMult.dpsMult;
  const simHp = vCore.totalHp * (1.0 + (vCore.stats.hp / 100.0));
  const simHps = (simDps * (vCore.stats.ls / 100.0)) + (simHp * (vCore.stats.hr / 100.0));

  let altMult = null;
  if (archSpec.altFairies && archSpec.altFairies.includes("Lora")) {
    altMult = computeMultipliers(vCore.stats, vCore.weaponType, evalFairyLvl, "Lora");
  }

  // Subtle scale-invariant base-stat role tie-breaker (works cleanly across ASC 0..3)
  let baseBonus = 0.0;
  if (archSpec.fairy === "Tira" || archSpec.name.includes("Anti-Mira")) {
    baseBonus = Math.min(Math.log10(Math.max(1.0, baseHp)) / 12.0, 1.0) * 1.5;
  } else {
    baseBonus = Math.min(Math.log10(Math.max(1.0, baseDmg)) / 11.0, 1.0) * 1.2;
  }

  const comboPickScore = (usableSat * 100.0) + (coreCoveragePct * 0.25) - (wastedRolls.length * 4.0)
    + (Math.log10(Math.max(1.0, simDps)) * 0.15) + (Math.log10(Math.max(1.0, baseHp)) * 0.10);
  const advisorScore = (synergyPct * 0.86) + (purityPct * 0.08) + (coreCoveragePct * 0.06) + baseBonus;

  return {
    archSpec,
    variantSlots,
    combo: comboItems.map(c => c.raw),
    rawRollsCount: rawRolls.length,
    usableCount,
    usableSat,
    wastedRolls,
    missingByTag,
    missingTotal,
    forgeShortfall,
    synergyPct,
    purityPct,
    coreCoveragePct,
    maxCeilingPct,
    advisorScore,
    comboPickScore,
    baseHp,
    baseDmg,
    vStats: vCore.stats,
    vMult,
    altMult,
    simDps,
    simHp,
    simHps
  };
}

const ADVISOR_VIRTUAL_PRIORITY = ["ls", "scd", "as", "hp", "md", "dc", "cc", "cd"];

/**
 * Ultra-fast numeric scorer for Build Advisor inner loop (identical formula to evaluateComboAgainstVariant,
 * without string construction or regex computeCoreStats calls).
 */
function scoreAdvisorComboFast(m, p0, p1, p2, variantSlots, archSpec, fp) {
  const comboItems = [m, p0, p1, p2];
  let baseHp = 0.0;
  let baseDmg = 0.0;
  const rawByTag = {};
  const statTotals = { md: 0, as: 0, ls: 0, dc: 0, cc: 0, cd: 0, sd: 0, bc: 0, hr: 0, dmg: 0, rd: 0, scd: 0, hp: 0 };

  for (let c = 0; c < 4; c++) {
    const it = comboItems[c];
    baseHp += it.baseHp;
    baseDmg += it.baseDmg;
    const subs = it.substats;
    for (let r = 0; r < subs.length; r++) {
      const s = subs[r];
      statTotals[s.tag] += s.val;
      if (!rawByTag[s.tag]) rawByTag[s.tag] = [s.val];
      else rawByTag[s.tag].push(s.val);
    }
  }

  let usableSat = 0.0;
  let wastedCount = 0;
  for (const tag in rawByTag) {
    const arr = rawByTag[tag];
    if (arr.length > 1) arr.sort((a, b) => b - a);
    const maxAllowed = variantSlots[tag] || 0;
    const maxRoll = MAX_ROLLS[tag] || 1.0;
    for (let i = 0; i < arr.length; i++) {
      if (i < maxAllowed) {
        const sat = arr[i] / maxRoll;
        usableSat += sat > 1.0 ? 1.0 : sat;
      } else {
        wastedCount++;
      }
    }
  }

  const coreTags = archSpec.coreTags || [];
  let coreSatSum = 0.0;
  for (let ci = 0; ci < coreTags.length; ci++) {
    const cTag = coreTags[ci];
    const reqCore = Math.min(variantSlots[cTag] || 0, 2);
    if (reqCore > 0) {
      const arr = rawByTag[cTag];
      if (arr) {
        const maxRoll = MAX_ROLLS[cTag] || 1.0;
        let tagSat = 0.0;
        const lim = arr.length < reqCore ? arr.length : reqCore;
        for (let i = 0; i < lim; i++) {
          const sat = arr[i] / maxRoll;
          tagSat += sat > 1.0 ? 1.0 : sat;
        }
        coreSatSum += Math.min(tagSat / reqCore, 1.0);
      }
    }
  }
  const coreCoveragePct = coreTags.length > 0 ? (coreSatSum / coreTags.length) * 100.0 : 100.0;

  // Virtual Forge completion numerically (4 HP items * 2M = 8M HP, 4 DMG items * 250k = 1M DMG, up to 16 max rolls)
  let forgeLeft = 16;
  for (let pi = 0; pi < ADVISOR_VIRTUAL_PRIORITY.length && forgeLeft > 0; pi++) {
    const tag = ADVISOR_VIRTUAL_PRIORITY[pi];
    const req = variantSlots[tag] || 0;
    if (req <= 0) continue;
    const have = rawByTag[tag] ? Math.min(rawByTag[tag].length, req) : 0;
    const miss = req - have;
    if (miss > 0) {
      const add = miss < forgeLeft ? miss : forgeLeft;
      statTotals[tag] += add * MAX_ROLLS[tag];
      forgeLeft -= add;
    }
  }
  if (forgeLeft > 0) {
    for (const tag in variantSlots) {
      if (forgeLeft <= 0) break;
      if (ADVISOR_VIRTUAL_PRIORITY.includes(tag)) continue;
      const req = variantSlots[tag];
      const have = rawByTag[tag] ? Math.min(rawByTag[tag].length, req) : 0;
      const miss = req - have;
      if (miss > 0) {
        const add = miss < forgeLeft ? miss : forgeLeft;
        statTotals[tag] += add * MAX_ROLLS[tag];
        forgeLeft -= add;
      }
    }
  }

  const isMelee = archSpec.weapon === 'M';
  const isRanged = !isMelee;
  const met = evalCombatMetricsFast(
    1000000.0 + baseDmg,
    8000000.0 + baseHp,
    statTotals.md, statTotals.rd, statTotals.dmg,
    statTotals.dc, statTotals.cc, statTotals.cd,
    statTotals.as, statTotals.ls, statTotals.hr,
    statTotals.scd, statTotals.hp,
    isMelee, isRanged, fp
  );

  return (usableSat * 100.0) + (coreCoveragePct * 0.25) - (wastedCount * 4.0)
    + (Math.log10(Math.max(1.0, met.dps)) * 0.15) + (Math.log10(Math.max(1.0, baseHp)) * 0.10);
}

/**
 * Finds the best (1 Mount + 3 Pets) combination from storage for a single Target Build archetype.
 */
function evaluateArchetypeBestCombo(archSpec, parsedMounts, parsedPets, evalFairyLvl) {
  const variants = archSpec.variants && archSpec.variants.length > 0 ? archSpec.variants : [archSpec.slots];
  const allowedTags = new Set();
  for (const v of variants) {
    for (const t in v) allowedTags.add(t);
  }

  const candMounts = pruneCandidatesForArchetype(parsedMounts, allowedTags, 10, 6, 2, 1, 10);
  const candPets = pruneCandidatesForArchetype(parsedPets, allowedTags, 16, 10, 2, 3, 16);
  const mLen = candMounts.length;
  const pLen = candPets.length;
  if (mLen === 0 || pLen < 3) return null;

  const fp = makeFairyFastParams(evalFairyLvl, archSpec.fairy);
  let bestScore = -1e18;
  let bestTuple = null;

  for (let mi = 0; mi < mLen; mi++) {
    const m = candMounts[mi];
    for (let i = 0; i < pLen - 2; i++) {
      const p0 = candPets[i];
      for (let j = i + 1; j < pLen - 1; j++) {
        const p1 = candPets[j];
        for (let k = j + 1; k < pLen; k++) {
          const p2 = candPets[k];
          for (let vi = 0; vi < variants.length; vi++) {
            const sc = scoreAdvisorComboFast(m, p0, p1, p2, variants[vi], archSpec, fp);
            if (sc > bestScore) {
              bestScore = sc;
              bestTuple = [m, p0, p1, p2, variants[vi]];
            }
          }
        }
      }
    }
  }

  if (!bestTuple) return null;
  return evaluateComboAgainstVariant([bestTuple[0], bestTuple[1], bestTuple[2], bestTuple[3]], bestTuple[4], archSpec, evalFairyLvl);
}

function openBuildAdvisorModal() {
  const mounts = appState.mount_storage.filter(Boolean);
  const pets = appState.pet_storage.filter(Boolean);
  const evalLvl = appState.fairy_lvl > 0 ? appState.fairy_lvl : 20;

  const summaryEl = document.getElementById('advisor-pool-summary');
  if (summaryEl) {
    summaryEl.innerHTML = `
      Evaluates <b>ONLY</b> Mounts &amp; Pets saved in <b>Storage</b> (ignores your 8 Forge items) across the 6 Target Builds.<br>
      <span style="color:#1abc9c; font-weight:700;">📦 Storage Pool: ${mounts.length} Mount(s) | ${pets.length} Pet(s) | Eval Fairy Lvl: ${evalLvl}</span>
    `;
  }

  document.getElementById('advisor-modal').classList.remove('hidden');
}

function applyAdvisorRecommendation(rankIdx, shouldEquipPets) {
  const rec = lastAdvisorResults[rankIdx];
  if (!rec) return;

  appState.target_build = rec.archSpec.name;
  appState.fairy_type = rec.archSpec.fairy;
  if (appState.fairy_type !== "None" && appState.fairy_lvl === 0) {
    appState.fairy_lvl = 20.0;
  }

  if (shouldEquipPets && rec.combo && rec.combo.length === 4) {
    appState.items[8] = rec.combo[0];
    appState.items[9] = rec.combo[1];
    appState.items[10] = rec.combo[2];
    appState.items[11] = rec.combo[3];
  }

  syncConfigControlsFromState();
  saveState();
  updateUI();
  closeModals();
}

function renderAdvisorResults(results, evalLvl) {
  const resLbl = document.getElementById('advisor-result-lbl');
  if (!results || results.length === 0) {
    resLbl.innerHTML = `<span style="color:#dc3545;">No build archetypes could be evaluated.</span>`;
    return;
  }

  const winner = results[0];
  const weaponLabel = winner.archSpec.weapon === "M" ? "⚔️ MELEE" : "🏹 RANGED";
  const weaponClass = winner.archSpec.weapon === "M" ? "weapon-m" : "weapon-r";
  const fairyLabel = winner.archSpec.altFairies && winner.archSpec.altFairies.length > 0
    ? `${winner.archSpec.fairy} / ${winner.archSpec.altFairies.join("/")}`
    : winner.archSpec.fairy;

  let specialMetricLbl = "Projected DPS Mult";
  let specialMetricVal = `${winner.vMult.dpsMult.toFixed(1)}x`;
  if (winner.archSpec.fairy === "Mira") {
    specialMetricLbl = "Anti-Crit (Mira)";
    specialMetricVal = `-${winner.vMult.critReduction.toFixed(0)}% Crit DMG`;
  } else if (winner.archSpec.fairy === "Tira") {
    specialMetricLbl = "Tira Bonus DMG";
    specialMetricVal = `+${winner.vMult.tiraDmgBoost.toFixed(0)}% (+${winner.vStats.hp.toFixed(0)}% HP)`;
  } else if (winner.archSpec.fairy === "Lora") {
    specialMetricLbl = "Lora 5th Hit";
    specialMetricVal = `+${winner.vMult.loraBoost.toFixed(0)}% DMG`;
  }

  const flexNote = winner.altMult
    ? ` <span style="color:#95a5a6; font-size:0.75rem;">(or ${winner.altMult.dpsMult.toFixed(1)}x w/ Lora)</span>`
    : "";

  const petSlotsHtml = [
    { lbl: "MOUNT", raw: winner.combo[0] },
    { lbl: "PET 1", raw: winner.combo[1] },
    { lbl: "PET 2", raw: winner.combo[2] },
    { lbl: "PET 3", raw: winner.combo[3] }
  ].map(entry => {
    const { rarity } = parseItemRarity(entry.raw, false);
    const rCfg = rarity && PET_RARITIES[rarity] ? PET_RARITIES[rarity] : { color: "#bdc3c7", name: rarity || "Common" };
    return `
      <div class="advisor-pet-item">
        <span class="advisor-slot-tag">${entry.lbl}</span>
        <span class="rarity-badge" style="background:${rCfg.color}; color:#121217;">${rCfg.name.toUpperCase()}</span>
        <span>${formatItemSummary(entry.raw, entry.lbl === "MOUNT").replace(/^\[[^\]]+\]\s*/, "")}</span>
      </div>
    `;
  }).join("");

  const missingChips = Object.keys(winner.missingByTag).map(tag => {
    const name = STAT_NAMES[tag] || tag.toUpperCase();
    return `<span class="forge-todo-chip">${winner.missingByTag[tag]}x ${name}</span>`;
  }).join("");

  const wastedHtml = winner.wastedRolls.length > 0
    ? `<div class="advisor-wasted-note">⚠️ Wasted rolls on these pets for this build: ${winner.wastedRolls.map(w => `${w.val}${(STAT_NAMES[w.tag] || w.tag).toUpperCase()}`).join(", ")}</div>`
    : `<div style="font-size:0.76rem; color:#2ecc71; margin-top:4px;">✨ 0 wasted pet/mount substat rolls — 100% clean synergy!</div>`;

  const shortfallHtml = winner.forgeShortfall > 0
    ? `<div class="advisor-wasted-note">ℹ️ Note: Pets + Mount provide ${winner.usableCount} matching slots + 16 Forge slots = ${(winner.usableCount + 16)}/24 total (${winner.maxCeilingPct.toFixed(1)}% max ceiling).</div>`
    : "";

  const rankingHtml = results.map((r, idx) => {
    const isWin = idx === 0;
    const wTag = r.archSpec.weapon === "M" ? "MELEE" : "RANGED";
    const fTag = r.archSpec.altFairies && r.archSpec.altFairies.length > 0
      ? `${r.archSpec.fairy}/${r.archSpec.altFairies.join("/")}`
      : r.archSpec.fairy;
    const barColor = r.synergyPct >= 75 ? "#1abc9c" : (r.synergyPct >= 45 ? "#f39c12" : "#e74c3c");
    const wasteSummary = r.wastedRolls.length === 0
      ? "0 wasted rolls"
      : `${r.wastedRolls.length} wasted (${r.wastedRolls.map(w => w.tag.toUpperCase()).join(", ")})`;

    return `
      <div class="advisor-rank-card ${isWin ? "is-winner" : ""}">
        <div class="advisor-rank-top">
          <div class="advisor-rank-name">#${idx + 1} ${r.archSpec.name} <span style="font-size:0.72rem; color:#95a5a6; font-weight:600;">[${wTag} • ${fTag}]</span></div>
          <div style="display:flex; align-items:center; gap:8px;">
            <span style="font-weight:800; font-size:0.84rem; color:${barColor};">${r.synergyPct.toFixed(1)}% Pet Fit</span>
            <button class="btn-sm btn-edit" onclick="applyAdvisorRecommendation(${idx}, false)">Set Target</button>
          </div>
        </div>
        <div class="advisor-rank-bar-wrap">
          <div class="advisor-rank-bar-fill" style="width:${Math.min(r.synergyPct, 100).toFixed(1)}%; background:${barColor};"></div>
        </div>
        <div class="advisor-rank-details">
          <span>Target: ${r.archSpec.summary}</span>
          <span>${r.usableCount}/${r.rawRollsCount} usable slots • ${wasteSummary} • Sim Mult: <b>${r.vMult.dpsMult.toFixed(1)}x</b></span>
        </div>
      </div>
    `;
  }).join("");

  resLbl.innerHTML = `
    <div class="advisor-winner-card">
      <div class="advisor-winner-header">
        <div>
          <div style="font-size:0.72rem; color:#95a5a6; font-weight:800; letter-spacing:0.6px; text-transform:uppercase;">🏆 RECOMMENDED DIRECTION</div>
          <div class="advisor-winner-title">${winner.archSpec.name}</div>
          <div class="advisor-meta-badges" style="margin-top:4px;">
            <span class="advisor-pill ${weaponClass}">${weaponLabel}</span>
            <span class="advisor-pill fairy">🧚 Fairy: ${fairyLabel} (Lvl ${evalLvl})</span>
          </div>
        </div>
        <div class="advisor-score-badge">
          Pet Fit: ${winner.synergyPct.toFixed(1)}%
        </div>
      </div>

      <div class="advisor-metrics-row">
        <div class="advisor-metric-box">
          <span class="advisor-metric-lbl">Usable Pet Slots</span>
          <span class="advisor-metric-val">${winner.usableCount} / ${winner.rawRollsCount} (${winner.usableSat.toFixed(1)} sat.)</span>
        </div>
        <div class="advisor-metric-box">
          <span class="advisor-metric-lbl">Build Ceiling (w/ Forge)</span>
          <span class="advisor-metric-val">${winner.maxCeilingPct.toFixed(1)}%</span>
        </div>
        <div class="advisor-metric-box">
          <span class="advisor-metric-lbl">Proj. Combat Mult</span>
          <span class="advisor-metric-val">${winner.vMult.dpsMult.toFixed(1)}x${flexNote}</span>
        </div>
        <div class="advisor-metric-box">
          <span class="advisor-metric-lbl">${specialMetricLbl}</span>
          <span class="advisor-metric-val">${specialMetricVal}</span>
        </div>
      </div>

      <div class="advisor-subbox">
        <div class="advisor-subbox-title">🐾 Best Storage Core (1 Mount + 3 Pets)</div>
        <div class="advisor-pet-list">${petSlotsHtml}</div>
        ${wastedHtml}
      </div>

      <div class="advisor-subbox">
        <div class="advisor-subbox-title">🔨 What to Craft in Forge (Remaining ${Math.min(16, winner.missingTotal)} of ${winner.missingTotal} Needed Slots)</div>
        <div class="forge-todo-grid">${missingChips || '<span style="color:#2ecc71; font-size:0.8rem;">All slots already covered!</span>'}</div>
        ${shortfallHtml}
      </div>

      <div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:4px;">
        <button id="btn-advisor-apply-target" class="btn-advisor" style="flex:1; padding:10px;">✅ Set as Target Build &amp; Fairy</button>
        <button id="btn-advisor-apply-both" class="btn-primary" style="flex:1; padding:10px;">⚡ Set Target &amp; Equip Pets</button>
      </div>
    </div>

    <div class="advisor-ranking-section">
      <div class="advisor-ranking-title">📊 ALL 6 TARGET BUILDS COMPARISON (STORAGE ONLY)</div>
      <div class="advisor-rank-list">${rankingHtml}</div>
    </div>
  `;

  document.getElementById('btn-advisor-apply-target').addEventListener('click', () => applyAdvisorRecommendation(0, false));
  document.getElementById('btn-advisor-apply-both').addEventListener('click', () => applyAdvisorRecommendation(0, true));
}

function runBuildAdvisor() {
  const mountsRaw = appState.mount_storage.filter(Boolean);
  const petsRaw = appState.pet_storage.filter(Boolean);
  const resLbl = document.getElementById('advisor-result-lbl');

  if (mountsRaw.length === 0 || petsRaw.length < 3) {
    resLbl.innerHTML = `<span style="color:#dc3545; font-weight:700;">ERROR: You need at least 1 Mount and 3 Pets in Storage! (Evaluates Storage only to prevent duplicate counting.)</span>`;
    return;
  }

  const evalFairyLvl = appState.fairy_lvl > 0 ? appState.fairy_lvl : 20.0;
  const parsedMounts = mountsRaw.map(m => parseHybridItemDetails(m, true));
  const parsedPets = petsRaw.map(p => parseHybridItemDetails(p, false));

  const advisorSpecs = Object.values(TARGET_BUILD_SPECS).filter(s => s.isAdvisorBuild);
  const results = [];

  for (const spec of advisorSpecs) {
    const evalRes = evaluateArchetypeBestCombo(spec, parsedMounts, parsedPets, evalFairyLvl);
    if (evalRes) results.push(evalRes);
  }

  results.sort((a, b) => {
    if (Math.abs(b.advisorScore - a.advisorScore) > 0.05) return b.advisorScore - a.advisorScore;
    return b.synergyPct - a.synergyPct;
  });

  lastAdvisorResults = results;
  renderAdvisorResults(results, evalFairyLvl);
}

function syncConfigControlsFromState() {
  const targetSelect = document.getElementById('select-target-build');
  const fairyTypeSelect = document.getElementById('select-fairy-type');
  const fairyInp = document.getElementById('inp-fairy-lvl');
  const auditChk = document.getElementById('chk-forge-audit');
  if (targetSelect) targetSelect.value = appState.target_build;
  if (fairyTypeSelect) fairyTypeSelect.value = appState.fairy_type || "Lora";
  if (fairyInp) fairyInp.value = appState.fairy_lvl;
  if (auditChk) auditChk.checked = !!appState.forge_audit_enabled;
  syncAscensionToggleUI();
}

function openImportExportModal() {
  document.getElementById('json-area').value = JSON.stringify(appState, null, 2);
  document.getElementById('import-export-modal').classList.remove('hidden');
}

function handleJsonImport() {
  try {
    const raw = document.getElementById('json-area').value.trim();
    if (!raw) return alert("Please paste valid JSON!");
    const data = JSON.parse(raw);
    if (!data || typeof data !== 'object') throw new Error("Invalid format");

    const version = data.format_version || 1;
    appState.fairy_type = data.fairy_type || "Lora";
    appState.fairy_lvl = data.fairy_lvl !== undefined ? Math.min(parseFloat(data.fairy_lvl) || 0, 20.0) : 20.0;
    let impTarget = data.target_build || "Ranged Flex (Mira/Lora)";
    if (impTarget === "Post-Quantum Ranged" || impTarget === "Post-Quantum Ranged (Fairy)") impTarget = "Ranged Flex (Mira/Lora)";
    if (impTarget === "Post-Quantum Melee" || impTarget === "Post-Quantum Melee (Fairy)" || impTarget === "Melee Flex Hybryda (Max DPS)") impTarget = "Melee Flex Hybrid (Max DPS)";
    if (!BENCHMARKS[impTarget]) impTarget = "Ranged Flex (Mira/Lora)";
    appState.target_build = impTarget;
    appState.items = Array.isArray(data.items) ? data.items : [...DEFAULT_STATE.items];
    while (appState.items.length < 12) appState.items.push("");
    appState.mount_storage = Array.isArray(data.mount_storage) ? data.mount_storage : [];
    appState.pet_storage = Array.isArray(data.pet_storage) ? data.pet_storage : [];
    if (data.player_tech_tree && typeof data.player_tech_tree === 'object') {
      appState.player_tech_tree = data.player_tech_tree;
    }
    if (data.clan_tech && typeof data.clan_tech === 'object') {
      const clamp20 = (v) => Math.max(0, Math.min(parseInt(v, 10) || 0, 20));
      appState.clan_tech = {
        mountHp: clamp20(data.clan_tech.mountHp),
        mountDmg: clamp20(data.clan_tech.mountDmg),
        petHp: clamp20(data.clan_tech.petHp),
        petDmg: clamp20(data.clan_tech.petDmg)
      };
    } else {
      appState.clan_tech = { mountHp: 0, mountDmg: 0, petHp: 0, petDmg: 0 };
    }
    appState.mount_asc_lvl = Math.max(0, Math.min(3, parseInt(data.mount_asc_lvl, 10) || 0));
    appState.pet_asc_lvl = Math.max(0, Math.min(3, parseInt(data.pet_asc_lvl, 10) || 0));
    if (data.ascension_calc && typeof data.ascension_calc === 'object') {
      appState.ascension_calc = data.ascension_calc;
    }
    if (typeof data.forge_audit_enabled === 'boolean') {
      appState.forge_audit_enabled = data.forge_audit_enabled;
    }
    appState.locked_slots = Array.isArray(data.locked_slots)
      ? Array.from({ length: 8 }, (_, idx) => Boolean(data.locked_slots[idx]) && Boolean(appState.items[idx]))
      : [false, false, false, false, false, false, false, false];

    if (version < 2) {
      appState.items = appState.items.map(migrateLegacyItemString);
      appState.mount_storage = appState.mount_storage.map(migrateLegacyItemString);
      appState.pet_storage = appState.pet_storage.map(migrateLegacyItemString);
    }

    syncConfigControlsFromState();
    saveState();
    closeModals();
    updateUI();
    alert("Build and storage imported successfully!");
  } catch (e) {
    alert("Error parsing JSON: " + e.message);
  }
}

function downloadJsonFile() {
  const jsonStr = JSON.stringify(appState, null, 2);
  const blob = new Blob([jsonStr], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "forge_master_build.json";
  a.click();
  URL.revokeObjectURL(url);
}

function copyJsonToClipboard() {
  const txt = JSON.stringify(appState, null, 2);
  navigator.clipboard.writeText(txt).then(() => {
    alert("JSON copied to clipboard!");
  }).catch(() => {
    alert("Could not copy automatically. You can manually copy from the text box.");
  });
}

function closeStorageItemModal() {
  const itemModal = document.getElementById('storage-item-modal');
  if (itemModal) itemModal.classList.add('hidden');
}

function closeModals() {
  document.querySelectorAll('.modal-overlay').forEach(m => m.classList.add('hidden'));
}

// --- App Initialization & Event Listeners ---

window.addEventListener('DOMContentLoaded', () => {
  loadState();

  // Target Build, Fairy Type & Level controls
  const targetSelect = document.getElementById('select-target-build');
  const fairyTypeSelect = document.getElementById('select-fairy-type');
  const fairyInp = document.getElementById('inp-fairy-lvl');

  targetSelect.innerHTML = Object.keys(BENCHMARKS).map(k => `<option value="${k}">${k}</option>`).join("");
  syncConfigControlsFromState();

  targetSelect.addEventListener('change', (e) => {
    appState.target_build = e.target.value;
    const spec = TARGET_BUILD_SPECS[appState.target_build];
    if (spec) {
      if (spec.fairy === "None") {
        appState.fairy_type = "None";
        appState.fairy_lvl = 0.0;
      } else {
        const allowedFairies = [spec.fairy, ...(spec.altFairies || [])];
        if (!allowedFairies.includes(appState.fairy_type)) {
          appState.fairy_type = spec.fairy;
        }
        if (appState.fairy_lvl === 0) {
          appState.fairy_lvl = 20.0;
        }
      }
      syncConfigControlsFromState();
    }
    saveState();
    updateUI();
  });

  if (fairyTypeSelect) {
    fairyTypeSelect.addEventListener('change', (e) => {
      appState.fairy_type = e.target.value;
      if (appState.fairy_type === "None") {
        appState.fairy_lvl = 0.0;
        if (fairyInp) fairyInp.value = 0;
      } else if (appState.fairy_lvl === 0) {
        appState.fairy_lvl = 20.0;
        if (fairyInp) fairyInp.value = 20;
      }
      updateUI();
    });
  }

  fairyInp.max = 20;
  fairyInp.addEventListener('input', (e) => {
    let v = parseFloat(e.target.value);
    if (isNaN(v)) v = 0;
    if (v > 20) v = 20;
    if (v < 0) v = 0;
    appState.fairy_lvl = v;
    updateUI();
  });

  // Forge Gear Audit toggle
  const auditChk = document.getElementById('chk-forge-audit');
  if (auditChk) {
    auditChk.addEventListener('change', (e) => {
      appState.forge_audit_enabled = !!e.target.checked;
      saveState();
      updateUI();
    });
  }

  // Global Mount & Pet Ascension switches (ASC 1 / ASC 2 / ASC 3, mutually exclusive per category)
  document.querySelectorAll('.asc-toggle-chk').forEach(chk => {
    chk.addEventListener('change', (e) => {
      const el = e.target;
      setAscensionToggle(el.dataset.kind, parseInt(el.dataset.lvl, 10), el.checked);
    });
  });

  // Live auto-stats previews & rarity-filtered Pet dropdowns
  const calibRaritySel = document.getElementById('calib-rarity-select');
  const calibLvlInp = document.getElementById('inp-calib-lvl');
  const calibPetTypeSel = document.getElementById('sel-calib-pet-type');
  if (calibRaritySel) {
    calibRaritySel.addEventListener('change', () => {
      if (currentCalibrationSlot !== null && currentCalibrationSlot >= 9 && calibPetTypeSel) {
        populatePetSelectForRarity(calibPetTypeSel, calibRaritySel.value);
      }
      updateCalibAutoStatsPreview();
    });
  }
  if (calibLvlInp) calibLvlInp.addEventListener('input', updateCalibAutoStatsPreview);
  if (calibPetTypeSel) calibPetTypeSel.addEventListener('change', updateCalibAutoStatsPreview);

  const storageRaritySel = document.getElementById('storage-rarity-select');
  const storageLvlInp = document.getElementById('inp-storage-lvl');
  const storagePetTypeSel = document.getElementById('sel-storage-pet-type');
  if (storageRaritySel) {
    storageRaritySel.addEventListener('change', () => {
      if (currentStorageItem && !currentStorageItem.isMount && storagePetTypeSel) {
        populatePetSelectForRarity(storagePetTypeSel, storageRaritySel.value);
      }
      updateStorageAutoStatsPreview();
    });
  }
  if (storageLvlInp) storageLvlInp.addEventListener('input', updateStorageAutoStatsPreview);
  if (storagePetTypeSel) storagePetTypeSel.addEventListener('change', updateStorageAutoStatsPreview);

  // Initialize 2-dropdown substat pickers for Calibration & Storage modals
  bindSubstatPairListeners('calib');
  bindSubstatPairListeners('storage');

  // Weapon toggle buttons in modal
  document.getElementById('btn-wp-m').addEventListener('click', () => setWeaponButtonActive('M'));
  document.getElementById('btn-wp-r').addEventListener('click', () => setWeaponButtonActive('R'));

  // Calibration buttons
  const btnClearCalib = document.getElementById('btn-clear-calib');
  if (btnClearCalib) btnClearCalib.addEventListener('click', clearCalibrationForm);
  document.getElementById('btn-sim-swap').addEventListener('click', runUnifiedSwapSimulation);
  document.getElementById('btn-save-calib').addEventListener('click', saveCalibrationToBuild);

  // Storage & Build Advisor buttons
  const btnOpenAdvisor = document.getElementById('btn-open-advisor');
  if (btnOpenAdvisor) btnOpenAdvisor.addEventListener('click', openBuildAdvisorModal);
  const btnRunAdvisor = document.getElementById('btn-run-advisor');
  if (btnRunAdvisor) btnRunAdvisor.addEventListener('click', runBuildAdvisor);

  document.getElementById('btn-open-storage').addEventListener('click', openStorageModal);
  document.getElementById('btn-add-mount').addEventListener('click', () => openStorageItemEdit(null, true));
  document.getElementById('btn-add-pet').addEventListener('click', () => openStorageItemEdit(null, false));
  document.getElementById('btn-run-opti').addEventListener('click', runStorageOptimization);
  document.getElementById('btn-apply-opti').addEventListener('click', applyOptimizedCombo);
  const btnApplyRisk = document.getElementById('btn-apply-risk-opti');
  if (btnApplyRisk) {
    btnApplyRisk.addEventListener('click', applyRiskCombo);
  }
  document.getElementById('btn-save-storage-item').addEventListener('click', saveStorageItem);

  // Top Action buttons
  document.getElementById('btn-import-export').addEventListener('click', openImportExportModal);
  document.getElementById('btn-json-import').addEventListener('click', handleJsonImport);
  document.getElementById('btn-json-download').addEventListener('click', downloadJsonFile);
  document.getElementById('btn-json-copy').addEventListener('click', copyJsonToClipboard);

  const fileInput = document.getElementById('inp-json-file');
  const browseBtn = document.getElementById('btn-browse-json');
  const fileNameLbl = document.getElementById('lbl-file-name');

  if (browseBtn && fileInput) {
    browseBtn.addEventListener('click', () => fileInput.click());
    fileInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (file) {
        fileNameLbl.textContent = file.name;
        const reader = new FileReader();
        reader.onload = (evt) => {
          document.getElementById('json-area').value = evt.target.result;
        };
        reader.readAsText(file);
      }
    });
  }

  document.getElementById('btn-open-info').addEventListener('click', () => {
    document.getElementById('info-modal').classList.remove('hidden');
  });

  const chkDismissNotes = document.getElementById('chk-dismiss-notes');
  if (chkDismissNotes) {
    chkDismissNotes.checked = (localStorage.getItem(NOTES_DISMISS_STORAGE_KEY) === CURRENT_NOTES_VERSION);
    chkDismissNotes.addEventListener('change', (e) => {
      if (e.target.checked) {
        localStorage.setItem(NOTES_DISMISS_STORAGE_KEY, CURRENT_NOTES_VERSION);
      } else {
        localStorage.removeItem(NOTES_DISMISS_STORAGE_KEY);
      }
    });
  }

  document.getElementById('btn-open-notes').addEventListener('click', () => {
    if (chkDismissNotes) {
      chkDismissNotes.checked = (localStorage.getItem(NOTES_DISMISS_STORAGE_KEY) === CURRENT_NOTES_VERSION);
    }
    document.getElementById('notes-modal').classList.remove('hidden');
  });
  const btnOpenHof = document.getElementById('btn-open-hof');
  if (btnOpenHof) {
    btnOpenHof.addEventListener('click', () => {
      document.getElementById('hof-modal').classList.remove('hidden');
    });
  }

  // Slot clicks
  for (let i = 0; i < 12; i++) {
    const btn = document.getElementById(`slot-btn-${i}`);
    if (btn) {
      btn.addEventListener('click', () => openCalibrationModal(i));
    }
  }

  // Close modals on click background or close button
  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.querySelectorAll('.btn-close-modal').forEach(closeBtn => {
      closeBtn.addEventListener('click', () => {
        overlay.classList.add('hidden');
      });
    });

    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        overlay.classList.add('hidden');
      }
    });
  });

  // Register PWA Service Worker if supported
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').then(reg => {
      reg.update().catch(() => {});
    }).catch(err => {
      console.log('SW registration error:', err);
    });
  }

  updateUI();

  // Auto-open Updates & Patch Notes on visit unless dismissed for this version
  if (localStorage.getItem(NOTES_DISMISS_STORAGE_KEY) !== CURRENT_NOTES_VERSION) {
    const notesModal = document.getElementById('notes-modal');
    if (notesModal) notesModal.classList.remove('hidden');
  }
});
