import fs from 'fs';
const prefix = process.argv[2]; const from = +process.argv[3]; const to = +process.argv[4];
const files = fs.readdirSync('content').filter(f => f.startsWith(prefix)).sort();
let out = [];
for (const f of files) { const mod = await import('./content/' + f); for (const L of mod.default) { const n = +L.id.slice(-3); if (n < from || n > to) continue; L.q.forEach((q,i)=>{ if (q[6].length < 45) out.push(`${L.id.slice(-3)}#${i+1}|${q[3][q[4]]}|${q[6]}|${q[5]}`); }); } }
console.log(out.join('\n'));
console.log('COUNT', out.length);
