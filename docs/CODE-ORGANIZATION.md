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
