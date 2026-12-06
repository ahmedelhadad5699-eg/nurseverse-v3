// NurseVerse V3 — Phase 7 certification for Levels 17 and 18
// (NV-L17-001..036 Evidence-Based Practice, Research & Informatics;
// NV-L18-001..036 Advanced, Global & Professional Nursing Practice)
// against the Phase 6 parity standard: a genuine tied-in
// clinical/practice scenario in EVERY section (English first, Arabic
// underneath), depth averaging at least 400 English words per lesson
// with no lesson under 350, and every question rationale longer than
// 60 characters in English and 40 in Arabic, with Arabic options for
// all questions.
//
// Before Phase 7 (audit 2026-12-06): Level 17 had 36 lessons, 144
// sections, only 83 scenario sections by the cue below, average depth
// 298.7 English words per lesson (min 219), 432 questions, no English
// rationale of 60 characters or fewer (min 68) and no Arabic rationale
// of 40 or fewer (min 46); Arabic options were already complete.
// Level 18 had 36 lessons, 144 sections, 108 scenario sections,
// average depth 274.6 words (min 239), 432 questions, 1 English
// rationale of 60 characters or fewer (q-L18-036-06, 58 chars), no
// Arabic rationale of 40 or fewer (min 45); Arabic options complete.
//
// Phase 7 appended a genuine tied-in scenario (English first, Arabic
// underneath) to EVERY section body of both levels (288 sections) and
// deepened that one rationale in English and Arabic, append-only.
// After Phase 7: scenario sections 144/144 in both levels, average
// depth 493.6 words (min 405) in Level 17 and 471.5 (min 430) in
// Level 18, rationale minima 68 EN / 46 AR in Level 17 and 61 EN /
// 45 AR in Level 18. New scenarios carry no digits, statistics,
// doses, thresholds or invented references.
//
// No question stem (English or Arabic), option (English or Arabic)
// or correct answer was changed in either level: verified mechanically
// by SHA-256 hash of stem, options and correctIndex against the
// pre-Phase-7 snapshot for all 864 questions (0 diffs).
//
// Council process (free helpers only): Gemini drafted 168 scenarios
// before hitting its free-tier quota (HTTP 429; not retried, drafting
// reassigned), Cohere drafted the remaining 120 in small batches, and
// Groq returned empty responses and was not used. The Phase 7 author
// read every draft in English and Arabic and corrected defects before
// applying, including an unsafe sedation scenario that gave analgesia
// instead of escalating (NV-L18-025), a PICO question formulated
// before escalating a deteriorating patient (NV-L17-035), a nurse
// initiating metformin outside scope (NV-L17-009), an invented
// improvement statistic, digit-bearing measurements and thresholds,
// a slow-the-infusion response to fluid overload, cold-compress
// prioritisation over assessment, guarantee-style wording, and many
// Arabic mistranslations and corrupted characters. Second-model
// review of the 132 highest-risk scenarios (research ethics,
// informatics safety, prescribing, airway, infection control, sepsis,
// acute abdomen and shock, stroke, postoperative care, wound and
// catheter care, deterioration, chest pain, breathlessness, disaster
// and genomics): Cohere cleared 72/72 Gemini-drafted scenarios and,
// in a disclosed same-provider second pass, 60/60 of its own drafts;
// NVIDIA Nemotron cleared 19 further scenarios with no flags before
// its replies truncated and were not retried into the content. No
// cross-review flags were raised, so none were accepted or rejected.
// These are machine reviews, not clinical approval. Content is
// educational, machine/council-reviewed only, has NOT had human
// clinical review, and is not clinically approved; no approval is
// claimed anywhere and no references were invented.
import { describe, expect, it } from '@jest/globals';
import { LEVEL_17_CONTENT, LEVEL_17_QUIZZES } from './level-17';
import { LEVEL_18_CONTENT, LEVEL_18_QUIZZES } from './level-18';
import { LEVEL_17_LESSONS } from '../curriculum/level-17';
import { LEVEL_18_LESSONS } from '../curriculum/level-18';
import type { CurriculumLesson, Lesson, QuizSet } from '../types';

const ARABIC = /[\u0600-\u06FF]/;
// Same scenario cue as the Phase 5/6 tests: the body puts the learner
// in a concrete practice moment rather than only defining terms.
const SCENARIO_CUE = /\b(patient|nurse|ward|shift|bedside|handover|you|your)\b/i;

interface LevelCase {
  level: number;
  content: Lesson[];
  quizzes: QuizSet[];
  index: CurriculumLesson[];
  firstId: string;
  lastId: string;
}

const LEVELS: LevelCase[] = [
  {
    level: 17,
    content: LEVEL_17_CONTENT,
    quizzes: LEVEL_17_QUIZZES,
    index: LEVEL_17_LESSONS,
    firstId: 'NV-L17-001',
    lastId: 'NV-L17-036',
  },
  {
    level: 18,
    content: LEVEL_18_CONTENT,
    quizzes: LEVEL_18_QUIZZES,
    index: LEVEL_18_LESSONS,
    firstId: 'NV-L18-001',
    lastId: 'NV-L18-036',
  },
];

for (const { level, content, quizzes, index, firstId, lastId } of LEVELS) {
  describe(`Level ${level} Phase 7 standard (36 lessons)`, () => {
    it(`covers exactly ${firstId}..${lastId}, in index order, all published`, () => {
      expect(index).toHaveLength(36);
      expect(content.map((lesson) => lesson.id)).toEqual(
        index.map((record) => record.id),
      );
      expect(content[0].id).toBe(firstId);
      expect(content[35].id).toBe(lastId);
      for (const lesson of content) {
        expect(lesson.status).toBe('published');
        expect(lesson.level).toBe(level);
      }
    });

    it('keeps metadata identical to the canonical curriculum index', () => {
      for (const lesson of content) {
        const record = index.find((item) => item.id === lesson.id);
        expect(record).toBeDefined();
        expect(lesson.title).toBe(record?.title);
        expect(lesson.summary).toBe(record?.summary);
        expect(lesson.domainIds).toEqual(record?.domainIds);
        expect(lesson.difficulty).toBe(record?.difficulty);
        expect(lesson.learningObjectives).toEqual(record?.learningObjectives);
      }
    });

    it('puts a tied-in scenario in every one of the 144 sections', () => {
      let sections = 0;
      let totalWords = 0;
      for (const lesson of content) {
        expect(lesson.sections).toHaveLength(4);
        const enWords = lesson.sections.reduce(
          (total, section) => total + section.bodyEn.trim().split(/\s+/).length,
          0,
        );
        totalWords += enWords;
        // Phase 7 floor (measured mins 405 / 430; pre-Phase-7 mins
        // 219 / 239).
        expect(enWords).toBeGreaterThanOrEqual(350);
        for (const section of lesson.sections) {
          sections += 1;
          expect(section.title.trim().length).toBeGreaterThan(3);
          expect(section.titleAr ?? '').toMatch(ARABIC);
          // English first, with a concrete practice scenario for
          // this section's content.
          expect(section.bodyEn).toMatch(SCENARIO_CUE);
          // Arabic underneath, carrying the same scenario.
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
      expect(sections).toBe(144);
      // Phase 7 depth (measured averages 493.6 / 471.5; pre-Phase-7
      // 298.7 / 274.6).
      expect(totalWords / content.length).toBeGreaterThanOrEqual(400);
    });

    it('cites standards honestly as aligned to, not certified by', () => {
      for (const lesson of content) {
        expect(lesson.references?.length).toBeGreaterThan(0);
        for (const reference of lesson.references ?? []) {
          expect(reference).toMatch(/aligned to, not certified by/);
        }
      }
    });

    it('gives every lesson 12 questions with deep bilingual rationales and Arabic options', () => {
      expect(quizzes).toHaveLength(36);
      let questions = 0;
      for (const lesson of content) {
        const quiz = quizzes.find((set) => set.id === lesson.quizSetId);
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
          // Phase 7 rationale floors: every English rationale over
          // 60 chars and every Arabic rationale over 40 (measured
          // minima 68 / 46 in Level 17 and 61 / 45 in Level 18).
          expect(question.explanation.trim().length).toBeGreaterThan(60);
          expect(question.explanationAr ?? '').toMatch(ARABIC);
          expect((question.explanationAr ?? '').trim().length).toBeGreaterThan(40);
          expect(question.optionsAr).toHaveLength(4);
          question.optionsAr?.forEach((optionAr, optionIndex) => {
            expect(optionAr.trim().length).toBeGreaterThan(0);
            if (!ARABIC.test(optionAr)) {
              // Units and abbreviations are carried over unchanged
              // in the Arabic options.
              expect(optionAr).toBe(question.options[optionIndex]);
            }
          });
        }
      }
      expect(questions).toBe(432);
    });

    it('has no duplicate lesson ids, question ids or question stems', () => {
      const lessonIds = content.map((lesson) => lesson.id);
      expect(new Set(lessonIds).size).toBe(lessonIds.length);
      const allQuestions = quizzes.flatMap((quiz) => quiz.questions);
      expect(allQuestions).toHaveLength(432);
      expect(new Set(allQuestions.map((question) => question.id)).size).toBe(432);
      const stems = allQuestions.map((question) =>
        question.question.trim().toLowerCase(),
      );
      expect(new Set(stems).size).toBe(stems.length);
      const positions = new Set(
        allQuestions.map((question) => question.correctIndex),
      );
      expect(positions.size).toBe(4);
    });

    it('contains no paywall, premium or clinical-approval claims', () => {
      const text = JSON.stringify({ content, quizzes }).toLowerCase();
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
}
