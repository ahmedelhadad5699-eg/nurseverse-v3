# Lesson template: the seven elements

The owner's bar for a lesson is that it teaches someone to act, not that it
covers a topic. Every lesson in the roll-out carries all seven elements below,
in this order, in English and Arabic.

This is the spec for the L05 pilot. It is written before the content so the
schema, the renderer and the writing all agree.

## The seven elements

1. **Patient scenario with vitals.** A named, specific patient: age, reason for
   care, relevant history, and a full set of observations (temperature, heart
   rate, blood pressure, respiratory rate, oxygen saturation, pain score, and
   whatever else that situation turns on, such as blood glucose or urine
   output). The scenario sets up a decision, not decoration.
2. **Clinical reasoning.** Why this scenario matters and what the nurse is
   weighing: the risk being prevented, the findings that change the plan, and
   the guideline logic behind the decision.
3. **Ordered intervention steps with the numbers.** Numbered steps in the order
   they are done, each carrying the figure that makes it usable: a temperature
   range, a rate, a volume, a time window, an assessment interval. A step with
   no number is a step someone will do differently every shift.
4. **Common mistakes.** What goes wrong in practice, stated plainly, including
   the mistake that looks like good care and is not.
5. **Escalation triggers.** The findings that stop the routine and require
   another person: who to call, how fast, and what to say.
6. **Self-check questions with answers.** Three to five questions a learner can
   answer to test themselves, each with the answer shown after the attempt and
   a one-line reason.
7. **Reference line.** The guideline the lesson is aligned to, named, with
   "aligned to, not certified by" wording. No invented bodies, no claimed
   accreditation.

## Correctness rule

A number goes in only if it can be stated with clinical confidence. Where a
figure depends on local protocol (a unit's transfusion threshold, a sliding
scale, a sepsis pathway), the lesson gives the recognised range and names the
guideline that sets it, and says the local protocol governs. An approximated
dose is worse than no dose.

## Data shape (to implement with the pilot)

`Lesson.caseStudy?: LessonCase`, all fields bilingual:

- `patient` / `patientAr`: one line naming the patient and the situation.
- `vitals`: `{ label, labelAr, value }[]`, values as strings with units.
- `reasoningEn` / `reasoningAr`.
- `steps`: `{ en, ar }[]`, rendered as an ordered list, numbers inside the text.
- `mistakes`: `{ en, ar }[]`.
- `escalate`: `{ en, ar }[]`.
- `selfCheck`: `{ q, qAr, a, aAr }[]`, answer revealed on tap.

Authored in the existing generator sources (`src/data/curriculum-content/gen/content/l05-*.mjs`),
carried through `content-builder.ts`, rendered by `LessonDetailScreen` above the
sections. Sections stay: they carry the teaching prose the key points hang on.

## Test gate

A pilot lesson fails the build unless it has: a scenario with at least five
vitals, at least five ordered steps, at least three mistakes, at least two
escalation triggers, at least three self-check questions each with an answer,
and a reference line. The same gate applies to every level as it is rolled out.

## Roll-out

L05 first (44 lessons), then the remaining levels in order, reported in levels
done. Existing lessons stay visible while the rewrite runs; nothing is hidden
for being thin.
