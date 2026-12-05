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
import type { CompetencyRecord } from '../instructor/remote';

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
  if (typeof window === 'undefined' || !window.location || !window.location.origin) return null;
  const path = (window.location.pathname || '/').replace(/index\.html$/, '');
  return `${window.location.origin}${path.endsWith('/') ? path : `${path}/`}`;
}

function withRedirect(path: string): string {
  const target = appRedirectUrl();
  return target ? `${path}${path.includes('?') ? '&' : '?'}redirect_to=${encodeURIComponent(target)}` : path;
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

export type AuthResult = { ok: true; session: StudentSession } | { ok: false; reason: string };

export type SignUpResult =
  | { ok: true; session: StudentSession }
  | { ok: true; session: null; needsConfirmation: true }
  | { ok: false; reason: string };

function authHeaders(config: ReviewApi): Record<string, string> {
  return { apikey: config.key, 'Content-Type': 'application/json' };
}

async function tokenFor(
  path: string,
  email: string,
  password: string,
  fetchImpl: typeof fetch,
  config: ReviewApi,
): Promise<{ res: Response; body: { access_token?: string; user?: { id?: string; email?: string } } | null }> {
  const res = await fetchImpl(`${config.url}/auth/v1/${path}`, {
    method: 'POST',
    headers: authHeaders(config),
    body: JSON.stringify({ email: email.trim(), password }),
  });
  let body: { access_token?: string; user?: { id?: string; email?: string } } | null = null;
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
  if (!config.url || !config.key) return { ok: false, reason: 'Sign-in is not configured in this build.' };
  if (!email.trim() || !password) return { ok: false, reason: 'Enter your email and password.' };
  try {
    const { res, body } = await tokenFor('token?grant_type=password', email, password, fetchImpl, config);
    if (!res.ok || !body?.access_token || !body.user?.id) {
      const message =
        (body as unknown as { error_description?: string; msg?: string; message?: string } | null)?.error_description ??
        (body as unknown as { msg?: string } | null)?.msg ??
        (body as unknown as { message?: string } | null)?.message;
      if (/not confirmed/i.test(message ?? '')) {
        return { ok: false, reason: 'This account has not confirmed its email yet. Open the confirmation link, then sign in.' };
      }
      return { ok: false, reason: 'Wrong email or password.' };
    }
    return { ok: true, session: { accessToken: body.access_token, userId: body.user.id, email: email.trim() } };
  } catch {
    return { ok: false, reason: 'Could not reach the server.' };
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
  if (!config.url || !config.key) return { ok: false, reason: 'Sign-up is not configured in this build.' };
  if (!email.trim() || password.length < 8) return { ok: false, reason: 'Use an email and a password of 8 characters or more.' };
  try {
    const { res, body } = await tokenFor(withRedirect('signup'), email, password, fetchImpl, config);
    if (!res.ok) {
      const message = (body as unknown as { msg?: string; message?: string } | null)?.msg ?? (body as unknown as { message?: string } | null)?.message;
      if (isRateLimited(res.status, message)) return { ok: false, reason: rateLimitReason() };
      if (/already registered|already exists/i.test(message ?? '')) {
        return { ok: false, reason: 'That email already has an account. Sign in instead.' };
      }
      return { ok: false, reason: message ?? 'Could not create the account.' };
    }
    if (!body?.access_token || !body.user?.id) return { ok: true, session: null, needsConfirmation: true };
    return { ok: true, session: { accessToken: body.access_token, userId: body.user.id, email: email.trim() } };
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
  if (!config.url || !config.key) return { ok: false, reason: 'Sign-in is not configured in this build.' };
  if (!email.trim()) return { ok: false, reason: 'Enter your email address.' };
  try {
    const res = await fetchImpl(`${config.url}/auth/v1/${withRedirect('recover')}`, {
      method: 'POST',
      headers: authHeaders(config),
      body: JSON.stringify({ email: email.trim() }),
    });
    if (!res.ok) {
      const body = (await res.json().catch(() => null)) as { msg?: string; message?: string } | null;
      const message = body?.msg ?? body?.message;
      if (isRateLimited(res.status, message)) return { ok: false, reason: rateLimitReason() };
      return { ok: false, reason: 'Could not send the reset email. Try again later.' };
    }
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
  if (!config.url || !config.key) return { ok: false, reason: 'Sign-in is not configured in this build.' };
  if (!accessToken) return { ok: false, reason: 'Open the reset link from your email again.' };
  if (password.length < 8) return { ok: false, reason: 'Use a password of at least 8 characters.' };
  try {
    const res = await fetchImpl(`${config.url}/auth/v1/user`, {
      method: 'PUT',
      headers: { ...authHeaders(config), Authorization: `Bearer ${accessToken}` },
      body: JSON.stringify({ password }),
    });
    if (!res.ok) {
      const body = (await res.json().catch(() => null)) as { msg?: string; message?: string } | null;
      const message = body?.msg ?? body?.message;
      return { ok: false, reason: message ?? 'Could not set the new password.' };
    }
    return { ok: true };
  } catch {
    return { ok: false, reason: 'Could not reach the server.' };
  }
}

/** The student's own competency rows, as the server holds them. */
export async function fetchMyRecords(
  session: StudentSession,
  fetchImpl: typeof fetch = fetch,
  config: ReviewApi = apiConfig(),
): Promise<CompetencyRecord[]> {
  if (!config.url || !config.key) return [];
  try {
    const res = await fetchImpl(
      `${config.url}/rest/v1/competency_records?select=student_id,competency_id,score,evidence_count,updated_at&order=competency_id.asc`,
      { headers: { apikey: config.key, Authorization: `Bearer ${session.accessToken}` } },
    );
    if (!res.ok) return [];
    const body = await res.json();
    return Array.isArray(body) ? (body as CompetencyRecord[]) : [];
  } catch {
    return [];
  }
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
    const res = await fetchImpl(`${config.url}/rest/v1/student_profiles?on_conflict=user_id`, {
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
    });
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
    const res = await fetchImpl(`${config.url}/rest/v1/competency_records?on_conflict=student_id,competency_id`, {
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
    });
    if (res.ok) return { ok: true };
    return { ok: false, reason: res.status === 401 ? 'Your session expired. Sign in again.' : 'The server refused this record.' };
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
    const res = await fetchImpl(`${config.url}/rest/v1/student_profiles?select=display_name,must_change_password&user_id=eq.${session.userId}`, {
      headers: { apikey: config.key, Authorization: `Bearer ${session.accessToken}` },
    });
    if (!res.ok) return null;
    const rows = (await res.json()) as Array<{ display_name: string | null; must_change_password: boolean }>;
    const row = rows[0];
    return row ? { mustChangePassword: Boolean(row.must_change_password), displayName: row.display_name } : null;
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
  if (newPassword.length < 8) return { ok: false, reason: 'Use a password of 8 characters or more.' };
  try {
    const res = await fetchImpl(`${config.url}/auth/v1/user`, {
      method: 'PUT',
      headers: authHeaders(config) as Record<string, string>,
      body: JSON.stringify({ password: newPassword }),
    });
    // The auth endpoint wants the bearer token, not just the anon key.
    if (res.status === 401) {
      const retry = await fetchImpl(`${config.url}/auth/v1/user`, {
        method: 'PUT',
        headers: { apikey: config.key, Authorization: `Bearer ${session.accessToken}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: newPassword }),
      });
      if (!retry.ok) return { ok: false, reason: 'The server refused the new password.' };
    } else if (!res.ok) {
      return { ok: false, reason: 'The server refused the new password.' };
    }
    await fetchImpl(`${config.url}/rest/v1/student_profiles?user_id=eq.${session.userId}`, {
      method: 'PATCH',
      headers: { apikey: config.key, Authorization: `Bearer ${session.accessToken}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ must_change_password: false, updated_at: new Date().toISOString() }),
    }).catch(() => undefined);
    return { ok: true };
  } catch {
    return { ok: false, reason: 'Could not reach the server.' };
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
  if (!email.trim()) return { ok: false, reason: 'Enter the email you signed up with.' };
  const redirect = appRedirectUrl();
  try {
    const res = await fetchImpl(`${config.url}/auth/v1/resend`, {
      method: 'POST',
      headers: authHeaders(config),
      body: JSON.stringify({
        type: 'signup',
        email: email.trim(),
        // Without this the resent link carries whatever the project's default
        // is, which is how confirmation links came back pointing at the bare
        // host instead of the app.
        ...(redirect ? { options: { email_redirect_to: redirect } } : {}),
      }),
    });
    if (res.ok) return { ok: true };
    const body = (await res.json().catch(() => null)) as { msg?: string; message?: string } | null;
    const message = body?.msg ?? body?.message;
    if (isRateLimited(res.status, message)) return { ok: false, reason: rateLimitReason() };
    return { ok: false, reason: 'The server could not send it just now.' };
  } catch {
    return { ok: false, reason: 'Could not reach the server.' };
  }
}
