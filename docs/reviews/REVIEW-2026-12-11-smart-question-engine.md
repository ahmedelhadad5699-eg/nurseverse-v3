# Review — Smart adaptive question engine + question bank expansion (2026-12-11)

Owner orders: «عاوز محرك ذكى للأسئلة» + maximize question count/quality.

## Smart adaptive engine (`src/engine/smartQuestionEngine.ts`)

- Transparent on-device item-response model; no paid AI, no network,
  no invented learner data.
- Ability starts from the learner's real recorded attempts, shrunk
  toward zero when evidence is thin, then updates after every answer.
- Confidence-aware updates: a confident error drops ability more
  (misconception signal); a guessed-correct answer raises it less
  (fragile knowledge is not mastery).
- Item difficulty is estimated only from visible features (level,
  vignette, stem/option complexity, negative stem, question type) and
  is used only to choose the next question — never displayed as a
  certified difficulty or pass prediction.
- Next-question selection in the live quiz session: previously missed
  first, then fragile (guessed-right), then due spaced-review, then
  unseen, then the most informative difficulty near current ability
  (target ~65% success), with a question-type diversity penalty.
- Every pick carries a bilingual reason shown in the runner
  (English first, Arabic underneath), plus the current ability band.
- Quizzes screen gains a Smart Adaptive Engine card recommending the
  next set from real data: due review first, then weakest attempted
  set, then earliest unseen set.

## Question bank: 20,000 → 26,770

- Mastery Expansion rises from 15 to **24 questions per lesson**
  (751 lessons × 24 = 18,024 expansion + 8,746 hand-authored =
  **26,770**), generated only from each lesson's own published
  bilingual content — zero invented clinical facts or doses.
- Two new question types join self-check / escalation / mistakes /
  care steps / key points:
  - **Care-plan sequence**: which ordered care step comes next.
  - **Section identification**: which lesson section teaches a quoted
    key point.
- Round-robin across all seven types (max 4 per type first pass) keeps
  coverage balanced instead of padding with one repeated format.
- Quality audit on the full 26,770 bank: answer-position shares
  24.9–25.1% (chance 25%), longest-option-is-correct **24.4%**
  (near chance, improved from 29.9%), zero duplicate question ids,
  zero duplicate-option questions. Every expansion question is
  bilingual with per-option rationales (test-pinned).
- Honest limit: expansion questions are generated from lesson content,
  not hand-authored, and the whole bank still awaits human clinical
  review; set descriptions say so.

## Verification

- `smartQuestionEngine.test.ts` (6 tests), `questionExpansion.test.ts`,
  `questionAudit.test.ts`, `quizConfidence.test.tsx`: **21/21 passed**.
- Typecheck: no errors in touched files (pre-existing community test
  errors unchanged).
- Publish: cache bump, small batches, index last, live-smoke 11/11
  with the new AppEntry/shell verified live (see final report).
