// NurseVerse V3 — Phase 2 Arabic answer options for Levels 4, 5, 6, 11, 12.
//
// Phase 1 review found these levels had no authored Arabic options (the
// quiz runner reveals optionsAr after answering, so learners saw English
// only). Phase 2 authored them in gen/options-ar/lNN.mjs; gen/build.mjs
// verifies each Arabic row against its English snapshot, permutes Arabic
// with English during answer balancing, and emits optionsAr into the quiz
// banks. This test pins the exact coverage so a regeneration that drops
// optionsAr fails loudly, and checks numeric alignment between the English
// option and its Arabic rendering (a swapped pair would usually break it).
import { describe, expect, it } from '@jest/globals';
import { LEVEL_04_QUIZZES } from './quizzes-level-04';
import { LEVEL_05_QUIZZES } from './quizzes-level-05';
import { LEVEL_06_QUIZZES } from './quizzes-level-06';
import { LEVEL_11_QUIZZES } from './quizzes-level-11';
import { LEVEL_12_QUIZZES } from './quizzes-level-12';
import type { QuizSet } from '../types';

const ARABIC = /[\u0600-\u06FF]/;
const LEVELS: { level: number; quizzes: QuizSet[]; lessons: number }[] = [
  { level: 4, quizzes: LEVEL_04_QUIZZES, lessons: 42 },
  { level: 5, quizzes: LEVEL_05_QUIZZES, lessons: 44 },
  { level: 6, quizzes: LEVEL_06_QUIZZES, lessons: 42 },
  { level: 11, quizzes: LEVEL_11_QUIZZES, lessons: 40 },
  { level: 12, quizzes: LEVEL_12_QUIZZES, lessons: 40 },
];

function digitsOf(text: string): string[] {
  // "10 000 words" and "10000 كلمة" are the same number.
  const compact = text.replace(/(\d)\s+(?=\d)/g, '$1');
  return (compact.match(/\d+(?:\.\d+)?/g) ?? []).slice().sort();
}

describe.each(LEVELS)('Level $level Arabic answer options (Phase 2)', ({ quizzes, lessons }) => {
  it('covers every lesson with 12 questions, all carrying Arabic options', () => {
    expect(quizzes).toHaveLength(lessons);
    const questions = quizzes.flatMap((quiz) => quiz.questions);
    expect(questions).toHaveLength(lessons * 12);
    for (const quiz of quizzes) {
      expect(quiz.questions).toHaveLength(12);
    }
    for (const question of questions) {
      expect(question.options).toHaveLength(4);
      expect(question.optionsAr).toHaveLength(4);
      expect(new Set(question.optionsAr?.map((option) => option.trim())).size).toBe(4);
      // The correct answer has an Arabic rendering at the same index.
      expect(question.optionsAr?.[question.correctIndex]?.trim().length).toBeGreaterThan(0);
    }
  });

  it('renders Arabic underneath the English, numbers preserved', () => {
    for (const quiz of quizzes) {
      for (const question of quiz.questions) {
        question.options.forEach((english, index) => {
          const arabic = question.optionsAr?.[index] ?? '';
          expect(arabic.trim().length).toBeGreaterThan(0);
          if (!ARABIC.test(arabic)) {
            // Only purely numeric/symbol options and short abbreviations
            // (e.g. "0.2 mL/kg/hour" style values, "PIPP أو NIPS" carries
            // Arabic) may lack Arabic script.
            expect(!/[A-Za-z]{3,}/.test(english) || arabic.trim().length <= 12).toBe(true);
          }
          // Doses, rates and thresholds never change in translation: every
          // digit group in the Arabic must come from the English option
          // (Arabic may render small numbers as words, e.g. سنتين for
          // "2 years", so the Arabic set can be a subset).
          const englishDigits = digitsOf(english);
          for (const digit of digitsOf(arabic)) {
            expect(englishDigits).toContain(digit);
          }
        });
      }
    }
  });
});
