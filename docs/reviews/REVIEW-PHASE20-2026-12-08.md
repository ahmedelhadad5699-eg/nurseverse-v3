# Phase 20 Review — 2026-12-08 (question depth + 9th sim + enrichment delivery fix)

Owner directive: comprehensive development, raise the evaluation as
fast as honestly possible, standing approval, free only, zero fake
data/dead buttons/Q-A changes, identity navy `#04101F` / cyan
`#00E5FF` locked, EN first / AR underneath, no invented doses.
Built additively on the uncommitted Phase 19 working tree.
**NOT published** (another agent is publishing Phase 19; `dist/` and
audio untouched by this phase).

## Built (local, verified)

- **Per-option rationales + vignettes, sample depth**
  (`src/data/questionDepth/`): every question of
  `quiz-NV-L14-025` (Opioid Overdose) and `quiz-NV-L08-037`
  (Hypoglycaemia) — 24 questions — now has a short fictional
  clinical vignette (shown above the question, labelled fictional)
  and a bilingual rationale for **each** option (96 rationales),
  rendered in `QuizRunnerScreen` after checking under "WHY EACH
  OPTION? / لماذا كل اختيار؟" with ✓/✗ per option and a draft /
  pending-clinician-review note. Overlay keyed by existing question
  id: no question text, option or correct answer changed; no doses
  stated (test-enforced). Optional `vignette/vignetteAr/
  optionRationales` fields added to `QuizQuestion` for future
  content; misaligned rationale counts are refused by
  `questionDepthFor`. Coverage is a sample — the other ~8,600
  questions still have the single overall explanation; scaling this
  overlay set-by-set is the continuing content lever.
- **9th simulation: Opioid Overdose** (`opioidScenario/Engine`,
  `OpioidSimScreen` in the existing CodeBlueSim picker, flag
  `opioidSimulation`): ABCDE + call for help, airway/suction,
  bag-valve ventilation with oxygen first, naloxone per local
  protocol titrated to adequate breathing (not full wakefulness),
  reassessment, SBAR escalation, continued observation for
  recurrence (naloxone can wear off first), cause review /
  harm-reduction / referral, handover; traps: sedative, leave
  alone, immediate discharge. Dose-free. Results in progress +
  analytics (now 9 rows).
- **Enrichment delivery fix (real bug found):** the enrichment
  overlay (Phase 13 completeness + Phase 14/15/19 deepening) was
  merged only in `catalog.ts` (`ALL_LESSONS`, tests/search), while
  the lesson screen reads through the content repository — native
  chunk loaders and web JSON chunks — which never applied it. So
  deepening sections did not reach learners in the lesson view.
  New shared `src/data/enrichment/apply.ts` (fill-only scalars,
  title-deduplicated section append, idempotent) is now used by
  `catalog.ts`, the native loaders (`src/content/loaders.ts`) and,
  through those loaders, the web chunk generator
  (`scripts/gen-content-json.gen.ts`). Deliberately not imported by
  `repository.web`/`repository-core`: the overlay is ~2 MB of text
  and must stay out of the web JS bundle — on web it rides inside
  the per-level content chunks at the next `build:web` (which runs
  the content generator first). Chunks were **not** regenerated in
  this phase to avoid disturbing the in-flight Phase 19 publish.
- **Lesson deepening:** next 12 shortest merged lessons
  (374–379 EN words: NV-L09-019, NV-L10-023, NV-L06-020,
  NV-L06-036, NV-L07-031, NV-L08-030, NV-L09-029, NV-L06-011,
  NV-L06-033, NV-L08-018, NV-L05-029, NV-L10-033 — including
  high-alert medicines, chemotherapy handling, hyperkalaemia, AKI,
  controlled drugs, neonatal sepsis) each gain a bilingual draft
  section; merged floor now 379 EN words, each deepened lesson
  5+ sections / >500 EN words.
- **Performance:** `freezeOnBlur: true` on tab + stack navigators
  (blurred screens stop re-rendering timers/animations on phones).
  Bundle splitting / lazy screens deliberately **not** attempted
  in this phase: there are no dynamic imports in the app today, a
  previous `lazyScreen` was removed from the working tree, the
  publish pipeline ships a single ~8.49 MB bundle in batches, and
  verifying a new chunk shape requires a web build — which would
  touch `dist/` during the Phase 19 publish. Measured contributors
  for the next attempt: `catalog-index.ts` ~885 KB source (needed
  for lists/search), screens ~1.5 MB source, enrichment ~2.1 MB
  source (correctly kept out of the web bundle). Next tech lever
  remains a build-verified lazy-screen split in its own task.

## Verification

- `tsc --noEmit` clean.
- Full jest: **176 suites, 1,619 tests; 1,618 passing.** The one
  failure is the pre-existing `phase3Screens` Challenges test
  timing out under parallel load — identical on the untouched
  Phase 19 baseline run, and it passes when run alone (5/5).
  New suites: questionDepth (3), opioid engine (11), opioid screen
  (1), phase20 deepening (4), enrichment apply (3). Analytics
  scenario-count assertions updated 8 → 9 for the real 9th sim.
- No web build run (would touch `dist/`); no gh-pages, audio or
  chunk regeneration. Identity tokens only; EN first / AR
  underneath; no fake data, dead buttons, Q/A changes or invented
  doses (dose-pattern tests on new content).

## Council re-evaluation (honest, built-not-live)

Content ~7.8 (rationales/vignettes sample + deepening now actually
delivered to the lesson view), Design ~8.0, Pedagogy ~8.3,
Tech ~8.8, Community ~2.3, Monetization ~3, Global ~6.5 →
overall **~6.3/10 built, still 6.1 live** until Phase 19 + 20 are
published and verified live. The ceiling is unchanged: human
clinical review, real users, Supabase ownership + SQL applied,
verified login, and a payment decision. No fake users, reviews,
payments or scores were created. Next levers: scale per-option
rationales set-by-set, build-verified bundle splitting, publish
19+20 with regenerated content chunks and verify live.
