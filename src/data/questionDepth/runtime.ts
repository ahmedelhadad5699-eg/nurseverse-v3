/**
 * Runtime question depth for QuizRunner (Phase 65).
 *
 * Why: hand-authored rationales for 2,856 questions made the
 * QuizRunner chunk 5.19 MB — over the publish size limit (5.0 MB was
 * rejected 413; 4.92 MB is the known-good ceiling) and slow on a
 * phone. Authored groups now load as four small dynamic chunks
 * (background-prefetched like every other chunk), while derived
 * depth (derived.ts) renders instantly for every question and stays
 * as the honest fallback if a chunk cannot load. No question is ever
 * left without per-option explanations.
 */
import type { QuizQuestion } from '../types';
import type { QuestionDepth } from './types';
import { derivedQuestionDepth } from './derived';
import { permuteByOrder } from '../questionAudit';

export type AuthoredDepthMap = Record<string, QuestionDepth>;

let authoredPromise: Promise<AuthoredDepthMap> | undefined;

/** Load all authored groups once; resolves {} on failure (derived stays). */
export function loadAuthoredQuestionDepth(): Promise<AuthoredDepthMap> {
  if (!authoredPromise) {
    authoredPromise = Promise.all([
      import('./authoredA'),
      import('./authoredB'),
      import('./authoredC'),
      import('./authoredD'),
      import('./authoredE'),
      import('./authoredF'),
      import('./authoredG'),
      import('./authoredH'),
      import('./authoredI'),
      import('./authoredJ'),
      import('./authoredK'),
      import('./authoredL'),
      import('./authoredM'),
      import('./authoredN'),
    ])
      .then(([a, b, c, d, e, f, g, h, i, j, k, l, m, n]) => ({
        ...a.AUTHORED_A,
        ...b.AUTHORED_B,
        ...c.AUTHORED_C,
        ...d.AUTHORED_D,
        ...e.AUTHORED_E,
        ...f.AUTHORED_F,
        ...g.AUTHORED_G,
        ...h.AUTHORED_H,
        ...i.AUTHORED_I,
        ...j.AUTHORED_J,
        ...k.AUTHORED_K,
        ...l.AUTHORED_L,
        ...m.AUTHORED_M,
        ...n.AUTHORED_N,
      }))
      .catch(() => ({}));
  }
  return authoredPromise;
}

/**
 * Depth for a question given the authored map loaded so far (pass
 * undefined before it arrives): own content, then authored overlay,
 * then derived from the question's own explanation.
 */
export function questionDepthRuntime(
  question: QuizQuestion,
  authored: AuthoredDepthMap | undefined,
): QuestionDepth {
  const own = question.optionRationales
    ? {
        vignette: {
          en: question.vignette ?? '',
          ar: question.vignetteAr ?? '',
        },
        optionRationales: question.optionRationales,
      }
    : undefined;
  const depth = own ?? authored?.[question.id];
  if (depth && depth.optionRationales.length === question.options.length) {
    // Authored rationales are keyed in authored option order; when the
    // question was balanced at load (optionOrder set), permute them to
    // match the displayed options. Own rationales ride on the question
    // object and were already permuted with it — never permute twice.
    if (!own && question.optionOrder && question.optionOrder.length === question.options.length) {
      return { ...depth, optionRationales: permuteByOrder(depth.optionRationales, question.optionOrder) };
    }
    return depth;
  }
  return derivedQuestionDepth(question);
}
