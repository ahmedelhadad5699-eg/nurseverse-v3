# Supabase

## Database

`db/schema.sql` then `db/schema-v4.sql`, applied in the project SQL editor.
Verified state (2026-12-05): 15 tables in `public`, RLS enabled on all 15,
15 policies, 8 competency seeds, 0 table grants for `anon`.

## Clinical review records

`db/schema-v4.2-clinical-reviews.sql`: `public.reviewer_roles` and the
append-only `public.clinical_reviews`, written only by a signed-in reviewer and
read by anyone. See `docs/clinical-review-server.md` for the RLS matrix that was
verified against the live project.

## AI proxy (`functions/ai-proxy`)

No client build carries a model key: a key inside a shipped bundle/APK is
extractable. The client calls this function instead, and the function holds
the Gemini key in its own environment.

Deploy:

```bash
supabase functions deploy ai-proxy --project-ref <project-ref>
supabase secrets set GOOGLE_AI_KEY=<key> --project-ref <project-ref>
```

Then set `EXPO_PUBLIC_AI_PROXY_URL` at build time to
`https://<project-ref>.supabase.co/functions/v1/ai-proxy`. This proxy is the
only model path; without it the tutor answers extractively from NurseVerse
content.

The function forwards one chat request. It reads no tables, allows only the
site origin plus localhost, caps request size, and never returns the key.
