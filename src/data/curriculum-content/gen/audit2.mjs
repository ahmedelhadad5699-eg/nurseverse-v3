import fs from 'fs';
const dir = new URL('./content/', import.meta.url);
const files = fs.readdirSync(dir).filter(x=>/^l11-/.test(x)).sort();
let lessons=[];
for (const f of files){ const m = await import(new URL(f,dir).href); lessons.push(...m.default); }
const expl=new Map();
for (const L of lessons) for (const q of L.q){ if(!expl.has(q[5])) expl.set(q[5],[]); expl.get(q[5]).push(L.id+':'+q[1]); }
for (const [e,ls] of expl) if (ls.length>1) console.log('DUP EXPL:', e, '=>', ls.join(' || '));
let patt=0, pattList=[];
for (const L of lessons) for (const q of L.q) if (/^Which practice improves|^Which action best|^Which measure best|^Which statement best/.test(q[1])) { patt++; pattList.push(L.id+' :: '+q[1]); }
console.log('formulaic count', patt);
console.log(pattList.join('\n'));
