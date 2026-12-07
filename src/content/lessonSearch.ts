// Lesson search & filtering over the metadata index.
//
// The Curriculum screen used to answer only "where am I / what next"; a
// learner who wanted a specific topic had no way to find it among the
// 751 openable lessons (718 curriculum + 33 legacy/specialty). This module
// searches the startup-safe LESSON_INDEX metadata — titles, subtitles
// (English and Arabic), unit, level, summary, competency tags and content
// domains — and filters by level, system/domain and difficulty. It never
// loads lesson bodies, so search stays instant and offline.
import type { LessonMeta } from '../data/catalog-index';
import { CONTENT_DOMAINS } from '../data/curriculum/domains';
import type { CurriculumDifficulty } from '../data/types';

/** Pseudo-domain for the legacy/specialty lessons, which carry no domain ids. */
export const LEGACY_DOMAIN_ID = 'legacy';

export interface LessonFilters {
  query?: string;
  level?: number;
  /** Content domain id (C01–C36) or LEGACY_DOMAIN_ID. */
  domainId?: string;
  difficulty?: CurriculumDifficulty;
}

export interface LevelFacet {
  level: number;
  levelName: string;
  count: number;
}

export interface DomainFacet {
  id: string;
  name: string;
  count: number;
}

const DOMAIN_NAME = new Map(CONTENT_DOMAINS.map((domain) => [domain.id, domain.name]));

/**
 * Fold text for matching: lowercase, strip Latin/Arabic diacritics, and
 * unify the Arabic letter variants learners type interchangeably
 * (إ/أ/آ→ا, ة→ه, ى→ي) so an Arabic query finds the Arabic subtitle.
 */
export function foldForSearch(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[ً-ٰٟ]/g, '')
    .replace(/[إأآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/ـ/g, '');
}

function haystack(lesson: LessonMeta): string {
  return foldForSearch(
    [
      lesson.id,
      lesson.title,
      lesson.subtitle,
      lesson.subtitleAr ?? '',
      lesson.unit,
      lesson.levelName,
      lesson.summary ?? '',
      ...(lesson.competencyTags ?? []),
      ...(lesson.domainIds ?? []).map((id) => DOMAIN_NAME.get(id) ?? id),
    ].join(' '),
  );
}

function matchesFilters(lesson: LessonMeta, filters: LessonFilters): boolean {
  if (filters.level !== undefined && lesson.level !== filters.level) return false;
  if (filters.difficulty !== undefined && lesson.difficulty !== filters.difficulty) return false;
  if (filters.domainId !== undefined) {
    if (filters.domainId === LEGACY_DOMAIN_ID) {
      if ((lesson.domainIds ?? []).length > 0) return false;
    } else if (!(lesson.domainIds ?? []).includes(filters.domainId)) {
      return false;
    }
  }
  return true;
}

/**
 * Search + filter, best match first: title-prefix, then title-contains,
 * then any other field; ties keep teaching order (level, then number).
 * An empty query returns everything the filters allow, in teaching order.
 */
export function searchLessons(index: LessonMeta[], filters: LessonFilters): LessonMeta[] {
  const tokens = foldForSearch(filters.query ?? '')
    .split(/\s+/)
    .filter((token) => token.length > 0);
  const query = tokens.join(' ');

  const scored: { lesson: LessonMeta; score: number }[] = [];
  for (const lesson of index) {
    if (!matchesFilters(lesson, filters)) continue;
    if (tokens.length === 0) {
      scored.push({ lesson, score: 0 });
      continue;
    }
    const hay = haystack(lesson);
    if (!tokens.every((token) => hay.includes(token))) continue;
    const title = foldForSearch(lesson.title);
    const score = title.startsWith(query) ? 0 : title.includes(query) ? 1 : 2;
    scored.push({ lesson, score });
  }
  return scored
    .sort(
      (a, b) =>
        a.score - b.score || a.lesson.level - b.lesson.level || a.lesson.number - b.lesson.number,
    )
    .map((entry) => entry.lesson);
}

/** Levels present in the index, with real lesson counts. */
export function levelFacets(index: LessonMeta[]): LevelFacet[] {
  const byLevel = new Map<number, LevelFacet>();
  for (const lesson of index) {
    const facet = byLevel.get(lesson.level) ?? { level: lesson.level, levelName: lesson.levelName, count: 0 };
    facet.count += 1;
    byLevel.set(lesson.level, facet);
  }
  return [...byLevel.values()].sort((a, b) => a.level - b.level);
}

/**
 * Systems/domains present in the index, with real counts. A lesson counts
 * toward every domain it belongs to, so counts can sum past the lesson
 * total; legacy/specialty lessons (no domain ids) get their own facet so
 * they stay findable instead of vanishing from filtered views.
 */
export function domainFacets(index: LessonMeta[]): DomainFacet[] {
  const counts = new Map<string, number>();
  for (const lesson of index) {
    const ids = lesson.domainIds ?? [];
    if (ids.length === 0) {
      counts.set(LEGACY_DOMAIN_ID, (counts.get(LEGACY_DOMAIN_ID) ?? 0) + 1);
    } else {
      for (const id of ids) counts.set(id, (counts.get(id) ?? 0) + 1);
    }
  }
  const facets: DomainFacet[] = CONTENT_DOMAINS.filter((domain) => counts.has(domain.id)).map(
    (domain) => ({ id: domain.id, name: domain.name, count: counts.get(domain.id) ?? 0 }),
  );
  const legacy = counts.get(LEGACY_DOMAIN_ID);
  if (legacy) facets.push({ id: LEGACY_DOMAIN_ID, name: 'Legacy / specialty lessons', count: legacy });
  return facets;
}

/** Honest totals for the header: curriculum vs legacy/specialty, from the data. */
export function lessonTotals(index: LessonMeta[]): { total: number; curriculum: number; legacy: number } {
  const legacy = index.filter((lesson) => (lesson.domainIds ?? []).length === 0).length;
  return { total: index.length, curriculum: index.length - legacy, legacy };
}
