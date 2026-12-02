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

export interface FlashcardMastery {
  known: number;
  total: number;
}

export interface ProgressState {
  completedLessonIds: Set<string>;
  quizBestScores: Record<string, number>;
  flashcardMastery: Record<string, FlashcardMastery>;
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
  resetProgress: () => void;
}

const STORAGE_KEY = '@nurseverse/progress/v1';

const ProgressContext = createContext<ProgressContextValue | null>(null);

interface PersistedProgress {
  completedLessonIds: string[];
  quizBestScores: Record<string, number>;
  flashcardMastery: Record<string, FlashcardMastery>;
}

function parsePersisted(raw: string | null): PersistedProgress | null {
  if (!raw) return null;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== 'object' || parsed === null) return null;
    const p = parsed as Partial<PersistedProgress>;
    return {
      completedLessonIds: Array.isArray(p.completedLessonIds)
        ? p.completedLessonIds.filter((id): id is string => typeof id === 'string')
        : [],
      quizBestScores:
        p.quizBestScores && typeof p.quizBestScores === 'object' ? p.quizBestScores : {},
      flashcardMastery:
        p.flashcardMastery && typeof p.flashcardMastery === 'object' ? p.flashcardMastery : {},
    };
  } catch {
    return null;
  }
}

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const [completedLessonIds, setCompletedLessonIds] = useState<Set<string>>(new Set());
  const [quizBestScores, setQuizBestScores] = useState<Record<string, number>>({});
  const [flashcardMastery, setFlashcardMasteryState] = useState<Record<string, FlashcardMastery>>(
    {},
  );
  const [loaded, setLoaded] = useState(false);
  // Skip the first save: it would overwrite stored progress with the
  // empty initial state before the load completes.
  const hasLoadedRef = useRef(false);

  // Load persisted progress once on mount.
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        const persisted = parsePersisted(raw);
        if (!cancelled && persisted) {
          setCompletedLessonIds(new Set(persisted.completedLessonIds));
          setQuizBestScores(persisted.quizBestScores);
          setFlashcardMasteryState(persisted.flashcardMastery);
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
    };
    (async () => {
      try {
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
      } catch {
        // Storage unavailable — progress stays in memory only.
      }
    })();
  }, [completedLessonIds, quizBestScores, flashcardMastery]);

  const markLessonComplete = useCallback((lessonId: string) => {
    if (!lessonId) return;
    setCompletedLessonIds((prev) => {
      if (prev.has(lessonId)) return prev;
      const next = new Set(prev);
      next.add(lessonId);
      return next;
    });
  }, []);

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

  const recordQuizScore = useCallback((setId: string, score: number) => {
    if (!setId || !Number.isFinite(score)) return;
    setQuizBestScores((prev) => {
      const best = prev[setId];
      if (best !== undefined && best >= score) return prev;
      return { ...prev, [setId]: score };
    });
  }, []);

  const setFlashcardMastery = useCallback((deckId: string, mastery: FlashcardMastery) => {
    if (!deckId) return;
    const known = Math.max(0, Math.floor(mastery.known));
    const total = Math.max(0, Math.floor(mastery.total));
    setFlashcardMasteryState((prev) => ({ ...prev, [deckId]: { known, total } }));
  }, []);

  const resetProgress = useCallback(() => {
    setCompletedLessonIds(new Set());
    setQuizBestScores({});
    setFlashcardMasteryState({});
  }, []);

  const value = useMemo<ProgressContextValue>(
    () => ({
      completedLessonIds,
      quizBestScores,
      flashcardMastery,
      loaded,
      markLessonComplete,
      markLessonIncomplete,
      isLessonComplete,
      recordQuizScore,
      setFlashcardMastery,
      resetProgress,
    }),
    [
      completedLessonIds,
      quizBestScores,
      flashcardMastery,
      loaded,
      markLessonComplete,
      markLessonIncomplete,
      isLessonComplete,
      recordQuizScore,
      setFlashcardMastery,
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
