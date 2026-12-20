/**
 * Phase 117 question depth, batch 117 — quiz-NV-L02-023 (Urine Formation: Filtration, Reabsorption and Secretion), quiz-NV-L02-024 (The Digestive System: Organs and the Process of Digestion), quiz-NV-L02-025 (Absorption of Nutrients and the Role of the Liver), quiz-NV-L02-026 (The Endocrine System: Hormones and Gland Function), quiz-NV-L02-027 (The Pancreas, Blood Glucose and Diabetes Physiology), quiz-NV-L02-028 (The Reproductive System: Male and Female Anatomy).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH117_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L02-023 — Urine Formation: Filtration, Reabsorption and Secretion
  'q-L02-023-01': {
    vignette: { en: 'A student compares daily filtrate volume with daily urine volume.', ar: 'طالب يقارن حجم رشاحة يومي بحجم بول يومي عند إنسان.' },
    optionRationales: [
      { en: 'that far exceeds what glomerular filtration produces each day', ar: 'هذا يتجاوز بكثير ما ينتجه ترشيح كبيبي كل يوم' },
      { en: 'that approximates final urine, not filtrate before reabsorption', ar: 'هذا يقارب بولاً نهائياً لا رشاحة قبل إعادة امتصاص' },
      { en: 'that understates filtration by roughly tenfold in healthy adults', ar: 'هذا يقلل ترشيحاً بنحو عشرة أضعاف عند بالغين أصحاء' },
      { en: 'Correct — vast filtrate volume is almost entirely reabsorbed before excretion', ar: 'صحيح — حجم رشاحة ضخم يعاد امتصاصه تقريباً كله قبل إخراج' },
    ],
  },
  'q-L02-023-02': {
    vignette: { en: 'Protein appearing in urine raises concern about the glomerular barrier.', ar: 'ظهور بروتين بالبول يثير قلقاً بشأن حاجز كبيبة الكلى.' },
    optionRationales: [
      { en: 'urea is small and filters freely into Bowman\'s capsule', ar: 'يوريا صغيرة وترشح بحرية إلى محفظة بومان الكلوية' },
      { en: 'glucose filters freely, then proximal tubule reabsorbs it', ar: 'جلوكوز يرشح بحرية ثم تعيد أنبوبة قريبة امتصاصه' },
      { en: 'sodium is a small ion passing the barrier easily', ar: 'صوديوم أيون صغير يعبر حاجزاً بسهولة كبيرة جداً' },
      { en: 'Correct — large albumin is normally held back by size and charge', ar: 'صحيح — ألبومين كبير يحتجزه عادة حجم وشحنة حاجز كبيبي' },
    ],
  },
  'q-L02-023-03': {
    vignette: { en: 'Uncontrolled diabetes spills glucose into urine once carriers saturate.', ar: 'سكري غير منضبط يسكب جلوكوزاً بالبول عندما تتشبع نواقل أنبوبية.' },
    optionRationales: [
      { en: 'Correct — at this level tubular glucose carriers become saturated', ar: 'صحيح — عند هذا مستوى تتشبع نواقل جلوكوز أنبوبية كلوية' },
      { en: 'that low level is hypoglycaemia, far below renal threshold', ar: 'ذلك مستوى منخفض نقص سكر أقل بكثير من عتبة كلوية' },
      { en: 'normal fasting levels are fully reabsorbed without urinary spill', ar: 'مستويات صيام طبيعية يعاد امتصاصها كلياً دون انسكاب بولي' },
      { en: 'spill begins well before glucose climbs that extremely high', ar: 'انسكاب يبدأ قبل صعود جلوكوز لذلك ارتفاع شديد بكثير' },
    ],
  },
  'q-L02-023-04': {
    vignette: { en: 'Dehydration concentrates urine through collecting-duct water channels opening.', ar: 'جفاف يركز بولاً عبر فتح قنوات ماء بقناة جامعة.' },
    optionRationales: [
      { en: 'atrial peptide promotes sodium and water loss instead', ar: 'ببتيد أذيني يعزز فقد صوديوم وماء بدلاً من احتجازهما' },
      { en: 'aldosterone mainly retains sodium; water follows secondarily elsewhere', ar: 'ألدوستيرون يحتجز صوديوماً أساساً وماء يتبعه ثانوياً بمكان آخر' },
      { en: 'Correct — antidiuretic hormone inserts aquaporins so water leaves collecting duct', ar: 'صحيح — هرمون مضاد إدرار يدخل أكوابورينات فيغادر ماء قناة جامعة' },
      { en: 'parathyroid hormone regulates calcium, not collecting-duct water permeability', ar: 'هرمون جار درقية ينظم كالسيوماً لا نفاذية ماء قناة جامعة' },
    ],
  },
  'q-L02-023-05': {
    vignette: { en: 'A powerful diuretic blocks salt transport in the ascending limb.', ar: 'مدر قوي يحجب نقل ملح بالطرف الصاعد لحلقة هنلي.' },
    optionRationales: [
      { en: 'thiazides act further along, in the distal convoluted tubule', ar: 'ثيازيدات تعمل أبعد، بالأنبوبة الملتوية البعيدة في النفرون' },
      { en: 'Correct — loop diuretics block the thick ascending limb cotransporter', ar: 'صحيح — مدرات حلقة تحجب ناقلاً مشتركاً بطرف صاعد سميك' },
      { en: 'potassium-sparing agents act at collecting duct aldosterone pathways', ar: 'عوامل حافظة بوتاسيوم تعمل بمسارات ألدوستيرون قناة جامعة' },
      { en: 'osmotic agents drag water throughout tubule without that blockade', ar: 'عوامل أسموزية تجر ماء عبر أنبوبة دون ذلك حجب' },
    ],
  },
  'q-L02-023-06': {
    vignette: { en: 'Leg cramps follow weeks of loop-diuretic therapy for heart failure.', ar: 'تشنجات ساق تتبع أسابيع علاج مدر حلقة لفشل قلب.' },
    optionRationales: [
      { en: 'Correct — extra distal sodium delivery drives potassium secretion into urine', ar: 'صحيح — توصيل صوديوم بعيد إضافي يقود إفراز بوتاسيوم بالبول' },
      { en: 'cramps come from electrolyte loss, not direct muscle damage', ar: 'تشنجات تأتي من فقد كهارل لا ضرر عضلات مباشر' },
      { en: 'timing and known drug effect make coincidence unlikely here', ar: 'توقيت وتأثير دواء معروف يجعلان صدفة غير مرجحة هنا' },
      { en: 'loop diuretics waste potassium; retention is the opposite', ar: 'مدرات حلقة تهدر بوتاسيوماً واحتجازه هو عكس تماماً' },
    ],
  },
  'q-L02-023-07': {
    vignette: { en: 'Concentrated urine accompanies diluted serum sodium in SIADH.', ar: 'بول مركز يرافق صوديوم مصل مخففاً بمتلازمة إفراز هرمون مضاد إدرار.' },
    optionRationales: [
      { en: 'urine is concentrated, not wasting large sodium amounts', ar: 'بول مركز لا يهدر كميات صوديوم كبيرة بالجسم' },
      { en: 'Correct — retained water dilutes sodium while urine stays inappropriately concentrated', ar: 'صحيح — ماء محتجَز يخفف صوديوماً بينما بول يبقى مركزاً بشكل غير مناسب' },
      { en: 'aldosterone excess retains sodium and raises blood pressure', ar: 'زيادة ألدوستيرون تحتجز صوديوماً وترفع ضغط دم شرياني' },
      { en: 'dehydration concentrates serum sodium, opposite of this picture', ar: 'جفاف يركز صوديوم مصل عكس هذه صورة سريرية' },
    ],
  },
  'q-L02-023-08': {
    vignette: { en: 'Penicillin disappears from blood faster than filtration predicts.', ar: 'بنسلين يختفي من دم أسرع مما يتنبأ ترشيح وحده.' },
    optionRationales: [
      { en: 'back-diffusion would return drug to blood, slowing clearance', ar: 'انتشار راجع يعيد دواء لدم فيبطئ تصفيته كلوية' },
      { en: 'complete reabsorption would prevent urinary excretion almost entirely', ar: 'إعادة امتصاص كاملة تمنع إخراجاً بولياً تقريباً كلياً' },
      { en: 'protein-bound drug cannot filter; that slows, not speeds', ar: 'دواء مرتبط بروتين لا يرشح وهذا يبطئ لا يسرع' },
      { en: 'Correct — tubular secretion adds drug beyond filtered amount each pass', ar: 'صحيح — إفراز أنبوبي يضيف دواء فوق كمية مرشحة كل مرة' },
    ],
  },
  'q-L02-023-09': {
    vignette: { en: 'Vomiting for two days leaves scant, dark, concentrated urine.', ar: 'قيء ليومين يترك بولاً قليلاً داكناً مركزاً بالمريض.' },
    optionRationales: [
      { en: 'Correct — antidiuretic hormone rises and kidney conserves water appropriately', ar: 'صحيح — هرمون مضاد إدرار يرتفع وكلى تحفظ ماء بشكل مناسب' },
      { en: 'concentrated urine proves concentrating ability is working well', ar: 'بول مركز يثبت قدرة تركيز تعمل جيداً هنا' },
      { en: 'diabetes insipidus produces large volumes of dilute urine', ar: 'سكري كاذب ينتج كميات كبيرة بول مخفف جداً' },
      { en: 'overhydration would produce plentiful dilute urine, not scant', ar: 'فرط إماهة ينتج بولاً مخففاً وفيراً لا قليلاً مركزاً' },
    ],
  },
  'q-L02-023-10': {
    vignette: { en: 'A student traces one drop of filtrate through the nephron.', ar: 'طالب يتتبع قطرة رشاحة واحدة عبر نفرون كلية إنسان.' },
    optionRationales: [
      { en: 'proximal tubule comes before loop, distal after loop', ar: 'أنبوبة قريبة قبل حلقة وبعيدة بعد حلقة هنلي' },
      { en: 'Correct — capsule, proximal, loop, distal, then collecting duct sequentially', ar: 'صحيح — محفظة فقريبة فحلقة فبعيدة ثم قناة جامعة بالتتابع' },
      { en: 'filtrate begins in Bowman\'s capsule, not proximal tubule', ar: 'رشاحة تبدأ بمحفظة بومان لا بأنبوبة قريبة كلوية' },
      { en: 'that reverses flow; collecting duct is the final segment', ar: 'هذا يعكس تدفقاً وقناة جامعة هي مقطع أخير' },
    ],
  },
  'q-L02-023-11': {
    vignette: { en: 'Shock drops blood pressure and urine output almost stops.', ar: 'صدمة تخفض ضغط دم ونتاج بول يتوقف تقريباً كلياً.' },
    optionRationales: [
      { en: 'antidiuretic hormone actually rises during shock and hypovolaemia', ar: 'هرمون مضاد إدرار يرتفع فعلياً أثناء صدمة ونقص حجم' },
      { en: 'sodium reabsorption changes cannot explain filtration collapse here', ar: 'تغيرات إعادة امتصاص صوديوم لا تفسر انهيار ترشيح هنا' },
      { en: 'Correct — below autoregulatory range, glomerular pressure and filtration fall', ar: 'صحيح — تحت نطاق تنظيم ذاتي ينخفض ضغط كبيبة وترشيحها' },
      { en: 'barrier rupture would leak blood and protein, not simply oliguria', ar: 'تمزق حاجز يسرب دماً وبروتيناً لا قلة بول فقط' },
    ],
  },
  'q-L02-023-12': {
    vignette: { en: 'A thiazide patient develops unexpectedly high serum calcium.', ar: 'مريض ثيازيد يصاب بكالسيوم مصل عالٍ بشكل غير متوقع.' },
    optionRationales: [
      { en: 'gut absorption is vitamin D driven, not thiazide driven', ar: 'امتصاص أمعاء يقوده فيتامين د لا ثيازيد دوائي' },
      { en: 'bone release is parathyroid hormone\'s action, not thiazides\'', ar: 'إطلاق عظام فعل هرمون جار درقية لا ثيازيدات' },
      { en: 'Correct — enhanced distal reabsorption leaves less calcium in urine', ar: 'صحيح — إعادة امتصاص بعيدة معززة تترك كالسيوماً أقل بالبول' },
      { en: 'vitamin D metabolism is not thiazides\' calcium mechanism', ar: 'أيض فيتامين د ليس آلية كالسيوم ثيازيدات دوائية' },
    ],
  },
  // quiz-NV-L02-024 — The Digestive System: Organs and the Process of Digestion
  'q-L02-024-01': {
    vignette: { en: 'Chewing bread slowly, it begins tasting faintly sweet.', ar: 'مضغ خبز ببطء يبدأ طعمه حلواً بشكل خفيف.' },
    optionRationales: [
      { en: 'stomach acid stops amylase; starch digestion began earlier', ar: 'حمض معدة يوقف أميليز وهضم نشا بدأ قبلها' },
      { en: 'Correct — salivary amylase starts starch breakdown during chewing itself', ar: 'صحيح — أميليز لعابي يبدأ تفكيك نشا أثناء مضغ نفسه' },
      { en: 'bile emulsifies fat; it contains no starch enzyme', ar: 'عصارة صفراوية تستحلب دهناً ولا تحتوي إنزيم نشا' },
      { en: 'colonic bacteria ferment residue, far downstream from start', ar: 'بكتيريا قولون تخمر بقايا بعيداً جداً عن بداية هضم' },
    ],
  },
  'q-L02-024-02': {
    vignette: { en: 'Autoimmune stomach damage eventually causes vitamin B12 deficiency anaemia.', ar: 'ضرر معدة مناعي ذاتي يسبب أخيراً فقر دم نقص فيتامين ب12.' },
    optionRationales: [
      { en: 'Correct — parietal cells make acid and intrinsic factor together', ar: 'صحيح — خلايا جدارية تصنع حمضاً وعاملاً داخلياً معاً بالمعدة' },
      { en: 'chief cells secrete pepsinogen for protein digestion instead', ar: 'خلايا رئيسية تفرز ببسينوجين لهضم بروتين بدلاً من ذلك' },
      { en: 'colonic goblet cells make mucus, not intrinsic factor', ar: 'خلايا قولون كأسية تصنع مخاطاً لا عاملاً داخلياً' },
      { en: 'pancreatic acinar cells make digestive enzymes, not intrinsic factor', ar: 'خلايا بنكرياس عنبية تصنع إنزيمات هضم لا عاملاً داخلياً' },
    ],
  },
  'q-L02-024-03': {
    vignette: { en: 'Ileal Crohn disease leads to macrocytic anaemia over time.', ar: 'داء كرون لفائفي يؤدي لفقر دم كبير خلايا عبر زمن.' },
    optionRationales: [
      { en: 'colon absorbs water and salts, not B12 complex', ar: 'قولون يمتص ماء وأملاحاً لا مركب فيتامين ب12' },
      { en: 'duodenum absorbs iron and calcium mainly, not B12', ar: 'اثنا عشر يمتص حديداً وكالسيوماً أساساً لا فيتامين ب12' },
      { en: 'stomach releases B12 from food but cannot absorb it', ar: 'معدة تحرر ب12 من طعام لكن لا تمتصه' },
      { en: 'Correct — terminal ileum receptors capture intrinsic factor-B12 complex specifically', ar: 'صحيح — مستقبلات لفائفي طرفي تلتقط مركب عامل داخلي وب12 تحديداً' },
    ],
  },
  'q-L02-024-04': {
    vignette: { en: 'Fatty food digestion improves when bile reaches the duodenum.', ar: 'هضم طعام دهني يتحسن عندما تصل عصارة صفراوية لاثنا عشر.' },
    optionRationales: [
      { en: 'pancreatic bicarbonate neutralises acid, not bile salts themselves', ar: 'بيكربونات بنكرياس تعادل حمضاً لا أملاح صفراء نفسها' },
      { en: 'proteases break protein; bile contains no digestive enzymes', ar: 'بروتيازات تفكك بروتيناً وصفراء لا تحتوي إنزيمات هضم' },
      { en: 'colon absorbs water; bile acts upstream in duodenum', ar: 'قولون يمتص ماء وصفراء تعمل قبلها باثنا عشر' },
      { en: 'Correct — bile salts split fat globules, expanding lipase surface area', ar: 'صحيح — أملاح صفراء تقسم كريات دهن فتوسع مساحة سطح ليباز' },
    ],
  },
  'q-L02-024-05': {
    vignette: { en: 'Acidic chyme entering duodenum must be neutralised for enzymes.', ar: 'كيموس حمضي داخل اثنا عشر يجب معادلته لتعمل إنزيمات.' },
    optionRationales: [
      { en: 'Correct — pancreatic bicarbonate raises pH protecting mucosa and enzymes', ar: 'صحيح — بيكربونات بنكرياس ترفع حموضة فتحمي مخاطية وإنزيمات هضم' },
      { en: 'lipase digests fat and works only near neutral pH', ar: 'ليباز يهضم دهناً ويعمل فقط قرب حموضة متعادلة' },
      { en: 'trypsin digests protein; it does not neutralise acid', ar: 'تربسين يهضم بروتيناً ولا يعادل حمض معدة وارداً' },
      { en: 'amylase digests starch; it offers no acid protection', ar: 'أميليز يهضم نشا ولا يقدم حماية من حمض' },
    ],
  },
  'q-L02-024-06': {
    vignette: { en: 'A gallstone blocks the common bile duct completely.', ar: 'حصوة مرارة تسد قناة صفراء مشتركة بشكل كامل تماماً.' },
    optionRationales: [
      { en: 'Correct — bilirubin spills into urine while stool loses pigment', ar: 'صحيح — بيليروبين ينسكب ببول بينما براز يفقد صبغته لونية' },
      { en: 'blocked bile pales stool and darkens urine, reversed here', ar: 'صفراء مسدودة تشحب برازاً وتدكن بولاً معكوس هنا' },
      { en: 'obstruction causes jaundice; bloody stool suggests another pathology', ar: 'انسداد يسبب يرقاناً وبراز دموي يشير لمرض آخر' },
      { en: 'bilirubin rises when its excretion route is blocked', ar: 'بيليروبين يرتفع عندما يسد طريق إخراجه من جسم' },
    ],
  },
  'q-L02-024-07': {
    vignette: { en: 'A nursing student practises abdominal assessment sequence on a volunteer.', ar: 'طالب تمريض يتدرب تسلسل تقييم بطن على متطوع سليم.' },
    optionRationales: [
      { en: 'touching first alters bowel sounds before listening to them', ar: 'لمس أولاً يغير أصوات أمعاء قبل الاستماع إليها' },
      { en: 'Correct — look, listen, then percuss and palpate preserves sounds', ar: 'صحيح — انظر واستمع ثم اقرع واجسس فتحفظ أصوات أمعاء' },
      { en: 'palpation before auscultation can change bowel sounds misleadingly', ar: 'جس قبل تسمع قد يغير أصوات أمعاء بشكل مضلل' },
      { en: 'percussion and palpation must follow, not precede, auscultation', ar: 'قرع وجس يجب أن يتبعا تسمعاً لا يسبقاه أبداً' },
    ],
  },
  'q-L02-024-08': {
    vignette: { en: 'After bowel surgery, abdomen distends and bowel sounds vanish.', ar: 'بعد جراحة أمعاء ينتفخ بطن وتختفي أصوات أمعاء تماماً.' },
    optionRationales: [
      { en: 'gastroenteritis causes diarrhoea and active bowel sounds usually', ar: 'التهاب معدة وأمعاء يسبب إسهالاً وأصوات أمعاء نشطة عادة' },
      { en: 'mechanical obstruction typically produces loud hyperactive sounds early', ar: 'انسداد ميكانيكي ينتج عادة أصواتاً عالية مفرطة نشاط مبكراً' },
      { en: 'distension with absent sounds is not normal recovery', ar: 'انتفاخ مع غياب أصوات ليس تعافياً طبيعياً بعد جراحة' },
      { en: 'Correct — paralysed bowel stops propelling contents after surgery temporarily', ar: 'صحيح — أمعاء مشلولة تتوقف دفع محتويات بعد جراحة مؤقتاً' },
    ],
  },
  'q-L02-024-09': {
    vignette: { en: 'Colicky pain waves accompany loud rushing abdominal sounds.', ar: 'موجات ألم مغصي ترافق أصوات بطن عالية مندفعة مسموعة.' },
    optionRationales: [
      { en: 'mild bloating with normal sounds lacks obstruction features', ar: 'انتفاخ خفيف بأصوات طبيعية يفتقر سمات انسداد أمعاء' },
      { en: 'silent constant pain fits ileus or peritonitis better', ar: 'ألم ثابت صامت يناسب علوصاً أو التهاب صفاق أكثر' },
      { en: 'Correct — bowel strains against blockage, producing rushing sounds and colic', ar: 'صحيح — أمعاء تجهد ضد انسداد فتنتج أصواتاً مندفعة ومغصاً' },
      { en: 'absent sounds without pain suggests quiet ileus instead', ar: 'غياب أصوات دون ألم يشير لعلوص هادئ بدلاً' },
    ],
  },
  'q-L02-024-10': {
    vignette: { en: 'Heartburn worsens lying flat after large evening meals.', ar: 'حرقة معدة تسوء استلقاءً بعد وجبات مسائية كبيرة دسمة.' },
    optionRationales: [
      { en: 'ileocaecal valve guards colon entry from small bowel', ar: 'صمام لفائفي أعوري يحرس دخول قولون من أمعاء دقيقة' },
      { en: 'pyloric sphincter controls stomach emptying into duodenum downstream', ar: 'مصرة بوابية تتحكم إفراغ معدة لاثنا عشر بعدها' },
      { en: 'Correct — lower oesophageal sphincter closure keeps gastric acid down', ar: 'صحيح — إغلاق مصرة مريء سفلية يبقي حمض معدة أسفل' },
      { en: 'epiglottis protects airway during swallowing, not acid reflux', ar: 'لسان مزمار يحمي مجرى هواء بلعاً لا ارتجاع حمض' },
    ],
  },
  'q-L02-024-11': {
    vignette: { en: 'A cirrhosis patient bruises after minor bumps around home.', ar: 'مريض تليف كبد يتكدم بعد صدمات بسيطة حول منزل.' },
    optionRationales: [
      { en: 'vitamin K absorption falls; liver does not overproduce it', ar: 'امتصاص فيتامين ك ينخفض وكبد لا يفرط إنتاجه' },
      { en: 'enlarged spleen sequesters more platelets, not fewer overall', ar: 'طحال متضخم يحتجز صفائح أكثر لا أقل إجمالاً' },
      { en: 'Correct — failing liver synthesises too few clotting factors daily', ar: 'صحيح — كبد فاشل يصنع عوامل تجلط أقل مما يحتاج يومياً' },
      { en: 'bile does not destroy platelets inside the gut', ar: 'صفراء لا تدمر صفائح داخل أمعاء إنسان أبداً' },
    ],
  },
  'q-L02-024-12': {
    vignette: { en: 'Faeculent vomiting with a rigid silent abdomen alarms staff.', ar: 'قيء برازي مع بطن صلب صامت يقلق طاقم تمريض.' },
    optionRationales: [
      { en: 'laxatives and oral fluids worsen obstruction and aspiration risk', ar: 'ملينات وسوائل فموية تفاقم انسداداً وخطر شفط رئوي' },
      { en: 'Correct — nil by mouth, decompression and urgent surgical escalation needed', ar: 'صحيح — صيام وتفريغ ضغط وتصعيد جراحي عاجل مطلوب فوراً' },
      { en: 'enema cannot treat likely perforation or established obstruction', ar: 'حقنة شرجية لا تعالج انثقاباً محتملاً أو انسداداً مستقراً' },
      { en: 'feeding a rigid obstructed abdomen risks perforation and aspiration', ar: 'إطعام بطن صلب مسدود يخاطر بانثقاب وشفط رئوي' },
    ],
  },
  // quiz-NV-L02-025 — Absorption of Nutrients and the Role of the Liver
  'q-L02-025-01': {
    vignette: { en: 'Villi and transporters crowd the early small intestine heavily.', ar: 'زغابات ونواقل تزدحم بالأمعاء الدقيقة المبكرة بشكل كبير جداً.' },
    optionRationales: [
      { en: 'stomach mainly stores and churns; absorption there is minimal', ar: 'معدة تخزن وتمخض أساساً وامتصاصها ضئيل جداً هناك' },
      { en: 'Correct — duodenum and jejunum offer greatest absorptive surface area', ar: 'صحيح — اثنا عشر وصائم يقدمان أكبر مساحة سطح امتصاص' },
      { en: 'ileum specialises in B12 and bile salts only', ar: 'لفائفي يتخصص بفيتامين ب12 وأملاح صفراء فقط تقريباً' },
      { en: 'colon reclaims water and electrolytes, few nutrients overall', ar: 'قولون يستعيد ماء وكهارل ومغذيات قليلة إجمالاً فقط' },
    ],
  },
  'q-L02-025-02': {
    vignette: { en: 'Dietary fat takes a lymphatic route after intestinal absorption.', ar: 'دهن غذائي يسلك طريقاً لمفياً بعد امتصاص معوي دقيق.' },
    optionRationales: [
      { en: 'Correct — chylomicrons enter lacteals and reach blood via thoracic duct', ar: 'صحيح — كيلومكرونات تدخل أوعية لبنية وتصل دماً عبر قناة صدرية' },
      { en: 'long-chain fat bypasses portal vein via lymph instead', ar: 'دهن طويل سلسلة يتجاوز وريداً بابياً عبر لمف بدلاً' },
      { en: 'micelles deliver fat to enterocytes; they do not circulate', ar: 'ميسيلات توصل دهناً لخلايا معوية ولا تدور بالدم' },
      { en: 'fat is packaged as chylomicrons, never converted to glucose', ar: 'دهن يعبأ كيلومكرونات ولا يحول أبداً إلى جلوكوز' },
    ],
  },
  'q-L02-025-03': {
    vignette: { en: 'Winter vitamin deficiency weakens bones through poor calcium uptake.', ar: 'نقص فيتامين شتوي يضعف عظاماً عبر امتصاص كالسيوم ضعيف.' },
    optionRationales: [
      { en: 'vitamin C supports collagen, not intestinal calcium transport', ar: 'فيتامين ج يدعم كولاجيناً لا نقل كالسيوم معوياً' },
      { en: 'vitamin K activates clotting factors, not calcium absorption', ar: 'فيتامين ك ينشط عوامل تجلط لا امتصاص كالسيوم معوي' },
      { en: 'B12 supports red cells and nerves, not calcium uptake', ar: 'ب12 يدعم خلايا حمراء وأعصاباً لا امتصاص كالسيوم' },
      { en: 'Correct — calcitriol induces gut calcium-binding proteins for absorption', ar: 'صحيح — كالسيتريول يحفز بروتينات ربط كالسيوم معوية للامتصاص الفعال' },
    ],
  },
  'q-L02-025-04': {
    vignette: { en: 'An oral drug loses potency before reaching systemic circulation.', ar: 'دواء فموي يفقد فعالية قبل وصول دورة دموية جهازية.' },
    optionRationales: [
      { en: 'portal blood reaches liver before lungs in sequence', ar: 'دم بابي يصل كبداً قبل رئتين في التسلسل' },
      { en: 'food order through gut is not first-pass metabolism', ar: 'ترتيب طعام عبر أمعاء ليس أيض مرور أول' },
      { en: 'Correct — liver metabolises absorbed substances before systemic distribution begins', ar: 'صحيح — كبد يؤيض مواد ممتصة قبل بدء توزيع جهازي' },
      { en: 'single hepatic passage, not double absorption, defines effect', ar: 'مرور كبدي واحد لا امتصاص مزدوج يعرف تأثيراً' },
    ],
  },
  'q-L02-025-05': {
    vignette: { en: 'Plasma protein synthesis falls as liver function deteriorates.', ar: 'تصنيع بروتين بلازما ينخفض مع تدهور وظيفة كبد تدريجياً.' },
    optionRationales: [
      { en: 'Correct — hepatocytes synthesise albumin maintaining plasma oncotic pressure', ar: 'صحيح — خلايا كبد تصنع ألبوميناً يحافظ ضغط بلازما جرمي' },
      { en: 'insulin comes from pancreatic beta cells in islets', ar: 'إنسولين يأتي من خلايا بيتا بنكرياسية بالجزر' },
      { en: 'erythropoietin comes mainly from kidneys sensing hypoxia', ar: 'إريثروبويتين يأتي أساساً من كلى تستشعر نقص أكسجين' },
      { en: 'thyroxine comes from thyroid gland follicular cells', ar: 'ثيروكسين يأتي من خلايا جريبية بغدة درقية' },
    ],
  },
  'q-L02-025-06': {
    vignette: { en: 'Cirrhosis with low albumin brings ankle swelling and ascites.', ar: 'تليف مع ألبومين منخفض يجلب تورم كاحل واستسقاء بطن.' },
    optionRationales: [
      { en: 'fluid retention reduces urine; dilute polyuria is opposite', ar: 'احتجاز سوائل يقلل بولاً وكثرة بول مخفف عكس' },
      { en: 'Correct — low oncotic pressure leaks fluid into tissues and peritoneum', ar: 'صحيح — ضغط جرمي منخفض يسرب سائلاً لأنسجة وصفاق بطن' },
      { en: 'salt retention and portal hypertension raise volume, not loss', ar: 'احتجاز ملح وارتفاع ضغط بابي يرفعان حجماً لا فقداً' },
      { en: 'clotting factor production falls alongside albumin in cirrhosis', ar: 'إنتاج عوامل تجلط ينخفض مع ألبومين في تليف' },
    ],
  },
  'q-L02-025-07': {
    vignette: { en: 'Confused cirrhosis patient receives lactulose to clear ammonia.', ar: 'مريض تليف مشوش يتلقى لاكتولوز لتصفية أمونيا من جسمه.' },
    optionRationales: [
      { en: 'aim is bowel ammonia trapping, not urine output', ar: 'هدف احتجاز أمونيا أمعاء لا نتاج بول كلوي' },
      { en: 'Correct — acidified stool traps ammonium for faecal excretion safely', ar: 'صحيح — براز محمض يحتجز أمونيوم لإخراج برازي آمن فعال' },
      { en: 'potassium replacement is separate and monitored independently here', ar: 'تعويض بوتاسيوم منفصل ويراقب مستقلاً في هذه حالة' },
      { en: 'appetite stimulation does not treat hepatic encephalopathy mechanism', ar: 'تحفيز شهية لا يعالج آلية اعتلال دماغ كبدي' },
    ],
  },
  'q-L02-025-08': {
    vignette: { en: 'Greasy floating stools follow pancreatic enzyme insufficiency.', ar: 'براز دهني عائم يتبع قصور إنزيمات بنكرياس هاضمة للدهون.' },
    optionRationales: [
      { en: 'blood streaking suggests colonic bleeding, not fat malabsorption', ar: 'تخطط دم يشير لنزيف قولون لا سوء امتصاص دهن' },
      { en: 'black tarry stool indicates digested upper gastrointestinal blood', ar: 'براز أسود قطراني يشير لدم هضمي علوي مهضوم' },
      { en: 'hard infrequent stools indicate constipation, not steatorrhoea', ar: 'براز صلب غير متكرر يشير لإمساك لا إسهال دهني' },
      { en: 'Correct — unabsorbed fat makes bulky pale offensive floating stool', ar: 'صحيح — دهن غير ممتص يجعل برازاً ضخماً شاحباً كريهاً عائماً' },
    ],
  },
  'q-L02-025-09': {
    vignette: { en: 'After a day fasting, glucose remains surprisingly normal.', ar: 'بعد يوم صيام يبقى جلوكوز طبيعياً بشكل مفاجئ للطالب.' },
    optionRationales: [
      { en: 'Correct — glycogenolysis then gluconeogenesis maintain fasting glucose supply', ar: 'صحيح — تحلل جليكوجين ثم تصنيع جلوكوز يحافظان إمداد صيام' },
      { en: 'kidney glucose handling cannot sustain systemic glucose alone', ar: 'تداول كلى جلوكوز لا يستطيع إدامة جلوكوز جهازي وحده' },
      { en: 'insulin falls but never needs to stop completely', ar: 'إنسولين ينخفض لكن لا يحتاج توقفاً كاملاً أبداً' },
      { en: 'muscle glycogen lacks enzyme releasing free glucose systemically', ar: 'جليكوجين عضلات يفتقر إنزيم إطلاق جلوكوز حر جهازياً' },
    ],
  },
  'q-L02-025-10': {
    vignette: { en: 'Strong tea with meals worsens a patient\'s iron deficiency.', ar: 'شاي قوي مع وجبات يفاقم نقص حديد عند مريض.' },
    optionRationales: [
      { en: 'tea polyphenols do not meaningfully block glucose absorption', ar: 'بوليفينولات شاي لا تحجب امتصاص جلوكوز بشكل مهم' },
      { en: 'calcium uptake is vitamin D dependent, not tea-sensitive chiefly', ar: 'امتصاص كالسيوم يعتمد فيتامين د لا حساسية شاي أساساً' },
      { en: 'Correct — tannins bind non-haem iron reducing its intestinal uptake', ar: 'صحيح — تانينات ترتبط حديداً غير هيمي فتقلل امتصاصه معوياً' },
      { en: 'vitamin C enhances iron absorption rather than being blocked', ar: 'فيتامين ج يعزز امتصاص حديد لا يحجب بواسطة شاي' },
    ],
  },
  'q-L02-025-11': {
    vignette: { en: 'Extensive ileal resection removes a specific vitamin receptor.', ar: 'استئصال لفائفي واسع يزيل مستقبل فيتامين محدد بالأمعاء.' },
    optionRationales: [
      { en: 'folate is absorbed proximally; excess is not expected', ar: 'فولات يمتص قريباً وزيادته غير متوقعة بعد استئصال' },
      { en: 'vitamin C absorbs in proximal small bowel instead', ar: 'فيتامين ج يمتص بأمعاء دقيقة قريبة بدلاً من لفائفي' },
      { en: 'iron overload is not consequence of ileal resection', ar: 'فرط حديد ليس نتيجة استئصال لفائفي جراحي واسع' },
      { en: 'Correct — terminal ileum loss prevents intrinsic factor-B12 complex absorption', ar: 'صحيح — فقد لفائفي طرفي يمنع امتصاص مركب عامل داخلي وب12' },
    ],
  },
  'q-L02-025-12': {
    vignette: { en: 'Obstructive jaundice patient prepares for surgery with bleeding risk.', ar: 'مريض يرقان انسدادي يستعد جراحة مع خطر نزيف مرتفع.' },
    optionRationales: [
      { en: 'vitamin K does not clear bilirubin or relieve obstruction', ar: 'فيتامين ك لا يصفي بيليروبيناً ولا يخفف انسداداً صفراوياً' },
      { en: 'infection prevention is antibiotic and asepsis territory instead', ar: 'منع عدوى مجال مضاد حيوي وتعقيم بدلاً من ذلك' },
      { en: 'Correct — no bile means poor fat-soluble vitamin K absorption', ar: 'صحيح — غياب صفراء يعني امتصاص فيتامين ك ذائب دهن ضعيفاً' },
      { en: 'platelet count is marrow-made, unaffected by vitamin K', ar: 'عدد صفائح يصنعه نخاع ولا يتأثر بفيتامين ك' },
    ],
  },
  // quiz-NV-L02-026 — The Endocrine System: Hormones and Gland Function
  'q-L02-026-01': {
    vignette: { en: 'Posterior pituitary releases hormones it did not manufacture itself.', ar: 'نخامية خلفية تطلق هرمونات لم تصنعها بنفسها أصلاً.' },
    optionRationales: [
      { en: 'anterior pituitary makes its own tropic hormones instead', ar: 'نخامية أمامية تصنع هرموناتها الموجهة الخاصة بدلاً من ذلك' },
      { en: 'Correct — hypothalamic neurons synthesise both; posterior pituitary stores them', ar: 'صحيح — عصبونات وطائية تصنع كليهما ونخامية خلفية تخزنهما للإطلاق' },
      { en: 'adrenal medulla secretes adrenaline and noradrenaline for stress', ar: 'لب كظر يفرز أدرينالين ونورأدرينالين لاستجابة إجهاد حادة' },
      { en: 'thyroid secretes thyroxine and calcitonin, not these hormones', ar: 'درقية تفرز ثيروكسيناً وكالسيتونيناً لا هذه هرمونات وطائية' },
    ],
  },
  'q-L02-026-02': {
    vignette: { en: 'Thyroid C cells release a calcium-lowering hormone after meals.', ar: 'خلايا درقية جيمية تطلق هرموناً خافض كالسيوم بعد وجبات.' },
    optionRationales: [
      { en: 'Correct — calcitonin inhibits osteoclast bone resorption, lowering serum calcium', ar: 'صحيح — كالسيتونين يثبط ارتشاف عظم ناقضات فيخفض كالسيوم مصل' },
      { en: 'parathyroid hormone raises calcium from bone and kidney', ar: 'هرمون جار درقية يرفع كالسيوماً من عظم وكلى' },
      { en: 'calcitriol raises calcium through intestinal absorption mainly', ar: 'كالسيتريول يرفع كالسيوماً عبر امتصاص معوي أساساً' },
      { en: 'cortisol\'s calcium effects are indirect and not primary', ar: 'تأثيرات كورتيزول كالسيوم غير مباشرة وليست أولية أبداً' },
    ],
  },
  'q-L02-026-03': {
    vignette: { en: 'A lipid-soluble hormone crosses membranes to alter gene expression.', ar: 'هرمون ذائب دهن يعبر أغشية ليغير تعبير جينات خلية.' },
    optionRationales: [
      { en: 'Correct — steroids enter cells binding intracellular receptors affecting DNA', ar: 'صحيح — ستيرويدات تدخل خلايا ترتبط مستقبلات داخلها تؤثر DNA' },
      { en: 'insulin is water-soluble acting at surface membrane receptors', ar: 'إنسولين ذائب ماء يعمل مستقبلات سطح غشاء خلية' },
      { en: 'adrenaline acts at surface adrenergic receptors, not intracellular', ar: 'أدرينالين يعمل مستقبلات أدرينالية سطحية لا داخل خلية' },
      { en: 'growth hormone binds surface receptors triggering signalling cascades', ar: 'هرمون نمو يرتبط مستقبلات سطحية محفزاً سلاسل إشارة' },
    ],
  },
  'q-L02-026-04': {
    vignette: { en: 'Fatigue, weight gain: low thyroxine, very high TSH.', ar: 'تعب وزيادة وزن: ثيروكسين منخفض وTSH عالٍ جداً.' },
    optionRationales: [
      { en: 'markedly abnormal paired values cannot be normal variant', ar: 'قيم مقترنة غير طبيعية بشدة لا تكون متغيراً طبيعياً' },
      { en: 'pituitary pushes harder because thyroid gland itself fails', ar: 'نخامية تدفع أقوى لأن غدة درقية نفسها تفشل' },
      { en: 'excess thyroxine would suppress TSH, opposite pattern here', ar: 'ثيروكسين زائد يثبط TSH وهو نمط معاكس هنا' },
      { en: 'Correct — gland failure with compensatory pituitary drive defines primary hypothyroidism', ar: 'صحيح — فشل غدة مع دفع نخامي تعويضي يعرف قصور درقية أولي' },
    ],
  },
  'q-L02-026-05': {
    vignette: { en: 'Stress cortisol originates from one adrenal zone specifically.', ar: 'كورتيزول إجهاد ينشأ من منطقة كظرية واحدة تحديداً.' },
    optionRationales: [
      { en: 'thyroid makes thyroxine, not glucocorticoid stress hormone cortisol', ar: 'درقية تصنع ثيروكسيناً لا هرمون إجهاد جلوكوكورتيكويد كورتيزول' },
      { en: 'medulla makes adrenaline for immediate fight-or-flight response', ar: 'لب يصنع أدريناليناً لاستجابة كر وفر فورية حادة' },
      { en: 'pituitary ACTH signals cortex; it does not make cortisol', ar: 'ACTH نخامي يشير لقشرة ولا يصنع كورتيزولاً بنفسه' },
      { en: 'Correct — zona fasciculata of adrenal cortex synthesises cortisol daily', ar: 'صحيح — منطقة حزمية بقشرة كظر تصنع كورتيزولاً يومياً باستمرار' },
    ],
  },
  'q-L02-026-06': {
    vignette: { en: 'Feeling better, a steroid patient wants to stop suddenly.', ar: 'شاعر بتحسن مريض ستيرويد يريد توقفاً فجائياً عن دوائه.' },
    optionRationales: [
      { en: 'Correct — suppressed axis cannot mount cortisol response to stress', ar: 'صحيح — محور مثبط لا يستطيع استجابة كورتيزول لإجهاد مفاجئ' },
      { en: 'thyroid storm involves excess thyroid hormone, not steroid withdrawal', ar: 'عاصفة درقية تشمل هرمون درقية زائداً لا انسحاب ستيرويد' },
      { en: 'calcium rise is not abrupt steroid cessation\'s danger', ar: 'ارتفاع كالسيوم ليس خطر توقف ستيرويد مفاجئ رئيسي' },
      { en: 'diabetes insipidus is ADH deficiency, unrelated to prednisolone', ar: 'سكري كاذب نقص هرمون مضاد إدرار لا علاقة ببريدنيزولون' },
    ],
  },
  'q-L02-026-07': {
    vignette: { en: 'Tremor, palpitations and weight loss despite good appetite.', ar: 'رعاش وخفقان وفقد وزن رغم شهية جيدة عند مريض.' },
    optionRationales: [
      { en: 'that pattern is hypothyroidism: slowed metabolism, cold intolerance', ar: 'ذلك نمط قصور درقية: أيض بطيء وعدم تحمل برد' },
      { en: 'Correct — raised metabolic rate burns energy, heats body, speeds heart', ar: 'صحيح — معدل أيض مرتفع يحرق طاقة ويسخن جسماً ويسرع قلباً' },
      { en: 'central obesity and thin skin suggest cortisol excess', ar: 'سمنة مركزية وجلد رقيق يشيران لزيادة كورتيزول مزمنة' },
      { en: 'salt wasting with shock suggests adrenal insufficiency crisis', ar: 'هدر ملح مع صدمة يشير لأزمة قصور كظر' },
    ],
  },
  'q-L02-026-08': {
    vignette: { en: 'Addison patient vomits, pressure falls, sodium drops low.', ar: 'مريض أديسون يتقيأ وضغطه ينخفض وصوديومه يهبط منخفضاً.' },
    optionRationales: [
      { en: 'SIADH retains water without aldosterone-deficiency salt wasting shock', ar: 'متلازمة هرمون مضاد إدرار تحتجز ماء دون صدمة هدر ملح' },
      { en: 'thyroid storm causes fever, tachycardia and agitation predominantly', ar: 'عاصفة درقية تسبب حرارة وتسارع قلب وهياجاً غالباً' },
      { en: 'Correct — cortisol and aldosterone deficiency cause salt loss and collapse', ar: 'صحيح — نقص كورتيزول وألدوستيرون يسبب فقد ملح وانهيار دورة' },
      { en: 'ketoacidosis features hyperglycaemia, ketones and deep breathing', ar: 'حماض كيتوني يتميز فرط سكر وكيتونات وتنفساً عميقاً سريعاً' },
    ],
  },
  'q-L02-026-09': {
    vignette: { en: 'Steroid prescription instructions specify morning administration timing.', ar: 'تعليمات وصفة ستيرويد تحدد توقيت إعطاء صباحي للمريض.' },
    optionRationales: [
      { en: 'absorption occurs at night too; timing is physiological', ar: 'امتصاص يحدث ليلاً أيضاً والتوقيت فسيولوجي مقصود هنا' },
      { en: 'evening light does not destroy steroid medication potency', ar: 'ضوء مساء لا يدمر فعالية دواء ستيرويدي موصوف' },
      { en: 'Correct — morning dosing mirrors natural peak, sparing adrenal axis', ar: 'صحيح — جرعة صباحية تحاكي ذروة طبيعية فتحفظ محور كظر' },
      { en: 'steroids raise glucose; nighttime hypoglycaemia is not rationale', ar: 'ستيرويدات ترفع جلوكوزاً ونقص سكر ليلي ليس مبرراً' },
    ],
  },
  'q-L02-026-10': {
    vignette: { en: 'Bone, kidney and gut balance blood calcium between hormones.', ar: 'عظم وكلى وأمعاء توازن كالسيوم دم بين هرمونين متقابلين.' },
    optionRationales: [
      { en: 'those posterior pituitary hormones regulate water and labour', ar: 'هرمونا نخامية خلفية ينظمان ماء ومخاضاً عند نساء' },
      { en: 'insulin and glucagon oppose each other over glucose', ar: 'إنسولين وجلوكاجون يتعارضان حول جلوكوز دم أساساً' },
      { en: 'cortisol and aldosterone govern stress and sodium balance', ar: 'كورتيزول وألدوستيرون يحكمان إجهاداً وتوازن صوديوم جسم' },
      { en: 'Correct — parathyroid hormone raises calcium; calcitonin lowers it opposingly', ar: 'صحيح — هرمون جار درقية يرفع كالسيوماً وكالسيتونين يخفضه معاكساً' },
    ],
  },
  'q-L02-026-11': {
    vignette: { en: 'Pituitary tumour patient passes huge volumes of dilute urine.', ar: 'مريض ورم نخامي يمرر كميات ضخمة بول مخفف يومياً.' },
    optionRationales: [
      { en: 'cortisol excess causes hyperglycaemia and central weight gain', ar: 'زيادة كورتيزول تسبب فرط سكر وزيادة وزن مركزية' },
      { en: 'aldosterone excess retains sodium and raises blood pressure', ar: 'زيادة ألدوستيرون تحتجز صوديوماً وترفع ضغط دم شرياني' },
      { en: 'Correct — without ADH, collecting duct cannot reabsorb water', ar: 'صحيح — دون هرمون مضاد إدرار تعجز قناة جامعة امتصاص ماء' },
      { en: 'insulin excess causes hypoglycaemia, not dilute polyuria', ar: 'زيادة إنسولين تسبب نقص سكر لا كثرة بول مخفف' },
    ],
  },
  'q-L02-026-12': {
    vignette: { en: 'Patient asks why some hormone tests need morning samples.', ar: 'مريض يسأل لماذا تحتاج بعض تحاليل هرمونات عينات صباحية.' },
    optionRationales: [
      { en: 'midnight-only validity is false for thyroid function tests', ar: 'صلاحية منتصف ليل فقط خاطئة لتحاليل وظيفة درقية' },
      { en: 'Correct — circadian hormones like cortisol vary; thyroid levels stay steadier', ar: 'صحيح — هرمونات يومية ككورتيزول تتغير ومستويات درقية تبقى أثبت' },
      { en: 'laboratory hours are logistics, not physiology of timing', ar: 'ساعات مختبر لوجستيات لا فسيولوجيا توقيت هرموني يومي' },
      { en: 'cortisol timing matters greatly for interpreting random values', ar: 'توقيت كورتيزول يهم كثيراً لتفسير قيم عشوائية مقاسة' },
    ],
  },
  // quiz-NV-L02-027 — The Pancreas, Blood Glucose and Diabetes Physiology
  'q-L02-027-01': {
    vignette: { en: 'Islet cells release insulin after a carbohydrate-rich meal.', ar: 'خلايا جزر تطلق إنسوليناً بعد وجبة غنية كربوهيدرات سكرية.' },
    optionRationales: [
      { en: 'delta cells secrete somatostatin inhibiting neighbouring islet hormones', ar: 'خلايا دلتا تفرز سوماتوستاتيناً مثبطاً هرمونات جزر مجاورة' },
      { en: 'alpha cells secrete glucagon raising blood glucose instead', ar: 'خلايا ألفا تفرز جلوكاجوناً رافعاً جلوكوز دم بدلاً' },
      { en: 'Correct — beta cells synthesise and release insulin for glucose control', ar: 'صحيح — خلايا بيتا تصنع وتطلق إنسوليناً لضبط جلوكوز دم' },
      { en: 'acinar cells make exocrine digestive enzymes, not insulin', ar: 'خلايا عنبية تصنع إنزيمات هضم خارجية لا إنسوليناً' },
    ],
  },
  'q-L02-027-02': {
    vignette: { en: 'Falling glucose triggers a rapid hepatic glucose release.', ar: 'جلوكوز هابط يحفز إطلاق جلوكوز كبدي سريع للدم.' },
    optionRationales: [
      { en: 'Correct — glucagon triggers glycogen breakdown and gluconeogenesis within minutes', ar: 'صحيح — جلوكاجون يحفز تفكيك جليكوجين وتصنيع جلوكوز خلال دقائق' },
      { en: 'insulin lowers glucose, opposite of counter-regulation needed', ar: 'إنسولين يخفض جلوكوزاً عكس تنظيم مضاد مطلوب هنا' },
      { en: 'calcitonin lowers calcium and does not mobilise glucose', ar: 'كالسيتونين يخفض كالسيوماً ولا يحرك جلوكوزاً من كبد' },
      { en: 'aldosterone retains sodium; glucose rescue is not its role', ar: 'ألدوستيرون يحتجز صوديوماً وإنقاذ جلوكوز ليس دوره أبداً' },
    ],
  },
  'q-L02-027-03': {
    vignette: { en: 'Polyuria begins when tubular glucose carriers become saturated.', ar: 'كثرة بول تبدأ عندما تتشبع نواقل جلوكوز أنبوبية كلوية.' },
    optionRationales: [
      { en: 'Correct — beyond renal threshold, glucose drags water into urine', ar: 'صحيح — فوق عتبة كلوية يجر جلوكوز ماءً إلى بول' },
      { en: 'that level is hypoglycaemia, fully reabsorbed without spill', ar: 'ذلك مستوى نقص سكر يعاد امتصاصه كلياً دون انسكاب' },
      { en: 'normal levels stay below carrier saturation capacity completely', ar: 'مستويات طبيعية تبقى تحت سعة تشبع نواقل كلياً' },
      { en: 'spill and osmotic diuresis start considerably below that', ar: 'انسكاب وإدرار أسموزي يبدآن أقل من ذلك بكثير' },
    ],
  },
  'q-L02-027-04': {
    vignette: { en: 'A lean teenager presents with ketoacidosis and absolute insulin deficiency.', ar: 'مراهق نحيف يصل بحماض كيتوني ونقص إنسولين مطلق تام.' },
    optionRationales: [
      { en: 'Correct — autoimmune beta-cell destruction leaves no endogenous insulin production', ar: 'صحيح — تدمير مناعي ذاتي خلايا بيتا يترك بلا إنتاج إنسولين داخلي' },
      { en: 'type two involves resistance with insulin still present', ar: 'نوع ثان يشمل مقاومة مع بقاء إنسولين موجوداً' },
      { en: 'gestational diabetes arises in pregnancy from placental resistance', ar: 'سكري حمل ينشأ بحمل من مقاومة مشيمية للإنسولين' },
      { en: 'steroids raise glucose without autoimmune beta-cell destruction', ar: 'ستيرويدات ترفع جلوكوزاً دون تدمير مناعي خلايا بيتا' },
    ],
  },
  'q-L02-027-05': {
    vignette: { en: 'Deep rapid breathing, ketones and severe hyperglycaemia together.', ar: 'تنفس عميق سريع وكيتونات وفرط سكر شديد معاً بالمريض.' },
    optionRationales: [
      { en: 'sending ketoacidosis home risks coma, arrhythmia and death', ar: 'إرسال حماض كيتوني منزلاً يخاطر بغيبوبة واضطراب نظم وموت' },
      { en: 'Correct — fluids and insulin treat DKA; potassium needs monitoring', ar: 'صحيح — سوائل وإنسولين يعالجان حماضاً كيتونياً وبوتاسيوم يحتاج مراقبة' },
      { en: 'restricting fluids worsens dehydration driving this emergency', ar: 'تقييد سوائل يفاقم جفافاً يقود هذه حالة طارئة' },
      { en: 'oral glucose worsens hyperglycaemia and delays definitive treatment', ar: 'جلوكوز فموي يفاقم فرط سكر ويؤخر علاجاً نهائياً' },
    ],
  },
  'q-L02-027-06': {
    vignette: { en: 'Profound dehydration and confusion, glucose extremely high, ketones minimal.', ar: 'جفاف عميق وتشوش وجلوكوز عالٍ جداً وكيتونات ضئيلة جداً.' },
    optionRationales: [
      { en: 'hyperosmolar state has very high glucose, not normal', ar: 'حالة فرط أسمولية جلوكوزها عالٍ جداً لا طبيعي' },
      { en: 'severe acidosis with ketones defines DKA pattern instead', ar: 'حماض شديد مع كيتونات يعرف نمط حماض كيتوني بدلاً' },
      { en: 'Correct — residual insulin suppresses ketones while osmolality climbs dangerously', ar: 'صحيح — إنسولين متبق يثبط كيتونات بينما أسمولية تصعد خطيراً' },
      { en: 'sweating low glucose is hypoglycaemia, opposite emergency entirely', ar: 'تعرق جلوكوز منخفض نقص سكر طارئ معاكس كلياً' },
    ],
  },
  'q-L02-027-07': {
    vignette: { en: 'A conscious sweating diabetic patient feels shaky and hungry.', ar: 'مريض سكري واعٍ متعرق يشعر ارتجافاً وجوعاً مفاجئاً الآن.' },
    optionRationales: [
      { en: 'withholding carbohydrate prolongs dangerous hypoglycaemia in conscious patient', ar: 'حجب كربوهيدرات يطيل نقص سكر خطيراً بمريض واعٍ' },
      { en: 'scheduled insulin would drive glucose even lower dangerously', ar: 'إنسولين مجدول يدفع جلوكوزاً أخفض بشكل خطير أكثر' },
      { en: 'insulin infusion is treatment for hyperglycaemia, not hypoglycaemia', ar: 'تسريب إنسولين علاج فرط سكر لا نقص سكر' },
      { en: 'Correct — fast carbohydrate raises glucose; rechecking confirms recovery safely', ar: 'صحيح — كربوهيدرات سريعة ترفع جلوكوزاً وإعادة فحص تؤكد تعافياً آمناً' },
    ],
  },
  'q-L02-027-08': {
    vignette: { en: 'Chest infection sends a diabetic patient\'s glucose climbing despite eating less.', ar: 'عدوى صدر ترسل جلوكوز مريض سكري صاعداً رغم أكل أقل.' },
    optionRationales: [
      { en: 'infection does not destroy injected insulin in tissues', ar: 'عدوى لا تدمر إنسوليناً محقوناً بأنسجة جسم مريض' },
      { en: 'Correct — stress hormones drive gluconeogenesis and insulin resistance together', ar: 'صحيح — هرمونات إجهاد تقود تصنيع جلوكوز ومقاومة إنسولين معاً' },
      { en: 'renal glucose excretion does not explain infection hyperglycaemia', ar: 'إخراج كلوي جلوكوز لا يفسر فرط سكر عدوى' },
      { en: 'absorption continues; requirements rise from hormonal resistance', ar: 'امتصاص يستمر واحتياجات ترتفع من مقاومة هرمونية جهازية' },
    ],
  },
  'q-L02-027-09': {
    vignette: { en: 'Unexplained glucose swings trace to a favourite injection spot.', ar: 'تقلبات جلوكوز غير مفسرة تعود لموقع حقن مفضل متكرر.' },
    optionRationales: [
      { en: 'insulin is subcutaneous; muscle targeting is not intended', ar: 'إنسولين تحت جلد واستهداف عضلات غير مقصود أبداً' },
      { en: 'site repetition does not change insulin expiry date', ar: 'تكرار موقع لا يغير تاريخ انتهاء إنسولين محقون' },
      { en: 'pain matters, but absorption unpredictability is main reason', ar: 'ألم يهم لكن عدم توقع امتصاص سبب رئيسي' },
      { en: 'Correct — lipohypertrophy lumps absorb insulin erratically causing glucose swings', ar: 'صحيح — كتل تضخم دهني تمتص إنسوليناً باضطراب مسببة تقلبات جلوكوز' },
    ],
  },
  'q-L02-027-10': {
    vignette: { en: 'Ketoacid accumulation changes bicarbonate and anion gap together.', ar: 'تراكم أحماض كيتونية يغير بيكربونات وفجوة أنيون معاً بالدم.' },
    optionRationales: [
      { en: 'DKA glucose is high and ketones are raised', ar: 'جلوكوز حماض كيتوني عال وكيتونات مرتفعة بوضوح تام' },
      { en: 'ketoacids consume bicarbonate; gap widens, not normal', ar: 'أحماض كيتونية تستهلك بيكربونات وفجوة تتسع لا طبيعية' },
      { en: 'acidosis lowers pH and bicarbonate, opposite findings', ar: 'حماض يخفض حموضة وبيكربونات عكس موجودات مذكورة هنا' },
      { en: 'Correct — unmeasured ketoacid anions widen gap as bicarbonate falls', ar: 'صحيح — أنيونات حمض كيتوني غير مقاسة توسع فجوة مع هبوط بيكربونات' },
    ],
  },
  'q-L02-027-11': {
    vignette: { en: 'Sweating and confusion precede lunch despite a normal meter reading.', ar: 'تعرق وتشوش يسبقان غداء رغم قراءة مقياس طبيعية ظاهرياً.' },
    optionRationales: [
      { en: 'early insulin could worsen possible hypoglycaemia before lunch', ar: 'إنسولين مبكر قد يفاقم نقص سكر محتملاً قبل غداء' },
      { en: 'symptoms may precede measurable fall; ignoring risks collapse', ar: 'أعراض قد تسبق هبوطاً قابل قياس وتجاهل يخاطر بانهيار' },
      { en: 'Correct — treat patient, recheck glucose and review insulin timing', ar: 'صحيح — عالج مريضاً وأعد فحص جلوكوز وراجع توقيت إنسولين' },
      { en: 'fluid restriction does nothing for possible hypoglycaemic symptoms', ar: 'تقييد سوائل لا يفيد أعراض نقص سكر محتملة' },
    ],
  },
  'q-L02-027-12': {
    vignette: { en: 'Annual eye screening detects early diabetic retinal vessel damage.', ar: 'فحص عين سنوي يكشف ضرر أوعية شبكية سكري مبكراً.' },
    optionRationales: [
      { en: 'foot neuropathy is nerve damage, not retinal vessels', ar: 'اعتلال أعصاب قدم ضرر عصبي لا أوعية شبكية' },
      { en: 'Correct — microvascular retinal damage threatens vision if untreated progressively', ar: 'صحيح — ضرر شبكية أوعية دقيقة يهدد بصراً إن ترك متقدماً' },
      { en: 'gastroparesis is autonomic stomach emptying failure instead', ar: 'خزل معدة فشل إفراغ معدة ذاتي بدلاً من ذلك' },
      { en: 'nephropathy damages kidney glomeruli, not retinal blood vessels', ar: 'اعتلال كلى يضر كبيبات كلى لا أوعية شبكية دموية' },
    ],
  },
  // quiz-NV-L02-028 — The Reproductive System: Male and Female Anatomy
  'q-L02-028-01': {
    vignette: { en: 'Scrotal position keeps sperm production cooler than core temperature.', ar: 'موضع صفن يبقي إنتاج حيوانات منوية أبرد من حرارة لب.' },
    optionRationales: [
      { en: 'infection protection is not why testes descend externally', ar: 'حماية عدوى ليست سبب نزول خصيتين خارجياً بالصفن' },
      { en: 'testosterone production continues at core temperature in undescended testes', ar: 'إنتاج تستوستيرون يستمر بحرارة لب بخصيتين غير نازلتين' },
      { en: 'Correct — spermatogenesis needs temperature below core for normal quality', ar: 'صحيح — تكون حيوانات منوية يحتاج حرارة تحت لب لجودة طبيعية' },
      { en: 'sunlight plays no role in sperm production physiology', ar: 'ضوء شمس لا دور له بفسيولوجيا إنتاج حيوانات منوية' },
    ],
  },
  'q-L02-028-02': {
    vignette: { en: 'LH stimulates interstitial cells to synthesise male hormone.', ar: 'هرمون ملوتن يحفز خلايا خلالية لتصنيع هرمون ذكري.' },
    optionRationales: [
      { en: 'Sertoli cells nourish developing sperm inside seminiferous tubules', ar: 'خلايا سيرتولي تغذي حيوانات منوية نامية داخل أنابيب منوية' },
      { en: 'Correct — leydig cells between tubules produce testosterone under LH', ar: 'صحيح — خلايا ليديغ بين أنابيب تنتج تستوستيروناً تحت هرمون ملوتن' },
      { en: 'spermatogonia are germ stem cells becoming sperm eventually', ar: 'خلايا منوية أولية خلايا جذعية جرثومية تصبح حيوانات منوية' },
      { en: 'epididymis matures and stores sperm, not testosterone synthesis', ar: 'بربخ ينضج ويخزن حيوانات منوية لا يصنع تستوستيروناً' },
    ],
  },
  'q-L02-028-03': {
    vignette: { en: 'Sperm meets oocyte before the zygote reaches uterus.', ar: 'حيوان منوي يقابل بويضة قبل وصول لاقحة إلى رحم.' },
    optionRationales: [
      { en: 'cervix is passage sperm traverse, not fertilisation site', ar: 'عنق رحم ممر يعبره حيوان منوي لا موقع إخصاب' },
      { en: 'uterus is implantation site days after fertilisation occurs', ar: 'رحم موقع انغراس بعد أيام من حدوث إخصاب' },
      { en: 'Correct — ampulla\'s widened tube hosts sperm-oocyte meeting normally', ar: 'صحيح — أمبولة أنبوب موسعة تستضيف لقاء حيوان منوي وبويضة طبيعياً' },
      { en: 'oocyte leaves ovary before fertilisation can occur', ar: 'بويضة تغادر مبيضاً قبل إمكان حدوث إخصاب أصلاً' },
    ],
  },
  'q-L02-028-04': {
    vignette: { en: 'LH surge triggers ovulation near mid-cycle in regular cycles.', ar: 'طفرة هرمون ملوتن تحفز إباضة قرب منتصف دورة منتظمة.' },
    optionRationales: [
      { en: 'day twenty-eight is when next menstruation begins instead', ar: 'يوم ثمانية وعشرين وقت بدء حيض تالٍ بدلاً' },
      { en: 'early follicular days precede mature follicle ovulation substantially', ar: 'أيام جريبية مبكرة تسبق إباضة جريب ناضج بكثير' },
      { en: 'that is luteal phase after ovulation already happened', ar: 'ذلك طور أصفري بعد حدوث إباضة فعلاً قبلها' },
      { en: 'Correct — mid-cycle ovulation leaves roughly two-week luteal phase', ar: 'صحيح — إباضة منتصف دورة تترك طوراً أصفرياً نحو أسبوعين' },
    ],
  },
  'q-L02-028-05': {
    vignette: { en: 'A home test turns positive after a missed period.', ar: 'اختبار منزل يصبح إيجابياً بعد تأخر دورة شهرية متوقعة.' },
    optionRationales: [
      { en: 'FSH drives follicle growth, not pregnancy test detection', ar: 'هرمون منشط جريب يقود نمو جريب لا كشف اختبار حمل' },
      { en: 'progesterone rises each luteal phase without pregnancy too', ar: 'بروجستيرون يرتفع كل طور أصفري دون حمل أيضاً' },
      { en: 'oestrogen fluctuates across cycle and pregnancy nonspecifically', ar: 'إستروجين يتقلب عبر دورة وحمل بشكل غير نوعي' },
      { en: 'Correct — trophoblast hCG maintains corpus luteum after implantation', ar: 'صحيح — hCG أرومة مغذية يحافظ جسماً أصفرياً بعد انغراس جنين' },
    ],
  },
  'q-L02-028-06': {
    vignette: { en: 'After ovulation, ruptured follicle transforms into a hormone gland.', ar: 'بعد إباضة يتحول جريب ممزق لغدة هرمونية مؤقتة بالجسم.' },
    optionRationales: [
      { en: 'FSH comes from anterior pituitary, not corpus luteum', ar: 'هرمون منشط جريب من نخامية أمامية لا جسم أصفري' },
      { en: 'only one oocyte was released at ovulation already', ar: 'بويضة واحدة أطلقت عند إباضة فعلاً قبل تحول' },
      { en: 'Correct — progesterone prepares and stabilises endometrium for possible implantation', ar: 'صحيح — بروجستيرون يحضر ويثبت بطانة رحم لانغراس محتمل قادم' },
      { en: 'endometrial shedding happens when progesterone falls without pregnancy', ar: 'تساقط بطانة يحدث عندما ينخفض بروجستيرون دون حمل' },
    ],
  },
  'q-L02-028-07': {
    vignette: { en: 'Intercourse several days before ovulation can still conceive.', ar: 'جماع قبل إباضة بعدة أيام ما زال يمكنه إخصاب.' },
    optionRationales: [
      { en: 'Correct — sperm survive days in cervical mucus awaiting ovulation', ar: 'صحيح — حيوانات منوية تعيش أياماً بمخاط عنقي منتظرة إباضة' },
      { en: 'oocyte viability is about a day after release', ar: 'قابلية بويضة حياة نحو يوم بعد إطلاقها فقط' },
      { en: 'sperm survival is measured in days, not hour', ar: 'بقاء حيوانات منوية يقاس بأيام لا ساعة واحدة' },
      { en: 'ovulation timing varies; mid-cycle is typical pattern', ar: 'توقيت إباضة يتغير ومنتصف دورة نمط نموذجي عام' },
    ],
  },
  'q-L02-028-08': {
    vignette: { en: 'Tubal damage history raises concern in early pregnancy pain.', ar: 'تاريخ ضرر أنبوبي يثير قلقاً بألم حمل مبكر مفاجئ.' },
    optionRationales: [
      { en: 'regular cycles do not damage fallopian tube transport', ar: 'دورات منتظمة لا تضر نقل أنبوب فالوب للجنين' },
      { en: 'Correct — infection or surgery scars tube, trapping migrating embryo', ar: 'صحيح — عدوى أو جراحة تندب أنبوباً فتحبس جنيناً مهاجراً' },
      { en: 'oral contraception generally lowers ectopic risk by preventing pregnancy', ar: 'منع حمل فموي يخفض عموماً خطر خارج رحم بمنع حمل' },
      { en: 'breastfeeding history does not scar fallopian tubes mechanically', ar: 'تاريخ رضاعة لا يندب أنابيب فالوب بشكل ميكانيكي' },
    ],
  },
  'q-L02-028-09': {
    vignette: { en: 'Pelvic examination is difficult until patient empties bladder.', ar: 'فحص حوض صعب حتى تفرغ مريضة مثانتها قبل فحص.' },
    optionRationales: [
      { en: 'Correct — distended anterior bladder displaces uterus upward and backward', ar: 'صحيح — مثانة أمامية منتفخة تزيح رحماً لأعلى وللخلف معاً' },
      { en: 'rectum lies behind uterus; bladder lies in front', ar: 'مستقيم خلف رحم ومثانة أمام رحم بالحوض' },
      { en: 'bladder and uterus are separate neighbouring pelvic organs', ar: 'مثانة ورحم عضوا حوض متجاوران منفصلان تماماً تشريحياً' },
      { en: 'bladder fullness does not change vaginal acidity meaningfully', ar: 'امتلاء مثانة لا يغير حموضة مهبل بشكل مهم' },
    ],
  },
  'q-L02-028-10': {
    vignette: { en: 'Heavy flooding periods prompt assessment of menstrual loss volume.', ar: 'دورات غزيرة مفيضة تستدعي تقييم حجم فقد حيض شهري.' },
    optionRationales: [
      { en: 'that volume would cause severe anaemia and shock', ar: 'ذلك حجم يسبب فقر دم شديداً وصدمة دورانية' },
      { en: 'that understates normal loss; spotting only approaches it', ar: 'هذا يقلل فقداً طبيعياً وتنقيط فقط يقاربه حجماً' },
      { en: 'that range is heavy menstrual bleeding needing evaluation', ar: 'ذلك نطاق نزيف حيضي غزير يحتاج تقييماً طبياً' },
      { en: 'Correct — typical loss sits within this moderate range monthly', ar: 'صحيح — فقد نموذجي يجلس داخل هذا نطاق معتدل شهرياً' },
    ],
  },
  'q-L02-028-11': {
    vignette: { en: 'Hot flushes and irregular periods arrive in early fifties.', ar: 'هبات ساخنة ودورات غير منتظمة تصل أوائل خمسينات عمر.' },
    optionRationales: [
      { en: 'progesterone falls as ovulation becomes irregular, not rises', ar: 'بروجستيرون ينخفض مع عدم انتظام إباضة لا يرتفع' },
      { en: 'Correct — declining ovarian oestrogen causes vasomotor and urogenital symptoms', ar: 'صحيح — إستروجين مبيضي منخفض يسبب أعراضاً وعائية حركية وبولية تناسلية' },
      { en: 'testosterone excess does not explain menopausal flush pattern', ar: 'زيادة تستوستيرون لا تفسر نمط هبات سن يأس' },
      { en: 'tumour is not assumed; perimenopause fits age and symptoms', ar: 'ورم لا يفترض وسن يأس يناسب عمراً وأعراضاً' },
    ],
  },
  'q-L02-028-12': {
    vignette: { en: 'Positive pregnancy test with severe one-sided pelvic pain.', ar: 'اختبار حمل إيجابي مع ألم حوض شديد جانب واحد.' },
    optionRationales: [
      { en: 'Correct — tubal rupture bleeds internally causing shock without visible loss', ar: 'صحيح — تمزق أنبوبي ينزف داخلياً مسبباً صدمة دون فقد ظاهر' },
      { en: 'ectopic pregnancy can rupture; watchful dismissal is dangerous', ar: 'حمل خارج رحم قد يتمزق وتجاهل مراقب خطير' },
      { en: 'severe unilateral pain signals possible rupture, not mildness', ar: 'ألم شديد أحادي يشير لتمزق محتمل لا خفة' },
      { en: 'future ovulation concern is secondary to life-threatening bleeding', ar: 'قلق إباضة مستقبلية ثانوي أمام نزيف مهدد حياة' },
    ],
  },
};
