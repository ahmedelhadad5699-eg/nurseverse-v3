/**
 * Phase 142 question depth, batch 142 — quiz-NV-L06-025 (Paediatric Medication Calculations), quiz-NV-L06-026 (Oral Medication Administration), quiz-NV-L06-027 (Intravenous Medication Administration), quiz-NV-L06-028 (Intramuscular and Subcutaneous Injections), quiz-NV-L06-029 (Topical, Eye, Ear and Nasal Medications), quiz-NV-L06-030 (IV Medication Safety and Infusion Reactions).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH142_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L06-025 — Paediatric Medication Calculations
  'q-L06-025-01': {
    vignette: { en: 'Child weighed before calculating prescribed medicine dose amount.', ar: 'طفل وزن قبل حساب كمية جرعة دواء موصوف.' },
    optionRationales: [
      { en: 'age alone ignores size differences between same-age children', ar: 'عمر وحده يتجاهل اختلافات حجم أطفال عمر نفسه' },
      { en: 'Correct — body weight is standard basis for paediatric dosing', ar: 'صحيح — وزن جسم أساس قياسي جرعات أطفال' },
      { en: 'height alone does not reflect mass or clearance', ar: 'طول وحده لا يعكس كتلة أو تصفية' },
      { en: 'surface area suits specific drugs, not most paediatric doses', ar: 'مساحة سطح تناسب أدوية نوعية لا معظم جرعات أطفال' },
    ],
  },
  'q-L06-025-02': {
    vignette: { en: 'Decimal error in small child dose calculation reviewed.', ar: 'خطأ عشري حساب جرعة طفل صغير روجع.' },
    optionRationales: [
      { en: 'children weigh less, so relative overdose is larger', ar: 'أطفال يزنون أقل فجرعة زائدة نسبية أكبر' },
      { en: 'smaller blood volume concentrates error effect, not protects', ar: 'حجم دم أصغر يركز تأثير خطأ لا يحمي' },
      { en: 'Correct — narrow therapeutic margin makes tenfold error especially dangerous', ar: 'صحيح — هامش علاجي ضيق يجعل خطأ عشرة أضعاف خطيراً' },
      { en: 'metabolism speed varies by age and drug, not always faster', ar: 'سرعة استقلاب تختلف عمراً ودواء لا أسرع دائماً' },
    ],
  },
  'q-L06-025-03': {
    vignette: { en: 'Parent measures child liquid medicine at home kitchen.', ar: 'والد يقيس دواء طفل سائلاً بمطبخ منزل.' },
    optionRationales: [
      { en: 'household teaspoon volume varies and doses child inaccurately', ar: 'حجم ملعقة شاي منزلية يختلف ويجرع طفلاً غير دقيق' },
      { en: 'intramuscular syringe risks wrong route confusion and needle injury', ar: 'محقنة عضلية تخاطر التباس طريق خطأ وإصابة إبرة' },
      { en: 'dessert spoon is unstandardised and too large measure', ar: 'ملعقة حلوى غير قياسية ومقياس كبير جداً' },
      { en: 'Correct — oral syringe measures small volumes accurately and safely', ar: 'صحيح — محقنة فموية تقيس أحجاماً صغيرة بدقة وأمان' },
    ],
  },
  'q-L06-025-04': {
    vignette: { en: 'Same paediatric liquid stocked in several different strengths.', ar: 'سائل أطفال نفسه مخزن بقوى مختلفة عدة.' },
    optionRationales: [
      { en: 'Correct — check strength on actual container before calculating volume', ar: 'صحيح — افحص قوة حاوية فعلية قبل حساب حجم' },
      { en: 'assuming usual strength fails when different concentration supplied', ar: 'افتراض قوة معتادة يفشل عندما تركيز مختلف يورد' },
      { en: 'adult strength may overdose child with same volume', ar: 'قوة بالغ قد تفرط جرعة طفل حجم نفسه' },
      { en: 'routine dilution invents concentration and calculation error risk', ar: 'تخفيف روتيني يخترع تركيزاً وخطر خطأ حساب' },
    ],
  },
  'q-L06-025-05': {
    vignette: { en: 'Toddler turns away and clamps mouth against medicine.', ar: 'طفل دارج يدير وجهه ويغلق فمه مقابل دواء.' },
    optionRationales: [
      { en: 'pinching nose and forcing risks aspiration and trauma', ar: 'قرص أنف وإجبار يخاطران شفطاً وصدمة' },
      { en: 'Correct — small amounts slowly, side of mouth, gentle holding', ar: 'صحيح — كميات صغيرة ببطء جانب فم وإمساك لطيف' },
      { en: 'full bottle unfinished leaves dose amount completely unknown', ar: 'قارورة كاملة غير منتهية تترك كمية جرعة مجهولة' },
      { en: 'skipping dose omits treatment without prescriber review first', ar: 'تخطي جرعة يحذف علاجاً دون مراجعة واصف أولاً' },
    ],
  },
  'q-L06-025-06': {
    vignette: { en: 'Calculated volume too tiny to measure reliably with syringe.', ar: 'حجم محسوب صغير جداً قياسه موثوقاً محقنة.' },
    optionRationales: [
      { en: 'rounding up doubles dose for small child dangerously', ar: 'تقريب لأعلى يضاعف جرعة طفل صغير خطيراً' },
      { en: 'teaspoon cannot measure tiny volume with any accuracy', ar: 'ملعقة شاي لا تقيس حجماً صغيراً أي دقة' },
      { en: 'Correct — request more dilute preparation to measure accurately', ar: 'صحيح — اطلب تحضيراً أكثر تخفيفاً قياسه بدقة' },
      { en: 'undiluted tiny volume measurement error becomes large relative overdose', ar: 'خطأ قياس حجم صغير غير مخفف يصبح جرعة نسبية كبيرة' },
    ],
  },
  'q-L06-025-07': {
    vignette: { en: 'Medicine mixed into full feed bottle for infant.', ar: 'دواء خلط قارورة تغذية كاملة لرضيع.' },
    optionRationales: [
      { en: 'colour change is trivial beside unknown dose problem', ar: 'تغير لون تافه بجانب مشكلة جرعة مجهولة' },
      { en: 'milk temperature does not explain avoiding full bottle', ar: 'حرارة حليب لا تفسر تجنب قارورة كاملة' },
      { en: 'policy reflects real dose uncertainty, not bureaucracy only', ar: 'سياسة تعكس عدم يقين جرعة حقيقي لا بيروقراطية فقط' },
      { en: 'Correct — unfinished bottle means dose taken is unknown', ar: 'صحيح — قارورة غير منتهية تعني جرعة مأخوذة مجهولة' },
    ],
  },
  'q-L06-025-08': {
    vignette: { en: 'Parents taught home medicine plan before child discharge.', ar: 'والدان علما خطة دواء منزل قبل خروج طفل.' },
    optionRationales: [
      { en: 'Correct — missed-dose advice specific to medicine and written down', ar: 'صحيح — نصيحة جرعة فائتة نوعية دواء ومكتوبة' },
      { en: 'doubling next dose risks overdose in small child', ar: 'مضاعفة جرعة تالية تخاطر جرعة زائدة طفل صغير' },
      { en: 'skipping two doses loses treatment effect without advice', ar: 'تخطي جرعتين يفقد تأثير علاج دون نصيحة' },
      { en: 'verbal only advice is forgotten or misremembered home', ar: 'نصيحة شفهية فقط تنسى أو تذكر خطأ منزلاً' },
    ],
  },
  'q-L06-025-09': {
    vignette: { en: 'Tablet form considered for young child on ward.', ar: 'شكل قرص اعتبر لطفل صغير بجناح.' },
    optionRationales: [
      { en: 'favourite drink does not assess choking risk from tablet', ar: 'مشروب مفضل لا يقيم خطر اختناق قرص' },
      { en: 'Correct — assess ability to swallow tablet safely first', ar: 'صحيح — قيم قدرة بلع قرص آمناً أولاً' },
      { en: 'room number is identification, not swallowing safety assessment', ar: 'رقم غرفة تعريف لا تقييم سلامة بلع' },
      { en: 'visiting time has no bearing on tablet choking risk', ar: 'وقت زيارة لا علاقة خطر اختناق قرص' },
    ],
  },
  'q-L06-025-10': {
    vignette: { en: 'Weight-based dose multiplied from per-kilogram order for child.', ar: 'جرعة حسب وزن ضربت أمر لكل كيلوغرام لطفل.' },
    optionRationales: [
      { en: 'adding numbers instead of multiplying understates weight-based dose', ar: 'جمع أرقام بدل ضرب يقلل جرعة حسب وزن' },
      { en: 'halving weight ignores per-kilogram multiplication required by order', ar: 'تنصيف وزن يتجاهل ضرب لكل كيلوغرام يطلبه أمر' },
      { en: 'Correct — weight multiplied by per-kilogram amount gives total dose', ar: 'صحيح — وزن مضروب كمية لكل كيلوغرام يعطي جرعة كلية' },
      { en: 'that result doubles correct weight-based calculation amount here', ar: 'تلك نتيجة تضاعف كمية حساب حسب وزن صحيحة' },
    ],
  },
  'q-L06-025-11': {
    vignette: { en: 'Calculated child dose exceeds recognised adult maximum ceiling.', ar: 'جرعة طفل محسوبة تتجاوز سقف أقصى بالغ معترفاً.' },
    optionRationales: [
      { en: 'giving calculated dose breaches adult maximum safety ceiling', ar: 'إعطاء جرعة محسوبة يخرق سقف سلامة أقصى بالغ' },
      { en: 'half dose invents amount without prescriber clarification first', ar: 'نصف جرعة يخترع كمية دون استيضاح واصف أولاً' },
      { en: 'adult maximum without asking still needs prescriber confirmation', ar: 'أقصى بالغ دون سؤال يحتاج تأكيد واصف أيضاً' },
      { en: 'Correct — adult maximum is ceiling; clarify with prescriber', ar: 'صحيح — أقصى بالغ سقف واستوضح مع واصف' },
    ],
  },
  'q-L06-025-12': {
    vignette: { en: 'Paediatric dose checked through layered safety verification process.', ar: 'جرعة أطفال فحصت عبر عملية تحقق سلامة متطبقة.' },
    optionRationales: [
      { en: 'Correct — weight, actual concentration, double check and reference range', ar: 'صحيح — وزن وتركيز فعلي وفحص مزدوج ونطاق مرجع' },
      { en: 'age rules of thumb ignore individual weight differences', ar: 'قواعد عمر تقريبية تتجاهل اختلافات وزن فردية' },
      { en: 'estimated weight introduces large relative dose error children', ar: 'وزن مقدر يدخل خطأ جرعة نسبياً كبيراً أطفالاً' },
      { en: 'single checking removes independent barrier against decimal errors', ar: 'فحص واحد يزيل حاجزاً مستقلاً مقابل أخطاء عشرية' },
    ],
  },
  // quiz-NV-L06-026 — Oral Medication Administration
  'q-L06-026-01': {
    vignette: { en: 'Oral tablets prescribed for patient who cannot swallow safely.', ar: 'أقراص فموية وصفت لمريض لا يبلع آمناً.' },
    optionRationales: [
      { en: 'hunger does not prevent oral drug absorption generally', ar: 'جوع لا يمنع امتصاص دواء فموي عموماً' },
      { en: 'tablet form is designed for oral route use', ar: 'شكل قرص مصمم استخدام طريق فموي' },
      { en: 'Correct — vomiting or unconsciousness makes oral route unsafe', ar: 'صحيح — قيء أو فقد وعي يجعل طريقاً فموياً غير آمن' },
      { en: 'older age alone does not forbid oral medicines', ar: 'عمر أكبر وحده لا يحظر أدوية فموية' },
    ],
  },
  'q-L06-026-02': {
    vignette: { en: 'Modified-release tablet crushed into food for easier swallowing.', ar: 'قرص إطلاق معدل سحق طعاماً بلعاً أسهل.' },
    optionRationales: [
      { en: 'taste improvement is irrelevant beside dose dumping danger', ar: 'تحسين طعم غير مهم بجانب خطر إغراق جرعة' },
      { en: 'crushing increases peak side effects, not reduces them', ar: 'سحق يزيد آثار ذروة جانبية لا يقللها' },
      { en: 'faster absorption here is uncontrolled and unsafe surge', ar: 'امتصاص أسرع هنا اندفاع غير مضبوط وغير آمن' },
      { en: 'Correct — crushing destroys release mechanism, whole dose released at once', ar: 'صحيح — سحق يدمر آلية إطلاق فتطلق جرعة كاملة دفعة' },
    ],
  },
  'q-L06-026-03': {
    vignette: { en: 'Tablet taken lying flat with little water overnight.', ar: 'قرص أخذ مستلقياً مسطحاً ماء قليل ليلاً.' },
    optionRationales: [
      { en: 'Correct — lodged tablet irritates oesophagus causing pain and ulceration', ar: 'صحيح — قرص عالق يهيج مريئاً فيسبب ألماً وتقرحاً' },
      { en: 'rash is systemic allergy sign, not local lodgement', ar: 'طفح علامة حساسية جهازية لا انحشار محلي' },
      { en: 'deafness has no connection to oesophageal tablet lodgement', ar: 'صمم لا علاقة انحشار قرص مريئي' },
      { en: 'joint pain does not follow tablet sticking oesophagus', ar: 'ألم مفصل لا يتبع التصاق قرص مريئاً' },
    ],
  },
  'q-L06-026-04': {
    vignette: { en: 'Antibiotic taken with large glass of milk daily.', ar: 'مضاد أخذ كوب حليب كبير يومياً.' },
    optionRationales: [
      { en: 'insulin is injected; dairy binding is gut interaction', ar: 'أنسولين يحقن وارتباط ألبان تفاعل أمعاء' },
      { en: 'Correct — dairy calcium binds some antibiotics, reducing gut absorption', ar: 'صحيح — كالسيوم ألبان يرتبط مضادات بعض فيقلل امتصاص أمعاء' },
      { en: 'oxygen is inhaled gas, not bound by dairy', ar: 'أكسجين غاز مستنشق لا يرتبط ألباناً' },
      { en: 'saline is intravenous fluid unaffected by dairy intake', ar: 'محلول ملحي سائل وريدي لا يتأثر تناول ألبان' },
    ],
  },
  'q-L06-026-05': {
    vignette: { en: 'Stroke patient cannot swallow whole tablets safely anymore.', ar: 'مريض سكتة لا يبلع أقراصاً كاملة آمناً بعد.' },
    optionRationales: [
      { en: 'crushing any tablet may destroy coating or release mechanism', ar: 'سحق أي قرص قد يدمر غطاء أو آلية إطلاق' },
      { en: 'opening any capsule may alter dose or irritate gut', ar: 'فتح أي كبسولة قد يغير جرعة أو يهيج أمعاء' },
      { en: 'Correct — check liquid or dispersible form, ask pharmacist', ar: 'صحيح — افحص شكلاً سائلاً أو قابل تشتت واسأل صيدلياً' },
      { en: 'skipping drug omits needed treatment without alternative sought', ar: 'تخطي دواء يحذف علاجاً لازماً دون بديل مطلوب' },
    ],
  },
  'q-L06-026-06': {
    vignette: { en: 'Patient vomits shortly after swallowing prescribed oral dose.', ar: 'مريض يتقيأ بعد بلع جرعة فموية موصوفة بقليل.' },
    optionRationales: [
      { en: 'repeating full dose risks double absorption already occurred', ar: 'تكرار جرعة كاملة يخاطر امتصاصاً مزدوجاً حدث أصلاً' },
      { en: 'double dose compounds unknown absorption with overdose risk', ar: 'جرعة مضاعفة تضاعف امتصاصاً مجهولاً خطر جرعة زائدة' },
      { en: 'ignoring vomit leaves dose omission undocumented and unreviewed', ar: 'تجاهل قيء يترك حذف جرعة غير موثق ومراجع' },
      { en: 'Correct — report and clarify rather than repeating dose blindly', ar: 'صحيح — أبلغ واستوضح بدل تكرار جرعة عمياً' },
    ],
  },
  'q-L06-026-07': {
    vignette: { en: 'Tablets left on locker for patient take later.', ar: 'أقراص تركت خزانة مريض يأخذها لاحقاً.' },
    optionRationales: [
      { en: 'Correct — leaving bedside removes administration check and record', ar: 'صحيح — ترك جانب سرير يزيل فحص إعطاء وسجلاً' },
      { en: 'space waste is trivial beside wrong patient risk', ar: 'هدر مساحة تافه بجانب خطر مريض خطأ' },
      { en: 'fire risk is not main bedside medicine danger', ar: 'خطر حريق ليس خطر دواء جانب سرير رئيسياً' },
      { en: 'drug itself unchanged; supervision and record are lost', ar: 'دواء نفسه لا يتغير وإشراف وسجل يفقدان' },
    ],
  },
  'q-L06-026-08': {
    vignette: { en: 'Grapefruit juice daily with prescribed cardiac medicine therapy.', ar: 'عصير جريب فروت يومياً علاج دواء قلبي موصوف.' },
    optionRationales: [
      { en: 'saline has no metabolic enzyme interaction with grapefruit', ar: 'محلول ملحي لا تفاعل إنزيم استقلابي جريب فروت' },
      { en: 'Correct — grapefruit inhibits metabolism of some cardiac drugs', ar: 'صحيح — جريب فروت يثبط استقلاب أدوية قلبية بعض' },
      { en: 'oxygen therapy is unaffected by grapefruit juice intake', ar: 'علاج أكسجين لا يتأثر تناول عصير جريب فروت' },
      { en: 'insulin only is too narrow; many drugs interact', ar: 'أنسولين فقط ضيق جداً وأدوية كثيرة تتفاعل' },
    ],
  },
  'q-L06-026-09': {
    vignette: { en: 'Warfarin teaching covers green vegetables in daily diet.', ar: 'تعليم وارفارين يغطي خضاراً خضراء غذاء يومياً.' },
    optionRationales: [
      { en: 'avoiding all vegetables causes swings when intake resumes', ar: 'تجنب كل خضار يسبب تأرجحات عندما يستأنف تناول' },
      { en: 'more grapefruit may interact and destabilise anticoagulant control', ar: 'جريب فروت أكثر قد يتفاعل ويزعزع ضبط مضاد تخثر' },
      { en: 'Correct — consistency in vitamin K foods keeps effect predictable', ar: 'صحيح — ثبات أطعمة فيتامين K يبقي تأثيراً متوقعاً' },
      { en: 'doubling doses risks bleeding and is never taught', ar: 'مضاعفة جرعات تخاطر نزيفاً ولا تعلم أبداً' },
    ],
  },
  'q-L06-026-10': {
    vignette: { en: 'Tablets found hidden in patient bedside drawer stockpile.', ar: 'أقراص وجدت مخفية درج جانب سرير مريض مخزوناً.' },
    optionRationales: [
      { en: 'leaving tablets enables later overdose from hoarded supply', ar: 'ترك أقراص يمكن جرعة زائدة لاحقة إمداد مكنوز' },
      { en: 'extra doses add to hoard and overdose risk', ar: 'جرعات إضافية تضاف كنزاً وخطر جرعة زائدة' },
      { en: 'ignoring hoarding misses self-harm and adherence warning signs', ar: 'تجاهل اكتناز يفوت علامات إيذاء نفس والتزام' },
      { en: 'Correct — check mouth after administration and report concern', ar: 'صحيح — افحص فماً بعد إعطاء وأبلغ قلقاً' },
    ],
  },
  'q-L06-026-11': {
    vignette: { en: 'Oral medicines prescribed despite obstructed bowel and vomiting.', ar: 'أدوية فموية وصفت رغم أمعاء مسدودة وقيء.' },
    optionRationales: [
      { en: 'Correct — bowel obstruction blocks absorption and risks vomiting aspiration', ar: 'صحيح — انسداد أمعاء يحصر امتصاصاً ويخاطر شفط قيء' },
      { en: 'mild headache does not impair oral route function', ar: 'صداع خفيف لا يعتل وظيفة طريق فموي' },
      { en: 'normal diet shows gut working and route suitable', ar: 'غذاء عادي يظهر أمعاء عاملة وطريقاً مناسباً' },
      { en: 'healed scar has no effect on oral absorption', ar: 'ندبة ملتئمة لا تأثير امتصاص فموي' },
    ],
  },
  'q-L06-026-12': {
    vignette: { en: 'Home medicine teaching before discharge from hospital ward.', ar: 'تعليم دواء منزل قبل خروج جناح مستشفى.' },
    optionRationales: [
      { en: 'one container mixes identities and invites wrong tablet selection', ar: 'حاوية واحدة تخلط هويات وتدعو اختيار قرص خطأ' },
      { en: 'Correct — read label each time, use supplied measure', ar: 'صحيح — اقرأ ملصقاً كل مرة واستخدم مقياساً مورداً' },
      { en: 'sharing family medicine risks allergy, dose and indication errors', ar: 'مشاركة دواء عائلة تخاطر حساسية وجرعة واستطباباً خطأ' },
      { en: 'stopping when better may relapse condition or resistance', ar: 'إيقاف عند تحسن قد ينكس حالة أو مقاومة' },
    ],
  },
  // quiz-NV-L06-027 — Intravenous Medication Administration
  'q-L06-027-01': {
    vignette: { en: 'Intravenous antibiotic due through peripheral cannula this morning.', ar: 'مضاد وريدي مستحق قنية طرفية هذا صباح.' },
    optionRationales: [
      { en: 'fasting status does not confirm cannula position or patency', ar: 'حالة صيام لا تؤكد موضع قنية أو سالكية' },
      { en: 'quiet room helps concentration but not line safety', ar: 'غرفة هادئة تساعد تركيزاً لا سلامة خط' },
      { en: 'cold bag is storage issue, not vein confirmation', ar: 'كيس بارد مسألة تخزين لا تأكيد وريد' },
      { en: 'Correct — confirm line patent and correctly placed in vein', ar: 'صحيح — أكد خطاً سالكاً وموضوعاً صحيحاً وريداً' },
    ],
  },
  'q-L06-027-02': {
    vignette: { en: 'Hub scrubbed before accessing central line for medicines.', ar: 'محور فرك قبل وصول خط مركزي أدوية.' },
    optionRationales: [
      { en: 'Correct — catheter hub is commonest bloodstream infection entry point', ar: 'صحيح — محور قسطرة نقطة دخول عدوى دم أشيع' },
      { en: 'skin matters at insertion, hub access is repeated risk', ar: 'جلد مهم إدخالاً ووصول محور خطر متكرر' },
      { en: 'drip stand does not connect directly to bloodstream', ar: 'حامل تنقيط لا يتصل مباشرة مجرى دم' },
      { en: 'bed rails are environmental surface, not line entry', ar: 'قضبان سرير سطح بيئي لا دخول خط' },
    ],
  },
  'q-L06-027-03': {
    vignette: { en: 'Red cord along vein above cannula insertion site.', ar: 'حبل أحمر على وريد فوق موقع إدخال قنية.' },
    optionRationales: [
      { en: 'dry cough points airway, not inflamed peripheral vein', ar: 'سعال جاف يشير مجرى هواء لا وريداً طرفياً ملتهباً' },
      { en: 'Correct — pain, redness, warmth and cord follow vein inflammation', ar: 'صحيح — ألم واحمرار ودفء وحبل تتبع التهاب وريد' },
      { en: 'deafness has no relation to cannula vein inflammation', ar: 'صمم لا علاقة التهاب وريد قنية' },
      { en: 'trunk rash suggests allergy rather than local phlebitis', ar: 'طفح جذع يقترح حساسية لا التهاب وريد محلياً' },
    ],
  },
  'q-L06-027-04': {
    vignette: { en: 'Sudden breathlessness during intravenous line manipulation on ward.', ar: 'ضيق نفس مفاجئ أثناء مناورة خط وريدي جناح.' },
    optionRationales: [
      { en: 'slow rash fits allergy, not air entering circulation', ar: 'طفح بطيء يناسب حساسية لا هواء يدخل دورة' },
      { en: 'constipation is unrelated to intravenous air embolism event', ar: 'إمساك لا علاقة حدث صمة هواء وريدية' },
      { en: 'Correct — sudden breathlessness and chest pain signal air embolism', ar: 'صحيح — ضيق نفس مفاجئ وألم صدر يشيران صمة هواء' },
      { en: 'joint stiffness does not follow air embolism presentation', ar: 'تيبس مفصل لا يتبع عرض صمة هواء' },
    ],
  },
  'q-L06-027-05': {
    vignette: { en: 'Concentrated intravenous drug requires dilution before administration begins.', ar: 'دواء وريدي مركز يتطلب تخفيفاً قبل بدء إعطاء.' },
    optionRationales: [
      { en: 'undiluted slowly still damages vein wall high concentration', ar: 'غير مخفف ببطء يضر جدار وريد تركيز عالٍ أيضاً' },
      { en: 'bolus delivery maximises peak and vein injury risk', ar: 'توصيل دفعة يعظم ذروة وخطر إصابة وريد' },
      { en: 'half dose under-treats and ignores dilution requirement entirely', ar: 'نصف جرعة يعالج ناقصاً ويتجاهل متطلب تخفيف كلياً' },
      { en: 'Correct — dilute as product requires, give at prescribed rate', ar: 'صحيح — خفف كما يتطلب منتج وأعط معدلاً موصوفاً' },
    ],
  },
  'q-L06-027-06': {
    vignette: { en: 'Two intravenous drugs scheduled through same line sequentially.', ar: 'دواءان وريديان مجدولان خطاً نفسه تتابعياً.' },
    optionRationales: [
      { en: 'Correct — check compatibility before combining or sequential line use', ar: 'صحيح — افحص توافقاً قبل جمع أو استخدام خط تتابعي' },
      { en: 'mixing and watching risks precipitate particles entering patient', ar: 'خلط ومراقبة يخاطران جسيمات راسب تدخل مريضاً' },
      { en: 'giving both fast compounds incompatibility and rate errors', ar: 'إعطاء كليهما سريعاً يضاعف عدم توافق وأخطاء معدل' },
      { en: 'always together ignores known drug incompatibility combinations list', ar: 'معاً دائماً يتجاهل تركيبات عدم توافق دواء معروفة' },
    ],
  },
  'q-L06-027-07': {
    vignette: { en: 'Cannula site swelling and coolness during fluid infusion.', ar: 'تورم موقع قنية وبرودة أثناء تسريب سائل.' },
    optionRationales: [
      { en: 'increasing rate pumps more fluid into surrounding tissue', ar: 'زيادة معدل تضخ سائلاً أكثر نسيجاً محيطاً' },
      { en: 'Correct — stop infusion, remove cannula and escalate assessment', ar: 'صحيح — أوقف تسريباً وأزل قنية وصعّد تقييماً' },
      { en: 'massage spreads infiltrated fluid and irritates tissue further', ar: 'تدليك ينشر سائلاً مرتشحاً ويهيج نسيجاً أكثر' },
      { en: 'ignoring infiltration allows tissue injury volume to grow', ar: 'تجاهل ارتشاح يسمح حجم إصابة نسيج ينمو' },
    ],
  },
  'q-L06-027-08': {
    vignette: { en: 'Infusion rate limit checked before starting prescribed antibiotic.', ar: 'حد معدل تسريب فحص قبل بدء مضاد موصوف.' },
    optionRationales: [
      { en: 'flush saline has no strict drug infusion rate limit', ar: 'غسل ملحي لا حد معدل تسريب دواء صارم' },
      { en: 'lock flush is small volume maintenance, not rate-critical drug', ar: 'غسل قفل صيانة حجم صغير لا دواء حرج معدل' },
      { en: 'Correct — vancomycin rapid infusion causes flushing histamine reaction', ar: 'صحيح — تسريب فانكوميسين سريع يسبب تفاعل احمرار هيستامين' },
      { en: 'irrigation water is not intravenous infusion drug therapy', ar: 'ماء ري ليس علاج دواء تسريب وريدي' },
    ],
  },
  'q-L06-027-09': {
    vignette: { en: 'Fever and chills begin during intravenous infusion therapy.', ar: 'حمى وقشعريرة تبدآن أثناء علاج تسريب وريدي.' },
    optionRationales: [
      { en: 'speeding infusion worsens reaction or contaminated fluid delivery', ar: 'تسريع تسريب يفاقم تفاعلاً أو توصيل سائل ملوث' },
      { en: 'antipyretic only masks fever while cause continues infusing', ar: 'خافض حرارة فقط يقنع حمى بينما سبب يستمر تسريباً' },
      { en: 'continuing observation risks sepsis or reaction progression unchecked', ar: 'استمرار ملاحظة يخاطر إنتاناً أو تقدم تفاعل دون فحص' },
      { en: 'Correct — stop infusion, assess patient and escalate promptly', ar: 'صحيح — أوقف تسريباً وقيم مريضاً وصعّد سريعاً' },
    ],
  },
  'q-L06-027-10': {
    vignette: { en: 'Vesicant extravasation suspected at painful swollen cannula site.', ar: 'تسرب منفط مشتبه موقع قنية مؤلم متورم.' },
    optionRationales: [
      { en: 'Correct — stop at once, follow protocol and escalate', ar: 'صحيح — أوقف فوراً واتبع بروتوكولاً وصعّد' },
      { en: 'vigorous flushing pushes vesicant further into tissue planes', ar: 'غسل قوي يدفع منفطاً أكثر مستويات نسيج' },
      { en: 'heat is drug-specific; some vesicants require cold instead', ar: 'حرارة نوعية دواء وبعض منفطات تتطلب برداً بدلاً' },
      { en: 'slow continuation still destroys tissue outside vein progressively', ar: 'استمرار بطيء يدمر نسيجاً خارج وريد تدريجياً أيضاً' },
    ],
  },
  'q-L06-027-11': {
    vignette: { en: 'Older cannula site tender with red streak along vein.', ar: 'موقع قنية أقدم مؤلم خط أحمر على وريد.' },
    optionRationales: [
      { en: 'keeping cannula risks phlebitis progression and bloodstream infection', ar: 'إبقاء قنية يخاطر تقدم التهاب وريد وعدوى دم' },
      { en: 'Correct — remove cannula, document findings, re-site elsewhere if needed', ar: 'صحيح — أزل قنية ووثق نتائج وأعد موقعاً مكاناً آخر' },
      { en: 'covering site hides phlebitis signs while infusion continues', ar: 'تغطية موقع تخفي علامات التهاب وريد بينما تسريب يستمر' },
      { en: 'harder flushing irritates inflamed vein and may dislodge clot', ar: 'غسل أقوى يهيج وريداً ملتهباً وقد يزحزح جلطة' },
    ],
  },
  'q-L06-027-12': {
    vignette: { en: 'Intravenous safety audit reviews pump and checking practices.', ar: 'تدقيق سلامة وريدية يراجع ممارسات مضخة وفحص.' },
    optionRationales: [
      { en: 'gravity for all lacks precise control high-alert drugs need', ar: 'جاذبية للكل تفتقر ضبطاً دقيقاً تحتاجه أدوية تنبيه' },
      { en: 'verbal rate instructions invite mishearing and transcription errors', ar: 'تعليمات معدل شفهية تدعو سماعاً خطأ وأخطاء نسخ' },
      { en: 'Correct — order-based rate, pump delivery, independent high-alert checks', ar: 'صحيح — معدل حسب أمر وتوصيل مضخة وفحص تنبيه مستقل' },
      { en: 'single checking under pressure removes independent error barrier', ar: 'فحص واحد تحت ضغط يزيل حاجز خطأ مستقلاً' },
    ],
  },
  // quiz-NV-L06-028 — Intramuscular and Subcutaneous Injections
  'q-L06-028-01': {
    vignette: { en: 'Adult intramuscular injection site landmarked away from nerves.', ar: 'موقع حقنة عضلية بالغ حدد بعيداً أعصاباً.' },
    optionRationales: [
      { en: 'Correct — ventrogluteal site avoids major nerves and vessels', ar: 'صحيح — موقع ألوي بطني يتجنب أعصاباً وأوعية كبيرة' },
      { en: 'dorsogluteal site risks sciatic nerve injury in adults', ar: 'موقع ألوي ظهري يخاطر إصابة عصب وركي بالغين' },
      { en: 'umbilicus is abdominal landmark, not intramuscular injection site', ar: 'سرة معلم بطني لا موقع حقنة عضلية' },
      { en: 'antecubital fossa is venepuncture site, not intramuscular muscle', ar: 'حفرة مرفقية موقع بزل وريد لا عضل حقنة' },
    ],
  },
  'q-L06-028-02': {
    vignette: { en: 'Insulin injected into abdominal subcutaneous fat tissue depot.', ar: 'أنسولين حقن مستودع نسيج دهن بطن تحت جلد.' },
    optionRationales: [
      { en: 'instant absorption describes intravenous route, not subcutaneous depot', ar: 'امتصاص فوري يصف طريقاً وريدياً لا مستودع تحت جلد' },
      { en: 'Correct — subcutaneous absorption is slow and steady for insulin', ar: 'صحيح — امتصاص تحت جلد بطيء وثابت أنسوليناً' },
      { en: 'subcutaneous tissue has nerves; injection pain can occur', ar: 'نسيج تحت جلد أعصاب وألم حقنة قد يحدث' },
      { en: 'large volumes suit intramuscular sites better than subcutaneous tissue', ar: 'أحجام كبيرة تناسب مواقع عضلية أفضل نسيج تحت جلد' },
    ],
  },
  'q-L06-028-03': {
    vignette: { en: 'Irritant intramuscular drug given using displaced skin technique.', ar: 'دواء عضلي مهيج أعطي تقنية جلد مزاح.' },
    optionRationales: [
      { en: 'sealing track does not speed muscle drug absorption', ar: 'ختم مسار لا يسرع امتصاص دواء عضل' },
      { en: 'dose amount unchanged; leakage prevention is technique purpose', ar: 'كمية جرعة ثابتة ومنع تسرب غرض تقنية' },
      { en: 'Correct — Z-track seals irritant drug within muscle tissue', ar: 'صحيح — مسار Z يختم دواء مهيجاً داخل نسيج عضل' },
      { en: 'skin cleaning remains required before any injection procedure', ar: 'تنظيف جلد يبقى مطلوباً قبل أي إجراء حقنة' },
    ],
  },
  'q-L06-028-04': {
    vignette: { en: 'Used needle disposed immediately after injection at bedside.', ar: 'إبرة مستخدمة تخلصت فوراً بعد حقنة جانب سرير.' },
    optionRationales: [
      { en: 'hand recapping is classic needlestick injury mechanism cause', ar: 'إعادة غطاء يد آلية إصابة وخز إبرة كلاسيكية' },
      { en: 'bending needle risks splash, breakage and sharps injury', ar: 'ثني إبرة يخاطر رذاذاً وكسراً وإصابة حادة' },
      { en: 'keeping needle risks contamination and wrong patient reuse', ar: 'إبقاء إبرة يخاطر تلوثاً وإعادة استخدام مريض خطأ' },
      { en: 'Correct — sharps container at point of use, without recapping', ar: 'صحيح — حاوية حادة نقطة استخدام دون إعادة غطاء' },
    ],
  },
  'q-L06-028-05': {
    vignette: { en: 'Subcutaneous heparin injection given to prevent venous clots.', ar: 'حقنة هيبارين تحت جلد أعطيت منع جلطات وريدية.' },
    optionRationales: [
      { en: 'Correct — fatty tissue, no aspiration or massage, apply pressure', ar: 'صحيح — نسيج دهني لا شفط أو تدليك واضغط' },
      { en: 'firm massage increases bruising and haematoma with heparin', ar: 'تدليك قوي يزيد كدمات وورماً دموياً هيباريناً' },
      { en: 'vigorous aspiration traumatises tissue and increases bleeding bruising', ar: 'شفط قوي يصدم نسيجاً ويزيد نزيف كدمات' },
      { en: 'muscle injection risks deep haematoma on anticoagulant therapy', ar: 'حقنة عضل تخاطر ورماً دموياً عميقاً علاج مضاد تخثر' },
    ],
  },
  'q-L06-028-06': {
    vignette: { en: 'Numbness and weakness follow injection into limb muscle.', ar: 'خدر وضعف يتبعان حقنة عضل طرف.' },
    optionRationales: [
      { en: 'massage may worsen nerve compression or haematoma injury', ar: 'تدليك قد يفاقم ضغط عصب أو إصابة ورم دموي' },
      { en: 'Correct — assess and report possible nerve injury promptly', ar: 'صحيح — قيم وأبلغ إصابة عصب محتملة سريعاً' },
      { en: 'another nearby injection risks further nerve or tissue damage', ar: 'حقنة قريبة أخرى تخاطر ضرر عصب أو نسيج أكثر' },
      { en: 'ignoring weakness misses nerve injury needing follow-up assessment', ar: 'تجاهل ضعف يفوت إصابة عصب تحتاج تقييم متابعة' },
    ],
  },
  'q-L06-028-07': {
    vignette: { en: 'Needle length selected matching patient body habitus depth.', ar: 'طول إبرة اختير مطابقاً عمق بنية جسم مريض.' },
    optionRationales: [
      { en: 'needle length cannot change drug colour in syringe', ar: 'طول إبرة لا يغير لون دواء محقنة' },
      { en: 'expiry date is product property, unrelated needle length', ar: 'تاريخ انتهاء خاصية منتج لا علاقة طول إبرة' },
      { en: 'Correct — short needle may deposit intramuscular drug into fat', ar: 'صحيح — إبرة قصيرة قد تودع دواء عضلياً دهناً' },
      { en: 'cost saving does not justify wrong tissue deposition', ar: 'توفير تكلفة لا يبرر إيداع نسيج خطأ' },
    ],
  },
  'q-L06-028-08': {
    vignette: { en: 'Daily subcutaneous injections rotated around abdomen and thighs.', ar: 'حقن تحت جلد يومية دورت حول بطن وفخذين.' },
    optionRationales: [
      { en: 'same site causes lipohypertrophy and erratic drug absorption', ar: 'موقع نفسه يسبب تضخماً شحمياً وامتصاص دواء متقلباً' },
      { en: 'larger dose does not prevent site tissue changes', ar: 'جرعة أكبر لا تمنع تغيرات نسيج موقع' },
      { en: 'no documentation makes systematic rotation impossible to track', ar: 'لا توثيق يجعل تدويراً منهجياً مستحيل تتبع' },
      { en: 'Correct — rotate sites and document site used each time', ar: 'صحيح — دور مواقع ووثق موقعاً مستخدماً كل مرة' },
    ],
  },
  'q-L06-028-09': {
    vignette: { en: 'Injection site becomes hot, red and increasingly painful.', ar: 'موقع حقنة يصبح ساخناً أحمر مؤلماً متزايداً.' },
    optionRationales: [
      { en: 'Correct — increasing pain, redness, warmth and fever suggest infection', ar: 'صحيح — ألم واحمرار ودفء وحمى متزايدة تقترح عدوى' },
      { en: 'small bruise is common bleeding, not infection sign', ar: 'كدمة صغيرة نزيف شائع لا علامة عدوى' },
      { en: 'brief mild tenderness follows injection trauma normally expected', ar: 'ألم خفيف قصير يتبع صدمة حقنة متوقع عادة' },
      { en: 'pale scar is healed tissue, not active infection', ar: 'ندبة شاحبة نسيج ملتئم لا عدوى نشطة' },
    ],
  },
  'q-L06-028-10': {
    vignette: { en: 'Larger patient needs intramuscular vaccine reaching muscle layer.', ar: 'مريض أكبر يحتاج لقاحاً عضلياً يصل طبقة عضل.' },
    optionRationales: [
      { en: 'short needle deposits vaccine fat, large volume deltoid unsuitable', ar: 'إبرة قصيرة تودع لقاحاً دهناً وحجم كبير دالية غير مناسب' },
      { en: 'Correct — longer needle and correct site for volume and habitus', ar: 'صحيح — إبرة أطول وموقع صحيح حجماً وبنية' },
      { en: 'subcutaneous substitution changes vaccine route and immune response', ar: 'استبدال تحت جلد يغير طريق لقاح واستجابة مناعية' },
      { en: 'four sites multiplies pain without prescriber direction given', ar: 'أربعة مواقع تضاعف ألماً دون توجيه واصف معطى' },
    ],
  },
  'q-L06-028-11': {
    vignette: { en: 'Severe pain and swelling hours after intramuscular injection.', ar: 'ألم شديد وتورم ساعات بعد حقنة عضلية.' },
    optionRationales: [
      { en: 'heat and ignoring may miss haematoma or abscess', ar: 'حرارة وتجاهل قد يفوتان ورماً دموياً أو خراجاً' },
      { en: 'same spot next dose traumatises injured tissue further', ar: 'بقعة نفسها جرعة تالية تصدم نسيجاً مصاباً أكثر' },
      { en: 'Correct — assess site, document findings and escalate review', ar: 'صحيح — قيم موقعاً ووثق نتائج وصعّد مراجعة' },
      { en: 'reassurance only misses developing haematoma or abscess signs', ar: 'طمأنة فقط تفوت علامات ورم دموي أو خراج نامٍ' },
    ],
  },
  'q-L06-028-12': {
    vignette: { en: 'Safety engineered syringe used for ward injection round.', ar: 'محقنة مصممة سلامة استخدمت جولة حقن جناح.' },
    optionRationales: [
      { en: 'two-handed recapping is prohibited needlestick risk practice', ar: 'إعادة غطاء يدين ممارسة خطر وخز محظورة' },
      { en: 'carrying exposed needles risks injury to staff and patients', ar: 'حمل إبر مكشوفة يخاطر إصابة طاقم ومرضى' },
      { en: 'bending needle risks breakage, splash and sharps injury', ar: 'ثني إبرة يخاطر كسراً ورذاذاً وإصابة حادة' },
      { en: 'Correct — safety devices and immediate disposal prevent needlestick injury', ar: 'صحيح — أجهزة سلامة وتخلص فوري يمنعان إصابة وخز' },
    ],
  },
  // quiz-NV-L06-029 — Topical, Eye, Ear and Nasal Medications
  'q-L06-029-01': {
    vignette: { en: 'Eye drop instilled while lower lid pulled gently down.', ar: 'قطرة عين قطرت بينما جفن سفلي سحب لطيفاً أسفل.' },
    optionRationales: [
      { en: 'corneal centre is sensitive and easily damaged by dropper', ar: 'مركز قرنية حساس ويتضرر بسهولة قطارة' },
      { en: 'Correct — lower conjunctival sac receives drops safely and spreads them', ar: 'صحيح — كيس ملتحمة سفلي يستقبل قطرات آمناً وينشرها' },
      { en: 'eyelid skin application misses eye surface treatment target', ar: 'تطبيق جلد جفن يفوت هدف علاج سطح عين' },
      { en: 'tear duct drainage removes drug toward nose systemically', ar: 'تصريف قناة دمع يزيل دواء نحو أنف جهازياً' },
    ],
  },
  'q-L06-029-02': {
    vignette: { en: 'Inner eye corner pressed gently after drop instillation.', ar: 'زاوية عين داخلية ضغطت لطيفاً بعد تقطير قطرة.' },
    optionRationales: [
      { en: 'local effect is preserved, drainage away is reduced', ar: 'تأثير محلي يحفظ وتصريف بعيداً يقلل' },
      { en: 'drug need unchanged; systemic entry is what falls', ar: 'حاجة دواء ثابتة ودخول جهازي ما ينخفض' },
      { en: 'Correct — punctal pressure limits nasolacrimal drainage and systemic absorption', ar: 'صحيح — ضغط نقطة يحد تصريفاً أنفياً دمعياً وامتصاصاً جهازياً' },
      { en: 'expiry date is product property unaffected by technique', ar: 'تاريخ انتهاء خاصية منتج لا يتأثر تقنية' },
    ],
  },
  'q-L06-029-03': {
    vignette: { en: 'Ear drops warmed in hand before instillation procedure.', ar: 'قطرات أذن دفئت يداً قبل إجراء تقطير.' },
    optionRationales: [
      { en: 'cold drops do not cause deafness in ear canal', ar: 'قطرات باردة لا تسبب صمماً قناة أذن' },
      { en: 'rash is allergy sign, not temperature vestibular effect', ar: 'طفح علامة حساسية لا تأثير دهليزي حرارة' },
      { en: 'bleeding suggests trauma or infection, not cold drops', ar: 'نزيف يقترح صدمة أو عدوى لا قطرات باردة' },
      { en: 'Correct — cold drops stimulate vestibular apparatus causing dizziness', ar: 'صحيح — قطرات باردة تحفز جهازاً دهليزياً فتسبب دوخة' },
    ],
  },
  'q-L06-029-04': {
    vignette: { en: 'Old transdermal patch found still adherent behind shoulder.', ar: 'لصقة جلدية قديمة وجدت ملتصقة خلف كتف أيضاً.' },
    optionRationales: [
      { en: 'Correct — forgotten patch plus new patch delivers double dose', ar: 'صحيح — لصقة منسية مع جديدة توصل جرعة مضاعفة' },
      { en: 'old patch continues releasing drug through skin absorption', ar: 'لصقة قديمة تستمر إطلاق دواء امتصاص جلد' },
      { en: 'two patches increase delivery, never lower total dose', ar: 'لصقتان تزيدان توصيلاً ولا تخفضان جرعة كلية أبداً' },
      { en: 'rash may occur, systemic double dose is main danger', ar: 'طفح قد يحدث وجرعة جهازية مضاعفة خطر رئيسي' },
    ],
  },
  'q-L06-029-05': {
    vignette: { en: 'Two eye preparations due at same medication round.', ar: 'تحضيرا عين مستحقان جولة أدوية نفسها.' },
    optionRationales: [
      { en: 'mixing preparations alters concentration and sterility of both', ar: 'خلط تحضيرين يغير تركيز وعقامة كليهما' },
      { en: 'Correct — space drops minutes apart, ointment last always', ar: 'صحيح — باعد قطرات دقائق ومرهم أخيراً دائماً' },
      { en: 'same moment drops wash each other out eye', ar: 'لحظة نفسها قطرات تغسل بعضها خارج عين' },
      { en: 'ointment first blocks later drop absorption through film', ar: 'مرهم أولاً يحصر امتصاص قطرة لاحقة عبر غشاء' },
    ],
  },
  'q-L06-029-06': {
    vignette: { en: 'Adult ear canal straightened before drop instillation begins.', ar: 'قناة أذن بالغ قومت قبل بدء تقطير قطرة.' },
    optionRationales: [
      { en: 'down and back is child technique, not adult canal', ar: 'أسفل وخلف تقنية طفل لا قناة بالغ' },
      { en: 'straight forward does not straighten adult ear canal', ar: 'أمام مباشرة لا يقوم قناة أذن بالغ' },
      { en: 'Correct — pull pinna up and back in adults', ar: 'صحيح — اسحب صيواناً أعلى وخلفاً بالغين' },
      { en: 'no traction leaves canal curved and drops pool outside', ar: 'لا شد يترك قناة منحنية وقطرات تتجمع خارجاً' },
    ],
  },
  'q-L06-029-07': {
    vignette: { en: 'Decongestant spray used daily for prolonged nasal blockage.', ar: 'بخاخ مزيل احتقان يستخدم يومياً انسداد أنف مطولاً.' },
    optionRationales: [
      { en: 'indefinite continuation worsens rebound congestion cycle over time', ar: 'استمرار غير محدود يفاقم دورة احتقان ارتدادي وقتاً' },
      { en: 'doubling dose intensifies rebound and systemic adverse effects', ar: 'مضاعفة جرعة تكثف ارتداداً وآثاراً جهازية ضارة' },
      { en: 'more frequent use deepens dependence on decongestant spray effect', ar: 'استخدام أكثر تكراراً يعمق اعتماد تأثير بخاخ مزيل احتقان' },
      { en: 'Correct — explain rebound congestion and advise medical review', ar: 'صحيح — اشرح احتقاناً ارتدادياً وانصح مراجعة طبية' },
    ],
  },
  'q-L06-029-08': {
    vignette: { en: 'Gloves worn applying potent topical steroid cream treatment.', ar: 'قفازات لبست تطبيق علاج كريم ستيرويد موضعي قوي.' },
    optionRationales: [
      { en: 'Correct — gloves protect nurse absorption and measure amount applied', ar: 'صحيح — قفازات تحمي امتصاص ممرضة وتقيس كمية مطبقة' },
      { en: 'warming cream is not purpose of glove use', ar: 'تدفئة كريم ليست غرض استخدام قفاز' },
      { en: 'spreading further thins dose beyond intended treatment area', ar: 'نشر أكثر يرقق جرعة فوق منطقة علاج مقصودة' },
      { en: 'potent steroid absorption through nurse skin is real risk', ar: 'امتصاص ستيرويد قوي جلد ممرضة خطر حقيقي' },
    ],
  },
  'q-L06-029-09': {
    vignette: { en: 'Nitrate patch removed overnight as prescribed each day.', ar: 'لصقة نترات أزيلت ليلاً كما وصف كل يوم.' },
    optionRationales: [
      { en: 'two patches double dose and headache hypotension risk', ar: 'لصقتان تضاعفان جرعة وخطر صداع انخفاض ضغط' },
      { en: 'Correct — daily patch-free interval prevents nitrate tolerance developing', ar: 'صحيح — فاصل يومي دون لصقة يمنع تحمل نترات نامياً' },
      { en: 'continuous month patches guarantee tolerance and skin damage', ar: 'لصقات شهر مستمرة تضمن تحملاً وضرر جلد' },
      { en: 'no rotation irritates same skin site repeatedly daily', ar: 'لا تدوير يهيج موقع جلد نفسه متكرراً يومياً' },
    ],
  },
  'q-L06-029-10': {
    vignette: { en: 'Potent topical steroid prescribed child large skin area.', ar: 'ستيرويد موضعي قوي وصف طفلاً منطقة جلد كبيرة.' },
    optionRationales: [
      { en: 'liberal occlusion maximises systemic absorption through thin skin', ar: 'إطباق سخي يعظم امتصاصاً جهازياً عبر جلد رقيق' },
      { en: 'indefinite use risks skin thinning and adrenal suppression', ar: 'استخدام غير محدود يخاطر ترقق جلد وكبت كظر' },
      { en: 'Correct — minimum effective amount, monitor systemic steroid effects', ar: 'صحيح — أقل كمية فعالة وراقب تأثيرات ستيرويد جهازية' },
      { en: 'broken skin absorbs steroid excessively and delays healing', ar: 'جلد مكسور يمتص ستيرويداً مفرطاً ويؤخر التئاماً' },
    ],
  },
  'q-L06-029-11': {
    vignette: { en: 'Eye becomes painful and red after drop therapy.', ar: 'عين تصبح مؤلمة حمراء بعد علاج قطرات.' },
    optionRationales: [
      { en: 'continuing drops may worsen reaction or untreated infection', ar: 'استمرار قطرات قد يفاقم تفاعلاً أو عدوى غير معالجة' },
      { en: 'doubling dose intensifies local reaction and eye damage', ar: 'مضاعفة جرعة تكثف تفاعلاً محلياً وضرر عين' },
      { en: 'other eye bottle risks cross infection and wrong drug', ar: 'قارورة عين أخرى تخاطر عدوى متقاطعة ودواء خطأ' },
      { en: 'Correct — stop drops and escalate for urgent assessment', ar: 'صحيح — أوقف قطرات وصعّد تقييماً عاجلاً' },
    ],
  },
  'q-L06-029-12': {
    vignette: { en: 'Eye preparation labelled single patient use on ward.', ar: 'تحضير عين موسوم استخدام مريض واحد جناحاً.' },
    optionRationales: [
      { en: 'Correct — one bottle per patient, no eye contact, discard after', ar: 'صحيح — قارورة لكل مريض لا تماس عين وتخلص بعد' },
      { en: 'sharing bottle transfers eye infection between patients directly', ar: 'مشاركة قارورة تنقل عدوى عين بين مرضى مباشرة' },
      { en: 'dropper touching eye contaminates bottle and injures cornea', ar: 'قطارة تلمس عيناً تلوث قارورة وتصيب قرنية' },
      { en: 'months opened bottles grow bacteria beyond safe use', ar: 'قارورات مفتوحة أشهر تنمي بكتيريا فوق استخدام آمن' },
    ],
  },
  // quiz-NV-L06-030 — IV Medication Safety and Infusion Reactions
  'q-L06-030-01': {
    vignette: { en: 'Flushing and itching begin minutes into intravenous infusion.', ar: 'احمرار وحكة يبدآن دقائق تسريب وريدي.' },
    optionRationales: [
      { en: 'increasing rate delivers more trigger drug into circulation', ar: 'زيادة معدل توصل دواء محفزاً أكثر دورة' },
      { en: 'removing cannula loses emergency access needed for treatment', ar: 'إزالة قنية تفقد وصول طوارئ لازم علاجاً' },
      { en: 'Correct — stop infusion, keep line open for emergency drugs', ar: 'صحيح — أوقف تسريباً وأبق خطاً مفتوحاً أدوية طوارئ' },
      { en: 'antihistamine only delays stopping trigger and assessing airway', ar: 'مضاد هيستامين فقط يؤخر إيقاف محفز وتقييم مجرى' },
    ],
  },
  'q-L06-030-02': {
    vignette: { en: 'Anaphylaxis with wheeze and hypotension during drug infusion.', ar: 'صدمة تحسسية صفير وانخفاض ضغط أثناء تسريب دواء.' },
    optionRationales: [
      { en: 'oral antihistamine is slow adjunct, never anaphylaxis treatment', ar: 'مضاد هيستامين فموي مساعد بطيء لا علاج صدمة أبداً' },
      { en: 'steroid alone acts too slowly for airway circulatory collapse', ar: 'ستيرويد وحده يعمل بطيئاً انهيار مجرى ودورة' },
      { en: 'nebulised saline does not reverse anaphylaxis airway swelling', ar: 'محلول ملحي مرذذ لا يعكس تورم مجرى صدمة' },
      { en: 'Correct — intramuscular adrenaline reverses airway and circulatory anaphylaxis effects', ar: 'صحيح — أدرينالين عضلي يعكس تأثيرات صدمة مجرى ودورة' },
    ],
  },
  'q-L06-030-03': {
    vignette: { en: 'Vancomycin flushing reaction during rapid infusion administration period.', ar: 'تفاعل احمرار فانكوميسين أثناء فترة إعطاء تسريب سريع.' },
    optionRationales: [
      { en: 'Correct — slowing infusion rate prevents rate-related histamine flushing', ar: 'صحيح — إبطاء معدل تسريب يمنع احمرار هيستامين مرتبط معدل' },
      { en: 'doubling dose increases histamine release and flushing severity', ar: 'مضاعفة جرعة تزيد إطلاق هيستامين وشدة احمرار' },
      { en: 'faster giving is trigger, not prevention, of syndrome', ar: 'إعطاء أسرع محفز لا منع متلازمة' },
      { en: 'forever stopping unnecessary; rate adjustment usually allows treatment', ar: 'إيقاف أبداً غير لازم وتعديل معدل يسمح علاجاً عادة' },
    ],
  },
  'q-L06-030-04': {
    vignette: { en: 'Rigors and fever follow infusion from contaminated fluid bag.', ar: 'قشعريرة وحمى تتبعان تسريباً كيس سائل ملوث.' },
    optionRationales: [
      { en: 'deafness points ototoxic drugs, not pyrogenic infusion reaction', ar: 'صمم يشير أدوية سامة أذن لا تفاعل تسريب مولد حمى' },
      { en: 'Correct — pyrogens trigger cytokine fever and rigors response', ar: 'صحيح — مولدات حمى تحفز استجابة حمى وقشعريرة سيتوكين' },
      { en: 'constipation is opioid effect unrelated pyrogenic reaction pattern', ar: 'إمساك تأثير أفيوني لا علاقة نمط تفاعل مولد حمى' },
      { en: 'hair loss belongs chemotherapy, not contaminated infusion reaction', ar: 'تساقط شعر يخص علاجاً كيميائياً لا تفاعل تسريب ملوث' },
    ],
  },
  'q-L06-030-05': {
    vignette: { en: 'Hives and wheeze develop during intravenous drug infusion.', ar: 'شرى وصفير يتطوران أثناء تسريب دواء وريدي.' },
    optionRationales: [
      { en: 'slowing and observing lets anaphylaxis progress without adrenaline', ar: 'إبطاء وملاحظة يسمحان صدمة تتقدم دون أدرينالين' },
      { en: 'oral antihistamine continuing infusion delays life-saving adrenaline treatment', ar: 'مضاد هيستامين فموي استمرار تسريب يؤخر أدرينالين منقذ حياة' },
      { en: 'Correct — stop infusion, call help, assess ABC, adrenaline as prescribed', ar: 'صحيح — أوقف تسريباً وادع مساعدة وقيم ABC وأدرينالين موصوفاً' },
      { en: 'documenting waiting wastes minutes airway is closing progressively', ar: 'توثيق انتظار يهدر دقائق مجرى يغلق تدريجياً' },
    ],
  },
  'q-L06-030-06': {
    vignette: { en: 'Adrenaline drawn for intramuscular anaphylaxis emergency treatment dose.', ar: 'أدرينالين سحب جرعة علاج طوارئ صدمة عضلية.' },
    optionRationales: [
      { en: 'deltoid absorption less reliable than thigh in anaphylaxis', ar: 'امتصاص دالية أقل موثوقية فخذاً صدمة تحسسية' },
      { en: 'abdomen is subcutaneous site, not intramuscular adrenaline site', ar: 'بطن موقع تحت جلد لا موقع أدرينالين عضلي' },
      { en: 'forearm muscle small and absorption unreliable emergency treatment', ar: 'عضل ساعد صغير وامتصاص غير موثوق علاج طوارئ' },
      { en: 'Correct — outer thigh gives rapid reliable intramuscular adrenaline absorption', ar: 'صحيح — فخذ خارجي يعطي امتصاص أدرينالين عضلي سريع موثوق' },
    ],
  },
  'q-L06-030-07': {
    vignette: { en: 'Mild drug reaction recorded before future re-exposure decision.', ar: 'تفاعل دواء خفيف سجل قبل قرار إعادة تعرض مستقبلية.' },
    optionRationales: [
      { en: 'Correct — documented plan and clear allergy records before re-exposure', ar: 'صحيح — خطة موثقة وسجلات حساسية واضحة قبل إعادة تعرض' },
      { en: 'nothing further risks accidental repeat reaction next admission', ar: 'لا شيء أكثر يخاطر تفاعلاً متكرراً عرضياً دخولاً تالياً' },
      { en: 'larger dose may provoke stronger reaction on re-exposure', ar: 'جرعة أكبر قد تستفز تفاعلاً أقوى إعادة تعرض' },
      { en: 'faster giving increases reaction severity and reduces response time', ar: 'إعطاء أسرع يزيد شدة تفاعل ويقلل وقت استجابة' },
    ],
  },
  'q-L06-030-08': {
    vignette: { en: 'Observation period planned after emergency allergy treatment given.', ar: 'فترة ملاحظة خططت بعد علاج حساسية طارئ معطى.' },
    optionRationales: [
      { en: 'resolved mild itch needs shorter observation than anaphylaxis', ar: 'حكة خفيفة محلولة تحتاج ملاحظة أقصر صدمة تحسسية' },
      { en: 'Correct — anaphylaxis patient observed hours for biphasic recurrence', ar: 'صحيح — مريض صدمة يلاحظ ساعات تكرار ثنائي طور' },
      { en: 'no reaction patient needs routine observation only normally', ar: 'مريض لا تفاعل يحتاج ملاحظة روتينية فقط عادة' },
      { en: 'refused drug means no exposure or reaction risk', ar: 'دواء مرفوض يعني لا تعرض أو خطر تفاعل' },
    ],
  },
  'q-L06-030-09': {
    vignette: { en: 'Emergency trolley checked at start of ward shift.', ar: 'عربة طوارئ فحصت بدء وردية جناح.' },
    optionRationales: [
      { en: 'locked away equipment delays anaphylaxis adrenaline treatment minutes', ar: 'معدات مقفلة بعيداً تؤخر علاج أدرينالين صدمة دقائق' },
      { en: 'pharmacy only storage is too distant emergency response', ar: 'تخزين صيدلية فقط بعيد جداً استجابة طوارئ' },
      { en: 'Correct — checked regularly and immediately accessible emergency equipment', ar: 'صحيح — معدات طوارئ مفحوصة منتظماً ومتاحة فوراً' },
      { en: 'yearly checking misses expired drugs and faulty equipment', ar: 'فحص سنوي يفوت أدوية منتهية ومعدات معيبة' },
    ],
  },
  'q-L06-030-10': {
    vignette: { en: 'Facial swelling and hypotension minutes into drug infusion.', ar: 'تورم وجه وانخفاض ضغط دقائق تسريب دواء.' },
    optionRationales: [
      { en: 'steroid before stopping delays adrenaline and trigger removal', ar: 'ستيرويد قبل إيقاف يؤخر أدرينالين وإزالة محفز' },
      { en: 'documentation before assessment wastes airway emergency treatment minutes', ar: 'توثيق قبل تقييم يهدر دقائق علاج طوارئ مجرى' },
      { en: 'slowing reassess hour lets anaphylaxis collapse progress untreated', ar: 'إبطاء إعادة تقييم ساعة يسمح انهيار صدمة يتقدم دون علاج' },
      { en: 'Correct — stop infusion, call help, airway, adrenaline as prescribed', ar: 'صحيح — أوقف تسريباً وادع مساعدة ومجرى وأدرينالين موصوفاً' },
    ],
  },
  'q-L06-030-11': {
    vignette: { en: 'Saline keeps line open during infusion reaction management.', ar: 'محلول ملحي يبقي خطاً مفتوحاً إدارة تفاعل تسريب.' },
    optionRationales: [
      { en: 'Correct — patent access allows emergency drugs without new cannulation', ar: 'صحيح — وصول سالك يسمح أدوية طوارئ دون قنية جديدة' },
      { en: 'diluting trigger drug further is not purpose saline', ar: 'تخفيف دواء محفز أكثر ليس غرض محلول ملحي' },
      { en: 'cannula warmth is irrelevant emergency access preservation goal', ar: 'دفء قنية غير مهم هدف حفظ وصول طوارئ' },
      { en: 'losing access delays adrenaline fluids during deterioration period', ar: 'فقد وصول يؤخر أدرينالين سوائل أثناء فترة تدهور' },
    ],
  },
  'q-L06-030-12': {
    vignette: { en: 'Reaction documented and allergy alert added patient record.', ar: 'تفاعل وثق وتنبيه حساسية أضيف سجل مريض.' },
    optionRationales: [
      { en: 'brief note lacks drug timing treatment details future teams', ar: 'ملاحظة قصيرة تفتقر تفاصيل دواء توقيت علاج فرق مستقبلية' },
      { en: 'Correct — drug, reaction, time, treatment and allergy alert recorded', ar: 'صحيح — دواء وتفاعل ووقت وعلاج وتنبيه حساسية مسجلة' },
      { en: 'verbal handover alone is lost between shifts admissions', ar: 'تسليم شفهي وحده يفقد بين ورديات ودخولات' },
      { en: 'no entry guarantees accidental re-exposure risk next time', ar: 'لا مدخل يضمن خطر إعادة تعرض عرضية مرة تالية' },
    ],
  },
};
