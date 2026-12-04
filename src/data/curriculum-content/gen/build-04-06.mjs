// NurseVerse V3 — Stage C runner for Levels 4–6.
//
// Reuses gen/build.mjs, the same validator and generator that produced Levels
// 7–12, so Levels 4–6 are held to an identical structural contract: four
// bilingual sections with three key points each, twelve NCLEX-style questions
// with four options and EN+AR explanations, and standards cited as "aligned to,
// not certified by". This runner only registers the level counts, which come
// from the curriculum index in src/data/curriculum/level-04..06.ts.
//
// Usage: node build-04-06.mjs 04 [05 06]
import { fileURLToPath } from 'node:url';
import { EXPECTED, build } from './build.mjs';

Object.assign(EXPECTED, { '04': 42, '05': 44, '06': 42 });

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  for (const nn of process.argv.slice(2)) {
    const r = await build(nn);
    console.log(
      `L${nn}: ${r.lessons} lessons, ${r.questions} questions, complete=${r.complete}` +
        (r.complete ? '' : ` missing ${r.missing.length}`),
    );
  }
}
