import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as esbuild from 'esbuild';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');

async function loadTsModule(relPath) {
  const result = await esbuild.build({
    entryPoints: [path.join(root, relPath)],
    bundle: true,
    write: false,
    format: 'esm',
    platform: 'node',
    target: 'node20',
  });
  const code = result.outputFiles[0].text;
  const dataUrl = `data:text/javascript;base64,${Buffer.from(code, 'utf8').toString('base64')}`;
  return import(dataUrl);
}

const [
  walkthroughMod,
  bestiaryMod,
  itemsMod,
  magicMod,
  equipMod,
  achMod,
  progressMod,
  legacyMod,
  legacyStorageMod,
] = await Promise.all([
  loadTsModule('src/data/walkthrough.ts'),
  loadTsModule('src/data/bestiary.ts'),
  loadTsModule('src/data/itemsEncyclopedia.ts'),
  loadTsModule('src/data/magicAndShops.ts'),
  loadTsModule('src/data/equipmentAndChests.ts'),
  loadTsModule('src/data/achievementsAndEditions.ts'),
  loadTsModule('src/data/progressIds.ts'),
  loadTsModule('src/data/legacyBonusDungeons.ts'),
  loadTsModule('src/lib/legacyBonusStorage.ts'),
]);

const { WALKTHROUGH_STEPS, WALKTHROUGH_BY_ID } = walkthroughMod;
const { BESTIARY, BESTIARY_BY_NO } = bestiaryMod;
const { ITEMS_ENCYCLOPEDIA, ITEM_BY_ID } = itemsMod;
const { MAGIC_SPELLS, SPELL_BY_ID, TOWN_SHOPS } = magicMod;
const {
  CHEST_LOCATIONS,
  CHEST_LOCATION_BY_ID,
  SPELL_CASTING_GEAR,
  JOB_CLASSES,
  MONK_UNARMED_FORMULAS,
  PR_CORE_MECHANICS,
  PARTY_PRESETS,
} = equipMod;
const { ACHIEVEMENTS, ACHIEVEMENT_BY_ID, EDITION_DELTAS } = achMod;
const { ALL_PROGRESS_IDS, PROGRESS_LABELS, getPlaystyleIds } = progressMod;
const {
  LEGACY_EDITION_MATRIX,
  SOUL_OF_CHAOS_DUNGEONS,
  LABYRINTH_SACRIFICE_OPTIONS,
  LABYRINTH_FLOOR_GROUPS,
  LABYRINTH_CHALLENGES,
  CHRONODIA_VARIANTS,
  LEGACY_EXCLUSIVE_GEAR,
  ALL_LEGACY_BOSS_IDS,
} = legacyMod;

// 1. Bestiary: exact 128 sequential entries (#001 -> #128) with complete combat stats,
//    separated elementalResistances vs statusImmunities, and valid drops[]
assert.equal(BESTIARY.length, 128, `Expected 128 bestiary entries, got ${BESTIARY.length}`);
const seenBestiaryNos = new Set();
const STATUS_ONLY_RE = /\b(Status-All|Silence|Sleep|Paralysis|Darkness|Stone|Confuse)\b/i;
const ELEMENT_ONLY_RE = /\b(Status-All|Fire|Ice|Lightning|Earth|Spirit|Time|Instant Death)\b/i;
let totalBestiaryDrops = 0;

for (let i = 0; i < 128; i += 1) {
  const expectedNo = String(i + 1).padStart(3, '0');
  const entry = BESTIARY[i];
  assert.equal(entry.no, expectedNo, `Bestiary index ${i} expected no=${expectedNo}, got ${entry.no}`);
  assert.equal(entry.id, `bestiary-${expectedNo}`, `Bestiary #${expectedNo} id mismatch: ${entry.id}`);
  assert.ok(!seenBestiaryNos.has(entry.no), `Duplicate bestiary no ${entry.no}`);
  seenBestiaryNos.add(entry.no);
  assert.equal(BESTIARY_BY_NO[expectedNo], entry, `BESTIARY_BY_NO missing ${expectedNo}`);

  for (const field of ['exp', 'gil', 'attack', 'defense']) {
    assert.ok(
      typeof entry[field] === 'number' && Number.isInteger(entry[field]) && entry[field] >= 0,
      `Bestiary #${expectedNo} invalid numeric ${field}: ${entry[field]}`,
    );
  }
  assert.equal('resistances' in entry, false, `Bestiary #${expectedNo} still has legacy conflated 'resistances' field`);
  assert.ok(
    typeof entry.elementalResistances === 'string' && entry.elementalResistances.trim().length > 0,
    `Bestiary #${expectedNo} missing elementalResistances`,
  );
  assert.ok(
    typeof entry.statusImmunities === 'string' && entry.statusImmunities.trim().length > 0,
    `Bestiary #${expectedNo} missing statusImmunities`,
  );
  assert.ok(
    !STATUS_ONLY_RE.test(entry.elementalResistances),
    `Bestiary #${expectedNo} conflates status into elementalResistances: '${entry.elementalResistances}'`,
  );
  assert.ok(
    !ELEMENT_ONLY_RE.test(entry.statusImmunities),
    `Bestiary #${expectedNo} conflates element into statusImmunities: '${entry.statusImmunities}'`,
  );
  assert.ok(Array.isArray(entry.drops), `Bestiary #${expectedNo} drops must be an array`);
  for (const drop of entry.drops) {
    assert.ok(typeof drop.item === 'string' && drop.item.trim().length > 0, `Bestiary #${expectedNo} invalid drop.item`);
    assert.ok(/^\d+%$/.test(drop.rate), `Bestiary #${expectedNo} invalid drop.rate '${drop.rate}'`);
    totalBestiaryDrops += 1;
  }
}
assert.equal(BESTIARY_BY_NO['001'].name, 'Goblin');
assert.equal(BESTIARY_BY_NO['097'].hp, '148');
assert.equal(BESTIARY_BY_NO['118'].name, 'Warmech');
assert.equal(BESTIARY_BY_NO['118'].isRare, true);
assert.ok(
  BESTIARY_BY_NO['118'].notes.includes('48.08%') && BESTIARY_BY_NO['118'].notes.includes('3.85%'),
  'Warmech (#118) notes must include PR 48.08% Attack/Nuke and 3.85% Flee AI rolls',
);
assert.equal(BESTIARY_BY_NO['123'].name, 'Iron Golem');
assert.ok(
  BESTIARY_BY_NO['123'].notes.includes('7%') && BESTIARY_BY_NO['123'].notes.includes('6%'),
  'Iron Golem (#123) notes must include 7% single + 6% double = 13% PR split',
);
assert.equal(BESTIARY_BY_NO['128'].spoilerName, 'Chaos');
assert.equal(BESTIARY_BY_NO['128'].hp, '20,000');
for (const token of ['40%', '10%', '6%', '5%', '2%', 'Earthquake']) {
  assert.ok(
    BESTIARY_BY_NO['128'].notes.includes(token),
    `Final Boss (#128) notes missing PR random AI token '${token}'`,
  );
}

// 1b. Items & Equipment Encyclopedia (>= 100 entries across all 4 categories + bidirectional drops)
assert.ok(
  ITEMS_ENCYCLOPEDIA.length >= 100,
  `Expected >= 100 ITEMS_ENCYCLOPEDIA entries, got ${ITEMS_ENCYCLOPEDIA.length}`,
);
const itemCategoryCounts = { weapon: 0, armor: 0, consumable: 0, 'key-item': 0 };
const seenItemIds = new Set();
const itemByName = new Map();

for (const item of ITEMS_ENCYCLOPEDIA) {
  assert.ok(item.id && !seenItemIds.has(item.id), `Duplicate or empty item id: ${item.id}`);
  seenItemIds.add(item.id);
  assert.equal(ITEM_BY_ID[item.id], item, `ITEM_BY_ID missing ${item.id}`);
  assert.ok(!itemByName.has(item.name), `Duplicate item name in ITEMS_ENCYCLOPEDIA: ${item.name}`);
  itemByName.set(item.name, item);

  assert.ok(item.category in itemCategoryCounts, `Invalid item category '${item.category}' on ${item.id}`);
  itemCategoryCounts[item.category] += 1;
  for (const field of ['subCategory', 'stats', 'cost', 'effect', 'sources']) {
    assert.ok(
      typeof item[field] === 'string' && item[field].trim().length > 0,
      `Item ${item.id} missing non-empty ${field}`,
    );
  }
  assert.ok(Array.isArray(item.droppedByNos), `Item ${item.id} droppedByNos must be an array`);
  const seenDropNos = new Set();
  for (const no of item.droppedByNos) {
    assert.ok(!seenDropNos.has(no), `Item ${item.id} has duplicate droppedByNos entry '${no}'`);
    seenDropNos.add(no);
    const enemy = BESTIARY_BY_NO[no];
    assert.ok(enemy, `Item ${item.id} (${item.name}) references unknown bestiary no '${no}'`);
    assert.ok(
      enemy.drops.some((d) => d.item === item.name),
      `Bidirectional drop mismatch: Item '${item.name}' lists #${no} (${enemy.name}) in droppedByNos, but #${no}.drops has no '${item.name}'`,
    );
  }
}

assert.equal(itemCategoryCounts.weapon, 40, `Expected all 40 PR weapons, got ${itemCategoryCounts.weapon}`);
assert.equal(itemCategoryCounts.armor, 40, `Expected all 40 PR armor pieces, got ${itemCategoryCounts.armor}`);
assert.ok(itemCategoryCounts.consumable >= 19, `Expected >= 19 PR consumables, got ${itemCategoryCounts.consumable}`);
assert.ok(itemCategoryCounts['key-item'] >= 16, `Expected >= 16 PR key items, got ${itemCategoryCounts['key-item']}`);

// Reverse bidirectional check: every Bestiary drop must resolve to an ITEMS_ENCYCLOPEDIA entry linking back
for (const entry of BESTIARY) {
  for (const drop of entry.drops) {
    const item = itemByName.get(drop.item);
    assert.ok(item, `Bestiary #${entry.no} (${entry.name}) drop '${drop.item}' missing from ITEMS_ENCYCLOPEDIA`);
    assert.ok(
      item.droppedByNos.includes(entry.no),
      `Bidirectional drop mismatch: Bestiary #${entry.no} drops '${drop.item}', but item.droppedByNos omits '${entry.no}'`,
    );
  }
}

// Gate 0: Flame Sword must carry Fire element + Undead & Regenerative Slayer tags
const flameSword = ITEM_BY_ID['item-weapon-flame-sword'];
assert.ok(flameSword, 'Missing item-weapon-flame-sword in ITEMS_ENCYCLOPEDIA');
assert.ok(
  flameSword.effect.includes('Fire') &&
    flameSword.effect.includes('Undead') &&
    flameSword.effect.includes('Regenerative'),
  `Flame Sword effect missing Fire / Undead / Regenerative Slayer tags: '${flameSword.effect}'`,
);

// Verify all 12 spell-casting gear items exist in ITEMS_ENCYCLOPEDIA with matching castsSpell, effect & classes
for (const gear of SPELL_CASTING_GEAR) {
  const encItem = itemByName.get(gear.name);
  assert.ok(encItem, `Spell-casting gear '${gear.name}' missing from ITEMS_ENCYCLOPEDIA`);
  assert.equal(
    encItem.castsSpell,
    gear.castsSpell,
    `castsSpell mismatch for '${gear.name}': encyclopedia='${encItem.castsSpell}' vs gear='${gear.castsSpell}'`,
  );
  assert.ok(
    typeof gear.spellTarget === 'string' && gear.spellTarget.trim().length > 0,
    `Spell-casting gear '${gear.name}' missing spellTarget`,
  );
  assert.ok(
    typeof gear.spellEffect === 'string' && gear.spellEffect.trim().length > 0,
    `Spell-casting gear '${gear.name}' missing spellEffect`,
  );
  assert.equal(
    gear.eligibleClasses,
    encItem.classes,
    `eligibleClasses mismatch for '${gear.name}': gear='${gear.eligibleClasses}' vs encyclopedia='${encItem.classes}'`,
  );
}

// 2. Chest locations: exact 17 PR locations summing to 249 chests (27 Mystic Key)
assert.equal(CHEST_LOCATIONS.length, 17, `Expected 17 chest locations, got ${CHEST_LOCATIONS.length}`);
const totalChestLocations = CHEST_LOCATIONS.reduce((sum, loc) => sum + loc.chestCount, 0);
const totalMysticKey = CHEST_LOCATIONS.reduce((sum, loc) => sum + loc.mysticKeyCount, 0);
assert.equal(totalChestLocations, 249, `Expected 249 total chests across CHEST_LOCATIONS, got ${totalChestLocations}`);
assert.equal(totalMysticKey, 27, `Expected 27 Mystic Key chests, got ${totalMysticKey}`);
for (const loc of CHEST_LOCATIONS) {
  assert.equal(CHEST_LOCATION_BY_ID[loc.id], loc, `CHEST_LOCATION_BY_ID missing ${loc.id}`);
  assert.ok(WALKTHROUGH_BY_ID[loc.walkthroughStepId], `Broken walkthroughStepId on ${loc.id}: ${loc.walkthroughStepId}`);
}

// 3. Walkthrough steps: exact 18 chronological stops summing to 249 chests & valid cross-refs
assert.equal(WALKTHROUGH_STEPS.length, 18, `Expected 18 walkthrough steps, got ${WALKTHROUGH_STEPS.length}`);
let runningChests = 0;
const linkedChestLocations = new Set();
for (let i = 0; i < WALKTHROUGH_STEPS.length; i += 1) {
  const step = WALKTHROUGH_STEPS[i];
  assert.equal(step.order, i + 1, `Step ${step.id} expected order ${i + 1}, got ${step.order}`);
  assert.equal(WALKTHROUGH_BY_ID[step.id], step, `WALKTHROUGH_BY_ID missing ${step.id}`);
  runningChests += step.chestDelta;
  assert.equal(
    step.cumulativeChests,
    runningChests,
    `Step ${step.order} (${step.id}) cumulativeChests=${step.cumulativeChests} != running sum ${runningChests}`,
  );
  assert.ok(step.pickupChecks.length > 0, `Step ${step.id} must have at least 1 pickupCheck`);

  for (const no of step.linkedBestiaryNos ?? []) {
    assert.ok(BESTIARY_BY_NO[no], `Broken linkedBestiaryNo '${no}' on ${step.id}`);
  }
  for (const spellId of step.linkedSpellIds ?? []) {
    assert.ok(SPELL_BY_ID[spellId], `Broken linkedSpellId '${spellId}' on ${step.id}`);
  }
  for (const locId of step.linkedChestLocationIds ?? []) {
    assert.ok(CHEST_LOCATION_BY_ID[locId], `Broken linkedChestLocationId '${locId}' on ${step.id}`);
    linkedChestLocations.add(locId);
  }
  for (const achId of step.linkedAchievementIds ?? []) {
    assert.ok(ACHIEVEMENT_BY_ID[achId], `Broken linkedAchievementId '${achId}' on ${step.id}`);
  }
  for (const boss of step.bossCards ?? []) {
    assert.ok(BESTIARY_BY_NO[boss.bestiaryNo], `Broken bossCard bestiaryNo '${boss.bestiaryNo}' on ${step.id}`);
  }
}
assert.equal(runningChests, 249, `Expected 249 total chests across WALKTHROUGH_STEPS, got ${runningChests}`);
assert.equal(linkedChestLocations.size, 17, `Expected all 17 chest locations linked in walkthrough, got ${linkedChestLocations.size}`);

// 4. Magic spells (64 = 32 White + 32 Black, exactly 3 recommended per tier) & 9 shops (8 towns + Caravan)
assert.equal(MAGIC_SPELLS.length, 64, `Expected 64 spells, got ${MAGIC_SPELLS.length}`);
assert.equal(TOWN_SHOPS.length, 9, `Expected 9 shops (8 towns + Caravan), got ${TOWN_SHOPS.length}`);
const shopByTown = Object.fromEntries(TOWN_SHOPS.map((s) => [s.town, s]));
const shopById = Object.fromEntries(TOWN_SHOPS.map((s) => [s.id, s]));

// Gate 0: Caravan post-Bottled Faerie Battle Tonics & verified Inn/Sanctuary service costs
const caravanShop = shopById['shop-caravan'];
assert.ok(caravanShop, 'Gate 0 FAIL: Caravan shop (shop-caravan) missing from TOWN_SHOPS');
const expectedCaravanTonics = [
  ['Strength Tonic', 1000],
  ["Giant's Tonic", 1500],
  ['Protect Drink', 1000],
  ['Speed Drink', 1000],
];
for (const [tonicName, expectedCost] of expectedCaravanTonics) {
  const found = caravanShop.items.find((it) => it.name === tonicName);
  assert.ok(found, `Caravan shop missing '${tonicName}'`);
  assert.equal(found.cost, expectedCost, `Caravan '${tonicName}' cost mismatch: got ${found.cost}`);
}

const expectedServices = {
  Cornelia: [30, 40],
  Pravoka: [50, 80],
  Elfheim: [100, 200],
  Melmond: [100, null],
  'Crescent Lake': [200, 400],
  Onrac: [300, 750],
  Gaia: [500, 750],
  Caravan: [null, null],
  Lufenia: [null, null],
};
for (const [townName, [expectedInn, expectedSanctuary]] of Object.entries(expectedServices)) {
  const shop = shopByTown[townName];
  assert.ok(shop, `Missing shop entry for ${townName}`);
  assert.equal(shop.innCost, expectedInn, `${townName} innCost mismatch`);
  assert.equal(shop.sanctuaryCost, expectedSanctuary, `${townName} sanctuaryCost mismatch`);
}

for (const school of ['white', 'black']) {
  for (let level = 1; level <= 8; level += 1) {
    const tierSpells = MAGIC_SPELLS.filter((s) => s.school === school && s.level === level);
    assert.equal(tierSpells.length, 4, `Expected 4 ${school} Lv.${level} spells, got ${tierSpells.length}`);
    const recCount = tierSpells.filter((s) => s.recommended).length;
    assert.equal(recCount, 3, `Expected 3 recommended ${school} Lv.${level} spells, got ${recCount}`);
  }
}
const spellBySchoolLevelName = new Map(
  MAGIC_SPELLS.map((s) => [`${s.school}:${s.level}:${s.name}`, s]),
);
for (const spell of MAGIC_SPELLS) {
  assert.equal(SPELL_BY_ID[spell.id], spell, `SPELL_BY_ID missing ${spell.id}`);
  if (spell.recommended) {
    assert.ok(!spell.id.startsWith('spell-opt-'), `Recommended spell '${spell.id}' must not use spell-opt- prefix`);
  } else {
    assert.ok(spell.id.startsWith('spell-opt-'), `Optional non-recommended spell '${spell.id}' must use spell-opt- prefix for Hub parity`);
  }
  const townShop = shopByTown[spell.town];
  assert.ok(townShop, `Unknown spell town '${spell.town}' on ${spell.id}`);
  const shopSpells = spell.school === 'white' ? townShop.whiteMagic : townShop.blackMagic;
  const shopEntry = shopSpells.find((m) => m.name === spell.name);
  assert.ok(shopEntry, `Spell '${spell.name}' not listed in ${spell.town} shop`);
  assert.equal(shopEntry.cost, spell.cost, `Price mismatch for '${spell.name}' in ${spell.town}`);
}

// 5. Spell-casting gear (12), Job classes (6) with Gate 0 structured matrices, Party presets (4)
assert.equal(SPELL_CASTING_GEAR.length, 12, `Expected 12 spell-casting gear items, got ${SPELL_CASTING_GEAR.length}`);
assert.equal(JOB_CLASSES.length, 6, `Expected 6 job classes, got ${JOB_CLASSES.length}`);
assert.ok(MONK_UNARMED_FORMULAS.length >= 6, `Expected >= 6 MONK_UNARMED_FORMULAS, got ${MONK_UNARMED_FORMULAS.length}`);
assert.ok(PR_CORE_MECHANICS.length >= 8, `Expected >= 8 PR_CORE_MECHANICS, got ${PR_CORE_MECHANICS.length}`);

for (const job of JOB_CLASSES) {
  // Initial stats
  assert.ok(job.initialStats, `Job ${job.id} missing initialStats`);
  for (const statKey of ['hp', 'str', 'agi', 'int', 'sta', 'lck']) {
    const val = job.initialStats[statKey];
    assert.ok(
      typeof val === 'number' && Number.isInteger(val) && val > 0,
      `Job ${job.id} invalid initialStats.${statKey}: ${val}`,
    );
  }
  assert.ok(
    typeof job.promotionChanges === 'string' && job.promotionChanges.trim().length > 0,
    `Job ${job.id} missing promotionChanges`,
  );

  // Structured spellAccessMatrix
  assert.ok(job.spellAccessMatrix, `Gate 0 FAIL: Job ${job.id} missing spellAccessMatrix`);
  assert.ok(
    typeof job.spellAccessMatrix.summary === 'string' && job.spellAccessMatrix.summary.trim().length > 0,
    `Job ${job.id} missing spellAccessMatrix.summary`,
  );
  assert.ok(Array.isArray(job.spellAccessMatrix.tiers), `Job ${job.id} spellAccessMatrix.tiers must be an array`);
  if (job.spellAccessMatrix.canCastPromoted) {
    assert.ok(job.spellAccessMatrix.tiers.length > 0, `Casting job ${job.id} must declare spellAccessMatrix.tiers`);
  }
  for (const tier of job.spellAccessMatrix.tiers) {
    const allTierSpells = [...tier.baseSpells, ...tier.promotedOnlySpells, ...tier.excludedSpells];
    assert.equal(
      allTierSpells.length,
      4,
      `Job ${job.id} ${tier.school} Lv.${tier.level} must partition all 4 spells in tier, got ${allTierSpells.length}`,
    );
    for (const spName of allTierSpells) {
      assert.ok(
        spellBySchoolLevelName.has(`${tier.school}:${tier.level}:${spName}`),
        `Job ${job.id} spellAccessMatrix references unknown ${tier.school} Lv.${tier.level} spell '${spName}'`,
      );
    }
  }

  // Max MP charges 8-tuple
  assert.ok(job.maxMpCharges && Array.isArray(job.maxMpCharges.perTier) && job.maxMpCharges.perTier.length === 8, `Job ${job.id} invalid maxMpCharges.perTier`);
  for (const cap of job.maxMpCharges.perTier) {
    assert.ok(Number.isInteger(cap) && cap >= 0 && cap <= 9, `Job ${job.id} invalid MP cap ${cap}`);
  }

  // Structured equippableWeapons & equippableArmor verified against ITEMS_ENCYCLOPEDIA
  assert.ok(job.equippableWeapons, `Gate 0 FAIL: Job ${job.id} missing equippableWeapons`);
  assert.ok(Array.isArray(job.equippableWeapons.base) && Array.isArray(job.equippableWeapons.promotedOnly));
  assert.ok(job.equippableWeapons.base.length > 0, `Job ${job.id} must have >= 1 base weapon`);
  for (const wName of [...job.equippableWeapons.base, ...job.equippableWeapons.promotedOnly]) {
    const wItem = itemByName.get(wName);
    assert.ok(wItem && wItem.category === 'weapon', `Job ${job.id} unknown weapon '${wName}'`);
  }

  assert.ok(job.equippableArmor, `Gate 0 FAIL: Job ${job.id} missing equippableArmor`);
  assert.ok(Array.isArray(job.equippableArmor.base) && Array.isArray(job.equippableArmor.promotedOnly));
  assert.ok(job.equippableArmor.base.length > 0, `Job ${job.id} must have >= 1 base armor`);
  for (const aName of [...job.equippableArmor.base, ...job.equippableArmor.promotedOnly]) {
    const aItem = itemByName.get(aName);
    assert.ok(aItem && aItem.category === 'armor', `Job ${job.id} unknown armor '${aName}'`);
  }
}

assert.equal(PARTY_PRESETS.length, 4, `Expected 4 party presets, got ${PARTY_PRESETS.length}`);
for (const preset of PARTY_PRESETS) {
  assert.equal(preset.composition.length, 4, `Preset ${preset.id} must have 4 party slots`);
}

// 6. Achievements (24 total: 1 Plat, 7 Gold, 6 Silver, 10 Bronze; 23 Xbox) & Edition Deltas
assert.equal(ACHIEVEMENTS.length, 24, `Expected 24 achievements, got ${ACHIEVEMENTS.length}`);
const gradeCounts = { Platinum: 0, Gold: 0, Silver: 0, Bronze: 0 };
let xboxCount = 0;
for (const ach of ACHIEVEMENTS) {
  assert.equal(ACHIEVEMENT_BY_ID[ach.id], ach, `ACHIEVEMENT_BY_ID missing ${ach.id}`);
  gradeCounts[ach.trophyGrade] += 1;
  if (ach.xboxIncluded) xboxCount += 1;
  if (ach.linkedStepId) {
    assert.ok(WALKTHROUGH_BY_ID[ach.linkedStepId], `Broken linkedStepId '${ach.linkedStepId}' on ${ach.id}`);
  }
}
assert.deepEqual(gradeCounts, { Platinum: 1, Gold: 7, Silver: 6, Bronze: 10 });
assert.equal(xboxCount, 23, `Expected 23 Xbox achievements (omitting Master of I), got ${xboxCount}`);
assert.equal(ACHIEVEMENT_BY_ID['ach-master-of-i'].xboxIncluded, false);
assert.ok(EDITION_DELTAS.length >= 6, `Expected verified GBA/PSP edition deltas, got ${EDITION_DELTAS.length}`);
const puzzleDelta = EDITION_DELTAS.find((d) => d.id === 'delta-15-puzzle');
assert.ok(
  puzzleDelta && Array.isArray(puzzleDelta.comparisonTable) && puzzleDelta.comparisonTable.length >= 4,
  'delta-15-puzzle must include structured legacy timed prize tier comparison table vs PR no-timer/no-prize',
);

// 7. Progress IDs uniqueness, exact 296 True 100% / 312 total Pixel Remaster invariant & playstyle monotonicity
assert.equal(
  ALL_PROGRESS_IDS.length,
  312,
  `Pixel Remaster ALL_PROGRESS_IDS must stay at 312 (296 True 100% + 16 optional spells), got ${ALL_PROGRESS_IDS.length}`,
);
const uniqueProgressIds = new Set(ALL_PROGRESS_IDS);
assert.equal(uniqueProgressIds.size, ALL_PROGRESS_IDS.length, 'Duplicate IDs found in ALL_PROGRESS_IDS');
for (const id of ALL_PROGRESS_IDS) {
  assert.ok(PROGRESS_LABELS[id] && PROGRESS_LABELS[id].trim().length > 0, `Missing PROGRESS_LABELS entry for ${id}`);
}
const storyIds = getPlaystyleIds('story');
const platIds = getPlaystyleIds('platinum');
const fullIds = getPlaystyleIds('100%');
assert.equal(
  fullIds.length,
  296,
  `Pixel Remaster True 100% playstyle ID count must stay at 296, got ${fullIds.length}`,
);
assert.ok(
  storyIds.length < platIds.length && platIds.length < fullIds.length && fullIds.length <= ALL_PROGRESS_IDS.length,
  `Expected story (${storyIds.length}) < platinum (${platIds.length}) < 100% (${fullIds.length}) <= all (${ALL_PROGRESS_IDS.length})`,
);

// 8. Fenced Legacy Edition Bonus Dungeons (GBA Soul of Chaos + PSP Labyrinth of Time) — strictly isolated from 296 PR IDs
assert.equal(LEGACY_EDITION_MATRIX.length, 6, `Expected 6 edition matrix rows, got ${LEGACY_EDITION_MATRIX.length}`);
assert.equal(SOUL_OF_CHAOS_DUNGEONS.length, 4, `Expected 4 Soul of Chaos dungeons, got ${SOUL_OF_CHAOS_DUNGEONS.length}`);
const socFloorSum = SOUL_OF_CHAOS_DUNGEONS.reduce((s, d) => s + d.floors, 0);
assert.equal(socFloorSum, 75, `Expected 5+10+20+40=75 Soul of Chaos floors, got ${socFloorSum}`);
const socBossCount = SOUL_OF_CHAOS_DUNGEONS.reduce((s, d) => s + d.bosses.length, 0);
assert.equal(socBossCount, 16, `Expected 16 Soul of Chaos bosses, got ${socBossCount}`);
assert.equal(LABYRINTH_SACRIFICE_OPTIONS.length, 14, `Expected 14 Labyrinth sacrifice options, got ${LABYRINTH_SACRIFICE_OPTIONS.length}`);
assert.equal(LABYRINTH_FLOOR_GROUPS.length, 6, `Expected 6 Labyrinth floor groups, got ${LABYRINTH_FLOOR_GROUPS.length}`);
assert.equal(LABYRINTH_CHALLENGES.length, 30, `Expected 30 Labyrinth challenges, got ${LABYRINTH_CHALLENGES.length}`);
assert.equal(CHRONODIA_VARIANTS.length, 8, `Expected 8 Chronodia variants (#196-#203), got ${CHRONODIA_VARIANTS.length}`);
assert.ok(LEGACY_EXCLUSIVE_GEAR.length >= 30, `Expected >= 30 legacy exclusive gear items, got ${LEGACY_EXCLUSIVE_GEAR.length}`);
assert.equal(ALL_LEGACY_BOSS_IDS.length, 24, `Expected 24 optional local legacy boss IDs, got ${ALL_LEGACY_BOSS_IDS.length}`);
assert.deepEqual(
  [...legacyStorageMod.ALLOWED_LEGACY_BOSS_IDS].sort(),
  [...ALL_LEGACY_BOSS_IDS].sort(),
  'ALLOWED_LEGACY_BOSS_IDS in legacyBonusStorage.ts must match ALL_LEGACY_BOSS_IDS 1:1',
);
for (const legacyId of [
  ...SOUL_OF_CHAOS_DUNGEONS.map((d) => d.id),
  ...ALL_LEGACY_BOSS_IDS,
  ...LABYRINTH_CHALLENGES.map((c) => c.id),
  ...LEGACY_EXCLUSIVE_GEAR.map((g) => g.id),
]) {
  assert.ok(!uniqueProgressIds.has(legacyId), `Legacy ID '${legacyId}' collided with canonical Pixel Remaster ALL_PROGRESS_IDS`);
}

console.log(
  `[audit-data] PASS — 18 steps (249 chests), 17 chest locations (249 chests / 27 Mystic Key), 128 bestiary (${totalBestiaryDrops} drops), ${ITEMS_ENCYCLOPEDIA.length} encyclopedia items (${itemCategoryCounts.weapon} weapons / ${itemCategoryCounts.armor} armor / ${itemCategoryCounts.consumable} consumables / ${itemCategoryCounts['key-item']} key items), 64 spells (48 recommended) across 9 shops (8 towns + Caravan w/ Inn & Sanctuary), 12 enriched spell gear, 6 structured jobs (spell/weapon/armor matrices + ${MONK_UNARMED_FORMULAS.length} Monk formulas + ${PR_CORE_MECHANICS.length} PR mechanics), 4 presets, 24 achievements (23 Xbox), ${ALL_PROGRESS_IDS.length} unique progress IDs, plus fenced Legacy Bonus (4 Soul of Chaos dungeons / 16 bosses + 30 Labyrinth trials / 8 Chronodia variants / ${LEGACY_EXCLUSIVE_GEAR.length} gear).`,
);
