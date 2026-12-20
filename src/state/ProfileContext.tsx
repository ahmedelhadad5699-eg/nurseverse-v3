/**
 * NurseVerse V3 — local profile state.
 *
 * The profile record (name, role, academic details) lives in
 * AsyncStorage on this device (key '@nurseverse/profile/v1'); the
 * server account, when one exists, is separate (src/student/*) and
 * holds the email identity, competency record and synced progress.
 * "Sign in" here unlocks the on-device record; the same password is
 * the server password, so only its salted hash is stored — never the
 * password itself. Legacy records that still carry a plaintext
 * `localPin` are migrated to the hash on parse and the plaintext is
 * dropped, so the next save erases it from storage.
 *
 * Follows the ProgressContext pattern (try/catch storage,
 * load-then-save with a hasLoadedRef guard, no-op optional hook).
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
import { hashLocalPin, verifyLocalPin } from '../utils/pinHash';
import { isPlainRecord, loadValidated, saveJson } from '../reliability/safeStorage';

export { hashLocalPin };

export const PROFILE_STORAGE_KEY = '@nurseverse/profile/v1';

/** Roles exactly as the reference "Choose Your Role" screen lists them. */
export type RoleId =
  'Nursing Student' | 'Nurse' | 'Teaching Assistant' | 'College Lecturer' | 'Other';

export interface RoleOption {
  id: RoleId;
  title: string;
  description: string;
  descriptionAr: string;
}

export const ROLES: RoleOption[] = [
  {
    id: 'Nursing Student',
    title: 'Nursing Student',
    description: 'I am a nursing student and want to learn and improve my skills.',
    descriptionAr: 'أنا طالب تمريض وأريد أن أتعلم وأطوّر مهاراتي.',
  },
  {
    id: 'Nurse',
    title: 'Nurse',
    description: 'I am a registered nurse and want to enhance my knowledge and skills.',
    descriptionAr: 'أنا ممرض/ة مسجّل/ة وأريد تعزيز معرفتي ومهاراتي.',
  },
  {
    id: 'Teaching Assistant',
    title: 'Teaching Assistant',
    description: 'I am a teaching assistant and help instruct nursing students.',
    descriptionAr: 'أنا معيد/ة وأساعد في تدريس طلاب التمريض.',
  },
  {
    id: 'College Lecturer',
    title: 'College Lecturer',
    description:
      'I am a lecturer at the Faculty of Nursing and want to teach and develop academic content.',
    descriptionAr: 'أنا محاضر/ة في كلية التمريض وأريد التدريس وتطوير المحتوى الأكاديمي.',
  },
  {
    id: 'Other',
    title: 'Other',
    description: 'I use NurseVerse to learn nursing in another role.',
    descriptionAr: 'أستخدم NurseVerse لتعلم التمريض في دور آخر.',
  },
];

/** Academic background — all free text, all optional (reference step 2). */
export interface AcademicInfo {
  /** University / College. */
  institution?: string;
  /** Department / program, e.g. "Nursing". */
  program?: string;
  /** Academic level, e.g. "1st Year". */
  year?: string;
  /** Student / Staff ID. */
  studentId?: string;
  /** Graduation year, e.g. "2029". */
  graduationYear?: string;
}

export interface UserProfile {
  name: string;
  email?: string;
  phone?: string;
  dateOfBirth?: string;
  gender?: string;
  country?: string;
  role: RoleId;
  /** Profile photo as a small JPEG data URL, on-device only. */
  avatarDataUrl?: string;
  academic: AcademicInfo;
  /** Salted hash of the device-unlock password. Never the password. */
  localPinHash?: string;
  /** ISO timestamp the profile was created. */
  createdAtISO: string;
}

export interface CreateProfileInput {
  name: string;
  email?: string;
  phone?: string;
  dateOfBirth?: string;
  gender?: string;
  country?: string;
  role: RoleId;
  /** Profile photo as a small JPEG data URL, on-device only. */
  avatarDataUrl?: string;
  academic: AcademicInfo;
  /** Transient: hashed by buildProfile, never stored as typed. */
  localPin: string;
}

/* ------------------------------------------------------------------ */
/* Pure helpers (tested in src/state/profile.test.ts)                  */
/* ------------------------------------------------------------------ */

function asOptionalString(value: unknown): string | undefined {
  if (typeof value !== 'string') return undefined;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : undefined;
}

function parseAcademic(value: unknown): AcademicInfo {
  if (typeof value !== 'object' || value === null) return {};
  const a = value as Partial<AcademicInfo>;
  return {
    institution: asOptionalString(a.institution),
    program: asOptionalString(a.program),
    year: asOptionalString(a.year),
    studentId: asOptionalString(a.studentId),
    graduationYear: asOptionalString(a.graduationYear),
  };
}

/** Parse a stored profile. Returns null for missing / corrupt data. */
export function parseProfile(raw: string | null): UserProfile | null {
  if (!raw) return null;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== 'object' || parsed === null) return null;
    const p = parsed as Partial<UserProfile> & { signedIn?: unknown; localPin?: unknown };
    const name = asOptionalString(p.name);
    if (!name) return null;
    const role =
      typeof p.role === 'string' && (ROLES as { id: string }[]).some((r) => r.id === p.role)
        ? (p.role as RoleId)
        : 'Other';
    return {
      name,
      email: asOptionalString(p.email),
      phone: asOptionalString(p.phone),
      dateOfBirth: asOptionalString(p.dateOfBirth),
      gender: asOptionalString(p.gender),
      country: asOptionalString(p.country),
      role,
      avatarDataUrl:
        typeof p.avatarDataUrl === 'string' &&
        /^data:image\/(jpeg|png|webp);base64,/.test(p.avatarDataUrl) &&
        p.avatarDataUrl.length <= 400000
          ? p.avatarDataUrl
          : undefined,
      academic: parseAcademic(p.academic),
      localPinHash:
        typeof p.localPinHash === 'string' && /^[0-9a-f]{64}$/.test(p.localPinHash)
          ? p.localPinHash
          : typeof p.localPin === 'string' && p.localPin.length > 0
            ? hashLocalPin(p.localPin)
            : undefined,
      createdAtISO:
        typeof p.createdAtISO === 'string' && p.createdAtISO.length > 0
          ? p.createdAtISO
          : new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

/** A local PIN is valid when it has at least 4 characters. */
export function isValidPin(pin: string): boolean {
  return typeof pin === 'string' && pin.length >= 4;
}

/**
 * The password on the Create Account screen is the account's server password,
 * not just a device PIN: the server refuses anything shorter than 8, so the form
 * says so before the learner reaches the last step and gets refused there.
 */
export function isValidAccountPassword(password: string): boolean {
  return typeof password === 'string' && password.length >= 8;
}

export function isValidEmailOptional(email: string): boolean {
  const trimmed = email.trim();
  if (trimmed.length === 0) return true;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
}

export interface Step1Input {
  name: string;
  email?: string;
  localPin: string;
  confirmPin: string;
}

/** Validation errors for Create Account step 1 (empty = valid). */
export function validateStep1(input: Step1Input): string[] {
  const errors: string[] = [];
  if (!input.name || input.name.trim().length < 2) {
    errors.push('Full name is required (at least 2 characters).');
  }
  if (!isValidEmailOptional(input.email ?? '')) {
    errors.push('Email address does not look valid.');
  }
  if (!isValidAccountPassword(input.localPin)) {
    errors.push('Use a password of at least 8 characters.');
  } else if (input.localPin !== input.confirmPin) {
    errors.push('Password and Confirm Password do not match.');
  }
  return errors;
}

/** Step 3 needs a role selected (empty = valid). */
export function validateStep3(role: RoleId | null): string[] {
  return role ? [] : ['Please choose your role to continue.'];
}

/** Build the stored profile from the creation form. Trims text. */
export function buildProfile(input: CreateProfileInput): UserProfile {
  return {
    name: input.name.trim(),
    email: asOptionalString(input.email),
    phone: asOptionalString(input.phone),
    dateOfBirth: asOptionalString(input.dateOfBirth),
    gender: asOptionalString(input.gender),
    country: asOptionalString(input.country),
    role: input.role,
    academic: parseAcademic(input.academic),
    localPinHash: input.localPin ? hashLocalPin(input.localPin) : undefined,
    createdAtISO: new Date().toISOString(),
  };
}

/**
 * Does the typed identifier match this profile? Accepts the stored
 * name, email or student ID (case-insensitive, trimmed) — the same
 * fields the reference Sign In screen calls "Email or University ID".
 */
export function matchesIdentifier(profile: UserProfile, identifier: string): boolean {
  const typed = identifier.trim().toLowerCase();
  if (typed.length === 0) return false;
  const candidates = [profile.name, profile.email ?? '', profile.academic.studentId ?? ''];
  return candidates.some((c) => c.trim().toLowerCase() === typed);
}

/** True when the PIN matches, or when the profile has no PIN stored. */
export function checkPin(profile: UserProfile, pin: string): boolean {
  if (!profile.localPinHash) return true;
  return verifyLocalPin(profile.localPinHash, pin);
}

/** Pure sign-in check used by the provider and the tests. */
export function signInCheck(
  profile: UserProfile | null,
  identifier: string,
  pin: string,
): { ok: true } | { ok: false; error: string } {
  if (!profile) {
    return { ok: false, error: 'No local profile exists on this device yet.' };
  }
  if (!matchesIdentifier(profile, identifier)) {
    return {
      ok: false,
      error: 'That name, email or student ID does not match the profile on this device.',
    };
  }
  if (!checkPin(profile, pin)) {
    return { ok: false, error: 'Wrong local PIN. Try again.' };
  }
  return { ok: true };
}

/** Initials for the avatar circle, e.g. "Basma Ahmed" -> "BA". */
export function initials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'N';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

/* ------------------------------------------------------------------ */
/* Achievements — computed ONLY from real progress (never invented).   */
/* ------------------------------------------------------------------ */

export interface Achievement {
  id: string;
  title: string;
  description: string;
  progress: number;
  total: number;
  completed: boolean;
}

export interface AchievementInput {
  completedLessonCount: number;
  streak: number;
  quizBestScores: Record<string, number>;
  knownCards: number;
  reviewedCards: number;
}

export function computeAchievements(input: AchievementInput): Achievement[] {
  const bestQuiz = Math.max(0, ...Object.values(input.quizBestScores));
  const make = (
    id: string,
    title: string,
    description: string,
    progress: number,
    total: number,
  ): Achievement => ({
    id,
    title,
    description,
    progress: Math.min(progress, total),
    total,
    completed: progress >= total,
  });
  return [
    make(
      'first-lesson',
      'First Steps',
      'Complete your first lesson.',
      input.completedLessonCount,
      1,
    ),
    make('streak-7', 'Learning Streak', 'Study 7 days in a row.', input.streak, 7),
    make('quiz-90', 'Quiz Star', 'Score 90% or more in a quiz.', bestQuiz, 90),
    make('cards-10', 'Card Master', 'Mark 10 flashcards as known.', input.knownCards, 10),
    make('review-20', 'Steady Reviewer', 'Review 20 flashcards.', input.reviewedCards, 20),
  ];
}

/* ------------------------------------------------------------------ */
/* Provider                                                            */
/* ------------------------------------------------------------------ */

export interface ProfileContextValue {
  loaded: boolean;
  /** The stored profile, or null when none was created yet. */
  profile: UserProfile | null;
  /** True when the on-device profile is currently unlocked. */
  signedIn: boolean;
  createProfile: (input: CreateProfileInput) => void;
  updateProfile: (patch: Partial<Omit<UserProfile, 'createdAtISO'>>) => void;
  /** Returns false when the current PIN is wrong or the new PIN is invalid. */
  changePin: (currentPin: string, newPin: string) => boolean;
  signIn: (
    identifier: string,
    pin: string,
    rememberMe?: boolean,
  ) => { ok: true } | { ok: false; error: string };
  /**
   * The server just proved this password (e.g. after an email reset):
   * adopt it as the device-unlock password and unlock. Without this a
   * reset password can never unlock the stale local hash.
   */
  adoptPasswordAndSignIn: (pin: string, rememberMe?: boolean) => void;
  /** Locks the profile again. Data stays on the device. */
  signOut: () => void;
  /** Deletes the stored profile entirely (data reset uses this too). */
  clearProfile: () => void;
}

const ProfileContext = createContext<ProfileContextValue | null>(null);

interface PersistedProfile {
  profile: UserProfile | null;
  /** Only persisted when the user chose "Remember me". */
  signedIn: boolean;
}

/**
 * Validate a parsed payload for loadValidated. Undefined means the
 * shape is unusable and the caller falls back to no profile. This
 * payload carries the PIN hash (and, in legacy records, a plaintext
 * localPin), so it is loaded with quarantine disabled: a second copy
 * of a credential is worse than losing a corrupt one.
 */
function validatePersisted(parsed: unknown): PersistedProfile | undefined {
  if (!isPlainRecord(parsed)) return undefined;
  const p = parsed as Partial<PersistedProfile>;
  // Accept both the new {profile, signedIn} shape and a bare profile.
  if ('profile' in p || 'signedIn' in p) {
    return {
      profile: p.profile ? parseProfile(JSON.stringify(p.profile)) : null,
      signedIn: p.signedIn === true,
    };
  }
  const asProfile = parseProfile(JSON.stringify(parsed));
  return asProfile ? { profile: asProfile, signedIn: false } : undefined;
}

export function ProfileProvider({ children }: { children: React.ReactNode }) {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [signedIn, setSignedIn] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const hasLoadedRef = useRef(false);
  /** When false, the unlocked session is memory-only (no "Remember me"). */
  const persistSignedInRef = useRef(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const { value: persisted } = await loadValidated(
          AsyncStorage,
          PROFILE_STORAGE_KEY,
          validatePersisted,
          () => null,
          { quarantine: false },
        );
        if (!cancelled && persisted) {
          setProfile(persisted.profile);
          setSignedIn(persisted.signedIn);
          persistSignedInRef.current = persisted.signedIn;
        }
      } catch {
        // Storage unavailable — start empty.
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

  useEffect(() => {
    if (!hasLoadedRef.current) return;
    const payload: PersistedProfile = {
      profile,
      signedIn: persistSignedInRef.current && signedIn,
    };
    void saveJson(AsyncStorage, PROFILE_STORAGE_KEY, payload);
  }, [profile, signedIn]);

  const createProfile = useCallback((input: CreateProfileInput) => {
    const next = buildProfile(input);
    persistSignedInRef.current = true;
    setProfile(next);
    setSignedIn(true);
  }, []);

  const updateProfile = useCallback((patch: Partial<Omit<UserProfile, 'createdAtISO'>>) => {
    setProfile((prev) => {
      if (!prev) return prev;
      const academic = patch.academic
        ? { ...prev.academic, ...parseAcademic(patch.academic) }
        : prev.academic;
      const { localPin: _dropped, ...safePatch } = patch as typeof patch & { localPin?: string };
      const next: UserProfile = { ...prev, ...safePatch, academic };
      if (typeof next.name === 'string') next.name = next.name.trim();
      return next.name.length > 0 ? next : prev;
    });
  }, []);

  const changePin = useCallback(
    (currentPin: string, newPin: string): boolean => {
      if (!profile || !checkPin(profile, currentPin) || !isValidPin(newPin)) return false;
      setProfile((prev) => (prev ? { ...prev, localPinHash: hashLocalPin(newPin) } : prev));
      return true;
    },
    [profile],
  );

  const signIn = useCallback(
    (identifier: string, pin: string, rememberMe = true) => {
      const result = signInCheck(profile, identifier, pin);
      if (!result.ok) return result;
      persistSignedInRef.current = rememberMe;
      setSignedIn(true);
      return { ok: true as const };
    },
    [profile],
  );

  const adoptPasswordAndSignIn = useCallback((pin: string, rememberMe = true) => {
    persistSignedInRef.current = rememberMe;
    setProfile((prev) => (prev ? { ...prev, localPinHash: hashLocalPin(pin) } : prev));
    setSignedIn(true);
  }, []);

  const signOut = useCallback(() => {
    persistSignedInRef.current = false;
    setSignedIn(false);
  }, []);

  const clearProfile = useCallback(() => {
    persistSignedInRef.current = false;
    setProfile(null);
    setSignedIn(false);
  }, []);

  const value = useMemo<ProfileContextValue>(
    () => ({
      loaded,
      profile,
      signedIn,
      createProfile,
      updateProfile,
      changePin,
      signIn,
      adoptPasswordAndSignIn,
      signOut,
      clearProfile,
    }),
    [
      loaded,
      profile,
      signedIn,
      createProfile,
      updateProfile,
      changePin,
      signIn,
      adoptPasswordAndSignIn,
      signOut,
      clearProfile,
    ],
  );

  return <ProfileContext.Provider value={value}>{children}</ProfileContext.Provider>;
}

export function useProfile(): ProfileContextValue {
  const ctx = useContext(ProfileContext);
  if (!ctx) {
    throw new Error('useProfile must be used inside <ProfileProvider>');
  }
  return ctx;
}

/** Empty profile used when no provider is mounted (e.g. Jest renders). */
const EMPTY_PROFILE: ProfileContextValue = {
  loaded: true,
  profile: null,
  signedIn: false,
  createProfile: () => {},
  updateProfile: () => {},
  changePin: () => false,
  signIn: () => ({ ok: false, error: 'No local profile exists on this device yet.' }),
  adoptPasswordAndSignIn: () => {},
  signOut: () => {},
  clearProfile: () => {},
};

/** Like useProfile, but returns an empty (no-op) value instead of throwing. */
export function useProfileOptional(): ProfileContextValue {
  return useContext(ProfileContext) ?? EMPTY_PROFILE;
}
