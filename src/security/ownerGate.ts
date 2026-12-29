/**
 * Platform entry gate.
 *
 * Latest owner decision (Ahmed, 2026-12-29): «اقفل المنصة متفتحش غير
 * عند المالك فقط» — owner only. Every other visitor, registered or
 * not, sees «المنصة تحت التطوير حالياً». This supersedes the
 * 2026-12-28 open-to-registered order and the one-day guest opening
 * ordered earlier on 2026-12-29. Honest limit: this is a client gate
 * on a static GitHub Pages build; Supabase RLS/role checks still
 * govern data, and the published JS bundle itself is downloadable —
 * hiding the source origin needs the private-source split.
 */
export const OWNER_EMAIL = 'ahmedmohamedelhadad0102627@gmail.com';

export const OWNER_ONLY_MESSAGE = 'The platform is currently under development.';
export const OWNER_ONLY_MESSAGE_AR = 'المنصة تحت التطوير حالياً.';

/**
 * Development mode ON by Ahmed's latest order (2026-12-29): only the
 * owner enters; everyone else sees the development notice with a real
 * Sign in entry (so the owner can sign in), and a signed-in non-owner
 * is blocked with the same notice. Only Ahmed can turn it off.
 */
export const DEVELOPMENT_MODE = true;
export const DEVELOPMENT_MESSAGE = 'The platform is currently under development.';
export const DEVELOPMENT_MESSAGE_AR = 'المنصة تحت التطوير حالياً';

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
  // Ahmed (2026-12-29, latest order): owner only. Every other visitor,
  // registered or not, sees «المنصة تحت التطوير حالياً».
  return DEVELOPMENT_MODE;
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

export function isGuestOpenDay(_now: Date = new Date()): boolean {
  // Superseded the same day by Ahmed's owner-only order (2026-12-29):
  // the one-day guest opening is closed immediately.
  return false;
}

/**
 * Entry allowed for the owner only (Ahmed, 2026-12-29 latest order).
 * Sign-in/registration callers use this to stop non-owners with the
 * development notice instead of entering the platform.
 */
export function canEnterPlatform(
  email: string | null | undefined,
  now: Date = new Date(),
): boolean {
  void now;
  return isOwnerEmail(email);
}

export function isOwnerEmail(email: string | null | undefined): boolean {
  return typeof email === 'string' && email.trim().toLowerCase() === OWNER_EMAIL;
}

/**
 * Boot decision (Ahmed, 2026-12-29 latest order): a signed-in/session
 * non-owner is blocked at boot with the development notice.
 */
export function isBlockedNonOwner(
  input: {
    sessionEmail?: string | null;
    profileEmail?: string | null;
    signedIn?: boolean;
  },
  _now: Date = new Date(),
): boolean {
  if (isOwnerDevice(input)) return false;
  // A signed-in/session non-owner is blocked with the development
  // notice; a signed-out visitor is handled by showsDevelopmentNotice.
  return Boolean(
    (input.sessionEmail && !isOwnerEmail(input.sessionEmail)) ||
      (input.signedIn && input.profileEmail && !isOwnerEmail(input.profileEmail)),
  );
}
