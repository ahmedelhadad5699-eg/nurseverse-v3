/**
 * NurseVerse V3 — client-side auth hardening helpers.
 *
 * Honest scope: everything here runs in the learner's browser/app, so it
 * is UX friction and information hygiene, NOT a security boundary. An
 * attacker can call the Supabase Auth API directly with the public anon
 * key; the real controls (rate limits, password policy, leaked-password
 * protection, redirect allow list, session lifetime) live in the
 * Supabase dashboard and are listed for the owner in the handoff.
 * What this module does guarantee for people using the real app:
 *  - error sentences never confirm whether an email has an account;
 *  - raw server / URL error text is never echoed to the screen (a crafted
 *    link must not be able to put phishing words under our logo);
 *  - repeated failed sign-ins and repeated auth emails slow down on this
 *    device instead of hammering the project's tiny email budget;
 *  - new passwords meet a floor the server would accept anyway, without
 *    bcrypt's silent 72-byte truncation making two different passwords
 *    equivalent.
 */

export const GENERIC_SIGN_IN_ERROR =
  'Wrong email or password. If you just signed up, open the confirmation link in your email first, then sign in.';
export const GENERIC_SIGN_UP_ERROR =
  'We could not create a new account with that email. If you already have a NurseVerse account, sign in instead — or use “Forgot password?” if you cannot remember your password.';
export const GENERIC_EMAIL_SENT =
  'If that email has a NurseVerse account, the email is on its way. Check your inbox (and spam) in a minute.';
export const GENERIC_AUTH_ERROR = 'Sign-in could not be completed. Try again in a moment.';

/** Trim + lowercase; Supabase treats addresses case-insensitively. */
export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

/** Shape check only — deliverability is the confirmation email's job. */
export function isPlausibleEmail(email: string): boolean {
  const value = normalizeEmail(email);
  return value.length >= 3 && value.length <= 254 && /^[^\s@.][^\s@]*@[^\s@.][^\s@]*$/.test(value);
}

const COMMON_PASSWORDS = new Set([
  'password',
  'password1',
  'password123',
  '12345678',
  '123456789',
  '1234567890',
  'qwerty123',
  'qwertyuiop',
  '11111111',
  '00000000',
  'iloveyou',
  'nurseverse',
  'nursing123',
  'letmein123',
  'admin123',
  'welcome123',
  'abc12345',
]);

function utf8ByteLength(value: string): number {
  let bytes = 0;
  for (const ch of value) {
    const code = ch.codePointAt(0) ?? 0;
    bytes += code < 0x80 ? 1 : code < 0x800 ? 2 : code < 0x10000 ? 3 : 4;
  }
  return bytes;
}

/**
 * Why a new password is refused, or null when it is acceptable.
 * 72 bytes is bcrypt's input limit: beyond it Supabase would silently
 * ignore the tail, so refuse instead of pretending the whole string
 * protects the account.
 */
export function validateNewPassword(password: string, email?: string): string | null {
  if (password.length < 8) return 'Use a password of at least 8 characters.';
  if (utf8ByteLength(password) > 72) {
    return 'That password is too long (over 72 bytes). Use a shorter one — a phrase of a few words works well.';
  }
  const lowered = password.toLowerCase();
  if (COMMON_PASSWORDS.has(lowered)) {
    return 'That password is too common. Choose something only you would pick.';
  }
  if (/^(.)\1+$/.test(password))
    return 'That password is too easy to guess. Mix different characters.';
  const localPart = email ? normalizeEmail(email).split('@')[0] : '';
  if (localPart.length >= 4 && lowered.includes(localPart)) {
    return 'Do not use your email name inside your password.';
  }
  return null;
}

/** A code safe to show/log: short, boring charset, never free text. */
export function sanitizeAuthCode(code: unknown): string {
  if (typeof code !== 'string') return '';
  const cleaned = code.trim().toLowerCase();
  return /^[a-z0-9_.-]{1,64}$/.test(cleaned) ? cleaned : '';
}

/**
 * Learner-facing sentence for an OAuth/auth return error code. The
 * `error_description` that arrived in the URL is deliberately never
 * used: anyone can craft a link carrying arbitrary words, and showing
 * them under the NurseVerse logo is a phishing primitive.
 */
export function safeAuthErrorMessage(code: unknown): string {
  switch (sanitizeAuthCode(code)) {
    case 'access_denied':
      return 'Sign-in was cancelled before it finished. Tap the provider button again to retry.';
    case 'otp_expired':
      return 'That link has expired or has already been used. Ask for a new one and open it soon after it arrives.';
    case 'identity_already_exists':
    case 'email_exists':
      return 'That sign-in method could not be linked. Sign in with your email and password instead.';
    case 'bad_oauth_state':
    case 'bad_oauth_callback':
      return 'That sign-in attempt expired. Tap the provider button again and finish in this same browser.';
    default:
      return GENERIC_AUTH_ERROR;
  }
}

/** Expiry (epoch ms) from a JWT `exp` claim. Scheduling only, never identity. */
export function jwtExpiryMs(token: string): number | undefined {
  try {
    const payload = token.split('.')[1];
    if (!payload) return undefined;
    const base64 = payload.replace(/-/g, '+').replace(/_/g, '/');
    const padded = base64 + '='.repeat((4 - (base64.length % 4)) % 4);
    const json = JSON.parse(
      typeof atob === 'function' ? atob(padded) : Buffer.from(padded, 'base64').toString('utf8'),
    ) as { exp?: unknown };
    return typeof json.exp === 'number' && Number.isFinite(json.exp) ? json.exp * 1000 : undefined;
  } catch {
    return undefined;
  }
}

/**
 * A device-local unlock secret for profiles created from a social
 * sign-in (the learner never types it; the provider is their credential).
 * Cryptographic randomness, 24 chars — the old 6-digit Math.random PIN
 * was brute-forceable against the stored hash on a shared device.
 */
export function secureLocalSecret(): string {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789';
  const bytes = new Uint8Array(24);
  const webCrypto = (globalThis as { crypto?: { getRandomValues?: (a: Uint8Array) => void } })
    .crypto;
  if (webCrypto?.getRandomValues) {
    webCrypto.getRandomValues(bytes);
  } else {
    try {
      // Native: expo-crypto is already a dependency of the app.
      const Crypto = require('expo-crypto') as { getRandomBytes: (n: number) => Uint8Array };
      bytes.set(Crypto.getRandomBytes(24));
    } catch {
      // Last resort only where no CSPRNG exists at all; still longer and
      // higher-entropy than the 6-digit PIN this replaces.
      for (let i = 0; i < bytes.length; i += 1) bytes[i] = Math.floor(Math.random() * 256);
    }
  }
  let out = '';
  for (const byte of bytes) out += alphabet[byte % alphabet.length];
  return out;
}

/* ------------------------------------------------------------------ */
/* Client-side throttle (in-memory; a reload resets it — the server's  */
/* own rate limits remain the real control, see module header).       */
/* ------------------------------------------------------------------ */

export type AuthThrottleAction = 'sign-in' | 'sign-up' | 'email';

interface ThrottleState {
  failures: number;
  lockedUntil: number;
  lastEmailAt: number;
}

const MAX_FAILURES_BEFORE_LOCK = 5;
const BASE_LOCK_MS = 30_000;
const MAX_LOCK_MS = 15 * 60_000;
const EMAIL_COOLDOWN_MS = 60_000;

const states = new Map<string, ThrottleState>();

function stateFor(key: string): ThrottleState {
  let state = states.get(key);
  if (!state) {
    state = { failures: 0, lockedUntil: 0, lastEmailAt: 0 };
    states.set(key, state);
  }
  return state;
}

/** Non-reversible-enough bucket key so the map never holds raw emails. */
function bucket(action: AuthThrottleAction, email: string): string {
  const value = normalizeEmail(email);
  let hash = 5381;
  for (let i = 0; i < value.length; i += 1) hash = ((hash << 5) + hash + value.charCodeAt(i)) | 0;
  return `${action}:${(hash >>> 0).toString(36)}:${value.length}`;
}

export interface ThrottleVerdict {
  allowed: boolean;
  /** Seconds to wait when not allowed. */
  waitSeconds: number;
  /** Learner-facing sentence when not allowed. */
  reason: string | null;
}

export function checkAuthThrottle(
  action: AuthThrottleAction,
  email: string,
  now: number = Date.now(),
): ThrottleVerdict {
  const state = stateFor(bucket(action, email));
  const until = action === 'email' ? state.lastEmailAt + EMAIL_COOLDOWN_MS : state.lockedUntil;
  if (now < until) {
    const waitSeconds = Math.max(1, Math.ceil((until - now) / 1000));
    return {
      allowed: false,
      waitSeconds,
      reason:
        action === 'email'
          ? `An email was just sent. Wait ${waitSeconds} seconds before asking for another one — and check spam meanwhile.`
          : `Too many failed attempts on this device. Wait ${waitSeconds} seconds, then try again.`,
    };
  }
  return { allowed: true, waitSeconds: 0, reason: null };
}

export function recordAuthFailure(
  action: Exclude<AuthThrottleAction, 'email'>,
  email: string,
  now: number = Date.now(),
): void {
  const state = stateFor(bucket(action, email));
  state.failures += 1;
  if (state.failures >= MAX_FAILURES_BEFORE_LOCK) {
    const over = state.failures - MAX_FAILURES_BEFORE_LOCK;
    state.lockedUntil = now + Math.min(MAX_LOCK_MS, BASE_LOCK_MS * 2 ** over);
  }
}

export function recordAuthSuccess(
  action: Exclude<AuthThrottleAction, 'email'>,
  email: string,
): void {
  const state = stateFor(bucket(action, email));
  state.failures = 0;
  state.lockedUntil = 0;
}

/** An auth email (confirmation / reset) was accepted by the server. */
export function recordAuthEmailSent(email: string, now: number = Date.now()): void {
  stateFor(bucket('email', email)).lastEmailAt = now;
}

/** Test seam: suites must not inherit another test's lockout. */
export function resetAuthThrottleForTests(): void {
  states.clear();
}
