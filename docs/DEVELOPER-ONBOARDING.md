# NurseVerse V3 — Developer Onboarding

Read first, in order: `AGENTS.md` (binding rules), `docs/DESIGN-GUARDRAILS.md`
(locked identity navy `#04101F` / cyan `#00E5FF`), `DEVELOPERS.md` (process +
review gates), `docs/ARCHITECTURE.md`, `ROADMAP.md`.

## Setup
```bash
bun install            # npm install works on a normal machine; this VM needs bun
npx tsc --noEmit       # typecheck (must be clean)
npm test               # jest suite
npm run build:web      # legal html + content gen + expo export + patch + bundle budget
node scripts/live-smoke.mjs   # verify the LIVE site after any publish
node scripts/verify-audio-index.mjs  # narration index guard (see below)
```

## Environment (build-time only, all optional, app degrades honestly)
`EXPO_PUBLIC_SUPABASE_URL`, `EXPO_PUBLIC_SUPABASE_ANON_KEY` (public by design,
RLS enforces), optional AI keys `EXPO_PUBLIC_GROQ_API_KEY` /
`EXPO_PUBLIC_OPENROUTER_API_KEY` / `EXPO_PUBLIC_GOOGLE_AI_KEY`.
Secrets never go in the repo or chat. Free tiers only (owner rule).

## Folder map
| Path | What |
|---|---|
| `App.tsx`, `src/navigation/` | entry, root stack + tabs |
| `src/screens/` | 101 screen files, one per route |
| `src/components/`, `src/ui/`, `src/theme.ts` | shared UI; theme tokens are the only color source |
| `src/data/` | curriculum (18 levels/718 lessons +33 = 751 openable), questions, specialties — data, never hard-coded in screens |
| `src/content/` | lazy content repository seam screens must use |
| `src/engine/` | quiz/exam/competency/simulation/skills logic |
| `src/backend/`, `db/`, `supabase/` | Supabase client, SQL schema + RLS (apply in dashboard) |
| `src/community/`, `src/commerce/`, `src/competitions/`… | feature modules, each self-contained + tests |
| `src/state/` | AsyncStorage-persisted contexts (progress, forum, owner…) |
| `public/` | copied to dist: sw.js, manifest, legal pages, generated content |
| `scripts/` | build/patch/budget/live-smoke/audio-guard tooling |
| `docs/` | architecture, guardrails, phase REVIEW reports (history, not spec) |

## Conventions
- English first, Arabic underneath. IDs stable (`NV-Lxx-yyy`), never renumber.
- No fake data, no dead buttons: every control works or is honestly labelled.
- Colors/spacing only from `src/theme.ts`. Feature flags fail closed
  (`src/config/featureFlags.ts`).
- Tests beside code (`*.test.ts(x)`); shared-code changes need full suite +
  typecheck. Commit messages state what changed and how it was verified.
- Additive, single-purpose commits; never force-push or rewrite history.

## Deploy (web)
Build → publish `dist/` batches to `gh-pages`, `index.html` LAST, then
`node scripts/live-smoke.mjs` must pass ALL checks (incl. build-version =
index stamp = sw shell, and narration index) before claiming a build live.
Half-published shells happened twice (v96 skip, v99 partial) — the smoke
checks exist because of them.

## Narration audio — ownership & the empty-index incident
`audio/` (`.mp3.b64` tracks + `index.json`, 733 lessons / 1,299 tracks at
2026-12-20) lives **only on gh-pages**, published by the external voice
pipeline (`nv-voice-publish/`, fixed original voice, EN/AR separate).
It is NOT in `public/` or `dist/`. Therefore: **never** create or publish a
placeholder `audio/index.json`, and never include `audio/` in an app-build
snapshot. Guard: `scripts/verify-audio-index.mjs` + live-smoke checks 9-10 fail
if tracks < 1,000 or sampled track files are absent. **Before any
publish** run `npm run publish:guard -- <snapshot-dir>`
(`scripts/check-publish-snapshot.mjs`): it rejects a full-build snapshot
without complete `audio/` and any placeholder/empty `audio/index.json` —
the exact 2026-12-20 wipe mechanism (tree-replacing snapshot without
audio/). App builds publish additively by named paths only, `index.html`
last; narration publishes tracks first, `audio/index.json` last, and only
tracks verified against their own lesson (manifest), never recovered
unverified audio. Restore source: `nv-voice-publish/audio/index.json`.

## Known limits (honest)
Zero real users yet; no payment decision (store has no real checkout);
203/1,502 narration tracks remaining; poll tables (schema-v5.9) not applied
(Supabase admin token expired); Google/Facebook login disabled until OAuth
secrets are set by owner; zero human clinical review (content labelled
draft where unreviewed); camera live-stream needs an external service.

## Roadmap
14 goals + build order in `ROADMAP.md` / guardrails §12. Decisions are
recorded in `AGENTS.md`, guardrails, and dated `docs/reviews/REVIEW-*.md`.
