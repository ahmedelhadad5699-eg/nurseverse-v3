import {
  SOURCES,
  SOURCE_RULES,
  TEXTBOOKS,
  TEXTBOOK_RULES,
  citation,
  sourceById,
  sourceForText,
  textbookById,
  textbookCitation,
  textbookForLesson,
} from './sources';

test('every source is a real page we opened, with a link and a scope', () => {
  expect(SOURCES.length).toBeGreaterThan(20);
  for (const doc of SOURCES) {
    expect(doc.url.startsWith('https://')).toBe(true);
    expect(doc.verifiedOn).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(doc.covers.length).toBeGreaterThan(10);
    expect(doc.title.length).toBeGreaterThan(5);
  }
  expect(new Set(SOURCES.map((doc) => doc.id)).size).toBe(SOURCES.length);
});

test('a citation carries organisation, title, scope and the link', () => {
  const doc = sourceById('nice-ng51');
  expect(doc).toBeDefined();
  const text = citation(doc!);
  expect(text).toContain('NICE');
  expect(text).toContain('NG51');
  expect(text).toContain('https://www.nice.org.uk/guidance/ng51');
});

test('every rule points at a source that exists', () => {
  for (const rule of SOURCE_RULES) {
    expect(sourceById(rule.id)).toBeDefined();
  }
});

test('the specific rule wins over the general one', () => {
  expect(sourceForText('Hypertension in pregnancy: pre-eclampsia')?.id).toBe('nice-ng133');
  expect(sourceForText('Hypertension in adults: diagnosis')?.id).toBe('nice-ng136');
});

test('content the sources do not cover gets no source at all', () => {
  // These are real lesson titles from the curriculum. A guideline on safe use of
  // medicines does not cover drug metabolism, and a nursing theory lesson is not
  // covered by a clinical guideline: both must stay "source not recorded".
  expect(sourceForText('Drug Metabolism in the Liver')).toBeNull();
  expect(sourceForText('Florence Nightingale and the Birth of Modern Nursing')).toBeNull();
  expect(sourceForText('Leadership Styles in Nursing Practice')).toBeNull();
  expect(sourceForText('Macronutrients: Carbohydrates, Proteins and Fats in Health')).toBeNull();
});

test('the topics that do map, map to the right document', () => {
  expect(sourceForText('Sepsis: recognition and the first hour')?.id).toBe('nice-ng51');
  expect(sourceForText('Hand hygiene: the five moments')?.id).toBe('who-hand-hygiene');
  expect(sourceForText('Basic life support and cardiac arrest')?.id).toBe('rcuk-2025');
  expect(sourceForText('Pressure Injury Prevention')?.id).toBe('nice-cg179');
  expect(sourceForText('Diabetic ketoacidosis in adults')?.id).toBe('nice-ng17');
});

test('OpenStax textbooks are a separate layer, never verified sources', () => {
  // A textbook is background reading, not a guideline: it must not sit in
  // SOURCES, must not be reachable through a verified-source rule, and a
  // topic only a textbook covers must still read as no verified source.
  for (const doc of SOURCES) expect(doc.org).not.toContain('OpenStax');
  for (const rule of SOURCE_RULES) expect(rule.id.startsWith('openstax-')).toBe(false);
  expect(sourceForText('Drug Metabolism in the Liver')).toBeNull();
  expect(textbookForLesson({ title: 'Drug Metabolism in the Liver' })?.id).toBe(
    'openstax-pharmacology',
  );
  expect(TEXTBOOKS.length).toBeGreaterThanOrEqual(10);
  for (const book of TEXTBOOKS) {
    expect(book.url.startsWith('https://openstax.org/')).toBe(true);
    expect(book.checkedOn).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(book.covers.length).toBeGreaterThan(10);
    expect(sourceById(book.id)).toBeUndefined();
  }
  expect(new Set(TEXTBOOKS.map((b) => b.id)).size).toBe(TEXTBOOKS.length);
  for (const rule of TEXTBOOK_RULES) expect(textbookById(rule.id)).toBeDefined();
  const text = textbookCitation(textbookById('openstax-fundamentals')!);
  expect(text).toContain('Fundamentals of Nursing');
  expect(text).toContain('background reading');
  expect(text).toContain('https://openstax.org/details/books/fundamentals-nursing');
});

test('textbook mapping is by topic, with population and synthesis guards', () => {
  expect(
    textbookForLesson({
      title: 'Hygiene Care and Bed Bathing',
      unit: 'Fundamentals of Nursing Practice',
    })?.id,
  ).toBe('openstax-clinical-skills');
  expect(
    textbookForLesson({ title: 'Macronutrients: Carbohydrates, Proteins and Fats in Health' })?.id,
  ).toBe('openstax-nutrition');
  expect(
    textbookForLesson({
      title: 'Social Determinants of Health: The Foundations of Population Health',
    })?.id,
  ).toBe('openstax-population-health');
  expect(textbookForLesson({ title: 'Therapeutic Communication: Skills and Techniques' })?.id).toBe(
    'openstax-psychiatric-mental-health',
  );
  expect(textbookForLesson({ title: 'APGAR Scoring in the First Minutes' })?.id).toBe(
    'openstax-maternal-newborn',
  );
  expect(
    textbookForLesson({ title: 'Inflammatory Bowel Disease: Crohn Disease Assessment and Care' })
      ?.id,
  ).toBe('openstax-med-surg');
  // Adult assessment textbook must not capture paediatric assessment:
  // there is no OpenStax paediatric nursing book in the layer.
  expect(
    textbookForLesson({
      title: 'Paediatric Health Assessment: History and Physical Examination',
      unit: 'Pediatric & Adolescent Nursing',
    }),
  ).toBeNull();
  expect(
    textbookForLesson({
      title: 'Child Safeguarding: Recognising Abuse and Neglect',
      unit: 'Pediatric & Adolescent Nursing',
    }),
  ).toBeNull();
  expect(
    textbookForLesson({
      title: 'Head-to-Toe Assessment',
      unit: 'Health Assessment & Clinical Reasoning',
    })?.id,
  ).toBe('openstax-clinical-skills');
  // Subject synthesis/review gets that subject's book as background only;
  // paediatric/advanced synthesis and exam-technique lessons stay unmapped.
  expect(
    textbookForLesson({ title: 'Clinical Integration and Case Synthesis in Health Assessment' })
      ?.id,
  ).toBe('openstax-clinical-skills');
  expect(
    textbookForLesson({ title: 'Health Assessment Review, Exam Preparation and Safety Synthesis' })
      ?.id,
  ).toBe('openstax-clinical-skills');
  expect(
    textbookForLesson({
      title: 'Microbiology and Immunology Review, Exam Preparation and Safety Synthesis',
    })?.id,
  ).toBe('openstax-microbiology');
  expect(
    textbookForLesson({
      title: 'Clinical Integration and Case Synthesis in Pediatric and Adolescent Nursing',
    }),
  ).toBeNull();
  expect(
    textbookForLesson({ title: 'Advanced Practice Review, Exam Preparation and Safety Synthesis' }),
  ).toBeNull();
  expect(
    textbookForLesson({ title: 'OSCE Skills Stations: Assessment and Procedures' }),
  ).toBeNull();
  expect(textbookForLesson({ title: 'Preparing for Licensure Examinations' })).toBeNull();
});

test('remaining-gap documents map only to the lessons their scope covers', () => {
  expect(sourceForText('Child Safeguarding: Recognising Abuse and Neglect')?.id).toBe('nice-ng76');
  expect(sourceForText('Cystic Fibrosis in Children: Care and Airway Clearance')?.id).toBe(
    'nice-ng78',
  );
  expect(sourceForText('Paediatric Fluid and Electrolyte Balance')?.id).toBe('nice-ng29');
  expect(sourceForText('Pain Assessment in Children: FLACC and Wong-Baker Scales')?.id).toBe(
    'who-chronic-pain-children',
  );
  expect(sourceForText('Common Childhood Infections: Recognition and Nursing Care')?.id).toBe(
    'who-pocket-children',
  );
  expect(sourceForText('Occupational Health Nursing: Workplace Hazards and Prevention')?.id).toBe(
    'who-ilo-occupational-health',
  );
  expect(
    sourceForText('Telehealth in Community Nursing: Remote Assessment and Follow-Up')?.id,
  ).toBe('who-digital-interventions');
  expect(sourceForText('Data Privacy and Cybersecurity in Healthcare')?.id).toBe(
    'hhs-hipaa-cybersecurity',
  );
  expect(sourceForText('Health Information Exchange and Interoperability')?.id).toBe('onc-fhir');
  expect(sourceForText('Advanced Practice Roles: Nurse Practitioner')?.id).toBe('icn-apn');
  expect(sourceForText('The Clinical Nurse Specialist Role')?.id).toBe('icn-apn');
  expect(sourceForText('Giving Feedback and Debriefing After Simulation')?.id).toBe(
    'inacsl-debriefing',
  );
  expect(sourceForText('Assessing Learning and Competency in Clinical Practice')?.id).toBe(
    'nln-educator-competencies',
  );
  expect(sourceForText('Transition to Practice and the First Year as a Nurse')?.id).toBe(
    'ncsbn-transition',
  );
  expect(sourceForText('Professional Portfolio, CPD and Career Pathways')?.id).toBe(
    'nmc-revalidation',
  );
  expect(sourceForText('Integrated Reasoning: Complex Multimorbidity')?.id).toBe('nice-ng56');
  // No honest document was found for these, so they stay unmapped rather
  // than borrowing an adult or neighbouring guideline.
  expect(sourceForText('Congenital Heart Disease in Children: An Overview')).toBeNull();
  expect(
    sourceForText('Paediatric Surgical Care: Preoperative and Postoperative Nursing'),
  ).toBeNull();
});
