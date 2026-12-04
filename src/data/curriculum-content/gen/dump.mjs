import fs from 'fs';
const prefix = process.argv[2];
const from = process.argv[3] ? parseInt(process.argv[3], 10) : 0;
const to = process.argv[4] ? parseInt(process.argv[4], 10) : 999;
const mode = process.argv[5] || 'all';
const files = fs.readdirSync('content').filter(f => f.startsWith(prefix)).sort();
let Q = [];
for (const f of files) {
  const mod = await import('./content/' + f);
  for (const L of mod.default) L.q.forEach((q, i) => Q.push({ id: L.id, num: parseInt(L.id.slice(-3), 10), n: i + 1, d: q[0], en: q[1], ar: q[2], opts: q[3], ci: q[4], expEn: q[5], expAr: q[6] }));
}
for (const q of Q) {
  if (q.num < from || q.num > to) continue;
  const short = q.expAr.length < 45;
  const boil = q.expEn.toLowerCase().includes('safe and effective nursing care') || q.expAr.includes('رعاية تمريضية آمنة وفعالة');
  if (mode === 'short' && !short) continue;
  if (mode === 'boil' && !boil) continue;
  if (mode === 'work' && !short && !boil) continue;
  console.log(q.id + '#' + q.n + ' [' + q.d + '] EN: ' + q.en + ' | OK: ' + q.opts[q.ci] + ' | expEN: ' + q.expEn + ' | expAR: ' + q.expAr);
}
