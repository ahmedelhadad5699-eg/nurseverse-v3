import { SOURCES, SOURCE_RULES, citation, sourceById, sourceForText } from './sources';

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
