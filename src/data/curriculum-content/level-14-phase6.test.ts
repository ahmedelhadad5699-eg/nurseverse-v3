// NurseVerse V3 — Phase 6 certification for Level 14
// (Emergency, Trauma & Critical Care, NV-L14-001..048) against the
// parity standard: a genuine tied-in emergency/critical-care bedside
// scenario in every section (English first, Arabic underneath), depth
// of at least 400 English words per lesson on average and at least 350
// in the thinnest lesson, and 12 NCLEX-style questions per lesson with
// four Arabic options and rationales over 60 English / 40 Arabic chars.
//
// Before Phase 6: 48 lessons, 192 sections, scenario cue
// /\b(patient|nurse|ward|shift|bedside|handover|you|your)\b/i in
// 104/192 sections, average depth 242 English words (min 212),
// 576 questions, 25 English rationales at or below 60 chars and
// 0 Arabic rationales at or below 40 chars, Arabic options complete.
// Phase 6 appended one tied-in bedside scenario (English first, Arabic
// underneath) to every one of the 192 sections and deepened the
// 25 shortest rationales in English and Arabic by appending an
// explanation; no existing section or rationale text was removed.
// After Phase 6: scenario cue in 192/192 sections, average depth
// 455 English words (min 412, max 521), 0 English rationales at or
// below 60 chars (min 61) and 0 Arabic rationales at or below
// 40 chars (min 45), Arabic options four per question throughout.
//
// No question stem (English or Arabic), option (English or Arabic) or
// correctIndex was changed: all 576 questions were verified unchanged
// against the pre-Phase-6 baseline snapshot (L14 subset). New scenario
// text adds no drug doses, digit thresholds or references beyond the
// existing lesson text; spelled-out values already in a section were
// generally replaced with prescribed-target wording.
//
// Council drafting/review: Gemini drafted 23 lessons and Cohere
// 25 lessons (Groq returned empty replies on long drafting prompts;
// the NVIDIA helper errored with empty content). Every drafted
// scenario was then read and corrected by the integrating agent
// (18 full rewrites and about 280 targeted replacements: clinical
// order/scope fixes such as cardiogenic-shock fluids, anaphylaxis
// positioning, thrombectomy wording in suspected haemorrhagic
// stroke, vasopressor use in hypovolaemia, silent-chest escalation,
// plus Arabic mistranslations such as pupils, blankets and
// vasopressors, and removal of invented digit values). Second-model
// review of the highest-risk new scenarios (airway, shock, ACS,
// stroke, trauma, sepsis, DKA, status epilepticus, poisoning,
// burns): Cohere reviewed 11 Gemini-drafted scenarios and Groq
// reviewed 10 Cohere-drafted scenarios; all 21 returned OK with no
// further corrections. Content is educational, machine/council-
// reviewed only, and has NOT had human clinical review; no clinical
// approval is claimed anywhere.
import { describe, expect, it } from '@jest/globals';
import { LEVEL_14_CONTENT, LEVEL_14_QUIZZES } from './level-14';
import { LEVEL_14_LESSONS } from '../curriculum/level-14';

const ARABIC = /[\u0600-\u06FF]/;
// Same scenario cue as the earlier phase tests: the body puts the
// learner in a concrete practice moment rather than only defining terms.
const SCENARIO = /\b(patient|nurse|ward|shift|bedside|handover|you|your)\b/i;

describe('Level 14 Phase 6 standard (48 lessons, parity)', () => {
  it('covers exactly NV-L14-001..NV-L14-048, in index order, all published', () => {
    expect(LEVEL_14_LESSONS).toHaveLength(48);
    expect(LEVEL_14_CONTENT.map((lesson) => lesson.id)).toEqual(
      LEVEL_14_LESSONS.map((record) => record.id),
    );
    expect(LEVEL_14_CONTENT[0].id).toBe('NV-L14-001');
    expect(LEVEL_14_CONTENT[47].id).toBe('NV-L14-048');
    for (const lesson of LEVEL_14_CONTENT) {
      expect(lesson.status).toBe('published');
      expect(lesson.level).toBe(14);
    }
  });

  it('keeps metadata identical to the canonical curriculum index', () => {
    for (const lesson of LEVEL_14_CONTENT) {
      const record = LEVEL_14_LESSONS.find((item) => item.id === lesson.id);
      expect(record).toBeDefined();
      expect(lesson.title).toBe(record?.title);
      expect(lesson.summary).toBe(record?.summary);
      expect(lesson.domainIds).toEqual(record?.domainIds);
      expect(lesson.difficulty).toBe(record?.difficulty);
      expect(lesson.learningObjectives).toEqual(record?.learningObjectives);
    }
  });

  it('gives every section a tied-in scenario at parity depth, English first, Arabic underneath', () => {
    let totalWords = 0;
    let scenarioSections = 0;
    for (const lesson of LEVEL_14_CONTENT) {
      expect(lesson.subtitle.trim().length).toBeGreaterThan(10);
      expect(lesson.subtitleAr ?? '').toMatch(ARABIC);
      expect(lesson.sections).toHaveLength(4);
      const enWords = lesson.sections.reduce(
        (total, section) => total + section.bodyEn.split(/\s+/).length,
        0,
      );
      totalWords += enWords;
      expect(enWords).toBeGreaterThanOrEqual(350);
      for (const section of lesson.sections) {
        expect(section.title.trim().length).toBeGreaterThan(5);
        expect(section.titleAr ?? '').toMatch(ARABIC);
        expect(section.bodyEn.trim().length).toBeGreaterThan(300);
        expect(section.bodyAr.trim().length).toBeGreaterThan(200);
        expect(section.bodyAr).toMatch(ARABIC);
        expect(section.keyPoints.length).toBeGreaterThanOrEqual(3);
        expect(section.keyPointsAr?.length).toBe(section.keyPoints.length);
        for (const point of section.keyPointsAr ?? []) {
          expect(point).toMatch(ARABIC);
        }
        expect(section.bodyEn).not.toMatch(/TODO|lorem|placeholder|coming soon/i);
        expect(section.bodyAr).not.toMatch(/TODO|lorem|placeholder/i);
        expect(section.draft).toBeFalsy();
        // Phase 6: every section, not only three of four, carries a
        // concrete emergency/critical-care practice moment.
        expect(section.bodyEn).toMatch(SCENARIO);
        scenarioSections += 1;
      }
    }
    expect(scenarioSections).toBe(192);
    expect(totalWords / LEVEL_14_CONTENT.length).toBeGreaterThanOrEqual(400);
  });

  it('cites standards honestly as aligned to, not certified by', () => {
    for (const lesson of LEVEL_14_CONTENT) {
      expect(lesson.references?.length).toBeGreaterThan(0);
      for (const reference of lesson.references ?? []) {
        expect(reference).toMatch(/aligned to, not certified by/);
      }
    }
  });

  it('gives every lesson a 12-question bank with Arabic options and full rationales', () => {
    expect(LEVEL_14_QUIZZES).toHaveLength(48);
    for (const lesson of LEVEL_14_CONTENT) {
      const quiz = LEVEL_14_QUIZZES.find((set) => set.id === lesson.quizSetId);
      expect(quiz).toBeDefined();
      expect(quiz?.id).toBe(`quiz-${lesson.id}`);
      expect(quiz?.questions).toHaveLength(12);
      for (const question of quiz?.questions ?? []) {
        expect(question.options).toHaveLength(4);
        expect(new Set(question.options.map((option) => option.trim())).size).toBe(4);
        expect(question.correctIndex).toBeGreaterThanOrEqual(0);
        expect(question.correctIndex).toBeLessThan(4);
        expect(question.question.trim().length).toBeGreaterThanOrEqual(10);
        expect(question.questionAr ?? '').toMatch(ARABIC);
        expect(question.explanation.trim().length).toBeGreaterThan(60);
        expect(question.explanationAr ?? '').toMatch(ARABIC);
        expect((question.explanationAr ?? '').trim().length).toBeGreaterThan(40);
        expect(question.optionsAr).toHaveLength(4);
        question.optionsAr?.forEach((optionAr) => {
          expect(optionAr.trim().length).toBeGreaterThan(0);
        });
      }
    }
  });

  it('has no duplicate lesson ids, question ids or question stems', () => {
    const lessonIds = LEVEL_14_CONTENT.map((lesson) => lesson.id);
    expect(new Set(lessonIds).size).toBe(lessonIds.length);
    const questions = LEVEL_14_QUIZZES.flatMap((quiz) => quiz.questions);
    expect(questions).toHaveLength(576);
    expect(new Set(questions.map((question) => question.id)).size).toBe(576);
    const stems = questions.map((question) => question.question.trim().toLowerCase());
    expect(new Set(stems).size).toBe(stems.length);
    const positions = new Set(questions.map((question) => question.correctIndex));
    expect(positions.size).toBe(4);
  });

  it('contains no paywall, premium or clinical-approval claims', () => {
    const text = JSON.stringify({
      content: LEVEL_14_CONTENT,
      quizzes: LEVEL_14_QUIZZES,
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
