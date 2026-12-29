/**
 * Phase 67 page-loading guards for the background chunk prefetch
 * (scripts/patch-web-html.mjs) and the service worker (public/sw.js).
 *
 * The Phase 34 prefetch fetched every non-entry chunk (~17.8 MB,
 * including the ~15.9 MB authored* question-depth data) and never
 * consumed response bodies, so the supposedly sequential downloads
 * overlapped and starved the screen Ahmed actually tapped. These
 * source guards pin the fix so it cannot silently regress; the real
 * behaviour is verified by the post-publish live route click-through.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const patch = readFileSync(join(__dirname, '../../scripts/patch-web-html.mjs'), 'utf8');
const sw = readFileSync(join(__dirname, '../../public/sw.js'), 'utf8');

describe('background chunk prefetch (Phase 67)', () => {
  it('prefetches only screen chunks up to 128 KB, never data chunks', () => {
    expect(patch).toContain("f.includes('Screen-')");
    expect(patch).toContain('PREFETCH_MAX_BYTES = 128 * 1024');
    expect(patch).toContain('c.size <= PREFETCH_MAX_BYTES');
    // The old every-non-entry-chunk filter must not come back.
    expect(patch).not.toContain("!f.startsWith('AppEntry-')");
  });

  it('prefetches named high-traffic chunks up to 256 KB last, never the big ones', () => {
    // v113: Community/DiseaseDetail exceeded 128 KB and were silently
    // excluded despite their priority listing.
    expect(patch).toContain('PREFETCH_LARGE_MAX_BYTES = 256 * 1024');
    expect(patch).toContain("PREFETCH_LARGE_SCREENS = ['CommunityScreen', 'DiseaseDetailScreen']");
    expect(patch).toContain('c.size <= PREFETCH_LARGE_MAX_BYTES');
    // Large chunks sort after every small chunk so they never starve
    // the small next hops Ahmed taps first.
    expect(patch).toContain(
      'Number(a.size > PREFETCH_MAX_BYTES) - Number(b.size > PREFETCH_MAX_BYTES)',
    );
    // SpecialtyDetail/CodeBlueSim stay on-demand: not in the large list.
    const large = patch.slice(
      patch.indexOf('PREFETCH_LARGE_SCREENS'),
      patch.indexOf('const chunkDir'),
    );
    expect(large).not.toContain('SpecialtyDetailScreen');
    expect(large).not.toContain('CodeBlueSimScreen');
  });

  it('is truly sequential: consumes each body and checks ok before the next fetch', () => {
    expect(patch).toContain('res.arrayBuffer()');
    expect(patch).toContain('if(!res.ok)throw');
  });

  it('prioritises high-traffic screens and pauses when hidden/offline/save-data', () => {
    for (const name of [
      'DrugReferenceScreen',
      'ProfileScreen',
      'SettingsScreen',
      'StudyPlanScreen',
      'QuizRunnerScreen',
    ]) {
      expect(patch).toContain(`'${name}'`);
    }
    expect(patch).toContain('document.hidden');
    expect(patch).toContain('c.saveData');
    expect(patch).toContain('navigator.onLine===false');
  });

  it('waits for service-worker control so prefetched chunks land in the SW cache', () => {
    expect(patch).toContain('navigator.serviceWorker.controller');
    expect(patch).toContain("addEventListener('controllerchange',go)");
  });
});

describe('service worker chunk handling (Phase 67)', () => {
  it('uses the current shell cache so orphaned hashed chunks are purged', () => {
    expect(sw).toMatch(/SHELL_CACHE = 'nurseverse-v3-shell-v\d+'/);
  });

  it('never blocks a chunk response on the cache write', () => {
    expect(sw).not.toContain('await cache.put(req, res.clone())');
    // v126: the fallback write is stamped (entry-bundle prune age)
    // and quota-retried, but still runs under waitUntil, never awaited.
    expect(sw).toContain(
      'putWithQuotaRetry(\n                  cache,\n                  req,\n                  stampedCopy(res),',
    );
  });

  it('never caches a stale-shell 404 chunk', () => {
    expect(sw).toContain("url.pathname.includes('/_expo/')");
    expect(sw).toContain("url.pathname.endsWith('/icon-512.png')");
  });
});

describe('early error buffer + build stamp (patch-web-html)', () => {
  it('injects the capped in-memory buffer first in head, stamped with the build', () => {
    expect(patch).toContain('id="nv-early-errors"');
    expect(patch).toContain("window.__nvBuild = '${BUILD_STAMP}'");
    expect(patch).toContain('window.__nvEarlyErrors = []');
    expect(patch).toContain('buf.length >= 10');
    // Right after the CSP meta, before any bundle can execute.
    expect(patch).toContain('html.replace(CSP_TAG, CSP_TAG + EARLY_ERRORS)');
    // Re-runs upgrade in place instead of duplicating / keeping a stale stamp.
    expect(patch).toContain('html.includes(\'id="nv-early-errors"\')');
  });

  it('buffer script never persists or sends anything itself', () => {
    const block = patch.slice(
      patch.indexOf('const EARLY_ERRORS'),
      patch.indexOf('// Insert once, upgrade in place'),
    );
    expect(block).not.toContain('localStorage');
    expect(block).not.toContain('sessionStorage');
    expect(block).not.toContain('fetch(');
    expect(block).not.toContain('sendBeacon');
    // Resource-load errors stay with the stale-chunk rescue, not the log.
    expect(block).toContain('event.target.tagName');
  });
});

describe('service worker loading/freshness tuning (v120)', () => {
  it('serves the cached shell after 2.5s on a hung/slow network, not 4s', () => {
    expect(sw).toContain('const NAV_TIMEOUT_MS = 900;');
  });

  it('revalidates the small audio/content indexes in 15 min, chunks stay 6h', () => {
    expect(sw).toContain('const INDEX_MAX_AGE_MS = 15 * 60 * 1000;');
    expect(sw).toContain('const CONTENT_MAX_AGE_MS = 6 * 60 * 60 * 1000;');
    // The index route must win over the generic /content/ route, or
    // content/manifest.json falls back to the 6h window and newly
    // published verified narration stays invisible for hours.
    const indexRoute = sw.indexOf("url.pathname.endsWith('/audio/index.json')");
    const contentRoute = sw.indexOf("url.pathname.includes('/content/')");
    expect(indexRoute).toBeGreaterThan(-1);
    expect(contentRoute).toBeGreaterThan(indexRoute);
    expect(sw).toContain("url.pathname.endsWith('/content/manifest.json')");
  });
});
