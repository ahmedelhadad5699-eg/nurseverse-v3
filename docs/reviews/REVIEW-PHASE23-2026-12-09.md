# Phase 23 Review — 2026-12-09 (question depth + thin-case deepening)

**Status: BUILT, NOT published** (coordinator publishes). Content-only
phase on the uncommitted council tree; no UI, identity, navigation,
curriculum numbering or Q/A changes.

## What Phase 23 adds

- **Question depth 96 → 144 questions / 8 → 12 sets.** Next safety sets,
  per-option bilingual rationales + fictional vignettes, zero Q/A
  changes, no invented doses (test-enforced):
  - `quiz-NV-L08-012` Pulmonary Embolism (`pulmonaryEmbolism.ts`)
  - `quiz-NV-L07-031` Hyperkalemia (`hyperkalemia.ts`)
  - `quiz-NV-L10-022` Postpartum Haemorrhage (`postpartumHaemorrhage.ts`)
  - `quiz-NV-L14-040` Blood Transfusion (`bloodTransfusion.ts`)
  - Still only ~1.6% of 8,746 questions — depth is real but narrow;
    scale set-by-set, safety topics first.
- **Thin lesson cases 413 → 0** (Phase 22 counted 415; re-measured 413
  before this phase: vitals <5 in 398, selfCheck <3 in 413, steps <5
  in 183). New `src/data/enrichment/caseDeepening.ts`, applied in
  `apply.ts` so catalog, native loaders and generated web chunks all
  carry it, deriving added elements from each lesson's own content:
  - Missing standard observations added as explicit "Assess and record
    before acting" prompts (736 prompts) — **no fabricated vital
    values** presented as a patient's readings.
  - Closing reassess/document/teach-back step where steps were 4
    (183 lessons).
  - Third self-check from the lesson's own bilingual section key
    points (408 lessons; 5 fall back to the case's own first mistake
    where Arabic key points are unaligned — never half-translated).
  - Idempotent; `lessonCase.test.ts` level table updated to the full
    rollout (all 18 levels, 751 openable = 718 + 33 legacy, counted by
    `lesson.level`). The test bar was **not** weakened — the content
    now meets it. Honest limit: derived elements are shallower than
    the hand-written level 05–12 cases; hand-deepening remains the
    long-term content work, and human clinical review is still zero.
- **Stale test fixed:** `anaphylaxisSimScreen.test.tsx` expected
  "2 of 9 scenarios"; the platform has 10 simulation scenarios
  (Upper GI Bleed added) — assertion updated to the real count.
- Web content chunks regenerated (`bun run content`) so
  `public/content/chunk-*.json` carry the deepened cases.

## Verification (chunked — full suite OOMs in one run)

- `tsc --noEmit` clean.
- All **190 suites / 1,694 tests run in directory chunks: all passing**
  (Phase 22: 187 / 1,669 with 2 failing — both were `lessonCase`,
  now green). One parallel-load flake: `phase3Screens` competitions
  test fails under chunk load, passes alone (5/5) — same flake class
  as Phases 20–21.
- New: `caseDeepening.test.ts` (3) — full bar for all 751, assess
  prompts never invented readings, idempotence.
- `questionDepth.test.ts` coverage updated 96/8 → 144/12; dose-pattern,
  correct-option marking and catalog alignment enforced for all 144.

## Publish notes for the coordinator

- Question-depth overlay rides the JS bundle (+~68 KB for 4 sets);
  deepened cases ride the regenerated content chunks — chunks must be
  re-uploaded this publish (they changed), audio untouched.
- No score change claimed here; content ceiling remains human
  clinical review + question-depth coverage (~1.6%).
