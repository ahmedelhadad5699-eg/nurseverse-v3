import { pushAllCompetencies, pushCompetency, rateLimitReason, requestPasswordReset, setNewPassword, signInStudent, signUpStudent, type StudentSession } from './remote';
import type { ReviewApi } from '../reviews/remote';

const CONFIG: ReviewApi = { url: 'https://project.test', key: 'client-key' };
const session: StudentSession = { accessToken: 'tok', userId: 'student-1', email: 's@test' };
const reply = (status: number, body: unknown) => ({ ok: status >= 200 && status < 300, status, json: async () => body }) as unknown as Response;

test('a pushed competency row always carries the signed-in student id', async () => {
  const fetchImpl = jest.fn(async () => reply(201, null));
  const result = await pushCompetency(session, { competencyId: 'comp-a', score: 64.4, evidenceCount: 7 }, fetchImpl as unknown as typeof fetch, CONFIG);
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
  const result = await pushCompetency(session, { competencyId: 'comp-a', score: 10, evidenceCount: 1 }, fetchImpl as unknown as typeof fetch, CONFIG);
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
  const fetchImpl = jest.fn(async () => reply(200, { id: 'user-1', email: 's@test' }));
  const result = await signUpStudent('s@test', 'password123', fetchImpl as unknown as typeof fetch, CONFIG);
  expect(result).toEqual({ ok: true, session: null, needsConfirmation: true });
});

test('sign-up refuses a password shorter than eight characters', async () => {
  const fetchImpl = jest.fn();
  const result = await signUpStudent('s@test', 'short', fetchImpl as unknown as typeof fetch, CONFIG);
  expect(result.ok).toBe(false);
  expect(fetchImpl).not.toHaveBeenCalled();
});

test('a rate-limited sign-up says when to try again instead of echoing the server', async () => {
  const fetchImpl = jest.fn(async () => reply(429, { msg: 'email rate limit exceeded' }));
  const result = await signUpStudent('new@example.com', 'password123', fetchImpl as unknown as typeof fetch, CONFIG);
  expect(result.ok).toBe(false);
  if (result.ok) throw new Error('expected a refusal');
  expect(result.reason).toMatch(/2 emails an hour/);
  expect(result.reason).toMatch(/Try again after \d\d:00/);
  expect(result.reason).not.toMatch(/rate limit exceeded/);
});

test('an unconfirmed account is told to open its confirmation link, not that the password is wrong', async () => {
  const fetchImpl = jest.fn(async () => reply(400, { error_description: 'Email not confirmed' }));
  const result = await signInStudent('new@example.com', 'password123', fetchImpl as unknown as typeof fetch, CONFIG);
  expect(result.ok).toBe(false);
  if (result.ok) throw new Error('expected a refusal');
  expect(result.reason).toMatch(/has not confirmed its email/);
});

test('the rate-limit sentence names the next whole hour', () => {
  const at = new Date(2026, 11, 5, 15, 42, 0);
  const sentence = rateLimitReason(at);
  expect(sentence).toContain('16:00');
  expect(sentence).toContain('18 minutes');
});

test('a rate-limited password reset is reported with a retry time, not retried', async () => {
  const fetchImpl = jest.fn(async () => reply(429, { msg: 'email rate limit exceeded' }));
  const result = await requestPasswordReset('learner@example.com', fetchImpl as unknown as typeof fetch, CONFIG);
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
