import fs from 'fs';
const dir=new URL('./content/',import.meta.url);
let lessons=[];
for (const f of fs.readdirSync(dir).filter(x=>/^l12-/.test(x)).sort()){ const m=await import(new URL(f,dir).href); for(const L of m.default) lessons.push({...L,file:f}); }
const stems=new Map(), ids=new Map();
for (const L of lessons){ if (L.q.length<12) console.log('SHORT', L.id, L.q.length, L.file);
  for (const q of L.q){ if(!stems.has(q[1])) stems.set(q[1],[]); stems.get(q[1]).push(L.id); } }
for (const [s,ls] of stems) if (ls.length>1) console.log('DUP STEM:', ls.join(','), '::', s);
