# Competency validation (Phase 6.5)

What the numbers mean, where they come from, and what they refuse to do. The
regression tests for every rule here live in `src/engine/competencyValidation.test.ts`.

## Sources and weights

| source | weight | why |
| --- | --- | --- |
| exam | 1 | a scored, timed assessment |
| question | 1 | a single scored question |
| skill | 1.5 | a checklist run with safety-critical steps |
| simulation | 1.5 | a scored scenario with timing and consequences |
| hospital | 2 | a full shift with competing priorities |
| lesson | 0 | reading is exposure, not evidence |

`lesson` is the important one: forty lessons read at 100% still produce mastery 0,
`scoredCount` 0 and confidence `none`. The state says so in its own reasons
("exposure only, it does not raise mastery"), so the screen never implies that
reading has been assessed.

## The formula

- Each record is normalised to 0..1; values above 1 are read as percentages.
- Recency: `weight = 0.5 ^ (daysOld / 30)`. A month-old result counts half, three
  months old about 12%.
- Mastery = weighted mean of the scored records: `sum(score × sourceWeight ×
  recency) / sum(sourceWeight × recency)`, rounded to a percentage.
- Confidence comes from the amount of scored evidence: `none` with no scored
  record, `low` under 1.5 total weight, `medium` from 1.5, `high` from 4.
- Trend compares the newer half of the scored records with the older half.
- A competency with no scored evidence is *unproven*, not "0% mastered". The
  dashboard counts them separately so a fresh profile does not look like a
  failing learner.

## Explainability

`stateFor` returns reasons: the counted results, the last source and score, how
much of the score came from each source, and the note attached to the newest
record. `explainChange(before, after)` produces the one-line explanation shown
after a new result ("mastery moved from X% to Y% on <source> ..."). Every change
in a number is therefore traceable to a named record, and a change with no new
record cannot happen: mastery is a pure function of the stored records and the
current date.

## What the audit changed

Nothing in the formulas. The audit's job was to prove the invariants, and the
regression file now locks them: lessons never move mastery, each scored source
contributes on its own, the same evidence always yields the same number, old
evidence fades but stays counted, and unproven is distinct from zero.

## Known limits

- Weights are a product decision, not a clinical measurement. They are documented
  here so a reviewer can challenge them.
- Mastery is not a certification. Nothing in the app awards a competency
  credential; that waits on clinical review and an instructor mode.
