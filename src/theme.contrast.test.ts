/**
 * WCAG contrast guardrails for the locked identity (guardrails §8).
 * Identity pair is asserted exact; every text token must stay AA
 * (>= 4.5:1) on every navy surface it can sit on, so a future token
 * tweak cannot silently drop body text below AA.
 */
import {
  COLORS,
  FOCUS,
  FONT_SIZE,
  GRADIENTS,
  SHELL,
  TYPE,
  focusBorder,
  sharedStyles,
} from './theme';

function luminance(hex: string): number {
  const h = hex.replace('#', '');
  const [r, g, b] = [0, 2, 4].map((i) => {
    const c = parseInt(h.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

const SURFACES = [COLORS.background, COLORS.surface, COLORS.surface2, COLORS.surface3];

describe('locked identity + AA text contrast', () => {
  it('identity pair is unchanged', () => {
    expect(COLORS.background).toBe('#030D19');
    expect(COLORS.cyan).toBe('#00F2FE');
    expect(SHELL.accent).toBe(COLORS.cyan);
    expect(SHELL.drawerBg).toBe(COLORS.background);
  });

  it.each([
    ['text', COLORS.text],
    ['textSoft', COLORS.textSoft],
    ['muted', COLORS.muted],
    ['mutedDark', COLORS.mutedDark],
    ['cyan', COLORS.cyan],
    ['cyanSoft', COLORS.cyanSoft],
    ['successBright', COLORS.successBright],
    ['warning', COLORS.warning],
    ['dangerText', COLORS.dangerText],
  ])('%s is AA (>=4.5:1) on every navy surface', (_name, fg) => {
    for (const bg of SURFACES) expect(contrast(fg, bg)).toBeGreaterThanOrEqual(4.5);
  });

  it('filled controls keep AA label contrast', () => {
    // Navy label on identity cyan and on both CTA gradient ends.
    expect(contrast(COLORS.background, COLORS.cyan)).toBeGreaterThanOrEqual(4.5);
    for (const end of GRADIENTS.cta) {
      expect(contrast(COLORS.onCyan, end)).toBeGreaterThanOrEqual(4.5);
    }
    // White on badge blue and on the filled destructive red.
    expect(contrast(COLORS.white, SHELL.badge)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(COLORS.white, COLORS.dangerButton)).toBeGreaterThanOrEqual(4.5);
    // Hero copy token on the lightest hero gradient stop.
    expect(contrast(COLORS.textSoft, GRADIENTS.hero[0])).toBeGreaterThanOrEqual(4.5);
  });

  // 2026-12-10 hero audit: small text sits on every point of the hero
  // gradient (eyebrows, Arabic lines, pill/stat labels), so AA must hold
  // on ALL stops — the old lightest stop #0B6E99 failed cyan (3.69:1),
  // cyanSoft (4.08:1) and muted (2.50:1). See
  // docs/DESIGN-HERO-CONTRAST-2026-12-10.md.
  it('every hero small-text preset is AA on every hero gradient stop', () => {
    const presets = [
      TYPE.heroEyebrow,
      TYPE.heroTitle,
      TYPE.heroBody,
      TYPE.heroSmall,
      TYPE.heroArabic,
    ];
    for (const preset of presets) {
      for (const stop of GRADIENTS.hero) {
        expect(contrast(preset.color, stop)).toBeGreaterThanOrEqual(4.5);
      }
    }
    // Identity cyan itself (Home "Level n", Study Plan eyebrow) is AA now.
    for (const stop of GRADIENTS.hero) {
      expect(contrast(COLORS.cyan, stop)).toBeGreaterThanOrEqual(4.5);
      expect(contrast(COLORS.white, stop)).toBeGreaterThanOrEqual(4.5);
    }
  });

  it('muted tokens are AA on heroes under V16 identity (Ahmed, 2026-12-29)', () => {
    // Locks the rationale for TYPE.heroSmall/heroArabic using textSoft.
    // If a future gradient makes muted AA everywhere, revisit the presets
    // deliberately instead of drifting muted back onto heroes by habit.
    expect(contrast(COLORS.muted, GRADIENTS.hero[0])).toBeGreaterThanOrEqual(4.5);
    expect(TYPE.heroSmall.color).toBe(COLORS.textSoft);
    expect(TYPE.heroArabic.color).toBe(COLORS.textSoft);
  });

  it('hero gradient darkens monotonically toward the locked navy', () => {
    const stops = GRADIENTS.hero.map(luminance);
    expect(stops[0]).toBeGreaterThan(stops[1]);
    expect(stops[1]).toBeGreaterThan(stops[2]);
    expect(GRADIENTS.hero[2]).toBe('#020B1F');
  });

  it('dark artwork glass over the lightest hero stop keeps labels AA', () => {
    // Pill tone="hero", Study Plan banner, NCLEX stat cells and quiz XP
    // chips seat labels on COLORS.surfaceArtwork rgba(8,38,68,0.60)
    // composited over the gradient; light glass (white/cyan washes)
    // lightened the ground and failed (cyan on glass3 was 2.92:1).
    const composite = (fg: [number, number, number], alpha: number, bgHex: string) => {
      const bg = [0, 2, 4].map((i) => parseInt(bgHex.slice(1 + i, 3 + i), 16));
      const mixed = fg.map((c, i) => Math.round(c * alpha + bg[i] * (1 - alpha)));
      return '#' + mixed.map((c) => c.toString(16).padStart(2, '0')).join('');
    };
    const glass = composite([8, 38, 68], 0.6, GRADIENTS.hero[0]);
    for (const fg of [COLORS.white, COLORS.text, COLORS.textSoft, COLORS.cyan, COLORS.cyanSoft]) {
      expect(contrast(fg, glass)).toBeGreaterThanOrEqual(4.5);
    }
    // Decorative hero orbs darken (black alpha), never lighten, the ground.
    const orb = composite([0, 0, 0], 0.16, GRADIENTS.hero[0]);
    expect(luminance(orb)).toBeLessThan(luminance(GRADIENTS.hero[0]));
    expect(contrast(COLORS.cyan, orb)).toBeGreaterThanOrEqual(4.5);
  });

  it('hero/label type presets keep the shared size + line-height rhythm', () => {
    expect(TYPE.heroTitle).toMatchObject({ fontSize: FONT_SIZE.xl, lineHeight: 28 });
    expect(TYPE.heroBody).toMatchObject({ fontSize: FONT_SIZE.md, lineHeight: 24 });
    expect(TYPE.heroSmall).toMatchObject({ fontSize: FONT_SIZE.sm, lineHeight: 20 });
    expect(TYPE.heroArabic).toMatchObject({
      fontSize: FONT_SIZE.sm,
      lineHeight: 22,
      textAlign: 'right',
    });
    expect(TYPE.heroEyebrow).toMatchObject({ fontSize: FONT_SIZE.xs, lineHeight: 16 });
    expect(TYPE.label).toMatchObject({ fontSize: FONT_SIZE.sm, lineHeight: 18 });
    // Arabic never gets a tighter rhythm than Latin small text.
    expect(TYPE.heroArabic.lineHeight).toBeGreaterThan(TYPE.heroSmall.lineHeight);
  });

  it('completed-lesson label (onCyan) is AA on the success fill', () => {
    // LessonDetailScreen completed toggle: light text on COLORS.success
    // was ~2.0:1; onCyan on the same fill must stay AA.
    expect(contrast(COLORS.onCyan, COLORS.success)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(COLORS.text, COLORS.success)).toBeLessThan(4.5);
  });

  it('interactive borders use the stronger cyan-alpha token', () => {
    expect(COLORS.borderInteractive).toBe('rgba(0, 242, 254, 0.45)');
    expect(sharedStyles.chip.borderColor).toBe(COLORS.borderInteractive);
    expect(sharedStyles.outlineButton.borderColor).toBe(COLORS.borderInteractive);
    expect(sharedStyles.input.borderColor).toBe(COLORS.borderInteractive);
    // Composited over the navy surfaces it is a clearly stronger edge
    // than the decorative border token it replaced on controls.
    const composite = (alpha: number, bgHex: string) => {
      const bg = [0, 2, 4].map((i) => parseInt(bgHex.slice(1 + i, 3 + i), 16));
      const mixed = [0, 229, 255].map((c, i) => Math.round(c * alpha + bg[i] * (1 - alpha)));
      return '#' + mixed.map((c) => c.toString(16).padStart(2, '0')).join('');
    };
    for (const bg of SURFACES) {
      expect(contrast(composite(0.45, bg), bg)).toBeGreaterThan(contrast(composite(0.25, bg), bg));
    }
  });

  it('focus ring is identity cyan and reserves its width unfocused', () => {
    expect(FOCUS.borderColor).toBe(COLORS.cyan);
    expect(focusBorder(true)).toEqual({ borderWidth: 2, borderColor: COLORS.cyan });
    expect(focusBorder(false)).toEqual({ borderWidth: 2, borderColor: 'transparent' });
    // Ring itself is clearly visible against the app background.
    expect(contrast(FOCUS.borderColor, COLORS.background)).toBeGreaterThanOrEqual(3);
  });
});
