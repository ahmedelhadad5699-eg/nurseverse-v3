/**
 * Phase 140 question depth, batch 140 — quiz-NV-L06-009 (Antibiotics: Classes and Mechanisms), quiz-NV-L06-011 (Non-Opioid Analgesics: Paracetamol and NSAIDs), quiz-NV-L06-015 (Anticoagulants and Antiplatelet Drugs), quiz-NV-L06-016 (Insulin: Types, Action and Administration), quiz-NV-L06-017 (Oral Hypoglycaemic Drugs), quiz-NV-L06-018 (Respiratory Drugs: Bronchodilators and Inhaled Steroids).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH140_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L06-009 — Antibiotics: Classes and Mechanisms
  'q-L06-009-01': {
    vignette: { en: 'Vancomycin infusion targets resistant Gram-positive bacteria in bloodstream infection.', ar: 'تسريب فانكوميسين يستهدف بكتيريا مقاومة موجبة غرام بعدوى دم.' },
    optionRationales: [
      { en: 'protein synthesis blockade describes macrolides and aminoglycosides, not vancomycin', ar: 'حصر تصنيع بروتين يصف ماكروليدات وأمينوغليكوزيدات لا فانكوميسين' },
      { en: 'Correct — blocks peptidoglycan cross-linking, so bacterial wall ruptures', ar: 'صحيح — يحصر تشابك ببتيدوغليكان فيتمزق جدار بكتيريا' },
      { en: 'folate blockade is sulfonamide and trimethoprim mechanism instead', ar: 'حصر فولات آلية سلفوناميد وتريميثوبريم بدلاً من ذلك' },
      { en: 'human cells lack bacterial wall target vancomycin attacks', ar: 'خلايا بشرية تفتقر هدف جدار بكتيري يهاجمه فانكوميسين' },
    ],
  },
  'q-L06-009-02': {
    vignette: { en: 'Antibiotic class binds bacterial ribosomes and halts growth.', ar: 'فئة مضاد ترتبط ريبوسومات بكتيرية وتوقف نموها.' },
    optionRationales: [
      { en: 'penicillins attack cell wall synthesis, not ribosomal proteins', ar: 'بنسلينات تهاجم تصنيع جدار خلية لا بروتينات ريبوسوم' },
      { en: 'fluoroquinolones disrupt bacterial DNA replication enzymes instead overall', ar: 'فلوروكينولونات تعطل إنزيمات تكاثر DNA بكتيري بدلاً عموماً' },
      { en: 'Correct — macrolides bind ribosome and stop protein synthesis', ar: 'صحيح — ماكروليدات ترتبط ريبوسوماً وتوقف تصنيع بروتين' },
      { en: 'sulfonamides block folate pathway, starving bacterial DNA production', ar: 'سلفوناميدات تحصر مسار فولات فتجوع إنتاج DNA بكتيري' },
    ],
  },
  'q-L06-009-03': {
    vignette: { en: 'Broad cover prescribed where narrow agent would treat pathogen.', ar: 'تغطية واسعة وصفت حيث عامل ضيق يعالج ممرضاً.' },
    optionRationales: [
      { en: 'cost does not make broad cover clinically worse', ar: 'تكلفة لا تجعل تغطية واسعة أسوأ سريرياً' },
      { en: 'broader spectrum does not guarantee faster clinical recovery', ar: 'طيف أوسع لا يضمن تعافياً سريرياً أسرع' },
      { en: 'broad agents carry substantial adverse effects and interactions', ar: 'عوامل واسعة تحمل آثاراً ضارة وتفاعلات كبيرة' },
      { en: 'Correct — flora damage selects resistance and risks C. difficile', ar: 'صحيح — ضرر نبيت ينتقي مقاومة ويخاطر بمطثية عسيرة' },
    ],
  },
  'q-L06-009-04': {
    vignette: { en: 'Athlete develops Achilles pain during fluoroquinolone antibiotic course.', ar: 'رياضي يصاب ألم وتر أخيل أثناء كورس فلوروكينولون.' },
    optionRationales: [
      { en: 'Correct — tendinopathy and tendon rupture are characteristic serious effects', ar: 'صحيح — اعتلال وتر وتمزقه تأثيران خطيران مميزان' },
      { en: 'tooth staining is tetracycline effect in developing teeth', ar: 'تلون أسنان تأثير تتراسيكلين بأسنان نامية' },
      { en: 'hearing loss points aminoglycosides, not fluoroquinolone class mainly', ar: 'فقد سمع يشير أمينوغليكوزيدات لا فئة فلوروكينولون أساساً' },
      { en: 'marrow failure is not characteristic fluoroquinolone adverse effect', ar: 'فشل نخاع ليس تأثيراً ضاراً مميزاً فلوروكينولون' },
    ],
  },
  'q-L06-009-05': {
    vignette: { en: 'Gentamicin patient urine output falls and creatinine rises steadily.', ar: 'مريض جنتاميسين نتاج بوله ينخفض وكرياتينين يرتفع بثبات.' },
    optionRationales: [
      { en: 'continuing unchanged risks worsening kidney injury and accumulation', ar: 'استمرار دون تغيير يخاطر تفاقم إصابة كلية وتراكماً' },
      { en: 'Correct — report, request dose review and drug level check', ar: 'صحيح — أبلغ واطلب مراجعة جرعة وفحص مستوى دواء' },
      { en: 'increasing dose compounds nephrotoxicity as clearance falls further', ar: 'زيادة جرعة تضاعف سمية كلية مع انخفاض تصفية' },
      { en: 'faster giving raises peak without solving renal accumulation', ar: 'إعطاء أسرع يرفع ذروة دون حل تراكم كلوي' },
    ],
  },
  'q-L06-009-06': {
    vignette: { en: 'Antibiotic doses drift late and fever returns between doses.', ar: 'جرعات مضاد تتأخر وحمى تعود بين جرعات.' },
    optionRationales: [
      { en: 'timing affects cure and resistance, not only cost', ar: 'توقيت يؤثر شفاء ومقاومة لا تكلفة فقط' },
      { en: 'urine colour is irrelevant to antibiotic dose timing', ar: 'لون بول غير مهم لتوقيت جرعة مضاد' },
      { en: 'Correct — levels above effective concentration kill and prevent resistance', ar: 'صحيح — مستويات فوق تركيز فعال تقتل وتمنع مقاومة' },
      { en: 'late doses allow regrowth and resistant mutant selection', ar: 'جرعات متأخرة تسمح إعادة نمو وانتقاء طافرات مقاومة' },
    ],
  },
  'q-L06-009-07': {
    vignette: { en: 'Flushing and itching start during rapid vancomycin infusion.', ar: 'احمرار وحكة يبدآن أثناء تسريب فانكوميسين سريع.' },
    optionRationales: [
      { en: 'rate reaction differs from anaphylaxis; assess airway regardless', ar: 'تفاعل معدل يختلف صدمة تحسسية وقيم مجرى هواء' },
      { en: 'flushing says nothing about bacterial resistance to drug', ar: 'احمرار لا يقول شيئاً عن مقاومة بكتيرية لدواء' },
      { en: 'rate, not concentration error, is classic trigger here', ar: 'معدل لا خطأ تركيز محفز كلاسيكي هنا' },
      { en: 'Correct — fast infusion releases histamine; slowing prevents reaction', ar: 'صحيح — تسريب سريع يطلق هيستامين وإبطاؤه يمنع تفاعلاً' },
    ],
  },
  'q-L06-009-08': {
    vignette: { en: 'Fever and pain persist after several days of antibiotics.', ar: 'حمى وألم يستمران بعد أيام عدة من مضادات.' },
    optionRationales: [
      { en: 'Correct — report for review of drug, source and diagnosis', ar: 'صحيح — أبلغ لمراجعة دواء ومصدر وتشخيص حالة' },
      { en: 'waiting longer risks uncontrolled source and sepsis progression', ar: 'انتظار أطول يخاطر مصدراً غير مضبوط وتقدم إنتان' },
      { en: 'doubling alone guesses resistance, source and dose issues', ar: 'مضاعفة وحدها تخمن مقاومة ومصدراً ومسائل جرعة' },
      { en: 'stopping all may abandon needed cover without reassessment', ar: 'إيقاف كل قد يهجر تغطية لازمة دون إعادة تقييم' },
    ],
  },
  'q-L06-009-09': {
    vignette: { en: 'Prescriber checks pregnancy status before choosing tetracycline antibiotic.', ar: 'واصف يفحص حالة حمل قبل اختيار مضاد تتراسيكلين.' },
    optionRationales: [
      { en: 'healed fracture creates no tetracycline avoidance reason alone', ar: 'كسر ملتئم لا يخلق سبب تجنب تتراسيكلين وحده' },
      { en: 'Correct — tetracycline binds calcium in developing teeth and bone', ar: 'صحيح — تتراسيكلين يرتبط كالسيوم بأسنان وعظم ناميين' },
      { en: 'hypertension alone is not tetracycline contraindication in question', ar: 'ارتفاع ضغط وحده ليس مانع تتراسيكلين بسؤال' },
      { en: 'cold needs no antibiotic, but pregnancy is key', ar: 'برد لا يحتاج مضاداً لكن حمل هو مفتاح' },
    ],
  },
  'q-L06-009-10': {
    vignette: { en: 'Severe watery diarrhoea follows broad-spectrum antibiotic course completion.', ar: 'إسهال مائي شديد يتبع إكمال كورس مضاد واسع طيف.' },
    optionRationales: [
      { en: 'antidiarrhoeal may retain toxin and mask worsening colitis', ar: 'مضاد إسهال قد يحتفظ سماً ويقنع التهاب قولون متفاقماً' },
      { en: 'severe diarrhoea after antibiotics needs investigation, not dismissal', ar: 'إسهال شديد بعد مضادات يحتاج تحقيقاً لا تجاهلاً' },
      { en: 'Correct — suspect C. difficile, sample stool, precautions and escalate', ar: 'صحيح — اشتبه مطثية عسيرة وخذ عينة واحتياطات وصعّد' },
      { en: 'fluids support losses; stopping them worsens dehydration risk', ar: 'سوائل تدعم فقداً وإيقافها يفاقم خطر جفاف' },
    ],
  },
  'q-L06-009-11': {
    vignette: { en: 'Stewardship round narrows antibiotic once culture result returns.', ar: 'جولة إشراف تضيق مضاداً عند عودة نتيجة مزرعة.' },
    optionRationales: [
      { en: 'broad cover everywhere accelerates resistance and flora damage', ar: 'تغطية واسعة بكل مكان تسرع مقاومة وضرر نبيت' },
      { en: 'longer than needed adds harm without extra cure', ar: 'أطول من لازم يضيف ضرراً دون شفاء إضافي' },
      { en: 'leftovers risk wrong drug, dose and incomplete course', ar: 'بقايا تخاطر دواء وجرعة خطأ وكورساً ناقصاً' },
      { en: 'Correct — narrowest effective agent, right timing and duration', ar: 'صحيح — أضيق عامل فعال وتوقيت ومدة صحيحان' },
    ],
  },
  'q-L06-009-12': {
    vignette: { en: 'Flushing and vomiting follow alcohol during metronidazole treatment course.', ar: 'احمرار وقيء يتبعان كحولاً أثناء كورس علاج ميترونيدازول.' },
    optionRationales: [
      { en: 'Correct — disulfiram-like reaction from acetaldehyde accumulation after alcohol', ar: 'صحيح — تفاعل شبيه ديسلفيرام من تراكم أسيتالدهيد بعد كحول' },
      { en: 'timing with alcohol points interaction, not drug allergy', ar: 'توقيت مع كحول يشير تفاعلاً لا حساسية دواء' },
      { en: 'correct dose still interacts when alcohol is consumed', ar: 'جرعة صحيحة تتفاعل أيضاً عند استهلاك كحول' },
      { en: 'resistance affects bacteria, not flushing after alcohol', ar: 'مقاومة تؤثر بكتيريا لا احمراراً بعد كحول' },
    ],
  },
  // quiz-NV-L06-011 — Non-Opioid Analgesics: Paracetamol and NSAIDs
  'q-L06-011-01': {
    vignette: { en: 'Nurse checks daily paracetamol ceiling before giving another dose.', ar: 'ممرضة تفحص سقف باراسيتامول يومياً قبل إعطاء جرعة أخرى.' },
    optionRationales: [
      { en: 'that amount exceeds safe adult ceiling and risks liver', ar: 'تلك كمية تتجاوز سقف بالغ آمن وتخاطر كبداً' },
      { en: 'that amount is far into hepatotoxic overdose territory', ar: 'تلك كمية بعيدة داخل منطقة جرعة سامة كبد' },
      { en: 'unlimited paracetamol saturates safe pathways and injures liver', ar: 'باراسيتامول غير محدود يشبع مسارات آمنة ويصيب كبداً' },
      { en: 'Correct — recognised ceiling applies, lower with liver disease or low weight', ar: 'صحيح — سقف معترف يطبق وأقل بمرض كبد أو وزن منخفض' },
    ],
  },
  'q-L06-011-02': {
    vignette: { en: 'Days after overdose, patient has nausea and right-sided pain.', ar: 'أيام بعد جرعة زائدة مريض غثيان وألم جانب أيمن.' },
    optionRationales: [
      { en: 'Correct — nausea, right upper pain and rising INR signal liver injury', ar: 'صحيح — غثيان وألم أيمن علوي وINR صاعد يشيران إصابة كبد' },
      { en: 'immediate rash is not paracetamol overdose presentation pattern', ar: 'طفح فوري ليس نمط عرض جرعة باراسيتامول زائدة' },
      { en: 'hearing loss points other drugs, not paracetamol hepatotoxicity', ar: 'فقد سمع يشير أدوية أخرى لا سمية باراسيتامول كبد' },
      { en: 'tendon rupture belongs fluoroquinolones, not paracetamol overdose effects', ar: 'تمزق وتر يخص فلوروكينولونات لا تأثيرات باراسيتامول زائد' },
    ],
  },
  'q-L06-011-03': {
    vignette: { en: 'Inflamed joint pain eases as prostaglandin production falls.', ar: 'ألم مفصل ملتهب يخف مع انخفاض إنتاج بروستاغلاندين.' },
    optionRationales: [
      { en: 'opioid receptors are target of opioid analgesics instead', ar: 'مستقبلات أفيونية هدف مسكنات أفيونية بدلاً من ذلك' },
      { en: 'Correct — NSAIDs block cyclo-oxygenase, reducing prostaglandin mediated pain', ar: 'صحيح — مضادات التهاب تحصر سيكلوأكسجيناز فتقلل ألم بروستاغلاندين' },
      { en: 'sodium channel blockade describes local anaesthetic action mainly', ar: 'حصر قناة صوديوم يصف فعل مخدر موضعي أساساً' },
      { en: 'beta receptors are cardiovascular drug targets, not NSAIDs', ar: 'مستقبلات بيتا أهداف أدوية قلب لا مضادات التهاب' },
    ],
  },
  'q-L06-011-04': {
    vignette: { en: 'Analgesic choice reviewed for patient with active ulcer pain.', ar: 'اختيار مسكن روجع لمريض ألم قرحة نشطة.' },
    optionRationales: [
      { en: 'healed fracture alone does not forbid NSAID use', ar: 'كسر ملتئم وحده لا يحظر استخدام مضاد التهاب' },
      { en: 'mild eczema is not NSAID contraindication in question', ar: 'إكزيما خفيفة ليست مانع مضاد التهاب بسؤال' },
      { en: 'Correct — active peptic ulcer may bleed or perforate on NSAID', ar: 'صحيح — قرحة هضمية نشطة قد تنزف أو تثقب بمضاد التهاب' },
      { en: 'common cold alone does not make NSAID unsafe', ar: 'برد عادي وحده لا يجعل مضاد التهاب غير آمن' },
    ],
  },
  'q-L06-011-05': {
    vignette: { en: 'Cold remedy already contains paracetamol hidden in combination product.', ar: 'دواء برد يحتوي باراسيتامول مخفياً بمنتج مركب أصلاً.' },
    optionRationales: [
      { en: 'usual dose on top may exceed daily ceiling', ar: 'جرعة معتادة فوقه قد تتجاوز سقفاً يومياً' },
      { en: 'double dose compounds duplicate paracetamol liver risk greatly', ar: 'جرعة مضاعفة تضاعف خطر كبد باراسيتامول مكرر كثيراً' },
      { en: 'stopping all analgesia unnecessary if total is controlled', ar: 'إيقاف كل مسكنات غير لازم إن ضبط مجموع' },
      { en: 'Correct — check total daily paracetamol before giving any more', ar: 'صحيح — افحص باراسيتامول يومياً كلياً قبل إعطاء المزيد' },
    ],
  },
  'q-L06-011-06': {
    vignette: { en: 'Black tarry stool appears during NSAID treatment for arthritis.', ar: 'براز أسود قطراني يظهر أثناء علاج التهاب مفاصل بمضاد التهاب.' },
    optionRationales: [
      { en: 'Correct — stop and escalate as possible gastrointestinal bleeding', ar: 'صحيح — أوقف وصعّد كنزيف معدي معوي محتمل' },
      { en: 'continuing NSAID may worsen bleeding ulcer substantially further', ar: 'استمرار مضاد التهاب قد يفاقم قرحة نازفة كثيراً' },
      { en: 'another NSAID adds mucosal injury and bleeding risk', ar: 'مضاد التهاب آخر يضيف إصابة مخاطية وخطر نزيف' },
      { en: 'increasing dose intensifies prostaglandin blockade and bleeding risk', ar: 'زيادة جرعة تكثف حصر بروستاغلاندين وخطر نزيف' },
    ],
  },
  'q-L06-011-07': {
    vignette: { en: 'Dehydrated older patient is offered NSAID for back pain.', ar: 'مريض مسن جاف عرض مضاد التهاب لألم ظهر.' },
    optionRationales: [
      { en: 'constipation is opioid effect, not main NSAID renal concern', ar: 'إمساك تأثير أفيوني لا قلق كلوي رئيسي مضاد التهاب' },
      { en: 'Correct — prostaglandin blockade reduces renal perfusion, precipitating kidney injury', ar: 'صحيح — حصر بروستاغلاندين يقلل تروية كلية فيعجل إصابتها' },
      { en: 'blood sugar rise is not characteristic NSAID harm', ar: 'ارتفاع سكر دم ليس ضرراً مميزاً مضاد التهاب' },
      { en: 'hearing loss points aminoglycosides rather than NSAID therapy', ar: 'فقد سمع يشير أمينوغليكوزيدات لا علاج مضاد التهاب' },
    ],
  },
  'q-L06-011-08': {
    vignette: { en: 'Ankles swell and blood pressure climbs after starting NSAID.', ar: 'كاحلان يتورمان وضغط دم يصعد بعد بدء مضاد التهاب.' },
    optionRationales: [
      { en: 'lower pain score shows benefit, not adverse effect', ar: 'درجة ألم أقل تظهر فائدة لا تأثيراً ضاراً' },
      { en: 'dry mouth is nonspecific, not classic NSAID effect', ar: 'فم جاف غير نوعي وليس تأثيراً كلاسيكياً مضاد التهاب' },
      { en: 'Correct — sodium and water retention raises pressure and oedema', ar: 'صحيح — احتفاظ صوديوم وماء يرفع ضغطاً ووذمة' },
      { en: 'healed scar has no relation to NSAID adverse effects', ar: 'ندبة ملتئمة لا علاقة لها بآثار مضاد التهاب' },
    ],
  },
  'q-L06-011-09': {
    vignette: { en: 'Anticoagulated patient needs analgesia for painful swollen knee.', ar: 'مريض مضاد تخثر يحتاج مسكناً لركبة مؤلمة متورمة.' },
    optionRationales: [
      { en: 'free NSAID use adds platelet and mucosal bleeding risk', ar: 'استخدام حر مضاد التهاب يضيف خطر نزيف صفائح ومخاطية' },
      { en: 'two NSAIDs multiply bleeding risk without extra benefit', ar: 'مضادا التهاب يضاعفان خطر نزيف دون فائدة إضافية' },
      { en: 'withholding all analgesia leaves pain untreated unnecessarily here', ar: 'حجب كل مسكنات يترك ألماً دون علاج بلا ضرورة' },
      { en: 'Correct — prefer paracetamol, question any NSAID order on anticoagulation', ar: 'صحيح — فضل باراسيتامول واسأل أي أمر مضاد التهاب بمضاد تخثر' },
    ],
  },
  'q-L06-011-10': {
    vignette: { en: 'Liver disease patient needs regular analgesia after minor surgery.', ar: 'مريض مرض كبد يحتاج مسكناً منتظماً بعد جراحة صغيرة.' },
    optionRationales: [
      { en: 'Correct — reduced paracetamol ceiling with review is safest first choice', ar: 'صحيح — سقف باراسيتامول مخفض مع مراجعة خيار أول أسلم' },
      { en: 'high regular dose risks hepatotoxicity in liver disease', ar: 'جرعة منتظمة عالية تخاطر سمية كبد بمرض كبد' },
      { en: 'two NSAIDs add bleeding and renal risk together', ar: 'مضادا التهاب يضيفان خطر نزيف وكلية معاً' },
      { en: 'full-dose combination stacks liver, stomach and kidney risks', ar: 'تركيبة جرعة كاملة تكدس مخاطر كبد ومعدة وكلية' },
    ],
  },
  'q-L06-011-11': {
    vignette: { en: 'Analgesic requirement escalates daily despite both drugs being given.', ar: 'حاجة مسكن تتصاعد يومياً رغم إعطاء دواءين معاً.' },
    optionRationales: [
      { en: 'endless escalation risks toxicity and misses underlying cause', ar: 'تصعيد لا نهائي يخاطر سمية ويفوت سبباً كامناً' },
      { en: 'Correct — report escalating need and seek cause, not indefinite increases', ar: 'صحيح — أبلغ حاجة متصاعدة وابحث سبباً لا زيادات لا نهائية' },
      { en: 'third analgesic alone may mask deteriorating tissue pathology', ar: 'مسكن ثالث وحده قد يقنع مرض نسيج متدهوراً' },
      { en: 'stopping all analgesia abandons pain control without assessment', ar: 'إيقاف كل مسكنات يهجر ضبط ألم دون تقييم' },
    ],
  },
  'q-L06-011-12': {
    vignette: { en: 'Older patient inflammatory pain plan balances benefit against organ risks.', ar: 'خطة ألم التهابي مسن توازن فائدة مقابل مخاطر أعضاء.' },
    optionRationales: [
      { en: 'regular high dose weeks maximises stomach and kidney harm', ar: 'جرعة عالية منتظمة أسابيع تعظم ضرر معدة وكلية' },
      { en: 'two NSAIDs duplicate mechanism and adverse effects together', ar: 'مضادا التهاب يكرران آلية وآثاراً ضارة معاً' },
      { en: 'Correct — lowest effective dose, shortest time, organ checks included', ar: 'صحيح — أقل جرعة فعالة وأقصر وقت وفحوص أعضاء مضمنة' },
      { en: 'unreviewed NSAID misses bleeding, renal and pressure problems', ar: 'مضاد التهاب دون مراجعة يفوت مشاكل نزيف وكلية وضغط' },
    ],
  },
  // quiz-NV-L06-015 — Anticoagulants and Antiplatelet Drugs
  'q-L06-015-01': {
    vignette: { en: 'Warfarin clinic adjusts therapy using clotting test result.', ar: 'عيادة وارفارين تعدل علاجاً باستخدام نتيجة اختبار تخثر.' },
    optionRationales: [
      { en: 'glucose monitors diabetes, not warfarin anticoagulant effect intensity', ar: 'سكر يراقب سكرياً لا شدة تأثير وارفارين مضاد تخثر' },
      { en: 'peak flow measures airway obstruction, unrelated to warfarin', ar: 'ذروة تدفق تقيس انسداد مجرى لا علاقة وارفارين' },
      { en: 'lithium level monitors lithium therapy, not warfarin anticoagulation', ar: 'مستوى ليثيوم يراقب علاج ليثيوم لا مضاد تخثر وارفارين' },
      { en: 'Correct — INR reflects warfarin effect on clotting factors', ar: 'صحيح — INR يعكس تأثير وارفارين بعوامل تخثر' },
    ],
  },
  'q-L06-015-02': {
    vignette: { en: 'After coronary stent, platelet aggregation must be prevented.', ar: 'بعد دعامة تاجية يجب منع تجمع صفائح دموية.' },
    optionRationales: [
      { en: 'Correct — platelet-rich arterial thrombosis is antiplatelet drug target', ar: 'صحيح — خثار شرياني غني صفائح هدف دواء مضاد صفائح' },
      { en: 'venous clots are fibrin-rich, mainly anticoagulant treated', ar: 'جلطات وريدية غنية فيبرين تعالج مضادات تخثر أساساً' },
      { en: 'infections need antimicrobials, not antiplatelet drug therapy alone', ar: 'عداوى تحتاج مضادات ميكروبات لا علاج مضاد صفائح وحده' },
      { en: 'hypertension needs antihypertensives, not platelet inhibition treatment', ar: 'ارتفاع ضغط يحتاج خافضات ضغط لا تثبيط صفائح' },
    ],
  },
  'q-L06-015-03': {
    vignette: { en: 'Heparin infusion rate adjusted from laboratory clotting result.', ar: 'معدل تسريب هيبارين عدل من نتيجة تخثر مخبرية.' },
    optionRationales: [
      { en: 'INR monitors warfarin, not unfractionated heparin infusion effect', ar: 'INR يراقب وارفارين لا تأثير تسريب هيبارين غير مجزأ' },
      { en: 'Correct — activated partial thromboplastin time reflects heparin effect', ar: 'صحيح — زمن ثرومبوبلاستين جزئي منشط يعكس تأثير هيبارين' },
      { en: 'glucose has no role monitoring heparin anticoagulation intensity', ar: 'سكر لا دور له مراقبة شدة مضاد تخثر هيبارين' },
      { en: 'creatinine checks kidney, not heparin clotting effect directly', ar: 'كرياتينين يفحص كلية لا تأثير تخثر هيبارين مباشرة' },
    ],
  },
  'q-L06-015-04': {
    vignette: { en: 'Anticoagulated patient bumps head but feels completely well.', ar: 'مريض مضاد تخثر يصدم رأسه لكن يشعر جيداً تماماً.' },
    optionRationales: [
      { en: 'no visible wound does not exclude intracranial bleeding', ar: 'لا جرح مرئي لا يستبعد نزيفاً داخل قحف' },
      { en: 'home observation risks delayed bleeding without urgent assessment', ar: 'ملاحظة منزلية تخاطر نزيفاً متأخراً دون تقييم عاجل' },
      { en: 'Correct — emergency assessment needed even when patient feels well', ar: 'صحيح — تقييم طارئ لازم حتى عندما يشعر مريض جيداً' },
      { en: 'bleeding may develop before headache or symptoms appear', ar: 'نزيف قد يتطور قبل ظهور صداع أو أعراض' },
    ],
  },
  'q-L06-015-05': {
    vignette: { en: 'Black stool appears in patient taking warfarin daily.', ar: 'براز أسود يظهر بمريض يأخذ وارفارين يومياً.' },
    optionRationales: [
      { en: 'next dose may worsen active gastrointestinal bleeding further', ar: 'جرعة تالية قد تفاقم نزيفاً معدياً معوياً نشطاً' },
      { en: 'melaena on anticoagulation is never ignored safely here', ar: 'براز أسود بمضاد تخثر لا يتجاهل آمناً هنا' },
      { en: 'antacid alone misses bleeding source and INR check', ar: 'مضاد حموضة وحده يفوت مصدر نزيف وفحص INR' },
      { en: 'Correct — escalate possible gastrointestinal bleeding and check INR', ar: 'صحيح — صعّد نزيفاً معدياً معوياً محتملاً وافحص INR' },
    ],
  },
  'q-L06-015-06': {
    vignette: { en: 'Warfarin patient asks whether spinach must stop completely.', ar: 'مريض وارفارين يسأل هل سبانخ يجب توقف كاملاً.' },
    optionRationales: [
      { en: 'Correct — steady vitamin K intake keeps INR stable', ar: 'صحيح — تناول فيتامين K ثابت يبقي INR مستقراً' },
      { en: 'avoiding greens then eating them causes INR swings', ar: 'تجنب خضر ثم أكلها يسبب تأرجحات INR' },
      { en: 'eating more greens lowers INR and clot protection', ar: 'أكل خضر أكثر يخفض INR وحماية جلطة' },
      { en: 'dietary vitamin K directly opposes warfarin action mechanism', ar: 'فيتامين K غذائي يعارض آلية عمل وارفارين مباشرة' },
    ],
  },
  'q-L06-015-07': {
    vignette: { en: 'Platelet count falls sharply several days into heparin therapy.', ar: 'عدد صفائح ينخفض حاداً أياماً عدة بعلاج هيبارين.' },
    optionRationales: [
      { en: 'continuing heparin may drive dangerous thrombotic complication further', ar: 'استمرار هيبارين قد يدفع مضاعفة خثارية خطيرة أكثر' },
      { en: 'Correct — hold, report, request review for heparin-induced thrombocytopenia', ar: 'صحيح — احجب وأبلغ واطلب مراجعة نقص صفائح هيبارين' },
      { en: 'double dose intensifies trigger for platelet fall syndrome', ar: 'جرعة مضاعفة تكثف محفز متلازمة انخفاض صفائح' },
      { en: 'antiplatelet alone is not safe substitute without specialist review', ar: 'مضاد صفائح وحده ليس بديلاً آمناً دون مراجعة اختصاصي' },
    ],
  },
  'q-L06-015-08': {
    vignette: { en: 'Intramuscular injection proposed for fully anticoagulated ward patient.', ar: 'حقنة عضلية اقترحت لمريض جناح مضاد تخثر كاملاً.' },
    optionRationales: [
      { en: 'absorption occurs; bleeding into muscle is concern', ar: 'امتصاص يحدث ونزيف بعضل هو قلق' },
      { en: 'infection risk is generic, not anticoagulation specific issue', ar: 'خطر عدوى عام ليس مسألة مضاد تخثر نوعية' },
      { en: 'Correct — deep muscle bleeding can form large haematoma', ar: 'صحيح — نزيف عضل عميق قد يشكل ورماً دموياً كبيراً' },
      { en: 'pain is minor beside haematoma and blood loss', ar: 'ألم ثانوي بجانب ورم دموي وفقد دم' },
    ],
  },
  'q-L06-015-09': {
    vignette: { en: 'Yesterday anticoagulant dose was missed during busy ward round.', ar: 'جرعة مضاد تخثر أمس فاتت أثناء جولة جناح مزدحمة.' },
    optionRationales: [
      { en: 'doubling next dose raises bleeding risk without guidance', ar: 'مضاعفة جرعة تالية ترفع خطر نزيف دون إرشاد' },
      { en: 'skipping more doses prolongs unprotected clotting risk period', ar: 'تخطي جرعات أكثر يطيل فترة خطر تخثر غير محمية' },
      { en: 'stopping drug abandons stroke or clot prevention entirely', ar: 'إيقاف دواء يهجر منع سكتة أو جلطة كلياً' },
      { en: 'Correct — report missed dose and follow team advice, never double', ar: 'صحيح — أبلغ جرعة فائتة واتبع نصيحة فريق ولا تضاعف' },
    ],
  },
  'q-L06-015-10': {
    vignette: { en: 'Direct oral anticoagulant patient needs urgent surgery tonight.', ar: 'مريض مضاد تخثر فموي مباشر يحتاج جراحة عاجلة الليلة.' },
    optionRationales: [
      { en: 'Correct — report so timing, kidney function and reversal planned', ar: 'صحيح — أبلغ ليخطط توقيت ووظيفة كلية وعكس تأثير' },
      { en: 'next dose increases surgical bleeding risk substantially further', ar: 'جرعة تالية تزيد خطر نزيف جراحي كثيراً أكثر' },
      { en: 'anticoagulant timing critically affects operative bleeding safety planning', ar: 'توقيت مضاد تخثر يؤثر حرجاً تخطيط سلامة نزيف جراحي' },
      { en: 'doubling dose before surgery is dangerous and illogical', ar: 'مضاعفة جرعة قبل جراحة خطيرة وغير منطقية' },
    ],
  },
  'q-L06-015-11': {
    vignette: { en: 'Anticoagulated patient falls and is reviewed for warning signs.', ar: 'مريض مضاد تخثر يسقط ويراجع لعلامات تحذير.' },
    optionRationales: [
      { en: 'small arm bruise is expected and less concerning', ar: 'كدمة ذراع صغيرة متوقعة وأقل إثارة قلق' },
      { en: 'Correct — new drowsiness with vomiting suggests intracranial bleeding', ar: 'صحيح — نعاس جديد مع قيء يقترح نزيفاً داخل قحف' },
      { en: 'mild knee pain fits local injury after fall', ar: 'ألم ركبة خفيف يناسب إصابة محلية بعد سقوط' },
      { en: 'blanket request is comfort need, not bleeding sign', ar: 'طلب بطانية حاجة راحة لا علامة نزيف' },
    ],
  },
  'q-L06-015-12': {
    vignette: { en: 'Ward audits anticoagulant safety practices after bleeding incident review.', ar: 'جناح يدقق ممارسات سلامة مضاد تخثر بعد مراجعة نزيف.' },
    optionRationales: [
      { en: 'same time helps adherence but alone prevents little', ar: 'وقت نفسه يساعد التزاماً لكن وحده يمنع قليلاً' },
      { en: 'avoiding monitoring misses over-anticoagulation and bleeding risk early', ar: 'تجنب مراقبة يفوت فرط مضاد تخثر وخطر نزيف مبكراً' },
      { en: 'Correct — double checks, monitoring, bleeding education and procedure plans', ar: 'صحيح — فحص مزدوج ومراقبة وتعليم نزيف وخطط إجراءات' },
      { en: 'antiplatelets do not replace anticoagulant indications like atrial fibrillation', ar: 'مضادات صفائح لا تستبدل استطبابات مضاد تخثر كرجفان أذيني' },
    ],
  },
  // quiz-NV-L06-016 — Insulin: Types, Action and Administration
  'q-L06-016-01': {
    vignette: { en: 'Rapid insulin prescribed to cover glucose rise from lunch.', ar: 'أنسولين سريع وصف لتغطية ارتفاع سكر من غداء.' },
    optionRationales: [
      { en: 'Correct — give with or just before meal it covers', ar: 'صحيح — أعط مع وجبة يغطيها أو قبلها بقليل' },
      { en: 'late dose misses meal peak and risks later hypoglycaemia', ar: 'جرعة متأخرة تفوت ذروة وجبة وتخاطر هبوط سكر لاحقاً' },
      { en: 'bedtime-only timing belongs basal insulin, not rapid acting', ar: 'توقيت نوم فقط يخص أنسولين قاعدي لا سريع فعل' },
      { en: 'once daily noon ignores meals and rapid action profile', ar: 'مرة يومياً ظهراً يتجاهل وجبات وملف فعل سريع' },
    ],
  },
  'q-L06-016-02': {
    vignette: { en: 'Insulin chart requires independent second check before administration.', ar: 'مخطط أنسولين يتطلب فحصاً ثانياً مستقلاً قبل إعطاء.' },
    optionRationales: [
      { en: 'routine label understates severe harm from insulin errors', ar: 'تصنيف روتيني يقلل ضرراً شديداً من أخطاء أنسولين' },
      { en: 'Correct — high-alert medication; errors cause serious harm both ways', ar: 'صحيح — دواء تنبيه عالٍ وأخطاء تسبب ضرراً خطيراً باتجاهين' },
      { en: 'insulin is hormone therapy, not vitamin supplement treatment', ar: 'أنسولين علاج هرموني لا مكمل فيتامين علاجي' },
      { en: 'low-risk label contradicts hypoglycaemia danger from wrong dose', ar: 'تصنيف منخفض خطر يناقض خطر هبوط سكر جرعة خطأ' },
    ],
  },
  'q-L06-016-03': {
    vignette: { en: 'Sweaty trembling patient becomes confused before lunch arrives.', ar: 'مريض متعرق مرتجف يرتبك قبل وصول غداء.' },
    optionRationales: [
      { en: 'thirst and polyuria signal hyperglycaemia, opposite problem here', ar: 'عطش وبوال يشيران فرط سكر عكس مشكلة هنا' },
      { en: 'blurred vision alone is nonspecific, not classic triad', ar: 'رؤية ضبابية وحدها غير نوعية ليست ثلاثياً كلاسيكياً' },
      { en: 'Correct — sweating, tremor and confusion are hypoglycaemia signs', ar: 'صحيح — تعرق ورعاش وارتباك علامات هبوط سكر' },
      { en: 'deep rapid breathing suggests ketoacidosis acidosis compensation instead', ar: 'تنفس عميق سريع يقترح تعويض حماض كيتوني بدلاً' },
    ],
  },
  'q-L06-016-04': {
    vignette: { en: 'Unconscious patient has confirmed low blood glucose reading.', ar: 'مريض فاقد وعي قراءة سكر دمه منخفضة مؤكدة.' },
    optionRationales: [
      { en: 'sweet drink risks aspiration when swallowing is unsafe', ar: 'مشروب حلو يخاطر شفطاً عندما بلع غير آمن' },
      { en: 'oral gel still needs safe swallow and airway protection', ar: 'جل فموي يحتاج بلعاً آمناً وحماية مجرى هواء' },
      { en: 'meal is slow and unsafe in unconscious patient', ar: 'وجبة بطيئة وغير آمنة بمريض فاقد وعي' },
      { en: 'Correct — intravenous glucose or intramuscular glucagon as ordered', ar: 'صحيح — سكر وريدي أو غلوكاغون عضلي حسب أمر' },
    ],
  },
  'q-L06-016-05': {
    vignette: { en: 'Awake patient glucose is low and symptoms are present.', ar: 'سكر مريض مستيقظ منخفض وأعراض موجودة لديه.' },
    optionRationales: [
      { en: 'Correct — fast carbohydrate, recheck soon, then longer-acting carbohydrate', ar: 'صحيح — كربوهيدرات سريعة وإعادة فحص قريب ثم أطول فعلاً' },
      { en: 'next insulin would drive glucose dangerously lower still', ar: 'أنسولين تالٍ يدفع سكراً أخفض خطيراً أكثر' },
      { en: 'water provides no glucose to correct hypoglycaemia episode', ar: 'ماء لا يوفر سكراً لتصحيح نوبة هبوط سكر' },
      { en: 'waiting allows confusion, seizure or unconsciousness to develop', ar: 'انتظار يسمح ارتباكاً أو نوبة أو فقد وعي' },
    ],
  },
  'q-L06-016-06': {
    vignette: { en: 'Vomiting insulin patient is not eating but remains unwell.', ar: 'مريض أنسولين يتقيأ لا يأكل لكن يبقى متوعكاً.' },
    optionRationales: [
      { en: 'stopping basal insulin invites ketosis during illness stress', ar: 'إيقاف أنسولين قاعدي يدعو كيتوزية أثناء إجهاد مرض' },
      { en: 'Correct — continue basal as prescribed, monitor glucose and ketones', ar: 'صحيح — استمر قاعدياً كما وصف وراقب سكراً وكيتونات' },
      { en: 'extra rapid insulin without advice risks severe hypoglycaemia', ar: 'أنسولين سريع إضافي دون نصيحة يخاطر هبوط سكر شديد' },
      { en: 'stopping monitoring misses ketosis and glucose swings entirely', ar: 'إيقاف مراقبة يفوت كيتوزية وتأرجحات سكر كلياً' },
    ],
  },
  'q-L06-016-07': {
    vignette: { en: 'Lumpy abdominal injection site gives unpredictable glucose readings.', ar: 'موقع حقن بطني متكتل يعطي قراءات سكر غير متوقعة.' },
    optionRationales: [
      { en: 'cost is unrelated to rotating insulin injection sites', ar: 'تكلفة لا علاقة لها بتدوير مواقع حقن أنسولين' },
      { en: 'infection prevention matters, but tissue change is main reason', ar: 'منع عدوى مهم لكن تغير نسيج سبب رئيسي' },
      { en: 'Correct — repeated spot causes lipohypertrophy and erratic absorption', ar: 'صحيح — بقعة متكررة تسبب تضخماً شحمياً وامتصاصاً متقلباً' },
      { en: 'rotation does not guarantee painless injections every time', ar: 'تدوير لا يضمن حقناً غير مؤلمة كل مرة' },
    ],
  },
  'q-L06-016-08': {
    vignette: { en: 'Patient forgot pen and asks to borrow friend pen.', ar: 'مريض نسي قلماً ويطلب استعارة قلم صديق.' },
    optionRationales: [
      { en: 'same type still risks blood-borne infection transmission', ar: 'نوع نفسه يخاطر انتقال عدوى منقولة دماً أيضاً' },
      { en: 'cleaning outside cannot sterilise cartridge blood reflux inside', ar: 'تنظيف خارج لا يعقم ارتجاع دم خرطوشة داخل' },
      { en: 'new needle does not remove cartridge contamination risk', ar: 'إبرة جديدة لا تزيل خطر تلوث خرطوشة' },
      { en: 'Correct — refuse; insulin pens are single-patient devices only', ar: 'صحيح — ارفض فأقلام أنسولين أجهزة مريض واحد فقط' },
    ],
  },
  'q-L06-016-09': {
    vignette: { en: 'Glucose remains above agreed threshold with thirst and fatigue.', ar: 'سكر يبقى فوق عتبة متفق عليها مع عطش وتعب.' },
    optionRationales: [
      { en: 'Correct — persistent high glucose with symptoms needs prescriber review', ar: 'صحيح — سكر عالٍ مستمر مع أعراض يحتاج مراجعة واصف' },
      { en: 'single in-range reading needs routine recording only', ar: 'قراءة واحدة ضمن نطاق تحتاج تسجيلاً روتينياً فقط' },
      { en: 'post-meal in-target reading shows plan working as intended', ar: 'قراءة بعد وجبة ضمن هدف تظهر خطة عاملة' },
      { en: 'stable fasting value is reassuring, not reportable urgently', ar: 'قيمة صيام ثابتة مطمئنة لا تبلغ عاجلاً' },
    ],
  },
  'q-L06-016-10': {
    vignette: { en: 'Missed meal, then sweating and confusion on insulin therapy.', ar: 'وجبة فائتة ثم تعرق وارتباك بعلاج أنسولين.' },
    optionRationales: [
      { en: 'more insulin worsens hypoglycaemia causing sweating and confusion', ar: 'أنسولين أكثر يفاقم هبوط سكر مسبب تعرق وارتباك' },
      { en: 'Correct — treat hypoglycaemia immediately, recheck and document episode', ar: 'صحيح — عالج هبوط سكر فوراً وأعد فحصاً ووثق نوبة' },
      { en: 'acute confusion after missed meal is hypoglycaemia until proven', ar: 'ارتباك حاد بعد وجبة فائتة هبوط سكر حتى يثبت' },
      { en: 'sedative masks hypoglycaemia and delays glucose treatment dangerously', ar: 'مهدئ يقنع هبوط سكر ويؤخر علاج سكر خطيراً' },
    ],
  },
  'q-L06-016-11': {
    vignette: { en: 'Ward redesigns insulin process after near-miss dose error.', ar: 'جناح يعيد تصميم عملية أنسولين بعد خطأ جرعة وشيك.' },
    optionRationales: [
      { en: 'single checking misses errors same nurse cannot see', ar: 'فحص واحد يفوت أخطاء ممرضة نفسها لا تراها' },
      { en: 'one time daily ignores basal and meal insulin roles', ar: 'مرة يومياً يتجاهل أدوار قاعدي ووجبة أنسولين' },
      { en: 'Correct — independent checks, correct device and meal timing coordination', ar: 'صحيح — فحص مستقل وجهاز صحيح وتنسيق توقيت وجبة' },
      { en: 'shared bay pen risks infection and wrong patient dose', ar: 'قلم جناح مشترك يخاطر عدوى وجرعة مريض خطأ' },
    ],
  },
  'q-L06-016-12': {
    vignette: { en: 'Deep rapid breathing and abdominal pain in ketoacidosis patient.', ar: 'تنفس عميق سريع وألم بطن بمريض حماض كيتوني.' },
    optionRationales: [
      { en: 'oral fluids alone cannot correct ketoacidosis emergency state', ar: 'سوائل فموية وحدها لا تصحح حالة حماض كيتوني طارئة' },
      { en: 'laxative ignores acidosis, dehydration and insulin deficiency cause', ar: 'ملين يتجاهل حماضاً وجفافاً وسبب نقص أنسولين' },
      { en: 'waiting risks coma while ketoacidosis progresses untreated further', ar: 'انتظار يخاطر غيبوبة مع تقدم حماض كيتوني دون علاج' },
      { en: 'Correct — escalate immediately, prepare fluids and insulin as ordered', ar: 'صحيح — صعّد فوراً وحضر سوائل وأنسولين حسب أمر' },
    ],
  },
  // quiz-NV-L06-017 — Oral Hypoglycaemic Drugs
  'q-L06-017-01': {
    vignette: { en: 'New type 2 diabetes patient starts first oral therapy.', ar: 'مريض سكري نوع ثانٍ جديد يبدأ أول علاج فموي.' },
    optionRationales: [
      { en: 'sulfonylurea risks hypoglycaemia and weight gain as first choice', ar: 'سلفونيل يوريا يخاطر هبوط سكر وزيادة وزن خياراً أول' },
      { en: 'Correct — metformin is first-line for most type 2 patients', ar: 'صحيح — ميتفورمين خط أول لمعظم مرضى نوع ثانٍ' },
      { en: 'DPP-4 inhibitor is usually add-on, not usual first-line', ar: 'مثبط DPP-4 إضافة عادة لا خط أول معتاد' },
      { en: 'SGLT2 inhibitor has specific indications, not universal first-line', ar: 'مثبط SGLT2 استطبابات نوعية لا خط أول شامل' },
    ],
  },
  'q-L06-017-02': {
    vignette: { en: 'Missed lunch leads to sweating on one oral diabetes drug.', ar: 'غداء فائت يؤدي تعرقاً بدواء سكري فموي واحد.' },
    optionRationales: [
      { en: 'metformin alone rarely causes hypoglycaemia without other agents', ar: 'ميتفورمين وحده نادراً يسبب هبوط سكر دون عوامل أخرى' },
      { en: 'DPP-4 inhibitor alone has low hypoglycaemia risk profile', ar: 'مثبط DPP-4 وحده ملف خطر هبوط سكر منخفض' },
      { en: 'Correct — sulfonylurea stimulates insulin release regardless of glucose', ar: 'صحيح — سلفونيل يوريا يحفز إطلاق أنسولين بغض نظر سكر' },
      { en: 'SGLT2 inhibitor alone rarely causes hypoglycaemia by itself', ar: 'مثبط SGLT2 وحده نادراً يسبب هبوط سكر بنفسه' },
    ],
  },
  'q-L06-017-03': {
    vignette: { en: 'Nausea and loose stool follow starting metformin therapy.', ar: 'غثيان وبراز رخو يتبعان بدء علاج ميتفورمين.' },
    optionRationales: [
      { en: 'empty stomach worsens gastrointestinal upset from metformin usually', ar: 'معدة فارغة تفاقم اضطراباً معدياً معوياً من ميتفورمين عادة' },
      { en: 'doubling dose intensifies nausea and diarrhoea adverse effects', ar: 'مضاعفة جرعة تكثف آثار غثيان وإسهال ضارة' },
      { en: 'bedtime only does not address titration or food', ar: 'وقت نوم فقط لا يعالج معايرة أو طعاماً' },
      { en: 'Correct — start low, titrate slowly and take with food', ar: 'صحيح — ابدأ منخفضاً وعاير ببطء وخذ مع طعام' },
    ],
  },
  'q-L06-017-04': {
    vignette: { en: 'Septic patient with kidney impairment continues metformin therapy.', ar: 'مريض إنتان قصور كلوي يستمر علاج ميتفورمين.' },
    optionRationales: [
      { en: 'Correct — severe kidney impairment or sepsis raises lactic acidosis risk', ar: 'صحيح — قصور كلوي شديد أو إنتان يرفع خطر حماض لاكتيكي' },
      { en: 'healed fracture does not impair metformin clearance meaningfully', ar: 'كسر ملتئم لا يعتل تصفية ميتفورمين بشكل مهم' },
      { en: 'mild eczema has no lactic acidosis risk connection', ar: 'إكزيما خفيفة لا علاقة خطر حماض لاكتيكي لها' },
      { en: 'common cold alone rarely creates tissue hypoxia risk', ar: 'برد عادي وحده نادراً يخلق خطر نقص أكسجة نسيج' },
    ],
  },
  'q-L06-017-05': {
    vignette: { en: 'Sulfonylurea patient misses breakfast on busy hospital ward.', ar: 'مريض سلفونيل يوريا يفوت فطوراً بجناح مستشفى مزدحم.' },
    optionRationales: [
      { en: 'tablet without food invites hypoglycaemia later that morning', ar: 'قرص دون طعام يدعو هبوط سكر لاحقاً صباحاً' },
      { en: 'Correct — check glucose, ensure food or review dose', ar: 'صحيح — افحص سكراً واضمن طعاماً أو راجع جرعة' },
      { en: 'double dose without breakfast greatly increases hypoglycaemia risk', ar: 'جرعة مضاعفة دون فطور تزيد خطر هبوط سكر كثيراً' },
      { en: 'ignoring missed meal misses preventable hypoglycaemia warning sign', ar: 'تجاهل وجبة فائتة يفوت علامة هبوط سكر قابلة منع' },
    ],
  },
  'q-L06-017-06': {
    vignette: { en: 'Contrast scan booked for patient taking metformin daily.', ar: 'فحص تباين حجز لمريض يأخذ ميتفورمين يومياً.' },
    optionRationales: [
      { en: 'early dose adds exposure before possible renal insult', ar: 'جرعة مبكرة تضيف تعرضاً قبل إصابة كلوية محتملة' },
      { en: 'doubling dose increases accumulation if kidneys are injured', ar: 'مضاعفة جرعة تزيد تراكماً إن أصيبت كليتان' },
      { en: 'Correct — check pausing instruction for metformin and follow it', ar: 'صحيح — افحص تعليمات إيقاف ميتفورمين مؤقتاً واتبعها' },
      { en: 'stopping all diabetes treatment may cause hyperglycaemia unnecessarily', ar: 'إيقاف كل علاج سكري قد يسبب فرط سكر دون ضرورة' },
    ],
  },
  'q-L06-017-07': {
    vignette: { en: 'Metformin patient has nausea, abdominal pain and deep breathing.', ar: 'مريض ميتفورمين غثيان وألم بطن وتنفس عميق.' },
    optionRationales: [
      { en: 'another dose worsens possible lactic acidosis accumulation further', ar: 'جرعة أخرى تفاقم تراكم حماض لاكتيكي محتملاً أكثر' },
      { en: 'indigestion label misses acidosis breathing pattern warning sign', ar: 'تصنيف عسر هضم يفوت علامة نمط تنفس حماض' },
      { en: 'waiting allows severe acidosis to progress without treatment', ar: 'انتظار يسمح حماضاً شديداً يتقدم دون علاج' },
      { en: 'Correct — escalate as possible lactic acidosis needing urgent assessment', ar: 'صحيح — صعّد كحماض لاكتيكي محتمل يحتاج تقييماً عاجلاً' },
    ],
  },
  'q-L06-017-08': {
    vignette: { en: 'Sulfonylurea patient carries glucose tablets in coat pocket.', ar: 'مريض سلفونيل يوريا يحمل أقراص سكر بجيب معطف.' },
    optionRationales: [
      { en: 'Correct — hypoglycaemia can occur away from home unexpectedly', ar: 'صحيح — هبوط سكر قد يحدث بعيداً منزلاً بلا توقع' },
      { en: 'fast carbohydrate treats low glucose, not improves absorption', ar: 'كربوهيدرات سريعة تعالج سكراً منخفضاً لا تحسن امتصاصاً' },
      { en: 'carbohydrate rescues episode; it never replaces prescribed tablet', ar: 'كربوهيدرات تنقذ نوبة ولا تستبدل قرصاً موصوفاً أبداً' },
      { en: 'weight gain prevention is not purpose of rescue carbohydrate', ar: 'منع زيادة وزن ليس غرض كربوهيدرات إنقاذ' },
    ],
  },
  'q-L06-017-09': {
    vignette: { en: 'Patient asks what to do after missed diabetes tablet.', ar: 'مريض يسأل ماذا يفعل بعد قرص سكري فائت.' },
    optionRationales: [
      { en: 'doubling risks hypoglycaemia depending on drug class taken', ar: 'مضاعفة تخاطر هبوط سكر حسب فئة دواء مأخوذ' },
      { en: 'Correct — follow drug-specific advice rather than doubling next dose', ar: 'صحيح — اتبع نصيحة نوعية دواء بدل مضاعفة جرعة تالية' },
      { en: 'stopping week-long loses glucose control without prescriber review', ar: 'إيقاف أسبوع يفقد ضبط سكر دون مراجعة واصف' },
      { en: 'two at next meal is doubling by another name', ar: 'اثنان بوجبة تالية مضاعفة باسم آخر عملياً' },
    ],
  },
  'q-L06-017-10': {
    vignette: { en: 'Kidney impairment patient has recurrent sulfonylurea hypoglycaemia episodes.', ar: 'مريض قصور كلوي نوبات هبوط سكر سلفونيل يوريا متكررة.' },
    optionRationales: [
      { en: 'increasing dose worsens recurrent hypoglycaemia from reduced clearance', ar: 'زيادة جرعة تفاقم هبوط سكر متكرراً من تصفية منخفضة' },
      { en: 'ignoring pattern risks severe hypoglycaemia, falls and injury', ar: 'تجاهل نمط يخاطر هبوط سكر شديد وسقوط وإصابة' },
      { en: 'Correct — report pattern for drug choice and dose review', ar: 'صحيح — أبلغ نمطاً لمراجعة اختيار دواء وجرعة' },
      { en: 'second sulfonylurea duplicates insulin stimulation and hypoglycaemia risk', ar: 'سلفونيل يوريا ثانٍ يكرر تحفيز أنسولين وخطر هبوط سكر' },
    ],
  },
  'q-L06-017-11': {
    vignette: { en: 'Teaching session aims improve adherence to diabetes tablets.', ar: 'جلسة تعليم تهدف تحسين التزام بأقراص سكري.' },
    optionRationales: [
      { en: 'leaflet alone rarely builds understanding or confidence sufficiently', ar: 'نشرة وحدها نادراً تبني فهماً أو ثقة كفاية' },
      { en: 'all tablets at once overwhelms and confuses timing', ar: 'كل أقراص دفعة ترهق وتشوش توقيتاً للمريض' },
      { en: 'cure promise is false and undermines trust later', ar: 'وعد شفاء كاذب ويقوض ثقة لاحقاً بالمريض' },
      { en: 'Correct — explain purpose, timing and meaning of side effects', ar: 'صحيح — اشرح غرضاً وتوقيتاً ومعنى آثار جانبية' },
    ],
  },
  'q-L06-017-12': {
    vignette: { en: 'Clinic prioritises glucose monitoring for highest hypoglycaemia risk.', ar: 'عيادة تعطي أولوية مراقبة سكر لأعلى خطر هبوط.' },
    optionRationales: [
      { en: 'Correct — older sulfonylurea patient living alone lacks hypoglycaemia supervision', ar: 'صحيح — مسن سلفونيل يوريا يعيش وحده يفتقر إشراف هبوط سكر' },
      { en: 'stable metformin patient has low hypoglycaemia risk alone', ar: 'مريض ميتفورمين ثابت خطر هبوط سكره منخفض وحده' },
      { en: 'diet alone rarely causes drug-induced hypoglycaemia episodes', ar: 'غذاء وحده نادراً يسبب نوبات هبوط سكر دوائية' },
      { en: 'healed wound alone creates no glucose monitoring priority', ar: 'جرح ملتئم وحده لا يخلق أولوية مراقبة سكر' },
    ],
  },
  // quiz-NV-L06-018 — Respiratory Drugs: Bronchodilators and Inhaled Steroids
  'q-L06-018-01': {
    vignette: { en: 'Wheezy patient reaches for blue reliever inhaler urgently.', ar: 'مريض صفير يمد يده بخاخ مسعف أزرق عاجلاً.' },
    optionRationales: [
      { en: 'regular prevention is inhaled steroid preventer role, not reliever', ar: 'منع منتظم دور وقائي ستيرويد مستنشق لا مسعف' },
      { en: 'weekly use cannot treat acute bronchospasm symptoms promptly', ar: 'استخدام أسبوعي لا يعالج أعراض تشنج قصبي حاد سريعاً' },
      { en: 'Correct — reliever treats acute symptoms within minutes by bronchodilation', ar: 'صحيح — مسعف يعالج أعراضاً حادة بدقائق بتوسيع قصبات' },
      { en: 'night-only restriction ignores daytime asthma attacks needing relief', ar: 'تقييد ليلي فقط يتجاهل نوبات ربو نهارية تحتاج إسعافاً' },
    ],
  },
  'q-L06-018-02': {
    vignette: { en: 'Preventer inhaler used daily even when breathing feels normal.', ar: 'بخاخ وقائي يستخدم يومياً حتى تنفس يبدو طبيعياً.' },
    optionRationales: [
      { en: 'muscle relaxation in minutes describes reliever bronchodilator action', ar: 'إرخاء عضل بدقائق يصف فعل موسع قصبات مسعف' },
      { en: 'steroids do not kill bacteria; antibiotics treat bacterial infection', ar: 'ستيرويدات لا تقتل بكتيريا ومضادات تعالج عدوى بكتيرية' },
      { en: 'thinning secretions is mucolytic action, not inhaled steroid', ar: 'ترقيق إفرازات فعل حال مخاط لا ستيرويد مستنشق' },
      { en: 'Correct — reduces airway inflammation gradually over days to weeks', ar: 'صحيح — يقلل التهاب مجرى هواء تدريجياً أياماً لأسابيع' },
    ],
  },
  'q-L06-018-03': {
    vignette: { en: 'Patient rinses mouth after preventer inhaler every morning.', ar: 'مريض يتمضمض بعد بخاخ وقائي كل صباح.' },
    optionRationales: [
      { en: 'Correct — rinsing removes steroid residue preventing oral thrush', ar: 'صحيح — مضمضة تزيل بقايا ستيرويد فتمنع قلاع فم' },
      { en: 'tremor is beta agonist effect, unaffected by rinsing', ar: 'رعاش تأثير ناهض بيتا لا يتأثر مضمضة' },
      { en: 'tachycardia follows reliever stimulation, not mouth steroid residue', ar: 'تسارع قلب يتبع تحفيز مسعف لا بقايا ستيرويد فم' },
      { en: 'headache prevention is not purpose of mouth rinsing', ar: 'منع صداع ليس غرض مضمضة فم بعد بخاخ' },
    ],
  },
  'q-L06-018-04': {
    vignette: { en: 'Child uses spacer chamber with pressurised inhaler device.', ar: 'طفل يستخدم حجرة فاصلة مع جهاز بخاخ مضغوط.' },
    optionRationales: [
      { en: 'spacer improves delivery; prescribed dose amount stays same', ar: 'فاصل يحسن توصيلاً وكمية جرعة موصوفة تبقى نفسها' },
      { en: 'Correct — improves lung delivery and reduces mouth deposition', ar: 'صحيح — يحسن توصيل رئة ويقلل ترسب فم' },
      { en: 'inhaler still provides drug; spacer is attachment only', ar: 'بخاخ يوفر دواء أيضاً وفاصل ملحق فقط' },
      { en: 'children and adults both benefit from spacer coordination help', ar: 'أطفال وبالغون يستفيدون مساعدة تنسيق فاصل معاً' },
    ],
  },
  'q-L06-018-05': {
    vignette: { en: 'Reliever needed repeatedly most days despite preventer inhaler.', ar: 'مسعف يلزم متكرراً معظم أيام رغم بخاخ وقائي.' },
    optionRationales: [
      { en: 'more reliever masks uncontrolled inflammation without treating cause', ar: 'مسعف أكثر يقنع التهاباً غير مضبوط دون علاج سبب' },
      { en: 'stopping preventer removes anti-inflammatory control and worsens asthma', ar: 'إيقاف وقائي يزيل ضبطاً مضاد التهاب ويفاقم ربو' },
      { en: 'Correct — frequent reliever use signals poor control needing preventer review', ar: 'صحيح — استخدام مسعف متكرر يشير ضبطاً ضعيفاً يحتاج مراجعة وقائي' },
      { en: 'doing nothing risks severe attack from uncontrolled asthma', ar: 'عدم فعل شيء يخاطر نوبة شديدة من ربو غير مضبوط' },
    ],
  },
  'q-L06-018-06': {
    vignette: { en: 'Long-acting beta agonist prescribed for asthma patient review.', ar: 'ناهض بيتا طويل فعل وصف لمراجعة مريض ربو.' },
    optionRationales: [
      { en: 'alone it leaves airway inflammation untreated in asthma', ar: 'وحده يترك التهاب مجرى هواء دون علاج ربو' },
      { en: 'slow onset makes it unsuitable acute attack reliever', ar: 'بدء بطيء يجعله غير مناسب مسعف نوبة حادة' },
      { en: 'doubling dose adds tremor and tachycardia without anti-inflammatory cover', ar: 'مضاعفة جرعة تضيف رعاشاً وتسارعاً دون تغطية مضاد التهاب' },
      { en: 'Correct — check combined with inhaled steroid for asthma safety', ar: 'صحيح — افحص مقترناً ستيرويد مستنشق لسلامة ربو' },
    ],
  },
  'q-L06-018-07': {
    vignette: { en: 'Arthritic hands cannot coordinate pressing inhaler and breathing in.', ar: 'يدا التهاب مفاصل لا تنسقان ضغط بخاخ واستنشاقاً.' },
    optionRationales: [
      { en: 'Correct — spacer with teaching compensates poor inhaler coordination', ar: 'صحيح — فاصل مع تعليم يعوض تنسيق بخاخ ضعيفاً' },
      { en: 'higher dose still deposits in mouth if coordination fails', ar: 'جرعة أعلى تترسب فماً أيضاً إن فشل تنسيق' },
      { en: 'class change alone may not solve device coordination', ar: 'تغيير فئة وحده قد لا يحل تنسيق جهاز' },
      { en: 'stopping inhaled therapy abandons asthma control entirely here', ar: 'إيقاف علاج مستنشق يهجر ضبط ربو كلياً هنا' },
    ],
  },
  'q-L06-018-08': {
    vignette: { en: 'Hands shake and pulse races after reliever inhaler use.', ar: 'يدان ترتجفان ونبض يتسارع بعد استخدام بخاخ مسعف.' },
    optionRationales: [
      { en: 'beta stimulation speeds heart, not slows it down', ar: 'تحفيز بيتا يسرع قلباً لا يبطئه أبداً' },
      { en: 'Correct — tremor and fast heart rate are expected beta-2 effects', ar: 'صحيح — رعاش ونبض سريع تأثيرا بيتا-2 متوقعان' },
      { en: 'constipation is opioid or anticholinergic effect, not beta agonist', ar: 'إمساك تأثير أفيوني أو مضاد كولين لا ناهض بيتا' },
      { en: 'hearing loss points aminoglycosides, not inhaled beta agonists', ar: 'فقد سمع يشير أمينوغليكوزيدات لا ناهضات بيتا مستنشقة' },
    ],
  },
  'q-L06-018-09': {
    vignette: { en: 'White mouth patches and soreness during inhaled steroid therapy.', ar: 'بقع فم بيضاء وألم أثناء علاج ستيرويد مستنشق.' },
    optionRationales: [
      { en: 'increasing steroid dose worsens oral thrush local immunosuppression', ar: 'زيادة جرعة ستيرويد تفاقم قلاع فم وكبت مناعة محلي' },
      { en: 'stopping all inhalers loses asthma control without treating thrush', ar: 'إيقاف كل بخاخات يفقد ضبط ربو دون علاج قلاع' },
      { en: 'Correct — report possible oral thrush, reinforce mouth rinsing technique', ar: 'صحيح — أبلغ قلاع فم محتملاً وعزز تقنية مضمضة فم' },
      { en: 'ignoring thrush allows pain and poor inhaler adherence', ar: 'تجاهل قلاع يسمح ألماً والتزام بخاخ ضعيفاً' },
    ],
  },
  'q-L06-018-10': {
    vignette: { en: 'Acute asthma remains severe after prescribed reliever dose given.', ar: 'ربو حاد يبقى شديداً بعد جرعة مسعف موصوفة معطاة.' },
    optionRationales: [
      { en: 'waiting an hour risks respiratory failure in severe attack', ar: 'انتظار ساعة يخاطر فشل تنفس بنوبة شديدة' },
      { en: 'stopping oxygen worsens hypoxia during acute asthma attack', ar: 'إيقاف أكسجين يفاقم نقص أكسجة أثناء نوبة ربو حادة' },
      { en: 'lying flat increases breathlessness; sit patient upright instead', ar: 'استلقاء مسطح يزيد ضيق نفس وأجلس مريضاً منتصباً' },
      { en: 'Correct — escalate immediately as severe attack needing urgent help', ar: 'صحيح — صعّد فوراً كنوبة شديدة تحتاج مساعدة عاجلة' },
    ],
  },
  'q-L06-018-11': {
    vignette: { en: 'Nurse watches patient demonstrate inhaler technique at clinic.', ar: 'ممرضة تراقب مريضاً يعرض تقنية بخاخ بعيادة.' },
    optionRationales: [
      { en: 'Correct — demonstrate, check technique, explain reliever versus preventer roles', ar: 'صحيح — اعرض وافحص تقنية واشرح أدوار مسعف مقابل وقائي' },
      { en: 'leaflet alone cannot correct coordination or misconceptions observed', ar: 'نشرة وحدها لا تصحح تنسيقاً أو مفاهيم خاطئة ملاحظة' },
      { en: 'increasing dose compensates poorly for drug missing lungs', ar: 'زيادة جرعة تعوض ضعيفاً دواء يفوت رئتين' },
      { en: 'two inhalers at once confuses roles and technique', ar: 'بخاخان معاً يشوشان أدواراً وتقنية استخدام مريض' },
    ],
  },
  'q-L06-018-12': {
    vignette: { en: 'COPD patient has prescribed oxygen target range on chart.', ar: 'مريض انسداد رئوي مزمن نطاق هدف أكسجين موصوف بمخطط.' },
    optionRationales: [
      { en: 'high-flow oxygen risks carbon dioxide retention and drowsiness', ar: 'أكسجين عالي تدفق يخاطر احتفاظ ثاني أكسيد كربون ونعاساً' },
      { en: 'Correct — titrate oxygen to prescribed range, monitor drowsiness', ar: 'صحيح — عاير أكسجين لنطاق موصوف وراقب نعاساً' },
      { en: 'withholding oxygen leaves dangerous hypoxia untreated in COPD', ar: 'حجب أكسجين يترك نقص أكسجة خطيراً دون علاج انسداد' },
      { en: 'aiming maximum saturation over-oxygenates and risks carbon dioxide retention', ar: 'استهداف تشبع أقصى يفرط أكسجة ويخاطر احتفاظ ثاني أكسيد' },
    ],
  },
};
