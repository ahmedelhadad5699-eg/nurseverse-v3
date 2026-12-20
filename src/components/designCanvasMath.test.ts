import { canvasGeometry, hitSlopFor } from './designCanvasMath';
import { TOUCH } from '../theme';

describe('canvasGeometry', () => {
  it('effective scale accounts for the sidebar-crop zoom', () => {
    // 900px design, sidebar edge 231, 360pt phone: 360 / (900 - 231).
    const g = canvasGeometry({ viewportWidth: 360, designW: 900, designH: 1600, edge: 231 });
    expect(g.W).toBe(360);
    expect(g.scale).toBeCloseTo(360 / 669, 6);
    expect(g.zoom).toBeGreaterThan(1);
  });

  it('caps artwork width at 480pt on tablet/desktop', () => {
    const g = canvasGeometry({ viewportWidth: 1280, designW: 800, designH: 1600, edge: 230 });
    expect(g.W).toBe(480);
    expect(g.scale).toBeCloseTo(480 / 570, 6);
  });

  it('no shell registration means no crop or zoom', () => {
    const g = canvasGeometry({ viewportWidth: 360, designW: 800, designH: 1600 });
    expect(g.crop).toBe(0);
    expect(g.zoom).toBe(1);
    expect(g.scale).toBeCloseTo(360 / 800, 6);
  });

  it('degenerate inputs never produce infinite/negative geometry', () => {
    for (const args of [
      { viewportWidth: 0, designW: 800, designH: 1600, edge: 230 },
      { viewportWidth: 360, designW: 800, designH: 1600, edge: 800 },
      { viewportWidth: 360, designW: 800, designH: 1600, edge: 1200 },
      { viewportWidth: 360, designW: 0, designH: 0, edge: 230 },
      { viewportWidth: 360, designW: 800, designH: 100, edge: 230, cropTop: 90, cropBottom: 90 },
    ]) {
      const g = canvasGeometry(args);
      expect(Number.isFinite(g.zoom)).toBe(true);
      expect(g.zoom).toBeGreaterThanOrEqual(1);
      expect(g.visibleH).toBeGreaterThanOrEqual(0);
      expect(g.W).toBeGreaterThanOrEqual(1);
    }
  });
});

describe('hitSlopFor (guardrails §8: hit areas >= 44pt)', () => {
  it('expands a small artwork target to 44 rendered pt', () => {
    // Study Plan back/bell: 50x46 design px on the 900px design at 360pt
    // renders ~27x25pt; slop must bring both dimensions to TOUCH.min.
    const { scale } = canvasGeometry({
      viewportWidth: 360,
      designW: 900,
      designH: 1600,
      edge: 231,
    });
    const slop = hitSlopFor(50, 46, scale, TOUCH.min);
    expect(50 * scale + slop.left + slop.right).toBeCloseTo(TOUCH.min, 6);
    expect(46 * scale + slop.top + slop.bottom).toBeCloseTo(TOUCH.min, 6);
  });

  it('adds no slop when the target already meets the minimum', () => {
    const { scale } = canvasGeometry({
      viewportWidth: 390,
      designW: 800,
      designH: 1600,
      edge: 183,
    });
    expect(hitSlopFor(90, 90, scale, TOUCH.min)).toEqual({ top: 0, bottom: 0, left: 0, right: 0 });
  });

  it('bottom-tab targets meet 44pt even on a 320pt phone', () => {
    // AppShell tabs: 88x68 viewer px, coordScale 1.0554, edge 230/800.
    const { scale } = canvasGeometry({
      viewportWidth: 320,
      designW: 800,
      designH: 1600,
      edge: 230,
      coordScale: 1.0554,
    });
    const slop = hitSlopFor(88, 68, scale, TOUCH.min);
    expect(68 * scale + slop.top + slop.bottom).toBeGreaterThanOrEqual(TOUCH.min - 1e-9);
  });
});
