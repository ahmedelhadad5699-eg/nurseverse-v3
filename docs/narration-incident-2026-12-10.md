# Narration incident, 2026-12-10

## What happened

The live site served lesson narration that taught a different lesson. Two
published tracks were decoded and transcribed independently of the build:

- `audio/NV-L07-031-en.mp3.b64` opened with the whole hypokalemia lesson,
  including its IV potassium instructions, then started the hyperkalemia
  lesson and did not finish it.
- `audio/NV-L09-023-ar.mp3.b64` started mid-title and crossed into hip
  fracture.

`audio/index.json` listed 1,099 tracks across 693 lesson IDs. The fault was
not in a handful of files: the mapping between files and lessons was wrong
across the set, so nothing in it could be trusted.

## Root cause: the batch splitter

`scripts/narration/split_batch.py` takes one long batch WAV and cuts it into
per-lesson MP3s. It works out where to cut by **word proportion**: it counts
the words in each lesson's script, assumes speaking rate is constant across the
whole batch, and computes a cut point as `duration * words_so_far / total_words`.
It then looks for a silence within **10 seconds** of that estimate and cuts at
the middle of it, falling back to the raw estimate when it finds none.

Nothing checks what actually landed in each file. Three failures follow
directly:

1. Speaking rate is not constant. A slow or emphatic passage shifts every
   later boundary, and the error accumulates across the batch.
2. A 10-second search window around a guess will happily snap to the wrong
   silence, so a track can start mid-sentence or swallow the next lesson's
   opening. This is exactly the hypokalemia-then-hyperkalemia file.
3. The filename is assigned from the position in the list, not from the
   audio. So a boundary error silently renames one lesson's audio as another's.

**Do not rebuild narration this way.** Cutting by proportion and snapping to
the nearest silence produces files that are individually plausible and
collectively mislabelled, which is the worst failure mode for a clinical
product: the learner hears a confident, correct-sounding lesson about the
wrong subject.

A rebuild needs one synthesis call per lesson (so the file is the lesson, not a
slice of a batch), or failing that, forced alignment against the known script
plus a transcript check per file. Then every track must be transcribed and
compared against its own lesson's title and key terms before it is accepted,
and only reviewed tracks may appear in `audio/index.json`.

## What was done about it

- `audio/index.json` was replaced with an empty index and the 1,099 published
  tracks were removed from the served tree, then purged from the history of
  `gh-pages`, `backup/gh-pages-live-phase34-f5a137e` and the tag
  `live-phase34-f5a137e` (`git filter-repo`, path `audio/*.mp3.b64`). `main`
  was not rewritten.
- `sw.js` cache `nurseverse-v3-shell-v34` -> `v35`: activation purges every
  cached `/audio/` response from `nurseverse-v3-content-v1`, and `/audio/`
  requests are network-only, so a track a learner already downloaded cannot be
  replayed from the device.
- `scripts/narration/allowlist.json` plus `scripts/narration-guard.mjs`: the
  index may only name tracks on the reviewed allowlist. While the allowlist is
  empty, the index must be empty and no tracks may be published. `build:web`
  runs the guard on `dist`, so a local build cannot publish narration either.
- `.github/workflows/narration-guard.yml` checks the published `gh-pages`
  branch hourly, withdraws anything off-list, and goes red, because the branch
  is published by an outside build that does not run this repository's
  workflows.

Narration stays off until the voice pipeline is rebuilt and tracks are
reviewed. An allowlist entry needs a named human reviewer; clinical figures in
narration are not approved by any automated check.
