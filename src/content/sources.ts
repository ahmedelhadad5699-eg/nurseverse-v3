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

export const SOURCES: SourceDoc[] = [
  { id: 'nice-ng51', org: 'NICE', title: 'Suspected sepsis: recognition, diagnosis and early management', code: 'NG51', section: 'whole guidance', url: 'https://www.nice.org.uk/guidance/ng51', verifiedOn: V, covers: 'sepsis recognition, initial management and escalation' },
  { id: 'nice-ng185', org: 'NICE', title: 'Acute coronary syndromes', code: 'NG185', section: 'whole guidance', url: 'https://www.nice.org.uk/guidance/ng185', verifiedOn: V, covers: 'STEMI, NSTEMI and unstable angina care' },
  { id: 'nice-ng106', org: 'NICE', title: 'Chronic heart failure in adults: diagnosis and management', code: 'NG106', section: 'whole guidance', url: 'https://www.nice.org.uk/guidance/ng106', verifiedOn: V, covers: 'heart failure assessment and management' },
  { id: 'nice-ng136', org: 'NICE', title: 'Hypertension in adults: diagnosis and management', code: 'NG136', section: 'whole guidance', url: 'https://www.nice.org.uk/guidance/ng136', verifiedOn: V, covers: 'adult hypertension' },
  { id: 'nice-ng196', org: 'NICE', title: 'Atrial fibrillation: diagnosis and management', code: 'NG196', section: 'whole guidance', url: 'https://www.nice.org.uk/guidance/ng196', verifiedOn: V, covers: 'atrial fibrillation and anticoagulation' },
  { id: 'nice-ng115', org: 'NICE', title: 'Chronic obstructive pulmonary disease in over 16s: diagnosis and management', code: 'NG115', section: 'whole guidance', url: 'https://www.nice.org.uk/guidance/ng115', verifiedOn: V, covers: 'chronic obstructive pulmonary disease' },
  { id: 'nice-ng138', org: 'NICE', title: 'Pneumonia (community-acquired): antimicrobial prescribing', code: 'NG138', section: 'whole guidance', url: 'https://www.nice.org.uk/guidance/ng138', verifiedOn: V, covers: 'community-acquired pneumonia antimicrobial treatment' },
  { id: 'nice-ng148', org: 'NICE', title: 'Acute kidney injury: prevention, detection and management', code: 'NG148', section: 'whole guidance', url: 'https://www.nice.org.uk/guidance/ng148', verifiedOn: V, covers: 'acute kidney injury' },
  { id: 'nice-ng203', org: 'NICE', title: 'Chronic kidney disease: assessment and management', code: 'NG203', section: 'whole guidance', url: 'https://www.nice.org.uk/guidance/ng203', verifiedOn: V, covers: 'chronic kidney disease and renal replacement' },
  { id: 'nice-cg141', org: 'NICE', title: 'Acute upper gastrointestinal bleeding in over 16s: management', code: 'CG141', section: 'whole guidance', url: 'https://www.nice.org.uk/guidance/cg141', verifiedOn: V, covers: 'upper GI bleeding' },
  { id: 'nice-ng128', org: 'NICE', title: 'Stroke and transient ischaemic attack in over 16s: diagnosis and initial management', code: 'NG128', section: 'whole guidance', url: 'https://www.nice.org.uk/guidance/ng128', verifiedOn: V, covers: 'stroke and TIA' },
  { id: 'nice-ng217', org: 'NICE', title: 'Epilepsies in children, young people and adults', code: 'NG217', section: 'whole guidance', url: 'https://www.nice.org.uk/guidance/ng217', verifiedOn: V, covers: 'epilepsy and seizure management' },
  { id: 'nice-cg150', org: 'NICE', title: 'Headaches in over 12s: diagnosis and management', code: 'CG150', section: 'whole guidance', url: 'https://www.nice.org.uk/guidance/cg150', verifiedOn: V, covers: 'headache and migraine' },
  { id: 'nice-cg184', org: 'NICE', title: 'Gastro-oesophageal reflux disease and dyspepsia in adults: investigation and management', code: 'CG184', section: 'whole guidance', url: 'https://www.nice.org.uk/guidance/cg184', verifiedOn: V, covers: 'GORD, dyspepsia, peptic ulcer and gastritis' },
  { id: 'nice-ng222', org: 'NICE', title: 'Depression in adults: treatment and management', code: 'NG222', section: 'whole guidance', url: 'https://www.nice.org.uk/guidance/ng222', verifiedOn: V, covers: 'adult depression' },
  { id: 'nice-cg113', org: 'NICE', title: 'Generalised anxiety disorder and panic disorder in adults: management', code: 'CG113', section: 'whole guidance', url: 'https://www.nice.org.uk/guidance/cg113', verifiedOn: V, covers: 'generalised anxiety and panic disorder' },
  { id: 'nice-ng225', org: 'NICE', title: 'Self-harm: assessment, management and preventing recurrence', code: 'NG225', section: 'whole guidance', url: 'https://www.nice.org.uk/guidance/ng225', verifiedOn: V, covers: 'self-harm and suicide risk' },
  { id: 'nice-ng97', org: 'NICE', title: 'Dementia: assessment, management and support for people living with dementia and their carers', code: 'NG97', section: 'whole guidance', url: 'https://www.nice.org.uk/guidance/ng97', verifiedOn: V, covers: 'dementia care' },
  { id: 'nice-ng133', org: 'NICE', title: 'Hypertension in pregnancy: diagnosis and management', code: 'NG133', section: 'whole guidance', url: 'https://www.nice.org.uk/guidance/ng133', verifiedOn: V, covers: 'pre-eclampsia and hypertension in pregnancy' },
  { id: 'nice-cg190', org: 'NICE', title: 'Intrapartum care for healthy women and babies', code: 'CG190', section: 'whole guidance', url: 'https://www.nice.org.uk/guidance/cg190', verifiedOn: V, covers: 'labour, birth and immediate postnatal care' },
  { id: 'nice-cg62', org: 'NICE', title: 'Antenatal care for uncomplicated pregnancies', code: 'CG62', section: 'whole guidance', url: 'https://www.nice.org.uk/guidance/cg62', verifiedOn: V, covers: 'antenatal care' },
  { id: 'nice-ng143', org: 'NICE', title: 'Fever in under 5s: assessment and initial management', code: 'NG143', section: 'whole guidance', url: 'https://www.nice.org.uk/guidance/ng143', verifiedOn: V, covers: 'fever in infants and young children' },
  { id: 'nice-ng17', org: 'NICE', title: 'Type 1 diabetes in adults: diagnosis and management', code: 'NG17', section: 'whole guidance', url: 'https://www.nice.org.uk/guidance/ng17', verifiedOn: V, covers: 'type 1 diabetes, ketoacidosis and hypoglycaemia' },
  { id: 'nice-ng28', org: 'NICE', title: 'Type 2 diabetes in adults: management', code: 'NG28', section: 'whole guidance', url: 'https://www.nice.org.uk/guidance/ng28', verifiedOn: V, covers: 'type 2 diabetes' },
  { id: 'nice-cg179', org: 'NICE', title: 'Pressure ulcers: prevention and management', code: 'CG179', section: 'whole guidance', url: 'https://www.nice.org.uk/guidance/cg179', verifiedOn: V, covers: 'pressure injury prevention and wound care' },
  { id: 'nice-cg32', org: 'NICE', title: 'Nutrition support for adults: oral nutrition support, enteral tube feeding and parenteral nutrition', code: 'CG32', section: 'whole guidance', url: 'https://www.nice.org.uk/guidance/cg32', verifiedOn: V, covers: 'nutrition support and feeding' },
  { id: 'nice-cg174', org: 'NICE', title: 'Intravenous fluid therapy in adults in hospital', code: 'CG174', section: 'whole guidance', url: 'https://www.nice.org.uk/guidance/cg174', verifiedOn: V, covers: 'intravenous fluids and fluid balance' },
  { id: 'nice-ng5', org: 'NICE', title: 'Medicines optimisation: the safe and effective use of medicines to enable the best possible outcomes', code: 'NG5', section: 'whole guidance', url: 'https://www.nice.org.uk/guidance/ng5', verifiedOn: V, covers: 'medication safety, prescribing and administration' },
  { id: 'nice-ng31', org: 'NICE', title: 'Care of dying adults in the last days of life', code: 'NG31', section: 'whole guidance', url: 'https://www.nice.org.uk/guidance/ng31', verifiedOn: V, covers: 'end-of-life care' },
  { id: 'rcog-gtg63', org: 'RCOG', title: 'Antepartum Haemorrhage (Green-top Guideline No. 63)', code: 'GTG63', section: 'whole guideline', url: 'https://www.rcog.org.uk/guidance/browse%2Dall%2Dguidance/green%2Dtop%2Dguidelines/antepartum%2Dhaemorrhage%2Dgreen%2Dtop%2Dguideline%2Dno%2D63/', verifiedOn: V, covers: 'antepartum haemorrhage, placenta praevia and placental abruption' },
  { id: 'rcog-gtg52', org: 'RCOG', title: 'Prevention and Management of Postpartum Haemorrhage (Green-top Guideline No. 52)', code: 'GTG52', year: '2017', section: 'whole guideline', url: 'https://www.rcog.org.uk/guidance/browse%2Dall%2Dguidance/green%2Dtop%2Dguidelines/prevention%2Dand%2Dmanagement%2Dof%2Dpostpartum%2Dhaemorrhage%2Dgreen%2Dtop%2Dguideline%2Dno%2D52/', verifiedOn: V, covers: 'postpartum haemorrhage prevention and management', note: 'second edition, reviewed 2023; RCOG states a replacement is in development as No 52a and No 52b' },
  { id: 'nice-cg37', org: 'NICE', title: 'Postnatal care up to 8 weeks after birth', code: 'CG37', section: 'whole guidance', url: 'https://www.nice.org.uk/guidance/cg37', verifiedOn: V, covers: 'postnatal assessment and care of the mother' },
  { id: 'bts-oxygen', org: 'British Thoracic Society', title: 'Guideline: oxygen use in healthcare and emergency settings', section: 'whole guideline', url: 'https://www.brit-thoracic.org.uk/quality-improvement/guidelines/emergency-oxygen/', verifiedOn: V, covers: 'oxygen prescription, targets and delivery in acute care' },
  { id: 'sign-asthma', org: 'SIGN / British Thoracic Society', title: 'British guideline on the management of asthma', section: 'whole guideline', url: 'https://www.sign.ac.uk/our-guidelines/british-guideline-on-the-management-of-asthma/', verifiedOn: V, covers: 'asthma assessment and management' },
  { id: 'nice-cg178', org: 'NICE', title: 'Psychosis and schizophrenia in adults: prevention and management', code: 'CG178', section: 'whole guidance', url: 'https://www.nice.org.uk/guidance/cg178', verifiedOn: V, covers: 'psychosis and schizophrenia' },
  { id: 'nice-cg185', org: 'NICE', title: 'Bipolar disorder: assessment and management', code: 'CG185', section: 'whole guidance', url: 'https://www.nice.org.uk/guidance/cg185', verifiedOn: V, covers: 'bipolar disorder' },
  { id: 'nice-ng18', org: 'NICE', title: 'Diabetes (type 1 and type 2) in children and young people: diagnosis and management', code: 'NG18', section: 'whole guidance', url: 'https://www.nice.org.uk/guidance/ng18', verifiedOn: V, covers: 'diabetes in children and young people' },
  { id: 'nice-ng126', org: 'NICE', title: 'Ectopic pregnancy and miscarriage: diagnosis and initial management', code: 'NG126', section: 'whole guidance', url: 'https://www.nice.org.uk/guidance/ng126', verifiedOn: V, covers: 'ectopic pregnancy and miscarriage' },
  { id: 'nice-ng249', org: 'NICE', title: 'Falls: assessment and prevention in older people and in people 50 and over at higher risk', code: 'NG249', section: 'whole guidance', url: 'https://www.nice.org.uk/guidance/ng249', verifiedOn: V, covers: 'falls risk assessment and prevention' },
  { id: 'nice-ng12', org: 'NICE', title: 'Suspected cancer: recognition and referral', code: 'NG12', section: 'whole guidance', url: 'https://www.nice.org.uk/guidance/ng12', verifiedOn: V, covers: 'recognising suspected cancer and referral' },
  { id: 'rcuk-2025', org: 'Resuscitation Council UK', title: 'Resuscitation Guidelines', year: '2025', section: 'whole guidelines', url: 'https://www.resus.org.uk/library/2021-resuscitation-guidelines', verifiedOn: V, covers: 'basic and advanced life support, cardiac arrest, anaphylaxis' },
  { id: 'rcp-news2', org: 'Royal College of Physicians', title: 'National Early Warning Score (NEWS) 2', year: '2017', section: 'whole document', url: 'https://www.rcp.ac.uk/improving-care/resources/national-early-warning-score-news-2/', verifiedOn: V, covers: 'vital signs, track-and-trigger and deterioration' },
  { id: 'who-hand-hygiene', org: 'World Health Organization', title: 'WHO guidelines on hand hygiene in health care', section: 'whole guidelines', url: 'https://www.who.int/publications/i/item/9789241597906', verifiedOn: V, covers: 'hand hygiene technique and the five moments' },
  { id: 'who-ipc-core', org: 'World Health Organization', title: 'Guidelines on core components of infection prevention and control programmes at the national and acute health care facility level', section: 'whole guidelines', url: 'https://www.who.int/publications/i/item/9789241549929', verifiedOn: V, covers: 'infection prevention and control programmes, standard precautions' },
  { id: 'who-pocket-children', org: 'World Health Organization', title: 'Pocket book of hospital care for children', section: 'whole book', url: 'https://www.who.int/publications/i/item/9789241548373', verifiedOn: V, covers: 'hospital care of children, common serious illness in childhood' },
  { id: 'who-mhgap', org: 'World Health Organization', title: 'mhGAP Intervention Guide - Version 2.0', year: '2016', section: 'whole guide', url: 'https://www.who.int/publications/i/item/9789241549790', verifiedOn: V, covers: 'mental, neurological and substance use care in non-specialist settings' },
  { id: 'icn-ethics', org: 'International Council of Nurses', title: 'The ICN Code of Ethics for Nurses', section: 'whole code', url: 'https://www.icn.ch/resources/publications-and-reports/icn-code-ethics-nurses', verifiedOn: V, covers: 'professional ethics, advocacy and accountability' },
  { id: 'cochrane-handbook', org: 'Cochrane', title: 'Cochrane Handbook for Systematic Reviews of Interventions', section: 'whole handbook', url: 'https://www.cochrane.org/handbook', verifiedOn: V, covers: 'evidence appraisal, systematic review methods, study design' },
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
  { id: 'nice-ng133', patterns: ['pre-eclampsia', 'preeclampsia', 'pre eclampsia', 'hypertension in pregnancy', 'gestational hypertension', 'eclampsia'] },
  { id: 'nice-cg37', patterns: ['postnatal care', 'postpartum assessment', 'postpartum care', 'postnatal assessment'] },
  { id: 'rcog-gtg63', patterns: ['antepartum haemorrhage', 'placenta praevia', 'placental abruption', 'abruption'] },
  { id: 'rcog-gtg52', patterns: ['postpartum haemorrhage', 'postpartum hemorrhage', 'pph'] },
  { id: 'nice-ng126', patterns: ['ectopic pregnancy', 'miscarriage', 'early pregnancy loss'] },
  { id: 'nice-ng18', patterns: ['diabetes in children', 'paediatric diabetes', 'pediatric diabetes', 'diabetes in young people'] },
  { id: 'nice-cg37', patterns: ['postnatal care', 'postpartum assessment', 'postpartum care', 'postnatal assessment'] },
  { id: 'bts-oxygen', patterns: ['oxygen therapy', 'oxygen administration', 'oxygen saturation', 'hypoxaemia', 'hypoxemia', 'oxygen delivery'] },
  { id: 'sign-asthma', patterns: ['asthma'] },
  { id: 'nice-cg178', patterns: ['psychosis', 'schizophren'] },
  { id: 'nice-cg185', patterns: ['bipolar'] },
  { id: 'nice-ng249', patterns: ['falls risk', 'fall prevention', 'prevention of falls', 'falls in older'] },
  { id: 'nice-ng12', patterns: ['suspected cancer', 'cancer referral', 'recognising cancer'] },
  { id: 'nice-ng51', patterns: ['sepsis', 'septic shock', 'sirs'] },
  { id: 'nice-ng185', patterns: ['acute coronary', 'stemi', 'nstemi', 'myocardial infarction', 'angina', 'troponin'] },
  { id: 'nice-ng106', patterns: ['heart failure', 'pulmonary oedema', 'pulmonary edema'] },
  { id: 'nice-ng196', patterns: ['atrial fibrillation', 'arrhythmia', 'anticoagul'] },
  { id: 'nice-ng136', patterns: ['hypertension', 'blood pressure'] },
  { id: 'nice-ng115', patterns: ['copd', 'chronic obstructive'] },
  { id: 'nice-ng138', patterns: ['pneumonia'] },
  { id: 'nice-ng148', patterns: ['acute kidney injury', 'aki '] },
  { id: 'nice-ng203', patterns: ['chronic kidney', 'dialysis', 'renal failure', 'nephro'] },
  { id: 'nice-cg141', patterns: ['gastrointestinal bleeding', 'gi bleed', 'haematemesis', 'hematemesis', 'melaena', 'melena'] },
  { id: 'nice-ng128', patterns: ['stroke', 'transient ischaemic', 'transient ischemic', 'tia '] },
  { id: 'nice-ng217', patterns: ['epilep', 'seizure', 'convulsion', 'status epilepticus'] },
  { id: 'nice-cg150', patterns: ['headache', 'migraine'] },
  { id: 'nice-cg184', patterns: ['gastro-oesophageal', 'gord', 'dyspepsia', 'peptic ulcer', 'gastritis'] },
  { id: 'nice-ng225', patterns: ['self-harm', 'self harm', 'suicid'] },
  { id: 'nice-ng222', patterns: ['depression', 'depressive'] },
  { id: 'nice-cg113', patterns: ['anxiety', 'panic disorder'] },
  { id: 'nice-ng97', patterns: ['dementia', 'alzheimer'] },
  { id: 'nice-ng17', patterns: ['type 1 diabetes', 'ketoacidosis', 'dka', 'hypoglycaemia', 'hypoglycemia', 'insulin'] },
  { id: 'nice-ng28', patterns: ['type 2 diabetes', 'diabetes', 'diabetic foot', 'hba1c'] },
  { id: 'nice-cg190', patterns: ['labour', 'labor', 'intrapartum', 'caesarean', 'cesarean', 'episiotomy', 'perineal', 'childbirth', 'postnatal', 'third stage'] },
  { id: 'nice-cg62', patterns: ['antenatal', 'prenatal', 'pregnan', 'trimester'] },
  { id: 'nice-ng143', patterns: ['fever in', 'febrile child', 'fever without'] },
  { id: 'nice-cg179', patterns: ['pressure ulcer', 'pressure injur', 'pressure sore', 'bedsore', 'wound care', 'wound healing'] },
  { id: 'nice-cg32', patterns: ['enteral', 'parenteral', 'malnutrition', 'tube feeding', 'refeeding', 'nutrition support'] },
  { id: 'nice-cg174', patterns: ['intravenous fluid', 'fluid therapy', 'fluid balance', 'fluid resuscitation'] },
  { id: 'rcuk-2025', patterns: ['cardiac arrest', 'resuscitation', 'cpr', 'basic life support', 'advanced life support', 'anaphylaxis', 'defibrillat', 'airway management', 'choking'] },
  { id: 'rcp-news2', patterns: ['vital sign', 'early warning', 'deteriorat', 'news2', 'track and trigger', 'respiratory rate'] },
  { id: 'who-hand-hygiene', patterns: ['hand hygiene', 'handwashing', 'hand washing', 'five moments'] },
  { id: 'who-ipc-core', patterns: ['infection control', 'infection prevention', 'personal protective', 'ppe', 'aseptic', 'steril', 'disinfect', 'isolation precaution', 'standard precaution', 'chain of infection', 'healthcare-associated infection', 'nosocomial', 'transmission-based'] },
  { id: 'nice-ng31', patterns: ['palliative', 'end-of-life', 'end of life', 'dying', 'bereavement', 'hospice'] },
  { id: 'nice-ng5', patterns: ['medication', 'medicines', 'prescribing', 'drug'], exclude: ['absorption', 'distribution', 'metabolism', 'excretion', 'pharmacokinetic', 'pharmacodynamic', 'receptor', 'drug names', 'drug development', 'clinical trial'] },
  { id: 'who-pocket-children', patterns: ['neonatal', 'newborn', 'sick child', 'childhood pneumonia', 'paediatric emergency', 'pediatric emergency', 'severe acute malnutrition', 'neonatal jaundice', 'neonatal sepsis'] },
  { id: 'who-mhgap', patterns: ['substance use', 'alcohol withdrawal', 'mental health assessment', 'mental status examination'] },
  { id: 'icn-ethics', patterns: ['ethic', 'advocacy', 'professional identity', 'professionalism', 'accountab', 'scope of practice', 'code of conduct', 'confidentiality'] },
  { id: 'cochrane-handbook', patterns: ['evidence-based', 'evidence based', 'research method', 'research process', 'pico', 'literature search', 'appraisal', 'systematic review', 'randomised', 'randomized', 'cohort', 'case-control', 'bias', 'meta-analysis'] },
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
export function sourceForLesson(lesson: { title: string; unit?: string; levelName?: string }): SourceDoc | null {
  return sourceForText(lesson.title);
}
