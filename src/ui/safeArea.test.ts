/**
 * Safe-area geometry: zero insets must render exactly as before
 * (desktop web / non-notched), real insets only grow edge chrome.
 */
import {
  safeEdgePadding,
  safeEdgePaddings,
  sanitizeInset,
  sanitizeInsets,
  tabBarSafeLayout,
  ZERO_INSETS,
} from './safeArea';

describe('sanitizeInset(s)', () => {
  it('keeps positive finite insets, zeroes everything else', () => {
    expect(sanitizeInset(47)).toBe(47);
    expect(sanitizeInset(0)).toBe(0);
    expect(sanitizeInset(-12)).toBe(0);
    expect(sanitizeInset(Number.NaN)).toBe(0);
    expect(sanitizeInset(Number.POSITIVE_INFINITY)).toBe(0);
    expect(sanitizeInset(null)).toBe(0);
    expect(sanitizeInset(undefined)).toBe(0);
  });

  it('sanitizes a partial/garbage insets object', () => {
    expect(sanitizeInsets({ top: 59, bottom: -1 })).toEqual({
      top: 59,
      bottom: 0,
      left: 0,
      right: 0,
    });
    expect(sanitizeInsets(null)).toEqual(ZERO_INSETS);
    expect(sanitizeInsets(undefined)).toEqual(ZERO_INSETS);
  });
});

describe('safeEdgePadding', () => {
  it('is the design padding unchanged at zero inset', () => {
    expect(safeEdgePadding(16, 0)).toBe(16);
    expect(safeEdgePadding(16, undefined)).toBe(16);
  });

  it('adds the device inset on top of the design padding', () => {
    // iPhone Dynamic Island top inset over a 16dp header gutter.
    expect(safeEdgePadding(16, 59)).toBe(75);
    // Landscape notch side inset.
    expect(safeEdgePadding(16, 47)).toBe(63);
  });
});

describe('safeEdgePaddings', () => {
  it('keeps each edge base and grows only edges with insets', () => {
    expect(
      safeEdgePaddings(
        { top: 24, bottom: 24, left: 16, right: 16 },
        { top: 47, bottom: 34, left: 0, right: 0 },
      ),
    ).toEqual({ paddingTop: 71, paddingBottom: 58, paddingLeft: 16, paddingRight: 16 });
  });

  it('is identity at zero insets (no visual change on desktop web)', () => {
    expect(safeEdgePaddings({ top: 24, bottom: 24, left: 16, right: 16 }, ZERO_INSETS)).toEqual({
      paddingTop: 24,
      paddingBottom: 24,
      paddingLeft: 16,
      paddingRight: 16,
    });
  });
});

describe('tabBarSafeLayout', () => {
  it('matches the old bar exactly at zero insets', () => {
    expect(tabBarSafeLayout(68, 8, ZERO_INSETS)).toEqual({
      height: 68,
      paddingBottom: 0,
      paddingLeft: 8,
      paddingRight: 8,
    });
  });

  it('grows height by the home-indicator inset instead of squeezing rows', () => {
    const layout = tabBarSafeLayout(68, 2, { top: 59, bottom: 34, left: 0, right: 0 });
    expect(layout.height).toBe(102);
    expect(layout.paddingBottom).toBe(34);
    // Icon/label rows keep the full 68dp design height above the inset.
    expect(layout.height - layout.paddingBottom).toBe(68);
  });

  it('clears a landscape notch on the side it is on', () => {
    const layout = tabBarSafeLayout(68, 8, { top: 0, bottom: 21, left: 47, right: 47 });
    expect(layout.paddingLeft).toBe(55);
    expect(layout.paddingRight).toBe(55);
    expect(layout.height).toBe(89);
  });

  it('never shrinks below the design height on garbage insets', () => {
    expect(tabBarSafeLayout(72, 8, { bottom: Number.NaN }).height).toBe(72);
    expect(tabBarSafeLayout(72, 8, null).height).toBe(72);
  });
});
