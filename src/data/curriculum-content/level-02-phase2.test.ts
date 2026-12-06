// NurseVerse V3 — Phase 2 certification for Level 02 (NV-L02-001..032)
// against the Level 1 Phase 1 pilot standard.
//
// Before Phase 2, Level 2 already had 32 full bilingual lessons with
// 12-question banks and Arabic options, but only 4 of 32 lessons worked
// through concrete bedside scenarios in at least three sections and two
// lessons fell just under the 350-English-word depth floor. Phase 2 added
// a tied-in bedside scenario (English first, Arabic underneath) to 63
// sections across 28 lessons and Arabic glosses for the abbreviation-only
// options. This test holds Level 2 to the same standard as
// level-01-phase1.test.ts so it cannot drift back.
import { describe, expect, it } from '@jest/globals';
import { LEVEL_02_CONTENT, LEVEL_02_QUIZZES } from './level-02';
import { LEVEL_02_LESSONS } from '../curriculum/level-02';

const ARABIC = /[\u0600-\u06FF]/;
// Same scenario cue as the Level 1 pilot test: the body puts the learner
// in a concrete practice moment rather than only defining terms.
const SCENARIO = /\b(patient|nurse|ward|shift|bedside|handover|you|your)\b/i;

describe('Level 02 Phase 2 standard (32 lessons, Level 1 pilot parity)', () => {
  it('covers exactly NV-L02-001..032, in index order, all published', () => {
    expect(LEVEL_02_LESSONS).toHaveLength(32);
    expect(LEVEL_02_CONTENT.map((lesson) => lesson.id)).toEqual(
      LEVEL_02_LESSONS.map((record) => record.id),
    );
    expect(LEVEL_02_CONTENT[0].id).toBe('NV-L02-001');
    expect(LEVEL_02_CONTENT[31].id).toBe('NV-L02-032');
    for (const lesson of LEVEL_02_CONTENT) {
      expect(lesson.status).toBe('published');
      expect(lesson.level).toBe(2);
    }
  });

  it('keeps metadata identical to the canonical curriculum index', () => {
    for (const lesson of LEVEL_02_CONTENT) {
      const record = LEVEL_02_LESSONS.find((item) => item.id === lesson.id);
      expect(record).toBeDefined();
      expect(lesson.title).toBe(record?.title);
      expect(lesson.summary).toBe(record?.summary);
      expect(lesson.domainIds).toEqual(record?.domainIds);
      expect(lesson.difficulty).toBe(record?.difficulty);
      expect(lesson.learningObjectives).toEqual(record?.learningObjectives);
    }
  });

  it('gives every lesson a hook and four full bilingual sections', () => {
    for (const lesson of LEVEL_02_CONTENT) {
      expect(lesson.subtitle.trim().length).toBeGreaterThan(10);
      expect(lesson.subtitleAr ?? '').toMatch(ARABIC);
      expect(lesson.sections.length).toBeGreaterThanOrEqual(4);
      const enWords = lesson.sections.reduce(
        (total, section) => total + section.bodyEn.split(/\s+/).length,
        0,
      );
      expect(enWords).toBeGreaterThanOrEqual(350);
      for (const section of lesson.sections) {
        expect(section.title.trim().length).toBeGreaterThan(5);
        expect(section.titleAr ?? '').toMatch(ARABIC);
        expect(section.bodyEn.trim().length).toBeGreaterThan(300);
        expect(section.bodyAr.trim().length).toBeGreaterThan(200);
        expect(section.bodyAr).toMatch(ARABIC);
        expect(section.bodyAr.length / section.bodyEn.length).toBeGreaterThan(0.5);
        expect(section.keyPoints).toHaveLength(3);
        expect(section.keyPointsAr).toHaveLength(3);
        for (const point of section.keyPointsAr ?? []) {
          expect(point).toMatch(ARABIC);
        }
        expect(section.bodyEn).not.toMatch(/TODO|lorem|placeholder|coming soon/i);
        expect(section.bodyAr).not.toMatch(/TODO|lorem|placeholder/i);
        expect(section.draft).toBeFalsy();
      }
      // Worked bedside scenarios, not definitions only (Phase 2 deepening).
      const scenarioSections = lesson.sections.filter((section) =>
        SCENARIO.test(section.bodyEn),
      );
      expect(scenarioSections.length).toBeGreaterThanOrEqual(3);
    }
  });

  it('cites standards honestly as aligned to, not certified by', () => {
    for (const lesson of LEVEL_02_CONTENT) {
      expect(lesson.references?.length).toBeGreaterThan(0);
      for (const reference of lesson.references ?? []) {
        expect(reference).toMatch(/aligned to, not certified by/);
      }
    }
  });

  it('gives every lesson a 12-question NCLEX-style bank with Arabic options', () => {
    expect(LEVEL_02_QUIZZES).toHaveLength(32);
    for (const lesson of LEVEL_02_CONTENT) {
      const quiz = LEVEL_02_QUIZZES.find((set) => set.id === lesson.quizSetId);
      expect(quiz).toBeDefined();
      expect(quiz?.id).toBe(`quiz-${lesson.id}`);
      expect(quiz?.questions.length).toBeGreaterThanOrEqual(12);
      for (const question of quiz?.questions ?? []) {
        expect(question.options).toHaveLength(4);
        expect(new Set(question.options.map((option) => option.trim())).size).toBe(4);
        expect(question.correctIndex).toBeGreaterThanOrEqual(0);
        expect(question.correctIndex).toBeLessThan(4);
        expect(question.question.trim().length).toBeGreaterThan(10);
        expect(question.questionAr ?? '').toMatch(ARABIC);
        expect(question.explanation.trim().length).toBeGreaterThan(20);
        expect(question.explanationAr).toMatch(ARABIC);
        // Arabic options reach the learner for every question; purely
        // numeric options (e.g. "0", "3", "1", "5") stay numeric.
        expect(question.optionsAr).toHaveLength(4);
        question.optionsAr?.forEach((optionAr, index) => {
          expect(optionAr.trim().length).toBeGreaterThan(0);
          if (!ARABIC.test(optionAr)) {
            expect(question.options[index]).toMatch(/^[\d\s.,/%+-]+$/);
          }
        });
      }
    }
  });

  it('has no duplicate lesson ids, question ids or question stems', () => {
    const lessonIds = LEVEL_02_CONTENT.map((lesson) => lesson.id);
    expect(new Set(lessonIds).size).toBe(lessonIds.length);
    const questions = LEVEL_02_QUIZZES.flatMap((quiz) => quiz.questions);
    expect(questions).toHaveLength(384);
    expect(new Set(questions.map((question) => question.id)).size).toBe(384);
    const stems = questions.map((question) => question.question.trim().toLowerCase());
    expect(new Set(stems).size).toBe(stems.length);
    const positions = new Set(questions.map((question) => question.correctIndex));
    expect(positions.size).toBe(4);
  });
});
