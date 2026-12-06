/**
 * NurseVerse V3 — settings (pure logic + storage helpers).
 *
 * Settings live only in AsyncStorage on this device
 * (key '@nurseverse/settings/v1'). The Settings screen owns the React
 * state; this module holds the defaults, parsing, validation and the
 * full local-data reset. Reset erases device data AND the stored
 * server sessions (student + supabase-js) and revokes them best-effort;
 * it does not delete the server account or its synced records.
 */

import AsyncStorage from '@react-native-async-storage/async-storage';
import { PROFILE_STORAGE_KEY } from './ProfileContext';
import { STORE_STORAGE_KEY } from './StoreContext';
import { FORUM_STORAGE_KEY } from './ForumContext';
import { OWNER_STORAGE_KEY } from './OwnerContext';
import { STUDENT_SESSION_KEY, signOutEverywhere } from '../student/account';
import { SUPABASE_AUTH_STORAGE_KEY } from '../backend/config';

export { PROFILE_STORAGE_KEY };

export const SETTINGS_STORAGE_KEY = '@nurseverse/settings/v1';
export const APP_VERSION = '3.0.0';

/** Progress key is module-private in ProgressContext — same literal. */
export const PROGRESS_STORAGE_KEY = '@nurseverse/progress/v1';

/** Every local-data key the "Reset all local data" action erases. */
export const RESET_STORAGE_KEYS: string[] = [
  PROGRESS_STORAGE_KEY,
  PROFILE_STORAGE_KEY,
  STORE_STORAGE_KEY,
  FORUM_STORAGE_KEY,
  SETTINGS_STORAGE_KEY,
  OWNER_STORAGE_KEY,
  STUDENT_SESSION_KEY,
  SUPABASE_AUTH_STORAGE_KEY,
];

export interface AppSettings {
  /** In-app notification banners / reminders master switch. */
  notificationsEnabled: boolean;
  /** Daily review reminder on/off. */
  dailyReminderEnabled: boolean;
  /** 24-hour "HH:MM" reminder time. */
  reminderTime: string;
}

export const DEFAULT_SETTINGS: AppSettings = {
  notificationsEnabled: true,
  dailyReminderEnabled: true,
  reminderTime: '18:00',
};

/** "HH:MM", 00:00–23:59. */
export function isValidReminderTime(value: string): boolean {
  const match = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(value.trim());
  return match !== null;
}

/** "18:00" -> "6:00 PM" (falls back to the raw value when invalid). */
export function formatReminderTime(value: string): string {
  if (!isValidReminderTime(value)) return value;
  const [h, m] = value.split(':').map(Number);
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  return `${hour12}:${String(m).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`;
}

/** Parse stored settings; unknown / corrupt / partial data falls back to defaults. */
export function parseSettings(raw: string | null): AppSettings {
  if (!raw) return { ...DEFAULT_SETTINGS };
  try {
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== 'object' || parsed === null) return { ...DEFAULT_SETTINGS };
    const p = parsed as Partial<AppSettings>;
    return {
      notificationsEnabled:
        typeof p.notificationsEnabled === 'boolean'
          ? p.notificationsEnabled
          : DEFAULT_SETTINGS.notificationsEnabled,
      dailyReminderEnabled:
        typeof p.dailyReminderEnabled === 'boolean'
          ? p.dailyReminderEnabled
          : DEFAULT_SETTINGS.dailyReminderEnabled,
      reminderTime:
        typeof p.reminderTime === 'string' && isValidReminderTime(p.reminderTime)
          ? p.reminderTime
          : DEFAULT_SETTINGS.reminderTime,
    };
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

export async function loadSettings(): Promise<AppSettings> {
  try {
    return parseSettings(await AsyncStorage.getItem(SETTINGS_STORAGE_KEY));
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

export async function saveSettings(settings: AppSettings): Promise<void> {
  try {
    await AsyncStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
  } catch {
    // Storage unavailable — settings stay in memory only.
  }
}

/**
 * Erases ALL NurseVerse local data: progress, profile, store library,
 * forum posts, owner-console protection and the settings themselves. The caller also resets the
 * in-memory contexts (useProgressOptional().resetProgress() and
 * useProfileOptional().clearProfile()) so the UI updates at once.
 */
export async function resetAllLocalData(): Promise<void> {
  // Revoke + forget server sessions first; otherwise a "reset" device
  // stays signed in to the account and keeps syncing.
  await signOutEverywhere();
  try {
    await AsyncStorage.multiRemove(RESET_STORAGE_KEYS);
  } catch {
    // Storage unavailable — in-memory resets still apply via contexts.
  }
}
