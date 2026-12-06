/**
 * NurseVerse V3 — owner console access state.
 *
 * The owner console (platform stats, content publish control,
 * user/data management, security) sits behind two gates: the server
 * identity check in ownerAccess.ts (only Ahmed's account, role held
 * server-side) and this on-device owner PIN as a second factor. Only
 * a salted SHA-256 hash is stored, on this device only, under
 * '@nurseverse/owner/v1'. There is no PIN recovery flow: forgetting
 * it means resetting local data and setting a new one as the verified
 * owner. Repeated wrong PINs lock unlocking for a cooling-off period.
 *
 * "Unlocked" is in-memory only — the console locks again every time
 * the app restarts, and the owner can lock it manually at any time.
 */

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { hashOwnerPin, isValidOwnerPin, verifyOwnerPin } from '../utils/pinHash';

export const OWNER_STORAGE_KEY = '@nurseverse/owner/v1';

export interface OwnerContextValue {
  /** True once the persisted hash has been read (or the read failed). */
  loaded: boolean;
  /** True when an owner PIN has been set on this device. */
  isSetup: boolean;
  /** True while the console is unlocked. In-memory only. */
  unlocked: boolean;
  /** Epoch ms until which unlock attempts are refused (0 = not locked out). */
  lockedUntil: number;
  /** Sets the first owner PIN. Returns false when the PIN is invalid or one exists. */
  setupOwnerPin: (pin: string) => boolean;
  /** Unlocks the console. Returns false on a wrong PIN or when no PIN is set. */
  unlockOwner: (pin: string) => boolean;
  /** Locks the console immediately. */
  lockOwner: () => void;
  /** Changes the PIN. Returns false when the current PIN is wrong or the new one invalid. */
  changeOwnerPin: (currentPin: string, newPin: string) => boolean;
  /** Removes owner protection entirely. Requires the current PIN. */
  removeOwnerPin: (currentPin: string) => boolean;
}

const OwnerContext = createContext<OwnerContextValue | null>(null);

interface PersistedOwner {
  pinHash: string | null;
  failures: number;
  lockedUntil: number;
}

export const OWNER_MAX_FAILURES = 5;
export const OWNER_LOCKOUT_MS = 60_000;

function parsePersisted(raw: string | null): PersistedOwner {
  const empty: PersistedOwner = { pinHash: null, failures: 0, lockedUntil: 0 };
  if (!raw) return empty;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== 'object' || parsed === null) return empty;
    const p = parsed as { pinHash?: unknown; failures?: unknown; lockedUntil?: unknown };
    return {
      pinHash:
        typeof p.pinHash === 'string' && /^[0-9a-f]{64}$/.test(p.pinHash) ? p.pinHash : null,
      failures: typeof p.failures === 'number' && p.failures > 0 ? Math.floor(p.failures) : 0,
      lockedUntil: typeof p.lockedUntil === 'number' && p.lockedUntil > 0 ? p.lockedUntil : 0,
    };
  } catch {
    return empty;
  }
}

export function OwnerProvider({ children }: { children: React.ReactNode }) {
  const [pinHash, setPinHash] = useState<string | null>(null);
  const [failures, setFailures] = useState(0);
  const [lockedUntil, setLockedUntil] = useState(0);
  const [unlocked, setUnlocked] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const hasLoadedRef = useRef(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const stored = parsePersisted(await AsyncStorage.getItem(OWNER_STORAGE_KEY));
        if (!cancelled) {
          setPinHash(stored.pinHash);
          setFailures(stored.failures);
          setLockedUntil(stored.lockedUntil);
        }
      } catch {
        // Storage unavailable — owner console treated as not set up.
      } finally {
        if (!cancelled) {
          hasLoadedRef.current = true;
          setLoaded(true);
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const persist = useCallback(
    async (next: PersistedOwner) => {
      if (!hasLoadedRef.current) return;
      try {
        if (next.pinHash === null) {
          await AsyncStorage.removeItem(OWNER_STORAGE_KEY);
        } else {
          await AsyncStorage.setItem(OWNER_STORAGE_KEY, JSON.stringify(next));
        }
      } catch {
        // Storage unavailable — state stays in memory only.
      }
    },
    [],
  );

  const setupOwnerPin = useCallback(
    (pin: string): boolean => {
      if (pinHash !== null || !isValidOwnerPin(pin)) return false;
      const hash = hashOwnerPin(pin);
      setPinHash(hash);
      setFailures(0);
      setLockedUntil(0);
      setUnlocked(true);
      void persist({ pinHash: hash, failures: 0, lockedUntil: 0 });
      return true;
    },
    [pinHash, persist],
  );

  const unlockOwner = useCallback(
    (pin: string): boolean => {
      if (pinHash === null) return false;
      if (Date.now() < lockedUntil) return false;
      if (!verifyOwnerPin(pinHash, pin)) {
        const nextFailures = failures + 1;
        const nextLockedUntil =
          nextFailures >= OWNER_MAX_FAILURES ? Date.now() + OWNER_LOCKOUT_MS : lockedUntil;
        setFailures(nextFailures >= OWNER_MAX_FAILURES ? 0 : nextFailures);
        setLockedUntil(nextLockedUntil);
        void persist({
          pinHash,
          failures: nextFailures >= OWNER_MAX_FAILURES ? 0 : nextFailures,
          lockedUntil: nextLockedUntil,
        });
        return false;
      }
      setFailures(0);
      setLockedUntil(0);
      void persist({ pinHash, failures: 0, lockedUntil: 0 });
      setUnlocked(true);
      return true;
    },
    [pinHash, failures, lockedUntil, persist],
  );

  const lockOwner = useCallback(() => setUnlocked(false), []);

  const changeOwnerPin = useCallback(
    (currentPin: string, newPin: string): boolean => {
      if (pinHash === null || !verifyOwnerPin(pinHash, currentPin)) return false;
      if (!isValidOwnerPin(newPin)) return false;
      const hash = hashOwnerPin(newPin);
      setPinHash(hash);
      void persist({ pinHash: hash, failures: 0, lockedUntil: 0 });
      return true;
    },
    [pinHash, persist],
  );

  const removeOwnerPin = useCallback(
    (currentPin: string): boolean => {
      if (pinHash === null || !verifyOwnerPin(pinHash, currentPin)) return false;
      setPinHash(null);
      setFailures(0);
      setLockedUntil(0);
      setUnlocked(false);
      void persist({ pinHash: null, failures: 0, lockedUntil: 0 });
      return true;
    },
    [pinHash, persist],
  );

  const value = useMemo<OwnerContextValue>(
    () => ({
      loaded,
      isSetup: pinHash !== null,
      unlocked,
      lockedUntil,
      setupOwnerPin,
      unlockOwner,
      lockOwner,
      changeOwnerPin,
      removeOwnerPin,
    }),
    [loaded, pinHash, unlocked, lockedUntil, setupOwnerPin, unlockOwner, lockOwner, changeOwnerPin, removeOwnerPin],
  );

  return <OwnerContext.Provider value={value}>{children}</OwnerContext.Provider>;
}

export function useOwner(): OwnerContextValue {
  const ctx = useContext(OwnerContext);
  if (!ctx) {
    throw new Error('useOwner must be used inside <OwnerProvider>');
  }
  return ctx;
}
