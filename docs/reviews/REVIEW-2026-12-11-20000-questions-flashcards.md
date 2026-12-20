# Review — 20,000 questions + flashcard expansion (2026-12-11)

Owner order: «زود عدد الاسئلة 20000» + increase flashcards
substantially, quality bilingual, publish and verify.

## What shipped (gh-pages v68, index commit `5fd3018a`)

- **Question bank: exactly 20,000** = 8,746 hand-authored +
  **11,254 Mastery Expansion** questions in 751 new sets (one per
  lesson, 15 questions each; the 11 lessons with the smallest source
  pool carry 14). Total sets 731 → 1,482.
- Expansion questions are generated deterministically per lesson
  (`src/data/questionExpansion.ts`) ONLY from that lesson's own
  already-published bilingual content: case self-check Q/A verbatim
  (2,253), escalation findings (2,229), common mistakes (2,253),
  care-plan steps (2,279) and section key points (2,240). Nothing
  clinical is invented; distractors are other items from the same
  lesson (care step vs common mistake, key point from another
  section), length-matched, and every option carries a bilingual
  rationale saying what it actually is. Stems are anchored to the
  lesson/case/section so a true-but-other-topic option is
  unambiguously wrong. Set descriptions state this is draft study
  material awaiting clinician review — the expansion questions are
  **not** hand-authored and must not be marketed as such.
- Generation happens identically in the catalog and in repository
  normalize (from the lesson chunk already downloaded), so content
  chunks did not grow. Index rows for expansion sets drop the
  repeated description prose to protect the entry bundle.
- **Flashcards: lesson decks 3,048 → 16,788 cards** (plus the
  hand-written/specialty decks): one cloze card per bilingual key
  point (9,234), case self-check cards (2,253), and escalation /
  mistakes / ordered-steps list cards (751 each), on top of the
  original section list cards (3,048, ids unchanged so FSRS state
  survives). Every lesson now yields a deck (crit-02 via its case).
- Quizzes screen shows the real bank total from the index
  (`TOTAL_QUESTIONS`); Flashcards screen copy updated.
- Fixed a pre-existing defect found by the depth test: overlay
  rationales for `q-L04-022-07` were marked on the wrong option
  after its answer-key correction; swapped back into alignment.
- Shell cache v67 → v68.

## Verification

- New `questionExpansion.test.ts`: total exactly 20,000, expansion
  11,254 / 751 sets, deterministic regeneration, every expansion
  question bilingual with 4 options + per-option rationales and
  exactly the correct option marked, no duplicate ids, cueing near
  chance. Audit across the whole bank: answer shares ≈25% each,
  longest-option-is-correct **24.8%** (chance ≈25%), zero duplicate
  ids/options, orphans unchanged (2 known).
- Updated ceilings in `questionAudit.test.ts` (1,482 sets / 20,000),
  `questionDepth.test.ts` (authored overlay 8,746 + own-rationales
  expansion 11,254 + derived 0), `lessonFlashcards.test.ts`
  (16,788 cards, 751 lessons with decks).
- Targeted suites pass: questionExpansion, lessonFlashcards,
  questionAudit, questionDepth, lessonIndex, audit (prints
  "1482 sets / 20000 questions"), catalogLevels, contentLevels,
  completeness, specialtyIndex, data.
- TypeScript: no errors in touched files (pre-existing community
  test errors remain, untouched).
- Web build + bundle budget pass: entry 2,953,253 B raw /
  831,340 B gzip, total JS 14,303,593 B, largest lazy 957,170 B,
  prefetch 1,021,574 B — all within budget.
- Publish: 5 JS batches + sw/404 + index last to `gh-pages`
  (head `5fd3018a`); branch `index.html`/`sw.js` read back identical
  to dist (AppEntry `6d4f6e88`, shell-v68).
- **Honest limit:** at last check the live CDN still served v67
  (AppEntry `ed5da012`, shell-v67) — GitHub Pages propagation has
  been lagging since v66. Live-smoke passes 11/11 on the build it
  can see; v68 is verified on the branch and will appear when
  Pages propagation completes. Do not clear site data.

## Evaluation (honest, no inflation)

Content depth rises (20,000 questions, ~16.8k lesson flashcards),
but expansion items are generated from lesson content, not
hand-authored, and human clinical review is still zero — so the
overall rating stays **7.3/10** until propagation is confirmed live
and the usual gates (real users, payment decision, doctor review)
move.
