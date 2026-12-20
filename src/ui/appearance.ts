/** Appearance (Ahmed, 2026-12-11): dark / light / system + accessibility.
 * Web implementation: light mode inverts the locked navy palette to a light
 * surface while hue-rotating so cyan stays cyan; photos/videos are
 * counter-inverted so they keep their real colours. Preference persists in
 * settings storage and is applied at boot before first paint settles. */
export type ThemeMode = 'dark' | 'light' | 'system';
export interface AppearancePrefs {
  themeMode: ThemeMode;
  largerText: boolean;
  reduceMotion: boolean;
  highContrast: boolean;
}
export const DEFAULT_APPEARANCE: AppearancePrefs = {
  themeMode: 'dark',
  largerText: false,
  reduceMotion: false,
  highContrast: false,
};
export function resolveTheme(mode: ThemeMode, systemDark: boolean): 'dark' | 'light' {
  return mode === 'system' ? (systemDark ? 'dark' : 'light') : mode;
}
export function applyAppearance(prefs: AppearancePrefs): void {
  if (typeof document === 'undefined') return;
  const systemDark =
    typeof window !== 'undefined' && window.matchMedia
      ? window.matchMedia('(prefers-color-scheme: dark)').matches
      : true;
  const theme = resolveTheme(prefs.themeMode, systemDark);
  const root = document.documentElement;
  root.dataset.nvTheme = theme;
  let style = document.getElementById('nv-appearance') as HTMLStyleElement | null;
  if (!style) {
    style = document.createElement('style');
    style.id = 'nv-appearance';
    document.head.appendChild(style);
  }
  const filters: string[] = [];
  if (theme === 'light') filters.push('invert(1) hue-rotate(180deg)');
  if (prefs.highContrast) filters.push('contrast(1.18)');
  style.textContent = `
    #root { ${filters.length ? `filter: ${filters.join(' ')};` : ''} ${prefs.largerText ? 'zoom: 1.12;' : ''} }
    ${theme === 'light' ? 'html[data-nv-theme="light"] img, html[data-nv-theme="light"] video, html[data-nv-theme="light"] canvas { filter: invert(1) hue-rotate(180deg); }' : ''}
    ${prefs.reduceMotion ? '* { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; scroll-behavior: auto !important; }' : ''}
  `;
}
export function bootAppearance(): void {
  try {
    const raw =
      typeof localStorage !== 'undefined' ? localStorage.getItem('@nurseverse/settings/v1') : null;
    const p = raw ? JSON.parse(raw) : {};
    applyAppearance({
      themeMode: ['dark', 'light', 'system'].includes(p.themeMode) ? p.themeMode : 'dark',
      largerText: p.largerText === true,
      reduceMotion: p.reduceMotion === true,
      highContrast: p.highContrast === true,
    });
  } catch {
    applyAppearance(DEFAULT_APPEARANCE);
  }
}
