// NurseVerse V3 — Phase 4 certification for Level 04 (NV-L04-001..042)
// against the Level 1 Phase 1 / Level 2 Phase 2 / Level 3 Phase 3 standard.
//
// Before Phase 4 (audit 2026-12-06): 42 full bilingual lessons, four
// sections each, 12-question banks (504 questions) with Arabic options,
// but only 34 of 42 lessons worked through bedside scenarios in at least
// three sections (135 of 168 sections), and English depth averaged 333
// words per lesson (min 272, max 408) against Level 2/3 averages of
// about 500. Phase 4 added a tied-in bedside scenario (English first,
// Arabic underneath) to 68 sections across all 42 lessons: scenario
// sections 135 -> 162, lessons with scenarios in >= 3 sections 34 -> 42,
// average English words 333 -> 439 (min 402, max 520). Four pre-existing
// clinical errors were corrected in the lesson bodies: abdominal
// examination order (NV-L04-003, NV-L04-042: auscultation before
// percussion/palpation), peripheral versus central facial palsy
// (NV-L04-014: peripheral affects the whole face including the forehead),
// and a rising, not falling, early warning score (NV-L04-019).
// No question, option or correct answer was changed.
//
// Council cross-review: Gemini reviewed the ten highest-risk new/changed
// items (silent chest, facial palsy, suspected DVT, sepsis actions,
// fall on anticoagulation, abdominal order, sepsis without fever,
// delegation, bronchial sounds, falls prevention) and found one Arabic
// mistranslation (consolidation rendered as pulmonary sclerosis),
// corrected to the standard term. Cohere reviewed a truncated prompt;
// its single finding was an artefact of that truncation and was
// rejected on adjudication. Groq returned HTTP 429 (rate limit) and was
// not retried. Content is educational, machine/council-reviewed only,
// and has NOT had human clinical review; no approval is claimed.
//
// Phase 4 left 22 of 504 English rationales <= 60 characters and 25
// Arabic rationales <= 40 characters, below the Level 3 rationale floor
// (EN > 60, AR > 40). Phase 5 (2026-12-06) deepened all 31 affected
// questions in the authored sources gen/content/l04-*.mjs (English and
// Arabic) and regenerated quizzes-level-04.ts; no stem, option or
// correct answer changed. The Phase 4 lesson-body edits, which Phase 4
// had made directly in the generated level-04.ts, were backported to
// the authored sources gen/content/l04-*.mjs in Phase 6 (2026-12-06):
// 138 body strings (bodyEn + bodyAr) across 69 sections — the 68
// scenario additions plus the four clinical corrections above (three
// of which also carry a scenario; NV-L04-019 is correction-only).
// Regeneration after the backport reproduced quizzes-level-04.ts
// byte-identically and level-04.ts identically except for the removal
// of the old Phase 4 header note, whose history is recorded here; no
// lesson content was lost, and regeneration is now safe. Five Arabic
// options remain abbreviation-only (cranial nerve numerals
// VII/XI/V/III, SBAR). The floors asserted below are now the Level 3
// floor itself.
import { describe, expect, it } from '@jest/globals';
import { LEVEL_04_CONTENT } from './level-04';
import { LEVEL_04_QUIZZES } from './quizzes-level-04';
import { LEVEL_04_LESSONS } from '../curriculum/level-04';

const ARABIC = /[\u0600-\u06FF]/;
// Same scenario cue as the Level 1/2/3 pilot tests: the body puts the
// learner in a concrete practice moment rather than only defining terms.
const SCENARIO = /\b(patient|nurse|ward|shift|bedside|handover|you|your)\b/i;

describe('Level 04 Phase 4 standard (42 lessons, Level 1/2/3 parity)', () => {
  it('covers exactly NV-L04-001..042, in index order, all published', () => {
    expect(LEVEL_04_LESSONS).toHaveLength(42);
    expect(LEVEL_04_CONTENT.map((lesson) => lesson.id)).toEqual(
      LEVEL_04_LESSONS.map((record) => record.id),
    );
    expect(LEVEL_04_CONTENT[0].id).toBe('NV-L04-001');
    expect(LEVEL_04_CONTENT[41].id).toBe('NV-L04-042');
    for (const lesson of LEVEL_04_CONTENT) {
      expect(lesson.status).toBe('published');
      expect(lesson.level).toBe(4);
    }
  });

  it('keeps metadata identical to the canonical curriculum index', () => {
    for (const lesson of LEVEL_04_CONTENT) {
      const record = LEVEL_04_LESSONS.find((item) => item.id === lesson.id);
      expect(record).toBeDefined();
      expect(lesson.title).toBe(record?.title);
      expect(lesson.summary).toBe(record?.summary);
      expect(lesson.domainIds).toEqual(record?.domainIds);
      expect(lesson.difficulty).toBe(record?.difficulty);
      expect(lesson.learningObjectives).toEqual(record?.learningObjectives);
    }
  });

  it('gives every lesson a hook and four full bilingual sections', () => {
    for (const lesson of LEVEL_04_CONTENT) {
      expect(lesson.subtitle.trim().length).toBeGreaterThan(10);
      expect(lesson.subtitleAr ?? '').toMatch(ARABIC);
      expect(lesson.sections.length).toBeGreaterThanOrEqual(4);
      const enWords = lesson.sections.reduce(
        (total, section) => total + section.bodyEn.split(/\s+/).length,
        0,
      );
      // Phase 4 depth floor (pre-Phase-4 minimum was 272, average 333).
      expect(enWords).toBeGreaterThanOrEqual(400);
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
    for (const lesson of LEVEL_04_CONTENT) {
      expect(lesson.references?.length).toBeGreaterThan(0);
      for (const reference of lesson.references ?? []) {
        expect(reference).toMatch(/aligned to, not certified by/);
      }
    }
  });

  it('gives every lesson a 12-question NCLEX-style bank with Arabic options', () => {
    expect(LEVEL_04_QUIZZES).toHaveLength(42);
    for (const lesson of LEVEL_04_CONTENT) {
      const quiz = LEVEL_04_QUIZZES.find((set) => set.id === lesson.quizSetId);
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
        // Level 3 rationale floor, reached in Phase 5 (see header).
        expect(question.explanation.trim().length).toBeGreaterThan(60);
        expect(question.explanationAr ?? '').toMatch(ARABIC);
        expect((question.explanationAr ?? '').trim().length).toBeGreaterThan(40);
        expect(question.optionsAr).toHaveLength(4);
        question.optionsAr?.forEach((optionAr, index) => {
          expect(optionAr.trim().length).toBeGreaterThan(0);
          if (!ARABIC.test(optionAr)) {
            // Purely numeric options and short abbreviations (cranial
            // nerve numerals, SBAR) may stay as they are.
            expect(question.options[index]).toMatch(/^[\d\s.,/%+-]+$|^[A-Z]{1,4}$/);
          }
        });
      }
    }
  });

  it('has no duplicate lesson ids, question ids or question stems', () => {
    const lessonIds = LEVEL_04_CONTENT.map((lesson) => lesson.id);
    expect(new Set(lessonIds).size).toBe(lessonIds.length);
    const questions = LEVEL_04_QUIZZES.flatMap((quiz) => quiz.questions);
    expect(questions).toHaveLength(504);
    expect(new Set(questions.map((question) => question.id)).size).toBe(504);
    const stems = questions.map((question) => question.question.trim().toLowerCase());
    expect(new Set(stems).size).toBe(stems.length);
    const positions = new Set(questions.map((question) => question.correctIndex));
    expect(positions.size).toBe(4);
  });

  it('contains no paywall, premium or clinical-approval claims', () => {
    const text = JSON.stringify({ LEVEL_04_CONTENT, LEVEL_04_QUIZZES }).toLowerCase();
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
