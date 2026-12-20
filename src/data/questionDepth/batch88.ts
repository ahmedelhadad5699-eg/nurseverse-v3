/**
 * Phase 88 question depth, batch 88 — quiz-NV-L10-036 (Common Congenital Anomalies: Recognition and Referral), quiz-NV-L10-037 (Care of the Small-for-Gestational-Age Infant), quiz-NV-L10-038 (Kangaroo Care and Bonding in the Neonatal Unit), quiz-NV-L10-039 (Discharge Planning and Parent Education for the Newborn), quiz-NV-L10-040 (Safe Sleep and Sudden Infant Death Syndrome Prevention), quiz-NV-L10-041 (Clinical Integration and Case Synthesis in Maternal and Newborn Health).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH88_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L10-036 — Common Congenital Anomalies: Recognition and Referral
  'q-L10-036-01': {
    vignette: { en: 'Blue spells with feeding suggest right-to-left cardiac shunting in baby.', ar: 'نوبات زرقاء برضاعة تشير تحويلاً قلبياً أيمن أيسر لدى طفل مولود جديد.' },
    optionRationales: [
      { en: 'Correct — tetralogy of Fallot causes cyanosis through right-to-left shunting across defects.', ar: 'صحيح — رباعية فالو تسبب زرقة عبر تحويل أيمن أيسر عبر عيوب قلبية.' },
      { en: 'Ventricular septal defect usually shunts left-to-right causing breathlessness, not cyanosis initially.', ar: 'عيب حاجز بطيني يحول أيسر أيمن عادة مسبباً ضيق نفس لا زرقة مبدئياً.' },
      { en: 'Patent ductus shunts left-to-right into lungs, typically acyanotic in newborns.', ar: 'قناة مفتوحة تحول أيسر أيمن رئتين نموذجياً دون زرقة لدى مواليد جدد.' },
      { en: 'Atrial septal defect shunts left-to-right and rarely cyanoses newborn babies.', ar: 'عيب حاجز أذيني يحول أيسر أيمن ونادراً يزرق أطفالاً مواليد جدداً صغاراً.' },
    ],
  },
  'q-L10-036-02': {
    vignette: { en: 'Duct-dependent heart disease needs a vessel kept open until surgery.', ar: 'مرض قلب معتمد قناة يحتاج وعاء يبقى مفتوحاً حتى جراحة تصحيحية عاجلة.' },
    optionRationales: [
      { en: 'Closing ductus would collapse duct-dependent circulation and kill the baby.', ar: 'إغلاق قناة ينهار دورة معتمدة قناة ويقتل طفلاً مولوداً بمرض قلب خلقي.' },
      { en: 'Correct — prostaglandin keeps ductus arteriosus open maintaining pulmonary or systemic flow.', ar: 'صحيح — بروستاغلاندين يبقي قناة شريانية مفتوحة حافظاً تدفقاً رئوياً أو جهازياً حيوياً.' },
      { en: 'Blood pressure lowering is not the purpose in duct-dependent lesions.', ar: 'خفض ضغط دم ليس غرضاً بآفات معتمدة قناة لدى مولود قلب خلقي.' },
      { en: 'Infection needs antibiotics; prostaglandin has no antimicrobial action whatsoever clinically.', ar: 'عدوى تحتاج مضادات وبروستاغلاندين لا فعل مضاد ميكروبات إطلاقاً سريرياً لدى مولود.' },
    ],
  },
  'q-L10-036-03': {
    vignette: { en: 'Frothy saliva pools and feeds provoke choking in newborn baby.', ar: 'لعاب رغوي يتجمع ورضعات تثير اختناقاً لدى طفل مولود جديد بعد ولادة.' },
    optionRationales: [
      { en: 'Cleft palate causes nasal regurgitation, not blind upper oesophageal pouch.', ar: 'شق حنك يسبب قلساً أنفياً لا جيب مريء علوياً أعمى لدى مولود.' },
      { en: 'Pyloric stenosis causes projectile vomiting weeks later, not frothy secretions.', ar: 'تضيق بواب يسبب قيئاً قذفياً بعد أسابيع لا إفرازات رغوية لدى مولود.' },
      { en: 'Correct — oesophageal atresia pools secretions and chokes baby on first feeds.', ar: 'صحيح — رتق مريء يجمع إفرازات ويخنق طفلاً برضعات أولى بعد ولادة مباشرة.' },
      { en: 'Hirschsprung affects colon ganglion cells causing delayed meconium and distension.', ar: 'هيرشسبرونغ يؤثر خلايا عقد قولون مسبباً عقياً مؤجلاً وانتفاخاً لدى مولود جديد.' },
    ],
  },
  'q-L10-036-04': {
    vignette: { en: 'Exposed bowel needs protection from drying and heat loss.', ar: 'أمعاء مكشوفة تحتاج حماية من جفاف وفقدان حرارة لدى مولود جديد مريض.' },
    optionRationales: [
      { en: 'Cleft lip needs feeding support and surgical planning, not saline dressings.', ar: 'شق شفة يحتاج دعم رضاعة وتخطيطاً جراحياً لا ضمادات ملحية دافئة رطبة.' },
      { en: 'Talipes is managed with manipulation and casting, not warm saline.', ar: 'حنف قدم يدبر معالجة وتجبيراً لا محلولاً ملحياً دافئاً على جلد سليم.' },
      { en: 'Milia are harmless spots needing no dressing or treatment whatsoever.', ar: 'دخنيات بقع غير ضارة لا تحتاج ضماداً أو علاجاً إطلاقاً لدى مولود.' },
      { en: 'Correct — gastroschisis bowel needs warm saline dressing preventing moisture and heat loss.', ar: 'صحيح — أمعاء انشقاق بطن تحتاج ضماداً ملحياً دافئاً يمنع فقدان رطوبة وحرارة.' },
    ],
  },
  'q-L10-036-05': {
    vignette: { en: 'Green vomit after feeds alarms the neonatal surgical team.', ar: 'قيء أخضر بعد رضعات ينذر فريق جراحة حديثي ولادة اليوم بالمستشفى صباحاً.' },
    optionRationales: [
      { en: 'Correct — bilious vomiting suggests intestinal obstruction needing urgent surgical evaluation immediately.', ar: 'صحيح — قيء صفراوي يشير انسداد أمعاء يحتاج تقييماً جراحياً عاجلاً فوراً دون تأخير.' },
      { en: 'Overfeeding produces milky possets, never green bile-stained vomiting repeatedly.', ar: 'إفراط رضاعة ينتج قلساً حليبياً لا قيئاً أخضر مصبوغ صفراء مراراً أبداً إطلاقاً.' },
      { en: 'Reflux brings milk up, not intestinal bile contents after feeds.', ar: 'ارتجاع يجلب حليباً لأعلى لا محتويات صفراء أمعاء بعد رضعات مولود جديد.' },
      { en: 'Green vomiting is never normal and always needs urgent escalation.', ar: 'قيء أخضر ليس طبيعياً أبداً ويحتاج دائماً تصعيداً عاجلاً لدى مولود جديد.' },
    ],
  },
  'q-L10-036-06': {
    vignette: { en: 'Preconception advice aims to protect early neural tube closure.', ar: 'نصيحة قبل حمل تهدف حماية انغلاق أنبوب عصبي مبكر لدى جنين نامٍ.' },
    optionRationales: [
      { en: 'Vitamin C supports collagen, not neural tube closure in embryos.', ar: 'فيتامين سي يدعم كولاجيناً لا انغلاق أنبوب عصبي بأجنة نامية مبكرة أبداً.' },
      { en: 'Correct — folic acid before and early pregnancy prevents neural tube defects.', ar: 'صحيح — حمض فوليك قبل حمل مبكر يمنع عيوب أنبوب عصبي لدى جنين.' },
      { en: 'Vitamin E is antioxidant without proven neural tube defect prevention.', ar: 'فيتامين هاء مضاد أكسدة دون منع مثبت عيوب أنبوب عصبي جنينية مبكرة.' },
      { en: 'Vitamin K prevents newborn bleeding, unrelated to neural tube formation.', ar: 'فيتامين كاف يمنع نزيف مولود لا علاقة له بتكون أنبوب عصبي جنيني.' },
    ],
  },
  'q-L10-036-07': {
    vignette: { en: 'An open spinal sac needs protection from pressure and infection.', ar: 'كيس فقري مفتوح يحتاج حماية من ضغط وعدوى لدى مولود جديد مريض.' },
    optionRationales: [
      { en: 'Supine pressure ruptures the sac and exposes neural tissue dangerously.', ar: 'ضغط استلقاء ظهري يمزق كيساً ويكشف نسيجاً عصبياً خطيراً لدى مولود مريض.' },
      { en: 'Bathing contaminates exposed neural tissue and risks meningitis and damage.', ar: 'استحمام يلوث نسيجاً عصبياً مكشوفاً ويخاطر التهاب سحايا وتلفاً لدى مولود جديد.' },
      { en: 'Correct — prone position with sterile cover protects myelomeningocele sac from damage.', ar: 'صحيح — وضع انبطاح بغطاء معقم يحمي كيس قيلة نخاعية سحائية من تلف.' },
      { en: 'Massage traumatises exposed neural tissue and must never be attempted.', ar: 'تدليك يصدم نسيجاً عصبياً مكشوفاً ويجب لا يحاول أبداً لدى مولود مريض.' },
    ],
  },
  'q-L10-036-08': {
    vignette: { en: 'Abdominal distension grows while meconium still has not passed.', ar: 'انتفاخ بطن ينمو بينما عقي لم يمر بعد لدى مولود جديد مريض.' },
    optionRationales: [
      { en: 'Reflux affects upper gut, not colonic ganglion absence causing obstruction.', ar: 'ارتجاع يؤثر أمعاء علوية لا غياب عقد قولون يسبب انسداداً لدى مولود.' },
      { en: 'Gastroenteritis causes diarrhoea, opposite of delayed meconium with distension pattern.', ar: 'التهاب معدة يسبب إسهالاً عكس عقي مؤجل بنمط انتفاخ لدى مولود جديد.' },
      { en: 'Simple constipation does not explain this newborn obstruction presentation safely.', ar: 'إمساك بسيط لا يفسر عرض انسداد مولود هذا بأمان دون تقييم جراحي.' },
      { en: 'Correct — delayed meconium with distension suggests Hirschsprung disease from absent ganglion cells.', ar: 'صحيح — عقي مؤجل بانتفاخ يشير مرض هيرشسبرونغ من غياب خلايا عقد قولون.' },
    ],
  },
  'q-L10-036-09': {
    vignette: { en: 'Hip stability is tested during routine newborn examination manoeuvres today.', ar: 'ثبات ورك يفحص أثناء مناورات فحص مولود روتينية اليوم بقسم أمومة مزدحم.' },
    optionRationales: [
      { en: 'Correct — Ortolani manoeuvre detects dislocated hip reducing with a clunk.', ar: 'صحيح — مناورة أورتولاني تكشف وركاً مخلوعاً يرد بفرقعة لدى مولود جديد صغير.' },
      { en: 'Babinski assesses plantar reflex and upper motor neuron signs instead.', ar: 'بابنسكي يقيم منعكس أخمص وعلامات عصبون حركي علوي بدلاً من ورك مولود.' },
      { en: 'Kernig sign tests meningeal irritation, unrelated to newborn hip stability.', ar: 'علامة كيرنيغ تفحص تهيج سحائياً لا علاقة لها بثبات ورك مولود أبداً.' },
      { en: 'Romberg tests balance proprioception in standing older children and adults.', ar: 'رومبيرغ يفحص توازن حس عميق لدى أطفال أكبر وبالغين واقفين لا مواليد.' },
    ],
  },
  'q-L10-036-10': {
    vignette: { en: 'Cyanosis during feeds accompanies a murmur in newborn baby.', ar: 'زرقة أثناء رضعات ترافق نفخة لدى طفل مولود جديد بقسم حديثي ولادة.' },
    optionRationales: [
      { en: 'Reassurance misses critical congenital heart disease until duct closure collapse.', ar: 'طمأنة تفوت مرض قلب خلقياً حرجاً حتى انهيار انغلاق قناة لدى مولود.' },
      { en: 'Correct — escalate urgently for cardiac assessment; feeding cyanosis suggests critical heart disease.', ar: 'صحيح — صعّد عاجلاً لتقييم قلبي فزرقة رضاعة تشير مرض قلب حرجاً محتملاً.' },
      { en: 'More feeds increase oxygen demand and aspiration risk during cyanosis.', ar: 'رضعات أكثر تزيد طلب أكسجين وخطر شفط أثناء زرقة مولود قلب خلقي.' },
      { en: 'Discharge sends a possibly duct-dependent baby home to collapse unmonitored.', ar: 'خروج يرسل طفلاً معتمد قناة محتملاً بيتاً ينهار دون مراقبة طبية آمنة.' },
    ],
  },
  'q-L10-036-11': {
    vignette: { en: 'An open sac is seen on a newborn baby back.', ar: 'كيس مفتوح يرى على ظهر طفل مولود جديد بقسم أمومة اليوم صباحاً.' },
    optionRationales: [
      { en: 'Supine lying presses and may rupture the exposed spinal sac.', ar: 'استلقاء ظهري يضغط وقد يمزق كيساً فقرياً مكشوفاً لدى مولود جديد مريض.' },
      { en: 'Pressing the sac damages neural tissue and risks infection catastrophically.', ar: 'ضغط كيس يتلف نسيجاً عصبياً ويخاطر عدوى كارثياً لدى مولود جديد مريض.' },
      { en: 'Correct — prone, sterile saline dressing cover and urgent escalation protect sac.', ar: 'صحيح — انبطاح وغطاء ضماد ملحي معقم وتصعيد عاجل يحمي كيساً فقرياً مكشوفاً.' },
      { en: 'Bathing contaminates neural tissue and risks meningitis and sac rupture.', ar: 'استحمام يلوث نسيجاً عصبياً ويخاطر التهاب سحايا وتمزق كيس لدى مولود مريض.' },
    ],
  },
  'q-L10-036-12': {
    vignette: { en: 'Parents receive unexpected news about their baby congenital anomaly today.', ar: 'والدان يتلقيان خبراً غير متوقع شذوذ طفلهما خلقي اليوم بقسم حديثي ولادة.' },
    optionRationales: [
      { en: 'Avoiding information leaves parents imagining worse and unable to consent.', ar: 'تجنب معلومات يترك والدين يتخيلان أسوأ وغير قادرين موافقة علاج طفلهما.' },
      { en: 'Blame is cruel, usually inaccurate and destroys trust in team.', ar: 'لوم قاسٍ غير دقيق عادة ويدمر ثقة بفريق رعاية طفل شذوذ خلقي.' },
      { en: 'Promising full recovery may be dishonest before assessment and surgery.', ar: 'وعد تعافٍ كامل قد يكون غير صادق قبل تقييم وجراحة طفل.' },
      { en: 'Correct — honest sensitive information with support and realistic hope builds trust.', ar: 'صحيح — معلومات صادقة حساسة بدعم وأمل واقعي تبني ثقة والدين بفريق.' },
    ],
  },
  // quiz-NV-L10-037 — Care of the Small-for-Gestational-Age Infant
  'q-L10-037-01': {
    vignette: { en: 'Birth weight is plotted against gestation centile charts after delivery.', ar: 'وزن ولادة يرسم ضد مخططات مئوية حمل بعد ولادة طفل صغير اليوم.' },
    optionRationales: [
      { en: 'Median weight is average growth, not small for gestational age.', ar: 'وزن متوسط نمو متوسط لا صغير لعمر حمل لدى طفل مولود.' },
      { en: 'Correct — small for gestational age means below tenth centile birth weight.', ar: 'صحيح — صغير لعمر حمل يعني تحت مئوي عاشر وزن ولادة طفل مولود.' },
      { en: 'That centile describes large babies, opposite of growth restriction definition.', ar: 'مئوي ذاك يصف أطفالاً كباراً عكس تعريف تقييد نمو لدى طفل مولود.' },
      { en: 'Average weight by definition cannot be small for gestational age.', ar: 'وزن متوسط بالتعريف لا يمكن صغيراً لعمر حمل لدى طفل مولود سليم.' },
    ],
  },
  'q-L10-037-02': {
    vignette: { en: 'Antenatal scans showed slowing fetal growth across third trimester weeks.', ar: 'مسوح قبل ولادة أظهرت تباطؤ نمو جنين عبر أسابيع ثلث ثالث حمل.' },
    optionRationales: [
      { en: 'Excess maternal gain tends toward larger babies, not growth restriction.', ar: 'زيادة أم مفرطة تميل أطفالاً أكبر لا تقييد نمو جنين داخل رحم.' },
      { en: 'Sleep duration does not restrict placental nutrient transfer to fetus.', ar: 'مدة نوم لا تقيد انتقال مغذيات مشيمة جنيناً نامياً داخل رحم أم.' },
      { en: 'Correct — placental insufficiency reduces nutrient transfer limiting fetal growth before birth.', ar: 'صحيح — قصور مشيمة يقلل انتقال مغذيات محدداً نمو جنين قبل ولادة طفل.' },
      { en: 'High calcium is not a common cause of fetal growth restriction.', ar: 'كالسيوم عالٍ ليس سبباً شائعاً تقييد نمو جنين داخل رحم أم حامل.' },
    ],
  },
  'q-L10-037-03': {
    vignette: { en: 'A small baby has minimal fuel reserves after birth today.', ar: 'طفل صغير لديه احتياطيات وقود أدنى بعد ولادة اليوم بقسم حديثي ولادة.' },
    optionRationales: [
      { en: 'Calcium problems are less characteristic than glucose depletion in these babies.', ar: 'مشكلات كالسيوم أقل تميزاً من استنفاد غلوكوز لدى أطفال صغار مولودين ضعفاء.' },
      { en: 'Obesity is a later concern, not immediate newborn metabolic risk.', ar: 'سمنة قلق لاحق لا خطر أيضي مولود فوري لدى طفل صغير ضعيف.' },
      { en: 'Hypertension may feature later life, not common immediate postnatal problem.', ar: 'ارتفاع ضغط قد يظهر حياة لاحقة لا مشكلة بعد ولادة فورية شائعة.' },
      { en: 'Correct — small glycogen stores make hypoglycaemia common after birth in growth restriction.', ar: 'صحيح — مخازن غليكوجين صغيرة تجعل نقص سكر شائعاً بعد ولادة بتقييد نمو.' },
    ],
  },
  'q-L10-037-04': {
    vignette: { en: 'A thin small baby loses heat rapidly after delivery today.', ar: 'طفل صغير نحيف يفقد حرارة بسرعة بعد ولادة اليوم بقسم أمومة مزدحم.' },
    optionRationales: [
      { en: 'Correct — skin-to-skin contact with a hat conserves heat in small babies.', ar: 'صحيح — تماس جلد لجلد بقبعة يحفظ حرارة لدى أطفال صغار مولودين ضعفاء.' },
      { en: 'Cold cot conducts heat away from a baby with little fat.', ar: 'سرير بارد يوصل حرارة بعيداً طفلاً بدهن قليل بعد ولادة مباشرة خطيراً.' },
      { en: 'Open window creates draughts stripping heat by convection from skin.', ar: 'نافذة مفتوحة تخلق تيارات تجرد حرارة بحمل من جلد طفل صغير مكشوف.' },
      { en: 'Wet towel accelerates evaporative cooling, opposite of warming care needed.', ar: 'منشفة مبللة تسرع تبريداً تبخيرياً عكس رعاية تدفئة لازمة لطفل صغير ضعيف.' },
    ],
  },
  'q-L10-037-05': {
    vignette: { en: 'A plethoric small baby has many red cells breaking down.', ar: 'طفل صغير محتقن لديه خلايا حمراء كثيرة تتكسر بعد ولادة مباشرة اليوم.' },
    optionRationales: [
      { en: 'Infection risk relates immune maturity, not red cell mass excess.', ar: 'خطر عدوى يتعلق نضج مناعة لا فرط كتلة خلايا حمراء لدى رضيع.' },
      { en: 'Correct — polycythaemia increases red cell breakdown raising bilirubin and jaundice risk.', ar: 'صحيح — كثرة حمر تزيد تكسر خلايا حمراء رافعة بيليروبين وخطر يرقان رضيع.' },
      { en: 'Fever suggests infection or overheating, not polycythaemia itself in newborns.', ar: 'حمى تشير عدوى أو فرط حرارة لا كثرة حمر نفسها لدى مواليد.' },
      { en: 'Diarrhoea is not a direct consequence of raised red cell mass.', ar: 'إسهال ليس نتيجة مباشرة كتلة خلايا حمراء مرتفعة لدى طفل مولود صغير.' },
    ],
  },
  'q-L10-037-06': {
    vignette: { en: 'Feeding plan protects glucose in a growth-restricted newborn baby today.', ar: 'خطة رضاعة تحمي غلوكوزاً لدى طفل مولود مقيد نمو اليوم بقسم أمومة.' },
    optionRationales: [
      { en: 'Delaying feeds depletes tiny glycogen stores and precipitates hypoglycaemia quickly.', ar: 'تأخير رضعات يستنفد مخازن غليكوجين صغيرة ويرسب نقص سكر بسرعة لدى مولود.' },
      { en: 'Small rare feeds provide insufficient glucose and calories for catch-up.', ar: 'رضعات صغيرة نادرة توفر غلوكوزاً وسعرات غير كافية لحاق نمو طفل صغير.' },
      { en: 'Correct — early frequent feeding prevents hypoglycaemia and supports growth in small babies.', ar: 'صحيح — رضاعة مبكرة متكررة تمنع نقص سكر وتدعم نمواً لدى أطفال صغار.' },
      { en: 'Water only starves the baby and risks hyponatraemia without nutrition.', ar: 'ماء فقط يجوع طفلاً ويخاطر نقص صوديوم دون تغذية لدى مولود صغير.' },
    ],
  },
  'q-L10-037-07': {
    vignette: { en: 'Daily chart review tracks stability in a small newborn baby.', ar: 'مراجعة مخطط يومي تتبع استقراراً لدى طفل مولود صغير بقسم حديثي ولادة.' },
    optionRationales: [
      { en: 'Hair colour gives no information about growth or metabolic stability.', ar: 'لون شعر لا يعطي معلومات نمو أو استقرار أيضي لدى طفل صغير.' },
      { en: 'Vision screening is later routine, not daily small baby monitoring.', ar: 'فحص رؤية روتيني لاحق لا مراقبة طفل صغير يومية بقسم حديثي ولادة.' },
      { en: 'Hearing screening alone misses glucose and growth trends needing action.', ar: 'فحص سمع وحده يفوت اتجاهات غلوكوز ونمو تحتاج فعلاً لدى طفل صغير.' },
      { en: 'Correct — daily weight and glucose track growth adequacy and metabolic stability.', ar: 'صحيح — وزن وغلوكوز يوميان يتبعان كفاية نمو واستقراراً أيضياً لدى طفل صغير.' },
    ],
  },
  'q-L10-037-08': {
    vignette: { en: 'Clinic follow-up continues after a growth-restricted baby goes home.', ar: 'متابعة عيادة تستمر بعد ذهاب طفل مقيد نمو بيتاً مع والدين اليوم.' },
    optionRationales: [
      { en: 'Correct — growth and development follow-up detects delay needing early intervention support.', ar: 'صحيح — متابعة نمو وتطور تكشف تأخراً يحتاج دعم تدخل مبكر لطفل صغير.' },
      { en: 'Weight alone misses developmental delay, a major growth restriction risk.', ar: 'وزن وحده يفوت تأخر تطور خطر تقييد نمو رئيسياً لدى طفل صغير.' },
      { en: 'Feeding alone misses growth trajectory and neurodevelopmental progress over time.', ar: 'رضاعة وحدها تفوت مسار نمو وتقدم تطور عصبي عبر وقت طفل صغير.' },
      { en: 'Sleep alone does not assess growth, development or metabolic health.', ar: 'نوم وحده لا يقيم نمواً أو تطوراً أو صحة أيضية طفل صغير.' },
    ],
  },
  'q-L10-037-09': {
    vignette: { en: 'Chronic placental insufficiency stresses the fetus before labour begins today.', ar: 'قصور مشيمة مزمن يجهد جنيناً قبل بدء مخاض اليوم لدى أم حامل.' },
    optionRationales: [
      { en: 'Large babies face shoulder dystocia more than meconium aspiration specifically.', ar: 'أطفال كبار يواجهون عسر كتف أكثر شفط عقي خصيصاً أثناء ولادة صعبة.' },
      { en: 'Correct — severe growth restriction chronic hypoxia triggers meconium passage in utero.', ar: 'صحيح — تقييد نمو شديد نقص أكسجة مزمن يثير مرور عقي داخل رحم.' },
      { en: 'Short labour reduces intrapartum stress exposure for most healthy fetuses.', ar: 'مخاض قصير يقلل تعرض إجهاد أثناء ولادة لمعظم أجنة أصحاء نامية طبيعياً.' },
      { en: 'Maternal wellness does not create fetal hypoxia or meconium passage.', ar: 'عافية أم لا تخلق نقص أكسجة جنين أو مرور عقي داخل رحم.' },
    ],
  },
  'q-L10-037-10': {
    vignette: { en: 'Jitteriness accompanies low glucose in a small newborn baby today.', ar: 'ارتجاف يرافق غلوكوزاً منخفضاً لدى طفل مولود صغير اليوم بقسم حديثي ولادة.' },
    optionRationales: [
      { en: 'Water contains no glucose and displaces milk this baby needs.', ar: 'ماء لا يحتوي غلوكوزاً ويزيح حليباً يحتاجه طفل هذا صغير منخفض سكر.' },
      { en: 'Ignoring symptomatic hypoglycaemia risks seizures and brain injury in newborns.', ar: 'تجاهل نقص سكر عرضي يخاطر نوبات وإصابة دماغ لدى مواليد صغار ضعفاء.' },
      { en: 'Correct — feed promptly, recheck glucose and escalate if still low afterwards.', ar: 'صحيح — أطعم بسرعة وأعد فحص غلوكوز وصعّد إذا ما زال منخفضاً بعدها.' },
      { en: 'Delaying feeding prolongs neuroglycopenia in a baby with minimal reserves.', ar: 'تأخير رضاعة يطيل نقص غلوكوز عصبياً لدى طفل باحتياطيات أدنى صغيرة جداً.' },
    ],
  },
  'q-L10-037-11': {
    vignette: { en: 'A mother blames herself for her baby small size.', ar: 'أم تلوم نفسها حجم طفلها صغيراً بعد ولادة بقسم أمومة اليوم صباحاً.' },
    optionRationales: [
      { en: 'Dismissing concern invalidates anxiety and misses feeding support she needs.', ar: 'رفض قلق يبطل قلقاً ويفوت دعم رضاعة تحتاجه أم طفل صغير ضعيف.' },
      { en: 'Avoiding topic leaves guilt and questions unanswered, undermining trust badly.', ar: 'تجنب موضوع يترك ذنباً وأسئلة دون إجابة مقوضاً ثقة بشكل سيئ جداً.' },
      { en: 'Blaming diet is usually inaccurate and cruel after growth restriction.', ar: 'لوم حمية غير دقيق عادة وقاسٍ بعد تقييد نمو طفل صغير مولود.' },
      { en: 'Correct — acknowledge concern, explain monitoring and support feeding without blame.', ar: 'صحيح — اعترف قلقاً واشرح مراقبة وادعم رضاعة دون لوم أم طفل صغير.' },
    ],
  },
  'q-L10-037-12': {
    vignette: { en: 'Glucose stays low despite frequent effective feeds given today repeatedly.', ar: 'غلوكوز يبقى منخفضاً رغم رضعات فعالة متكررة معطاة اليوم مراراً لطفل صغير.' },
    optionRationales: [
      { en: 'Correct — persistent low glucose despite feeding needs urgent report and intravenous assessment.', ar: 'صحيح — غلوكوز منخفض مستمر رغم رضاعة يحتاج إبلاغاً عاجلاً وتقييماً وريدياً متخصصاً.' },
      { en: 'Mild early weight loss is expected and monitored, not emergency.', ar: 'فقدان وزن مبكر خفيف متوقع ويراقب لا طارئ لدى طفل صغير.' },
      { en: 'Sleepiness after a feed is common if glucose remains stable.', ar: 'نعاس بعد رضعة شائع إذا غلوكوز يبقى مستقراً لدى طفل صغير سليم.' },
      { en: 'Hiccups are benign after feeds and need no urgent reporting.', ar: 'فواق حميد بعد رضعات ولا يحتاج إبلاغاً عاجلاً لدى طفل صغير سليم.' },
    ],
  },
  // quiz-NV-L10-038 — Kangaroo Care and Bonding in the Neonatal Unit
  'q-L10-038-01': {
    vignette: { en: 'A preterm baby rests upright on a parent bare chest.', ar: 'طفل خديج يستريح منتصباً على صدر والد عارٍ بقسم حديثي ولادة اليوم.' },
    optionRationales: [
      { en: 'Incubator alone excludes parental skin contact defining kangaroo care practice.', ar: 'حاضنة وحدها تستبعد تماس جلد والدين يعرف ممارسة رعاية كنغر لخديج مستقر.' },
      { en: 'Tube feeding delivers milk, not skin-to-skin warmth and bonding contact.', ar: 'رضاعة أنبوب توصل حليباً لا دفء جلد لجلد وتماس ارتباط لطفل خديج.' },
      { en: 'Correct — kangaroo care is skin-to-skin contact between parent and preterm baby.', ar: 'صحيح — رعاية كنغر تماس جلد لجلد بين والد وطفل خديج مستقر صغير.' },
      { en: 'Isolation separates parents and baby, opposite of kangaroo care principles.', ar: 'عزل يفصل والدين وطفلاً عكس مبادئ رعاية كنغر لخديج مستقر صغير تماماً.' },
    ],
  },
  'q-L10-038-02': {
    vignette: { en: 'Stability assessment decides which babies start kangaroo care sessions today.', ar: 'تقييم استقرار يقرر أطفالاً يبدؤون جلسات رعاية كنغر اليوم بقسم حديثي ولادة.' },
    optionRationales: [
      { en: 'Toddlers are mobile and outside neonatal kangaroo care evidence base.', ar: 'أطفال دارجون متحركين وخارج قاعدة أدلة رعاية كنغر حديثي ولادة أصلاً نهائياً.' },
      { en: 'Older children do not need incubator or skin-to-skin thermal care.', ar: 'أطفال أكبر لا يحتاجون حاضنة أو رعاية حرارية جلد لجلد يومية أبداً.' },
      { en: 'Mothers benefit emotionally, but baby is the primary clinical beneficiary.', ar: 'أمهات يستفدن عاطفياً لكن طفل مستفيد سريري أساسي برعاية كنغر حديثي ولادة.' },
      { en: 'Correct — stable preterm low birth weight infants benefit most from kangaroo care.', ar: 'صحيح — رضّع خدج مستقرون وزن ولادة منخفض يستفيدون أكثر رعاية كنغر يومية.' },
    ],
  },
  'q-L10-038-03': {
    vignette: { en: 'Physiology stabilises during prolonged skin-to-skin contact with a parent.', ar: 'فيزيولوجيا تستقر أثناء تماس جلد لجلد مطول بوالد طفل خديج مستقر صغير.' },
    optionRationales: [
      { en: 'Correct — kangaroo care maintains temperature and breathing stability in preterm infants.', ar: 'صحيح — رعاية كنغر تحفظ حرارة واستقرار تنفس لدى رضّع خدج صغار مستقرين.' },
      { en: 'Glucose may stabilise indirectly, but temperature and breathing are primary.', ar: 'غلوكوز قد يستقر غير مباشرة لكن حرارة وتنفس أساسيان برعاية كنغر خديج.' },
      { en: 'Weight gain follows feeding over days, not immediate kangaroo effect.', ar: 'زيادة وزن تتبع رضاعة عبر أيام لا أثر كنغر فوري لدى خديج.' },
      { en: 'Vision development is not maintained by skin-to-skin contact sessions directly.', ar: 'تطور رؤية لا يحفظ بجلسات تماس جلد لجلد مباشرة لدى طفل خديج.' },
    ],
  },
  'q-L10-038-04': {
    vignette: { en: 'Positioning teaching keeps airway visible during kangaroo care sessions today.', ar: 'تعليم وضع يبقي مجرى مرئياً أثناء جلسات رعاية كنغر اليوم بقسم حديثي ولادة.' },
    optionRationales: [
      { en: 'Flat supine position loses chest contact warmth and bonding benefits.', ar: 'وضع استلقاء مسطح يفقد دفء تماس صدر وفوائد ارتباط طفل خديج مستقر.' },
      { en: 'Correct — upright between breasts with head turned keeps airway open safely.', ar: 'صحيح — منتصب بين ثديين برأس ملتف يبقي مجرى مفتوحاً بأمان لطفل خديج.' },
      { en: 'Face down on pillow risks airway obstruction and suffocation dangerously.', ar: 'وجه لأسفل على وسادة يخاطر انسداد مجرى واختناقاً خطيراً لدى رضيع صغير.' },
      { en: 'Standing a preterm baby is impossible and unsafe for airway.', ar: 'إيقاف طفل خديج مستحيل وغير آمن لمجرى هواء صغير هش جداً أبداً.' },
    ],
  },
  'q-L10-038-05': {
    vignette: { en: 'Evidence review informs parents about kangaroo care benefits beyond warmth.', ar: 'مراجعة أدلة تعلم والدين فوائد رعاية كنغر بعد دفء طفل خديج مستقر.' },
    optionRationales: [
      { en: 'Hair growth is not an evidenced kangaroo care outcome studied.', ar: 'نمو شعر ليس نتيجة رعاية كنغر مثبتة مدروسة لدى أطفال خدج صغار.' },
      { en: 'Birth weight is already determined before kangaroo care begins postnatally.', ar: 'وزن ولادة محدد أصلاً قبل بدء رعاية كنغر بعد ولادة طفل خديج.' },
      { en: 'Correct — kangaroo care improves breastfeeding rates through closeness and milk production.', ar: 'صحيح — رعاية كنغر تحسن معدلات رضاعة طبيعية عبر قرب وإنتاج حليب أم.' },
      { en: 'Labour duration precedes birth and cannot be changed by kangaroo.', ar: 'مدة مخاض تسبق ولادة ولا يمكن تغييرها برعاية كنغر بعدها أبداً إطلاقاً.' },
    ],
  },
  'q-L10-038-06': {
    vignette: { en: 'Safety observations continue throughout a kangaroo care session today.', ar: 'ملاحظات سلامة تستمر طوال جلسة رعاية كنغر اليوم بقسم حديثي ولادة مزدحم.' },
    optionRationales: [
      { en: 'Hair tells nothing about thermal or respiratory stability during sessions.', ar: 'شعر لا يخبر شيئاً استقراراً حرارياً أو تنفسياً أثناء جلسات كنغر خديج.' },
      { en: 'Nails are irrelevant to kangaroo care safety monitoring in preterm.', ar: 'أظافر غير ذات صلة بمراقبة سلامة رعاية كنغر لدى خديج صغير مستقر.' },
      { en: 'Length is growth measurement over weeks, not session safety monitoring.', ar: 'طول قياس نمو عبر أسابيع لا مراقبة سلامة جلسة كنغر طفل خديج.' },
      { en: 'Correct — monitor temperature, breathing and colour throughout kangaroo care sessions.', ar: 'صحيح — راقب حرارة وتنفساً ولوناً طوال جلسات رعاية كنغر طفل خديج مستقر.' },
    ],
  },
  'q-L10-038-07': {
    vignette: { en: 'Parents sustain longer sessions when their own comfort is supported.', ar: 'والدان يحافظان جلسات أطول عندما راحتهما تدعم بقسم حديثي ولادة اليوم صباحاً.' },
    optionRationales: [
      { en: 'Correct — comfortable chair, privacy and breaks enable sustained kangaroo care sessions.', ar: 'صحيح — كرسي مريح وخصوصية وفواصل تمكن جلسات رعاية كنغر مستمرة آمنة مريحة.' },
      { en: 'Unsupported long sessions exhaust parents and shorten kangaroo care overall.', ar: 'جلسات طويلة غير مدعومة ترهق والدين وتقصر رعاية كنغر كلياً لدى خديج.' },
      { en: 'No food or drink undermines parental stamina and milk production.', ar: 'غياب طعام أو شراب يقوض قدرة والدين وإنتاج حليب أم مرضعة خديج.' },
      { en: 'No explanation leaves parents anxious about tubes, alarms and positioning.', ar: 'غياب شرح يترك والدين قلقين أنابيب وإنذارات ووضع طفل خديج هش صغير.' },
    ],
  },
  'q-L10-038-08': {
    vignette: { en: 'A parent visits less and cries beside the incubator daily.', ar: 'والد يزور أقل ويبكي بجانب حاضنة يومياً بقسم حديثي ولادة مزدحم جداً.' },
    optionRationales: [
      { en: 'Good sleep suggests coping and recovery, not parental stress signs.', ar: 'نوم جيد يشير تكيفاً وتعافياً لا علامات إجهاد والدين طفل خديج مريض.' },
      { en: 'Correct — withdrawal with tearfulness signals parental stress needing sensitive support.', ar: 'صحيح — انسحاب ببكاء يشير إجهاد والدين يحتاج دعماً حساساً بقسم حديثي ولادة.' },
      { en: 'Confident handling shows growing competence and bonding with preterm baby.', ar: 'تعامل واثق يظهر كفاءة وارتباطاً متناميين بطفل خديج صغير مستقر بحاضنة.' },
      { en: 'Regular visits indicate engagement, opposite of withdrawal stress pattern described.', ar: 'زيارات منتظمة تشير مشاركة عكس نمط إجهاد انسحاب موصوف لدى والد خديج.' },
    ],
  },
  'q-L10-038-09': {
    vignette: { en: 'Both parents take turns holding their preterm baby skin-to-skin.', ar: 'والدان يتناوبان حمل طفلهما خديج جلداً لجلد بقسم حديثي ولادة اليوم صباحاً.' },
    optionRationales: [
      { en: 'Staffing levels are not the reason to involve both parents.', ar: 'مستويات طاقم ليست سبب إشراك والدين كليهما برعاية طفل خديج مستقر صغير.' },
      { en: 'Saving money is not the purpose of family integrated care.', ar: 'توفير مال ليس غرض رعاية عائلة متكاملة بقسم حديثي ولادة متخصص أبداً.' },
      { en: 'Correct — both parents bonding builds shared confidence handling their preterm baby.', ar: 'صحيح — ارتباط والدين كليهما يبني ثقة مشتركة تعامل طفلهما خديج هش صغير.' },
      { en: 'Shift length is a roster issue unrelated to parental involvement.', ar: 'طول وردية قضية جدول لا علاقة لها بمشاركة والدين رعاية خديج صغير.' },
    ],
  },
  'q-L10-038-10': {
    vignette: { en: 'Saturation falls during a kangaroo care session this afternoon today.', ar: 'تشبع ينخفض أثناء جلسة رعاية كنغر بعد ظهر اليوم بقسم حديثي ولادة.' },
    optionRationales: [
      { en: 'Continuing regardless risks bradycardia and hypoxic injury in preterm baby.', ar: 'متابعة بغض نظر تخاطر بطء قلب وإصابة نقص أكسجة لدى طفل خديج.' },
      { en: 'Stopping all future sessions loses benefits after one unstable episode.', ar: 'إيقاف كل جلسات مستقبلية يفقد فوائد بعد نوبة عدم استقرار واحدة عابرة.' },
      { en: 'Ignoring desaturation abandons monitoring that keeps kangaroo care safe.', ar: 'تجاهل انخفاض أكسجة يتخلى مراقبة تبقي رعاية كنغر آمنة لطفل خديج هش.' },
      { en: 'Correct — reposition, support breathing and return to incubator if instability persists.', ar: 'صحيح — أعد وضعاً وادعم تنفساً وعد حاضنة إذا عدم استقرار يستمر.' },
    ],
  },
  'q-L10-038-11': {
    vignette: { en: 'Fear of hurting fragile baby stops a parent holding him.', ar: 'خوف إيذاء طفل هش يوقف والداً حمله بقسم حديثي ولادة اليوم صباحاً.' },
    optionRationales: [
      { en: 'Correct — explain gentle holding and skin-to-skin are safe and beneficial.', ar: 'صحيح — اشرح حملاً لطيفاً وجلداً لجلد آمنان ومفيدان لطفل خديج مستقر صغير.' },
      { en: 'Agreeing reinforces fear and deprives baby of bonding and warmth.', ar: 'موافقة تعزز خوفاً وتحرم طفلاً ارتباطاً ودفئاً من والدين محبين قلقين جداً.' },
      { en: 'Discouraging contact harms bonding without improving preterm baby safety outcomes.', ar: 'تثبيط تماس يضر ارتباطاً دون تحسين نتائج سلامة طفل خديج مستقر صغير.' },
      { en: 'Limiting visits isolates family during critical bonding and learning period.', ar: 'حد زيارات يعزل عائلة أثناء فترة ارتباط وتعلم حرجة بعد ولادة خداج.' },
    ],
  },
  'q-L10-038-12': {
    vignette: { en: 'Parent teaching checks understanding of kangaroo care purpose and value.', ar: 'تعليم والدين يفحص فهم غرض وقيمة رعاية كنغر لطفل خديج مستقر صغير.' },
    optionRationales: [
      { en: 'Comfort matters, but physiological benefits make it treatment, not extra.', ar: 'راحة تهم لكن فوائد فيزيولوجية تجعلها علاجاً لا إضافياً لطفل خديج مستقر.' },
      { en: 'Correct — kangaroo care is part of treatment for stable preterm babies.', ar: 'صحيح — رعاية كنغر جزء علاج أطفال خدج مستقرين صغار بقسم حديثي ولادة.' },
      { en: 'Evidence shows kangaroo care supports earlier discharge, not delays it.', ar: 'أدلة تظهر رعاية كنغر تدعم خروجاً أبكر لا تؤخره لدى خدج مستقرين.' },
      { en: 'Kangaroo care supports breastfeeding; it never replaces milk feeds themselves.', ar: 'رعاية كنغر تدعم رضاعة طبيعية ولا تستبدل رضعات حليب نفسها أبداً إطلاقاً.' },
    ],
  },
  // quiz-NV-L10-039 — Discharge Planning and Parent Education for the Newborn
  'q-L10-039-01': {
    vignette: { en: 'Discharge readiness is assessed after days in neonatal unit care.', ar: 'جاهزية خروج تقيم بعد أيام رعاية وحدة حديثي ولادة لطفل خديج مستقر.' },
    optionRationales: [
      { en: 'One feed does not prove sustained feeding competence or growth.', ar: 'رضعة واحدة لا تثبت كفاءة رضاعة مستمرة أو نمواً لدى طفل خديج.' },
      { en: 'Ongoing weight loss suggests feeding inadequacy needing support before discharge.', ar: 'فقدان وزن مستمر يشير عدم كفاية رضاعة يحتاج دعماً قبل خروج طفل.' },
      { en: 'Recent apnoea requires monitoring period before safe discharge home planning.', ar: 'انقطاع نفس حديث يتطلب فترة مراقبة قبل تخطيط خروج بيت آمن لطفل.' },
      { en: 'Correct — stable temperature in open cot shows physiological readiness for discharge.', ar: 'صحيح — حرارة مستقرة بسرير مفتوح تظهر جاهزية فيزيولوجية خروج طفل خديج مستقر.' },
    ],
  },
  'q-L10-039-02': {
    vignette: { en: 'Parents explain feeding plan back in their own words.', ar: 'والدان يشرحان خطة رضاعة عائداً بكلماتهما الخاصة قبل خروج طفل مولود جديد.' },
    optionRationales: [
      { en: 'Correct — teach-back confirms understanding when parents explain instructions themselves accurately.', ar: 'صحيح — إعادة شرح تؤكد فهماً عندما والدان يشرحان تعليمات بنفسهما بدقة كاملة.' },
      { en: 'Leaflet alone cannot confirm literacy, language or actual understanding achieved.', ar: 'نشرة وحدها لا تؤكد معرفة قراءة أو لغة أو فهماً فعلياً محققاً.' },
      { en: 'Silence may hide confusion parents fear admitting before discharge home.', ar: 'صمت قد يخفي ارتباكاً يخاف والدين اعترافه قبل خروج بيت طفل مولود.' },
      { en: 'Rushing teaching guarantees gaps in feeding, safety and follow-up knowledge.', ar: 'تعليم متعجل يضمن فجوات معرفة رضاعة وسلامة ومتابعة لدى والدين جدد قلقين.' },
    ],
  },
  'q-L10-039-03': {
    vignette: { en: 'Red flag teaching helps parents seek help promptly at home.', ar: 'تعليم علامة خطر يساعد والدين طلب مساعدة بسرعة بالبيت بعد خروج مولود.' },
    optionRationales: [
      { en: 'Hiccups are benign after feeds and need no urgent review.', ar: 'فواق حميد بعد رضعات ولا يحتاج مراجعة عاجلة لدى طفل مولود سليم.' },
      { en: 'Correct — bilious vomiting suggests obstruction needing urgent surgical review immediately.', ar: 'صحيح — قيء صفراوي يشير انسداداً يحتاج مراجعة جراحية عاجلة فوراً لدى رضيع.' },
      { en: 'Sneezing clears newborn airways and is normal without other signs.', ar: 'عطس ينظف مجاري مولود وطبيعي دون علامات أخرى مقلقة لدى طفل سليم.' },
      { en: 'Mild rash is usually benign; blistering or illness changes urgency.', ar: 'طفح خفيف حميد عادة وتقرح أو مرض يغير إلحاح تقييم رضيع صغير.' },
    ],
  },
  'q-L10-039-04': {
    vignette: { en: 'Sleep environment is checked during discharge home safety teaching today.', ar: 'بيئة نوم تفحص أثناء تعليم سلامة خروج بيت اليوم لوالدين جدد قلقين.' },
    optionRationales: [
      { en: 'Side sleeping with pillows risks rolling prone and airway obstruction.', ar: 'نوم جانب بوسائد يخاطر تدحرجاً انبطاحاً وانسداد مجرى لدى رضيع صغير نائم.' },
      { en: 'Soft toys in cot risk suffocation and overheating during sleep.', ar: 'ألعاب لينة بسرير تخاطر اختناقاً وفرط حرارة أثناء نوم رضيع صغير وحيد.' },
      { en: 'Correct — back sleeping in clear cot reduces sudden infant death risk.', ar: 'صحيح — نوم ظهر بسرير خالٍ يقلل خطر موت رضيع مفاجئ أثناء نوم.' },
      { en: 'Sofa sharing is among the most dangerous sleep arrangements known.', ar: 'مشاركة أريكة بين أخطر ترتيبات نوم معروفة لرضيع صغير ضعيف جداً أبداً.' },
    ],
  },
  'q-L10-039-05': {
    vignette: { en: 'Nappy counts are reviewed at a postnatal home visit today.', ar: 'أعداد حفاضات تراجع بزيارة بيت بعد ولادة اليوم لطفل مولود جديد صغير.' },
    optionRationales: [
      { en: 'More wet nappies suggest good hydration and milk intake generally.', ar: 'حفاضات مبللة أكثر تشير ترطيباً ومدخول حليب جيدين عموماً لدى رضيع سليم.' },
      { en: 'Single loose stool without illness rarely signals dehydration in newborns.', ar: 'براز رخو واحد دون مرض نادراً يشير جفافاً لدى مواليد جدد أصحاء.' },
      { en: 'Hunger cues are normal feeding behaviour, not dehydration signs themselves.', ar: 'إشارات جوع سلوك رضاعة طبيعي لا علامات جفاف نفسها لدى رضيع سليم.' },
      { en: 'Correct — fewer wet nappies mean falling urine output suggesting newborn dehydration.', ar: 'صحيح — حفاضات مبللة أقل تعني إخراج بول منخفضاً يشير جفاف مولود جديد.' },
    ],
  },
  'q-L10-039-06': {
    vignette: { en: 'Car seat fitting is demonstrated before discharge journey home today.', ar: 'تركيب مقعد سيارة يعرض قبل رحلة خروج بيت اليوم لطفل مولود جديد.' },
    optionRationales: [
      { en: 'Correct — correct car seat use prevents serious injury; misuse is dangerous.', ar: 'صحيح — استخدام مقعد سيارة صحيح يمنع إصابة خطيرة وسوء استخدام خطير جداً.' },
      { en: 'Safety, not paperwork, is why fitting is checked before discharge.', ar: 'سلامة لا أوراق سبب فحص تركيب قبل خروج طفل مولود جديد بيتاً.' },
      { en: 'Cost saving is irrelevant to car seat safety checking purpose.', ar: 'توفير كلفة غير ذي صلة بغرض فحص سلامة مقعد سيارة رضيع.' },
      { en: 'Scales weigh babies; car seats protect during travel home safely.', ar: 'موازين تزن أطفالاً ومقاعد سيارة تحمي أثناء سفر بيت بأمان كامل.' },
    ],
  },
  'q-L10-039-07': {
    vignette: { en: 'Home circumstances are explored sensitively before newborn discharge planning today.', ar: 'ظروف بيت تستكشف بحساسية قبل تخطيط خروج مولود اليوم مع والدين جدد.' },
    optionRationales: [
      { en: 'Breastfeeding is protective and never a safeguarding concern by itself.', ar: 'رضاعة طبيعية واقية وليست قلق حماية بحد ذاتها أبداً لدى رضيع سليم.' },
      { en: 'Correct — domestic violence at home is a safeguarding concern affecting infant safety.', ar: 'صحيح — عنف منزلي بالبيت قلق حماية يؤثر سلامة رضيع صغير ضعيف جداً.' },
      { en: 'Vaccination protects babies and indicates engaged preventive health care seeking.', ar: 'تطعيم يحمي أطفالاً ويشير طلب رعاية صحية وقائية مشاركة من والدين مهتمين.' },
      { en: 'Early discharge with support is not itself a safeguarding concern.', ar: 'خروج مبكر بدعم ليس قلق حماية بحد ذاته لدى عائلة مدعومة جيداً.' },
    ],
  },
  'q-L10-039-08': {
    vignette: { en: 'Follow-up appointments are confirmed in writing before family leaves hospital.', ar: 'مواعيد متابعة تؤكد كتابة قبل مغادرة عائلة مستشفى بطفل مولود جديد اليوم.' },
    optionRationales: [
      { en: 'Haircut timing has no clinical importance for newborn discharge safety.', ar: 'توقيت قص شعر لا أهمية سريرية له سلامة خروج مولود جديد بيتاً.' },
      { en: 'Photography is optional family choice, not essential clinical follow-up care.', ar: 'تصوير اختيار عائلة اختياري لا رعاية متابعة سريرية أساسية لطفل مولود جديد.' },
      { en: 'Correct — confirm screening and immunisation follow-up so early treatments are not missed.', ar: 'صحيح — أكد متابعة فحص وتحصين حتى علاجات مبكرة لا تفوت رضيعاً صغيراً.' },
      { en: 'Nursery tours are social arrangements unrelated to newborn medical follow-up.', ar: 'جولات حضانة ترتيبات اجتماعية لا علاقة لها بمتابعة طبية مولود جديد أبداً.' },
    ],
  },
  'q-L10-039-09': {
    vignette: { en: 'Normal newborn behaviour teaching reduces parental anxiety after discharge home.', ar: 'تعليم سلوك مولود طبيعي يقلل قلق والدين بعد خروج بيت طفل صغير.' },
    optionRationales: [
      { en: 'Never crying would suggest illness or neurological depression needing assessment.', ar: 'عدم بكاء أبداً يشير مرضاً أو اكتئاباً عصبياً يحتاج تقييماً لدى رضيع.' },
      { en: 'Constant sleep with poor feeding is a red flag sign.', ar: 'نوم مستمر برضاعة ضعيفة علامة خطر لدى طفل مولود جديد مريض صغير.' },
      { en: 'Refusing all feeds risks dehydration and hypoglycaemia needing urgent review.', ar: 'رفض كل رضعات يخاطر جفافاً ونقص سكر يحتاج مراجعة عاجلة لدى رضيع.' },
      { en: 'Correct — cluster feeding and crying are normal newborn behaviours parents expect.', ar: 'صحيح — رضاعة عنقودية وبكاء سلوكيات مولود طبيعية يتوقعها والدان جدد بالبيت عادة.' },
    ],
  },
  'q-L10-039-10': {
    vignette: { en: 'Feeding demonstration remains unsafe on planned discharge day morning today.', ar: 'عرض رضاعة يبقى غير آمن صباح يوم خروج مخطط اليوم لطفل مولود.' },
    optionRationales: [
      { en: 'Correct — more teaching and support, delaying discharge if needed for safety.', ar: 'صحيح — تعليم ودعم أكثر وتأخير خروج إذا لازم لسلامة طفل مولود جديد.' },
      { en: 'Discharging anyway risks dehydration, poor growth and readmission at home.', ar: 'خروج على أي حال يخاطر جفافاً ونمواً ضعيفاً وإعادة دخول بالبيت.' },
      { en: 'Ignoring unsafe feeding abandons baby and parents without needed skills.', ar: 'تجاهل رضاعة غير آمنة يتخلى طفلاً ووالدين دون مهارات لازمة آمنة كافية.' },
      { en: 'Blame shames parents and prevents learning safe feeding technique together.', ar: 'لوم يخزي والدين ويمنع تعلم تقنية رضاعة آمنة معاً قبل خروج بيت.' },
    ],
  },
  'q-L10-039-11': {
    vignette: { en: 'Deep jaundice reaches palms with poor feeding at home.', ar: 'يرقان عميق يصل راحتين برضاعة ضعيفة بالبيت لدى رضيع صغير مريض اليوم.' },
    optionRationales: [
      { en: 'Reassurance misses severe hyperbilirubinaemia risking kernicterus brain injury untreated prolonged.', ar: 'طمأنة تفوت فرط بيليروبين شديداً يخاطر إصابة دماغ يرقان نووي دون علاج مطول.' },
      { en: 'Correct — arrange urgent assessment for bilirubin level and feeding support today.', ar: 'صحيح — رتب تقييماً عاجلاً مستوى بيليروبين ودعم رضاعة اليوم لرضيع مصفر مريض.' },
      { en: 'Sunlight alone is unmeasured, unsafe and delays phototherapy assessment needed.', ar: 'ضوء شمس وحده غير مقاس وغير آمن ويؤخر تقييم علاج ضوئي لازم.' },
      { en: 'Waiting a week allows bilirubin brain injury to develop unchecked.', ar: 'انتظار أسبوع يتيح إصابة دماغ بيليروبين تتطور دون ضبط لدى رضيع مصفر.' },
    ],
  },
  'q-L10-039-12': {
    vignette: { en: 'Safe sleep teach-back is checked before newborn discharge home today.', ar: 'إعادة شرح نوم آمن تفحص قبل خروج مولود بيتاً اليوم مع والدين.' },
    optionRationales: [
      { en: 'Pillows risk suffocation and overheating in a newborn sleep space.', ar: 'وسائد تخاطر اختناقاً وفرط حرارة بفضاء نوم مولود جديد صغير ضعيف جداً.' },
      { en: 'Covering head increases overheating and sudden infant death risk significantly.', ar: 'تغطية رأس تزيد فرط حرارة وخطر موت رضيع مفاجئ بشكل مهم خطير.' },
      { en: 'Correct — back sleeping in clear cot shows safe sleep understanding well.', ar: 'صحيح — نوم ظهر بسرير خالٍ يظهر فهم نوم آمن جيداً لدى والدين.' },
      { en: 'Sofa sleeping with baby is extremely dangerous for suffocation risk.', ar: 'نوم أريكة بطفل خطير للغاية خطر اختناق لدى رضيع صغير ضعيف جداً.' },
    ],
  },
  // quiz-NV-L10-040 — Safe Sleep and Sudden Infant Death Syndrome Prevention
  'q-L10-040-01': {
    vignette: { en: 'Sleep position advice is given at every postnatal contact visit.', ar: 'نصيحة وضع نوم تعطى كل زيارة تماس بعد ولادة لوالدين جدد قلقين.' },
    optionRationales: [
      { en: 'Correct — back sleeping is safest and significantly lowers sudden infant death risk.', ar: 'صحيح — نوم ظهر آمن أكثر ويخفض خطر موت رضيع مفاجئ بشكل مهم.' },
      { en: 'Side position is unstable; babies roll prone increasing death risk.', ar: 'وضع جانب غير مستقر وأطفال يتدحرجون انبطاحاً زائدين خطر موت مفاجئ رضيع.' },
      { en: 'Front sleeping greatly increases sudden infant death and suffocation risk.', ar: 'نوم بطن يزيد كثيراً موت رضيع مفاجئ وخطر اختناق أثناء نوم وحيد.' },
      { en: 'Upright sleeping in seats risks airway flexion and oxygen desaturation.', ar: 'نوم منتصب بمقاعد يخاطر ثني مجرى وانخفاض أكسجة لدى رضيع صغير نائم.' },
    ],
  },
  'q-L10-040-02': {
    vignette: { en: 'Cot contents are reviewed during a home safety visit today.', ar: 'محتويات سرير تراجع أثناء زيارة سلامة بيت اليوم لعائلة رضيع صغير جديد.' },
    optionRationales: [
      { en: 'Pillows risk suffocation, overheating and airway obstruction during infant sleep.', ar: 'وسائد تخاطر اختناقاً وفرط حرارة وانسداد مجرى أثناء نوم رضيع صغير وحيد.' },
      { en: 'Correct — firm mattress with fitted sheet is the safe cot setup.', ar: 'صحيح — فراش صلب بملاءة مناسبة إعداد سرير آمن لرضيع صغير نائم وحيد.' },
      { en: 'Bumpers risk suffocation and strangulation and are not recommended anywhere.', ar: 'مصدات تخاطر اختناقاً وخنقاً ولا يوصى بها أي مكان نوم رضيع صغير.' },
      { en: 'Soft toys can cover face and cause overheating during sleep.', ar: 'ألعاب لينة قد تغطي وجهاً وتسبب فرط حرارة أثناء نوم رضيع صغير.' },
    ],
  },
  'q-L10-040-03': {
    vignette: { en: 'Room sharing duration is discussed with parents of newborn baby.', ar: 'مدة مشاركة غرفة تناقش والدين طفل مولود جديد قبل خروج بيت اليوم.' },
    optionRationales: [
      { en: 'One week is far shorter than recommended room sharing duration.', ar: 'أسبوع واحد أقصر بكثير مدة مشاركة غرفة موصى بها لرضيع صغير نائم.' },
      { en: 'Years beyond infancy are not the sudden death prevention recommendation.', ar: 'سنوات بعد رضاعة ليست توصية منع موت مفاجئ لدى طفل صغير نائم.' },
      { en: 'Correct — room sharing about six months reduces sudden infant death risk.', ar: 'صحيح — مشاركة غرفة نحو ستة أشهر تقلل خطر موت رضيع مفاجئ نوماً.' },
      { en: 'One night provides no sustained protective room sharing benefit whatsoever.', ar: 'ليلة واحدة لا توفر فائدة مشاركة غرفة واقية مستمرة إطلاقاً لرضيع صغير.' },
    ],
  },
  'q-L10-040-04': {
    vignette: { en: 'Risk factors are reviewed without blame during safe sleep teaching.', ar: 'عوامل خطر تراجع دون لوم أثناء تعليم نوم آمن لوالدين جدد قلقين.' },
    optionRationales: [
      { en: 'Breastfeeding protects against sudden infant death, reducing risk for babies.', ar: 'رضاعة طبيعية تحمي ضد موت رضيع مفاجئ مخفضة خطراً لدى أطفال رضّع.' },
      { en: 'Immunisation is associated with lower sudden infant death risk overall.', ar: 'تحصين مرتبط خطر موت رضيع مفاجئ أقل كلياً لدى أطفال رضّع صغار.' },
      { en: 'Back sleeping is the protective position recommended at every sleep.', ar: 'نوم ظهر وضع واقٍ موصى به كل نوم رضيع صغير وحيد بأمان.' },
      { en: 'Correct — smoking in the home increases sudden infant death risk significantly.', ar: 'صحيح — تدخين بالبيت يزيد خطر موت رضيع مفاجئ بشكل مهم خطير جداً.' },
    ],
  },
  'q-L10-040-05': {
    vignette: { en: 'Bed sharing risks are discussed honestly with tired new parents.', ar: 'مخاطر مشاركة سرير تناقش بصدق والدين جدد متعبين بعد ولادة طفل صغير.' },
    optionRationales: [
      { en: 'Correct — alcohol or sedatives reduce arousal making bed sharing especially unsafe.', ar: 'صحيح — كحول أو مهدئات تقلل يقظة جاعلة مشاركة سرير غير آمنة خاصة.' },
      { en: 'Breastfeeding itself is protective, though other bed sharing risks remain.', ar: 'رضاعة طبيعية نفسها واقية رغم بقاء مخاطر مشاركة سرير أخرى لدى رضيع.' },
      { en: 'Warm room alone is not the specific bed sharing danger.', ar: 'غرفة دافئة وحدها ليست خطر مشاركة سرير محدداً لدى رضيع صغير نائم.' },
      { en: 'Term babies still face suffocation risks in unsafe bed sharing.', ar: 'أطفال ناضجون ما زالوا يواجهون مخاطر اختناق بمشاركة سرير غير آمنة نوماً.' },
    ],
  },
  'q-L10-040-06': {
    vignette: { en: 'Bedding layers are checked on a warm night at home.', ar: 'طبقات فراش تفحص ليلة دافئة بالبيت لدى رضيع صغير نائم بسرير خالٍ.' },
    optionRationales: [
      { en: 'Thick duvets trap heat and risk covering baby face completely.', ar: 'ألحفة سميكة تحبس حرارة وتخاطر تغطية وجه طفل كلياً أثناء نوم وحيد.' },
      { en: 'Correct — light bedding with uncovered head prevents overheating during infant sleep.', ar: 'صحيح — فراش خفيف برأس مكشوف يمنع فرط حرارة أثناء نوم رضيع صغير.' },
      { en: 'Indoor hats trap heat through head and increase overheating risk.', ar: 'قبعات داخلية تحبس حرارة عبر رأس وتزيد خطر فرط حرارة رضيع نائم.' },
      { en: 'Hot rooms raise overheating risk, a sudden infant death factor.', ar: 'غرف حارة ترفع خطر فرط حرارة عامل موت رضيع مفاجئ أثناء نوم.' },
    ],
  },
  'q-L10-040-07': {
    vignette: { en: 'Exhausted parents might fall asleep holding baby on living furniture.', ar: 'والدان مرهقان قد ينامان حاملين طفلاً على أثاث معيشة بالبيت ليلاً متعبين.' },
    optionRationales: [
      { en: 'Cot mattress firm flat surface is designed for safe infant sleep.', ar: 'فراش سرير سطح صلب مسطح مصمم نوم رضيع آمن وحيد بسرير خالٍ.' },
      { en: 'Moses basket with firm mattress is an accepted sleep space.', ar: 'سلة موسى بفراش صلب فضاء نوم مقبول لرضيع صغير وحيد بأمان نسبي.' },
      { en: 'Correct — sofas are extremely unsafe sleep surfaces for suffocation and falls.', ar: 'صحيح — أرائك أسطح نوم غير آمنة للغاية اختناقاً وسقوطاً لدى رضيع صغير.' },
      { en: 'Firm crib provides flat clear sleep space recommended for infants.', ar: 'مهد صلب يوفر فضاء نوم مسطحاً خالياً موصى به رضّع صغار نائمين.' },
    ],
  },
  'q-L10-040-08': {
    vignette: { en: 'A cold bedroom prompts questions about extra baby bedding layers.', ar: 'غرفة نوم باردة تثير أسئلة طبقات فراش طفل إضافية لدى والدين جدد قلقين.' },
    optionRationales: [
      { en: 'Thick duvet risks overheating and face covering even in cold rooms.', ar: 'لحاف سميك يخاطر فرط حرارة وتغطية وجه حتى بغرف باردة لدى رضيع.' },
      { en: 'Covering head prevents heat loss regulation and increases death risk.', ar: 'تغطية رأس تمنع تنظيم فقدان حرارة وتزيد خطر موت رضيع مفاجئ نوماً.' },
      { en: 'Hot water bottles risk burns and overheating in infant cots.', ar: 'قرب ماء ساخن تخاطر حروقاً وفرط حرارة بسرائر رضّع صغار نائمين وحدهم.' },
      { en: 'Correct — layers with lightweight blanket to shoulders warm without head covering.', ar: 'صحيح — طبقات ببطانية خفيفة أكتافاً تدفئ دون تغطية رأس رضيع صغير نائم.' },
    ],
  },
  'q-L10-040-09': {
    vignette: { en: 'Marketed sleep aids are discussed during safe sleep education today.', ar: 'وسائل نوم مسوقة تناقش أثناء تعليم نوم آمن اليوم لوالدين جدد قلقين.' },
    optionRationales: [
      { en: 'Correct — sleep positioners increase suffocation risk and are not recommended for infants.', ar: 'صحيح — موضعات نوم تزيد خطر اختناق ولا يوصى بها رضّع صغار نائمين.' },
      { en: 'Rash is not the reason positioners are unsafe for sleep.', ar: 'طفح ليس سبب موضعات غير آمنة نوم رضيع صغير وحيد بسرير خالٍ.' },
      { en: 'Cost is irrelevant beside suffocation deaths linked to positioner use.', ar: 'كلفة غير ذات صلة بجانب وفيات اختناق مرتبطة استخدام موضع نوم رضيع.' },
      { en: 'Softness itself is hazard, not merely fit against cot frame.', ar: 'ليونة نفسها خطر لا مجرد ملاءمة ضد إطار سرير رضيع صغير نائم.' },
    ],
  },
  'q-L10-040-10': {
    vignette: { en: 'Grandparents advice conflicts with current safe sleep evidence given today.', ar: 'نصيحة أجداد تتعارض أدلة نوم آمن حالية معطاة اليوم لوالدين جدد قلقين.' },
    optionRationales: [
      { en: 'Ignoring conflict leaves unsafe side sleeping practice continuing at grandparents home.', ar: 'تجاهل تعارض يترك ممارسة نوم جانب غير آمنة مستمرة ببيت أجداد رضيع.' },
      { en: 'Correct — explain current evidence respectfully and offer family discussion together.', ar: 'صحيح — اشرح أدلة حالية باحترام واعرض نقاش عائلة معاً بشأن نوم رضيع.' },
      { en: 'Blaming grandparents alienates family support parents need with new baby.', ar: 'لوم أجداد ينفر دعم عائلة يحتاجه والدان بطفل جديد صغير متعبين جداً.' },
      { en: 'Sleep position matters greatly; side sleeping increases sudden death risk.', ar: 'وضع نوم يهم كثيراً ونوم جانب يزيد خطر موت مفاجئ رضيع نائم.' },
    ],
  },
  'q-L10-040-11': {
    vignette: { en: 'One cold room constrains a family safe sleep options tonight.', ar: 'غرفة باردة واحدة تقيد خيارات نوم آمن عائلة الليلة ببيت صغير مزدحم.' },
    optionRationales: [
      { en: 'Insisting separate rooms ignores poverty and may worsen unsafe alternatives.', ar: 'إصرار غرف منفصلة يتجاهل فقراً وقد يفاقم بدائل غير آمنة نوم رضيع.' },
      { en: 'Refusing advice abandons family to improvise dangerous sleep arrangements alone.', ar: 'رفض نصيحة يتخلى عائلة ترتجل ترتيبات نوم خطيرة وحدها لرضيع صغير ضعيف.' },
      { en: 'Correct — discuss practical safer options like cot beside bed within constraints.', ar: 'صحيح — ناقش خيارات عملية أكثر أماناً كسرير بجانب سرير ضمن قيود عائلة.' },
      { en: 'Ignoring constraints misses chances to reduce sofa or bed sharing.', ar: 'تجاهل قيود يفوت فرص تقليل مشاركة أريكة أو سرير نوم رضيع خطيرة.' },
    ],
  },
  'q-L10-040-12': {
    vignette: { en: 'Teach-back confirms cot safety understanding before family goes home today.', ar: 'إعادة شرح تؤكد فهم سلامة سرير قبل ذهاب عائلة بيتاً اليوم بطفلها.' },
    optionRationales: [
      { en: 'Pillow comfort risks suffocation; babies need firm flat clear surfaces.', ar: 'راحة وسادة تخاطر اختناقاً وأطفال يحتاجون أسطحاً صلبة مسطحة خالية نوماً آمناً.' },
      { en: 'Sofa sleep is extremely dangerous even for short naps supervised.', ar: 'نوم أريكة خطير للغاية حتى قيلولات قصيرة مراقبة لدى رضيع صغير ضعيف.' },
      { en: 'Covering head increases overheating and sudden infant death risk significantly.', ar: 'تغطية رأس تزيد فرط حرارة وخطر موت رضيع مفاجئ بشكل مهم خطير.' },
      { en: 'Correct — clear cot with back sleeping is the safe sleep combination.', ar: 'صحيح — سرير خالٍ بنوم ظهر مزيج نوم آمن لرضيع صغير وحيد ليلاً.' },
    ],
  },
  // quiz-NV-L10-041 — Clinical Integration and Case Synthesis in Maternal and Newborn Health
  'q-L10-041-01': {
    vignette: { en: 'Severe pre-eclampsia with reduced fetal movements needs urgent senior review.', ar: 'ما قبل تسمم حمل شديد بحركات جنين منخفضة يحتاج مراجعة كبير عاجلة.' },
    optionRationales: [
      { en: 'Inducing without stabilisation risks seizures, stroke and fetal compromise during labour.', ar: 'تحريض دون استقرار يخاطر نوبات وسكتة وتضرر جنين أثناء مخاض أم مريضة.' },
      { en: 'Correct — stabilise mother and prevent seizures first; that protects fetus too.', ar: 'صحيح — استقر أماً وامنع نوبات أولاً فذلك يحمي جنيناً أيضاً بأمان كبير.' },
      { en: 'Sending home risks eclampsia, abruption and fetal death without monitoring.', ar: 'إرسال بيت يخاطر تسمم حمل وانفصال مشيمة وموت جنين دون مراقبة طبية.' },
      { en: 'Iron treats anaemia slowly and does nothing for severe pre-eclampsia.', ar: 'حديد يعالج فقر دم ببطء ولا يفعل شيئاً ما قبل تسمم شديد.' },
    ],
  },
  'q-L10-041-02': {
    vignette: { en: 'Seizure prophylaxis is prescribed for severe pre-eclampsia in labour ward.', ar: 'وقاية نوبة توصف ما قبل تسمم حمل شديد بجناح مخاض مستشفى اليوم.' },
    optionRationales: [
      { en: 'Paracetamol relieves pain and fever, not eclamptic seizure prevention prophylaxis.', ar: 'باراسيتامول يخفف ألماً وحمى لا وقاية نوبة تسمم حمل لدى أم مريضة.' },
      { en: 'Amoxicillin treats bacterial infection, unrelated to cerebral seizure threshold raising.', ar: 'أموكسيسيلين يعالج عدوى بكتيرية لا علاقة له برفع عتبة نوبة دماغية أبداً.' },
      { en: 'Correct — magnesium sulfate is standard prophylaxis preventing eclampsia seizures in pre-eclampsia.', ar: 'صحيح — كبريتات مغنيسيوم وقاية قياسية تمنع نوبات تسمم حمل بما قبل تسمم.' },
      { en: 'Metoclopramide treats nausea and vomiting, not seizure prophylaxis in pre-eclampsia.', ar: 'ميتوكلوبراميد يعالج غثياناً وقيئاً لا وقاية نوبة بما قبل تسمم حمل شديد.' },
    ],
  },
  'q-L10-041-03': {
    vignette: { en: 'Heavy bleeding follows delivery with a soft poorly contracted uterus.', ar: 'نزيف غزير يتبع ولادة برحم لين ضعيف انقباض بقسم أمومة اليوم صباحاً.' },
    optionRationales: [
      { en: 'Normal involution is firm contracted uterus with gradually decreasing lochia.', ar: 'انكماش طبيعي رحم صلب منقبض بهلابة تنخفض تدريجياً بعد ولادة أم سليمة.' },
      { en: 'Retained placenta can cause atony, but boggy uterus itself defines atony.', ar: 'مشيمة محتبسة قد تسبب ونى لكن رحماً عجينياً نفسه يعرف ونى رحمياً.' },
      { en: 'Urinary infection causes dysuria and fever, not boggy bleeding uterus.', ar: 'عدوى بولية تسبب عسر تبول وحمى لا رحماً عجينياً نازفاً بعد ولادة.' },
      { en: 'Correct — boggy uterus with heavy bleeding is uterine atony causing haemorrhage.', ar: 'صحيح — رحم عجيني بنزيف غزير ونى رحمي يسبب نزيفاً بعد ولادة خطيراً.' },
    ],
  },
  'q-L10-041-04': {
    vignette: { en: 'Early jaundice appears in a preterm baby needing bilirubin measurement.', ar: 'يرقان مبكر يظهر لدى طفل خديج يحتاج قياس بيليروبين بقسم حديثي ولادة.' },
    optionRationales: [
      { en: 'Correct — jaundice this early in preterm baby is pathological needing investigation.', ar: 'صحيح — يرقان مبكر كهذا لدى خديج مرضي يحتاج تحقيقاً وقياس بيليروبين عاجلاً.' },
      { en: 'Physiological jaundice starts later; early preterm jaundice is never assumed benign.', ar: 'يرقان فيزيولوجي يبدأ لاحقاً ويرقان خديج مبكر لا يفترض حميداً أبداً إطلاقاً.' },
      { en: 'Overfeeding does not cause early pathological jaundice in preterm babies.', ar: 'إفراط رضاعة لا يسبب يرقاناً مرضياً مبكراً لدى أطفال خدج صغار مرضى.' },
      { en: 'Sleepiness may signal severe hyperbilirubinaemia or sepsis, increasing urgency greatly.', ar: 'نعاس قد يشير فرط بيليروبين شديداً أو إنتاناً زائداً إلحاحاً كثيراً جداً.' },
    ],
  },
  'q-L10-041-05': {
    vignette: { en: 'Postpartum haemorrhage is declared and help is needed immediately now.', ar: 'نزيف بعد ولادة يعلن ومساعدة لازمة فوراً الآن بقسم أمومة مستشفى مزدحم.' },
    optionRationales: [
      { en: 'Waiting for next shift lets haemorrhage progress to shock and coagulopathy.', ar: 'انتظار وردية تالية يتيح نزيفاً يتقدم صدمة واعتلال تخثر لدى أم نازفة.' },
      { en: 'Correct — call for help and massage uterus to contract atonic muscle.', ar: 'صحيح — اتصل مساعدة ودلك رحماً لقبض عضلة وانية نازفة بعد ولادة مباشرة.' },
      { en: 'Oral iron works over weeks, useless during acute postpartum haemorrhage.', ar: 'حديد فموي يعمل عبر أسابيع عديم فائدة أثناء نزيف بعد ولادة حاد.' },
      { en: 'Ward transfer without resuscitation abandons a bleeding mother to deteriorate.', ar: 'نقل جناح دون إنعاش يتخلى أماً نازفة تتدهور دون مراقبة أو علاج.' },
    ],
  },
  'q-L10-041-06': {
    vignette: { en: 'Venous access and fluids are prepared during postpartum haemorrhage resuscitation.', ar: 'وصول وريدي وسوائل تحضر أثناء إنعاش نزيف بعد ولادة بقسم أمومة اليوم.' },
    optionRationales: [
      { en: 'Single small cannula with cold fluids cannot resuscitate haemorrhage adequately.', ar: 'قنية صغيرة وحيدة بسوائل باردة لا تنعش نزيفاً بشكل كافٍ لدى أم.' },
      { en: 'Oral fluids absorb too slowly and risk aspiration during shock.', ar: 'سوائل فموية تمتص ببطء شديد وتخاطر شفطاً أثناء صدمة نزيف أم نازفة.' },
      { en: 'Correct — two large-bore cannulas with warmed fluids allow rapid safe replacement.', ar: 'صحيح — قنيتان واسعتان بسوائل مدفأة تتيحان تعويضاً سريعاً آمناً أثناء نزيف أم.' },
      { en: 'Withholding fluids deepens shock, coagulopathy and organ injury during bleeding.', ar: 'حجب سوائل يعمق صدمة واعتلال تخثر وإصابة أعضاء أثناء نزيف أم خطير.' },
    ],
  },
  'q-L10-041-07': {
    vignette: { en: 'Preterm baby of a severely pre-eclamptic mother needs neonatal care.', ar: 'طفل خديج أم ما قبل تسمم شديد يحتاج رعاية حديثي ولادة متخصصة.' },
    optionRationales: [
      { en: 'Oral water starves a preterm baby and risks hyponatraemia without nutrition.', ar: 'ماء فموي يجوع طفلاً خديجاً ويخاطر نقص صوديوم دون تغذية مناسبة كافية.' },
      { en: 'Leaving unwrapped causes hypothermia, apnoea and hypoglycaemia in preterm babies.', ar: 'ترك دون لف يسبب انخفاض حرارة وانقطاع نفس ونقص سكر لدى خدج.' },
      { en: 'Solid food is impossible and dangerous for a preterm newborn.', ar: 'طعام صلب مستحيل وخطير لمولود خديج جديد صغير هش جداً أبداً إطلاقاً.' },
      { en: 'Correct — keep warm and monitor respiratory distress and hypoglycaemia closely.', ar: 'صحيح — أبق دافئاً وراقب ضائقة تنفس ونقص سكر عن كثب لدى خديج.' },
    ],
  },
  'q-L10-041-08': {
    vignette: { en: 'Blood pressure checks continue days after a pre-eclamptic delivery today.', ar: 'فحوص ضغط دم تستمر أياماً بعد ولادة ما قبل تسمم اليوم صباحاً.' },
    optionRationales: [
      { en: 'Correct — pre-eclampsia can worsen or first appear after birth, needing monitoring.', ar: 'صحيح — ما قبل تسمم قد يتفاقم أو يظهر أولاً بعد ولادة محتاجاً مراقبة.' },
      { en: 'Monitoring prevents seizures and stroke; it is not mere paperwork.', ar: 'مراقبة تمنع نوبات وسكتة وليست مجرد أوراق روتينية بعد ولادة أم مريضة.' },
      { en: 'Pressure often peaks days postpartum, opposite of cannot change claim.', ar: 'ضغط يبلغ ذروة أياماً بعد ولادة غالباً عكس ادعاء لا يمكن يتغير.' },
      { en: 'Maternal cuff measures mother pressure, not baby blood pressure values.', ar: 'كفة أم تقيس ضغط أم لا قيم ضغط دم طفل رضيع صغير.' },
    ],
  },
  'q-L10-041-09': {
    vignette: { en: 'A late preterm baby is cold, lethargic and feeding poorly.', ar: 'طفل خديج متأخر بارد خامل يرضع ضعيفاً بقسم حديثي ولادة اليوم صباحاً.' },
    optionRationales: [
      { en: 'Wet nappy reassures urine output is present in this baby.', ar: 'حفاضة مبللة تطمئن إخراج بول حاضر لدى طفل هذا خديج متأخر صغير.' },
      { en: 'Correct — hypothermia with poor feeding and lethargy suggests sepsis needing urgent review.', ar: 'صحيح — انخفاض حرارة برضاعة ضعيفة وخمول يشير إنتاناً يحتاج مراجعة عاجلة فورية.' },
      { en: 'Hiccups after feeds are benign in late preterm babies generally.', ar: 'فواق بعد رضعات حميد لدى خدج متأخرين عموماً دون علامات مرض أخرى.' },
      { en: 'Startle reflex is normal newborn neurology, not deterioration sign alone.', ar: 'منعكس فزع عصبية مولود طبيعية لا علامة تدهور وحده لدى خديج متأخر.' },
    ],
  },
  'q-L10-041-10': {
    vignette: { en: 'Fetal heart drops while mother blood pressure falls during delivery.', ar: 'قلب جنين ينخفض بينما ضغط دم أم ينخفض أثناء ولادة صعبة اليوم.' },
    optionRationales: [
      { en: 'Ignoring fetal trace misses hypoxia that maternal resuscitation may reverse.', ar: 'تجاهل مخطط جنين يفوت نقص أكسجة قد يعكسه إنعاش أم بسرعة فعالاً.' },
      { en: 'Delivering without treating mother worsens both circulations and surgical risk.', ar: 'ولادة دون علاج أم تفاقم دورتيهما وخطر جراحة أثناء انخفاض ضغط خطير.' },
      { en: 'Correct — correct maternal pressure and position, then reassess fetal heart rate.', ar: 'صحيح — صحح ضغط أم ووضعها ثم أعد تقييم معدل قلب جنين.' },
      { en: 'Oral fluids absorb slowly and risk aspiration during complicated delivery.', ar: 'سوائل فموية تمتص ببطء وتخاطر شفطاً أثناء ولادة معقدة أم منخفضة ضغط.' },
    ],
  },
  'q-L10-041-11': {
    vignette: { en: 'Retained placenta bleeds after delivery in the labour ward today.', ar: 'مشيمة محتبسة تنزف بعد ولادة بجناح مخاض اليوم بقسم أمومة مستشفى مزدحم.' },
    optionRationales: [
      { en: 'Pulling cord hard risks uterine inversion and catastrophic haemorrhage worsening.', ar: 'شد حبل بقوة يخاطر انقلاب رحم وتفاقم نزيف كارثي لدى أم نازفة.' },
      { en: 'Oxytocin and discharge abandon retained placenta bleeding without removal plan.', ar: 'أوكسيتوسين وخروج يتخليان نزيف مشيمة محتبسة دون خطة إزالة آمنة متخصصة عاجلة.' },
      { en: 'Waiting hours lets haemorrhage and infection develop from retained tissue.', ar: 'انتظار ساعات يتيح نزيفاً وعدوى يتطوران من نسيج محتبس داخل رحم أم.' },
      { en: 'Correct — escalate manual removal with analgesia, access and blood available ready.', ar: 'صحيح — صعّد إزالة يدوية بتسكين ووصول ودم متاح جاهزاً لدى أم نازفة.' },
    ],
  },
  'q-L10-041-12': {
    vignette: { en: 'A mother feels she failed after a frightening postpartum haemorrhage.', ar: 'أم تشعر فشلت بعد نزيف بعد ولادة مخيف بقسم أمومة اليوم صباحاً.' },
    optionRationales: [
      { en: 'Correct — listen, explain simply and reassure care was appropriate; debrief supports recovery.', ar: 'صحيح — استمع واشرح ببساطة وطمئن رعاية كانت مناسبة فتفريغ يدعم تعافياً عاطفياً.' },
      { en: 'Telling her not to think dismisses trauma and blocks debrief.', ar: 'قولها لا تفكري يرفض صدمة ويمنع تفريغاً عاطفياً بعد نزيف مخيف صعب.' },
      { en: 'Changing subject avoids feelings she needs to process after haemorrhage.', ar: 'تغيير موضوع يتجنب مشاعر تحتاج معالجتها بعد نزيف بعد ولادة مخيف جداً.' },
      { en: 'Blaming mother is false, cruel and destroys trust after emergency.', ar: 'لوم أم كاذب وقاسٍ ويدمر ثقة بعد طارئ نزيف بعد ولادة مخيف.' },
    ],
  },
};
