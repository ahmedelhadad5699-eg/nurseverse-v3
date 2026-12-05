// Build the per-level content files the app fetches on demand.
//
// The curriculum content used to be compiled into the JavaScript bundle, so the
// first download carried every lesson and every quiz set (17.4MB of source,
// 25MB of bundle). It is now written out as one JSON file per level, and the app
// fetches the level a student is actually studying.
//
//   npx tsx scripts/build-content-json.mjs
//
// Output: public/content/level-XX.json  ({ level, lessons: [...], quizzes: [...] })
//         public/content/index.json     (level -> counts, and the totals)
import { mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ALL_LESSONS, ALL_QUIZ_SETS } from '../src/data/catalog';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = join(here, '..', 'public', 'content');

rmSync(outDir, { recursive: true, force: true });
mkdirSync(outDir, { recursive: true });

const levels = new Map();
function bucket(level) {
  if (!levels.has(level)) levels.set(level, { lessons: [], quizzes: [] });
  return levels.get(level);
}

for (const lesson of ALL_LESSONS) bucket(lesson.level).lessons.push(lesson);
for (const set of ALL_QUIZ_SETS) bucket(set.level).quizzes.push(set);

const index = { version: 1, generatedAt: new Date().toISOString(), levels: [] };

let totalBytes = 0;
const rows = [];
for (const level of [...levels.keys()].sort((a, b) => a - b)) {
  const body = levels.get(level);
  const json = JSON.stringify({ level, lessons: body.lessons, quizzes: body.quizzes });
  const name = `level-${String(level).padStart(2, '0')}.json`;
  writeFileSync(join(outDir, name), json);
  const bytes = Buffer.byteLength(json);
  totalBytes += bytes;
  rows.push({ level, lessons: body.lessons.length, quizzes: body.quizzes.length, bytes });
  index.levels.push({ level, lessons: body.lessons.length, quizzes: body.quizzes.length, file: name, bytes });
}

index.totalLessons = ALL_LESSONS.length;
index.totalQuizzes = ALL_QUIZ_SETS.length;
writeFileSync(join(outDir, 'index.json'), JSON.stringify(index, null, 2));

console.log(`levels written: ${rows.length}`);
for (const row of rows) {
  console.log(`  level ${String(row.level).padStart(2)}: ${row.lessons} lessons, ${row.quizzes} quiz sets, ${(row.bytes / 1024).toFixed(1)} KB`);
}
console.log(`total: ${ALL_LESSONS.length} lessons, ${ALL_QUIZ_SETS.length} quiz sets, ${(totalBytes / 1024 / 1024).toFixed(2)} MB of JSON`);
