# NurseVerse V3 — Design Guardrails (locked identity)

Status: **locked**. Changing anything in this file, or building against it,
requires Ahmed's explicit approval (see §9 Change control). Root pointer:
[`AGENTS.md`](../AGENTS.md).

Evidence base: the owner's reference screens (audited 2026-12-06, §1),
`src/theme.ts`, `src/components/{DesignCanvas,DesignShell,AppShell,SideDrawer}.tsx`,
`src/navigation/AppNavigator.tsx`, `src/data/curriculum/levels.ts`.

---

## 1. Reference set — what counts as "the design"

Canonical copy: `assets/design-reference/` — **26 `.b64` files**, reconciled
as follows (verified by viewing every image):

| Count | What |
|---|---|
| 24 | `file_00000000*.png` app screens (2026-11-28/29) |
| 1 | `Screenshot_…96b26121…_14_2tm9.jpg` — phone screenshot of the Study Plan screen; a near-duplicate of the Study Plan reference, with phone status/nav bars baked in |
| 1 | `Screenshot_…f598e136…_0_4pyz.jpg` — a **Facebook Reel screenshot, not an app screen**. It is not design reference and must never be used as one |
| **26** | total files; **25 app screens, 24 distinct designs** |

So "26 reference images" = 26 files, of which 25 show the app and 24 are
distinct designs. Do not cite the Reel screenshot as identity evidence, and
do not treat baked-in phone chrome (status bar, Android nav buttons) in the
duplicate Study Plan shot as part of the UI.

Distinct reference screens (24): Welcome; Sign In; Create Account (Personal
Info); Academic Information; Choose Your Role; Final Review & Create Account;
Home dashboard; Learning Path (18 Levels); Levels & Courses; Exams &
Quizzes; Clinical Cases; Simulation Lab; Study Plan; Study Plan — Level 3
Week 2; Store; Forum; Community; Doctor Channels; Challenges; Library &
Resources; Messages; Notifications; Profile; Settings.

The references are **visual identity authority, not content authority**:
their sample persona ("Sarah Ahmed"), counts, prices, dates and level
titles/ordering are demo content. Curriculum truth is §7; real data only
(§6).

## 2. Locked identity — look and feel

Observed consistently across all 25 app screens:

- **Mood:** premium dark "medical-tech" — deep navy night background,
  electric-cyan glow, luminous anatomical heart over a wireframe globe,
  thin ECG/pulse line, soft blue light waves along the bottom edge.
  Clinical but aspirational ("Learn Today · Care Tomorrow",
  "BETTER NURSES • HEALTHIER TOMORROWS", "DREAM · STUDY · ACHIEVE").
- **Logo lockup:** cyan heart outline containing a medical cross, with a
  stethoscope curve/dot; "NurseVerse" in white + "V3" in cyan;
  "GLOBAL NURSING EDUCATION" in small letter-spaced capitals beneath.
  Never redraw, recolor, or re-typeset the lockup; use
  `assets/brand/` / `assets/design/logo-lockup.png`.
- **Hero imagery:** glowing cyan anatomical heart + globe (auth/home),
  photographic nursing scenes in rounded hero banners (store, forum,
  study plan, doctor channels), organ/system imagery on list rows
  (heart, lungs, brain, kidneys). Imagery is always blue-graded to sit on
  the navy ground; no stock photo may introduce a competing palette.
- **Typography feel:** clean geometric/humanist sans; large bold white
  headings with one cyan keyword ("Welcome **Back**", "Choose Your
  **Role**", "18 **Levels**"); small muted-blue secondary text; tiny
  letter-spaced uppercase eyebrows/taglines. No serif, no display fonts.
  (Current build uses the platform sans — no `fontFamily` overrides;
  introducing a bundled font is an identity change needing approval.)
- **Density:** information-dense but ordered — stat rows, progress rings/
  bars, chips and list rows packed into cards; generous card padding,
  consistent gutters. Density is part of the identity; do not "simplify"
  screens into sparse layouts.

## 3. Design tokens (exact — from `src/theme.ts`)

Use these tokens; **do not hard-code new hex values in screens/components**.
(Existing hard-coded near-duplicates — e.g. `#EAF4FF`, `#19E3F5`, `#0B3556`
scattered in screens — are legacy drift to converge onto tokens
additively, not a licence to add more.)

| Token | Value | Role |
|---|---|---|
| `COLORS.background` | `#04101F` | app background (locked) |
| `COLORS.surface` | `#0A1B2E` | card/input ground |
| `COLORS.surface2` | `#0E2438` | raised surface |
| `COLORS.surface3` | `#123049` | highest surface |
| `COLORS.cyan` | `#00E5FF` | primary accent / CTA (locked) |
| `COLORS.cyanSoft` | `#4DEFFF` | accent highlight |
| `COLORS.cyanDim` | `rgba(0,229,255,0.12)` | accent wash / active chip ground |
| `COLORS.text` | `#E8F4FF` | primary text |
| `COLORS.muted` | `#8FB0CC` | secondary text |
| `COLORS.mutedDark` | `#84B0D4` | tertiary text |
| `COLORS.border` | `rgba(0,229,255,0.25)` | card/input border |
| `COLORS.borderSoft` | `rgba(127,168,201,0.22)` | divider |
| `COLORS.success` / `warning` / `danger` | `#22C55E` / `#FFB020` / `#FF4D6D` (+ `*Dim` washes) | status only — completed/in-progress/locked, alerts; never decorative palette |
| `SHELL.drawerBg` | `#04101F` | drawer ground |
| `SHELL.accent` | `#00E5FF` | shell active item (locked identity cyan; no second cyan) |
| `SHELL.badge` | `#1565E8` | unread badge |
| `SHELL.logout` | `#FF8A8A` | log-out text |

Spacing `SPACING`: 4/8/12/16/20/24/32. Radius `RADIUS`: 8/12/16/20/pill;
cards use large rounding (≈16–22), CTAs and chips are full pills.
Type scale `FONT_SIZE`: 11/13/15/18/22/28; headings weight 700–800.

Accent discipline: cyan = primary action, active state, progress, links.
Gold/purple/pink appear in references only as small status/achievement
accents (stars, badges, category icons) — keep them subordinate and
semantic; the screen must always read navy + cyan first.

## 4. Layout & navigation (locked structure)

- **Left sidebar** (reference geometry): logo lockup at top; menu —
  Home, Learning Path, Levels & Courses, Exams & Quizzes, Clinical Cases,
  Simulation Lab, Study Plan, Store, Forum, Doctor Channels, Challenges,
  Community, Library & Resources, Messages, Notifications, Settings;
  "DREAM STUDY ACHIEVE" card; user card (avatar initials, real name/role);
  Log Out. Active item: cyan wash pill + cyan text/icon. Unread badges are
  real counts, hidden at 0.
- **Phone behaviour (current, approved pattern):** the artwork sidebar is
  cropped (`DesignCanvas` + `SIDEBAR_EDGE`) and the same menu opens as a
  slide-in drawer (`SideDrawer`, 78% / max 320px, `SHELL` tokens). Do not
  ship a permanent third-of-screen sidebar on phones, and do not invent a
  different menu set for the drawer — drawer menu = sidebar menu.
- **Bottom tab bar:** Home · Learn · Store · Forum · More (some references
  swap Forum/Community/Library by context; the canonical five above are
  the default — a contextual swap must keep Home/Learn/More and be
  consistent within its screen family). Active tab cyan; labels always
  shown. Real tab navigator (`AppNavigator`) currently exposes
  Home/Learn/Quizzes/Flashcards/Tools/More under the artwork shells —
  learner-facing labels must not contradict the visible bar.
- **Screen chrome:** back chevron + title left, search + notification
  (with real badge) right; hero banner under the header on hub screens;
  stat strip (3–4 stat cards) under heroes; filter chips; then card list.
- **Auth family:** no sidebar/tabs; centered logo lockup, heart-globe
  hero, step indicator (Personal Info → Academic Info → Role → Complete)
  with cyan progress line, one large rounded form card, pill primary CTA,
  outline secondary, "OR" divider, social buttons only if they truly work
  (§6), ECG line + tagline footer.
- **Hub/list family** (Exams, Cases, Simulation, Levels, Library, Store,
  Forum, Community, Doctor Channels, Challenges): hero → stats → chips/
  search → rows of thumbnail + title + meta + progress/status pill +
  cyan action pill (Start/Continue/Review/Join). Locked rows show lock +
  muted state, never a fake-enabled button.
- **Dashboard family** (Home, Profile, Study Plan, Settings): greeting/
  identity header, progress ring + stat cards, section cards with
  "View All →", grouped setting rows with chevrons/toggles that work.

New screens must be assignable to one of these families and reuse its
chrome. A screen that needs a new family needs owner approval.

## 5. Components

- **Cards:** navy surface, 1px cyan-tinted border, radius 16–22, padding
  16; selected/focused card gets brighter cyan border + glow wash
  (role-picker, form card in references). No drop-shadow-heavy or
  white cards.
- **Primary CTA:** full-pill cyan fill, dark navy bold label, optional
  trailing arrow. **Secondary:** transparent/surface pill, cyan border +
  cyan label. One primary CTA per view region.
- **Inputs:** surface ground, cyan border, radius 12–16, leading icon,
  muted placeholder; focus = brighter border. Password fields have a
  working visibility toggle.
- **Chips/tabs:** pill, border + surface when inactive, cyan fill + navy
  text when active.
- **Progress:** cyan ring (dashboard) or thin cyan bar (rows); percentage
  always computed from real completion, status pills semantic
  (Completed = success, In Progress = cyan/warning, Locked = muted).
- **Icons:** outline style, cyan or muted; one icon set per surface
  (current: Ionicons + design artwork). No emoji as UI icons.
- **Lesson imagery:** true 16:9 frame, whole scene visible (no crop that
  cuts content), credited as illustrative where generated, with real
  descriptive alt text (§8). File/key naming follows the stable lesson ID
  (`NV-Lxx-yyy.jpg`), never the display level number.
- **Artwork screens:** where a screen is built on reference artwork
  (`assets/design/bg-*.jpg` via `DesignCanvas`), all live text/data must
  be real and overlaid; erased demo regions must not leave ghost sample
  text, and touch targets must cover the visible controls they represent.

## 6. Content identity & honesty

- **English first, Arabic underneath** for learning content: English
  title/subtitle primary; Arabic explanation directly below,
  right-aligned, muted (`sharedStyles.arabicText`). Arabic is explanation,
  not a replacement UI language, unless Ahmed decides otherwise.
- **No fake data / dead buttons** (owner rule: "حقيقي — بلا وهمي/أزرار
  ميتة"). Sample persona, invented counts/prices/ratings/dates from the
  references must never ship as if real. If a feature has no real backend
  yet, label it honestly (e.g. local-only) or remove the control.
  Social sign-in, payments, certificates, notifications: only show what
  actually works end-to-end.
- **Numbers are computed, not typed.** Totals, percentages, streaks,
  badges come from the data layer. If two screens show the same quantity,
  they read the same source.
- Illustrations are **illustrative**, credited as such; never present a
  generated image as a clinical photograph or evidence.

## 7. Curriculum integrity — 18 / 718, IDs, and the 751

Verified state at `main` `3c7cea565a250450c083b362cf1e3e378437dadd`:

- **Curriculum:** exactly **18 levels, 718 lessons**. Per-original-level
  counts (Master Command §3 + owner-approved +38 of 2026-12-03):
  L01 30, L02 32, L03 36, L04 42, L05 44, L06 42, L07 42, L08 44, L09 44,
  L10 42, L11 40, L12 40, L13 40, L14 48, L15 40, L16 40, L17 36, L18 36.
  Asserted by `src/data/curriculum/curriculum.test.ts`.
- **Stable IDs:** level IDs `L01`–`L18` and lesson IDs `NV-Lxx-yyy`
  (sequential within original level) never change, are never reused, and
  key progress, quiz links (`quiz-NV-…`), illustrations and shared links.
- **Teaching order (owner decision, Ahmed, 2026-12-07,** superseding
  2026-12-04, recorded in `src/data/curriculum/levels.ts`**):** display
  order is original levels
  `[1,5,2,3,4,6,7,8,9,10,11,12,13,14,15,16,17,18]` — displayed Levels
  1/2 swapped (Foundations & Professional Identity first, Fundamentals of
  Nursing Practice second) and Perioperative (L15) moved back after
  Emergency (L14) after a logical-order audit of all 18. Only the displayed
  number and sort order change; IDs/counts/titles/progress do not. This is
  **not** a violation of 18/718 — the index, counts and tests above prove
  preservation. `LEVEL_TEACHING_ORDER` is the single edit point; changing
  it again needs a new recorded owner decision.
- **751 openable lessons** = 718 curriculum + **33 legacy/specialty
  lessons** (`pharm-01`, `found-*`, `anat-*`, `micro-*`, `cardio-*`,
  `surg-*`, `onc-*`, `ob-*`, `peds-*`, `neph-*`, `mh-*`, `comm-*`,
  `home-*`, `emerg-*`, `crit-*`, `icu-*`), verified in
  `src/data/catalog-index.ts` (751 rows: 718 `NV-` + 33 legacy) and
  `src/data/lessonOrder.test.ts`. Display "Level 2 = 45" is original L05
  (44) + `pharm-01`; display Level 1 shows 32 = L01 30 + 2 legacy.

Confusion risks that every agent must actively prevent:

1. **Display number ≠ ID.** Learners see "Level 2 · Fundamentals…" while
   its lessons are `NV-L05-*`; "Level 14 · Emergency…" holds `NV-L14-*`;
   "Level 15 · Perioperative…" holds `NV-L15-*`. Never expose raw IDs as
   if they were level numbers, and in commits/docs always say which
   numbering you mean ("display Level 2 (L05)").
2. **Two totals.** 718 = curriculum size; 751 = openable lessons including
   legacy. Any learner-facing total must be labelled so the two never
   appear to contradict (e.g. progress "x / 751 lessons" is openable
   progress; marketing/curriculum copy saying "718-lesson curriculum"
   must not be placed where it reads as the same denominator).
3. **Per-level display totals ≠ curriculum counts** wherever legacy
   lessons sit (display levels 1–5, 8, 10–15). Do not "fix" either number
   to match the other; label the source instead.
4. Legacy lessons are real content, not filler: they keep their IDs,
   sit in their topic level, and count toward completion — but they must
   never be silently absorbed into the 718 or renumbered into `NV-` IDs
   without an owner decision + migration of progress/quiz links.

## 8. Accessibility (minimum bar)

- Every touch target has an accessibility label/role; icon-only controls
  are labelled; hit areas ≥ 44pt equivalent.
- Images carry real descriptive alt text (what the picture shows), never
  generic "Lesson photo"; decorative art is hidden from assistive tech.
  (Recent good practice: `3c7cea5…`, `3775352…` — keep it.)
- Text contrast: body text on navy must stay at `COLORS.text`/`muted`
  levels or better; cyan-on-navy for large/bold or interactive text only;
  never muted-dark small text for essential information.
- Hero gradient (`GRADIENTS.hero`, deepened 2026-12-10 — see
  `docs/DESIGN-HERO-CONTRAST-2026-12-10.md`): small text on a hero must
  use the `TYPE.hero*` presets (AA on every stop, incl. identity cyan at
  4.92:1 worst-case). `COLORS.muted`/`mutedDark` never sit on a hero
  (3.33:1 on the lightest stop); in-hero chips/banners use dark artwork
  glass (`COLORS.surfaceArtwork`, `Pill tone="hero"`), never white/cyan
  washes that lighten the ground under labels. Locked by
  `src/theme.contrast.test.ts`.
- Status is never color-only: pair color with label/icon (Completed,
  Locked, %, lock glyph).
- Arabic text is right-aligned and must not be clipped by LTR layout;
  numbers/IDs inside Arabic lines stay readable.
- Motion/glow is decorative: nothing essential may depend on animation,
  and reduced-motion settings must not break layout.

## 9. Change control, roles, publishing

- **Owner approval required before:** identity/token/logo changes; new
  screen family or navigation restructure; curriculum counts, IDs, or
  teaching-order changes; auth/account model changes; replacing the
  published build; anything irreversible (deletions of user data,
  history rewrites, branch overwrites).
- **Roles:** Ahmed = owner/final authority. Muse = identity guardian
  (reviews commits against this file, owns `AGENTS.md` + this file,
  flags deviations; fixes are additive). Instinct = implementation on
  `main` within these rules, coordinating through the repo only.
  Council models = advisory unless Ahmed assigns scoped work.
- **`main` is additive-only:** small single-purpose commits, no
  force-push/history rewrite, no deleting another agent's work — correct
  forward with a stated reason. Reverts state why (precedent:
  `893227b…` reverting `aae248e…`).
- **`gh-pages` is never hand-edited or overwritten** with a different
  build. The published build changes only via the agreed pipeline with
  Ahmed's go-ahead. (At audit time `gh-pages` head was
  `42e7233e7b2b72c482bbf5b5e63888149db7d6d8`; do not touch it.)
- **Free only:** no paid services/APIs/assets without explicit approval.
- Record owner decisions with date + scope where they take effect
  (precedents: +38 lessons 2026-12-03, teaching order 2026-12-04, both
  in `levels.ts`).

## 10. Verify before commit

1. Relevant tests pass; full suite for shared code (theme, shell,
   navigation, catalog/curriculum, content index). Curriculum changes
   must keep `curriculum.test.ts` + `lessonOrder.test.ts` green — they
   are the 18/718/751 tripwires; never weaken an assertion to make a
   change pass.
2. Typecheck clean.
3. UI changes visually compared with their reference screen (§1) —
   palette, chrome, card style, tab/sidebar state, no ghost demo text.
4. Grep your diff for: new hard-coded hex colors, sample names/counts,
   `751`/`718` used without the §7 label discipline, raw `NV-L` IDs
   shown to learners as level numbers.
5. Commit message: what changed, why, how verified. Claim only what
   evidence shows (e.g. "751 openable (718 curriculum + 33 legacy)",
   not "751-lesson curriculum").

## 11. Audit notes (2026-12-06, main @ 3c7cea5) — known drift, fix additively

Verified conforming: theme tokens match the locked palette; drawer menu =
reference sidebar menu with real profile/badges; lesson illustrations keyed
by stable ID with descriptive alt text and 16:9 frames
(`7e0af0d…`→`3c7cea5…` series); shared lesson links open real lessons
(`990b2c6…`); teaching order + 751 totals preserve 18/718 (§7;
`7e96e51…`, `602353c…`).

Known drift / risks (not identity breaks; schedule additive fixes):

- Phase 9 (2026-12-06) migrated artwork/UI color literals in screens,
  components, ui, commerce, partners and navigation onto `src/theme.ts`
  tokens (identity, glass, semantic, category, brand and art palettes).
  The shell second cyan and duplicate text whites were retired; new
  color literals outside `src/theme.ts` are drift and should fail review.
- Learner-facing "751" denominators (Home/Lessons/Profile) vs any
  "718 curriculum" copy need the §7 labelling so they never read as a
  contradiction; commit messages saying bare "Level 1/2/5" are ambiguous
  under teaching order — use "display Level n (Lxx)".
- Reference demo content must keep being erased/replaced with real data
  on artwork screens; audit each `bg-*.jpg` screen for ghost sample
  text/counts before calling it done.

## 12. Platform goal map & build order (owner decision, 2026-12-06)

Ahmed defined goals 1–7; the AI council completed the map with 8–14.
This section is the roadmap contract: it records intent and order, and
must never be presented to learners as already-built capability.

**Ahmed's goals**

1. Teach nursing in a fun way, for all nursing categories.
2. Be the main platform for all nurses worldwide — this is the
   *outcome* of the other goals, not a feature to build directly.
3. Sell nurse supplies, with partnerships with specialized companies
   worldwide.
4. Sell courses to all nurses worldwide.
5. Build the strongest nursing community in the world.
6. Run global competitions between university teams.
7. Prepare nurses for global markets and profit from employing them.

**Council additions (accepted into the map)**

8. Accredited CPD/CME continuing-education hours.
9. B2B sponsorships/ads from pharma and medical companies.
10. VR/AR clinical simulation labs (SaaS).
11. Professional liability insurance + legal services commissions.
12. Premium subscription tier.
13. Live workshops / practical training for hospitals.
14. International jobs board.

**Build order**

- **Now:** 1 (fun learning), 4 (courses), 7 (global-market readiness —
  front door is the free 30-question NCLEX readiness diagnostic with
  weakness breakdown, study plan into real lessons, and a local
  waitlist), 12 (premium foundation; no payment until a real, verified
  checkout exists — never a fake paywall or dead buy button).
- **Next:** 5 (community), 6 (university competitions), 3 (supplies +
  partnerships), 8 (CPD/CME).
- **Later:** 9 (B2B sponsorships/ads), 11 (insurance/legal), 14 (jobs
  board), 10 (VR/AR labs).
- **Outcome:** 2.

**Regulatory gates (binding)**

- Accreditation (8), insurance (11), and recruitment/employment (7,
  14) require licensed partners; NurseVerse does not self-accredit,
  self-insure, or act as an unlicensed recruiter.
- Ontario prohibits charging foreign workers recruitment fees. No
  recruitment fee may be charged to nurses, directly or disguised as
  consultancy/training. Revenue on the employment path comes from
  employers/licensed partners and from education products.
- No copy anywhere may promise jobs, immigration outcomes, licensure,
  or exam passes. Readiness/preparation language only.
- Commerce goals (3, 4, 12) ship only with real inventory, real
  fulfilment, and real payment; until then, honest waitlist/coming-soon
  labelling with working controls only.

## 13. GUI ambition — references are the floor, not the ceiling (owner directive, 2026-12-06)

Ahmed's directive: "عاوز اقوى واجهه رسومية و عامة على الاطلاق" and
"وانا باعتلك تصاميم لو تقدر تعمل احسن منها يكون افضل" — build the
strongest possible GUI, better than the reference designs he sent.
Interpretation (binding):

- **Identity stays locked** (§2–§5): navy `#04101F`, cyan `#00E5FF`,
  heart-plus lockup, sidebar/drawer + bottom tabs, card language.
  "Stronger" never means a different brand, palette, or logo.
- **Execution must exceed the references:** richer motion and
  micro-interactions (press feedback, progress animation, ECG-pulse
  motif), gamified fun learning (goal 1: missions, streaks, mastery
  lighting up, micro-challenges with instant feedback), premium feel
  (glow discipline, depth, typographic hierarchy), and phone
  performance (no jank, lazy content, small initial bundle).
- **Honesty constraints still bind:** every animated number, streak,
  mission, and mastery state is computed from real learner data; zero
  fake data, zero dead buttons, no decorative control that does
  nothing. Motion respects reduced-motion/accessibility settings and
  never blocks content.
- Judge every screen against its reference image: same identity at a
  glance, visibly stronger execution on inspection. If a change is
  merely different, it fails; it must be better *and* recognisably
  NurseVerse.

**Council GUI ideas — adopted into the roadmap**

Phase 1 / near-term (build where feasible, wired to real data):

- **Skill Galaxy / competency map:** interactive node map of the 18
  levels/skills that lights up cyan as mastery is earned; locked nodes
  gated by prerequisites; tapping a node opens its real lessons and
  questions. Display numbering follows §7 labelling discipline.
- **Live-pulse home:** ECG-line hero motif; daily mission cards from
  real due reviews, real streak, and the real next lesson;
  swipe-to-decide clinical micro-challenges with instant feedback.
- **Body-map explorer:** tap an organ/system to reach its real lessons
  and questions.
- **Community hub shell:** specialty groups wired to the real forum
  data (goal 5 foundation; no invented members or activity).

Deferred to later phases (roadmap only — do not build or imply now):
VR/AR simulation room (goal 10), EMR integration, blockchain
micro-credentials, shift-swap calendar. A lightweight web simulation
scenario (e.g. code blue with live vitals and timed decisions) may be
prototyped only after the Phase 1 core is green, and must be labelled
as training simulation, never clinical guidance for a real patient.
