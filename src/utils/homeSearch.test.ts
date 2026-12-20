/**
 * Home search regression: the five queries that used to return zero
 * disease hits from home (library name EN/AR, Arabic presentation
 * words, English presentation words) must find real diseases, and
 * Arabic letter variants must fold.
 */
import { isDiseasesLibraryQuery, searchDiseases } from './homeSearch';
import { DISEASES, SYSTEM_AR, SYSTEMS } from '../data/diseases';

describe('home disease search', () => {
  it('finds diseases by presentation words in both languages', () => {
    expect(searchDiseases('chest pain').length).toBeGreaterThan(0);
    expect(searchDiseases('تعرق').length).toBeGreaterThan(0);
    expect(searchDiseases('ألم صدر').length).toBeGreaterThan(0);
    expect(searchDiseases('الم صدر').length).toBeGreaterThan(0);
  });

  it('recognises the library itself by name in both languages', () => {
    expect(isDiseasesLibraryQuery('Diseases Library')).toBe(true);
    expect(isDiseasesLibraryQuery('مكتبة الأمراض')).toBe(true);
    expect(isDiseasesLibraryQuery('مكتبه الامراض')).toBe(true);
    expect(isDiseasesLibraryQuery('insulin')).toBe(false);
    expect(isDiseasesLibraryQuery('')).toBe(false);
  });

  it('every system has an Arabic name and every disease an Arabic name', () => {
    for (const system of SYSTEMS) {
      expect(SYSTEM_AR[system]?.trim()).toBeTruthy();
    }
    expect(DISEASES).toHaveLength(222);
    for (const disease of DISEASES) {
      expect(disease.nameAr.trim()).not.toBe('');
      expect(SYSTEM_AR[disease.system]).toBeTruthy();
    }
  });
});
