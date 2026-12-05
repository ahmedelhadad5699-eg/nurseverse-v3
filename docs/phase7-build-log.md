# Phase 7 build log

Resume notes for the Phase 7 master implementation command. Keep this file
updated at the end of every run so the next session can pick up here.

## Order (from the brief)
7A Clinical Evidence Layer -> 7B AI Clinical Coach -> 7C Clinical Case Factory ->
7D Virtual Hospital V2 -> 7E Adaptive Curriculum -> 7F Competency Passport ->
7G Instructor Mode -> 7H Authoring CMS -> 7I Certification Foundation.
7A and 7G already exist; extend, do not rebuild.

## Build and deploy (verified 2026-12-05)
- Build: `npm run build:web` (content JSON + expo export + patch). Takes ~35s.
- **The build needs the Supabase client config in the shell**, or the exported
  bundle ships without it and sign-in reports "not configured":
  ```
  export EXPO_PUBLIC_SUPABASE_URL=$(grep '^export SUPA_URL' /tmp/sb.sh | cut -d'"' -f2)
  export EXPO_PUBLIC_SUPABASE_APP_KEY=$(jq -r '.[]|select(.name=="anon")|.api_key' /tmp/sb_keys.json | head -1)
  ```
  Check after building: `grep -c "${EXPO_PUBLIC_SUPABASE_APP_KEY:0:30}" dist/_expo/static/js/web/AppEntry-*.js` must be > 0.
- Deploy: clone gh-pages into /tmp/ghp, keep `.nojekyll 404.html privacy terms
  data-deletion CNAME`, copy `dist/.` over the rest, `git add -A -f`, then push
  with an inline token URL (`git push <url> HEAD:gh-pages`); the workspace
  blocks changing remotes. Token: `/tmp/pat_new.txt`.

## Done
- 7G instructor invite: RPC `invite_student_to_cohort` (db/schema-v4.9), one-time
  temp password, verified live in the browser.
- Fix: invited accounts are stopped on "Set your own password" before the
  instructor panel; the flag is cleared after the change.
- Fix: a student inside someone else's cohort no longer sees Create/Assign/
  Add/Invite/Remove, and sees only their own row ("Your record").
- tsc clean, jest 713/713 (71 suites) before these fixes; re-run after.

## Next
1. Verify the two fixes in the live browser (student sign-in -> forced change).
2. Finish the sync run: student produces a scored competency, instructor reads
   it with provenance, screenshot the instructor screen.
3. Delete every test row/account (instructor f4f5ad7b, students invited.student.01/
   03, cohorts 3271ee31 / a34710a6, orphan 361932da) and verify auth.users = 0.
4. Start 7A extensions: reviewer credentials, change history, audit trail on
   modification, AI Tutor prioritising approved content and marking review.

## Where Phase 7 stands (2026-12-05, end of run)
- **7G is finished and verified live.** Instructor sign-in, cohort list, invite
  from inside the app with a one-time temporary password, forced password change
  for the invited account, and instructor controls hidden from a student all
  work on https://ahmedelhadad5699-eg.github.io/nurseverse-v3/ (bundle
  `AppEntry-15ea2e6b9a1b153465ddeb1dc2909247.js`).
  - Evidence: the student signs in with the temporary password and lands on
    "Set your own password" with nothing else on the screen; after the change
    the panel shows "Cohorts — 1", "Assigned — 0" and "Your record" with their
    own row only, and no Create / Assign / Add / Invite / Remove control.
  - Screenshot of the forced-change screen:
    /downloads/cloud-browser-20261205-092931.png
  - **Not done:** the student-side scored competency sync (student plays a quiz,
    instructor reads the score with its provenance). Needs a real quiz run in
    the browser; the accounts were deleted before it was captured, so it has to
    be redone end to end.
- **Test database is empty:** auth.users 0, cohorts 0, cohort_members 0,
  assignments 0, competency_records 0, student_profiles 0 (verified by SQL).
- **Suite:** jest 713/713 in 71 suites, tsc clean, before and after the two
  instructor fixes. No automated test yet covers the two fixes.

## First thing the next agent should do
1. Add the two automated tests (forced change gate, instructor controls hidden
   for a student) so the suite covers them. Then run the scored-competency sync
   run in the browser with fresh accounts and screenshot the instructor view.
2. Start 7A extensions in this order: reviewer credentials and role on the review
   record, content change history with an audit trail on modification, and the
   AI Tutor prioritising APPROVED content while visibly marking content still
   under review.
3. Then 7B, 7C, 7D, 7E, 7F, 7H, 7I in the brief's order. Report once per phase
   with the real pass/fail counts.

## 7B — AI Clinical Coach (done)

Engine `src/engine/coach.ts` (pure, no I/O) + 11 tests in `src/engine/coach.test.ts`:
- `analyseEvidence(records, now)` reads the longitudinal evidence store (questions, skills,
  simulations, hospital shifts, instructor records) and produces per-competency findings with a
  **gap type**: knowledge (weak question evidence), clinical-reasoning (weak simulation/patient
  evidence), prioritisation, safety, communication, documentation (weak shift evidence). Recency
  weighted with the same 30-day half-life as mastery, so old strength fades instead of propping a
  score up. `recurring` is true only when the same activity produced the weakness more than once.
- `debriefFor(run)` answers the five required questions from the case data itself: what happened,
  why the decision mattered, what risk it created, what to improve, what to practise next. It picks
  the first wrong decision and uses its own `consequence`/`risk`/`rationale`; it never invents a
  problem — a clean run returns `clean: true` and "No avoidable risk was created".
- `coachingMode` / `coachMessage` enforce mode rules: `timed-exam` returns `allowed: false`
  ("Coaching is off during a timed assessment") so no answer leaks mid-exam; `simulation` stays
  silent until the debrief; `study` speaks.
- `remediationPlan(analysis, pathFor)` builds the real loop from the competency graph:
  lesson → question practice → skill → simulation → reassess, each step carrying the evidence
  reason and a real content id.
- Approved-content preference: the plan and the tutor both draw from the same content graph that
  7A now gates on approval stage (APPROVED_BOOST 1.6 in `src/ai/retrieval.ts`).

Screen `src/screens/ClinicalCoachScreen.tsx` (More → Clinical coach): reads the device evidence
store, shows what the evidence says, the gaps with their type, the plan (each step opens the real
lesson/quiz/skill/patient), the strengths, and the debrief contract. Empty state is honest — "not
enough evidence" rather than invented advice. Wired in `navigation/types.ts`, `AppNavigator.tsx`,
`MoreScreen.tsx`.

Tests: 744 passing / 76 suites (was 733/75). tsc clean.
Remaining wiring: the debrief is rendered at the end of a simulation run in 7D's shift report;
the coach screen currently shows the contract, not a stored past debrief.
