/**
 * Phase 118 question depth, batch 118 — quiz-NV-L02-029 (Fluid Balance: Distribution and Regulation of Body Water), quiz-NV-L02-030 (Electrolyte Balance and Acid-Base Homeostasis), quiz-NV-L02-031 (Clinical Integration and Case Synthesis in Anatomy, Physiology and Homeostasis), quiz-NV-L02-032 (Anatomy and Physiology Review, Exam Preparation and Safety Synthesis), quiz-NV-L03-001 (Introduction to Microbiology and the Microbial World), quiz-NV-L03-002 (Bacterial Cell Structure and Classification).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH118_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L02-029 — Fluid Balance: Distribution and Regulation of Body Water
  'q-L02-029-01': {
    vignette: { en: 'Body water distribution diagram shows most water inside cells.', ar: 'رسم توزيع ماء جسم يظهر معظم ماء داخل خلايا.' },
    optionRationales: [
      { en: 'half understates intracellular share of total body water', ar: 'نصف يقلل حصة داخل خلايا من ماء جسم كلي' },
      { en: 'one third is extracellular share, split interstitial and plasma', ar: 'ثلث حصة خارج خلايا مقسمة خلالي وبلازما دم' },
      { en: 'Correct — two thirds intracellular; potassium dominates that compartment fluid', ar: 'صحيح — ثلثان داخل خلايا وبوتاسيوم يهيمن سائل ذلك حيز' },
      { en: 'one tenth is far below actual intracellular water proportion', ar: 'عشر أقل بكثير من نسبة ماء داخل خلايا فعلية' },
    ],
  },
  'q-L02-029-02': {
    vignette: { en: 'Serum sodium change shifts water between body compartments quickly.', ar: 'تغير صوديوم مصل يحرك ماء بين أحياز جسم بسرعة.' },
    optionRationales: [
      { en: 'magnesium is minor extracellular cation, not main osmolality determinant', ar: 'مغنيسيوم كاتيون خارج خلايا ثانوي لا محدد أسمولية رئيسي' },
      { en: 'potassium dominates intracellular fluid, not extracellular osmolality', ar: 'بوتاسيوم يهيمن سائل داخل خلايا لا أسمولية خارجها' },
      { en: 'calcium concentration is too low to govern osmolality', ar: 'تركيز كالسيوم منخفض جداً لحكم أسمولية سائل خارج خلايا' },
      { en: 'Correct — abundant extracellular sodium determines osmolality and water shifts', ar: 'صحيح — صوديوم خارج خلايا وفير يحدد أسمولية وتحولات ماء' },
    ],
  },
  'q-L02-029-03': {
    vignette: { en: 'Feverish tachypnoeic patient loses water nobody can measure directly.', ar: 'مريض محموم متسارع تنفس يفقد ماء لا يقاس مباشرة.' },
    optionRationales: [
      { en: 'urine is measurable output recorded on fluid chart', ar: 'بول نتاج قابل قياس يسجل بمخطط سوائل مريض' },
      { en: 'Correct — evaporation from skin and humidified breath are insensible', ar: 'صحيح — تبخر جلد ونفس مرطب فقد غير محسوس قياسياً' },
      { en: 'stool volume can be observed and charted daily', ar: 'حجم براز يمكن ملاحظته وتسجيله يومياً بمخطط' },
      { en: 'wound drainage collects in dressings and can be estimated', ar: 'تصريف جرح يجمع بضمادات ويمكن تقدير حجمه سريرياً' },
    ],
  },
  'q-L02-029-04': {
    vignette: { en: 'Heart failure team tracks fluid change objectively each morning.', ar: 'فريق فشل قلب يتتبع تغير سوائل موضوعياً كل صباح.' },
    optionRationales: [
      { en: 'membrane moisture is subjective and affected by mouth breathing', ar: 'رطوبة أغشية ذاتية وتتأثر بتنفس فم مفتوح' },
      { en: 'turgor varies with age and skin elasticity changes', ar: 'مرونة جلد تتغير مع عمر وتغيرات مطاطية جلد' },
      { en: 'Correct — daily weight change tracks litres gained or lost', ar: 'صحيح — تغير وزن يومي يتتبع لترات مكتسبة أو مفقودة' },
      { en: 'urine colour varies with diet, drugs and concentration', ar: 'لون بول يتغير مع غذاء وأدوية وتركيز بول' },
    ],
  },
  'q-L02-029-05': {
    vignette: { en: 'Low albumin liver patient develops ankle oedema and ascites.', ar: 'مريض كبد ألبومين منخفض يصاب وذمة كاحل واستسقاء بطن.' },
    optionRationales: [
      { en: 'hydrostatic pressure often rises with portal hypertension instead', ar: 'ضغط هيدروستاتيكي يرتفع غالباً بارتفاع ضغط بابي بدلاً' },
      { en: 'oncotic pressure falls, not rises, with hypoalbuminaemia', ar: 'ضغط جرمي ينخفض لا يرتفع مع نقص ألبومين دم' },
      { en: 'lymphatic drainage increase would reduce, not cause, oedema', ar: 'زيادة تصريف لمفي تقلل وذمة لا تسببها أبداً' },
      { en: 'Correct — weakened oncotic pull lets fluid escape into interstitium', ar: 'صحيح — جذب جرمي ضعيف يسمح سائلاً هروباً لنسيج خلالي' },
    ],
  },
  'q-L02-029-06': {
    vignette: { en: 'Breathless patient has basal crackles and distended neck veins.', ar: 'مريض ضيق نفس لديه خراخر قاعدية وأوردة رقبة منتفخة.' },
    optionRationales: [
      { en: 'Correct — pulmonary congestion and raised venous pressure signal overload', ar: 'صحيح — احتقان رئوي وضغط وريدي مرتفع يشيران فرط حمل سوائل' },
      { en: 'dark urine and dry mouth point toward dehydration', ar: 'بول داكن وفم جاف يشيران نحو جفاف جسم' },
      { en: 'postural drop with tachycardia suggests volume depletion instead', ar: 'هبوط وضعي مع تسارع قلب يشير نقص حجم بدلاً' },
      { en: 'rapid weight loss reflects fluid loss, not overload', ar: 'فقد وزن سريع يعكس فقد سوائل لا فرط حمل' },
    ],
  },
  'q-L02-029-07': {
    vignette: { en: 'Vomiting patient is hypotensive with mildly low sodium.', ar: 'مريض قيء منخفض ضغط مع صوديوم منخفض قليلاً.' },
    optionRationales: [
      { en: 'Correct — isotonic fluid restores circulation; sodium corrects with volume', ar: 'صحيح — سائل متساوي توتر يستعيد دورة وصوديوم يتصحح مع حجم' },
      { en: 'oral free water cannot restore circulating volume promptly', ar: 'ماء حر فموي لا يستعيد حجم دورة بسرعة كافية' },
      { en: 'hypertonic saline is for severe symptomatic hyponatraemia only', ar: 'محلول ملحي عالي توتر لنقص صوديوم شديد أعراض فقط' },
      { en: 'potassium-only infusion ignores volume and sodium needs entirely', ar: 'تسريب بوتاسيوم فقط يتجاهل احتياجات حجم وصوديوم كلياً' },
    ],
  },
  'q-L02-029-08': {
    vignette: { en: 'Elderly patient\'s pinched skin stays tented despite good hydration.', ar: 'جلد مسن مقروص يبقى خيمياً رغم إماهة جيدة واضحة.' },
    optionRationales: [
      { en: 'older adults often drink less due blunted thirst', ar: 'مسنون يشربون أقل غالباً بسبب عطش مثلم إحساس' },
      { en: 'Correct — elastin and collagen loss makes skin tent regardless', ar: 'صحيح — فقد إيلاستين وكولاجين يجعل جلداً يخيم بغض نظر إماهة' },
      { en: 'ageing skin thins rather than thickens over decades', ar: 'جلد شيخوخة يرق لا يثخن عبر عقود عمر' },
      { en: 'renal concentrating decline is separate from skin sign', ar: 'انخفاض تركيز كلوي منفصل عن علامة جلد مقروص' },
    ],
  },
  'q-L02-029-09': {
    vignette: { en: 'Heart failure patient gains weight rapidly with new crackles.', ar: 'مريض فشل قلب يكتسب وزناً بسرعة مع خراخر جديدة.' },
    optionRationales: [
      { en: 'crackles corroborate fluid gain; scale error unlikely explanation', ar: 'خراخر تؤيد اكتساب سوائل وخطأ ميزان تفسير غير مرجح' },
      { en: 'muscle cannot accumulate that fast over three days', ar: 'عضلات لا تتراكم بهذه سرعة عبر ثلاثة أيام' },
      { en: 'weight gain with crackles is overload, not dehydration', ar: 'اكتساب وزن مع خراخر فرط حمل لا جفاف' },
      { en: 'Correct — rapid gain approximates litres retained, congesting lungs now', ar: 'صحيح — اكتساب سريع يقارب لترات محتجزة تحقن رئتين الآن' },
    ],
  },
  'q-L02-029-10': {
    vignette: { en: 'Gastroenteritis threatens one patient with rapid dehydration most.', ar: 'التهاب معدة وأمعاء يهدد مريضاً بجفاف سريع أكثر.' },
    optionRationales: [
      { en: 'adult asthma does not accelerate fluid loss like infancy', ar: 'ربو بالغ لا يسرع فقد سوائل كرضاعة مبكرة' },
      { en: 'sprained ankle causes no systemic fluid losses whatsoever', ar: 'التواء كاحل لا يسبب فقد سوائل جهازي إطلاقاً' },
      { en: 'Correct — infant surface area, water proportion and immature kidneys', ar: 'صحيح — مساحة سطح رضيع ونسبة مائه وكليتاه غير ناضجتين' },
      { en: 'controlled hypertension adult has mature renal compensation reserves', ar: 'بالغ ضغط منضبط لديه احتياطيات تعويض كلوي ناضجة' },
    ],
  },
  'q-L02-029-11': {
    vignette: { en: 'Large hypotonic infusion makes a patient headachy and confused.', ar: 'تسريب منخفض توتر كبير يجعل مريضاً مصدعاً ومشوشاً تدريجياً.' },
    optionRationales: [
      { en: 'Correct — lowered extracellular osmolality drives water into cells swelling them', ar: 'صحيح — أسمولية خارج خلايا منخفضة تدفع ماء داخل خلايا فتنتفخ' },
      { en: 'hypotonic fluid leaves vessels rather than expanding plasma sustainably', ar: 'سائل منخفض توتر يغادر أوعية لا يوسع بلازما بثبات' },
      { en: 'water shifts, not sodium entry, raise intracellular volume', ar: 'تحولات ماء لا دخول صوديوم ترفع حجم داخل خلايا' },
      { en: 'unbalanced hypotonic fluid definitely changes compartment water distribution', ar: 'سائل منخفض توتر غير متوازن يغير بالتأكيد توزيع ماء أحياز' },
    ],
  },
  'q-L02-029-12': {
    vignette: { en: 'Urine output falls while weight climbs over three hours.', ar: 'نتاج بول ينخفض بينما وزن يصعد عبر ثلاث ساعات.' },
    optionRationales: [
      { en: 'blindly increasing infusion worsens possible overload or obstruction', ar: 'زيادة تسريب عمياء تفاقم فرط حمل أو انسداداً محتملاً' },
      { en: 'Correct — check catheter, assess overload and report retention promptly', ar: 'صحيح — افحص قسطرة وقيم فرط حمل وأبلغ احتجازاً بسرعة' },
      { en: 'diuretic without order exceeds nursing scope and safety', ar: 'مدر دون أمر يتجاوز نطاق تمريض وسلامة مريض' },
      { en: 'waiting until tomorrow risks pulmonary oedema and injury', ar: 'انتظار حتى غد يخاطر بوذمة رئوية وإصابة كلى' },
    ],
  },
  // quiz-NV-L02-030 — Electrolyte Balance and Acid-Base Homeostasis
  'q-L02-030-01': {
    vignette: { en: 'Laboratory panel ranges confuse students between different electrolytes.', ar: 'نطاقات لوحة مختبر تربك طلاباً بين كهارل مختلفة بالدم.' },
    optionRationales: [
      { en: 'that range belongs to potassium, not serum sodium', ar: 'ذلك نطاق يخص بوتاسيوماً لا صوديوم مصل دم' },
      { en: 'Correct — sodium normally sits within this comparatively high range', ar: 'صحيح — صوديوم يجلس طبيعياً داخل هذا نطاق عال نسبياً' },
      { en: 'that range describes calcium measured in different units', ar: 'ذلك نطاق يصف كالسيوماً مقاساً بوحدات مختلفة تماماً' },
      { en: 'that range approximates chloride, below sodium\'s normal band', ar: 'ذلك نطاق يقارب كلوريداً تحت نطاق صوديوم طبيعي' },
    ],
  },
  'q-L02-030-02': {
    vignette: { en: 'Diuretic patient ECG shows flattened T and extra U waves.', ar: 'تخطيط قلب مريض مدر يظهر T مسطحة وموجات U إضافية.' },
    optionRationales: [
      { en: 'Correct — delayed repolarisation from low potassium produces this pattern', ar: 'صحيح — إعادة استقطاب متأخرة من بوتاسيوم منخفض تنتج هذا نمط' },
      { en: 'peaked T with wide QRS signals hyperkalaemia instead', ar: 'T مدببة مع QRS واسع تشير فرط بوتاسيوم بدلاً' },
      { en: 'ST elevation suggests myocardial injury, not potassium depletion', ar: 'ارتفاع ST يشير إصابة عضلة قلب لا نقص بوتاسيوم' },
      { en: 'short QT associates hypercalcaemia more than hypokalaemia pattern', ar: 'QT قصير يرتبط فرط كالسيوم أكثر من نمط نقص بوتاسيوم' },
    ],
  },
  'q-L02-030-03': {
    vignette: { en: 'Potassium replacement orders always specify diluted controlled infusion.', ar: 'أوامر تعويض بوتاسيوم تحدد دائماً تسريباً مخففاً مضبوط معدل.' },
    optionRationales: [
      { en: 'pushed potassium has profound cardiac effect, dangerously rapid', ar: 'بوتاسيوم مدفوع له تأثير قلبي عميق سريع خطير' },
      { en: 'cardiac arrest precedes any immediate kidney failure concern', ar: 'توقف قلب يسبق أي قلق فشل كلى فوري' },
      { en: 'vein irritation matters less than fatal arrhythmia risk', ar: 'تهيج وريد يهم أقل من خطر اضطراب نظم قاتل' },
      { en: 'Correct — rapid depolarisation can fibrillate or arrest the heart', ar: 'صحيح — إزالة استقطاب سريعة قد ترجف أو توقف قلباً' },
    ],
  },
  'q-L02-030-04': {
    vignette: { en: 'Persistent vomiting leaves alkalosis and low serum potassium.', ar: 'قيء مستمر يترك قلاءً وبوتاسيوم مصل منخفضاً بالمريض.' },
    optionRationales: [
      { en: 'bicarbonate shifts potassium intracellularly; it does not destroy it', ar: 'بيكربونات تحول بوتاسيوماً داخل خلايا ولا تدمره أبداً' },
      { en: 'vomiting loses potassium and lowers serum level overall', ar: 'قيء يفقد بوتاسيوماً ويخفض مستوى مصل إجمالاً' },
      { en: 'Correct — gastric loss plus alkalotic intracellular shift deplete serum', ar: 'صحيح — فقد معدي مع تحول قلائي داخل خلايا يستنزف مصلاً' },
      { en: 'alkalosis promotes renal potassium wasting, not retention', ar: 'قلاء يعزز هدر بوتاسيوم كلوياً لا احتجازه بالجسم' },
    ],
  },
  'q-L02-030-05': {
    vignette: { en: 'Drug combinations and kidney failure converge on potassium retention.', ar: 'تركيبات أدوية وفشل كلى تتقارب على احتجاز بوتاسيوم خطير.' },
    optionRationales: [
      { en: 'alkalosis and insulin both shift potassium into cells', ar: 'قلاء وإنسولين كلاهما يحول بوتاسيوماً داخل خلايا جسم' },
      { en: 'diarrhoea loses potassium, risking hypokalaemia not hyperkalaemia', ar: 'إسهال يفقد بوتاسيوماً مخاطراً نقصه لا فرطه بالدم' },
      { en: 'furosemide and vomiting both waste potassium substantially daily', ar: 'فوروسيميد وقيء كلاهما يهدر بوتاسيوماً كثيراً يومياً' },
      { en: 'Correct — failed excretion plus two retaining drugs maximise risk', ar: 'صحيح — إخراج فاشل مع دواءين محتجزين يعظم خطر فرط بوتاسيوم' },
    ],
  },
  'q-L02-030-06': {
    vignette: { en: 'Low total calcium accompanies very low serum albumin.', ar: 'كالسيوم كلي منخفض يرافق ألبومين مصل منخفضاً جداً.' },
    optionRationales: [
      { en: 'pattern is physiologically explained, not presumed laboratory error', ar: 'نمط مفسر فسيولوجياً لا يفترض خطأ مختبر أولاً' },
      { en: 'ionised fraction and symptoms decide urgent calcium need', ar: 'جزء متأين وأعراض يقرران حاجة كالسيوم عاجلة فعلياً' },
      { en: 'Correct — less albumin-bound calcium lowers total; ionised may persist', ar: 'صحيح — كالسيوم مرتبط ألبومين أقل يخفض كلياً ومتأين قد يبقى' },
      { en: 'low albumin does not raise active ionised calcium', ar: 'ألبومين منخفض لا يرفع كالسيوماً متأيناً نشطاً بالدم' },
    ],
  },
  'q-L02-030-07': {
    vignette: { en: 'Potassium replacement fails repeatedly in alcohol use disorder.', ar: 'تعويض بوتاسيوم يفشل تكراراً باضطراب استخدام كحول مزمن.' },
    optionRationales: [
      { en: 'Correct — magnesium deficiency drives renal potassium wasting until corrected', ar: 'صحيح — نقص مغنيسيوم يقود هدر بوتاسيوم كلوياً حتى يصحح' },
      { en: 'faster potassium risks arrhythmia without fixing magnesium cause', ar: 'بوتاسيوم أسرع يخاطر اضطراب نظم دون إصلاح سبب مغنيسيوم' },
      { en: 'withholding fluids does not restore potassium-magnesium balance', ar: 'حجب سوائل لا يستعيد توازن بوتاسيوم ومغنيسيوم جسم' },
      { en: 'calcium does not enable potassium retention like magnesium', ar: 'كالسيوم لا يمكن احتجاز بوتاسيوم كمغنيسيوم عنصر أساسي' },
    ],
  },
  'q-L02-030-08': {
    vignette: { en: 'Acid load arrives; body defences respond at different speeds.', ar: 'حمل حمض يصل ودفاعات جسم تستجيب بسرعات مختلفة متدرجة.' },
    optionRationales: [
      { en: 'lungs respond within minutes, second line of defence', ar: 'رئتان تستجيبان خلال دقائق خط دفاع ثانٍ بالجسم' },
      { en: 'Correct — chemical buffers neutralise acid within seconds of arrival', ar: 'صحيح — منظمات كيميائية تعادل حمضاً خلال ثوانٍ من وصوله' },
      { en: 'kidneys need hours to days excreting hydrogen load', ar: 'كلى تحتاج ساعات لأيام إخراج حمل هيدروجين متراكم' },
      { en: 'urea production is not primary acid-base defence mechanism', ar: 'إنتاج يوريا ليس آلية دفاع حمض قاعدي أولية' },
    ],
  },
  'q-L02-030-09': {
    vignette: { en: 'Chronic kidney disease blood gas shows metabolic acidosis pattern.', ar: 'غاز دم مرض كلى مزمن يظهر نمط حماض أيضي.' },
    optionRationales: [
      { en: 'vomiting loses acid causing alkalosis, opposite pattern entirely', ar: 'قيء يفقد حمضاً مسبباً قلاءً نمطاً معاكساً كلياً' },
      { en: 'carbon dioxide retention gives respiratory acidosis, bicarbonate rises', ar: 'احتجاز ثاني أكسيد كربون يعطي حماضاً تنفسياً وبيكربونات ترتفع' },
      { en: 'hyperventilation compensates; it is not primary disorder here', ar: 'فرط تهوية يعوض وليس اضطراباً أولياً في هذه حالة' },
      { en: 'Correct — failed hydrogen excretion and bicarbonate regeneration retain acid', ar: 'صحيح — إخراج هيدروجين وتجديد بيكربونات فاشلان يحتجان حمضاً بالدم' },
    ],
  },
  'q-L02-030-10': {
    vignette: { en: 'Severe hyponatraemia correction rate is watched hour by hour.', ar: 'معدل تصحيح نقص صوديوم شديد يراقب ساعة بساعة.' },
    optionRationales: [
      { en: 'glucose disturbance is not rapid correction\'s feared complication', ar: 'اضطراب جلوكوز ليس مضاعفة تصحيح سريع مخوفة رئيسية' },
      { en: 'Correct — adapted brain cells shrink, tearing myelin if corrected fast', ar: 'صحيح — خلايا دماغ متكيفة تنكمش ممزقة مياليناً إن صحح سريعاً' },
      { en: 'vein damage is minor beside osmotic demyelination risk', ar: 'ضرر وريد ثانوي بجانب خطر إزالة ميالين أسموزية' },
      { en: 'sodium osmolality profoundly affects brain cell water content', ar: 'أسمولية صوديوم تؤثر عميقاً محتوى ماء خلايا دماغ' },
    ],
  },
  'q-L02-030-11': {
    vignette: { en: 'Cuff inflation triggers carpal spasm in a patient.', ar: 'نفخ كم ضغط يحفز تشنج رسغ عند مريض مفحوص.' },
    optionRationales: [
      { en: 'dilute polyuria suggests hypercalcaemia or diabetes insipidus instead', ar: 'كثرة بول مخفف تشير فرط كالسيوم أو سكري كاذب بدلاً' },
      { en: 'peaked T waves belong to hyperkalaemia ECG pattern', ar: 'موجات T مدببة تخص نمط تخطيط فرط بوتاسيوم' },
      { en: 'Correct — trousseau sign reveals neuromuscular irritability from low ionised calcium', ar: 'صحيح — علامة تروسو تكشف استثارة عصبية عضلية من كالسيوم متأين منخفض' },
      { en: 'flapping tremor suggests hepatic encephalopathy, not hypocalcaemia', ar: 'رعاش خافق يشير اعتلال دماغ كبدي لا نقص كالسيوم' },
    ],
  },
  'q-L02-030-12': {
    vignette: { en: 'New ileostomy losses leave weakness and low potassium.', ar: 'فقد فغر لفائفي جديد يترك ضعفاً وبوتاسيوماً منخفضاً بالمريض.' },
    optionRationales: [
      { en: 'Correct — cardiac monitoring and ordered replacement address arrhythmia risk', ar: 'صحيح — مراقبة قلب وتعويض مأمور يعالجان خطر اضطراب نظم' },
      { en: 'unprescribed potassium risks dosing and route safety errors', ar: 'بوتاسيوم غير موصوف يخاطر أخطاء جرعة وطريق إعطاء' },
      { en: 'fluid restriction worsens stoma losses and dehydration risk', ar: 'تقييد سوائل يفاقم فقد فغر وخطر جفاف جسم' },
      { en: 'fibre diet cannot correct symptomatic hypokalaemia promptly enough', ar: 'غذاء ألياف لا يصحح نقص بوتاسيوم أعراضياً بسرعة كافية' },
    ],
  },
  // quiz-NV-L02-031 — Clinical Integration and Case Synthesis in Anatomy, Physiology and Homeostasis
  'q-L02-031-01': {
    vignette: { en: 'A falling blood pressure demands tracing its causal chain.', ar: 'ضغط دم هابط يتطلب تتبع سلسلته السببية كاملة أولاً.' },
    optionRationales: [
      { en: 'chasing number without cause may worsen underlying problem', ar: 'مطاردة رقم دون سبب قد تفاقم مشكلة كامنة' },
      { en: 'Correct — heart, vessels, volume or infection chains guide treatment', ar: 'صحيح — سلاسل قلب وأوعية وحجم أو عدوى توجه علاجاً' },
      { en: 'delaying repeat until tomorrow risks missing progressive shock', ar: 'تأخير إعادة حتى غد يخاطر فوات صدمة متقدمة' },
      { en: 'sleep context cannot explain significant pressure fall alone', ar: 'سياق نوم لا يفسر هبوط ضغط مهماً وحده' },
    ],
  },
  'q-L02-031-02': {
    vignette: { en: 'Septic patient breathes deeply and rapidly despite oxygen.', ar: 'مريض إنتان يتنفس عميقاً وسريعاً رغم إعطاء أكسجين.' },
    optionRationales: [
      { en: 'hyperventilation blows off carbon dioxide, never retains it', ar: 'فرط تهوية يطرد ثاني أكسيد كربون ولا يحتجه أبداً' },
      { en: 'haemoglobin carriage does not increase through faster breathing', ar: 'حمل هيموغلوبين لا يزيد عبر تنفس أسرع معدلاً' },
      { en: 'temperature rises from infection, not compensatory hyperventilation purpose', ar: 'حرارة ترتفع من عدوى لا غرض فرط تهوية تعويضي' },
      { en: 'Correct — blowing off carbon dioxide offsets lactic metabolic acidosis', ar: 'صحيح — طرد ثاني أكسيد كربون يعوض حماضاً أيضياً لاكتيكياً' },
    ],
  },
  'q-L02-031-03': {
    vignette: { en: 'Hypotension and oliguria appear together in septic shock.', ar: 'انخفاض ضغط وقلة بول يظهران معاً بصدمة إنتانية حادة.' },
    optionRationales: [
      { en: 'Correct — vasodilation and leak reduce effective circulating volume both', ar: 'صحيح — توسع أوعية وتسرب يقللان حجم دورة فعالاً كليهما' },
      { en: 'fever alone cannot explain pressure and kidney findings', ar: 'حرارة وحدها لا تفسر موجودات ضغط وكلى معاً' },
      { en: 'urinary infection is possible source, not shared mechanism', ar: 'عدوى بولية مصدر محتمل لا آلية مشتركة للعلامتين' },
      { en: 'oliguria with hypotension is pathological at any age', ar: 'قلة بول مع انخفاض ضغط مرضية بأي عمر' },
    ],
  },
  'q-L02-031-04': {
    vignette: { en: 'Heart failure congestion worsens as kidneys retain salt water.', ar: 'احتقان فشل قلب يسوء مع احتجاز كلى ملحاً وماءً.' },
    optionRationales: [
      { en: 'infection is not mechanism linking output and retention', ar: 'عدوى ليست آلية تربط نتاجاً واحتجاز سوائل كلى' },
      { en: 'Correct — renal hypoperfusion activates renin-aldosterone salt water retention', ar: 'صحيح — نقص تروية كلوي ينشط احتجاز ملح ماء رينين ألدوستيرون' },
      { en: 'cardiac output is low, triggering retention not washout', ar: 'نتاج قلب منخفض محفز احتجازاً لا غسل صوديوم' },
      { en: 'urine continues, but sodium and water reabsorption increase', ar: 'بول يستمر لكن إعادة امتصاص صوديوم وماء تزيد' },
    ],
  },
  'q-L02-031-05': {
    vignette: { en: 'Furosemide-treated heart failure patient develops muscle weakness, low potassium.', ar: 'مريض فشل قلب معالج فوروسيميد يصاب ضعف عضلات وبوتاسيوم منخفض.' },
    optionRationales: [
      { en: 'heart does not release potassium causing serum depletion', ar: 'قلب لا يطلق بوتاسيوماً مسبباً استنزاف مصل دم' },
      { en: 'failing heart does not consume potassium from blood', ar: 'قلب فاشل لا يستهلك بوتاسيوماً من دم مريض' },
      { en: 'Correct — distal sodium delivery drives potassium secretion into urine', ar: 'صحيح — توصيل صوديوم بعيد يقود إفراز بوتاسيوم إلى بول' },
      { en: 'loop diuretics waste potassium; retention is opposite effect', ar: 'مدرات حلقة تهدر بوتاسيوماً واحتجازه تأثير معاكس تماماً' },
    ],
  },
  'q-L02-031-06': {
    vignette: { en: 'DKA serum potassium looks high despite urinary losses.', ar: 'بوتاسيوم مصل حماض كيتوني يبدو عالياً رغم فقد بولي.' },
    optionRationales: [
      { en: 'insulin deficiency prevents potassium re-entry into cells', ar: 'نقص إنسولين يمنع عودة بوتاسيوم داخل خلايا جسم' },
      { en: 'potassium is shifted and lost, never manufactured extra', ar: 'بوتاسيوم يحول ويفقد ولا يصنع إضافياً بالجسم أبداً' },
      { en: 'osmotic diuresis wastes substantial potassium in urine daily', ar: 'إدرار أسموزي يهدر بوتاسيوماً كبيراً ببول يومياً' },
      { en: 'Correct — acidosis shifts potassium out while diuresis depletes total', ar: 'صحيح — حماض يحول بوتاسيوماً خارجاً بينما إدرار يستنزف كلياً' },
    ],
  },
  'q-L02-031-07': {
    vignette: { en: 'Diuresis for overload is judged by several linked signs.', ar: 'إدرار فرط حمل يحكم عليه بعدة علامات مترابطة سريرياً.' },
    optionRationales: [
      { en: 'colour alone cannot quantify litres removed from body', ar: 'لون وحده لا يقيس لترات مزالة من جسم' },
      { en: 'single pressure reading misses congestion and volume trend', ar: 'قراءة ضغط واحدة تفوت احتقاناً واتجاه حجم سوائل' },
      { en: 'Correct — weight quantifies fluid; lungs and veins show decongestion', ar: 'صحيح — وزن يقيس سوائل ورئتان وأوردة تظهران زوال احتقان' },
      { en: 'appetite does not measure pulmonary or venous congestion', ar: 'شهية لا تقيس احتقاناً رئوياً أو وريدياً بالجسم' },
    ],
  },
  'q-L02-031-08': {
    vignette: { en: 'Normal pressure masks mottled skin and raised lactate.', ar: 'ضغط طبيعي يخفي جلداً مرقطاً ولاكتات مرتفعة بالدم.' },
    optionRationales: [
      { en: 'Correct — compensatory vasoconstriction preserves pressure while periphery underperfuses', ar: 'صحيح — تضيق أوعية تعويضي يحفظ ضغطاً بينما أطراف ناقصة تروية' },
      { en: 'lactate with mottling signals serious perfusion failure', ar: 'لاكتات مع ترقط تشير فشل تروية خطيراً بالأنسجة' },
      { en: 'clinical signs corroborate lactate; dismissal risks delayed sepsis care', ar: 'علامات سريرية تؤيد لاكتات وتجاهل يخاطر تأخير رعاية إنتان' },
      { en: 'room temperature cannot explain raised lactate alongside mottling', ar: 'حرارة غرفة لا تفسر لاكتات مرتفعة مع ترقط جلد' },
    ],
  },
  'q-L02-031-09': {
    vignette: { en: 'Correcting numbers without treating cause lets values drift again.', ar: 'تصحيح أرقام دون علاج سبب يترك قيماً تنحرف مجدداً.' },
    optionRationales: [
      { en: 'correction can help when paired with cause treatment', ar: 'تصحيح قد يساعد عندما يقترن علاج سبب كامن' },
      { en: 'abnormal values warn and guide monitoring and urgency', ar: 'قيم غير طبيعية تحذر وتوجه مراقبة وإلحاح تدخل' },
      { en: 'Correct — underlying chain keeps regenerating abnormal value until interrupted', ar: 'صحيح — سلسلة كامنة تستمر توليد قيمة غير طبيعية حتى تقطع' },
      { en: 'laboratory repetition does not treat physiological cause itself', ar: 'تكرار مختبر لا يعالج سبباً فسيولوجياً نفسه أبداً' },
    ],
  },
  'q-L02-031-10': {
    vignette: { en: 'Confused infected elder stops drinking for a whole day.', ar: 'مسن مشوش مصاب عدوى يتوقف شرباً ليوم كامل.' },
    optionRationales: [
      { en: 'no intake causes depletion, not overload or dilution', ar: 'غياب تناول يسبب استنزافاً لا فرط حمل أو تخفيفاً' },
      { en: 'Correct — dehydration concentrates sodium and reduces drug clearance renally', ar: 'صحيح — جفاف يركز صوديوماً ويقلل تصفية أدوية كلوياً معاً' },
      { en: 'poor intake and dehydration do not imply potassium excess', ar: 'تناول ضعيف وجفاف لا يعنيان فرط بوتاسيوم دم' },
      { en: 'infection hyperventilation pattern is not main combined risk', ar: 'نمط فرط تهوية عدوى ليس خطراً مشتركاً رئيسياً' },
    ],
  },
  'q-L02-031-11': {
    vignette: { en: 'Insulin treatment improves DKA while potassium falls sharply.', ar: 'علاج إنسولين يحسن حماضاً كيتونياً بينما بوتاسيوم ينخفض بشدة.' },
    optionRationales: [
      { en: 'fall is predictable treatment effect requiring replacement monitoring', ar: 'هبوط تأثير علاج متوقع يتطلب مراقبة تعويض بوتاسيوم' },
      { en: 'potassium shifts intracellularly; insulin does not destroy element', ar: 'بوتاسيوم يتحول داخل خلايا وإنسولين لا يدمر عنصراً' },
      { en: 'renal excretion continuing contributes, but shift dominates fall', ar: 'إخراج كلوي مستمر يساهم لكن تحول يهيمن هبوطاً' },
      { en: 'Correct — intracellular shift unmasks total-body deficit from osmotic diuresis', ar: 'صحيح — تحول داخل خلايا يكشف عجز جسم كلي من إدرار أسموزي' },
    ],
  },
  'q-L02-031-12': {
    vignette: { en: 'Breathless patient carries heart, kidney and diabetes diagnoses together.', ar: 'مريض ضيق نفس يحمل تشخيصات قلب وكلى وسكري معاً.' },
    optionRationales: [
      { en: 'Correct — combined assessment anticipates drug and fluid interactions safely', ar: 'صحيح — تقييم مشترك يتوقع تفاعلات أدوية وسوائل بأمان سريري' },
      { en: 'ignoring kidney and diabetes misses clearance and infection risks', ar: 'تجاهل كلى وسكري يفوت مخاطر تصفية وعدوى' },
      { en: 'large fluids may worsen heart failure pulmonary congestion', ar: 'سوائل كبيرة قد تفاقم احتقان رئوي فشل قلب' },
      { en: 'abruptly stopping cardiac drugs may destabilise heart failure', ar: 'إيقاف أدوية قلب فجأة قد يزعزع استقرار فشل قلب' },
    ],
  },
  // quiz-NV-L02-032 — Anatomy and Physiology Review, Exam Preparation and Safety Synthesis
  'q-L02-032-01': {
    vignette: { en: 'Electrolyte ranges revision: one belongs specifically to potassium.', ar: 'مراجعة نطاقات كهارل: واحد يخص بوتاسيوماً تحديداً بالدم.' },
    optionRationales: [
      { en: 'that range describes calcium in its customary units', ar: 'ذلك نطاق يصف كالسيوماً بوحداته المعتادة مخبرياً' },
      { en: 'that higher range belongs to serum sodium instead', ar: 'ذلك نطاق أعلى يخص صوديوم مصل بدلاً من بوتاسيوم' },
      { en: 'that range approximates bicarbonate, not potassium concentration', ar: 'ذلك نطاق يقارب بيكربونات لا تركيز بوتاسيوم مصل' },
      { en: 'Correct — potassium\'s narrow range reflects tight cardiac excitability control', ar: 'صحيح — نطاق بوتاسيوم ضيق يعكس ضبط استثارة قلب محكماً' },
    ],
  },
  'q-L02-032-02': {
    vignette: { en: 'Oliguria threshold is judged relative to adult body weight.', ar: 'عتبة قلة بول تحكم نسبة لوزن جسم بالغ.' },
    optionRationales: [
      { en: 'Correct — weight-based minimum identifies inadequate renal perfusion early clinically', ar: 'صحيح — حد أدنى وزني يحدد تروية كلوية غير كافية مبكراً سريرياً' },
      { en: 'that generous output is well above minimum acceptable', ar: 'ذلك نتاج سخي فوق حد أدنى مقبول بكثير' },
      { en: 'fixed tiny output ignores body size and perfusion needs', ar: 'نتاج ضئيل ثابت يتجاهل حجم جسم واحتياجات تروية' },
      { en: 'that high hourly output is polyuria territory, not minimum', ar: 'ذلك نتاج ساعي عال منطقة كثرة بول لا حد أدنى' },
    ],
  },
  'q-L02-032-03': {
    vignette: { en: 'Aspirated vomit preferentially enters one lung over other.', ar: 'قيء مستنشق يدخل تفضيلياً رئة واحدة دون أخرى تشريحياً.' },
    optionRationales: [
      { en: 'oesophagus continues to stomach, separate from bronchial tree', ar: 'مريء يستمر لمعدة منفصلاً عن شجرة قصبية هوائية' },
      { en: 'left lung size does not direct aspirate rightward', ar: 'حجم رئة يسرى لا يوجه شفطاً نحو يمين' },
      { en: 'alveolar count does not determine bronchial entry path', ar: 'عدد حويصلات لا يحدد مسار دخول قصبي للشفط' },
      { en: 'Correct — wider vertical right bronchus follows gravity for aspirate', ar: 'صحيح — قصبة يمنى أوسع عمودية تتبع جاذبية لمواد مستنشقة' },
    ],
  },
  'q-L02-032-04': {
    vignette: { en: 'Unresponsive non-breathing patient found; seconds matter most now.', ar: 'مريض غير مستجيب لا يتنفس وجد وثوانٍ تهم الآن.' },
    optionRationales: [
      { en: 'family notification follows resuscitation attempts and team activation', ar: 'إبلاغ عائلة يتبع محاولات إنعاش وتفعيل فريق طوارئ' },
      { en: 'documentation waits until circulation and breathing addressed first', ar: 'توثيق ينتظر حتى تعالج دورة وتنفس أولاً فوراً' },
      { en: 'medication review cannot oxygenate an apnoeic patient now', ar: 'مراجعة أدوية لا تؤكسج مريضاً متوقف تنفس الآن' },
      { en: 'Correct — calling help and resuscitation address immediate life threat', ar: 'صحيح — طلب مساعدة وإنعاش يعالجان تهديد حياة فورياً مباشرة' },
    ],
  },
  'q-L02-032-05': {
    vignette: { en: 'Exam preparation weeks ahead: choosing retention-proven study method.', ar: 'تحضير امتحان قبل أسابيع: اختيار طريقة مذاكرة مثبتة احتفاظاً.' },
    optionRationales: [
      { en: 'massed rereading feels familiar but retention fades quickly', ar: 'إعادة قراءة مكثفة تبدو مألوفة لكن احتفاظاً يتلاشى سريعاً' },
      { en: 'Correct — delayed retrieval practice strengthens memory more than rereading', ar: 'صحيح — تدرب استرجاع مؤجل يقوي ذاكرة أكثر من إعادة قراءة' },
      { en: 'highlighting everything distinguishes nothing and remains passive review', ar: 'تظليل كل شيء لا يميز شيئاً ويبقى مراجعة سلبية' },
      { en: 'cramming night before prevents spacing and consolidation benefits', ar: 'حشو ليلة قبل يمنع فوائد تباعد وتثبيت ذاكرة' },
    ],
  },
  'q-L02-032-06': {
    vignette: { en: 'Gluteal injection landmarking aims to avoid sciatic nerve.', ar: 'تحديد معالم حقن ألوي يهدف تجنب عصب وركي كبير.' },
    optionRationales: [
      { en: 'lower inner quadrant overlies sciatic nerve and vessels', ar: 'ربع سفلي داخلي يعلو عصباً وركياً وأوعية كبيرة' },
      { en: 'Correct — upper outer quadrant keeps needle away from sciatic nerve', ar: 'صحيح — ربع علوي خارجي يبقي إبرة بعيداً عن عصب وركي' },
      { en: 'centre risks nerve and vessels traversing buttock region', ar: 'مركز يخاطر عصباً وأوعية تعبر منطقة ألية عضلية' },
      { en: 'upper inner quadrant approaches sacral vessels and nerves', ar: 'ربع علوي داخلي يقترب أوعية وأعصاباً عجزية خطيرة' },
    ],
  },
  'q-L02-032-07': {
    vignette: { en: 'Atypical pain location delays appendicitis diagnosis in some patients.', ar: 'موضع ألم غير نموذجي يؤخر تشخيص التهاب زائدة ببعض مرضى.' },
    optionRationales: [
      { en: 'appendix position is anatomical variant, not digestion movement', ar: 'موضع زائدة متغير تشريحي لا حركة هضم أمعاء' },
      { en: 'Correct — retrocaecal or pelvic appendix shifts pain away classically', ar: 'صحيح — زائدة خلف أعور أو حوضية تحول ألماً عن نموذجي' },
      { en: 'appendiceal position varies considerably between individual patients anatomically', ar: 'موضع زائدة يتغير كثيراً بين مرضى أفراد تشريحياً' },
      { en: 'pain site follows inflamed appendix position in abdomen', ar: 'موضع ألم يتبع موضع زائدة ملتهبة في بطن' },
    ],
  },
  'q-L02-032-08': {
    vignette: { en: 'Acute hypoventilation gas: low pH, high carbon dioxide.', ar: 'غاز نقص تهوية حاد: حموضة منخفضة وثاني أكسيد كربون عالٍ.' },
    optionRationales: [
      { en: 'Correct — respiratory acidosis acute because bicarbonate barely compensated yet', ar: 'صحيح — حماض تنفسي حاد لأن بيكربونات بالكاد عوضت بعد' },
      { en: 'metabolic acidosis lowers bicarbonate primarily, not raises carbon dioxide', ar: 'حماض أيضي يخفض بيكربونات أولياً لا يرفع ثاني أكسيد كربون' },
      { en: 'respiratory alkalosis raises pH with low carbon dioxide', ar: 'قلاء تنفسي يرفع حموضة مع ثاني أكسيد كربون منخفض' },
      { en: 'metabolic alkalosis shows high pH and bicarbonate together', ar: 'قلاء أيضي يظهر حموضة وبيكربونات مرتفعتين معاً بالدم' },
    ],
  },
  'q-L02-032-09': {
    vignette: { en: 'Exam technique: absolute wording in options deserves suspicion.', ar: 'تقنية امتحان: صياغة مطلقة بخيارات تستحق شكاً نقدياً دائماً.' },
    optionRationales: [
      { en: 'Correct — context-dependent clinical care rarely permits always or never', ar: 'صحيح — رعاية سريرية معتمدة سياق نادراً تسمح دائماً أو أبداً' },
      { en: 'absolute claims are usually distractors, not correct answers', ar: 'ادعاءات مطلقة عادة مشتتات لا إجابات صحيحة موثوقة' },
      { en: 'absolutes make options brittle and easier to eliminate', ar: 'مطلقات تجعل خيارات هشة وأسهل استبعاداً بامتحان سريري' },
      { en: 'qualifiers and absolutes materially change option truth value', ar: 'مقيدات ومطلقات تغير جوهرياً قيمة صدق خيار امتحان' },
    ],
  },
  'q-L02-032-10': {
    vignette: { en: 'Scheduled drug due while patient reports new chest pain.', ar: 'دواء مجدول مستحق بينما مريض يبلغ ألم صدر جديداً.' },
    optionRationales: [
      { en: 'patient preference cannot triage possible cardiac emergency safely', ar: 'تفضيل مريض لا يفرز طارئ قلب محتملاً بأمان' },
      { en: 'timetable never outranks new life-threatening symptom assessment', ar: 'جدول مواعيد لا يتفوق أبداً تقييم عرض مهدد حياة جديد' },
      { en: 'Correct — chest pain assessment first; scheduled drug can wait', ar: 'صحيح — تقييم ألم صدر أولاً ودواء مجدول يستطيع انتظاراً' },
      { en: 'waiting next shift risks infarction progressing untreated hours', ar: 'انتظار وردية تالية يخاطر احتشاء يتقدم دون علاج ساعات' },
    ],
  },
  'q-L02-032-11': {
    vignette: { en: 'Mixed-system practice questions feel harder but teach discrimination.', ar: 'أسئلة تدرب أنظمة مختلطة تبدو أصعب لكن تعلم تمييزاً.' },
    optionRationales: [
      { en: 'interleaving demands details while choosing relevant system framework', ar: 'تشابك يتطلب تفاصيل أثناء اختيار إطار نظام ذي صلة' },
      { en: 'effortful discrimination is why interleaving works long-term', ar: 'تمييز جهدي سبب عمل تشابك طويل أمد تعليمياً' },
      { en: 'Correct — clinical questions require recognising leading system among alternatives', ar: 'صحيح — أسئلة سريرية تتطلب تعرف نظام قائد بين بدائل' },
      { en: 'no study method guarantees score without actual practice', ar: 'لا طريقة مذاكرة تضمن درجة دون تدرب فعلي' },
    ],
  },
  'q-L02-032-12': {
    vignette: { en: 'Haemolysed sample reports dangerously high potassium value today.', ar: 'عينة منحلة دم تبلغ قيمة بوتاسيوم عالية خطيرة اليوم.' },
    optionRationales: [
      { en: 'haemolysis may falsely raise result, but true hyperkalaemia possible', ar: 'انحلال قد يرفع نتيجة كاذباً لكن فرط بوتاسيوم حقيقي محتمل' },
      { en: 'calcium treatment needs assessment and ECG evidence first', ar: 'علاج كالسيوم يحتاج تقييماً ودليل تخطيط قلب أولاً' },
      { en: 'Correct — assess, ECG, report and repeat clean sample promptly', ar: 'صحيح — قيم وخطط قلباً وأبلغ وأعد عينة نظيفة بسرعة' },
      { en: 'delaying repeat until tomorrow risks fatal arrhythmia unnoticed', ar: 'تأخير إعادة حتى غد يخاطر اضطراب نظم قاتلاً دون ملاحظة' },
    ],
  },
  // quiz-NV-L03-001 — Introduction to Microbiology and the Microbial World
  'q-L03-001-01': {
    vignette: { en: 'An organism needs host machinery because it lacks ribosomes.', ar: 'كائن يحتاج آلات عائل لأنه يفتقر ريبوسومات خاصة به.' },
    optionRationales: [
      { en: 'protozoa are cellular eukaryotes with own metabolic machinery', ar: 'أوليات حقيقيات خلية خلوية بآلات أيض خاصة بها' },
      { en: 'bacteria are cells with ribosomes and independent metabolism', ar: 'بكتيريا خلايا بريبوسومات وأيض مستقل عن عائل' },
      { en: 'fungi are cellular organisms growing outside host cells', ar: 'فطريات كائنات خلوية تنمو خارج خلايا عائل مضيف' },
      { en: 'Correct — acellular viruses replicate only using host cell machinery', ar: 'صحيح — فيروسات لا خلوية تتكاثر فقط باستخدام آلات خلية عائل' },
    ],
  },
  'q-L03-001-02': {
    vignette: { en: 'Early antibiotic choice needs a rapid stain result today.', ar: 'اختيار مضاد حيوي مبكر يحتاج نتيجة صبغة سريعة اليوم.' },
    optionRationales: [
      { en: 'acid-fast staining targets mycobacteria specifically, not broad grouping', ar: 'صبغة مقاومة حمض تستهدف متفطرات تحديداً لا تجميعاً واسعاً' },
      { en: 'Correct — gram stain rapidly separates bacteria into broad treatment groups', ar: 'صحيح — صبغة غرام تفصل سريعاً بكتيريا لمجموعات علاج واسعة' },
      { en: 'culture sensitivity takes days, guiding later definitive therapy', ar: 'حساسية مزرعة تأخذ أياماً موجهة علاجاً نهائياً لاحقاً' },
      { en: 'serology detects antibody response, slower and indirect diagnostically', ar: 'مصليات تكشف استجابة أجسام مضادة أبطأ وغير مباشرة تشخيصياً' },
    ],
  },
  'q-L03-001-03': {
    vignette: { en: 'Skin bacteria multiply harmlessly on intact healthy skin surface.', ar: 'بكتيريا جلد تتكاثر بلا ضرر على سطح جلد سليم.' },
    optionRationales: [
      { en: 'tissue invasion with inflammation defines infection, not colonisation', ar: 'غزو نسيج مع التهاب يعرف عدوى لا استعماراً بكتيرياً' },
      { en: 'Correct — presence and multiplication without damage is colonisation precisely', ar: 'صحيح — وجود وتكاثر دون ضرر استعمار بدقة تعريف طبي' },
      { en: 'colonising flora persist normally despite immune surveillance daily', ar: 'نبيت مستعمر يستمر طبيعياً رغم مراقبة مناعية يومية' },
      { en: 'bacteria and fungi colonise; term is not virus-specific', ar: 'بكتيريا وفطريات تستعمر ومصطلح ليس خاصاً بفيروسات' },
    ],
  },
  'q-L03-001-04': {
    vignette: { en: 'Gut flora entering bloodstream triggers systemic inflammatory collapse.', ar: 'نبيت أمعاء داخل مجرى دم يحفز انهياراً التهابياً جهازياً.' },
    optionRationales: [
      { en: 'blood contains white cells; overwhelming response is problem', ar: 'دم يحتوي خلايا بيضاء واستجابة غامرة هي مشكلة' },
      { en: 'resistance varies; site change alone creates danger', ar: 'مقاومة تتغير وتغير موقع وحده يخلق خطراً جهازياً' },
      { en: 'Correct — normal flora become pathogens outside their balanced niche', ar: 'صحيح — نبيت طبيعي يصبح ممرضاً خارج موطنه المتوازن المعتاد' },
      { en: 'many gut organisms survive blood and cause bacteraemia', ar: 'كائنات أمعاء كثيرة تعيش دماً وتسبب تجرثم دم' },
    ],
  },
  'q-L03-001-05': {
    vignette: { en: 'Clean wound swab grows normal skin Staphylococcus epidermidis.', ar: 'مسحة جرح نظيف تنمي مكورات عنقودية بشرية طبيعية جلدية.' },
    optionRationales: [
      { en: 'Correct — clean appearance plus skin flora suggests colonisation or contamination', ar: 'صحيح — مظهر نظيف مع نبيت جلد يشير استعماراً أو تلوثاً' },
      { en: 'culture alone without signs does not prove infection', ar: 'مزرعة وحدها دون علامات لا تثبت عدوى جرح' },
      { en: 'skin organism growth is expected possibility, not automatic error', ar: 'نمو كائن جلد احتمال متوقع لا خطأ تلقائي مختبر' },
      { en: 'isolation decisions follow organism and transmission risk assessment', ar: 'قرارات عزل تتبع تقييم كائن وخطر انتقال عدوى' },
    ],
  },
  'q-L03-001-06': {
    vignette: { en: 'Febrile patient culture negative after antibiotics started yesterday.', ar: 'مريض محموم مزرعته سلبية بعد بدء مضادات حيوية أمس.' },
    optionRationales: [
      { en: 'cultures remain valuable despite occasional false negative results', ar: 'مزارع تبقى قيمة رغم نتائج سلبية كاذبة أحياناً' },
      { en: 'fastidious organisms and prior antibiotics can prevent growth', ar: 'كائنات صعبة ومضادات سابقة قد تمنع نمو مزرعة' },
      { en: 'Correct — pre-sampling antibiotics suppress organisms below culture detection threshold', ar: 'صحيح — مضادات قبل عينة تثبط كائنات تحت عتبة كشف مزرعة' },
      { en: 'bacterial cultures also turn negative for many reasons', ar: 'مزارع بكتيرية تصبح سلبية أيضاً لأسباب كثيرة مختلفة' },
    ],
  },
  'q-L03-001-07': {
    vignette: { en: 'Diarrhoea outbreak: alcohol rub insufficient for one organism.', ar: 'تفش إسهال: فرك كحول غير كاف لكائن واحد محدد.' },
    optionRationales: [
      { en: 'Correct — spores resist alcohol; washing mechanically removes them effectively', ar: 'صحيح — أبواغ تقاوم كحولاً وغسل يزيلها ميكانيكياً بفعالية كبيرة' },
      { en: 'influenza virus is inactivated by alcohol-based hand rub', ar: 'فيروس إنفلونزا يبطل بفرك يد كحولي الأساس فعال' },
      { en: 'staphylococci are vegetative bacteria killed by alcohol rub', ar: 'مكورات عنقودية بكتيريا خضرية يقتلها فرك كحول يد' },
      { en: 'E. coli vegetative cells are alcohol-susceptible on hands', ar: 'خلايا إشريكية قولونية خضرية حساسة كحولاً على أيدي' },
    ],
  },
  'q-L03-001-08': {
    vignette: { en: 'Suspected pulmonary tuberculosis admission needs airborne isolation planning.', ar: 'دخول سل رئوي مشتبه يحتاج تخطيط عزل هوائي صارم.' },
    optionRationales: [
      { en: 'sharing room exposes respiratory patient to airborne nuclei', ar: 'مشاركة غرفة تعرض مريض تنفس لنوى هوائية معدية' },
      { en: 'curtain cannot contain airborne droplet nuclei travelling currents', ar: 'ستارة لا تحتوي نوى قطيرات هوائية تسافر تيارات هواء' },
      { en: 'Correct — negative pressure, respirator and closed door contain airborne spread', ar: 'صحيح — ضغط سلبي وجهاز تنفس وباب مغلق يحتوي انتشاراً هوائياً' },
      { en: 'infectiousness persists initially despite starting antituberculous antibiotics today', ar: 'عدوى تستمر مبدئياً رغم بدء مضادات سل اليوم' },
    ],
  },
  'q-L03-001-09': {
    vignette: { en: 'Antibiotic stewardship rounds question every unnecessary prescription dose.', ar: 'جولات إشراف مضادات تسائل كل جرعة وصفة غير ضرورية.' },
    optionRationales: [
      { en: 'antibiotics exert powerful selection pressure on bacterial populations', ar: 'مضادات تمارس ضغط انتقاء قوياً على مجتمعات بكتيرية' },
      { en: 'allergy is possible but not inevitable every dose', ar: 'حساسية محتملة لكن غير حتمية كل جرعة مضاد' },
      { en: 'antibiotics do not immunise patients against future infections', ar: 'مضادات لا تحصن مرضى ضد عدوى مستقبلية لاحقة' },
      { en: 'Correct — resistant survivors multiply while normal flora are disrupted', ar: 'صحيح — ناجون مقاومون يتكاثرون بينما نبيت طبيعي يضطرب بشدة' },
    ],
  },
  'q-L03-001-10': {
    vignette: { en: 'Respiratory outbreak needs pathogen identification within hours today.', ar: 'تفش تنفسي يحتاج تعرف ممرض خلال ساعات اليوم بسرعة.' },
    optionRationales: [
      { en: 'Gram stain shows morphology, not amplified genetic identity', ar: 'صبغة غرام تظهر شكلاً لا هوية جينية مضخمة' },
      { en: 'Correct — pCR amplifies pathogen DNA or RNA rapidly for detection', ar: 'صحيح — PCR يضخم DNA أو RNA ممرض سريعاً للكشف' },
      { en: 'antibody serology lags infection and identifies host response', ar: 'مصليات أجسام مضادة تتخلف عدوى وتحدد استجابة عائل' },
      { en: 'anaerobic culture needs growth time beyond hours usually', ar: 'مزرعة لاهوائية تحتاج وقت نمو يتجاوز ساعات عادة' },
    ],
  },
  'q-L03-001-11': {
    vignette: { en: 'Two ward patients grow same unusual organism this week.', ar: 'مريضا جناح ينميان كائناً غير معتاد نفسه هذا أسبوع.' },
    optionRationales: [
      { en: 'antibiotic changes require prescriber; cluster reporting is priority', ar: 'تغييرات مضاد تتطلب واصفاً وإبلاغ عنقود أولوية تمريض' },
      { en: 'waiting third case lets possible outbreak spread further', ar: 'انتظار حالة ثالثة يترك تفشياً محتملاً ينتشر أكثر' },
      { en: 'linked unusual organisms demand investigation, not dismissal assumption', ar: 'كائنات غير معتادة مرتبطة تتطلب تحقيقاً لا افتراض تجاهل' },
      { en: 'Correct — early cluster report lets infection control trace transmission', ar: 'صحيح — إبلاغ عنقود مبكر يسمح مكافحة عدوى تتبع انتقال' },
    ],
  },
  'q-L03-001-12': {
    vignette: { en: 'Blood culture drawn through old line grows skin flora.', ar: 'مزرعة دم مسحوبة عبر خط قديم تنمي نبيت جلد.' },
    optionRationales: [
      { en: 'Correct — line biofilm organisms contaminate sample mimicking bloodstream infection', ar: 'صحيح — كائنات غشاء حيوي خط تلوث عينة محاكية عدوى مجرى دم' },
      { en: 'contaminated lines often grow organisms, falsely positive cultures', ar: 'خطوط ملوثة تنمي كائنات غالباً مزارع إيجابية كاذبة' },
      { en: 'line samples culture readily; interpretation is misleading part', ar: 'عينات خط تزرع بسهولة وتفسير هو جزء مضلل' },
      { en: 'sampling route does not alter patient antibody levels', ar: 'طريق عينة لا يغير مستويات أجسام مضادة مريض' },
    ],
  },
  // quiz-NV-L03-002 — Bacterial Cell Structure and Classification
  'q-L03-002-01': {
    vignette: { en: 'Osmotic pressure threatens bacterium without rigid protective layer.', ar: 'ضغط أسموزي يهدد بكتيريا دون طبقة واقية صلبة خارجية.' },
    optionRationales: [
      { en: 'capsule evades phagocytosis; shape comes from cell wall', ar: 'محفظة تتهرب بلعمة وشكل يأتي من جدار خلية' },
      { en: 'Correct — peptidoglycan wall maintains shape resisting osmotic bursting forces', ar: 'صحيح — جدار ببتيدوغليكان يحافظ شكلاً مقاوماً قوى انفجار أسموزية' },
      { en: 'plasmid carries extra genes, not structural shape support', ar: 'بلازميد يحمل جينات إضافية لا دعم شكل هيكلي' },
      { en: 'flagellum provides motility, not rigidity or shape', ar: 'سوط يوفر حركة لا صلابة أو شكل خلية' },
    ],
  },
  'q-L03-002-02': {
    vignette: { en: 'Purple cocci remain after Gram stain decolouriser step.', ar: 'مكورات بنفسجية تبقى بعد خطوة مزيل لون صبغة غرام.' },
    optionRationales: [
      { en: 'capsule is not what traps crystal violet dye', ar: 'محفظة ليست ما يحبس صبغة بنفسج بلوري مخبرية' },
      { en: 'Gram positives lack outer membrane absorbing iodine complex', ar: 'إيجابيات غرام تفتقر غشاء خارجياً يمتص مركب يود' },
      { en: 'bacteria possess cell membrane beneath their thick wall', ar: 'بكتيريا تمتلك غشاء خلية تحت جدارها السميك الخارجي' },
      { en: 'Correct — thick peptidoglycan dehydrates trapping crystal violet iodine complex', ar: 'صحيح — ببتيدوغليكان سميك يجف حابساً مركب بنفسج بلوري يود' },
    ],
  },
  'q-L03-002-03': {
    vignette: { en: 'Gram-negative sepsis collapse follows bacterial cell death release.', ar: 'انهيار إنتان سالب غرام يتبع إطلاق موت خلايا بكتيرية.' },
    optionRationales: [
      { en: 'Correct — outer-membrane lipopolysaccharide triggers fever, vasodilation and shock', ar: 'صحيح — عديد سكاريد دهني غشاء خارجي يحفز حرارة وتوسع أوعية وصدمة' },
      { en: 'peptidoglycan is thin in gram negatives, not endotoxin', ar: 'ببتيدوغليكان رقيق بسالبات غرام لا سم داخلي رئيسي' },
      { en: 'capsule polysaccharide aids immune evasion, not endotoxic shock', ar: 'عديد سكاريد محفظة يساعد تهرباً مناعياً لا صدمة سم داخلي' },
      { en: 'flagellar protein drives motility and immune recognition instead', ar: 'بروتين سوطي يقود حركة وتعرفاً مناعياً بدلاً من ذلك' },
    ],
  },
  'q-L03-002-04': {
    vignette: { en: 'Microscopy report describes rod-shaped bacteria in the specimen.', ar: 'تقرير مجهر يصف بكتيريا عصوية شكل بعينة مختبر مرسلة.' },
    optionRationales: [
      { en: 'spirochaetes are spiral organisms, not straight rods morphologically', ar: 'ملتويات كائنات حلزونية لا عصيات مستقيمة شكلاً مجهرياً' },
      { en: 'cocci are spherical bacteria, sometimes chains or clusters', ar: 'مكورات بكتيريا كروية أحياناً سلاسل أو عناقيد مجهرية' },
      { en: 'vibrios are curved comma-shaped rods, distinct category', ar: 'ضمات عصيات منحنية فاصلة الشكل فئة مميزة تصنيفياً' },
      { en: 'Correct — bacilli terminology specifically denotes rod-shaped bacterial cells', ar: 'صحيح — مصطلح عصيات يدل تحديداً خلايا بكتيرية عصوية شكل' },
    ],
  },
  'q-L03-002-05': {
    vignette: { en: 'Deep abscess specimen travels exposed to air in plain pot.', ar: 'عينة خراج عميق تسافر معرضة هواء بوعاء عادي بسيط.' },
    optionRationales: [
      { en: 'oxygen kills anaerobes, reducing rather than increasing growth', ar: 'أكسجين يقتل لاهوائيات مقللاً لا زائداً نمو مزرعة' },
      { en: 'Correct — obligate anaerobes die in air causing false negatives', ar: 'صحيح — لاهوائيات إجبارية تموت هواء مسببة سلبيات كاذبة مزرعة' },
      { en: 'air exposure does not create antibiotic resistance genes', ar: 'تعرض هواء لا يخلق جينات مقاومة مضادات حيوية' },
      { en: 'correct anaerobic transport protects organisms from oxygen toxicity', ar: 'نقل لاهوائي صحيح يحمي كائنات من سمية أكسجين' },
    ],
  },
  'q-L03-002-06': {
    vignette: { en: 'Waxy mycobacteria resist ordinary Gram staining procedures badly.', ar: 'متفطرات شمعية تقاوم إجراءات صبغة غرام عادية بشدة كبيرة.' },
    optionRationales: [
      { en: 'E. coli stains readily as gram-negative rod bacteria', ar: 'إشريكية قولونية تصبغ بسهولة عصيات سالبة غرام بكتيرية' },
      { en: 'staphylococci stain gram-positive cocci in clusters reliably', ar: 'مكورات عنقودية تصبغ مكورات إيجابية غرام عناقيد بموثوقية' },
      { en: 'Correct — mycolic acid wall requires acid-fast staining technique', ar: 'صحيح — جدار حمض ميكوليك يتطلب تقنية صبغة مقاومة حمض' },
      { en: 'streptococci stain gram-positive cocci in chains readily', ar: 'مكورات عقدية تصبغ مكورات إيجابية غرام سلاسل بسهولة' },
    ],
  },
  'q-L03-002-07': {
    vignette: { en: 'Sensitivity report says intermediate for the chosen antibiotic.', ar: 'تقرير حساسية يقول متوسط لمضاد حيوي مختار علاجياً.' },
    optionRationales: [
      { en: 'intermediate is uncertain, not certain treatment failure category', ar: 'متوسط غير مؤكد لا فئة فشل علاج مؤكد' },
      { en: 'Correct — higher exposure or site concentration may achieve efficacy', ar: 'صحيح — تعرض أعلى أو تركيز موقع قد يحقق فعالية' },
      { en: 'fully sensitive is separate category from intermediate result', ar: 'حساس كلياً فئة منفصلة عن نتيجة متوسطة مخبرية' },
      { en: 'intermediate is valid interpretive category guiding prescriber decisions', ar: 'متوسط فئة تفسيرية صالحة توجه قرارات واصف علاج' },
    ],
  },
  'q-L03-002-08': {
    vignette: { en: 'Urine culture grows three organisms in mixed numbers.', ar: 'مزرعة بول تنمي ثلاثة كائنات بأعداد مختلطة متنوعة بالعينة.' },
    optionRationales: [
      { en: 'bacteraemia is bloodstream infection, not mixed urine growth', ar: 'تجرثم دم عدوى مجرى دم لا نمو بول مختلط' },
      { en: 'true polymicrobial urinary infection is uncommon explanation here', ar: 'عدوى بولية متعددة ميكروبات حقيقية تفسير غير شائع هنا' },
      { en: 'collection contamination is likelier than repeated laboratory error', ar: 'تلوث جمع أرجح من خطأ مختبر متكرر كل مرة' },
      { en: 'Correct — mixed skin flora suggests contamination during specimen collection', ar: 'صحيح — نبيت جلد مختلط يشير تلوثاً أثناء جمع عينة' },
    ],
  },
  'q-L03-002-09': {
    vignette: { en: 'Antibiotic blocks bacterial protein synthesis sparing human ribosomes.', ar: 'مضاد يحجب تصنيع بروتين بكتيري محفوظاً ريبوسومات بشرية خلايا.' },
    optionRationales: [
      { en: 'Correct — structural ribosome difference permits selective antibiotic binding safely', ar: 'صحيح — فرق ريبوسوم هيكلي يسمح ارتباط مضاد انتقائياً بأمان' },
      { en: 'human cells possess ribosomes for their protein synthesis', ar: 'خلايا بشرية تمتلك ريبوسومات لتصنيع بروتينها الخاص بها' },
      { en: 'bacterial ribosomes are intracellular, reached by penetrating antibiotics', ar: 'ريبوسومات بكتيرية داخل خلية تصلها مضادات مخترقة أغشية' },
      { en: 'selectivity exists precisely because human ribosomes differ structurally', ar: 'انتقائية توجد تحديداً لأن ريبوسومات بشرية تختلف هيكلياً' },
    ],
  },
  'q-L03-002-10': {
    vignette: { en: 'Suspected C. difficile diarrhoea starts contact precautions immediately.', ar: 'إسهال مطثية عسيرة مشتبه يبدأ احتياطات تلامس فوراً بالجناح.' },
    optionRationales: [
      { en: 'mask alone does not stop spore contact transmission', ar: 'قناع وحده لا يوقف انتقال أبواغ بالتلامس المباشر' },
      { en: 'alcohol does not kill spores; washing removes them', ar: 'كحول لا يقتل أبواغاً وغسل يزيلها ميكانيكياً بفعالية' },
      { en: 'Correct — gloves, gown and soap-water washing interrupt spore spread', ar: 'صحيح — قفازات ورداء وغسل ماء صابون يقطع انتشار أبواغ' },
      { en: 'precautions begin on suspicion, not after culture confirmation', ar: 'احتياطات تبدأ اشتباهاً لا بعد تأكيد مزرعة مخبرية' },
    ],
  },
  'q-L03-002-11': {
    vignette: { en: 'Gram report pairing quiz checks organism morphology knowledge.', ar: 'اختبار اقتران تقرير غرام يفحص معرفة شكل كائنات دقيقة.' },
    optionRationales: [
      { en: 'streptococci are gram-positive cocci, typically in chains', ar: 'مكورات عقدية مكورات إيجابية غرام عادة بسلاسل' },
      { en: 'E. coli is gram-negative rod, not positive', ar: 'إشريكية قولونية عصية سالبة غرام لا إيجابية صبغة' },
      { en: 'Correct — staphylococci cluster as gram-positive cocci under microscope', ar: 'صحيح — مكورات عنقودية تتجمع مكورات إيجابية غرام تحت مجهر' },
      { en: 'neisseriae are gram-negative diplococci, not positive bacilli', ar: 'نيسريات مكورات مزدوجة سالبة غرام لا عصيات إيجابية' },
    ],
  },
  'q-L03-002-12': {
    vignette: { en: 'Culture sensitivity permits narrowing broad antibiotic therapy safely.', ar: 'حساسية مزرعة تسمح تضييق علاج مضاد واسع بأمان سريري.' },
    optionRationales: [
      { en: 'Correct — nurse surfaces result; prescriber decides narrowing therapy order', ar: 'صحيح — ممرض يبرز نتيجة وواصف يقرر أمر تضييق علاج' },
      { en: 'stopping prescribed antibiotic independently exceeds nursing authority scope', ar: 'إيقاف مضاد موصوف مستقلاً يتجاوز نطاق سلطة تمريض' },
      { en: 'ignoring sensitivity prolongs resistance pressure and side effects', ar: 'تجاهل حساسية يطيل ضغط مقاومة وآثاراً جانبية دوائية' },
      { en: 'doubling dose increases toxicity without stewardship benefit whatsoever', ar: 'مضاعفة جرعة تزيد سمية دون فائدة إشراف مضادات إطلاقاً' },
    ],
  },
};
