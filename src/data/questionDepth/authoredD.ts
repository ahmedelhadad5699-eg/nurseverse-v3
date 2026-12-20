/** Authored question-depth group D — dynamically imported chunk (see runtime.ts). */
import type { QuestionDepth } from './types';
import { BATCH56_QUESTION_DEPTH } from './batch56';
import { BATCH57_QUESTION_DEPTH } from './batch57';
import { BATCH58_QUESTION_DEPTH } from './batch58';
import { BATCH59_QUESTION_DEPTH } from './batch59';
import { BATCH60_QUESTION_DEPTH } from './batch60';
import { BATCH61_QUESTION_DEPTH } from './batch61';
import { BATCH62_QUESTION_DEPTH } from './batch62';
import { BATCH63_QUESTION_DEPTH } from './batch63';
import { BATCH64_QUESTION_DEPTH } from './batch64';

export const AUTHORED_D: Record<string, QuestionDepth> = {
  ...BATCH56_QUESTION_DEPTH,
  ...BATCH57_QUESTION_DEPTH,
  ...BATCH58_QUESTION_DEPTH,
  ...BATCH59_QUESTION_DEPTH,
  ...BATCH60_QUESTION_DEPTH,
  ...BATCH61_QUESTION_DEPTH,
  ...BATCH62_QUESTION_DEPTH,
  ...BATCH63_QUESTION_DEPTH,
  ...BATCH64_QUESTION_DEPTH,
};
