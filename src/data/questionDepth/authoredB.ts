/** Authored question-depth group B — dynamically imported chunk (see runtime.ts). */
import type { QuestionDepth } from './types';
import { BATCH37_QUESTION_DEPTH } from './batch37';
import { BATCH38_QUESTION_DEPTH } from './batch38';
import { BATCH39_QUESTION_DEPTH } from './batch39';
import { BATCH40_QUESTION_DEPTH } from './batch40';
import { BATCH41_QUESTION_DEPTH } from './batch41';
import { BATCH42_QUESTION_DEPTH } from './batch42';
import { BATCH43_QUESTION_DEPTH } from './batch43';
import { BATCH44_QUESTION_DEPTH } from './batch44';
import { BATCH45_QUESTION_DEPTH } from './batch45';
import { BATCH46_QUESTION_DEPTH } from './batch46';

export const AUTHORED_B: Record<string, QuestionDepth> = {
  ...BATCH37_QUESTION_DEPTH,
  ...BATCH38_QUESTION_DEPTH,
  ...BATCH39_QUESTION_DEPTH,
  ...BATCH40_QUESTION_DEPTH,
  ...BATCH41_QUESTION_DEPTH,
  ...BATCH42_QUESTION_DEPTH,
  ...BATCH43_QUESTION_DEPTH,
  ...BATCH44_QUESTION_DEPTH,
  ...BATCH45_QUESTION_DEPTH,
  ...BATCH46_QUESTION_DEPTH,
};
