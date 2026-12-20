/**
 * Phase 116 question depth, batch 116 — quiz-NV-L02-017 (Blood Vessels, Circulation and Blood Pressure Regulation), quiz-NV-L02-018 (Blood: Composition, Cells and Haemostasis), quiz-NV-L02-019 (The Respiratory System: Airways and the Mechanics of Breathing), quiz-NV-L02-020 (Gas Exchange and Oxygen Transport), quiz-NV-L02-021 (Arterial Blood Gas Analysis: Principles and Interpretation), quiz-NV-L02-022 (The Renal System: Kidney Structure and Nephron Function).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH116_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L02-017 — Blood Vessels, Circulation and Blood Pressure Regulation
  'q-L02-017-01': {
    vignette: { en: 'A student traces oxygen leaving blood to reach a muscle cell.', ar: 'طالب يتتبع الأكسجين وهو يغادر الدم ليصل إلى خلية عضلية.' },
    optionRationales: [
      { en: 'Correct — their one-cell-thick wall lets gases and nutrients cross into tissue', ar: 'صحيح — جدارها بسماكة خلية واحدة فيسمح بعبور الغازات والمغذيات إلى النسيج' },
      { en: 'venules mainly collect blood after exchange has already happened upstream', ar: 'الوريدات تجمع الدم أساساً بعد أن يكون التبادل قد حدث قبلها' },
      { en: 'veins are thicker-walled return pipes, not the exchange surface', ar: 'الأوردة أنابيب عودة سميكة الجدار وليست سطح التبادل مع النسيج' },
      { en: 'arteries deliver blood under pressure but their walls block easy exchange', ar: 'الشرايين توصل الدم تحت ضغط لكن جدرانها تعيق التبادل السهل' },
    ],
  },
  'q-L02-017-02': {
    vignette: { en: 'After surgery a patient pumps her ankles to help leg blood return.', ar: 'بعد الجراحة تحرك مريضة كاحليها لمساعدة عودة دم الساقين.' },
    optionRationales: [
      { en: 'arteries face high forward pressure, so they need no one-way valves', ar: 'الشرايين تواجه ضغطاً أمامياً عالياً فلا تحتاج صمامات أحادية الاتجاه' },
      { en: 'arterioles regulate resistance by narrowing; they contain no valves', ar: 'الشرينات تنظم المقاومة بالتضيق ولا تحتوي على صمامات تمنع الارتجاع' },
      { en: 'Correct — venous valves plus calf-muscle squeezing push low-pressure blood toward the heart', ar: 'صحيح — الصمامات الوريدية مع ضغط عضلة الساق تدفع الدم منخفض الضغط نحو القلب' },
      { en: 'capillaries are microscopic exchange vessels far too small for valves', ar: 'الشعيرات أوعية تبادل مجهرية أصغر بكثير من أن تحمل صمامات' },
    ],
  },
  'q-L02-017-03': {
    vignette: { en: 'A dehydrated patient\'s kidneys sense falling perfusion and respond hormonally.', ar: 'كليتا مريض جاف تستشعران انخفاض التروية وتستجيبان هرمونياً للتعويض.' },
    optionRationales: [
      { en: 'thyroxine comes from the thyroid and sets metabolic rate instead', ar: 'الثيروكسين يأتي من الغدة الدرقية ويضبط معدل الأيض بدلاً من ذلك' },
      { en: 'insulin is pancreatic and lowers blood glucose, not renal perfusion signalling', ar: 'الإنسولين بنكرياسي ويخفض جلوكوز الدم لا إشارات تروية الكلى' },
      { en: 'cortisol is an adrenal stress hormone outside this cascade\'s start', ar: 'الكورتيزول هرمون إجهاد كظري خارج بداية هذه السلسلة الهرمونية' },
      { en: 'Correct — renin from juxtaglomerular cells converts angiotensinogen and starts the cascade', ar: 'صحيح — الرينين من الخلايا المجاورة للكبيبة يحول الأنجيوتنسينوجين ويبدأ السلسلة' },
    ],
  },
  'q-L02-017-04': {
    vignette: { en: 'A monitor shows a routine resting blood pressure needing a perfusion estimate.', ar: 'شاشة تعرض ضغط دم راحة روتينياً يحتاج تقديراً لضغط التروية.' },
    optionRationales: [
      { en: 'that is only the systolic peak, ignoring the longer diastolic phase', ar: 'هذه ذروة الانقباض فقط وتتجاهل طور الانبساط الأطول زمنياً' },
      { en: 'that is only the diastolic trough, underestimating average perfusion pressure', ar: 'هذا قاع الانبساط فقط ويقلل من تقدير متوسط ضغط التروية' },
      { en: 'a simple midpoint overweights systole, though diastole lasts longer', ar: 'نقطة المنتصف البسيطة تبالغ في وزن الانقباض رغم أن الانبساط أطول' },
      { en: 'Correct — diastolic plus one-third of pulse pressure gives this average', ar: 'صحيح — الانبساطي زائد ثلث ضغط النبض يعطي هذا المتوسط التقريبي' },
    ],
  },
  'q-L02-017-05': {
    vignette: { en: 'A large-armed patient gets a surprisingly high clinic reading today.', ar: 'مريض كبير الذراع يحصل اليوم على قراءة عيادة عالية بشكل مفاجئ.' },
    optionRationales: [
      { en: 'Correct — extra pressure is needed to compress the artery through the small cuff', ar: 'صحيح — يلزم ضغط إضافي لضغط الشريان عبر الكم الصغير جداً' },
      { en: 'undersizing inflates rather than lowers the measured value obtained', ar: 'صغر الحجم يرفع القيمة المقاسة ولا يخفضها كما هو مذكور' },
      { en: 'cuff size directly affects accuracy, so error is definitely expected', ar: 'حجم الكم يؤثر مباشرة في الدقة لذا الخطأ متوقع بالتأكيد' },
      { en: 'the pulse remains palpable; only the pressure estimate is distorted', ar: 'يبقى النبض محسوساً والذي يتشوه هو تقدير الضغط فقط' },
    ],
  },
  'q-L02-017-06': {
    vignette: { en: 'Weeks after starting a new antihypertensive, a dry cough persists nightly.', ar: 'بعد أسابيع من بدء خافض ضغط جديد يستمر سعال جاف ليلاً.' },
    optionRationales: [
      { en: 'suppressing the cough hides a drug effect without solving its cause', ar: 'كتم السعال يخفي تأثير الدواء دون حل سببه الحقيقي' },
      { en: 'Correct — this recognised bradykinin-related effect may need a substitute drug prescribed', ar: 'صحيح — هذا التأثير المعروف المرتبط بالبراديكينين قد يحتاج دواءً بديلاً موصوفاً' },
      { en: 'raising the dose would likely worsen cough and hypotension risk', ar: 'رفع الجرعة يرجح أن يفاقم السعال وخطر هبوط الضغط' },
      { en: 'fluid restriction does nothing for a drug-induced airway cough', ar: 'تقييد السوائل لا يفيد سعال مجرى هواء سببه الدواء' },
    ],
  },
  'q-L02-017-07': {
    vignette: { en: 'An older patient feels dizzy two minutes after standing up.', ar: 'مريض مسن يشعر بالدوخة بعد دقيقتين من الوقوف من السرير.' },
    optionRationales: [
      { en: 'the standing value fell, so this is not sustained hypertension', ar: 'قيمة الوقوف انخفضت فهذا ليس ارتفاع ضغط مستمراً أصلاً' },
      { en: 'a symptomatic systolic fall of this size is never normal', ar: 'انخفاض انقباضي مصحوب بأعراض بهذا الحجم ليس طبيعياً أبداً' },
      { en: 'nothing here points to glucose; the trigger was standing up', ar: 'لا شيء هنا يشير للجلوكوز فالمحفز كان الوقوف من الاستلقاء' },
      { en: 'Correct — the postural drop fits orthostatic hypotension; assess causes and fall risk', ar: 'صحيح — الهبوط الوضعي يناسب هبوط الضغط الانتصابي فقيم الأسباب وخطر السقوط' },
    ],
  },
  'q-L02-017-08': {
    vignette: { en: 'A deteriorating patient has cold mottled limbs and barely palpable pulses.', ar: 'مريض متدهور أطرافه باردة مرقطة ونبضه بالكاد محسوس باليد.' },
    optionRationales: [
      { en: 'slow refill with mottling is the opposite of healthy circulation', ar: 'بطء الامتلاء مع الترقط عكس الدورة الدموية الصحية تماماً' },
      { en: 'Correct — vasoconstriction and low output starve the periphery, suggesting shock', ar: 'صحيح — تضيق الأوعية وانخفاض النتاج يجوعان الأطراف ويشيران إلى صدمة' },
      { en: 'fluid excess usually gives warm oedema, not cold mottled skin', ar: 'زيادة السوائل تعطي عادة وذمة دافئة لا جلداً بارداً مرقطاً' },
      { en: 'skin, refill and pulse findings together cannot blame a thermometer', ar: 'علامات الجلد والامتلاء والنبض معاً لا يمكن لوم مقياس حرارة عليها' },
    ],
  },
  'q-L02-017-09': {
    vignette: { en: 'A patient who feels well asks why untreated hypertension still matters.', ar: 'مريض يشعر أنه بخير يسأل لماذا يهم ارتفاع الضغط غير المعالج.' },
    optionRationales: [
      { en: 'Correct — years of pressure injure small vessels in kidney, brain and retina', ar: 'صحيح — سنوات من الضغط تؤذي الأوعية الصغيرة في الكلى والدماغ والشبكية' },
      { en: 'damage is gradual vessel injury, not instant total loss of supply', ar: 'الضرر إصابة وعائية تدريجية لا فقدان فوري كامل للإمداد الدموي' },
      { en: 'valves are not the main target; arterioles throughout organs are', ar: 'الصمامات ليست الهدف الرئيسي بل الشرينات في كل الأعضاء' },
      { en: 'capillaries are damaged over years, not erased within a day', ar: 'الشعيرات تتضرر عبر سنوات ولا تُمحى خلال يوم واحد' },
    ],
  },
  'q-L02-017-10': {
    vignette: { en: 'A hypotensive patient barely makes urine over the last hour.', ar: 'مريض منخفض الضغط بالكاد ينتج بولاً خلال الساعة الماضية.' },
    optionRationales: [
      { en: 'oral fluids are far too slow when organ perfusion is failing', ar: 'السوائل الفموية بطيئة جداً عندما تفشل تروية الأعضاء الحيوية' },
      { en: 'oliguria with low perfusion pressure signals kidney injury beginning', ar: 'قلة البول مع انخفاض ضغط التروية تشير لبدء إصابة الكلى' },
      { en: 'Correct — low mean pressure plus oliguria demands urgent escalation and perfusion restoration', ar: 'صحيح — انخفاض متوسط الضغط مع قلة البول يتطلب تصعيداً عاجلاً واستعادة التروية' },
      { en: 'sleep never explains oliguria alongside a dangerously low pressure', ar: 'النوم لا يفسر أبداً قلة البول مع ضغط منخفض خطير' },
    ],
  },
  'q-L02-017-11': {
    vignette: { en: 'Weakness and peaked T waves appear in a patient taking potassium.', ar: 'يظهر ضعف وموجات T مدببة عند مريض يتناول مكمل بوتاسيوم.' },
    optionRationales: [
      { en: 'low potassium flattens T waves rather than peaking them sharply', ar: 'انخفاض البوتاسيوم يسطح موجات T ولا يجعلها مدببة حادة' },
      { en: 'sodium excess does not produce this classic ECG pattern', ar: 'زيادة الصوديوم لا تنتج نمط تخطيط القلب الكلاسيكي هذا' },
      { en: 'Correct — reduced aldosterone retains potassium, and supplements add to the load', ar: 'صحيح — انخفاض الألدوستيرون يحتجز البوتاسيوم والمكملات تزيد الحمل عليه' },
      { en: 'calcium excess shortens intervals instead of peaking T waves', ar: 'زيادة الكالسيوم تقصر الفترات بدلاً من جعل موجات T مدببة' },
    ],
  },
  'q-L02-017-12': {
    vignette: { en: 'By evening, a shop worker\'s varicose legs ache and swell.', ar: 'بحلول المساء تؤلم ساقا عامل متجر مصابتان بالدوالي وتنتفخان.' },
    optionRationales: [
      { en: 'arterial blockage causes pale painful feet, not evening venous swelling', ar: 'انسداد الشرايين يسبب قدمين شاحبتين مؤلمتين لا تورماً وريدياً مسائياً' },
      { en: 'Correct — incompetent valves let blood pool, raising venous pressure and oedema', ar: 'صحيح — الصمامات غير الكفؤة تسمح بتجمع الدم فترفع الضغط الوريدي والوذمة' },
      { en: 'the heart pumps all day; gravity and valves explain evenings', ar: 'القلب يضخ طوال اليوم والجاذبية والصمامات تفسران أعراض المساء' },
      { en: 'lymphatic enlargement is not the mechanism behind varicose heaviness', ar: 'تضخم الأوعية اللمفية ليس آلية ثقل الدوالي في الساقين' },
    ],
  },
  // quiz-NV-L02-018 — Blood: Composition, Cells and Haemostasis
  'q-L02-018-01': {
    vignette: { en: 'A student asks what actually loads oxygen in the lungs.', ar: 'طالب يسأل ما الذي يحمل الأكسجين فعلياً في الرئتين.' },
    optionRationales: [
      { en: 'Correct — haem iron binds oxygen for transport inside red cells', ar: 'صحيح — حديد الهيم يرتبط بالأكسجين لنقله داخل خلايا الدم الحمراء' },
      { en: 'platelets plug vessel leaks; they carry no oxygen at all', ar: 'الصفائح تسد تسربات الأوعية ولا تحمل أي أكسجين إطلاقاً' },
      { en: 'albumin maintains oncotic pressure and carries other substances instead', ar: 'الألبومين يحافظ على الضغط الجرمي ويحمل مواد أخرى بدلاً' },
      { en: 'white cells defend against infection rather than transporting oxygen', ar: 'خلايا الدم البيضاء تدافع ضد العدوى لا تنقل الأكسجين' },
    ],
  },
  'q-L02-018-02': {
    vignette: { en: 'A small cut stops bleeding after a plug forms quickly.', ar: 'جرح صغير يتوقف نزيفه بعد تكون سدادة بسرعة في الجلد.' },
    optionRationales: [
      { en: 'neutrophils engulf microbes; they do not form the initial plug', ar: 'العدلات تبتلع الميكروبات ولا تكون السدادة الأولية لوقف النزيف' },
      { en: 'lymphocytes drive immune responses, not mechanical sealing of vessels', ar: 'اللمفاويات تقود الاستجابات المناعية لا الإغلاق الميكانيكي للأوعية' },
      { en: 'Correct — megakaryocyte fragments adhere and aggregate at damaged vessel walls', ar: 'صحيح — شظايا الخلايا النواء تلتصق وتتجمع عند جدران الأوعية المتضررة' },
      { en: 'eosinophils respond to parasites and allergy, not clot plugs', ar: 'الحمضات تستجيب للطفيليات والحساسية لا لسدادات التجلط الدموية' },
    ],
  },
  'q-L02-018-03': {
    vignette: { en: 'At altitude, the body boosts red cell production over weeks.', ar: 'في المرتفعات يعزز الجسم إنتاج خلايا الدم الحمراء عبر أسابيع.' },
    optionRationales: [
      { en: 'the liver stores iron but does not make this hormone', ar: 'الكبد يخزن الحديد لكنه لا يصنع هذا الهرمون المنظم' },
      { en: 'Correct — renal cells sense hypoxia and release erythropoietin to marrow', ar: 'صحيح — خلايا الكلى تستشعر نقص الأكسجين وتطلق الإريثروبويتين للنخاع' },
      { en: 'the pancreas regulates glucose with insulin and glucagon instead', ar: 'البنكرياس ينظم الجلوكوز بالإنسولين والجلوكاجون بدلاً من ذلك' },
      { en: 'the spleen filters old red cells rather than stimulating production', ar: 'الطحال يرشح خلايا الدم الحمراء القديمة لا يحفز إنتاجها' },
    ],
  },
  'q-L02-018-04': {
    vignette: { en: 'A warfarin patient\'s clinic visit centres on one blood test.', ar: 'زيارة عيادة لمريض وارفارين تتمحور حول تحليل دم واحد.' },
    optionRationales: [
      { en: 'platelet number says nothing about warfarin\'s clotting-factor effect', ar: 'عدد الصفائح لا يقول شيئاً عن تأثير الوارفارين بعوامل التجلط' },
      { en: 'Correct — it standardises prothrombin time, which warfarin deliberately prolongs', ar: 'صحيح — يوحد زمن البروثرومبين الذي يطيله الوارفارين عمداً لمنع التجلط' },
      { en: 'haematocrit measures red cell proportion, unrelated to anticoagulation', ar: 'الهيماتوكريت يقيس نسبة الخلايا الحمراء ولا علاقة له بمضاد التجلط' },
      { en: 'sedimentation rate tracks inflammation, not warfarin intensity', ar: 'سرعة الترسيب تتبع الالتهاب لا شدة تأثير الوارفارين' },
    ],
  },
  'q-L02-018-05': {
    vignette: { en: 'A pale, tired patient has a racing pulse at rest.', ar: 'مريض شاحب متعب نبضه متسارع وهو في حالة راحة.' },
    optionRationales: [
      { en: 'Correct — faster output compensates when each litre carries less oxygen', ar: 'صحيح — نتاج أسرع يعوض عندما يحمل كل لتر أكسجيناً أقل' },
      { en: 'platelet excess would not drive resting tachycardia like this', ar: 'زيادة الصفائح لن تسبب تسارع قلب راحة بهذا الشكل' },
      { en: 'albumin level does not explain compensatory tachycardia in anaemia', ar: 'مستوى الألبومين لا يفسر تسارع القلب التعويضي في فقر الدم' },
      { en: 'a resting racing pulse with pallor is compensation, not normality', ar: 'نبض راحة متسارع مع شحوب تعويض وليس حالة طبيعية' },
    ],
  },
  'q-L02-018-06': {
    vignette: { en: 'A chemotherapy patient spikes a fever with almost no neutrophils.', ar: 'مريض علاج كيميائي ترتفع حرارته مع غياب شبه كامل للعدلات.' },
    optionRationales: [
      { en: 'masking fever and waiting lets unopposed infection advance unchecked', ar: 'إخفاء الحرارة والانتظار يتركان عدوى بلا مقاومة تتقدم' },
      { en: 'home rest delays treatment while sepsis can accelerate within hours', ar: 'الراحة بالمنزل تؤخر العلاج بينما الإنتان قد يتسارع خلال ساعات' },
      { en: 'Correct — fever without neutrophils is neutropenic sepsis until proven otherwise', ar: 'صحيح — الحرارة دون عدلات إنتان قلة عدلات حتى يثبت العكس' },
      { en: 'cultures are taken, but antibiotics must not await results', ar: 'تؤخذ المزارع لكن المضادات الحيوية يجب ألا تنتظر النتائج' },
    ],
  },
  'q-L02-018-07': {
    vignette: { en: 'An emergency transfusion starts before the patient\'s group is known.', ar: 'يبدأ نقل دم طارئ قبل معرفة فصيلة دم المريض.' },
    optionRationales: [
      { en: 'AB cells carry both antigens and would react in others', ar: 'خلايا AB تحمل المستضدين وستتفاعل عند نقلها لآخرين' },
      { en: 'B antigen on those cells could trigger a recipient reaction', ar: 'مستضد B على تلك الخلايا قد يثير تفاعلاً عند المتلقي' },
      { en: 'A antigen plus Rh positivity risks reaction and sensitisation', ar: 'مستضد A مع إيجابية Rh يخاطر بالتفاعل والتحسس المناعي' },
      { en: 'Correct — no A or B antigens and Rh negative avoids most reactions', ar: 'صحيح — غياب مستضدي A وB وسلبية Rh يتجنبان معظم التفاعلات' },
    ],
  },
  'q-L02-018-08': {
    vignette: { en: 'Minutes into a transfusion: fever, back pain, falling pressure.', ar: 'بعد دقائق من نقل الدم: حرارة وألم ظهر وانخفاض ضغط.' },
    optionRationales: [
      { en: 'Correct — stopping the unit halts incompatible cells while saline keeps access', ar: 'صحيح — إيقاف الوحدة يوقف الخلايا غير المتوافقة والمحلول الملحي يحفظ المنفذ' },
      { en: 'slowing continues infusing cells that may be destroying themselves', ar: 'الإبطاء يستمر في ضخ خلايا قد تكون تدمر نفسها' },
      { en: 'an antiemetic ignores a potentially fatal haemolytic reaction unfolding', ar: 'مضاد القيء يتجاهل تفاعل انحلال دم قد يكون قاتلاً' },
      { en: 'removing access loses the route needed for emergency treatment', ar: 'إزالة المنفذ تفقد الطريق اللازم للعلاج الطارئ الفوري' },
    ],
  },
  'q-L02-018-09': {
    vignette: { en: 'A jaundiced patient bruises after the lightest knock at home.', ar: 'مريض مصفر يتكدم بعد أخف صدمة في المنزل يومياً.' },
    optionRationales: [
      { en: 'white cells fight infection; they do not make clotting factors', ar: 'خلايا الدم البيضاء تحارب العدوى ولا تصنع عوامل التجلط' },
      { en: 'extra platelets would favour clotting, not easy bruising here', ar: 'صفائح إضافية تفضل التجلط لا سهولة التكدم هنا أبداً' },
      { en: 'Correct — failing hepatocytes synthesise too few clotting factors for haemostasis', ar: 'صحيح — خلايا الكبد الفاشلة تصنع عوامل تجلط أقل مما يكفي للإرقاء' },
      { en: 'albumin usually falls in liver failure and does not clot', ar: 'الألبومين ينخفض عادة في فشل الكبد ولا يسبب التجلط' },
    ],
  },
  'q-L02-018-10': {
    vignette: { en: 'A malnourished patient develops generalised swelling with low albumin.', ar: 'مريض سيئ التغذية يصاب بتورم عام مع انخفاض الألبومين.' },
    optionRationales: [
      { en: 'more red cells thicken blood; they do not leak fluid', ar: 'خلايا حمراء أكثر تثخن الدم ولا تسرب السوائل للأنسجة' },
      { en: 'Correct — less oncotic pull lets water escape vessels into tissues', ar: 'صحيح — جذب جرمي أقل يسمح للماء بالهروب من الأوعية للأنسجة' },
      { en: 'platelet adhesion seals leaks rather than causing widespread oedema', ar: 'التصاق الصفائح يسد التسربات لا يسبب وذمة منتشرة بالجسم' },
      { en: 'high haematocrit concentrates cells, opposite of this fluid shift', ar: 'هيماتوكريت عال يركز الخلايا عكس تحول السوائل هذا' },
    ],
  },
  'q-L02-018-11': {
    vignette: { en: 'A warfarin patient arrives with a nosebleed that will not stop.', ar: 'مريض وارفارين يصل برعاف لا يتوقف رغم الضغط عليه.' },
    optionRationales: [
      { en: 'heat dilates vessels and would worsen active nasal bleeding', ar: 'الحرارة توسع الأوعية وستفاقم نزيف الأنف النشط حالياً' },
      { en: 'another dose deepens anticoagulation during active bleeding dangerously', ar: 'جرعة أخرى تعمق مضاد التجلط أثناء نزيف نشط بشكل خطير' },
      { en: 'increasing anticoagulation is the opposite of what bleeding needs', ar: 'زيادة مضاد التجلط عكس ما يحتاجه النزيف النشط تماماً' },
      { en: 'Correct — withholding and urgent review allow reversal decisions before harm escalates', ar: 'صحيح — الحجب والمراجعة العاجلة يسمحان بقرارات عكس التأثير قبل تصاعد الضرر' },
    ],
  },
  'q-L02-018-12': {
    vignette: { en: 'A dialysis patient is anaemic despite adequate iron stores.', ar: 'مريض غسيل كلى مصاب بفقر دم رغم مخزون حديد كاف.' },
    optionRationales: [
      { en: 'albumin loss does not stop marrow making red cells', ar: 'فقد الألبومين لا يوقف النخاع عن صنع خلايا حمراء' },
      { en: 'vitamin excess does not cause this normocytic anaemia pattern', ar: 'زيادة الفيتامين لا تسبب نمط فقر الدم سوي الخلايا هذا' },
      { en: 'platelet destruction affects clotting, not red cell production here', ar: 'تدمير الصفائح يؤثر بالتجلط لا بإنتاج الخلايا الحمراء هنا' },
      { en: 'Correct — failing kidneys underproduce erythropoietin, so marrow output falls', ar: 'صحيح — الكلى الفاشلة تقلل إنتاج الإريثروبويتين فينخفض نتاج النخاع العظمي' },
    ],
  },
  // quiz-NV-L02-019 — The Respiratory System: Airways and the Mechanics of Breathing
  'q-L02-019-01': {
    vignette: { en: 'After a seizure on the floor, vomit is aspirated lying supine.', ar: 'بعد نوبة صرع على الأرض يُستنشق القيء أثناء الاستلقاء.' },
    optionRationales: [
      { en: 'the larynx guards entry; aspirate passing it travels further down', ar: 'الحنجرة تحرس المدخل والشفط العابر لها يسافر أبعد للأسفل' },
      { en: 'the left bronchus is narrower and more horizontal, less favoured', ar: 'القصبة اليسرى أضيق وأكثر أفقية فهي أقل تفضيلاً للشفط' },
      { en: 'material rarely lodges in the wide trachea itself', ar: 'نادراً ما تستقر المادة في الرغامى الواسعة نفسها' },
      { en: 'Correct — its wider, more vertical path lets aspirate follow gravity rightward', ar: 'صحيح — مسارها الأوسع والأكثر عمودية يجعل الشفط يتبع الجاذبية يميناً' },
    ],
  },
  'q-L02-019-02': {
    vignette: { en: 'A premature baby\'s alveoli keep collapsing between breaths.', ar: 'حويصلات طفل خديج تستمر بالانهيار بين الأنفاس المتتالية.' },
    optionRationales: [
      { en: 'goblet cells make airway mucus, not alveolar surfactant', ar: 'الخلايا الكأسية تصنع مخاط مجرى الهواء لا فاعل سطح الحويصلات' },
      { en: 'type I cells form the thin exchange wall instead', ar: 'خلايا النوع الأول تكون جدار التبادل الرقيق بدلاً من ذلك' },
      { en: 'macrophages clear debris and microbes from alveolar spaces', ar: 'البلاعم تنظف الحطام والميكروبات من الفراغات الحويصلية الهوائية' },
      { en: 'Correct — type II pneumocytes secrete surfactant lowering alveolar surface tension', ar: 'صحيح — خلايا النوع الثاني تفرز فاعل سطح يخفض توتر الحويصلات' },
    ],
  },
  'q-L02-019-03': {
    vignette: { en: 'At rest, each breath out happens without conscious effort.', ar: 'في الراحة يحدث كل زفير دون أي جهد واعٍ مقصود.' },
    optionRationales: [
      { en: 'external intercostals lift ribs for inspiration, not quiet expiration', ar: 'العضلات بين الضلوع الخارجية ترفع الضلوع للشهيق لا للزفير الهادئ' },
      { en: 'diaphragm contraction draws air in; expiration follows its relaxation', ar: 'انقباض الحجاب الحاجز يسحب الهواء والزفير يتبع ارتخاءه' },
      { en: 'Correct — elastic recoil and surface tension expel air passively at rest', ar: 'صحيح — الارتداد المرن والتوتر السطحي يطردان الهواء سلبياً في الراحة' },
      { en: 'abdominal muscles join only during forced expiration efforts', ar: 'عضلات البطن تنضم فقط أثناء جهود الزفير القسري الشديد' },
    ],
  },
  'q-L02-019-04': {
    vignette: { en: 'A spirometry student asks which volume the trace cannot show.', ar: 'طالب قياس تنفس يسأل أي حجم لا يظهره الرسم البياني.' },
    optionRationales: [
      { en: 'tidal volume is the ordinary breath the spirometer records easily', ar: 'الحجم المدّي هو النفس العادي الذي يسجله المقياس بسهولة' },
      { en: 'Correct — air remaining after maximal expiration never reaches the spirometer', ar: 'صحيح — الهواء المتبقي بعد أقصى زفير لا يصل أبداً للمقياس' },
      { en: 'inspiratory reserve is extra inhaled air the device captures', ar: 'احتياطي الشهيق هواء مستنشق إضافي يلتقطه الجهاز بسهولة' },
      { en: 'expiratory reserve is extra exhaled air the device captures', ar: 'احتياطي الزفير هواء مزفور إضافي يلتقطه الجهاز بسهولة' },
    ],
  },
  'q-L02-019-05': {
    vignette: { en: 'A tachypnoeic patient takes small frequent breaths on the ward.', ar: 'مريض متسارع التنفس يأخذ أنفاساً صغيرة متكررة في الجناح.' },
    optionRationales: [
      { en: 'that ignores multiplying breath size by breaths each minute', ar: 'هذا يتجاهل ضرب حجم النفس بعدد الأنفاس كل دقيقة' },
      { en: 'Correct — rate multiplied by tidal volume gives this minute ventilation', ar: 'صحيح — المعدل مضروباً بالحجم المدّي يعطي تهوية الدقيقة هذه' },
      { en: 'that would require far larger breaths than those observed', ar: 'هذا يتطلب أنفاساً أكبر بكثير من الأنفاس الملاحظة فعلياً' },
      { en: 'the multiplication yields more than this underestimated figure', ar: 'عملية الضرب تعطي أكثر من هذا الرقم المنقوص التقدير' },
    ],
  },
  'q-L02-019-06': {
    vignette: { en: 'Climbing stairs leaves a fibrosis patient gasping despite clear airways.', ar: 'صعود الدرج يترك مريض تليف يلهث رغم مجاري هواء صافية.' },
    optionRationales: [
      { en: 'Correct — stiff scarred lungs need much more work to expand', ar: 'صحيح — رئتان متندبتان متيبستان تحتاجان عملاً أكبر بكثير للتمدد والامتلاء' },
      { en: 'easy overinflation describes emphysema, the opposite mechanical problem', ar: 'فرط الانتفاخ السهل يصف الانتفاخ الرئوي المشكلة الميكانيكية المعاكسة' },
      { en: 'surfactant loss collapses alveoli; fibrosis stiffens the interstitium itself', ar: 'فقد فاعل السطح ينهار الحويصلات والتليف ييبس النسيج الخلالي نفسه' },
      { en: 'dead space change is not why stiff lungs exhaust him', ar: 'تغير الحيز الميت ليس سبب إرهاق الرئتين المتيبستين له' },
    ],
  },
  'q-L02-019-07': {
    vignette: { en: 'An emphysema patient instinctively breathes out through pursed lips.', ar: 'مريض انتفاخ رئوي يزفر غريزياً عبر شفتين مضمومتين ببطء.' },
    optionRationales: [
      { en: 'surface area loss is the disease, not the technique\'s benefit', ar: 'فقد مساحة السطح هو المرض لا فائدة التقنية التنفسية' },
      { en: 'trapping more air worsens hyperinflation rather than relieving breathlessness', ar: 'احتجاز هواء أكثر يفاقم فرط الانتفاخ لا يخفف ضيق النفس' },
      { en: 'Correct — back pressure splints floppy airways open so air escapes', ar: 'صحيح — ضغط راجع يسند المجاري المرتخية مفتوحة فيهرب الهواء المحتجز' },
      { en: 'diaphragm still contracts for inspiration during pursed-lip breathing', ar: 'الحجاب الحاجز ما زال ينقبض للشهيق أثناء التنفس بالشفتين' },
    ],
  },
  'q-L02-019-08': {
    vignette: { en: 'A chronic carbon dioxide retainer\'s breathing drive is discussed.', ar: 'تُناقش دافعية التنفس عند محتجز مزمن لثاني أكسيد الكربون.' },
    optionRationales: [
      { en: 'central receptors adapt to chronic high carbon dioxide levels', ar: 'المستقبلات المركزية تتكيف مع مستويات ثاني أكسيد كربون عالية مزمنة' },
      { en: 'Correct — carotid and aortic bodies sensing low oxygen drive breathing', ar: 'صحيح — أجسام سباتية وأبهرية تستشعر انخفاض الأكسجين تقود التنفس هنا' },
      { en: 'stretch receptors limit overinflation; they do not drive rate', ar: 'مستقبلات التمدد تحد فرط الانتفاخ ولا تقود معدل التنفس' },
      { en: 'juxtacapillary receptors signal congestion, not the main breathing drive', ar: 'المستقبلات المجاورة للشعيرات تشير للاحتقان لا لدافعية التنفس الرئيسية' },
    ],
  },
  'q-L02-019-09': {
    vignette: { en: 'An asthma patient\'s wheeze suddenly disappears while distress worsens.', ar: 'صفير مريض ربو يختفي فجأة بينما يزداد ضيقه التنفسي.' },
    optionRationales: [
      { en: 'Correct — near-closed airways move too little air to generate wheeze', ar: 'صحيح — مجاري شبه مغلقة تحرك هواء أقل من توليد صفير' },
      { en: 'loud wheeze at least proves air is still moving', ar: 'صفير عال يثبت على الأقل أن الهواء ما زال يتحرك' },
      { en: 'clear sputum with cough is not an emergency sign', ar: 'بلغم صاف مع سعال ليس علامة طارئة بحد ذاته' },
      { en: 'comfortable speech at that rate suggests far less danger', ar: 'كلام مريح بهذا المعدل يشير لخطر أقل بكثير' },
    ],
  },
  'q-L02-019-10': {
    vignette: { en: 'A weak-cough patient relies on airway clearance between physiotherapy sessions.', ar: 'مريض سعاله ضعيف يعتمد على تصفية مجرى الهواء بين جلسات العلاج.' },
    optionRationales: [
      { en: 'oxygen crosses alveoli into blood, not via cilia', ar: 'الأكسجين يعبر الحويصلات للدم لا عبر الأهداب التنفسية' },
      { en: 'surfactant comes from type II cells, not the escalator', ar: 'فاعل السطح يأتي من خلايا النوع الثاني لا المصعد الهدبي' },
      { en: 'Correct — cilia sweep mucus upward when cough cannot clear it', ar: 'صحيح — الأهداب تكنس المخاط لأعلى عندما يعجز السعال عن تصفيته' },
      { en: 'the medulla sets breathing rate, not mucus transport', ar: 'البصلة تضبط معدل التنفس لا نقل المخاط لأعلى' },
    ],
  },
  'q-L02-019-11': {
    vignette: { en: 'Thick crusting secretions trouble a new tracheostomy patient daily.', ar: 'إفرازات سميكة متقشرة تزعج مريض فغر رغامى جديد يومياً.' },
    optionRationales: [
      { en: 'alveolar surfactant production continues regardless of the tube', ar: 'إنتاج فاعل سطح الحويصلات يستمر بغض النظر عن الأنبوب' },
      { en: 'bypassing the nose removes filtration rather than improving it', ar: 'تجاوز الأنف يزيل الترشيح ولا يحسنه كما هو مذكور' },
      { en: 'a short tube actually reduces dead space volume', ar: 'أنبوب قصير يقلل فعلياً حجم الحيز الميت التنفسي' },
      { en: 'Correct — unconditioned air dries secretions without nasal warming and humidifying', ar: 'صحيح — هواء غير مهيأ يجفف الإفرازات دون تدفئة وترطيب أنفي' },
    ],
  },
  'q-L02-019-12': {
    vignette: { en: 'After morphine, a post-operative patient barely breathes and desaturates.', ar: 'بعد المورفين مريض بعد جراحة بالكاد يتنفس وينخفض تشبعه.' },
    optionRationales: [
      { en: 'Correct — holding opioid, supporting ventilation and escalating treats respiratory depression', ar: 'صحيح — إيقاف الأفيوني ودعم التهوية والتصعيد يعالج تثبيط التنفس' },
      { en: 'more opioid deepens medullary depression and could stop breathing', ar: 'أفيوني أكثر يعمق تثبيط البصلة وقد يوقف التنفس تماماً' },
      { en: 'waiting an hour risks arrest from progressive hypoventilation', ar: 'انتظار ساعة يخاطر بتوقف من نقص تهوية متقدم' },
      { en: 'fluids and sitting up do not reverse opioid depression', ar: 'سوائل وجلوس لا يعكسان تثبيط التنفس بالأفيونيات أبداً' },
    ],
  },
  // quiz-NV-L02-020 — Gas Exchange and Oxygen Transport
  'q-L02-020-01': {
    vignette: { en: 'A student wonders why oxygen falls before carbon dioxide rises.', ar: 'طالب يتساءل لماذا ينخفض الأكسجين قبل ارتفاع ثاني أكسيد الكربون.' },
    optionRationales: [
      { en: 'carbon monoxide binds haemoglobin; it is not this comparison', ar: 'أول أكسيد الكربون يرتبط بالهيموغلوبين وليس هذه المقارنة المقصودة' },
      { en: 'nitrogen is inert and barely participates in gas exchange', ar: 'النيتروجين خامل وبالكاد يشارك في تبادل الغازات التنفسي' },
      { en: 'Correct — far greater solubility lets carbon dioxide cross membranes rapidly', ar: 'صحيح — ذوبانية أكبر بكثير تسمح لثاني أكسيد الكربون بعبور الأغشية بسرعة' },
      { en: 'helium is a therapeutic carrier gas, not metabolically produced', ar: 'الهيليوم غاز حامل علاجي لا ينتجه الأيض في الجسم' },
    ],
  },
  'q-L02-020-02': {
    vignette: { en: 'Severe anaemia leaves saturation normal yet tissues stay starved.', ar: 'فقر دم شديد يترك التشبع طبيعياً لكن الأنسجة تبقى جائعة.' },
    optionRationales: [
      { en: 'that share describes carbon dioxide carriage as bicarbonate instead', ar: 'تلك الحصة تصف حمل ثاني أكسيد الكربون كبيكربونات بدلاً' },
      { en: 'half carriage would make dissolved oxygen far more important', ar: 'حمل النصف يجعل الأكسجين المذاب أهم بكثير مما هو' },
      { en: 'Correct — nearly all oxygen rides haemoglobin; little dissolves in plasma', ar: 'صحيح — تقريباً كل الأكسجين يركب الهيموغلوبين وقليل يذوب بالبلازما' },
      { en: 'that small share is far below haemoglobin-bound oxygen carriage', ar: 'تلك الحصة الصغيرة أقل بكثير من حمل الهيموغلوبين للأكسجين' },
    ],
  },
  'q-L02-020-03': {
    vignette: { en: 'A ventilated patient\'s gas is checked for ventilation adequacy.', ar: 'يُفحص غاز مريض مهوى لتقييم كفاية التهوية لديه.' },
    optionRationales: [
      { en: 'arterial oxygen reflects oxygenation, influenced by many other factors', ar: 'أكسجين الشرايين يعكس الأكسجة متأثراً بعوامل أخرى كثيرة' },
      { en: 'Correct — arterial carbon dioxide mirrors alveolar air movement most directly', ar: 'صحيح — ثاني أكسيد كربون الشرايين يعكس حركة هواء الحويصلات مباشرة' },
      { en: 'saturation shows haemoglobin loading, not how well air moves', ar: 'التشبع يظهر تحميل الهيموغلوبين لا مدى حركة الهواء' },
      { en: 'haemoglobin amount affects content, not alveolar ventilation itself', ar: 'كمية الهيموغلوبين تؤثر بالمحتوى لا بتهوية الحويصلات نفسها' },
    ],
  },
  'q-L02-020-04': {
    vignette: { en: 'Red cells convert most waste gas for transport to lungs.', ar: 'خلايا حمراء تحول معظم غاز الفضلات لنقله إلى الرئتين.' },
    optionRationales: [
      { en: 'carbonic acid is a brief intermediate, not the main carrier', ar: 'حمض الكربونيك وسيط قصير لا الناقل الرئيسي للغاز' },
      { en: 'only a small dissolved fraction sets the measured tension', ar: 'جزء مذاب صغير فقط يضبط التوتر المقاس بالتحليل' },
      { en: 'carbamino carriage on proteins is a secondary smaller share', ar: 'حمل الكاربامينو على البروتينات حصة ثانوية أصغر حجماً' },
      { en: 'Correct — bicarbonate formed in red cells carries the largest share', ar: 'صحيح — بيكربونات متكونة بالخلايا الحمراء تحمل الحصة الأكبر إطلاقاً' },
    ],
  },
  'q-L02-020-05': {
    vignette: { en: 'Feverish acidic muscle demands more oxygen during hard exercise.', ar: 'عضلة محمومة حمضية تطلب أكسجيناً أكثر أثناء تمرين شاق.' },
    optionRationales: [
      { en: 'Correct — heat, acid and carbon dioxide loosen haemoglobin\'s oxygen grip', ar: 'صحيح — حرارة وحمض وثاني أكسيد كربون ترخي قبضة الهيموغلوبين للأكسجين' },
      { en: 'left shift would trap oxygen exactly when tissue needs it', ar: 'إزاحة يسار تحبس الأكسجين تماماً عندما يحتاجه النسيج' },
      { en: 'temperature and pH definitely alter haemoglobin affinity measurably', ar: 'حرارة ودرجة حموضة تغيران بالتأكيد ألفة الهيموغلوبين بشكل قابل للقياس' },
      { en: 'the sigmoid shape persists; only its position shifts', ar: 'الشكل السيني يبقى والذي يتغير هو موضعه فقط' },
    ],
  },
  'q-L02-020-06': {
    vignette: { en: 'After a house fire, saturation looks fine but confusion deepens.', ar: 'بعد حريق منزل يبدو التشبع جيداً لكن التشوش يتعمق.' },
    optionRationales: [
      { en: 'blood loss anaemia would not follow smoke exposure pattern', ar: 'فقر دم فقد الدم لن يتبع نمط التعرض للدخان' },
      { en: 'Correct — carbon monoxide occupies haemoglobin and blocks tissue oxygen delivery', ar: 'صحيح — أول أكسيد الكربون يشغل الهيموغلوبين ويمنع توصيل أكسجين الأنسجة' },
      { en: 'anxiety alone cannot explain confusion after smoke inhalation', ar: 'قلق وحده لا يفسر تشوشاً بعد استنشاق الدخان الكثيف' },
      { en: 'shunt would lower arterial oxygen and usually saturation too', ar: 'تحويلة تخفض أكسجين الشرايين وعادة التشبع أيضاً معه' },
    ],
  },
  'q-L02-020-07': {
    vignette: { en: 'Consolidated lung stays hypoxic despite a high-flow oxygen mask.', ar: 'رئة متكثفة تبقى ناقصة الأكسجين رغم قناع أكسجين عالي التدفق.' },
    optionRationales: [
      { en: 'fibrotic thickening is chronic diffusion disease, not acute consolidation', ar: 'تسمك تليفي مرض انتشار مزمن لا تكثف حاد بالرئة' },
      { en: 'sedation hypoventilation raises carbon dioxide and responds to ventilation', ar: 'نقص تهوية التخدير يرفع ثاني أكسيد الكربون ويستجيب للتهوية' },
      { en: 'Correct — blood perfusing unventilated alveoli never meets inspired oxygen', ar: 'صحيح — دم يروي حويصلات غير مهواة لا يقابل أبداً أكسجين الشهيق' },
      { en: 'sea-level hospital air is not altitude-reduced inspired oxygen', ar: 'هواء مستشفى مستوى البحر ليس أكسجين شهيق منخفض الارتفاع' },
    ],
  },
  'q-L02-020-08': {
    vignette: { en: 'A shocked patient\'s finger probe gives an implausible reading.', ar: 'مجس إصبع مريض مصدوم يعطي قراءة غير معقولة سريرياً.' },
    optionRationales: [
      { en: 'mild fever does not destroy the pulsatile probe signal', ar: 'حرارة خفيفة لا تدمر إشارة المجس النابضة في الإصبع' },
      { en: 'Correct — cold poorly perfused fingers give weak unreliable oximetry signals', ar: 'صحيح — أصابع باردة ضعيفة التروية تعطي إشارات قياس تشبع غير موثوقة' },
      { en: 'a normal breathing rate does not falsify oximetry', ar: 'معدل تنفس طبيعي لا يزيف قراءة قياس التشبع بالأكسجين' },
      { en: 'mild iron deficiency barely affects saturation measurement accuracy', ar: 'نقص حديد خفيف بالكاد يؤثر بدقة قياس تشبع الأكسجين' },
    ],
  },
  'q-L02-020-09': {
    vignette: { en: 'Stairs exhaust an anaemic patient whose arterial oxygen is normal.', ar: 'درج يرهق مريض فقر دم أكسجين شرايينه طبيعي تماماً.' },
    optionRationales: [
      { en: 'Correct — too little haemoglobin means low content despite normal tension', ar: 'صحيح — هيموغلوبين قليل جداً يعني محتوى منخفضاً رغم توتر طبيعي' },
      { en: 'membrane thickening would lower arterial oxygen tension itself', ar: 'تسمك الغشاء يخفض توتر أكسجين الشرايين نفسه مباشرة' },
      { en: 'carbon dioxide excretion is not impaired by anaemia alone', ar: 'إخراج ثاني أكسيد الكربون لا يضعفه فقر الدم وحده' },
      { en: 'bronchospasm causes wheeze and airflow obstruction, absent here', ar: 'تشنج قصبي يسبب صفيراً وانسداد تدفق هواء غائبين هنا' },
    ],
  },
  'q-L02-020-10': {
    vignette: { en: 'A COPD patient\'s saturation looks acceptable while carbon dioxide climbs.', ar: 'تشبع مريض انسداد رئوي يبدو مقبولاً بينما ثاني أكسيد الكربون يصعد.' },
    optionRationales: [
      { en: 'retaining carbon dioxide means hypoventilating, not hyperventilating at all', ar: 'احتجاز ثاني أكسيد الكربون يعني نقص تهوية لا فرطها' },
      { en: 'more oxygen may worsen retention without fixing ventilation', ar: 'أكسجين أكثر قد يفاقم الاحتجاز دون إصلاح التهوية نفسها' },
      { en: 'saturation and carbon dioxide measure different things; both can coexist', ar: 'التشبع وثاني أكسيد الكربون يقيسان شيئين مختلفين ويمكن اجتماعهما' },
      { en: 'Correct — oximetry cannot show carbon dioxide retention or ventilation failure', ar: 'صحيح — قياس التشبع لا يظهر احتجاز ثاني أكسيد الكربون أو فشل التهوية' },
    ],
  },
  'q-L02-020-11': {
    vignette: { en: 'Inside red cells, bicarbonate exits as another ion enters.', ar: 'داخل خلايا حمراء تخرج بيكربونات بينما يدخل أيون آخر.' },
    optionRationales: [
      { en: 'oxygen binding involves haem iron, not chloride replacement', ar: 'ارتباط الأكسجين يشمل حديد الهيم لا استبدال الكلوريد له' },
      { en: 'directions are reversed: bicarbonate leaves, chloride enters cell', ar: 'الاتجاهات معكوسة: بيكربونات تخرج وكلوريد يدخل الخلية الحمراء' },
      { en: 'chloride shifts for charge balance, not haemoglobin binding', ar: 'كلوريد يتحول لتوازن الشحنة لا للارتباط بالهيموغلوبين نفسه' },
      { en: 'Correct — chloride entry maintains neutrality so conversion keeps proceeding', ar: 'صحيح — دخول كلوريد يحافظ على الحياد فيستمر التحويل الكيميائي' },
    ],
  },
  'q-L02-020-12': {
    vignette: { en: 'Sudden breathlessness, low oxygen, but a clear chest film.', ar: 'ضيق نفس مفاجئ وأكسجين منخفض لكن صورة صدر صافية.' },
    optionRationales: [
      { en: 'Correct — clot blocks perfusion to ventilated units, mismatching ventilation-perfusion', ar: 'صحيح — جلطة تمنع تروية وحدات مهواة فتختل مطابقة التهوية بالتروية' },
      { en: 'pus-filled alveoli would show consolidation on the film', ar: 'حويصلات مليئة قيحاً تظهر تكثفاً في صورة الصدر' },
      { en: 'surfactant loss causes collapse visible as opacification radiographically', ar: 'فقد فاعل السطح يسبب انهياراً يظهر تعتيماً بالأشعة' },
      { en: 'sedation hypoventilation raises carbon dioxide with slow breathing', ar: 'نقص تهوية تخدير يرفع ثاني أكسيد الكربون مع تنفس بطيء' },
    ],
  },
  // quiz-NV-L02-021 — Arterial Blood Gas Analysis: Principles and Interpretation
  'q-L02-021-01': {
    vignette: { en: 'A student memorises the narrow arterial pH window enzymes need.', ar: 'طالب يحفظ نافذة حموضة الشرايين الضيقة التي تحتاجها الإنزيمات.' },
    optionRationales: [
      { en: 'Correct — values inside this band are neither acidaemia nor alkalaemia', ar: 'صحيح — قيم داخل هذا النطاق ليست حماضاً ولا قلاءً بالدم' },
      { en: 'that whole band sits below normal: it is acidaemia', ar: 'ذلك النطاق كله تحت الطبيعي فهو حماض دم واضح' },
      { en: 'that whole band sits above normal: it is alkalaemia', ar: 'ذلك النطاق كله فوق الطبيعي فهو قلاء دم واضح' },
      { en: 'such acidity is life-threatening, far outside physiological range', ar: 'حموضة كهذه مهددة للحياة وبعيدة جداً عن النطاق الفسيولوجي' },
    ],
  },
  'q-L02-021-02': {
    vignette: { en: 'An analyser prints several values from two direct measurements.', ar: 'محلل يطبع قيماً عدة من قياسين مباشرين فقط بالعينة.' },
    optionRationales: [
      { en: 'pH is measured directly by the analyser electrode', ar: 'درجة الحموضة تقاس مباشرة بقطب المحلل الكهربائي الخاص' },
      { en: 'Correct — bicarbonate is derived from measured pH and carbon dioxide', ar: 'صحيح — بيكربونات مشتقة من حموضة وثاني أكسيد كربون مقاسين' },
      { en: 'carbon dioxide tension is measured directly by its electrode', ar: 'توتر ثاني أكسيد الكربون يقاس مباشرة بقطبه الخاص' },
      { en: 'oxygen tension is measured directly, not calculated afterwards', ar: 'توتر الأكسجين يقاس مباشرة لا يحسب بعد التحليل' },
    ],
  },
  'q-L02-021-03': {
    vignette: { en: 'A gas syringe waits forgotten on a warm desk.', ar: 'محقنة غاز تنتظر منسية على مكتب دافئ بالمختبر.' },
    optionRationales: [
      { en: 'continuing metabolism acidifies the sample, lowering pH instead', ar: 'أيض مستمر يحمض العينة فيخفض درجة الحموضة بدلاً' },
      { en: 'cells consume oxygen and produce carbon dioxide, reversing both', ar: 'خلايا تستهلك أكسجين وتنتج ثاني أكسيد كربون فتعكس الاتجاهين' },
      { en: 'Correct — living cells keep metabolising, worsening gases beyond patient\'s state', ar: 'صحيح — خلايا حية تستمر بالأيض فتسوء الغازات عن حالة المريض' },
      { en: 'delay definitely changes values; prompt iced analysis protects accuracy', ar: 'تأخير يغير القيم بالتأكيد وتحليل سريع مبرد يحمي الدقة' },
    ],
  },
  'q-L02-021-04': {
    vignette: { en: 'An acidotic patient breathes fast with low bicarbonate measured.', ar: 'مريض حماضي يتنفس بسرعة مع بيكربونات منخفضة مقاسة بالدم.' },
    optionRationales: [
      { en: 'respiratory acidosis needs high carbon dioxide as primary change', ar: 'حماض تنفسي يحتاج ثاني أكسيد كربون عالياً كتغير أولي' },
      { en: 'Correct — low pH with low bicarbonate is primary metabolic acidosis', ar: 'صحيح — حموضة منخفضة مع بيكربونات منخفضة حماض أيضي أولي واضح' },
      { en: 'alkalosis would show high pH, opposite of this result', ar: 'قلاء يظهر حموضة مرتفعة عكس هذه النتيجة تماماً هنا' },
      { en: 'respiratory alkalosis raises pH through blowing off carbon dioxide', ar: 'قلاء تنفسي يرفع الحموضة عبر طرد ثاني أكسيد الكربون' },
    ],
  },
  'q-L02-021-05': {
    vignette: { en: 'Checking whether fast breathing matches metabolic acidosis compensation.', ar: 'فحص ما إذا كان تنفس سريع يناسب تعويض حماض أيضي.' },
    optionRationales: [
      { en: 'Correct — winter\'s formula predicts this range for appropriate respiratory compensation', ar: 'صحيح — صيغة وينتر تتنبأ بهذا النطاق لتعويض تنفسي مناسب' },
      { en: 'that is far below predicted compensation, suggesting added alkalosis', ar: 'هذا أقل بكثير من تعويض متوقع ويشير لقلاء إضافي' },
      { en: 'normal carbon dioxide here would mean inadequate compensation', ar: 'ثاني أكسيد كربون طبيعي هنا يعني تعويضاً غير كافٍ' },
      { en: 'that sits above predicted range, implying extra respiratory acidosis', ar: 'هذا فوق نطاق متوقع ويعني حماضاً تنفسياً إضافياً مصاحباً' },
    ],
  },
  'q-L02-021-06': {
    vignette: { en: 'Days of vomiting leave a patient alkalaemic with high bicarbonate.', ar: 'أيام قيء تترك مريضاً قلائياً مع بيكربونات عالية بالدم.' },
    optionRationales: [
      { en: 'acidosis lowers pH; this pH is frankly raised', ar: 'حماض يخفض الحموضة وهذه الحموضة مرتفعة بوضوح تام' },
      { en: 'primary respiratory acidosis lowers pH despite raised carbon dioxide', ar: 'حماض تنفسي أولي يخفض الحموضة رغم ارتفاع ثاني أكسيد الكربون' },
      { en: 'Correct — lost gastric acid raises bicarbonate; lungs retain carbon dioxide compensating', ar: 'صحيح — فقد حمض معدة يرفع بيكربونات ورئتان تحتجزان ثاني أكسيد كربون تعويضاً' },
      { en: 'raised pH and bicarbonate are clearly abnormal values', ar: 'حموضة وبيكربونات مرتفعتان قيم غير طبيعية بوضوح تام' },
    ],
  },
  'q-L02-021-07': {
    vignette: { en: 'Septic shock with rising lactate prompts a blood gas.', ar: 'صدمة إنتانية مع لاكتات صاعدة تستدعي غاز دم شرياني.' },
    optionRationales: [
      { en: 'alkalosis alone cannot explain lactate-driven acid accumulation here', ar: 'قلاء وحده لا يفسر تراكم حمض يقوده اللاكتات هنا' },
      { en: 'alkalosis raises pH, opposite of lactic acid effect', ar: 'قلاء يرفع الحموضة عكس تأثير حمض اللاكتيك تماماً' },
      { en: 'Correct — lactic acid adds unmeasured anions, widening the anion gap', ar: 'صحيح — حمض لاكتيك يضيف أنيونات غير مقاسة فيوسع فجوة الأنيون' },
      { en: 'normal gap implies bicarbonate loss, not lactate accumulation', ar: 'فجوة طبيعية تعني فقد بيكربونات لا تراكم لاكتات بالدم' },
    ],
  },
  'q-L02-021-08': {
    vignette: { en: 'Profuse diarrhoea produces acidosis without widening the anion gap.', ar: 'إسهال غزير ينتج حماضاً دون توسيع فجوة الأنيون بالدم.' },
    optionRationales: [
      { en: 'lung carbon dioxide retention gives respiratory, not this, acidosis', ar: 'احتجاز رئوي لثاني أكسيد الكربون يعطي حماضاً تنفسياً لا هذا' },
      { en: 'lactate accumulation widens the gap, contrary to findings', ar: 'تراكم لاكتات يوسع الفجوة عكس الموجودات هنا تماماً' },
      { en: 'renal hydrogen retention is not diarrhoea\'s main mechanism', ar: 'احتجاز كلوي للهيدروجين ليس آلية الإسهال الرئيسية هنا' },
      { en: 'Correct — stool bicarbonate loss is replaced by chloride, gap unchanged', ar: 'صحيح — فقد بيكربونات بالبراز يستبدله كلوريد فتبقى الفجوة ثابتة' },
    ],
  },
  'q-L02-021-09': {
    vignette: { en: 'Severe post-operative pain makes a patient breathe very rapidly.', ar: 'ألم شديد بعد جراحة يجعل مريضاً يتنفس بسرعة كبيرة.' },
    optionRationales: [
      { en: 'Correct — hyperventilation blows off carbon dioxide, raising blood pH', ar: 'صحيح — فرط تهوية يطرد ثاني أكسيد كربون فيرفع حموضة الدم' },
      { en: 'opioid overdose hypoventilates, causing respiratory acidosis instead', ar: 'جرعة أفيوني زائدة تنقص تهوية فتسبب حماضاً تنفسياً بدلاً' },
      { en: 'weak respiratory muscles hypoventilate and retain carbon dioxide', ar: 'عضلات تنفس ضعيفة تنقص تهوية وتحتجز ثاني أكسيد كربون' },
      { en: 'flail chest impairs ventilation, producing respiratory acidosis', ar: 'صدر سائب يضعف تهوية فينتج حماضاً تنفسياً واضحاً' },
    ],
  },
  'q-L02-021-10': {
    vignette: { en: 'Correcting acidosis, the team watches potassium closely each hour.', ar: 'أثناء تصحيح حماض يراقب الفريق البوتاسيوم عن قرب كل ساعة.' },
    optionRationales: [
      { en: 'hydrogen-potassium shifts across cells tightly link pH and potassium', ar: 'تحولات هيدروجين وبوتاسيوم عبر خلايا تربط الحموضة بالبوتاسيوم' },
      { en: 'bicarbonate does not destroy potassium; it shifts its location', ar: 'بيكربونات لا تدمر بوتاسيوم بل تحول موقعه بين الحيزين' },
      { en: 'rising pH drives potassium intracellularly, lowering serum levels', ar: 'حموضة صاعدة تدفع بوتاسيوم داخل خلايا فتخفض مستويات المصل' },
      { en: 'Correct — intracellular shift can unmask total-body potassium depletion dangerously', ar: 'صحيح — تحول داخل خلايا قد يكشف نقص بوتاسيوم جسم كلي خطير' },
    ],
  },
  'q-L02-021-11': {
    vignette: { en: 'Panicky hyperventilation brings tingling lips and fingertips within minutes.', ar: 'فرط تهوية ذعري يجلب تنميل شفاه وأطراف أصابع خلال دقائق.' },
    optionRationales: [
      { en: 'no bicarbonate loss or potassium mechanism explains this tingling', ar: 'لا فقد بيكربونات ولا آلية بوتاسيوم تفسر هذا التنميل' },
      { en: 'carbon dioxide is low here, not high and acidotic', ar: 'ثاني أكسيد كربون منخفض هنا لا عالٍ ومسبب حماض' },
      { en: 'oxygen is plentiful; nerves are irritated, not damaged', ar: 'أكسجين وفير والأعصاب متهيجة لا متضررة بشكل دائم' },
      { en: 'Correct — alkalosis increases albumin calcium binding, lowering ionised calcium', ar: 'صحيح — قلاء يزيد ارتباط كالسيوم بالألبومين فيخفض كالسيوم متأيناً' },
    ],
  },
  'q-L02-021-12': {
    vignette: { en: 'A drowsy post-operative patient hypoventilates with raised carbon dioxide.', ar: 'مريض نعسان بعد جراحة ينقص تهوية مع ثاني أكسيد كربون مرتفع.' },
    optionRationales: [
      { en: 'bicarbonate does not fix hypoventilation and may worsen carbon dioxide', ar: 'بيكربونات لا تصلح نقص تهوية وقد تفاقم ثاني أكسيد كربون' },
      { en: 'Correct — airway and ventilation support treat the primary respiratory cause', ar: 'صحيح — دعم مجرى هواء وتهوية يعالج سبباً تنفسياً أولياً' },
      { en: 'a drowsy hypoventilating patient cannot reliably breathe faster voluntarily', ar: 'مريض نعسان ناقص تهوية لا يستطيع تنفساً أسرع إرادياً بموثوقية' },
      { en: 'waiting hours risks worsening acidosis, hypoxia and arrest', ar: 'انتظار ساعات يخاطر بتفاقم حماض ونقص أكسجين وتوقف' },
    ],
  },
  // quiz-NV-L02-022 — The Renal System: Kidney Structure and Nephron Function
  'q-L02-022-01': {
    vignette: { en: 'Imaging shows one kidney sitting slightly lower than its pair.', ar: 'تصوير يظهر كلية تجلس أخفض قليلاً من نظيرتها المقابلة.' },
    optionRationales: [
      { en: 'the spleen sits left-sided and does not displace right kidney', ar: 'طحال أيسر الجانب ولا يزيح كلية يمنى للأسفل' },
      { en: 'Correct — the large right liver lobe occupies space above it', ar: 'صحيح — فص كبد أيمن كبير يشغل حيزاً فوقها مباشرة' },
      { en: 'size difference is not why the right sits lower', ar: 'فرق حجم ليس سبب جلوس اليمنى أخفض من اليسرى' },
      { en: 'ureter length follows position; it does not cause it', ar: 'طول حالب يتبع موضعاً ولا يسببه في الجسم' },
    ],
  },
  'q-L02-022-02': {
    vignette: { en: 'Most filtered salt and water return early in the nephron.', ar: 'معظم ملح وماء مرشح يعود مبكراً في النفرون الكلوي.' },
    optionRationales: [
      { en: 'descending limb mainly lets water leave into medulla', ar: 'طرف نازل يسمح أساساً للماء بالمغادرة نحو اللب' },
      { en: 'Correct — proximal tubule reclaims bulk sodium, water, glucose and amino acids', ar: 'صحيح — أنبوبة قريبة تستعيد معظم صوديوم وماء وجلوكوز وأحماض أمينية' },
      { en: 'distal tubule fine-tunes a much smaller remaining fraction', ar: 'أنبوبة بعيدة تضبط بدقة جزءاً متبقياً أصغر بكثير' },
      { en: 'collecting duct adjusts final concentration under hormonal control', ar: 'قناة جامعة تضبط تركيزاً نهائياً تحت سيطرة هرمونية دقيقة' },
    ],
  },
  'q-L02-022-03': {
    vignette: { en: 'Distal tubule cells touching the afferent arteriole sense delivery.', ar: 'خلايا أنبوبة بعيدة تلامس شريناً وارداً تستشعر التوصيل إليها.' },
    optionRationales: [
      { en: 'Correct — chloride delivery signals volume status and triggers renin adjustment', ar: 'صحيح — توصيل كلوريد يشير لحالة حجم ويحفز تعديل رينين' },
      { en: 'oxygen sensing for erythropoietin happens elsewhere in kidney', ar: 'استشعار أكسجين لإريثروبويتين يحدث بمكان آخر في الكلى' },
      { en: 'bladder pressure is sensed by stretch receptors there', ar: 'ضغط مثانة تستشعره مستقبلات تمدد موجودة هناك محلياً' },
      { en: 'proximal glucose handling is not macula densa\'s signal', ar: 'تداول جلوكوز قريب ليس إشارة بقعة كثيفة كلوية' },
    ],
  },
  'q-L02-022-04': {
    vignette: { en: 'Chronic kidney disease gradually brings anaemia alongside other problems.', ar: 'مرض كلى مزمن يجلب تدريجياً فقر دم مع مشاكل أخرى.' },
    optionRationales: [
      { en: 'calcitriol regulates calcium absorption, not red cell production', ar: 'كالسيتريول ينظم امتصاص كالسيوم لا إنتاج خلايا حمراء' },
      { en: 'renin regulates pressure through angiotensin, not marrow output', ar: 'رينين ينظم ضغطاً عبر أنجيوتنسين لا نتاج نخاع عظم' },
      { en: 'aldosterone is adrenal and retains sodium, not erythropoiesis', ar: 'ألدوستيرون كظري ويحتجز صوديوماً لا يحفز تكون كريات حمراء' },
      { en: 'Correct — renal erythropoietin signals marrow to make red cells', ar: 'صحيح — إريثروبويتين كلوي يشير لنخاع بصنع خلايا دم حمراء' },
    ],
  },
  'q-L02-022-05': {
    vignette: { en: 'A catheter bag collects very little urine over a day.', ar: 'كيس قسطرة يجمع بولاً قليلاً جداً عبر يوم كامل.' },
    optionRationales: [
      { en: 'that daily volume is far below normal urine output', ar: 'ذلك حجم يومي أقل بكثير من نتاج بول طبيعي' },
      { en: 'anuria means near-absent output, lower still than this', ar: 'انقطاع بول يعني نتاجاً شبه غائب أقل حتى من هذا' },
      { en: 'Correct — this low-but-present daily volume defines oliguria clinically', ar: 'صحيح — هذا حجم يومي منخفض لكن موجود يعرف قلة بول سريرياً' },
      { en: 'polyuria is excessive output, the exact opposite pattern', ar: 'كثرة بول نتاج مفرط وهو النمط المعاكس تماماً' },
    ],
  },
  'q-L02-022-06': {
    vignette: { en: 'Bone pain and low calcium accompany advancing kidney failure.', ar: 'ألم عظام وكالسيوم منخفض يرافقان فشل كلى متقدماً تدريجياً.' },
    optionRationales: [
      { en: 'potassium excretion failure causes hyperkalaemia, not low calcium directly', ar: 'فشل إخراج بوتاسيوم يسبب فرط بوتاسيوم لا كالسيوماً منخفضاً مباشرة' },
      { en: 'erythropoietin falls in kidney failure, not rises excessively', ar: 'إريثروبويتين ينخفض بفشل كلى لا يرتفع بشكل مفرط' },
      { en: 'renin changes pressure regulation, not intestinal calcium absorption', ar: 'رينين يغير تنظيم ضغط لا امتصاص كالسيوم معوياً' },
      { en: 'Correct — without calcitriol activation, gut calcium absorption falls sharply', ar: 'صحيح — دون تنشيط كالسيتريول ينخفض امتصاص كالسيوم أمعاء بشدة' },
    ],
  },
  'q-L02-022-07': {
    vignette: { en: 'Filtrate concentrates as it descends into the renal medulla.', ar: 'رشاحة تتركز أثناء نزولها إلى لب الكلى العميق.' },
    optionRationales: [
      { en: 'Correct — water leaves descending limb; salt is not actively pumped', ar: 'صحيح — ماء يغادر طرفاً نازلاً وملح لا يضخ نشطاً' },
      { en: 'ascending limb pumps salt out and blocks water movement', ar: 'طرف صاعد يضخ ملحاً خارجاً ويمنع حركة ماء' },
      { en: 'proximal tubule reabsorbs both salt and water together', ar: 'أنبوبة قريبة تعيد امتصاص ملح وماء معاً بنشاط' },
      { en: 'distal tubule actively transports salt under hormonal influence', ar: 'أنبوبة بعيدة تنقل ملحاً نشطاً تحت تأثير هرموني' },
    ],
  },
  'q-L02-022-08': {
    vignette: { en: 'Back pain treatment plus diuretics precede a doubling creatinine.', ar: 'علاج ألم ظهر مع مدرات يسبق تضاعف كرياتينين الدم.' },
    optionRationales: [
      { en: 'rising creatinine here signals real filtration loss, not artefact', ar: 'كرياتينين صاعد هنا يشير لفقد ترشيح حقيقي لا خادعة' },
      { en: 'ACE inhibition lowers glomerular pressure; it does not destroy tubules', ar: 'تثبيط ACE يخفض ضغط كبيبة ولا يدمر أنابيب كلوية' },
      { en: 'Correct — blocked afferent dilation and efferent constriction collapse glomerular pressure', ar: 'صحيح — منع توسع وارد وانقباض صادر ينهار ضغط كبيبة الترشيحي' },
      { en: 'NSAIDs remove protective prostaglandins, harming dehydrated kidneys', ar: 'مضادات التهاب تزيل بروستاغلاندينات واقية فتؤذي كلى جافة' },
    ],
  },
  'q-L02-022-09': {
    vignette: { en: 'A frail elderly patient\'s creatinine looks deceptively reassuring today.', ar: 'كرياتينين مريض مسن واهن يبدو مطمئناً بشكل خادع اليوم.' },
    optionRationales: [
      { en: 'creatinine comes from muscle metabolism, not liver production', ar: 'كرياتينين يأتي من أيض عضلات لا إنتاج كبد' },
      { en: 'it accumulates slowly, lagging behind acute kidney injury', ar: 'يتراكم ببطء متخلفاً عن إصابة كلى حادة حديثة' },
      { en: 'Correct — low muscle mass lowers production, masking lost filtration', ar: 'صحيح — كتلة عضلات منخفضة تخفض إنتاجاً فتخفي ترشيحاً مفقوداً' },
      { en: 'filtered creatinine is barely reabsorbed; some is secreted', ar: 'كرياتينين مرشح بالكاد يعاد امتصاصه وبعضه يفرز أنبوبياً' },
    ],
  },
  'q-L02-022-10': {
    vignette: { en: 'Failing kidneys gradually produce a metabolic acidosis picture.', ar: 'كلى فاشلة تنتج تدريجياً صورة حماض أيضي بالدم.' },
    optionRationales: [
      { en: 'Correct — hydrogen excretion plus bicarbonate regeneration defends blood pH', ar: 'صحيح — إخراج هيدروجين مع تجديد بيكربونات يدافع عن حموضة دم' },
      { en: 'that reversed pattern would worsen, not correct, acidosis', ar: 'ذلك نمط معكوس يفاقم حماضاً ولا يصححه أبداً' },
      { en: 'urea excretion and glucose handling do not regulate pH', ar: 'إخراج يوريا وتداول جلوكوز لا ينظمان حموضة دم' },
      { en: 'sodium-potassium handling serves volume and excitability, not acid-base chiefly', ar: 'تداول صوديوم وبوتاسيوم يخدم حجماً واستثارة لا حمضاً قاعدياً أساساً' },
    ],
  },
  'q-L02-022-11': {
    vignette: { en: 'Tubular damage appears while urine volume still looks generous.', ar: 'ضرر أنبوبي يظهر بينما حجم بول ما زال يبدو سخياً.' },
    optionRationales: [
      { en: 'concentrated small-volume urine shows concentrating ability intact', ar: 'بول مركز صغير حجم يظهر قدرة تركيز سليمة' },
      { en: 'Correct — dilute polyuria with rising creatinine means gradient lost', ar: 'صحيح — كثرة بول مخفف مع كرياتينين صاعد تعني فقد تدرج لبّي' },
      { en: 'normal values give no evidence of early concentrating failure', ar: 'قيم طبيعية لا تعطي دليل فشل تركيز مبكر' },
      { en: 'absent proteinuria does not test concentrating ability at all', ar: 'غياب بروتين بول لا يختبر قدرة تركيز إطلاقاً' },
    ],
  },
  'q-L02-022-12': {
    vignette: { en: 'A diabetic patient with raised creatinine needs contrast imaging.', ar: 'مريض سكري بكرياتينين مرتفع يحتاج تصويراً بمادة تباين.' },
    optionRationales: [
      { en: 'passing urine does not guarantee safe renal reserve', ar: 'إنتاج بول لا يضمن احتياطي كلى آمناً للتباين' },
      { en: 'dehydration before contrast increases kidney injury risk further', ar: 'جفاف قبل تباين يزيد خطر إصابة كلى أكثر' },
      { en: 'NSAID nephrotoxicity compounds contrast risk in vulnerable kidneys', ar: 'سمية مضاد التهاب كلوية تضاعف خطر تباين بكلى ضعيفة' },
      { en: 'Correct — hydration review and flagging risk let team protect kidneys', ar: 'صحيح — مراجعة إماهة وتنبيه خطر يسمحان لفريق بحماية كليتين' },
    ],
  },
};
