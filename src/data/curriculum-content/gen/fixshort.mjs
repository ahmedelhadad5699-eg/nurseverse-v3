// usage: node fixshort.mjs file -> prints short explanation pairs in a source file (EN<25 or AR<20)
import fs from 'fs';
const t=fs.readFileSync(process.argv[2],'utf8');
const re=/,\d,"((?:[^"\\]|\\.)*)","((?:[^"\\]|\\.)*)"\]/g;let m;
while((m=re.exec(t))){ if(m[1].length<=25||m[2].length<=20) console.log(JSON.stringify([m[1],m[2]])); }
