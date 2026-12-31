import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Compass,
  Focus,
  Package,
  ShieldAlert,
  Sparkles,
  Sun,
  Trophy,
} from 'lucide-react';
import { ACHIEVEMENT_BY_ID } from '../../data/achievementsAndEditions';
import { BESTIARY_BY_NO } from '../../data/bestiary';
import { CHEST_LOCATION_BY_ID, JOB_CLASSES } from '../../data/equipmentAndChests';
import { SPELL_BY_ID } from '../../data/magicAndShops';
import { PLAYSTYLE_META, evaluateGate, getPlaystyleSummary } from '../../data/progressIds';
import { WALKTHROUGH_BY_ID, WALKTHROUGH_STEPS } from '../../data/walkthrough';
import type { UseWakeLockResult } from '../../hooks/useWakeLock';
import { resolveSpoilerText } from '../../lib/spoiler';
import type {
  ActiveView,
  GuidePlatform,
  PlaystyleMode,
  RoutePickupCheck,
  WalkthroughStep,
} from '../../types/guide';
import { BossQuickCardPanel } from '../ui/BossQuickCardPanel';
import { CheckBoxRow } from '../ui/CheckBoxRow';
import { InlineShopPanel } from '../ui/InlineShopPanel';
import { PreCutoffGateCard } from '../ui/PreCutoffGateCard';
import { RecoveryBadge } from '../ui/RecoveryBadge';
import { SpoilerText } from '../ui/SpoilerText';

interface WalkthroughViewProps {
  checked: Record<string, boolean>;
  playstyle: PlaystyleMode;
  focusMode: boolean;
  spoilerSafe: boolean;
  platform: GuidePlatform;
  highlightId?: string | null;
  highlightNonce?: number;
  keepAwake: boolean;
  wakeLock: UseWakeLockResult;
  focusedStepId: string | null;
  onToggleKeepAwake: () => void;
  onChangeFocusedStepId: (stepId: string) => void;
  onToggleChecked: (id: string, value?: boolean) => void;
  onToggleFocusMode: () => void;
  onNavigate: (view: ActiveView, targetId?: string) => void;
}

const CRYSTAL_LABELS: Record<WalkthroughStep['crystalTag'], { label: string; className: string }> = {
  prelude: { label: 'Prelude', className: 'crystal-prelude' },
  earth: { label: 'Earth Crystal', className: 'crystal-earth' },
  fire: { label: 'Fire Crystal', className: 'crystal-fire' },
  water: { label: 'Water Crystal', className: 'crystal-water' },
  wind: { label: 'Wind Crystal', className: 'crystal-wind' },
  chaos: { label: 'Chaos Finale', className: 'crystal-chaos' },
};

const PICKUP_CATEGORY_LABELS: Record<RoutePickupCheck['category'], string> = {
  'chest-sweep': 'Chest Sweep',
  'key-item': 'Key Item',
  'spell-gear': 'Spell Gear',
  'rare-spawn': 'Rare Spawn',
  minigame: 'Minigame',
};

const CLASS_CHANGE_STEP_ORDER = WALKTHROUGH_BY_ID['step-12-citadel-bahamut'].order;

const STARTER_SPELL_CLASSES: ReadonlyMap<string, string> = (() => {
  const bySpell = new Map<string, string>();
  for (const job of JOB_CLASSES) {
    for (const tier of job.spellAccessMatrix.tiers) {
      for (const spellName of tier.baseSpells) {
        const key = `${tier.school}:${tier.level}:${spellName}`;
        const previous = bySpell.get(key);
        bySpell.set(key, previous ? `${previous}, ${job.starterName}` : job.starterName);
      }
    }
  }
  return bySpell;
})();

export function WalkthroughView({
  checked,
  playstyle,
  focusMode,
  spoilerSafe,
  platform,
  highlightId,
  highlightNonce = 0,
  keepAwake,
  wakeLock,
  focusedStepId,
  onToggleKeepAwake,
  onChangeFocusedStepId,
  onToggleChecked,
  onToggleFocusMode,
  onNavigate,
}: WalkthroughViewProps) {
  const [actFilter, setActFilter] = useState<'all' | 1 | 2 | 3 | 4>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'remaining' | 'done'>('all');
  const [gateBlockMessage, setGateBlockMessage] = useState<string | null>(null);
  const jumpTimerRef = useRef<number | null>(null);
  const focusModeRef = useRef(focusMode);
  focusModeRef.current = focusMode;

  const orderedSteps = useMemo(
    () => [...WALKTHROUGH_STEPS].sort((a, b) => a.order - b.order),
    [],
  );

  const nextUncheckedIndex = useMemo(() => {
    const idx = orderedSteps.findIndex((s) => !checked[s.checkId]);
    return idx === -1 ? Math.max(orderedSteps.length - 1, 0) : idx;
  }, [orderedSteps, checked]);

  const effectiveFocusedStepId =
    focusedStepId ?? orderedSteps[nextUncheckedIndex]?.id ?? orderedSteps[0]?.id ?? '';

  useEffect(() => {
    return () => {
      if (jumpTimerRef.current !== null) {
        window.clearTimeout(jumpTimerRef.current);
      }
    };
  }, []);

  // Follow external jumps (from Hub schematic, Command Palette, Achievements, etc.)
  useEffect(() => {
    if (!highlightId) return;
    const matched = orderedSteps.find((s) => s.id === highlightId || s.checkId === highlightId);
    if (!matched) return;
    onChangeFocusedStepId(matched.id);
    if (!focusModeRef.current) {
      setActFilter('all');
      setStatusFilter('all');
    }
    const timerId = window.setTimeout(() => {
      document.getElementById(`step-${matched.id}`)?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }, 40);
    return () => window.clearTimeout(timerId);
  }, [highlightId, highlightNonce, orderedSteps, onChangeFocusedStepId]);

  useEffect(() => {
    setGateBlockMessage(null);
  }, [effectiveFocusedStepId, playstyle, checked]);

  const focusedIndex = useMemo(() => {
    const idx = orderedSteps.findIndex((s) => s.id === effectiveFocusedStepId);
    return idx === -1 ? nextUncheckedIndex : idx;
  }, [orderedSteps, effectiveFocusedStepId, nextUncheckedIndex]);

  const focusedStep = orderedSteps[focusedIndex];

  const playstyleSummary = useMemo(
    () => getPlaystyleSummary(playstyle, checked),
    [playstyle, checked],
  );

  const completedStepCount = useMemo(
    () => orderedSteps.filter((s) => Boolean(checked[s.checkId])).length,
    [orderedSteps, checked],
  );

  const nextOpenGate = useMemo(() => {
    for (const step of orderedSteps) {
      if (!step.gate) continue;
      const result = evaluateGate(step.gate, playstyle, checked);
      if (result.remainingIds.length > 0) {
        return { step, gate: step.gate, remaining: result.remainingIds.length };
      }
    }
    return null;
  }, [orderedSteps, playstyle, checked]);

  const visibleSteps = useMemo(() => {
    if (focusMode && focusedStep) {
      return [focusedStep];
    }
    return orderedSteps.filter((step) => {
      if (actFilter !== 'all' && step.act !== actFilter) return false;
      const done = Boolean(checked[step.checkId]);
      if (statusFilter === 'remaining' && done) return false;
      if (statusFilter === 'done' && !done) return false;
      return true;
    });
  }, [focusMode, focusedStep, orderedSteps, actFilter, statusFilter, checked]);

  function jumpToStep(stepId: string) {
    onChangeFocusedStepId(stepId);
    if (!focusMode) {
      setActFilter('all');
      setStatusFilter('all');
      if (jumpTimerRef.current !== null) {
        window.clearTimeout(jumpTimerRef.current);
      }
      jumpTimerRef.current = window.setTimeout(() => {
        jumpTimerRef.current = null;
        document.getElementById(`step-${stepId}`)?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      }, 30);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function handleCompleteAndAdvance(step: WalkthroughStep) {
    if (step.gate) {
      const gateEval = evaluateGate(step.gate, playstyle, checked);
      if (!gateEval.isSafe) {
        setGateBlockMessage(
          `Resolve ${gateEval.remainingIds.length} remaining gate item${gateEval.remainingIds.length === 1 ? '' : 's'} in "${step.gate.title}" before completing and advancing.`,
        );
        document.getElementById(`gate-${step.gate.id}`)?.scrollIntoView({
          behavior: 'smooth',
          block: 'center',
        });
        return;
      }
    }
    setGateBlockMessage(null);
    if (!checked[step.checkId]) {
      onToggleChecked(step.checkId, true);
    }
    const next = orderedSteps[focusedIndex + 1];
    if (next) {
      onChangeFocusedStepId(next.id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  return (
    <div className="space-y-5">
      {/* Companion Control Bar */}
      <section className="ff-window overflow-hidden">
        <div className="ff-window-header flex flex-wrap items-center justify-between gap-3 px-5 py-4">
          <div className="space-y-1">
            <h1 className="font-display text-xl font-bold text-white sm:text-2xl">
              Chronological 100% Walkthrough
            </h1>
            <p className="text-xs text-blue-100 sm:text-sm">
              18 verified stops · 249 Pixel Remaster chests · inline boss cards, town shops, and live prep gates.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                if (!focusMode && !focusedStepId && orderedSteps[nextUncheckedIndex]) {
                  onChangeFocusedStepId(orderedSteps[nextUncheckedIndex].id);
                }
                onToggleFocusMode();
              }}
              aria-pressed={focusMode}
              className={`ff-rail-btn ${focusMode ? 'ff-rail-btn-active' : ''}`}
            >
              <Focus className="h-4 w-4" aria-hidden="true" />
              <span>{focusMode ? 'Focus Mode: ON' : 'Focus Mode'}</span>
            </button>

            <button
              type="button"
              onClick={onToggleKeepAwake}
              disabled={!wakeLock.supported && !keepAwake}
              aria-pressed={keepAwake}
              className={`ff-rail-btn ${wakeLock.status === 'active' ? 'ff-rail-btn-active' : ''}`}
              title={
                !wakeLock.supported
                  ? 'Screen Wake Lock is not supported in this browser'
                  : wakeLock.status === 'error' && wakeLock.error
                    ? wakeLock.error
                    : 'Keep your device screen awake while playing'
              }
            >
              <Sun className="h-4 w-4" aria-hidden="true" />
              <span>
                {!wakeLock.supported
                  ? 'Awake Unsupported'
                  : wakeLock.status === 'active'
                    ? 'Screen Awake: ON'
                    : keepAwake && wakeLock.status === 'error'
                      ? 'Awake Unavailable'
                      : 'Keep Screen Awake'}
              </span>
            </button>
          </div>
        </div>

        {/* Progress & Next Gate Strip */}
        <div className="space-y-3 p-4 sm:p-5">
          {keepAwake && wakeLock.status === 'error' && wakeLock.error && (
            <p
              role="status"
              className="rounded-md border border-amber-600/50 bg-amber-500/15 px-3 py-2 text-xs font-medium text-ink dark:border-amber-300/50 dark:text-amber-100"
            >
              {wakeLock.error}
            </p>
          )}
          <div className="grid gap-3 md:grid-cols-2">
            <div className="ff-panel space-y-1.5 p-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-ink-secondary">
                  {PLAYSTYLE_META[playstyle].shortLabel} Progress
                </span>
                <span className="font-mono font-bold text-ink">
                  {playstyleSummary.done} / {playstyleSummary.total} ({playstyleSummary.percent}%)
                </span>
              </div>
              <progress
                className="ff-progress ff-progress-gold"
                value={playstyleSummary.done}
                max={Math.max(playstyleSummary.total, 1)}
                aria-label="Active playstyle completion progress"
              />
              <p className="font-mono text-[11px] text-ink-muted">
                Walkthrough Stops: {completedStepCount} / {orderedSteps.length} cleared
              </p>
            </div>

            {nextOpenGate ? (
              <div className="ff-gate-pending flex flex-wrap items-center justify-between gap-2 rounded-md p-3">
                <div className="min-w-0 flex-1 space-y-0.5">
                  <p className="flex items-center gap-1.5 text-xs font-bold text-ink">
                    <ShieldAlert className="h-4 w-4 shrink-0 text-amber-700 dark:text-amber-300" aria-hidden="true" />
                    <span>Next Preparation Gate · {nextOpenGate.remaining} Remaining</span>
                  </p>
                  <p className="truncate text-xs text-ink-secondary">
                    Step #{String(nextOpenGate.step.order).padStart(2, '0')}: {nextOpenGate.gate.title}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => jumpToStep(nextOpenGate.step.id)}
                  className="ff-btn ff-btn-primary px-3 py-1.5 text-xs"
                >
                  <span>Jump to Gate</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            ) : (
              <div className="ff-gate-safe flex items-center justify-between gap-2 rounded-md p-3">
                <div className="space-y-0.5">
                  <p className="flex items-center gap-1.5 text-xs font-bold text-ink">
                    <CheckCircle2 className="h-4 w-4 text-emerald-700 dark:text-emerald-300" aria-hidden="true" />
                    <span>All Preparation Gates Cleared</span>
                  </p>
                  <p className="text-xs text-ink-secondary">
                    You’ve finished every preparation checklist for this playstyle.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Filters (Full Mode) or Step Navigator (Focus Mode) */}
          {focusMode && focusedStep ? (
            <div className="ff-panel-muted flex flex-wrap items-center justify-between gap-3 p-3">
              <div className="flex flex-wrap items-center gap-2">
                <label htmlFor="focus-step-select" className="text-xs font-semibold text-ink-muted">
                  Current Stop:
                </label>
                <select
                  id="focus-step-select"
                  value={focusedStep.id}
                  onChange={(e) => onChangeFocusedStepId(e.target.value)}
                  className="ff-select max-w-xs text-xs sm:max-w-md"
                >
                  {orderedSteps.map((s) => (
                    <option key={s.id} value={s.id}>
                      #{String(s.order).padStart(2, '0')} {checked[s.checkId] ? '[Done] ' : ''}
                      {spoilerSafe ? s.title : s.spoilerTitle ?? s.title}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={focusedIndex <= 0}
                  onClick={() => {
                    const prev = orderedSteps[focusedIndex - 1];
                    if (prev) onChangeFocusedStepId(prev.id);
                  }}
                  className="ff-btn px-3 py-2 text-xs"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Prev</span>
                </button>
                <button
                  type="button"
                  disabled={focusedIndex >= orderedSteps.length - 1}
                  onClick={() => {
                    const next = orderedSteps[focusedIndex + 1];
                    if (next) onChangeFocusedStepId(next.id);
                  }}
                  className="ff-btn px-3 py-2 text-xs"
                >
                  <span>Preview Next</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => handleCompleteAndAdvance(focusedStep)}
                  className="ff-btn ff-btn-emerald px-3.5 py-2 text-xs"
                >
                  <span>
                    {focusedIndex < orderedSteps.length - 1
                      ? 'Complete Step & Advance'
                      : 'Complete Final Step'}
                  </span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              {gateBlockMessage && (
                <p
                  role="alert"
                  className="w-full rounded border border-amber-400/60 bg-amber-500/15 px-3 py-2 text-xs font-semibold text-amber-950 dark:text-amber-200"
                >
                  {gateBlockMessage}
                </p>
              )}
            </div>
          ) : (
            <div className="flex flex-wrap items-center justify-between gap-2 border-t ff-divider pt-3">
              <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by Act">
                {(['all', 1, 2, 3, 4] as const).map((act) => (
                  <button
                    key={String(act)}
                    type="button"
                    aria-pressed={actFilter === act}
                    onClick={() => setActFilter(act)}
                    className={`ff-btn px-2.5 py-1 text-xs ${actFilter === act ? 'ff-btn-navy' : ''}`}
                  >
                    {act === 'all' ? 'All Acts' : `Act ${act}`}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by completion status">
                {(['all', 'remaining', 'done'] as const).map((st) => (
                  <button
                    key={st}
                    type="button"
                    aria-pressed={statusFilter === st}
                    onClick={() => setStatusFilter(st)}
                    className={`ff-btn px-2.5 py-1 text-xs ${statusFilter === st ? 'ff-btn-primary' : ''}`}
                  >
                    {st === 'all' ? 'All' : st === 'remaining' ? 'Remaining' : 'Completed'}
                  </button>
                ))}
                {orderedSteps[nextUncheckedIndex] && (
                  <button
                    type="button"
                    onClick={() => jumpToStep(orderedSteps[nextUncheckedIndex].id)}
                    className="ff-btn px-2.5 py-1 text-xs"
                  >
                    <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Next Step</span>
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Step Cards */}
      {visibleSteps.length === 0 ? (
        <section className="ff-window p-8 text-center">
          <p className="font-display text-base font-bold text-ink">
            No walkthrough stops match the active filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setActFilter('all');
              setStatusFilter('all');
            }}
            className="ff-btn ff-btn-primary mt-3"
          >
            Show All 18 Stops
          </button>
        </section>
      ) : (
        <div className="space-y-5">
          {visibleSteps.map((step) => {
            const stepDone = Boolean(checked[step.checkId]);
            const crystal = CRYSTAL_LABELS[step.crystalTag];
            const showPromotedClasses = step.order >= CLASS_CHANGE_STEP_ORDER;
            const linkedMonsters = (step.linkedBestiaryNos ?? [])
              .map((no) => BESTIARY_BY_NO[no])
              .filter((m): m is NonNullable<typeof m> => Boolean(m));
            const linkedSpells = (step.linkedSpellIds ?? [])
              .map((id) => SPELL_BY_ID[id])
              .filter((s): s is NonNullable<typeof s> => Boolean(s));
            const linkedChestLocs = (step.linkedChestLocationIds ?? [])
              .map((id) => CHEST_LOCATION_BY_ID[id])
              .filter((c): c is NonNullable<typeof c> => Boolean(c));
            const linkedAchievements = (step.linkedAchievementIds ?? [])
              .map((id) => ACHIEVEMENT_BY_ID[id])
              .filter((a): a is NonNullable<typeof a> => Boolean(a));

            return (
              <article
                key={step.id}
                id={`step-${step.id}`}
                className={`ff-window overflow-hidden scroll-mt-24 ${
                  highlightId === step.id ? 'ff-target-highlight' : ''
                }`}
              >
                {/* Step Header */}
                <div className="ff-window-header flex flex-wrap items-start justify-between gap-3 px-4 py-3.5 sm:px-5">
                  <div className="min-w-0 flex-1 space-y-1.5">
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                      <span className="font-mono text-xs font-bold tracking-wide text-amber-300">
                        STEP {String(step.order).padStart(2, '0')} / {orderedSteps.length}
                      </span>
                      <span className={`ff-pill ${crystal.className}`}>
                        {step.crystalTag === 'chaos' && spoilerSafe ? 'Final Chapter' : crystal.label}
                      </span>
                      <span className="text-xs font-medium text-blue-100/85">
                        {step.actTitle}
                      </span>
                    </div>

                    <h2 className="font-display text-lg font-bold text-white sm:text-xl">
                      <SpoilerText
                        safeText={step.title}
                        spoilerText={step.spoilerTitle}
                        spoilerSafe={spoilerSafe}
                      />
                    </h2>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-blue-100">
                      <span>
                        <strong>Area:</strong> {step.location}
                      </span>
                      <span className="font-mono">
                        <strong>Recommended:</strong> {step.recommendedLevel}
                      </span>
                      <span className="font-mono text-amber-200">
                        <strong>Chests:</strong>{' '}
                        {step.chestDelta > 0 ? `+${step.chestDelta} · ` : ''}
                        {step.cumulativeChests}/249
                      </span>
                    </div>
                  </div>

                  <label className="ff-rail-btn cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={stepDone}
                      onChange={() => onToggleChecked(step.checkId)}
                      className="h-4 w-4 accent-emerald-400"
                    />
                    <span>{stepDone ? 'Step Cleared' : 'Mark Cleared'}</span>
                  </label>
                </div>

                {/* Step Body */}
                <div className="space-y-4 p-4 sm:p-5">
                  <p className="text-sm leading-relaxed text-ink-secondary">{step.summary}</p>

                  {/* Numbered Route Directions */}
                  <div className="ff-panel p-3.5">
                    <h3 className="font-display text-xs font-bold uppercase tracking-wider text-gold">
                      Route Directions
                    </h3>
                    <ol className="mt-2 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-ink">
                      {step.directions.map((line, i) => (
                        <li key={`${step.id}-dir-${i}`}>{line}</li>
                      ))}
                    </ol>
                  </div>

                  {/* Live Pre-Cutoff / Prep Gate */}
                  {step.gate && (
                    <div id={`gate-${step.gate.id}`} className="scroll-mt-24">
                      <PreCutoffGateCard
                        gate={step.gate}
                        playstyle={playstyle}
                        checked={checked}
                        onToggleChecked={(id) => onToggleChecked(id)}
                      />
                    </div>
                  )}

                  {/* Step Pickups & Key Sweeps */}
                  {step.pickupChecks.length > 0 && (
                    <div className="space-y-2">
                      <h3 className="font-display text-xs font-bold uppercase tracking-wider text-ink-muted">
                        Key Pickups, Sweeps &amp; Milestones ({step.pickupChecks.length})
                      </h3>
                      <div className="grid gap-2 sm:grid-cols-2">
                        {step.pickupChecks.map((pickup) => (
                          <CheckBoxRow
                            key={pickup.id}
                            id={`pickup-${pickup.id}`}
                            checked={Boolean(checked[pickup.id])}
                            onToggle={() => onToggleChecked(pickup.id)}
                            label={pickup.label}
                            monoTag={PICKUP_CATEGORY_LABELS[pickup.category]}
                            badge={<RecoveryBadge status={pickup.recovery} compact />}
                            subtitle={
                              <>
                                <span>{pickup.location}</span>
                                {pickup.note ? <span> — {pickup.note}</span> : null}
                              </>
                            }
                          />
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Compact Mid-Combat Boss Quick-Cards */}
                  {step.bossCards && step.bossCards.length > 0 && (
                    <div className="space-y-2.5">
                      <h3 className="font-display text-xs font-bold uppercase tracking-wider text-red-700 dark:text-red-300">
                        Boss Quick-Cards
                      </h3>
                      <div className="grid gap-3 lg:grid-cols-2">
                        {step.bossCards.map((boss) => (
                          <BossQuickCardPanel
                            key={boss.id}
                            boss={boss}
                            spoilerSafe={spoilerSafe}
                            onJumpToBestiary={(no) => onNavigate('bestiary', no)}
                          />
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Inline Town & Magic Shop Panel */}
                  {step.inlineShops && step.inlineShops.length > 0 && (
                    <InlineShopPanel
                      shops={step.inlineShops}
                      onJumpToTown={(town) => onNavigate('magic', town)}
                    />
                  )}

                  {/* Inline Collapsible Step Details */}
                  <div className="grid gap-2.5 md:grid-cols-2">
                    {linkedChestLocs.length > 0 && (
                      <details className="ff-details">
                        <summary>
                          <span className="flex items-center gap-2">
                            <Package className="h-4 w-4 text-gold" aria-hidden="true" />
                            <span>
                              Chest Sweeps (
                              {linkedChestLocs.filter((c) => Boolean(checked[c.id])).length}/
                              {linkedChestLocs.length} ·{' '}
                              {linkedChestLocs.reduce((acc, c) => acc + c.chestCount, 0)} Chests)
                            </span>
                          </span>
                          <ChevronDown className="ff-details-chevron h-4 w-4 shrink-0" aria-hidden="true" />
                        </summary>
                        <div className="space-y-2 p-3">
                          {linkedChestLocs.map((loc) => (
                            <CheckBoxRow
                              key={loc.id}
                              id={`inline-chest-${step.id}-${loc.id}`}
                              checked={Boolean(checked[loc.id])}
                              onToggle={() => onToggleChecked(loc.id)}
                              compact
                              monoTag={`${loc.chestCount} ${loc.chestCount === 1 ? 'chest' : 'chests'}${loc.mysticKeyCount > 0 ? ` · ${loc.mysticKeyCount} Key` : ''}`}
                              label={resolveSpoilerText(loc.name, loc.spoilerName, spoilerSafe, false)}
                              badge={<RecoveryBadge status={loc.recovery} compact />}
                              subtitle={
                                <>
                                  <span className="block text-ink-secondary">
                                    <strong>Notable:</strong> {loc.notableLoot.join(', ')}
                                  </span>
                                  <span className="block">{loc.notes}</span>
                                </>
                              }
                            />
                          ))}
                        </div>
                      </details>
                    )}

                    {linkedMonsters.length > 0 && (
                      <details className="ff-details">
                        <summary>
                          <span className="flex items-center gap-2">
                            <BookOpen className="h-4 w-4 text-gold" aria-hidden="true" />
                            <span>
                              Featured Area Bestiary (
                              {linkedMonsters.filter((m) => Boolean(checked[m.id])).length}/
                              {linkedMonsters.length})
                            </span>
                          </span>
                          <ChevronDown className="ff-details-chevron h-4 w-4 shrink-0" aria-hidden="true" />
                        </summary>
                        <div className="space-y-2 p-3">
                          {linkedMonsters.map((m) => (
                            <CheckBoxRow
                              key={m.id}
                              id={`inline-bestiary-${step.id}-${m.id}`}
                              checked={Boolean(checked[m.id])}
                              onToggle={() => onToggleChecked(m.id)}
                              compact
                              monoTag={`#${m.no}`}
                              label={
                                <SpoilerText
                                  safeText={m.name}
                                  spoilerText={m.spoilerName}
                                  spoilerSafe={spoilerSafe}
                                />
                              }
                              badge={
                                <span className="inline-flex flex-wrap items-center gap-1.5">
                                  {m.isBoss && (
                                    <span className="ff-pill crystal-fire">Boss</span>
                                  )}
                                  {m.isRare && (
                                    <span className="ff-pill recovery-prep">
                                      Rare{m.rareRate ? ` ${m.rareRate}` : ''}
                                    </span>
                                  )}
                                </span>
                              }
                              subtitle={
                                <span className="mt-1 block space-y-1">
                                  <span className="flex flex-wrap gap-x-2.5 gap-y-0.5 font-mono text-[11px] font-semibold text-ink">
                                    <span>HP {m.hp}</span>
                                    <span>EXP {m.exp.toLocaleString('en-US')}</span>
                                    <span>Gil {m.gil.toLocaleString('en-US')}</span>
                                    <span>ATK {m.attack}</span>
                                    <span>DEF {m.defense}</span>
                                  </span>
                                  <span className="block space-y-0.5 text-ink-secondary">
                                    <span className="block">
                                      <strong className="text-red-800 dark:text-red-300">
                                        Weaknesses:
                                      </strong>{' '}
                                      {m.weaknesses}
                                    </span>
                                    <span className="block">
                                      <strong className="text-sky-800 dark:text-sky-300">
                                        Elemental Resists:
                                      </strong>{' '}
                                      {m.elementalResistances}
                                    </span>
                                    <span className="block">
                                      <strong className="text-purple-800 dark:text-purple-300">
                                        Status Immunities:
                                      </strong>{' '}
                                      {m.statusImmunities}
                                    </span>
                                  </span>
                                  <span className="flex flex-wrap items-center gap-1 text-ink-secondary">
                                    <strong className="text-ink">Drops:</strong>
                                    {m.drops.length > 0 ? (
                                      m.drops.map((d) => (
                                        <span
                                          key={`${step.id}-${m.id}-drop-${d.item}`}
                                          className="rounded border border-amber-700/25 bg-amber-500/10 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-ink dark:border-amber-300/25 dark:bg-amber-400/10 dark:text-amber-100"
                                        >
                                          {`${d.item} (${d.rate})`}
                                        </span>
                                      ))
                                    ) : (
                                      <span className="text-ink-muted">None</span>
                                    )}
                                  </span>
                                  <span className="block text-ink-muted">{m.notes}</span>
                                </span>
                              }
                            />
                          ))}
                        </div>
                      </details>
                    )}

                    {linkedSpells.length > 0 && (
                      <details className="ff-details">
                        <summary>
                          <span className="flex items-center gap-2">
                            <Sparkles className="h-4 w-4 text-gold" aria-hidden="true" />
                            <span>
                              Key Spells Here (
                              {linkedSpells.filter((s) => Boolean(checked[s.id])).length}/
                              {linkedSpells.length})
                            </span>
                          </span>
                          <ChevronDown className="ff-details-chevron h-4 w-4 shrink-0" aria-hidden="true" />
                        </summary>
                        <div className="space-y-2 p-3">
                          {linkedSpells.map((spell) => (
                            <CheckBoxRow
                              key={spell.id}
                              id={`inline-spell-${step.id}-${spell.id}`}
                              checked={Boolean(checked[spell.id])}
                              onToggle={() => onToggleChecked(spell.id)}
                              compact
                              monoTag={`${spell.school === 'white' ? 'White' : 'Black'} · Lv. ${spell.level}`}
                              label={spell.name}
                              badge={
                                <span className="font-mono text-[11px] font-bold text-gold">
                                  {spell.cost.toLocaleString()} Gil
                                </span>
                              }
                              subtitle={
                                <>
                                  <span className="block text-ink-secondary">{spell.effect}</span>
                                  <span className="block">
                                    {spell.town} ·{' '}
                                    {showPromotedClasses
                                      ? spell.classes
                                      : STARTER_SPELL_CLASSES.get(`${spell.school}:${spell.level}:${spell.name}`)}
                                  </span>
                                </>
                              }
                            />
                          ))}
                        </div>
                      </details>
                    )}

                    {linkedAchievements.length > 0 && (
                      <details className="ff-details">
                        <summary>
                          <span className="flex items-center gap-2">
                            <Trophy className="h-4 w-4 text-gold" aria-hidden="true" />
                            <span>
                              Step Achievements (
                              {linkedAchievements.filter((a) => Boolean(checked[a.id])).length}/
                              {linkedAchievements.length})
                            </span>
                          </span>
                          <ChevronDown className="ff-details-chevron h-4 w-4 shrink-0" aria-hidden="true" />
                        </summary>
                        <div className="space-y-2 p-3">
                          {linkedAchievements.map((ach) => (
                            <CheckBoxRow
                              key={ach.id}
                              id={`inline-ach-${step.id}-${ach.id}`}
                              checked={Boolean(checked[ach.id])}
                              onToggle={() => onToggleChecked(ach.id)}
                              compact
                              monoTag={ach.trophyGrade}
                              label={ach.name}
                              subtitle={
                                <>
                                  <span className="block text-ink-secondary">{ach.condition}</span>
                                  <span className="block">{ach.tip}</span>
                                </>
                              }
                            />
                          ))}
                        </div>
                      </details>
                    )}
                  </div>

                  {/* Edition Note (GBA / PSP vs Pixel Remaster) */}
                  {step.editionNote && (
                    <div
                      className={`rounded-md border px-3 py-2 text-xs leading-relaxed ${
                        platform === 'gba-psp'
                          ? 'recovery-bonus'
                          : 'ff-panel-muted text-ink-secondary'
                      }`}
                    >
                      <strong className="text-ink">Edition Note (Pixel Remaster vs. GBA / PSP):</strong>{' '}
                      {step.editionNote}
                    </div>
                  )}

                  {/* Focus Mode Bottom Thumb-Friendly Nav */}
                  {focusMode && (
                    <div className="flex flex-wrap items-center justify-between gap-2 border-t ff-divider pt-4">
                      <button
                        type="button"
                        disabled={focusedIndex <= 0}
                        onClick={() => {
                          const prev = orderedSteps[focusedIndex - 1];
                          if (prev) {
                            onChangeFocusedStepId(prev.id);
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }
                        }}
                        className="ff-btn px-4 py-2.5 text-sm"
                      >
                        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                        <span>Previous Step</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleCompleteAndAdvance(step)}
                        className="ff-btn ff-btn-emerald px-5 py-2.5 text-sm"
                      >
                        <span>
                          {focusedIndex < orderedSteps.length - 1
                            ? 'Complete Step & Advance'
                            : 'Complete Finale'}
                        </span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
