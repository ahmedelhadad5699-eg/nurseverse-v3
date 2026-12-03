/**
 * NurseVerse V3 — owner console access state.
 *
 * The owner console (platform stats, user/data management, security)
 * is protected by an owner PIN that only the platform owner sets and
 * knows. Only a salted SHA-256 hash is stored, on this device only,
 * under '@nurseverse/owner/v1'. There is no server check and no
 * recovery flow: forgetting the PIN means resetting local data.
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

function parsePersisted(raw: string | null): string | null {
  if (!raw) return null;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== 'object' || parsed === null) return null;
    const hash = (parsed as { pinHash?: unknown }).pinHash;
    return typeof hash === 'string' && /^[0-9a-f]{64}$/.test(hash) ? hash : null;
  } catch {
    return null;
  }
}

export function OwnerProvider({ children }: { children: React.ReactNode }) {
  const [pinHash, setPinHash] = useState<string | null>(null);
  const [unlocked, setUnlocked] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const hasLoadedRef = useRef(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const stored = parsePersisted(await AsyncStorage.getItem(OWNER_STORAGE_KEY));
        if (!cancelled) setPinHash(stored);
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

  const persist = useCallback(async (hash: string | null) => {
    if (!hasLoadedRef.current) return;
    try {
      if (hash === null) {
        await AsyncStorage.removeItem(OWNER_STORAGE_KEY);
      } else {
        await AsyncStorage.setItem(OWNER_STORAGE_KEY, JSON.stringify({ pinHash: hash }));
      }
    } catch {
      // Storage unavailable — state stays in memory only.
    }
  }, []);

  const setupOwnerPin = useCallback(
    (pin: string): boolean => {
      if (pinHash !== null || !isValidOwnerPin(pin)) return false;
      const hash = hashOwnerPin(pin);
      setPinHash(hash);
      setUnlocked(true);
      void persist(hash);
      return true;
    },
    [pinHash, persist],
  );

  const unlockOwner = useCallback(
    (pin: string): boolean => {
      if (pinHash === null || !verifyOwnerPin(pinHash, pin)) return false;
      setUnlocked(true);
      return true;
    },
    [pinHash],
  );

  const lockOwner = useCallback(() => setUnlocked(false), []);

  const changeOwnerPin = useCallback(
    (currentPin: string, newPin: string): boolean => {
      if (pinHash === null || !verifyOwnerPin(pinHash, currentPin)) return false;
      if (!isValidOwnerPin(newPin)) return false;
      const hash = hashOwnerPin(newPin);
      setPinHash(hash);
      void persist(hash);
      return true;
    },
    [pinHash, persist],
  );

  const removeOwnerPin = useCallback(
    (currentPin: string): boolean => {
      if (pinHash === null || !verifyOwnerPin(pinHash, currentPin)) return false;
      setPinHash(null);
      setUnlocked(false);
      void persist(null);
      return true;
    },
    [pinHash, persist],
  );

  const value = useMemo<OwnerContextValue>(
    () => ({
      loaded,
      isSetup: pinHash !== null,
      unlocked,
      setupOwnerPin,
      unlockOwner,
      lockOwner,
      changeOwnerPin,
      removeOwnerPin,
    }),
    [loaded, pinHash, unlocked, setupOwnerPin, unlockOwner, lockOwner, changeOwnerPin, removeOwnerPin],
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
