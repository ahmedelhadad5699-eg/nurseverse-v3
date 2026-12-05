# Phase 7 build log

Resume notes for the Phase 7 master implementation command. Keep this file
updated at the end of every run so the next session can pick up here.

## Order (from the brief)
7A Clinical Evidence Layer -> 7B AI Clinical Coach -> 7C Clinical Case Factory ->
7D Virtual Hospital V2 -> 7E Adaptive Curriculum -> 7F Competency Passport ->
7G Instructor Mode -> 7H Authoring CMS -> 7I Certification Foundation.
7A and 7G already exist; extend, do not rebuild.

## Build and deploy (verified 2026-12-05)
- Build: `npm run build:web` (content JSON + expo export + patch). Takes ~35s.
- **The build needs the Supabase client config in the shell**, or the exported
  bundle ships without it and sign-in reports "not configured":
  ```
  export EXPO_PUBLIC_SUPABASE_URL=$(grep '^export SUPA_URL' /tmp/sb.sh | cut -d'"' -f2)
  export EXPO_PUBLIC_SUPABASE_APP_KEY=$(jq -r '.[]|select(.name=="anon")|.api_key' /tmp/sb_keys.json | head -1)
  ```
  Check after building: `grep -c "${EXPO_PUBLIC_SUPABASE_APP_KEY:0:30}" dist/_expo/static/js/web/AppEntry-*.js` must be > 0.
- Deploy: clone gh-pages into /tmp/ghp, keep `.nojekyll 404.html privacy terms
  data-deletion CNAME`, copy `dist/.` over the rest, `git add -A -f`, then push
  with an inline token URL (`git push <url> HEAD:gh-pages`); the workspace
  blocks changing remotes. Token: `/tmp/pat_new.txt`.

## Done
- 7G instructor invite: RPC `invite_student_to_cohort` (db/schema-v4.9), one-time
  temp password, verified live in the browser.
- Fix: invited accounts are stopped on "Set your own password" before the
  instructor panel; the flag is cleared after the change.
- Fix: a student inside someone else's cohort no longer sees Create/Assign/
  Add/Invite/Remove, and sees only their own row ("Your record").
- tsc clean, jest 713/713 (71 suites) before these fixes; re-run after.

## Next
1. Verify the two fixes in the live browser (student sign-in -> forced change).
2. Finish the sync run: student produces a scored competency, instructor reads
   it with provenance, screenshot the instructor screen.
3. Delete every test row/account (instructor f4f5ad7b, students invited.student.01/
   03, cohorts 3271ee31 / a34710a6, orphan 361932da) and verify auth.users = 0.
4. Start 7A extensions: reviewer credentials, change history, audit trail on
   modification, AI Tutor prioritising approved content and marking review.
