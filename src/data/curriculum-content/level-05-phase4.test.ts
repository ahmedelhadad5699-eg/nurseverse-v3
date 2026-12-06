// NurseVerse V3 — Phase 4 certification for Level 05 (NV-L05-001..044)
// against the Level 1 Phase 1 / Level 2 Phase 2 / Level 3 Phase 3 standard.
//
// Before Phase 4, Level 5 already had 44 full bilingual lessons with
// 12-question banks (528 questions) and Arabic answer options for every
// question, but only 41 of 44 lessons worked through bedside scenarios in
// at least three sections (NV-L05-022/024/030 had two), average depth was
// 326 English words per lesson with 41 of 44 lessons under the 350-word
// parity floor, and the 40 shortest rationales ran 30–44 English
// characters. Phase 4 added one tied-in bedside scenario (English first,
// Arabic underneath) to every lesson — into a non-scenario section where
// one existed — and deepened those 40 rationales in English and Arabic.
// After: scenarios in >=3 sections 44/44, 361–439 English words per
// lesson (avg 401), shortest rationale 45 English characters. No question
// stem, option or correct answer was changed. Council cross-review:
// Gemini reviewed the ten highest-risk new scenarios (aspiration, heat
// therapy, sutures, IV infiltration, fluids, oxygen, suctioning, chest
// drain, tracheostomy, enema) plus four rationale additions — no errors.
// Groq reviewed eight more scenarios before hitting its rate limit and
// Cohere the remaining four; accepted fixes were clarifying that the
// isolation scenario involves a resistant organism (not a routine urine
// infection), the Arabic scenario label, and one Arabic noun. Content is
// educational and has not had human clinical review; no approval is
// claimed. Authored sources are gen/content/l05-*.mjs; level-05.ts and
// quizzes-level-05.ts are generated from them by gen/build.mjs.
import { describe, expect, it } from '@jest/globals';
import { LEVEL_05_CONTENT } from './level-05';
import { LEVEL_05_QUIZZES } from './quizzes-level-05';
import { LEVEL_05_LESSONS } from '../curriculum/level-05';

const ARABIC = /[\u0600-\u06FF]/;
// Same scenario cue as the Level 1/2/3 pilot tests: the body puts the learner
// in a concrete practice moment rather than only defining terms.
const SCENARIO = /\b(patient|nurse|ward|shift|bedside|handover|you|your)\b/i;

describe('Level 05 Phase 4 standard (44 lessons, Level 1/2/3 parity)', () => {
  it('covers exactly NV-L05-001..044, in index order, all published', () => {
    expect(LEVEL_05_LESSONS).toHaveLength(44);
    expect(LEVEL_05_CONTENT.map((lesson) => lesson.id)).toEqual(
      LEVEL_05_LESSONS.map((record) => record.id),
    );
    expect(LEVEL_05_CONTENT[0].id).toBe('NV-L05-001');
    expect(LEVEL_05_CONTENT[43].id).toBe('NV-L05-044');
    for (const lesson of LEVEL_05_CONTENT) {
      expect(lesson.status).toBe('published');
      expect(lesson.level).toBe(5);
    }
  });

  it('keeps metadata identical to the canonical curriculum index', () => {
    for (const lesson of LEVEL_05_CONTENT) {
      const record = LEVEL_05_LESSONS.find((item) => item.id === lesson.id);
      expect(record).toBeDefined();
      expect(lesson.title).toBe(record?.title);
      expect(lesson.summary).toBe(record?.summary);
      expect(lesson.domainIds).toEqual(record?.domainIds);
      expect(lesson.difficulty).toBe(record?.difficulty);
      expect(lesson.learningObjectives).toEqual(record?.learningObjectives);
    }
  });

  it('gives every lesson a hook and four full bilingual sections', () => {
    for (const lesson of LEVEL_05_CONTENT) {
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
      // Worked bedside scenarios, not definitions only (Phase 4 deepening).
      const scenarioSections = lesson.sections.filter((section) =>
        SCENARIO.test(section.bodyEn),
      );
      expect(scenarioSections.length).toBeGreaterThanOrEqual(3);
    }
  });

  it('cites standards honestly as aligned to, not certified by', () => {
    for (const lesson of LEVEL_05_CONTENT) {
      expect(lesson.references?.length).toBeGreaterThan(0);
      for (const reference of lesson.references ?? []) {
        expect(reference).toMatch(/aligned to, not certified by/);
      }
    }
  });

  it('gives every lesson a 12-question NCLEX-style bank with Arabic options', () => {
    expect(LEVEL_05_QUIZZES).toHaveLength(44);
    for (const lesson of LEVEL_05_CONTENT) {
      const quiz = LEVEL_05_QUIZZES.find((set) => set.id === lesson.quizSetId);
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
        // Level 3 rationale floor (EN > 60, AR > 40). Phase 4 deepened
        // the 40 shortest; Phase 5 (2026-12-06) found 162 English and 90
        // Arabic rationales still at or below the floor and deepened all
        // 175 affected questions in gen/content/l05-*.mjs, then
        // regenerated quizzes-level-05.ts. No stem, option or correct
        // answer changed.
        expect(question.explanation.trim().length).toBeGreaterThan(60);
        expect(question.explanationAr ?? '').toMatch(ARABIC);
        expect((question.explanationAr ?? '').trim().length).toBeGreaterThan(40);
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
    const lessonIds = LEVEL_05_CONTENT.map((lesson) => lesson.id);
    expect(new Set(lessonIds).size).toBe(lessonIds.length);
    const questions = LEVEL_05_QUIZZES.flatMap((quiz) => quiz.questions);
    expect(questions).toHaveLength(528);
    expect(new Set(questions.map((question) => question.id)).size).toBe(528);
    const stems = questions.map((question) => question.question.trim().toLowerCase());
    expect(new Set(stems).size).toBe(stems.length);
    const positions = new Set(questions.map((question) => question.correctIndex));
    expect(positions.size).toBe(4);
  });

  it('contains no paywall, premium or clinical-approval claims', () => {
    const text = JSON.stringify({ LEVEL_05_CONTENT, LEVEL_05_QUIZZES }).toLowerCase();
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
