/**
 * NurseVerse V3 — structural and count tests for generated Level 07-12 content.
 * Levels are only asserted when their generated files exist.
 */
const EXPECTED: Record<string, number> = { '07': 42, '08': 44, '09': 44, '10': 42, '11': 40, '12': 40 };

function load(n: string): { lessons: any[]; quizzes: any[] } | null {
  try {
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const l = require(`./level-${n}`)[`LEVEL_${n}_CONTENT`];
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const q = require(`./quizzes-level-${n}`)[`LEVEL_${n}_QUIZZES`];
    return { lessons: l, quizzes: q };
  } catch {
    return null;
  }
}

describe.each(Object.keys(EXPECTED))('Level %s generated content', (n) => {
  const data = load(n);
  const run = data ? it : it.skip;

  run('has the exact lesson and quiz-set count', () => {
    expect(data!.lessons).toHaveLength(EXPECTED[n]);
    expect(data!.quizzes).toHaveLength(EXPECTED[n]);
  });

  run('has sequential ids and a matching quiz set per lesson', () => {
    data!.lessons.forEach((l, i) => {
      expect(l.id).toBe(`NV-L${n}-${String(i + 1).padStart(3, '0')}`);
      expect(l.quizSetId).toBe(`quiz-${l.id}`);
      expect(data!.quizzes[i].id).toBe(l.quizSetId);
    });
  });

  run('every lesson has at least 4 sections and cites standards as aligned to, not certified by', () => {
    for (const l of data!.lessons) {
      expect(l.sections.length).toBeGreaterThanOrEqual(4);
      expect(l.references.some((r: string) => /NCLEX-RN|ICN/.test(r))).toBe(true);
      expect(l.references.every((r: string) => /aligned to, not certified by/i.test(r))).toBe(true);
    }
  });

  run('every quiz has at least 12 valid, unique questions', () => {
    for (const qs of data!.quizzes) {
      expect(qs.questions.length).toBeGreaterThanOrEqual(12);
      const stems = new Set<string>();
      for (const q of qs.questions) {
        expect(q.options).toHaveLength(4);
        expect(new Set(q.options).size).toBe(4);
        expect(q.correctIndex).toBeGreaterThanOrEqual(0);
        expect(q.correctIndex).toBeLessThan(4);
        expect(q.explanation.length).toBeGreaterThan(0);
        expect(q.explanationAr.length).toBeGreaterThan(0);
        expect(stems.has(q.question)).toBe(false);
        stems.add(q.question);
      }
    }
  });
});
