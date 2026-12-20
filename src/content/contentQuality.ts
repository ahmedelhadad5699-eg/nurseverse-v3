// Content quality audit + safe deepening — derived, never invented.
//
// Programmatic audit of all 751 openable lessons (2026-12-10) found the
// corpus structurally complete (objectives / sections / bilingual case /
// summary / references / quiz link present everywhere — see
// src/data/completeness.test.ts) but shallow in specific, measurable ways:
//
//   * References are alignment statements, not citations: 0/751 lessons carry
//     a URL or year in `references`, and only the lessons whose title matches
//     a verified document in ./sources have a recorded source at all. The
//     rest honestly read "source not recorded" (see ./evidenceMeta).
//   * The Master Command §5 fields keyConcepts / clinicalPearls /
//     safetyAlerts / commonMistakes / prerequisites / examTags /
//     quizQuestionIds are empty on 751/751 lessons.
//   * 122 sections across 75 lessons are flagged `draft` (new clinical text
//     awaiting clinician review), 13 legacy lessons lack Arabic key points
//     in their early sections, and some linked quiz questions lack Arabic
//     options. Those need authors/translators/doctors, not code.
//   * Depth is uniform-template: median 4 sections, ~455 English words,
//     3 objectives, 3 reference lines per lesson.
//
// This module does the two things code can do safely:
//   1. Audit: name every gap per lesson with a severity, score structural
//      completeness transparently, and order a doctor-review queue so human
//      review starts where the risk is (draft text, no recorded source,
//      Arabic gaps, thin content). The score measures structure only — it
//      says nothing about clinical accuracy, which only clinician review
//      can establish. No score here makes a lesson "approved".
//   2. Deepen by derivation: fill the empty §5 fields that can be filled
//      *verbatim* from what the lesson already says (section titles as key
//      concepts, the case's own mistakes/escalate lists, the linked quiz
//      set's question ids). Nothing is paraphrased, no dose/threshold/stat
//      is added, sections and questions are never touched, and written
//      author content always wins over derivation. Fields that cannot be
//      derived honestly (prerequisites, examTags, written clinicalPearls)
//      stay empty and are reported as gaps instead of being padded.
import type { Lesson, QuizSet } from '../data/types';
import { citation, sourceForLesson, type SourceDoc } from './sources';

const ARABIC = /[\u0600-\u06FF]/;

function words(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

export type GapSeverity = 'blocker' | 'major' | 'minor' | 'info';

export type GapCode =
  | 'quiz-missing'
  | 'quiz-thin'
  | 'quiz-shared'
  | 'quiz-options-ar-missing'
  | 'no-verified-source'
  | 'references-alignment-only'
  | 'references-thin'
  | 'draft-sections'
  | 'sections-thin'
  | 'section-body-thin'
  | 'key-points-ar-missing'
  | 'objectives-thin'
  | 'summary-thin'
  | 'case-thin'
  | 'case-reasoning-thin'
  | 'legacy-metadata-missing'
  | 'derivable-fields-empty'
  | 'authored-fields-empty';

export interface ContentGap {
  code: GapCode;
  severity: GapSeverity;
  detail: string;
}

export interface LessonAudit {
  lessonId: string;
  level: number;
  title: string;
  /** Structural completeness 0–100. NOT a clinical-accuracy score. */
  score: number;
  gaps: ContentGap[];
  metrics: {
    sections: number;
    bodyEnWords: number;
    objectives: number;
    referenceLines: number;
    draftSections: number;
    quizQuestions: number;
    sourceRecorded: boolean;
  };
  /** Higher = review sooner. Draft text and unrecorded sources dominate. */
  reviewPriority: number;
}

/** Deduction per gap code, applied once per lesson. Documented, not tuned to flatter. */
const DEDUCTIONS: Record<GapCode, number> = {
  'quiz-missing': 25,
  'quiz-thin': 6,
  'quiz-shared': 2,
  'quiz-options-ar-missing': 6,
  'no-verified-source': 15,
  'references-alignment-only': 8,
  'references-thin': 4,
  'draft-sections': 12,
  'sections-thin': 6,
  'section-body-thin': 3,
  'key-points-ar-missing': 8,
  'objectives-thin': 6,
  'summary-thin': 4,
  'case-thin': 8,
  'case-reasoning-thin': 3,
  'legacy-metadata-missing': 3,
  'derivable-fields-empty': 4,
  'authored-fields-empty': 4,
};

/** §5 fields this module can fill verbatim from the lesson itself. */
export const DERIVABLE_FIELDS = [
  'keyConcepts',
  'commonMistakes',
  'safetyAlerts',
  'quizQuestionIds',
] as const;

/** §5 fields that need an author; derivation would be invention. */
export const AUTHORED_FIELDS = ['clinicalPearls', 'prerequisites', 'examTags'] as const;

/**
 * Schema-level bilingual gaps no per-lesson audit can fix: the Lesson type
 * has no Arabic summary or Arabic objectives field, so those two blocks are
 * English-only on every lesson until the schema grows them.
 */
export const SCHEMA_GAPS = [
  'summary has no Arabic counterpart field (summaryAr does not exist in the Lesson type)',
  'learningObjectives have no Arabic counterpart field',
] as const;

// ---------------------------------------------------------------------------
// References: classify honestly, attach only verified citations.
// ---------------------------------------------------------------------------

export type ReferenceKind = 'alignment' | 'citation' | 'named-source';

export interface ReferencePanel {
  lines: { text: string; kind: ReferenceKind }[];
  /** Verified document whose scope covers this lesson title, if one exists. */
  verifiedSource: SourceDoc | null;
  /** Full citation for the verified source, ready to display. */
  verifiedCitation: string | null;
  /** True only when a verified source is recorded — alignment lines do not count. */
  sourceRecorded: boolean;
}

export function classifyReference(line: string): ReferenceKind {
  if (/https?:\/\//.test(line)) return 'citation';
  if (/aligned to/i.test(line)) return 'alignment';
  return 'named-source';
}

export function referencePanel(lesson: Lesson): ReferencePanel {
  const verifiedSource = sourceForLesson(lesson);
  return {
    lines: (lesson.references ?? [])
      .map((text) => text.trim())
      .filter(Boolean)
      .map((text) => ({ text, kind: classifyReference(text) })),
    verifiedSource,
    verifiedCitation: verifiedSource ? citation(verifiedSource) : null,
    sourceRecorded: verifiedSource !== null,
  };
}

// ---------------------------------------------------------------------------
// Safe deepening: verbatim derivations, bilingual where the lesson is.
// ---------------------------------------------------------------------------

export interface BilingualConcept {
  en: string;
  ar?: string;
  origin: 'written' | 'section-title' | 'case';
}

/** Key concepts = the lesson's own section titles, EN paired with AR. */
export function derivedKeyConcepts(lesson: Lesson): BilingualConcept[] {
  const written = (lesson.keyConcepts ?? []).map((en) => en.trim()).filter(Boolean);
  if (written.length > 0) return written.map((en) => ({ en, origin: 'written' as const }));
  const seen = new Set<string>();
  const concepts: BilingualConcept[] = [];
  for (const section of lesson.sections) {
    const en = section.title.trim();
    const key = en.toLowerCase();
    if (!en || seen.has(key)) continue;
    seen.add(key);
    concepts.push({ en, ar: section.titleAr?.trim() || undefined, origin: 'section-title' });
  }
  return concepts;
}

/** Common mistakes = the case study's own mistakes list, verbatim EN/AR. */
export function derivedCommonMistakes(lesson: Lesson): BilingualConcept[] {
  const written = (lesson.commonMistakes ?? []).map((en) => en.trim()).filter(Boolean);
  if (written.length > 0) return written.map((en) => ({ en, origin: 'written' as const }));
  return (lesson.caseStudy?.mistakes ?? []).map((item) => ({
    en: item.en.trim(),
    ar: item.ar?.trim() || undefined,
    origin: 'case' as const,
  }));
}

/** Safety alerts = the case study's own escalate list, verbatim EN/AR. */
export function derivedSafetyAlerts(lesson: Lesson): BilingualConcept[] {
  const written = (lesson.safetyAlerts ?? []).map((en) => en.trim()).filter(Boolean);
  if (written.length > 0) return written.map((en) => ({ en, origin: 'written' as const }));
  return (lesson.caseStudy?.escalate ?? []).map((item) => ({
    en: item.en.trim(),
    ar: item.ar?.trim() || undefined,
    origin: 'case' as const,
  }));
}

/** Quiz linkage: the ids of the questions in the lesson's linked quiz set. */
export function derivedQuizQuestionIds(lesson: Lesson, quizSet?: QuizSet | null): string[] {
  if (lesson.quizQuestionIds?.length) return [...lesson.quizQuestionIds];
  if (!quizSet || quizSet.id !== lesson.quizSetId) return [];
  return quizSet.questions.map((question) => question.id);
}

export interface EnrichmentResult {
  lesson: Lesson;
  /** §5 fields filled by derivation (empty when the author already wrote them). */
  filled: string[];
}

/**
 * Return a copy of the lesson with empty derivable §5 fields filled verbatim.
 * Sections, case, references, objectives and every question are untouched —
 * the same object references are carried over. Author-written values win.
 */
export function enrichLessonQuality(lesson: Lesson, quizSet?: QuizSet | null): EnrichmentResult {
  const filled: string[] = [];
  const enriched: Lesson = { ...lesson };

  if (!enriched.keyConcepts?.length) {
    const concepts = derivedKeyConcepts(lesson).map((concept) => concept.en);
    if (concepts.length > 0) {
      enriched.keyConcepts = concepts;
      filled.push('keyConcepts');
    }
  }
  if (!enriched.commonMistakes?.length) {
    const mistakes = derivedCommonMistakes(lesson).map((item) => item.en);
    if (mistakes.length > 0) {
      enriched.commonMistakes = mistakes;
      filled.push('commonMistakes');
    }
  }
  if (!enriched.safetyAlerts?.length) {
    const alerts = derivedSafetyAlerts(lesson).map((item) => item.en);
    if (alerts.length > 0) {
      enriched.safetyAlerts = alerts;
      filled.push('safetyAlerts');
    }
  }
  if (!enriched.quizQuestionIds?.length) {
    const ids = derivedQuizQuestionIds(lesson, quizSet);
    if (ids.length > 0) {
      enriched.quizQuestionIds = ids;
      filled.push('quizQuestionIds');
    }
  }
  return { lesson: enriched, filled };
}

// ---------------------------------------------------------------------------
// Audit
// ---------------------------------------------------------------------------

export interface AuditContext {
  quizSet?: QuizSet | null;
  /** How many lessons link to the same quiz set (>1 = shared). */
  quizSetUseCount?: number;
}

export function auditLesson(lesson: Lesson, context: AuditContext = {}): LessonAudit {
  const gaps: ContentGap[] = [];
  const panel = referencePanel(lesson);
  const bodyEnWords = lesson.sections.reduce((sum, section) => sum + words(section.bodyEn), 0);
  const draftSections = lesson.sections.filter((section) => section.draft).length;
  const quizSet = context.quizSet ?? null;

  // Quiz linkage (ids only — question text/answers are never judged here).
  if (!lesson.quizSetId || !quizSet) {
    gaps.push({
      code: 'quiz-missing',
      severity: 'blocker',
      detail: lesson.quizSetId
        ? `quizSetId ${lesson.quizSetId} does not resolve to a quiz set`
        : 'no quizSetId',
    });
  } else {
    if (quizSet.questions.length < 8) {
      gaps.push({
        code: 'quiz-thin',
        severity: 'minor',
        detail: `linked quiz set has ${quizSet.questions.length} questions (<8)`,
      });
    }
    if ((context.quizSetUseCount ?? 1) > 1) {
      gaps.push({
        code: 'quiz-shared',
        severity: 'info',
        detail: `quiz set ${quizSet.id} is shared by ${context.quizSetUseCount} lessons`,
      });
    }
    const optionsArMissing = quizSet.questions.filter(
      (question) =>
        !question.optionsAr ||
        question.optionsAr.length !== question.options.length ||
        question.optionsAr.some((option) => !ARABIC.test(option)),
    ).length;
    if (optionsArMissing > 0) {
      gaps.push({
        code: 'quiz-options-ar-missing',
        severity: 'major',
        detail: `${optionsArMissing}/${quizSet.questions.length} linked questions lack complete Arabic options (translation gap; Q/A untouched)`,
      });
    }
  }

  // References / recorded source.
  if (!panel.sourceRecorded) {
    gaps.push({
      code: 'no-verified-source',
      severity: 'major',
      detail: 'no verified source document recorded for this title — source not recorded',
    });
  }
  if (panel.lines.length > 0 && panel.lines.every((line) => line.kind === 'alignment')) {
    gaps.push({
      code: 'references-alignment-only',
      severity: 'major',
      detail: 'all reference lines are alignment statements, none cites a document',
    });
  }
  if (panel.lines.length < 2) {
    gaps.push({
      code: 'references-thin',
      severity: 'minor',
      detail: `${panel.lines.length} reference line(s) (<2)`,
    });
  }

  // Sections: depth, draft text, Arabic parity.
  if (draftSections > 0) {
    gaps.push({
      code: 'draft-sections',
      severity: 'major',
      detail: `${draftSections} section(s) flagged draft — awaiting clinician review`,
    });
  }
  if (bodyEnWords < 420) {
    gaps.push({
      code: 'sections-thin',
      severity: 'minor',
      detail: `${bodyEnWords} English body words across ${lesson.sections.length} sections (<420)`,
    });
  }
  const thinSections = lesson.sections.filter((section) => words(section.bodyEn) < 60).length;
  if (thinSections > 0) {
    gaps.push({
      code: 'section-body-thin',
      severity: 'minor',
      detail: `${thinSections} section(s) under 60 English words`,
    });
  }
  const keyPointsArMissing = lesson.sections.filter(
    (section) =>
      !section.keyPointsAr ||
      section.keyPointsAr.length !== section.keyPoints.length ||
      section.keyPointsAr.some((point) => !ARABIC.test(point)),
  ).length;
  if (keyPointsArMissing > 0) {
    gaps.push({
      code: 'key-points-ar-missing',
      severity: 'major',
      detail: `${keyPointsArMissing} section(s) lack complete Arabic key points`,
    });
  }

  // Objectives / summary / case.
  if ((lesson.learningObjectives?.length ?? 0) < 3) {
    gaps.push({
      code: 'objectives-thin',
      severity: 'minor',
      detail: `${lesson.learningObjectives?.length ?? 0} learning objectives (<3)`,
    });
  }
  if (words(lesson.summary ?? '') < 15) {
    gaps.push({
      code: 'summary-thin',
      severity: 'minor',
      detail: `summary is ${words(lesson.summary ?? '')} words (<15)`,
    });
  }
  const caseStudy = lesson.caseStudy;
  if (
    !caseStudy ||
    caseStudy.steps.length < 4 ||
    caseStudy.mistakes.length < 3 ||
    caseStudy.escalate.length < 2 ||
    caseStudy.selfCheck.length < 2
  ) {
    gaps.push({
      code: 'case-thin',
      severity: 'major',
      detail: caseStudy
        ? `case depth steps=${caseStudy.steps.length} mistakes=${caseStudy.mistakes.length} escalate=${caseStudy.escalate.length} selfCheck=${caseStudy.selfCheck.length}`
        : 'no case study',
    });
  } else if (words(caseStudy.reasoningEn) < 25) {
    gaps.push({
      code: 'case-reasoning-thin',
      severity: 'minor',
      detail: `case reasoning is ${words(caseStudy.reasoningEn)} words (<25)`,
    });
  }

  // Metadata / §5 fields.
  if (!lesson.competencyTags?.length || !lesson.difficulty || !lesson.status) {
    gaps.push({
      code: 'legacy-metadata-missing',
      severity: 'minor',
      detail: 'missing competencyTags, difficulty and/or status (legacy/specialty lesson)',
    });
  }
  const derivableEmpty = DERIVABLE_FIELDS.filter((field) => !lesson[field]?.length);
  if (derivableEmpty.length > 0) {
    gaps.push({
      code: 'derivable-fields-empty',
      severity: 'info',
      detail: `empty but derivable verbatim: ${derivableEmpty.join(', ')} (see enrichLessonQuality)`,
    });
  }
  const authoredEmpty = AUTHORED_FIELDS.filter((field) => !lesson[field]?.length);
  if (authoredEmpty.length > 0) {
    gaps.push({
      code: 'authored-fields-empty',
      severity: 'info',
      detail: `empty and needs an author, not derivation: ${authoredEmpty.join(', ')}`,
    });
  }

  const score = Math.max(0, 100 - gaps.reduce((sum, gap) => sum + DEDUCTIONS[gap.code], 0));
  const reviewPriority =
    draftSections * 10 +
    (panel.sourceRecorded ? 0 : 6) +
    (keyPointsArMissing > 0 ? 4 : 0) +
    gaps.filter((gap) => gap.code === 'quiz-options-ar-missing').length * 3 +
    (bodyEnWords < 420 ? 2 : 0) +
    gaps.filter((gap) => gap.severity === 'blocker').length * 20;

  return {
    lessonId: lesson.id,
    level: lesson.level,
    title: lesson.title,
    score,
    gaps,
    metrics: {
      sections: lesson.sections.length,
      bodyEnWords,
      objectives: lesson.learningObjectives?.length ?? 0,
      referenceLines: panel.lines.length,
      draftSections,
      quizQuestions: quizSet?.questions.length ?? 0,
      sourceRecorded: panel.sourceRecorded,
    },
    reviewPriority,
  };
}

export interface CorpusAudit {
  lessonCount: number;
  /** Mean structural score. Not a clinical-accuracy or approval claim. */
  meanScore: number;
  gapCounts: Partial<Record<GapCode, number>>;
  sourceRecordedCount: number;
  draftSectionCount: number;
  draftLessonCount: number;
  byLevel: {
    level: number;
    lessons: number;
    meanScore: number;
    noVerifiedSource: number;
    draftSections: number;
  }[];
  /** Every lesson, highest review priority first — the doctor-review queue. */
  reviewQueue: LessonAudit[];
  schemaGaps: readonly string[];
}

export function auditCorpus(lessons: Lesson[], quizSets: QuizSet[]): CorpusAudit {
  const quizById = new Map(quizSets.map((set) => [set.id, set]));
  const useCount = new Map<string, number>();
  for (const lesson of lessons) {
    if (lesson.quizSetId) useCount.set(lesson.quizSetId, (useCount.get(lesson.quizSetId) ?? 0) + 1);
  }

  const audits = lessons.map((lesson) =>
    auditLesson(lesson, {
      quizSet: lesson.quizSetId ? (quizById.get(lesson.quizSetId) ?? null) : null,
      quizSetUseCount: lesson.quizSetId ? (useCount.get(lesson.quizSetId) ?? 0) : 0,
    }),
  );

  const gapCounts: Partial<Record<GapCode, number>> = {};
  for (const audit of audits) {
    for (const gap of audit.gaps) gapCounts[gap.code] = (gapCounts[gap.code] ?? 0) + 1;
  }

  const levels = new Map<number, LessonAudit[]>();
  for (const audit of audits) {
    levels.set(audit.level, [...(levels.get(audit.level) ?? []), audit]);
  }

  return {
    lessonCount: lessons.length,
    meanScore:
      audits.length === 0
        ? 0
        : Math.round((audits.reduce((sum, audit) => sum + audit.score, 0) / audits.length) * 10) /
          10,
    gapCounts,
    sourceRecordedCount: audits.filter((audit) => audit.metrics.sourceRecorded).length,
    draftSectionCount: audits.reduce((sum, audit) => sum + audit.metrics.draftSections, 0),
    draftLessonCount: audits.filter((audit) => audit.metrics.draftSections > 0).length,
    byLevel: [...levels.entries()]
      .sort(([a], [b]) => a - b)
      .map(([level, levelAudits]) => ({
        level,
        lessons: levelAudits.length,
        meanScore:
          Math.round(
            (levelAudits.reduce((sum, audit) => sum + audit.score, 0) / levelAudits.length) * 10,
          ) / 10,
        noVerifiedSource: levelAudits.filter((audit) => !audit.metrics.sourceRecorded).length,
        draftSections: levelAudits.reduce((sum, audit) => sum + audit.metrics.draftSections, 0),
      })),
    reviewQueue: [...audits].sort(
      (a, b) =>
        b.reviewPriority - a.reviewPriority ||
        a.score - b.score ||
        a.lessonId.localeCompare(b.lessonId),
    ),
    schemaGaps: SCHEMA_GAPS,
  };
}
