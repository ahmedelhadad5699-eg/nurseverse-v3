/**
 * Phase 93 question depth, batch 93 — quiz-NV-L11-024 (Respiratory Emergencies in Children: Croup and Bronchiolitis — Practice Questions), quiz-NV-L11-025 (Paediatric Fluid and Electrolyte Balance — Practice Questions), quiz-NV-L11-026 (Nutritional Needs and Feeding Difficulties in Childhood — Practice Questions), quiz-NV-L11-027 (Failure to Thrive: Assessment and Nursing Care — Practice Questions), quiz-NV-L11-028 (Chronic Illness in Childhood: Supporting the Child and Family — Practice Questions), quiz-NV-L11-029 (Cystic Fibrosis in Children: Care and Airway Clearance — Practice Questions).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH93_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L11-024 — Respiratory Emergencies in Children: Croup and Bronchiolitis — Practice Questions
  'q-L11-024-01': {
    vignette: { en: 'A wheezy coryzal infant is admitted during the winter bronchiolitis season.', ar: 'رضيع أزيز زكامي يقبل أثناء موسم التهاب قصيبات شتوي بمستشفى أطفال مزدحم.' },
    optionRationales: [
      { en: 'Correct — respiratory syncytial virus causes most bronchiolitis in young infants yearly.', ar: 'صحيح — فيروس مخلوي تنفسي يسبب معظم التهاب قصيبات رضع صغار سنوياً.' },
      { en: 'That bacterium causes pneumonia rather than typical viral bronchiolitis illness.', ar: 'تلك بكتيريا تسبب التهاب رئة بدل مرض قصيبات فيروسي نموذجي رضيع.' },
      { en: 'Measles can inflame airways but is not the usual cause.', ar: 'حصبة قد تلهب مجاري هواء لكن ليست سبباً معتاداً التهاب قصيبات.' },
      { en: 'Influenza contributes sometimes, but another virus dominates infant bronchiolitis cases.', ar: 'إنفلونزا تساهم أحياناً لكن فيروساً آخر يهيمن حالات قصيبات رضع صغار.' },
    ],
  },
  'q-L11-024-02': {
    vignette: { en: 'A very young infant pauses breathing before cough becomes obvious.', ar: 'رضيع صغير جداً يوقف تنفساً قبل سعال يصبح واضحاً لوالدين قلقين.' },
    optionRationales: [
      { en: 'Rash points toward other illnesses, not early bronchiolitis in infants.', ar: 'طفح يشير أمراضاً أخرى لا التهاب قصيبات مبكراً عند رضع صغار.' },
      { en: 'Correct — apnoea may be the first sign in young infants.', ar: 'صحيح — انقطاع نفس قد يكون علامة أولى عند رضع صغار جداً.' },
      { en: 'Bloody stool suggests bowel pathology rather than bronchiolitis presenting early.', ar: 'براز دموي يشير مرض أمعاء بدل التهاب قصيبات يظهر مبكراً رضيعاً.' },
      { en: 'Neck stiffness raises meningitis concern, not typical bronchiolitis in infancy.', ar: 'تصلب رقبة يثير قلق التهاب سحايا لا قصيبات نموذجية رضاعة مبكرة.' },
    ],
  },
  'q-L11-024-03': {
    vignette: { en: 'A toddler wakes at night with a harsh barking cough.', ar: 'طفل صغير يستيقظ ليلاً بسعال نابح قاسٍ يخيف والدين بالبيت كثيراً.' },
    optionRationales: [
      { en: 'Expiratory wheeze with crackles fits lower airway disease like bronchiolitis.', ar: 'أزيز زفيري بخرخرة يناسب مرض مجرى هواء سفلي كالتهاب قصيبات رضيع.' },
      { en: 'Drooling with muffled voice warns of epiglottitis, a different emergency.', ar: 'سيلان لعاب بصوت مكتوم يحذر التهاب لسان مزمار طارئاً مختلفاً خطيراً.' },
      { en: 'Correct — barking cough with inspiratory stridor is classic croup presentation.', ar: 'صحيح — سعال نابح بصرير شهيقي عرض خانوق كلاسيكي عند طفل صغير.' },
      { en: 'Bloody sputum is not a feature of viral croup illness.', ar: 'بلغم دموي ليس سمة مرض خانوق فيروسي عند أطفال صغار عادة.' },
    ],
  },
  'q-L11-024-04': {
    vignette: { en: 'Stridor is audible at rest in a child with croup.', ar: 'صرير مسموع راحة عند طفل بخانوق يراجع طوارئ أطفال ليلاً قلقاً.' },
    optionRationales: [
      { en: 'Croup is viral; antibiotics do not shrink subglottic swelling quickly.', ar: 'خانوق فيروسي ومضادات حيوية لا تقلص تورماً تحت مزمار بسرعة كافية.' },
      { en: 'Bronchodilators target lower airways, not swollen upper airway in croup.', ar: 'موسعات قصبات تستهدف مجاري سفلية لا مجرى علوياً متورماً بخانوق طفل.' },
      { en: 'Physiotherapy cannot relieve critical upper airway narrowing in croup tonight.', ar: 'علاج طبيعي لا يخفف تضيق مجرى علوي حرجاً بخانوق الليلة أبداً.' },
      { en: 'Correct — dexamethasone plus nebulised adrenaline treat croup with stridor at rest.', ar: 'صحيح — ديكساميثازون بأدرينالين مبخر يعالجان خانوقاً بصرير راحة عند طفل مريض.' },
    ],
  },
  'q-L11-024-05': {
    vignette: { en: 'Supportive care is planned for an infant with bronchiolitis today.', ar: 'رعاية داعمة تخطط لرضيع بالتهاب قصيبات اليوم بجناح أطفال مزدحم جداً.' },
    optionRationales: [
      { en: 'Correct — routine nebulised salbutamol does not help bronchiolitis and is discouraged.', ar: 'صحيح — سالبوتامول مبخر روتيني لا يساعد قصيبات ويثبط استعماله عند رضع.' },
      { en: 'Oxygen for low saturation is core supportive bronchiolitis care daily.', ar: 'أكسجين تشبع منخفض رعاية قصيبات داعمة أساسية يومياً عند رضع مرضى.' },
      { en: 'Tube fluids maintain hydration when feeding becomes too tiring safely.', ar: 'سوائل أنبوب تحفظ ترطيباً عندما رضاعة تصبح متعبة جداً بأمان رضيع.' },
      { en: 'Suctioning secretions can ease breathing and feeding in small infants.', ar: 'شفط إفرازات قد يسهل تنفساً ورضاعة عند رضع صغار بالتهاب قصيبات.' },
    ],
  },
  'q-L11-024-06': {
    vignette: { en: 'Saturation readings guide oxygen decisions on the infant ward today.', ar: 'قراءات تشبع توجه قرارات أكسجين جناح رضع اليوم بعناية تمريضية دقيقة.' },
    optionRationales: [
      { en: 'Starting oxygen that early exposes infants to unnecessary treatment burden.', ar: 'بدء أكسجين مبكراً هكذا يعرض رضعاً عبء علاج غير ضروري يومياً.' },
      { en: 'Correct — oxygen usually starts once saturation falls below this accepted range.', ar: 'صحيح — أكسجين عادة يبدأ عندما تشبع ينخفض تحت نطاق مقبول هذا.' },
      { en: 'Waiting that low risks hypoxia in a struggling young infant.', ar: 'انتظار منخفضاً هكذا يخاطر نقص أكسجة رضيعاً صغيراً يكافح تنفساً صعباً.' },
      { en: 'That threshold is dangerously low for a baby with bronchiolitis.', ar: 'عتبة تلك منخفضة بخطورة رضيعاً بالتهاب قصيبات يحتاج أكسجيناً داعماً عاجلاً.' },
    ],
  },
  'q-L11-024-07': {
    vignette: { en: 'A harsh inspiratory noise is heard over a child neck.', ar: 'ضجيج شهيقي قاسٍ يسمع فوق رقبة طفل مريض بقسم طوارئ أطفال.' },
    optionRationales: [
      { en: 'Alveolar disease causes crackles and hypoxia, not inspiratory stridor noise.', ar: 'مرض سنخي يسبب خرخرة ونقص أكسجة لا ضجيج صرير شهيقياً قاسياً.' },
      { en: 'Pleural problems reduce breath sounds rather than producing stridor sounds.', ar: 'مشكلات جنب تقلل أصوات تنفس بدل إنتاج أصوات صرير عند طفل.' },
      { en: 'Correct — stridor comes from narrowing of the upper airway structures.', ar: 'صحيح — صرير يأتي تضيق بنى مجرى هواء علوي عند طفل مريض.' },
      { en: 'Diaphragm weakness causes hypoventilation, not a harsh inspiratory noise clinically.', ar: 'ضعف حجاب حاجز يسبب نقص تهوية لا ضجيجاً شهيقياً قاسياً سريرياً.' },
    ],
  },
  'q-L11-024-08': {
    vignette: { en: 'A wheezing child suddenly becomes quiet despite severe breathing effort.', ar: 'طفل أزيز يصبح فجأة هادئاً رغم جهد تنفس شديد واضح عليه.' },
    optionRationales: [
      { en: 'Loud wheeze at least shows air still moving through airways.', ar: 'أزيز عالٍ على الأقل يظهر هواء ما زال يتحرك مجاري هواء.' },
      { en: 'Cough after feeds needs review but is not this emergency.', ar: 'سعال بعد رضاعة يحتاج مراجعة لكن ليس طارئاً هذا عند طفل.' },
      { en: 'A mild runny nose does not signal critical airway obstruction.', ar: 'سيلان أنف بسيط لا يشير انسداد مجرى هواء حرجاً عند طفل.' },
      { en: 'Correct — a silent chest means almost no air is moving.', ar: 'صحيح — صدر صامت يعني هواءً بالكاد يتحرك عند طفل أزيز شديد.' },
    ],
  },
  'q-L11-024-09': {
    vignette: { en: 'Feeding exhausts an infant who is working hard to breathe.', ar: 'رضاعة ترهق رضيعاً يعمل بجهد تنفساً صعباً بالتهاب قصيبات شديد اليوم.' },
    optionRationales: [
      { en: 'Correct — small frequent feeds or tube feeding prevent dehydration and fatigue.', ar: 'صحيح — رضاعة صغيرة متكررة أو أنبوبية تمنع جفافاً وإرهاقاً عند رضيع.' },
      { en: 'Large infrequent feeds overwhelm breathing and risk aspiration in infants.', ar: 'رضاعة كبيرة نادرة ترهق تنفساً وتخاطر استنشاقاً عند رضع مرضى صغار.' },
      { en: 'Withholding fluids guarantees dehydration in a sick young infant quickly.', ar: 'حجب سوائل يضمن جفافاً رضيعاً صغيراً مريضاً بسرعة خطيرة على صحته.' },
      { en: 'Intravenous fluids are not automatically needed for every bronchiolitis infant.', ar: 'سوائل وريدية غير مطلوبة تلقائياً كل رضيع قصيبات يراجع مستشفى أطفال.' },
    ],
  },
  'q-L11-024-10': {
    vignette: { en: 'Grunting and poor feeding accompany very fast breathing in bronchiolitis.', ar: 'شخير ورضاعة ضعيفة يرافقان تنفساً سريعاً جداً بالتهاب قصيبات رضيع صغير.' },
    optionRationales: [
      { en: 'Salbutamol does not treat bronchiolitis and delays needed respiratory support.', ar: 'سالبوتامول لا يعالج قصيبات ويؤخر دعم تنفس مطلوباً لرضيع مريض بشدة.' },
      { en: 'Correct — severe bronchiolitis needs escalated oxygen and feeding support promptly.', ar: 'صحيح — قصيبات شديدة تحتاج أكسجيناً مصعداً ودعم رضاعة بسرعة لرضيع مريض.' },
      { en: 'Sending home risks apnoea and dehydration without monitoring or support.', ar: 'إرسال بيتاً يخاطر انقطاع نفس وجفافاً دون مراقبة أو دعم رضيع.' },
      { en: 'Bronchiolitis is viral, so antibiotics do not address respiratory failure.', ar: 'قصيبات فيروسية لذا مضادات حيوية لا تعالج فشل تنفس عند رضيع.' },
    ],
  },
  'q-L11-024-11': {
    vignette: { en: 'Stridor eases after nebulised adrenaline in a child with croup.', ar: 'صرير يخف بعد أدرينالين مبخر عند طفل بخانوق بقسم طوارئ أطفال.' },
    optionRationales: [
      { en: 'Immediate discharge ignores rebound stridor as the medicine wears off.', ar: 'خروج فوري يتجاهل صريراً مرتداً عندما دواء يزول أثره عند طفل.' },
      { en: 'Steroid treatment continues; stopping it loses longer anti-inflammatory benefit gained.', ar: 'علاج ستيرويد يستمر وإيقافه يفقد فائدة مضادة التهاب أطول مكتسبة للطفل.' },
      { en: 'Correct — close monitoring is needed because nebulised adrenaline wears off.', ar: 'صحيح — مراقبة قريبة مطلوبة لأن أدرينالين مبخراً يزول أثره عند طفل.' },
      { en: 'Unobserved ward transfer risks missing recurrent upper airway obstruction tonight.', ar: 'نقل جناح دون ملاحظة يخاطر تفويت انسداد مجرى علوي متكرر الليلة.' },
    ],
  },
  'q-L11-024-12': {
    vignette: { en: 'A drooling child sits forward refusing to lie flat today.', ar: 'طفل يسيل لعابه يجلس أماماً رافضاً استلقاء مسطحاً اليوم بقسم طوارئ.' },
    optionRationales: [
      { en: 'Barking cough is the hallmark of croup, not epiglottitis presentation.', ar: 'سعال نابح سمة خانوق لا عرض التهاب لسان مزمار خطير أبداً.' },
      { en: 'Hoarseness with coryza fits viral croup more than epiglottitis clinically.', ar: 'بحة بزكام تناسب خانوقاً فيروسياً أكثر التهاب لسان مزمار سريرياً عند طفل.' },
      { en: 'Expiratory wheeze points to lower airways, not a swollen epiglottis.', ar: 'أزيز زفيري يشير مجاري سفلية لا لسان مزمار متورماً عند طفل.' },
      { en: 'Correct — drooling, muffled voice and forward sitting suggest epiglottitis emergency.', ar: 'صحيح — سيلان لعاب وصوت مكتوم وجلوس أمامي تشير طارئ لسان مزمار.' },
    ],
  },
  // quiz-NV-L11-025 — Paediatric Fluid and Electrolyte Balance — Practice Questions
  'q-L11-025-01': {
    vignette: { en: 'Maintenance fluids are calculated for a small child by weight.', ar: 'سوائل صيانة تحسب لطفل صغير حسب وزنه بجناح أطفال مزدحم اليوم.' },
    optionRationales: [
      { en: 'Half the standard starting amount would under-hydrate a small child.', ar: 'نصف كمية بدء قياسية يرطب ناقصاً طفلاً صغيراً يحتاج سوائل صيانة.' },
      { en: 'Correct — the standard formula starts at this daily amount by weight.', ar: 'صحيح — صيغة قياسية تبدأ كمية يومية هذه حسب وزن طفل صغير.' },
      { en: 'That amount is far below maintenance needs for a child.', ar: 'كمية تلك أقل بكثير احتياجات صيانة لطفل صغير مريض بالمستشفى اليوم.' },
      { en: 'That amount would overload a small child with excess fluid.', ar: 'كمية تلك تحمل زائداً طفلاً صغيراً بسائل فائض خطير على قلبه.' },
    ],
  },
  'q-L11-025-02': {
    vignette: { en: 'Daily maintenance is worked out in weight bands for a child.', ar: 'صيانة يومية تحسب نطاقات وزن لطفل مريض بجناح أطفال عام اليوم.' },
    optionRationales: [
      { en: 'That total ignores the tapering bands and greatly overestimates need.', ar: 'مجموع ذاك يتجاهل نطاقات متناقصة ويبالغ تقدير حاجة طفل كثيراً جداً.' },
      { en: 'That covers only the first weight band, not the whole child.', ar: 'ذاك يغطي نطاق وزن أول فقط لا طفلاً كله بوزنه الكامل.' },
      { en: 'Correct — adding the three weight bands gives this daily maintenance total.', ar: 'صحيح — جمع نطاقات وزن ثلاثة يعطي مجموع صيانة يومية هذا للطفل.' },
      { en: 'That total would leave a child of this size dehydrated.', ar: 'مجموع ذاك يترك طفلاً حجماً هذا مجففاً دون سوائل صيانة كافية.' },
    ],
  },
  'q-L11-025-03': {
    vignette: { en: 'Maintenance fluid choice is reviewed to protect sodium levels safely.', ar: 'اختيار سائل صيانة يراجع حماية مستويات صوديوم بأمان عند طفل مريض.' },
    optionRationales: [
      { en: 'Hypotonic fluid can drop sodium dangerously in sick children receiving maintenance.', ar: 'سائل منخفض توتر قد يخفض صوديوماً بخطورة أطفالاً مرضى يتلقون صيانة.' },
      { en: 'Plain water intravenously is unsafe and worsens hyponatraemia risk greatly.', ar: 'ماء عادي وريدياً غير آمن ويسوء خطر نقص صوديوم كثيراً جداً.' },
      { en: 'Glucose solution alone becomes hypotonic once glucose is metabolised away.', ar: 'محلول غلوكوز وحده يصبح منخفض توتر عندما غلوكوز يستقلب بعيداً بالجسم.' },
      { en: 'Correct — isotonic fluid with glucose protects against hospital acquired hyponatraemia.', ar: 'صحيح — سائل متساوي توتر بغلوكوز يحمي نقص صوديوم مكتسباً بمستشفى أطفال.' },
    ],
  },
  'q-L11-025-04': {
    vignette: { en: 'An hourly pump rate is set from the child weight bands.', ar: 'معدل مضخة ساعي يضبط نطاقات وزن طفل مريض بجناح أطفال اليوم.' },
    optionRationales: [
      { en: 'Correct — combining the hourly weight bands gives this maintenance pump rate.', ar: 'صحيح — جمع نطاقات وزن ساعية يعطي معدل مضخة صيانة هذا للطفل.' },
      { en: 'That rate delivers far less than maintenance needs each day.', ar: 'معدل ذاك يوصل أقل بكثير احتياجات صيانة كل يوم عند طفل.' },
      { en: 'That rate roughly doubles need and risks fluid overload developing.', ar: 'معدل ذاك يضاعف تقريباً حاجة ويخاطر حمل سائل زائداً يتطور تدريجياً.' },
      { en: 'That rate under-delivers maintenance for a child of this weight.', ar: 'معدل ذاك يوصل ناقصاً صيانة طفل وزناً هذا بجناح أطفال مريض.' },
    ],
  },
  'q-L11-025-05': {
    vignette: { en: 'Severe dehydration deficit is estimated before replacement fluids are prescribed.', ar: 'عجز جفاف شديد يقدر قبل وصف سوائل تعويض لطفل مريض جداً.' },
    optionRationales: [
      { en: 'That replaces only a mild deficit, not severe dehydration losses.', ar: 'ذاك يعوض عجزاً بسيطاً فقط لا خسائر جفاف شديد عند طفل.' },
      { en: 'Correct — severe dehydration deficit replacement approximates this weight based amount.', ar: 'صحيح — تعويض عجز جفاف شديد يقارب كمية معتمدة وزناً هذه للطفل.' },
      { en: 'That tiny amount cannot correct severe dehydration in a child.', ar: 'كمية ضئيلة تلك لا تصحح جفافاً شديداً عند طفل مريض جداً.' },
      { en: 'That enormous amount would cause dangerous fluid overload and oedema.', ar: 'كمية ضخمة تلك تسبب حمل سائل زائداً خطيراً ووذمة عند طفل.' },
    ],
  },
  'q-L11-025-06': {
    vignette: { en: 'Potassium is added to fluids for a child with losses.', ar: 'بوتاسيوم يضاف سوائل طفل بخسائر مستمرة بجناح أطفال مزدحم اليوم صباحاً.' },
    optionRationales: [
      { en: 'A fast potassium bolus can stop the heart in children.', ar: 'دفعة بوتاسيوم سريعة قد توقف قلباً عند أطفال مرضى بخطورة قاتلة.' },
      { en: 'Undiluted potassium is extremely dangerous and never given that way.', ar: 'بوتاسيوم غير مخفف خطير جداً ولا يعطى أبداً طريقة تلك سريرياً.' },
      { en: 'Correct — potassium is never bolused and always runs through a pump.', ar: 'صحيح — بوتاسيوم لا يدفع أبداً ودائماً يسير عبر مضخة مضبوطة بأمان.' },
      { en: 'Potassium before urine output risks accumulation and cardiac toxicity developing.', ar: 'بوتاسيوم قبل إخراج بول يخاطر تراكماً وسمية قلبية تتطور عند طفل.' },
    ],
  },
  'q-L11-025-07': {
    vignette: { en: 'Urine output is charted hourly for a dehydrated child today.', ar: 'إخراج بول يسجل ساعياً لطفل مجفف اليوم بجناح أطفال عالي اعتماد.' },
    optionRationales: [
      { en: 'That output is oliguria signalling poor kidney perfusion needing escalation.', ar: 'إخراج ذاك قلة بول تشير تروية كلى ضعيفة تحتاج تصعيداً عاجلاً.' },
      { en: 'That output is polyuria, far above minimum acceptable kidney perfusion.', ar: 'إخراج ذاك كثرة بول أعلى بكثير تروية كلى مقبولة دنيا سريرياً.' },
      { en: 'That exceeds the minimum and may indicate excessive fluid administration.', ar: 'ذاك يتجاوز حداً أدنى وقد يشير إعطاء سائل مفرطاً عند طفل.' },
      { en: 'Correct — this hourly output shows kidneys are being adequately perfused.', ar: 'صحيح — إخراج ساعي هذا يظهر كليتين ترويان كفاية عند طفل مريض.' },
    ],
  },
  'q-L11-025-08': {
    vignette: { en: 'A child on fluids develops headache, confusion and then seizures.', ar: 'طفل على سوائل يطور صداعاً وتشوشاً ثم نوبات بقسم أطفال مزدحم.' },
    optionRationales: [
      { en: 'Correct — headache, confusion and seizures suggest cerebral oedema from hyponatraemia.', ar: 'صحيح — صداع وتشوش ونوبات تشير وذمة دماغية نقص صوديوم عند طفل.' },
      { en: 'Polyuria with thirst points toward diabetes insipidus or hyperglycaemia instead.', ar: 'كثرة بول بعطش تشير سكرياً كاذباً أو فرط غلوكوز بدلاً منه سريرياً.' },
      { en: 'Peaked T waves are the classic electrocardiogram sign of hyperkalaemia.', ar: 'موجات تي مدببة علامة تخطيط قلب كلاسيكية فرط بوتاسيوم عند مريض.' },
      { en: 'Doughy skin is associated with hypernatraemia in infants, not hyponatraemia.', ar: 'جلد عجيني مرتبط فرط صوديوم رضعاً لا نقص صوديوم عند أطفال.' },
    ],
  },
  'q-L11-025-09': {
    vignette: { en: 'An irritable infant has doughy skin and a shrill cry.', ar: 'رضيع سريع انفعال عنده جلد عجيني وبكاء حاد عالي نبرة اليوم.' },
    optionRationales: [
      { en: 'Floppiness alone is not the characteristic hypernatraemia picture in infants.', ar: 'رخاوة وحدها ليست صورة فرط صوديوم مميزة عند رضع صغار مرضى.' },
      { en: 'Correct — high pitched cry with doughy skin suggests hypernatraemia in infants.', ar: 'صحيح — بكاء عالي نبرة بجلد عجيني يشير فرط صوديوم رضعاً صغاراً.' },
      { en: 'Slow heart rate is not a defining sign of hypernatraemia.', ar: 'معدل قلب بطيء ليس علامة معرفة فرط صوديوم عند رضيع مريض.' },
      { en: 'Weight loss alone is nonspecific and misses the irritability signs.', ar: 'فقد وزن وحده غير محدد ويفوت علامات انفعال عند رضيع مريض.' },
    ],
  },
  'q-L11-025-10': {
    vignette: { en: 'Oral rehydration has failed and the child is now lethargic.', ar: 'إماهة فموية فشلت وطفل الآن خامل بجناح أطفال مزدحم جداً اليوم.' },
    optionRationales: [
      { en: 'Persisting orally despite lethargy risks worsening dehydration and aspiration harm.', ar: 'استمرار فموياً رغم خمول يخاطر جفافاً أسوأ وأذى استنشاق عند طفل.' },
      { en: 'Rapid hypotonic fluid risks hyponatraemia and cerebral oedema in children.', ar: 'سائل منخفض توتر سريع يخاطر نقص صوديوم ووذمة دماغية عند أطفال.' },
      { en: 'Correct — intravenous isotonic fluid with close monitoring treats failed oral rehydration.', ar: 'صحيح — سائل وريدي متساوي توتر بمراقبة قريبة يعالج إماهة فموية فاشلة.' },
      { en: 'Withholding fluids deepens dehydration in a lethargic sick child dangerously.', ar: 'حجب سوائل يعمق جفافاً طفلاً خاملاً مريضاً بخطورة كبيرة على صحته.' },
    ],
  },
  'q-L11-025-11': {
    vignette: { en: 'Rapid weight gain with fast breathing follows intravenous fluids overnight.', ar: 'زيادة وزن سريعة بتنفس سريع تتبع سوائل وريدية ليلاً عند طفل.' },
    optionRationales: [
      { en: 'Increasing rate worsens overload and breathing difficulty in this child.', ar: 'زيادة معدل تسوء حملاً زائداً وصعوبة تنفس عند طفل هذا المريض.' },
      { en: 'A bolus adds more fluid to an already overloaded circulation.', ar: 'دفعة تضيف سائلاً أكثر دورة دموية محملة زائداً أصلاً عند طفل.' },
      { en: 'Ignoring weight gain misses the clearest sign of fluid overload.', ar: 'تجاهل زيادة وزن يفوت أوضح علامة حمل سائل زائد عند طفل.' },
      { en: 'Correct — weight gain with tachypnoea suggests fluid overload needing escalation.', ar: 'صحيح — زيادة وزن بتسرع تنفس تشير حمل سائل زائداً يحتاج تصعيداً.' },
    ],
  },
  'q-L11-025-12': {
    vignette: { en: 'The ward reviews habits that keep fluid balance safe daily.', ar: 'جناح يراجع عادات تبقي توازن سائل آمناً يومياً عند أطفال مرضى.' },
    optionRationales: [
      { en: 'Correct — daily weights and reviewed balance charts protect fluid management safety.', ar: 'صحيح — أوزان يومية ومخططات توازن مراجعة تحمي سلامة تدبير سائل أطفال.' },
      { en: 'Estimating by eye misses losses that matter greatly in children.', ar: 'تقدير بعين يفوت خسائر تهم كثيراً عند أطفال صغار مرضى بالمستشفى.' },
      { en: 'Unreviewed daily changes create electrolyte swings and prescribing errors repeatedly.', ar: 'تغييرات يومية دون مراجعة تخلق تأرجحات شوارد وأخطاء وصف مراراً عند أطفال.' },
      { en: 'Adult rates ignore weight based paediatric calculations and risk overload.', ar: 'معدلات بالغين تتجاهل حسابات أطفال معتمدة وزناً وتخاطر حملاً زائداً خطيراً.' },
    ],
  },
  // quiz-NV-L11-026 — Nutritional Needs and Feeding Difficulties in Childhood — Practice Questions
  'q-L11-026-01': {
    vignette: { en: 'New parents ask how long to breast feed exclusively for.', ar: 'والدان جدد يسألان مدة رضاعة طبيعية حصرية لرضيعهما الصغير بالبيت بأمان.' },
    optionRationales: [
      { en: 'Stopping exclusive feeding that early misses months of recommended benefit.', ar: 'إيقاف رضاعة حصرية مبكراً هكذا يفوت أشهر فائدة موصى بها للرضيع.' },
      { en: 'Exclusive milk that long delays solids and iron rich foods.', ar: 'حليب حصري طويلاً هكذا يؤخر أطعمة صلبة وغنية حديداً عند رضيع.' },
      { en: 'Correct — exclusive breast feeding is recommended until about six months old.', ar: 'صحيح — رضاعة طبيعية حصرية موصى بها حتى نحو ستة أشهر عمراً.' },
      { en: 'Two years exclusive would cause serious nutrient deficiencies in infancy.', ar: 'سنتان حصرياً تسببان نقص مغذيات خطيراً رضاعة مبكرة عند طفل صغير.' },
    ],
  },
  'q-L11-026-02': {
    vignette: { en: 'A grandparent suggests honey on a dummy for a baby.', ar: 'جد يقترح عسلاً مصاصة لرضيع صغير يبكي بالبيت مساءً أمام والدين.' },
    optionRationales: [
      { en: 'Allergy is not the main danger of honey in infancy.', ar: 'حساسية ليست خطراً رئيساً عسلاً رضاعة مبكرة عند طفل صغير السن.' },
      { en: 'Teeth matter later; a more serious infant risk drives avoidance.', ar: 'أسنان تهم لاحقاً وخطر رضيع أخطر يدفع تجنباً عسلاً مبكراً جداً.' },
      { en: 'Obesity does not explain the strict first year honey rule.', ar: 'سمنة لا تفسر قاعدة عسل سنة أولى صارمة عند رضع صغار.' },
      { en: 'Correct — honey can carry botulinum spores causing infant botulism dangerously.', ar: 'صحيح — عسل قد يحمل أبواغ بوتولينوم مسببة تسمماً رضيعاً بخطورة كبيرة.' },
    ],
  },
  'q-L11-026-03': {
    vignette: { en: 'Parents consider switching a young baby to whole cow milk.', ar: 'والدان يعتبران تبديل رضيع صغير حليب بقر كاملاً بالبيت توفيراً للكلفة.' },
    optionRationales: [
      { en: 'Correct — high protein and sodium with low iron make it unsuitable.', ar: 'صحيح — بروتين وصوديوم مرتفعان بحديد منخفض يجعلانها غير مناسبة رضيعاً صغيراً.' },
      { en: 'Protein content is actually excessive for young infant kidneys immature.', ar: 'محتوى بروتين فعلياً مفرط كليتي رضيع صغير غير ناضجتين بعد تماماً.' },
      { en: 'Calcium is present; iron deficiency is the nutritional problem here.', ar: 'كالسيوم حاضر ونقص حديد مشكلة تغذية هنا عند رضيع صغير السن.' },
      { en: 'Iron is low, risking anaemia if cow milk dominates diet.', ar: 'حديد منخفض يخاطر فقر دم إن حليب بقر هيمن حمية رضيع.' },
    ],
  },
  'q-L11-026-04': {
    vignette: { en: 'A baby watches family meals and reaches for food eagerly.', ar: 'رضيع يراقب وجبات عائلة ويمد طعاماً بشغف على مائدة بيت يومياً.' },
    optionRationales: [
      { en: 'That age is too early for safe complementary feeding developmentally.', ar: 'عمر ذاك مبكر جداً تغذية تكميلية آمنة تطورياً عند رضيع صغير.' },
      { en: 'Correct — readiness signs around six months signal starting complementary foods safely.', ar: 'صحيح — علامات جاهزية نحو ستة أشهر تشير بدء أطعمة تكميلية بأمان.' },
      { en: 'Babies manage soft foods with gums long before all teeth.', ar: 'رضع يدبرون أطعمة لينة بلثة قبل كل أسنان بوقت طويل عادة.' },
      { en: 'Milk refusal alone may signal illness, not readiness for solids.', ar: 'رفض حليب وحده قد يشير مرضاً لا جاهزية أطعمة صلبة رضيعاً.' },
    ],
  },
  'q-L11-026-05': {
    vignette: { en: 'First weaning foods are chosen for a six month old.', ar: 'أطعمة فطام أولى تختار لرضيع ستة أشهر بعيادة صحة طفل محلية.' },
    optionRationales: [
      { en: 'Sugar adds calories without nutrients and harms emerging teeth early.', ar: 'سكر يضيف سعرات دون مغذيات ويؤذي أسناناً ناشئة مبكراً عند رضيع.' },
      { en: 'Salt burdens immature kidneys and should be avoided in weaning.', ar: 'ملح يرهق كليتين غير ناضجتين ويجب تجنبه فطاماً عند رضيع صغير.' },
      { en: 'Correct — iron stores fall around six months, so iron rich foods matter.', ar: 'صحيح — مخازن حديد تنخفض نحو ستة أشهر لذا أطعمة غنية حديداً تهم.' },
      { en: 'Fibre alone fills small stomachs without enough energy or iron.', ar: 'ألياف وحدها تملأ معدات صغيرة دون طاقة أو حديد كافيين رضيعاً.' },
    ],
  },
  'q-L11-026-06': {
    vignette: { en: 'A toddler snack plate is checked for choking hazards carefully.', ar: 'طبق وجبة خفيفة طفل صغير يفحص مخاطر اختناق بعناية قبل تقديمه.' },
    optionRationales: [
      { en: 'Mashed banana is soft and safe for a toddler snack.', ar: 'موز مهروس لين وآمن وجبة خفيفة طفلاً صغيراً بالبيت عادة يومياً.' },
      { en: 'Scrambled egg texture is soft and not a choking hazard.', ar: 'قوام بيض مخفوق لين وليس خطر اختناق عند طفل صغير يأكل.' },
      { en: 'Yoghurt is smooth and easily swallowed by toddlers at meals.', ar: 'لبن ناعم ويسهل بلعه أطفالاً صغاراً وجبات يومية بالبيت بأمان تام.' },
      { en: 'Correct — whole grapes are round, firm and can block airways.', ar: 'صحيح — عنب كامل مستدير وصلب وقد يسد مجاري هواء طفل صغير.' },
    ],
  },
  'q-L11-026-07': {
    vignette: { en: 'A preschooler rejects every new food placed on the plate.', ar: 'طفل ما قبل مدرسة يرفض كل طعام جديد يوضع طبقه بالبيت.' },
    optionRationales: [
      { en: 'Correct — repeated neutral exposure without pressure gradually reduces food neophobia.', ar: 'صحيح — تعرض محايد متكرر دون ضغط يقلل تدريجياً رهاب طعام جديد.' },
      { en: 'Forcing food increases anxiety and entrenches refusal at mealtimes daily.', ar: 'إجبار طعام يزيد قلقاً ويرسخ رفضاً أوقات وجبات يومياً عند طفل.' },
      { en: 'Separate meals remove modelling and normal family eating together benefits.', ar: 'وجبات منفصلة تزيل نمذجة وفوائد أكل عائلة طبيعي معاً كل يوم.' },
      { en: 'Sweet rewards teach that healthy food needs bribery to eat.', ar: 'مكافآت حلوة تعلم طعاماً صحياً يحتاج رشوة أكله عند طفل صغير.' },
    ],
  },
  'q-L11-026-08': {
    vignette: { en: 'Feeding history is taken for a baby with recurrent chestiness.', ar: 'تاريخ رضاعة يؤخذ لرضيع بصدر متكرر التهاباً بعيادة أطفال محلية اليوم.' },
    optionRationales: [
      { en: 'Sleeping after feeds is normal contentment in a young baby.', ar: 'نوم بعد رضاعة رضا طبيعي عند رضيع صغير شبعان بالبيت عادة.' },
      { en: 'Correct — coughing and cyanosis during feeds suggest aspiration into airways.', ar: 'صحيح — سعال وزرقة أثناء رضاعة يشيران استنشاقاً مجاري هواء عند رضيع.' },
      { en: 'One slow feed is nonspecific and common in young infants.', ar: 'رضعة بطيئة واحدة غير محددة وشائعة عند رضع صغار جداً عادة.' },
      { en: 'Small possets are normal and do not indicate aspiration alone.', ar: 'قيء صغير طبيعي ولا يشير استنشاقاً وحده عند رضيع صغير سليم.' },
    ],
  },
  'q-L11-026-09': {
    vignette: { en: 'Dental advice is given at a toddler health review appointment.', ar: 'نصيحة أسنان تعطى موعد مراجعة صحة طفل صغير بعيادة محلية اليوم.' },
    optionRationales: [
      { en: 'Bedtime bottles bathe teeth in sugar through the night hours.', ar: 'زجاجات وقت نوم تغمر أسناناً سكراً عبر ساعات ليل عند طفل.' },
      { en: 'Juice in a bottle prolongs sugar and acid contact teeth.', ar: 'عصير زجاجة يطيل تماس سكر وحمض أسناناً عند طفل صغير يومياً.' },
      { en: 'Correct — twice daily fluoride brushing strengthens enamel and prevents caries.', ar: 'صحيح — تفريش فلورايد مرتين يومياً يقوي مينا ويمنع تسوساً عند طفل.' },
      { en: 'Skipping dental review misses early decay and preventive advice opportunities.', ar: 'تفويت مراجعة أسنان يفوت تسوساً مبكراً وفرص نصيحة وقائية عند طفل.' },
    ],
  },
  'q-L11-026-10': {
    vignette: { en: 'Feeds take very long with coughing and no weight gain.', ar: 'رضاعة تأخذ طويلاً جداً بسعال ودون زيادة وزن عند رضيع صغير.' },
    optionRationales: [
      { en: 'More milk worsens aspiration risk if swallowing is unsafe already.', ar: 'حليب أكثر يسوء خطر استنشاق إن بلعاً غير آمن أصلاً رضيعاً.' },
      { en: 'Changing brand does not assess swallowing safety or growth failure.', ar: 'تبديل علامة لا يقيم سلامة بلع أو فشل نمو عند رضيع.' },
      { en: 'Reassurance alone delays help for possible aspiration and undernutrition together.', ar: 'طمأنة وحدها تؤخر مساعدة استنشاقاً محتملاً ونقص تغذية معاً عند رضيع.' },
      { en: 'Correct — feeding and swallowing assessment with referral is the priority.', ar: 'صحيح — تقييم رضاعة وبلع بإحالة أولوية عند رضيع يكافح أكلاً يومياً.' },
    ],
  },
  'q-L11-026-11': {
    vignette: { en: 'A breast feeding mother asks about vitamin D supplementation today.', ar: 'أم ترضع طبيعياً تسأل مكمل فيتامين د اليوم بعيادة صحة طفل.' },
    optionRationales: [
      { en: 'Correct — supplementation from soon after birth follows national guidance for infants.', ar: 'صحيح — مكمل منذ بعد ولادة بقليل يتبع إرشاداً وطنياً لرضع صغار.' },
      { en: 'Breast milk alone rarely provides enough vitamin D for infants.', ar: 'حليب أم وحده نادراً يوفر فيتامين د كافياً لرضع صغار نامين.' },
      { en: 'Waiting years misses the period of rapid bone growth need.', ar: 'انتظار سنوات يفوت فترة حاجة نمو عظم سريع عند رضيع صغير.' },
      { en: 'Sunlight alone is unreliable and unsafe advice for young infants.', ar: 'شمس وحدها غير موثوقة ونصيحة غير آمنة لرضع صغار جداً عادة.' },
    ],
  },
  'q-L11-026-12': {
    vignette: { en: 'A family seeks help for a child with rising weight.', ar: 'عائلة تطلب مساعدة طفلاً بوزن متصاعد بعيادة صحة مجتمع محلية اليوم.' },
    optionRationales: [
      { en: 'Singling out the child with strict dieting risks disordered eating.', ar: 'إفراد طفل بحمية صارمة يخاطر أكلاً مضطرباً عنده لاحقاً بمراهقة صعبة.' },
      { en: 'Correct — family level changes to drinks, activity, screens and sleep work.', ar: 'صحيح — تغييرات مستوى عائلة مشروبات ونشاطاً وشاشات ونوماً تعمل بفعالية كبيرة.' },
      { en: 'Weight loss pills are inappropriate treatment for childhood obesity management.', ar: 'حبوب فقد وزن علاج غير مناسب تدبير سمنة طفولة عند أطفال.' },
      { en: 'Skipping breakfast worsens hunger and snacking later in the day.', ar: 'تفويت فطور يسوء جوعاً ووجبات خفيفة لاحقاً يوماً عند طفل سمين.' },
    ],
  },
  // quiz-NV-L11-027 — Failure to Thrive: Assessment and Nursing Care — Practice Questions
  'q-L11-027-01': {
    vignette: { en: 'Growth concern is raised at a routine child health review.', ar: 'قلق نمو يثار مراجعة صحة طفل روتينية بعيادة مجتمع محلية اليوم صباحاً.' },
    optionRationales: [
      { en: 'One measurement cannot show whether growth is faltering over time.', ar: 'قياس واحد لا يظهر هل نمو يتعثر عبر وقت عند طفل.' },
      { en: 'Impression alone misses trends that plotted measurements reveal clearly together.', ar: 'انطباع وحده يفوت اتجاهات قياسات مرسومة تكشفها بوضوح معاً عند طفل.' },
      { en: 'Blood tests do not define growth trajectory in a child.', ar: 'فحوص دم لا تعرف مسار نمو عند طفل صغير يراجع عيادة.' },
      { en: 'Correct — serial plotted measurements show the growth trend over time.', ar: 'صحيح — قياسات متسلسلة مرسومة تظهر اتجاه نمو عبر وقت عند طفل.' },
    ],
  },
  'q-L11-027-02': {
    vignette: { en: 'Causes of faltering growth are considered for a toddler today.', ar: 'أسباب نمو متعثر تعتبر لطفل صغير اليوم بعيادة أطفال عامة مزدحمة.' },
    optionRationales: [
      { en: 'Correct — inadequate intake is by far the commonest cause overall.', ar: 'صحيح — مدخول غير كافٍ أشيع سبب بكثير عموماً نمواً متعثراً أطفالاً.' },
      { en: 'Brain tumours are a rare cause of poor childhood growth.', ar: 'أورام دماغ سبب نادر نمو طفولة ضعيف عند أطفال صغار مرضى.' },
      { en: 'Diabetes can affect growth but is not the commonest cause.', ar: 'سكري قد يؤثر نمواً لكن ليس أشيع سبب عند أطفال صغار.' },
      { en: 'Genetic syndromes explain only a small minority of faltering growth.', ar: 'متلازمات وراثية تفسر أقلية صغيرة فقط نمواً متعثراً عند أطفال صغار.' },
    ],
  },
  'q-L11-027-03': {
    vignette: { en: 'A plotted weight sits below the chart lines at review.', ar: 'وزن مرسوم يجلس تحت خطوط مخطط مراجعةً عند طفل صغير نامٍ.' },
    optionRationales: [
      { en: 'The middle line is average, not a threshold for concern.', ar: 'خط أوسط متوسط لا عتبة قلق نمو عند طفل صغير سليم.' },
      { en: 'Correct — weight below the lowest centile line needs assessment promptly.', ar: 'صحيح — وزن تحت أدنى خط مئوي يحتاج تقييماً بسرعة عند طفل.' },
      { en: 'That high line indicates large size, not faltering growth concern.', ar: 'خط عالٍ ذاك يشير حجماً كبيراً لا قلق نمو متعثر طفلاً.' },
      { en: 'That line is near the top of normal growth range.', ar: 'خط ذاك قرب قمة نطاق نمو طبيعي عند طفل صغير نامٍ.' },
    ],
  },
  'q-L11-027-04': {
    vignette: { en: 'A detailed feeding history is taken from worried parents today.', ar: 'تاريخ رضاعة مفصل يؤخذ والدين قلقين اليوم بعيادة أطفال عامة مزدحمة.' },
    optionRationales: [
      { en: 'Cup colour tells nothing about energy intake or preparation errors.', ar: 'لون كوب لا يقول شيئاً مدخول طاقة أو أخطاء تحضير رضاعة.' },
      { en: 'Parental height informs expected size, not actual daily intake adequacy.', ar: 'طول والدين يعلم حجماً متوقعاً لا كفاية مدخول يومي فعلي طفلاً.' },
      { en: 'Correct — preparation method and daily intake reveal errors and insufficiency.', ar: 'صحيح — طريقة تحضير ومدخول يومي يكشفان أخطاء ونقصاً عند طفل نامٍ.' },
      { en: 'Shoe size has no bearing on feeding adequacy or growth.', ar: 'مقاس حذاء لا علاقة له كفاية رضاعة أو نمو عند طفل.' },
    ],
  },
  'q-L11-027-05': {
    vignette: { en: 'Organic and non-organic causes are separated during assessment discussion today.', ar: 'أسباب عضوية وغير عضوية تفصل أثناء مناقشة تقييم اليوم عند طفل.' },
    optionRationales: [
      { en: 'Picky eating is behavioural intake restriction, not an organic disease.', ar: 'أكل انتقائي تقييد مدخول سلوكي لا مرض عضوي عند طفل صغير.' },
      { en: 'Late solids reflect feeding practice rather than organ pathology itself.', ar: 'أطعمة صلبة متأخرة تعكس ممارسة رضاعة بدل مرض عضو نفسه طفلاً.' },
      { en: 'Teething discomfort is transient and not an organic growth disease.', ar: 'انزعاج تسنين عابر وليس مرض نمو عضوياً عند رضيع صغير نامٍ.' },
      { en: 'Correct — coeliac disease causes malabsorption and faltering growth in children.', ar: 'صحيح — مرض بطني يسبب سوء امتصاص ونمواً متعثراً عند أطفال صغار.' },
    ],
  },
  'q-L11-027-06': {
    vignette: { en: 'Management starts for a toddler with faltering growth at clinic.', ar: 'تدبير يبدأ لطفل صغير بنمو متعثر عيادةً أطفال عامة اليوم صباحاً.' },
    optionRationales: [
      { en: 'Correct — increasing energy density with dietitian support addresses inadequate intake first.', ar: 'صحيح — زيادة كثافة طاقة بدعم اختصاصي حمية تعالج مدخولاً غير كافٍ أولاً.' },
      { en: 'Growth hormone is not first step without proven hormone deficiency.', ar: 'هرمون نمو ليس خطوة أولى دون نقص هرمون مثبت عند طفل.' },
      { en: 'Restricting fat removes energy a faltering child desperately needs daily.', ar: 'تقييد دهن يزيل طاقة يحتاجها طفل متعثر بشدة يومياً نمواً وتعافياً سليماً.' },
      { en: 'Full investigation admission is reserved for red flags or non-response.', ar: 'قبول تحقيق كامل محفوظ علامات خطر أو عدم استجابة عند طفل.' },
    ],
  },
  'q-L11-027-07': {
    vignette: { en: 'Safeguarding is considered alongside growth assessment for a young child.', ar: 'حماية تعتبر بجانب تقييم نمو لطفل صغير يراجع عيادة أطفال اليوم.' },
    optionRationales: [
      { en: 'Single vomiting episodes are common childhood illness, not neglect evidence.', ar: 'نوبات قيء وحيدة مرض طفولة شائع لا دليل إهمال عند طفل.' },
      { en: 'Correct — changing history with missed appointments raises possible neglect concern.', ar: 'صحيح — تاريخ متغير بمواعيد فائتة يثير قلق إهمال محتمل عند طفل.' },
      { en: 'Disliking vegetables is normal toddler behaviour, not a safeguarding flag.', ar: 'كره خضار سلوك طفل صغير طبيعي لا علامة حماية خطيرة أبداً.' },
      { en: 'Busy parents are universal and not themselves a safeguarding concern.', ar: 'والدان مشغولان عالميان وليسا أنفسهما قلق حماية عند طفل صغير نامٍ.' },
    ],
  },
  'q-L11-027-08': {
    vignette: { en: 'Catch up growth targets are explained to parents starting treatment.', ar: 'أهداف نمو تعويضي تشرح والدين يبدآن علاج طفلهما بنمو متعثر اليوم.' },
    optionRationales: [
      { en: 'No gain means treatment is failing and needs urgent review.', ar: 'لا زيادة تعني علاجاً يفشل ويحتاج مراجعة عاجلة عند طفل متعثر.' },
      { en: 'Tenfold gain is unrealistic and would signal fluid retention instead.', ar: 'زيادة عشرة أضعاف غير واقعية وتشير احتباس سائل بدلاً منه سريرياً.' },
      { en: 'Correct — catch up growth initially targets about twice the normal rate.', ar: 'صحيح — نمو تعويضي أولياً يستهدف نحو ضعف معدل طبيعي عند طفل.' },
      { en: 'Continued weight loss demands escalation, not acceptance as expected progress.', ar: 'فقد وزن مستمر يطالب تصعيداً لا قبولاً تقدماً متوقعاً عند طفل متعثر.' },
    ],
  },
  'q-L11-027-09': {
    vignette: { en: 'Dietary advice is checked for a baby with faltering growth.', ar: 'نصيحة حمية تفحص لرضيع بنمو متعثر بعيادة أطفال عامة اليوم صباحاً.' },
    optionRationales: [
      { en: 'Fortifying feeds as advised adds needed energy for catch up.', ar: 'تدعيم رضاعة كما نصح يضيف طاقة مطلوبة تعويضاً نمواً عند رضيع.' },
      { en: 'Small frequent energy dense meals suit small stomachs needing calories.', ar: 'وجبات صغيرة متكررة كثيفة طاقة تناسب معدات صغيرة تحتاج سعرات كثيرة.' },
      { en: 'Treating reflux reduces losses and feeding aversion in faltering infants.', ar: 'علاج ارتجاع يقلل خسائر ونفور رضاعة عند رضع متعثرين نمواً بشدة.' },
      { en: 'Correct — low fat diets deprive infants of energy and brain building fats.', ar: 'صحيح — حميات منخفضة دهن تحرم رضعاً طاقة ودهوناً بانية دماغاً نامياً.' },
    ],
  },
  'q-L11-027-10': {
    vignette: { en: 'Weight centile is low while length remains around the middle.', ar: 'مئوي وزن منخفض بينما طول يبقى حول أوسط عند رضيع صغير.' },
    optionRationales: [
      { en: 'Correct — preserved length with low weight suggests recent inadequate intake.', ar: 'صحيح — طول محفوظ بوزن منخفض يشير مدخولاً غير كافٍ حديثاً رضيعاً.' },
      { en: 'Constitutional short stature lowers length more than weight in children.', ar: 'قصر قامة دستوري يخفض طولاً أكثر وزناً عند أطفال صغار نامين.' },
      { en: 'Genetic syndromes usually affect length and development patterns together noticeably.', ar: 'متلازمات وراثية عادة تؤثر طولاً وأنماط تطور معاً بوضوح عند رضيع.' },
      { en: 'A wide weight length gap is not normal growth pattern.', ar: 'فجوة وزن طول واسعة ليست نمط نمو طبيعياً عند رضيع صغير.' },
    ],
  },
  'q-L11-027-11': {
    vignette: { en: 'Poverty leads a family to dilute formula to make it last.', ar: 'فقر يقود عائلة تخفيف تركيبة حليب جعلها تدوم أطول لرضيعها الصغير.' },
    optionRationales: [
      { en: 'Adding water worsens undernutrition and risks electrolyte disturbance in infants.', ar: 'إضافة ماء تسوء نقص تغذية وتخاطر اضطراب شوارد عند رضع صغار.' },
      { en: 'Correct — practical support and social services address poverty driven dilution.', ar: 'صحيح — دعم عملي وخدمات اجتماعية تعالج تخفيفاً مدفوعاً فقراً عند عائلة.' },
      { en: 'Police reporting punishes poverty rather than feeding the baby safely.', ar: 'إبلاغ شرطة يعاقب فقراً بدل رضاعة رضيع بأمان وكفاية غذائية يومية.' },
      { en: 'Stopping feeds starves the baby and solves nothing for family.', ar: 'إيقاف رضاعة يجوع رضيعاً ولا يحل شيئاً عائلة فقيرة تكافح يومياً.' },
    ],
  },
  'q-L11-027-12': {
    vignette: { en: 'Follow up is arranged after starting nutritional treatment at clinic.', ar: 'متابعة ترتب بعد بدء علاج تغذية عيادةً لطفل بنمو متعثر اليوم.' },
    optionRationales: [
      { en: 'Yearly weighing misses non-response until harm is long established already.', ar: 'وزن سنوي يفوت عدم استجابة حتى أذى يثبت طويلاً أصلاً طفلاً.' },
      { en: 'No monitoring abandons a child whose growth already faltered badly.', ar: 'لا مراقبة تهجر طفلاً نموه تعثر بشدة أصلاً بعيادة أطفال عامة.' },
      { en: 'Correct — weekly weight and intake review detect early treatment response.', ar: 'صحيح — وزن أسبوعي ومراجعة مدخول يكشفان استجابة علاج مبكرة عند طفل.' },
      { en: 'Height alone changes slowly and misses acute weight response trends.', ar: 'طول وحده يتغير ببطء ويفوت اتجاهات استجابة وزن حادة عند طفل.' },
    ],
  },
  // quiz-NV-L11-028 — Chronic Illness in Childhood: Supporting the Child and Family — Practice Questions
  'q-L11-028-01': {
    vignette: { en: 'A child with chronic illness misses much school and play.', ar: 'طفل بمرض مزمن يفوت مدرسة ولعباً كثيراً بسبب علاج متكرر بالمستشفى.' },
    optionRationales: [
      { en: 'Correct — interrupted play, school and friendships threaten normal childhood development most.', ar: 'صحيح — لعب ومدرسة وصداقات منقطعة تهدد تطور طفولة طبيعياً أكثر شيء.' },
      { en: 'Chronic illness more often slows growth than accelerates it overall.', ar: 'مرض مزمن غالباً يبطئ نمواً أكثر تسريعه عموماً عند أطفال مرضى.' },
      { en: 'Puberty timing varies; it is not the main developmental risk.', ar: 'توقيت بلوغ يتغير وليس خطراً تطورياً رئيساً عند طفل مريض مزمن.' },
      { en: 'Developmental risks are real and need active protection during illness.', ar: 'مخاطر تطورية حقيقية وتحتاج حماية نشيطة أثناء مرض طفل مزمن طويل.' },
    ],
  },
  'q-L11-028-02': {
    vignette: { en: 'Medicines are often missed in a busy family managing illness.', ar: 'أدوية تفوت غالباً عائلة مشغولة تدبر مرض طفل مزمن بالبيت يومياً.' },
    optionRationales: [
      { en: 'Willpower framing blames families instead of removing practical barriers together.', ar: 'تأطير إرادة يلوم عائلات بدل إزالة عوائق عملية معاً عند طفل.' },
      { en: 'Correct — adherence is family behaviour shaped by barriers and routines.', ar: 'صحيح — التزام سلوك عائلة تشكله عوائق وروتين يومي ببيت طفل مريض.' },
      { en: 'Intelligence does not determine whether complex regimens get followed daily.', ar: 'ذكاء لا يحدد هل أنظمة معقدة تتبع يومياً عند عائلة طفل.' },
      { en: 'Adherence changes when support, simplification and routines improve for families.', ar: 'التزام يتغير عندما دعم وتبسيط وروتين يتحسن عائلات أطفال مرضى مزمناً.' },
    ],
  },
  'q-L11-028-03': {
    vignette: { en: 'A teenager resents parents speaking for them at every appointment.', ar: 'مراهق يستاء والدين يتحدثان عنه كل موعد عيادة مرض مزمن طويل.' },
    optionRationales: [
      { en: 'Excluding the teenager undermines autonomy and future self management skills.', ar: 'استبعاد مراهق يقوض استقلالاً ومهارات تدبير ذاتي مستقبلية عنده بمرض مزمن.' },
      { en: 'Stopping treatment endangers health and is never a support strategy.', ar: 'إيقاف علاج يعرض صحة خطراً وليس أبداً استراتيجية دعم لمراهق مريض.' },
      { en: 'Correct — negotiating directly with the young person respects developing autonomy.', ar: 'صحيح — تفاوض مباشرة شاباً يحترم استقلالاً نامياً عنده بمرض مزمن طويل.' },
      { en: 'Silence about illness breeds fear and poor understanding in adolescents.', ar: 'صمت مرض يولد خوفاً وفهماً ضعيفاً عند مراهقين مرضى مزمناً بالمجتمع.' },
    ],
  },
  'q-L11-028-04': {
    vignette: { en: 'A sibling feels invisible while attention centres on illness care.', ar: 'شقيق يشعر اختفاءً بينما انتباه يتركز رعاية مرض أخيه المزمن يومياً.' },
    optionRationales: [
      { en: 'Siblings are affected even when they seem quiet about it.', ar: 'أشقاء يتأثرون حتى عندما يبدون هادئين حوله ببيت عائلة مريضة مزمناً.' },
      { en: 'Better health is not a recognised sibling outcome of illness.', ar: 'صحة أفضل ليست نتيجة شقيق معروفة مرضاً مزمناً عند طفل آخر.' },
      { en: 'Attention usually shifts toward the ill child, not siblings.', ar: 'انتباه عادة يتحول طفلاً مريضاً لا أشقاء أصحاء ببيت عائلة متعبة.' },
      { en: 'Correct — reduced attention with anxiety or guilt commonly affects siblings.', ar: 'صحيح — انتباه مخفض بقلق أو ذنب عادة يؤثر أشقاء طفل مريض.' },
    ],
  },
  'q-L11-028-05': {
    vignette: { en: 'Long admissions threaten schooling and friendships for a chronically ill child.', ar: 'قبولات طويلة تهدد تعليماً وصداقات لطفل مريض مزمناً بالمستشفى مراراً وتكراراً.' },
    optionRationales: [
      { en: 'Correct — keeping school work, play and routines protects normal development.', ar: 'صحيح — إبقاء عمل مدرسة ولعب وروتين يحمي تطوراً طبيعياً طفلاً مريضاً.' },
      { en: 'Cancelling play removes a core developmental and coping activity daily.', ar: 'إلغاء لعب يزيل نشاطاً تطورياً وتكيفياً أساسياً يومياً عند طفل مريض.' },
      { en: 'Stopping school work widens educational gaps during chronic illness admissions.', ar: 'إيقاف عمل مدرسة يوسع فجوات تعليمية أثناء قبولات مرض مزمن متكررة.' },
      { en: 'Isolation harms mood, friendships and development in hospitalised children greatly.', ar: 'عزلة تؤذي مزاجاً وصداقات وتطوراً عند أطفال مقبولين مستشفى كثيراً جداً.' },
    ],
  },
  'q-L11-028-06': {
    vignette: { en: 'Transfer to adult services is discussed years before it happens.', ar: 'نقل خدمات بالغين يناقش سنوات قبل حدوثه لشاب مريض مزمناً بالمجتمع.' },
    optionRationales: [
      { en: 'Sudden transfer at adulthood risks disengagement and lost follow up.', ar: 'نقل مفاجئ بلوغاً يخاطر انفصالاً ومتابعة مفقودة عند شاب مريض مزمن.' },
      { en: 'Correct — early adolescence stepwise self management prepares successful transition gradually.', ar: 'صحيح — مراهقة مبكرة تدبيراً ذاتياً متدرجاً تجهز انتقالاً ناجحاً تدريجياً شاباً مريضاً.' },
      { en: 'Infancy is far too early for transition planning discussions meaningfully.', ar: 'رضاعة مبكرة جداً مناقشات تخطيط انتقال بمعنى عند طفل صغير جداً.' },
      { en: 'Waiting for requests leaves many young people unprepared for transfer.', ar: 'انتظار طلبات يترك شباباً كثيرين غير مستعدين نقلاً خدمات بالغين لاحقاً.' },
    ],
  },
  'q-L11-028-07': {
    vignette: { en: 'Parents fear palliative care means giving up on their child.', ar: 'والدان يخافان رعاية تلطيفية تعني استسلاماً طفلهما المريض مزمناً بالمستشفى اليوم.' },
    optionRationales: [
      { en: 'Palliative care complements treatment; it does not stop everything else.', ar: 'رعاية تلطيفية تكمل علاجاً ولا توقف كل شيء آخر عند طفل.' },
      { en: 'It can begin early in illness, not only final days.', ar: 'يمكن بدؤها مبكراً مرضاً لا فقط أياماً أخيرة عند طفل مريض.' },
      { en: 'Correct — palliative care can run alongside curative treatment improving quality.', ar: 'صحيح — رعاية تلطيفية يمكن سيرها بجانب علاج شافٍ محسنة جودة حياة.' },
      { en: 'Symptom control is central to palliative care for children always.', ar: 'ضبط أعراض مركزي رعاية تلطيفية أطفالاً دائماً بمرض مزمن خطير طويل.' },
    ],
  },
  'q-L11-028-08': {
    vignette: { en: 'School, hospital and community teams need one coordinating contact person.', ar: 'فرق مدرسة ومستشفى ومجتمع تحتاج شخص اتصال منسقاً واحداً لطفل مريض.' },
    optionRationales: [
      { en: 'Pharmacists advise medicines but do not coordinate whole care packages.', ar: 'صيادلة ينصحون أدوية لكن لا ينسقون حزم رعاية كاملة طفلاً مريضاً.' },
      { en: 'Radiographers produce imaging, not school liaison or care coordination roles.', ar: 'مصورو أشعة ينتجون تصويراً لا اتصال مدرسة أو أدوار تنسيق رعاية.' },
      { en: 'Porters move patients and equipment, not coordinate multidisciplinary care plans.', ar: 'حمالون ينقلون مرضى ومعدات لا ينسقون خطط رعاية متعددة تخصصات طفلاً.' },
      { en: 'Correct — a named key worker coordinates teams and school liaison effectively.', ar: 'صحيح — عامل رئيس مسمى ينسق فرقاً واتصال مدرسة بفعالية لطفل مريض.' },
    ],
  },
  'q-L11-028-09': {
    vignette: { en: 'A complex medicine schedule overwhelms parents at home each morning.', ar: 'جدول دواء معقد يرهق والدين بالبيت كل صباح عند طفل مريض.' },
    optionRationales: [
      { en: 'Correct — linking doses to routines with reminders improves adherence reliably.', ar: 'صحيح — ربط جرعات روتيناً بتذكيرات يحسن التزاماً بموثوقية عند عائلة طفل.' },
      { en: 'Bunching doses at bedtime breaks prescribed spacing and drug effects.', ar: 'تجميع جرعات وقت نوم يكسر تباعداً موصوفاً وآثار دواء عند طفل.' },
      { en: 'Feeling well often means medicines are working, not unnecessary now.', ar: 'شعور جيد غالباً يعني أدوية تعمل لا غير ضرورية الآن لطفل.' },
      { en: 'Doubling missed doses risks toxicity; advice should be sought instead.', ar: 'مضاعفة جرعات فائتة تخاطر سمية ويجب طلب نصيحة بدلاً منه دائماً.' },
    ],
  },
  'q-L11-028-10': {
    vignette: { en: 'A teenager skips medicines to feel normal among friends daily.', ar: 'مراهق يتخطى أدوية شعوراً طبيعياً بين أصدقاء يومياً بمدرسة ثانوية محلية.' },
    optionRationales: [
      { en: 'Threats damage trust and rarely improve long term adherence behaviour.', ar: 'تهديدات تدمر ثقة ونادراً تحسن سلوك التزام طويل أمد عند مراهق.' },
      { en: 'Correct — exploring reasons and negotiating a workable plan addresses motives.', ar: 'صحيح — استكشاف أسباب وتفاوض خطة قابلة عمل يعالج دوافع مراهق مريض.' },
      { en: 'Telling parents only excludes the teenager whose behaviour must change.', ar: 'إخبار والدين فقط يستبعد مراهقاً سلوكه يجب تغييره بمرض مزمن طويل.' },
      { en: 'Ignoring skipped medicines risks disease flare and complications developing silently.', ar: 'تجاهل أدوية متخطاة يخاطر توهج مرض ومضاعفات تتطور بصمت عند مراهق.' },
    ],
  },
  'q-L11-028-11': {
    vignette: { en: 'An exhausted mother has not slept properly for many weeks.', ar: 'أم مرهقة لم تنم جيداً أسابيع كثيرة رعاية طفلها المريض مزمناً.' },
    optionRationales: [
      { en: 'Exhortation dismisses carer exhaustion that endangers the whole family system.', ar: 'حث يرفض إرهاق مقدم رعاية يعرض نظام عائلة كله خطراً حقيقياً.' },
      { en: 'Carer wellbeing directly affects child outcomes and treatment adherence daily.', ar: 'رفاه مقدم رعاية يؤثر مباشرة نتائج طفل والتزام علاج يومياً بالبيت.' },
      { en: 'Correct — treating exhaustion and arranging respite supports the whole family.', ar: 'صحيح — علاج إرهاق وترتيب راحة مؤقتة يدعم عائلة كاملة طفلاً مريضاً.' },
      { en: 'Rushed discharge returns an exhausted carer to the same burden.', ar: 'خروج مستعجل يعيد مقدم رعاية مرهقاً عبئاً نفسه بالبيت دون دعم.' },
    ],
  },
  'q-L11-028-12': {
    vignette: { en: 'Parents relay different instructions from every team they meet weekly.', ar: 'والدان ينقلان تعليمات مختلفة كل فريق يقابلانه أسبوعياً رعاية طفلهما المريض.' },
    optionRationales: [
      { en: 'A named key worker signals coordination is being provided properly.', ar: 'عامل رئيس مسمى يشير تنسيقاً يقدم جيداً عائلة طفل مريض مزمن.' },
      { en: 'A written care plan reduces burden rather than showing overload.', ar: 'خطة رعاية مكتوبة تقلل عبئاً بدل إظهار حمل زائد عند عائلة.' },
      { en: 'Shared records help teams align instead of burdening parents repeatedly.', ar: 'سجلات مشتركة تساعد فرقاً توافقاً بدل إرهاق والدين مراراً بمعلومات متضاربة.' },
      { en: 'Correct — conflicting advice shows coordination failure dumped onto the family.', ar: 'صحيح — نصيحة متضاربة تظهر فشل تنسيق ألقي عائلة طفل مريض مزمن.' },
    ],
  },
  // quiz-NV-L11-029 — Cystic Fibrosis in Children: Care and Airway Clearance — Practice Questions
  'q-L11-029-01': {
    vignette: { en: 'Healthy carrier parents ask how cystic fibrosis is inherited genetically.', ar: 'والدان حاملان سليمان يسألان كيف تليف كيسي يورث وراثياً لطفلهما الصغير.' },
    optionRationales: [
      { en: 'Dominant inheritance would usually affect a parent visibly with disease.', ar: 'وراثة سائدة عادة تؤثر والداً بوضوح بمرض ظاهر عنده سريرياً دائماً.' },
      { en: 'Correct — cystic fibrosis is autosomal recessive from two carrier parents.', ar: 'صحيح — تليف كيسي متنحٍ جسدياً والدين حاملين عند طفل مصاب به.' },
      { en: 'Sex linked dominant inheritance does not describe cystic fibrosis genetics.', ar: 'وراثة سائدة مرتبطة جنساً لا تصف وراثيات تليف كيسي عند أطفال.' },
      { en: 'Mitochondrial inheritance passes only through mothers, unlike cystic fibrosis pattern.', ar: 'وراثة متقدرية تمر أمهات فقط بخلاف نمط تليف كيسي عند عائلات.' },
    ],
  },
  'q-L11-029-02': {
    vignette: { en: 'Bulky greasy stools accompany poor weight gain in cystic fibrosis.', ar: 'براز ضخم دهني يرافق زيادة وزن ضعيفة تليفاً كيسياً عند طفل.' },
    optionRationales: [
      { en: 'Hard constipated stools suggest different bowel problems, not fat malabsorption.', ar: 'براز صلب ممسك يشير مشكلات أمعاء مختلفة لا سوء امتصاص دهن.' },
      { en: 'Bloody diarrhoea points to inflammation or infection, not pancreatic insufficiency.', ar: 'إسهال دموي يشير التهاباً أو عدوى لا قصور بنكرياس عند طفل.' },
      { en: 'Correct — greasy bulky stools with poor gain indicate pancreatic insufficiency.', ar: 'صحيح — براز دهني ضخم بزيادة ضعيفة يشير قصور بنكرياس عند طفل.' },
      { en: 'Clear watery stool does not show undigested fat malabsorption pattern.', ar: 'براز مائي صافٍ لا يظهر نمط سوء امتصاص دهن غير مهضوم.' },
    ],
  },
  'q-L11-029-03': {
    vignette: { en: 'Enzyme timing is taught before a child starts school meals.', ar: 'توقيت إنزيمات يعلم قبل بدء طفل وجبات مدرسة بتليف كيسي مشخص.' },
    optionRationales: [
      { en: 'Nightly dosing misses daytime meals needing enzyme replacement for digestion.', ar: 'جرعات ليلية تفوت وجبات نهارية تحتاج تعويض إنزيم هضماً عند طفل.' },
      { en: 'Waiting for symptoms means malabsorption has already occurred that meal.', ar: 'انتظار أعراض يعني سوء امتصاص حدث أصلاً وجبة تلك عند طفل.' },
      { en: 'Enzymes work in the gut lumen, not through intravenous infusion.', ar: 'إنزيمات تعمل تجويف أمعاء لا عبر تسريب وريدي عند طفل مصاب.' },
      { en: 'Correct — enzymes accompany every meal and snack containing fat or protein.', ar: 'صحيح — إنزيمات ترافق كل وجبة ووجبة خفيفة تحوي دهناً أو بروتيناً.' },
    ],
  },
  'q-L11-029-04': {
    vignette: { en: 'Airway clearance options are demonstrated to a child with cystic fibrosis.', ar: 'خيارات إزالة مجرى هواء تعرض طفلاً بتليف كيسي عيادةً متخصصة اليوم.' },
    optionRationales: [
      { en: 'Correct — positive expiratory pressure masks create resistance during exhalation clearance.', ar: 'صحيح — أقنعة ضغط زفيري إيجابي تخلق مقاومة أثناء إزالة زفير عند طفل.' },
      { en: 'Postural drainage uses gravity positioning, not a resistance mask device.', ar: 'تصريف وضعي يستعمل وضع جاذبية لا جهاز قناع مقاومة عند طفل.' },
      { en: 'Incentive spirometry encourages deep inhalation rather than expiratory resistance clearance.', ar: 'قياس تنفس تحفيزي يشجع شهيقاً عميقاً بدل إزالة مقاومة زفيرية عند طفل.' },
      { en: 'Chest imaging diagnoses problems; it clears no mucus from airways.', ar: 'تصوير صدر يشخص مشكلات ولا يزيل مخاطاً مجاري هواء عند طفل.' },
    ],
  },
  'q-L11-029-05': {
    vignette: { en: 'A nebulised medicine is explained during cystic fibrosis clinic review.', ar: 'دواء مبخر يشرح أثناء مراجعة عيادة تليف كيسي لطفل مريض اليوم.' },
    optionRationales: [
      { en: 'Bronchodilators dilate airways; this medicine works on sputum viscosity instead.', ar: 'موسعات قصبات توسع مجاري هواء وهذا دواء يعمل لزوجة بلغم بدلاً.' },
      { en: 'Correct — dornase alfa breaks down DNA thinning thick cystic fibrosis sputum.', ar: 'صحيح — دورناز ألفا يكسر حمضاً نووياً مخففاً بلغم تليف كيسي سميكاً.' },
      { en: 'Antibiotics kill bacteria; dornase alfa has no antibacterial action itself.', ar: 'مضادات حيوية تقتل بكتيريا ودورناز ألفا لا فعل مضاد بكتيريا نفسه.' },
      { en: 'Anti-inflammatory drugs reduce inflammation through different mechanisms than mucus thinning.', ar: 'أدوية مضادة التهاب تقلل التهاباً آليات مختلفة تخفيف مخاط عند طفل.' },
    ],
  },
  'q-L11-029-06': {
    vignette: { en: 'Dietitian reviews energy needs for a growing child with cystic fibrosis.', ar: 'اختصاصي حمية يراجع احتياجات طاقة لطفل نامٍ بتليف كيسي مشخص مؤخراً.' },
    optionRationales: [
      { en: 'Half normal energy would cause severe malnutrition in cystic fibrosis.', ar: 'نصف طاقة طبيعية يسبب سوء تغذية شديداً تليفاً كيسياً عند طفل.' },
      { en: 'Normal energy ignores malabsorption and increased work of breathing daily.', ar: 'طاقة طبيعية تتجاهل سوء امتصاص وجهد تنفس متزايداً يومياً عند طفل.' },
      { en: 'Correct — energy needs run about one and a half times normal.', ar: 'صحيح — احتياجات طاقة تسير نحو مرة ونصف طبيعياً عند طفل مصاب.' },
      { en: 'Triple energy exceeds needs and is not standard dietary guidance.', ar: 'طاقة ثلاثية تتجاوز احتياجات وليست إرشاد حمية قياسياً عند طفل مصاب.' },
    ],
  },
  'q-L11-029-07': {
    vignette: { en: 'Clinic scheduling separates patients with cystic fibrosis from each other.', ar: 'جدولة عيادة تفصل مرضى تليف كيسي بعضهم بعضاً مواعيد مراجعة دورية.' },
    optionRationales: [
      { en: 'Separation is infection control, not a space saving clinic measure.', ar: 'فصل ضبط عدوى لا إجراء توفير مساحة عيادة عند مرضى تليف.' },
      { en: 'Risk is mainly patient to patient, not staff only transmission.', ar: 'خطر أساساً مريضاً مريضاً لا انتقال موظفين فقط عيادة تليف كيسي.' },
      { en: 'Cost saving does not justify segregation; cross infection prevention does.', ar: 'توفير كلفة لا يبرر فصلاً ومنع عدوى متقاطعة يبرره عند مرضى.' },
      { en: 'Correct — separation prevents cross infection with resistant organisms between patients.', ar: 'صحيح — فصل يمنع عدوى متقاطعة كائنات مقاومة بين مرضى تليف كيسي.' },
    ],
  },
  'q-L11-029-08': {
    vignette: { en: 'Annual vaccinations are reviewed before winter for cystic fibrosis.', ar: 'لقاحات سنوية تراجع قبل شتاء تليفاً كيسياً عند طفل مريض مزمن.' },
    optionRationales: [
      { en: 'Correct — yearly influenza vaccination prevents exacerbations triggered by flu infection.', ar: 'صحيح — لقاح إنفلونزا سنوي يمنع توهجات تثيرها عدوى إنفلونزا عند طفل.' },
      { en: 'Rabies vaccination is travel or exposure related, not annual cystic care.', ar: 'لقاح داء كلب مرتبط سفراً أو تعرضاً لا رعاية تليف سنوية.' },
      { en: 'Yellow fever vaccine is for specific travel destinations only generally.', ar: 'لقاح حمى صفراء وجهات سفر محددة فقط عموماً عند أطفال مسافرين.' },
      { en: 'Typhoid vaccination does not protect cystic fibrosis lungs each winter.', ar: 'لقاح تيفوئيد لا يحمي رئتي تليف كيسي كل شتاء عند طفل.' },
    ],
  },
  'q-L11-029-09': {
    vignette: { en: 'Parents notice salty skin when kissing their baby with cystic fibrosis.', ar: 'والدان يلاحظان جلداً مالحاً تقبيل رضيعهما بتليف كيسي بالبيت كل يوم.' },
    optionRationales: [
      { en: 'Blood sodium is not high; salt is being lost externally.', ar: 'صوديوم دم ليس مرتفعاً وملح يفقد خارجياً عند طفل تليف كيسي.' },
      { en: 'Correct — defective chloride channels cause excess salt loss in sweat.', ar: 'صحيح — قنوات كلوريد معيبة تسبب فقد ملح فائضاً عرقاً عند طفل.' },
      { en: 'Kidney failure does not explain salty sweat in cystic fibrosis.', ar: 'فشل كلى لا يفسر عرقاً مالحاً تليفاً كيسياً عند طفل صغير.' },
      { en: 'Diabetes may complicate cystic fibrosis later but not salty skin.', ar: 'سكري قد يعقد تليفاً كيسياً لاحقاً لكن لا جلداً مالحاً رضيعاً.' },
    ],
  },
  'q-L11-029-10': {
    vignette: { en: 'Cough, sputum and spirometry all worsen in cystic fibrosis review.', ar: 'سعال وبلغم وقياس تنفس كلها تسوء مراجعة تليف كيسي عند طفل.' },
    optionRationales: [
      { en: 'Waiting a month lets an exacerbation damage lungs further meanwhile.', ar: 'انتظار شهر يتيح توهجاً إتلاف رئتين أكثر أثناء ذلك عند طفل.' },
      { en: 'Stopping enzymes worsens nutrition during an infective exacerbation needing energy.', ar: 'إيقاف إنزيمات يسوء تغذية أثناء توهج عدوي يحتاج طاقة عند طفل.' },
      { en: 'Correct — escalate for exacerbation review and antibiotic treatment without delay.', ar: 'صحيح — صعّد مراجعة توهج وعلاج مضاد حيوي دون تأخير عند طفل.' },
      { en: 'Reducing fluids thickens secretions and hinders airway clearance in exacerbation.', ar: 'تقليل سوائل يسمك إفرازات ويعيق إزالة مجرى هواء توهجاً عند طفل.' },
    ],
  },
  'q-L11-029-11': {
    vignette: { en: 'A parent crushes enzyme capsules into puree for easier swallowing.', ar: 'والد يسحق كبسولات إنزيم هريساً بلعاً أسهل لطفله بتليف كيسي مشخص.' },
    optionRationales: [
      { en: 'Crushing destroys protective coating and irritates the mouth lining badly.', ar: 'سحق يدمر طلاءً واقياً ويهيج بطانة فم بشدة عند طفل مصاب.' },
      { en: 'Hot milk also damages enzymes and reduces their digestive effectiveness.', ar: 'حليب ساخن أيضاً يتلف إنزيمات ويقلل فعاليتها هضمية عند طفل مصاب.' },
      { en: 'Doubling dose does not fix enzymes destroyed by crushing beforehand.', ar: 'مضاعفة جرعة لا تصلح إنزيمات دمرت سحقاً مسبقاً عند طفل مصاب.' },
      { en: 'Correct — enzymes must be swallowed whole, ideally with a cold drink.', ar: 'صحيح — إنزيمات يجب بلعها كاملة مثالياً مشروباً بارداً عند طفل مصاب.' },
    ],
  },
  'q-L11-029-12': {
    vignette: { en: 'A teenager with cystic fibrosis starts skipping airway clearance sessions.', ar: 'مراهق بتليف كيسي يبدأ تخطي جلسات إزالة مجرى هواء مع أصدقاء.' },
    optionRationales: [
      { en: 'Correct — falling adherence commonly accompanies growing adolescent independence and normality wishes.', ar: 'صحيح — التزام منخفض عادة يرافق استقلال مراهقة نامياً ورغبات طبيعية عند شاب.' },
      { en: 'Cystic fibrosis does not resolve completely during adolescent years unfortunately.', ar: 'تليف كيسي لا يزول تماماً أثناء سنوات مراهقة للأسف عند شباب.' },
      { en: 'Psychosocial impact is substantial and needs acknowledgement and support together.', ar: 'أثر نفسي اجتماعي كبير ويحتاج اعترافاً ودعماً معاً عند مراهق مصاب.' },
      { en: 'Menopause timing is not the main adolescent cystic fibrosis issue.', ar: 'توقيت انقطاع طمث ليس قضية تليف كيسي مراهقة رئيسة عند شباب.' },
    ],
  },
};
