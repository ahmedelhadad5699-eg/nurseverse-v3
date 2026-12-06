import { COLORS, RADIUS, SPACING } from '../theme';

/**
 * NurseVerse V3 — native UI design tokens.
 * Locked identity: navy #04101F, cyan #00E5FF. Phase 9 unified this
 * compatibility object with src/theme.ts so UI and COLORS cannot drift.
 */
export const UI = {
  bg: COLORS.background,
  surface: COLORS.surface,
  surface2: COLORS.surface2,
  line: COLORS.borderSoft,
  cyan: COLORS.cyan,
  cyanDim: COLORS.cyanDim,
  text: COLORS.text,
  muted: COLORS.muted,
  ok: COLORS.success,
  okDim: COLORS.successDim,
  bad: COLORS.danger,
  badDim: COLORS.dangerDim,
  warn: COLORS.warning,
  s: { xs: SPACING.xs, sm: SPACING.sm, md: SPACING.md, lg: SPACING.lg, xl: SPACING.xl },
  r: { sm: 10, md: RADIUS.md, lg: 22, pill: RADIUS.pill },
  t: { h1: 26, h2: 20, h3: 16, body: 14, small: 12 },
};
