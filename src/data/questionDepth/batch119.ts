/**
 * Phase 119 question depth, batch 119 — quiz-NV-L03-003 (Bacterial Growth, Reproduction and Culture), quiz-NV-L03-004 (Bacterial Pathogenicity and Virulence Factors), quiz-NV-L03-005 (Viruses), quiz-NV-L03-006 (Fungi), quiz-NV-L03-007 (Parasites), quiz-NV-L03-008 (Normal Flora and the Human Microbiome).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH119_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L03-003 — Bacterial Growth, Reproduction and Culture
  'q-L03-003-01': {
    vignette: { en: 'Warm moist food left out grows bacteria very rapidly overnight.', ar: 'طعام دافئ رطب متروك تنمو فيه بكتيريا بسرعة كبيرة ليلاً.' },
    optionRationales: [
      { en: 'budding describes yeast reproduction, not typical bacterial division', ar: 'تبرعم يصف تكاثر خميرة لا انقسام بكتيريا نموذجياً' },
      { en: 'Correct — one cell copies chromosome and splits into two cells', ar: 'صحيح — خلية واحدة تنسخ كروموسوم وتنقسم لخليتين' },
      { en: 'bacteria are asexual; no gametes or sexual reproduction occur', ar: 'بكتيريا لا جنسية؛ لا أمشاج ولا تكاثر جنسي يحدث' },
      { en: 'spores are survival forms, not fusing reproductive cells', ar: 'أبواغ أشكال بقاء لا خلايا تكاثر مندمجة أبداً' },
    ],
  },
  'q-L03-003-02': {
    vignette: { en: 'Fever patient harbours pathogen thriving at human body temperature.', ar: 'مريض حمى يحمل ممرضاً يزدهر عند حرارة جسم إنسان.' },
    optionRationales: [
      { en: 'hyperthermophiles need extreme heat far above human body temperature', ar: 'محبات حرارة قصوى تحتاج حرارة شديدة فوق جسم إنسان' },
      { en: 'psychrophiles prefer cold, such as refrigeration temperatures instead', ar: 'محبات برودة تفضل برداً مثل حرارة ثلاجة بدلاً' },
      { en: 'thermophiles grow at high temperatures, not body temperature range', ar: 'محبات حرارة تنمو بحرارة عالية لا نطاق جسم' },
      { en: 'Correct — mesophiles grow best around human body temperature range', ar: 'صحيح — معتدلات حرارة تنمو أفضل حول حرارة جسم إنسان' },
    ],
  },
  'q-L03-003-03': {
    vignette: { en: 'Cell-wall antibiotic given while bacteria are actively dividing rapidly.', ar: 'مضاد جدار خلية يعطى بينما بكتيريا تنقسم بنشاط بسرعة.' },
    optionRationales: [
      { en: 'death phase cells are dying, not building new walls', ar: 'خلايا طور موت تموت لا تبني جدران جديدة' },
      { en: 'lag phase cells adapt before active division begins fully', ar: 'خلايا طور تأقلم تتكيف قبل بدء انقسام نشط كاملاً' },
      { en: 'stationary phase many cells dormant, surviving wall-active drugs', ar: 'طور ثبات خلايا كثيرة خاملة تنجو أدوية جدار' },
      { en: 'Correct — log phase dividing cells actively build new cell walls', ar: 'صحيح — طور لوغاريتمي خلايا منقسمة تبني جدران جديدة بنشاط' },
    ],
  },
  'q-L03-003-04': {
    vignette: { en: 'Slimy layer coats urinary catheter despite repeated antibiotic courses.', ar: 'طبقة لزجة تغطي قسطرة بولية رغم دورات مضاد متكررة.' },
    optionRationales: [
      { en: 'spore is single survival form, not surface community', ar: 'بوغ شكل بقاء مفرد لا مجتمع سطحي منظم' },
      { en: 'single capsulated bacterium lacks community and protective matrix', ar: 'بكتيريا مكبسلة مفردة تفتقر مجتمعاً ومصفوفة واقية' },
      { en: 'Correct — attached bacterial community embedded in protective surface matrix', ar: 'صحيح — مجتمع بكتيري ملتصق مطمور بمصفوفة سطح واقية' },
      { en: 'culture medium is laboratory nutrient preparation, not infection structure', ar: 'وسط زرع تحضير غذائي مخبري لا بنية عدوى' },
    ],
  },
  'q-L03-003-05': {
    vignette: { en: 'Septic patient needs cultures drawn before first antibiotic dose.', ar: 'مريض إنتان يحتاج مزارع تسحب قبل أول جرعة مضاد.' },
    optionRationales: [
      { en: 'Correct — antibiotics lower viable organisms, risking falsely negative culture', ar: 'صحيح — مضادات تقلل كائنات حية مهددة مزرعة سلبية كاذبة' },
      { en: 'antibiotics do not clot blood inside culture bottles', ar: 'مضادات لا تجلط دماً داخل قوارير مزرعة دم' },
      { en: 'culture bottles are not damaged by circulating antibiotics', ar: 'قوارير مزرعة لا تتضرر بمضادات دائرة بدم مريض' },
      { en: 'antibiotics clearly reduce detection, so timing matters greatly', ar: 'مضادات تقلل كشفاً بوضوح لذا توقيت مهم جداً' },
    ],
  },
  'q-L03-003-06': {
    vignette: { en: 'Surgical wound becomes red, painful and discharging day three.', ar: 'جرح جراحي يصبح أحمر مؤلماً مفرزاً باليوم ثالث.' },
    optionRationales: [
      { en: 'Correct — exponential growth finally overwhelms local wound defences', ar: 'صحيح — نمو أسي يتغلب أخيراً دفاعات جرح موضعية' },
      { en: 'lag adaptation is early, before numbers cause symptoms', ar: 'تأقلم مبكر قبل أن تسبب أعداد أعراضاً سريرية' },
      { en: 'stationary ending does not explain new worsening infection', ar: 'انتهاء ثبات لا يفسر عدوى متفاقمة جديدة سريرياً' },
      { en: 'vegetative growing bacteria, not all spores, cause infection', ar: 'بكتيريا نامية خضرية لا أبواغ كلها تسبب عدوى' },
    ],
  },
  'q-L03-003-07': {
    vignette: { en: 'Laboratory plate suppresses competitors while target organism grows well.', ar: 'طبق مخبر يثبط منافسين بينما كائن مستهدف ينمو جيداً.' },
    optionRationales: [
      { en: 'enriched medium adds nutrients, without necessarily suppressing competitors', ar: 'وسط غني يضيف مغذيات دون تثبيط منافسين بالضرورة' },
      { en: 'differential medium distinguishes species by colour change reaction', ar: 'وسط تفريقي يميز أنواعاً بتفاعل تغير لون ظاهر' },
      { en: 'Correct — selective inhibitors suppress competitors, allowing target growth', ar: 'صحيح — مثبطات انتقائية تثبط منافسين سامحة نمو مستهدف' },
      { en: 'transport medium preserves specimen during transit to laboratory', ar: 'وسط نقل يحفظ عينة أثناء نقلها لمختبر فحص' },
    ],
  },
  'q-L03-003-08': {
    vignette: { en: 'Underfilled blood culture bottle returns negative despite suspected bacteraemia.', ar: 'قارورة مزرعة دم ناقصة تعود سلبية رغم اشتباه تجرثم.' },
    optionRationales: [
      { en: 'Correct — low-density bacteraemia may be absent from small sample', ar: 'صحيح — تجرثم منخفض كثافة قد يغيب عينة صغيرة' },
      { en: 'clotting speed is not reason volume affects detection', ar: 'سرعة تجلط ليست سبب تأثير حجم بكشف' },
      { en: 'laboratory processes small samples; detection chance simply falls', ar: 'مختبر يعالج عينات صغيرة؛ فرصة كشف تنخفض فقط' },
      { en: 'volume strongly affects detection when organisms are sparse', ar: 'حجم يؤثر بقوة كشفاً عندما كائنات قليلة جداً' },
    ],
  },
  'q-L03-003-09': {
    vignette: { en: 'Sputum pot sat six hours at room temperature before transport.', ar: 'وعاء بلغم بقي ست ساعات بحرارة غرفة قبل نقل.' },
    optionRationales: [
      { en: 'biofilm forms on surfaces, not loose sputum pot', ar: 'غشاء حيوي يتكون أسطحاً لا وعاء بلغم سائب' },
      { en: 'delay does not create antibiotic resistance in sample', ar: 'تأخير لا يخلق مقاومة مضاد داخل عينة بلغم' },
      { en: 'delayed sample grows more organisms, not becomes sterile', ar: 'عينة مؤخرة تنمو كائنات أكثر لا تصبح معقمة' },
      { en: 'Correct — commensal overgrowth obscures fragile true lung pathogen', ar: 'صحيح — فرط نمو متعايشات يحجب ممرض رئة حقيقي هش' },
    ],
  },
  'q-L03-003-10': {
    vignette: { en: 'Central line infection persists despite full appropriate antibiotic course.', ar: 'عدوى خط مركزي تستمر رغم دورة مضاد مناسبة كاملة.' },
    optionRationales: [
      { en: 'biofilms are bacterial communities here, not always fungal', ar: 'أغشية حيوية مجتمعات بكتيرية هنا لا فطرية دائماً' },
      { en: 'intravenous drug reaches bloodstream; line surface protects organisms', ar: 'دواء وريدي يصل دماً؛ سطح خط يحمي كائنات' },
      { en: 'Correct — matrix and dormant cells shield organisms from drug', ar: 'صحيح — مصفوفة وخلايا خاملة تحمي كائنات من دواء' },
      { en: 'antibiotics work worse, not better, inside biofilm matrix', ar: 'مضادات تعمل أسوأ لا أفضل داخل مصفوفة غشاء' },
    ],
  },
  'q-L03-003-11': {
    vignette: { en: 'Sepsis treatment delayed several hours while bacteria keep doubling.', ar: 'علاج إنتان تأخر ساعات عدة بينما بكتيريا تستمر مضاعفة.' },
    optionRationales: [
      { en: 'exponential growth accelerates initially, not slows from start', ar: 'نمو أسي يتسارع ابتداء لا يتباطأ من بداية' },
      { en: 'Correct — each doubling makes small delays clinically large', ar: 'صحيح — كل مضاعفة تجعل تأخيرات صغيرة كبيرة سريرياً' },
      { en: 'doubling is exponential, not constant linear rate increase', ar: 'مضاعفة أسية لا زيادة معدل خطي ثابت أبداً' },
      { en: 'immune activation does not instantly stop bacterial growth', ar: 'تنشيط مناعة لا يوقف نمو بكتيريا فوراً تماماً' },
    ],
  },
  'q-L03-003-12': {
    vignette: { en: 'Refrigerated food still spoils after many days stored cold.', ar: 'طعام مبرد يفسد رغم أيام كثيرة مخزناً بارداً بالثلاجة.' },
    optionRationales: [
      { en: 'some organisms remain active, not all become dormant', ar: 'بعض كائنات تبقى نشطة لا كلها تصبح خاملة' },
      { en: 'Correct — cold-tolerant spoilage organisms still grow slowly refrigerated', ar: 'صحيح — كائنات فساد متحملة برد تنمو ببطء مبردة' },
      { en: 'refrigeration slows growth; it does not kill all', ar: 'تبريد يبطئ نمواً؛ لا يقتل كل بكتيريا موجودة' },
      { en: 'cold reduces enzyme activity, rather than increasing it', ar: 'برد يقلل نشاط إنزيم بدل زيادته داخل خلايا' },
    ],
  },
  // quiz-NV-L03-004 — Bacterial Pathogenicity and Virulence Factors
  'q-L03-004-01': {
    vignette: { en: 'Two strains differ greatly in severity of disease caused.', ar: 'سلالتان تختلفان كثيراً بشدة مرض تسببانه لمريض مصاب.' },
    optionRationales: [
      { en: 'Correct — virulence measures degree of damage organism causes', ar: 'صحيح — ضراوة تقيس درجة ضرر يسببه كائن' },
      { en: 'surface survival is persistence, not degree of harm', ar: 'بقاء سطح استمرارية لا درجة ضرر للمضيف' },
      { en: 'gram reaction describes wall structure, not harm severity', ar: 'تفاعل غرام يصف بنية جدار لا شدة ضرر' },
      { en: 'colony colour aids identification, not virulence measurement directly', ar: 'لون مستعمرة يساعد تعريفاً لا قياس ضراوة مباشرة' },
    ],
  },
  'q-L03-004-02': {
    vignette: { en: 'Encapsulated pneumococcus evades phagocytes in bloodstream and lung tissue.', ar: 'مكورات رئوية مكبسلة تهرب بلعميات بدم ونسيج رئة.' },
    optionRationales: [
      { en: 'capsule is external shield, not spore nutrient store', ar: 'كبسولة درع خارجي لا مخزن مغذيات بوغ داخلي' },
      { en: 'flagella provide movement; capsule does not propel bacteria', ar: 'أسواط توفر حركة؛ كبسولة لا تدفع بكتيريا أبداً' },
      { en: 'chromosome copying occurs internally during bacterial cell division', ar: 'نسخ كروموسوم يحدث داخلياً أثناء انقسام خلية بكتيرية' },
      { en: 'Correct — capsule blocks opsonisation and phagocyte engulfment effectively', ar: 'صحيح — كبسولة تمنع طهاية وابتلاع بلعمية بفعالية كبيرة' },
    ],
  },
  'q-L03-004-03': {
    vignette: { en: 'Staphylococcal abscess walls itself off with fibrin barrier.', ar: 'خراج مكورات عنقودية يحيط نفسه بحاجز فيبرين واقي.' },
    optionRationales: [
      { en: 'hyaluronidase spreads through tissue, opposite of walling off', ar: 'هيالورونيداز ينتشر نسيجاً عكس عزل بكتيريا تماماً' },
      { en: 'Correct — coagulase converts fibrinogen into protective fibrin barrier', ar: 'صحيح — كواغيولاز يحول فيبرينوجين لحاجز فيبرين واقي' },
      { en: 'streptokinase dissolves clots, rather than building fibrin walls', ar: 'ستربتوكيناز يذيب جلطات بدل بناء جدران فيبرين واقية' },
      { en: 'IgA protease cleaves mucosal antibody, not fibrinogen', ar: 'بروتياز IgA يشق ضد مخاطي لا فيبرينوجين دم' },
    ],
  },
  'q-L03-004-04': {
    vignette: { en: 'Unvaccinated child develops severe pneumococcal bacteraemia and pneumonia quickly.', ar: 'طفل غير ملقح يصاب تجرثم والتهاب رئة مكوري شديد.' },
    optionRationales: [
      { en: 'Correct — capsule prevents opsonisation, so phagocytes cannot grip', ar: 'صحيح — كبسولة تمنع طهاية فبلعميات لا تمسكها' },
      { en: 'pneumococcus remains gram positive despite having thick capsule', ar: 'مكورات رئوية تبقى موجبة غرام رغم كبسولة سميكة' },
      { en: 'severity comes from immune evasion, not simply speed', ar: 'شدة تأتي هروب مناعة لا سرعة نمو فقط' },
      { en: 'pneumococcus does not form spores within infected tissue', ar: 'مكورات رئوية لا تكون أبواغاً داخل نسيج مصاب' },
    ],
  },
  'q-L03-004-05': {
    vignette: { en: 'Gonococcus colonises mucosa despite protective secretory antibody presence.', ar: 'مكورات بنية تستعمر مخاطية رغم وجود ضد إفرازي واقي.' },
    optionRationales: [
      { en: 'clot dissolution is streptokinase role, not IgA protease', ar: 'إذابة جلطة دور ستربتوكيناز لا بروتياز IgA' },
      { en: 'collagen digestion differs from cleaving mucosal antibody specifically', ar: 'هضم كولاجين يختلف شق ضد مخاطي تحديداً هنا' },
      { en: 'Correct — protease destroys IgA guarding mucosal surfaces', ar: 'صحيح — بروتياز يدمر IgA حارس أسطح مخاطية' },
      { en: 'wall building enzymes differ from antibody-cleaving protease function', ar: 'إنزيمات بناء جدار تختلف وظيفة بروتياز شاق ضد' },
    ],
  },
  'q-L03-004-06': {
    vignette: { en: 'Chronic lung infection persists inside macrophages for many months.', ar: 'عدوى رئة مزمنة تستمر داخل بلعميات شهوراً كثيرة متتالية.' },
    optionRationales: [
      { en: 'pyogenes mainly extracellular, not prolonged macrophage resident organism', ar: 'قيحية خارج خلية أساساً لا مقيمة بلعمية طويلاً' },
      { en: 'Correct — tuberculosis bacilli hide inside macrophages, resisting clearance', ar: 'صحيح — عصيات سل تختبئ داخل بلعميات مقاومة إزالة' },
      { en: 'difficile acts via gut toxins, not macrophage persistence', ar: 'صعبة تعمل سموم أمعاء لا استمرار بلعمية طويل' },
      { en: 'cholera acts at gut surface via toxin secretion', ar: 'كوليرا تعمل سطح أمعاء بإفراز سم معوي' },
    ],
  },
  'q-L03-004-07': {
    vignette: { en: 'Tetanus toxin acts far from wound; gram-negative wall causes shock.', ar: 'سم كزاز يعمل بعيد جرح؛ جدار سالب يسبب صدمة.' },
    optionRationales: [
      { en: 'statement reverses them: exotoxins often act at distance', ar: 'عبارة تعكسهما: سموم خارجية تعمل بعيداً غالباً' },
      { en: 'many exotoxins come from gram-positive bacteria as well', ar: 'سموم خارجية كثيرة تأتي بكتيريا موجبة غرام أيضاً' },
      { en: 'endotoxin is lipopolysaccharide wall component, not secreted protein', ar: 'سم داخلي عديد سكاريد دهني جداري لا بروتين مفرز' },
      { en: 'Correct — secreted exotoxin proteins versus gram-negative wall endotoxin', ar: 'صحيح — بروتينات سم خارجي مفرزة مقابل سم جدار سالب' },
    ],
  },
  'q-L03-004-08': {
    vignette: { en: 'Streptococcal leg pain spreads rapidly with crackling under skin.', ar: 'ألم ساق عقدي ينتشر بسرعة مع فرقعة تحت جلد.' },
    optionRationales: [
      { en: 'streptococci do not form spores in skin tissue', ar: 'عقديات لا تكون أبواغاً بنسيج جلد مصاب أبداً' },
      { en: 'capsule alone cannot explain tracking along fascial planes', ar: 'كبسولة وحدها لا تفسر انتشاراً بمستويات لفافية عميقة' },
      { en: 'Correct — tissue-breaking enzymes let infection track fascial planes', ar: 'صحيح — إنزيمات كاسرة نسيج تسمح انتشاراً لفافياً سريعاً' },
      { en: 'streptococcus is gram positive, lacking gram-negative endotoxin wall', ar: 'عقدية موجبة غرام تفتقر جدار سم داخلي سالب' },
    ],
  },
  'q-L03-004-09': {
    vignette: { en: 'Tetanus patient receives antibiotic plus antitoxin treatment together urgently.', ar: 'مريض كزاز يتلقى مضاداً ومضاد سم معاً عاجلاً.' },
    optionRationales: [
      { en: 'antitoxin gives immediate neutralisation, not replace vaccination programme', ar: 'مضاد سم يعطي تحييداً فورياً لا يستبدل تلقيحاً' },
      { en: 'antitoxin binds toxin; it does not kill bacteria', ar: 'مضاد سم يرتبط سماً؛ لا يقتل بكتيريا مباشرة' },
      { en: 'antibiotics reach blood and kill susceptible organisms effectively', ar: 'مضادات تصل دماً وتقتل كائنات حساسة بفعالية' },
      { en: 'Correct — antibiotics kill organism but cannot neutralise released toxin', ar: 'صحيح — مضادات تقتل كائناً لكن لا تحيد سماً مطلقاً' },
    ],
  },
  'q-L03-004-10': {
    vignette: { en: 'Tiny contamination on hands transmits shigella between ward patients.', ar: 'تلوث ضئيل أيدي ينقل شيغيلا بين مرضى جناح مستشفى.' },
    optionRationales: [
      { en: 'Correct — few organisms suffice, so hygiene breaks transmission', ar: 'صحيح — كائنات قليلة تكفي فنظافة تقطع انتقال عدوى' },
      { en: 'infectious dose says nothing about gram stain reaction', ar: 'جرعة معدية لا تقول شيئاً تفاعل صبغة غرام' },
      { en: 'low dose does not imply antibiotic treatment failure', ar: 'جرعة منخفضة لا تعني فشل علاج مضاد حيوي' },
      { en: 'low dose concerns exposure, not patient immune status', ar: 'جرعة منخفضة تخص تعرضاً لا حالة مناعة مريض' },
    ],
  },
  'q-L03-004-11': {
    vignette: { en: 'Conjugate vaccine targets pneumococcal capsule polysaccharide in infants successfully.', ar: 'لقاح مقترن يستهدف عديد سكاريد كبسولة مكورات برضع بنجاح.' },
    optionRationales: [
      { en: 'capsule evades immunity; toxicity is not main issue', ar: 'كبسولة تهرب مناعة؛ سمية ليست قضية رئيسية' },
      { en: 'fever can arise many components, not capsule alone', ar: 'حمى تنشأ مكونات كثيرة لا كبسولة وحدها فقط' },
      { en: 'Correct — anti-capsule antibody restores opsonisation and phagocytosis', ar: 'صحيح — ضد كبسولة يستعيد طهاية وبلعمة بكتيريا فعالة' },
      { en: 'capsules are polysaccharide, which is why conjugation helps', ar: 'كبسولات عديد سكاريد لذا اقتران يساعد مناعياً رضيعاً' },
    ],
  },
  'q-L03-004-12': {
    vignette: { en: 'Healthy nurse carries nasal aureus without any symptoms whatsoever.', ar: 'ممرضة سليمة تحمل عنقودية أنفية دون أي أعراض إطلاقاً.' },
    optionRationales: [
      { en: 'carriage does not prove virulence genes were lost', ar: 'حمل لا يثبت فقدان جينات ضراوة من كائن' },
      { en: 'Correct — site and host defences decide colonisation versus disease', ar: 'صحيح — موقع ودفاعات مضيف يقرران استعماراً مقابل مرض' },
      { en: 'carriers can still develop infection if organism invades', ar: 'حاملون قد يصابون عدوى إذا غزا كائن' },
      { en: 'aureus commonly causes abscesses, bacteraemia and device infections', ar: 'عنقودية تسبب خراجات وتجرثماً وعدوى أجهزة شائعاً' },
    ],
  },
  // quiz-NV-L03-005 — Viruses
  'q-L03-005-01': {
    vignette: { en: 'Parent requests antibiotic for uncomplicated viral common cold illness.', ar: 'والد يطلب مضاداً لنزلة برد فيروسية غير معقدة عادية.' },
    optionRationales: [
      { en: 'resistance language applies bacteria; viruses lack antibiotic targets', ar: 'لغة مقاومة تنطبق بكتيريا؛ فيروسات تفتقر أهداف مضاد' },
      { en: 'viruses are smaller than bacteria, not too large', ar: 'فيروسات أصغر بكتيريا لا كبيرة جداً على دواء' },
      { en: 'Correct — viruses lack bacterial walls, ribosomes and enzymes', ar: 'صحيح — فيروسات تفتقر جدران وريبوسومات وإنزيمات بكتيرية' },
      { en: 'viruses replicate inside host cells within body tissues', ar: 'فيروسات تتكاثر داخل خلايا مضيف بأنسجة جسم مصاب' },
    ],
  },
  'q-L03-005-02': {
    vignette: { en: 'HIV selectively infects cells bearing specific surface receptor molecules.', ar: 'فيروس نقص مناعة يصيب انتقائياً خلايا تحمل مستقبلات سطح محددة.' },
    optionRationales: [
      { en: 'size alone does not determine susceptible host cell', ar: 'حجم وحده لا يحدد خلية مضيف قابلة عدوى' },
      { en: 'genome acts after entry; attachment decides cell first', ar: 'جينوم يعمل بعد دخول؛ التصاق يقرر خلية أولاً' },
      { en: 'envelope alone insufficient without specific attachment protein binding', ar: 'غلاف وحده غير كاف دون ارتباط بروتين التصاق محدد' },
      { en: 'Correct — attachment proteins must match host cell receptor', ar: 'صحيح — بروتينات التصاق يجب تطابق مستقبل خلية مضيف' },
    ],
  },
  'q-L03-005-03': {
    vignette: { en: 'Soap washing rapidly inactivates influenza on contaminated hands effectively.', ar: 'غسل صابون يعطل إنفلونزا بسرعة أيدي ملوثة بفعالية كبيرة.' },
    optionRationales: [
      { en: 'Correct — lipid envelope dissolves in soap and alcohol', ar: 'صحيح — غلاف دهني يذوب صابون وكحول مطهر' },
      { en: 'non-enveloped norovirus resists alcohol and needs chlorine cleaning', ar: 'نوروفيروس غير مغلف يقاوم كحولاً يحتاج تنظيف كلور' },
      { en: 'enveloped and non-enveloped viruses differ greatly in fragility', ar: 'فيروسات مغلفة وغير مغلفة تختلف كثيراً بهشاشة بيئية' },
      { en: 'envelope presence matters, not DNA versus RNA type', ar: 'وجود غلاف يهم لا نوع DNA مقابل RNA' },
    ],
  },
  'q-L03-005-04': {
    vignette: { en: 'Cold sores recur years after first herpes infection episode.', ar: 'قروح برد تتكرر سنوات بعد أول نوبة عدوى هربس.' },
    optionRationales: [
      { en: 'red cells lack nucleus and do not harbour latency', ar: 'كريات حمراء تفتقر نواة لا تأوي كمون فيروس' },
      { en: 'Correct — herpes retreats to sensory nerve ganglia latently', ar: 'صحيح — هربس يتراجع عقد عصبية حسية كامناً هناك' },
      { en: 'skin lesions recur because virus travels from ganglia', ar: 'آفات جلد تتكرر لأن فيروساً يسافر عقد' },
      { en: 'bone marrow is not classic herpes latency site', ar: 'نخاع عظم ليس موقع كمون هربس كلاسيكي معروف' },
    ],
  },
  'q-L03-005-05': {
    vignette: { en: 'Influenza patient presents early, within first two days symptoms.', ar: 'مريض إنفلونزا يأتي مبكراً خلال أول يومي أعراض مرض.' },
    optionRationales: [
      { en: 'drug shelf expiry is unrelated to symptom timing', ar: 'انتهاء صلاحية دواء لا يرتبط توقيت أعراض مريض' },
      { en: 'Correct — early replication peak means blocking gives greatest benefit', ar: 'صحيح — ذروة تكاثر مبكرة تعني حجباً يعطي فائدة قصوى' },
      { en: 'virus shedding continues beyond two days in influenza', ar: 'طرح فيروس يستمر بعد يومين بعدوى إنفلونزا عادة' },
      { en: 'late use benefit falls; immediate resistance not main', ar: 'فائدة متأخرة تنخفض؛ مقاومة فورية ليست رئيسية' },
    ],
  },
  'q-L03-005-06': {
    vignette: { en: 'Vaccination programme aims preventing cervical cancer years later effectively.', ar: 'برنامج تلقيح يهدف منع سرطان عنق رحم سنوات لاحقاً.' },
    optionRationales: [
      { en: 'influenza causes respiratory illness, not cervical cancer development', ar: 'إنفلونزا تسبب مرض تنفس لا تطور سرطان عنق' },
      { en: 'Correct — certain papillomavirus types disrupt cell-cycle control causing cancer', ar: 'صحيح — أنواع ورم حليمي معينة تعطل تحكم دورة خلية' },
      { en: 'rotavirus causes infant diarrhoea, not cervical malignancy disease', ar: 'روتا يسبب إسهال رضع لا خباثة عنق رحم' },
      { en: 'varicella causes chickenpox and shingles, not cervical cancer', ar: 'حماق يسبب جدري ماء وحزاماً لا سرطان عنق' },
    ],
  },
  'q-L03-005-07': {
    vignette: { en: 'Influenza fever peaks day two without focal chest signs.', ar: 'حمى إنفلونزا تبلغ ذروة يوم ثان دون علامات صدر بؤرية.' },
    optionRationales: [
      { en: 'fever alone does not prove antiviral treatment failure', ar: 'حمى وحدها لا تثبت فشل علاج مضاد فيروس' },
      { en: 'bacterial superinfection considered later or with focal signs', ar: 'عدوى بكتيرية ثانوية تعتبر لاحقاً أو علامات بؤرية' },
      { en: 'no evidence here of resistance to all drugs', ar: 'لا دليل هنا مقاومة كل أدوية مضادة فيروس' },
      { en: 'Correct — immune cytokine response height drives peak symptoms', ar: 'صحيح — ذروة استجابة سيتوكين مناعية تقود أعراض قصوى' },
    ],
  },
  'q-L03-005-08': {
    vignette: { en: 'HIV patient considers stopping combination therapy during holiday travel.', ar: 'مريض نقص مناعة يفكر إيقاف علاج مركب أثناء سفر عطلة.' },
    optionRationales: [
      { en: 'Correct — replication resumes and resistant mutants get selected', ar: 'صحيح — تكاثر يستأنف وطفرات مقاومة تنتقى بسرعة خطيرة' },
      { en: 'drugs remain potent; virus resistance is real danger', ar: 'أدوية تبقى فعالة؛ مقاومة فيروس خطر حقيقي رئيسي' },
      { en: 'HIV remains virus; it cannot become a bacterium', ar: 'فيروس يبقى فيروساً؛ لا يصبح بكتيريا أبداً إطلاقاً' },
      { en: 'allergy is not immediate consequence of interruption generally', ar: 'حساسية ليست نتيجة فورية إيقاف علاج عموماً هنا' },
    ],
  },
  'q-L03-005-09': {
    vignette: { en: 'Respiratory swab needs viral identification within hours for isolation.', ar: 'مسحة تنفس تحتاج تعريف فيروس خلال ساعات لأجل عزل.' },
    optionRationales: [
      { en: 'IgG serology shows past exposure, not rapid identification', ar: 'مصل IgG يظهر تعرضاً سابقاً لا تعريفاً سريعاً' },
      { en: 'viral culture is slow and rarely routine now', ar: 'زرع فيروس بطيء ونادراً روتيني الآن بمختبرات حديثة' },
      { en: 'Correct — PCR amplifies viral genetic material directly and rapidly', ar: 'صحيح — PCR يضخم مادة وراثية فيروسية مباشرة بسرعة' },
      { en: 'gram stain cannot visualise viruses in clinical specimens', ar: 'صبغة غرام لا ترى فيروسات بعينات سريرية أبداً' },
    ],
  },
  'q-L03-005-10': {
    vignette: { en: 'Norovirus vomiting outbreak spreads despite alcohol gel use alone.', ar: 'تفشي قيء نوروفيروس ينتشر رغم استعمال جل كحول وحده.' },
    optionRationales: [
      { en: 'dry dusting spreads virus and does not disinfect surfaces', ar: 'نفض جاف ينشر فيروساً لا يطهر أسطحاً ملوثة' },
      { en: 'alcohol gel alone poorly inactivates non-enveloped norovirus particles', ar: 'جل كحول وحده يعطل نوروفيروس غير مغلف ضعيفاً' },
      { en: 'norovirus survives surfaces days, so cleaning essential always', ar: 'نوروفيروس يعيش أسطحاً أياماً فتنظيف أساسي دائماً هنا' },
      { en: 'Correct — soap washing plus chlorine cleaning controls norovirus', ar: 'صحيح — غسل صابون وتنظيف كلور يسيطران نوروفيروس فعالاً' },
    ],
  },
  'q-L03-005-11': {
    vignette: { en: 'New influenza strain emerges population has little immunity against.', ar: 'سلالة إنفلونزا جديدة تظهر سكان لديهم مناعة قليلة ضدها.' },
    optionRationales: [
      { en: 'Correct — reassortment creates novel surface antigen combination suddenly', ar: 'صحيح — إعادة ترتيب تخلق تركيبة مستضد سطح جديدة فجأة' },
      { en: 'small seasonal change describes drift, not antigenic shift', ar: 'تغير موسمي صغير يصف انجرافاً لا تحولاً مستضدياً' },
      { en: 'shift concerns segmented influenza genome, an RNA virus', ar: 'تحول يخص جينوم إنفلونزا مجزأ وهو فيروس RNA' },
      { en: 'antibiotic use does not cause influenza antigenic shift', ar: 'استعمال مضاد لا يسبب تحول إنفلونزا مستضدي أبداً' },
    ],
  },
  'q-L03-005-12': {
    vignette: { en: 'Parent insists antibiotic will shorten child viral cold duration.', ar: 'والد يصر مضاداً سيقصر مدة برد طفل فيروسي عادي.' },
    optionRationales: [
      { en: 'dismissing parent misses stewardship education and safety netting', ar: 'تجاهل والد يفوت تثقيف ترشيد وشبكة أمان مهمة' },
      { en: 'giving antibiotic adds harm without treating viral cold', ar: 'إعطاء مضاد يضيف ضرراً دون علاج برد فيروسي' },
      { en: 'Correct — explain viral cause, no benefit, resistance risks', ar: 'صحيح — اشرح سبباً فيروسياً لا فائدة مخاطر مقاومة' },
      { en: 'high fever alone does not make cold bacterial', ar: 'حمى عالية وحدها لا تجعل برداً بكتيرياً أبداً' },
    ],
  },
  // quiz-NV-L03-006 — Fungi
  'q-L03-006-01': {
    vignette: { en: 'Azole antifungal weakens fungal membrane by blocking synthesis pathway.', ar: 'مضاد فطري آزول يضعف غشاء فطر بحجب مسار تصنيع.' },
    optionRationales: [
      { en: 'Correct — ergosterol is fungal membrane sterol targeted by azoles', ar: 'صحيح — إرغوستيرول ستيرول غشاء فطري يستهدفه آزول علاجياً' },
      { en: 'cholesterol is human membrane sterol, explaining relative selectivity', ar: 'كوليسترول ستيرول غشاء إنسان يفسر انتقائية نسبية دواء' },
      { en: 'peptidoglycan is bacterial wall, targeted by beta-lactam antibiotics', ar: 'ببتيدوغليكان جدار بكتيري تستهدفه مضادات بيتا لاكتام عادة' },
      { en: 'lipopolysaccharide belongs gram-negative bacterial outer membrane structure instead', ar: 'عديد سكاريد دهني يخص غشاء بكتيريا سالبة خارجي' },
    ],
  },
  'q-L03-006-02': {
    vignette: { en: 'White oral plaques show budding yeast cells under microscope.', ar: 'لويحات فم بيضاء تظهر خلايا خميرة متبرعمة تحت مجهر.' },
    optionRationales: [
      { en: 'cryptococcus mainly meningitis yeast, not common thrush cause', ar: 'مستخفية خميرة التهاب سحايا أساساً لا قلاع شائع' },
      { en: 'aspergillus is mould with hyphae, not budding thrush', ar: 'رشاشية عفن خيوط لا قلاع متبرعم فموي شائع' },
      { en: 'trichophyton dermatophyte infects skin, hair and nails mainly', ar: 'شعروية فطر جلدي يصيب جلد شعر أظافر أساساً' },
      { en: 'Correct — candida albicans buds and commonly causes thrush', ar: 'صحيح — مبيضة بيضاء تتبرعم تسبب قلاعاً شائعاً عادة' },
    ],
  },
  'q-L03-006-03': {
    vignette: { en: 'Asthma inhaler user develops white tongue plaques after steroids.', ar: 'مستعمل بخاخ ربو يصاب لويحات لسان بيضاء بعد ستيرويد.' },
    optionRationales: [
      { en: 'herpes causes painful vesicles, not removable white plaques', ar: 'هربس يسبب حويصلات مؤلمة لا لويحات بيضاء قابلة إزالة' },
      { en: 'tonsillitis centres tonsils with sore throat and fever', ar: 'التهاب لوزتين يتركز لوزتين ألم حلق حمى' },
      { en: 'Correct — inhaled steroid residue suppresses local oral immunity', ar: 'صحيح — بقايا ستيرويد مستنشق تثبط مناعة فم موضعية' },
      { en: 'cancer plaque persists and needs biopsy, context differs', ar: 'لويحة سرطان تستمر تحتاج خزعة سياق يختلف هنا' },
    ],
  },
  'q-L03-006-04': {
    vignette: { en: 'Athlete foot spreads through shared towels and changing-room floors.', ar: 'قدم رياضي تنتشر مناشف مشتركة وأرضيات غرف تبديل ملابس.' },
    optionRationales: [
      { en: 'dermatophytes live keratin, not only within bloodstream circulation', ar: 'فطريات جلدية تعيش كيراتين لا دماً فقط أبداً' },
      { en: 'mosquitoes do not transmit dermatophyte skin infections between people', ar: 'بعوض لا ينقل عدوى فطر جلدي بين أشخاص' },
      { en: 'Correct — infected keratin scales shed onto towels floors', ar: 'صحيح — قشور كيراتين مصابة تتساقط مناشف أرضيات مشتركة' },
      { en: 'sexual contact is not route for athlete foot', ar: 'اتصال جنسي ليس طريق قدم رياضي فطرية عادة' },
    ],
  },
  'q-L03-006-05': {
    vignette: { en: 'Transplant patient prolonged neutropenia develops fever unresponsive antibiotics.', ar: 'مريض زرع نقص عدلات طويل يصاب حمى لا تستجيب مضادات.' },
    optionRationales: [
      { en: 'healthy sprain patient retains neutrophil defence against moulds', ar: 'مريض التواء سليم يحتفظ دفاع عدلات ضد عفن' },
      { en: 'Correct — prolonged neutropenia removes main defence against aspergillus', ar: 'صحيح — نقص عدلات طويل يزيل دفاعاً رئيسياً ضد رشاشية' },
      { en: 'iron deficiency alone does not create invasive aspergillosis risk', ar: 'نقص حديد وحده لا يخلق خطر رشاشية غازية' },
      { en: 'viral cold child usually retains adequate neutrophil function', ar: 'طفل برد فيروسي يحتفظ وظيفة عدلات كافية عادة' },
    ],
  },
  'q-L03-006-06': {
    vignette: { en: 'Antifungal infusion causes fever, chills and rising creatinine levels.', ar: 'تسريب مضاد فطري يسبب حمى قشعريرة ارتفاع كرياتينين دم.' },
    optionRationales: [
      { en: 'caspofungin generally better tolerated, without classic nephrotoxic pattern', ar: 'كاسبوفونجين محتمل أفضل عموماً دون نمط سمية كلى' },
      { en: 'fluconazole concerns interactions liver, not infusion nephrotoxicity classically', ar: 'فلوكونازول تفاعلات كبد لا سمية تسريب كلى كلاسيكياً' },
      { en: 'Correct — amphotericin affects human membranes causing renal injury', ar: 'صحيح — أمفوتريسين يؤثر أغشية إنسان مسبباً إصابة كلى' },
      { en: 'nystatin topical or oral, not systemic infusion toxicity', ar: 'نيستاتين موضعي فموي لا سمية تسريب جهازي أبداً' },
    ],
  },
  'q-L03-006-07': {
    vignette: { en: 'Intensive care line patient spikes fever after broad antibiotics.', ar: 'مريض عناية خط مركزي ترتفع حرارته بعد مضادات واسعة.' },
    optionRationales: [
      { en: 'virus was not cured by antibacterial antibiotic therapy', ar: 'فيروس لم يشف علاج مضاد بكتيري أصلاً هنا' },
      { en: 'dermatophyte skin fungus does not explain line candidaemia risk', ar: 'فطر جلد لا يفسر خطر مبيضة خط مركزي' },
      { en: 'food parasite unlikely with line and disturbed flora', ar: 'طفيلي طعام غير محتمل خط فلورا مضطربة هنا' },
      { en: 'Correct — candida colonises line after flora disturbance antibiotics', ar: 'صحيح — مبيضة تستعمر خطاً بعد اضطراب فلورا مضادات' },
    ],
  },
  'q-L03-006-08': {
    vignette: { en: 'Diabetic ketoacidosis patient develops rapidly invasive sinus mould infection.', ar: 'مريض حماض كيتوني سكري يصاب عدوى عفن جيوب غازية سريعة.' },
    optionRationales: [
      { en: 'mild hypertension does not predispose mucormycosis invasion specifically', ar: 'ارتفاع ضغط خفيف لا يهيئ غزو عفنية تحديداً' },
      { en: 'Correct — acidosis hyperglycaemia impair neutrophils, free iron feeds mould', ar: 'صحيح — حماض فرط سكر يضعفان عدلات حديد حر يغذي' },
      { en: 'iron deficiency opposite: available iron promotes mucor growth', ar: 'نقص حديد عكس: حديد متاح يعزز نمو عفن' },
      { en: 'seasonal allergy does not cause invasive sinus mucormycosis', ar: 'حساسية موسمية لا تسبب عفنية جيوب غازية خطيرة' },
    ],
  },
  'q-L03-006-09': {
    vignette: { en: 'Neutropenic patient suspected mould infection despite negative blood cultures.', ar: 'مريض نقص عدلات يشتبه عفن رغم مزارع دم سلبية.' },
    optionRationales: [
      { en: 'Correct — moulds rarely detected blood; antigen imaging needed', ar: 'صحيح — عفن نادراً يكشف دماً؛ مستضد تصوير لازمان' },
      { en: 'mould diagnosis is slow difficult, not minutes growth', ar: 'تشخيص عفن بطيء صعب لا نمو دقائق' },
      { en: 'gram stain unreliable for invasive mould identification diagnosis', ar: 'صبغة غرام غير موثوقة تعريف عفن غازي تشخيصياً' },
      { en: 'fever commonly present, often unresponsive antibacterial therapy alone', ar: 'حمى موجودة شائعاً غالباً لا تستجيب مضاد بكتيري' },
    ],
  },
  'q-L03-006-10': {
    vignette: { en: 'Woman recurrent vaginal thrush after repeated antibiotic courses recently.', ar: 'امرأة قلاع مهبلي متكرر بعد دورات مضاد متكررة حديثاً.' },
    optionRationales: [
      { en: 'recurrence possible after flora disruption, reassurance alone wrong', ar: 'تكرار ممكن بعد اضطراب فلورا طمأنة وحدها خطأ' },
      { en: 'daily antibiotics worsen lactobacilli loss and yeast overgrowth', ar: 'مضادات يومية تفاقم فقد عصيات لبنية فرط خميرة' },
      { en: 'antiseptic douching disturbs protective vaginal flora further still', ar: 'غسول مطهر يضطرب فلورا مهبلية واقية أكثر أيضاً' },
      { en: 'Correct — avoid unnecessary antibiotics, dryness, report recurrence symptoms', ar: 'صحيح — تجنب مضادات غير لازمة جفاف أبلغ تكراراً' },
    ],
  },
  'q-L03-006-11': {
    vignette: { en: 'Chemotherapy patient mouth ulcers with very low neutrophil count.', ar: 'مريض كيميائي قرح فم عدد عدلات منخفض جداً خطير.' },
    optionRationales: [
      { en: 'Correct — mucosal breaks plus neutropenia allow oral organisms invasion', ar: 'صحيح — كسور مخاطية نقص عدلات يسمحان غزو كائنات فم' },
      { en: 'mouth care does not prevent chemotherapy hair loss', ar: 'عناية فم لا تمنع تساقط شعر علاج كيميائي' },
      { en: 'mouth care complements, never replaces indicated antifungal treatment', ar: 'عناية فم تكمل لا تستبدل علاج مضاد فطري مستطب' },
      { en: 'cleaning mouth does not raise white cell count', ar: 'تنظيف فم لا يرفع عدد كريات بيضاء دم' },
    ],
  },
  'q-L03-006-12': {
    vignette: { en: 'Advanced HIV severe headache fever suggests fungal meningitis cause.', ar: 'نقص مناعة متقدم صداع شديد حمى يقترح التهاب سحايا فطري.' },
    optionRationales: [
      { en: 'oral thrush alone cannot explain severe meningitic headache', ar: 'قلاع فم وحده لا يفسر صداع سحائي شديد' },
      { en: 'Correct — cryptococcus causes meningitis when cellular immunity very low', ar: 'صحيح — مستخفية تسبب سحايا عندما مناعة خلوية منخفضة جداً' },
      { en: 'tinea pedis foot infection does not cause meningitis', ar: 'سعفة قدم لا تسبب التهاب سحايا فطري أبداً' },
      { en: 'aspergilloma lung ball differs cryptococcal meningitis presentation clinically', ar: 'ورم رشاشي رئوي يختلف عرض سحايا مستخفية سريرياً' },
    ],
  },
  // quiz-NV-L03-007 — Parasites
  'q-L03-007-01': {
    vignette: { en: 'Traveller cyclical fever after mosquito bites in endemic region.', ar: 'مسافر حمى دورية بعد لدغ بعوض منطقة موبوءة ملاريا.' },
    optionRationales: [
      { en: 'toxoplasma tissue parasite, not mosquito-borne malaria cause organism', ar: 'مقوسات طفيلي نسيج لا سبب ملاريا منقول بعوض' },
      { en: 'giardia causes diarrhoea, not cyclical malarial fever pattern', ar: 'جيارديا تسبب إسهالاً لا نمط حمى ملاريا دوري' },
      { en: 'entamoeba causes dysentery liver abscess, not malaria fever', ar: 'متحولة تسبب زحاراً خراج كبد لا حمى ملاريا' },
      { en: 'Correct — plasmodium transmitted anopheles, multiplies liver red cells', ar: 'صحيح — متصورة تنقلها أنوفيلس تتكاثر كبد كريات حمراء' },
    ],
  },
  'q-L03-007-02': {
    vignette: { en: 'Fever spikes with rigors sweating at regular intervals repeatedly.', ar: 'حمى ترتفع رعشة تعرق فواصل منتظمة متكررة لدى مريض.' },
    optionRationales: [
      { en: 'treatment does not create classic synchronised fever cycle pattern', ar: 'علاج لا يخلق نمط دورة حمى متزامنة كلاسيكية' },
      { en: 'mosquito bites timing does not explain cyclical fever', ar: 'توقيت لدغ بعوض لا يفسر حمى دورية منتظمة' },
      { en: 'liver stage precedes blood cycles causing fever spikes', ar: 'طور كبد يسبق دورات دم مسببة ارتفاع حمى' },
      { en: 'Correct — synchronised red-cell rupture releases fever-triggering parasite material', ar: 'صحيح — تمزق كريات متزامن يطلق مادة طفيلية محفزة حمى' },
    ],
  },
  'q-L03-007-03': {
    vignette: { en: 'Farmer walks barefoot contaminated soil develops iron-deficiency anaemia gradually.', ar: 'مزارع يمشي حافياً تربة ملوثة يصاب أنيميا نقص حديد تدريجياً.' },
    optionRationales: [
      { en: 'pinworm spreads faecal-oral eggs, causing perianal itching mainly', ar: 'دودة دبوسية تنتشر بيض برازي فموي حكة شرجية' },
      { en: 'Correct — hookworm larvae penetrate bare skin from soil', ar: 'صحيح — يرقات دودة شصية تخترق جلد حافي تربة' },
      { en: 'giardia acquired contaminated water food, not skin penetration', ar: 'جيارديا تكتسب ماء طعام ملوث لا اختراق جلد' },
      { en: 'trichomonas sexually transmitted, not soil skin penetration route', ar: 'مشعرات تنتقل جنسياً لا طريق اختراق جلد تربة' },
    ],
  },
  'q-L03-007-04': {
    vignette: { en: 'Child wakes nightly intense itching around anus area repeatedly.', ar: 'طفل يستيقظ ليلاً حكة شديدة حول شرج متكررة دائماً.' },
    optionRationales: [
      { en: 'cyclical rigors suggest malaria, not pinworm infection presentation', ar: 'رعشة دورية تقترح ملاريا لا عرض دودة دبوسية' },
      { en: 'bloody diarrhoea liver abscess suggests amoebic disease instead', ar: 'إسهال دموي خراج كبد يقترح مرض أميبي بدلاً' },
      { en: 'Correct — female pinworm lays eggs perianally at night', ar: 'صحيح — أنثى دبوسية تضع بيضاً حول شرج ليلاً' },
      { en: 'painless jaundice suggests biliary obstruction, not pinworm infection', ar: 'يرقان غير مؤلم يقترح انسداد صفراوي لا دبوسية' },
    ],
  },
  'q-L03-007-05': {
    vignette: { en: 'First stool sample negative but parasitic infection still suspected.', ar: 'عينة براز أولى سلبية لكن عدوى طفيلية ما زالت مشتبهة.' },
    optionRationales: [
      { en: 'antibiotics do not improve parasite stool detection reliability', ar: 'مضادات لا تحسن موثوقية كشف طفيلي براز أبداً' },
      { en: 'single sample misses intermittent parasite shedding in stool', ar: 'عينة واحدة تفوت طرح طفيلي متقطع براز مريض' },
      { en: 'Correct — three separate-day samples raise detection intermittent shedding', ar: 'صحيح — ثلاث عينات أيام منفصلة ترفع كشف طرح متقطع' },
      { en: 'blood sample alone cannot exclude intestinal parasite infection', ar: 'عينة دم وحدها لا تستبعد عدوى طفيلي معوي' },
    ],
  },
  'q-L03-007-06': {
    vignette: { en: 'Intestinal roundworm infection needs anthelmintic paralysing worm gut.', ar: 'عدوى دودة مستديرة معوية تحتاج طارد ديدان يشل أمعاء دودة.' },
    optionRationales: [
      { en: 'Correct — albendazole paralyses intestinal roundworms for expulsion', ar: 'صحيح — ألبيندازول يشل ديدان مستديرة معوية لطردها خارجاً' },
      { en: 'metronidazole targets protozoa, not intestinal roundworm treatment primarily', ar: 'ميترونيدازول يستهدف أوليات لا علاج ديدان مستديرة أساساً' },
      { en: 'praziquantel targets flukes tapeworms, not roundworms mainly here', ar: 'برازيكوانتل يستهدف مثقوبات شريطيات لا مستديرات أساساً هنا' },
      { en: 'artemisinin treats malaria, not intestinal roundworm infection disease', ar: 'أرتيميسينين يعالج ملاريا لا عدوى دودة مستديرة معوية' },
    ],
  },
  'q-L03-007-07': {
    vignette: { en: 'Child malaria drowsy passing dark cola-coloured urine now.', ar: 'طفل ملاريا نعسان يمرر بولاً داكناً لون كولا الآن.' },
    optionRationales: [
      { en: 'drowsiness dark urine are danger signs, never mild', ar: 'نعاس بول داكن علامتا خطر لا خفيفة أبداً' },
      { en: 'Correct — severe malaria possible haemolysis cerebral organ involvement', ar: 'صحيح — ملاريا شديدة انحلال محتمل إصابة دماغ أعضاء' },
      { en: 'dehydration alone cannot explain drowsiness dark urine safely', ar: 'جفاف وحده لا يفسر نعاساً بولاً داكناً بأمان' },
      { en: 'paracetamol side effect does not explain this picture', ar: 'أثر باراسيتامول جانبي لا يفسر صورة سريرية هذه' },
    ],
  },
  'q-L03-007-08': {
    vignette: { en: 'Children swim canal where freshwater snails live locally nearby.', ar: 'أطفال يسبحون قناة تعيش قواقع ماء عذب محلياً قريباً.' },
    optionRationales: [
      { en: 'mask does not stop larvae penetrating skin water', ar: 'قناع لا يوقف يرقات تخترق جلد ماء ملوث' },
      { en: 'boiling drinking water alone misses skin contact route', ar: 'غلي ماء شرب وحده يفوت طريق تماس جلد' },
      { en: 'Correct — avoid freshwater contact where snail hosts live', ar: 'صحيح — تجنب تماس ماء عذب حيث قواقع مضيفة' },
      { en: 'cat litter relates toxoplasma, not schistosome freshwater transmission', ar: 'رمل قطط يخص مقوسات لا انتقال بلهارسيا عذب' },
    ],
  },
  'q-L03-007-09': {
    vignette: { en: 'Village deworming offered everyone including apparently healthy children regularly.', ar: 'تطهير قرية ديدان يعرض الجميع أطفال أصحاء ظاهرياً بانتظام.' },
    optionRationales: [
      { en: 'treatment safety not limited only infected people population', ar: 'سلامة علاج لا تقتصر مصابين فقط سكان قرية' },
      { en: 'Correct — light silent infections transmit cause anaemia stunting', ar: 'صحيح — عدوى خفيفة صامتة تنقل تسبب أنيميا تقزماً' },
      { en: 'population treatment benefit outweighs treating uninfected individuals generally', ar: 'فائدة علاج سكان تفوق علاج غير مصابين عموماً' },
      { en: 'symptoms often absent despite infection egg shedding continuing', ar: 'أعراض غائبة غالباً رغم عدوى طرح بيض مستمر' },
    ],
  },
  'q-L03-007-10': {
    vignette: { en: 'Fever ten days after leaving malaria-endemic travel area.', ar: 'حمى عشرة أيام بعد مغادرة منطقة سفر موبوءة ملاريا.' },
    optionRationales: [
      { en: 'malaria remains treatable; delay increases danger substantially though', ar: 'ملاريا تبقى قابلة علاج؛ تأخير يزيد خطراً كثيراً' },
      { en: 'falciparum malaria acute potentially fatal, not only chronic', ar: 'ملاريا منجلية حادة قاتلة محتملاً لا مزمنة فقط' },
      { en: 'dengue possible but malaria must excluded urgently first', ar: 'ضنك ممكن لكن ملاريا تستبعد عاجلاً أولاً دائماً' },
      { en: 'Correct — falciparum can progress severe disease within hours', ar: 'صحيح — منجلية تتقدم مرض شديد خلال ساعات قليلة' },
    ],
  },
  'q-L03-007-11': {
    vignette: { en: 'Genital flagellate infection requires treating both sexual partners together.', ar: 'عدوى سوطية تناسلية تتطلب علاج شريكين جنسيين معاً دائماً.' },
    optionRationales: [
      { en: 'Correct — trichomonas vaginalis sexually transmitted genital flagellate parasite', ar: 'صحيح — مشعرة مهبلية سوطية تناسلية تنتقل جنسياً شريكاً' },
      { en: 'giardia intestinal flagellate acquired faecal-oral water route', ar: 'جيارديا سوطية معوية تكتسب طريق برازي فموي ماء' },
      { en: 'ascaris roundworm faecal-oral, not sexually transmitted flagellate', ar: 'أسكاريس مستديرة برازية فموية لا سوطية جنسية انتقال' },
      { en: 'plasmodium mosquito-borne blood parasite, not genital flagellate organism', ar: 'متصورة طفيلي دم بعوض لا كائن سوطي تناسلي' },
    ],
  },
  'q-L03-007-12': {
    vignette: { en: 'Child parasitic diarrhoea sunken eyes reduced urine output.', ar: 'طفل إسهال طفيلي عيون غائرة نتاج بول منخفض واضح.' },
    optionRationales: [
      { en: 'Correct — assess hydration, oral rehydration solution plus zinc', ar: 'صحيح — قيم إماهة محلول إماهة فموي زنك معاً' },
      { en: 'withholding fluids worsens dehydration, main killer diarrhoea children', ar: 'حجب سوائل يفاقم جفافاً قاتل رئيسي إسهال أطفال' },
      { en: 'antidiarrhoeals avoided children, may retain toxins worsen illness', ar: 'مضادات إسهال تتجنب أطفالاً قد تحتجز سموم تفاقم' },
      { en: 'specimen and rehydration precede antibiotics; cause may parasitic', ar: 'عينة إماهة تسبقان مضادات؛ سبب قد طفيلي أصلاً' },
    ],
  },
  // quiz-NV-L03-008 — Normal Flora and the Human Microbiome
  'q-L03-008-01': {
    vignette: { en: 'Gut segment contains largest diverse obligate anaerobe microbial population.', ar: 'جزء أمعاء يحتوي أكبر مجتمع ميكروبي لاهوائي إجباري متنوع.' },
    optionRationales: [
      { en: 'stomach acid keeps microbial population very low there', ar: 'حمض معدة يبقي مجتمعاً ميكروبياً منخفضاً جداً هناك' },
      { en: 'Correct — colon holds densest most diverse microbial community', ar: 'صحيح — قولون يحمل أكثف مجتمع ميكروبي متنوع جسم' },
      { en: 'skin community distinct but far less dense colon', ar: 'مجتمع جلد مميز أقل كثافة قولون بكثير جداً' },
      { en: 'mouth community smaller than colonic anaerobic population overall', ar: 'مجتمع فم أصغر سكان قولون لاهوائيين إجمالاً بكثير' },
    ],
  },
  'q-L03-008-02': {
    vignette: { en: 'Resident gut flora prevent incoming pathogen establishing colonisation successfully.', ar: 'فلورا أمعاء مقيمة تمنع ممرض قادم إقامة استعمار بنجاح.' },
    optionRationales: [
      { en: 'antibiotics remove residents, weakening colonisation resistance protection greatly', ar: 'مضادات تزيل مقيمين تضعف مقاومة استعمار حماية كثيراً' },
      { en: 'immune system does not kill all gut bacteria', ar: 'مناعة لا تقتل كل بكتيريا أمعاء مقيمة طبيعية' },
      { en: 'Correct — residents occupy receptors nutrients, excluding incoming pathogens', ar: 'صحيح — مقيمون يشغلون مستقبلات مغذيات مستبعدين ممرضين قادمين' },
      { en: 'gut lining barrier alone is not colonisation resistance', ar: 'حاجز بطانة أمعاء وحده ليس مقاومة استعمار ميكروبي' },
    ],
  },
  'q-L03-008-03': {
    vignette: { en: 'Gut bacteria contribute nutrient important blood clotting factor synthesis.', ar: 'بكتيريا أمعاء تساهم مغذياً مهماً تصنيع عوامل تجلط دم.' },
    optionRationales: [
      { en: 'vitamin D from skin diet, not gut synthesis', ar: 'فيتامين D جلد غذاء لا تصنيع أمعاء بكتيري' },
      { en: 'vitamin C must dietary, bacteria do not supply', ar: 'فيتامين C غذائي بكتيريا لا تزوده جسم إنسان' },
      { en: 'Correct — gut bacteria synthesize vitamin K some B vitamins', ar: 'صحيح — بكتيريا أمعاء تصنع فيتامين K بعض B' },
      { en: 'vitamin A dietary precursors, not gut bacterial synthesis', ar: 'فيتامين A سلائف غذائية لا تصنيع بكتيري معوي' },
    ],
  },
  'q-L03-008-04': {
    vignette: { en: 'Broad antibiotic followed toxin-mediated colonic inflammation severe diarrhoea.', ar: 'مضاد واسع يتبعه التهاب قولون سمي إسهال شديد مائي.' },
    optionRationales: [
      { en: 'urine output change does not illustrate gut dysbiosis', ar: 'تغير نتاج بول لا يوضح اختلال فلورا أمعاء' },
      { en: 'allergic rash immune drug reaction, not microbiome disruption', ar: 'طفح حساسية تفاعل دواء مناعي لا اضطراب ميكروبيوم' },
      { en: 'blood pressure rise unrelated resident flora destruction consequence', ar: 'ارتفاع ضغط لا يرتبط تدمير فلورا مقيمة نتيجة' },
      { en: 'Correct — difficile colitis after residents removed broad antibiotics', ar: 'صحيح — التهاب صعبة بعد إزالة مقيمين مضادات واسعة' },
    ],
  },
  'q-L03-008-05': {
    vignette: { en: 'Watery diarrhoea five days after starting broad antibiotic therapy.', ar: 'إسهال مائي خمسة أيام بعد بدء علاج مضاد واسع.' },
    optionRationales: [
      { en: 'loperamide may retain toxin worsen difficile colitis course', ar: 'لوبيراميد قد يحتجز سماً يفاقم التهاب صعبة مساراً' },
      { en: 'Correct — contact precautions isolate, stool test difficile promptly', ar: 'صحيح — احتياطات تماس عزل فحص براز صعبة فوراً' },
      { en: 'continuing without review perpetuates flora disruption possible difficile', ar: 'استمرار دون مراجعة يديم اضطراب فلورا صعبة محتملة' },
      { en: 'fluid restriction worsens dehydration from diarrhoeal losses significantly', ar: 'تقييد سوائل يفاقم جفافاً خسائر إسهال كثيراً خطيراً' },
    ],
  },
  'q-L03-008-06': {
    vignette: { en: 'Vaginal lactobacilli maintain acidic protective environment against yeast overgrowth.', ar: 'عصيات لبنية مهبلية تحافظ بيئة حمضية واقية ضد فرط خميرة.' },
    optionRationales: [
      { en: 'Correct — lactic acid keeps vagina hostile pathogens yeast', ar: 'صحيح — حمض لبني يبقي مهبلاً معادياً ممرضين خميرة' },
      { en: 'vitamin K synthesis gut bacteria role, not vaginal', ar: 'تصنيع فيتامين K دور بكتيريا أمعاء لا مهبل' },
      { en: 'fibre digestion colon bacteria, not vaginal lactobacilli function', ar: 'هضم ألياف بكتيريا قولون لا وظيفة عصيات مهبل' },
      { en: 'ovulation hormonal, unaffected vaginal lactobacilli protective acid', ar: 'إباضة هرمونية لا تتأثر حمض عصيات مهبل واقي' },
    ],
  },
  'q-L03-008-07': {
    vignette: { en: 'Hospital antibiotic choice aims minimise collateral microbiome damage patient.', ar: 'اختيار مضاد مستشفى يهدف تقليل ضرر جانبي ميكروبيوم مريض.' },
    optionRationales: [
      { en: 'Correct — narrowest effective antibiotic shortest effective course duration', ar: 'صحيح — أضيق مضاد فعال أقصر دورة فعالة مدة' },
      { en: 'prophylaxis everyone destroys flora selects resistance unnecessarily broadly', ar: 'وقاية الجميع تدمر فلورا تنتقي مقاومة غير لازم' },
      { en: 'daily antiseptic washes disturb skin flora barrier integrity', ar: 'غسل مطهر يومي يضطرب فلورا جلد سلامة حاجز' },
      { en: 'routine acid suppression alters gut microbiome infection risk', ar: 'كبت حمض روتيني يغير ميكروبيوم أمعاء خطر عدوى' },
    ],
  },
  'q-L03-008-08': {
    vignette: { en: 'Wound swab heavy mixed normal flora, wound looks clean.', ar: 'مسحة جرح نمو غزير فلورا طبيعية مختلطة جرح نظيف.' },
    optionRationales: [
      { en: 'Correct — mixed flora suggests contamination colonisation, not necessarily infection', ar: 'صحيح — فلورا مختلطة تقترح تلوثاً استعماراً لا عدوى بالضرورة' },
      { en: 'broad antibiotics unjustified without clinical infection signs present', ar: 'مضادات واسعة غير مبررة دون علامات عدوى سريرية' },
      { en: 'mixed flora common specimen result, not laboratory error', ar: 'فلورا مختلطة نتيجة عينة شائعة لا خطأ مخبر' },
      { en: 'surgical exploration needs clinical signs, not swab alone', ar: 'استكشاف جراحي يحتاج علامات سريرية لا مسحة وحدها' },
    ],
  },
  'q-L03-008-09': {
    vignette: { en: 'Severely neutropenic chemotherapy patient asks probiotic supplement safety advice.', ar: 'مريض كيميائي نقص عدلات شديد يسأل سلامة مكمل بروبيوتيك.' },
    optionRationales: [
      { en: 'iron deficiency alone does not make probiotics dangerous', ar: 'نقص حديد وحده لا يجعل بروبيوتيك خطيراً عادة' },
      { en: 'healthy adult risk far lower severe neutropenia patient', ar: 'بالغ سليم خطر أقل بكثير نقص عدلات شديد' },
      { en: 'mild constipation does not create bloodstream invasion risk', ar: 'إمساك خفيف لا يخلق خطر غزو مجرى دم' },
      { en: 'Correct — live probiotic organisms may cause bacteraemia fungaemia neutropenia', ar: 'صحيح — كائنات بروبيوتيك حية قد تسبب تجرثماً فطر دم' },
    ],
  },
  'q-L03-008-10': {
    vignette: { en: 'Caesarean newborn first colonised skin environmental organisms instead vagina.', ar: 'مولود قيصرية يستعمر أولاً كائنات جلد بيئة بدل مهبل.' },
    optionRationales: [
      { en: 'birth mode demonstrably changes early infant microbial colonisation', ar: 'طريقة ولادة تغير استعمار رضيع ميكروبي مبكر بوضوح' },
      { en: 'Correct — skin environmental exposure reduces early microbial diversity', ar: 'صحيح — تعرض جلد بيئة يقلل تنوعاً ميكروبياً مبكراً رضيع' },
      { en: 'infant colonised quickly; never sterile for life afterwards', ar: 'رضيع يستعمر بسرعة؛ ليس معقماً حياة كلها بعد' },
      { en: 'caesarean reduces, not permanently increases, early lactobacilli exposure', ar: 'قيصرية تقلل لا تزيد دائماً تعرض عصيات لبنية مبكر' },
    ],
  },
  'q-L03-008-11': {
    vignette: { en: 'Repeated harsh antiseptic skin washing cracks hands nursing staff.', ar: 'غسل جلد مطهر قاس متكرر يشقق أيدي طاقم تمريض.' },
    optionRationales: [
      { en: 'dehydration systemic issue, not local antiseptic skin damage', ar: 'جفاف قضية جهازية لا ضرر جلد مطهر موضعي' },
      { en: 'skin itself not resistant; bacteria may selected', ar: 'جلد نفسه ليس مقاوماً؛ بكتيريا قد تنتقى مقاومة' },
      { en: 'Correct — antisepsis damages barrier removes protective resident flora', ar: 'صحيح — تطهير يضر حاجزاً يزيل فلورا مقيمة واقية' },
      { en: 'harsh repeated antisepsis clearly dries cracks skin barrier', ar: 'تطهير قاس متكرر يجفف يشقق حاجز جلد بوضوح' },
    ],
  },
  'q-L03-008-12': {
    vignette: { en: 'Patient mild cold believes antibiotic protects gut bacteria health.', ar: 'مريض برد خفيف يعتقد مضاداً يحمي صحة بكتيريا أمعاء.' },
    optionRationales: [
      { en: 'fever does not convert viral cold antibiotic indication', ar: 'حمى لا تحول برداً فيروسياً استطباب مضاد حيوي' },
      { en: 'antibiotic harms gut flora, never protects it', ar: 'مضاد يضر فلورا أمعاء لا يحميها أبداً إطلاقاً' },
      { en: 'probiotic does not justify unnecessary antibiotic viral illness', ar: 'بروبيوتيك لا يبرر مضاداً غير لازم مرض فيروسي' },
      { en: 'Correct — antibiotics harm gut bacteria, cannot treat virus', ar: 'صحيح — مضادات تضر بكتيريا أمعاء لا تعالج فيروساً' },
    ],
  },
};
