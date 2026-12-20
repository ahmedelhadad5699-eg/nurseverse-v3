/**
 * Phase 8 local-data inventory/export: every key the app writes is
 * inventoried, export redacts credentials, sync labelling is honest.
 */
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  buildLocalDataExport,
  collectLocalDataExport,
  eraseAllLocalData,
  localDataExportFilename,
  redactSecrets,
  LOCAL_DATA_INVENTORY,
  RESET_STORAGE_KEYS,
} from './localData';
import { SUPABASE_AUTH_STORAGE_KEY } from '../backend/config';

describe('local data inventory', () => {
  it('covers all 34 NurseVerse keys (exam courses: + enrolment/module progress) (Phase 22: + reminders last-fired, onboarding state; storage migration: + 3 quarantine keys; error monitoring: + error log + reporting prefs; perf vitals: + perf measurements) plus the Supabase auth session', () => {
    const nurseverseKeys = RESET_STORAGE_KEYS.filter((k) => k.startsWith('@nurseverse/'));
    expect(nurseverseKeys).toHaveLength(34);
    expect(RESET_STORAGE_KEYS).toContain('@nurseverse/error-log/v1');
    expect(RESET_STORAGE_KEYS).toContain('@nurseverse/error-reporting/v1');
    expect(RESET_STORAGE_KEYS).toContain('@nurseverse/perf-vitals/v1');
    expect(RESET_STORAGE_KEYS).toContain('@nurseverse/exam-courses/v1');
    expect(RESET_STORAGE_KEYS).toContain(SUPABASE_AUTH_STORAGE_KEY);
    expect(new Set(RESET_STORAGE_KEYS).size).toBe(RESET_STORAGE_KEYS.length);
    for (const entry of LOCAL_DATA_INVENTORY) {
      expect(entry.labelEn.trim()).not.toBe('');
      expect(entry.labelAr.trim()).not.toBe('');
    }
  });

  it('labels sync honestly: sessions are secret, store/notes local-only', () => {
    const byKey = new Map(LOCAL_DATA_INVENTORY.map((e) => [e.key, e]));
    expect(byKey.get('@nurseverse/student-session/v1')?.secret).toBe(true);
    expect(byKey.get(SUPABASE_AUTH_STORAGE_KEY)?.secret).toBe(true);
    expect(byKey.get('@nurseverse/store/v1')?.sync).toBe('local-only');
    expect(byKey.get('@nurseverse/progress/v1')?.sync).toBe('syncs-when-signed-in');
  });
});

describe('data export', () => {
  it('redacts tokens and hashes while keeping learner data', () => {
    const doc = buildLocalDataExport(
      {
        '@nurseverse/profile/v1': JSON.stringify({
          name: 'Test Nurse',
          email: 'nurse@example.com',
          pinHash: 'should-not-export',
        }),
        '@nurseverse/student-session/v1': JSON.stringify({
          accessToken: 'secret-token',
          refreshToken: 'secret-refresh',
        }),
        [SUPABASE_AUTH_STORAGE_KEY]: JSON.stringify({ access_token: 'secret' }),
        '@nurseverse/progress/v1': JSON.stringify({ completedLessonIds: ['NV-L01-001'] }),
      },
      '2026-12-06T12:00:00.000Z',
    );
    const serialized = JSON.stringify(doc);
    expect(serialized).not.toContain('should-not-export');
    expect(serialized).not.toContain('secret-token');
    expect(serialized).not.toContain('secret-refresh');
    expect(serialized).toContain('Test Nurse');
    expect(serialized).toContain('NV-L01-001');
    const session = doc.entries.find((e) => e.key === '@nurseverse/student-session/v1');
    expect(session?.present).toBe(true);
    expect(session?.value).toBeNull();
    const absent = doc.entries.find((e) => e.key === '@nurseverse/cpd/v1');
    expect(absent?.present).toBe(false);
  });

  it('redactSecrets strips nested credential fields', () => {
    expect(
      redactSecrets({ a: 1, nested: { accessToken: 'x', keep: true }, ownerPinHash: 'y' }),
    ).toEqual({ a: 1, nested: { keep: true } });
  });

  it('redactSecrets keeps learner fields that merely contain pin/secret substrings', () => {
    expect(
      redactSecrets({
        pinnedPostIds: ['p1'],
        shippingAddress: 'Cairo',
        spineAssessment: 'normal',
        secretionNotes: 'clear',
        pinHash: 'x',
        access_token: 'x',
        accesstoken: 'x',
        passwordValue: 'x',
        ownerPin: 'x',
        apiSecret: 'x',
      }),
    ).toEqual({
      pinnedPostIds: ['p1'],
      shippingAddress: 'Cairo',
      spineAssessment: 'normal',
      secretionNotes: 'clear',
    });
  });

  it('filename survives an invalid date instead of throwing', () => {
    expect(localDataExportFilename(new Date('not-a-date'))).toMatch(
      /^nurseverse-data-export-\d{4}-\d{2}-\d{2}\.json$/,
    );
  });

  it('filename is dated JSON', () => {
    expect(localDataExportFilename(new Date('2026-12-06T12:00:00Z'))).toBe(
      'nurseverse-data-export-2026-12-06.json',
    );
  });
});

describe('teach-back per-lesson keys', () => {
  it('are included in export and erased by full reset', async () => {
    await AsyncStorage.clear();
    await AsyncStorage.setItem(
      'nurseverse:teachback:v1:NV-L01-001',
      JSON.stringify({ done: ['a'] }),
    );
    await AsyncStorage.setItem('@nurseverse/settings/v1', JSON.stringify({ theme: 'dark' }));
    const doc = await collectLocalDataExport('2026-12-12T00:00:00.000Z');
    const entry = doc.entries.find((e) => e.key === 'nurseverse:teachback:v1:NV-L01-001');
    expect(entry?.present).toBe(true);
    expect(entry?.value).toEqual({ done: ['a'] });
    await eraseAllLocalData();
    expect(await AsyncStorage.getItem('nurseverse:teachback:v1:NV-L01-001')).toBeNull();
    expect(await AsyncStorage.getItem('@nurseverse/settings/v1')).toBeNull();
  });
});
