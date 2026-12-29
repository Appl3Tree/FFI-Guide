import { useDeferredValue, useEffect, useMemo, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { BedDouble, Coins, HeartPulse, Search, ShoppingBag, Sparkles, Star } from 'lucide-react';
import { MAGIC_SPELLS, TOWN_SHOPS } from '../../data/magicAndShops';
import type { GuidePlatform } from '../../types/guide';
import { CheckBoxRow } from '../ui/CheckBoxRow';

interface MagicAndShopsViewProps {
  checked: Record<string, boolean>;
  platform: GuidePlatform;
  highlightId?: string | null;
  highlightNonce?: number;
  onToggleChecked: (id: string, value?: boolean) => void;
}

const LEVELS = [1, 2, 3, 4, 5, 6, 7, 8] as const;
const MAGIC_TABS = ['grimoire', 'shops'] as const;

export function MagicAndShopsView({
  checked,
  platform,
  highlightId,
  highlightNonce = 0,
  onToggleChecked,
}: MagicAndShopsViewProps) {
  const [activeTab, setActiveTab] = useState<'grimoire' | 'shops'>('grimoire');
  const [query, setQuery] = useState('');
  const [school, setSchool] = useState<'all' | 'white' | 'black'>('all');
  const [levelFilter, setLevelFilter] = useState<'all' | (typeof LEVELS)[number]>('all');
  const [recommendedOnly, setRecommendedOnly] = useState(false);
  const [remainingOnly, setRemainingOnly] = useState(false);
  const [selectedTownId, setSelectedTownId] = useState<string>('all');
  const deferredQuery = useDeferredValue(query);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    if (!highlightId) return;
    const matchedTown = TOWN_SHOPS.find(
      (t) =>
        t.id === highlightId ||
        t.town.toLowerCase() === highlightId.toLowerCase(),
    );
    if (matchedTown) {
      setActiveTab('shops');
      setQuery('');
      setSelectedTownId(matchedTown.id);
      const timerId = window.setTimeout(() => {
        document.getElementById(matchedTown.id)?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      }, 40);
      return () => window.clearTimeout(timerId);
    }

    const matchedSpell = MAGIC_SPELLS.find((s) => s.id === highlightId);
    if (matchedSpell) {
      setActiveTab('grimoire');
      setQuery('');
      setSchool('all');
      setLevelFilter('all');
      setRecommendedOnly(false);
      setRemainingOnly(false);
      const timerId = window.setTimeout(() => {
        document.getElementById(matchedSpell.id)?.scrollIntoView({
          behavior: 'smooth',
          block: 'center',
        });
      }, 40);
      return () => window.clearTimeout(timerId);
    }
  }, [highlightId, highlightNonce]);

  function handleTabKeyDown(e: KeyboardEvent<HTMLButtonElement>, idx: number) {
    let nextIdx: number | null = null;
    if (e.key === 'ArrowRight') {
      nextIdx = (idx + 1) % MAGIC_TABS.length;
    } else if (e.key === 'ArrowLeft') {
      nextIdx = (idx - 1 + MAGIC_TABS.length) % MAGIC_TABS.length;
    } else if (e.key === 'Home') {
      nextIdx = 0;
    } else if (e.key === 'End') {
      nextIdx = MAGIC_TABS.length - 1;
    }
    if (nextIdx === null) return;
    e.preventDefault();
    const nextTab = MAGIC_TABS[nextIdx];
    if (nextTab) {
      setActiveTab(nextTab);
      tabRefs.current[nextIdx]?.focus();
    }
  }

  const counts = useMemo(() => {
    const white = MAGIC_SPELLS.filter((s) => s.school === 'white');
    const black = MAGIC_SPELLS.filter((s) => s.school === 'black');
    return {
      totalDone: MAGIC_SPELLS.filter((s) => Boolean(checked[s.id])).length,
      whiteDone: white.filter((s) => Boolean(checked[s.id])).length,
      blackDone: black.filter((s) => Boolean(checked[s.id])).length,
      whiteTotal: white.length,
      blackTotal: black.length,
    };
  }, [checked]);

  const spellHaystacks = useMemo(() => {
    const map = new Map<string, string>();
    for (const spell of MAGIC_SPELLS) {
      map.set(
        spell.id,
        `${spell.name} ${spell.town} ${spell.effect} ${spell.classes}`.toLowerCase(),
      );
    }
    return map;
  }, []);

  const townHaystacks = useMemo(() => {
    const map = new Map<string, string>();
    for (const shop of TOWN_SHOPS) {
      const parts = [
        shop.town,
        shop.serviceNote ?? '',
        shop.innCost !== null ? `inn ${shop.innCost}` : 'no inn',
        shop.sanctuaryCost !== null ? `sanctuary church ${shop.sanctuaryCost}` : 'no sanctuary',
        ...shop.weapons.map((w) => w.name),
        ...shop.armor.map((a) => a.name),
        ...shop.items.map((it) => it.name),
        ...shop.whiteMagic.map((m) => m.name),
        ...shop.blackMagic.map((m) => m.name),
      ];
      map.set(shop.id, parts.join(' ').toLowerCase());
    }
    return map;
  }, []);

  const filteredSpells = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase();
    return MAGIC_SPELLS.filter((spell) => {
      if (school !== 'all' && spell.school !== school) return false;
      if (levelFilter !== 'all' && spell.level !== levelFilter) return false;
      if (recommendedOnly && !spell.recommended) return false;
      if (remainingOnly && checked[spell.id]) return false;
      if (!q) return true;
      return spellHaystacks.get(spell.id)?.includes(q) ?? false;
    });
  }, [deferredQuery, school, levelFilter, recommendedOnly, remainingOnly, checked, spellHaystacks]);

  const visibleTowns = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase();
    return TOWN_SHOPS.filter((shop) => {
      if (selectedTownId !== 'all' && shop.id !== selectedTownId) return false;
      if (!q) return true;
      return townHaystacks.get(shop.id)?.includes(q) ?? false;
    });
  }, [deferredQuery, selectedTownId, townHaystacks]);

  return (
    <div className="space-y-6">
      {/* Header Window */}
      <section className="ff-window overflow-hidden">
        <div className="ff-window-header flex flex-wrap items-center justify-between gap-3 px-5 py-4">
          <div className="space-y-1">
            <h1 className="font-display text-xl font-bold text-white sm:text-2xl">
              Magic Grimoire &amp; Town Shops
            </h1>
            <p className="text-xs text-blue-100 sm:text-sm">
              All 64 White &amp; Black spells (Lv.1–8), all 8 towns plus Desert Caravan tonics, and verified Inn &amp; Sanctuary prices.
            </p>
          </div>

          <div className="flex items-center gap-1.5" role="tablist" aria-label="Magic or Town Shops">
            <button
              id="magic-tab-grimoire"
              ref={(el) => {
                tabRefs.current[0] = el;
              }}
              type="button"
              role="tab"
              aria-selected={activeTab === 'grimoire'}
              aria-controls="magic-panel-grimoire"
              tabIndex={activeTab === 'grimoire' ? 0 : -1}
              onClick={() => setActiveTab('grimoire')}
              onKeyDown={(e) => handleTabKeyDown(e, 0)}
              className={`ff-rail-btn ${activeTab === 'grimoire' ? 'ff-rail-btn-active' : ''}`}
            >
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              <span>64 Spells</span>
            </button>
            <button
              id="magic-tab-shops"
              ref={(el) => {
                tabRefs.current[1] = el;
              }}
              type="button"
              role="tab"
              aria-selected={activeTab === 'shops'}
              aria-controls="magic-panel-shops"
              tabIndex={activeTab === 'shops' ? 0 : -1}
              onClick={() => setActiveTab('shops')}
              onKeyDown={(e) => handleTabKeyDown(e, 1)}
              className={`ff-rail-btn ${activeTab === 'shops' ? 'ff-rail-btn-active' : ''}`}
            >
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              <span>9 Shops &amp; Services</span>
            </button>
          </div>
        </div>

        <div className="space-y-4 p-4 sm:p-5">
          {/* Vancian Slot Rule Callout */}
          <div className="ff-panel-muted flex flex-wrap items-center justify-between gap-3 p-3 text-xs">
            <p className="leading-relaxed text-ink-secondary">
              <strong className="text-ink">
                {platform === 'gba-psp'
                  ? 'GBA / PSP MP Pool vs. Pixel Remaster:'
                  : 'Pixel Remaster Vancian Magic Slots:'}
              </strong>{' '}
              Each tier has 4 spells, and a caster holds up to <strong className="text-ink">3 of 4 per tier</strong> (forgettable anytime from the Magic menu). Starred spells mark the top 3-per-tier picks for most parties.
            </p>
            <span className="shrink-0 font-mono font-bold text-gold">
              White {counts.whiteDone}/{counts.whiteTotal} · Black {counts.blackDone}/{counts.blackTotal}
            </span>
          </div>

          <div className="space-y-1">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-ink-secondary">Grimoire Coverage</span>
              <span className="font-mono font-bold text-ink">
                {counts.totalDone} / {MAGIC_SPELLS.length}
              </span>
            </div>
            <progress
              className="ff-progress"
              value={counts.totalDone}
              max={Math.max(MAGIC_SPELLS.length, 1)}
              aria-label="Spells checked"
            />
          </div>

          {/* Search + Mode Controls */}
          <div className="flex flex-wrap items-center gap-2 border-t ff-divider pt-3">
            <div className="relative min-w-[200px] flex-1">
              <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-ink-muted" aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  activeTab === 'grimoire'
                    ? 'Search spell name, town, class, or effect (e.g. Haste, NulAll, Gaia)...'
                    : 'Search town, weapon, armor, or spell stock...'
                }
                className="ff-input pl-9"
                aria-label="Filter magic or town shops"
              />
            </div>

            {activeTab === 'grimoire' ? (
              <>
                <div className="flex items-center gap-1" role="group" aria-label="Filter spells by school">
                  {(['all', 'white', 'black'] as const).map((sc) => (
                    <button
                      key={sc}
                      type="button"
                      aria-pressed={school === sc}
                      onClick={() => setSchool(sc)}
                      className={`ff-btn px-2.5 py-1.5 text-xs ${school === sc ? 'ff-btn-navy' : ''}`}
                    >
                      {sc === 'all' ? 'Both' : sc === 'white' ? 'White (32)' : 'Black (32)'}
                    </button>
                  ))}
                </div>

                <select
                  aria-label="Filter spells by level"
                  value={String(levelFilter)}
                  onChange={(e) =>
                    setLevelFilter(
                      e.target.value === 'all'
                        ? 'all'
                        : (Number(e.target.value) as (typeof LEVELS)[number]),
                    )
                  }
                  className="ff-select text-xs"
                >
                  <option value="all">All Levels (1–8)</option>
                  {LEVELS.map((lv) => (
                    <option key={lv} value={lv}>
                      Level {lv}
                    </option>
                  ))}
                </select>

                <button
                  type="button"
                  aria-pressed={recommendedOnly}
                  onClick={() => setRecommendedOnly((prev) => !prev)}
                  className={`ff-btn px-2.5 py-1.5 text-xs ${recommendedOnly ? 'ff-btn-primary' : ''}`}
                >
                  <Star className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Top Picks</span>
                </button>

                <button
                  type="button"
                  aria-pressed={remainingOnly}
                  onClick={() => setRemainingOnly((prev) => !prev)}
                  className={`ff-btn px-2.5 py-1.5 text-xs ${remainingOnly ? 'ff-btn-primary' : ''}`}
                >
                  <span>Unchecked</span>
                </button>
              </>
            ) : (
              <div className="flex flex-wrap items-center gap-1" role="group" aria-label="Filter shops by town">
                <button
                  type="button"
                  aria-pressed={selectedTownId === 'all'}
                  onClick={() => setSelectedTownId('all')}
                  className={`ff-btn px-2.5 py-1 text-xs ${selectedTownId === 'all' ? 'ff-btn-navy' : ''}`}
                >
                  All Towns
                </button>
                {TOWN_SHOPS.map((shop) => (
                  <button
                    key={shop.id}
                    type="button"
                    aria-pressed={selectedTownId === shop.id}
                    onClick={() => setSelectedTownId(shop.id)}
                    className={`ff-btn px-2.5 py-1 text-xs ${selectedTownId === shop.id ? 'ff-btn-navy' : ''}`}
                  >
                    {shop.town}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Grimoire View */}
      {activeTab === 'grimoire' && (
        <div
          id="magic-panel-grimoire"
          role="tabpanel"
          aria-labelledby="magic-tab-grimoire"
          className="space-y-4"
        >
          {filteredSpells.length === 0 ? (
            <div className="ff-window p-6 text-center text-sm text-ink-muted">
              No spells matched your active filter.
            </div>
          ) : (
            LEVELS.map((lv) => {
              const tierSpells = filteredSpells.filter((s) => s.level === lv);
              if (tierSpells.length === 0) return null;
              return (
                <section key={`tier-${lv}`} className="ff-window overflow-hidden">
                  <div className="ff-window-header flex items-center justify-between px-4 py-2.5">
                    <h2 className="font-display text-sm font-bold text-white">
                      Level {lv} Magic
                    </h2>
                    <span className="font-mono text-xs text-amber-200">
                      {tierSpells[0]?.cost.toLocaleString()} Gil per spell
                    </span>
                  </div>
                  <div className="grid gap-2.5 p-3.5 md:grid-cols-2">
                    {tierSpells.map((spell) => (
                      <div
                        key={spell.id}
                        id={spell.id}
                        className={`scroll-mt-24 ${highlightId === spell.id ? 'ff-target-highlight rounded-md' : ''}`}
                      >
                        <CheckBoxRow
                          id={`chk-${spell.id}`}
                          checked={Boolean(checked[spell.id])}
                          onToggle={() => onToggleChecked(spell.id)}
                          label={spell.name}
                          monoTag={`${spell.school === 'white' ? 'White' : 'Black'} Lv${spell.level}`}
                          badge={
                            <span className="inline-flex flex-wrap items-center gap-1.5">
                              {spell.recommended && (
                                <span className="ff-pill recovery-prep">
                                  <Star className="h-3 w-3" aria-hidden="true" />
                                  <span>Top Pick</span>
                                </span>
                              )}
                              <span className="font-mono text-xs font-bold text-gold">
                                {spell.cost.toLocaleString()} Gil
                              </span>
                            </span>
                          }
                          subtitle={
                            <>
                              <span className="block text-ink-secondary">{spell.effect}</span>
                              <span className="block text-[11px] text-ink-muted">
                                <strong>{spell.town}</strong> · {spell.classes}
                              </span>
                            </>
                          }
                        />
                      </div>
                    ))}
                  </div>
                </section>
              );
            })
          )}
        </div>
      )}

      {/* Town Shops View */}
      {activeTab === 'shops' && (
        <div
          id="magic-panel-shops"
          role="tabpanel"
          aria-labelledby="magic-tab-shops"
          className="space-y-4"
        >
          <div className="ff-window space-y-1.5 p-4 text-xs leading-relaxed text-ink-secondary">
            <p className="flex items-center gap-1.5 font-display text-sm font-bold text-ink">
              <Coins className="h-4 w-4 text-gold" aria-hidden="true" />
              <span>Universal Item Shop Stock &amp; Caravan Battle Tonics</span>
            </p>
            <p>
              <strong className="text-ink">All 6 Town Item Shops</strong> (Cornelia, Pravoka, Elfheim, Crescent Lake, Gaia, Onrac): Potion (40) · Hi-Potion (150) · Ether (150) · Phoenix Down (500) · Antidote (50) · Eye Drops (50) · Echo Grass (50) · Gold Needle (500) · Remedy (1,500) · Sleeping Bag (50) · Tent (160) · Cottage (2,000).{' '}
              <strong className="text-ink">Melmond &amp; Lufenia have no Item Shop.</strong>
            </p>
            <p>
              <strong className="text-ink">Desert Caravan</strong> (western desert NW of Onrac): first visit sells <strong className="text-ink">Bottled Faerie (40,000 G)</strong>; re-talking unlocks <strong className="text-ink">Strength Tonic (1,000)</strong>, <strong className="text-ink">Giant&apos;s Tonic (1,500)</strong>, <strong className="text-ink">Protect Drink (1,000)</strong>, and <strong className="text-ink">Speed Drink (1,000)</strong>.
            </p>
          </div>

          {visibleTowns.map((shop) => (
            <section
              key={shop.id}
              id={shop.id}
              className={`ff-window overflow-hidden scroll-mt-24 ${
                highlightId === shop.id ? 'ff-target-highlight' : ''
              }`}
            >
              <div className="ff-window-header flex flex-wrap items-center justify-between gap-2 px-4 py-3">
                <h2 className="font-display text-base font-bold text-white">{shop.town}</h2>
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                  <span className="inline-flex items-center gap-1 rounded bg-white/10 px-2 py-0.5 text-blue-100">
                    <BedDouble className="h-3.5 w-3.5 text-amber-200" aria-hidden="true" />
                    <span>Inn: {shop.innCost !== null ? `${shop.innCost} G` : 'None'}</span>
                  </span>
                  <span className="inline-flex items-center gap-1 rounded bg-white/10 px-2 py-0.5 text-blue-100">
                    <HeartPulse className="h-3.5 w-3.5 text-emerald-300" aria-hidden="true" />
                    <span>
                      Sanctuary: {shop.sanctuaryCost !== null ? `${shop.sanctuaryCost} G` : 'None'}
                    </span>
                  </span>
                  <span className="rounded bg-white/10 px-2 py-0.5 text-amber-200">
                    Act {shop.act}
                  </span>
                </div>
              </div>

              {shop.serviceNote && (
                <div className="ff-panel-muted mx-4 mt-3 px-3 py-2 text-xs text-ink-secondary">
                  <strong className="text-ink">Town Services Note:</strong> {shop.serviceNote}
                </div>
              )}

              <div className="grid gap-4 p-4 md:grid-cols-2 lg:grid-cols-3">
                {shop.weapons.length > 0 && (
                  <div className="ff-panel space-y-2 p-3">
                    <h3 className="font-display text-xs font-bold uppercase tracking-wider text-gold">
                      Weapons
                    </h3>
                    <ul className="space-y-1.5 text-xs">
                      {shop.weapons.map((w) => (
                        <li key={`${shop.id}-w-${w.name}`} className="flex items-start justify-between gap-2">
                          <span>
                            <strong className="text-ink">{w.name}</strong>
                            {w.note && <span className="block text-[11px] text-ink-muted">{w.note}</span>}
                          </span>
                          <span className="shrink-0 font-mono font-semibold text-gold">
                            {w.cost.toLocaleString()} G
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {shop.armor.length > 0 && (
                  <div className="ff-panel space-y-2 p-3">
                    <h3 className="font-display text-xs font-bold uppercase tracking-wider text-gold">
                      Armor &amp; Accessories
                    </h3>
                    <ul className="space-y-1.5 text-xs">
                      {shop.armor.map((a) => (
                        <li key={`${shop.id}-a-${a.name}`} className="flex items-start justify-between gap-2">
                          <span>
                            <strong className="text-ink">{a.name}</strong>
                            {a.note && <span className="block text-[11px] text-ink-muted">{a.note}</span>}
                          </span>
                          <span className="shrink-0 font-mono font-semibold text-gold">
                            {a.cost.toLocaleString()} G
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {shop.whiteMagic.length > 0 && (
                  <div className="ff-panel space-y-2 p-3">
                    <h3 className="font-display text-xs font-bold uppercase tracking-wider text-sky-700 dark:text-sky-300">
                      White Magic
                    </h3>
                    <ul className="space-y-1 text-xs">
                      {shop.whiteMagic.map((m) => (
                        <li key={`${shop.id}-wm-${m.name}`} className="flex items-center justify-between gap-2">
                          <span className="text-ink">
                            <span className="mr-1.5 font-mono text-[11px] text-ink-muted">Lv{m.level}</span>
                            <strong>{m.name}</strong>
                          </span>
                          <span className="font-mono font-semibold text-gold">
                            {m.cost.toLocaleString()} G
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {shop.blackMagic.length > 0 && (
                  <div className="ff-panel space-y-2 p-3">
                    <h3 className="font-display text-xs font-bold uppercase tracking-wider text-purple-700 dark:text-purple-300">
                      Black Magic
                    </h3>
                    <ul className="space-y-1 text-xs">
                      {shop.blackMagic.map((m) => (
                        <li key={`${shop.id}-bm-${m.name}`} className="flex items-center justify-between gap-2">
                          <span className="text-ink">
                            <span className="mr-1.5 font-mono text-[11px] text-ink-muted">Lv{m.level}</span>
                            <strong>{m.name}</strong>
                          </span>
                          <span className="font-mono font-semibold text-gold">
                            {m.cost.toLocaleString()} G
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {shop.items.length > 0 && (
                  <div className="ff-panel space-y-2 p-3">
                    <h3 className="font-display text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                      Items &amp; Tonics
                    </h3>
                    <ul className="space-y-1.5 text-xs">
                      {shop.items.map((it) => (
                        <li key={`${shop.id}-it-${it.name}`} className="flex items-start justify-between gap-2">
                          <span>
                            <strong className="text-ink">{it.name}</strong>
                            {it.note && <span className="block text-[11px] text-ink-muted">{it.note}</span>}
                          </span>
                          <span className="shrink-0 font-mono font-semibold text-gold">
                            {it.cost.toLocaleString()} G
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
