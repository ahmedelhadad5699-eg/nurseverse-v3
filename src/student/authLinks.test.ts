import {
  cleanAuthUrl,
  hasAuthParams,
  hashWithoutAuth,
  parseAuthError,
  parseConfirmationLink,
  parseRecoveryLink,
} from './authLinks';

test('an expired confirmation link is reported as expired, not ignored', () => {
  const error = parseAuthError(
    '#error=access_denied&error_code=otp_expired&error_description=Email+link+is+invalid+or+has+expired',
  );
  expect(error?.code).toBe('otp_expired');
  expect(error?.kind).toBe('email-link');
  expect(error?.message).toMatch(/expired or has already been used/);
});

test('a failed Google return in the fragment is worded as Google, not a dead email link', () => {
  const error = parseAuthError(
    '#error=server_error&error_code=unexpected_failure&error_description=Unable+to+exchange+external+code',
    '',
    'Google',
  );
  expect(error?.kind).toBe('oauth');
  expect(error?.title).toBe("Google sign-in didn't finish");
  expect(error?.message).toMatch(/Continue with Google/);
  expect(error?.message).not.toMatch(/link could not be used/i);
  // Only the code survives for diagnosis; the URL's free-text
  // description is attacker-controlled and is never displayed.
  expect(error?.detail).toBe('unexpected_failure');
});

test('an OAuth error in the query string is read too (Supabase callback shape)', () => {
  const error = parseAuthError(
    '',
    '?error=invalid_request&error_code=bad_oauth_state&error_description=OAuth+state+parameter+is+invalid',
    'Google',
  );
  expect(error?.kind).toBe('oauth');
  expect(error?.code).toBe('bad_oauth_state');
  expect(error?.title).toMatch(/Google/);
});

test('a cancelled provider consent says cancelled, with a retry', () => {
  const error = parseAuthError(
    '?error=access_denied&error_code=access_denied&error_description=User+cancelled+the+login',
    '',
    'Facebook',
  );
  // Note: first arg is the fragment; query-shaped input still parses.
  expect(error?.kind).toBe('oauth');
  expect(error?.message).toMatch(/cancelled/);
});

test('an identity clash points at email sign-in instead of a blind retry', () => {
  const error = parseAuthError(
    '',
    '?error=access_denied&error_code=identity_already_exists',
    'Google',
  );
  expect(error?.message).toMatch(/already has a NurseVerse account/);
});

test('an unknown auth error still says something a learner can act on', () => {
  const error = parseAuthError('#error=weird&error_code=weird_code');
  expect(error?.kind).toBe('unknown');
  expect(error?.message).toMatch(/try again/i);
  expect(error?.messageAr.length).toBeGreaterThan(0);
});

test('a recovery link yields its token', () => {
  expect(parseRecoveryLink('#access_token=tok&refresh_token=ref&type=recovery')).toEqual({
    accessToken: 'tok',
    refreshToken: 'ref',
  });
});

test('a confirmation session is not mistaken for a recovery link', () => {
  expect(parseRecoveryLink('#access_token=tok&type=signup')).toBeNull();
});

test('a plain page hash is left alone', () => {
  expect(hashWithoutAuth('#/verify/NV-AAAA-AAAA')).toBe('#/verify/NV-AAAA-AAAA');
  expect(hashWithoutAuth('#access_token=tok&type=recovery')).toBe('');
  expect(parseAuthError('#/verify/NV-AAAA-AAAA')).toBeNull();
  expect(hasAuthParams('#/verify/NV-AAAA-AAAA', '?lesson=NV-L04-001')).toBe(false);
});

test('auth parameters are stripped while lesson and verify links survive', () => {
  expect(cleanAuthUrl('/nurseverse-v3/', '?lesson=NV-L04-001&code=abc&state=xyz', '')).toBe(
    '/nurseverse-v3/?lesson=NV-L04-001',
  );
  expect(
    cleanAuthUrl(
      '/nurseverse-v3/',
      '?error=access_denied&error_code=bad_oauth_state',
      '#/verify/NV-AAAA-AAAA',
    ),
  ).toBe('/nurseverse-v3/#/verify/NV-AAAA-AAAA');
  expect(
    cleanAuthUrl('/nurseverse-v3/', '', '#access_token=tok&refresh_token=ref&type=signup'),
  ).toBe('/nurseverse-v3/');
  expect(hasAuthParams('', '?code=abc')).toBe(true);
});

test('a confirmation link yields its session token; recovery does not', () => {
  expect(parseConfirmationLink('#access_token=at-1&refresh_token=rt-1&type=signup')).toEqual({
    accessToken: 'at-1',
    refreshToken: 'rt-1',
  });
  expect(parseConfirmationLink('#access_token=at-1&type=recovery')).toBeNull();
  expect(parseConfirmationLink('#/verify/NV-AAAA-AAAA')).toBeNull();
});
