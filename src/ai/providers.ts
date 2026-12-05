// AI engine — providers.
//
// Two families cover every free-tier provider the owner uses:
//   * OpenAI-compatible chat completions (Groq, OpenRouter, and any other
//     provider that speaks the same protocol);
//   * Google AI Studio (Gemini) with its own request shape.
//
// A provider never throws on quota or network failure: it returns null so the
// engine can move to the next provider, and finally to the extractive fallback.

import { AI_ENDPOINTS, AI_KEYS, AI_MODELS, AI_PROXY, AI_SESSION_ID, GOOGLE_MODEL_FALLBACKS, PROVIDER_ORDER, hasProxy } from './config';
import type { AiMessage, AiProvider, AiRequestOptions } from './types';

type ChatResponse = {
  choices?: { message?: { content?: string } }[];
  model?: string;
};

async function callOpenAiCompatible(
  endpoint: string,
  key: string,
  model: string,
  messages: AiMessage[],
  opts?: AiRequestOptions,
): Promise<{ text: string; model: string } | null> {
  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${key}`,
      },
      body: JSON.stringify({
        model,
        messages,
        temperature: opts?.temperature ?? 0.2,
        max_tokens: opts?.maxTokens ?? 600,
      }),
    });
    if (!res.ok) return null;
    const data = (await res.json()) as ChatResponse;
    const text = data.choices?.[0]?.message?.content?.trim();
    if (!text) return null;
    return { text, model: data.model ?? model };
  } catch {
    return null;
  }
}

function openAiCompatibleProvider(id: 'groq' | 'openrouter'): AiProvider {
  return {
    id,
    isConfigured: () => AI_KEYS[id].length > 0,
    complete: (messages, opts) =>
      callOpenAiCompatible(AI_ENDPOINTS[id], AI_KEYS[id], AI_MODELS[id], messages, opts),
  };
}

const googleProvider: AiProvider = {
  id: 'google',
  isConfigured: () => AI_KEYS.google.length > 0,
  complete: async (messages, opts) => {
    const system = messages.filter((m) => m.role === 'system').map((m) => m.content).join('\n');
    const contents = messages
      .filter((m) => m.role !== 'system')
      .map((m) => ({ role: m.role === 'assistant' ? 'model' : 'user', parts: [{ text: m.content }] }));
    // Model ids get retired and rate-limited: try the list in order, and only
    // give up when every model has answered badly.
    for (const model of GOOGLE_MODEL_FALLBACKS) {
      try {
        const url = `${AI_ENDPOINTS.google}/${model}:generateContent?key=${AI_KEYS.google}`;
        const res = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            systemInstruction: system ? { parts: [{ text: system }] } : undefined,
            contents,
            generationConfig: {
              temperature: opts?.temperature ?? 0.2,
              maxOutputTokens: opts?.maxTokens ?? 600,
            },
          }),
        });
        if (!res.ok) continue;
        const data = (await res.json()) as {
          candidates?: { content?: { parts?: { text?: string }[] } }[];
        };
        const text = data.candidates?.[0]?.content?.parts?.map((p) => p.text ?? '').join('').trim();
        if (text) return { text, model };
      } catch {
        // try the next model id
      }
    }
    return null;
  },
};

/**
 * The proxy provider. It speaks to the NurseVerse Edge Function, which holds the
 * provider key on the server, applies the safety policy, rate-limits the caller
 * and records usage. The browser never sees a model key.
 */
export function makeProxyProvider(config: { url: string; appKey: string; sessionId: string }): AiProvider {
  return {
  id: 'proxy',
  isConfigured: () => config.url.length > 0 && config.appKey.length > 0,
  complete: async (messages, opts) => {
    try {
      const res = await fetch(config.url, {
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
      });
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
  groq: openAiCompatibleProvider('groq'),
  openrouter: openAiCompatibleProvider('openrouter'),
  google: googleProvider,
  proxy: proxyProvider,
};

/** Providers that have a key, in the order they will be tried. */
export function availableProviders(): AiProvider[] {
  return PROVIDER_ORDER.map((id) => PROVIDERS[id]).filter((p) => p?.isConfigured());
}
