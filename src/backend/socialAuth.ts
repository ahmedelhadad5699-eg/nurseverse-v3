import { Linking } from 'react-native';
import { OAUTH_REDIRECT, isBackendConfigured } from './config';
import { getSupabase } from './supabase';
import { parseOAuthReturn } from './oauthReturn';

export type SocialProvider = 'google' | 'facebook';

export type SocialResult =
  | { ok: true; name: string; email: string | null }
  | { ok: false; reason: 'not-configured' | 'cancelled' | 'failed'; message: string };

export const PROVIDER_LABEL: Record<SocialProvider, string> = {
  google: 'Google',
  facebook: 'Facebook',
};

interface Deps {
  configured: () => boolean;
  authorizeUrl: (provider: SocialProvider) => Promise<{ url?: string; error?: string }>;
  openUrl: (url: string) => Promise<unknown>;
  waitForReturn: () => Promise<string | null>;
  finish: (url: string) => Promise<{ name: string; email: string | null } | { error: string }>;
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
export async function socialSignIn(provider: SocialProvider, deps: Partial<Deps> = {}): Promise<SocialResult> {
  const d: Deps = {
    configured: isBackendConfigured,
    authorizeUrl: async (p) => {
      const supabase = getSupabase();
      if (!supabase) return { error: 'Backend not configured' };
      const { data, error } = await supabase.auth.signInWithOAuth({
        provider: p,
        options: { redirectTo: OAUTH_REDIRECT, skipBrowserRedirect: true },
      });
      if (error) return { error: error.message };
      return { url: data?.url };
    },
    openUrl: (url) => Linking.openURL(url),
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
      message: auth.error ? `${PROVIDER_LABEL[provider]}: ${auth.error}` : `${PROVIDER_LABEL[provider]} could not start.`,
    };
  }

  try {
    await d.openUrl(auth.url);
  } catch {
    return { ok: false, reason: 'failed', message: `Could not open the ${PROVIDER_LABEL[provider]} page.` };
  }

  const returned = await d.waitForReturn();
  if (!returned) {
    return { ok: false, reason: 'cancelled', message: `${PROVIDER_LABEL[provider]} sign-in was cancelled.` };
  }

  const parsed = parseOAuthReturn(returned);
  if (parsed.kind === 'error') {
    return { ok: false, reason: 'failed', message: `${PROVIDER_LABEL[provider]}: ${parsed.message}` };
  }
  if (parsed.kind === 'none') {
    return { ok: false, reason: 'failed', message: `${PROVIDER_LABEL[provider]} returned no sign-in.` };
  }

  const finished = await d.finish(returned);
  if ('error' in finished) {
    return { ok: false, reason: 'failed', message: `${PROVIDER_LABEL[provider]}: ${finished.error}` };
  }
  return { ok: true, name: finished.name, email: finished.email };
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
async function finishSession(url: string): Promise<{ name: string; email: string | null } | { error: string }> {
  const supabase = getSupabase();
  if (!supabase) return { error: 'Backend not configured' };

  const parsed = parseOAuthReturn(url);
  let errorMessage: string | null = null;

  if (parsed.kind === 'code') {
    const { error } = await supabase.auth.exchangeCodeForSession(parsed.code);
    errorMessage = error?.message ?? null;
  } else if (parsed.kind === 'tokens') {
    const { error } = await supabase.auth.setSession({
      access_token: parsed.accessToken,
      refresh_token: parsed.refreshToken,
    });
    errorMessage = error?.message ?? null;
  } else {
    return { error: 'No sign-in code came back.' };
  }

  if (errorMessage) return { error: errorMessage };

  const { data } = await supabase.auth.getUser();
  const user = data?.user;
  if (!user) return { error: 'Signed in, but the account details did not load.' };

  const meta = (user.user_metadata ?? {}) as Record<string, unknown>;
  const name =
    (typeof meta.full_name === 'string' && meta.full_name) ||
    (typeof meta.name === 'string' && meta.name) ||
    (user.email ? user.email.split('@')[0] : '') ||
    'NurseVerse user';

  return { name: name.trim(), email: user.email ?? null };
}
