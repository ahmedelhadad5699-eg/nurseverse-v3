/**
 * NurseVerse V3 — Phase 21: flashcards derived from every lesson.
 *
 * Root cause treated: the platform had exactly 5 hand-written decks
 * (62 cards) against 751 lessons, so spaced repetition covered almost
 * none of the curriculum. Every lesson already carries bilingual
 * section key points; this module turns each section into one
 * retrieval-practice card — front asks the learner to recall the
 * section's key points, back is the lesson's own key points verbatim
 * (English first, Arabic underneath). No content is invented, no
 * question/answer is changed, and card ids are stable
 * (`lfc-<lessonId>-<sectionIndex>`) so FSRS review state and deck
 * mastery survive content reordering of other lessons.
 *
 * Expansion (owner order 2026-12-11, alongside the 20,000-question
 * bank): each lesson deck also carries one cloze-style card per
 * bilingual key point (front cues the section and the point's opening
 * words, back is the point verbatim), the case's self-check Q/A
 * verbatim, and one list card each for the case's escalation
 * findings, common mistakes and ordered care-plan steps. That takes
 * lesson decks from 3,048 cards to roughly 16,800, all derived at
 * open time from content already loaded.
 *
 * Honest limits: a section whose Arabic key points are missing or
 * misaligned with the English ones is skipped rather than shown
 * half-translated (44 of 3,092 sections at Phase 21), and the deck is
 * derived at open time from the lesson chunk the learner already
 * loads — nothing is added to the web JS bundle.
 */
import type { FlashcardDeck, Lesson } from './types';

/** Deck id prefix for lesson-derived decks: `lesson:<lessonId>`. */
export const LESSON_DECK_PREFIX = 'lesson:';

export function lessonDeckId(lessonId: string): string {
  return `${LESSON_DECK_PREFIX}${lessonId}`;
}

/** Lesson id inside a lesson-deck id, or null for a hand-written deck. */
export function lessonIdFromDeckId(deckId: string): string | null {
  if (!deckId.startsWith(LESSON_DECK_PREFIX)) return null;
  const id = deckId.slice(LESSON_DECK_PREFIX.length).trim();
  return id.length > 0 ? id : null;
}

function openingWords(text: string, count: number): string {
  const words = text.trim().split(/\s+/);
  return words.length <= count ? text.trim() : `${words.slice(0, count).join(' ')} …`;
}

/**
 * Section key-point list cards (original Phase 21 ids, unchanged so
 * FSRS state survives), plus per-key-point cloze cards and the
 * clinical case's self-check / escalation / mistakes / steps cards.
 * Returns a deck even when some sections were skipped;
 * `skippedSections` says how many, so callers can be honest instead
 * of implying full cover.
 */
export function lessonFlashcardDeck(lesson: Lesson): {
  deck: FlashcardDeck;
  skippedSections: number;
} {
  const cards: FlashcardDeck['cards'] = [];
  let skippedSections = 0;
  lesson.sections.forEach((section, index) => {
    const en = (section.keyPoints ?? []).map((p) => p.trim()).filter(Boolean);
    const ar = (section.keyPointsAr ?? []).map((p) => p.trim()).filter(Boolean);
    if (en.length === 0 || ar.length !== en.length) {
      skippedSections += 1;
      return;
    }
    cards.push({
      id: `lfc-${lesson.id}-${index}`,
      front: `Recall — ${section.title}: what are the key points?`,
      frontAr: section.titleAr
        ? `استرجع — ${section.titleAr}: ما النقاط الأساسية؟`
        : undefined,
      back: en.map((p) => `• ${p}`).join('\n'),
      backAr: ar.map((p) => `• ${p}`).join('\n'),
    });
    en.forEach((point, pointIndex) => {
      cards.push({
        id: `lfc-${lesson.id}-kp-${index}-${pointIndex}`,
        front: `${section.title} — complete the key point: “${openingWords(point, 4)}”`,
        frontAr: section.titleAr
          ? `${section.titleAr} — أكمل النقطة الأساسية: «${openingWords(ar[pointIndex], 4)}»`
          : undefined,
        back: `${point}\n(${section.title} — ${lesson.title})`,
        backAr: `${ar[pointIndex]}\n(${section.titleAr ?? section.title})`,
      });
    });
  });
  const cs = lesson.caseStudy;
  if (cs) {
    cs.selfCheck.forEach((check, i) => {
      cards.push({
        id: `lfc-${lesson.id}-self-${i}`,
        front: `Case self-check — ${check.q}`,
        frontAr: `تحقق ذاتي من الحالة — ${check.qAr}`,
        back: `${check.a}\n${cs.reasoningEn.split(/(?<=[.!؟])\s+/)[0] ?? ''}`,
        backAr: `${check.aAr}\n${cs.reasoningAr.split(/(?<=[.!؟])\s+/)[0] ?? ''}`,
      });
    });
    if (cs.escalate.length > 0) {
      cards.push({
        id: `lfc-${lesson.id}-esc`,
        front: `Case: ${cs.patient} — which findings mean stop the routine and escalate?`,
        frontAr: `الحالة: ${cs.patientAr} — أي علامات تعني إيقاف الروتين والتصعيد؟`,
        back: cs.escalate.map((item) => `• ${item.en}`).join('\n'),
        backAr: cs.escalate.map((item) => `• ${item.ar}`).join('\n'),
      });
    }
    if (cs.mistakes.length > 0) {
      cards.push({
        id: `lfc-${lesson.id}-mis`,
        front: `Case: ${cs.patient} — which common mistakes must the nurse avoid?`,
        frontAr: `الحالة: ${cs.patientAr} — أي أخطاء شائعة يجب على الممرض تجنبها؟`,
        back: cs.mistakes.map((item) => `• ${item.en}`).join('\n'),
        backAr: cs.mistakes.map((item) => `• ${item.ar}`).join('\n'),
      });
    }
    if (cs.steps.length > 0) {
      cards.push({
        id: `lfc-${lesson.id}-steps`,
        front: `Case: ${cs.patient} — recall the ordered nursing care-plan steps.`,
        frontAr: `الحالة: ${cs.patientAr} — استرجع خطوات خطة الرعاية التمريضية بالترتيب.`,
        back: cs.steps.map((item, i) => `${i + 1}. ${item.en}`).join('\n'),
        backAr: cs.steps.map((item, i) => `${i + 1}. ${item.ar}`).join('\n'),
      });
    }
  }
  return {
    deck: {
      id: lessonDeckId(lesson.id),
      title: `${lesson.title} — Flashcards`,
      titleAr: lesson.subtitleAr,
      description: `Retrieval practice from the key points and clinical case of "${lesson.title}".`,
      descriptionAr: 'تدريب استرجاع من النقاط الأساسية والحالة السريرية لهذا الدرس.',
      cards,
    },
    skippedSections,
  };
}
