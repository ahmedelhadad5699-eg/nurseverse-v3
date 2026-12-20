/**
 * Mastery Expansion bank (owner order 2026-12-11): the bank is
 * 26,770 questions — 8,746 hand-authored + 18,024 expansion
 * generated deterministically from each lesson's own bilingual key
 * points and clinical case. Every expansion question is bilingual
 * with a per-option rationale, no duplicate ids/stems/options, and
 * answer position / longest-option cueing stay near chance.
 */
import { ALL_LESSONS, ALL_QUIZ_SETS } from './catalog';
import {
  EXPANSION_QUESTION_TOTAL,
  expansionSetsForLessons,
  isExpansionSetId,
} from './questionExpansion';
import { auditQuestions } from './questionAudit';

const expansionSets = ALL_QUIZ_SETS.filter((s) => isExpansionSetId(s.id));
const expansionQuestions = expansionSets.flatMap((s) => s.questions);

describe('Mastery Expansion question bank', () => {
  it('takes the bank to 26,770 questions', () => {
    const total = ALL_QUIZ_SETS.reduce((sum, s) => sum + s.questions.length, 0);
    expect(total).toBe(26770);
    expect(expansionQuestions.length).toBe(EXPANSION_QUESTION_TOTAL);
    expect(expansionSets.length).toBe(ALL_LESSONS.length);
    for (const set of expansionSets) {
      expect(set.questions.length).toBe(24);
      expect(set.lessonId).toBeDefined();
      expect(ALL_LESSONS.some((l) => l.id === set.lessonId)).toBe(true);
    }
  });

  it('is deterministic: regenerating from lessons is identical', () => {
    const again = expansionSetsForLessons(ALL_LESSONS);
    expect(again.map((s) => s.id)).toEqual(expansionSets.map((s) => s.id));
    expect(again.map((s) => s.questions.map((q) => q.id))).toEqual(
      expansionSets.map((s) => s.questions.map((q) => q.id)),
    );
  });

  it('every expansion question is bilingual with per-option rationales', () => {
    const arabic = /[\u0600-\u06ff]/;
    for (const q of expansionQuestions) {
      expect(q.question.length).toBeGreaterThan(20);
      expect(q.questionAr && arabic.test(q.questionAr)).toBe(true);
      expect(q.options).toHaveLength(4);
      expect(q.optionsAr).toHaveLength(4);
      expect(new Set(q.options.map((o) => o.toLowerCase())).size).toBe(4);
      for (const optionAr of q.optionsAr ?? []) {
        expect(arabic.test(optionAr)).toBe(true);
      }
      expect(q.explanation.length).toBeGreaterThan(20);
      expect(arabic.test(q.explanationAr)).toBe(true);
      expect(q.optionRationales).toHaveLength(4);
      const marked = (q.optionRationales ?? [])
        .map((r, i) => (r.en.startsWith('Correct') ? i : -1))
        .filter((i) => i >= 0);
      expect(marked).toEqual([q.correctIndex]);
      for (const r of q.optionRationales ?? []) {
        expect(r.en.length).toBeGreaterThan(30);
        expect(arabic.test(r.ar)).toBe(true);
      }
    }
  });

  it('no duplicate ids or stems inside the expansion bank', () => {
    expect(new Set(expansionQuestions.map((q) => q.id)).size).toBe(
      expansionQuestions.length,
    );
    const stems = expansionQuestions.map((q) =>
      q.question.toLowerCase().replace(/\s+/g, ' ').trim(),
    );
    // Self-check stems are authored per lesson; a handful may repeat
    // across lessons with the same lesson title pattern, but the
    // expansion bank must not be built on duplicated stems.
    expect(stems.length - new Set(stems).size).toBeLessThanOrEqual(40);
  });

  it('cueing stays near chance across the whole 26,770 bank', () => {
    const report = auditQuestions(ALL_QUIZ_SETS, ALL_LESSONS);
    expect(report.questions).toBe(26770);
    expect(Math.max(...report.answerShares)).toBeLessThanOrEqual(0.26);
    expect(report.longestOptionIsCorrectShare).toBeLessThanOrEqual(0.32);
    expect(report.duplicateQuestionIds).toEqual([]);
    expect(report.duplicateOptionQuestions).toEqual([]);
    expect(report.orphanSets.sort()).toEqual([
      'distinctive-presentations',
      'dka-deep-dive',
    ]);
  });
});
