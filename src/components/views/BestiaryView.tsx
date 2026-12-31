import { useDeferredValue, useEffect, useMemo, useState } from 'react';
import { BookOpen, CheckSquare, Flame, Search, Sparkles, Square, Swords } from 'lucide-react';
import { BESTIARY } from '../../data/bestiary';
import { CheckBoxRow } from '../ui/CheckBoxRow';
import { SpoilerText } from '../ui/SpoilerText';

interface BestiaryViewProps {
  checked: Record<string, boolean>;
  spoilerSafe: boolean;
  highlightId?: string | null;
  highlightNonce?: number;
  onToggleChecked: (id: string, value?: boolean) => void;
  onSetManyChecked: (ids: readonly string[], value: boolean) => void;
}

export function BestiaryView({
  checked,
  spoilerSafe,
  highlightId,
  highlightNonce = 0,
  onToggleChecked,
  onSetManyChecked,
}: BestiaryViewProps) {
  const [query, setQuery] = useState('');
  const [actFilter, setActFilter] = useState<'all' | 1 | 2 | 3 | 4>('all');
  const [tagFilter, setTagFilter] = useState<
    'all' | 'bosses' | 'rare' | 'drops' | 'remaining' | 'done'
  >('all');
  const [focusedEntryId, setFocusedEntryId] = useState<string | null>(null);
  const deferredQuery = useDeferredValue(query);

  useEffect(() => {
    if (!highlightId) return;
    const normalized = highlightId.replace(/^#/, '').padStart(3, '0');
    const matched = BESTIARY.find(
      (entry) =>
        entry.id === highlightId ||
        entry.no === highlightId ||
        entry.no === normalized,
    );
    if (!matched) return;
    setFocusedEntryId(matched.id);
    setActFilter('all');
    setTagFilter('all');
    setQuery('');
    const timerId = window.setTimeout(() => {
      document.getElementById(matched.id)?.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
    }, 40);
    return () => window.clearTimeout(timerId);
  }, [highlightId, highlightNonce]);

  const stats = useMemo(() => {
    const done = BESTIARY.filter((m) => Boolean(checked[m.id])).length;
    const bosses = BESTIARY.filter((m) => m.isBoss);
    const bossesDone = bosses.filter((m) => Boolean(checked[m.id])).length;
    const rares = BESTIARY.filter((m) => m.isRare);
    const remainingRares = rares.filter((m) => !checked[m.id]);
    return {
      done,
      total: BESTIARY.length,
      percent: Math.round((done / Math.max(BESTIARY.length, 1)) * 100),
      bossesDone,
      bossesTotal: bosses.length,
      rares,
      remainingRares,
    };
  }, [checked]);

  const haystacks = useMemo(() => {
    const map = new Map<string, string>();
    for (const entry of BESTIARY) {
      const searchableName = spoilerSafe
        ? entry.name
        : `${entry.name} ${entry.spoilerName ?? ''}`;
      const dropsText = entry.drops.map((d) => d.item).join(' ');
      map.set(
        entry.id,
        `${entry.no} ${searchableName} ${entry.locations} ${entry.weaknesses} ${entry.elementalResistances} ${entry.statusImmunities} ${dropsText} ${entry.notes}`.toLowerCase(),
      );
    }
    return map;
  }, [spoilerSafe]);

  const filtered = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase().replace(/^#/, '');
    return BESTIARY.filter((entry) => {
      if (actFilter !== 'all' && entry.act !== actFilter) return false;
      if (tagFilter === 'bosses' && !entry.isBoss) return false;
      if (tagFilter === 'rare' && !entry.isRare) return false;
      if (tagFilter === 'drops' && entry.drops.length === 0) return false;
      if (tagFilter === 'remaining' && checked[entry.id]) return false;
      if (tagFilter === 'done' && !checked[entry.id]) return false;
      if (!q) return true;
      return haystacks.get(entry.id)?.includes(q) ?? false;
    });
  }, [deferredQuery, actFilter, tagFilter, checked, haystacks]);

  const visibleIds = useMemo(() => filtered.map((e) => e.id), [filtered]);

  return (
    <div className="space-y-6">
      {/* Header & Progress */}
      <section className="ff-window overflow-hidden">
        <div className="ff-window-header px-5 py-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h1 className="font-display text-xl font-bold text-white sm:text-2xl">
                Bestiary Tracker (128 Pixel Remaster Entries)
              </h1>
              <p className="mt-1 text-xs text-blue-100 sm:text-sm">
                Complete #001 Goblin through{' '}
                {spoilerSafe ? '#128 The True Final Boss' : '#128 Chaos'} reference—zero permanent missables; bestiary saves globally across files in Pixel Remaster.
              </p>
            </div>
            <div className="rounded bg-white/10 px-3 py-1.5 text-right font-mono text-xs text-amber-200">
              <div className="text-sm font-bold text-white">
                {stats.done} / {stats.total} ({stats.percent}%)
              </div>
              <div>
                Bosses {stats.bossesDone}/{stats.bossesTotal} · Rares {stats.rares.length - stats.remainingRares.length}/{stats.rares.length}
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4 p-4 sm:p-5">
          <progress
            className="ff-progress ff-progress-crimson"
            value={stats.done}
            max={Math.max(stats.total, 1)}
            aria-label="Bestiary completion"
          />

          {/* Rare Spawn Watch */}
          {stats.remainingRares.length > 0 && (
            <div className="ff-gate-pending rounded-md p-3 text-xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="flex items-center gap-1.5 font-bold text-ink">
                  <Sparkles className="h-4 w-4 shrink-0 text-amber-700 dark:text-amber-300" aria-hidden="true" />
                  <span>Rare Spawns Still Needed ({stats.remainingRares.length}):</span>
                </p>
                <button
                  type="button"
                  onClick={() => setTagFilter('rare')}
                  className="ff-btn px-2.5 py-1 text-xs"
                >
                  Filter Rare Spawns
                </button>
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {stats.remainingRares.map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => {
                      setFocusedEntryId(r.id);
                      setActFilter('all');
                      setTagFilter('all');
                      setQuery(r.no);
                    }}
                    className="rounded border border-amber-700/50 bg-amber-500/15 px-2 py-0.5 font-mono text-[11px] font-semibold text-ink hover:bg-amber-500/25 dark:border-amber-300/50 dark:text-amber-100"
                  >
                    #{r.no} {r.name}
                    {r.rareRate ? ` (${r.rareRate})` : ''}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Search & Filters */}
          <div className="flex flex-wrap items-center gap-2 border-t ff-divider pt-3">
            <div className="relative min-w-[200px] flex-1">
              <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-ink-muted" aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search #118, Warmech, Sunken Shrine, Lightning, Longsword..."
                className="ff-input pl-9"
                aria-label="Search 128 bestiary entries"
              />
            </div>

            <div className="flex flex-wrap items-center gap-1" role="group" aria-label="Filter bestiary by Act">
              {(['all', 1, 2, 3, 4] as const).map((act) => (
                <button
                  key={String(act)}
                  type="button"
                  aria-pressed={actFilter === act}
                  onClick={() => setActFilter(act)}
                  className={`ff-btn px-2.5 py-1.5 text-xs ${actFilter === act ? 'ff-btn-navy' : ''}`}
                >
                  {act === 'all' ? 'All Acts' : `Act ${act}`}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter bestiary by category">
              {(
                [
                  ['all', 'All'],
                  ['bosses', 'Bosses'],
                  ['rare', 'Rare Spawns'],
                  ['drops', 'Has Drops'],
                  ['remaining', 'Remaining'],
                  ['done', 'Logged'],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  aria-pressed={tagFilter === key}
                  onClick={() => setTagFilter(key)}
                  className={`ff-btn px-2.5 py-1 text-xs ${tagFilter === key ? 'ff-btn-primary' : ''}`}
                >
                  {label}
                </button>
              ))}
            </div>

            {visibleIds.length > 0 && (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => onSetManyChecked(visibleIds, true)}
                  className="ff-btn px-2.5 py-1 text-xs"
                  title="Mark all currently filtered monsters as logged"
                >
                  <CheckSquare className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Mark {visibleIds.length} Shown</span>
                </button>
                <button
                  type="button"
                  onClick={() => onSetManyChecked(visibleIds, false)}
                  className="ff-btn px-2.5 py-1 text-xs"
                  title="Uncheck all currently filtered monsters"
                >
                  <Square className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Clear Shown</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Bestiary Grid */}
      {filtered.length === 0 ? (
        <div className="ff-window p-8 text-center">
          <BookOpen className="mx-auto h-7 w-7 text-ink-muted" aria-hidden="true" />
          <p className="mt-2 font-display text-base font-bold text-ink">
            No bestiary entries match your filter.
          </p>
        </div>
      ) : (
        <div className="grid gap-3 md:grid-cols-2">
          {filtered.map((entry) => (
            <article
              key={entry.id}
              id={entry.id}
              data-bestiary-no={entry.no}
              className={`ff-window flex flex-col gap-2.5 p-3.5 scroll-mt-24 ${
                focusedEntryId === entry.id ? 'ff-target-highlight' : ''
              }`}
            >
              <CheckBoxRow
                id={`chk-${entry.id}`}
                checked={Boolean(checked[entry.id])}
                onToggle={() => onToggleChecked(entry.id)}
                monoTag={`#${entry.no}`}
                label={
                  <SpoilerText
                    safeText={entry.name}
                    spoilerText={entry.spoilerName}
                    spoilerSafe={spoilerSafe}
                  />
                }
                badge={
                  <span className="inline-flex flex-wrap items-center gap-1.5">
                    <span className="rounded bg-blue-950/10 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-ink-muted dark:bg-white/10">
                      Act {entry.act}
                    </span>
                    {entry.isBoss && (
                      <span className="ff-pill crystal-fire">
                        <Swords className="h-3 w-3" aria-hidden="true" />
                        <span>Boss</span>
                      </span>
                    )}
                    {entry.isRare && (
                      <span className="ff-pill recovery-prep">
                        <Flame className="h-3 w-3" aria-hidden="true" />
                        <span>Rare{entry.rareRate ? ` · ${entry.rareRate}` : ''}</span>
                      </span>
                    )}
                  </span>
                }
              />

              {/* Structured Combat Stats */}
              <dl className="ff-panel-muted grid grid-cols-3 gap-1.5 p-2 text-center sm:grid-cols-5">
                <div>
                  <dt className="font-mono text-[10px] font-semibold uppercase tracking-wide text-ink-muted">
                    HP
                  </dt>
                  <dd className="font-mono text-xs font-bold text-ink">{entry.hp}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] font-semibold uppercase tracking-wide text-ink-muted">
                    EXP
                  </dt>
                  <dd className="font-mono text-xs font-bold text-ink">
                    {entry.exp.toLocaleString('en-US')}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] font-semibold uppercase tracking-wide text-ink-muted">
                    Gil
                  </dt>
                  <dd className="font-mono text-xs font-bold text-ink">
                    {entry.gil.toLocaleString('en-US')}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] font-semibold uppercase tracking-wide text-ink-muted">
                    ATK
                  </dt>
                  <dd className="font-mono text-xs font-bold text-ink">{entry.attack}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] font-semibold uppercase tracking-wide text-ink-muted">
                    DEF
                  </dt>
                  <dd className="font-mono text-xs font-bold text-ink">{entry.defense}</dd>
                </div>
              </dl>

              {/* Separated Weaknesses, Elemental Resists & Status Immunities */}
              <dl className="ff-panel grid gap-2 p-2.5 text-xs sm:grid-cols-3">
                <div>
                  <dt className="font-semibold uppercase tracking-wide text-red-800 dark:text-red-300">
                    Weaknesses
                  </dt>
                  <dd className="mt-0.5 font-medium text-ink">{entry.weaknesses}</dd>
                </div>
                <div>
                  <dt className="font-semibold uppercase tracking-wide text-sky-800 dark:text-sky-300">
                    Elemental Resists
                  </dt>
                  <dd className="mt-0.5 font-medium text-ink">
                    {entry.elementalResistances}
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold uppercase tracking-wide text-purple-800 dark:text-purple-300">
                    Status Immunities
                  </dt>
                  <dd className="mt-0.5 font-medium text-ink">
                    {entry.statusImmunities}
                  </dd>
                </div>
              </dl>

              {/* Locations, Drops & Tactical Notes */}
              <div className="space-y-1.5 px-0.5 text-xs leading-relaxed">
                <p className="text-ink-secondary">
                  <strong className="text-ink">Locations:</strong> {entry.locations}
                </p>

                <div className="flex flex-wrap items-center gap-1.5">
                  <strong className="text-ink">Drops:</strong>
                  {entry.drops.length > 0 ? (
                    entry.drops.map((d) => (
                      <span
                        key={`${entry.id}-drop-${d.item}`}
                        className="rounded border border-amber-700/40 bg-amber-500/15 px-2 py-0.5 font-mono text-[11px] font-semibold text-ink dark:border-amber-300/40 dark:bg-amber-400/15 dark:text-amber-100"
                      >
                        {`${d.item} (${d.rate})`}
                      </span>
                    ))
                  ) : (
                    <span className="text-ink-muted">None</span>
                  )}
                </div>

                <p className="text-ink-muted">{entry.notes}</p>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
