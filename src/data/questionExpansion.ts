/**
 * Mastery Expansion question bank (owner order 2026-12-11: raise the
 * bank beyond 20,000 questions).
 *
 * The hand-authored bank is 8,746 questions in 731 sets. This module
 * adds up to 24 further questions per lesson — one "Mastery Expansion" set
 * per lesson (751 sets; only lessons whose own source pool is smaller
 * carry fewer) — built ONLY from each lesson's own already
 * published bilingual content:
 *
 *   - the clinical case's self-check questions (authored Q/A verbatim),
 *   - its escalation findings, common mistakes and care-plan steps,
 *   - the sections' bilingual key points.
 *
 * Nothing clinical is invented: every correct option, explanation and
 * rationale is the lesson's own text; distractors are other items from
 * the SAME lesson (a care step against a common mistake, a key point
 * from another section), chosen length-matched so the longest option
 * is not a cue, and each wrong option's rationale says what it
 * actually is. Stems are anchored to the lesson/case/section so a
 * true-but-other-topic option is unambiguously not the answer asked
 * for. Like the rest of the bank this is draft study material
 * awaiting human clinical review; the set description says so.
 *
 * Generation is per-lesson and deterministic (stable ids
 * `qexp-<lessonId>-<type>-<n>`), so the catalog, the native loaders
 * and the web runtime (repository normalize, from the lesson chunk
 * already downloaded) all produce identical sets with zero extra
 * bytes in the content chunks.
 */
import type { Lesson, QuizQuestion, QuizSet } from './types';

export const EXPANSION_SET_PREFIX = 'quiz-exp-';
export const EXPANSION_QUESTION_PREFIX = 'qexp-';
/** Expansion questions generated across all 751 lessons (pinned by tests). */
export const EXPANSION_QUESTION_TOTAL = 18024;

interface Item {
  en: string;
  ar: string;
  /** Where this item belongs, for wrong-option rationales. */
  homeEn: string;
  homeAr: string;
}

function hash(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i += 1) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function norm(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9\u0600-\u06ff ]/g, ' ').replace(/\s+/g, ' ').trim();
}

function tokenSet(text: string): Set<string> {
  return new Set(norm(text).split(' ').filter((w) => w.length > 3));
}

function overlap(a: Set<string>, b: Set<string>): number {
  if (a.size === 0 || b.size === 0) return 0;
  let shared = 0;
  a.forEach((w) => {
    if (b.has(w)) shared += 1;
  });
  return shared / Math.min(a.size, b.size);
}

/**
 * Pick 3 distractors for `correct` from `pool`: distinct, not a
 * near-duplicate of the correct option or of each other, and
 * length-matched (preferring a mix of one longer, one similar, one
 * shorter) so option length does not cue the answer.
 */
function pickDistractors(correct: Item, pool: Item[], seed: string): Item[] {
  const correctNorm = norm(correct.en);
  const correctTokens = tokenSet(correct.en);
  const seen = new Set<string>([correctNorm]);
  const candidates = pool
    .filter((item) => {
      const n = norm(item.en);
      if (!n || seen.has(n)) return false;
      seen.add(n);
      return overlap(correctTokens, tokenSet(item.en)) < 0.75;
    })
    .map((item) => ({
      item,
      diff: item.en.length - correct.en.length,
      jitter: hash(`${seed}:${item.en}`) % 17,
    }))
    .sort((a, b) => Math.abs(a.diff) + a.jitter - (Math.abs(b.diff) + b.jitter));
  const picked: Item[] = [];
  const take = (pred: (diff: number) => boolean) => {
    const found = candidates.find(
      (c) => !picked.includes(c.item) && pred(c.diff),
    );
    if (found) picked.push(found.item);
  };
  take((d) => d > 4);
  take((d) => Math.abs(d) <= 24);
  take((d) => d < -4);
  for (const c of candidates) {
    if (picked.length >= 3) break;
    if (!picked.includes(c.item)) picked.push(c.item);
  }
  return picked.slice(0, 3);
}

function firstSentences(text: string, count: number): string {
  const trimmed = (text ?? '').trim();
  const parts = trimmed.match(/[^.!؟]+[.!؟]+/g);
  if (!parts || parts.length === 0) return trimmed;
  return parts.slice(0, count).join(' ').trim();
}

interface BuiltQuestion {
  question: string;
  questionAr: string;
  correct: Item;
  distractors: Item[];
  explanation: string;
  explanationAr: string;
  vignette?: string;
  vignetteAr?: string;
  /** Rationale for a wrong option, given the distractor item. */
  wrongWhy: (item: Item) => { en: string; ar: string };
}

function toQuestion(id: string, built: BuiltQuestion): QuizQuestion | null {
  if (built.distractors.length < 3) return null;
  const options = [built.correct, ...built.distractors.slice(0, 3)];
  const correctIndex = hash(id) % 4;
  const ordered = [...options];
  const [correct] = ordered.splice(0, 1);
  ordered.splice(correctIndex, 0, correct);
  return {
    id,
    question: built.question,
    questionAr: built.questionAr,
    options: ordered.map((o) => o.en),
    optionsAr: ordered.map((o) => o.ar),
    correctIndex,
    explanation: built.explanation,
    explanationAr: built.explanationAr,
    ...(built.vignette
      ? { vignette: built.vignette, vignetteAr: built.vignetteAr }
      : {}),
    optionRationales: ordered.map((o) =>
      o === correct
        ? {
            en: `Correct — ${built.explanation}`,
            ar: `صحيح — ${built.explanationAr}`,
          }
        : built.wrongWhy(o),
    ),
  };
}

/** Expansion set for one lesson, or null when it has no case/key points. */
export function expansionSetForLesson(lesson: Lesson): QuizSet | null {
  const cs = lesson.caseStudy;
  const keyPoints: (Item & { sectionTitle: string; sectionTitleAr: string; bodyEn: string; bodyAr: string })[] = [];
  lesson.sections.forEach((section) => {
    const en = (section.keyPoints ?? []).map((p) => p.trim()).filter(Boolean);
    const ar = (section.keyPointsAr ?? []).map((p) => p.trim()).filter(Boolean);
    if (en.length === 0 || ar.length !== en.length) return;
    en.forEach((point, i) => {
      keyPoints.push({
        en: point,
        ar: ar[i],
        homeEn: `a key point of “${section.title}”`,
        homeAr: `نقطة أساسية من «${section.titleAr ?? section.title}»`,
        sectionTitle: section.title,
        sectionTitleAr: section.titleAr ?? section.title,
        bodyEn: section.bodyEn,
        bodyAr: section.bodyAr,
      });
    });
  });
  if (!cs && keyPoints.length === 0) return null;

  const steps: Item[] = (cs?.steps ?? []).map((s) => ({
    en: s.en,
    ar: s.ar,
    homeEn: 'a correct care-plan step in this case',
    homeAr: 'خطوة صحيحة في خطة رعاية هذه الحالة',
  }));
  const mistakes: Item[] = (cs?.mistakes ?? []).map((s) => ({
    en: s.en,
    ar: s.ar,
    homeEn: 'a common mistake to avoid in this case',
    homeAr: 'خطأ شائع يجب تجنبه في هذه الحالة',
  }));
  const escalate: Item[] = (cs?.escalate ?? []).map((s) => ({
    en: s.en,
    ar: s.ar,
    homeEn: 'an escalation finding in this case',
    homeAr: 'علامة تصعيد في هذه الحالة',
  }));
  const reasoningEn = cs ? firstSentences(cs.reasoningEn, 2) : '';
  const reasoningAr = cs ? firstSentences(cs.reasoningAr, 2) : '';
  const vignette = cs?.patient;
  const vignetteAr = cs?.patientAr;

  const queues: { type: string; items: BuiltQuestion[] }[] = [];

  if (cs) {
    queues.push({
      type: 'self',
      items: cs.selfCheck.map((check, i) => {
        const correct: Item = {
          en: check.a,
          ar: check.aAr,
          homeEn: 'the answer to this self-check question',
          homeAr: 'إجابة سؤال التحقق الذاتي هذا',
        };
        const others: Item[] = cs.selfCheck
          .filter((_, j) => j !== i)
          .map((other) => ({
            en: other.a,
            ar: other.aAr,
            homeEn: `the answer to “${other.q}”`,
            homeAr: `إجابة «${other.qAr}»`,
          }));
        return {
          question: `In the “${lesson.title}” case: ${check.q}`,
          questionAr: `في حالة «${lesson.subtitleAr || lesson.title}»: ${check.qAr}`,
          correct,
          distractors: pickDistractors(correct, [...others, ...keyPoints, ...steps, ...mistakes], `${lesson.id}-self-${i}`),
          explanation: `${check.a} ${reasoningEn}`,
          explanationAr: `${check.aAr} ${reasoningAr}`,
          vignette,
          vignetteAr,
          wrongWhy: (item) => ({
            en: `Not this question's answer — that is ${item.homeEn}. Re-read the question and match it to the case reasoning.`,
            ar: `ليست إجابة هذا السؤال — هذه ${item.homeAr}. أعد قراءة السؤال وطابقه مع منطق الحالة.`,
          }),
        };
      }),
    });

    queues.push({
      type: 'esc',
      items: escalate.map((finding, i) => ({
        question: [
          `In the “${lesson.title}” case, which finding means stop the routine and escalate for help?`,
          `A nurse is caring for the patient in “${lesson.title}”. Which finding requires escalation rather than routine care?`,
          `During the “${lesson.title}” case, which change should make the nurse call for urgent help?`,
        ][i % 3] + (i >= 3 ? ' (Another part of the same case.)' : ''),
        questionAr: [
          `في حالة «${lesson.subtitleAr || lesson.title}»، أي علامة تعني إيقاف الروتين والتصعيد لطلب المساعدة؟`,
          `ممرض يرعى المريض في «${lesson.subtitleAr || lesson.title}». أي علامة تتطلب التصعيد لا الرعاية الروتينية؟`,
          `أثناء حالة «${lesson.subtitleAr || lesson.title}»، أي تغير يجب أن يجعل الممرض يطلب مساعدة عاجلة؟`,
        ][i % 3] + (i >= 3 ? ' (جزء آخر من نفس الحالة.)' : ''),
        correct: finding,
        distractors: pickDistractors(finding, [...steps, ...keyPoints], `${lesson.id}-esc-${i}`),
        explanation: `Escalate when: ${finding.en} ${reasoningEn}`,
        explanationAr: `صعّد عند: ${finding.ar} ${reasoningAr}`,
        vignette,
        vignetteAr,
        wrongWhy: (item) => ({
          en: `Not an escalation finding — that is ${item.homeEn}. Escalation is for findings that make the routine unsafe.`,
          ar: `ليست علامة تصعيد — هذه ${item.homeAr}. التصعيد للعلامات التي تجعل الروتين غير آمن.`,
        }),
      })),
    });

    queues.push({
      type: 'mis',
      items: mistakes.map((mistake, i) => ({
        question: [
          `In the “${lesson.title}” case, which action is a common mistake the nurse must avoid?`,
          `Which of these would be a practice mistake in the “${lesson.title}” case?`,
          `A student nurse is helping in “${lesson.title}”. Which action should the supervising nurse correct?`,
        ][i % 3] + (i >= 3 ? ' (Another part of the same case.)' : ''),
        questionAr: [
          `في حالة «${lesson.subtitleAr || lesson.title}»، أي تصرف خطأ شائع يجب على الممرض تجنبه؟`,
          `أي مما يلي يُعد خطأ في الممارسة في حالة «${lesson.subtitleAr || lesson.title}»؟`,
          `طالب تمريض يساعد في «${lesson.subtitleAr || lesson.title}». أي تصرف يجب على الممرض المشرف تصحيحه؟`,
        ][i % 3] + (i >= 3 ? ' (جزء آخر من نفس الحالة.)' : ''),
        correct: mistake,
        distractors: pickDistractors(mistake, steps, `${lesson.id}-mis-${i}`),
        explanation: `Avoid: ${mistake.en} ${reasoningEn}`,
        explanationAr: `تجنب: ${mistake.ar} ${reasoningAr}`,
        vignette,
        vignetteAr,
        wrongWhy: (item) => ({
          en: `That is ${item.homeEn}, so it is what to do — not the mistake.`,
          ar: `هذه ${item.homeAr}، فهي ما يجب فعله — وليست الخطأ.`,
        }),
      })),
    });

    queues.push({
      type: 'step',
      items: steps.map((step, i) => ({
        question: [
          `In the “${lesson.title}” case, which action belongs in the nursing care plan?`,
          `Which nursing action is part of the care plan for the patient in “${lesson.title}”?`,
          `Planning care in “${lesson.title}”, which action should the nurse include?`,
        ][i % 3] + (i >= 3 ? ' (Another part of the same case.)' : ''),
        questionAr: [
          `في حالة «${lesson.subtitleAr || lesson.title}»، أي تصرف ينتمي إلى خطة الرعاية التمريضية؟`,
          `أي إجراء تمريضي جزء من خطة رعاية المريض في «${lesson.subtitleAr || lesson.title}»؟`,
          `عند تخطيط الرعاية في «${lesson.subtitleAr || lesson.title}»، أي تصرف يجب أن يدرجه الممرض؟`,
        ][i % 3] + (i >= 3 ? ' (جزء آخر من نفس الحالة.)' : ''),
        correct: step,
        distractors: pickDistractors(step, mistakes, `${lesson.id}-step-${i}`),
        explanation: `Care-plan step: ${step.en} ${reasoningEn}`,
        explanationAr: `خطوة في خطة الرعاية: ${step.ar} ${reasoningAr}`,
        vignette,
        vignetteAr,
        wrongWhy: (item) => ({
          en: `That is ${item.homeEn} — doing it would work against the care plan.`,
          ar: `هذا ${item.homeAr} — وفعله يعمل ضد خطة الرعاية.`,
        }),
      })),
    });
  }

  queues.push({
    type: 'kp',
    items: keyPoints.map((point, i) => {
      const others = keyPoints.filter((p) => p.sectionTitle !== point.sectionTitle);
      const explanation = firstSentences(point.bodyEn, 2);
      const explanationAr = firstSentences(point.bodyAr, 2);
      return {
        question: [
          `Which statement correctly captures “${point.sectionTitle}” in “${lesson.title}”?`,
          `A student is revising “${point.sectionTitle}” from “${lesson.title}”. Which key point belongs to that section?`,
          `Which of these is a key point of “${point.sectionTitle}” in “${lesson.title}”?`,
        ][i % 3] + (i >= 3 ? ' (Another part of the same case.)' : ''),
        questionAr: [
          `أي عبارة تعبّر بدقة عن «${point.sectionTitleAr}» في درس «${lesson.subtitleAr || lesson.title}»؟`,
          `طالب يراجع «${point.sectionTitleAr}» من درس «${lesson.subtitleAr || lesson.title}». أي نقطة أساسية تنتمي إلى هذا القسم؟`,
          `أي مما يلي نقطة أساسية في «${point.sectionTitleAr}» في درس «${lesson.subtitleAr || lesson.title}»؟`,
        ][i % 3] + (i >= 3 ? ' (جزء آخر من نفس الحالة.)' : ''),
        correct: point,
        distractors: pickDistractors(point, others, `${lesson.id}-kp-${i}`),
        explanation,
        explanationAr,
        wrongWhy: (item) => ({
          en: `That is ${item.homeEn}, not “${point.sectionTitle}”. Match each key point to its own section.`,
          ar: `هذه ${item.homeAr}، وليست من «${point.sectionTitleAr}». طابق كل نقطة أساسية مع قسمها.`,
        }),
      };
    }),
  });

  if (cs && steps.length >= 4) {
    queues.push({
      type: 'seq',
      items: steps.slice(0, -1).map((step, i) => {
        const next = steps[i + 1];
        return {
          question: `In the “${lesson.title}” case, after “${step.en}”, which care-plan action comes next?`,
          questionAr: `في حالة «${lesson.subtitleAr || lesson.title}»، بعد «${step.ar}»، أي إجراء في خطة الرعاية يأتي تالياً؟`,
          correct: next,
          distractors: pickDistractors(next, steps.filter((_, j) => j !== i + 1), `${lesson.id}-seq-${i}`),
          explanation: `The care plan is ordered: “${step.en}” is followed by “${next.en}” ${reasoningEn}`,
          explanationAr: `خطة الرعاية مرتبة: «${step.ar}» يتبعها «${next.ar}» ${reasoningAr}`,
          vignette,
          vignetteAr,
          wrongWhy: (item) => ({
            en: `That is ${item.homeEn}, but it is not the next step after the action named in the question. Follow the care-plan order.`,
            ar: `هذه ${item.homeAr}، لكنها ليست الخطوة التالية بعد الإجراء المذكور في السؤال. اتبع ترتيب خطة الرعاية.`,
          }),
        };
      }),
    });
  }

  const sectionItems = lesson.sections
    .filter((section) => section.titleAr && (section.keyPoints?.length ?? 0) > 0)
    .map((section) => ({
      section,
      item: {
        en: section.title,
        ar: section.titleAr as string,
        homeEn: `the section “${section.title}”`,
        homeAr: `قسم «${section.titleAr}»`,
      } as Item,
    }));
  if (sectionItems.length >= 4) {
    queues.push({
      type: 'sec',
      items: sectionItems.map(({ section, item }, i) => {
        const pointEn = section.keyPoints[0];
        const pointAr = section.keyPointsAr?.[0] ?? pointEn;
        return {
          question: `In “${lesson.title}”, the key point “${pointEn}” belongs to which section?`,
          questionAr: `في درس «${lesson.subtitleAr || lesson.title}»، النقطة الأساسية «${pointAr}» تنتمي إلى أي قسم؟`,
          correct: item,
          distractors: pickDistractors(item, sectionItems.filter((_, j) => j !== i).map((x) => x.item), `${lesson.id}-sec-${i}`),
          explanation: `That key point is taught in “${section.title}”. ${firstSentences(section.bodyEn, 2)}`,
          explanationAr: `تُدرَّس هذه النقطة الأساسية في «${section.titleAr}». ${firstSentences(section.bodyAr, 2)}`,
          wrongWhy: (other) => ({
            en: `No — that is ${other.homeEn}. The quoted key point is taught in “${section.title}”.`,
            ar: `لا — هذا ${other.homeAr}. النقطة الأساسية المقتبسة تُدرَّس في «${section.titleAr}».`,
          }),
        };
      }),
    });
  }

  // Round-robin across all seven types (self-check, escalation,
  // mistakes, care steps, key points, care-plan sequence, section
  // identification), at most 4 per type in the first pass and filling
  // from whatever remains when a type runs short, so every lesson
  // reaches its target from its own pool with balanced coverage.
  const target = 24;
  const questions: QuizQuestion[] = [];
  const cursors = queues.map(() => 0);
  let progressed = true;
  while (questions.length < target && progressed) {
    progressed = false;
    for (let qi = 0; qi < queues.length && questions.length < target; qi += 1) {
      const queue = queues[qi];
      // At most 3 per type in the first pass; later passes fill gaps.
      const takenFromType = questions.filter((q) =>
        q.id.startsWith(`${EXPANSION_QUESTION_PREFIX}${lesson.id}-${queue.type}-`),
      ).length;
      const passCap = cursors.every((c, j) => c >= Math.min(4, queues[j].items.length)) ? Infinity : 4;
      if (takenFromType >= passCap) continue;
      while (cursors[qi] < queue.items.length) {
        const index = cursors[qi];
        cursors[qi] += 1;
        const built = toQuestion(
          `${EXPANSION_QUESTION_PREFIX}${lesson.id}-${queue.type}-${index}`,
          queue.items[index],
        );
        if (built) {
          questions.push(built);
          progressed = true;
          break;
        }
      }
    }
  }
  if (questions.length === 0) return null;

  return {
    id: `${EXPANSION_SET_PREFIX}${lesson.id}`,
    title: `${lesson.title} — Mastery Expansion`,
    titleAr: lesson.subtitleAr
      ? `${lesson.subtitleAr} — توسعة الإتقان`
      : 'توسعة الإتقان',
    description: `${questions.length} extra questions built from this lesson's own bilingual key points and clinical case (self-check, escalation, mistakes, care steps), each with per-option bilingual explanations. Draft study material awaiting clinician review.`,
    descriptionAr: `${questions.length} سؤالاً إضافياً مبنياً من النقاط الأساسية والحالة السريرية لهذا الدرس باللغتين، مع شرح ثنائي اللغة لكل اختيار. مادة دراسة بانتظار مراجعة سريرية بشرية.`,
    category: 'Mastery Expansion',
    level: lesson.level,
    lessonId: lesson.id,
    questions,
  };
}

/** One expansion set per lesson that has source material. */
export function expansionSetsForLessons(lessons: Lesson[]): QuizSet[] {
  const sets: QuizSet[] = [];
  for (const lesson of lessons) {
    const set = expansionSetForLesson(lesson);
    if (set) sets.push(set);
  }
  return sets;
}

export function isExpansionSetId(id: string): boolean {
  return id.startsWith(EXPANSION_SET_PREFIX);
}
