// Clinical review records — server side.
//
// A review decision is an audit record: who signed it, in what role, at what
// stage, against which version and source. That record cannot live in a browser
// profile, because then it exists for one person on one machine and nobody can
// check it. It lives in Postgres behind RLS, and this module is the only way the
// app writes it.
//
// Two rules follow from that:
//   * the reviewer name is never typed by the app — it comes back from the
//     server for the signed-in account, so a reviewer cannot sign as somebody
//     else;
//   * the browser only reads. Reading needs no session, writing needs one, and
//     the database refuses a write from a role that does not own that stage.
//
// The project URL and client key are public by design (they ship in every
// Supabase web app). They identify the project, not the person. The person is
// the access token.
import type { ClinicalStage, ReviewerRole } from '../engine/clinicalReview';
import { SUPABASE_ANON_KEY, SUPABASE_URL } from '../backend/config';
import {
  checkAuthThrottle,
  normalizeEmail,
  recordAuthFailure,
  recordAuthSuccess,
} from '../security/authHardening';
import { fetchWithTimeout } from '../reliability/fetchWithRetry';
/** v94: every request here carries a 15s deadline, single attempt.
 *  No retry — several of these are writes (issue certificate, record
 *  review, invite/assign) and a blind retry could double-apply them.
 *  A timeout throws into the existing honest catch in each caller. */
const REMOTE_TIMEOUT_MS = 15_000;
function timedFetch(fetchImpl: typeof fetch, url: string, init?: RequestInit): Promise<Response> {
  return fetchWithTimeout(url, init, { fetchImpl, timeoutMs: REMOTE_TIMEOUT_MS });
}

export interface ReviewRow {
  id: string;
  item_id: string;
  item_kind: string;
  version: string;
  from_stage: ClinicalStage;
  to_stage: ClinicalStage;
  decision: 'advance' | 'revise' | 'reject';
  reviewer_name: string;
  reviewer_role: string;
  reviewer_credentials?: string | null;
  source: string | null;
  reference: string | null;
  notes: string | null;
  decided_at: string;
}

export interface ReviewerSession {
  accessToken: string;
  userId: string;
  email: string;
  displayName: string;
  role: ReviewerRole;
  /**
   * The reviewer's professional credentials. Read back from the reviewer_roles
   * row so a reviewer cannot type a qualification they do not hold; empty when
   * the account has none recorded, and then the approval step refuses.
   */
  credentials?: string;
  organisation?: string;
}

export type NewDecision = {
  item_id: string;
  item_kind: string;
  version: string;
  from_stage: ClinicalStage;
  to_stage: ClinicalStage;
  decision: 'advance' | 'revise' | 'reject';
  reviewer_credentials?: string | null;
  source?: string | null;
  reference?: string | null;
  notes?: string | null;
};

export interface ReviewApi {
  url: string;
  key: string;
}

function readEnv(value: string | undefined): string {
  return (value ?? '').trim();
}

/**
 * Metro only inlines a literal `process.env.EXPO_PUBLIC_*` reference, so each
 * variable is read through its own literal (see src/ai/config.ts). It is read at
 * call time so a build with no project configured degrades to read-only instead
 * of crashing, and so tests can drive the client with an explicit config.
 */
export function apiConfig(): ReviewApi {
  const explicit = readEnv(process.env.EXPO_PUBLIC_SUPABASE_URL);
  const proxy = readEnv(process.env.EXPO_PUBLIC_AI_PROXY_URL);
  const fromProxy = proxy.match(/^(https:\/\/[^/]+)/);
  // Fall back to the one public project config (src/backend/config.ts).
  // Before this, email sign-in/sign-up/reset silently reported "not
  // configured" in any build made without the EXPO_PUBLIC_* variables,
  // while social sign-in and progress sync (which read backend/config)
  // worked — the same account looked half-created. The publishable key
  // is public by design; RLS is the protection, not key secrecy.
  return {
    url: (explicit || (fromProxy ? fromProxy[1] : '') || SUPABASE_URL).replace(/\/+$/, ''),
    key: readEnv(process.env.EXPO_PUBLIC_SUPABASE_APP_KEY) || SUPABASE_ANON_KEY,
  };
}

export function reviewsConfigured(): boolean {
  const { url, key } = apiConfig();
  return url.length > 0 && key.length > 0;
}

const SELECT =
  'id,item_id,item_kind,version,from_stage,to_stage,decision,reviewer_name,reviewer_role,reviewer_credentials,source,reference,notes,decided_at';

async function bodyOf(res: Response): Promise<unknown> {
  try {
    return await res.json();
  } catch {
    return null;
  }
}

/** Every recorded decision, oldest first. Empty when the build has no project. */
export async function fetchReviewRows(
  fetchImpl: typeof fetch = fetch,
  config: ReviewApi = apiConfig(),
): Promise<ReviewRow[]> {
  if (!config.url || !config.key) return [];
  try {
    const res = await timedFetch(
      fetchImpl,
      `${config.url}/rest/v1/clinical_reviews?select=${SELECT}&order=decided_at.asc&limit=1000`,
      { headers: { apikey: config.key, Authorization: `Bearer ${config.key}` } },
    );
    if (!res.ok) return [];
    const rows = await bodyOf(res);
    return Array.isArray(rows) ? (rows as ReviewRow[]) : [];
  } catch {
    return [];
  }
}

export type SignInResult = { ok: true; session: ReviewerSession } | { ok: false; reason: string };

/**
 * Sign a reviewer in and read the role the server holds for that account. An
 * account with no reviewer role is signed straight back out: it can read the
 * trail like anyone else, but it cannot add to it.
 */
export async function signInReviewer(
  email: string,
  password: string,
  fetchImpl: typeof fetch = fetch,
  config: ReviewApi = apiConfig(),
): Promise<SignInResult> {
  if (!config.url || !config.key) {
    return { ok: false, reason: 'Reviewer sign-in is not configured in this build.' };
  }
  if (!email.trim() || !password) {
    return { ok: false, reason: 'Enter the reviewer email and password.' };
  }
  const throttle = checkAuthThrottle('sign-in', email);
  if (!throttle.allowed) return { ok: false, reason: throttle.reason as string };
  let tokenBody: unknown;
  let tokenRes: Response;
  try {
    tokenRes = await timedFetch(fetchImpl, `${config.url}/auth/v1/token?grant_type=password`, {
      method: 'POST',
      headers: { apikey: config.key, 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: normalizeEmail(email), password }),
    });
    tokenBody = await bodyOf(tokenRes);
  } catch {
    return { ok: false, reason: 'Could not reach the review server.' };
  }
  const token = tokenBody as { access_token?: string; user?: { id?: string } } | null;
  if (!tokenRes.ok || !token?.access_token || !token.user?.id) {
    recordAuthFailure('sign-in', email);
    return { ok: false, reason: 'Wrong email or password.' };
  }
  recordAuthSuccess('sign-in', email);
  const userId = token.user.id;
  try {
    const roleRes = await timedFetch(
      fetchImpl,
      `${config.url}/rest/v1/reviewer_roles?select=role,display_name,credentials,organisation&user_id=eq.${userId}`,
      { headers: { apikey: config.key, Authorization: `Bearer ${token.access_token}` } },
    );
    const roles = await bodyOf(roleRes);
    const row = Array.isArray(roles)
      ? (roles[0] as
          | { role?: string; display_name?: string; credentials?: string; organisation?: string }
          | undefined)
      : undefined;
    if (!row?.role) {
      await signOutReviewer(token.access_token, fetchImpl, config);
      return { ok: false, reason: 'This account holds no reviewer role.' };
    }
    return {
      ok: true,
      session: {
        accessToken: token.access_token,
        userId,
        email: email.trim(),
        displayName: row.display_name ?? email.trim(),
        role: row.role as ReviewerRole,
        credentials: row.credentials ?? undefined,
        organisation: row.organisation ?? undefined,
      },
    };
  } catch {
    return { ok: false, reason: 'Could not read the reviewer role.' };
  }
}

export async function signOutReviewer(
  accessToken: string,
  fetchImpl: typeof fetch = fetch,
  config: ReviewApi = apiConfig(),
): Promise<void> {
  if (!config.url || !config.key || !accessToken) return;
  try {
    await timedFetch(fetchImpl, `${config.url}/auth/v1/logout`, {
      method: 'POST',
      headers: { apikey: config.key, Authorization: `Bearer ${accessToken}` },
    });
  } catch {
    // Signing out is best effort: the token is dropped locally either way.
  }
}

function refusal(status: number, body: unknown): string {
  if (status === 401) return 'Your reviewer session has expired. Sign in again.';
  if (status === 403) return 'The review server refused this decision for your role.';
  const message = (body as { message?: string } | null)?.message;
  return message
    ? `The review server refused this decision: ${message}`
    : 'The review server refused this decision.';
}

/** Append one decision. This is the only write path in the app. */
export async function postDecision(
  session: ReviewerSession,
  decision: NewDecision,
  fetchImpl: typeof fetch = fetch,
  config: ReviewApi = apiConfig(),
): Promise<{ ok: true; row: ReviewRow } | { ok: false; reason: string }> {
  if (!config.url || !config.key) {
    return { ok: false, reason: 'The review server is not configured in this build.' };
  }
  let res: Response;
  let body: unknown;
  try {
    res = await timedFetch(fetchImpl, `${config.url}/rest/v1/clinical_reviews`, {
      method: 'POST',
      headers: {
        apikey: config.key,
        Authorization: `Bearer ${session.accessToken}`,
        'Content-Type': 'application/json',
        Prefer: 'return=representation',
      },
      body: JSON.stringify({
        ...decision,
        // Never taken from the form: the server holds these for the account.
        reviewer_id: session.userId,
        reviewer_name: session.displayName,
        reviewer_role: session.role,
        reviewer_credentials: decision.reviewer_credentials ?? session.credentials ?? null,
      }),
    });
    body = await bodyOf(res);
  } catch {
    return { ok: false, reason: 'Could not reach the review server. Nothing was recorded.' };
  }
  if (!res.ok) return { ok: false, reason: refusal(res.status, body) };
  const row = Array.isArray(body) ? (body[0] as ReviewRow) : (body as ReviewRow);
  return { ok: true, row };
}
