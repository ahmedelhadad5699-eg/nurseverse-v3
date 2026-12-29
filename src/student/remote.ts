// Student account and competency sync.
//
// A competency record that lives only on the student's device is not a record:
// it cannot be read by the instructor, it does not survive a new browser, and
// nobody can check it. So the student signs in with their own Supabase Auth
// account, writes their own rows through the authenticated path, and pulls them
// back down on any device.
//
// The row is keyed by the student in the database, so the client cannot write a
// record for anybody else even if it tries.
import { apiConfig, type ReviewApi } from '../reviews/remote';
import {
  GENERIC_SIGN_IN_ERROR,
  GENERIC_SIGN_UP_ERROR,
  checkAuthThrottle,
  jwtExpiryMs,
  normalizeEmail,
  recordAuthEmailSent,
  recordAuthFailure,
  recordAuthSuccess,
  validateNewPassword,
} from '../security/authHardening';
import { webAppRedirectUrl } from '../backend/config';
import {
  GMAIL_ONLY_MESSAGE,
  isAllowedRegistration,
  isGmailAddress,
  type RegistrationProvider,
} from '../security/registrationPolicy';
import type { CompetencyRecord } from '../instructor/remote';
import { fetchWithTimeout } from '../reliability/fetchWithRetry';

export interface CompetencyProvenance {
  /** What produced the evidence: quiz, skill, simulation or shift. */
  source?: string;
  /** The item that produced it: quiz set, skill, scenario or shift id. */
  sourceId?: string;
  /** When the newest evidence was recorded. */
  atISO?: string;
}

export interface StudentSession {
  accessToken: string;
  userId: string;
  email: string;
  /** Refresh token, when the server issued one. Lets the session renew
   * instead of silently going stale when the access token expires. */
  refreshToken?: string;
  /** Epoch ms when the access token expires, when known. */
  expiresAt?: number;
  provider?: RegistrationProvider;
}

/**
 * Where the emailed link should send the learner back to.
 *
 * Without this the project's own Site URL is not what decides: the request goes
 * out from the browser, and the link came back pointing at the bare host
 * (https://ahmedelhadad5699-eg.github.io/), which is a GitHub 404 - the learner
 * confirmed their address and landed nowhere. Passing redirect_to explicitly
 * pins it to the app's own address, which is also on the project's allow list.
 */
export function appRedirectUrl(): string | null {
  return webAppRedirectUrl();
}

function withRedirect(path: string): string {
  const target = appRedirectUrl();
  return target
    ? `${path}${path.includes('?') ? '&' : '?'}redirect_to=${encodeURIComponent(target)}`
    : path;
}

/**
 * Supabase answers 429 (or says "rate limit") when the project's email send
 * limit is used up. That is a wait, not a mistake the learner made, so it gets
 * its own sentence with a time in it - and nothing in the app retries on its own.
 */
export function isRateLimited(status: number, message: string | undefined): boolean {
  return status === 429 || /rate limit/i.test(message ?? '');
}

/** "Try again after 16:00, in about 25 minutes" - computed from the device clock. */
export function rateLimitReason(now: Date = new Date()): string {
  const next = new Date(now.getTime());
  next.setMinutes(0, 0, 0);
  next.setHours(next.getHours() + 1);
  const minutes = Math.max(1, Math.round((next.getTime() - now.getTime()) / 60000));
  const hhmm = `${String(next.getHours()).padStart(2, '0')}:00`;
  return `The confirmation email could not be sent: this project allows 2 emails an hour and both are used. Try again after ${hhmm}, in about ${minutes} minutes.`;
}

export type AuthResult =
  | { ok: true; session: StudentSession }
  | {
      ok: false;
      /** Learner-facing, generic: never confirms the account exists. */
      reason: string;
      /** Internal classification for UI that already knows the learner
       * (e.g. a local profile on this device). Never display as-is. */
      code?:
        | 'invalid_credentials'
        | 'email_not_confirmed'
        | 'rate_limited'
        | 'throttled'
        | 'unreachable';
    };

export type SignUpResult =
  | { ok: true; session: StudentSession }
  | { ok: true; session: null; needsConfirmation: true }
  | { ok: false; reason: string };

/**
 * Deadline for every account request (v93): these were bare fetch()
 * calls, so one stalled connection hung sign-in / sign-up / reset /
 * session-refresh forever with the button spinning. Single attempt,
 * no retry: retrying a POST could send a second confirmation or
 * reset email (the project allows 2/hour) or double-submit. A
 * timeout throws into each caller's existing catch, which already
 * answers honestly ("Could not reach the server." / null / []).
 */
const ACCOUNT_TIMEOUT_MS = 15_000;
// Sign-in gets longer + one network retry (2026-12-20 owner screenshot:
// 'Could not reach the server' on slow mobile data while Supabase auth
// health was 200). Password grant sends no email, so one retry on a
// network/timeout throw cannot double-send anything; HTTP refusals
// (wrong password etc.) are never retried.
const SIGN_IN_TIMEOUT_MS = 30_000;

function timedFetch(
  fetchImpl: typeof fetch,
  url: string,
  init?: RequestInit,
  timeoutMs = ACCOUNT_TIMEOUT_MS,
): Promise<Response> {
  return fetchWithTimeout(url, init, { fetchImpl, timeoutMs });
}

function authHeaders(config: ReviewApi): Record<string, string> {
  return { apikey: config.key, 'Content-Type': 'application/json' };
}

interface AuthTokenBody {
  // Sign-up without a session returns the user object at top level.
  id?: string;
  email?: string;
  identities?: unknown[];
  access_token?: string;
  refresh_token?: string;
  expires_at?: number;
  expires_in?: number;
  user?: {
    id?: string;
    email?: string;
    identities?: unknown[];
    email_confirmed_at?: string | null;
    confirmed_at?: string | null;
    app_metadata?: { provider?: string; providers?: string[] };
  };
  error_description?: string;
  msg?: string;
  message?: string;
}

function sessionFromBody(body: AuthTokenBody, email: string): StudentSession {
  const rawProvider = body.user?.app_metadata?.provider;
  const provider: RegistrationProvider =
    rawProvider === 'google' || rawProvider === 'facebook' ? rawProvider : 'email';
  return {
    provider,
    accessToken: body.access_token as string,
    userId: body.user?.id as string,
    email: normalizeEmail(email),
    refreshToken: body.refresh_token,
    expiresAt:
      typeof body.expires_at === 'number'
        ? body.expires_at * 1000
        : typeof body.expires_in === 'number'
          ? Date.now() + body.expires_in * 1000
          : undefined,
  };
}

async function tokenFor(
  path: string,
  email: string,
  password: string,
  fetchImpl: typeof fetch,
  config: ReviewApi,
  timeoutMs?: number,
): Promise<{ res: Response; body: AuthTokenBody | null }> {
  const res = await timedFetch(
    fetchImpl,
    `${config.url}/auth/v1/${path}`,
    {
      method: 'POST',
      headers: authHeaders(config),
      body: JSON.stringify({ email: normalizeEmail(email), password }),
    },
    timeoutMs,
  );
  let body: AuthTokenBody | null = null;
  try {
    body = (await res.json()) as typeof body;
  } catch {
    body = null;
  }
  return { res, body };
}

export async function signInStudent(
  email: string,
  password: string,
  fetchImpl: typeof fetch = fetch,
  config: ReviewApi = apiConfig(),
): Promise<AuthResult> {
  if (!config.url || !config.key)
    return { ok: false, reason: 'Sign-in is not configured in this build.' };
  if (!email.trim() || !password)
    return { ok: false, reason: 'Enter your Gmail address and password.' };
  if (!isGmailAddress(email)) return { ok: false, reason: GMAIL_ONLY_MESSAGE };
  const throttle = checkAuthThrottle('sign-in', email);
  if (!throttle.allowed) return { ok: false, reason: throttle.reason as string, code: 'throttled' };
  try {
    let tokenResult: Awaited<ReturnType<typeof tokenFor>>;
    try {
      tokenResult = await tokenFor(
        'token?grant_type=password',
        email,
        password,
        fetchImpl,
        config,
        SIGN_IN_TIMEOUT_MS,
      );
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 800));
      tokenResult = await tokenFor(
        'token?grant_type=password',
        email,
        password,
        fetchImpl,
        config,
        SIGN_IN_TIMEOUT_MS,
      );
    }
    const { res, body } = tokenResult;
    if (!res.ok || !body?.access_token || !body.user?.id) {
      const message =
        (body as unknown as { error_description?: string; msg?: string; message?: string } | null)
          ?.error_description ??
        (body as unknown as { msg?: string } | null)?.msg ??
        (body as unknown as { message?: string } | null)?.message;
      if (isRateLimited(res.status, message)) {
        return {
          ok: false,
          reason: 'Too many sign-in attempts. Wait a few minutes, then try again.',
          code: 'rate_limited',
        };
      }
      if (/not confirmed/i.test(message ?? '')) {
        // Correct password, unconfirmed address: do not count toward
        // the lockout, and do not confirm existence in the sentence.
        return { ok: false, reason: GENERIC_SIGN_IN_ERROR, code: 'email_not_confirmed' };
      }
      recordAuthFailure('sign-in', email);
      return { ok: false, reason: GENERIC_SIGN_IN_ERROR, code: 'invalid_credentials' };
    }
    recordAuthSuccess('sign-in', email);
    return { ok: true, session: sessionFromBody(body, email) };
  } catch {
    return {
      ok: false,
      reason: 'Could not reach the server. Check your connection, then try again.',
      code: 'unreachable',
    };
  }
}

/**
 * Create a student account. A project that requires email confirmation returns
 * no session, and the student confirms before signing in; a project that does
 * not returns one and the student is in immediately.
 */
export async function signUpStudent(
  email: string,
  password: string,
  fetchImpl: typeof fetch = fetch,
  config: ReviewApi = apiConfig(),
): Promise<SignUpResult> {
  if (!config.url || !config.key)
    return { ok: false, reason: 'Sign-up is not configured in this build.' };
  if (!isGmailAddress(email)) return { ok: false, reason: GMAIL_ONLY_MESSAGE };
  const passwordProblem = validateNewPassword(password, email);
  if (passwordProblem) return { ok: false, reason: passwordProblem };
  const throttle = checkAuthThrottle('sign-up', email);
  if (!throttle.allowed) return { ok: false, reason: throttle.reason as string };
  try {
    const { res, body } = await tokenFor(
      withRedirect('signup'),
      email,
      password,
      fetchImpl,
      config,
    );
    if (!res.ok) {
      const message =
        (body as unknown as { msg?: string; message?: string } | null)?.msg ??
        (body as unknown as { message?: string } | null)?.message;
      if (isRateLimited(res.status, message)) return { ok: false, reason: rateLimitReason() };
      recordAuthFailure('sign-up', email);
      // Generic on purpose, raw server text never echoed: the reply
      // must not confirm whether this email already has an account
      // (account enumeration), while still pointing a returning
      // learner at sign-in / password reset.
      return { ok: false, reason: GENERIC_SIGN_UP_ERROR };
    }
    // Supabase obfuscates a sign-up for an already-registered address:
    // 200, a user with no identities, no session, and no email sent.
    // Answer exactly like a fresh sign-up awaiting confirmation so the
    // two cases are indistinguishable from outside; the check-email
    // screen tells the learner to sign in if no email arrives.
    const identities = body?.user?.identities ?? body?.identities;
    if (Array.isArray(identities) && identities.length === 0) {
      return { ok: true, session: null, needsConfirmation: true };
    }
    if (
      !body?.access_token ||
      !body.user?.id ||
      !(body.user.email_confirmed_at || body.user.confirmed_at)
    ) {
      recordAuthEmailSent(email);
      return { ok: true, session: null, needsConfirmation: true };
    }
    recordAuthSuccess('sign-up', email);
    return { ok: true, session: sessionFromBody(body, email) };
  } catch {
    return { ok: false, reason: 'Could not reach the server.' };
  }
}

/**
 * Send the "set a new password" email.
 *
 * Same rule as sign-up: the project allows two emails an hour, so a refusal is
 * reported with a time to retry rather than retried in a loop.
 */
export async function requestPasswordReset(
  email: string,
  fetchImpl: typeof fetch = fetch,
  config: ReviewApi = apiConfig(),
): Promise<{ ok: true } | { ok: false; reason: string }> {
  if (!config.url || !config.key)
    return { ok: false, reason: 'Sign-in is not configured in this build.' };
  if (!isGmailAddress(email)) return { ok: false, reason: GMAIL_ONLY_MESSAGE };
  const throttle = checkAuthThrottle('email', email);
  if (!throttle.allowed) return { ok: false, reason: throttle.reason as string };
  try {
    const res = await timedFetch(fetchImpl, `${config.url}/auth/v1/${withRedirect('recover')}`, {
      method: 'POST',
      headers: authHeaders(config),
      body: JSON.stringify({ email: normalizeEmail(email) }),
    });
    if (!res.ok) {
      const body = (await res.json().catch(() => null)) as {
        msg?: string;
        message?: string;
      } | null;
      const message = body?.msg ?? body?.message;
      if (isRateLimited(res.status, message)) return { ok: false, reason: rateLimitReason() };
      if (res.status >= 500)
        return { ok: false, reason: 'Could not send the reset email. Try again later.' };
      // Any other refusal answers like success: whether the address
      // has an account must not be learnable from this form.
      return { ok: true };
    }
    recordAuthEmailSent(email);
    return { ok: true };
  } catch {
    return { ok: false, reason: 'Could not reach the server.' };
  }
}

/** Set a new password using the token from a recovery link. */
export async function setNewPassword(
  accessToken: string,
  password: string,
  fetchImpl: typeof fetch = fetch,
  config: ReviewApi = apiConfig(),
): Promise<{ ok: true } | { ok: false; reason: string }> {
  if (!config.url || !config.key)
    return { ok: false, reason: 'Sign-in is not configured in this build.' };
  if (!accessToken) return { ok: false, reason: 'Open the reset link from your email again.' };
  const passwordProblem = validateNewPassword(password);
  if (passwordProblem) return { ok: false, reason: passwordProblem };
  try {
    const res = await timedFetch(fetchImpl, `${config.url}/auth/v1/user`, {
      method: 'PUT',
      headers: { ...authHeaders(config), Authorization: `Bearer ${accessToken}` },
      body: JSON.stringify({ password }),
    });
    if (!res.ok) {
      const body = (await res.json().catch(() => null)) as {
        msg?: string;
        message?: string;
      } | null;
      const message = body?.msg ?? body?.message;
      if (/weak|password/i.test(message ?? '') && res.status === 422) {
        return {
          ok: false,
          reason: 'The server refused that password as too weak. Choose a longer, less common one.',
        };
      }
      return {
        ok: false,
        reason:
          res.status === 401 || res.status === 403
            ? 'That reset link has expired or was already used. Ask for a new one from the sign-in screen.'
            : 'Could not set the new password. Try again in a moment.',
      };
    }
    return { ok: true };
  } catch {
    return { ok: false, reason: 'Could not reach the server.' };
  }
}

export type FetchMyRecordsResult =
  { ok: true; records: CompetencyRecord[] } | { ok: false; reason: string };

function isCompetencyRecord(value: unknown): value is CompetencyRecord {
  if (!value || typeof value !== 'object') return false;
  const row = value as Record<string, unknown>;
  return (
    typeof row.student_id === 'string' &&
    typeof row.competency_id === 'string' &&
    row.competency_id.length > 0 &&
    typeof row.score === 'number' &&
    Number.isFinite(row.score) &&
    typeof row.evidence_count === 'number' &&
    Number.isFinite(row.evidence_count) &&
    typeof row.updated_at === 'string'
  );
}

/**
 * The student's own competency rows, as the server holds them — with
 * failure kept distinct from a proven empty record. Treating a failed
 * read as [] told a signed-in learner "No competency record on the
 * server yet" when the check never happened, and wiped the last proven
 * list after a sync whose re-read failed.
 */
export async function fetchMyRecordsResult(
  session: StudentSession,
  fetchImpl: typeof fetch = fetch,
  config: ReviewApi = apiConfig(),
): Promise<FetchMyRecordsResult> {
  if (!config.url || !config.key)
    return { ok: false, reason: 'Accounts are not configured in this build.' };
  try {
    const res = await timedFetch(
      fetchImpl,
      `${config.url}/rest/v1/competency_records?select=student_id,competency_id,score,evidence_count,updated_at&order=competency_id.asc`,
      { headers: { apikey: config.key, Authorization: `Bearer ${session.accessToken}` } },
    );
    if (!res.ok) return { ok: false, reason: 'Could not read your synced competency record.' };
    const body: unknown = await res.json();
    if (!Array.isArray(body) || !body.every(isCompetencyRecord))
      return { ok: false, reason: 'Could not read your synced competency record.' };
    return { ok: true, records: body };
  } catch {
    return { ok: false, reason: 'Could not read your synced competency record.' };
  }
}

/** The student's own competency rows; [] when unreadable. Prefer the Result form. */
export async function fetchMyRecords(
  session: StudentSession,
  fetchImpl: typeof fetch = fetch,
  config: ReviewApi = apiConfig(),
): Promise<CompetencyRecord[]> {
  const result = await fetchMyRecordsResult(session, fetchImpl, config);
  return result.ok ? result.records : [];
}

/** The name and email an instructor sees for this student. */
export async function saveStudentProfile(
  session: StudentSession,
  displayName: string,
  fetchImpl: typeof fetch = fetch,
  config: ReviewApi = apiConfig(),
): Promise<{ ok: boolean; reason?: string }> {
  if (!config.url || !config.key) return { ok: false, reason: 'Not configured.' };
  try {
    const res = await timedFetch(
      fetchImpl,
      `${config.url}/rest/v1/student_profiles?on_conflict=user_id`,
      {
        method: 'POST',
        headers: {
          apikey: config.key,
          Authorization: `Bearer ${session.accessToken}`,
          'Content-Type': 'application/json',
          Prefer: 'resolution=merge-duplicates,return=minimal',
        },
        body: JSON.stringify({
          user_id: session.userId,
          email: session.email,
          display_name: displayName.trim() || null,
          updated_at: new Date().toISOString(),
        }),
      },
    );
    return res.ok ? { ok: true } : { ok: false, reason: 'The server refused the profile.' };
  } catch {
    return { ok: false, reason: 'Could not reach the server.' };
  }
}

/** Push one competency state. The row belongs to the signed-in student. */
export async function pushCompetency(
  session: StudentSession,
  input: { competencyId: string; score: number; evidenceCount: number } & CompetencyProvenance,
  fetchImpl: typeof fetch = fetch,
  config: ReviewApi = apiConfig(),
): Promise<{ ok: boolean; reason?: string }> {
  if (!config.url || !config.key) return { ok: false, reason: 'Not configured.' };
  try {
    const res = await timedFetch(
      fetchImpl,
      `${config.url}/rest/v1/competency_records?on_conflict=student_id,competency_id`,
      {
        method: 'POST',
        headers: {
          apikey: config.key,
          Authorization: `Bearer ${session.accessToken}`,
          'Content-Type': 'application/json',
          Prefer: 'resolution=merge-duplicates,return=minimal',
        },
        body: JSON.stringify({
          student_id: session.userId,
          competency_id: input.competencyId,
          score: Math.max(0, Math.min(100, Math.round(input.score))),
          evidence_count: Math.max(0, Math.round(input.evidenceCount)),
          source: input.source ?? null,
          source_id: input.sourceId ?? null,
          last_evidence_at: input.atISO ?? null,
          updated_at: new Date().toISOString(),
        }),
      },
    );
    if (res.ok) return { ok: true };
    return {
      ok: false,
      reason:
        res.status === 401
          ? 'Your session expired. Sign in again.'
          : 'The server refused this record.',
    };
  } catch {
    return { ok: false, reason: 'Could not reach the server.' };
  }
}

/** The student's own profile row: name, email, and whether the password must change. */
export async function fetchMyProfile(
  session: StudentSession,
  fetchImpl: typeof fetch = fetch,
  config: ReviewApi = apiConfig(),
): Promise<{ mustChangePassword: boolean; displayName: string | null } | null> {
  if (!config.url || !config.key) return null;
  try {
    const res = await timedFetch(
      fetchImpl,
      `${config.url}/rest/v1/student_profiles?select=display_name,must_change_password&user_id=eq.${session.userId}`,
      {
        headers: { apikey: config.key, Authorization: `Bearer ${session.accessToken}` },
      },
    );
    if (!res.ok) return null;
    const rows = (await res.json()) as Array<{
      display_name: string | null;
      must_change_password: boolean;
    }>;
    const row = rows[0];
    return row
      ? { mustChangePassword: Boolean(row.must_change_password), displayName: row.display_name }
      : null;
  } catch {
    return null;
  }
}

/** Set a new password for the signed-in student (first sign-in after an invite). */
export async function changeMyPassword(
  session: StudentSession,
  newPassword: string,
  fetchImpl: typeof fetch = fetch,
  config: ReviewApi = apiConfig(),
): Promise<{ ok: boolean; reason?: string }> {
  if (!config.url || !config.key) return { ok: false, reason: 'Not configured.' };
  const passwordProblem = validateNewPassword(newPassword, session.email);
  if (passwordProblem) return { ok: false, reason: passwordProblem };
  try {
    const res = await timedFetch(fetchImpl, `${config.url}/auth/v1/user`, {
      method: 'PUT',
      headers: {
        apikey: config.key,
        Authorization: `Bearer ${session.accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ password: newPassword }),
    });
    if (!res.ok) return { ok: false, reason: 'The server refused the new password.' };
    const patch = await timedFetch(
      fetchImpl,
      `${config.url}/rest/v1/student_profiles?user_id=eq.${session.userId}`,
      {
        method: 'PATCH',
        headers: {
          apikey: config.key,
          Authorization: `Bearer ${session.accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ must_change_password: false, updated_at: new Date().toISOString() }),
      },
    ).catch(() => null);
    if (!patch || !patch.ok) {
      return {
        ok: false,
        reason: 'Password changed, but the profile flag could not be cleared. Sign in again.',
      };
    }
    return { ok: true };
  } catch {
    return { ok: false, reason: 'Could not reach the server.' };
  }
}

/** Renew an expiring session with its refresh token. Null when it cannot. */
export async function refreshStudentSession(
  session: StudentSession,
  fetchImpl: typeof fetch = fetch,
  config: ReviewApi = apiConfig(),
  timeoutMs: number = ACCOUNT_TIMEOUT_MS,
): Promise<StudentSession | null> {
  if (!config.url || !config.key || !session.refreshToken) return null;
  try {
    const res = await timedFetch(
      fetchImpl,
      `${config.url}/auth/v1/token?grant_type=refresh_token`,
      {
        method: 'POST',
        headers: authHeaders(config),
        body: JSON.stringify({ refresh_token: session.refreshToken }),
      },
      timeoutMs,
    );
    if (!res.ok) return null;
    const body = (await res.json().catch(() => null)) as AuthTokenBody | null;
    if (!body?.access_token || !body.user?.id) return null;
    const renewed = sessionFromBody(body, body.user.email ?? session.email);
    if (!renewed.provider || renewed.provider === 'email')
      renewed.provider = session.provider ?? 'email';
    return isAllowedRegistration(renewed.provider, renewed.email) ? renewed : null;
  } catch {
    return null;
  }
}

/**
 * Build a session from a confirmation/invite link token by asking the
 * server who it belongs to. The token is never trusted for identity
 * fields the client could invent.
 */
export async function sessionFromAccessToken(
  accessToken: string,
  refreshToken: string | null,
  fetchImpl: typeof fetch = fetch,
  config: ReviewApi = apiConfig(),
): Promise<StudentSession | null> {
  if (!config.url || !config.key || !accessToken) return null;
  try {
    const res = await timedFetch(fetchImpl, `${config.url}/auth/v1/user`, {
      headers: { apikey: config.key, Authorization: `Bearer ${accessToken}` },
    });
    if (!res.ok) return null;
    const user = (await res.json().catch(() => null)) as {
      id?: string;
      email?: string;
      email_confirmed_at?: string | null;
      confirmed_at?: string | null;
      app_metadata?: { provider?: string };
    } | null;
    if (!user?.id || !user.email || !(user.email_confirmed_at || user.confirmed_at)) return null;
    const provider: RegistrationProvider =
      user.app_metadata?.provider === 'google' || user.app_metadata?.provider === 'facebook'
        ? user.app_metadata.provider
        : 'email';
    if (!isAllowedRegistration(provider, user.email)) return null;
    return {
      provider,
      accessToken,
      userId: user.id,
      email: user.email,
      refreshToken: refreshToken ?? undefined,
      expiresAt: jwtExpiryMs(accessToken),
    };
  } catch {
    return null;
  }
}

/** Revoke the server session (best effort; local copy is dropped regardless). */
export async function signOutStudent(
  session: StudentSession | null,
  fetchImpl: typeof fetch = fetch,
  config: ReviewApi = apiConfig(),
): Promise<void> {
  if (!config.url || !config.key || !session?.accessToken) return;
  try {
    await timedFetch(fetchImpl, `${config.url}/auth/v1/logout`, {
      method: 'POST',
      headers: { apikey: config.key, Authorization: `Bearer ${session.accessToken}` },
    });
  } catch {
    // Best effort only.
  }
}

export type PushSummary = { pushed: number; failed: number; reason?: string };

/** Push every competency state that has evidence behind it. */
export async function pushAllCompetencies(
  session: StudentSession,
  states: ({ id: string; mastery: number; evidenceCount: number } & CompetencyProvenance)[],
  fetchImpl: typeof fetch = fetch,
  config: ReviewApi = apiConfig(),
): Promise<PushSummary> {
  let pushed = 0;
  let failed = 0;
  let reason: string | undefined;
  for (const state of states) {
    if (state.evidenceCount <= 0) continue;
    const result = await pushCompetency(
      session,
      {
        competencyId: state.id,
        score: state.mastery,
        evidenceCount: state.evidenceCount,
        source: state.source,
        sourceId: state.sourceId,
        atISO: state.atISO,
      },
      fetchImpl,
      config,
    );
    if (result.ok) pushed += 1;
    else {
      failed += 1;
      reason = result.reason;
    }
  }
  return { pushed, failed, reason };
}

/** Send the confirmation email again. The project keeps confirmation on. */
export async function resendConfirmation(
  email: string,
  fetchImpl: typeof fetch = fetch,
  config: ReviewApi = apiConfig(),
): Promise<{ ok: boolean; reason?: string }> {
  if (!config.url || !config.key) return { ok: false, reason: 'Not configured.' };
  if (!isGmailAddress(email)) return { ok: false, reason: GMAIL_ONLY_MESSAGE };
  const throttle = checkAuthThrottle('email', email);
  if (!throttle.allowed) return { ok: false, reason: throttle.reason as string };
  const redirect = appRedirectUrl();
  try {
    const res = await timedFetch(fetchImpl, `${config.url}/auth/v1/resend`, {
      method: 'POST',
      headers: authHeaders(config),
      body: JSON.stringify({
        type: 'signup',
        email: normalizeEmail(email),
        // Without this the resent link carries whatever the project's default
        // is, which is how confirmation links came back pointing at the bare
        // host instead of the app.
        ...(redirect ? { options: { email_redirect_to: redirect } } : {}),
      }),
    });
    if (res.ok) {
      recordAuthEmailSent(email);
      return { ok: true };
    }
    const body = (await res.json().catch(() => null)) as { msg?: string; message?: string } | null;
    const message = body?.msg ?? body?.message;
    if (isRateLimited(res.status, message)) return { ok: false, reason: rateLimitReason() };
    if (res.status >= 500) return { ok: false, reason: 'The server could not send it just now.' };
    // Indistinguishable from success (no account-existence leak).
    return { ok: true };
  } catch {
    return { ok: false, reason: 'Could not reach the server.' };
  }
}

export type DeleteAccountResult =
  { ok: true } | { ok: false; reason: string; unavailable?: boolean };

/**
 * Delete the signed-in server account via the `delete_my_account`
 * RPC (db/schema-v5.5-account-deletion.sql). The function runs as the
 * authenticated user, deletes only auth.uid()'s account, and reports
 * a blocked status instead of erasing reviewer/instructor audit
 * records. Until Ahmed applies that SQL, the RPC does not exist and
 * this returns `unavailable` — the UI must say so honestly and must
 * not claim the server account was deleted.
 */
export async function deleteMyAccount(
  session: StudentSession,
  fetchImpl: typeof fetch = fetch,
  config: ReviewApi = apiConfig(),
): Promise<DeleteAccountResult> {
  if (!config.url || !config.key) {
    return {
      ok: false,
      reason: 'Account deletion is not configured in this build.',
      unavailable: true,
    };
  }
  try {
    const res = await timedFetch(fetchImpl, `${config.url}/rest/v1/rpc/delete_my_account`, {
      method: 'POST',
      headers: {
        apikey: config.key,
        Authorization: `Bearer ${session.accessToken}`,
        'Content-Type': 'application/json',
      },
      body: '{}',
    });
    if (res.status === 404) {
      return {
        ok: false,
        reason:
          'Server account deletion is not switched on yet (the owner still has to apply the account-deletion database update). Your server account was NOT deleted.',
        unavailable: true,
      };
    }
    const body = (await res.json().catch(() => null)) as
      { status?: string; reason?: string } | string | null;
    if (!res.ok) {
      return {
        ok: false,
        reason:
          res.status === 401
            ? 'Your session expired. Sign in again, then retry deletion.'
            : 'The server refused account deletion. Your account was NOT deleted.',
      };
    }
    const status = typeof body === 'object' && body !== null ? body.status : undefined;
    if (status === 'deleted') return { ok: true };
    if (status === 'blocked') {
      return {
        ok: false,
        reason:
          (typeof body === 'object' && body !== null && body.reason) ||
          'This account holds reviewer or instructor records that must be handled by the owner before deletion. Your account was NOT deleted.',
      };
    }
    return {
      ok: false,
      reason: 'The server did not confirm deletion. Your account was NOT deleted.',
    };
  } catch {
    return { ok: false, reason: 'Could not reach the server. Your account was NOT deleted.' };
  }
}
