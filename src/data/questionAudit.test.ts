/**
 * Question-bank audit regression tests.
 *
 * The catalog assertions are honest ceilings at the audited 2026-12-10
 * state (8,746 questions): cueing/duplication may only improve, never
 * worsen silently. Tighten the ceilings as content is fixed; do not
 * raise them to make a failure pass.
 */
import { ALL_LESSONS, ALL_QUIZ_SETS } from './catalog';
import {
  auditQuestions,
  balancedQuestion,
  balancedQuizSet,
  isNumericOptions,
  optionPermutation,
  permuteByOrder,
} from './questionAudit';
import type { QuizQuestion, QuizSet } from './types';

const q = (over: Partial<QuizQuestion>): QuizQuestion => ({
  id: 'q1',
  question: 'Stem?',
  options: ['a', 'b', 'c', 'd'],
  optionsAr: ['أ', 'ب', 'ج', 'د'],
  correctIndex: 1,
  explanation: 'Because b.',
  explanationAr: 'لأن ب.',
  ...over,
});

describe('optionPermutation / balancedQuestion', () => {
  it('moves the key to the target and preserves all text', () => {
    for (let target = 0; target < 4; target++) {
      const out = balancedQuestion(q({}), target);
      expect(out.correctIndex).toBe(target);
      expect(out.options[out.correctIndex]).toBe('b');
      expect([...out.options].sort()).toEqual(['a', 'b', 'c', 'd']);
      expect(out.optionsAr?.[out.correctIndex]).toBe('ب');
      expect(out.explanation).toBe('Because b.');
    }
  });

  it('permutes rationales with the same order', () => {
    const question = q({
      optionRationales: [
        { en: 'no a', ar: 'لا أ' },
        { en: 'Correct b', ar: 'صح ب' },
        { en: 'no c', ar: 'لا ج' },
        { en: 'no d', ar: 'لا د' },
      ],
    });
    const order = optionPermutation(question, 3);
    const out = balancedQuestion(question, 3);
    expect(out.optionRationales).toEqual(permuteByOrder(question.optionRationales ?? [], order));
    expect(out.optionRationales?.[out.correctIndex].en).toBe('Correct b');
  });

  it('keeps all-numeric options in authored order', () => {
    const numeric = q({ options: ['1 mg', '2 mg', '5 mg', '10 mg'], correctIndex: 2 });
    expect(isNumericOptions(numeric)).toBe(true);
    expect(balancedQuestion(numeric, 0)).toBe(numeric);
  });

  it('is idempotent and optionOrder always maps back to authored order', () => {
    const set: QuizSet = {
      id: 'quiz-y', title: 'Y', description: '', category: 'c',
      questions: Array.from({ length: 12 }, (_, i) => q({ id: `q${i}` })),
    };
    const once = balancedQuizSet(set);
    // Catalog -> repository re-balancing must be a no-op, optionOrder included.
    expect(balancedQuizSet(once)).toEqual(once);
    once.questions.forEach((out) => {
      expect(out.optionOrder).toHaveLength(4);
      out.optionOrder!.forEach((authoredIndex, newIndex) => {
        expect(out.options[newIndex]).toBe(set.questions[0].options[authoredIndex]);
      });
      expect(out.options[out.correctIndex]).toBe('b');
    });
  });

  it('is deterministic', () => {
    const set: QuizSet = {
      id: 'quiz-x', title: 'X', description: '', category: 'c',
      questions: Array.from({ length: 12 }, (_, i) => q({ id: `q${i}` })),
    };
    expect(balancedQuizSet(set)).toEqual(balancedQuizSet(set));
    const dist = [0, 0, 0, 0];
    balancedQuizSet(set).questions.forEach((x) => dist[x.correctIndex]++);
    expect(dist).toEqual([3, 3, 3, 3]);
  });
});

describe('auditQuestions (synthetic)', () => {
  it('detects duplicates, cueing, broken links and orphans', () => {
    const sets: QuizSet[] = [
      {
        id: 'quiz-a', title: 'A', description: '', category: 'c', level: 1,
        questions: [
          q({ id: 'q1', question: 'Same stem?', options: ['x', 'the much longer correct option', 'y', 'z'] }),
          q({ id: 'q2', question: 'Same stem?' }),
          q({ id: 'q3', question: 'Which is NOT true?', options: ['-700 mL', '+700 mL', '0 mL', '+1900 mL'], correctIndex: 1 }),
        ],
      },
      { id: 'quiz-orphan', title: 'O', description: '', category: 'c', questions: [q({ id: 'q4' })] },
    ];
    const lessons = [
      { id: 'L1', quizSetId: 'quiz-a', references: ['NICE NG51 (2024)'] },
      { id: 'L2', quizSetId: 'quiz-missing', references: [] },
    ] as never[];
    const report = auditQuestions(sets, lessons);
    expect(report.questions).toBe(4);
    expect(report.exactDuplicateStemGroups).toEqual([['q1', 'q2']]);
    // Signed options are distinct, not duplicates.
    expect(report.duplicateOptionQuestions).toEqual([]);
    expect(report.negativeStemQuestions).toEqual(['q3']);
    expect(report.brokenLessonQuizLinks).toEqual([{ lessonId: 'L2', quizSetId: 'quiz-missing' }]);
    expect(report.orphanSets).toEqual(['quiz-orphan']);
    expect(report.lessonsWithoutReferences).toEqual(['L2']);
    expect(report.lessonsWithSpecificReference).toBe(1);
    expect(report.answerDistribution).toEqual([0, 4, 0, 0]);
  });
});

describe('auditQuestions (full catalog, audited ceilings)', () => {
  const report = auditQuestions(ALL_QUIZ_SETS, ALL_LESSONS);

  it('covers the whole bank with no duplicate ids or broken lesson links', () => {
    // 731 authored sets / 8,746 questions + 751 Mastery Expansion
    // sets / 18,024 questions (2026-12-11) = 1,482 sets / 26,770.
    expect(report.sets).toBe(1482);
    expect(report.questions).toBe(26770);
    expect(report.duplicateQuestionIds).toEqual([]);
    expect(report.duplicateSetIds).toEqual([]);
    expect(report.brokenLessonQuizLinks).toEqual([]);
    expect(report.duplicateOptionQuestions).toEqual([]);
    expect(report.lessonsWithoutReferences).toEqual([]);
  });

  it('cueing and duplication do not regress past the audited state', () => {
    // Audited authored state: B = 43.5%, longest-is-correct ≈ 84% originally, 70.7% after L13–L16 distractor rewrites (Phase 40), 73
    // single-position sets, 40 exact duplicate-stem groups, 84
    // missing-Arabic-option questions. Balancing is now wired at catalog
    // load and the 18 truly missing Arabic option sets are filled, so
    // the ceilings below are the tightened post-wiring state (the 65
    // remaining flags are numeric/acronym-only optionsAr already
    // present). Longest-option cueing is a text property balancing
    // cannot fix; its ceiling stays.
    expect(Math.max(...report.answerShares)).toBeLessThanOrEqual(0.26);
    expect(report.longestOptionIsCorrectShare).toBeLessThanOrEqual(0.32);
    expect(report.setsAllSameAnswer.length).toBe(0);
    expect(report.exactDuplicateStemGroups.length).toBeLessThanOrEqual(40);
    expect(report.missingArabicOptionQuestions.length).toBeLessThanOrEqual(65);
    expect(report.orphanSets.sort()).toEqual(['distinctive-presentations', 'dka-deep-dive']);
  });

  it('balancing preserves every question and uniformises key position', () => {
    const balanced = ALL_QUIZ_SETS.map(balancedQuizSet);
    const dist = [0, 0, 0, 0];
    balanced.forEach((set, si) => {
      set.questions.forEach((out, qi) => {
        const orig = ALL_QUIZ_SETS[si].questions[qi];
        expect(out.id).toBe(orig.id);
        expect(out.question).toBe(orig.question);
        expect(out.explanation).toBe(orig.explanation);
        expect([...out.options].sort()).toEqual([...orig.options].sort());
        expect(out.options[out.correctIndex]).toBe(orig.options[orig.correctIndex]);
        if (orig.optionsAr && out.optionsAr) {
          expect([...out.optionsAr].sort()).toEqual([...orig.optionsAr].sort());
          expect(out.optionsAr[out.correctIndex]).toBe(orig.optionsAr[orig.correctIndex]);
        }
        dist[out.correctIndex]++;
      });
    });
    // Numeric-option questions (220) keep authored order; the rest balance
    // exactly, so every position lands near 25%.
    dist.forEach((n) => {
      expect(n / report.questions).toBeGreaterThan(0.23);
      expect(n / report.questions).toBeLessThan(0.27);
    });
  });
});
