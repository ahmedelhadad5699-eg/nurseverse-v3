import {
  changeMyPassword,
  pushAllCompetencies,
  pushCompetency,
  rateLimitReason,
  refreshStudentSession,
  requestPasswordReset,
  resendConfirmation,
  sessionFromAccessToken,
  setNewPassword,
  signInStudent,
  signUpStudent,
  type StudentSession,
} from './remote';
import type { ReviewApi } from '../reviews/remote';
import { resetAuthThrottleForTests } from '../security/authHardening';

beforeEach(() => resetAuthThrottleForTests());

const CONFIG: ReviewApi = { url: 'https://project.test', key: 'client-key' };
const session: StudentSession = { accessToken: 'tok', userId: 'student-1', email: 's@gmail.com' };
const reply = (status: number, body: unknown) =>
  ({ ok: status >= 200 && status < 300, status, json: async () => body }) as unknown as Response;

test('a pushed competency row always carries the signed-in student id', async () => {
  const fetchImpl = jest.fn(async () => reply(201, null));
  const result = await pushCompetency(
    session,
    { competencyId: 'comp-a', score: 64.4, evidenceCount: 7 },
    fetchImpl as unknown as typeof fetch,
    CONFIG,
  );
  expect(result.ok).toBe(true);
  const [url, init] = fetchImpl.mock.calls[0] as unknown as [string, RequestInit];
  const body = JSON.parse(String(init.body)) as Record<string, unknown>;
  expect(url).toContain('on_conflict=student_id,competency_id');
  expect(body.student_id).toBe('student-1');
  expect(body.score).toBe(64);
  expect(body.evidence_count).toBe(7);
});

test('a refused push is reported, not swallowed', async () => {
  const fetchImpl = jest.fn(async () => reply(403, null));
  const result = await pushCompetency(
    session,
    { competencyId: 'comp-a', score: 10, evidenceCount: 1 },
    fetchImpl as unknown as typeof fetch,
    CONFIG,
  );
  expect(result.ok).toBe(false);
  expect(result.reason).toContain('refused');
});

test('competencies with no evidence behind them are not pushed', async () => {
  const fetchImpl = jest.fn(async () => reply(201, null));
  const summary = await pushAllCompetencies(
    session,
    [
      { id: 'comp-a', mastery: 60, evidenceCount: 4 },
      { id: 'comp-b', mastery: 0, evidenceCount: 0 },
    ],
    fetchImpl as unknown as typeof fetch,
    CONFIG,
  );
  expect(summary).toEqual({ pushed: 1, failed: 0, reason: undefined });
  expect(fetchImpl).toHaveBeenCalledTimes(1);
});

test('a project that needs email confirmation returns no session', async () => {
  const fetchImpl = jest.fn(async () => reply(200, { id: 'user-1', email: 's@gmail.com' }));
  const result = await signUpStudent(
    's@gmail.com',
    'learner-pass-9',
    fetchImpl as unknown as typeof fetch,
    CONFIG,
  );
  expect(result).toEqual({ ok: true, session: null, needsConfirmation: true });
});

test('sign-up refuses a password shorter than eight characters', async () => {
  const fetchImpl = jest.fn();
  const result = await signUpStudent(
    's@gmail.com',
    'short',
    fetchImpl as unknown as typeof fetch,
    CONFIG,
  );
  expect(result.ok).toBe(false);
  expect(fetchImpl).not.toHaveBeenCalled();
});

test('a rate-limited sign-up says when to try again instead of echoing the server', async () => {
  const fetchImpl = jest.fn(async () => reply(429, { msg: 'email rate limit exceeded' }));
  const result = await signUpStudent(
    'new@gmail.com',
    'learner-pass-9',
    fetchImpl as unknown as typeof fetch,
    CONFIG,
  );
  expect(result.ok).toBe(false);
  if (result.ok) throw new Error('expected a refusal');
  expect(result.reason).toMatch(/2 emails an hour/);
  expect(result.reason).toMatch(/Try again after \d\d:00/);
  expect(result.reason).not.toMatch(/rate limit exceeded/);
});

test('an unconfirmed account gets the generic sentence plus an internal code, never an existence leak', async () => {
  const fetchImpl = jest.fn(async () => reply(400, { error_description: 'Email not confirmed' }));
  const result = await signInStudent(
    'new@gmail.com',
    'password123',
    fetchImpl as unknown as typeof fetch,
    CONFIG,
  );
  expect(result.ok).toBe(false);
  if (result.ok) throw new Error('expected a refusal');
  expect(result.code).toBe('email_not_confirmed');
  expect(result.reason).toMatch(/Wrong email or password/);
  expect(result.reason).not.toMatch(/has not confirmed/);
});

test('the rate-limit sentence names the next whole hour', () => {
  const at = new Date(2026, 11, 5, 15, 42, 0);
  const sentence = rateLimitReason(at);
  expect(sentence).toContain('16:00');
  expect(sentence).toContain('18 minutes');
});

test('a rate-limited password reset is reported with a retry time, not retried', async () => {
  const fetchImpl = jest.fn(async () => reply(429, { msg: 'email rate limit exceeded' }));
  const result = await requestPasswordReset(
    'learner@gmail.com',
    fetchImpl as unknown as typeof fetch,
    CONFIG,
  );
  expect(result.ok).toBe(false);
  if (result.ok) throw new Error('expected a refusal');
  expect(result.reason).toMatch(/2 emails an hour/);
  expect(fetchImpl).toHaveBeenCalledTimes(1);
});

test('a new password shorter than 8 characters never reaches the server', async () => {
  const fetchImpl = jest.fn(async () => reply(200, {}));
  const result = await setNewPassword('tok', 'short', fetchImpl as unknown as typeof fetch, CONFIG);
  expect(result.ok).toBe(false);
  expect(fetchImpl).not.toHaveBeenCalled();
});

test('sign-up tells Supabase where to send the learner back to, so the link is not a 404', async () => {
  const g = globalThis as unknown as { window?: unknown };
  const previous = g.window;
  g.window = { location: { origin: 'https://app.example', pathname: '/nurseverse-v3/' } };
  try {
    const fetchImpl = jest.fn(async () => reply(200, { access_token: 't', user: { id: 'u-1' } }));
    await signUpStudent(
      'new@gmail.com',
      'learner-pass-9',
      fetchImpl as unknown as typeof fetch,
      CONFIG,
    );
    const [url] = fetchImpl.mock.calls[0] as unknown as [string];
    expect(url).toContain('/auth/v1/signup?redirect_to=');
    expect(decodeURIComponent(url)).toContain('redirect_to=https://app.example/nurseverse-v3/');
  } finally {
    g.window = previous;
  }
});

test('a password reset email is also pinned to the app address', async () => {
  const g = globalThis as unknown as { window?: unknown };
  const previous = g.window;
  g.window = { location: { origin: 'https://app.example', pathname: '/nurseverse-v3/' } };
  try {
    const fetchImpl = jest.fn(async () => reply(200, {}));
    await requestPasswordReset('learner@gmail.com', fetchImpl as unknown as typeof fetch, CONFIG);
    const [url] = fetchImpl.mock.calls[0] as unknown as [string];
    expect(decodeURIComponent(url)).toContain(
      '/auth/v1/recover?redirect_to=https://app.example/nurseverse-v3/',
    );
  } finally {
    g.window = previous;
  }
});

test('a resent confirmation is pinned to the app address, like the first one', async () => {
  const original = globalThis.window;
  // @ts-expect-error test-only window
  globalThis.window = { location: { origin: 'https://example.test', pathname: '/app/' } };
  const fetchImpl = jest.fn(async () => reply(200, {}));
  const result = await resendConfirmation(
    's@gmail.com',
    fetchImpl as unknown as typeof fetch,
    CONFIG,
  );
  globalThis.window = original;
  expect(result.ok).toBe(true);
  const [url, init] = fetchImpl.mock.calls[0] as unknown as [string, RequestInit];
  expect(url).toContain('/auth/v1/resend');
  const body = JSON.parse(String(init.body)) as Record<string, unknown>;
  expect(body).toEqual({
    type: 'signup',
    email: 's@gmail.com',
    options: { email_redirect_to: 'https://example.test/app/' },
  });
});

test('a resend refused by the mail budget says when to come back, not "try later"', async () => {
  const fetchImpl = jest.fn(async () => reply(429, { msg: 'email rate limit exceeded' }));
  const result = await resendConfirmation(
    's@gmail.com',
    fetchImpl as unknown as typeof fetch,
    CONFIG,
  );
  expect(result.ok).toBe(false);
  if (!result.ok) expect(result.reason).toMatch(/allows 2 emails an hour/);
});

test('a sign-up refusal never confirms the address already has an account', async () => {
  const fetchImpl = jest.fn(async () => reply(400, { msg: 'User already registered' }));
  const result = await signUpStudent(
    'student@gmail.com',
    'longenough1',
    fetchImpl as unknown as typeof fetch,
    CONFIG,
  );
  expect(result.ok).toBe(false);
  if (result.ok) throw new Error('expected a refusal');
  expect(result.reason).not.toMatch(/already has an account|already registered/);
  expect(result.reason).toMatch(/sign in instead/i);
});

test('a sign-up the project accepts but will not sign in means "check your email", not success', async () => {
  const fetchImpl = jest.fn(async () =>
    reply(200, {
      id: 'user-1',
      email: 'student@gmail.com',
      confirmation_sent_at: '2026-12-05T20:00:00Z',
    }),
  );
  const result = await signUpStudent(
    'student@gmail.com',
    'longenough1',
    fetchImpl as unknown as typeof fetch,
    CONFIG,
  );
  expect(result).toEqual({ ok: true, session: null, needsConfirmation: true });
});

test('a sign-up refused by the email cap reports when to try again', async () => {
  const fetchImpl = jest.fn(async () =>
    reply(429, { error_code: 'over_email_send_rate_limit', msg: 'email rate limit exceeded' }),
  );
  const result = await signUpStudent(
    'student@gmail.com',
    'longenough1',
    fetchImpl as unknown as typeof fetch,
    CONFIG,
  );
  expect(result.ok).toBe(false);
  expect((result as { reason: string }).reason).toMatch(/try again|after|limit/i);
});

test('a resend the project accepts is reported as sent', async () => {
  const fetchImpl = jest.fn(async () => reply(200, {}));
  const result = await resendConfirmation(
    'student@gmail.com',
    fetchImpl as unknown as typeof fetch,
    CONFIG,
  );
  expect(result.ok).toBe(true);
  const [url] = fetchImpl.mock.calls[0] as unknown as [string, RequestInit];
  expect(url).toContain('/auth/v1/resend');
});

test('a resend refused by the email cap is reported, not retried', async () => {
  const fetchImpl = jest.fn(async () =>
    reply(429, { error_code: 'over_email_send_rate_limit', msg: 'email rate limit exceeded' }),
  );
  const result = await resendConfirmation(
    'student@gmail.com',
    fetchImpl as unknown as typeof fetch,
    CONFIG,
  );
  expect(result.ok).toBe(false);
  expect(fetchImpl).toHaveBeenCalledTimes(1);
});

test('sign-in keeps the refresh token and expiry so the session can renew', async () => {
  const fetchImpl = jest.fn(async () =>
    reply(200, {
      access_token: 'at',
      refresh_token: 'rt',
      expires_in: 3600,
      user: { id: 'u-1', email: 's@gmail.com' },
    }),
  );
  const result = await signInStudent(
    's@gmail.com',
    'password123',
    fetchImpl as unknown as typeof fetch,
    CONFIG,
  );
  expect(result.ok).toBe(true);
  if (!result.ok) throw new Error('expected sign-in');
  expect(result.session.refreshToken).toBe('rt');
  expect(result.session.expiresAt).toBeGreaterThan(Date.now());
});

test('an obfuscated already-registered sign-up is indistinguishable from a fresh one', async () => {
  const fetchImpl = jest.fn(async () =>
    reply(200, { id: 'u-1', email: 's@gmail.com', identities: [] }),
  );
  const result = await signUpStudent(
    's@gmail.com',
    'learner-pass-9',
    fetchImpl as unknown as typeof fetch,
    CONFIG,
  );
  expect(result).toEqual({ ok: true, session: null, needsConfirmation: true });
});

test('five failed sign-ins lock the form on this device without another server call', async () => {
  const fetchImpl = jest.fn(async () =>
    reply(400, { error_description: 'Invalid login credentials' }),
  );
  for (let i = 0; i < 5; i += 1) {
    await signInStudent(
      'learner@gmail.com',
      'wrong-password',
      fetchImpl as unknown as typeof fetch,
      CONFIG,
    );
  }
  const locked = await signInStudent(
    'learner@gmail.com',
    'wrong-password',
    fetchImpl as unknown as typeof fetch,
    CONFIG,
  );
  expect(fetchImpl).toHaveBeenCalledTimes(5);
  expect(locked.ok).toBe(false);
  if (!locked.ok) {
    expect(locked.code).toBe('throttled');
    expect(locked.reason).toMatch(/Too many failed attempts/);
  }
});

test('a second reset email inside a minute is refused locally', async () => {
  const fetchImpl = jest.fn(async () => reply(200, {}));
  await expect(
    requestPasswordReset('learner@gmail.com', fetchImpl as unknown as typeof fetch, CONFIG),
  ).resolves.toEqual({ ok: true });
  const second = await requestPasswordReset(
    'learner@gmail.com',
    fetchImpl as unknown as typeof fetch,
    CONFIG,
  );
  expect(fetchImpl).toHaveBeenCalledTimes(1);
  expect(second.ok).toBe(false);
  if (!second.ok) expect(second.reason).toMatch(/Wait \d+ seconds/);
});

test('sign-up refuses a common password before any server call', async () => {
  const fetchImpl = jest.fn();
  const result = await signUpStudent(
    'learner@gmail.com',
    'password123',
    fetchImpl as unknown as typeof fetch,
    CONFIG,
  );
  expect(result.ok).toBe(false);
  expect(fetchImpl).not.toHaveBeenCalled();
});

test('password change sends one authorized request, never an unauthenticated first try', async () => {
  const fetchImpl = jest.fn(async () => reply(200, {}));
  const result = await changeMyPassword(
    session,
    'new-password-1',
    fetchImpl as unknown as typeof fetch,
    CONFIG,
  );
  expect(result.ok).toBe(true);
  expect(fetchImpl).toHaveBeenCalledTimes(2); // PUT user + PATCH profile flag
  const [, init] = fetchImpl.mock.calls[0] as unknown as [string, RequestInit];
  expect((init.headers as Record<string, string>).Authorization).toBe('Bearer tok');
});

test('refresh exchanges the refresh token for a new session', async () => {
  const fetchImpl = jest.fn(async () =>
    reply(200, {
      access_token: 'at-2',
      refresh_token: 'rt-2',
      expires_in: 3600,
      user: { id: 'student-1', email: 's@gmail.com' },
    }),
  );
  const renewed = await refreshStudentSession(
    { ...session, refreshToken: 'rt-1' },
    fetchImpl as unknown as typeof fetch,
    CONFIG,
  );
  expect(renewed?.accessToken).toBe('at-2');
  expect(renewed?.refreshToken).toBe('rt-2');
  const [url] = fetchImpl.mock.calls[0] as unknown as [string];
  expect(url).toContain('grant_type=refresh_token');
});

test('a confirmation token identity comes from the server, not the URL', async () => {
  const fetchImpl = jest.fn(async () =>
    reply(200, {
      id: 'u-9',
      email: 'confirmed@gmail.com',
      email_confirmed_at: '2026-12-11T00:00:00Z',
      app_metadata: { provider: 'email' },
    }),
  );
  const built = await sessionFromAccessToken(
    'at',
    'rt',
    fetchImpl as unknown as typeof fetch,
    CONFIG,
  );
  expect(built).toEqual({
    accessToken: 'at',
    userId: 'u-9',
    email: 'confirmed@gmail.com',
    refreshToken: 'rt',
    provider: 'email',
  });
});

test('sign-in retries once on a network throw, never on HTTP refusal', async () => {
  let calls = 0;
  const flaky = jest.fn(async () => {
    calls += 1;
    if (calls === 1) throw new Error('network');
    return reply(200, {
      access_token: 'at',
      refresh_token: 'rt',
      expires_in: 3600,
      user: { id: 'u-9', email: 's@gmail.com' },
    });
  });
  const result = await signInStudent(
    'retry@gmail.com',
    'password123',
    flaky as unknown as typeof fetch,
    CONFIG,
  );
  expect(result.ok).toBe(true);
  expect(flaky).toHaveBeenCalledTimes(2);
  const refused = jest.fn(async () => reply(400, { msg: 'Invalid login credentials' }));
  const bad = await signInStudent(
    'retry2@gmail.com',
    'wrong-password',
    refused as unknown as typeof fetch,
    CONFIG,
  );
  expect(bad.ok).toBe(false);
  expect(refused).toHaveBeenCalledTimes(1);
});
