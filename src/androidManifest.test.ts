/**
 * Locks the installable-app (Android home screen) metadata so a later edit
 * cannot quietly break install, launcher icons or the home-screen shortcuts.
 * Reads the real files in public/ and scripts/; no network, no rendering.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const root = (rel: string) => join(__dirname, '..', rel);

type IconEntry = { src: string; sizes: string; type?: string; purpose?: string };
type Shortcut = { name: string; short_name?: string; url: string; icons?: IconEntry[] };
type Manifest = {
  short_name: string;
  start_url: string;
  scope: string;
  display: string;
  theme_color: string;
  background_color: string;
  icons: IconEntry[];
  shortcuts?: Shortcut[];
};

const manifest = JSON.parse(readFileSync(root('public/manifest.json'), 'utf8')) as Manifest;

/** Reads width/height from a PNG's IHDR chunk (bytes 16-23, big-endian). */
function pngSize(rel: string): string {
  const buf = readFileSync(root(rel));
  expect(buf.subarray(1, 4).toString('ascii')).toBe('PNG');
  return `${buf.readUInt32BE(16)}x${buf.readUInt32BE(20)}`;
}

describe('Android install metadata (public/manifest.json)', () => {
  it('opens standalone, with one colour pair that matches the app shell', () => {
    expect(manifest.display).toBe('standalone');
    expect(manifest.theme_color).toBe('#030D19');
    expect(manifest.background_color).toBe('#030D19');
  });

  it('keeps start_url and scope inside the app root', () => {
    expect(manifest.scope).toBe('./');
    expect(manifest.start_url.startsWith('./')).toBe(true);
  });

  it('keeps the launcher name short enough to show in full', () => {
    // Android launchers truncate long labels under the icon; keep it short.
    expect(manifest.short_name.length).toBeLessThanOrEqual(12);
  });

  it('declares icons whose files exist and match their declared size', () => {
    expect(manifest.icons.length).toBeGreaterThan(0);
    for (const icon of manifest.icons) {
      const rel = icon.src.replace(/^\.\//, 'public/');
      expect(pngSize(rel)).toBe(icon.sizes);
    }
  });

  it('includes a 192px and a 512px icon for the launcher', () => {
    const sizes = manifest.icons.map((i) => i.sizes);
    expect(sizes).toEqual(expect.arrayContaining(['192x192', '512x512']));
  });

  it('keeps shortcuts within the four-entry limit Android shows', () => {
    const shortcuts = manifest.shortcuts ?? [];
    expect(shortcuts.length).toBeGreaterThan(0);
    expect(shortcuts.length).toBeLessThanOrEqual(4);
    for (const s of shortcuts) {
      expect(s.url.startsWith('./')).toBe(true);
      expect(s.name.length).toBeGreaterThan(0);
      for (const icon of s.icons ?? []) {
        expect(pngSize(icon.src.replace(/^\.\//, 'public/'))).toBe(icon.sizes);
      }
    }
  });

  it('uses the same theme colour in the HTML head the web build injects', () => {
    const patch = readFileSync(root('scripts/patch-web-html.mjs'), 'utf8');
    expect(patch).toContain(`<meta name="theme-color" content="${manifest.theme_color}" />`);
  });
});

describe('Welcome screen touch targets (public/welcome.html)', () => {
  it('gives both primary welcome buttons a hit area of at least 48 units tall', () => {
    // The CTAs are SVG rectangles scaled to ~0.43 px per unit on a 360px phone;
    // a 114-unit hit rect is about 48px, the Android comfortable target.
    const html = readFileSync(root('public/welcome.html'), 'utf8');
    const hits = [
      ...html.matchAll(/<rect class="nvhit" x="100" y="\d+" width="652" height="(\d+)"/g),
    ];
    expect(hits.length).toBe(2);
    for (const m of hits) expect(Number(m[1])).toBeGreaterThanOrEqual(114);
  });
});

describe('Android app manifest permissions (android/app/src/main/AndroidManifest.xml)', () => {
  const appManifest = readFileSync(root('android/app/src/main/AndroidManifest.xml'), 'utf8');
  const debugManifest = readFileSync(root('android/app/src/debug/AndroidManifest.xml'), 'utf8');

  it('does not ask release users for the draw-over-apps permission', () => {
    // Only the React Native dev menu needs it, and that lives in the debug manifest.
    expect(appManifest).not.toContain('android.permission.SYSTEM_ALERT_WINDOW');
  });

  it('keeps the draw-over-apps permission in the debug build for the dev menu', () => {
    expect(debugManifest).toContain('android.permission.SYSTEM_ALERT_WINDOW');
  });

  it('keeps internet access and vibration, which the app uses', () => {
    expect(appManifest).toContain('android.permission.INTERNET');
    expect(appManifest).toContain('android.permission.VIBRATE');
  });
});
