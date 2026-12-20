/**
 * Bundle-size budget guard (scripts/bundle-budget.mjs).
 *
 * The script is plain ESM Node with no build step, so it is exercised
 * the way a publish pipeline would run it: as a child process against
 * fixture dist/ trees. Pins the contract that protects learners on
 * mobile data — a build over budget fails loudly (exit 1), and a
 * missing/invalid export is an error (exit 2), never a silent pass.
 */
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const SCRIPT = join(__dirname, '..', '..', 'scripts', 'bundle-budget.mjs');
const ENTRY = 'AppEntry-0123456789abcdef.js';

type Run = { status: number; stdout: string; stderr: string };

function runBudget(distDir: string, extra: string[] = []): Run {
  try {
    const stdout = execFileSync(process.execPath, [SCRIPT, '--dist', distDir, ...extra], {
      encoding: 'utf8',
    });
    return { status: 0, stdout, stderr: '' };
  } catch (e) {
    const err = e as { status?: number; stdout?: string; stderr?: string };
    return { status: err.status ?? -1, stdout: err.stdout ?? '', stderr: err.stderr ?? '' };
  }
}

/** Build a fixture dist/ with the given chunk name -> byte size map. */
function fixtureDist(chunks: Record<string, number>): string {
  const dist = mkdtempSync(join(tmpdir(), 'nv-bundle-budget-'));
  const chunkDir = join(dist, '_expo', 'static', 'js', 'web');
  mkdirSync(chunkDir, { recursive: true });
  for (const [name, bytes] of Object.entries(chunks)) {
    // Incompressible-ish filler so the gzip budget behaves like real JS
    // rather than collapsing to near-zero.
    const buf = Buffer.alloc(bytes);
    for (let i = 0; i < bytes; i += 1) buf[i] = (i * 31 + (i >> 8)) & 0xff;
    writeFileSync(join(chunkDir, name), buf);
  }
  return dist;
}

describe('bundle-budget guard', () => {
  const dirs: string[] = [];
  const make = (chunks: Record<string, number>) => {
    const dir = fixtureDist(chunks);
    dirs.push(dir);
    return dir;
  };
  afterAll(() => dirs.forEach((d) => rmSync(d, { recursive: true, force: true })));

  it('passes a build within every budget and reports each line', () => {
    const dist = make({
      [ENTRY]: 400_000,
      'HomeScreen-aaaa.js': 50_000,
      'authoredA-bbbb.js': 900_000,
    });
    const run = runBudget(dist);
    expect(run.status).toBe(0);
    expect(run.stdout).toContain('OK   entry bundle (raw)');
    expect(run.stdout).not.toContain('OVER');
  });

  it('fails (exit 1) when the entry bundle crosses its budget', () => {
    const dist = make({ [ENTRY]: 5_000_000, 'HomeScreen-aaaa.js': 10_000 });
    const run = runBudget(dist);
    expect(run.status).toBe(1);
    expect(run.stdout).toContain('OVER entry bundle (raw)');
  });

  it('fails when the background prefetch set grows past its budget', () => {
    // 9 screen chunks at the 128 KiB prefetch cap = 1,179,648 B of
    // background traffic, over the 1,050,000 B budget — the Phase 67
    // starvation failure mode, caught before publish.
    const chunks: Record<string, number> = { [ENTRY]: 100_000 };
    for (let i = 0; i < 9; i += 1) chunks[`Screen${i}Screen-cccc${i}.js`] = 128 * 1024;
    const run = runBudget(make(chunks));
    expect(run.status).toBe(1);
    expect(run.stdout).toContain('OVER prefetch screen chunks');
    // A screen chunk above the cap is on-demand only, not prefetch:
    // swapping the set for one big screen chunk must not trip it.
    const bigOnly = runBudget(make({ [ENTRY]: 100_000, 'HugeScreen-dddd.js': 1_500_000 }));
    expect(bigOnly.stdout).not.toContain('OVER prefetch');
  });

  it('treats a missing export as an error (exit 2), never a pass', () => {
    const run = runBudget(join(tmpdir(), 'nv-bundle-budget-does-not-exist'));
    expect(run.status).toBe(2);
    expect(run.stderr).toContain('run the web export first');
  });

  it('treats zero or multiple entry chunks as an invalid export (exit 2)', () => {
    expect(runBudget(make({ 'HomeScreen-aaaa.js': 10_000 })).status).toBe(2);
    const two = runBudget(make({ [ENTRY]: 10_000, 'AppEntry-fedcba9876543210.js': 10_000 }));
    expect(two.status).toBe(2);
    expect(two.stderr).toContain('exactly one AppEntry');
  });

  it('emits machine-readable JSON with --json', () => {
    const dist = make({ [ENTRY]: 100_000 });
    const run = runBudget(dist, ['--json']);
    expect(run.status).toBe(0);
    const report = JSON.parse(run.stdout) as {
      ok: boolean;
      entry: string;
      results: Array<{ id: string; actual: number; limit: number; ok: boolean }>;
    };
    expect(report.ok).toBe(true);
    expect(report.entry).toBe(ENTRY);
    expect(report.results.map((r) => r.id)).toEqual([
      'entry-raw',
      'entry-gzip',
      'total-js',
      'largest-lazy',
      'prefetch-total',
    ]);
    for (const r of report.results) expect(r.actual).toBeLessThanOrEqual(r.limit);
  });
});
