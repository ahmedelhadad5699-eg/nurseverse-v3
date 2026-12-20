/**
 * Phase 32 question depth, batch 32 — quiz-NV-L14-026 (Acute
 * Respiratory Distress), quiz-NV-L14-027 (Non-Invasive Ventilation),
 * quiz-NV-L14-028 (Mechanical Ventilation Basics), quiz-NV-L14-029
 * (Vasopressors and Inotropes), quiz-NV-L14-030 (Invasive Monitoring)
 * and quiz-NV-L14-031 (Central Venous Access).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH32_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L14-026 — Acute Respiratory Distress
  'q-L14-026-01': {
    vignette: { en: 'A breathless patient who was wheezing loudly now has a quiet chest and looks exhausted.', ar: 'مريض ضيق النفس كان يصفّر بصوت عالٍ والآن صدره هادئ ويبدو منهكاً.' },
    optionRationales: [
      { en: 'A quieter chest with worse distress is deterioration, not improvement, and needs urgent help.', ar: 'صدر أهدأ مع ضيق أسوأ هو تدهور لا تحسن، ويحتاج مساعدة عاجلة.' },
      { en: 'Correct — too little air is moving to make sound, signalling critical obstruction and impending failure.', ar: 'صحيح — هواء قليل جداً يتحرك فلا يصدر صوتاً، مما يشير لانسداد حرج وفشل وشيك.' },
      { en: 'A mild attack still allows good air entry and speech; silence here means the opposite.', ar: 'النوبة الخفيفة تسمح بدخول هواء جيد وكلام؛ والصمت هنا يعني العكس.' },
      { en: 'Normal findings would include comfortable breathing and clear air entry throughout.', ar: 'النتائج الطبيعية تشمل تنفساً مريحاً ودخول هواء واضحاً في كل مكان.' },
    ],
  },
  'q-L14-026-02': {
    vignette: { en: 'A nurse titrates oxygen for an acutely ill adult and checks the prescribed saturation target.', ar: 'ممرضة تعاير الأكسجين لبالغ مريض بشدة وتتحقق من هدف التشبع الموصوف.' },
    optionRationales: [
      { en: 'That range is too low for most acutely ill adults and risks tissue hypoxia.', ar: 'هذا النطاق منخفض جداً لمعظم البالغين المرضى بشدة ويخاطر بنقص أكسجين الأنسجة.' },
      { en: 'Correct — this range meets oxygen needs for most acutely ill adults without excess oxygen harm.', ar: 'صحيح — هذا النطاق يلبي احتياجات الأكسجين لمعظم البالغين المرضى بشدة دون ضرر الأكسجين الزائد.' },
      { en: 'Chasing a perfect reading causes hyperoxia, which harms critically ill patients.', ar: 'مطاردة قراءة مثالية تسبب فرط أكسجة يضر المرضى الحرجين.' },
      { en: 'That lower range is reserved for patients at risk of carbon dioxide retention.', ar: 'ذلك النطاق الأدنى محفوظ للمرضى المعرضين لاحتباس ثاني أكسيد الكربون.' },
    ],
  },
  'q-L14-026-03': {
    vignette: { en: 'A patient with chronic lung disease becomes drowsy after uncontrolled high-flow oxygen.', ar: 'مريض بمرض رئة مزمن يصبح نعساناً بعد أكسجين عالي التدفق غير مضبوط.' },
    optionRationales: [
      { en: 'Correct — controlled oxygen to this lower target reduces worsening carbon dioxide retention.', ar: 'صحيح — الأكسجين المضبوط لهذا الهدف الأدنى يقلل تفاقم احتباس ثاني أكسيد الكربون.' },
      { en: 'The usual higher target can worsen hypercapnia in this specific patient group.', ar: 'الهدف الأعلى المعتاد قد يفاقم فرط ثاني أكسيد الكربون في هذه الفئة تحديداً.' },
      { en: 'Full saturation here risks dangerous drowsiness and ventilatory failure from retained gas.', ar: 'التشبع الكامل هنا يخاطر بنعاس خطير وفشل تهوية من الغاز المحتبس.' },
      { en: 'That range is too low and exposes the patient to harmful hypoxia instead.', ar: 'ذلك النطاق منخفض جداً ويعرض المريض لنقص أكسجين ضار بدلاً من ذلك.' },
    ],
  },
  'q-L14-026-04': {
    vignette: { en: 'A critically ill patient arrives hypoxic and a reservoir mask is applied immediately.', ar: 'مريض حرج يصل ناقص الأكسجة ويُطبق قناع خزان فوراً.' },
    optionRationales: [
      { en: 'A low flow cannot fill the reservoir or deliver the high fraction this patient needs.', ar: 'تدفق منخفض لا يملأ الخزان ولا يوصل الكسر العالي الذي يحتاجه هذا المريض.' },
      { en: 'Correct — high flow fills the reservoir for a high fraction, then it is titrated to target.', ar: 'صحيح — التدفق العالي يملأ الخزان لكسر عالٍ، ثم يُعاير نحو الهدف.' },
      { en: 'That flow may suit a simple mask but leaves a reservoir bag collapsing on inspiration.', ar: 'ذلك التدفق قد يناسب قناعاً بسيطاً لكنه يترك كيس الخزان ينهار عند الشهيق.' },
      { en: 'A trickle through a reservoir mask delivers far too little oxygen in critical illness.', ar: 'تدفق ضئيل عبر قناع خزان يوصل أكسجيناً قليلاً جداً في المرض الحرج.' },
    ],
  },
  'q-L14-026-05': {
    vignette: { en: 'A nurse needs a known, fixed oxygen fraction for a patient retaining carbon dioxide.', ar: 'ممرضة تحتاج كسر أكسجين معروفاً ثابتاً لمريض يحتفظ بثاني أكسيد الكربون.' },
    optionRationales: [
      { en: 'Cannula delivery varies with breathing pattern, so the fraction is only approximate.', ar: 'توصيل القنية يختلف مع نمط التنفس، لذا الكسر تقريبي فقط.' },
      { en: 'Correct — the venturi entrains air at a fixed ratio, giving a precise known fraction.', ar: 'صحيح — الفنتوري يسحب الهواء بنسبة ثابتة، فيعطي كسراً معروفاً دقيقاً.' },
      { en: 'A simple mask fraction changes with flow and breathing, so it is imprecise.', ar: 'كسر القناع البسيط يتغير مع التدفق والتنفس، لذا هو غير دقيق.' },
      { en: 'A nasal catheter gives an unpredictable fraction and is rarely used for control.', ar: 'القسطرة الأنفية تعطي كسراً غير متوقع ونادراً ما تُستخدم للضبط.' },
    ],
  },
  'q-L14-026-06': {
    vignette: { en: 'A recovering patient is left on high-flow oxygen long after saturation reached target.', ar: 'مريض يتعافى يُترك على أكسجين عالي التدفق طويلاً بعد بلوغ التشبع الهدف.' },
    optionRationales: [
      { en: 'Excess oxygen does not reduce delivery; its harm comes from toxicity and atelectasis.', ar: 'الأكسجين الزائد لا يقلل التوصيل؛ وضرره من السمية والانخماص.' },
      { en: 'Correct — hyperoxia raises mortality in critical illness and washes nitrogen out of alveoli.', ar: 'صحيح — فرط الأكسجة يرفع الوفيات في المرض الحرج ويغسل النيتروجين من الحويصلات.' },
      { en: 'Temperature is not the mechanism; free radicals and alveolar collapse are.', ar: 'الحرارة ليست الآلية؛ بل الجذور الحرة وانهيار الحويصلات.' },
      { en: 'More oxygen than needed worsens outcomes rather than improving them.', ar: 'أكسجين أكثر من اللازم يسوء النتائج بدل تحسينها.' },
    ],
  },
  'q-L14-026-07': {
    vignette: { en: 'Four breathless patients are reviewed and the nurse must escalate one immediately.', ar: 'أربعة مرضى ضيقي النفس يُراجعون والممرضة يجب أن تصعّد واحداً فوراً.' },
    optionRationales: [
      { en: 'Comfortable speech with saturation in target is reassuring and needs routine monitoring.', ar: 'كلام مريح مع تشبع في الهدف مطمئن ويحتاج مراقبة روتينية.' },
      { en: 'Correct — drowsiness with rising carbon dioxide and a silent chest means impending ventilatory failure.', ar: 'صحيح — نعاس مع ارتفاع ثاني أكسيد الكربون وصدر صامت يعني فشل تهوية وشيكاً.' },
      { en: 'Thirst alone is not an emergency sign, though swallowing safety still matters.', ar: 'العطش وحده ليس علامة طارئة، وإن كانت سلامة البلع مهمة.' },
      { en: 'A mild cough without distress does not need immediate critical care escalation.', ar: 'سعال خفيف دون ضيق لا يحتاج تصعيد عناية حرجة فورياً.' },
    ],
  },
  'q-L14-026-08': {
    vignette: { en: 'A team considers mask ventilation for a breathless patient who can protect their airway.', ar: 'فريق يفكر في تهوية بالقناع لمريض ضيق النفس يستطيع حماية مجرى هوائه.' },
    optionRationales: [
      { en: 'Cardiac arrest needs resuscitation and a secured airway, not mask ventilation.', ar: 'توقف القلب يحتاج إنعاشاً ومجرى هواء مؤمّناً، لا تهوية بالقناع.' },
      { en: 'Correct — pulmonary oedema and acidotic COPD exacerbation respond well when the airway is protected.', ar: 'صحيح — الوذمة الرئوية وتفاقم الانسداد الرئوي الحمضي يستجيبان جيداً عند حماية مجرى الهواء.' },
      { en: 'Positive pressure without a drain can worsen a tension pneumothorax dangerously.', ar: 'الضغط الإيجابي دون أنبوب تصريف قد يفاقم استرواح صدر توتري بشكل خطير.' },
      { en: 'Facial injury prevents a seal and risks aspiration with an obstructed airway.', ar: 'إصابة الوجه تمنع الإحكام وتخاطر بالاستنشاق مع مجرى هواء مسدود.' },
    ],
  },
  'q-L14-026-09': {
    vignette: { en: 'After hours of dry high-flow oxygen a patient has thick secretions and a sore nose.', ar: 'بعد ساعات أكسجين جاف عالي التدفق لدى مريض إفرازات سميكة وأنف مؤلم.' },
    optionRationales: [
      { en: 'Correct — unhumidified high flow dries mucosa and high fractions wash out alveolar nitrogen.', ar: 'صحيح — التدفق العالي غير المرطب يجفف المخاطية والكسور العالية تغسل نيتروجين الحويصلات.' },
      { en: 'Dry gas impairs mucus clearance rather than improving it, thickening secretions.', ar: 'الغاز الجاف يضعف تصفية المخاط بدل تحسينها، فيسمّك الإفرازات.' },
      { en: 'Blood sugar is not affected by mask oxygen flow in this way.', ar: 'سكر الدم لا يتأثر بتدفق أكسجين القناع بهذه الطريقة.' },
      { en: 'Blood pressure alone is not the recognised harm of prolonged high flow.', ar: 'ضغط الدم وحده ليس الضرر المعروف للتدفق العالي المطول.' },
    ],
  },
  'q-L14-026-10': {
    vignette: { en: 'A nurse changes a breathless patient from cannula to a mask and plans reassessment.', ar: 'ممرضة تغير مريضاً ضيق النفس من قنية إلى قناع وتخطط لإعادة التقييم.' },
    optionRationales: [
      { en: 'Once a shift misses deterioration that can develop within minutes of a change.', ar: 'مرة في الوردية تفوّت تدهوراً قد يتطور خلال دقائق من تغيير.' },
      { en: 'Correct — every device or flow change is an intervention needing a prompt response check.', ar: 'صحيح — كل تغيير جهاز أو تدفق تدخل يحتاج فحص استجابة سريعاً.' },
      { en: 'Waiting for complaints misses silent hypoxia in patients who cannot speak up.', ar: 'انتظار الشكاوى يفوّت نقص أكسجة صامتاً لدى من لا يستطيعون الكلام.' },
      { en: 'That interval is far too long for an unstable breathless patient.', ar: 'ذلك الفاصل طويل جداً لمريض ضيق النفس غير مستقر.' },
    ],
  },
  'q-L14-026-11': {
    vignette: { en: 'A patient with pulmonary oedema grips the bed rails, refusing to lie flat.', ar: 'مريض بوذمة رئوية يمسك قضبان السرير رافضاً الاستلقاء مسطحاً.' },
    optionRationales: [
      { en: 'Forcing them flat floods the lungs further and worsens breathlessness and panic.', ar: 'إجبارهم على التسطح يغمر الرئتين أكثر ويسوء ضيق النفس والذعر.' },
      { en: 'Correct — upright posture eases ventilation while oxygen is titrated and help escalated.', ar: 'صحيح — الوضع القائم يسهل التهوية بينما يُعاير الأكسجين وتُصعّد المساعدة.' },
      { en: 'Avoiding hyperoxia means titrating to target, not withholding needed oxygen.', ar: 'تجنب فرط الأكسجة يعني المعايرة للهدف، لا حجب أكسجين لازم.' },
      { en: 'Oral fluids add volume and aspiration risk without treating the oedema.', ar: 'السوائل الفموية تضيف حجماً وخطر استنشاق دون علاج الوذمة.' },
    ],
  },
  'q-L14-026-12': {
    vignette: { en: 'An hour after starting oxygen a patient looks worse despite the mask staying on.', ar: 'بعد ساعة من بدء الأكسجين يبدو مريض أسوأ رغم بقاء القناع.' },
    optionRationales: [
      { en: 'Rising saturation into target shows the therapy is working as intended.', ar: 'ارتفاع التشبع نحو الهدف يظهر أن العلاج يعمل كما يجب.' },
      { en: 'Correct — falling saturation, faster breathing and drowsiness mean support is insufficient.', ar: 'صحيح — انخفاض التشبع وتنفس أسرع ونعاس يعني أن الدعم غير كافٍ.' },
      { en: 'Calm sleep with stable observations is reassuring, not a failure sign.', ar: 'نوم هادئ مع علامات مستقرة مطمئن، لا علامة فشل.' },
      { en: 'A steady pulse alone neither proves success nor signals failure.', ar: 'نبض ثابت وحده لا يثبت نجاحاً ولا يشير لفشل.' },
    ],
  },
  // quiz-NV-L14-027 — Non-Invasive Ventilation
  'q-L14-027-01': {
    vignette: { en: 'A patient with pulmonary oedema starts mask therapy and breathing eases within minutes.', ar: 'مريض بوذمة رئوية يبدأ علاج القناع ويخف التنفس خلال دقائق.' },
    optionRationales: [
      { en: 'Correct — constant positive pressure recruits alveoli and holds them open, improving oxygenation.', ar: 'صحيح — ضغط إيجابي ثابت يفتح الحويصلات ويبقيها مفتوحة، فيحسن الأكسجة.' },
      { en: 'Oxygen can be added, but pressure itself is the therapeutic mechanism here.', ar: 'يمكن إضافة الأكسجين، لكن الضغط نفسه هو الآلية العلاجية هنا.' },
      { en: 'No chemical removal occurs; gas exchange improves through recruited alveoli.', ar: 'لا إزالة كيميائية تحدث؛ تبادل الغاز يتحسن عبر حويصلات مفتوحة.' },
      { en: 'Chest vibration plays no part in how this pressure therapy works.', ar: 'اهتزاز الصدر لا دور له في كيفية عمل علاج الضغط هذا.' },
    ],
  },
  'q-L14-027-02': {
    vignette: { en: 'A patient retaining carbon dioxide is switched from single-pressure to two-level support.', ar: 'مريض يحتفظ بثاني أكسيد الكربون يُحوَّل من ضغط واحد إلى دعم بمستويين.' },
    optionRationales: [
      { en: 'Both therapies use a sealed mask interface to deliver their pressures.', ar: 'كلا العلاجين يستخدم قناعاً محكماً لتوصيل ضغوطه.' },
      { en: 'Correct — higher pressure on breathing in assists ventilation and clears carbon dioxide.', ar: 'صحيح — ضغط أعلى عند الشهيق يساعد التهوية ويصفي ثاني أكسيد الكربون.' },
      { en: 'Oxygen is an adjunct; the two pressure levels define this therapy.', ar: 'الأكسجين مساعد؛ ومستويا الضغط يعرّفان هذا العلاج.' },
      { en: 'Avoiding intubation is often the point, provided the airway stays protected.', ar: 'تجنب التنبيب غالباً هو الهدف، بشرط بقاء مجرى الهواء محمياً.' },
    ],
  },
  'q-L14-027-03': {
    vignette: { en: 'A breathless patient with fluid on the lungs sits upright awaiting mask therapy.', ar: 'مريض ضيق النفس بسائل على الرئتين يجلس قائماً منتظراً علاج القناع.' },
    optionRationales: [
      { en: 'Arrest needs resuscitation and a secured airway, not mask pressure.', ar: 'التوقف يحتاج إنعاشاً ومجرى هواء مؤمّناً، لا ضغط قناع.' },
      { en: 'Correct — positive pressure improves oxygenation and reduces cardiac preload and afterload.', ar: 'صحيح — الضغط الإيجابي يحسن الأكسجة ويقلل الحمل القبلي والبعدي على القلب.' },
      { en: 'Pressure without drainage can enlarge an undrained tension pneumothorax fatally.', ar: 'الضغط دون تصريف قد يكبّر استرواح صدر توترياً غير مصرّف بشكل قاتل.' },
      { en: 'Facial injury prevents a seal and raises aspiration risk significantly.', ar: 'إصابة الوجه تمنع الإحكام وترفع خطر الاستنشاق كثيراً.' },
    ],
  },
  'q-L14-027-04': {
    vignette: { en: 'A drowsy patient vomits while the team prepares a tight-fitting ventilation mask.', ar: 'مريض نعسان يتقيأ بينما الفريق يجهز قناع تهوية محكماً.' },
    optionRationales: [
      { en: 'Cooperation helps mask therapy succeed and is a requirement, not a barrier.', ar: 'التعاون يساعد علاج القناع على النجاح وهو متطلب، لا عائق.' },
      { en: 'Correct — vomiting with an unprotected airway risks aspiration under positive pressure.', ar: 'صحيح — القيء مع مجرى هواء غير محمي يخاطر بالاستنشاق تحت الضغط الإيجابي.' },
      { en: 'Mild breathlessness may not need it, but it is not a contraindication.', ar: 'ضيق نفس خفيف قد لا يحتاجه، لكنه ليس مانعاً.' },
      { en: 'Stable pressure is reassuring; instability would be the concern instead.', ar: 'ضغط مستقر مطمئن؛ وعدم الاستقرار هو القلق بدلاً من ذلك.' },
    ],
  },
  'q-L14-027-05': {
    vignette: { en: 'After an hour on mask ventilation gases and breathing show no improvement at all.', ar: 'بعد ساعة تهوية بالقناع لا تظهر الغازات والتنفس أي تحسن إطلاقاً.' },
    optionRationales: [
      { en: 'Continuing unchanged for hours delays intubation and increases mortality risk.', ar: 'الاستمرار دون تغيير لساعات يؤخر التنبيب ويرفع خطر الوفيات.' },
      { en: 'Correct — failure to improve early means escalation, as intubation may now be needed.', ar: 'صحيح — عدم التحسن مبكراً يعني التصعيد، إذ قد يلزم التنبيب الآن.' },
      { en: 'More oxygen alone does not fix failing ventilation or rising acidity.', ar: 'أكسجين أكثر وحده لا يصلح تهوية فاشلة أو حموضة متزايدة.' },
      { en: 'Monitoring must intensify when therapy fails, never stop altogether.', ar: 'المراقبة يجب أن تشتد عند فشل العلاج، لا تتوقف أبداً.' },
    ],
  },
  'q-L14-027-06': {
    vignette: { en: 'A patient on mask therapy has red eyes and a sore mark across the nose bridge.', ar: 'مريض على علاج القناع عيناه حمراوان وعلامة مؤلمة عبر جسر الأنف.' },
    optionRationales: [
      { en: 'Correct — leaking air irritates the eyes while mask pressure injures nasal skin.', ar: 'صحيح — هواء متسرب يهيج العينين بينما ضغط القناع يصيب جلد الأنف.' },
      { en: 'Hearing loss is not a recognised complication of mask fit problems.', ar: 'فقد السمع ليس مضاعفة معروفة لمشاكل ملاءمة القناع.' },
      { en: 'Blood sugar changes are unrelated to how the mask fits.', ar: 'تغيرات سكر الدم لا علاقة لها بملاءمة القناع.' },
      { en: 'Anaemia does not result from air leaks or mask pressure.', ar: 'فقر الدم لا ينتج عن تسرب الهواء أو ضغط القناع.' },
    ],
  },
  'q-L14-027-07': {
    vignette: { en: 'During mask ventilation a patient abdomen swells and breathing becomes harder.', ar: 'أثناء تهوية القناع ينتفخ بطن مريض ويصبح التنفس أصعب.' },
    optionRationales: [
      { en: 'Infection does not explain acute abdominal swelling during mask therapy.', ar: 'العدوى لا تفسر انتفاخ بطن حاداً أثناء علاج القناع.' },
      { en: 'Correct — swallowed air distends the stomach, impairing ventilation and raising aspiration risk.', ar: 'صحيح — هواء مبتلع يمدد المعدة، فيضعف التهوية ويرفع خطر الاستنشاق.' },
      { en: 'Dehydration shrinks rather than distends the stomach during therapy.', ar: 'الجفاف ينكمش المعدة بدل تمديدها أثناء العلاج.' },
      { en: 'A pneumothorax causes chest signs, not isolated gastric swelling.', ar: 'استرواح الصدر يسبب علامات صدرية، لا انتفاخ معدة منعزلاً.' },
    ],
  },
  'q-L14-027-08': {
    vignette: { en: 'Mask ventilation starts and the nurse plans close observation for the first hour.', ar: 'تهوية القناع تبدأ والممرضة تخطط ملاحظة قريبة للساعة الأولى.' },
    optionRationales: [
      { en: 'Weight guides longer-term care, not whether ventilation is working now.', ar: 'الوزن يوجه رعاية أطول أجلاً، لا ما إذا كانت التهوية تعمل الآن.' },
      { en: 'Correct — saturation, rate, carbon dioxide and consciousness show response or fatigue early.', ar: 'صحيح — التشبع والمعدل وثاني أكسيد الكربون والوعي تظهر الاستجابة أو الإجهاد مبكراً.' },
      { en: 'Urine colour cannot judge ventilation success in the first hour.', ar: 'لون البول لا يستطيع الحكم على نجاح التهوية في الساعة الأولى.' },
      { en: 'Skin turgor reflects hydration, not gas exchange or work of breathing.', ar: 'مرونة الجلد تعكس الترطيب، لا تبادل الغاز أو جهد التنفس.' },
    ],
  },
  'q-L14-027-09': {
    vignette: { en: 'A patient improving on mask therapy asks when the mask can come off.', ar: 'مريض يتحسن على علاج القناع يسأل متى يمكن نزع القناع.' },
    optionRationales: [
      { en: 'Abrupt stopping risks rebound breathlessness without testing independent breathing.', ar: 'التوقف المفاجئ يخاطر بارتداد ضيق النفس دون اختبار التنفس المستقل.' },
      { en: 'Correct — gradual pressure reduction or monitored breaks test sustained independent breathing.', ar: 'صحيح — تقليل ضغط تدريجي أو فترات مراقبة بدونه يختبران تنفساً مستقلاً مستداماً.' },
      { en: 'Removing monitoring during weaning hides relapse until it becomes dangerous.', ar: 'إزالة المراقبة أثناء الفطام تخفي الانتكاس حتى يصبح خطيراً.' },
      { en: 'Raising oxygen flow masks dependence instead of reducing support.', ar: 'رفع تدفق الأكسجين يحجب الاعتماد بدل تقليل الدعم.' },
    ],
  },
  'q-L14-027-10': {
    vignette: { en: 'Four patients are considered for mask ventilation on a busy respiratory unit.', ar: 'أربعة مرضى يُنظر لهم لتهوية القناع في وحدة تنفس مزدحمة.' },
    optionRationales: [
      { en: 'Acidotic COPD exacerbation is a classic indication when the airway is protected.', ar: 'تفاقم الانسداد الرئوي الحمضي داعٍ كلاسيكي عند حماية مجرى الهواء.' },
      { en: 'Correct — agitation with vomiting leaves the airway unprotected, so intubation is safer.', ar: 'صحيح — هياج مع قيء يترك مجرى الهواء غير محمي، لذا التنبيب أكثر أماناً.' },
      { en: 'Pulmonary oedema commonly benefits from positive mask pressure.', ar: 'الوذمة الرئوية تستفيد عادة من ضغط قناع إيجابي.' },
      { en: 'A cooperative upright patient is exactly who tolerates mask therapy well.', ar: 'مريض متعاون قائم هو بالضبط من يتحمل علاج القناع جيداً.' },
    ],
  },
  'q-L14-027-11': {
    vignette: { en: 'Alarms sound as a patient on mask ventilation suddenly desaturates.', ar: 'إنذارات تدوي بينما مريض على تهوية القناع ينخفض تشبعه فجأة.' },
    optionRationales: [
      { en: 'Glucose does not explain sudden desaturation during mask ventilation.', ar: 'الجلوكوز لا يفسر انخفاض تشبع مفاجئاً أثناء تهوية القناع.' },
      { en: 'Correct — displacement, disconnection and secretions are common, reversible causes to check first.', ar: 'صحيح — الانزياح والانفصال والإفرازات أسباب شائعة قابلة للعكس تُفحص أولاً.' },
      { en: 'Weight has no role in an acute desaturation check.', ar: 'الوزن لا دور له في فحص انخفاض تشبع حاد.' },
      { en: 'Family history cannot guide the immediate airway and circuit check.', ar: 'التاريخ العائلي لا يوجه فحص مجرى الهواء والدائرة الفوري.' },
    ],
  },
  'q-L14-027-12': {
    vignette: { en: 'A nurse documents mask therapy before handing over to the night team.', ar: 'ممرضة توثق علاج القناع قبل التسليم لفريق الليل.' },
    optionRationales: [
      { en: 'A vague note gives no settings or response for the next clinician.', ar: 'ملاحظة غامضة لا تعطي إعدادات أو استجابة للطبيب التالي.' },
      { en: 'Correct — settings, observations, leak and tolerance show whether support is working.', ar: 'صحيح — الإعدادات والعلامات والتسرب والتحمل تظهر ما إذا كان الدعم يعمل.' },
      { en: 'Recording application alone omits response, settings and tolerance entirely.', ar: 'تسجيل التطبيق وحده يحذف الاستجابة والإعدادات والتحمل تماماً.' },
      { en: 'Dislike alone lacks the clinical detail handover safety requires.', ar: 'عدم الإعجاب وحده يفتقد التفصيل السريري الذي تتطلبه سلامة التسليم.' },
    ],
  },
  // quiz-NV-L14-028 — Mechanical Ventilation Basics
  'q-L14-028-01': {
    vignette: { en: 'A ventilated patient with injured lungs has volumes set by predicted body weight.', ar: 'مريض مهوّى برئتين مصابتين تُضبط حجومه بوزن الجسم المتوقع.' },
    optionRationales: [
      { en: 'Volumes that small cannot ventilate adequately and cause carbon dioxide retention.', ar: 'حجوم بهذا الصغر لا تهوّي كفاية وتسبب احتباس ثاني أكسيد الكربون.' },
      { en: 'Correct — lung-protective volumes by predicted weight reduce ventilator-induced lung injury.', ar: 'صحيح — حجوم حامية للرئة بالوزن المتوقع تقلل إصابة الرئة من جهاز التنفس.' },
      { en: 'Volumes that large overdistend alveoli and damage injured lungs further.', ar: 'حجوم بهذا الكبر تمدد الحويصلات بإفراط وتصيب الرئتين المصابتين أكثر.' },
      { en: 'Very large volumes cause barotrauma and inflammation, worsening survival.', ar: 'حجوم كبيرة جداً تسبب رضحاً ضغطياً والتهاباً، فتسود البقاء.' },
    ],
  },
  'q-L14-028-02': {
    vignette: { en: 'Oxygenation improves after end-expiratory pressure is added for a ventilated patient.', ar: 'الأكسجة تتحسن بعد إضافة ضغط نهاية الزفير لمريض مهوّى.' },
    optionRationales: [
      { en: 'Rate is set separately; this pressure acts at the end of expiration.', ar: 'المعدل يُضبط منفصلاً؛ وهذا الضغط يعمل في نهاية الزفير.' },
      { en: 'Correct — holding alveoli open at end-expiration recruits lung and improves oxygenation.', ar: 'صحيح — إبقاء الحويصلات مفتوحة في نهاية الزفير يفتح الرئة ويحسن الأكسجة.' },
      { en: 'The aim is better oxygenation, not reduced oxygen delivery to tissues.', ar: 'الهدف أكسجة أفضل، لا تقليل توصيل الأكسجين للأنسجة.' },
      { en: 'Cough suppression is sedation territory, not a function of this pressure.', ar: 'كبت السعال مجال التخدير، لا وظيفة لهذا الضغط.' },
    ],
  },
  'q-L14-028-03': {
    vignette: { en: 'Peak pressure climbs while plateau pressure stays normal in a wheezy ventilated patient.', ar: 'ضغط الذروة يرتفع بينما ضغط الهضبة يبقى طبيعياً لدى مريض مهوّى يصفّر.' },
    optionRationales: [
      { en: 'A stiff lung raises plateau pressure too, which is not seen here.', ar: 'رئة صلبة ترفع ضغط الهضبة أيضاً، وهو غير ظاهر هنا.' },
      { en: 'Correct — resistance from secretions or bronchospasm raises peak pressure alone.', ar: 'صحيح — مقاومة من إفرازات أو تشنج قصبي ترفع ضغط الذروة وحده.' },
      { en: 'A pneumothorax stiffens the system and lifts plateau pressure as well.', ar: 'استرواح الصدر يصلّب النظام ويرفع ضغط الهضبة أيضاً.' },
      { en: 'Fibrosis reduces compliance, so plateau pressure would rise too.', ar: 'التليف يقلل المطاوعة، لذا ضغط الهضبة سيرتفع أيضاً.' },
    ],
  },
  'q-L14-028-04': {
    vignette: { en: 'Plateau pressure rises steadily after chest trauma in a ventilated patient.', ar: 'ضغط الهضبة يرتفع باستمرار بعد إصابة صدر لدى مريض مهوّى.' },
    optionRationales: [
      { en: 'Secretions raise resistance and peak pressure, not plateau pressure alone.', ar: 'الإفرازات ترفع المقاومة وضغط الذروة، لا ضغط الهضبة وحده.' },
      { en: 'Correct — plateau pressure reflects alveolar pressure and compliance, warning of stiff lung.', ar: 'صحيح — ضغط الهضبة يعكس ضغط الحويصلات والمطاوعة، منذراً برئة صلبة.' },
      { en: 'A leak loses pressure and volume rather than raising plateau pressure.', ar: 'تسرب يفقد الضغط والحجم بدل رفع ضغط الهضبة.' },
      { en: 'A cuff leak vents gas around the tube and lowers delivered pressure.', ar: 'تسرب الكفة يسرّب الغاز حول الأنبوب ويخفض الضغط الموصل.' },
    ],
  },
  'q-L14-028-05': {
    vignette: { en: 'A ventilator alarm sounds loudly beside a patient who looks distressed.', ar: 'إنذار جهاز تنفس يدوي بصوت عالٍ بجانب مريض يبدو مضطرباً.' },
    optionRationales: [
      { en: 'Silencing first hides obstruction or disconnection while the patient deteriorates.', ar: 'الإسكات أولاً يخفي انسداداً أو انفصالاً بينما المريض يتدهور.' },
      { en: 'Correct — assess the patient first for obstruction, displacement or distress before the machine.', ar: 'صحيح — قيّم المريض أولاً للانسداد أو الانزياح أو الضيق قبل الجهاز.' },
      { en: 'Changing settings blindly can worsen an undiagnosed airway problem.', ar: 'تغيير الإعدادات عمياً قد يفاقم مشكلة مجرى هواء غير مشخصة.' },
      { en: 'Engineering comes after patient safety is checked and help called.', ar: 'الهندسة تأتي بعد فحص سلامة المريض وطلب المساعدة.' },
    ],
  },
  'q-L14-028-06': {
    vignette: { en: 'Low volume and low pressure alarms sound together during ventilation.', ar: 'إنذارا حجم منخفض وضغط منخفض يدويان معاً أثناء التهوية.' },
    optionRationales: [
      { en: 'Secretions raise pressure through resistance, the opposite pattern here.', ar: 'الإفرازات ترفع الضغط بالمقاومة، وهو عكس النمط هنا.' },
      { en: 'Correct — gas escaping through a leak or disconnection drops both volume and pressure.', ar: 'صحيح — غاز يهرب عبر تسرب أو انفصال يخفض الحجم والضغط معاً.' },
      { en: 'Bronchospasm narrows airways and raises peak pressure instead.', ar: 'التشنج القصبي يضيّق المجاري ويرفع ضغط الذروة بدلاً من ذلك.' },
      { en: 'A pneumothorax stiffens the lung and raises pressures, not lowers them.', ar: 'استرواح الصدر يصلّب الرئة ويرفع الضغوط، لا يخفضها.' },
    ],
  },
  'q-L14-028-07': {
    vignette: { en: 'A ventilated patient is nursed flat with infrequent mouth care on a busy unit.', ar: 'مريض مهوّى يُمرَّض مسطحاً مع عناية فم نادرة في وحدة مزدحمة.' },
    optionRationales: [
      { en: 'Flat positioning promotes aspiration of colonised secretions into the lungs.', ar: 'الوضع المسطح يشجع استنشاق إفرازات مستعمرة إلى الرئتين.' },
      { en: 'Correct — head elevation with oral care reduces aspiration and ventilator-associated pneumonia.', ar: 'صحيح — رفع الرأس مع عناية الفم يقلل الاستنشاق والالتهاب الرئوي المرتبط بجهاز التنفس.' },
      { en: 'Deep sedation prolongs ventilation and raises pneumonia and delirium risk.', ar: 'تخدير عميق يطيل التهوية ويرفع خطر الالتهاب الرئوي والهذيان.' },
      { en: 'Routine daily circuit changes do not prevent pneumonia and add cost.', ar: 'تغييرات دائرة يومية روتينية لا تمنع الالتهاب الرئوي وتضيف تكلفة.' },
    ],
  },
  'q-L14-028-08': {
    vignette: { en: 'A ventilated patient fights the machine with high pressures and thick secretions.', ar: 'مريض مهوّى يقاتل الجهاز بضغوط عالية وإفرازات سميكة.' },
    optionRationales: [
      { en: 'Sedating first hides the reversible cause and worsens secretion retention.', ar: 'التخدير أولاً يخفي السبب القابل للعكس ويسوء احتباس الإفرازات.' },
      { en: 'Correct — suction and reassessment treat the likely cause before more sedation.', ar: 'صحيح — الشفط وإعادة التقييم يعالجان السبب المرجح قبل تخدير أكثر.' },
      { en: 'Disconnecting without a plan leaves the patient unventilated and hypoxic.', ar: 'الفصل دون خطة يترك المريض بلا تهوية وناقص الأكسجة.' },
      { en: 'Larger volumes raise pressures further and risk lung injury.', ar: 'حجوم أكبر ترفع الضغوط أكثر وتخاطر بإصابة الرئة.' },
    ],
  },
  'q-L14-028-09': {
    vignette: { en: 'Sedation is paused each morning for a ventilated patient under close watch.', ar: 'التخدير يُوقف كل صباح لمريض مهوّى تحت مراقبة قريبة.' },
    optionRationales: [
      { en: 'Cost is incidental; the purpose is neurological and weaning assessment.', ar: 'التكلفة عرضية؛ والهدف تقييم عصبي وفطام.' },
      { en: 'Correct — lighter sedation reveals neurology, shortens ventilation and reduces delirium.', ar: 'صحيح — تخدير أخف يكشف الحالة العصبية ويقصر التهوية ويقلل الهذيان.' },
      { en: 'Pain still needs analgesia; interruption is not about preventing all pain.', ar: 'الألم ما زال يحتاج مسكناً؛ والإيقاف ليس لمنع كل ألم.' },
      { en: 'The aim is shorter, not longer, time on the ventilator.', ar: 'الهدف وقت أقصر، لا أطول، على جهاز التنفس.' },
    ],
  },
  'q-L14-028-10': {
    vignette: { en: 'Large tidal volumes are used for days in a patient with injured lungs.', ar: 'حجوم مدية كبيرة تُستخدم لأيام لدى مريض برئتين مصابتين.' },
    optionRationales: [
      { en: 'Correct — overdistension injures alveoli, triggers inflammation and can cause barotrauma.', ar: 'صحيح — التمدد المفرط يصيب الحويصلات ويحفز التهاباً وقد يسبب رضحاً ضغطياً.' },
      { en: 'Compliance worsens as injury develops, rather than improving with large volumes.', ar: 'المطاوعة تسوء مع تطور الإصابة، بدل التحسن بالحجوم الكبيرة.' },
      { en: 'Large volumes increase mortality in injured lungs, not reduce it.', ar: 'حجوم كبيرة تزيد الوفيات في رئتين مصابتين، لا تقللها.' },
      { en: 'Lung injury prolongs ventilation and delays weaning instead.', ar: 'إصابة الرئة تطيل التهوية وتؤخر الفطام بدلاً من ذلك.' },
    ],
  },
  'q-L14-028-11': {
    vignette: { en: 'Chest movement stops and delivered volume falls suddenly during volume control.', ar: 'حركة الصدر تتوقف والحجم الموصل ينخفض فجأة أثناء التحكم بالحجم.' },
    optionRationales: [
      { en: 'Raising set volume cannot help if gas never reaches the lungs.', ar: 'رفع الحجم المضبوط لا يساعد إن لم يصل الغاز للرئتين أبداً.' },
      { en: 'Correct — sudden loss with no chest rise is an airway or circuit emergency needing help.', ar: 'صحيح — فقد مفاجئ دون ارتفاع صدر طارئ مجرى هواء أو دائرة يحتاج مساعدة.' },
      { en: 'Documenting and watching leaves an unventilated patient to deteriorate.', ar: 'التوثيق والمشاهدة يتركان مريضاً بلا تهوية يتدهور.' },
      { en: 'Mode changes do not fix disconnection, obstruction or displacement.', ar: 'تغييرات النمط لا تصلح انفصالاً أو انسداداً أو انزياحاً.' },
    ],
  },
  'q-L14-028-12': {
    vignette: { en: 'A recovering ventilated patient wakes, follows commands and breathes comfortably.', ar: 'مريض مهوّى يتعافى يستيقظ ويتبع الأوامر ويتنفس براحة.' },
    optionRationales: [
      { en: 'Deep sedation without effort means the patient cannot yet breathe alone.', ar: 'تخدير عميق دون جهد يعني أن المريض لا يستطيع التنفس وحده بعد.' },
      { en: 'Correct — awake and cooperative with good oxygenation on low support suggests readiness.', ar: 'صحيح — يقظ ومتعاون مع أكسجة جيدة على دعم منخفض يوحي بالجاهزية.' },
      { en: 'High oxygen needs with sepsis show the underlying cause remains unresolved.', ar: 'احتياجات أكسجين عالية مع إنتان تظهر أن السبب الأساسي لم يُحل بعد.' },
      { en: 'Unstable pressure risks collapse when positive pressure is removed.', ar: 'ضغط غير مستقر يخاطر بالانهيار عند إزالة الضغط الإيجابي.' },
    ],
  },
  // quiz-NV-L14-029 — Vasopressors and Inotropes
  'q-L14-029-01': {
    vignette: { en: 'A patient in septic shock remains hypotensive after fluids and needs a vasopressor.', ar: 'مريض في صدمة إنتانية يبقى منخفض الضغط بعد السوائل ويحتاج قابض أوعية.' },
    optionRationales: [
      { en: 'That drug boosts contractility and can drop pressure further in vasodilated shock.', ar: 'ذلك الدواء يعزز الانقباض وقد يخفض الضغط أكثر في صدمة متوسعة الأوعية.' },
      { en: 'Correct — it restores vascular tone first line with less tachycardia than adrenaline.', ar: 'صحيح — يستعيد توتر الأوعية كخط أول مع تسارع نبض أقل من الأدرينالين.' },
      { en: 'That agent dilates vessels and suits pump failure, not septic vasodilation.', ar: 'ذلك العامل يوسع الأوعية ويناسب فشل المضخة، لا توسع أوعية الإنتان.' },
      { en: 'A vasodilator would worsen hypotension in septic shock dangerously.', ar: 'موسع أوعية سيسوء انخفاض الضغط في الصدمة الإنتانية بشكل خطير.' },
    ],
  },
  'q-L14-029-02': {
    vignette: { en: 'A patient with pump failure has cold hands and low output despite adequate pressure.', ar: 'مريض بفشل مضخة يداه باردتان وإنتاجه منخفض رغم ضغط كافٍ.' },
    optionRationales: [
      { en: 'Peripheral constriction is the vasopressor role, not this inotrope role.', ar: 'قبض الأوعية الطرفية دور قابض الأوعية، لا دور مقوي القلب هذا.' },
      { en: 'Correct — as an inotrope it increases contractility and output in pump failure.', ar: 'صحيح — كمقوٍّ للقلب يزيد الانقباض والإنتاج في فشل المضخة.' },
      { en: 'It tends to raise heart rate, so rhythm monitoring is essential.', ar: 'يميل لرفع معدل القلب، لذا مراقبة النظم أساسية.' },
      { en: 'It stimulates rather than blocks beta receptors in the heart.', ar: 'يحفز مستقبلات بيتا في القلب بدل حجبها.' },
    ],
  },
  'q-L14-029-03': {
    vignette: { en: 'A vasopressor infusion is planned for a patient expected to need it for days.', ar: 'تسريب قابض أوعية مخطط لمريض يُتوقع احتياجه لأيام.' },
    optionRationales: [
      { en: 'A small hand vein risks extravasation and severe tissue necrosis.', ar: 'وريد يد صغير يخاطر بالتسرب ونخر أنسجة شديد.' },
      { en: 'Correct — central access where possible protects tissue from extravasation injury.', ar: 'صحيح — وصول مركزي حيث أمكن يحمي الأنسجة من إصابة التسرب.' },
      { en: 'Muscle injection gives erratic absorption and local tissue damage.', ar: 'حقن عضلي يعطي امتصاصاً غير منتظم وتلف أنسجة موضعياً.' },
      { en: 'No oral route exists for titrating this infusion safely.', ar: 'لا طريق فموي لمعايرة هذا التسريب بأمان.' },
    ],
  },
  'q-L14-029-04': {
    vignette: { en: 'A colleague suggests pushing vasopressor quickly to raise a falling pressure.', ar: 'زميل يقترح دفع قابض أوعية بسرعة لرفع ضغط منخفض.' },
    optionRationales: [
      { en: 'Continuous infusion is exactly how these drugs are safely delivered.', ar: 'التسريب المستمر هو بالضبط كيفية إعطاء هذه الأدوية بأمان.' },
      { en: 'Correct — a rapid bolus causes a dangerous pressure surge, arrhythmia and ischaemia.', ar: 'صحيح — دفعة سريعة تسبب ارتفاع ضغط خطيراً واضطراب نظم وإقفاراً.' },
      { en: 'Titrated infusion against a pressure target is standard safe practice.', ar: 'تسريب معاير مقابل هدف ضغط ممارسة آمنة قياسية.' },
      { en: 'A pump controls rate precisely and prevents accidental surges.', ar: 'مضخة تضبط المعدل بدقة وتمنع الارتفاعات العرضية.' },
    ],
  },
  'q-L14-029-05': {
    vignette: { en: 'A vasopressor is titrated while the team watches perfusion markers closely.', ar: 'قابض أوعية يُعاير بينما الفريق يراقب علامات التروية عن قرب.' },
    optionRationales: [
      { en: 'That mean pressure is too low to perfuse vital organs reliably.', ar: 'ذلك الضغط المتوسط منخفض جداً لتروية أعضاء حيوية بموثوقية.' },
      { en: 'Correct — this usual target maintains organ perfusion without excess vasoconstriction.', ar: 'صحيح — هذا الهدف المعتاد يحافظ على تروية الأعضاء دون قبض أوعية زائد.' },
      { en: 'Chasing higher targets adds ischaemia and arrhythmia without survival benefit.', ar: 'مطاردة أهداف أعلى تضيف إقفاراً واضطراب نظم دون فائدة بقاء.' },
      { en: 'That target would need intense constriction and harm peripheral perfusion.', ar: 'ذلك الهدف سيحتاج قبضاً شديداً ويضر التروية الطرفية.' },
    ],
  },
  'q-L14-029-06': {
    vignette: { en: 'Fingers turn dusky in a patient receiving prolonged high-dose vasopressor therapy.', ar: 'أصابع تصبح داكنة لدى مريض يتلقى علاج قابض أوعية عالي الجرعة مطولاً.' },
    optionRationales: [
      { en: 'Correct — intense vasoconstriction can compromise limb, digit and gut perfusion.', ar: 'صحيح — قبض أوعية شديد قد يهدد تروية الطرف والأصابع والأمعاء.' },
      { en: 'Glucose can rise, but it is not the specific ischaemic complication here.', ar: 'الجلوكوز قد يرتفع، لكنه ليس المضاعفة الإقفارية المحددة هنا.' },
      { en: 'Constipation is common in critical care but not vasopressor-specific.', ar: 'الإمساك شائع في العناية الحرجة لكنه غير خاص بقابضات الأوعية.' },
      { en: 'Rash suggests allergy rather than the perfusion harm of vasoconstriction.', ar: 'طفح يوحي بحساسية بدل ضرر تروية قبض الأوعية.' },
    ],
  },
  'q-L14-029-07': {
    vignette: { en: 'An inotrope infusion starts for a patient with a weak, failing heart.', ar: 'تسريب مقوي قلب يبدأ لمريض بقلب ضعيف فاشل.' },
    optionRationales: [
      { en: 'Correct — inotropes provoke tachyarrhythmia needing immediate detection and adjustment.', ar: 'صحيح — مقويات القلب تحفز اضطراب نظم سريعاً يحتاج اكتشافاً وتعديلاً فوريين.' },
      { en: 'Daily weight cannot detect arrhythmia during an infusion.', ar: 'وزن يومي لا يستطيع اكتشاف اضطراب نظم أثناء تسريب.' },
      { en: 'Weekly tests miss rhythm changes that happen within minutes.', ar: 'فحوص أسبوعية تفوّت تغيرات نظم تحدث خلال دقائق.' },
      { en: 'Monthly review is far too infrequent for a titrated infusion.', ar: 'مراجعة شهرية نادرة جداً لتسريب معاير.' },
    ],
  },
  'q-L14-029-08': {
    vignette: { en: 'Blanching and pain appear around a peripheral vasopressor cannula site.', ar: 'شحوب وألم يظهران حول موقع قنية قابض أوعية طرفية.' },
    optionRationales: [
      { en: 'Faster infusion pushes more drug into tissue and worsens necrosis.', ar: 'تسريب أسرع يدفع دواء أكثر للأنسجة ويسوء النخر.' },
      { en: 'Correct — stop at that site and escalate immediately for extravasation management.', ar: 'صحيح — أوقف عند ذلك الموقع وصعّد فوراً لتدبير التسرب.' },
      { en: 'Massage spreads the drug through tissue and increases injury.', ar: 'التدليك ينشر الدواء عبر الأنسجة ويزيد الإصابة.' },
      { en: 'Continuing under heat keeps injuring tissue while masking warning pain.', ar: 'الاستمرار تحت حرارة يستمر في إصابة الأنسجة مع حجب ألم التحذير.' },
    ],
  },
  'q-L14-029-09': {
    vignette: { en: 'Vasopressor needs keep rising while mottling spreads and lactate climbs.', ar: 'احتياجات قابض الأوعية تستمر بالارتفاع بينما التبقع ينتشر واللاكتات يرتفع.' },
    optionRationales: [
      { en: 'Worsening perfusion markers are the opposite of recovery signs.', ar: 'علامات تروية متدهورة عكس علامات التعافي.' },
      { en: 'Correct — an uncorrected cause may need escalation or a change of plan entirely.', ar: 'صحيح — سبب غير مصحح قد يحتاج تصعيداً أو تغيير خطة تماماً.' },
      { en: 'Adequate resuscitation clears lactate and warms the peripheries.', ar: 'إنعاش كافٍ يصفي اللاكتات ويدفئ الأطراف.' },
      { en: 'Allergy does not explain progressive shock with rising lactate.', ar: 'الحساسية لا تفسر صدمة متقدمة مع لاكتات مرتفع.' },
    ],
  },
  'q-L14-029-10': {
    vignette: { en: 'A dedicated line is labelled for vasopressor use only on intensive care.', ar: 'خط مخصص يُوسم لاستخدام قابض الأوعية فقط في العناية المركزة.' },
    optionRationales: [
      { en: 'Tubing economy is irrelevant beside the bolus risk being prevented.', ar: 'اقتصاد الأنابيب لا علاقة له بجانب خطر الدفعة الممنوع.' },
      { en: 'Correct — a shared line can deliver an accidental bolus when other drugs are pushed.', ar: 'صحيح — خط مشترك قد يوصل دفعة عرضية عند دفع أدوية أخرى.' },
      { en: 'Cost saving never justifies risking a dangerous pressure spike.', ar: 'توفير التكلفة لا يبرر أبداً المخاطرة بارتفاع ضغط خطير.' },
      { en: 'These infusions require a pump, never gravity delivery.', ar: 'هذه التسريبات تتطلب مضخة، لا توصيلاً بالجاذبية أبداً.' },
    ],
  },
  'q-L14-029-11': {
    vignette: { en: 'A student asks why adrenaline routes differ between anaphylaxis and shock.', ar: 'طالب يسأل لماذا تختلف طرق الأدرينالين بين الحساسية المفرطة والصدمة.' },
    optionRationales: [
      { en: 'Adrenaline infusion is used in refractory shock when other agents fail.', ar: 'تسريب الأدرينالين يُستخدم في صدمة مقاومة عند فشل عوامل أخرى.' },
      { en: 'Correct — intramuscular adrenaline is first line in anaphylaxis; infusion suits refractory shock.', ar: 'صحيح — أدرينالين عضلي خط أول في الحساسية المفرطة؛ والتسريب يناسب الصدمة المقاومة.' },
      { en: 'No oral adrenaline exists for either emergency indication.', ar: 'لا أدرينالين فموياً لأي من الداعيين الطارئين.' },
      { en: 'Vasoconstriction is central to how adrenaline works in both settings.', ar: 'قبض الأوعية مركزي في كيفية عمل الأدرينالين في السياقين.' },
    ],
  },
  'q-L14-029-12': {
    vignette: { en: 'The team reviews whether vasopressor therapy is truly restoring perfusion.', ar: 'الفريق يراجع ما إذا كان علاج قابض الأوعية يستعيد التروية فعلاً.' },
    optionRationales: [
      { en: 'Cold mottled skin shows poor peripheral perfusion despite the pressure number.', ar: 'جلد بارد مبقع يظهر تروية طرفية ضعيفة رغم رقم الضغط.' },
      { en: 'Correct — warm extremities, urine output and falling lactate show real perfusion.', ar: 'صحيح — أطراف دافئة وإخراج بول ولاكتات منخفض تظهر تروية حقيقية.' },
      { en: 'Rising lactate signals tissues still starved of oxygen delivery.', ar: 'لاكتات مرتفع يشير لأنسجة ما زالت محرومة من توصيل الأكسجين.' },
      { en: 'Worsening confusion suggests cerebral perfusion remains inadequate.', ar: 'ارتباك متدهور يوحي بأن تروية الدماغ ما زالت غير كافية.' },
    ],
  },
  // quiz-NV-L14-030 — Invasive Monitoring
  'q-L14-030-01': {
    vignette: { en: 'Blood pressure swings minute to minute while vasopressors are titrated in shock.', ar: 'ضغط الدم يتأرجح دقيقة بدقيقة بينما تُعاير قابضات الأوعية في الصدمة.' },
    optionRationales: [
      { en: 'A patient going home tomorrow does not need invasive continuous monitoring.', ar: 'مريض يعود للمنزل غداً لا يحتاج مراقبة غازية مستمرة.' },
      { en: 'Correct — continuous accurate pressure is essential when treatment is titrated minute to minute.', ar: 'صحيح — ضغط دقيق مستمر أساسي عند معايرة العلاج دقيقة بدقيقة.' },
      { en: 'A cuff suffices for a single reading without invasive risk.', ar: 'كمّ يكفي لقراءة واحدة دون خطر غازي.' },
      { en: 'Refusing a cuff alone never justifies arterial cannulation risks.', ar: 'رفض كمّ وحده لا يبرر أبداً مخاطر قنية شريانية.' },
    ],
  },
  'q-L14-030-02': {
    vignette: { en: 'A clinician chooses an accessible artery with good collateral supply for a line.', ar: 'طبيب يختار شرياناً يسهل الوصول إليه بإمداد جانبي جيد لخط.' },
    optionRationales: [
      { en: 'Correct — the radial site is accessible and collateral flow protects the hand.', ar: 'صحيح — الموقع الكعبري يسهل الوصول إليه والتدفق الجانبي يحمي اليد.' },
      { en: 'Carotid cannulation risks stroke and is never a monitoring site.', ar: 'قنية سباتية تخاطر بسكتة وليست موقع مراقبة أبداً.' },
      { en: 'The aorta is not cannulated for routine bedside pressure monitoring.', ar: 'الأبهر لا يُقنى لمراقبة ضغط روتينية بجانب السرير.' },
      { en: 'Pulmonary artery catheters are specialised, not routine arterial lines.', ar: 'قساطر الشريان الرئوي متخصصة، لا خطوط شريانية روتينية.' },
    ],
  },
  'q-L14-030-03': {
    vignette: { en: 'A nurse levels a pressure transducer before zeroing it for a supine patient.', ar: 'ممرضة تسوّي محول ضغط قبل تصفيره لمريض مستلقٍ.' },
    optionRationales: [
      { en: 'The bed frame has no fixed relation to heart level or readings.', ar: 'إطار السرير لا علاقة ثابتة له بمستوى القلب أو القراءات.' },
      { en: 'Correct — the phlebostatic axis approximates right atrial level for accurate pressure.', ar: 'صحيح — المحور الوريدي يقارب مستوى الأذين الأيمن لضغط دقيق.' },
      { en: 'Knee level introduces a large hydrostatic error into readings.', ar: 'مستوى الركبة يدخل خطأ هيدروستاتيكياً كبيراً في القراءات.' },
      { en: 'The top of the bed sits above heart level and distorts values.', ar: 'أعلى السرير فوق مستوى القلب ويشوه القيم.' },
    ],
  },
  'q-L14-030-04': {
    vignette: { en: 'A transducer is taped high on a drip stand and readings look suspiciously low.', ar: 'محول ملصق عالياً على حامل تنقيط والقراءات تبدو منخفضة بشكل مريب.' },
    optionRationales: [
      { en: 'Height above the heart subtracts pressure, so readings fall, not rise.', ar: 'الارتفاع فوق القلب يطرح ضغطاً، لذا القراءات تنخفض لا ترتفع.' },
      { en: 'Correct — hydrostatic difference above heart level makes the reading falsely low.', ar: 'صحيح — فرق هيدروستاتيكي فوق مستوى القلب يجعل القراءة منخفضة زوراً.' },
      { en: 'Height changes always alter the measured pressure through fluid columns.', ar: 'تغيرات الارتفاع تغير دائماً الضغط المقاس عبر أعمدة السائل.' },
      { en: 'Zero appears only when the transducer is opened to air for zeroing.', ar: 'الصفر يظهر فقط عند فتح المحول للهواء للتصفير.' },
    ],
  },
  'q-L14-030-05': {
    vignette: { en: 'An arterial waveform looks flattened with a small air bubble in the tubing.', ar: 'موجة شريانية تبدو مسطحة مع فقاعة هواء صغيرة في الأنابيب.' },
    optionRationales: [
      { en: 'Over-damping blunts the peak, so systolic is underestimated, not overestimated.', ar: 'فرط التخميد يضعف الذروة، لذا الانقباضي يُقدَّر أقل لا أكثر.' },
      { en: 'Correct — bubbles, clots or kinks damp the trace and flatten the systolic peak.', ar: 'صحيح — فقاعات أو جلطات أو التواءات تخمد التتبع وتسطح ذروة الانقباضي.' },
      { en: 'A flattened waveform is artefact until proven otherwise, never normal.', ar: 'موجة مسطحة اصطناعية حتى يثبت العكس، لا طبيعية أبداً.' },
      { en: 'True hypertension shows a tall waveform, not a damped flat one.', ar: 'ارتفاع ضغط حقيقي يظهر موجة عالية، لا مسطحة مخمدة.' },
    ],
  },
  'q-L14-030-06': {
    vignette: { en: 'Hourly checks are done on a hand with a radial arterial line in place.', ar: 'فحوص كل ساعة تُجرى على يد بها خط شرياني كعبري.' },
    optionRationales: [
      { en: 'Correct — distal pulse, colour, warmth and sensation detect hand ischaemia early.', ar: 'صحيح — نبض بعيد ولون ودفء وإحساس تكشف إقفار اليد مبكراً.' },
      { en: 'Weight says nothing about perfusion of the cannulated hand.', ar: 'الوزن لا يقول شيئاً عن تروية اليد المقناة.' },
      { en: 'Pupils reflect neurology, not radial line limb safety.', ar: 'الحدقتان تعكسان الحالة العصبية، لا سلامة طرف الخط الكعبري.' },
      { en: 'Abdominal girth cannot warn of hand ischaemia from the line.', ar: 'محيط البطن لا يستطيع التحذير من إقفار يد من الخط.' },
    ],
  },
  'q-L14-030-07': {
    vignette: { en: 'A busy nurse considers using the nearest port for an intravenous medication.', ar: 'ممرضة مشغولة تفكر في استخدام أقرب منفذ لدواء وريدي.' },
    optionRationales: [
      { en: 'Blood sampling per protocol is an intended use of arterial lines.', ar: 'أخذ عينات دم حسب البروتوكول استخدام مقصود للخطوط الشريانية.' },
      { en: 'Correct — intra-arterial injection of venous drugs can cause severe ischaemia and limb loss.', ar: 'صحيح — حقن أدوية وريدية داخل شريان قد يسبب إقفاراً شديداً وفقد طرف.' },
      { en: 'Zeroing the transducer is routine safe line care.', ar: 'تصفير المحول عناية خط روتينية آمنة.' },
      { en: 'Checking the waveform is essential safe monitoring practice.', ar: 'فحص الموجة ممارسة مراقبة آمنة أساسية.' },
    ],
  },
  'q-L14-030-08': {
    vignette: { en: 'An arterial line is removed before a patient steps down from intensive care.', ar: 'خط شرياني يُزال قبل انتقال مريض من العناية المركزة.' },
    optionRationales: [
      { en: 'Correct — sustained pressure prevents haematoma while distal checks confirm perfusion.', ar: 'صحيح — ضغط مستمر يمنع ورماً دموياً بينما فحوص بعيدة تؤكد التروية.' },
      { en: 'A light dressing alone cannot stop arterial pressure bleeding.', ar: 'ضمادة خفيفة وحدها لا تستطيع إيقاف نزيف ضغط شرياني.' },
      { en: 'Leaving it open invites major haemorrhage from an artery.', ar: 'تركه مفتوحاً يدعو لنزيف كبير من شريان.' },
      { en: 'Massage disrupts clot formation and spreads any haematoma.', ar: 'التدليك يعطل تكون جلطة وينشر أي ورم دموي.' },
    ],
  },
  'q-L14-030-09': {
    vignette: { en: 'Systolic and diastolic values move closer together on an arterial trace.', ar: 'قيم الانقباضي والانبساطي تقترب من بعضها على تتبع شرياني.' },
    optionRationales: [
      { en: 'High stroke volume widens pulse pressure, the opposite pattern.', ar: 'حجم ضربة عالٍ يوسع ضغط النبض، وهو عكس النمط.' },
      { en: 'Correct — a narrow pulse pressure often reflects low stroke volume or output.', ar: 'صحيح — ضغط نبض ضيق يعكس غالباً حجم ضربة أو إنتاجاً منخفضاً.' },
      { en: 'Transducer looseness causes damping artefact, not a true narrow pressure.', ar: 'ارتخاء المحول يسبب اصطناع تخميد، لا ضغطاً ضيقاً حقيقياً.' },
      { en: 'Narrowing pulse pressure in shock is a warning, not normal.', ar: 'تضيق ضغط النبض في الصدمة تحذير، لا طبيعي.' },
    ],
  },
  'q-L14-030-10': {
    vignette: { en: 'A patient is sat up in bed and arterial readings shift unexpectedly.', ar: 'مريض يُجلس في السرير وقراءات شريانية تتغير بشكل غير متوقع.' },
    optionRationales: [
      { en: 'Zeroing is about measurement accuracy, not infection prevention.', ar: 'التصفير يخص دقة القياس، لا منع العدوى.' },
      { en: 'Correct — moving changes the reference level relative to the heart, causing error.', ar: 'صحيح — الحركة تغير مستوى المرجع نسبة للقلب، مسببة خطأ.' },
      { en: 'Trace speed is a monitor setting unrelated to zeroing.', ar: 'سرعة التتبع إعداد جهاز لا علاقة له بالتصفير.' },
      { en: 'Units stay the same; only the pressure reference changes.', ar: 'الوحدات تبقى نفسها؛ مرجع الضغط فقط يتغير.' },
    ],
  },
  'q-L14-030-11': {
    vignette: { en: 'Repeated blood gases are needed overnight for a ventilated patient.', ar: 'غازات دم متكررة لازمة ليلاً لمريض مهوّى.' },
    optionRationales: [
      { en: 'Correct — arterial sampling avoids repeated stabs and reduces needlestick risk.', ar: 'صحيح — أخذ عينات شريانية يتجنب وخزاً متكرراً ويقلل خطر إبرة.' },
      { en: 'Cardiac output needs additional devices or calculations, not the line alone.', ar: 'إنتاج القلب يحتاج أجهزة أو حسابات إضافية، لا الخط وحده.' },
      { en: 'Vasopressors must never be delivered through an arterial line.', ar: 'قابضات الأوعية يجب ألا تُعطى أبداً عبر خط شرياني.' },
      { en: 'Urine output is measured from a urinary catheter, not arteries.', ar: 'إخراج البول يُقاس من قسطرة بولية، لا شرايين.' },
    ],
  },
  'q-L14-030-12': {
    vignette: { en: 'The arterial trace goes flat while the patient looks pale and unwell.', ar: 'التتبع الشرياني يصبح مسطحاً بينما المريض يبدو شاحباً ومريضاً.' },
    optionRationales: [
      { en: 'Flush changes cannot help if the circulation itself has collapsed.', ar: 'تغييرات الغسل لا تساعد إن انهارت الدورة الدموية نفسها.' },
      { en: 'Correct — assess the patient immediately and call urgent help; collapse is possible.', ar: 'صحيح — قيّم المريض فوراً واطلب مساعدة عاجلة؛ الانهيار ممكن.' },
      { en: 'Re-zeroing and documenting delays treatment of possible circulatory collapse.', ar: 'إعادة تصفير وتوثيق تؤخر علاج انهيار دورة محتمل.' },
      { en: 'Tubing changes later ignore a potentially life-threatening emergency now.', ar: 'تغيير أنابيب لاحقاً يتجاهل طارئاً مهدداً للحياة محتملاً الآن.' },
    ],
  },
  // quiz-NV-L14-031 — Central Venous Access
  'q-L14-031-01': {
    vignette: { en: 'Imaging confirms a new central catheter tip position before infusions start.', ar: 'تصوير يؤكد موقع طرف قسطرة مركزية جديدة قبل بدء التسريبات.' },
    optionRationales: [
      { en: 'A tip in the ventricle provokes arrhythmia and risks perforation.', ar: 'طرف في البطين يحفز اضطراب نظم ويخاطر بالثقب.' },
      { en: 'Correct — the tip belongs in the great veins or right atrium, safely placed.', ar: 'صحيح — الطرف ينتمي للأوردة الكبيرة أو الأذين الأيمن، موضوعاً بأمان.' },
      { en: 'The pulmonary artery is reached by specialised catheters, not central lines.', ar: 'الشريان الرئوي يُبلغ بقساطر متخصصة، لا خطوط مركزية.' },
      { en: 'Femoral is an insertion site; the tip still advances centrally.', ar: 'الفخذي موقع إدخال؛ والطرف ما زال يتقدم مركزياً.' },
    ],
  },
  'q-L14-031-02': {
    vignette: { en: 'A vasopressor infusion is planned and access options are reviewed urgently.', ar: 'تسريب قابض أوعية مخطط وخيارات الوصول تُراجع عاجلاً.' },
    optionRationales: [
      { en: 'That analgesic is safe peripherally and needs no central access.', ar: 'ذلك المسكن آمن طرفياً ولا يحتاج وصولاً مركزياً.' },
      { en: 'Correct — extravasation causes tissue necrosis, so central access is preferred.', ar: 'صحيح — التسرب يسبب نخر أنسجة، لذا الوصول المركزي مفضل.' },
      { en: 'Oral iron never involves a catheter of any kind.', ar: 'حديد فموي لا يشمل قسطرة من أي نوع أبداً.' },
      { en: 'A saline flush is harmless through any patent peripheral line.', ar: 'غسل ملحي غير ضار عبر أي خط طرفي سالك.' },
    ],
  },
  'q-L14-031-03': {
    vignette: { en: 'Insertion sites are compared for a patient with severe lung disease.', ar: 'مواقع إدخال تُقارن لمريض بمرض رئة شديد.' },
    optionRationales: [
      { en: 'The groin is far from the pleura, so pneumothorax is not its risk.', ar: 'الأربية بعيدة عن الجنبة، لذا استرواح الصدر ليس خطرها.' },
      { en: 'Correct — the subclavian approach passes close to pleura, raising pneumothorax risk.', ar: 'صحيح — مدخل تحت الترقوة يمر قرب الجنبة، رافعاً خطر استرواح الصدر.' },
      { en: 'Jugular access carries some risk, but less than subclavian overall.', ar: 'وصول الوداجي يحمل بعض الخطر، لكن أقل من تحت الترقوة عموماً.' },
      { en: 'A peripheral arm line cannot reach the pleura at all.', ar: 'خط ذراع طرفي لا يستطيع بلوغ الجنبة أصلاً.' },
    ],
  },
  'q-L14-031-04': {
    vignette: { en: 'A new central line is ready and an irritant infusion is prescribed.', ar: 'خط مركزي جديد جاهز وتسريب مهيج موصوف.' },
    optionRationales: [
      { en: 'Flushing proves patency only, not that the tip sits safely.', ar: 'الغسل يثبت السلوك فقط، لا أن الطرف يجلس بأمان.' },
      { en: 'Correct — imaging confirmation prevents delivering irritant drug into tissue or pleura.', ar: 'صحيح — تأكيد التصوير يمنع توصيل دواء مهيج لأنسجة أو جنبة.' },
      { en: 'Dressing changes protect the site but say nothing about tip position.', ar: 'تغييرات الضمادة تحمي الموقع لكن لا تقول شيئاً عن موقع الطرف.' },
      { en: 'An oral test dose cannot verify where the catheter tip lies.', ar: 'جرعة اختبار فموية لا تستطيع التحقق من مكان طرف القسطرة.' },
    ],
  },
  'q-L14-031-05': {
    vignette: { en: 'A unit audits central line care after a bloodstream infection case.', ar: 'وحدة تدقق عناية الخط المركزي بعد حالة عدوى مجرى دم.' },
    optionRationales: [
      { en: 'Routine scheduled replacement increases insertion risks without reducing infection.', ar: 'استبدال مجدول روتيني يزيد مخاطر الإدخال دون تقليل العدوى.' },
      { en: 'Correct — hub scrubbing, full barriers and daily review attack the main infection drivers.', ar: 'صحيح — فرك المحور وحواجز كاملة ومراجعة يومية تهاجم محركات العدوى الرئيسية.' },
      { en: 'The femoral site carries higher, not lower, infection risk.', ar: 'الموقع الفخذي يحمل خطر عدوى أعلى، لا أدنى.' },
      { en: 'A dressing alone cannot stop hub contamination or long dwell risk.', ar: 'ضمادة وحدها لا تستطيع إيقاف تلوث المحور أو خطر بقاء طويل.' },
    ],
  },
  'q-L14-031-06': {
    vignette: { en: 'A central line infuses freely but no blood can be aspirated back.', ar: 'خط مركزي يسرّب بحرية لكن لا دم يمكن شفطه راجعاً.' },
    optionRationales: [
      { en: 'Forcing a flush can dislodge clot into the circulation and embolise.', ar: 'فرض غسل قد يزيح جلطة للدورة الدموية وينصم.' },
      { en: 'Correct — stop and assess kinking, clotting or malposition, then report findings.', ar: 'صحيح — توقف وقيّم التواءً أو تخثراً أو سوء موقع، ثم أبلغ النتائج.' },
      { en: 'Faster infusion against an occlusion risks rupture and extravasation.', ar: 'تسريب أسرع ضد انسداد يخاطر بالتمزق والتسرب.' },
      { en: 'Removal without review loses access that assessment might salvage safely.', ar: 'إزالة دون مراجعة تفقد وصولاً قد ينقذه التقييم بأمان.' },
    ],
  },
  'q-L14-031-07': {
    vignette: { en: 'Rigors shake a patient minutes after a central line infusion begins.', ar: 'قشعريرة تهز مريضاً بعد دقائق من بدء تسريب خط مركزي.' },
    optionRationales: [
      { en: 'Continuing risks showering bacteria while sepsis develops unchecked.', ar: 'الاستمرار يخاطر بنثر بكتيريا بينما الإنتان يتطور دون سيطرة.' },
      { en: 'Correct — rigors during infusion suggest line bacteraemia needing immediate escalation.', ar: 'صحيح — قشعريرة أثناء تسريب توحي بتجرثم دم خطي يحتاج تصعيداً فورياً.' },
      { en: 'Flushing pushes more organisms into the bloodstream faster.', ar: 'الغسل يدفع كائنات أكثر لمجرى الدم أسرع.' },
      { en: 'An antipyretic alone masks fever while infection progresses dangerously.', ar: 'خافض حرارة وحده يحجب الحمى بينما العدوى تتقدم بشكل خطير.' },
    ],
  },
  'q-L14-031-08': {
    vignette: { en: 'A central line disconnects and the patient suddenly cannot breathe.', ar: 'خط مركزي ينفصل والمريض فجأة لا يستطيع التنفس.' },
    optionRationales: [
      { en: 'Gradual ankle swelling suggests fluid or thrombosis, not air entry.', ar: 'انتفاخ كاحل تدريجي يوحي بسائل أو تخثر، لا دخول هواء.' },
      { en: 'Correct — sudden breathlessness after disconnection suggests air obstructing right heart outflow.', ar: 'صحيح — ضيق نفس مفاجئ بعد انفصال يوحي بهواء يسد مخرج القلب الأيمن.' },
      { en: 'A mild headache alone does not signal venous air embolism.', ar: 'صداع خفيف وحده لا يشير لانصمام هواء وريدي.' },
      { en: 'Appetite change has no connection to air entering veins.', ar: 'تغير شهية لا علاقة له بهواء يدخل الأوردة.' },
    ],
  },
  'q-L14-031-09': {
    vignette: { en: 'Air embolism is suspected and the team acts within seconds.', ar: 'انصمام هواء مشتبه والفريق يتصرف خلال ثوانٍ.' },
    optionRationales: [
      { en: 'Sitting up lets air travel toward the outflow tract and brain.', ar: 'الجلوس قائماً يترك الهواء يسافر نحو مخرج القلب والدماغ.' },
      { en: 'Correct — clamp the line, left lateral head down, and give oxygen promptly.', ar: 'صحيح — اقبض الخط، وضع جانبي أيسر رأس لأسفل، وأعط أكسجيناً سريعاً.' },
      { en: 'Flushing pushes more air into the venous circulation.', ar: 'الغسل يدفع هواء أكثر للدورة الوريدية.' },
      { en: 'Chest massage is for arrest and does not trap air safely.', ar: 'تدليك الصدر للتوقف ولا يحبس الهواء بأمان.' },
    ],
  },
  'q-L14-031-10': {
    vignette: { en: 'A femoral line is placed during resuscitation when other sites fail.', ar: 'خط فخذي يُوضع أثناء إنعاش عند فشل مواقع أخرى.' },
    optionRationales: [
      { en: 'The groin is distant from pleura, so pneumothorax is unlikely.', ar: 'الأربية بعيدة عن الجنبة، لذا استرواح الصدر غير مرجح.' },
      { en: 'Correct — the moist colonised groin and immobility raise infection and thrombosis risk.', ar: 'صحيح — أربية رطبة مستعمرة وعدم حركة يرفعان خطر العدوى والتخثر.' },
      { en: 'Air embolism risk exists centrally, but it is not the femoral distinction.', ar: 'خطر انصمام الهواء موجود مركزياً، لكنه ليس تمييز الفخذي.' },
      { en: 'Arrhythmia comes from tip position, not the femoral entry site.', ar: 'اضطراب النظم يأتي من موقع الطرف، لا موقع دخول فخذي.' },
    ],
  },
  'q-L14-031-11': {
    vignette: { en: 'Daily rounds ask whether each central line is still truly needed.', ar: 'جولات يومية تسأل ما إذا كان كل خط مركزي ما زال لازماً فعلاً.' },
    optionRationales: [
      { en: 'Lines have no fixed day expiry; need and condition decide removal.', ar: 'خطوط بلا انتهاء يوم ثابت؛ الحاجة والحالة تقرران الإزالة.' },
      { en: 'Correct — each extra dwell day raises infection risk, so unnecessary lines come out.', ar: 'صحيح — كل يوم بقاء إضافي يرفع خطر العدوى، لذا خطوط غير لازمة تُزال.' },
      { en: 'Review adds documentation purpose, not a way to reduce records.', ar: 'المراجعة تضيف هدف توثيق، لا طريقة لتقليل سجلات.' },
      { en: 'Billing never drives the safety case for daily line review.', ar: 'الفوترة لا تقود أبداً قضية سلامة مراجعة خط يومية.' },
    ],
  },
  'q-L14-031-12': {
    vignette: { en: 'A central line dressing is lifted and the entry site inspected closely.', ar: 'ضمادة خط مركزي تُرفع وموقع الدخول يُفحص عن قرب.' },
    optionRationales: [
      { en: 'A dry intact dressing is the expected healthy finding.', ar: 'ضمادة جافة سليمة هي النتيجة الصحية المتوقعة.' },
      { en: 'Correct — spreading redness, pus or tenderness with fever suggests exit-site infection.', ar: 'صحيح — احمرار منتشر أو صديد أو إيلام مع حمى يوحي بعدوى موقع خروج.' },
      { en: 'A small old bruise without inflammation needs only routine observation.', ar: 'كدمة قديمة صغيرة دون التهاب تحتاج ملاحظة روتينية فقط.' },
      { en: 'A clean entry site is reassuring and needs standard care.', ar: 'موقع دخول نظيف مطمئن ويحتاج عناية قياسية.' },
    ],
  },
};
