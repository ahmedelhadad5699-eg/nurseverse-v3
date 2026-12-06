// NurseVerse V3 — Phase 3 certification for Level 03 (NV-L03-001..036)
// against the Level 1 Phase 1 / Level 2 Phase 2 pilot standard.
//
// Before Phase 3, Level 3 already had 36 full bilingual lessons
// (446–534 English words each) with 12-question banks and long EN/AR
// rationales, but only 18 of 36 lessons worked through concrete bedside
// scenarios in at least three sections, and 22 answer options were
// abbreviation-only in Arabic (IgG/IgA/IgM/IgE/IgD, IgA protease).
// Phase 3 added a tied-in bedside scenario (English first, Arabic
// underneath) to 31 sections across 18 lessons and Arabic glosses for
// those options. Council cross-review (Gemini full pass; Groq second
// review of the highest-risk lessons — toxins, disinfection/sterilisation,
// healthcare-associated infection, hypersensitivity, vaccines) found no
// clear clinical errors; content is still NOT human clinically approved.
// This test holds Level 3 to the same standard as level-02-phase2.test.ts
// so it cannot drift back.
import { describe, expect, it } from '@jest/globals';
import { LEVEL_03_CONTENT, LEVEL_03_QUIZZES } from './level-03';
import { LEVEL_03_LESSONS } from '../curriculum/level-03';

const ARABIC = /[\u0600-\u06FF]/;
// Same scenario cue as the Level 1/2 pilot tests: the body puts the learner
// in a concrete practice moment rather than only defining terms.
const SCENARIO = /\b(patient|nurse|ward|shift|bedside|handover|you|your)\b/i;

describe('Level 03 Phase 3 standard (36 lessons, Level 1/2 pilot parity)', () => {
  it('covers exactly NV-L03-001..036, in index order, all published', () => {
    expect(LEVEL_03_LESSONS).toHaveLength(36);
    expect(LEVEL_03_CONTENT.map((lesson) => lesson.id)).toEqual(
      LEVEL_03_LESSONS.map((record) => record.id),
    );
    expect(LEVEL_03_CONTENT[0].id).toBe('NV-L03-001');
    expect(LEVEL_03_CONTENT[35].id).toBe('NV-L03-036');
    for (const lesson of LEVEL_03_CONTENT) {
      expect(lesson.status).toBe('published');
      expect(lesson.level).toBe(3);
    }
  });

  it('keeps metadata identical to the canonical curriculum index', () => {
    for (const lesson of LEVEL_03_CONTENT) {
      const record = LEVEL_03_LESSONS.find((item) => item.id === lesson.id);
      expect(record).toBeDefined();
      expect(lesson.title).toBe(record?.title);
      expect(lesson.summary).toBe(record?.summary);
      expect(lesson.domainIds).toEqual(record?.domainIds);
      expect(lesson.difficulty).toBe(record?.difficulty);
      expect(lesson.learningObjectives).toEqual(record?.learningObjectives);
    }
  });

  it('gives every lesson a hook and four full bilingual sections', () => {
    for (const lesson of LEVEL_03_CONTENT) {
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
      // Worked bedside scenarios, not definitions only (Phase 3 deepening).
      const scenarioSections = lesson.sections.filter((section) =>
        SCENARIO.test(section.bodyEn),
      );
      expect(scenarioSections.length).toBeGreaterThanOrEqual(3);
    }
  });

  it('cites standards honestly as aligned to, not certified by', () => {
    for (const lesson of LEVEL_03_CONTENT) {
      expect(lesson.references?.length).toBeGreaterThan(0);
      for (const reference of lesson.references ?? []) {
        expect(reference).toMatch(/aligned to, not certified by/);
      }
    }
  });

  it('gives every lesson a 12-question NCLEX-style bank with Arabic options', () => {
    expect(LEVEL_03_QUIZZES).toHaveLength(36);
    for (const lesson of LEVEL_03_CONTENT) {
      const quiz = LEVEL_03_QUIZZES.find((set) => set.id === lesson.quizSetId);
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
        // Rationale quality floor: Level 3 banks explain, not just answer
        // (pre-Phase-3 minimum was 103 EN / 71 AR characters).
        expect(question.explanation.trim().length).toBeGreaterThan(60);
        expect(question.explanationAr ?? '').toMatch(ARABIC);
        expect((question.explanationAr ?? '').trim().length).toBeGreaterThan(40);
        // Arabic options reach the learner for every question, including
        // glossed immunoglobulin abbreviations; purely numeric options
        // may stay numeric.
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
    const lessonIds = LEVEL_03_CONTENT.map((lesson) => lesson.id);
    expect(new Set(lessonIds).size).toBe(lessonIds.length);
    const questions = LEVEL_03_QUIZZES.flatMap((quiz) => quiz.questions);
    expect(questions).toHaveLength(432);
    expect(new Set(questions.map((question) => question.id)).size).toBe(432);
    const stems = questions.map((question) => question.question.trim().toLowerCase());
    expect(new Set(stems).size).toBe(stems.length);
    const positions = new Set(questions.map((question) => question.correctIndex));
    expect(positions.size).toBe(4);
  });

  it('contains no paywall, premium or clinical-approval claims', () => {
    const text = JSON.stringify({ LEVEL_03_CONTENT, LEVEL_03_QUIZZES }).toLowerCase();
    for (const claim of [
      'premium only',
      'subscribe to unlock',
      'pay to unlock',
      'clinically approved',
      'human clinically reviewed and approved',
    ]) {
      expect(text).not.toContain(claim);
    }
  });
});
