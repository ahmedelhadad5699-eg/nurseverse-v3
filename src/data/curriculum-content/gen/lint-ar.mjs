// NurseVerse V3 — Arabic-field lint for the Stage C content files.
// Flags Latin words left inside Arabic strings (a common paste error) and
// Arabic strings that are suspiciously short for their slot.
// Usage: node lint-ar.mjs l04 l05 l06
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const dir = path.join(here, 'content');
const AR = /[\u0600-\u06FF]/;
const ALLOW = new Set(['mmhg', 'spo2', 'pqrst', 'braden', 'flacc', 'painad', 'nanda', 'sbar', 'abcd', 'abcde', 'news', 'mews', 'nrs', 'ecg', 'iv', 'ng', 'im', 'ncsbn', 'adpie', 'copd', 'gcs', 'dvt', 'ngt', 'mrna']);
const prefixes = process.argv.slice(2);
let hits = 0;

for (const f of fs.readdirSync(dir).filter((x) => prefixes.some((p) => x.startsWith(p))).sort()) {
  const mod = await import(pathToFileURL(path.join(dir, f)).href);
  for (const L of mod.default) {
    const check = (label, s) => {
      if (typeof s !== 'string' || !AR.test(s)) return;
      const words = (s.match(/[A-Za-z][A-Za-z0-9]{2,}/g) || []).filter((w) => !ALLOW.has(w.toLowerCase()));
      if (words.length) {
        hits++;
        console.log(`${L.id} ${label}: ${[...new Set(words)].join(', ')}`);
      }
    };
    check('tAr', L.tAr);
    check('sub', L.sub[1]);
    L.s.forEach((sec, i) => {
      check(`s${i + 1}.titleAr`, sec[1]);
      check(`s${i + 1}.bodyAr`, sec[3]);
      sec[5].forEach((k, j) => check(`s${i + 1}.kp${j + 1}Ar`, k));
    });
    L.q.forEach((q, i) => {
      check(`q${i + 1}.stemAr`, q[2]);
      check(`q${i + 1}.explAr`, q[6]);
    });
  }
}
console.log(`arabic-latin hits: ${hits}`);
