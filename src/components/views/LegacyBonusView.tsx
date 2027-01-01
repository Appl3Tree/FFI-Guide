import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Clock,
  Compass,
  Flame,
  Info,
  Package,
  Search,
  ShieldAlert,
  Sparkles,
  Swords,
} from 'lucide-react';
import {
  ALL_LEGACY_BOSS_IDS,
  CHRONODIA_VARIANTS,
  LABYRINTH_CHALLENGES,
  LABYRINTH_FLOOR_GROUPS,
  LABYRINTH_MECHANICS_RULES,
  LABYRINTH_OF_TIME_OVERVIEW,
  LABYRINTH_SACRIFICE_OPTIONS,
  LEGACY_EDITION_MATRIX,
  LEGACY_EXCLUSIVE_GEAR,
  SOUL_OF_CHAOS_DUNGEONS,
  SOUL_OF_CHAOS_RULES,
} from '../../data/legacyBonusDungeons';
import {
  ALLOWED_LEGACY_BOSS_IDS,
  LEGACY_BONUS_STORAGE_KEY,
  loadLegacyBonusChecked,
  sanitizeLegacyChecked,
  saveLegacyBonusChecked,
} from '../../lib/legacyBonusStorage';
import type {
  LabyrinthFloorGroup,
  LegacyGearKind,
  LegacyGearSource,
  SoulOfChaosDungeon,
} from '../../types/guide';
import { CheckBoxRow } from '../ui/CheckBoxRow';
import { RecoveryBadge } from '../ui/RecoveryBadge';
import { SpoilerText } from '../ui/SpoilerText';

interface LegacyBonusViewProps {
  spoilerSafe: boolean;
  highlightId?: string | null;
  highlightNonce?: number;
}

type LegacySubTab = 'soul-of-chaos' | 'labyrinth-of-time' | 'legacy-gear';

const ELEMENT_PILL: Record<SoulOfChaosDungeon['element'], string> = {
  earth: 'crystal-earth',
  fire: 'crystal-fire',
  water: 'crystal-water',
  wind: 'crystal-wind',
};

const GEAR_SOURCES: readonly ('All' | LegacyGearSource)[] = [
  'All',
  'Earthgift Shrine',
  'Hellfire Chasm',
  'Lifespring Grotto',
  'Whisperwind Cove',
  'Labyrinth of Time',
];

const GEAR_KINDS: readonly ('All' | LegacyGearKind)[] = [
  'All',
  'Weapon',
  'Body Armor',
  'Shield',
  'Helm',
  'Gloves',
];

export function LegacyBonusView({
  spoilerSafe,
  highlightId,
  highlightNonce = 0,
}: LegacyBonusViewProps) {
  const [subTab, setSubTab] = useState<LegacySubTab>('soul-of-chaos');
  const [selectedDungeonId, setSelectedDungeonId] = useState<string>(
    SOUL_OF_CHAOS_DUNGEONS[0]?.id ?? 'soc-earthgift-shrine',
  );
  const [selectedFloorGroup, setSelectedFloorGroup] = useState<'All' | LabyrinthFloorGroup>('All');
  const [trialQuery, setTrialQuery] = useState('');
  const [trialsOpen, setTrialsOpen] = useState(false);
  const [gearSource, setGearSource] = useState<'All' | LegacyGearSource>('All');
  const [gearKind, setGearKind] = useState<'All' | LegacyGearKind>('All');
  const [gearQuery, setGearQuery] = useState('');
  const [legacyChecked, setLegacyChecked] = useState<Record<string, boolean>>(() =>
    loadLegacyBonusChecked(),
  );
  const legacyCheckedRef = useRef<Record<string, boolean>>(legacyChecked);
  legacyCheckedRef.current = legacyChecked;

  useEffect(() => {
    function handleStorage(event: StorageEvent) {
      if (event.key === LEGACY_BONUS_STORAGE_KEY || event.key === null) {
        setLegacyChecked(loadLegacyBonusChecked());
      }
    }
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const toggleLegacyBoss = (id: string) => {
    if (!ALLOWED_LEGACY_BOSS_IDS.has(id)) return;
    const next = sanitizeLegacyChecked(legacyCheckedRef.current);
    if (next[id]) {
      delete next[id];
    } else {
      next[id] = true;
    }
    legacyCheckedRef.current = next;
    setLegacyChecked(next);
    saveLegacyBonusChecked(next);
  };

  const resetLegacyTracker = () => {
    const empty = sanitizeLegacyChecked({});
    legacyCheckedRef.current = empty;
    setLegacyChecked(empty);
    saveLegacyBonusChecked(empty);
  };

  useEffect(() => {
    if (!highlightId) return;

    const matchedDungeon = SOUL_OF_CHAOS_DUNGEONS.find(
      (d) => d.id === highlightId || d.bosses.some((b) => b.id === highlightId),
    );
    if (matchedDungeon || highlightId === 'soul-of-chaos') {
      setSubTab('soul-of-chaos');
      if (matchedDungeon) setSelectedDungeonId(matchedDungeon.id);
    } else if (
      highlightId === 'labyrinth-of-time' ||
      highlightId.startsWith('chronodia-') ||
      highlightId.startsWith('lot-trial-')
    ) {
      setSubTab('labyrinth-of-time');
      if (highlightId.startsWith('lot-trial-')) {
        setSelectedFloorGroup('All');
        setTrialQuery('');
        setTrialsOpen(true);
      }
    } else if (highlightId.startsWith('legacy-gear-') || highlightId === 'legacy-gear') {
      setSubTab('legacy-gear');
      setGearSource('All');
      setGearKind('All');
      setGearQuery('');
    }

    const isSectionContainer =
      highlightId === 'soul-of-chaos' ||
      highlightId === 'labyrinth-of-time' ||
      highlightId === 'legacy-gear' ||
      (matchedDungeon !== undefined && highlightId === matchedDungeon.id);

    const timerId = window.setTimeout(() => {
      const target = document.getElementById(highlightId);
      if (target) {
        const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
        target.scrollIntoView({
          behavior: reduced ? 'auto' : 'smooth',
          block: isSectionContainer ? 'start' : 'center',
        });
      }
    }, 60);
    return () => window.clearTimeout(timerId);
  }, [highlightId, highlightNonce]);

  const activeDungeon = useMemo(
    () =>
      SOUL_OF_CHAOS_DUNGEONS.find((d) => d.id === selectedDungeonId) ??
      SOUL_OF_CHAOS_DUNGEONS[0],
    [selectedDungeonId],
  );

  const socBossIds = useMemo(
    () => SOUL_OF_CHAOS_DUNGEONS.flatMap((d) => d.bosses.map((b) => b.id)),
    [],
  );
  const socDone = useMemo(
    () => socBossIds.filter((id) => Boolean(legacyChecked[id])).length,
    [socBossIds, legacyChecked],
  );
  const chronodiaDone = useMemo(
    () => CHRONODIA_VARIANTS.filter((c) => Boolean(legacyChecked[c.id])).length,
    [legacyChecked],
  );
  const totalLegacyDone = socDone + chronodiaDone;

  const filteredTrials = useMemo(() => {
    const q = trialQuery.trim().toLowerCase();
    return LABYRINTH_CHALLENGES.filter((trial) => {
      if (selectedFloorGroup !== 'All' && trial.floorGroup !== selectedFloorGroup) return false;
      if (!q) return true;
      return `${trial.number} ${trial.name} ${trial.floorGroup} ${trial.tip} ${trial.oneTimeChests ?? ''} ${trial.warning ?? ''}`
        .toLowerCase()
        .includes(q);
    });
  }, [selectedFloorGroup, trialQuery]);

  const filteredGear = useMemo(() => {
    const q = gearQuery.trim().toLowerCase();
    return LEGACY_EXCLUSIVE_GEAR.filter((item) => {
      if (gearSource !== 'All' && item.source !== gearSource) return false;
      if (gearKind !== 'All' && item.kind !== gearKind) return false;
      if (!q) return true;
      return `${item.name} ${item.kind} ${item.source} ${item.acquisition} ${item.statsAndEffect} ${item.eligibleClasses} ${item.caveat ?? ''}`
        .toLowerCase()
        .includes(q);
    });
  }, [gearSource, gearKind, gearQuery]);

  const effectiveTrialsOpen = trialsOpen || Boolean(trialQuery.trim()) || selectedFloorGroup !== 'All';

  return (
    <div className="space-y-6">
      {/* Clearly Fenced Edition Header & Disclaimer */}
      <section className="ff-window ff-window-hero overflow-hidden">
        <div className="ff-window-header flex flex-wrap items-start justify-between gap-4 px-5 py-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <RecoveryBadge status="gba-psp-bonus" />
              <span className="rounded border border-amber-300/50 bg-amber-400/15 px-2 py-0.5 font-mono text-[11px] font-semibold text-amber-200">
                NOT in Pixel Remaster · Optional Reference
              </span>
            </div>
            <h1 className="font-display text-xl font-bold text-white sm:text-2xl">
              Legacy Edition Bonus Dungeons (GBA &amp; PSP)
            </h1>
            <p className="max-w-3xl text-xs leading-relaxed text-blue-100 sm:text-sm">
              Complete companion for the four <strong>Soul of Chaos</strong> dungeons (GBA Dawn of Souls &amp; PSP 20th Anniversary) and the timed <strong>Labyrinth of Time</strong> (PSP 20th Anniversary &amp; delisted iOS / Windows Phone / Japan 3DS). Playing Pixel Remaster? You can safely skip this entire page.
            </p>
          </div>

          <div className="flex flex-col items-start gap-1.5 sm:items-end">
            <span className="font-mono text-xs font-bold text-amber-200">
              Local Bonus Tracker: {totalLegacyDone} / {ALL_LEGACY_BOSS_IDS.length} Bosses
            </span>
            <span className="text-[11px] text-blue-100/90">
              Saved on this device only · Separate from your 296 Pixel Remaster save
            </span>
            {totalLegacyDone > 0 && (
              <button
                type="button"
                onClick={resetLegacyTracker}
                className="ff-rail-btn mt-0.5 text-[11px]"
              >
                Reset Local Bonus Checks
              </button>
            )}
          </div>
        </div>

        {/* Edition Availability Fence Table */}
        <div className="space-y-4 p-4 sm:p-5">
          <div className="ff-panel-muted flex items-start gap-2.5 rounded-lg border ff-divider p-3 text-xs text-ink-secondary">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
            <p className="leading-relaxed">
              <strong className="text-ink">Zero impact on Pixel Remaster 100%:</strong> None of these bonus dungeons, bosses, or items exist in <em>Final Fantasy I Pixel Remaster</em>, NES, PS1 <em>Origins</em>, or the old 2012 Android port. Checking off bosses below never changes your 296 Pixel Remaster progress or cloud save.
            </p>
          </div>

          <div className="w-full overflow-x-auto rounded-lg border ff-divider">
            <table className="w-full min-w-[540px] border-collapse text-left text-xs">
              <thead>
                <tr className="ff-panel-muted border-b ff-divider font-mono text-[11px] text-ink">
                  <th scope="col" className="px-3 py-2 font-bold">Edition</th>
                  <th scope="col" className="px-3 py-2 font-bold">Soul of Chaos (4 Dungeons)</th>
                  <th scope="col" className="px-3 py-2 font-bold">Labyrinth of Time</th>
                  <th scope="col" className="px-3 py-2 font-bold">Key Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y ff-divider">
                {LEGACY_EDITION_MATRIX.map((row) => (
                  <tr key={row.edition}>
                    <th scope="row" className="px-3 py-2 font-semibold text-ink">
                      {row.edition}
                    </th>
                    <td className="px-3 py-2 font-mono text-[11px] font-semibold">
                      <span className={row.soulOfChaos ? 'text-emerald-700 dark:text-emerald-300' : 'text-ink-muted'}>
                        {row.soulOfChaos ? 'Included' : 'Not Included'}
                      </span>
                    </td>
                    <td className="px-3 py-2 font-mono text-[11px] font-semibold">
                      <span className={row.labyrinthOfTime ? 'text-emerald-700 dark:text-emerald-300' : 'text-ink-muted'}>
                        {row.labyrinthOfTime ? 'Included' : 'Not Included'}
                      </span>
                    </td>
                    <td className="px-3 py-2 text-ink-secondary">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* 3 Calm Sub-Tabs */}
          <div
            className="flex flex-wrap items-center gap-2 border-t ff-divider pt-3"
            role="group"
            aria-label="Legacy bonus dungeon sections"
          >
            <button
              type="button"
              aria-pressed={subTab === 'soul-of-chaos'}
              onClick={() => setSubTab('soul-of-chaos')}
              className={`ff-btn px-3 py-1.5 text-xs ${subTab === 'soul-of-chaos' ? 'ff-btn-navy' : ''}`}
            >
              <Flame className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Soul of Chaos (4 Dungeons · {socDone}/16 Bosses)</span>
            </button>
            <button
              type="button"
              aria-pressed={subTab === 'labyrinth-of-time'}
              onClick={() => setSubTab('labyrinth-of-time')}
              className={`ff-btn px-3 py-1.5 text-xs ${subTab === 'labyrinth-of-time' ? 'ff-btn-navy' : ''}`}
            >
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Labyrinth of Time &amp; Chronodia ({chronodiaDone}/8)</span>
            </button>
            <button
              type="button"
              aria-pressed={subTab === 'legacy-gear'}
              onClick={() => setSubTab('legacy-gear')}
              className={`ff-btn px-3 py-1.5 text-xs ${subTab === 'legacy-gear' ? 'ff-btn-navy' : ''}`}
            >
              <Package className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Exclusive Gear &amp; Drops ({LEGACY_EXCLUSIVE_GEAR.length})</span>
            </button>
          </div>
        </div>
      </section>

      {/* SUB-TAB 1: SOUL OF CHAOS */}
      {subTab === 'soul-of-chaos' && activeDungeon && (
        <div id="soul-of-chaos" className="space-y-6 scroll-mt-24">
          {/* Universal Rules */}
          <section className="ff-window overflow-hidden" aria-label="Universal Soul of Chaos rules">
            <div className="ff-window-header flex items-center gap-2 px-5 py-3">
              <Compass className="h-4 w-4 text-amber-300" aria-hidden="true" />
              <h2 className="font-display text-base font-bold text-white">
                How All 4 Soul of Chaos Dungeons Work
              </h2>
            </div>
            <div className="grid gap-3 p-4 md:grid-cols-2 sm:p-5">
              {SOUL_OF_CHAOS_RULES.map((rule) => (
                <article key={rule.id} className="ff-panel space-y-1.5 p-3.5">
                  <h3 className="font-display text-sm font-bold text-ink">{rule.title}</h3>
                  <p className="text-xs leading-relaxed text-ink-secondary">{rule.detail}</p>
                </article>
              ))}
            </div>
          </section>

          {/* 4-Dungeon Selector */}
          <section className="ff-window space-y-4 p-4 sm:p-5" aria-label="Select a Soul of Chaos dungeon">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-base font-bold text-ink">
                Choose a Shrine (Unlocks After Each Fiend)
              </h2>
              <span className="font-mono text-xs text-ink-muted">
                All 4 shrines can be re-entered infinitely
              </span>
            </div>

            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4" role="group" aria-label="Soul of Chaos shrines">
              {SOUL_OF_CHAOS_DUNGEONS.map((dungeon) => {
                const isSelected = dungeon.id === activeDungeon.id;
                const dDone = dungeon.bosses.filter((b) => Boolean(legacyChecked[b.id])).length;
                return (
                  <button
                    key={dungeon.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedDungeonId(dungeon.id)}
                    className={`flex flex-col items-start gap-1 rounded-lg border px-3.5 py-2.5 text-left transition-colors ${
                      isSelected
                        ? 'ff-btn-navy'
                        : 'ff-panel hover:bg-[var(--bg-hover)]'
                    }`}
                  >
                    <span className="flex w-full items-center justify-between gap-2">
                      <span className="font-display text-sm font-bold">{dungeon.name}</span>
                      <span className="font-mono text-[11px] opacity-90">{dungeon.floors}F</span>
                    </span>
                    <span className="text-[11px] opacity-85">
                      {dungeon.cameoLabel} · {dDone}/{dungeon.bosses.length} bosses
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Active Dungeon Details */}
          <section
            id={activeDungeon.id}
            className={`ff-window overflow-hidden scroll-mt-24 ${
              highlightId === activeDungeon.id ? 'ff-target-highlight' : ''
            }`}
          >
            <div className="ff-window-header flex flex-wrap items-center justify-between gap-3 px-5 py-3.5">
              <div className="space-y-0.5">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="font-display text-lg font-bold text-white">{activeDungeon.name}</h2>
                  <span className={`ff-pill ${ELEMENT_PILL[activeDungeon.element]}`}>
                    {activeDungeon.floors} Floors · {activeDungeon.cameoLabel}
                  </span>
                </div>
                <p className="text-xs text-blue-100">
                  <strong>Unlocks:</strong> {activeDungeon.unlockTrigger}
                </p>
              </div>
              <span className="rounded bg-white/15 px-2.5 py-1 font-mono text-xs font-semibold text-amber-200">
                Min {activeDungeon.minRunsForAllBosses} {activeDungeon.minRunsForAllBosses === 1 ? 'run' : 'runs'} for all 4 bosses
              </span>
            </div>

            <div className="space-y-5 p-4 sm:p-5">
              <div className="grid gap-3 md:grid-cols-3">
                <div className="ff-panel space-y-1 p-3.5 text-xs">
                  <p className="font-mono text-[11px] font-bold uppercase text-gold">Where to Enter</p>
                  <p className="leading-relaxed text-ink-secondary">{activeDungeon.overworldLocation}</p>
                </div>
                <div className="ff-panel space-y-1 p-3.5 text-xs">
                  <p className="font-mono text-[11px] font-bold uppercase text-gold">Bosses Per Run</p>
                  <p className="leading-relaxed text-ink-secondary">{activeDungeon.perRunBossRule}</p>
                </div>
                <div className="ff-panel space-y-1 p-3.5 text-xs">
                  <p className="font-mono text-[11px] font-bold uppercase text-gold">One-Time Boss-Floor Chest</p>
                  <p className="leading-relaxed text-ink-secondary">{activeDungeon.oneTimeBossChest}</p>
                </div>
              </div>

              {activeDungeon.bugWarning && (
                <div className="ff-gate-pending flex items-start gap-2.5 rounded-lg p-3.5 text-xs">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700 dark:text-amber-300" aria-hidden="true" />
                  <p className="leading-relaxed text-ink-secondary">
                    <strong className="text-ink">Known GBA / PSP Bug:</strong> {activeDungeon.bugWarning}
                  </p>
                </div>
              )}

              {/* Special & Notable Floors */}
              <div className="space-y-2.5">
                <h3 className="font-display text-sm font-bold text-ink">
                  Floor Layouts &amp; Special Rooms
                </h3>
                <div className="grid gap-2.5 md:grid-cols-2">
                  {activeDungeon.specialFloors.map((floor) => (
                    <div key={floor.name} className="ff-panel space-y-1 p-3 text-xs">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-semibold text-ink">
                          <SpoilerText
                            safeText={floor.name}
                            spoilerText={floor.spoilerName}
                            spoilerSafe={spoilerSafe}
                          />
                        </span>
                        <span className="font-mono text-[11px] text-gold">{floor.chests}</span>
                      </div>
                      <p className="leading-relaxed text-ink-secondary">{floor.summary}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Standout Dungeon Treasures */}
              <div className="space-y-2">
                <h3 className="font-display text-sm font-bold text-ink">
                  Standout Floor Treasures (Respawn on Re-Entry)
                </h3>
                <ul className="grid gap-1.5 text-xs text-ink-secondary sm:grid-cols-2">
                  {activeDungeon.standoutTreasures.map((loot) => (
                    <li key={loot} className="ff-panel-muted rounded border ff-divider px-3 py-2 leading-relaxed">
                      {loot}
                    </li>
                  ))}
                </ul>
              </div>

              {/* 4 Boss Cards */}
              <div className="space-y-3 border-t ff-divider pt-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="flex items-center gap-2 font-display text-base font-bold text-ink">
                    <Swords className="h-4 w-4 text-gold" aria-hidden="true" />
                    <span>{activeDungeon.name} Bosses (4 Guest Bosses)</span>
                  </h3>
                  <span className="font-mono text-[11px] text-ink-muted">
                    0 EXP · 0 Gil · 100% first-clear drop
                  </span>
                </div>

                <div className="grid gap-3 lg:grid-cols-2">
                  {activeDungeon.bosses.map((boss) => (
                    <article
                      key={boss.id}
                      id={boss.id}
                      className={`ff-panel flex flex-col gap-2.5 p-4 scroll-mt-24 ${
                        highlightId === boss.id ? 'ff-target-highlight' : ''
                      }`}
                    >
                      <CheckBoxRow
                        id={`chk-${boss.id}`}
                        checked={Boolean(legacyChecked[boss.id])}
                        onToggle={() => toggleLegacyBoss(boss.id)}
                        label={`#${boss.bestiaryNo} ${boss.name}`}
                        badge={
                          <span className="inline-flex flex-wrap items-center gap-1.5">
                            <span className={`ff-pill ${ELEMENT_PILL[activeDungeon.element]}`}>
                              HP {boss.hp}
                            </span>
                            <span className="rounded bg-blue-950/10 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-ink-muted dark:bg-white/10">
                              {boss.floorAndRule}
                            </span>
                          </span>
                        }
                      />

                      <div className="space-y-1.5 pl-1 text-xs leading-relaxed text-ink-secondary">
                        <p>
                          <strong className="text-ink">Stats:</strong> {boss.statsSummary}
                        </p>
                        <p>
                          <strong className="text-ink">Weakness:</strong> {boss.weaknesses} ·{' '}
                          <strong className="text-ink">Resists:</strong> {boss.resistances}
                        </p>
                        <p>
                          <strong className="text-ink">Attacks:</strong> {boss.signatureMoves}
                        </p>
                        <p>
                          <strong className="text-ink">How to Win:</strong> {boss.strategy}
                        </p>
                        <p className="rounded border ff-divider bg-[var(--bg-panel-muted)] px-2.5 py-1.5">
                          <strong className="text-gold">Drop:</strong> {boss.guaranteedDrop}
                          {boss.oneTimeChest && (
                            <>
                              {' '}· <strong className="text-ink">One-Time Chest:</strong> {boss.oneTimeChest}
                            </>
                          )}
                        </p>
                        {boss.sourceCaveat && (
                          <p className="text-[11px] italic text-ink-muted">{boss.sourceCaveat}</p>
                        )}
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* SUB-TAB 2: LABYRINTH OF TIME & 8 CHRONODIA VARIANTS */}
      {subTab === 'labyrinth-of-time' && (
        <div id="labyrinth-of-time" className="space-y-6 scroll-mt-24">
          {/* Unlock & Entry Card */}
          <section className="ff-window overflow-hidden">
            <div className="ff-window-header flex flex-wrap items-center justify-between gap-2 px-5 py-3.5">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-amber-300" aria-hidden="true" />
                <h2 className="font-display text-base font-bold text-white">
                  Labyrinth of Time — Unlock, Rules &amp; Seal System
                </h2>
              </div>
              <span className="ff-pill crystal-chaos">
                PSP · Delisted iOS / WP · JP 3DS Only (NOT GBA)
              </span>
            </div>

            <div className="space-y-4 p-4 sm:p-5">
              <div className="grid gap-3 md:grid-cols-2">
                <div className="ff-panel space-y-2 p-4 text-xs">
                  <h3 className="font-display text-sm font-bold text-ink">How to Unlock &amp; Enter</h3>
                  <p className="text-ink-secondary">
                    <strong className="text-ink">Requirement:</strong> {LABYRINTH_OF_TIME_OVERVIEW.unlockTrigger}
                  </p>
                  <ol className="list-decimal space-y-1 pl-4 text-ink-secondary">
                    {LABYRINTH_OF_TIME_OVERVIEW.portalSteps.map((step) => (
                      <li key={step} className="leading-relaxed">
                        {step}
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="ff-panel space-y-2 p-4 text-xs">
                  <h3 className="font-display text-sm font-bold text-ink">Saving &amp; Leaving Rules</h3>
                  <p className="leading-relaxed text-ink-secondary">
                    {LABYRINTH_OF_TIME_OVERVIEW.exitRules}
                  </p>
                  <h4 className="pt-1 font-display text-xs font-bold text-gold">
                    Completion &amp; Time Chamber Tips
                  </h4>
                  <ul className="list-disc space-y-1 pl-4 text-ink-secondary">
                    {LABYRINTH_OF_TIME_OVERVIEW.completionTips.map((tip) => (
                      <li key={tip} className="leading-relaxed">
                        {tip}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Mechanics Grid */}
              <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
                {LABYRINTH_MECHANICS_RULES.map((rule) => (
                  <article key={rule.id} className="ff-panel space-y-1.5 p-3.5 text-xs">
                    <h3 className="font-display text-sm font-bold text-ink">{rule.title}</h3>
                    <p className="leading-relaxed text-ink-secondary">{rule.detail}</p>
                  </article>
                ))}
              </div>

              {/* All 14 Sacrifice Options */}
              <div className="ff-panel space-y-2.5 p-4 text-xs">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-sm font-bold text-ink">
                    All 14 Ability Sacrifices (Light of Time Orb)
                  </h3>
                  <span className="font-mono text-[11px] text-ink-muted">
                    Restored automatically at the start of the next floor
                  </span>
                </div>
                <p className="text-ink-secondary">
                  Each challenge offers a subset of these 14 options. There is <strong>no</strong> equipment/armor sacrifice and <strong>no</strong> HP or MP halving sacrifice. Using weapons or armor from the Battle Item menu still casts their free spells even when Magic, Recovery items, or Attack items are sacrificed (though sacrificing or sealing the full Item command locks the Item menu completely)!
                </p>
                <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                  {LABYRINTH_SACRIFICE_OPTIONS.map((opt, idx) => (
                    <div
                      key={opt.name}
                      className="ff-panel-muted rounded border ff-divider px-2.5 py-1.5"
                    >
                      <span className="font-mono font-bold text-gold">{idx + 1}.</span>{' '}
                      <strong className="text-ink">{opt.name}</strong>
                      <span className="text-ink-secondary"> — {opt.note}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* All 8 Chronodia Variants */}
          <section className="ff-window overflow-hidden" aria-label="All 8 Chronodia variants">
            <div className="ff-window-header flex flex-wrap items-center justify-between gap-2 px-5 py-3.5">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-amber-300" aria-hidden="true" />
                <h2 className="font-display text-base font-bold text-white">
                  All 8 Chronodia Forms (Bestiary #196–#203) &amp; Seal Routes
                </h2>
              </div>
              <span className="font-mono text-xs text-amber-200">
                B = Blue Seal (in time) · R = Red Seal (after 0:00)
              </span>
            </div>

            <div className="space-y-4 p-4 sm:p-5">
              <p className="ff-panel-muted rounded-lg border ff-divider p-3 text-xs leading-relaxed text-ink-secondary">
                <strong className="text-ink">Shared Traits (All 8 Forms):</strong>{' '}
                {LABYRINTH_OF_TIME_OVERVIEW.universalChronodiaTraits}
              </p>

              <div className="grid gap-3 lg:grid-cols-2">
                {CHRONODIA_VARIANTS.map((variant) => (
                  <article
                    key={variant.id}
                    id={variant.id}
                    className={`ff-panel flex flex-col gap-2.5 p-4 scroll-mt-24 ${
                      highlightId === variant.id ? 'ff-target-highlight' : ''
                    }`}
                  >
                    <CheckBoxRow
                      id={`chk-${variant.id}`}
                      checked={Boolean(legacyChecked[variant.id])}
                      onToggle={() => toggleLegacyBoss(variant.id)}
                      label={`#${variant.bestiaryNo} ${variant.formLabel}`}
                      badge={
                        <span className="ff-pill crystal-chaos">HP {variant.hp}</span>
                      }
                    />

                    <div className="space-y-1.5 pl-1 text-xs leading-relaxed text-ink-secondary">
                      <p>
                        <strong className="text-ink">Form:</strong>{' '}
                        <SpoilerText
                          safeText={variant.attachmentsSafe}
                          spoilerText={variant.attachmentsSpoiler}
                          spoilerSafe={spoilerSafe}
                        />
                      </p>
                      <p>
                        <strong className="text-ink">Shortest Seal Path:</strong>{' '}
                        <span className="font-mono font-semibold text-gold">{variant.shortestRoute}</span>
                        {variant.classicRoute && (
                          <span className="ml-1.5 text-[11px] text-ink-muted">
                            (Classic path: <span className="font-mono">{variant.classicRoute}</span>)
                          </span>
                        )}
                      </p>
                      <p>
                        <strong className="text-ink">Stats:</strong> {variant.statsSummary}
                      </p>
                      <p>
                        <strong className="text-ink">Added Attacks:</strong> {variant.addedMoves}
                      </p>
                      <p className="rounded border ff-divider bg-[var(--bg-panel-muted)] px-2.5 py-1.5">
                        <strong className="text-gold">100% Drop — {variant.guaranteedDrop}:</strong>{' '}
                        {variant.dropStats}
                      </p>
                      {variant.sourceCaveat && (
                        <p className="text-[11px] italic text-ink-muted">{variant.sourceCaveat}</p>
                      )}
                    </div>
                  </article>
                ))}
              </div>

              {/* Complete Chronodia Battle Strategy */}
              <div className="ff-panel space-y-2 p-4 text-xs">
                <h3 className="flex items-center gap-2 font-display text-sm font-bold text-ink">
                  <ShieldAlert className="h-4 w-4 text-gold" aria-hidden="true" />
                  <span>Winning Strategy (Especially Complete Chronodia #203 · 42,000 HP)</span>
                </h3>
                <ol className="list-decimal space-y-1.5 pl-4 text-ink-secondary">
                  {LABYRINTH_OF_TIME_OVERVIEW.completeChronodiaStrategy.map((step) => (
                    <li key={step} className="leading-relaxed">
                      {step}
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </section>

          {/* All 30 Verified Puzzle / Trial Rooms */}
          <section className="ff-window overflow-hidden" aria-label="All 30 Labyrinth of Time puzzle rooms">
            <div className="ff-window-header flex flex-wrap items-center justify-between gap-3 px-5 py-3.5">
              <div>
                <h2 className="font-display text-base font-bold text-white">
                  All 30 Puzzle Rooms Across 6 Floor Types
                </h2>
                <p className="text-xs text-blue-100">
                  All 13 one-time chests live in Challenges #4, #16, #17, and #24.
                </p>
              </div>
              <button
                type="button"
                aria-expanded={effectiveTrialsOpen}
                aria-controls={effectiveTrialsOpen ? 'lot-trials-panel' : undefined}
                onClick={() => {
                  if (effectiveTrialsOpen) {
                    setTrialsOpen(false);
                    setSelectedFloorGroup('All');
                    setTrialQuery('');
                  } else {
                    setTrialsOpen(true);
                  }
                }}
                className="ff-rail-btn text-xs"
              >
                {effectiveTrialsOpen ? 'Hide 30 Puzzle Rooms ▲' : 'Show All 30 Puzzle Rooms ▼'}
              </button>
            </div>

            <div className="space-y-4 p-4 sm:p-5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <div className="relative flex-1">
                  <Search
                    className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-muted"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={trialQuery}
                    onChange={(e) => {
                      setTrialQuery(e.target.value);
                      if (e.target.value.trim()) setTrialsOpen(true);
                    }}
                    placeholder="Filter 30 puzzle rooms by name, tip, or chest (e.g. Trial by Fire, Slay or Be Slain, Warmech)..."
                    aria-label="Filter 30 Labyrinth of Time puzzle rooms"
                    className="ff-input w-full py-1.5 pl-8 pr-3 text-xs"
                  />
                </div>
                <select
                  value={selectedFloorGroup}
                  onChange={(e) => {
                    const next = e.target.value as 'All' | LabyrinthFloorGroup;
                    setSelectedFloorGroup(next);
                    if (next !== 'All') setTrialsOpen(true);
                  }}
                  aria-label="Filter puzzle rooms by floor type"
                  className="ff-select px-3 py-1.5 text-xs sm:w-52"
                >
                  <option value="All">All 6 Floor Types (30)</option>
                  {LABYRINTH_FLOOR_GROUPS.map((grp) => (
                    <option key={grp} value={grp}>
                      {grp}
                    </option>
                  ))}
                </select>
              </div>

              {effectiveTrialsOpen ? (
                <div id="lot-trials-panel">
                  {filteredTrials.length === 0 ? (
                    <p className="py-4 text-center text-xs text-ink-muted">
                      No puzzle rooms matched that filter. Clear the search box or pick &ldquo;All 6 Floor Types&rdquo;.
                    </p>
                  ) : (
                    <div className="grid gap-2.5 md:grid-cols-2">
                      {filteredTrials.map((trial) => (
                        <article
                          key={trial.id}
                          id={trial.id}
                          className={`ff-panel space-y-1.5 p-3.5 text-xs scroll-mt-24 ${
                            highlightId === trial.id ? 'ff-target-highlight' : ''
                          }`}
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <h3 className="font-display text-sm font-bold text-ink">
                              #{trial.number} {trial.name}
                            </h3>
                            <span className="font-mono text-[11px] text-gold">
                              {trial.floorGroup} · Max {trial.maxSacrifices} {trial.maxSacrifices === 1 ? 'sacrifice' : 'sacrifices'}
                            </span>
                          </div>
                          <p className="leading-relaxed text-ink-secondary">{trial.tip}</p>
                          {trial.oneTimeChests && (
                            <p className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                              One-Time Chests: {trial.oneTimeChests}
                            </p>
                          )}
                          {trial.warning && (
                            <p className="rounded border border-amber-500/40 bg-amber-500/10 px-2 py-1 text-[11px] text-ink">
                              <strong>Watch Out:</strong> {trial.warning}
                            </p>
                          )}
                        </article>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <p className="text-xs text-ink-muted">
                  Click <strong>Show All 30 Puzzle Rooms</strong> or type a room name above to look up quick tips, warnings, and one-time chests while playing.
                </p>
              )}
            </div>
          </section>
        </div>
      )}

      {/* SUB-TAB 3: EXCLUSIVE LEGACY GEAR & DROPS LOOKUP */}
      {subTab === 'legacy-gear' && (
        <section id="legacy-gear" className="ff-window overflow-hidden scroll-mt-24">
          <div className="ff-window-header flex flex-wrap items-center justify-between gap-2 px-5 py-3.5">
            <div>
              <h2 className="font-display text-base font-bold text-white">
                Exclusive Legacy Edition Weapons &amp; Armor ({filteredGear.length} Shown)
              </h2>
              <p className="text-xs text-blue-100">
                Every standout Soul of Chaos &amp; Labyrinth of Time reward with verified jobs, stats, and free spell casts.
              </p>
            </div>
          </div>

          <div className="space-y-4 p-4 sm:p-5">
            <div className="flex flex-col gap-3 md:flex-row md:items-center">
              <div className="relative flex-1">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-muted"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={gearQuery}
                  onChange={(e) => setGearQuery(e.target.value)}
                  placeholder="Filter legacy gear by name, spell cast, job, or dungeon (e.g. Ultima Weapon, Maximillian, Ribbon, Flare)..."
                  aria-label="Filter exclusive legacy gear"
                  className="ff-input w-full py-1.5 pl-8 pr-3 text-xs"
                />
              </div>

              <div className="flex flex-wrap gap-2">
                <select
                  value={gearSource}
                  onChange={(e) => setGearSource(e.target.value as 'All' | LegacyGearSource)}
                  aria-label="Filter legacy gear by dungeon source"
                  className="ff-select px-3 py-1.5 text-xs"
                >
                  {GEAR_SOURCES.map((src) => (
                    <option key={src} value={src}>
                      {src === 'All' ? 'All 5 Bonus Dungeons' : src}
                    </option>
                  ))}
                </select>
                <select
                  value={gearKind}
                  onChange={(e) => setGearKind(e.target.value as 'All' | LegacyGearKind)}
                  aria-label="Filter legacy gear by equipment slot"
                  className="ff-select px-3 py-1.5 text-xs"
                >
                  {GEAR_KINDS.map((k) => (
                    <option key={k} value={k}>
                      {k === 'All' ? 'All Equipment Types' : k}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {filteredGear.length === 0 ? (
              <p className="py-6 text-center text-xs text-ink-muted">
                No legacy gear matched that filter. Reset the dropdowns or clear the search box.
              </p>
            ) : (
              <div className="grid gap-3 md:grid-cols-2">
                {filteredGear.map((item) => (
                  <article
                    key={item.id}
                    id={item.id}
                    className={`ff-panel space-y-1.5 p-3.5 text-xs scroll-mt-24 ${
                      highlightId === item.id ? 'ff-target-highlight' : ''
                    }`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <h3 className="font-display text-sm font-bold text-ink">{item.name}</h3>
                      <span className="inline-flex flex-wrap items-center gap-1">
                        <span className="rounded bg-blue-950/10 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-ink-muted dark:bg-white/10">
                          {item.kind}
                        </span>
                        <span className="font-mono text-[10px] font-semibold text-gold">
                          {item.source}
                        </span>
                      </span>
                    </div>
                    <p className="text-[11px] font-semibold text-ink-muted">{item.editionAvailability}</p>
                    <p className="leading-relaxed text-ink-secondary">
                      <strong className="text-ink">Stats &amp; Effect:</strong> {item.statsAndEffect}
                    </p>
                    <p className="leading-relaxed text-ink-secondary">
                      <strong className="text-ink">Jobs:</strong> {item.eligibleClasses}
                    </p>
                    <p className="leading-relaxed text-ink-secondary">
                      <strong className="text-ink">How to Get:</strong> {item.acquisition}
                    </p>
                    {item.caveat && (
                      <p className="rounded border border-amber-500/40 bg-amber-500/10 px-2 py-1 text-[11px] text-ink">
                        <strong>Note:</strong> {item.caveat}
                      </p>
                    )}
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  );
}
