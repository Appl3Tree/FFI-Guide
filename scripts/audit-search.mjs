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

const [searchMod, walkthroughMod, bestiaryMod, equipMod, legacyMod] = await Promise.all([
  loadTsModule('src/lib/search.ts'),
  loadTsModule('src/data/walkthrough.ts'),
  loadTsModule('src/data/bestiary.ts'),
  loadTsModule('src/data/equipmentAndChests.ts'),
  loadTsModule('src/data/legacyBonusDungeons.ts'),
]);

const { buildSearchIndex, searchGuide } = searchMod;
const { WALKTHROUGH_STEPS } = walkthroughMod;
const { BESTIARY } = bestiaryMod;
const { CHEST_LOCATIONS } = equipMod;
const { SOUL_OF_CHAOS_DUNGEONS, CHRONODIA_VARIANTS } = legacyMod;

const safeIndex = buildSearchIndex(true);
const fullIndex = buildSearchIndex(false);

assert.equal(safeIndex.length, fullIndex.length, 'Safe and full search indices must have equal cardinality');

// 1. All 7 categories populated (6 core PR + fenced Legacy Bonus) & zero duplicate search IDs
const categories = new Set(safeIndex.map((item) => item.category));
assert.deepEqual(
  [...categories].sort(),
  [
    'Achievements',
    'Bestiary',
    'Chests & Gear',
    'Legacy Bonus',
    'Magic',
    'Party & Jobs',
    'Walkthrough',
  ],
);
const seenIds = new Set();
for (const item of safeIndex) {
  assert.ok(!seenIds.has(item.id), `Duplicate search item id: ${item.id}`);
  seenIds.add(item.id);
}

// 2. Zero spoiler leaks in spoilerSafe=true index
const redactedTerms = [
  "Bahamut's Class Promotion",
  'Bahamut',
  '2,000 Years Ago',
  'Four Fiends Rematch',
  'Present & Past',
  'Finale Past',
  'Past Finale',
  'Rematch',
  'Lich (Rematch)',
  'Marilith (Rematch)',
  'Kraken (Rematch)',
  'Tiamat (Rematch)',
];

// Also pull every declared spoilerTitle / spoilerName dynamically
for (const step of WALKTHROUGH_STEPS) {
  if (step.spoilerTitle) redactedTerms.push(step.spoilerTitle);
  for (const boss of step.bossCards ?? []) {
    if (boss.spoilerName && boss.spoilerName !== 'Chaos') {
      redactedTerms.push(boss.spoilerName);
    }
  }
}
for (const entry of BESTIARY) {
  if (entry.spoilerName && entry.spoilerName !== 'Chaos') {
    redactedTerms.push(entry.spoilerName);
  }
}
for (const loc of CHEST_LOCATIONS) {
  if (loc.spoilerName) {
    redactedTerms.push(loc.spoilerName);
  }
}
for (const dungeon of SOUL_OF_CHAOS_DUNGEONS) {
  for (const floor of dungeon.specialFloors) {
    if (floor.spoilerName) {
      redactedTerms.push(floor.spoilerName);
    }
  }
}
for (const variant of CHRONODIA_VARIANTS) {
  if (variant.attachmentsSpoiler) {
    redactedTerms.push(variant.attachmentsSpoiler);
  }
}

for (const item of safeIndex) {
  const combined = `${item.title} ${item.subtitle} ${item.keywords}`.toLowerCase();
  for (const term of redactedTerms) {
    assert.ok(
      !combined.includes(term.toLowerCase()),
      `SPOILER LEAK in spoilerSafe=true item '${item.id}': found '${term}'`,
    );
  }
}

// Specifically check #128 and Step 18 do not expose final boss identity 'Chaos' in title when spoilerSafe=true
const safe128 = safeIndex.find((item) => item.targetId === 'bestiary-128');
assert.ok(safe128, 'Missing bestiary-128 in safe index');
assert.equal(safe128.title, '#128 The True Final Boss');
assert.ok(!safe128.title.toLowerCase().includes('chaos'), '#128 leaked Chaos in spoilerSafe=true title!');

const full128 = fullIndex.find((item) => item.targetId === 'bestiary-128');
assert.equal(full128.title, '#128 Chaos');

// 3. Spoiler queries return 0 hits when spoilerSafe=true, and find hits when spoilerSafe=false
for (const secretQuery of [
  'Bahamut',
  'Lich (Rematch)',
  'Tiamat (Rematch)',
  '2,000 Years Ago',
  'Present & Past',
  'Rematch',
]) {
  const safeHits = searchGuide(secretQuery, true);
  assert.equal(
    safeHits.length,
    0,
    `Expected 0 results for '${secretQuery}' in spoilerSafe=true, got ${safeHits.length}`,
  );
  const fullHits = searchGuide(secretQuery, false);
  assert.ok(
    fullHits.length > 0,
    `Expected >=1 result for '${secretQuery}' in spoilerSafe=false, got 0`,
  );
}

// 4. Empty/whitespace queries return curated spoiler-safe quick jumps spanning all 6 categories
const safeQuickJumps = searchGuide('', true, 24);
const whitespaceQuickJumps = searchGuide('   ', true, 24);
assert.ok(safeQuickJumps.length >= 6 && safeQuickJumps.length <= 24, `Expected 6–24 quick jumps, got ${safeQuickJumps.length}`);
assert.deepEqual(whitespaceQuickJumps, safeQuickJumps, 'Whitespace query must match empty quick jumps');
assert.deepEqual(
  [...new Set(safeQuickJumps.map((r) => r.category))].sort(),
  ['Achievements', 'Bestiary', 'Chests & Gear', 'Magic', 'Party & Jobs', 'Walkthrough'],
  'Quick jumps must span all 6 guide categories',
);
assert.equal(
  safeQuickJumps.find((r) => r.targetId === 'bestiary-128')?.title,
  '#128 The True Final Boss',
  'Quick jumps must respect spoilerSafe=true',
);
assert.equal(
  searchGuide('', false, 24).find((r) => r.targetId === 'bestiary-128')?.title,
  '#128 Chaos',
  'Quick jumps must reveal full names when spoilerSafe=false',
);
assert.equal(
  safeQuickJumps.find((r) => r.targetId === 'loc-chaos-shrine')?.title,
  'Chaos Shrine (Initial & Finale) (13 chests)',
  'Quick jumps must respect spoilerSafe=true for loc-chaos-shrine',
);
assert.equal(
  searchGuide('', false, 24).find((r) => r.targetId === 'loc-chaos-shrine')?.title,
  'Chaos Shrine (Present & Past) (13 chests)',
  'Quick jumps must reveal loc-chaos-shrine spoilerName when spoilerSafe=false',
);
assert.equal(searchGuide('', true, 6).length, 6, 'Empty query must respect limit parameter');

// 5. Core player search queries succeed under spoilerSafe=true
assert.ok(searchGuide('Warmech', true).some((r) => r.targetId === 'bestiary-118'));
assert.ok(searchGuide('Excalibur', true).some((r) => r.targetId === 'ach-sword-of-myth'));
assert.ok(searchGuide('Masamune', true).some((r) => r.targetId === 'loc-chaos-shrine'));
assert.ok(searchGuide('Ribbon', true).length >= 3);
assert.ok(searchGuide('Flare', true).some((r) => r.targetId === 'spell-black-8-flare'));
assert.ok(searchGuide('Hidden Game', true).some((r) => r.targetId === 'ach-hidden-game'));
assert.ok(searchGuide("Giant's Gloves", true).some((r) => r.targetId === 'gear-giants-gloves'));

// 6. Legacy Edition Bonus Dungeons search probes (spoiler-safe & full)
assert.ok(searchGuide('Earthgift Shrine', true).some((r) => r.targetId === 'soc-earthgift-shrine'));
assert.ok(searchGuide('Whisperwind Cove', true).some((r) => r.targetId === 'soc-whisperwind-cove'));
assert.ok(searchGuide('Shinryu', true).some((r) => r.targetId === 'soc-boss-shinryu'));
assert.ok(searchGuide('Chronodia', true).some((r) => r.targetId === 'chronodia-203'));
assert.ok(searchGuide("Barbarian's Sword", true).some((r) => r.targetId === 'legacy-gear-barbarians-sword' || r.targetId === 'chronodia-203'));
assert.ok(searchGuide('Slay or Be Slain', true).some((r) => r.targetId === 'lot-trial-25'));
assert.ok(searchGuide("Angel's Ring", true).some((r) => r.view === 'legacy-bonus'));
const safeChronodia203 = safeIndex.find((r) => r.targetId === 'chronodia-203');
assert.ok(safeChronodia203, 'Missing chronodia-203 in safe index');
assert.ok(
  !safeChronodia203.keywords.toLowerCase().includes("chaos's head"),
  'chronodia-203 leaked Chaos head in spoilerSafe=true!',
);

console.log(
  `[audit-search] PASS — ${safeIndex.length} indexed items across 7 categories (6 core PR + fenced Legacy Bonus), zero spoiler leaks in spoilerSafe=true, all spoiler & player queries verified.`,
);
