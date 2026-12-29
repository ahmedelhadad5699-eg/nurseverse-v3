import { StyleSheet, useWindowDimensions } from 'react-native';
import type { TextStyle, ViewStyle } from 'react-native';

/**
 * NurseVerse V3 design tokens.
 * Owner identity (Ahmed, 2026-12-29): the logo screenshot IS the
 * visual identity of the whole platform \u2014 deep navy #04101F,
 * logo cyan #00E5FF, white #FFFFFF, muted blue-grey text \u2014 and
 * that one logo (src/ui/brandLogo.ts) is the unified mark in every
 * place in the platform. No neon lights / no cyan glow shadows.
 */
export const COLORS = {
  background: '#04101F',
  surface: '#0A1B2E',
  surface2: '#0E2438',
  surface3: '#123049',
  cyan: '#00E5FF',
  cyanDim: 'rgba(0, 229, 255, 0.12)',
  cyanSoft: '#00E5FF',
  text: '#E8F4FF',
  muted: '#8FB0CC', // Phase 9: unified with UI.muted; AA on every navy surface
  mutedDark: '#8FB0CC', // Phase 8: AA on every surface incl. surface3 (5.92:1); was #7398BA (4.49:1 on surface3)
  border: 'rgba(0, 229, 255, 0.25)',
  // Interactive outlines (chips, outline buttons, inputs) need a stronger
  // identity-cyan edge than decorative card borders so the control boundary
  // stays identifiable on every navy surface (WCAG non-text contrast).
  borderInteractive: 'rgba(0, 229, 255, 0.45)',
  borderSoft: 'rgba(127, 168, 201, 0.22)',
  success: '#22C55E',
  successDim: 'rgba(34, 197, 94, 0.15)',
  warning: '#FFB020',
  warningDim: 'rgba(255, 176, 32, 0.14)',
  danger: '#FF4D6D',
  dangerDim: 'rgba(255, 77, 109, 0.15)',
  white: '#FFFFFF',
  // Phase 9 identity/artwork tokens. These name the values that were
  // previously repeated as literals across artwork screens; the locked
  // brand pair remains background #04101F + cyan #00E5FF above.
  onCyan: '#032030',
  textSoft: '#E8F4FF',
  textOnArtwork: '#E8F4FF',
  glassFaint: 'rgba(255,255,255,0.03)',
  glass1: 'rgba(255,255,255,0.04)',
  glass2: 'rgba(255,255,255,0.07)',
  glass3: 'rgba(255,255,255,0.12)',
  glassStrong: 'rgba(255,255,255,0.18)',
  track: 'rgba(255,255,255,0.10)',
  dividerGlass: 'rgba(255,255,255,0.06)',
  borderGlass: 'rgba(0, 229, 255, 0.25)',
  borderArtwork: 'rgba(0, 229, 255, 0.25)',
  surfaceArtwork: 'rgba(10,27,46,0.60)',
  warningBorder: 'rgba(255,176,32,0.50)',
  successBright: '#22C55E',
  dangerText: '#FF8A8A',
  // Filled destructive controls/badges: white text on this red is 5.67:1
  // (WCAG AA); white on COLORS.danger was only 3.21:1.
  dangerButton: '#C81E3A',
  badgeDanger: '#C81E3A',
  streak: '#FFB020',
} as const;

/** Shell chrome (drawer, header bar) shared by every art screen. */
export const SHELL = {
  headerHeight: 52,
  headerBg: '#04101F',
  headerBorder: 'rgba(0,229,255,0.30)',
  drawerBg: '#04101F',
  drawerBorder: 'rgba(0,229,255,0.45)',
  drawerDivider: 'rgba(0,229,255,0.25)',
  scrim: 'rgba(0,0,0,0.55)',
  accent: '#00E5FF',
  accentSoft: 'rgba(0,229,255,0.12)',
  text: '#E8F4FF',
  muted: '#8FB0CC',
  badge: '#1565E8',
  logout: '#FF8A8A',
} as const;

/** Category accents are subordinate to the locked navy/cyan identity. */
export const CATEGORY = {
  violet: '#3B7BFF',
  blue: '#3B7BFF',
  indigo: '#5A50D2',
  badgeBlue: '#1565E8',
} as const;

/** Third-party brand marks keep their exact published colors. */
export const BRAND = {
  google: '#EA4335',
  facebook: '#1877F2',
} as const;

/** Decorative illustration palette (scenes); never UI text/surfaces. */
export const ART = {
  skylineDeep: '#04101F',
  skyline: '#0A1B2E',
  skylineLight: '#123049',
  skylineMid: '#0E2438',
  windowGold: '#FFB020',
  skin: '#FFD7B5',
} as const;

export const GRADIENTS = {
  screen: ['#071B33', '#04101F', '#030B15'],
  cta: ['#00FBFC', '#00C8F0'],
  // Hero stops deepened toward the locked navy (2026-12-10 contrast audit,
  // docs/DESIGN-HERO-CONTRAST-2026-12-10.md): the old lightest stop
  // #0B6E99 gave identity-cyan small text only 3.69:1 and muted 2.50:1.
  // #095A7E keeps the teal-blue hero read while cyan reaches 4.92:1 and
  // textSoft 6.04:1 (WCAG AA for small text); the navy end stop is
  // unchanged. Muted/mutedDark still fail on the lightest stop (3.33:1) —
  // never use them on a hero; use TYPE.heroSmall / TYPE.heroArabic.
  hero: ['#095A7E', '#093A68', '#0B2150'],
  ring: ['#00E5FF', '#3B7BFF'],
} as const;

/** Parametric identity-cyan alpha for borders/washes without new hex values. */
export const cyanAlpha = (alpha: number) => `rgba(0,229,255,${alpha})`;
/** Parametric white alpha for glass layers without new literal families. */
export const whiteAlpha = (alpha: number) => `rgba(255,255,255,${alpha})`;
/** Parametric black alpha for artwork shadows/scrims. */
export const blackAlpha = (alpha: number) => `rgba(0,0,0,${alpha})`;
/**
 * Alpha wash of any hex token (e.g. a category/status tint) without
 * string-concatenating a hex alpha suffix (`tint + '26'`), which breaks
 * silently if the token ever stops being a 6-digit hex. Non-hex colors
 * pass through unchanged.
 */
export function withAlpha(color: string, alpha: number): string {
  const m = /^#([0-9A-Fa-f]{6}|[0-9A-Fa-f]{3})$/.exec(color.trim());
  if (!m) return color;
  const hex =
    m[1].length === 3
      ? m[1]
          .split('')
          .map((c) => c + c)
          .join('')
      : m[1];
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16));
  return `rgba(${r},${g},${b},${Math.max(0, Math.min(1, alpha))})`;
}

export const SPACING = {
  none: 0,
  xxs: 2,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
  huge: 40,
  giant: 48,
} as const;

export const RADIUS = {
  xs: 6,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  /** Canonical card rounding used across the reference screens. */
  card: 22,
  hero: 26,
  pill: 999,
} as const;

export const FONT_SIZE = {
  xs: 11,
  sm: 13,
  // Owner revert 2026-12-27 («رجع واجهه المنصة زى الاول خالص»): back to
  // the approved pre-global-measures values md 15 / xxl 28.
  md: 15,
  lg: 18,
  xl: 22,
  xxl: 28,
  display: 34,
} as const;

/**
 * --- Design-system elevation (owner directive 2026-12-06, guardrails §13) ---
 * Additive only: every pre-existing token above keeps its exact value and the
 * locked identity pair (background #04101F / cyan #00E5FF) is unchanged.
 * Screens should prefer TYPE / ELEVATION / BREAKPOINTS / useResponsive()
 * over ad-hoc font sizes, shadows and width checks so the whole platform
 * stays one visual language on phone, tablet and desktop web.
 */
export const LINE_HEIGHT = {
  tight: 1.15,
  snug: 1.3,
  body: 1.5,
  relaxed: 1.65,
} as const;

export const FONT_WEIGHT = {
  regular: '400',
  medium: '500',
  semibold: '600',
  bold: '700',
  extrabold: '800',
} as const;

export const LETTER_SPACING = {
  tight: -0.4,
  normal: 0,
  wide: 0.4,
  eyebrow: 2.2,
} as const;

/** Typography presets (platform sans only — a bundled font is an identity change). */
export const TYPE = {
  display: {
    color: COLORS.text,
    fontSize: FONT_SIZE.display,
    lineHeight: 40,
    fontWeight: FONT_WEIGHT.extrabold,
    letterSpacing: LETTER_SPACING.tight,
  },
  h1: {
    color: COLORS.text,
    fontSize: FONT_SIZE.xxl,
    lineHeight: 40,
    fontWeight: FONT_WEIGHT.extrabold,
    letterSpacing: LETTER_SPACING.tight,
  },
  h2: {
    color: COLORS.text,
    fontSize: FONT_SIZE.xl,
    lineHeight: 28,
    fontWeight: FONT_WEIGHT.extrabold,
  },
  h3: { color: COLORS.text, fontSize: FONT_SIZE.lg, lineHeight: 24, fontWeight: FONT_WEIGHT.bold },
  title: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    lineHeight: 24,
    fontWeight: FONT_WEIGHT.bold,
  },
  body: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    lineHeight: 24,
    fontWeight: FONT_WEIGHT.regular,
  },
  bodySmall: {
    color: COLORS.textSoft,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    fontWeight: FONT_WEIGHT.regular,
  },
  muted: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    fontWeight: FONT_WEIGHT.regular,
  },
  caption: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.xs,
    lineHeight: 16,
    fontWeight: FONT_WEIGHT.semibold,
  },
  eyebrow: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.xs,
    lineHeight: 16,
    fontWeight: FONT_WEIGHT.extrabold,
    letterSpacing: LETTER_SPACING.eyebrow,
    textTransform: 'uppercase',
  },
  arabic: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 22,
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  /** Compact interactive label (pills, tab/action labels): one rhythm everywhere. */
  label: {
    color: COLORS.text,
    fontSize: FONT_SIZE.sm,
    lineHeight: 18,
    fontWeight: FONT_WEIGHT.bold,
  },
  /**
   * Hero-gradient presets (2026-12-10): the only small-text colors allowed
   * on GRADIENTS.hero. Every preset is AA (>=4.5:1) on the lightest stop;
   * COLORS.muted/mutedDark are not (3.33:1) and must not sit on a hero.
   * Line heights follow the scale above (title 28 / body 23 / small 20 /
   * Arabic 22) instead of per-screen 18/19/25/30 variants.
   */
  heroEyebrow: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.xs,
    lineHeight: 16,
    fontWeight: FONT_WEIGHT.extrabold,
    letterSpacing: LETTER_SPACING.wide,
    textTransform: 'uppercase',
  },
  heroTitle: {
    color: COLORS.white,
    fontSize: FONT_SIZE.xl,
    lineHeight: 28,
    fontWeight: FONT_WEIGHT.extrabold,
    letterSpacing: LETTER_SPACING.tight,
  },
  heroBody: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    lineHeight: 24,
    fontWeight: FONT_WEIGHT.regular,
  },
  heroSmall: {
    color: COLORS.textSoft,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    fontWeight: FONT_WEIGHT.regular,
  },
  heroArabic: {
    color: COLORS.textSoft,
    fontSize: FONT_SIZE.sm,
    lineHeight: 22,
    textAlign: 'right',
    writingDirection: 'rtl',
  },
} as const satisfies Record<string, TextStyle>;

/** Depth: soft navy drop only \u2014 no neon glow (Ahmed, 2026-12-29). */
export const ELEVATION = {
  flat: {
    shadowColor: COLORS.background,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0,
  },
  card: {
    shadowColor: COLORS.background,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 14,
    elevation: 3,
  },
  raised: {
    shadowColor: COLORS.background,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.45,
    shadowRadius: 22,
    elevation: 6,
  },
  glow: {
    shadowColor: COLORS.background,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.28,
    shadowRadius: 18,
    elevation: 6,
  },
  cta: {
    shadowColor: COLORS.background,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.32,
    shadowRadius: 16,
    elevation: 6,
  },
} as const satisfies Record<string, ViewStyle>;

/** Semantic state triplets; status is always paired with a label/icon (§8). */
export const STATUS = {
  info: { fg: COLORS.cyan, bg: COLORS.cyanDim, border: cyanAlpha(0.45) },
  success: { fg: COLORS.successBright, bg: COLORS.successDim, border: COLORS.success },
  warning: { fg: COLORS.warning, bg: COLORS.warningDim, border: COLORS.warningBorder },
  danger: { fg: COLORS.dangerText, bg: COLORS.dangerDim, border: COLORS.danger },
  neutral: { fg: COLORS.muted, bg: COLORS.glass1, border: COLORS.borderSoft },
} as const;

/** Minimum interactive sizes (guardrails §8: hit areas >= 44pt). */
export const TOUCH = { min: 44, comfortable: 48, cta: 54, input: 54 } as const;

/**
 * Keyboard/switch focus ring (web + TV): locked identity cyan, 2dp so it
 * survives over artwork. Always reserve the width (transparent when
 * unfocused) so focus never shifts layout by a pixel.
 */
export const FOCUS = { borderWidth: 2, borderColor: COLORS.cyan } as const;
export function focusBorder(focused: boolean): ViewStyle {
  return {
    borderWidth: FOCUS.borderWidth,
    borderColor: focused ? FOCUS.borderColor : 'transparent',
  };
}

/** Micro-interaction tokens; motion is decorative and never blocks content. */
export const MOTION = {
  duration: { instant: 90, fast: 160, base: 240, slow: 380 },
  pressScale: 0.985,
  pressScaleSmall: 0.96,
  pressOpacity: 0.88,
  disabledOpacity: 0.45,
} as const;

/** Press feedback for Pressable style functions, shared by kit/components. */
export function pressFeedback(
  pressed: boolean,
  opts?: { disabled?: boolean; small?: boolean },
): ViewStyle {
  if (opts?.disabled) return { opacity: MOTION.disabledOpacity };
  if (!pressed) return {};
  return {
    opacity: MOTION.pressOpacity,
    transform: [{ scale: opts?.small ? MOTION.pressScaleSmall : MOTION.pressScale }],
  };
}

/** Responsive breakpoints (dp/pt). Phone-first; content caps keep desktop readable. */
export const BREAKPOINTS = {
  compact: 0,
  phone: 480,
  tablet: 768,
  desktop: 1024,
  wide: 1280,
} as const;
export type Breakpoint = keyof typeof BREAKPOINTS;

export const CONTENT_WIDTH = {
  narrow: 560,
  reading: 720,
  focus: 760,
  standard: 960,
  wide: 1200,
} as const;

/**
 * Hub/list content cap: phone keeps the standard cap (never binding
 * below 768 anyway), tablet and desktop — including a phone browser
 * in desktop mode reporting ~980 CSS px — widen to CONTENT_WIDTH.wide
 * so content fills the viewport minus gutters instead of sitting in a
 * centred 760/960 column. Reading screens keep their own narrower cap.
 */
export function hubContentCapForWidth(width: number): number {
  const w = Number.isFinite(width) && width > 0 ? width : 0;
  return w >= BREAKPOINTS.tablet ? CONTENT_WIDTH.wide : CONTENT_WIDTH.standard;
}

export function breakpointForWidth(width: number): Breakpoint {
  width = Number.isFinite(width) && width > 0 ? width : 0;
  if (width >= BREAKPOINTS.wide) return 'wide';
  if (width >= BREAKPOINTS.desktop) return 'desktop';
  if (width >= BREAKPOINTS.tablet) return 'tablet';
  if (width >= BREAKPOINTS.phone) return 'phone';
  return 'compact';
}

/** Narrowest phone we lay out for (320dp); below this gutters shrink first. */
export const NARROW_WIDTH = 360;

/**
 * Caps for `maxFontSizeMultiplier` on fixed chrome (tab/drawer/header
 * labels, titles). Body copy stays uncapped and scrolls; chrome caps keep
 * a 320dp phone with large system text from clipping its own navigation.
 */
export const FONT_SCALE_CAP = { chrome: 1.3, title: 1.5, subtitle: 1.6 } as const;

/** Finite, non-negative viewport width; degenerate inputs lay out as 0. */
function safeWidth(width: number): number {
  return Number.isFinite(width) && width > 0 ? width : 0;
}

/**
 * Page gutter that breathes on larger screens instead of stretching cards.
 * Sub-360dp phones trade 4dp of gutter per side for content width
 * (320dp: 296dp usable instead of 288dp); 360dp+ phones are unchanged.
 */
export function gutterForWidth(width: number): number {
  const w = safeWidth(width);
  if (w >= BREAKPOINTS.desktop) return SPACING.xxxl;
  if (w >= BREAKPOINTS.tablet) return SPACING.xxl;
  if (w > 0 && w < NARROW_WIDTH) return SPACING.md;
  return SPACING.lg;
}

/** Usable content width for a viewport, capped so lines/cards stay scannable. */
export function contentWidthFor(width: number, max: number = CONTENT_WIDTH.standard): number {
  const w = safeWidth(width);
  const cap = Number.isFinite(max) && max > 0 ? max : CONTENT_WIDTH.standard;
  return Math.max(0, Math.min(w - gutterForWidth(w) * 2, cap));
}

/**
 * Side padding that centres a capped column: the gutter on phone, growing
 * past the cap on tablet/desktop/ultrawide so content never exceeds
 * `maxWidth` and never touches the viewport edge. Shells apply this as
 * padding (not a maxWidth + inner padding, which misaligns header vs body).
 */
export function columnSidePadding(
  width: number,
  maxWidth: number = CONTENT_WIDTH.standard,
): number {
  const w = safeWidth(width);
  const cap = Number.isFinite(maxWidth) && maxWidth > 0 ? maxWidth : CONTENT_WIDTH.standard;
  return Math.max(gutterForWidth(w), (w - cap) / 2);
}

/**
 * Drawer width: 78% (max 320) on phone per guardrails §4, a fixed 320 on
 * tablet and 360 on desktop so the menu reads as the reference sidebar
 * instead of a phone drawer lost on a wide window. Always leaves a
 * >=56dp scrim strip to tap-close, even below 320dp.
 */
export function drawerWidthForWidth(width: number): number {
  const w = safeWidth(width);
  const preferred =
    w >= BREAKPOINTS.desktop ? 360 : w >= BREAKPOINTS.tablet ? 320 : Math.min(w * 0.78, 320);
  return Math.round(Math.max(0, Math.min(preferred, w - 56)));
}

export interface TabBarLayout {
  /** Bar column cap; centred when the viewport is wider (ultrawide). */
  maxWidth: number;
  /** True when the bar is narrower than the viewport (rounded top corners). */
  isFloatingColumn: boolean;
  minHeight: number;
  itemMinHeight: number;
  iconPillWidth: number;
  iconPillHeight: number;
  iconSize: number;
  labelSize: number;
  labelLineHeight: number;
  labelLetterSpacing: number;
  paddingHorizontal: number;
}

/**
 * Bottom tab bar geometry for `tabCount` tabs. The old fixed 52dp active
 * pill left ~1dp total margin per item on a 320dp phone (320/6 = 53.3dp),
 * so the pill and "Flashcards" label clipped; pill/label now shrink on
 * narrow phones, grow on desktop, and the bar gets taller (never wider
 * than the viewport) as system font scale rises. Labels always show (§4).
 */
export function tabBarLayoutForWidth(width: number, fontScale = 1, tabCount = 6): TabBarLayout {
  const w = safeWidth(width) || NARROW_WIDTH;
  const tabs = Math.max(1, Math.floor(tabCount) || 1);
  const scale = Number.isFinite(fontScale) && fontScale > 0 ? fontScale : 1;
  const itemWidth = Math.min(w, CONTENT_WIDTH.standard) / tabs;
  const narrow = w < NARROW_WIDTH;
  const desktop = w >= BREAKPOINTS.desktop;
  const pillCap = desktop ? 56 : narrow ? 44 : 52;
  // Pill always leaves >=4dp clearance per side inside its item.
  const iconPillWidth = Math.max(32, Math.min(pillCap, Math.floor(itemWidth) - 8));
  // Measured in the built web app: the longest label ("Flashcards",
  // 10 glyphs) clipped at BOTH 320dp (53px text in a 49px item) and
  // 390dp (61px in 58px) at the old 10.5/11.5 sizes. Size + tracking
  // now step down until the full word fits its item; the label is
  // never abbreviated or ellipsised (guardrails §4: labels always show).
  const baseLabel = desktop ? 12.5 : w < 300 ? 9 : narrow ? 10 : w < BREAKPOINTS.phone ? 11 : 11.5;
  // Grow slower than the system scale so huge text truncates gracefully
  // inside its item instead of pushing neighbours off-screen.
  const labelSize = Math.round((baseLabel / Math.sqrt(Math.min(scale, 2))) * 2) / 2;
  const extraHeight = scale > 1.3 ? 12 : scale > 1.1 ? 6 : 0;
  return {
    maxWidth: CONTENT_WIDTH.standard,
    isFloatingColumn: w > CONTENT_WIDTH.standard,
    minHeight: (desktop ? 72 : 68) + extraHeight,
    itemMinHeight: Math.max(TOUCH.min, 56 + extraHeight),
    iconPillWidth,
    iconPillHeight: narrow ? 30 : 32,
    iconSize: narrow ? 19 : 20,
    labelSize,
    labelLineHeight: Math.ceil(labelSize * 1.25),
    labelLetterSpacing: w < 300 ? -0.5 : narrow ? -0.4 : w < BREAKPOINTS.phone ? -0.3 : 0,
    paddingHorizontal: narrow ? 2 : SPACING.sm,
  };
}

/** Column count for card grids: 1 phone, 2 tablet, 3-4 desktop (min item ~260). */
export function columnsForWidth(width: number, minItemWidth = 260, maxColumns = 4): number {
  const usable = contentWidthFor(width, CONTENT_WIDTH.wide);
  const minItem = Number.isFinite(minItemWidth) && minItemWidth > 0 ? minItemWidth : 260;
  const cap = Number.isFinite(maxColumns) && maxColumns > 0 ? Math.floor(maxColumns) : 4;
  return Math.max(1, Math.min(cap, Math.floor((usable + SPACING.lg) / (minItem + SPACING.lg))));
}

/** Pick a value by breakpoint, falling back to the nearest smaller defined one. */
export function responsiveValue<T>(
  width: number,
  values: { base: T } & Partial<Record<Exclude<Breakpoint, 'compact'>, T>>,
): T {
  const order: Breakpoint[] = ['wide', 'desktop', 'tablet', 'phone'];
  for (const bp of order) {
    if (width >= BREAKPOINTS[bp]) {
      const v = values[bp as Exclude<Breakpoint, 'compact'>];
      if (v !== undefined) return v;
    }
  }
  return values.base;
}

/**
 * One hook screens can adopt incrementally for responsive layout:
 * const { width, breakpoint, isTabletUp, gutter, contentWidth, columns } = useResponsive();
 */
export function useResponsive(maxContentWidth: number = CONTENT_WIDTH.standard) {
  const { width, height, fontScale } = useWindowDimensions();
  const breakpoint = breakpointForWidth(width);
  return {
    width,
    height,
    fontScale,
    breakpoint,
    isCompact: width < BREAKPOINTS.phone,
    /** Sub-360dp phone: shrink gutters/pills before anything clips. */
    isNarrow: width < NARROW_WIDTH,
    isPhone: width < BREAKPOINTS.tablet,
    isTabletUp: width >= BREAKPOINTS.tablet,
    isDesktopUp: width >= BREAKPOINTS.desktop,
    isWide: width >= BREAKPOINTS.wide,
    isLandscape: width > height,
    gutter: gutterForWidth(width),
    contentWidth: contentWidthFor(width, maxContentWidth),
    columns: columnsForWidth(width),
  };
}

/** Shared styles used across screens and components. */
export const sharedStyles = StyleSheet.create({
  screenContainer: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  screenContent: {
    paddingHorizontal: SPACING.xl,
    paddingBottom: SPACING.xxxl,
  },
  card: {
    backgroundColor: COLORS.glass2,
    borderWidth: 1,
    borderColor: COLORS.borderGlass,
    borderTopColor: cyanAlpha(0.32),
    borderRadius: RADIUS.card,
    padding: SPACING.lg,
    ...ELEVATION.card,
  },
  cardRaised: {
    backgroundColor: COLORS.surface2,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.card,
    padding: SPACING.lg,
    ...ELEVATION.raised,
  },
  cardGlow: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: cyanAlpha(0.5),
    borderRadius: RADIUS.card,
    padding: SPACING.lg,
    ...ELEVATION.glow,
  },
  cardFlat: {
    backgroundColor: COLORS.glass1,
    borderWidth: 1,
    borderColor: COLORS.borderSoft,
    borderRadius: RADIUS.card,
    padding: SPACING.lg,
  },
  /** Centered, capped column for tablet/desktop; full-bleed on phone. */
  contentColumn: {
    width: '100%',
    // minWidth 0 lets the column shrink inside a flex row instead of
    // forcing horizontal overflow on narrow phones.
    minWidth: 0,
    maxWidth: CONTENT_WIDTH.standard,
    alignSelf: 'center',
  },
  contentNarrow: {
    width: '100%',
    minWidth: 0,
    maxWidth: CONTENT_WIDTH.narrow,
    alignSelf: 'center',
  },
  eyebrow: { ...TYPE.eyebrow },
  caption: { ...TYPE.caption },
  mutedText: { ...TYPE.muted },
  skeleton: {
    backgroundColor: COLORS.glass2,
    borderWidth: 1,
    borderColor: COLORS.borderSoft,
    borderRadius: RADIUS.md,
    minHeight: 16,
  },
  errorText: {
    color: COLORS.dangerText,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    fontWeight: '600',
  },
  successText: {
    color: COLORS.successBright,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    fontWeight: '600',
  },
  sectionTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZE.lg,
    lineHeight: 24,
    fontWeight: '800',
    letterSpacing: -0.2,
    marginBottom: SPACING.sm,
  },
  sectionSubtitle: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
  },
  chip: {
    minHeight: TOUCH.min,
    justifyContent: 'center',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: RADIUS.pill,
    borderWidth: 1,
    borderColor: COLORS.borderInteractive,
    backgroundColor: COLORS.surface,
  },
  chipActive: {
    backgroundColor: COLORS.cyan,
    borderColor: COLORS.cyan,
    ...ELEVATION.cta,
  },
  chipText: {
    color: COLORS.text,
    fontSize: FONT_SIZE.sm,
    fontWeight: '600',
  },
  chipTextActive: {
    color: COLORS.background,
  },
  primaryButton: {
    minHeight: TOUCH.cta,
    backgroundColor: COLORS.cyan,
    borderRadius: RADIUS.pill,
    paddingVertical: SPACING.lg,
    paddingHorizontal: SPACING.xl,
    alignItems: 'center',
    justifyContent: 'center',
    ...ELEVATION.cta,
  },
  primaryButtonText: {
    color: COLORS.background,
    fontSize: FONT_SIZE.md,
    lineHeight: 24,
    fontWeight: '800',
    letterSpacing: 0.2,
  },
  outlineButton: {
    minHeight: TOUCH.cta,
    borderWidth: 1,
    borderColor: COLORS.borderInteractive,
    borderRadius: RADIUS.pill,
    paddingVertical: SPACING.lg,
    paddingHorizontal: SPACING.xl,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.surface,
  },
  outlineButtonText: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.md,
    fontWeight: '700',
  },
  input: {
    minHeight: TOUCH.input,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.borderInteractive,
    borderRadius: RADIUS.lg,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.lg,
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
  },
  inputFocused: {
    borderColor: COLORS.cyan,
    ...ELEVATION.glow,
  },
  inputError: {
    borderColor: COLORS.danger,
  },
  heading: {
    color: COLORS.text,
    fontSize: FONT_SIZE.xxl,
    lineHeight: 40,
    fontWeight: '800',
  },
  bodyText: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    lineHeight: 24,
  },
  arabicText: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 22,
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.borderSoft,
    marginVertical: SPACING.md,
  },
});
