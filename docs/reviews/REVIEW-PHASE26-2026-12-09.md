# Phase 26 review — 2026-12-09
- Cache/SW hard-refresh rescue: shell v13 (purges v11/v12, content cache kept), precache cache:'reload', upgrade activation navigates open windows once; index registers sw.js?v=<AppEntry hash> with updateViaCache:'none', reg.update() on load/visibilitychange/hourly, controllerchange reload once, entry-chunk failure reload once then AR/EN retry; lazy chunk failure online reloads once (nv-stale-reload guard).
- ECG waveform: src/utils/ecgWaveform.ts (P dome, flat PR, Q dip, R spike, S dip, flat ST, broader T) wired into LivePulse, kit2 Hero, simulation/vitals.
- Tests: full jest 194 suites / 1726 tests passing (--runInBand), tsc clean, bundle-audit green (50 lazy chunks, 7 eager).
- Publish gh-pages: screen chunks 3830939, quiz+CodeBlue 7678248, AppEntry-d6a328cf 4815dbb, sw v13+404+.nojekyll 80648c6, index d040d12 last.
- Verified live: index 200 (5886 B, sw.js?v=d6a328cf), sw.js shell-v13 live, all 50 screen chunks + AppEntry 200 (55/55 incl. 404/.nojekyll), app renders Welcome screen.
- Source sync to main: phases 18-26 changed files (125 files) pushed in batches; deletions of src/navigation/lazyScreen.tsx and src/screens/LessonsScreen.tsx cannot be done via snapshot push and remain on main.
