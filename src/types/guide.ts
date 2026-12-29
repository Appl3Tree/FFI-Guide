export type ActiveView =
  | 'chronicle'
  | 'walkthrough'
  | 'chests'
  | 'magic'
  | 'party'
  | 'bestiary'
  | 'achievements';

export type PlaystyleMode = 'story' | 'platinum' | '100%';
export type GuideTheme = 'dark' | 'light';
export type GuidePlatform = 'pixel-remaster' | 'gba-psp';

export type RecoveryStatus =
  | 'always-available'
  | 'revisitable-dungeon'
  | 'pre-finale-prep'
  | 'gba-psp-bonus';

export interface GuidePreferences {
  theme: GuideTheme;
  spoilerSafe: boolean;
  platform: GuidePlatform;
}

export interface PersistedGuideState {
  schemaVersion: 2;
  guideSlug: 'ff1';
  checked: Record<string, boolean>;
  preferences: GuidePreferences;
  notes: string;
  updatedAt: number;
}

export interface CompanionState {
  playstyle: PlaystyleMode;
  focusMode: boolean;
  currentLabel: string;
  nextCutoff: string;
  updatedAt: number;
}

export type SyncStatus =
  | 'local-only'
  | 'signed-out'
  | 'syncing'
  | 'synced'
  | 'conflict'
  | 'error';

export interface SyncConflict {
  localState: PersistedGuideState;
  cloudState: PersistedGuideState;
  onlyLocalIds: string[];
  onlyCloudIds: string[];
}

export interface BossAiAction {
  action: string;
  chance: string;
  note?: string;
}

export interface BossQuickCard {
  id: string;
  bestiaryNo: string;
  name: string;
  spoilerName?: string;
  hp: string;
  weaknesses: string;
  resistances: string;
  keyPrep: string;
  killMoveWarning: string;
  tactics: string;
  recovery: RecoveryStatus;
  aiBreakdown?: readonly BossAiAction[];
  legacyCycleNote?: string;
}

export interface InlineShopBuy {
  name: string;
  cost: string;
  note: string;
  priority: 'essential' | 'recommended' | 'optional';
}

export interface InlineShopStop {
  town: string;
  targetShopId?: string;
  shopKinds: string;
  recommendedBuys: readonly InlineShopBuy[];
  tip?: string;
}

export interface RoutePickupCheck {
  id: string;
  label: string;
  location: string;
  category: 'chest-sweep' | 'key-item' | 'spell-gear' | 'rare-spawn' | 'minigame';
  recovery: RecoveryStatus;
  note?: string;
}

export interface PreCutoffGate {
  id: string;
  title: string;
  warning: string;
  recovery: RecoveryStatus;
  requiredCheckIds: readonly string[];
}

export interface WalkthroughStep {
  id: string;
  order: number;
  act: 1 | 2 | 3 | 4;
  actTitle: string;
  crystalTag: 'prelude' | 'earth' | 'fire' | 'water' | 'wind' | 'chaos';
  title: string;
  spoilerTitle?: string;
  location: string;
  recommendedLevel: string;
  chestDelta: number;
  cumulativeChests: number;
  summary: string;
  directions: readonly string[];
  inlineShops?: readonly InlineShopStop[];
  bossCards?: readonly BossQuickCard[];
  linkedBestiaryNos?: readonly string[];
  linkedSpellIds?: readonly string[];
  linkedChestLocationIds?: readonly string[];
  linkedAchievementIds?: readonly string[];
  pickupChecks: readonly RoutePickupCheck[];
  gate?: PreCutoffGate;
  editionNote?: string;
  checkId: string;
}

export interface BestiaryDrop {
  item: string;
  rate: string;
}

export interface BestiaryEntry {
  no: string;
  id: string;
  name: string;
  spoilerName?: string;
  hp: string;
  exp: number;
  gil: number;
  attack: number;
  defense: number;
  locations: string;
  weaknesses: string;
  elementalResistances: string;
  statusImmunities: string;
  drops: readonly BestiaryDrop[];
  notes: string;
  isBoss?: boolean;
  isRare?: boolean;
  rareRate?: string;
  act: 1 | 2 | 3 | 4;
}

export type ItemCatalogCategory = 'weapon' | 'armor' | 'consumable' | 'key-item';

export interface ItemEncyclopediaEntry {
  id: string;
  name: string;
  category: ItemCatalogCategory;
  subCategory: string;
  stats: string;
  cost: string;
  classes?: string;
  effect: string;
  sources: string;
  droppedByNos: readonly string[];
  castsSpell?: string;
}

export interface MagicSpell {
  id: string;
  school: 'white' | 'black';
  level: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;
  name: string;
  town: string;
  cost: number;
  effect: string;
  classes: string;
  recommended: boolean;
}

export interface TownShopEntry {
  id: string;
  town: string;
  act: 1 | 2 | 3 | 4;
  innCost: number | null;
  sanctuaryCost: number | null;
  serviceNote?: string;
  weapons: readonly { name: string; cost: number; note?: string }[];
  armor: readonly { name: string; cost: number; note?: string }[];
  items: readonly { name: string; cost: number; note?: string }[];
  whiteMagic: readonly { name: string; level: number; cost: number }[];
  blackMagic: readonly { name: string; level: number; cost: number }[];
}

export interface ChestLocation {
  id: string;
  name: string;
  spoilerName?: string;
  act: 1 | 2 | 3 | 4;
  chestCount: number;
  mysticKeyCount: number;
  notableLoot: readonly string[];
  walkthroughStepId: string;
  notes: string;
  recovery: RecoveryStatus;
}

export interface SpellCastingGear {
  id: string;
  name: string;
  kind: 'Weapon' | 'Armor' | 'Shield' | 'Helm' | 'Gauntlet';
  castsSpell: string;
  spellTarget: string;
  spellEffect: string;
  eligibleClasses: string;
  location: string;
  tip: string;
}

export interface JobInitialStats {
  hp: number;
  str: number;
  agi: number;
  int: number;
  sta: number;
  lck: number;
}

export interface JobSpellTierAccess {
  level: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;
  school: 'white' | 'black';
  baseSpells: readonly string[];
  promotedOnlySpells: readonly string[];
  excludedSpells: readonly string[];
}

export interface JobSpellAccessMatrix {
  summary: string;
  canCastBase: boolean;
  canCastPromoted: boolean;
  tiers: readonly JobSpellTierAccess[];
}

export interface JobMpCharges {
  perTier: readonly [number, number, number, number, number, number, number, number];
  note: string;
}

export interface JobEquipAccess {
  base: readonly string[];
  promotedOnly: readonly string[];
}

export interface JobClassEntry {
  id: string;
  starterName: string;
  promotedName: string;
  role: string;
  strengths: string;
  weaknesses: string;
  magicAccess: string;
  endgameGear: string;
  initialStats: JobInitialStats;
  promotionChanges: string;
  spellAccessMatrix: JobSpellAccessMatrix;
  maxMpCharges: JobMpCharges;
  equippableWeapons: JobEquipAccess;
  equippableArmor: JobEquipAccess;
}

export interface MonkFormulaEntry {
  id: string;
  metric: string;
  monkFormula: string;
  masterFormula: string;
  tacticalNote: string;
}

export interface PrMechanicEntry {
  id: string;
  title: string;
  category: 'Magic' | 'Combat & AI' | 'Exploration & Shops' | 'Progression';
  prBehavior: string;
  comparisonNote: string;
}

export interface PartyPreset {
  id: string;
  name: string;
  tier: 'Beginner Friendly' | 'Balanced Veteran' | 'Speed / Physical' | 'Magic Powerhouse';
  composition: readonly [string, string, string, string];
  whyItWorks: string;
  watchOutFor: string;
}

export interface AchievementEntry {
  id: string;
  name: string;
  trophyGrade: 'Platinum' | 'Gold' | 'Silver' | 'Bronze';
  condition: string;
  category: 'story' | 'collectible' | 'bestiary' | 'mastery' | 'minigame';
  xboxIncluded: boolean;
  linkedStepId?: string;
  tip: string;
}

export interface EditionDeltaComparisonRow {
  label: string;
  legacyValue: string;
  pixelRemasterValue: string;
}

export interface EditionDeltaEntry {
  id: string;
  title: string;
  editions: string;
  pixelRemasterStatus: string;
  details: string;
  comparisonTable?: readonly EditionDeltaComparisonRow[];
}

export interface SearchResultItem {
  id: string;
  title: string;
  subtitle: string;
  category: 'Walkthrough' | 'Bestiary' | 'Magic' | 'Chests & Gear' | 'Party & Jobs' | 'Achievements';
  view: ActiveView;
  targetId: string;
  keywords: string;
}
