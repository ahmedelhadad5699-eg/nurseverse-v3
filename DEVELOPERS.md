# NurseVerse V3 — Developers & Process

Owner directive (2026-12-06): "المنصة تكون قابلة للتطور و انتم المطورين
بتوعها" — the platform must be evolvable, and the council plus Muse are
its developers. And: "و مراجعه لكل شئ طبعا" — review of everything, of
course. This file defines the team, the architecture rules that keep the
platform evolvable, and the review gates nothing ships without.

Companion files: [`AGENTS.md`](AGENTS.md) (binding rules),
[`docs/DESIGN-GUARDRAILS.md`](docs/DESIGN-GUARDRAILS.md) (locked identity,
goal map §12, GUI ambition §13), [`ROADMAP.md`](ROADMAP.md) (14 goals →
phases), [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) (code layout).

## The team

- **Ahmed — Owner.** Final decision on identity, curriculum, publishing,
  commerce, and anything irreversible. Sets the goals; approves changes
  to locked identity, navigation structure, curriculum numbering,
  auth/account model, and the published build.
- **Muse — lead developer & identity guardian.** Coordinates phases,
  reviews every agent's commits against the guardrails, owns `AGENTS.md`
  / guardrails / this file / roadmap, fixes deviations additively, and
  reports verified facts only (tests, counts, commit ids).
- **Council (Nemotron, Gemini, Groq, local Qwen/Gemma) — draft & review.**
  Draft lesson/question content, cross-review clinical claims and ideas,
  argue roadmap options. Advisory unless Ahmed assigns scoped work.
  Free tiers only; no paid API spend without Ahmed's explicit approval.
  A member that does not deliver leaves the deliberation (owner rule).
- **Instinct — implementation agent.** Develops on `main` within the
  guardrails (content, illustrations, backend, fixes), coordinating
  through the repo only. Same review gates as everyone.
- **Clinician reviewer — required before clinical approval.** Content is
  labelled draft/review-required until a real, named clinician reviews
  it. Nobody invents a reviewer, a reference, or an approval.

## Evolvable architecture (rules, not aspirations)

1. **Data-driven content.** Lessons, questions, cases, skills/OSCE
   stations are data records with stable IDs (`NV-Lxx-yyy`) and a
   versioned schema — never hard-coded into screens. Screens render
   whatever the data layer returns. Schema changes are additive and
   versioned; old records keep loading.
2. **Modular feature boundaries.** Each feature (diagnostic, store,
   competitions, CPD, jobs board, simulation, community) lives in its
   own module (`src/<feature>/` data+logic, one screen entry, tests)
   and talks to the core through the existing seams: navigation types,
   `src/content/repository*.ts`, progress/profile contexts, theme
   tokens. A new module must not require rewriting the core.
3. **Extension points.** New modules register: a route in
   `src/navigation/types.ts` + `AppNavigator.tsx`, an entry point on an
   existing surface (More/Home/Learn), a feature flag (below), and
   tests. That is the whole integration cost by design.
4. **Feature flags for staged rollout.** `src/config/featureFlags.ts`:
   new/regulated modules default OFF and switch on only when real
   end-to-end. No flag may expose a dead button, fake data, or a
   payment/booking flow that does not actually work. Flags fail closed.
5. **Identity tokens only.** Colors/spacing/radius from `src/theme.ts`;
   no new hard-coded hex. New screens belong to an existing screen
   family (guardrails §4) or need owner approval.
6. **Honesty in the data layer.** Counts, streaks, mastery, badges are
   computed from real learner data. Draft/unreviewed clinical content
   carries its status in the record and on screen.
7. **Performance budget.** Content loads lazily per level; the initial
   bundle stays light; phone performance is a release criterion, not a
   nice-to-have (guardrails §13).

## Content pipeline (Master Command stages A–H)

- **A** Generate curriculum index (18 levels / 718 lessons — done).
- **B** Generate lesson metadata (objectives, domains, tags — done).
- **C** Generate lesson content in deterministic batches (English
  first, Arabic underneath; objectives, sections, key points).
- **D** Generate questions (NCLEX-style, rationales EN/AR).
- **E** Generate clinical cases.
- **F** Generate skills/OSCE stations.
- **G** Run safety/quality validation (clinical cross-review, schema
  checks, tests — the review gates below).
- **H** Publish approved content (only what passed G; publishing the
  app build itself remains Ahmed's decision — `gh-pages` is never
  hand-edited or overwritten).

## Review gates — nothing ships to `main` without passing

Every change, whoever wrote it, passes all five gates. The phase REVIEW
report records what was checked, defects found/fixed, and what remains
unverified.

1. **Identity review.** Every touched screen compared against the
   reference set (26 files in `assets/design-reference/`: 25 app
   screens, 24 distinct designs, 1 non-app screenshot excluded) and the
   locked tokens (`#04101F` / `#00E5FF`). Same identity at a glance,
   stronger execution on inspection (guardrails §13). No ghost demo
   text/counts, no new palette, no redesign without Ahmed.
2. **Clinical content review.** Council cross-review plus Muse's own
   accuracy check. No invented references, doses, or thresholds;
   uncertain claims are removed or explicitly flagged draft. Nothing
   is presented as clinically approved without a named clinician.
3. **Code review.** `npx tsc --noEmit` clean; `npx jest --runInBand`
   green (serial — parallel Jest crashes on this VM); new content and
   logic ship with new tests; curriculum tripwires
   (`curriculum.test.ts`, `lessonOrder.test.ts`) never weakened to make
   a change pass.
4. **UX review.** No dead buttons, no fake data, every flow reachable
   and completable on a phone; empty/loading/error states are honest;
   English first / Arabic underneath where bilingual.
5. **Security/privacy review.** No API keys or secrets in code or
   commits; no personal-data leakage (waitlist/profile data stays
   local unless a real, consented backend exists); honest copy — no
   promises of jobs, immigration, licensure, or exam passes; no
   recruitment fees charged to nurses (Ontario prohibition; guardrails
   §12).

## Working agreements

- `main` is additive-only: small single-purpose commits, no force-push,
  no history rewrite, no deleting another agent's work — correct
  forward with a stated reason.
- Check branch heads before pushing; verify pushes by read-back.
- Free only: free tiers, local tools, open-source. No spending without
  Ahmed's explicit approval.
- Record owner decisions (date + scope) where they take effect.
- Claim only what evidence shows: counts from the data, tests actually
  run, commits actually pushed. "Built" ≠ "published"; "openable" ≠
  "clinically approved".
