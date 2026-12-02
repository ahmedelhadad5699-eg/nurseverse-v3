# NurseVerse V3 — Global Nursing Education

A real, offline-first nursing education app in code (Expo React Native + TypeScript),
built from the 25 reference screenshots in `assets/design-reference/`.

**Theme:** dark navy `#04101F` + glowing cyan `#00E5FF`, Android + desktop friendly.
**Language:** English first, with an Arabic explanation under each educational item.

## What it includes

- **Home / Dashboard** — welcome, Level 4 · 65% progress ring, quick actions,
  current lesson, learning levels, community, upcoming exams
- **Lessons** — 13 lessons across 5 levels (Foundations, Anatomy & Physiology,
  Microbiology & Infection Control, Health Assessment, Pharmacology / Critical Care),
  incl. a full DKA lesson; progress is tracked and persisted
- **NCLEX Quizzes** — 3 sets / 30 questions with EN + AR explanations and scores
- **Flashcards** — 5 decks / 62 cards, tap-to-flip, Know / Still-learning mastery
- **Clinical Tools** — 10 bedside calculators: IV drip rate, BMI, GCS, anion gap,
  creatinine clearance (Cockcroft–Gault), maintenance fluids (4-2-1), MAP,
  corrected calcium, Parkland, ideal body weight (Devine)
- **DKA Care Plan** — training case (glucose 486, pH 7.18), ABCDE assessment,
  6 NANDA diagnoses in priority order, hourly monitoring, SBAR, and the safety
  rule: **no insulin before knowing potassium**
- **Diseases Library** — 222 diseases in 12 body systems, searchable (EN + AR),
  each with 1–2 distinctive presentations
- **Store & Forum** — demo catalog (8 products, no checkout/payments) and demo
  community posts (8 posts)
- **Progress** — completed lessons, quiz best scores and flashcard mastery,
  persisted locally with AsyncStorage

## Content sources

- DKA care plan, 222-disease file and 12-question quiz — the verified study
  files from the NurseVerse project (English-first, Arabic underneath).
- Design — the 25 uploaded reference screenshots, copied verbatim into
  `assets/design-reference/` (originals untouched).
- No server, no paid services, no API keys anywhere in the code.

## Run it

```bash
# install (this VM: npm fails with EPERM chown — use bun)
bun install
# or: npm install   (works on a normal machine)

# typecheck + tests
npx tsc --noEmit
npm test

# web build (verified: exports and serves HTTP 200)
npx expo export --platform web
npx serve dist

# phone / emulator
npx expo start
```

## Project layout

```
App.tsx                    Entry — ProgressProvider + AppNavigator
app.json                   Expo config (web output: single)
src/theme.ts               Colors, spacing, shared styles
src/components/           ScreenShell, Card, ProgressRing, SearchBar, Chip, ...
src/screens/             15 screens (Home, Lessons, LessonDetail, Quizzes,
                         QuizRunner, Flashcards, FlashcardDeck, Tools,
                         Calculator, DKACarePlan, Diseases, DiseaseDetail,
                         Store, Forum, More)
src/navigation/          types.ts + AppNavigator (bottom tabs + stack)
src/data/                types, lessons, quizzes, flashcards, diseases,
                         dka, forum, store — all typed, all local
src/utils/calculators.ts 11 pure calculator functions + 10-entry registry
src/state/               ProgressContext (AsyncStorage persistence)
src/__tests__/           navigation render smoke test
tests/VERIFICATION.md    Full verification run log
assets/design-reference/ The 25 reference screenshots
```

## Honest limits

- **No native Android APK is produced here.** The code is ready for it, but an
  APK needs EAS Build or a local Android SDK, neither of which is in this VM.
  The Expo web export is built and verified (HTTP 200).
- **Store has no checkout and Forum has no backend** — demo catalog and demo
  posts only; wiring real payments/community needs a server.
- **No music / video generation** — this is a study app, not a media studio.
- **Piper/voice and heavy video models are not part of this app.**
- Install note: `npm install` fails in this VM (`EPERM: chown`); `bun install`
  works (949 packages). On a normal machine `npm install` is fine.
