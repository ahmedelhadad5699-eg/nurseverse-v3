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
}

export interface QuizQuestion {
  id: string;
  question: string;
  questionAr?: string;
  options: string[];
  optionsAr?: string[];
  correctIndex: number;
  explanation: string;
  explanationAr: string;
}

export interface QuizSet {
  id: string;
  title: string;
  titleAr?: string;
  description: string;
  descriptionAr?: string;
  category: string;
  level?: number;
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
}

export interface ForumStats {
  totalPosts: number;
  totalMembers: number;
  todaysActivity: number;
  trendingTopics: { tag: string; posts: string }[];
  popularGroups: { name: string; members: string }[];
}

export interface StoreProduct {
  id: string;
  name: string;
  description: string;
  descriptionAr?: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  tag?: string;
  category: string;
}
