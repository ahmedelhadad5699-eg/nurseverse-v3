/** Authored question-depth group G — dynamically imported chunk (see runtime.ts). */
import type { QuestionDepth } from './types';
import { BATCH83_QUESTION_DEPTH } from './batch83';
import { BATCH84_QUESTION_DEPTH } from './batch84';
import { BATCH85_QUESTION_DEPTH } from './batch85';
import { BATCH86_QUESTION_DEPTH } from './batch86';
import { BATCH87_QUESTION_DEPTH } from './batch87';
import { BATCH88_QUESTION_DEPTH } from './batch88';
import { BATCH89_QUESTION_DEPTH } from './batch89';
import { BATCH90_QUESTION_DEPTH } from './batch90';
import { BATCH91_QUESTION_DEPTH } from './batch91';

export const AUTHORED_G: Record<string, QuestionDepth> = {
  ...BATCH83_QUESTION_DEPTH,
  ...BATCH84_QUESTION_DEPTH,
  ...BATCH85_QUESTION_DEPTH,
  ...BATCH86_QUESTION_DEPTH,
  ...BATCH87_QUESTION_DEPTH,
  ...BATCH88_QUESTION_DEPTH,
  ...BATCH89_QUESTION_DEPTH,
  ...BATCH90_QUESTION_DEPTH,
  ...BATCH91_QUESTION_DEPTH,
};
