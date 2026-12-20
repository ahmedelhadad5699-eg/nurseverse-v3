/** Phase 21 desktop layout rule: phone unchanged, desktop capped. */
import { pageShellLayout } from './PageShell';
import { CONTENT_WIDTH } from '../theme';

describe('pageShellLayout', () => {
  it('keeps phone layout identical to before (gutter 16, title 21)', () => {
    expect(pageShellLayout(390)).toEqual({
      maxWidth: CONTENT_WIDTH.standard,
      gutter: 16,
      sidePadding: 16,
      titleSize: 22,
    });
  });
  it('widens gutter/title and cap on tablet/desktop (980 desktop-mode fills)', () => {
    expect(pageShellLayout(820).gutter).toBe(24);
    expect(pageShellLayout(820).titleSize).toBe(28);
    expect(pageShellLayout(820).maxWidth).toBe(CONTENT_WIDTH.wide);
    expect(pageShellLayout(980).maxWidth).toBe(CONTENT_WIDTH.wide);
    expect(pageShellLayout(980).sidePadding).toBe(24);
    expect(pageShellLayout(1440).gutter).toBe(32);
    expect(pageShellLayout(1440).maxWidth).toBe(CONTENT_WIDTH.wide);
    expect(pageShellLayout(2560).maxWidth).toBe(CONTENT_WIDTH.wide);
  });
});

describe('pageShellLayout narrow + ultrawide', () => {
  it('gives a 320dp phone a 12dp gutter and smaller title', () => {
    expect(pageShellLayout(320)).toEqual({
      maxWidth: CONTENT_WIDTH.standard,
      gutter: 12,
      sidePadding: 12,
      titleSize: 20,
    });
  });
  it('centres the capped column on ultrawide via side padding', () => {
    const layout = pageShellLayout(3440);
    expect(3440 - layout.sidePadding * 2).toBe(CONTENT_WIDTH.wide);
    expect(layout.gutter).toBe(32);
  });
});

describe('PageShell fixed header', () => {
  it('header renders outside/before the ScrollView, body inside it', () => {
    const fs = require('fs');
    const path = require('path');
    const src = fs.readFileSync(path.join(__dirname, 'PageShell.tsx'), 'utf8');
    const shell = src.slice(
      src.indexOf('export default function PageShell'),
      src.indexOf('export function DetailFrame'),
    );
    expect(shell.indexOf('accessibilityRole="header"')).toBeGreaterThan(-1);
    expect(shell.indexOf('accessibilityRole="header"')).toBeLessThan(shell.indexOf('<ScrollView'));
    expect(shell.indexOf('{children}')).toBeGreaterThan(shell.indexOf('<ScrollView'));
    expect(shell).toContain('paddingTop: 16');
  });
});
