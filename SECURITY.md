# NurseVerse V3 — Security

Backend/database security architecture, operating rules, and incident
playbook. Audited 2026-12-11 against every `db/schema*.sql` file and the
combined apply file. The hardening SQL from that audit lives with the
owner's files (`security-hardening/supabase-security-hardening.sql`) and is
run by Ahmed himself in the Supabase SQL Editor — never by sending
credentials, a PIN, or a user id through chat.

## Architecture in one paragraph

Static web app (GitHub Pages) + Supabase (Postgres + Auth + one Edge
Function) on project `tqdoaoubsiidslemwnpf`. The publishable/anon key in
the bundle is public by design; **Row Level Security is the protection, not
key secrecy**. There is no server of our own and no service-role key in any
client. The only server-side secret is the Gemini key, held as an Edge
Function secret and reached through `supabase/functions/ai-proxy`.

## Database rules (the invariants every migration must keep)

1. **RLS on every `public` table, no exceptions.** A new table without RLS
   is a public table. Default privileges were hardened (2026-12-11) so new
   tables/functions no longer inherit `anon`/`authenticated` grants — every
   migration must `grant` explicitly, as all `db/*.sql` files already do.
2. **`anon` gets nothing** except the two intentional public reads:
   `clinical_reviews` (+ `clinical_review_current`) — the public clinical
   review trail, so reviewer notes must never contain private information —
   and `certificates`, which is scheduled to move behind the
   `verify_certificate()` RPC (see Residual risks).
3. **Learner rows are own-only**: policies key on `auth.uid()`, never on a
   client-supplied id. Shared reference data (content, competencies) is
   read-only for clients and written only via dashboard/service role.
4. **Roles live in `reviewer_roles` only** (`author`, `clinical_reviewer`,
   `safety_reviewer`, `publisher`, `owner`). No client write path exists;
   assignment is a dashboard action by Ahmed. `profiles.role` is not a
   security input and the client cannot set it (column grants).
   The owner is the publish gate (`approved → published`) and the forum
   moderator (`forum_reports` read/action, hide posts/replies/stories),
   enforced by `public.is_owner()` in policies — no service key in the app.
5. **Append-only trails stay append-only**: `clinical_reviews` and
   `content_audit` have insert+select only, server-stamped timestamps, and
   the signer name/role/credentials must equal what the server holds for
   the account. History is corrected by adding a row, never by editing.
6. **SECURITY DEFINER functions** must pin `search_path`, check
   `auth.uid()`/ownership inside the function, take the target identity
   from the token (never a parameter), and have EXECUTE revoked from
   `public` and `anon` (revoking from `anon` alone does not remove the
   PUBLIC grant). Current definer surface: `handle_new_user`,
   `owns_cohort` / `in_cohort` / `instructs_student`,
   `add_cohort_member_by_email`, `invite_student_to_cohort`,
   `clinical_review_stage`, `delete_my_account`, `is_owner`,
   `lookup_team_by_code`, `verify_certificate`, plus trigger functions
   (rate limits, guards, stamps) that nobody can call directly.
7. **Views**: `competition_leaderboard` is deliberately a definer view
   exposing team aggregates only (raw results are own-row readable).
   `forum_moderation_queue` has no client grant. The Supabase advisor
   flagging the leaderboard view is expected; any *new* definer view needs
   the same aggregate-only justification.
8. **Storage**: the app uses no Supabase Storage buckets. Expected state
   is zero buckets; if one is ever added it must be private with
   owner-only policies, never public.
9. **Abuse caps in the database**, not just the UI: forum posts 10/h,
   replies 30/h, reports 20/h, stories 10/h, shares 30/h; competition
   points ≤ `correct × 110`; instructor add-by-email 60/day and
   invite-student 30/day (ledger in `instructor_action_ledger`, no client
   access); size caps on learner jsonb/text rows.

## Auth

- Email + Google + Facebook via Supabase Auth. Site/Redirect URLs are set
  to the GitHub Pages origin only — never add a wildcard redirect.
- Dashboard checklist for Ahmed (Authentication → settings): email
  confirmation ON, minimum password length ≥ 8 (12 preferred), leaked-
  password protection ON if available on the plan, rate limits left at
  defaults or stricter, CAPTCHA (free hCaptcha/Turnstile) on sign-up if
  bot sign-ups appear.
- Account deletion is `delete_my_account()`: deletes only `auth.uid()`,
  cascades learner rows, and refuses owner/publisher/reviewer/instructor
  audit holders so publish control and the review trail cannot vanish.
- Instructor-invited students get a one-time temporary password and
  `must_change_password`. Until the student changes it, the instructor
  knows it — hand it over in person and treat first-login change as part
  of onboarding.

## Keys and rotation checklist

| Secret | Lives in | If leaked |
|---|---|---|
| Supabase publishable/anon key | app bundle (public) | Not a secret; RLS is the boundary. Rotate only if RLS is found broken. |
| Supabase service-role / secret key | Supabase dashboard + Edge Function env only | Full database bypass. Rotate immediately in dashboard → Settings → API, redeploy `ai-proxy`, audit `ai_usage` and auth users. |
| Gemini key `GOOGLE_AI_KEY` | Edge Function secret + local env file outside the repo | Quota/cost abuse. Rotate in Google AI Studio, `supabase secrets set`, delete the old key. |
| **Old Google key (pre-proxy era)** | Was injected into the APK workflow (`EXPO_PUBLIC_GOOGLE_AI_KEY`) and direct client providers, removed 2026-12-11 | **Treat as exposed** — it shipped inside old APKs/bundles. Rotation still pending: create a new key, set it as the Edge Function secret, verify the tutor answers, then delete the old key in Google AI Studio. Until deleted, anyone with an old APK can spend its quota. |
| GitHub account / tokens | Ahmed + connected tooling | Rotate token, review repo collaborators and Actions secrets. |
| Google/Facebook OAuth client secrets | Supabase Auth provider settings | Rotate in the provider console, update Supabase, test sign-in. |

Rotation order for any key: create new → deploy new → verify live →
delete old. Never paste a key into chat, a commit, or an issue; use the
dashboard/secret store. GitHub secret scanning + Dependabot alerts are
free for this repo and should stay enabled.

## AI proxy

`ai-proxy` is the only model path. It requires the project's public key in
`x-nv-app` (proves "our client", not "a signed-in person"), caps input at
12,000 chars / 800 tokens, prepends a fixed safety policy, and rate-limits
from `ai_usage` (20/session/h, 60/client/h, 1,500/day global). Known
limits: anyone can copy the public key and burn quota up to the daily cap
— the cap is the protection until the proxy keys limits to a signed-in
user id. The Gemini key is currently sent as a URL query parameter to
Google; moving it to the `x-goog-api-key` header is a small queued
improvement (URLs end up in logs more often than headers).

## Free monitoring (no paid services)

- **Supabase dashboard**: Advisors (security + performance) after every
  SQL change; Logs → Auth/API/Edge Functions when something looks wrong;
  Database → table sizes monthly (free-tier storage is the real limit).
- **Verification queries** at the end of the hardening SQL: tables without
  RLS (must be 0), anon grants (only the two intentional reads), storage
  buckets/policies (0).
- **GitHub**: secret scanning, Dependabot, Actions logs. The
  `clientSecrets` and `rlsAudit` tests guard the bundle and schema files
  in CI.
- **Backups**: the free plan has no point-in-time recovery. Before any
  destructive SQL, export the affected tables from the dashboard
  (Table Editor → export CSV) and keep the export with the owner's files.
  Rehearse restores on paper: schema is fully in `db/*.sql`, data is the
  only irreplaceable part.
- **Uptime**: the app is static; a free external ping on the GitHub Pages
  URL plus the Supabase project health page is enough at this scale.

## Incident playbook

1. **Suspected key leak** → rotate per the table above first, investigate
   second. Check Supabase Logs and `ai_usage` for the abuse window.
2. **Abusive account / spam** → owner hides content and actions reports
   in-app; disable the user in Dashboard → Authentication → Users
   (ban/delete). Their rows cascade on delete; review-trail rows block
   deletion by design and are handled by Ahmed in the dashboard.
3. **RLS hole found** → revoke the grant/policy in the SQL Editor
   immediately (revoke first, fix second), then check Logs for reads of
   the exposed table, then ship the corrected policy as a `db/` migration.
4. **Wrong content published** → owner rejects `published → draft` with a
   reason (the trail keeps the history); never edit review rows directly.
5. **Quota exhausted (Gemini/Supabase free tier)** → the app degrades to
   extractive/offline answers by design; check `ai_usage` for a single
   abusive client hash before raising any cap. Never solve quota abuse by
   paying without Ahmed's explicit decision — free-only is a hard rule.
6. After any incident: write what happened, what was exposed, and what
   changed into the phase review doc. No silent fixes.

## Residual risks (known, accepted, tracked)

- **Certificates are self-issued**: a signed-in learner can store a
  certificate with any score/title for themselves (bounded, active-only,
  server-stamped, but not server-verified against evidence). They are
  non-accredited platform records and must be described that way until
  issuance moves server-side. Anon can still list the table until the app
  switches to `verify_certificate()` and OPTIONAL A in the hardening SQL
  is applied.
- **Team codes are listable** by signed-in learners until the app
  switches to `lookup_team_by_code()` and OPTIONAL B is applied; until
  then a code is a weak join secret.
- **Client-computed records** (competency scores, competition results,
  mastery) are bounded but self-reported; an instructor should treat them
  as learner-claimed evidence, not proctored results.
- **Instructor add-by-email has no student consent step** (rate-capped,
  cohort-owner-only). A consent/accept flow is the proper fix when
  instructor mode gets real schools.
- **Social graph visibility**: likes/reactions/follows/shares are readable
  by signed-in learners (counts and follower lists are product features);
  user ids in the forum are therefore not private from other learners.
- **No MFA enforcement** for learner accounts; Ahmed's own Supabase and
  GitHub accounts should have MFA enabled — that is the highest-value
  single setting in this document.

## Reporting

Security issues go to Ahmed directly (repo owner). Do not open a public
issue with exploit details or any key material.
