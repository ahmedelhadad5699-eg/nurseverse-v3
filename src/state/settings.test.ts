/**
 * Tests for the pure helpers in src/state/settings.ts.
 * AsyncStorage load/save behaviour is intentionally not tested here.
 */

// AsyncStorage mock FIRST: settings.ts imports AsyncStorage (via the
// context modules), whose native module is null under Jest.
import mockAsyncStorage from '@react-native-async-storage/async-storage/jest/async-storage-mock';

jest.mock('@react-native-async-storage/async-storage', () => mockAsyncStorage);

import {
  APP_VERSION,
  DEFAULT_SETTINGS,
  PROFILE_STORAGE_KEY,
  PROGRESS_STORAGE_KEY,
  RESET_STORAGE_KEYS,
  SETTINGS_STORAGE_KEY,
  formatReminderTime,
  isValidReminderTime,
  parseSettings,
} from './settings';
import { FORUM_STORAGE_KEY } from './ForumContext';
import { STORE_STORAGE_KEY } from './StoreContext';
const OWNER_STORAGE_KEY = '@nurseverse/owner/v1'; // legacy key, wiped on reset

describe('DEFAULT_SETTINGS', () => {
  it('reminders on, notifications on, 18:00', () => {
    expect(DEFAULT_SETTINGS).toEqual({
      notificationsEnabled: true,
      dailyReminderEnabled: true,
      reminderTime: '18:00',
      themeMode: 'dark',
      largerText: false,
      reduceMotion: false,
      highContrast: false,
    });
  });
});

describe('isValidReminderTime', () => {
  it('accepts HH:MM in 00:00–23:59', () => {
    expect(isValidReminderTime('00:00')).toBe(true);
    expect(isValidReminderTime('09:30')).toBe(true);
    expect(isValidReminderTime('18:00')).toBe(true);
    expect(isValidReminderTime('23:59')).toBe(true);
  });

  it('rejects bad shapes and out-of-range times', () => {
    expect(isValidReminderTime('')).toBe(false);
    expect(isValidReminderTime('6:00 PM')).toBe(false);
    expect(isValidReminderTime('24:00')).toBe(false);
    expect(isValidReminderTime('18:60')).toBe(false);
    expect(isValidReminderTime('1800')).toBe(false);
    expect(isValidReminderTime('18:0')).toBe(false);
  });
});

describe('formatReminderTime', () => {
  it('formats 24-hour times as 12-hour', () => {
    expect(formatReminderTime('18:00')).toBe('6:00 PM');
    expect(formatReminderTime('09:30')).toBe('9:30 AM');
    expect(formatReminderTime('00:00')).toBe('12:00 AM');
    expect(formatReminderTime('12:15')).toBe('12:15 PM');
  });

  it('passes invalid values through unchanged', () => {
    expect(formatReminderTime('nope')).toBe('nope');
  });
});

describe('parseSettings', () => {
  it('returns defaults for missing or corrupt data', () => {
    expect(parseSettings(null)).toEqual(DEFAULT_SETTINGS);
    expect(parseSettings('')).toEqual(DEFAULT_SETTINGS);
    expect(parseSettings('not json')).toEqual(DEFAULT_SETTINGS);
    expect(parseSettings('[]')).toEqual(DEFAULT_SETTINGS);
  });

  it('parses a full valid record', () => {
    expect(
      parseSettings(
        JSON.stringify({
          notificationsEnabled: false,
          dailyReminderEnabled: false,
          reminderTime: '07:30',
        }),
      ),
    ).toEqual({
      notificationsEnabled: false,
      dailyReminderEnabled: false,
      reminderTime: '07:30',
      themeMode: 'dark',
      largerText: false,
      reduceMotion: false,
      highContrast: false,
    });
  });

  it('fills partial records with defaults and rejects a bad time', () => {
    expect(parseSettings(JSON.stringify({ notificationsEnabled: false }))).toEqual({
      ...DEFAULT_SETTINGS,
      notificationsEnabled: false,
    });
    expect(parseSettings(JSON.stringify({ reminderTime: '25:00' }))).toEqual(DEFAULT_SETTINGS);
    expect(parseSettings(JSON.stringify({ reminderTime: 1800 }))).toEqual(DEFAULT_SETTINGS);
  });
});

describe('storage keys', () => {
  it('uses the specified settings key and version 3.0.0', () => {
    expect(SETTINGS_STORAGE_KEY).toBe('@nurseverse/settings/v1');
    expect(APP_VERSION).toBe('3.0.0');
  });

  it('reset covers progress, profile, store, forum, settings and server sessions', () => {
    // Phase 8: the inventory covers every key the app writes, not
    // only the original eight (challenges, CPD, notes, diagnostic,
    // pathway, partners, authoring, evidence, competitions, ...).
    // Phase 22: + reminders last-fired and onboarding state keys.
    // Storage migration: + progress/store/forum quarantine keys.
    // Error monitoring: + scrubbed error log + reporting opt-in keys.
    // Exam courses: + enrolment/module progress key.
    expect(RESET_STORAGE_KEYS).toHaveLength(36);
    expect(RESET_STORAGE_KEYS).toContain(PROGRESS_STORAGE_KEY);
    expect(RESET_STORAGE_KEYS).toContain(PROFILE_STORAGE_KEY);
    expect(RESET_STORAGE_KEYS).toContain(STORE_STORAGE_KEY);
    expect(RESET_STORAGE_KEYS).toContain(FORUM_STORAGE_KEY);
    expect(RESET_STORAGE_KEYS).toContain(SETTINGS_STORAGE_KEY);
    expect(RESET_STORAGE_KEYS).toContain(OWNER_STORAGE_KEY);
    expect(RESET_STORAGE_KEYS).toContain('@nurseverse/student-session/v1');
    expect(RESET_STORAGE_KEYS.some((k) => k.startsWith('sb-') && k.endsWith('-auth-token'))).toBe(
      true,
    );
    expect(new Set(RESET_STORAGE_KEYS).size).toBe(36);
    for (const key of [
      '@nurseverse/challenges/v1',
      '@nurseverse/cpd/v1',
      '@nurseverse/messages/notes/v1',
      '@nurseverse/competitions/v1',
      '@nurseverse/evidence/v1',
      '@nurseverse/authoring/v1',
    ]) {
      expect(RESET_STORAGE_KEYS).toContain(key);
    }
  });
});
