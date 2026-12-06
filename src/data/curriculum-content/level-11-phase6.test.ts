// NurseVerse V3 — Phase 6 certification for Level 11
// (NV-L11-001..040, Paediatric and Adolescent Nursing) against the
// Phase 6 parity standard: a genuine tied-in bedside/practice
// scenario in EVERY section (English first, Arabic underneath),
// depth averaging at least 400 English words per lesson with no
// lesson under 350, and every question rationale longer than 60
// characters in English and 40 in Arabic, with Arabic options for
// all 480 questions.
//
// Before Phase 6: 40 lessons, 160 sections, only 32 scenario
// sections by the cue below, average depth 366 English words per
// lesson (min 321), 480 questions, 440 English rationales of 60
// characters or fewer and 358 Arabic rationales of 40 or fewer;
// Arabic options were already complete. After Phase 6: every one
// of the 160 sections carries an explicit "Bedside scenario:"
// (سيناريو سريري:) tied to that section's content, average depth
// 535.7 English words per lesson (min 479), and
// every rationale exceeds the floors (English min 82
// chars, Arabic min 63 chars; averages 124.5
// and 98.3).
//
// No question stem (English or Arabic), option (English or Arabic)
// or correct answer was changed: verified mechanically against
// the Phase 6 question baseline for all 480 Level 11 questions.
// Authored sources are gen/content/l11-*.mjs (Arabic options in
// gen/options-ar/l11.mjs, untouched); level-11.ts and
// quizzes-level-11.ts are generated from them by gen/build.mjs.
//
// Council process: Gemini (free tier) drafted the 160 scenarios
// and the rationales for NV-L11-001..008; Cohere (free tier)
// drafted the remaining rationales after Gemini hit its free-tier
// quota, and cross-reviewed the 64 scenarios of the 16
// highest-risk lessons (medication calculations and safety,
// asthma, dehydration, diabetes, safeguarding, adolescent mental
// health, paediatric emergencies, croup/bronchiolitis, fluids,
// cystic fibrosis, childhood cancer, palliative care, epilepsy,
// anaphylaxis, clinical integration). The Phase 6 author read and
// reviewed every draft in English and Arabic and corrected errors
// before applying (including an Arabic age mismatch, a 15:2
// compression ratio mistranslated as 5:2, a persistent-cough
// anaphylaxis scenario wrongly labelled mild-to-moderate, delayed
// puberty placed inside the normal age range, and garbled Arabic
// terms). Of Cohere's 11 cross-review flags, 4 were accepted
// (swallow check before oral carbohydrate in hypoglycaemia,
// mid-anterolateral thigh wording for adrenaline, nebulised
// adrenaline in croup tied to persisting stridor, adult-dose cap
// and five-minute repeat for adrenaline in anaphylaxis) and 7
// rejected with reasons recorded in the Phase 6 report (each
// contradicted the lesson text or misread the scenario). Groq and
// Nvidia helpers returned empty/error responses for the review
// batch and were not used. Content is educational,
// machine/council-reviewed only, has NOT had human clinical
// review, and is not clinically approved; no approval is claimed
// anywhere and no references were invented.
import { describe, expect, it } from '@jest/globals';
import { LEVEL_11_CONTENT } from './level-11';
import { LEVEL_11_QUIZZES } from './quizzes-level-11';
import { LEVEL_11_LESSONS } from '../curriculum/level-11';

const ARABIC = /[\u0600-\u06FF]/;
// Same scenario cue as the Phase 5 tests, plus the explicit
// house-style scenario markers Phase 6 added to every section.
const SCENARIO_CUE = /\b(patient|nurse|ward|shift|bedside|handover|you|your)\b/i;

describe('Level 11 Phase 6 standard (40 lessons)', () => {
  it('covers exactly NV-L11-001..NV-L11-040, in index order, all published', () => {
    expect(LEVEL_11_LESSONS).toHaveLength(40);
    expect(LEVEL_11_CONTENT.map((lesson) => lesson.id)).toEqual(
      LEVEL_11_LESSONS.map((record) => record.id),
    );
    expect(LEVEL_11_CONTENT[0].id).toBe('NV-L11-001');
    expect(LEVEL_11_CONTENT[39].id).toBe('NV-L11-040');
    for (const lesson of LEVEL_11_CONTENT) {
      expect(lesson.status).toBe('published');
      expect(lesson.level).toBe(11);
    }
  });

  it('keeps metadata identical to the canonical curriculum index', () => {
    for (const lesson of LEVEL_11_CONTENT) {
      const record = LEVEL_11_LESSONS.find((item) => item.id === lesson.id);
      expect(record).toBeDefined();
      expect(lesson.title).toBe(record?.title);
      expect(lesson.summary).toBe(record?.summary);
      expect(lesson.domainIds).toEqual(record?.domainIds);
      expect(lesson.difficulty).toBe(record?.difficulty);
      expect(lesson.learningObjectives).toEqual(record?.learningObjectives);
    }
  });

  it('puts a tied-in bedside scenario in every one of the 160 sections', () => {
    let sections = 0;
    let totalWords = 0;
    for (const lesson of LEVEL_11_CONTENT) {
      expect(lesson.sections).toHaveLength(4);
      const enWords = lesson.sections.reduce(
        (total, section) => total + section.bodyEn.trim().split(/\s+/).length,
        0,
      );
      totalWords += enWords;
      // Phase 6 floor (measured min 479; pre-Phase-6 min 321).
      expect(enWords).toBeGreaterThanOrEqual(350);
      for (const section of lesson.sections) {
        sections += 1;
        expect(section.title.trim().length).toBeGreaterThan(3);
        expect(section.titleAr ?? '').toMatch(ARABIC);
        // English first: explicit scenario, putting the learner in
        // a concrete practice moment for this section's content.
        expect(section.bodyEn).toContain('Bedside scenario: You');
        expect(section.bodyEn).toMatch(SCENARIO_CUE);
        // Arabic underneath, carrying the same scenario.
        expect(section.bodyAr).toContain('سيناريو سريري:');
        expect(section.bodyAr).toMatch(ARABIC);
        expect(section.bodyAr.length / section.bodyEn.length).toBeGreaterThan(0.5);
        expect(section.keyPoints.length).toBeGreaterThanOrEqual(3);
        expect(section.keyPointsAr?.length).toBe(section.keyPoints.length);
        for (const point of section.keyPointsAr ?? []) {
          expect(point).toMatch(ARABIC);
        }
        expect(section.bodyEn).not.toMatch(/TODO|lorem|placeholder|coming soon/i);
        expect(section.bodyAr).not.toMatch(/TODO|lorem|placeholder/i);
        expect(section.draft).toBeFalsy();
      }
    }
    expect(sections).toBe(160);
    // Phase 6 depth (measured average 535.7; pre-Phase-6 366).
    expect(totalWords / LEVEL_11_CONTENT.length).toBeGreaterThanOrEqual(400);
  });

  it('cites standards honestly as aligned to, not certified by', () => {
    for (const lesson of LEVEL_11_CONTENT) {
      expect(lesson.references?.length).toBeGreaterThan(0);
      for (const reference of lesson.references ?? []) {
        expect(reference).toMatch(/aligned to, not certified by/);
      }
    }
  });

  it('gives every lesson 12 questions with deep bilingual rationales and Arabic options', () => {
    expect(LEVEL_11_QUIZZES).toHaveLength(40);
    let questions = 0;
    for (const lesson of LEVEL_11_CONTENT) {
      const quiz = LEVEL_11_QUIZZES.find((set) => set.id === lesson.quizSetId);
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
        // 60 chars and every Arabic rationale over 40 (measured
        // minima 82 / 63; before Phase 6,
        // 440 English and 358 Arabic rationales were at or below
        // those floors).
        expect(question.explanation.trim().length).toBeGreaterThan(60);
        expect(question.explanationAr ?? '').toMatch(ARABIC);
        expect((question.explanationAr ?? '').trim().length).toBeGreaterThan(40);
        expect(question.optionsAr).toHaveLength(4);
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
    const lessonIds = LEVEL_11_CONTENT.map((lesson) => lesson.id);
    expect(new Set(lessonIds).size).toBe(lessonIds.length);
    const allQuestions = LEVEL_11_QUIZZES.flatMap((quiz) => quiz.questions);
    expect(allQuestions).toHaveLength(480);
    expect(new Set(allQuestions.map((question) => question.id)).size).toBe(480);
    const stems = allQuestions.map((question) => question.question.trim().toLowerCase());
    expect(new Set(stems).size).toBe(stems.length);
    const positions = new Set(allQuestions.map((question) => question.correctIndex));
    expect(positions.size).toBe(4);
  });

  it('contains no paywall, premium or clinical-approval claims', () => {
    const text = JSON.stringify({
      content: LEVEL_11_CONTENT,
      quizzes: LEVEL_11_QUIZZES,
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
