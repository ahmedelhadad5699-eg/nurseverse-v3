/** Authored question-depth group N — dynamically imported chunk (see runtime.ts). */
import type { QuestionDepth } from './types';
import { BATCH146_QUESTION_DEPTH } from './batch146';
import { BATCH147_QUESTION_DEPTH } from './batch147';

export const AUTHORED_N: Record<string, QuestionDepth> = {
  ...BATCH146_QUESTION_DEPTH,
  ...BATCH147_QUESTION_DEPTH,
};
