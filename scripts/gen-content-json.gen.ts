/**
 * Writes the curriculum chunks as JSON for the web build:
 *   public/content/chunk-0.json ... chunk-18.json
 * Expo copies `public/` into the export, and `src/content/repository.web.ts`
 * fetches the chunks on demand instead of shipping them inside the JS bundle.
 *
 * Run with:
 *   NODE_OPTIONS=--experimental-vm-modules npx jest --testMatch '**\/scripts/*.gen.ts'
 */
import fs from 'fs';
import path from 'path';

import { LOADERS, LEVEL_NUMBERS } from '../src/content/loaders';

const OUT_DIR = path.join(__dirname, '..', 'public', 'content');

test('generate public/content/chunk-N.json', async () => {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const sizes: { level: number; bytes: number }[] = [];
  for (const level of [0, ...LEVEL_NUMBERS]) {
    // Phase 20: LOADERS apply the enrichment overlay (deepening
    // sections etc.), so web chunks carry the same merged lessons
    // learners see natively — previously chunks missed enrichment.
    const bundle = await LOADERS[level]();
    const json = JSON.stringify({ level, lessons: bundle.lessons, quizzes: bundle.quizzes });
    fs.writeFileSync(path.join(OUT_DIR, `chunk-${level}.json`), json);
    sizes.push({ level, bytes: Buffer.byteLength(json) });
  }
  fs.writeFileSync(
    path.join(OUT_DIR, 'manifest.json'),
    JSON.stringify({ chunks: sizes, totalBytes: sizes.reduce((sum, item) => sum + item.bytes, 0) }, null, 1),
  );
  // eslint-disable-next-line no-console
  console.log('content json written', sizes.map((s) => `${s.level}:${Math.round(s.bytes / 1024)}kB`).join(' '));
}, 120000);
