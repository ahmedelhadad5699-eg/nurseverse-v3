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
- **Store & Forum** — fully functional on-device: persistent cart + local
  library (no payment ever) and a forum where you can post, reply and
  like, all stored with AsyncStorage
- **In-app agents (local, offline, no APIs)** — Study Coach (spaced
  repetition review queue), Adaptive Quiz (missed questions first +
  lesson recommendation) and Progress agent (streaks, milestones, one
  next action on Home)
- **Specialty tracks** — 10 tracks (ICU, Emergency, Pediatrics,
  Obstetrics, Mental Health, Community Health, Surgery, Oncology,
  Dialysis & Nephrology, Home Care), 20 lessons, 40 quiz
  questions, 36 flashcards; see ROADMAP.md for Waves 2–3
- **Progress** — completed lessons, quiz best scores and flashcard mastery,
  persisted locally with AsyncStorage

## Content sources

- DKA care plan, 222-disease file and 12-question quiz — the verified study
  files from the NurseVerse project (English-first, Arabic underneath).
- Design — the 25 uploaded reference screenshots, copied verbatim into
  `assets/design-reference/` (originals untouched). On GitHub they are
  stored as base64 text (`*.b64`, same folder) because the GitHub
  connector only transports UTF-8 text; restore the originals with
  `sh scripts/decode-design-reference.sh` (byte-identical, verified).
- No server, no paid services, no API keys anywhere in the code.

## Specialty tracks

Waves 1–2 add ten specialty tracks (`src/data/specialties.ts`,
`src/data/specialties-wave2.ts`, `src/data/specialties-wave2b.ts`), each
with 2 lessons, 1 quiz set of 4 questions and 1 flashcard deck of 6
cards:

- **Critical Care (ICU)** — ABCDE assessment, early warning, mechanical
  ventilation basics
- **Emergency** — triage and shock recognition and first response
- **Pediatrics** — paediatric assessment, fever and dehydration
- **Obstetrics & Maternity** — stages of labour, postpartum haemorrhage
- **Mental Health** — therapeutic communication, suicide risk and safety
  planning
- **Community Health** — immunisation and home visiting / health promotion
- **Surgery** — pre-op preparation, post-op monitoring, wound care
- **Oncology** — chemotherapy safety, side effects, palliative support
- **Dialysis & Nephrology** — fluids and electrolytes, dialysis access care
- **Home Care** — safe home visits, medicines management, family carers

Browse them from the `Specialties` screen; each track's detail screen
shows its lessons, quizzes and decks with your progress. See
[ROADMAP.md](ROADMAP.md) for Wave 3 and the definition of done.

### Adding a new specialty

1. Add **one entry** to `SPECIALTY_TRACKS` in
   `src/data/specialties.ts`, following the existing shape:
   `id`, `name`, `nameAr`, `tagline`, `taglineAr`, `description`,
   `descriptionAr`, `standards` (e.g. `['NCLEX', 'QSEN', 'ICN', 'WHO']`),
   `lessons` (2 lessons, 2 sections each, EN + AR), `quizSets`
   (1 set of 4 questions, EN + AR explanations) and `decks` (1 deck of
   6 cards, EN + AR backs).
2. Prefix every new id with the track id (e.g. lessons `icu-01`,
   quiz sets `icu-quiz-01`, decks `icu-deck-01`) so ids stay unique
   across the whole catalog.
3. That's it — `src/data/catalog.ts` picks the new track up
   automatically (`ALL_LESSONS` / `ALL_QUIZ_SETS` / `ALL_DECKS`), and
   the screens and navigation need no other file changes. Add matching
   cases to `src/data/specialties.test.ts` and run `npx tsc --noEmit`
   and `npm test` before shipping.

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
src/screens/             17 screens (Home, Lessons, LessonDetail, Quizzes,
                         QuizRunner, Flashcards, FlashcardDeck, Tools,
                         Calculator, DKACarePlan, Diseases, DiseaseDetail,
                         Store, Forum, More, Specialties, SpecialtyDetail)
src/navigation/          types.ts + AppNavigator (bottom tabs + stack)
src/agents/               Study Coach (spaced repetition), Adaptive Quiz,
                         Progress agent — pure functions + agents.test.ts
src/state/               ProgressContext (AsyncStorage persistence),
                         StoreContext (cart + library), ForumContext
                         (posts, replies, likes)
src/data/                types, lessons, quizzes, flashcards, diseases,
                         dka, forum, store, specialties (6 tracks),
                         catalog (unified lookup) — all typed, all local
ROADMAP.md               Specialty waves 1–3 + standards + honest limits
scripts/                 decode-design-reference.sh (restore *.b64 images)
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
- **Store has no real payment or shipping and Forum has no server** —
  the cart/library and all posts live only on this device (AsyncStorage);
  uninstalling the app loses them. Prices are reference values only.
- **Agents are local heuristics, not AI models** — spaced repetition,
  missed-question ordering and streak math run entirely on-device from
  the learner's own stored progress; no cloud, no accounts.
- **No music / video generation** — this is a study app, not a media studio.
- **Piper/voice and heavy video models are not part of this app.**
- Install note: `npm install` fails in this VM (`EPERM: chown`); `bun install`
  works (949 packages). On a normal machine `npm install` is fine.
