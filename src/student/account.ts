/**
 * The learner's server account, remembered on the device.
 *
 * A learner creates an account in the Welcome flow, confirms the email, and then
 * expects the rest of the app to know who they are. Without this the same learner
 * has to type the email and password again in Competency intelligence before
 * anything syncs, which is how a real account ends up looking like it was never
 * created.
 *
 * What is stored: the account id, the email, and the access/refresh tokens
 * the server issued. Tokens expire and are revoked on sign-out; the
 * password is never stored by this module (or anywhere else — the local
 * profile keeps only a hash of it). Storage is AsyncStorage, which is
 * not encrypted: on web that is localStorage. That is the platform
 * reality for this app today and is stated plainly in Settings.
 */
import AsyncStorage from '@react-native-async-storage/async-storage';
import { refreshStudentSession, signOutStudent, type StudentSession } from './remote';
import { getSupabase } from '../backend/supabase';

export const STUDENT_SESSION_KEY = '@nurseverse/student-session/v1';
const KEY = STUDENT_SESSION_KEY;

export async function saveStudentSession(session: StudentSession | null): Promise<void> {
  try {
    if (!session) {
      await AsyncStorage.removeItem(KEY);
      return;
    }
    await AsyncStorage.setItem(KEY, JSON.stringify(session));
  } catch {
    // A device that refuses storage still works; the learner signs in again.
  }
  // Bridge into the supabase-js client so progress sync (which reads that
  // client's session) works for email accounts too, not only social ones.
  // Before this, an email learner's progress never synced while the UI
  // implied it did. Best effort: a failure leaves competency sync intact.
  if (session?.refreshToken) {
    try {
      await getSupabase()?.auth.setSession({
        access_token: session.accessToken,
        refresh_token: session.refreshToken,
      });
    } catch {
      // Offline or refused — the next sign-in bridges again.
    }
  }
}

export async function loadStudentSession(): Promise<StudentSession | null> {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== 'object' || parsed === null) return null;
    const p = parsed as Partial<StudentSession>;
    if (typeof p.accessToken !== 'string' || typeof p.userId !== 'string' || typeof p.email !== 'string') return null;
    if (!p.accessToken || !p.userId || !p.email) return null;
    return {
      accessToken: p.accessToken,
      userId: p.userId,
      email: p.email,
      refreshToken: typeof p.refreshToken === 'string' ? p.refreshToken : undefined,
      expiresAt: typeof p.expiresAt === 'number' ? p.expiresAt : undefined,
    };
  } catch {
    return null;
  }
}

/**
 * The stored session, renewed first when it is expired or about to.
 * Returns null (and forgets the record) when it cannot be renewed, so
 * callers never act on a silently stale token and read the resulting
 * 401s as "no data".
 */
export async function loadValidStudentSession(now: number = Date.now()): Promise<StudentSession | null> {
  const stored = await loadStudentSession();
  if (!stored) return null;
  const expiring = typeof stored.expiresAt === 'number' && stored.expiresAt - now < 60_000;
  if (!expiring) return stored;
  const renewed = await refreshStudentSession(stored);
  if (!renewed) {
    await saveStudentSession(null);
    return null;
  }
  await saveStudentSession(renewed);
  return renewed;
}

/**
 * Sign out of the server account everywhere on this device: revoke the
 * REST session, sign the supabase-js client out, and forget the stored
 * record. Local profile/progress are the caller's separate concern.
 */
export async function signOutEverywhere(): Promise<void> {
  const stored = await loadStudentSession();
  await signOutStudent(stored);
  try {
    await getSupabase()?.auth.signOut();
  } catch {
    // Best effort; the stored record is dropped below regardless.
  }
  await saveStudentSession(null);
}
