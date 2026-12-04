import fs from 'fs';
const dir=new URL('./content/',import.meta.url);
const want={'NV-L11-017':/^Which practice improves/,'NV-L11-023':/^Which practice improves|^Status epilepticus/,'NV-L11-025':/^Which practice improves/,'NV-L11-024':/^Croup typically/,'NV-L11-026':/^Which food/,'NV-L11-036':/^During a tonic|^Rescue medicine/,'NV-L11-038':/^A family cannot afford/};
for (const f of fs.readdirSync(dir).filter(x=>/^l11-/.test(x))){ const m=await import(new URL(f,dir).href);
 for (const L of m.default){ const re=want[L.id]; if(!re) continue;
  for (const q of L.q) if (re.test(q[1])) console.log(f,'|',L.id,'|',q[1],'||',q[2],'||',q[5],'||',q[6]); } }
