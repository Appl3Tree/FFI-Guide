import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import {
  auth,
  db,
  firebaseEnabled,
  googleProvider,
  GUIDE_SLUG,
} from '../src/lib/firebase';
import { firebaseAuthOrigin } from '../src/lib/firebaseAuthDomain';
import {
  createDefaultState,
  exportBackupJson,
  loadLocalState,
  MAX_BACKUP_BYTES,
  MAX_CHECKED_KEYS,
  MAX_NOTES_LENGTH,
  parseBackupJson,
  sanitizeChecked,
  sanitizeState,
  saveLocalState,
  STORAGE_KEY,
} from '../src/lib/storage';

const JARGON_PATTERN =
  /firebase|firestore|localstorage|\bjson\b|\buid\b|schema|regex|\bslug\b/i;

class MemoryStorage implements Storage {
  private readonly store = new Map<string, string>();

  get length(): number {
    return this.store.size;
  }

  clear(): void {
    this.store.clear();
  }

  getItem(key: string): string | null {
    return this.store.has(key) ? (this.store.get(key) ?? null) : null;
  }

  key(index: number): string | null {
    return Array.from(this.store.keys())[index] ?? null;
  }

  removeItem(key: string): void {
    this.store.delete(key);
  }

  setItem(key: string, value: string): void {
    this.store.set(key, String(value));
  }
}

let originalWindowDescriptor: PropertyDescriptor | undefined;
let mockStorage: MemoryStorage;

function installMockWindow(storage: Storage | (() => Storage)): void {
  const mockWin: Record<string, unknown> = {};
  if (typeof storage === 'function') {
    Object.defineProperty(mockWin, 'localStorage', {
      configurable: true,
      get: storage,
    });
  } else {
    Object.defineProperty(mockWin, 'localStorage', {
      configurable: true,
      value: storage,
    });
  }

  Object.defineProperty(globalThis, 'window', {
    configurable: true,
    writable: true,
    value: mockWin,
  });
}

describe('firebaseAuthOrigin & firebase config defaults', () => {
  it('validates authDomain hostnames and blocks CSP injection payloads', () => {
    expect(firebaseAuthOrigin('ff1-guide.firebaseapp.com')).toBe(
      'https://ff1-guide.firebaseapp.com',
    );
    expect(firebaseAuthOrigin('  FF1-Guide.FirebaseApp.COM  ')).toBe(
      'https://ff1-guide.firebaseapp.com',
    );
    expect(firebaseAuthOrigin('')).toBeNull();
    expect(firebaseAuthOrigin('   ')).toBeNull();
    expect(firebaseAuthOrigin('localhost')).toBeNull();
    expect(firebaseAuthOrigin('https://ff1-guide.firebaseapp.com')).toBeNull();
    expect(
      firebaseAuthOrigin('ff1.firebaseapp.com; script-src https://evil.test'),
    ).toBeNull();
    expect(firebaseAuthOrigin('ff1.firebaseapp.com/path')).toBeNull();
    expect(firebaseAuthOrigin('ff1.firebaseapp.com:443')).toBeNull();
    expect(firebaseAuthOrigin('-bad.firebaseapp.com')).toBeNull();
    expect(firebaseAuthOrigin('bad..firebaseapp.com')).toBeNull();
    expect(firebaseAuthOrigin(`${'a'.repeat(250)}.com`)).toBeNull();
  });

  it('defaults to safe local-only mode when Firebase env vars are unset', () => {
    expect(GUIDE_SLUG).toBe('ff1');
    expect(firebaseEnabled).toBe(false);
    expect(auth).toBeNull();
    expect(db).toBeNull();
    expect(googleProvider).toBeNull();
  });
});

describe('FF I storage sanitization, per-UID scoping, and backup validation', () => {
  beforeEach(() => {
    originalWindowDescriptor = Object.getOwnPropertyDescriptor(
      globalThis,
      'window',
    );
    mockStorage = new MemoryStorage();
    installMockWindow(mockStorage);
  });

  afterEach(() => {
    if (originalWindowDescriptor) {
      Object.defineProperty(globalThis, 'window', originalWindowDescriptor);
    } else {
      delete (globalThis as { window?: unknown }).window;
    }
  });

  it('uses ff1 v2 storage defaults (dark theme, spoiler-safe ON, pixel-remaster)', () => {
    expect(STORAGE_KEY).toBe('ff1Guide.state.v2');
    expect(MAX_BACKUP_BYTES).toBe(1_048_576);
    expect(MAX_CHECKED_KEYS).toBe(2000);
    expect(MAX_NOTES_LENGTH).toBe(8000);

    const state = createDefaultState();
    expect(state).toEqual({
      schemaVersion: 2,
      guideSlug: 'ff1',
      checked: {},
      preferences: {
        theme: 'dark',
        spoilerSafe: true,
        platform: 'pixel-remaster',
      },
      notes: '',
      updatedAt: 0,
    });
  });

  it('rejects prototype-pollution and non-Firestore-safe keys and enforces the 2000-key cap in sanitizeChecked', () => {
    const raw = JSON.parse(
      '{"__proto__":true,"constructor":true,"prototype":true,"CONSTRUCTOR":true,"__defineGetter__":true,"__custom__":true,"toString":true,"hasOwnProperty":true,"Step-Upper":true,"chest:colon":true,"step-01":true,"bestiary-001":true,"chest_chaos_01":true,"step-02":false,"step-03":"yes"}',
    );
    const clean = sanitizeChecked(raw);

    expect(clean).toEqual({
      'step-01': true,
      'bestiary-001': true,
      chest_chaos_01: true,
    });
    expect(Object.prototype.hasOwnProperty.call(clean, '__proto__')).toBe(
      false,
    );
    expect(Object.prototype.hasOwnProperty.call(clean, 'constructor')).toBe(
      false,
    );
    expect(Object.prototype.hasOwnProperty.call(clean, 'prototype')).toBe(
      false,
    );
    expect(Object.prototype.hasOwnProperty.call(clean, '__custom__')).toBe(
      false,
    );
    expect('polluted' in ({} as Record<string, unknown>)).toBe(false);

    const oversized: Record<string, boolean> = {};
    for (let i = 0; i < MAX_CHECKED_KEYS + 350; i += 1) {
      oversized[`item-${i}`] = true;
    }
    expect(Object.keys(sanitizeChecked(oversized))).toHaveLength(
      MAX_CHECKED_KEYS,
    );
  });

  it('sanitizes notes (strips control & BiDi chars, caps at 8000) and invalid preferences', () => {
    const dirtyNotes = `Line 1\u0000\u0007\u202E\n\tLine 2\u007F${'x'.repeat(MAX_NOTES_LENGTH + 500)}`;
    const state = sanitizeState({
      schemaVersion: 99,
      guideSlug: 'wrong',
      checked: { 'step-01': true, __proto__: true },
      preferences: {
        theme: 'neon',
        spoilerSafe: 'nope',
        platform: 'nes',
      },
      notes: dirtyNotes,
      updatedAt: -42,
    });

    expect(state.schemaVersion).toBe(2);
    expect(state.guideSlug).toBe('ff1');
    expect(state.preferences).toEqual({
      theme: 'dark',
      spoilerSafe: true,
      platform: 'pixel-remaster',
    });
    expect(state.notes.length).toBe(MAX_NOTES_LENGTH);
    expect(state.notes.startsWith('Line 1\n\tLine 2')).toBe(true);
    expect(state.notes).not.toContain('\u0000');
    expect(state.notes).not.toContain('\u202E');
    expect(state.updatedAt).toBe(0);
  });

  it('does not split a UTF-16 surrogate pair at the 8000-char notes boundary', () => {
    const prefix = 'a'.repeat(MAX_NOTES_LENGTH - 1);
    const state = sanitizeState({ notes: `${prefix}\uD83D\uDEE1` });
    expect(state.notes.length).toBe(MAX_NOTES_LENGTH - 1);
  });

  it('isolates per-UID localStorage keys and reads bare legacy key only for guest', () => {
    const guestState = sanitizeState({
      checked: { 'step-01': true },
      notes: 'Guest run',
      preferences: { theme: 'light', spoilerSafe: false, platform: 'gba-psp' },
      updatedAt: 1000,
    });
    const uidAState = sanitizeState({
      checked: { 'step-01': true, 'step-02': true },
      notes: 'Account A',
      updatedAt: 2000,
    });

    saveLocalState(guestState, null);
    saveLocalState(uidAState, 'warrior-a');

    expect(mockStorage.getItem('ff1Guide.state.v2:guest')).not.toBeNull();
    expect(
      mockStorage.getItem('ff1Guide.state.v2:uid:warrior-a'),
    ).not.toBeNull();
    expect(mockStorage.getItem('ff-guides:companion:ff1')).toBeNull();

    expect(loadLocalState(null).notes).toBe('Guest run');
    expect(loadLocalState('warrior-a').notes).toBe('Account A');
    expect(loadLocalState('warrior-b')).toEqual(createDefaultState());

    // Bare key fallback applies to guest when :guest is absent, never to signed-in UIDs.
    mockStorage.clear();
    mockStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        schemaVersion: 2,
        guideSlug: 'ff1',
        checked: { 'step-legacy': true },
        notes: 'Legacy guest save',
        updatedAt: 555,
      }),
    );

    expect(loadLocalState().checked).toEqual({ 'step-legacy': true });
    expect(loadLocalState(null).notes).toBe('Legacy guest save');
    expect(loadLocalState('warrior-a')).toEqual(createDefaultState());
  });

  it('recovers gracefully when window.localStorage getter throws or holds corrupt data', () => {
    mockStorage.setItem('ff1Guide.state.v2:guest', '{broken json');
    expect(loadLocalState(null)).toEqual(createDefaultState());

    installMockWindow(() => {
      throw new Error('SecurityError: storage denied');
    });

    expect(() => loadLocalState(null)).not.toThrow();
    expect(loadLocalState(null)).toEqual(createDefaultState());
    expect(() =>
      saveLocalState(createDefaultState(), 'uid-1'),
    ).not.toThrow();
  });

  it('exports schemaVersion: 2 backups, round-trips cleanly, and accepts legacy version: 2 backups', () => {
    const original = sanitizeState({
      checked: { 'step-18': true, 'step-01': true, 'bestiary-128': true },
      preferences: {
        theme: 'light',
        spoilerSafe: false,
        platform: 'gba-psp',
      },
      notes: 'Grab Ribbon before Chaos.',
      updatedAt: 1735430400000,
    });

    const exported = exportBackupJson(original);
    const exportedRaw = JSON.parse(exported) as Record<string, unknown>;
    expect(exportedRaw.schemaVersion).toBe(2);
    expect(exportedRaw.version).toBeUndefined();

    const parsed = parseBackupJson(exported);
    expect(parsed.ok).toBe(true);
    if (parsed.ok) {
      expect(parsed.state).toEqual(original);
    }

    // Legacy backups carrying `version: 2` instead of `schemaVersion: 2` import cleanly and normalize.
    const legacyBackup = JSON.stringify({
      version: 2,
      guideSlug: 'ff1',
      checked: { 'step-01': true },
      preferences: {
        theme: 'dark',
        spoilerSafe: true,
        platform: 'pixel-remaster',
      },
      notes: 'Legacy backup',
      updatedAt: 123456,
    });
    const parsedLegacy = parseBackupJson(legacyBackup);
    expect(parsedLegacy.ok).toBe(true);
    if (parsedLegacy.ok) {
      expect(parsedLegacy.state.schemaVersion).toBe(2);
      expect(parsedLegacy.state.checked).toEqual({ 'step-01': true });
      expect(parsedLegacy.state.notes).toBe('Legacy backup');
    }
  });

  it('rejects prototype-pollution, oversized, wrong-guide, and malformed backups with player-facing errors', () => {
    const invalidPayloads: string[] = [
      '',
      '   ',
      'not valid json',
      '[]',
      'null',
      JSON.stringify({
        schemaVersion: 2,
        guideSlug: 'ff2',
        checked: {},
        preferences: {},
        notes: '',
      }),
      JSON.stringify({
        schemaVersion: 1,
        guideSlug: 'ff1',
        checked: {},
        preferences: {},
        notes: '',
      }),
      JSON.stringify({
        schemaVersion: 3,
        version: 2,
        guideSlug: 'ff1',
        checked: {},
      }),
      '{"schemaVersion":2,"guideSlug":"ff1","__proto__":{"polluted":true},"checked":{}}',
      '{"schemaVersion":2,"guideSlug":"ff1","checked":{"__proto__":true}}',
      '{"schemaVersion":2,"guideSlug":"ff1","checked":{"constructor":true}}',
      '{"schemaVersion":2,"guideSlug":"ff1","checked":{"prototype":true}}',
      '{"schemaVersion":2,"guideSlug":"ff1","checked":{"__anything__":true}}',
      '{"schemaVersion":2,"guideSlug":"ff1","checked":{},"preferences":{"constructor":{"polluted":true}}}',
      JSON.stringify({
        schemaVersion: 2,
        guideSlug: 'ff1',
        checked: { 'step-01': 'true' },
      }),
      JSON.stringify({
        schemaVersion: 2,
        guideSlug: 'ff1',
        checked: {},
        notes: 'n'.repeat(MAX_NOTES_LENGTH + 1),
      }),
      JSON.stringify({
        schemaVersion: 2,
        guideSlug: 'ff1',
        checked: {},
        notes: 42,
      }),
      JSON.stringify({
        schemaVersion: 2,
        guideSlug: 'ff1',
        checked: {},
        preferences: 'dark',
      }),
    ];

    for (const payload of invalidPayloads) {
      const res = parseBackupJson(payload);
      expect(res.ok, `expected rejection for ${payload.slice(0, 60)}`).toBe(
        false,
      );
      if (!res.ok) {
        expect(res.error.length).toBeGreaterThan(0);
        expect(res.error).not.toMatch(JARGON_PATTERN);
      }
    }

    // Exceeds 2000 checked keys cap
    const tooManyChecked: Record<string, boolean> = {};
    for (let i = 0; i <= MAX_CHECKED_KEYS; i += 1) {
      tooManyChecked[`k-${i}`] = true;
    }
    const overKeys = parseBackupJson(
      JSON.stringify({
        schemaVersion: 2,
        guideSlug: 'ff1',
        checked: tooManyChecked,
      }),
    );
    expect(overKeys.ok).toBe(false);

    // Exceeds exact 1 MiB byte cap (both ASCII and multi-byte UTF-8)
    const overAscii = ' '.repeat(MAX_BACKUP_BYTES + 1);
    expect(parseBackupJson(overAscii).ok).toBe(false);

    // Multi-byte UTF-8 string whose char length < 1 MiB but UTF-8 byte length > 1 MiB
    const multibytePad = '\u3042'.repeat(Math.ceil(MAX_BACKUP_BYTES / 3) + 10);
    expect(multibytePad.length).toBeLessThan(MAX_BACKUP_BYTES);
    expect(new TextEncoder().encode(multibytePad).byteLength).toBeGreaterThan(
      MAX_BACKUP_BYTES,
    );
    expect(parseBackupJson(multibytePad).ok).toBe(false);

    // Confirm Object.prototype remained unpolluted across all malicious payloads
    expect('polluted' in ({} as Record<string, unknown>)).toBe(false);
  });

  it('hardens unbounded timestamps, C1 control chars, joined-key cap, and IPv4 auth domains', () => {
    // Rejects unbounded updatedAt (1e20) back to 0 so Firestore int rule is never violated
    const poisonedTs = parseBackupJson(
      JSON.stringify({
        schemaVersion: 2,
        guideSlug: 'ff1',
        checked: { 'step-01-cornelia': true },
        notes: 'ok\u009B[31mred\u009D',
        updatedAt: 1e20,
      }),
    );
    expect(poisonedTs.ok).toBe(true);
    if (poisonedTs.ok) {
      expect(poisonedTs.state.updatedAt).toBe(0);
      expect(poisonedTs.state.notes).toBe('ok[31mred');
    }

    // Rejects backups whose truthy checked keys exceed the 64,000-char Firestore joined cap
    const hugeJoined: Record<string, boolean> = {};
    for (let i = 0; i < 1100; i += 1) {
      hugeJoined[`k${String(i).padStart(4, '0')}-${'a'.repeat(58)}`] = true;
    }
    const overJoined = parseBackupJson(
      JSON.stringify({
        schemaVersion: 2,
        guideSlug: 'ff1',
        checked: hugeJoined,
      }),
    );
    expect(overJoined.ok).toBe(false);

    // Rejects all-numeric IPv4 auth domains
    expect(firebaseAuthOrigin('127.0.0.1')).toBeNull();
    expect(firebaseAuthOrigin('169.254.169.254')).toBeNull();
    expect(firebaseAuthOrigin('ff-guides.firebaseapp.com')).toBe('https://ff-guides.firebaseapp.com');
  });
});
