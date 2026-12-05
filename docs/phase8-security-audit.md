# Phase 8 security and RLS audit (section B)

Read-only audit of the tenant boundary as it exists at the start of Phase 8.
Two ways in, so a green result means both: the migrations say every table has
row level security and a policy (`src/security/rlsAudit.test.ts`, 7 tests in the
regression suite), and the running API refuses what anon should not reach
(`scripts/audit-anon-surface.mjs`, run against project `tqdoaoubsiidslemwnpf`).

## The rule being checked

RLS is the tenant boundary. A frontend filter is not. So the question is not
"does the screen hide it", it is "what does the database answer when the request
carries only the publishable key".

## What anon can reach, measured on the live API (2026-12-05)

| table | RLS | policies | anon |
| --- | --- | --- | --- |
| certificates | on | 2 (public read, self-issue) | **read only** |
| clinical_reviews | on | 2 (public read, role-gated insert) | **read only** |
| clinical_review_current (view) | `security_invoker` | inherits | **read only** |
| ai_usage | on | 0 - deny all by design | refused |
| the other 22 tables | on | 1-5 each | refused (401, no grant) |

- Anon insert on `certificates` -> 401 `permission denied for table certificates`
  (there is no INSERT grant at all). Anon update -> 401. Anon delete -> 401.
  Anon insert on `clinical_reviews` -> 401. So the public certificate record is
  readable and nothing else, which is the intent: an employer can check a
  certificate without an account and cannot write one.
- `ai_usage` is RLS-on with no policy: only the service role touches it, and the
  service role exists only inside the `ai-proxy` edge function.

## Keys

- The exported web bundle (`dist/_expo/static/js/web/AppEntry-*.js`) contains
  the publishable key and **no** service-role key, no `sb_secret_` key and no
  literal JWT. The one `sb_secret_` string in the bundle is supabase-js's own
  key-type check (`e.startsWith("sb_secret_")`), not a credential.
- `ai-proxy` reads `GOOGLE_AI_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `SUPABASE_URL`
  and the anon key from `Deno.env` inside the function and returns only the
  model's answer. No key is echoed to the client, and the client never calls a
  model provider directly.

## Views

There is exactly one view, `public.clinical_review_current`, and it is declared
`with (security_invoker = true)`, so it reads `clinical_reviews` with the
caller's permissions rather than the owner's. A definer-rights view over a
RLS-protected table would be a hole; the regression test now fails if a view is
ever added without `security_invoker`.

## Findings and open decisions

1. **Public review notes (decision needed).** `clinical_reviews` is publicly
   readable, which is deliberate: the review trail behind an approved item has
   to be checkable by the same people who check the certificate. The row carries
   `reviewer_name`, `reviewer_role`, `decided_at` and `notes`. A named
   professional's review notes are therefore public. That is a governance
   choice, not a bug, but it is the owner's call whether `notes` should stay
   public or be readable only to signed-in reviewers.
2. **Cross-tenant isolation for instructor and cohort data is only proved
   statically so far.** The policies exist and are role-gated
   (`cohorts`, `cohort_members`, `assignments`, `student_profiles`,
   `competency_records`), but a two-account live test needs a second real
   account and the project's mail budget is 2 an hour. That proof belongs with
   section F/G when cohorts have real data.
3. **`profiles` has no anon grant at all**, so a signed-out visitor cannot read
   even a display name. Correct for privacy; noted because it means every public
   surface must come from `certificates` or the review trail.

## How to re-run

```
node scripts/audit-rls.mjs                    # static matrix from db/*.sql
SUPA_URL=https://<project>.supabase.co \
SUPA_PUBLISHABLE_KEY=sb_publishable_... \
node scripts/audit-anon-surface.mjs           # live anon surface
npx jest src/security/rlsAudit.test.ts        # the same rules, in the suite
```

Both scripts exit non-zero when something unexpected is open or something that
should be public is refused, so they can gate a migration.
