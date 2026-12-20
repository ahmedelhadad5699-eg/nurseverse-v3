/**
 * Pure geometry for DesignCanvas (kept RN-free so it is unit-testable).
 *
 * A design image (designW x designH design px) is scaled to the phone
 * width (capped at 480pt so artwork screens stay a centred phone column
 * on tablet/desktop), the baked-in sidebar is cropped, and the remainder
 * is zoomed to fill the width. The *effective* scale — rendered pt per
 * design px — is therefore W / (designW - edge), NOT W / designW.
 * Touch targets must be judged against the effective scale: a 50x46
 * design-px artwork button on a 900px design renders at only ~27x25pt
 * on a 360pt phone, well under the 44pt minimum (guardrails §8).
 */

export const CANVAS_MAX_WIDTH = 480;

export interface CanvasGeometry {
  /** Rendered canvas width in pt (viewport capped, never degenerate). */
  W: number;
  /** Pre-zoom scale: pt per design px before the sidebar-crop zoom. */
  k: number;
  /** Sidebar crop in pt (pre-zoom coordinate space). */
  crop: number;
  /** Zoom that makes the cropped remainder fill W. Always finite, >= 1. */
  zoom: number;
  /** Effective scale: rendered pt per design px (k * coordScale * zoom). */
  scale: number;
  /** Full artwork height in pt, pre-zoom. */
  pageH: number;
  cutTop: number;
  cutBottom: number;
  /** Visible container height in pt; never negative. */
  visibleH: number;
}

export function canvasGeometry(args: {
  viewportWidth: number;
  designW: number;
  designH: number;
  coordScale?: number;
  edge?: number;
  cropTop?: number;
  cropBottom?: number;
}): CanvasGeometry {
  const coordScale = args.coordScale && args.coordScale > 0 ? args.coordScale : 1;
  const designW = args.designW > 0 ? args.designW : CANVAS_MAX_WIDTH;
  const designH = args.designH > 0 ? args.designH : designW;
  const W = Math.max(1, Math.min(args.viewportWidth || 0, CANVAS_MAX_WIDTH));
  const k = W / designW;
  // An edge at/past the design width would make zoom infinite/negative;
  // treat it as "no sidebar to crop" instead of breaking the screen.
  const edge = args.edge && args.edge > 0 && args.edge < designW ? args.edge : 0;
  const crop = edge * k;
  const zoom = edge ? W / (W - crop) : 1;
  const pageH = designH * k;
  const cutTop = Math.max(0, (args.cropTop ?? 0) * k);
  const cutBottom = Math.max(0, (args.cropBottom ?? 0) * k);
  return {
    W,
    k,
    crop,
    zoom,
    scale: k * coordScale * zoom,
    pageH,
    cutTop,
    cutBottom,
    visibleH: Math.max(0, (pageH - cutTop - cutBottom) * zoom),
  };
}

/**
 * hitSlop (pt, per side) that expands a design-px target of w x h to at
 * least `minPt` rendered pt in each dimension at the given effective
 * scale. Zero when the target already meets the minimum.
 */
export function hitSlopFor(
  w: number,
  h: number,
  scale: number,
  minPt: number,
): { top: number; bottom: number; left: number; right: number } {
  const s = scale > 0 ? scale : 1;
  const padX = Math.max(0, (minPt - w * s) / 2);
  const padY = Math.max(0, (minPt - h * s) / 2);
  return { top: padY, bottom: padY, left: padX, right: padX };
}
