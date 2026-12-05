// NurseVerse AI proxy — Supabase Edge Function.
//
// Why this exists: a key shipped inside a public static bundle is a public key.
// The web build therefore carries no key at all and calls this function
// instead. The Gemini key lives in the function's environment
// (GOOGLE_AI_KEY, set with `supabase secrets set`), never in the repository and
// never in the browser bundle.
//
// Contract (POST JSON):
//   { messages: [{ role: 'system'|'user'|'assistant', content: string }],
//     temperature?: number, maxTokens?: number }
// Response: { text: string, model: string }
//
// The function stays deliberately narrow: it forwards a chat request, it does
// not read or write any table, and it never echoes the key or an upstream error
// body that could carry it.

const ALLOWED_ORIGINS = [
  'https://ahmedelhadad5699-eg.github.io',
  'http://localhost:8123',
  'http://localhost:8081',
];

const MODEL_FALLBACKS = ['gemini-flash-lite-latest', 'gemini-flash-latest'];
const MAX_CHARS = 12000;

type Msg = { role: 'system' | 'user' | 'assistant'; content: string };

function cors(origin: string | null): Record<string, string> {
  const allow = origin && ALLOWED_ORIGINS.includes(origin) ? origin : ALLOWED_ORIGINS[0];
  return {
    'Access-Control-Allow-Origin': allow,
    'Access-Control-Allow-Headers': 'content-type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    Vary: 'Origin',
  };
}

function json(body: unknown, status: number, origin: string | null): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...cors(origin), 'Content-Type': 'application/json' },
  });
}

Deno.serve(async (req: Request) => {
  const origin = req.headers.get('origin');
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors(origin) });
  if (req.method !== 'POST') return json({ error: 'method_not_allowed' }, 405, origin);

  const key = Deno.env.get('GOOGLE_AI_KEY') ?? '';
  if (!key) return json({ error: 'proxy_not_configured' }, 503, origin);

  let payload: { messages?: Msg[]; temperature?: number; maxTokens?: number };
  try {
    payload = await req.json();
  } catch {
    return json({ error: 'invalid_json' }, 400, origin);
  }

  const messages = Array.isArray(payload.messages) ? payload.messages : [];
  if (!messages.length) return json({ error: 'no_messages' }, 400, origin);
  const total = messages.reduce((n, m) => n + (m.content?.length ?? 0), 0);
  if (total > MAX_CHARS) return json({ error: 'too_long' }, 413, origin);

  const system = messages.filter((m) => m.role === 'system').map((m) => m.content).join('\n');
  const contents = messages
    .filter((m) => m.role !== 'system')
    .map((m) => ({ role: m.role === 'assistant' ? 'model' : 'user', parts: [{ text: m.content }] }));

  for (const model of MODEL_FALLBACKS) {
    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${key}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            systemInstruction: system ? { parts: [{ text: system }] } : undefined,
            contents,
            generationConfig: {
              temperature: payload.temperature ?? 0.2,
              maxOutputTokens: payload.maxTokens ?? 600,
            },
          }),
        },
      );
      if (!res.ok) continue;
      const data = await res.json();
      const text = (data?.candidates?.[0]?.content?.parts ?? [])
        .map((p: { text?: string }) => p.text ?? '')
        .join('')
        .trim();
      if (text) return json({ text, model }, 200, origin);
    } catch {
      // try the next model id
    }
  }
  return json({ error: 'upstream_unavailable' }, 502, origin);
});
