/**
 * NurseVerse V3 — Phase 2 GUI logic (Skill Galaxy, live-pulse home,
 * body-map explorer).
 *
 * Pure functions only: no React, no storage, no network. Every number
 * these functions return is derived from data passed in by the caller
 * (catalog index, stored progress, diagnostic result) — nothing here
 * invents counts, scores or activity. Screens own navigation; this
 * module only describes what is real and where it leads.
 */

import type { LessonMeta, QuizSetMeta } from '../data/lessonIndex';
import type { Disease } from '../data/types';
import type { DiagnosticQuestion } from '../diagnostic/questions';

// ---------------------------------------------------------------------
// Shared route descriptor (screens translate this into navigation calls)
// ---------------------------------------------------------------------

export interface GuiRoute {
  name: string;
  params?: Record<string, string | number | boolean>;
}

// ---------------------------------------------------------------------
// Skill Galaxy — 18 level nodes lit by real completion + quiz evidence
// ---------------------------------------------------------------------

export type GalaxyNodeStatus = 'mastered' | 'lit' | 'current' | 'recommended-later' | 'open';

export interface GalaxyLevelInput {
  /** Display (teaching-order) level number, 1..18. */
  number: number;
  title: string;
}

export interface QuizAttemptLike {
  setId: string;
  score: number;
  total: number;
}

export interface GalaxyNode {
  level: number;
  title: string;
  lessonsDone: number;
  lessonsTotal: number;
  /** Lesson completion, 0..100. */
  completionPct: number;
  quizSetsTotal: number;
  quizSetsAttempted: number;
  questionsAnswered: number;
  questionsCorrect: number;
  /**
   * Evidence-based mastery, 0..100, same discipline as the competency
   * engine: proven mastery is 40% lesson coverage + 60% question
   * accuracy; with no answered questions it is capped at half the
   * coverage and flagged `unproven` rather than presented as mastery.
   */
  masteryPct: number;
  unproven: boolean;
  status: GalaxyNodeStatus;
  /** Display level recommended before this one, when gated by advice. */
  recommendedAfterLevel?: number;
  nextLessonId?: string;
  nextLessonTitle?: string;
  nextQuizSetId?: string;
  nextQuizTitle?: string;
}

/**
 * A node is only ever *recommended* later — existing access is never
 * removed. The recommendation applies when the previous display level
 * is less than half complete and this level has not been started; once
 * a learner has started a level, the advice no longer applies to it.
 */
export const GALAXY_RECOMMENDED_AFTER_PCT = 50;

export function buildGalaxyNodes(input: {
  levels: GalaxyLevelInput[];
  lessons: LessonMeta[];
  quizzes: QuizSetMeta[];
  completedLessonIds: ReadonlySet<string>;
  quizAttempts: Record<string, QuizAttemptLike>;
}): GalaxyNode[] {
  const lessonsByLevel = new Map<number, LessonMeta[]>();
  for (const lesson of input.lessons) {
    const list = lessonsByLevel.get(lesson.level) ?? [];
    list.push(lesson);
    lessonsByLevel.set(lesson.level, list);
  }
  const quizzesByLevel = new Map<number, QuizSetMeta[]>();
  for (const quiz of input.quizzes) {
    if (quiz.level === undefined) continue;
    const list = quizzesByLevel.get(quiz.level) ?? [];
    list.push(quiz);
    quizzesByLevel.set(quiz.level, list);
  }

  const partial = input.levels.map((level) => {
    const lessons = lessonsByLevel.get(level.number) ?? [];
    const quizzes = quizzesByLevel.get(level.number) ?? [];
    const lessonsDone = lessons.filter((l) => input.completedLessonIds.has(l.id)).length;
    const completionPct =
      lessons.length === 0 ? 0 : Math.round((lessonsDone / lessons.length) * 100);

    let quizSetsAttempted = 0;
    let questionsAnswered = 0;
    let questionsCorrect = 0;
    for (const quiz of quizzes) {
      const attempt = input.quizAttempts[quiz.id];
      if (!attempt) continue;
      quizSetsAttempted += 1;
      questionsAnswered += Math.max(0, attempt.total);
      questionsCorrect += Math.min(Math.max(0, attempt.score), Math.max(0, attempt.total));
    }
    const unproven = questionsAnswered === 0;
    const coverage = lessons.length === 0 ? 0 : lessonsDone / lessons.length;
    const accuracy = unproven ? 0 : questionsCorrect / questionsAnswered;
    const masteryPct = unproven
      ? Math.round(coverage * 50)
      : Math.round(100 * (0.4 * coverage + 0.6 * accuracy));

    const nextLesson = lessons.find((l) => !input.completedLessonIds.has(l.id));
    const nextQuiz = quizzes.find((q) => input.quizAttempts[q.id] === undefined) ?? quizzes[0];

    return {
      level: level.number,
      title: level.title,
      lessonsDone,
      lessonsTotal: lessons.length,
      completionPct,
      quizSetsTotal: quizzes.length,
      quizSetsAttempted,
      questionsAnswered,
      questionsCorrect,
      masteryPct,
      unproven,
      nextLessonId: nextLesson?.id,
      nextLessonTitle: nextLesson?.title,
      nextQuizSetId: nextQuiz?.id,
      nextQuizTitle: nextQuiz?.title,
    };
  });

  const currentLevel = partial.find((n) => n.lessonsDone < n.lessonsTotal)?.level;

  return partial.map((node, index) => {
    const previous = index > 0 ? partial[index - 1] : undefined;
    const recommendedLater =
      previous !== undefined &&
      node.lessonsDone === 0 &&
      previous.completionPct < GALAXY_RECOMMENDED_AFTER_PCT &&
      node.level !== currentLevel;
    const status: GalaxyNodeStatus =
      node.lessonsTotal > 0 &&
      node.lessonsDone >= node.lessonsTotal &&
      !node.unproven &&
      node.masteryPct >= 80
        ? 'mastered'
        : node.level === currentLevel
          ? 'current'
          : recommendedLater
            ? 'recommended-later'
            : node.lessonsDone > 0 || node.questionsAnswered > 0
              ? 'lit'
              : 'open';
    return {
      ...node,
      status,
      recommendedAfterLevel: recommendedLater ? previous?.level : undefined,
    };
  });
}

export function galaxyStatusLabel(node: GalaxyNode): string {
  switch (node.status) {
    case 'mastered':
      return 'Mastered';
    case 'current':
      return 'Current level';
    case 'lit':
      return 'Lighting up';
    case 'recommended-later':
      return `Recommended after Level ${node.recommendedAfterLevel}`;
    default:
      return 'Open';
  }
}

// ---------------------------------------------------------------------
// Live-pulse home — daily missions from real learner state
// ---------------------------------------------------------------------

export interface DailyMission {
  id: 'reviews' | 'lesson' | 'diagnostic' | 'streak';
  title: string;
  titleAr: string;
  detail: string;
  detailAr: string;
  /** Short real progress label, e.g. "3 due" or "Done today". */
  progressLabel: string;
  state: 'todo' | 'done';
  icon: string;
  actionLabel: string;
  route: GuiRoute;
}

export interface DiagnosticMissionInput {
  pct: number;
  total: number;
  weakestTitle?: string;
  weakestPct?: number;
  weakestLessonId?: string;
  weakestLessonTitle?: string;
}

export function buildDailyMissions(input: {
  dueCardCount: number;
  dueReviewQuestionCount: number;
  firstDueDeckId?: string;
  nextLesson?: { id: string; title: string; level: number };
  streak: number;
  activeToday: boolean;
  /** Undefined while the stored result is still loading (mission omitted). */
  diagnostic?: DiagnosticMissionInput | null;
  diagnosticQuestionCount: number;
}): DailyMission[] {
  const missions: DailyMission[] = [];
  const dueTotal = input.dueCardCount + input.dueReviewQuestionCount;

  if (dueTotal > 0) {
    const parts: string[] = [];
    if (input.dueReviewQuestionCount > 0) {
      parts.push(
        `${input.dueReviewQuestionCount} missed question${input.dueReviewQuestionCount === 1 ? '' : 's'}`,
      );
    }
    if (input.dueCardCount > 0) {
      parts.push(`${input.dueCardCount} flashcard${input.dueCardCount === 1 ? '' : 's'}`);
    }
    missions.push({
      id: 'reviews',
      title: 'Clear your due reviews',
      titleAr: 'أنهِ المراجعات المستحقة',
      detail: `${parts.join(' and ')} due now — spaced repetition works when it is on time.`,
      detailAr: 'المراجعة المتباعدة تنجح عندما تتم في وقتها.',
      progressLabel: `${dueTotal} due`,
      state: 'todo',
      icon: 'refresh-circle-outline',
      actionLabel: input.dueReviewQuestionCount > 0 ? 'Open Smart Review' : 'Review cards',
      route:
        input.dueReviewQuestionCount > 0 || !input.firstDueDeckId
          ? { name: 'Review' }
          : { name: 'FlashcardDeck', params: { deckId: input.firstDueDeckId, reviewOnly: true } },
    });
  } else {
    missions.push({
      id: 'reviews',
      title: 'Reviews are clear',
      titleAr: 'المراجعات منتهية',
      detail: 'Nothing is due right now. Missed quiz questions will appear here on schedule.',
      detailAr: 'لا شيء مستحق الآن. الأسئلة التي تخطئ فيها ستظهر هنا في موعدها.',
      progressLabel: '0 due',
      state: 'done',
      icon: 'checkmark-circle-outline',
      actionLabel: 'Open Smart Review',
      route: { name: 'Review' },
    });
  }

  if (input.nextLesson) {
    missions.push({
      id: 'lesson',
      title: `Next lesson: ${input.nextLesson.title}`,
      titleAr: 'الدرس التالي في مسارك',
      detail: `Level ${input.nextLesson.level} · the first lesson you have not completed yet.`,
      detailAr: 'أول درس لم تكمله بعد في مسار التعلم.',
      progressLabel: 'Not started',
      state: 'todo',
      icon: 'book-outline',
      actionLabel: 'Open lesson',
      route: { name: 'LessonDetail', params: { lessonId: input.nextLesson.id } },
    });
  } else {
    missions.push({
      id: 'lesson',
      title: 'Every openable lesson is complete',
      titleAr: 'أكملت كل الدروس المتاحة',
      detail: 'Keep mastery fresh with quizzes, reviews and the Skill Galaxy.',
      detailAr: 'حافظ على إتقانك بالاختبارات والمراجعات ومجرّة المهارات.',
      progressLabel: 'Complete',
      state: 'done',
      icon: 'school-outline',
      actionLabel: 'Open Skill Galaxy',
      route: { name: 'SkillGalaxy' },
    });
  }

  if (input.diagnostic !== undefined) {
    if (input.diagnostic === null) {
      missions.push({
        id: 'diagnostic',
        title: 'Find your NCLEX readiness',
        titleAr: 'اعرف جاهزيتك لاختبار NCLEX',
        detail: `${input.diagnosticQuestionCount} questions, a weakness breakdown and a study plan into real lessons.`,
        detailAr: 'أسئلة تشخيصية مع تحليل نقاط الضعف وخطة مذاكرة من دروس حقيقية.',
        progressLabel: 'Not taken yet',
        state: 'todo',
        icon: 'compass-outline',
        actionLabel: 'Start diagnostic',
        route: { name: 'NclexDiagnostic' },
      });
    } else if (
      input.diagnostic.pct < 100 &&
      input.diagnostic.weakestLessonId &&
      input.diagnostic.weakestTitle
    ) {
      missions.push({
        id: 'diagnostic',
        title: `Strengthen: ${input.diagnostic.weakestTitle}`,
        titleAr: 'قوِّ أضعف فئة في التشخيص',
        detail: `Your weakest diagnostic category scored ${input.diagnostic.weakestPct ?? 0}%. Start with ${input.diagnostic.weakestLessonTitle ?? 'the linked lesson'}.`,
        detailAr: 'ابدأ بالدرس المرتبط بأضعف فئة في نتيجتك التشخيصية.',
        progressLabel: `Diagnostic ${input.diagnostic.pct}%`,
        state: 'todo',
        icon: 'compass-outline',
        actionLabel: 'Open study-plan lesson',
        route: { name: 'LessonDetail', params: { lessonId: input.diagnostic.weakestLessonId } },
      });
    } else {
      missions.push({
        id: 'diagnostic',
        title: 'Diagnostic complete',
        titleAr: 'التشخيص مكتمل',
        detail: `You scored ${input.diagnostic.pct}% across ${input.diagnostic.total} questions. Retake it after studying to see movement.`,
        detailAr: 'أعد التشخيص بعد المذاكرة لترى تقدمك.',
        progressLabel: `${input.diagnostic.pct}%`,
        state: 'done',
        icon: 'compass-outline',
        actionLabel: 'Retake diagnostic',
        route: { name: 'NclexDiagnostic' },
      });
    }
  }

  missions.push({
    id: 'streak',
    title: input.activeToday
      ? input.streak > 0
        ? `${input.streak}-day streak — alive today`
        : 'Active today'
      : input.streak > 0
        ? `Keep your ${input.streak}-day streak alive`
        : 'Start your first study streak',
    titleAr: input.activeToday ? 'سلسلة مذاكرتك حية اليوم' : 'حافظ على سلسلة أيام المذاكرة',
    detail: input.activeToday
      ? 'Today already counts. One more lesson or review deepens it.'
      : 'Open a lesson, quiz or review today so the day counts.',
    detailAr: input.activeToday
      ? 'اليوم محسوب بالفعل. درس أو مراجعة إضافية تعمّق التقدم.'
      : 'افتح درساً أو اختباراً أو مراجعة اليوم ليُحسب اليوم.',
    progressLabel: input.activeToday ? 'Done today' : 'Not yet today',
    state: input.activeToday ? 'done' : 'todo',
    icon: 'flame-outline',
    actionLabel: input.nextLesson ? 'Study next lesson' : 'Open Learning Path',
    route: input.nextLesson
      ? { name: 'LessonDetail', params: { lessonId: input.nextLesson.id } }
      : { name: 'Main', params: { screen: 'Learn' } },
  });

  return missions;
}

// ---------------------------------------------------------------------
// Swipe-to-decide micro-challenges from the real diagnostic bank
// ---------------------------------------------------------------------

export interface MicroChallenge {
  question: DiagnosticQuestion;
  /** The single proposed answer the learner judges right or wrong. */
  proposedIndex: number;
  proposedText: string;
  proposedIsCorrect: boolean;
  /** True when this question was missed in the stored diagnostic. */
  fromMissedDiagnostic: boolean;
}

function hashString(value: string): number {
  let hash = 2166136261;
  for (let i = 0; i < value.length; i += 1) {
    hash ^= value.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

/**
 * Deterministic daily set: questions missed in the learner's stored
 * diagnostic come first (real weakness), the rest rotate by day so the
 * home card changes daily without any server. Each card proposes one
 * real option; the learner swipes/taps whether that proposal is the
 * correct answer, then sees the bank's own rationale.
 */
export function buildMicroChallenges(input: {
  questions: DiagnosticQuestion[];
  day: string;
  count?: number;
  missedQuestionIds?: ReadonlySet<string>;
}): MicroChallenge[] {
  const count = Math.max(0, Math.min(input.count ?? 5, input.questions.length));
  if (count === 0) return [];
  const missed = input.missedQuestionIds ?? new Set<string>();
  const missedFirst = input.questions.filter((q) => missed.has(q.id));
  const rest = input.questions
    .filter((q) => !missed.has(q.id))
    .sort((a, b) => hashString(`${input.day}:${a.id}`) - hashString(`${input.day}:${b.id}`));
  const picked = [...missedFirst, ...rest].slice(0, count);

  const challenges = picked.map((question) => {
    const proposeCorrect = hashString(`${input.day}:${question.id}:propose`) % 2 === 0;
    const wrongIndexes = question.options
      .map((_, index) => index)
      .filter((index) => index !== question.correctIndex);
    const proposedIndex = proposeCorrect
      ? question.correctIndex
      : wrongIndexes[hashString(`${input.day}:${question.id}:wrong`) % wrongIndexes.length];
    return {
      question,
      proposedIndex,
      proposedText: question.options[proposedIndex],
      proposedIsCorrect: proposedIndex === question.correctIndex,
      fromMissedDiagnostic: missed.has(question.id),
    };
  });

  // Guarantee a mix of right and wrong proposals when the set allows it,
  // so "always swipe right" is never a winning strategy.
  if (
    challenges.length > 1 &&
    challenges.every((c) => c.proposedIsCorrect === challenges[0].proposedIsCorrect)
  ) {
    const last = challenges[challenges.length - 1];
    const flipped = last.proposedIsCorrect
      ? last.question.options.findIndex((_, index) => index !== last.question.correctIndex)
      : last.question.correctIndex;
    challenges[challenges.length - 1] = {
      ...last,
      proposedIndex: flipped,
      proposedText: last.question.options[flipped],
      proposedIsCorrect: flipped === last.question.correctIndex,
    };
  }
  return challenges;
}

// ---------------------------------------------------------------------
// Body-map explorer — systems matched against the real catalog
// ---------------------------------------------------------------------

export interface BodySystemDefinition {
  id: string;
  /** Exact system name used by the diseases catalog. */
  title: string;
  titleAr: string;
  icon: string;
  /** Keyword stems matched against lesson/quiz catalog text. */
  keywords: string[];
  /** Position on the stylised body map, percent of the map box. */
  organ?: { x: number; y: number; label: string };
}

export const BODY_SYSTEMS: BodySystemDefinition[] = [
  {
    id: 'cardiovascular',
    title: 'Cardiovascular',
    titleAr: 'القلب والأوعية الدموية',
    icon: 'heart-outline',
    keywords: [
      'cardiovascular',
      'cardiac',
      'heart',
      'coronary',
      'hypertension',
      'arrhythmia',
      'ecg',
      'angina',
      'myocardial',
    ],
    organ: { x: 61, y: 31, label: 'Heart' },
  },
  {
    id: 'respiratory',
    title: 'Respiratory',
    titleAr: 'الجهاز التنفسي',
    icon: 'fitness-outline',
    keywords: [
      'respiratory',
      'lung',
      'asthma',
      'copd',
      'pneumonia',
      'airway',
      'ventilation',
      'breathing',
      'oxygen therapy',
    ],
    organ: { x: 35, y: 31, label: 'Lungs' },
  },
  {
    id: 'endocrine',
    title: 'Endocrine & Metabolic',
    titleAr: 'الغدد الصماء والأيض',
    icon: 'flask-outline',
    keywords: [
      'endocrine',
      'diabetes',
      'diabetic',
      'thyroid',
      'insulin',
      'glucose',
      'adrenal',
      'pituitary',
      'metabolic',
      'dka',
      'ketoacidosis',
    ],
    organ: { x: 50, y: 18, label: 'Thyroid' },
  },
  {
    id: 'gastrointestinal',
    title: 'Gastrointestinal & Liver',
    titleAr: 'الجهاز الهضمي والكبد',
    icon: 'nutrition-outline',
    keywords: [
      'gastrointestinal',
      'digestive',
      'liver',
      'hepatic',
      'hepatitis',
      'cirrhosis',
      'bowel',
      'abdominal',
      'ostomy',
      'gastric',
      'pancrea',
    ],
    organ: { x: 38, y: 45, label: 'Liver & gut' },
  },
  {
    id: 'renal',
    title: 'Renal & Urinary',
    titleAr: 'الكلى والمسالك البولية',
    icon: 'water-outline',
    keywords: [
      'renal',
      'kidney',
      'urinary',
      'dialysis',
      'bladder',
      'nephr',
      'urine output',
      'catheter',
    ],
    organ: { x: 64, y: 45, label: 'Kidneys' },
  },
  {
    id: 'neurology',
    title: 'Neurology',
    titleAr: 'الجهاز العصبي',
    icon: 'bulb-outline',
    keywords: [
      'neurolog',
      'brain',
      'stroke',
      'seizure',
      'dementia',
      'spinal',
      'consciousness',
      'neuro',
      'delirium',
    ],
    organ: { x: 50, y: 7, label: 'Brain' },
  },
  {
    id: 'hematology',
    title: 'Hematology, Immunity & Rheumatology',
    titleAr: 'الدم والمناعة والروماتيزم',
    icon: 'shield-half-outline',
    keywords: [
      'hematolog',
      'haematolog',
      'anemia',
      'anaemia',
      'immune',
      'immunity',
      'rheumat',
      'arthritis',
      'transfusion',
      'platelet',
      'leukemia',
      'leukaemia',
      'blood',
    ],
  },
  {
    id: 'infectious',
    title: 'Infectious Diseases',
    titleAr: 'الأمراض المعدية',
    icon: 'bug-outline',
    keywords: [
      'infection',
      'infectious',
      'sepsis',
      'microbiolog',
      'pathogen',
      'antibiotic',
      'isolation',
      'vaccin',
      'immunisation',
      'immunization',
      'asepsis',
    ],
  },
  {
    id: 'musculoskeletal',
    title: 'Musculoskeletal, Skin, Eye & ENT',
    titleAr: 'العضلات والعظام والجلد والعين والأذن',
    icon: 'body-outline',
    keywords: [
      'musculoskeletal',
      'fracture',
      'bone',
      'skin',
      'wound',
      'pressure injury',
      'eye',
      'ear',
      'orthopedic',
      'orthopaedic',
      'joint',
      'mobility',
    ],
    organ: { x: 27, y: 72, label: 'Muscles & skin' },
  },
  {
    id: 'psychiatry',
    title: 'Psychiatry',
    titleAr: 'الصحة النفسية',
    icon: 'people-outline',
    keywords: [
      'mental health',
      'psychiatric',
      'psychiatry',
      'depression',
      'anxiety',
      'schizophrenia',
      'therapeutic communication',
      'suicide',
      'bipolar',
    ],
  },
  {
    id: 'obstetrics-pediatrics',
    title: 'Obstetrics, Gynecology & Pediatrics',
    titleAr: 'النساء والتوليد والأطفال',
    icon: 'woman-outline',
    keywords: [
      'maternal',
      'obstetric',
      'pregnancy',
      'pregnant',
      'newborn',
      'pediatric',
      'paediatric',
      'adolescent',
      'reproductive',
      'gynecolog',
      'gynaecolog',
      'postpartum',
      'labour',
      'child health',
    ],
    organ: { x: 52, y: 60, label: 'Maternal & child' },
  },
  {
    id: 'emergencies',
    title: 'Emergencies, Shock & Toxicology',
    titleAr: 'الطوارئ والصدمة والسموم',
    icon: 'flash-outline',
    keywords: [
      'emergency',
      'trauma',
      'shock',
      'toxicology',
      'poisoning',
      'resuscitation',
      'triage',
      'critical care',
      'deterioration',
      'code blue',
      'anaphylaxis',
    ],
  },
];

export interface BodySystemResult {
  definition: BodySystemDefinition;
  lessons: LessonMeta[];
  lessonsDone: number;
  quizSets: QuizSetMeta[];
  questionCount: number;
  diseases: Disease[];
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/** Keyword-stem match: "neurolog" matches neurology/neurological. */
export function matchesKeywords(text: string, keywords: string[]): boolean {
  const haystack = text.toLowerCase();
  return keywords.some((keyword) => {
    const pattern = new RegExp(`\\b${escapeRegExp(keyword.toLowerCase())}\\w*`);
    return pattern.test(haystack);
  });
}

function lessonSearchText(lesson: LessonMeta): string {
  return [
    lesson.title,
    lesson.subtitle,
    lesson.unit,
    lesson.levelName,
    lesson.summary ?? '',
    ...(lesson.competencyTags ?? []),
    ...(lesson.domainIds ?? []),
  ].join(' ');
}

function quizSearchText(quiz: QuizSetMeta): string {
  return [quiz.title, quiz.description, quiz.category].join(' ');
}

/**
 * Match every body system against the real catalog. Lessons match on
 * their catalog text/tags; a quiz set counts when its own text matches
 * or when a matched lesson links to it (so question counts are the real
 * sets a learner can open from here). Diseases match on their exact
 * catalog system name. All counts are derived from these lists.
 */
export function buildBodySystems(input: {
  lessons: LessonMeta[];
  quizzes: QuizSetMeta[];
  diseases: Disease[];
  completedLessonIds?: ReadonlySet<string>;
  definitions?: BodySystemDefinition[];
}): BodySystemResult[] {
  const definitions = input.definitions ?? BODY_SYSTEMS;
  return definitions.map((definition) => {
    const lessons = input.lessons
      .filter((lesson) => matchesKeywords(lessonSearchText(lesson), definition.keywords))
      .sort((a, b) => a.level - b.level || a.number - b.number);
    const linkedQuizIds = new Set(
      lessons.map((lesson) => lesson.quizSetId).filter((id): id is string => Boolean(id)),
    );
    const quizSets = input.quizzes
      .filter(
        (quiz) =>
          linkedQuizIds.has(quiz.id) || matchesKeywords(quizSearchText(quiz), definition.keywords),
      )
      .sort((a, b) => (a.level ?? 99) - (b.level ?? 99) || a.title.localeCompare(b.title));
    const diseases = input.diseases.filter((disease) => disease.system === definition.title);
    return {
      definition,
      lessons,
      lessonsDone: input.completedLessonIds
        ? lessons.filter((lesson) => input.completedLessonIds?.has(lesson.id)).length
        : 0,
      quizSets,
      questionCount: quizSets.reduce((sum, quiz) => sum + quiz.questionCount, 0),
      diseases,
    };
  });
}
