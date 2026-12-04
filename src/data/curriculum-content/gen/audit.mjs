import fs from 'fs';
const dir = new URL('./content/', import.meta.url);
const files = fs.readdirSync(dir).filter(x=>/^l11-/.test(x)).sort();
let lessons=[];
for (const f of files){ const m = await import(new URL(f,dir).href); lessons.push(...m.default); }
const stems = new Map(), expl = new Map();
let bodies=[], kp=0, qn=0;
for (const L of lessons){
  for (const s of L.s) bodies.push(s[2].length);
  for (const q of L.q){ qn++; stems.set(q[1],(stems.get(q[1])||0)+1); expl.set(q[5],(expl.get(q[5])||0)+1); }
}
const dupS=[...stems].filter(([,c])=>c>1), dupE=[...expl].filter(([,c])=>c>1);
bodies.sort((a,b)=>a-b);
console.log('lessons',lessons.length,'questions',qn);
console.log('EN body len min/median/max', bodies[0], bodies[Math.floor(bodies.length/2)], bodies.at(-1));
console.log('unique stems', stems.size, 'dup stems', dupS.length, JSON.stringify(dupS.slice(0,5)));
console.log('unique explanations', expl.size, 'dup expl', dupE.length, JSON.stringify(dupE.slice(0,5)));
// uniqueness of opening words of bodies
const opens = new Map();
for (const L of lessons) for (const s of L.s){ const k=s[2].split(/\s+/).slice(0,4).join(' '); opens.set(k,(opens.get(k)||0)+1); }
console.log('dup body openings', [...opens].filter(([,c])=>c>1).length);
// sample 5 random lessons
const pick=[0,7,16,24,33].map(i=>lessons[i]);
for (const L of pick){ console.log('---',L.id,L.tAr); console.log('S1:',L.s[0][2].slice(0,260)); console.log('Q1:',L.q[0][1],'|',L.q[0][5]); console.log('Q12:',L.q[11][1],'|',L.q[11][5]); }
