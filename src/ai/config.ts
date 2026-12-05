// AI engine — configuration.
//
// Keys never live in the repository. They are read from the build environment
// (EXPO_PUBLIC_* variables, injected at build time) and every one of them is a
// free-tier key for a model provider the owner controls. With no key set the
// engine runs in extractive fallback mode, which is a fully working product:
// answers still come from NurseVerse content, just without a language model.

export type AiProviderId = 'groq' | 'openrouter' | 'google' | 'none';

type Env = Record<string, string | undefined>;

function readEnv(): Env {
  // `process.env` is inlined by Metro for EXPO_PUBLIC_* names at build time.
  return typeof process !== 'undefined' && process.env ? (process.env as Env) : {};
}

const env = readEnv();

export const AI_KEYS = {
  groq: (env.EXPO_PUBLIC_GROQ_API_KEY ?? '').trim(),
  openrouter: (env.EXPO_PUBLIC_OPENROUTER_API_KEY ?? '').trim(),
  google: (env.EXPO_PUBLIC_GOOGLE_AI_KEY ?? '').trim(),
};

/** Order in which providers are tried when more than one is configured. */
export const PROVIDER_ORDER: Exclude<AiProviderId, 'none'>[] = ['groq', 'openrouter', 'google'];

/** Models used per provider (free tiers). Override with EXPO_PUBLIC_AI_MODEL. */
export const AI_MODELS = {
  groq: env.EXPO_PUBLIC_AI_MODEL ?? 'llama-3.1-8b-instant',
  openrouter: env.EXPO_PUBLIC_AI_MODEL ?? 'meta-llama/llama-3.1-8b-instruct:free',
  google: env.EXPO_PUBLIC_AI_MODEL ?? 'gemini-1.5-flash',
};

export const AI_ENDPOINTS = {
  groq: 'https://api.groq.com/openai/v1/chat/completions',
  openrouter: 'https://openrouter.ai/api/v1/chat/completions',
  google: 'https://generativelanguage.googleapis.com/v1beta/models',
};

/** Which providers have a key right now. */
export function configuredProviders(): Exclude<AiProviderId, 'none'>[] {
  return PROVIDER_ORDER.filter((id) => AI_KEYS[id].length > 0);
}

/** The first provider that can be called, or 'none' when the engine must fall back. */
export function preferredProvider(): AiProviderId {
  return configuredProviders()[0] ?? 'none';
}

/** True when at least one provider key is available. */
export function isAiConfigured(): boolean {
  return configuredProviders().length > 0;
}
