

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
        if (['h', 'kh', 'mh', 'd', 'kd'].includes(tag)) continue;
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

const DEFAULT_STATE = {
  format_version: 3,
  fairy_type: "Lora",
  fairy_lvl: 20.0,
  target_build: "Ranged Flex (Mira/Lora)",
  forge_audit_enabled: false,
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

// --- Helper Functions ---

function parseMetricValue(valStr) {
  if (!valStr) return 0.0;
  const s = String(valStr).trim().toLowerCase().replace(',', '.');
  if (!s || s === '0') return 0.0;
  try {
    if (s.endsWith('m')) {
      return parseFloat(s.slice(0, -1)) * 1000000.0;
    } else if (s.endsWith('k')) {
      return parseFloat(s.slice(0, -1)) * 1000.0;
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
  if (val >= 1000000) {
    const m = val / 1000000.0;
    return `${parseFloat(m.toFixed(3))}m`;
  } else if (val >= 1000) {
    const k = val / 1000.0;
    return `${parseFloat(k.toFixed(3))}k`;
  } else {
    return Number.isInteger(val) ? String(val) : String(parseFloat(val.toFixed(2)));
  }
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


function formatItemSummary(rawStr) {
  if (!rawStr) return "(Empty)";
  const { rarity, weapon, cleanStr } = parseItemRarity(rawStr, false);
  const formattedStats = formatDisplayItemString(cleanStr);
  const rarityPrefix = rarity ? `[${rarity.toUpperCase()}] ` : "";
  return `${rarityPrefix}${formattedStats}`;
}

function formatDisplayToken(part) {
  const p = String(part || "").trim();
  if (!p) return "";
  const m = p.toLowerCase().match(/^([0-9.]+)([a-z]+)$/);
  if (m) {
    const val = parseFloat(m[1]);
    const tag = m[2];
    if (['h', 'kh', 'mh'].includes(tag)) {
      const mult = tag === 'mh' ? 1000000.0 : (tag === 'kh' ? 1000.0 : 1.0);
      return `${formatMetricValue(val * mult)}h`;
    } else if (['d', 'kd'].includes(tag)) {
      const mult = tag === 'kd' ? 1000.0 : 1.0;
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

      const parts = cleanStr.split(",").map(p => p.trim());
      for (let p of parts) {
        p = p.toLowerCase();
        if (p === '0' || !p) continue;
        const m = p.match(/^([0-9.]+)([a-z]+)$/);
        if (!m) throw new Error(`Invalid format: '${p}'`);

        let val = parseFloat(m[1]);
        const tag = m[2];

        if (tag === 'h') {
          totalHp += val;
        } else if (tag === 'kh') {
          totalHp += val * 1000.0;
        } else if (tag === 'mh') {
          totalHp += val * 1000000.0;
        } else if (tag === 'd') {
          totalDmg += val;
        } else if (tag === 'kd') {
          totalDmg += val * 1000.0;
        } else if (STAT_NAMES[tag] !== undefined) {
          if (ITEM_CAPS[tag] && val > ITEM_CAPS[tag]) {
            val = ITEM_CAPS[tag];
          }
          stats[tag] += val;
        } else {
          throw new Error(`Invalid param: '${tag}'`);
        }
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

function simulateDpsWithItem(slotIdx, testItem) {
  const oldCore = computeCoreStats(appState.items);
  const oldMultObj = computeMultipliers(oldCore.stats, oldCore.weaponType, appState.fairy_lvl);
  const oldRealDps = oldCore.totalDmg * oldMultObj.dpsMult;
  const oldRealHp = oldCore.totalHp * (1.0 + (oldCore.stats.hp / 100.0));
  const oldRealHps = (oldRealDps * (oldCore.stats.ls / 100.0)) + (oldRealHp * (oldCore.stats.hr / 100.0));

  const tempBuild = [...appState.items];
  if (testItem !== null) {
    tempBuild[slotIdx] = testItem;
  }

  const curCore = computeCoreStats(tempBuild);
  const curMultObj = computeMultipliers(curCore.stats, curCore.weaponType, appState.fairy_lvl);
  const curDps = curCore.totalDmg * curMultObj.dpsMult;
  const curHp = curCore.totalHp * (1.0 + (curCore.stats.hp / 100.0));
  const curHps = (curDps * (curCore.stats.ls / 100.0)) + (curHp * (curCore.stats.hr / 100.0));
  const currentComboScore = calculateBuildScore(curDps, curHp, curHps, curMultObj.critReduction);

  let bestCombo = null;
  let bestScore = -1.0;

  const mounts = [...appState.mount_storage];
  const pets = [...appState.pet_storage];

  // Only auto-adjust storage mounts/pets if calibrating Forge items (slots 0..7)
  if (slotIdx < 8 && mounts.length > 0 && pets.length >= 3) {
    const petCombos = combinations(pets, 3);
    for (const m of mounts) {
      for (const pCombo of petCombos) {
        const iterBuild = [...tempBuild];
        iterBuild[8] = m;
        iterBuild[9] = pCombo[0];
        iterBuild[10] = pCombo[1];
        iterBuild[11] = pCombo[2];

        const iterCore = computeCoreStats(iterBuild);
        const iterMult = computeMultipliers(iterCore.stats, iterCore.weaponType, appState.fairy_lvl);
        const iterDps = iterCore.totalDmg * iterMult.dpsMult;
        const iterHp = iterCore.totalHp * (1.0 + (iterCore.stats.hp / 100.0));
        const iterHps = (iterDps * (iterCore.stats.ls / 100.0)) + (iterHp * (iterCore.stats.hr / 100.0));
        const iterScore = calculateBuildScore(iterDps, iterHp, iterHps, iterMult.critReduction);

        if (iterCore.stats.ls >= 30.0 && iterScore > bestScore) {
          bestScore = iterScore;
          bestCombo = [m, pCombo[0], pCombo[1], pCombo[2]];
        }
      }
    }
  }

  if (bestCombo && bestScore > currentComboScore) {
    tempBuild[8] = bestCombo[0];
    tempBuild[9] = bestCombo[1];
    tempBuild[10] = bestCombo[2];
    tempBuild[11] = bestCombo[3];
  } else {
    bestCombo = null;
  }

  const newCore = computeCoreStats(tempBuild);
  const newMultObj = computeMultipliers(newCore.stats, newCore.weaponType, appState.fairy_lvl);
  const newRealDps = newCore.totalDmg * newMultObj.dpsMult;
  const newRealHp = newCore.totalHp * (1.0 + (newCore.stats.hp / 100.0));
  const newRealHps = (newRealDps * (newCore.stats.ls / 100.0)) + (newRealHp * (newCore.stats.hr / 100.0));

  let itemQuality = 0.0;
  if (testItem !== null) {
    const baseWithoutSlot = [...tempBuild];
    baseWithoutSlot[slotIdx] = "";
    const baseCoreWithoutSlot = computeCoreStats(baseWithoutSlot);
    itemQuality = calculateEffectiveQuality(testItem, slotIdx === 5, baseCoreWithoutSlot.stats, newCore.stats, appState.fairy_lvl, newCore.weaponType, appState.fairy_type);
  }

  const oldMatchObj = calculateSlotSaturationMatch(appState.items, appState.target_build);
  const newMatchObj = calculateSlotSaturationMatch(tempBuild, appState.target_build);

  return {
    oldRealDps, oldMult: oldMultObj.dpsMult, oldLs: oldCore.stats.ls, oldRealHps, oldMatchPct: oldMatchObj.matchPct,
    newRealDps, newMult: newMultObj.dpsMult, newLs: newCore.stats.ls, newRealHps, newMatchPct: newMatchObj.matchPct,
    itemQuality, bestCombo
  };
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

// --- UI Rendering ---

function updateUI() {
  const core = computeCoreStats(appState.items);
  const multObj = computeMultipliers(core.stats, core.weaponType, appState.fairy_lvl);

  const realDps = core.totalDmg * multObj.dpsMult;
  const realTotalHp = core.totalHp * (1.0 + (core.stats.hp / 100.0));
  const realHps = (realDps * (core.stats.ls / 100.0)) + (realTotalHp * (core.stats.hr / 100.0));

  const matchObj = calculateSlotSaturationMatch(appState.items, appState.target_build);
  const matchProg = matchObj.matchPct;

  // Desktop Hero stats
  document.getElementById('lbl-dps').textContent = `REAL DPS: ${realDps.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 })}`;
  document.getElementById('lbl-hps').textContent = `${realHps.toLocaleString('en-US', { maximumFractionDigits: 1 })}`;
  document.getElementById('lbl-mult').textContent = `${multObj.dpsMult.toFixed(1)}x`;
  document.getElementById('lbl-match').textContent = `OPTIMAL BUILD MATCH: ${matchProg.toFixed(1)}% (${matchObj.totalSaturated.toFixed(1)}/24 SLOTS)`;

  const breakdownParts = [];
  for (const t in matchObj.breakdown) {
    const b = matchObj.breakdown[t];
    breakdownParts.push(`${t.toUpperCase()}: ${b.satSum.toFixed(1)}/${b.required}`);
  }
  document.getElementById('lbl-match').title = `Saturated target slots: ${breakdownParts.join(" | ")}`;
  document.getElementById('lbl-base-summary').textContent = `BASE DMG: ${core.totalDmg.toLocaleString('en-US', { maximumFractionDigits: 1 })} | TOTAL HP: ${realTotalHp.toLocaleString('en-US', { maximumFractionDigits: 1 })} (+${core.stats.hp.toFixed(1)}%)`;

  // Mobile Sticky Header stats
  document.getElementById('mob-lbl-dps').textContent = `DPS: ${realDps.toLocaleString('en-US', { maximumFractionDigits: 1 })}`;
  document.getElementById('mob-lbl-hps').textContent = `HPS: ${realHps.toLocaleString('en-US', { maximumFractionDigits: 1 })}`;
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

  // Compute Forge Gear Audit (Slots 1-8) when toggle is enabled
  const forgeAudit = appState.forge_audit_enabled
    ? computeForgeGearAudit(appState.items, appState.target_build)
    : null;

  // Render Gear Grid (Slots 1-8)
  for (let i = 0; i < 8; i++) {
    renderSlotButton(i, forgeAudit ? forgeAudit.slots[i] : null);
  }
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

/**
 * Pure Target-Build Forge Gear Audit (Slots 1-8):
 * - Mount & Pets (Slots 9-12) claim Target Build quota first (fixed core).
 * - Remaining quota is filled by the highest Forge rolls per stat:
 *   >= 80% of max roll => good (green), < 80% => low (yellow), excess / off-build => bad (red).
 * - Assigns missing Target Build stats to bad/empty Forge slots with strict no-duplicate-per-item enforcement.
 */
function computeForgeGearAudit(itemsArr, targetBuildName) {
  const spec = TARGET_BUILD_SPECS[targetBuildName] || TARGET_BUILD_SPECS["Ranged Flex (Mira/Lora)"];
  const matchRes = calculateSlotSaturationMatch(itemsArr, targetBuildName);
  const targetSlots = matchRes.slots || spec.slots;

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
  const forgeRollsByTag = {};
  for (let i = 0; i < 8; i++) {
    const raw = itemsArr[i] || "";
    const isWeapon = (i === 5);
    const { weapon, cleanStr } = parseItemRarity(raw, isWeapon);
    const rolls = [];

    if (cleanStr) {
      const parts = cleanStr.split(",").map(p => p.trim());
      for (const p of parts) {
        const m = p.toLowerCase().match(/^([0-9.]+)([a-z]+)$/);
        if (!m) continue;
        let val = parseFloat(m[1]);
        const tag = m[2];
        if (MAX_ROLLS[tag] === undefined) continue;
        const effectiveVal = (ITEM_CAPS[tag] && val > ITEM_CAPS[tag]) ? ITEM_CAPS[tag] : val;
        const sat = Math.min(effectiveVal / MAX_ROLLS[tag], 1.0);
        const rollObj = {
          slotIdx: i,
          rollIdx: rolls.length,
          tag,
          val: effectiveVal,
          rawText: p,
          sat,
          status: "bad",
          reason: targetSlots[tag] ? "excess" : "offbuild"
        };
        rolls.push(rollObj);
        if (!forgeRollsByTag[tag]) forgeRollsByTag[tag] = [];
        forgeRollsByTag[tag].push(rollObj);
      }
    }

    const weaponMismatch = isWeapon && !!raw && !!weapon && !!spec.weapon && weapon !== spec.weapon;
    slotData.push({
      slotIdx: i,
      label: getForgeSlotLabel(i),
      isEmpty: !raw,
      weapon,
      expectedWeapon: isWeapon ? (spec.weapon || null) : null,
      weaponMismatch,
      rolls,
      assignedTargets: [],
      unassignedBadCount: 0,
      conflictTags: []
    });
  }

  // 3. Allocate remaining Target Build quota to highest Forge rolls per tag
  for (const tag in forgeRollsByTag) {
    const quota = remainingQuota[tag] || 0;
    const sorted = forgeRollsByTag[tag].slice().sort((a, b) => b.val - a.val);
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

  // 4. Compute open Forge openings & assign missing Target Build tags (strictly distinct per item)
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
    const openCount = Math.max(0, 2 - keptRollCount);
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

  // Most constrained slots first (openCount === 1 before openCount === 2)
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

      // When Forge openings are tighter than missing slots, prioritize essential stats (LS, SCD, AS) first
      if (tightMode) {
        const critA = prioA <= 2 ? 0 : 1;
        const critB = prioB <= 2 ? 0 : 1;
        if (critA !== critB) return critA - critB;
      }
      // Highest remaining count first maximizes feasibility under no-duplicate-per-item constraint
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

      // Attempt 2-opt swap with an earlier slot if a missing tag exists but conflicts with tracker.usedSet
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

  // 5. Build ranked reforge priority list
  const actionList = [];
  for (const tracker of slotTrackers) {
    const sd = tracker.sd;
    const badRolls = sd.rolls.filter(r => r.status === "bad");
    const lowRolls = sd.rolls.filter(r => r.status === "low");
    const goodRolls = sd.rolls.filter(r => r.status === "good");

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
      // Only low rolls (< 80% of max)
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
      sd,
      keptTags: tracker.keptTags,
      badRolls,
      lowRolls,
      goodRolls
    });
  }

  actionList.sort((a, b) => b.severity - a.severity || a.slotIdx - b.slotIdx);

  const remainingUnfilled = Object.values(remainingQuota).reduce((s, c) => s + c, 0);

  return {
    targetBuildName: spec.name,
    spec,
    targetSlots,
    slots: slotData,
    actionList,
    remainingQuota,
    remainingUnfilled,
    petWastedCount
  };
}

function renderForgeAuditPanel(audit) {
  const panel = document.getElementById('forge-audit-panel');
  if (!panel) return;

  if (!audit) {
    panel.classList.add('hidden');
    panel.innerHTML = "";
    return;
  }

  panel.classList.remove('hidden');

  let bodyHtml = "";
  if (audit.actionList.length === 0) {
    bodyHtml = `<div class="forge-audit-perfect">✨ All 8 Forge slots match <b>${audit.targetBuildName}</b> at &ge;80% roll quality!</div>`;
  } else {
    bodyHtml = `<div class="forge-audit-list">` + audit.actionList.map((item, idx) => {
      const sd = item.sd;
      const isBadAction = item.severityClass === "sev-bad";
      const tagClass = isBadAction ? "tag-replace" : "tag-upgrade";

      // Current % stats chips
      let currChips = "";
      if (sd.isEmpty || sd.rolls.length === 0) {
        currChips = `<span class="audit-chip chip-bad">No % stats</span>`;
      } else {
        currChips = sd.rolls.map(r => {
          const pctOfMax = Math.round(r.sat * 100);
          const cls = r.status === "good" ? "chip-good" : (r.status === "low" ? "chip-low" : "chip-bad");
          const suffix = r.status === "low" ? ` (${pctOfMax}%)` : (r.status === "bad" ? (r.reason === "excess" ? " excess" : "") : "");
          return `<span class="audit-chip ${cls}">${r.val}% ${formatAuditTagShort(r.tag)}${suffix}</span>`;
        }).join("");
      }

      // Target stat pair chips (e.g. "HP, AS" or "Upgrade AS (>=32%), keep MD")
      const targetChipsArr = [];
      if (sd.weaponMismatch && sd.expectedWeapon) {
        const expName = sd.expectedWeapon === "M" ? "⚔️ MELEE" : "🏹 RANGED";
        targetChipsArr.push(`<span class="audit-chip chip-target">${expName}</span>`);
      }

      // New stats to look for
      for (const tTag of sd.assignedTargets) {
        const minGood = Number((MAX_ROLLS[tTag] * FORGE_AUDIT_GOOD_THRESHOLD).toFixed(1));
        targetChipsArr.push(`<span class="audit-chip chip-target">+ ${formatAuditTagShort(tTag)} (&ge;${minGood}%)</span>`);
      }

      // Kept stats on the same item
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

      return `
        <div class="forge-audit-row ${item.severityClass}" onclick="openCalibrationModal(${item.slotIdx})" title="Click to open Calibration for ${item.label}">
          <div class="forge-audit-row-top">
            <div class="forge-audit-slot-info">
              <span class="forge-audit-prio">#${idx + 1}</span>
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
      noteHtml = `<div class="forge-audit-note">ℹ️ Remaining target stats not fittable in Forge slots alone (${remParts.join(", ")}) depend on Mount/Pet slots or rearranging duplicate stats across items.</div>`;
    }
  }

  panel.innerHTML = `
    <div class="forge-audit-header">
      <span class="forge-audit-title">🔍 Forge Reforge Guide — ${audit.targetBuildName}</span>
      <div class="forge-audit-legend">
        <span class="audit-leg-good">● &ge;80% Good</span>
        <span class="audit-leg-low">● &lt;80% Low Roll</span>
        <span class="audit-leg-bad">● Replace</span>
      </div>
    </div>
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
      emptyHint = `<div class="slot-audit-hint hint-bad">➔ ${lookStr}</div>`;
    }
    btn.innerHTML = `<div class="slot-header"><span class="slot-title">${title}</span></div><div class="slot-empty">(EMPTY)</div>${emptyHint}`;
    btn.style.borderColor = '#2c3e50';
    btn.style.boxShadow = 'none';
    return;
  }

  const { rarity, weapon, cleanStr } = parseItemRarity(raw, isWeapon);
  const rawParts = cleanStr ? cleanStr.split(",").map(p => p.trim()).filter(Boolean) : [];
  let substatIdx = 0;
  const lines = rawParts.map(rawPart => {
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

  let auditHintHtml = "";
  if (slotAudit) {
    const hasBad = slotAudit.rolls.some(r => r.status === "bad");
    const hasLow = slotAudit.rolls.some(r => r.status === "low");
    if (slotAudit.weaponMismatch && slotAudit.expectedWeapon) {
      auditHintHtml = `<div class="slot-audit-hint hint-bad">⚠ Need ${slotAudit.expectedWeapon === "M" ? "MELEE" : "RANGED"}</div>`;
    } else if ((hasBad || slotAudit.assignedTargets.length > 0) && slotAudit.assignedTargets.length > 0) {
      auditHintHtml = `<div class="slot-audit-hint hint-bad">➔ ${slotAudit.assignedTargets.map(formatAuditTagShort).join(", ")}</div>`;
    } else if (hasBad) {
      auditHintHtml = `<div class="slot-audit-hint hint-bad">✕ Off-build / Excess</div>`;
    } else if (hasLow) {
      const lowTags = slotAudit.rolls.filter(r => r.status === "low").map(r => formatAuditTagShort(r.tag));
      auditHintHtml = `<div class="slot-audit-hint hint-low">▲ Roll ${lowTags.join(", ")}</div>`;
    } else if (slotAudit.rolls.length >= 2) {
      auditHintHtml = `<div class="slot-audit-hint hint-good">✓ Good (&ge;80%)</div>`;
    }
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

  btn.style.borderColor = border;
  btn.style.boxShadow = glow;
  btn.innerHTML = `
    <div class="slot-header">
      <span class="slot-title">${title}</span>
      <div class="slot-badges">${badge}</div>
    </div>
    <div class="slot-body">${lines}</div>
    ${auditHintHtml}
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

function clearCalibrationForm() {
  document.getElementById('inp-calib-h').value = "";
  document.getElementById('inp-calib-d').value = "";
  const sel1 = document.getElementById('sel-calib-sub-1');
  const sel2 = document.getElementById('sel-calib-sub-2');
  const inp1 = document.getElementById('inp-calib-sub-1');
  const inp2 = document.getElementById('inp-calib-sub-2');
  if (sel1) sel1.value = "";
  if (sel2) sel2.value = "";
  if (inp1) inp1.value = "";
  if (inp2) inp2.value = "";
  syncSubstatPairControls('calib');
  const simRes = document.getElementById('sim-swap-result');
  if (simRes) simRes.innerHTML = "";
}

function openCalibrationModal(idx) {
  currentCalibrationSlot = idx;
  const modal = document.getElementById('calibration-modal');
  const isWeapon = (idx === 5);
  const isHybrid = (idx >= 8);

  let title = `Slot ${idx + 1}`;
  if (isWeapon) title = "Slot 6 (WEAPON)";
  else if (idx === 8) title = "MOUNT Slot";
  else if (idx >= 9) title = `PET ${idx - 8} Slot`;
  document.getElementById('calib-modal-title').textContent = `Calibration - ${title}`;

  // Weapon controls
  const wpSection = document.getElementById('calib-weapon-toggle');
  if (isWeapon) {
    wpSection.classList.remove('hidden');
  } else {
    wpSection.classList.add('hidden');
  }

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
  raritySelect.value = loadedRarity || (isHybrid ? "Common" : (Object.keys(ITEM_RARITIES)[0]));

  setWeaponButtonActive(loadedWeapon || "R");

  // Reset Base HP & Base DMG fields
  document.getElementById('inp-calib-h').value = "";
  document.getElementById('inp-calib-d').value = "";

  // Populate Base HP & Base DMG
  const parts = cleanStr.split(",").map(p => p.trim());
  for (const p of parts) {
    const m = p.toLowerCase().match(/^([0-9.]+)([a-z]+)$/);
    if (m) {
      const val = parseFloat(m[1]);
      const tag = m[2];
      if (['h', 'kh', 'mh'].includes(tag)) {
        const mult = tag === 'mh' ? 1000000.0 : (tag === 'kh' ? 1000.0 : 1.0);
        document.getElementById('inp-calib-h').value = formatMetricValue(val * mult);
      } else if (['d', 'kd'].includes(tag)) {
        const mult = tag === 'kd' ? 1000.0 : 1.0;
        document.getElementById('inp-calib-d').value = formatMetricValue(val * mult);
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
  const hVal = parseMetricValue(document.getElementById('inp-calib-h').value);
  const dVal = parseMetricValue(document.getElementById('inp-calib-d').value);
  const substatTokens = readSubstatPairTokens('calib');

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

  if (hVal > 0) parts.push(`${Math.round(hVal)}h`);
  if (dVal > 0) parts.push(`${Math.round(dVal)}d`);
  parts.push(...substatTokens);

  return parts.join(", ");
}

function runMarginalSimulation() {
  const isWeapon = (currentCalibrationSlot === 5);
  const isHybrid = (currentCalibrationSlot >= 8);
  const testItemStr = constructItemStringFromCalibrationForm(isWeapon, isHybrid);

  const res = simulateDpsWithItem(currentCalibrationSlot, testItemStr);
  const dpsDiff = res.oldRealDps > 0 ? (((res.newRealDps / res.oldRealDps) - 1.0) * 100.0) : 0.0;
  const sign = dpsDiff >= 0 ? "+" : "";

  let dpsColor = dpsDiff > 0 ? "#28a745" : (dpsDiff < 0 ? "#dc3545" : "#bdc3c7");
  let lsWarning = res.newLs < 30.0 ? `
    <div class="risk-warning-banner">
      ⚠️ LIFESTEAL BELOW 30% — TAKE AT YOUR OWN RISK (${res.newLs.toFixed(1)}%)
    </div>` : "";

  let petReopt = "";
  if (res.bestCombo) {
    petReopt = `<div style="color:#9b59b6; margin-top:4px; font-size:12px;">✨ Auto-adjusted pets from storage for maximum DPS & sustain!</div>`;
  }

  document.getElementById('sim-swap-result').innerHTML = `
    <div style="background:#121217; padding:12px; border-radius:8px; border:1px solid #2c3e50; margin-top:8px;">
      <div style="font-weight:bold; color:${dpsColor}; font-size:15px;">
        DPS: ${res.newRealDps.toLocaleString('en-US', { maximumFractionDigits: 1 })} (${sign}${dpsDiff.toFixed(1)}%)
      </div>
      <div style="font-size:13px; color:#bdc3c7; margin-top:2px;">
        Eff. Mult: ${res.newMult.toFixed(2)}x (was ${res.oldMult.toFixed(2)}x) | HPS: ${res.newRealHps.toLocaleString('en-US', { maximumFractionDigits: 1 })} | LS: ${res.newLs.toFixed(1)}%
      </div>
      <div style="font-size:13px; color:#3498db; margin-top:2px;">
        Item Quality Score: ${res.itemQuality.toFixed(1)}% | Build Match: ${res.newMatchPct.toFixed(1)}% (was ${res.oldMatchPct.toFixed(1)}%)
      </div>
      ${petReopt}
      ${lsWarning}
    </div>
  `;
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
        <span class="swap-old">${formatItemSummary(currentMount)}</span>
        <span class="swap-arrow">➔</span>
        <span class="swap-new">${formatItemSummary(winningMount)}</span>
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
          <span class="swap-old">${formatItemSummary(oldP)}</span>
          <span class="swap-arrow">➔</span>
          <span class="swap-new">${formatItemSummary(newP)}</span>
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

function runSimulationWithStorage() {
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

  // 2. Base test build with new item in currentCalibrationSlot
  const tempBuild = [...appState.items];
  tempBuild[currentCalibrationSlot] = testItemStr;

  // 3. Candidate Mounts
  let candidateMounts = [];
  if (currentCalibrationSlot === 8) {
    candidateMounts = [testItemStr];
  } else {
    const storageMounts = appState.mount_storage.filter(Boolean);
    if (storageMounts.length > 0) {
      candidateMounts = storageMounts;
    } else {
      candidateMounts = [tempBuild[8] || ""];
    }
  }

  // 4. Optimization tracking: Safe (LS >= 30%) and Risk (LS < 30%)
  let bestSafe = null;
  let bestRisk = null;

  function evaluateCandidate(combo, buildArr) {
    const c = computeCoreStats(buildArr);
    const mObj = computeMultipliers(c.stats, c.weaponType, appState.fairy_lvl);
    const d = c.totalDmg * mObj.dpsMult;
    const h = c.totalHp * (1.0 + (c.stats.hp / 100.0));
    const hps = (d * (c.stats.ls / 100.0)) + (h * (c.stats.hr / 100.0));
    const score = calculateBuildScore(d, h, hps, mObj.critReduction);
    const ls = c.stats.ls;
    const matchObj = calculateSlotSaturationMatch(buildArr, appState.target_build);

    const cand = {
      combo: [...combo],
      score,
      dps: d,
      mult: mObj.dpsMult,
      hp: h,
      hps,
      ls,
      matchPct: matchObj.matchPct
    };

    if (ls >= 30.0) {
      if (!bestSafe || score > bestSafe.score) {
        bestSafe = cand;
      }
    } else {
      // Risk candidate (LS < 30%): prioritize raw DPS!
      if (!bestRisk || d > bestRisk.dps || (Math.abs(d - bestRisk.dps) < 1e-4 && score > bestRisk.score)) {
        bestRisk = cand;
      }
    }
  }

  // Evaluate unswapped candidate
  const initialCombo = [tempBuild[8] || "", tempBuild[9] || "", tempBuild[10] || "", tempBuild[11] || ""];
  evaluateCandidate(initialCombo, tempBuild);

  // Evaluate storage combinations
  if (currentCalibrationSlot >= 9) {
    let otherCandidatePets = appState.pet_storage.filter(Boolean);
    if (otherCandidatePets.length < 2) {
      otherCandidatePets = [];
      for (let pIdx = 9; pIdx <= 11; pIdx++) {
        if (pIdx !== currentCalibrationSlot && tempBuild[pIdx]) {
          otherCandidatePets.push(tempBuild[pIdx]);
        }
      }
      for (const sp of appState.pet_storage.filter(Boolean)) {
        if (!otherCandidatePets.includes(sp)) otherCandidatePets.push(sp);
      }
    }

    const petCombos = otherCandidatePets.length >= 2 ? combinations(otherCandidatePets, 2) : [];
    for (const m of candidateMounts) {
      if (petCombos.length > 0) {
        for (const [pA, pB] of petCombos) {
          const trial = [...tempBuild];
          trial[8] = m;
          trial[9] = testItemStr;
          trial[10] = pA;
          trial[11] = pB;
          evaluateCandidate([m, testItemStr, pA, pB], trial);
        }
      } else {
        const trial = [...tempBuild];
        trial[8] = m;
        evaluateCandidate([m, trial[9] || "", trial[10] || "", trial[11] || ""], trial);
      }
    }
  } else {
    let candidatePetPool = appState.pet_storage.filter(Boolean);
    if (candidatePetPool.length < 3) {
      candidatePetPool = [];
      for (let pIdx = 9; pIdx <= 11; pIdx++) {
        if (tempBuild[pIdx]) candidatePetPool.push(tempBuild[pIdx]);
      }
      for (const sp of appState.pet_storage.filter(Boolean)) {
        if (!candidatePetPool.includes(sp)) candidatePetPool.push(sp);
      }
    }

    const petCombos = candidatePetPool.length >= 3 ? combinations(candidatePetPool, 3) : [];
    for (const m of candidateMounts) {
      if (petCombos.length > 0) {
        for (const [p0, p1, p2] of petCombos) {
          const trial = [...tempBuild];
          trial[8] = m;
          trial[9] = p0;
          trial[10] = p1;
          trial[11] = p2;
          evaluateCandidate([m, p0, p1, p2], trial);
        }
      } else {
        const trial = [...tempBuild];
        trial[8] = m;
        evaluateCandidate([m, trial[9] || "", trial[10] || "", trial[11] || ""], trial);
      }
    }
  }

  // 5. Verdict and Results
  const container = document.getElementById('sim-swap-result');
  // Target benchmark replaced by slot saturation calculation

  const hasHigherDpsRisk = (bestRisk !== null) && 
    (bestSafe === null || bestRisk.dps > bestSafe.dps * 1.0001);

  // Scenario 1: Both Safe Build and Higher DPS Glass-Cannon Build exist!
  if (bestSafe && hasHigherDpsRisk && (bestRisk.dps >= currDps * 0.98)) {
    const safeDpsDiff = currDps > 0 ? ((bestSafe.dps / currDps) - 1.0) * 100.0 : 0.0;
    const safeHpsDiff = currHps > 0 ? ((bestSafe.hps / currHps) - 1.0) * 100.0 : 0.0;
    const safeDpsSign = safeDpsDiff >= 0 ? "+" : "";
    const safeHpsSign = safeHpsDiff >= 0 ? "+" : "";
    const safeMatchProg = bestSafe.matchPct;
    const safeSwapsHtml = generateBuildSwapsHtml(bestSafe.combo, currentCalibrationSlot);

    const riskDpsDiff = currDps > 0 ? ((bestRisk.dps / currDps) - 1.0) * 100.0 : 0.0;
    const riskHpsDiff = currHps > 0 ? ((bestRisk.hps / currHps) - 1.0) * 100.0 : 0.0;
    const riskDpsSign = riskDpsDiff >= 0 ? "+" : "";
    const riskHpsSign = riskHpsDiff >= 0 ? "+" : "";
    const riskAdvantage = ((bestRisk.dps / bestSafe.dps) - 1.0) * 100.0;
    const riskMatchProg = bestRisk.matchPct;
    const riskSwapsHtml = generateBuildSwapsHtml(bestRisk.combo, currentCalibrationSlot);

    container.innerHTML = `
      <div class="dual-results-container">
        <!-- Option A: Safe Build -->
        <div class="sim-verdict-card verdict-take">
          <div class="verdict-header">
            <span class="verdict-badge take">🛡️ OPTION A: SAFE LOADOUT (LS ≥ 30%)</span>
            <span class="verdict-diff">${safeDpsSign}${safeDpsDiff.toFixed(1)}% DPS</span>
          </div>
          <div class="verdict-stats">
            <div><strong>New Real DPS:</strong> ${bestSafe.dps.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} (Current: ${currDps.toLocaleString('en-US', { maximumFractionDigits: 1 })})</div>
            <div><strong>Multiplier:</strong> ${bestSafe.mult.toFixed(2)}x | <strong>HPS:</strong> ${bestSafe.hps.toLocaleString('en-US', { maximumFractionDigits: 1 })} (${safeHpsSign}${safeHpsDiff.toFixed(1)}%) | <strong>LS:</strong> ${bestSafe.ls.toFixed(1)}%</div>
            <div><strong>Optimal Build Match:</strong> ${safeMatchProg.toFixed(1)}%</div>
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
            <div><strong>New Real DPS:</strong> ${bestRisk.dps.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} (${riskDpsSign}${riskDpsDiff.toFixed(1)}% vs Current)</div>
            <div><strong>Multiplier:</strong> ${bestRisk.mult.toFixed(2)}x | <strong>HPS:</strong> ${bestRisk.hps.toLocaleString('en-US', { maximumFractionDigits: 1 })} (${riskHpsSign}${riskHpsDiff.toFixed(1)}%) | <strong>LS:</strong> ${bestRisk.ls.toFixed(1)}%</div>
            <div><strong>Optimal Build Match:</strong> ${riskMatchProg.toFixed(1)}%</div>
          </div>
          ${riskSwapsHtml}
          <button id="btn-apply-risk" class="btn-glass-cannon btn-apply-all">🔥 Equip Glass Cannon (Higher DPS, LS &lt; 30%)</button>
        </div>
      </div>
    `;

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
    return;
  }

  // Scenario 2: Standard Safe Build
  if (bestSafe) {
    const dpsDiff = currDps > 0 ? ((bestSafe.dps / currDps) - 1.0) * 100.0 : 0.0;
    const hpsDiff = currHps > 0 ? ((bestSafe.hps / currHps) - 1.0) * 100.0 : 0.0;
    const dpsSign = dpsDiff >= 0 ? "+" : "";
    const hpsSign = hpsDiff >= 0 ? "+" : "";
    const newMatchProg = bestSafe.matchPct;
    const isUpgrade = (bestSafe.score > currScore && bestSafe.dps >= currDps * 0.98);
    const swapsHtml = generateBuildSwapsHtml(bestSafe.combo, currentCalibrationSlot);

    if (isUpgrade) {
      container.innerHTML = `
        <div class="sim-verdict-card verdict-take">
          <div class="verdict-header">
            <span class="verdict-badge take">✅ VERDICT: TAKE THIS ITEM!</span>
            <span class="verdict-diff">${dpsSign}${dpsDiff.toFixed(1)}% DPS</span>
          </div>
          <div class="verdict-stats">
            <div><strong>New Real DPS:</strong> ${bestSafe.dps.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} (was ${currDps.toLocaleString('en-US', { maximumFractionDigits: 1 })})</div>
            <div><strong>Multiplier:</strong> ${bestSafe.mult.toFixed(2)}x | <strong>HPS:</strong> ${bestSafe.hps.toLocaleString('en-US', { maximumFractionDigits: 1 })} (${hpsSign}${hpsDiff.toFixed(1)}%) | <strong>LS:</strong> ${bestSafe.ls.toFixed(1)}%</div>
            <div><strong>Optimal Build Match:</strong> ${newMatchProg.toFixed(1)}%</div>
          </div>
          ${swapsHtml}
          <button id="btn-apply-sim-all" class="btn-primary btn-apply-all">⚡ Equip Item & Apply Swaps</button>
        </div>
      `;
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
    } else {
      container.innerHTML = `
        <div class="sim-verdict-card verdict-reject">
          <div class="verdict-header">
            <span class="verdict-badge reject">❌ VERDICT: DO NOT TAKE</span>
            <span class="verdict-diff">${dpsSign}${dpsDiff.toFixed(1)}% DPS</span>
          </div>
          <div class="verdict-stats">
            <div><strong>Best Possible DPS:</strong> ${bestSafe.dps.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} (Current: ${currDps.toLocaleString('en-US', { maximumFractionDigits: 1 })})</div>
            <div><strong>Reason:</strong> New item results in a weaker build (${dpsSign}${dpsDiff.toFixed(1)}% DPS). Storage pets & mount cannot compensate for the stat loss.</div>
          </div>
          ${swapsHtml}
        </div>
      `;
    }
    return;
  }

  // Scenario 3: No Safe Combo reached 30% LS, but Risk combo exists!
  if (bestRisk) {
    const dpsDiff = currDps > 0 ? ((bestRisk.dps / currDps) - 1.0) * 100.0 : 0.0;
    const hpsDiff = currHps > 0 ? ((bestRisk.hps / currHps) - 1.0) * 100.0 : 0.0;
    const dpsSign = dpsDiff >= 0 ? "+" : "";
    const hpsSign = hpsDiff >= 0 ? "+" : "";
    const newMatchProg = bestRisk.matchPct;
    const isViable = (bestRisk.dps >= currDps * 0.98);
    const swapsHtml = generateBuildSwapsHtml(bestRisk.combo, currentCalibrationSlot);

    if (isViable) {
      container.innerHTML = `
        <div class="sim-verdict-card verdict-risk">
          <div class="verdict-header">
            <span class="verdict-badge risk">⚠️ VERDICT: TAKE AT YOUR OWN RISK (GLASS CANNON)</span>
            <span class="verdict-diff">${dpsSign}${dpsDiff.toFixed(1)}% DPS</span>
          </div>
          <div class="risk-warning-banner">⚠️ LIFESTEAL BELOW 30% — TAKE AT YOUR OWN RISK (${bestRisk.ls.toFixed(1)}%)</div>
          <div class="verdict-stats">
            <div><strong>New Real DPS:</strong> ${bestRisk.dps.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} (was ${currDps.toLocaleString('en-US', { maximumFractionDigits: 1 })})</div>
            <div><strong>Multiplier:</strong> ${bestRisk.mult.toFixed(2)}x | <strong>HPS:</strong> ${bestRisk.hps.toLocaleString('en-US', { maximumFractionDigits: 1 })} (${hpsSign}${hpsDiff.toFixed(1)}%) | <strong>LS:</strong> ${bestRisk.ls.toFixed(1)}%</div>
            <div><strong>Optimal Build Match:</strong> ${newMatchProg.toFixed(1)}%</div>
          </div>
          ${swapsHtml}
          <button id="btn-apply-risk-only" class="btn-glass-cannon btn-apply-all">🔥 Equip Item & Apply Swaps (At Your Own Risk)</button>
        </div>
      `;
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
    } else {
      container.innerHTML = `
        <div class="sim-verdict-card verdict-reject">
          <div class="verdict-header">
            <span class="verdict-badge reject">❌ VERDICT: DO NOT TAKE</span>
            <span class="verdict-diff">${dpsSign}${dpsDiff.toFixed(1)}% DPS</span>
          </div>
          <div class="risk-warning-banner">⚠️ LIFESTEAL BELOW 30% — TAKE AT YOUR OWN RISK (${bestRisk.ls.toFixed(1)}%)</div>
          <div class="verdict-stats">
            <div><strong>Best Possible DPS:</strong> ${bestRisk.dps.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} (Current: ${currDps.toLocaleString('en-US', { maximumFractionDigits: 1 })})</div>
            <div><strong>Reason:</strong> New item results in a weaker build (${dpsSign}${dpsDiff.toFixed(1)}% DPS) even when dropping Lifesteal below 30%.</div>
          </div>
          ${swapsHtml}
        </div>
      `;
    }
    return;
  }

  // Fallback
  container.innerHTML = `
    <div class="sim-verdict-card verdict-reject">
      <div class="verdict-header"><span class="verdict-badge reject">❌ ERROR</span></div>
      <div class="verdict-stats"><div>No valid combination of mounts and pets could be evaluated.</div></div>
    </div>
  `;
}

function saveCalibrationToBuild() {
  const isWeapon = (currentCalibrationSlot === 5);
  const isHybrid = (currentCalibrationSlot >= 8);
  const itemStr = constructItemStringFromCalibrationForm(isWeapon, isHybrid);

  appState.items[currentCalibrationSlot] = itemStr;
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
  const { rarity, cleanStr } = parseItemRarity(itemStr, false);
  const formatted = formatDisplayItemString(cleanStr || itemStr);
  const rCfg = rarity && PET_RARITIES[rarity] ? PET_RARITIES[rarity] : (rarity && ALL_RARITIES_MAP[rarity.toLowerCase()] ? ALL_RARITIES_MAP[rarity.toLowerCase()] : { color: '#bdc3c7', name: rarity || 'Common' });
  const badge = `<span class="rarity-badge" style="background:${rCfg.color}; color:#121217; margin-right:6px;">${rCfg.name.toUpperCase()}</span>`;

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

function openStorageItemEdit(idx, isMount) {
  currentStorageItem = { idx, isMount };
  const isEdit = idx !== null;
  const itemType = isMount ? "Mount" : "Pet";
  document.getElementById('storage-item-modal-title').textContent = `${isEdit ? "Edit" : "Add"} ${itemType}`;

  // Reset Base HP & Base DMG inputs
  document.getElementById('inp-storage-h').value = "";
  document.getElementById('inp-storage-d').value = "";

  // Populate pet rarities
  const raritySelect = document.getElementById('storage-rarity-select');
  raritySelect.innerHTML = Object.keys(PET_RARITIES).map(rName => {
    const cfg = PET_RARITIES[rName];
    return `<option value="${rName}" style="color:${cfg.color}; font-weight:bold;">${rName}</option>`;
  }).join("");
  raritySelect.value = "Common";

  let loadedCleanStr = "";
  if (isEdit) {
    const raw = isMount ? appState.mount_storage[idx] : appState.pet_storage[idx];
    const { rarity: loadedRarity, cleanStr } = parseItemRarity(raw || "", false);
    loadedCleanStr = cleanStr;
    if (loadedRarity && PET_RARITIES[loadedRarity]) {
      raritySelect.value = loadedRarity;
    }
    const parts = cleanStr.split(",").map(p => p.trim());
    for (const p of parts) {
      const m = p.toLowerCase().match(/^([0-9.]+)([a-z]+)$/);
      if (m) {
        const val = parseFloat(m[1]);
        const tag = m[2];
        if (['h', 'kh', 'mh'].includes(tag)) {
          const mult = tag === 'mh' ? 1000000.0 : (tag === 'kh' ? 1000.0 : 1.0);
          document.getElementById('inp-storage-h').value = formatMetricValue(val * mult);
        } else if (['d', 'kd'].includes(tag)) {
          const mult = tag === 'kd' ? 1000.0 : 1.0;
          document.getElementById('inp-storage-d').value = formatMetricValue(val * mult);
        }
      }
    }
  }

  setSubstatPairFromCleanStr('storage', loadedCleanStr);
  document.getElementById('storage-item-modal').classList.remove('hidden');
}

function saveStorageItem() {
  const parts = [];
  const rarity = document.getElementById('storage-rarity-select').value;
  if (rarity && PET_RARITIES[rarity]) {
    parts.push(rarity);
  }

  const hVal = parseMetricValue(document.getElementById('inp-storage-h').value);
  if (hVal > 0) parts.push(`${Math.round(hVal)}h`);

  const dVal = parseMetricValue(document.getElementById('inp-storage-d').value);
  if (dVal > 0) parts.push(`${Math.round(dVal)}d`);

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

  const petCombos = combinations(pets, 3);
  for (const m of mounts) {
    for (const pCombo of petCombos) {
      const tempBuild = [...appState.items];
      tempBuild[8] = m;
      tempBuild[9] = pCombo[0];
      tempBuild[10] = pCombo[1];
      tempBuild[11] = pCombo[2];

      const c = computeCoreStats(tempBuild);
      const mObj = computeMultipliers(c.stats, c.weaponType, appState.fairy_lvl);
      const dps = c.totalDmg * mObj.dpsMult;
      const hp = c.totalHp * (1.0 + (c.stats.hp / 100.0));
      const hps = (dps * (c.stats.ls / 100.0)) + (hp * (c.stats.hr / 100.0));
      const score = calculateBuildScore(dps, hp, hps, mObj.critReduction);
      const ls = c.stats.ls;

      const cand = {
        combo: [m, pCombo[0], pCombo[1], pCombo[2]],
        score,
        dps,
        mult: mObj.dpsMult,
        hp,
        hps,
        ls,
        matchPct: calculateSlotSaturationMatch(tempBuild, appState.target_build).matchPct
      };

      if (ls >= 30.0) {
        if (!bestSafe || score > bestSafe.score) {
          bestSafe = cand;
        }
      } else {
        if (!bestRisk || dps > bestRisk.dps || (Math.abs(dps - bestRisk.dps) < 1e-4 && score > bestRisk.score)) {
          bestRisk = cand;
        }
      }
    }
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
            <div><strong>New Real DPS:</strong> ${bestSafe.dps.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} (Current: ${currDps.toLocaleString('en-US', { maximumFractionDigits: 1 })})</div>
            <div><strong>Multiplier:</strong> ${bestSafe.mult.toFixed(2)}x | <strong>HPS:</strong> ${bestSafe.hps.toLocaleString('en-US', { maximumFractionDigits: 1 })} (${safeHpsSign}${safeHpsDiff.toFixed(1)}%) | <strong>LS:</strong> ${bestSafe.ls.toFixed(1)}%</div>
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
            <div><strong>New Real DPS:</strong> ${bestRisk.dps.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} (${riskDpsSign}${riskDpsDiff.toFixed(1)}% vs Current)</div>
            <div><strong>Multiplier:</strong> ${bestRisk.mult.toFixed(2)}x | <strong>HPS:</strong> ${bestRisk.hps.toLocaleString('en-US', { maximumFractionDigits: 1 })} (${riskHpsSign}${riskHpsDiff.toFixed(1)}%) | <strong>LS:</strong> ${bestRisk.ls.toFixed(1)}%</div>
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
            <div><strong>New Real DPS:</strong> ${bestSafe.dps.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} (Current: ${currDps.toLocaleString('en-US', { maximumFractionDigits: 1 })})</div>
            <div><strong>Multiplier:</strong> ${bestSafe.mult.toFixed(2)}x | <strong>HPS:</strong> ${bestSafe.hps.toLocaleString('en-US', { maximumFractionDigits: 1 })} (${hpsSign}${hpsDiff.toFixed(1)}%) | <strong>LS:</strong> ${bestSafe.ls.toFixed(1)}%</div>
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
            <div><strong>Current DPS:</strong> ${currDps.toLocaleString('en-US', { maximumFractionDigits: 1 })} | <strong>Mult:</strong> ${currMultObj.dpsMult.toFixed(2)}x | <strong>LS:</strong> ${currCore.stats.ls.toFixed(1)}%</div>
            <div><strong>Best Storage DPS:</strong> ${bestSafe.dps.toLocaleString('en-US', { maximumFractionDigits: 1 })} | <strong>Match:</strong> ${bestSafe.matchPct.toFixed(1)}%</div>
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
          <div><strong>New Real DPS:</strong> ${bestRisk.dps.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} (${riskDpsSign}${riskDpsDiff.toFixed(1)}% vs Current)</div>
          <div><strong>Multiplier:</strong> ${bestRisk.mult.toFixed(2)}x | <strong>HPS:</strong> ${bestRisk.hps.toLocaleString('en-US', { maximumFractionDigits: 1 })} (${riskHpsSign}${riskHpsDiff.toFixed(1)}%) | <strong>LS:</strong> ${bestRisk.ls.toFixed(1)}%</div>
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
function parseHybridItemDetails(rawStr) {
  const { rarity, cleanStr } = parseItemRarity(rawStr || "", false);
  let baseHp = 0.0;
  let baseDmg = 0.0;
  const substats = [];

  if (cleanStr) {
    const parts = cleanStr.split(",").map(p => p.trim());
    for (let p of parts) {
      p = p.toLowerCase();
      if (!p || p === "0") continue;
      const m = p.match(/^([0-9.]+)([a-z]+)$/);
      if (!m) continue;
      let val = parseFloat(m[1]);
      const tag = m[2];
      if (tag === "h") baseHp += val;
      else if (tag === "kh") baseHp += val * 1000.0;
      else if (tag === "mh") baseHp += val * 1000000.0;
      else if (tag === "d") baseDmg += val;
      else if (tag === "kd") baseDmg += val * 1000.0;
      else if (STAT_NAMES[tag] !== undefined) {
        if (ITEM_CAPS[tag] && val > ITEM_CAPS[tag]) val = ITEM_CAPS[tag];
        substats.push({ tag, val });
      }
    }
  }
  return { raw: rawStr, rarity: rarity || "Common", baseHp, baseDmg, substats };
}

/**
 * Reduces large storage pools to top archetype candidates so combinations stay fast (<20ms).
 */
function pruneCandidatesForArchetype(parsedList, allowedTagsSet, exactLimit, topLimit, perTagLimit) {
  if (parsedList.length <= exactLimit) return parsedList;

  const scored = parsedList.map(item => {
    let score = (item.baseHp / 5000000.0) * 0.05 + (item.baseDmg / 1000000.0) * 0.05;
    for (const r of item.substats) {
      if (allowedTagsSet.has(r.tag)) {
        score += Math.min(r.val / (MAX_ROLLS[r.tag] || 1.0), 1.0);
      }
    }
    return { item, score };
  }).sort((a, b) => b.score - a.score);

  const selected = [];
  const used = new Set();
  for (let i = 0; i < Math.min(topLimit, scored.length); i++) {
    selected.push(scored[i].item);
    used.add(scored[i].item);
  }

  for (const tag of allowedTagsSet) {
    const byTag = parsedList
      .filter(it => it.substats.some(s => s.tag === tag))
      .sort((a, b) => {
        const aMax = Math.max(...a.substats.filter(s => s.tag === tag).map(s => s.val));
        const bMax = Math.max(...b.substats.filter(s => s.tag === tag).map(s => s.val));
        return bMax - aMax;
      });
    let added = 0;
    for (const cand of byTag) {
      if (added >= perTagLimit) break;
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

  // Subtle base-stat role tie-breaker (Tank Base HP for Bruiser/Anti-Mira, Base DMG for Crit/Flex)
  let baseBonus = 0.0;
  if (archSpec.fairy === "Tira" || archSpec.name.includes("Anti-Mira")) {
    baseBonus = Math.min(baseHp / 15000000.0, 1.0) * 1.5;
  } else {
    baseBonus = Math.min(baseDmg / 3000000.0, 1.0) * 1.2;
  }

  const comboPickScore = (usableSat * 100.0) + (coreCoveragePct * 0.25) - (wastedRolls.length * 4.0) + (simDps / 1e8) + (baseHp / 1e8);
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

/**
 * Finds the best (1 Mount + 3 Pets) combination from storage for a single Target Build archetype.
 */
function evaluateArchetypeBestCombo(archSpec, parsedMounts, parsedPets, evalFairyLvl) {
  const variants = archSpec.variants && archSpec.variants.length > 0 ? archSpec.variants : [archSpec.slots];
  const allowedTags = new Set();
  for (const v of variants) {
    for (const t in v) allowedTags.add(t);
  }

  const candMounts = pruneCandidatesForArchetype(parsedMounts, allowedTags, 10, 8, 2);
  const candPets = pruneCandidatesForArchetype(parsedPets, allowedTags, 16, 12, 2);
  const petTriplets = combinations(candPets, 3);

  let bestEval = null;
  for (const m of candMounts) {
    for (const [p0, p1, p2] of petTriplets) {
      const combo = [m, p0, p1, p2];
      for (const vSlots of variants) {
        const res = evaluateComboAgainstVariant(combo, vSlots, archSpec, evalFairyLvl);
        if (!bestEval || res.comboPickScore > bestEval.comboPickScore) {
          bestEval = res;
        }
      }
    }
  }
  return bestEval;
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
        <span>${formatItemSummary(entry.raw).replace(/^\[[^\]]+\]\s*/, "")}</span>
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
  const parsedMounts = mountsRaw.map(parseHybridItemDetails);
  const parsedPets = petsRaw.map(parseHybridItemDetails);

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
    if (data.ascension_calc && typeof data.ascension_calc === 'object') {
      appState.ascension_calc = data.ascension_calc;
    }
    if (typeof data.forge_audit_enabled === 'boolean') {
      appState.forge_audit_enabled = data.forge_audit_enabled;
    }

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

  // Initialize 2-dropdown substat pickers for Calibration & Storage modals
  bindSubstatPairListeners('calib');
  bindSubstatPairListeners('storage');

  // Weapon toggle buttons in modal
  document.getElementById('btn-wp-m').addEventListener('click', () => setWeaponButtonActive('M'));
  document.getElementById('btn-wp-r').addEventListener('click', () => setWeaponButtonActive('R'));

  // Calibration buttons
  const btnClearCalib = document.getElementById('btn-clear-calib');
  if (btnClearCalib) btnClearCalib.addEventListener('click', clearCalibrationForm);
  document.getElementById('btn-sim-swap').addEventListener('click', runMarginalSimulation);
  document.getElementById('btn-sim-storage').addEventListener('click', runSimulationWithStorage);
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
  document.getElementById('btn-open-notes').addEventListener('click', () => {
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
});
