/**
 * NurseVerse V3 — unified due-review queue (pure engine, no UI/storage).
 *
 * One deterministic queue across the four things that already have real
 * spaced-review state in the learner's own progress:
 *   - questions    `reviewItems`       (src/agents/reviewQueue.ts)
 *   - flashcards   `cardReviews`       (src/agents/studyCoach.ts)
 *   - simulations  `simulationProgress`(src/engine/simRerun.ts schedule)
 *   - lessons      caller-supplied dated entries (see below)
 *
 * Priority, highest first, is an explicit additive score so the UI can
 * explain every position: confident errors (sure + wrong, the riskiest
 * gap — src/engine/confidence.ts) outweigh plain overdue-ness, then
 * overdue days, fragile-correct guesses, repeated misses, a weak last
 * simulation score, and memory decay (time since last seen relative to
 * the item's own interval, plus evidence recency when supplied).
 * Ties break deterministically (overdue, due day, kind, id), so the
 * same progress always yields the same queue regardless of input order.
 *
 * Honesty rules:
 *   - Nothing is invented. An item appears only from a real recorded
 *     review/attempt. `completedLessonIds` carries no date, so a lesson
 *     enters only when the caller supplies a real `dueDay` or
 *     `lastSeenDay` for it; undated lessons are skipped, never guessed.
 *   - Never-reviewed flashcards are excluded unless the caller opts in
 *     (`includeNewFlashcards`) with the real card list — new cards are
 *     study material, not overdue review.
 *   - Malformed dates/ids are skipped and counted in
 *     `summary.skippedInvalid`, not silently repaired.
 *   - Scheduling review does not certify content: the clinical/doctor
 *     review gate for lesson/question/simulation content is unchanged
 *     by anything here, and scores are educational only.
 *   - English first, Arabic underneath, on every learner-facing label.
 */

import { daysBetween, type CardReview } from '../agents/studyCoach';
import type { ReviewItem } from '../agents/reviewQueue';
import { classifyConfidence, type RatedAnswer } from './confidence';
import { recencyWeight, type EvidenceRecord } from './evidence';
import { rerunDueList } from './simRerun';
import type { SimulationProgress } from '../simulation/progress';

export type DueKind = 'question' | 'flashcard' | 'simulation' | 'lesson';

export interface BilingualLabel {
  en: string;
  ar: string;
}

export const DUE_KIND_LABELS: Record<DueKind, BilingualLabel> = {
  question: { en: 'Smart Review question', ar: 'سؤال مراجعة ذكية' },
  flashcard: { en: 'Flashcard', ar: 'بطاقة تعليمية' },
  simulation: { en: 'Simulation re-run', ar: 'إعادة تشغيل محاكاة' },
  lesson: { en: 'Lesson review', ar: 'مراجعة درس' },
};

/** Deterministic kind order, used only as a final tie-break. */
const KIND_ORDER: Record<DueKind, number> = {
  question: 0,
  simulation: 1,
  flashcard: 2,
  lesson: 3,
};

export type DueReasonCode =
  | 'confident-error'
  | 'fragile-correct'
  | 'overdue'
  | 'due-today'
  | 'repeated-misses'
  | 'weak-last-score'
  | 'decayed';

export interface DueReason extends BilingualLabel {
  code: DueReasonCode;
}

export interface DueItem {
  /** Stable queue id: `${kind}:${sourceId}`. */
  id: string;
  kind: DueKind;
  /** Question/card/scenario/lesson id in its own system. */
  sourceId: string;
  /** Quiz set id (questions) or deck id (flashcards), when known. */
  parentId: string | null;
  /** English first; `ar` falls back to the kind label, never invented text. */
  label: BilingualLabel;
  kindLabel: BilingualLabel;
  /** 'YYYY-MM-DD' the item became / becomes due. */
  dueDay: string;
  /** Whole days past due (0 = due today; negative only if upcoming included). */
  overdueDays: number;
  lastSeenDay: string | null;
  /** Additive priority score; higher reviews first. See `scoreParts`. */
  priority: number;
  scoreParts: {
    confidentError: number;
    overdue: number;
    fragile: number;
    misses: number;
    weakness: number;
    decay: number;
  };
  reasons: DueReason[];
}

/** A lesson the caller can date from real progress (never from completion alone). */
export interface LessonDueInput {
  lessonId: string;
  titleEn: string;
  titleAr?: string;
  /** Explicit due day, if the caller already scheduled one. */
  dueDay?: string;
  /** Last real study/review day; due = lastSeenDay + intervalDays. */
  lastSeenDay?: string;
  /** Spacing after `lastSeenDay`. Default 30. */
  intervalDays?: number;
}

export interface FlashcardDueInput {
  cardId: string;
  deckId?: string;
  titleEn: string;
  titleAr?: string;
}

export interface DueQueueInput {
  reviewItems?: Record<string, ReviewItem>;
  cardReviews?: Record<string, CardReview>;
  simulationProgress?: SimulationProgress;
  lessons?: readonly LessonDueInput[];
  /** Real card list; only needed for labels / `includeNewFlashcards`. */
  flashcards?: readonly FlashcardDueInput[];
  /** Confidence ratings from real attempts; sure+wrong boosts a question. */
  ratedAnswers?: readonly RatedAnswer[];
  /** Optional evidence; latest scored record per sourceId adds decay. */
  evidence?: readonly EvidenceRecord[];
}

export interface DueQueueOptions {
  /** 'YYYY-MM-DD' (UTC day string, as everywhere else in progress). */
  today: string;
  /** Max items returned. Default 50. Summary counts are pre-limit. */
  limit?: number;
  /** Also include items due within this many future days. Default 0. */
  includeUpcomingWithinDays?: number;
  /** Include never-reviewed cards from `flashcards` as due today. Default false. */
  includeNewFlashcards?: boolean;
  /** Restrict to these kinds. Default all. */
  kinds?: readonly DueKind[];
}

export interface DueQueueSummary {
  /** Due (or included-upcoming) items before `limit`. */
  total: number;
  returned: number;
  overdue: number;
  dueToday: number;
  confidentErrors: number;
  byKind: Record<DueKind, number>;
  /** Earliest future due day among tracked items, for an honest empty state. */
  nextDueDay: string | null;
  /** Entries dropped for malformed id/date. */
  skippedInvalid: number;
}

export interface DueQueue {
  today: string;
  items: DueItem[];
  summary: DueQueueSummary;
}

/** Priority weights — exported so UI/tests can explain, not re-derive. */
export const DUE_WEIGHTS = {
  // Deliberately above the max any non-confident item can reach
  // (overdue 45 + misses 20 + decay 20): sure+wrong always reviews first.
  confidentError: 100,
  fragileCorrect: 20,
  /** Per overdue day, capped. */
  overduePerDay: 1.5,
  overdueCapDays: 30,
  dueToday: 5,
  perMiss: 4,
  missCap: 5,
  /** Max from a weak last simulation score (0% → this, 70%+ → 0). */
  weaknessMax: 15,
  /** Max from decay (≥2 intervals elapsed, or fully faded evidence). */
  decayMax: 20,
} as const;

const DAY_RE = /^\d{4}-\d{2}-\d{2}$/;
const isDay = (v: unknown): v is string =>
  typeof v === 'string' && DAY_RE.test(v) && Number.isFinite(Date.parse(`${v}T00:00:00.000Z`));

function addDays(day: string, n: number): string {
  return new Date(Date.parse(`${day}T00:00:00.000Z`) + n * 86_400_000).toISOString().slice(0, 10);
}

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const round2 = (v: number) => Math.round(v * 100) / 100;

interface Candidate {
  kind: DueKind;
  sourceId: string;
  parentId: string | null;
  titleEn: string;
  titleAr?: string;
  dueDay: string;
  lastSeenDay: string | null;
  misses: number;
  confidentError: boolean;
  fragile: boolean;
  /** 0–100 last simulation score, when applicable. */
  lastScorePct: number | null;
}

/**
 * Build the unified queue. Pure and deterministic: no clock, no storage,
 * no randomness — `options.today` is the only notion of "now".
 */
export function buildDueQueue(input: DueQueueInput, options: DueQueueOptions): DueQueue {
  const { today } = options;
  const limit = Math.max(0, options.limit ?? 50);
  const horizon = Math.max(0, options.includeUpcomingWithinDays ?? 0);
  const kinds = options.kinds ? new Set(options.kinds) : null;
  const emptySummary = (): DueQueueSummary => ({
    total: 0,
    returned: 0,
    overdue: 0,
    dueToday: 0,
    confidentErrors: 0,
    byKind: { question: 0, flashcard: 0, simulation: 0, lesson: 0 },
    nextDueDay: null,
    skippedInvalid: 0,
  });
  if (!isDay(today)) return { today, items: [], summary: emptySummary() };

  let skippedInvalid = 0;
  const candidates: Candidate[] = [];
  const push = (c: Candidate) => {
    if (!c.sourceId || !isDay(c.dueDay)) {
      skippedInvalid += 1;
      return;
    }
    if (c.lastSeenDay !== null && !isDay(c.lastSeenDay)) c.lastSeenDay = null;
    candidates.push(c);
  };

  // Confidence: latest rating per question wins if repeated.
  const outcomeByQuestion = new Map<string, ReturnType<typeof classifyConfidence>>();
  for (const a of input.ratedAnswers ?? []) {
    if (a?.questionId)
      outcomeByQuestion.set(a.questionId, classifyConfidence(a.confidence, a.correct));
  }

  if (!kinds || kinds.has('question')) {
    for (const item of Object.values(input.reviewItems ?? {})) {
      if (!item) {
        skippedInvalid += 1;
        continue;
      }
      const outcome = outcomeByQuestion.get(item.questionId);
      push({
        kind: 'question',
        sourceId: item.questionId,
        parentId: item.setId || null,
        titleEn: DUE_KIND_LABELS.question.en,
        dueDay: item.dueDay,
        lastSeenDay: item.lastSeenDay ?? null,
        misses: Number.isFinite(item.misses) ? Math.max(0, item.misses) : 0,
        confidentError: outcome === 'confident-error',
        fragile: outcome === 'fragile-correct',
        lastScorePct: null,
      });
    }
  }

  if (!kinds || kinds.has('flashcard')) {
    const cardMeta = new Map((input.flashcards ?? []).map((c) => [c.cardId, c]));
    const reviewed = new Set<string>();
    for (const review of Object.values(input.cardReviews ?? {})) {
      if (!review) {
        skippedInvalid += 1;
        continue;
      }
      reviewed.add(review.cardId);
      const meta = cardMeta.get(review.cardId);
      push({
        kind: 'flashcard',
        sourceId: review.cardId,
        parentId: meta?.deckId ?? null,
        titleEn: meta?.titleEn || DUE_KIND_LABELS.flashcard.en,
        titleAr: meta?.titleAr,
        dueDay: review.nextReviewDay,
        lastSeenDay: review.lastReviewedDay ?? null,
        // repetitions reset to 0 after a failed recall: a real lapse signal.
        misses: review.repetitions === 0 ? 1 : 0,
        confidentError: false,
        fragile: false,
        lastScorePct: null,
      });
    }
    if (options.includeNewFlashcards) {
      for (const card of input.flashcards ?? []) {
        if (reviewed.has(card.cardId)) continue;
        push({
          kind: 'flashcard',
          sourceId: card.cardId,
          parentId: card.deckId ?? null,
          titleEn: card.titleEn || DUE_KIND_LABELS.flashcard.en,
          titleAr: card.titleAr,
          dueDay: today,
          lastSeenDay: null,
          misses: 0,
          confidentError: false,
          fragile: false,
          lastScorePct: null,
        });
      }
    }
  }

  if ((!kinds || kinds.has('simulation')) && input.simulationProgress) {
    // Reuse the existing spaced re-run schedule; only attempted scenarios.
    for (const item of rerunDueList(input.simulationProgress, `${today}T00:00:00.000Z`)) {
      push({
        kind: 'simulation',
        sourceId: item.scenarioId,
        parentId: null,
        titleEn: item.label.en,
        titleAr: item.label.ar,
        dueDay: item.dueAtISO.slice(0, 10),
        lastSeenDay: item.lastCompletedAtISO.slice(0, 10),
        misses: 0,
        confidentError: false,
        fragile: false,
        lastScorePct: item.pct,
      });
    }
  }

  if (!kinds || kinds.has('lesson')) {
    for (const lesson of input.lessons ?? []) {
      if (!lesson?.lessonId || !lesson.titleEn) {
        skippedInvalid += 1;
        continue;
      }
      let dueDay: string | null = null;
      if (isDay(lesson.dueDay)) dueDay = lesson.dueDay;
      else if (isDay(lesson.lastSeenDay)) {
        const interval = Number.isFinite(lesson.intervalDays)
          ? clamp(Math.round(lesson.intervalDays as number), 1, 365)
          : 30;
        dueDay = addDays(lesson.lastSeenDay, interval);
      }
      if (!dueDay) {
        skippedInvalid += 1;
        continue;
      } // undated: never guessed
      push({
        kind: 'lesson',
        sourceId: lesson.lessonId,
        parentId: null,
        titleEn: lesson.titleEn,
        titleAr: lesson.titleAr,
        dueDay,
        lastSeenDay: isDay(lesson.lastSeenDay) ? lesson.lastSeenDay : null,
        misses: 0,
        confidentError: false,
        fragile: false,
        lastScorePct: null,
      });
    }
  }

  // Latest scored evidence per sourceId → recency decay (30-day half-life).
  const latestEvidence = new Map<string, EvidenceRecord>();
  for (const record of input.evidence ?? []) {
    if (!record?.sourceId || !(record.weight > 0)) continue;
    const prev = latestEvidence.get(record.sourceId);
    if (!prev || Date.parse(record.atISO) > Date.parse(prev.atISO)) {
      latestEvidence.set(record.sourceId, record);
    }
  }
  const evidenceDecay = new Map<string, number>();
  for (const [sourceId, record] of latestEvidence) {
    const faded = 1 - recencyWeight(record.atISO, `${today}T00:00:00.000Z`);
    if (Number.isFinite(faded)) evidenceDecay.set(sourceId, faded);
  }

  // Dedupe kind+id: keep the earliest due (most urgent) occurrence.
  const byId = new Map<string, Candidate>();
  for (const c of candidates) {
    const key = `${c.kind}:${c.sourceId}`;
    const prev = byId.get(key);
    if (!prev || c.dueDay < prev.dueDay) byId.set(key, c);
  }

  let nextDueDay: string | null = null;
  const items: DueItem[] = [];
  for (const c of byId.values()) {
    const overdueDays = daysBetween(c.dueDay, today);
    if (overdueDays < -horizon) {
      if (nextDueDay === null || c.dueDay < nextDueDay) nextDueDay = c.dueDay;
      continue;
    }

    // Decay: elapsed time relative to the item's own spacing interval.
    let decayRatio = 0;
    if (c.lastSeenDay) {
      const interval = Math.max(1, daysBetween(c.lastSeenDay, c.dueDay));
      const elapsed = Math.max(0, daysBetween(c.lastSeenDay, today));
      decayRatio = clamp(elapsed / interval - 1, 0, 2) / 2; // 0 at due, 1 at 3× interval
    }
    decayRatio = Math.max(decayRatio, evidenceDecay.get(c.sourceId) ?? 0);

    const scoreParts = {
      confidentError: c.confidentError ? DUE_WEIGHTS.confidentError : 0,
      overdue:
        overdueDays > 0
          ? round2(Math.min(overdueDays, DUE_WEIGHTS.overdueCapDays) * DUE_WEIGHTS.overduePerDay)
          : overdueDays === 0
            ? DUE_WEIGHTS.dueToday
            : 0,
      fragile: c.fragile ? DUE_WEIGHTS.fragileCorrect : 0,
      misses: Math.min(c.misses, DUE_WEIGHTS.missCap) * DUE_WEIGHTS.perMiss,
      weakness:
        c.lastScorePct !== null && c.lastScorePct < 70
          ? round2(((70 - c.lastScorePct) / 70) * DUE_WEIGHTS.weaknessMax)
          : 0,
      decay: round2(decayRatio * DUE_WEIGHTS.decayMax),
    };
    const priority = round2(Object.values(scoreParts).reduce((s, v) => s + v, 0));

    const reasons: DueReason[] = [];
    if (c.confidentError)
      reasons.push({
        code: 'confident-error',
        en: 'You were sure and wrong — fix this misconception first.',
        ar: 'كنت متأكداً ومخطئاً — أصلح هذا الفهم الخاطئ أولاً.',
      });
    if (c.fragile)
      reasons.push({
        code: 'fragile-correct',
        en: 'Correct by guessing — not learned yet.',
        ar: 'صحيحة بالتخمين — لم تُتعلَّم بعد.',
      });
    if (overdueDays > 0)
      reasons.push({
        code: 'overdue',
        en: `${overdueDays} day${overdueDays === 1 ? '' : 's'} overdue.`,
        ar: `متأخرة ${overdueDays} يوم.`,
      });
    else if (overdueDays === 0)
      reasons.push({ code: 'due-today', en: 'Due today.', ar: 'مستحقة اليوم.' });
    if (c.misses >= 2)
      reasons.push({
        code: 'repeated-misses',
        en: `Missed ${c.misses} times.`,
        ar: `أخطأت فيها ${c.misses} مرات.`,
      });
    if (scoreParts.weakness > 0)
      reasons.push({
        code: 'weak-last-score',
        en: `Last simulation score ${c.lastScorePct}% — re-run to consolidate.`,
        ar: `آخر نتيجة محاكاة ${c.lastScorePct}٪ — أعد التشغيل للترسيخ.`,
      });
    if (decayRatio >= 0.5)
      reasons.push({
        code: 'decayed',
        en: 'Long since last seen — memory has likely faded.',
        ar: 'مرّ وقت طويل منذ آخر مرة — غالباً بهتت الذاكرة.',
      });

    items.push({
      id: `${c.kind}:${c.sourceId}`,
      kind: c.kind,
      sourceId: c.sourceId,
      parentId: c.parentId,
      label: { en: c.titleEn, ar: c.titleAr || DUE_KIND_LABELS[c.kind].ar },
      kindLabel: DUE_KIND_LABELS[c.kind],
      dueDay: c.dueDay,
      overdueDays,
      lastSeenDay: c.lastSeenDay,
      priority,
      scoreParts,
      reasons,
    });
  }

  items.sort(
    (a, b) =>
      b.priority - a.priority ||
      b.overdueDays - a.overdueDays ||
      (a.dueDay < b.dueDay ? -1 : a.dueDay > b.dueDay ? 1 : 0) ||
      KIND_ORDER[a.kind] - KIND_ORDER[b.kind] ||
      (a.sourceId < b.sourceId ? -1 : a.sourceId > b.sourceId ? 1 : 0),
  );

  const summary = emptySummary();
  summary.total = items.length;
  summary.nextDueDay = nextDueDay;
  summary.skippedInvalid = skippedInvalid;
  for (const item of items) {
    summary.byKind[item.kind] += 1;
    if (item.overdueDays > 0) summary.overdue += 1;
    if (item.overdueDays === 0) summary.dueToday += 1;
    if (item.scoreParts.confidentError > 0) summary.confidentErrors += 1;
  }
  const returned = items.slice(0, limit);
  summary.returned = returned.length;
  return { today, items: returned, summary };
}
