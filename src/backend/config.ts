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
 */
export const SOCIAL_PROVIDERS_LIVE = true;
export const FACEBOOK_LIVE = false;

/** Where the provider sends the user back. Declared in AndroidManifest.xml. */
export const OAUTH_REDIRECT = 'nurseverse://oauth';

export function isBackendConfigured(url = SUPABASE_URL, key = SUPABASE_ANON_KEY): boolean {
  return url.trim().length > 0 && key.trim().length > 0;
}
