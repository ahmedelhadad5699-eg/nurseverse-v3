# NurseVerse architecture

Status: living document. Owner: Instinct task agent. Design identity is fixed (dark navy + cyan); this file describes how the code is organised, not what it looks like.

## Runtime shape

Expo SDK 52 / React Native 0.76 app that ships three targets from one codebase:

- **Web (primary today):** `npx expo export --platform web` → `dist/` → GitHub Pages at `/nurseverse-v3/`. `scripts/patch-web-html.mjs` post-processes `dist/index.html` (dark page background, web manifest link, service worker registration).
- **Android APK:** GitHub Actions workflow `android-apk.yml`, published as a release asset.
- **iOS:** supported by the same project, not built yet.

## Top-level modules

| Path | Responsibility |
| --- | --- |
| `src/navigation/` | Root stack (`AppNavigator.tsx`, 28 screens) + bottom tabs (Home, Learn, Quizzes, Flashcards, Tools, More). Dark navigation theme. |
| `src/screens/` | 41 screen files. Content-heavy screens (lesson, quiz, profile) use `Screen` from `src/ui/kit2` + a `ScrollView` with `flex: 1`. |
| `src/ui/kit2.tsx`, `src/ui/kit.ts` | Design-system primitives (`Screen`, `Glass`, `Hero`, `CTA`, `Pill`, `UI` tokens). |
| `src/components/` | Shared presentational components (cards, rows, drawer, progress ring…). |
| `src/theme.ts` | Colour, spacing, font tokens and shared styles. Single source of truth for the palette. |
| `src/state/` | React contexts persisted with AsyncStorage: `ProgressContext` (lesson completion, quiz attempts, flashcards), `ForumContext`, `OwnerContext`, settings, profile. |
| `src/data/` | All educational content and lookups (see below). |
| `src/engine/` | Question engine: builds a question index, maps questions to lessons/sections with an auto source quote, coverage audit. |
| `src/backend/` | Supabase client, social auth stubs, progress sync. Not configured in production yet (no project keys); everything works offline from local storage. |

## Content model

- `src/data/curriculum/level-XX.ts` — **metadata index**: one record per lesson (id, level, title, summary, objectives, competency tags). Light.
- `src/data/curriculum-content/level-XX.ts` — **lesson bodies + quizzes**: sections (title EN/AR, body EN/AR, key points EN/AR), quiz sets. Heavy: ~207k of the ~235k source lines.
- `src/data/lessons.ts`, `quizzes.ts`, `flashcards.ts` — the original core content (fundamentals, critical care, DKA).
- `src/data/specialties*.ts` — 10 specialty tracks, each with 2 lessons, 1 quiz set and 1 flashcard deck.
- `src/data/catalog.ts` — static imports of every level; exposes `ALL_LESSONS`, `ALL_QUIZ_SETS`, `ALL_FLASHCARDS` and the `getXById` lookups used by every screen.
- Content flags: `LessonSection.draft` and `QuizQuestion.draft` mark text that has not been clinically reviewed. Both render an amber "DRAFT — needs clinician review" chip.

## Web delivery

- One bundle today: `dist/_expo/static/js/web/AppEntry-*.js` ≈ 24 MB, assets ≈ 4.7 MB. Everything (751 lessons, 8,746 questions) is downloaded before the first screen.
- `public/manifest.json`, `public/icon-192.png`, `public/icon-512.png`, `public/sw.js` are copied into `dist/` by Expo. The service worker caches the app shell and hashed assets; navigation is network-first with a cached-shell fallback.

## Known debt (Phase 0 audit, Dec 5 2026)

1. **Bundle size** — content is statically imported into the main bundle. Target: a light metadata index + one lazily loaded chunk per level, cached on device.
2. **Dead code** — unused `*Design` render functions in ~13 screens, unused `Design*` components, `ScreenShell` duplicated by `Screen`.
3. **No competency layer** — progress is completion-only (lessons done, quiz scores).
4. **No exam modes** — the quiz runner is one flow; no timed, adaptive or specialty exam modes.
5. **No analytics** — no learner or instructor dashboards, no events beyond local counters.
6. **Backend unconfigured** — Supabase code exists but no project; sign-in is local-only.

## Content delivery (Phase 1, delivered)

1. `src/data/catalog-index.ts` — generated metadata index (751 lessons, 731 quiz sets, 15 decks) with positional rows; built by `scripts/gen-content-index.gen.ts` from the heavy curriculum files.
2. `src/content/repository.ts` — the only seam screens use: `loadLesson`, `loadQuizSet`, `loadDeck`, `loadAllContent`. Chunks are registered through `require` so Metro's static web export can resolve them (an `await import()` chunk map broke the web export; see commit 5e1b751).
3. `src/data/legacy-bundle.ts` — chunk 0 (shared arrays such as `LEVELS`, `CLINICAL_CASES`).
4. Screens read the light index (`LESSON_INDEX`, `QUIZ_INDEX`, `DECK_INDEX`) and load bodies on demand.

**Outstanding:** the web bundle is still ~24.3 MB initial JS because the chunk fallback must be synchronous. The fix is to ship the per-level content as JSON fetched at runtime instead of JS modules. Not done.

## Exam engine (Phase 2)

`src/engine/examEngine.ts` — five modes (practice, timed, adaptive, weak-areas, mock NCLEX), adaptive weighted selection, a grader for mcq / multi / truefalse / ordering / matching / calc, `loadExamBank`, `scoreExam`, and a clock. `src/screens/ExamScreen.tsx` is the runner.

## Competency engine (Phase 2)

`src/engine/competency.ts` — eight competencies that mirror the `competency_definitions` seed in `db/schema-v4.sql`. Tag aliases plus a keyword heuristic map questions and lessons to competencies; mastery is 40% coverage + 60% accuracy, with a confidence value and an `unproven` flag. `src/screens/CompetencyScreen.tsx` renders it.

## AI orchestration (Phase 3)

- `src/ai/types.ts`, `src/ai/config.ts` — provider config read from `EXPO_PUBLIC_*` env at build time.
- `src/ai/retrieval.ts` — BM25 over the content index; answers cite lesson ids and the UI links to them.
- `src/ai/providers.ts` — Groq, OpenRouter and Google AI adapters; when no key is present the tutor runs an extractive fallback over retrieved passages and says so on screen. No key is ever committed.
- `src/ai/agents.ts` — nine specialist agent profiles with keyword routing (`routeAgent`). Question generator and validator are deliberately not implemented: generated questions must not reach learners unreviewed.
- `src/ai/tutor.ts` — `askTutor` (retrieval, routing, provider call, citation assembly).
- `src/screens/TutorScreen.tsx` — chat with agent chips and lesson citations.

## Simulation (Phase 4)

`src/engine/simulation.ts` — patient snapshot, action effects and rules, `finishRun` with eight score categories, `debriefLines`, `happenedBefore`. `src/data/virtualPatients.ts` holds the DKA case built from the existing `dka.ts` numbers; vitals the case never states render as "not given". `src/screens/VirtualPatientScreen.tsx` is the runner.

## Skills lab (Phase 5)

`src/data/skills.ts` — four procedures (hand hygiene, medication rights, PPE donning/doffing, oxygen therapy) as ordered checklists with critical flags, Arabic step labels, reasons, equipment, documentation, common mistakes and a source note. `src/engine/skills.ts` — `createSkillRun`, `toggleStep`, `stepsOutOfOrder`, `evaluateSkill`: a missed critical step fails the run, otherwise pass needs 80% or more. `src/screens/SkillsLabScreen.tsx` runs practice mode (with reasons) and exam mode (no hints).

## Data layer

`db/schema.sql` (V3 base) and `db/schema-v4.sql` (V4 additive): competency definitions and user competencies, questions, attempts, simulation runs, content reviews, AI interactions, with RLS policies and grants. Free Supabase project `tqdoaoubsiidslemwnpf`. **Both files still have to be applied in the Supabase dashboard before sync can be verified.**

## Environment variables

Build-time only, all optional; the app degrades honestly without them:

| Variable | Purpose |
| --- | --- |
| `EXPO_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `EXPO_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon key (public by design; RLS enforces access) |
| `EXPO_PUBLIC_GROQ_API_KEY` | AI tutor provider |
| `EXPO_PUBLIC_OPENROUTER_API_KEY` | AI tutor provider (fallback) |
| `EXPO_PUBLIC_GOOGLE_AI_KEY` | AI tutor provider (fallback) |

Keys live in the build environment or the vault, never in the repository.

## Deployment

- Web: `npx expo export -p web`, then `node scripts/patch-web-html.mjs`, then push `dist` to the `gh-pages` branch (preserve `privacy`, `terms`, `data-deletion`, add `.nojekyll`, copy `index.html` to `404.html`). Live at https://ahmedelhadad5699-eg.github.io/nurseverse-v3/
- Android: dispatch the `android-apk.yml` workflow; the APK is uploaded as a workflow artifact.

## Testing

`npx tsc --noEmit` and `npx jest` before every push (594 tests across 55 suites at the end of Phase 5). Screens are also driven in a real browser at 412 px through puppeteer against a local export; helper scripts stay out of the repository.

## Conventions

- TypeScript strict, `npx tsc --noEmit` clean, `npx jest` green before any push.
- Every push keeps the app deployable: web export + gh-pages deploy, APK on request.
- Clinical content is additive and sourced; new text carries the DRAFT flag until a clinician reviews it.
