// The seven-element lesson case: a patient with vitals, the reasoning, the
// ordered actions, the mistakes, the escalation triggers and a self-check.
//
// A lesson only earns the case block by carrying all of it. The pilot writes
// L05 first; this test keeps the shape honest while the rest is written.

import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import type { Lesson, LessonCase } from './types';

const contentDir = join(__dirname, '..', '..', 'public', 'content');

function allLessons(): Lesson[] {
  return readdirSync(contentDir)
    .filter((file) => /^chunk-\d+\.json$/.test(file))
    .flatMap((file) => {
      const parsed = JSON.parse(readFileSync(join(contentDir, file), 'utf8'));
      return (Array.isArray(parsed) ? parsed : parsed.lessons) as Lesson[];
    });
}

const withCase = allLessons().filter((lesson): lesson is Lesson & { caseStudy: LessonCase } => Boolean(lesson.caseStudy));

describe('lesson case blocks', () => {
  it('carries a full case wherever a case is written', () => {
    const thin = withCase
      .filter((lesson) => {
        const cs = lesson.caseStudy;
        return (
          cs.vitals.length < 5 ||
          cs.steps.length < 5 ||
          cs.mistakes.length < 3 ||
          cs.escalate.length < 2 ||
          cs.selfCheck.length < 3 ||
          !cs.patient ||
          !cs.patientAr ||
          !cs.reasoningEn ||
          !cs.reasoningAr ||
          cs.selfCheck.some((item) => !item.a || !item.aAr) ||
          !lesson.references ||
          lesson.references.length === 0
        );
      })
      .map((lesson) => lesson.id);
    expect(thin).toEqual([]);
  });

  it('keeps the pilot in L05 and grows towards the whole level', () => {
    const ids = withCase.map((lesson) => lesson.id);
    expect(ids.every((id) => id.startsWith('NV-L05-'))).toBe(true);
    expect(ids.length).toBeGreaterThanOrEqual(3);
  });
});
