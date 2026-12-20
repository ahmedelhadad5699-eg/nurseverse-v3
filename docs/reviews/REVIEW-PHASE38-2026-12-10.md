# Phase 38 review — education toward 10 (2026-12-10)

Owner order: «كملوا التعليم 10». No voice creation. Doctor-review gate
not faked.

## What shipped (gh-pages index-last 5570e8b, cache v38)

- **Unified due queue** (`src/engine/dueQueue.ts`): one deterministic,
  explainable queue across questions, flashcards and simulations from
  real recorded progress only. Confident errors (sure+wrong) always
  first, then overdue, fragile-correct, decay, misses, weak sim score.
  Wired into Clinical Coach as "Due now — one queue" (EN first, AR
  underneath), each item opens the real set/deck/simulation; honest
  empty state with next due day.
- **Honest learning analytics** (`src/engine/learningAnalytics.ts`):
  readiness as observed accuracy with a Wilson interval; below 30
  unique attempts no readiness number is published, only counts and
  the wide range. Repeat answers de-duplicated. Calibration and
  misconception trend with minimum-evidence guards. Disclaimer: not a
  pass prediction, not peer comparison, not clinical certification.
  Wired into Clinical Coach.
- **Teach-back** (`src/engine/teachBack.ts` + LessonDetail card):
  self-explanation prompts from the lesson's own written objectives
  and section key points verbatim — no invented clinical facts, no
  auto-grading. Compare-with-lesson reveal after explaining; done
  ticks persist on device; writing stays on screen.

## Verification

- tsc clean repo-wide. Targeted jest 48/48 (dueQueue,
  learningAnalytics, teachBack, lessonTeachBack, screensWeb).
- Build succeeded; all 53 chunks republished in 11 small batches,
  index last, because new modules shifted every chunk hash.
- Live verified after CDN propagation: new AppEntry, sw shell-v38,
  all 53 chunks HTTP 200, due-queue + analytics strings present in
  the live ClinicalCoach chunk, teach-back present in AppEntry.
  Ahmed's phone via the link remains decisive for pages.

## Honest evaluation

Content 9.5, education 9.8 → **9.9**, design 8.9, technology 9.5,
community 3.6, monetization 3.2, global 7.2. Overall **7.3/10**.
Education is not 10: human doctor/clinical review after completion
and real learner outcome data are the remaining gates — neither can
be programmed or faked. Overall is held down by zero real users and
no payment decision.
