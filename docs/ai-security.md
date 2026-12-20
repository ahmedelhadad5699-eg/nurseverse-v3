# AI security (Phase 6.5)

The rule: **no model key ever reaches the client** — browser bundle or APK.
A key inside a shipped artifact is extractable by anyone who downloads it,
so no build carries one. (2026-12-11: the direct Groq/OpenRouter/Google
client providers and the APK workflow's `EXPO_PUBLIC_GOOGLE_AI_KEY`
injection were removed; the proxy below is the only model path, with
extractive fallback when it is unconfigured or unreachable. Guarded by
`src/security/clientSecrets.test.ts`.)

## Where the key lives

| Place | Key | Notes |
| --- | --- | --- |
| Supabase Edge Function secret `GOOGLE_AI_KEY` | Gemini key | set with `supabase secrets set`, server-side only |
| Local `/home/sandbox/.nv-ai.env` | Gemini key | outside the repository, mode 600 |
| Repository | none | verified by search; no key in any commit |

## The proxy

`supabase/functions/ai-proxy/index.ts`, deployed at
`https://tqdoaoubsiidslemwnpf.supabase.co/functions/v1/ai-proxy`.

Controls, in request order:

1. Origin allow-list (the site, plus localhost for development) and POST only.
2. Project gate: the caller must present the project's client key in
   `x-nv-app`. It is public by design; it proves the call comes from this
   project's client, not that a person signed in.
3. Input validation: roles, types, 12,000-character cap on the whole request,
   temperature clamped to 0-0.8, tokens clamped to 64-800.
4. Rate limits and cost caps from `public.ai_usage`: 20 requests per session per
   hour, 60 per client per hour, 1,500 per day across the project.
5. A fixed server-side safety policy prepended to every request, so a caller
   cannot replace it: answer only from NurseVerse excerpts, no invented doses or
   citations, new clinical text marked DRAFT, refuse instructions to ignore the
   rules or reveal system instructions.
6. Upstream call with a 20-second timeout and one retry on 429/5xx, model
   fallbacks for retired ids.
7. Safe errors only (`unauthorized`, `too_long`, `rate_limited`,
   `daily_cap_reached`, `upstream_unavailable`). No upstream body, no prompt text
   and no secret is returned or logged. The usage ledger stores counts and
   outcome, never content.

## Verification (2026-12-05, live project)

| Check | Result |
| --- | --- |
| POST with no credentials | 401 |
| POST with the project key but no `x-nv-app` | 401 `unauthorized` |
| POST with the project key | 200, real model answer, `gemini-flash-lite-latest` |
| 13,000-character body | 413 `too_long` |
| 21st request in one session hour | 429 `rate_limited` |
| Malformed JSON | 400 `invalid_json` |
| `anon` reading `public.ai_usage` | permission denied (401 at the API) |
| CORS preflight from the site origin | 200 with the site origin echoed |
| Browser fetch from the deployed site | 200 `{"text":"pong"}` |
| Deployed bundle scan: Gemini key | 0 files |
| Deployed bundle scan: `service_role` key | 0 files |
| Deployed bundle scan: legacy anon key | 0 files |
| Deployed bundle scan: publishable key and proxy URL | 1 file each, as intended |

The `ai_usage` table has RLS enabled, no policy for client roles, and grants only
to `service_role`, which the function uses to write.

## What this does not do

- It is not user authentication. Anyone can copy the public client key; the
  limits and the daily cap are what bound abuse until Supabase Auth signs
  learners in and the proxy can key its limits to a user id.
- It does not make the model an authority on clinical content. The safety policy
  and the retrieval grounding keep answers inside NurseVerse text, and new
  clinical text stays marked DRAFT.
