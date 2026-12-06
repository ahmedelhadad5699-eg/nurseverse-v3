// NurseVerse V3 — Phase 6 certification for Level 13 (NV-L13-001..040,
// Community, Public Health & Population Nursing).
//
// Before Phase 6 (audit 2026-12-06): 40 lessons, 160 sections, only 71
// scenario sections by the cue below, English depth averaging 247 words
// per lesson (min 213, max 303), 480 questions, 1 English rationale
// <= 60 characters, 0 Arabic rationales <= 40, Arabic options complete.
// Phase 6 appended a genuine tied-in practice/community scenario
// (English first, Arabic underneath) to EVERY section body and deepened
// that one rationale (q-L13-040-07, EN and AR): scenario sections
// 71 -> 160 of 160, average English words 247 -> 431 (min 213 -> 391,
// max 303 -> 498), rationales now EN min 74 / AR min 48 characters.
// No question stem (EN/AR), option (EN/AR) or correctIndex changed —
// verified identical to the L13 subset (480) of the Phase 6 question
// baseline. New scenarios carry no digits, statistics, doses, thresholds
// or invented references.
//
// Council drafting/review (free helpers only): Gemini drafted the 160
// scenarios in batches and proofread/retranslated the Arabic; Groq
// expansion attempts for the thinnest lessons returned empty/HTTP 429
// and were not retried into the content (those sections were expanded
// in adjudication instead). Second-model review of 24 high-risk
// scenarios (outbreak, safeguarding, immunisation, environmental
// hazards, overdose, suicide risk, maternal danger signs, chest pain):
// NVIDIA Nemotron cleared its 12, Cohere cleared its 12, Groq cleared a
// 6-scenario subset — no flags. Adjudication before that review fixed
// two unsafe action orders in drafts (chest-pain paperwork before
// emergency escalation, NV-L13-015; environmental inspection before
// assessing severe breathlessness, NV-L13-019), plus epidemic-curve and
// case-definition wording, reassurance after danger signs, missing
// means-removal in suicide-risk and interaction-check in traditional
// remedies, and Arabic terminology/corrupted-character defects.
// Content is educational, machine/council-reviewed only, and has NOT
// had human clinical review; no approval is claimed.
import { describe, expect, it } from '@jest/globals';
import { LEVEL_13_CONTENT, LEVEL_13_QUIZZES } from './level-13';
import { LEVEL_13_LESSONS } from '../curriculum/level-13';

const ARABIC = /[\u0600-\u06FF]/;
// Same scenario cue as the earlier phase tests: the body puts the
// learner in a concrete practice moment rather than only defining terms.
const SCENARIO = /\b(patient|nurse|ward|shift|bedside|handover|you|your)\b/i;

describe('Level 13 Phase 6 standard (40 lessons, content parity)', () => {
  it('covers exactly NV-L13-001..040, in index order, all published', () => {
    expect(LEVEL_13_LESSONS).toHaveLength(40);
    expect(LEVEL_13_CONTENT.map((lesson) => lesson.id)).toEqual(
      LEVEL_13_LESSONS.map((record) => record.id),
    );
    expect(LEVEL_13_CONTENT[0].id).toBe('NV-L13-001');
    expect(LEVEL_13_CONTENT[39].id).toBe('NV-L13-040');
    for (const lesson of LEVEL_13_CONTENT) {
      expect(lesson.status).toBe('published');
      expect(lesson.level).toBe(13);
    }
  });

  it('keeps metadata identical to the canonical curriculum index', () => {
    for (const lesson of LEVEL_13_CONTENT) {
      const record = LEVEL_13_LESSONS.find((item) => item.id === lesson.id);
      expect(record).toBeDefined();
      expect(lesson.title).toBe(record?.title);
      expect(lesson.summary).toBe(record?.summary);
      expect(lesson.domainIds).toEqual(record?.domainIds);
      expect(lesson.difficulty).toBe(record?.difficulty);
      expect(lesson.learningObjectives).toEqual(record?.learningObjectives);
    }
  });

  it('gives every section a tied-in scenario, EN first, Arabic underneath', () => {
    let sections = 0;
    let scenarioSections = 0;
    let totalEnWords = 0;
    for (const lesson of LEVEL_13_CONTENT) {
      expect(lesson.subtitle.trim().length).toBeGreaterThan(10);
      expect(lesson.subtitleAr ?? '').toMatch(ARABIC);
      expect(lesson.sections).toHaveLength(4);
      const enWords = lesson.sections.reduce(
        (total, section) => total + section.bodyEn.trim().split(/\s+/).length,
        0,
      );
      totalEnWords += enWords;
      // Phase 6 depth floors (pre-Phase-6 minimum was 213, average 247).
      expect(enWords).toBeGreaterThanOrEqual(350);
      for (const section of lesson.sections) {
        sections += 1;
        if (SCENARIO.test(section.bodyEn)) scenarioSections += 1;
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
    }
    expect(sections).toBe(160);
    // Every section, not a sample: 160 of 160 (was 71).
    expect(scenarioSections).toBe(160);
    expect(totalEnWords / LEVEL_13_CONTENT.length).toBeGreaterThanOrEqual(400);
  });

  it('cites standards honestly as aligned to, not certified by', () => {
    for (const lesson of LEVEL_13_CONTENT) {
      expect(lesson.references?.length).toBeGreaterThan(0);
      for (const reference of lesson.references ?? []) {
        expect(reference).toMatch(/aligned to, not certified by/);
      }
    }
  });

  it('gives every lesson a 12-question bank, Arabic options, deep rationales', () => {
    expect(LEVEL_13_QUIZZES).toHaveLength(40);
    for (const lesson of LEVEL_13_CONTENT) {
      const quiz = LEVEL_13_QUIZZES.find((set) => set.id === lesson.quizSetId);
      expect(quiz).toBeDefined();
      expect(quiz?.id).toBe(`quiz-${lesson.id}`);
      expect(quiz?.questions).toHaveLength(12);
      for (const question of quiz?.questions ?? []) {
        expect(question.options).toHaveLength(4);
        expect(new Set(question.options.map((option) => option.trim())).size).toBe(4);
        expect(question.correctIndex).toBeGreaterThanOrEqual(0);
        expect(question.correctIndex).toBeLessThan(4);
        expect(question.question.trim().length).toBeGreaterThan(10);
        expect(question.questionAr ?? '').toMatch(ARABIC);
        // Rationale floors: EN > 60, AR > 40 characters, no exceptions.
        expect(question.explanation.trim().length).toBeGreaterThan(60);
        expect(question.explanationAr ?? '').toMatch(ARABIC);
        expect((question.explanationAr ?? '').trim().length).toBeGreaterThan(40);
        expect(question.optionsAr).toHaveLength(4);
        question.optionsAr?.forEach((optionAr, index) => {
          expect(optionAr.trim().length).toBeGreaterThan(0);
          if (!ARABIC.test(optionAr)) {
            // Purely numeric options and short abbreviations may stay.
            expect(question.options[index]).toMatch(/^[\d\s.,/%+-]+$|^[A-Z]{1,4}$/);
          }
        });
      }
    }
  });

  it('has no duplicate lesson ids, question ids or question stems', () => {
    const lessonIds = LEVEL_13_CONTENT.map((lesson) => lesson.id);
    expect(new Set(lessonIds).size).toBe(lessonIds.length);
    const questions = LEVEL_13_QUIZZES.flatMap((quiz) => quiz.questions);
    expect(questions).toHaveLength(480);
    expect(new Set(questions.map((question) => question.id)).size).toBe(480);
    const stems = questions.map((question) => question.question.trim().toLowerCase());
    expect(new Set(stems).size).toBe(stems.length);
    const positions = new Set(questions.map((question) => question.correctIndex));
    expect(positions.size).toBe(4);
  });

  it('contains no paywall, premium or clinical-approval claims', () => {
    const text = JSON.stringify({ LEVEL_13_CONTENT, LEVEL_13_QUIZZES }).toLowerCase();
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
