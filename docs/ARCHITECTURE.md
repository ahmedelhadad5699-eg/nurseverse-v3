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

## Planned Phase 1 work (lazy content + repository)

1. `src/content/index.ts` — builds a lightweight lesson index from `src/data/curriculum/level-XX.ts` (metadata only).
2. `src/content/repository.ts` — `ensureLevel(level): Promise<void>`, in-memory cache, optional IndexedDB/AsyncStorage persistence; after a level is loaded the existing synchronous `getLessonById`/`getQuizSetById` keep working from the cache, so screens change minimally.
3. `src/content/chunks/level-XX.ts` — thin modules that `await import()` the heavy `curriculum-content/level-XX` file and register it.
4. Screens that open a lesson or quiz: await `ensureLevel(lesson.level)` behind a loading state; list screens read the light index only.
5. Tests keep importing the heavy modules directly (Node), so content coverage tests are unaffected.

## Conventions

- TypeScript strict, `npx tsc --noEmit` clean, `npx jest` (541 tests) green before any push.
- Every push keeps the app deployable: web export + gh-pages deploy, APK on request.
- Clinical content is additive and sourced; new text carries the DRAFT flag until a clinician reviews it.
