import {
  LIVE_DRUG_AUTHORITIES,
  ORG_ALIGNMENT_AUTHORITIES,
  TEXTBOOK_AUTHORITIES,
  REFERENCE_REGISTRY,
  SIMULATION_REFERENCES,
  SUPERSEDED_SOURCES,
  auditLessonReferences,
  classifyReferenceLine,
  lessonReferenceSummary,
  simulationCitationLines,
} from './referenceRegistry';
import { SOURCES, TEXTBOOKS, sourceById } from './sources';
import { ALL_LESSONS } from '../data/catalog';
import { SIMULATIONS } from '../data/simulations';

test('registry separates verified documents from alignment-only orgs', () => {
  const verified = REFERENCE_REGISTRY.filter((r) => r.kind === 'verified-document');
  expect(verified).toHaveLength(SOURCES.length);
  for (const entry of verified) {
    expect(entry.url?.startsWith('https://')).toBe(true);
    expect(entry.verifiedOn).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  }
  // Alignment-only entries must never carry an invented URL or date.
  for (const entry of ORG_ALIGNMENT_AUTHORITIES) {
    expect(entry.url).toBeUndefined();
    expect(entry.verifiedOn).toBeUndefined();
    expect(entry.noteEn).toContain('not a citation');
  }
  expect(new Set(REFERENCE_REGISTRY.map((r) => r.id)).size).toBe(REFERENCE_REGISTRY.length);
});

test('drug authorities are the live APIs already used, with no claimed date', () => {
  expect(LIVE_DRUG_AUTHORITIES.map((r) => r.id)).toEqual(['rxnorm-nlm', 'openfda-fda']);
  for (const entry of LIVE_DRUG_AUTHORITIES) {
    expect(entry.kind).toBe('live-api');
    expect(entry.verifiedOn).toBeUndefined();
  }
});

test('superseded NICE codes are gone and successors exist', () => {
  const codes = SOURCES.map((doc) => doc.code);
  for (const { oldCode, newId, newCode } of SUPERSEDED_SOURCES) {
    expect(codes).not.toContain(oldCode);
    expect(sourceById(newId)?.code).toBe(newCode);
  }
});

test('reference lines are classified without upgrading alignment to citation', () => {
  expect(
    classifyReferenceLine('Aligned to NICE clinical guidance (aligned to, not certified by NICE)'),
  ).toBe('org-alignment');
  expect(classifyReferenceLine('Standard critical care nursing textbooks')).toBe('vague');
  expect(
    classifyReferenceLine(
      'Aligned to WHO guidance on skills Mastery — aligned to, not certified by WHO',
    ),
  ).toBe('vague');
  expect(classifyReferenceLine('TODO: add reference')).toBe('placeholder');
  expect(classifyReferenceLine('')).toBe('placeholder');
  expect(classifyReferenceLine("Potter & Perry's Fundamentals of Nursing")).toBe('textbook');
});

test('whole-catalog audit: honest coverage, no placeholders, vague lines named', () => {
  const audit = auditLessonReferences(ALL_LESSONS);
  expect(audit.lessons).toBe(ALL_LESSONS.length);
  expect(audit.withVerifiedDocument + audit.unmappedLessonIds.length).toBe(audit.lessons);
  expect(audit.withVerifiedDocument).toBeGreaterThan(0);
  expect(audit.verifiedPct).toBeLessThan(100); // gap is reported, not hidden
  expect(audit.placeholderLines).toEqual([]);
  expect(audit.byKind['org-alignment']).toBeGreaterThan(audit.byKind.textbook);
  for (const vague of audit.vagueLines) expect(vague.lessonId.length).toBeGreaterThan(0);
});

test('lesson summary only cites when a verified document maps', () => {
  const mapped = lessonReferenceSummary({
    id: 'x',
    title: 'Sepsis: recognition and the first hour',
    references: [],
  });
  expect(mapped.verified?.id).toBe('nice-ng51');
  expect(mapped.verifiedCitation).toContain('https://www.nice.org.uk/guidance/ng51');
  const unmapped = lessonReferenceSummary({
    id: 'y',
    title: 'Florence Nightingale and the Birth of Modern Nursing',
    references: ['Aligned to ICN guidance'],
  });
  expect(unmapped.verified).toBeUndefined();
  expect(unmapped.labelEn).toContain('not citations');
});

test('every simulation is mapped or honestly unmapped, ids all real', () => {
  for (const ref of Object.values(SIMULATION_REFERENCES)) {
    for (const id of ref.sourceIds) expect(sourceById(id)).toBeDefined();
    expect(ref.noteAr.length).toBeGreaterThan(10);
  }
  for (const sim of SIMULATIONS) expect(SIMULATION_REFERENCES[sim.id]).toBeDefined();
  expect(simulationCitationLines('sepsis')[0]).toContain('NG51');
  expect(simulationCitationLines('opioid')).toEqual([]);
  expect(simulationCitationLines('gcs-assessment')).toEqual([]);
  expect(simulationCitationLines('unknown-sim')).toEqual([]);
});

test('textbook authorities are labelled separately and never verified', () => {
  expect(TEXTBOOK_AUTHORITIES).toHaveLength(TEXTBOOKS.length);
  for (const entry of TEXTBOOK_AUTHORITIES) {
    expect(entry.kind).toBe('openstax-textbook');
    expect(entry.url?.startsWith('https://openstax.org/')).toBe(true);
    expect(entry.checkedOn).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(entry.verifiedOn).toBeUndefined();
    expect(entry.noteEn).toContain('not a clinical guideline');
    expect(entry.noteAr.length).toBeGreaterThan(10);
  }
  const verifiedIds = new Set(
    REFERENCE_REGISTRY.filter((r) => r.kind === 'verified-document').map((r) => r.id),
  );
  for (const entry of TEXTBOOK_AUTHORITIES) expect(verifiedIds.has(entry.id)).toBe(false);
});

test('audit keeps verified, textbook-only and neither apart', () => {
  const audit = auditLessonReferences(ALL_LESSONS);
  // Textbook coverage is reported on its own line and never added to verified.
  expect(audit.withVerifiedDocument + audit.textbookOnly + audit.neitherLessonIds.length).toBe(
    audit.lessons,
  );
  expect(audit.withTextbook).toBeGreaterThan(audit.textbookOnly); // small overlap allowed
  expect(audit.textbookOnly).toBeGreaterThan(0);
  expect(audit.neitherLessonIds.length).toBeGreaterThan(0); // gap still named
  expect(audit.verifiedPct).toBeLessThan(100);
  for (const id of audit.neitherLessonIds) expect(audit.unmappedLessonIds).toContain(id);
});

test('lesson summary labels a textbook-only lesson as background, not citation', () => {
  const textbookOnly = lessonReferenceSummary({
    id: 't',
    title: 'Hygiene Care and Bed Bathing',
    unit: 'Fundamentals of Nursing Practice',
    references: ['Aligned to WHO guidance'],
  });
  expect(textbookOnly.verified).toBeUndefined();
  expect(textbookOnly.textbook?.id).toBe('openstax-clinical-skills');
  expect(textbookOnly.textbookCitation).toContain(
    'https://openstax.org/details/books/clinical-nursing-skills',
  );
  expect(textbookOnly.textbookLabelEn).toContain('not a clinical guideline');
  expect(textbookOnly.labelEn).toContain('No verified document-level source');
  expect(textbookOnly.labelEn).toContain('background reading only');
  const neither = lessonReferenceSummary({
    id: 'n',
    title: 'Congenital Heart Disease in Children: An Overview',
    unit: 'Pediatric & Adolescent Nursing',
    references: [],
  });
  expect(neither.verified).toBeUndefined();
  expect(neither.textbook).toBeUndefined();
});
