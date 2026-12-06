// NurseVerse V3 — Phase 5 certification for Levels 08, 09 and 10
// (NV-L08-001..044, NV-L09-001..044, NV-L10-001..042) against the
// Phase 1/2/3/4 parity standard (docs/REVIEW-PHASE4-2026-12-06.md):
// bedside scenarios in at least three sections per lesson (English
// first, Arabic underneath), depth around 400+ English words per
// lesson, 12 NCLEX-style questions per lesson with English/Arabic
// rationales and Arabic options. These were the audit's biggest gap.
//
// Before Phase 5: Level 8 (Adult Health I) had scenarios in >=3
// sections in only 1/44 lessons (23 scenario sections), average depth
// 214 English words (min 189), rationale average 48 English chars
// (min 25) with 223/528 below the 45-char floor. Level 9 (Adult
// Health II): 1/44 lessons (19 sections), average 223 words (min
// 193), rationale average 47 chars (min 26), 295/528 below 45.
// Level 10 (Maternal/Newborn/Reproductive): 1/42 lessons (4
// sections), average 229 words (min 202), rationale average 51 chars
// (min 26), 304/504 below 45. All three already had 12 questions per
// lesson, Arabic answer options for every question and a case study
// per lesson.
//
// Phase 5 added a tied-in bedside scenario (English first, Arabic
// underneath) to every section of all 130 lessons (520 scenarios),
// plus top-up sentences on the thinnest lessons, and deepened every
// English rationale that was below 45 chars — all 822 of them
// (223 + 295 + 304) — in English and Arabic. After: scenarios in all
// four sections of every lesson (176/176, 176/176, 168/168); depth
// averages 403 / 400 / 401 English words (minima 365 / 374 / 360, no
// lesson under the 350-word floor); rationale averages 79 / 91 / 96
// English chars and 71 / 78 / 78 Arabic chars, minimum 45 chars in
// both languages, none below 45. Honest gaps: about half the lessons
// in each level are still individually under 400 words (23/44,
// 28/44, 25/42) although every level averages ~400, and 388 English
// rationales remain in the 45–59 char band; closing those needs
// another depth/rationale pass.
//
// No question stem, option or correct answer was changed in any of
// the three levels (verified mechanically against the pre-Phase-5
// sources for all 1,560 questions). Clinical errors found in
// pre-existing lesson bodies and fixed: NV-L08-006 said hypertension
// is "usually symptomatic only late" (now "usually without symptoms
// until late", matching its Arabic); the NV-L08-044 review list
// included gastrointestinal bleeding, which is Level 9 content (now
// chest drains and seizures); NV-L10-014 attributed neonatal
// hypoglycaemia to maternal hyperinsulinaemia (now fetal
// hyperinsulinism driven by maternal hyperglycaemia); NV-L10-018
// taught routine oxygen in CTG intrauterine resuscitation (now
// correct hypotension with fluids and give oxygen only if maternal
// saturation is low). Arabic terminology fixes in pre-existing text:
// the cardinal ligament rationale (NV-L10-001) said "cardiac
// ligament" in Arabic, and the NV-L10-022 four-Ts Arabic now reads
// uterine tone (atony), trauma, retained tissue and thrombin
// instead of garbled terms.
//
// Council cross-review: Gemini (free tier) drafted the scenarios and
// rationale deepenings; the Phase 5 author read and reviewed every
// draft in English and Arabic and corrected errors before applying
// (including wrong lesson labelling in several batches, Arabic
// dialect/feminine verb forms, stray non-Arabic characters, and
// clinical slips such as eclampsia mistranslated as pre-eclampsia
// and a gestational-diabetes fasting value below the diagnostic
// threshold). Groq then cross-reviewed the 48 scenarios of the 12
// highest-risk lessons (STEMI, pulmonary embolism, status
// epilepticus, meningitis, DKA, adrenal/Cushing, thyroid storm and
// myxoedema coma, burns fluids, sepsis, eclampsia/HELLP,
// postpartum haemorrhage, neonatal resuscitation). Accepted Groq
// fixes: post-PCI bed rest is now "initially" (NV-L08-002), the
// massive-PE-with-shock scenario now includes preparing for
// thrombolysis (NV-L08-012), the exogenous-Cushing scenario no
// longer prepares the woman for a 24-hour urinary cortisol test but
// documents steroid dose/duration for a taper review (NV-L08-039),
// and the four-Ts Arabic clarification above. Four Groq suggestions
// were rejected with reasons: the status-epilepticus repeat-dose
// interval and the DKA glucose threshold match the UK-aligned
// lesson text (repeat benzodiazepine once after 10 minutes; add
// glucose below 14 mmol/L), and passive rewarming in myxoedema coma
// plus avoiding aspirin in thyroid storm are correct as written.
// Content is educational, machine/council-reviewed only, has NOT had
// human clinical review, and is not clinically approved; no approval
// is claimed anywhere. Authored sources are gen/content/l08-*.mjs,
// l09-*.mjs and l10-*.mjs; level-08/09/10.ts and
// quizzes-level-08/09/10.ts are generated from them by gen/build.mjs.
import { describe, expect, it } from '@jest/globals';
import { LEVEL_08_CONTENT } from './level-08';
import { LEVEL_09_CONTENT } from './level-09';
import { LEVEL_10_CONTENT } from './level-10';
import { LEVEL_08_QUIZZES } from './quizzes-level-08';
import { LEVEL_09_QUIZZES } from './quizzes-level-09';
import { LEVEL_10_QUIZZES } from './quizzes-level-10';
import { LEVEL_08_LESSONS } from '../curriculum/level-08';
import { LEVEL_09_LESSONS } from '../curriculum/level-09';
import { LEVEL_10_LESSONS } from '../curriculum/level-10';

const ARABIC = /[\u0600-\u06FF]/;
// Same scenario cue as the Level 1/2/3/4/5 tests: the body puts the
// learner in a concrete practice moment rather than only defining terms.
const SCENARIO = /\b(patient|nurse|ward|shift|bedside|handover|you|your)\b/i;

const LEVELS = [
  {
    level: 8,
    content: LEVEL_08_CONTENT,
    quizzes: LEVEL_08_QUIZZES,
    lessons: LEVEL_08_LESSONS,
    count: 44,
    questions: 528,
    first: 'NV-L08-001',
    last: 'NV-L08-044',
  },
  {
    level: 9,
    content: LEVEL_09_CONTENT,
    quizzes: LEVEL_09_QUIZZES,
    lessons: LEVEL_09_LESSONS,
    count: 44,
    questions: 528,
    first: 'NV-L09-001',
    last: 'NV-L09-044',
  },
  {
    level: 10,
    content: LEVEL_10_CONTENT,
    quizzes: LEVEL_10_QUIZZES,
    lessons: LEVEL_10_LESSONS,
    count: 42,
    questions: 504,
    first: 'NV-L10-001',
    last: 'NV-L10-042',
  },
];

for (const { level, content, quizzes, lessons, count, questions, first, last } of LEVELS) {
  describe(`Level ${level} Phase 5 standard (${count} lessons, Phase 4 parity)`, () => {
    it(`covers exactly ${first}..${last}, in index order, all published`, () => {
      expect(lessons).toHaveLength(count);
      expect(content.map((lesson) => lesson.id)).toEqual(
        lessons.map((record) => record.id),
      );
      expect(content[0].id).toBe(first);
      expect(content[count - 1].id).toBe(last);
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
        // Phase 5 floor: thinnest lesson is 365 (L8) / 374 (L9) /
        // 360 (L10) words; pre-Phase-5 minima were 189 / 193 / 202.
        expect(enWords).toBeGreaterThanOrEqual(350);
        for (const section of lesson.sections) {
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
      // Average depth at Phase 4 parity (~400+ English words/lesson;
      // measured 403 / 400 / 401 after Phase 5).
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
      expect(quizzes).toHaveLength(count);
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
          // Rationale floors after Phase 5 deepened every sub-45-char
          // English rationale (822 across the three levels):
          // shortest rationale is now 45 chars in English and Arabic.
          expect(question.explanation.trim().length).toBeGreaterThan(44);
          expect(question.explanationAr ?? '').toMatch(ARABIC);
          expect((question.explanationAr ?? '').trim().length).toBeGreaterThan(44);
          expect(question.optionsAr).toHaveLength(4);
          question.optionsAr?.forEach((optionAr, index) => {
            expect(optionAr.trim().length).toBeGreaterThan(0);
            if (!ARABIC.test(optionAr)) {
              // Units and abbreviations (5 mmol/L, NAC, hCG) are
              // carried over unchanged in the Arabic options.
              expect(optionAr).toBe(question.options[index]);
            }
          });
        }
      }
    });

    it('has no duplicate lesson ids, question ids or question stems', () => {
      const lessonIds = content.map((lesson) => lesson.id);
      expect(new Set(lessonIds).size).toBe(lessonIds.length);
      const allQuestions = quizzes.flatMap((quiz) => quiz.questions);
      expect(allQuestions).toHaveLength(questions);
      expect(new Set(allQuestions.map((question) => question.id)).size).toBe(questions);
      const stems = allQuestions.map((question) => question.question.trim().toLowerCase());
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
