import { useDeferredValue, useEffect, useMemo, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import {
  Award,
  BookOpen,
  Cpu,
  Dumbbell,
  Search,
  Shield,
  Sparkles,
  Swords,
  Users,
} from 'lucide-react';
import {
  JOB_CLASSES,
  MONK_UNARMED_FORMULAS,
  PARTY_PRESETS,
  PR_CORE_MECHANICS,
} from '../../data/equipmentAndChests';
import { ITEMS_ENCYCLOPEDIA } from '../../data/itemsEncyclopedia';
import { WALKTHROUGH_STEPS } from '../../data/walkthrough';
import type { PartyPreset, PrMechanicEntry } from '../../types/guide';
import { ClassPromotionSchematic } from '../ui/ClassPromotionSchematic';

interface PartyAndJobsViewProps {
  spoilerSafe: boolean;
  highlightId?: string | null;
  highlightNonce?: number;
  onJumpToStep: (stepId: string) => void;
}

type ReferenceMatrixTab = 'spells' | 'equipment' | 'monk' | 'mechanics';

const REFERENCE_TABS: readonly {
  id: ReferenceMatrixTab;
  label: string;
  icon: typeof Sparkles;
}[] = [
  { id: 'spells', label: 'Per-Class Spell Access', icon: Sparkles },
  { id: 'equipment', label: 'Equipment Matrix', icon: Swords },
  { id: 'monk', label: 'Monk/Master Unarmed Formulas', icon: Dumbbell },
  { id: 'mechanics', label: 'PR Core Mechanics & Fixes', icon: Cpu },
];

const TIER_BADGES: Record<PartyPreset['tier'], string> = {
  'Beginner Friendly': 'recovery-always',
  'Balanced Veteran': 'recovery-revisitable',
  'Speed / Physical': 'recovery-prep',
  'Magic Powerhouse': 'recovery-bonus',
};

const MECHANIC_CATEGORY_BADGES: Record<PrMechanicEntry['category'], string> = {
  Magic: 'crystal-water',
  'Combat & AI': 'crystal-fire',
  'Exploration & Shops': 'crystal-earth',
  Progression: 'crystal-chaos',
};

const MONK_MILESTONE_SAMPLES = [
  {
    level: 'Lv. 10 (Min Growth)',
    sta: 14,
    str: 14,
    monkAtk: 18,
    masterAtk: 21,
    crit: '10%',
    monkBodyDef: 5,
    masterBodyDef: 7,
    helmGloveDef: 1,
  },
  {
    level: 'Lv. 30 (Min Growth)',
    sta: 24,
    str: 19,
    monkAtk: 27,
    masterAtk: 33,
    crit: '30%',
    monkBodyDef: 9,
    masterBodyDef: 12,
    helmGloveDef: 3,
  },
  {
    level: 'Lv. 50 (Min Growth)',
    sta: 34,
    str: 24,
    monkAtk: 38,
    masterAtk: 46,
    crit: '50%',
    monkBodyDef: 12,
    masterBodyDef: 17,
    helmGloveDef: 4,
  },
  {
    level: 'Lv. 99 (Min Growth)',
    sta: 59,
    str: 36,
    monkAtk: 63,
    masterAtk: 77,
    crit: '99%',
    monkBodyDef: 22,
    masterBodyDef: 29,
    helmGloveDef: 7,
  },
] as const;

const SHORT_PROMOTED_LABELS: Readonly<Record<string, string>> = {
  'job-warrior': 'Knight',
  'job-thief': 'Ninja',
  'job-monk': 'Master',
  'job-red-mage': 'R.Wiz',
  'job-white-mage': 'W.Wiz',
  'job-black-mage': 'B.Wiz',
};

export function PartyAndJobsView({
  spoilerSafe,
  highlightId,
  highlightNonce = 0,
  onJumpToStep,
}: PartyAndJobsViewProps) {
  const [selectedJobId, setSelectedJobId] = useState<string | null>(highlightId ?? null);
  const [matrixTab, setMatrixTab] = useState<ReferenceMatrixTab>('spells');
  const [spellJobFilter, setSpellJobFilter] = useState<string>('all');
  const [equipCategory, setEquipCategory] = useState<'weapon' | 'armor'>('weapon');
  const [equipSubCategory, setEquipSubCategory] = useState<string>('all');
  const [equipQuery, setEquipQuery] = useState('');
  const deferredEquipQuery = useDeferredValue(equipQuery);
  const matrixTabRefs = useRef<(HTMLButtonElement | null)[]>([]);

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

  function handleMatrixTabKeyDown(e: KeyboardEvent<HTMLButtonElement>, idx: number) {
    let nextIdx: number | null = null;
    if (e.key === 'ArrowRight') {
      nextIdx = (idx + 1) % REFERENCE_TABS.length;
    } else if (e.key === 'ArrowLeft') {
      nextIdx = (idx - 1 + REFERENCE_TABS.length) % REFERENCE_TABS.length;
    } else if (e.key === 'Home') {
      nextIdx = 0;
    } else if (e.key === 'End') {
      nextIdx = REFERENCE_TABS.length - 1;
    }
    if (nextIdx === null) return;
    e.preventDefault();
    const nextTab = REFERENCE_TABS[nextIdx];
    if (nextTab) {
      setMatrixTab(nextTab.id);
      matrixTabRefs.current[nextIdx]?.focus();
    }
  }

  const jobEquipLookup = useMemo(() => {
    const map = new Map<
      string,
      {
        baseWeapons: Set<string>;
        promoWeapons: Set<string>;
        baseArmor: Set<string>;
        promoArmor: Set<string>;
      }
    >();
    for (const job of JOB_CLASSES) {
      map.set(job.id, {
        baseWeapons: new Set(job.equippableWeapons.base),
        promoWeapons: new Set(job.equippableWeapons.promotedOnly),
        baseArmor: new Set(job.equippableArmor.base),
        promoArmor: new Set(job.equippableArmor.promotedOnly),
      });
    }
    return map;
  }, []);

  const categoryEquipment = useMemo(
    () => ITEMS_ENCYCLOPEDIA.filter((item) => item.category === equipCategory),
    [equipCategory],
  );

  const equipSubCategories = useMemo(() => {
    const set = new Set<string>();
    for (const item of categoryEquipment) {
      set.add(item.subCategory);
    }
    return Array.from(set);
  }, [categoryEquipment]);

  const filteredEquipmentRows = useMemo(() => {
    const q = deferredEquipQuery.trim().toLowerCase();
    return categoryEquipment.filter((item) => {
      if (equipSubCategory !== 'all' && item.subCategory !== equipSubCategory) return false;
      if (!q) return true;
      return `${item.name} ${item.subCategory} ${item.stats} ${item.effect} ${item.classes ?? ''}`
        .toLowerCase()
        .includes(q);
    });
  }, [categoryEquipment, equipSubCategory, deferredEquipQuery]);

  const visibleSpellJobs = useMemo(
    () =>
      spellJobFilter === 'all'
        ? JOB_CLASSES
        : JOB_CLASSES.filter((job) => job.id === spellJobFilter),
    [spellJobFilter],
  );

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

                {/* Initial Lv.1 Stats Strip */}
                <dl className="ff-panel-muted grid grid-cols-3 gap-1.5 p-2 text-center sm:grid-cols-6">
                  {(
                    [
                      ['HP', job.initialStats.hp],
                      ['STR', job.initialStats.str],
                      ['AGI', job.initialStats.agi],
                      ['INT', job.initialStats.int],
                      ['STA', job.initialStats.sta],
                      ['LCK', job.initialStats.lck],
                    ] as const
                  ).map(([statLabel, statVal]) => (
                    <div key={`${job.id}-stat-${statLabel}`}>
                      <dt className="font-mono text-[10px] font-semibold uppercase text-ink-muted">
                        {statLabel}
                      </dt>
                      <dd className="font-mono text-xs font-bold text-ink">{statVal}</dd>
                    </div>
                  ))}
                </dl>

                {/* Max MP Charges & Gear Breadth Strip */}
                <div className="flex flex-wrap items-center justify-between gap-2 rounded border border-amber-700/25 bg-amber-500/10 px-2.5 py-1.5 text-[11px] dark:border-amber-300/25">
                  <span className="font-mono font-semibold text-ink">
                    Max MP (Lv1–8):{' '}
                    <span className="text-gold">{job.maxMpCharges.perTier.join('/')}</span>
                  </span>
                  <span className="font-mono text-ink-secondary">
                    Weapons {job.equippableWeapons.base.length}
                    {job.equippableWeapons.promotedOnly.length > 0
                      ? ` (+${job.equippableWeapons.promotedOnly.length})`
                      : ''}{' '}
                    · Armor {job.equippableArmor.base.length}
                    {job.equippableArmor.promotedOnly.length > 0
                      ? ` (+${job.equippableArmor.promotedOnly.length})`
                      : ''}
                  </span>
                </div>

                <dl className="space-y-2 text-xs leading-relaxed">
                  <div>
                    <dt className="font-semibold text-emerald-800 dark:text-emerald-300">Strengths</dt>
                    <dd className="text-ink-secondary">{job.strengths}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-red-800 dark:text-red-300">Weaknesses</dt>
                    <dd className="text-ink-secondary">{job.weaknesses}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-purple-800 dark:text-purple-300">Promotion Changes</dt>
                    <dd className="text-ink-secondary">{job.promotionChanges}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-sky-800 dark:text-sky-300">Magic Access</dt>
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

      {/* Tabbed Class Reference Matrix */}
      <section
        id="class-reference-matrix"
        className="ff-window overflow-hidden scroll-mt-24"
        aria-label="Class Reference Matrix"
      >
        <div className="ff-window-header flex flex-wrap items-center justify-between gap-3 px-5 py-4">
          <div className="space-y-1">
            <h2 className="flex items-center gap-2 font-display text-base font-bold text-white sm:text-lg">
              <BookOpen className="h-4 w-4 text-amber-300" aria-hidden="true" />
              <span>Pixel Remaster Class Reference Matrix</span>
            </h2>
            <p className="text-xs text-blue-100">
              Exact per-class spell limits, 12-class equipment eligibility, Monk/Master unarmed &amp; per-slot DEF formulas, and verified PR system fixes.
            </p>
          </div>

          <div
            className="flex flex-wrap items-center gap-1.5"
            role="tablist"
            aria-label="Class Reference Matrix tabs"
          >
            {REFERENCE_TABS.map((tab, idx) => {
              const Icon = tab.icon;
              const isActive = matrixTab === tab.id;
              return (
                <button
                  key={tab.id}
                  id={`party-matrix-tab-${tab.id}`}
                  ref={(el) => {
                    matrixTabRefs.current[idx] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`party-matrix-panel-${tab.id}`}
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => setMatrixTab(tab.id)}
                  onKeyDown={(e) => handleMatrixTabKeyDown(e, idx)}
                  className={`ff-rail-btn max-w-full whitespace-normal text-left text-xs sm:whitespace-nowrap ${isActive ? 'ff-rail-btn-active' : ''}`}
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab 1: Per-Class Spell Access & MP Charges */}
        {matrixTab === 'spells' && (
          <div
            id="party-matrix-panel-spells"
            role="tabpanel"
            aria-labelledby="party-matrix-tab-spells"
            className="space-y-5 p-4 sm:p-5"
          >
            {/* MP Charge Cap Table */}
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-sm font-bold text-ink">
                  Vancian MP Charge Caps (Lv.1–8) &amp; Promotion Timing
                </h3>
                <span className="font-mono text-[11px] text-ink-muted">
                  3 of 4 spells learned per tier · forgettable anytime
                </span>
              </div>

              <div className="w-full overflow-x-auto rounded-md border ff-divider">
                <table className="w-full min-w-[600px] border-collapse text-left text-xs">
                  <thead>
                    <tr className="ff-panel-muted border-b ff-divider font-mono text-[11px] text-ink">
                      <th scope="col" className="px-3 py-2 font-bold">Class Line</th>
                      {[1, 2, 3, 4, 5, 6, 7, 8].map((lv) => (
                        <th key={`mp-hdr-${lv}`} scope="col" className="px-2 py-2 text-center font-bold">
                          Lv.{lv}
                        </th>
                      ))}
                      <th scope="col" className="px-3 py-2 font-bold">Progression Note</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y ff-divider">
                    {JOB_CLASSES.map((job) => (
                      <tr key={`mp-row-${job.id}`} className="bg-[var(--bg-panel)]">
                        <th scope="row" className="px-3 py-2 font-semibold text-ink">
                          {job.starterName} &rarr; {job.promotedName}
                        </th>
                        {job.maxMpCharges.perTier.map((cap, idx) => (
                          <td
                            key={`${job.id}-mp-${idx + 1}`}
                            className={`px-2 py-2 text-center font-mono font-bold ${
                              cap === 0 ? 'text-ink-muted' : 'text-gold'
                            }`}
                          >
                            {cap === 0 ? '—' : cap}
                          </td>
                        ))}
                        <td className="px-3 py-2 text-ink-secondary">{job.maxMpCharges.note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Per-Class Exact Spell Access Filter + Matrix */}
            <div className="space-y-3 border-t ff-divider pt-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-sm font-bold text-ink">
                  Exact Base vs. Promoted Spell Access &amp; Exclusions
                </h3>
                <div className="flex flex-wrap items-center gap-1" role="group" aria-label="Filter spell matrix by class">
                  <button
                    type="button"
                    aria-pressed={spellJobFilter === 'all'}
                    onClick={() => setSpellJobFilter('all')}
                    className={`ff-btn px-2.5 py-1 text-xs ${spellJobFilter === 'all' ? 'ff-btn-navy' : ''}`}
                  >
                    All 6 Classes
                  </button>
                  {JOB_CLASSES.map((job) => (
                    <button
                      key={`spell-filter-${job.id}`}
                      type="button"
                      aria-pressed={spellJobFilter === job.id}
                      onClick={() => setSpellJobFilter(job.id)}
                      className={`ff-btn px-2.5 py-1 text-xs ${spellJobFilter === job.id ? 'ff-btn-navy' : ''}`}
                    >
                      {job.promotedName}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                {visibleSpellJobs.map((job) => (
                  <article key={`spell-matrix-${job.id}`} className="ff-panel space-y-2.5 p-3.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h4 className="font-display text-sm font-bold text-ink">
                          {job.starterName} &rarr; {job.promotedName}
                        </h4>
                        <p className="text-xs text-ink-secondary">{job.spellAccessMatrix.summary}</p>
                      </div>
                      <span className="font-mono text-[11px] font-bold text-gold">
                        Max MP: {job.maxMpCharges.perTier.join('/')}
                      </span>
                    </div>

                    {job.spellAccessMatrix.tiers.length > 0 && (
                      <div className="w-full overflow-x-auto rounded border ff-divider">
                        <table className="w-full min-w-[520px] border-collapse text-left text-xs">
                          <thead>
                            <tr className="ff-panel-muted border-b ff-divider font-mono text-[11px] text-ink">
                              <th scope="col" className="px-2.5 py-1.5 font-bold">Tier</th>
                              <th scope="col" className="px-2.5 py-1.5 font-bold">Base ({job.starterName})</th>
                              <th scope="col" className="px-2.5 py-1.5 font-bold">
                                Added on Promotion ({job.promotedName})
                              </th>
                              <th scope="col" className="px-2.5 py-1.5 font-bold">Never Learned</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y ff-divider">
                            {job.spellAccessMatrix.tiers.map((tier) => (
                              <tr key={`${job.id}-${tier.school}-${tier.level}`}>
                                <th scope="row" className="whitespace-nowrap px-2.5 py-1.5 font-mono font-bold text-ink">
                                  <span
                                    className={
                                      tier.school === 'white'
                                        ? 'text-sky-800 dark:text-sky-300'
                                        : 'text-purple-800 dark:text-purple-300'
                                    }
                                  >
                                    {tier.school === 'white' ? 'White' : 'Black'} Lv.{tier.level}
                                  </span>
                                </th>
                                <td className="px-2.5 py-1.5 text-ink-secondary">
                                  {tier.baseSpells.length > 0 ? tier.baseSpells.join(', ') : '—'}
                                </td>
                                <td className="px-2.5 py-1.5 font-semibold text-emerald-800 dark:text-emerald-300">
                                  {tier.promotedOnlySpells.length > 0
                                    ? tier.promotedOnlySpells.join(', ')
                                    : '—'}
                                </td>
                                <td className="px-2.5 py-1.5 text-red-800 dark:text-red-300">
                                  {tier.excludedSpells.length > 0
                                    ? tier.excludedSpells.join(', ')
                                    : 'None'}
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
            </div>
          </div>
        )}

        {/* Tab 2: 12-Class Equipment Matrix */}
        {matrixTab === 'equipment' && (
          <div
            id="party-matrix-panel-equipment"
            role="tabpanel"
            aria-labelledby="party-matrix-tab-equipment"
            className="space-y-4 p-4 sm:p-5"
          >
            {/* Per-Class Breadth Summary */}
            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {JOB_CLASSES.map((job) => (
                <div key={`equip-sum-${job.id}`} className="ff-panel-muted flex items-center justify-between gap-2 px-3 py-2 text-xs">
                  <span className="font-display font-bold text-ink">
                    {job.starterName} &rarr; {job.promotedName}
                  </span>
                  <span className="font-mono text-[11px] font-semibold text-gold">
                    {equipCategory === 'weapon'
                      ? `${job.equippableWeapons.base.length} base / ${job.equippableWeapons.base.length + job.equippableWeapons.promotedOnly.length} total`
                      : `${job.equippableArmor.base.length} base / ${job.equippableArmor.base.length + job.equippableArmor.promotedOnly.length} total`}
                  </span>
                </div>
              ))}
            </div>

            {/* Category + Subcategory + Search Controls */}
            <div className="flex flex-wrap items-center gap-2">
              <div className="flex items-center gap-1" role="group" aria-label="Equipment matrix category">
                <button
                  type="button"
                  aria-pressed={equipCategory === 'weapon'}
                  onClick={() => {
                    setEquipCategory('weapon');
                    setEquipSubCategory('all');
                  }}
                  className={`ff-btn px-3 py-1.5 text-xs ${equipCategory === 'weapon' ? 'ff-btn-navy' : ''}`}
                >
                  Weapons (40)
                </button>
                <button
                  type="button"
                  aria-pressed={equipCategory === 'armor'}
                  onClick={() => {
                    setEquipCategory('armor');
                    setEquipSubCategory('all');
                  }}
                  className={`ff-btn px-3 py-1.5 text-xs ${equipCategory === 'armor' ? 'ff-btn-navy' : ''}`}
                >
                  Armor &amp; Shields (40)
                </button>
              </div>

              <select
                aria-label="Filter equipment subcategory"
                value={equipSubCategory}
                onChange={(e) => setEquipSubCategory(e.target.value)}
                className="ff-select text-xs"
              >
                <option value="all">All Subcategories</option>
                {equipSubCategories.map((sub) => (
                  <option key={sub} value={sub}>
                    {sub}
                  </option>
                ))}
              </select>

              <div className="relative min-w-[180px] flex-1">
                <Search
                  className="pointer-events-none absolute left-3 top-2.5 h-3.5 w-3.5 text-ink-muted"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={equipQuery}
                  onChange={(e) => setEquipQuery(e.target.value)}
                  placeholder="Filter by item name, element, slayer, or class..."
                  className="ff-input pl-8 text-xs"
                  aria-label="Filter equipment matrix"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-[11px] text-ink-muted">
              <span>Legend:</span>
              <span className="ff-pill recovery-always">Both = Starter &amp; Promoted</span>
              <span className="ff-pill recovery-prep">Promoted Name = Post-Class Change Only</span>
              <span>— = Cannot Equip</span>
            </div>

            <div className="w-full overflow-x-auto rounded-md border ff-divider">
              <table className="w-full min-w-[740px] border-collapse text-left text-xs">
                <thead>
                  <tr className="ff-panel-muted border-b ff-divider font-mono text-[11px] text-ink">
                    <th scope="col" className="px-3 py-2 font-bold">Item ({filteredEquipmentRows.length})</th>
                    <th scope="col" className="px-2.5 py-2 font-bold">Type &amp; Stats</th>
                    {JOB_CLASSES.map((job) => (
                      <th key={`eq-hdr-${job.id}`} scope="col" className="px-2 py-2 text-center font-bold">
                        {job.starterName.split(' ')[0]} / {SHORT_PROMOTED_LABELS[job.id]}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y ff-divider">
                  {filteredEquipmentRows.map((item) => (
                    <tr key={`eq-row-${item.id}`} className="bg-[var(--bg-panel)]">
                      <th scope="row" className="px-3 py-2 font-semibold text-ink">
                        <span className="block">{item.name}</span>
                        {item.castsSpell && (
                          <span className="font-mono text-[10px] font-bold text-gold">
                            Casts {item.castsSpell}
                          </span>
                        )}
                      </th>
                      <td className="px-2.5 py-2 text-ink-secondary">
                        <span className="block font-mono text-[11px] font-semibold text-ink">
                          {item.stats}
                        </span>
                        <span className="block text-[11px] text-ink-muted">{item.subCategory}</span>
                      </td>
                      {JOB_CLASSES.map((job) => {
                        const lookup = jobEquipLookup.get(job.id);
                        const isBase =
                          equipCategory === 'weapon'
                            ? lookup?.baseWeapons.has(item.name)
                            : lookup?.baseArmor.has(item.name);
                        const isPromo =
                          equipCategory === 'weapon'
                            ? lookup?.promoWeapons.has(item.name)
                            : lookup?.promoArmor.has(item.name);

                        return (
                          <td key={`${item.id}-${job.id}`} className="px-2 py-2 text-center">
                            {isBase ? (
                              <span className="ff-pill recovery-always text-[10px]">Both</span>
                            ) : isPromo ? (
                              <span className="ff-pill recovery-prep text-[10px]">
                                {SHORT_PROMOTED_LABELS[job.id]}
                              </span>
                            ) : (
                              <span className="font-mono text-ink-muted">—</span>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 3: Monk / Master Exact PR Unarmed & Per-Slot Armor-Drop Reference */}
        {matrixTab === 'monk' && (
          <div
            id="party-matrix-panel-monk"
            role="tabpanel"
            aria-labelledby="party-matrix-tab-monk"
            className="space-y-5 p-4 sm:p-5"
          >
            <div className="ff-panel-muted space-y-1.5 border-l-4 border-l-emerald-600 p-3.5 text-xs leading-relaxed dark:border-l-emerald-400">
              <p className="font-display text-sm font-bold text-ink">
                Two Critical Pixel Remaster Monk / Master Rules (All Division Floors)
              </p>
              <p className="text-ink-secondary">
                <strong className="text-ink">1. Go Bare-Handed at Lv. 10+:</strong> Unarmed attacks strike with <strong className="text-ink">2× hit count</strong> and <strong className="text-ink">Crit = Current Level%</strong>, beating Nunchaku (12 ATK, 1% crit) and Iron Nunchaku (16 ATK, 9% crit) from Lv.10 onward. (For single-hit ATK comparison, Master passes Iron Nunchaku around ~Lv.15 and Masamune around ~Lv.85.)
              </p>
              <p className="text-ink-secondary">
                <strong className="text-ink">2. Independent Per-Slot Armor Evaluation:</strong> Unlike NES, Pixel Remaster computes each empty armor slot independently—so you <strong className="text-ink">CAN keep Ribbon (Helm) and Protect Ring (Gloves) equipped</strong> for full elemental, status, and Instant-Death protection without losing empty-body natural DEF!
              </p>
            </div>

            {/* Exact PR Formulas Table */}
            <div className="w-full overflow-x-auto rounded-md border ff-divider">
              <table className="w-full min-w-[640px] border-collapse text-left text-xs">
                <thead>
                  <tr className="ff-panel-muted border-b ff-divider font-mono text-[11px] text-ink">
                    <th scope="col" className="px-3 py-2 font-bold">Metric / Slot</th>
                    <th scope="col" className="px-3 py-2 font-bold">Monk Formula</th>
                    <th scope="col" className="px-3 py-2 font-bold">Master Formula</th>
                    <th scope="col" className="px-3 py-2 font-bold">PR Practical Guidance</th>
                  </tr>
                </thead>
                <tbody className="divide-y ff-divider">
                  {MONK_UNARMED_FORMULAS.map((row) => (
                    <tr key={row.id} className="bg-[var(--bg-panel)]">
                      <th scope="row" className="px-3 py-2.5 font-semibold text-ink">
                        {row.metric}
                      </th>
                      <td className="px-3 py-2.5 font-mono font-semibold text-sky-800 dark:text-sky-300">
                        {row.monkFormula}
                      </td>
                      <td className="px-3 py-2.5 font-mono font-semibold text-gold">
                        {row.masterFormula}
                      </td>
                      <td className="px-3 py-2.5 text-ink-secondary">{row.tacticalNote}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Computed Minimum-Growth Checkpoints */}
            <div className="space-y-2">
              <h3 className="font-display text-sm font-bold text-ink">
                Computed Minimum-Growth Unarmed &amp; Empty-Slot Checkpoints
              </h3>
              <p className="text-xs text-ink-muted">
                Using guaranteed minimum PR level-up stats (actual runs with random bonus growths often reach higher STA/STR earlier).
              </p>
              <div className="w-full overflow-x-auto rounded-md border ff-divider">
                <table className="w-full min-w-[600px] border-collapse text-left text-xs">
                  <thead>
                    <tr className="ff-panel-muted border-b ff-divider font-mono text-[11px] text-ink">
                      <th scope="col" className="px-3 py-2 font-bold">Checkpoint</th>
                      <th scope="col" className="px-2 py-2 text-center font-bold">Min STA / STR</th>
                      <th scope="col" className="px-2 py-2 text-center font-bold">Monk ATK (2×)</th>
                      <th scope="col" className="px-2 py-2 text-center font-bold">Master ATK (2×)</th>
                      <th scope="col" className="px-2 py-2 text-center font-bold">Unarmed Crit</th>
                      <th scope="col" className="px-2 py-2 text-center font-bold">Empty Body DEF (M / Ma)</th>
                      <th scope="col" className="px-2 py-2 text-center font-bold">Empty Helm / Gloves DEF</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y ff-divider">
                    {MONK_MILESTONE_SAMPLES.map((sample) => (
                      <tr key={sample.level} className="bg-[var(--bg-panel)]">
                        <th scope="row" className="px-3 py-2 font-semibold text-ink">
                          {sample.level}
                        </th>
                        <td className="px-2 py-2 text-center font-mono text-ink-secondary">
                          {sample.sta} / {sample.str}
                        </td>
                        <td className="px-2 py-2 text-center font-mono font-bold text-sky-800 dark:text-sky-300">
                          {sample.monkAtk}
                        </td>
                        <td className="px-2 py-2 text-center font-mono font-bold text-gold">
                          {sample.masterAtk}
                        </td>
                        <td className="px-2 py-2 text-center font-mono font-semibold text-emerald-800 dark:text-emerald-300">
                          {sample.crit}
                        </td>
                        <td className="px-2 py-2 text-center font-mono text-ink">
                          {sample.monkBodyDef} / {sample.masterBodyDef}
                        </td>
                        <td className="px-2 py-2 text-center font-mono text-ink-secondary">
                          {sample.helmGloveDef} ea
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Tab 4: PR Core Mechanics & Fixes */}
        {matrixTab === 'mechanics' && (
          <div
            id="party-matrix-panel-mechanics"
            role="tabpanel"
            aria-labelledby="party-matrix-tab-mechanics"
            className="grid gap-3 p-4 md:grid-cols-2 sm:p-5"
          >
            {PR_CORE_MECHANICS.map((mech) => (
              <article key={mech.id} className="ff-panel space-y-2 p-3.5">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <h3 className="font-display text-sm font-bold text-ink">{mech.title}</h3>
                  <span className={`ff-pill ${MECHANIC_CATEGORY_BADGES[mech.category]}`}>
                    {mech.category}
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-ink-secondary">
                  <strong className="text-ink">PR Rule:</strong> {mech.prBehavior}
                </p>
                <p className="text-xs leading-relaxed text-ink-muted">
                  <strong className="text-ink-secondary">Takeaway:</strong> {mech.comparisonNote}
                </p>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
