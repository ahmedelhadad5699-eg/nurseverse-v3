# Phase 21 Review — 2026-12-08 (root-cause treatment of the low evaluation)

Owner question: why is the evaluation low, and treat the causes.
Phase 20 built scores: content 7.8, design 8.0, pedagogy 8.3,
tech 8.8, community 2.3, monetization 3.0, global 6.5 → 6.3 built /
6.1 live. Built additively on the uncommitted Phase 19+20 tree.
**NOT published** (another agent is publishing Phase 19 + voice;
`dist/` and audio untouched by this phase).

## Why the score is low — cause → fix

| # | Cause (measured) | Fix this phase | Still capped by |
|---|---|---|---|
| 1 | Per-option rationales covered 24 of 8,746 questions (0.27%) — a sample, not depth | +2 full sets: Sepsis `quiz-NV-L09-042` + Anaphylaxis `quiz-NV-L14-016` → 48 questions, 192 bilingual rationales + vignettes, no Q/A change, no doses (test-enforced) | 8,698 questions remain; scale set-by-set, safety topics first. Overlay is in the JS bundle (~17 KB/set) — move it into per-level chunks in the bundle-split task |
| 2 | Spaced repetition covered 62 cards / 5 decks against 751 lessons | Flashcards derived from every lesson's own bilingual section key points (`src/data/lessonFlashcards.ts`): **3,048 cards across 750/751 lessons**, stable ids, FSRS grades + mastery reuse, "Flashcards from this lesson" CTA, honest count on the Flashcards screen. 44/3,092 sections skipped (Arabic key points missing/misaligned — never half-translated); the one lesson with no derived deck is crit-02 DKA (no Arabic key points at all; already covered by hand-written deck-dka, CTA hidden there) | Card quality = key-point quality; human clinical review |
| 3 | Desktop: PageShell (20 screens) stretched edge-to-edge while ScreenShell capped at 960 — two behaviours in one app | PageShell + DetailFrame now share the capped centred column (`CONTENT_WIDTH.standard`), responsive gutter/title, phone layout byte-identical (gutter 16, title 21); pure `pageShellLayout` unit-tested | Visual check on a real wide window after publish |
| 4 | Community 2.3: server tables not applied **and** a real client gap — schema v5.6 created `forum_stories` claiming tables "match the client calls exactly", but no client call for stories existed; applying the SQL would have changed nothing | Stories sync client (`publish/fetch/deleteRemoteStory`, `mergeRemoteStories`) with the same honest-failure contract, SQL-mirroring limits, wired into StoriesQaPanels (fetch+merge on open, publish on add with server-id adoption, delete server copy, copy follows a real `storiesSynced` flag). Stale comments corrected. Client is now complete for posts/replies/likes/reactions/follows/shares/stories/groups | **Ahmed:** Supabase ownership + apply v5.4 then v5.6 + auth URLs (below). Real users |
| 5 | Monetization 3.0: gates existed but named no next action, so it was a score, not a plan | Every commerce blocker now carries an exact bilingual next step + owner (`nextStepEn/Ar`), rendered in OwnerCommerceCard. No fake payment, no price presented as payable, flags stay off | **Ahmed:** sell decision + payment provider (costs money → explicit approval under free-only) + legal/tax (below) |
| 6 | Tech: single ~8.49 MB bundle, split unverifiable without touching `dist/` during publish | `scripts/bundle-audit.mjs` (read-only, never touches dist): catalog-index 864 KB, screens 1,222 KB, questionDepth 70 KB in bundle; enrichment 2,094 KB correctly out; curriculum 19 MB in level chunks. Guards exit non-zero if enrichment enters the web path or a screen imports the full catalog (both currently clean) | Split itself = its own build-verified task after publish: lazy screens + questionDepth into level chunks, before/after measured with this script |

## Verification

- `tsc --noEmit` clean.
- Full jest: **178 suites, 1,629 tests; 1,628 passing** (Phase 20:
  176 / 1,619). The one failure is `nclexDiagnosticScreen` timing out
  under parallel load; it passes alone (6/6) — same flake class as
  Phase 20's phase3 timeout. New: lessonFlashcards (2), PageShell
  layout (2), stories sync (5), monetization next steps (1);
  questionDepth coverage assertions updated 24/2 → 48/4.
- No web build, no gh-pages, no audio, no content-chunk regeneration.
  Identity tokens only; EN first / AR underneath; zero fake data,
  dead buttons, Q/A changes or invented doses.

## Council re-evaluation (honest, built-not-live)

Content ~7.9 (depth doubled but still 0.55% of questions),
Design ~8.2 (desktop unified), Pedagogy ~8.6 (62 → 3,110 cards,
every lesson in spaced repetition), Tech ~8.8 (audit + guards, split
still owed), Community ~2.5 built (client complete, server still
off — no users, no sync claimed), Monetization ~3.2 (plan with named
steps, still zero revenue capability), Global ~6.6 → overall
**~6.5/10 built, still 6.1 live** until 19+20+21 publish and verify.
The two lowest scores are no longer code problems; they are owner /
real-world gates, listed exactly below. No fake users, reviews,
payments or scores were created.

## Unfixable here — exact steps for Ahmed

1. **Supabase (community + login):** confirm the project is under
   your account (or migrate it, `docs/SUPABASE-MIGRATION-TO-OWNER.md`);
   in the SQL editor run `db/schema-v5.4-community-competitions.sql`
   then `db/schema-v5.6-forum-social.sql`; set Auth Site URL +
   Redirect URL to the platform URL; Google consent screen
   *In production*; Meta app *Live*. Then tell Muse — sync and
   social login get verified live, no code change needed.
2. **Clinical review (content ceiling):** a named human clinician
   reviews content; until then everything stays labelled draft and
   must not be marketed as certified. Outreach replies are pending.
3. **Monetization decision:** choose what sells first; a payment
   provider costs money, so it needs your explicit approval against
   the free-only rule, plus business/legal/tax setup in your name.
   Muse wires checkout only after that, behind the build flag.
4. **Real users:** community/global scores cannot rise honestly
   without real learners; no seeded users will be created.
5. **Publish:** Phase 19 + voice is with the publishing agent;
   20+21 ride the next publish with regenerated content chunks,
   then live verification before any score is called live.
