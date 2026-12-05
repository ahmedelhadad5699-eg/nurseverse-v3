# Supabase

## Database

`db/schema.sql` then `db/schema-v4.sql`, applied in the project SQL editor.
Verified state (2026-12-05): 15 tables in `public`, RLS enabled on all 15,
15 policies, 8 competency seeds, 0 table grants for `anon`.

## AI proxy (`functions/ai-proxy`)

The web build carries no model key: a key inside a public static bundle is a
public key. The browser calls this function instead, and the function holds the
Gemini key in its own environment.

Deploy:

```bash
supabase functions deploy ai-proxy --project-ref <project-ref>
supabase secrets set GOOGLE_AI_KEY=<key> --project-ref <project-ref>
```

Then set `EXPO_PUBLIC_AI_PROXY_URL` at build time to
`https://<project-ref>.supabase.co/functions/v1/ai-proxy`. The app prefers a
direct key when one is configured (native builds) and falls back to the proxy
(web).

The function forwards one chat request. It reads no tables, allows only the
site origin plus localhost, caps request size, and never returns the key.
