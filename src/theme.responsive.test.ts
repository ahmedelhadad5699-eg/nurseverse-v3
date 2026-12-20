/**
 * Responsive shell geometry: 320dp phone -> ultrawide.
 * Pure helpers only; identity tokens are asserted in theme.phase9.test.ts.
 */
import {
  CONTENT_WIDTH,
  TOUCH,
  breakpointForWidth,
  columnSidePadding,
  columnsForWidth,
  contentWidthFor,
  drawerWidthForWidth,
  gutterForWidth,
  hubContentCapForWidth,
  tabBarLayoutForWidth,
} from './theme';

const WIDTHS = [320, 360, 390, 480, 768, 820, 1024, 1280, 1440, 2560, 3440];

describe('gutterForWidth / contentWidthFor', () => {
  it('shrinks the gutter below 360dp so a 320dp phone keeps content width', () => {
    expect(gutterForWidth(320)).toBe(12);
    expect(contentWidthFor(320)).toBe(296);
    expect(gutterForWidth(360)).toBe(16);
    expect(gutterForWidth(390)).toBe(16);
    expect(gutterForWidth(768)).toBe(24);
    expect(gutterForWidth(1024)).toBe(32);
    expect(gutterForWidth(3440)).toBe(32);
  });

  it('never returns negative or NaN content width, and caps on ultrawide', () => {
    for (const w of [...WIDTHS, 0, -10, Number.NaN, Number.POSITIVE_INFINITY]) {
      const cw = contentWidthFor(w);
      expect(Number.isFinite(cw)).toBe(true);
      expect(cw).toBeGreaterThanOrEqual(0);
      expect(cw).toBeLessThanOrEqual(CONTENT_WIDTH.standard);
    }
    expect(contentWidthFor(3440)).toBe(CONTENT_WIDTH.standard);
    expect(breakpointForWidth(Number.NaN)).toBe('compact');
    expect(columnsForWidth(Number.NaN)).toBe(1);
    expect(columnsForWidth(320)).toBe(1);
    expect(columnsForWidth(1440)).toBeGreaterThanOrEqual(3);
  });
});

describe('hubContentCapForWidth (desktop-width fix)', () => {
  it('keeps phone cap and widens tablet/desktop incl. ~980 desktop-mode', () => {
    expect(hubContentCapForWidth(390)).toBe(CONTENT_WIDTH.standard);
    expect(hubContentCapForWidth(767)).toBe(CONTENT_WIDTH.standard);
    expect(hubContentCapForWidth(768)).toBe(CONTENT_WIDTH.wide);
    expect(hubContentCapForWidth(980)).toBe(CONTENT_WIDTH.wide);
    expect(hubContentCapForWidth(1440)).toBe(CONTENT_WIDTH.wide);
    expect(hubContentCapForWidth(Number.NaN)).toBe(CONTENT_WIDTH.standard);
    // 980 viewport: content fills minus 24dp gutters, not a 760 column.
    expect(980 - columnSidePadding(980, hubContentCapForWidth(980)) * 2).toBe(932);
    // 390 phone unchanged.
    expect(columnSidePadding(390, hubContentCapForWidth(390))).toBe(16);
  });
});

describe('columnSidePadding', () => {
  it('is the gutter until the cap bites, then centres the column exactly', () => {
    expect(columnSidePadding(320)).toBe(12);
    expect(columnSidePadding(390)).toBe(16);
    expect(columnSidePadding(820)).toBe(24);
    for (const w of WIDTHS) {
      const pad = columnSidePadding(w);
      // Content column + both paddings never exceeds the viewport.
      expect(Math.min(w - pad * 2, CONTENT_WIDTH.standard) + pad * 2).toBeLessThanOrEqual(w);
      if (w > CONTENT_WIDTH.standard + 64) {
        expect(w - pad * 2).toBe(CONTENT_WIDTH.standard);
      }
    }
    expect(columnSidePadding(3440)).toBe((3440 - CONTENT_WIDTH.standard) / 2);
  });
});

describe('drawerWidthForWidth', () => {
  it('is 78% on phone, 320 tablet, 360 desktop, always leaving a scrim strip', () => {
    expect(drawerWidthForWidth(320)).toBe(250);
    expect(drawerWidthForWidth(390)).toBe(304);
    expect(drawerWidthForWidth(480)).toBe(320);
    expect(drawerWidthForWidth(768)).toBe(320);
    expect(drawerWidthForWidth(1024)).toBe(360);
    expect(drawerWidthForWidth(3440)).toBe(360);
    for (const w of WIDTHS) {
      expect(w - drawerWidthForWidth(w)).toBeGreaterThanOrEqual(56);
    }
    expect(drawerWidthForWidth(0)).toBe(0);
    expect(drawerWidthForWidth(Number.NaN)).toBe(0);
  });
});

describe('tabBarLayoutForWidth', () => {
  it('fits the active pill inside its item on a 320dp phone (6 tabs)', () => {
    const bar = tabBarLayoutForWidth(320, 1, 6);
    expect(bar.iconPillWidth).toBeLessThanOrEqual(Math.floor(320 / 6) - 8);
    // Full "Flashcards" fits: 10 glyphs at 10px bold (~0.505em avg)
    // + 9 gaps of -0.4 tracking ≈ 47px inside the ~49px label box.
    expect(bar.labelSize).toBe(10);
    expect(bar.labelLetterSpacing).toBe(-0.4);
    expect(10 * bar.labelSize * 0.505 + 9 * bar.labelLetterSpacing).toBeLessThanOrEqual(49);
    // 280dp foldable cover / 125% zoom: one more step down, still full word.
    const fold = tabBarLayoutForWidth(280, 1, 6);
    expect(fold.labelSize).toBe(9);
    expect(10 * fold.labelSize * 0.505 + 9 * fold.labelLetterSpacing).toBeLessThanOrEqual(
      280 / 6 - 4,
    );
    expect(bar.isFloatingColumn).toBe(false);
    expect(bar.itemMinHeight).toBeGreaterThanOrEqual(TOUCH.min);
  });

  it('keeps the familiar phone bar at 390dp and grows on desktop', () => {
    const phone = tabBarLayoutForWidth(390, 1, 6);
    expect(phone.iconPillWidth).toBe(52);
    // 11 (not 11.5): measured "Flashcards" at 61px in a 58px item.
    expect(phone.labelSize).toBe(11);
    expect(phone.labelLetterSpacing).toBe(-0.3);
    expect(phone.minHeight).toBe(68);
    const desktop = tabBarLayoutForWidth(1440, 1, 6);
    expect(desktop.iconPillWidth).toBe(56);
    expect(desktop.labelSize).toBe(12.5);
    expect(desktop.minHeight).toBe(72);
    expect(desktop.isFloatingColumn).toBe(true);
    expect(desktop.maxWidth).toBe(CONTENT_WIDTH.standard);
    expect(tabBarLayoutForWidth(3440, 1, 6).maxWidth).toBe(CONTENT_WIDTH.standard);
  });

  it('grows taller and shrinks the label base as system font scale rises', () => {
    const normal = tabBarLayoutForWidth(320, 1, 6);
    const large = tabBarLayoutForWidth(320, 2, 6);
    expect(large.minHeight).toBeGreaterThan(normal.minHeight);
    expect(large.itemMinHeight).toBeGreaterThan(normal.itemMinHeight);
    expect(large.labelSize).toBeLessThan(normal.labelSize);
    // Degenerate inputs still produce a usable bar.
    const fallback = tabBarLayoutForWidth(Number.NaN, Number.NaN, 0);
    expect(fallback.minHeight).toBeGreaterThanOrEqual(68);
    expect(fallback.iconPillWidth).toBeGreaterThanOrEqual(32);
  });
});
