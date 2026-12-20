// AI engine — configuration.
//
// No model key ever reaches the client, on any platform. An
// EXPO_PUBLIC_* variable is inlined into the shipped bundle/APK by
// Metro, so a "private" build carrying one is one artifact download
// away from a public key (and the Google path also put the key in a
// URL query string, where logs keep it). The only model path is the
// Supabase Edge Function proxy, which holds the key server-side,
// applies the safety policy and rate-limits callers
// (docs/ai-security.md). With no proxy configured the engine runs in
// extractive fallback mode, which is a fully working product: answers
// still come from NurseVerse content, just without a language model.
//
// Security change 2026-12-11: direct Groq/OpenRouter/Google client
// providers and the APK workflow's model-key injection
// were removed for the reason above. Guarded by
// src/security/clientSecrets.test.ts.

import { isSafeHttpsUrl } from '../security/safeUrl';

export type AiProviderId = 'proxy' | 'none';

// Metro only inlines a literal `process.env.EXPO_PUBLIC_*` reference, so each
// value is read through its own literal. Reading process.env into a variable
// first leaves the value undefined in the built bundle (found in Phase 6).
function readValue(value: string | undefined): string {
  return (value ?? '').trim();
}

/**
 * The proxy: the client asks the Supabase Edge Function and the model key
 * stays on the server. The app key below is the project's publishable key,
 * which is public by design; it identifies the client to the function, it
 * does not grant access to any data.
 */
export const AI_PROXY = {
  url: readValue(process.env.EXPO_PUBLIC_AI_PROXY_URL),
  appKey: readValue(process.env.EXPO_PUBLIC_SUPABASE_APP_KEY),
};

/** One id per app session, so the proxy can rate-limit a single learner. */
export const AI_SESSION_ID = `s-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;

/**
 * A proxy URL that is not plain https (misconfigured build env) must
 * never receive the app key or learner questions, so it counts as
 * unconfigured and the tutor falls back extractively.
 */
export function hasProxy(): boolean {
  return isSafeHttpsUrl(AI_PROXY.url) && AI_PROXY.appKey.length > 0;
}

/** Which providers can be called right now. Proxy is the only one. */
export function configuredProviders(): Exclude<AiProviderId, 'none'>[] {
  return hasProxy() ? ['proxy'] : [];
}

/** The provider that can be called, or 'none' when the engine must fall back. */
export function preferredProvider(): AiProviderId {
  return configuredProviders()[0] ?? 'none';
}

/** True when the proxy is configured. */
export function isAiConfigured(): boolean {
  return configuredProviders().length > 0;
}
