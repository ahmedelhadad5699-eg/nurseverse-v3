/**
 * What an auth link put in the address bar.
 *
 * Supabase answers a confirmation, recovery or invite link by redirecting to the
 * app with the result in the URL fragment. Three shapes matter here:
 *   #access_token=...&type=recovery            a recovery link that worked
 *   #error=access_denied&error_code=otp_expired  a link that failed (expired, reused)
 *   #/verify/NV-....                           a certificate (handled in engine/certificate)
 *
 * Without this the app treated an expired confirmation link as "no link at all"
 * and dropped the learner on the Home screen with no explanation, which looks
 * exactly like the link silently doing nothing.
 */

function params(hash: string): URLSearchParams {
  const raw = (hash ?? '').replace(/^#/, '');
  return new URLSearchParams(raw);
}

export interface AuthLinkError {
  code: string;
  /** A sentence the learner can act on. */
  message: string;
}

/** A failed confirmation / recovery / invite link, or null when there is none. */
export function parseAuthError(hash: string): AuthLinkError | null {
  const p = params(hash);
  const code = p.get('error_code') ?? p.get('error') ?? '';
  if (!code) return null;
  const description = p.get('error_description') ?? '';
  if (code === 'otp_expired' || /expired|invalid/i.test(description)) {
    return {
      code,
      message:
        'That link has expired or has already been used. Links work once. Ask for a new one from the sign-in screen and open it soon after it arrives.',
    };
  }
  return {
    code,
    message: 'That link could not be used. Ask for a new one from the sign-in screen.',
  };
}

/** A recovery link that carried a usable token, or null. */
export function parseRecoveryLink(hash: string): { accessToken: string; refreshToken: string | null } | null {
  const p = params(hash);
  if ((p.get('type') ?? '') !== 'recovery') return null;
  const accessToken = p.get('access_token') ?? '';
  if (!accessToken) return null;
  return { accessToken, refreshToken: p.get('refresh_token') };
}

/**
 * A confirmation / invite / magic-link return that carried a usable
 * session token. Recovery is separate (it must set a new password
 * first). Before this, a confirmed learner landed in the app with no
 * server session and nothing synced until they signed in again.
 */
export function parseConfirmationLink(
  hash: string,
): { accessToken: string; refreshToken: string | null } | null {
  const p = params(hash);
  const type = p.get('type') ?? '';
  if (type !== 'signup' && type !== 'invite' && type !== 'magiclink') return null;
  const accessToken = p.get('access_token') ?? '';
  if (!accessToken) return null;
  return { accessToken, refreshToken: p.get('refresh_token') };
}

/** Strip the auth fragment so a reload does not replay a one-time token. */
export function hashWithoutAuth(hash: string): string {
  const p = params(hash);
  const isAuth = p.has('access_token') || p.has('error') || p.has('error_code');
  return isAuth ? '' : hash;
}
