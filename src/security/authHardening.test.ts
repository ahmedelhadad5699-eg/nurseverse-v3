import {
  GENERIC_SIGN_IN_ERROR,
  GENERIC_SIGN_UP_ERROR,
  checkAuthThrottle,
  isPlausibleEmail,
  jwtExpiryMs,
  normalizeEmail,
  recordAuthEmailSent,
  recordAuthFailure,
  recordAuthSuccess,
  resetAuthThrottleForTests,
  safeAuthErrorMessage,
  sanitizeAuthCode,
  secureLocalSecret,
  validateNewPassword,
} from './authHardening';

beforeEach(() => resetAuthThrottleForTests());

describe('generic auth errors', () => {
  it('never confirm whether an account exists', () => {
    expect(GENERIC_SIGN_IN_ERROR).not.toMatch(
      /already|not registered|no account|not confirmed its email yet/i,
    );
    expect(GENERIC_SIGN_UP_ERROR).not.toMatch(/already has an account|already registered/i);
  });

  it('URL error text is never echoed; only the code maps to a sentence', () => {
    expect(safeAuthErrorMessage('access_denied')).toMatch(/cancelled/);
    expect(safeAuthErrorMessage('otp_expired')).toMatch(/expired/);
    expect(safeAuthErrorMessage('Call 1-800-555-0100 now')).toMatch(/could not be completed/);
    expect(sanitizeAuthCode('bad_oauth_state')).toBe('bad_oauth_state');
    expect(sanitizeAuthCode('x'.repeat(200))).toBe('');
    expect(sanitizeAuthCode('<script>')).toBe('');
    expect(sanitizeAuthCode(undefined)).toBe('');
  });
});

describe('email + password policy', () => {
  it('normalizes and shape-checks addresses', () => {
    expect(normalizeEmail('  Learner@Example.COM ')).toBe('learner@example.com');
    expect(isPlausibleEmail('a@b.co')).toBe(true);
    expect(isPlausibleEmail('not-an-email')).toBe(false);
    expect(isPlausibleEmail(`${'a'.repeat(250)}@b.co`)).toBe(false);
  });

  it('refuses short, common, repeated, email-derived and over-72-byte passwords', () => {
    expect(validateNewPassword('short')).toMatch(/at least 8/);
    expect(validateNewPassword('password123')).toMatch(/too common/);
    expect(validateNewPassword('aaaaaaaa')).toMatch(/too easy/);
    expect(validateNewPassword('ahmed2026!', 'ahmed@example.com')).toMatch(/email name/);
    expect(validateNewPassword('aB3!'.repeat(30))).toMatch(/too long/);
    // 40 Arabic chars = 80 UTF-8 bytes: bcrypt would truncate silently.
    expect(validateNewPassword('كلمةسرقوية'.repeat(4))).toMatch(/too long/);
    expect(validateNewPassword('correct horse battery')).toBeNull();
  });
});

describe('jwtExpiryMs', () => {
  it('reads exp and ignores garbage', () => {
    const payload = Buffer.from(JSON.stringify({ exp: 1893456000 })).toString('base64url');
    expect(jwtExpiryMs(`h.${payload}.s`)).toBe(1893456000000);
    expect(jwtExpiryMs('not-a-jwt')).toBeUndefined();
    expect(jwtExpiryMs('')).toBeUndefined();
  });
});

describe('secureLocalSecret', () => {
  it('is long and not a 6-digit PIN', () => {
    const secret = secureLocalSecret();
    expect(secret).toHaveLength(24);
    expect(secret).not.toMatch(/^\d+$/);
    expect(secureLocalSecret()).not.toBe(secret);
  });
});

describe('client throttle', () => {
  it('locks after 5 consecutive failures, then releases', () => {
    const email = 'learner@example.com';
    const now = 1_000_000;
    for (let i = 0; i < 4; i += 1) recordAuthFailure('sign-in', email, now);
    expect(checkAuthThrottle('sign-in', email, now).allowed).toBe(true);
    recordAuthFailure('sign-in', email, now);
    const locked = checkAuthThrottle('sign-in', email, now);
    expect(locked.allowed).toBe(false);
    expect(locked.waitSeconds).toBe(30);
    expect(locked.reason).toMatch(/Too many failed attempts/);
    expect(checkAuthThrottle('sign-in', email, now + 31_000).allowed).toBe(true);
  });

  it('backoff doubles and success resets the counter', () => {
    const email = 'learner@example.com';
    const now = 2_000_000;
    for (let i = 0; i < 6; i += 1) recordAuthFailure('sign-in', email, now);
    expect(checkAuthThrottle('sign-in', email, now).waitSeconds).toBe(60);
    recordAuthSuccess('sign-in', email);
    expect(checkAuthThrottle('sign-in', email, now).allowed).toBe(true);
  });

  it('buckets are per email and per action', () => {
    const now = 3_000_000;
    for (let i = 0; i < 5; i += 1) recordAuthFailure('sign-in', 'a@example.com', now);
    expect(checkAuthThrottle('sign-in', 'b@example.com', now).allowed).toBe(true);
    expect(checkAuthThrottle('sign-up', 'a@example.com', now).allowed).toBe(true);
  });

  it('auth emails cool down for 60 seconds', () => {
    const now = 4_000_000;
    recordAuthEmailSent('learner@example.com', now);
    const verdict = checkAuthThrottle('email', 'LEARNER@example.com', now + 10_000);
    expect(verdict.allowed).toBe(false);
    expect(verdict.waitSeconds).toBe(50);
    expect(checkAuthThrottle('email', 'learner@example.com', now + 61_000).allowed).toBe(true);
  });
});
