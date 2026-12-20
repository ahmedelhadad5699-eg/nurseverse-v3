/**
 * Phase 40 question depth, batch 40 — quiz-NV-L15-010 (Postoperative
 * Assessment: Vital Signs, Wounds and Fluid Balance), quiz-NV-L15-011
 * (Postoperative Complications: Atelectasis and Pneumonia Prevention),
 * quiz-NV-L15-012 (Postoperative Complications: DVT, Pulmonary
 * Embolism and Wound Dehiscence), quiz-NV-L15-013 (Pain Management
 * After Surgery: Multimodal Strategies), quiz-NV-L15-014 (Cancer
 * Pathophysiology: Carcinogenesis and Tumour Biology) and
 * quiz-NV-L15-015 (Cancer Staging and Grading: TNM and Prognostic
 * Factors).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH40_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L15-010 — Postoperative Assessment: Vital Signs, Wounds and Fluid Balance
  'q-L15-010-01': {
    vignette: { en: 'Two hours after bowel surgery a patient looks pale and the pulse keeps climbing.', ar: 'بعد ساعتين من جراحة أمعاء يبدو مريض شاحباً ونبضه يرتفع باستمرار.' },
    optionRationales: [
      { en: 'Blood pressure falls late, after compensation fails, so it is not earliest.', ar: 'ضغط الدم ينخفض متأخراً بعد فشل التعويض، فليس الأبكر.' },
      { en: 'Correct — compensatory tachycardia appears before blood pressure falls.', ar: 'صحيح — تسارع القلب التعويضي يظهر قبل انخفاض ضغط الدم.' },
      { en: 'A slow pulse is not the body response to lost volume.', ar: 'النبض البطيء ليس استجابة الجسم لفقد الحجم.' },
      { en: 'Low temperature may follow exposure, not early volume loss.', ar: 'انخفاض الحرارة قد يتبع التعرض، لا فقد الحجم المبكر.' },
    ],
  },
  'q-L15-010-02': {
    vignette: { en: 'On the first postoperative night the breathing rate creeps up each observation round.', ar: 'في أول ليلة بعد العملية يرتفع معدل التنفس تدريجياً مع كل جولة ملاحظة.' },
    optionRationales: [
      { en: 'A rising rate is a warning, never a sign of improvement.', ar: 'ارتفاع المعدل تحذير، وليس أبداً علامة تحسن.' },
      { en: 'Correct — sepsis, atelectasis or acidosis all drive faster breathing early.', ar: 'صحيح — الإنتان أو الانخماص أو الحماض كلها تسرّع التنفس مبكراً.' },
      { en: 'Anxiety can raise the rate, but assuming that alone misses danger.', ar: 'القلق قد يرفع المعدل، لكن افتراضه وحده يفوّت الخطر.' },
      { en: 'Normal recovery settles the rate rather than raising it.', ar: 'التعافي الطبيعي يهدئ المعدل بدلاً من رفعه.' },
    ],
  },
  'q-L15-010-03': {
    vignette: { en: 'The day after surgery a patient has a mild fever and shallow breathing.', ar: 'في اليوم التالي للجراحة لدى مريض حمى خفيفة وتنفس سطحي.' },
    optionRationales: [
      { en: 'Wound infection usually declares itself later than two days.', ar: 'عدوى الجرح تظهر عادة بعد أكثر من يومين.' },
      { en: 'Correct — atelectasis is the classic early cause of low-grade fever.', ar: 'صحيح — الانخماص هو السبب المبكر الكلاسيكي للحمى الخفيفة.' },
      { en: 'Urinary sepsis is a later cause, not the earliest pattern.', ar: 'إنتان البول سبب لاحق، لا النمط الأبكر.' },
      { en: 'A clot causes leg or chest signs rather than early fever alone.', ar: 'الجلطة تسبب علامات ساق أو صدر لا حمى مبكرة وحدها.' },
    ],
  },
  'q-L15-010-04': {
    vignette: { en: 'Changing a dressing, the nurse notes thick green fluid with a bad smell.', ar: 'عند تغيير ضمادة تلاحظ الممرضة سائلاً أخضر سميكاً برائحة كريهة.' },
    optionRationales: [
      { en: 'Clear watery serous drainage is an expected healing fluid.', ar: 'النزح المصلي الصافي المائي سائل التئام متوقع.' },
      { en: 'Pink serosanguinous drainage is common in early healing.', ar: 'النزح المصلي الدموي الوردي شائع في الالتئام المبكر.' },
      { en: 'Correct — purulent smelly drainage suggests infection; report and culture it.', ar: 'صحيح — النزح الصديدي كريه الرائحة يوحي بعدوى؛ بلّغ وازرع عينة.' },
      { en: 'A small amount of old dark blood can be normal early on.', ar: 'كمية صغيرة من دم قديم داكن قد تكون طبيعية مبكراً.' },
    ],
  },
  'q-L15-010-05': {
    vignette: { en: 'The hourly urine bag stays almost empty despite fluids running well.', ar: 'كيس البول بالساعة يبقى شبه فارغ رغم سير السوائل جيداً.' },
    optionRationales: [
      { en: 'That rate is generous output, well above the oliguria threshold.', ar: 'ذلك المعدل إخراج سخي، أعلى بكثير من عتبة قلة البول.' },
      { en: 'That rate is around normal output for an adult patient.', ar: 'ذلك المعدل حول الإخراج الطبيعي لمريض بالغ.' },
      { en: 'Correct — below half a millilitre per kilo per hour needs prompt assessment.', ar: 'صحيح — أقل من نصف مليلتر لكل كيلو بالساعة يحتاج تقييماً سريعاً.' },
      { en: 'That very high rate would be polyuria, the opposite problem.', ar: 'ذلك المعدل العالي جداً يكون كثرة بول، المشكلة المعاكسة.' },
    ],
  },
  'q-L15-010-06': {
    vignette: { en: 'A nasogastric tube has drained large volumes for several days now.', ar: 'أنبوب أنفي معدي ينزح كميات كبيرة منذ عدة أيام الآن.' },
    optionRationales: [
      { en: 'Correct — gastric loss is rich in potassium, risking hypokalaemia and alkalosis.', ar: 'صحيح — الفقد المعدي غني بالبوتاسيوم، فيخاطر بنقصه وبالقلاء.' },
      { en: 'Calcium is not the main electrolyte lost in gastric fluid.', ar: 'الكالسيوم ليس الكهرل الرئيسي المفقود في السائل المعدي.' },
      { en: 'Phosphate loss is not the hallmark of gastric drainage.', ar: 'فقد الفوسفات ليس سمة النزح المعدي.' },
      { en: 'Iron is a mineral store issue, not lost this way acutely.', ar: 'الحديد قضية مخزون معدني، لا يُفقد هكذا بشكل حاد.' },
    ],
  },
  'q-L15-010-07': {
    vignette: { en: 'Redness around an incision looks wider than it did this morning.', ar: 'الاحمرار حول شق يبدو أوسع مما كان عليه هذا الصباح.' },
    optionRationales: [
      { en: 'Marking is clinical measurement, never decoration of a dressing.', ar: 'التعليم قياس سريري، وليس أبداً تزييناً لضمادة.' },
      { en: 'Correct — a marked edge turns impression into objective evidence of spread.', ar: 'صحيح — الحافة المعلّمة تحوّل الانطباع لدليل موضوعي على الانتشار.' },
      { en: 'Depth is assessed differently; a skin line cannot show it.', ar: 'العمق يُقيّم بشكل مختلف؛ وخط على الجلد لا يظهره.' },
      { en: 'Dressing choice follows exudate and wound type, not the line.', ar: 'اختيار الضمادة يتبع النضح ونوع الجرح، لا الخط.' },
    ],
  },
  'q-L15-010-08': {
    vignette: { en: 'A patient guards the incision and breathes in small shallow sips.', ar: 'مريض يحمي الشق ويتنفس برشفات صغيرة سطحية.' },
    optionRationales: [
      { en: 'Bed rest pools secretions and invites chest infection instead.', ar: 'الراحة بالسرير تجمّع الإفرازات وتدعو عدوى الصدر بدلاً من ذلك.' },
      { en: 'Correct — deep breathing, coughing and mobilisation expand lungs and clear secretions.', ar: 'صحيح — التنفس العميق والسعال والحركة توسع الرئتين وتنظف الإفرازات.' },
      { en: 'Restricting fluids thickens secretions and does not protect lungs.', ar: 'تقييد السوائل يغلّظ الإفرازات ولا يحمي الرئتين.' },
      { en: 'Sedation suppresses breathing and cough, raising pneumonia risk.', ar: 'التخدير المهدئ يكبح التنفس والسعال، فيرفع خطر الالتهاب الرئوي.' },
    ],
  },
  'q-L15-010-09': {
    vignette: { en: 'A drain that filled with blood all morning suddenly produces nothing.', ar: 'مصرف امتلأ بالدم طوال الصباح فجأة لا ينتج شيئاً.' },
    optionRationales: [
      { en: 'Assuming bleeding stopped can hide a blocked, filling cavity.', ar: 'افتراض توقف النزيف قد يخفي تجويفاً مسدوداً يمتلئ.' },
      { en: 'Correct — assess patient and drain and report possible blockage hiding haemorrhage.', ar: 'صحيح — قيّم المريض والمصرف وبلّغ عن انسداد محتمل يخفي نزيفاً.' },
      { en: 'Removing it is a surgical decision, not a nursing shortcut.', ar: 'إزالته قرار جراحي، لا اختصار تمريضي.' },
      { en: 'Irrigating without an order can introduce infection and pressure.', ar: 'الغسل دون أمر قد يدخل عدوى وضغطاً.' },
    ],
  },
  'q-L15-010-10': {
    vignette: { en: 'The fluid chart balances, yet the patient gains weight every day.', ar: 'جدول السوائل متوازن، ومع ذلك يزيد وزن المريض كل يوم.' },
    optionRationales: [
      { en: 'Ease is not the reason; accuracy about total balance is.', ar: 'السهولة ليست السبب؛ الدقة حول التوازن الكلي هي السبب.' },
      { en: 'Correct — weight captures insensible losses that charts always miss.', ar: 'صحيح — الوزن يلتقط الفقد غير المحسوس الذي تفوّته الجداول دائماً.' },
      { en: 'Weighing obviously needs a scale, ideally the same one daily.', ar: 'الوزن يحتاج ميزاناً بوضوح، ويفضل نفسه يومياً.' },
      { en: 'Urine measurement still matters and is never replaced by weight.', ar: 'قياس البول ما زال مهماً ولا يحل الوزن محله أبداً.' },
    ],
  },
  'q-L15-010-11': {
    vignette: { en: 'After abdominal surgery one patient stands out on the observation round.', ar: 'بعد جراحة بطن يبرز مريض واحد في جولة الملاحظة.' },
    optionRationales: [
      { en: 'Mild nausea is common after anaesthesia and usually settles.', ar: 'الغثيان الخفيف شائع بعد التخدير ويهدأ عادة.' },
      { en: 'Correct — a rigid distended abdomen with tachycardia suggests bleeding or leak.', ar: 'صحيح — بطن صلب منتفخ مع تسارع قلب يوحي بنزيف أو تسرب.' },
      { en: 'Serous drainage is expected healing fluid, not an emergency.', ar: 'النزح المصلي سائل التئام متوقع، لا طارئ.' },
      { en: 'A dry mouth follows fasting and mouth breathing commonly.', ar: 'جفاف الفم يتبع الصيام والتنفس من الفم عادة.' },
    ],
  },
  'q-L15-010-12': {
    vignette: { en: 'A patient whispers that coughing will tear the stitches open.', ar: 'يهمس مريض أن السعال سيمزق الغرز ويفتحها.' },
    optionRationales: [
      { en: 'Lying flat weakens the cough and pools secretions further.', ar: 'الاستلقاء مسطحاً يضعف السعال ويجمّع الإفرازات أكثر.' },
      { en: 'Correct — sitting up and splinting with a pillow makes coughing effective.', ar: 'صحيح — الجلوس والدعم بوسادة يجعلان السعال فعالاً.' },
      { en: 'Sedation first would suppress the cough you are encouraging.', ar: 'المهدئ أولاً سيكبح السعال الذي تشجعه.' },
      { en: 'Avoiding coughing leaves secretions to cause pneumonia later.', ar: 'تجنب السعال يترك الإفرازات تسبب التهاباً رئوياً لاحقاً.' },
    ],
  },
  // quiz-NV-L15-011 — Postoperative Complications: Atelectasis and Pneumonia Prevention
  'q-L15-011-01': {
    vignette: { en: 'After upper abdominal surgery a patient breathes shallowly to avoid pain.', ar: 'بعد جراحة بطن عليا يتنفس مريض بسطحية لتجنب الألم.' },
    optionRationales: [
      { en: 'Oxygen itself does not collapse alveoli in this pattern.', ar: 'الأكسجين نفسه لا ينهار بالحويصلات بهذا النمط.' },
      { en: 'Correct — shallow breathing closes small airways and collapses alveoli.', ar: 'صحيح — التنفس السطحي يغلق المجاري الصغيرة وينهار بالحويصلات.' },
      { en: 'Coughing clears secretions and protects against collapse.', ar: 'السعال ينظف الإفرازات ويحمي من الانهيار.' },
      { en: 'Early mobilisation expands the lungs, preventing atelectasis.', ar: 'الحركة المبكرة توسع الرئتين وتمنع الانخماص.' },
    ],
  },
  'q-L15-011-02': {
    vignette: { en: 'Within a day of surgery the saturation drifts down despite oxygen.', ar: 'خلال يوم من الجراحة ينخفض التشبع تدريجياً رغم الأكسجين.' },
    optionRationales: [
      { en: 'Correct — low-grade fever, tachypnoea and falling saturation fit early atelectasis.', ar: 'صحيح — حمى خفيفة وتسارع تنفس وانخفاض تشبع يناسب الانخماص المبكر.' },
      { en: 'Hypertension alone says nothing about collapsed lung tissue.', ar: 'ارتفاع الضغط وحده لا يقول شيئاً عن نسيج رئة منهار.' },
      { en: 'Bradycardia is not the early atelectasis pattern at all.', ar: 'بطء القلب ليس نمط الانخماص المبكر إطلاقاً.' },
      { en: 'Polyuria concerns fluid balance, not lung collapse signs.', ar: 'كثرة البول تخص توازن السوائل، لا علامات انهيار الرئة.' },
    ],
  },
  'q-L15-011-03': {
    vignette: { en: 'The ward team plans how to keep postoperative lungs open.', ar: 'فريق القسم يخطط كيف يبقي رئتي ما بعد العملية مفتوحتين.' },
    optionRationales: [
      { en: 'Routine antibiotics for all breed resistance without expanding lungs.', ar: 'مضادات روتينية للجميع تولّد مقاومة دون توسيع الرئتين.' },
      { en: 'Correct — deep breathing, coughing, spirometry and mobilisation directly counter hypoventilation.', ar: 'صحيح — التنفس العميق والسعال وقياس التنفس والحركة تعاكس نقص التهوية مباشرة.' },
      { en: 'Strict bed rest is exactly what lets alveoli collapse.', ar: 'الراحة الصارمة بالسرير هي بالضبط ما يترك الحويصلات تنهار.' },
      { en: 'Fluid restriction thickens secretions and helps nothing here.', ar: 'تقييد السوائل يغلّظ الإفرازات ولا يساعد شيئاً هنا.' },
    ],
  },
  'q-L15-011-04': {
    vignette: { en: 'A patient refuses the spirometer because every deep breath hurts.', ar: 'يرفض مريض مقياس التنفس لأن كل نفس عميق يؤلم.' },
    optionRationales: [
      { en: 'Sleepiness is a side effect to watch, not the purpose.', ar: 'النعاس أثر جانبي يُراقب، لا الغرض.' },
      { en: 'Correct — pain splinting prevents deep breathing and effective coughing.', ar: 'صحيح — تحفظ الألم يمنع التنفس العميق والسعال الفعال.' },
      { en: 'Lowering oxygen need is not how analgesia prevents collapse.', ar: 'خفض حاجة الأكسجين ليس كيف يمنع المسكن الانهيار.' },
      { en: 'Pain relief does not kill bacteria or prevent infection directly.', ar: 'تسكين الألم لا يقتل البكتيريا ولا يمنع العدوى مباشرة.' },
    ],
  },
  'q-L15-011-05': {
    vignette: { en: 'Two patients recover side by side, one after chest surgery who smokes.', ar: 'مريضان يتعافيان جنباً لجنب، أحدهما بعد جراحة صدر ويدخن.' },
    optionRationales: [
      { en: 'Day-case skin surgery barely touches breathing mechanics or reserve.', ar: 'جراحة جلد يومية بالكاد تمس ميكانيكا التنفس أو الاحتياطي.' },
      { en: 'Correct — upper abdominal or thoracic surgery plus smoking maximises risk.', ar: 'صحيح — جراحة بطن عليا أو صدر مع التدخين تعظّم الخطر.' },
      { en: 'Cataract surgery under local anaesthesia leaves lungs untouched.', ar: 'جراحة المياه البيضاء بتخدير موضعي تترك الرئتين دون مساس.' },
      { en: 'Minor dental work does not restrict deep breathing afterwards.', ar: 'عمل أسنان بسيط لا يقيد التنفس العميق بعدها.' },
    ],
  },
  'q-L15-011-06': {
    vignette: { en: 'A spirometer sits untouched on the locker since yesterday morning.', ar: 'مقياس تنفس يجلس دون لمس على الخزانة منذ صباح أمس.' },
    optionRationales: [
      { en: 'Once daily is far too little to keep alveoli open.', ar: 'مرة يومياً قليلة جداً لإبقاء الحويصلات مفتوحة.' },
      { en: 'Correct — hourly use while awake with a visible target drives expansion.', ar: 'صحيح — الاستخدام بالساعة أثناء اليقظة بهدف مرئي يدفع التوسع.' },
      { en: 'Patients use it themselves; physiotherapists coach, not monopolise.', ar: 'المرضى يستخدمونه بأنفسهم؛ والمعالجون يدربون لا يحتكرون.' },
      { en: 'Waiting until discharge misses the highest-risk early days.', ar: 'الانتظار حتى الخروج يفوّت أيام الخطر الأعلى المبكرة.' },
    ],
  },
  'q-L15-011-07': {
    vignette: { en: 'On day four the sputum turns purulent and crackles localise.', ar: 'في اليوم الرابع يصبح البلغم صديدياً وتتمركز الخرخرة.' },
    optionRationales: [
      { en: 'Day-one fever fits atelectasis more than established pneumonia.', ar: 'حمى اليوم الأول تناسب الانخماص أكثر من التهاب رئوي راسخ.' },
      { en: 'Correct — purulent sputum, focal crackles and rising markers mean infection.', ar: 'صحيح — بلغم صديدي وخرخرة بؤرية وعلامات صاعدة تعني عدوى.' },
      { en: 'Mild tachypnoea alone occurs in simple atelectasis too.', ar: 'تسارع تنفس خفيف وحده يحدث في الانخماص البسيط أيضاً.' },
      { en: 'A dry cough lacks the purulence that signals pneumonia.', ar: 'السعال الجاف يفتقر للصديدية التي تدل على الالتهاب الرئوي.' },
    ],
  },
  'q-L15-011-08': {
    vignette: { en: 'Antibiotics start for pneumonia, yet one lung base stays collapsed.', ar: 'تبدأ المضادات للالتهاب الرئوي، ومع ذلك تبقى قاعدة رئة منهارة.' },
    optionRationales: [
      { en: 'Physiotherapy remains essential alongside any antibiotic course.', ar: 'العلاج الطبيعي يبقى أساسياً بجانب أي كورس مضاد.' },
      { en: 'Correct — antibiotics treat infection but cannot re-expand collapsed lung.', ar: 'صحيح — المضادات تعالج العدوى لكنها لا تعيد توسيع رئة منهارة.' },
      { en: 'Established pneumonia does need antimicrobial treatment promptly.', ar: 'الالتهاب الرئوي الراسخ يحتاج علاجاً مضاداً للميكروبات سريعاً.' },
      { en: 'Course length follows protocol and response, not a fixed long rule.', ar: 'طول الكورس يتبع البروتوكول والاستجابة، لا قاعدة طويلة ثابتة.' },
    ],
  },
  'q-L15-011-09': {
    vignette: { en: 'A patient ate breakfast before emergency surgery was announced.', ar: 'تناول مريض الفطور قبل إعلان جراحة طارئة.' },
    optionRationales: [
      { en: 'Excessively long fasting dehydrates without extra airway safety.', ar: 'الصيام الطويل جداً يجفف دون سلامة مجرى إضافية.' },
      { en: 'Correct — correct fasting intervals plus airway protection limit aspiration.', ar: 'صحيح — فترات صيام صحيحة مع حماية المجرى تحد من الشفط.' },
      { en: 'Drinking in theatre fills the stomach before anaesthesia.', ar: 'الشرب في غرفة العمليات يملأ المعدة قبل التخدير.' },
      { en: 'Sedation blunts protective reflexes and raises aspiration risk.', ar: 'المهدئ يضعف المنعكسات الواقية ويرفع خطر الشفط.' },
    ],
  },
  'q-L15-011-10': {
    vignette: { en: 'Secretions rattle, the cough is weak and saturation keeps falling.', ar: 'الإفرازات تخشخش والسعال ضعيف والتشبع يستمر بالانخفاض.' },
    optionRationales: [
      { en: 'Ignoring retained secretions worsens collapse and infection quickly.', ar: 'تجاهل إفرازات محتبسة يفاقم الانهيار والعدوى سريعاً.' },
      { en: 'Correct — assist coughing, consider suction, and report for review.', ar: 'صحيح — ساعد على السعال وفكّر بالشفط وبلّغ للمراجعة.' },
      { en: 'A suppressant traps the secretions causing the problem.', ar: 'المثبط يحبس الإفرازات المسببة للمشكلة.' },
      { en: 'Restricting fluids thickens secretions and hinders clearance.', ar: 'تقييد السوائل يغلّظ الإفرازات ويعيق التنظيف.' },
    ],
  },
  'q-L15-011-11': {
    vignette: { en: 'At preassessment the nurse teaches breathing exercises before surgery day.', ar: 'عند التقييم المسبق تعلّم الممرضة تمارين تنفس قبل يوم الجراحة.' },
    optionRationales: [
      { en: 'Resting afterwards is the opposite of lung protection advice.', ar: 'الراحة بعدها عكس نصيحة حماية الرئة.' },
      { en: 'Correct — practising breathing now and stopping smoking improves outcomes.', ar: 'صحيح — ممارسة التنفس الآن وترك التدخين يحسّنان النتائج.' },
      { en: 'Avoiding coughing retains secretions and invites pneumonia.', ar: 'تجنب السعال يحبس الإفرازات ويدعو الالتهاب الرئوي.' },
      { en: 'Drinking less thickens secretions without protecting lungs.', ar: 'شرب أقل يغلّظ الإفرازات دون حماية الرئتين.' },
    ],
  },
  'q-L15-011-12': {
    vignette: { en: 'The morning after surgery the team helps a patient walk the corridor.', ar: 'صباح ما بعد الجراحة يساعد الفريق مريضاً يمشي في الممر.' },
    optionRationales: [
      { en: 'Mobilisation lowers, rather than raises, overall complication risk.', ar: 'الحركة تخفض خطر المضاعفات الكلي بدلاً من رفعه.' },
      { en: 'Correct — walking reduces pneumonia, clot and pressure injury risk together.', ar: 'صحيح — المشي يقلل خطر الالتهاب الرئوي والجلطة وإصابة الضغط معاً.' },
      { en: 'Older patients benefit greatly and should mobilise too.', ar: 'المرضى الأكبر يستفيدون كثيراً ويجب أن يتحركوا أيضاً.' },
      { en: 'Waiting for full recovery loses the preventive window entirely.', ar: 'انتظار التعافي الكامل يفقد نافذة الوقاية تماماً.' },
    ],
  },
  // quiz-NV-L15-012 — Postoperative Complications: DVT, Pulmonary Embolism and Wound Dehiscence
  'q-L15-012-01': {
    vignette: { en: 'A student asks why immobile postoperative patients clot so easily.', ar: 'يسأل طالب لماذا يتجلط مرضى ما بعد العملية غير المتحركين بسهولة.' },
    optionRationales: [
      { en: 'Correct — stasis, endothelial injury and hypercoagulability together form thrombus.', ar: 'صحيح — الركود وإصابة البطانة وفرط التخثر معاً تكوّن الخثرة.' },
      { en: 'Pain, swelling and redness are signs, not the triad mechanism.', ar: 'الألم والتورم والاحمرار علامات، لا آلية الثلاثية.' },
      { en: 'Fever with fast pulse and breathing suggests infection instead.', ar: 'الحمى مع نبض وتنفس سريعين توحي بعدوى بدلاً من ذلك.' },
      { en: 'Those are shock physiology terms, not clot formation factors.', ar: 'تلك مصطلحات فيزيولوجيا صدمة، لا عوامل تكوين جلطة.' },
    ],
  },
  'q-L15-012-02': {
    vignette: { en: 'One calf looks swollen and warm compared with the other side.', ar: 'ساق واحدة تبدو متورمة ودافئة مقارنة بالجانب الآخر.' },
    optionRationales: [
      { en: 'A cold pale leg suggests arterial blockage, not venous clot.', ar: 'ساق باردة شاحبة توحي بانسداد شرياني، لا جلطة وريدية.' },
      { en: 'Correct — unilateral calf pain, swelling and warmth classically suggest DVT.', ar: 'صحيح — ألم وتورم ودفء ساق أحادي الجانب يوحي كلاسيكياً بجلطة وريدية.' },
      { en: 'Bilateral knee pain points to joints, not a vein clot.', ar: 'ألم ركبتين ثنائي يشير للمفاصل، لا لجلطة وريد.' },
      { en: 'Absent pulses both sides is arterial or measurement trouble.', ar: 'غياب النبض بالجانبين مشكلة شريانية أو قياس.' },
    ],
  },
  'q-L15-012-03': {
    vignette: { en: 'Days after surgery a patient suddenly cannot catch their breath.', ar: 'بعد أيام من الجراحة فجأة لا يستطيع مريض التقاط أنفاسه.' },
    optionRationales: [
      { en: 'Atelectasis develops gradually, not as sudden pleuritic breathlessness.', ar: 'الانخماص يتطور تدريجياً، لا كضيق مفاجئ جنبي.' },
      { en: 'Correct — sudden breathlessness with pleuritic pain suggests pulmonary embolism.', ar: 'صحيح — ضيق مفاجئ مع ألم جنبي يوحي بانصمام رئوي.' },
      { en: 'Anxiety must never be assumed before excluding embolism.', ar: 'القلق لا يجب افتراضه أبداً قبل استبعاد الانصمام.' },
      { en: 'Pneumonia builds with fever and sputum over days.', ar: 'الالتهاب الرئوي يبني مع حمى وبلغم عبر أيام.' },
    ],
  },
  'q-L15-012-04': {
    vignette: { en: 'A postoperative patient gasps, clutches the chest and looks terrified.', ar: 'مريض بعد عملية يلهث ويمسك صدره ويبدو مرعوباً.' },
    optionRationales: [
      { en: 'Massaging legs could dislodge more clot towards the lungs.', ar: 'تدليك الساقين قد يحرر جلطة أكثر نحو الرئتين.' },
      { en: 'Correct — sit up, give oxygen and call urgently before investigations.', ar: 'صحيح — اجلسه وأعط أكسجيناً واطلب مساعدة عاجلة قبل الفحوص.' },
      { en: 'Walking a breathless unstable patient risks collapse.', ar: 'تمشية مريض ضيق النفس غير مستقر تخاطر بالانهيار.' },
      { en: 'Withholding oxygen worsens the hypoxia threatening the patient.', ar: 'حجب الأكسجين يفاقم نقص الأكسجة المهدد للمريض.' },
    ],
  },
  'q-L15-012-05': {
    vignette: { en: 'The team reviews clot prevention for a patient still in bed.', ar: 'يراجع الفريق وقاية الجلطة لمريض ما زال في السرير.' },
    optionRationales: [
      { en: 'Prolonged bed rest creates the stasis that forms clots.', ar: 'الراحة الطويلة بالسرير تخلق الركود الذي يكوّن الجلطات.' },
      { en: 'Correct — mobilisation, leg exercises and compression all attack stasis.', ar: 'صحيح — الحركة وتمارين الساق والضغط كلها تهاجم الركود.' },
      { en: 'Fluid restriction concentrates blood and helps nothing here.', ar: 'تقييد السوائل يركّز الدم ولا يساعد شيئاً هنا.' },
      { en: 'Dependent legs pool venous blood and worsen stasis.', ar: 'الساقان المتدليتان تجمّعان الدم الوريدي وتفاقمان الركود.' },
    ],
  },
  'q-L15-012-06': {
    vignette: { en: 'A wound that was closed yesterday now shows separated edges.', ar: 'جرح كان مغلقاً أمس يظهر الآن حواف منفصلة.' },
    optionRationales: [
      { en: 'Infection may contribute, but dehiscence itself is separation.', ar: 'العدوى قد تساهم، لكن الانفتاح نفسه هو الانفصال.' },
      { en: 'Correct — dehiscence means the wound edges have separated apart.', ar: 'صحيح — الانفتاح يعني أن حواف الجرح انفصلت عن بعضها.' },
      { en: 'Bowel protruding is evisceration, the more severe stage.', ar: 'بروز الأمعاء هو خروج الأحشاء، المرحلة الأشد.' },
      { en: 'A raised scar is healing tissue, not an opened wound.', ar: 'ندبة مرتفعة نسيج التئام، لا جرح مفتوح.' },
    ],
  },
  'q-L15-012-07': {
    vignette: { en: 'A patient coughs, feels a pop, and pink fluid soaks the dressing.', ar: 'يسعل مريض ويشعر بفرقعة وسائل وردي يبلل الضمادة.' },
    optionRationales: [
      { en: 'Walking raises abdominal tension on a separating wound.', ar: 'المشي يرفع توتر البطن على جرح ينفصل.' },
      { en: 'Correct — lie flat, knees bent, and call the surgeon urgently.', ar: 'صحيح — استلقِ مسطحاً وركبتاك مثنيتان واتصل بالجراح عاجلاً.' },
      { en: 'Pressing on the wound can force contents further out.', ar: 'الضغط على الجرح قد يدفع المحتويات للخارج أكثر.' },
      { en: 'A laxative adds straining and delays urgent surgical review.', ar: 'الملين يضيف إجهاداً ويؤخر المراجعة الجراحية العاجلة.' },
    ],
  },
  'q-L15-012-08': {
    vignette: { en: 'Bowel loops are visible protruding through an opened abdominal wound.', ar: 'حلقات أمعاء مرئية بارزة عبر جرح بطن مفتوح.' },
    optionRationales: [
      { en: 'Pushing bowel back is a surgical act risking contamination.', ar: 'دفع الأمعاء للداخل عمل جراحي يخاطر بالتلوث.' },
      { en: 'Correct — sterile saline-soaked cover and nil by mouth protect tissue.', ar: 'صحيح — غطاء معقم مبلل بالمحلول الملحي والصيام يحميان النسيج.' },
      { en: 'Alcohol burns exposed bowel and must never touch it.', ar: 'الكحول يحرق الأمعاء المكشوفة ولا يجب أن يلمسها أبداً.' },
      { en: 'Firm pressure injures bowel and worsens protrusion damage.', ar: 'الضغط القوي يصيب الأمعاء ويفاقم ضرر البروز.' },
    ],
  },
  'q-L15-012-09': {
    vignette: { en: 'Two abdominal wounds heal very differently on the same ward.', ar: 'جرحا بطن يلتئمان بشكل مختلف جداً في نفس القسم.' },
    optionRationales: [
      { en: 'Young well-nourished patients usually heal wounds strongly.', ar: 'المرضى الشباب جيدو التغذية يلتئم جرحهم بقوة عادة.' },
      { en: 'Correct — obesity, malnutrition, diabetes and steroids all impair healing.', ar: 'صحيح — السمنة وسوء التغذية والسكري والستيرويدات كلها تضعف الالتئام.' },
      { en: 'Day-case surgery wounds are small and low tension.', ar: 'جروح جراحة اليوم الواحد صغيرة ومنخفضة التوتر.' },
      { en: 'Early walking aids healing rather than opening wounds.', ar: 'المشي المبكر يساعد الالتئام بدلاً من فتح الجروح.' },
    ],
  },
  'q-L15-012-10': {
    vignette: { en: 'A patient on clot prophylaxis shows new bruises and dark urine.', ar: 'مريض على وقاية جلطة يظهر كدمات جديدة وبولاً داكناً.' },
    optionRationales: [
      { en: 'Better appetite is recovery, not a bleeding warning sign.', ar: 'شهية أفضل تعافٍ، لا علامة تحذير نزيف.' },
      { en: 'Correct — bruising, haematuria or black stools signal significant bleeding.', ar: 'صحيح — كدمات أو دم بالبول أو براز أسود تدل على نزيف مهم.' },
      { en: 'More urine output does not indicate anticoagulant bleeding.', ar: 'إخراج بول أكثر لا يدل على نزيف مضاد تخثر.' },
      { en: 'Hair loss is unrelated to prophylaxis bleeding risk.', ar: 'تساقط الشعر غير مرتبط بخطر نزيف الوقاية.' },
    ],
  },
  'q-L15-012-11': {
    vignette: { en: 'Anti-embolism stockings are rolled down and digging into one calf.', ar: 'جوارب مضادة للانصمام ملفوفة لأسفل وتحفر في ساق واحدة.' },
    optionRationales: [
      { en: 'Loose stockings give no graduated compression benefit at all.', ar: 'جوارب مرتخية لا تعطي فائدة ضغط متدرج إطلاقاً.' },
      { en: 'Correct — correct fit, regular checks and skin care prevent injury.', ar: 'صحيح — مقاس صحيح وفحوص منتظمة وعناية جلد تمنع الإصابة.' },
      { en: 'Night-only wear misses daytime immobility risk periods.', ar: 'لبس الليل فقط يفوّت فترات خطر عدم حركة النهار.' },
      { en: 'Sharing stockings spreads infection and fits nobody properly.', ar: 'مشاركة الجوارب تنشر العدوى ولا تناسب أحداً جيداً.' },
    ],
  },
  'q-L15-012-12': {
    vignette: { en: 'Discharge teaching covers warning signs to report from home.', ar: 'تعليم الخروج يغطي علامات تحذير تُبلّغ من البيت.' },
    optionRationales: [
      { en: 'Ignoring calf pain delays treatment until embolism strikes.', ar: 'تجاهل ألم الساق يؤخر العلاج حتى يضرب الانصمام.' },
      { en: 'Correct — reporting calf pain, breathlessness or chest pain saves lives.', ar: 'صحيح — الإبلاغ عن ألم ساق أو ضيق نفس أو ألم صدر ينقذ أرواحاً.' },
      { en: 'Complete rest recreates the stasis that forms clots.', ar: 'الراحة الكاملة تعيد خلق الركود الذي يكوّن الجلطات.' },
      { en: 'Stopping anticoagulants early removes prescribed clot protection.', ar: 'إيقاف مضادات التخثر مبكراً يزيل حماية جلطة موصوفة.' },
    ],
  },
  // quiz-NV-L15-013 — Pain Management After Surgery: Multimodal Strategies
  'q-L15-013-01': {
    vignette: { en: 'The prescription chart combines several different pain medicines together.', ar: 'جدول الوصفات يجمع عدة أدوية ألم مختلفة معاً.' },
    optionRationales: [
      { en: 'Stacking opioids multiplies sedation without new mechanisms.', ar: 'تكديس الأفيونات يضاعف التهدئة دون آليات جديدة.' },
      { en: 'Correct — different mechanisms together improve relief and reduce side effects.', ar: 'صحيح — آليات مختلفة معاً تحسّن التسكين وتقلل الآثار الجانبية.' },
      { en: 'Non-drug methods complement medicines, not define multimodal alone.', ar: 'الطرق غير الدوائية تكمل الأدوية، لا تعرّف التعدد وحده.' },
      { en: 'Waiting for severe pain makes control harder, not multimodal.', ar: 'انتظار ألم شديد يجعل التحكم أصعب، لا متعدداً.' },
    ],
  },
  'q-L15-013-02': {
    vignette: { en: 'Regular baseline analgesia is prescribed after most operations here.', ar: 'مسكن أساسي منتظم موصوف بعد معظم العمليات هنا.' },
    optionRationales: [
      { en: 'Correct — regular paracetamol reduces opioid needs with few contraindications.', ar: 'صحيح — باراسيتامول منتظم يقلل حاجة الأفيون بموانع قليلة.' },
      { en: 'Morphine is rescue opioid therapy, not the baseline drug.', ar: 'المورفين علاج أفيوني إنقاذي، لا الدواء الأساسي.' },
      { en: 'Midazolam sedates and gives no analgesia at all.', ar: 'الميدازولام يهدئ ولا يعطي تسكيناً إطلاقاً.' },
      { en: 'Ondansetron treats nausea, not postoperative pain itself.', ar: 'الأوندانسيترون يعالج الغثيان، لا ألم ما بعد العملية نفسه.' },
    ],
  },
  'q-L15-013-03': {
    vignette: { en: 'Pain scores look fine in bed, yet the patient cannot walk.', ar: 'درجات الألم تبدو جيدة في السرير، ومع ذلك لا يستطيع المريض المشي.' },
    optionRationales: [
      { en: 'Rest-only scores miss the movement pain limiting recovery.', ar: 'درجات الراحة فقط تفوّت ألم الحركة المحد للتعافي.' },
      { en: 'Correct — assess rest and movement, then reassess after treatment.', ar: 'صحيح — قيّم الراحة والحركة، ثم أعد التقييم بعد العلاج.' },
      { en: 'Once daily cannot guide timely analgesia or reassessment.', ar: 'مرة يومياً لا توجه تسكيناً أو إعادة تقييم في وقته.' },
      { en: 'Waiting for complaints under-treats stoic or confused patients.', ar: 'انتظار الشكاوى يقلل علاج المرضى الصابرين أو المشوشين.' },
    ],
  },
  'q-L15-013-04': {
    vignette: { en: 'After opioid doses a patient becomes harder and harder to rouse.', ar: 'بعد جرعات أفيون يصبح مريض أصعب فأصعب في الإيقاظ.' },
    optionRationales: [
      { en: 'Correct — increasing sedation warns before breathing becomes dangerously depressed.', ar: 'صحيح — تهدئة متزايدة تحذر قبل أن ينخفض التنفس بخطر.' },
      { en: 'Hypertension is not the prodrome of opioid respiratory depression.', ar: 'ارتفاع الضغط ليس مقدمة انخفاض تنفس الأفيون.' },
      { en: 'Opioids constipate; diarrhoea is not their warning sign.', ar: 'الأفيونات تسبب إمساكاً؛ والإسهال ليس علامة تحذيرها.' },
      { en: 'Polyuria does not precede opioid breathing depression.', ar: 'كثرة البول لا تسبق انخفاض تنفس الأفيون.' },
    ],
  },
  'q-L15-013-05': {
    vignette: { en: 'Breathing slows dangerously after opioid analgesia on the ward.', ar: 'يبطأ التنفس بخطر بعد تسكين أفيوني في القسم.' },
    optionRationales: [
      { en: 'Nausea needs an antiemetic, not an opioid antagonist.', ar: 'الغثيان يحتاج مضاد قيء، لا مضاد أفيون.' },
      { en: 'Correct — naloxone antagonises opioids and reverses respiratory depression.', ar: 'صحيح — النالوكسون يضاد الأفيونات ويعكس انخفاض التنفس.' },
      { en: 'Naloxone removes analgesia rather than increasing it.', ar: 'النالوكسون يزيل التسكين بدلاً من زيادته.' },
      { en: 'It has no antimicrobial or infection-preventing action.', ar: 'لا عمل مضاد ميكروبات أو مانع عدوى له.' },
    ],
  },
  'q-L15-013-06': {
    vignette: { en: 'A relative offers to press the PCA button while the patient sleeps.', ar: 'يعرض قريب ضغط زر التحكم بالمريض بينما ينام المريض.' },
    optionRationales: [
      { en: 'Nurse pressing removes the awake-enough safety check built in.', ar: 'ضغط الممرضة يزيل فحص أمان اليقظة الكافية المدمج.' },
      { en: 'Correct — only the patient presses, proving wakefulness each time.', ar: 'صحيح — المريض فقط يضغط، مثبتاً يقظته كل مرة.' },
      { en: 'Family proxy dosing has caused fatal oversedation before.', ar: 'جرعات العائلة بالوكالة سببت تهدئة قاتلة من قبل.' },
      { en: 'Any staff proxy defeats the same built-in safety.', ar: 'وكالة أي موظف تهزم نفس الأمان المدمج.' },
    ],
  },
  'q-L15-013-07': {
    vignette: { en: 'During a nerve block infusion a patient reports ringing ears.', ar: 'أثناء تسريب حجب عصب يبلّغ مريض عن طنين أذنين.' },
    optionRationales: [
      { en: 'Correct — tinnitus and perioral tingling are early toxicity warnings.', ar: 'صحيح — طنين وتنميل حول الفم تحذيرات سمية مبكرة.' },
      { en: 'Those late signs are not the early neurological warning.', ar: 'تلك العلامات المتأخرة ليست التحذير العصبي المبكر.' },
      { en: 'Polyuria is unrelated to local anaesthetic toxicity.', ar: 'كثرة البول غير مرتبطة بسمية المخدر الموضعي.' },
      { en: 'Constipation does not signal systemic local anaesthetic toxicity.', ar: 'الإمساك لا يدل على سمية مخدر موضعي جهازية.' },
    ],
  },
  'q-L15-013-08': {
    vignette: { en: 'A femoral block leaves one leg numb, heavy and buckling.', ar: 'حجب فخذي يترك ساقاً واحدة مخدرة وثقيلة وتنثني.' },
    optionRationales: [
      { en: 'Correct — motor weakness means the leg cannot bear weight safely.', ar: 'صحيح — ضعف حركي يعني الساق لا تحمل الوزن بأمان.' },
      { en: 'Hypertension is not the characteristic femoral block risk.', ar: 'ارتفاع الضغط ليس خطر الحجب الفخذي المميز.' },
      { en: 'Fever does not follow from a working nerve block.', ar: 'الحمى لا تتبع حجب عصب يعمل.' },
      { en: 'Excess red cells have nothing to do with blocks.', ar: 'زيادة خلايا حمراء لا علاقة لها بالحجب.' },
    ],
  },
  'q-L15-013-09': {
    vignette: { en: 'Before coughing, a patient hugs a pillow over the incision.', ar: 'قبل السعال يحتضن مريض وسادة فوق الشق.' },
    optionRationales: [
      { en: 'Correct — splinting and positioning ease pain enough for movement.', ar: 'صحيح — الدعم والوضع يخففان الألم كفاية للحركة.' },
      { en: 'Flat stillness stiffens pain and pools chest secretions.', ar: 'سكون مسطح يصلّب الألم ويجمّع إفرازات الصدر.' },
      { en: 'Avoiding movement delays recovery and worsens stiffness pain.', ar: 'تجنب الحركة يؤخر التعافي ويفاقم ألم التيبس.' },
      { en: 'Withholding fluids adds thirst without relieving pain.', ar: 'حجب السوائل يضيف عطشاً دون تخفيف ألم.' },
    ],
  },
  'q-L15-013-10': {
    vignette: { en: 'An epidural dressing looks damp at the catheter entry site.', ar: 'ضمادة فوق جافية تبدو رطبة عند موقع دخول القسطرة.' },
    optionRationales: [
      { en: 'Correct — leakage, dislodgement and infection signs need regular checking.', ar: 'صحيح — تسرب وانزياح وعلامات عدوى تحتاج فحصاً منتظماً.' },
      { en: 'Hair growth is irrelevant to epidural catheter safety.', ar: 'نمو الشعر غير مرتبط بسلامة قسطرة فوق الجافية.' },
      { en: 'Bruising alone misses leakage and infection risks.', ar: 'الكدمات وحدها تفوّت مخاطر التسرب والعدوى.' },
      { en: 'Neuraxial catheters demand checks; neglect risks serious harm.', ar: 'قساطر المحور العصبي تتطلب فحوصاً؛ والإهمال يخاطر بضرر خطير.' },
    ],
  },
  'q-L15-013-11': {
    vignette: { en: 'Good analgesia lets an abdominal patient breathe deeply and walk.', ar: 'تسكين جيد يترك مريض بطن يتنفس بعمق ويمشي.' },
    optionRationales: [
      { en: 'Correct — breathing, coughing and walking prevent chest and clot complications.', ar: 'صحيح — التنفس والسعال والمشي يمنعون مضاعفات صدر وجلطة.' },
      { en: 'Faster discharge is a side benefit, not the core reason.', ar: 'خروج أسرع فائدة جانبية، لا السبب الأساسي.' },
      { en: 'Analgesia prevents complications indirectly, not infection directly.', ar: 'التسكين يمنع المضاعفات بشكل غير مباشر، لا العدوى مباشرة.' },
      { en: 'Comfort matters, but prevention makes analgesia clinical treatment.', ar: 'الراحة مهمة، لكن الوقاية تجعل التسكين علاجاً سريرياً.' },
    ],
  },
  'q-L15-013-12': {
    vignette: { en: 'Minutes after an opioid dose a drowsy patient asks for more.', ar: 'بعد دقائق من جرعة أفيون يطلب مريض نعسان المزيد.' },
    optionRationales: [
      { en: 'Giving more risks respiratory depression in a drowsy patient.', ar: 'إعطاء المزيد يخاطر بانخفاض تنفس في مريض نعسان.' },
      { en: 'Correct — assess sedation, respiratory rate and saturation before deciding.', ar: 'صحيح — قيّم التهدئة ومعدل التنفس والتشبع قبل القرار.' },
      { en: 'Doubling the dose compounds an already warning picture.', ar: 'مضاعفة الجرعة تفاقم صورة تحذير قائمة.' },
      { en: 'Ignoring leaves pain and possible deterioration unassessed.', ar: 'التجاهل يترك ألماً وتدهوراً محتملاً دون تقييم.' },
    ],
  },
  // quiz-NV-L15-014 — Cancer Pathophysiology: Carcinogenesis and Tumour Biology
  'q-L15-014-01': {
    vignette: { en: 'A patient asks how one normal cell can become a cancer.', ar: 'يسأل مريض كيف يمكن لخلية طبيعية واحدة أن تصبح سرطاناً.' },
    optionRationales: [
      { en: 'Some infections raise risk, but cancer itself starts genetically.', ar: 'بعض العدوى ترفع الخطر، لكن السرطان نفسه يبدأ جينياً.' },
      { en: 'Correct — accumulated DNA damage lets a cell escape normal control.', ar: 'صحيح — ضرر حمض نووي متراكم يترك خلية تهرب من التحكم الطبيعي.' },
      { en: 'Hormones can promote growth, not alone initiate cancer.', ar: 'الهرمونات قد تعزز النمو، لا تبدأ السرطان وحدها.' },
      { en: 'Injury heals under control and does not start cancer.', ar: 'الإصابة تلتئم تحت تحكم ولا تبدأ سرطاناً.' },
    ],
  },
  'q-L15-014-02': {
    vignette: { en: 'Chronic inflammation keeps stimulating tissue that already carries damage.', ar: 'التهاب مزمن يستمر بتحفيز نسيج يحمل ضرراً أصلاً.' },
    optionRationales: [
      { en: 'The first mutation is initiation, the step before promotion.', ar: 'الطفرة الأولى هي البدء، الخطوة قبل التعزيز.' },
      { en: 'Correct — a promoter encourages an already damaged cell to multiply.', ar: 'صحيح — المعزز يشجع خلية متضررة أصلاً على التكاثر.' },
      { en: 'DNA repair protects cells; promoters do the opposite.', ar: 'إصلاح الحمض النووي يحمي الخلايا؛ والمعززات تفعل العكس.' },
      { en: 'Killing cancer cells describes treatment, not promotion.', ar: 'قتل خلايا سرطانية يصف علاجاً، لا تعزيزاً.' },
    ],
  },
  'q-L15-014-03': {
    vignette: { en: 'A growing tumour recruits nearby vessels to feed itself.', ar: 'ورم نامٍ يجند أوعية قريبة ليغذي نفسه.' },
    optionRationales: [
      { en: 'Shrinking is regression, the opposite of building supply.', ar: 'الانكماش تراجع، عكس بناء إمداد.' },
      { en: 'Correct — angiogenesis is the tumour building its own blood supply.', ar: 'صحيح — تولد الأوعية هو الورم يبني إمداد دمه الخاص.' },
      { en: 'Spread to bone is metastasis, a different process.', ar: 'الانتشار للعظم نقيلة، عملية مختلفة.' },
      { en: 'Programmed death is apoptosis, which tumours evade.', ar: 'الموت المبرمج استماتة، تتجنبها الأورام.' },
    ],
  },
  'q-L15-014-04': {
    vignette: { en: 'Two lumps are compared, one contained and one spreading widely.', ar: 'كتلتان تُقارنان، واحدة محتواة وواحدة تنتشر واسعاً.' },
    optionRationales: [
      { en: 'Encapsulation is a benign feature keeping growth contained.', ar: 'التكبس سمة حميدة تبقي النمو محتوى.' },
      { en: 'Correct — invasion and metastasis define malignant tumour behaviour.', ar: 'صحيح — الغزو والنقائل تعرّف سلوك الورم الخبيث.' },
      { en: 'Slow growth favours benign tumours, not malignant ones.', ar: 'نمو بطيء يفضل أوراماً حميدة، لا خبيثة.' },
      { en: 'Resembling normal tissue suggests well-differentiated benign growth.', ar: 'مشابهة نسيج طبيعي توحي بنمو حميد جيد التمايز.' },
    ],
  },
  'q-L15-014-05': {
    vignette: { en: 'A pathology report grades tumour cells under the microscope.', ar: 'تقرير علم أمراض يدرّج خلايا ورم تحت المجهر.' },
    optionRationales: [
      { en: 'How far it spread is stage, not grade.', ar: 'مدى انتشاره مرحلة، لا درجة.' },
      { en: 'Correct — grade shows how much cells resemble normal tissue.', ar: 'صحيح — الدرجة تظهر مدى مشابهة الخلايا لنسيج طبيعي.' },
      { en: 'Patient age is a separate prognostic consideration entirely.', ar: 'عمر المريض اعتبار إنذاري منفصل تماماً.' },
      { en: 'Size belongs to staging, not microscopic differentiation grade.', ar: 'الحجم يخص التدريج المرحلي، لا درجة التمايز المجهري.' },
    ],
  },
  'q-L15-014-06': {
    vignette: { en: 'Vaccination and screening target one virus linked to cervical cancer.', ar: 'التطعيم والفحص يستهدفان فيروساً واحداً مرتبطاً بسرطان عنق الرحم.' },
    optionRationales: [
      { en: 'Hepatitis B is linked mainly to liver cancer.', ar: 'التهاب الكبد ب مرتبط أساساً بسرطان الكبد.' },
      { en: 'Correct — human papillomavirus causes most cervical cancers.', ar: 'صحيح — فيروس الورم الحليمي البشري يسبب معظم سرطانات عنق الرحم.' },
      { en: 'H. pylori is linked to stomach cancer instead.', ar: 'الملوية البوابية مرتبطة بسرطان المعدة بدلاً من ذلك.' },
      { en: 'Epstein-Barr links to lymphomas and nasopharyngeal cancer.', ar: 'إبشتاين بار يرتبط بأورام لمفية وسرطان بلعوم أنفي.' },
    ],
  },
  'q-L15-014-07': {
    vignette: { en: 'A health promotion talk separates fixed risks from changeable ones.', ar: 'حديث تعزيز صحة يفصل مخاطر ثابتة عن قابلة للتغيير.' },
    optionRationales: [
      { en: 'Family history cannot be changed by any behaviour.', ar: 'تاريخ العائلة لا يمكن تغييره بأي سلوك.' },
      { en: 'Correct — tobacco smoking is modifiable and cessation reduces risk.', ar: 'صحيح — تدخين التبغ قابل للتعديل وتركه يقلل الخطر.' },
      { en: 'Age advances for everyone and cannot be modified.', ar: 'العمر يتقدم للجميع ولا يمكن تعديله.' },
      { en: 'Inherited mutations are given, not chosen or changed.', ar: 'طفرات موروثة معطاة، لا مختارة أو متغيرة.' },
    ],
  },
  'q-L15-014-08': {
    vignette: { en: 'Staging scans check nodes and distant organs for spread.', ar: 'فحوص التدريج تفحص عقداً وأعضاء بعيدة عن انتشار.' },
    optionRationales: [
      { en: 'Correct — lymphatics, blood and direct seeding carry metastasis.', ar: 'صحيح — اللمفاويات والدم والبذر المباشر تحمل النقائل.' },
      { en: 'Sweat glands are not a route of cancer spread.', ar: 'الغدد العرقية ليست طريق انتشار سرطان.' },
      { en: 'Nerve impulses signal; they do not transport tumour cells.', ar: 'النبضات العصبية تشير؛ لا تنقل خلايا ورم.' },
      { en: 'Airborne droplets spread infections, not a person cancer.', ar: 'قطرات هوائية تنشر عدوى، لا سرطان شخص.' },
    ],
  },
  'q-L15-014-09': {
    vignette: { en: 'A patient who smokes receives a new cancer diagnosis today.', ar: 'مريض يدخن يتلقى تشخيص سرطان جديد اليوم.' },
    optionRationales: [
      { en: 'Blame destroys trust and reduces chance of change.', ar: 'اللوم يدمر الثقة ويقلل فرصة التغيير.' },
      { en: 'Correct — supportive non-judgmental cessation help motivates real change.', ar: 'صحيح — مساعدة ترك داعمة غير حكمية تحفز تغييراً حقيقياً.' },
      { en: 'Ignoring smoking misses a benefit even after diagnosis.', ar: 'تجاهل التدخين يفوّت فائدة حتى بعد التشخيص.' },
      { en: 'Refusing care is unethical and never acceptable nursing.', ar: 'رفض الرعاية غير أخلاقي وليس تمريضاً مقبولاً أبداً.' },
    ],
  },
  'q-L15-014-10': {
    vignette: { en: 'A large benign lump presses on nearby structures causing symptoms.', ar: 'كتلة حميدة كبيرة تضغط على بنى قريبة مسببة أعراضاً.' },
    optionRationales: [
      { en: 'Benign tumours by definition never metastasise anywhere.', ar: 'أورام حميدة بالتعريف لا تنتقل أبداً لأي مكان.' },
      { en: 'Correct — benign tumours neither invade nor metastasise, though pressure harms.', ar: 'صحيح — أورام حميدة لا تغزو ولا تنتقل، رغم أن الضغط يضر.' },
      { en: 'Pressure or hormone effects can make benign tumours harmful.', ar: 'آثار ضغط أو هرمون قد تجعل أوراماً حميدة ضارة.' },
      { en: 'Benign tumours can grow very large over time.', ar: 'أورام حميدة قد تنمو كبيرة جداً عبر الزمن.' },
    ],
  },
  'q-L15-014-11': {
    vignette: { en: 'Cancer risk climbs with age after decades of exposures.', ar: 'خطر السرطان يرتفع مع العمر بعد عقود تعرض.' },
    optionRationales: [
      { en: 'Cell division speed alone does not explain latency.', ar: 'سرعة انقسام خلية وحدها لا تفسر الكمون.' },
      { en: 'Correct — several mutations must accumulate before control fails.', ar: 'صحيح — عدة طفرات يجب أن تتراكم قبل فشل التحكم.' },
      { en: 'Most cancers are acquired, not directly inherited.', ar: 'معظم السرطانات مكتسبة، لا موروثة مباشرة.' },
      { en: 'Immune surveillance is imperfect, never permanent blockade.', ar: 'المراقبة المناعية غير كاملة، ليست حجباً دائماً أبداً.' },
    ],
  },
  'q-L15-014-12': {
    vignette: { en: 'A young woman asks how to best prevent cervical cancer.', ar: 'تسأل امرأة شابة كيف تمنع سرطان عنق الرحم بأفضل شكل.' },
    optionRationales: [
      { en: 'Vitamin supplements lack strong cervical prevention evidence.', ar: 'مكملات فيتامين تفتقر لدليل منع عنق رحم قوي.' },
      { en: 'Correct — HPV vaccination prevents infection and screening finds pre-cancer.', ar: 'صحيح — تطعيم فيروس الورم الحليمي يمنع عدوى والفحص يجد ما قبل السرطان.' },
      { en: 'Antibiotics do not prevent viral cervical cancer.', ar: 'المضادات لا تمنع سرطان عنق رحم فيروسياً.' },
      { en: 'Sunlight avoidance prevents skin, not cervical, cancer.', ar: 'تجنب الشمس يمنع سرطان جلد، لا عنق رحم.' },
    ],
  },
  // quiz-NV-L15-015 — Cancer Staging and Grading: TNM and Prognostic Factors
  'q-L15-015-01': {
    vignette: { en: 'A staging report lists T, N and M values separately.', ar: 'تقرير تدريج يدرج قيم الورم والعقد والنقائل منفصلة.' },
    optionRationales: [
      { en: 'Tumour size and extent are described by T.', ar: 'حجم الورم ومداه يوصفان بحرف الورم.' },
      { en: 'Correct — N describes regional lymph node involvement.', ar: 'صحيح — حرف العقد يصف إصابة عقد لمفية جهوية.' },
      { en: 'Distant metastasis is described by M instead.', ar: 'النقائل البعيدة توصف بحرف النقائل بدلاً من ذلك.' },
      { en: 'Grade is differentiation, separate from TNM letters.', ar: 'الدرجة تمايز، منفصلة عن حروف التدريج.' },
    ],
  },
  'q-L15-015-02': {
    vignette: { en: 'Scans show cancer deposits in organs far from the primary.', ar: 'فحوص تظهر ترسبات سرطان في أعضاء بعيدة عن الأولي.' },
    optionRationales: [
      { en: 'Carcinoma in situ is stage zero, confined locally.', ar: 'سرطان موضعي مرحلة صفر، محصور موضعياً.' },
      { en: 'Correct — stage four generally means distant metastatic disease.', ar: 'صحيح — مرحلة رابعة تعني عموماً مرضاً نقيلياً بعيداً.' },
      { en: 'Clear nodes can occur at much earlier stages.', ar: 'عقد صافية قد تحدث بمراحل أبكر بكثير.' },
      { en: 'Benign tumours are never assigned a cancer stage.', ar: 'أورام حميدة لا تُعطى مرحلة سرطان أبداً.' },
    ],
  },
  'q-L15-015-03': {
    vignette: { en: 'After surgery the stage changes from the preoperative estimate.', ar: 'بعد الجراحة تتغير المرحلة عن تقدير ما قبل العملية.' },
    optionRationales: [
      { en: 'Before surgery describes clinical, not pathological, staging.', ar: 'قبل الجراحة يصف تدريجاً سريرياً، لا مرضياً.' },
      { en: 'Correct — pathological stage uses the resected specimen including nodes.', ar: 'صحيح — مرحلة مرضية تستخدم العينة المستأصلة شاملة العقد.' },
      { en: 'Imaging alone gives clinical stage before tissue removal.', ar: 'التصوير وحده يعطي مرحلة سريرية قبل إزالة نسيج.' },
      { en: 'Pathology can raise or lower the estimated stage.', ar: 'علم الأمراض قد يرفع أو يخفض المرحلة المقدرة.' },
    ],
  },
  'q-L15-015-04': {
    vignette: { en: 'Poorly differentiated cells look little like their tissue origin.', ar: 'خلايا ضعيفة التمايز تبدو قليلاً كنسيج أصلها.' },
    optionRationales: [
      { en: 'Anatomical extent is stage, measured by spread.', ar: 'المدى التشريحي مرحلة، يقاس بالانتشار.' },
      { en: 'Correct — grade measures degree of cellular differentiation.', ar: 'صحيح — الدرجة تقيس درجة التمايز الخلوي.' },
      { en: 'Node count feeds the N category of stage.', ar: 'عدد العقد يغذي فئة عقد المرحلة.' },
      { en: 'Metastasis feeds the M category of stage.', ar: 'النقائل تغذي فئة نقائل المرحلة.' },
    ],
  },
  'q-L15-015-05': {
    vignette: { en: 'Breast tumour testing decides which targeted treatments can work.', ar: 'فحص ورم ثدي يقرر أي علاجات مستهدفة قد تعمل.' },
    optionRationales: [
      { en: 'Blood group does not guide breast targeted therapy.', ar: 'فصيلة الدم لا توجه علاج ثدي مستهدفاً.' },
      { en: 'Correct — hormone receptor and HER2 status guide targeted choices.', ar: 'صحيح — حالة مستقبل هرمون ومستقبل عامل نمو توجه خيارات مستهدفة.' },
      { en: 'Serum calcium reflects bone or parathyroid issues instead.', ar: 'كالسيوم مصل يعكس قضايا عظم أو جار درقية بدلاً من ذلك.' },
      { en: 'Platelet count monitors marrow, not tumour targets.', ar: 'عدد صفائح يراقب نخاعاً، لا أهداف ورم.' },
    ],
  },
  'q-L15-015-06': {
    vignette: { en: 'An older but fully active patient is considered for intensive therapy.', ar: 'مريض أكبر لكن نشط تماماً يُنظر له لعلاج مكثف.' },
    optionRationales: [
      { en: 'Correct — performance status reflects physiological reserve better than age.', ar: 'صحيح — حالة الأداء تعكس احتياطياً فيزيولوجياً أفضل من العمر.' },
      { en: 'Blood group says nothing about treatment tolerance.', ar: 'فصيلة الدم لا تقول شيئاً عن تحمل علاج.' },
      { en: 'Height alone does not predict intensive therapy tolerance.', ar: 'الطول وحده لا يتنبأ بتحمل علاج مكثف.' },
      { en: 'Grade predicts tumour behaviour, not patient fitness.', ar: 'الدرجة تتنبأ بسلوك ورم، لا لياقة مريض.' },
    ],
  },
  'q-L15-015-07': {
    vignette: { en: 'Pathology reports tumour cells touching the specimen edge.', ar: 'علم الأمراض يبلّغ خلايا ورم تلمس حافة العينة.' },
    optionRationales: [
      { en: 'Full removal would be a clear, negative margin.', ar: 'إزالة كاملة تكون حافة صافية سلبية.' },
      { en: 'Correct — positive margin means tumour reaches the specimen edge.', ar: 'صحيح — حافة إيجابية تعني ورماً يصل لحافة العينة.' },
      { en: 'Margin status is about tumour, not wound infection.', ar: 'حالة الحافة عن ورم، لا عدوى جرح.' },
      { en: 'Node clearance is reported separately from margins.', ar: 'صفاء العقد يُبلّغ منفصلاً عن الحواف.' },
    ],
  },
  'q-L15-015-08': {
    vignette: { en: 'A family asks the nurse exactly how long remains.', ar: 'تسأل عائلة الممرضة بالضبط كم تبقى.' },
    optionRationales: [
      { en: 'Explaining nodal spread is honest, helpful staging information.', ar: 'شرح انتشار عقدي معلومة تدريج صادقة ومفيدة.' },
      { en: 'Correct — exact survival promises are false precision destroying trust.', ar: 'صحيح — وعود بقاء دقيقة دقة زائفة تدمر الثقة.' },
      { en: 'Offering team discussion supports informed treatment choices.', ar: 'عرض نقاش فريق يدعم خيارات علاج مستنيرة.' },
      { en: 'Writing information down helps overwhelmed patients remember.', ar: 'كتابة معلومة تساعد مرضى مرهقين يتذكرون.' },
    ],
  },
  'q-L15-015-09': {
    vignette: { en: 'A report notes tumour cells inside small vessels nearby.', ar: 'تقرير يلاحظ خلايا ورم داخل أوعية صغيرة قريبة.' },
    optionRationales: [
      { en: 'Vascular invasion worsens, never improves, expected prognosis.', ar: 'غزو وعائي يفاقم الإنذار المتوقع ولا يحسّنه أبداً.' },
      { en: 'Correct — lymphovascular invasion raises recurrence and spread risk.', ar: 'صحيح — غزو لمفي وعائي يرفع خطر عودة وانتشار.' },
      { en: 'Invasion proves malignant, not benign, lesion behaviour.', ar: 'الغزو يثبت سلوك آفة خبيثاً، لا حميداً.' },
      { en: 'Higher risk means closer follow-up, not none.', ar: 'خطر أعلى يعني متابعة أقرب، لا لا شيء.' },
    ],
  },
  'q-L15-015-10': {
    vignette: { en: 'Two same-sized tumours receive completely different drug treatments.', ar: 'ورمان بنفس الحجم يتلقيان علاجات دوائية مختلفة تماماً.' },
    optionRationales: [
      { en: 'Exact size comes from imaging and specimen measurement.', ar: 'حجم دقيق يأتي من تصوير وقياس عينة.' },
      { en: 'Correct — molecular markers determine which treatments will actually work.', ar: 'صحيح — علامات جزيئية تقرر أي علاجات ستعمل فعلاً.' },
      { en: 'Surgery dates depend on staging and theatre planning.', ar: 'تواريخ جراحة تعتمد على تدريج وتخطيط غرفة عمليات.' },
      { en: 'Paracetamol dosing is unrelated to tumour tissue testing.', ar: 'جرعات باراسيتامول غير مرتبطة بفحص نسيج ورم.' },
    ],
  },
  'q-L15-015-11': {
    vignette: { en: 'A small tumour is found confined with clear nodes.', ar: 'ورم صغير يُوجد محصوراً بعقد صافية.' },
    optionRationales: [
      { en: 'Widespread metastasis defines advanced stage four disease.', ar: 'نقائل واسعة تعرّف مرض مرحلة رابعة متقدماً.' },
      { en: 'Correct — stage one is small, localised and without spread.', ar: 'صحيح — مرحلة أولى صغيرة ومتمركزة وبلا انتشار.' },
      { en: 'Several nodal regions means more advanced staging.', ar: 'عدة مناطق عقدية تعني تدريجاً أكثر تقدماً.' },
      { en: 'Benign tumours receive no cancer stage at all.', ar: 'أورام حميدة لا تتلقى مرحلة سرطان إطلاقاً.' },
    ],
  },
  'q-L15-015-12': {
    vignette: { en: 'A newly staged patient worries mainly about keeping their job.', ar: 'مريض مدّرج حديثاً يقلق أساساً عن الحفاظ على عمله.' },
    optionRationales: [
      { en: 'Ignoring the question abandons a central practical concern.', ar: 'تجاهل السؤال يتخلى عن هم عملي مركزي.' },
      { en: 'Correct — explore priorities and explain plan and time commitments.', ar: 'صحيح — استكشف أولويات واشرح خطة والتزامات وقت.' },
      { en: 'Ordering work cessation assumes without exploring options.', ar: 'أمر ترك عمل يفترض دون استكشاف خيارات.' },
      { en: 'Survival statistics do not answer practical job planning.', ar: 'إحصاءات بقاء لا تجيب تخطيط عمل عملياً.' },
    ],
  },
};
