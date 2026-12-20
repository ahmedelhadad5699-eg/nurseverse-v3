// Competency engine — V4 Phase 2.
//
// Completion-only progress says "you opened the lesson". This module says what
// the learner can actually do, and it only ever reports evidence the app holds:
// finished lessons and answered questions.
//
// How content is mapped to the eight core competencies (also seeded in
// db/schema-v4.sql): a lesson's own `competencyTags` win when present; otherwise
// a documented keyword heuristic over its title, subtitle and unit decides. A
// quiz set inherits the competencies of the lessons that link it, falling back
// to keywords over its own title and description. The heuristic is metadata, not
// clinical content: it decides which competency a question counts towards, never
// what the question says. Anything derived this way is marked as inferred.
//
// Mastery = 40% lesson coverage + 60% question accuracy for that competency, and
// every figure carries the confidence its evidence count supports. A competency
// with lessons finished but no questions answered is reported as unproven rather
// than mastered.

import { LESSON_INDEX, QUIZ_INDEX } from '../data/lessonIndex';
import type { LessonMeta, QuizSetMeta } from '../data/lessonIndex';

export type CompetencyId =
  | 'assessment'
  | 'clinical-judgment'
  | 'patient-safety'
  | 'infection-control'
  | 'medication-safety'
  | 'emergency-response'
  | 'communication'
  | 'patient-education';

export interface CompetencyDefinition {
  id: CompetencyId;
  title: string;
  titleAr: string;
  domain: string;
  description: string;
  /** Ionicons name used by the dashboard. */
  icon: string;
}

/** Mirrors the competency_definitions seed in db/schema-v4.sql. */
export const COMPETENCIES: CompetencyDefinition[] = [
  {
    id: 'assessment',
    title: 'Patient assessment',
    titleAr: 'تقييم المريض',
    domain: 'Clinical',
    description:
      'Systematic assessment: ABCDE, vital signs, focused examination and recognising change.',
    icon: 'pulse-outline',
  },
  {
    id: 'clinical-judgment',
    title: 'Clinical judgement',
    titleAr: 'الحكم السريري',
    domain: 'Clinical',
    description: 'Interpreting findings, prioritising and deciding the next action.',
    icon: 'git-compare-outline',
  },
  {
    id: 'patient-safety',
    title: 'Patient safety',
    titleAr: 'سلامة المريض',
    domain: 'Safety',
    description: 'Preventing harm: identification, falls, pressure injury, escalation.',
    icon: 'shield-checkmark-outline',
  },
  {
    id: 'infection-control',
    title: 'Infection prevention',
    titleAr: 'مكافحة العدوى',
    domain: 'Safety',
    description: 'Hand hygiene, isolation, asepsis and safe device care.',
    icon: 'water-outline',
  },
  {
    id: 'medication-safety',
    title: 'Medication safety',
    titleAr: 'سلامة الأدوية',
    domain: 'Safety',
    description:
      'The rights of administration, calculations, high-alert medicines and error prevention.',
    icon: 'medkit-outline',
  },
  {
    id: 'emergency-response',
    title: 'Emergency response',
    titleAr: 'الاستجابة للطوارئ',
    domain: 'Acute care',
    description: 'Recognising and responding to deterioration, arrest and time-critical events.',
    icon: 'flash-outline',
  },
  {
    id: 'communication',
    title: 'Communication',
    titleAr: 'التواصل',
    domain: 'Professional',
    description: 'Therapeutic communication, handover and documentation.',
    icon: 'chatbubbles-outline',
  },
  {
    id: 'patient-education',
    title: 'Patient education',
    titleAr: 'تثقيف المريض',
    domain: 'Professional',
    description: 'Teaching self-care, medicines and safety in plain language.',
    icon: 'school-outline',
  },
];

export const COMPETENCY_IDS: CompetencyId[] = COMPETENCIES.map((c) => c.id);

export function competencyTitle(id: CompetencyId): string {
  return COMPETENCIES.find((c) => c.id === id)?.title ?? id;
}

/** Tags written on newer lessons, mapped to the core eight. */
const TAG_ALIASES: Record<string, CompetencyId> = {
  assessment: 'assessment',
  'patient-assessment': 'assessment',
  'vital-signs': 'assessment',
  monitoring: 'assessment',
  judgement: 'clinical-judgment',
  'clinical-judgment': 'clinical-judgment',
  reasoning: 'clinical-judgment',
  prioritisation: 'clinical-judgment',
  prioritization: 'clinical-judgment',
  safety: 'patient-safety',
  'patient-safety': 'patient-safety',
  falls: 'patient-safety',
  'pressure-injury': 'patient-safety',
  'infection-control': 'infection-control',
  asepsis: 'infection-control',
  hygiene: 'infection-control',
  medication: 'medication-safety',
  'medication-safety': 'medication-safety',
  pharmacology: 'medication-safety',
  calculations: 'medication-safety',
  emergency: 'emergency-response',
  'emergency-response': 'emergency-response',
  resuscitation: 'emergency-response',
  deterioration: 'emergency-response',
  communication: 'communication',
  documentation: 'communication',
  handover: 'communication',
  education: 'patient-education',
  'patient-education': 'patient-education',
  teaching: 'patient-education',
};

const KEYWORDS: { id: CompetencyId; re: RegExp }[] = [
  {
    id: 'assessment',
    re: /\bassess\w*|\bvital\w*|\bexamin\w*|\bobserv\w*|\bmonitor\w*|\bgcs\b|\btriage\b|\bhistory\b|\bpain\b/i,
  },
  {
    id: 'clinical-judgment',
    re: /\bpathophysiolog\w*|\bdiagnos\w*|\binterpret\w*|\babg\b|\becg\b|\bacid[- ]base\b|\bprioriti[sz]\w*|\bdifferential\b/i,
  },
  {
    id: 'patient-safety',
    re: /\bsafety\b|\bfall\w*|\bpressure (ulcer|injur\w*)|\bidentif\w*|\bescalat\w*|\brestrain\w*|\bmedication error\b/i,
  },
  {
    id: 'infection-control',
    re: /\binfection\w*|\baseps\w*|\bsteril\w*|\bhygien\w*|\bppe\b|\bisolation\b|\bprecaution\w*|\bcatheter[- ]associated\b|\bcauti\b/i,
  },
  {
    id: 'medication-safety',
    re: /\bmedicat\w*|\bdrug\w*|\bdos(e|age)\w*|\bpharmacolog\w*|\binsulin\b|\bantibiotic\w*|\bprescri\w*|\binfusion\b|\biv fluid\w*|\bcalculat\w*/i,
  },
  {
    id: 'emergency-response',
    re: /\bemergenc\w*|\bresuscitat\w*|\bcpr\b|\bshock\b|\barrest\b|\bsepsis\b|\bseptic\b|\bdeteriorat\w*|\bcode blue\b|\banaphyla\w*/i,
  },
  {
    id: 'communication',
    re: /\bcommunicat\w*|\bhandover\b|\bsbar\b|\bdocument\w*|\bchart\w*|\breport\w*|\brecord\w*|\btherapeutic relationship\b/i,
  },
  {
    id: 'patient-education',
    re: /\beducat\w*|\bteach\w*|\bself[- ]care\b|\bdischarge\b|\bcounsel\w*|\bhealth promotion\b/i,
  },
];

/** Competencies named by free text, in a stable order with no duplicates. */
export function competenciesForText(text: string): CompetencyId[] {
  const found: CompetencyId[] = [];
  for (const { id, re } of KEYWORDS) {
    if (re.test(text) && !found.includes(id)) found.push(id);
  }
  return found;
}

/** Tags first (they are authored), keywords second (inferred). */
export function competenciesForLesson(lesson: {
  title: string;
  subtitle?: string;
  unit?: string;
  competencyTags?: string[];
}): CompetencyId[] {
  const fromTags: CompetencyId[] = [];
  for (const tag of lesson.competencyTags ?? []) {
    const id =
      TAG_ALIASES[
        tag
          .toLowerCase()
          .trim()
          .replace(/[\s_]+/g, '-')
      ];
    if (id && !fromTags.includes(id)) fromTags.push(id);
  }
  if (fromTags.length > 0) return fromTags;
  return competenciesForText(`${lesson.title} ${lesson.subtitle ?? ''} ${lesson.unit ?? ''}`);
}

const lessonCompetencies = new Map<string, CompetencyId[]>();
for (const lesson of LESSON_INDEX) {
  lessonCompetencies.set(lesson.id, competenciesForLesson(lesson));
}

const setCompetencies = new Map<string, CompetencyId[]>();
{
  const bySet = new Map<string, CompetencyId[]>();
  for (const lesson of LESSON_INDEX) {
    if (!lesson.quizSetId) continue;
    const ids = lessonCompetencies.get(lesson.id) ?? [];
    const list = bySet.get(lesson.quizSetId) ?? [];
    for (const id of ids) if (!list.includes(id)) list.push(id);
    bySet.set(lesson.quizSetId, list);
  }
  for (const quiz of QUIZ_INDEX) {
    const linked = bySet.get(quiz.id);
    setCompetencies.set(
      quiz.id,
      linked && linked.length > 0
        ? linked
        : competenciesForText(`${quiz.title} ${quiz.description} ${quiz.category}`),
    );
  }
}

export function competenciesForLessonId(lessonId: string): CompetencyId[] {
  return lessonCompetencies.get(lessonId) ?? [];
}

export function competenciesForSet(setId: string): CompetencyId[] {
  return setCompetencies.get(setId) ?? [];
}

export type Confidence = 'none' | 'low' | 'medium' | 'high';

export interface CompetencyProfile {
  id: CompetencyId;
  title: string;
  titleAr: string;
  domain: string;
  icon: string;
  /** 0-100. 40% lesson coverage + 60% question accuracy. */
  mastery: number;
  confidence: Confidence;
  lessonsTotal: number;
  lessonsDone: number;
  setsTotal: number;
  setsAttempted: number;
  questionsAnswered: number;
  questionsCorrect: number;
  /** True when the competency has no question evidence, so mastery is unproven. */
  unproven: boolean;
  nextLessonId?: string;
  nextSetId?: string;
}

export interface CompetencyInput {
  completedLessonIds: ReadonlySet<string>;
  quizAttempts: Record<string, { setId: string; score: number; total: number }>;
}

function confidenceFor(evidence: number): Confidence {
  if (evidence >= 40) return 'high';
  if (evidence >= 12) return 'medium';
  if (evidence > 0) return 'low';
  return 'none';
}

/** Mastery profile for every core competency, from real evidence only. */
export function competencyProfile(input: CompetencyInput): CompetencyProfile[] {
  const completed = input.completedLessonIds;
  const attempts = Object.values(input.quizAttempts);

  return COMPETENCIES.map((definition) => {
    const lessons = LESSON_INDEX.filter((lesson) =>
      (lessonCompetencies.get(lesson.id) ?? []).includes(definition.id),
    );
    const sets = QUIZ_INDEX.filter((quiz) =>
      (setCompetencies.get(quiz.id) ?? []).includes(definition.id),
    );

    const lessonsDone = lessons.filter((lesson) => completed.has(lesson.id)).length;
    let questionsAnswered = 0;
    let questionsCorrect = 0;
    let setsAttempted = 0;
    for (const attempt of attempts) {
      if (!(setCompetencies.get(attempt.setId) ?? []).includes(definition.id)) continue;
      setsAttempted += 1;
      questionsAnswered += attempt.total;
      questionsCorrect += attempt.score;
    }

    const coverage = lessons.length === 0 ? 0 : lessonsDone / lessons.length;
    const accuracy = questionsAnswered === 0 ? 0 : questionsCorrect / questionsAnswered;
    const unproven = questionsAnswered === 0;
    const mastery = unproven
      ? Math.round(coverage * 50)
      : Math.round(100 * (0.4 * coverage + 0.6 * accuracy));

    const nextLesson = lessons.find((lesson) => !completed.has(lesson.id));
    const attemptedSetIds = new Set(attempts.map((attempt) => attempt.setId));
    const nextSet = sets.find((quiz) => !attemptedSetIds.has(quiz.id)) ?? sets[0];

    return {
      id: definition.id,
      title: definition.title,
      titleAr: definition.titleAr,
      domain: definition.domain,
      icon: definition.icon,
      mastery,
      confidence: confidenceFor(lessonsDone + questionsAnswered),
      lessonsTotal: lessons.length,
      lessonsDone,
      setsTotal: sets.length,
      setsAttempted,
      questionsAnswered,
      questionsCorrect,
      unproven,
      nextLessonId: nextLesson?.id,
      nextSetId: nextSet?.id,
    };
  });
}

/** Lowest mastery that has any evidence behind it. */
export function weakestCompetency(profile: CompetencyProfile[]): CompetencyProfile | undefined {
  const withEvidence = profile.filter((entry) => entry.confidence !== 'none');
  if (withEvidence.length === 0) return undefined;
  return withEvidence.reduce((worst, entry) => (entry.mastery < worst.mastery ? entry : worst));
}

/** One line the learner can act on, in plain words. */
export function nextActionFor(entry: CompetencyProfile): string {
  if (entry.lessonsTotal === 0) return 'No content is mapped to this competency yet.';
  if (entry.unproven) {
    return entry.nextSetId
      ? 'Finish a quiz set for this competency to prove it, not just the lessons.'
      : 'Answer quiz questions for this competency to prove it.';
  }
  if (entry.nextLessonId && entry.lessonsDone < entry.lessonsTotal) {
    return `Finish the remaining ${entry.lessonsTotal - entry.lessonsDone} lesson(s) for this competency.`;
  }
  return 'Keep this competency fresh with a short practice set.';
}

/** Aggregate mastery used by the dashboard ring. */
export function overallMastery(profile: CompetencyProfile[]): number {
  const proven = profile.filter((entry) => entry.confidence !== 'none');
  if (proven.length === 0) return 0;
  const total = proven.reduce((sum, entry) => sum + entry.mastery, 0);
  return Math.round(total / proven.length);
}

export type { LessonMeta, QuizSetMeta };
