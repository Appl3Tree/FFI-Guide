import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Award, Layers, Trophy } from 'lucide-react';
import { ACHIEVEMENTS, EDITION_DELTAS } from '../../data/achievementsAndEditions';
import type { AchievementEntry, GuidePlatform } from '../../types/guide';
import { CheckBoxRow } from '../ui/CheckBoxRow';
import { RecoveryBadge } from '../ui/RecoveryBadge';

interface AchievementsViewProps {
  checked: Record<string, boolean>;
  platform: GuidePlatform;
  highlightId?: string | null;
  highlightNonce?: number;
  onToggleChecked: (id: string, value?: boolean) => void;
  onChangePlatform: (platform: GuidePlatform) => void;
  onJumpToStep: (stepId: string) => void;
  onOpenLegacyBonus?: (targetId?: string) => void;
}

type StorefrontMode = 'ps-steam' | 'xbox';

const GRADE_STYLES: Record<AchievementEntry['trophyGrade'], string> = {
  Platinum: 'crystal-water',
  Gold: 'recovery-prep',
  Silver: 'crystal-prelude',
  Bronze: 'recovery-always',
};

const CATEGORY_LABELS: Record<AchievementEntry['category'], string> = {
  story: 'Story',
  collectible: 'Collectible',
  bestiary: 'Bestiary',
  mastery: 'Mastery',
  minigame: 'Minigame',
};

export function AchievementsView({
  checked,
  platform,
  highlightId,
  highlightNonce = 0,
  onToggleChecked,
  onChangePlatform,
  onJumpToStep,
  onOpenLegacyBonus,
}: AchievementsViewProps) {
  const [storefront, setStorefront] = useState<StorefrontMode>('ps-steam');
  const [category, setCategory] = useState<'all' | AchievementEntry['category']>('all');
  const [remainingOnly, setRemainingOnly] = useState(false);

  useEffect(() => {
    if (!highlightId) return;
    const targetAch = ACHIEVEMENTS.find((a) => a.id === highlightId);
    if (targetAch && !targetAch.xboxIncluded) {
      setStorefront('ps-steam');
    }
    setCategory('all');
    setRemainingOnly(false);
    const timerId = window.setTimeout(() => {
      document.getElementById(highlightId)?.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
    }, 40);
    return () => window.clearTimeout(timerId);
  }, [highlightId, highlightNonce]);

  const scopedAchievements = useMemo(
    () =>
      storefront === 'xbox'
        ? ACHIEVEMENTS.filter((a) => a.xboxIncluded)
        : ACHIEVEMENTS,
    [storefront],
  );

  const summary = useMemo(() => {
    const done = scopedAchievements.filter((a) => Boolean(checked[a.id])).length;
    const total = scopedAchievements.length;
    const byGrade = {
      Platinum: scopedAchievements.filter((a) => a.trophyGrade === 'Platinum').length,
      Gold: scopedAchievements.filter((a) => a.trophyGrade === 'Gold').length,
      Silver: scopedAchievements.filter((a) => a.trophyGrade === 'Silver').length,
      Bronze: scopedAchievements.filter((a) => a.trophyGrade === 'Bronze').length,
    };
    return {
      done,
      total,
      percent: Math.round((done / Math.max(total, 1)) * 100),
      byGrade,
    };
  }, [scopedAchievements, checked]);

  const visibleAchievements = useMemo(() => {
    return scopedAchievements.filter((ach) => {
      if (category !== 'all' && ach.category !== category) return false;
      if (remainingOnly && checked[ach.id]) return false;
      return true;
    });
  }, [scopedAchievements, category, remainingOnly, checked]);

  return (
    <div className="space-y-6">
      {/* Header & Progress */}
      <section className="ff-window overflow-hidden">
        <div className="ff-window-header flex flex-wrap items-center justify-between gap-3 px-5 py-4">
          <div className="space-y-1">
            <h1 className="font-display text-xl font-bold text-white sm:text-2xl">
              Achievements, Trophies &amp; Edition Differences
            </h1>
            <p className="text-xs text-blue-100 sm:text-sm">
              Complete 24 Pixel Remaster achievements (23 on Xbox omitting Platinum) plus verified GBA / PSP edition deltas.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Achievement storefront">
            <button
              type="button"
              aria-pressed={storefront === 'ps-steam'}
              onClick={() => setStorefront('ps-steam')}
              className={`ff-rail-btn text-xs ${storefront === 'ps-steam' ? 'ff-rail-btn-active' : ''}`}
            >
              PS4 / Steam (24)
            </button>
            <button
              type="button"
              aria-pressed={storefront === 'xbox'}
              onClick={() => setStorefront('xbox')}
              className={`ff-rail-btn text-xs ${storefront === 'xbox' ? 'ff-rail-btn-active' : ''}`}
            >
              Xbox (23)
            </button>
          </div>
        </div>

        <div className="space-y-4 p-4 sm:p-5">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="flex items-center gap-1.5 font-semibold text-ink-secondary">
                <Trophy className="h-4 w-4 text-gold" aria-hidden="true" />
                <span>
                  {storefront === 'xbox' ? 'Xbox Achievements' : 'PlayStation / Steam Trophies'}
                </span>
              </span>
              <span className="font-mono font-bold text-ink">
                {summary.done} / {summary.total} ({summary.percent}%)
              </span>
            </div>
            <progress
              className="ff-progress ff-progress-gold"
              value={summary.done}
              max={Math.max(summary.total, 1)}
              aria-label="Achievements unlocked"
            />
            <div className="flex flex-wrap gap-2 pt-1 font-mono text-[11px] text-ink-muted">
              {summary.byGrade.Platinum > 0 && <span>Platinum: {summary.byGrade.Platinum}</span>}
              <span>Gold: {summary.byGrade.Gold}</span>
              <span>Silver: {summary.byGrade.Silver}</span>
              <span>Bronze: {summary.byGrade.Bronze}</span>
              <span>· Nintendo Switch has no system trophies; use this checklist directly.</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t ff-divider pt-3">
            <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter achievements by category">
              {(['all', 'story', 'collectible', 'bestiary', 'mastery', 'minigame'] as const).map(
                (cat) => (
                  <button
                    key={cat}
                    type="button"
                    aria-pressed={category === cat}
                    onClick={() => setCategory(cat)}
                    className={`ff-btn px-2.5 py-1 text-xs ${category === cat ? 'ff-btn-navy' : ''}`}
                  >
                    {cat === 'all' ? 'All Categories' : CATEGORY_LABELS[cat]}
                  </button>
                ),
              )}
            </div>

            <button
              type="button"
              aria-pressed={remainingOnly}
              onClick={() => setRemainingOnly((prev) => !prev)}
              className={`ff-btn px-2.5 py-1 text-xs ${remainingOnly ? 'ff-btn-primary' : ''}`}
            >
              <span>Remaining Only</span>
            </button>
          </div>
        </div>
      </section>

      {/* Achievement List */}
      <section className="grid gap-3 md:grid-cols-2" aria-label="Achievements list">
        {visibleAchievements.map((ach) => (
          <article
            key={ach.id}
            id={ach.id}
            className={`ff-window flex flex-col gap-2.5 p-4 scroll-mt-24 ${
              highlightId === ach.id ? 'ff-target-highlight' : ''
            }`}
          >
            <CheckBoxRow
              id={`chk-${ach.id}`}
              checked={Boolean(checked[ach.id])}
              onToggle={() => onToggleChecked(ach.id)}
              label={ach.name}
              badge={
                <span className="inline-flex flex-wrap items-center gap-1.5">
                  <span className={`ff-pill ${GRADE_STYLES[ach.trophyGrade]}`}>
                    <Award className="h-3 w-3" aria-hidden="true" />
                    <span>{ach.trophyGrade}</span>
                  </span>
                  <span className="rounded bg-blue-950/10 px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase text-ink-muted dark:bg-white/10">
                    {CATEGORY_LABELS[ach.category]}
                  </span>
                  {!ach.xboxIncluded && (
                    <span className="rounded border border-slate-500/40 px-1.5 py-0.5 text-[10px] font-semibold text-ink-muted">
                      PS / Steam Only
                    </span>
                  )}
                </span>
              }
              subtitle={
                <span className="mt-1 block space-y-1">
                  <span className="block text-ink-secondary">{ach.condition}</span>
                  <span className="block text-ink-muted">{ach.tip}</span>
                </span>
              }
            />

            {ach.linkedStepId && (
              <div className="px-1">
                <button
                  type="button"
                  onClick={() => onJumpToStep(ach.linkedStepId!)}
                  className="ff-btn px-2.5 py-1 text-xs"
                >
                  <span>Jump to Walkthrough Step</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            )}
          </article>
        ))}
      </section>

      {/* Edition Delta Reference: Pixel Remaster vs. GBA Dawn of Souls / PSP 20th Anniversary */}
      <section className="ff-window overflow-hidden" aria-label="Edition differences reference">
        <div className="ff-window-header flex flex-wrap items-center justify-between gap-2 px-5 py-3.5">
          <div className="flex items-center gap-2">
            <Layers className="h-4 w-4 text-amber-300" aria-hidden="true" />
            <h2 className="font-display text-base font-bold text-white">
              Edition Differences: Pixel Remaster vs. GBA Dawn of Souls &amp; PSP 20th Anniversary
            </h2>
          </div>

          <div className="flex items-center gap-1.5" role="group" aria-label="Edition differences emphasis">
            <button
              type="button"
              aria-pressed={platform === 'pixel-remaster'}
              onClick={() => onChangePlatform('pixel-remaster')}
              className={`ff-rail-btn text-xs ${platform === 'pixel-remaster' ? 'ff-rail-btn-active' : ''}`}
            >
              Pixel Remaster Focus
            </button>
            <button
              type="button"
              aria-pressed={platform === 'gba-psp'}
              onClick={() => onChangePlatform('gba-psp')}
              className={`ff-rail-btn text-xs ${platform === 'gba-psp' ? 'ff-rail-btn-active' : ''}`}
            >
              Highlight GBA / PSP Notes
            </button>
          </div>
        </div>

        <div className="grid gap-3 p-4 md:grid-cols-2 sm:p-5">
          {EDITION_DELTAS.map((delta) => (
            <article
              key={delta.id}
              id={delta.id}
              className={`ff-panel space-y-2 p-4 scroll-mt-24 ${
                platform === 'gba-psp' ? 'border-purple-600/50 dark:border-purple-400/50' : ''
              } ${highlightId === delta.id ? 'ff-target-highlight' : ''}`}
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <h3 className="font-display text-sm font-bold text-ink">{delta.title}</h3>
                <RecoveryBadge status="gba-psp-bonus" compact />
              </div>
              <p className="font-mono text-[11px] font-semibold text-gold">
                {delta.editions} · Pixel Remaster: {delta.pixelRemasterStatus}
              </p>
              <p className="text-xs leading-relaxed text-ink-secondary">{delta.details}</p>
              {onOpenLegacyBonus &&
                (delta.id === 'delta-soul-of-chaos' || delta.id === 'delta-labyrinth-of-time') && (
                  <div className="pt-1">
                    <button
                      type="button"
                      onClick={() =>
                        onOpenLegacyBonus(
                          delta.id === 'delta-soul-of-chaos'
                            ? 'soul-of-chaos'
                            : 'labyrinth-of-time',
                        )
                      }
                      className="ff-btn ff-btn-navy px-3 py-1.5 text-xs"
                    >
                      <span>
                        {delta.id === 'delta-soul-of-chaos'
                          ? 'Open Full Soul of Chaos Guide (4 Dungeons)'
                          : 'Open Full Labyrinth of Time & Chronodia Guide'}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                )}
              {delta.comparisonTable && delta.comparisonTable.length > 0 && (
                <div className="w-full overflow-x-auto rounded border ff-divider pt-0.5">
                  <table className="w-full min-w-[360px] border-collapse text-left text-[11px]">
                    <thead>
                      <tr className="ff-panel-muted border-b ff-divider font-mono text-ink">
                        <th scope="col" className="px-2 py-1.5 font-bold">Tier / Action</th>
                        <th scope="col" className="px-2 py-1.5 font-bold">Legacy (GBA / PSP / NES)</th>
                        <th scope="col" className="px-2 py-1.5 font-bold">Pixel Remaster</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y ff-divider">
                      {delta.comparisonTable.map((row) => (
                        <tr key={`${delta.id}-row-${row.label}`}>
                          <th scope="row" className="px-2 py-1.5 font-semibold text-ink">
                            {row.label}
                          </th>
                          <td className="px-2 py-1.5 text-ink-secondary">{row.legacyValue}</td>
                          <td className="px-2 py-1.5 font-mono font-semibold text-gold">
                            {row.pixelRemasterValue}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
