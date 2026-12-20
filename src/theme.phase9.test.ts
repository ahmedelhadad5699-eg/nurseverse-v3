import fs from 'fs';
import path from 'path';
import { CATEGORY, COLORS, CONTENT_WIDTH, GRADIENTS, SHELL, TOUCH } from './theme';
import { UI } from './ui/kit';

function luminance(hex: string): number {
  const channels = [1, 3, 5].map((index) => parseInt(hex.slice(index, index + 2), 16) / 255);
  const linear = channels.map((value) =>
    value <= 0.03928 ? value / 12.92 : Math.pow((value + 0.055) / 1.055, 2.4),
  );
  return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
}

function contrast(foreground: string, background: string): number {
  const a = luminance(foreground);
  const b = luminance(background);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

function sourceFiles(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return sourceFiles(full);
    return /\.(ts|tsx)$/.test(entry.name) && !entry.name.includes('.test.') ? [full] : [];
  });
}

describe('Phase 9 identity tokens and contrast', () => {
  it('keeps the locked navy/cyan identity in COLORS, SHELL, and UI', () => {
    expect(COLORS.background).toBe('#04101F');
    expect(COLORS.cyan).toBe('#00E5FF');
    expect(SHELL.headerBg).toBe(COLORS.background);
    expect(SHELL.drawerBg).toBe(COLORS.background);
    expect(SHELL.accent).toBe(COLORS.cyan);
    expect(UI.bg).toBe(COLORS.background);
    expect(UI.cyan).toBe(COLORS.cyan);
    expect(UI.muted).toBe(COLORS.muted);
    expect(UI.line).toBe(COLORS.borderSoft);
  });

  it('keeps primary, muted, accent, and status text at WCAG AA on navy surfaces', () => {
    const surfaces = [COLORS.background, COLORS.surface, COLORS.surface2, COLORS.surface3];
    const foregrounds = [
      COLORS.text,
      COLORS.textSoft,
      COLORS.muted,
      COLORS.mutedDark,
      COLORS.cyan,
      COLORS.warning,
      COLORS.success,
      COLORS.dangerText,
    ];
    for (const foreground of foregrounds) {
      for (const surface of surfaces) {
        expect(contrast(foreground, surface)).toBeGreaterThanOrEqual(4.5);
      }
    }
    expect(contrast(COLORS.onCyan, COLORS.cyan)).toBeGreaterThanOrEqual(4.5);
    // Filled destructive buttons/badges carry white text.
    expect(contrast(COLORS.white, COLORS.dangerButton)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(COLORS.white, COLORS.badgeDanger)).toBeGreaterThanOrEqual(4.5);
  });

  it('does not reintroduce hard-coded colors in UI/screen/component code', () => {
    const root = path.join(__dirname, '..');
    // All of src/ (simulation, onboarding, backend, ... included), so a
    // hard-coded color cannot re-enter through an unlisted directory.
    // src/theme.ts itself is the token source and is excluded.
    const files = [
      ...sourceFiles(path.join(root, 'src')).filter((f) => path.basename(f) !== 'theme.ts'),
      path.join(root, 'App.tsx'),
    ];
    const offenders: string[] = [];

    for (const file of files) {
      const source = fs.readFileSync(file, 'utf8');
      const literals = source.match(/#[0-9A-Fa-f]{3,8}\b|rgba?\([^)]*\)/g) ?? [];
      for (const literal of literals) {
        // The locked pair may appear in explanatory comments/learner copy;
        // every actual style color must come from src/theme.ts tokens.
        if (literal.toUpperCase() !== '#04101F' && literal.toUpperCase() !== '#00E5FF') {
          offenders.push(`${path.relative(root, file)}: ${literal}`);
        }
      }
    }

    expect(offenders).toEqual([]);
  });

  it('keeps every remaining text token AA and filled-chip text readable', () => {
    const surfaces = [COLORS.background, COLORS.surface, COLORS.surface2, COLORS.surface3];
    // Tokens that carry small text somewhere (shell muted, streak count,
    // artwork captions, bright success) — same AA bar as the core set.
    const foregrounds = [
      COLORS.cyanSoft,
      COLORS.successBright,
      COLORS.streak,
      COLORS.textOnArtwork,
      SHELL.muted,
      SHELL.logout,
    ];
    for (const foreground of foregrounds) {
      for (const surface of surfaces) {
        expect(contrast(foreground, surface)).toBeGreaterThanOrEqual(4.5);
      }
    }
    // Filled chips/badges: white on badge blue, learner text on indigo.
    expect(contrast(COLORS.white, CATEGORY.badgeBlue)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(COLORS.white, SHELL.badge)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(COLORS.text, CATEGORY.indigo)).toBeGreaterThanOrEqual(4.5);
    // Decorative Tile icons (title text sits beside them): non-text 3:1
    // against every gradient endpoint the home tiles actually use.
    const tileStops = [
      COLORS.cyan,
      COLORS.cyanSoft,
      COLORS.streak,
      COLORS.danger,
      COLORS.warning,
      CATEGORY.blue,
      CATEGORY.violet,
      GRADIENTS.cta[1],
    ];
    for (const stop of tileStops) {
      expect(contrast(COLORS.onCyan, stop)).toBeGreaterThanOrEqual(3);
    }
  });

  it('never uses the danger fill token as text (dangerText is the text token)', () => {
    const root = path.join(__dirname, '..');
    const offenders: string[] = [];
    for (const file of sourceFiles(path.join(root, 'src'))) {
      const source = fs.readFileSync(file, 'utf8');
      // COLORS.danger is 4.23:1 on surface3 — fine for borders/fills,
      // below AA for the small error/status text it kept being used as.
      if (/color:\s*(COLORS\.danger|UI\.bad)(?![A-Za-z])/.test(source)) {
        offenders.push(path.relative(root, file));
      }
    }
    expect(offenders).toEqual([]);
  });

  it('gives every named button/input style a 44pt floor (guardrails §8)', () => {
    const root = path.join(__dirname, '..');
    const offenders: string[] = [];
    for (const file of sourceFiles(path.join(root, 'src'))) {
      const source = fs.readFileSync(file, 'utf8');
      for (const match of source.matchAll(
        /\b(button|input|\w*(?:Button|Input)):\s*\{([^{}]*)\}/g,
      )) {
        const [, name, body] = match;
        if (name === 'disabledButton') continue; // opacity modifier, not a target
        const smallPadding = /paddingVertical:\s*(SPACING\.(xs|sm|md)|11|12)\b/.test(body);
        const floored =
          /minHeight:\s*(TOUCH\.\w+|4[4-9]|[5-9]\d)/.test(body) ||
          /\bheight:\s*(TOUCH\.\w+|4[4-9]|[5-9]\d)/.test(body);
        if (smallPadding && !floored) {
          offenders.push(`${path.relative(root, file)}: ${name}`);
        }
      }
    }
    expect(TOUCH.min).toBe(44);
    expect(offenders).toEqual([]);
  });

  it('keeps desktop content columns on CONTENT_WIDTH tokens, not literals', () => {
    expect(CONTENT_WIDTH).toEqual({
      narrow: 560,
      reading: 720,
      focus: 760,
      standard: 960,
      wide: 1200,
    });
    const root = path.join(__dirname, '..');
    const offenders: string[] = [];
    const files = [...sourceFiles(path.join(root, 'src')), path.join(root, 'App.tsx')];
    for (const file of files) {
      const source = fs.readFileSync(file, 'utf8');
      // Component-size caps (drawer 320, logo 220, badge 72, galaxy 1040)
      // are not content columns; the column widths must stay tokenised
      // so every screen caps identically on desktop.
      for (const match of source.matchAll(/maxWidth:\s*(560|720|760|900|960|980)\b/g)) {
        offenders.push(`${path.relative(root, file)}: maxWidth ${match[1]}`);
      }
    }
    expect(offenders).toEqual([]);
  });
});
