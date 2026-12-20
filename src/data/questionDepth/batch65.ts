/**
 * Phase 65 question depth, batch 65 — quiz-NV-L07-003 (Nutritional
 * Assessment: History, Examination and Screening Tools), quiz-NV-L07-004
 * (Body Mass Index and Waist Circumference in Clinical Assessment),
 * quiz-NV-L07-005 (Malnutrition Screening with the MUST Score),
 * quiz-NV-L07-006 (Therapeutic Diets: Principles and Nursing
 * Responsibilities), quiz-NV-L07-007 (Diabetic Diet: Carbohydrate
 * Counting and Glycaemic Control) and quiz-NV-L07-008 (Low-Sodium Diet
 * for Cardiac and Renal Patients).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH65_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L07-003 — Nutritional Assessment: History, Examination and Screening Tools
  'q-L07-003-01': {
    vignette: { en: 'Mrs Adel notices her skirt waistband hanging loose this month.', ar: 'السيدة عادل تلاحظ حزام تنورتها واسعاً هذا الشهر دون قصد.' },
    optionRationales: [
      { en: 'Rising appetite usually accompanies recovery, not early undernutrition risk.', ar: 'زيادة الشهية تصاحب التعافي عادة، لا خطر نقص التغذية المبكر.' },
      { en: 'Rapid gain suggests fluid or excess intake, opposite direction.', ar: 'الزيادة السريعة توحي بسوائل أو إفراط، وهو اتجاه معاكس تماماً.' },
      { en: 'Flushed skin points to fever or vasodilation, not undernutrition.', ar: 'احمرار الجلد يشير لحمى أو توسع أوعية، لا لنقص التغذية.' },
      { en: 'Correct — unintentional weight loss is earliest useful warning of undernutrition.', ar: 'صحيح — فقدان الوزن غير المقصود أبكر إنذار مفيد لنقص التغذية.' },
    ],
  },
  'q-L07-003-02': {
    vignette: { en: 'A new admission arrives after weeks of poor appetite at home.', ar: 'مريض جديد يصل بعد أسابيع من ضعف الشهية في المنزل.' },
    optionRationales: [
      { en: 'Correct — screen at admission and again whenever condition changes.', ar: 'صحيح — افحص عند الدخول ومرة أخرى كلما تغيرت الحالة السريرية.' },
      { en: 'Waiting until discharge misses weeks where intervention could help.', ar: 'الانتظار حتى الخروج يفوت أسابيع كان التدخل فيها مفيداً جداً.' },
      { en: 'Patients may not recognise risk, so screening cannot depend requests.', ar: 'قد لا يدرك المرضى الخطر، فلا يعتمد الفحص على طلبهم.' },
      { en: 'Yearly screening is far too infrequent during acute illness.', ar: 'الفحص السنوي نادر جداً أثناء المرض الحاد داخل المستشفى.' },
    ],
  },
  'q-L07-003-03': {
    vignette: { en: 'The ward nurse picks a validated tool for malnutrition screening.', ar: 'ممرضة الجناح تختار أداة معتمدة لفحص خطر سوء التغذية.' },
    optionRationales: [
      { en: 'Glasgow Coma Scale measures consciousness level, not nutritional risk.', ar: 'مقياس غلاسكو يقيس مستوى الوعي، لا خطر سوء التغذية إطلاقاً.' },
      { en: 'Correct — MUST is validated specifically for adult malnutrition screening.', ar: 'صحيح — أداة MUST معتمدة خصيصاً لفحص سوء تغذية البالغين.' },
      { en: 'Braden Scale predicts pressure injury risk, a different assessment.', ar: 'مقياس برادن يتنبأ بخطر قرح الفراش، وهو تقييم مختلف تماماً.' },
      { en: 'Morse Fall Scale estimates falling risk, not dietary deficiency.', ar: 'مقياس مورس يقدر خطر السقوط، لا نقص الغذاء أو التغذية.' },
    ],
  },
  'q-L07-003-04': {
    vignette: { en: 'Mr Sami lists everything he ate and drank yesterday carefully.', ar: 'السيد سامي يعدد كل ما أكله وشربه أمس بعناية ودقة.' },
    optionRationales: [
      { en: 'Albumin needs a blood sample, not a dietary recall interview.', ar: 'الألبومين يحتاج عينة دم، لا مقابلة استرجاع غذائي يومي.' },
      { en: 'Anaemia diagnosis requires haemoglobin testing, not food recall alone.', ar: 'تشخيص الأنيميا يتطلب فحص هيموجلوبين، لا استرجاع طعام وحده.' },
      { en: 'Correct — recall estimates actual recent food and fluid intake.', ar: 'صحيح — الاسترجاع يقدر تناول الطعام والسوائل الفعلي الأخير بدقة.' },
      { en: 'Creatinine clearance comes from blood and urine laboratory measurements.', ar: 'تصفية الكرياتينين تأتي من قياسات دم وبول مخبرية دقيقة.' },
    ],
  },
  'q-L07-003-05': {
    vignette: { en: 'Clinic scales show a patient shrinking noticeably since spring visits.', ar: 'ميزان العيادة يظهر مريضاً ينكمش بوضوح منذ زيارات الربيع الماضية.' },
    optionRationales: [
      { en: 'Small planned loss during dieting rarely signals urgent nutritional danger.', ar: 'فقدان صغير مخطط أثناء الحمية نادراً ما ينذر بخطر عاجل.' },
      { en: 'Stable weight over time reassures rather than alarming clinicians.', ar: 'ثبات الوزن عبر الزمن يطمئن الأطباء بدلاً من إثارة قلقهم.' },
      { en: 'Tiny holiday gain is trivial beside significant unintentional loss.', ar: 'زيادة عطلة ضئيلة تافهة بجانب فقدان غير مقصود كبير.' },
      { en: 'Correct — losing a tenth of body weight unintentionally demands urgency.', ar: 'صحيح — فقدان عشر وزن الجسم دون قصد يستدعي تدخلاً عاجلاً.' },
    ],
  },
  'q-L07-003-06': {
    vignette: { en: 'Sepsis lowers a laboratory value while meals were actually adequate.', ar: 'الإنتان يخفض قيمة مخبرية بينما كانت الوجبات كافية فعلاً تماماً.' },
    optionRationales: [
      { en: 'Correct — albumin changes slowly and inflammation suppresses its production.', ar: 'صحيح — الألبومين يتغير ببطء والالتهاب يثبط إنتاجه في الكبد.' },
      { en: 'Albumin definitely falls during serious inflammatory illness states.', ar: 'الألبومين ينخفض بالتأكيد أثناء حالات الالتهاب الخطيرة في الجسم.' },
      { en: 'Albumin is measured in serum routinely, not only urine.', ar: 'الألبومين يقاس في المصل روتينياً، لا في البول فقط.' },
      { en: 'Starvation does not raise albumin; inflammation lowers it further.', ar: 'الجوع لا يرفع الألبومين؛ والالتهاب يخفضه أكثر من ذلك.' },
    ],
  },
  'q-L07-003-07': {
    vignette: { en: 'Bedbound Mrs Nour cannot stand safely on ward scales today.', ar: 'السيدة نور طريحة الفراش ولا تستطيع الوقوف بأمان على الميزان.' },
    optionRationales: [
      { en: 'Peak flow assesses airway obstruction, giving no nutritional estimate.', ar: 'ذروة التدفق تقيم انسداد مجرى الهواء، دون أي تقدير غذائي.' },
      { en: 'Correct — mid-upper arm circumference estimates status when weighing impossible.', ar: 'صحيح — محيط منتصف الذراع يقدر الحالة عندما يستحيل الوزن.' },
      { en: 'Pulse oximetry measures oxygen saturation, unrelated to body stores.', ar: 'قياس تشبع الأكسجين لا علاقة له بمخزون الجسم الغذائي.' },
      { en: 'Urine specific gravity reflects concentration, not muscle or fat.', ar: 'كثافة البول النوعية تعكس التركيز، لا العضلات أو الدهون.' },
    ],
  },
  'q-L07-003-08': {
    vignette: { en: 'Examination reveals hollow temples and clothes draping loosely everywhere.', ar: 'الفحص يكشف صدغين غائرين وملابس تتدلى واسعة في كل مكان.' },
    optionRationales: [
      { en: 'Warm moist skin suggests good perfusion, not chronic undernutrition.', ar: 'الجلد الدافئ الرطب يوحي بتروية جيدة، لا نقص تغذية مزمن.' },
      { en: 'Brisk capillary refill indicates circulation, not depleted nutritional stores.', ar: 'امتلاء الشعيرات السريع يدل على الدورة، لا نفاد المخزون.' },
      { en: 'Correct — temporal wasting with loose clothing shows tissue loss.', ar: 'صحيح — ضمور الصدغين مع ملابس واسعة يظهر فقدان الأنسجة.' },
      { en: 'Bounding pulses reflect cardiac output, not poor dietary intake.', ar: 'النبض القافز يعكس نتاج القلب، لا ضعف تناول الغذاء.' },
    ],
  },
  'q-L07-003-09': {
    vignette: { en: 'Screening flags a patient as high risk this morning round.', ar: 'الفحص يصنف مريضاً عالي الخطر في جولة هذا الصباح.' },
    optionRationales: [
      { en: 'Delaying months abandons a patient already identified high risk.', ar: 'التأخير شهوراً يتخلى عن مريض صُنف عالي الخطر أصلاً.' },
      { en: 'Appearance deceives; a validated high score requires action regardless.', ar: 'المظهر يخدع؛ الدرجة العالية المعتمدة تتطلب إجراءً بغض النظر عنه.' },
      { en: 'Parenteral feeding is not first step when gut works.', ar: 'التغذية الوريدية ليست الخطوة الأولى عندما يعمل الجهاز الهضمي.' },
      { en: 'Correct — high risk needs dietitian referral and nutrition plan.', ar: 'صحيح — الخطر العالي يحتاج إحالة لأخصائي تغذية وخطة غذائية.' },
    ],
  },
  'q-L07-003-10': {
    vignette: { en: 'Night nurse writes the nutritional assessment before handing over care.', ar: 'ممرضة الليل تكتب التقييم الغذائي قبل تسليم رعاية المرضى.' },
    optionRationales: [
      { en: 'Correct — specific weight, change, intake, score and referral documented.', ar: 'صحيح — وزن محدد وتغير وتناول ودرجة وإحالة موثقة بوضوح.' },
      { en: 'Vague label gives no measurements, timeframe or action taken.', ar: 'وصف غامض لا يعطي قياسات أو إطاراً زمنياً أو إجراءً.' },
      { en: 'Appetite comment alone cannot guide dietitian or track progress.', ar: 'تعليق الشهية وحده لا يوجه أخصائي التغذية ولا يتتبع التقدم.' },
      { en: 'Assurance without data hides risk and breaks continuity badly.', ar: 'طمأنة دون بيانات تخفي الخطر وتكسر استمرارية الرعاية بشدة.' },
    ],
  },
  'q-L07-003-11': {
    vignette: { en: 'Swollen ankles keep weight steady while appetite keeps falling daily.', ar: 'كاحلان متورمان يبقيان الوزن ثابتاً بينما الشهية تنخفض يومياً.' },
    optionRationales: [
      { en: 'Oedema can hide tissue loss, so normality cannot be assumed.', ar: 'الوذمة قد تخفي فقدان الأنسجة، فلا يفترض أن التغذية طبيعية.' },
      { en: 'Correct — fluid masks weight, so assess muscle and intake.', ar: 'صحيح — السوائل تخفي الوزن، فقيم العضلات والتناول الغذائي.' },
      { en: 'Low albumin often reflects inflammation, not starvation proof alone.', ar: 'انخفاض الألبومين يعكس الالتهاب غالباً، لا إثبات جوع وحده.' },
      { en: 'Stopping assessment misses hidden malnutrition behind retained fluid weight.', ar: 'إيقاف التقييم يفوت سوء تغذية مخفياً خلف وزن السوائل.' },
    ],
  },
  'q-L07-003-12': {
    vignette: { en: 'New patient coughs on water and has lost considerable weight.', ar: 'مريض جديد يسعل على الماء وقد فقد وزناً ملحوظاً مؤخراً.' },
    optionRationales: [
      { en: 'Normal diet before swallow check risks aspiration into lungs.', ar: 'غذاء عادي قبل فحص البلع يعرض الرئتين لخطر الشفط.' },
      { en: 'Supplements are oral intake too, unsafe before swallow screening.', ar: 'المكملات تناول فموي أيضاً، غير آمنة قبل فحص البلع.' },
      { en: 'Correct — check swallowing safety first, then involve both specialists.', ar: 'صحيح — افحص سلامة البلع أولاً، ثم أشرك كلا الأخصائيين.' },
      { en: 'Thin fluids are hardest to control and aspirate easily.', ar: 'السوائل الرقيقة أصعب في التحكم وتُشفط إلى الرئة بسهولة.' },
    ],
  },
  // quiz-NV-L07-004 — Body Mass Index and Waist Circumference in Clinical Assessment
  'q-L07-004-01': {
    vignette: { en: 'A student calculates body mass index at the clinic desk.', ar: 'طالبة تحسب مؤشر كتلة الجسم عند مكتب العيادة اليوم.' },
    optionRationales: [
      { en: 'Correct — weight divided by height squared gives body mass index.', ar: 'صحيح — الوزن مقسوماً على مربع الطول يعطي مؤشر الكتلة.' },
      { en: 'Inverting the formula produces a meaningless number for classification.', ar: 'قلب المعادلة ينتج رقماً بلا معنى لتصنيف وزن الجسم.' },
      { en: 'Multiplying weight by height ignores squared height relationship entirely.', ar: 'ضرب الوزن في الطول يتجاهل علاقة مربع الطول كلياً.' },
      { en: 'Waist over hip is a different ratio measuring distribution.', ar: 'الخصر على الورك نسبة مختلفة تقيس توزيع دهون الجسم.' },
    ],
  },
  'q-L07-004-02': {
    vignette: { en: 'Four adults compare their index values during a health talk.', ar: 'أربعة بالغين يقارنون قيم مؤشرهم أثناء محاضرة صحية قصيرة.' },
    optionRationales: [
      { en: 'That value falls below the healthy adult range threshold.', ar: 'تلك القيمة تقع تحت حد النطاق الصحي للبالغين المعروف.' },
      { en: 'Correct — this value sits comfortably inside normal adult range.', ar: 'صحيح — هذه القيمة تقع براحة داخل نطاق البالغين الطبيعي.' },
      { en: 'That value already enters the overweight category for adults.', ar: 'تلك القيمة تدخل أصلاً فئة زيادة الوزن لدى البالغين.' },
      { en: 'That value crosses into obesity, well above normal range.', ar: 'تلك القيمة تتجاوز إلى السمنة، أعلى بكثير من الطبيعي.' },
    ],
  },
  'q-L07-004-03': {
    vignette: { en: 'Nurse positions a tape measure around a patient waist carefully.', ar: 'ممرضة تضع شريط قياس حول خصر مريض بعناية فائقة.' },
    optionRationales: [
      { en: 'Widest hips measure hip circumference, not waist circumference site.', ar: 'أوسع الوركين يقيس محيط الورك، لا موقع محيط الخصر.' },
      { en: 'Nipple line is chest level, far above abdominal waist.', ar: 'خط الحلمة مستوى الصدر، أعلى بكثير من خصر البطن.' },
      { en: 'Correct — midpoint between lowest rib and iliac crest standardises.', ar: 'صحيح — منتصف المسافة بين آخر ضلع وعرف الحرقفة يوحد القياس.' },
      { en: 'Below knee measures calf, irrelevant to central fat assessment.', ar: 'أسفل الركبة يقيس السمانة، لا علاقة له بدهون البطن.' },
    ],
  },
  'q-L07-004-04': {
    vignette: { en: 'A chart entry shows an index just above thirty today.', ar: 'قيد في الملف يظهر مؤشراً أعلى قليلاً من ثلاثين اليوم.' },
    optionRationales: [
      { en: 'Overweight ends below thirty; this value has passed it.', ar: 'زيادة الوزن تنتهي تحت ثلاثين؛ هذه القيمة تجاوزتها فعلاً.' },
      { en: 'Normal range finishes far below this recorded index value.', ar: 'النطاق الطبيعي ينتهي أقل بكثير من قيمة المؤشر المسجلة.' },
      { en: 'Underweight lies at opposite extreme from this high value.', ar: 'نقص الوزن يقع في الطرف المعاكس لهذه القيمة العالية.' },
      { en: 'Correct — thirty or above classifies an adult as obese.', ar: 'صحيح — ثلاثون أو أكثر يصنف البالغ ضمن فئة السمنة.' },
    ],
  },
  'q-L07-004-05': {
    vignette: { en: 'Tall Mr Hassan steps off scales while nurse calculates index.', ar: 'السيد حسن الطويل ينزل من الميزان بينما تحسب الممرضة المؤشر.' },
    optionRationales: [
      { en: 'Correct — dividing weight by squared height gives this result.', ar: 'صحيح — قسمة الوزن على مربع الطول تعطي هذه النتيجة.' },
      { en: 'That answer understates calculation, perhaps using wrong height value.', ar: 'تلك الإجابة تقلل الحساب، ربما باستخدام قيمة طول خاطئة.' },
      { en: 'That answer overshoots, suggesting height was not squared properly.', ar: 'تلك الإجابة تتجاوز الصحيح، موحية بعدم تربيع الطول جيداً.' },
      { en: 'That is simply weight over height without squaring denominator.', ar: 'ذلك ببساطة الوزن على الطول دون تربيع المقام أبداً.' },
    ],
  },
  'q-L07-004-06': {
    vignette: { en: 'A rugby player looks lean despite a high index reading.', ar: 'لاعب رجبي يبدو رشيقاً رغم قراءة مؤشر عالية لديه.' },
    optionRationales: [
      { en: 'Frail elders often have low muscle masking normal index.', ar: 'كبار السن الضعاف لديهم عضلات قليلة تخفي مؤشراً طبيعياً.' },
      { en: 'Correct — dense muscle inflates index without excess body fat.', ar: 'صحيح — العضلات الكثيفة تضخم المؤشر دون دهون جسم زائدة.' },
      { en: 'Anorexia produces genuinely low weight and low index values.', ar: 'فقدان الشهية ينتج وزناً منخفضاً حقاً وقيم مؤشر منخفضة.' },
      { en: 'Cancer cachexia wastes tissue, lowering rather than raising index.', ar: 'دنف السرطان يهدر الأنسجة، مخفضاً المؤشر لا رافعاً إياه.' },
    ],
  },
  'q-L07-004-07': {
    vignette: { en: 'Ascites swells the abdomen while arms look thin and wasted.', ar: 'الاستسقاء ينتفخ البطن بينما تبدو الذراعان نحيفتين وضامرتين جداً.' },
    optionRationales: [
      { en: 'Fluid weight disguises malnutrition; documenting normality would be false.', ar: 'وزن السوائل يخفي سوء التغذية؛ توثيق الطبيعي سيكون خاطئاً.' },
      { en: 'Dieting a wasted patient worsens tissue loss and weakness.', ar: 'حمية مريض ضامر تفاقم فقدان الأنسجة والضعف العام لديه.' },
      { en: 'Correct — look beyond index because fluid masks tissue loss.', ar: 'صحيح — انظر أبعد من المؤشر لأن السوائل تخفي فقدان الأنسجة.' },
      { en: 'Weights still track fluid shifts, even if interpretation careful.', ar: 'الأوزان ما زالت تتتبع تحولات السوائل، وإن احتاج تفسيرها حذراً.' },
    ],
  },
  'q-L07-004-08': {
    vignette: { en: 'A woman asks whether her waist measurement raises health risk.', ar: 'امرأة تسأل إن كان قياس خصرها يرفع خطرها الصحي.' },
    optionRationales: [
      { en: 'That waist sits below thresholds linked with increased risk.', ar: 'ذلك الخصر يقع تحت حدود مرتبطة بزيادة الخطر الصحي.' },
      { en: 'That waist remains under the first increased-risk cut point.', ar: 'ذلك الخصر يبقى تحت أول حد لزيادة الخطر الصحي.' },
      { en: 'That waist still falls short of increased-risk threshold level.', ar: 'ذلك الخصر ما زال دون مستوى حد زيادة الخطر.' },
      { en: 'Correct — this waist exceeds threshold for increased cardiometabolic risk.', ar: 'صحيح — هذا الخصر يتجاوز حد زيادة خطر القلب والأيض.' },
    ],
  },
  'q-L07-004-09': {
    vignette: { en: 'Two nurses measure same waist and compare their technique notes.', ar: 'ممرضتان تقيسان الخصر نفسه وتقارنان ملاحظات تقنية القياس لديهما.' },
    optionRationales: [
      { en: 'Correct — end of normal breath out gives reproducible waist reading.', ar: 'صحيح — نهاية الزفير الطبيعي تعطي قراءة خصر قابلة للتكرار.' },
      { en: 'Deep inspiration expands abdomen and inflates the measurement falsely.', ar: 'الشهيق العميق يوسع البطن ويضخم القياس بشكل خاطئ واضح.' },
      { en: 'Tight tape compresses tissue and underestimates true waist circumference.', ar: 'الشريط المشدود يضغط الأنسجة ويقلل محيط الخصر الحقيقي.' },
      { en: 'Thick clothing adds bulk and distorts the tape reading.', ar: 'الملابس السميكة تضيف حجماً وتشوه قراءة شريط القياس المستخدم.' },
    ],
  },
  'q-L07-004-10': {
    vignette: { en: 'School clinic records index for a growing ten-year-old boy.', ar: 'عيادة المدرسة تسجل مؤشر صبي نامٍ في العاشرة.' },
    optionRationales: [
      { en: 'Adult cut-offs misclassify children whose bodies still grow rapidly.', ar: 'حدود البالغين تصنف الأطفال خطأ وأجسامهم ما زالت تنمو بسرعة.' },
      { en: 'Correct — plot on age and sex specific growth chart.', ar: 'صحيح — ارسمه على منحنى نمو خاص بالعمر والجنس.' },
      { en: 'Calling it normal without percentile context could miss obesity.', ar: 'وصفه طبيعياً دون سياق مئوي قد يفوت تشخيص السمنة.' },
      { en: 'Index is used in children, just interpreted by percentile.', ar: 'المؤشر يستخدم في الأطفال، لكن يفسر بالنسبة المئوية فقط.' },
    ],
  },
  'q-L07-004-11': {
    vignette: { en: 'Slim-looking man carries most weight around his abdomen only.', ar: 'رجل يبدو نحيفاً يحمل معظم وزنه حول بطنه فقط.' },
    optionRationales: [
      { en: 'Large waist still signals visceral fat despite normal index.', ar: 'الخصر الكبير ما زال يشير لدهون حشوية رغم مؤشر طبيعي.' },
      { en: 'His index is normal, not in underweight territory whatsoever.', ar: 'مؤشره طبيعي، ليس في منطقة نقص الوزن إطلاقاً أبداً.' },
      { en: 'Correct — central fat raises risk even with normal index.', ar: 'صحيح — دهون البطن ترفع الخطر حتى مع مؤشر طبيعي.' },
      { en: 'Waist adds crucial distribution information index alone cannot show.', ar: 'الخصر يضيف معلومات توزيع حاسمة لا يظهرها المؤشر وحده.' },
    ],
  },
  'q-L07-004-12': {
    vignette: { en: 'Patient tenses as nurse prepares discussing weight results sensitively.', ar: 'مريض يتوتر بينما تستعد الممرضة لمناقشة نتائج الوزن بحساسية.' },
    optionRationales: [
      { en: 'Demanding immediate loss shames patient and undermines lasting change.', ar: 'طلب فقدان فوري يخجل المريض ويقوض التغيير الدائم الصحي.' },
      { en: 'Avoiding result leaves risk unaddressed and patient uninformed entirely.', ar: 'تجنب النتيجة يترك الخطر دون معالجة والمريض دون معلومات.' },
      { en: 'Comparing with ward neighbours humiliates and breaches respectful care.', ar: 'المقارنة بجيران الجناح تهين المريض وتخرق الرعاية المحترمة.' },
      { en: 'Correct — explain wider risks and agree goals together respectfully.', ar: 'صحيح — اشرح المخاطر الأوسع واتفقا على أهداف معاً باحترام.' },
    ],
  },
  // quiz-NV-L07-005 — Malnutrition Screening with the MUST Score
  'q-L07-005-01': {
    vignette: { en: 'A student asks what the screening tool initials actually mean.', ar: 'طالبة تسأل عما تعنيه أحرف أداة الفحص فعلياً بالضبط.' },
    optionRationales: [
      { en: 'That invented expansion has nothing to do with malnutrition screening.', ar: 'ذلك التوسع المخترع لا علاقة له بفحص سوء التغذية.' },
      { en: 'Correct — MUST means Malnutrition Universal Screening Tool for adults.', ar: 'صحيح — MUST تعني أداة الفحص الشاملة لسوء التغذية للبالغين.' },
      { en: 'Urine metabolic testing is not part of this screening tool.', ar: 'فحص أيض البول ليس جزءاً من أداة الفحص هذه.' },
      { en: 'Treatment unit wording invents a name unrelated to nutrition.', ar: 'صياغة وحدة العلاج تخترع اسماً لا علاقة له بالتغذية.' },
    ],
  },
  'q-L07-005-02': {
    vignette: { en: 'Screening form totals zero for a well-nourished recovering patient.', ar: 'نموذج الفحص مجموعه صفر لمريض متعافٍ جيد التغذية.' },
    optionRationales: [
      { en: 'Medium risk begins at one point, not zero total.', ar: 'الخطر المتوسط يبدأ من نقطة واحدة، لا مجموع صفر.' },
      { en: 'High risk requires two or more points in total.', ar: 'الخطر العالي يتطلب نقطتين أو أكثر في المجموع الكلي.' },
      { en: 'Correct — zero total means low risk, routine care continues.', ar: 'صحيح — مجموع صفر يعني خطراً منخفضاً، تستمر الرعاية الروتينية.' },
      { en: 'Screening score never by itself indicates immediate surgical intervention.', ar: 'درجة الفحص وحدها لا تشير أبداً لتدخل جراحي فوري.' },
    ],
  },
  'q-L07-005-03': {
    vignette: { en: 'Ward board highlights a screening total of two in red.', ar: 'لوحة الجناح تبرز مجموع فحص اثنين باللون الأحمر.' },
    optionRationales: [
      { en: 'Low risk is zero only, far below this total.', ar: 'الخطر المنخفض صفر فقط، أقل بكثير من هذا المجموع.' },
      { en: 'Claiming no risk ignores a validated high-risk threshold crossed.', ar: 'ادعاء انعدام الخطر يتجاهل تجاوز حد خطر عالٍ معتمد.' },
      { en: 'Normal description dangerously understates a score needing dietitian referral.', ar: 'وصف طبيعي يقلل بخطورة درجة تحتاج إحالة أخصائي تغذية.' },
      { en: 'Correct — two or more points means high malnutrition risk.', ar: 'صحيح — نقطتان أو أكثر تعني خطر سوء تغذية عالياً.' },
    ],
  },
  'q-L07-005-04': {
    vignette: { en: 'Inpatient stay stretches into second week with fluctuating appetite.', ar: 'إقامة المريض تمتد للأسبوع الثاني مع شهية متقلبة يومياً.' },
    optionRationales: [
      { en: 'Correct — repeat weekly inpatient and whenever condition changes noticeably.', ar: 'صحيح — كرر أسبوعياً داخل المستشفى وكلما تغيرت الحالة بوضوح.' },
      { en: 'Discharge-only screening misses deterioration developing during hospital stay itself.', ar: 'فحص الخروج فقط يفوت تدهوراً يتطور أثناء الإقامة نفسها.' },
      { en: 'Yearly interval suits stable community reviews, not acute inpatients.', ar: 'فاصل سنوي يناسب مراجعات مجتمع مستقرة، لا مرضى حادين.' },
      { en: 'Never repeating assumes risk frozen despite illness and intake changes.', ar: 'عدم التكرار يفترض ثبات الخطر رغم تغير المرض والتناول.' },
    ],
  },
  'q-L07-005-05': {
    vignette: { en: 'Nurse adds points for lowish index and moderate unplanned loss.', ar: 'ممرضة تجمع نقاط مؤشر منخفض قليلاً وفقدان متوسط غير مخطط.' },
    optionRationales: [
      { en: 'That counts only one component and forgets the other.', ar: 'ذلك يحسب مكوّناً واحداً فقط وينسى المكوّن الآخر تماماً.' },
      { en: 'Correct — one point each component totals two points overall.', ar: 'صحيح — نقطة لكل مكوّن مجموعها نقطتان في الإجمالي.' },
      { en: 'That over-scores both components beyond their actual band values.', ar: 'ذلك يبالغ في نقاط المكونين فوق قيم نطاقهما الفعلية.' },
      { en: 'That adds acute illness points patient does not have.', ar: 'ذلك يضيف نقاط مرض حاد لا يملكها هذا المريض.' },
    ],
  },
  'q-L07-005-06': {
    vignette: { en: 'Acutely ill patient has eaten nothing for nearly a week.', ar: 'مريض حاد المرض لم يأكل شيئاً منذ أسبوع تقريباً.' },
    optionRationales: [
      { en: 'Ignoring acute disease effect misses the decisive scoring step.', ar: 'تجاهل تأثير المرض الحاد يفوت خطوة التسجيل الحاسمة هنا.' },
      { en: 'Acute effect alone scores two, not a single point.', ar: 'تأثير المرض الحاد وحده نقطتان، لا نقطة واحدة فقط.' },
      { en: 'Correct — acute illness step gives two, meaning high risk.', ar: 'صحيح — خطوة المرض الحاد تعطي نقطتين، أي خطر عالٍ.' },
      { en: 'Total is two and category high, not three medium.', ar: 'المجموع اثنان والفئة عالية، لا ثلاثة متوسطة الخطر أبداً.' },
    ],
  },
  'q-L07-005-07': {
    vignette: { en: 'Screening total of one puts patient in medium risk band.', ar: 'مجموع فحص واحد يضع المريض في نطاق خطر متوسط.' },
    optionRationales: [
      { en: 'Parenteral feeding is disproportionate before observing actual oral intake.', ar: 'التغذية الوريدية مفرطة قبل مراقبة التناول الفموي الفعلي أولاً.' },
      { en: 'Ignoring medium risk lets poor intake progress unnoticed further.', ar: 'تجاهل الخطر المتوسط يترك ضعف التناول يتقدم دون ملاحظة.' },
      { en: 'Discharge is not a response to medium nutritional risk.', ar: 'الخروج من المستشفى ليس استجابة لخطر غذائي متوسط أبداً.' },
      { en: 'Correct — record intake several days and act if poor.', ar: 'صحيح — سجل التناول عدة أيام وتصرف إن كان ضعيفاً.' },
    ],
  },
  'q-L07-005-08': {
    vignette: { en: 'Student reviews three scoring steps on the screening chart.', ar: 'طالب يراجع خطوات التسجيل الثلاث على مخطط الفحص الغذائي.' },
    optionRationales: [
      { en: 'Correct — step three captures acute illness with no intake.', ar: 'صحيح — الخطوة الثالثة تلتقط المرض الحاد مع انعدام التناول.' },
      { en: 'Step one scores body mass index band, not illness.', ar: 'الخطوة الأولى تسجل نطاق مؤشر الكتلة، لا المرض الحاد.' },
      { en: 'There is no fourth scoring step in this tool.', ar: 'لا توجد خطوة تسجيل رابعة في أداة الفحص هذه.' },
      { en: 'There is no fifth step; tool has three steps.', ar: 'لا توجد خطوة خامسة؛ الأداة لها ثلاث خطوات فقط.' },
    ],
  },
  'q-L07-005-09': {
    vignette: { en: 'Frail patient cannot stand, so height needs another estimate.', ar: 'مريض ضعيف لا يستطيع الوقوف، فيحتاج الطول تقديراً آخر.' },
    optionRationales: [
      { en: 'Pulse rate says nothing about skeletal height or stature.', ar: 'معدل النبض لا يقول شيئاً عن طول الهيكل العظمي.' },
      { en: 'Correct — ulna length reliably estimates height when standing impossible.', ar: 'صحيح — طول الزند يقدر الطول بثقة عندما يستحيل الوقوف.' },
      { en: 'Skin turgor reflects hydration, not a height surrogate measure.', ar: 'مرونة الجلد تعكس الترطيب، لا قياساً بديلاً للطول أبداً.' },
      { en: 'Urine output tracks kidney function, unrelated to estimating height.', ar: 'إخراج البول يتتبع وظيفة الكلى، لا علاقة له بتقدير الطول.' },
    ],
  },
  'q-L07-005-10': {
    vignette: { en: 'Large-framed man reports clothes loosening despite still high weight.', ar: 'رجل ضخم البنية يبلغ عن اتساع ملابسه رغم وزنه العالي.' },
    optionRationales: [
      { en: 'Obesity does not protect against muscle and nutrient depletion.', ar: 'السمنة لا تحمي من نضوب العضلات والعناصر الغذائية الأساسية.' },
      { en: 'Tool applies across body sizes, including patients with obesity.', ar: 'الأداة تنطبق على كل أحجام الجسم، بما فيها مرضى السمنة.' },
      { en: 'Correct — substantial unplanned loss still scores high risk regardless.', ar: 'صحيح — فقدان كبير غير مخطط ما زال يسجل خطراً عالياً.' },
      { en: 'Unintentional loss may signal disease, not a healthy benefit.', ar: 'الفقدان غير المقصود قد يشير لمرض، لا فائدة صحية.' },
    ],
  },
  'q-L07-005-11': {
    vignette: { en: 'Score of three is handed over at morning safety huddle.', ar: 'درجة ثلاثة تُسلّم في اجتماع سلامة الصباح للفريق.' },
    optionRationales: [
      { en: 'Waiting a month abandons patient already at high risk.', ar: 'الانتظار شهراً يتخلى عن مريض عالي الخطر أصلاً الآن.' },
      { en: 'Reassurance without plan leaves malnutrition untreated and unmonitored completely.', ar: 'طمأنة دون خطة تترك سوء التغذية دون علاج أو مراقبة.' },
      { en: 'Vitamin tablets alone cannot replace energy, protein and monitoring.', ar: 'أقراص الفيتامينات وحدها لا تعوض الطاقة والبروتين والمراقبة الدقيقة.' },
      { en: 'Correct — refer dietitian promptly and chart food and fluids.', ar: 'صحيح — أحل لأخصائي التغذية فوراً وسجل الطعام والسوائل.' },
    ],
  },
  'q-L07-005-12': {
    vignette: { en: 'Audit finds high scores filed without any documented follow-up action.', ar: 'تدقيق يجد درجات عالية محفوظة دون أي إجراء متابعة موثق.' },
    optionRationales: [
      { en: 'Correct — screening protects only when it triggers care plan.', ar: 'صحيح — الفحص يحمي فقط عندما يطلق خطة رعاية فعلية.' },
      { en: 'A number on paper provides no nutrients or treatment.', ar: 'رقم على ورق لا يوفر عناصر غذائية أو علاجاً.' },
      { en: 'Audit matters, but patient benefit is the real purpose.', ar: 'التدقيق مهم، لكن فائدة المريض هي الغرض الحقيقي الأساسي.' },
      { en: 'Action after high risk is mandatory, never optional extra.', ar: 'الإجراء بعد الخطر العالي إلزامي، ليس إضافة اختيارية أبداً.' },
    ],
  },
  // quiz-NV-L07-006 — Therapeutic Diets: Principles and Nursing Responsibilities
  'q-L07-006-01': {
    vignette: { en: 'Kitchen asks who authorised the new renal diet tray today.', ar: 'المطبخ يسأل من صرح بصينية حمية الكلى الجديدة اليوم.' },
    optionRationales: [
      { en: 'Patient preferences matter, but therapeutic prescription needs clinical authorisation.', ar: 'تفضيلات المريض مهمة، لكن الوصفة العلاجية تحتاج تصريحاً سريرياً.' },
      { en: 'Housekeeping maintains environment, never prescribes therapeutic diet orders clinically.', ar: 'التدبير المنزلي يحافظ على البيئة، لا يصف حميات علاجية سريرياً.' },
      { en: 'Correct — provider prescribes diet, usually with dietitian specialist input.', ar: 'صحيح — الطبيب يصف الحمية، عادة بمدخلات أخصائي تغذية متخصص.' },
      { en: 'Pharmacy advises medicines, not primary author of diet prescription.', ar: 'الصيدلة تنصح بالأدوية، ليست المؤلف الأساسي لوصفة الحمية الغذائية.' },
    ],
  },
  'q-L07-006-02': {
    vignette: { en: 'Postoperative tray must contain only transparent residue-free items today.', ar: 'صينية ما بعد الجراحة يجب أن تحوي عناصر شفافة فقط.' },
    optionRationales: [
      { en: 'Mashed potato is opaque solid food leaving considerable residue.', ar: 'البطاطس المهروسة طعام صلب معتم يترك بقايا كثيرة في الأمعاء.' },
      { en: 'Milkshake contains milk solids and is not clear liquid.', ar: 'الميلك شيك يحوي مواد حليب صلبة وليس سائلاً صافياً.' },
      { en: 'Ice cream melts to opaque dairy, excluded from clear liquids.', ar: 'الآيس كريم يذوب لألبان معتمة، مستبعد من السوائل الصافية.' },
      { en: 'Correct — clear broth is transparent and leaves minimal residue.', ar: 'صحيح — المرق الصافي شفاف ويترك أقل بقايا ممكنة.' },
    ],
  },
  'q-L07-006-03': {
    vignette: { en: 'Sign above bed warns staff before morning surgery list begins.', ar: 'لافتة فوق السرير تحذر الفريق قبل بدء قائمة جراحة الصباح.' },
    optionRationales: [
      { en: 'Correct — NPO means nothing by mouth, including water sips.', ar: 'صحيح — NPO تعني لا شيء بالفم، بما فيه رشفات الماء.' },
      { en: 'Pureed order would allow food, contradicting fasting instruction completely.', ar: 'أمر المهروس يسمح بالطعام، مناقضاً تعليمات الصيام كلياً تماماً.' },
      { en: 'That expansion reverses meaning and could endanger anaesthesia safety.', ar: 'ذلك التوسع يعكس المعنى وقد يعرض سلامة التخدير للخطر.' },
      { en: 'Pain observation is unrelated to this fasting abbreviation meaning.', ar: 'ملاحظة الألم لا علاقة لها بمعنى اختصار الصيام هذا.' },
    ],
  },
  'q-L07-006-04': {
    vignette: { en: 'Meal trolley arrives with several similar trays for neighbouring beds.', ar: 'عربة الوجبات تصل بصوانٍ متشابهة عدة لأسرّة متجاورة في الجناح.' },
    optionRationales: [
      { en: 'Weather has no bearing on safe tray delivery checks.', ar: 'الطقس لا علاقة له بفحوص تسليم الصينية الآمن إطلاقاً.' },
      { en: 'Correct — verify diet order and patient identity before serving.', ar: 'صحيح — تحقق من أمر الحمية وهوية المريض قبل التقديم.' },
      { en: 'Tray colour is not reliable substitute for identity verification.', ar: 'لون الصينية ليس بديلاً موثوقاً للتحقق من هوية المريض.' },
      { en: 'Visitor list does not confirm right patient or diet.', ar: 'قائمة الزوار لا تؤكد المريض الصحيح أو الحمية الصحيحة.' },
    ],
  },
  'q-L07-006-05': {
    vignette: { en: 'Prawns appear on tray of patient with shellfish allergy recorded.', ar: 'جمبري يظهر على صينية مريض لديه حساسية محار مسجلة.' },
    optionRationales: [
      { en: 'Even small allergen amount can trigger severe allergic reaction.', ar: 'حتى كمية مسببة صغيرة قد تطلق تفاعل حساسية شديداً خطيراً.' },
      { en: 'Picking out leaves allergen traces and cross-contact throughout meal.', ar: 'إزالتها تترك آثار مسبب حساسية وتلوثاً متقاطعاً في الوجبة.' },
      { en: 'Correct — remove tray, replace safely and report the error.', ar: 'صحيح — أزل الصينية واستبدلها بأمان وأبلغ عن الخطأ فوراً.' },
      { en: 'Serving later preserves same dangerous allergen exposure risk unchanged.', ar: 'التقديم لاحقاً يبقي خطر التعرض لمسبب الحساسية نفسه دون تغيير.' },
    ],
  },
  'q-L07-006-06': {
    vignette: { en: 'Weak patient is helped into chair before lunch tray arrives.', ar: 'مريض ضعيف يُساعد إلى كرسي قبل وصول صينية الغداء.' },
    optionRationales: [
      { en: 'Flat lying lets food pool toward airway, raising aspiration.', ar: 'الاستلقاء المسطح يترك الطعام يتجمع نحو مجرى الهواء رافعاً الشفط.' },
      { en: 'Head-down side lying worsens swallowing control and reflux risk.', ar: 'الاستلقاء الجانبي برأس منخفض يفاقم تحكم البلع وخطر الارتجاع.' },
      { en: 'Slight recline is insufficient for safest swallowing mechanics generally.', ar: 'الإمالة الخفيفة غير كافية لآليات بلع أكثر أماناً عموماً.' },
      { en: 'Correct — upright sitting uses gravity and protects airway best.', ar: 'صحيح — الجلوس المنتصب يستخدم الجاذبية ويحمي مجرى الهواء أفضل.' },
    ],
  },
  'q-L07-006-07': {
    vignette: { en: 'Bowel sounds return gradually after abdominal surgery recovery period.', ar: 'أصوات الأمعاء تعود تدريجياً بعد فترة تعافي جراحة البطن.' },
    optionRationales: [
      { en: 'Correct — advance clear to full liquids, soft, then regular.', ar: 'صحيح — تقدم من صافية لكاملة ثم لينة ثم عادية.' },
      { en: 'Starting regular then regressing reverses safe tolerance testing sequence.', ar: 'بدء العادي ثم التراجع يعكس تسلسل اختبار التحمل الآمن.' },
      { en: 'Ending fasting after puree makes no progression sense clinically.', ar: 'إنهاء بصيام بعد المهروس لا معنى تقدمياً له سريرياً.' },
      { en: 'Immediate solids overwhelm recovering bowel and provoke vomiting distension.', ar: 'مواد صلبة فورية ترهق أمعاء متعافية وتثير قيئاً وانتفاخاً.' },
    ],
  },
  'q-L07-006-08': {
    vignette: { en: 'Patient quietly pushes away food forbidden by his faith.', ar: 'مريض يدفع بهدوء طعاماً تحرمه عقيدته الدينية بعيداً عنه.' },
    optionRationales: [
      { en: 'Insisting violates beliefs and destroys trust in care team.', ar: 'الإصرار ينتهك المعتقدات ويدمر ثقة المريض بفريق الرعاية.' },
      { en: 'Correct — dietitian adapts prescription into culturally acceptable nourishing alternative.', ar: 'صحيح — أخصائي التغذية يكيف الوصفة لبديل مغذٍ مقبول ثقافياً.' },
      { en: 'Documenting without action leaves patient unfed and needs unmet.', ar: 'توثيق دون إجراء يترك المريض دون طعام واحتياجاته دون تلبية.' },
      { en: 'Removing all meals punishes belief and causes nutritional harm.', ar: 'إزالة كل الوجبات تعاقب المعتقد وتسبب ضرراً غذائياً واضحاً.' },
    ],
  },
  'q-L07-006-09': {
    vignette: { en: 'Dietitian reviews charts to see whether intake is improving.', ar: 'أخصائية التغذية تراجع السجلات لترى إن كان التناول يتحسن.' },
    optionRationales: [
      { en: 'Delivery punctuality says nothing about how much was eaten.', ar: 'دقة التسليم لا تقول شيئاً عن كمية ما أُكل فعلاً.' },
      { en: 'Wake time is irrelevant to nutritional intake monitoring quality.', ar: 'وقت الاستيقاظ لا علاقة له بجودة مراقبة التناول الغذائي.' },
      { en: 'Correct — percentage eaten shows actual intake and triggers escalation.', ar: 'صحيح — نسبة ما أُكل تظهر التناول الفعلي وتطلق التصعيد.' },
      { en: 'Visitor identity contributes nothing to assessing dietary consumption levels.', ar: 'هوية الزائر لا تساهم بشيء في تقييم مستويات استهلاك الغذاء.' },
    ],
  },
  'q-L07-006-10': {
    vignette: { en: 'Coughing erupts as thin water reaches a pureed-diet patient.', ar: 'سعال ينفجر بينما يصل ماء رقيق لمريض حمية مهروسة.' },
    optionRationales: [
      { en: 'Testing another drink continues aspiration risk before assessment happens.', ar: 'اختبار مشروب آخر يواصل خطر الشفط قبل حدوث التقييم.' },
      { en: 'Faster drinking overwhelms impaired swallow and increases airway entry.', ar: 'شرب أسرع يرهق بلعاً ضعيفاً ويزيد دخول مجرى الهواء.' },
      { en: 'More water repeats the exact stimulus causing coughing episode.', ar: 'ماء أكثر يكرر المنبه نفسه المسبب لنوبة السعال الحالية.' },
      { en: 'Correct — stop oral fluids and request swallowing assessment urgently.', ar: 'صحيح — أوقف سوائل الفم واطلب تقييم بلع عاجلاً فوراً.' },
    ],
  },
  'q-L07-006-11': {
    vignette: { en: 'Discharge teaching ends and nurse checks understanding before patient leaves.', ar: 'تعليم الخروج ينتهي والممرضة تتحقق من الفهم قبل مغادرة المريض.' },
    optionRationales: [
      { en: 'Correct — explaining limits and choosing suitable menu items demonstrates learning.', ar: 'صحيح — شرح الحدود واختيار عناصر قائمة مناسبة يظهر التعلم.' },
      { en: 'Nodding may signal politeness, not actual comprehension or ability.', ar: 'الإيماء قد يشير لأدب، لا فهم فعلي أو قدرة.' },
      { en: 'Taking leaflet proves possession, not understanding its dietary content.', ar: 'أخذ النشرة يثبت الامتلاك، لا فهم محتواها الغذائي أبداً.' },
      { en: 'Wanting leave suggests disengagement, not successful diet teaching outcome.', ar: 'رغبة المغادرة توحي بانفصال، لا نتيجة تعليم حمية ناجحة.' },
    ],
  },
  'q-L07-006-12': {
    vignette: { en: 'Tray label disagrees with high-risk diet order on chart.', ar: 'ملصق الصينية يختلف عن أمر حمية عالي الخطر بالملف.' },
    optionRationales: [
      { en: 'Serving shifts dangerous discrepancy onto patient to manage alone.', ar: 'التقديم ينقل اختلافاً خطيراً للمريض ليديره وحده دون دعم.' },
      { en: 'Correct — hold tray, verify order with second check, correct.', ar: 'صحيح — احجز الصينية وتحقق من الأمر بفحص ثانٍ وصحح.' },
      { en: 'Kitchen can err; nurse remains accountable before serving meal.', ar: 'المطبخ قد يخطئ؛ الممرضة تبقى مسؤولة قبل تقديم الوجبة.' },
      { en: 'Nurse cannot independently rewrite prescribed therapeutic diet order herself.', ar: 'الممرضة لا تستطيع إعادة كتابة أمر حمية علاجية بنفسها.' },
    ],
  },
  // quiz-NV-L07-007 — Diabetic Diet: Carbohydrate Counting and Glycaemic Control
  'q-L07-007-01': {
    vignette: { en: 'Lunch choices line up for a patient learning glucose control.', ar: 'خيارات غداء تصطف لمريض يتعلم ضبط سكر الدم اليومي.' },
    optionRationales: [
      { en: 'White bread digests quickly and raises glucose relatively fast.', ar: 'الخبز الأبيض يهضم بسرعة ويرفع السكر بسرعة نسبية واضحة.' },
      { en: 'Juice sugars absorb rapidly without fibre slowing glucose rise.', ar: 'سكريات العصير تمتص بسرعة دون ألياف تبطئ ارتفاع السكر.' },
      { en: 'Sweets deliver concentrated sugar with rapid glycaemic effect expected.', ar: 'الحلويات تقدم سكراً مركزاً بتأثير سكري سريع متوقع جداً.' },
      { en: 'Correct — lentils fibre and protein blunt post-meal glucose rise.', ar: 'صحيح — ألياف العدس وبروتينه يخففان ارتفاع سكر بعد الوجبة.' },
    ],
  },
  'q-L07-007-02': {
    vignette: { en: 'Educator uses exchange cards to simplify carbohydrate counting practice.', ar: 'مثقفة تستخدم بطاقات بدائل لتبسيط ممارسة حساب الكربوهيدرات اليومية.' },
    optionRationales: [
      { en: 'Correct — one exchange is roughly that standard carbohydrate amount.', ar: 'صحيح — بديل واحد يقارب كمية الكربوهيدرات القياسية تلك تقريباً.' },
      { en: 'That tiny amount is far below a practical exchange.', ar: 'تلك الكمية الضئيلة أقل بكثير من بديل عملي مفيد.' },
      { en: 'That amount represents several exchanges combined, not one exchange.', ar: 'تلك الكمية تمثل بدائل عدة مجمعة، لا بديلاً واحداً.' },
      { en: 'That huge amount would badly distort meal insulin planning.', ar: 'تلك الكمية الضخمة تشوه تخطيط إنسولين الوجبة بشدة كبيرة.' },
    ],
  },
  'q-L07-007-03': {
    vignette: { en: 'Thirsty patient chooses a drink from the ward trolley options.', ar: 'مريض عطشان يختار مشروباً من خيارات عربة الجناح المتاحة.' },
    optionRationales: [
      { en: 'Regular soda loads sugar and spikes glucose unnecessarily fast.', ar: 'صودا عادية تحمل سكراً وترفع الجلوكوز بسرعة دون داعٍ.' },
      { en: 'Correct — water hydrates without any carbohydrate or glucose rise.', ar: 'صحيح — الماء يرطب دون أي كربوهيدرات أو ارتفاع سكر.' },
      { en: 'Sweetened juice behaves like sugary drink despite fruit origin.', ar: 'عصير محلى يتصرف كمشروب سكري رغم أصله من الفاكهة.' },
      { en: 'Sweet tea adds sugar that counts toward glucose load.', ar: 'شاي محلى يضيف سكراً يحسب ضمن حمل الجلوكوز الكلي.' },
    ],
  },
  'q-L07-007-04': {
    vignette: { en: 'Two patients with diabetes have very different medicines and cultures.', ar: 'مريضان بالسكري لديهما أدوية وثقافات مختلفة جداً عن بعضهما.' },
    optionRationales: [
      { en: 'Identical plans ignore medicines, weight, culture and personal preferences.', ar: 'خطط متطابقة تتجاهل الأدوية والوزن والثقافة والتفضيلات الشخصية للمريض.' },
      { en: 'Removing all carbohydrate is unsafe and nutritionally unbalanced approach.', ar: 'إزالة كل الكربوهيدرات غير آمنة ونهج غير متوازن غذائياً.' },
      { en: 'Correct — plan is individualised to glucose, medicines and lifestyle.', ar: 'صحيح — الخطة فردية حسب السكر والأدوية ونمط الحياة.' },
      { en: 'Weather does not determine carbohydrate needs or glucose targets.', ar: 'الطقس لا يحدد احتياجات الكربوهيدرات أو أهداف سكر الدم.' },
    ],
  },
  'q-L07-007-05': {
    vignette: { en: 'Lunch tray returns untouched while mealtime insulin is due.', ar: 'صينية غداء تعود دون لمس بينما إنسولين الوجبة مستحق.' },
    optionRationales: [
      { en: 'Full mealtime dose without food invites dangerous hypoglycaemia episode.', ar: 'جرعة وجبة كاملة دون طعام تدعو نوبة هبوط سكر خطيرة.' },
      { en: 'Doubling later compounds risk and was never prescribed order.', ar: 'مضاعفة لاحقاً تضاعف الخطر ولم تكن أمراً موصوفاً أبداً.' },
      { en: 'Stopping all insulin risks severe hyperglycaemia and ketone formation.', ar: 'إيقاف كل الإنسولين يعرض لفرط سكر شديد وتكون كيتونات.' },
      { en: 'Correct — notify provider before giving mealtime insulin without lunch.', ar: 'صحيح — أبلغ الطبيب قبل إعطاء إنسولين وجبة دون غداء.' },
    ],
  },
  'q-L07-007-06': {
    vignette: { en: 'Shaky sweaty patient can swallow safely and glucose reads low.', ar: 'مريض مرتجف متعرق يستطيع البلع بأمان وسكره منخفض.' },
    optionRationales: [
      { en: 'Correct — fast carbohydrate then recheck follows standard hypoglycaemia rule.', ar: 'صحيح — كربوهيدرات سريعة ثم إعادة فحص تتبع قاعدة الهبوط.' },
      { en: 'Insulin would drive glucose even lower and worsen danger.', ar: 'الإنسولين يخفض السكر أكثر ويفاقم الخطر على المريض.' },
      { en: 'Large meal digests too slowly for immediate glucose correction.', ar: 'وجبة كبيرة تهضم ببطء شديد لتصحيح سكر فوري مطلوب.' },
      { en: 'Observing untreated hypoglycaemia risks seizures and loss of consciousness.', ar: 'مراقبة هبوط دون علاج تعرض لنوبات وفقدان وعي خطير.' },
    ],
  },
  'q-L07-007-07': {
    vignette: { en: 'Patient reads a food label during carbohydrate counting lesson.', ar: 'مريض يقرأ ملصق طعام أثناء درس حساب الكربوهيدرات الغذائية.' },
    optionRationales: [
      { en: 'That counts only a third of labelled carbohydrate amount.', ar: 'ذلك يحسب ثلث كمية الكربوهيدرات الملصقة فقط لا أكثر.' },
      { en: 'Correct — labelled amount divides into three standard exchanges exactly.', ar: 'صحيح — الكمية الملصقة تنقسم لثلاثة بدائل قياسية بالضبط تماماً.' },
      { en: 'That misses one whole exchange in the serving total.', ar: 'ذلك يفوت بديلاً كاملاً واحداً في مجموع الحصة الغذائية.' },
      { en: 'That adds an exchange beyond what label actually states.', ar: 'ذلك يضيف بديلاً فوق ما يذكره الملصق فعلياً بدقة.' },
    ],
  },
  'q-L07-007-08': {
    vignette: { en: 'Evening drinks precede a night-time low for insulin-treated patient.', ar: 'مشروبات مسائية تسبق هبوطاً ليلياً لمريض يعالج بالإنسولين يومياً.' },
    optionRationales: [
      { en: 'Potassium rise is not characteristic delayed alcohol effect here.', ar: 'ارتفاع البوتاسيوم ليس تأثير كحول متأخراً مميزاً هنا إطلاقاً.' },
      { en: 'Blood pressure may change, but delayed glucose fall dominates.', ar: 'ضغط الدم قد يتغير، لكن هبوط السكر المتأخر يهيمن.' },
      { en: 'Correct — alcohol suppresses liver glucose release causing delayed hypoglycaemia.', ar: 'صحيح — الكحول يثبط إطلاق الكبد للسكر مسبباً هبوطاً متأخراً.' },
      { en: 'Constipation alone misses serious overnight glucose risk from alcohol.', ar: 'إمساك وحده يفوت خطر سكر ليلي خطير من الكحول.' },
    ],
  },
  'q-L07-007-09': {
    vignette: { en: 'Breakfast menu offers sweet and fibre-rich choices side by side.', ar: 'قائمة إفطار تعرض خيارات حلوة وغنية بالألياف جنباً لجنب.' },
    optionRationales: [
      { en: 'Sweet pastry gives refined carbohydrate with little fibre slowing.', ar: 'معجنات حلوة تعطي كربوهيدرات مكررة بألياف قليلة تبطئ الامتصاص.' },
      { en: 'Sugary cereal spikes glucose quickly despite fortified vitamin claims.', ar: 'حبوب سكرية ترفع السكر بسرعة رغم ادعاءات فيتامينات مدعمة.' },
      { en: 'White toast and jam combine fast starch with sugar.', ar: 'توست أبيض ومربى يجمعان نشا سريعاً مع سكر مضاف.' },
      { en: 'Correct — oats fibre plus nuts slow glucose rise effectively.', ar: 'صحيح — ألياف الشوفان مع مكسرات تبطئ ارتفاع السكر بفعالية.' },
    ],
  },
  'q-L07-007-10': {
    vignette: { en: 'Patient proudly avoids sweets but eats large rice portions daily.', ar: 'مريض يتجنب الحلويات بفخر لكن يأكل حصص أرز كبيرة.' },
    optionRationales: [
      { en: 'Correct — all carbohydrates become glucose, so portions types matter.', ar: 'صحيح — كل الكربوهيدرات تصبح جلوكوزاً، فالحصص والأنواع مهمة.' },
      { en: 'Agreeing reinforces misconception that starch is glucose-free food entirely.', ar: 'الموافقة تعزز مفهوماً خاطئاً أن النشا خالٍ من السكر.' },
      { en: 'Starches digest into glucose and definitely affect blood levels.', ar: 'النشويات تهضم لجلوكوز وتؤثر بالتأكيد على مستويات الدم.' },
      { en: 'Fruit contains natural sugars that raise glucose, portion matters.', ar: 'الفاكهة تحوي سكريات طبيعية ترفع الجلوكوز، الحصة مهمة جداً.' },
    ],
  },
  'q-L07-007-11': {
    vignette: { en: 'Vomiting patient cannot eat and family asks about insulin.', ar: 'مريض يتقيأ لا يستطيع الأكل والعائلة تسأل عن الإنسولين.' },
    optionRationales: [
      { en: 'Complete omission risks ketoacidosis, especially without medical guidance given.', ar: 'حذف كامل يعرض لحماض كيتوني، خاصة دون إرشاد طبي.' },
      { en: 'Correct — contact provider; never omit insulin without an order.', ar: 'صحيح — اتصل بالطبيب؛ لا تحذف إنسوليناً دون أمر أبداً.' },
      { en: 'Doubling during vomiting invites severe hypoglycaemia and electrolyte disturbance.', ar: 'مضاعفة أثناء قيء تدعو هبوط سكر شديداً واضطراب أملاح.' },
      { en: 'Bedtime-only change is arbitrary and may miss basal needs.', ar: 'تغيير وقت نوم فقط اعتباطي وقد يفوت احتياجات أساسية.' },
    ],
  },
  'q-L07-007-12': {
    vignette: { en: 'Sick-day plan is reviewed before winter infections arrive home.', ar: 'خطة أيام مرض تراجع قبل وصول عدوى الشتاء للمنزل.' },
    optionRationales: [
      { en: 'Stopping insulin when ill can precipitate dangerous ketone buildup.', ar: 'إيقاف إنسولين عند مرض قد يعجل تراكم كيتونات خطيراً.' },
      { en: 'Avoiding water worsens dehydration during fever and vomiting illness.', ar: 'تجنب الماء يفاقم جفافاً أثناء حمى وقيء المرض.' },
      { en: 'Correct — continue insulin, hydrate and monitor glucose more often.', ar: 'صحيح — واصل إنسوليناً وترطيباً وراقب السكر بوتيرة أكبر.' },
      { en: 'Weekly checks miss rapid sick-day glucose swings needing action.', ar: 'فحوص أسبوعية تفوت تقلبات سكر أيام مرض سريعة تحتاج إجراءً.' },
    ],
  },
  // quiz-NV-L07-008 — Low-Sodium Diet for Cardiac and Renal Patients
  'q-L07-008-01': {
    vignette: { en: 'Pantry shelves hold fresh produce beside tinned ready meals.', ar: 'أرفف مخزن تحمل خضاراً طازجة بجانب وجبات معلبة جاهزة.' },
    optionRationales: [
      { en: 'Correct — canned soup is heavily salted during manufacturing preservation.', ar: 'صحيح — حساء معلب مملح بشدة أثناء تصنيع وحفظ غذائي.' },
      { en: 'Fresh apple contains naturally very little sodium per serving.', ar: 'تفاحة طازجة تحوي صوديوماً قليلاً جداً طبيعياً في الحصة.' },
      { en: 'Plain unsalted rice is naturally low in sodium content.', ar: 'أرز عادي دون ملح منخفض الصوديوم طبيعياً في محتواه.' },
      { en: 'Fresh cucumber is mostly water with minimal sodium present.', ar: 'خيار طازج معظمه ماء مع صوديوم ضئيل جداً موجود.' },
    ],
  },
  'q-L07-008-02': {
    vignette: { en: 'Health talk asks audience about recommended daily salt ceiling.', ar: 'محاضرة صحية تسأل جمهوراً عن سقف ملح يومي موصى.' },
    optionRationales: [
      { en: 'That amount triples recommended ceiling and raises blood pressure.', ar: 'تلك الكمية تضاعف سقفاً موصى ثلاثاً وترفع ضغط الدم.' },
      { en: 'Correct — adults should stay below this daily salt amount.', ar: 'صحيح — يجب بقاء بالغين تحت كمية ملح يومية هذه.' },
      { en: 'That enormous amount far exceeds any healthy intake guidance.', ar: 'تلك كمية ضخمة تتجاوز بكثير أي إرشاد تناول صحي.' },
      { en: 'That amount is dangerously excessive for heart and kidneys.', ar: 'تلك كمية مفرطة بخطورة على قلب وكليتي إنسان بالغ.' },
    ],
  },
  'q-L07-008-03': {
    vignette: { en: 'Breathless heart failure patient reduces salty processed foods daily.', ar: 'مريض فشل قلب ضيق نفس يقلل أطعمة مالحة مصنعة.' },
    optionRationales: [
      { en: 'Potassium handling is separate issue from sodium restriction benefit.', ar: 'تعامل بوتاسيوم قضية منفصلة عن فائدة تقييد صوديوم غذائي.' },
      { en: 'Appetite stimulation is not mechanism helping failing heart function.', ar: 'تحفيز شهية ليس آلية تساعد وظيفة قلب فاشل ضعيف.' },
      { en: 'Correct — less sodium means less retained water and workload.', ar: 'صحيح — صوديوم أقل يعني ماء محتجزاً وعبء عمل أقل.' },
      { en: 'Body temperature is unrelated to dietary sodium restriction effects.', ar: 'حرارة جسم لا علاقة لها بتأثيرات تقييد صوديوم غذائي.' },
    ],
  },
  'q-L07-008-04': {
    vignette: { en: 'Bland meals discourage patient from continuing low-sodium diet plan.', ar: 'وجبات بلا نكهة تثبط مريضاً عن مواصلة خطة قليلة صوديوم.' },
    optionRationales: [
      { en: 'Soy sauce is concentrated sodium despite small serving volume.', ar: 'صلصة صويا صوديوم مركز رغم حجم حصة صغير جداً.' },
      { en: 'Stock cubes are largely salt pressed into convenient form.', ar: 'مكعبات مرق ملح غالباً مضغوط في شكل مريح الاستخدام.' },
      { en: 'Pickle juice is brine, essentially salty water for flavouring.', ar: 'عصير مخلل محلول ملحي، أساساً ماء مالح للتنكيه الغذائي.' },
      { en: 'Correct — herbs and lemon restore flavour without adding sodium.', ar: 'صحيح — أعشاب وليمون يعيدان نكهة دون إضافة صوديوم غذائي.' },
    ],
  },
  'q-L07-008-05': {
    vignette: { en: 'Kidney patient proudly shows salt substitute bought at supermarket.', ar: 'مريض كلى يظهر بفخر بديل ملح اشتراه من سوبرماركت.' },
    optionRationales: [
      { en: 'Correct — check provider because substitute contains potassium chloride instead.', ar: 'صحيح — استشر طبيباً لأن بديلاً يحوي كلوريد بوتاسيوم بدلاً.' },
      { en: 'Replacing all salt loads potassium failing kidneys cannot excrete.', ar: 'استبدال كل ملح يحمل بوتاسيوماً لا تفرزه كلى فاشلة.' },
      { en: 'Risk is real: hyperkalaemia can disturb heart rhythm dangerously.', ar: 'خطر حقيقي: فرط بوتاسيوم قد يضطرب نظم قلب بخطورة.' },
      { en: 'Large amounts magnify potassium danger in chronic kidney disease.', ar: 'كميات كبيرة تضخم خطر بوتاسيوم في مرض كلى مزمن.' },
    ],
  },
  'q-L07-008-06': {
    vignette: { en: 'Home scales jump overnight and shoes feel tighter today.', ar: 'ميزان منزل يقفز ليلاً وأحذية تبدو أضيق اليوم بوضوح.' },
    optionRationales: [
      { en: 'Tiny loss is within normal daily fluctuation, not alarm.', ar: 'فقدان ضئيل ضمن تقلب يومي طبيعي، ليس إنذار خطر.' },
      { en: 'Correct — rapid daily gain signals fluid retention needing report.', ar: 'صحيح — زيادة يومية سريعة تشير لاحتباس سوائل يحتاج إبلاغاً.' },
      { en: 'Tiny gain is measurement noise, not decompensation warning sign.', ar: 'زيادة ضئيلة ضوضاء قياس، ليست علامة تحذير تدهور قلب.' },
      { en: 'No change reassures; reporting threshold concerns rapid upward movement.', ar: 'لا تغير يطمئن؛ حد إبلاغ يخص حركة صاعدة سريعة.' },
    ],
  },
  'q-L07-008-07': {
    vignette: { en: 'Cafeteria menu lists processed meats beside fresh grilled options.', ar: 'قائمة كافتيريا تدرج لحوماً مصنعة بجانب خيارات مشوية طازجة.' },
    optionRationales: [
      { en: 'Ham is cured with salt during processing and storage.', ar: 'لحم خنزير مقدد يعالج بملح أثناء تصنيع وتخزين غذائي.' },
      { en: 'Instant noodles seasoning packets concentrate sodium in one serving.', ar: 'أكياس توابل نودلز فورية تركز صوديوماً في حصة واحدة.' },
      { en: 'Correct — fresh grilled chicken and vegetables carry little sodium.', ar: 'صحيح — دجاج مشوي طازج وخضار يحملان صوديوماً قليلاً جداً.' },
      { en: 'Cheese pizza combines salty cheese, sauce and processed toppings.', ar: 'بيتزا جبن تجمع جبناً مالحاً وصلصة وإضافات مصنعة مالحة.' },
    ],
  },
  'q-L07-008-08': {
    vignette: { en: 'Confused patient on diuretic eats almost no salt at all.', ar: 'مريض مشوش على مدر بول يأكل ملحاً شبه معدوم.' },
    optionRationales: [
      { en: 'That term means high sodium, opposite of laboratory picture.', ar: 'ذلك مصطلح يعني صوديوماً عالياً، عكس صورة مخبرية حالية.' },
      { en: 'Potassium disorder is different electrolyte problem from described confusion.', ar: 'اضطراب بوتاسيوم مشكلة أملاح مختلفة عن تشوش موصوف حالياً.' },
      { en: 'Sodium described is low, not dehydration with high sodium.', ar: 'صوديوم موصوف منخفض، لا جفاف مع صوديوم عالٍ مرتفع.' },
      { en: 'Correct — diuretic plus very low intake caused hyponatraemia confusion.', ar: 'صحيح — مدر بول مع تناول منخفض جداً سبب نقص صوديوم.' },
    ],
  },
  'q-L07-008-09': {
    vignette: { en: 'Shopper compares sodium values printed on two food labels.', ar: 'متسوقة تقارن قيم صوديوم مطبوعة على ملصقي طعام مختلفين.' },
    optionRationales: [
      { en: 'Correct — that label value exceeds high-sodium threshold per portion basis.', ar: 'صحيح — قيمة ملصق تلك تتجاوز حد صوديوم عالٍ غذائياً.' },
      { en: 'That value is relatively low compared with high threshold.', ar: 'تلك قيمة منخفضة نسبياً مقارنة بحد صوديوم عالٍ معروف.' },
      { en: 'That value sits well below high-sodium classification cut point.', ar: 'تلك قيمة تقع أقل بكثير من حد تصنيف عالٍ.' },
      { en: 'That trace amount indicates a low-sodium food choice overall.', ar: 'تلك كمية أثرية تشير لخيار طعام منخفض صوديوم عموماً.' },
    ],
  },
  'q-L07-008-10': {
    vignette: { en: 'Discharge nurse asks patient to explain low-sodium plan back.', ar: 'ممرضة خروج تطلب مريضاً شرح خطة صوديوم منخفض مجدداً.' },
    optionRationales: [
      { en: 'Bacon remains loaded sodium even without table salt added.', ar: 'لحم مقدد يبقى محملاً صوديوماً حتى دون ملح مائدة.' },
      { en: 'Correct — checking labels and avoiding canned cured foods works.', ar: 'صحيح — فحص ملصقات وتجنب أطعمة معلبة معالجة ينجح فعلاً.' },
      { en: 'Potassium salt freely risks hyperkalaemia, especially with kidney disease.', ar: 'ملح بوتاسيوم بحرية يعرض فرط بوتاسيوم، خاصة مع مرض كلى.' },
      { en: 'Daily weights detect fluid gain before breathlessness worsens noticeably.', ar: 'أوزان يومية تكشف زيادة سوائل قبل تفاقم ضيق نفس.' },
    ],
  },
  'q-L07-008-11': {
    vignette: { en: 'Ascites returns quickly when restaurant meals replace home cooking.', ar: 'استسقاء يعود بسرعة عندما تحل وجبات مطعم محل طبخ منزل.' },
    optionRationales: [
      { en: 'Cheese adds substantial sodium and worsens fluid retention tendency.', ar: 'جبن يضيف صوديوماً كبيراً ويفاقم ميل احتباس سوائل جسم.' },
      { en: 'Extra water with sodium retention expands ascites volume further.', ar: 'ماء إضافي مع احتباس صوديوم يوسع حجم استسقاء أكثر.' },
      { en: 'Correct — avoid processed meats, report weight or girth increase.', ar: 'صحيح — تجنب لحوماً مصنعة وأبلغ زيادة وزن أو محيط.' },
      { en: 'Stopping weights removes early warning of fluid reaccumulation developing.', ar: 'إيقاف أوزان يزيل إنذاراً مبكراً لتراكم سوائل يتطور تدريجياً.' },
    ],
  },
  'q-L07-008-12': {
    vignette: { en: 'Patient on ACE inhibitor reaches for potassium salt substitute.', ar: 'مريض على مثبط إنزيم يمد يده لبديل ملح بوتاسيوم.' },
    optionRationales: [
      { en: 'Risk is potassium excess, not potassium deficiency developing here.', ar: 'خطر فرط بوتاسيوم، لا نقص بوتاسيوم يتطور هنا إطلاقاً.' },
      { en: 'Glucose fall is unrelated to potassium substitute interaction described.', ar: 'هبوط سكر لا علاقة له بتفاعل بديل بوتاسيوم موصوف.' },
      { en: 'Calcium excess is not main danger of this combination.', ar: 'فرط كالسيوم ليس خطراً رئيسياً لهذا المزيج الدوائي الغذائي.' },
      { en: 'Correct — reduced potassium excretion plus supplement risks dysrhythmia hyperkalaemia.', ar: 'صحيح — إفراز بوتاسيوم منخفض مع مكمل يعرض لفرط واضطراب نظم.' },
    ],
  },
};
