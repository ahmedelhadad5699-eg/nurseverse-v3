# Phase 1-5 audit (Phase 6, step A)

Inspected the repository at commit `27bacd2` before any Phase 6 change. Classification is about what the code actually does, not what a screen looks like.

| Area | Status | Evidence | What is real |
| --- | --- | --- | --- |
| Navigation and routing | COMPLETE | `src/navigation/AppNavigator.tsx`, `types.ts` | 40+ routes, all wired, no dead entries found |
| Profile and auth | PARTIAL | `src/state/ProfileContext.tsx` | Local profile + PIN works; no server session because the Supabase project has no applied schema |
| Content model | COMPLETE | `src/data/catalog-index.ts`, `src/content/repository*.ts` | 751 lessons, 731 quiz sets, 15 decks, 18 levels, generated index, chunks fetched as JSON on web |
| Content delivery | COMPLETE | `public/content/chunk-*.json`, `scripts/gen-content-json.gen.ts` | Initial JS 24.37 MB to 4.72 MB; chunks 0.5-0.8 MB per level on demand |
| Question engine | COMPLETE | `src/engine/examEngine.ts` | 5 modes, 6 question types, typed grader, adaptive selection, per-competency breakdown |
| Competency tracking | COMPLETE (v2) | `src/engine/evidence.ts`, `src/state/evidence.ts` | Evidence records from exam, practice, skill, simulation, hospital shift; recency-weighted mastery; every score explainable |
| AI tutor | PARTIAL | `src/ai/*` | Retrieval (BM25) and 9 agents work; no provider key is configured, so answers are extracted quotes and the screen says so |
| AI orchestration | COMPLETE (new) | `src/ai/orchestrator.ts` | Multi-agent plan from learner state, grounded in the knowledge graph |
| Simulation | COMPLETE | `src/engine/simulation.ts`, `src/data/scenarios.ts` | 4 scenarios (DKA, hypoglycaemia, sepsis, postpartum haemorrhage), timed deterioration, 8-category scoring, debrief |
| Virtual hospital | COMPLETE (foundation) | `src/engine/hospital.ts`, `src/data/shifts.ts` | 4 beds, shared clock, alerts while elsewhere, shift report, competency evidence |
| Skills lab | COMPLETE | `src/data/skills.ts`, `src/engine/skills.ts` | 4 procedures, critical-step scoring, practice and exam modes, competency evidence with a cap on failed runs |
| Knowledge graph | COMPLETE (new) | `src/data/graph.ts` | Lesson, question set, skill, scenario and competency nodes keyed by id; remediation paths |
| Analytics | COMPLETE (v2) | `src/screens/AnalyticsScreen.tsx` | Mastery, confidence, trend, reasons, recommendations, recent evidence, review queue |
| Content governance | PARTIAL | `src/data/governance.ts` | Source, review status, version, reviewer fields and a review queue; no reviewer back office, no server-side audit trail |
| PWA and offline | COMPLETE | `public/sw.js`, `public/manifest.json` | Cache-first shell and assets; content chunks cached after first fetch — CORRECTION (Phase 8): this was not true when written; chunk caching shipped in Phase 8 (sw v4, stale-while-revalidate) |
| Performance | PARTIAL | `dist/` | Initial JS 4.72 MB; first tutor question still loads all 12 MB of content for retrieval |
| Backend, sync, RLS | MISSING | `db/schema.sql`, `db/schema-v4.sql` | Schemas written, never applied; no sync path in use |
| Payments | ABSENT (by decision) | - | No money features; nothing to audit |

## Real data vs hard-coded

- **Real, from the app's own content:** the DKA numbers (glucose 486 mg/dL, pH 7.18, bicarbonate 10, potassium 5.1, GCS 13) and every threshold in the three new scenarios (glucose below 4 mmol/L, RR above 22, systolic below 100, lactate 4, loss of 500 mL).
- **Hard-coded by design:** competency keyword aliases, mastery weights (40% coverage / 60% accuracy in the legacy profile; weighted evidence in v2), source weights, the 30-day half-life, shift acuity.
- **Local only:** progress, evidence records, settings, profile. Nothing leaves the device.
- **Dynamically generated:** the content index and the JSON chunks, both from the curriculum files.

## Regressions found and fixed during Phase 6

- A scenario rule passed vacuously when the learner did nothing (idle run scored 13%). Fixed by requiring at least one action.
- The virtual patient screen still read its scenario list from the old single-scenario module, so the three new scenarios were unreachable. Now reads the registry.

## Still open

- Supabase schemas not applied, so no server sync or RLS verification.
- AI provider keys not configured.
- First tutor question loads the full 12 MB corpus.
