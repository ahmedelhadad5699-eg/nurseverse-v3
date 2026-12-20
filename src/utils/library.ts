/**
 * NurseVerse V3 — Library index (LibraryScreen).
 *
 * The library is a real index of the app's ACTUAL content — nothing is
 * invented. Counts are computed from the data modules at build time
 * (lessons, diseases, the DKA care plan, flashcard decks, calculators
 * and specialty tracks); the screen shows items.length, never a typed
 * total. There are no clinical-case items:
 * the app has no clinical-cases data module, so the library does not
 * pretend to list any (named difference vs the reference, which shows
 * clinical cases as a separate area).
 */

import { DECK_INDEX, LESSON_INDEX } from '../data/lessonIndex';
import { DISEASES } from '../data/diseases';
import { DKA_PLAN } from '../data/dka';
import { SPECIALTY_TRACK_INDEX } from '../data/specialtyIndex';
import { SPECIALTY_PATHWAY_COUNTS } from '../data/specialtyPathwayCounts';
import { CALCULATORS } from '../utils/calculators';

export type LibraryKind =
  'Lesson' | 'Disease' | 'Care plan' | 'Flashcards' | 'Calculator' | 'Specialty';

export const LIBRARY_KINDS: LibraryKind[] = [
  'Lesson',
  'Disease',
  'Care plan',
  'Flashcards',
  'Calculator',
  'Specialty',
];

export interface LibraryItem {
  id: string;
  kind: LibraryKind;
  title: string;
  titleAr?: string;
  subtitle: string;
  subtitleAr?: string;
  /** Route the item opens, with the real id it needs. */
  target:
    | { route: 'LessonDetail'; lessonId: string }
    | { route: 'DiseaseDetail'; diseaseId: string }
    | { route: 'DKACarePlan' }
    | { route: 'FlashcardDeck'; deckId: string }
    | { route: 'Calculator'; calcId: string }
    | { route: 'SpecialtyDetail'; trackId: string };
}

export function buildLibraryIndex(): LibraryItem[] {
  const items: LibraryItem[] = [
    ...LESSON_INDEX.map((lesson): LibraryItem => ({
      id: `lesson:${lesson.id}`,
      kind: 'Lesson',
      title: lesson.title,
      titleAr: lesson.subtitleAr,
      subtitle: `Level ${lesson.level} · ${lesson.levelName} · ${lesson.durationMin} min`,
      target: { route: 'LessonDetail', lessonId: lesson.id },
    })),
    ...DISEASES.map((disease): LibraryItem => ({
      id: `disease:${disease.id}`,
      kind: 'Disease',
      title: disease.name,
      titleAr: disease.nameAr,
      subtitle: `${disease.system} · ${disease.presentations[0] ?? ''}`,
      subtitleAr: disease.ar,
      target: { route: 'DiseaseDetail', diseaseId: disease.id },
    })),
    {
      id: 'careplan:dka',
      kind: 'Care plan',
      title: DKA_PLAN.title,
      titleAr: DKA_PLAN.titleAr,
      subtitle: `${DKA_PLAN.diagnoses.length} NANDA diagnoses · hourly monitoring · glucose ${DKA_PLAN.case.glucoseMgDl} mg/dL, pH ${DKA_PLAN.case.ph}`,
      target: { route: 'DKACarePlan' },
    },
    ...DECK_INDEX.map((deck): LibraryItem => ({
      id: `deck:${deck.id}`,
      kind: 'Flashcards',
      title: deck.title,
      titleAr: deck.titleAr,
      subtitle: `${deck.cards.length} cards`,
      target: { route: 'FlashcardDeck', deckId: deck.id },
    })),
    ...CALCULATORS.map((calc): LibraryItem => ({
      id: `calc:${calc.id}`,
      kind: 'Calculator',
      title: calc.title,
      subtitle: calc.subtitle,
      target: { route: 'Calculator', calcId: calc.id },
    })),
    ...SPECIALTY_TRACK_INDEX.map((track): LibraryItem => ({
      id: `specialty:${track.id}`,
      kind: 'Specialty',
      title: track.name,
      titleAr: track.nameAr,
      subtitle: `${SPECIALTY_PATHWAY_COUNTS[track.id] ?? track.lessonCount} pathway lessons · track quiz · track deck`,
      subtitleAr: track.taglineAr,
      target: { route: 'SpecialtyDetail', trackId: track.id },
    })),
  ];
  return items;
}

/** Counts per kind, computed from the real index. */
export function libraryCounts(items: LibraryItem[]): Record<LibraryKind, number> {
  const counts: Record<LibraryKind, number> = {
    Lesson: 0,
    Disease: 0,
    'Care plan': 0,
    Flashcards: 0,
    Calculator: 0,
    Specialty: 0,
  };
  for (const item of items) counts[item.kind] += 1;
  return counts;
}

export function filterLibrary(
  items: LibraryItem[],
  query: string,
  kind: LibraryKind | 'All',
): LibraryItem[] {
  const q = query.trim().toLowerCase();
  return items.filter((item) => {
    if (kind !== 'All' && item.kind !== kind) return false;
    if (q.length === 0) return true;
    return (
      item.title.toLowerCase().includes(q) ||
      (item.titleAr ?? '').toLowerCase().includes(q) ||
      item.subtitle.toLowerCase().includes(q) ||
      (item.subtitleAr ?? '').toLowerCase().includes(q)
    );
  });
}

/**
 * Featured resources — the app's flagship content, hand-picked by
 * content (not by invented popularity): the DKA care plan, the DKA
 * lesson and the DKA flashcard deck.
 */
export const FEATURED_LIBRARY_IDS = ['careplan:dka', 'lesson:crit-02', 'deck:deck-dka'];
