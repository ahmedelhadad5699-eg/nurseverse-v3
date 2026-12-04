import fs from 'fs';
const prefix = process.argv[2]; const from = +process.argv[3] || 1; const to = +process.argv[4] || 99;
const files = fs.readdirSync('content').filter(f => f.startsWith(prefix)).sort();
const out = [];
for (const f of files) { const mod = await import('./content/' + f); for (const L of mod.default) { const n = +L.id.slice(-3); if (n < from || n > to) continue; L.q.forEach((q,i)=>{ if (/^which /i.test(q[1])) out.push(`${L.id.slice(-3)}#${i+1}|${q[1]}|${q[3][q[4]]}`); }); } }
console.log(out.join('\n')); console.log('COUNT', out.length);
