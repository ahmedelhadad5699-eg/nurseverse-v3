import fs from 'fs';
const prefix = process.argv[2];
const want = new Set(process.argv.slice(3));
const files = fs.readdirSync('content').filter(f => f.startsWith(prefix)).sort();
for (const f of files) {
  const mod = await import('./content/' + f);
  for (const L of mod.default) L.q.forEach((q, i) => {
    const key = L.id + '#' + (i + 1);
    if (want.has(key)) console.log(key, '\n  EN:', q[1], '\n  AR:', q[2], '\n  OK:', q[3][q[4]], '\n  expEN:', q[5], '\n  expAR:', q[6]);
  });
}
