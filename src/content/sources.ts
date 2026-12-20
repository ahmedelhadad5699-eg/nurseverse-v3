// Clinical sources — verified citations for curriculum content.
//
// Every entry here was opened and read on the date in `verifiedOn`. Nothing in
// this file is recalled from memory: if a page did not load or did not say what
// we needed, the source is not listed, and the content it would have covered
// stays "source not recorded".
//
// What a citation here claims, and what it does not:
//   * it claims the document exists at that URL and that its scope covers the
//     topic the content teaches;
//   * it does not claim a clinician has checked that the lesson text matches the
//     guideline. That is the review workflow's job, and until it happens the
//     content stays DRAFT / REVIEW REQUIRED.
//
// Coverage was expanded on 2026-12-10 with further documents (NICE, WHO, CDC,
// AHA, BTS, AHRQ, OSHA, ASCO/ONS and NCSBN/ANA), each opened and
// scope-checked the same way before listing. A later 2026-12-10 pass targeted
// the 75 lessons with neither tier (paediatric, informatics, education,
// advanced-practice and multimorbidity documents from NICE, WHO/ILO, HHS,
// ONC, ICN, NLN, INACSL, NCSBN and NMC), each confirmed by web search/fetch
// of the publisher page or listing before listing; lessons no document or
// subject textbook honestly covers stay unmapped (see audit doc).
//
// OpenStax textbooks are NOT in SOURCES and never count as verified
// documents: a peer-reviewed textbook is background reading, not a clinical
// guideline. They live in the separate TEXTBOOKS layer at the bottom of
// this file, labelled as such everywhere they surface.
//
// Superseded NICE codes (CG37, CG62, CG190, NG138) were replaced on
// 2026-12-10 with the successor each superseded page itself names
// (NG194, NG201, NG235, NG250); the old codes must not return.
//
// NICE citations are identified by their guidance code (NG51, CG190). The code
// is the stable identifier and the URL always resolves to the current version,
// so the citation cannot go stale the way a year can. Where the source page
// stated a year, it is recorded; where it did not, `year` is absent rather than
// guessed.

export interface SourceDoc {
  id: string;
  org: string;
  title: string;
  /** Guidance or document code, when the publisher gives one. */
  code?: string;
  year?: string;
  /** The part of the document that supports the topic. */
  section: string;
  url: string;
  /** The day this exact page was opened and read. */
  verifiedOn: string;
  /** What clinical scope this source supports. */
  covers: string;
  /** Version state the publisher states on the page, when it matters. */
  note?: string;
}

const V = '2026-12-05';
/** Replacement guidelines checked against the superseded NICE pages on this date. */
const V2 = '2026-12-10';
/** Expansion documents opened and scope-checked on this date. */
const V3 = '2026-12-10';
/** Remaining-gap documents confirmed by publisher search/fetch on this date. */
const V4 = '2026-12-10';

export const SOURCES: SourceDoc[] = [
  {
    id: 'nice-ng51',
    org: 'NICE',
    title: 'Suspected sepsis: recognition, diagnosis and early management',
    code: 'NG51',
    section: 'whole guidance',
    url: 'https://www.nice.org.uk/guidance/ng51',
    verifiedOn: V,
    covers: 'sepsis recognition, initial management and escalation',
  },
  {
    id: 'nice-ng185',
    org: 'NICE',
    title: 'Acute coronary syndromes',
    code: 'NG185',
    section: 'whole guidance',
    url: 'https://www.nice.org.uk/guidance/ng185',
    verifiedOn: V,
    covers: 'STEMI, NSTEMI and unstable angina care',
  },
  {
    id: 'nice-ng106',
    org: 'NICE',
    title: 'Chronic heart failure in adults: diagnosis and management',
    code: 'NG106',
    section: 'whole guidance',
    url: 'https://www.nice.org.uk/guidance/ng106',
    verifiedOn: V,
    covers: 'heart failure assessment and management',
  },
  {
    id: 'nice-ng136',
    org: 'NICE',
    title: 'Hypertension in adults: diagnosis and management',
    code: 'NG136',
    section: 'whole guidance',
    url: 'https://www.nice.org.uk/guidance/ng136',
    verifiedOn: V,
    covers: 'adult hypertension',
  },
  {
    id: 'nice-ng196',
    org: 'NICE',
    title: 'Atrial fibrillation: diagnosis and management',
    code: 'NG196',
    section: 'whole guidance',
    url: 'https://www.nice.org.uk/guidance/ng196',
    verifiedOn: V,
    covers: 'atrial fibrillation and anticoagulation',
  },
  {
    id: 'nice-ng115',
    org: 'NICE',
    title: 'Chronic obstructive pulmonary disease in over 16s: diagnosis and management',
    code: 'NG115',
    section: 'whole guidance',
    url: 'https://www.nice.org.uk/guidance/ng115',
    verifiedOn: V,
    covers: 'chronic obstructive pulmonary disease',
  },
  {
    id: 'nice-ng250',
    org: 'NICE',
    title: 'Pneumonia: diagnosis and management',
    code: 'NG250',
    section: 'whole guidance',
    url: 'https://www.nice.org.uk/guidance/ng250',
    verifiedOn: V2,
    covers: 'pneumonia diagnosis and management in adults',
    note: 'replaces NG138, as stated on the NG138 page',
  },
  {
    id: 'nice-ng148',
    org: 'NICE',
    title: 'Acute kidney injury: prevention, detection and management',
    code: 'NG148',
    section: 'whole guidance',
    url: 'https://www.nice.org.uk/guidance/ng148',
    verifiedOn: V,
    covers: 'acute kidney injury',
  },
  {
    id: 'nice-ng203',
    org: 'NICE',
    title: 'Chronic kidney disease: assessment and management',
    code: 'NG203',
    section: 'whole guidance',
    url: 'https://www.nice.org.uk/guidance/ng203',
    verifiedOn: V,
    covers: 'chronic kidney disease and renal replacement',
  },
  {
    id: 'nice-cg141',
    org: 'NICE',
    title: 'Acute upper gastrointestinal bleeding in over 16s: management',
    code: 'CG141',
    section: 'whole guidance',
    url: 'https://www.nice.org.uk/guidance/cg141',
    verifiedOn: V,
    covers: 'upper GI bleeding',
  },
  {
    id: 'nice-ng128',
    org: 'NICE',
    title: 'Stroke and transient ischaemic attack in over 16s: diagnosis and initial management',
    code: 'NG128',
    section: 'whole guidance',
    url: 'https://www.nice.org.uk/guidance/ng128',
    verifiedOn: V,
    covers: 'stroke and TIA',
  },
  {
    id: 'nice-ng217',
    org: 'NICE',
    title: 'Epilepsies in children, young people and adults',
    code: 'NG217',
    section: 'whole guidance',
    url: 'https://www.nice.org.uk/guidance/ng217',
    verifiedOn: V,
    covers: 'epilepsy and seizure management',
  },
  {
    id: 'nice-cg150',
    org: 'NICE',
    title: 'Headaches in over 12s: diagnosis and management',
    code: 'CG150',
    section: 'whole guidance',
    url: 'https://www.nice.org.uk/guidance/cg150',
    verifiedOn: V,
    covers: 'headache and migraine',
  },
  {
    id: 'nice-cg184',
    org: 'NICE',
    title:
      'Gastro-oesophageal reflux disease and dyspepsia in adults: investigation and management',
    code: 'CG184',
    section: 'whole guidance',
    url: 'https://www.nice.org.uk/guidance/cg184',
    verifiedOn: V,
    covers: 'GORD, dyspepsia, peptic ulcer and gastritis',
  },
  {
    id: 'nice-ng222',
    org: 'NICE',
    title: 'Depression in adults: treatment and management',
    code: 'NG222',
    section: 'whole guidance',
    url: 'https://www.nice.org.uk/guidance/ng222',
    verifiedOn: V,
    covers: 'adult depression',
  },
  {
    id: 'nice-cg113',
    org: 'NICE',
    title: 'Generalised anxiety disorder and panic disorder in adults: management',
    code: 'CG113',
    section: 'whole guidance',
    url: 'https://www.nice.org.uk/guidance/cg113',
    verifiedOn: V,
    covers: 'generalised anxiety and panic disorder',
  },
  {
    id: 'nice-ng225',
    org: 'NICE',
    title: 'Self-harm: assessment, management and preventing recurrence',
    code: 'NG225',
    section: 'whole guidance',
    url: 'https://www.nice.org.uk/guidance/ng225',
    verifiedOn: V,
    covers: 'self-harm and suicide risk',
  },
  {
    id: 'nice-ng97',
    org: 'NICE',
    title:
      'Dementia: assessment, management and support for people living with dementia and their carers',
    code: 'NG97',
    section: 'whole guidance',
    url: 'https://www.nice.org.uk/guidance/ng97',
    verifiedOn: V,
    covers: 'dementia care',
  },
  {
    id: 'nice-ng133',
    org: 'NICE',
    title: 'Hypertension in pregnancy: diagnosis and management',
    code: 'NG133',
    section: 'whole guidance',
    url: 'https://www.nice.org.uk/guidance/ng133',
    verifiedOn: V,
    covers: 'pre-eclampsia and hypertension in pregnancy',
  },
  {
    id: 'nice-ng235',
    org: 'NICE',
    title: 'Intrapartum care',
    code: 'NG235',
    section: 'whole guidance',
    url: 'https://www.nice.org.uk/guidance/ng235',
    verifiedOn: V2,
    covers: 'labour, birth and immediate postnatal care',
    note: 'replaces CG190, as stated on the CG190 page',
  },
  {
    id: 'nice-ng201',
    org: 'NICE',
    title: 'Antenatal care',
    code: 'NG201',
    section: 'whole guidance',
    url: 'https://www.nice.org.uk/guidance/ng201',
    verifiedOn: V2,
    covers: 'antenatal care',
    note: 'replaces CG62, as stated on the CG62 page',
  },
  {
    id: 'nice-ng143',
    org: 'NICE',
    title: 'Fever in under 5s: assessment and initial management',
    code: 'NG143',
    section: 'whole guidance',
    url: 'https://www.nice.org.uk/guidance/ng143',
    verifiedOn: V,
    covers: 'fever in infants and young children',
  },
  {
    id: 'nice-ng17',
    org: 'NICE',
    title: 'Type 1 diabetes in adults: diagnosis and management',
    code: 'NG17',
    section: 'whole guidance',
    url: 'https://www.nice.org.uk/guidance/ng17',
    verifiedOn: V,
    covers: 'type 1 diabetes, ketoacidosis and hypoglycaemia',
  },
  {
    id: 'nice-ng28',
    org: 'NICE',
    title: 'Type 2 diabetes in adults: management',
    code: 'NG28',
    section: 'whole guidance',
    url: 'https://www.nice.org.uk/guidance/ng28',
    verifiedOn: V,
    covers: 'type 2 diabetes',
  },
  {
    id: 'nice-cg179',
    org: 'NICE',
    title: 'Pressure ulcers: prevention and management',
    code: 'CG179',
    section: 'whole guidance',
    url: 'https://www.nice.org.uk/guidance/cg179',
    verifiedOn: V,
    covers: 'pressure injury prevention and wound care',
  },
  {
    id: 'nice-cg32',
    org: 'NICE',
    title:
      'Nutrition support for adults: oral nutrition support, enteral tube feeding and parenteral nutrition',
    code: 'CG32',
    section: 'whole guidance',
    url: 'https://www.nice.org.uk/guidance/cg32',
    verifiedOn: V,
    covers: 'nutrition support and feeding',
  },
  {
    id: 'nice-cg174',
    org: 'NICE',
    title: 'Intravenous fluid therapy in adults in hospital',
    code: 'CG174',
    section: 'whole guidance',
    url: 'https://www.nice.org.uk/guidance/cg174',
    verifiedOn: V,
    covers: 'intravenous fluids and fluid balance',
  },
  {
    id: 'nice-ng5',
    org: 'NICE',
    title:
      'Medicines optimisation: the safe and effective use of medicines to enable the best possible outcomes',
    code: 'NG5',
    section: 'whole guidance',
    url: 'https://www.nice.org.uk/guidance/ng5',
    verifiedOn: V,
    covers: 'medication safety, prescribing and administration',
  },
  {
    id: 'nice-ng31',
    org: 'NICE',
    title: 'Care of dying adults in the last days of life',
    code: 'NG31',
    section: 'whole guidance',
    url: 'https://www.nice.org.uk/guidance/ng31',
    verifiedOn: V,
    covers: 'end-of-life care',
  },
  {
    id: 'rcog-gtg63',
    org: 'RCOG',
    title: 'Antepartum Haemorrhage (Green-top Guideline No. 63)',
    code: 'GTG63',
    section: 'whole guideline',
    url: 'https://www.rcog.org.uk/guidance/browse%2Dall%2Dguidance/green%2Dtop%2Dguidelines/antepartum%2Dhaemorrhage%2Dgreen%2Dtop%2Dguideline%2Dno%2D63/',
    verifiedOn: V,
    covers: 'antepartum haemorrhage, placenta praevia and placental abruption',
  },
  {
    id: 'rcog-gtg52',
    org: 'RCOG',
    title: 'Prevention and Management of Postpartum Haemorrhage (Green-top Guideline No. 52)',
    code: 'GTG52',
    year: '2017',
    section: 'whole guideline',
    url: 'https://www.rcog.org.uk/guidance/browse%2Dall%2Dguidance/green%2Dtop%2Dguidelines/prevention%2Dand%2Dmanagement%2Dof%2Dpostpartum%2Dhaemorrhage%2Dgreen%2Dtop%2Dguideline%2Dno%2D52/',
    verifiedOn: V,
    covers: 'postpartum haemorrhage prevention and management',
    note: 'second edition, reviewed 2023; RCOG states a replacement is in development as No 52a and No 52b',
  },
  {
    id: 'nice-ng194',
    org: 'NICE',
    title: 'Postnatal care',
    code: 'NG194',
    section: 'whole guidance',
    url: 'https://www.nice.org.uk/guidance/ng194',
    verifiedOn: V2,
    covers: 'postnatal assessment and care of the mother',
    note: 'replaces CG37, as stated on the CG37 page',
  },
  {
    id: 'bts-oxygen',
    org: 'British Thoracic Society',
    title: 'Guideline: oxygen use in healthcare and emergency settings',
    section: 'whole guideline',
    url: 'https://www.brit-thoracic.org.uk/quality-improvement/guidelines/emergency-oxygen/',
    verifiedOn: V,
    covers: 'oxygen prescription, targets and delivery in acute care',
  },
  {
    id: 'sign-asthma',
    org: 'SIGN / British Thoracic Society',
    title: 'British guideline on the management of asthma',
    section: 'whole guideline',
    url: 'https://www.sign.ac.uk/our-guidelines/british-guideline-on-the-management-of-asthma/',
    verifiedOn: V,
    covers: 'asthma assessment and management',
  },
  {
    id: 'nice-cg178',
    org: 'NICE',
    title: 'Psychosis and schizophrenia in adults: prevention and management',
    code: 'CG178',
    section: 'whole guidance',
    url: 'https://www.nice.org.uk/guidance/cg178',
    verifiedOn: V,
    covers: 'psychosis and schizophrenia',
  },
  {
    id: 'nice-cg185',
    org: 'NICE',
    title: 'Bipolar disorder: assessment and management',
    code: 'CG185',
    section: 'whole guidance',
    url: 'https://www.nice.org.uk/guidance/cg185',
    verifiedOn: V,
    covers: 'bipolar disorder',
  },
  {
    id: 'nice-ng18',
    org: 'NICE',
    title: 'Diabetes (type 1 and type 2) in children and young people: diagnosis and management',
    code: 'NG18',
    section: 'whole guidance',
    url: 'https://www.nice.org.uk/guidance/ng18',
    verifiedOn: V,
    covers: 'diabetes in children and young people',
  },
  {
    id: 'nice-ng126',
    org: 'NICE',
    title: 'Ectopic pregnancy and miscarriage: diagnosis and initial management',
    code: 'NG126',
    section: 'whole guidance',
    url: 'https://www.nice.org.uk/guidance/ng126',
    verifiedOn: V,
    covers: 'ectopic pregnancy and miscarriage',
  },
  {
    id: 'nice-ng249',
    org: 'NICE',
    title:
      'Falls: assessment and prevention in older people and in people 50 and over at higher risk',
    code: 'NG249',
    section: 'whole guidance',
    url: 'https://www.nice.org.uk/guidance/ng249',
    verifiedOn: V,
    covers: 'falls risk assessment and prevention',
  },
  {
    id: 'nice-ng12',
    org: 'NICE',
    title: 'Suspected cancer: recognition and referral',
    code: 'NG12',
    section: 'whole guidance',
    url: 'https://www.nice.org.uk/guidance/ng12',
    verifiedOn: V,
    covers: 'recognising suspected cancer and referral',
  },
  {
    id: 'rcuk-2025',
    org: 'Resuscitation Council UK',
    title: 'Resuscitation Guidelines',
    year: '2025',
    section: 'whole guidelines',
    url: 'https://www.resus.org.uk/library/2021-resuscitation-guidelines',
    verifiedOn: V,
    covers: 'basic and advanced life support, cardiac arrest, anaphylaxis',
  },
  {
    id: 'rcp-news2',
    org: 'Royal College of Physicians',
    title: 'National Early Warning Score (NEWS) 2',
    year: '2017',
    section: 'whole document',
    url: 'https://www.rcp.ac.uk/improving-care/resources/national-early-warning-score-news-2/',
    verifiedOn: V,
    covers: 'vital signs, track-and-trigger and deterioration',
  },
  {
    id: 'who-hand-hygiene',
    org: 'World Health Organization',
    title: 'WHO guidelines on hand hygiene in health care',
    section: 'whole guidelines',
    url: 'https://www.who.int/publications/i/item/9789241597906',
    verifiedOn: V,
    covers: 'hand hygiene technique and the five moments',
  },
  {
    id: 'who-ipc-core',
    org: 'World Health Organization',
    title:
      'Guidelines on core components of infection prevention and control programmes at the national and acute health care facility level',
    section: 'whole guidelines',
    url: 'https://www.who.int/publications/i/item/9789241549929',
    verifiedOn: V,
    covers: 'infection prevention and control programmes, standard precautions',
  },
  {
    id: 'who-pocket-children',
    org: 'World Health Organization',
    title: 'Pocket book of hospital care for children',
    section: 'whole book',
    url: 'https://www.who.int/publications/i/item/9789241548373',
    verifiedOn: V,
    covers: 'hospital care of children, common serious illness in childhood',
  },
  {
    id: 'who-mhgap',
    org: 'World Health Organization',
    title: 'mhGAP Intervention Guide - Version 2.0',
    year: '2016',
    section: 'whole guide',
    url: 'https://www.who.int/publications/i/item/9789241549790',
    verifiedOn: V,
    covers: 'mental, neurological and substance use care in non-specialist settings',
  },
  {
    id: 'icn-ethics',
    org: 'International Council of Nurses',
    title: 'The ICN Code of Ethics for Nurses',
    section: 'whole code',
    url: 'https://www.icn.ch/resources/publications-and-reports/icn-code-ethics-nurses',
    verifiedOn: V,
    covers: 'professional ethics, advocacy and accountability',
  },
  {
    id: 'cochrane-handbook',
    org: 'Cochrane',
    title: 'Cochrane Handbook for Systematic Reviews of Interventions',
    section: 'whole handbook',
    url: 'https://www.cochrane.org/handbook',
    verifiedOn: V,
    covers: 'evidence appraisal, systematic review methods, study design',
  },
  {
    id: 'nice-ng180',
    org: 'NICE',
    title: 'Perioperative care in adults',
    code: 'NG180',
    section: 'whole guidance',
    url: 'https://www.nice.org.uk/guidance/ng180',
    verifiedOn: V3,
    covers:
      'preoperative, intraoperative and postoperative care of adults having surgery, including pain relief in recovery',
  },
  {
    id: 'nice-ng158',
    org: 'NICE',
    title: 'Venous thromboembolic diseases: diagnosis, management and thrombophilia testing',
    code: 'NG158',
    section: 'whole guidance',
    url: 'https://www.nice.org.uk/guidance/ng158',
    verifiedOn: V3,
    covers: 'diagnosis and management of deep vein thrombosis and pulmonary embolism in adults',
  },
  {
    id: 'nice-ng15',
    org: 'NICE',
    title:
      'Antimicrobial stewardship: systems and processes for effective antimicrobial medicine use',
    code: 'NG15',
    section: 'whole guidance',
    url: 'https://www.nice.org.uk/guidance/ng15',
    verifiedOn: V3,
    covers: 'effective antimicrobial use and slowing antimicrobial resistance through stewardship',
  },
  {
    id: 'nice-cg103',
    org: 'NICE',
    title: 'Delirium: prevention, diagnosis and management in hospital and long-term care',
    code: 'CG103',
    section: 'whole guidance',
    url: 'https://www.nice.org.uk/guidance/cg103',
    verifiedOn: V3,
    covers:
      'delirium prevention, recognition and management in adults in hospital and long-term care, including critical care',
    note: 'does not cover delirium tremens, which NICE places in its alcohol-use disorders guidance',
  },
  {
    id: 'nice-ng39',
    org: 'NICE',
    title: 'Major trauma: assessment and initial management',
    code: 'NG39',
    section: 'whole guidance',
    url: 'https://www.nice.org.uk/guidance/ng39',
    verifiedOn: V3,
    covers:
      'rapid identification and early management of major trauma, including chest trauma and haemorrhage',
  },
  {
    id: 'nice-ng232',
    org: 'NICE',
    title: 'Head injury: assessment and early management',
    code: 'NG232',
    section: 'whole guidance',
    url: 'https://www.nice.org.uk/guidance/ng232',
    verifiedOn: V3,
    covers: 'assessment and early management of head injury and traumatic brain injury',
  },
  {
    id: 'who-basic-emergency-care',
    org: 'World Health Organization / ICRC',
    title: 'Basic Emergency Care: approach to the acutely ill and injured',
    section: 'whole workbook',
    url: 'https://iris.who.int/items/4c09fad0-4ea9-4cb0-9f33-bd7f5a579c2f',
    verifiedOn: V3,
    covers:
      'ABCDE approach, triage, and recognition and initial approach to shock, difficulty breathing, altered mental status and trauma',
  },
  {
    id: 'who-patient-safety-plan',
    org: 'World Health Organization',
    title: 'Global Patient Safety Action Plan 2021–2030',
    section: 'whole plan',
    url: 'https://www.who.int/publications/i/item/9789240032705',
    verifiedOn: V3,
    covers:
      'eliminating avoidable harm: safety culture, incident learning, human factors and speaking up for safety',
  },
  {
    id: 'who-breastfeeding',
    org: 'World Health Organization',
    title:
      'Guideline: protecting, promoting and supporting breastfeeding in facilities providing maternity and newborn services',
    year: '2017',
    section: 'whole guideline',
    url: 'https://www.who.int/publications-detail-redirect/9789241550086',
    verifiedOn: V3,
    covers:
      'protection, promotion and support of optimal breastfeeding in maternity and newborn services',
  },
  {
    id: 'who-burn-management',
    org: 'World Health Organization',
    title: 'Burn Management',
    section: 'IMEESC toolkit best-practice safety protocol',
    url: 'https://cdn.who.int/media/docs/default-source/integrated-health-services-%28ihs%29/csy/surgical-care/imeesc-toolkit/best-practice-safety-protocols/burn-management.pdf?sfvrsn=90e35f3d_5',
    verifiedOn: V3,
    covers:
      'burn assessment by ABCDE, surface area and depth, fluid replacement, wound care and healing',
  },
  {
    id: 'cdc-cauti',
    org: 'CDC / HICPAC',
    title: 'Prevention of Catheter-Associated Urinary Tract Infections: Summary of Recommendations',
    section: 'summary of recommendations',
    url: 'https://www.cdc.gov/infection-control/hcp/cauti/summary-of-recommendations.html',
    verifiedOn: V3,
    covers:
      'appropriate urinary catheter use, insertion and maintenance, and catheter-associated UTI prevention',
  },
  {
    id: 'cdc-intravascular-catheter',
    org: 'CDC / HICPAC',
    title: 'Prevention of Intravascular Catheter-Related Infections: Summary of Recommendations',
    section: 'summary of recommendations',
    url: 'https://www.cdc.gov/infection-control/hcp/intravascular-catheter-related-infections/summary-recommendations.html',
    verifiedOn: V3,
    covers:
      'intravascular catheter site care, dressings and infection prevention for peripheral and central venous catheters',
  },
  {
    id: 'cdc-immunization',
    org: 'CDC / ACIP',
    title: 'General Best Practices for Immunization',
    section:
      'whole guidance: scheduling, administration, storage and handling, adverse reactions and coverage',
    url: 'https://www.cdc.gov/vaccines/hcp/imz-best-practices/index.html',
    verifiedOn: V3,
    covers:
      'vaccine scheduling, administration, storage, safety and strategies to enhance vaccination coverage',
  },
  {
    id: 'cdc-epidemiology',
    org: 'CDC',
    title: 'Principles of Epidemiology in Public Health Practice',
    section: 'self-study course SS1978, third edition',
    url: 'https://stacks.cdc.gov/view/cdc/13178',
    verifiedOn: V3,
    covers:
      'epidemiology principles, surveillance and investigation of health-related states and events',
  },
  {
    id: 'cdc-milestones',
    org: 'CDC',
    title: "CDC's Developmental Milestones",
    section: 'milestone checklists from 2 months to 5 years',
    url: 'https://www.cdc.gov/act-early/milestones/index.html',
    verifiedOn: V3,
    covers:
      'developmental milestones in play, learning, speech, behaviour and movement from infancy to age five',
  },
  {
    id: 'bts-pleural',
    org: 'British Thoracic Society',
    title: 'British Thoracic Society Guideline for pleural disease',
    year: '2023',
    section: 'whole guideline, published with the BTS Clinical Statement on Pleural Procedures',
    url: 'https://www.brit-thoracic.org.uk/clinical-resources/guidelines/pleural-disease-full-guideline/',
    verifiedOn: V3,
    covers:
      'pleural effusion, pneumothorax, pleural infection and pleural procedures including chest drains',
  },
  {
    id: 'aha-ecg',
    org: 'American Heart Association / American College of Cardiology / Heart Rhythm Society',
    title: 'Recommendations for the Standardization and Interpretation of the Electrocardiogram',
    section: 'Part II: diagnostic statement lexicon for ECG interpretation',
    url: 'https://www.ahajournals.org/doi/10.1161/CIRCULATIONAHA.106.180201',
    verifiedOn: V3,
    covers:
      'standardised ECG diagnostic terms, including sinus, supraventricular and ventricular rhythms and conduction',
  },
  {
    id: 'asco-ons-chemo',
    org: 'ASCO / Oncology Nursing Society',
    title:
      '2013 Updated American Society of Clinical Oncology/Oncology Nursing Society Chemotherapy Administration Safety Standards Including Standards for the Safe Administration and Management of Oral Chemotherapy',
    year: '2013',
    section: 'whole standards',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3731124/',
    verifiedOn: V3,
    covers:
      'safe chemotherapy ordering, preparation, handling and administration, patient education and toxicity monitoring',
  },
  {
    id: 'ncsbn-ana-delegation',
    org: 'NCSBN / ANA',
    title: 'National Guidelines for Nursing Delegation',
    year: '2019',
    section: 'whole guidelines',
    url: 'https://www.ncsbn.org/public-files/NGND-PosPaper_06.pdf',
    verifiedOn: V3,
    covers:
      'delegation to licensed practical/vocational nurses and unlicensed assistive personnel, including the Five Rights of Delegation',
  },
  {
    id: 'ahrq-teamstepps',
    org: 'AHRQ',
    title: 'TeamSTEPPS Communication Module: Overview of Key Concepts and Tools',
    section: 'SBAR and handoff tools',
    url: 'https://www.ahrq.gov/teamstepps-program/curriculum/communication/overview/index.html',
    verifiedOn: V3,
    covers:
      'SBAR structured communication and standardised handoff of information, authority and responsibility',
  },
  {
    id: 'osha-safe-handling',
    org: 'OSHA',
    title: 'Hospitals eTool: Patient Care Unit — Work-related Musculoskeletal Disorders',
    section: 'safe patient handling controls and assistive devices',
    url: 'https://www.osha.gov/etools/hospitals/patient-care-unit/work-related-musculoskeletal-disorders',
    verifiedOn: V3,
    covers:
      'safe patient handling programmes, minimising manual lifting, transfers, repositioning and assistive devices',
  },
  {
    id: 'nice-ng76',
    org: 'NICE',
    title: 'Child abuse and neglect',
    code: 'NG76',
    year: '2017',
    section: 'whole guidance',
    url: 'https://www.nice.org.uk/guidance/ng76',
    verifiedOn: V4,
    covers: 'recognising and responding to child abuse and neglect',
  },
  {
    id: 'nice-ng78',
    org: 'NICE',
    title: 'Cystic fibrosis: diagnosis and management',
    code: 'NG78',
    year: '2017',
    section: 'whole guidance',
    url: 'https://www.nice.org.uk/guidance/ng78',
    verifiedOn: V4,
    covers: 'cystic fibrosis diagnosis, monitoring and management including airway clearance',
  },
  {
    id: 'nice-ng29',
    org: 'NICE',
    title: 'Intravenous fluid therapy in children and young people in hospital',
    code: 'NG29',
    year: '2015',
    section: 'whole guidance',
    url: 'https://www.nice.org.uk/guidance/ng29',
    verifiedOn: V4,
    covers:
      'assessment, intravenous fluids and electrolyte monitoring in hospitalised children and young people',
    note: 'last updated 2020 on the NICE published-guidance list',
  },
  {
    id: 'nice-ng204',
    org: 'NICE',
    title: "Babies, children and young people's experience of healthcare",
    code: 'NG204',
    year: '2021',
    section: 'whole guidance',
    url: 'https://www.nice.org.uk/guidance/ng204',
    verifiedOn: V4,
    covers:
      'age- and developmentally appropriate communication, family involvement, support, continuity and coordination of care for babies, children and young people',
  },
  {
    id: 'nice-ng56',
    org: 'NICE',
    title: 'Multimorbidity: clinical assessment and management',
    code: 'NG56',
    year: '2016',
    section: 'whole guidance',
    url: 'https://www.nice.org.uk/guidance/ng56',
    verifiedOn: V4,
    covers:
      'assessment and personalised management of adults with two or more long-term conditions',
  },
  {
    id: 'who-chronic-pain-children',
    org: 'World Health Organization',
    title: 'Guidelines on the management of chronic pain in children',
    year: '2020',
    section: 'whole guideline',
    url: 'https://www.who.int/publications/i/item/9789240017870',
    verifiedOn: V4,
    covers:
      'biopsychosocial assessment with age-appropriate pain tools and physical, psychological and pharmacological management of chronic pain in children aged 0-19',
    note: 'chronic pain guideline; it does not cover acute procedural pain',
  },
  {
    id: 'who-child-injury',
    org: 'World Health Organization / UNICEF',
    title: 'World report on child injury prevention',
    year: '2008',
    section: 'whole report (WHO news summary page)',
    url: 'https://www.who.int/news/item/10-12-2008-preventable-injuries-kill-2000-children-every-day',
    verifiedOn: V4,
    covers:
      'unintentional childhood injury (road crashes, drowning, burns, falls, poisoning) and proven prevention measures',
  },
  {
    id: 'who-ilo-occupational-health',
    org: 'World Health Organization / International Labour Organization',
    title:
      'Caring for those who care: guide for the development and implementation of occupational health and safety programmes for health workers',
    year: '2022',
    section: 'whole guide',
    url: 'https://apps.who.int/iris/bitstream/handle/10665/351436/9789240040779-eng.pdf',
    verifiedOn: V4,
    covers:
      'occupational hazards for health workers (infectious, ergonomic, physical, chemical and psychosocial) and occupational health and safety programmes',
  },
  {
    id: 'who-digital-interventions',
    org: 'World Health Organization',
    title:
      'WHO guideline: recommendations on digital interventions for health system strengthening',
    year: '2019',
    section: 'whole guideline, including telemedicine recommendations',
    url: 'https://www.who.int/publications-detail-redirect/9789241550505',
    verifiedOn: V4,
    covers:
      'digital health interventions including telemedicine/telehealth as a complement to face-to-face care, with privacy safeguards',
  },
  {
    id: 'hhs-hipaa-cybersecurity',
    org: 'U.S. Department of Health and Human Services (OCR)',
    title: 'HIPAA Security Rule guidance: cybersecurity and security incident procedures',
    section: 'OCR cybersecurity newsletter, October 2022',
    url: 'https://www.hhs.gov/hipaa/for-professionals/security/guidance/cybersecurity-newsletter-october-2022/index.html',
    verifiedOn: V4,
    covers:
      'protecting electronic protected health information: administrative, physical and technical safeguards, audit controls and security incident response',
  },
  {
    id: 'onc-fhir',
    org: 'Office of the National Coordinator for Health IT / HL7',
    title: 'FHIR (Fast Healthcare Interoperability Resources)',
    section: 'eCQI Resource Center FHIR overview',
    url: 'https://ecqi.healthit.gov/fhir/about',
    verifiedOn: V4,
    covers:
      'the HL7 FHIR standard for exchanging healthcare information electronically and advancing interoperability between systems',
  },
  {
    id: 'icn-apn',
    org: 'International Council of Nurses',
    title: 'Guidelines on Advanced Practice Nursing',
    year: '2020',
    section: 'whole guidelines',
    url: 'https://www.icn.ch/system/files/documents/2020-04/ICN_APN%20Report_EN_WEB.pdf',
    verifiedOn: V4,
    covers:
      'advanced practice nursing definitions and scope, including the nurse practitioner and clinical nurse specialist roles',
  },
  {
    id: 'inacsl-debriefing',
    org: 'INACSL Standards Committee',
    title: 'Healthcare Simulation Standards of Best Practice: The Debriefing Process',
    year: '2021',
    section: 'whole standard (Clinical Simulation in Nursing 58, 27-32)',
    url: 'https://doi.org/10.1016/j.ecns.2021.08.011',
    verifiedOn: V4,
    covers:
      'planned feedback, debriefing and guided reflection in every simulation-based educational activity',
  },
  {
    id: 'nln-educator-competencies',
    org: 'National League for Nursing',
    title: 'Core Competencies for Academic Nurse Educators',
    section: 'competency list, including academic clinical nurse educator competencies',
    url: 'https://www.nln.org/education/nursing-education-competencies/core-competencies-for-academic-nurse-educators',
    verifiedOn: V4,
    covers:
      'facilitating learning, learner development, assessment and evaluation strategies, curriculum design and clinical teaching',
  },
  {
    id: 'ncsbn-transition',
    org: 'NCSBN',
    title: 'Transition to Practice Study in Hospital Settings',
    section: 'whole study report',
    url: 'https://www.ncsbn.org/public-files/Spector_Transition_to_Practice_Study_in_Hospital_Settings.pdf',
    verifiedOn: V4,
    covers:
      'structured transition-to-practice programmes for new graduate nurses, trained preceptors, feedback and reflection in the first year',
  },
  {
    id: 'nmc-revalidation',
    org: 'Nursing and Midwifery Council',
    title: 'How to revalidate with the NMC',
    year: '2019',
    section: 'whole document (updated March 2019)',
    url: 'https://www.nmc.org.uk/globalassets/sitedocuments/revalidation/how-to-revalidate-print-friendly.pdf',
    verifiedOn: V4,
    covers:
      'continuing professional development, written reflective accounts, reflective discussion and portfolio evidence for registration renewal',
  },
];

const BY_ID = new Map(SOURCES.map((doc) => [doc.id, doc]));

export function sourceById(id: string): SourceDoc | undefined {
  return BY_ID.get(id);
}

/** "NICE NG51 — Suspected sepsis… (whole guidance). https://…" */
export function citation(doc: SourceDoc): string {
  const code = doc.code ? ` ${doc.code}` : '';
  const year = doc.year ? `, ${doc.year}` : '';
  const note = doc.note ? ` — ${doc.note}` : '';
  return `${doc.org}${code} — ${doc.title} (${doc.section}${year})${note}. ${doc.url}`;
}

interface Rule {
  id: string;
  patterns: string[];
  /** Titles that must not be matched by this rule, checked first. */
  exclude?: string[];
}

/**
 * Ordered from the most specific topic to the most general: the first rule that
 * matches wins, so "hypertension in pregnancy" is not captured by the adult
 * hypertension rule.
 */
export const SOURCE_RULES: Rule[] = [
  { id: 'nice-ng76', patterns: ['child safeguarding', 'recognising abuse and neglect'] },
  { id: 'nice-ng78', patterns: ['cystic fibrosis'] },
  {
    id: 'nice-ng29',
    patterns: ['paediatric fluid and electrolyte', 'pediatric fluid and electrolyte'],
  },
  {
    id: 'who-chronic-pain-children',
    patterns: ['pain assessment in children', 'pain management in children'],
  },
  {
    id: 'nice-ng204',
    patterns: [
      'hospitalised child: family-centred',
      'hospitalized child: family-centered',
      'communicating with children at different developmental',
      'chronic illness in childhood: supporting',
      'discharge planning and health promotion for children',
    ],
  },
  {
    id: 'who-child-injury',
    patterns: ['accidental injury prevention in childhood', 'child injury prevention'],
  },
  { id: 'nice-ng56', patterns: ['complex multimorbidity', 'multimorbidity:'] },
  { id: 'who-ilo-occupational-health', patterns: ['occupational health nursing'] },
  { id: 'who-digital-interventions', patterns: ['telehealth in community nursing'] },
  { id: 'hhs-hipaa-cybersecurity', patterns: ['data privacy and cybersecurity'] },
  { id: 'onc-fhir', patterns: ['health information exchange and interoperability'] },
  {
    id: 'icn-apn',
    patterns: ['advanced practice roles: nurse practitioner', 'clinical nurse specialist role'],
  },
  {
    id: 'inacsl-debriefing',
    patterns: ['simulation-based nursing education', 'feedback and debriefing after simulation'],
  },
  {
    id: 'nln-educator-competencies',
    patterns: [
      'principles of teaching and learning in nursing',
      'designing a teaching session for nurses',
      'assessing learning and competency in clinical practice',
      'bedside teaching and clinical preceptorship',
    ],
  },
  {
    id: 'ncsbn-transition',
    patterns: [
      'transition to practice and the first year',
      'mentoring new graduates through preceptorship',
    ],
  },
  {
    id: 'nmc-revalidation',
    patterns: [
      'reflective practice and learning from experience',
      'continuing professional development for nurses',
      'professional portfolio, cpd',
    ],
  },
  {
    id: 'nice-ng133',
    patterns: [
      'pre-eclampsia',
      'preeclampsia',
      'pre eclampsia',
      'hypertension in pregnancy',
      'gestational hypertension',
      'eclampsia',
    ],
  },
  {
    id: 'rcog-gtg63',
    patterns: ['antepartum haemorrhage', 'placenta praevia', 'placental abruption', 'abruption'],
  },
  { id: 'rcog-gtg52', patterns: ['postpartum haemorrhage', 'postpartum hemorrhage', 'pph'] },
  { id: 'nice-ng126', patterns: ['ectopic pregnancy', 'miscarriage', 'early pregnancy loss'] },
  {
    id: 'nice-ng18',
    patterns: [
      'diabetes in children',
      'paediatric diabetes',
      'pediatric diabetes',
      'diabetes in young people',
    ],
  },
  {
    id: 'nice-ng194',
    patterns: [
      'postnatal care',
      'postpartum assessment',
      'postpartum care',
      'postnatal assessment',
    ],
  },
  {
    id: 'bts-oxygen',
    patterns: [
      'oxygen therapy',
      'oxygen administration',
      'oxygen saturation',
      'hypoxaemia',
      'hypoxemia',
      'oxygen delivery',
    ],
  },
  { id: 'sign-asthma', patterns: ['asthma'] },
  { id: 'nice-cg178', patterns: ['psychosis', 'schizophren'] },
  { id: 'nice-cg185', patterns: ['bipolar', 'mood stabiliser', 'mood stabilizer', 'lithium'] },
  {
    id: 'nice-ng249',
    patterns: [
      'falls risk',
      'fall prevention',
      'prevention of falls',
      'falls in older',
      'preventing falls',
      'falls prevention',
    ],
  },
  { id: 'nice-ng12', patterns: ['suspected cancer', 'cancer referral', 'recognising cancer'] },
  { id: 'nice-ng158', patterns: ['deep vein thrombosis', 'pulmonary embolism'] },
  {
    id: 'nice-ng39',
    patterns: ['major trauma', 'haemorrhage control', 'hemorrhage control', 'chest trauma'],
  },
  { id: 'nice-ng232', patterns: ['head injury', 'traumatic brain injury'] },
  {
    id: 'nice-cg103',
    patterns: ['delirium: recognition', 'icu delirium'],
    exclude: ['delirium tremens', 'alcohol'],
  },
  {
    id: 'nice-ng15',
    patterns: ['antimicrobial resistance and stewardship', 'antibiotic resistance and stewardship'],
  },
  { id: 'bts-pleural', patterns: ['pleural effusion', 'chest drain'] },
  { id: 'who-burn-management', patterns: ['burns: assessment, classification', 'burn care:'] },
  {
    id: 'nice-ng180',
    patterns: [
      'preoperative assessment',
      'pre-operative assessment',
      'pre-operative and post-operative',
      'post-anaesthesia care unit',
      'postoperative patient',
      'pain management after surgery',
    ],
    exclude: ['paediatric', 'pediatric'],
  },
  {
    id: 'asco-ons-chemo',
    patterns: [
      'safe handling of chemotherapy',
      'chemotherapy: principles, administration and safety',
      'chemotherapy safety',
    ],
  },
  { id: 'aha-ecg', patterns: ['ecg'] },
  { id: 'nice-ng51', patterns: ['sepsis', 'septic shock', 'sirs'] },
  {
    id: 'nice-ng185',
    patterns: ['acute coronary', 'stemi', 'nstemi', 'myocardial infarction', 'angina', 'troponin'],
  },
  { id: 'nice-ng106', patterns: ['heart failure', 'pulmonary oedema', 'pulmonary edema'] },
  { id: 'nice-ng196', patterns: ['atrial fibrillation', 'arrhythmia', 'anticoagul'] },
  { id: 'nice-ng136', patterns: ['hypertension', 'blood pressure'] },
  { id: 'nice-ng115', patterns: ['copd', 'chronic obstructive'] },
  { id: 'nice-ng250', patterns: ['pneumonia'] },
  { id: 'nice-ng148', patterns: ['acute kidney injury', 'aki '] },
  { id: 'nice-ng203', patterns: ['chronic kidney', 'dialysis', 'renal failure', 'nephro'] },
  {
    id: 'nice-cg141',
    patterns: [
      'gastrointestinal bleeding',
      'gi bleed',
      'haematemesis',
      'hematemesis',
      'melaena',
      'melena',
    ],
  },
  { id: 'nice-ng128', patterns: ['stroke', 'transient ischaemic', 'transient ischemic', 'tia '] },
  { id: 'nice-ng217', patterns: ['epilep', 'seizure', 'convulsion', 'status epilepticus'] },
  { id: 'nice-cg150', patterns: ['headache', 'migraine'] },
  {
    id: 'nice-cg184',
    patterns: ['gastro-oesophageal', 'gord', 'dyspepsia', 'peptic ulcer', 'gastritis'],
  },
  { id: 'nice-ng225', patterns: ['self-harm', 'self harm', 'suicid'] },
  { id: 'nice-ng222', patterns: ['depression', 'depressive', 'antidepressant'] },
  { id: 'nice-cg113', patterns: ['anxiety', 'panic disorder', 'anxiolytic'] },
  { id: 'nice-ng97', patterns: ['dementia', 'alzheimer'] },
  {
    id: 'nice-ng17',
    patterns: [
      'type 1 diabetes',
      'ketoacidosis',
      'dka',
      'hypoglycaemia',
      'hypoglycemia',
      'insulin',
    ],
  },
  { id: 'nice-ng28', patterns: ['type 2 diabetes', 'diabetes', 'diabetic foot', 'hba1c'] },
  {
    id: 'nice-ng235',
    patterns: [
      'labour',
      'labor',
      'intrapartum',
      'caesarean',
      'cesarean',
      'episiotomy',
      'perineal',
      'childbirth',
      'postnatal',
      'third stage',
    ],
  },
  { id: 'nice-ng201', patterns: ['antenatal', 'prenatal', 'pregnan', 'trimester'] },
  { id: 'nice-ng143', patterns: ['fever in', 'febrile child', 'fever without'] },
  {
    id: 'nice-cg179',
    patterns: [
      'pressure ulcer',
      'pressure injur',
      'pressure sore',
      'bedsore',
      'wound care',
      'wound healing',
    ],
  },
  {
    id: 'nice-cg32',
    patterns: [
      'enteral',
      'parenteral',
      'malnutrition',
      'tube feeding',
      'refeeding',
      'nutrition support',
      'nutritional assessment',
      'nutrition in critical illness',
    ],
  },
  {
    id: 'nice-cg174',
    patterns: [
      'intravenous fluid',
      'fluid therapy',
      'fluid balance',
      'fluid resuscitation',
      'iv fluids basics',
      'dehydration: causes',
      'overhydration',
      'fluid overload',
      'measuring intake and output',
    ],
  },
  {
    id: 'rcuk-2025',
    patterns: [
      'cardiac arrest',
      'resuscitation',
      'cpr',
      'basic life support',
      'advanced life support',
      'anaphylaxis',
      'defibrillat',
      'airway management',
      'choking',
    ],
  },
  {
    id: 'who-basic-emergency-care',
    patterns: ['triage', 'abcde', 'primary survey', 'shock'],
    exclude: ['acute abdomen', 'post-shock'],
  },
  {
    id: 'cdc-cauti',
    patterns: [
      'urinary catheterisation care',
      'urinary catheter care',
      'catheter-associated uti',
      'skills mastery: urinary catheterisation',
    ],
    exclude: ['bladder scanning'],
  },
  {
    id: 'cdc-intravascular-catheter',
    patterns: ['iv cannula', 'central venous access', 'intravenous therapy and cannulation'],
  },
  {
    id: 'rcp-news2',
    patterns: [
      'vital sign',
      'early warning',
      'deteriorat',
      'news2',
      'track and trigger',
      'respiratory rate',
    ],
  },
  {
    id: 'who-hand-hygiene',
    patterns: ['hand hygiene', 'handwashing', 'hand washing', 'five moments'],
  },
  {
    id: 'who-ipc-core',
    patterns: [
      'infection control',
      'infection prevention',
      'personal protective',
      'ppe',
      'aseptic',
      'steril',
      'disinfect',
      'isolation precaution',
      'standard precaution',
      'chain of infection',
      'healthcare-associated infection',
      'nosocomial',
      'transmission-based',
    ],
  },
  {
    id: 'who-patient-safety-plan',
    patterns: [
      'patient safety culture',
      'incident reporting',
      'sentinel events',
      'root cause analysis',
      'human factors and ergonomics in patient safety',
      'whistleblowing and speaking up for safety',
    ],
  },
  { id: 'ncsbn-ana-delegation', patterns: ['delegation'] },
  {
    id: 'cdc-epidemiology',
    patterns: [
      'epidemiology basics',
      'outbreak investigation',
      'surveillance systems',
      'communicable disease control',
      'contact tracing',
    ],
  },
  {
    id: 'cdc-milestones',
    patterns: [
      'growth and development: the infant',
      'growth and development: the toddler',
      'growth and development: the preschool',
    ],
  },
  {
    id: 'osha-safe-handling',
    patterns: [
      'safe patient handling',
      'bed-to-chair transfers',
      'assisting with ambulation',
      'repositioning and turning patients',
    ],
  },
  {
    id: 'who-breastfeeding',
    patterns: ['breastfeeding support'],
    exclude: ['formula feeding and safe preparation'],
  },
  {
    id: 'nice-ng31',
    patterns: ['palliative', 'end-of-life', 'end of life', 'dying', 'bereavement', 'hospice'],
  },
  {
    id: 'nice-ng5',
    patterns: ['medication', 'medicines', 'prescribing', 'drug'],
    exclude: [
      'absorption',
      'distribution',
      'metabolism',
      'excretion',
      'pharmacokinetic',
      'pharmacodynamic',
      'receptor',
      'drug names',
      'drug development',
      'clinical trial',
    ],
  },
  {
    id: 'who-pocket-children',
    patterns: [
      'neonatal',
      'newborn',
      'sick child',
      'childhood pneumonia',
      'paediatric emergency',
      'pediatric emergency',
      'severe acute malnutrition',
      'neonatal jaundice',
      'neonatal sepsis',
      'gastroenteritis in children',
      'respiratory emergencies in children',
      'acutely unwell child',
      'failure to thrive',
      'fever and dehydration in children',
      'common childhood infections',
      'paediatric health assessment',
      'pediatric health assessment',
      'paediatric assessment: children are not small adults',
    ],
  },
  { id: 'ahrq-teamstepps', patterns: ['sbar', 'handover', 'handoff'] },
  { id: 'cdc-immunization', patterns: ['vaccine', 'immunisation', 'immunization'] },
  {
    id: 'who-mhgap',
    patterns: [
      'substance use',
      'alcohol withdrawal',
      'alcohol use disorder',
      'mental health assessment',
      'mental status examination',
    ],
  },
  {
    id: 'icn-ethics',
    patterns: [
      'ethic',
      'advocacy',
      'patient advocate',
      'patient rights',
      'informed consent',
      'professional identity',
      'professionalism',
      'accountab',
      'scope of practice',
      'code of conduct',
      'confidentiality',
    ],
  },
  {
    id: 'cochrane-handbook',
    patterns: [
      'evidence-based',
      'evidence based',
      'research method',
      'research process',
      'pico',
      'literature search',
      'searching the literature',
      'appraisal',
      'appraising qualitative research',
      'basic statistics',
      'systematic review',
      'randomised',
      'randomized',
      'cohort',
      'case-control',
      'bias',
      'meta-analysis',
    ],
  },
];

/** The best source for a piece of content, or null when nothing applies. */
export function sourceForText(text: string): SourceDoc | null {
  const haystack = text.toLowerCase();
  for (const rule of SOURCE_RULES) {
    if (rule.exclude?.some((pattern) => haystack.includes(pattern))) continue;
    if (rule.patterns.some((pattern) => haystack.includes(pattern))) {
      const doc = sourceById(rule.id);
      if (doc) return doc;
    }
  }
  return null;
}

/**
 * Match on the lesson title only. The unit name is not evidence: a unit called
 * "Pharmacology & Medication Safety" would otherwise attach a medication-safety
 * guideline to a lesson about drug metabolism, which is exactly the kind of
 * attribution this file must not make.
 */
export function sourceForLesson(lesson: {
  title: string;
  unit?: string;
  levelName?: string;
}): SourceDoc | null {
  return sourceForText(lesson.title);
}

// ---------------------------------------------------------------------------
// OpenStax textbook layer — background reading, NOT verified documents
// ---------------------------------------------------------------------------
//
// A peer-reviewed open textbook is not a clinical guideline, so nothing in
// this layer may be presented as a verified-document citation or counted in
// verified coverage (see referenceRegistry.ts). What a textbook entry claims
// is only: this real book exists at this stable URL (opened and
// scope-checked on `checkedOn`, 2026-12-10), and its stated scope / table of
// contents covers the lesson topic it is mapped to. It does not claim the
// lesson text was checked against the book, and it never replaces a
// guideline for clinical decisions.
//
// Mapping is by lesson topic (title patterns), with a unit gate where a
// pattern would otherwise capture a different population (e.g. adult health
// assessment vs paediatric assessment). Level synthesis / review lessons get
// only the subject textbook for that level, as background reading for the
// subject being reviewed — never a verified citation, and never where no
// book matches the subject (paediatric and advanced/global synthesis, OSCE,
// licensure and exam-strategy lessons stay unmapped).

export interface TextbookDoc {
  id: string;
  org: string;
  title: string;
  url: string;
  /** The day this exact book page was opened and its scope read. */
  checkedOn: string;
  /** Scope as the publisher states it on the book page / preface. */
  covers: string;
}

const T = '2026-12-10';

export const TEXTBOOKS: TextbookDoc[] = [
  {
    id: 'openstax-ap2e',
    org: 'OpenStax (Rice University)',
    title: 'Anatomy and Physiology 2e',
    url: 'https://openstax.org/books/anatomy-and-physiology-2e/pages/preface',
    checkedOn: T,
    covers:
      'cells, tissues and the structure and function of each body system, homeostasis, fluid, electrolyte and acid-base balance',
  },
  {
    id: 'openstax-microbiology',
    org: 'OpenStax (Rice University)',
    title: 'Microbiology',
    url: 'https://openstax.org/books/microbiology/pages/preface',
    checkedOn: T,
    covers:
      'microorganisms, pathogenicity, antimicrobial drugs and innate and adaptive host defences',
  },
  {
    id: 'openstax-fundamentals',
    org: 'OpenStax (Rice University)',
    title: 'Fundamentals of Nursing',
    url: 'https://openstax.org/details/books/fundamentals-nursing',
    checkedOn: T,
    covers:
      'nursing profession and theories, healthcare environment, nursing process and clinical judgment, hygiene, mobility, elimination, sleep, pain assessment, leadership, quality improvement and evidence-based practice',
  },
  {
    id: 'openstax-clinical-skills',
    org: 'OpenStax (Rice University)',
    title: 'Clinical Nursing Skills',
    url: 'https://openstax.org/details/books/clinical-nursing-skills',
    checkedOn: T,
    covers:
      'hands-on procedures (hygiene, mobility, vital signs, medication administration, wound care, intravenous therapy, catheterisation, tracheostomy care) and health history / physical assessment by body system',
  },
  {
    id: 'openstax-med-surg',
    org: 'OpenStax (Rice University)',
    title: 'Medical-Surgical Nursing',
    url: 'https://openstax.org/details/books/medical-surgical-nursing',
    checkedOn: T,
    covers:
      'adult medical-surgical care by body system, pathophysiology, chronic illness, fluid/electrolyte and acid-base imbalances, perioperative care, cancer, emergency and critical care, disaster, rehabilitation and health-care technology trends',
  },
  {
    id: 'openstax-maternal-newborn',
    org: 'OpenStax (Rice University)',
    title: 'Maternal-Newborn Nursing',
    url: 'https://openstax.org/details/books/maternal-newborn-nursing',
    checkedOn: T,
    covers: 'pregnancy, birth, postpartum, newborn care and reproductive health',
  },
  {
    id: 'openstax-pharmacology',
    org: 'OpenStax (Rice University)',
    title: 'Pharmacology for Nurses',
    url: 'https://openstax.org/details/books/pharmacology',
    checkedOn: T,
    covers:
      'therapeutic use of drugs by body system, pathophysiology and medications used in treatment, safe administration and medication education',
  },
  {
    id: 'openstax-nutrition',
    org: 'OpenStax (Rice University)',
    title: 'Nutrition for Nurses',
    url: 'https://openstax.org/books/nutrition/pages/preface',
    checkedOn: T,
    covers:
      'macronutrients, micronutrients and hydration, nutrition in wellness, disease prevention and disease management across the lifespan and body systems',
  },
  {
    id: 'openstax-population-health',
    org: 'OpenStax (Rice University)',
    title: 'Population Health for Nurses',
    url: 'https://openstax.org/details/books/population-health',
    checkedOn: T,
    covers:
      'community and public health nursing, social determinants of health, health equity, health promotion and disease prevention, culturally congruent care, vulnerable populations and disaster management',
  },
  {
    id: 'openstax-psychiatric-mental-health',
    org: 'OpenStax (Rice University)',
    title: 'Psychiatric-Mental Health Nursing',
    url: 'https://openstax.org/details/books/psychiatric-mental-health',
    checkedOn: T,
    covers:
      'psychiatric and mental health conditions, therapeutic relationships and communication, and nursing approaches in mental health settings',
  },
  {
    id: 'openstax-lifespan-development',
    org: 'OpenStax (Rice University)',
    title: 'Lifespan Development',
    url: 'https://openstax.org/details/books/lifespan-development',
    checkedOn: T,
    covers: 'physical, cognitive, social and emotional human development across the lifespan',
  },
  {
    id: 'openstax-organizational-behavior',
    org: 'OpenStax (Rice University)',
    title: 'Organizational Behavior',
    url: 'https://openstax.org/details/books/organizational-behavior',
    checkedOn: T,
    covers:
      'individuals and groups in organisations: leadership, teams, conflict, change, performance and organisational culture (general background, not nursing-specific)',
  },
];

const TEXTBOOK_BY_ID = new Map(TEXTBOOKS.map((doc) => [doc.id, doc]));

export function textbookById(id: string): TextbookDoc | undefined {
  return TEXTBOOK_BY_ID.get(id);
}

/** "OpenStax (Rice University) — Fundamentals of Nursing (textbook…). https://…" */
export function textbookCitation(doc: TextbookDoc): string {
  return `${doc.org} — ${doc.title} (open textbook, background reading; book page scope-checked ${doc.checkedOn}). ${doc.url}`;
}

interface TextbookRule {
  id: string;
  patterns: string[];
  /** When set, the lesson unit must be one of these (population guard). */
  units?: string[];
  exclude?: string[];
}

/**
 * Exam-technique lessons never get a textbook link: no book in the layer
 * covers OSCE marking, licensure blueprints or question technique.
 * Subject synthesis/review lessons are mapped below to that subject's book
 * as background reading only.
 */
const TEXTBOOK_GLOBAL_EXCLUDE = ['osce', 'licensure examination', 'exam strategy'];

/** Ordered most-specific first, like SOURCE_RULES. */
export const TEXTBOOK_RULES: TextbookRule[] = [
  // Subject synthesis/review + integrated reasoning: background book for the
  // subject reviewed. Paediatric and advanced/global synthesis have no
  // matching book and deliberately match nothing here.
  {
    id: 'openstax-fundamentals',
    patterns: [
      'synthesis in nursing foundations',
      'foundations review, exam preparation',
      'synthesis in fundamental nursing practice',
      'fundamentals review, exam preparation',
      'synthesis in leadership, management and quality',
      'leadership and quality review',
      'evidence, research and informatics review',
      'nursing documentation systems and standardised language',
    ],
  },
  {
    id: 'openstax-ap2e',
    patterns: ['synthesis in anatomy, physiology and homeostasis', 'anatomy and physiology review'],
  },
  { id: 'openstax-microbiology', patterns: ['microbiology and immunology review'] },
  {
    id: 'openstax-clinical-skills',
    patterns: ['synthesis in health assessment', 'health assessment review'],
  },
  { id: 'openstax-pharmacology', patterns: ['pharmacology review, exam preparation'] },
  {
    id: 'openstax-nutrition',
    patterns: [
      'synthesis in nutrition, hydration and elimination',
      'nutrition and elimination review',
    ],
  },
  {
    id: 'openstax-psychiatric-mental-health',
    patterns: ['synthesis in mental health nursing', 'mental health review'],
  },
  {
    id: 'openstax-population-health',
    patterns: [
      'synthesis in community and public health nursing',
      'community health review',
      'teaching in the community and group education',
    ],
  },
  {
    id: 'openstax-lifespan-development',
    patterns: ['play as therapy: supporting development in hospital'],
  },
  {
    id: 'openstax-med-surg',
    patterns: [
      'synthesis in adult cardiopulmonary health',
      'adult health i review',
      'synthesis in adult health nursing ii',
      'adult health ii review',
      'synthesis in emergency and critical care',
      'emergency and critical care review',
      'synthesis in perioperative and oncology care',
      'integrated reasoning: chest pain',
      'integrated reasoning: shortness of breath',
      'integrated reasoning: acute abdomen',
      'using data dashboards for clinical decisions',
    ],
  },
  {
    id: 'openstax-maternal-newborn',
    patterns: [
      'menstrual disorders',
      'polycystic ovary',
      'contraception:',
      'infertility:',
      'fetal monitoring',
      'normal vaginal birth',
      'transition to extrauterine life',
      'apgar scoring',
      'preterm birth',
      'formula feeding and safe preparation',
      'congenital anomalies',
      'small-for-gestational-age',
      'safe sleep and sudden infant death',
    ],
  },
  {
    id: 'openstax-psychiatric-mental-health',
    patterns: [
      'therapeutic relationship in mental health',
      'therapeutic communication',
      'obsessive-compulsive',
      'hallucinations and delusions',
      'crisis intervention',
      'de-escalation techniques',
      'eating disorders',
      'personality disorders',
      'electroconvulsive therapy',
      'cognitive behavioural therapy',
      'trauma-informed care',
      'stigma and recovery-oriented',
      'post-traumatic stress',
      'attention deficit hyperactivity',
      'autism spectrum',
      'somatic symptom and dissociative',
      'therapeutic milieu',
      'older adult with mental illness',
      'relapse prevention and community mental health',
    ],
  },
  {
    id: 'openstax-population-health',
    patterns: [
      'social determinants of health',
      'health promotion models',
      'ottawa charter',
      'community assessment',
      'community diagnosis',
      'family assessment: genograms',
      'home visiting',
      'school nursing',
      'vulnerable populations',
      'refugee and migrant health',
      'healthy ageing in the community',
      'disaster nursing',
      'public health emergencies',
      'environmental health:',
      'global health',
      'health education in the community',
      'chronic disease prevention in the community',
      'maternal and child health in the community',
      'adolescent health:',
      'mental health in the community',
      'nutrition and food security',
      'cultural competence in community care',
      'cultural competence and transcultural nursing',
      'community-based participatory',
      'rural and remote community nursing',
      'primary health care:',
      'case management and care coordination in the community',
      'health literacy: assessing and supporting',
      'evaluating community health programmes',
      'health equity and social justice',
      'nursing in low-resource settings',
      'humanitarian and disaster nursing',
    ],
  },
  {
    id: 'openstax-nutrition',
    patterns: [
      'macronutrients:',
      'micronutrients:',
      'body mass index and waist circumference',
      'therapeutic diets:',
      'diabetic diet:',
      'low-sodium diet',
      'renal diet:',
      'low-fat and low-cholesterol',
      'nutrition in childhood and adolescence',
      'nutrition in older adults',
      'influences on food choices',
      'nutritional needs and feeding difficulties in childhood',
    ],
  },
  {
    id: 'openstax-pharmacology',
    patterns: [
      'introduction to pharmacology',
      'drug absorption',
      'drug distribution',
      'drug metabolism',
      'drug excretion',
      'pharmacodynamics:',
      'non-opioid analgesics',
      'opioid analgesics and safe pain',
      'opioid overdose: recognition and naloxone',
    ],
  },
  {
    id: 'openstax-lifespan-development',
    patterns: [
      'growth and development: the infant',
      'growth and development: the toddler',
      'growth and development: the preschool',
      'growth and development: the school-age',
      'adolescent growth and development',
    ],
  },
  {
    id: 'openstax-ap2e',
    patterns: [
      'anatomy & physiology overview',
      'anatomy and physiology of the female reproductive',
      'arterial blood gas analysis',
      'cells: structure',
      'cell division',
      'epithelial, connective',
      'homeostasis and negative feedback',
      'positive feedback and homeostatic',
      'integumentary system',
      'skeletal system',
      'muscular system',
      'nervous system: organisation',
      'neurons, synapses',
      'central nervous system: brain',
      'spinal cord and spinal reflexes',
      'peripheral nervous system',
      'autonomic nervous system',
      'sensory systems',
      'cardiovascular system: heart structure',
      'blood: composition',
      'respiratory system',
      'gas exchange and oxygen transport',
      'urine formation',
      'digestive system',
      'absorption of nutrients',
      'endocrine system: hormones',
      'reproductive system: male and female anatomy',
      'menstrual cycle and hormonal',
      'electrolyte balance and acid-base',
    ],
  },
  {
    id: 'openstax-microbiology',
    patterns: [
      'introduction to microbiology',
      'bacterial cell structure',
      'bacterial growth',
      'bacterial pathogenicity',
      'viruses: structure',
      'fungi: yeasts',
      'parasites: protozoa',
      'normal flora',
      'how pathogens cause disease',
      'bacterial toxins',
      'antimicrobial agents: how antibiotics work',
      'antibiotics: classes and mechanisms',
      'modes of transmission of infectious disease',
      'innate immunity',
      'inflammation: the acute inflammatory',
      'phagocytes',
      'adaptive immunity',
      'antigens, antibodies',
      'cell-mediated immunity',
      'hypersensitivity reactions',
      'immunodeficiency and autoimmune',
    ],
  },
  {
    id: 'openstax-clinical-skills',
    units: ['Health Assessment & Clinical Reasoning', 'Cardiovascular Assessment'],
    patterns: [
      'health history interview',
      'review of systems',
      'inspection, palpation, percussion and auscultation',
      'pain assessment using pqrst',
      'pain rating scales',
      'head-to-toe assessment',
      'cardiovascular assessment',
      'heart sounds',
      'respiratory assessment',
      'breath sounds',
      'neurological assessment and the glasgow',
      'cranial nerves',
      'abdominal assessment',
      'musculoskeletal assessment',
      'skin assessment and lesion',
      'peripheral pulses and oedema',
      'focused versus comprehensive assessment',
      'assessing the older adult',
      'documenting assessment findings',
    ],
  },
  {
    id: 'openstax-clinical-skills',
    patterns: [
      'hygiene care and bed bathing',
      'oral care for dependent',
      'range-of-motion exercises',
      'making an occupied bed',
      'hair, nail and foot care',
      'feeding and swallowing assistance',
      'swallowing difficulties and aspiration',
      'elimination care: bedpan',
      'toileting and continence care',
      'positioning for breathing and drainage',
      'heat and cold therapy',
      'wound assessment',
      'suture and staple care',
      'collecting a urine specimen',
      'collecting stool and sputum',
      'venous blood sampling',
      'bladder scanning and intermittent catheterisation',
      'suctioning',
      'nasogastric tube care',
      'tracheostomy care',
      'administering enemas',
      'stoma care',
      'intramuscular and subcutaneous injections',
      'skills mastery: wound',
    ],
  },
  {
    id: 'openstax-fundamentals',
    patterns: [
      'introduction to nursing',
      'history of nursing',
      'florence nightingale',
      'definition of nursing and its four core roles',
      'professional nursing roles:',
      'nursing regulation, licensure',
      'nursing specialties and career pathways',
      'nursing theory and conceptual models',
      'nightingale’s environmental theory',
      'self-care deficit theory',
      'adaptation model',
      'theory of human caring',
      'novice to expert model',
      'clinical judgment model',
      'clinical judgment measurement model',
      'applying theory and clinical judgment',
      'tanner',
      'healthcare systems: structure',
      'levels of care and the continuum',
      'legal issues in nursing:',
      'nursing process:',
      'nanda nursing diagnoses',
      'smart goals for patient care',
      'individualised care plan',
      'maslow hierarchy',
      'objective and subjective data',
      'clustering data to identify',
      'evaluating outcomes and revising the care plan',
      'critical thinking in everyday nursing',
      'comfort measures and promoting sleep',
      'documentation of nursing procedures',
      'urinary elimination:',
      'urinary retention:',
      'bowel elimination:',
      'constipation:',
      'diarrhea:',
      'breaking bad news:',
      'leadership styles in nursing',
      'management versus leadership',
      'staffing models and safe workload',
      'charge nurse role',
      'leading interprofessional rounds',
      'quality improvement methods',
      'lean thinking in healthcare',
      'six sigma',
      'clinical audit:',
      'measuring quality:',
      'patient experience and satisfaction',
      'surgical safety checklists',
      'learning organisation in healthcare',
      'levels of evidence and evidence hierarchies',
      'implementing evidence into clinical practice',
      'teaching patients: health literacy',
    ],
  },
  {
    id: 'openstax-organizational-behavior',
    patterns: [
      'building effective nursing teams',
      'conflict management in the nursing team',
      'change management in clinical practice',
      'time management and clinical prioritisation',
      'mentoring and coaching junior nurses',
      'performance management and constructive feedback',
      'managing difficult conversations with staff',
    ],
  },
  {
    id: 'openstax-med-surg',
    exclude: ['paediatric', 'pediatric', 'childhood', 'in children'],
    patterns: [
      // Fluid / electrolyte, emergency & critical care, perioperative, cancer, rehab, technology
      'hyponatremia:',
      'hypernatremia:',
      'hypokalemia:',
      'hyperkalemia:',
      'calcium imbalances:',
      'magnesium and phosphate imbalances',
      'kidney function, fluids and electrolytes',
      'poisoning and overdose:',
      'non-invasive ventilation:',
      'mechanical ventilation basics',
      'vasopressors and inotropes:',
      'invasive monitoring: arterial lines',
      'sedation and analgesia in critical care',
      'blood transfusion in emergency',
      'hypothermia and hyperthermia emergencies',
      'drowning and near-drowning',
      'major incident and disaster response',
      'anaesthesia basics:',
      'airway in anaesthesia:',
      'intraoperative roles:',
      'cancer pathophysiology:',
      'cancer staging and grading:',
      'chemotherapy side effects:',
      'radiation therapy nursing:',
      'oncological emergencies:',
      'immunotherapy and targeted therapy:',
      'rehabilitation principles:',
      'cardiac rehabilitation:',
      'pulmonary rehabilitation:',
      'chronic disease self-management:',
      'rehabilitation after orthopaedic surgery',
      'spinal cord injury rehabilitation:',
      'chronic pain management in rehabilitation',
      'assistive technology and adaptive equipment',
      'discharge planning and community reintegration',
      'electronic health records in nursing practice',
      'clinical decision support systems',
      'telehealth and remote patient monitoring',
      'mobile health applications in patient care',
      'artificial intelligence tools in clinical documentation',
      'evaluating digital health technologies',
      'future of nursing: ai, genomics',
      // Adult health by body system
      'valvular heart disease',
      'infective endocarditis:',
      'tuberculosis:',
      'respiratory failure:',
      'meningitis:',
      'increased intracranial pressure:',
      'thyroid disorders:',
      'adrenal disorders:',
      'pituitary disorders:',
      'endocrine emergencies:',
      'inflammatory bowel disease:',
      'bowel obstruction:',
      'colorectal cancer:',
      'diverticular disease:',
      'peritonitis:',
      'hernia:',
      'malabsorption and celiac',
      'liver cirrhosis:',
      'hepatic encephalopathy:',
      'hepatitis:',
      'acute liver failure:',
      'gallbladder disease:',
      'pancreatitis:',
      'pancreatic cancer basics',
      'fractures:',
      'fracture care:',
      'hip fracture:',
      'osteoporosis:',
      'osteoarthritis:',
      'rheumatoid arthritis:',
      'gout and crystal arthritis:',
      'back pain and spinal disorders:',
      'spinal cord injury:',
      'joint replacement:',
      'amputation:',
      'skin disorders:',
      'anemia:',
      'leukemia:',
      'lymphoma:',
      'hiv and aids:',
    ],
  },
];

/**
 * The background textbook for a lesson, or null. Topic first; the unit gate
 * only guards population (adult vs paediatric assessment). This never
 * upgrades a lesson to verified — see referenceRegistry.ts.
 */
export function textbookForLesson(lesson: {
  title: string;
  unit?: string;
  levelName?: string;
}): TextbookDoc | null {
  const haystack = lesson.title.toLowerCase();
  if (TEXTBOOK_GLOBAL_EXCLUDE.some((pattern) => haystack.includes(pattern))) return null;
  for (const rule of TEXTBOOK_RULES) {
    if (rule.units && !(lesson.unit && rule.units.includes(lesson.unit))) continue;
    if (rule.exclude?.some((pattern) => haystack.includes(pattern))) continue;
    if (rule.patterns.some((pattern) => haystack.includes(pattern))) {
      const doc = textbookById(rule.id);
      if (doc) return doc;
    }
  }
  return null;
}
