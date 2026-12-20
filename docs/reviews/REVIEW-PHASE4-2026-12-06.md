# Review — Phase 4 (2026-12-06)

Owner order: council does all the work, reports only, notify at
completion. Scope: Level 4 + Level 5 content depth, commerce/CPD
foundations without fake payment (goals 3/8/12), global-market
pathway depth (goal 7), community/competitions sync readiness,
Supabase owner-migration path. Identity locked navy `#04101F` /
cyan `#00E5FF`; zero fake data; zero dead buttons; free only.

## What was built

### Content depth — Levels 4 and 5 to Phase 1/2/3 parity
- Level 4 (42 lessons, 504 questions): bedside scenarios in ≥3
  sections 34/42 → 42/42 (scenario sections 135 → 162, 68 new
  tied-in scenarios EN first AR underneath); average English depth
  333 → 439 words/lesson. Four pre-existing clinical errors corrected
  in lesson bodies: abdominal examination order (auscultation before
  percussion/palpation, NV-L04-003/042), peripheral vs central facial
  palsy forehead involvement (NV-L04-014), rising not falling early
  warning score (NV-L04-019). No question/option/correct answer
  changed. Gemini reviewed the ten highest-risk items; one Arabic
  mistranslation (consolidation) fixed. Honest gap: 22/504 English
  and 25 Arabic rationales remain below the Level 3 rationale floor
  (quiz bank file was out of this worker's scope).
- Level 5 (44 lessons, 528 questions): scenarios in ≥3 sections
  41/44 → 44/44 (one new tied-in scenario per lesson); depth
  326 → 401 average English words; 40 shortest rationales deepened
  EN+AR (shortest now 45 English chars). No stem/option/answer
  changed. Gemini reviewed ten highest-risk scenarios clean; Groq
  (8) and Cohere (4) reviewed the rest; accepted fixes recorded in
  the phase-4 test header. Authored sources gen/content/l05-*.mjs.
- Content remains machine/council-reviewed only, NOT human/clinically
  reviewed; no approval claimed anywhere.

### Commerce / CPD foundations (goals 3/8/12) — no fake payment
- Supplies catalog: 24 generic product types in 8 categories
  (3 each), EN+AR names/descriptions/units, no invented brands,
  ratings or reviews; every price reference/not-for-sale until Ahmed
  approves real commerce; no checkout.
- Premium tier defined from the 14-goal roadmap with honest
  per-feature status; existing learning stays free forever (no
  retroactive paywall); `premiumCheckout` stays false; gating
  answers "not available yet", never a dead checkout.
- CPD self-tracking model: hours computed from real on-device
  activity (completed lessons' catalog durations + recorded quiz
  attempts, labelled estimates), persisted ledger; UI states
  self-tracked, NOT accredited — accreditation needs a licensed
  partner and the `cpdCme` flag stays off.

### Global-market pathway (goal 7)
- Diagnostic now generates a structured multi-week study plan from
  the learner's real weakness categories (length by score), every
  task pointing at a real lesson ID (missed-question lessons first),
  progress + re-test date persisted on-device.
- Gulf tracks SCFHS/DHA/DOH as informational-only orientation,
  EN first AR underneath; no invented fees/dates/pass marks/rates —
  changeable facts say "check the official regulator"; no job,
  immigration, licensing or pass guarantees anywhere in copy.

### Community/competitions sync readiness (goals 5/6)
- Audit found the honest gap: no Supabase client wiring existed at
  all. Phase 4 built it: `src/community/remote.ts` and
  `src/competitions/remote.ts` typed clients for the v5.4 tables,
  local-first, every failure returns an honest reason
  (backend-unavailable / signed-out) without throwing into UI,
  faking success, or touching local data. Forum/competitions attempt
  sync when signed in and backend is on; copy updated to state the
  conditional behavior accurately — multi-user sync is still NOT
  live until Ahmed applies db/schema-v5.4.
- Fixed `src/certificates/remote.ts` missing config fallback (same
  bug class previously fixed in reviews/remote.ts).
- Known small gap: `src/reviews/remote.ts` decision type lacks
  'restore' from v5.1; owner publish/reject unaffected.

### Supabase owner migration
- `docs/SUPABASE-MIGRATION-TO-OWNER.md`: non-programmer step-by-step
  to check whether project `tqdoaoubsiidslemwnpf` is Ahmed's, create
  his own free project if not, apply the 16 db/ schema files in
  order (idempotent; qa-* excluded), seed the six real community
  groups, grant himself `owner` in reviewer_roles, repoint the two
  config lines in src/backend/config.ts, verify in 5 steps, rollback
  notes, what does/does not migrate. Arabic summary included. No
  accounts created for him; secret keys never leave his dashboard.

## Verification
- `tsc --noEmit`: clean. Jest: 115 suites / 1,113 tests, all green
  (one Phase 3 copy assertion updated for the new honest sync copy).
- Review gates: identity tokens only in new UI, clinical accuracy
  council cross-reviewed as above, no dead buttons/fake data found,
  no keys in code, no guarantees in copy.

## Honest remaining
- Ahmed's manual steps still pending: confirm Supabase ownership or
  create his project; apply v5.3 + v5.4 SQL + group seed; owner
  role; device PIN. Live multi-user sync unproven until then.
- Human clinical review still zero; content not clinically approved.
- Level 4 rationale floor gap (above); levels 6+ scenario/depth
  parity still to verify level by level.
- No real commerce, premium checkout, or CPD accreditation — all
  gated on partners/Ahmed's approval by design.

## Next phase
Level 6+ content parity sweep, live sync acceptance once SQL is
applied, B2B/sponsorship foundations (goal 9) as honest shells,
jobs-board design (goal 14) behind licensed-partner gate.

## Publish record
- main: 96f672b4 + eec57359 + 848c3815 (57 files).
- gh-pages: 22c24244 (entry bundle split AppEntry-p4a..d at module
  boundaries, content chunks, index + .nojekyll). Live index verified
  referencing the Phase 4 parts; site returns HTTP 200 (JS app, no
  extractable text — first open on Ahmed's phone remains his check).
