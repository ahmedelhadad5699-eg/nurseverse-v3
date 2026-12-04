import fs from 'fs';
const edits = [
 ['content/l11-023-024.mjs', "Croup typically causes:", "Barking cough and stridor are classic.", "الكحة النباحية والصرير نموذجيان.", "A barking cough with inspiratory stridor points to laryngotracheal swelling.", "كحة نباحية مع صرير شهيقي تشير إلى تورم الحنجرة والرغامى."],
 ['content/l11-025-026.mjs', "Which food is a choking hazard for a toddler?", "Round firm foods obstruct the airway.", "الأطعمة المستديرة الصلبة تسد المجرى.", "Grapes and whole nuts are round and firm, so they lodge in a toddler airway.", "العنب والمكسرات الكاملة مستديرة وصلبة فتنحشر في مجرى طفل المشي."],
];
for (const [file, stem, oldEn, oldAr, newEn, newAr] of edits) {
  let s = fs.readFileSync(file,'utf8');
  const i = s.indexOf(stem);
  if (i<0) { console.log('MISS', file); continue; }
  const tail = s.slice(i);
  if (!tail.includes(`"${oldEn}"`) || !tail.includes(`"${oldAr}"`)) { console.log('MISS EXPL', file); continue; }
  s = s.slice(0,i) + tail.replace(`"${oldEn}"`, `"${newEn}"`).replace(`"${oldAr}"`, `"${newAr}"`);
  fs.writeFileSync(file, s); console.log('ok', file);
}
