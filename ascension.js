// --- Ascension Prep Calculator (Mounts, Pets/Eggs & Forge) ---

const ASCENSION_MILESTONE_RARITIES = [
  { key: "Rare", label: "Rare (20%)", color: "#3498db", eggLv: 7, mountLv: 17 },
  { key: "Epic", label: "Epic (20%)", color: "#2ecc71", eggLv: 15, mountLv: 33 },
  { key: "Legendary", label: "Legendary (20%)", color: "#f1c40f", eggLv: 39, mountLv: 49 },
  { key: "Ultimate", label: "Ultimate (20%)", color: "#e74c3c", eggLv: 57, mountLv: 66 },
  { key: "Mythic", label: "Mythic (20%)", color: "#9b59b6", eggLv: 82, mountLv: 82 },
  { key: "Max", label: "Max Lv.100 (25% Mythic)", color: "#e67e22", eggLv: 100, mountLv: 100 }
];

// Egg SummonsRequired to advance out of level L (1-indexed: index 1 = Lv.1 -> Lv.2, ..., index 99 = Lv.99 -> Lv.100)
const EGG_SUMMONS_PER_LEVEL = [
  0,
  2, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7,
  8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22,
  ...new Array(72).fill(23)
];

// Mount SummonsRequired is 20 per level across Lv.1-100
const MOUNT_SUMMONS_PER_LEVEL = [0, ...new Array(100).fill(20)];

// Verified drop percentages (%) at key Egg levels (Lv.1-100)
const EGG_DROP_SNAPSHOTS = {
  1: { Common: 100.0 },
  7: { Common: 79.664, Rare: 20.0, Epic: 0.336 },
  15: { Common: 40.149, Rare: 39.851, Epic: 20.0 },
  39: { Common: 15.0, Rare: 19.333, Epic: 45.667, Legendary: 20.0 },
  57: { Common: 15.0, Rare: 15.0, Epic: 18.807, Legendary: 31.193, Ultimate: 20.0 },
  82: { Common: 15.0, Rare: 15.0, Epic: 15.0, Legendary: 15.0, Ultimate: 20.0, Mythic: 20.0 },
  100: { Common: 15.0, Rare: 15.0, Epic: 15.0, Legendary: 15.0, Ultimate: 15.0, Mythic: 25.0 }
};

// Verified drop percentages (%) at key Mount levels (Lv.1-100)
const MOUNT_DROP_SNAPSHOTS = {
  1: { Common: 100.0 },
  17: { Common: 80.0, Rare: 20.0 },
  33: { Common: 15.0, Rare: 65.0, Epic: 20.0 },
  49: { Common: 15.0, Rare: 15.0, Epic: 50.0, Legendary: 20.0 },
  66: { Common: 15.0, Rare: 15.0, Epic: 15.0, Legendary: 35.0, Ultimate: 20.0 },
  82: { Common: 15.0, Rare: 15.0, Epic: 15.0, Legendary: 15.0, Ultimate: 20.0, Mythic: 20.0 },
  100: { Common: 15.0, Rare: 15.0, Epic: 15.0, Legendary: 15.0, Ultimate: 15.0, Mythic: 25.0 }
};

// Forge Upgrade Costs, Durations (sec) and Tiers for Lv.1->2 (idx 0) through Lv.34->35 (idx 33)
const FORGE_UPGRADE_STEPS = [
  { toLv: 2, cost: 400, duration: 300, tiers: 1 },
  { toLv: 3, cost: 700, duration: 900, tiers: 1 },
  { toLv: 4, cost: 1500, duration: 1800, tiers: 1 },
  { toLv: 5, cost: 3500, duration: 3600, tiers: 1 },
  { toLv: 6, cost: 10000, duration: 7200, tiers: 1 },
  { toLv: 7, cost: 25000, duration: 27200, tiers: 1 },
  { toLv: 8, cost: 50000, duration: 47200, tiers: 1 },
  { toLv: 9, cost: 100000, duration: 67200, tiers: 3 },
  { toLv: 10, cost: 150000, duration: 87200, tiers: 3 },
  { toLv: 11, cost: 250000, duration: 107200, tiers: 3 },
  { toLv: 12, cost: 350000, duration: 127200, tiers: 3 },
  { toLv: 13, cost: 450000, duration: 147200, tiers: 4 },
  { toLv: 14, cost: 600000, duration: 167200, tiers: 4 },
  { toLv: 15, cost: 800000, duration: 187200, tiers: 5 },
  { toLv: 16, cost: 910000, duration: 207200, tiers: 5 },
  { toLv: 17, cost: 1020000, duration: 227200, tiers: 6 },
  { toLv: 18, cost: 1130000, duration: 247200, tiers: 7 },
  { toLv: 19, cost: 1240000, duration: 277200, tiers: 8 },
  { toLv: 20, cost: 1350000, duration: 307200, tiers: 9 },
  { toLv: 21, cost: 1460000, duration: 337200, tiers: 10 },
  { toLv: 22, cost: 1570000, duration: 367200, tiers: 10 },
  { toLv: 23, cost: 1680000, duration: 397200, tiers: 10 },
  { toLv: 24, cost: 1790000, duration: 427200, tiers: 10 },
  { toLv: 25, cost: 1900000, duration: 457200, tiers: 10 },
  { toLv: 26, cost: 2010000, duration: 487200, tiers: 10 },
  { toLv: 27, cost: 2120000, duration: 517200, tiers: 10 },
  { toLv: 28, cost: 2230000, duration: 547200, tiers: 10 },
  { toLv: 29, cost: 2340000, duration: 577200, tiers: 10 },
  { toLv: 30, cost: 2450000, duration: 607200, tiers: 10 },
  { toLv: 31, cost: 2560000, duration: 637200, tiers: 10 },
  { toLv: 32, cost: 2670000, duration: 667200, tiers: 10 },
  { toLv: 33, cost: 2780000, duration: 697200, tiers: 10 },
  { toLv: 34, cost: 2890000, duration: 727200, tiers: 10 },
  { toLv: 35, cost: 3000000, duration: 757200, tiers: 10 }
];

const FORGE_ERAS = [
  "Primitive", "Medieval", "Early-Modern", "Modern", "Space",
  "Interstellar", "Multiverse", "Quantum", "Underworld", "Divine"
];

// Drop chances (%) per Forge UI Level 1..35 (index 0 = Lv.1 .. index 34 = Lv.35)
const FORGE_AGE_DROP_TABLE = [
  [100, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  [99, 1, 0, 0, 0, 0, 0, 0, 0, 0],
  [98, 2, 0, 0, 0, 0, 0, 0, 0, 0],
  [96, 4, 0, 0, 0, 0, 0, 0, 0, 0],
  [91.5, 8, 0.5, 0, 0, 0, 0, 0, 0, 0],
  [82, 16, 2, 0, 0, 0, 0, 0, 0, 0],
  [64, 32, 4, 0, 0, 0, 0, 0, 0, 0],
  [27.8, 64, 8, 0.2, 0, 0, 0, 0, 0, 0],
  [13, 70, 16, 1, 0, 0, 0, 0, 0, 0],
  [6, 60, 32, 2, 0, 0, 0, 0, 0, 0],
  [0, 31.9, 64, 4, 0.1, 0, 0, 0, 0, 0],
  [0, 27.5, 64, 8, 0.5, 0, 0, 0, 0, 0],
  [0, 8, 75, 16, 1, 0, 0, 0, 0, 0],
  [0, 0, 65.95, 32, 2, 0.05, 0, 0, 0, 0],
  [0, 0, 31.75, 64, 4, 0.25, 0, 0, 0, 0],
  [0, 0, 21.5, 70, 8, 0.5, 0, 0, 0, 0],
  [0, 0, 0, 82.95, 16, 1, 0.05, 0, 0, 0],
  [0, 0, 0, 65.75, 32, 2, 0.25, 0, 0, 0],
  [0, 0, 0, 31.5, 64, 4, 0.5, 0, 0, 0],
  [0, 0, 0, 0, 90.95, 8, 1, 0.05, 0, 0],
  [0, 0, 0, 0, 81.75, 16, 2, 0.25, 0, 0],
  [0, 0, 0, 0, 63.5, 32, 4, 0.5, 0, 0],
  [0, 0, 0, 0, 27, 64, 8, 1, 0, 0],
  [0, 0, 0, 0, 0, 81.99, 15.99, 2, 0.02, 0],
  [0, 0, 0, 0, 0, 63.95, 32, 4, 0.05, 0],
  [0, 0, 0, 0, 0, 43.75, 50, 6, 0.25, 0],
  [0, 0, 0, 0, 0, 31.5, 60, 8, 0.5, 0],
  [0, 0, 0, 0, 0, 21, 65, 13, 1, 0],
  [0, 0, 0, 0, 0, 6.99, 67.99, 23, 2, 0.02],
  [0, 0, 0, 0, 0, 0, 59.95, 36, 4, 0.05],
  [0, 0, 0, 0, 0, 0, 50.75, 43, 6, 0.25],
  [0, 0, 0, 0, 0, 0, 41.5, 50, 8, 0.5],
  [0, 0, 0, 0, 0, 0, 28, 58, 13, 1],
  [0, 0, 0, 0, 0, 0, 11, 64, 23, 2],
  [0, 0, 0, 0, 0, 0, 0, 60, 36, 4]
];

const FORGE_MILESTONE_PRESETS = [
  { forgeLv: 9, label: "Lv. 9 — Modern 1% / Early-Mod 16%" },
  { forgeLv: 13, label: "Lv. 13 — Modern 16% / Early-Mod 75%" },
  { forgeLv: 17, label: "Lv. 17 — Space 16% / Modern 83%" },
  { forgeLv: 21, label: "Lv. 21 — Interstellar 16% / Space 81.8%" },
  { forgeLv: 25, label: "Lv. 25 — Multiverse 32% / Underworld 0.05%" },
  { forgeLv: 29, label: "Lv. 29 — Quantum 23% / Divine 0.02%" },
  { forgeLv: 34, label: "Lv. 34 — Underworld 23% / Divine 2%" },
  { forgeLv: 35, label: "Lv. 35 — MAX (60% Quantum • 36% UW • 4% Divine)" }
];

function getDefaultAscensionCalcState() {
  return {
    mountTargetKey: "Mythic",
    petTargetKey: "Mythic",
    forgeTargetLv: 35,
    haveWinders: 0,
    haveEggshells: 0,
    haveCoins: 0,
    haveHammers: 0,
    includeAscFee: true,
    calcMode: "subtract" // "subtract" (User formula: raw - cost%*raw - free%*raw) | "exact"
  };
}

function ensureAscensionCalcState() {
  if (!appState.ascension_calc || typeof appState.ascension_calc !== "object") {
    appState.ascension_calc = getDefaultAscensionCalcState();
  }
  const ac = appState.ascension_calc;
  if (!ASCENSION_MILESTONE_RARITIES.some(r => r.key === ac.mountTargetKey)) ac.mountTargetKey = "Mythic";
  if (!ASCENSION_MILESTONE_RARITIES.some(r => r.key === ac.petTargetKey)) ac.petTargetKey = "Mythic";
  ac.forgeTargetLv = Math.max(2, Math.min(35, parseInt(ac.forgeTargetLv, 10) || 35));
  ac.haveWinders = Math.max(0, Number(ac.haveWinders) || 0);
  ac.haveEggshells = Math.max(0, Number(ac.haveEggshells) || 0);
  ac.haveCoins = Math.max(0, Number(ac.haveCoins) || 0);
  ac.haveHammers = Math.max(0, Number(ac.haveHammers) || 0);
  if (typeof ac.includeAscFee !== "boolean") ac.includeAscFee = true;
  if (!["subtract", "exact"].includes(ac.calcMode)) ac.calcMode = "subtract";
  return ac;
}

function getCumulativeSummonsRange(reqArr, fromLv, toLv) {
  let sum = 0;
  for (let l = fromLv; l < toLv; l++) {
    sum += reqArr[l] || 0;
  }
  return sum;
}

/**
 * Computes Mount & Pet Ascension prep resource requirements using live Player Tech Tree bonuses.
 */
function calculateSummonPrep(kind, targetKey, techMods, calcMode, haveCurrency) {
  const isMount = kind === "mount";
  const milestone = ASCENSION_MILESTONE_RARITIES.find(r => r.key === targetKey) || ASCENSION_MILESTONE_RARITIES[4];
  const targetLv = isMount ? milestone.mountLv : milestone.eggLv;
  const baseUnitCost = isMount ? 50 : 100;
  const reqArr = isMount ? MOUNT_SUMMONS_PER_LEVEL : EGG_SUMMONS_PER_LEVEL;

  const summonsNeeded = getCumulativeSummonsRange(reqArr, 1, targetLv);
  const rawCost = baseUnitCost * summonsNeeded;

  const costDecPct = isMount ? (techMods.MountSummonCost || 0) : 0;
  const freePct = isMount ? (techMods.ExtraMountChance || 0) : (techMods.ExtraEggChance || 0);

  const costSavings = rawCost * (costDecPct / 100.0);
  const freeSavings = rawCost * (freePct / 100.0);

  const subtractTotal = Math.max(0, Math.round(rawCost - costSavings - freeSavings));
  const exactPaidSummons = Math.ceil(summonsNeeded / (1.0 + freePct / 100.0));
  const exactTotal = Math.round(exactPaidSummons * baseUnitCost * (1.0 - costDecPct / 100.0));

  const primaryNeeded = calcMode === "exact" ? exactTotal : subtractTotal;
  const altNeeded = calcMode === "exact" ? subtractTotal : exactTotal;
  const delta = haveCurrency - primaryNeeded;

  const drops = (isMount ? MOUNT_DROP_SNAPSHOTS : EGG_DROP_SNAPSHOTS)[targetLv] || { Common: 100.0 };

  return {
    milestone,
    targetLv,
    summonsNeeded,
    rawCost,
    costDecPct,
    freePct,
    costSavings: Math.round(costSavings),
    freeSavings: Math.round(freeSavings),
    primaryNeeded,
    altNeeded,
    exactPaidSummons,
    delta,
    drops
  };
}

/**
 * Computes Forge Gold cost, total duration, Coin return per Hammer, and missing amounts from Lv.1 to targetLv.
 */
function calculateForgePrep(targetLv, techMods, includeAscFee, haveCoins, haveHammers) {
  const costRedPct = techMods.ForgeUpgradeCost || 0;
  const speedPct = techMods.ForgeTimerSpeed || 0;
  const sellPct = techMods.EquipmentSellPrice || 0;
  const freeForgePct = Math.min(techMods.FreeForgeChance || 0, 95);

  // Average equipped level cap bonus across the 8 gear slots
  const avgSlotLvBonus = (
    (techMods.WeaponLevelUp || 0) + (techMods.HelmetLevelUp || 0) +
    (techMods.GloveLevelUp || 0) + (techMods.BodyLevelUp || 0) +
    (techMods.NecklaceLevelUp || 0) + (techMods.ShoeLevelUp || 0) +
    (techMods.RingLevelUp || 0) + (techMods.BeltLevelUp || 0)
  ) / 8.0;

  let upgradeCoins = 0;
  let totalSeconds = 0;
  let totalTiers = 0;

  for (const step of FORGE_UPGRADE_STEPS) {
    if (step.toLv > targetLv) break;
    const basePerTier = Math.floor(step.cost / step.tiers);
    const adjPerTier = Math.round(basePerTier * (1.0 - costRedPct / 100.0));
    upgradeCoins += adjPerTier * step.tiers;
    totalTiers += step.tiers;
    totalSeconds += Math.floor(step.duration / (1.0 + speedPct / 100.0));
  }

  const ascFee = includeAscFee ? 3000000 : 0;
  const totalCoinsNeeded = upgradeCoins + ascFee;
  const coinsDelta = haveCoins - totalCoinsNeeded;

  // Estimate average forged item level & sell gold return at target Forge Level (1..35)
  const forgeIdx = Math.max(0, Math.min(targetLv - 1, 34));
  const rawLower = Math.min(28, forgeIdx) * 5;
  const rawUpper = rawLower + 9;
  const itemLevelCap = 99 + avgSlotLvBonus;
  const effLower = Math.min(rawLower || 1, itemLevelCap);
  const effUpper = Math.min(rawUpper, itemLevelCap);
  const avgItemLvl = Math.max(1, (effLower + effUpper) / 2.0);

  const avgSellPerItem = Math.round(20 * Math.pow(1.01, avgItemLvl - 1) * (1.0 + sellPct / 100.0));
  const itemsPerHammer = 1.0 / Math.max(0.05, 1.0 - freeForgePct / 100.0);
  const coinsPerHammer = avgSellPerItem * itemsPerHammer;
  const hammersExpectedCoins = Math.round(haveHammers * coinsPerHammer);

  // Also estimate pre-ascension Lv.35 hammer grind yield if farming Coins before Ascending
  const lv35AvgItemLvl = Math.min(144, itemLevelCap);
  const lv35SellPerItem = Math.round(20 * Math.pow(1.01, lv35AvgItemLvl - 1) * (1.0 + sellPct / 100.0));
  const lv35CoinsPerHammer = lv35SellPerItem * itemsPerHammer;
  const missingCoins = Math.max(0, totalCoinsNeeded - haveCoins);
  const hammersToFarmMissingLv35 = missingCoins > 0 ? Math.ceil(missingCoins / lv35CoinsPerHammer) : 0;

  const dropRow = FORGE_AGE_DROP_TABLE[forgeIdx] || FORGE_AGE_DROP_TABLE[0];
  const eraDrops = {};
  FORGE_ERAS.forEach((era, idx) => {
    if (dropRow[idx] > 0) eraDrops[era] = dropRow[idx];
  });

  return {
    targetLv,
    totalTiers,
    upgradeCoins,
    ascFee,
    totalCoinsNeeded,
    totalSeconds,
    coinsDelta,
    costRedPct,
    speedPct,
    sellPct,
    freeForgePct,
    avgItemLvl: Math.round(avgItemLvl),
    avgSellPerItem,
    itemsPerHammer,
    coinsPerHammer: Math.round(coinsPerHammer),
    hammersExpectedCoins,
    lv35CoinsPerHammer: Math.round(lv35CoinsPerHammer),
    hammersToFarmMissingLv35,
    eraDrops
  };
}

function formatCoinsCompact(val) {
  const v = Math.round(val);
  if (Math.abs(v) >= 1000000) return `${(v / 1000000).toFixed(2)}M`;
  if (Math.abs(v) >= 1000) return `${(v / 1000).toFixed(1)}k`;
  return v.toLocaleString("en-US");
}

function renderDropChipsHtml(dropsObj) {
  return Object.entries(dropsObj).map(([name, pct]) => {
    const colorMap = {
      Common: "#bdc3c7", Rare: "#3498db", Epic: "#2ecc71", Legendary: "#f1c40f",
      Ultimate: "#e74c3c", Mythic: "#9b59b6",
      Primitive: "#95a5a6", Medieval: "#3498db", "Early-Modern": "#2ecc71",
      Modern: "#f1c40f", Space: "#e74c3c", Interstellar: "#d980fa",
      Multiverse: "#00d2d3", Quantum: "#6c5ce7", Underworld: "#b07879", Divine: "#ff9e0d"
    };
    const c = colorMap[name] || "#ecf0f1";
    const pctStr = pct >= 1 ? `${Number(pct.toFixed(1))}%` : `${pct}%`;
    return `<span class="asc-drop-chip" style="border-color:${c}66; color:${c};">${name}: <b>${pctStr}</b></span>`;
  }).join("");
}

function openAscensionModal() {
  ensureAscensionCalcState();
  syncAscensionControls();
  document.getElementById("ascension-modal").classList.remove("hidden");
  refreshAscensionUI();
}

function syncAscensionControls() {
  const ac = ensureAscensionCalcState();
  const mountSel = document.getElementById("select-asc-mount-target");
  const petSel = document.getElementById("select-asc-pet-target");
  const forgeSel = document.getElementById("select-asc-forge-target");

  if (mountSel && mountSel.options.length === 0) {
    mountSel.innerHTML = ASCENSION_MILESTONE_RARITIES.map(r =>
      `<option value="${r.key}">${r.label} — Lv.${r.mountLv}</option>`
    ).join("");
  }
  if (petSel && petSel.options.length === 0) {
    petSel.innerHTML = ASCENSION_MILESTONE_RARITIES.map(r =>
      `<option value="${r.key}">${r.label} — Lv.${r.eggLv}</option>`
    ).join("");
  }
  if (forgeSel && forgeSel.options.length === 0) {
    let optsHtml = "";
    for (let lv = 2; lv <= 35; lv++) {
      const row = FORGE_AGE_DROP_TABLE[lv - 1];
      let highestEra = "Primitive";
      let highestPct = 0;
      for (let i = FORGE_ERAS.length - 1; i >= 0; i--) {
        if (row[i] > 0) { highestEra = FORGE_ERAS[i]; highestPct = row[i]; break; }
      }
      const preset = FORGE_MILESTONE_PRESETS.find(p => p.forgeLv === lv);
      const label = preset ? preset.label : `Lv. ${lv} (Max Era: ${highestEra} ${highestPct}%)`;
      optsHtml += `<option value="${lv}">${label}</option>`;
    }
    forgeSel.innerHTML = optsHtml;
  }

  if (mountSel) mountSel.value = ac.mountTargetKey;
  if (petSel) petSel.value = ac.petTargetKey;
  if (forgeSel) forgeSel.value = String(ac.forgeTargetLv);

  const hw = document.getElementById("inp-asc-winders");
  const he = document.getElementById("inp-asc-eggshells");
  const hc = document.getElementById("inp-asc-coins");
  const hh = document.getElementById("inp-asc-hammers");
  const feeChk = document.getElementById("chk-asc-forge-fee");
  const modeSel = document.getElementById("select-asc-calc-mode");

  const fmtInp = (v) => {
    if (!v || v <= 0) return "";
    if (typeof formatMetricValue === "function") return formatMetricValue(v);
    return String(v);
  };

  if (hw) hw.value = fmtInp(ac.haveWinders);
  if (he) he.value = fmtInp(ac.haveEggshells);
  if (hc) hc.value = fmtInp(ac.haveCoins);
  if (hh) hh.value = fmtInp(ac.haveHammers);
  if (feeChk) feeChk.checked = ac.includeAscFee;
  if (modeSel) modeSel.value = ac.calcMode;
}

function refreshAscensionUI() {
  const ac = ensureAscensionCalcState();
  const techSt = typeof ensurePlayerTechState === "function" ? ensurePlayerTechState() : null;
  const techMods = (techSt && typeof computeTechModifiers === "function") ? computeTechModifiers(techSt) : {};

  const mountRes = calculateSummonPrep("mount", ac.mountTargetKey, techMods, ac.calcMode, ac.haveWinders);
  const petRes = calculateSummonPrep("pet", ac.petTargetKey, techMods, ac.calcMode, ac.haveEggshells);
  const forgeRes = calculateForgePrep(ac.forgeTargetLv, techMods, ac.includeAscFee, ac.haveCoins, ac.haveHammers);

  // Tech Modifiers Banner
  const techBar = document.getElementById("asc-tech-banner");
  if (techBar) {
    techBar.innerHTML = `
      <span class="asc-tech-chip">🐎 Mount Cost: <b>-${mountRes.costDecPct}%</b></span>
      <span class="asc-tech-chip">🐎 Extra Mount: <b>+${mountRes.freePct}%</b></span>
      <span class="asc-tech-chip">🥚 Extra Egg: <b>+${petRes.freePct}%</b></span>
      <span class="asc-tech-chip">🔨 Forge Cost/Spd: <b>-${forgeRes.costRedPct}% / +${forgeRes.speedPct}%</b></span>
      <span class="asc-tech-chip">💰 Sell / Free Forge: <b>+${forgeRes.sellPct}% / +${forgeRes.freeForgePct}%</b></span>
    `;
  }

  // Mounts Result Card
  const mountOut = document.getElementById("asc-mount-result");
  if (mountOut) {
    const ready = mountRes.delta >= 0;
    const statusHtml = ready
      ? `<div class="asc-status is-ready">✅ READY TO ASCEND (+${mountRes.delta.toLocaleString("en-US")} surplus)</div>`
      : `<div class="asc-status is-missing">🔴 Farm <b>${Math.abs(mountRes.delta).toLocaleString("en-US")}</b> more Clock Winders</div>`;

    const altLabel = ac.calcMode === "subtract"
      ? `In-game pull expectation (÷ ${(1 + mountRes.freePct / 100).toFixed(2)}): <b>${mountRes.altNeeded.toLocaleString("en-US")}</b>`
      : `Simple % subtraction: <b>${mountRes.altNeeded.toLocaleString("en-US")}</b>`;

    mountOut.innerHTML = `
      <div class="asc-main-num">${mountRes.primaryNeeded.toLocaleString("en-US")} <span class="asc-unit">Clock Winders</span></div>
      ${statusHtml}
      <div class="asc-breakdown">
        <div><span>Target Level:</span><b>Lv. 1 ➔ Lv. ${mountRes.targetLv} (${mountRes.summonsNeeded.toLocaleString("en-US")} pulls)</b></div>
        <div><span>Base Cost (50 × pulls):</span><b>${mountRes.rawCost.toLocaleString("en-US")}</b></div>
        <div><span>Summon Cost (−${mountRes.costDecPct}%):</span><b style="color:#2ecc71;">−${mountRes.costSavings.toLocaleString("en-US")}</b></div>
        <div><span>Free Extra Mount (−${mountRes.freePct}%):</span><b style="color:#2ecc71;">−${mountRes.freeSavings.toLocaleString("en-US")}</b></div>
      </div>
      <div class="asc-alt-note">${altLabel}</div>
      <div class="asc-drops-box">
        <div class="asc-drops-title">Drop Chances at Lv. ${mountRes.targetLv}:</div>
        <div class="asc-drops-list">${renderDropChipsHtml(mountRes.drops)}</div>
      </div>
    `;
  }

  // Pets / Eggs Result Card
  const petOut = document.getElementById("asc-pet-result");
  if (petOut) {
    const ready = petRes.delta >= 0;
    const statusHtml = ready
      ? `<div class="asc-status is-ready">✅ READY TO ASCEND (+${petRes.delta.toLocaleString("en-US")} surplus)</div>`
      : `<div class="asc-status is-missing">🔴 Farm <b>${Math.abs(petRes.delta).toLocaleString("en-US")}</b> more Eggshells</div>`;

    const altLabel = ac.calcMode === "subtract"
      ? `In-game pull expectation (÷ ${(1 + petRes.freePct / 100).toFixed(2)}): <b>${petRes.altNeeded.toLocaleString("en-US")}</b>`
      : `Simple % subtraction: <b>${petRes.altNeeded.toLocaleString("en-US")}</b>`;

    petOut.innerHTML = `
      <div class="asc-main-num" style="color:#7ed6df;">${petRes.primaryNeeded.toLocaleString("en-US")} <span class="asc-unit">Eggshells</span></div>
      ${statusHtml}
      <div class="asc-breakdown">
        <div><span>Target Level:</span><b>Lv. 1 ➔ Lv. ${petRes.targetLv} (${petRes.summonsNeeded.toLocaleString("en-US")} pulls)</b></div>
        <div><span>Base Cost (100 × pulls):</span><b>${petRes.rawCost.toLocaleString("en-US")}</b></div>
        <div><span>Free Extra Egg (−${petRes.freePct}%):</span><b style="color:#2ecc71;">−${petRes.freeSavings.toLocaleString("en-US")}</b></div>
      </div>
      <div class="asc-alt-note">${altLabel}</div>
      <div class="asc-drops-box">
        <div class="asc-drops-title">Drop Chances at Lv. ${petRes.targetLv}:</div>
        <div class="asc-drops-list">${renderDropChipsHtml(petRes.drops)}</div>
      </div>
    `;
  }

  // Forge Result Card
  const forgeOut = document.getElementById("asc-forge-result");
  if (forgeOut) {
    const ready = forgeRes.coinsDelta >= 0;
    const statusHtml = ready
      ? `<div class="asc-status is-ready">✅ COINS READY (+${formatCoinsCompact(forgeRes.coinsDelta)} surplus)</div>`
      : `<div class="asc-status is-missing">🔴 Farm <b>${formatCoinsCompact(Math.abs(forgeRes.coinsDelta))}</b> (${Math.abs(forgeRes.coinsDelta).toLocaleString("en-US")}) more Coins</div>`;

    const timeStr = typeof formatDurationCompact === "function"
      ? formatDurationCompact(forgeRes.totalSeconds)
      : `${Math.round(forgeRes.totalSeconds / 3600)}h`;

    forgeOut.innerHTML = `
      <div class="asc-main-num" style="color:#f1c40f;">${formatCoinsCompact(forgeRes.totalCoinsNeeded)} <span class="asc-unit">Coins (${forgeRes.totalCoinsNeeded.toLocaleString("en-US")})</span></div>
      ${statusHtml}
      <div class="asc-breakdown">
        <div><span>Upgrade Coins (Lv.1➔${forgeRes.targetLv}):</span><b>${forgeRes.upgradeCoins.toLocaleString("en-US")}</b></div>
        <div><span>Ascension Activation Fee:</span><b>${forgeRes.ascFee > 0 ? forgeRes.ascFee.toLocaleString("en-US") : "Excluded"}</b></div>
        <div><span>Total Upgrade Time (−Spd):</span><b>⏱️ ${timeStr}</b></div>
        <div><span>Sell Value at Lv.${forgeRes.targetLv} (~Eq.${forgeRes.avgItemLvl}):</span><b>~${forgeRes.coinsPerHammer} Coins/Hammer</b></div>
        ${ac.haveHammers > 0 ? `<div><span>Your ${ac.haveHammers.toLocaleString("en-US")} Hammers Yield:</span><b style="color:#2ecc71;">~${forgeRes.hammersExpectedCoins.toLocaleString("en-US")} Coins</b></div>` : ""}
        ${forgeRes.hammersToFarmMissingLv35 > 0 ? `<div><span>Pre-Asc Grind (at Forge Lv.35):</span><b style="color:#e67e22;">~${forgeRes.hammersToFarmMissingLv35.toLocaleString("en-US")} Hammers</b></div>` : ""}
      </div>
      <div class="asc-drops-box">
        <div class="asc-drops-title">Era Drops at Forge Lv. ${forgeRes.targetLv}:</div>
        <div class="asc-drops-list">${renderDropChipsHtml(forgeRes.eraDrops)}</div>
      </div>
    `;
  }
}

window.addEventListener("DOMContentLoaded", () => {
  const btnOpen = document.getElementById("btn-open-ascension");
  if (btnOpen) btnOpen.addEventListener("click", openAscensionModal);

  const btnEditTech = document.getElementById("btn-asc-open-tech");
  if (btnEditTech) {
    btnEditTech.addEventListener("click", () => {
      document.getElementById("ascension-modal").classList.add("hidden");
      if (typeof openTechTreePage === "function") openTechTreePage();
    });
  }

  const bindSelect = (id, field, isInt = false) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener("change", (e) => {
      const ac = ensureAscensionCalcState();
      ac[field] = isInt ? parseInt(e.target.value, 10) : e.target.value;
      saveState();
      refreshAscensionUI();
    });
  };

  const bindNum = (id, field) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener("input", (e) => {
      const ac = ensureAscensionCalcState();
      const parsed = typeof parseMetricValue === "function"
        ? parseMetricValue(e.target.value)
        : (parseFloat(e.target.value) || 0);
      ac[field] = Math.max(0, Math.round(parsed) || 0);
      saveState();
      refreshAscensionUI();
    });
  };

  bindSelect("select-asc-mount-target", "mountTargetKey");
  bindSelect("select-asc-pet-target", "petTargetKey");
  bindSelect("select-asc-forge-target", "forgeTargetLv", true);
  bindSelect("select-asc-calc-mode", "calcMode");

  const feeChk = document.getElementById("chk-asc-forge-fee");
  if (feeChk) {
    feeChk.addEventListener("change", (e) => {
      const ac = ensureAscensionCalcState();
      ac.includeAscFee = !!e.target.checked;
      saveState();
      refreshAscensionUI();
    });
  }

  bindNum("inp-asc-winders", "haveWinders");
  bindNum("inp-asc-eggshells", "haveEggshells");
  bindNum("inp-asc-coins", "haveCoins");
  bindNum("inp-asc-hammers", "haveHammers");
});
