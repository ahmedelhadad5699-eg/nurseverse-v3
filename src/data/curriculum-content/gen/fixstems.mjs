import fs from 'fs';
const edits = [
 ['content/l12-003-004.mjs', "Mood is:", "المزاج هو:", "Mood in the mental state examination refers to:", "المزاج في فحص الحالة النفسية يعني:"],
 ['content/l12-003-004.mjs', "Affect is:", "الوجدان هو:", "Affect in the mental state examination refers to:", "الوجدان في فحص الحالة النفسية يعني:"],
 ['content/l12-011-012.mjs', "A safety plan should include:", "خطة الأمان يجب أن تشمل:", "Which element belongs in a written safety plan?", "أي عنصر ينتمي إلى خطة أمان مكتوبة؟"],
 ['content/l12-031-032.mjs', "Which nursing approach is correct?", "أي أسلوب تمريضي صحيح؟", "Which nursing response suits a person with medically unexplained symptoms?", "أي استجابة تمريضية تناسب شخصاً بأعراض غير مفسرة طبياً؟"],
 ['content/l12-033-034.mjs', "After a restraint episode the team should:", "بعد واقعة تقييد على الفريق:", "What should follow every episode of restrictive practice?", "ما الذي يجب أن يتبع كل واقعة ممارسة تقييدية؟"],
 ['content/l12-035-036.mjs', "Antipsychotics in older people with dementia:", "مضادات الذهان في مسني الخرف:", "Prescribing antipsychotics to an older person with dementia:", "وصف مضادات الذهان لمسن مصاب بالخرف:"],
 ['content/l12-039-040.mjs', "Capacity is:", "الأهلية:", "In law, a person's capacity to decide:", "في القانون، أهلية الشخص للقرار:"],
];
for (const [file, oldEn, oldAr, newEn, newAr] of edits) {
  let s = fs.readFileSync(file,'utf8');
  const target = `"${oldEn}","${oldAr}"`;
  if (!s.includes(target)) { console.log('MISS', file, oldEn); continue; }
  s = s.replace(target, `"${newEn}","${newAr}"`);
  fs.writeFileSync(file, s); console.log('ok', file, oldEn);
}
