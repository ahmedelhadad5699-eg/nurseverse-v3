import fs from 'fs';
const edits = [
 ['content/l11-017-018.mjs', "Which practice improves pain care on a children's ward?", null, "Which change would most improve pain care on a children's ward?", "أي تغيير يحسن رعاية الألم في قسم الأطفال أكثر؟"],
 ['content/l11-023-024.mjs', "Which practice improves safety during a paediatric emergency?", null, "Which habit most reduces risk during a paediatric emergency?", "أي عادة تقلل الخطر أكثر أثناء طارئ طفل؟"],
 ['content/l11-025-026.mjs', "Which practice improves fluid safety on a paediatric ward?", null, "Which habit best protects fluid balance on a paediatric ward?", "أي عادة تحمي توازن السوائل في قسم الأطفال؟"],
 ['content/l11-023-024.mjs', "Croup typically causes:", ["Barking cough and stridor are classic.", "الكحة النباحية والصرير نموذجيان."], "A barking cough with inspiratory stridor points to laryngotracheal swelling.", "كحة نباحية مع صرير شهيقي تشير إلى تورم الحنجرة والرغامى."],
 ['content/l11-025-026.mjs', "Which food is a choking hazard for a toddler?", ["Round firm foods obstruct the airway.", "الأطعمة المستديرة الصلبة تسد المجرى."], "Grapes and whole nuts are round and firm, so they lodge in a toddler airway.", "العنب والمكسرات الكاملة مستديرة وصلبة فتنحشر في مجرى طفل المشي."],
 ['content/l11-035-036.mjs', "During a tonic clonic seizure the nurse should:", ["Safety and timing are the priorities.", "السلامة والتوقيت هما الأولوية."], "Protect the head, do not restrain, and time the seizure from onset.", "احمِ الرأس ولا تقيد الحركة واحسب مدة التشنج من بدايته."],
 ['content/l11-035-036.mjs', "Rescue medicine is indicated when a seizure lasts more than:", ["Five minutes is the treatment threshold.", "خمس دقائق حد العلاج."], "Rescue medication is due at five minutes of continuous seizure activity.", "دواء الإنقاذ واجب عند خمس دقائق من استمرار التشنج."],
 ['content/l11-037-038.mjs', "A family cannot afford transport for follow up. The nurse should:", ["Practical barriers need practical solutions.", "العوائق العملية تحتاج حلولاً عملية."], "Ask about transport costs and refer to social work for practical help.", "اسأل عن تكلفة المواصلات وأحل للخدمة الاجتماعية للمساعدة العملية."],
];
for (const [file, stem, expl, newEn, newAr] of edits) {
  let s = fs.readFileSync(file, 'utf8');
  if (!s.includes(stem)) { console.log('MISSING STEM', file, stem); continue; }
  if (expl) {
    const i = s.indexOf(stem);
    const tail = s.slice(i);
    if (!tail.includes(expl[0]) || !tail.includes(expl[1])) { console.log('MISSING EXPL', file, stem); continue; }
    s = s.slice(0, i) + tail.replace(expl[0], newEn).replace(expl[1], newAr);
  } else {
    // stem replacement: EN then AR follows in the array
    const i = s.indexOf(stem);
    const tail = s.slice(i);
    const arOld = tail.split('","')[1];
    s = s.slice(0, i) + tail.replace(stem, newEn).replace(arOld, newAr);
  }
  fs.writeFileSync(file, s);
  console.log('ok', file, stem.slice(0,40));
}
