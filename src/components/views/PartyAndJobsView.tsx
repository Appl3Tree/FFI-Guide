import { useEffect, useState } from 'react';
import { Award, Shield, Sparkles, Swords, Users } from 'lucide-react';
import { JOB_CLASSES, PARTY_PRESETS } from '../../data/equipmentAndChests';
import { WALKTHROUGH_STEPS } from '../../data/walkthrough';
import type { PartyPreset } from '../../types/guide';
import { ClassPromotionSchematic } from '../ui/ClassPromotionSchematic';

interface PartyAndJobsViewProps {
  spoilerSafe: boolean;
  highlightId?: string | null;
  highlightNonce?: number;
  onJumpToStep: (stepId: string) => void;
}

const TIER_BADGES: Record<PartyPreset['tier'], string> = {
  'Beginner Friendly': 'recovery-always',
  'Balanced Veteran': 'recovery-revisitable',
  'Speed / Physical': 'recovery-prep',
  'Magic Powerhouse': 'recovery-bonus',
};

export function PartyAndJobsView({
  spoilerSafe,
  highlightId,
  highlightNonce = 0,
  onJumpToStep,
}: PartyAndJobsViewProps) {
  const [selectedJobId, setSelectedJobId] = useState<string | null>(highlightId ?? null);

  useEffect(() => {
    if (!highlightId) return;
    setSelectedJobId(highlightId);
    const timerId = window.setTimeout(() => {
      const el =
        document.getElementById(highlightId) ?? document.getElementById(`job-${highlightId}`);
      el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 40);
    return () => window.clearTimeout(timerId);
  }, [highlightId, highlightNonce]);

  const classChangeStep = WALKTHROUGH_STEPS.find(
    (s) =>
      s.id.includes('citadel') ||
      s.id.includes('trial') ||
      s.id.includes('bahamut') ||
      s.title.toLowerCase().includes('citadel') ||
      s.title.toLowerCase().includes('class change'),
  );

  function handleSelectJob(jobId: string) {
    setSelectedJobId(jobId);
    const el = document.getElementById(jobId);
    el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  return (
    <div className="space-y-6">
      {/* Header Window */}
      <section className="ff-window overflow-hidden">
        <div className="ff-window-header flex flex-wrap items-center justify-between gap-3 px-5 py-4">
          <div className="space-y-1">
            <h1 className="font-display text-xl font-bold text-white sm:text-2xl">
              Party Formation &amp; Class Change
            </h1>
            <p className="text-xs text-blue-100 sm:text-sm">
              {spoilerSafe
                ? 'All 6 Starter Jobs, Class Change promotions, slot aggro math, and 4 verified party blueprints.'
                : 'All 6 Starter Jobs, Bahamut promotions, slot aggro math, and 4 verified party blueprints.'}
            </p>
          </div>
          {classChangeStep && (
            <button
              type="button"
              onClick={() => onJumpToStep(classChangeStep.id)}
              className="ff-btn ff-btn-primary text-xs"
            >
              <Award className="h-4 w-4" aria-hidden="true" />
              <span>Jump to Class Change Step</span>
            </button>
          )}
        </div>

        {/* 4-Hero Slot Targeting Ribbon */}
        <div className="space-y-3 p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 font-display text-sm font-bold text-ink">
              <Shield className="h-4 w-4 text-gold" aria-hidden="true" />
              <span>Formation Targeting Order (Physical Attacks)</span>
            </h2>
            <span className="font-mono text-xs text-ink-muted">
              Always anchor Slot 1 with your highest Defense / HP hero
            </span>
          </div>

          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            <div className="ff-panel border-l-4 border-l-amber-500 p-3">
              <div className="flex items-center justify-between">
                <span className="font-display text-xs font-bold text-ink">Slot 1 · Vanguard</span>
                <span className="font-mono text-sm font-bold text-gold">50%</span>
              </div>
              <p className="mt-1 text-xs text-ink-muted">
                Warrior / Knight or Red Mage. Absorbs half of all incoming physical swings.
              </p>
            </div>
            <div className="ff-panel border-l-4 border-l-sky-500 p-3">
              <div className="flex items-center justify-between">
                <span className="font-display text-xs font-bold text-ink">Slot 2 · Bruiser</span>
                <span className="font-mono text-sm font-bold text-sky-700 dark:text-sky-300">25%</span>
              </div>
              <p className="mt-1 text-xs text-ink-muted">
                Monk / Master, Thief / Ninja, or Red Mage. Secondary front-line striker.
              </p>
            </div>
            <div className="ff-panel border-l-4 border-l-emerald-500 p-3">
              <div className="flex items-center justify-between">
                <span className="font-display text-xs font-bold text-ink">Slot 3 · Support</span>
                <span className="font-mono text-sm font-bold text-emerald-700 dark:text-emerald-300">12.5%</span>
              </div>
              <p className="mt-1 text-xs text-ink-muted">
                White Mage / Wizard or Thief early. Protected healer &amp; buffer slot.
              </p>
            </div>
            <div className="ff-panel border-l-4 border-l-purple-500 p-3">
              <div className="flex items-center justify-between">
                <span className="font-display text-xs font-bold text-ink">Slot 4 · Rear Guard</span>
                <span className="font-mono text-sm font-bold text-purple-700 dark:text-purple-300">12.5%</span>
              </div>
              <p className="mt-1 text-xs text-ink-muted">
                Black Mage / Wizard. Safest backline slot for frail spellcasters.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Bespoke SVG Class Promotion Schematic */}
      <section
        className="ff-window p-4 sm:p-5"
        aria-label={spoilerSafe ? 'Class Change Promotion Schematic' : 'Bahamut Class Change Promotion Schematic'}
      >
        <ClassPromotionSchematic
          jobs={JOB_CLASSES}
          spoilerSafe={spoilerSafe}
          onSelectJob={handleSelectJob}
        />
        <p className="mt-2.5 text-xs text-ink-muted">
          Tip: Select any class row in the promotion diagram to inspect its full strengths, spell unlocks, and endgame equipment below.
        </p>
      </section>

      {/* Curated Party Presets */}
      <section className="ff-window overflow-hidden">
        <div className="ff-window-header flex items-center gap-2 px-5 py-3">
          <Users className="h-4 w-4 text-amber-300" aria-hidden="true" />
          <h2 className="font-display text-base font-bold text-white">
            Recommended 4-Hero Party Blueprints
          </h2>
        </div>

        <div className="grid gap-4 p-5 md:grid-cols-2">
          {PARTY_PRESETS.map((preset) => (
            <article
              key={preset.id}
              id={preset.id}
              className={`ff-panel flex flex-col gap-3 p-4 scroll-mt-24 ${
                highlightId === preset.id ? 'ff-target-highlight' : ''
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-base font-bold text-ink">{preset.name}</h3>
                <span className={`ff-pill ${TIER_BADGES[preset.tier]}`}>{preset.tier}</span>
              </div>

              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {preset.composition.map((member, idx) => (
                  <div
                    key={`${preset.id}-slot-${idx}`}
                    className="ff-panel-muted rounded px-2 py-1.5 text-center"
                  >
                    <span className="block font-mono text-[10px] uppercase text-ink-muted">
                      Slot {idx + 1}
                    </span>
                    <span className="text-xs font-bold text-ink">{member}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-1.5 text-xs leading-relaxed text-ink-secondary">
                <p>
                  <strong className="text-ink">Why it works:</strong> {preset.whyItWorks}
                </p>
                <p>
                  <strong className="text-ink">Watch out for:</strong> {preset.watchOutFor}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* All 6 Class Dossiers */}
      <section className="ff-window overflow-hidden">
        <div className="ff-window-header flex items-center gap-2 px-5 py-3">
          <Swords className="h-4 w-4 text-amber-300" aria-hidden="true" />
          <h2 className="font-display text-base font-bold text-white">
            All 6 Job Classes (Starter &rarr; Promoted)
          </h2>
        </div>

        <div className="grid gap-4 p-5 md:grid-cols-2">
          {JOB_CLASSES.map((job) => {
            const isSelected = selectedJobId === job.id;
            return (
              <article
                key={job.id}
                id={job.id}
                className={`ff-panel space-y-3 p-4 scroll-mt-24 transition-colors ${
                  isSelected ? 'ff-target-highlight border-amber-500 dark:border-amber-300' : ''
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b ff-divider pb-2.5">
                  <div>
                    <h3 className="font-display text-base font-bold text-ink">
                      {job.starterName}{' '}
                      <span className="text-gold" aria-hidden="true">
                        &rarr;
                      </span>{' '}
                      {job.promotedName}
                    </h3>
                    <p className="text-xs font-medium text-ink-muted">{job.role}</p>
                  </div>
                  <span className="ff-pill crystal-prelude">
                    <Sparkles className="h-3 w-3" aria-hidden="true" />
                    <span>{spoilerSafe ? 'Promotes via Class Change' : 'Promotes via Bahamut'}</span>
                  </span>
                </div>

                <dl className="space-y-2 text-xs leading-relaxed">
                  <div>
                    <dt className="font-semibold text-emerald-700 dark:text-emerald-300">Strengths</dt>
                    <dd className="text-ink-secondary">{job.strengths}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-red-700 dark:text-red-300">Weaknesses</dt>
                    <dd className="text-ink-secondary">{job.weaknesses}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-sky-700 dark:text-sky-300">Magic Access</dt>
                    <dd className="text-ink-secondary">{job.magicAccess}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-gold">Endgame Gear</dt>
                    <dd className="text-ink-secondary">{job.endgameGear}</dd>
                  </div>
                </dl>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
