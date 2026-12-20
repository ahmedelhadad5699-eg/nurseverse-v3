// NurseVerse V3 — shared content types.
// Every educational item carries English-first content plus an Arabic
// explanation (`ar` / `*Ar` fields), matching the bilingual source files.

export interface LessonSection {
  title: string;
  titleAr?: string;
  bodyEn: string;
  bodyAr: string;
  keyPoints: string[];
  keyPointsAr?: string[];
  /** New clinical text awaiting clinician review: shown with a DRAFT badge, never as approved content. */
  draft?: boolean;
}

/** The seven-element lesson case: a patient, the reasoning, the actions, the traps. */
export interface LessonCase {
  /** One line naming the patient and the situation. */
  patient: string;
  patientAr: string;
  /** Observations with units, e.g. label 'Blood pressure', value '138/76 mmHg'. */
  vitals: { label: string; labelAr: string; value: string }[];
  /** Why this case matters and what the nurse is weighing. */
  reasoningEn: string;
  reasoningAr: string;
  /** Ordered actions; the numbers live inside the text. */
  steps: { en: string; ar: string }[];
  /** What goes wrong in practice. */
  mistakes: { en: string; ar: string }[];
  /** Findings that stop the routine and need another person. */
  escalate: { en: string; ar: string }[];
  /** Questions a learner answers, with the answer shown after the attempt. */
  selfCheck: { q: string; qAr: string; a: string; aAr: string }[];
}

export interface Lesson {
  id: string;
  level: number;
  levelName: string;
  unit: string;
  title: string;
  subtitle: string;
  subtitleAr?: string;
  durationMin: number;
  sections: LessonSection[];
  quizSetId?: string;
  // Master Command §5 schema (optional — the pre-existing full-content
  // lessons predate it, and `sections` is the §5 `lessonSections`).
  levelId?: string;
  domainIds?: string[];
  summary?: string;
  estimatedMinutes?: number;
  difficulty?: CurriculumDifficulty;
  learningObjectives?: string[];
  prerequisites?: string[];
  keyConcepts?: string[];
  clinicalPearls?: string[];
  safetyAlerts?: string[];
  commonMistakes?: string[];
  caseConnections?: string[];
  skillConnections?: string[];
  quizQuestionIds?: string[];
  examTags?: string[];
  competencyTags?: string[];
  references?: string[];
  /** Present on lessons written to the seven-element template. */
  caseStudy?: LessonCase;
  status?: CurriculumLessonStatus;
}

// ---------------------------------------------------------------------------
// Master Command curriculum index (§3–§5) — Phase A.
// `CurriculumLesson` is a metadata-only record (status 'draft' until Stage C
// writes the full content). It is deliberately separate from `Lesson`, which
// requires full `sections` content. Legacy lesson ids (found-01, icu-01, …)
// keep working; new records use the stable NV-Lxx-yyy scheme.
// ---------------------------------------------------------------------------

export type CurriculumDifficulty = 'beginner' | 'intermediate' | 'advanced';

export type CurriculumLessonStatus = 'draft' | 'review' | 'approved' | 'published';

export interface CurriculumLevel {
  /** Stable id, e.g. 'L01'. */
  id: string;
  number: number;
  /** Exact title from Master Command §3 — do not reword. */
  title: string;
  /** Lesson count from the §3 table; the index must match it exactly. */
  lessonCount: number;
}

export interface ContentDomain {
  /** Stable id, e.g. 'C01'. */
  id: string;
  /** Exact name from Master Command §4 — do not reword. */
  name: string;
  description: string;
}

export interface CurriculumLesson {
  /** Stable id, e.g. 'NV-L01-001'. Sequential within its level. */
  id: string;
  /** Level id, e.g. 'L01'. */
  levelId: string;
  level: number;
  levelName: string;
  /** First entry is the primary domain; the rest are secondary. */
  domainIds: string[];
  /** Real nursing topic for this level — no filler/generic titles. */
  title: string;
  /** Exactly two sentences, English. Arabic content arrives with Stage C. */
  summary: string;
  estimatedMinutes: number;
  difficulty: CurriculumDifficulty;
  /** 2–4 real, observable learning objectives. */
  learningObjectives: string[];
  competencyTags: string[];
  /** Phase A index records are always 'draft'. */
  status: CurriculumLessonStatus;
  // §5 schema fields — populated in Stage C; empty/absent in the index.
  prerequisites?: string[];
  keyConcepts?: string[];
  lessonSections?: LessonSection[];
  clinicalPearls?: string[];
  safetyAlerts?: string[];
  commonMistakes?: string[];
  caseConnections?: string[];
  skillConnections?: string[];
  quizQuestionIds?: string[];
  examTags?: string[];
  references?: string[];
}

export interface QuizQuestion {
  id: string;
  /** New question awaiting clinician review: rendered with a DRAFT badge. */
  draft?: boolean;
  question: string;
  questionAr?: string;
  options: string[];
  optionsAr?: string[];
  correctIndex: number;
  explanation: string;
  explanationAr: string;
  /** Phase 20 depth (optional): short fictional clinical vignette, EN first. */
  vignette?: string;
  vignetteAr?: string;
  /** Phase 20 depth (optional): one rationale per option, in option order. */
  optionRationales?: { en: string; ar: string }[];
  /**
   * Set by balancedQuizSet (questionAudit) when option order was permuted
   * at load: optionOrder[newIndex] = authoredIndex. Absent = authored
   * order. Lets overlays keyed in authored order (authored option
   * rationales) be permuted to match the displayed options.
   */
  optionOrder?: number[];
}

export interface QuizSet {
  id: string;
  title: string;
  titleAr?: string;
  description: string;
  descriptionAr?: string;
  category: string;
  level?: number;
  /** Lesson this set was generated from (Mastery Expansion sets). */
  lessonId?: string;
  questions: QuizQuestion[];
}

export interface Flashcard {
  id: string;
  front: string;
  frontAr?: string;
  back: string;
  backAr: string;
}

export interface FlashcardDeck {
  id: string;
  title: string;
  titleAr?: string;
  description: string;
  descriptionAr?: string;
  cards: Flashcard[];
}

export interface Disease {
  id: string;
  name: string;
  nameAr: string;
  system: string;
  /** 1-2 distinctive presentations, English first. */
  presentations: string[];
  /** Arabic explanation of the distinctive presentation. */
  ar: string;
}

export interface DkaCase {
  description: string;
  descriptionAr: string;
  age: number;
  sex: string;
  diabetesType: string;
  diabetesDurationYears: number;
  history: string;
  historyAr: string;
  severity: 'Mild' | 'Moderate' | 'Severe';
  glucoseMgDl: number;
  ph: number;
  bicarbonateMeqL: number;
  potassiumMeqL: number;
  potassiumNote: string;
  gcs: number;
  pulsePerMin: number;
  bloodPressure: string;
  respiratoryRatePerMin: number;
  temperatureC: number;
  spo2Percent: number;
  ketones: string;
  urineOutput: string;
}

export interface AbcdeRow {
  domain: string;
  domainAr: string;
  assess: string;
  assessAr: string;
  redFlags: string;
  redFlagsAr: string;
}

export interface DkaDiagnosis {
  priority: number;
  priorityLabel: string;
  diagnosis: string;
  diagnosisAr: string;
  relatedTo: string;
  relatedToAr: string;
  definingCharacteristics: string[];
  definingCharacteristicsAr: string[];
  goals: string[];
  goalsAr: string[];
  interventions: string[];
  interventionsAr: string[];
  rationale: string;
  rationaleAr: string;
  evaluation?: string;
  evaluationAr?: string;
}

export interface MonitoringRow {
  parameter: string;
  parameterAr: string;
  frequency: string;
  frequencyAr: string;
  action: string;
  actionAr: string;
}

export interface BilingualText {
  en: string;
  ar: string;
}

export interface Sbar {
  situation: string;
  situationAr: string;
  background: string;
  backgroundAr: string;
  assessment: string;
  assessmentAr: string;
  recommendation: string;
  recommendationAr: string;
}

export interface DkaComplication {
  name: string;
  nameAr: string;
  warningSigns: string;
  warningSignsAr: string;
  action: string;
  actionAr: string;
}

export interface DkaPlan {
  title: string;
  titleAr: string;
  intro: BilingualText;
  case: DkaCase;
  severityCriteria: {
    criterion: string;
    mild: string;
    moderate: string;
    severe: string;
  }[];
  assessmentABCDE: AbcdeRow[];
  diagnoses: DkaDiagnosis[];
  firstHourChecklist: BilingualText[];
  monitoringTable: MonitoringRow[];
  safetyWarning: BilingualText;
  resolutionCriteria: BilingualText[];
  complications: DkaComplication[];
  sickDayRules: BilingualText[];
  sbar: Sbar;
  redFlags: BilingualText;
  sourceNote: string;
}

export interface ForumReply {
  id: string;
  author: string;
  body: string;
  timeAgo: string;
  likes: number;
  /** True when the signed-in learner wrote it; undefined = written on this device. */
  mine?: boolean;
  /** True when this reply was pulled from the community backend. */
  remote?: boolean;
}

export interface ForumPost {
  id: string;
  author: string;
  role: string;
  timeAgo: string;
  title: string;
  body: string;
  bodyAr?: string;
  likes: number;
  comments: number;
  tags: string[];
  /** True when the signed-in learner wrote it; undefined = written on this device. */
  mine?: boolean;
  /** True when this post was pulled from the community backend. */
  remote?: boolean;
}

export interface ForumStats {
  totalPosts: number;
  totalMembers: number;
  todaysActivity: number;
  trendingTopics: { tag: string; posts: string }[];
  popularGroups: { name: string; members: string }[];
}

/**
 * One generic product type in the supplies reference catalog (goal 3).
 * Deliberately has NO brand, rating, review count, discount or stock:
 * nothing is for sale yet, so none of those may be invented. The price
 * is a planning reference only until Ahmed approves real selling with
 * real inventory, fulfilment and payment (guardrails §12).
 */
export interface StoreProduct {
  id: string;
  name: string;
  nameAr: string;
  description: string;
  descriptionAr: string;
  /** Category display name; must match a STORE_CATEGORY_DEFS entry. */
  category: string;
  /** Stable category id, e.g. 'medical-supplies'. */
  categoryId: string;
  /** What one unit is, e.g. 'set', 'each', 'box of 100'. */
  unit: string;
  /** Example planning price in USD — NOT an offer for sale. */
  referencePrice: number;
  currency: 'USD';
  priceStatus: 'reference-not-for-sale';
  availability: 'not-for-sale';
}
