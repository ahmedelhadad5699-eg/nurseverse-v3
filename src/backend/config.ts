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
export const SUPABASE_URL = 'https://bddrzagtzuhrhytthfwp.supabase.co';
export const SUPABASE_ANON_KEY = 'sb_publishable_LK9MRlhCuIkg9a_dElbCaA_CfSw9gqZ';

/**
 * 2026-12-11: migrated to the new Supabase project NurseVerseV3
 * (bddrzagtzuhrhytthfwp). Google/Facebook providers are NOT yet configured
 * on the new project (no OAuth secrets available), so social sign-in is
 * honestly gated off; email sign-in works. Flip these only after the
 * providers are enabled in the new project and verified live.
 */
export const SOCIAL_PROVIDERS_LIVE = false;
export const FACEBOOK_LIVE = false;

/** Why the Facebook row is gated, in words the learner can act on. */
export const FACEBOOK_GATE_REASON =
  'Facebook and Google sign-in are not yet configured on the new NurseVerse backend, so they stay off here for now. Email sign-in works now.';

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
  const origin = window.location.origin;
  // The return target is built from the live address, so validate it
  // before handing it to Supabase as redirect_to: https only (http only
  // for local development), no opaque origin, no backslash / control /
  // protocol-relative path smuggling. Supabase's own redirect allow
  // list in the dashboard is the server-side control; this keeps the
  // client from ever asking for a target outside its own address.
  let parsed: URL;
  try {
    parsed = new URL(origin);
  } catch {
    return null;
  }
  const isLocalhost = parsed.hostname === 'localhost' || parsed.hostname === '127.0.0.1';
  if (parsed.protocol !== 'https:' && !(parsed.protocol === 'http:' && isLocalhost)) return null;
  if (parsed.username || parsed.password) return null;
  const rawPath = window.location.pathname || '/';
  // eslint-disable-next-line no-control-regex
  if (rawPath.length > 200 || /[\\\s\u0000-\u001f\u007f]/.test(rawPath) || rawPath.includes('//')) {
    return null;
  }
  const path = rawPath.replace(/index\.html$/, '');
  return `${origin}${path.endsWith('/') ? path : `${path}/`}`;
}

export function isBackendConfigured(url = SUPABASE_URL, key = SUPABASE_ANON_KEY): boolean {
  return url.trim().length > 0 && key.trim().length > 0;
}
