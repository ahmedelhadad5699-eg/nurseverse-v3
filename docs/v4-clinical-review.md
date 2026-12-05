# Clinical content needing review

Everything below is new clinical text written during the V4 build. It is additive: no existing lesson, quiz, or number was changed. All of it is flagged in the app as DRAFT until a clinician signs it off. Instinct is not a clinician and does not present any of it as approved.

## 1. Skills lab checklists (highest priority)

`src/data/skills.ts` — four procedures, each a full checklist:

- Hand hygiene (WHO 5 moments) — 8 steps, 4 critical
- Medication administration: the rights — 10 steps, 7 critical
- PPE: donning and doffing — 10 steps, 7 critical
- Oxygen therapy: set up and safety — 9 steps, 6 critical

Per step: English label, Arabic label, reason, critical flag. Per skill: equipment, documentation, common mistakes, warnings, source note. Review for: correct step order, which steps are truly critical (a missed critical step fails the learner), local policy differences, and the Arabic wording.

## 2. Virtual patient: DKA scenario

`src/data/virtualPatients.ts`. Built from the numbers already in the DKA lesson (glucose, pH, bicarbonate, potassium, ketones). Actions, effects, and the eight debrief score categories are new. Review for: the safe action set, the effect magnitudes, whether anything in the debrief teaches a wrong priority, and the "not given" handling for unstated vitals.

## 3. Exam engine question metadata

`src/engine/examEngine.ts`. No new questions were written: it reuses existing quiz questions. New is the metadata layer: mode definitions, adaptive weighting, and the calc grader tolerance. Review for: whether adaptive weighting can push a learner into material they are not ready for, and whether the calc grader accepts answers a clinician would mark wrong.

## 4. Competency model

`src/engine/competency.ts`. Eight competencies, tag aliases, a keyword heuristic, and mastery = 40% coverage + 60% accuracy. Review for: the competency set (does it match how your school or hospital frames competency?), the alias lists (mis-tagged questions distort mastery), and the mastery formula.

## 5. AI tutor guardrails

`src/ai/*`. The tutor answers only from retrieved lesson passages and cites them. With no provider key it returns the retrieved passages instead of an answer. Review for: the refusal and disclaimer wording, the agent routing labels (nine specialist profiles), and whether citations are enough for a learner to verify an answer.

## 6. New lesson sections

Any lesson section added during V4 carries "DRAFT — needs clinician review" in the lesson body. The list is in `docs/coverage-audit.md`.
