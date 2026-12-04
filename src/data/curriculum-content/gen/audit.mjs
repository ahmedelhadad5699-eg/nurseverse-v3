import fs from 'fs';
const prefix = process.argv[2];            // e.g. l10-
const detail = process.argv[3] === 'detail';
const files = fs.readdirSync('content').filter(f => f.startsWith(prefix)).sort();
let Q = [];
for (const f of files) {
  const mod = await import('./content/' + f);
  for (const L of mod.default) L.q.forEach((q, i) => Q.push({ id: L.id, n: i + 1, d: q[0], en: q[1], ar: q[2], opts: q[3], ci: q[4], expEn: q[5], expAr: q[6] }));
}
const norm = s => s.toLowerCase().replace(/[^a-z0-9\u0600-\u06FF ]/g, '').replace(/\s+/g, ' ').trim();
const byEn = new Map(); for (const q of Q) { const k = norm(q.en); (byEn.get(k) || byEn.set(k, []).get(k)).push(q.id + '#' + q.n); }
const dupStems = [...byEn].filter(([, v]) => v.length > 1);
const byExp = new Map(); for (const q of Q) { const k = norm(q.expEn); (byExp.get(k) || byExp.set(k, []).get(k)).push(q.id + '#' + q.n); }
const dupExp = [...byExp].filter(([, v]) => v.length > 1);
const boilEn = Q.filter(q => q.expEn.toLowerCase().includes('safe and effective nursing care'));
const boilAr = Q.filter(q => q.expAr.includes('رعاية تمريضية آمنة وفعالة'));
const shortAr = Q.filter(q => q.expAr.length < 45);
const whichStem = Q.filter(q => /^which /i.test(q.en));
const womanStem = Q.filter(q => /^a (woman|mother|baby|newborn|client|nurse|patient)/i.test(q.en));
console.log(JSON.stringify({ level: prefix, questions: Q.length, dupStemPairs: dupStems.length, dupExpGroups: dupExp.length, boilerplateEn: boilEn.length, boilerplateAr: boilAr.length, shortAr: shortAr.length, whichStem: whichStem.length, womanStem: womanStem.length }));
if (detail) {
  console.log('--- dupStems'); dupStems.forEach(([k, v]) => console.log(' ', v.join(','), '::', k.slice(0, 80)));
  console.log('--- dupExp'); dupExp.forEach(([k, v]) => console.log(' ', v.join(','), '::', k.slice(0, 90)));
  const items = [...new Set([...boilEn, ...boilAr, ...shortAr].map(q => q.id + '#' + q.n))];
  for (const key of items) {
    const q = Q.find(x => x.id + '#' + x.n === key);
    console.log(key, '|', q.en.slice(0, 90), '|', q.ar.slice(0, 60), '| EN:', q.expEn, '| AR:', q.expAr);
  }
}
