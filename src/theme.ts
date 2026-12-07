import { StyleSheet, useWindowDimensions } from 'react-native';
import type { TextStyle, ViewStyle } from 'react-native';

/**
 * NurseVerse V3 design tokens.
 * Design language from the reference screenshots: deep navy background,
 * glowing cyan accent, rounded cards with subtle cyan borders.
 */
export const COLORS = {
  background: '#04101F',
  surface: '#0A1B2E',
  surface2: '#0E2438',
  surface3: '#123049',
  cyan: '#00E5FF',
  cyanDim: 'rgba(0, 229, 255, 0.12)',
  cyanSoft: '#4DEFFF',
  text: '#E8F4FF',
  muted: '#8FB0CC', // Phase 9: unified with UI.muted; AA on every navy surface
  mutedDark: '#84B0D4', // Phase 8: AA on every surface incl. surface3 (5.92:1); was #7398BA (4.49:1 on surface3)
  border: 'rgba(0, 229, 255, 0.25)',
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
  textSoft: '#CFE9FF',
  textOnArtwork: '#E3F0FC',
  glassFaint: 'rgba(255,255,255,0.03)',
  glass1: 'rgba(255,255,255,0.04)',
  glass2: 'rgba(255,255,255,0.07)',
  glass3: 'rgba(255,255,255,0.12)',
  glassStrong: 'rgba(255,255,255,0.18)',
  track: 'rgba(255,255,255,0.10)',
  dividerGlass: 'rgba(255,255,255,0.06)',
  borderGlass: 'rgba(160,200,235,0.16)',
  borderArtwork: 'rgba(60,200,235,0.38)',
  surfaceArtwork: 'rgba(8,38,68,0.60)',
  warningBorder: 'rgba(255,176,32,0.50)',
  successBright: '#34D399',
  dangerText: '#FF8A8A',
  // Filled destructive controls/badges: white text on this red is 5.67:1
  // (WCAG AA); white on COLORS.danger was only 3.21:1.
  dangerButton: '#C81E3A',
  badgeDanger: '#C81E3A',
  streak: '#FF7A18',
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
  muted: '#9FC0E0',
  badge: '#1565E8',
  logout: '#FF8A8A',
} as const;

/** Category accents are subordinate to the locked navy/cyan identity. */
export const CATEGORY = {
  violet: '#8B5CF6',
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
  skylineDeep: '#0B2A57',
  skyline: '#12396B',
  skylineLight: '#1A4A85',
  skylineMid: '#0F2F5C',
  windowGold: '#FFD76A',
  skin: '#FFD7B5',
} as const;

export const GRADIENTS = {
  screen: ['#071B33', '#04101F', '#030B15'],
  cta: ['#2CF0FF', '#00C2E6'],
  hero: ['#0B6E99', '#0A3E73', '#0B2150'],
  ring: ['#2CF0FF', '#4C7DFF'],
} as const;

/** Parametric identity-cyan alpha for glows/borders without new hex values. */
export const cyanAlpha = (alpha: number) => `rgba(0,229,255,${alpha})`;
/** Parametric white alpha for glass layers without new literal families. */
export const whiteAlpha = (alpha: number) => `rgba(255,255,255,${alpha})`;
/** Parametric black alpha for artwork shadows/scrims. */
export const blackAlpha = (alpha: number) => `rgba(0,0,0,${alpha})`;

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
  display: { color: COLORS.text, fontSize: FONT_SIZE.display, lineHeight: 40, fontWeight: FONT_WEIGHT.extrabold, letterSpacing: LETTER_SPACING.tight },
  h1: { color: COLORS.text, fontSize: FONT_SIZE.xxl, lineHeight: 34, fontWeight: FONT_WEIGHT.extrabold, letterSpacing: LETTER_SPACING.tight },
  h2: { color: COLORS.text, fontSize: FONT_SIZE.xl, lineHeight: 28, fontWeight: FONT_WEIGHT.extrabold },
  h3: { color: COLORS.text, fontSize: FONT_SIZE.lg, lineHeight: 24, fontWeight: FONT_WEIGHT.bold },
  title: { color: COLORS.text, fontSize: FONT_SIZE.md, lineHeight: 21, fontWeight: FONT_WEIGHT.bold },
  body: { color: COLORS.text, fontSize: FONT_SIZE.md, lineHeight: 23, fontWeight: FONT_WEIGHT.regular },
  bodySmall: { color: COLORS.textSoft, fontSize: FONT_SIZE.sm, lineHeight: 20, fontWeight: FONT_WEIGHT.regular },
  muted: { color: COLORS.muted, fontSize: FONT_SIZE.sm, lineHeight: 20, fontWeight: FONT_WEIGHT.regular },
  caption: { color: COLORS.muted, fontSize: FONT_SIZE.xs, lineHeight: 16, fontWeight: FONT_WEIGHT.semibold },
  eyebrow: { color: COLORS.cyan, fontSize: FONT_SIZE.xs, lineHeight: 16, fontWeight: FONT_WEIGHT.extrabold, letterSpacing: LETTER_SPACING.eyebrow, textTransform: 'uppercase' },
  arabic: { color: COLORS.muted, fontSize: FONT_SIZE.sm, lineHeight: 22, textAlign: 'right' },
} as const satisfies Record<string, TextStyle>;

/** Depth: soft navy drop + restrained identity-cyan glow (never a new palette). */
export const ELEVATION = {
  flat: { shadowColor: COLORS.background, shadowOffset: { width: 0, height: 0 }, shadowOpacity: 0, shadowRadius: 0, elevation: 0 },
  card: { shadowColor: COLORS.background, shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.35, shadowRadius: 14, elevation: 3 },
  raised: { shadowColor: COLORS.background, shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.45, shadowRadius: 22, elevation: 6 },
  glow: { shadowColor: COLORS.cyan, shadowOffset: { width: 0, height: 0 }, shadowOpacity: 0.28, shadowRadius: 18, elevation: 6 },
  cta: { shadowColor: COLORS.cyan, shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.32, shadowRadius: 16, elevation: 6 },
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

/** Micro-interaction tokens; motion is decorative and never blocks content. */
export const MOTION = {
  duration: { instant: 90, fast: 160, base: 240, slow: 380 },
  pressScale: 0.985,
  pressScaleSmall: 0.96,
  pressOpacity: 0.88,
  disabledOpacity: 0.45,
} as const;

/** Press feedback for Pressable style functions, shared by kit/components. */
export function pressFeedback(pressed: boolean, opts?: { disabled?: boolean; small?: boolean }): ViewStyle {
  if (opts?.disabled) return { opacity: MOTION.disabledOpacity };
  if (!pressed) return {};
  return { opacity: MOTION.pressOpacity, transform: [{ scale: opts?.small ? MOTION.pressScaleSmall : MOTION.pressScale }] };
}

/** Responsive breakpoints (dp/pt). Phone-first; content caps keep desktop readable. */
export const BREAKPOINTS = { compact: 0, phone: 480, tablet: 768, desktop: 1024, wide: 1280 } as const;
export type Breakpoint = keyof typeof BREAKPOINTS;

export const CONTENT_WIDTH = { narrow: 560, reading: 720, standard: 960, wide: 1200 } as const;

export function breakpointForWidth(width: number): Breakpoint {
  if (width >= BREAKPOINTS.wide) return 'wide';
  if (width >= BREAKPOINTS.desktop) return 'desktop';
  if (width >= BREAKPOINTS.tablet) return 'tablet';
  if (width >= BREAKPOINTS.phone) return 'phone';
  return 'compact';
}

/** Page gutter that breathes on larger screens instead of stretching cards. */
export function gutterForWidth(width: number): number {
  if (width >= BREAKPOINTS.desktop) return SPACING.xxxl;
  if (width >= BREAKPOINTS.tablet) return SPACING.xxl;
  return SPACING.lg;
}

/** Usable content width for a viewport, capped so lines/cards stay scannable. */
export function contentWidthFor(width: number, max: number = CONTENT_WIDTH.standard): number {
  return Math.max(0, Math.min(width - gutterForWidth(width) * 2, max));
}

/** Column count for card grids: 1 phone, 2 tablet, 3-4 desktop (min item ~260). */
export function columnsForWidth(width: number, minItemWidth = 260, maxColumns = 4): number {
  const usable = contentWidthFor(width, CONTENT_WIDTH.wide);
  return Math.max(1, Math.min(maxColumns, Math.floor((usable + SPACING.lg) / (minItemWidth + SPACING.lg))));
}

/** Pick a value by breakpoint, falling back to the nearest smaller defined one. */
export function responsiveValue<T>(width: number, values: { base: T } & Partial<Record<Exclude<Breakpoint, 'compact'>, T>>): T {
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
  const { width, height } = useWindowDimensions();
  const breakpoint = breakpointForWidth(width);
  return {
    width,
    height,
    breakpoint,
    isCompact: width < BREAKPOINTS.phone,
    isPhone: width < BREAKPOINTS.tablet,
    isTabletUp: width >= BREAKPOINTS.tablet,
    isDesktopUp: width >= BREAKPOINTS.desktop,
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
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.xxxl,
  },
  card: {
    backgroundColor: COLORS.glass2,
    borderWidth: 1,
    borderColor: COLORS.borderGlass,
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
    maxWidth: CONTENT_WIDTH.standard,
    alignSelf: 'center',
  },
  contentNarrow: {
    width: '100%',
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
    fontWeight: '700',
    marginBottom: SPACING.sm,
  },
  sectionSubtitle: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
  },
  chip: {
    minHeight: 44,
    justifyContent: 'center',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: RADIUS.pill,
    borderWidth: 1,
    borderColor: COLORS.border,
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
    paddingVertical: 14,
    paddingHorizontal: SPACING.xl,
    alignItems: 'center',
    justifyContent: 'center',
    ...ELEVATION.cta,
  },
  primaryButtonText: {
    color: COLORS.background,
    fontSize: FONT_SIZE.md,
    fontWeight: '700',
  },
  outlineButton: {
    minHeight: TOUCH.comfortable,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.pill,
    paddingVertical: 12,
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
    borderColor: COLORS.border,
    borderRadius: RADIUS.md,
    paddingHorizontal: SPACING.md,
    paddingVertical: 12,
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
    fontWeight: '800',
  },
  bodyText: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    lineHeight: 22,
  },
  arabicText: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 22,
    textAlign: 'right',
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.borderSoft,
    marginVertical: SPACING.md,
  },
});
