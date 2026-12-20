/**
 * NurseVerse V3 — Phase 20–33 question depth (per-option rationales +
 * vignettes), sample-first.
 *
 * The catalog holds thousands of questions with a single overall
 * explanation. The next pedagogy lever (Phase 19 review) is explaining
 * why EACH option is right or wrong, with a short clinical vignette.
 * This overlay adds that depth for a verified sample — every question
 * of quiz-NV-L14-025 (Opioid Overdose), quiz-NV-L08-037
 * (Hypoglycaemia), quiz-NV-L09-042 (Sepsis, Phase 21) and
 * quiz-NV-L14-016 (Anaphylaxis, Phase 21), quiz-NV-L14-033 (Acute
 * Stroke, Phase 22), quiz-NV-L08-002 (STEMI, Phase 22), quiz-NV-L08-036
 * (DKA, Phase 22) and quiz-NV-L08-013 (Asthma, Phase 22), quiz-NV-L08-012 (Pulmonary Embolism, Phase 23), quiz-NV-L07-031 (Hyperkalemia, Phase 23), quiz-NV-L10-022 (Postpartum Haemorrhage, Phase 23) and quiz-NV-L14-040 (Blood Transfusion, Phase 23), quiz-NV-L08-005 (Heart
 * Failure Management, Phase 24), quiz-NV-L08-015 (COPD Exacerbation,
 * Phase 24), quiz-NV-L08-016 (Pneumonia, Phase 24) and quiz-NV-L08-030
 * (Acute Kidney Injury, Phase 24) — the primary
 * simulation-linked safety-critical sets — without touching any question text, option or
 * correct answer (owner rule: no Q/A changes), and without inventing
 * doses. Questions outside the sample simply have no overlay yet and
 * render exactly as before; coverage is reported honestly in
 * docs/REVIEW-PHASE20-2026-12-08.md, never implied to be complete.
 * Draft study material awaiting human clinical review.
 */
import type { QuizQuestion } from '../types';
import type { QuestionDepth } from './types';
import { derivedQuestionDepth } from './derived';
import { permuteByOrder } from '../questionAudit';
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
import { BATCH47_QUESTION_DEPTH } from './batch47';
import { BATCH48_QUESTION_DEPTH } from './batch48';
import { BATCH49_QUESTION_DEPTH } from './batch49';
import { BATCH50_QUESTION_DEPTH } from './batch50';
import { BATCH51_QUESTION_DEPTH } from './batch51';
import { BATCH52_QUESTION_DEPTH } from './batch52';
import { BATCH53_QUESTION_DEPTH } from './batch53';
import { BATCH54_QUESTION_DEPTH } from './batch54';
import { BATCH55_QUESTION_DEPTH } from './batch55';
import { BATCH56_QUESTION_DEPTH } from './batch56';
import { BATCH57_QUESTION_DEPTH } from './batch57';
import { BATCH58_QUESTION_DEPTH } from './batch58';
import { BATCH59_QUESTION_DEPTH } from './batch59';
import { BATCH60_QUESTION_DEPTH } from './batch60';
import { BATCH61_QUESTION_DEPTH } from './batch61';
import { BATCH62_QUESTION_DEPTH } from './batch62';
import { BATCH63_QUESTION_DEPTH } from './batch63';
import { BATCH64_QUESTION_DEPTH } from './batch64';
import { BATCH65_QUESTION_DEPTH } from './batch65';
import { BATCH66_QUESTION_DEPTH } from './batch66';
import { BATCH67_QUESTION_DEPTH } from './batch67';
import { BATCH68_QUESTION_DEPTH } from './batch68';
import { BATCH69_QUESTION_DEPTH } from './batch69';
import { BATCH70_QUESTION_DEPTH } from './batch70';
import { BATCH71_QUESTION_DEPTH } from './batch71';
import { BATCH72_QUESTION_DEPTH } from './batch72';
import { BATCH73_QUESTION_DEPTH } from './batch73';
import { BATCH74_QUESTION_DEPTH } from './batch74';
import { BATCH75_QUESTION_DEPTH } from './batch75';
import { BATCH76_QUESTION_DEPTH } from './batch76';
import { BATCH77_QUESTION_DEPTH } from './batch77';
import { BATCH78_QUESTION_DEPTH } from './batch78';
import { BATCH79_QUESTION_DEPTH } from './batch79';
import { BATCH80_QUESTION_DEPTH } from './batch80';
import { BATCH81_QUESTION_DEPTH } from './batch81';
import { BATCH82_QUESTION_DEPTH } from './batch82';
import { BATCH83_QUESTION_DEPTH } from './batch83';
import { BATCH84_QUESTION_DEPTH } from './batch84';
import { BATCH85_QUESTION_DEPTH } from './batch85';
import { BATCH86_QUESTION_DEPTH } from './batch86';
import { BATCH87_QUESTION_DEPTH } from './batch87';
import { BATCH88_QUESTION_DEPTH } from './batch88';
import { BATCH89_QUESTION_DEPTH } from './batch89';
import { BATCH90_QUESTION_DEPTH } from './batch90';
import { BATCH91_QUESTION_DEPTH } from './batch91';
import { BATCH92_QUESTION_DEPTH } from './batch92';
import { BATCH93_QUESTION_DEPTH } from './batch93';
import { BATCH94_QUESTION_DEPTH } from './batch94';
import { BATCH95_QUESTION_DEPTH } from './batch95';
import { BATCH96_QUESTION_DEPTH } from './batch96';
import { BATCH97_QUESTION_DEPTH } from './batch97';
import { BATCH98_QUESTION_DEPTH } from './batch98';
import { BATCH99_QUESTION_DEPTH } from './batch99';
import { BATCH100_QUESTION_DEPTH } from './batch100';
import { BATCH101_QUESTION_DEPTH } from './batch101';
import { BATCH102_QUESTION_DEPTH } from './batch102';
import { BATCH103_QUESTION_DEPTH } from './batch103';
import { BATCH104_QUESTION_DEPTH } from './batch104';
import { BATCH105_QUESTION_DEPTH } from './batch105';
import { BATCH106_QUESTION_DEPTH } from './batch106';
import { BATCH107_QUESTION_DEPTH } from './batch107';
import { BATCH108_QUESTION_DEPTH } from './batch108';
import { BATCH109_QUESTION_DEPTH } from './batch109';
import { BATCH110_QUESTION_DEPTH } from './batch110';
import { BATCH111_QUESTION_DEPTH } from './batch111';
import { BATCH112_QUESTION_DEPTH } from './batch112';
import { BATCH113_QUESTION_DEPTH } from './batch113';
import { BATCH114_QUESTION_DEPTH } from './batch114';
import { BATCH115_QUESTION_DEPTH } from './batch115';
import { BATCH116_QUESTION_DEPTH } from './batch116';
import { BATCH117_QUESTION_DEPTH } from './batch117';
import { BATCH118_QUESTION_DEPTH } from './batch118';
import { BATCH119_QUESTION_DEPTH } from './batch119';
import { BATCH120_QUESTION_DEPTH } from './batch120';
import { BATCH121_QUESTION_DEPTH } from './batch121';
import { BATCH122_QUESTION_DEPTH } from './batch122';
import { BATCH123_QUESTION_DEPTH } from './batch123';
import { BATCH124_QUESTION_DEPTH } from './batch124';
import { BATCH125_QUESTION_DEPTH } from './batch125';
import { BATCH126_QUESTION_DEPTH } from './batch126';
import { BATCH127_QUESTION_DEPTH } from './batch127';
import { BATCH128_QUESTION_DEPTH } from './batch128';
import { BATCH129_QUESTION_DEPTH } from './batch129';
import { BATCH130_QUESTION_DEPTH } from './batch130';
import { BATCH131_QUESTION_DEPTH } from './batch131';
import { BATCH132_QUESTION_DEPTH } from './batch132';
import { BATCH133_QUESTION_DEPTH } from './batch133';
import { BATCH134_QUESTION_DEPTH } from './batch134';
import { BATCH135_QUESTION_DEPTH } from './batch135';
import { BATCH136_QUESTION_DEPTH } from './batch136';
import { BATCH137_QUESTION_DEPTH } from './batch137';
import { BATCH138_QUESTION_DEPTH } from './batch138';
import { BATCH139_QUESTION_DEPTH } from './batch139';
import { BATCH140_QUESTION_DEPTH } from './batch140';
import { BATCH141_QUESTION_DEPTH } from './batch141';
import { BATCH142_QUESTION_DEPTH } from './batch142';
import { BATCH143_QUESTION_DEPTH } from './batch143';
import { BATCH144_QUESTION_DEPTH } from './batch144';
import { BATCH145_QUESTION_DEPTH } from './batch145';
import { BATCH146_QUESTION_DEPTH } from './batch146';
import { BATCH147_QUESTION_DEPTH } from './batch147';

export type { BilingualText, QuestionDepth } from './types';

export const QUESTION_DEPTH: Record<string, QuestionDepth> = {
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
  ...BATCH47_QUESTION_DEPTH,
  ...BATCH48_QUESTION_DEPTH,
  ...BATCH49_QUESTION_DEPTH,
  ...BATCH50_QUESTION_DEPTH,
  ...BATCH51_QUESTION_DEPTH,
  ...BATCH52_QUESTION_DEPTH,
  ...BATCH53_QUESTION_DEPTH,
  ...BATCH54_QUESTION_DEPTH,
  ...BATCH55_QUESTION_DEPTH,
  ...BATCH56_QUESTION_DEPTH,
  ...BATCH57_QUESTION_DEPTH,
  ...BATCH58_QUESTION_DEPTH,
  ...BATCH59_QUESTION_DEPTH,
  ...BATCH60_QUESTION_DEPTH,
  ...BATCH61_QUESTION_DEPTH,
  ...BATCH62_QUESTION_DEPTH,
  ...BATCH63_QUESTION_DEPTH,
  ...BATCH64_QUESTION_DEPTH,
  ...BATCH65_QUESTION_DEPTH,
  ...BATCH66_QUESTION_DEPTH,
  ...BATCH67_QUESTION_DEPTH,
  ...BATCH68_QUESTION_DEPTH,
  ...BATCH69_QUESTION_DEPTH,
  ...BATCH70_QUESTION_DEPTH,
  ...BATCH71_QUESTION_DEPTH,
  ...BATCH72_QUESTION_DEPTH,
  ...BATCH73_QUESTION_DEPTH,
  ...BATCH74_QUESTION_DEPTH,
  ...BATCH75_QUESTION_DEPTH,
  ...BATCH76_QUESTION_DEPTH,
  ...BATCH77_QUESTION_DEPTH,
  ...BATCH78_QUESTION_DEPTH,
  ...BATCH79_QUESTION_DEPTH,
  ...BATCH80_QUESTION_DEPTH,
  ...BATCH81_QUESTION_DEPTH,
  ...BATCH82_QUESTION_DEPTH,
  ...BATCH83_QUESTION_DEPTH,
  ...BATCH84_QUESTION_DEPTH,
  ...BATCH85_QUESTION_DEPTH,
  ...BATCH86_QUESTION_DEPTH,
  ...BATCH87_QUESTION_DEPTH,
  ...BATCH88_QUESTION_DEPTH,
  ...BATCH89_QUESTION_DEPTH,
  ...BATCH90_QUESTION_DEPTH,
  ...BATCH91_QUESTION_DEPTH,
  ...BATCH92_QUESTION_DEPTH,
  ...BATCH93_QUESTION_DEPTH,
  ...BATCH94_QUESTION_DEPTH,
  ...BATCH95_QUESTION_DEPTH,
  ...BATCH96_QUESTION_DEPTH,
  ...BATCH97_QUESTION_DEPTH,
  ...BATCH98_QUESTION_DEPTH,
  ...BATCH99_QUESTION_DEPTH,
  ...BATCH100_QUESTION_DEPTH,
  ...BATCH101_QUESTION_DEPTH,
  ...BATCH102_QUESTION_DEPTH,
  ...BATCH103_QUESTION_DEPTH,
  ...BATCH104_QUESTION_DEPTH,
  ...BATCH105_QUESTION_DEPTH,
  ...BATCH106_QUESTION_DEPTH,
  ...BATCH107_QUESTION_DEPTH,
  ...BATCH108_QUESTION_DEPTH,
  ...BATCH109_QUESTION_DEPTH,
  ...BATCH110_QUESTION_DEPTH,
  ...BATCH111_QUESTION_DEPTH,
  ...BATCH112_QUESTION_DEPTH,
  ...BATCH113_QUESTION_DEPTH,
  ...BATCH114_QUESTION_DEPTH,
  ...BATCH115_QUESTION_DEPTH,
  ...BATCH116_QUESTION_DEPTH,
  ...BATCH117_QUESTION_DEPTH,
  ...BATCH118_QUESTION_DEPTH,
  ...BATCH119_QUESTION_DEPTH,
  ...BATCH120_QUESTION_DEPTH,
  ...BATCH121_QUESTION_DEPTH,
  ...BATCH122_QUESTION_DEPTH,
  ...BATCH123_QUESTION_DEPTH,
  ...BATCH124_QUESTION_DEPTH,
  ...BATCH125_QUESTION_DEPTH,
  ...BATCH126_QUESTION_DEPTH,
  ...BATCH127_QUESTION_DEPTH,
  ...BATCH128_QUESTION_DEPTH,
  ...BATCH129_QUESTION_DEPTH,
  ...BATCH130_QUESTION_DEPTH,
  ...BATCH131_QUESTION_DEPTH,
  ...BATCH132_QUESTION_DEPTH,
  ...BATCH133_QUESTION_DEPTH,
  ...BATCH134_QUESTION_DEPTH,
  ...BATCH135_QUESTION_DEPTH,
  ...BATCH136_QUESTION_DEPTH,
  ...BATCH137_QUESTION_DEPTH,
  ...BATCH138_QUESTION_DEPTH,
  ...BATCH139_QUESTION_DEPTH,
  ...BATCH140_QUESTION_DEPTH,
  ...BATCH141_QUESTION_DEPTH,
  ...BATCH142_QUESTION_DEPTH,
  ...BATCH143_QUESTION_DEPTH,
  ...BATCH144_QUESTION_DEPTH,
  ...BATCH145_QUESTION_DEPTH,
  ...BATCH146_QUESTION_DEPTH,
  ...BATCH147_QUESTION_DEPTH,
};

/** Quiz sets fully covered by the Phase 20–24 sample. */
export const QUESTION_DEPTH_SET_IDS = [
  'quiz-NV-L14-025',
  'quiz-NV-L08-037',
  'quiz-NV-L09-042',
  'quiz-NV-L14-016',
  'quiz-NV-L14-033',
  'quiz-NV-L08-002',
  'quiz-NV-L08-036',
  'quiz-NV-L08-013',
  'quiz-NV-L08-012',
  'quiz-NV-L07-031',
  'quiz-NV-L10-022',
  'quiz-NV-L14-040',
  'quiz-NV-L08-005',
  'quiz-NV-L08-015',
  'quiz-NV-L08-016',
  'quiz-NV-L08-030',
  'quiz-NV-L14-001',
  'quiz-NV-L14-004',
  'quiz-NV-L14-005',
  'quiz-NV-L14-007',
  'quiz-NV-L14-008',
  'quiz-NV-L14-012',
  'quiz-NV-L14-009',
  'quiz-NV-L14-010',
  'quiz-NV-L14-011',
  'quiz-NV-L14-013',
  'quiz-NV-L14-014',
  'quiz-NV-L08-020',
  'quiz-NV-L08-001',
  'quiz-NV-L08-003',
  'quiz-NV-L08-006',
  'quiz-NV-L08-007',
  'quiz-NV-L08-011',
  'quiz-NV-L08-019',
  'quiz-NV-L06-007',
  'quiz-NV-L06-008',
  'quiz-NV-L06-010',
  'quiz-NV-L06-012',
  'quiz-NV-L06-013',
  'quiz-NV-L06-014',
  // Phase 29 batch29: oxygen, seizures, status epilepticus, meningitis,
  // raised intracranial pressure, endocrine emergencies.
  'quiz-NV-L08-021',
  'quiz-NV-L08-025',
  'quiz-NV-L08-026',
  'quiz-NV-L08-027',
  'quiz-NV-L08-029',
  'quiz-NV-L08-042',
  // Phase 30 batch30: triage, mass casualty triage, suctioning, septic
  // shock, sepsis bundles, major trauma.
  'quiz-NV-L14-002',
  'quiz-NV-L14-003',
  'quiz-NV-L14-006',
  'quiz-NV-L14-015',
  'quiz-NV-L14-017',
  'quiz-NV-L14-018',
  // Phase 31 batch31: haemorrhage control, head injury, chest trauma,
  // chest drains, burns, poisoning and overdose.
  'quiz-NV-L14-019',
  'quiz-NV-L14-020',
  'quiz-NV-L14-021',
  'quiz-NV-L14-022',
  'quiz-NV-L14-023',
  'quiz-NV-L14-024',
  // Phase 32 batch32: acute respiratory distress, non-invasive
  // ventilation, mechanical ventilation, vasopressors/inotropes,
  // invasive monitoring, central venous access.
  'quiz-NV-L14-026',
  'quiz-NV-L14-027',
  'quiz-NV-L14-028',
  'quiz-NV-L14-029',
  'quiz-NV-L14-030',
  'quiz-NV-L14-031',
  // Phase 33 batch33: acute coronary syndromes, diabetic emergencies,
  // status epilepticus, acute kidney injury in critical care, ICU
  // delirium, sedation and analgesia in critical care.
  'quiz-NV-L14-032',
  'quiz-NV-L14-034',
  'quiz-NV-L14-035',
  'quiz-NV-L14-036',
  'quiz-NV-L14-037',
  'quiz-NV-L14-038',
  // Phase 37 batches 37-39: fluids/critical care completion + perioperative.
  'quiz-NV-L14-039',
  'quiz-NV-L14-041',
  'quiz-NV-L14-042',
  'quiz-NV-L14-043',
  'quiz-NV-L14-044',
  'quiz-NV-L14-045',
  'quiz-NV-L14-046',
  'quiz-NV-L14-047',
  'quiz-NV-L14-048',
  'quiz-NV-L15-001',
  'quiz-NV-L15-002',
  'quiz-NV-L15-003',
  'quiz-NV-L15-004',
  'quiz-NV-L15-005',
  'quiz-NV-L15-006',
  'quiz-NV-L15-007',
  'quiz-NV-L15-008',
  'quiz-NV-L15-009',
  // Phase 40 batch40: postoperative assessment/complications, pain,
  // cancer pathophysiology, cancer staging and grading.
  'quiz-NV-L15-010',
  'quiz-NV-L15-011',
  'quiz-NV-L15-012',
  'quiz-NV-L15-013',
  'quiz-NV-L15-014',
  'quiz-NV-L15-015',
  // Phase 41-43: oncology treatment, palliative, rehabilitation.
  'quiz-NV-L15-016',
  'quiz-NV-L15-017',
  'quiz-NV-L15-018',
  'quiz-NV-L15-019',
  'quiz-NV-L15-020',
  'quiz-NV-L15-021',
  'quiz-NV-L15-022',
  'quiz-NV-L15-023',
  'quiz-NV-L15-024',
  'quiz-NV-L15-025',
  'quiz-NV-L15-026',
  'quiz-NV-L15-027',
  'quiz-NV-L15-028',
  'quiz-NV-L15-029',
  'quiz-NV-L15-030',
  'quiz-NV-L15-031',
  'quiz-NV-L15-032',
  'quiz-NV-L15-033',
  // Phase 44-46: rehabilitation completion, perioperative/palliative
  // review, leadership, delegation and team management.
  'quiz-NV-L15-034',
  'quiz-NV-L15-035',
  'quiz-NV-L15-036',
  'quiz-NV-L15-037',
  'quiz-NV-L15-038',
  'quiz-NV-L15-039',
  'quiz-NV-L15-040',
  'quiz-NV-L16-001',
  'quiz-NV-L16-002',
  'quiz-NV-L16-003',
  'quiz-NV-L16-004',
  'quiz-NV-L16-005',
  'quiz-NV-L16-006',
  'quiz-NV-L16-007',
  'quiz-NV-L16-008',
  'quiz-NV-L16-009',
  'quiz-NV-L16-010',
  'quiz-NV-L16-011',
  // Phase 47-64: leadership completion, education (L17), research/EBP
  // (L18), nursing history/foundations start, nutrition start.
  'quiz-NV-L16-012',
  'quiz-NV-L16-013',
  'quiz-NV-L16-014',
  'quiz-NV-L16-015',
  'quiz-NV-L16-016',
  'quiz-NV-L16-017',
  'quiz-NV-L16-018',
  'quiz-NV-L16-019',
  'quiz-NV-L16-020',
  'quiz-NV-L16-021',
  'quiz-NV-L16-022',
  'quiz-NV-L16-023',
  'quiz-NV-L16-024',
  'quiz-NV-L16-025',
  'quiz-NV-L16-026',
  'quiz-NV-L16-027',
  'quiz-NV-L16-028',
  'quiz-NV-L16-029',
  'quiz-NV-L16-030',
  'quiz-NV-L16-031',
  'quiz-NV-L16-032',
  'quiz-NV-L16-033',
  'quiz-NV-L16-034',
  'quiz-NV-L16-035',
  'quiz-NV-L16-036',
  'quiz-NV-L16-037',
  'quiz-NV-L16-038',
  'quiz-NV-L16-039',
  'quiz-NV-L16-040',
  'quiz-NV-L17-001',
  'quiz-NV-L17-002',
  'quiz-NV-L17-003',
  'quiz-NV-L17-004',
  'quiz-NV-L17-005',
  'quiz-NV-L17-006',
  'quiz-NV-L17-007',
  'quiz-NV-L17-008',
  'quiz-NV-L17-009',
  'quiz-NV-L17-010',
  'quiz-NV-L17-011',
  'quiz-NV-L17-012',
  'quiz-NV-L17-013',
  'quiz-NV-L17-014',
  'quiz-NV-L17-015',
  'quiz-NV-L17-016',
  'quiz-NV-L17-017',
  'quiz-NV-L17-018',
  'quiz-NV-L17-019',
  'quiz-NV-L17-020',
  'quiz-NV-L17-021',
  'quiz-NV-L17-022',
  'quiz-NV-L17-023',
  'quiz-NV-L17-024',
  'quiz-NV-L17-025',
  'quiz-NV-L17-026',
  'quiz-NV-L17-027',
  'quiz-NV-L17-028',
  'quiz-NV-L17-029',
  'quiz-NV-L17-030',
  'quiz-NV-L17-031',
  'quiz-NV-L17-032',
  'quiz-NV-L17-033',
  'quiz-NV-L17-034',
  'quiz-NV-L17-035',
  'quiz-NV-L17-036',
  'quiz-NV-L18-001',
  'quiz-NV-L18-002',
  'quiz-NV-L18-003',
  'quiz-NV-L18-004',
  'quiz-NV-L18-005',
  'quiz-NV-L18-006',
  'quiz-NV-L18-007',
  'quiz-NV-L18-008',
  'quiz-NV-L18-009',
  'quiz-NV-L18-010',
  'quiz-NV-L18-011',
  'quiz-NV-L18-012',
  'quiz-NV-L18-013',
  'quiz-NV-L18-014',
  'quiz-NV-L18-015',
  'quiz-NV-L18-016',
  'quiz-NV-L18-017',
  'quiz-NV-L18-018',
  'quiz-NV-L18-019',
  'quiz-NV-L18-020',
  'quiz-NV-L18-021',
  'quiz-NV-L18-022',
  'quiz-NV-L18-023',
  'quiz-NV-L18-024',
  'quiz-NV-L18-025',
  'quiz-NV-L18-026',
  'quiz-NV-L18-027',
  'quiz-NV-L18-028',
  'quiz-NV-L18-029',
  'quiz-NV-L18-030',
  'quiz-NV-L18-031',
  'quiz-NV-L18-032',
  'quiz-NV-L18-033',
  'quiz-NV-L18-034',
  'quiz-NV-L18-035',
  'quiz-NV-L18-036',
  'quiz-NV-L01-001',
  'quiz-NV-L01-002',
  'quiz-NV-L01-003',
  'quiz-NV-L01-004',
  'quiz-NV-L01-005',
  'quiz-NV-L07-001',
  'quiz-NV-L07-002',
  // Phase 66 batches 65-82: nutrition/elimination completion (L07),
  // adult health I remainder (L08), adult health II (L09), women's
  // health start (L10) — replacing derived rationales.
  'quiz-NV-L07-003',
  'quiz-NV-L07-004',
  'quiz-NV-L07-005',
  'quiz-NV-L07-006',
  'quiz-NV-L07-007',
  'quiz-NV-L07-008',
  'quiz-NV-L07-009',
  'quiz-NV-L07-010',
  'quiz-NV-L07-011',
  'quiz-NV-L07-012',
  'quiz-NV-L07-013',
  'quiz-NV-L07-014',
  'quiz-NV-L07-015',
  'quiz-NV-L07-016',
  'quiz-NV-L07-017',
  'quiz-NV-L07-018',
  'quiz-NV-L07-019',
  'quiz-NV-L07-020',
  'quiz-NV-L07-021',
  'quiz-NV-L07-022',
  'quiz-NV-L07-023',
  'quiz-NV-L07-024',
  'quiz-NV-L07-025',
  'quiz-NV-L07-026',
  'quiz-NV-L07-027',
  'quiz-NV-L07-028',
  'quiz-NV-L07-029',
  'quiz-NV-L07-030',
  'quiz-NV-L07-032',
  'quiz-NV-L07-033',
  'quiz-NV-L07-034',
  'quiz-NV-L07-035',
  'quiz-NV-L07-036',
  'quiz-NV-L07-037',
  'quiz-NV-L07-038',
  'quiz-NV-L07-039',
  'quiz-NV-L07-040',
  'quiz-NV-L07-041',
  'quiz-NV-L07-042',
  'quiz-NV-L08-004',
  'quiz-NV-L08-008',
  'quiz-NV-L08-009',
  'quiz-NV-L08-010',
  'quiz-NV-L08-014',
  'quiz-NV-L08-017',
  'quiz-NV-L08-018',
  'quiz-NV-L08-022',
  'quiz-NV-L08-023',
  'quiz-NV-L08-024',
  'quiz-NV-L08-028',
  'quiz-NV-L08-031',
  'quiz-NV-L08-032',
  'quiz-NV-L08-033',
  'quiz-NV-L08-034',
  'quiz-NV-L08-035',
  'quiz-NV-L08-038',
  'quiz-NV-L08-039',
  'quiz-NV-L08-040',
  'quiz-NV-L08-041',
  'quiz-NV-L08-043',
  'quiz-NV-L08-044',
  'quiz-NV-L09-001',
  'quiz-NV-L09-002',
  'quiz-NV-L09-003',
  'quiz-NV-L09-004',
  'quiz-NV-L09-005',
  'quiz-NV-L09-006',
  'quiz-NV-L09-007',
  'quiz-NV-L09-008',
  'quiz-NV-L09-009',
  'quiz-NV-L09-010',
  'quiz-NV-L09-011',
  'quiz-NV-L09-012',
  'quiz-NV-L09-013',
  'quiz-NV-L09-014',
  'quiz-NV-L09-015',
  'quiz-NV-L09-016',
  'quiz-NV-L09-017',
  'quiz-NV-L09-018',
  'quiz-NV-L09-019',
  'quiz-NV-L09-020',
  'quiz-NV-L09-021',
  'quiz-NV-L09-022',
  'quiz-NV-L09-023',
  'quiz-NV-L09-024',
  'quiz-NV-L09-025',
  'quiz-NV-L09-026',
  'quiz-NV-L09-027',
  'quiz-NV-L09-028',
  'quiz-NV-L09-029',
  'quiz-NV-L09-030',
  'quiz-NV-L09-031',
  'quiz-NV-L09-032',
  'quiz-NV-L09-033',
  'quiz-NV-L09-034',
  'quiz-NV-L09-035',
  'quiz-NV-L09-036',
  'quiz-NV-L09-037',
  'quiz-NV-L09-038',
  'quiz-NV-L09-039',
  'quiz-NV-L09-040',
  'quiz-NV-L09-041',
  'quiz-NV-L09-043',
  'quiz-NV-L09-044',
  'quiz-NV-L10-001',
  'quiz-NV-L10-002',
  'quiz-NV-L10-003',
  'quiz-NV-L10-004',
  'quiz-NV-L10-005',
  'quiz-NV-L10-006',
  'quiz-NV-L10-007',
  'quiz-NV-L10-008',
  'quiz-NV-L10-009',
  'quiz-NV-L10-010',
  'quiz-NV-L10-011',
  'quiz-NV-L10-012',
  'quiz-NV-L10-013',
  'quiz-NV-L10-014',
  'quiz-NV-L10-015',
  'quiz-NV-L10-016',
  'quiz-NV-L10-017',
  'quiz-NV-L10-018',
  'quiz-NV-L10-019',
  'quiz-NV-L10-020',
  'quiz-NV-L10-021',
  'quiz-NV-L10-023',
  'quiz-NV-L10-024',
  'quiz-NV-L10-025',
  'quiz-NV-L10-026',
  'quiz-NV-L10-027',
  'quiz-NV-L10-028',
  'quiz-NV-L10-029',
  'quiz-NV-L10-030',
  'quiz-NV-L10-031',
  'quiz-NV-L10-032',
  'quiz-NV-L10-033',
  'quiz-NV-L10-034',
  'quiz-NV-L10-035',
  'quiz-NV-L10-036',
  'quiz-NV-L10-037',
  'quiz-NV-L10-038',
  'quiz-NV-L10-039',
  'quiz-NV-L10-040',
  'quiz-NV-L10-041',
  'quiz-NV-L10-042',
  'quiz-NV-L11-001',
  'quiz-NV-L11-002',
  'quiz-NV-L11-003',
  'quiz-NV-L11-004',
  'quiz-NV-L11-005',
  'quiz-NV-L11-006',
  'quiz-NV-L11-007',
  'quiz-NV-L11-008',
  'quiz-NV-L11-009',
  'quiz-NV-L11-010',
  'quiz-NV-L11-011',
  'quiz-NV-L11-012',
  'quiz-NV-L11-013',
  'quiz-NV-L11-014',
  'quiz-NV-L11-015',
  'quiz-NV-L11-016',
  'quiz-NV-L11-017',
  'quiz-NV-L11-018',
  'quiz-NV-L11-019',
  'quiz-NV-L11-020',
  'quiz-NV-L11-021',
  'quiz-NV-L11-022',
  'quiz-NV-L11-023',
  'quiz-NV-L11-024',
  'quiz-NV-L11-025',
  'quiz-NV-L11-026',
  'quiz-NV-L11-027',
  'quiz-NV-L11-028',
  'quiz-NV-L11-029',
  'quiz-NV-L11-030',
  'quiz-NV-L11-031',
  'quiz-NV-L11-032',
  'quiz-NV-L11-033',
  'quiz-NV-L11-034',
  'quiz-NV-L11-035',
  'quiz-NV-L11-036',
  'quiz-NV-L11-037',
  'quiz-NV-L11-038',
  'quiz-NV-L11-039',
  'quiz-NV-L11-040',
  'quiz-NV-L12-001',
  'quiz-NV-L12-002',
  'quiz-NV-L12-003',
  'quiz-NV-L12-004',
  'quiz-NV-L12-005',
  'quiz-NV-L12-006',
  'quiz-NV-L12-007',
  'quiz-NV-L12-008',
  'quiz-NV-L12-009',
  'quiz-NV-L12-010',
  'quiz-NV-L12-011',
  'quiz-NV-L12-012',
  'quiz-NV-L12-013',
  'quiz-NV-L12-014',
  'quiz-NV-L12-015',
  'quiz-NV-L12-016',
  'quiz-NV-L12-017',
  'quiz-NV-L12-018',
  'quiz-NV-L12-019',
  'quiz-NV-L12-020',
  'quiz-NV-L12-021',
  'quiz-NV-L12-022',
  'quiz-NV-L12-023',
  'quiz-NV-L12-024',
  'quiz-NV-L12-025',
  'quiz-NV-L12-026',
  'quiz-NV-L12-027',
  'quiz-NV-L12-028',
  'quiz-NV-L12-029',
  'quiz-NV-L12-030',
  'quiz-NV-L12-031',
  // Batches 101-118: mental health completion (L12), community/public
  // health (L13), foundations (L01), anatomy/physiology (L02),
  // microbiology start (L03) — replacing derived rationales.
  'quiz-NV-L12-032',
  'quiz-NV-L12-033',
  'quiz-NV-L12-034',
  'quiz-NV-L12-035',
  'quiz-NV-L12-036',
  'quiz-NV-L12-037',
  'quiz-NV-L12-038',
  'quiz-NV-L12-039',
  'quiz-NV-L12-040',
  'quiz-NV-L13-001',
  'quiz-NV-L13-002',
  'quiz-NV-L13-003',
  'quiz-NV-L13-004',
  'quiz-NV-L13-005',
  'quiz-NV-L13-006',
  'quiz-NV-L13-007',
  'quiz-NV-L13-008',
  'quiz-NV-L13-009',
  'quiz-NV-L13-010',
  'quiz-NV-L13-011',
  'quiz-NV-L13-012',
  'quiz-NV-L13-013',
  'quiz-NV-L13-014',
  'quiz-NV-L13-015',
  'quiz-NV-L13-016',
  'quiz-NV-L13-017',
  'quiz-NV-L13-018',
  'quiz-NV-L13-019',
  'quiz-NV-L13-020',
  'quiz-NV-L13-021',
  'quiz-NV-L13-022',
  'quiz-NV-L13-023',
  'quiz-NV-L13-024',
  'quiz-NV-L13-025',
  'quiz-NV-L13-026',
  'quiz-NV-L13-027',
  'quiz-NV-L13-028',
  'quiz-NV-L13-029',
  'quiz-NV-L13-030',
  'quiz-NV-L13-031',
  'quiz-NV-L13-032',
  'quiz-NV-L13-033',
  'quiz-NV-L13-034',
  'quiz-NV-L13-035',
  'quiz-NV-L13-036',
  'quiz-NV-L13-037',
  'quiz-NV-L13-038',
  'quiz-NV-L13-039',
  'quiz-NV-L13-040',
  'quiz-NV-L01-006',
  'quiz-NV-L01-007',
  'quiz-NV-L01-008',
  'quiz-NV-L01-009',
  'quiz-NV-L01-010',
  'quiz-NV-L01-011',
  'quiz-NV-L01-012',
  'quiz-NV-L01-013',
  'quiz-NV-L01-014',
  'quiz-NV-L01-015',
  'quiz-NV-L01-016',
  'quiz-NV-L01-017',
  'quiz-NV-L01-018',
  'quiz-NV-L01-019',
  'quiz-NV-L01-020',
  'quiz-NV-L01-021',
  'quiz-NV-L01-022',
  'quiz-NV-L01-023',
  'quiz-NV-L01-024',
  'quiz-NV-L01-025',
  'quiz-NV-L01-026',
  'quiz-NV-L01-027',
  'quiz-NV-L01-028',
  'quiz-NV-L01-029',
  'quiz-NV-L01-030',
  'quiz-NV-L02-001',
  'quiz-NV-L02-002',
  'quiz-NV-L02-003',
  'quiz-NV-L02-004',
  'quiz-NV-L02-005',
  'quiz-NV-L02-006',
  'quiz-NV-L02-007',
  'quiz-NV-L02-008',
  'quiz-NV-L02-009',
  'quiz-NV-L02-010',
  'quiz-NV-L02-011',
  'quiz-NV-L02-012',
  'quiz-NV-L02-013',
  'quiz-NV-L02-014',
  'quiz-NV-L02-015',
  'quiz-NV-L02-016',
  'quiz-NV-L02-017',
  'quiz-NV-L02-018',
  'quiz-NV-L02-019',
  'quiz-NV-L02-020',
  'quiz-NV-L02-021',
  'quiz-NV-L02-022',
  'quiz-NV-L02-023',
  'quiz-NV-L02-024',
  'quiz-NV-L02-025',
  'quiz-NV-L02-026',
  'quiz-NV-L02-027',
  'quiz-NV-L02-028',
  'quiz-NV-L02-029',
  'quiz-NV-L02-030',
  'quiz-NV-L02-031',
  'quiz-NV-L02-032',
  'quiz-NV-L03-001',
  'quiz-NV-L03-002',
  // Batches 119-147: microbiology completion (L03), health assessment
  // (L04), fundamentals (L05), pharmacology (L06), specialty sets.
  'quiz-NV-L03-003',
  'quiz-NV-L03-004',
  'quiz-NV-L03-005',
  'quiz-NV-L03-006',
  'quiz-NV-L03-007',
  'quiz-NV-L03-008',
  'quiz-NV-L03-009',
  'quiz-NV-L03-010',
  'quiz-NV-L03-011',
  'quiz-NV-L03-012',
  'quiz-NV-L03-013',
  'quiz-NV-L03-014',
  'quiz-NV-L03-015',
  'quiz-NV-L03-016',
  'quiz-NV-L03-017',
  'quiz-NV-L03-018',
  'quiz-NV-L03-019',
  'quiz-NV-L03-020',
  'quiz-NV-L03-021',
  'quiz-NV-L03-022',
  'quiz-NV-L03-023',
  'quiz-NV-L03-024',
  'quiz-NV-L03-025',
  'quiz-NV-L03-026',
  'quiz-NV-L03-027',
  'quiz-NV-L03-028',
  'quiz-NV-L03-029',
  'quiz-NV-L03-030',
  'quiz-NV-L03-031',
  'quiz-NV-L03-032',
  'quiz-NV-L03-033',
  'quiz-NV-L03-034',
  'quiz-NV-L03-035',
  'quiz-NV-L03-036',
  'quiz-NV-L04-001',
  'quiz-NV-L04-002',
  'quiz-NV-L04-003',
  'quiz-NV-L04-004',
  'quiz-NV-L04-005',
  'quiz-NV-L04-006',
  'quiz-NV-L04-007',
  'quiz-NV-L04-008',
  'quiz-NV-L04-009',
  'quiz-NV-L04-010',
  'quiz-NV-L04-011',
  'quiz-NV-L04-012',
  'quiz-NV-L04-013',
  'quiz-NV-L04-014',
  'quiz-NV-L04-015',
  'quiz-NV-L04-016',
  'quiz-NV-L04-017',
  'quiz-NV-L04-018',
  'quiz-NV-L04-019',
  'quiz-NV-L04-020',
  'quiz-NV-L04-021',
  'quiz-NV-L04-022',
  'quiz-NV-L04-023',
  'quiz-NV-L04-024',
  'quiz-NV-L04-025',
  'quiz-NV-L04-026',
  'quiz-NV-L04-027',
  'quiz-NV-L04-028',
  'quiz-NV-L04-029',
  'quiz-NV-L04-030',
  'quiz-NV-L04-031',
  'quiz-NV-L04-032',
  'quiz-NV-L04-033',
  'quiz-NV-L04-034',
  'quiz-NV-L04-035',
  'quiz-NV-L04-036',
  'quiz-NV-L04-037',
  'quiz-NV-L04-038',
  'quiz-NV-L04-039',
  'quiz-NV-L04-040',
  'quiz-NV-L04-041',
  'quiz-NV-L04-042',
  'quiz-NV-L05-001',
  'quiz-NV-L05-002',
  'quiz-NV-L05-003',
  'quiz-NV-L05-004',
  'quiz-NV-L05-005',
  'quiz-NV-L05-006',
  'quiz-NV-L05-007',
  'quiz-NV-L05-008',
  'quiz-NV-L05-009',
  'quiz-NV-L05-010',
  'quiz-NV-L05-011',
  'quiz-NV-L05-012',
  'quiz-NV-L05-013',
  'quiz-NV-L05-014',
  'quiz-NV-L05-015',
  'quiz-NV-L05-016',
  'quiz-NV-L05-017',
  'quiz-NV-L05-018',
  'quiz-NV-L05-019',
  'quiz-NV-L05-020',
  'quiz-NV-L05-021',
  'quiz-NV-L05-022',
  'quiz-NV-L05-023',
  'quiz-NV-L05-024',
  'quiz-NV-L05-025',
  'quiz-NV-L05-026',
  'quiz-NV-L05-027',
  'quiz-NV-L05-028',
  'quiz-NV-L05-029',
  'quiz-NV-L05-030',
  'quiz-NV-L05-031',
  'quiz-NV-L05-032',
  'quiz-NV-L05-033',
  'quiz-NV-L05-034',
  'quiz-NV-L05-035',
  'quiz-NV-L05-036',
  'quiz-NV-L05-037',
  'quiz-NV-L05-038',
  'quiz-NV-L05-039',
  'quiz-NV-L05-040',
  'quiz-NV-L05-041',
  'quiz-NV-L05-042',
  'quiz-NV-L05-043',
  'quiz-NV-L05-044',
  'quiz-NV-L06-001',
  'quiz-NV-L06-002',
  'quiz-NV-L06-003',
  'quiz-NV-L06-004',
  'quiz-NV-L06-005',
  'quiz-NV-L06-006',
  'quiz-NV-L06-009',
  'quiz-NV-L06-011',
  'quiz-NV-L06-015',
  'quiz-NV-L06-016',
  'quiz-NV-L06-017',
  'quiz-NV-L06-018',
  'quiz-NV-L06-019',
  'quiz-NV-L06-020',
  'quiz-NV-L06-021',
  'quiz-NV-L06-022',
  'quiz-NV-L06-023',
  'quiz-NV-L06-024',
  'quiz-NV-L06-025',
  'quiz-NV-L06-026',
  'quiz-NV-L06-027',
  'quiz-NV-L06-028',
  'quiz-NV-L06-029',
  'quiz-NV-L06-030',
  'quiz-NV-L06-031',
  'quiz-NV-L06-032',
  'quiz-NV-L06-033',
  'quiz-NV-L06-034',
  'quiz-NV-L06-035',
  'quiz-NV-L06-036',
  'quiz-NV-L06-037',
  'quiz-NV-L06-038',
  'quiz-NV-L06-039',
  'quiz-NV-L06-040',
  'quiz-NV-L06-041',
  'quiz-NV-L06-042',
  'comm-quiz-01',
  'distinctive-presentations',
  'dka-deep-dive',
  'dka-distinctive-presentations',
  'emerg-quiz-01',
  'home-quiz-01',
  'icu-quiz-01',
  'mh-quiz-01',
  'neph-quiz-01',
  'ob-quiz-01',
  'onc-quiz-01',
  'peds-quiz-01',
  'surg-quiz-01',
] as const;

/**
 * Depth for EVERY question (owner order 2026-12-10: complete all
 * question explanations). Priority: a question's own
 * vignette/optionRationales, then the hand-authored overlay, then a
 * derived rationale built only from the question's own explanation
 * and options (derived.ts, labelled in the UI). Authored rationales
 * are only returned when their count matches the option count, so a
 * content change can never misalign explanations with options; a
 * misaligned overlay falls back to derived depth instead of nothing.
 */
export function questionDepthFor(question: QuizQuestion): QuestionDepth {
  const own = question.optionRationales
    ? {
        vignette: {
          en: question.vignette ?? '',
          ar: question.vignetteAr ?? '',
        },
        optionRationales: question.optionRationales,
      }
    : undefined;
  const depth = own ?? QUESTION_DEPTH[question.id];
  if (depth && depth.optionRationales.length === question.options.length) {
    // Overlay rationales are authored-order; align them with the
    // balanced option order when the question carries optionOrder
    // (own rationales were already permuted with the question).
    if (!own && question.optionOrder && question.optionOrder.length === question.options.length) {
      return { ...depth, optionRationales: permuteByOrder(depth.optionRationales, question.optionOrder) };
    }
    return depth;
  }
  return derivedQuestionDepth(question);
}

export { derivedQuestionDepth };

export function questionDepthCoverage(): { questions: number; sets: number } {
  return {
    questions: Object.keys(QUESTION_DEPTH).length,
    sets: QUESTION_DEPTH_SET_IDS.length,
  };
}
