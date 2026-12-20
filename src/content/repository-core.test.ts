/**
 * Phase 8: a failed content chunk is not cached as empty — the next
 * attempt retries, so reconnecting fixes a lesson without an app
 * restart. In-flight loads are de-duplicated.
 */
import { createRepository } from './repository-core';

describe('repository chunk loading', () => {
  it('does not cache a failed chunk; retry succeeds', async () => {
    let attempts = 0;
    const repo = createRepository({
      1: async () => {
        attempts += 1;
        if (attempts === 1) throw new Error('offline');
        return { lessons: [{ id: 'NV-L01-001' } as never], quizzes: [] };
      },
    });
    expect(await repo.ensureLevel(1)).toBe(false);
    expect(repo.isLevelLoaded(1)).toBe(false);
    expect(await repo.ensureLevel(1)).toBe(true);
    expect(repo.isLevelLoaded(1)).toBe(true);
    expect(repo.findLesson('NV-L01-001')?.id).toBe('NV-L01-001');
    expect(attempts).toBe(2);
  });

  it('de-duplicates in-flight loads', async () => {
    let calls = 0;
    const repo = createRepository({
      2: async () => {
        calls += 1;
        await new Promise((resolve) => setTimeout(resolve, 5));
        return { lessons: [], quizzes: [] };
      },
    });
    const [a, b] = await Promise.all([repo.ensureLevel(2), repo.ensureLevel(2)]);
    expect(a).toBe(true);
    expect(b).toBe(true);
    expect(calls).toBe(1);
  });

  it('unknown level reports not loaded', async () => {
    const repo = createRepository({});
    expect(await repo.ensureLevel(99)).toBe(false);
  });
});

describe('repository load wiring: balancing + lesson enrichment', () => {
  const rawSet = {
    id: 'quiz-wire',
    title: 'Wire',
    description: '',
    category: 'c',
    questions: Array.from({ length: 12 }, (_, i) => ({
      id: `qw-${i}`,
      question: `Stem ${i}?`,
      options: ['wrong-a', 'RIGHT', 'wrong-c', 'wrong-d'],
      optionsAr: ['خطأ أ', 'صح', 'خطأ ج', 'خطأ د'],
      correctIndex: 1,
      explanation: 'Because RIGHT.',
      explanationAr: 'لأن صح.',
    })),
  };
  const rawLesson = {
    id: 'NV-L01-001',
    level: 1,
    levelName: '',
    unit: 'u',
    title: 'T',
    subtitle: '',
    durationMin: 1,
    quizSetId: 'quiz-wire',
    sections: [{ title: 'Intro', titleAr: 'مقدمة', bodyEn: 'b', bodyAr: 'ب', keyPoints: ['k'] }],
    caseStudy: {
      patient: '',
      patientAr: '',
      vitals: [],
      reasoningEn: '',
      reasoningAr: '',
      steps: [],
      mistakes: [{ en: 'mistake-1', ar: 'خطأ' }],
      escalate: [{ en: 'escalate-1', ar: 'صعّد' }],
      selfCheck: [],
    },
  };

  it('balances key positions at load and grading still finds the authored key', async () => {
    const repo = createRepository({
      1: async () => ({ lessons: [rawLesson as never], quizzes: [rawSet as never] }),
    });
    await repo.ensureLevel(1);
    const set = repo.findQuizSet('quiz-wire')!;
    const dist = [0, 0, 0, 0];
    for (const question of set.questions) {
      dist[question.correctIndex] += 1;
      // Grading surface: selecting the displayed correct option is right,
      // in English and Arabic, exactly as authored.
      expect(question.options[question.correctIndex]).toBe('RIGHT');
      expect(question.optionsAr?.[question.correctIndex]).toBe('صح');
      expect([...question.options].sort()).toEqual(['RIGHT', 'wrong-a', 'wrong-c', 'wrong-d']);
    }
    expect(dist).toEqual([3, 3, 3, 3]);
  });

  it('enriches lessons at load and re-registering is a no-op', async () => {
    const repo = createRepository({
      1: async () => ({ lessons: [rawLesson as never], quizzes: [rawSet as never] }),
    });
    await repo.ensureLevel(1);
    const lesson = repo.findLesson('NV-L01-001')!;
    expect(lesson.keyConcepts).toEqual(['Intro']);
    expect(lesson.commonMistakes).toEqual(['mistake-1']);
    expect(lesson.safetyAlerts).toEqual(['escalate-1']);
    expect(lesson.quizQuestionIds).toEqual(rawSet.questions.map((q) => q.id));
    const before = JSON.stringify(repo.getLoadedLevel(1));
    repo.registerLevel(1, repo.getLoadedLevel(1)!);
    expect(JSON.stringify(repo.getLoadedLevel(1))).toBe(before);
  });
});
