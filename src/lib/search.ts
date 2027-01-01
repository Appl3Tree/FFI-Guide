import type { SearchResultItem } from '../types/guide';
import { ACHIEVEMENTS, EDITION_DELTAS } from '../data/achievementsAndEditions';
import { BESTIARY, BESTIARY_BY_NO } from '../data/bestiary';
import {
  CHEST_LOCATIONS,
  JOB_CLASSES,
  PARTY_PRESETS,
  SPELL_CASTING_GEAR,
} from '../data/equipmentAndChests';
import { ITEMS_ENCYCLOPEDIA } from '../data/itemsEncyclopedia';
import {
  CHRONODIA_VARIANTS,
  LABYRINTH_CHALLENGES,
  LEGACY_EXCLUSIVE_GEAR,
  SOUL_OF_CHAOS_DUNGEONS,
} from '../data/legacyBonusDungeons';
import { MAGIC_SPELLS, TOWN_SHOPS } from '../data/magicAndShops';
import { WALKTHROUGH_STEPS } from '../data/walkthrough';

interface IndexedSearchEntry {
  item: SearchResultItem;
  titleLower: string;
  subtitleLower: string;
  haystack: string;
}

const QUICK_JUMP_TARGET_IDS: readonly string[] = [
  'step-01-cornelia',
  'bestiary-118',
  'spell-black-4-haste',
  'loc-flying-fortress',
  'preset-classic-balanced',
  'ach-master-of-i',
  'step-07-mystic-key-duergar',
  'bestiary-049',
  'spell-black-2-temper',
  'gear-giants-gloves',
  'job-warrior',
  'ach-hidden-game',
  'step-16-mirage-flying-fortress',
  'bestiary-128',
  'spell-black-8-flare',
  'loc-chaos-shrine',
  'job-monk',
  'ach-sword-of-myth',
];

const cachedIndices: {
  safe?: readonly IndexedSearchEntry[];
  full?: readonly IndexedSearchEntry[];
} = {};

const cachedQuickJumps: {
  safe?: readonly SearchResultItem[];
  full?: readonly SearchResultItem[];
} = {};

function pickText(safeText: string, spoilerText: string | undefined, spoilerSafe: boolean): string {
  if (spoilerSafe || !spoilerText) return safeText;
  return spoilerText;
}

function createSearchItems(spoilerSafe: boolean): SearchResultItem[] {
  const items: SearchResultItem[] = [];

  // 1. Walkthrough (18 stops)
  for (const step of WALKTHROUGH_STEPS) {
    const resolvedTitle = pickText(step.title, step.spoilerTitle, spoilerSafe);
    const bossNames = (step.bossCards ?? []).map((boss) =>
      pickText(boss.name, boss.spoilerName, spoilerSafe),
    );
    const pickupLabels = step.pickupChecks.map((p) => p.label);
    const shopTowns = (step.inlineShops ?? []).map((s) => s.town);

    items.push({
      id: `search-walkthrough-${step.id}`,
      title: `Step ${step.order}: ${resolvedTitle}`,
      subtitle: `${step.location} · ${step.recommendedLevel} · ${step.cumulativeChests}/249 chests`,
      category: 'Walkthrough',
      view: 'walkthrough',
      targetId: step.id,
      keywords: [
        step.actTitle,
        step.crystalTag,
        step.location,
        step.summary,
        ...bossNames,
        ...pickupLabels,
        ...shopTowns,
      ].join(' '),
    });
  }

  // 2. Bestiary (all 128 entries)
  for (const entry of BESTIARY) {
    const resolvedName = pickText(entry.name, entry.spoilerName, spoilerSafe);
    items.push({
      id: `search-bestiary-${entry.no}`,
      title: `#${entry.no} ${resolvedName}`,
      subtitle: `HP ${entry.hp} · ${entry.exp.toLocaleString('en-US')} EXP · ${entry.gil.toLocaleString('en-US')} Gil · ${entry.locations}`,
      category: 'Bestiary',
      view: 'bestiary',
      targetId: entry.id,
      keywords: [
        entry.no,
        `#${entry.no}`,
        resolvedName,
        entry.locations,
        entry.weaknesses,
        entry.elementalResistances,
        entry.statusImmunities,
        ...entry.drops.map((d) => `${d.item} ${d.rate}`),
        entry.notes,
        entry.isBoss ? 'boss fiend' : '',
        entry.isRare ? `rare spawn ${entry.rareRate ?? ''}` : '',
      ]
        .filter(Boolean)
        .join(' '),
    });
  }

  // 3. Magic Spells (all 64) + Town Shops (all 8)
  for (const spell of MAGIC_SPELLS) {
    const schoolLabel = spell.school === 'white' ? 'White Magic' : 'Black Magic';
    items.push({
      id: `search-magic-${spell.id}`,
      title: `${spell.name} (${schoolLabel} Lv.${spell.level})`,
      subtitle: `${spell.town} · ${spell.cost.toLocaleString('en-US')} Gil`,
      category: 'Magic',
      view: 'magic',
      targetId: spell.id,
      keywords: [
        spell.name,
        schoolLabel,
        `lv${spell.level}`,
        `level ${spell.level}`,
        spell.town,
        spell.effect,
        spell.classes,
        spell.recommended ? 'recommended optimal pick' : 'optional skip',
      ].join(' '),
    });
  }

  for (const shop of TOWN_SHOPS) {
    const inventoryNames = [
      ...shop.weapons.map((w) => w.name),
      ...shop.armor.map((a) => a.name),
      ...shop.items.map((it) => it.name),
      ...shop.whiteMagic.map((m) => m.name),
      ...shop.blackMagic.map((m) => m.name),
    ];
    const innLabel = shop.innCost !== null ? `Inn ${shop.innCost}G` : 'No Inn';
    const sanctuaryLabel =
      shop.sanctuaryCost !== null ? `Sanctuary ${shop.sanctuaryCost}G` : 'No Sanctuary';
    items.push({
      id: `search-shop-${shop.id}`,
      title: `${shop.town} Shops`,
      subtitle: `Act ${shop.act} · ${innLabel} · ${sanctuaryLabel} · ${shop.items.length} items · ${shop.whiteMagic.length + shop.blackMagic.length} spells`,
      category: 'Magic',
      view: 'magic',
      targetId: shop.id,
      keywords: `${shop.town} shop vendor merchant buy inn sanctuary church ${shop.serviceNote ?? ''} ${inventoryNames.join(' ')}`,
    });
  }

  // 4. Chests (17 locations = 249) & Spell-Casting Gear (12 items)
  for (const loc of CHEST_LOCATIONS) {
    const resolvedName = pickText(loc.name, loc.spoilerName, spoilerSafe);
    items.push({
      id: `search-chest-${loc.id}`,
      title: `${resolvedName} (${loc.chestCount} chests)`,
      subtitle:
        loc.mysticKeyCount > 0
          ? `Act ${loc.act} · ${loc.mysticKeyCount} Mystic Key locked`
          : `Act ${loc.act} · All unlocked`,
      category: 'Chests & Gear',
      view: 'chests',
      targetId: loc.id,
      keywords: [
        resolvedName,
        'chest treasure',
        loc.mysticKeyCount > 0 ? 'mystic key locked' : '',
        ...loc.notableLoot,
        loc.notes,
      ]
        .filter(Boolean)
        .join(' '),
    });
  }

  for (const gear of SPELL_CASTING_GEAR) {
    items.push({
      id: `search-gear-${gear.id}`,
      title: `${gear.name} (casts ${gear.castsSpell})`,
      subtitle: `${gear.kind} · ${gear.spellTarget} · ${gear.location}`,
      category: 'Chests & Gear',
      view: 'chests',
      targetId: gear.id,
      keywords: `${gear.name} ${gear.kind} ${gear.castsSpell} ${gear.spellTarget} ${gear.spellEffect} ${gear.eligibleClasses} ${gear.location} ${gear.tip} spell casting item free`,
    });
  }

  // 4b. Full Items & Equipment Encyclopedia (Weapons, Armor, Consumables, Key Items)
  const itemCategoryLabels = {
    weapon: 'Weapon',
    armor: 'Armor',
    consumable: 'Consumable',
    'key-item': 'Key Item',
  } as const;

  for (const item of ITEMS_ENCYCLOPEDIA) {
    const catLabel = itemCategoryLabels[item.category];
    const droppedByTerms = item.droppedByNos.map((no) => {
      const enemy = BESTIARY_BY_NO[no];
      if (!enemy) return `#${no}`;
      return `#${no} ${pickText(enemy.name, enemy.spoilerName, spoilerSafe)}`;
    });

    items.push({
      id: `search-item-${item.id}`,
      title: item.name,
      subtitle: `${catLabel} · ${item.subCategory} · ${item.stats} · ${item.cost}`,
      category: 'Chests & Gear',
      view: 'chests',
      targetId: item.id,
      keywords: [
        item.name,
        catLabel,
        item.category,
        item.subCategory,
        item.stats,
        item.cost,
        item.classes ?? '',
        item.effect,
        item.sources,
        item.castsSpell ? `casts ${item.castsSpell} spell item` : '',
        ...droppedByTerms,
      ]
        .filter(Boolean)
        .join(' '),
    });
  }

  // 5. Party & Jobs (6 classes + 4 presets)
  for (const job of JOB_CLASSES) {
    items.push({
      id: `search-job-${job.id}`,
      title: `${job.starterName} → ${job.promotedName}`,
      subtitle: `${job.role} · HP ${job.initialStats.hp} / STR ${job.initialStats.str} / INT ${job.initialStats.int}`,
      category: 'Party & Jobs',
      view: 'party',
      targetId: job.id,
      keywords: `${job.starterName} ${job.promotedName} ${job.role} ${job.strengths} ${job.weaknesses} ${job.magicAccess} ${job.promotionChanges} ${job.spellAccessMatrix.summary} ${job.maxMpCharges.note} ${job.endgameGear} class change promotion unarmed stats mp matrix`,
    });
  }

  for (const preset of PARTY_PRESETS) {
    items.push({
      id: `search-preset-${preset.id}`,
      title: preset.name,
      subtitle: `${preset.tier} · ${preset.composition.join(' / ')}`,
      category: 'Party & Jobs',
      view: 'party',
      targetId: preset.id,
      keywords: `${preset.name} ${preset.tier} ${preset.composition.join(' ')} ${preset.whyItWorks} ${preset.watchOutFor} party build`,
    });
  }

  // 6. Achievements (24) & Edition Deltas
  for (const ach of ACHIEVEMENTS) {
    items.push({
      id: `search-ach-${ach.id}`,
      title: ach.name,
      subtitle: `${ach.trophyGrade} · ${ach.condition}`,
      category: 'Achievements',
      view: 'achievements',
      targetId: ach.id,
      keywords: `${ach.name} ${ach.trophyGrade} ${ach.condition} ${ach.category} ${ach.tip} trophy achievement ${ach.xboxIncluded ? 'xbox' : 'playstation steam platinum'}`,
    });
  }

  for (const delta of EDITION_DELTAS) {
    items.push({
      id: `search-delta-${delta.id}`,
      title: delta.title,
      subtitle: delta.editions,
      category: 'Achievements',
      view: 'achievements',
      targetId: delta.id,
      keywords: `${delta.title} ${delta.editions} ${delta.pixelRemasterStatus} ${delta.details} gba psp dawn of souls 20th anniversary edition difference`,
    });
  }

  // 7. Fenced Legacy Edition Bonus Dungeons (GBA Soul of Chaos + PSP Labyrinth of Time)
  for (const dungeon of SOUL_OF_CHAOS_DUNGEONS) {
    const floorNames = dungeon.specialFloors
      .map((f) => pickText(f.name, f.spoilerName, spoilerSafe))
      .join(' ');
    items.push({
      id: `search-legacy-${dungeon.id}`,
      title: `${dungeon.name} (${dungeon.floors}F · Legacy GBA/PSP)`,
      subtitle: `${dungeon.cameoLabel} · Unlocks: ${dungeon.unlockTrigger}`,
      category: 'Legacy Bonus',
      view: 'legacy-bonus',
      targetId: dungeon.id,
      keywords: `${dungeon.name} ${dungeon.cameoLabel} ${dungeon.overworldLocation} ${dungeon.unlockTrigger} ${dungeon.oneTimeBossChest} ${floorNames} soul of chaos gba psp bonus dungeon dawn of souls`,
    });

    for (const boss of dungeon.bosses) {
      items.push({
        id: `search-legacy-${boss.id}`,
        title: `#${boss.bestiaryNo} ${boss.name} (${dungeon.name})`,
        subtitle: `Legacy GBA/PSP Boss · HP ${boss.hp} · Drop: ${boss.guaranteedDrop}`,
        category: 'Legacy Bonus',
        view: 'legacy-bonus',
        targetId: boss.id,
        keywords: `${boss.name} ${boss.bestiaryNo} ${boss.cameoGame} ${dungeon.name} ${boss.weaknesses} ${boss.signatureMoves} ${boss.guaranteedDrop} ${boss.oneTimeChest ?? ''} soul of chaos boss gba psp`,
      });
    }
  }

  for (const variant of CHRONODIA_VARIANTS) {
    const attachments = pickText(
      variant.attachmentsSafe,
      variant.attachmentsSpoiler,
      spoilerSafe,
    );
    items.push({
      id: `search-legacy-${variant.id}`,
      title: `#${variant.bestiaryNo} ${variant.formLabel} (Labyrinth of Time)`,
      subtitle: `Legacy PSP/iOS · HP ${variant.hp} · Drop: ${variant.guaranteedDrop}`,
      category: 'Legacy Bonus',
      view: 'legacy-bonus',
      targetId: variant.id,
      keywords: `${variant.formLabel} chronodia ${variant.bestiaryNo} ${attachments} ${variant.shortestRoute} ${variant.addedMoves} ${variant.guaranteedDrop} ${variant.dropStats} labyrinth of time psp blue seal red seal`,
    });
  }

  for (const trial of LABYRINTH_CHALLENGES) {
    items.push({
      id: `search-legacy-${trial.id}`,
      title: `Trial #${trial.number}: ${trial.name}`,
      subtitle: `Labyrinth of Time · ${trial.floorGroup} (Max ${trial.maxSacrifices} sacrifices)`,
      category: 'Legacy Bonus',
      view: 'legacy-bonus',
      targetId: trial.id,
      keywords: `${trial.name} ${trial.floorGroup} ${trial.tip} ${trial.oneTimeChests ?? ''} ${trial.warning ?? ''} labyrinth of time puzzle trial psp`,
    });
  }

  for (const gear of LEGACY_EXCLUSIVE_GEAR) {
    items.push({
      id: `search-legacy-${gear.id}`,
      title: `${gear.name} (${gear.source})`,
      subtitle: `Legacy ${gear.kind} · ${gear.editionAvailability}`,
      category: 'Legacy Bonus',
      view: 'legacy-bonus',
      targetId: gear.id,
      keywords: `${gear.name} ${gear.kind} ${gear.source} ${gear.acquisition} ${gear.statsAndEffect} ${gear.eligibleClasses} ${gear.caveat ?? ''} legacy bonus gear gba psp`,
    });
  }

  return items;
}

function getCachedIndex(spoilerSafe: boolean): readonly IndexedSearchEntry[] {
  const key = spoilerSafe ? 'safe' : 'full';
  const existing = cachedIndices[key];
  if (existing) return existing;

  const built: IndexedSearchEntry[] = createSearchItems(spoilerSafe).map((item) => {
    const titleLower = item.title.toLowerCase();
    const subtitleLower = item.subtitle.toLowerCase();
    return {
      item,
      titleLower,
      subtitleLower,
      haystack: `${titleLower} ${subtitleLower} ${item.keywords.toLowerCase()}`,
    };
  });
  cachedIndices[key] = built;
  return built;
}

function getQuickJumps(spoilerSafe: boolean): readonly SearchResultItem[] {
  const key = spoilerSafe ? 'safe' : 'full';
  const existing = cachedQuickJumps[key];
  if (existing) return existing;

  const byTarget = new Map<string, SearchResultItem>();
  for (const entry of getCachedIndex(spoilerSafe)) {
    byTarget.set(entry.item.targetId, entry.item);
  }
  const picks: SearchResultItem[] = [];
  for (const targetId of QUICK_JUMP_TARGET_IDS) {
    const match = byTarget.get(targetId);
    if (match) picks.push(match);
  }
  cachedQuickJumps[key] = picks;
  return picks;
}

export function buildSearchIndex(spoilerSafe: boolean): SearchResultItem[] {
  return getCachedIndex(spoilerSafe).map((entry) => entry.item);
}

export function searchGuide(
  query: string,
  spoilerSafe: boolean,
  limit = 24,
): SearchResultItem[] {
  const cap = Math.max(1, limit);
  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    return getQuickJumps(spoilerSafe).slice(0, cap);
  }

  const tokens = normalized.split(/\s+/).filter(Boolean);
  const index = getCachedIndex(spoilerSafe);
  const scored: { item: SearchResultItem; score: number }[] = [];

  for (const entry of index) {
    let matchedAll = true;
    for (const token of tokens) {
      if (!entry.haystack.includes(token)) {
        matchedAll = false;
        break;
      }
    }
    if (!matchedAll) continue;

    let score = 0;
    if (entry.titleLower === normalized) score += 100;
    else if (entry.titleLower.startsWith(normalized)) score += 60;
    else if (entry.titleLower.includes(normalized)) score += 40;
    if (entry.subtitleLower.includes(normalized)) score += 20;

    for (const token of tokens) {
      if (entry.titleLower.includes(token)) score += 15;
      else if (entry.subtitleLower.includes(token)) score += 8;
      else score += 4;
    }

    scored.push({ item: entry.item, score });
  }

  scored.sort((a, b) => b.score - a.score || a.item.title.localeCompare(b.item.title));
  return scored.slice(0, cap).map((entry) => entry.item);
}
