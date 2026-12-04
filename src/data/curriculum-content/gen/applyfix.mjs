import fs from 'fs';
const J = (s) => JSON.stringify(s);
const mapPath = process.argv[2];
const map = JSON.parse(fs.readFileSync(mapPath, 'utf8'));
const prefix = process.argv[3] || 'l10-';
const files = fs.readdirSync('content').filter(f => f.startsWith(prefix)).sort();
let applied = 0, filesChanged = [];
for (const f of files) {
  const mod = await import('./content/' + f);
  const lessons = mod.default;
  let changed = false;
  for (const L of lessons) {
    const m = map[L.id];
    if (!m) continue;
    L.q.forEach((q, i) => {
      const r = m[String(i + 1)];
      if (!r) return;
      if (r.en !== undefined) { q[1] = r.en; changed = true; applied++; }
      if (r.ar !== undefined) { q[2] = r.ar; changed = true; applied++; }
      if (r.expEn !== undefined) { q[5] = r.expEn; changed = true; applied++; }
      if (r.expAr !== undefined) { q[6] = r.expAr; changed = true; applied++; }
    });
  }
  if (!changed) continue;
  let out = 'export default [\n';
  out += lessons.map(L => {
    const s = L.s.map(sec => '[' + [J(sec[0]), J(sec[1]), J(sec[2]), J(sec[3]), '[' + sec[4].map(J).join(', ') + ']', '[' + sec[5].map(J).join(', ') + ']'].join(',\n') + ']').join(',\n');
    const q = L.q.map(x => '[' + [J(x[0]), J(x[1]), J(x[2]), '[' + x[3].map(J).join(', ') + ']', String(x[4]), J(x[5]), J(x[6])].join(',') + ']').join(',\n');
    return '{\nid: ' + J(L.id) + ', tAr: ' + J(L.tAr) + ',\nsub: [' + L.sub.map(J).join(', ') + '],\nstd: [' + L.std.map(J).join(', ') + '],\ns: [\n' + s + '\n],\nq: [\n' + q + '\n]\n}';
  }).join(',\n');
  out += '\n];\n';
  fs.writeFileSync('content/' + f, out);
  filesChanged.push(f);
}
console.log('applied', applied, 'field edits across', filesChanged.length, 'files:', filesChanged.join(' '));
