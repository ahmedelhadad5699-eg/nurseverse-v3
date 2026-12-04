import fs from 'fs';
const file = process.argv[2];
const lines = fs.readFileSync(file, 'utf8').split('\n');
let cur = null; const counts = {};
const out = [];
let lastE = '', lastQ = '';
for (const ln of lines) {
  const m = ln.match(/^\s*id: '(NV-L\d\d-\d{3})'/); if (m) cur = m[1];
  let mm;
  if ((mm = ln.match(/^\s*q: (.*)$/))) lastQ = mm[1].slice(0, 70);
  if ((mm = ln.match(/^\s*e: (.*)$/))) lastE = mm[1].slice(0, 70);
  const e = ln.match(/^\s*eAr: (['"])(.*)\1,?$/);
  if (e && cur) {
    counts[cur] = (counts[cur] || 0) + 1;
    if (e[2].length < 45) out.push(`${cur}#${counts[cur]}|${e[2]}|${lastE}`);
  }
}
console.log(out.join('\n'));
console.log('SHORT', out.length);
