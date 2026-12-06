// NurseVerse V3 — Phase 6 certification for Level 12 (Mental Health
// Nursing, NV-L12-001..040) against the Phase 6 parity standard:
// a genuine tied-in clinical/practice scenario in every section
// (English first, Arabic underneath), average depth of at least 400
// English words per lesson with no lesson under 350, and every
// rationale longer than 60 characters in English and 40 in Arabic,
// with Arabic answer options complete (4 per question).
//
// Before Phase 6: 40 lessons, 160 sections, only 63 sections matched
// the scenario cue /\b(patient|nurse|ward|shift|bedside|handover|you|
// your)\b/i and those were mostly didactic mentions rather than
// scenarios; average depth 350 English words per lesson (min 318);
// 480 questions with 471 English rationales of 60 characters or
// fewer and 442 Arabic rationales of 40 or fewer. Arabic options
// were already complete.
//
// Phase 6 appended a tied-in "In practice, ..." scenario (Arabic
// "في الممارسة، ..." underneath) to every one of the 160 sections
// and deepened every rationale with a specific clinical-reasoning
// sentence in English and Arabic. After: scenarios in 160/160
// sections; average depth 517 English words per lesson (min 480,
// max 573); English rationales average 120.2 characters (min 78,
// none at or below 60); Arabic rationales average 96.5 characters
// (min 55, none at or below 40). No question stem (English or
// Arabic), option (English or Arabic) or correctIndex was changed:
// verified mechanically against the pre-Phase-6 question baseline
// for all 480 questions. See the Phase 6 report for before/after
// metrics, council drafting/review record and defects fixed.
//
// Content is educational, machine/council-reviewed only, has NOT
// had human clinical review, and is not clinically approved; no
// approval is claimed anywhere. Authored sources are
// gen/content/l12-*.mjs (options-ar/l12.mjs unchanged); level-12.ts
// and quizzes-level-12.ts are generated from them by gen/build.mjs.
import { describe, expect, it } from '@jest/globals';
import { LEVEL_12_CONTENT } from './level-12';
import { LEVEL_12_QUIZZES } from './quizzes-level-12';
import { LEVEL_12_LESSONS } from '../curriculum/level-12';

const ARABIC = /[\u0600-\u06FF]/;
// Same scenario cue as the earlier phase tests: the body puts the
// learner in a concrete practice moment rather than only defining
// terms. Phase 6 additionally requires the explicit scenario marker
// in both languages in every section.
const SCENARIO = /\b(patient|nurse|ward|shift|bedside|handover|you|your)\b/i;

describe('Level 12 Phase 6 standard (40 lessons, mental health parity)', () => {
  it('covers exactly NV-L12-001..NV-L12-040, in index order, all published', () => {
    expect(LEVEL_12_LESSONS).toHaveLength(40);
    expect(LEVEL_12_CONTENT.map((lesson) => lesson.id)).toEqual(
      LEVEL_12_LESSONS.map((record) => record.id),
    );
    expect(LEVEL_12_CONTENT[0].id).toBe('NV-L12-001');
    expect(LEVEL_12_CONTENT[39].id).toBe('NV-L12-040');
    for (const lesson of LEVEL_12_CONTENT) {
      expect(lesson.status).toBe('published');
      expect(lesson.level).toBe(12);
    }
  });

  it('keeps metadata identical to the canonical curriculum index', () => {
    for (const lesson of LEVEL_12_CONTENT) {
      const record = LEVEL_12_LESSONS.find((item) => item.id === lesson.id);
      expect(record).toBeDefined();
      expect(lesson.title).toBe(record?.title);
      expect(lesson.summary).toBe(record?.summary);
      expect(lesson.level).toBe(record?.level);
      expect(lesson.levelId).toBe(record?.levelId);
      expect(lesson.levelName).toBe(record?.levelName);
      expect(lesson.domainIds).toEqual(record?.domainIds);
      expect(lesson.difficulty).toBe(record?.difficulty);
      expect(lesson.learningObjectives).toEqual(record?.learningObjectives);
    }
  });

  it('gives every section a tied-in scenario, English first, Arabic underneath', () => {
    let sections = 0;
    let totalWords = 0;
    for (const lesson of LEVEL_12_CONTENT) {
      expect(lesson.subtitle.trim().length).toBeGreaterThan(10);
      expect(lesson.subtitleAr ?? '').toMatch(ARABIC);
      expect(lesson.sections).toHaveLength(4);
      const enWords = lesson.sections.reduce(
        (total, section) => total + section.bodyEn.split(/\s+/).filter(Boolean).length,
        0,
      );
      totalWords += enWords;
      // Phase 6 floor: no lesson under 350 English words.
      expect(enWords).toBeGreaterThanOrEqual(350);
      for (const section of lesson.sections) {
        sections += 1;
        expect(section.title.trim().length).toBeGreaterThan(3);
        expect(section.titleAr ?? '').toMatch(ARABIC);
        expect(section.bodyEn.trim().length).toBeGreaterThan(300);
        expect(section.bodyAr.trim().length).toBeGreaterThan(200);
        expect(section.bodyAr).toMatch(ARABIC);
        expect(section.bodyAr.length / section.bodyEn.length).toBeGreaterThan(0.5);
        expect(section.keyPoints.length).toBeGreaterThanOrEqual(3);
        expect(section.keyPointsAr?.length).toBe(section.keyPoints.length);
        for (const point of section.keyPointsAr ?? []) {
          expect(point).toMatch(ARABIC);
        }
        // Genuine scenario in every section, not cue stuffing: the
        // explicit practice marker in both languages plus the
        // concrete-practice cue.
        expect(section.bodyEn).toContain('In practice,');
        expect(section.bodyAr).toContain('في الممارسة');
        expect(section.bodyEn).toMatch(SCENARIO);
        expect(section.bodyEn).not.toMatch(/TODO|lorem|placeholder|coming soon/i);
        expect(section.bodyAr).not.toMatch(/TODO|lorem|placeholder/i);
        expect(section.draft).toBeFalsy();
      }
    }
    expect(sections).toBe(160);
    // Average depth at Phase 6 parity: at least 400 English
    // words per lesson.
    expect(totalWords / LEVEL_12_CONTENT.length).toBeGreaterThanOrEqual(400);
  });

  it('cites standards honestly as aligned to, not certified by', () => {
    for (const lesson of LEVEL_12_CONTENT) {
      expect(lesson.references?.length).toBeGreaterThan(0);
      for (const reference of lesson.references ?? []) {
        expect(reference).toMatch(/aligned to, not certified by/);
      }
    }
  });

  it('gives every lesson 12 questions with deepened bilingual rationales and Arabic options', () => {
    expect(LEVEL_12_QUIZZES).toHaveLength(40);
    let questions = 0;
    for (const lesson of LEVEL_12_CONTENT) {
      const quiz = LEVEL_12_QUIZZES.find((set) => set.id === lesson.quizSetId);
      expect(quiz).toBeDefined();
      expect(quiz?.id).toBe(`quiz-${lesson.id}`);
      expect(quiz?.questions).toHaveLength(12);
      for (const question of quiz?.questions ?? []) {
        questions += 1;
        expect(question.options).toHaveLength(4);
        expect(new Set(question.options.map((option) => option.trim())).size).toBe(4);
        expect(question.correctIndex).toBeGreaterThanOrEqual(0);
        expect(question.correctIndex).toBeLessThan(4);
        expect(question.question.trim().length).toBeGreaterThanOrEqual(10);
        expect(question.questionAr ?? '').toMatch(ARABIC);
        // Phase 6 rationale floors: every English rationale over
        // 60 characters, every Arabic rationale over 40.
        expect(question.explanation.trim().length).toBeGreaterThan(60);
        expect(question.explanationAr ?? '').toMatch(ARABIC);
        expect((question.explanationAr ?? '').trim().length).toBeGreaterThan(40);
        expect(question.optionsAr).toHaveLength(4);
        expect(new Set(question.optionsAr?.map((option) => option.trim())).size).toBe(4);
        question.optionsAr?.forEach((optionAr, index) => {
          expect(optionAr.trim().length).toBeGreaterThan(0);
          if (!ARABIC.test(optionAr)) {
            // Units and abbreviations are carried over unchanged
            // in the Arabic options.
            expect(optionAr).toBe(question.options[index]);
          }
        });
      }
    }
    expect(questions).toBe(480);
  });

  it('has no duplicate lesson ids, question ids or question stems', () => {
    const lessonIds = LEVEL_12_CONTENT.map((lesson) => lesson.id);
    expect(new Set(lessonIds).size).toBe(lessonIds.length);
    const allQuestions = LEVEL_12_QUIZZES.flatMap((quiz) => quiz.questions);
    expect(allQuestions).toHaveLength(480);
    expect(new Set(allQuestions.map((question) => question.id)).size).toBe(480);
    const stems = allQuestions.map((question) => question.question.trim().toLowerCase());
    expect(new Set(stems).size).toBe(stems.length);
    const positions = new Set(allQuestions.map((question) => question.correctIndex));
    expect(positions.size).toBe(4);
  });

  it('contains no paywall, premium or clinical-approval claims', () => {
    const text = JSON.stringify({
      content: LEVEL_12_CONTENT,
      quizzes: LEVEL_12_QUIZZES,
    }).toLowerCase();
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
