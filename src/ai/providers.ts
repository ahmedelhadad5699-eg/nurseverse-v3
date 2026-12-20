// AI engine — providers.
//
// One provider: the NurseVerse Edge Function proxy, which holds the
// model key on the server, applies the safety policy, rate-limits the
// caller and records usage. The client never sees a model key, on web
// or in the APK (see config.ts for why direct providers were removed).
//
// The provider never throws on quota or network failure: it returns
// null so the engine falls back to the extractive answer.

import { AI_PROXY, AI_SESSION_ID } from './config';
import { isSafeHttpsUrl } from '../security/safeUrl';
import type { AiMessage, AiProvider, AiRequestOptions } from './types';
import { fetchWithTimeout } from '../reliability/fetchWithRetry';

/** AI generation is slow but not unbounded: a stalled proxy must fail
 * over to the extractive fallback instead of hanging the tutor
 * forever. Timeout only, no retry — a retried completion can
 * double-spend free-tier quota. */
const AI_TIMEOUT_MS = 30_000;

export function makeProxyProvider(config: {
  url: string;
  appKey: string;
  sessionId: string;
}): AiProvider {
  return {
    id: 'proxy',
    // https only: a misconfigured http proxy URL must never receive
    // the app key or learner questions in clear text.
    isConfigured: () => isSafeHttpsUrl(config.url) && config.appKey.length > 0,
    complete: async (messages: AiMessage[], opts?: AiRequestOptions) => {
      if (!isSafeHttpsUrl(config.url)) return null;
      try {
        const res = await fetchWithTimeout(
          config.url,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${config.appKey}`,
              'x-nv-app': config.appKey,
              'x-nv-session': config.sessionId,
            },
            body: JSON.stringify({
              messages,
              temperature: opts?.temperature ?? 0.2,
              maxTokens: opts?.maxTokens ?? 600,
            }),
          },
          { timeoutMs: AI_TIMEOUT_MS },
        );
        if (!res.ok) return null;
        const data = (await res.json()) as { text?: string; model?: string };
        const text = data.text?.trim();
        if (!text) return null;
        return { text, model: data.model ?? 'proxy' };
      } catch {
        return null;
      }
    },
  };
}

const proxyProvider: AiProvider = makeProxyProvider({
  url: AI_PROXY.url,
  appKey: AI_PROXY.appKey,
  sessionId: AI_SESSION_ID,
});

export const PROVIDERS: Record<string, AiProvider> = {
  proxy: proxyProvider,
};

/** Providers that can be called right now (proxy, when configured). */
export function availableProviders(): AiProvider[] {
  return Object.values(PROVIDERS).filter((p) => p.isConfigured());
}
