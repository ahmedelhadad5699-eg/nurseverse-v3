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
  muted: '#7FA8C9',
  mutedDark: '#84B0D4', // Phase 8: AA on every surface incl. surface3 (5.92:1); was #7398BA (4.49:1 on surface3)
  border: 'rgba(0, 229, 255, 0.25)',
  borderSoft: 'rgba(127, 168, 201, 0.25)',
  success: '#22C55E',
  successDim: 'rgba(34, 197, 94, 0.14)',
  warning: '#FFB020',
  warningDim: 'rgba(255, 176, 32, 0.14)',
  danger: '#FF4D6D',
  dangerDim: 'rgba(255, 77, 109, 0.14)',
  white: '#FFFFFF',
} as const;

/** Shell chrome (drawer, header bar) shared by every art screen. */
export const SHELL = {
  headerHeight: 52,
  headerBg: '#04101F',
  headerBorder: 'rgba(70,190,235,0.3)',
  drawerBg: '#061A2F',
  drawerBorder: 'rgba(70,190,235,0.45)',
  drawerDivider: 'rgba(70,190,235,0.25)',
  scrim: 'rgba(0,0,0,0.55)',
  accent: '#19E6F4',
  accentSoft: 'rgba(25,230,244,0.14)',
  text: '#E8F4FF',
  muted: '#9FC0E0',
  badge: '#1565E8',
  logout: '#FF8A8A',
} as const;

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
    backgroundColor: 'rgba(255,255,255,0.055)',
    borderWidth: 1,
    borderColor: 'rgba(160,200,235,0.16)',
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
