// ICU pathway: every Level-14 lesson + the 2 ICU track lessons, once,
// in 7 bilingual stages, titles pinned to the real lesson index.
import { ICU_PATHWAY_LESSON_IDS, ICU_PATHWAY_STAGES, nextIcuLesson } from './icuPathway';
import { LESSON_INDEX } from './lessonIndex';

describe('ICU pathway', () => {
  it('has 7 bilingual stages covering 51 lessons exactly once', () => {
    expect(ICU_PATHWAY_STAGES).toHaveLength(7);
    for (const stage of ICU_PATHWAY_STAGES) {
      expect(stage.title.trim()).not.toBe('');
      expect(stage.titleAr.trim()).not.toBe('');
      expect(stage.goal.trim()).not.toBe('');
      expect(stage.goalAr.trim()).not.toBe('');
      expect(stage.lessons.length).toBeGreaterThan(0);
    }
    expect(ICU_PATHWAY_LESSON_IDS).toHaveLength(51);
    expect(new Set(ICU_PATHWAY_LESSON_IDS).size).toBe(51);
  });

  it('covers every Level-14 lesson and both ICU track lessons, titles exact', () => {
    const byId = new Map(LESSON_INDEX.map((l) => [l.id, l]));
    const level14 = LESSON_INDEX.filter(
      (l) => l.id.startsWith('NV-L14-') || l.id === 'crit-01',
    ).map((l) => l.id);
    for (const id of level14) expect(ICU_PATHWAY_LESSON_IDS).toContain(id);
    expect(ICU_PATHWAY_LESSON_IDS).toContain('icu-01');
    expect(ICU_PATHWAY_LESSON_IDS).toContain('icu-02');
    for (const stage of ICU_PATHWAY_STAGES) {
      for (const lesson of stage.lessons) {
        expect(byId.get(lesson.id)?.title).toBe(lesson.title);
      }
    }
  });

  it('starts with ABCDE and ends with mastery synthesis', () => {
    expect(ICU_PATHWAY_LESSON_IDS[0]).toBe('icu-01');
    expect(ICU_PATHWAY_LESSON_IDS[ICU_PATHWAY_LESSON_IDS.length - 1]).toBe('NV-L14-048');
  });

  it('nextIcuLesson returns first incomplete, undefined when all done', () => {
    expect(nextIcuLesson(() => false)?.id).toBe('icu-01');
    expect(nextIcuLesson((id) => id === 'icu-01')?.id).toBe('NV-L14-004');
    expect(nextIcuLesson(() => true)).toBeUndefined();
  });
});
