// NurseVerse V3 — Phase 1 certification for Level 01 (NV-L01-001..030).
//
// The pilot standard Ahmed set for Phase 1 (goals 1/4/7/12: engaging real
// education for every nursing category, sellable worldwide, global-market
// preparation, premium foundation — with no paywall claims and no fake
// gamification): every one of the 30 index lessons is a full, openable,
// bilingual lesson — English first, Arabic underneath — with a clear hook
// (subtitle), worked clinical/professional scenarios in the body, key-point
// payoffs, and an NCLEX-style active-recall bank with rationales. This test
// certifies the combined wave-1 (001–005) + extension (006–030) content
// against the canonical index; wave 1 previously had no test coverage.
import { describe, expect, it } from '@jest/globals';
import { LEVEL_01_CONTENT_WAVE1 } from './level-01';
import { LEVEL_01_EXT_CONTENT, LEVEL_01_EXT_QUIZZES } from './level-01-ext';
import { LEVEL_01_QUIZZES_WAVE1 } from './quizzes-level-01';
import { LEVEL_01_LESSONS } from '../curriculum/level-01';

const LESSONS = [...LEVEL_01_CONTENT_WAVE1, ...LEVEL_01_EXT_CONTENT];
const QUIZZES = [...LEVEL_01_QUIZZES_WAVE1, ...LEVEL_01_EXT_QUIZZES];
const ARABIC = /[\u0600-\u06FF]/;
// A scenario cue: the body puts the learner in a concrete practice moment
// rather than only defining terms (engagement without gimmicks).
const SCENARIO =
  /\b(patient|nurse|ward|shift|bedside|handover|you|your)\b/i;

describe('Level 01 Phase 1 pilot standard (30 lessons)', () => {
  it('covers exactly NV-L01-001..030, in index order, all published', () => {
    expect(LEVEL_01_LESSONS).toHaveLength(30);
    expect(LESSONS.map((lesson) => lesson.id)).toEqual(
      LEVEL_01_LESSONS.map((record) => record.id),
    );
    expect(LESSONS[0].id).toBe('NV-L01-001');
    expect(LESSONS[29].id).toBe('NV-L01-030');
    for (const lesson of LESSONS) {
      expect(lesson.status).toBe('published');
      expect(lesson.level).toBe(1);
    }
  });

  it('keeps metadata identical to the canonical curriculum index', () => {
    for (const lesson of LESSONS) {
      const record = LEVEL_01_LESSONS.find((item) => item.id === lesson.id);
      expect(record).toBeDefined();
      expect(lesson.title).toBe(record?.title);
      expect(lesson.summary).toBe(record?.summary);
      expect(lesson.domainIds).toEqual(record?.domainIds);
      expect(lesson.difficulty).toBe(record?.difficulty);
      expect(lesson.estimatedMinutes).toBe(record?.estimatedMinutes);
      expect(lesson.competencyTags).toEqual(record?.competencyTags);
      expect(lesson.learningObjectives).toEqual(record?.learningObjectives);
      expect(lesson.learningObjectives?.length).toBeGreaterThanOrEqual(3);
    }
  });

  it('gives every lesson a hook and four full bilingual sections', () => {
    for (const lesson of LESSONS) {
      // Hook: a real subtitle, English first with Arabic underneath.
      expect(lesson.subtitle.trim().length).toBeGreaterThan(10);
      expect(lesson.subtitleAr ?? '').toMatch(ARABIC);
      expect(lesson.sections.length).toBeGreaterThanOrEqual(4);
      // Depth parity across the level: no thin metadata-only lessons.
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
        // Arabic is a full rendering underneath, not a token line.
        expect(section.bodyAr.length / section.bodyEn.length).toBeGreaterThan(0.5);
        // Key-point payoff, bilingual, three per section.
        expect(section.keyPoints).toHaveLength(3);
        expect(section.keyPointsAr).toHaveLength(3);
        for (const point of section.keyPointsAr ?? []) {
          expect(point).toMatch(ARABIC);
        }
        expect(section.bodyEn).not.toMatch(/TODO|lorem|placeholder|coming soon/i);
        expect(section.bodyAr).not.toMatch(/TODO|lorem|placeholder/i);
        expect(section.draft).toBeFalsy();
      }
      // Engaging, not gimmicky: the body works through concrete practice
      // moments (scenarios / second-person application), not definitions only.
      const scenarioSections = lesson.sections.filter((section) =>
        SCENARIO.test(section.bodyEn),
      );
      expect(scenarioSections.length).toBeGreaterThanOrEqual(3);
    }
  });

  it('cites standards honestly as aligned to, not certified by', () => {
    for (const lesson of LESSONS) {
      expect(lesson.references?.length).toBeGreaterThan(0);
      for (const reference of lesson.references ?? []) {
        expect(reference).toMatch(/aligned to, not certified by|primary source/);
      }
    }
  });

  it('gives every lesson a 12-question NCLEX-style bank with rationales', () => {
    expect(QUIZZES).toHaveLength(30);
    for (const lesson of LESSONS) {
      const quiz = QUIZZES.find((set) => set.id === lesson.quizSetId);
      expect(quiz).toBeDefined();
      expect(quiz?.id).toBe(`quiz-${lesson.id}`);
      // Phase 1 floor is 3; the house bank is 12 active-recall questions.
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
        expect(question.draft).toBeFalsy();
      }
    }
  });

  it('ships Arabic answer options for the wave-1 banks (001–005)', () => {
    // The quiz UI reveals optionsAr after answering. Extension lessons
    // 006–030 author Arabic options in level-01-ext.ts, but
    // content-builder.ts currently drops them; that is outside this
    // phase's file scope and is flagged for the builder owner.
    for (const quiz of LEVEL_01_QUIZZES_WAVE1) {
      for (const question of quiz.questions) {
        expect(question.optionsAr).toHaveLength(4);
        for (const option of question.optionsAr ?? []) {
          expect(option).toMatch(ARABIC);
        }
      }
    }
  });

  it('has no duplicate lesson ids, question ids or question stems', () => {
    const lessonIds = LESSONS.map((lesson) => lesson.id);
    expect(new Set(lessonIds).size).toBe(lessonIds.length);
    const questions = QUIZZES.flatMap((quiz) => quiz.questions);
    expect(questions).toHaveLength(360);
    expect(new Set(questions.map((question) => question.id)).size).toBe(360);
    const stems = questions.map((question) => question.question.trim().toLowerCase());
    expect(new Set(stems).size).toBe(stems.length);
    // Correct answers are spread across all four positions.
    const positions = new Set(questions.map((question) => question.correctIndex));
    expect(positions.size).toBe(4);
  });

  it('contains no paywall, premium or fake-gamification claims', () => {
    const text = JSON.stringify({ LESSONS, QUIZZES }).toLowerCase();
    for (const claim of [
      'premium only',
      'subscribe to unlock',
      'pay to unlock',
      'leaderboard',
      'xp points',
      'streak bonus',
    ]) {
      expect(text).not.toContain(claim);
    }
  });
});
