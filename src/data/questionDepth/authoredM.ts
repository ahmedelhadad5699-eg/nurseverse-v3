/** Authored question-depth group M — dynamically imported chunk (see runtime.ts). */
import type { QuestionDepth } from './types';
import { BATCH137_QUESTION_DEPTH } from './batch137';
import { BATCH138_QUESTION_DEPTH } from './batch138';
import { BATCH139_QUESTION_DEPTH } from './batch139';
import { BATCH140_QUESTION_DEPTH } from './batch140';
import { BATCH141_QUESTION_DEPTH } from './batch141';
import { BATCH142_QUESTION_DEPTH } from './batch142';
import { BATCH143_QUESTION_DEPTH } from './batch143';
import { BATCH144_QUESTION_DEPTH } from './batch144';
import { BATCH145_QUESTION_DEPTH } from './batch145';

export const AUTHORED_M: Record<string, QuestionDepth> = {
  ...BATCH137_QUESTION_DEPTH,
  ...BATCH138_QUESTION_DEPTH,
  ...BATCH139_QUESTION_DEPTH,
  ...BATCH140_QUESTION_DEPTH,
  ...BATCH141_QUESTION_DEPTH,
  ...BATCH142_QUESTION_DEPTH,
  ...BATCH143_QUESTION_DEPTH,
  ...BATCH144_QUESTION_DEPTH,
  ...BATCH145_QUESTION_DEPTH,
};
