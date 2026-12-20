/**
 * NurseVerse V3 — Learning progress state.
 *
 * Tracks completed lessons, best quiz scores and flashcard mastery,
 * persisted to AsyncStorage. All storage access is wrapped in
 * try/catch so the web export (where storage can be unavailable)
 * never crashes.
 */

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  isPlainRecord,
  loadValidated,
  sanitizeFiniteNumberRecord,
  sanitizeRecordEntries,
  sanitizeStringArray,
  saveJson,
} from '../reliability/safeStorage';
import { mergeLessonIds, syncProgress } from '../backend/progressSync';
import { dayString, nextReviewFor } from '../agents/studyCoach';
import type { CardReview } from '../agents/studyCoach';
import { applyAttemptToReviews, reviewAfterAnswer } from '../agents/reviewQueue';
import type { ReviewItem } from '../agents/reviewQueue';
import {
  applySimulationResult,
  sanitizeSimulationProgress,
  type SimulationProgress,
  type SimulationResult,
} from '../simulation/progress';
import {
  applySimulationReflection,
  sanitizeSimulationReflections,
  type SimulationReflection,
  type SimulationReflections,
} from '../simulation/reflection';
import { nextReviewForGrade, type RecallGrade } from '../engine/pedagogy';
import {
  applyRemediationExitSnapshot,
  applyRemediationStepMark,
  sanitizeRemediationProgress,
  type RemediationProgress,
} from '../engine/remediationProgress';
import type { CompetencyId } from '../engine/competency';
import type { RemediationOutcome, RemediationStepKind } from '../engine/remediation';
import type { AnswerConfidence } from '../engine/confidence';

export type { SimulationProgress, SimulationResult };
export type { SimulationReflection, SimulationReflections, RecallGrade };
export type { RemediationProgress };

export interface FlashcardMastery {
  known: number;
  total: number;
}

export interface QuizAttempt {
  setId: string;
  score: number;
  total: number;
  pct: number;
  /** ISO timestamp of the attempt. */
  dateISO: string;
  wrongQuestionIds: string[];
  /** Every question the run showed, so review scheduling needs no library load. */
  questionIds?: string[];
  /**
   * Optional confidence rating per question (guessing/unsure/sure),
   * rated before checking. Older attempts omit it; unrated questions
   * are simply absent. Local-only: not part of cloud sync payloads.
   */
  confidenceByQuestionId?: Record<string, AnswerConfidence>;
  /** Correct-but-guessed questions: fragile, queued for Smart Review. */
  fragileQuestionIds?: string[];
}

export interface ProgressState {
  completedLessonIds: Set<string>;
  quizBestScores: Record<string, number>;
  flashcardMastery: Record<string, FlashcardMastery>;
  /** 'YYYY-MM-DD' days with any learning activity (streak source). */
  activityDays: string[];
  /** Last attempt per quiz set (adaptive quiz + weakest-set retry). */
  quizAttempts: Record<string, QuizAttempt>;
  /** Per-card spaced-repetition state (Study Coach agent). */
  cardReviews: Record<string, CardReview>;
  /** Per-question spaced-repetition state for missed quiz questions. */
  reviewItems: Record<string, ReviewItem>;
  /** Completed simulation runs per scenario (educational scores only). */
  simulationProgress: SimulationProgress;
  /** Saved debrief reflections per scenario, newest first (private study notes). */
  simulationReflections: SimulationReflections;
  /** Learner-marked remediation steps + measured exit snapshots per competency. */
  remediationProgress: RemediationProgress;
}

export interface ProgressContextValue extends ProgressState {
  /** True once the persisted state has been loaded (or load failed). */
  loaded: boolean;
  markLessonComplete: (lessonId: string) => void;
  markLessonIncomplete: (lessonId: string) => void;
  isLessonComplete: (lessonId: string) => boolean;
  /** Records a score only when it beats the stored best for that set. */
  recordQuizScore: (setId: string, score: number) => void;
  setFlashcardMastery: (deckId: string, mastery: FlashcardMastery) => void;
  /** Stores the full last attempt (score + missed questions) for a set. */
  recordQuizAttempt: (attempt: QuizAttempt) => void;
  /** Records one card answer and advances its spaced-repetition schedule. */
  recordCardReview: (cardId: string, knewIt: boolean) => void;
  /** Records one graded recall (Again/Hard/Good/Easy) and reschedules the card. */
  recordCardReviewGrade: (cardId: string, grade: RecallGrade) => void;
  /** Records one Smart Review answer and reschedules that question. */
  recordReviewAnswer: (questionId: string, setId: string, correct: boolean) => void;
  /** Records one completed simulation run (attempts/best/last per scenario). */
  recordSimulationResult: (result: SimulationResult) => void;
  /** Saves one debrief reflection for a scenario (newest first, capped). */
  recordSimulationReflection: (reflection: SimulationReflection) => void;
  /** Marks/unmarks one remediation step (learner's own mark, never verified). */
  markRemediationStep: (
    competencyId: CompetencyId,
    stepKind: RemediationStepKind,
    completed?: boolean,
  ) => void;
  /** Saves measured exit-evaluation inputs for a remediation topic. */
  recordRemediationExitSnapshot: (competencyId: CompetencyId, outcome: RemediationOutcome) => void;
  resetProgress: () => void;
}

const STORAGE_KEY = '@nurseverse/progress/v1';

const ProgressContext = createContext<ProgressContextValue | null>(null);

interface PersistedProgress {
  completedLessonIds: string[];
  quizBestScores: Record<string, number>;
  flashcardMastery: Record<string, FlashcardMastery>;
  activityDays?: string[];
  quizAttempts?: Record<string, QuizAttempt>;
  cardReviews?: Record<string, CardReview>;
  reviewItems?: Record<string, ReviewItem>;
  /** Optional: payloads saved before simulation results existed omit it. */
  simulationProgress?: SimulationProgress;
  /** Optional: payloads saved before debrief reflections existed omit it. */
  simulationReflections?: SimulationReflections;
  /** Optional: payloads saved before remediation progress existed omit it. */
  remediationProgress?: RemediationProgress;
}

/**
 * Validate a parsed payload for loadValidated. Undefined means the
 * shape is unusable: the raw payload is quarantined (see
 * reliability/safeStorage) instead of being silently overwritten by
 * the next save. Record fields are sanitized entry-by-entry so one
 * corrupt field never takes the rest of the learner's progress down.
 */
function validatePersisted(parsed: unknown): PersistedProgress | undefined {
  if (!isPlainRecord(parsed)) return undefined;
  const p = parsed as Partial<PersistedProgress>;
  return {
    completedLessonIds: sanitizeStringArray(p.completedLessonIds),
    // Drops string/NaN/array scores that used to poison downstream math.
    quizBestScores: sanitizeFiniteNumberRecord(p.quizBestScores),
    flashcardMastery: sanitizeRecordEntries(p.flashcardMastery, (entry) =>
      isPlainRecord(entry) &&
      typeof entry.known === 'number' &&
      Number.isFinite(entry.known) &&
      typeof entry.total === 'number' &&
      Number.isFinite(entry.total)
        ? { known: entry.known, total: entry.total }
        : undefined,
    ),
    activityDays: sanitizeStringArray(p.activityDays),
    quizAttempts: isPlainRecord(p.quizAttempts) ? p.quizAttempts : {},
    cardReviews: isPlainRecord(p.cardReviews) ? p.cardReviews : {},
    reviewItems: isPlainRecord(p.reviewItems) ? p.reviewItems : {},
    // Legacy payloads have no simulationProgress; corrupted entries
    // are dropped without touching the rest of the progress.
    simulationProgress: sanitizeSimulationProgress(p.simulationProgress),
    simulationReflections: sanitizeSimulationReflections(p.simulationReflections),
    remediationProgress: sanitizeRemediationProgress(p.remediationProgress),
  };
}

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const [completedLessonIds, setCompletedLessonIds] = useState<Set<string>>(new Set());
  const [quizBestScores, setQuizBestScores] = useState<Record<string, number>>({});
  const [flashcardMastery, setFlashcardMasteryState] = useState<Record<string, FlashcardMastery>>(
    {},
  );
  const [activityDays, setActivityDays] = useState<string[]>([]);
  const [quizAttempts, setQuizAttempts] = useState<Record<string, QuizAttempt>>({});
  const [cardReviews, setCardReviews] = useState<Record<string, CardReview>>({});
  const [reviewItems, setReviewItems] = useState<Record<string, ReviewItem>>({});
  const [simulationProgress, setSimulationProgress] = useState<SimulationProgress>({});
  const [simulationReflections, setSimulationReflections] = useState<SimulationReflections>({});
  const [remediationProgress, setRemediationProgress] = useState<RemediationProgress>({});
  const [loaded, setLoaded] = useState(false);
  // Skip the first save: it would overwrite stored progress with the
  // empty initial state before the load completes.
  const hasLoadedRef = useRef(false);

  // Load persisted progress once on mount.
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        // Corrupt/invalid payloads are quarantined under
        // '<key>/quarantine/v1' before the save effect can overwrite
        // the only copy; loadValidated never throws.
        const { value: persisted } = await loadValidated(
          AsyncStorage,
          STORAGE_KEY,
          validatePersisted,
          () => null,
        );
        if (!cancelled && persisted) {
          setCompletedLessonIds(new Set(persisted.completedLessonIds));
          setQuizBestScores(persisted.quizBestScores);
          setFlashcardMasteryState(persisted.flashcardMastery);
          setActivityDays(persisted.activityDays ?? []);
          setQuizAttempts(persisted.quizAttempts ?? {});
          setCardReviews(persisted.cardReviews ?? {});
          setReviewItems(persisted.reviewItems ?? {});
          setSimulationProgress(persisted.simulationProgress ?? {});
          setSimulationReflections(persisted.simulationReflections ?? {});
          setRemediationProgress(persisted.remediationProgress ?? {});
        }
      } catch {
        // Storage unavailable (e.g. web export) — start empty.
      } finally {
        if (!cancelled) {
          hasLoadedRef.current = true;
          setLoaded(true);
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  // Save on every change (after the initial load).
  useEffect(() => {
    if (!hasLoadedRef.current) return;
    const payload: PersistedProgress = {
      completedLessonIds: Array.from(completedLessonIds),
      quizBestScores,
      flashcardMastery,
      activityDays,
      quizAttempts,
      cardReviews,
      reviewItems,
      simulationProgress,
      simulationReflections,
      remediationProgress,
    };
    // saveJson never throws and refuses oversized/unserializable
    // payloads instead of writing a partial one.
    void saveJson(AsyncStorage, STORAGE_KEY, payload);
  }, [
    completedLessonIds,
    quizBestScores,
    flashcardMastery,
    activityDays,
    quizAttempts,
    cardReviews,
    reviewItems,
    simulationProgress,
    simulationReflections,
    remediationProgress,
  ]);

  // Cloud sync for a signed-in user. Offline-first: the local save above always
  // happens first, and this runs quietly behind it. No session means no work.
  const syncingRef = useRef(false);
  useEffect(() => {
    if (!loaded || syncingRef.current) return;
    const timer = setTimeout(() => {
      syncingRef.current = true;
      (async () => {
        try {
          const merged = await syncProgress({
            completedLessonIds: Array.from(completedLessonIds),
            activityDays,
            quizAttempts: Object.values(quizAttempts),
            reviewItems: Object.values(reviewItems),
          });
          // Quiz history from the account: the newer attempt per set wins.
          if (merged?.quizAttempts?.length) {
            setQuizAttempts((prev) => {
              const next = { ...prev };
              let changed = false;
              for (const attempt of merged.quizAttempts ?? []) {
                const current = next[attempt.setId];
                if (!current || (attempt.dateISO ?? '') > (current.dateISO ?? '')) {
                  next[attempt.setId] = {
                    setId: attempt.setId,
                    score: attempt.score,
                    total: attempt.total,
                    pct: attempt.total > 0 ? Math.round((attempt.score / attempt.total) * 100) : 0,
                    dateISO: attempt.dateISO,
                    wrongQuestionIds: attempt.wrongQuestionIds ?? [],
                  };
                  changed = true;
                }
              }
              return changed ? next : prev;
            });
          }
          // Review queue from the account: the most recent answer per question wins.
          if (merged?.reviewItems?.length) {
            setReviewItems((prev) => {
              const next = { ...prev };
              let changed = false;
              for (const item of merged.reviewItems ?? []) {
                const current = next[item.questionId];
                const newer = !current || (item.lastSeenDay ?? '') > (current.lastSeenDay ?? '');
                if (newer) {
                  next[item.questionId] = {
                    questionId: item.questionId,
                    setId: item.setId,
                    misses: item.misses,
                    streak: item.streak,
                    dueDay: item.dueDay,
                    lastSeenDay: item.lastSeenDay,
                  };
                  changed = true;
                }
              }
              return changed ? next : prev;
            });
          }
          if (merged && merged.completedLessonIds.length) {
            setCompletedLessonIds((prev) => {
              const next = new Set(mergeLessonIds(Array.from(prev), merged.completedLessonIds));
              if (next.size === prev.size) return prev;
              return next;
            });
            setActivityDays((prev) =>
              merged.activityDays.length > prev.length ? merged.activityDays : prev,
            );
          }
        } catch {
          // Never let a sync problem touch the learner's progress.
        } finally {
          syncingRef.current = false;
        }
      })();
    }, 2500);
    return () => clearTimeout(timer);
  }, [loaded, completedLessonIds, activityDays, quizAttempts, reviewItems]);

  /** Mark today as an active learning day (deduped, newest 365 kept). */
  const recordActivity = useCallback(() => {
    const today = dayString(new Date());
    setActivityDays((prev) => {
      if (prev.includes(today)) return prev;
      const next = [...prev, today].sort().slice(-365);
      return next;
    });
  }, []);

  const markLessonComplete = useCallback(
    (lessonId: string) => {
      if (!lessonId) return;
      recordActivity();
      setCompletedLessonIds((prev) => {
        if (prev.has(lessonId)) return prev;
        const next = new Set(prev);
        next.add(lessonId);
        return next;
      });
    },
    [recordActivity],
  );

  const markLessonIncomplete = useCallback((lessonId: string) => {
    if (!lessonId) return;
    setCompletedLessonIds((prev) => {
      if (!prev.has(lessonId)) return prev;
      const next = new Set(prev);
      next.delete(lessonId);
      return next;
    });
  }, []);

  const isLessonComplete = useCallback(
    (lessonId: string) => completedLessonIds.has(lessonId),
    [completedLessonIds],
  );

  const recordQuizScore = useCallback(
    (setId: string, score: number) => {
      if (!setId || !Number.isFinite(score)) return;
      recordActivity();
      setQuizBestScores((prev) => {
        const best = prev[setId];
        if (best !== undefined && best >= score) return prev;
        return { ...prev, [setId]: score };
      });
    },
    [recordActivity],
  );

  const setFlashcardMastery = useCallback(
    (deckId: string, mastery: FlashcardMastery) => {
      if (!deckId) return;
      recordActivity();
      const known = Math.max(0, Math.floor(mastery.known));
      const total = Math.max(0, Math.floor(mastery.total));
      setFlashcardMasteryState((prev) => ({ ...prev, [deckId]: { known, total } }));
    },
    [recordActivity],
  );

  const recordQuizAttempt = useCallback(
    (attempt: QuizAttempt) => {
      if (!attempt.setId) return;
      recordActivity();
      setQuizAttempts((prev) => ({ ...prev, [attempt.setId]: attempt }));
      // Smart Review: every miss is queued for review, and questions already in
      // the queue that were answered correctly move further down the ladder.
      // The runner hands over the question ids it actually showed, so recording an
      // attempt never has to pull the question bank into the app shell.
      const questionIds = attempt.questionIds ?? [];
      const today = dayString(new Date());
      setReviewItems((prev) =>
        applyAttemptToReviews(
          prev,
          attempt.setId,
          questionIds,
          attempt.wrongQuestionIds,
          today,
          attempt.fragileQuestionIds ?? [],
        ),
      );
      // Keep the best score in sync with the attempt.
      setQuizBestScores((prev) => {
        const best = prev[attempt.setId];
        if (best !== undefined && best >= attempt.pct) return prev;
        return { ...prev, [attempt.setId]: attempt.pct };
      });
    },
    [recordActivity],
  );

  const recordCardReview = useCallback(
    (cardId: string, knewIt: boolean) => {
      if (!cardId) return;
      recordActivity();
      const today = dayString(new Date());
      setCardReviews((prev) => ({
        ...prev,
        [cardId]: nextReviewFor(prev[cardId], cardId, knewIt, today),
      }));
    },
    [recordActivity],
  );

  const recordCardReviewGrade = useCallback(
    (cardId: string, grade: RecallGrade) => {
      if (!cardId) return;
      recordActivity();
      const today = dayString(new Date());
      setCardReviews((prev) => ({
        ...prev,
        [cardId]: nextReviewForGrade(prev[cardId], cardId, grade, today),
      }));
    },
    [recordActivity],
  );

  const recordReviewAnswer = useCallback(
    (questionId: string, setId: string, correct: boolean) => {
      if (!questionId) return;
      recordActivity();
      const today = dayString(new Date());
      setReviewItems((prev) => {
        const updated = reviewAfterAnswer(prev[questionId], questionId, setId, correct, today);
        const next = { ...prev };
        if (updated) next[questionId] = updated;
        else delete next[questionId];
        return next;
      });
    },
    [recordActivity],
  );

  const recordSimulationResult = useCallback(
    (result: SimulationResult) => {
      recordActivity();
      setSimulationProgress((prev) => applySimulationResult(prev, result));
    },
    [recordActivity],
  );

  const recordSimulationReflection = useCallback(
    (reflection: SimulationReflection) => {
      recordActivity();
      setSimulationReflections((prev) => applySimulationReflection(prev, reflection));
    },
    [recordActivity],
  );

  const markRemediationStep = useCallback(
    (competencyId: CompetencyId, stepKind: RemediationStepKind, completed = true) => {
      if (completed) recordActivity();
      setRemediationProgress((prev) =>
        applyRemediationStepMark(prev, competencyId, stepKind, new Date().toISOString(), completed),
      );
    },
    [recordActivity],
  );

  const recordRemediationExitSnapshot = useCallback(
    (competencyId: CompetencyId, outcome: RemediationOutcome) => {
      recordActivity();
      setRemediationProgress((prev) =>
        applyRemediationExitSnapshot(prev, competencyId, outcome, new Date().toISOString()),
      );
    },
    [recordActivity],
  );

  const resetProgress = useCallback(() => {
    setCompletedLessonIds(new Set());
    setQuizBestScores({});
    setFlashcardMasteryState({});
    setActivityDays([]);
    setQuizAttempts({});
    setCardReviews({});
    setReviewItems({});
    setSimulationProgress({});
    setSimulationReflections({});
    setRemediationProgress({});
  }, []);

  const value = useMemo<ProgressContextValue>(
    () => ({
      completedLessonIds,
      quizBestScores,
      flashcardMastery,
      activityDays,
      quizAttempts,
      cardReviews,
      reviewItems,
      simulationProgress,
      simulationReflections,
      remediationProgress,
      loaded,
      markLessonComplete,
      markLessonIncomplete,
      isLessonComplete,
      recordQuizScore,
      setFlashcardMastery,
      recordQuizAttempt,
      recordCardReview,
      recordCardReviewGrade,
      recordReviewAnswer,
      recordSimulationResult,
      recordSimulationReflection,
      markRemediationStep,
      recordRemediationExitSnapshot,
      resetProgress,
    }),
    [
      completedLessonIds,
      quizBestScores,
      flashcardMastery,
      activityDays,
      quizAttempts,
      cardReviews,
      reviewItems,
      simulationProgress,
      simulationReflections,
      remediationProgress,
      loaded,
      markLessonComplete,
      markLessonIncomplete,
      isLessonComplete,
      recordQuizScore,
      setFlashcardMastery,
      recordQuizAttempt,
      recordCardReview,
      recordCardReviewGrade,
      recordReviewAnswer,
      recordSimulationResult,
      recordSimulationReflection,
      markRemediationStep,
      recordRemediationExitSnapshot,
      resetProgress,
    ],
  );

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress(): ProgressContextValue {
  const ctx = useContext(ProgressContext);
  if (!ctx) {
    throw new Error('useProgress must be used inside <ProgressProvider>');
  }
  return ctx;
}

/** Empty progress used when no provider is mounted (e.g. Jest renders of AppNavigator). */
const EMPTY_PROGRESS: ProgressContextValue = {
  completedLessonIds: new Set(),
  quizBestScores: {},
  flashcardMastery: {},
  activityDays: [],
  quizAttempts: {},
  cardReviews: {},
  reviewItems: {},
  simulationProgress: {},
  simulationReflections: {},
  remediationProgress: {},
  loaded: true,
  markLessonComplete: () => {},
  markLessonIncomplete: () => {},
  isLessonComplete: () => false,
  recordQuizScore: () => {},
  setFlashcardMastery: () => {},
  recordQuizAttempt: () => {},
  recordCardReview: () => {},
  recordCardReviewGrade: () => {},
  recordReviewAnswer: () => {},
  recordSimulationResult: () => {},
  recordSimulationReflection: () => {},
  markRemediationStep: () => {},
  recordRemediationExitSnapshot: () => {},
  resetProgress: () => {},
};

/**
 * Like useProgress, but returns an empty (no-op) value instead of
 * throwing when no provider is mounted. Home uses this so the screen
 * can render before providers mount and in tests.
 */
export function useProgressOptional(): ProgressContextValue {
  return useContext(ProgressContext) ?? EMPTY_PROGRESS;
}
