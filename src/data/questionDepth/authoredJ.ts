/** Authored question-depth group J — dynamically imported chunk (see runtime.ts). */
import type { QuestionDepth } from './types';
import { BATCH110_QUESTION_DEPTH } from './batch110';
import { BATCH111_QUESTION_DEPTH } from './batch111';
import { BATCH112_QUESTION_DEPTH } from './batch112';
import { BATCH113_QUESTION_DEPTH } from './batch113';
import { BATCH114_QUESTION_DEPTH } from './batch114';
import { BATCH115_QUESTION_DEPTH } from './batch115';
import { BATCH116_QUESTION_DEPTH } from './batch116';
import { BATCH117_QUESTION_DEPTH } from './batch117';
import { BATCH118_QUESTION_DEPTH } from './batch118';

export const AUTHORED_J: Record<string, QuestionDepth> = {
  ...BATCH110_QUESTION_DEPTH,
  ...BATCH111_QUESTION_DEPTH,
  ...BATCH112_QUESTION_DEPTH,
  ...BATCH113_QUESTION_DEPTH,
  ...BATCH114_QUESTION_DEPTH,
  ...BATCH115_QUESTION_DEPTH,
  ...BATCH116_QUESTION_DEPTH,
  ...BATCH117_QUESTION_DEPTH,
  ...BATCH118_QUESTION_DEPTH,
};
