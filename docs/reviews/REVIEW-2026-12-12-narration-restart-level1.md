# Narration restart — verified Level 1 (2026-12-12)

Ahmed resumed voice: complete it, 100% match per lesson, fixed phrases/repeated
words saved in an external audio library.

## Why narration was off
Withdrawn 2026-12-10 (gh-pages fe07b54): word-proportion splitting bled across
lessons (NV-L07-031-en opened with hypokalemia). Index emptied; old tracks do
not match current/fixed scripts, so they were NOT restored.

## Script audit + fix
See REVIEW-2026-12-12-narration-match-phrase-library.md. Generator fixed:
every section represented in both languages (3,094/3,094), punctuation per
point, AR fallback where keyPointsAr missing. Zero invented numbers.

## External phrase library
~/workspace/tools/nurseverse-voice-library/ (outside app bundle/gh-pages):
phrases.json (7 templates/lang x751, repeated sentences/words/terms,
abbreviations, cache keys), recorded fixed-phrases-en/ar.mp3 in the fixed
original voice, verified tracks, anchored-split pipeline.

## Generation today (free tier, fixed original voice only)
10/10 daily requests used: 2 phrase-library + 8 lesson batches (8 lessons
each). Level 1 complete EN 32/32, AR 31/32. NV-L01-028-ar withheld: TTS
inserted 4 fake lessons (Portable Informed Consent, Formal..., Setting
Limits, Stress Management x2) inside that batch; real tracks around them
were extracted by transcript anchors, the contaminated one quarantined.

## Verification (100% match gate)
Transcript-anchored split at the fixed intro anchor (faster-whisper word
timestamps; EN tiny, AR small), per track intro+title+outro checked against
the lesson. 63/63 published tracks verified. Word-proportion splitting is
banned.

## Published + live verified
gh-pages audio batches + index last (5f6fb90). Live audio/index.json =
32 lessons / 63 tracks, sample track 200, live-smoke 11/11, shell v81.

## Remaining honestly
1,502 - 63 = 1,439 tracks. At 8 lessons/request and 10 free requests/day on
the connected key (~64 tracks/day after phrase work), ~23 days. More free
keys in voice-engine would shorten this proportionally. Daily continuation:
generate next level batches, anchored-split, verify, publish index last,
never publish unverified or fake-inserted tracks.
