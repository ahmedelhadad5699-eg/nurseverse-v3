import {
  COLLEGE_COUNTRIES,
  findCollege,
  findCountryByCode,
  findCountryByName,
  normalizeSearchText,
  searchColleges,
  searchCountries,
} from './colleges';

describe('country -> college directory data', () => {
  it('covers the expanded country list, Egypt first', () => {
    expect(COLLEGE_COUNTRIES.map((c) => c.code)).toEqual([
      'EG', 'SA', 'AE', 'QA', 'KW', 'JO', 'CA', 'PH', 'IN',
      'OM', 'BH', 'PS', 'LB', 'IQ', 'SY', 'LY', 'SD', 'MA', 'DZ', 'TN', 'YE',
      'US', 'GB', 'AU', 'DE',
    ]);
    for (const country of COLLEGE_COUNTRIES) {
      expect(country.nameEn.length).toBeGreaterThan(0);
      expect(country.nameAr.length).toBeGreaterThan(0);
      expect(country.colleges.length).toBeGreaterThan(0);
    }
  });

  it('lists Egypt thoroughly, including the newer public faculties', () => {
    const egypt = findCountryByCode('EG');
    expect(egypt?.colleges.length).toBeGreaterThanOrEqual(55);
    const names = egypt?.colleges.map((c) => c.nameEn).join(' | ') ?? '';
    for (const expected of [
      'Cairo University',
      'Ain Shams University',
      'Alexandria University',
      'Mansoura University',
      'South Valley University (Qena)',
      'Suez Canal University',
      'Luxor University',
      'New Valley University',
      'University of Sadat City',
      'Matrouh University',
      'Arish University',
    ]) {
      expect(names).toContain(expected);
    }
    // Every Egyptian entry carries its Arabic name (EN first, AR underneath).
    expect(egypt?.colleges.every((c) => !!c.nameAr)).toBe(true);
  });

  it('does not pad small countries with invented colleges', () => {
    // Small countries stay short and real rather than padded.
    expect(findCountryByCode('AE')?.colleges.length).toBeGreaterThanOrEqual(9);
    expect(findCountryByCode('QA')?.colleges).toHaveLength(2);
    expect(findCountryByCode('KW')?.colleges).toHaveLength(3);
    expect(findCountryByCode('OM')?.colleges.length).toBeGreaterThanOrEqual(5);
    expect(findCountryByCode('PS')?.colleges.length).toBeGreaterThanOrEqual(8);
  });

  it('has no duplicate college names within a country', () => {
    for (const country of COLLEGE_COUNTRIES) {
      const names = country.colleges.map((c) => c.nameEn);
      expect(new Set(names).size).toBe(names.length);
    }
  });
});

describe('search helpers', () => {
  it('normalises case, diacritics, apostrophes and Arabic variants', () => {
    expect(normalizeSearchText('  QUEEN’S  ')).toBe('queens');
    expect(normalizeSearchText('القاهرة')).toBe(normalizeSearchText('القاهره'));
    expect(normalizeSearchText('الإسكندرية')).toBe(normalizeSearchText('الاسكندريه'));
  });

  it('finds countries by English, Arabic, or code', () => {
    expect(searchCountries('egypt').map((c) => c.code)).toEqual(['EG']);
    expect(searchCountries('مصر').map((c) => c.code)).toEqual(['EG']);
    expect(searchCountries('السعودية').map((c) => c.code)).toEqual(['SA']);
    expect(searchCountries('').length).toBe(COLLEGE_COUNTRIES.length);
    expect(searchCountries('atlantis')).toEqual([]);
  });

  it('filters colleges within the chosen country only', () => {
    expect(searchColleges('EG', 'mansoura').map((c) => c.nameEn)).toEqual([
      'Faculty of Nursing, Mansoura University',
      'Faculty of Nursing, Mansoura National University',
    ]);
    expect(searchColleges('EG', 'المنصورة')).toHaveLength(2);
    expect(searchColleges('EG', 'المنصوره')).toHaveLength(2);
    // A college from another country never leaks into the list.
    expect(searchColleges('JO', 'mansoura')).toEqual([]);
    expect(searchColleges('CA', 'queens')).toHaveLength(1);
    expect(searchColleges('EG', '')).toHaveLength(findCountryByCode('EG')!.colleges.length);
    expect(searchColleges(undefined, 'cairo')).toEqual([]);
    expect(searchColleges('XX', 'cairo')).toEqual([]);
  });

  it('resolves a saved country string and an exact college', () => {
    expect(findCountryByName('Egypt')?.code).toBe('EG');
    expect(findCountryByName('مصر')?.code).toBe('EG');
    expect(findCountryByName('eg')?.code).toBe('EG');
    expect(findCountryByName('Narnia')).toBeUndefined();
    expect(findCountryByName('')).toBeUndefined();
    expect(findCollege('EG', 'Faculty of Nursing, Tanta University')?.nameAr).toContain('طنطا');
    expect(findCollege('JO', 'Faculty of Nursing, Tanta University')).toBeUndefined();
  });
});
