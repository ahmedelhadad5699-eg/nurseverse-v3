# Reference / citation audit — 2026-12-10

Scope: lessons, simulations, drug reference. No voice work. Not published.
Identity unchanged: navy `#04101F`, cyan `#00E5FF` (theme tokens only).

## Findings (measured on the real catalog, `auditLessonReferences`)

| Measure | Result |
| --- | --- |
| Openable lessons audited | 751 (718 curriculum + 33 legacy/specialty) |
| Lessons with free-text `references[]` lines | 751 / 751 |
| Total reference lines | 2,241 (373 unique) |
| Lines containing a URL | **0** |
| Lessons mapping to a verified document (`src/content/sources.ts`) | **235 (31.3%)** |
| Lessons alignment-only (no verified document) | 516 |
| Placeholder lines (TBD/TODO/example.com/…) | 0 |
| Vague lines | 21 (e.g. "Standard critical care nursing textbooks" ×11 lessons; "Aligned to WHO guidance on skills Mastery / integrated Reasoning" ×10) |
| Line kinds | org-alignment 2,144 · textbook 39 · unknown 30 · vague 21 · named-document-no-link 7 |

Conclusion: coverage *looked* complete (every lesson has lines) but only
31.3% is a verifiable document-level citation. The rest is
organisation-alignment text ("Aligned to NICE/WHO/NCLEX-RN guidance…"),
which names no document, version or link and must not be presented as a
citation. That gap is now labelled in-app instead of hidden.

## Broken / superseded references fixed

Checked against the superseded NICE pages themselves on 2026-12-10; each
page names its successor:

| Was | Now | Evidence |
| --- | --- | --- |
| CG37 Postnatal care up to 8 weeks | **NG194 Postnatal care** | CG37 page: "replaced by NICE guideline NG194" |
| CG62 Antenatal care for uncomplicated pregnancies | **NG201 Antenatal care** | CG62 page: "updated and replaced by NG201" |
| CG190 Intrapartum care for healthy women and babies | **NG235 Intrapartum care** | CG190 page: "updated and replaced by NG235" |
| NG138 Pneumonia (community-acquired): antimicrobial prescribing | **NG250 Pneumonia: diagnosis and management** | NG138 page: "updated and replaced by NG250" |

Also removed a duplicated `nice-cg37` matching rule. RCUK entry checked:
its `2021-resuscitation-guidelines` URL now serves the 2025 Guidelines,
so `rcuk-2025` is correct as-is. Other CG codes in the registry
(CG32/113/141/150/174/178/179/184/185) still appear in NICE's published
guidance list; not individually re-opened in this audit.

## What was added

- `src/content/referenceRegistry.ts` — authoritative registry with three
  honestly separated kinds: **verified-document** (48, from
  `sources.ts`, URL + verified date), **org-alignment-only** (19 orgs
  named in lesson text — NCSBN, QSEN, ISMP, AHA, CDC, AAP, ESC, APA,
  ACOG, KDIGO, ESPEN, ASPEN, ADA, GINA, GOLD, ERC, BAPEN, ANA,
  Surviving Sepsis Campaign — deliberately **no URL/date**, because none
  was verified), **live-api** (RxNorm/NLM + openFDA/FDA, API bases
  already used by the drug layer, no claimed date). Plus
  `classifyReferenceLine`, `auditLessonReferences`,
  `lessonReferenceSummary`, `SIMULATION_REFERENCES`,
  `SUPERSEDED_SOURCES`. No fabricated URLs or dates anywhere.
- Simulations: 11 clinical sims + 3 Simulation Lab sims mapped to the
  verified document whose stated scope covers them (sepsis→NG51,
  anaphylaxis/code-blue→RCUK 2025, asthma→SIGN/BTS, DKA &
  hypoglycaemia→NG17, GI bleed→CG141, MI→NG185, status
  epilepticus→NG217, stroke→NG128, IV drip→CG174, DKA fluids→NG17).
  **Opioid and GCS stay honestly unmapped** — no verified document in
  the registry covers them, and borrowing a neighbouring guideline
  would be a false citation. Stale "No references are cited in-app"
  scenario comments updated.
- Drugs: already live RxNorm + openFDA with attribution/disclaimer;
  the Sources card now also lists both registry authorities with their
  API URLs. Nothing cached, no date claimed.
- UI surfacing (EN first, Arabic underneath, theme tokens only):
  lesson References box now shows the verified citation in cyan or an
  explicit "no verified document-level source mapped yet — lines below
  are alignment notes, not citations"; every simulation screen and the
  Simulation Lab result show `ReferenceNote` under the disclaimer.

## Honest remaining work (not done, not faked)

1. 516 lessons need a specific document opened, recorded in
   `sources.ts` with its real URL/date, and a matching rule — starting
   with the org-alignment authorities above. Until then they read as
   alignment-only in-app.
2. 21 vague lines should be replaced with named textbooks/documents or
   removed; they are enumerated by `auditLessonReferences().vagueLines`.
3. Opioid + GCS simulations need a verified source before they can cite.
4. A citation is scope-checked alignment, **not clinician approval** —
   content stays DRAFT / REVIEW REQUIRED until human clinical review.

## Addendum — OpenStax textbook layer (2026-12-10, later same day)

The verified-source expansion after the table above had put two OpenStax
textbooks (Anatomy and Physiology 2e, Microbiology) inside `SOURCES`,
where they counted as verified documents. That blurred the line this audit
exists to keep: a peer-reviewed textbook is background reading, not a
clinical guideline. They were moved out, and a separate, separately
labelled textbook layer was built instead (`TEXTBOOKS` +
`TEXTBOOK_RULES` + `textbookForLesson` in `src/content/sources.ts`;
kind `openstax-textbook` in the registry; muted, non-cyan label in the
lesson References box). Every book page below was opened and its stated
scope read on 2026-12-10; no URL was guessed:

Anatomy and Physiology 2e · Microbiology · Fundamentals of Nursing ·
Clinical Nursing Skills · Medical-Surgical Nursing · Maternal-Newborn
Nursing · Pharmacology for Nurses · Nutrition for Nurses ·
Population Health for Nurses · Psychiatric-Mental Health Nursing ·
Lifespan Development · Organizational Behavior (general background).

Mapping is by lesson topic, with a unit guard so the adult assessment
textbook cannot capture paediatric assessment. Synthesis / exam-prep
lessons and paediatric clinical lessons (no OpenStax paediatric nursing
book exists in the layer) stay unmapped rather than borrowing a book.

Measured coverage on the real 751-lesson catalog, before → after:

| Measure | Before | After |
| --- | --- | --- |
| Verified document (guideline/document only) | 389 (51.8%) — incl. 50 OpenStax textbook lessons | **339 (45.1%)** |
| OpenStax textbook background link | — (counted as verified) | 340 (45.3%), of which textbook-only 337 |
| Verified **or** textbook | 389 | 676 (90.0%) |
| Neither verified nor textbook | 362 | **75** |

The verified percentage went *down* on purpose: the 50 textbook lessons
no longer inflate it. The remaining 75 are mostly level-synthesis /
exam-preparation lessons, paediatric clinical lessons, nursing
informatics/education, and advanced-practice roles — the honest queue
for a real document or a real textbook, in that order.

## Addendum 2 — remaining 75 targeted (2026-12-10, later same day)

The 75 neither-tier lessons were worked individually. 64 now have an
honest, correctly tiered reference; 11 stay unmapped (below). No quiz
question files were touched.

**Verified-document additions (+31 lessons, 339 → 370):** 16 new documents
confirmed by publisher web search/fetch before listing — NICE NG76 (child
abuse and neglect), NG78 (cystic fibrosis), NG29 (IV fluids in children),
NG204 (children's experience of healthcare: communication, family
involvement, continuity), NG56 (multimorbidity); WHO chronic pain in
children 2020 (note recorded: chronic, not acute procedural pain), WHO/
UNICEF World report on child injury prevention 2008, WHO/ILO occupational
health guide 2022, WHO digital interventions guideline 2019 (telehealth);
HHS OCR HIPAA cybersecurity guidance (data privacy); ONC/HL7 FHIR overview
(interoperability); ICN Advanced Practice Nursing guidelines 2020 (NP +
CNS); INACSL simulation debriefing standard 2021; NLN nurse-educator core
competencies; NCSBN Transition to Practice study (first year, mentoring);
NMC revalidation document 2019 (CPD, reflection, portfolio). The existing
WHO Pocket book of hospital care for children rule was extended to
paediatric assessment and common childhood infections, which its stated
scope (diagnostic approaches, common childhood illnesses) covers.

**OpenStax background additions (+33 lessons, 340 → 373):** subject
synthesis/review lessons now map to that subject's book as background
reading only (e.g. Microbiology review → Microbiology, Health Assessment
synthesis → Clinical Nursing Skills, Adult Health/Emergency/Perioperative
→ Medical-Surgical Nursing), plus integrated-reasoning chest pain /
breathlessness / acute abdomen and data dashboards → Medical-Surgical
Nursing, play as therapy → Lifespan Development, community group teaching
→ Population Health, and nursing documentation systems → Fundamentals of
Nursing. This revises the earlier blanket synthesis exclusion: the claim
is only "background book for the subject reviewed", still labelled
non-guideline everywhere, and still never counted as verified.

| Measure | Before | After |
| --- | --- | --- |
| Verified document | 339 (45.1%) | **370 (49.3%)** |
| OpenStax textbook background | 340 (45.3%), textbook-only 337 | **373 (49.7%)**, textbook-only 370 |
| Verified **or** textbook | 676 (90.0%) | **740 (98.5%)** |
| Neither | 75 | **11** |

**Still unmapped, honestly (11):** Congenital Heart Disease in Children
(only adult ESC guidance / single-defect StatPearls found — not an overview
match), Paediatric Surgical Care (no authoritative paediatric perioperative
guideline found), paediatric synthesis + review (no OpenStax paediatric
nursing book), advanced/global synthesis + review (no matching subject
book), Preparing for Licensure Examinations, Comprehensive Exam Strategy,
and the three OSCE lessons (no book/document in the layer covers OSCE
marking or exam technique). These keep the in-app "no verified document
mapped yet" label until a real document is opened and recorded.
