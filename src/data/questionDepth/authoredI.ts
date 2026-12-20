/** Authored question-depth group I — dynamically imported chunk (see runtime.ts). */
import type { QuestionDepth } from './types';
import { BATCH101_QUESTION_DEPTH } from './batch101';
import { BATCH102_QUESTION_DEPTH } from './batch102';
import { BATCH103_QUESTION_DEPTH } from './batch103';
import { BATCH104_QUESTION_DEPTH } from './batch104';
import { BATCH105_QUESTION_DEPTH } from './batch105';
import { BATCH106_QUESTION_DEPTH } from './batch106';
import { BATCH107_QUESTION_DEPTH } from './batch107';
import { BATCH108_QUESTION_DEPTH } from './batch108';
import { BATCH109_QUESTION_DEPTH } from './batch109';

export const AUTHORED_I: Record<string, QuestionDepth> = {
  ...BATCH101_QUESTION_DEPTH,
  ...BATCH102_QUESTION_DEPTH,
  ...BATCH103_QUESTION_DEPTH,
  ...BATCH104_QUESTION_DEPTH,
  ...BATCH105_QUESTION_DEPTH,
  ...BATCH106_QUESTION_DEPTH,
  ...BATCH107_QUESTION_DEPTH,
  ...BATCH108_QUESTION_DEPTH,
  ...BATCH109_QUESTION_DEPTH,
};
