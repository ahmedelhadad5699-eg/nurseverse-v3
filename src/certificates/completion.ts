/**
 * Certificates of completion — Phase 22.
 *
 * A completion certificate is a live, honest record of lessons the learner
 * has marked complete in NurseVerse. It is deliberately separate from the
 * competency certificate in src/engine/certificate.ts:
 *
 * - Earned only when *every* curriculum lesson in a level is complete.
 *   Curriculum lessons are the stable `NV-Lxx-yyy` ids (718 across the
 *   18 levels); the 33 legacy/specialty lessons are extra openable content
 *   and neither block nor inflate a level denominator (AGENTS.md rule 5).
 * - Derived from real progress at render time. Nothing is stored, dated
 *   back, or issued remotely here, so resetting progress honestly removes
 *   the record — the UI must say so rather than imply a permanent award.
 * - NON-accredited. It carries no CPD/CME hours, no licence, registration,
 *   regulatory standing, proctoring, or identity verification claim.
 */

export interface CompletionDefinition {
  /** Stable id, e.g. 'completion-L01' or 'completion-program'. */
  id: string;
  kind: 'level' | 'program';
  /** Display level number (teaching order); undefined for the program. */
  level?: number;
  /** Stable curriculum level id (L01..L18); undefined for the program. */
  levelId?: string;
  title: string;
  titleAr: string;
  version: string;
}

export interface CompletionLessonRef {
  id: string;
  /** Display level number, as in LESSON_INDEX. */
  level: number;
  levelName: string;
}

export interface CompletionResult {
  definition: CompletionDefinition;
  /** Curriculum lessons in scope (denominator). */
  total: number;
  /** Of those, how many are in the learner's completed set. */
  completed: number;
  remaining: number;
  /** 0-100, floored so 99.6% never reads as complete. */
  percent: number;
  /** True only for a non-empty scope with every lesson complete. */
  earned: boolean;
  /** First incomplete curriculum lesson id in scope, for a real next step. */
  nextLessonId?: string;
}

export const COMPLETION_DISCLAIMER_EN =
  'Certificate of completion issued by NurseVerse from lessons marked complete in the app. ' +
  'It is non-accredited: it awards no CPD/CME hours and is not a nursing licence, registration, ' +
  'regulatory credential, or proof of fitness to practise. Completion is self-recorded in the app ' +
  'and is not proctored or identity-verified.';

export const COMPLETION_DISCLAIMER_AR =
  'شهادة إتمام صادرة من NurseVerse بناءً على الدروس المسجَّلة كمكتملة داخل التطبيق. ' +
  'وهي غير معتمدة: لا تمنح ساعات تطوير مهني مستمر (CPD/CME)، وليست ترخيصاً لمزاولة التمريض ' +
  'ولا تسجيلاً مهنياً ولا اعتماداً تنظيمياً ولا إثباتاً للأهلية للممارسة. ' +
  'الإتمام مسجَّل ذاتياً داخل التطبيق، وليس مراقَباً ولا موثَّق الهوية.';

const CURRICULUM_LESSON_ID = /^NV-L\d{2}-\d{3}$/;

export function isCurriculumLessonId(id: string): boolean {
  return CURRICULUM_LESSON_ID.test(id);
}

/**
 * Evaluate every definition against real progress. Unknown completed ids
 * and legacy/specialty lessons are ignored; duplicate lesson rows count
 * once. An empty scope is never "earned" (no vacuous certificates).
 */
export function evaluateCompletion(
  definitions: readonly CompletionDefinition[],
  lessons: readonly CompletionLessonRef[],
  completedLessonIds: ReadonlySet<string> | readonly string[],
): CompletionResult[] {
  const completed = new Set(completedLessonIds);
  const seen = new Set<string>();
  const curriculum = lessons.filter((lesson) => {
    if (!isCurriculumLessonId(lesson.id) || seen.has(lesson.id)) return false;
    seen.add(lesson.id);
    return true;
  });

  return definitions.map((definition) => {
    const scope =
      definition.kind === 'program'
        ? curriculum
        : curriculum.filter((lesson) => lesson.level === definition.level);
    const done = scope.filter((lesson) => completed.has(lesson.id));
    const total = scope.length;
    const next = scope.find((lesson) => !completed.has(lesson.id));
    return {
      definition,
      total,
      completed: done.length,
      remaining: total - done.length,
      percent: total === 0 ? 0 : Math.floor((done.length / total) * 100),
      earned: total > 0 && done.length === total,
      nextLessonId: next?.id,
    };
  });
}

/** Bilingual share text for an earned record; refuses unearned claims. */
export function completionShareText(
  result: CompletionResult,
  learnerName: string,
): { title: string; text: string } | null {
  if (!result.earned) return null;
  const name = learnerName.trim();
  const who = name ? `${name} completed` : 'I completed';
  const title = `NurseVerse Certificate of Completion — ${result.definition.title}`;
  const text =
    `${who} ${result.definition.title} on NurseVerse ` +
    `(${result.completed}/${result.total} curriculum lessons marked complete in the app). ` +
    'Non-accredited certificate of completion — no CPD/CME hours, licence, or registration. ' +
    `أتممتُ ${result.definition.titleAr} على NurseVerse ` +
    `(${result.completed}/${result.total} من دروس المنهج المسجَّلة كمكتملة داخل التطبيق). ` +
    'شهادة إتمام غير معتمدة — بلا ساعات تطوير مهني ولا ترخيص ولا تسجيل مهني.';
  return { title, text };
}
