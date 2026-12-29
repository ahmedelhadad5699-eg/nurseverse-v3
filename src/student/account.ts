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
 * profile keeps only a hash of it). On web the record lives in
 * persistent localStorage (owner decision 2026-12-12: login
 * survives closing the tab/app until sign-out); on native it
 * is AsyncStorage in the app sandbox. Neither is encrypted — a static
 * site has no httpOnly cookie option — see
 * src/security/sessionStorage.ts for the honest limits.
 */
import { refreshStudentSession, signOutStudent, type StudentSession } from './remote';
import { getSupabase } from '../backend/supabase';
import { SUPABASE_AUTH_STORAGE_KEY } from '../backend/config';
import { authSessionStorage, purgeAuthStorage } from '../security/sessionStorage';
import { jwtExpiryMs } from '../security/authHardening';
import { isAllowedRegistration } from '../security/registrationPolicy';

/** Every key that can hold this project's token material. */
const ALL_AUTH_KEYS = [
  '@nurseverse/student-session/v1',
  SUPABASE_AUTH_STORAGE_KEY,
  `${SUPABASE_AUTH_STORAGE_KEY}-code-verifier`,
];

export const STUDENT_SESSION_KEY = '@nurseverse/student-session/v1';
const KEY = STUDENT_SESSION_KEY;

export async function saveStudentSession(session: StudentSession | null): Promise<void> {
  try {
    if (!session) {
      // Signing out / forgetting the session erases BOTH token copies
      // (this record and supabase-js's), not just this one — otherwise
      // progress sync kept acting as the signed-out learner.
      await purgeAuthStorage(ALL_AUTH_KEYS);
      return;
    }
    await authSessionStorage.setItem(KEY, JSON.stringify(session));
  } catch {
    // A device that refuses storage still works; the learner signs in again.
  }
  // Bridge into the supabase-js client so progress sync (which reads that
  // client's session) works for email accounts too, not only social ones.
  // Before this, an email learner's progress never synced while the UI
  // implied it did. Best effort: a failure leaves competency sync intact.
  // NOT awaited (Ahmed 2026-12-29: «المنصة مش بتفتح»): at boot the app
  // sits on plain navy until the session check finishes, and this bridge
  // loads the supabase-js chunk then makes an auth call (20s deadline) —
  // awaiting it kept the platform blank long after the session itself
  // was already renewed and stored above. The record is persisted
  // before this point; sync reads the bridged session on its next round.
  if (session?.refreshToken) {
    const { accessToken, refreshToken } = session;
    void (async () => {
      try {
        await (
          await getSupabase()
        )?.auth.setSession({
          access_token: accessToken,
          refresh_token: refreshToken,
        });
      } catch {
        // Offline or refused — the next sign-in bridges again.
      }
    })();
  }
}

export async function loadStudentSession(): Promise<StudentSession | null> {
  try {
    const raw = await authSessionStorage.getItem(KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== 'object' || parsed === null) return null;
    const p = parsed as Partial<StudentSession>;
    if (
      typeof p.accessToken !== 'string' ||
      typeof p.userId !== 'string' ||
      typeof p.email !== 'string'
    )
      return null;
    if (!p.accessToken || !p.userId || !p.email) return null;
    const provider = p.provider === 'google' || p.provider === 'facebook' ? p.provider : 'email';
    if (!isAllowedRegistration(provider, p.email)) return null;
    return {
      provider,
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
export async function loadValidStudentSession(
  now: number = Date.now(),
): Promise<StudentSession | null> {
  const stored = await loadStudentSession();
  if (!stored) return null;
  // Sessions saved before expiry was recorded (or by social sign-in)
  // may lack expiresAt: derive it from the token itself instead of
  // treating the session as valid forever.
  const expiresAt = stored.expiresAt ?? jwtExpiryMs(stored.accessToken);
  const expiring = typeof expiresAt === 'number' && expiresAt - now < 60_000;
  if (!expiring) return stored;
  // Boot deadline (Ahmed 2026-12-29: «المنصة مش بتفتح»): the app shows
  // plain navy until this check settles, so a stalled refresh must not
  // hold the first interface for the full 15s account deadline. 6s is
  // ample for one token call; on timeout the expired-token path below
  // still applies honestly.
  const renewed = await refreshStudentSession(stored, fetch, undefined, 6_000);
  if (!renewed) {
    if (typeof expiresAt === 'number' && expiresAt <= now) {
      // Access token is dead and renewal failed: forget everything.
      await saveStudentSession(null);
      return null;
    }
    // Still inside its last minute (or expiry unknown): a transient
    // network failure must not destroy a session that may still work.
    return stored;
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
    await (await getSupabase())?.auth.signOut();
  } catch {
    // Best effort; every local token copy is purged below regardless,
    // even when the network or the client chunk is unavailable.
  }
  await purgeAuthStorage(ALL_AUTH_KEYS);
}
