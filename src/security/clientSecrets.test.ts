/**
 * Static security guard for the shipped client.
 *
 * The bundle/APK is public to anyone who downloads it, so:
 *  - no model/provider secret may be read from an EXPO_PUBLIC_* variable
 *    (Metro inlines those into the artifact) or injected by CI;
 *  - no Supabase secret/service-role key material may appear in client
 *    source (the publishable key in backend/config.ts is public by
 *    design and protected by RLS — see rlsAudit.test.ts);
 *  - no HTML-injection sink (dangerouslySetInnerHTML / innerHTML /
 *    document.write / eval / new Function) in app source — user text
 *    renders through React Native <Text>, never as markup;
 *  - the web shell patch must keep shipping the CSP meta.
 *
 * Deliberately static and dependency-free so it runs on every commit.
 * Curriculum content data is excluded: it is lesson text, not code,
 * and scanning it only produces false positives on clinical wording.
 */
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const root = join(__dirname, '..', '..');

function walk(dir: string, out: string[] = []): string[] {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) {
      if (entry === 'curriculum-content' || entry === 'node_modules') continue;
      walk(full, out);
    } else if (/\.(ts|tsx)$/.test(entry) && !/\.test\.tsx?$/.test(entry)) {
      out.push(full);
    }
  }
  return out;
}

const appFiles = [...walk(join(root, 'src')), join(root, 'App.tsx')];
const sources = appFiles.map((file) => ({
  file: file.replace(`${root}/`, ''),
  text: readFileSync(file, 'utf8'),
}));

describe('client secret / XSS static guard', () => {
  it('scans the app source', () => {
    expect(sources.length).toBeGreaterThan(100);
  });

  it('reads no provider secret from EXPO_PUBLIC_* (publishable app key excepted)', () => {
    const offenders: string[] = [];
    for (const { file, text } of sources) {
      for (const match of text.matchAll(
        /EXPO_PUBLIC_[A-Z0-9_]*(?:API_KEY|AI_KEY|SECRET|TOKEN)[A-Z0-9_]*/g,
      )) {
        offenders.push(`${file}: ${match[0]}`);
      }
    }
    expect(offenders).toEqual([]);
  });

  it('contains no Supabase secret/service-role key material', () => {
    const offenders = sources
      .filter(
        ({ text }) =>
          /sb_secret_[A-Za-z0-9_-]+/.test(text) ||
          /service_role/.test(text.replace(/service-role/g, '')),
      )
      .map(({ file }) => file);
    expect(offenders).toEqual([]);
  });

  it('CI does not inject a model key into the client build', () => {
    const workflow = readFileSync(join(root, '.github/workflows/android-apk.yml'), 'utf8');
    expect(workflow).not.toMatch(/EXPO_PUBLIC_[A-Z0-9_]*(?:API_KEY|AI_KEY)/);
    expect(workflow).not.toMatch(/secrets\.[A-Z0-9_]*(?:API_KEY|AI_KEY)/);
  });

  it('has no HTML-injection or code-evaluation sink in app source', () => {
    const sink =
      /dangerouslySetInnerHTML|\.innerHTML\s*=|\.outerHTML\s*=|document\.write|insertAdjacentHTML|\beval\s*\(|new Function\s*\(/;
    const offenders = sources.filter(({ text }) => sink.test(text)).map(({ file }) => file);
    expect(offenders).toEqual([]);
  });

  it('web shell patch ships a CSP with object/base/form locked down', () => {
    const patch = readFileSync(join(root, 'scripts/patch-web-html.mjs'), 'utf8');
    expect(patch).toContain('Content-Security-Policy');
    expect(patch).toContain("object-src 'none'");
    expect(patch).toContain("base-uri 'self'");
    expect(patch).toContain("form-action 'self'");
    expect(patch).toContain("default-src 'self'");
    // connect-src must stay an allow-list, never a wildcard — and
    // the Supabase host is the ONE project host, not *.supabase.co
    // (a wildcard lets injected code exfiltrate to any project).
    expect(patch).not.toMatch(/connect-src[^"]*\*\s*;/);
    expect(patch.match(/const CSP =[\s\S]*?;/)?.[0] ?? '').not.toContain('*.supabase.co');
    expect(patch).toContain('https://bddrzagtzuhrhytthfwp.supabase.co');
    expect(patch).toContain('wss://bddrzagtzuhrhytthfwp.supabase.co');
    // No embedded frames, no cleartext subresources, no https media
    // (lesson audio is same-origin/blob; only forum images need https).
    expect(patch).toContain("frame-src 'none'");
    expect(patch).toContain('upgrade-insecure-requests');
    expect(patch).toContain("media-src 'self' data: blob:;");
  });
});

describe('dependency lockfile sync (npm ci must not break)', () => {
  it('package-lock root deps exactly match package.json', () => {
    // Regression: fuse.js/lucide-react-native/ts-fsrs were added to
    // package.json + bun.lock but not package-lock.json, so the
    // android-apk workflow's `npm ci` failed with "Missing: … from
    // lock file". Two lockfiles exist (bun for web, npm for CI);
    // this guard keeps the npm one honest.
    const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));
    const lock = JSON.parse(readFileSync(join(root, 'package-lock.json'), 'utf8'));
    const lockRoot = lock.packages[''];
    expect(lockRoot.dependencies).toEqual(pkg.dependencies);
    expect(lockRoot.devDependencies).toEqual(pkg.devDependencies);
    for (const dep of Object.keys(pkg.dependencies)) {
      expect(lock.packages[`node_modules/${dep}`]).toBeDefined();
    }
  });
});
