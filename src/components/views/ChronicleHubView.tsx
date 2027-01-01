import { useMemo } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Compass,
  Package,
  ShieldCheck,
  Sparkles,
  Trophy,
  Wand2,
} from 'lucide-react';
import { ACHIEVEMENTS } from '../../data/achievementsAndEditions';
import { BESTIARY } from '../../data/bestiary';
import { CHEST_LOCATIONS, SPELL_CASTING_GEAR } from '../../data/equipmentAndChests';
import { MAGIC_SPELLS } from '../../data/magicAndShops';
import { PLAYSTYLE_META, evaluateGate, getPlaystyleSummary } from '../../data/progressIds';
import { WALKTHROUGH_STEPS } from '../../data/walkthrough';
import type { ActiveView, GuidePlatform, PlaystyleMode } from '../../types/guide';
import { FourCrystalCrest } from '../ui/FourCrystalCrest';
import { PlaystyleSelect } from '../ui/PlaystyleSelect';
import { SpoilerText } from '../ui/SpoilerText';
import { WorldRouteSchematic } from '../ui/WorldRouteSchematic';

interface ChronicleHubViewProps {
  checked: Record<string, boolean>;
  playstyle: PlaystyleMode;
  spoilerSafe: boolean;
  platform: GuidePlatform;
  onChangePlaystyle: (mode: PlaystyleMode) => void;
  onChangePlatform: (platform: GuidePlatform) => void;
  onNavigate: (view: ActiveView, targetId?: string) => void;
}

export function ChronicleHubView({
  checked,
  playstyle,
  spoilerSafe,
  platform,
  onChangePlaystyle,
  onChangePlatform,
  onNavigate,
}: ChronicleHubViewProps) {
  const orderedSteps = useMemo(
    () => [...WALKTHROUGH_STEPS].sort((a, b) => a.order - b.order),
    [],
  );

  const activeSummary = useMemo(
    () => getPlaystyleSummary(playstyle, checked),
    [playstyle, checked],
  );

  const currentStep = useMemo(
    () => orderedSteps.find((s) => !checked[s.checkId]) ?? orderedSteps[orderedSteps.length - 1],
    [orderedSteps, checked],
  );

  const nextGate = useMemo(() => {
    for (const step of orderedSteps) {
      if (!step.gate) continue;
      const res = evaluateGate(step.gate, playstyle, checked);
      if (res.remainingIds.length > 0) {
        return { step, title: step.gate.title, remaining: res.remainingIds.length };
      }
    }
    return null;
  }, [orderedSteps, playstyle, checked]);

  const metrics = useMemo(() => {
    const stepsDone = orderedSteps.filter((s) => Boolean(checked[s.checkId])).length;
    const totalChests = CHEST_LOCATIONS.reduce((sum, loc) => sum + loc.chestCount, 0);
    const chestsDone = CHEST_LOCATIONS.reduce(
      (sum, loc) => sum + (checked[loc.id] ? loc.chestCount : 0),
      0,
    );
    const locationsDone = CHEST_LOCATIONS.filter((loc) => Boolean(checked[loc.id])).length;
    const bestiaryDone = BESTIARY.filter((m) => Boolean(checked[m.id])).length;
    const spellsDone = MAGIC_SPELLS.filter((sp) => Boolean(checked[sp.id])).length;
    const gearDone = SPELL_CASTING_GEAR.filter((g) => Boolean(checked[g.id])).length;
    const achievementsDone = ACHIEVEMENTS.filter((a) => Boolean(checked[a.id])).length;

    const crystalBossCheckIds = {
      earth: 'check-step-09',
      fire: 'check-step-10',
      water: 'check-step-14',
      wind: 'check-step-16',
    } as const;

    return {
      stepsDone,
      totalChests,
      chestsDone,
      locationsDone,
      bestiaryDone,
      spellsDone,
      gearDone,
      achievementsDone,
      earthLit: Boolean(checked[crystalBossCheckIds.earth]),
      fireLit: Boolean(checked[crystalBossCheckIds.fire]),
      waterLit: Boolean(checked[crystalBossCheckIds.water]),
      windLit: Boolean(checked[crystalBossCheckIds.wind]),
    };
  }, [orderedSteps, checked]);

  const crystals = [
    {
      key: 'earth',
      name: 'Earth Crystal',
      shrine: 'Cavern of Earth',
      lit: metrics.earthLit,
      pillClass: 'crystal-earth',
    },
    {
      key: 'fire',
      name: 'Fire Crystal',
      shrine: 'Mount Gulg',
      lit: metrics.fireLit,
      pillClass: 'crystal-fire',
    },
    {
      key: 'water',
      name: 'Water Crystal',
      shrine: 'Sunken Shrine',
      lit: metrics.waterLit,
      pillClass: 'crystal-water',
    },
    {
      key: 'wind',
      name: 'Wind Crystal',
      shrine: 'Flying Fortress',
      lit: metrics.windLit,
      pillClass: 'crystal-wind',
    },
  ] as const;

  return (
    <div className="space-y-6">
      {/* Hero Cornelian Command Window */}
      <section className="ff-window ff-window-hero overflow-hidden">
        <div className="ff-window-header px-5 py-5 sm:px-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <FourCrystalCrest className="h-12 w-12 shrink-0" decorative={false} />
              <div className="space-y-1">
                <p className="font-mono text-xs font-semibold uppercase tracking-widest text-amber-300">
                  Warriors of Light · Complete Companion
                </p>
                <h1 className="font-display text-2xl font-bold text-white sm:text-3xl">
                  Final Fantasy I · Four Crystals 100% Guide
                </h1>
                <p className="max-w-2xl text-xs leading-relaxed text-blue-100 sm:text-sm">
                  Pixel Remaster baseline with all 249 treasure chests, 128 bestiary entries, 64 spells,{' '}
                  {spoilerSafe ? 'Class Change' : 'Bahamut Class Change'}, 15-Puzzle, and 24 achievements—plus Dawn of Souls (GBA) &amp; 20th Anniversary (PSP) edition notes.
                </p>
              </div>
            </div>

            <div className="flex flex-col items-end gap-2">
              <div className="flex items-center gap-1.5" role="group" aria-label="Guide edition notes">
                <button
                  type="button"
                  aria-pressed={platform === 'pixel-remaster'}
                  onClick={() => onChangePlatform('pixel-remaster')}
                  className={`ff-rail-btn text-xs ${
                    platform === 'pixel-remaster' ? 'ff-rail-btn-active' : ''
                  }`}
                >
                  Pixel Remaster
                </button>
                <button
                  type="button"
                  aria-pressed={platform === 'gba-psp'}
                  onClick={() => onChangePlatform('gba-psp')}
                  className={`ff-rail-btn text-xs ${
                    platform === 'gba-psp' ? 'ff-rail-btn-active' : ''
                  }`}
                >
                  GBA / PSP Notes
                </button>
              </div>
            </div>
          </div>

          {/* Primary Resume & Progress Row */}
          <div className="mt-5 grid gap-4 border-t border-blue-300/25 pt-4 lg:grid-cols-3">
            <div className="space-y-1.5 lg:col-span-2">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-blue-100">
                <span className="font-semibold">
                  Active Goal: <strong className="text-amber-300">{PLAYSTYLE_META[playstyle].label}</strong>
                </span>
                <span className="font-mono font-bold text-white">
                  {activeSummary.done} / {activeSummary.total} ({activeSummary.percent}%)
                </span>
              </div>
              <progress
                className="ff-progress ff-progress-gold ff-progress-navy"
                value={activeSummary.done}
                max={Math.max(activeSummary.total, 1)}
                aria-label="Overall playstyle completion"
              />
              {currentStep && (
                <p className="text-xs text-blue-100">
                  <strong>Next Stop:</strong> Step #{String(currentStep.order).padStart(2, '0')} —{' '}
                  <SpoilerText
                    key={currentStep.id}
                    safeText={currentStep.title}
                    spoilerText={currentStep.spoilerTitle}
                    spoilerSafe={spoilerSafe}
                  />
                  {nextGate ? (
                    <span className="ml-2 font-mono text-amber-200">
                      · Next Gate: {nextGate.remaining} remaining
                    </span>
                  ) : (
                    <span className="ml-2 font-mono text-emerald-300">· All Prep Gates Cleared</span>
                  )}
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-start gap-2 lg:justify-end">
              {currentStep && (
                <button
                  type="button"
                  onClick={() => onNavigate('walkthrough', currentStep.id)}
                  className="ff-btn ff-btn-primary px-4 py-2.5 text-sm"
                >
                  <Compass className="h-4 w-4" aria-hidden="true" />
                  <span>Resume Walkthrough</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Four Crystals Status Strip */}
        <div className="grid gap-3 p-4 sm:grid-cols-2 lg:grid-cols-4 sm:p-5">
          {crystals.map((c) => (
            <div
              key={c.key}
              className={`ff-panel flex items-center justify-between gap-2 p-3 ${
                c.lit ? 'border-emerald-600/60 dark:border-emerald-400/60' : ''
              }`}
            >
              <div>
                <p className="font-display text-sm font-bold text-ink">{c.name}</p>
                <p className="text-xs text-ink-muted">{c.shrine}</p>
              </div>
              <span className={`ff-pill ${c.pillClass}`}>
                {c.lit ? 'Restored' : 'Dimmed'}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Playstyle Mode Selector Cards */}
      <section className="ff-window p-4 sm:p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-base font-bold text-ink">
              Choose Your Completion Playstyle
            </h2>
            <p className="text-xs text-ink-muted">
              Adjusts completion goals and preparation gate checklists on this device without changing your saved progress.
            </p>
          </div>
        </div>
        <PlaystyleSelect
          value={playstyle}
          onChange={onChangePlaystyle}
          checked={checked}
          variant="cards"
          idPrefix="hub-playstyle"
        />
      </section>

      {/* 6 Pillar Quick-Jump Cards */}
      <section aria-label="Completion pillars" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <button
          type="button"
          onClick={() => onNavigate('walkthrough')}
          className="ff-window group flex flex-col gap-2.5 p-4 text-left transition-colors hover:border-amber-500"
        >
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 font-display text-sm font-bold text-ink">
              <Compass className="h-4 w-4 text-gold" aria-hidden="true" />
              <span>Walkthrough</span>
            </span>
            <span className="font-mono text-xs font-bold text-gold">
              {metrics.stepsDone} / {orderedSteps.length}
            </span>
          </div>
          <progress
            className="ff-progress ff-progress-sm ff-progress-gold"
            value={metrics.stepsDone}
            max={Math.max(orderedSteps.length, 1)}
            aria-label="Walkthrough stops completed"
          />
          <p className="text-xs text-ink-muted">
            18 chronological stops with Focus Mode, Boss Quick-Cards, inline shops, and live prep gates.
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('chests')}
          className="ff-window group flex flex-col gap-2.5 p-4 text-left transition-colors hover:border-amber-500"
        >
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 font-display text-sm font-bold text-ink">
              <Package className="h-4 w-4 text-gold" aria-hidden="true" />
              <span>249 Chests</span>
            </span>
            <span className="font-mono text-xs font-bold text-gold">
              {metrics.chestsDone} / {metrics.totalChests}
            </span>
          </div>
          <progress
            className="ff-progress ff-progress-sm ff-progress-emerald"
            value={metrics.chestsDone}
            max={Math.max(metrics.totalChests, 1)}
            aria-label="Treasure chests collected"
          />
          <p className="text-xs text-ink-muted">
            {metrics.locationsDone} / {CHEST_LOCATIONS.length} locations cleared · 27 Mystic Key doors · 3 Ribbons.
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('bestiary')}
          className="ff-window group flex flex-col gap-2.5 p-4 text-left transition-colors hover:border-amber-500"
        >
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 font-display text-sm font-bold text-ink">
              <BookOpen className="h-4 w-4 text-gold" aria-hidden="true" />
              <span>Bestiary</span>
            </span>
            <span className="font-mono text-xs font-bold text-gold">
              {metrics.bestiaryDone} / {BESTIARY.length}
            </span>
          </div>
          <progress
            className="ff-progress ff-progress-sm ff-progress-crimson"
            value={metrics.bestiaryDone}
            max={Math.max(BESTIARY.length, 1)}
            aria-label="Bestiary entries logged"
          />
          <p className="text-xs text-ink-muted">
            All 128 Pixel Remaster monsters (
            {spoilerSafe ? '#001 Goblin to #128 Final Boss' : '#001 Goblin to #128 Chaos'}) including 1% Warmech bridge tips.
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('magic')}
          className="ff-window group flex flex-col gap-2.5 p-4 text-left transition-colors hover:border-amber-500"
        >
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 font-display text-sm font-bold text-ink">
              <Sparkles className="h-4 w-4 text-gold" aria-hidden="true" />
              <span>Magic &amp; Shops</span>
            </span>
            <span className="font-mono text-xs font-bold text-gold">
              {metrics.spellsDone} / {MAGIC_SPELLS.length}
            </span>
          </div>
          <progress
            className="ff-progress ff-progress-sm"
            value={metrics.spellsDone}
            max={Math.max(MAGIC_SPELLS.length, 1)}
            aria-label="Spells tracked"
          />
          <p className="text-xs text-ink-muted">
            32 White + 32 Black spells, all 8 towns + Desert Caravan tonics, and Inn/Sanctuary prices.
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('chests', 'spell-gear-section')}
          className="ff-window group flex flex-col gap-2.5 p-4 text-left transition-colors hover:border-amber-500"
        >
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 font-display text-sm font-bold text-ink">
              <Wand2 className="h-4 w-4 text-gold" aria-hidden="true" />
              <span>Spell-Casting Gear</span>
            </span>
            <span className="font-mono text-xs font-bold text-gold">
              {metrics.gearDone} / {SPELL_CASTING_GEAR.length}
            </span>
          </div>
          <progress
            className="ff-progress ff-progress-sm ff-progress-emerald"
            value={metrics.gearDone}
            max={Math.max(SPELL_CASTING_GEAR.length, 1)}
            aria-label="Spell-casting gear collected"
          />
          <p className="text-xs text-ink-muted">
            All 12 Battle -&gt; Item 0-MP items (Healing Staff, Giant&apos;s Gloves, White Robe, Thor&apos;s Hammer).
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('achievements')}
          className="ff-window group flex flex-col gap-2.5 p-4 text-left transition-colors hover:border-amber-500"
        >
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 font-display text-sm font-bold text-ink">
              <Trophy className="h-4 w-4 text-gold" aria-hidden="true" />
              <span>Trophies &amp; Editions</span>
            </span>
            <span className="font-mono text-xs font-bold text-gold">
              {metrics.achievementsDone} / {ACHIEVEMENTS.length}
            </span>
          </div>
          <progress
            className="ff-progress ff-progress-sm ff-progress-gold"
            value={metrics.achievementsDone}
            max={Math.max(ACHIEVEMENTS.length, 1)}
            aria-label="Achievements earned"
          />
          <p className="text-xs text-ink-muted">
            24 Steam / PlayStation trophies (23 on Xbox), 15-Puzzle unlock, and GBA / PSP Soul of Chaos deltas.
          </p>
        </button>
      </section>

      {/* Verified FF I Progression Schematic SVG */}
      <section className="ff-window p-4 sm:p-5" aria-label="Walkthrough route">
        <WorldRouteSchematic
          steps={orderedSteps}
          checked={checked}
          activeStepId={currentStep?.id}
          spoilerSafe={spoilerSafe}
          onSelectStep={(stepId) => onNavigate('walkthrough', stepId)}
        />
      </section>

      {/* Zero Permanent Missables & Key Baseline Callout */}
      <section className="ff-window p-5">
        <div className="flex items-start gap-3">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700 dark:text-emerald-300" aria-hidden="true" />
          <div className="space-y-2 text-xs leading-relaxed text-ink-secondary sm:text-sm">
            <h2 className="font-display text-base font-bold text-ink">
              Pixel Remaster 100% Baseline: Zero Permanent Missables
            </h2>
            <p>
              Every town, castle, Mystic Key treasury (27 locked chests), and dungeon remains revisitable indefinitely—and clearing the final boss unlocks a clear-star save for post-game cleanup. For the smoothest single-pass 100% run, follow the live{' '}
              <strong className="text-ink">Before You Leave</strong> preparation gates to clear all 249 chests, grab all 3 Ribbons,{' '}
              {spoilerSafe ? 'complete Class Change' : 'promote at Bahamut'}, and hunt <strong className="text-ink">#118 Warmech (1% bridge spawn)</strong> before leaving the Flying Fortress.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <span className="ff-pill recovery-always">
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Boosts (0x–4x EXP/Gil) never disable achievements</span>
              </span>
              <span className="ff-pill recovery-revisitable">
                <span>Keep Encounters ON while finishing 128 Bestiary &amp; 500 Kills</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Clearly Fenced Optional GBA / PSP Legacy Bonus Dungeons Entry */}
      <section
        className={`ff-window p-5 ${
          platform === 'gba-psp' ? 'border-purple-600/60 dark:border-purple-400/60' : ''
        }`}
        aria-label="Optional GBA and PSP legacy bonus dungeons"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-gold">
              Optional Legacy Editions · Not in Pixel Remaster
            </p>
            <h2 className="font-display text-base font-bold text-ink">
              Playing GBA Dawn of Souls or PSP 20th Anniversary?
            </h2>
            <p className="max-w-2xl text-xs leading-relaxed text-ink-secondary">
              Open the fenced Legacy Bonus guide for all 4 <strong>Soul of Chaos</strong> shrines (16 guest bosses, floor layouts &amp; exclusive gear) and the PSP / delisted iOS <strong>Labyrinth of Time</strong> (30 puzzle rooms, Blue/Red seal routes &amp; all 8 <strong>Chronodia</strong> forms). Kept completely separate from your 296 Pixel Remaster save.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-2">
            <button
              type="button"
              onClick={() => onNavigate('legacy-bonus', 'soul-of-chaos')}
              className="ff-btn ff-btn-navy px-3 py-2 text-xs"
            >
              <span>Soul of Chaos (4)</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('legacy-bonus', 'labyrinth-of-time')}
              className="ff-btn px-3 py-2 text-xs"
            >
              <span>Labyrinth of Time</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
