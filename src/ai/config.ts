// AI engine — configuration.
//
// Keys never live in the repository. They are read from the build environment
// (EXPO_PUBLIC_* variables, injected at build time) and every one of them is a
// free-tier key for a model provider the owner controls. With no key set the
// engine runs in extractive fallback mode, which is a fully working product:
// answers still come from NurseVerse content, just without a language model.

export type AiProviderId = 'groq' | 'openrouter' | 'google' | 'proxy' | 'none';

// Metro only inlines a literal `process.env.EXPO_PUBLIC_*` reference, so each key
// is read through its own literal. Reading process.env into a variable first
// leaves the value undefined in the built bundle (found and fixed in Phase 6).
function readKey(value: string | undefined): string {
  return (value ?? '').trim();
}

export const AI_KEYS = {
  groq: readKey(process.env.EXPO_PUBLIC_GROQ_API_KEY),
  openrouter: readKey(process.env.EXPO_PUBLIC_OPENROUTER_API_KEY),
  google: readKey(process.env.EXPO_PUBLIC_GOOGLE_AI_KEY),
};

/**
 * The proxy: the web build carries no provider key, so it asks the Supabase Edge
 * Function instead and the key stays on the server. The app key below is the
 * project's publishable key, which is public by design; it identifies the client
 * to the function, it does not grant access to any data.
 */
export const AI_PROXY = {
  url: readKey(process.env.EXPO_PUBLIC_AI_PROXY_URL),
  appKey: readKey(process.env.EXPO_PUBLIC_SUPABASE_APP_KEY),
};

/** One id per app session, so the proxy can rate-limit a single learner. */
export const AI_SESSION_ID = `s-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;

export function hasProxy(): boolean {
  return AI_PROXY.url.length > 0 && AI_PROXY.appKey.length > 0;
}

/** Order in which providers are tried when more than one is configured. */
export const PROVIDER_ORDER: Exclude<AiProviderId, 'none'>[] = ['groq', 'openrouter', 'google', 'proxy'];

/** Models used per provider (free tiers). Override with EXPO_PUBLIC_AI_MODEL. */
export const AI_MODELS = {
  groq: process.env.EXPO_PUBLIC_AI_MODEL ?? 'llama-3.1-8b-instant',
  openrouter: process.env.EXPO_PUBLIC_AI_MODEL ?? 'meta-llama/llama-3.1-8b-instruct:free',
  google: process.env.EXPO_PUBLIC_AI_MODEL ?? 'gemini-flash-lite-latest',
};

/**
 * Google retires model ids without notice (gemini-1.5-flash and gemini-2.0-flash
 * now return 404), so the provider tries these in order until one answers.
 */
export const GOOGLE_MODEL_FALLBACKS = [
  process.env.EXPO_PUBLIC_AI_MODEL ?? 'gemini-flash-lite-latest',
  'gemini-flash-latest',
];

export const AI_ENDPOINTS = {
  groq: 'https://api.groq.com/openai/v1/chat/completions',
  openrouter: 'https://openrouter.ai/api/v1/chat/completions',
  google: 'https://generativelanguage.googleapis.com/v1beta/models',
};

/** Which providers have a key right now. */
export function configuredProviders(): Exclude<AiProviderId, 'none'>[] {
  return PROVIDER_ORDER.filter((id) => (id === 'proxy' ? hasProxy() : AI_KEYS[id].length > 0));
}

/** The first provider that can be called, or 'none' when the engine must fall back. */
export function preferredProvider(): AiProviderId {
  return configuredProviders()[0] ?? 'none';
}

/** True when at least one provider key is available. */
export function isAiConfigured(): boolean {
  return configuredProviders().length > 0;
}
