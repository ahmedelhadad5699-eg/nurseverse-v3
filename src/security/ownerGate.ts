/**
 * Platform entry gate.
 *
 * History: Ahmed ordered owner-only entry on 2026-12-21, with a one-day
 * guest opening on 2026-12-22. On 2026-12-28 Ahmed lifted the owner-only
 * gate: "anyone registered on the platform can enter" — every registered,
 * confirmed account (confirmed Gmail / Google / Facebook, enforced by the
 * registration policy and Supabase) may sign in and use the platform.
 * Owner/admin privileges stay with the owner alone (isOwnerEmail and the
 * server-side role checks are unchanged); this gate no longer blocks
 * registered learners.
 */
export const OWNER_EMAIL = 'ahmedmohamedelhadad0102627@gmail.com';

export const OWNER_ONLY_MESSAGE = 'The platform is currently under development.';
export const OWNER_ONLY_MESSAGE_AR = 'المنصة حالياً قيد التطوير.';

/**
 * Development mode: Ahmed ordered it on 2026-12-29 («وقت التطوير تظهر
 * المنصة قيد التطوير الان»), then ended it the same day: «ولا خلاص
 * خليها تفتح لاى حد مسجل عليها» — the platform opens for anyone
 * registered on it, and the «قيد التطوير الآن» screen is removed.
 * Signed-out visitors see Welcome with real Sign in / Create account;
 * any registered account signs in and enters. Kept false; only Ahmed
 * can turn it back on.
 */
export const DEVELOPMENT_MODE = false;
export const DEVELOPMENT_MESSAGE = 'The platform is currently under development.';
export const DEVELOPMENT_MESSAGE_AR = 'المنصة قيد التطوير الآن';

export function isOwnerDevice(input: {
  signedIn?: boolean;
  sessionEmail?: string | null;
  profileEmail?: string | null;
}): boolean {
  // Ahmed (owner, 2026-12-29): «المنصة متقفلش قدامى انا المالك ابدا» —
  // the platform must never lock in front of the owner. A server session
  // in his name, or his signed-in on-device profile, always enters, even
  // if the session check is slow, expired, or failed. Server-side RLS
  // and role checks still govern data/privileges; this only opens the UI.
  return isOwnerEmail(input.sessionEmail) || (!!input.signedIn && isOwnerEmail(input.profileEmail));
}

export function showsDevelopmentNotice(input: {
  signedIn?: boolean;
  hasServerSession?: boolean;
  sessionEmail?: string | null;
  profileEmail?: string | null;
}): boolean {
  if (isOwnerDevice(input)) return false;
  return DEVELOPMENT_MODE && !(input.signedIn && input.hasServerSession);
}

/**
 * Ahmed's one-day open access: first 2026-12-22 (Africa/Cairo calendar
 * day), then again 2026-12-29 «اى حد يقدر يدخل لمدة يوم» — anyone may
 * enter as a guest, without login, for one day only: 24 hours from his
 * order at 14:43 Africa/Cairo (UTC+2), i.e. the interval
 * [2026-12-29T12:43:00Z, 2026-12-30T12:43:00Z). When it ends, entry
 * returns automatically in this same build to registered accounts
 * (Welcome + Sign in) — no unattended publish needed, and no
 * development screen. Honest limit: this is a client gate using the
 * device clock; Supabase RLS is unchanged.
 */
export const GUEST_OPEN_START_UTC = Date.UTC(2026, 11, 29, 12, 43, 0);
export const GUEST_OPEN_END_UTC = Date.UTC(2026, 11, 30, 12, 43, 0);

export function isGuestOpenDay(now: Date = new Date()): boolean {
  const t = now.getTime();
  return t >= GUEST_OPEN_START_UTC && t < GUEST_OPEN_END_UTC;
}

/**
 * Entry allowed for any registered account (Ahmed, 2026-12-28). Callers
 * pass the account email around sign-in/registration; the confirmed-email
 * and provider rules are enforced by the registration policy + Supabase,
 * not here. An empty email still cannot enter.
 */
export function canEnterPlatform(
  email: string | null | undefined,
  now: Date = new Date(),
): boolean {
  return isGuestOpenDay(now) || (typeof email === 'string' && email.trim().length > 0);
}

export function isOwnerEmail(email: string | null | undefined): boolean {
  return typeof email === 'string' && email.trim().toLowerCase() === OWNER_EMAIL;
}

/**
 * Boot decision: since Ahmed lifted the owner-only gate (2026-12-28), no
 * signed-in registered account is blocked at boot. Kept as a function so
 * the boot call site and its tests stay explicit about the policy.
 */
export function isBlockedNonOwner(
  _input: {
    sessionEmail?: string | null;
    profileEmail?: string | null;
    signedIn?: boolean;
  },
  _now: Date = new Date(),
): boolean {
  return false;
}
