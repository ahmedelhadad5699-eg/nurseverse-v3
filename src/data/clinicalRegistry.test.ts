import { sourceById } from '../content/sources';
import { CLINICAL_REGISTRY, REVIEW_ITEM_SOURCE, registrySummary, reviewRequired, scenarioRecord, skillRecord } from './clinicalRegistry';
import { SKILLS } from './skills';
import { SCENARIOS } from './scenarios';
import { isReviewRequired } from '../engine/clinicalReview';

describe('clinical registry', () => {
  it('lists every skill and every scenario', () => {
    expect(CLINICAL_REGISTRY).toHaveLength(SKILLS.length + SCENARIOS.length);
    expect(SKILLS).toHaveLength(4);
    expect(SCENARIOS).toHaveLength(4);
  });

  it('marks every skill and scenario as review required until a clinician signs', () => {
    for (const record of CLINICAL_REGISTRY) {
      expect(isReviewRequired(record)).toBe(true);
      expect(record.stage).toBe('draft');
    }
    expect(registrySummary()).toEqual({ skills: 4, scenarios: 4, awaitingReview: 8 });
  });

  it('gives every record a source, a version, an objective and a competency mapping', () => {
    for (const record of CLINICAL_REGISTRY) {
      expect(record.source.trim().length).toBeGreaterThan(0);
      expect(record.version.trim().length).toBeGreaterThan(0);
      expect(record.objective?.trim().length ?? 0).toBeGreaterThan(0);
      expect(record.competencyIds.length).toBeGreaterThan(0);
    }
  });

  it('cites the verified document for a scenario', () => {
    const dka = SCENARIOS.find((s) => s.id.startsWith('vp-dka')) ?? SCENARIOS[0];
    const record = scenarioRecord(dka);
    expect(record.reference).toMatch(/^https:\/\//);
    expect(record.source).toContain(record.reference ?? '');
    expect(dka.sourceLessonIds?.[0]).toBeTruthy();
  });

  it('cites the verified document for a skill and keeps its competency ids', () => {
    const skill = SKILLS[0];
    const record = skillRecord(skill);
    expect(record.reference).toMatch(/^https:\/\//);
    expect(record.source).toContain('WHO');
    expect(record.competencyIds).toEqual(skill.competencyIds);
  });

  it('keeps reviewRequired equal to the registry minus approved content', () => {
    expect(reviewRequired()).toHaveLength(CLINICAL_REGISTRY.length);
  });
});

test('every review item cites a verified source with a link', () => {
  for (const record of CLINICAL_REGISTRY) {
    const doc = sourceById(REVIEW_ITEM_SOURCE[record.id] ?? '');
    expect(doc).toBeDefined();
    expect(record.source).toContain(doc!.url);
    expect(record.reference).toBe(doc!.url);
    expect(doc!.verifiedOn).toBe('2026-12-05');
  }
});
