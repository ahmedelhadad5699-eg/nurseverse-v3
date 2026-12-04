import fs from 'fs';
const file = process.argv[2];
const mapPath = process.argv[3];
const src = fs.readFileSync(file, 'utf8');
const lines = src.split('\n');
// locate lesson id lines
let cur = null; const idx = [];
lines.forEach((ln, i) => {
  const m = ln.match(/^\s*id: '(NV-L\d\d-\d{3})'/);
  if (m) cur = m[1];
  const e = ln.match(/^(\s*)eAr: (.*)$/);
  if (e && cur) idx.push({ lesson: cur, line: i });
});
// number within lesson
const counts = {};
for (const it of idx) { counts[it.lesson] = (counts[it.lesson] || 0) + 1; it.n = counts[it.lesson]; }
const map = JSON.parse(fs.readFileSync(mapPath, 'utf8'));
let applied = 0;
for (const it of idx) {
  const rep = map[it.lesson + '#' + it.n];
  if (!rep) continue;
  const ln = lines[it.line];
  const indent = ln.match(/^(\s*)eAr:/)[1];
  const quote = ln.includes('eAr: "') ? '"' : "'";
  lines[it.line] = `${indent}eAr: ${quote}${rep}${quote},`;
  applied++;
}
fs.writeFileSync(file, lines.join('\n'));
const short=Object.entries(map).filter(([k,v])=>v.length<45).map(([k])=>k);console.log('SHORTREPL', short.length, short.join(' '));console.log('applied', applied, 'of', Object.keys(map).length, 'questions', idx.length);
