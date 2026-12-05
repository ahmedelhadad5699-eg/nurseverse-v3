// The seven-element lesson case: a patient with vitals, the reasoning, the
// ordered actions, the mistakes, the escalation triggers and a self-check.
//
// A lesson only earns the case block by carrying all of it. COMPLETED_LEVELS is
// the rollout's progress: a level is added only when every one of its lessons
// carries the case, and the assertion below then keeps it that way.

import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import type { Lesson, LessonCase } from './types';

const contentDir = join(__dirname, '..', '..', 'public', 'content');

// Lesson count per level, and the levels whose whole set of cases is written.
const LEVEL_COUNTS: Record<string, number> = {
  '05': 44, '06': 42, '07': 42, '08': 44, '09': 44, '10': 42, '11': 40, '12': 40,
};
const COMPLETED_LEVELS = ['05', '06', '07', '08', '09', '10', '11', '12'];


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

  it('covers each completed level in full, and never exceeds a level count', () => {
    const byLevel: Record<string, number> = {};
    for (const lesson of withCase) {
      const level = lesson.id.split('-')[1].slice(1);
      byLevel[level] = (byLevel[level] ?? 0) + 1;
    }
    for (const [level, count] of Object.entries(byLevel)) {
      expect(LEVEL_COUNTS[level]).toBeDefined();
      expect(count).toBeLessThanOrEqual(LEVEL_COUNTS[level]);
    }
    for (const level of COMPLETED_LEVELS) expect(byLevel[level]).toBe(LEVEL_COUNTS[level]);
  });
});
