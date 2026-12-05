# Phase 8 build log

Resume notes for the Phase 8 production gate (`GAP-ANALYSIS-MASTER-COMMAND.md`
section 16 order: A fix registration/email -> B security + RLS -> C clinical
evidence/governance -> D reviewer workflow -> E validate the 8 skills ->
F institutional roles/cohorts/instructor mode -> G competency evidence V2 ->
H credential security -> I institutional analytics/reports -> J full regression).

Working rules carried in from Phase 7 and the owner: no dashboard-created
accounts, no SQL `email_confirmed_at`, keep "Confirm email" ON, use the app's
own sign-up path, project mailbox `alaqadelrateb.eg@gmail.com` (plus-alias) for
test mail, never Ahmed's personal address. Nothing is marked APPROVED without a
named human clinician; content stays REVIEW REQUIRED.

---

## A. Gate 0 — the three registration/email defects

### The defects as found (end of Phase 7)

1. **"Create account" created nothing on the server.** Welcome -> Get Started ->
   Create Account wrote a device-local profile only ("Saved on this device only.
   Nothing is uploaded."). That learner could not sign in anywhere else, and
   their record never left the browser. The only real server path was the small
   "Create an account" control inside Competency intelligence.
2. **The confirmation email landed on a 404.** Supabase's Site URL was the bare
   host `https://ahmedelhadad5699-eg.github.io/`, so after confirming, the
   learner arrived at a GitHub Pages 404 instead of the app at
   `/nurseverse-v3/`.
3. **Password reset was a dead end**, and an expired or reused link produced a
   blank screen rather than a plain explanation.

### What changed

- `89f4eb5` Create Account creates the real server account. `signUpStudent`
  (`src/student/remote.ts`) is the path; device-only is now an explicit,
  labelled choice rather than the default. New `src/student/account.ts` saves,
  loads and clears `@nurseverse/student-session/v1`; AnalyticsScreen seeds from
  it, SignInScreen signs in server-side too.
- `b79b890` Password reset is real: `requestPasswordReset` / `setNewPassword`,
  a `ResetPassword` route with a `recoveryToken` prop, and
  `src/student/authLinks.ts` (`parseAuthError`, `parseRecoveryLink`,
  `hashWithoutAuth`) so an expired or reused link says so plainly.
- `17b22d1` `withRedirect()` / `appRedirectUrl()` pin signup and recovery emails
  to the app's own address, and App.tsx signs the confirmed learner in from the
  saved profile on return. The redirect problem is fixed in the client because
  the dashboard Site URL was already correct (see below).

### The redirect diagnosis (worth keeping)

The dashboard **Site URL already read**
`https://ahmedelhadad5699-eg.github.io/nurseverse-v3/`, and the redirect allow
list held that URL plus `.../nurseverse-v3/**` and `nurseverse://oauth`. Supabase
still emitted `redirect_to=https://ahmedelhadad5699-eg.github.io/` in the
confirmation mail, so the learner confirmed and landed on a GitHub 404
(`cloud-browser-20261205-140602.png`). The cause was not established from the
dashboard. The fix that does not depend on it: pass `redirect_to` explicitly from
the client on both signup and recovery, so the mailed link carries the app
address no matter what the project default is.

### Live proof, throwaway account deleted in the same run

Account `alaqadelrateb.eg+7k1@gmail.com`, name "Test Learner SevenK", created
through Welcome -> Get Started -> Create Account on the live site.

- Create Account created the real server account and stopped at
  "Account created - one step left" (`cloud-browser-20261205-140537.png`).
- The confirmation mail arrived (Sat 05 Dec 2026 14:05:21 +0000); confirming it
  took the learner to the GitHub 404 - the defect above
  (`cloud-browser-20261205-140602.png`).
- With the client-side `redirect_to` deployed, the app's own bootstrap signs the
  confirmed account in on return: the dashboard greets "Welcome back, Test
  Learner SevenK" and Competency intelligence -> Your account reads
  **"Synced as alaqadelrateb.eg+7k1@gmail.com"**
  (`cloud-browser-20261205-140931.png`). That block only says "Synced as" when a
  server session exists, so this is the server account, not a device profile.
- Email send limit: the app refuses plainly instead of retrying in a loop -
  "this project allows 2 emails an hour and both are used. Try again after
  17:00, in about 49 minutes." (`cloud-browser-20261205-1410xx.png` run,
  message captured in this session).
- Expired / reused / tampered links: both Supabase's error redirect
  (`#error=access_denied&error_code=otp_expired...`) and a forged recovery hash
  (`#access_token=bogus...&type=recovery`) land on "That link did not work - that
  link has expired or has already been used" with a "Go to sign in" button, and
  the reset form never opens (`cloud-browser-20261205-141123.png`).

### Password reset, proved end to end with a real email

- Forgot password -> "a reset link is on its way" on the live site
  (`cloud-browser-20261205-150812.png`). No rate-limit refusal: the 17:00 hour
  had a fresh budget.
- The mail arrived at 15:08:00 UTC and its link now carries
  `redirect_to=https://ahmedelhadad5699-eg.github.io/nurseverse-v3/`, not the
  bare host. **That closes the redirect defect**: the client-side `redirect_to`
  works, and it works even though the project's own Site URL setting never
  explained the bare host.
- The link opened the app's own "Set a new password" screen at the app address
  (`cloud-browser-20261205-150848.png`), a new password was saved, and the
  screen confirmed "Password changed" (`cloud-browser-20261205-150915.png`).

### A fourth defect found while proving the reset

Signing in with the new password on that browser did nothing: the Sign In
screen answered "No account on this device yet. Tap Create account below." and
stopped before it ever asked the server. `handleSignIn` refused whenever there
was no local device profile, so a learner who reset their password on a new
browser, or signed up on another device, could not sign in at all - and the
reset screen's own instruction ("Sign in with the new password") was
impossible to follow.

Fixed in `src/screens/SignInScreen.tsx`: with no local profile the screen now
signs in against the server first (`signInStudent`), saves the session, reads
the learner's display name from `student_profiles` (`fetchMyProfile`) and builds
the local profile from the server session before opening the app. If the server
refuses, its reason is shown instead. The device-only path is unchanged when a
local profile exists.

Live proof on the deployed fix (`AppEntry-39e917ba`): with the browser's storage
and service worker cleared, Sign In with the email and the new password opened
the dashboard as that account, and `@nurseverse/student-session/v1` was stored
(`cloud-browser-20261205-151358.png`).

### Cleanup

The app has no delete-account path, so the throwaway account was removed from
the project directly (`delete from auth.users where email =
'alaqadelrateb.eg+7k1@gmail.com'` in the SQL editor) and the same query counted
what was left:

| auth.users (that address) | certificates | reviewer_roles | clinical_reviews | student_profiles | competency_records | profiles |
| --- | --- | --- | --- | --- | --- | --- |
| 0 | 0 | 0 | 0 | 0 | 0 | 0 |

Note for the backlog: a learner cannot delete their own account in the app. The
public data-deletion page explains the policy, but there is no in-app path, and
GDPR-shaped expectations usually want one. Not a Gate 0 item.

### The sign-up path under the email limit

Walked the whole Create Account wizard again (personal info -> academic info ->
role -> final review) with a second throwaway address. At the final step the app
answered plainly and created nothing:

> No account was created. The confirmation email could not be sent: this project
> allows 2 emails an hour and both are used. Try again after 18:00, in about 41
> minutes.

and offered the labelled "Continue on this device only" option, which says what
it costs ("no instructor can read it, and it does not follow you to another
browser"). No retry loop, no silent failure, and the limit message names the
time to come back. Screenshot: `cloud-browser-20261205-151908.png`.

### Fresh signup in the next hour, and what the limit really is

At 18:08 the same wizard created the account cleanly and reached "Account
created - one step left. A confirmation link is on its way to
alaqadelrateb.eg+dup7@gmail.com" (`cloud-browser-20261205-160921.png`).

Pressing Create Account again with the same address was refused for mail budget
again, with "Try again after 19:00, in about 50 minutes". That dates the limit:
it is a rolling two-per-hour window, not a calendar hour - the reset at 17:08
plus the signup at 18:08 used it up until 19:00.

- **Resend confirmation: there was no such control.** The "one step left" screen
  offered only "Go to Sign In". A learner whose confirmation mail never arrived
  had no in-app way to ask for another one. Fixed: the screen now has a
  "Resend confirmation email" button. The existing `resendConfirmation` in
  `src/student/remote.ts` was already there but unwired, sent no redirect, and
  turned a rate-limit refusal into "could not send it just now"; it now pins the
  link to the app address like sign-up and reset do, and reports the mail budget
  with the time to come back. Two tests cover both (`remote.test.ts`). Live proof
  of the button needs a fresh signup, so it belongs to the next window.
- **Duplicate-email signup: still unproven.** The repeat attempt was refused by
  the mail budget before the duplicate could be judged, and GoTrue answers a
  repeat signup for an unconfirmed address by trying to send again, so the
  duplicate case needs a window with budget free.

Cleanup after the run: the dup7 account was deleted
(`delete from auth.users where email = 'alaqadelrateb.eg+dup7@gmail.com'`) and
`auth.users` for that pattern, `certificates`, `reviewer_roles`,
`clinical_reviews`, `student_profiles`, `competency_records` and `profiles` all
read 0.

### Suite

872 tests in 87 suites, `tsc --noEmit` clean (7 of them new, from section B).

---

### Gate 0 status at the close of the 5 Dec pass — partially proven

Proven live, against the app's own endpoints:

- Sign-up creates a real server account. `POST /auth/v1/signup` returned 200 with
  a user id and `confirmation_sent_at` set, `email_verified: false`, so email
  confirmation is on and the account exists server-side.

Not proven live:

- **The duplicate-email branch.** A second sign-up for an existing address never
  reached the duplicate check. The first test address
  (`alaqrateb.eg+e2e1796501976@gmail.com`) now returns HTTP 400
  `email_address_invalid`, and every later attempt, including a fresh short
  alias, returned HTTP 429 `over_email_send_rate_limit`.
- **Resend confirmation.** HTTP 429 `over_email_send_rate_limit` on every
  attempt, still more than an hour after the first send, so the cap is not an
  hourly window that resets on the clock.

Covered at code level instead (`f3627c5`): the four branches of sign-up and both
branches of resend are unit tested. A duplicate message maps to "That email
already has an account. Sign in instead."; a 200 with no session maps to "check
your email"; a 429 maps to a retry time; resend is tested for 200 and 429. Suite
is 893/893 with `tsc` clean. These prove what the app does with a given server
answer. They do not prove the server's answer, which is what the gate asked for.

Owner decision, 5 Dec: close Gate 0 as partially proven, keep one retry, change
no project settings. No dashboard-created account and no SQL email-confirm
shortcut was used at any point in this work. One retry is scheduled for 09:00 on
6 Dec; if the cap has cleared by then both proofs run and the result is appended
below.

## B. Security and RLS audit

Full detail in `docs/phase8-security-audit.md`. Summary:

- `src/security/rlsAudit.test.ts` (7 new tests) reads the migrations and fails if
  any table lacks row level security, if any table lacks a policy while not on
  the documented service-role-only list (`ai_usage`), if anon gains a privilege
  outside `certificates` / `clinical_reviews` / `clinical_review_current`, if
  anon gains any write privilege anywhere, or if a view is ever added without
  `security_invoker = true`.
- `scripts/audit-rls.mjs` prints the 26-table matrix from the migrations;
  `scripts/audit-anon-surface.mjs` asks the live API what anon actually gets.
  Both exit non-zero on a surprise, so either can gate a migration.
- Live result on `tqdoaoubsiidslemwnpf`: anon reads exactly three things
  (`certificates`, `clinical_reviews`, and the `security_invoker` view over it)
  and is refused on the other 23. Anon insert / update / delete on `certificates`
  all return 401 `permission denied`: the public certificate record cannot be
  written by anyone without an account.
- The web bundle carries the publishable key only - no service-role key, no
  `sb_secret_` key, no literal JWT. `ai-proxy` keeps the model key and the
  service-role key in `Deno.env` server-side.
- One decision goes to the owner: `clinical_reviews` is publicly readable,
  including `notes`, so a named reviewer's notes are public. Correct for a
  checkable review trail, but whether `notes` should stay public is the owner's
  call.

---

## C. Clinical evidence and governance - what already exists

Read before building anything in C, so the layer is extended rather than
rebuilt. Almost all of the structure Phase 8 section C asks for is already in
the repository from Phases 6, 6.5, 7A and 7H:

- **The lifecycle.** `src/engine/clinicalReview.ts` holds the six stages
  (draft -> clinical_review -> safety_review -> approved -> published ->
  retired), `ROLE_FOR_STAGE` (author submits, clinical reviewer signs the
  clinical pass, safety reviewer signs the safety pass, publisher publishes and
  retires), and the rule that a clinician stage cannot be entered without
  credentials.
- **The records.** `public.clinical_reviews` is append-only (no update or delete
  grant) and carries item, kind, version, from/to stage, decision, reviewer id,
  reviewer name, reviewer role, credentials, source, reference, notes and the
  decision time. `public.reviewer_roles` holds display name, role, credentials
  and organisation. `public.content_audit` holds the change history (create,
  modify, advance, revise, retire, restore, reject, with from/to values).
- **The database refuses the move.** The insert policy pins `reviewer_id` to
  `auth.uid()`, requires the row's role to match the caller's role, and only
  allows the stage transitions that role may perform. A stage cannot be set by
  editing a row: there is no update policy at all.
- **Per-item evidence.** `src/content/evidenceMeta.ts` gives every lesson and
  question source, reference, version, stage, reviewer, review date, objective
  and competency ids, and labels anything unapproved REVIEW REQUIRED. Skills and
  scenarios map their `governance` block onto the same stage vocabulary in
  `src/data/clinicalRegistry.ts`.
- **AI retrieval.** `src/ai/retrievalPriority.ts` ranks approved content above
  marginally more relevant drafts, and a draft still travels with its review
  flag so an answer can say what it is.

### What C still has to add

1. ~~Skills and scenarios have no `evidenceMeta` equivalent: their `governance`
   block uses the older four-value vocabulary (`draft`, `unreviewed`,
   `in-review`, `reviewed`), so a skill that passed the safety pass and a skill
   that was never opened look the same on screen.~~ Done: `Governance` now takes
   an optional `stage`, and `stageOf()` in `src/data/governance.ts` is the one
   mapping everything else uses. `reviewStatus` stays as the fallback and is
   never promoted past approved; `in-review` now maps to `clinical_review`
   instead of collapsing to draft, and `needsReview()` reads the same stage, so
   an item that records `published` stops being labelled REVIEW REQUIRED.
   `src/data/clinicalRegistry.ts` uses it for skills and scenarios.
   `src/data/governance.test.ts` pins the mapping. No content record changes
   stage as a result, because nothing in the shipped content is `in-review`.
2. `content_reviews` (free-text reviewer, four statuses) and `clinical_reviews`
   (named reviewer from `reviewer_roles`) both exist. Two review tables with
   different rules is a governance hazard: one of them should be retired.
3. Retirement and supersession history is recorded in `content_audit` but not
   surfaced anywhere a reviewer or an employer can read it.

### The gate that cannot be passed by me

Sections C, D, E and H all end at the same wall: nothing may reach APPROVED or
PUBLISHED without a real named clinician holding the role in `reviewer_roles`,
and the database will refuse the stage move otherwise. That is the correct
behaviour and I will not fake a reviewer. It means Phase 8 can be built and
proved up to REVIEW REQUIRED plus a reviewer-ready workflow, and the last step
needs a real nurse or physician (or the owner's own clinical reviewer) to sign
in and sign. Worth settling early with the owner, because it also decides what
can honestly be shown for section E (validating the 8 skills) and section H
(credentials that cite a review).

### Suite after the C start

878 tests in 88 suites, `tsc --noEmit` clean.

### Deployed

The bundle on gh-pages is `AppEntry-3c685268c4404721441bd3f062f87e01.js`, built
from `7e08107` (verified: the live `index.html` serves that hash, and the bundle
carries the publishable key so sign-in is compiled in). The gate 0 screenshots
above were taken on the previous bundle; the only code change since is the stage
mapping, which moves no shipped content.

---

## D. Reviewer workflow - what exists, what it needs

Read before building, so D extends the review server rather than growing a second
one. What is already in place:

- **Reviewer identity comes from the server.** `signInReviewer` in
  `src/reviews/remote.ts` signs in with Supabase Auth, and the reviewer's role is
  read from `public.reviewer_roles`, not chosen in a form.
- **Decisions are append-only rows.** `postDecision` writes `clinical_reviews`
  with item, kind, version, from/to stage, decision (advance / revise / reject),
  reviewer id, reviewer name, reviewer role, credentials, source, reference,
  notes and the decision time.
- **The database refuses the wrong move.** The insert policy pins `reviewer_id`
  to `auth.uid()`, requires the row's role to equal the caller's role, and only
  allows the transitions that role may perform. There is no update or delete
  policy, so history can only be added to.
- **The trail is readable.** `clinical_review_current` is a `security_invoker`
  view that gives the newest decision per item; Competency intelligence shows the
  queue, the stage of each item and a "Record author decision" affordance.

What D still has to add:

1. **An electronic attestation.** There is no statement a reviewer affirmatively
   signs, and no field to hold it. The row records who and in which role, but not
   what they asserted. Add an explicit attestation text (versioned, so the words
   someone signed stay the words on record) plus a column for it.
2. **Required changes as a list, not prose.** `decision = 'revise'` carries free
   text in `notes`. A reviewer needs to record the specific changes required, and
   the author needs to see them as a checklist against that version.
3. **Assignment.** Nothing assigns a reviewer to an item or records a due date,
   so there is no answer to "who is reviewing this and by when" beyond "someone
   with the role".
4. **Snapshot the reviewer's organisation onto the decision.** `reviewer_roles`
   holds credentials and organisation, and the decision copies the credentials
   but not the organisation. If the role row is edited later, the record silently
   changes what an approval was made under.
5. **A reviewer's own history.** A reviewer cannot see the decisions they have
   signed; only the per-item trail exists.

The gate from section C still applies: none of this can be proved past
REVIEW REQUIRED without a real named clinician. D can be built and tested up to
the point where a real person signs, and no further.

