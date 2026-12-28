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
 * Ahmed's one-day open access (2026-12-22, Africa/Cairo): anyone may use
 * the platform as a guest, without login, for that Cairo calendar day
 * only. Cairo is UTC+2 on this date, so the open interval is
 * [2026-12-21T22:00:00Z, 2026-12-22T22:00:00Z). At 2026-12-23 00:00
 * Africa/Cairo the previous owner-only gate returns automatically in
 * this same build — no unattended publish needed. Honest limit: this
 * is a client gate using the device clock; Supabase RLS is unchanged.
 */
export const GUEST_OPEN_START_UTC = Date.UTC(2026, 11, 21, 22, 0, 0);
export const GUEST_OPEN_END_UTC = Date.UTC(2026, 11, 22, 22, 0, 0);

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
