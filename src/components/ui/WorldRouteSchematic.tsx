import { useId } from 'react';
import type { WalkthroughStep } from '../../types/guide';

interface WorldRouteSchematicProps {
  steps: readonly WalkthroughStep[];
  checked: Record<string, boolean>;
  activeStepId?: string;
  spoilerSafe: boolean;
  onSelectStep: (stepId: string) => void;
}

const NODE_W = 138;
const NODE_H = 66;
const COL_XS = [28, 184, 340, 496, 652, 808] as const;
const ROW_YS = [96, 206, 316] as const;

function crystalOrbClass(tag: WalkthroughStep['crystalTag']): string {
  switch (tag) {
    case 'earth':
      return 'svg-orb-earth';
    case 'fire':
      return 'svg-orb-fire';
    case 'water':
      return 'svg-orb-water';
    case 'wind':
      return 'svg-orb-wind';
    case 'chaos':
      return 'svg-orb-chaos';
    default:
      return 'svg-orb-prelude';
  }
}

const CURATED_NODE_LABELS: Readonly<Record<string, { safe: string; spoiler: string }>> = {
  'step-01-cornelia': { safe: 'Cornelia Castle', spoiler: 'Cornelia Castle' },
  'step-02-chaos-shrine': { safe: 'Chaos Shrine', spoiler: 'Chaos Shrine' },
  'step-03-matoya-pravoka': { safe: 'Matoya & Pravoka', spoiler: 'Matoya & Pravoka' },
  'step-04-elfheim-western-keep': { safe: 'Elfheim & Keep', spoiler: 'Elfheim & Keep' },
  'step-05-marsh-cave': { safe: 'Marsh Cave', spoiler: 'Marsh Cave' },
  'step-06-astos-mystic-key': { safe: 'Astos & Key', spoiler: 'Astos & Key' },
  'step-07-mystic-key-duergar': { safe: 'Key & Duergar', spoiler: 'Key & Duergar' },
  'step-08-melmond-earth-1': { safe: 'Earth Cave B1-B3', spoiler: 'Earth Cave B1-B3' },
  'step-09-giants-sage-earth-2': { safe: 'Earth Cave B4-B5', spoiler: 'Earth Cave B4-B5' },
  'step-10-crescent-gulg': { safe: 'Mount Gulg', spoiler: 'Mount Gulg' },
  'step-11-cavern-of-ice': { safe: 'Cavern of Ice', spoiler: 'Cavern of Ice' },
  'step-12-citadel-bahamut': { safe: 'Trials & Cardia', spoiler: 'Trials & Bahamut' },
  'step-13-gaia-caravan-waterfall': { safe: 'Gaia & Onrac', spoiler: 'Gaia & Onrac' },
  'step-14-sunken-shrine': { safe: 'Sunken Shrine', spoiler: 'Sunken Shrine' },
  'step-15-melmond-lufenia': { safe: 'Lufenia & Chime', spoiler: 'Lufenia & Chime' },
  'step-16-mirage-flying-fortress': { safe: 'Flying Fortress', spoiler: 'Flying Fortress' },
  'step-17-excalibur-final-prep': { safe: 'Excalibur & Prep', spoiler: 'Excalibur & Prep' },
  'step-18-chaos-shrine-past': { safe: 'Final Sanctum', spoiler: 'Fiends & Chaos' },
};

function shortNodeLabel(step: WalkthroughStep, spoilerSafe: boolean): string {
  const curated = CURATED_NODE_LABELS[step.id];
  if (curated) {
    return spoilerSafe ? curated.safe : curated.spoiler;
  }
  const source = spoilerSafe ? step.location : step.spoilerTitle ?? step.location;
  const cleaned = source.replace(/\s*\(.*?\)\s*/g, ' ').replace(/\s+/g, ' ').trim();
  if (cleaned.length <= 16) return cleaned;
  const trimmed = cleaned.slice(0, 15).replace(/[\s/→—–-]+$/g, '');
  return `${trimmed}…`;
}

function crystalShortTag(tag: WalkthroughStep['crystalTag']): string {
  switch (tag) {
    case 'earth':
      return 'Earth';
    case 'fire':
      return 'Fire';
    case 'water':
      return 'Water';
    case 'wind':
      return 'Wind';
    case 'chaos':
      return 'Finale';
    default:
      return 'Act 1';
  }
}

export function WorldRouteSchematic({
  steps,
  checked,
  activeStepId,
  spoilerSafe,
  onSelectStep,
}: WorldRouteSchematicProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const arrowId = `${uid}-route-arrow`;
  const ordered = [...steps].sort((a, b) => a.order - b.order).slice(0, 18);

  const positions = ordered.map((step, idx) => {
    const row = Math.floor(idx / 6);
    const colInRow = idx % 6;
    const col = row === 1 ? 5 - colInRow : colInRow;
    const x = COL_XS[col] ?? 28;
    const y = ROW_YS[row] ?? 96;
    return { step, idx, row, col, x, y };
  });

  return (
    <div className="w-full overflow-x-auto">
      <svg
        viewBox="0 0 980 456"
        className="w-full min-w-[700px] h-auto select-none"
        role="img"
        aria-label="Verified Final Fantasy I Progression Schematic showing all 18 chronological stops and four crystal milestones"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <marker
            id={arrowId}
            viewBox="0 0 8 8"
            refX="6"
            refY="4"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 7 4 L 0 7 z" className="svg-title" />
          </marker>
        </defs>

        {/* Outer Cornelian schematic frame */}
        <rect
          x="6"
          y="6"
          width="968"
          height="444"
          rx="12"
          strokeWidth="2.2"
          className="svg-bg-plate"
        />
        <rect
          x="12"
          y="12"
          width="956"
          height="432"
          rx="9"
          strokeWidth="1.2"
          className="svg-bg-inner"
        />

        {/* Header */}
        <text x="28" y="40" fontSize="16" className="svg-title">
          VERIFIED FF I PROGRESSION SCHEMATIC
        </text>
        <text x="28" y="60" fontSize="11.5" className="svg-subtitle">
          18 Chronological Stops · 249 Pixel Remaster Chests · Select any stop to jump straight to its walkthrough details
        </text>
        <text x="952" y="40" fontSize="11" textAnchor="end" className="svg-mono">
          SCHEMATIC ROUTE · NOT A GEOGRAPHIC MAP
        </text>
        <line x1="28" y1="74" x2="952" y2="74" strokeWidth="1" className="svg-gold-stroke" opacity="0.65" />

        {/* Connectors between consecutive stops */}
        {positions.slice(0, -1).map((curr, idx) => {
          const next = positions[idx + 1];
          if (!next) return null;

          if (curr.row === next.row) {
            const goingRight = next.x > curr.x;
            const x1 = goingRight ? curr.x + NODE_W : curr.x;
            const x2 = goingRight ? next.x : next.x + NODE_W;
            const y = curr.y + NODE_H / 2;
            return (
              <line
                key={`edge-${curr.step.id}-${next.step.id}`}
                x1={x1}
                y1={y}
                x2={x2}
                y2={y}
                strokeWidth="2.2"
                markerEnd={`url(#${arrowId})`}
                className="svg-route-line"
              />
            );
          }

          // Vertical turn between rows (6->7 on right, 12->13 on left)
          const cx = curr.x + NODE_W / 2;
          return (
            <line
              key={`edge-${curr.step.id}-${next.step.id}`}
              x1={cx}
              y1={curr.y + NODE_H}
              x2={cx}
              y2={next.y}
              strokeWidth="2.4"
              strokeDasharray="5 3"
              markerEnd={`url(#${arrowId})`}
              className="svg-route-branch"
            />
          );
        })}

        {/* Stop Nodes */}
        {positions.map(({ step, x, y }) => {
          const isDone = Boolean(checked[step.checkId]);
          const isActive = activeStepId === step.id;
          const boxClass = isActive
            ? 'svg-node-box svg-node-active'
            : isDone
              ? 'svg-node-box svg-node-done'
              : 'svg-node-box';
          const orderTag = `#${String(step.order).padStart(2, '0')}`;
          const chestLabel = `${step.cumulativeChests}/249`;
          const displayTitle = spoilerSafe ? step.title : step.spoilerTitle ?? step.title;

          return (
            <g
              key={step.id}
              role="button"
              tabIndex={0}
              aria-label={`Jump to step ${step.order}: ${displayTitle} (${step.cumulativeChests} of 249 chests)`}
              className="svg-node-btn"
              onClick={() => onSelectStep(step.id)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectStep(step.id);
                }
              }}
            >
              <title>{`Step ${step.order}: ${displayTitle} (${step.location}) — ${step.cumulativeChests}/249 chests`}</title>
              <rect
                x={x}
                y={y}
                width={NODE_W}
                height={NODE_H}
                rx="7"
                strokeWidth={isActive ? '2.4' : '1.5'}
                className={boxClass}
              />

              {/* Crystal orb + Step number + Chest counter */}
              <circle cx={x + 14} cy={y + 16} r="4.5" className={crystalOrbClass(step.crystalTag)} />
              <text x={x + 24} y={y + 20} fontSize="10" className="svg-mono">
                {orderTag}
              </text>
              <text x={x + NODE_W - 10} y={y + 20} fontSize="9.5" textAnchor="end" className="svg-subtitle">
                {isDone ? 'DONE' : chestLabel}
              </text>

              {/* Main location label */}
              <text x={x + 10} y={y + 40} fontSize="11" className="svg-label">
                {shortNodeLabel(step, spoilerSafe)}
              </text>

              {/* Footer tag */}
              <text x={x + 10} y={y + 56} fontSize="9.5" className="svg-subtitle">
                {`${crystalShortTag(step.crystalTag)} · ${step.chestDelta > 0 ? `+${step.chestDelta} ch` : 'Story'}`}
              </text>
            </g>
          );
        })}

        {/* Legend bar */}
        <line x1="28" y1="404" x2="952" y2="404" strokeWidth="1" className="svg-gold-stroke" opacity="0.45" />
        <g transform="translate(28, 424)">
          <circle cx="6" cy="-4" r="4.5" className="svg-orb-prelude" />
          <text x="16" y="0" fontSize="10.5" className="svg-subtitle">Prelude</text>

          <circle cx="78" cy="-4" r="4.5" className="svg-orb-earth" />
          <text x="88" y="0" fontSize="10.5" className="svg-subtitle">Earth Crystal</text>

          <circle cx="172" cy="-4" r="4.5" className="svg-orb-fire" />
          <text x="182" y="0" fontSize="10.5" className="svg-subtitle">Fire Crystal</text>

          <circle cx="260" cy="-4" r="4.5" className="svg-orb-water" />
          <text x="270" y="0" fontSize="10.5" className="svg-subtitle">Water Crystal</text>

          <circle cx="356" cy="-4" r="4.5" className="svg-orb-wind" />
          <text x="366" y="0" fontSize="10.5" className="svg-subtitle">Wind Crystal</text>

          <circle cx="448" cy="-4" r="4.5" className="svg-orb-chaos" />
          <text x="458" y="0" fontSize="10.5" className="svg-subtitle">
            {spoilerSafe ? 'Finale' : 'Chaos'}
          </text>

          <text x="924" y="0" fontSize="10.5" textAnchor="end" className="svg-mono">
            Zero Permanent Missables · All Dungeons Revisitable
          </text>
        </g>
      </svg>
    </div>
  );
}
