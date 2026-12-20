/**
 * NurseVerse V3 — home search matching (pure, testable).
 *
 * Arabic-aware: queries and haystacks pass through foldForSearch so
 * إ/أ/آ, ة/ه and ى/ي variants match. Diseases are findable by name,
 * Arabic name, system (EN/AR), distinctive presentation and Arabic
 * explanation — and the library itself by "Diseases Library" /
 * "مكتبة الأمراض", which previously returned zero results.
 */
import { DISEASES, SYSTEM_AR } from '../data/diseases';
import type { Disease } from '../data/types';
import { foldForSearch } from '../content/lessonSearch';

export const DISEASES_LIBRARY_ALIASES = [
  'diseases library',
  'مكتبة الأمراض',
  'مكتبه الامراض',
  'الأمراض',
  'الامراض',
];

export function diseaseMatchesQuery(disease: Disease, rawQuery: string): boolean {
  const q = foldForSearch(rawQuery.trim());
  if (q.length === 0) return false;
  const haystack = foldForSearch(
    [
      disease.name,
      disease.nameAr,
      disease.system,
      SYSTEM_AR[disease.system] ?? '',
      disease.ar,
      ...disease.presentations,
    ].join(' '),
  );
  return haystack.includes(q);
}

export function searchDiseases(rawQuery: string, limit = 3): Disease[] {
  return DISEASES.filter((d) => diseaseMatchesQuery(d, rawQuery)).slice(0, limit);
}

/** True when the query names the library itself (either language). */
export function isDiseasesLibraryQuery(rawQuery: string): boolean {
  const q = foldForSearch(rawQuery.trim());
  if (q.length === 0) return false;
  return DISEASES_LIBRARY_ALIASES.some((alias) => {
    const folded = foldForSearch(alias);
    return folded.includes(q) || q.includes(folded);
  });
}
