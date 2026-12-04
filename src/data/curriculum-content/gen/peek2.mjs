import fs from 'fs';
const dir=new URL('./content/',import.meta.url);
const want={'NV-L12-032':/^Which nursing approach is correct\?$/,'NV-L12-011':/^A safety plan should include:$/,'NV-L12-036':/^Antipsychotics in older people with dementia:$/,'NV-L12-034':/^After a restraint episode the team should:$/,'NV-L12-040':/^Capacity is:$/};
for (const f of fs.readdirSync(dir).filter(x=>/^l12-/.test(x)).sort()){ const m=await import(new URL(f,dir).href); for(const L of m.default){ const re=want[L.id]; if(!re) continue;
  for (const q of L.q) if (re.test(q[1])) console.log(f,'|',L.id,'|',JSON.stringify(q[1]),'|',JSON.stringify(q[2])); }}
