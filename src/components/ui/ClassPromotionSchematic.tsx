import { useId } from 'react';
import type { JobClassEntry } from '../../types/guide';

interface ClassPromotionSchematicProps {
  jobs?: readonly JobClassEntry[];
  spoilerSafe?: boolean;
  onSelectJob?: (jobId: string) => void;
}

interface PromotionRow {
  id: string;
  starter: string;
  starterNote: string;
  promoted: string;
  milestone: string;
  perk: string;
  orbClass: string;
}

const DEFAULT_ROWS: readonly PromotionRow[] = [
  {
    id: 'warrior',
    starter: 'Warrior',
    starterNote: 'Slot 1 Heavy Tank · No Magic',
    promoted: 'Knight',
    milestone: 'White Lv 1–3',
    perk: 'Exclusive Excalibur · Protect, Blink, Cura, NulBlaze',
    orbClass: 'svg-orb-prelude',
  },
  {
    id: 'thief',
    starter: 'Thief',
    starterNote: 'High Agility & Flee · Frail Early',
    promoted: 'Ninja',
    milestone: 'Black Lv 1–4',
    perk: 'Masamune & Sasuke Blade · Haste & Temper Buffer',
    orbClass: 'svg-orb-wind',
  },
  {
    id: 'monk',
    starter: 'Monk',
    starterNote: 'Bare-Handed DPS from Lv 10+',
    promoted: 'Master',
    milestone: '2x M.Def Gain',
    perk: 'Top Unarmed Crits · Ribbon + Protect Ring Only',
    orbClass: 'svg-orb-earth',
  },
  {
    id: 'red-mage',
    starter: 'Red Mage',
    starterNote: 'Early Hybrid · Swords + Lv 1–5',
    promoted: 'Red Wizard',
    milestone: 'W/B Lv 1–7 Sub',
    perk: 'Protera, Invisira, Exit, Life, Thundaga, Blizzaga',
    orbClass: 'svg-orb-fire',
  },
  {
    id: 'white-mage',
    starter: 'White Mage',
    starterNote: 'Core Healer · Undead Dia Line',
    promoted: 'White Wizard',
    milestone: 'White Lv 8',
    perk: 'Full-Life, Holy, NulAll, Healaga & Curaja Access',
    orbClass: 'svg-orb-water',
  },
  {
    id: 'black-mage',
    starter: 'Black Mage',
    starterNote: 'AoE Nuker · Haste & Temper',
    promoted: 'Black Wizard',
    milestone: 'Black Lv 8',
    perk: 'Flare, Kill, Stop, Warp + Cat Claws / Ribbon Gear',
    orbClass: 'svg-orb-chaos',
  },
];

export function ClassPromotionSchematic({
  jobs,
  spoilerSafe = true,
  onSelectJob,
}: ClassPromotionSchematicProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const arrowId = `${uid}-promo-arrow`;

  const rows: readonly PromotionRow[] = DEFAULT_ROWS.map((fallback, index) => {
    const matched =
      jobs?.find(
        (j) =>
          j.id === fallback.id ||
          j.starterName.toLowerCase() === fallback.starter.toLowerCase(),
      ) ?? jobs?.[index];
    if (!matched) return fallback;
    return {
      ...fallback,
      id: matched.id,
      starter: matched.starterName,
      promoted: matched.promotedName,
    };
  });

  return (
    <div className="w-full overflow-x-auto">
      <svg
        viewBox="0 0 920 462"
        className="w-full min-w-[660px] h-auto select-none"
        role="img"
        aria-label={
          spoilerSafe
            ? 'Final Fantasy I Class Change Promotion Schematic from all six starter jobs to their promoted endgame classes'
            : 'Final Fantasy I Class Change Promotion Schematic from all six starter jobs to their Bahamut promoted classes'
        }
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
            orient="auto"
          >
            <path d="M 0 1 L 7 4 L 0 7 z" className="svg-title" />
          </marker>
        </defs>

        {/* Outer Cornelian frame */}
        <rect x="6" y="6" width="908" height="450" rx="12" strokeWidth="2.2" className="svg-bg-plate" />
        <rect x="12" y="12" width="896" height="438" rx="9" strokeWidth="1.2" className="svg-bg-inner" />

        {/* Header */}
        <text x="28" y="38" fontSize="15.5" className="svg-title">
          {spoilerSafe ? 'CLASS CHANGE PROMOTION TREE' : 'BAHAMUT CLASS CHANGE PROMOTION TREE'}
        </text>
        <text x="28" y="57" fontSize="11" className="svg-subtitle">
          {spoilerSafe
            ? "Citadel of Trials (Rat's Tail) -> Cardia Islands Sanctuary -> All 4 Heroes Promote Simultaneously"
            : "Citadel of Trials (Rat's Tail) -> Dragon Caves (Bahamut) -> All 4 Heroes Promote Simultaneously"}
        </text>
        <text x="892" y="38" fontSize="10.5" textAnchor="end" className="svg-mono">
          TOKEN OF COURAGE
        </text>
        <line x1="28" y1="68" x2="892" y2="68" strokeWidth="1" className="svg-gold-stroke" opacity="0.6" />

        {/* Column Headings */}
        <text x="28" y="86" fontSize="10" className="svg-mono">
          STARTER CLASS
        </text>
        <text x="350" y="86" fontSize="10" textAnchor="middle" className="svg-mono">
          PROMOTION GAIN
        </text>
        <text x="454" y="86" fontSize="10" className="svg-mono">
          PROMOTED CLASS &amp; ENDGAME MILESTONES
        </text>

        {/* 6 Job Rows */}
        {rows.map((row, idx) => {
          const y = 98 + idx * 57;
          const midY = y + 24;
          const interactive = Boolean(onSelectJob);

          return (
            <g
              key={row.id}
              role={interactive ? 'button' : undefined}
              tabIndex={interactive ? 0 : undefined}
              className={interactive ? 'svg-node-btn' : undefined}
              aria-label={interactive ? `Inspect ${row.starter} to ${row.promoted}` : undefined}
              onClick={interactive ? () => onSelectJob?.(row.id) : undefined}
              onKeyDown={
                interactive
                  ? (e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onSelectJob?.(row.id);
                      }
                    }
                  : undefined
              }
            >
              {/* Left Starter Card */}
              <rect
                x="28"
                y={y}
                width="224"
                height="48"
                rx="7"
                strokeWidth="1.5"
                className="svg-promo-card"
              />
              <circle cx="44" cy={y + 18} r="5" className={row.orbClass} />
              <text x="56" y={y + 22} fontSize="13" className="svg-title">
                {row.starter}
              </text>
              <text x="40" y={y + 39} fontSize="10" className="svg-subtitle">
                {row.starterNote}
              </text>

              {/* Connecting Arrow + Milestone Badge */}
              <line
                x1="252"
                y1={midY}
                x2="446"
                y2={midY}
                strokeWidth="2.2"
                markerEnd={`url(#${arrowId})`}
                className="svg-route-branch"
              />
              <rect
                x="284"
                y={midY - 12}
                width="132"
                height="24"
                rx="12"
                strokeWidth="1.2"
                className="svg-bg-plate"
              />
              <text x="350" y={midY + 4} fontSize="10" textAnchor="middle" className="svg-mono">
                {row.milestone}
              </text>

              {/* Right Promoted Card */}
              <rect
                x="454"
                y={y}
                width="438"
                height="48"
                rx="7"
                strokeWidth="1.8"
                className="svg-promo-upgraded"
              />
              <text x="470" y={y + 21} fontSize="13.5" className="svg-title">
                {row.promoted}
              </text>
              <text x="470" y={y + 39} fontSize="10.5" className="svg-label">
                {row.perk}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
