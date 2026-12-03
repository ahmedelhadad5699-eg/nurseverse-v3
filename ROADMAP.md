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
