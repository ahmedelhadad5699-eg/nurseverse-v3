/** Authored question-depth group L — dynamically imported chunk (see runtime.ts). */
import type { QuestionDepth } from './types';
import { BATCH128_QUESTION_DEPTH } from './batch128';
import { BATCH129_QUESTION_DEPTH } from './batch129';
import { BATCH130_QUESTION_DEPTH } from './batch130';
import { BATCH131_QUESTION_DEPTH } from './batch131';
import { BATCH132_QUESTION_DEPTH } from './batch132';
import { BATCH133_QUESTION_DEPTH } from './batch133';
import { BATCH134_QUESTION_DEPTH } from './batch134';
import { BATCH135_QUESTION_DEPTH } from './batch135';
import { BATCH136_QUESTION_DEPTH } from './batch136';

export const AUTHORED_L: Record<string, QuestionDepth> = {
  ...BATCH128_QUESTION_DEPTH,
  ...BATCH129_QUESTION_DEPTH,
  ...BATCH130_QUESTION_DEPTH,
  ...BATCH131_QUESTION_DEPTH,
  ...BATCH132_QUESTION_DEPTH,
  ...BATCH133_QUESTION_DEPTH,
  ...BATCH134_QUESTION_DEPTH,
  ...BATCH135_QUESTION_DEPTH,
  ...BATCH136_QUESTION_DEPTH,
};
