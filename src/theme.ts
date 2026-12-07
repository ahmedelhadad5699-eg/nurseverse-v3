import { StyleSheet } from 'react-native';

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

/** Decorative illustration palette (scenes/mascot); never UI text/surfaces. */
export const ART = {
  skylineDeep: '#0B2A57',
  skyline: '#12396B',
  skylineLight: '#1A4A85',
  skylineMid: '#0F2F5C',
  windowGold: '#FFD76A',
  skin: '#FFD7B5',
  mascotCyan: '#4DF3FF',
  mascotBlue: '#3B7BFF',
  mascotInk: '#06223A',
  blush: 'rgba(255,120,160,0.45)',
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
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
} as const;

export const RADIUS = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  pill: 999,
} as const;

export const FONT_SIZE = {
  xs: 11,
  sm: 13,
  md: 15,
  lg: 18,
  xl: 22,
  xxl: 28,
} as const;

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
    borderRadius: 22,
    padding: SPACING.lg,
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
    minHeight: 44,
    backgroundColor: COLORS.cyan,
    borderRadius: RADIUS.pill,
    paddingVertical: 14,
    paddingHorizontal: SPACING.xl,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButtonText: {
    color: COLORS.background,
    fontSize: FONT_SIZE.md,
    fontWeight: '700',
  },
  outlineButton: {
    minHeight: 44,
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
    minHeight: 44,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.md,
    paddingHorizontal: SPACING.md,
    paddingVertical: 12,
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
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
