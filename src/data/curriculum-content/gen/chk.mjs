import fs from 'fs';
const dir = new URL('./content/', import.meta.url);
const files = fs.readdirSync(dir).filter(x=>x.endsWith('.mjs')).sort();
for (const f of files) {
  const m = await import(new URL(f, dir).href);
  for (const L of m.default) {
    L.q.forEach((q,i)=>{
      const e = q[5], a = q[6];
      if (e.length<25 || a.length<20) console.log(f, L.id, 'q'+(i+1), 'EN'+e.length, 'AR'+a.length, '|', a);
    });
  }
}
