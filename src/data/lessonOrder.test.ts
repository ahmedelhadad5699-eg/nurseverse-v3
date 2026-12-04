import { ALL_LESSONS, LESSON_NUMBER } from './catalog';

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
    expect(at('surg-02')).toBeLessThan(ALL_LESSONS.findIndex((l) => l.level === 8 && /^Clinical Integration/.test(l.title)));
    for (let lv = 1; lv <= 18; lv++) {
      const ls = ALL_LESSONS.filter((l) => l.level === lv);
      expect(ls[ls.length - 1].title).toMatch(/Review, Exam Preparation/);
    }
  });
});

describe('older lessons sit in their topic level', () => {
  const lv = (id: string) => ALL_LESSONS.find((l) => l.id === id)?.level;
  it('moved out of Level 5', () => {
    expect(['ob-01', 'ob-02'].map(lv)).toEqual([10, 10]);
    expect(['peds-01', 'peds-02'].map(lv)).toEqual([11, 11]);
    expect(['mh-01', 'mh-02'].map(lv)).toEqual([12, 12]);
    expect(['comm-01', 'comm-02'].map(lv)).toEqual([13, 13]);
    expect(['crit-01', 'crit-02', 'crit-03', 'icu-01', 'icu-02', 'emerg-01', 'emerg-02'].map(lv)).toEqual([14, 14, 14, 14, 14, 14, 14]);
    expect(ALL_LESSONS.filter((l) => l.level === 5).length).toBe(45);
    expect(ALL_LESSONS.find((l) => l.id === 'pharm-01')?.levelName).toBe('Fundamentals of Nursing Practice');
  });
  it('keeps the two shock lessons adjacent', () => {
    const a = ALL_LESSONS.findIndex((l) => l.id === 'crit-01');
    expect(ALL_LESSONS[a + 1].id).toBe('emerg-02');
  });
});
