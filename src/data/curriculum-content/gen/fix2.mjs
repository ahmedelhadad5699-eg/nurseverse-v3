import fs from 'fs';
const edits = [
 ['content/l11-017-018.mjs', "Which practice improves pain care on a children's ward?", "أي ممارسة تحسن رعاية الألم في قسم الأطفال؟", "Which change would most improve pain care on a children's ward?", "أي تغيير يحسن رعاية الألم في قسم الأطفال أكثر؟"],
 ['content/l11-023-024.mjs', "Which practice improves safety during a paediatric emergency?", "أي ممارسة تحسن السلامة أثناء طارئ طفل؟", "Which habit most reduces risk during a paediatric emergency?", "أي عادة تقلل الخطر أكثر أثناء طارئ طفل؟"],
 ['content/l11-025-026.mjs', "Which practice improves fluid safety on a paediatric ward?", "أي ممارسة تحسن سلامة السوائل في قسم الأطفال؟", "Which habit best protects fluid balance on a paediatric ward?", "أي عادة تحمي توازن السوائل في قسم الأطفال؟"],
];
for (const [file, oldEn, oldAr, newEn, newAr] of edits) {
  let s = fs.readFileSync(file,'utf8');
  const target = `"${oldEn}","${oldAr}"`;
  if (!s.includes(target)) { console.log('MISS', file, oldEn, '|ar:', oldAr); continue; }
  s = s.replace(target, `"${newEn}","${newAr}"`);
  fs.writeFileSync(file, s); console.log('ok', file);
}
