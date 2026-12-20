/**
 * Phase 74 question depth, batch 74 — quiz-NV-L08-035 (Diabetes Mellitus
 * Type 2: Assessment and Management), quiz-NV-L08-038 (Thyroid Disorders:
 * Hypothyroidism and Hyperthyroidism), quiz-NV-L08-039 (Adrenal Disorders:
 * Addison Disease and Cushing Syndrome), quiz-NV-L08-040 (Diabetes
 * Complications: Foot Care and Chronic Complication Prevention),
 * quiz-NV-L08-041 (Pituitary Disorders: Assessment and Nursing Care) and
 * quiz-NV-L08-043 (Clinical Integration and Case Synthesis in Adult
 * Cardiopulmonary Health).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH74_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L08-035 — Diabetes Mellitus Type 2: Assessment and Management
  'q-L08-035-01': { vignette: { en: 'A newly diagnosed man asks which tablet usually comes first.', ar: 'رجل شُخّص حديثاً يسأل أي قرص يأتي أولاً عادة.' }, optionRationales: [
    { en: 'Insulin is reserved for later failure or specific indications, not routine first step.', ar: 'الإنسولين يُحفظ لفشل لاحق أو دواعٍ محددة، لا خطوة أولى روتينية.' },
    { en: 'Aspirin targets platelet clotting risk, not blood glucose control at all.', ar: 'الأسبرين يستهدف خطر تخثر الصفائح، لا ضبط سكر الدم إطلاقاً.' },
    { en: 'Warfarin prevents harmful clots and has no glucose-lowering action whatsoever.', ar: 'الوارفارين يمنع جلطات ضارة وليس له أي فعل خافض للسكر.' },
    { en: 'Correct — metformin reduces liver glucose output and improves insulin sensitivity first-line.', ar: 'صحيح — الميتفورمين يقلل إنتاج الكبد للجلوكوز ويحسن حساسية الإنسولين كخط أول.' } ] },
  'q-L08-035-02': { vignette: { en: 'A clinic nurse builds a weekly activity plan with a patient.', ar: 'ممرضة عيادة تبني خطة نشاط أسبوعية مع مريضة.' }, optionRationales: [
    { en: 'Correct — regular moderate activity across the week improves insulin sensitivity meaningfully.', ar: 'صحيح — النشاط المعتدل المنتظم عبر الأسبوع يحسن حساسية الإنسولين بشكل ملموس.' },
    { en: 'A few minutes monthly is far too little to change insulin resistance.', ar: 'دقائق قليلة شهرياً أقل بكثير من أن تغير مقاومة الإنسولين.' },
    { en: 'Bed rest worsens insulin resistance, muscle loss and cardiovascular risk further.', ar: 'راحة السرير تفاقم مقاومة الإنسولين وفقد العضلات وخطر القلب أكثر.' },
    { en: 'Weekend-only bursts miss the steady benefit of activity spread through week.', ar: 'دفعات نهاية الأسبوع فقط تفوت فائدة النشاط الموزع بثبات عبر الأسبوع.' } ] },
  'q-L08-035-03': { vignette: { en: 'Results review shows glucose readings swinging day by day widely.', ar: 'مراجعة النتائج تظهر قراءات سكر تتأرجح يوماً بعد يوم بشدة.' }, optionRationales: [
    { en: 'Random glucose captures one moment only, heavily swayed by recent food.', ar: 'سكر عشوائي يلتقط لحظة واحدة فقط، يتأثر بشدة بطعام حديث.' },
    { en: 'Correct — HbA1c reflects average glucose exposure over preceding months via glycated haemoglobin.', ar: 'صحيح — HbA1c يعكس متوسط تعرض السكر عبر أشهر سابقة بالهيموجلوبين السكري.' },
    { en: 'Ketones signal fat breakdown and possible ketoacidosis, not average glucose control.', ar: 'الكيتونات تشير لتكسر دهون وحماض كيتوني محتمل، لا متوسط ضبط السكر.' },
    { en: 'Urine dipstick is crude and lagging, unsuitable for judging average control.', ar: 'شريط البول بدائي ومتأخر، غير مناسب للحكم على متوسط الضبط.' } ] },
  'q-L08-035-04': { vignette: { en: 'A health talk lists who should be screened for diabetes.', ar: 'محاضرة صحية تسرد من ينبغي فحصهم للسكري.' }, optionRationales: [
    { en: 'Underweight does not drive the insulin resistance typical of type two.', ar: 'نقص الوزن لا يقود مقاومة الإنسولين النموذجية للنوع الثاني.' },
    { en: 'Drinking more fluid does not cause pancreatic or insulin resistance failure.', ar: 'شرب سوائل أكثر لا يسبب فشل بنكرياس أو مقاومة إنسولين.' },
    { en: 'Correct — obesity, especially visceral fat, strongly increases insulin resistance and diabetes risk.', ar: 'صحيح — السمنة، خاصة دهون الأحشاء، تزيد مقاومة الإنسولين وخطر السكري بقوة.' },
    { en: 'Regular exercise protects against diabetes by improving muscle glucose uptake.', ar: 'التمرين المنتظم يحمي من السكري بتحسين امتصاص العضلات للجلوكوز.' } ] },
  'q-L08-035-05': { vignette: { en: 'An older driver worries about lows while taking diabetes tablets.', ar: 'سائق مسن يقلق من هبوط السكر أثناء تناول أقراص السكري.' }, optionRationales: [
    { en: 'Metformin alone rarely causes hypoglycaemia because it does not force insulin release.', ar: 'الميتفورمين وحده نادراً يسبب هبوطاً لأنه لا يجبر إفراز الإنسولين.' },
    { en: 'SGLT2 inhibitors lower glucose via urine, with low intrinsic hypoglycaemia risk.', ar: 'مثبطات SGLT2 تخفض السكر عبر البول، بخطر هبوط ذاتي منخفض.' },
    { en: 'GLP-1 agonists act glucose-dependently, so lows alone are uncommon events.', ar: 'مناهضات GLP-1 تعمل معتمدة على السكر، فالهبوط وحده حدث غير شائع.' },
    { en: 'Correct — sulfonylureas push insulin secretion regardless of glucose, causing hypoglycaemia risk.', ar: 'صحيح — السلفونيل يوريا تدفع إفراز الإنسولين بغض النظر عن السكر، مسببة خطر هبوط.' } ] },
  'q-L08-035-06': { vignette: { en: 'A woman starting a new diabetes tablet asks about side effects.', ar: 'امرأة تبدأ قرص سكري جديداً تسأل عن الآثار الجانبية.' }, optionRationales: [
    { en: 'Correct — sugar in urine predisposes to genital infection and euglycaemic ketoacidosis risk.', ar: 'صحيح — السكر في البول يهيئ لعدوى تناسلية وخطر حماض كيتوني بسكر طبيعي.' },
    { en: 'Hearing loss is not a recognised effect of this drug class.', ar: 'فقد السمع ليس أثراً معروفاً لهذه الفئة الدوائية.' },
    { en: 'Persistent cough points elsewhere, classically toward ACE inhibitor therapy instead.', ar: 'السعال المستمر يشير لمكان آخر، كلاسيكياً نحو علاج مثبط ACE بدلاً.' },
    { en: 'Hair loss is not a characteristic adverse effect needing counselling here.', ar: 'تساقط الشعر ليس أثراً جانبياً مميزاً يحتاج إرشاداً هنا.' } ] },
  'q-L08-035-07': { vignette: { en: 'A dehydrated patient is booked for a contrast scan tomorrow.', ar: 'مريض مجفف محجوز لفحص بالصبغة غداً.' }, optionRationales: [
    { en: 'A mild headache alone gives no reason to interrupt metformin therapy.', ar: 'صداع خفيف وحده لا يعطي سبباً لإيقاف علاج الميتفورمين.' },
    { en: 'Correct — acute dehydration or contrast with renal risk raises lactic acidosis danger.', ar: 'صحيح — الجفاف الحاد أو الصبغة مع خطر كلوي يرفع خطر الحماض اللبني.' },
    { en: 'A normal review is precisely when continuing treatment remains appropriate care.', ar: 'مراجعة طبيعية هي بالضبط وقت بقاء استمرار العلاج رعاية مناسبة.' },
    { en: 'Exercise improves glucose handling and never requires holding metformin routinely.', ar: 'التمرين يحسن التعامل مع السكر ولا يتطلب إيقاف الميتفورمين روتينياً أبداً.' } ] },
  'q-L08-035-08': { vignette: { en: 'Eye screening photographs show tiny retinal vessel changes developing slowly.', ar: 'صور فحص العين تظهر تغيرات أوعية شبكية صغيرة تتطور ببطء.' }, optionRationales: [
    { en: 'Myocardial infarction is macrovascular, involving large coronary artery atherosclerosis disease.', ar: 'احتشاء عضلة القلب كبير الأوعية، يشمل تصلب شرايين تاجية كبيرة.' },
    { en: 'Stroke likewise reflects large-vessel disease rather than small-vessel damage pattern.', ar: 'السكتة أيضاً تعكس مرض أوعية كبيرة لا نمط تلف أوعية صغيرة.' },
    { en: 'Correct — retinopathy damages small retinal vessels, a classic microvascular diabetes complication.', ar: 'صحيح — اعتلال الشبكية يتلف أوعية شبكية صغيرة، مضاعفة سكري كلاسيكية صغيرة الأوعية.' },
    { en: 'Peripheral artery disease is large-vessel atherosclerosis in the leg arteries.', ar: 'مرض الشرايين الطرفية تصلب أوعية كبيرة في شرايين الساق.' } ] },
  'q-L08-035-09': { vignette: { en: 'Treatment changed last visit and control is still being adjusted.', ar: 'تغير العلاج الزيارة الماضية والضبط ما زال يُعدَّل.' }, optionRationales: [
    { en: 'Daily testing is pointless because glycated haemoglobin changes only slowly over weeks.', ar: 'فحص يومي بلا جدوى لأن الهيموجلوبين السكري يتغير ببطء عبر أسابيع فقط.' },
    { en: 'Waiting years would leave poor control undetected and complications silently progressing.', ar: 'انتظار سنوات يترك ضبطاً سيئاً غير مكتشف ومضاعفات تتقدم بصمت.' },
    { en: 'Never checking removes the main measure guiding treatment adjustment decisions.', ar: 'عدم الفحص أبداً يزيل المقياس الرئيسي الموجه لقرارات تعديل العلاج.' },
    { en: 'Correct — checking every three months matches red cell lifespan when control changes.', ar: 'صحيح — الفحص كل ثلاثة أشهر يناسب عمر خلايا الدم الحمراء عند تغير الضبط.' } ] },
  'q-L08-035-10': { vignette: { en: 'Vomiting, poor intake and worsening kidney function complicate diabetes care today.', ar: 'قيء وقلة تناول وتدهور وظائف كلى يعقد رعاية السكري اليوم.' }, optionRationales: [
    { en: 'Correct — report promptly and expect metformin held because lactic acidosis risk rises.', ar: 'صحيح — أبلغ فوراً وتوقع إيقاف الميتفورمين لأن خطر الحماض اللبني يرتفع.' },
    { en: 'Continuing through acute renal impairment invites dangerous lactate accumulation in blood.', ar: 'الاستمرار عبر قصور كلوي حاد يدعو لتراكم لاكتات خطير في الدم.' },
    { en: 'Doubling the amount during kidney failure multiplies toxicity risk without benefit.', ar: 'مضاعفة الكمية أثناء فشل كلوي تضاعف خطر السمية دون فائدة.' },
    { en: 'Adding an NSAID further threatens kidneys already struggling during acute illness.', ar: 'إضافة مضاد التهاب غير ستيرويدي يهدد أكثر كلى تعاني أصلاً أثناء مرض حاد.' } ] },
  'q-L08-035-11': { vignette: { en: 'Breathlessness and ankle swelling accompany long-standing type two diabetes here.', ar: 'ضيق نفس وتورم كاحل يرافقان سكري نوع ثانٍ طويل الأمد هنا.' }, optionRationales: [
    { en: 'Sulfonylureas lower glucose but bring hypoglycaemia and weight gain without cardiac benefit.', ar: 'السلفونيل يوريا تخفض السكر لكن تجلب هبوطاً وزيادة وزن دون فائدة قلبية.' },
    { en: 'Correct — SGLT2 inhibitors reduce heart failure admissions beyond their glucose-lowering effect.', ar: 'صحيح — مثبطات SGLT2 تقلل دخول فشل القلب فوق أثرها الخافض للسكر.' },
    { en: 'Pioglitazone causes fluid retention and can worsen heart failure symptoms badly.', ar: 'البيوجليتازون يسبب احتباس سوائل ويمكن أن يفاقم أعراض فشل القلب بشدة.' },
    { en: 'Adding nothing misses proven therapy protecting both heart and kidneys here.', ar: 'عدم إضافة شيء يفوت علاجاً مثبتاً يحمي القلب والكلى معاً هنا.' } ] },
  'q-L08-035-12': { vignette: { en: 'Discharge teaching ends and the nurse checks understanding before leaving.', ar: 'ينتهي تعليم الخروج وتتحقق الممرضة من الفهم قبل المغادرة.' }, optionRationales: [
    { en: 'Daily foot checks show good understanding because neuropathy hides injuries silently.', ar: 'فحص قدم يومي يظهر فهماً جيداً لأن الاعتلال العصبي يخفي إصابات بصمت.' },
    { en: 'Attending eye screening reflects awareness that retinopathy develops without early symptoms.', ar: 'حضور فحص عين يعكس وعياً أن اعتلال الشبكية يتطور دون أعراض مبكرة.' },
    { en: 'Correct — dismissing foot checks reveals poor understanding; numb feet hide wounds dangerously.', ar: 'صحيح — رفض فحص القدم يكشف فهماً ضعيفاً؛ قدم مخدرة تخفي جروحاً بخطورة.' },
    { en: 'Taking medicines regularly is exactly the adherence teaching intends to build.', ar: 'تناول أدوية بانتظام هو بالضبط الالتزام الذي يقصد التعليم بناءه.' } ] },
  // quiz-NV-L08-038 — Thyroid Disorders: Hypothyroidism and Hyperthyroidism
  'q-L08-038-01': { vignette: { en: 'A woman layers blankets indoors while others feel perfectly comfortable.', ar: 'امرأة تضع بطانيات بالداخل بينما آخرون يشعرون براحة تامة.' }, optionRationales: [
    { en: 'Heat intolerance with weight loss signals an overactive thyroid gland instead.', ar: 'عدم تحمل حرارة مع فقد وزن يشير لغدة درقية مفرطة النشاط بدلاً.' },
    { en: 'Tremor reflects excess thyroid hormone stimulating the nervous system excessively.', ar: 'رعشة تعكس هرمون درقي زائد يحفز جهازاً عصبياً بإفراط.' },
    { en: 'Correct — cold intolerance and weight gain follow slowed metabolism in hypothyroidism.', ar: 'صحيح — عدم تحمل برد وزيادة وزن يتبعان بطء أيض في قصور درقي.' },
    { en: 'Diarrhoea fits accelerated gut motility from thyroid hormone excess states.', ar: 'إسهال يناسب تسارع حركة أمعاء من حالات زيادة هرمون درقي.' } ] },
  'q-L08-038-02': { vignette: { en: 'Morning tablets include levothyroxine alongside several supplement bottles nearby.', ar: 'أقراص صباحية تشمل ليفوثيروكسين بجانب عدة عبوات مكملات قريبة.' }, optionRationales: [
    { en: 'A large meal binds and delays absorption, making levels erratic daily.', ar: 'وجبة كبيرة تربط وتؤخر امتصاصاً، جاعلة مستويات متقلبة يومياً.' },
    { en: 'Bedtime after food still exposes the tablet to absorption interference.', ar: 'وقت نوم بعد طعام ما زال يعرض قرصاً لتداخل امتصاص.' },
    { en: 'Calcium supplements bind levothyroxine in gut and cut absorption substantially.', ar: 'مكملات كالسيوم تربط ليفوثيروكسين في أمعاء وتقطع امتصاصاً بشكل كبير.' },
    { en: 'Correct — an empty stomach gives consistent, reliable levothyroxine absorption every morning.', ar: 'صحيح — معدة فارغة تعطي امتصاص ليفوثيروكسين ثابتاً وموثوقاً كل صباح.' } ] },
  'q-L08-038-03': { vignette: { en: 'Bulging eyes and lid lag appear beside a racing pulse.', ar: 'عيون جاحظة وتأخر جفن يظهران بجانب نبض متسارع.' }, optionRationales: [
    { en: 'Correct — Graves antibodies inflame orbital tissue and fat, pushing eyes forward.', ar: 'صحيح — أجسام جريفز المضادة تلتهب نسيج محجر ودهنه، دافعة عيوناً للأمام.' },
    { en: 'Bradycardia belongs to hypothyroidism, opposite of Graves hyperthyroid physiology entirely.', ar: 'بطء قلب ينتمي لقصور درقي، عكس فيزيولوجيا فرط جريفز كلياً.' },
    { en: 'Dry skin is a hypothyroid feature, not autoimmune orbital disease sign.', ar: 'جلد جاف سمة قصور درقي، لا علامة مرض محجر مناعي ذاتي.' },
    { en: 'Hair thickening does not occur; excess hormone more often thins hair.', ar: 'تغلظ شعر لا يحدث؛ هرمون زائد غالباً يرقق شعراً أكثر.' } ] },
  'q-L08-038-04': { vignette: { en: 'Blood results show low thyroxine from a failing thyroid gland.', ar: 'نتائج دم تظهر ثيروكسين منخفضاً من غدة درقية فاشلة.' }, optionRationales: [
    { en: 'Low TSH would suggest pituitary failure rather than primary gland failure.', ar: 'TSH منخفض يقترح فشل نخامية لا فشل غدة أولي.' },
    { en: 'Correct — pituitary raises TSH trying to stimulate the failing thyroid gland.', ar: 'صحيح — نخامية ترفع TSH محاولة تحفيز غدة درقية فاشلة.' },
    { en: 'Normal TSH cannot accompany untreated primary hypothyroidism with low thyroxine.', ar: 'TSH طبيعي لا يمكن مرافقة قصور أولي غير معالج بثيروكسين منخفض.' },
    { en: 'Zero TSH implies suppression from excess hormone, opposite direction entirely.', ar: 'TSH صفري يعني كبتاً من هرمون زائد، اتجاه معاكس كلياً.' } ] },
  'q-L08-038-05': { vignette: { en: 'A sore throat and fever develop during antithyroid drug treatment.', ar: 'التهاب حلق وحمى يتطوران أثناء علاج دوائي مضاد درقي.' }, optionRationales: [
    { en: 'Hyperglycaemia is not the dangerous carbimazole effect patients must report urgently.', ar: 'ارتفاع سكر ليس أثر كاربيمازول خطير يجب إبلاغه عاجلاً.' },
    { en: 'Hypertension does not define carbimazole toxicity needing urgent blood testing.', ar: 'ارتفاع ضغط لا يعرف سمية كاربيمازول محتاجة فحص دم عاجلاً.' },
    { en: 'Correct — agranulocytosis drops neutrophils, so sore throat and fever need urgent reporting.', ar: 'صحيح — ندرة محببات تخفض عدلات، فالتهاب حلق وحمى يحتاجان إبلاغاً عاجلاً.' },
    { en: 'Hearing loss is unrelated to carbimazole marrow suppression risk profile.', ar: 'فقد سمع لا علاقة له بملف خطر كبت نخاع كاربيمازول.' } ] },
  'q-L08-038-06': { vignette: { en: 'Pins and needles circle the lips after thyroid surgery today.', ar: 'وخز وإبر يحيطان شفتين بعد جراحة درقية اليوم.' }, optionRationales: [
    { en: 'Hypokalaemia causes weakness and rhythm changes, not circumoral tingling typically.', ar: 'نقص بوتاسيوم يسبب ضعفاً وتغيرات نظم، لا وخز حول فم نموذجياً.' },
    { en: 'Hypoglycaemia gives sweating, tremor and confusion rather than perioral tingling.', ar: 'هبوط سكر يعطي تعرقاً ورعشة وتشوشاً لا وخز حول فم.' },
    { en: 'Anaemia causes pallor and fatigue, not acute tingling after neck surgery.', ar: 'فقر دم يسبب شحوباً وإرهاقاً، لا وخزاً حاداً بعد جراحة رقبة.' },
    { en: 'Correct — parathyroid injury drops calcium, producing circumoral tingling and tetany risk.', ar: 'صحيح — إصابة جارات درقية تخفض كالسيوم، منتجة وخز حول فم وخطر تشنج.' } ] },
  'q-L08-038-07': { vignette: { en: 'A blood pressure cuff inflates during postoperative calcium assessment checks.', ar: 'كفة ضغط دم تنتفخ أثناء فحوص تقييم كالسيوم بعد عملية.' }, optionRationales: [
    { en: 'Correct — cuff inflation provokes carpal spasm, the Trousseau sign of hypocalcaemia.', ar: 'صحيح — نفخ كفة يستثير تشنج رسغ، علامة تروسو لنقص كالسيوم.' },
    { en: 'Babinski response tests upper motor neuron pathways, not calcium status.', ar: 'استجابة بابينسكي تختبر مسارات عصبون حركي علوي، لا حالة كالسيوم.' },
    { en: 'Kernig sign screens meningeal irritation, unrelated to serum calcium levels.', ar: 'علامة كيرنيغ تفحص تهيج سحايا، لا علاقة لها بمستويات كالسيوم مصل.' },
    { en: 'Romberg testing assesses proprioception and balance, not neuromuscular calcium excitability.', ar: 'فحص رومبرغ يقيم إحساس وضع وتوازناً، لا استثارة عصبية عضلية كالسيومية.' } ] },
  'q-L08-038-08': { vignette: { en: 'Neck dressing checks happen hourly after thyroidectomy this afternoon shift.', ar: 'فحوص ضمادة رقبة تحدث كل ساعة بعد استئصال درقية وردية بعد ظهر.' }, optionRationales: [
    { en: 'A walking frame addresses mobility, not the immediate postoperative airway threat.', ar: 'إطار مشي يعالج حركة، لا تهديد مجرى هواء فوري بعد عملية.' },
    { en: 'Correct — airway and suction equipment must be ready for neck haematoma obstruction.', ar: 'صحيح — معدات مجرى هواء وشفط يجب جاهزيتها لانسداد ورم دموي رقبي.' },
    { en: 'A food tray is irrelevant while swallowing and airway remain unassessed.', ar: 'صينية طعام غير ذات صلة بينما بلع ومجرى هواء غير مقيمين.' },
    { en: 'A glucose meter does not protect against compressive neck swelling emergency.', ar: 'جهاز سكر لا يحمي من طارئ تورم رقبة ضاغط.' } ] },
  'q-L08-038-09': { vignette: { en: 'Eyelids cannot fully close over protruding eyes at night time.', ar: 'جفون لا تستطيع إغلاقاً كاملاً فوق عيون بارزة وقت ليل.' }, optionRationales: [
    { en: 'Bright lights aggravate light sensitivity without protecting exposed corneal surface.', ar: 'أضواء ساطعة تفاقم حساسية ضوء دون حماية سطح قرنية مكشوف.' },
    { en: 'Rubbing eyes risks corneal abrasion on already exposed, dry surface.', ar: 'فرك عيون يخاطر بسحج قرنية على سطح مكشوف جاف أصلاً.' },
    { en: 'Correct — lubricant and eye protection prevent corneal drying, exposure and ulceration.', ar: 'صحيح — مزلق وحماية عين يمنعان جفاف قرنية وتعرضاً وتقرحاً.' },
    { en: 'All-day contact lenses increase infection and dryness risk on exposed corneas.', ar: 'عدسات لاصقة طوال يوم تزيد خطر عدوى وجفاف على قرنيات مكشوفة.' } ] },
  'q-L08-038-10': { vignette: { en: 'Fever, racing heart, agitation and vomiting overwhelm a hyperthyroid patient.', ar: 'حمى وقلب متسارع وهياج وقيء يغلبون مريض فرط درقي.' }, optionRationales: [
    { en: 'Anxiety cannot explain dangerous fever with vomiting and extreme tachycardia together.', ar: 'قلق لا يفسر حمى خطيرة مع قيء وتسارع قلب شديد معاً.' },
    { en: 'Gastritis might vomit, but not this hypermetabolic multisystem storm picture.', ar: 'التهاب معدة قد يقيء، لكن لا صورة عاصفة فرط أيض متعددة أجهزة.' },
    { en: 'Flu alone misses the thyroid-driven cardiovascular collapse risk unfolding here.', ar: 'إنفلونزا وحدها تفوت خطر انهيار قلبي وعائي درقي يتكشف هنا.' },
    { en: 'Correct — thyroid storm is a life-threatening hypermetabolic emergency needing immediate escalation.', ar: 'صحيح — عاصفة درقية طارئ فرط أيض مهدد حياة يحتاج تصعيداً فورياً.' } ] },
  'q-L08-038-11': { vignette: { en: 'Palpitations and weight loss replace earlier hypothyroid fatigue symptoms now.', ar: 'خفقان وفقد وزن يحلان محل أعراض إرهاق قصور درقي سابقة الآن.' }, optionRationales: [
    { en: 'Correct — report possible over-replacement and check TSH before adjusting anything further.', ar: 'صحيح — أبلغ عن تعويض زائد محتمل وافحص TSH قبل تعديل أي شيء آخر.' },
    { en: 'Increasing levothyroxine would intensify palpitations and dangerous cardiac strain further still.', ar: 'زيادة ليفوثيروكسين ستكثف خفقاناً وإجهاد قلب خطير أكثر بعد.' },
    { en: 'Ignoring hyperthyroid symptoms risks arrhythmia, bone loss and cardiac complications.', ar: 'تجاهل أعراض فرط درقي يخاطر باضطراب نظم وفقد عظم ومضاعفات قلبية.' },
    { en: 'Stopping every medicine abruptly creates new risks without prescriber review first.', ar: 'إيقاف كل دواء فجأة يخلق مخاطر جديدة دون مراجعة واصف أولاً.' } ] },
  'q-L08-038-12': { vignette: { en: 'Triage list mixes routine reviews with one cold, drowsy patient.', ar: 'قائمة فرز تخلط مراجعات روتينية بمريض واحد بارد ونعسان.' }, optionRationales: [
    { en: 'Stable treated patients can safely wait behind an unfolding endocrine emergency.', ar: 'مرضى مستقرون معالجون يمكنهم انتظار بأمان خلف طارئ غدد يتكشف.' },
    { en: 'Correct — hypothermia with drowsiness suggests myxoedema coma, a life-threatening hypothyroid emergency.', ar: 'صحيح — انخفاض حرارة مع نعاس يقترح غيبوبة وذمة مخاطية، طارئ قصور مهدد حياة.' },
    { en: 'Mild fatigue alone lacks the danger signs demanding immediate assessment now.', ar: 'إرهاق خفيف وحده يفتقر علامات خطر مطالبة بتقييم فوري الآن.' },
    { en: 'Routine review by definition waits while emergencies take priority first always.', ar: 'مراجعة روتينية بالتعريف تنتظر بينما طوارئ تأخذ أولوية أولاً دائماً.' } ] },
  // quiz-NV-L08-039 — Adrenal Disorders: Addison Disease and Cushing Syndrome
  'q-L08-039-01': { vignette: { en: 'Darkened skin creases accompany dizziness on standing this morning clinic.', ar: 'ثنيات جلد داكنة ترافق دوخة عند وقوف عيادة هذا الصباح.' }, optionRationales: [
    { en: 'Moon face reflects cortisol excess, opposite of adrenal insufficiency physiology.', ar: 'وجه قمري يعكس زيادة كورتيزول، عكس فيزيولوجيا قصور كظري.' },
    { en: 'Hypertension fits mineralocorticoid excess, while Addison loses aldosterone and pressure.', ar: 'ارتفاع ضغط يناسب زيادة قشراني معدني، بينما أديسون يفقد ألدوستيرون وضغطاً.' },
    { en: 'Weight gain belongs to Cushing syndrome, not cortisol-deficient wasting states.', ar: 'زيادة وزن تنتمي لمتلازمة كوشينغ، لا حالات هزال نقص كورتيزول.' },
    { en: 'Correct — high ACTH darkens skin while aldosterone loss drops blood pressure.', ar: 'صحيح — ACTH مرتفع يسود جلداً بينما فقد ألدوستيرون يخفض ضغط دم.' } ] },
  'q-L08-039-02': { vignette: { en: 'Central weight gain contrasts with thin arms and legs noticeably.', ar: 'زيادة وزن مركزية تتناقض مع ذراعين وساقين نحيلتين بشكل ملحوظ.' }, optionRationales: [
    { en: 'Correct — excess cortisol redistributes fat centrally, rounding face and trunk characteristically.', ar: 'صحيح — كورتيزول زائد يعيد توزيع دهون مركزياً، مدوراً وجهاً وجذعاً مميزاً.' },
    { en: 'Salt craving signals aldosterone deficiency in Addison disease, not cortisol excess.', ar: 'اشتهاء ملح يشير لنقص ألدوستيرون في أديسون، لا زيادة كورتيزول.' },
    { en: 'Hypotension follows adrenal failure, whereas cortisol excess usually raises pressure.', ar: 'انخفاض ضغط يتبع فشلاً كظرياً، بينما زيادة كورتيزول ترفع ضغطاً عادة.' },
    { en: 'Weight loss fits adrenal insufficiency, opposite of Cushing fat redistribution pattern.', ar: 'فقد وزن يناسب قصوراً كظرياً، عكس نمط إعادة توزيع دهون كوشينغ.' } ] },
  'q-L08-039-03': { vignette: { en: 'Long-term steroid tablets for lung disease reshape body fat distribution.', ar: 'أقراص ستيرويد طويلة الأمد لمرض رئة تعيد تشكيل توزيع دهون جسم.' }, optionRationales: [
    { en: 'Pituitary tumours cause Cushing disease, but less often than prescribed steroids.', ar: 'أورام نخامية تسبب مرض كوشينغ، لكن أقل غالباً من ستيرويدات موصوفة.' },
    { en: 'Correct — long-term corticosteroid therapy is the commonest cause of Cushing syndrome overall.', ar: 'صحيح — علاج قشراني سكري طويل الأمد أشيع سبب لمتلازمة كوشينغ عموماً.' },
    { en: 'Adrenal cancer is rare compared with everyday exogenous steroid exposure cases.', ar: 'سرطان كظري نادر مقارنة بحالات تعرض ستيرويد خارجي يومية.' },
    { en: 'Ectopic ACTH secretion happens, yet far less frequently than steroid therapy.', ar: 'إفراز ACTH هاجر يحدث، لكن أقل بكثير تكراراً من علاج ستيرويد.' } ] },
  'q-L08-039-04': { vignette: { en: 'Collapse, vomiting and hypotension strike a patient with Addison disease.', ar: 'انهيار وقيء وانخفاض ضغط يضربون مريضاً بمرض أديسون.' }, optionRationales: [
    { en: 'Insulin treats hyperglycaemia and could worsen crisis hypoglycaemia dangerously further.', ar: 'إنسولين يعالج ارتفاع سكر ويمكن يفاقم هبوط أزمة بخطورة أكثر.' },
    { en: 'Potassium is already retained in Addison disease; giving more endangers heart.', ar: 'بوتاسيوم محتفظ أصلاً في أديسون؛ إعطاء أكثر يعرض قلباً لخطر.' },
    { en: 'Correct — immediate intravenous hydrocortisone replaces missing cortisol and saves life in crisis.', ar: 'صحيح — هيدروكورتيزون وريدي فوري يعوض كورتيزول مفقوداً وينقذ حياة في أزمة.' },
    { en: 'Oral fluids alone cannot be absorbed reliably during vomiting and shock.', ar: 'سوائل فموية وحدها لا تُمتص بموثوقية أثناء قيء وصدمة.' } ] },
  'q-L08-039-05': { vignette: { en: 'Electrolyte results return for a weak, hypotensive Addison patient today.', ar: 'نتائج إلكتروليت تعود لمريض أديسون ضعيف منخفض ضغط اليوم.' }, optionRationales: [
    { en: 'High sodium with low potassium describes aldosterone excess, the reverse pattern.', ar: 'صوديوم مرتفع مع بوتاسيوم منخفض يصف زيادة ألدوستيرون، نمط معكوس.' },
    { en: 'High calcium is not the defining electrolyte signature of Addison disease.', ar: 'كالسيوم مرتفع ليس بصمة إلكتروليت معرفة لمرض أديسون.' },
    { en: 'Isolated low magnesium misses the aldosterone-driven sodium and potassium shifts.', ar: 'مغنيسيوم منخفض معزول يفوت تحولات صوديوم وبوتاسيوم مدفوعة ألدوستيرون.' },
    { en: 'Correct — aldosterone deficiency wastes sodium while potassium is retained in blood.', ar: 'صحيح — نقص ألدوستيرون يهدر صوديوماً بينما يُحتفظ بوتاسيوم في دم.' } ] },
  'q-L08-039-06': { vignette: { en: 'Missed prednisolone doses meet a vomiting illness over the weekend.', ar: 'جرعات بريدنيزولون فائتة تقابل مرض قيء عبر نهاية أسبوع.' }, optionRationales: [
    { en: 'Correct — suppressed adrenals cannot mount stress cortisol, risking adrenal crisis collapse.', ar: 'صحيح — كظريات مكبوتة لا تستطيع رفع كورتيزول إجهاد، مخاطرة بانهيار أزمة كظرية.' },
    { en: 'Hypertensive crisis follows excess pressure, not steroid withdrawal with vomiting illness.', ar: 'أزمة ارتفاع ضغط تتبع ضغطاً زائداً، لا انسحاب ستيرويد مع مرض قيء.' },
    { en: 'Stroke is not the direct danger from missed steroids during illness.', ar: 'سكتة ليست خطراً مباشراً من ستيرويدات فائتة أثناء مرض.' },
    { en: 'Asthma relapse is possible in some, but crisis is the systemic threat.', ar: 'انتكاس ربو ممكن عند بعض، لكن أزمة تهديد جهازي.' } ] },
  'q-L08-039-07': { vignette: { en: 'Thin skin bruises after gentle blood pressure cuff inflation alone.', ar: 'جلد رقيق يتكدم بعد نفخ كفة ضغط دم لطيف وحده.' }, optionRationales: [
    { en: 'Rough scrubbing tears fragile Cushing skin and invites infection through breaks.', ar: 'فرك خشن يمزق جلد كوشينغ هشاً ويدعو عدوى عبر كسور.' },
    { en: 'Correct — gentle handling prevents bruising and tears in thin, fragile skin.', ar: 'صحيح — تعامل لطيف يمنع تكدماً وتمزقات في جلد رقيق هش.' },
    { en: 'Tight dressings shear delicate skin and impair already poor healing capacity.', ar: 'ضمادات ضيقة تقص جلداً رقيقاً وتضعف قدرة شفاء ضعيفة أصلاً.' },
    { en: 'Frequent adhesive tape strips fragile epidermis away on every removal attempt.', ar: 'شريط لاصق متكرر ينزع بشرة هشة عند كل محاولة إزالة.' } ] },
  'q-L08-039-08': { vignette: { en: 'An overnight tablet precedes a morning cortisol blood test appointment.', ar: 'قرص ليلي يسبق موعد فحص كورتيزول دم صباحي.' }, optionRationales: [
    { en: 'Glucose tolerance testing assesses diabetes, not cortisol suppression feedback pathways.', ar: 'فحص تحمل جلوكوز يقيم سكرياً، لا مسارات تغذية راجعة كبت كورتيزول.' },
    { en: 'ACTH stimulation tests adrenal reserve in insufficiency, opposite diagnostic direction.', ar: 'تحفيز ACTH يختبر احتياطي كظري في قصور، اتجاه تشخيصي معاكس.' },
    { en: 'Correct — dexamethasone suppression testing checks whether cortisol fails to switch off.', ar: 'صحيح — فحص كبت ديكساميثازون يتحقق إن فشل كورتيزول في إيقاف.' },
    { en: 'TSH testing evaluates thyroid axis, unrelated to overnight dexamethasone protocols.', ar: 'فحص TSH يقيم محور درقي، لا علاقة له ببروتوكولات ديكساميثازون ليلية.' } ] },
  'q-L08-039-09': { vignette: { en: 'Fever and flu arrive for a patient on hydrocortisone replacement.', ar: 'حمى وإنفلونزا تصلان لمريض على تعويض هيدروكورتيزون.' }, optionRationales: [
    { en: 'Stopping when well removes essential cortisol the body cannot produce itself.', ar: 'إيقاف عند عافية يزيل كورتيزولاً أساسياً لا يستطيع جسم إنتاجه بنفسه.' },
    { en: 'Taking it only when tired leaves gaps that can precipitate crisis.', ar: 'تناوله فقط عند تعب يترك فجوات يمكن تعجل أزمة.' },
    { en: 'Holidays change nothing about daily cortisol replacement need or stress planning.', ar: 'عطلات لا تغير شيئاً عن حاجة تعويض كورتيزول يومي أو تخطيط إجهاد.' },
    { en: 'Correct — febrile illness raises cortisol demand, so replacement is increased as taught.', ar: 'صحيح — مرض حموي يرفع طلب كورتيزول، فيُزاد تعويض كما عُلّم.' } ] },
  'q-L08-039-10': { vignette: { en: 'Vomiting, hypotension and low glucose converge in known Addison disease.', ar: 'قيء وانخفاض ضغط وسكر منخفض يتقاربون في أديسون معروف.' }, optionRationales: [
    { en: 'Correct — intravenous hydrocortisone, fluids and glucose with urgent escalation treat crisis immediately.', ar: 'صحيح — هيدروكورتيزون وسوائل وجلوكوز وريدية مع تصعيد عاجل تعالج أزمة فوراً.' },
    { en: 'An oral snack cannot be relied on while vomiting and hypotensive.', ar: 'وجبة خفيفة فموية لا يُعتمد عليها أثناء قيء وانخفاض ضغط.' },
    { en: 'Waiting allows shock and hypoglycaemia to deepen toward fatal collapse quickly.', ar: 'انتظار يسمح صدمة وهبوط سكر تعمق نحو انهيار قاتل بسرعة.' },
    { en: 'Observation alone abandons a treatable, life-threatening adrenal crisis in progress.', ar: 'ملاحظة وحدها تتخلى عن أزمة كظرية مهددة حياة قابلة علاج جارية.' } ] },
  'q-L08-039-11': { vignette: { en: 'Bone health review follows years of steroid treatment for inflammation.', ar: 'مراجعة صحة عظم تتبع سنوات علاج ستيرويد لالتهاب.' }, optionRationales: [
    { en: 'A single short course rarely thins bone enough for major osteoporosis risk.', ar: 'دورة قصيرة واحدة نادراً ترقق عظماً بما يكفي لخطر هشاشة كبير.' },
    { en: 'Correct — prolonged high-dose prednisolone reduces bone density and raises fracture risk substantially.', ar: 'صحيح — بريدنيزولون جرعة عالية مطول يقلل كثافة عظم ويرفع خطر كسر كبيراً.' },
    { en: 'Brief low-dose inhaled steroid has far smaller systemic bone effect overall.', ar: 'ستيرويد مستنشق جرعة منخفضة قصير له أثر عظم جهازي أصغر بكثير عموماً.' },
    { en: 'Claiming no risk ignores well-established glucocorticoid bone loss over time.', ar: 'ادعاء لا خطر يتجاهل فقد عظم قشراني سكري مثبت جيداً عبر زمن.' } ] },
  'q-L08-039-12': { vignette: { en: 'A patient wants to stop steroids suddenly after feeling better.', ar: 'مريض يريد إيقاف ستيرويدات فجأة بعد شعور بتحسن.' }, optionRationales: [
    { en: 'Weight loss may follow, but it is not the dangerous reason here.', ar: 'فقد وزن قد يتبع، لكنه ليس سبباً خطيراً هنا.' },
    { en: 'Cough is not the feared consequence of abrupt steroid withdrawal syndromes.', ar: 'سعال ليس عاقبة مخوفة لمتلازمات انسحاب ستيرويد مفاجئ.' },
    { en: 'Correct — adrenal suppression means sudden stopping can trigger life-threatening adrenal crisis.', ar: 'صحيح — كبت كظري يعني إيقاف مفاجئ يمكن يشعل أزمة كظرية مهددة حياة.' },
    { en: 'Rash does not capture the systemic collapse risk of sudden cessation.', ar: 'طفح لا يلتقط خطر انهيار جهازي لإيقاف مفاجئ.' } ] },
  // quiz-NV-L08-040 — Diabetes Complications: Foot Care and Chronic Complication Prevention
  'q-L08-040-01': { vignette: { en: 'Numb feet cannot feel a small stone inside the shoe.', ar: 'قدم مخدرة لا تستطيع شعوراً بحجر صغير داخل حذاء.' }, optionRationales: [
    { en: 'Correct — daily inspection catches injuries neuropathy hides before ulcers and infection develop.', ar: 'صحيح — فحص يومي يلتقط إصابات يخفيها اعتلال عصبي قبل تطور قرح وعدوى.' },
    { en: 'Yearly checks leave months for silent wounds to deepen into ulcers.', ar: 'فحوص سنوية تترك أشهراً لجروح صامتة تتعمق لقرح.' },
    { en: 'Monthly inspection still misses early redness that daily checks would catch.', ar: 'فحص شهري ما زال يفوت احمراراً مبكراً تلتقطه فحوص يومية.' },
    { en: 'Never inspecting invites unnoticed trauma, ulceration and possible amputation risk.', ar: 'عدم فحص أبداً يدعو رضحاً غير ملاحظ وتقرحاً وخطر بتر محتمل.' } ] },
  'q-L08-040-02': { vignette: { en: 'Foot washing teaching happens beside a basin at discharge time.', ar: 'تعليم غسل قدم يحدث بجانب حوض وقت خروج.' }, optionRationales: [
    { en: 'Very hot water scalds insensate feet before the patient feels danger.', ar: 'ماء ساخن جداً يحرق قدماً فاقدة إحساس قبل شعور مريض بخطر.' },
    { en: 'Correct — warm water tested by hand or elbow protects numb feet safely.', ar: 'صحيح — ماء دافئ مختبر بيد أو مرفق يحمي قدماً مخدرة بأمان.' },
    { en: 'Ice-cold water harms circulation and skin without any cleansing advantage.', ar: 'ماء مثلج يؤذي دورة وجلداً دون أي ميزة تنظيف.' },
    { en: 'Boiling water guarantees severe burns on feet that cannot sense heat.', ar: 'ماء مغلي يضمن حروقاً شديدة على قدم لا تستطيع إحساس حرارة.' } ] },
  'q-L08-040-03': { vignette: { en: 'New shoes are chosen with a podiatry nurse present today.', ar: 'أحذية جديدة تُختار بحضور ممرضة أقدام اليوم.' }, optionRationales: [
    { en: 'Barefoot walking exposes numb feet to cuts and foreign bodies unnoticed.', ar: 'مشي حافياً يعرض قدماً مخدرة لقطوع وأجسام غريبة غير ملاحظة.' },
    { en: 'Tight shoes create pressure points that ulcerate over bony prominences quickly.', ar: 'أحذية ضيقة تخلق نقاط ضغط تتقرح فوق بروز عظمية بسرعة.' },
    { en: 'Correct — well-fitting shoes with seamless socks minimise friction and pressure injury risk.', ar: 'صحيح — أحذية مناسبة جيداً بجوارب بلا خياطة تقلل احتكاكاً وخطر إصابة ضغط.' },
    { en: 'Open sandals leave toes unprotected against trauma and dropped objects daily.', ar: 'صنادل مفتوحة تترك أصابع غير محمية ضد رضح وأشياء ساقطة يومياً.' } ] },
  'q-L08-040-04': { vignette: { en: 'Foot sensation screening presses a fine filament against sole sites.', ar: 'فحص إحساس قدم يضغط خيطاً رفيعاً ضد مواقع نعل.' }, optionRationales: [
    { en: 'A stethoscope listens to heart and lungs, not plantar protective sensation.', ar: 'سماعة تستمع لقلب ورئتين، لا إحساس نعل وقائي.' },
    { en: 'Pulse oximetry measures oxygen saturation, not whether feet feel pressure.', ar: 'قياس تأكسج نبض يقيس تشبع أكسجين، لا إن شعرت قدم بضغط.' },
    { en: 'A thermometer reads temperature and cannot map loss of protective sensation.', ar: 'ميزان حرارة يقرأ حرارة ولا يستطيع رسم فقد إحساس وقائي.' },
    { en: 'Correct — the monofilament tests protective sensation and flags neuropathy ulcer risk.', ar: 'صحيح — خيط أحادي يختبر إحساساً وقائياً ويعلم خطر قرحة اعتلال عصبي.' } ] },
  'q-L08-040-05': { vignette: { en: 'One foot is red, warm and swollen though skin remains intact.', ar: 'قدم واحدة حمراء دافئة متورمة رغم بقاء جلد سليماً.' }, optionRationales: [
    { en: 'Correct — suspect Charcot arthropathy or deep infection and arrange urgent specialist review.', ar: 'صحيح — اشتبه باعتلال مفصل شاركو أو عدوى عميقة ورتب مراجعة اختصاصي عاجلة.' },
    { en: 'Calling it normal risks joint destruction while Charcot changes progress silently.', ar: 'تسميته طبيعياً يخاطر بتدمير مفصل بينما تغيرات شاركو تتقدم بصمت.' },
    { en: 'Dry skin does not explain unilateral warmth, redness and swelling together.', ar: 'جلد جاف لا يفسر دفئاً واحمراراً وتورماً أحادي جانب معاً.' },
    { en: 'Allergy rarely produces a single hot swollen diabetic foot like this.', ar: 'حساسية نادراً تنتج قدم سكري واحدة ساخنة متورمة كهذه.' } ] },
  'q-L08-040-06': { vignette: { en: 'Dressing removal reveals discharge and odour from a foot ulcer.', ar: 'إزالة ضمادة تكشف إفرازاً ورائحة من قرحة قدم.' }, optionRationales: [
    { en: 'Dry edges suggest a cleaner wound bed, not active bacterial infection.', ar: 'حواف جافة تقترح قاع جرح أنظف، لا عدوى بكتيرية نشطة.' },
    { en: 'Correct — purulent discharge with odour and warmth signals infected foot ulceration.', ar: 'صحيح — إفراز قيحي برائحة ودفء يشير لتقرح قدم مصاب بعدوى.' },
    { en: 'A pale scar indicates healed tissue rather than spreading ulcer infection.', ar: 'ندبة شاحبة تشير لنسيج ملتئم لا عدوى قرحة منتشرة.' },
    { en: 'Normal surrounding skin argues against, not for, an infected ulcer diagnosis.', ar: 'جلد محيط طبيعي يجادل ضد، لا لصالح، تشخيص قرحة مصابة.' } ] },
  'q-L08-040-07': { vignette: { en: 'A plantar ulcer sits exactly where weight bears each step.', ar: 'قرحة نعل تجلس بالضبط حيث يتحمل وزن كل خطوة.' }, optionRationales: [
    { en: 'Walking more reloads the ulcer and prevents granulation tissue forming properly.', ar: 'مشي أكثر يعيد تحميل قرحة ويمنع نسيج حبيبي تشكلاً سليماً.' },
    { en: 'A tight dressing adds pressure instead of removing it from ulcer.', ar: 'ضمادة ضيقة تضيف ضغطاً بدل إزالته من قرحة.' },
    { en: 'Correct — offloading footwear or a cast removes pressure so plantar ulcers heal.', ar: 'صحيح — حذاء تخفيف حمل أو جبس يزيل ضغطاً فتلتئم قرح نعل.' },
    { en: 'A heat pack burns numb skin and does nothing for pressure.', ar: 'كمادة حرارة تحرق جلداً مخدراً ولا تفعل شيئاً لضغط.' } ] },
  'q-L08-040-08': { vignette: { en: 'Annual diabetes review includes a urine sample for kidney screening.', ar: 'مراجعة سكري سنوية تشمل عينة بول لفحص كلى.' }, optionRationales: [
    { en: 'Chest X-ray images lungs and heart, not early diabetic kidney damage.', ar: 'أشعة صدر تصور رئتين وقلباً، لا تلف كلى سكري مبكر.' },
    { en: 'ECG traces cardiac electrical activity, unrelated to glomerular albumin leakage.', ar: 'تخطيط قلب يتتبع نشاطاً كهربائياً قلبياً، لا علاقة له بتسرب ألبومين كبيبي.' },
    { en: 'Spirometry measures airflow in lungs, not urine protein from nephropathy.', ar: 'قياس تنفس يقيس تدفق هواء رئتين، لا بروتين بول من اعتلال كلى.' },
    { en: 'Correct — urine albumin-to-creatinine ratio detects early glomerular damage in diabetic nephropathy.', ar: 'صحيح — نسبة ألبومين بول لكرياتينين تكشف تلفاً كبيبياً مبكراً في اعتلال كلى سكري.' } ] },
  'q-L08-040-09': { vignette: { en: 'Blood pressure and albuminuria both need treatment in diabetic kidney disease.', ar: 'ضغط دم وبيلة ألبومين كلاهما يحتاج علاجاً في مرض كلى سكري.' }, optionRationales: [
    { en: 'Correct — ACE inhibitors or ARBs lower intraglomerular pressure and protect kidneys first-line.', ar: 'صحيح — مثبطات ACE أو ARB تخفض ضغطاً داخل كبيبة وتحمي كلى خطاً أول.' },
    { en: 'Beta blockers help some hearts but lack the specific renal protection needed.', ar: 'حاصرات بيتا تساعد بعض قلوب لكن تفتقر حماية كلوية محددة لازمة.' },
    { en: 'Alpha blockers lower pressure without proven albuminuria kidney benefit here.', ar: 'حاصرات ألفا تخفض ضغطاً دون فائدة كلوية مثبتة لبيلة ألبومين هنا.' },
    { en: 'Nitrates relieve angina and play no role in albuminuric kidney protection.', ar: 'نترات تخفف ذبحة ولا تلعب دوراً في حماية كلى بيلة ألبومين.' } ] },
  'q-L08-040-10': { vignette: { en: 'Probing a deep foot ulcer touches hard bone beneath tissue.', ar: 'سبر قرحة قدم عميقة يلمس عظماً صلباً تحت نسيج.' }, optionRationales: [
    { en: 'A minor graze never exposes bone or probes to hard structures.', ar: 'خدش بسيط لا يكشف عظماً أبداً أو يسبر لبنى صلبة.' },
    { en: 'Correct — exposed bone suggests osteomyelitis needing urgent specialist referral and imaging.', ar: 'صحيح — عظم مكشوف يقترح التهاب عظم ونقي يحتاج إحالة اختصاصي وتصويراً عاجلين.' },
    { en: 'Normal healing granulates over tissue; it does not leave bone exposed.', ar: 'شفاء طبيعي يحبب فوق نسيج؛ لا يترك عظماً مكشوفاً.' },
    { en: 'Dry skin is superficial and cannot explain a bone-deep ulcer cavity.', ar: 'جلد جاف سطحي ولا يفسر تجويف قرحة عميق عظم.' } ] },
  'q-L08-040-11': { vignette: { en: 'Cold numb feet prompt a home remedy discussion at clinic.', ar: 'قدم باردة مخدرة تثير نقاش علاج منزلي في عيادة.' }, optionRationales: [
    { en: 'Daily foot checks are exactly right when neuropathy masks minor injuries.', ar: 'فحوص قدم يومية صحيحة بالضبط عندما يخفي اعتلال عصبي إصابات بسيطة.' },
    { en: 'Wearing shoes indoors protects numb feet from unnoticed sharp objects well.', ar: 'لبس أحذية بالداخل يحمي قدماً مخدرة من أشياء حادة غير ملاحظة جيداً.' },
    { en: 'Correct — a hot water bottle needs correction; numb feet burn without warning pain.', ar: 'صحيح — قربة ماء ساخن تحتاج تصحيحاً؛ قدم مخدرة تحترق دون ألم تحذير.' },
    { en: 'Drying between toes prevents maceration and fungal infection, good practice here.', ar: 'تجفيف بين أصابع يمنع تعطناً وعدوى فطرية، ممارسة جيدة هنا.' } ] },
  'q-L08-040-12': { vignette: { en: 'Sudden painless vision loss darkens one eye during breakfast today.', ar: 'فقد بصر مفاجئ غير مؤلم يظلم عيناً واحدة أثناء فطور اليوم.' }, optionRationales: [
    { en: 'Reassurance delays treatment for vitreous haemorrhage or retinal detachment emergencies.', ar: 'طمأنة تؤخر علاج طوارئ نزيف زجاجي أو انفصال شبكية.' },
    { en: 'Waiting for annual screening risks permanent sight loss in that eye.', ar: 'انتظار فحص سنوي يخاطر بفقد بصر دائم في تلك عين.' },
    { en: 'Eye drops alone cannot treat bleeding inside the eye or detachment.', ar: 'قطرات عين وحدها لا تعالج نزيفاً داخل عين أو انفصالاً.' },
    { en: 'Correct — arrange urgent ophthalmology assessment for sudden painless vision loss today.', ar: 'صحيح — رتب تقييم طب عيون عاجلاً لفقد بصر مفاجئ غير مؤلم اليوم.' } ] },
  // quiz-NV-L08-041 — Pituitary Disorders: Assessment and Nursing Care
  'q-L08-041-01': { vignette: { en: 'A diagram labels front and back lobes of the pituitary gland.', ar: 'رسم يسمي فصين أمامي وخلفي للغدة النخامية.' }, optionRationales: [
    { en: 'Growth hormone comes from the anterior pituitary, not posterior lobe storage.', ar: 'هرمون نمو يأتي من نخامية أمامية، لا تخزين فص خلفي.' },
    { en: 'Correct — posterior pituitary stores and releases antidiuretic hormone and oxytocin into blood.', ar: 'صحيح — نخامية خلفية تخزن وتطلق هرموناً مضاد إدرار وأوكسيتوسين في دم.' },
    { en: 'TSH is an anterior pituitary hormone driving the thyroid gland onward.', ar: 'TSH هرمون نخامية أمامية يقود غدة درقية للأمام.' },
    { en: 'ACTH also arises anteriorly, stimulating adrenal cortisol production under stress.', ar: 'ACTH أيضاً ينشأ أمامياً، محفزاً إنتاج كورتيزول كظري تحت إجهاد.' } ] },
  'q-L08-041-02': { vignette: { en: 'Thirst and huge pale urine volumes dominate the patient story.', ar: 'عطش وأحجام بول شاحب ضخمة تهيمن على قصة مريض.' }, optionRationales: [
    { en: 'Scanty concentrated urine fits SIADH water retention, opposite of diabetes insipidus.', ar: 'بول شحيح مركز يناسب احتباس ماء SIADH، عكس سكري كاذب.' },
    { en: 'Oedema reflects fluid retention, while diabetes insipidus loses water relentlessly.', ar: 'وذمة تعكس احتباس سوائل، بينما سكري كاذب يفقد ماء بلا هوادة.' },
    { en: 'Correct — ADH deficiency prevents water reabsorption, producing large volumes of dilute urine.', ar: 'صحيح — نقص ADH يمنع إعادة امتصاص ماء، منتجاً أحجاماً كبيرة بول مخفف.' },
    { en: 'Weight gain contradicts ongoing water loss and dehydration risk here.', ar: 'زيادة وزن تناقض فقد ماء جارياً وخطر جفاف هنا.' } ] },
  'q-L08-041-03': { vignette: { en: 'Side vision disappears on both outer visual fields during testing.', ar: 'رؤية جانبية تختفي على مجالي بصر خارجيين كليهما أثناء فحص.' }, optionRationales: [
    { en: 'Cataract clouds the lens generally, not outer fields in both eyes.', ar: 'ساد يعتم عدسة عموماً، لا مجالات خارجية في عينين كليهما.' },
    { en: 'Glaucoma typically erodes peripheral vision differently, without chiasm crossing pattern.', ar: 'زرق عادة يآكل رؤية محيطية بشكل مختلف، دون نمط تقاطع تصالب.' },
    { en: 'Migraine aura is transient and does not cause fixed bitemporal loss.', ar: 'هالة صداع نصفي عابرة ولا تسبب فقداً ثابتاً ثنائي صدغي.' },
    { en: 'Correct — pituitary tumour pressing the optic chiasm causes bitemporal hemianopia classically.', ar: 'صحيح — ورم نخامي ضاغط تصالباً بصرياً يسبب عمى نصفي ثنائي صدغي كلاسيكياً.' } ] },
  'q-L08-041-04': { vignette: { en: 'A nasal spray controls excessive urine output after pituitary surgery.', ar: 'رذاذ أنفي يضبط إخراج بول مفرطاً بعد جراحة نخامية.' }, optionRationales: [
    { en: 'Correct — desmopressin is synthetic ADH treating central diabetes insipidus water loss.', ar: 'صحيح — ديسموبريسين ADH صناعي يعالج فقد ماء سكري كاذب مركزي.' },
    { en: 'SIADH already has excess ADH effect; desmopressin would worsen hyponatraemia dangerously.', ar: 'SIADH لديه أثر ADH زائد أصلاً؛ ديسموبريسين سيفاقم نقص صوديوم بخطورة.' },
    { en: 'Acromegaly needs growth hormone control, not antidiuretic hormone replacement therapy.', ar: 'ضخامة أطراف تحتاج ضبط هرمون نمو، لا علاج تعويض هرمون مضاد إدرار.' },
    { en: 'Cushing disease involves cortisol excess, unrelated to desmopressin water conservation.', ar: 'مرض كوشينغ يشمل زيادة كورتيزول، لا علاقة له بحفظ ماء ديسموبريسين.' } ] },
  'q-L08-041-05': { vignette: { en: 'Confusion grows while urine stays concentrated despite low serum sodium.', ar: 'تشوش ينمو بينما يبقى بول مركزاً رغم صوديوم مصل منخفض.' }, optionRationales: [
    { en: 'High sodium with dilute urine describes diabetes insipidus, the mirror opposite.', ar: 'صوديوم مرتفع مع بول مخفف يصف سكرياً كاذباً، عكس مرآة.' },
    { en: 'Correct — SIADH retains water, diluting sodium while urine remains inappropriately concentrated.', ar: 'صحيح — SIADH يحتفظ ماء، مخففاً صوديوم بينما يبقى بول مركزاً بشكل غير مناسب.' },
    { en: 'High potassium points toward adrenal or renal problems, not SIADH signature.', ar: 'بوتاسيوم مرتفع يشير لمشاكل كظرية أو كلوية، لا بصمة SIADH.' },
    { en: 'Low calcium does not define SIADH presentation or its water retention.', ar: 'كالسيوم منخفض لا يعرف عرض SIADH أو احتباس مائه.' } ] },
  'q-L08-041-06': { vignette: { en: 'A fluid chart is tightened for a hyponatraemic SIADH patient.', ar: 'مخطط سوائل يُشد لمريض SIADH ناقص صوديوم.' }, optionRationales: [
    { en: 'Forced fluids dilute sodium further and can provoke seizures or coma.', ar: 'سوائل مجبرة تخفف صوديوم أكثر ويمكن تستثير نوبات أو غيبوبة.' },
    { en: 'Desmopressin mimics ADH and deepens water retention already causing hyponatraemia.', ar: 'ديسموبريسين يحاكي ADH ويعمق احتباس ماء مسبب نقص صوديوم أصلاً.' },
    { en: 'Correct — fluid restriction stops further dilution so sodium rises safely gradually.', ar: 'صحيح — تقييد سوائل يوقف تخفيفاً أكثر فيرتفع صوديوم بأمان تدريجياً.' },
    { en: 'Insulin shifts potassium and glucose, not SIADH free water excess.', ar: 'إنسولين يحرك بوتاسيوم وسكراً، لا زيادة ماء حر SIADH.' } ] },
  'q-L08-041-07': { vignette: { en: 'Rings no longer fit and shoe size keeps increasing slowly.', ar: 'خواتم لم تعد تناسب ومقاس حذاء يستمر زيادة ببطء.' }, optionRationales: [
    { en: 'Short stature reflects childhood growth hormone deficiency, opposite of acromegaly.', ar: 'قصر قامة يعكس نقص هرمون نمو طفولة، عكس ضخامة أطراف.' },
    { en: 'Weight loss is not the enlarging tissue picture excess growth hormone creates.', ar: 'فقد وزن ليس صورة نسيج متضخم يخلقها هرمون نمو زائد.' },
    { en: 'Hypotension does not characterise acromegaly; hypertension is actually more common.', ar: 'انخفاض ضغط لا يميز ضخامة أطراف؛ ارتفاع ضغط أشيع فعلاً.' },
    { en: 'Correct — enlarged hands and jaw follow excess growth hormone in adults.', ar: 'صحيح — يدان وفك متضخمة تتبع هرمون نمو زائداً في بالغين.' } ] },
  'q-L08-041-08': { vignette: { en: 'Galactorrhoea and missed periods accompany a small pituitary tumour finding.', ar: 'ثر لبن وغياب دورات يرافقان اكتشاف ورم نخامي صغير.' }, optionRationales: [
    { en: 'Correct — cabergoline, a dopamine agonist, lowers prolactin and shrinks prolactinoma tumours.', ar: 'صحيح — كابيرجولين، ناهض دوبامين، يخفض برولاكتين ويقلص أورام برولاكتينوما.' },
    { en: 'Levothyroxine replaces thyroid hormone and does not suppress prolactin secretion.', ar: 'ليفوثيروكسين يعوض هرموناً درقياً ولا يكبت إفراز برولاكتين.' },
    { en: 'Furosemide removes fluid via kidneys, irrelevant to prolactin-secreting adenoma treatment.', ar: 'فوروسيميد يزيل سوائل عبر كلى، غير ذي صلة بعلاج ورم غدي مفرز برولاكتين.' },
    { en: 'Warfarin anticoagulates blood and has no anti-prolactin tumour shrinking action.', ar: 'وارفارين يمنع تخثر دم وليس له فعل تقليص ورم مضاد برولاكتين.' } ] },
  'q-L08-041-09': { vignette: { en: 'Nasal packing removed after transsphenoidal pituitary surgery this morning ward round.', ar: 'حشو أنفي أُزيل بعد جراحة نخامية عبر وتدي جولة جناح هذا الصباح.' }, optionRationales: [
    { en: 'Blowing the nose raises pressure and can disrupt the surgical repair.', ar: 'نفخ أنف يرفع ضغطاً ويمكن يعطل إصلاحاً جراحياً.' },
    { en: 'Correct — avoid blowing the nose to protect repair and prevent CSF leak.', ar: 'صحيح — تجنب نفخ أنف لحماية إصلاح ومنع تسرب سائل دماغي شوكي.' },
    { en: 'Bending to lift strains and raises intracranial pressure after skull-base surgery.', ar: 'انحناء لرفع يجهد ويرفع ضغطاً داخل قحف بعد جراحة قاعدة جمجمة.' },
    { en: 'Lying flat increases pressure at the operative site rather than protecting it.', ar: 'استلقاء مسطح يزيد ضغطاً بموقع عملية بدل حمايته.' } ] },
  'q-L08-041-10': { vignette: { en: 'Clear watery fluid drips from the nose after pituitary surgery.', ar: 'سائل مائي صافٍ يقطر من أنف بعد جراحة نخامية.' }, optionRationales: [
    { en: 'Normal drainage does not test glucose-positive like cerebrospinal fluid does here.', ar: 'تصريف طبيعي لا يختبر إيجابي جلوكوز كسائل دماغي شوكي هنا.' },
    { en: 'Allergy produces mucus and sneezing, not glucose-positive clear postoperative fluid.', ar: 'حساسية تنتج مخاطاً وعطساً، لا سائلاً صافياً إيجابي جلوكوز بعد عملية.' },
    { en: 'Correct — glucose-positive clear nasal fluid indicates CSF leak risking meningitis urgently.', ar: 'صحيح — سائل أنفي صافٍ إيجابي جلوكوز يشير لتسرب سائل دماغي مخاطرة بالتهاب سحايا عاجلاً.' },
    { en: 'Infection may follow a leak, but fluid itself signals the leak.', ar: 'عدوى قد تتبع تسرباً، لكن سائل نفسه يشير لتسرب.' } ] },
  'q-L08-041-11': { vignette: { en: 'Urine bags fill rapidly with very dilute urine after surgery.', ar: 'أكياس بول تمتلئ بسرعة ببول مخفف جداً بعد جراحة.' }, optionRationales: [
    { en: 'SIADH concentrates urine and retains water, opposite of this dilute flood.', ar: 'SIADH يركز بولاً ويحتفظ ماء، عكس فيضان مخفف هذا.' },
    { en: 'Renal failure usually reduces urine output rather than producing dilute polyuria.', ar: 'فشل كلوي عادة يقلل إخراج بول لا ينتج بوالاً مخففاً.' },
    { en: 'This volume with such low specific gravity exceeds normal postoperative diuresis.', ar: 'حجم هذا بثقل نوعي منخفض كهذا يتجاوز إدراراً طبيعياً بعد عملية.' },
    { en: 'Correct — massive dilute urine after pituitary surgery signals transient diabetes insipidus developing.', ar: 'صحيح — بول مخفف ضخم بعد جراحة نخامية يشير لسكري كاذب عابر يتطور.' } ] },
  'q-L08-041-12': { vignette: { en: 'Seizures erupt in severe hyponatraemia from SIADH on the ward.', ar: 'نوبات تندلع في نقص صوديوم شديد من SIADH على جناح.' }, optionRationales: [
    { en: 'Correct — emergency escalation with cautious hypertonic saline treats symptomatic severe hyponatraemia safely.', ar: 'صحيح — تصعيد طارئ بمحلول ملحي مفرط توتر حذر يعالج نقص صوديوم شديد عرضي بأمان.' },
    { en: 'Free water dilutes sodium further and worsens cerebral oedema and seizures.', ar: 'ماء حر يخفف صوديوم أكثر ويفاقم وذمة دماغية ونوبات.' },
    { en: 'Desmopressin adds ADH effect, trapping more water and deepening hyponatraemia further.', ar: 'ديسموبريسين يضيف أثر ADH، حابساً ماء أكثر ومعمقاً نقص صوديوم أكثر.' },
    { en: 'Diuresis with water replacement cannot correct dangerous symptomatic sodium levels safely.', ar: 'إدرار بتعويض ماء لا يستطيع تصحيح مستويات صوديوم عرضية خطيرة بأمان.' } ] },
  // quiz-NV-L08-043 — Clinical Integration and Case Synthesis in Adult Cardiopulmonary Health
  'q-L08-043-01': { vignette: { en: 'Several needs compete while one patient struggles to breathe audibly.', ar: 'احتياجات عدة تتنافس بينما مريض واحد يكافح تنفساً مسموعاً.' }, optionRationales: [
    { en: 'Chronic pain matters, but it waits behind an immediately threatened airway.', ar: 'ألم مزمن مهم، لكنه ينتظر خلف مجرى هواء مهدد فوراً.' },
    { en: 'Education cannot proceed safely while the patient cannot breathe adequately.', ar: 'تعليم لا يمكن يتقدم بأمان بينما مريض لا يستطيع تنفساً كافياً.' },
    { en: 'Discharge planning is irrelevant until life-threatening airway compromise is resolved first.', ar: 'تخطيط خروج غير ذي صلة حتى يُحل تهديد مجرى هواء مهدد حياة أولاً.' },
    { en: 'Correct — airway compromise kills fastest and is addressed before everything else.', ar: 'صحيح — تهديد مجرى هواء يقتل أسرع ويُعالج قبل كل شيء آخر.' } ] },
  'q-L08-043-02': { vignette: { en: 'A structured phone call escalates a deteriorating patient to the doctor.', ar: 'مكالمة هاتفية منظمة تصعد مريضاً متدهوراً لطبيب.' }, optionRationales: [
    { en: 'Correct — Situation, Background, Assessment, Recommendation structures escalation communication clearly and completely.', ar: 'صحيح — موقف وخلفية وتقييم وتوصية تنظم تواصل تصعيد بوضوح وكمال.' },
    { en: 'Sign, Bed, Action, Report is an invented expansion with no clinical standing.', ar: 'علامة وسرير وفعل وتقرير توسع مخترع بلا مكانة سريرية.' },
    { en: 'Safety, Brief, Act, Review does not match the recognised SBAR framework.', ar: 'سلامة وموجز وفعل ومراجعة لا يناسب إطار SBAR معروفاً.' },
    { en: 'Status, Blood, Airway, Rate scrambles letters without the communication sequence intended.', ar: 'حالة ودم ومجرى هواء ومعدل يخلط حروفاً دون تسلسل تواصل مقصود.' } ] },
  'q-L08-043-03': { vignette: { en: 'Inhaler teaching ends with the patient explaining steps back aloud.', ar: 'تعليم منشقة ينتهي بمريض يشرح خطوات عودة بصوت عالٍ.' }, optionRationales: [
    { en: 'Pain assessment uses scales and description, not teach-back explanation technique.', ar: 'تقييم ألم يستخدم مقاييس ووصفاً، لا تقنية شرح إعادة تعليم.' },
    { en: 'Correct — teach-back confirms understanding when patients explain instructions in own words.', ar: 'صحيح — إعادة تعليم تؤكد فهماً عندما يشرح مرضى تعليمات بكلماتهم.' },
    { en: 'Blood pressure measurement needs a cuff, not patient verbal explanation.', ar: 'قياس ضغط دم يحتاج كفة، لا شرح مريض لفظي.' },
    { en: 'Ordering tests is a prescriber decision unrelated to checking patient understanding.', ar: 'طلب فحوص قرار واصف لا علاقة له بتحقق فهم مريض.' } ] },
  'q-L08-043-04': { vignette: { en: 'Weight climbs daily while breathlessness worsens lying flat at night.', ar: 'وزن يتسلق يومياً بينما ضيق نفس يسوء استلقاء مسطحاً ليلاً.' }, optionRationales: [
    { en: 'Dehydration usually eases congestion rather than worsening heart failure breathlessness.', ar: 'جفاف عادة يخفف احتقاناً لا يفاقم ضيق نفس فشل قلب.' },
    { en: 'Anaemia can contribute, but the systemic driver here is fluid retention.', ar: 'فقر دم يمكن يساهم، لكن محرك جهازي هنا احتباس سوائل.' },
    { en: 'Correct — fluid overload congests lungs and worsens breathlessness in heart failure.', ar: 'صحيح — زيادة سوائل تحتقن رئتين وتفاقم ضيق نفس في فشل قلب.' },
    { en: 'Hypothermia does not explain progressive pulmonary congestion and orthopnoea pattern.', ar: 'انخفاض حرارة لا يفسر احتقاناً رئوياً متقدماً ونمط ضيق استلقاء.' } ] },
  'q-L08-043-05': { vignette: { en: 'Four patients wait while one breathes slowly and looks drowsy.', ar: 'أربعة مرضى ينتظرون بينما واحد يتنفس ببطء ويبدو نعساناً.' }, optionRationales: [
    { en: 'A stable diabetic patient can wait behind respiratory depression needing review.', ar: 'مريض سكري مستقر يمكن ينتظر خلف اكتئاب تنفس محتاج مراجعة.' },
    { en: 'A walking postoperative patient shows recovery, not an immediate life threat.', ar: 'مريض بعد عملية يمشي يظهر تعافياً، لا تهديد حياة فورياً.' },
    { en: 'Diet questions are important education but never outrank failing breathing.', ar: 'أسئلة غذاء تعليم مهم لكن لا تتفوق أبداً على تنفس فاشل.' },
    { en: 'Correct — drowsiness with very slow breathing signals respiratory depression and failure.', ar: 'صحيح — نعاس بتنفس بطيء جداً يشير لاكتئاب تنفس وفشل.' } ] },
  'q-L08-043-06': { vignette: { en: 'Tall peaked T waves appear on a dialysis patient monitor.', ar: 'موجات T طويلة مدببة تظهر على شاشة مريض غسيل كلى.' }, optionRationales: [
    { en: 'Correct — peaked T waves in renal failure suggest dangerous hyperkalaemia needing action.', ar: 'صحيح — موجات T مدببة في فشل كلوي تقترح فرط بوتاسيوم خطيراً محتاج فعل.' },
    { en: 'Hypokalaemia flattens T waves and produces U waves instead of peaks.', ar: 'نقص بوتاسيوم يسطح موجات T وينتج موجات U بدل قمم.' },
    { en: 'Hypocalcaemia prolongs QT interval rather than peaking T waves characteristically.', ar: 'نقص كالسيوم يطيل فترة QT لا يدبب موجات T مميزاً.' },
    { en: 'Hypoglycaemia does not create this classic electrocardiogram potassium pattern at all.', ar: 'هبوط سكر لا يخلق نمط بوتاسيوم تخطيط قلب كلاسيكي هذا إطلاقاً.' } ] },
  'q-L08-043-07': { vignette: { en: 'Sudden confusion strikes a diabetic patient mid-afternoon on the ward.', ar: 'تشوش مفاجئ يضرب مريض سكري منتصف بعد ظهر على جناح.' }, optionRationales: [
    { en: 'Cholesterol is a long-term risk marker, useless in acute confusion assessment.', ar: 'كوليسترول علامة خطر طويل أمد، عديم فائدة في تقييم تشوش حاد.' },
    { en: 'Correct — check blood glucose first; hypoglycaemia is dangerous yet quickly reversible.', ar: 'صحيح — افحص سكر دم أولاً؛ هبوط سكر خطير لكن قابل عكس بسرعة.' },
    { en: 'Weight tells nothing about why confusion appeared suddenly this afternoon.', ar: 'وزن لا يخبر شيئاً لماذا ظهر تشوش فجأة بعد ظهر هذا.' },
    { en: 'HbA1c reflects months of control, not the immediate cause of confusion.', ar: 'HbA1c يعكس أشهر ضبط، لا سبب فوري لتشوش.' } ] },
  'q-L08-043-08': { vignette: { en: 'Kidney function worsens while regular medicines continue unchanged on chart.', ar: 'وظائف كلى تسوء بينما أدوية منتظمة تستمر دون تغيير على مخطط.' }, optionRationales: [
    { en: 'Oxygen is titrated to saturation and not cleared by kidneys meaningfully.', ar: 'أكسجين يُعاير لتشبع ولا يُصفى بكلى بشكل ملموس.' },
    { en: 'Water intake matters in renal failure but is not a medicine review.', ar: 'تناول ماء مهم في فشل كلوي لكنه ليس مراجعة دواء.' },
    { en: 'Correct — insulin clearance falls in kidney impairment, so requirements need review.', ar: 'صحيح — تصفية إنسولين تنخفض في قصور كلوي، فاحتياجات تحتاج مراجعة.' },
    { en: 'Calcium alone is not the medicine whose clearance changes most relevantly.', ar: 'كالسيوم وحده ليس دواء تتغير تصفيته بشكل أكثر صلة.' } ] },
  'q-L08-043-09': { vignette: { en: 'Chronic findings sit unchanged beside one brand-new acute change today.', ar: 'نتائج مزمنة تجلس دون تغيير بجانب تغير حاد جديد اليوم.' }, optionRationales: [
    { en: 'Stable weight reassures; it never outranks a new deterioration signal.', ar: 'وزن مستقر يطمئن؛ لا يتفوق أبداً على إشارة تدهور جديدة.' },
    { en: 'A usual cough is baseline, expected and already known to team.', ar: 'سعال معتاد خط أساس، متوقع ومعروف أصلاً لفريق.' },
    { en: 'Baseline oedema unchanged does not demand priority over acute change.', ar: 'وذمة خط أساس دون تغيير لا تطالب أولوية فوق تغير حاد.' },
    { en: 'Correct — a new acute change signals deterioration and takes priority immediately.', ar: 'صحيح — تغير حاد جديد يشير لتدهور ويأخذ أولوية فوراً.' } ] },
  'q-L08-043-10': { vignette: { en: 'Pneumonia, rising creatinine and new confusion converge in an elderly patient.', ar: 'التهاب رئة وكرياتينين صاعد وتشوش جديد يتقاربون في مريض مسن.' }, optionRationales: [
    { en: 'Correct — check ABC, glucose and saturation, then escalate using SBAR promptly.', ar: 'صحيح — افحص ABC وسكراً وتشبعاً، ثم صعد باستخدام SBAR فوراً.' },
    { en: 'Waiting risks sepsis or hypoxia progressing unchecked in a vulnerable elder.', ar: 'انتظار يخاطر بإنتان أو نقص أكسجين يتقدم دون ضبط في مسن ضعيف.' },
    { en: 'A sedative masks confusion and can depress breathing in pneumonia dangerously.', ar: 'مهدئ يخفي تشوشاً ويمكن يكتئب تنفساً في التهاب رئة بخطورة.' },
    { en: 'Documentation alone records deterioration without acting to reverse its cause.', ar: 'توثيق وحده يسجل تدهوراً دون فعل لعكس سببه.' } ] },
  'q-L08-043-11': { vignette: { en: 'Discharge planning starts days before the patient actually leaves hospital.', ar: 'تخطيط خروج يبدأ أياماً قبل مغادرة مريض مستشفى فعلاً.' }, optionRationales: [
    { en: 'Planning only on the day rushes teaching and misses home needs.', ar: 'تخطيط يوم فقط يعجل تعليماً ويفوت احتياجات منزل.' },
    { en: 'Correct — early planning with family, teach-back and follow-up is patient-centred discharge care.', ar: 'صحيح — تخطيط مبكر مع عائلة وإعادة تعليم ومتابعة رعاية خروج متمحورة مريض.' },
    { en: 'Leaflets alone cannot confirm understanding or arrange needed home support services.', ar: 'منشورات وحدها لا تؤكد فهماً أو ترتب خدمات دعم منزل لازمة.' },
    { en: 'Excluding family removes the people who will support recovery at home.', ar: 'استبعاد عائلة يزيل أشخاصاً سيدعمون تعافياً في منزل.' } ] },
  'q-L08-043-12': { vignette: { en: 'Vomiting and low urine output follow ACE inhibitor and diuretic therapy.', ar: 'قيء وإخراج بول منخفض يتبعان علاج مثبط ACE ومدر بول.' }, optionRationales: [
    { en: 'Extra doses deepen hypotension and kidney injury during dehydration and vomiting.', ar: 'جرعات إضافية تعمق انخفاض ضغط وإصابة كلى أثناء جفاف وقيء.' },
    { en: 'Ignoring oliguria lets acute kidney injury progress silently toward dialysis risk.', ar: 'تجاهل قلة بول يترك إصابة كلى حادة تتقدم بصمت نحو خطر غسيل.' },
    { en: 'Correct — report and ask for medicines review; dehydration risks acute kidney injury.', ar: 'صحيح — أبلغ واطلب مراجعة أدوية؛ جفاف يخاطر بإصابة كلى حادة.' },
    { en: 'Stopping fluids worsens dehydration driving the kidney injury in first place.', ar: 'إيقاف سوائل يفاقم جفافاً يقود إصابة كلى أصلاً.' } ] },
};
