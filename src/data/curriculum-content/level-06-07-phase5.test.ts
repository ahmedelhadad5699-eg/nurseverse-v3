// NurseVerse V3 — Phase 5 certification for Levels 06 and 07
// (NV-L06-001..042, NV-L07-001..042) against the Phase 1/2/3/4 parity
// standard (docs/REVIEW-PHASE4-2026-12-06.md): bedside scenarios in at
// least three sections per lesson (English first, Arabic underneath),
// depth around 400+ English words per lesson, 12 NCLEX-style questions
// per lesson with English/Arabic rationales and Arabic options.
//
// Before Phase 5: Level 6 had scenarios in >=3 sections in only 22/42
// lessons (108 scenario sections), average depth 311 English words
// (min 279), rationale minimum 27 English chars with 237/504 below the
// 45-char Level 3/5 floor. Level 7 had scenarios in >=3 sections in
// only 3/42 lessons (31 scenario sections), average depth 220 words
// (min 188), rationale minimum 25 chars with 110/504 below 45.
// Phase 5 added tied-in bedside scenarios (English first, Arabic
// underneath) to every non-scenario section plus top-ups on the
// thinnest lessons: 71 new scenarios in Level 6 and 150 in Level 7,
// so all 84 lessons now carry scenarios in all four sections. Depth
// after: Level 6 average 423 words (min 364), Level 7 average 432
// (min 366). The 59 shortest Level 6 rationales and 60 shortest
// Level 7 rationales were deepened in English and Arabic; shortest
// rationale was then 35 English chars in Level 6 and 39 in Level 7,
// with 178 Level 6 and 50 Level 7 English rationales still below the
// 45-char floor and 299 Level 6 Arabic rationales below 40 chars.
//
// Phase 6 (2026-12-06) closed that rationale gap to the Level 3 floor
// (English > 60 chars, Arabic > 40 chars) in the authored sources
// gen/content/l06-*.mjs and l07-*.mjs: every question below either
// floor — 402 of 504 in Level 6 (395 English <= 60, 318 Arabic
// <= 40) and 226 of 504 in Level 7 (226 English <= 60, none Arabic)
// — received one appended, question-specific sentence in English with
// its Arabic translation (mechanism, monitoring, nursing action or
// why a wrong option fails). After regeneration no rationale in
// either level is at or below the floor: Level 6 minimum 61 English
// / 41 Arabic chars (average 142/113), Level 7 minimum 61/45
// (average 109/99); the deepened rationales themselves average
// 155/124 chars in Level 6 and 147/135 in Level 7. No stem, option,
// Arabic option or correct answer changed in Phase 6 (verified
// mechanically for all 1,008 questions against the Phase 6 baseline;
// lesson files level-06.ts and level-07.ts are byte-identical to
// before the pass). One pre-existing Arabic mistranslation was
// corrected in a deepened rationale (NV-L06-001: "indication" had
// been rendered as "evidence"). Drafting was council-assisted
// (Gemini 239, Cohere 385, Groq 4 extensions; Gemini then hit its
// free daily quota and Groq its rate limit, so neither was retried),
// every extension was read on review, and 228 were corrected or
// rewritten where they were inaccurate, mistranslated or generic.
//
// No question stem, option or correct answer was changed in either
// level (verified mechanically against the pre-Phase-5 sources for
// all 1,008 questions). Two Arabic mistranslations found in lesson
// bodies/rationales were fixed and are the only pre-existing text
// corrections: the kosher rationale in NV-L07-017 said "halal diet"
// in Arabic (now "kosher"), and NV-L06-034 used a garbled Arabic term
// for near miss (now the correct term throughout). No clinical errors
// were found in the lesson bodies spot-checked (insulin, opioids,
// anticoagulants, high-alert drugs, chemotherapy, paediatric
// calculations, hyperkalaemia, hyponatraemia correction, enteral and
// parenteral nutrition).
//
// Council cross-review: Gemini reviewed the ten highest-risk new
// Level 6 scenarios (insulin timing, potassium infusion rate,
// anaphylaxis, chemotherapy handling, paediatric weight, fluoroquinolone
// tendon pain, lithium level timing, diuretic electrolytes, laxative
// in obstruction, delirium in older adults) and the ten highest-risk
// Level 7 scenarios (hyperkalaemia ECG, IV potassium push ban,
// hyponatraemia correction rate, NG tube pH, refeeding, parenteral
// line asepsis, swallow screening, post-thyroidectomy hypocalcaemia,
// phosphate in refeeding, C. difficile precautions) — all 20 returned
// OK with no corrections. Groq returned empty replies twice and the
// NVIDIA helper errored on the Level 7 batch, so no second-model
// review was obtained this phase; recorded honestly rather than
// claimed. Content is educational, machine/council-reviewed only, and
// has NOT had human clinical review; no approval is claimed anywhere.
// Authored sources are gen/content/l06-*.mjs and l07-*.mjs;
// level-06/07.ts and quizzes-level-06/07.ts are generated from them
// by gen/build.mjs.
import { describe, expect, it } from '@jest/globals';
import { LEVEL_06_CONTENT } from './level-06';
import { LEVEL_07_CONTENT } from './level-07';
import { LEVEL_06_QUIZZES } from './quizzes-level-06';
import { LEVEL_07_QUIZZES } from './quizzes-level-07';
import { LEVEL_06_LESSONS } from '../curriculum/level-06';
import { LEVEL_07_LESSONS } from '../curriculum/level-07';

const ARABIC = /[\u0600-\u06FF]/;
// Same scenario cue as the Level 1/2/3/4/5 tests: the body puts the
// learner in a concrete practice moment rather than only defining terms.
const SCENARIO = /\b(patient|nurse|ward|shift|bedside|handover|you|your)\b/i;

const LEVELS = [
  {
    level: 6,
    content: LEVEL_06_CONTENT,
    quizzes: LEVEL_06_QUIZZES,
    lessons: LEVEL_06_LESSONS,
    first: 'NV-L06-001',
    last: 'NV-L06-042',
    rationaleFloorEn: 60,
    rationaleFloorAr: 40,
  },
  {
    level: 7,
    content: LEVEL_07_CONTENT,
    quizzes: LEVEL_07_QUIZZES,
    lessons: LEVEL_07_LESSONS,
    first: 'NV-L07-001',
    last: 'NV-L07-042',
    rationaleFloorEn: 60,
    rationaleFloorAr: 40,
  },
];

for (const { level, content, quizzes, lessons, first, last, rationaleFloorEn, rationaleFloorAr } of LEVELS) {
  describe(`Level 0${level} Phase 5 standard (42 lessons, Phase 4 parity)`, () => {
    it(`covers exactly ${first}..${last}, in index order, all published`, () => {
      expect(lessons).toHaveLength(42);
      expect(content.map((lesson) => lesson.id)).toEqual(
        lessons.map((record) => record.id),
      );
      expect(content[0].id).toBe(first);
      expect(content[41].id).toBe(last);
      for (const lesson of content) {
        expect(lesson.status).toBe('published');
        expect(lesson.level).toBe(level);
      }
    });

    it('keeps metadata identical to the canonical curriculum index', () => {
      for (const lesson of content) {
        const record = lessons.find((item) => item.id === lesson.id);
        expect(record).toBeDefined();
        expect(lesson.title).toBe(record?.title);
        expect(lesson.summary).toBe(record?.summary);
        expect(lesson.domainIds).toEqual(record?.domainIds);
        expect(lesson.difficulty).toBe(record?.difficulty);
        expect(lesson.learningObjectives).toEqual(record?.learningObjectives);
      }
    });

    it('gives every lesson a hook and four full bilingual sections at parity depth', () => {
      let totalWords = 0;
      for (const lesson of content) {
        expect(lesson.subtitle.trim().length).toBeGreaterThan(10);
        expect(lesson.subtitleAr ?? '').toMatch(ARABIC);
        expect(lesson.sections.length).toBeGreaterThanOrEqual(4);
        const enWords = lesson.sections.reduce(
          (total, section) => total + section.bodyEn.split(/\s+/).length,
          0,
        );
        totalWords += enWords;
        // Phase 5 floor: thinnest lesson is 364 (L6) / 366 (L7) words.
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
        }
        // Worked bedside scenarios, not definitions only (Phase 5:
        // every section of every lesson carries one).
        const scenarioSections = lesson.sections.filter((section) =>
          SCENARIO.test(section.bodyEn),
        );
        expect(scenarioSections.length).toBeGreaterThanOrEqual(3);
      }
      // Average depth at Phase 4 parity (~400+ English words/lesson).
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

    it('gives every lesson a 12-question NCLEX-style bank with Arabic options', () => {
      expect(quizzes).toHaveLength(42);
      for (const lesson of content) {
        const quiz = quizzes.find((set) => set.id === lesson.quizSetId);
        expect(quiz).toBeDefined();
        expect(quiz?.id).toBe(`quiz-${lesson.id}`);
        expect(quiz?.questions.length).toBeGreaterThanOrEqual(12);
        for (const question of quiz?.questions ?? []) {
          expect(question.options).toHaveLength(4);
          expect(new Set(question.options.map((option) => option.trim())).size).toBe(4);
          expect(question.correctIndex).toBeGreaterThanOrEqual(0);
          expect(question.correctIndex).toBeLessThan(4);
          expect(question.question.trim().length).toBeGreaterThanOrEqual(10);
          expect(question.questionAr ?? '').toMatch(ARABIC);
          // Level 3 rationale floor (EN > 60, AR > 40), reached for
          // every question in Phase 6 (see header); pre-Phase-5
          // minima were 27 EN chars in L6 and 25 in L7.
          expect(question.explanation.trim().length).toBeGreaterThan(rationaleFloorEn);
          expect(question.explanationAr ?? '').toMatch(ARABIC);
          expect((question.explanationAr ?? '').trim().length).toBeGreaterThan(rationaleFloorAr);
          expect(question.optionsAr).toHaveLength(4);
          question.optionsAr?.forEach((optionAr) => {
            expect(optionAr.trim().length).toBeGreaterThan(0);
          });
        }
      }
    });

    it('has no duplicate lesson ids, question ids or question stems', () => {
      const lessonIds = content.map((lesson) => lesson.id);
      expect(new Set(lessonIds).size).toBe(lessonIds.length);
      const questions = quizzes.flatMap((quiz) => quiz.questions);
      expect(questions).toHaveLength(504);
      expect(new Set(questions.map((question) => question.id)).size).toBe(504);
      const stems = questions.map((question) => question.question.trim().toLowerCase());
      expect(new Set(stems).size).toBe(stems.length);
      const positions = new Set(questions.map((question) => question.correctIndex));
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
