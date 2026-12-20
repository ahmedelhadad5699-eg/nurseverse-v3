import { parseOAuthReturn } from './oauthReturn';

const REDIRECT = 'nurseverse://oauth';

describe('parseOAuthReturn', () => {
  it('reads the authorization code from the query string', () => {
    expect(parseOAuthReturn(`${REDIRECT}?code=abc123`, REDIRECT)).toEqual({
      kind: 'code',
      code: 'abc123',
    });
  });

  it('reads tokens from the fragment', () => {
    expect(
      parseOAuthReturn(
        `${REDIRECT}#access_token=at-1&refresh_token=rt-1&expires_in=3600`,
        REDIRECT,
      ),
    ).toEqual({ kind: 'tokens', accessToken: 'at-1', refreshToken: 'rt-1' });
  });

  it('decodes percent-encoded values', () => {
    expect(parseOAuthReturn(`${REDIRECT}?code=a%2Fb%2Bc`, REDIRECT)).toEqual({
      kind: 'code',
      code: 'a/b+c',
    });
  });

  it('surfaces a provider error with our words, never the URL description', () => {
    const result = parseOAuthReturn(
      `${REDIRECT}?error=access_denied&error_description=Call%201-800-555-0100%20now`,
      REDIRECT,
    );
    expect(result.kind).toBe('error');
    if (result.kind === 'error') {
      expect(result.code).toBe('access_denied');
      expect(result.message).toMatch(/cancelled/);
      expect(result.message).not.toMatch(/1-800/);
    }
  });

  it('refuses duplicated auth parameters, fragment codes and query tokens', () => {
    expect(parseOAuthReturn(`${REDIRECT}?code=a&code=b`, REDIRECT)).toMatchObject({
      kind: 'error',
      code: 'invalid_return',
    });
    expect(parseOAuthReturn(`${REDIRECT}#code=abc123`, REDIRECT)).toEqual({ kind: 'none' });
    expect(parseOAuthReturn(`${REDIRECT}?access_token=at&refresh_token=rt`, REDIRECT)).toEqual({
      kind: 'none',
    });
    expect(parseOAuthReturn(`${REDIRECT}/extra?code=abc123`, REDIRECT)).toEqual({ kind: 'none' });
  });

  it('ignores links that are not the OAuth redirect', () => {
    expect(parseOAuthReturn('nurseverse://other?code=abc', REDIRECT)).toEqual({ kind: 'none' });
    expect(parseOAuthReturn('', REDIRECT)).toEqual({ kind: 'none' });
  });

  it('returns none when the redirect carries nothing usable', () => {
    expect(parseOAuthReturn(REDIRECT, REDIRECT)).toEqual({ kind: 'none' });
    expect(parseOAuthReturn(`${REDIRECT}#access_token=only`, REDIRECT)).toEqual({ kind: 'none' });
  });
});

describe('parseOAuthReturn boundary', () => {
  it('rejects a look-alike host that merely starts with the redirect', () => {
    expect(parseOAuthReturn('nurseverse://oauth.evil.example?code=abc', REDIRECT)).toEqual({
      kind: 'none',
    });
    expect(parseOAuthReturn('nurseverse://oauth2?code=abc', REDIRECT)).toEqual({ kind: 'none' });
  });
});
