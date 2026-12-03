# NurseVerse V3 — Gap Analysis vs the Final Master Command

**Date:** 2026-12-03 · **Source of truth:** `~/workspace/user/files/NurseVerse_V3_Muse_Master_Command_FINAL_0_xjp5.md`
**App under analysis:** `~/workspace/tools/nurseverse-app/` (Expo React Native + TS, SDK 52)
**Baseline verified this run:** `tsc --noEmit` + `npx jest --runInBand` were last green at 299/299 (serial) before Phase A.
**After Phase A (2026-12-03): `npx tsc --noEmit` PASS (exit 0, no errors);
`npx jest --runInBand`: 20 suites, 314/314 tests PASS (299 before + 14 new
curriculum tests + 1 new Learning Path test); `npx expo export --platform web`
PASS (exit 0).**
The 2026-12-03 visual audit (`~/workspace/tmp/audit/AUDIT-REPORT.md`) predates the
14-screen build and is **stale** on screens: all 14 missing screens now exist (31 screen
files). This analysis re-verifies from the current source.

## 1. Headline

| Master Command target | Current state | Verdict |
|---|---|---|
| 18 levels | 5 levels in data (1–5) → **18 in the Phase A index** | **DONE in Phase A** |
| 718 lessons (see ⚠️ below) | 25 full-content lessons (13 core + 12 specialty); **680 metadata records in the Phase A index** | **INDEX DONE — total disputed, see §1.1** |
| 36 content domains C01–C36 | 0 domain records → **36 in the Phase A index** | **DONE in Phase A** |
| §5 lesson schema | `Lesson` has content sections but no §5 metadata fields → **extended in Phase A (optional fields)** | **DONE in Phase A** |
| 26 product-scope modules (§2) | 24 have a screen or agent; 2 missing (see §2) | **MOSTLY PRESENT as UI, thin as systems** |

### 1.1 ⚠️ 718 vs 680 — the Master Command contradicts itself on the total

Verified 2026-12-03 by parsing the §3 table in the Master Command file
itself: the document's text says "Implement exactly 18 Levels and 718
lessons" and its TOTAL row says 718, but its own per-level numbers sum to
**680** (28+30+34+40+42+40+40+42+42+40+38+38+38+44+38+38+34+34 = 680).
The gap is exactly 38 lessons — one level's worth.

**Phase A decision:** the index follows the **per-level table exactly
(680 records)**, because the per-level counts are the verifiable figures
and §3 itself says "Do not change the total without an explicit product
decision". Nothing was silently added and the total was not silently
rewritten. **Needs a product decision from أحمد:** either correct the
total to 680, or say where 38 more lessons belong (which levels, which
topics) to reach 718. Until he decides, every count in this project
(680) is the table's count, and the 718 figure is flagged wherever it
appears.

## 2. Product scope (§2) — module by module

| # | Module | State | Notes |
|---|---|---|---|
| 1 | Authentication / onboarding | **PARTIAL** | Welcome / SignIn / CreateAccount (4-step) / Profile / Settings exist. Local PIN only, no server, social sign-in disabled. No real accounts. |
| 2 | Role selection | **PRESENT** | CreateAccount step 3 (Choose Your Role). |
| 3 | Academic profile | **PRESENT** | Academic Information step in CreateAccount; Profile screen. |
| 4 | Home / dashboard | **PRESENT** | Real local progress (no demo persona). Level strip still derives from the 5 old levels — align to the 18-level index in a later pass. |
| 5 | Learning Path | **PARTIAL** | Shows 5 levels / 25 lessons. Phase A rewires it to 18 levels with correct per-level counts. |
| 6 | 18 curriculum Levels | **DONE in Phase A (index)** | 18 levels in the index; 25 full-content lessons remain (Stage C). |
| 7 | 680 lessons in the §3 table (document text claims 718 — see §1.1) | **INDEX DONE in Phase A** | 25 full lessons + 680 metadata records (status `draft`); Stage C = full content in batches. |
| 8 | Courses / content domains | **DONE in Phase A (index)** | 36 domain records C01–C36. (Specialty tracks are separate bundles, not domains.) |
| 9 | Lesson player | **PARTIAL** | LessonDetail renders sections + mark-complete. No audio, no offline download, no §5 fields. |
| 10 | Study Plan | **PRESENT** | StudyPlanScreen + planAgent (real plan from available lessons). Plans only over the 25 full lessons today. |
| 11 | Quizzes | **PARTIAL** | 9 sets / 54 questions (3 core sets × 30 Q + 6 specialty sets × 4 Q), MCQ single-answer only. No other §7 question types. |
| 12 | Exams | **MISSING** | No level exams, course exams, comprehensive exams, timed mode, or exam results. QuizRunner is practice-mode only. |
| 13 | Clinical Cases | **PARTIAL** | 6 real cases (DKA, STEMI, pulmonary embolism, appendicitis, stroke, hypoglycaemia) with vitals, questions, rationales. No deterioration events / decision-point branching (§8). |
| 14 | Skills Lab | **MISSING** | No structured skill records. SimulationLabScreen exists with 3 simulations (IV drip, GCS assessment, DKA fluids) — simulations, not §9 skill records. |
| 15 | OSCE preparation | **MISSING** | No OSCE stations, checklists, or readiness tracking. (C36 in the index reserves the space.) |
| 16 | Resources / Library | **PRESENT** | LibraryScreen + Diseases (222) + DKA care plan + calculators. |
| 17 | Notifications | **PRESENT** | NotificationsScreen + notificationAgent. Reminder stores toggle+time only — no real system notification fires. |
| 18 | Community | **PRESENT** | CommunityScreen + ForumScreen (local posts/replies/likes). |
| 19 | Messaging | **PRESENT** | MessagesScreen (Study Coach / NurseVerse / My Notes only — no real people). |
| 20 | Profile | **PRESENT** | ProfileScreen, device-wide progress. |
| 21 | Settings | **PRESENT** | SettingsScreen. |
| 22 | Progress / mastery analytics | **PARTIAL** | progressAgent (weighted progress, streak, milestones), Study Coach (SM-2), Adaptive Quiz (missed-first). No per-competency/domain mastery, no remediation plan, no OSCE readiness. |
| 23 | Search | **PARTIAL** | Per-screen search bars on 9 screens. No global cross-content search, no typo-tolerant or tag-based discovery. |
| 24 | Favorites / bookmarks | **MISSING** | No bookmark or favourite system anywhere. |
| 25 | Offline / low-bandwidth | **PARTIAL** | Everything is bundled, so the app works offline — but that **violates §12** (giant initial bundle, no lazy loading, no download manager, no streaming). Settings shows an info row only. |
| 26 | Admin / content QA infrastructure | **MISSING — REQUIRED, owner-requested** | No QA workflow, no content versioning, no approval states in the app (the `status` field exists only in the new index type). **أحمد (المالك) طلب صفحة تحكم Admin — see §10.** |

## 3. Curriculum (§3–§4) — the core gap

- Levels: the old data had 5 levels (old names: Foundations, Anatomy & Physiology,
  Microbiology & Infection Control, level 4/5 mixed). **Phase A adds the 18
  Master Command levels with exact §3 titles** (`src/data/curriculum/levels.ts`).
  The Learning Path now shows all 18.
- Lessons: 25 full-content vs 680 in the §3 table (the document text claims 718 — see §1.1). The 25 are real, bilingual, sectioned lessons —
  they are **not** placeholders, but they cover ~3.7% of the curriculum.
  **Phase A adds 680 metadata records** (real titles/objectives, status `draft`).
- Domains: **Phase A adds all 36 domains C01–C36** (`src/data/curriculum/domains.ts`).
  Specialty tracks (ICU, Emergency, Pediatrics, Obstetrics, Mental Health,
  Community — 6 tracks × 2 lessons) are **not** domains; they stay as-is.
- Lesson IDs: legacy scheme is `found-01`, `anat-01`, `icu-01` … — the Master Command
  scheme `NV-L01-001` **now exists for the 680 index records**. Both schemes coexist:
  legacy IDs keep working (catalog, progress, tests); new records use `NV-Lxx-yyy`.

## 4. Lesson engine (§5–§6)

- `Lesson` today: `id, level, levelName, unit, title, subtitle, subtitleAr, durationMin,
  sections[], quizSetId?` — **plus, since Phase A, the §5 fields as optional**
  (`levelId, domainIds, summary, estimatedMinutes, difficulty, learningObjectives,
  prerequisites, keyConcepts, clinicalPearls, safetyAlerts, commonMistakes,
  caseConnections, skillConnections, quizQuestionIds, examTags, competencyTags,
  references, status`; `sections` ≡ §5 `lessonSections`). The new
  `CurriculumLesson` metadata type carries the same §5 shape for index records.
- Content quality (§6): the 25 full lessons are real bilingual content. The 680 index
  records are **metadata only, status `draft`** — full content is Stage C, in batches,
  with safety review (Stage G). Nothing in Phase A claims a lesson is complete.

## 5. Assessment system (§7)

- Bank today: 54 MCQs, single-best-answer, 4 options, explanation + Arabic explanation.
  Missing question types: multiple-response, true/false, matching, ordering, clinical
  scenario, calculation, medication safety, prioritisation, delegation, SATA, OSCE prompts.
- Missing modes: lesson quizzes exist only where a `quizSetId` links; no level exams,
  course exams, comprehensive exams, timed exam mode, adaptive remediation beyond
  missed-first ordering.
- Stage D will grow the bank against the index (`quizQuestionIds` per lesson).

## 6. Clinical cases, skills, OSCE (§8–§9)

- Cases: 6 real, with vitals/labs/questions/rationales. Missing: deterioration events,
  decision-point branching, debrief structure (§8 full list).
- Skills: 0 structured skill records. Simulations (3) are interactive walkthroughs, not
  §9 skill records (indications, contraindications, equipment, steps, critical safety
  points, documentation, evaluation checklist, common errors, OSCE station version).
- OSCE: 0. Stage E (cases) and Stage F (skills/OSCE) are separate batches after content.

## 7. Mastery, search, offline, admin (§10–§12, §15)

- Mastery (§10): lesson completion + quiz best scores + flashcard mastery are tracked
  deterministically in ProgressContext. Missing: competency mastery per domain, weak-area
  detection, remediation plans, review scheduling beyond SM-2 flashcards, level/course
  completion rules against the 18-level index, OSCE readiness.
- Search (§11): per-screen only. No global search index.
- Offline (§12): bundled-everything today. The Master Command wants the opposite
  architecture (small shell, lazy-loaded remote/data-loaded content, explicit downloads).
  This is a **later architectural stage**, not Phase A — Phase A must not make the bundle
  worse: the 680-record index is metadata only (small), full content stays out of the
  initial bundle by design in Stage C.
- Admin/QA (§15–§16, §14): the 14 specialised pipeline agents (Curriculum Architect,
  Content Writer, Clinical Reasoning Reviewer, Medication Safety Reviewer, etc.) do not
  exist as code. The 6 local runtime agents (Study Coach, Adaptive Quiz, Progress,
  Plan, Notification, Challenge) are learner-facing, not content-pipeline agents.
  Stages B–H need the pipeline agents as review/validation steps, not as UI.

## 8. Design, accessibility, performance, testing (§1, §17–§21)

- Design: **MATCH** — theme tokens (`#04101F` / `#00E5FF`) and card language are the
  approved identity; Phase A changes no visuals and no navigation.
- Screens: all §17 families have a screen (31 screen files). Known honest limits remain:
  no photographic assets, local PIN auth, no real system notifications, no real people
  in messages/challenges.
- Accessibility (§19): no dedicated a11y audit has been run; touch targets and contrast
  follow the theme but are unverified.
- Performance (§20): `expo export --platform web` passed before Phase A; no bundle-size
  budget enforced; long lists are not virtualised (680 rows must NOT be rendered at once
  — Learning Path shows level summaries + expandable per-level lists).
- Testing (§21): 299/299 serial before Phase A; **314/314 after Phase A**
  (14 new curriculum-index tests + 1 new Learning Path test). The new checks
  cover: exactly 18 levels, exactly 680 lessons, no duplicate lesson IDs, no
  orphaned domain IDs, per-level counts vs §3, valid progression references.

## 9. What Phase A does — and does not do

**Does:** gap analysis (this file); 18 levels + 36 domains as data; 680 metadata records
(`NV-L01-001`…`NV-L18-xxx`, status `draft`, real titles/objectives); `Lesson` type
extended to §5 (optional fields); Learning Path wired to the 18 levels with correct
counts; verification tests; `tsc` + `jest --runInBand` green.

**Does not do:** full lesson content (Stage C), question bank growth (Stage D),
cases/skills/OSCE (Stages E–F), safety validation (Stage G), publishing (Stage H),
global search, offline architecture, bundle optimisation, GitHub upload
(deferred by the user — local only).
**The Admin / Owner dashboard (§10) is documented here, not built in Phase A.**

## 10. Admin / Owner dashboard — required unit (Master Command §2 item 26 + §14)

**Requested by أحمد, 2026-12-03:** he is the Owner and wants a control page.
**Not built in Phase A** — documented here as a coming phase, to be built after
Phase A and before the publishing controls are usable (Stage G/H).

### 10.1 What it must do

1. **Approve / reject lessons and content (quality review).** A review queue over
   every content record that carries a `status`: lessons (`draft → review →
   approved → published`), questions, cases, skills. Approve moves a record one
   step forward; reject sends it back to `draft` with a reason note. The learner
   app must only ever show `published` records (plus the owner's own preview).
2. **Publish control.** The four-state pipeline from §14 (draft → review →
   approved → published) with an explicit owner action at each gate. No record
   may reach learners without the owner's approval. Batch approve per level is
   allowed; silent auto-publish is not.
3. **Platform statistics.** Counts of lessons (by status and by level), questions
   (by type and by domain), cases, skills, decks; learners (registered profiles
   on the device / accounts when a backend exists); progress aggregates
   (completions, quiz accuracy, streaks) — all from real local data, never
   invented demo numbers.
4. **Content management.** List / edit / retire levels, domains, cases and
   skills; edit a lesson's metadata (title, summary, objectives, domains,
   difficulty, minutes); reassign a lesson's domains; see at a glance which
   levels are complete, in review, or still drafts.

### 10.2 Owner-only access — exclusive to أحمد (his explicit clarification)

- **Entry is exclusive to the Owner alone.** No other user may open the page or
  even see that it exists.
- **Hidden entry:** the Admin entry point does **not** appear in the general
  navigation (no tab, no More-screen row, no Home tile). It is reached only
  from Profile / Settings through an owner-only path (e.g. a discreet entry
  visible only after owner verification).
- **Owner identity verification:** entry requires proving owner identity first
  (owner PIN / owner credential, distinct from the learner's local PIN).
  Verification happens before anything admin is rendered.
- **Denial without disclosure:** any unauthorised access attempt is met with a
  generic refusal (e.g. "not available") that **does not reveal the page
  exists** — no "Admin" label, no "you are not the owner" message, no
  redirect that leaks the route name.
- **Dependencies this creates (do not build in Phase A):** a role/owner flag in
  the profile state (today: local PIN only, no roles — CreateAccount step 3
  collects a role but nothing enforces it); an owner credential separate from
  the learner PIN; a navigation guard that blocks the Admin route for
  non-owners and renders the generic refusal instead.

### 10.3 Where it sits in the pipeline (§14) and in navigation

- **Pipeline place:** the dashboard is the working surface for **Stage G**
  (safety/quality validation) and **Stage H** (publish approved content). It
  must exist before Stage H can run — a publish step with no approval UI is
  not a gate.
- **Build order:** after Phase A (it reads the index and its `status` field),
  alongside or just before Stage C batches start producing reviewable content
  (a review queue with nothing in it is useless; content with no queue is
  ungoverned). Minimum viable Admin: review queue + approve/reject + publish
  gate; stats and full content management follow.
- **Navigation place:** `ProfileScreen` / `SettingsScreen` → owner-verified
  entry → `AdminScreen` (new stack screen, not a tab). Never linked from
  Home, Learn, More, or any learner-facing surface.

### 10.4 Acceptance (when it is built)

- Non-owner users cannot discover the page from any navigation surface.
- An unauthorised attempt shows only a generic refusal; the route name and
  the word "Admin" never appear to a non-owner.
- Only `published` content is visible to learners; a rejected record never
  leaks into the Learning Path, search, or quizzes.
- Every status change is recorded with who/when (owner identity + timestamp),
  so a record's history is auditable.
