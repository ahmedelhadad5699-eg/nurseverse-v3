// Every lesson row in the generated catalog must carry the level a learner
// sees. Lesson bodies are fetched through the LESSON_LEVEL chunk map (original
// chunk numbers, still asserted below), so the row's level field is free to be
// the teaching-order number the whole app displays.
//
// When it held the lesson's position inside its level instead, the app fetched
// the wrong chunk, found nothing, and showed an empty "indexed in the
// curriculum" page: 434 of the 718 curriculum lessons were unreadable.
//
// This reads the generated file as text on purpose: it is the generator's
// output that has to be right, and the index module reshapes the rows.

import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { newLevel } from './curriculum/levels';

const source = readFileSync(join(__dirname, 'catalog-index.ts'), 'utf8');

function lessonRows(): { id: string; number: number; level: number }[] {
  return [...source.matchAll(/^\s*\["(NV-L\d\d-\d+)",\s*(\d+),\s*(\d+),/gm)].map((m) => ({
    id: m[1],
    number: Number(m[2]),
    level: Number(m[3]),
  }));
}

function chunkLevels(): Record<string, number> {
  const block = source.slice(source.indexOf('export const LESSON_LEVEL'));
  const map: Record<string, number> = {};
  for (const m of block.matchAll(/"([^"]+)":\s*(\d+)/g)) map[m[1]] = Number(m[2]);
  return map;
}

describe('generated catalog levels', () => {
  const rows = lessonRows();
  const chunks = chunkLevels();

  it('has a row for every curriculum lesson', () => {
    expect(rows.length).toBe(718);
  });

  it('labels each row with the teaching-order number of the chunk it loads from', () => {
    const wrong = rows
      .filter((row) => chunks[row.id] !== undefined && newLevel(chunks[row.id]) !== row.level)
      .map((row) => `${row.id} row says ${row.level}, chunk ${chunks[row.id]} -> ${newLevel(chunks[row.id])}`);
    expect(wrong).toEqual([]);
  });

  it('labels each row with the teaching-order number its own id names', () => {
    const wrong = rows
      .filter((row) => newLevel(Number(row.id.split('-')[1].replace(/^L/, ''))) !== row.level)
      .map((row) => `${row.id} says ${row.level}`);
    expect(wrong).toEqual([]);
  });

  it('still records the original chunk number for every lesson', () => {
    const missing = rows.filter((row) => chunks[row.id] === undefined).map((row) => row.id);
    expect(missing).toEqual([]);
  });
});
