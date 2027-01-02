/**
 * TEMPORARY STUB (PR3): the original pendingRegistration module was never committed to git.
 * Keeps the non-secret registration details on this device until the email link is
 * confirmed. No password is ever stored here. Replace with the original file when it
 * is restored on main.
 */

import type { RoleId } from '../state/ProfileContext';

export interface PendingRegistration {
  name: string;
  email: string;
  phone?: string;
  dateOfBirth?: string;
  gender?: string;
  country?: string;
  role?: RoleId;
  academic?: unknown;
}

/** The subset of AsyncStorage used here, so tests can pass a fake. */
export interface KeyValueStorage {
  setItem(key: string, value: string): Promise<void>;
  getItem(key: string): Promise<string | null>;
  removeItem(key: string): Promise<void>;
}

const KEY = 'nv.pendingRegistration.v1';

export async function savePendingRegistration(
  storage: KeyValueStorage,
  record: PendingRegistration,
): Promise<void> {
  await storage.setItem(
    KEY,
    JSON.stringify({ ...record, email: record.email.trim().toLowerCase() }),
  );
}

export async function loadPendingRegistration(
  storage: KeyValueStorage,
  email: string,
): Promise<PendingRegistration | null> {
  const raw = await storage.getItem(KEY);
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as PendingRegistration;
    return parsed.email === email.trim().toLowerCase() ? parsed : null;
  } catch {
    return null;
  }
}

export async function clearPendingRegistration(storage: KeyValueStorage): Promise<void> {
  await storage.removeItem(KEY);
}
