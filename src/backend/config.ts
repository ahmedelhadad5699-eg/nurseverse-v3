/**
 * NurseVerse V3 — backend configuration.
 *
 * The app is offline-first: every lesson, quiz and the whole progress record
 * live on the device. The backend exists only to carry a signed-in user's
 * progress between devices.
 *
 * Both values below are empty until the project exists. While they are empty
 * the app runs exactly as it does today and the Sign In screen says plainly
 * that social sign-in is not live yet.
 *
 * These two strings are public by design: Supabase ships the anon key inside
 * clients. Every table is protected by Row Level Security and the service
 * role key never leaves the dashboard.
 */
export const SUPABASE_URL = 'https://tqdoaoubsiidslemwnpf.supabase.co';
export const SUPABASE_ANON_KEY = 'sb_publishable_eV7zrNb_UedQ1r2_HzAYqg_kr93AAg9';

/**
 * Whether the Google and Facebook providers are switched on in the Supabase
 * project. Google is live: the provider is enabled in the project, its OAuth
 * client is saved, and nurseverse://oauth is an allowed redirect URL.
 * Facebook is enabled too (Meta app 1840267560348461, secret saved in
 * Supabase) but parked: the row shows "Coming soon" until the Meta app is Live.
 * Flip this to true then.
 *
 * Owner decision (Ahmed, 2026-12-07): keep the Facebook gate closed until
 * the Meta app is Live. Verified the same day without credentials:
 * GET /auth/v1/settings reports google:true and facebook:true, and both
 * /auth/v1/authorize endpoints 302 to the provider — so the Supabase side
 * is configured. But a Meta app in Development mode only lets its own
 * admins/developers/testers sign in; the general public gets a Facebook
 * "app not available" refusal. Enabling the button now would ship a
 * control that fails for real learners, so it stays honestly gated.
 * Setup checklist: docs/AUTH-PROVIDER-SETUP-AR.md.
 */
export const SOCIAL_PROVIDERS_LIVE = true;
/** Ahmed confirmed 2026-12-08: project in his account, Facebook ENABLED. */
export const FACEBOOK_LIVE = true;

/** Why the Facebook row is gated, in words the learner can act on. */
export const FACEBOOK_GATE_REASON =
  'Facebook sign-in is waiting for Meta to approve the NurseVerse app for the public. Until then only the app team can use it, so it stays off here. Google and email sign-in work now.';

/** Where the provider sends the user back on native. Declared in AndroidManifest.xml. */
export const OAUTH_REDIRECT = 'nurseverse://oauth';

/**
 * AsyncStorage key supabase-js uses for its persisted session
 * (`sb-<project-ref>-auth-token`). Named here so sign-out / local-data
 * reset can erase the server session too, not just the local profile.
 */
export const SUPABASE_AUTH_STORAGE_KEY = `sb-${SUPABASE_URL.replace(/^https?:\/\//, '').split('.')[0]}-auth-token`;

/**
 * The web app's own address, used as the OAuth / email-link return target
 * on web (the native `nurseverse://` scheme cannot return to a browser
 * tab). Null off-web. The address must be on the Supabase project's
 * redirect allow list or the provider return is refused by Supabase.
 */
export function webAppRedirectUrl(): string | null {
  if (typeof window === 'undefined' || !window.location || !window.location.origin) return null;
  const path = (window.location.pathname || '/').replace(/index\.html$/, '');
  return `${window.location.origin}${path.endsWith('/') ? path : `${path}/`}`;
}

export function isBackendConfigured(url = SUPABASE_URL, key = SUPABASE_ANON_KEY): boolean {
  return url.trim().length > 0 && key.trim().length > 0;
}
