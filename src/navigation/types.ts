/**
 * NurseVerse V3 — React Navigation route types.
 *
 * RootStackParamList covers the tab navigator (mounted as `Main`) plus
 * every detail screen pushed on top of it. TabParamList covers the six
 * bottom tabs. Keep this file in sync with AppNavigator.tsx.
 *
 * Note: the tab bar has 5 tabs (PR2); the stack keeps the full route list.
 */

/** Bottom tab bar, 5 tabs (PR2): Home · Learn · Store · Forum · More. */
export type TabParamList = {
  Home: undefined;
  Learn: undefined;
  /** Store tab (shows the Store screen); the stack route `Store` is separate. */
  StoreTab: undefined;
  /** Forum tab (shows the Forum screen); the stack route `Forum` is separate. */
  ForumTab: undefined;
  More: undefined;
};

export type RootStackParamList = {
  /** The bottom-tab navigator. */
  Main: undefined;
  /** Moved out of the tab bar in PR2; reached from the drawer and More. */
  Quizzes: undefined;
  Flashcards: undefined;
  Tools: undefined;
  Store: undefined;
  Forum: undefined;
  LessonDetail: { lessonId: string };
  QuizRunner: { setId: string };
  FlashcardDeck: { deckId: string; reviewOnly?: boolean };
  Calculator: { calcId: string };
  DiseaseDetail: { diseaseId: string };
  DKACarePlan: undefined;
  Diseases: undefined;
  /** Drug Reference: live RxNorm names + openFDA label summaries (free APIs, no key). */
  DrugReference: undefined;
  /** Instructor mode: own cohort, assignments, student competency records. */
  Instructor: undefined;
  Specialties: undefined;
  SpecialtyDetail: { trackId: string };
  /** First-launch splash. No params. */
  Welcome: undefined;
  /** Unlock the on-device profile. No params. */
  SignIn: undefined;
  /** 4-step local profile creation. No params. */
  CreateAccount: undefined;
  /** Real local profile + real progress. No params. */
  Profile: undefined;
  /** Real working settings. No params. */
  Settings: undefined;
  /** Weekly schedule + Level/Week view. */
  StudyPlan: { weekOffset?: number; mode?: 'schedule' | 'week' } | undefined;
  /** Local-only messages (Study Coach, NurseVerse, My Notes). */
  Messages: undefined;
  /** Notifications derived from real state. */
  Notifications: undefined;
  /** 6 real clinical cases. */
  ClinicalCases: { caseId?: string } | undefined;
  /** 3 real simulations. */
  SimulationLab: { simId?: string } | undefined;
  /** Daily / streak / badge challenges from real progress. */
  Challenges: undefined;
  /** Smart Review: missed quiz questions on a spaced-repetition schedule. */
  Review: undefined;
  /** Exam centre: learning, practice, timed, specialty and comprehensive runs. */
  Exam: { mode?: 'learning' | 'practice' | 'timed' | 'specialty' | 'comprehensive' } | undefined;
  /** NCLEX readiness diagnostic: 30 questions, weakness breakdown, study plan, local waitlist. */
  NclexDiagnostic: undefined;
  /** Exam courses: NCLEX-RN/PN, SCFHS, DHA, DOH, MOHAP, Gulf Prometric. */
  ExamCourses: undefined;
  /** Skill Galaxy: 18-level competency map lit by real progress/mastery. */
  SkillGalaxy: undefined;
  /** Body-map explorer: organ/system entry to real lessons, questions, diseases. */
  BodyMap: undefined;
  /** Partner programs (goals 9/14/11): linked only behind feature flags, licensed-partner gated. */
  Partners: undefined;
  /** Code Blue 2D educational simulation (goal 10 foundation, flag-gated). */
  CodeBlueSim: undefined;
  /** Competency profile dashboard (evidence-based progress). */
  Competency: undefined;
  /** AI tutor: grounded answers from platform content, routed to a specialist. */
  Tutor: { agentId?: string } | undefined;
  /** Virtual patient: interactive case with a live patient state and debrief. */
  VirtualPatient: { scenarioId?: string } | undefined;
  /** Phase 7I: the learner's certificates and the requirement they are judged against. */
  Certificates: undefined;
  /** Gate 0: set a new password from the recovery link (token in the URL fragment). */
  ResetPassword: { accessToken?: string } | undefined;
  /** Phase 7I: the public, no-account certificate view. */
  PublicCertificate: { publicId?: string } | undefined;
  /** Phase 7H: content authoring — draft, review, approve, publish, version, retire. */
  Authoring: undefined;
  /** Phase 7F: the longitudinal competency passport. */
  Passport: undefined;
  /** Phase 7E: adaptive curriculum — mastery, why, and what to do next. */
  Curriculum: undefined;
  /** Phase 7D: the dynamic five-bed ward. */
  WardV2: undefined;
  /** Phase 7C: a generated case, played or previewed for authoring. */
  GeneratedCase: { templateId?: string; preview?: boolean } | undefined;
  /** Skills lab: procedure checklists in practice and exam mode. */
  SkillsLab: { skillId?: string } | undefined;
  /** Virtual hospital: a multi-patient shift over several scenarios. */
  Hospital: undefined;
  /** Competency intelligence: mastery, why it changed, and what to do next. */
  Analytics: undefined;
  /** Clinical coach: recurring errors, gap type, debrief and remediation plan. */
  ClinicalCoach: undefined;
  /** Doctor channels built from real tracks, levels and quizzes. */
  DoctorChannels: undefined;
  /** Groups, events and top contributors from real forum data. */
  Community: undefined;
  /** Searchable index of all real learning content (count computed live). */
  Library: undefined;
  /** Privacy / Terms / Data Deletion (EN first, AR underneath). */
  Legal: { doc: 'privacy' | 'terms' | 'data-deletion' };
};
