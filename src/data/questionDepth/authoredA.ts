/** Authored question-depth group A — dynamically imported chunk (see runtime.ts). */
import type { QuestionDepth } from './types';
import { OPIOID_QUESTION_DEPTH } from './opioid';
import { HYPOGLYCEMIA_QUESTION_DEPTH } from './hypoglycemia';
import { SEPSIS_QUESTION_DEPTH } from './sepsis';
import { ANAPHYLAXIS_QUESTION_DEPTH } from './anaphylaxis';
import { STROKE_QUESTION_DEPTH } from './stroke';
import { MI_QUESTION_DEPTH } from './mi';
import { DKA_QUESTION_DEPTH } from './dka';
import { ASTHMA_QUESTION_DEPTH } from './asthma';
import { PULMONARY_EMBOLISM_QUESTION_DEPTH } from './pulmonaryEmbolism';
import { HYPERKALEMIA_QUESTION_DEPTH } from './hyperkalemia';
import { POSTPARTUM_HAEMORRHAGE_QUESTION_DEPTH } from './postpartumHaemorrhage';
import { BLOOD_TRANSFUSION_QUESTION_DEPTH } from './bloodTransfusion';
import { HEART_FAILURE_QUESTION_DEPTH } from './heartFailure';
import { COPD_EXACERBATION_QUESTION_DEPTH } from './copdExacerbation';
import { PNEUMONIA_QUESTION_DEPTH } from './pneumonia';
import { ACUTE_KIDNEY_INJURY_QUESTION_DEPTH } from './acuteKidneyInjury';
import { BATCH25A_QUESTION_DEPTH } from './batch25a';
import { BATCH25B_QUESTION_DEPTH } from './batch25b';
import { BATCH25C_QUESTION_DEPTH } from './batch25c';
import { BATCH25D_QUESTION_DEPTH } from './batch25d';
import { BATCH29_QUESTION_DEPTH } from './batch29';
import { BATCH30_QUESTION_DEPTH } from './batch30';
import { BATCH31_QUESTION_DEPTH } from './batch31';
import { BATCH32_QUESTION_DEPTH } from './batch32';
import { BATCH33_QUESTION_DEPTH } from './batch33';

export const AUTHORED_A: Record<string, QuestionDepth> = {
  ...OPIOID_QUESTION_DEPTH,
  ...HYPOGLYCEMIA_QUESTION_DEPTH,
  ...SEPSIS_QUESTION_DEPTH,
  ...ANAPHYLAXIS_QUESTION_DEPTH,
  ...STROKE_QUESTION_DEPTH,
  ...MI_QUESTION_DEPTH,
  ...DKA_QUESTION_DEPTH,
  ...ASTHMA_QUESTION_DEPTH,
  ...PULMONARY_EMBOLISM_QUESTION_DEPTH,
  ...HYPERKALEMIA_QUESTION_DEPTH,
  ...POSTPARTUM_HAEMORRHAGE_QUESTION_DEPTH,
  ...BLOOD_TRANSFUSION_QUESTION_DEPTH,
  ...HEART_FAILURE_QUESTION_DEPTH,
  ...COPD_EXACERBATION_QUESTION_DEPTH,
  ...PNEUMONIA_QUESTION_DEPTH,
  ...ACUTE_KIDNEY_INJURY_QUESTION_DEPTH,
  ...BATCH25A_QUESTION_DEPTH,
  ...BATCH25B_QUESTION_DEPTH,
  ...BATCH25C_QUESTION_DEPTH,
  ...BATCH25D_QUESTION_DEPTH,
  ...BATCH29_QUESTION_DEPTH,
  ...BATCH30_QUESTION_DEPTH,
  ...BATCH31_QUESTION_DEPTH,
  ...BATCH32_QUESTION_DEPTH,
  ...BATCH33_QUESTION_DEPTH,
};
