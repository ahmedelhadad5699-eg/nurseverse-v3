import {
  COMPLETION_DISCLAIMER_AR,
  COMPLETION_DISCLAIMER_EN,
  completionShareText,
  evaluateCompletion,
  isCurriculumLessonId,
  type CompletionDefinition,
  type CompletionLessonRef,
} from './completion';
import { COMPLETION_DEFINITIONS } from '../data/certificateDefinitions';
import { LESSON_INDEX } from '../data/catalog-index';
import { CURRICULUM_LEVELS, TOTAL_CURRICULUM_LESSONS } from '../data/curriculum/levels';

const level1: CompletionDefinition = {
  id: 'completion-L01',
  kind: 'level',
  level: 1,
  levelId: 'L01',
  title: 'Level 1 — Foundations',
  titleAr: 'المستوى 1 — الأساسيات',
  version: '1.0',
};
const program: CompletionDefinition = {
  id: 'completion-program',
  kind: 'program',
  title: 'Full Curriculum',
  titleAr: 'المنهج الكامل',
  version: '1.0',
};
const lessons: CompletionLessonRef[] = [
  { id: 'NV-L01-001', level: 1, levelName: 'Foundations' },
  { id: 'NV-L01-002', level: 1, levelName: 'Foundations' },
  { id: 'found-01', level: 1, levelName: 'Foundations' }, // legacy extra
  { id: 'NV-L05-001', level: 2, levelName: 'Fundamentals' },
];

describe('completion certificates (Phase 22)', () => {
  it('recognises only stable curriculum lesson ids', () => {
    expect(isCurriculumLessonId('NV-L01-001')).toBe(true);
    expect(isCurriculumLessonId('found-01')).toBe(false);
    expect(isCurriculumLessonId('NV-L1-1')).toBe(false);
  });

  it('earns a level only when every curriculum lesson in it is complete', () => {
    const partial = evaluateCompletion([level1], lessons, new Set(['NV-L01-001']))[0];
    expect(partial).toMatchObject({
      total: 2,
      completed: 1,
      remaining: 1,
      percent: 50,
      earned: false,
    });
    expect(partial.nextLessonId).toBe('NV-L01-002');

    // The legacy lesson neither blocks nor inflates the denominator.
    const done = evaluateCompletion([level1], lessons, ['NV-L01-001', 'NV-L01-002'])[0];
    expect(done).toMatchObject({ total: 2, completed: 2, percent: 100, earned: true });
    expect(done.nextLessonId).toBeUndefined();
  });

  it('ignores unknown/duplicate ids and never earns an empty scope', () => {
    const dupes = [...lessons, lessons[0]];
    const [level, empty] = evaluateCompletion(
      [level1, { ...level1, id: 'completion-L99', level: 99 }],
      dupes,
      new Set(['NV-L01-001', 'NV-L01-002', 'not-a-lesson']),
    );
    expect(level.total).toBe(2);
    expect(empty).toMatchObject({ total: 0, percent: 0, earned: false });
  });

  it('program scope spans all curriculum lessons and floors the percent', () => {
    const [result] = evaluateCompletion([program], lessons, new Set(['NV-L01-001', 'NV-L01-002']));
    expect(result).toMatchObject({ total: 3, completed: 2, percent: 66, earned: false });
  });

  it('refuses share text for unearned records; earned text is bilingual and non-accredited', () => {
    const unearned = evaluateCompletion([level1], lessons, new Set())[0];
    expect(completionShareText(unearned, 'Test Learner')).toBeNull();
    const earned = evaluateCompletion([level1], lessons, ['NV-L01-001', 'NV-L01-002'])[0];
    const share = completionShareText(earned, 'Test Learner')!;
    expect(share.text).toContain('2/2');
    expect(share.text).toMatch(/Non-accredited/);
    expect(share.text).toMatch(/غير معتمدة/);
    expect(share.text).not.toMatch(/accredited certificate(?! of)/i);
  });

  it('disclaimers state non-accredited, no CPD, no licence in both languages', () => {
    expect(COMPLETION_DISCLAIMER_EN).toMatch(/non-accredited/i);
    expect(COMPLETION_DISCLAIMER_EN).toMatch(/no CPD\/CME/);
    expect(COMPLETION_DISCLAIMER_EN).toMatch(/not proctored/);
    expect(COMPLETION_DISCLAIMER_AR).toMatch(/غير معتمدة/);
    expect(COMPLETION_DISCLAIMER_AR).toMatch(/ليست ترخيصاً/);
  });

  it('real definitions match the locked curriculum: 18 levels + program, 718 denominator', () => {
    expect(COMPLETION_DEFINITIONS).toHaveLength(19);
    const results = evaluateCompletion(COMPLETION_DEFINITIONS, LESSON_INDEX, new Set());
    for (const level of CURRICULUM_LEVELS) {
      const result = results.find((r) => r.definition.levelId === level.id)!;
      expect(result.total).toBe(level.lessonCount);
      expect(result.definition.titleAr).toMatch(/المستوى/);
      expect(result.earned).toBe(false);
    }
    const programResult = results[results.length - 1];
    expect(programResult.total).toBe(TOTAL_CURRICULUM_LESSONS);
    expect(programResult.total).toBe(718);
  });

  it('completing every curriculum lesson earns every level and the program', () => {
    const all = new Set(LESSON_INDEX.map((l) => l.id));
    const results = evaluateCompletion(COMPLETION_DEFINITIONS, LESSON_INDEX, all);
    expect(results.every((r) => r.earned && r.percent === 100)).toBe(true);
  });
});
