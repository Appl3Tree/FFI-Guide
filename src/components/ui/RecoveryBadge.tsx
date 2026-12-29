import { CheckCircle2, Compass, ShieldAlert, Sparkles } from 'lucide-react';
import type { RecoveryStatus } from '../../types/guide';

interface RecoveryBadgeProps {
  status: RecoveryStatus;
  compact?: boolean;
}

const RECOVERY_CONFIG: Record<
  RecoveryStatus,
  { label: string; shortLabel: string; hint: string; className: string }
> = {
  'always-available': {
    label: 'Always Available',
    shortLabel: 'Always Open',
    hint: 'Accessible at any point in the game, including after clearing the final boss.',
    className: 'recovery-always',
  },
  'revisitable-dungeon': {
    label: 'Revisitable Dungeon',
    shortLabel: 'Revisitable',
    hint: 'Can be re-entered later, though finishing on the main pass saves backtracking.',
    className: 'recovery-revisitable',
  },
  'pre-finale-prep': {
    label: 'Pre-Finale Prep',
    shortLabel: 'Prep Gate',
    hint: 'Complete before descending into the final dungeon to avoid an extra return trip.',
    className: 'recovery-prep',
  },
  'gba-psp-bonus': {
    label: 'GBA / PSP Bonus',
    shortLabel: 'GBA / PSP',
    hint: 'Bonus content present in Dawn of Souls (GBA) and 20th Anniversary (PSP), omitted in Pixel Remaster.',
    className: 'recovery-bonus',
  },
};

export function RecoveryBadge({ status, compact = false }: RecoveryBadgeProps) {
  const cfg = RECOVERY_CONFIG[status];
  return (
    <span className={`ff-pill ${cfg.className}`} title={cfg.hint}>
      {status === 'always-available' && <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
      {status === 'revisitable-dungeon' && <Compass className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
      {status === 'pre-finale-prep' && <ShieldAlert className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
      {status === 'gba-psp-bonus' && <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
      <span>{compact ? cfg.shortLabel : cfg.label}</span>
    </span>
  );
}
