// --- Player Tech Tree Optimizer Module (100% F2P, All 271 Nodes T1-T6) ---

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
  },
  {
    tier: 5, label: "T6",
    costs: [15000, 17000, 20000, 25000, 30000],
    times: [388183, 427002, 469702, 516672, 568339]
  }
];

const TECH_NODE_META = {
  // Forge Branch
  ForgeTimerSpeed: { name: "Forge Timer Speed", short: "Forge Spd", perLvl: 2, unit: "%" },
  ForgeUpgradeCost: { name: "Forge Upgrade Cost", short: "Forge Cost", perLvl: 1, unit: "%" },
  EquipmentSellPrice: { name: "Equipment Sell Price", short: "Sell Price", perLvl: 1, unit: "%" },
  HammerThiefHammerReward: { name: "Hammer Thief Hammer", short: "Thief Ham.", perLvl: 1, unit: "%" },
  HammerThiefCoinReward: { name: "Hammer Thief Coin", short: "Thief Coin", perLvl: 1, unit: "%" },
  AutoForge: { name: "Auto Forge", short: "Auto Forge", perLvl: 1, unit: "", maxLvl: 1 },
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

  // Skills & Pets Branch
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
  HeroicEggTimer: { name: "Heroic Egg Timer", short: "Heroic Egg", perLvl: 60, unit: "%" },
  InfiniteEggTimer: { name: "Infinite Egg Timer", short: "Infinite Egg", perLvl: 60, unit: "%" },
  EternalEggTimer: { name: "Eternal Egg Timer", short: "Eternal Egg", perLvl: 60, unit: "%" },
  ExtraEggChance: { name: "Extra Egg Chance", short: "Extra Egg", perLvl: 2, unit: "%" },
  GhostTownSkillBonus: { name: "Ghost Town Skill Bonus", short: "Ghost Skill", perLvl: 1, unit: "%" },
  ZombieRushTechPotions: { name: "Zombie Rush Tech Potions", short: "Zombie Pot.", perLvl: 2, unit: "%" }
};

/**
 * Generates exact 271 Player Tech Tree nodes with verified prerequisites and 3-column layer layout.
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

  // 1. FORGE (57 nodes, T1-T6)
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
  forge.push(makeNode("forge", 50, 5, 35, 0, "ForgeTimerSpeed", [48]));
  forge.push(makeNode("forge", 51, 5, 35, 2, "ForgeUpgradeCost", [49]));
  forge.push(makeNode("forge", 52, 5, 36, 1, "EquipmentSellPrice", [50, 51]));
  forge.push(makeNode("forge", 53, 5, 37, 0, "HammerThiefHammerReward", [52]));
  forge.push(makeNode("forge", 54, 5, 37, 2, "HammerThiefCoinReward", [52]));
  forge.push(makeNode("forge", 55, 5, 38, 0, "CoinOfflineReward", [53]));
  forge.push(makeNode("forge", 56, 5, 38, 2, "HammerOfflineReward", [54]));

  // 2. POWER (111 nodes, T1-T6)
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
  power.push(makeNode("power", 100, 5, 60, 0, "WeaponBonus", [99]));
  power.push(makeNode("power", 101, 5, 60, 2, "HelmetBonus", [99]));
  power.push(makeNode("power", 102, 5, 61, 0, "GloveBonus", [100]));
  power.push(makeNode("power", 103, 5, 61, 2, "BodyBonus", [101]));
  power.push(makeNode("power", 104, 5, 62, 0, "NecklaceBonus", [102]));
  power.push(makeNode("power", 105, 5, 62, 2, "ShoeBonus", [103]));
  power.push(makeNode("power", 106, 5, 63, 0, "RingBonus", [104]));
  power.push(makeNode("power", 107, 5, 63, 2, "BeltBonus", [105]));
  power.push(makeNode("power", 108, 5, 64, 1, "MountDamage", [106, 107]));
  power.push(makeNode("power", 109, 5, 65, 1, "MountHealth", [108]));
  power.push(makeNode("power", 110, 5, 66, 1, "MountSummonCost", [109]));

  // 3. SKILLS & PETS (103 nodes, T1-T6)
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
  skills.push(makeNode("skills", 85, 5, 55, 1, "SkillDamage", [83, 84]));
  skills.push(makeNode("skills", 86, 5, 56, 0, "SkillPassiveDamage", [85]));
  skills.push(makeNode("skills", 87, 5, 56, 2, "SkillPassiveHealth", [85]));
  skills.push(makeNode("skills", 88, 5, 57, 1, "TechNodeUpgradeCost", [86, 87]));
  skills.push(makeNode("skills", 89, 5, 58, 0, "PetBonusDamage", [88]));
  skills.push(makeNode("skills", 90, 5, 58, 2, "PetBonusHealth", [88]));
  skills.push(makeNode("skills", 91, 5, 59, 1, "SkillSummonCost", [89, 90]));
  skills.push(makeNode("skills", 92, 5, 60, 0, "CommonEggTimer", [91]));
  skills.push(makeNode("skills", 93, 5, 60, 2, "RareEggTimer", [91]));
  skills.push(makeNode("skills", 94, 5, 61, 0, "EpicEggTimer", [92]));
  skills.push(makeNode("skills", 95, 5, 61, 2, "LegendaryEggTimer", [93]));
  skills.push(makeNode("skills", 96, 5, 62, 0, "UltimateEggTimer", [94]));
  skills.push(makeNode("skills", 97, 5, 62, 2, "MythicEggTimer", [95]));
  skills.push(makeNode("skills", 98, 5, 63, 0, "HeroicEggTimer", [96]));
  skills.push(makeNode("skills", 99, 5, 63, 2, "InfiniteEggTimer", [97]));
  skills.push(makeNode("skills", 100, 5, 64, 1, "EternalEggTimer", [98, 99]));
  skills.push(makeNode("skills", 101, 5, 65, 0, "GhostTownSkillBonus", [100]));
  skills.push(makeNode("skills", 102, 5, 65, 2, "ZombieRushTechPotions", [100]));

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

// UI State for Tech Tree Modal
let activeTechTab = "forge";
let activeTechPlan = { steps: [], byKey: {}, totalCost: 0, totalTimeSec: 0 };

function getDefaultPlayerTechState() {
  return {
    goal: "pet_asc",
    bottleneck: "balanced",
    stage: "pre_asc3",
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
  if (!["pre_asc3", "asc3_plus"].includes(st.stage)) st.stage = "pre_asc3";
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

function incrementTechNode(branchKey, nodeId) {
  const st = ensurePlayerTechState();
  const node = PLAYER_TECH_BRANCHES[branchKey][nodeId];
  const cur = st[branchKey][nodeId] || 0;
  if (cur >= node.maxLvl) return;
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
  if (cur <= 0) return;
  st[branchKey][nodeId] = cur - 1;
  if (st[branchKey][nodeId] === 0) {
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

/**
 * Returns topological list of missing ancestors (level === 0) required to unlock nodeId.
 */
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
  return order; // includes missing ancestors first, ending with target node itself
}

/**
 * Builds goal-specific static weights (with real build integration for Combat Power).
 */
function getGoalWeightMap(goal, stage) {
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
    if (stage === "asc3_plus") {
      w.EternalEggTimer = 150;
      w.InfiniteEggTimer = 135;
      w.HeroicEggTimer = 120;
    }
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
    // COMBAT POWER integrated with current build & active fairy
    const core = computeCoreStats(appState.items);
    let slotDmgSum = 0, slotHpSum = 0, petDmg = 0, petHp = 0, mountDmg = 0, mountHp = 0;
    const perSlotDmg = [0, 0, 0, 0, 0, 0, 0, 0];
    const perSlotHp = [0, 0, 0, 0, 0, 0, 0, 0];

    for (let i = 0; i < 12; i++) {
      if (!appState.items[i]) continue;
      const d = parseHybridItemDetails(appState.items[i]);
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

    // Item level ups give +2 max equip levels (2% base scaling * slot weight)
    w.WeaponLevelUp = 50 * dmgShare(perSlotDmg[5], 0.8) * dmgFocusMult;
    w.GloveLevelUp = 45 * dmgShare(perSlotDmg[2], 0.7) * dmgFocusMult;
    w.NecklaceLevelUp = 45 * dmgShare(perSlotDmg[3], 0.7) * dmgFocusMult;
    w.RingLevelUp = 45 * dmgShare(perSlotDmg[4], 0.7) * dmgFocusMult;
    w.HelmetLevelUp = 42 * hpShare(perSlotHp[0], 0.65) * hpFocusMult;
    w.BodyLevelUp = 42 * hpShare(perSlotHp[1], 0.65) * hpFocusMult;
    w.ShoeLevelUp = 42 * hpShare(perSlotHp[6], 0.65) * hpFocusMult;
    w.BeltLevelUp = 42 * hpShare(perSlotHp[7], 0.65) * hpFocusMult;

    // Supporting economy for continuous combat progression
    w.FreeForgeChance = 20;
    w.EquipmentSellPrice = 15;
    w.ForgeUpgradeCost = 18;
    w.ForgeTimerSpeed = 16;
    w.ExtraMountChance = 24;
    w.ExtraEggChance = 24;
  }
  return w;
}

/**
 * Estimates remaining Goal-relevant base cost & time to dynamically price Tech Cost/Speed/Potion nodes.
 */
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
    const effHorizonCost = Math.min(horizon.remBaseCost, 180000);
    const savePct = 2.0 / Math.max(100 - curCostRed, 25);
    const bottleMult = bottleneck === "potions" ? 1.55 : (bottleneck === "time" ? 0.55 : 1.0);
    return (effHorizonCost / 1000.0) * savePct * 42.0 * bottleMult;
  }

  if (nodeType === "TechResearchTimer") {
    const effHorizonHours = Math.min(horizon.remBaseTime / 3600.0, 2000);
    const speedGain = 4.0 / (100 + curSpeed);
    const bottleMult = bottleneck === "time" ? 1.75 : (bottleneck === "potions" ? 0.65 : 1.0);
    return (effHorizonHours / 24.0) * speedGain * 65.0 * bottleMult;
  }

  if (nodeType === "ZombieRushTechPotions") {
    const effHorizonCost = Math.min(horizon.remBaseCost, 180000);
    const incomeGain = 2.0 / (100 + curZombie);
    const bottleMult = bottleneck === "potions" ? 1.65 : (bottleneck === "time" ? 0.35 : 0.9);
    return (effHorizonCost / 1000.0) * incomeGain * 24.0 * bottleMult;
  }

  return 0;
}

/**
 * Computes optimal continuous green upgrade sequence across Forge, Power, and Skills & Pets (no Gems).
 */
function computeOptimalTechPath(maxAtomicSteps = 22) {
  const st = ensurePlayerTechState();
  const simTree = {
    forge: [...st.forge],
    power: [...st.power],
    skills: [...st.skills]
  };

  const weights = getGoalWeightMap(st.goal, st.stage);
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

        // Evaluate either immediate next level or missing ancestor closure (with all parents >= 1)
        const isUnlocked = curLvl > 0 || arePrereqsMet(bKey, n.id, arr);
        const actions = [];

        if (isUnlocked) {
          actions.push({ branch: bKey, node: n, toLvl: curLvl + 1, isRush: false });
        } else {
          const closure = getMissingClosure(bKey, n.id, arr);
          if (closure.length > 22) continue; // keep lookahead within ~1 full tier per jump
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
          const u = getDynamicNodeLevelUtility(act.node.type, weights, simTree, horizon, st.bottleneck);
          sumUtil += u;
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

  // Merge consecutive steps on the same node into crisp milestones (e.g. 0 -> 5 MAX or 0 -> 1 RUSH)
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

  // Compute remaining total milestones across highlighted steps & check max vs rush label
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

// --- Rendering Visual Layered Tree, SVG Connectors & Next Moves Queue ---

function openTechTreeModal() {
  ensurePlayerTechState();
  syncTechTreeControls();
  document.getElementById("tech-tree-modal").classList.remove("hidden");
  refreshTechTreeUI();
}

function syncTechTreeControls() {
  const st = ensurePlayerTechState();
  const goalSel = document.getElementById("select-tech-goal");
  const bottleSel = document.getElementById("select-tech-bottleneck");
  const stageSel = document.getElementById("select-tech-stage");
  const potInp = document.getElementById("inp-tech-potions");

  if (goalSel) goalSel.value = st.goal;
  if (bottleSel) bottleSel.value = st.bottleneck;
  if (stageSel) stageSel.value = st.stage;
  if (potInp) potInp.value = st.potions > 0 ? String(st.potions) : "";
}

function refreshTechTreeUI() {
  const st = ensurePlayerTechState();
  activeTechPlan = computeOptimalTechPath(24);
  renderTechSummaryBanner(st, activeTechPlan);
  renderTechTabsBadges(st, activeTechPlan);
  renderTechNextQueue(st, activeTechPlan);
  renderActiveTechBranchCanvas(activeTechTab, st, activeTechPlan);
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
      <span class="tech-chip">🧪 Tech Cost: <b>-${techCostDisc}%</b></span>
      <span class="tech-chip">⚡ Tech Speed: <b>+${techSpd}%</b></span>
      <span class="tech-chip">🔨 Forge Cost/Spd: <b>-${forgeCostDisc}% / +${forgeSpd}%</b></span>
      <span class="tech-chip">🐎 Mount: <b>${mountCost} CW (+${extraMount}%)</b></span>
      <span class="tech-chip">🥚 Extra Egg/Mythic: <b>+${extraEgg}% / +${mythEggSpd}%</b></span>
    </div>
    <div class="tech-path-totals">
      Green Path (${plan.steps.length} steps): <b>🧪 ${plan.totalCost.toLocaleString("en-US")} Potions</b> • <b>⏱️ ${formatDurationCompact(plan.totalTimeSec)}</b>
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
    const labels = { forge: "🔨 Forge", power: "⚔️ Power", skills: "🐾 Skills & Pets" };
    const badge = counts[bKey] > 0 ? ` <span class="tech-tab-green-dot">${counts[bKey]}</span>` : "";
    btn.innerHTML = `${labels[bKey]} <span style="opacity:0.75; font-size:0.72rem;">(${lvlSum}/${maxSum})</span>${badge}`;
  }
}

function renderTechNextQueue(st, plan) {
  const container = document.getElementById("tech-next-queue");
  if (!container) return;

  if (!plan.steps || plan.steps.length === 0) {
    container.innerHTML = `<div style="color:#2ecc71; font-weight:700; font-size:0.82rem; padding:4px;">🏆 All target nodes for this Goal are maxed!</div>`;
    return;
  }

  const branchTags = { forge: "Forge", power: "Power", skills: "Skills" };
  let runningPotions = 0;

  container.innerHTML = plan.steps.slice(0, 8).map(step => {
    runningPotions += step.cost;
    const canAfford = st.potions > 0 && runningPotions <= st.potions;
    const affordDot = st.potions > 0 ? (canAfford ? "🟢" : "🔴") : "";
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
        <div class="tq-cost">${affordDot} 🧪${step.cost.toLocaleString("en-US")} • ⏱️${formatDurationCompact(step.time)}</div>
      </button>
    `;
  }).join("");
}

function focusTechNode(branchKey, nodeId) {
  if (activeTechTab !== branchKey) {
    activeTechTab = branchKey;
    const st = ensurePlayerTechState();
    renderTechTabsBadges(st, activeTechPlan);
    renderActiveTechBranchCanvas(activeTechTab, st, activeTechPlan);
  }
  const el = document.getElementById(`tech-node-${branchKey}-${nodeId}`);
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "center" });
    el.classList.add("tech-node-ping");
    setTimeout(() => el.classList.remove("tech-node-ping"), 1200);
  }
}

function renderActiveTechBranchCanvas(branchKey, st, plan) {
  const container = document.getElementById("tech-tree-canvas");
  if (!container) return;

  const nodes = PLAYER_TECH_BRANCHES[branchKey];
  const arr = st[branchKey];
  const tiers = [0, 1, 2, 3, 4, 5];

  let html = "";
  for (const t of tiers) {
    const tierNodes = nodes.filter(n => n.tier === t);
    const layersMap = {};
    for (const n of tierNodes) {
      if (!layersMap[n.layer]) layersMap[n.layer] = [];
      layersMap[n.layer].push(n);
    }
    const sortedLayers = Object.keys(layersMap).map(Number).sort((a, b) => a - b);
    const tierLvls = tierNodes.reduce((sum, n) => sum + (arr[n.id] || 0), 0);
    const tierMax = tierNodes.reduce((sum, n) => sum + n.maxLvl, 0);

    let rowsHtml = "";
    for (const l of sortedLayers) {
      const cols = [null, null, null];
      for (const n of layersMap[l]) {
        cols[n.col] = n;
      }

      const cellsHtml = cols.map(n => {
        if (!n) return `<div class="tech-cell-empty"></div>`;

        const cur = arr[n.id] || 0;
        const unlocked = cur > 0 || arePrereqsMet(branchKey, n.id, arr);
        const pathInfo = plan.byKey[n.key] || null;
        const isNext = pathInfo && pathInfo.isNext;
        const isOnPath = !!pathInfo;
        const isMaxed = cur >= n.maxLvl;

        const nextLvlTarget = Math.min(cur + 1, n.maxLvl);
        const mods = computeTechModifiers(st);
        const adjNext = !isMaxed
          ? getAdjustedCostAndTime(n.tier, nextLvlTarget, mods.TechNodeUpgradeCost || 0, mods.TechResearchTimer || 0)
          : null;

        let cls = "tech-node-card";
        if (isMaxed) cls += " is-maxed";
        else if (cur > 0) cls += " is-active";
        else if (unlocked) cls += " is-unlocked";
        else cls += " is-locked";

        if (isNext) cls += " path-next";
        else if (isOnPath) cls += " path-green";

        const pathBadge = pathInfo
          ? `<span class="tech-path-pill ${isNext ? "pill-next" : ""}">#${pathInfo.stepNum} ${pathInfo.actionBadge}</span>`
          : "";

        const curVal = cur * n.perLvl;
        const curText = cur > 0 ? `+${curVal}${n.unit}` : `+${n.perLvl}${n.unit}/lv`;
        const costTitle = adjNext
          ? `Next lvl (${nextLvlTarget}/${n.maxLvl}): ${adjNext.cost.toLocaleString("en-US")} Potions, ${formatDurationCompact(adjNext.time)}`
          : "MAXED";

        return `
          <div id="tech-node-${branchKey}-${n.id}" class="${cls}" title="${n.name} (${costTitle})" data-branch="${branchKey}" data-id="${n.id}">
            ${pathBadge}
            <div class="tech-node-name" onclick="incrementTechNode('${branchKey}', ${n.id})">${n.short}</div>
            <div class="tech-node-bonus" onclick="incrementTechNode('${branchKey}', ${n.id})">${curText}</div>
            <div class="tech-node-controls">
              <button class="tech-btn-step" onclick="decrementTechNode('${branchKey}', ${n.id})" ${cur <= 0 ? "disabled" : ""}>−</button>
              <span class="tech-node-lvl">${cur}/${n.maxLvl}</span>
              <button class="tech-btn-step" onclick="incrementTechNode('${branchKey}', ${n.id})" ${isMaxed ? "disabled" : ""}>+</button>
            </div>
          </div>
        `;
      }).join("");

      rowsHtml += `<div class="tech-layer-row" data-layer="${l}">${cellsHtml}</div>`;
    }

    html += `
      <div class="tech-tier-block" id="tech-tier-${branchKey}-${t}">
        <div class="tech-tier-header">
          <span class="tech-tier-title">TIER ${t + 1} <span style="opacity:0.75; font-weight:600;">(${tierLvls}/${tierMax})</span></span>
          <div class="tech-tier-actions">
            <button class="btn-sm btn-del" onclick="quickFillTechTier('${branchKey}', ${t}, 'zero')">All 0</button>
            <button class="btn-sm btn-edit" onclick="quickFillTechTier('${branchKey}', ${t}, 'one')">All 1/5</button>
            <button class="btn-sm tech-btn-max" onclick="quickFillTechTier('${branchKey}', ${t}, 'max')">Max T${t + 1}</button>
          </div>
        </div>
        <div class="tech-tier-graph-wrap" data-branch="${branchKey}">
          <svg class="tech-svg-lines" id="tech-svg-${branchKey}-${t}"></svg>
          <div class="tech-layers-stack">${rowsHtml}</div>
        </div>
      </div>
    `;
  }

  container.innerHTML = html;

  // Draw SVG prerequisite lines after layout settles
  requestAnimationFrame(() => drawTechTreeSvgEdges(branchKey, st, plan));
}

function drawTechTreeSvgEdges(branchKey, st, plan) {
  const nodes = PLAYER_TECH_BRANCHES[branchKey];
  const arr = st[branchKey];

  for (let t = 0; t < 6; t++) {
    const wrap = document.querySelector(`#tech-tier-${branchKey}-${t} .tech-tier-graph-wrap`);
    const svg = document.getElementById(`tech-svg-${branchKey}-${t}`);
    if (!wrap || !svg) continue;

    const wrapRect = wrap.getBoundingClientRect();
    if (wrapRect.width === 0) continue;

    svg.setAttribute("width", wrapRect.width);
    svg.setAttribute("height", wrapRect.height);
    svg.setAttribute("viewBox", `0 0 ${wrapRect.width} ${wrapRect.height}`);

    let linesHtml = "";
    const tierNodes = nodes.filter(n => n.tier === t);

    for (const child of tierNodes) {
      const childEl = document.getElementById(`tech-node-${branchKey}-${child.id}`);
      if (!childEl) continue;
      const cRect = childEl.getBoundingClientRect();
      const x2 = (cRect.left - wrapRect.left) + (cRect.width / 2);
      const y2 = (cRect.top - wrapRect.top);

      for (const pId of child.reqs) {
        const parent = nodes[pId];
        let x1 = x2;
        let y1 = 0;
        let parentVisible = false;

        if (parent.tier === t) {
          const parentEl = document.getElementById(`tech-node-${branchKey}-${parent.id}`);
          if (parentEl) {
            const pRect = parentEl.getBoundingClientRect();
            x1 = (pRect.left - wrapRect.left) + (pRect.width / 2);
            y1 = (pRect.bottom - wrapRect.top);
            parentVisible = true;
          }
        } else {
          // Cross-tier incoming link from previous tier
          x1 = x2;
          y1 = 0;
          parentVisible = true;
        }

        if (!parentVisible) continue;

        const childOnPath = !!plan.byKey[child.key];
        const parentOnPath = !!plan.byKey[parent.key];
        const parentActive = (arr[parent.id] || 0) >= 1;
        const childActive = (arr[child.id] || 0) >= 1;

        let stroke = "rgba(127, 140, 141, 0.35)";
        let strokeWidth = "2";
        let dash = "4,3";

        if (childOnPath && (parentActive || parentOnPath)) {
          stroke = "#2ecc71";
          strokeWidth = "3.2";
          dash = "none";
        } else if (parentActive && childActive) {
          stroke = "#3498db";
          strokeWidth = "2.5";
          dash = "none";
        } else if (parentActive) {
          stroke = "rgba(52, 152, 219, 0.55)";
          strokeWidth = "2";
          dash = "none";
        }

        const midY = (y1 + y2) / 2;
        linesHtml += `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} C ${x1.toFixed(1)} ${midY.toFixed(1)}, ${x2.toFixed(1)} ${midY.toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="${stroke}" stroke-width="${strokeWidth}" stroke-dasharray="${dash}" />`;
      }
    }

    svg.innerHTML = linesHtml;
  }
}

function resetAllPlayerTech() {
  const st = ensurePlayerTechState();
  st.forge.fill(0);
  st.power.fill(0);
  st.skills.fill(0);
  saveState();
  refreshTechTreeUI();
}

function openTechImportExport() {
  const st = ensurePlayerTechState();
  const area = document.getElementById("tech-json-area");
  const panel = document.getElementById("tech-json-panel");
  if (!area || !panel) return;
  area.value = JSON.stringify({
    forge: st.forge,
    power: st.power,
    skills: st.skills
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

    // Support native { forge, power, skills } and nested techTree JSON formats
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

    // Enforce DAG validity (cascade zero any orphaned nodes)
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
  } catch (e) {
    alert("Error parsing Tech Tree JSON: " + e.message);
  }
}

window.addEventListener("DOMContentLoaded", () => {
  const btnOpen = document.getElementById("btn-open-tech-tree");
  if (btnOpen) btnOpen.addEventListener("click", openTechTreeModal);

  for (const bKey of ["forge", "power", "skills"]) {
    const tabBtn = document.getElementById(`btn-tech-tab-${bKey}`);
    if (tabBtn) {
      tabBtn.addEventListener("click", () => {
        activeTechTab = bKey;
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

  const stageSel = document.getElementById("select-tech-stage");
  if (stageSel) {
    stageSel.addEventListener("change", (e) => {
      const st = ensurePlayerTechState();
      st.stage = e.target.value;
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
    const modal = document.getElementById("tech-tree-modal");
    if (modal && !modal.classList.contains("hidden")) {
      drawTechTreeSvgEdges(activeTechTab, ensurePlayerTechState(), activeTechPlan);
    }
  });
});
