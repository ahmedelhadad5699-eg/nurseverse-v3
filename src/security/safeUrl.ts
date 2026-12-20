/**
 * NurseVerse V3 — outbound URL safety.
 *
 * Every URL the app opens, navigates to, or loads an image from that did
 * not come from a string literal in this repo goes through here first.
 * React Native's Linking.openURL and the web's location.assign will
 * happily follow `javascript:`, `data:`, custom app schemes and
 * credential-bearing URLs (`https://trusted.example@evil.example/`),
 * so "starts with https://" is not a check.
 *
 * Rules: https only, a real dotted host, no embedded credentials, no
 * whitespace/control characters anywhere (they are how scheme smuggling
 * hides, e.g. "java\tscript:"), bounded length. The original string is
 * returned unchanged on success so signed query parameters are never
 * re-encoded.
 */

const MAX_URL_LENGTH = 2048;
// eslint-disable-next-line no-control-regex
const UNSAFE_CHARS = /[\s\u0000-\u001f\u007f]/;

function parseHttps(value: unknown): { url: string; host: string } | null {
  if (typeof value !== 'string') return null;
  const url = value.trim();
  if (!url || url.length > MAX_URL_LENGTH) return null;
  if (UNSAFE_CHARS.test(url)) return null;
  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    return null;
  }
  if (parsed.protocol !== 'https:') return null;
  if (parsed.username || parsed.password) return null;
  const host = parsed.hostname.toLowerCase();
  // A public https destination has a dotted host. This rejects bare
  // intranet names and oddities like https://localhost@… (already
  // rejected above as credentials) without an allow-list to maintain.
  if (!host.includes('.') || host.startsWith('.') || host.endsWith('.')) return null;
  return { url, host };
}

/** The URL itself when it is safe to open/load, otherwise null. */
export function safeHttpsUrl(value: unknown): string | null {
  return parseHttps(value)?.url ?? null;
}

export function isSafeHttpsUrl(value: unknown): boolean {
  return parseHttps(value) !== null;
}

/**
 * Hosts an OAuth authorize step may legitimately send the learner to:
 * the Supabase project (which then redirects to the provider) and the
 * two providers' own sign-in hosts. Anything else means the authorize
 * response was tampered with or misconfigured, and opening it would be
 * an open redirect wearing a sign-in button.
 */
const OAUTH_PROVIDER_HOSTS = new Set(['accounts.google.com', 'www.facebook.com', 'facebook.com']);

export function isAllowedOAuthAuthorizeUrl(value: unknown, supabaseUrl: string): boolean {
  const parsed = parseHttps(value);
  if (!parsed) return false;
  if (OAUTH_PROVIDER_HOSTS.has(parsed.host)) return true;
  try {
    return parsed.host === new URL(supabaseUrl).hostname.toLowerCase();
  } catch {
    return false;
  }
}
