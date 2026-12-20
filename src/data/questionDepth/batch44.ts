/**
 * Phase 44 question depth, batch 44 — quiz-NV-L15-034 (Spinal Cord
 * Injury Rehabilitation), quiz-NV-L15-035 (Chronic Pain Management in
 * Rehabilitation), quiz-NV-L15-036 (Frailty and Falls Prevention in
 * Rehabilitation and Long-Term Care), quiz-NV-L15-037 (Assistive
 * Technology and Adaptive Equipment in Rehabilitation), quiz-NV-L15-038
 * (Discharge Planning and Community Reintegration After Rehabilitation)
 * and quiz-NV-L15-039 (Clinical Integration and Case Synthesis in
 * Perioperative and Oncology Care).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH44_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L15-034 — Spinal Cord Injury Rehabilitation
  'q-L15-034-01': {
    vignette: { en: 'A newly injured patient asks why a high spinal lesion needs special vigilance.', ar: 'يسأل مريض حديث الإصابة لماذا تحتاج إصابة الحبل العالية يقظة خاصة.' },
    optionRationales: [
      { en: 'Low lesions keep most sympathetic control connected to the brain.', ar: 'الإصابات المنخفضة تبقي معظم التحكم الودي متصلاً بالدماغ.' },
      { en: 'Correct — above this level, sympathetic outflow escapes brain control dangerously.', ar: 'صحيح — فوق هذا المستوى يفلت التدفق الودي من تحكم الدماغ بخطورة.' },
      { en: 'Lumbar injuries alone do not produce this exaggerated reflex.', ar: 'إصابات أسفل الظهر وحدها لا تنتج هذا المنعكس المبالغ فيه.' },
      { en: 'Adults with high lesions are equally at risk of it.', ar: 'البالغون بإصابات عالية معرضون له بالقدر نفسه أيضاً.' },
    ],
  },
  'q-L15-034-02': {
    vignette: { en: 'A patient with a high lesion suddenly flushes and complains of headache.', ar: 'يحمر وجه مريض بإصابة عالية فجأة ويشكو من صداع.' },
    optionRationales: [
      { en: 'Correct — distension of bladder or bowel is the classic triggering stimulus.', ar: 'صحيح — تمدد المثانة أو الأمعاء هو المنبه المحفز الكلاسيكي.' },
      { en: 'Cold weather is not the usual provoking stimulus here.', ar: 'الطقس البارد ليس المنبه المثير المعتاد في هذه الحالة.' },
      { en: 'Ordinary exercise does not explain this sudden reflex episode.', ar: 'التمرين العادي لا يفسر نوبة المنعكس المفاجئة هذه.' },
      { en: 'Loud noise does not distend a hollow organ below.', ar: 'الضوضاء العالية لا تمدد عضواً أجوف أسفل مستوى الإصابة.' },
    ],
  },
  'q-L15-034-03': {
    vignette: { en: 'Blood pressure is climbing fast in a patient with a high spinal injury.', ar: 'يرتفع ضغط الدم بسرعة لدى مريض بإصابة حبل شوكية عالية.' },
    optionRationales: [
      { en: 'Lying flat increases venous return and pushes pressure higher.', ar: 'الاستلقاء يزيد العود الوريدي ويدفع الضغط إلى الأعلى أكثر.' },
      { en: 'Correct — sitting up and loosening clothing helps lower the pressure.', ar: 'صحيح — الجلوس منتصباً وتخفيف الملابس يساعد على خفض الضغط.' },
      { en: 'A hot drink delays action and does not treat the cause.', ar: 'مشروب ساخن يؤخر التصرف ولا يعالج السبب الأساسي للحالة.' },
      { en: 'Massaging legs does not address pressure or the trigger.', ar: 'تدليك الساقين لا يعالج الضغط ولا المنبه المسبب للنوبة.' },
    ],
  },
  'q-L15-034-04': {
    vignette: { en: 'A nurse reviews warning signs with a patient before discharge home.', ar: 'تراجع ممرضة علامات التحذير مع مريض قبل خروجه إلى المنزل.' },
    optionRationales: [
      { en: 'Correct — pounding headache with sweating and flushing is characteristic.', ar: 'صحيح — صداع نابض شديد مع تعرق واحمرار هو العرض المميز.' },
      { en: 'Pressure rises sharply in this emergency, it does not fall.', ar: 'الضغط يرتفع بشدة في هذه الطارئة، ولا ينخفض أبداً.' },
      { en: 'Slow pulse alone misses the dangerous hypertension accompanying it.', ar: 'بطء النبض وحده يفوت ارتفاع الضغط الخطير المصاحب له.' },
      { en: 'Excess urine is not a hallmark of this reflex.', ar: 'كثرة البول ليست علامة مميزة لهذا المنعكس الخطير.' },
    ],
  },
  'q-L15-034-05': {
    vignette: { en: 'A patient is learning bladder care to use independently at home.', ar: 'يتعلم مريض العناية بالمثانة لاستخدامها باستقلالية في المنزل.' },
    optionRationales: [
      { en: 'Staff convenience is not the clinical reason for choosing it.', ar: 'راحة الطاقم ليست السبب السريري لاختيار هذه الطريقة.' },
      { en: 'Correct — intermittent emptying lowers infection and preserves bladder function.', ar: 'صحيح — التفريغ المتقطع يقلل العدوى ويحافظ على وظيفة المثانة.' },
      { en: 'Safe technique still needs careful teaching and practice first.', ar: 'التقنية الآمنة ما زالت تحتاج تعليماً وممارسة دقيقة أولاً.' },
      { en: 'No method prevents every possible bladder complication entirely.', ar: 'لا توجد طريقة تمنع كل مضاعفات المثانة الممكنة تماماً.' },
    ],
  },
  'q-L15-034-06': {
    vignette: { en: 'Skin over the sacrum is reddening in a patient who cannot move.', ar: 'يحمر الجلد فوق العجز لدى مريض لا يستطيع الحركة.' },
    optionRationales: [
      { en: 'Waiting that long leaves insensate skin under pressure too long.', ar: 'الانتظار كل هذه المدة يترك جلداً فاقد الإحساس تحت ضغط طويل.' },
      { en: 'Correct — frequent repositioning on an individual schedule protects insensate skin.', ar: 'صحيح — تغيير الوضع المتكرر بجدول فردي يحمي الجلد فاقد الإحساس.' },
      { en: 'Once daily is far too infrequent to prevent pressure injury.', ar: 'مرة يومياً قليلة جداً لمنع إصابة الضغط على الجلد.' },
      { en: 'A patient without sensation cannot feel the need to turn.', ar: 'المريض فاقد الإحساس لا يستطيع الشعور بالحاجة للتقليب.' },
    ],
  },
  'q-L15-034-07': {
    vignette: { en: 'A brace is removed after a therapy session for skin checking.', ar: 'تُزال دعامة بعد جلسة علاج لفحص الجلد تحتها.' },
    optionRationales: [
      { en: 'The forearm is visible and rarely under sustained pressure.', ar: 'الساعد ظاهر ونادراً ما يكون تحت ضغط مستمر طويل.' },
      { en: 'Correct — hidden areas under equipment and the sacrum are missed.', ar: 'صحيح — المناطق المخفية تحت المعدات والعجز تُفوَّت بسهولة.' },
      { en: 'The shoulder is easy to see during routine inspection.', ar: 'الكتف سهل الرؤية أثناء الفحص الروتيني المعتاد للجلد.' },
      { en: 'The chest is visible and not a hidden pressure site.', ar: 'الصدر ظاهر وليس موقع ضغط مخفياً عن الفحص.' },
    ],
  },
  'q-L15-034-08': {
    vignette: { en: 'A young patient goes quiet whenever future relationships are mentioned.', ar: 'يصمت مريض شاب كلما ذُكرت العلاقات المستقبلية أمامه.' },
    optionRationales: [
      { en: 'Visiting hours are administrative, not a sensitive unspoken worry.', ar: 'ساعات الزيارة إدارية، وليست قلقاً حساساً غير منطوق.' },
      { en: 'Correct — sexuality and fertility need proactive, respectful discussion offered.', ar: 'صحيح — الجنس والخصوبة يحتاجان نقاشاً استباقياً محترماً يُعرض عليه.' },
      { en: 'Hospital food is raised freely and needs no prompting.', ar: 'طعام المستشفى يُثار بحرية ولا يحتاج إلى تشجيع خاص.' },
      { en: 'Parking is practical logistics, not a deeply personal concern.', ar: 'مواقف السيارات لوجستيات عملية، لا همّ شخصي عميق.' },
    ],
  },
  'q-L15-034-09': {
    vignette: { en: 'Months after discharge, a patient returns needing wound treatment again.', ar: 'بعد أشهر من الخروج يعود مريض محتاجاً علاج جرح مجدداً.' },
    optionRationales: [
      { en: 'Correct — pressure injury is a leading cause of readmission here.', ar: 'صحيح — إصابة الضغط سبب رئيسي لإعادة الدخول في هذه الفئة.' },
      { en: 'Hair loss does not drive readmission after spinal injury.', ar: 'تساقط الشعر لا يقود إعادة الدخول بعد إصابة الحبل.' },
      { en: 'Cataract is unrelated to immobility and insensate skin risks.', ar: 'إعتام العدسة لا علاقة له بمخاطر عدم الحركة والجلد.' },
      { en: 'Dental decay is not the dominant readmission cause here.', ar: 'تسوس الأسنان ليس سبب إعادة الدخول السائد في هذه الفئة.' },
    ],
  },
  'q-L15-034-10': {
    vignette: { en: 'During therapy a patient with a high lesion sweats and grips his head.', ar: 'أثناء العلاج يتعرق مريض بإصابة عالية ويمسك رأسه.' },
    optionRationales: [
      { en: 'Pain relief alone delays treating a hypertensive emergency.', ar: 'تسكين الألم وحده يؤخر علاج طارئة ارتفاع الضغط.' },
      { en: 'Correct — sit up, check pressure and seek bladder distension first.', ar: 'صحيح — أجلسه، افحص الضغط وابحث عن تمدد المثانة أولاً.' },
      { en: 'Lying flat with fluids can worsen the raised pressure.', ar: 'الاستلقاء مع السوائل قد يفاقم ارتفاع ضغط الدم.' },
      { en: 'Antibiotics do not treat this reflex or its trigger.', ar: 'المضادات الحيوية لا تعالج هذا المنعكس ولا منبهه.' },
    ],
  },
  'q-L15-034-11': {
    vignette: { en: 'A rehabilitation team sets goals together with a newly injured patient.', ar: 'يضع فريق التأهيل أهدافاً مع مريض حديث الإصابة.' },
    optionRationales: [
      { en: 'Prolonged bed rest causes deconditioning, clots and pressure injury.', ar: 'الراحة الطويلة بالسرير تسبب ضعفاً وجلطات وإصابة ضغط.' },
      { en: 'Correct — independence in transfers and equipment use is the aim.', ar: 'صحيح — الاستقلال في الانتقال واستخدام المعدات هو الهدف.' },
      { en: 'Avoiding activity prevents recovery of strength and participation.', ar: 'تجنب النشاط يمنع استعادة القوة والمشاركة في الحياة.' },
      { en: 'Permanent hospital care contradicts reintegration into community life.', ar: 'الرعاية الدائمة بالمستشفى تناقض إعادة الاندماج في المجتمع.' },
    ],
  },
  'q-L15-034-12': {
    vignette: { en: 'Bowel accidents are undermining a patient confidence to leave home.', ar: 'حوادث الأمعاء تقوّض ثقة مريض في مغادرة المنزل.' },
    optionRationales: [
      { en: 'Random laxatives make timing unpredictable and accidents more likely.', ar: 'الملينات العشوائية تجعل التوقيت غير متوقع والحوادث أرجح.' },
      { en: 'Correct — timing, diet, fluids and suppositories create a predictable routine.', ar: 'صحيح — التوقيت والغذاء والسوائل والتحاميل تصنع روتيناً متوقعاً.' },
      { en: 'Fasting worsens constipation and harms nutrition and healing.', ar: 'الصيام يفاقم الإمساك ويضر التغذية والالتئام بشكل عام.' },
      { en: 'Bed rest slows the bowel and worsens constipation further.', ar: 'الراحة بالسرير تبطئ الأمعاء وتفاقم الإمساك أكثر فأكثر.' },
    ],
  },
  // quiz-NV-L15-035 — Chronic Pain Management in Rehabilitation
  'q-L15-035-01': {
    vignette: { en: 'Back pain persists long after tissues should have healed completely.', ar: 'يستمر ألم الظهر طويلاً بعد أن كان يجب أن تلتئم الأنسجة.' },
    optionRationales: [
      { en: 'Correct — persistence beyond normal healing time defines chronic pain.', ar: 'صحيح — الاستمرار بعد زمن الالتئام الطبيعي يعرّف الألم المزمن.' },
      { en: 'A single day describes acute pain, not chronic pain.', ar: 'يوم واحد يصف ألماً حاداً، لا ألماً مزمناً مستمراً.' },
      { en: 'Chronic pain occurs without any preceding surgery at all.', ar: 'الألم المزمن يحدث دون أي جراحة سابقة على الإطلاق.' },
      { en: 'Imaging can be normal while chronic pain remains real.', ar: 'التصوير قد يكون طبيعياً بينما يبقى الألم المزمن حقيقياً.' },
    ],
  },
  'q-L15-035-02': {
    vignette: { en: 'Light touch now hurts a patient whose original injury healed.', ar: 'اللمس الخفيف يؤلم الآن مريضاً التئمت إصابته الأصلية.' },
    optionRationales: [
      { en: 'Calling it imagined dismisses a real physiological change.', ar: 'وصفه بالمتخيَّل يرفض تغيراً فسيولوجياً حقيقياً في الجسم.' },
      { en: 'Correct — a more responsive nervous system amplifies and spreads pain.', ar: 'صحيح — جهاز عصبي أكثر استجابة يضخّم الألم وينشره.' },
      { en: 'Cut nerves cause numbness, not this heightened responsiveness.', ar: 'قطع الأعصاب يسبب خدراً، لا هذه الاستجابة المرتفعة.' },
      { en: 'Psychological factors matter, but the change is physiological too.', ar: 'العوامل النفسية مهمة، لكن التغير فسيولوجي أيضاً بلا شك.' },
    ],
  },
  'q-L15-035-03': {
    vignette: { en: 'On a good day a patient gardens all afternoon, then crashes.', ar: 'في يوم جيد يعمل مريض بالحديقة طوال العصر ثم ينهار.' },
    optionRationales: [
      { en: 'Steady progress is the goal, not this swinging pattern.', ar: 'التقدم الثابت هو الهدف، لا هذا النمط المتأرجح.' },
      { en: 'Correct — overactivity then severe pain and enforced rest is boom-bust.', ar: 'صحيح — فرط نشاط ثم ألم شديد وراحة قسرية هو الدورة.' },
      { en: 'Regular medicines do not describe this activity pattern.', ar: 'الأدوية المنتظمة لا تصف نمط النشاط هذا أبداً.' },
      { en: 'Sleeping well is restorative, not part of the cycle.', ar: 'النوم الجيد مُرمِّم، وليس جزءاً من هذه الدورة.' },
    ],
  },
  'q-L15-035-04': {
    vignette: { en: 'A patient demands a promise that rehabilitation will erase pain.', ar: 'يطالب مريض بوعد أن التأهيل سيمحو الألم تماماً.' },
    optionRationales: [
      { en: 'Promising zero pain sets up failure and loss of trust.', ar: 'الوعد بانعدام الألم يهيئ للفشل وفقدان الثقة لاحقاً.' },
      { en: 'Correct — better function and quality of life are achievable goals.', ar: 'صحيح — وظيفة أفضل وجودة حياة أهداف قابلة للتحقيق.' },
      { en: 'Stopping activity causes deconditioning and more disability over time.', ar: 'إيقاف النشاط يسبب ضعفاً وعجزاً أكبر مع مرور الوقت.' },
      { en: 'Long-term opioids carry harm and rarely restore function.', ar: 'الأفيونات طويلة الأمد تحمل ضرراً ونادراً ما تستعيد الوظيفة.' },
    ],
  },
  'q-L15-035-05': {
    vignette: { en: 'Burning, shooting leg pain responds poorly to simple painkillers alone.', ar: 'ألم ساق حارق نابض يستجيب ضعيفاً للمسكنات البسيطة وحدها.' },
    optionRationales: [
      { en: 'Correct — these classes calm hypersensitive nerves in neuropathic pain.', ar: 'صحيح — هذه الفئات تهدئ الأعصاب مفرطة الحساسية بالألم العصبي.' },
      { en: 'Antibiotics treat infection, not nerve pain mechanisms themselves.', ar: 'المضادات تعالج العدوى، لا آليات ألم الأعصاب نفسها.' },
      { en: 'Diuretics remove fluid and do not treat neuropathic pain.', ar: 'مدرات البول تزيل السوائل ولا تعالج الألم العصبي.' },
      { en: 'Beta blockers are not a treatment for neuropathic pain.', ar: 'حاصرات بيتا ليست علاجاً للألم العصبي المنشأ أبداً.' },
    ],
  },
  'q-L15-035-06': {
    vignette: { en: 'Walking distance is increased by a small planned amount weekly.', ar: 'تُزاد مسافة المشي بمقدار صغير مخطط أسبوعياً بانتظام.' },
    optionRationales: [
      { en: 'Waiting for pain-free days keeps activity hostage to pain.', ar: 'انتظار أيام بلا ألم يبقي النشاط رهينة للألم.' },
      { en: 'Correct — small planned steps regardless of pain retrain tolerance.', ar: 'صحيح — خطوات صغيرة مخططة بغض النظر عن الألم تعيد التحمل.' },
      { en: 'Doubling daily provokes flare-ups and abandonment of the programme.', ar: 'المضاعفة اليومية تثير نوبات وترك البرنامج العلاجي كلياً.' },
      { en: 'Opioids are not required for graded activity to work.', ar: 'الأفيونات ليست مطلوبة لينجح النشاط المتدرج المخطط له.' },
    ],
  },
  'q-L15-035-07': {
    vignette: { en: 'A patient tearfully says nobody believes how much it hurts.', ar: 'يقول مريض باكياً إن أحداً لا يصدق شدة ألمه.' },
    optionRationales: [
      { en: 'Dismissing pain as imagined destroys trust and engagement completely.', ar: 'رفض الألم كمتخيَّل يدمر الثقة والمشاركة تماماً وبسرعة.' },
      { en: 'Correct — validating pain while building function step by step helps.', ar: 'صحيح — تصديق الألم مع بناء الوظيفة خطوة خطوة يساعد.' },
      { en: 'Hopelessness removes motivation and worsens outcomes for the patient.', ar: 'اليأس يزيل الدافعية ويفاقم النتائج لدى المريض كثيراً.' },
      { en: 'More opioids are not the answer to feeling disbelieved.', ar: 'مزيد من الأفيونات ليس جواب الشعور بعدم التصديق.' },
    ],
  },
  'q-L15-035-08': {
    vignette: { en: 'A patient collects opioid prescriptions from several different clinics.', ar: 'يجمع مريض وصفات أفيون من عدة عيادات مختلفة.' },
    optionRationales: [
      { en: 'Multiple prescribers hide total use and raise overdose risk.', ar: 'تعدد الواصفين يخفي الاستخدام الكلي ويرفع خطر الجرعة الزائدة.' },
      { en: 'Correct — one prescriber and pharmacy with review improves safety.', ar: 'صحيح — واصف وصيدلية واحدة مع مراجعة يحسّن السلامة.' },
      { en: 'Unmonitored opioids risk dependence, sedation and accidental overdose.', ar: 'أفيونات بلا مراقبة تخاطر بالاعتماد والتخدير والجرعة الزائدة.' },
      { en: 'Unlimited escalation increases harm without improving function reliably.', ar: 'التصعيد اللامحدود يزيد الضرر دون تحسين موثوق للوظيفة.' },
    ],
  },
  'q-L15-035-09': {
    vignette: { en: 'Each dose increase leaves a patient more sensitive to pain.', ar: 'كل زيادة جرعة تترك مريضاً أكثر حساسية للألم.' },
    optionRationales: [
      { en: 'Correct — paradoxically, more opioid can itself increase pain sensitivity.', ar: 'صحيح — بمفارقة، مزيد من الأفيون قد يزيد حساسية الألم.' },
      { en: 'Opioids can stop helping and even worsen pain.', ar: 'الأفيونات قد تتوقف عن المساعدة بل تفاقم الألم.' },
      { en: 'Higher doses here intensify rather than remove the pain.', ar: 'الجرعات الأعلى هنا تشدد الألم بدل إزالته تماماً.' },
      { en: 'This physiological effect is not the same as addiction.', ar: 'هذا التأثير الفسيولوجي ليس هو الإدمان نفسه أبداً.' },
    ],
  },
  'q-L15-035-10': {
    vignette: { en: 'A bad week tempts a patient to abandon rehabilitation entirely.', ar: 'أسبوع سيئ يغري مريضاً بترك التأهيل كلياً ونهائياً.' },
    optionRationales: [
      { en: 'Abandoning the programme loses gains made over previous months.', ar: 'ترك البرنامج يفقد مكاسب تحققت عبر أشهر سابقة طويلة.' },
      { en: 'Correct — a flare plan bridges a bad period back to baseline.', ar: 'صحيح — خطة النوبة تعبر فترة سيئة عودة إلى الأساس.' },
      { en: 'Doubling medication risks sedation and overdose without prescriber advice.', ar: 'مضاعفة الدواء تخاطر بالتخدير والجرعة الزائدة دون نصيحة الواصف.' },
      { en: 'Permanent inactivity causes deconditioning and greater long-term disability.', ar: 'الخمول الدائم يسبب ضعفاً وعجزاً أكبر على المدى الطويل.' },
    ],
  },
  'q-L15-035-11': {
    vignette: { en: 'Muscle tension builds during a stressful, painful afternoon at home.', ar: 'يتراكم توتر العضلات خلال عصر مرهق مؤلم في المنزل.' },
    optionRationales: [
      { en: 'Correct — relaxation with heat or cold eases tension and coping.', ar: 'صحيح — الاسترخاء مع حرارة أو برودة يخفف التوتر والتكيف.' },
      { en: 'Complete bed rest stiffens joints and weakens muscles quickly.', ar: 'الراحة التامة بالسرير تصلّب المفاصل وتضعف العضلات بسرعة.' },
      { en: 'Avoiding movement feeds fear, stiffness and further disability.', ar: 'تجنب الحركة يغذي الخوف والتصلب ومزيداً من العجز.' },
      { en: 'Poor sleep amplifies pain, so ignoring it backfires.', ar: 'النوم الرديء يضخّم الألم، فتجاهله يأتي بنتيجة عكسية.' },
    ],
  },
  'q-L15-035-12': {
    vignette: { en: 'Broken nights leave a patient exhausted and hurting more each morning.', ar: 'ليالٍ متقطعة تترك مريضاً منهكاً يتألم أكثر كل صباح.' },
    optionRationales: [
      { en: 'Sleep and pain influence each other strongly both ways.', ar: 'النوم والألم يؤثر كل منهما في الآخر بقوة.' },
      { en: 'Correct — poor sleep heightens pain sensitivity and lowers mood.', ar: 'صحيح — النوم الرديء يرفع حساسية الألم ويخفض المزاج.' },
      { en: 'Sleep aids do not cure the underlying chronic pain.', ar: 'مساعدات النوم لا تشفي الألم المزمن الكامن نفسه.' },
      { en: 'Benefits extend well beyond any change in medication needs.', ar: 'الفوائد تمتد كثيراً بعد أي تغير في احتياجات الدواء.' },
    ],
  },
  // quiz-NV-L15-036 — Frailty and Falls Prevention in Rehabilitation and Long-Term Care
  'q-L15-036-01': {
    vignette: { en: 'A minor chest infection leaves an older patient suddenly dependent.', ar: 'عدوى صدر بسيطة تترك مريضاً مسناً معتمداً فجأة على غيره.' },
    optionRationales: [
      { en: 'Many older people remain robust; frailty is not inevitable ageing.', ar: 'كثير من المسنين يبقون أقوياء؛ الوهن ليس شيخوخة حتمية.' },
      { en: 'Correct — reduced reserve means small stressors cause disproportionate decline.', ar: 'صحيح — احتياطي منخفض يعني ضغوطاً صغيرة تسبب تدهوراً غير متناسب.' },
      { en: 'Frailty is a syndrome across systems, not one disease.', ar: 'الوهن متلازمة عبر أجهزة، لا مرض واحد محدد.' },
      { en: 'Blaming laziness ignores measurable physiological decline and risk.', ar: 'لوم الكسل يتجاهل تدهوراً فسيولوجياً قابلاً للقياس والخطر.' },
    ],
  },
  'q-L15-036-02': {
    vignette: { en: 'Clothes hang loose and walking to the shop takes much longer.', ar: 'الملابس فضفاضة والمشي إلى المتجر يستغرق وقتاً أطول بكثير.' },
    optionRationales: [
      { en: 'Correct — unintentional weight loss with slow gait signals frailty.', ar: 'صحيح — فقدان وزن غير مقصود مع مشية بطيئة يشير للوهن.' },
      { en: 'Strong grip suggests preserved muscle reserve, not frailty.', ar: 'قبضة قوية توحي باحتياطي عضلي محفوظ، لا بالوهن.' },
      { en: 'Vigorous regular exercise argues against frailty being present.', ar: 'تمرين قوي منتظم ينفي وجود الوهن لدى الشخص.' },
      { en: 'Stable weight and energy are reassuring, not frailty markers.', ar: 'وزن وطاقة ثابتان مطمئنان، لا علامتا وهن أبداً.' },
    ],
  },
  'q-L15-036-03': {
    vignette: { en: 'An older patient mentions tripping at home twice last winter.', ar: 'يذكر مريض مسن تعثره بالمنزل مرتين الشتاء الماضي.' },
    optionRationales: [
      { en: 'Age alone predicts less than an actual previous fall.', ar: 'العمر وحده يتنبأ أقل من سقوط سابق فعلي.' },
      { en: 'Correct — a previous fall is the strongest predictor of another.', ar: 'صحيح — سقوط سابق هو أقوى متنبئ بسقوط آخر لاحق.' },
      { en: 'Living alone matters, but predicts less strongly than history.', ar: 'العيش وحيداً مهم، لكنه يتنبأ أضعف من التاريخ.' },
      { en: 'Poor eyesight contributes, yet history remains the strongest signal.', ar: 'ضعف البصر يساهم، لكن التاريخ يبقى الإشارة الأقوى.' },
    ],
  },
  'q-L15-036-04': {
    vignette: { en: 'New sleeping tablets coincide with morning unsteadiness and near falls.', ar: 'أقراص نوم جديدة تتزامن مع عدم ثبات صباحي وكاد يسقط.' },
    optionRationales: [
      { en: 'Correct — sedation and lowered blood pressure both raise fall risk.', ar: 'صحيح — التخدير وانخفاض ضغط الدم كلاهما يرفع خطر السقوط.' },
      { en: 'Inhaled relievers are not a leading fall-risk medicine class.', ar: 'بخاخات الإسعاف ليست فئة دواء رائدة لخطر السقوط.' },
      { en: 'Skin emollient has no effect on balance or alertness.', ar: 'مرطب الجلد لا تأثير له على التوازن أو اليقظة.' },
      { en: 'This vitamin does not sedate or drop blood pressure.', ar: 'هذا الفيتامين لا يخدر ولا يخفض ضغط الدم.' },
    ],
  },
  'q-L15-036-05': {
    vignette: { en: 'A frail patient fears falling and has stopped going out.', ar: 'مريض واهن يخاف السقوط وتوقف عن الخروج من المنزل.' },
    optionRationales: [
      { en: 'Bed rest weakens muscle and balance, increasing later falls.', ar: 'الراحة بالسرير تضعف العضلات والتوازن، وتزيد سقوطاً لاحقاً.' },
      { en: 'Correct — strength and balance training plus medicine review prevents falls.', ar: 'صحيح — تدريب قوة وتوازن مع مراجعة دواء يمنع السقوط.' },
      { en: 'Restraints increase injury and do not build safer mobility.', ar: 'القيود تزيد الإصابة ولا تبني حركة أكثر أماناً.' },
      { en: 'Sedation impairs balance and alertness, provoking more falls.', ar: 'التخدير يضعف التوازن واليقظة، ويثير سقوطاً أكثر تكراراً.' },
    ],
  },
  'q-L15-036-06': {
    vignette: { en: 'Staff consider tying a confused patient into a chair overnight.', ar: 'يفكر الطاقم بربط مريض مشوش في كرسي طوال الليل.' },
    optionRationales: [
      { en: 'Cost is not the clinical objection to using restraints.', ar: 'التكلفة ليست الاعتراض السريري على استخدام القيود أبداً.' },
      { en: 'Correct — restraints raise injury, delirium and deconditioning risks substantially.', ar: 'صحيح — القيود ترفع مخاطر الإصابة والهذيان والضعف كثيراً.' },
      { en: 'Patients climb over restraints and fall from greater heights.', ar: 'المرضى يتسلقون فوق القيود ويسقطون من ارتفاعات أكبر.' },
      { en: 'Restraint is distressing and undermines dignity and trust.', ar: 'التقييد مؤلم نفسياً ويقوّض الكرامة والثقة لدى المريض.' },
    ],
  },
  'q-L15-036-07': {
    vignette: { en: 'A patient is found on the bathroom floor, unsure what happened.', ar: 'يُوجد مريض على أرض الحمام، غير متأكد مما حدث.' },
    optionRationales: [
      { en: 'Lifting quickly can worsen an unseen fracture or spinal injury.', ar: 'الرفع السريع قد يفاقم كسراً أو إصابة عمود غير مرئية.' },
      { en: 'Correct — assessing for injury before moving prevents further harm.', ar: 'صحيح — تقييم الإصابة قبل التحريك يمنع مزيداً من الضرر.' },
      { en: 'Walking them masks injury and risks another collapse.', ar: 'إمشاؤهم يخفي الإصابة ويخاطر بانهيار آخر مفاجئ عليهم.' },
      { en: 'Documentation matters later; immediate assessment comes first always.', ar: 'التوثيق مهم لاحقاً؛ التقييم الفوري يأتي أولاً دائماً.' },
    ],
  },
  'q-L15-036-08': {
    vignette: { en: 'A patient on anticoagulation bumps her head but feels fine.', ar: 'مريضة على مضاد تخثر تصدم رأسها لكنها تشعر بخير.' },
    optionRationales: [
      { en: 'Observation alone can miss delayed bleeding inside the skull.', ar: 'الملاحظة وحدها قد تفوت نزيفاً متأخراً داخل الجمجمة.' },
      { en: 'Correct — anticoagulation lowers the threshold for imaging and reporting.', ar: 'صحيح — مضاد التخثر يخفض عتبة التصوير والإبلاغ الفوري.' },
      { en: 'Waiting for symptoms allows a bleed to expand dangerously.', ar: 'انتظار الأعراض يسمح للنزيف بالتمدد بشكل خطير جداً.' },
      { en: 'Ice treats the scalp, not possible intracranial bleeding.', ar: 'الثلج يعالج فروة الرأس، لا نزيفاً محتملاً داخل الجمجمة.' },
    ],
  },
  'q-L15-036-09': {
    vignette: { en: 'A patient tries climbing from a high bed to reach the toilet.', ar: 'يحاول مريض النزول من سرير عالٍ للوصول للمرحاض.' },
    optionRationales: [
      { en: 'A high bed increases fall distance and injury severity.', ar: 'سرير عالٍ يزيد مسافة السقوط وشدة الإصابة الناتجة.' },
      { en: 'Correct — low bed, dry floor and reachable bell remove hazards.', ar: 'صحيح — سرير منخفض وأرض جافة وجرس بمتناول اليد يزيل المخاطر.' },
      { en: 'Dim lighting hides obstacles and worsens orientation at night.', ar: 'إضاءة خافتة تخفي العوائق وتفاقم التوجيه أثناء الليل.' },
      { en: 'Removing aids forces unsupported, unsafe walking attempts instead.', ar: 'إزالة الوسائل تفرض محاولات مشي غير مدعومة وغير آمنة.' },
    ],
  },
  'q-L15-036-10': {
    vignette: { en: 'Standing after days in bed makes a frail patient dizzy.', ar: 'الوقوف بعد أيام بالسرير يجعل مريضاً واهناً يشعر بدوار.' },
    optionRationales: [
      { en: 'It causes real falls and fractures, so not harmless.', ar: 'يسبب سقوطاً وكسوراً حقيقية، فليس غير ضار أبداً.' },
      { en: 'Correct — postural drops cause dizziness and falls, especially after rest.', ar: 'صحيح — انخفاض الوضعية يسبب دواراً وسقوطاً، خاصة بعد الراحة.' },
      { en: 'Medicines and autonomic failure also cause it, not dehydration alone.', ar: 'الأدوية وفشل الجهاز الذاتي يسببانه أيضاً، لا الجفاف وحده.' },
      { en: 'More bed rest worsens deconditioning and the postural drop.', ar: 'مزيد راحة بالسرير يفاقم الضعف وانخفاض الضغط الوضعي.' },
    ],
  },
  'q-L15-036-11': {
    vignette: { en: 'A frail patient begins eating better and joining exercise classes.', ar: 'يبدأ مريض واهن الأكل أفضل والانضمام لحصص تمرين.' },
    optionRationales: [
      { en: 'Correct — nutrition, exercise and medicine review can reverse frailty.', ar: 'صحيح — تغذية وتمرين ومراجعة دواء يمكنها عكس الوهن.' },
      { en: 'Sedation reduces activity, appetite and muscle strength further.', ar: 'التخدير يقلل النشاط والشهية وقوة العضلات أكثر فأكثر.' },
      { en: 'Prolonged bed rest accelerates muscle loss and dependence.', ar: 'الراحة الطويلة بالسرير تسرّع فقدان العضلات والاعتماد.' },
      { en: 'Isolation worsens mood, appetite and motivation to move.', ar: 'العزلة تفاقم المزاج والشهية والدافعية للحركة اليومية.' },
    ],
  },
  'q-L15-036-12': {
    vignette: { en: 'An older person lay on a cold floor all night undiscovered.', ar: 'رقد مسن على أرض باردة طوال الليل دون اكتشاف.' },
    optionRationales: [
      { en: 'Correct — dehydration, hypothermia and muscle breakdown follow a long lie.', ar: 'صحيح — جفاف وانخفاض حرارة وتكسر عضلات يتبع رقوداً طويلاً.' },
      { en: 'Hours immobile on the floor weaken rather than strengthen.', ar: 'ساعات بلا حركة على الأرض تضعف لا تقوّي.' },
      { en: 'Pressure usually falls with dehydration, not rises sustainably.', ar: 'الضغط ينخفض عادة مع الجفاف، لا يرتفع باستمرار.' },
      { en: 'Excess red cells are not a consequence of lying long.', ar: 'زيادة كريات الدم الحمراء ليست نتيجة الرقود الطويل.' },
    ],
  },
  // quiz-NV-L15-037 — Assistive Technology and Adaptive Equipment in Rehabilitation
  'q-L15-037-01': {
    vignette: { en: 'A communication board helps a patient with no speech make choices.', ar: 'لوحة تواصل تساعد مريضاً بلا كلام على اتخاذ خيارات.' },
    optionRationales: [
      { en: 'Simple non-electronic aids count just as much as devices.', ar: 'وسائل بسيطة غير إلكترونية تُحتسب بقدر الأجهزة تماماً.' },
      { en: 'Correct — anything maintaining or improving function qualifies as assistive technology.', ar: 'صحيح — أي شيء يحافظ على الوظيفة أو يحسّنها يعد تقنية مساعدة.' },
      { en: 'Home and community equipment are equally included in this.', ar: 'معدات المنزل والمجتمع مشمولة بالقدر نفسه في هذا.' },
      { en: 'Surgery is a procedure, not a device or system.', ar: 'الجراحة إجراء، لا جهاز أو نظام مساعد أبداً.' },
    ],
  },
  'q-L15-037-02': {
    vignette: { en: 'A wheelchair is requested for a flat with narrow doorways upstairs.', ar: 'يُطلب كرسي متحرك لشقة بأبواب ضيقة في طابق علوي.' },
    optionRationales: [
      { en: 'Diagnosis alone says nothing about home or support realities.', ar: 'التشخيص وحده لا يقول شيئاً عن واقع المنزل والدعم.' },
      { en: 'Correct — function, cognition, layout and helpers determine suitability together.', ar: 'صحيح — وظيفة وإدراك وتخطيط ومساعدون يحددون الملاءمة معاً.' },
      { en: 'Weight matters for limits, but is only one factor.', ar: 'الوزن مهم للحدود، لكنه عامل واحد فقط لا غير.' },
      { en: 'Budget cannot substitute for assessing the person and place.', ar: 'الميزانية لا تعوّض تقييم الشخص والمكان معاً أبداً.' },
    ],
  },
  'q-L15-037-03': {
    vignette: { en: 'A borrowed frame leaves a patient stooping with aching shoulders.', ar: 'إطار مستعار يترك مريضاً منحنياً بكتفين مؤلمتين جداً.' },
    optionRationales: [
      { en: 'Colour has no bearing on safety or posture outcomes.', ar: 'اللون لا علاقة له بنتائج السلامة أو الوضعية.' },
      { en: 'Correct — height and weight limit decide safety and posture.', ar: 'صحيح — الارتفاع وحد الوزن يقرران السلامة والوضعية معاً.' },
      { en: 'Brand name does not guarantee correct fit for this patient.', ar: 'اسم العلامة لا يضمن ملاءمة صحيحة لهذا المريض.' },
      { en: 'Country of origin is irrelevant to safe device use.', ar: 'بلد المنشأ لا صلة له بالاستخدام الآمن للجهاز.' },
    ],
  },
  'q-L15-037-04': {
    vignette: { en: 'An expensive aid sits unused in a cupboard after discharge.', ar: 'وسيلة غالية تبقى غير مستخدمة في خزانة بعد الخروج.' },
    optionRationales: [
      { en: 'Correct — poor fit with person or home leads to abandonment.', ar: 'صحيح — ملاءمة ضعيفة للشخص أو المنزل تقود للهجر.' },
      { en: 'Training improves use; it does not cause abandonment.', ar: 'التدريب يحسّن الاستخدام؛ ولا يسبب هجر الوسيلة أبداً.' },
      { en: 'Written instructions support use rather than discouraging it.', ar: 'تعليمات مكتوبة تدعم الاستخدام بدل تثبيطه لدى المريض.' },
      { en: 'Follow-up catches problems early and sustains device use.', ar: 'المتابعة تلتقط المشاكل مبكراً وتديم استخدام الجهاز بانتظام.' },
    ],
  },
  'q-L15-037-05': {
    vignette: { en: 'Stepping over a bath edge is where a patient nearly falls.', ar: 'تجاوز حافة حوض الاستحمام حيث كاد مريض يسقط.' },
    optionRationales: [
      { en: 'A sofa does nothing for the riskiest room transfers.', ar: 'أريكة لا تفعل شيئاً لأخطر انتقالات الغرف بالمنزل.' },
      { en: 'Correct — grab rails and level-access shower transform bathroom safety.', ar: 'صحيح — قضبان إمساك ودش بمستوى الأرض يحوّلان سلامة الحمام.' },
      { en: 'A television adds entertainment, not fall prevention at all.', ar: 'تلفاز يضيف ترفيهاً، لا منع سقوط على الإطلاق.' },
      { en: 'Bathroom carpet stays damp and can slip underfoot dangerously.', ar: 'سجادة حمام تبقى رطبة وقد تنزلق تحت القدم بخطورة.' },
    ],
  },
  'q-L15-037-06': {
    vignette: { en: 'Discharge is tomorrow and a new frame waits by the bed.', ar: 'الخروج غداً وإطار جديد ينتظر بجانب السرير جاهزاً.' },
    optionRationales: [
      { en: 'Silent handover leaves errors undiscovered until an accident happens.', ar: 'تسليم صامت يترك أخطاء غير مكتشفة حتى يقع حادث.' },
      { en: 'Correct — observing correct use catches errors before discharge home.', ar: 'صحيح — ملاحظة الاستخدام الصحيح تلتقط الأخطاء قبل الخروج للمنزل.' },
      { en: 'Family may be absent, untrained or unable to teach.', ar: 'العائلة قد تغيب أو لا تتدرب أو تعجز عن التعليم.' },
      { en: 'Delaying provision leaves the patient immobile and deconditioning meanwhile.', ar: 'تأخير التوفير يترك المريض بلا حركة ويضعف في هذه الأثناء.' },
    ],
  },
  'q-L15-037-07': {
    vignette: { en: 'Shoulders shrug towards ears with every step using a frame.', ar: 'ترتفع الكتفان نحو الأذنين مع كل خطوة بالإطار.' },
    optionRationales: [
      { en: 'Correct — an over-high frame strains shoulders and ruins posture.', ar: 'صحيح — إطار عالٍ جداً يجهد الكتفين ويفسد الوضعية.' },
      { en: 'Poor posture slows walking rather than speeding it up.', ar: 'وضعية رديئة تبطئ المشي بدل تسريعه لدى المريض.' },
      { en: 'Balance worsens when grips sit at the wrong height.', ar: 'التوازن يسوء عندما تكون المقابض بارتفاع خاطئ تماماً.' },
      { en: 'Wrong height has clear musculoskeletal and safety effects.', ar: 'ارتفاع خاطئ له آثار عضلية وسلامة واضحة جداً.' },
    ],
  },
  'q-L15-037-08': {
    vignette: { en: 'A community nurse visits and asks what equipment was supplied.', ar: 'تزور ممرضة مجتمع وتسأل ما المعدات التي زُوّدت.' },
    optionRationales: [
      { en: 'No record breaks continuity and accountability for the equipment.', ar: 'غياب سجل يكسر الاستمرارية والمساءلة عن المعدات المزودة.' },
      { en: 'Correct — recording provision and training supports continuity of care.', ar: 'صحيح — تسجيل التوفير والتدريب يدعم استمرارية الرعاية المقدمة.' },
      { en: 'Delivery details alone omit what was given and taught.', ar: 'تفاصيل التوصيل وحدها تحذف ما أُعطي وعُلّم للمريض.' },
      { en: 'Cost alone tells the next clinician nothing clinically useful.', ar: 'التكلفة وحدها لا تخبر الطبيب التالي شيئاً مفيداً سريرياً.' },
    ],
  },
  'q-L15-037-09': {
    vignette: { en: 'Strength returns, yet a patient still leans fully on a frame.', ar: 'تعود القوة، لكن مريضاً ما زال يتكئ كلياً على إطار.' },
    optionRationales: [
      { en: 'Selling devices is not a clinical rehabilitation goal.', ar: 'بيع الأجهزة ليس هدفاً سريرياً للتأهيل على الإطلاق.' },
      { en: 'Correct — changing needs require reviewed goals and progressed equipment.', ar: 'صحيح — احتياجات متغيرة تتطلب أهدافاً مراجعة ومعدات متقدمة.' },
      { en: 'Expiry dates do not drive rehabilitation equipment planning.', ar: 'تواريخ الانتهاء لا تقود تخطيط معدات التأهيل أبداً.' },
      { en: 'Progression needs more coaching, not less training overall.', ar: 'التقدم يحتاج تدريباً أكثر، لا تدريباً أقل عموماً.' },
    ],
  },
  'q-L15-037-10': {
    vignette: { en: 'Dressing, cooking and bathing tasks all need practical adaptation assessment.', ar: 'مهام اللبس والطبخ والاستحمام تحتاج تقييم تكييف عملي.' },
    optionRationales: [
      { en: 'Correct — occupational therapy leads daily-task and equipment assessment.', ar: 'صحيح — العلاج الوظيفي يقود تقييم المهام اليومية والمعدات.' },
      { en: 'Radiographers image the body, not assess home adaptations.', ar: 'فنيو الأشعة يصورون الجسم، لا يقيمون تكييفات المنزل.' },
      { en: 'Phlebotomists take blood samples, not lead equipment assessment.', ar: 'فنيو سحب الدم يأخذون عينات، لا يقودون تقييم المعدات.' },
      { en: 'Porters move patients and goods, not prescribe adaptations.', ar: 'الحمالون ينقلون مرضى وبضائع، لا يصفون تكييفات منزلية.' },
    ],
  },
  'q-L15-037-11': {
    vignette: { en: 'A bulky device will not fit through a small car boot.', ar: 'جهاز ضخم لن يدخل صندوق سيارة صغيرة أبداً.' },
    optionRationales: [
      { en: 'Matching ward brands does not help use at home.', ar: 'مطابقة علامات الجناح لا تساعد الاستخدام في المنزل.' },
      { en: 'Correct — usability, storage and transport decide real-world use.', ar: 'صحيح — قابلية الاستخدام والتخزين والنقل تقرر الاستخدام الواقعي.' },
      { en: 'Newest models can be impractical, fragile or unnecessarily complex.', ar: 'أحدث الطرازات قد تكون غير عملية أو هشة أو معقدة.' },
      { en: 'Identical devices ignore differing bodies, homes and goals.', ar: 'أجهزة متطابقة تتجاهل اختلاف الأجسام والمنازل والأهداف الشخصية.' },
    ],
  },
  'q-L15-037-12': {
    vignette: { en: 'A frame wheel buckles at home on a Sunday evening.', ar: 'تنثني عجلة إطار بالمنزل مساء يوم أحد.' },
    optionRationales: [
      { en: 'Home repairs can make equipment unsafe and void support.', ar: 'إصلاحات منزلية قد تجعل المعدات غير آمنة وتلغي الدعم.' },
      { en: 'Correct — a known maintenance route and contact prevent hazards.', ar: 'صحيح — مسار صيانة معروف وجهة اتصال يمنعان المخاطر.' },
      { en: 'Stopping activity causes deconditioning while awaiting simple replacement.', ar: 'إيقاف النشاط يسبب ضعفاً أثناء انتظار استبدال بسيط للمعدة.' },
      { en: 'Silence leaves broken equipment as a fall hazard.', ar: 'الصمت يترك معدات مكسورة خطر سقوط على المريض.' },
    ],
  },
  // quiz-NV-L15-038 — Discharge Planning and Community Reintegration After Rehabilitation
  'q-L15-038-01': {
    vignette: { en: 'A patient arrives for rehabilitation already worried about managing stairs home.', ar: 'يصل مريض للتأهيل قلقاً أصلاً بشأن تدبير سلالم المنزل.' },
    optionRationales: [
      { en: 'Starting then leaves no time for equipment or referrals.', ar: 'البدء حينها لا يترك وقتاً للمعدات أو الإحالات اللازمة.' },
      { en: 'Correct — beginning at admission allows referrals, equipment and family preparation.', ar: 'صحيح — البدء عند الدخول يتيح إحالات ومعدات وتحضير عائلة.' },
      { en: 'Bed pressure produces rushed, unsafe discharge decisions for patients.', ar: 'ضغط الأسرة ينتج قرارات خروج متسرعة وغير آمنة للمرضى.' },
      { en: 'Follow-up happens after discharge, far too late for planning.', ar: 'المتابعة تحدث بعد الخروج، متأخرة جداً عن التخطيط.' },
    ],
  },
  'q-L15-038-02': {
    vignette: { en: 'A third-floor flat without a lift shapes every rehabilitation goal.', ar: 'شقة بالطابق الثالث بلا مصعد تشكل كل هدف تأهيلي.' },
    optionRationales: [
      { en: 'Favourite food does not determine whether discharge is feasible.', ar: 'الطعام المفضل لا يحدد إن كان الخروج ممكناً.' },
      { en: 'Correct — household support and stairs decide what discharge requires.', ar: 'صحيح — دعم المنزل والسلالم يقرران ما يتطلبه الخروج.' },
      { en: 'Newspaper choice has no bearing on safe discharge planning.', ar: 'اختيار الصحيفة لا علاقة له بتخطيط خروج آمن.' },
      { en: 'Blood group rarely changes rehabilitation discharge arrangements at all.', ar: 'فصيلة الدم نادراً ما تغير ترتيبات خروج التأهيل.' },
    ],
  },
  'q-L15-038-03': {
    vignette: { en: 'Two lists disagree, and a stopped medicine still appears on one.', ar: 'قائمتان تختلفان، ودواء موقوف ما زال يظهر على إحداهما.' },
    optionRationales: [
      { en: 'Restarting everything reintroduces medicines deliberately stopped for harm.', ar: 'إعادة كل شيء تعيد أدوية أُوقفت عمداً لضررها.' },
      { en: 'Correct — comparing lists and stopping unneeded medicines prevents duplication.', ar: 'صحيح — مقارنة القوائم وإيقاف غير اللازم يمنع التكرار.' },
      { en: 'Stopping everything withdraws essential treatment the patient still needs.', ar: 'إيقاف كل شيء يسحب علاجاً أساسياً ما زال المريض يحتاجه.' },
      { en: 'Cheapest choice ignores effectiveness, interactions and patient suitability.', ar: 'الاختيار الأرخص يتجاهل الفعالية والتفاعلات وملاءمة المريض للدواء.' },
    ],
  },
  'q-L15-038-04': {
    vignette: { en: 'A biopsy result will only return after the patient leaves hospital.', ar: 'نتيجة خزعة ستعود فقط بعد مغادرة المريض المستشفى.' },
    optionRationales: [
      { en: 'Correct — pending results with a named follower prevent missed diagnoses.', ar: 'صحيح — نتائج معلقة بمتابع مسمى تمنع تشخيصات فائتة خطيرة.' },
      { en: 'Ward menus give the next clinician no clinical information.', ar: 'قوائم طعام الجناح لا تعطي الطبيب التالي معلومة سريرية.' },
      { en: 'Staff names alone omit diagnoses, medicines and pending results.', ar: 'أسماء الطاقم وحدها تحذف تشخيصات وأدوية ونتائج معلقة.' },
      { en: 'Visitor policy is irrelevant to continuing clinical care.', ar: 'سياسة الزوار لا صلة لها باستمرار الرعاية السريرية.' },
    ],
  },
  'q-L15-038-05': {
    vignette: { en: 'Nobody told the community team a medicine had been changed.', ar: 'لم يخبر أحد فريق المجتمع أن دواءً قد تغيّر.' },
    optionRationales: [
      { en: 'Correct — transition and communication gaps cause most post-discharge harm.', ar: 'صحيح — فجوات الانتقال والتواصل تسبب معظم ضرر ما بعد الخروج.' },
      { en: 'Clear information protects patients; confusion is the danger.', ar: 'معلومة واضحة تحمي المرضى؛ الارتباك هو الخطر الحقيقي.' },
      { en: 'Early follow-up catches problems before they become readmissions.', ar: 'متابعة مبكرة تلتقط المشاكل قبل أن تصبح إعادة دخول.' },
      { en: 'Written plans reduce reliance on memory during transitions.', ar: 'خطط مكتوبة تقلل الاعتماد على الذاكرة أثناء الانتقالات.' },
    ],
  },
  'q-L15-038-06': {
    vignette: { en: 'Stiff hands struggle with childproof caps on new medicine bottles.', ar: 'يدان متصلّبتان تكافحان أغطية أمان على زجاجات دواء جديدة.' },
    optionRationales: [
      { en: 'Patients often say yes while quietly unable to manage.', ar: 'المرضى غالباً يقولون نعم وهم عاجزون بهدوء عن التدبير.' },
      { en: 'Correct — watching containers opened and labels read reveals ability.', ar: 'صحيح — مشاهدة فتح العبوات وقراءة الملصقات تكشف القدرة.' },
      { en: 'A leaflet cannot test vision, dexterity or understanding.', ar: 'نشرة لا تستطيع اختبار البصر أو البراعة أو الفهم.' },
      { en: 'Assumed carers may be absent, ill or unwilling.', ar: 'مقدمو رعاية مفترضون قد يغيبون أو يمرضون أو يرفضون.' },
    ],
  },
  'q-L15-038-07': {
    vignette: { en: 'Two days home, a patient is unsure which tablet stopped.', ar: 'بعد يومين بالمنزل، مريض غير متأكد أي قرص توقف.' },
    optionRationales: [
      { en: 'A call complements clinic review; it cannot examine patients.', ar: 'مكالمة تكمل مراجعة العيادة؛ ولا تستطيع فحص المرضى.' },
      { en: 'Correct — early contact detects problems and answers questions promptly.', ar: 'صحيح — اتصال مبكر يكشف المشاكل ويجيب الأسئلة بسرعة.' },
      { en: 'Calls generate documentation rather than reducing its need.', ar: 'المكالمات تولّد توثيقاً بدل تقليل الحاجة إليه أبداً.' },
      { en: 'Value comes from safety, not from a legal mandate.', ar: 'القيمة تأتي من السلامة، لا من إلزام قانوني.' },
    ],
  },
  'q-L15-038-08': {
    vignette: { en: 'A patient asks about returning to work and Friday football.', ar: 'يسأل مريض عن العودة للعمل وكرة قدم الجمعة.' },
    optionRationales: [
      { en: 'Correct — reintegration means resuming work and social roles again.', ar: 'صحيح — إعادة الاندماج تعني استئناف العمل والأدوار الاجتماعية مجدداً.' },
      { en: 'Staying indoors shrinks life and worsens mood and fitness.', ar: 'البقاء بالداخل يقلّص الحياة ويفاقم المزاج واللياقة البدنية.' },
      { en: 'Avoiding transport cuts access to work, care and friends.', ar: 'تجنب النقل يقطع الوصول للعمل والرعاية والأصدقاء معاً.' },
      { en: 'Stopping hobbies removes identity, pleasure and motivating goals.', ar: 'إيقاف الهوايات يزيل الهوية والمتعة والأهداف المحفزة للمريض.' },
    ],
  },
  'q-L15-038-09': {
    vignette: { en: 'The rehabilitation centre is two bus rides from a rural home.', ar: 'مركز التأهيل على بعد رحلتي حافلة من منزل ريفي.' },
    optionRationales: [
      { en: 'Staff transport is irrelevant to this patient discharge plan.', ar: 'نقل الطاقم لا صلة له بخطة خروج هذا المريض.' },
      { en: 'Correct — unreachable follow-up and rehabilitation simply will not happen.', ar: 'صحيح — متابعة وتأهيل لا يمكن الوصول إليهما لن يحدثا.' },
      { en: 'Parking cost is minor beside whether travel is possible.', ar: 'تكلفة المواقف بسيطة بجانب إن كان السفر ممكناً.' },
      { en: 'Transport determines attendance, so it is highly relevant.', ar: 'النقل يحدد الحضور، فهو ذو صلة كبيرة جداً.' },
    ],
  },
  'q-L15-038-10': {
    vignette: { en: 'A widower goes home alone with unfamiliar medicines and no appointments.', ar: 'أرمل يعود وحيداً بأدوية غير مألوفة وبلا مواعيد.' },
    optionRationales: [
      { en: 'Correct — isolation, new medicines and no follow-up combine dangerously.', ar: 'صحيح — عزلة وأدوية جديدة وبلا متابعة تجتمع بخطورة.' },
      { en: 'Family support with booked follow-up is comparatively protective here.', ar: 'دعم عائلة مع متابعة محجوزة واقٍ بالمقارنة هنا.' },
      { en: 'Arranged transport removes a major barrier to follow-up care.', ar: 'نقل مرتب يزيل عائقاً رئيسياً أمام رعاية المتابعة.' },
      { en: 'Written instructions help patients manage safely at home.', ar: 'تعليمات مكتوبة تساعد المرضى التدبير بأمان في المنزل.' },
    ],
  },
  'q-L15-038-11': {
    vignette: { en: 'No visitors come, meals are skipped and exercises quietly stop.', ar: 'لا زوار يأتون، وجبات تُفوَّت وتمارين تتوقف بهدوء تام.' },
    optionRationales: [
      { en: 'Loneliness measurably affects health behaviour and clinical outcomes.', ar: 'الوحدة تؤثر قياسياً في السلوك الصحي والنتائج السريرية.' },
      { en: 'Correct — loneliness predicts readmission and undermines daily self-care.', ar: 'صحيح — الوحدة تتنبأ بإعادة الدخول وتقوّض العناية الذاتية اليومية.' },
      { en: 'Effects extend to eating, medicines, activity and readmission.', ar: 'الآثار تمتد للأكل والأدوية والنشاط وإعادة الدخول للمستشفى.' },
      { en: 'Social prescribing and community links can reduce loneliness.', ar: 'وصف اجتماعي وروابط مجتمع يمكنها تقليل الوحدة كثيراً.' },
    ],
  },
  'q-L15-038-12': {
    vignette: { en: 'At midnight a discharged patient notices spreading wound redness.', ar: 'منتصف الليل يلاحظ مريض خارج احمرار جرح منتشراً.' },
    optionRationales: [
      { en: 'Vague alarm for everything causes panic and unnecessary attendances.', ar: 'إنذار غامض لكل شيء يسبب ذعراً وحضوراً غير ضروري.' },
      { en: 'Correct — specific signs with a day-and-night contact prevent delay.', ar: 'صحيح — علامات محددة باتصال ليلاً ونهاراً تمنع التأخير.' },
      { en: 'Waiting lets infection or bleeding progress untreated at home.', ar: 'الانتظار يدع عدوى أو نزيفاً يتقدم بلا علاج بالمنزل.' },
      { en: 'Emergency care suits some signs, not every question.', ar: 'رعاية الطوارئ تناسب بعض العلامات، لا كل سؤال.' },
    ],
  },
  // quiz-NV-L15-039 — Clinical Integration and Case Synthesis in Perioperative and Oncology Care
  'q-L15-039-01': {
    vignette: { en: 'Poor eating before surgery becomes a wound infection afterwards.', ar: 'أكل ضعيف قبل الجراحة يصبح عدوى جرح بعدها.' },
    optionRationales: [
      { en: 'Phases connect; upstream problems surface as downstream complications.', ar: 'المراحل متصلة؛ مشاكل المنبع تظهر مضاعفات في المصب.' },
      { en: 'Correct — risks often begin in the phase before they appear.', ar: 'صحيح — المخاطر غالباً تبدأ في المرحلة قبل ظهورها.' },
      { en: 'Complications arise on wards and at home too.', ar: 'المضاعفات تنشأ بالأجنحة والمنزل أيضاً، لا بالمسرح فقط.' },
      { en: 'Nutrition strongly influences healing, infection and treatment tolerance.', ar: 'التغذية تؤثر بقوة في الالتئام والعدوى وتحمل العلاج.' },
    ],
  },
  'q-L15-039-02': {
    vignette: { en: 'A postoperative patient is feverish, sore and frightened about results.', ar: 'مريض بعد جراحة محموم ومتألم وخائف بشأن النتائج.' },
    optionRationales: [
      { en: 'Anxiety matters, but possible sepsis can kill faster.', ar: 'القلق مهم، لكن إنتاناً محتملاً قد يقتل أسرع.' },
      { en: 'Correct — fever suggesting infection outranks comfort issues initially.', ar: 'صحيح — حمى توحي بعدوى تتفوق على قضايا الراحة أولاً.' },
      { en: 'Pain alone must not distract from investigating fever.', ar: 'الألم وحده يجب ألا يشتت عن استقصاء الحمى.' },
      { en: 'Discharge planning waits until infection is excluded or treated.', ar: 'تخطيط الخروج ينتظر استبعاد العدوى أو علاجها أولاً.' },
    ],
  },
  'q-L15-039-03': {
    vignette: { en: 'An abdominal examination is needed on a shared, busy ward.', ar: 'فحص بطن مطلوب في جناح مشترك مزدحم جداً.' },
    optionRationales: [
      { en: 'Unexplained exposure frightens patients and breaches respectful care.', ar: 'كشف بلا شرح يخيف المرضى وينتهك الرعاية المحترمة.' },
      { en: 'Correct — explaining actions and covering the patient preserves dignity.', ar: 'صحيح — شرح التصرفات وتغطية المريض يحفظان الكرامة الإنسانية.' },
      { en: 'Corridor discussion exposes confidential details to passers-by nearby.', ar: 'نقاش الممر يكشف تفاصيل سرية للمارة القريبين منهم.' },
      { en: 'Chaperone requests protect patient and clinician alike together.', ar: 'طلبات المرافق تحمي المريض والطبيب معاً في آن.' },
    ],
  },
  'q-L15-039-04': {
    vignette: { en: 'Pain keeps a patient in bed, breathing shallowly all day.', ar: 'ألم يبقي مريضاً بالسرير يتنفس سطحياً طوال اليوم.' },
    optionRationales: [
      { en: 'The main delay is functional, not direct wound healing.', ar: 'التأخير الرئيسي وظيفي، لا التئام جرح مباشر أبداً.' },
      { en: 'Correct — pain blocks mobilisation, deep breathing and timely discharge.', ar: 'صحيح — الألم يعيق الحركة والتنفس العميق والخروج في وقته.' },
      { en: 'Laboratory turnaround is unaffected by patient pain levels.', ar: 'زمن المختبر لا يتأثر بمستويات ألم المريض أبداً.' },
      { en: 'Visiting hours are administrative, not delayed by pain.', ar: 'ساعات الزيارة إدارية، لا يؤخرها الألم لدى المريض.' },
    ],
  },
  'q-L15-039-05': {
    vignette: { en: 'Vomiting after chemotherapy stops a patient drinking for days.', ar: 'قيء بعد علاج كيميائي يوقف شرب مريض لأيام.' },
    optionRationales: [
      { en: 'Correct — dehydration from nausea can delay the next cycle.', ar: 'صحيح — جفاف من الغثيان قد يؤخر الدورة التالية للعلاج.' },
      { en: 'Vomiting reduces absorption rather than improving it for patients.', ar: 'القيء يقلل الامتصاص بدل تحسينه لدى المرضى عموماً.' },
      { en: 'Persistent nausea suppresses appetite and nutritional intake badly.', ar: 'غثيان مستمر يقمع الشهية والمدخول الغذائي بشكل سيئ.' },
      { en: 'Fluid loss slows recovery and risks kidney injury.', ar: 'فقدان السوائل يبطئ التعافي ويخاطر بإصابة الكلى أيضاً.' },
    ],
  },
  'q-L15-039-06': {
    vignette: { en: 'Surgical and oncology teams give conflicting instructions at the bedside.', ar: 'فريقا الجراحة والأورام يعطيان تعليمات متضاربة عند السرير.' },
    optionRationales: [
      { en: 'Silent choice hides conflict and may follow wrong plan.', ar: 'اختيار صامت يخفي التضارب وقد يتبع خطة خاطئة.' },
      { en: 'Correct — escalating to a named clinician secures a documented decision.', ar: 'صحيح — تصعيد لطبيب مسمى يؤمّن قراراً موثقاً واضحاً.' },
      { en: 'Patients should not arbitrate professional disagreements about treatment.', ar: 'المرضى يجب ألا يحكّموا خلافات مهنية حول العلاج.' },
      { en: 'Delaying everything allows deterioration while teams remain divided.', ar: 'تأخير كل شيء يسمح بالتدهور بينما الفرق منقسمة.' },
    ],
  },
  'q-L15-039-07': {
    vignette: { en: 'A night team cannot tell who agreed yesterday treatment change.', ar: 'فريق ليل لا يعرف من وافق على تغيير علاج أمس.' },
    optionRationales: [
      { en: 'Verbal messages vanish across shifts and busy wards.', ar: 'رسائل شفهية تختفي عبر المناوبات والأجنحة المزدحمة بسرعة.' },
      { en: 'Correct — structured handover with dated decisions and owners reduces harm.', ar: 'صحيح — تسليم منظم بقرارات مؤرخة ومسؤولين يقلل الضرر.' },
      { en: 'Assumptions create gaps where nobody owns the task.', ar: 'افتراضات تصنع فجوات حيث لا أحد يملك المهمة.' },
      { en: 'Palliative input is essential when symptoms and goals matter.', ar: 'مدخلات تلطيفية أساسية عندما تهم الأعراض والأهداف للمريض.' },
    ],
  },
  'q-L15-039-08': {
    vignette: { en: 'A family wedding next week matters more than another appointment.', ar: 'زفاف عائلي الأسبوع القادم يهم أكثر من موعد آخر.' },
    optionRationales: [
      { en: 'The answer can genuinely reshape timing and treatment choices.', ar: 'الإجابة قد تعيد تشكيل التوقيت وخيارات العلاج فعلاً.' },
      { en: 'Correct — asking aligns complex care with patient priorities.', ar: 'صحيح — السؤال يوائم رعاية معقدة مع أولويات المريض.' },
      { en: 'Priorities do not predict surgical or chemotherapy complications.', ar: 'الأولويات لا تتنبأ بمضاعفات جراحة أو علاج كيميائي.' },
      { en: 'Consent still requires specific information and voluntary agreement.', ar: 'الموافقة ما زالت تتطلب معلومة محددة واتفاقاً طوعياً.' },
    ],
  },
  'q-L15-039-09': {
    vignette: { en: 'Clothes loosen rapidly before a planned chemotherapy cycle begins.', ar: 'الملابس تتسع بسرعة قبل بدء دورة علاج كيميائي مخططة.' },
    optionRationales: [
      { en: 'Silence lets malnutrition worsen treatment tolerance and complications.', ar: 'الصمت يدع سوء التغذية يفاقم تحمل العلاج والمضاعفات.' },
      { en: 'Correct — reporting enables nutrition support before treatment starts.', ar: 'صحيح — الإبلاغ يتيح دعم تغذية قبل بدء العلاج.' },
      { en: 'Vitamins alone do not correct protein-energy malnutrition properly.', ar: 'فيتامينات وحدها لا تصحح سوء تغذية البروتين والطاقة.' },
      { en: 'Indefinite delay may allow cancer to progress untreated.', ar: 'تأخير غير محدد قد يدع السرطان يتقدم بلا علاج.' },
    ],
  },
  'q-L15-039-10': {
    vignette: { en: 'A drain fills with blood and blood pressure is falling.', ar: 'مصرف يمتلئ بالدم وضغط الدم ينخفض بسرعة الآن.' },
    optionRationales: [
      { en: 'Analgesia does not restore circulation or stop bleeding.', ar: 'التسكين لا يستعيد الدورة الدموية ولا يوقف النزيف.' },
      { en: 'Correct — assessing circulation and escalating resuscitation comes first.', ar: 'صحيح — تقييم الدورة وتصعيد الإنعاش يأتيان أولاً دائماً.' },
      { en: 'Discharge during haemorrhage would be immediately life-threatening.', ar: 'خروج أثناء نزيف سيكون مهدداً للحياة فوراً بلا شك.' },
      { en: 'Documentation follows action; bleeding needs treatment now.', ar: 'التوثيق يتبع التصرف؛ النزيف يحتاج علاجاً الآن فوراً.' },
    ],
  },
  'q-L15-039-11': {
    vignette: { en: 'Three teams describe three different versions of the plan.', ar: 'ثلاثة فرق تصف ثلاث نسخ مختلفة من الخطة.' },
    optionRationales: [
      { en: 'Excluding the patient removes their voice from decisions.', ar: 'استبعاد المريض يزيل صوته من القرارات المتخذة عنه.' },
      { en: 'Correct — one consistent plan with understanding checked prevents confusion.', ar: 'صحيح — خطة واحدة متسقة بفحص فهم تمنع الارتباك.' },
      { en: 'Separate versions guarantee contradiction, anxiety and missed tasks.', ar: 'نسخ منفصلة تضمن تناقضاً وقلقاً ومهام فائتة كثيرة.' },
      { en: 'Avoidance abandons the patient inside a complex system.', ar: 'التجنب يهجر المريض داخل نظام معقد ومربك جداً.' },
    ],
  },
  'q-L15-039-12': {
    vignette: { en: 'A fasting patient waits hours, thirsty and needing the toilet.', ar: 'مريض صائم ينتظر ساعات عطشاناً ومحتاجاً للمرحاض بشدة.' },
    optionRationales: [
      { en: 'Vital signs are routinely measured and rarely overlooked.', ar: 'علامات حيوية تُقاس روتينياً ونادراً ما تُفوَّت أبداً.' },
      { en: 'Correct — thirst, toileting and modesty are easily overlooked basics.', ar: 'صحيح — عطش ومرحاض وحشمة أساسيات تُفوَّت بسهولة كبيرة.' },
      { en: 'Wound checks are scheduled parts of postoperative observation.', ar: 'فحوص جرح أجزاء مجدولة من ملاحظة ما بعد الجراحة.' },
      { en: 'Medication rounds have systems prompting timely administration daily.', ar: 'جولات دواء لها أنظمة تنبه للإعطاء في وقته يومياً.' },
    ],
  },
};
