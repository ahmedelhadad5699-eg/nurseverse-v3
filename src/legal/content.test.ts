/** Phase 8 legal pages: EN first, AR underneath, honest scope. */
import { LEGAL_DOCS } from './content';

describe('legal docs', () => {
  it('has privacy, terms and data-deletion with bilingual sections', () => {
    for (const doc of Object.values(LEGAL_DOCS)) {
      expect(doc.titleEn.trim()).not.toBe('');
      expect(doc.titleAr.trim()).not.toBe('');
      expect(doc.sections.length).toBeGreaterThanOrEqual(4);
      for (const section of doc.sections) {
        expect(section.titleEn.trim()).not.toBe('');
        expect(section.titleAr.trim()).not.toBe('');
        expect(section.bodyEn.trim()).not.toBe('');
        expect(section.bodyAr.trim()).not.toBe('');
      }
    }
  });

  it('states the honesty boundaries', () => {
    const all = JSON.stringify(LEGAL_DOCS).toLowerCase();
    expect(all).toContain('no payments');
    expect(all).toContain('never guarantee');
    expect(all).toContain('not switched on yet');
    expect(all).toContain('redacted');
    expect(all).not.toContain('guaranteed job');
    expect(all).not.toContain('clinically approved');
  });
});
