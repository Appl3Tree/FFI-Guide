import { ChevronDown, ShoppingBag } from 'lucide-react';
import { TOWN_SHOPS } from '../../data/magicAndShops';
import type { InlineShopBuy, InlineShopStop } from '../../types/guide';

interface InlineShopPanelProps {
  shops: readonly InlineShopStop[];
  onJumpToTown?: (townName: string) => void;
}

const PRIORITY_STYLES: Record<InlineShopBuy['priority'], { label: string; className: string }> = {
  essential: {
    label: 'Essential',
    className:
      'border-amber-700 bg-amber-600/15 text-amber-900 dark:border-amber-300/70 dark:bg-amber-400/20 dark:text-amber-100',
  },
  recommended: {
    label: 'Recommended',
    className:
      'border-sky-700 bg-sky-600/15 text-sky-900 dark:border-sky-300/70 dark:bg-sky-400/20 dark:text-sky-100',
  },
  optional: {
    label: 'Optional',
    className:
      'border-slate-500/60 bg-slate-500/10 text-ink-secondary',
  },
};

export function InlineShopPanel({ shops, onJumpToTown }: InlineShopPanelProps) {
  if (shops.length === 0) return null;

  return (
    <details className="ff-details">
      <summary>
        <span className="flex items-center gap-2">
          <ShoppingBag className="h-4 w-4 text-gold" aria-hidden="true" />
          <span>
            Town &amp; Magic Shop Recommendations ({shops.map((s) => s.town).join(' · ')})
          </span>
        </span>
        <ChevronDown className="ff-details-chevron h-4 w-4 shrink-0" aria-hidden="true" />
      </summary>
      <div className="space-y-3 p-3">
        {shops.map((shop) => {
          const matchedTown = shop.targetShopId
            ? TOWN_SHOPS.find((t) => t.id === shop.targetShopId)
            : TOWN_SHOPS.find((t) => t.town.toLowerCase() === shop.town.toLowerCase());
          const jumpTarget = matchedTown ? (shop.targetShopId ?? shop.town) : null;

          return (
          <div key={`${shop.town}-${shop.shopKinds}`} className="ff-panel p-3">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b ff-divider pb-2">
              <div>
                <h5 className="font-display text-sm font-bold text-ink">{shop.town}</h5>
                <p className="text-xs text-ink-muted">{shop.shopKinds}</p>
              </div>
              {onJumpToTown && jumpTarget && matchedTown && (
                <button
                  type="button"
                  onClick={() => onJumpToTown(jumpTarget)}
                  className="ff-btn px-2.5 py-1 text-xs"
                >
                  Full {matchedTown.town} Stock
                </button>
              )}
            </div>

            <ul className="mt-2.5 space-y-1.5">
              {shop.recommendedBuys.map((buy) => {
                const badge = PRIORITY_STYLES[buy.priority];
                return (
                  <li
                    key={`${shop.town}-${buy.name}`}
                    className="flex flex-wrap items-start justify-between gap-2 rounded border border-transparent bg-black/5 px-2.5 py-1.5 text-xs dark:bg-white/5"
                  >
                    <div className="min-w-0 flex-1 space-y-0.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-semibold text-ink">{buy.name}</span>
                        <span className={`rounded border px-1.5 py-0.5 text-[10px] font-bold ${badge.className}`}>
                          {badge.label}
                        </span>
                      </div>
                      <p className="text-ink-muted">{buy.note}</p>
                    </div>
                    <span className="shrink-0 font-mono text-xs font-bold text-gold">
                      {buy.cost}
                    </span>
                  </li>
                );
              })}
            </ul>

            {shop.tip && (
              <p className="mt-2.5 rounded border border-amber-600/35 bg-amber-500/10 px-2.5 py-1.5 text-xs text-ink-secondary dark:border-amber-300/30">
                <strong className="text-ink">Tip:</strong> {shop.tip}
              </p>
            )}
          </div>
          );
        })}
      </div>
    </details>
  );
}
