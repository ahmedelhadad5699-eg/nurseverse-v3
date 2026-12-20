/**
 * NurseVerse V3 — simulation ↔ learning integration (pure engine, no UI).
 *
 * Connects the 11 playable simulations (src/simulation/*) to the real
 * curriculum so a run is not a dead end:
 *
 *  1. Pre-brief  — `preBrief(id)` returns the scenario stem, bilingual
 *     learning objectives, the related lessons (resolved against the
 *     catalog index, with each lesson's real quiz set), quiz topics and
 *     the competencies the scenario exercises.
 *  2. Debrief    — `debriefRemediation(id, decisions)` takes the
 *     per-decision scores every simulation engine already produces
 *     (`DecisionScore[]`: id / label / points / maxPoints / detail) and
 *     turns each weak decision into a specific lesson + quiz
 *     recommendation. Every decision id of every engine is mapped
 *     (108 decisions); the test suite scores a fresh run of each real
 *     engine and asserts the map covers exactly its decision ids.
 *  3. Re-run     — `spacedRerunSchedule(...)` / `rerunDueList(progress)`
 *     schedule the next attempt from the score, using the same
 *     again/hard/good/easy grade vocabulary as the FSRS scheduler
 *     (src/engine/fsrsScheduler.ts). Deterministic, day-granular, UTC.
 *
 * Honesty rules, same as the rest of the platform:
 *  - Lesson/quiz references are resolved through `lessonMeta` /
 *    `quizMeta` (src/data/catalog-index); a reference that does not
 *    resolve is dropped from output and reported by
 *    `verifySimLearningCatalog()` instead of being shown as real.
 *    Related-lesson ids are imported from each scenario module (the
 *    single source of truth the sim screens already use), never
 *    re-typed here.
 *  - Scores are educational simulation scores — not certification and
 *    not clinical competence evidence. Nothing here invents attempts,
 *    completion, or mastery: unattempted scenarios stay unattempted.
 *  - English first, Arabic underneath, on every learner-facing string.
 *  - No voice, no storage, no network: callers own persistence (the
 *    existing `simulationProgress` payload in src/simulation/progress.ts
 *    is the input shape for the due list).
 */

import { lessonMeta, quizMeta } from '../data/lessonIndex';
import {
  COMPETENCY_IDS,
  competenciesForLessonId,
  competencyTitle,
  type CompetencyId,
} from './competency';
import type { FsrsGrade } from './fsrsScheduler';
import { SIMULATION_SCENARIO_LABELS } from '../simulation/analytics';
import {
  SIMULATION_SCENARIO_IDS,
  type SimulationProgress,
  type SimulationScenarioId,
} from '../simulation/progress';
import { RELATED_LESSON_IDS, SCENARIO_STEM, type Bilingual } from '../simulation/scenario';
import { SEPSIS_RELATED_LESSON_IDS, SEPSIS_STEM } from '../simulation/sepsisScenario';
import {
  ANAPHYLAXIS_RELATED_LESSON_IDS,
  ANAPHYLAXIS_STEM,
} from '../simulation/anaphylaxisScenario';
import { STROKE_RELATED_LESSON_IDS, STROKE_STEM } from '../simulation/strokeScenario';
import { MI_RELATED_LESSON_IDS, MI_STEM } from '../simulation/miScenario';
import { DKA_RELATED_LESSON_IDS, DKA_STEM } from '../simulation/dkaScenario';
import { ASTHMA_RELATED_LESSON_IDS, ASTHMA_STEM } from '../simulation/asthmaScenario';
import {
  HYPOGLYCEMIA_RELATED_LESSON_IDS,
  HYPOGLYCEMIA_STEM,
} from '../simulation/hypoglycemiaScenario';
import { OPIOID_RELATED_LESSON_IDS, OPIOID_STEM } from '../simulation/opioidScenario';
import { GI_BLEED_RELATED_LESSON_IDS, GI_BLEED_STEM } from '../simulation/giBleedScenario';
import {
  STATUS_EPILEPTICUS_RELATED_LESSON_IDS,
  STATUS_EPILEPTICUS_STEM,
} from '../simulation/statusEpilepticusScenario';

export type { Bilingual, SimulationScenarioId };

/** A decision scoring below this fraction of its max is "weak". */
export const WEAK_DECISION_RATIO = 0.7;
/** A decision scoring at or above this fraction counts as a strength. */
export const STRONG_DECISION_RATIO = 0.9;

/** Cross-cutting lessons several scenarios remediate to. Verified in tests. */
const SBAR_LESSON_ID = 'NV-L04-031'; // SBAR Handover Communication
const ABCDE_LESSON_ID = 'NV-L14-004'; // The Primary Survey: The ABCDE Approach

/** [decisionId, lessonId, competencyId] — one row per scored decision. */
type DecisionRow = readonly [string, string, CompetencyId];

interface SimLearningSource {
  stem: Bilingual;
  relatedLessonIds: readonly string[];
  objectives: Bilingual[];
  quizTopics: Bilingual[];
  decisions: DecisionRow[];
}

const bi = (en: string, ar: string): Bilingual => ({ en, ar });

const SOURCES: Record<SimulationScenarioId, SimLearningSource> = {
  'code-blue': {
    stem: SCENARIO_STEM,
    relatedLessonIds: RELATED_LESSON_IDS,
    objectives: [
      bi(
        'Recognise cardiac arrest within a 10-second check and call the code team early.',
        'تعرّف على توقف القلب خلال فحص لا يتجاوز 10 ثوانٍ واطلب فريق الكود مبكراً.',
      ),
      bi(
        'Start high-quality compressions immediately and keep interruptions minimal.',
        'ابدأ ضغطات صدر عالية الجودة فوراً وقلّل الانقطاعات إلى الحد الأدنى.',
      ),
      bi(
        'Identify the rhythm and defibrillate shockable rhythms safely and early.',
        'حدّد النظم واصدم النظم القابلة للصدم بأمان ومبكراً.',
      ),
      bi(
        'Time epinephrine and ventilation to the algorithm and flag reversible causes.',
        'وقّت الإبينفرين والتهوية حسب الخوارزمية ونبّه للأسباب القابلة للعكس.',
      ),
    ],
    quizTopics: [
      bi(
        'High-quality CPR and AED use',
        'الإنعاش القلبي عالي الجودة واستخدام مزيل الرجفان الخارجي',
      ),
      bi(
        'Arrest rhythms: VF, VT, PEA, asystole',
        'نظم التوقف: الرجفان البطيني والتسارع البطيني والنشاط عديم النبض وانعدام الانقباض',
      ),
      bi(
        'Defibrillation safety and post-resuscitation care',
        'سلامة إزالة الرجفان والرعاية بعد الإنعاش',
      ),
    ],
    decisions: [
      ['recognize', 'NV-L14-007', 'emergency-response'],
      ['call-help', 'NV-L14-008', 'communication'],
      ['compressions-start', 'NV-L14-007', 'emergency-response'],
      ['compression-fraction', 'NV-L14-007', 'emergency-response'],
      ['rhythm-id', 'NV-L14-011', 'clinical-judgment'],
      ['defibrillation', 'NV-L14-009', 'emergency-response'],
      ['epinephrine', 'NV-L14-008', 'medication-safety'],
      ['ventilation', 'NV-L14-007', 'emergency-response'],
      ['reversible-cause', 'NV-L14-008', 'clinical-judgment'],
      ['shock-safety', 'NV-L14-009', 'patient-safety'],
    ],
  },
  sepsis: {
    stem: SEPSIS_STEM,
    relatedLessonIds: SEPSIS_RELATED_LESSON_IDS,
    objectives: [
      bi(
        'Recognise sepsis from infection plus organ-dysfunction signs using ABCDE and full vitals.',
        'تعرّف على الإنتان من العدوى مع علامات خلل الأعضاء باستخدام ABCDE والعلامات الحيوية كاملة.',
      ),
      bi(
        'Escalate early with SBAR and say "I suspect sepsis" plainly.',
        'صعّد مبكراً بأسلوب SBAR وقل بوضوح: «أشتبه في إنتان».',
      ),
      bi(
        'Sequence the first-hour bundle: oxygen, cultures and lactate, prescribed antibiotics, prescribed fluids.',
        'رتّب حزمة الساعة الأولى: الأكسجين، والمزارع واللاكتات، والمضادات الموصوفة، والسوائل الموصوفة.',
      ),
      bi(
        'Monitor urine output and reassess after treatment, re-escalating if not improving.',
        'راقب إخراج البول وأعد التقييم بعد العلاج، وصعّد مجدداً إن لم يتحسن المريض.',
      ),
    ],
    quizTopics: [
      bi('Sepsis warning signs and early recognition', 'علامات إنذار الإنتان والتعرف المبكر عليه'),
      bi('The sepsis bundle and first-hour priorities', 'حزمة الإنتان وأولويات الساعة الأولى'),
      bi('Septic shock recognition and reassessment', 'التعرف على الصدمة الإنتانية وإعادة التقييم'),
    ],
    decisions: [
      ['recognise', 'NV-L04-038', 'assessment'],
      ['escalate', SBAR_LESSON_ID, 'communication'],
      ['oxygen', 'NV-L14-015', 'emergency-response'],
      ['cultures-lactate', 'NV-L14-017', 'infection-control'],
      ['antibiotics', 'NV-L14-015', 'medication-safety'],
      ['fluids', 'NV-L14-017', 'emergency-response'],
      ['urine-monitoring', 'NV-L09-042', 'assessment'],
      ['source', 'NV-L09-042', 'clinical-judgment'],
      ['reassess', 'NV-L18-022', 'assessment'],
    ],
  },
  anaphylaxis: {
    stem: ANAPHYLAXIS_STEM,
    relatedLessonIds: ANAPHYLAXIS_RELATED_LESSON_IDS,
    objectives: [
      bi(
        'Recognise anaphylaxis early with ABCDE and full vitals.',
        'تعرّف على التأق مبكراً باستخدام ABCDE والعلامات الحيوية كاملة.',
      ),
      bi(
        'Stop the trigger and give IM adrenaline first-line without delay, as prescribed/protocol.',
        'أوقف المحفّز وأعطِ الأدرينالين العضلي كخط أول دون تأخير، حسب الوصفة أو البروتوكول.',
      ),
      bi(
        'Position safely — lie flat with legs raised, never stand the patient up.',
        'ضع المريض بأمان — مستلقياً مع رفع الساقين، ولا توقفه أبداً.',
      ),
      bi(
        'Reassess, watch for a biphasic reaction, document the allergy and hand over.',
        'أعد التقييم، وراقب التفاعل ثنائي الطور، ووثّق الحساسية وسلّم الحالة.',
      ),
    ],
    quizTopics: [
      bi(
        'Anaphylaxis recognition and first-line adrenaline',
        'التعرف على التأق والأدرينالين كخط أول',
      ),
      bi(
        'Hypersensitivity reactions and drug-allergy prevention',
        'تفاعلات فرط الحساسية والوقاية من حساسية الأدوية',
      ),
      bi('Shock categories and safe positioning', 'فئات الصدمة والوضعية الآمنة'),
    ],
    decisions: [
      ['recognise', 'NV-L14-016', 'assessment'],
      ['stop-trigger', 'NV-L06-032', 'medication-safety'],
      ['call-help', SBAR_LESSON_ID, 'communication'],
      ['adrenaline', 'NV-L14-016', 'medication-safety'],
      ['position', 'NV-L14-012', 'patient-safety'],
      ['oxygen', 'NV-L14-016', 'emergency-response'],
      ['iv-fluids', 'NV-L14-012', 'emergency-response'],
      ['repeat-adrenaline', 'NV-L14-016', 'medication-safety'],
      ['adjuncts', 'NV-L03-033', 'medication-safety'],
      ['reassess-observe', 'NV-L06-032', 'assessment'],
    ],
  },
  stroke: {
    stem: STROKE_STEM,
    relatedLessonIds: STROKE_RELATED_LESSON_IDS,
    objectives: [
      bi(
        'Recognise stroke with BE-FAST plus ABCDE vitals, early.',
        'تعرّف على السكتة الدماغية بفحص BE-FAST مع علامات ABCDE، مبكراً.',
      ),
      bi(
        'Establish last-known-well time and check capillary glucose without delaying imaging.',
        'حدّد وقت آخر مرة كان فيها المريض طبيعياً وافحص سكر الدم دون تأخير التصوير.',
      ),
      bi(
        'Keep nil by mouth and escalate to the stroke team with SBAR.',
        'أبقِ المريض دون تناول بالفم وصعّد لفريق السكتة بأسلوب SBAR.',
      ),
      bi(
        'Get urgent brain imaging without delay and report BP without rapid self-lowering.',
        'احصل على تصوير عاجل للدماغ دون تأخير وبلّغ ضغط الدم دون خفض سريع من تلقاء نفسك.',
      ),
    ],
    quizTopics: [
      bi('BE-FAST recognition and last-known-well', 'التعرف بفحص BE-FAST ووقت آخر طبيعي'),
      bi('Ischaemic versus haemorrhagic stroke care', 'رعاية السكتة الإقفارية مقابل النزفية'),
      bi(
        'Thrombolysis pathway, imaging and aspiration caution',
        'مسار إذابة الجلطة والتصوير والحذر من الاستنشاق',
      ),
    ],
    decisions: [
      ['recognise-befast', 'NV-L14-033', 'assessment'],
      ['last-known-well', 'NV-L14-033', 'clinical-judgment'],
      ['escalate', SBAR_LESSON_ID, 'communication'],
      ['glucose', 'NV-L18-024', 'assessment'],
      ['nil-by-mouth', 'NV-L08-022', 'patient-safety'],
      ['imaging', 'NV-L14-033', 'emergency-response'],
      ['bp-caution', 'NV-L08-023', 'clinical-judgment'],
      ['reassess-handover', SBAR_LESSON_ID, 'communication'],
      ['safety', 'NV-L14-033', 'patient-safety'],
    ],
  },
  mi: {
    stem: MI_STEM,
    relatedLessonIds: MI_RELATED_LESSON_IDS,
    objectives: [
      bi(
        'Rest the patient and assess ABCDE plus pain history early.',
        'أرح المريض وقيّم ABCDE مع تاريخ الألم مبكراً.',
      ),
      bi(
        'Obtain a 12-lead ECG inside the early teaching window and escalate with SBAR.',
        'احصل على تخطيط قلب 12 مسرى داخل نافذة التعليم المبكرة وصعّد بأسلوب SBAR.',
      ),
      bi(
        'Monitor cardiac rhythm, secure IV access and bloods without delaying reperfusion.',
        'راقب نظم القلب، وأمّن منفذاً وريدياً وعينات دم دون تأخير إعادة التروية.',
      ),
      bi(
        'Check allergy and bleeding risk; give medicines only as prescribed.',
        'تحقق من الحساسية وخطر النزيف؛ وأعطِ الأدوية حسب الوصفة فقط.',
      ),
    ],
    quizTopics: [
      bi(
        'STEMI versus NSTEMI and unstable angina',
        'احتشاء عضلة القلب بارتفاع ST مقابل غيره والذبحة غير المستقرة',
      ),
      bi('Chest-pain reasoning and the 12-lead ECG', 'الاستدلال في ألم الصدر وتخطيط القلب 12 مسرى'),
      bi(
        'Reperfusion pathway and prescribed-medicine checks',
        'مسار إعادة التروية وفحوص الأدوية الموصوفة',
      ),
    ],
    decisions: [
      ['rest-assess', 'NV-L18-020', 'assessment'],
      ['ecg', 'NV-L08-002', 'clinical-judgment'],
      ['escalate', SBAR_LESSON_ID, 'communication'],
      ['monitoring', 'cardio-03', 'assessment'],
      ['iv-bloods', 'NV-L14-032', 'clinical-judgment'],
      ['meds-check', 'NV-L14-032', 'medication-safety'],
      ['reperfusion', 'NV-L08-002', 'emergency-response'],
      ['reassess-handover', SBAR_LESSON_ID, 'communication'],
      ['safety', 'NV-L08-003', 'patient-safety'],
    ],
  },
  dka: {
    stem: DKA_STEM,
    relatedLessonIds: DKA_RELATED_LESSON_IDS,
    objectives: [
      bi('Assess ABCDE, dehydration and consciousness early.', 'قيّم ABCDE والجفاف والوعي مبكراً.'),
      bi(
        'Check glucose AND ketones early, with venous blood gas and bloods.',
        'افحص السكر والكيتونات معاً مبكراً، مع غازات الدم الوريدية وعينات الدم.',
      ),
      bi(
        'Give prescribed IV fluids without delay and review potassium before insulin.',
        'أعطِ السوائل الوريدية الموصوفة دون تأخير وراجع البوتاسيوم قبل الأنسولين.',
      ),
      bi(
        'Seek the trigger, monitor hourly and hand over in a structured way.',
        'ابحث عن المحفّز، وراقب كل ساعة، وسلّم الحالة بشكل منظم.',
      ),
    ],
    quizTopics: [
      bi(
        'DKA recognition: glucose, ketones, acidosis',
        'التعرف على الحماض الكيتوني: السكر والكيتونات والحموضة',
      ),
      bi(
        'Fluids, potassium and prescribed insulin safety',
        'السوائل والبوتاسيوم وسلامة الأنسولين الموصوف',
      ),
      bi('Diabetic emergencies and trigger review', 'طوارئ السكري ومراجعة المحفّزات'),
    ],
    decisions: [
      ['assess', 'NV-L08-036', 'assessment'],
      ['glucose-ketones', 'crit-02', 'assessment'],
      ['vbg-bloods', 'NV-L14-034', 'clinical-judgment'],
      ['escalate', SBAR_LESSON_ID, 'communication'],
      ['fluids', 'NV-L08-036', 'emergency-response'],
      ['potassium', 'NV-L14-034', 'medication-safety'],
      ['insulin', 'NV-L06-016', 'medication-safety'],
      ['trigger', 'NV-L08-034', 'clinical-judgment'],
      ['monitoring-handover', SBAR_LESSON_ID, 'communication'],
      ['safety', 'NV-L14-034', 'patient-safety'],
    ],
  },
  asthma: {
    stem: ASTHMA_STEM,
    relatedLessonIds: ASTHMA_RELATED_LESSON_IDS,
    objectives: [
      bi(
        'Assess ABCDE with the patient sat upright, plus SpO2 and respiratory assessment.',
        'قيّم ABCDE والمريض جالس منتصباً، مع تشبع الأكسجين وتقييم التنفس.',
      ),
      bi(
        'Give the prescribed bronchodilator early; peak flow only if it does not delay treatment.',
        'أعطِ موسّع الشعب الموصوف مبكراً؛ وقياس ذروة التدفق فقط إن لم يؤخر العلاج.',
      ),
      bi(
        'Reassess the response and escalate with SBAR without delay if not improving.',
        'أعد تقييم الاستجابة وصعّد بأسلوب SBAR دون تأخير إن لم يتحسن المريض.',
      ),
      bi(
        'Review triggers, inhaler technique and the action plan before discharge thinking.',
        'راجع المحفّزات وتقنية البخاخ وخطة العمل قبل التفكير في الخروج.',
      ),
    ],
    quizTopics: [
      bi('Acute asthma assessment and severity signs', 'تقييم الربو الحاد وعلامات الشدة'),
      bi('Bronchodilators and inhaled steroids', 'موسّعات الشعب والستيرويدات المستنشقة'),
      bi('Respiratory failure recognition', 'التعرف على الفشل التنفسي'),
    ],
    decisions: [
      ['assess-sit-up', 'NV-L04-011', 'assessment'],
      ['spo2-resp', 'NV-L04-011', 'assessment'],
      ['peak-flow', 'NV-L08-013', 'assessment'],
      ['bronchodilator', 'NV-L06-018', 'medication-safety'],
      ['reassess', 'NV-L08-013', 'assessment'],
      ['escalate', SBAR_LESSON_ID, 'communication'],
      ['steroids', 'NV-L06-018', 'medication-safety'],
      ['trigger-education', 'NV-L08-013', 'patient-education'],
      ['handover', SBAR_LESSON_ID, 'communication'],
      ['safety', 'NV-L08-020', 'patient-safety'],
    ],
  },
  hypoglycemia: {
    stem: HYPOGLYCEMIA_STEM,
    relatedLessonIds: HYPOGLYCEMIA_RELATED_LESSON_IDS,
    objectives: [
      bi(
        'Assess ABCDE, stay with the patient and check capillary glucose early.',
        'قيّم ABCDE، وابقَ مع المريض، وافحص سكر الدم الشعري مبكراً.',
      ),
      bi(
        'Give protocol fast-acting carbohydrate inside the early teaching window.',
        'أعطِ كربوهيدرات سريعة المفعول حسب البروتوكول داخل نافذة التعليم المبكرة.',
      ),
      bi(
        'Recheck glucose and symptoms after treatment; notify the prescriber with SBAR.',
        'أعد فحص السكر والأعراض بعد العلاج؛ وبلّغ الواصف بأسلوب SBAR.',
      ),
      bi(
        'Follow with longer-acting carbohydrate per protocol and review the cause with teach-back.',
        'تابع بكربوهيدرات أطول مفعولاً حسب البروتوكول وراجع السبب مع التأكد من فهم المريض.',
      ),
    ],
    quizTopics: [
      bi('Insulin types, action and hypoglycaemia risk', 'أنواع الأنسولين ومفعوله وخطر هبوط السكر'),
      bi('Oral hypoglycaemic drugs and safety', 'أدوية السكر الفموية وسلامتها'),
      bi('Blood-glucose physiology and cause review', 'فسيولوجيا سكر الدم ومراجعة الأسباب'),
    ],
    decisions: [
      ['assess-stay', ABCDE_LESSON_ID, 'assessment'],
      ['glucose-check', 'NV-L02-027', 'assessment'],
      ['fast-carb', 'NV-L08-034', 'emergency-response'],
      ['recheck', 'NV-L08-034', 'assessment'],
      ['escalate', SBAR_LESSON_ID, 'communication'],
      ['long-carb', 'NV-L08-035', 'patient-education'],
      ['cause-education', 'NV-L06-016', 'patient-education'],
      ['handover', SBAR_LESSON_ID, 'communication'],
      ['safety', 'NV-L06-017', 'medication-safety'],
    ],
  },
  opioid: {
    stem: OPIOID_STEM,
    relatedLessonIds: OPIOID_RELATED_LESSON_IDS,
    objectives: [
      bi(
        'Recognise opioid overdose: ABCDE, slow or absent breathing, call for help.',
        'تعرّف على جرعة الأفيون الزائدة: ABCDE وتنفس بطيء أو غائب، واطلب المساعدة.',
      ),
      bi(
        'Open and position the airway and ventilate with bag-valve mask plus oxygen.',
        'افتح مجرى الهواء وضع المريض بشكل صحيح وهوِّ بقناع الصمام الكيسي مع الأكسجين.',
      ),
      bi(
        'Give naloxone per protocol, titrated to breathing, and reassess.',
        'أعطِ النالوكسون حسب البروتوكول معايراً على التنفس، وأعد التقييم.',
      ),
      bi(
        'Observe for recurrence, review the cause and arrange referral/harm reduction.',
        'راقب عودة الأعراض، وراجع السبب، ورتّب الإحالة وتقليل الضرر.',
      ),
    ],
    quizTopics: [
      bi('Opioid overdose recognition and naloxone', 'التعرف على جرعة الأفيون الزائدة والنالوكسون'),
      bi('Airway management and ventilation', 'إدارة مجرى الهواء والتهوية'),
      bi('Opioid analgesics and safe pain management', 'المسكنات الأفيونية وإدارة الألم بأمان'),
    ],
    decisions: [
      ['assess-call-help', 'NV-L14-025', 'assessment'],
      ['airway', 'NV-L14-005', 'emergency-response'],
      ['ventilate', 'NV-L14-005', 'emergency-response'],
      ['naloxone', 'NV-L14-025', 'medication-safety'],
      ['reassess', 'NV-L14-026', 'assessment'],
      ['escalate', SBAR_LESSON_ID, 'communication'],
      ['observe', 'NV-L14-025', 'patient-safety'],
      ['cause-referral', 'NV-L06-012', 'patient-education'],
      ['handover', SBAR_LESSON_ID, 'communication'],
      ['safety', 'NV-L14-024', 'patient-safety'],
    ],
  },
  'gi-bleed': {
    stem: GI_BLEED_STEM,
    relatedLessonIds: GI_BLEED_RELATED_LESSON_IDS,
    objectives: [
      bi(
        'Recognise upper GI bleeding with ABCDE and call for help early.',
        'تعرّف على نزيف الجهاز الهضمي العلوي باستخدام ABCDE واطلب المساعدة مبكراً.',
      ),
      bi(
        'Secure two large-bore cannulae and bloods including group-and-crossmatch.',
        'أمّن قنيتين واسعتين وعينات دم تشمل فصيلة الدم والمطابقة.',
      ),
      bi(
        'Keep nil by mouth, watch the airway, and give fluids/blood only as prescribed with transfusion checks.',
        'أبقِ المريض دون تناول بالفم، وراقب مجرى الهواء، وأعطِ السوائل أو الدم حسب الوصفة فقط مع فحوص نقل الدم.',
      ),
      bi(
        'Flag NSAID/anticoagulant/antiplatelet medicines and prepare for the endoscopy pathway.',
        'نبّه لأدوية مضادات الالتهاب ومضادات التجلط ومضادات الصفيحات وجهّز لمسار المنظار.',
      ),
    ],
    quizTopics: [
      bi('Upper versus lower GI bleeding', 'نزيف الجهاز الهضمي العلوي مقابل السفلي'),
      bi('Hypovolaemic shock and resuscitation', 'الصدمة بنقص الحجم والإنعاش'),
      bi('Blood transfusion checks in emergency care', 'فحوص نقل الدم في رعاية الطوارئ'),
    ],
    decisions: [
      ['assess-call-help', 'NV-L09-002', 'assessment'],
      ['access-bloods', 'NV-L14-040', 'clinical-judgment'],
      ['escalate', SBAR_LESSON_ID, 'communication'],
      ['fluids-blood', 'NV-L14-040', 'patient-safety'],
      ['npo-airway', 'NV-L09-002', 'patient-safety'],
      ['oxygen-monitor', 'NV-L14-013', 'assessment'],
      ['meds-review', 'NV-L09-001', 'medication-safety'],
      ['reassess', 'NV-L14-013', 'assessment'],
      ['prepare-endoscopy', 'NV-L09-002', 'clinical-judgment'],
      ['handover', SBAR_LESSON_ID, 'communication'],
      ['safety', 'NV-L09-003', 'patient-safety'],
    ],
  },
  'status-epilepticus': {
    stem: STATUS_EPILEPTICUS_STEM,
    relatedLessonIds: STATUS_EPILEPTICUS_RELATED_LESSON_IDS,
    objectives: [
      bi(
        'Protect the patient, cushion the head, time the seizure and call for help.',
        'احمِ المريض، وضع وسادة تحت رأسه، ووقّت النوبة، واطلب المساعدة.',
      ),
      bi(
        'Care for the airway with oxygen to the prescribed target; suction ready, nothing in the mouth.',
        'اعتنِ بمجرى الهواء مع أكسجين حسب الهدف الموصوف؛ والشفط جاهز، ولا شيء في الفم.',
      ),
      bi(
        'Check capillary glucose and secure IV access while escalating early with SBAR.',
        'افحص سكر الدم الشعري وأمّن منفذاً وريدياً مع التصعيد المبكر بأسلوب SBAR.',
      ),
      bi(
        'Give prescribed emergency anti-seizure medicine exactly as prescribed, watching breathing, then recovery position.',
        'أعطِ دواء الطوارئ المضاد للنوبات تماماً كما وُصف مع مراقبة التنفس، ثم وضعية الإفاقة.',
      ),
    ],
    quizTopics: [
      bi('Status epilepticus emergency management', 'إدارة الحالة الصرعية المستمرة في الطوارئ'),
      bi('Seizures and epilepsy nursing care', 'رعاية التمريض للنوبات والصرع'),
      bi('ABCDE primary survey and airway care', 'المسح الأولي ABCDE ورعاية مجرى الهواء'),
    ],
    decisions: [
      ['protect-time-call-help', 'NV-L08-025', 'patient-safety'],
      ['airway-oxygen', 'NV-L14-005', 'emergency-response'],
      ['glucose-check', ABCDE_LESSON_ID, 'assessment'],
      ['iv-access', 'NV-L14-035', 'clinical-judgment'],
      ['escalate', SBAR_LESSON_ID, 'communication'],
      ['first-line-prescribed', 'NV-L14-035', 'medication-safety'],
      ['reassess', 'NV-L08-026', 'assessment'],
      ['recovery-position', 'NV-L08-025', 'patient-safety'],
      ['cause-review', 'NV-L08-025', 'clinical-judgment'],
      ['handover', SBAR_LESSON_ID, 'communication'],
      ['safety', 'NV-L08-026', 'patient-safety'],
    ],
  },
};

// ---------------------------------------------------------------------------
// Resolved references
// ---------------------------------------------------------------------------

export interface SimLessonRef {
  lessonId: string;
  title: string;
  subtitle: string;
  subtitleAr: string;
  level: number;
  unit: string;
  durationMin: number;
  /** The lesson's real quiz set, when it has one in the catalog. */
  quizSetId: string | null;
  quizTitle: string | null;
  quizQuestionCount: number | null;
  competencies: CompetencyId[];
}

export interface SimCompetencyWeight {
  competencyId: CompetencyId;
  title: string;
  /** Scored decisions in this scenario mapped to the competency. */
  decisionCount: number;
}

export interface SimLearningEntry {
  scenarioId: SimulationScenarioId;
  label: Bilingual;
  stem: Bilingual;
  objectives: Bilingual[];
  quizTopics: Bilingual[];
  /** Related lessons that resolve in the catalog, in scenario order. */
  relatedLessons: SimLessonRef[];
  /** Unique quiz sets linked from the related lessons. */
  quizSetIds: string[];
  competencies: SimCompetencyWeight[];
  /** Every scored decision id this scenario's engine produces. */
  decisionIds: string[];
}

function resolveLesson(lessonId: string): SimLessonRef | null {
  const meta = lessonMeta(lessonId);
  if (!meta) return null;
  const quiz = meta.quizSetId ? quizMeta(meta.quizSetId) : undefined;
  return {
    lessonId: meta.id,
    title: meta.title,
    subtitle: meta.subtitle,
    subtitleAr: meta.subtitleAr ?? '',
    level: meta.level,
    unit: meta.unit,
    durationMin: meta.durationMin,
    quizSetId: quiz ? quiz.id : null,
    quizTitle: quiz ? quiz.title : null,
    quizQuestionCount: quiz ? quiz.questionCount : null,
    competencies: competenciesForLessonId(meta.id),
  };
}

function competenciesFor(id: SimulationScenarioId): SimCompetencyWeight[] {
  const counts = new Map<CompetencyId, number>();
  for (const [, , competencyId] of SOURCES[id].decisions) {
    counts.set(competencyId, (counts.get(competencyId) ?? 0) + 1);
  }
  return [...counts.entries()]
    .map(([competencyId, decisionCount]) => ({
      competencyId,
      title: competencyTitle(competencyId),
      decisionCount,
    }))
    .sort(
      (a, b) =>
        b.decisionCount - a.decisionCount ||
        COMPETENCY_IDS.indexOf(a.competencyId) - COMPETENCY_IDS.indexOf(b.competencyId),
    );
}

/** Full learning map for one scenario, resolved against the catalog. */
export function simLearningEntry(id: SimulationScenarioId): SimLearningEntry {
  const source = SOURCES[id];
  const relatedLessons = source.relatedLessonIds
    .map(resolveLesson)
    .filter((ref): ref is SimLessonRef => ref !== null);
  const quizSetIds: string[] = [];
  for (const ref of relatedLessons) {
    if (ref.quizSetId && !quizSetIds.includes(ref.quizSetId)) {
      quizSetIds.push(ref.quizSetId);
    }
  }
  return {
    scenarioId: id,
    label: SIMULATION_SCENARIO_LABELS[id],
    stem: source.stem,
    objectives: source.objectives,
    quizTopics: source.quizTopics,
    relatedLessons,
    quizSetIds,
    competencies: competenciesFor(id),
    decisionIds: source.decisions.map(([decisionId]) => decisionId),
  };
}

/** All 11 entries, in SIMULATION_SCENARIO_IDS order. */
export function allSimLearningEntries(): SimLearningEntry[] {
  return SIMULATION_SCENARIO_IDS.map(simLearningEntry);
}

// ---------------------------------------------------------------------------
// Pre-brief
// ---------------------------------------------------------------------------

export interface PreBriefLesson extends SimLessonRef {
  /** True/false when completion data was supplied; null when unknown. */
  completed: boolean | null;
  /** The first related lesson is the core prerequisite. */
  isCore: boolean;
}

export interface SimPreBrief {
  scenarioId: SimulationScenarioId;
  label: Bilingual;
  stem: Bilingual;
  objectives: Bilingual[];
  quizTopics: Bilingual[];
  competencies: SimCompetencyWeight[];
  prerequisiteLessons: PreBriefLesson[];
  /** Sum of related-lesson durations the learner has not completed
   *  (all of them when completion is unknown). */
  estimatedPrepMinutes: number;
  /** Core lesson completed; null when completion data was not supplied. */
  corePrerequisiteMet: boolean | null;
  disclaimer: Bilingual;
}

export const SIM_LEARNING_DISCLAIMER: Bilingual = bi(
  'Educational simulation only — scores are for learning, not certification or clinical competence evidence. Follow local protocol and prescriber orders with real patients.',
  'محاكاة تعليمية فقط — الدرجات للتعلم، وليست شهادة ولا دليل كفاءة سريرية. اتبع البروتوكول المحلي وأوامر الطبيب المعالج مع المرضى الحقيقيين.',
);

export function preBrief(
  id: SimulationScenarioId,
  opts?: { completedLessonIds?: ReadonlySet<string> },
): SimPreBrief {
  const entry = simLearningEntry(id);
  const completed = opts?.completedLessonIds;
  const prerequisiteLessons = entry.relatedLessons.map((ref, index) => ({
    ...ref,
    completed: completed ? completed.has(ref.lessonId) : null,
    isCore: index === 0,
  }));
  return {
    scenarioId: id,
    label: entry.label,
    stem: entry.stem,
    objectives: entry.objectives,
    quizTopics: entry.quizTopics,
    competencies: entry.competencies,
    prerequisiteLessons,
    estimatedPrepMinutes: prerequisiteLessons
      .filter((lesson) => lesson.completed !== true)
      .reduce((sum, lesson) => sum + lesson.durationMin, 0),
    corePrerequisiteMet: prerequisiteLessons.length === 0 ? null : prerequisiteLessons[0].completed,
    disclaimer: SIM_LEARNING_DISCLAIMER,
  };
}

// ---------------------------------------------------------------------------
// Debrief → remediation
// ---------------------------------------------------------------------------

/** Structural subset of every engine's DecisionScore. */
export interface SimDecisionInput {
  id: string;
  label?: Bilingual;
  points: number;
  maxPoints: number;
  detail?: Bilingual;
}

export type RemediationSeverity = 'missed' | 'weak' | 'partial';

export interface RemediationRecommendation {
  decisionId: string;
  label: Bilingual;
  points: number;
  maxPoints: number;
  /** points / maxPoints, 0–1. */
  ratio: number;
  severity: RemediationSeverity;
  competencyId: CompetencyId;
  competencyTitle: string;
  /** False when the decision id is unknown to the map (fallback lesson). */
  mapped: boolean;
  lesson: SimLessonRef | null;
  reason: Bilingual;
}

export interface StudyPlanItem {
  lesson: SimLessonRef;
  /** Weak decisions that point at this lesson, worst first. */
  decisionIds: string[];
}

export interface SimDebrief {
  scenarioId: SimulationScenarioId;
  label: Bilingual;
  /** Weak decisions, most points lost first. */
  recommendations: RemediationRecommendation[];
  /** Recommendations deduplicated by lesson, same priority order. */
  studyPlan: StudyPlanItem[];
  /** Decisions at/above STRONG_DECISION_RATIO, best first. */
  strengths: { decisionId: string; label: Bilingual; ratio: number }[];
  weakCount: number;
  decisionCount: number;
  /** Competencies hit by weak decisions, most lost points first. */
  weakCompetencies: { competencyId: CompetencyId; title: string; lostPoints: number }[];
  disclaimer: Bilingual;
}

function severityFor(ratio: number): RemediationSeverity {
  if (ratio <= 0) return 'missed';
  if (ratio < 0.5) return 'weak';
  return 'partial';
}

export function debriefRemediation(
  id: SimulationScenarioId,
  decisions: readonly SimDecisionInput[],
  opts?: { maxRecommendations?: number },
): SimDebrief {
  const source = SOURCES[id];
  const byDecision = new Map(
    source.decisions.map(([decisionId, lessonId, competencyId]) => [
      decisionId,
      { lessonId, competencyId },
    ]),
  );
  const fallbackLessonId = source.relatedLessonIds[0];

  const valid = decisions.filter(
    (d) =>
      typeof d.id === 'string' &&
      Number.isFinite(d.points) &&
      Number.isFinite(d.maxPoints) &&
      d.maxPoints > 0,
  );

  const scored = valid.map((d) => ({
    input: d,
    ratio: Math.min(Math.max(d.points, 0), d.maxPoints) / d.maxPoints,
    lost: d.maxPoints - Math.min(Math.max(d.points, 0), d.maxPoints),
  }));

  const weak = scored
    .filter((s) => s.ratio < WEAK_DECISION_RATIO)
    .sort((a, b) => b.lost - a.lost || a.ratio - b.ratio);

  const cap = opts?.maxRecommendations;
  const selected = cap === undefined ? weak : weak.slice(0, Math.max(0, Math.floor(cap)));

  const recommendations: RemediationRecommendation[] = selected.map((s) => {
    const mapped = byDecision.get(s.input.id);
    const lessonId = mapped?.lessonId ?? fallbackLessonId;
    const competencyId = mapped?.competencyId ?? 'emergency-response';
    const lesson = resolveLesson(lessonId);
    const label = s.input.label ?? bi(s.input.id, s.input.id);
    return {
      decisionId: s.input.id,
      label,
      points: s.input.points,
      maxPoints: s.input.maxPoints,
      ratio: s.ratio,
      severity: severityFor(s.ratio),
      competencyId,
      competencyTitle: competencyTitle(competencyId),
      mapped: mapped !== undefined,
      lesson,
      reason: lesson
        ? bi(
            `Review "${lesson.title}"${lesson.quizSetId ? ' and take its quiz' : ''}, then re-run this scenario.`,
            `راجع درس «${lesson.title}»${lesson.quizSetId ? ' وحلّ اختباره' : ''}، ثم أعد تشغيل هذا السيناريو.`,
          )
        : bi(
            'Review the related lessons for this scenario, then re-run it.',
            'راجع الدروس المرتبطة بهذا السيناريو، ثم أعد تشغيله.',
          ),
    };
  });

  const studyPlan: StudyPlanItem[] = [];
  for (const rec of recommendations) {
    if (!rec.lesson) continue;
    const existing = studyPlan.find((item) => item.lesson.lessonId === rec.lesson?.lessonId);
    if (existing) existing.decisionIds.push(rec.decisionId);
    else studyPlan.push({ lesson: rec.lesson, decisionIds: [rec.decisionId] });
  }

  const lostByCompetency = new Map<CompetencyId, number>();
  for (const s of weak) {
    const competencyId = byDecision.get(s.input.id)?.competencyId ?? 'emergency-response';
    lostByCompetency.set(competencyId, (lostByCompetency.get(competencyId) ?? 0) + s.lost);
  }

  return {
    scenarioId: id,
    label: SIMULATION_SCENARIO_LABELS[id],
    recommendations,
    studyPlan,
    strengths: scored
      .filter((s) => s.ratio >= STRONG_DECISION_RATIO)
      .sort((a, b) => b.ratio - a.ratio)
      .map((s) => ({
        decisionId: s.input.id,
        label: s.input.label ?? bi(s.input.id, s.input.id),
        ratio: s.ratio,
      })),
    weakCount: weak.length,
    decisionCount: valid.length,
    weakCompetencies: [...lostByCompetency.entries()]
      .map(([competencyId, lostPoints]) => ({
        competencyId,
        title: competencyTitle(competencyId),
        lostPoints,
      }))
      .sort((a, b) => b.lostPoints - a.lostPoints),
    disclaimer: SIM_LEARNING_DISCLAIMER,
  };
}

/** Convenience wrapper for an engine ScoreReport ({ total, maxTotal, decisions }). */
export function debriefFromScoreReport(
  id: SimulationScenarioId,
  report: { decisions: readonly SimDecisionInput[] },
  opts?: { maxRecommendations?: number },
): SimDebrief {
  return debriefRemediation(id, report.decisions, opts);
}

// ---------------------------------------------------------------------------
// Spaced re-run schedule
// ---------------------------------------------------------------------------

export {
  RERUN_BANDS,
  rerunDueList,
  spacedRerunSchedule,
  type RerunBand,
  type RerunDueItem,
  type RerunSchedule,
} from './simRerun';

// ---------------------------------------------------------------------------
// Catalog verification (honesty self-check)
// ---------------------------------------------------------------------------

export interface SimLearningCatalogCheck {
  scenarios: number;
  relatedLessonRefs: number;
  missingRelatedLessonIds: string[];
  decisionMappings: number;
  missingDecisionLessonIds: string[];
  /** Quiz sets linked from related + decision lessons. */
  quizRefs: number;
  lessonsWithoutQuiz: string[];
  uniqueLessonIds: number;
  uniqueQuizSetIds: number;
}

/**
 * Resolve every lesson/quiz reference in the map against the catalog.
 * `missing*` must be empty; tests assert it, and a future catalog change
 * that renames an id fails loudly here instead of in the UI.
 */
export function verifySimLearningCatalog(): SimLearningCatalogCheck {
  const missingRelated = new Set<string>();
  const missingDecision = new Set<string>();
  const lessonsWithoutQuiz = new Set<string>();
  const uniqueLessons = new Set<string>();
  const uniqueQuizzes = new Set<string>();
  let relatedLessonRefs = 0;
  let decisionMappings = 0;

  const checkLesson = (lessonId: string, missing: Set<string>) => {
    const ref = resolveLesson(lessonId);
    if (!ref) {
      missing.add(lessonId);
      return;
    }
    uniqueLessons.add(lessonId);
    if (ref.quizSetId) uniqueQuizzes.add(ref.quizSetId);
    else lessonsWithoutQuiz.add(lessonId);
  };

  for (const id of SIMULATION_SCENARIO_IDS) {
    const source = SOURCES[id];
    relatedLessonRefs += source.relatedLessonIds.length;
    for (const lessonId of source.relatedLessonIds) {
      checkLesson(lessonId, missingRelated);
    }
    decisionMappings += source.decisions.length;
    for (const [, lessonId] of source.decisions) {
      checkLesson(lessonId, missingDecision);
    }
  }

  return {
    scenarios: SIMULATION_SCENARIO_IDS.length,
    relatedLessonRefs,
    missingRelatedLessonIds: [...missingRelated],
    decisionMappings,
    missingDecisionLessonIds: [...missingDecision],
    quizRefs: uniqueQuizzes.size,
    lessonsWithoutQuiz: [...lessonsWithoutQuiz],
    uniqueLessonIds: uniqueLessons.size,
    uniqueQuizSetIds: uniqueQuizzes.size,
  };
}
