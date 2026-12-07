import {
  BREAKPOINTS,
  COLORS,
  CONTENT_WIDTH,
  ELEVATION,
  MOTION,
  RADIUS,
  SPACING,
  STATUS,
  TOUCH,
  TYPE,
} from '../theme';

/**
 * NurseVerse V3 — native UI design tokens.
 * Locked identity: navy #04101F, cyan #00E5FF. Phase 9 unified this
 * compatibility object with src/theme.ts so UI and COLORS cannot drift.
 * Elevation pass (guardrails §13): the legacy keys below keep their exact
 * values; richer scales are exposed additively (UI.type / UI.elevation /
 * UI.breakpoints / UI.contentWidth / UI.touch / UI.motion / UI.status) so
 * screens can converge on one system without a flag-day rewrite.
 */
export const UI = {
  bg: COLORS.background,
  surface: COLORS.surface,
  surface2: COLORS.surface2,
  surface3: COLORS.surface3,
  line: COLORS.borderSoft,
  border: COLORS.border,
  cyan: COLORS.cyan,
  cyanSoft: COLORS.cyanSoft,
  cyanDim: COLORS.cyanDim,
  onCyan: COLORS.onCyan,
  text: COLORS.text,
  textSoft: COLORS.textSoft,
  muted: COLORS.muted,
  mutedDark: COLORS.mutedDark,
  ok: COLORS.success,
  okDim: COLORS.successDim,
  bad: COLORS.danger,
  badText: COLORS.dangerText,
  badDim: COLORS.dangerDim,
  warn: COLORS.warning,
  warnDim: COLORS.warningDim,
  s: { xs: SPACING.xs, sm: SPACING.sm, md: SPACING.md, lg: SPACING.lg, xl: SPACING.xl },
  r: { sm: 10, md: RADIUS.md, lg: 22, pill: RADIUS.pill },
  t: { h1: 26, h2: 20, h3: 16, body: 14, small: 12 },
  // Additive full scales, straight from theme.ts (single source of truth).
  spacing: SPACING,
  radius: RADIUS,
  type: TYPE,
  elevation: ELEVATION,
  status: STATUS,
  touch: TOUCH,
  motion: MOTION,
  breakpoints: BREAKPOINTS,
  contentWidth: CONTENT_WIDTH,
};
