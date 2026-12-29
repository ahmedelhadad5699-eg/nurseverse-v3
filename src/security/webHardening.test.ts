/**
 * Static guards for the web/data hardening that lives outside src/:
 * the CSP the shell patch ships, the service worker's cache-poisoning
 * gates, and the static legal pages' policy. These files are not
 * covered by clientSecrets.test.ts (which scans app source), so a
 * regression here would otherwise ship silently.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const root = join(__dirname, '..', '..');
const patch = readFileSync(join(root, 'scripts/patch-web-html.mjs'), 'utf8');
const sw = readFileSync(join(root, 'public/sw.js'), 'utf8');

describe('shell CSP (scripts/patch-web-html.mjs)', () => {
  it('script-src has no unsafe-inline and bans inline handlers', () => {
    const cspBlock = patch.match(/const CSP =[\s\S]*?upgrade-insecure-requests';/)?.[0] ?? '';
    expect(cspBlock).toContain("script-src 'self';");
    expect(cspBlock).not.toContain("script-src 'self' 'unsafe-inline'");
    expect(cspBlock).toContain("script-src-attr 'none'");
    // style-src keeps unsafe-inline on purpose (RN-web runtime styles).
    expect(cspBlock).toContain("style-src 'self' 'unsafe-inline'");
  });

  it('pins inline shell scripts by sha256 and fails loud otherwise', () => {
    expect(patch).toContain("createHash('sha256')");
    expect(patch).toContain('pinned ${hashes.length} inline shell scripts');
    expect(patch).toContain('refusing to publish');
  });

  it('shell scripts contain no HTML sink or inline handler', () => {
    expect(patch).not.toMatch(/\.innerHTML\s*=/);
    expect(patch).not.toContain('onclick=');
    expect(patch).not.toMatch(/\beval\s*\(/);
  });
});

describe('owner-only content guard (Ahmed 2026-12-29)', () => {
  it('shell asks crawlers/AI not to index and blocks copy/print/embed', () => {
    expect(patch).toContain('noindex,nofollow,noarchive,nosnippet,noimageindex');
    expect(patch).toContain('nv-content-guard');
    expect(patch).toContain("'contextmenu', 'copy', 'cut', 'dragstart', 'selectstart'");
    expect(patch).toContain('beforeprint');
    expect(patch).toContain('@media print{body{display:none !important;}}');
  });
  it('robots.txt disallows all crawlers including AI bots', () => {
    const robots = readFileSync(join(root, 'public', 'robots.txt'), 'utf8');
    expect(robots).toContain('User-agent: *\nDisallow: /');
    expect(robots).toContain('User-agent: GPTBot');
    expect(robots).toContain('User-agent: ClaudeBot');
  });
  it('welcome.html carries the same invisible guard', () => {
    const welcome = readFileSync(join(root, 'public', 'welcome.html'), 'utf8');
    expect(welcome).toContain('nv-content-guard');
    expect(welcome).toContain('noindex,nofollow,noarchive,nosnippet,noimageindex');
  });
});

describe('service worker cache-poisoning gates (public/sw.js)', () => {
  it('only HTML navigations become the cached shell', () => {
    expect(sw).toContain("cacheableType(res, ['text/html'])");
  });

  it('SWR routes cache only their expected content types', () => {
    expect(sw).toContain("['audio/', 'application/octet-stream', 'text/plain']");
    expect(sw).toContain("['application/json', 'text/plain']");
    expect(sw).toContain('application/manifest+json');
  });

  it('handles only same-origin GET requests and has no message handler', () => {
    expect(sw).toContain("if (req.method !== 'GET') return;");
    expect(sw).toContain('if (url.origin !== self.location.origin) return;');
    expect(sw).not.toContain("addEventListener('message'");
  });
});

describe('static legal pages', () => {
  it.each(['privacy.html', 'terms.html', 'data-deletion.html'])(
    '%s ships a deny-by-default CSP and no script',
    (file) => {
      const html = readFileSync(join(root, 'public', file), 'utf8');
      expect(html).toContain('Content-Security-Policy');
      expect(html).toContain("default-src 'none'");
      expect(html).toContain("base-uri 'none'");
      expect(html).not.toContain('<script');
    },
  );
});
