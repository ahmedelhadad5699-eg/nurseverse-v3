// NurseVerse V3 — shared structural checks for the Stage C level content
// (Levels 13–18). Each level's test file calls checkLevelContent with its
// built lessons, its quiz sets and the canonical curriculum index, so every
// level is held to the same house style and integrity rules as Level 1.
import { describe, expect, it } from '@jest/globals';
import type { CurriculumLesson, Lesson, QuizSet } from '../types';

export interface LevelCheck {
  /** Level number, e.g. 13. */
  level: number;
  /** Built lessons for the level. */
  lessons: Lesson[];
  /** Built quiz sets for the level. */
  quizzes: QuizSet[];
  /** Canonical index records for the level. */
  index: CurriculumLesson[];
  /**
   * Phase 2: authored Arabic answer options are complete for this level, so
   * every question must ship optionsAr (levels 4, 5, 6, 11, 12). Levels
   * without authored Arabic options yet leave this unset.
   */
  requireArabicOptions?: boolean;
}

const ARABIC_SCRIPT = /[\u0600-\u06FF]/;

/** Runs the full assertion set for one level inside a describe block. */
export function checkLevelContent({
  level,
  lessons,
  quizzes,
  index,
  requireArabicOptions,
}: LevelCheck): void {
  describe(`Level ${level} content`, () => {
    it('covers every lesson in the curriculum index, in order', () => {
      const lessonIds = lessons.map((lesson) => lesson.id);
      const indexIds = index.map((record) => record.id);
      // Written lessons must be the index prefix, in order, with no extras.
      expect(lessonIds).toEqual(indexIds.slice(0, lessonIds.length));
      // Full coverage is only asserted once the level is written end to end.
      if (lessonIds.length === indexIds.length) {
        expect(lessonIds).toEqual(indexIds);
      } else {
        expect(lessonIds.length).toBeLessThan(indexIds.length);
      }
    });

    it('ships one quiz set per lesson, ids matched to quizSetId', () => {
      expect(quizzes).toHaveLength(lessons.length);
      for (const lesson of lessons) {
        const set = quizzes.find((quiz) => quiz.id === lesson.quizSetId);
        expect(set).toBeDefined();
        expect(set?.id).toBe(`quiz-${lesson.id}`);
        expect(set?.level).toBe(level);
      }
    });

    it('keeps metadata identical to the curriculum index', () => {
      for (const lesson of lessons) {
        const record = index.find((item) => item.id === lesson.id) as CurriculumLesson;
        expect(lesson.title).toBe(record.title);
        expect(lesson.summary).toBe(record.summary);
        expect(lesson.level).toBe(record.level);
        expect(lesson.levelId).toBe(record.levelId);
        expect(lesson.levelName).toBe(record.levelName);
        expect(lesson.domainIds).toEqual(record.domainIds);
        expect(lesson.difficulty).toBe(record.difficulty);
        expect(lesson.learningObjectives).toEqual(record.learningObjectives);
        expect(lesson.status).toBe('published');
      }
    });

    it('gives every lesson at least four bilingual sections with key points', () => {
      for (const lesson of lessons) {
        expect(lesson.sections.length).toBeGreaterThanOrEqual(4);
        expect(lesson.subtitle.trim().length).toBeGreaterThan(10);
        expect((lesson.subtitleAr ?? '').trim().length).toBeGreaterThan(10);
        for (const section of lesson.sections) {
          expect(section.title.trim().length).toBeGreaterThan(5);
          expect((section.titleAr ?? '').trim().length).toBeGreaterThan(5);
          expect(section.bodyEn.trim().length).toBeGreaterThan(150);
          expect(section.bodyAr.trim().length).toBeGreaterThan(100);
          expect(section.keyPoints).toHaveLength(3);
          expect(section.keyPointsAr).toHaveLength(3);
          expect(section.bodyEn).not.toMatch(/TODO|lorem|placeholder/i);
          expect(section.bodyAr).not.toMatch(/TODO|lorem|placeholder/i);
        }
      }
    });

    it('cites standards as aligned to, not certified by', () => {
      for (const lesson of lessons) {
        expect(lesson.references && lesson.references.length).toBeGreaterThan(0);
        for (const reference of lesson.references ?? []) {
          expect(reference).toMatch(/aligned to, not certified by/);
        }
      }
    });

    it('gives every lesson at least 12 four-option questions with one answer', () => {
      for (const quiz of quizzes) {
        expect(quiz.questions.length).toBeGreaterThanOrEqual(12);
        for (const question of quiz.questions) {
          expect(question.options).toHaveLength(4);
          // Arabic options are authored for most levels and must reach
          // the learner intact when present (Phase 1 review fix). Levels
          // completed in Phase 2 (4, 5, 6, 11, 12) require them on every
          // question: four distinct options, Arabic script underneath the
          // English (purely numeric/symbol options and short abbreviations
          // may stay as they are).
          if (requireArabicOptions) {
            expect(question.optionsAr).toBeDefined();
          }
          if (question.optionsAr !== undefined) {
            expect(question.optionsAr).toHaveLength(4);
            if (requireArabicOptions) {
              expect(new Set(question.optionsAr.map((option) => option.trim())).size).toBe(4);
            }
            question.optionsAr.forEach((optionAr, optionIndex) => {
              expect(optionAr.trim().length).toBeGreaterThan(0);
              if (requireArabicOptions && !ARABIC_SCRIPT.test(optionAr)) {
                const english = question.options[optionIndex];
                const numericOrAbbreviation =
                  !/[A-Za-z]{3,}/.test(english) || optionAr.trim().length <= 12;
                expect(numericOrAbbreviation).toBe(true);
              }
            });
          }
          expect(question.correctIndex).toBeGreaterThanOrEqual(0);
          expect(question.correctIndex).toBeLessThan(4);
          expect(question.question.trim().length).toBeGreaterThan(10);
          expect((question.questionAr ?? '').trim().length).toBeGreaterThan(10);
          expect(question.explanation.trim().length).toBeGreaterThan(20);
          expect((question.explanationAr ?? '').trim().length).toBeGreaterThan(15);
          expect(new Set(question.options.map((option) => option.trim())).size).toBe(4);
        }
      }
    });

    it('has no duplicate question ids, stems or lesson ids', () => {
      const questionIds = quizzes.flatMap((quiz) => quiz.questions.map((question) => question.id));
      expect(new Set(questionIds).size).toBe(questionIds.length);
      const stems = quizzes.flatMap((quiz) =>
        quiz.questions.map((question) => question.question.trim().toLowerCase()),
      );
      expect(new Set(stems).size).toBe(stems.length);
      const lessonIds = lessons.map((lesson) => lesson.id);
      expect(new Set(lessonIds).size).toBe(lessonIds.length);
    });

    it('varies the correct answer position across the bank', () => {
      // A level still being written has too small a bank to spread positions.
      if (lessons.length !== index.length) return;
      const positions = new Set(
        quizzes.flatMap((quiz) => quiz.questions.map((question) => question.correctIndex)),
      );
      expect(positions.size).toBe(4);
    });
  });
}
