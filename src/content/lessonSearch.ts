// Lesson search & filtering over the metadata index.
//
// The Curriculum screen used to answer only "where am I / what next"; a
// learner who wanted a specific topic had no way to find it among the
// 751 openable lessons (718 curriculum + 33 legacy/specialty). This module
// searches the startup-safe LESSON_INDEX metadata — titles, subtitles
// (English and Arabic), unit, level, summary, competency tags and content
// domains — and filters by level, system/domain and difficulty. It never
// loads lesson bodies, so search stays instant and offline.
//
// Matching is exact-token first (every query token must appear in the
// folded haystack). Only when that yields few or no lessons does a
// Fuse.js fuzzy fallback run over the same filtered pool, so a typo
// ("hygeine", "chest compresions") still finds its lesson while exact
// results keep their ranking and teaching order untouched.
import Fuse from 'fuse.js';

import type { LessonMeta } from '../data/lessonIndex';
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

// Folded search text is derived from immutable index metadata, yet a
// learner typing re-runs search per keystroke: without this cache every
// keystroke re-folded all 751 lessons (NFD + Arabic folding) and the
// fuzzy fallback rebuilt its docs from scratch. WeakMap keyed by the
// lesson object: no stale entries if the index is ever replaced.
const foldedCache = new WeakMap<LessonMeta, { hay: string; head: string; title: string }>();

function folded(lesson: LessonMeta): { hay: string; head: string; title: string } {
  const hit = foldedCache.get(lesson);
  if (hit) return hit;
  const entry = {
    hay: buildHaystack(lesson),
    head: buildHeadText(lesson),
    title: foldForSearch(lesson.title),
  };
  foldedCache.set(lesson, entry);
  return entry;
}

function buildHaystack(lesson: LessonMeta): string {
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

/**
 * The short, title-side fields, folded. Fuzzy matching weights these
 * above the full haystack so a typo in a title word outranks an
 * incidental mention deep in another lesson's summary.
 */
function buildHeadText(lesson: LessonMeta): string {
  return foldForSearch(
    [
      lesson.title,
      lesson.subtitle,
      lesson.subtitleAr ?? '',
      lesson.unit,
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
 * Exact results at or above this count are trusted as-is; below it the
 * query is probably mistyped (or very specific), so the fuzzy fallback
 * appends its best guesses after the exact results.
 */
const FUZZY_FALLBACK_BELOW_EXACT = 5;
/** Most fuzzy guesses ever appended, so a typo cannot flood the list. */
const FUZZY_MAX_RESULTS = 20;
/**
 * Shorter queries never fuzzy-match: a 3-letter typo ("cpr", "dka") is
 * indistinguishable from a different abbreviation, and exact results
 * for those are already the honest answer.
 */
const FUZZY_MIN_QUERY_LENGTH = 4;

interface FuzzyDoc {
  lesson: LessonMeta;
  head: string;
  text: string;
}

/**
 * Fuse.js typo-tolerant search over the already-filtered pool, best
 * fuzzy match first. The pool is fed in teaching order so equal scores
 * resolve deterministically; title-side fields (`head`) outweigh the
 * full haystack (`text`, the same fields exact search scans, summary
 * included — some topics, e.g. chest compressions, live only there).
 * Threshold 0.3 admits roughly one wrong letter in four, which covers
 * common typos and transpositions without matching unrelated words:
 * "hygeine" and "chest compresions" find their lessons, while
 * "hygiene zzznotaword" still finds nothing. `ignoreFieldNorm` keeps
 * long summaries from being penalised for their length, and
 * `ignoreLocation` lets the match sit anywhere in the text.
 */
// A Fuse instance over 751 docs costs tens of ms to build and the search
// itself is the slowest part of a keystroke, so both are cached: the
// instance per filter-pool (keyed by the pool's lesson ids) and results
// per query, capped so a long typing session cannot grow memory without
// bound. Ranking/options are unchanged — this is memoisation only.
const fuseCache = new Map<string, Fuse<FuzzyDoc>>();
const fuzzyResultCache = new Map<string, LessonMeta[]>();
const FUZZY_CACHE_MAX = 64;

function fuzzyFallback(
  pool: LessonMeta[],
  query: string,
  excludeIds: ReadonlySet<string>,
): LessonMeta[] {
  if (query.length < FUZZY_MIN_QUERY_LENGTH) return [];
  const poolKey = pool.map((lesson) => lesson.id).join(',');
  const resultKey = `${poolKey}|${query}`;
  let ranked = fuzzyResultCache.get(resultKey);
  if (!ranked) {
    let fuse = fuseCache.get(poolKey);
    if (!fuse) {
      const docs: FuzzyDoc[] = [...pool]
        .sort((a, b) => a.level - b.level || a.number - b.number)
        .map((lesson) => ({ lesson, head: folded(lesson).head, text: folded(lesson).hay }));
      fuse = new Fuse(docs, {
        keys: [
          { name: 'head', weight: 3 },
          { name: 'text', weight: 1 },
        ],
        threshold: 0.3,
        ignoreLocation: true,
        ignoreFieldNorm: true,
        includeScore: true,
      });
      if (fuseCache.size >= 8) fuseCache.clear();
      fuseCache.set(poolKey, fuse);
    }
    ranked = fuse.search(query).map((result) => result.item.lesson);
    if (fuzzyResultCache.size >= FUZZY_CACHE_MAX) fuzzyResultCache.clear();
    fuzzyResultCache.set(resultKey, ranked);
  }
  return ranked.filter((lesson) => !excludeIds.has(lesson.id)).slice(0, FUZZY_MAX_RESULTS);
}

/**
 * Search + filter, best match first: title-prefix, then title-contains,
 * then any other field; ties keep teaching order (level, then number).
 * An empty query returns everything the filters allow, in teaching order.
 *
 * When exact token matching yields few or no lessons, Fuse.js fuzzy
 * guesses (typo tolerance) are appended after the exact results —
 * exact ranking, teaching order and the level/domain/difficulty
 * filters are preserved either way, because the fuzzy pool is the
 * same filtered set and exact hits are never reordered or duplicated.
 */
export function searchLessons(index: LessonMeta[], filters: LessonFilters): LessonMeta[] {
  const tokens = foldForSearch(filters.query ?? '')
    .split(/\s+/)
    .filter((token) => token.length > 0);
  const query = tokens.join(' ');
  const pool = index.filter((lesson) => matchesFilters(lesson, filters));

  const scored: { lesson: LessonMeta; score: number }[] = [];
  for (const lesson of pool) {
    if (tokens.length === 0) {
      scored.push({ lesson, score: 0 });
      continue;
    }
    const { hay, title } = folded(lesson);
    if (!tokens.every((token) => hay.includes(token))) continue;
    const score = title.startsWith(query) ? 0 : title.includes(query) ? 1 : 2;
    scored.push({ lesson, score });
  }
  const exact = scored
    .sort(
      (a, b) =>
        a.score - b.score || a.lesson.level - b.lesson.level || a.lesson.number - b.lesson.number,
    )
    .map((entry) => entry.lesson);

  if (tokens.length === 0 || exact.length >= FUZZY_FALLBACK_BELOW_EXACT) return exact;
  const fuzzy = fuzzyFallback(pool, query, new Set(exact.map((lesson) => lesson.id)));
  return [...exact, ...fuzzy];
}

/** Levels present in the index, with real lesson counts. */
export function levelFacets(index: LessonMeta[]): LevelFacet[] {
  const byLevel = new Map<number, LevelFacet>();
  for (const lesson of index) {
    const facet = byLevel.get(lesson.level) ?? {
      level: lesson.level,
      levelName: lesson.levelName,
      count: 0,
    };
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
  if (legacy)
    facets.push({ id: LEGACY_DOMAIN_ID, name: 'Legacy / specialty lessons', count: legacy });
  return facets;
}

/** Honest totals for the header: curriculum vs legacy/specialty, from the data. */
export function lessonTotals(index: LessonMeta[]): {
  total: number;
  curriculum: number;
  legacy: number;
} {
  const legacy = index.filter((lesson) => (lesson.domainIds ?? []).length === 0).length;
  return { total: index.length, curriculum: index.length - legacy, legacy };
}
