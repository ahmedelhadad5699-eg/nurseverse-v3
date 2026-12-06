// NurseVerse V3 — Phase 3 Arabic answer options for Levels 7, 8, 9, 10.
//
// These levels shipped with no authored Arabic options (the quiz runner
// reveals optionsAr after answering, so learners saw English only). Phase 3
// authored them in gen/options-ar/l07.mjs … l10.mjs; gen/build.mjs verifies
// each Arabic row against its English snapshot, permutes Arabic with English
// during answer balancing, and emits optionsAr into the quiz banks. The
// Arabic text was machine-drafted (Gemini, free tier) with sampled and
// full-corpus council review (Cohere) — it is not human- or clinically
// reviewed.
//
// This test pins the exact coverage so a regeneration that drops optionsAr
// fails loudly, checks numeric alignment between each English option and its
// Arabic rendering (a swapped pair would usually break it), and pins the
// correctIndex distribution recorded before Phase 3 so answer positions
// cannot drift silently (the generator balances them evenly per level).
import { describe, expect, it } from '@jest/globals';
import { LEVEL_07_QUIZZES } from './quizzes-level-07';
import { LEVEL_08_QUIZZES } from './quizzes-level-08';
import { LEVEL_09_QUIZZES } from './quizzes-level-09';
import { LEVEL_10_QUIZZES } from './quizzes-level-10';
import type { QuizSet } from '../types';

const ARABIC = /[\u0600-\u06FF]/;
const LEVELS: { level: number; quizzes: QuizSet[]; lessons: number }[] = [
  { level: 7, quizzes: LEVEL_07_QUIZZES, lessons: 42 },
  { level: 8, quizzes: LEVEL_08_QUIZZES, lessons: 44 },
  { level: 9, quizzes: LEVEL_09_QUIZZES, lessons: 44 },
  { level: 10, quizzes: LEVEL_10_QUIZZES, lessons: 42 },
];

function digitsOf(text: string): string[] {
  // "10 000 words" and "10000 كلمة" are the same number. Only a thousands
  // separator is compacted: "PaCO2 8.5" must not become "PaCO28.5", or the
  // Arabic rendering of the abbreviation would fail the subset check.
  const compact = text.replace(/(\d)\s+(?=\d{3}\b)/g, '$1');
  return (compact.match(/\d+(?:\.\d+)?/g) ?? []).slice().sort();
}

describe.each(LEVELS)('Level $level Arabic answer options (Phase 3)', ({ quizzes, lessons }) => {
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

  it('keeps the pre-Phase-3 correctIndex distribution (no answer drift)', () => {
    const questions = quizzes.flatMap((quiz) => quiz.questions);
    const distribution = [0, 1, 2, 3].map(
      (index) => questions.filter((question) => question.correctIndex === index).length,
    );
    // Recorded from the generated banks before Arabic options were added:
    // the generator balances correct answers evenly across the four slots.
    expect(distribution).toEqual([lessons * 3, lessons * 3, lessons * 3, lessons * 3]);
  });

  it('renders Arabic underneath the English, numbers preserved', () => {
    for (const quiz of quizzes) {
      for (const question of quiz.questions) {
        question.options.forEach((english, index) => {
          const arabic = question.optionsAr?.[index] ?? '';
          expect(arabic.trim().length).toBeGreaterThan(0);
          if (!ARABIC.test(arabic)) {
            // Only purely numeric/symbol options and short abbreviations
            // may lack Arabic script.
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
