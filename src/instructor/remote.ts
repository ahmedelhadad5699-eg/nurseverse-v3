// Instructor mode — the client for cohorts, assignments and competency records.
//
// Everything here is a read or a write that the database decides about: the
// policies in db/schema-v4.3-instructor.sql limit an instructor to their own
// cohort and a student to their own record, so this module does not filter by
// hand and does not try to enforce anything the server already enforces.
import { apiConfig, type ReviewApi } from '../reviews/remote';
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

export interface Cohort {
  id: string;
  name: string;
  instructor_id: string;
  created_at: string;
}

export interface CohortMember {
  cohort_id: string;
  student_id: string;
  joined_at: string;
}

export interface Assignment {
  id: string;
  cohort_id: string;
  item_kind: 'scenario' | 'skill' | 'quiz';
  item_id: string;
  due_at: string | null;
  created_at: string;
}

export interface CompetencyRecord {
  student_id: string;
  competency_id: string;
  score: number;
  evidence_count: number;
  updated_at: string;
  /** What produced the evidence, so a score carries its provenance. */
  source?: string | null;
  source_id?: string | null;
  last_evidence_at?: string | null;
}

export interface InstructorSession {
  accessToken: string;
  userId: string;
}

function base(config: ReviewApi): string | null {
  if (!config.url || !config.key) return null;
  return `${config.url}/rest/v1`;
}

function headers(config: ReviewApi, token: string): Record<string, string> {
  return {
    apikey: config.key,
    Authorization: `Bearer ${token}`,
    'Content-Type': 'application/json',
  };
}

async function read<T>(
  token: string,
  path: string,
  fetchImpl: typeof fetch,
  config: ReviewApi,
): Promise<T[]> {
  const url = base(config);
  if (!url || !token) return [];
  try {
    const res = await timedFetch(fetchImpl, `${url}/${path}`, { headers: headers(config, token) });
    if (!res.ok) return [];
    const body = await res.json();
    return Array.isArray(body) ? (body as T[]) : [];
  } catch {
    return [];
  }
}

export async function fetchCohorts(
  token: string,
  fetchImpl: typeof fetch = fetch,
  config: ReviewApi = apiConfig(),
): Promise<Cohort[]> {
  return read<Cohort>(
    token,
    'cohorts?select=id,name,instructor_id,created_at&order=created_at.asc',
    fetchImpl,
    config,
  );
}

export async function fetchMembers(
  token: string,
  cohortId: string,
  fetchImpl: typeof fetch = fetch,
  config: ReviewApi = apiConfig(),
): Promise<CohortMember[]> {
  return read<CohortMember>(
    token,
    `cohort_members?select=cohort_id,student_id,joined_at&cohort_id=eq.${cohortId}`,
    fetchImpl,
    config,
  );
}

export async function fetchAssignments(
  token: string,
  cohortId: string,
  fetchImpl: typeof fetch = fetch,
  config: ReviewApi = apiConfig(),
): Promise<Assignment[]> {
  return read<Assignment>(
    token,
    `assignments?select=id,cohort_id,item_kind,item_id,due_at,created_at&cohort_id=eq.${cohortId}&order=created_at.desc`,
    fetchImpl,
    config,
  );
}

/** The competency records of the students the caller is allowed to read. */
export async function fetchCompetencyRecords(
  token: string,
  fetchImpl: typeof fetch = fetch,
  config: ReviewApi = apiConfig(),
): Promise<CompetencyRecord[]> {
  return read<CompetencyRecord>(
    token,
    'competency_records?select=student_id,competency_id,score,evidence_count,updated_at,source,source_id,last_evidence_at&order=updated_at.desc',
    fetchImpl,
    config,
  );
}

export type InviteResult =
  { ok: true; studentId: string; tempPassword: string } | { ok: false; reason: string };

/**
 * Create the student account from the instructor side.
 *
 * The school cannot rely on a confirmation email (the built-in sender is rate
 * limited), so the account is created already confirmed with a one-time
 * password. The password comes back once, here, and is never stored: the
 * instructor hands it to the student, who must change it at first sign-in.
 */
export async function inviteStudent(
  session: InstructorSession,
  input: { cohortId: string; email: string; name?: string },
  fetchImpl: typeof fetch = fetch,
  config: ReviewApi = apiConfig(),
): Promise<InviteResult> {
  const url = base(config);
  if (!url) return { ok: false, reason: 'The server is not configured in this build.' };
  if (!input.email.trim()) return { ok: false, reason: 'Enter the student email.' };
  try {
    const res = await timedFetch(fetchImpl, `${url}/rpc/invite_student_to_cohort`, {
      method: 'POST',
      headers: headers(config, session.accessToken),
      body: JSON.stringify({
        target_cohort: input.cohortId,
        student_email: input.email.trim(),
        student_name: input.name?.trim() ? input.name.trim() : null,
      }),
    });
    if (!res.ok) {
      const body = (await res.json().catch(() => null)) as { message?: string } | null;
      const message = body?.message ?? '';
      if (message.includes('already_registered'))
        return {
          ok: false,
          reason: 'That email already has an account. Ask the student to sign in instead.',
        };
      if (message.includes('forbidden'))
        return { ok: false, reason: 'You do not own this cohort.' };
      if (message.includes('invalid email'))
        return { ok: false, reason: 'That email does not look right.' };
      return { ok: false, reason: refusal(res.status) };
    }
    const rows = (await res.json()) as Array<{ student_id: string; temp_password: string }>;
    const row = rows[0];
    if (!row) return { ok: false, reason: 'The server created nothing.' };
    return { ok: true, studentId: row.student_id, tempPassword: row.temp_password };
  } catch {
    return { ok: false, reason: 'Could not reach the server. Nothing was created.' };
  }
}

export type WriteResult = { ok: true } | { ok: false; reason: string };

function refusal(status: number): string {
  if (status === 401) return 'Your session has expired. Sign in again.';
  if (status === 403) return 'The database refused this for your account.';
  if (status === 409) return 'That record already exists.';
  return 'The database refused this change.';
}

export async function createAssignment(
  token: string,
  input: {
    cohortId: string;
    kind: 'scenario' | 'skill' | 'quiz';
    itemId: string;
    dueAt?: string | null;
  },
  fetchImpl: typeof fetch = fetch,
  config: ReviewApi = apiConfig(),
): Promise<WriteResult> {
  const url = base(config);
  if (!url) return { ok: false, reason: 'The server is not configured in this build.' };
  try {
    const res = await timedFetch(fetchImpl, `${url}/assignments`, {
      method: 'POST',
      headers: { ...headers(config, token), Prefer: 'return=minimal' },
      body: JSON.stringify({
        cohort_id: input.cohortId,
        item_kind: input.kind,
        item_id: input.itemId,
        due_at: input.dueAt ?? null,
      }),
    });
    if (!res.ok) return { ok: false, reason: refusal(res.status) };
    return { ok: true };
  } catch {
    return { ok: false, reason: 'Could not reach the server. Nothing was assigned.' };
  }
}

/**
 * A student writes their own competency record. The row is keyed by the student
 * in the database, so a caller can only ever write their own.
 */
export async function saveCompetencyRecord(
  token: string,
  input: { competencyId: string; score: number; evidenceCount: number },
  fetchImpl: typeof fetch = fetch,
  config: ReviewApi = apiConfig(),
): Promise<WriteResult> {
  const url = base(config);
  if (!url) return { ok: false, reason: 'The server is not configured in this build.' };
  try {
    const res = await timedFetch(
      fetchImpl,
      `${url}/competency_records?on_conflict=student_id,competency_id`,
      {
        method: 'POST',
        headers: {
          ...headers(config, token),
          Prefer: 'resolution=merge-duplicates,return=minimal',
        },
        body: JSON.stringify({
          competency_id: input.competencyId,
          score: Math.max(0, Math.min(100, input.score)),
          evidence_count: Math.max(0, Math.round(input.evidenceCount)),
          updated_at: new Date().toISOString(),
        }),
      },
    );
    if (!res.ok) return { ok: false, reason: refusal(res.status) };
    return { ok: true };
  } catch {
    return { ok: false, reason: 'Could not reach the server. Nothing was saved.' };
  }
}

export type AccountSignIn =
  { ok: true; session: InstructorSession; email: string } | { ok: false; reason: string };

/** Sign in as any account; the database decides what that account may see. */
export async function signInAccount(
  email: string,
  password: string,
  fetchImpl: typeof fetch = fetch,
  config: ReviewApi = apiConfig(),
): Promise<AccountSignIn> {
  if (!config.url || !config.key)
    return { ok: false, reason: 'Sign-in is not configured in this build.' };
  if (!email.trim() || !password) return { ok: false, reason: 'Enter your email and password.' };
  const throttle = checkAuthThrottle('sign-in', email);
  if (!throttle.allowed) return { ok: false, reason: throttle.reason as string };
  try {
    const res = await timedFetch(fetchImpl, `${config.url}/auth/v1/token?grant_type=password`, {
      method: 'POST',
      headers: { apikey: config.key, 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: normalizeEmail(email), password }),
    });
    const body = (await res.json()) as { access_token?: string; user?: { id?: string } };
    if (!res.ok || !body?.access_token || !body.user?.id) {
      recordAuthFailure('sign-in', email);
      return { ok: false, reason: 'Wrong email or password.' };
    }
    recordAuthSuccess('sign-in', email);
    return {
      ok: true,
      session: { accessToken: body.access_token, userId: body.user.id },
      email: email.trim(),
    };
  } catch {
    return { ok: false, reason: 'Could not reach the server.' };
  }
}

export interface StudentProfile {
  user_id: string;
  email: string;
  display_name: string | null;
}

export async function createCohort(
  session: InstructorSession,
  name: string,
  fetchImpl: typeof fetch = fetch,
  config: ReviewApi = apiConfig(),
): Promise<WriteResult> {
  const url = base(config);
  if (!url) return { ok: false, reason: 'The server is not configured in this build.' };
  if (name.trim().length < 2) return { ok: false, reason: 'Give the cohort a name.' };
  try {
    const res = await timedFetch(fetchImpl, `${url}/cohorts`, {
      method: 'POST',
      headers: { ...headers(config, session.accessToken), Prefer: 'return=minimal' },
      body: JSON.stringify({ name: name.trim(), instructor_id: session.userId }),
    });
    return res.ok ? { ok: true } : { ok: false, reason: refusal(res.status) };
  } catch {
    return { ok: false, reason: 'Could not reach the server. Nothing was created.' };
  }
}

/** Add a student by email; the database answers added / already_member / not_found. */
export async function addMemberByEmail(
  session: InstructorSession,
  cohortId: string,
  email: string,
  fetchImpl: typeof fetch = fetch,
  config: ReviewApi = apiConfig(),
): Promise<{ ok: boolean; status: string }> {
  const url = base(config);
  if (!url) return { ok: false, status: 'not_configured' };
  try {
    const res = await timedFetch(fetchImpl, `${url}/rpc/add_cohort_member_by_email`, {
      method: 'POST',
      headers: headers(config, session.accessToken),
      body: JSON.stringify({ target_cohort: cohortId, student_email: email.trim() }),
    });
    if (!res.ok) return { ok: false, status: res.status === 403 ? 'forbidden' : 'error' };
    const status = (await res.json()) as unknown;
    return { ok: true, status: typeof status === 'string' ? status : 'error' };
  } catch {
    return { ok: false, status: 'error' };
  }
}

export async function removeMember(
  session: InstructorSession,
  cohortId: string,
  studentId: string,
  fetchImpl: typeof fetch = fetch,
  config: ReviewApi = apiConfig(),
): Promise<WriteResult> {
  const url = base(config);
  if (!url) return { ok: false, reason: 'The server is not configured in this build.' };
  try {
    const res = await timedFetch(
      fetchImpl,
      `${url}/cohort_members?cohort_id=eq.${cohortId}&student_id=eq.${studentId}`,
      {
        method: 'DELETE',
        headers: headers(config, session.accessToken),
      },
    );
    return res.ok ? { ok: true } : { ok: false, reason: refusal(res.status) };
  } catch {
    return { ok: false, reason: 'Could not reach the server.' };
  }
}

export async function fetchStudentProfiles(
  token: string,
  fetchImpl: typeof fetch = fetch,
  config: ReviewApi = apiConfig(),
): Promise<StudentProfile[]> {
  return read<StudentProfile>(
    token,
    'student_profiles?select=user_id,email,display_name',
    fetchImpl,
    config,
  );
}
