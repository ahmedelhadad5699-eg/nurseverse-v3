import { OAUTH_REDIRECT } from './config';

/**
 * What came back from the provider's sign-in page.
 *
 * Two shapes are possible and both are handled: an authorization code (the
 * PKCE flow, exchanged for a session) or the tokens themselves (the implicit
 * flow). An error is reported as text the user can read, never swallowed.
 */
export type OAuthReturn =
  | { kind: 'code'; code: string }
  | { kind: 'tokens'; accessToken: string; refreshToken: string }
  | { kind: 'error'; message: string; code: string }
  | { kind: 'none' };

function pairs(input: string): Record<string, string> {
  const out: Record<string, string> = {};
  for (const part of input.split('&')) {
    if (!part) continue;
    const eq = part.indexOf('=');
    const rawKey = eq === -1 ? part : part.slice(0, eq);
    const rawVal = eq === -1 ? '' : part.slice(eq + 1);
    try {
      out[decodeURIComponent(rawKey)] = decodeURIComponent(rawVal.replace(/\+/g, ' '));
    } catch {
      out[rawKey] = rawVal;
    }
  }
  return out;
}

/**
 * Read the redirect the browser sent back. Parsing is done by hand rather than
 * with `new URL(...)` so it behaves the same in the app, in Node and in tests.
 */
export function parseOAuthReturn(url: string, redirect: string = OAUTH_REDIRECT): OAuthReturn {
  if (!url || !url.startsWith(redirect)) return { kind: 'none' };
  // Boundary check: `nurseverse://oauth.evil?code=…` starts with the
  // redirect string but is a different host and must not be accepted.
  const boundary = url.charAt(redirect.length);
  if (boundary && boundary !== '?' && boundary !== '#' && boundary !== '/') return { kind: 'none' };

  const rest = url.slice(redirect.length);
  const hashAt = rest.indexOf('#');
  const queryAt = rest.indexOf('?');

  const query = queryAt === -1 ? '' : rest.slice(queryAt + 1, hashAt === -1 ? undefined : hashAt);
  const fragment = hashAt === -1 ? '' : rest.slice(hashAt + 1);

  const q = pairs(query);
  const f = pairs(fragment);

  const errorText = q.error_description || f.error_description || q.error || f.error;
  if (errorText) {
    return { kind: 'error', message: errorText, code: q.error_code || f.error_code || q.error || f.error || '' };
  }

  const code = q.code || f.code;
  if (code) return { kind: 'code', code };

  const accessToken = f.access_token || q.access_token;
  const refreshToken = f.refresh_token || q.refresh_token;
  if (accessToken && refreshToken) return { kind: 'tokens', accessToken, refreshToken };

  return { kind: 'none' };
}
