# NurseVerse V3 — Global Nursing Education

A real, offline-first nursing education app in code (Expo React Native + TypeScript),
built from the 25 reference screenshots in `assets/design-reference/`.
**Developers:** start at [`docs/DEVELOPER-ONBOARDING.md`](docs/DEVELOPER-ONBOARDING.md) (setup, folder map, deploy, audio ownership, known limits).


**Theme:** dark navy `#04101F` + glowing cyan `#00E5FF`, Android + desktop friendly.
**Language:** English first, with an Arabic explanation under each educational item.

## What it includes

- **Home / Dashboard** — organised sections (resume, quick actions, today's
  pulse, practice, 18 learning levels, discover, community), Arabic-aware
  search over lessons, diseases and quizzes; responsive Android → desktop
- **Lessons** — 718 curriculum lessons across 18 levels + 33 foundation/
  specialty lessons = 751 openable, each with objectives, sections, a
  bilingual clinical scenario, summary, references, quiz, teach-back and a
  mind map; progress is tracked and persisted
- **Questions** — 26,770 questions in 1,482 sets (8,746 authored with
  per-option EN/AR explanations + 18,024 mastery-expansion questions
  generated from lesson content), smart adaptive engine, confidence-aware
  remediation and spaced repetition
- **Flashcards** — 751 lesson decks / 16,796 derived cards + 15 authored
  decks / 122 cards, FSRS scheduling, tap-to-flip mastery
- **Exam courses** — 7 complete courses (NCLEX-RN/PN, SCFHS/SNLE, DHA, DOH,
  MOHAP, Gulf Prometric) with weekly units, real lesson/quiz links, dated
  study plans and honest readiness (no pass guarantees)
- **Simulations** — 11 playable clinical simulations with debriefs linked
  to real lessons and questions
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
  Dialysis & Nephrology, Home Care), each a full staged pathway of real
  lessons (22–53 per track) plus its own lessons, quiz and deck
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
- Backend: Supabase (auth with confirmed Gmail/Google/Facebook only, RLS on
  every table, community/competition sync). No paid services; no secret
  keys in the client bundle.

## Specialty tracks

Waves 1–2 add ten specialty tracks (`src/data/specialties.ts`,
`src/data/specialties-wave2.ts`, `src/data/specialties-wave2b.ts`), each
each with 2 specialty lessons, 1 quiz set of 10 questions, 1 flashcard
deck of 6 cards, and a full staged pathway of linked curriculum lessons:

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
   `lessons` (2 specialty lessons, EN + AR), `quizSets`
   (1 set of 10 questions, EN + AR explanations) and `decks` (1 deck of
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
src/screens/             71 screen files (Home, Learn, Quizzes, Flashcards,
                         Tools, Specialties, Community, simulations, ...)
src/navigation/          types.ts + AppNavigator (bottom tabs + stack)
src/agents/               Study Coach (spaced repetition), Adaptive Quiz,
                         Progress agent — pure functions + agents.test.ts
src/state/               ProgressContext (AsyncStorage persistence),
                         StoreContext (cart + library), ForumContext
                         (posts, replies, likes)
src/data/                types, lessons, quizzes, flashcards, diseases,
                         dka, forum, store, specialties (10 tracks),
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
- **Store has no real payment or shipping** — prices are reference
  values only. Forum/community sync to the Supabase backend when
  signed in; local progress also persists on-device.
- **In-app agents are local heuristics** — spaced repetition,
  missed-question ordering and streak math run on-device from the
  learner's own stored progress. Accounts/sync use Supabase.
- **No music / video generation** — this is a study app, not a media studio.
- **Piper/voice and heavy video models are not part of this app.**
- Install note: `npm install` fails in this VM (`EPERM: chown`); `bun install`
  works (949 packages). On a normal machine `npm install` is fine.
