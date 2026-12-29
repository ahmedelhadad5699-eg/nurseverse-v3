#!/usr/bin/env node
/**
 * Bundle-size budget guard: measures a finished web export (dist/) and
 * fails when a size that learners pay for on mobile data crosses its
 * budget. Read-only: it never writes to dist/.
 *
 * Why this exists: scripts/bundle-audit.mjs guards the split invariants
 * from source (no full-catalog imports, lazy registry counts, Lucide
 * deep imports), but nothing measured the actual bytes. The entry
 * bundle is the critical path to first paint, so one stray eager
 * import could quietly tax every first visit on 4G with no failing
 * check anywhere.
 *
 * Budgets ratcheted 2026-12-11 after setting Metro's Terser
 * `ascii_only: false` in metro.config.js (literal UTF-8 Arabic instead
 * of 6-byte `\uXXXX` escapes; the exported HTML is charset=utf-8).
 * Measured export that day, before -> after: entry 3,453,694 ->
 * 2,918,636 B raw / 851,345 -> 827,870 B gzip; 56 JS chunks,
 * 22,969,504 -> 13,891,452 B total; largest non-entry chunk
 * 1,848,303 -> 957,170 B. Prefetch rose 908,773 -> 934,089 B
 * (35 -> 36 chunks) only because DoctorChannelsScreen shrank under
 * the 128 KiB prefetch cap and joined the set. Limits below are the
 * new actuals plus ~8-12% headroom, not aspirational targets: a
 * breach means "stop and explain", and raising a budget is a
 * deliberate, reviewed edit to this file with the reason recorded.
 *
 * Usage:
 *   node scripts/bundle-budget.mjs [--dist <dir>] [--json]
 * Exit codes: 0 = within budget, 1 = over budget,
 *             2 = dist missing/invalid (no export to measure).
 * Run it after `expo export` + scripts/patch-web-html.mjs, before
 * publishing (`build:web` already ends with this check).
 */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { gzipSync } from 'node:zlib';

// Mirrors PREFETCH_MAX_BYTES in scripts/patch-web-html.mjs: only
// screen chunks at or under this size are background-prefetched, so
// their total is the background traffic a first visit pays.
const PREFETCH_MAX_CHUNK_BYTES = 128 * 1024;

export const BUDGETS = [
  // Entry raw: actual 2,918,636 B (+7.9% headroom); also keeps real
  // margin under the ~4.95 MB publish limit noted in bundle-audit.mjs.
  { id: 'entry-raw', label: 'entry bundle (raw)', limit: 3_150_000 },
  // Entry gzip: actual 906,411 B at v149 (Ahmed's logo/icon + colours
  // + development gate grew the entry past the old 900k cap; raised
  // ~5% with the reason recorded, per this script's own rule). What
  // GitHub Pages actually transfers (gzip) to first paint.
  { id: 'entry-gzip', label: 'entry bundle (gzip)', limit: 950_000 },
  // All JS chunks: actual 13,891,452 B (+8.0%). Total code a
  // fully-exploring learner downloads.
  { id: 'total-js', label: 'all JS chunks (raw)', limit: 15_000_000 },
  // Largest lazy chunk: actual 957,170 B (+9.7%). Worst single
  // tap-to-screen wait (today the authored* question-depth chunks,
  // loaded on demand only).
  { id: 'largest-lazy', label: 'largest non-entry chunk (raw)', limit: 1_050_000 },
  // Background prefetch set: actual 934,089 B / 36 chunks (+12.4%).
  // Must stay a light warm-up, never the ~17.8 MB starvation failure
  // of the pre-Phase-67 prefetch.
  { id: 'prefetch-total', label: 'prefetch screen chunks <=128KiB (raw total)', limit: 1_050_000 },
];

function fail(message) {
  console.error(`bundle-budget: ${message}`);
  process.exit(2);
}

export function measureDist(distDir) {
  const chunkDir = join(distDir, '_expo', 'static', 'js', 'web');
  if (!existsSync(chunkDir)) {
    fail(`${chunkDir} not found — run the web export first (nothing measured, not a pass)`);
  }
  const chunks = readdirSync(chunkDir)
    .filter((f) => f.endsWith('.js'))
    .map((f) => ({ name: f, bytes: statSync(join(chunkDir, f)).size }));
  const entries = chunks.filter((c) => /^AppEntry-[0-9a-f]+\.js$/.test(c.name));
  if (entries.length !== 1) {
    fail(`expected exactly one AppEntry-*.js in ${chunkDir}, found ${entries.length}`);
  }
  const entry = entries[0];
  const entryGzip = gzipSync(readFileSync(join(chunkDir, entry.name))).length;
  const lazy = chunks.filter((c) => c !== entry);
  const prefetch = chunks.filter(
    (c) => c.name.includes('Screen-') && c.bytes <= PREFETCH_MAX_CHUNK_BYTES,
  );
  const actual = {
    'entry-raw': entry.bytes,
    'entry-gzip': entryGzip,
    'total-js': chunks.reduce((sum, c) => sum + c.bytes, 0),
    'largest-lazy': lazy.reduce((max, c) => Math.max(max, c.bytes), 0),
    'prefetch-total': prefetch.reduce((sum, c) => sum + c.bytes, 0),
  };
  return {
    entry: entry.name,
    chunkCount: chunks.length,
    prefetchCount: prefetch.length,
    results: BUDGETS.map((b) => ({ ...b, actual: actual[b.id], ok: actual[b.id] <= b.limit })),
  };
}

function main(argv) {
  let distDir = 'dist';
  let json = false;
  for (let i = 0; i < argv.length; i += 1) {
    if (argv[i] === '--dist') distDir = argv[++i] ?? fail('--dist needs a directory');
    else if (argv[i] === '--json') json = true;
    else fail(`unknown argument: ${argv[i]}`);
  }
  const report = measureDist(distDir);
  const over = report.results.filter((r) => !r.ok);
  if (json) {
    console.log(JSON.stringify({ dist: distDir, ...report, ok: over.length === 0 }, null, 2));
  } else {
    console.log(
      `bundle budget (${distDir}): entry ${report.entry}, ${report.chunkCount} JS chunks, ` +
        `${report.prefetchCount} prefetch chunks`,
    );
    for (const r of report.results) {
      const pct = ((r.actual / r.limit) * 100).toFixed(1);
      console.log(
        `  ${r.ok ? 'OK  ' : 'OVER'} ${r.label}: ${r.actual.toLocaleString('en-US')} / ` +
          `${r.limit.toLocaleString('en-US')} B (${pct}%)`,
      );
    }
    if (over.length > 0) {
      console.log(
        'Over budget: shrink the bundle (lazy-load / split) or raise the budget in ' +
          'scripts/bundle-budget.mjs with the reason recorded. Do not publish past this silently.',
      );
    }
  }
  process.exit(over.length === 0 ? 0 : 1);
}

// Only run as a CLI, so tests/tools can import BUDGETS/measureDist.
if (process.argv[1] && import.meta.url === new URL(`file://${process.argv[1]}`).href) {
  main(process.argv.slice(2));
}
