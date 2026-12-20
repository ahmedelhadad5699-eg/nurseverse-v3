/**
 * What an auth return put in the address bar.
 *
 * Supabase answers auth returns in two places, and both must be read:
 *   - Email links (confirmation / recovery / invite): result in the URL
 *     fragment, e.g. `#access_token=...&type=recovery` or
 *     `#error=access_denied&error_code=otp_expired`.
 *   - OAuth (Google / Facebook) PKCE returns: `?code=...` on success, and
 *     errors as `?error=...&error_code=...&error_description=...` in the
 *     query string (verified live 2026-12-07: the Supabase callback
 *     redirects state errors to the Site URL with query parameters).
 *     Some provider denials also arrive in the fragment.
 *
 * Before this, only the fragment was read and every error was worded as a
 * dead email link — so a failed Google sign-in told the learner "That link
 * could not be used. Ask for a new one", and the real error description
 * (the only thing that says *why*) was thrown away. Query-string OAuth
 * errors were not read at all and the learner landed on Home/Welcome with
 * no explanation.
 */

function params(raw: string): URLSearchParams {
  return new URLSearchParams((raw ?? '').replace(/^[#?]/, ''));
}

/** Query + fragment merged; fragment wins on a clash (email links live there). */
function mergedParams(hash: string, search: string): URLSearchParams {
  const out = params(search);
  params(hash).forEach((value, key) => out.set(key, value));
  return out;
}

export type AuthErrorKind = 'oauth' | 'email-link' | 'unknown';

export interface AuthLinkError {
  code: string;
  kind: AuthErrorKind;
  /** Provider label ('Google' / 'Facebook') when known, else null. */
  provider: string | null;
  title: string;
  /** A sentence the learner can act on. */
  message: string;
  /** Arabic explanation, shown underneath the English (guardrails §6). */
  messageAr: string;
  /** Error code only, for support/screenshots. The URL's free-text
   * description is never displayed (crafted-link phishing). */
  detail: string | null;
}

const OAUTH_CODES = new Set([
  'access_denied',
  'bad_oauth_state',
  'bad_oauth_callback',
  'unexpected_failure',
  'server_error',
  'identity_already_exists',
  'email_exists',
  'provider_email_needs_verification',
  'oauth_provider_not_supported',
  'validation_failed',
]);

function cleanDetail(code: string): string | null {
  // Code only. `error_description` is attacker-controlled text in a
  // crafted link; classifying with it is fine, displaying it is not.
  return /^[a-z0-9_.-]{1,64}$/i.test(code) ? code.toLowerCase() : null;
}

/**
 * A failed auth return (OAuth or email link), or null when there is none.
 * `providerHint` is the provider the learner last tapped (remembered
 * before the browser left for the provider page); the return URL itself
 * does not name the provider.
 */
export function parseAuthError(
  hash: string,
  search = '',
  providerHint: string | null = null,
): AuthLinkError | null {
  const p = mergedParams(hash, search);
  const code = p.get('error_code') ?? p.get('error') ?? '';
  if (!code) return null;
  const description = p.get('error_description') ?? '';
  const detail = cleanDetail(code);
  const provider = providerHint;

  // Email confirmation / recovery / invite link that expired or was reused.
  if (code === 'otp_expired' || /email link|otp|magic link/i.test(description)) {
    return {
      code,
      kind: 'email-link',
      provider: null,
      title: 'That link did not work',
      message:
        'That link has expired or has already been used. Links work once. Ask for a new one from the sign-in screen and open it soon after it arrives.',
      messageAr:
        'الرابط ده انتهى أو اتستخدم قبل كده. اطلب رابط جديد من شاشة تسجيل الدخول وافتحه بسرعة.',
      detail,
    };
  }

  const isOAuth =
    OAUTH_CODES.has(code) ||
    /oauth|external code|provider|state parameter/i.test(description) ||
    provider !== null;
  if (isOAuth) {
    const who = provider ?? 'Social';
    const cancelled = code === 'access_denied' && /cancel|denied|declined/i.test(description);
    const identityClash = code === 'identity_already_exists' || code === 'email_exists';
    return {
      code,
      kind: 'oauth',
      provider,
      title: `${who} sign-in didn't finish`,
      message: cancelled
        ? `The ${who} sign-in was cancelled before it finished. Tap “Continue with ${who}” on the sign-in screen to try again — no account was changed.`
        : identityClash
          ? `This email already has a NurseVerse account with a different sign-in method. Sign in with your email and password instead, then your record stays in one place.`
          : `${who} sent you back without completing sign-in. Tap “Continue with ${who}” to try again, in this same browser. If it keeps failing, email sign-in still works.`,
      messageAr: 'تسجيل الدخول ماكملش. جرّب تاني من نفس المتصفح، أو سجّل دخولك بالإيميل وكلمة السر.',
      detail,
    };
  }

  return {
    code,
    kind: 'unknown',
    provider: null,
    title: "Sign-in didn't finish",
    message:
      'Sign-in came back without completing. Go to the sign-in screen and try again. If it keeps failing, email sign-in still works.',
    messageAr: 'تسجيل الدخول ماكملش. ارجع لشاشة تسجيل الدخول وجرّب تاني.',
    detail,
  };
}

/** Bounded, printable token shape; anything else is not a real link. */
function plausibleToken(value: string | null): value is string {
  // eslint-disable-next-line no-control-regex
  return !!value && value.length <= 4096 && !/[\s\u0000-\u001f\u007f<>"']/.test(value);
}

/** A recovery link that carried a usable token, or null. */
export function parseRecoveryLink(
  hash: string,
): { accessToken: string; refreshToken: string | null } | null {
  const p = params(hash);
  if ((p.get('type') ?? '') !== 'recovery') return null;
  const accessToken = p.get('access_token') ?? '';
  if (!plausibleToken(accessToken)) return null;
  const refreshToken = p.get('refresh_token');
  return { accessToken, refreshToken: plausibleToken(refreshToken) ? refreshToken : null };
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
  if (!plausibleToken(accessToken)) return null;
  const refreshToken = p.get('refresh_token');
  return { accessToken, refreshToken: plausibleToken(refreshToken) ? refreshToken : null };
}

const AUTH_PARAM_KEYS = [
  'code',
  'state',
  'error',
  'error_code',
  'error_description',
  'access_token',
  'refresh_token',
  'provider_token',
  'provider_refresh_token',
  'expires_in',
  'expires_at',
  'token_type',
];

/** True when the URL carries any one-time auth material that must be erased. */
export function hasAuthParams(hash: string, search = ''): boolean {
  const p = mergedParams(hash, search);
  return AUTH_PARAM_KEYS.some((key) => p.has(key));
}

/**
 * The same address with every one-time auth parameter removed, so a reload
 * cannot replay a code/token/error. Non-auth parameters (e.g. a shared
 * `?lesson=...` link) and non-auth fragments (`#/verify/...`) survive.
 */
export function cleanAuthUrl(pathname: string, search: string, hash: string): string {
  const query = params(search);
  AUTH_PARAM_KEYS.forEach((key) => query.delete(key));
  const queryText = query.toString();

  const fragment = params(hash);
  const fragmentIsAuth = AUTH_PARAM_KEYS.some((key) => fragment.has(key));
  const fragmentText = fragmentIsAuth ? '' : hash;

  return `${pathname}${queryText ? `?${queryText}` : ''}${fragmentText}`;
}

/** Strip the auth fragment so a reload does not replay a one-time token. */
export function hashWithoutAuth(hash: string): string {
  const p = params(hash);
  const isAuth = AUTH_PARAM_KEYS.some((key) => p.has(key));
  return isAuth ? '' : hash;
}
