import { Linking } from 'react-native';
import { OAUTH_REDIRECT, SUPABASE_URL, isBackendConfigured, webAppRedirectUrl } from './config';
import { isAllowedOAuthAuthorizeUrl } from '../security/safeUrl';
import { GENERIC_AUTH_ERROR } from '../security/authHardening';
import { getSupabase } from './supabase';
import { parseOAuthReturn } from './oauthReturn';

export type SocialProvider = 'google' | 'facebook';

export type SocialResult =
  | {
      ok: true;
      name: string;
      email: string | null;
      /** Server session, so competency/owner code sees the same account. */
      session: {
        accessToken: string;
        refreshToken?: string;
        userId: string;
        email: string;
        provider?: 'google' | 'facebook';
      } | null;
    }
  | { ok: false; reason: 'not-configured' | 'cancelled' | 'failed'; message: string };

export const PROVIDER_LABEL: Record<SocialProvider, string> = {
  google: 'Google',
  facebook: 'Facebook',
};

/**
 * The OAuth return URL never names the provider, so remember which button
 * the learner tapped before the browser leaves for the provider page.
 * That is what lets a failed return say "Google sign-in didn't finish"
 * instead of blaming an email link. Web-only sessionStorage (tab-scoped), short-lived, and
 * cleared as soon as the return is handled.
 */
const PROVIDER_MEMORY_KEY = 'nurseverse.oauth-provider';
const PROVIDER_MEMORY_TTL_MS = 30 * 60 * 1000;

export function rememberOAuthProvider(provider: SocialProvider): void {
  try {
    if (typeof window !== 'undefined' && window.sessionStorage) {
      window.sessionStorage.setItem(
        PROVIDER_MEMORY_KEY,
        JSON.stringify({ provider, at: Date.now() }),
      );
    }
  } catch {
    // Storage may be unavailable (private mode); the return just loses its label.
  }
}

export function recalledOAuthProvider(): SocialProvider | null {
  try {
    if (typeof window === 'undefined' || !window.sessionStorage) return null;
    const raw = window.sessionStorage.getItem(PROVIDER_MEMORY_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { provider?: unknown; at?: unknown };
    if (parsed.provider !== 'google' && parsed.provider !== 'facebook') return null;
    if (typeof parsed.at !== 'number' || Date.now() - parsed.at > PROVIDER_MEMORY_TTL_MS)
      return null;
    return parsed.provider;
  } catch {
    return null;
  }
}

export function clearRememberedOAuthProvider(): void {
  try {
    if (typeof window !== 'undefined' && window.sessionStorage) {
      window.sessionStorage.removeItem(PROVIDER_MEMORY_KEY);
    }
  } catch {
    // Nothing to clear if storage is unavailable.
  }
}

/** A failed OAuth finish, with enough detail to show and to diagnose. */
export interface OAuthFinishError {
  error: string;
  detail?: string;
}

export interface SocialIdentity {
  name: string;
  email: string | null;
  session: {
    accessToken: string;
    refreshToken?: string;
    userId: string;
    email: string;
    provider?: 'google' | 'facebook';
  } | null;
}

interface Deps {
  configured: () => boolean;
  authorizeUrl: (provider: SocialProvider) => Promise<{ url?: string; error?: string }>;
  openUrl: (url: string) => Promise<unknown>;
  waitForReturn: () => Promise<string | null>;
  finish: (url: string) => Promise<SocialIdentity | OAuthFinishError>;
}

/**
 * Sign in with Google or Facebook.
 *
 * The provider's own page opens in the phone's browser (never an in-app
 * webview), and the app catches the return through its `nurseverse://` scheme.
 * The session that comes back is what the app uses to sync progress; nothing
 * about the user's provider account is stored beyond the name and email the
 * provider chose to share.
 */
export async function socialSignIn(
  provider: SocialProvider,
  deps: Partial<Deps> = {},
): Promise<SocialResult> {
  const d: Deps = {
    configured: isBackendConfigured,
    authorizeUrl: async (p) => {
      const supabase = await getSupabase();
      if (!supabase) return { error: 'Backend not configured' };
      const { data, error } = await supabase.auth.signInWithOAuth({
        provider: p,
        options: { redirectTo: webAppRedirectUrl() ?? OAUTH_REDIRECT, skipBrowserRedirect: true },
      });
      // Never echo the raw server message to the screen.
      if (error) return { error: GENERIC_AUTH_ERROR };
      return { url: data?.url };
    },
    openUrl: (url) => {
      if (typeof window !== 'undefined' && window.location) {
        window.location.assign(url);
        return Promise.resolve();
      }
      return Linking.openURL(url);
    },
    waitForReturn: () => waitForRedirect(),
    finish: (url) => finishSession(url),
    ...deps,
  };

  if (!d.configured()) {
    return {
      ok: false,
      reason: 'not-configured',
      message: `${PROVIDER_LABEL[provider]} sign-in is not live yet.`,
    };
  }

  const auth = await d.authorizeUrl(provider);
  if (!auth.url) {
    return {
      ok: false,
      reason: 'failed',
      message: auth.error
        ? `${PROVIDER_LABEL[provider]}: ${auth.error}`
        : `${PROVIDER_LABEL[provider]} could not start.`,
    };
  }
  // Open-redirect guard: only the Supabase project or the provider's
  // own sign-in host may receive the learner from a sign-in button.
  // Anything else (tampered/misconfigured authorize response, a
  // javascript:/custom-scheme URL) is refused, never opened.
  if (!isAllowedOAuthAuthorizeUrl(auth.url, SUPABASE_URL)) {
    return {
      ok: false,
      reason: 'failed',
      message: `${PROVIDER_LABEL[provider]} sign-in could not start safely. Try again, or sign in with email.`,
    };
  }

  // Remember the provider before the browser leaves: the return URL does
  // not name it, and a failed return must be labelled with the right one.
  rememberOAuthProvider(provider);
  try {
    await d.openUrl(auth.url);
  } catch {
    return {
      ok: false,
      reason: 'failed',
      message: `Could not open the ${PROVIDER_LABEL[provider]} page.`,
    };
  }

  const returned = await d.waitForReturn();
  if (!returned) {
    return {
      ok: false,
      reason: 'cancelled',
      message: `${PROVIDER_LABEL[provider]} sign-in was cancelled.`,
    };
  }

  const parsed = parseOAuthReturn(returned, webAppRedirectUrl() ?? OAUTH_REDIRECT);
  if (parsed.kind === 'error') {
    return {
      ok: false,
      reason: 'failed',
      message: `${PROVIDER_LABEL[provider]}: ${parsed.message}`,
    };
  }
  if (parsed.kind === 'none') {
    return {
      ok: false,
      reason: 'failed',
      message: `${PROVIDER_LABEL[provider]} returned no sign-in.`,
    };
  }

  const finished = await d.finish(returned);
  if ('error' in finished) {
    return {
      ok: false,
      reason: 'failed',
      message: `${PROVIDER_LABEL[provider]}: ${finished.error}`,
    };
  }
  return { ok: true, name: finished.name, email: finished.email, session: finished.session };
}

/** Wait for the browser to hand control back. Resolves null on timeout. */
export function waitForRedirect(timeoutMs = 5 * 60 * 1000): Promise<string | null> {
  return new Promise((resolve) => {
    let done = false;
    const finish = (value: string | null) => {
      if (done) return;
      done = true;
      clearTimeout(timer);
      sub.remove();
      resolve(value);
    };
    const sub = Linking.addEventListener('url', ({ url }) => {
      if (parseOAuthReturn(url).kind !== 'none') finish(url);
    });
    const timer = setTimeout(() => finish(null), timeoutMs);
  });
}

/** Turn the returned URL into a real session and read the identity from it. */
async function finishSession(url: string): Promise<SocialIdentity | OAuthFinishError> {
  const parsed = parseOAuthReturn(url, webAppRedirectUrl() ?? OAUTH_REDIRECT);
  // PKCE code only. Implicit-flow tokens in a URL are refused, deliberately:
  // this client started a PKCE flow (flowType: 'pkce'), so a token-bearing
  // return is not bound to the code verifier stored on this device.
  // Adopting it would let anyone who can put a token in the address bar
  // (a crafted link) sign the learner in as another account — session
  // fixation. The safe recovery is a fresh PKCE attempt from sign-in.
  // (Email confirmation/recovery tokens are a different, typed flow and
  // are handled in App.tsx via parseConfirmationLink/parseRecoveryLink.)
  if (parsed.kind === 'tokens') {
    return {
      error:
        'Sign-in came back in an unexpected format and was not accepted, for your security. Tap the provider button again to retry.',
      detail: 'implicit_token_return_refused',
    };
  }
  if (parsed.kind === 'error') return { error: parsed.message };
  if (parsed.kind !== 'code') {
    return { error: 'No sign-in code came back. Tap the provider button again to retry.' };
  }

  const supabase = await getSupabase();
  if (!supabase) return { error: 'Backend not configured' };

  const { data: exchanged, error } = await supabase.auth.exchangeCodeForSession(parsed.code);
  if (error) {
    // Never swallow this: the common causes are a code verifier that is not
    // on this device (sign-in started in another browser/app, storage
    // cleared) or a code that expired/was already exchanged on a reload.
    const raw = error.message ?? 'code exchange failed';
    const verifierGone = /code verifier|invalid grant|expired|already.*used|not found/i.test(raw);
    return {
      error: verifierGone
        ? 'That sign-in attempt expired, or it was started in a different browser. Tap the provider button again and finish in this same browser.'
        : 'Sign-in could not be completed. Tap the provider button again to retry.',
      // Category only — the raw server text is not shown or stored.
      detail: verifierGone ? 'code_exchange_expired_or_foreign' : 'code_exchange_failed',
    };
  }

  const { data } = await supabase.auth.getUser();
  const user = data?.user;
  if (!user) return { error: 'Signed in, but the account details did not load.' };

  const providerRaw = (user.app_metadata as { provider?: string } | undefined)?.provider;
  if (providerRaw !== 'google' && providerRaw !== 'facebook')
    return { error: 'Only Google or Facebook sign-in is allowed here.' };
  const meta = (user.user_metadata ?? {}) as Record<string, unknown>;
  const name =
    (typeof meta.full_name === 'string' && meta.full_name) ||
    (typeof meta.name === 'string' && meta.name) ||
    (user.email ? user.email.split('@')[0] : '') ||
    'NurseVerse user';

  const session = exchanged?.session;
  return {
    name: name.trim(),
    email: user.email ?? null,
    session:
      session?.access_token && user.email
        ? {
            accessToken: session.access_token,
            refreshToken: session.refresh_token ?? undefined,
            userId: user.id,
            email: user.email,
            provider: providerRaw,
          }
        : null,
  };
}

/**
 * Finish an OAuth return that reloaded the web app (`?code=…` on the app
 * address). Called once at boot; returns null only when the URL carries
 * nothing OAuth-shaped. Errors and refused implicit tokens are returned
 * as `{ error }` so the caller can show them — never silently ignored.
 * The caller strips the auth parameters from the address bar.
 */
export async function finishOAuthReturn(
  url: string,
): Promise<SocialIdentity | OAuthFinishError | null> {
  const parsed = parseOAuthReturn(url, webAppRedirectUrl() ?? OAUTH_REDIRECT);
  if (parsed.kind === 'none') return null;
  if (parsed.kind === 'error') return { error: parsed.message };
  return finishSession(url);
}
