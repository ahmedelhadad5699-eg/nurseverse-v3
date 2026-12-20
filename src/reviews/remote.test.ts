// Review server client — Phase 6.5 follow-up.
//
// These tests pin the two rules the client exists for: the reviewer identity
// comes from the server, never from the form, and a refusal is reported as a
// refusal instead of being swallowed.

import {
  fetchReviewRows,
  postDecision,
  reviewsConfigured,
  signInReviewer,
  type ReviewApi,
  type ReviewerSession,
} from './remote';

const CONFIG: ReviewApi = { url: 'https://project.test', key: 'client-key' };

const ENV = { ...process.env };

const reply = (status: number, body: unknown) =>
  ({ ok: status >= 200 && status < 300, status, json: async () => body }) as unknown as Response;

const session: ReviewerSession = {
  accessToken: 'token-abc',
  userId: 'user-1',
  email: 'reviewer@example.test',
  displayName: 'Server Side Name',
  role: 'clinical_reviewer',
};

const decision = {
  item_id: 'skill-hand-hygiene',
  item_kind: 'skill',
  version: '0.1.0',
  from_stage: 'draft' as const,
  to_stage: 'clinical_review' as const,
  decision: 'advance' as const,
};

beforeEach(() => {
  delete process.env.EXPO_PUBLIC_SUPABASE_URL;
  delete process.env.EXPO_PUBLIC_SUPABASE_APP_KEY;
  delete process.env.EXPO_PUBLIC_AI_PROXY_URL;
});

afterAll(() => {
  process.env = ENV;
});

test('with no env vars the client falls back to the public project config', async () => {
  const fetchImpl = jest.fn();
  // Email auth, social auth and progress sync must agree on one project:
  // a build without EXPO_PUBLIC_* vars is still configured.
  expect(reviewsConfigured()).toBe(true);
  expect(await fetchReviewRows(fetchImpl as unknown as typeof fetch, { url: '', key: '' })).toEqual(
    [],
  );
  expect(fetchImpl).not.toHaveBeenCalled();
});

test('the trail is read with the client key and no session', async () => {
  const rows = [{ item_id: 'skill-ppe', to_stage: 'clinical_review' }];
  const fetchImpl = jest.fn(async () => reply(200, rows));
  const out = await fetchReviewRows(fetchImpl as unknown as typeof fetch, CONFIG);
  expect(out).toEqual(rows);
  const [url, init] = fetchImpl.mock.calls[0] as unknown as [string, RequestInit];
  expect(url).toContain('/rest/v1/clinical_reviews?select=');
  expect((init.headers as Record<string, string>).Authorization).toBe('Bearer client-key');
});

test('a failed read returns nothing rather than throwing', async () => {
  const fetchImpl = jest.fn(async () => reply(500, { message: 'boom' }));
  expect(await fetchReviewRows(fetchImpl as unknown as typeof fetch, CONFIG)).toEqual([]);
});

test('sign-in returns the name and role the server holds, not the typed email', async () => {
  const fetchImpl = jest.fn(async (url: string) =>
    url.includes('/auth/v1/token')
      ? reply(200, { access_token: 'token-abc', user: { id: 'user-1' } })
      : reply(200, [{ role: 'clinical_reviewer', display_name: 'Server Side Name' }]),
  );
  const result = await signInReviewer(
    'typed@example.test',
    'secret',
    fetchImpl as unknown as typeof fetch,
    CONFIG,
  );
  expect(result.ok).toBe(true);
  if (result.ok) {
    expect(result.session.displayName).toBe('Server Side Name');
    expect(result.session.role).toBe('clinical_reviewer');
  }
});

test('an account with no reviewer role is signed back out', async () => {
  const fetchImpl = jest.fn(async (url: string) =>
    url.includes('/auth/v1/token')
      ? reply(200, { access_token: 'token-abc', user: { id: 'user-2' } })
      : url.includes('/auth/v1/logout')
        ? reply(204, null)
        : reply(200, []),
  );
  const result = await signInReviewer(
    'nobody@example.test',
    'secret',
    fetchImpl as unknown as typeof fetch,
    CONFIG,
  );
  expect(result.ok).toBe(false);
  if (!result.ok) expect(result.reason).toContain('no reviewer role');
  const called = fetchImpl.mock.calls.map((call) => String(call[0]));
  expect(called.some((url) => url.includes('/auth/v1/logout'))).toBe(true);
});

test('a wrong password is reported as a wrong password', async () => {
  const fetchImpl = jest.fn(async () => reply(400, { error: 'invalid_grant' }));
  const result = await signInReviewer(
    'reviewer@example.test',
    'nope',
    fetchImpl as unknown as typeof fetch,
    CONFIG,
  );
  expect(result).toEqual({ ok: false, reason: 'Wrong email or password.' });
});

test('a decision is posted with the session identity attached', async () => {
  const fetchImpl = jest.fn(async () =>
    reply(201, [{ ...decision, id: 'row-1', reviewer_name: 'Server Side Name' }]),
  );
  const result = await postDecision(
    session,
    { ...decision, notes: 'checked' },
    fetchImpl as unknown as typeof fetch,
    CONFIG,
  );
  expect(result.ok).toBe(true);
  const [, init] = fetchImpl.mock.calls[0] as unknown as [string, RequestInit];
  const body = JSON.parse(String(init.body)) as Record<string, string>;
  expect(body.reviewer_id).toBe('user-1');
  expect(body.reviewer_name).toBe('Server Side Name');
  expect(body.reviewer_role).toBe('clinical_reviewer');
  expect((init.headers as Record<string, string>).Authorization).toBe('Bearer token-abc');
});

test('a role refusal from the server is reported, not hidden', async () => {
  const fetchImpl = jest.fn(async () => reply(403, { code: '42501' }));
  const result = await postDecision(
    session,
    decision,
    fetchImpl as unknown as typeof fetch,
    CONFIG,
  );
  expect(result.ok).toBe(false);
  if (!result.ok) expect(result.reason).toContain('refused this decision for your role');
});

test('an expired session is reported as an expired session', async () => {
  const fetchImpl = jest.fn(async () => reply(401, { message: 'JWT expired' }));
  const result = await postDecision(
    session,
    decision,
    fetchImpl as unknown as typeof fetch,
    CONFIG,
  );
  expect(result.ok).toBe(false);
  if (!result.ok) expect(result.reason).toContain('expired');
});

test('a network failure says nothing was recorded', async () => {
  const fetchImpl = jest.fn(async () => {
    throw new Error('offline');
  });
  const result = await postDecision(
    session,
    decision,
    fetchImpl as unknown as typeof fetch,
    CONFIG,
  );
  expect(result.ok).toBe(false);
  if (!result.ok) expect(result.reason).toContain('Nothing was recorded');
});
