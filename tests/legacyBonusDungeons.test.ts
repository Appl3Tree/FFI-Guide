import { afterEach, describe, expect, it } from 'vitest';
import {
  ALL_LEGACY_BOSS_IDS,
  CHRONODIA_VARIANTS,
  LABYRINTH_CHALLENGES,
  LABYRINTH_FLOOR_GROUPS,
  LABYRINTH_MECHANICS_RULES,
  LABYRINTH_OF_TIME_OVERVIEW,
  LABYRINTH_SACRIFICE_OPTIONS,
  LEGACY_EDITION_MATRIX,
  LEGACY_EXCLUSIVE_GEAR,
  SOUL_OF_CHAOS_DUNGEONS,
  SOUL_OF_CHAOS_RULES,
} from '../src/data/legacyBonusDungeons';
import { ALL_PROGRESS_IDS, getPlaystyleIds } from '../src/data/progressIds';
import { COMPANION_KEY } from '../src/lib/companionStorage';
import {
  ALLOWED_LEGACY_BOSS_IDS,
  LEGACY_BONUS_STORAGE_KEY,
  loadLegacyBonusChecked,
  MAX_LEGACY_STORAGE_BYTES,
  sanitizeLegacyChecked,
  saveLegacyBonusChecked,
} from '../src/lib/legacyBonusStorage';
import { STORAGE_KEY } from '../src/lib/storage';

const SPOILER_ONLY_KEYS: Record<string, true> = {
  spoilerName: true,
  attachmentsSpoiler: true,
};

function collectStrings(
  value: unknown,
  options: { excludeSpoilerFields?: boolean } = {},
  out: { path: string; text: string }[] = [],
  path = 'root',
): { path: string; text: string }[] {
  if (typeof value === 'string') {
    out.push({ path, text: value });
    return out;
  }
  if (Array.isArray(value)) {
    value.forEach((item, index) =>
      collectStrings(item, options, out, `${path}[${index}]`),
    );
    return out;
  }
  if (value && typeof value === 'object') {
    for (const [key, nested] of Object.entries(value)) {
      if (options.excludeSpoilerFields && Object.hasOwn(SPOILER_ONLY_KEYS, key)) {
        continue;
      }
      collectStrings(nested, options, out, `${path}.${key}`);
    }
  }
  return out;
}

const ALL_EXPORTED_DATA = {
  LEGACY_EDITION_MATRIX,
  SOUL_OF_CHAOS_RULES,
  SOUL_OF_CHAOS_DUNGEONS,
  LABYRINTH_OF_TIME_OVERVIEW,
  LABYRINTH_SACRIFICE_OPTIONS,
  LABYRINTH_MECHANICS_RULES,
  LABYRINTH_FLOOR_GROUPS,
  LABYRINTH_CHALLENGES,
  CHRONODIA_VARIANTS,
  LEGACY_EXCLUSIVE_GEAR,
  ALL_LEGACY_BOSS_IDS,
};

describe('FF I Legacy Bonus Dungeons data integrity (Soul of Chaos & Labyrinth of Time)', () => {
  it('verifies edition availability matrix across all 6 releases with zero Pixel Remaster or 2012 Android conflation', () => {
    expect(LEGACY_EDITION_MATRIX).toHaveLength(6);

    const gba = LEGACY_EDITION_MATRIX.find((row) => /GBA/i.test(row.edition));
    const psp = LEGACY_EDITION_MATRIX.find((row) => /PSP/i.test(row.edition));
    const iosWp3ds = LEGACY_EDITION_MATRIX.find((row) =>
      /iOS.*Windows Phone.*3DS/i.test(row.edition),
    );
    const android2012 = LEGACY_EDITION_MATRIX.find((row) =>
      /2012 Android/i.test(row.edition),
    );
    const pixelRemaster = LEGACY_EDITION_MATRIX.find((row) =>
      /Pixel Remaster/i.test(row.edition),
    );
    const classic = LEGACY_EDITION_MATRIX.find((row) =>
      /NES/i.test(row.edition),
    );

    expect(gba).toMatchObject({ soulOfChaos: true, labyrinthOfTime: false });
    expect(psp).toMatchObject({ soulOfChaos: true, labyrinthOfTime: true });
    expect(iosWp3ds).toMatchObject({ soulOfChaos: true, labyrinthOfTime: true });
    expect(android2012).toMatchObject({ soulOfChaos: false, labyrinthOfTime: false });
    expect(pixelRemaster).toMatchObject({ soulOfChaos: false, labyrinthOfTime: false });
    expect(classic).toMatchObject({ soulOfChaos: false, labyrinthOfTime: false });
  });

  it('enforces exact cardinalities for Soul of Chaos, Labyrinth of Time, Chronodia, and legacy gear', () => {
    // 4 Soul of Chaos dungeons totaling 75 floors (5 + 10 + 20 + 40) and 16 bosses
    expect(SOUL_OF_CHAOS_DUNGEONS).toHaveLength(4);
    expect(SOUL_OF_CHAOS_DUNGEONS.map((d) => d.id)).toEqual([
      'soc-earthgift-shrine',
      'soc-hellfire-chasm',
      'soc-lifespring-grotto',
      'soc-whisperwind-cove',
    ]);
    expect(SOUL_OF_CHAOS_DUNGEONS.map((d) => d.floors)).toEqual([5, 10, 20, 40]);
    const totalFloors = SOUL_OF_CHAOS_DUNGEONS.reduce((sum, d) => sum + d.floors, 0);
    expect(totalFloors).toBe(75);

    const socBosses = SOUL_OF_CHAOS_DUNGEONS.flatMap((d) => d.bosses);
    expect(socBosses).toHaveLength(16);
    expect(SOUL_OF_CHAOS_RULES.length).toBeGreaterThanOrEqual(6);

    // 14 Labyrinth sacrifice options, 6 floor groups, 30 sequential challenges (1..30)
    expect(LABYRINTH_SACRIFICE_OPTIONS).toHaveLength(14);
    expect(LABYRINTH_MECHANICS_RULES).toHaveLength(6);
    expect(LABYRINTH_FLOOR_GROUPS).toHaveLength(6);
    expect(LABYRINTH_CHALLENGES).toHaveLength(30);

    const floorGroupSet = new Set<string>(LABYRINTH_FLOOR_GROUPS);
    LABYRINTH_CHALLENGES.forEach((challenge, idx) => {
      const expectedNum = idx + 1;
      expect(challenge.number).toBe(expectedNum);
      expect(challenge.id).toBe(`lot-trial-${String(expectedNum).padStart(2, '0')}`);
      expect(floorGroupSet.has(challenge.floorGroup)).toBe(true);
    });

    // 8 Chronodia variants (#196..#203)
    expect(CHRONODIA_VARIANTS).toHaveLength(8);
    expect(CHRONODIA_VARIANTS.map((c) => c.bestiaryNo)).toEqual([
      '196',
      '197',
      '198',
      '199',
      '200',
      '201',
      '202',
      '203',
    ]);
    expect(CHRONODIA_VARIANTS.map((c) => c.id)).toEqual([
      'chronodia-196',
      'chronodia-197',
      'chronodia-198',
      'chronodia-199',
      'chronodia-200',
      'chronodia-201',
      'chronodia-202',
      'chronodia-203',
    ]);

    // >=30 unique legacy exclusive gear items prefixed with 'legacy-gear-'
    expect(LEGACY_EXCLUSIVE_GEAR.length).toBeGreaterThanOrEqual(30);
    const gearIds = LEGACY_EXCLUSIVE_GEAR.map((g) => g.id);
    expect(new Set(gearIds).size).toBe(LEGACY_EXCLUSIVE_GEAR.length);
    for (const id of gearIds) {
      expect(id.startsWith('legacy-gear-')).toBe(true);
    }

    // 24 total legacy boss IDs (16 Soul of Chaos + 8 Chronodia), all unique
    expect(ALL_LEGACY_BOSS_IDS).toHaveLength(24);
    expect(new Set(ALL_LEGACY_BOSS_IDS).size).toBe(24);
  });

  it('maintains strict ID isolation from Pixel Remaster progress IDs (296 True 100% / 312 total, zero overlap)', () => {
    expect(getPlaystyleIds('100%')).toHaveLength(296);
    expect(ALL_PROGRESS_IDS).toHaveLength(312);

    const progressIdSet = new Set(ALL_PROGRESS_IDS);
    const allLegacyIds = [
      ...SOUL_OF_CHAOS_RULES.map((r) => r.id),
      ...SOUL_OF_CHAOS_DUNGEONS.map((d) => d.id),
      ...SOUL_OF_CHAOS_DUNGEONS.flatMap((d) => d.bosses.map((b) => b.id)),
      ...LABYRINTH_MECHANICS_RULES.map((r) => r.id),
      ...LABYRINTH_CHALLENGES.map((c) => c.id),
      ...CHRONODIA_VARIANTS.map((c) => c.id),
      ...LEGACY_EXCLUSIVE_GEAR.map((g) => g.id),
    ];

    expect(new Set(allLegacyIds).size).toBe(allLegacyIds.length);

    const collisions = allLegacyIds.filter((id) => progressIdSet.has(id));
    expect(collisions).toEqual([]);
  });

  it('preserves verified ground-truth item sources, one-time chests, and bug caveats', () => {
    // Maximillian is exclusively from Labyrinth of Time (#196), NOT Soul of Chaos
    const maximillian = LEGACY_EXCLUSIVE_GEAR.find((g) => g.name === 'Maximillian');
    expect(maximillian).toBeDefined();
    expect(maximillian?.source).toBe('Labyrinth of Time');
    expect(maximillian?.editionAvailability).toBe('PSP / Old iOS / WP / JP 3DS Only');
    expect(maximillian?.acquisition).toContain('#196');

    const chronodia196 = CHRONODIA_VARIANTS.find((c) => c.bestiaryNo === '196');
    expect(chronodia196?.guaranteedDrop).toBe('Maximillian');
    expect(chronodia196?.hp).toBe('30,000');

    // Angel's Ring is flagged as unobtainable due to Whisperwind Cove B33 floor-table bug
    const angelsRing = LEGACY_EXCLUSIVE_GEAR.find((g) => g.name === "Angel's Ring");
    expect(angelsRing).toBeDefined();
    expect(angelsRing?.source).toBe('Whisperwind Cove');
    expect(angelsRing?.caveat).toMatch(/unobtainable/i);

    const whisperwind = SOUL_OF_CHAOS_DUNGEONS.find((d) => d.id === 'soc-whisperwind-cove');
    expect(whisperwind?.bugWarning).toMatch(/Angel's Ring.*unobtainable/i);

    // 4th Ribbon behind Rubicante in Hellfire Chasm B10
    const hellfire = SOUL_OF_CHAOS_DUNGEONS.find((d) => d.id === 'soc-hellfire-chasm');
    const rubicante = hellfire?.bosses.find((b) => b.id === 'soc-boss-rubicante');
    const fourthRibbon = LEGACY_EXCLUSIVE_GEAR.find((g) => g.name === '4th Ribbon');
    expect(hellfire?.oneTimeBossChest).toMatch(/4th Ribbon.*Rubicante/i);
    expect(rubicante?.oneTimeChest).toMatch(/4th Ribbon.*Rubicante/i);
    expect(fourthRibbon?.source).toBe('Hellfire Chasm');
    expect(fourthRibbon?.acquisition).toMatch(/Rubicante.*B10/i);

    // Hero's Shield behind Shinryu in Lifespring Grotto B20
    const lifespring = SOUL_OF_CHAOS_DUNGEONS.find((d) => d.id === 'soc-lifespring-grotto');
    const shinryu = lifespring?.bosses.find((b) => b.id === 'soc-boss-shinryu');
    const herosShield = LEGACY_EXCLUSIVE_GEAR.find((g) => g.name === "Hero's Shield");
    expect(lifespring?.oneTimeBossChest).toMatch(/Hero's Shield.*Shinryu/i);
    expect(shinryu?.oneTimeChest).toMatch(/Hero's Shield.*Shinryu/i);
    expect(herosShield?.source).toBe('Lifespring Grotto');
    expect(herosShield?.acquisition).toMatch(/Shinryu.*B20/i);

    // Ultima Weapon behind Death Gaze in Whisperwind Cove B40
    const deathGaze = whisperwind?.bosses.find((b) => b.id === 'soc-boss-death-gaze');
    const ultimaWeapon = LEGACY_EXCLUSIVE_GEAR.find((g) => g.name === 'Ultima Weapon');
    expect(whisperwind?.oneTimeBossChest).toMatch(/Ultima Weapon.*Death Gaze/i);
    expect(deathGaze?.oneTimeChest).toMatch(/Ultima Weapon.*Death Gaze/i);
    expect(ultimaWeapon?.source).toBe('Whisperwind Cove');
    expect(ultimaWeapon?.acquisition).toMatch(/Death Gaze.*B40/i);

    // All 13 one-time Labyrinth chests appear exclusively on challenges #4, #16, #17, and #24
    const chestChallenges = LABYRINTH_CHALLENGES.filter((c) => Boolean(c.oneTimeChests));
    expect(chestChallenges.map((c) => c.number)).toEqual([4, 16, 17, 24]);

    // Complete Chronodia #203 HP, drop, and spoiler field separation
    const chronodia203 = CHRONODIA_VARIANTS.find((c) => c.bestiaryNo === '203');
    expect(chronodia203?.hp).toBe('42,000');
    expect(chronodia203?.guaranteedDrop).toBe("Barbarian's Sword");
    expect(chronodia203?.attachmentsSafe).not.toMatch(/Chaos/i);
    expect(chronodia203?.attachmentsSpoiler).toContain("Chaos's Head");
  });

  it('prevents spoiler leaks in all non-spoiler fields', () => {
    const safeStrings = collectStrings(ALL_EXPORTED_DATA, {
      excludeSpoilerFields: true,
    });

    const forbiddenSpoilerPattern =
      /Bahamut|Rematch|2,000 Years Ago|Present & Past|Finale Past|Past Finale/i;

    for (const { path, text } of safeStrings) {
      expect(
        forbiddenSpoilerPattern.test(text),
        `Spoiler leak in ${path}: "${text}"`,
      ).toBe(false);

      // Ensure 'Chaos' only appears inside official non-spoiler place/mode names
      const strippedSafeChaos = text.replace(
        /Soul of Chaos|Chaos Shrine|Original Chaos/gi,
        '',
      );
      expect(
        /\bChaos\b/i.test(strippedSafeChaos),
        `Unredacted final boss name "Chaos" in ${path}: "${text}"`,
      ).toBe(false);
    }
  });

  it('enforces plain 13+ player voice with zero developer jargon or forbidden acronyms', () => {
    const allStrings = collectStrings(ALL_EXPORTED_DATA);

    const forbiddenVoicePattern =
      /\b(AoE|DPS|RNG|MDEF|EVA|ACC|datamined|PONR|canonical|hydration|telemetry|monolith|payload|schema|bi-directional|unverified|unknown|TODO|TBD|single-source|GameFAQs)\b/i;

    for (const { path, text } of allStrings) {
      expect(
        forbiddenVoicePattern.test(text),
        `Forbidden jargon/acronym in ${path}: "${text}"`,
      ).toBe(false);
    }
  });
});

describe('FF I legacyBonusStorage security, allowlist parity, resilience & key isolation', () => {
  const originalWindowDesc = Object.getOwnPropertyDescriptor(globalThis, 'window');

  afterEach(() => {
    if (originalWindowDesc) {
      Object.defineProperty(globalThis, 'window', originalWindowDesc);
    } else {
      delete (globalThis as Record<string, unknown>).window;
    }
  });

  function installStorage(storageOrGetter: Storage | (() => Storage)): void {
    const win = {};
    if (typeof storageOrGetter === 'function') {
      Object.defineProperty(win, 'localStorage', {
        configurable: true,
        get: storageOrGetter,
      });
    } else {
      Object.defineProperty(win, 'localStorage', {
        configurable: true,
        value: storageOrGetter,
      });
    }
    Object.defineProperty(globalThis, 'window', {
      configurable: true,
      writable: true,
      value: win,
    });
  }

  function makeMemoryStorage(throwOnSet = false): Storage & { dump: () => Map<string, string> } {
    const store = new Map<string, string>();
    return {
      get length() {
        return store.size;
      },
      clear: () => store.clear(),
      getItem: (k: string) => (store.has(k) ? (store.get(k) ?? null) : null),
      key: (i: number) => Array.from(store.keys())[i] ?? null,
      removeItem: (k: string) => {
        store.delete(k);
      },
      setItem: (k: string, v: string) => {
        if (throwOnSet) throw new Error('QuotaExceededError');
        store.set(k, String(v));
      },
      dump: () => store,
    };
  }

  it('keeps ALLOWED_LEGACY_BOSS_IDS strictly equal to ALL_LEGACY_BOSS_IDS (24 IDs)', () => {
    expect(ALLOWED_LEGACY_BOSS_IDS.size).toBe(24);
    expect([...ALLOWED_LEGACY_BOSS_IDS].sort()).toEqual([...ALL_LEGACY_BOSS_IDS].sort());
  });

  it('rejects prototype pollution, unknown/out-of-range IDs, non-booleans, and non-plain objects', () => {
    const hostile = JSON.parse(
      '{"__proto__":true,"constructor":true,"prototype":true,"toString":true,"hasOwnProperty":true,"soc-boss-fake":true,"chronodia-000":true,"chronodia-999":true,"soc-boss-omega":false,"soc-boss-shinryu":"yes","chronodia-203":true}',
    );
    const cleaned = sanitizeLegacyChecked(hostile);
    expect(Object.getPrototypeOf(cleaned)).toBeNull();
    expect(Object.keys(cleaned)).toEqual(['chronodia-203']);
    expect(cleaned['chronodia-203']).toBe(true);
    expect(Object.keys(sanitizeLegacyChecked(['chronodia-203']))).toEqual([]);
    expect(Object.keys(sanitizeLegacyChecked(null))).toEqual([]);
    expect(Object.keys(sanitizeLegacyChecked(new Date()))).toEqual([]);
  });

  it('handles empty, corrupt, oversized, throwing, and quota-exceeded localStorage safely with null-prototype returns', () => {
    const mem = makeMemoryStorage();
    installStorage(mem);

    // Empty storage -> null prototype
    const empty = loadLegacyBonusChecked();
    expect(Object.getPrototypeOf(empty)).toBeNull();
    expect(Object.keys(empty)).toEqual([]);

    // Corrupt JSON
    mem.setItem(LEGACY_BONUS_STORAGE_KEY, '{not-json');
    expect(Object.getPrototypeOf(loadLegacyBonusChecked())).toBeNull();
    expect(Object.keys(loadLegacyBonusChecked())).toEqual([]);

    // Oversized payload > MAX_LEGACY_STORAGE_BYTES
    mem.setItem(LEGACY_BONUS_STORAGE_KEY, `{"chronodia-203":true,"pad":"${'a'.repeat(MAX_LEGACY_STORAGE_BYTES)}"}`);
    expect(Object.keys(loadLegacyBonusChecked())).toEqual([]);

    // Throwing localStorage getter
    installStorage(() => {
      throw new Error('SecurityError');
    });
    expect(Object.getPrototypeOf(loadLegacyBonusChecked())).toBeNull();
    expect(() => saveLegacyBonusChecked({ 'chronodia-203': true })).not.toThrow();

    // QuotaExceededError on setItem
    installStorage(makeMemoryStorage(true));
    expect(() => saveLegacyBonusChecked({ 'chronodia-203': true })).not.toThrow();
  });

  it('isolates LEGACY_BONUS_STORAGE_KEY completely from Pixel Remaster STORAGE_KEY and COMPANION_KEY', () => {
    const mem = makeMemoryStorage();
    mem.setItem(STORAGE_KEY, '{"preserved":"pr"}');
    mem.setItem(COMPANION_KEY, '{"preserved":"companion"}');
    installStorage(mem);

    saveLegacyBonusChecked({ 'soc-boss-shinryu': true, 'soc-boss-fake': true });

    expect(mem.getItem(STORAGE_KEY)).toBe('{"preserved":"pr"}');
    expect(mem.getItem(COMPANION_KEY)).toBe('{"preserved":"companion"}');
    expect(loadLegacyBonusChecked()).toEqual(
      Object.assign(Object.create(null), { 'soc-boss-shinryu': true }),
    );
  });
});
