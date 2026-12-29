import type { PlaystyleMode, PreCutoffGate } from '../types/guide';
import { ACHIEVEMENTS } from './achievementsAndEditions';
import { BESTIARY } from './bestiary';
import { CHEST_LOCATIONS, SPELL_CASTING_GEAR } from './equipmentAndChests';
import { MAGIC_SPELLS } from './magicAndShops';
import { WALKTHROUGH_STEPS } from './walkthrough';

export interface PlaystyleSummary {
  mode: PlaystyleMode;
  label: string;
  description: string;
  done: number;
  total: number;
  percent: number;
}

export const PLAYSTYLE_META: Record<
  PlaystyleMode,
  { label: string; shortLabel: string; description: string }
> = {
  story: {
    label: 'Story / Casual · Zero Missables',
    shortLabel: 'Story',
    description: 'All 18 chronological stops plus essential key items and story milestones—no rare-spawn or full-chest gating.',
  },
  platinum: {
    label: 'Platinum / Achievements',
    shortLabel: 'Platinum',
    description: 'Every requirement for Master of I: all 18 stops, route pickups, 249 chests (17 locations), 128 Bestiary entries (incl. Warmech), 15-Puzzle, Class Change, Excalibur, and 24 achievements.',
  },
  '100%': {
    label: 'True 100% Completion',
    shortLabel: 'True 100%',
    description: 'Everything in Platinum plus all 12 spell-casting equipment pieces and all 48 optimal 3-of-4 Vancian spells across White & Black Magic Lv.1–8.',
  },
};

const STEP_CHECK_IDS: readonly string[] = WALKTHROUGH_STEPS.map((step) => step.checkId);
const ALL_PICKUP_IDS: readonly string[] = WALKTHROUGH_STEPS.flatMap((step) =>
  step.pickupChecks.map((pickup) => pickup.id),
);
const STORY_PICKUP_IDS: readonly string[] = WALKTHROUGH_STEPS.flatMap((step) =>
  step.pickupChecks.filter((pickup) => pickup.category === 'key-item').map((pickup) => pickup.id),
);
const CHEST_LOCATION_IDS: readonly string[] = CHEST_LOCATIONS.map((loc) => loc.id);
const BESTIARY_IDS: readonly string[] = BESTIARY.map((entry) => entry.id);
const ACHIEVEMENT_IDS: readonly string[] = ACHIEVEMENTS.map((ach) => ach.id);
const SPELL_GEAR_IDS: readonly string[] = SPELL_CASTING_GEAR.map((item) => item.id);
const RECOMMENDED_SPELL_IDS: readonly string[] = MAGIC_SPELLS.filter((spell) => spell.recommended).map(
  (spell) => spell.id,
);
const ALL_SPELL_IDS: readonly string[] = MAGIC_SPELLS.map((spell) => spell.id);

export const ALL_PROGRESS_IDS: readonly string[] = [
  ...STEP_CHECK_IDS,
  ...ALL_PICKUP_IDS,
  ...CHEST_LOCATION_IDS,
  ...SPELL_GEAR_IDS,
  ...BESTIARY_IDS,
  ...ACHIEVEMENT_IDS,
  ...ALL_SPELL_IDS,
];

const labelEntries: [string, string][] = [];
for (const step of WALKTHROUGH_STEPS) {
  labelEntries.push([step.checkId, `Step ${step.order}: ${step.title}`]);
  for (const pickup of step.pickupChecks) {
    labelEntries.push([pickup.id, pickup.label]);
  }
}
for (const loc of CHEST_LOCATIONS) {
  labelEntries.push([loc.id, `${loc.name} (${loc.chestCount} chests)`]);
}
for (const gear of SPELL_CASTING_GEAR) {
  labelEntries.push([gear.id, `${gear.name} (casts ${gear.castsSpell})`]);
}
for (const entry of BESTIARY) {
  labelEntries.push([entry.id, `#${entry.no} ${entry.name}`]);
}
for (const ach of ACHIEVEMENTS) {
  labelEntries.push([ach.id, `${ach.name} (${ach.trophyGrade})`]);
}
for (const spell of MAGIC_SPELLS) {
  labelEntries.push([
    spell.id,
    `${spell.name} (${spell.school === 'white' ? 'White' : 'Black'} Lv.${spell.level})`,
  ]);
}

export const PROGRESS_LABELS: Readonly<Record<string, string>> = Object.fromEntries(labelEntries);

const STORY_IDS: readonly string[] = [...STEP_CHECK_IDS, ...STORY_PICKUP_IDS];

const PLATINUM_IDS: readonly string[] = [
  ...STEP_CHECK_IDS,
  ...ALL_PICKUP_IDS,
  ...CHEST_LOCATION_IDS,
  ...BESTIARY_IDS,
  ...ACHIEVEMENT_IDS,
];

const TRUE_100_IDS: readonly string[] = [
  ...PLATINUM_IDS,
  ...SPELL_GEAR_IDS,
  ...RECOMMENDED_SPELL_IDS,
];

const PLAYSTYLE_SETS: Record<PlaystyleMode, ReadonlySet<string>> = {
  story: new Set(STORY_IDS),
  platinum: new Set(PLATINUM_IDS),
  '100%': new Set(TRUE_100_IDS),
};

export function getPlaystyleIds(mode: PlaystyleMode): readonly string[] {
  if (mode === 'story') return STORY_IDS;
  if (mode === 'platinum') return PLATINUM_IDS;
  return TRUE_100_IDS;
}

export function getPlaystyleSummary(
  mode: PlaystyleMode,
  checked: Record<string, boolean>,
): PlaystyleSummary {
  const ids = getPlaystyleIds(mode);
  let done = 0;
  for (const id of ids) {
    if (checked[id]) done += 1;
  }
  const total = ids.length;
  const percent = total === 0 ? 0 : Math.round((done / total) * 100);
  const meta = PLAYSTYLE_META[mode];
  return {
    mode,
    label: meta.label,
    description: meta.description,
    done,
    total,
    percent,
  };
}

/**
 * Evaluates a PreCutoffGate under the active PlaystyleMode.
 * Enforces the True 100% Gate Release Invariant: in '100%' mode every single
 * requiredCheckId on the gate MUST be checked before isSafe becomes true.
 */
export function evaluateGate(
  gate: PreCutoffGate,
  mode: PlaystyleMode,
  checked: Record<string, boolean>,
): { remainingIds: string[]; completedIds: string[]; isSafe: boolean } {
  const relevantIds =
    mode === '100%'
      ? gate.requiredCheckIds
      : gate.requiredCheckIds.filter((id) => PLAYSTYLE_SETS[mode].has(id));

  const completedIds: string[] = [];
  const remainingIds: string[] = [];

  for (const id of relevantIds) {
    if (checked[id]) {
      completedIds.push(id);
    } else {
      remainingIds.push(id);
    }
  }

  return {
    remainingIds,
    completedIds,
    isSafe: remainingIds.length === 0,
  };
}
