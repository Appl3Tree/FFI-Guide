import { useDeferredValue, useEffect, useMemo, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import {
  ArrowRight,
  BookOpen,
  FlaskConical,
  KeyRound,
  Package,
  Search,
  Shield,
  Swords,
  Wand2,
} from 'lucide-react';
import { BESTIARY_BY_NO } from '../../data/bestiary';
import { CHEST_LOCATIONS, SPELL_CASTING_GEAR } from '../../data/equipmentAndChests';
import { ITEMS_ENCYCLOPEDIA } from '../../data/itemsEncyclopedia';
import { resolveSpoilerText } from '../../lib/spoiler';
import type { ItemCatalogCategory } from '../../types/guide';
import { CheckBoxRow } from '../ui/CheckBoxRow';
import { RecoveryBadge } from '../ui/RecoveryBadge';

type EncyclopediaTab = 'chests-gear' | ItemCatalogCategory;

interface ChestsAndGearViewProps {
  checked: Record<string, boolean>;
  spoilerSafe: boolean;
  highlightId?: string | null;
  highlightNonce?: number;
  onToggleChecked: (id: string, value?: boolean) => void;
  onJumpToStep: (stepId: string) => void;
  onJumpToBestiary: (bestiaryNo: string) => void;
}

const CATEGORY_PILL_CLASS: Record<ItemCatalogCategory, string> = {
  weapon: 'crystal-fire',
  armor: 'crystal-water',
  consumable: 'crystal-earth',
  'key-item': 'crystal-chaos',
};

const CATEGORY_META: Record<
  ItemCatalogCategory,
  { heading: string; description: string; placeholder: string }
> = {
  weapon: {
    heading: 'Pixel Remaster Weapons Catalog',
    description:
      'All Swords, Katanas, Knives, Axes, Hammers, Staves, and Nunchaku with ATK/ACC/CRIT stats, prices, class access, and enemy drops.',
    placeholder:
      'Search weapons by name, subcategory, Excalibur, Masamune, class, spell, or dropper...',
  },
  armor: {
    heading: 'Pixel Remaster Armor, Shields, Helms & Accessories',
    description:
      'All Body Armor, Armlets, Robes, Shields, Helms, Gloves, and Rings with DEF, Weight, resistances, class access, and sources.',
    placeholder:
      'Search armor by name, Ribbon, Protect Ring, resistance, class, or dropper...',
  },
  consumable: {
    heading: 'Pixel Remaster Consumables & Field Items',
    description:
      'All healing items, status cures, world-map rest items, and Caravan battle tonics with shop costs, effects, and enemy drops.',
    placeholder:
      'Search consumables by name, Elixir, Gold Needle, Caravan, effect, or dropper...',
  },
  'key-item': {
    heading: 'Pixel Remaster Key Items',
    description:
      'Every story, progression, and forge key item from Cornelia to the Chaos Shrine with exact pickup and turn-in locations.',
    placeholder:
      "Search key items by name, Lute, Mystic Key, Rat's Tail, Adamantite, or turn-in...",
  },
};

export function ChestsAndGearView({
  checked,
  spoilerSafe,
  highlightId,
  highlightNonce = 0,
  onToggleChecked,
  onJumpToStep,
  onJumpToBestiary,
}: ChestsAndGearViewProps) {
  const [activeTab, setActiveTab] = useState<EncyclopediaTab>('chests-gear');
  const [chestsSubTab, setChestsSubTab] = useState<'all' | 'chests' | 'gear'>('all');
  const [query, setQuery] = useState('');
  const [actFilter, setActFilter] = useState<'all' | 1 | 2 | 3 | 4>('all');
  const [mysticOnly, setMysticOnly] = useState(false);
  const [remainingOnly, setRemainingOnly] = useState(false);
  const [subCategoryFilter, setSubCategoryFilter] = useState<string>('all');
  const [dropsOnly, setDropsOnly] = useState(false);
  const [castsSpellOnly, setCastsSpellOnly] = useState(false);
  const [focusedId, setFocusedId] = useState<string | null>(null);
  const deferredQuery = useDeferredValue(query);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  function handleSelectTab(nextTab: EncyclopediaTab) {
    setActiveTab(nextTab);
    setSubCategoryFilter('all');
    setDropsOnly(false);
    setCastsSpellOnly(false);
    setFocusedId(null);
  }

  useEffect(() => {
    if (!highlightId) return;

    const matchedById = ITEMS_ENCYCLOPEDIA.find((item) => item.id === highlightId);
    const isChestOrSpellGear =
      CHEST_LOCATIONS.some((loc) => loc.id === highlightId) ||
      SPELL_CASTING_GEAR.some((gear) => gear.id === highlightId);
    const matchedItem =
      matchedById ??
      (!isChestOrSpellGear
        ? ITEMS_ENCYCLOPEDIA.find(
            (item) => item.name.toLowerCase() === highlightId.toLowerCase(),
          )
        : undefined);

    if (matchedItem) {
      setActiveTab(matchedItem.category);
      setQuery('');
      setSubCategoryFilter('all');
      setDropsOnly(false);
      setCastsSpellOnly(false);
      setFocusedId(matchedItem.id);
      const timerId = window.setTimeout(() => {
        document.getElementById(matchedItem.id)?.scrollIntoView({
          behavior: 'smooth',
          block: 'center',
        });
      }, 50);
      return () => window.clearTimeout(timerId);
    }

    setActiveTab('chests-gear');
    setChestsSubTab('all');
    setQuery('');
    setActFilter('all');
    setMysticOnly(false);
    setRemainingOnly(false);
    setFocusedId(highlightId);
    const timerId = window.setTimeout(() => {
      document.getElementById(highlightId)?.scrollIntoView({
        behavior: 'smooth',
        block: highlightId === 'spell-gear-section' ? 'start' : 'center',
      });
    }, 50);
    return () => window.clearTimeout(timerId);
  }, [highlightId, highlightNonce]);

  const totals = useMemo(() => {
    const totalChests = CHEST_LOCATIONS.reduce((sum, l) => sum + l.chestCount, 0);
    const doneChests = CHEST_LOCATIONS.reduce(
      (sum, l) => sum + (checked[l.id] ? l.chestCount : 0),
      0,
    );
    const totalKeyChests = CHEST_LOCATIONS.reduce((sum, l) => sum + l.mysticKeyCount, 0);
    const locationsDone = CHEST_LOCATIONS.filter((l) => Boolean(checked[l.id])).length;
    const gearDone = SPELL_CASTING_GEAR.filter((g) => Boolean(checked[g.id])).length;
    return { totalChests, doneChests, totalKeyChests, locationsDone, gearDone };
  }, [checked]);

  const locationHaystacks = useMemo(() => {
    const map = new Map<string, string>();
    for (const loc of CHEST_LOCATIONS) {
      const displayName = resolveSpoilerText(loc.name, loc.spoilerName, spoilerSafe, false);
      map.set(
        loc.id,
        `${displayName} ${loc.notes} ${loc.notableLoot.join(' ')}`.toLowerCase(),
      );
    }
    return map;
  }, [spoilerSafe]);

  const gearHaystacks = useMemo(() => {
    const map = new Map<string, string>();
    for (const item of SPELL_CASTING_GEAR) {
      map.set(
        item.id,
        `${item.name} ${item.castsSpell} ${item.spellTarget} ${item.spellEffect} ${item.eligibleClasses} ${item.location} ${item.kind} ${item.tip}`.toLowerCase(),
      );
    }
    return map;
  }, []);

  const encyclopediaHaystacks = useMemo(() => {
    const map = new Map<string, string>();
    for (const item of ITEMS_ENCYCLOPEDIA) {
      const dropperText = item.droppedByNos
        .map((rawNo) => {
          const no = rawNo.replace(/^#/, '').padStart(3, '0');
          const monster = BESTIARY_BY_NO[no];
          if (!monster) return `#${no} ${no}`;
          const name = resolveSpoilerText(monster.name, monster.spoilerName, spoilerSafe, false);
          return `#${no} ${no} ${name}`;
        })
        .join(' ');
      map.set(
        item.id,
        `${item.name} ${item.subCategory} ${item.stats} ${item.cost} ${item.classes ?? ''} ${item.effect} ${item.sources} ${item.castsSpell ?? ''} ${dropperText}`.toLowerCase(),
      );
    }
    return map;
  }, [spoilerSafe]);

  const filteredLocations = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase();
    return CHEST_LOCATIONS.filter((loc) => {
      if (actFilter !== 'all' && loc.act !== actFilter) return false;
      if (mysticOnly && loc.mysticKeyCount === 0) return false;
      if (remainingOnly && checked[loc.id]) return false;
      if (!q) return true;
      return locationHaystacks.get(loc.id)?.includes(q) ?? false;
    });
  }, [deferredQuery, actFilter, mysticOnly, remainingOnly, checked, locationHaystacks]);

  const filteredGear = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase();
    return SPELL_CASTING_GEAR.filter((item) => {
      if (remainingOnly && checked[item.id]) return false;
      if (!q) return true;
      return gearHaystacks.get(item.id)?.includes(q) ?? false;
    });
  }, [deferredQuery, remainingOnly, checked, gearHaystacks]);

  const categoryCounts = useMemo(() => {
    const counts: Record<ItemCatalogCategory, number> = {
      weapon: 0,
      armor: 0,
      consumable: 0,
      'key-item': 0,
    };
    for (const item of ITEMS_ENCYCLOPEDIA) {
      counts[item.category] += 1;
    }
    return counts;
  }, []);

  const activeCategoryItems = useMemo(() => {
    if (activeTab === 'chests-gear') return [];
    return ITEMS_ENCYCLOPEDIA.filter((item) => item.category === activeTab);
  }, [activeTab]);

  const subCategories = useMemo(() => {
    const counts = new Map<string, number>();
    for (const item of activeCategoryItems) {
      counts.set(item.subCategory, (counts.get(item.subCategory) ?? 0) + 1);
    }
    return Array.from(counts.entries()).map(([name, count]) => ({ name, count }));
  }, [activeCategoryItems]);

  const hasDropsInCategory = useMemo(
    () => activeCategoryItems.some((item) => item.droppedByNos.length > 0),
    [activeCategoryItems],
  );

  const hasSpellCastInCategory = useMemo(
    () => activeCategoryItems.some((item) => Boolean(item.castsSpell)),
    [activeCategoryItems],
  );

  const filteredEncyclopediaItems = useMemo(() => {
    if (activeTab === 'chests-gear') return [];
    const q = deferredQuery.trim().toLowerCase();
    return activeCategoryItems.filter((item) => {
      if (subCategoryFilter !== 'all' && item.subCategory !== subCategoryFilter) return false;
      if (dropsOnly && item.droppedByNos.length === 0) return false;
      if (castsSpellOnly && !item.castsSpell) return false;
      if (!q) return true;
      return encyclopediaHaystacks.get(item.id)?.includes(q) ?? false;
    });
  }, [
    activeTab,
    activeCategoryItems,
    deferredQuery,
    subCategoryFilter,
    dropsOnly,
    castsSpellOnly,
    encyclopediaHaystacks,
  ]);

  const activeCategoryMeta = activeTab === 'chests-gear' ? null : CATEGORY_META[activeTab];

  const encyclopediaTabs = useMemo(
    () =>
      [
        {
          id: 'chests-gear' as const,
          label: '249 Chests & Spell Gear',
          icon: Package,
        },
        {
          id: 'weapon' as const,
          label: `Weapons (${categoryCounts.weapon})`,
          icon: Swords,
        },
        {
          id: 'armor' as const,
          label: `Armor & Shields (${categoryCounts.armor})`,
          icon: Shield,
        },
        {
          id: 'consumable' as const,
          label: `Consumables (${categoryCounts.consumable})`,
          icon: FlaskConical,
        },
        {
          id: 'key-item' as const,
          label: `Key Items (${categoryCounts['key-item']})`,
          icon: KeyRound,
        },
      ] as const,
    [categoryCounts],
  );

  function handleTabKeyDown(e: KeyboardEvent<HTMLButtonElement>, idx: number) {
    let nextIdx: number | null = null;
    if (e.key === 'ArrowRight') {
      nextIdx = (idx + 1) % encyclopediaTabs.length;
    } else if (e.key === 'ArrowLeft') {
      nextIdx = (idx - 1 + encyclopediaTabs.length) % encyclopediaTabs.length;
    } else if (e.key === 'Home') {
      nextIdx = 0;
    } else if (e.key === 'End') {
      nextIdx = encyclopediaTabs.length - 1;
    }
    if (nextIdx === null) return;
    e.preventDefault();
    const nextTab = encyclopediaTabs[nextIdx];
    if (nextTab) {
      handleSelectTab(nextTab.id);
      tabRefs.current[nextIdx]?.focus();
    }
  }

  return (
    <div className="space-y-6">
      {/* Header, Cornelian Sub-Tabs & Meters */}
      <section className="ff-window overflow-hidden">
        <div className="ff-window-header px-5 py-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h1 className="font-display text-xl font-bold text-white sm:text-2xl">
                249 Chests, Spell Gear &amp; Items Encyclopedia
              </h1>
              <p className="mt-1 text-xs text-blue-100 sm:text-sm">
                All 17 Pixel Remaster chest areas ({totals.totalKeyChests} Mystic Key chests), 12 infinite 0-MP relics, and the full {ITEMS_ENCYCLOPEDIA.length}-entry Weapons, Armor, Consumables &amp; Key Items reference.
              </p>
            </div>
            <div className="rounded bg-white/10 px-3 py-1.5 text-right font-mono text-xs text-amber-200">
              <div className="text-sm font-bold text-white">
                {totals.doneChests} / {totals.totalChests} Chests
              </div>
              <div>
                {ITEMS_ENCYCLOPEDIA.length} Encyclopedia Entries
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4 p-4 sm:p-5">
          {/* Cornelian Beveled Sub-Tabs */}
          <div
            className="ff-panel-muted flex flex-wrap items-center gap-1.5 p-1.5"
            role="tablist"
            aria-label="Chests, Spell Gear, and Items Encyclopedia sections"
          >
            {encyclopediaTabs.map((t, idx) => {
              const Icon = t.icon;
              const selected = activeTab === t.id;
              return (
                <button
                  key={t.id}
                  id={`enc-tab-${t.id}`}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls={`enc-panel-${t.id}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => handleSelectTab(t.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  className={`ff-btn px-3 py-1.5 text-xs ${selected ? 'ff-btn-navy' : ''}`}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{t.label}</span>
                </button>
              );
            })}
          </div>

          {/* Progress Meters (249 Chests & Spell Gear tab) */}
          {activeTab === 'chests-gear' ? (
            <div className="grid gap-3 md:grid-cols-2">
              <div className="ff-panel space-y-1.5 p-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="flex items-center gap-1.5 font-semibold text-ink-secondary">
                    <Package className="h-4 w-4 text-gold" aria-hidden="true" />
                    <span>Treasure Chests ({totals.locationsDone}/{CHEST_LOCATIONS.length} Areas)</span>
                  </span>
                  <span className="font-mono font-bold text-ink">
                    {totals.doneChests} / {totals.totalChests}
                  </span>
                </div>
                <progress
                  className="ff-progress ff-progress-emerald"
                  value={totals.doneChests}
                  max={Math.max(totals.totalChests, 1)}
                  aria-label="Treasure chests collected"
                />
                <p className="text-[11px] text-ink-muted">
                  Note: Adamantite (Flying Fortress 2F) and Levistone (Cavern of Ice B2) are Key Item pickups outside the 249 chest counter.
                </p>
              </div>

              <div className="ff-panel space-y-1.5 p-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="flex items-center gap-1.5 font-semibold text-ink-secondary">
                    <Wand2 className="h-4 w-4 text-gold" aria-hidden="true" />
                    <span>Spell-Casting Equipment (0-MP Battle Items)</span>
                  </span>
                  <span className="font-mono font-bold text-ink">
                    {totals.gearDone} / {SPELL_CASTING_GEAR.length}
                  </span>
                </div>
                <progress
                  className="ff-progress ff-progress-gold"
                  value={totals.gearDone}
                  max={Math.max(SPELL_CASTING_GEAR.length, 1)}
                  aria-label="Spell-casting gear collected"
                />
                <p className="text-[11px] text-ink-muted">
                  Any hero can trigger these via <strong>Battle &rarr; Item</strong>—no need to equip the item to cast its spell.
                </p>
              </div>
            </div>
          ) : (
            activeCategoryMeta && (
              <div className="ff-panel flex flex-wrap items-center justify-between gap-2 p-3 text-xs">
                <p className="leading-relaxed text-ink-secondary">
                  <strong className="text-ink">{activeCategoryMeta.heading}:</strong>{' '}
                  {activeCategoryMeta.description}
                </p>
                <span className="shrink-0 font-mono font-bold text-gold">
                  {filteredEncyclopediaItems.length} / {activeCategoryItems.length} shown
                </span>
              </div>
            )
          )}

          {/* Instant Search & Tab-Specific Filters */}
          <div className="flex flex-wrap items-center gap-2 border-t ff-divider pt-3">
            <div className="relative min-w-[200px] flex-1">
              <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-ink-muted" aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  activeCategoryMeta
                    ? activeCategoryMeta.placeholder
                    : 'Filter by dungeon, Ribbon, Masamune, Saber, or spell...'
                }
                className="ff-input pl-9"
                aria-label={
                  activeCategoryMeta
                    ? `Search ${activeCategoryMeta.heading}`
                    : 'Filter chests and spell-casting gear'
                }
              />
            </div>

            {activeTab === 'chests-gear' && (
              <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter chests or spell gear">
                {(['all', 'chests', 'gear'] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    aria-pressed={chestsSubTab === t}
                    onClick={() => setChestsSubTab(t)}
                    className={`ff-btn px-2.5 py-1.5 text-xs ${chestsSubTab === t ? 'ff-btn-navy' : ''}`}
                  >
                    {t === 'all' ? 'All' : t === 'chests' ? 'Chests (17)' : 'Spell Gear (12)'}
                  </button>
                ))}
              </div>
            )}
          </div>

          {activeTab === 'chests-gear' ? (
            <div className="flex flex-wrap items-center gap-2">
              {chestsSubTab !== 'gear' && (
                <div className="flex flex-wrap items-center gap-1" role="group" aria-label="Filter chests by Act">
                  {(['all', 1, 2, 3, 4] as const).map((act) => (
                    <button
                      key={String(act)}
                      type="button"
                      aria-pressed={actFilter === act}
                      onClick={() => setActFilter(act)}
                      className={`ff-btn px-2.5 py-1 text-xs ${actFilter === act ? 'ff-btn-primary' : ''}`}
                    >
                      {act === 'all' ? 'All Acts' : `Act ${act}`}
                    </button>
                  ))}
                </div>
              )}

              {chestsSubTab !== 'gear' && (
                <button
                  type="button"
                  aria-pressed={mysticOnly}
                  onClick={() => setMysticOnly((prev) => !prev)}
                  className={`ff-btn px-2.5 py-1 text-xs ${mysticOnly ? 'ff-btn-primary' : ''}`}
                >
                  <KeyRound className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Mystic Key Only</span>
                </button>
              )}

              <button
                type="button"
                aria-pressed={remainingOnly}
                onClick={() => setRemainingOnly((prev) => !prev)}
                className={`ff-btn px-2.5 py-1 text-xs ${remainingOnly ? 'ff-btn-primary' : ''}`}
              >
                <span>Remaining Only</span>
              </button>
            </div>
          ) : (
            <div className="flex flex-wrap items-center gap-2">
              {subCategories.length > 1 && (
                <div className="flex flex-wrap items-center gap-1" role="group" aria-label="Filter by subcategory">
                  <button
                    type="button"
                    aria-pressed={subCategoryFilter === 'all'}
                    onClick={() => setSubCategoryFilter('all')}
                    className={`ff-btn px-2.5 py-1 text-xs ${subCategoryFilter === 'all' ? 'ff-btn-primary' : ''}`}
                  >
                    All ({activeCategoryItems.length})
                  </button>
                  {subCategories.map((sub) => (
                    <button
                      key={sub.name}
                      type="button"
                      aria-pressed={subCategoryFilter === sub.name}
                      onClick={() => setSubCategoryFilter(sub.name)}
                      className={`ff-btn px-2.5 py-1 text-xs ${subCategoryFilter === sub.name ? 'ff-btn-primary' : ''}`}
                    >
                      {sub.name} ({sub.count})
                    </button>
                  ))}
                </div>
              )}

              {hasDropsInCategory && (
                <button
                  type="button"
                  aria-pressed={dropsOnly}
                  onClick={() => setDropsOnly((prev) => !prev)}
                  className={`ff-btn px-2.5 py-1 text-xs ${dropsOnly ? 'ff-btn-primary' : ''}`}
                >
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Enemy Drops Only</span>
                </button>
              )}

              {hasSpellCastInCategory && (
                <button
                  type="button"
                  aria-pressed={castsSpellOnly}
                  onClick={() => setCastsSpellOnly((prev) => !prev)}
                  className={`ff-btn px-2.5 py-1 text-xs ${castsSpellOnly ? 'ff-btn-primary' : ''}`}
                >
                  <Wand2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Casts Spell Only</span>
                </button>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Chests & Spell-Casting Gear Panel */}
      {activeTab === 'chests-gear' && (
        <div
          id="enc-panel-chests-gear"
          role="tabpanel"
          aria-labelledby="enc-tab-chests-gear"
          className="space-y-6"
        >
          {/* 17 Chest Locations */}
          {chestsSubTab !== 'gear' && (
            <section className="space-y-3" aria-label="17 Treasure Chest Locations">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-lg font-bold text-ink">
                  Treasure Chest Locations ({filteredLocations.length} shown)
                </h2>
                <span className="font-mono text-xs text-ink-muted">
                  Sum shown: {filteredLocations.reduce((s, l) => s + l.chestCount, 0)} chests
                </span>
              </div>

              {filteredLocations.length === 0 ? (
                <div className="ff-window p-6 text-center text-sm text-ink-muted">
                  No chest locations match your active filters.
                </div>
              ) : (
                <div className="grid gap-3 md:grid-cols-2">
                  {filteredLocations.map((loc) => {
                    const isDone = Boolean(checked[loc.id]);
                    return (
                      <article
                        key={loc.id}
                        id={loc.id}
                        className={`ff-window flex flex-col gap-3 p-4 scroll-mt-24 ${
                          focusedId === loc.id ? 'ff-target-highlight' : ''
                        }`}
                      >
                        <CheckBoxRow
                          id={`chest-${loc.id}`}
                          checked={isDone}
                          onToggle={() => onToggleChecked(loc.id)}
                          label={resolveSpoilerText(loc.name, loc.spoilerName, spoilerSafe, false)}
                          monoTag={`${loc.chestCount} Chests`}
                          badge={
                            <span className="inline-flex flex-wrap items-center gap-1.5">
                              <span className="rounded bg-blue-950/10 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-ink-muted dark:bg-white/10">
                                Act {loc.act}
                              </span>
                              {loc.mysticKeyCount > 0 && (
                                <span className="ff-pill recovery-prep">
                                  <KeyRound className="h-3 w-3" aria-hidden="true" />
                                  <span>{loc.mysticKeyCount} Mystic Key</span>
                                </span>
                              )}
                              <RecoveryBadge status={loc.recovery} compact />
                            </span>
                          }
                        />

                        <div className="space-y-2 px-1 text-xs">
                          <div className="flex flex-wrap gap-1.5">
                            {loc.notableLoot.map((item) => (
                              <span
                                key={`${loc.id}-${item}`}
                                className="rounded border border-amber-700/35 bg-amber-500/10 px-2 py-0.5 font-medium text-ink dark:border-amber-300/35 dark:text-amber-100"
                              >
                                {item}
                              </span>
                            ))}
                          </div>
                          <p className="leading-relaxed text-ink-secondary">{loc.notes}</p>
                          <div className="pt-1">
                            <button
                              type="button"
                              onClick={() => onJumpToStep(loc.walkthroughStepId)}
                              className="ff-btn px-2.5 py-1 text-xs"
                            >
                              <span>View Walkthrough Route</span>
                              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </section>
          )}

          {/* 12 Spell-Casting Gear */}
          {chestsSubTab !== 'chests' && (
            <section
              id="spell-gear-section"
              className="space-y-3 scroll-mt-24"
              aria-label="12 Spell-Casting Equipment Items"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-display text-lg font-bold text-ink">
                  Infinite Spell-Casting Equipment ({filteredGear.length} / {SPELL_CASTING_GEAR.length})
                </h2>
                <span className="font-mono text-xs text-ink-muted">
                  0 MP via Battle &rarr; Item · scales with user INT
                </span>
              </div>

              <div className="ff-panel-muted p-3 text-xs leading-relaxed text-ink-secondary">
                <strong className="text-ink">Battle &rarr; Item Rule:</strong> Any party member can cast the spell from all 12 items directly out of inventory <strong className="text-ink">without equipping them</strong> (and item-cast damage/healing scales with the user&apos;s INT in Pixel Remaster). <strong className="text-ink">Equip Eligible</strong> below indicates who can wear the item for passive stats/resistances.
              </div>

              {filteredGear.length === 0 ? (
                <div className="ff-window p-6 text-center text-sm text-ink-muted">
                  No spell-casting gear matches your active filters.
                </div>
              ) : (
                <div className="grid gap-3 md:grid-cols-2">
                  {filteredGear.map((item) => (
                    <article
                      key={item.id}
                      id={item.id}
                      className={`ff-window flex flex-col gap-2.5 p-3.5 scroll-mt-24 ${
                        focusedId === item.id ? 'ff-target-highlight' : ''
                      }`}
                    >
                      <CheckBoxRow
                        id={`gear-${item.id}`}
                        checked={Boolean(checked[item.id])}
                        onToggle={() => onToggleChecked(item.id)}
                        label={item.name}
                        monoTag={`Casts ${item.castsSpell}`}
                        badge={
                          <span className="inline-flex flex-wrap items-center gap-1.5">
                            <span className="ff-pill crystal-water">{item.kind}</span>
                            <span className="ff-pill recovery-prep">{item.spellTarget}</span>
                          </span>
                        }
                      />

                      <dl className="ff-panel grid gap-2 p-2.5 text-xs sm:grid-cols-2">
                        <div className="sm:col-span-2">
                          <dt className="font-semibold uppercase tracking-wide text-ink-muted">
                            Exact Spell Effect
                          </dt>
                          <dd className="mt-0.5 font-medium text-ink">
                            <span className="font-mono font-bold text-gold">{item.castsSpell}</span>{' '}
                            &mdash; {item.spellEffect}
                          </dd>
                        </div>
                        <div>
                          <dt className="font-semibold uppercase tracking-wide text-ink-muted">
                            Equip Eligible Classes
                          </dt>
                          <dd className="mt-0.5 text-ink-secondary">{item.eligibleClasses}</dd>
                        </div>
                        <div>
                          <dt className="font-semibold uppercase tracking-wide text-ink-muted">
                            Chest Location
                          </dt>
                          <dd className="mt-0.5 font-medium text-ink-secondary">{item.location}</dd>
                        </div>
                      </dl>

                      <p className="px-1 text-xs leading-relaxed text-ink-secondary">{item.tip}</p>
                    </article>
                  ))}
                </div>
              )}
            </section>
          )}
        </div>
      )}

      {/* Items & Equipment Encyclopedia Panels */}
      {activeTab !== 'chests-gear' && activeCategoryMeta && (
        <section
          id={`enc-panel-${activeTab}`}
          role="tabpanel"
          aria-labelledby={`enc-tab-${activeTab}`}
          className="space-y-3"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-lg font-bold text-ink">
              {activeCategoryMeta.heading} ({filteredEncyclopediaItems.length} / {activeCategoryItems.length})
            </h2>
            {(query || subCategoryFilter !== 'all' || dropsOnly || castsSpellOnly) && (
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setSubCategoryFilter('all');
                  setDropsOnly(false);
                  setCastsSpellOnly(false);
                }}
                className="ff-btn px-2.5 py-1 text-xs"
              >
                Reset Filters
              </button>
            )}
          </div>

          {filteredEncyclopediaItems.length === 0 ? (
            <div className="ff-window p-8 text-center">
              <p className="font-display text-base font-bold text-ink">
                No encyclopedia entries match your active filters.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setSubCategoryFilter('all');
                  setDropsOnly(false);
                  setCastsSpellOnly(false);
                }}
                className="ff-btn ff-btn-primary mt-3 text-xs"
              >
                Show All {activeCategoryItems.length} Entries
              </button>
            </div>
          ) : (
            <div className="grid gap-3 md:grid-cols-2">
              {filteredEncyclopediaItems.map((item) => (
                <article
                  key={item.id}
                  id={item.id}
                  className={`ff-window flex flex-col gap-3 p-4 scroll-mt-24 ${
                    focusedId === item.id ? 'ff-target-highlight' : ''
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-display text-base font-bold text-ink">
                          {item.name}
                        </h3>
                        <span className={`ff-pill ${CATEGORY_PILL_CLASS[item.category]}`}>
                          {item.subCategory}
                        </span>
                        {item.castsSpell && (
                          <span className="ff-pill recovery-prep">
                            <Wand2 className="h-3 w-3" aria-hidden="true" />
                            <span>Casts {item.castsSpell}</span>
                          </span>
                        )}
                      </div>
                    </div>

                    <span className="shrink-0 rounded border border-amber-700/35 bg-amber-500/10 px-2 py-0.5 font-mono text-xs font-bold text-ink dark:border-amber-300/35 dark:bg-amber-400/15 dark:text-amber-200">
                      {item.cost}
                    </span>
                  </div>

                  <dl
                    className={`ff-panel grid gap-2 p-2.5 text-xs ${
                      item.classes ? 'sm:grid-cols-2' : ''
                    }`}
                  >
                    <div>
                      <dt className="font-semibold uppercase tracking-wide text-ink-muted">
                        Stats
                      </dt>
                      <dd className="mt-0.5 font-mono font-semibold text-ink">
                        {item.stats}
                      </dd>
                    </div>
                    {item.classes && (
                      <div>
                        <dt className="font-semibold uppercase tracking-wide text-ink-muted">
                          Equippable Classes
                        </dt>
                        <dd className="mt-0.5 text-ink-secondary">{item.classes}</dd>
                      </div>
                    )}
                  </dl>

                  <div className="space-y-1.5 text-xs leading-relaxed">
                    <p className="text-ink-secondary">
                      <strong className="text-ink">Effect:</strong> {item.effect}
                    </p>
                    <p className="text-ink-secondary">
                      <strong className="text-ink">Sources:</strong> {item.sources}
                    </p>
                  </div>

                  {item.droppedByNos.length > 0 && (
                    <div className="border-t ff-divider pt-2.5">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-[11px] font-bold uppercase tracking-wide text-ink-muted">
                          Dropped By:
                        </span>
                        {item.droppedByNos.map((rawNo) => {
                          const no = rawNo.replace(/^#/, '').padStart(3, '0');
                          const monster = BESTIARY_BY_NO[no];
                          const displayName = monster
                            ? resolveSpoilerText(
                                monster.name,
                                monster.spoilerName,
                                spoilerSafe,
                                false,
                              )
                            : `Entry #${no}`;
                          const dropMatch = monster?.drops.find(
                            (d) => d.item.toLowerCase() === item.name.toLowerCase(),
                          );
                          return (
                            <button
                              key={`${item.id}-drop-${no}`}
                              type="button"
                              onClick={() => onJumpToBestiary(no)}
                              className="ff-btn min-h-6 px-2 py-0.5 font-mono text-[11px]"
                              title={`Inspect Bestiary #${no} ${displayName}`}
                            >
                              <BookOpen
                                className="h-3 w-3 shrink-0 text-gold"
                                aria-hidden="true"
                              />
                              <span>
                                #{no} {displayName}
                                {dropMatch ? ` (${dropMatch.rate})` : ''}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </article>
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
