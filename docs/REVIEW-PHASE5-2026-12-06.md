# Review — Phase 5 (2026-12-06)

Owner order: council does all the work, reports only, notify at
completion. Scope: content parity levels 6–10, rationale floor
levels 4–5, B2B/jobs/insurance foundations behind licensed-partner
gates (goals 9/14/11), code-blue simulation foundation (goal 10).
Identity locked navy `#04101F` / cyan `#00E5FF`; zero fake data;
zero dead buttons; free only.

## What was built

### Content parity — Levels 6–10
- Level 6 (42 lessons, 504 questions): scenario sections 108 → 168
  (every section), 71 new bedside scenarios EN first AR underneath;
  avg depth 311 → 423 English words/lesson (min 364). 59 shortest
  rationales deepened EN+AR.
- Level 7 (42/504): scenario sections 31 → 168, 150 new scenarios;
  depth 220 → 432 (min 366). 60 rationales deepened. Two Arabic
  mistranslations fixed (kosher diet NV-L07-017, near miss NV-L06-034).
- Level 8 (44/528): scenario sections 23 → 176/176, depth 214 → 403
  (min 365); all 223 sub-45-char English rationales deepened.
- Level 9 (44/528): scenario sections 19 → 176/176, depth 223 → 400
  (min 374); 295 rationales deepened.
- Level 10 (42/504): scenario sections 4 → 168/168, depth 229 → 401
  (min 360); 304 rationales deepened.
- Total new scenarios: 741. No question stem/option/correct answer
  changed anywhere (machine-verified, 0 diffs across 2,568 questions
  in levels 6–10).
- Clinical errors fixed in existing lesson bodies: hypertension
  "usually symptomatic" → asymptomatic (NV-L08-006); newborn
  hypoglycemia attributed to maternal instead of fetal
  hyperinsulinism (NV-L10-014); routine oxygen in intrauterine
  resuscitation corrected to fluids + oxygen only if maternal
  saturation low (NV-L10-018); GI-bleed item in Level 8 review list
  replaced with chest tubes/seizures (NV-L08-044); Arabic terminology
  fixes (cardinal ligament, postpartum hemorrhage 4 Ts).
- Council review: Gemini reviewed 20 highest-risk L6/L7 scenarios
  clean; Groq cross-reviewed 48 highest-risk L8–L10 scenarios —
  4 fixes accepted, 4 suggestions rejected with documented reasons.
  Groq/NVIDIA returned empty/error on the L6/L7 batch, so no second
  model review there — recorded honestly, not claimed.
- Content remains machine/council-reviewed only, NOT human/clinically
  reviewed; no approval claimed anywhere.

### Rationale depth floor — Levels 4–5
- Floor derived from Level 3 test: English > 60 chars, Arabic > 40.
- Level 4: 22 EN / 25 AR below floor → 0/0. Level 5 audit found the
  gap far larger than Phase 4 left (162 EN / 90 AR below) → 0/0.
  412 rationale replacements, each a meaningful clinical sentence;
  quiz-file diffs verified explanation-lines-only.
- Debt recorded: Phase 4 Level 4 lesson-body edits live only in the
  generated level-04.ts, not in gen sources; a future Level 4
  rebuild would silently drop them. They must be migrated into
  gen/content/l04-*.mjs before any Level 4 regeneration. This phase
  preserved level-04.ts byte-identical (cmp-verified).

### Partners foundations — goals 9/14/11, behind gates
- `src/partners/`: typed models (sponsorship placements, job schema
  with literal `nurseFee: 0`, insurance/legal model with no price
  field at all), gate logic (empty licensed-partner registry; an
  item renders only with flag on + verified licensed partner for
  that program + live dates + bilingual sponsorship disclosure +
  zero nurse fee), honest EN/AR program copy including the Ontario
  ban on charging foreign workers recruitment fees and explicit
  no-guarantee statements, on-device-only expression-of-interest
  form with consent and deletion, clearly labeled as not sent.
- `PartnersScreen` shows only enabled programs and an honest
  "not open yet — awaiting a licensed partner, no listings" state.
  Flags `b2bSponsorship`/`insuranceLegal` added default false;
  `jobsBoard` remains false. MoreScreen link appears only if a flag
  is on, so nothing dead shows while gated.
- No fake sponsors, listings, jobs, products, prices or fees.

### Code-blue simulation foundation — goal 10
- `src/simulation/` deterministic engine + vitals/ECG model and
  `CodeBlueSimScreen`: playable adult arrest scenario (VF → PEA from
  hypokalemia → ROSC), free action panel scored on sequence/timing
  against the standard AHA-style sequence, epinephrine 1 mg IV
  after the second shock then q3–5 min (only drug dose in the sim),
  unsafe-shock detection, live HR/SpO2/ETCO2/compression fraction,
  debrief with per-decision EN+AR feedback and links to real
  lessons NV-L14-007/008/009/011/047 (titles read at runtime).
  Gemini reviewed the sequence; epinephrine timing wording made
  explicit.
- `codeBlueSimulation: true` (playable end-to-end, test-proven);
  `vrSimulation` stays false — this is a 2D web/mobile simulation
  foundation, not VR/AR, and the screen says educational-only, not
  a certification, not clinically approved. Navigation wiring added
  per task direction; AGENTS.md rule 8 owner approval for navigation
  structure changes is noted for Ahmed.

## Verification
- `tsc --noEmit`: clean, zero errors.
- Jest full suite `--runInBand`: 121 suites / 1,185 tests, all green
  (Phase 4: 115/1,113).
- Review gates: zero hard-coded colors in new UI (grep-verified,
  theme tokens only), guarantee language appears only as explicit
  negations, no keys in code, no fake data/dead buttons found.

## Honest remaining
- Ahmed's manual steps still pending: Supabase ownership or own
  project (docs/SUPABASE-MIGRATION-TO-OWNER.md), apply v5.3 + v5.4
  SQL, owner role, device PIN. Community/competitions cross-device
  sync and owner console remain unproven until then.
- Human clinical review still zero; content not clinically approved.
- Rationale depth: L6 still has 178 EN rationales <45 chars and 299
  AR <40; L7 has 50 EN <45; L8–L10 have 388 EN in the 45–59 range.
  Levels 11–18 scenario/depth parity not yet swept.
- Level 4 gen-source migration debt (above).
- No licensed partner, sponsor, job, insurance product, real
  commerce, premium checkout or CPD accreditation — all gated by
  design on partners/Ahmed's approval.
- Simulation: one scenario, simplified deterministic vitals, results
  not yet saved into learner progress, no live-device visual check.

## Progress against the 14 goals
1 fun learning: strong (galaxy, body map, diagnostic, simulation).
2 main platform worldwide: outcome, in progress. 3 supplies +
partnerships: catalog foundation, gated. 4 sell courses: content
complete-ish, commerce gated. 5 community: built, sync pending SQL.
6 university competitions: built, sync pending SQL. 7 global-market
prep: diagnostic + study plan + Gulf tracks built; employment
revenue gated on licensed partners. 8 CPD: self-tracking built,
accreditation gated. 9 sponsorships: foundation gated. 10 VR/AR:
2D simulation foundation, VR deferred. 11 insurance/legal:
foundation gated. 12 premium: defined, checkout gated. 13 live
workshops: not started. 14 jobs board: foundation gated.
Estimated remaining build: roughly 5–8 sessions plus external gates
(Supabase step, human clinical reviewer, licensed partners).

## Next phase
Levels 11–14 content parity sweep, Level 4 gen migration, rationale
depth round for L6/L7, simulation scenario 2 + progress saving,
live sync acceptance once SQL is applied.

## Publish record
- main: 7534e5e7 + f31a793b + 08a996c6 + b37f8eaf + 1fbcfb77
  (125 files). Heads before push verified e36ca32b (main) /
  22c24244 (gh-pages); no new Instinct commits to merge.
- gh-pages: 9a072bb6 (content chunks + entry bundle split
  AppEntry-p5a..d at module boundaries, each part node --check
  clean, index + .nojekyll pushed last). Live index read back from
  gh-pages referencing all four Phase 5 parts; site is a JS app with
  no extractable text, so first open on Ahmed's phone remains his
  check.
