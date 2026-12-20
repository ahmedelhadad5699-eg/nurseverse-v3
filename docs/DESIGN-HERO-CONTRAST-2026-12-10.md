# Design audit — hero gradient small-text contrast + type/spacing consistency (2026-12-10)

Scope: `GRADIENTS.hero` surfaces only (kit2 `Hero` + Store photo hero),
within the locked identity (navy `#04101F` / cyan `#00E5FF` unchanged).
No publish, no voice work. Guardrails §2/§3/§8/§13.

## Finding

Small text sits on every point of the hero gradient — eyebrows (11px),
Arabic lines (13px), pill/stat labels (11–13px) — so WCAG AA (4.5:1)
must hold on the **lightest** stop, not the average. It did not:

| Foreground | Old lightest `#0B6E99` | New lightest `#095A7E` | New mid `#093A68` | End `#0B2150` (unchanged) |
|---|---|---|---|---|
| white `#FFFFFF` | 5.67 | 7.57 | 11.56 | 15.58 |
| text `#E8F4FF` | 5.08 | 6.78 | 10.36 | 13.96 |
| textSoft `#CFE9FF` | 4.52 | 6.04 | 9.22 | 12.43 |
| cyan `#00E5FF` (identity) | **3.69 ✗** | 4.92 | 7.51 | 10.13 |
| cyanSoft `#4DEFFF` | **4.08 ✗** | 5.44 | 8.32 | 11.21 |
| muted `#8FB0CC` | **2.50 ✗** | 3.33 ✗ (banned on hero) | 5.09 | 6.86 |

Concrete failures found in code: LessonDetail hero used `UI.muted` for
level/unit, Arabic subtitle, objectives Arabic (2.50:1) and cyan 11px
eyebrow (3.69:1); Home "Level n" cyan 13px; StudyPlanPhone cyan eyebrow
on a white-12% glass banner (2.92:1 composited); NCLEX stat labels on a
cyan-12% wash (4.24:1 for 11px); quiz XP chips white on white-16% glass
(4.15:1); inactive `Pill` muted and active cyan-on-cyan-wash (3.64:1)
inside heroes; decorative hero orbs were white/cyan fills that
*lightened* the ground under text (textSoft fell to 4.00:1 over them);
Store hero sub was muted over a photo + scrim (not AA-guaranteeable).

## Fix (additive, identity-preserving)

1. **Gradient deepened toward navy**: `hero: ['#095A7E', '#093A68', '#0B2150']`
   (was `#0B6E99 → #0A3E73 → #0B2150`). Same teal-blue → navy read, same
   end stop; identity pair untouched. Cyan small text now 4.92:1 worst-case.
2. **`TYPE.hero*` presets** (`heroEyebrow/heroTitle/heroBody/heroSmall/heroArabic`)
   + `TYPE.label`: the only small-text colors allowed on a hero, one
   line-height rhythm (28/23/20/22/16, label 18). `muted`/`mutedDark`
   are banned on heroes (still 3.33:1) — a test locks this rationale.
3. **Hero children migrated** in Home, LessonDetail, More, Profile,
   QuizRunner, StudyPlanPhone, NclexDiagnostic, Store: muted → heroSmall/
   heroArabic, ad-hoc sizes/line-heights (22/28 literals, lh 18/19/25/30/32)
   → `FONT_SIZE`/`TYPE` tokens, Arabic rhythm 18–19 → 22.
4. **Light glass → dark artwork glass** (`COLORS.surfaceArtwork`) for
   in-hero chips/banners/stat cells and a new `Pill tone="hero"`
   (textSoft/cyanSoft labels); decorative orbs now darken
   (`blackAlpha`) instead of lighten. Composited labels all ≥4.5:1 (tested).
5. **kit2 consistency**: `Stat`/`Tile` sub-labels, `SectionTitle` action,
   tab labels, `Badge` label, pill gap, hero bottom padding, tile radius
   moved from literals (11/13px, gap 5/6, margin 3, padding 26, radius 16)
   to `TYPE`/`SPACING`/`RADIUS` tokens.

## Verification

- `src/theme.contrast.test.ts`: +5 tests (17 total) — every hero preset
  AA on **every** stop, identity cyan/white AA on every stop, muted-off-hero
  lock, monotonic darkening, dark-glass composites, type rhythm. PASS.
- `npx tsc --noEmit`: clean.
- Jest: theme (contrast/phase9/responsive), focusPolish, NCLEX diagnostic,
  study-plan/messages/notifications, phase2Screens, newScreens — PASS
  (63 tests). `quizRunnerEvidence.test.tsx` fails (2 tests) with a renderer
  unmount at the quiz *loading* transition (`setQuizLoading`), before the
  result hero renders; this change touched only result-hero styles there.
  Flagged for the quiz owner; not fixed in this scoped design pass.
- Not published (per task). Visual check against reference screens still
  required at publish time (guardrails §10.3) — hero reads slightly deeper
  teal; layout shifts are ≤4px line-height/padding token snaps.

## Remaining drift (not in this pass, honest list)

- App-wide ad-hoc line-heights remain (lh 19 ×74, 21 ×55, 17 ×30 across
  `src/`) and literal font sizes (40/42/44 display numerals, 12/14px).
  Converge screen-by-screen onto `TYPE`; do not flag-day rewrite.
- Artwork/`DesignCanvas` screens place text over reference imagery;
  contrast there depends on the artwork + scrim and needs a per-screen
  visual audit, not token math.
- `TYPE.eyebrow` (letter-spacing 2.2) vs `TYPE.heroEyebrow` (0.4) is a
  deliberate split (section eyebrow vs in-hero label); keep both named.
