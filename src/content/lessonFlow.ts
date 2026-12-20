// The order a lesson is read in.
//
// A lesson used to open on the patient: the case, the vitals, the actions. A
// learner meeting the topic for the first time had no teaching to apply, so the
// case read as an unexplained story. The flow is now teaching first, then the
// case as application, with a bridge sentence between them and the self-check
// last.
//
// Objectives and the bridge are built only from what the lesson already says
// (its own objectives when written, otherwise its section titles and key
// points). Nothing clinical is invented here.
import type { Lesson } from '../data/types';

export interface Objective {
  en: string;
  ar: string;
}

export const MIN_OBJECTIVES = 3;
export const MAX_OBJECTIVES = 5;

/** The sentence that hands the learner from the teaching to the patient. */
export const CASE_BRIDGE: Objective = {
  en: 'Now apply it to a patient. Everything above is the teaching; the case below is where you use it.',
  ar: 'طبّق الآن ما تعلّمته على مريض. الشرح أعلاه هو الأساس، والحالة أدناه هي التطبيق.',
};

/** A lesson has teaching text when at least one section carries a body. */
export function hasTeaching(lesson: Lesson): boolean {
  return lesson.sections.some(
    (section) => section.bodyEn.trim().length > 0 || section.bodyAr.trim().length > 0,
  );
}

function writtenObjectives(lesson: Lesson): Objective[] {
  return (lesson.learningObjectives ?? [])
    .map((objective) => objective.trim())
    .filter((objective) => objective.length > 0)
    .map((objective) => ({ en: objective, ar: '' }));
}

function derivedObjectives(lesson: Lesson): Objective[] {
  const objectives: Objective[] = [];
  for (const section of lesson.sections.slice(0, MAX_OBJECTIVES)) {
    const title = section.title.trim();
    if (!title) continue;
    objectives.push({
      en: `Explain and apply: ${title}`,
      ar: section.titleAr ? `أن تشرح وتطبّق: ${section.titleAr}` : '',
    });
  }
  if (lesson.caseStudy) {
    objectives.push({
      en: 'Apply the teaching to a patient like the one in this lesson',
      ar: 'أن تطبّق ما تعلّمته على مريض كالذي في هذا الدرس',
    });
    if (lesson.caseStudy.escalate.length > 0) {
      objectives.push({
        en: 'Recognise what means you must escalate',
        ar: 'أن تتعرّف على ما يستوجب التصعيد',
      });
    }
  }
  if (objectives.length < MIN_OBJECTIVES) {
    for (const point of lesson.sections.flatMap((section) => section.keyPoints)) {
      if (objectives.length >= MIN_OBJECTIVES) break;
      const text = point.trim();
      if (text) objectives.push({ en: text, ar: '' });
    }
  }
  return objectives;
}

/**
 * What the learner will be able to do after this lesson, 3 to 5 of them.
 * Written objectives win; otherwise they are derived from the lesson's own
 * section titles, key points and case.
 */
export function lessonObjectives(lesson: Lesson): Objective[] {
  const written = writtenObjectives(lesson);
  const list = written.length >= MIN_OBJECTIVES ? written : derivedObjectives(lesson);
  return list.slice(0, MAX_OBJECTIVES);
}
