/**
 * Safe-area geometry (notch / Dynamic Island / home indicator / Android
 * gesture bar, iOS PWA with viewport-fit=cover).
 *
 * One rule everywhere: chrome that touches a physical screen edge keeps
 * its existing design padding and adds the device inset on that edge, so
 * a zero inset (desktop web, most Android) renders pixel-identical to
 * before, and a notched phone pushes only the chrome clear of the
 * hardware — backgrounds still bleed edge to edge (identity navy).
 *
 * Pure functions only; components read insets via useSafeAreaInsets()
 * from the root SafeAreaProvider in App.tsx.
 */

export interface SafeInsets {
  top: number;
  bottom: number;
  left: number;
  right: number;
}

export const ZERO_INSETS: SafeInsets = { top: 0, bottom: 0, left: 0, right: 0 };

/** Insets come from the OS/CSS env(); never trust them blindly. */
export function sanitizeInset(value: number | null | undefined): number {
  return typeof value === 'number' && Number.isFinite(value) && value > 0 ? value : 0;
}

export function sanitizeInsets(insets: Partial<SafeInsets> | null | undefined): SafeInsets {
  return {
    top: sanitizeInset(insets?.top),
    bottom: sanitizeInset(insets?.bottom),
    left: sanitizeInset(insets?.left),
    right: sanitizeInset(insets?.right),
  };
}

/** Design padding for one edge, grown by that edge's device inset. */
export function safeEdgePadding(base: number, inset: number | null | undefined): number {
  const safeBase = typeof base === 'number' && Number.isFinite(base) && base > 0 ? base : 0;
  return safeBase + sanitizeInset(inset);
}

export interface SafeEdgePaddings {
  paddingTop: number;
  paddingBottom: number;
  paddingLeft: number;
  paddingRight: number;
}

/**
 * Paddings for a container whose four edges can all touch hardware
 * (boot/auth screens, drawer). Each edge keeps its own design base.
 */
export function safeEdgePaddings(
  base: { top: number; bottom: number; left: number; right: number },
  insets: Partial<SafeInsets> | null | undefined,
): SafeEdgePaddings {
  const safe = sanitizeInsets(insets);
  return {
    paddingTop: safeEdgePadding(base.top, safe.top),
    paddingBottom: safeEdgePadding(base.bottom, safe.bottom),
    paddingLeft: safeEdgePadding(base.left, safe.left),
    paddingRight: safeEdgePadding(base.right, safe.right),
  };
}

export interface TabBarSafeLayout {
  /** Total bar height: design height + home-indicator clearance. */
  height: number;
  paddingBottom: number;
  paddingLeft: number;
  paddingRight: number;
}

/**
 * Bottom tab bar geometry with insets. Our tabBarStyle is applied last
 * by @react-navigation/bottom-tabs, overriding the library's own
 * inset padding — so the style itself must carry the full bottom inset
 * (labels clear the home indicator) and the side insets (landscape
 * notch), and the height must grow by the bottom inset instead of
 * squeezing the icon/label rows into the design height.
 */
export function tabBarSafeLayout(
  designHeight: number,
  basePaddingHorizontal: number,
  insets: Partial<SafeInsets> | null | undefined,
): TabBarSafeLayout {
  const safe = sanitizeInsets(insets);
  const height = safeEdgePadding(designHeight, safe.bottom);
  return {
    height,
    paddingBottom: safe.bottom,
    paddingLeft: safeEdgePadding(basePaddingHorizontal, safe.left),
    paddingRight: safeEdgePadding(basePaddingHorizontal, safe.right),
  };
}
