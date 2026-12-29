import { BookOpen, Flame, Shield, Skull, Swords } from 'lucide-react';
import type { BossQuickCard } from '../../types/guide';
import { RecoveryBadge } from './RecoveryBadge';
import { SpoilerText } from './SpoilerText';

interface BossQuickCardPanelProps {
  boss: BossQuickCard;
  spoilerSafe: boolean;
  onJumpToBestiary?: (bestiaryNo: string) => void;
}

export function BossQuickCardPanel({
  boss,
  spoilerSafe,
  onJumpToBestiary,
}: BossQuickCardPanelProps) {
  return (
    <article className="ff-boss-card rounded-lg p-3.5 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-2 border-b border-red-600/25 pb-2.5 dark:border-red-300/25">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded bg-red-700 px-1.5 py-0.5 font-mono text-[11px] font-bold text-white dark:bg-red-500/30 dark:text-red-100">
              <Swords className="h-3 w-3" aria-hidden="true" />
              <span>BOSS #{boss.bestiaryNo}</span>
            </span>
            <h4 className="font-display text-base font-bold text-ink">
              <SpoilerText
                safeText={boss.name}
                spoilerText={boss.spoilerName}
                spoilerSafe={spoilerSafe}
              />
            </h4>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs font-bold text-red-800 dark:text-red-200">
              HP {boss.hp}
            </span>
            <RecoveryBadge status={boss.recovery} compact />
          </div>
        </div>

        {onJumpToBestiary && (
          <button
            type="button"
            onClick={() => onJumpToBestiary(boss.bestiaryNo)}
            className="ff-btn px-2.5 py-1 text-xs"
            title={`Inspect Bestiary entry #${boss.bestiaryNo}`}
          >
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Entry #{boss.bestiaryNo}</span>
          </button>
        )}
      </div>

      <dl className="mt-2.5 grid gap-2 text-xs sm:grid-cols-2">
        <div className="ff-panel p-2">
          <dt className="flex items-center gap-1 font-semibold uppercase tracking-wide text-ink-muted">
            <Flame className="h-3.5 w-3.5 text-amber-600 dark:text-amber-300" aria-hidden="true" />
            <span>Weaknesses</span>
          </dt>
          <dd className="mt-0.5 font-medium text-ink">{boss.weaknesses}</dd>
        </div>

        <div className="ff-panel p-2">
          <dt className="flex items-center gap-1 font-semibold uppercase tracking-wide text-ink-muted">
            <Shield className="h-3.5 w-3.5 text-sky-700 dark:text-sky-300" aria-hidden="true" />
            <span>Resistances</span>
          </dt>
          <dd className="mt-0.5 font-medium text-ink">{boss.resistances}</dd>
        </div>
      </dl>

      <div className="mt-2.5 space-y-2 text-xs">
        <div className="rounded-md border border-red-700/40 bg-red-700/10 p-2 dark:border-red-400/40 dark:bg-red-500/20">
          <p className="flex items-center gap-1.5 font-bold text-red-900 dark:text-red-100">
            <Skull className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Kill-Move Watch: {boss.killMoveWarning}</span>
          </p>
        </div>

        <p className="leading-relaxed text-ink-secondary">
          <strong className="text-ink">Key Prep:</strong> {boss.keyPrep}
        </p>
        <p className="leading-relaxed text-ink-secondary">
          <strong className="text-ink">Tactics:</strong> {boss.tactics}
        </p>

        {boss.aiBreakdown && boss.aiBreakdown.length > 0 && (
          <div className="ff-panel space-y-2 p-2.5">
            <p className="font-display text-xs font-bold text-ink">
              Pixel Remaster Random AI Roll Table
            </p>
            <div className="w-full overflow-x-auto">
              <table className="w-full min-w-[380px] border-collapse text-left text-[11px]">
                <thead>
                  <tr className="border-b ff-divider font-mono text-ink-muted">
                    <th scope="col" className="pb-1 pr-2 font-semibold">Action</th>
                    <th scope="col" className="pb-1 pr-2 font-semibold">PR Roll</th>
                    <th scope="col" className="pb-1 font-semibold">Notes</th>
                  </tr>
                </thead>
                <tbody className="divide-y ff-divider">
                  {boss.aiBreakdown.map((row) => (
                    <tr key={`${boss.id}-ai-${row.action}`}>
                      <th scope="row" className="py-1 pr-2 font-semibold text-ink">
                        {row.action}
                      </th>
                      <td className="whitespace-nowrap py-1 pr-2 font-mono font-bold text-gold">
                        {row.chance}
                      </td>
                      <td className="py-1 text-ink-secondary">{row.note ?? '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {boss.legacyCycleNote && (
              <p className="text-[11px] leading-relaxed text-ink-muted">
                <strong className="text-ink-secondary">Legacy Comparison:</strong>{' '}
                {boss.legacyCycleNote}
              </p>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
