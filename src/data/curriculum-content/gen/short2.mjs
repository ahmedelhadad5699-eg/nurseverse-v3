import fs from 'fs';
const dir=new URL('./content/',import.meta.url);
for (const f of fs.readdirSync(dir).filter(x=>/^l12-/.test(x)).sort()){ const m=await import(new URL(f,dir).href); for(const L of m.default){
  L.q.forEach((q,i)=>{ if((q[2]||'').trim().length<=10) console.log('ARSHORT', f, L.id, 'q'+(i+1), JSON.stringify(q[2]), q[1]); });
}}
