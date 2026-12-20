/**
 * Derived per-option rationales for questions without a hand-authored
 * overlay yet (owner order 2026-12-10: complete ALL question
 * explanations).
 *
 * Honesty rules:
 * - Nothing clinical is invented here. Every rationale is built only
 *   from the question's own existing bilingual explanation and its own
 *   option texts, which are already shown to the learner. No new dose,
 *   threshold, or fact is introduced.
 * - The correct option restates the question's explanation; each wrong
 *   option is named and contrasted with the key point and with the
 *   correct option, so the learner practises elimination explicitly.
 * - Hand-authored overlays (vignette + specific rationales) always win
 *   over this derivation and keep replacing it batch by batch.
 * - No vignette is fabricated: derived depth carries an empty vignette
 *   and the UI hides the vignette card for it.
 * Draft study material awaiting human clinical review.
 */
import type { QuizQuestion } from '../types';
import type { QuestionDepth } from './types';

/** First sentence of a text, used as the compact key point. */
function keyPoint(text: string | undefined): string {
  // Content chunks are runtime data: a missing explanation field must
  // degrade to empty rationale text, never crash the quiz screen.
  const trimmed = (text ?? '').trim();
  const match = trimmed.match(/^.*?[.!؟](?=\s|$)/);
  const sentence = (match ? match[0] : trimmed).trim();
  return sentence.length >= 30 ? sentence : trimmed;
}

export function derivedQuestionDepth(question: QuizQuestion): QuestionDepth {
  const correctEn = question.options[question.correctIndex] ?? '';
  const correctAr =
    question.optionsAr?.[question.correctIndex] ?? correctEn;
  const pointEn = keyPoint(question.explanation);
  const pointAr = keyPoint(question.explanationAr);
  return {
    vignette: { en: '', ar: '' },
    source: 'derived',
    optionRationales: question.options.map((option, i) => {
      if (i === question.correctIndex) {
        return {
          en: `Correct — ${(question.explanation ?? '').trim()}`,
          ar: `صحيح — ${(question.explanationAr ?? question.explanation ?? '').trim()}`,
        };
      }
      const optionAr = question.optionsAr?.[i] ?? option;
      return {
        en:
          `Not the best answer — “${option}” does not match the key point: ` +
          `${pointEn} Compare it with “${correctEn}”, which matches that point, ` +
          `and eliminate this option first on your next attempt.`,
        ar:
          `ليس أفضل إجابة — «${optionAr}» لا يطابق النقطة الأساسية: ` +
          `${pointAr} قارنه بـ«${correctAr}» الذي يطابق هذه النقطة، ` +
          `واستبعد هذا الاختيار أولاً في محاولتك التالية.`,
      };
    }),
  };
}
