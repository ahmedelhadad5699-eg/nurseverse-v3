/**
 * NurseVerse V3 — where auth tokens live on the device.
 *
 * Owner decision 2026-12-12: login must PERSIST across closing the
 * tab/app. On web the token record therefore lives in
 * `localStorage` (survives tab/app close until sign-out or refresh
 * -token expiry/revocation), not tab-scoped `sessionStorage`.
 * A session still sitting in sessionStorage from the previous
 * build is migrated once on first read, so nobody is signed out
 * by the upgrade itself.
 *
 * Honest limit: localStorage is plaintext readable by any script
 * that runs on the origin (a static GitHub Pages site has no
 * server to set an httpOnly cookie). That is the standard
 * supabase-js web persistence model; CSP + sign-out purge are the
 * mitigations, and the trade-off was the owner's explicit choice
 * for persistent login.
 *
 * Native keeps AsyncStorage (app-sandbox storage), which already
 * persists across app close.
 */
import AsyncStorage from '@react-native-async-storage/async-storage';

/** Keys that hold token material (persistent store on web). */
export function isAuthStorageKey(key: string): boolean {
  return (
    key === '@nurseverse/student-session/v1' ||
    /^sb-[a-z0-9]+-auth-token(-code-verifier)?$/.test(key)
  );
}

interface WebStorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

function webStores(): { session: WebStorageLike; local: WebStorageLike } | null {
  try {
    if (typeof window === 'undefined') return null;
    const session = (window as { sessionStorage?: WebStorageLike }).sessionStorage;
    const local = (window as { localStorage?: WebStorageLike }).localStorage;
    if (!session || !local) return null;
    // Probe: some private modes expose the objects but throw on write.
    const probe = '__nv_session_probe__';
    local.setItem(probe, '1');
    local.removeItem(probe);
    return { session, local };
  } catch {
    return null;
  }
}

export interface AuthStorageAdapter {
  getItem(key: string): Promise<string | null>;
  setItem(key: string, value: string): Promise<void>;
  removeItem(key: string): Promise<void>;
}

/**
 * The storage supabase-js and the student-session record share.
 * Non-auth keys (none today) fall through to AsyncStorage unchanged.
 */
export const authSessionStorage: AuthStorageAdapter = {
  async getItem(key) {
    const web = isAuthStorageKey(key) ? webStores() : null;
    if (!web) return AsyncStorage.getItem(key);
    try {
      const current = web.local.getItem(key);
      if (current !== null) return current;
      // One-time migration of the tab-scoped copy from the
      // previous build, so the upgrade keeps learners signed in.
      const legacy = web.session.getItem(key);
      if (legacy !== null) {
        web.local.setItem(key, legacy);
        web.session.removeItem(key);
        return legacy;
      }
      return null;
    } catch {
      return null;
    }
  },
  async setItem(key, value) {
    const web = isAuthStorageKey(key) ? webStores() : null;
    if (!web) {
      await AsyncStorage.setItem(key, value);
      return;
    }
    try {
      web.local.setItem(key, value);
      // Never leave a second, tab-scoped copy behind.
      web.session.removeItem(key);
    } catch {
      // Storage refused (private mode): the session simply will not
      // survive a reload; sign-in itself still works in memory.
    }
  },
  async removeItem(key) {
    const web = isAuthStorageKey(key) ? webStores() : null;
    if (!web) {
      await AsyncStorage.removeItem(key);
      return;
    }
    try {
      web.session.removeItem(key);
      web.local.removeItem(key);
    } catch {
      // Nothing else can be done if the browser refuses storage access.
    }
    // Belt and braces: a native/legacy AsyncStorage copy goes too.
    try {
      await AsyncStorage.removeItem(key);
    } catch {
      // Best effort.
    }
  },
};

/** Erase every known auth-token copy for this project, everywhere. */
export async function purgeAuthStorage(keys: string[]): Promise<void> {
  for (const key of keys) {
    try {
      await authSessionStorage.removeItem(key);
    } catch {
      // Keep purging the rest.
    }
  }
}
