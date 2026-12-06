// NurseVerse V3 — Stage C content builder for Levels 13–18.
//
// Each level ships one generator file (level-13.ts … level-18.ts) holding the
// authored payload: bilingual section bodies, key points, standards keys and
// the 12-question NCLEX-style bank for every lesson. This builder merges that
// payload with the canonical lesson metadata in src/data/curriculum/level-xx.ts
// so a lesson's title, summary, objectives, domain ids and difficulty can
// never drift from the index.
//
// House style (identical to Level 1): English first, Arabic under every
// educational item, four sections per lesson, three key points per section,
// 12 questions per lesson with four options, one correct answer and an EN+AR
// explanation. Standards are cited as "aligned to, not certified by".
import type {
  CurriculumLesson,
  Lesson,
  LessonSection,
  QuizQuestion,
  QuizSet,
} from '../types';
import { CONTENT_DOMAINS } from '../curriculum/domains';

/** Bodies whose published guidance this lesson is aligned to. */
export type StandardKey = 'nclex' | 'icn' | 'who' | 'aha' | 'erc' | 'qsens';

/** One authored section: bilingual body plus bilingual key points. */
export interface AuthoredSection {
  /** Section title (English). */
  t: string;
  /** Section title (Arabic). */
  tAr: string;
  /** Body, English. */
  en: string;
  /** Body, Arabic. */
  ar: string;
  /** Key points, English (3). */
  kp: string[];
  /** Key points, Arabic (3). */
  kpAr: string[];
  /** New clinical text awaiting clinician review: rendered with a DRAFT badge. */
  draft?: boolean;
}

/** One authored question. */
export interface AuthoredQuestion {
  /** Stem, English. */
  q: string;
  /** Stem, Arabic. */
  qAr: string;
  /** Four options, English. */
  o: string[];
  /** Four options, Arabic. */
  oAr: string[];
  /** Index (0–3) of the single correct option. */
  c: number;
  /** Rationale, English. */
  e: string;
  /** Rationale, Arabic. */
  eAr: string;
}

/** One authored lesson. */
export interface AuthoredLesson {
  /** Stable curriculum id, e.g. 'NV-L13-001'. */
  id: string;
  /** Subtitle, English. */
  sub: string;
  /** Subtitle, Arabic. */
  subAr: string;
  /** Short Arabic topic used for the quiz-set title. */
  tAr: string;
  /** Standards this lesson is aligned to. */
  std: StandardKey[];
  /** Four sections. */
  secs: AuthoredSection[];
  /** Twelve questions. */
  qs: AuthoredQuestion[];
}

const TOPIC_MAX = 60;

/** Topic phrase used inside reference sentences, e.g. "triage". */
function topicOf(title: string): string {
  const head = title.split(':')[0].trim();
  const phrase = head.length > TOPIC_MAX ? head.slice(0, TOPIC_MAX) : head;
  return phrase.charAt(0).toLowerCase() + phrase.slice(1);
}

/** Reference lines for the standards a lesson is aligned to. */
export function referenceLines(std: StandardKey[], title: string): string[] {
  const topic = topicOf(title);
  const map: Record<StandardKey, string> = {
    nclex: 'Aligned to the NCLEX-RN Test Plan categories (NCSBN) — aligned to, not certified by NCSBN',
    icn: 'Aligned to the ICN Code of Ethics for Nurses and ICN scope-of-practice guidance — aligned to, not certified by ICN',
    who: `Aligned to WHO guidance on ${topic} — aligned to, not certified by WHO`,
    aha: `Aligned to American Heart Association guidance on ${topic} — aligned to, not certified by the AHA`,
    erc: `Aligned to European Resuscitation Council guidance on ${topic} — aligned to, not certified by the ERC`,
    qsens: 'Aligned to QSEN competencies for pre-licensure nursing education — aligned to, not certified by QSEN',
  };
  return std.map((key) => map[key]);
}

/** Find the canonical index record for an authored lesson id. */
function metaFor(index: CurriculumLesson[], id: string): CurriculumLesson {
  const meta = index.find((lesson) => lesson.id === id);
  if (!meta) {
    throw new Error(`No curriculum index record for ${id}`);
  }
  return meta;
}

/** Unit label taken from the lesson's primary content domain. */
function unitFor(meta: CurriculumLesson): string {
  const domain = CONTENT_DOMAINS.find((d) => d.id === meta.domainIds[0]);
  return domain ? domain.name : meta.levelName;
}

/** Merge one authored lesson with its index record. */
function buildLesson(authored: AuthoredLesson, index: CurriculumLesson[]): Lesson {
  const meta = metaFor(index, authored.id);
  const sections: LessonSection[] = authored.secs.map((section) => ({
    title: section.t,
    titleAr: section.tAr,
    bodyEn: section.en,
    bodyAr: section.ar,
    keyPoints: section.kp,
    keyPointsAr: section.kpAr,
    draft: section.draft,
  }));
  return {
    id: meta.id,
    level: meta.level,
    levelId: meta.levelId,
    levelName: meta.levelName,
    domainIds: meta.domainIds,
    unit: unitFor(meta),
    title: meta.title,
    subtitle: authored.sub,
    subtitleAr: authored.subAr,
    durationMin: meta.estimatedMinutes,
    estimatedMinutes: meta.estimatedMinutes,
    difficulty: meta.difficulty,
    summary: meta.summary,
    learningObjectives: meta.learningObjectives,
    competencyTags: meta.competencyTags,
    status: 'published',
    quizSetId: `quiz-${meta.id}`,
    references: referenceLines(authored.std, meta.title),
    sections,
  };
}

/** Question ids are stable: q-<level>-<lesson number>-<question number>. */
function questionId(meta: CurriculumLesson, position: number): string {
  return `q-${meta.levelId}-${meta.id.slice(-3)}-${String(position + 1).padStart(2, '0')}`;
}

/** Build the 12-question quiz set that belongs to one lesson. */
function buildQuizSet(authored: AuthoredLesson, index: CurriculumLesson[]): QuizSet {
  const meta = metaFor(index, authored.id);
  const questions: QuizQuestion[] = authored.qs.map((question, position) => ({
    id: questionId(meta, position),
    question: question.q,
    questionAr: question.qAr,
    options: question.o,
    // Arabic options authored alongside the English ones; the quiz runner
    // reveals them after the learner checks an answer (Phase 1 review fix:
    // they were previously dropped here, so learners never saw them).
    optionsAr: question.oAr && question.oAr.length === 4 ? question.oAr : undefined,
    correctIndex: question.c,
    explanation: question.e,
    explanationAr: question.eAr,
  }));
  return {
    id: `quiz-${meta.id}`,
    title: `${authored.tAr.length > 0 ? meta.title.split(':')[0] : meta.title} — Practice Questions`,
    titleAr: `${authored.tAr} — أسئلة تدريبية`,
    description: `12 NCLEX-style questions on ${topicOf(meta.title)} with English and Arabic rationales.`,
    descriptionAr: `١٢ سؤالاً على نمط NCLEX حول ${authored.tAr} مع شرح بالإنجليزية والعربية.`,
    category: meta.levelName,
    level: meta.level,
    questions,
  };
}

/** Build a whole level: lessons and their quiz sets, index-aligned. */
export function buildLevel(
  authored: AuthoredLesson[],
  index: CurriculumLesson[],
): { lessons: Lesson[]; quizzes: QuizSet[] } {
  return {
    lessons: authored.map((lesson) => buildLesson(lesson, index)),
    quizzes: authored.map((lesson) => buildQuizSet(lesson, index)),
  };
}
