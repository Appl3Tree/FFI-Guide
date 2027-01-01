export const LEGACY_BONUS_STORAGE_KEY = 'ff1-guide-legacy-bonus-v1';
export const MAX_LEGACY_STORAGE_BYTES = 4096;

export const ALLOWED_LEGACY_BOSS_IDS: ReadonlySet<string> = new Set([
  'soc-boss-cerberus',
  'soc-boss-two-headed-dragon',
  'soc-boss-echidna',
  'soc-boss-ahriman',
  'soc-boss-scarmiglione',
  'soc-boss-cagnazzo',
  'soc-boss-barbariccia',
  'soc-boss-rubicante',
  'soc-boss-gilgamesh',
  'soc-boss-atomos',
  'soc-boss-omega',
  'soc-boss-shinryu',
  'soc-boss-typhon',
  'soc-boss-orthros',
  'soc-boss-phantom-train',
  'soc-boss-death-gaze',
  'chronodia-196',
  'chronodia-197',
  'chronodia-198',
  'chronodia-199',
  'chronodia-200',
  'chronodia-201',
  'chronodia-202',
  'chronodia-203',
]);

function createEmptyChecked(): Record<string, boolean> {
  return Object.create(null) as Record<string, boolean>;
}

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return false;
  }
  const proto = Object.getPrototypeOf(value);
  return proto === Object.prototype || proto === null;
}

function getSafeLocalStorage(): Storage | null {
  if (typeof window === 'undefined') return null;
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

export function sanitizeLegacyChecked(raw: unknown): Record<string, boolean> {
  const out = createEmptyChecked();
  if (!isPlainRecord(raw)) {
    return out;
  }
  for (const [key, val] of Object.entries(raw)) {
    if (
      val === true &&
      ALLOWED_LEGACY_BOSS_IDS.has(key) &&
      key !== '__proto__' &&
      key !== 'constructor' &&
      key !== 'prototype'
    ) {
      out[key] = true;
    }
  }
  return out;
}

export function loadLegacyBonusChecked(): Record<string, boolean> {
  const storage = getSafeLocalStorage();
  if (!storage) return createEmptyChecked();
  try {
    const raw = storage.getItem(LEGACY_BONUS_STORAGE_KEY);
    if (!raw || raw.length > MAX_LEGACY_STORAGE_BYTES) {
      return createEmptyChecked();
    }
    return sanitizeLegacyChecked(JSON.parse(raw));
  } catch {
    return createEmptyChecked();
  }
}

export function saveLegacyBonusChecked(checked: Record<string, boolean>): void {
  const storage = getSafeLocalStorage();
  if (!storage) return;
  try {
    const clean = sanitizeLegacyChecked(checked);
    storage.setItem(LEGACY_BONUS_STORAGE_KEY, JSON.stringify(clean));
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}
