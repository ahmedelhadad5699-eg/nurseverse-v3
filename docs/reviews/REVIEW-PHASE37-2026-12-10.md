# Phase 37 review — all-factor polish (2026-12-10)

Owner order: «يلا كملوا» — keep raising all factors toward 10.
No voice creation. No fake users/reviews/data.

## What shipped (live, cache v37, gh-pages index-last 9fdf743)

- **Education/content**: NCLEX pathway is now gap-weighted (weakest
  categories get more weeks, spaced), re-tests adapt the previous plan
  instead of wiping ticked lessons (perfect category stays ticked,
  still-weak returns as review), and a catch-up headline states
  on-track/behind honestly with the next task. Wired into
  NclexDiagnosticScreen with bilingual explanation from the learner's
  own scores only.
- **Design/global**: complete OG/Twitter cards with real icon, en_US +
  ar_EG locales, `lang="en" dir="ltr"` enforced, bilingual skip-link,
  color-scheme dark, telephone auto-link off, deduped head tags;
  flashcard screen-reader labels now include Arabic (RTL direction);
  NaN progress clamps to 0 instead of "NaN%"; PWA manifest
  display_override.
- **Tech reliability**: offline pack download per-attempt timeout
  (fetch + body) with honest failure reporting; evidence store
  sanitizes corrupt records and serializes concurrent writes so
  records are not lost; data-export redaction no longer strips learner
  fields like pinnedPostIds/secretionNotes, invalid-date filename safe.

## Verification

- tsc clean repo-wide. Targeted jest 58/58 (pathway, accessibility,
  contentCache, evidence, localData, navigation).
- Build succeeded; only 3 JS chunks were new vs live; published in
  small batches, index last. Live after CDN propagation: new AppEntry,
  sw shell-v37, skip-link present, all 53 screen chunks HTTP 200.
- Ahmed's phone via the link remains the decisive check for pages.

## Honest evaluation

Content 9.5, education 9.8, design 8.8 → **8.9**, technology 9.4 →
**9.5**, community 3.6, monetization 3.2, global 7.1 → **7.2**.
Overall **7.3/10**.
Not 10: human clinical review after completion, zero real users, no
payment decision — these hold community/monetization/global down and
cannot be faked.
