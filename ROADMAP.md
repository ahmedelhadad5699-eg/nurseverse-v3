# NurseVerse V3 — Specialty Tracks Roadmap

Specialty tracks take the app beyond the core Learning Path into the
areas nurses actually work in. Each track is a self-contained bundle:
lessons, quiz sets and flashcard decks, all English-first with Arabic
underneath, following the same shape as the core content.

## Wave 1 — Done

Six tracks, each with **2 lessons (2 sections each), 1 quiz set of
4 questions, 1 flashcard deck of 6 cards** — 12 lessons, 24 questions,
36 cards in total.

| Track | Lessons | Quiz questions | Cards |
| --- | --- | --- | --- |
| Critical Care (ICU) | 2 | 4 | 6 |
| Emergency | 2 | 4 | 6 |
| Pediatrics | 2 | 4 | 6 |
| Obstetrics & Maternity | 2 | 4 | 6 |
| Mental Health | 2 | 4 | 6 |
| Community Health | 2 | 4 | 6 |
| **Total** | **12** | **24** | **36** |

Wave 1 also shipped the plumbing that makes later waves cheap:
`src/data/specialties.ts` (content), `src/data/catalog.ts` (unified
lookup by id), `SpecialtiesScreen` + `SpecialtyDetailScreen`, and the
`Specialties` / `SpecialtyDetail` routes.

## Wave 2 — Done

- **Surgery** (done) — pre-operative assessment and preparation,
  post-operative monitoring and complications, wound care and infection
  prevention.
- **Oncology** (done) — cancer basics and staging language, chemotherapy
  safety and side effects, palliative symptom control, supporting patients
  and families.
- **Dialysis & Nephrology** (done) — kidney function basics, haemodialysis
  and peritoneal dialysis principles, fluid and electrolyte balance,
  vascular access care.
- **Home Care** (done) — safe care in the home, medication management for
  older adults, supporting family carers, recognising deterioration
  outside hospital.

Wave 2 shipped in `src/data/specialties-wave2.ts` and
`src/data/specialties-wave2b.ts`, merged into `SPECIALTY_TRACKS` in
`src/data/specialties.ts`. Totals are now 10 tracks, 20 specialty
lessons, 40 specialty quiz questions and 60 specialty flashcards.

## Wave 3 — Planned

- **Geriatrics** — ageing and frailty, falls prevention, delirium vs
  dementia, polypharmacy and deprescribing conversations.
- **Palliative Care** — goals of care and advance care planning, pain
  and symptom management, communication at end of life, bereavement
  support.
- **Infection Prevention** — standard and transmission-based precautions,
  hand hygiene, isolation, outbreak response in wards and community.
- **Leadership & Management** — delegation and supervision, shift
  handover and incident reporting, quality improvement, mentoring
  junior staff.

## International standards per specialty

Every track is mapped to the same four reference frameworks, so the
content stays aligned with what nurses are tested and employed against
worldwide:

- **NCLEX** (National Council Licensure Examination) — the licensure
  exam framework; every lesson and quiz question is written in its
  clinical-judgement style (recognise cues, prioritise, act, evaluate).
- **QSEN** (Quality and Safety Education for Nurses) — patient-centred
  care, teamwork and collaboration, evidence-based practice, quality
  improvement, safety and informatics.
- **ICN** (International Council of Nurses) — the global code of ethics
  and scope of practice: dignity, advocacy, confidentiality and
  accountability in every specialty.
- **WHO** (World Health Organization) — global guidance that grounds the
  public-health tracks in particular: immunisation and cold chain,
  maternal safety, infection prevention and health promotion.

Per-specialty emphasis:

| Track | Strongest standard emphasis |
| --- | --- |
| Critical Care (ICU) | NCLEX clinical judgement, QSEN safety |
| Emergency | NCLEX prioritisation, QSEN teamwork |
| Pediatrics | NCLEX growth & development, WHO child health |
| Obstetrics & Maternity | WHO maternal safety, ICN advocacy |
| Mental Health | ICN ethics & dignity, QSEN patient-centred care |
| Community Health | WHO public health, QSEN quality improvement |
| Surgery | QSEN safety, NCLEX perioperative care |
| Oncology | ICN ethics, QSEN evidence-based practice |
| Dialysis & Nephrology | NCLEX fluid & electrolytes, QSEN safety |
| Home Care | WHO community care, ICN advocacy |
| Geriatrics (Wave 3) | ICN dignity, QSEN patient-centred care |
| Palliative Care (Wave 3) | ICN ethics, WHO palliative guidance |
| Infection Prevention (Wave 3) | WHO infection control, QSEN safety |
| Leadership & Management (Wave 3) | QSEN teamwork & quality improvement |

## Definition of done (per wave)

A wave is done when all of the following hold:

1. **Content** — every track has 2 lessons (≥2 sections each, EN + AR),
   1 quiz set of 4 questions (EN + AR explanations, correctIndex in
   range) and 1 deck of 6 cards (EN + AR backs).
2. **Ids** — every lesson, quiz set, deck, question and card id is
   unique across the whole catalog (core + all tracks); no collision
   with existing content.
3. **Tests** — `src/data/specialties.test.ts` (or its successor) passes
   for every track in the wave, covering bilingual completeness,
   question validity and id uniqueness.
4. **Typecheck** — `npx tsc --noEmit` passes with no errors.
5. **Navigation** — every track is reachable from `SpecialtiesScreen`
   → `SpecialtyDetailScreen` → lesson / quiz / deck, and progress
   (completed lessons, best scores, mastery) shows where available.
6. **Docs** — this roadmap and the README "Specialty tracks" section
   are updated with the new wave's counts.

## Honest limits

- This content is **general nursing education**. It is not a substitute
  for accredited clinical training, supervised practice, local facility
  protocols, physician orders, or licensure exam preparation (NCLEX or
  any national exam).
- Clinical numbers and thresholds in the tracks (vital-sign ranges,
  drug-dose principles, scores such as NEWS2) are teaching values for
  general education. Always follow your facility's protocols, current
  guidelines and the orders for the individual patient in front of you.
- The app has no backend, no clinician review workflow and no way to
  verify a learner's competence. A quiz score is a study signal, not a
  certificate.
- Content is written in English first with an Arabic explanation; it is
  not a certified translation and should not be relied on as one in a
  clinical setting.

---

# Platform Roadmap — 14 goals → phases (living, owner decision 2026-12-06)

Goal map defined by Ahmed (1–7) and completed by the AI council (8–14).
Full definitions and regulatory gates: `docs/DESIGN-GUARDRAILS.md` §12;
GUI ambition §13; team and review gates: `DEVELOPERS.md`. A goal is
"done" only when learners can really use it, verified end-to-end.

| # | Goal | Phase | Status |
|---|---|---|---|
| 1 | Fun nursing education for all categories | Now | In progress — gamified mechanics, diagnostic, content batches |
| 2 | Main platform for all nurses worldwide | Outcome | Result of the rest, not a feature |
| 3 | Nurse supplies + company partnerships | Next | Store shell exists locally; real commerce not started |
| 4 | Sell courses worldwide | Now | Curriculum built (18/718); selling needs real payment (12) |
| 5 | Strongest nursing community | Next | Phase 3: real local community (specialty groups, posts/replies/likes, moderation); multi-user sync needs v5.4 migration applied |
| 6 | Global university-team competitions | Next | Phase 3: real local team competitions (timed rounds, real leaderboards), flag ON; cross-device needs v5.4 migration |
| 7 | Prepare nurses for global markets; profit from employing them | Now | Front door: free NCLEX diagnostic + waitlist (Phase 1) |
| 8 | Accredited CPD/CME hours | Next | Needs licensed partner; flag off |
| 9 | B2B sponsorships/ads | Later | Not started |
| 10 | VR/AR simulation labs SaaS | Later | Web simulation exists; VR/AR not started; flag off |
| 11 | Liability insurance + legal commissions | Later | Licensed partners only |
| 12 | Premium subscription | Now (foundation) | No checkout yet; flag off until real payment |
| 13 | Live workshops / hospital training | Later | Not started |
| 14 | International jobs board | Later | Licensed partners only; flag off |

Build order: **now** 1/4/7/12 · **next** 5/6/3/8 · **later**
9/11/14/10/13 · **outcome** 2.

## Phases

- **Phase 1 — Foundation (2026-12-06):** identity guardrails + goal map
  + GUI ambition in repo; Instinct audit; Level 1 pilot content to full
  standard; NCLEX readiness diagnostic (goal 7 front door); feature
  flags + `DEVELOPERS.md` + this roadmap; review gates + written REVIEW
  report; additive push to `main`, `gh-pages` untouched.
- **Phase 2 — Learning depth & GUI strength:** Skill Galaxy, live-pulse
  home missions, body-map explorer wired to real progress; content
  quality pass level by level (stages C–G) with clinician-review queue;
  account/backend end-to-end verification; owner-console acceptance;
  measured bundle/performance work.
- **Phase 3 — Community & competitions (5, 6) (2026-12-06):** real
  local community with specialty groups and moderation; university
  team competitions with timed rounds and leaderboards from real
  scores; Arabic options completed for levels 7–10 (all 18 levels
  now covered); Level 3 deepened to pilot parity; store/premium
  honesty pass. Multi-user sync gated on Ahmed applying
  `db/schema-v5.4-community-competitions.sql`. See
  `docs/reviews/REVIEW-PHASE3-2026-12-06.md`.
- **Phase 4 — Commerce & credentials (3, 4, 8, 12):** premium
  subscription with real payment; course sales; supplies store with
  real inventory/fulfilment/partnerships; CPD/CME via licensed partner.
- **Phase 5 — Career & B2B (7 scale-up, 9, 11, 13, 14):** licensed
  recruitment partnerships (employer-paid; never nurse-paid fees),
  jobs board, labelled sponsorships, insurance/legal commissions via
  licensed partners, hospital workshops.
- **Phase 6 — Simulation frontier (10):** VR/AR labs SaaS on the web
  simulation engine; deferred items (EMR, blockchain credentials,
  shift-swap) re-evaluated.

## Regulatory gates (binding at every phase)

- Accreditation, insurance, recruitment: licensed partners only.
- Ontario prohibits charging foreign workers recruitment fees — no
  nurse-paid recruitment fees, disguised or otherwise.
- No promises of jobs, immigration, licensure, or exam passes.
- Commerce ships only with real inventory, fulfilment, and payment.
- Clinical content is draft until a named clinician approves it.
