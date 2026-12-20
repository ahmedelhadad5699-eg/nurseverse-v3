#!/usr/bin/env node
/**
 * Live-site smoke check for the published NurseVerse V3 web build.
 *
 * Read-only and dependency-free (Node >= 18 global fetch only): it never
 * writes anything and needs no secrets, so it can run locally after a
 * publish, from any shell, before telling learners a build is live.
 *
 * What it verifies against the live origin (not dist/ on disk):
 *   1. index page returns 200 HTML;
 *   2. the Content-Security-Policy <meta> is present (GitHub Pages
 *      cannot set headers, so the meta tag is the whole policy);
 *   3. the AppEntry bundle referenced by index.html exists, and its
 *      hash matches window.__nvBuild stamped into the same HTML
 *      (a mismatch means a half-published / stale shell);
 *   4. every JS chunk index.html references or background-prefetches
 *      (the nv-prefetch-chunks list injected by
 *      scripts/patch-web-html.mjs) returns 200 — a 404 here is the
 *      blank-screen failure learners hit when a publish deletes
 *      chunks an old shell still asks for;
 *   5. every URL in the service worker PRECACHE list returns 200
 *      (entry + font + logo; a miss breaks offline first relaunch);
 *   6. sw.js returns 200 and its SHELL_CACHE / CONTENT_CACHE names
 *      are extracted and reported (compare with the release you
 *      meant to publish);
 *   7. terms.html and privacy.html return 200;
 *   8. build-version.json agrees with the index __nvBuild stamp and
 *      the sw SHELL_CACHE version (a mismatch is a half-published
 *      release: new shell/worker live, old index still served —
 *      exactly the v99 partial publish of 2026-12-20, which checks
 *      1-7 all passed while learners still loaded the v97 entry).
 *
 * index/sw/legal are fetched with a cache-busting query by default:
 * GitHub Pages sends max-age=600, so a plain fetch right after a
 * publish can read the previous shell from cache and "verify" the
 * old build. Hashed chunks are immutable and fetched as-is.
 * Pass --no-cache-bust to check exactly what a cached visitor gets.
 *
 * Usage:
 *   node scripts/live-smoke.mjs [--base <url>] [--timeout <ms>]
 *                               [--no-cache-bust] [--json]
 *   LIVE_SMOKE_BASE=<url> node scripts/live-smoke.mjs
 * Exit codes: 0 = all checks pass, 1 = a check failed,
 *             2 = bad arguments (nothing was checked).
 */
import process from 'node:process';

const DEFAULT_BASE = 'https://ahmedelhadad5699-eg.github.io/nurseverse-v3/';
const DEFAULT_TIMEOUT_MS = 20_000;
const CHUNK_CONCURRENCY = 8;

function usageError(message) {
  console.error(`live-smoke: ${message}`);
  console.error(
    'usage: node scripts/live-smoke.mjs [--base <url>] [--timeout <ms>] [--no-cache-bust] [--json]',
  );
  process.exit(2);
}

function parseArgs(argv) {
  const opts = {
    base: process.env.LIVE_SMOKE_BASE || DEFAULT_BASE,
    timeoutMs: DEFAULT_TIMEOUT_MS,
    cacheBust: true,
    json: false,
  };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--base') opts.base = argv[++i] ?? usageError('--base needs a URL');
    else if (arg === '--timeout') {
      opts.timeoutMs = Number(argv[++i]);
      if (!Number.isFinite(opts.timeoutMs) || opts.timeoutMs <= 0) {
        usageError('--timeout needs a positive number of milliseconds');
      }
    } else if (arg === '--no-cache-bust') opts.cacheBust = false;
    else if (arg === '--json') opts.json = true;
    else if (arg === '--help' || arg === '-h') {
      console.log(
        'usage: node scripts/live-smoke.mjs [--base <url>] [--timeout <ms>] [--no-cache-bust] [--json]',
      );
      process.exit(0);
    } else usageError(`unknown argument: ${arg}`);
  }
  let base;
  try {
    base = new URL(opts.base);
  } catch {
    usageError(`--base is not a valid URL: ${opts.base}`);
  }
  if (!base.pathname.endsWith('/')) base.pathname += '/';
  opts.base = base;
  return opts;
}

async function fetchWithTimeout(url, { timeoutMs, method = 'GET' }) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, {
      method,
      redirect: 'follow',
      signal: controller.signal,
      headers: { 'user-agent': 'nurseverse-live-smoke/1.0', accept: '*/*' },
    });
  } finally {
    clearTimeout(timer);
  }
}

function describeError(err) {
  if (err?.name === 'AbortError') return 'timed out';
  return err?.cause?.message || err?.message || String(err);
}

/** HEAD a chunk; fall back to a 1-byte ranged GET if HEAD is refused. */
async function checkUrl(url, timeoutMs) {
  try {
    let res = await fetchWithTimeout(url, { timeoutMs, method: 'HEAD' });
    if (res.status === 405 || res.status === 501) {
      res = await fetchWithTimeout(url, { timeoutMs, method: 'GET' });
      await res.body?.cancel().catch(() => {});
    }
    const length = Number(res.headers.get('content-length'));
    return {
      url: url.toString(),
      status: res.status,
      bytes: Number.isFinite(length) && length > 0 ? length : null,
      ok: res.status === 200,
    };
  } catch (err) {
    return { url: url.toString(), status: null, bytes: null, ok: false, error: describeError(err) };
  }
}

async function checkUrls(urls, timeoutMs) {
  const results = new Array(urls.length);
  let next = 0;
  async function worker() {
    while (next < urls.length) {
      const i = next;
      next += 1;
      results[i] = await checkUrl(urls[i], timeoutMs);
      // One retry on a network-level failure only (status null): a
      // dropped connection to a 3 MB entry chunk ('other side
      // closed') false-failed the whole publish check in v91, while
      // a real 404 is deterministic and must fail at once.
      if (!results[i].ok && results[i].status === null) {
        results[i] = await checkUrl(urls[i], timeoutMs);
      }
    }
  }
  await Promise.all(
    Array.from({ length: Math.min(CHUNK_CONCURRENCY, urls.length) }, () => worker()),
  );
  return results;
}

function extractJsonArray(source, pattern) {
  const match = source.match(pattern);
  if (!match) return null;
  try {
    const parsed = JSON.parse(match[1]);
    return Array.isArray(parsed) ? parsed.filter((v) => typeof v === 'string') : null;
  } catch {
    return null;
  }
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  const startedAt = new Date();
  const checks = [];
  const record = (name, ok, detail) => checks.push({ name, ok, detail });
  const bust = (url) => {
    if (!opts.cacheBust) return url;
    const u = new URL(url);
    u.searchParams.set('nv-smoke', String(Date.now()));
    return u;
  };
  const resolve = (ref) => new URL(ref, opts.base);

  // 1-4. Index, CSP, AppEntry, referenced + prefetched chunks.
  let html = null;
  let buildStamp = null;
  try {
    const res = await fetchWithTimeout(bust(opts.base), { timeoutMs: opts.timeoutMs });
    html = await res.text();
    const type = res.headers.get('content-type') || '';
    record(
      'index 200',
      res.status === 200 && /text\/html/.test(type),
      `${opts.base} -> ${res.status} ${type || '(no content-type)'}, ${html.length} chars`,
    );
    if (res.status !== 200) html = null;
  } catch (err) {
    record('index 200', false, `${opts.base} -> ${describeError(err)}`);
  }

  if (html) {
    // The policy itself contains single quotes ('self'), so the
    // attribute value must be captured as double-quoted (the form
    // patch-web-html.mjs emits), not as [^"']+.
    const csp =
      html.match(/<meta[^>]+http-equiv="Content-Security-Policy"[^>]*content="([^"]+)"/i) ||
      html.match(/<meta[^>]+content="([^"]+)"[^>]*http-equiv="Content-Security-Policy"/i);
    record(
      'CSP meta present',
      Boolean(csp) && /default-src\s+'self'/.test(csp[1]),
      csp
        ? `${csp[1].split(';').filter(Boolean).length} directives`
        : 'no Content-Security-Policy meta tag',
    );

    const entryMatch = html.match(/AppEntry-([0-9a-f]+)\.js/);
    // Stamp is '<entryHash>-v<shell>' since the v90 shell suffix; the
    // hash group must still equal the AppEntry hash (v92 fix: the old
    // regex demanded the closing quote right after the hash and
    // false-failed every shell-suffixed build as 'no stamp').
    const buildMatch = html.match(/__nvBuild\s*=\s*'([0-9a-f]+(?:-v\d+)?)'/);
    buildStamp = buildMatch?.[1] ?? null;
    record(
      'AppEntry referenced',
      Boolean(entryMatch),
      entryMatch ? `AppEntry-${entryMatch[1]}.js` : 'no AppEntry-*.js in index.html',
    );
    if (entryMatch && buildMatch) {
      record(
        '__nvBuild matches AppEntry hash',
        buildMatch[1].split('-v')[0] === entryMatch[1],
        `__nvBuild=${buildMatch[1]} AppEntry=${entryMatch[1]}`,
      );
    } else if (entryMatch) {
      record('__nvBuild matches AppEntry hash', false, 'no __nvBuild stamp in index.html');
    }

    const referenced = [...html.matchAll(/(?:src|href)=["']([^"']+\.js(?:\?[^"']*)?)["']/g)].map(
      (m) => m[1],
    );
    const prefetched =
      extractJsonArray(html, /nv-prefetch-chunks[\s\S]*?var urls=(\[[\s\S]*?\]);/) ?? [];
    record(
      'prefetch list present',
      prefetched.length > 0,
      prefetched.length > 0
        ? `${prefetched.length} screen chunks prefetched`
        : 'no nv-prefetch-chunks list (lazy screens lose background warm-up)',
    );
    const chunkUrls = [...new Set([...referenced, ...prefetched])].map(resolve);
    const chunkResults = await checkUrls(chunkUrls, opts.timeoutMs);
    const badChunks = chunkResults.filter((r) => !r.ok);
    const chunkBytes = chunkResults.reduce((sum, r) => sum + (r.bytes ?? 0), 0);
    record(
      'referenced + prefetched JS chunks 200',
      badChunks.length === 0 && chunkResults.length > 0,
      badChunks.length === 0
        ? `${chunkResults.length} chunks OK (${chunkBytes.toLocaleString('en-US')} B by content-length)`
        : `${badChunks.length}/${chunkResults.length} failed: ` +
            badChunks.map((r) => `${r.url} -> ${r.status ?? r.error}`).join('; '),
    );
  } else {
    record('CSP meta present', false, 'skipped: index unavailable');
    record('referenced + prefetched JS chunks 200', false, 'skipped: index unavailable');
  }

  // 5-6. Service worker: cache versions + precache targets.
  let swText = null;
  let shellCache = null;
  try {
    const swUrl = bust(resolve('sw.js'));
    const res = await fetchWithTimeout(swUrl, { timeoutMs: opts.timeoutMs });
    swText = await res.text();
    record(
      'sw.js 200',
      res.status === 200,
      `${resolve('sw.js')} -> ${res.status}, ${swText.length} chars`,
    );
    if (res.status !== 200) swText = null;
  } catch (err) {
    record('sw.js 200', false, `${resolve('sw.js')} -> ${describeError(err)}`);
  }

  if (swText) {
    const shell = (shellCache = swText.match(/SHELL_CACHE\s*=\s*'([^']+)'/)?.[1] ?? null);
    const content = swText.match(/CONTENT_CACHE\s*=\s*'([^']+)'/)?.[1] ?? null;
    record(
      'sw cache versions',
      Boolean(shell && content),
      `SHELL_CACHE=${shell ?? '(not found)'} CONTENT_CACHE=${content ?? '(not found)'}`,
    );
    const precache = extractJsonArray(swText, /const PRECACHE\s*=\s*(\[[\s\S]*?\]);/) ?? [];
    if (precache.length === 0) {
      record('sw precache URLs 200', false, 'PRECACHE list empty or unparseable in live sw.js');
    } else {
      const results = await checkUrls(precache.map(resolve), opts.timeoutMs);
      const bad = results.filter((r) => !r.ok);
      record(
        'sw precache URLs 200',
        bad.length === 0,
        bad.length === 0
          ? `${results.length} precache URLs OK`
          : `${bad.length}/${results.length} failed: ` +
              bad.map((r) => `${r.url} -> ${r.status ?? r.error}`).join('; '),
      );
    }
  } else {
    record('sw cache versions', false, 'skipped: sw.js unavailable');
    record('sw precache URLs 200', false, 'skipped: sw.js unavailable');
  }

  // 7. Legal pages.
  for (const page of ['terms.html', 'privacy.html']) {
    try {
      const res = await fetchWithTimeout(bust(resolve(page)), { timeoutMs: opts.timeoutMs });
      await res.body?.cancel().catch(() => {});
      record(`${page} 200`, res.status === 200, `${resolve(page)} -> ${res.status}`);
    } catch (err) {
      record(`${page} 200`, false, `${resolve(page)} -> ${describeError(err)}`);
    }
  }

  // 8. build-version.json vs index stamp vs sw shell version.
  try {
    const res = await fetchWithTimeout(bust(resolve('build-version.json')), {
      timeoutMs: opts.timeoutMs,
    });
    const bv = res.status === 200 ? await res.json().catch(() => null) : null;
    const shellVer = shellCache?.match(/-shell-(v\d+)$/)?.[1] ?? null;
    const ok = Boolean(bv?.build && bv?.shell) && bv.build === buildStamp && bv.shell === shellVer;
    record(
      'build-version matches index + sw',
      ok,
      `build-version=${bv ? `${bv.build}/${bv.shell}` : `unavailable (${res.status})`} ` +
        `index __nvBuild=${buildStamp ?? '(none)'} sw shell=${shellVer ?? '(none)'}` +
        (ok ? '' : ' — half-published or stale shell, do not claim this build live'),
    );
  } catch (err) {
    record('build-version matches index + sw', false, describeError(err));
  }

  // 9. Narration index state. Empty is NOT automatically a wipe:
  // narration was deliberately withdrawn 2026-12-10 (gh-pages fe07b54)
  // because batch-split tracks taught the wrong lesson, and a guard
  // keeps withdrawing tracks that are not on the verified allowlist.
  // Never "restore" recovered tracks to make this pass — only tracks
  // verified against their own lesson may be published. This check
  // fails while narration is off so nobody claims it live.
  try {
    const res = await fetchWithTimeout(bust(resolve('audio/index.json')), {
      timeoutMs: opts.timeoutMs,
    });
    const idx = res.status === 200 ? await res.json().catch(() => null) : null;
    let tracks = 0;
    if (idx && typeof idx === 'object') {
      for (const e of Object.values(idx)) {
        if (e?.en) tracks += 1;
        if (e?.ar) tracks += 1;
      }
    }
    const min = Number(process.env.NV_AUDIO_MIN_TRACKS || 1000);
    record(
      'narration audio index not empty',
      tracks >= min,
      `${idx ? Object.keys(idx).length : 0} lessons / ${tracks} tracks (min ${min})` +
        (tracks >= min
          ? ''
          : ' — narration off/withdrawn; publish verified-allowlist tracks only, never recovered unverified audio'),
    );
    // 10. Sampled track files must actually exist (2026-12-20: index
    // restored to 1299 tracks while the .b64 files were not on
    // gh-pages — the index check alone passed over dead audio).
    const refs = [];
    if (idx && typeof idx === 'object') {
      for (const e of Object.values(idx)) {
        if (e?.en) refs.push(e.en);
        if (e?.ar) refs.push(e.ar);
      }
    }
    refs.sort();
    const sample = [
      ...new Set([refs[0], refs[Math.floor(refs.length / 2)], refs[refs.length - 1]]),
    ].filter(Boolean);
    const missing = [];
    for (const ref of sample) {
      const r = await fetchWithTimeout(bust(resolve(ref)), {
        timeoutMs: opts.timeoutMs,
        method: 'HEAD',
      }).catch(() => null);
      if (!r || r.status !== 200) missing.push(`${ref} (${r ? r.status : 'fetch failed'})`);
    }
    record(
      'narration track files exist (sample)',
      sample.length > 0 && missing.length === 0,
      sample.length === 0
        ? 'no tracks in index to sample'
        : missing.length === 0
          ? `${sample.length} sampled tracks 200 (first/middle/last of ${refs.length})`
          : `missing: ${missing.join(', ')} — index points at absent files; do not claim narration live`,
    );
  } catch (err) {
    record('narration audio index not empty', false, describeError(err));
  }

  const failed = checks.filter((c) => !c.ok);
  if (opts.json) {
    console.log(
      JSON.stringify(
        {
          base: opts.base.toString(),
          checkedAt: startedAt.toISOString(),
          cacheBust: opts.cacheBust,
          ok: failed.length === 0,
          checks,
        },
        null,
        2,
      ),
    );
  } else {
    console.log(
      `live smoke: ${opts.base} (${startedAt.toISOString()}, cache-bust ${opts.cacheBust ? 'on' : 'off'})`,
    );
    for (const check of checks) {
      console.log(`  ${check.ok ? 'PASS' : 'FAIL'}  ${check.name} — ${check.detail}`);
    }
    console.log(
      failed.length === 0
        ? `live smoke: ALL ${checks.length} CHECKS PASS`
        : `live smoke: ${failed.length}/${checks.length} CHECKS FAILED (${failed.map((c) => c.name).join(', ')})`,
    );
  }
  process.exit(failed.length === 0 ? 0 : 1);
}

main().catch((err) => {
  console.error(`live-smoke: unexpected error: ${describeError(err)}`);
  process.exit(1);
});
