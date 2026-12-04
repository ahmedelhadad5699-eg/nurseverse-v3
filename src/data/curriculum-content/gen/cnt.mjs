import fs from 'fs';
const dir=new URL('./content/',import.meta.url);
for (const f of fs.readdirSync(dir).filter(x=>/^l12-/.test(x)).sort()){ const m=await import(new URL(f,dir).href); for(const L of m.default){
  const ok = L.q.filter(q=>Array.isArray(q[3]) && q[3].length===4 && q[3].every(o=>typeof o==='string' && o.trim().length>0) && typeof q[4]==='number');
  if (ok.length<12) console.log('BAD', L.id, L.q.length, ok.length, JSON.stringify(L.q.map(q=>q[3].length)));
}}
