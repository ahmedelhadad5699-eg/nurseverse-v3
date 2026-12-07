import fs from 'fs';
import path from 'path';
import { COLORS, SHELL } from './theme';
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
    const dirs = ['src/ui', 'src/screens', 'src/components', 'src/commerce', 'src/partners', 'src/competitions', 'src/navigation'];
    const files = [...dirs.flatMap((dir) => sourceFiles(path.join(root, dir))), path.join(root, 'App.tsx')];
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
});
