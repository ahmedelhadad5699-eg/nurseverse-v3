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

// Openable-lesson count per level (718 curriculum + 33 legacy/specialty
// = 751, legacy lessons counted under the level they open in), and the
// levels whose whole set of cases is written. Phase 23: the rollout
// reached every level — all 751 lessons carry a full-bar case, thin
// enrichment cases deepened at merge time (enrichment/caseDeepening.ts).
const LEVEL_COUNTS: Record<number, number> = {
  1: 32, 2: 34, 3: 38, 4: 45, 5: 60, 6: 42, 7: 42, 8: 46, 9: 44,
  10: 42, 11: 42, 12: 40, 13: 42, 14: 48, 15: 42, 16: 40, 17: 36, 18: 36,
};
const COMPLETED_LEVELS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18];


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
    const byLevel: Record<number, number> = {};
    for (const lesson of withCase) {
      byLevel[lesson.level] = (byLevel[lesson.level] ?? 0) + 1;
    }
    for (const [level, count] of Object.entries(byLevel)) {
      expect(LEVEL_COUNTS[Number(level)]).toBeDefined();
      expect(count).toBeLessThanOrEqual(LEVEL_COUNTS[Number(level)]);
    }
    for (const level of COMPLETED_LEVELS) expect(byLevel[level]).toBe(LEVEL_COUNTS[level]);
  });
});
