import { OAUTH_REDIRECT } from './config';
import { safeAuthErrorMessage, sanitizeAuthCode } from '../security/authHardening';

/**
 * What came back from the provider's sign-in page.
 *
 * Two shapes are possible and both are handled: an authorization code (the
 * PKCE flow, exchanged for a session) or the tokens themselves (the implicit
 * flow — parsed here so the caller can refuse them explicitly, see
 * socialAuth.finishSession). An error is reported with a sentence we wrote,
 * never with the `error_description` from the URL: anyone can craft a link
 * carrying arbitrary words, and echoing them under our logo is phishing.
 */
export type OAuthReturn =
  | { kind: 'code'; code: string }
  | { kind: 'tokens'; accessToken: string; refreshToken: string }
  | { kind: 'error'; message: string; code: string }
  | { kind: 'none' };

const AUTH_KEYS = new Set([
  'code',
  'error',
  'error_code',
  'error_description',
  'access_token',
  'refresh_token',
]);

function pairs(input: string): { values: Record<string, string>; duplicatedAuthKey: boolean } {
  const out: Record<string, string> = {};
  let duplicatedAuthKey = false;
  for (const part of input.split('&')) {
    if (!part) continue;
    const eq = part.indexOf('=');
    const rawKey = eq === -1 ? part : part.slice(0, eq);
    const rawVal = eq === -1 ? '' : part.slice(eq + 1);
    let key = rawKey;
    let value = rawVal;
    try {
      key = decodeURIComponent(rawKey);
      value = decodeURIComponent(rawVal.replace(/\+/g, ' '));
    } catch {
      // Keep the raw pair; validation below rejects anything malformed.
    }
    // A return carrying the same auth parameter twice is ambiguous
    // (which code would the exchange use?) — refuse the whole return
    // instead of silently taking the last one.
    if (AUTH_KEYS.has(key) && key in out) duplicatedAuthKey = true;
    out[key] = value;
  }
  return { values: out, duplicatedAuthKey };
}

/** Bounded, printable, no whitespace/control smuggling. */
function plausibleCredential(value: string | undefined): value is string {
  // eslint-disable-next-line no-control-regex
  return !!value && value.length <= 4096 && !/[\s\u0000-\u001f\u007f<>"']/.test(value);
}

/**
 * Read the redirect the browser sent back. Parsing is done by hand rather than
 * with `new URL(...)` so it behaves the same in the app, in Node and in tests.
 */
export function parseOAuthReturn(url: string, redirect: string = OAUTH_REDIRECT): OAuthReturn {
  if (!url || url.length > 8192 || !url.startsWith(redirect)) return { kind: 'none' };
  // Boundary check: `nurseverse://oauth.evil?code=…` and
  // `nurseverse://oauth/anything?code=…` start with the redirect string
  // but are not the registered redirect; only `?query` / `#fragment`
  // (or nothing) may follow it.
  const boundary = url.charAt(redirect.length);
  if (boundary && boundary !== '?' && boundary !== '#') return { kind: 'none' };

  const rest = url.slice(redirect.length);
  const hashAt = rest.indexOf('#');
  const queryAt = rest.indexOf('?');

  const query = queryAt === -1 ? '' : rest.slice(queryAt + 1, hashAt === -1 ? undefined : hashAt);
  const fragment = hashAt === -1 ? '' : rest.slice(hashAt + 1);

  const q = pairs(query);
  const f = pairs(fragment);
  if (q.duplicatedAuthKey || f.duplicatedAuthKey) {
    return { kind: 'error', message: safeAuthErrorMessage(''), code: 'invalid_return' };
  }

  const errorCode = sanitizeAuthCode(
    q.values.error_code || f.values.error_code || q.values.error || f.values.error,
  );
  if (q.values.error || f.values.error || q.values.error_code || f.values.error_code) {
    return { kind: 'error', message: safeAuthErrorMessage(errorCode), code: errorCode };
  }

  // PKCE codes arrive in the query string only; a code in the fragment
  // did not come from the flow this client started.
  const code = q.values.code;
  if (code) {
    return plausibleCredential(code)
      ? { kind: 'code', code }
      : { kind: 'error', message: safeAuthErrorMessage(''), code: 'invalid_return' };
  }

  // Implicit tokens arrive in the fragment only (never the query, where
  // they would leak into logs/history as ordinary parameters).
  const accessToken = f.values.access_token;
  const refreshToken = f.values.refresh_token;
  if (
    accessToken &&
    refreshToken &&
    plausibleCredential(accessToken) &&
    plausibleCredential(refreshToken)
  ) {
    return { kind: 'tokens', accessToken, refreshToken };
  }

  return { kind: 'none' };
}
