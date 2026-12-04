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
export const SUPABASE_URL = '';
export const SUPABASE_ANON_KEY = '';

/** Where the provider sends the user back. Declared in AndroidManifest.xml. */
export const OAUTH_REDIRECT = 'nurseverse://oauth';

export function isBackendConfigured(url = SUPABASE_URL, key = SUPABASE_ANON_KEY): boolean {
  return url.trim().length > 0 && key.trim().length > 0;
}
