import { FEATURED_LIBRARY_IDS, buildLibraryIndex, filterLibrary, libraryCounts } from './library';
import { buildDoctorChannels, filterChannels } from './doctorChannels';

describe('buildLibraryIndex — real content only', () => {
  const items = buildLibraryIndex();
  it('indexes 296 real items: 38 lessons, 222 diseases, 1 care plan, 19 decks, 10 calculators, 10 specialties', () => {
    expect(items.length).toBeGreaterThanOrEqual(296);
    const counts = libraryCounts(items);
    expect(counts.Lesson).toBeGreaterThanOrEqual(38);
    expect({ ...counts, Lesson: 0 }).toEqual({
      Lesson: 0,
      Disease: 222,
      'Care plan': 1,
      Flashcards: 19,
      Calculator: 10,
      Specialty: 10,
    });
  });
  it('has no clinical-case items (no such data exists)', () => {
    expect(items.some((i) => i.kind === ('Clinical Case' as never))).toBe(false);
  });
  it('featured ids all resolve to real items', () => {
    for (const id of FEATURED_LIBRARY_IDS) {
      expect(items.some((i) => i.id === id)).toBe(true);
    }
  });
});

describe('filterLibrary', () => {
  const items = buildLibraryIndex();
  it('searches English and Arabic titles', () => {
    expect(filterLibrary(items, 'DKA', 'All').length).toBeGreaterThanOrEqual(3);
    expect(filterLibrary(items, 'السكري', 'All').length).toBeGreaterThanOrEqual(1);
  });
  it('filters by kind', () => {
    expect(filterLibrary(items, '', 'Calculator')).toHaveLength(10);
    expect(filterLibrary(items, '', 'Care plan')).toHaveLength(1);
    expect(filterLibrary(items, 'DKA', 'Disease')).toHaveLength(1); // "Diabetic Ketoacidosis" disease entry
  });
  it('empty query returns everything', () => {
    expect(filterLibrary(items, '  ', 'All')).toHaveLength(items.length);
  });
});

describe('buildDoctorChannels — in-app channels, no fake doctors', () => {
  const channels = buildDoctorChannels();
  it('builds 16 real channels: 10 specialty tracks + 6 core level groups', () => {
    expect(channels).toHaveLength(16);
    expect(channels.filter((c) => c.kind === 'Specialty')).toHaveLength(10);
    expect(channels.filter((c) => c.kind === 'Core')).toHaveLength(6);
  });
  it('every channel lists real lessons only, totalling 33 lessons', () => {
    const total = channels.reduce((sum, c) => sum + c.lessons.length, 0);
    expect(total).toBe(33);
  });
  it('specialty channels carry their real quiz sets and decks', () => {
    const icu = channels.find((c) => c.trackId === 'icu');
    expect(icu?.quizSets).toHaveLength(1);
    expect(icu?.deckCount).toBe(1);
    expect(icu?.lessons).toHaveLength(2);
  });
  it('filters by kind and by lesson title', () => {
    expect(filterChannels(channels, '', 'Specialty')).toHaveLength(10);
    expect(filterChannels(channels, '', 'With Quiz')).toHaveLength(10);
    expect(filterChannels(channels, 'DKA', 'All').length).toBeGreaterThanOrEqual(1);
  });
});
