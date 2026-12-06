# NurseVerse V3 — Agent Rules (binding)

Every agent working in this repository — Muse, Instinct, council models, and
any future worker — MUST read this file and
[`docs/DESIGN-GUARDRAILS.md`](docs/DESIGN-GUARDRAILS.md) before changing
anything. The guardrails file is the locked visual/content identity; this file
is the short binding contract. If the two ever disagree, stop and ask the
owner (أحمد) — do not pick one silently.

## Non-negotiables

1. **Identity is locked.** Deep navy `#04101F`, glowing cyan `#00E5FF`, the
   heart-plus logo, "GLOBAL NURSING EDUCATION", rounded cyan-bordered cards,
   left sidebar (drawer on phone) + bottom tab bar. No redesign, no new
   palette, no light theme, no new logo without Ahmed's explicit approval.
   Use the tokens in `src/theme.ts`; do not hard-code new colors.
2. **Match the reference screens.** The canonical set is
   `assets/design-reference/` (26 files: 25 app screens — one is a duplicate
   Study Plan phone screenshot — plus 1 Facebook Reel screenshot that is NOT
   part of the design). New screens must look like they belong to that set.
3. **Real, not fake.** No fake data, no dead buttons, no sample persona
   ("Sarah Ahmed", demo counts, demo prices) presented as real. Every visible
   control must work or be honestly labelled/removed. Numbers shown to
   learners must come from real data sources, never typed-in constants.
4. **English first, Arabic underneath.** Lesson/section titles and subtitles:
   English primary, Arabic explanation directly below, right-aligned.
5. **Curriculum integrity: 18 levels / 718 lessons.** Original level IDs
   `L01`–`L18`, lesson IDs `NV-Lxx-yyy`, per-level counts, quiz links and
   learner progress are stable and must never be renumbered or reused.
   Display (teaching-order) numbers are a presentation layer only — see
   guardrails §7. The 33 legacy/specialty lessons make 751 *openable*
   lessons; never present 751 as the curriculum size, and never let the two
   totals contradict each other on screen without a label.
6. **Additive only on `main`.** Small, single-purpose commits; never
   force-push, never rewrite history, never delete another agent's work to
   "fix" it — add a correcting commit and say why. Reverts need a stated
   reason in the commit message.
7. **Never touch `gh-pages` by hand and never overwrite the published
   build** with a different build. Publishing happens only through the
   agreed pipeline and only with Ahmed's go-ahead for a build change.
8. **Change control.** Anything that changes identity, navigation structure,
   curriculum numbering/counts, auth/account model, or published-build
   behaviour needs Ahmed's explicit approval first. Record owner decisions
   (date + what was decided) in code comments/docs where they take effect.
9. **Free only.** No paid services, paid APIs, or paid assets. Free tiers,
   local tools, and open-source only, unless Ahmed explicitly approves.
10. **Verify before commit.** Run the relevant tests (full suite for shared
    code: theme, navigation, catalog/curriculum, shell), typecheck, and
    visually check any UI change against the reference screen it belongs to.
    A commit message must state what changed and how it was verified;
    claim only what the evidence shows.

## Division of labor

- **Ahmed (owner):** final authority on identity, curriculum, publishing,
  and any irreversible step.
- **Muse:** identity guardian — reviews other agents' commits against
  `docs/DESIGN-GUARDRAILS.md`, flags/reverts deviations additively, owns
  these rule files.
- **Instinct:** implementation agent on `main` (content, illustrations,
  fixes) within these rules; coordinates through the repo only.
- **Council models:** advisory/review; no direct commits unless Ahmed
  assigns a scoped task under these same rules.

## Before you commit — checklist

- [ ] Read `docs/DESIGN-GUARDRAILS.md` sections touching your change.
- [ ] Colors/spacing/radius from `src/theme.ts` tokens only.
- [ ] No fake data, no dead control, no unlabelled demo content.
- [ ] English first / Arabic underneath where content is bilingual.
- [ ] IDs, counts, progress keys untouched; 718 vs 751 labelled correctly.
- [ ] Tests pass; UI checked against its reference screen.
- [ ] Commit is additive, single-purpose, message states verification.

## Platform goals (owner decision, 2026-12-06)

The 14-goal map and build order live in
[`docs/DESIGN-GUARDRAILS.md`](docs/DESIGN-GUARDRAILS.md) §12. Build now:
1 fun learning, 4 courses, 7 global-market readiness (free NCLEX
diagnostic front door), 12 premium foundation. Next: 5, 6, 3, 8.
Later: 9, 11, 14, 10. Goal 2 (main platform worldwide) is the outcome.
Accreditation, insurance, and recruitment need licensed partners;
Ontario prohibits charging foreign workers recruitment fees — never
charge nurses recruitment fees, disguised or otherwise, and never
promise jobs, immigration, licensure, or exam passes.

## GUI ambition (owner directive, 2026-12-06)

The reference designs are the floor, not the ceiling: identity stays
locked (navy `#04101F`, cyan `#00E5FF`, same visual language), but
execution must be stronger — richer motion, micro-interactions,
gamified fun learning, premium feel, phone performance — with zero
fake data and zero dead buttons. See guardrails §13 for the adopted
GUI roadmap (Skill Galaxy, live-pulse home, body-map explorer,
community hub) and what is deferred (VR/AR, EMR, blockchain
credentials, shift-swap).

## Developers, evolvability, review (owner directives, 2026-12-06)

"المنصة تكون قابلة للتطور و انتم المطورين بتوعها" and "و مراجعه لكل شئ
طبعا". Team, evolvable-architecture rules (data-driven content, modular
boundaries, extension points, feature flags in
`src/config/featureFlags.ts`), content pipeline A–H, and the five
review gates (identity, clinical, code tsc+jest, UX, security/privacy)
live in [`DEVELOPERS.md`](DEVELOPERS.md); the 14-goal phase map lives in
[`ROADMAP.md`](ROADMAP.md). Nothing ships to `main` without passing the
gates and a written phase REVIEW report.
