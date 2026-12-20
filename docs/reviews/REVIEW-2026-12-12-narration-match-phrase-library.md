# Review 2026-12-12 — Narration script match audit + phrase library

Scope: scripts/phrases only. No audio generated, nothing published, no
platform code changed except `scripts/narration/gen_scripts.py` (below).
Live `audio/index.json` being empty is the intentional 2026-12-10
withdrawal (gh-pages `fe07b54`, 1,099 mismatched tracks removed; restore
point `10470eb -- audio/`). Narration stays off until the index is rebuilt
from verified tracks only.

Method: read `gen_scripts.py` / `split_batch.py` as text; independently
re-implemented the generator logic against `dist/content/chunk-*.json`
(19 chunks, 751 openable lessons, 18 levels + 33 legacy in chunk-0) and
compared (a) stored scripts `~/workspace/tmp/narration/scripts.json`
(2026-12-07), (b) regeneration with pre-fix logic on current content,
(c) regeneration after the fix. Outputs in `.voice-audit/`
(`scripts-regenerated-current-logic.json` = pre-fix,
`scripts.json` = post-fix). Voice lock unchanged: original voice-engine
(Gemini TTS) voice, EN/AR separate, free only.

## Verdict

Script *text* was never cross-contaminated — every point came from its own
lesson and no number was invented — but scripts did **not** match lessons
100%: every lesson silently lost its last section(s), 13 lessons' Arabic
covered different sections than their English (one Arabic script had no
body at all), and stored scripts were stale for the 33 legacy lessons.
Separately, `split_batch.py` is the root cause of the published-track
bleed that forced the withdrawal. Generator fixed and re-verified;
split/verification must change before any track is republished.

## Findings (pre-fix, current content)

1. **Last section(s) dropped in 751/751 lessons.** Selection was
   "first 2 keyPoints per section, cap 6"; lessons have 4–8 sections, so
   sections represented were EN 2,253/3,094 and AR 2,250/3,094 — the final
   section was never narrated. Key points selected: EN 4,506/9,377
   (48.1%), AR 4,500/9,240 (48.7%).
2. **EN/AR covered disjoint sections in 13 lessons.** 44 sections in 13
   legacy lessons have no `keyPointsAr` (found-01/02, anat-01/02,
   micro-01/02, cardio-01/02/03, pharm-01, crit-01/02/03), so
   AR started at a later section while EN covered sections 1–3.
   Worst case `crit-02` (DKA): all 6 sections lack `keyPointsAr`, so the
   Arabic script was intro + subtitle + outro with **zero lesson body**
   and an empty "وافتكر دايماً:".
3. **Run-on points:** 4,503/4,506 EN and 4,497/4,500 AR selected key
   points had no terminal punctuation, so the body reached TTS as one
   mega-sentence — poor prosody and almost no sentence pauses for the
   splitter's silence detection.
4. **Stored scripts stale:** vs pre-fix regeneration on current content,
   EN differed for 33 lessons (all legacy; their summaries were added
   after 2026-12-07, so stored EN has "Here is the big idea." followed by
   nothing — summary present in only 718/751 stored scripts) and AR for
   25. 26 EN and 66 AR currently-selected points are absent from the
   stored scripts. Any recovered audio therefore does not match current
   lesson content for those lessons.
5. **No contamination / no invented numbers (the good news):** all
   selected points belong to their own lesson (0 foreign); numeric tokens
   not present in the lesson source: EN 0/915, AR 0/819. 21 EN / 14 AR
   key-point texts are legitimately shared between lessons in the source
   content itself (24 EN / 15 AR selections), e.g. "Assess on admission
   and after any change" ×3 lessons. All 751 EN and 751 AR scripts are
   unique; EN title + summary present 751/751.
6. **Coverage limits by design (decision needed, not silently changed):**
   learning objectives narrated verbatim 0/2,275; case study 0/751;
   section bodies not narrated. AR "big idea" is only `subtitleAr`
   (avg 5.5 words vs EN summary 29.9) because lessons have **no
   `titleAr` and no `summaryAr` (751/751)** — the Arabic track speaks the
   English title twice. Fixing that needs Arabic title/summary data, not
   invented translations in the generator.

## Fix applied to `scripts/narration/gen_scripts.py` (smallest change)

- Round-robin key-point allocation across sections, emitted in section
  order; cap stays 6 for 4–6-section lessons, 7–8-section lessons get one
  point per section. Same track length, every section narrated.
- Terminal punctuation added to each point/summary/subtitle.
- AR sections without `keyPointsAr` fall back to the first sentence of
  their own `bodyAr` (derived, never invented); golden rule then uses
  `subtitleAr` instead of repeating a long case sentence.
- Output directory is created if missing. Data gaps documented in the
  module docstring.

Re-verified post-fix (`.voice-audit/scripts.json`): 751 EN + 751 AR
scripts; sections represented 3,094/3,094 in both languages, all-sections
lessons 751/751; points selected 4,512 per language; EN 93,898 words
(median 121/track), AR 67,302 (median 87); numeric tokens not in source
EN 0/877, AR 0/813; unique scripts 751/751 each; `crit-02` AR now has a
full body. **Consequence:** all 1,502 script texts changed (punctuation +
selection), so previously recorded/recovered audio does not match these
scripts — do not publish recovered tracks against them.

## Why published tracks bled: `split_batch.py`

Boundaries were estimated by word proportion across a multi-lesson batch
WAV, then snapped to the nearest detected silence within ±10 s. That is
structurally unsafe:

- ±10 s is ~21% of a median EN track (~48 s) / ~25% of AR (~40 s) —
  up to ~25 words stolen from or given to a neighbour. This exactly
  matches the withdrawal examples: `NV-L07-031` (Hyperkalemia) opening
  with Hypokalemia = tail of previous lesson `NV-L07-030`;
  `NV-L09-023` bleeding into Hip Fracture = next lesson `NV-L09-024`.
- Word count is a weak duration proxy: numbers, ranges, units and
  abbreviations ("36.5–37.5 °C", "SpO2", "mmHg") speak far longer than
  one word; speaking rate varies; errors accumulate across a batch, so
  later lessons drift most (batch size grew 4 → 8 → planned 20).
- The `<short pause>` separators between lessons are not counted in the
  word proportion, adding unknown offset at every boundary.
- Pre-fix scripts had almost no sentence punctuation, so silence
  candidates were sparse/irregular; the nearest silence is often an
  intra-lesson pause, not the lesson boundary.
- Splitter reads word counts from the *current* `scripts.json`, not the
  batch text actually sent to TTS — regenerating scripts between
  recording and splitting silently corrupts every boundary. No
  monotonicity check, no duration sanity check, no verification at all.

## Required verification before narration returns

1. Prefer **segment assembly** from the phrase library (below), or
   transcript-anchored splitting: transcribe the batch WAV locally
   (faster-whisper, free), find each fixed intro anchor
   ("Welcome to NurseVerse" / "أهلاً بيك في نيرسفيرس") + title in the
   timestamped transcript, and cut there — never word proportion.
2. Per track, transcribe first ~12 s + last ~6 s; require normalized
   fuzzy match of intro + that lesson's title (AR: English title, until
   `titleAr` exists) and of the outro phrase; check duration against
   word count (plausible WPM band) and silence at both edges.
3. Quarantine failures with reasons; rebuild `audio/index.json` from
   verified tracks only; keep a verification manifest (lesson, lang,
   script hash, transcript excerpt, pass/fail) outside the bundle.
4. Decide explicitly: re-record from post-fix scripts (recommended;
   recovered tracks match neither current content for 33 lessons nor the
   fixed selection) vs verify-and-reuse recovered tracks against the old
   scripts, accepting the dropped-section defect.

## External phrase library

Built at `~/workspace/tools/nurseverse-voice-library/`
(`phrases.json` + `README.md`), outside the app bundle/gh-pages:
7 fixed templates per language (751 occurrences each), repeated exact
sentences (EN 17 types / AR 9), top n-grams, top-300 words, clinical
terms and 202 abbreviations with counts, and cache-key design
`sha256(lang|voice|normalized_text)[:16]`.

Sentence accounting: EN 11,282 occurrences / 8,268 unique (3,014
duplicates); AR 9,771 / 7,515 (2,256 duplicates) — almost all duplication
is the fixed templates plus the golden-rule repeat of point 1.
Fully-static sentences are 20 EN words/track (16.0% of all EN script
words) and 14 AR words/track (15.6%): record once, splice everywhere,
reuse point-1 clip for the golden rule. Saving is TTS quota
characters/time (~15,020 EN + 10,514 AR word-occurrences) and larger
batches; whole-request savings only with segment-level caching.

## Open items for owner/council

- Add `keyPointsAr` to the 44 sections / 13 lessons above (then the
  bodyAr fallback becomes unused), and decide on `titleAr`/`summaryAr`.
- Decide whether objectives/case should be narrated (lengthens every
  track) — currently 0% by design.
- Approve post-fix scripts as the recording source before any generation;
  keep narration off until the verification gate above passes.
