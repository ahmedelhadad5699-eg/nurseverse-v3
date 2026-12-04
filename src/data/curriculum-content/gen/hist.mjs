import fs from 'fs';
const prefix = process.argv[2];
const files = fs.readdirSync('content').filter(f => f.startsWith(prefix)).sort();
let Q = [];
for (const f of files) { const mod = await import('./content/' + f); for (const L of mod.default) L.q.forEach((q,i)=>Q.push({id:L.id,n:i+1,en:q[1],expEn:q[5],expAr:q[6]})); }
const buckets = { '<25':0, '25-29':0, '30-34':0, '35-39':0, '40-44':0 };
for (const q of Q) { const l=q.expAr.length; if(l<25)buckets['<25']++; else if(l<30)buckets['25-29']++; else if(l<35)buckets['30-34']++; else if(l<40)buckets['35-39']++; else if(l<45)buckets['40-44']++; }
console.log(prefix, 'total', Q.length, JSON.stringify(buckets));
const shortest = Q.filter(q=>q.expAr.length<30).sort((a,b)=>a.expAr.length-b.expAr.length);
console.log('under30:', shortest.length);
for (const q of shortest.slice(0,60)) console.log(q.id+'#'+q.n, '|', q.expAr, '|', q.expEn);
