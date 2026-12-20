# GitHub Actions workflows — sync alternative

The Muse GitHub App used for publishing does not hold the `workflows`
permission, so `.github/workflows/*.yml` cannot be pushed through it
(GitHub rejects workflow-file changes from apps without that permission).
The workflow files in this repo are the source of truth; sync them by
one of these owner routes (no project data leaves Ahmed's GitHub):

1. **GitHub web UI (fastest):** open the repo → `.github/workflows/ci.yml`
   (and `android-apk.yml`) → Edit → paste the repo copy → Commit to main.
2. **Owner local clone:** `git add .github/workflows && git commit && git push`
   from Ahmed's own machine/account.
3. **Grant permission:** repo Settings → GitHub Apps → Muse → grant
   Workflows (read/write) if offered, then publishing can sync them.

Until synced, CI on GitHub may run the older workflow version; local
`npm run verify` (lint + format check + full jest) is the gate that
counts, and no workflow ever deploys (publishing stays on the agreed
pipeline with Ahmed's go-ahead, AGENTS.md rule 7).
