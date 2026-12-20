# Phase 22 — Onboarding, study reminders, accessibility

Scope: onboarding improvement + study-plan reminders/notifications
(local, honest, permission-gated) + accessibility audit fixes.
Additive only; identity tokens unchanged; no publish/dist/audio in
this track.

## What was there before

- Settings "Learning Reminders" was a stored preference only — copy
  said "no system notification yet … ready for the reminder worker".
- In-app Notifications were derived from real state, but Smart Review
  dues (`reviewItems`) were never passed to `buildNotifications`, so
  they never appeared; tapping one would also have been a dead tap
  (no `Review` route handling in the screen).
- No first-run guidance after account creation: Home had missions but
  no obvious first steps for a brand-new learner.
- Accessibility was already strong (labels/roles on pressables,
  AA-audited muted tokens, focus-visible outline, reduced-motion in
  Nura/auth screens); the audit found selected-state and touch-target
  gaps listed below.

## Study reminders (src/reminders/)

- `studyReminders.ts` — pure scheduling/content/status logic:
  armed check, next fire moment, 4-hour same-day catch-up window,
  once-a-day dedupe, bilingual content from real due/streak counts
  only (no invented numbers), honest status per permission state.
- `reminderWorker.ts` — Web Notifications API via service-worker
  registration when available; permission requested ONLY from an
  explicit learner tap; scheduler runs while the app is open,
  re-reads settings each cycle, re-checks on visibility return,
  stores last-fired day on-device, notification `tag` collapses
  duplicates. `public/sw.js` gains a `notificationclick` handler
  that focuses/opens the app.
- `ReminderCard.tsx` — real permission state + next reminder moment,
  explicit Enable tap, real test reminder, local-only limit stated
  in copy ("no push server … cannot wake a closed app").
- Wired: scheduler mounted in `App.tsx` behind
  `FEATURE_FLAGS.studyReminders`; card in Settings (reminder section,
  replacing the "preference only" copy; turning the switch on is the
  explicit permission-asking action) and compact on Study Plan.
- New storage key `@nurseverse/reminders/last-fired/v1`, added to the
  local-data inventory (export/erasure).

Honest limit: without a push server a reminder cannot fire while the
app is fully closed. That needs a backend decision, not a fake claim.

## Onboarding (src/onboarding/)

- `OnboardingChecklist` on Home (behind
  `FEATURE_FLAGS.onboardingChecklist`, held until diagnostic state is
  known): four real first steps — NCLEX diagnostic, first lesson,
  study plan, reminders armed + permission granted — each done only
  from real state, each row a real destination, dismissible,
  self-hiding when complete. Bilingual, progress announced.
- New storage key `@nurseverse/onboarding/v1`, in the inventory.

## Accessibility fixes

- Study Plan: mode chips and day chips announce `selected` state;
  day chips get full labels (weekday/date/today/tasks done); mode
  chips and the Notifications bell reach 44pt; hero title is a header.
- Notifications: filter chips announce selected state + real counts
  and reach 44pt; "Mark all read" reaches 44pt; rows announce
  "Unread." plus title/body.
- kit2 BrandMark image is decorative-hidden (wordmark carries the
  name; screen readers no longer meet an unlabelled image).
- New components: 44–56pt targets, header roles, progressbar values,
  live-region status messages, decorative icons hidden.

Audit method: JSX-aware scan of every Pressable/Touchable/TextInput/
Switch/Image for label/role (only decorative-hidden images and
spread-prop CTAs flagged), icon-only pressable scan (none unlabelled),
contrast tokens already AA from phases 8/9, focus-visible already in
the web shell. Remaining known gap: role-only pressables rely on
their visible text child, which is announced — acceptable, not
changed wholesale.

## Verification

- New tests: `src/reminders/studyReminders.test.ts`,
  `reminderWorker.test.ts`, `reminderCard.test.tsx`,
  `src/onboarding/onboarding.test.ts` (scheduling, catch-up, dedupe,
  permission gating, honest copy, checklist state).
- Affected suites pass: settings, localData (key count 19 → 21),
  featureFlags, notificationAgent, studyPlanMessagesNotifications,
  navigation (alone), phase2Screens.
- `tsc --noEmit`: no errors in this track's files. (Unrelated
  in-flight `src/certificates/completionCertificates.test.tsx` from a
  parallel track currently errors — not touched here.)
- Not done here: publish, dist build, audio, live-browser permission
  prompt check (needs the parent/browser track after publish).
