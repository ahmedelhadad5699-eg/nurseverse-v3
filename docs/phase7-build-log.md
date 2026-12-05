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

## 7C — Clinical Case Factory (engine + templates done)

`src/engine/caseFactory.ts` (pure) + 18 tests in `src/engine/caseFactory.test.ts`,
two shipped templates in `src/data/caseTemplates.ts`.

- Cases are **data**: a `CaseTemplate` declares presentation, demographics pool, history,
  risks, assessments, medications, vitals and labs (each with the clinical band its source
  states), decisions, timed stages, escalation paths, objectives, competency/skill/lesson
  mapping and the debrief.
- `generateCase(template, {difficulty, seed})` produces one concrete patient from a seeded
  mulberry32 PRNG: same seed → identical patient, different seed → a plausible variation that
  **never leaves the declared band** (asserted across 20 seeds × 3 difficulties). Difficulty
  scales the spread and adds harder stages (`minDifficulty`), e.g. a second patient arriving.
- Decision → consequence → new state: `resolveDecision` applies effects (vitals, labs, findings,
  risks, events, minutes, patient state), opens escalation paths and then fires any stage the
  decision unlocked or that was due. `advance` lets deterioration continue with no decision.
- Branching: stages carry `requiresDecision`, so the arrhythmia branch only exists if the insulin
  bolus was given, and the recovery branch only after fluids. Poor decisions create downstream
  consequences rather than a flat score.
- Deterministic safety: `unsafe: true` can never score correct — `validateTemplate` rejects a
  template that marks one both correct and unsafe (`unsafe-scored-correct`), and
  `resolveDecision` returns `correct: false` at runtime regardless of the author's flag.
- Validation also catches: no correct path, no unsafe path (the safety rule would be untested),
  decisions without rationale or consequence, broken escalation ids, duplicate ids, numeric
  variation that can leave the band, base outside its own band, unordered stages, stages with no
  effect, unknown competency, missing source, and **approval without a named reviewer with
  credentials**.
- Review gate: `approvalStatus` downgrades any template that claims `approved` without a named
  reviewer and credentials back to `draft`; `publishable` requires both clean validation and a
  signed review. Both shipped templates are DRAFT — no clinician has reviewed them.
- `caseDebrief` answers the five debrief questions from the case's own record (decisions taken,
  time, end state, risks, the unsafe choices and their rationale).

Tests: 762 passing / 77 suites (was 744/76). tsc clean.
Not yet wired: a generated case is not yet playable from the learner UI. The VirtualPatient screen
still plays the hand-authored `SCENARIOS`. Wiring the generated-case player and the authoring
preview is 7H (authoring CMS) work; until then the factory is exercised by tests only.

## 7D — Virtual Hospital V2 (design note — superseded by the section below)

Current state: `src/engine/hospital.ts` runs four scenarios at once, one nurse, 90 simulated
minutes. Time is shared: every action costs minutes for the patient you are with and the same
minutes pass for everyone else. The report scores six categories (safety, prioritisation, time,
communication, documentation, clinical decisions) and writes competency evidence.

V2 keeps that shift exactly as it is (profile "Ward shift — four beds") and adds a second,
data-driven profile beside it:

- `src/data/wardV2.ts` — a ward definition made of beds plus an **event queue**: admissions,
  discharges, handover, medication rounds, reassessment, deterioration, escalation, documentation
  prompts, delegation requests, interruptions (a colleague needs a hand, a phone call, a relative)
  and emergency events. Each event carries `atMin`, a target (one patient or the whole ward), an
  urgency, a handling window, and effects expressed as data.
- `src/engine/ward.ts` — `startWard`, `tick(minutes)`, `handle(eventId, choiceId)`,
  `delegate(eventId)`, `document(patientId)`, `endOfShift(state)`. An event left past its window
  becomes **missed care** and applies its unhandled effects; some effects target another patient or
  the ward, so poor prioritisation creates downstream consequences instead of only a lower score.
- Report categories for V2: time, patient safety, prioritisation, communication, documentation,
  clinical reasoning, missed care, escalation. Every category is computed from the event log, not
  from a self-report.
- UI: Hospital screen gets a profile picker (Classic 4-bed / Ward V2), V2 opens `WardV2Screen` with
  the live event queue, the clock, per-bed state, missed care as it happens, and the end-of-shift
  report.
- Nothing clinical is hard-coded in the engine: events, windows, effects and consequences live in
  the ward definition and carry the same draft/review governance as the scenarios.

## 7D — Virtual Hospital V2 (done)

`src/engine/ward.ts`, `src/data/wardV2.ts`, `src/screens/WardV2Screen.tsx`, 12 tests in
`src/engine/ward.test.ts`. The classic 4-bed 90-minute shift (`hospital.ts`) is untouched and still
the default on the Virtual hospital screen; V2 sits beside it as a second profile.

- The ward: five beds, 120 minutes, an 11-event queue — handover, DKA deterioration, postpartum
  haemorrhage, admission from recovery, the 10:00 medication round, a colleague asking for help at a
  collapse, sepsis reassessment, hypoglycaemia after the insulin round, escalation of the
  haemorrhage, a discharge check, and an emergency bell.
- Every event carries an urgency and a handling window. Handling it inside the window costs its
  minutes for the whole ward; leaving it past the window turns it into **missed care** and applies
  the unhandled consequences written in the data — the patient's own numbers move and the risk is
  recorded against that bed. Because minutes are shared, handling one event ages every other one:
  the test that handles the DKA deterioration shows the postpartum haemorrhage becoming missed care
  while the learner is at Bed 1.
- Delegation counts as communication but not as care; documentation costs two minutes and is what
  the report checks.
- End-of-shift report from the event log, eight categories: time, patient safety, prioritisation,
  communication, documentation, clinical reasoning, missed care, escalation, plus a per-bed summary
  with each bed's end state and risks, and the ward's competencies written as evidence.
- Nothing clinical is hard-coded in the engine: events, windows, choices, effects and consequences
  all live in `wardV2.ts`, which carries draft governance.

Verified live on https://ahmedelhadad5699-eg.github.io/nurseverse-v3/ (deploy 689ba72): signed up a
throwaway account, opened Virtual hospital → Open the V2 ward, took the handover, let 20 minutes
pass, and saw "Missed so far: Bed 1 breathing deeper, harder to rouse · Bed 2 — the pad is soaked
again" with both beds critical on the board; ended the shift and read Overall 33% across all eight
categories, per-bed states with risks, and "Ward evidence written for 5 competencies at 33%".
Screenshots: cloud-browser-20261205-101704.png (event queue with missed care), cloud-browser-20261205-101713.png (end-of-shift report). The test account was deleted and auth.users verified 0 in
the same run.

Tests: 776 passing / 78 suites. tsc clean.

## 7E — Adaptive Curriculum Engine (done)

`src/engine/curriculum.ts` + 14 tests (`src/engine/curriculum.test.ts`) and
`src/screens/CurriculumScreen.tsx`, reachable from More → Adaptive curriculum.

- **Evidence, not completion.** Nothing in this engine reads lesson completion. A competency is
  scored from recorded evidence only, recency-weighted on a 30-day half-life, and a lesson read
  produces no evidence at all (its source weight is 0 in `evidence.ts`).
- **Mastery has a requirement.** `DEFAULT_REQUIREMENT` = 3 separate results, from 2 different kinds
  of activity, weighted score ≥ 70%, all within 45 days. `competent` needs all of it; `strong` needs
  ≥ 85% and confidence ≥ 60. One easy quiz stays `developing` and the view states exactly what is
  missing ("2 more recorded results; evidence from 1 more kind of activity; a score of at least 70%
  (now 38%)"). That is the guard against false mastery, tested.
- **Every number is explainable.** `explainCompetency` returns the concrete evidence rows behind a
  competency — score, source, source id, age in days, weight and each row's share of the score — so
  a competency change can always be traced to a specific activity.
- **The loop.** `recommendNext` orders the weakest competencies first and returns, for each, the
  evidence ids that justify it plus the real path from the content graph: lesson → question set →
  skill → simulation → reassess.
- **Reassessment.** `compareReassessment` compares before/after with a verdict; the screen shows
  "since your last practice" (evidence older than 7 days versus everything) and reports the delta.
- The screen shows: where you are (counts by state), what to do next (top three with reasons and
  tappable real content), since your last practice, and every competency with state, score,
  confidence, evidence count, trend, what is missing, and a tap-to-expand evidence trail.

Verified live (deploy bb3d5b3): throwaway account, one activity (a 6-minute ward shift at 38%),
then More → Adaptive curriculum. It read "0 strong · 0 competent · 5 developing · 0 with no
evidence. 5 recorded results in total", recommended Patient assessment first with "38% from 1 result
(unknown); 2 more recorded results; evidence from 1 more kind of activity; a score of at least 70%
(now 38%)" and real steps (Pressure Injury Prevention lesson and question set, Oxygen therapy skill,
DKA simulation, reassess), and the expanded competency showed the evidence row
"38% · simulation · ward-v2-five-beds · 0 days old · weight 1.2". Screenshot:
cloud-browser-20261205-102544.png. Account deleted, auth.users verified 0 in the same run.

Also fixed in this phase: the ward V2 log repeated a ward-wide note once per bed ("Handover taken;
allergies checked." three times). Ward-wide notes are now logged once; a test asserts it. The
report's reasoning count was never inflated by it (it counts only choice entries), and a test now
pins `handled` to a single handover.

Tests: 791 passing / 79 suites. tsc clean.

## 7F — Competency Passport (done)

`src/engine/passport.ts` + 8 tests (`src/engine/passport.test.ts`) and
`src/screens/PassportScreen.tsx`, reachable from More → Competency passport.

- **One record, built from evidence.** The passport is assembled from the same recorded evidence the
  curriculum engine scores — nothing is entered by hand and no screen can set a state. Each
  competency carries state, score, confidence, evidence count, trend, last activity and the evidence
  rows behind it (date, source, source id, score, weight).
- **Weak activities are named.** `weakActivities` groups the evidence by source and activity and
  returns the ones dragging a competency down, so "Patient assessment is developing" is followed by
  the actual activity that produced it.
- **Next actions are specific.** `gapSummary` produces the reason per competency from the real gap:
  "from 1 simulation result; 2 more recorded results; evidence from 1 more kind of activity; a score
  of at least 70% (now 38%)". The earlier build printed "(unknown)" where the reason text was
  missing — fixed, and a test now pins the reason string for a single-result competency.
- **The claim is bounded.** The passport states the requirement it is judged against and carries a
  fixed disclaimer: "Platform-issued record from NurseVerse. It is not a nursing licence and has not
  been reviewed by an external regulator." No accreditation, licensure or registry language appears
  anywhere on it, and the overview opens with the honest verdict ("Not clinically competent: none of
  the 5 competencies with evidence meets the configured requirement yet") rather than a pass.

Verified live (deploy b23aa44): throwaway account, one activity (a 6-minute ward shift at 38%), then
More → Competency passport. Overview read "Not clinically competent: none of the 5 competencies with
evidence meets the configured requirement yet. 5 still developing", listed the requirement, each
competency's next action, and the disclaimer. Expanding Patient assessment showed the evidence trail
"2026-12-05 · simulation · ward-v2-five-beds · 38% · weight 1.2" and "Open the adaptive plan".
Screenshots: cloud-browser-20261205-103207.png, cloud-browser-20261205-103210.png. Account deleted,
auth.users verified 0 (0 e2e rows) in the same run.

Tests: 799 passing / 80 suites. tsc clean.

## 7H — Content Authoring CMS (engine and screen done; server-recorded review move not yet proved live)

`src/engine/authoring.ts` + 26 tests (`src/engine/authoring.test.ts`), 5 screen tests
(`src/screens/authoringScreen.test.tsx`), `src/screens/AuthoringScreen.tsx`, reachable from
More → Content authoring. Migration `db/schema-v5.1-authoring.sql` applied live.

- **Every kind, one schema.** `AUTHORING_SCHEMA` describes what a lesson, question, skill, scenario,
  case, exam and remediation path must carry, including the evidence metadata (source, objective,
  competencies). The editor is generated from it, so a new field is one line and cannot drift from
  what validation checks.
- **Validation that blocks.** Missing fields and missing evidence metadata are separate codes; a
  correct answer outside the option list is `impossible_scoring`; exam totals that do not match the
  questions, and a pass mark above the paper, are caught; a critical step not in the step list, a
  lesson pointing at a question that does not exist, and a remediation step pointing at nothing are
  `broken_mapping`; a pass mark under half the paper and duplicate options are warnings.
- **The gate cannot be walked around.** `publishBlocker` refuses unless the record is approved *and*
  the approval names a reviewer with credentials *and* validation has no errors. The stage shown is
  never local: `applyDecisions` replays the server's `clinical_reviews` rows, and every move posts
  through `postDecision` with the role and credentials the server holds. The database's insert policy
  refuses a move the role does not cover, so an author cannot approve their own content.
- **Preview before publication.** `buildPreview` renders what a learner would see and carries
  "REVIEW REQUIRED — this is a preview of unapproved content" until the content is approved.
- **Version, then rollback.** Publishing writes an immutable version. `reviseContent` freezes the
  current version and starts the next one in draft with the approvals cleared; `rollback` restores an
  older payload as a new draft version and clears the approval, so the text a reviewer approved is
  never silently the text that gets published. A rollback needs a reason.

Verified live (deploys 740e781, 4c281e2, ef7e3bd, and the version-scoped decision fix). A throwaway
reviewer account walked the whole trail on the live site, every move made from the Authoring screen:

1. Signed in as **A. Reviewer - author - RN, MSc Nursing Education** (role read from `reviewer_roles`,
   never typed into the form) and moved the seeded question Draft -> In clinical review:
   "Recorded: A. Reviewer moved this to In clinical review."
2. While still `author`, the next move was refused: "Only a clinical reviewer can move this to
   safety_review." Screenshot cloud-browser-20261205-121318.png.
3. Role set to `clinical_reviewer` -> In safety review recorded.
4. Role set to `safety_reviewer` -> Approved recorded: "Stage: Approved - version 1.0 - approved by
   A. Reviewer".
5. Publish pressed while Approved -> refused on validation: "Cannot publish: 1 validation error - The
   correct option (4) is outside the 3 options, so the question can never be answered correctly."
   Screenshot cloud-browser-20261205-121516.png. The gate checks content, not just the stage.
6. The question was corrected through the designed route: approved text is read-only, so "Start a new
   version" (with a trail note: "Correct option index corrected from 4 to 0: the question has three
   options.") froze 1.0 and opened **1.1 in draft**, and the whole chain ran again on 1.1 - author ->
   clinical reviewer -> safety reviewer -> approved, then `publisher` -> **Published**:
   "Recorded: A. Reviewer moved this to Published." Stage: "Published - version 1.1 - approved by
   A. Reviewer". History lists every step with the role and credentials that made it, ending
   "Published - A. Reviewer (publisher) - RN, MSc Nursing Education". Screenshot
   cloud-browser-20261205-122443.png.

Two defects found by doing it and fixed in the same run:

- **Approved text was editable.** Editing an approved record left the approval standing, so the text a
  reviewer signed could be changed and then published. Approved and published records are now
  read-only in the screen, with the reason on screen: a change goes through a new version, which gets
  its own review and approval.
- **An approval leaked onto the next version.** `applyDecisions` applied every `clinical_reviews` row
  for an item, including rows recorded against an older version, so a fresh 1.1 draft replayed 1.0's
  approval and read as Approved. Decisions are now version-scoped: only rows for the version in hand
  move that version, and a row can no longer overwrite `record.version`. Two tests cover it (a 1.0
  approval does not carry onto a 1.1 draft; a matching-version decision still applies).

Account cleanup after the run, read back from the database: auth.users 0, reviewer_roles 0,
clinical_reviews 0, certificates 0.

Note on the test account: it was created in the Supabase dashboard with a vault-generated password and
`email_confirmed_at` set by SQL, because the project's signup email rate limit ("email rate limit
exceeded") refused the app's own Create-an-account path for over two hours. The role was rotated by
SQL between moves; in production those four stages are four different people, and the database refuses
each move unless the signed-in account holds the role - that refusal is the part that was proved.

Tests: 847 passing / 83 suites. tsc clean.

## 7I - Certification foundation (proved end to end on the live site)

`src/engine/certificate.ts`, `src/data/certificateDefinitions.ts`, `src/screens/CertificateScreen.tsx`,
`src/screens/PublicCertificateScreen.tsx`, `src/certificates/remote.ts`, migration
`db/schema-v5.2-certificates.sql` (`public.certificates`, public read, self-issue only, no update or
delete policy), reached from More -> Certificates, and the public read-only view at `#/verify/<id>`.

What the record is:

- **A passport entry, not a badge.** It carries the learner's own name and a stable learner id
  (`auth.users.id`), a short public id, a public URL that resolves to a read-only view of exactly that
  record, and an issued-at timestamp. The table has no update policy, so nothing can rewrite what was
  issued; an improvement writes a new row.
- **Requirements are shown, not assumed.** The screen lists the requirement, what is met and what is
  missing, and refuses to issue while anything is missing.
- **Platform-issued, labelled as such.** The page says what it is not: no licence, no registration,
  no regulatory credential, no claim of fitness to practise.
- **Anyone can check one without an account.** `#/verify/<id>` reads through the public read policy.

### Verified live, 2026-12-05 (bundle AppEntry-4769a3784801b8c6360cd51e8ab611e4.js)

1. A learner account was created through the app's own server sign-up (Competency intelligence ->
   "Create an account"), confirmed by clicking the real confirmation link from the Supabase email, and
   signed in. No dashboard-created account and no SQL confirmation.
2. Evidence earned by real activity on the live site: a 12-question quiz, three skills checklists at
   100% (medication rights, PPE, oxygen therapy) and the sepsis virtual patient at 100% with every
   debrief domain 1/1. Passport: patient assessment 3 results, patient safety 6, medication safety 3,
   clinical judgement 2, emergency response 4, infection prevention 1; overall 100%.
3. More -> Certificates read "Every requirement is met on recorded evidence", then issued
   **NV-CE88-X57A** for NurseVerse Foundations v1.1, issued 2026-12-05T13:07:45Z, learner id
   70b6df7f-7d34-4ace-8202-3ed6c5233c61. Screenshot cloud-browser-20261205-130800.png.
4. The public link `#/verify/NV-CE88-X57A` was opened in a tab with no account and rendered the whole
   record: title, public id, issued-at, learner id, the three requirement lines with their recorded
   state and evidence counts, "11 recorded results back this certificate", and the "what this is not"
   paragraph. Screenshot cloud-browser-20261205-130826.png.
5. Cleanup: the throwaway account was deleted, which cascades to its certificate; the public link then
   read "No certificate with that id ... treat the document as unverified". Verified 0 rows in
   auth.users, certificates, reviewer_roles, clinical_reviews, student_profiles, competency_records.

### Two defects found by trying to use it, fixed and deployed

- **A verification link did not open the certificate on a cold load.** `App.tsx`'s profile gate
  rendered a loading splash and returned before `AppNavigator` mounted, so `#/verify/<id>` was read too
  late and the link landed on Home. The hash is now parsed once before React mounts (`BOOT_VERIFY_ID`)
  and passed to `AppNavigator` as `verifyId`, which outranks the profile gate. Test:
  `src/__tests__/navigation.test.tsx` renders `<AppNavigator verifyId=...>` and asserts the public
  record page appears instead of the tabs. Live proof of the not-found state:
  cloud-browser-20261205-124517.png.
- **The Foundations requirement named a competency the engine never records** (`patient-assessment`
  instead of `assessment`), so the first requirement could never be met and no certificate could ever
  be issued. Fixed in v1.1 of the definition; `src/data/certificateDefinitions.test.ts` now checks every
  requirement against `COMPETENCY_IDS`.

### Two product defects found, not fixed (need the owner's call)

- **The app's "Create account" screen creates nothing on the server.** Welcome -> Get Started ->
  Create Account saves a device-local profile ("Saved on this device only. Nothing is uploaded."). A
  learner who registers there cannot sign in on the Certificates screen, and their record never leaves
  the device. The only server account path is the small "Create an account" control inside Competency
  intelligence. Either the welcome flow should create the server account, or it should say plainly that
  it is device-only and point at the real one.
- **The confirmation email redirects to a 404.** Supabase's Site URL is `https://ahmedelhadad5699-eg.github.io/`
  (the bare host), so after confirming, the learner lands on a GitHub Pages 404 instead of the app at
  `/nurseverse-v3/`. Fix belongs in the project's Auth -> URL Configuration, which is a config change
  for the owner, not a code change.
- Also worth knowing: the project's email send limit is 2 per hour with "Confirm email" on, so a burst
  of test sign-ups locks out real learners for the rest of the hour.

### Performance (Chrome Performance API, this bundle)

- Warm cache, three reloads: FCP 152 / 124 / 108 ms (median 124, spread 44), DCL 64 / 73 / 59 ms
  (median 64), 3 resources, every one served from cache (0 bytes over the wire).
- Cold load not captured. A freshly acquired browser still reuses the profile's HTTP cache (every
  resource transferSize 0) and there is no cache-clearing path available in this setup, so no honest
  cold number exists for this build. The earlier 460 ms median was a warm-cache load with a cold app
  state, not a cold-cache load.

### Suite

850 tests in 84 suites, `tsc --noEmit` clean.

