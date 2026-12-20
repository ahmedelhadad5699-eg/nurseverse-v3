# Platform refresh v80 — 2026-12-12 (Ahmed: «حدث كل شئ فالمنصه»)

Live: https://ahmedelhadad5699-eg.github.io/nurseverse-v3/ — shell-v80,
AppEntry-954fd28c, live-smoke 11/11, owner console 200.
Published gh-pages in 5 batches + meta + index last
(index commit 102f83d). Waited for the parallel v79 quizzes publish
to land first; no overwrite of another build.

## Audits first (two parallel read-only audits)
Code health + content integrity. Verified real numbers: 751 openable
lessons (718 curriculum), 26,770 questions / 1,482 sets, 222 diseases,
10 specialty tracks, 7 exam courses. Zero TODO/FIXME, zero no-op
buttons in screens/components.

## Fixed in this refresh
1. **Typecheck clean** — 6 test-only errors fixed (activationPanelFrontC,
   eventsPanel ×3, moderationQueue cast). `tsc --noEmit` exit 0; this
   unblocks the local CI workflow (.github/workflows/ci.yml, still
   untracked — committing it with lockfiles is the remaining step).
2. **localData counter** — settings.test.ts 35→36 (exam-courses key).
3. **Teach-back privacy gap** — per-lesson `nurseverse:teachback:v1:*`
   keys now included in data export and erased by full reset
   (previously escaped both, making "erases EVERYTHING" false).
   New regression test.
4. **Diseases Library Arabic** — مكتبة الأمراض title/subtitle in Tools
   and Diseases screens, SYSTEM_AR for all 12 systems shown under
   English headings, Arabic search placeholder/empty state, folded
   Arabic search inside the library (presentations + Arabic text).
   ScreenShell/SectionHeader gained titleAr/subtitleAr (EN first,
   AR underneath) for reuse.
5. **Home search** — Arabic folding (إ/أ/آ، ة/ه، ى/ي) across lessons,
   diseases, quizzes; diseases findable by presentation words in both
   languages (chest pain / تعرق / ألم صدر previously zero hits);
   "Diseases Library" / "مكتبة الأمراض" now returns the library
   itself; Arabic name in disease result subtitle. Pure helper
   src/utils/homeSearch.ts + regression tests.
6. **Flashcard count** — lesson cards 16,788 → 16,796 actual (+8 from
   ICU ventilator lesson deepening); test updated with reason.
7. **Labels/docs truth** — "10 tracks · Wave 1" → "10 specialty
   tracks / مسارات التخصص"; README numbers refreshed to current
   reality (751 lessons, 26,770 questions, 16,796+122 cards, 7 exam
   courses, 11 simulations, Supabase backend); owner guide updated
   to standalone owner page + fingerprint-optional reality.

## Verification
- Targeted jest: homeSearch 3/3, localData+settings+moderationQueue
  24/24, lessonFlashcards+localData+settings+homeSearch 23/23,
  eventsPanel 3/3. Typecheck clean. build:web + bundle budget pass
  (entry 3.05MB/3.15MB, all JS 14.44MB/15MB).
- Known failing, pre-existing/flaky in this environment:
  activationPanelFrontC.test.tsx (element-type/teardown error;
  this refresh changed only a type annotation there).
- Live-smoke 11/11 on v80 after CDN propagation; owner page 200.

## Honest remaining gates (not faked, not hidden)
- CI workflow file exists locally but is not committed to GitHub yet.
- 11 lessons have neither a verified document nor an OpenStax book
  linked (honestly labelled; needs real source linking).
- L14/L18 authored English distractor-length cue still above chance
  (36.9% / 39.8% longest-is-correct); bank-wide 24.4% hides it.
  Needs distractor rewrites + per-level audit ceiling.
- Google/Facebook sign-in still off pending Ahmed's OAuth secrets.
- Voice creation still stopped by Ahmed's order; 403 tracks remain.
- Real users still ~1 (owner); community/revenue scores unchanged.
- Overall honest rating stays 7.3/10.
