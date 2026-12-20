// Content quality audit + verbatim deepening over the real 751-lesson corpus.
// Assertions are structural (not exact counts) so authored content can improve
// without breaking the suite; the audit numbers themselves are reported by
// auditCorpus, not frozen here.
import { ALL_LESSONS, ALL_QUIZ_SETS } from '../data/catalog';
import type { Lesson, QuizSet } from '../data/types';
import { sourceForLesson } from './sources';
import {
  auditCorpus,
  auditLesson,
  classifyReference,
  derivedCommonMistakes,
  derivedKeyConcepts,
  derivedQuizQuestionIds,
  derivedSafetyAlerts,
  enrichLessonQuality,
  referencePanel,
} from './contentQuality';

const quizById = new Map(ALL_QUIZ_SETS.map((set) => [set.id, set]));
const quizFor = (lesson: Lesson): QuizSet | null =>
  lesson.quizSetId ? (quizById.get(lesson.quizSetId) ?? null) : null;

describe('reference classification — alignment is not a citation', () => {
  it('classifies alignment, citation and named-source lines', () => {
    expect(
      classifyReference('Aligned to NICE clinical guidance (aligned to, not certified by NICE)'),
    ).toBe('alignment');
    expect(classifyReference('NICE NG51 — Sepsis. https://www.nice.org.uk/guidance/ng51')).toBe(
      'citation',
    );
    expect(classifyReference('Jarvis Physical Examination and Health Assessment')).toBe(
      'named-source',
    );
  });

  it('records a source only when a verified document matches the title', () => {
    for (const lesson of ALL_LESSONS) {
      const panel = referencePanel(lesson);
      expect(panel.sourceRecorded).toBe(sourceForLesson(lesson) !== null);
      if (panel.verifiedCitation) expect(panel.verifiedCitation).toContain('https://');
    }
  });
});

describe('verbatim deepening — nothing invented, Q/A untouched', () => {
  it('every derived line already exists verbatim in its lesson', () => {
    for (const lesson of ALL_LESSONS) {
      const sectionTitles = new Set(lesson.sections.map((section) => section.title.trim()));
      for (const concept of derivedKeyConcepts(lesson)) {
        if (concept.origin === 'section-title') expect(sectionTitles.has(concept.en)).toBe(true);
      }
      const mistakes = new Set((lesson.caseStudy?.mistakes ?? []).map((item) => item.en.trim()));
      for (const item of derivedCommonMistakes(lesson)) {
        if (item.origin === 'case') expect(mistakes.has(item.en)).toBe(true);
      }
      const escalate = new Set((lesson.caseStudy?.escalate ?? []).map((item) => item.en.trim()));
      for (const item of derivedSafetyAlerts(lesson)) {
        if (item.origin === 'case') expect(escalate.has(item.en)).toBe(true);
      }
    }
  });

  it('quiz question ids come only from the linked set, in order', () => {
    for (const lesson of ALL_LESSONS) {
      const quizSet = quizFor(lesson);
      expect(derivedQuizQuestionIds(lesson, quizSet)).toEqual(
        quizSet ? quizSet.questions.map((question) => question.id) : [],
      );
      // A mismatched set must never leak ids into a lesson.
      const other = ALL_QUIZ_SETS.find((set) => set.id !== lesson.quizSetId);
      expect(derivedQuizQuestionIds(lesson, other)).toEqual(lesson.quizQuestionIds ?? []);
    }
  });

  it('enrichment fills derivable §5 fields and changes nothing else', () => {
    let filledLessons = 0;
    for (const lesson of ALL_LESSONS) {
      const { lesson: enriched, filled } = enrichLessonQuality(lesson, quizFor(lesson));
      if (filled.length > 0) filledLessons += 1;
      // Content carried over by reference: sections/case/references identical.
      expect(enriched.sections).toBe(lesson.sections);
      expect(enriched.caseStudy).toBe(lesson.caseStudy);
      expect(enriched.references).toBe(lesson.references);
      expect(enriched.learningObjectives).toBe(lesson.learningObjectives);
      expect(enriched.summary).toBe(lesson.summary);
      // After enrichment every derivable field that can be filled is filled.
      expect(enriched.keyConcepts?.length).toBeGreaterThan(0);
      if (lesson.caseStudy?.mistakes.length)
        expect(enriched.commonMistakes?.length).toBeGreaterThan(0);
      if (lesson.caseStudy?.escalate.length)
        expect(enriched.safetyAlerts?.length).toBeGreaterThan(0);
      if (quizFor(lesson))
        expect(enriched.quizQuestionIds?.length).toBe(quizFor(lesson)!.questions.length);
      // Authored-only fields are never padded by derivation.
      expect(enriched.clinicalPearls).toBe(lesson.clinicalPearls);
      expect(enriched.prerequisites).toBe(lesson.prerequisites);
      expect(enriched.examTags).toBe(lesson.examTags);
    }
    // Enrichment is wired at catalog load, so the catalog copy already
    // carries every derivable field and re-enriching fills nothing.
    expect(filledLessons).toBe(0);
    for (const lesson of ALL_LESSONS) {
      expect(lesson.keyConcepts?.length).toBeGreaterThan(0);
      expect(lesson.quizQuestionIds?.length).toBeGreaterThan(0);
    }
  });

  it('author-written values win over derivation', () => {
    const base = ALL_LESSONS[0];
    const authored: Lesson = {
      ...base,
      keyConcepts: ['Authored concept'],
      commonMistakes: ['Authored mistake'],
      safetyAlerts: ['Authored alert'],
      quizQuestionIds: ['authored-q1'],
    };
    const { lesson: enriched, filled } = enrichLessonQuality(authored, quizFor(authored));
    expect(filled).toEqual([]);
    expect(enriched.keyConcepts).toEqual(['Authored concept']);
    expect(enriched.quizQuestionIds).toEqual(['authored-q1']);
    expect(derivedKeyConcepts(authored)[0].origin).toBe('written');
  });
});

describe('corpus audit — honest gaps and a doctor-review queue', () => {
  const corpus = auditCorpus(ALL_LESSONS, ALL_QUIZ_SETS);

  it('audits every openable lesson exactly once', () => {
    expect(corpus.lessonCount).toBe(ALL_LESSONS.length);
    expect(corpus.reviewQueue).toHaveLength(ALL_LESSONS.length);
    expect(new Set(corpus.reviewQueue.map((audit) => audit.lessonId)).size).toBe(
      ALL_LESSONS.length,
    );
    expect(corpus.byLevel.reduce((sum, level) => sum + level.lessons, 0)).toBe(ALL_LESSONS.length);
  });

  it('scores are bounded and the queue is priority-ordered', () => {
    for (const audit of corpus.reviewQueue) {
      expect(audit.score).toBeGreaterThanOrEqual(0);
      expect(audit.score).toBeLessThanOrEqual(100);
    }
    for (let i = 1; i < corpus.reviewQueue.length; i += 1) {
      expect(corpus.reviewQueue[i - 1].reviewPriority).toBeGreaterThanOrEqual(
        corpus.reviewQueue[i].reviewPriority,
      );
    }
    // Draft clinical text is reviewed before everything else.
    if (corpus.draftLessonCount > 0) {
      expect(corpus.reviewQueue[0].metrics.draftSections).toBeGreaterThan(0);
    }
  });

  it('gap counts agree with the per-lesson audits', () => {
    const recount = new Map<string, number>();
    for (const audit of corpus.reviewQueue) {
      for (const gap of audit.gaps) recount.set(gap.code, (recount.get(gap.code) ?? 0) + 1);
    }
    for (const [code, count] of Object.entries(corpus.gapCounts)) {
      expect(recount.get(code)).toBe(count);
    }
    expect(corpus.sourceRecordedCount).toBe(
      ALL_LESSONS.filter((lesson) => sourceForLesson(lesson) !== null).length,
    );
    expect(corpus.gapCounts['no-verified-source']).toBe(
      ALL_LESSONS.length - corpus.sourceRecordedCount,
    );
  });

  it('no lesson is blocked on quiz linkage in the current corpus', () => {
    expect(corpus.gapCounts['quiz-missing'] ?? 0).toBe(0);
  });

  it('a synthetic thin lesson is flagged, not flattered', () => {
    const thin: Lesson = {
      id: 'test-thin',
      level: 1,
      levelName: 'Test',
      unit: 'Test',
      title: 'Obscure Topic With No Guideline',
      subtitle: 'x',
      durationMin: 5,
      sections: [{ title: 'Only', bodyEn: 'Short.', bodyAr: 'قصير.', keyPoints: ['One'] }],
      references: ['Aligned to something (aligned to, not certified)'],
    };
    const audit = auditLesson(thin, { quizSet: null });
    const codes = audit.gaps.map((gap) => gap.code);
    expect(codes).toContain('quiz-missing');
    expect(codes).toContain('no-verified-source');
    expect(codes).toContain('references-alignment-only');
    expect(codes).toContain('key-points-ar-missing');
    expect(codes).toContain('case-thin');
    expect(audit.score).toBeLessThan(50);
  });
});
