# Counts audit + persistent login — v81, 2026-12-12

Ahmed screenshot: ICU specialty showed "0 of 2 lessons completed ·
10 questions · 6 cards" while the pathway is 51 lessons. Two
parallel read-only audits (screens + data/docs) verified ground
truth: 751 lessons (718+33), 26,770 questions / 1,482 sets,
16,918 cards / 766 decks, 222 diseases, 10 tracks (22–53 pathway
lessons), 7 exam courses, 11 clinical + 3 lab simulations.

## Fixed
- SpecialtyDetail header + Specialties list progress now measured
  against the FULL pathway (new light specialtyPathwayIds module,
  test-pinned to the real pathways); intro lessons/quiz/deck
  labelled as track items.
- Community groups + library specialty rows show pathway lessons.
- Messages "all 6 specialty tracks" -> dynamic 10.
- Simulations: More/Analytics say 11 clinical scenarios (derived);
  Simulation Lab labelled lab simulations + card linking to the
  11 clinical scenarios.
- Flashcards: "15 starter decks + a deck for every lesson"
  (More/Challenges/Library); due totals now include reviewed
  lesson-deck cards due today (Home, Flashcards, StudyPlan,
  notifications) via dueReviewedOutsideDecks + test.
- Doctor Channels stats labelled channel lessons/quizzes;
  specialty channels say track intro lessons.
- Exam-course practice figures labelled practice-question target.
- specialtyIndex lesson level/sectionCount corrected to catalog
  values; parity test repointed at LESSON_INDEX.
- 9 track descriptions now state the full pathway (EN + AR).
- Manifest 718 -> 751 lessons; disease presentation wording
  "one or two"; README stale counts/honest-limits updated.

## Persistent login (owner decision 2026-12-12)
Auth tokens moved from tab-scoped sessionStorage to persistent
localStorage on web (native AsyncStorage already persisted);
existing tab session migrates once so nobody is signed out by
the upgrade. Boot already restores/renews the stored session.
Sign-out still purges every token copy. Honest limit: web token
storage is plaintext (no httpOnly cookie on static hosting) —
owner chose persistence over tab-scoping.

## Verification
Targeted jest (sessionStorage, specialtyPathways, agents,
specialtyIcuPathway, homeLayout, specialtyIndex, examCourses,
community) pass; tsc clean; build:web + bundle budget pass
(entry 3.05MB). Published gh-pages 7 batches + meta + index
last (0c45150) + 404 (11e50fc); live-smoke 11/11 on shell-v81,
AppEntry-a555dad1, after CDN propagation. Owner console 200.

## Presentation for authorities
13-slide EN-first/AR-underneath deck with verified numbers,
honest status and the three asks (clinical review, accreditation
guidance, pilot): goals/.../presentation-authorities-2026-12-12/
(HTML + PDF). Not sent anywhere — Ahmed presents it (sequencing).

Rating unchanged honestly at 7.3/10: zero fake users/numbers;
community/revenue still wait on real users and decisions.
