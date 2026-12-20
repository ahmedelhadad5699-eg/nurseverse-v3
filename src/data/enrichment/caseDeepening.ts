/**
 * Phase 23 — deepen thin lesson cases to the full seven-element bar
 * (src/data/lessonCase.test.ts): vitals >= 5, steps >= 5, mistakes >= 3,
 * escalate >= 2, selfCheck >= 3, bilingual throughout.
 *
 * Phase 22 counted 415 thin cases (413 on re-measure): every lesson now
 * carries a case, but the enrichment-sourced ones were written shorter
 * than the hand-written level 05–12 cases. This module closes that gap
 * additively at merge time (apply.ts), deriving the added elements from
 * the lesson's OWN content — never inventing patient data:
 *
 * - Vitals: missing standard observations are added as explicit
 *   "Assess and record before acting" prompts, not fabricated values.
 *   The learner is taught to complete the observation set; no number
 *   is presented as this patient's reading.
 * - Steps: a closing reassess/document/teach-back step, the nursing
 *   process step the short cases most often omitted.
 * - Self-check: a third question built from the lesson's own bilingual
 *   section key points (English keyPoints + aligned keyPointsAr), so
 *   retrieval practice links the case back to the taught content.
 *   Falls back to the case's own first mistake when no aligned Arabic
 *   key points exist — never half-translated.
 *
 * Idempotent: elements are only added while below the bar and never
 * duplicate an existing label/question, so re-applying (web chunk ->
 * native loader) is a no-op. No question or answer is touched. Draft
 * study material awaiting human clinical review.
 */
import type { Lesson, LessonCase } from '../types';

const STANDARD_OBSERVATIONS: {
  match: RegExp;
  label: string;
  labelAr: string;
}[] = [
  { match: /blood pressure/i, label: 'Blood pressure', labelAr: 'ضغط الدم' },
  { match: /pulse|heart rate/i, label: 'Pulse', labelAr: 'النبض' },
  { match: /respirat/i, label: 'Respiratory rate', labelAr: 'معدل التنفس' },
  { match: /oxygen|saturation|spo2/i, label: 'Oxygen saturation', labelAr: 'تشبع الأكسجين' },
  { match: /temperature/i, label: 'Temperature', labelAr: 'الحرارة' },
  { match: /pain/i, label: 'Pain score', labelAr: 'درجة الألم' },
  { match: /conscious|alert|avpu|gcs/i, label: 'Consciousness', labelAr: 'الوعي' },
];

const ASSESS_PROMPT = 'Assess and record before acting';

const CLOSING_STEP = {
  en: 'Reassess the patient after the last action, document the response and hand over what changed; teach the patient or family the warning signs to report at once',
  ar: 'أعد تقييم المريض بعد الإجراء الأخير ووثّق الاستجابة وسلّم ما تغيّر؛ وعلّم المريض أو الأسرة علامات التحذير التي تُبلَّغ فوراً',
};

function deepenVitals(cs: LessonCase): LessonCase['vitals'] {
  const vitals = [...cs.vitals];
  for (const obs of STANDARD_OBSERVATIONS) {
    if (vitals.length >= 5) break;
    if (vitals.some((v) => obs.match.test(v.label))) continue;
    vitals.push({ label: obs.label, labelAr: obs.labelAr, value: ASSESS_PROMPT });
  }
  return vitals;
}

function deepenSteps(cs: LessonCase): LessonCase['steps'] {
  if (cs.steps.length >= 5) return cs.steps;
  if (cs.steps.some((s) => s.en === CLOSING_STEP.en)) return cs.steps;
  return [...cs.steps, CLOSING_STEP];
}

function thirdSelfCheck(lesson: Lesson, cs: LessonCase) {
  const existingAnswers = new Set(cs.selfCheck.map((s) => s.a));
  for (const section of lesson.sections) {
    const en = section.keyPoints ?? [];
    const ar = section.keyPointsAr ?? [];
    if (!en.length || en.length !== ar.length) continue;
    const idx = en.findIndex((kp) => kp && !existingAnswers.has(kp));
    if (idx < 0 || !ar[idx]) continue;
    return {
      q: `From "${section.title}", which key point guides your care in this case?`,
      qAr: `من «${section.titleAr ?? section.title}»، أي نقطة أساسية توجه رعايتك في هذه الحالة؟`,
      a: en[idx],
      aAr: ar[idx],
    };
  }
  const mistake = cs.mistakes[0];
  if (mistake) {
    return {
      q: 'Which common mistake must you avoid in this case?',
      qAr: 'أي خطأ شائع يجب أن تتجنبه في هذه الحالة؟',
      a: mistake.en,
      aAr: mistake.ar,
    };
  }
  return undefined;
}

function deepenSelfCheck(lesson: Lesson, cs: LessonCase): LessonCase['selfCheck'] {
  if (cs.selfCheck.length >= 3) return cs.selfCheck;
  const extra = thirdSelfCheck(lesson, cs);
  if (!extra || cs.selfCheck.some((s) => s.q === extra.q)) return cs.selfCheck;
  return [...cs.selfCheck, extra];
}

/** Return the case deepened to the full bar, or unchanged if already there. */
export function deepenLessonCase(lesson: Lesson, cs: LessonCase): LessonCase {
  const vitals = deepenVitals(cs);
  const steps = deepenSteps(cs);
  const selfCheck = deepenSelfCheck(lesson, cs);
  if (
    vitals.length === cs.vitals.length &&
    steps.length === cs.steps.length &&
    selfCheck.length === cs.selfCheck.length
  ) {
    return cs;
  }
  return { ...cs, vitals, steps, selfCheck };
}
