import { LESSON_INDEX } from '../data/catalog-index';
import {
  LEGACY_DOMAIN_ID,
  domainFacets,
  foldForSearch,
  lessonTotals,
  levelFacets,
  searchLessons,
} from './lessonSearch';

test('totals are honest: 751 openable = 718 curriculum + 33 legacy/specialty', () => {
  expect(lessonTotals(LESSON_INDEX)).toEqual({ total: 751, curriculum: 718, legacy: 33 });
});

test('level facets cover 18 levels and sum to the openable total', () => {
  const facets = levelFacets(LESSON_INDEX);
  expect(facets).toHaveLength(18);
  expect(facets.reduce((sum, facet) => sum + facet.count, 0)).toBe(751);
});

test('domain facets include every used system plus the legacy bucket', () => {
  const facets = domainFacets(LESSON_INDEX);
  expect(facets.length).toBeGreaterThan(20);
  expect(facets.find((facet) => facet.id === LEGACY_DOMAIN_ID)?.count).toBe(33);
  expect(facets.some((facet) => facet.name.includes('Cardiopulmonary'))).toBe(true);
});

test('title search ranks title matches first', () => {
  const results = searchLessons(LESSON_INDEX, { query: 'hygiene' });
  expect(results.length).toBeGreaterThan(0);
  expect(results[0].title.toLowerCase()).toContain('hygiene');
});

test('multi-token search requires every token', () => {
  const results = searchLessons(LESSON_INDEX, { query: 'chest compressions' });
  expect(results.length).toBeGreaterThan(0);
  const none = searchLessons(LESSON_INDEX, { query: 'hygiene zzznotaword' });
  expect(none).toEqual([]);
});

test('Arabic query finds lessons through the Arabic subtitle', () => {
  const withAr = LESSON_INDEX.find((lesson) => lesson.subtitleAr && lesson.subtitleAr.length > 12);
  expect(withAr).toBeTruthy();
  const token = foldForSearch(withAr?.subtitleAr ?? '').split(/\s+/).find((word) => word.length > 3);
  expect(token).toBeTruthy();
  const results = searchLessons(LESSON_INDEX, { query: token });
  expect(results.some((lesson) => lesson.id === withAr?.id)).toBe(true);
});

test('level, domain and difficulty filters compose', () => {
  const byLevel = searchLessons(LESSON_INDEX, { level: 14 });
  expect(byLevel.length).toBeGreaterThan(0);
  expect(byLevel.every((lesson) => lesson.level === 14)).toBe(true);

  const legacy = searchLessons(LESSON_INDEX, { domainId: LEGACY_DOMAIN_ID });
  expect(legacy).toHaveLength(33);
  expect(legacy.every((lesson) => (lesson.domainIds ?? []).length === 0)).toBe(true);

  const cardio = domainFacets(LESSON_INDEX).find((facet) => facet.name.includes('Cardiopulmonary'));
  const byDomain = searchLessons(LESSON_INDEX, { domainId: cardio?.id });
  expect(byDomain).toHaveLength(cardio?.count ?? -1);

  const advanced = searchLessons(LESSON_INDEX, { difficulty: 'advanced' });
  expect(advanced.length).toBeGreaterThan(0);
  expect(advanced.every((lesson) => lesson.difficulty === 'advanced')).toBe(true);

  const composed = searchLessons(LESSON_INDEX, { level: 14, difficulty: 'advanced', query: 'care' });
  expect(composed.every((lesson) => lesson.level === 14 && lesson.difficulty === 'advanced')).toBe(true);
});

test('empty query returns teaching order', () => {
  const results = searchLessons(LESSON_INDEX, {});
  expect(results).toHaveLength(751);
  expect(results[0].level).toBe(1);
});
