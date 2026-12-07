import { ALL_LESSONS, LESSON_NUMBER } from './catalog';
import { newLevel, CURRICULUM_LEVELS, LEVEL_TEACHING_ORDER } from './curriculum/levels';

describe('lesson order', () => {
  it('keeps every lesson once, grouped by level in ascending order', () => {
    expect(ALL_LESSONS.length).toBe(751);
    expect(new Set(ALL_LESSONS.map((l) => l.id)).size).toBe(751);
    const levels = ALL_LESSONS.map((l) => l.level);
    expect(levels).toEqual([...levels].sort((a, b) => a - b));
  });
  it('numbers lessons 1..n inside each level', () => {
    for (let lv = 1; lv <= 18; lv++) {
      const ids = ALL_LESSONS.filter((l) => l.level === lv).map((l) => LESSON_NUMBER.get(l.id));
      expect(ids).toEqual(ids.map((_, i) => i + 1));
    }
  });
  it('puts closing review lessons last and anchored lessons after what they build on', () => {
    const at = (id: string) => ALL_LESSONS.findIndex((l) => l.id === id);
    expect(at('cardio-01')).toBeGreaterThan(at('NV-L04-010'));
    expect(at('cardio-02')).toBeGreaterThan(at('cardio-01'));
    expect(at('pharm-01')).toBeGreaterThan(at('NV-L05-029'));
    expect(at('surg-02')).toBeLessThan(ALL_LESSONS.findIndex((l) => l.level === newLevel(8) && /^Clinical Integration/.test(l.title)));
    for (let lv = 1; lv <= 18; lv++) {
      const ls = ALL_LESSONS.filter((l) => l.level === lv);
      expect(ls[ls.length - 1].title).toMatch(/Review, Exam Preparation/);
    }
  });
});

describe('older lessons sit in their topic level', () => {
  const lv = (id: string) => ALL_LESSONS.find((l) => l.id === id)?.level;
  it('moved out of Level 5', () => {
    expect(['ob-01', 'ob-02'].map(lv)).toEqual([newLevel(10), newLevel(10)]);
    expect(['peds-01', 'peds-02'].map(lv)).toEqual([newLevel(11), newLevel(11)]);
    expect(['mh-01', 'mh-02'].map(lv)).toEqual([newLevel(12), newLevel(12)]);
    expect(['comm-01', 'comm-02'].map(lv)).toEqual([newLevel(13), newLevel(13)]);
    expect(['crit-01', 'crit-02', 'crit-03', 'icu-01', 'icu-02', 'emerg-01', 'emerg-02'].map(lv)).toEqual(Array(7).fill(newLevel(14)));
    expect(ALL_LESSONS.filter((l) => l.level === newLevel(5)).length).toBe(45);
    expect(ALL_LESSONS.find((l) => l.id === 'pharm-01')?.levelName).toBe('Fundamentals of Nursing Practice');
  });
  it('keeps the two shock lessons adjacent', () => {
    const a = ALL_LESSONS.findIndex((l) => l.id === 'crit-01');
    expect(ALL_LESSONS[a + 1].id).toBe('emerg-02');
  });
});

describe('level teaching order', () => {
  it('starts with foundations then fundamentals, ends with leadership, research and advanced practice', () => {
    // Owner decision أحمد 2026-12-07: swap displayed Levels 1/2; perioperative
    // (original L15) back after emergency (original L14) for logical order.
    expect(LEVEL_TEACHING_ORDER).toEqual([1, 5, 2, 3, 4, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18]);
    expect(CURRICULUM_LEVELS.map((l) => l.number)).toEqual(Array.from({ length: 18 }, (_, i) => i + 1));
    expect(CURRICULUM_LEVELS[0].title).toBe('Nursing Foundations & Professional Identity');
    expect(CURRICULUM_LEVELS[1].title).toBe('Fundamentals of Nursing Practice');
    expect(CURRICULUM_LEVELS[13].title).toBe('Emergency, Trauma & Critical Care');
    expect(CURRICULUM_LEVELS[14].title).toBe('Perioperative, Oncology, Palliative & Rehabilitation Nursing');
    expect(new Set(LEVEL_TEACHING_ORDER).size).toBe(18);
  });
  it('keeps lesson ids and quiz links; only the level number changes', () => {
    const l = ALL_LESSONS.find((x) => x.id === 'NV-L05-001')!;
    expect(l.level).toBe(2);
    expect(l.levelId).toBe('L05');
    const f = ALL_LESSONS.find((x) => x.id === 'NV-L01-001')!;
    expect(f.level).toBe(1);
    expect(f.levelId).toBe('L01');
  });
  it('every lesson level exists and every level has its lessons', () => {
    for (const l of ALL_LESSONS) expect(l.level).toBeGreaterThanOrEqual(1);
    for (let n = 1; n <= 18; n++) expect(ALL_LESSONS.some((l) => l.level === n)).toBe(true);
  });
});
