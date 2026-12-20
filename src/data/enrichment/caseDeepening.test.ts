/**
 * Phase 23: thin lesson cases deepened to the full seven-element bar
 * from the lesson's own content — no fabricated vital values, bilingual,
 * idempotent (see caseDeepening.ts).
 */
import { ALL_LESSONS } from '../catalog';
import { deepenLessonCase } from './caseDeepening';

describe('Phase 23 thin-case deepening', () => {
  it('every catalog lesson case meets the full bar after merge', () => {
    const thin = ALL_LESSONS.filter((lesson) => {
      const cs = lesson.caseStudy;
      return (
        !cs ||
        cs.vitals.length < 5 ||
        cs.steps.length < 5 ||
        cs.mistakes.length < 3 ||
        cs.escalate.length < 2 ||
        cs.selfCheck.length < 3 ||
        cs.selfCheck.some((item) => !item.qAr || !item.a || !item.aAr)
      );
    }).map((lesson) => lesson.id);
    expect(thin).toEqual([]);
    expect(ALL_LESSONS).toHaveLength(751);
  });

  it('added observations are assess prompts, never invented readings', () => {
    for (const lesson of ALL_LESSONS) {
      for (const vital of lesson.caseStudy?.vitals ?? []) {
        if (vital.value.startsWith('Assess and record')) {
          expect(vital.value).toBe('Assess and record before acting');
          expect(vital.labelAr.length).toBeGreaterThan(0);
        }
      }
    }
  });

  it('is idempotent: deepening a deepened case changes nothing', () => {
    for (const lesson of ALL_LESSONS.slice(0, 60)) {
      const cs = lesson.caseStudy;
      if (!cs) continue;
      expect(deepenLessonCase(lesson, cs)).toBe(cs);
    }
  });
});
