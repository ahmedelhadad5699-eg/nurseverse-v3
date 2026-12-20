/** Authored question-depth group K — dynamically imported chunk (see runtime.ts). */
import type { QuestionDepth } from './types';
import { BATCH119_QUESTION_DEPTH } from './batch119';
import { BATCH120_QUESTION_DEPTH } from './batch120';
import { BATCH121_QUESTION_DEPTH } from './batch121';
import { BATCH122_QUESTION_DEPTH } from './batch122';
import { BATCH123_QUESTION_DEPTH } from './batch123';
import { BATCH124_QUESTION_DEPTH } from './batch124';
import { BATCH125_QUESTION_DEPTH } from './batch125';
import { BATCH126_QUESTION_DEPTH } from './batch126';
import { BATCH127_QUESTION_DEPTH } from './batch127';

export const AUTHORED_K: Record<string, QuestionDepth> = {
  ...BATCH119_QUESTION_DEPTH,
  ...BATCH120_QUESTION_DEPTH,
  ...BATCH121_QUESTION_DEPTH,
  ...BATCH122_QUESTION_DEPTH,
  ...BATCH123_QUESTION_DEPTH,
  ...BATCH124_QUESTION_DEPTH,
  ...BATCH125_QUESTION_DEPTH,
  ...BATCH126_QUESTION_DEPTH,
  ...BATCH127_QUESTION_DEPTH,
};
