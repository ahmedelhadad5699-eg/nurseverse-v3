# Phase 6.5 — production hardening status

Read on 2026-12-05 against the deployed site and the live Supabase project
`tqdoaoubsiidslemwnpf`. Tests: 683 in 66 suites, `tsc` clean.

## 1. Do not rebuild

Nothing was rewritten. Every change below is additive or a defect fix found by an
audit, and each one ships with tests. Working systems that were not touched: PWA
shell, Exam Centre, 8 competencies, the 9 AI agents and the orchestrator, the 4
scenarios, the 4-bed/90-minute hospital, the 4 skills, the content bundle.

One defect found and fixed by the stress tests: a scenario rule without a `test`
function crashed the whole debrief. `finishRun` now skips it and `validateScenario`
reports it.

## 2. AI security — done

See `docs/ai-security.md` for the control list and the live verification table:
no key in the browser bundle, 401 without the project key, 413 over 12,000
characters, 429 at the 21st request in a session hour, 1500/day cap, fixed
server-side safety policy, 20 s timeout with one retry, safe error codes, usage
ledger with no prompt text, and `anon` denied on `ai_usage`.

## 3. Supabase audit — done

See `docs/supabase-audit.md`: 16 tables, RLS on 16, 15 policies, user tables
keyed to the signed-in user, content tables read-only, and unauthorised read and
write attempts rejected with 401. Not tested: cross-user isolation with two real
accounts, which needs Supabase Auth wired first.

## 4. Clinical validation workflow — done

`src/engine/clinicalReview.ts` implements DRAFT → CLINICAL REVIEW → SAFETY REVIEW
→ APPROVED → PUBLISHED → RETIRED with reviewer, date, source, version, notes and
full change history. Rules enforced by tests: no stage may be skipped, each stage
needs the right role, retirement needs a reason, and approved content cannot be
edited in place — a revision starts a new version back at draft and keeps the
earlier approvals in history.

The 4 skills and 4 scenarios are registered in `src/data/clinicalRegistry.ts` and
all 8 are `draft`, labelled REVIEW REQUIRED.

## 5. Evidence layer — partly done

Lessons and questions carry source, reference, version, review status, reviewer,
review date, learning objective and competency mapping through
`src/content/evidenceMeta.ts`. Content with no recorded source says "source not
recorded" rather than inventing one, and coverage is measurable per content set.

Skills, scenarios and simulation events already carried governance; they are now
also mapped into the review workflow.

Done in the app: the analytics screen carries a Clinical validation panel with
stage counts, the eight registry rows and lesson source coverage, plus a reviewer
form (name and date) and a "Record decision" action per row. A decision is refused
when the workflow refuses it, and the decision is stored on the device
(`@nurseverse/clinical-reviews/v1`), so a record that was moved to clinical review
stays there. Verified live at 412px: entering a reviewer name and pressing the
button moved one skill from draft to clinical review, and the counts changed from
"Draft 8 · clinical review 0" to "Draft 7 · clinical review 1".

The review queue below it still reads the static governance status rather than the
recorded decisions; that duplication is the next thing to collapse.

## 6. Competency validation — done

`docs/competency-validation.md` documents the weights, the 30-day half-life, the
mastery formula, the confidence thresholds and the explainability contract.
`src/engine/competencyValidation.test.ts` locks the invariants: forty lessons read
at 100% still give mastery 0, every scored source contributes, the same evidence
always gives the same number, old evidence fades but stays counted, and unproven
is distinct from zero.

## 7. Virtual hospital and scenario engine stress tests — done

`src/engine/hospitalStress.test.ts`: four beds, clock accounting, concurrent
deterioration while another bed is attended, a JSON round-trip mid-shift that
produces an identical report (resume after reload), an offline run that never
touches the network, unknown bed or action as a no-op, a closed shift that cannot
be pushed further.

`src/engine/scenarioStress.test.ts`: every shipped scenario validates and scores
inside 0-100, scenarios are isolated, unknown actions are no-ops, time only moves
forward, thirty one-minute steps equal one thirty-minute step, the same sequence
always produces the same result, malformed content is reported instead of run,
and an event beyond the case window does not break scoring.

## 8. Performance — measured

- Initial JS: one bundle, 4.79 MB (target was to hold ~4.7 MB; the clinical panel
  added 0.07 MB).
- Live site, cold load to network idle: 1031 ms; repeat load: 973 ms; DOM
  content loaded at 224 ms, load event at 227 ms.
- Content stays out of the bundle: lesson JSON is fetched per level.

Still open: poor-network behaviour and a long-session soak are not measured yet.

## Live verification (2026-12-05)

| check | result |
| --- | --- |
| Tutor answer on the deployed site | two proxy calls, both 200, answer attributed to `proxy · gemini-flash-lite-latest`, grounded in a cited question |
| Clinical validation panel | renders 8/8 REVIEW REQUIRED with source and reference per record |
| Recording a reviewer decision | one skill moved draft → clinical review, counts updated, decision persisted |
| Bundle scan | Gemini key 0 files, `service_role` 0 files, legacy anon 0 files |
| 24 tab switches | 2909 ms total, JS heap 24 MB, no page error |

Two deployment defects were found and fixed on the way:

1. In-app links were root-absolute (`/Main/More`), which lands on the domain-root
   404 when a link is opened in a new tab. `scripts/patch-web-html.mjs` now
   prefixes them with the site base path.
2. One deploy omitted `.nojekyll`, so Pages ran Jekyll, dropped the `_expo`
   directory and served a blank app for about two minutes. `.nojekyll` is back in
   the branch and every deploy must keep it.

## 9. Exit criteria

| criterion | state |
| --- | --- |
| AI key never reaches the public client | met, verified in the bundle and the deployed site |
| Secure proxy works with controls | met, verified live |
| Supabase RLS audited | met, table by table |
| 4 skills and 4 scenarios reviewed or clearly marked non-final | met, all 8 marked REVIEW REQUIRED |
| Evidence and version metadata exists | met for skills, scenarios, lessons and questions |
| Competency calculations regression-tested and explainable | met |
| Hospital and scenario engine pass stress tests | met |
| PWA stays fast | met by measurement |
| Phase 1-6 regression | 683 tests green, tsc clean |
| Production documentation updated | this file plus ai-security, supabase-audit, competency-validation |

Phase 7 stays gated.
