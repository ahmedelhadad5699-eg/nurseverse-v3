/**
 * Phase 23 question depth — quiz-NV-L07-031 (Hyperkalemia).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts belong to the local protocol and the prescriber. Draft study
 * material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const HYPERKALEMIA_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  'q-L07-031-01': {
    vignette: { en: 'A laboratory report flags a raised potassium, and the nurse checks which threshold actually defines hyperkalaemia.', ar: 'تقرير مختبر يعلّم بوتاسيوم مرتفعاً، وتتحقق الممرضة أي عتبة تعرّف فرط البوتاسيوم فعلاً.' },
    optionRationales: [
      { en: 'A value at this level is below the normal range and would indicate hypokalaemia, the opposite problem.', ar: 'قيمة عند هذا المستوى تحت النطاق الطبيعي وتدل على نقص بوتاسيوم، المشكلة المعاكسة.' },
      { en: 'This sits at the low end of normal; it does not define a raised potassium at all.', ar: 'هذا عند الطرف المنخفض من الطبيعي؛ لا يعرّف بوتاسيوم مرتفعاً إطلاقاً.' },
      { en: 'This is a comfortably normal potassium value, well inside the usual reference range.', ar: 'هذه قيمة بوتاسيوم طبيعية مريحة، داخل النطاق المرجعي المعتاد بكثير.' },
      { en: 'Correct — potassium above this threshold defines hyperkalaemia, where cardiac arrhythmia risk begins to climb and action is needed.', ar: 'صحيح — بوتاسيوم فوق هذه العتبة يعرّف فرط البوتاسيوم، حيث يبدأ خطر اضطراب نظم القلب بالصعود ويلزم إجراء.' },
    ],
  },
  'q-L07-031-02': {
    vignette: { en: 'A patient with kidney failure is connected to a cardiac monitor while blood results are pending.', ar: 'مريض بفشل كلوي موصول بمراقب قلب بينما نتائج الدم معلقة.' },
    optionRationales: [
      { en: 'Correct — tall, narrow, peaked T waves are the classic early ECG sign; widening QRS and sine wave follow as potassium rises.', ar: 'صحيح — موجات T طويلة ضيقة مدببة هي علامة تخطيط القلب المبكرة الكلاسيكية؛ اتساع QRS وموجة جيبية يتبعان مع صعود البوتاسيوم.' },
      { en: 'U waves point to low potassium, hypokalaemia — the opposite electrolyte disturbance.', ar: 'موجات U تشير لبوتاسيوم منخفض، نقص البوتاسيوم — اضطراب الإلكتروليت المعاكس.' },
      { en: 'A delta wave indicates pre-excitation such as Wolff-Parkinson-White, not a potassium abnormality.', ar: 'موجة دلتا تدل على استثارة مبكرة كوولف-باركنسون-وايت، لا شذوذ بوتاسيوم.' },
      { en: 'ST elevation signals myocardial infarction; hyperkalaemia changes T waves and QRS width first.', ar: 'ارتفاع ST يدل على احتشاء عضلة قلب؛ فرط البوتاسيوم يغير موجات T وعرض QRS أولاً.' },
    ],
  },
  'q-L07-031-03': {
    vignette: { en: 'Reviewing a drug chart, the nurse looks for the medicine most likely to be retaining potassium.', ar: 'بمراجعة مخطط أدوية، تبحث الممرضة عن الدواء الأرجح احتباساً للبوتاسيوم.' },
    optionRationales: [
      { en: 'Furosemide wastes potassium in urine and more often causes low potassium than high.', ar: 'الفوروسيميد يهدر البوتاسيوم في البول ويسبب بوتاسيوم منخفضاً أكثر من مرتفع.' },
      { en: 'Correct — spironolactone blocks aldosterone in the distal nephron, preventing potassium excretion, so potassium accumulates.', ar: 'صحيح — السبيرونولاكتون يحصر الألدوستيرون في النفرون البعيد فيمنع إخراج البوتاسيوم فيتراكم.' },
      { en: 'Insulin drives potassium into cells and lowers serum potassium; it is used to treat hyperkalaemia.', ar: 'الإنسولين يدفع البوتاسيوم داخل الخلايا ويخفض بوتاسيوم المصل؛ يستخدم لعلاج فرط البوتاسيوم.' },
      { en: 'Salbutamol also shifts potassium into cells and lowers the serum level, so alone it does not cause hyperkalaemia.', ar: 'السالبوتامول أيضاً ينقل البوتاسيوم داخل الخلايا ويخفض مستوى المصل، فوحده لا يسبب فرط بوتاسيوم.' },
    ],
  },
  'q-L07-031-04': {
    vignette: { en: 'A patient whose urine output has fallen for days now has a rising potassium on repeat bloods.', ar: 'مريض هبط إخراج بوله لأيام لديه الآن بوتاسيوم صاعد في تحاليل متكررة.' },
    optionRationales: [
      { en: 'Vomiting loses potassium and acid, typically causing low potassium with metabolic alkalosis.', ar: 'القيء يفقد بوتاسيوم وحمضاً، مسبباً عادة بوتاسيوم منخفضاً مع قلاء أيضي.' },
      { en: 'Diarrhoea loses potassium through the gut and usually lowers serum potassium.', ar: 'الإسهال يفقد بوتاسيوم عبر الأمعاء ويخفض بوتاسيوم المصل عادة.' },
      { en: 'Correct — failing kidneys cannot excrete dietary potassium, so reduced renal excretion is the commonest route to hyperkalaemia.', ar: 'صحيح — كليتان فاشلتان لا تستطيعان إخراج بوتاسيوم الغذاء، فالإخراج الكلوي المنخفض هو الطريق الأشيع لفرط البوتاسيوم.' },
      { en: 'Alkalosis shifts potassium into cells and lowers serum potassium rather than raising it.', ar: 'القلاء ينقل البوتاسيوم داخل الخلايا ويخفض بوتاسيوم المصل بدل رفعه.' },
    ],
  },
  'q-L07-031-05': {
    vignette: { en: 'The monitor shows peaked T waves and a widening QRS in a patient whose potassium result has just returned high.', ar: 'يظهر المراقب موجات T مدببة وQRS متسعاً في مريض عادت نتيجة بوتاسيومه مرتفعة للتو.' },
    optionRationales: [
      { en: 'Furosemide removes potassium slowly through urine and cannot protect the heart in the next minutes.', ar: 'الفوروسيميد يزيل بوتاسيوم ببطء عبر البول ولا يستطيع حماية القلب في الدقائق التالية.' },
      { en: 'An oral binder works over hours in the gut; it is far too slow when ECG changes threaten arrest.', ar: 'رابط فموي يعمل عبر ساعات في الأمعاء؛ بطيء جداً عندما تهدد تغيرات التخطيط بتوقف.' },
      { en: 'Potassium chloride adds more potassium and would worsen a life-threatening level — never given here.', ar: 'كلوريد البوتاسيوم يضيف بوتاسيوم أكثر ويفاقم مستوى مهدداً للحياة — لا يعطى هنا أبداً.' },
      { en: 'Correct — IV calcium stabilises the cardiac membrane within minutes, buying time; it does not lower potassium, so shifting and removal follow.', ar: 'صحيح — كالسيوم وريدي يثبت غشاء القلب خلال دقائق كاسباً وقتاً؛ لا يخفض البوتاسيوم، فيتبعه نقل وإزالة.' },
    ],
  },
  'q-L07-031-06': {
    vignette: { en: 'After insulin with dextrose treatment, the potassium falls and the patient feels well, but observations continue for hours.', ar: 'بعد علاج إنسولين مع دكستروز، يهبط البوتاسيوم ويشعر المريض بتحسن، لكن الملاحظات تستمر لساعات.' },
    optionRationales: [
      { en: 'Correct — insulin keeps lowering glucose after potassium shifts, so delayed hypoglycaemia can appear hours later and glucose must be monitored.', ar: 'صحيح — الإنسولين يستمر بخفض الجلوكوز بعد انتقال البوتاسيوم، فهبوط سكر متأخر قد يظهر بعد ساعات ويجب مراقبة الجلوكوز.' },
      { en: 'Dextrose may raise glucose briefly, but the dangerous delayed effect being watched for is a fall, not only a rise.', ar: 'الدكستروز قد يرفع الجلوكوز لفترة قصيرة، لكن الأثر المتأخر الخطير المراقب هو هبوط لا صعود فقط.' },
      { en: 'Insulin-dextrose treatment does not cause fever; temperature is not the reason for prolonged monitoring.', ar: 'علاج إنسولين-دكستروز لا يسبب حمى؛ الحرارة ليست سبب المراقبة المطولة.' },
      { en: 'Oedema is not the expected delayed effect; glucose monitoring exists because insulin action outlasts the infusion.', ar: 'الوذمة ليست الأثر المتأخر المتوقع؛ مراقبة الجلوكوز موجودة لأن فعل الإنسولين يدوم بعد التسريب.' },
    ],
  },
  'q-L07-031-07': {
    vignette: { en: 'A well patient with a normal ECG has a very high potassium reported from a visibly haemolysed sample.', ar: 'مريض بصحة جيدة وتخطيط قلب طبيعي لديه بوتاسيوم عالٍ جداً مبلغ من عينة منحلة الدم بوضوح.' },
    optionRationales: [
      { en: 'Treating a false result with insulin risks real hypoglycaemia and hypokalaemia in a patient who may be normal.', ar: 'علاج نتيجة زائفة بالإنسولين يخاطر بهبوط سكر وبوتاسيوم حقيقيين في مريض قد يكون طبيعياً.' },
      { en: 'Correct — haemolysis releases potassium from red cells and falsely raises the result, so report it, assess the patient and repeat the sample promptly.', ar: 'صحيح — انحلال الدم يطلق بوتاسيوم من كريات حمراء ويرفع النتيجة زيفاً، فأبلغ وقيّم المريض وكرر العينة بسرعة.' },
      { en: 'Calcium is for ECG changes of true hyperkalaemia; a normal ECG with a haemolysed sample needs confirmation first.', ar: 'الكالسيوم لتغيرات تخطيط فرط بوتاسيوم حقيقي؛ تخطيط طبيعي مع عينة منحلة يحتاج تأكيداً أولاً.' },
      { en: 'Ignoring the result is unsafe: the repeat might confirm true hyperkalaemia, so it must be reported and rechecked.', ar: 'تجاهل النتيجة غير آمن: التكرار قد يؤكد فرط بوتاسيوم حقيقياً، فيجب الإبلاغ وإعادة الفحص.' },
    ],
  },
  'q-L07-031-08': {
    vignette: { en: 'At discharge teaching, a patient asks which everyday foods and seasonings now need care.', ar: 'في تثقيف الخروج، يسأل مريض أي أطعمة وتوابل يومية تحتاج حذراً الآن.' },
    optionRationales: [
      { en: 'Bananas are rich in potassium; eating more would raise intake in exactly the wrong direction.', ar: 'الموز غني بالبوتاسيوم؛ أكل المزيد يرفع المدخول في الاتجاه الخاطئ تماماً.' },
      { en: 'Potassium-based salt substitutes are concentrated potassium and are dangerous in hyperkalaemia.', ar: 'بدائل ملح قائمة على البوتاسيوم بوتاسيوم مركز وخطيرة في فرط البوتاسيوم.' },
      { en: 'Correct — limiting high-potassium foods such as bananas, potatoes and tomatoes and avoiding salt substitutes reduces dietary load.', ar: 'صحيح — تحديد أطعمة عالية البوتاسيوم كالموز والبطاطس والطماطم وتجنب بدائل الملح يقلل الحمل الغذائي.' },
      { en: 'Coconut water is high in potassium and would add to the problem rather than help.', ar: 'ماء جوز الهند عالي البوتاسيوم ويضيف للمشكلة بدل المساعدة.' },
    ],
  },
  'q-L07-031-09': {
    vignette: { en: 'The team distinguishes treatments that hide potassium inside cells from the one that actually takes it out of the body.', ar: 'يميز الفريق علاجات تخفي البوتاسيوم داخل الخلايا عن الواحد الذي يخرجه فعلاً من الجسم.' },
    optionRationales: [
      { en: 'Insulin shifts potassium into cells temporarily; total body potassium is unchanged and it rebounds later.', ar: 'الإنسولين ينقل بوتاسيوم داخل الخلايا مؤقتاً؛ بوتاسيوم الجسم الكلي لم يتغير ويرتد لاحقاً.' },
      { en: 'Calcium only stabilises the heart membrane; it moves no potassium anywhere.', ar: 'الكالسيوم يثبت غشاء القلب فقط؛ لا ينقل بوتاسيوم لأي مكان.' },
      { en: 'Salbutamol shifts potassium intracellularly like insulin, without removing it from the body.', ar: 'السالبوتامول ينقل بوتاسيوم داخل الخلايا كالإنسولين، دون إزالته من الجسم.' },
      { en: 'Correct — dialysis filters potassium out of the blood, genuinely removing it; binders and diuretics are slower removal routes.', ar: 'صحيح — الغسيل يرشح بوتاسيوم خارج الدم مزيلاً إياه حقاً؛ الروابط ومدرات البول طرق إزالة أبطأ.' },
    ],
  },
  'q-L07-031-10': {
    vignette: { en: 'A critically high potassium returns while the monitor shows a wide QRS, and the patient looks unwell.', ar: 'يعود بوتاسيوم عالٍ حرج بينما يظهر المراقب QRS واسعاً، والمريض يبدو غير بخير.' },
    optionRationales: [
      { en: 'Correct — this is life-threatening: emergency call, continuous cardiac monitoring and preparing IV calcium protect the heart immediately.', ar: 'صحيح — هذا مهدد للحياة: نداء طوارئ ومراقبة قلب مستمرة وتحضير كالسيوم وريدي يحمي القلب فوراً.' },
      { en: 'Waiting until morning with a wide QRS risks cardiac arrest within minutes to hours.', ar: 'الانتظار حتى الصباح مع QRS واسع يخاطر بتوقف قلب خلال دقائق لساعات.' },
      { en: 'Oral fluids neither protect the heart nor remove potassium fast enough in this emergency.', ar: 'سوائل فموية لا تحمي القلب ولا تزيل بوتاسيوم بسرعة كافية في هذه الطوارئ.' },
      { en: 'A banana adds potassium and delays emergency treatment — the opposite of what is needed.', ar: 'موزة تضيف بوتاسيوم وتؤخر علاج طوارئ — عكس ما يلزم تماماً.' },
    ],
  },
  'q-L07-031-11': {
    vignette: { en: 'A patient taking two potassium-retaining medicines with mild kidney impairment has a potassium above the safe range.', ar: 'مريض يأخذ دواءين محتفظين بالبوتاسيوم مع قصور كلوي خفيف لديه بوتاسيوم فوق النطاق الآمن.' },
    optionRationales: [
      { en: 'Increasing doses of potassium-retaining drugs would push potassium higher and increase arrhythmia risk.', ar: 'زيادة جرعات أدوية محتفظة بالبوتاسيوم تدفع البوتاسيوم أعلى وتزيد خطر اضطراب النظم.' },
      { en: 'Correct — report promptly for medicine review and an ECG: the drug combination plus kidney impairment is a recognised high-risk pattern.', ar: 'صحيح — أبلغ بسرعة لمراجعة أدوية وتخطيط قلب: تركيبة الدواء مع قصور كلوي نمط عالي الخطر معروف.' },
      { en: 'Adding potassium to an already raised level is dangerous and never indicated here.', ar: 'إضافة بوتاسيوم لمستوى مرتفع أصلاً خطيرة وغير مستطبة هنا أبداً.' },
      { en: 'Ignoring a rising potassium on this combination allows silent progression to ECG changes and arrest.', ar: 'تجاهل بوتاسيوم صاعد على هذه التركيبة يسمح بتقدم صامت لتغيرات تخطيط وتوقف.' },
    ],
  },
  'q-L07-031-12': {
    vignette: { en: 'A patient with chronic kidney disease explains back how they will manage potassium at home.', ar: 'مريض بمرض كلوي مزمن يشرح بدوره كيف سيدير البوتاسيوم في المنزل.' },
    optionRationales: [
      { en: 'Salt substitutes are usually potassium chloride; for this patient they are a hazard, not a healthy swap.', ar: 'بدائل الملح عادة كلوريد بوتاسيوم؛ لهذا المريض هي خطر لا بديل صحي.' },
      { en: 'Regular blood tests are essential because potassium rises silently without symptoms until the heart is affected.', ar: 'تحاليل دم منتظمة أساسية لأن البوتاسيوم يصعد بصمت بلا أعراض حتى يتأثر القلب.' },
      { en: 'Correct — avoiding potassium salt substitutes and keeping regular blood tests shows real understanding of silent risk and monitoring.', ar: 'صحيح — تجنب بدائل ملح البوتاسيوم والحفاظ على تحاليل دم منتظمة يظهر فهماً حقيقياً لخطر صامت ومراقبة.' },
      { en: 'Orange juice is high in potassium; drinking only that would load potassium dangerously.', ar: 'عصير البرتقال عالي البوتاسيوم؛ شرب ذلك فقط يحمل بوتاسيوم بخطورة.' },
    ],
  },
};
