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

- Historical (pre-split): one bundle ≈ 24 MB with everything downloaded before the first screen. Current (Phase 8): entry JS 5,444,771 B raw / 1,171,952 B gzip, curriculum in 19 on-demand JSON chunks (~18.5 MB raw) cached by the service worker for offline use; 718 curriculum lessons + 33 legacy = 751 openable.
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

Keys live in the build environment, a repository secret or the vault, never in the repository.

**How keys reach a build.** Metro inlines a key only when the code references the literal `process.env.EXPO_PUBLIC_*` name. Reading `process.env` into a variable first leaves it undefined in the bundle; that bug was found and fixed in Phase 6 (`src/ai/config.ts`).

**Where the keys are used.**

- Web (public): the bundle is built with no key at all, so the published site runs the extractive fallback. A key inside a public static bundle is public, so it must not go there.
- Android APK (private build for the owner): `EXPO_PUBLIC_GOOGLE_AI_KEY` comes from the repository secret of the same name, set through the GitHub API and encrypted with the repository public key.
- The proper way to give the web app a live model is a server-side proxy (a Supabase Edge Function holding the key as a project secret) so the browser never sees it. Not built yet.

**Google model ids expire.** `gemini-1.5-flash` and `gemini-2.0-flash` return 404 for this key; `gemini-flash-lite-latest` answered in testing. `GOOGLE_MODEL_FALLBACKS` tries the list in order and only gives up when every id fails.

**Supabase, applied Dec 5 2026.** `db/schema.sql` and `db/schema-v4.sql` were run in the project's SQL editor. Verified: 15 public tables, RLS enabled on all 15, 15 policies, 8 competency seeds, 0 `anon` table grants.

## Deployment

- Web: `npx expo export -p web`, then `node scripts/patch-web-html.mjs`, then push `dist` to the `gh-pages` branch (preserve `privacy`, `terms`, `data-deletion`, add `.nojekyll`, copy `index.html` to `404.html`). Live at https://ahmedelhadad5699-eg.github.io/nurseverse-v3/
- Android: dispatch the `android-apk.yml` workflow; the APK is uploaded as a workflow artifact.

## Testing

`npx tsc --noEmit` and `npx jest` before every push (594 tests across 55 suites at the end of Phase 5). Screens are also driven in a real browser at 412 px through puppeteer against a local export; helper scripts stay out of the repository.

## Phase 6 modules (Nursing Training Operating System)

| Module | File | What it does |
| --- | --- | --- |
| Scenario engine | `src/data/scenarios.ts`, `src/engine/simulation.ts` | Four data-driven scenarios (DKA, hypoglycaemia, sepsis, postpartum haemorrhage); actions, effects, scoring rules, timed deterioration, objectives, competency ids, governance. Adding a scenario is an entry in `SCENARIOS`. |
| Hospital shift | `src/engine/hospital.ts`, `src/data/shifts.ts`, `src/screens/HospitalScreen.tsx` | Four beds on one shared clock; time passes for beds you are not at; deterioration alerts; report on safety, prioritisation, time, communication, documentation and clinical decisions. |
| Evidence model | `src/engine/evidence.ts`, `src/state/evidence.ts` | One record per demonstrated performance from exams, question practice, skills, simulations and shifts. Mastery is weighted by source and faded on a 30-day half-life; lessons carry weight 0 so reading never raises a score; every score has reasons. |
| Knowledge graph | `src/data/graph.ts` | Lesson, question set, skill, scenario and competency nodes keyed by stable ids, with remediation paths (lesson → practice → skill → simulation → reassess). |
| AI orchestrator | `src/ai/orchestrator.ts` | Chooses the primary agent, adds supporting agents, and builds a plan from the learner's own evidence; the tutor screen renders the plan as steps that open real content. |
| Governance | `src/data/governance.ts`, `docs/governance.md` | Source, review status, version, reviewer and date on every clinical asset, plus a review queue. |
| Competency intelligence | `src/screens/AnalyticsScreen.tsx` | Mastery, confidence, trend, reasons, recommendations, recent evidence and the review queue. |

Content governance rules the code enforces: drafts are labelled, simulation content says it is training not a protocol, and a failed skill run is capped in the evidence so an unsafe run cannot look like mastery.

## Conventions

- TypeScript strict, `npx tsc --noEmit` clean, `npx jest` green before any push.
- Every push keeps the app deployable: web export + gh-pages deploy, APK on request.
- Clinical content is additive and sourced; new text carries the DRAFT flag until a clinician reviews it.
