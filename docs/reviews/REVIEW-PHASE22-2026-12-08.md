# Phase 22 Review — 2026-12-08 (bundle split, depth, certificates, onboarding)

**Status: PUBLISHED + verified live 2026-12-09 after Ahmed said
«انشروا المرحلة 22». Live index references
AppEntry-d1539e9b381adca069863495794b0e03, CertificateScreen chunk
200, sw.js cache nurseverse-v3-v11, audio index still 839 tracks.**

## What Phase 22 adds

- **Bundle split:** single ~8.68 MB entry → entry
  `AppEntry-d1539e9b…js` 4,941,942 B + 50 lazy screen chunks
  (51 JS files, ~6.9 MB total). `scripts/patch-web-html.mjs` now
  precaches **all 51 chunks + icon font** in the service worker
  (background, allSettled) so unvisited screens still open offline;
  stale p9a/p9b publish-split assumption removed from `public/sw.js`.
  SW also gains the reminder `notificationclick` handler; cache name
  stays `nurseverse-v3-v11` so offline audio/content caches survive.
- **Question depth:** 96 questions / 8 sets (added Stroke, STEMI, DKA,
  Asthma) with per-option bilingual rationales + vignettes, no Q/A
  change, no invented doses (test-enforced). Still only ~1.1% of
  8,746 questions — depth is real but narrow.
- **Certificates + share-invite:** completion certificates from real
  progress; share/invite card with real links, no fake counts.
- **Onboarding / reminders / accessibility:** first-steps checklist
  from real state; local study reminders (permission only on explicit
  tap, honest "cannot wake a closed app" limit — no push server);
  selected-state announcements, 44pt targets, decorative-image hiding
  (see `docs/phase22-onboarding-reminders-accessibility.md`).
- **Publish fixes found this phase:**
  - Facebook is live (`FACEBOOK_LIVE=true`, Ahmed confirmed
    2026-12-08) but SignIn still showed "Pending Meta public
    approval" and CreateAccount showed "Coming soon"; both now derive
    from `FACEBOOK_LIVE`, and the stale SignIn test was updated to
    assert both providers ready.
  - BrandMark's binary PNG never reached gh-pages (text-only
    push_files pipeline) — broken brand image live. The locked mark
    is now embedded as a 256px data URI on web
    (`src/ui/brandMarkData.ts`, +58 KB); native keeps the PNG asset.

## Verification (this phase, chunked — full suite OOMs in one run)

- `tsc --noEmit` clean.
- All **187 suites / 1,669 tests run in directory chunks:
  1,667 passing, 2 failing.** Both failures are the pre-existing
  `src/data/lessonCase.test.ts`: all 751 lessons now carry a
  caseStudy, but 415 are thinner than the test's bar (vitals <5 in
  398, selfCheck <3 in 413, steps <5 in 183) and the level-coverage
  table predates the full rollout. Not introduced by Phase 22; the
  test was **not** weakened to hide it. Content-depth debt, honestly
  counted against the content score.
- Web build (`bun run build:web`) exported clean; 51 JS chunks;
  entry references verified in `dist/index.html`; SW precache lists
  52 URLs (51 chunks + font); new-feature strings present in chunks.
- Content chunks and root files compared by git blob SHA against
  gh-pages: **all 20 content files identical** (no re-upload needed),
  audio untouched (839 `.mp3.b64` + index live = 839/1,502 tracks).

## Publish record (gh-pages, small batches, index last)

1. ✅ Entry bundle — commit `7bdcc3fd`
2. ✅ Lazy chunks 1/2 (25 files) — commit `d9ab01a7`
3. ✅ Lazy chunks 2/2 (25 files) — commit `b8191802`
4. ✅ `sw.js` + `.nojekyll` — commit `073eeabf`
5. ✅ `404.html` — commit `17af9275`; then `index.html` last — commit `fa672796`

Manifests are ready at `/tmp/p22-batch4.txt` and `/tmp/p22-batch5.txt`
(source dir `dist/`). After Ahmed approves, publish 4 then 5, then
verify live: index references `AppEntry-d1539e9b…`, chunks load,
onboarding/reminders/certificates present, audio index still 839.

## Narration — harvest before any new generation

321 generated tracks sit on voice-engine `narration-results-*`
branches, not live (live stays 839/1,502). Harvest was **not** done
this phase: there is no local jobs manifest for the new 321 (the
`.p19-audio/jobs.json` manifest covers the previous 480, already
live), branch listing/download + publish needs fresh approvals, and
the publish approval just expired. Exact next step: list
`narration-results-*` branches, build the manifest, download with
size/ID3 verification (`.p19-audio/download.py` pattern), publish
audio + updated `audio/index.json` in small batches — **before**
generating anything new after the quota reset
(2026-12-09 09:59 EET), so no quota is spent re-generating
already-generated tracks.

## Council re-evaluation (honest)

| Axis | Phase 21 live | Phase 22 built | Why |
|---|---|---|---|
| Content | 7.9 | 8.0 | 96q depth; capped by 415 thin cases + no human clinical review |
| Design | 8.2 | 8.3 | Accessibility + onboarding; brand image finally renders |
| Pedagogy | 8.6 | 8.7 | Reminders, checklist, certificates on real progress |
| Tech | 8.8 | 9.0 | Entry 8.68→4.94 MB, lazy screens, full precache |
| Community | 3.5 | 3.6 | Share-invite; still ~zero real users |
| Monetization | 3.2 | 3.2 | No payment decision/provider — unchanged gate |
| Global | 6.8 | 6.9 | Faster first load worldwide; still EN/AR only |

**Overall: ~6.8/10 live** after batches 4–5 published and verified
2026-12-09. The ceiling is unchanged: community and
monetization are real-world gates (users, payment/legal decisions,
clinical reviewers), not code.
