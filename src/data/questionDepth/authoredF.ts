/** Authored question-depth group F — dynamically imported chunk (see runtime.ts). */
import type { QuestionDepth } from './types';
import { BATCH74_QUESTION_DEPTH } from './batch74';
import { BATCH75_QUESTION_DEPTH } from './batch75';
import { BATCH76_QUESTION_DEPTH } from './batch76';
import { BATCH77_QUESTION_DEPTH } from './batch77';
import { BATCH78_QUESTION_DEPTH } from './batch78';
import { BATCH79_QUESTION_DEPTH } from './batch79';
import { BATCH80_QUESTION_DEPTH } from './batch80';
import { BATCH81_QUESTION_DEPTH } from './batch81';
import { BATCH82_QUESTION_DEPTH } from './batch82';

export const AUTHORED_F: Record<string, QuestionDepth> = {
  ...BATCH74_QUESTION_DEPTH,
  ...BATCH75_QUESTION_DEPTH,
  ...BATCH76_QUESTION_DEPTH,
  ...BATCH77_QUESTION_DEPTH,
  ...BATCH78_QUESTION_DEPTH,
  ...BATCH79_QUESTION_DEPTH,
  ...BATCH80_QUESTION_DEPTH,
  ...BATCH81_QUESTION_DEPTH,
  ...BATCH82_QUESTION_DEPTH,
};
