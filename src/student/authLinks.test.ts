import { hashWithoutAuth, parseAuthError, parseRecoveryLink } from './authLinks';

test('an expired confirmation link is reported as expired, not ignored', () => {
  const error = parseAuthError('#error=access_denied&error_code=otp_expired&error_description=Email+link+is+invalid+or+has+expired');
  expect(error?.code).toBe('otp_expired');
  expect(error?.message).toMatch(/expired or has already been used/);
});

test('any other auth error still says something a learner can act on', () => {
  const error = parseAuthError('#error=access_denied&error_code=access_denied');
  expect(error?.message).toMatch(/could not be used/);
});

test('a recovery link yields its token', () => {
  expect(parseRecoveryLink('#access_token=tok&refresh_token=ref&type=recovery')).toEqual({ accessToken: 'tok', refreshToken: 'ref' });
});

test('a confirmation session is not mistaken for a recovery link', () => {
  expect(parseRecoveryLink('#access_token=tok&type=signup')).toBeNull();
});

test('a plain page hash is left alone', () => {
  expect(hashWithoutAuth('#/verify/NV-AAAA-AAAA')).toBe('#/verify/NV-AAAA-AAAA');
  expect(hashWithoutAuth('#access_token=tok&type=recovery')).toBe('');
  expect(parseAuthError('#/verify/NV-AAAA-AAAA')).toBeNull();
});
