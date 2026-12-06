/**
 * Phase 8: a failed content chunk is not cached as empty — the next
 * attempt retries, so reconnecting fixes a lesson without an app
 * restart. In-flight loads are de-duplicated.
 */
import { createRepository } from './repository-core';

describe('repository chunk loading', () => {
  it('does not cache a failed chunk; retry succeeds', async () => {
    let attempts = 0;
    const repo = createRepository({
      1: async () => {
        attempts += 1;
        if (attempts === 1) throw new Error('offline');
        return { lessons: [{ id: 'NV-L01-001' } as never], quizzes: [] };
      },
    });
    expect(await repo.ensureLevel(1)).toBe(false);
    expect(repo.isLevelLoaded(1)).toBe(false);
    expect(await repo.ensureLevel(1)).toBe(true);
    expect(repo.isLevelLoaded(1)).toBe(true);
    expect(repo.findLesson('NV-L01-001')?.id).toBe('NV-L01-001');
    expect(attempts).toBe(2);
  });

  it('de-duplicates in-flight loads', async () => {
    let calls = 0;
    const repo = createRepository({
      2: async () => {
        calls += 1;
        await new Promise((resolve) => setTimeout(resolve, 5));
        return { lessons: [], quizzes: [] };
      },
    });
    const [a, b] = await Promise.all([repo.ensureLevel(2), repo.ensureLevel(2)]);
    expect(a).toBe(true);
    expect(b).toBe(true);
    expect(calls).toBe(1);
  });

  it('unknown level reports not loaded', async () => {
    const repo = createRepository({});
    expect(await repo.ensureLevel(99)).toBe(false);
  });
});
