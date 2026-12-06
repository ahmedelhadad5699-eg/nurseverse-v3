// NurseVerse V3 — Phase 7 certification for Levels 15 and 16
// (NV-L15-001..040 Perioperative, Oncology, Palliative &
// Rehabilitation Nursing; NV-L16-001..040 Leadership, Management,
// Quality & Patient Safety) against the parity standard: a genuine
// tied-in bedside/practice scenario in every section (English
// first, Arabic underneath), depth averaging at least 400 English
// words per lesson with no lesson under 350, and every question
// rationale longer than 60 characters in English and 40 in Arabic,
// with four Arabic options per question.
//
// Before Phase 7: L15 40 lessons, 160 sections, 90 scenario
// sections by the cue below, average depth 249.7 English words per
// lesson (min 224), 480 questions, 195 English rationales of 60
// characters or fewer and 0 Arabic rationales of 40 or fewer;
// L16 40 lessons, 162 sections (NV-L16-024 has six sections),
// 91 scenario sections, average depth 229.7 words (min 200),
// 480 questions, 21 English rationales at/below the floor and
// 0 Arabic. Arabic options were already complete in both levels.
// After Phase 7: every section carries an explicit scenario
// ("Bedside scenario:" / سيناريو سريري: in L15, "Practice
// scenario:" / سيناريو عملي: in L16), average depth 460.3 words
// (min 426) in L15 and 447.6 (min 406) in L16, and every
// rationale exceeds the floors (minima 61 English / 45 Arabic
// characters in both levels; the minima are untouched rationales
// that were already just above the floor).
//
// No question stem (English or Arabic), option (English or
// Arabic) or correct answer was changed: verified mechanically
// by SHA-256 snapshot hash against the pre-Phase-7 baseline for
// all 960 questions in the two levels (0 diffs). New scenario
// text carries no digits, drug doses, statistics or thresholds
// beyond the existing lesson text, and no guarantee language.
//
// Council process (free helpers only): Cohere drafted 320 of the
// 322 scenarios and all 216 rationale deepenings (the integrating
// author wrote the remaining two scenarios); Gemini returned
// HTTP 429 on the first drafting batch and was not retried, and
// Groq/NVIDIA returned empty content on long drafting prompts.
// The author read every draft in English and Arabic and corrected
// defects before applying, including unsafe action order (water
// trial before swallow assessment, fever before ABC assessment,
// paperwork before escalation), scope overreach (prescribing,
// stopping medicines, preparing chemotherapy), invented
// thresholds and guarantee wording, and Arabic mistranslations
// (scrub nurse, amoxicillin, bronchiectasis, discharge) plus
// corrupted non-Arabic characters. Second-model cross-review of
// 30 high-risk scenarios (airway, pulmonary embolism,
// chemotherapy, febrile neutropenia, tumour lysis,
// immunotherapy, end-of-life symptoms, dysphagia,
// hypoglycaemia, autonomic dysreflexia, delegation, medication
// error, high-alert medicines) returned OK with no flags from
// Groq (18) and NVIDIA Nemotron (12, plus 2 Arabic-fidelity
// checks). Two pre-existing sections of NV-L16-024 (its fifth
// and sixth) carry draft: true from before Phase 7; they received
// scenarios like every other section, but the draft flag was left
// untouched because clearing it is a publication decision, and
// this test pins exactly those two. Content is educational,
// machine/council-reviewed
// only, has NOT had human clinical review, and is not clinically
// approved; no approval is claimed anywhere and no references
// were invented.
import { describe, expect, it } from '@jest/globals';
import { LEVEL_15_CONTENT, LEVEL_15_QUIZZES } from './level-15';
import { LEVEL_16_CONTENT, LEVEL_16_QUIZZES } from './level-16';
import { LEVEL_15_LESSONS } from '../curriculum/level-15';
import { LEVEL_16_LESSONS } from '../curriculum/level-16';

const ARABIC = /[\u0600-\u06FF]/;
// Same scenario cue as the Phase 5/6 tests, plus the explicit
// house-style scenario markers Phase 7 added to every section.
const SCENARIO_CUE = /\b(patient|nurse|ward|shift|bedside|handover|you|your)\b/i;

const LEVELS = [
  {
    level: 15,
    content: LEVEL_15_CONTENT,
    quizzes: LEVEL_15_QUIZZES,
    index: LEVEL_15_LESSONS,
    sections: 160,
    markerEn: 'Bedside scenario:',
    markerAr: 'سيناريو سريري:',
  },
  {
    level: 16,
    content: LEVEL_16_CONTENT,
    quizzes: LEVEL_16_QUIZZES,
    index: LEVEL_16_LESSONS,
    sections: 162,
    markerEn: 'Practice scenario:',
    markerAr: 'سيناريو عملي:',
  },
];

for (const { level, content, quizzes, index, sections: sectionTotal, markerEn, markerAr } of LEVELS) {
  describe(`Level ${level} Phase 7 standard (40 lessons, content parity)`, () => {
    it('covers exactly the curriculum index, in order, all published', () => {
      expect(index).toHaveLength(40);
      expect(content.map((lesson) => lesson.id)).toEqual(
        index.map((record) => record.id),
      );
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

    it('puts a tied-in scenario in every section, English first, Arabic underneath', () => {
      let sections = 0;
      let scenarioSections = 0;
      let draftSections = 0;
      let totalWords = 0;
      for (const lesson of content) {
        expect(lesson.sections.length).toBeGreaterThanOrEqual(4);
        const enWords = lesson.sections.reduce(
          (total, section) => total + section.bodyEn.trim().split(/\s+/).length,
          0,
        );
        totalWords += enWords;
        // Phase 7 depth floor (measured minima 426 / 406 words;
        // pre-Phase-7 minima 224 / 200).
        expect(enWords).toBeGreaterThanOrEqual(350);
        for (const section of lesson.sections) {
          sections += 1;
          if (SCENARIO_CUE.test(section.bodyEn)) scenarioSections += 1;
          expect(section.title.trim().length).toBeGreaterThan(3);
          expect(section.titleAr ?? '').toMatch(ARABIC);
          // English first: explicit scenario putting the learner
          // in a concrete practice moment for this section.
          expect(section.bodyEn).toContain(markerEn);
          expect(section.bodyEn).toMatch(SCENARIO_CUE);
          // Arabic underneath, carrying the same scenario.
          expect(section.bodyAr).toContain(markerAr);
          expect(section.bodyAr).toMatch(ARABIC);
          expect(section.bodyAr.length / section.bodyEn.length).toBeGreaterThan(0.5);
          expect(section.keyPoints.length).toBeGreaterThanOrEqual(3);
          expect(section.keyPointsAr?.length).toBe(section.keyPoints.length);
          for (const point of section.keyPointsAr ?? []) {
            expect(point).toMatch(ARABIC);
          }
          expect(section.bodyEn).not.toMatch(/TODO|lorem|placeholder|coming soon/i);
          expect(section.bodyAr).not.toMatch(/TODO|lorem|placeholder/i);
          if (section.draft) {
            draftSections += 1;
            expect(lesson.id).toBe('NV-L16-024');
          }
        }
      }
      expect(sections).toBe(sectionTotal);
      // Exactly the two pre-existing NV-L16-024 draft sections.
      expect(draftSections).toBe(level === 16 ? 2 : 0);
      // Every section, not a sample (was 90/160 and 91/162).
      expect(scenarioSections).toBe(sectionTotal);
      // Phase 7 depth (measured averages 460.3 / 447.6 words;
      // pre-Phase-7 averages 249.7 / 229.7).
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
      expect(quizzes).toHaveLength(40);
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
          // Phase 7 rationale floors: English over 60 chars,
          // Arabic over 40, no exceptions (before Phase 7,
          // 195 L15 and 21 L16 English rationales were at/below
          // 60; Arabic already passed in both levels).
          expect(question.explanation.trim().length).toBeGreaterThan(60);
          expect(question.explanationAr ?? '').toMatch(ARABIC);
          expect((question.explanationAr ?? '').trim().length).toBeGreaterThan(40);
          expect(question.optionsAr).toHaveLength(4);
          question.optionsAr?.forEach((optionAr, optionIndex) => {
            expect(optionAr.trim().length).toBeGreaterThan(0);
            if (!ARABIC.test(optionAr)) {
              // Purely numeric options (either language) and
              // short abbreviations may stay as they are.
              const numericOrAbbreviation =
                /^[\d\s.,/%+-]+$/.test(optionAr.trim()) ||
                /^[\d\s.,/%+-]+$|^[A-Z]{1,4}$/.test(
                  question.options[optionIndex],
                );
              expect(numericOrAbbreviation).toBe(true);
            }
          });
        }
      }
      expect(questions).toBe(480);
    });

    it('has no duplicate lesson ids, question ids or question stems', () => {
      const lessonIds = content.map((lesson) => lesson.id);
      expect(new Set(lessonIds).size).toBe(lessonIds.length);
      const allQuestions = quizzes.flatMap((quiz) => quiz.questions);
      expect(allQuestions).toHaveLength(480);
      expect(new Set(allQuestions.map((question) => question.id)).size).toBe(480);
      const stems = allQuestions.map((question) =>
        question.question.trim().toLowerCase(),
      );
      expect(new Set(stems).size).toBe(stems.length);
      const positions = new Set(allQuestions.map((question) => question.correctIndex));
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
