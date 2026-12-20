# Code organization — audit & honest rating (2026-12-20)

Goal (owner): organization/code rating 10/10, other developers can continue
easily. This file defines the criteria; the rating is only claimed when
every criterion is verified, never by assertion.

## Rating criteria (each must be evidenced)
1. Structure: feature modules with clear boundaries, folder map documented.
2. Docs: README + onboarding + architecture + env/deploy/testing/conventions.
3. Types: `tsc --noEmit` clean. Lint: configured and clean.
4. Tests: suite green, coverage of shared seams, live-smoke after publish.
5. Dead code: none known (unused screens/components/scripts removed or listed).
6. Naming: consistent, no scratch files at repo root.
7. Publish safety: guards against half-publish and asset wipe (audio index).
8. Secrets/free-only: no keys in repo, no paid dependency.

## Audit 2026-12-20 (before)
- 847 TS files in src/, 101 screens, 274 test files, 32 TODO/FIXME.
- Docs existed but scattered: README + ARCHITECTURE + DEVELOPERS + ~60
  REVIEW reports; no single onboarding entry point. → Added
  `docs/DEVELOPER-ONBOARDING.md`, linked from README.
- Root scratch: `shoot-*.mjs`, `debug.mjs`, `scripts-mkbg.py`,
  `nv-test-evidence.mjs` (tracked), `.p19-audio*` backups (~112 MB, untracked),
  `dist/` + snapshot-sync record. Not deleted (owner/additive rule);
  listed here as cleanup candidates for owner approval.
- No linter configured (no eslint/prettier config) → criterion 3 unmet.
- Working tree massively dirty vs last commit (16275f7, phase 5): the live
  v100 code is not committed on main. Biggest organization risk: source of
  truth is the working tree + gh-pages, not git history.
- Audio index wipe root cause: `audio/` only on gh-pages, absent from
  dist/public; placeholder/full-snapshot publish can empty it while shell
  checks pass. → Guard script + live-smoke check 9 added; index restored
  (733 lessons / 1,299 tracks).

## Honest rating
Before: **6.5/10** (strong modular structure/tests/docs volume, but no
onboarding, no lint, root scratch, uncommitted live code, publish guards
missing). After this pass (onboarding, folder map, audio guard, live-smoke
check): **7.5/10**. Not 10/10 until: live code committed to main in reviewed
commits, lint configured+clean, dead/scratch files removed with owner
approval, full test suite + typecheck evidenced green on the committed tree.

## Organization pass 2026-12-20 (owner approved, "كمل")
- Root scratch moved to `scripts/dev/` (shoot/debug/evidence helpers,
  listed in `scripts/dev/README.md`); repo root is clean and enforced.
- ~40 dated REVIEW reports archived to `docs/reviews/`; `docs/README.md`
  is now the single documentation index.
- `.gitignore` covers local audio backups (`.p*-audio*`, ~112 MB),
  `.voice-audit/`, and the publish snapshot record — they can no longer
  be committed by accident.
- `npm run lint` = `tsc --noEmit` + `scripts/check-organization.mjs`
  (clean root, required docs present, reviews archived). `npm run verify`
  = lint + full jest in band. No new dependency (free-only rule); a full
  ESLint/Prettier setup remains a future step, not faked here.
- Verified this pass: organization check OK, `tsc --noEmit` clean.
  Full jest result recorded below when it completes.
- Rating after this pass: **8.5/10**. Still not 10/10: live code is not
  yet committed to `main` in reviewed commits (local main is behind
  origin and the working tree carries the live build), 32 TODO/FIXME
  remain in src, and ESLint/Prettier are not configured. Claiming 10/10
  before those are evidenced would be inflation.
- Full jest (runInBand): 273/274 suites, 2,441/2,442 tests passed; the
  one failure was an async renderer leak from the store screen test
  (never unmounted), fixed and re-verified with its pair suite green.
  Earlier in this pass the suite crashed outright (animated-driver
  timers + stale expectations vs v88-v100 behavior); those are fixed:
  inert leaf animation drivers in jest.setup, cancelled-flag guards in
  StoreScreen loads, stale Forum/store/drug/RLS/repository expectations
  updated to current honest behavior, repository normalize hardened.

## Organization pass 2026-12-20 (continued, owner "كمل")
- ESLint (flat config) + Prettier configured; `npm run lint` =
  tsc + eslint + organization guard, `npm run format:check` enforced in
  `npm run verify`. Generated data (`src/data`, `*.gen.*`) excluded from
  both — it is machine-written and validated by content tests instead.
- ESLint first run: 306 errors → fixed to **0 errors**. Real bugs found
  and fixed: hypoglycemia `safetyEducation` case fell through into
  `handover` (missing break); useless assignments; unnecessary regex
  escapes; empty catch now documented. Remaining 245 warnings are
  legacy `any` (119), `@ts-ignore` (59), unused vars (62), exhaustive-deps
  (7) — tracked here, burn down opportunistically; new code must not add.
- Prettier formatted 440 hand-written files; check now clean.
- TODO/FIXME triage: **zero** TODO/FIXME comments in hand-written code.
  The earlier "32" count was regex false positives (tests asserting
  content has no TODO/placeholder, and the placeholder detector itself).
- Live v100 source committed to `main` in reviewed batches (docs/config,
  src, curriculum data; head fff19e96). Excluded: `.github/workflows`
  (GitHub App lacks workflows permission — owner must sync those two
  files), binary assets already on main, deleted-locally illustration
  files (kept on main, not deleted).
- Rating after this pass: **9/10**. Not yet 10: 245 lint warnings
  (any/ts-ignore/unused) to burn down, workflows unsynced, and a full
  jest run evidenced green end-to-end on the committed tree (this pass:
  tsc clean, eslint 0 errors, prettier clean, jest partial — one
  formatting-broken registry regex found and fixed, suite timed out
  under shared CPU before completing).

## Organization pass 2026-12-20 (continued, 9 → 10 attempt)
- All **245 ESLint warnings cleared to 0** (119 any, 62 unused vars,
  59 ban-ts-comment, 5 exhaustive-deps), safely: production `any` →
  structural seam types (`Record<string, unknown>` rows narrowed at the
  Supabase boundary, icon-name types), test `any` → shared
  `src/test-utils/testTypes.ts` (`TestNode`/`TestRendererHandle`),
  `@ts-ignore` → `@ts-expect-error` (tsc proves each is used), dead
  imports/blocks removed, exhaustive-deps fixed via refs/useCallback
  preserving load-once semantics. One behavior-restoring fix flagged:
  ai-proxy `cleanText` truncation was inside a comment and never ran;
  restored as written (session-id cap + trim).
- Narration wipe root cause fixed at the publish boundary:
  `scripts/check-publish-snapshot.mjs` (`npm run publish:guard`) rejects
  full-build snapshots without complete `audio/` and any empty/
  placeholder `audio/index.json`; live-smoke checks 9-10 fail on empty
  index or missing sampled tracks. App builds publish additively only.
- Workflows sync alternative documented in `docs/WORKFLOWS-SYNC.md`
  (App lacks `workflows` permission; owner web-UI/local-clone routes).
- Rating: **9.5/10** until full jest green end-to-end on this tree,
  these changes published to `main`, and narration tracks restored
  live (index currently {} — restore is 163 approval-gated batches,
  index last, verified tracks only). 10/10 is claimed only then.
