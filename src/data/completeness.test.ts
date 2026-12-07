// Phase 13: every openable lesson must be complete — objectives, sections,
// bilingual scenario, summary, references, quiz linkage (owner 2026-12-07).
import { describe, expect, it } from '@jest/globals';
import { ALL_LESSONS, ALL_QUIZ_SETS } from './catalog';

const AR = /[\u0600-\u06FF]/;

describe('lesson completeness (all 751)', () => {
  it('every lesson has objectives, summary, references, case, sections, quiz', () => {
    const quizIds = new Set(ALL_QUIZ_SETS.map((q) => q.id));
    const bad: string[] = [];
    for (const l of ALL_LESSONS) {
      const miss: string[] = [];
      if (!l.learningObjectives?.length) miss.push('objectives');
      if (!l.summary) miss.push('summary');
      if (!l.references?.length) miss.push('references');
      if (!l.caseStudy) miss.push('caseStudy');
      else {
        const c = l.caseStudy;
        if (!AR.test(c.patientAr) || !AR.test(c.reasoningAr)) miss.push('caseArabic');
        if (c.steps.length < 4 || c.mistakes.length < 3 || c.escalate.length < 2 || c.selfCheck.length < 2)
          miss.push('caseDepth');
      }
      if (l.sections.length < 4) miss.push('sections<4');
      if (!l.sections.every((s) => AR.test(s.bodyAr) && s.keyPoints.length >= 2)) miss.push('sectionAr/key');
      if (!l.quizSetId || !quizIds.has(l.quizSetId)) miss.push('quiz');
      if (miss.length) bad.push(`${l.id} [${miss.join(',')}]`);
    }
    expect(bad).toEqual([]);
  });
});
