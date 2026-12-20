import { isAllowedOAuthAuthorizeUrl, isSafeHttpsUrl, safeHttpsUrl } from './safeUrl';

const SUPABASE = 'https://bddrzagtzuhrhytthfwp.supabase.co';

describe('safeHttpsUrl', () => {
  it('accepts ordinary https URLs unchanged', () => {
    expect(safeHttpsUrl('https://example.org/register?x=1&y=2')).toBe(
      'https://example.org/register?x=1&y=2',
    );
    expect(isSafeHttpsUrl('https://sub.example.co.uk/a.png')).toBe(true);
  });

  it('rejects scriptable and non-https schemes', () => {
    for (const bad of [
      'javascript:alert(1)',
      'JaVaScRiPt:alert(1)',
      'data:text/html,<script>alert(1)</script>',
      'http://example.org/register',
      '//evil.example/register',
      'nurseverse://oauth?code=x',
      'file:///etc/passwd',
      'blob:https://example.org/id',
    ]) {
      expect(safeHttpsUrl(bad)).toBeNull();
    }
  });

  it('rejects credential-bearing and host-spoofing URLs', () => {
    expect(safeHttpsUrl('https://trusted.example@evil.example/')).toBeNull();
    expect(safeHttpsUrl('https://user:pass@example.org/')).toBeNull();
  });

  it('rejects whitespace/control smuggling and junk', () => {
    for (const bad of [
      'java\tscript:alert(1)',
      'https://exa mple.org/',
      'https://example.org/\njavascript:alert(1)',
      '',
      '   ',
      'not a url',
      'https://nodot/register',
      `https://example.org/${'a'.repeat(2100)}`,
    ]) {
      expect(safeHttpsUrl(bad)).toBeNull();
    }
    expect(safeHttpsUrl(undefined)).toBeNull();
    expect(safeHttpsUrl(null)).toBeNull();
    expect(safeHttpsUrl(42)).toBeNull();
  });
});

describe('isAllowedOAuthAuthorizeUrl', () => {
  it('accepts the Supabase project and the two provider hosts', () => {
    expect(
      isAllowedOAuthAuthorizeUrl(`${SUPABASE}/auth/v1/authorize?provider=google`, SUPABASE),
    ).toBe(true);
    expect(
      isAllowedOAuthAuthorizeUrl('https://accounts.google.com/o/oauth2/v2/auth?x=1', SUPABASE),
    ).toBe(true);
    expect(
      isAllowedOAuthAuthorizeUrl('https://www.facebook.com/v19.0/dialog/oauth?x=1', SUPABASE),
    ).toBe(true);
  });

  it('rejects lookalike and unrelated hosts (open redirect)', () => {
    for (const bad of [
      'https://accounts.google.com.evil.example/auth',
      'https://evil.example/auth?provider=google',
      'https://bddrzagtzuhrhytthfwp.supabase.co.evil.example/auth',
      'http://accounts.google.com/auth',
      'javascript:alert(1)',
    ]) {
      expect(isAllowedOAuthAuthorizeUrl(bad, SUPABASE)).toBe(false);
    }
  });
});
