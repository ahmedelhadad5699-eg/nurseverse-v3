# Design audit — all devices (2026-12-10)

Scope: responsive overflow, touch targets, keyboard focus,
reduced-motion, RTL/Arabic. Identity unchanged (navy `#04101F`,
cyan `#00E5FF`, theme tokens only). No publish, no voice work.

## Method (measured, not eyeballed)

- Built web app (`dist/`) served locally, headless Chrome,
  signed-in profile, `prefers-reduced-motion: reduce` emulated.
- All 6 tabs at 320×568, 390×844, 768×1024, 1440×900; Home also
  844×390 landscape and 2560×1080 (existing evidence screenshots).
- Auth (Welcome / Create Account / Sign In) at 320, 844×390, 768.
- More-menu destinations and Home actions at 320 (83 destinations measured).
- Keyboard: Tab order + computed outline on Home at 390.
- Per screen: `documentElement.scrollWidth` vs viewport, visible
  interactive elements under 44px tall, leaf text with
  `scrollWidth > clientWidth` (clipping), Arabic leaf nodes whose
  computed `direction` is not `rtl`, running animations.
- Fixes re-verified on a fresh export built to `/tmp` (not `dist/`,
  nothing published): tabs at 320/390 re-measured clean.

## What was already right

- No document-level horizontal overflow on any measured screen
  (`scrollWidth == innerWidth` everywhere; wide elements are the
  intentional horizontal carousels and clipped decorative circles).
- Content column caps/centres on tablet/desktop/ultrawide; drawer
  leaves a scrim strip; safe-area insets wired; tab bar geometry
  pure + unit-tested in `src/theme.ts`.
- Focus: global `:focus-visible` cyan outline in the web shell;
  Tab order on Home is logical (skip link → menu → profile →
  notifications → search → hero → checklist → sections), every
  stop shows the 2px identity-cyan outline.
- Reduced motion: canonical `useReducedMotion` hook, EcgPulse,
  Nura, SkillGalaxy, Skeleton, EmptyState all honour it; Home
  under emulation runs 0 animations.
- Arabic underneath is right-aligned everywhere sampled; computed
  direction was already `rtl` in-app (only the skip link was not).

## Gaps found and fixed

| Gap (measured) | Fix |
| --- | --- |
| "Flashcards" tab label clipped at 320dp (53px text / 49px box) **and** 390dp (61/58) | `tabBarLayoutForWidth`: label 9px/−0.5 under 300dp (foldable cover/zoom, also measured), 10px/−0.4 under 360dp, 11px/−0.3 under 480dp; full word, never abbreviated. Tests updated with the fit arithmetic. |
| Home section titles ellipsised at 320dp ("Clinical Micro-Challenge", "Explore Learning Levels"); action had no focus state and could not shrink | Title wraps to 2 lines; action `minWidth:44`, `maxWidth:45%`, wraps right-aligned, cyan focus border. |
| Home + Quizzes search inputs 17px tall (only the text line was tappable/focusable area) | `minHeight:44`, `alignSelf:'stretch'`, `flex:1, minWidth:0`. |
| Notifications titles all ellipsised at 320dp ("Review due: …", 271px in 169px) | Title 2 lines, column `minWidth:0`; Arabic body now `writingDirection:'rtl'`. |
| Tile titles ellipsised in 2-col grids at 320dp ("DKA & Distinctive Presentations"); Learn path lesson titles clamped at 2 lines | Tile + path titles allow 3 lines. |
| Stack-header back button 30×30dp (Review, DrugReference, Calculator, …) with no focus ring | Custom `HeaderBack` in `AppNavigator`: 44×44, hitSlop, reserved focus border. |
| Installed PWA locked to portrait (`manifest.orientation`) — landscape/tablet install could not rotate | `"orientation": "any"` (app.json already `default`). |
| Drawer modal fade ignored reduced motion; Tutor auto-scroll always animated; NCLEX bars animated on first frame (local hook started `false`); stack transitions always animated | Drawer `animationType:'none'` when reduced; Tutor `animated:!reducedMotion`; NCLEX uses canonical hook; navigator `animation:'none'` when reduced. |
| Web shell reduced-motion CSS left iteration/delay alive (spinners kept "running"); keyboard focus could land under the tab bar; no overflow belt | CSS adds `animation-iteration-count:1`, zero delays, `scroll-padding-bottom:88px`, `overflow-x:clip`. |
| Skip link 41px tall; its Arabic had no `lang`/`dir` | `min-height:44px`, Arabic wrapped in `<span lang="ar" dir="rtl">`. |
| Arabic lines right-aligned without `writingDirection:'rtl'` (punctuation/numbers misplace on native): 25 in LessonDetail + 52 across commerce/community/sim/lesson screens | Added `writingDirection:'rtl'` wherever Arabic is evident (style name/content); English/numeric right-align untouched. |

Regression lock: `src/designAudit.test.ts` + updated
`src/theme.responsive.test.ts`.

## Verification

- Rebuilt export (to `/tmp`, unpublished) re-measured: 320/390
  tabs — no small targets, no tab/search/section clipping, no
  non-RTL Arabic, 0 running animations under reduced motion,
  `scrollWidth == innerWidth`. Remaining 320 clips before the
  Tile/path 3-line change were exactly those two clamps.
- `tsc --noEmit` clean.
- Jest: designAudit + theme (responsive/contrast/phase9) +
  components + ui + navigation = 137 passed, 2 failed. The 2
  failures are **not** from this audit: `navigation/prefetch`
  expects shell cache v44 (service worker was bumped by other
  work) and `navigation/screens` lazy-list mismatch
  (`DiseaseDetailScreen`, `screens.tsx` edited concurrently).
  Left for their owners; not weakened or hidden here.

## Honest remaining / not claimed

- Design is **not** a literal 10/10 from this pass alone: no
  real-device (iOS/Android) or screen-reader run; 280px
  (foldable/zoom) tabs were measured and fixed, 195px
  (200% zoom on a 390 phone, below the 320 CSS-px reflow
  floor) still ellipsises some titles, and
  many stack screens still showed 1 running animation under
  reduced-motion emulation in the old `dist/` (spinner/transition
  class; the CSS iteration fix + navigator `animation:'none'`
  address the known causes, but that needs a re-measure after
  the next publish to confirm zero).
- Ultrawide keeps the 960px centred column by design (reading
  width); the empty navy sides are intentional, not overflow.
- Learn-path long lesson titles can still ellipsise after
  3 lines at 320dp; full title is in the accessibility label.
