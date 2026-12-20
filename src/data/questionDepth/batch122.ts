/**
 * Phase 122 question depth, batch 122 — quiz-NV-L03-021 (Disinfection, Sterilisation and Decontamination of Equipment), quiz-NV-L03-022 (Healthcare-Associated Infections), quiz-NV-L03-023 (Antimicrobial Resistance and Stewardship in Nursing), quiz-NV-L03-024 (Isolation, Cohorting and Managing Infectious Patients), quiz-NV-L03-025 (Innate Immunity), quiz-NV-L03-026 (Inflammation).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH122_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L03-021 — Disinfection, Sterilisation and Decontamination of Equipment
  'q-L03-021-01': {
    vignette: { en: 'Soiled instrument organic matter shields organisms disinfectant chemical contact surface.', ar: 'أداة متسخة مادة عضوية تحمي كائنات تماس كيميائي مطهر سطح.' },
    optionRationales: [
      { en: 'alcohol soaking soil remains disinfectant cannot reach organisms', ar: 'نقع كحول اتساخ يبقى مطهر لا يصل كائنات' },
      { en: 'autoclave drying sterilisation stage cleaning still required first', ar: 'تجفيف تعقيم مرحلة تعقيم تنظيف لازم أولاً رغم' },
      { en: 'sterile wrapping after processing soil removal cleaning prerequisite', ar: 'تغليف معقم بعد معالجة إزالة اتساخ تنظيف شرط' },
      { en: 'Correct — cleaning removes visible soil before disinfection works', ar: 'صحيح — تنظيف يزيل اتساخاً ظاهراً قبل عمل تطهير' },
    ],
  },
  'q-L03-021-02': {
    vignette: { en: 'Surgical instrument enters sterile tissue operation critical item classification.', ar: 'أداة جراحية تدخل نسيجاً معقماً عملية تصنيف عنصر حرج.' },
    optionRationales: [
      { en: 'bedside table intact skin environment low-level disinfection cleaning', ar: 'طاولة سرير جلد سليم بيئة تطهير منخفض تنظيف' },
      { en: 'blood pressure cuff intact skin noncritical item disinfection', ar: 'كم ضغط دم جلد سليم عنصر غير حرج تطهير' },
      { en: 'Correct — surgical instrument sterile tissue requires sterilisation processing', ar: 'صحيح — أداة جراحية نسيج معقم تتطلب معالجة تعقيم' },
      { en: 'stethoscope diaphragm intact skin disinfection between patients sufficient', ar: 'غشاء سماعة جلد سليم تطهير بين مرضى كاف' },
    ],
  },
  'q-L03-021-03': {
    vignette: { en: 'Diluted chlorine bottle old light warmth available chlorine decayed.', ar: 'قارورة كلور مخفف قديمة ضوء دفء كلور متاح اضمحل.' },
    optionRationales: [
      { en: 'Correct — active chlorine strength decays time light warmth', ar: 'صحيح — قوة كلور نشط تضمحل وقت ضوء دفء' },
      { en: 'cost preparation fresh safety effectiveness rationale solution replacement', ar: 'تكلفة تحضير طازج مبرر سلامة فعالية استبدال محلول' },
      { en: 'appearance colour unchanged strength loss invisible disinfectant failure', ar: 'مظهر لون ثابت فقد قوة غير مرئي فشل مطهر' },
      { en: 'chlorine disinfectant solution not sterile preparation ward use', ar: 'محلول مطهر كلور ليس تحضيراً معقماً استعمال جناح' },
    ],
  },
  'q-L03-021-04': {
    vignette: { en: 'Sterilisation indicator resistant spores prove actual microbial kill cycle.', ar: 'مؤشر تعقيم أبواغ مقاومة يثبت قتلاً ميكروبياً فعلياً دورة.' },
    optionRationales: [
      { en: 'colour strip exposure conditions not actual spore kill', ar: 'شريط لون تعرض ظروف لا قتل أبواغ فعلي' },
      { en: 'Correct — biological indicator resistant spores demonstrates actual kill', ar: 'صحيح — مؤشر بيولوجي أبواغ مقاومة يظهر قتلاً فعلياً' },
      { en: 'temperature printout physical conditions not organism kill proof', ar: 'مطبوع حرارة ظروف فيزيائية لا إثبات قتل كائن' },
      { en: 'expiry date storage limit not cycle kill evidence', ar: 'تاريخ انتهاء حد تخزين لا دليل قتل دورة' },
    ],
  },
  'q-L03-021-05': {
    vignette: { en: 'Heat-sensitive endoscope lens assembly steam autoclave damage risk equipment.', ar: 'تجميع عدسة منظار حساس حرارة خطر ضرر تعقيم بخار معدات.' },
    optionRationales: [
      { en: 'stainless steel withstands moist heat steam sterilisation cycles', ar: 'فولاذ مقاوم يتحمل حرارة رطبة دورات تعقيم بخار' },
      { en: 'Correct — heat-sensitive lens damaged steam alternative low-temperature sterilisation', ar: 'صحيح — عدسة حساسة حرارة تتضرر بخار بديل تعقيم منخفض' },
      { en: 'cotton drapes steam sterilisable textile pack processing standard', ar: 'أغطية قطن قابلة تعقيم بخار معالجة حزمة نسيج معيار' },
      { en: 'glass syringes heat resistant steam sterilisation suitable material', ar: 'محاقن زجاج مقاومة حرارة تعقيم بخار مادة مناسبة' },
    ],
  },
  'q-L03-021-06': {
    vignette: { en: 'Used reusable instrument blood tissue drying closed transport decontamination.', ar: 'أداة قابلة إعادة مستعملة دم نسيج جفاف نقل مغلق إزالة تلوث.' },
    optionRationales: [
      { en: 'rinsing drawer return contamination staff next patient risk', ar: 'شطف عودة درج تلوث طاقم خطر مريض تال' },
      { en: 'dried blood tissue hard remove protects organisms cleaning', ar: 'دم نسيج جاف صعب إزالة يحمي كائنات تنظيف' },
      { en: 'Correct — keep moist closed container send decontamination promptly', ar: 'صحيح — ابق رطباً وعاء مغلق أرسل إزالة تلوث فوراً' },
      { en: 'paper towel trolley exposed contamination drying instrument surface', ar: 'منشفة ورق عربة تلوث معرض جفاف سطح أداة' },
    ],
  },
  'q-L03-021-07': {
    vignette: { en: 'Sterile pack chemical indicator unchanged colour sealed wrapper intact.', ar: 'حزمة معقمة مؤشر كيميائي لون ثابت غلاف مختوم سليم.' },
    optionRationales: [
      { en: 'sealed pack unexposed process indicator warning ignore risk', ar: 'حزمة مختومة عملية غير معرضة تحذير مؤشر تجاهل خطر' },
      { en: 'Correct — unchanged indicator do not use obtain another', ar: 'صحيح — مؤشر ثابت لا تستعمل احصل حزمة أخرى' },
      { en: 'minor procedure sterile instrument requirement unchanged indicator failure', ar: 'إجراء صغير متطلب أداة معقمة ثابت فشل مؤشر' },
      { en: 'home resterilisation unvalidated pack safety sterility assurance absent', ar: 'إعادة تعقيم منزل غير موثقة سلامة حزمة ضمان تعقيم غائب' },
    ],
  },
  'q-L03-021-08': {
    vignette: { en: 'Sterile packs cupboard dry dust-free away sink splash moisture.', ar: 'حزم معقمة خزانة جافة خالية غبار بعيد رش رطوبة حوض.' },
    optionRationales: [
      { en: 'Correct — closed dry dust-free storage preserves pack sterility', ar: 'صحيح — تخزين مغلق جاف خال غبار يحفظ تعقيم حزمة' },
      { en: 'sink splashes moisture penetrate packaging contaminate sterile contents', ar: 'رش حوض رطوبة تخترق تغليف تلوث محتويات معقمة' },
      { en: 'open window shelf dust moisture sunlight packaging degradation', ar: 'رف نافذة مفتوح غبار رطوبة شمس تدهور تغليف' },
      { en: 'sluice dirty utility contamination sterile storage separation breach', ar: 'مصرف مرفق قذر تلوث كسر فصل تخزين معقم' },
    ],
  },
  'q-L03-021-09': {
    vignette: { en: 'Single-use device fine channels degradation invisible failure reuse ward.', ar: 'جهاز استعمال واحد قنوات دقيقة تدهور فشل غير مرئي إعادة جناح.' },
    optionRationales: [
      { en: 'patient agreement cannot validate safety reuse single-use device', ar: 'موافقة مريض لا توثق سلامة إعادة جهاز استعمال واحد' },
      { en: 'cost cleaning secondary validation organism retention function failure', ar: 'تكلفة تنظيف ثانوية توثيق احتجاز كائن فشل وظيفة' },
      { en: 'melting water not universal reason reprocessing prohibition device', ar: 'ذوبان ماء ليس سبباً عالمياً منع معالجة جهاز' },
      { en: 'Correct — validation excludes reuse degradation failure invisible risk', ar: 'صحيح — توثيق يستبعد إعادة تدهور فشل خطر غير مرئي' },
    ],
  },
  'q-L03-021-10': {
    vignette: { en: 'Disinfectant wiped early contact time shortened busy ward cleaning.', ar: 'مطهر يمسح مبكراً زمن تماس يقصر تنظيف جناح مشغول.' },
    optionRationales: [
      { en: 'clean appearance organisms survive shortened validated contact time', ar: 'مظهر نظيف كائنات تنجو زمن تماس موثق مقصر' },
      { en: 'strong product concentration label contact time still required', ar: 'تركيز منتج قوي زمن تماس ملصق ما زال لازماً' },
      { en: 'Correct — shortened contact unsafe organisms may survive disinfection', ar: 'صحيح — تماس مقصر غير آمن كائنات قد تنجو تطهيراً' },
      { en: 'disinfection not sterilisation spores may survive process level', ar: 'تطهير ليس تعقيماً أبواغ قد تنجو مستوى عملية' },
    ],
  },
  'q-L03-021-11': {
    vignette: { en: 'Endoscope semi-critical mucous membrane high-level disinfection reprocessing requirement.', ar: 'منظار شبه حرج غشاء مخاطي متطلب معالجة تطهير عال مستوى.' },
    optionRationales: [
      { en: 'sterilisation possible some scopes not only required level', ar: 'تعقيم ممكن بعض مناظير ليس مستوى مطلوباً وحيداً' },
      { en: 'low-level disinfection intact skin noncritical items insufficient mucosa', ar: 'تطهير منخفض جلد سليم عناصر غير حرجة غير كاف مخاطية' },
      { en: 'cleaning alone organisms remain mucous membrane infection risk', ar: 'تنظيف وحده كائنات تبقى خطر عدوى غشاء مخاطي' },
      { en: 'Correct — semi-critical endoscope high-level disinfection after cleaning', ar: 'صحيح — منظار شبه حرج تطهير عال بعد تنظيف' },
    ],
  },
  'q-L03-021-12': {
    vignette: { en: 'Clean trolley supplies dirty linen separation cleaning between uses.', ar: 'مستلزمات عربة نظيفة بياضات قذرة فصل تنظيف بين استعمالات.' },
    optionRationales: [
      { en: 'Correct — separate clean dirty clean trolley between uses', ar: 'صحيح — افصل نظيفاً قذراً نظف عربة بين استعمالات' },
      { en: 'dirty linen clean supplies organism transfer equipment contamination', ar: 'بياضات قذرة مستلزمات نظيفة نقل كائن تلوث معدات' },
      { en: 'weekly wiping contamination accumulates patient equipment transfer daily', ar: 'مسح أسبوعي تلوث يتراكم نقل معدات مريض يومياً' },
      { en: 'sluice dirty area clean equipment storage contamination flow', ar: 'منطقة مصرف قذرة تخزين معدات نظيفة تدفق تلوث' },
    ],
  },
  // quiz-NV-L03-022 — Healthcare-Associated Infections
  'q-L03-022-01': {
    vignette: { en: 'Surgical site infection appears days admission not present initially.', ar: 'عدوى موقع جراحي تظهر أيام دخول غير موجودة ابتداء مريض.' },
    optionRationales: [
      { en: 'Correct — post-admission surgical infection healthcare-associated defined window occurrence', ar: 'صحيح — عدوى جراحية بعد دخول مرتبطة رعاية نافذة معرفة' },
      { en: 'pre-admission cold community acquired not healthcare-associated infection classification', ar: 'برد قبل دخول مكتسب مجتمع لا تصنيف عدوى رعاية' },
      { en: 'home infection last month outside healthcare exposure window', ar: 'عدوى منزل شهر ماض خارج نافذة تعرض رعاية' },
      { en: 'childhood history illness not current healthcare-associated infection event', ar: 'مرض تاريخ طفولة ليس حدث عدوى رعاية حالي' },
    ],
  },
  'q-L03-022-02': {
    vignette: { en: 'Indwelling urinary catheter biofilm bypasses urethral defences infection source.', ar: 'قسطرة بولية ساكنة غشاء حيوي يتجاوز دفاعات إحليل مصدر عدوى.' },
    optionRationales: [
      { en: 'Correct — catheter-associated urinary infection commonest device infection type', ar: 'صحيح — عدوى بولية مرتبطة قسطرة أشيع نوع عدوى جهاز' },
      { en: 'nasogastric tube aspiration sinus risks not urinary infection', ar: 'أنبوب أنفي معدي شفط جيوب مخاطر لا عدوى بولية' },
      { en: 'peripheral cannula bloodstream phlebitis infection not urinary source', ar: 'قنية طرفية مجرى دم التهاب وريد عدوى لا مصدر بولي' },
      { en: 'pulse oximeter intact skin probe low infection device', ar: 'مسبار قياس نبض جلد سليم جهاز عدوى منخفض' },
    ],
  },
  'q-L03-022-03': {
    vignette: { en: 'Catheter days accumulate urinary infection risk daily necessity review.', ar: 'أيام قسطرة تتراكم خطر عدوى بولية مراجعة ضرورة يومية.' },
    optionRationales: [
      { en: 'bed making convenience secondary infection risk removal rationale', ar: 'صنع سرير راحة ثانوي مبرر إزالة خطر عدوى' },
      { en: 'Correct — each catheter day increases urinary infection risk', ar: 'صحيح — كل يوم قسطرة يزيد خطر عدوى بولية' },
      { en: 'weighing discomfort minor compared bloodstream urinary infection harm', ar: 'إزعاج وزن ثانوي مقارنة ضرر عدوى بولية دموية' },
      { en: 'maintenance cost secondary patient infection harm prevention benefit', ar: 'تكلفة صيانة ثانوية فائدة وقاية ضرر عدوى مريض' },
    ],
  },
  'q-L03-022-04': {
    vignette: { en: 'Immunosuppressive treatment white cell number function reduced infection susceptibility.', ar: 'علاج كابت مناعة عدد وظيفة كريات بيضاء منخفض قابلية عدوى.' },
    optionRationales: [
      { en: 'light diet preference no direct immune defence impairment', ar: 'تفضيل غذاء خفيف لا إضعاف دفاع مناعة مباشر' },
      { en: 'glasses vision aid no infection susceptibility mechanism patient', ar: 'نظارات مساعدة بصر لا آلية قابلية عدوى مريض' },
      { en: 'handedness no immune barrier function infection risk relevance', ar: 'يد مهيمنة لا وظيفة حاجز مناعة صلة خطر عدوى' },
      { en: 'Correct — immunosuppression directly impairs white-cell infection defence', ar: 'صحيح — كبت مناعة يضعف مباشرة دفاع كريات بيضاء عدوى' },
    ],
  },
  'q-L03-022-05': {
    vignette: { en: 'Central line bundle insertion maintenance hand hygiene barrier antisepsis review.', ar: 'حزمة خط مركزي إدخال صيانة نظافة يد حاجز مطهر مراجعة.' },
    optionRationales: [
      { en: 'routine antibiotic flush resistance not bundle proven component', ar: 'غسل مضاد روتيني مقاومة ليس مكون حزمة مثبتاً' },
      { en: 'shift dressing changes disruption contamination not bundle requirement', ar: 'تغيير ضمادة وردية اضطراب تلوث لا متطلب حزمة' },
      { en: 'Correct — hygiene barrier antisepsis daily need review bundle', ar: 'صحيح — نظافة حاجز مطهر مراجعة حاجة يومية حزمة' },
      { en: 'routine line replacement insertion risks not recommended bundle', ar: 'استبدال خط روتيني مخاطر إدخال لا يوصى حزمة' },
    ],
  },
  'q-L03-022-06': {
    vignette: { en: 'Two bay patients same resistant organism week suspected outbreak.', ar: 'مريضا عنبر كائن مقاوم نفسه أسبوع تفش مشتبه عدوى.' },
    optionRationales: [
      { en: 'coincidence assumption delays common source outbreak investigation control', ar: 'افتراض صدفة يؤخر تحقيق سيطرة تفش مصدر مشترك' },
      { en: 'third case waiting more patients exposed transmission continuing', ar: 'انتظار حالة ثالثة مرضى أكثر معرضون انتقال مستمر' },
      { en: 'Correct — report infection prevention suspected outbreak linked cases', ar: 'صحيح — أبلغ وقاية عدوى تفش مشتبه حالات مرتبطة' },
      { en: 'immediate discharge spreads organism loses investigation source control', ar: 'خروج فوري ينشر كائناً يفقد تحقيق سيطرة مصدر' },
    ],
  },
  'q-L03-022-07': {
    vignette: { en: 'Shared commode thermometer cleaning between patients equipment transmission interruption.', ar: 'تنظيف مرحاض متنقل مقياس حرارة مشترك بين مرضى قطع انتقال معدات.' },
    optionRationales: [
      { en: 'patient locker storage shared item contamination remains transfer', ar: 'تخزين خزانة مريض عنصر مشترك تلوث يبقى نقل' },
      { en: 'Correct — clean shared equipment between patients dedicate items', ar: 'صحيح — نظف معدات مشتركة بين مرضى خصص عناصر' },
      { en: 'end-shift wiping intervening patients equipment organism transfer occurs', ar: 'مسح نهاية وردية مرضى بينيين نقل كائن معدات يحدث' },
      { en: 'same bay sharing still cross-patient equipment transmission route', ar: 'مشاركة عنبر نفسه ما زالت طريق انتقال معدات مرضى' },
    ],
  },
  'q-L03-022-08': {
    vignette: { en: 'Ventilator pneumonia head elevation oral care sedation hold nursing.', ar: 'التهاب رئة منفس رفع رأس عناية فم إيقاف تهدئة تمريض.' },
    optionRationales: [
      { en: 'extubation team decision readiness assessment nursing contribution shared', ar: 'قرار نزع أنبوب فريق تقييم جاهزية مساهمة تمريض مشتركة' },
      { en: 'ventilator model procurement not nursing pneumonia prevention bundle', ar: 'نموذج منفس شراء لا حزمة وقاية التهاب تمريض' },
      { en: 'antibiotic prescribing medical stewardship not nurse-led VAP bundle', ar: 'وصف مضاد ترشيد طبي لا حزمة التهاب بقيادة تمريض' },
      { en: 'Correct — elevation oral care sedation holds nurse-led prevention', ar: 'صحيح — رفع عناية فم إيقاف تهدئة وقاية بقيادة تمريض' },
    ],
  },
  'q-L03-022-09': {
    vignette: { en: 'Needlestick injury immediate reporting exposure protocol baseline testing prophylaxis timing.', ar: 'إصابة وخز إبرة إبلاغ فوري بروتوكول تعرض فحص أساسي توقيت وقاية.' },
    optionRationales: [
      { en: 'waiting illness prophylaxis window source assessment lost delay', ar: 'انتظار مرض نافذة وقاية تقييم مصدر يفقد تأخير' },
      { en: 'Correct — report immediately follow exposure protocol time-sensitive assessment', ar: 'صحيح — أبلغ فوراً اتبع بروتوكول تعرض تقييم حساس وقت' },
      { en: 'bleach wound harmful inadequate exposure protocol medical assessment', ar: 'مبيض جرح ضار بروتوكول تعرض غير كاف تقييم طبي' },
      { en: 'paperwork avoidance health legal protection reporting duty neglected', ar: 'تجنب أوراق حماية صحة قانون واجب إبلاغ مهمل' },
    ],
  },
  'q-L03-022-10': {
    vignette: { en: 'Infection surveillance reporting rates prevention open culture unit learning.', ar: 'مراقبة عدوى إبلاغ معدلات وقاية ثقافة مفتوحة تعلم وحدة.' },
    optionRationales: [
      { en: 'nurses report surveillance concerns team infection prevention responsibility', ar: 'ممرضات يبلغن قلق مراقبة مسؤولية فريق وقاية عدوى' },
      { en: 'reporting surveillance learning not automatic individual mistake admission', ar: 'إبلاغ تعلم مراقبة لا اعتراف خطأ فردي تلقائي' },
      { en: 'Correct — surveillance reporting prevention not poor-practice admission statement', ar: 'صحيح — إبلاغ مراقبة وقاية لا عبارة اعتراف ممارسة ضعيفة' },
      { en: 'recovery outcome reporting rates source prevention still required', ar: 'نتيجة شفاء إبلاغ معدلات مصدر وقاية ما زال لازماً' },
    ],
  },
  'q-L03-022-11': {
    vignette: { en: 'Surgical infection prevention skin prep warmth glucose prophylaxis timing.', ar: 'وقاية عدوى جراحية تحضير جلد دفء غلوكوز توقيت وقاية مضاد.' },
    optionRationales: [
      { en: 'unchanged dressing week exudate infection inspection missed deterioration', ar: 'ضمادة ثابتة أسبوع إفراز عدوى فحص تدهور فائت' },
      { en: 'razor shaving night before skin micro-injury infection risk', ar: 'حلاقة موس ليلة قبل إصابة جلد دقيقة خطر عدوى' },
      { en: 'prolonged postoperative antibiotics resistance flora harm prevention benefit', ar: 'مضادات بعد جراحة مطولة مقاومة ضرر فلورا فائدة وقاية' },
      { en: 'Correct — antiseptic prep normothermia glycaemic control timely prophylaxis', ar: 'صحيح — تحضير مطهر حرارة طبيعية سيطرة سكر وقاية موقوتة' },
    ],
  },
  'q-L03-022-12': {
    vignette: { en: 'Healthcare infection prolonged stay cost resistant organism sepsis death risk.', ar: 'عدوى رعاية إقامة مطولة تكلفة كائن مقاوم خطر إنتان موت.' },
    optionRationales: [
      { en: 'Correct — longer stay cost serious harm death possible', ar: 'صحيح — إقامة أطول تكلفة ضرر خطير موت ممكن' },
      { en: 'patient harm central statistics reflect real clinical burden', ar: 'ضرر مريض مركزي إحصاء يعكس عبئاً سريرياً حقيقياً' },
      { en: 'severe sepsis resistant infection outcomes not always mild', ar: 'إنتان شديد نتائج عدوى مقاومة ليست خفيفة دائماً' },
      { en: 'ward surgical device infections outside intensive care occur', ar: 'عدوى جناح جراحة جهاز خارج عناية مركزة تحدث' },
    ],
  },
  // quiz-NV-L03-023 — Antimicrobial Resistance and Stewardship in Nursing
  'q-L03-023-01': {
    vignette: { en: 'Stewardship right antimicrobial indication choice duration review patient treatment.', ar: 'ترشيد مضاد صحيح استطباب اختيار مدة مراجعة علاج مريض عدوى.' },
    optionRationales: [
      { en: 'newest first broad resistance cost stewardship principles violated', ar: 'أحدث أولاً مقاومة واسعة تكلفة مبادئ ترشيد تنتهك' },
      { en: 'Correct — right drug dose duration only when needed', ar: 'صحيح — دواء جرعة مدة صحيحة فقط عند حاجة' },
      { en: 'fever viral noninfectious causes antibiotic exposure resistance harm', ar: 'حمى أسباب فيروسية غير معدية تعرض مضاد ضرر مقاومة' },
      { en: 'avoiding all antibiotics untreated bacterial sepsis death risk', ar: 'تجنب كل مضادات إنتان بكتيري غير معالج خطر موت' },
    ],
  },
  'q-L03-023-02': {
    vignette: { en: 'Cultures before first antibiotic organism identification targeted therapy narrowing.', ar: 'مزارع قبل أول مضاد تعريف كائن علاج مستهدف تضييق تغطية.' },
    optionRationales: [
      { en: 'allergy history assessment separate culture timing organism yield', ar: 'تقييم تاريخ حساسية منفصل توقيت مزرعة عائد كائن' },
      { en: 'fasting stomach irrelevant blood sputum culture collection timing', ar: 'صيام معدة غير مهم توقيت جمع مزرعة دم بلغم' },
      { en: 'antibiotic potency unchanged culture identification therapy targeting benefit', ar: 'قوة مضاد ثابتة تعريف مزرعة فائدة استهداف علاج' },
      { en: 'Correct — antibiotics reduce organisms lower culture yield detection', ar: 'صحيح — مضادات تقلل كائنات تخفض عائد كشف مزرعة' },
    ],
  },
  'q-L03-023-03': {
    vignette: { en: 'Negative cultures afebrile improving patient antibiotic review stop decision.', ar: 'مزارع سلبية بلا حمى مريض متحسن مراجعة مضاد قرار إيقاف.' },
    optionRationales: [
      { en: 'blocked line access problem infection indication still assessed', ar: 'خط مسدود مشكلة وصول استطباب عدوى ما زال يقيم' },
      { en: 'home request discharge planning not infection resolution evidence', ar: 'طلب منزل تخطيط خروج لا دليل زوال عدوى' },
      { en: 'Correct — negative cultures sustained improvement suggest stopping review', ar: 'صحيح — مزارع سلبية تحسن مستدام يقترح مراجعة إيقاف' },
      { en: 'tablet dislike formulation adherence issue not stop indication', ar: 'كره أقراص صياغة التزام قضية لا استطباب إيقاف' },
    ],
  },
  'q-L03-023-04': {
    vignette: { en: 'Antibiotics watery diarrhoea difficile testing contact precautions report priority.', ar: 'مضادات إسهال مائي فحص صعبة احتياطات تماس إبلاغ أولوية تمريض.' },
    optionRationales: [
      { en: 'doubling antibiotic flora disruption difficile toxin illness worsens', ar: 'مضاعفة مضاد اضطراب فلورا مرض سم صعبة يتفاقم' },
      { en: 'normal side effect dismissal misses difficile transmission dehydration', ar: 'رفض أثر جانبي طبيعي يفوت انتقال صعبة جفاف' },
      { en: 'antidiarrhoeal unreported toxin retention megacolon risk masking deterioration', ar: 'مضاد إسهال غير مبلغ احتجاز سم خطر تضخم إخفاء تدهور' },
      { en: 'Correct — report consider difficile testing precautions therapy review', ar: 'صحيح — أبلغ اعتبر فحص صعبة احتياطات مراجعة علاج' },
    ],
  },
  'q-L03-023-05': {
    vignette: { en: 'Plasmid DNA loops resistance genes transfer bacterial species horizontal.', ar: 'حلقات DNA بلازميد جينات مقاومة تنتقل أنواع بكتيرية أفقياً.' },
    optionRationales: [
      { en: 'diet changes selection environment not gene transfer mechanism', ar: 'تغيرات غذاء بيئة انتقاء لا آلية نقل جين' },
      { en: 'antibiotic water dissolution selection pressure not plasmid transfer', ar: 'ذوبان مضاد ماء ضغط انتقاء لا نقل بلازميد' },
      { en: 'Correct — plasmids carry resistance genes between bacterial organisms', ar: 'صحيح — بلازميدات تحمل جينات مقاومة بين كائنات بكتيرية' },
      { en: 'cleaning agents susceptibility selection not horizontal gene vehicle', ar: 'عوامل تنظيف انتقاء حساسية لا وسيلة جين أفقي' },
    ],
  },
  'q-L03-023-06': {
    vignette: { en: 'Resistant organism shared bay contact precautions dedicated equipment care sequence.', ar: 'كائن مقاوم عنبر مشترك احتياطات تماس معدات مخصصة تسلسل رعاية.' },
    optionRationales: [
      { en: 'stopping hand hygiene main transmission route organism spread', ar: 'إيقاف نظافة يد طريق انتقال رئيسي انتشار كائن' },
      { en: 'curtains ventilation contact surface hand transmission remains uncontrolled', ar: 'ستائر تهوية انتقال تماس سطح يد يبقى غير مسيطر' },
      { en: 'shared cuff uncleaned equipment vehicle resistant organism transfer', ar: 'كم مشترك غير منظف وسيلة معدات نقل كائن مقاوم' },
      { en: 'Correct — contact precautions dedicated equipment see patient last', ar: 'صحيح — احتياطات تماس معدات مخصصة رأ مريض أخيراً' },
    ],
  },
  'q-L03-023-07': {
    vignette: { en: 'Resistant organism nose skin gut no infection signs colonisation.', ar: 'كائن مقاوم أنف جلد أمعاء لا علامات عدوى استعمار صامت.' },
    optionRationales: [
      { en: 'Correct — organism present without infection signs colonisation state', ar: 'صحيح — كائن موجود دون علامات عدوى حالة استعمار' },
      { en: 'colonisation susceptibility invasive infection device immunity defect risk', ar: 'استعمار قابلية عدوى غازية جهاز عيب مناعة خطر' },
      { en: 'isolation duration policy clearance not automatically lifelong requirement', ar: 'مدة عزل سياسة إزالة لا متطلب مدى حياة تلقائياً' },
      { en: 'silent carriage transmission hands equipment vulnerable patients risk', ar: 'حمل صامت انتقال أيدي معدات مرضى ضعفاء خطر' },
    ],
  },
  'q-L03-023-08': {
    vignette: { en: 'Leftover antibiotics saved self-treatment future illness wrong drug duration.', ar: 'مضادات متبقية محفوظة علاج ذاتي مرض مستقبلي دواء مدة خاطئان.' },
    optionRationales: [
      { en: 'Correct — wrong drug inadequate course resistance delayed assessment', ar: 'صحيح — دواء خاطئ دورة غير كافية مقاومة تقييم مؤجل' },
      { en: 'expiry longer day storage degradation not main rationale', ar: 'انتهاء أطول يوم تدهور تخزين ليس مبرراً رئيسياً' },
      { en: 'virus contamination tablets not leftover antibiotic danger mechanism', ar: 'تلوث فيروس أقراص ليس آلية خطر مضاد متبق' },
      { en: 'allergy individual risk not everyone leftover course harm', ar: 'حساسية خطر فردي لا كل شخص ضرر دورة متبقية' },
    ],
  },
  'q-L03-023-09': {
    vignette: { en: 'Prolonged antibiotic duration flora exposure resistant strain selection pressure.', ar: 'مدة مضاد مطولة تعرض فلورا ضغط انتقاء سلالة مقاومة بكتيرية.' },
    optionRationales: [
      { en: 'Correct — longer than necessary duration selects resistant organisms', ar: 'صحيح — مدة أطول لازم تنتقي كائنات مقاومة فلورا' },
      { en: 'tablet colour no antimicrobial exposure selection biological effect', ar: 'لون قرص لا أثر بيولوجي انتقاء تعرض مضاد' },
      { en: 'pharmacy opening logistics timing dose administration adherence secondary', ar: 'فتح صيدلية لوجستيات توقيت إعطاء جرعة التزام ثانوي' },
      { en: 'fluid brand diluent compatibility not resistance selection duration', ar: 'علامة سائل توافق مخفف لا مدة انتقاء مقاومة' },
    ],
  },
  'q-L03-023-10': {
    vignette: { en: 'Viral respiratory infection antibiotic demand symptom relief explanation trust.', ar: 'عدوى تنفس فيروسية طلب مضاد تخفيف أعراض شرح ثقة مريض.' },
    optionRationales: [
      { en: 'refusing discussion concern unaddressed trust stewardship education lost', ar: 'رفض نقاش قلق غير معالج ثقة تثقيف ترشيد يفقد' },
      { en: 'placebo deception trust ethics antibiotic expectation reinforced dishonestly', ar: 'خداع وهمي ثقة أخلاق توقع مضاد يعزز كذباً' },
      { en: 'Correct — explain no viral benefit offer symptom relief', ar: 'صحيح — اشرح لا فائدة فيروسية اعرض تخفيف أعراض' },
      { en: 'tomorrow promise unnecessary antibiotic expectation delayed honest explanation', ar: 'وعد غد مضاد غير لازم توقع شرح صادق مؤجل' },
    ],
  },
  'q-L03-023-11': {
    vignette: { en: 'Antibiotic dose hours late levels fall bacterial regrowth interval.', ar: 'جرعة مضاد ساعات متأخرة مستويات تنخفض إعادة نمو بكتيريا فاصل.' },
    optionRationales: [
      { en: 'syringe waste minor subtherapeutic interval organism regrowth selection', ar: 'هدر محقنة ثانوي فاصل دون علاج إعادة نمو انتقاء' },
      { en: 'Correct — falling levels regrowth less susceptible strains favour', ar: 'صحيح — مستويات منخفضة إعادة نمو سلالات أقل حساسية تفضل' },
      { en: 'colour change drug stability issue not late interval', ar: 'تغير لون قضية ثبات دواء لا فاصل متأخر' },
      { en: 'timing intervals efficacy resistance stewardship administration schedule importance', ar: 'فواصل توقيت فعالية مقاومة ترشيد أهمية جدول إعطاء' },
    ],
  },
  'q-L03-023-12': {
    vignette: { en: 'Chlorhexidine antiseptic overuse reduced susceptibility organisms decolonisation protocol limits.', ar: 'فرط مطهر كلورهيكسيدين حساسية منخفضة كائنات حدود بروتوكول إزالة استعمار.' },
    optionRationales: [
      { en: 'antiseptic reduced susceptibility documented resistance mechanisms bacterial adaptation', ar: 'حساسية مطهر منخفضة موثقة آليات مقاومة تكيف بكتيري' },
      { en: 'Correct — organisms develop reduced antiseptic susceptibility overuse exposure', ar: 'صحيح — كائنات تطور حساسية مطهر منخفضة تعرض فرط استعمال' },
      { en: 'more frequent use skin damage susceptibility selection protocol', ar: 'استعمال أكثر تكرار ضرر جلد انتقاء حساسية بروتوكول' },
      { en: 'bacteria antiseptic susceptibility changes fungi only false statement', ar: 'تغيرات حساسية مطهر بكتيريا فطريات فقط عبارة خاطئة' },
    ],
  },
  // quiz-NV-L03-024 — Isolation, Cohorting and Managing Infectious Patients
  'q-L03-024-01': {
    vignette: { en: 'Pulmonary tuberculosis fine nuclei negative pressure fitted respirator precautions.', ar: 'سل رئوي نوى دقيقة ضغط سلبي كمامة محكمة احتياطات هوائية.' },
    optionRationales: [
      { en: 'contact only misses suspended airborne nuclei inhalation exposure', ar: 'تماس فقط يفوت استنشاق نوى هوائية معلقة تعرض' },
      { en: 'Correct — airborne precautions negative pressure room tuberculosis care', ar: 'صحيح — احتياطات هوائية غرفة ضغط سلبي رعاية سل' },
      { en: 'droplet only large short-range particles tuberculosis nuclei airborne', ar: 'رذاذ فقط جسيمات كبيرة قصيرة نوى سل هوائية' },
      { en: 'treatment start criteria duration precautions continue policy assessment', ar: 'بدء علاج معايير مدة احتياطات تستمر تقييم سياسة' },
    ],
  },
  'q-L03-024-02': {
    vignette: { en: 'Difficile spores hands surfaces gloves gown soap water hygiene.', ar: 'أبواغ صعبة أيدي أسطح قفازات رداء نظافة صابون ماء.' },
    optionRationales: [
      { en: 'tuberculosis airborne nuclei respirator negative pressure precaution type', ar: 'سل نوى هوائية كمامة ضغط سلبي نوع احتياط' },
      { en: 'measles airborne nuclei immune staff negative pressure precautions', ar: 'حصبة نوى هوائية طاقم منيع احتياطات ضغط سلبي' },
      { en: 'influenza droplet mask separation respiratory secretion precaution type', ar: 'إنفلونزا قناع رذاذ فصل إفراز تنفسي نوع احتياط' },
      { en: 'Correct — difficile spore contact precautions soap water washing', ar: 'صحيح — صعبة أبواغ احتياطات تماس غسل صابون ماء' },
    ],
  },
  'q-L03-024-03': {
    vignette: { en: 'Neutropenic patient protective isolation environment organisms staff visitors direction.', ar: 'مريض نقص عدلات عزل وقائي كائنات بيئة طاقم زوار اتجاه حماية.' },
    optionRationales: [
      { en: 'contact precautions source patient organisms others transmission direction', ar: 'احتياطات تماس كائنات مريض مصدر آخرين اتجاه انتقال' },
      { en: 'droplet precautions respiratory source patient close contacts protection', ar: 'احتياطات رذاذ مصدر تنفسي مريض حماية مخالطين قرب' },
      { en: 'airborne precautions source nuclei corridor other patients protection', ar: 'احتياطات هوائية نوى مصدر ممر حماية مرضى آخرين' },
      { en: 'Correct — protective isolation shields immunocompromised patient environmental organisms', ar: 'صحيح — عزل وقائي يحمي مريض منقوص مناعة كائنات بيئة' },
    ],
  },
  'q-L03-024-04': {
    vignette: { en: 'Leaving isolation gloves gown hand hygiene mask outside room.', ar: 'مغادرة عزل قفازات رداء نظافة يد قناع خارج غرفة مريض.' },
    optionRationales: [
      { en: 'mask first face exposure removing contaminated gloves gown', ar: 'قناع أولاً تعرض وجه إزالة قفازات رداء ملوثين' },
      { en: 'no hand hygiene gown gloves removal self-contamination transfer', ar: 'لا نظافة يد إزالة رداء قفازات تلوث ذاتي نقل' },
      { en: 'Correct — gloves gown hygiene between after mask outside', ar: 'صحيح — قفازات رداء نظافة بين بعد قناع خارجاً' },
      { en: 'gloves last contaminated hands face mask removal sequence', ar: 'قفازات أخيراً أيدي ملوثة وجه تسلسل إزالة قناع' },
    ],
  },
  'q-L03-024-05': {
    vignette: { en: 'Same confirmed organism patients area dedicated staff cohorting arrangement.', ar: 'مرضى كائن مؤكد نفسه منطقة طاقم مخصص ترتيب تجميع عزل.' },
    optionRationales: [
      { en: 'hospital transfer relocation not cohorting same-area grouping definition', ar: 'نقل مستشفى انتقال لا تعريف تجميع منطقة نفسها' },
      { en: 'all infectious open ward mixed organisms vulnerable exposure', ar: 'كل معديين عنبر مفتوح كائنات مختلطة تعرض ضعفاء' },
      { en: 'Correct — same organism grouped area dedicated staff cohorting', ar: 'صحيح — كائن نفسه مجمع منطقة طاقم مخصص تجميع' },
      { en: 'single-room isolation opposite cohorting shared area arrangement strategy', ar: 'عزل غرفة مفردة عكس استراتيجية ترتيب منطقة تجميع مشتركة' },
    ],
  },
  'q-L03-024-06': {
    vignette: { en: 'Isolation patient prisoner feeling explanation duration company psychological harm.', ar: 'مريض عزل شعور سجين شرح مدة صحبة ضرر نفسي عزل.' },
    optionRationales: [
      { en: 'Correct — explain reason duration spend time talking support', ar: 'صحيح — اشرح سبباً مدة اقض وقتاً حديث دعم' },
      { en: 'own good dismissal leave loneliness stigma distress unaddressed', ar: 'مصلحتك رفض مغادرة وحدة وصمة ضيق غير معالج' },
      { en: 'open door airborne contact precaution breach infection risk', ar: 'باب مفتوح كسر احتياط هوائي تماس خطر عدوى' },
      { en: 'removing precautions cheer transmission vulnerable patients risk unacceptable', ar: 'إزالة احتياطات بهجة انتقال مرضى ضعفاء خطر غير مقبول' },
    ],
  },
  'q-L03-024-07': {
    vignette: { en: 'Neutropenic patient beside colonised patient overwhelming infection placement risk.', ar: 'مريض نقص عدلات جانب مريض مستعمر عدوى ساحقة خطر موضع.' },
    optionRationales: [
      { en: 'Correct — neutropenia few white cells colonised neighbour danger', ar: 'صحيح — نقص عدلات كريات قليلة جار مستعمر خطر' },
      { en: 'fractured wrist intact immunity placement infection risk lower', ar: 'معصم مكسور مناعة سليمة خطر عدوى موضع أقل' },
      { en: 'discharge paperwork administrative wait immune defence intact generally', ar: 'أوراق خروج انتظار إداري دفاع مناعة سليم عموماً' },
      { en: 'mild constipation barrier immunity largely intact placement risk', ar: 'إمساك خفيف حاجز مناعة سليم غالباً خطر موضع' },
    ],
  },
  'q-L03-024-08': {
    vignette: { en: 'Influenza droplet precautions policy treatment days symptom resolution criteria.', ar: 'احتياطات رذاذ إنفلونزا سياسة أيام علاج معايير زوال أعراض مريض.' },
    optionRationales: [
      { en: 'Correct — policy duration treatment symptom criteria stop precautions', ar: 'صحيح — سياسة مدة علاج معايير أعراض إيقاف احتياطات' },
      { en: 'fever start infectious shedding peak precautions beginning indication', ar: 'بدء حمى ذروة طرح معد احتياطات بدء استطباب' },
      { en: 'patient request preference infectious period policy criteria override', ar: 'طلب مريض تفضيل فترة عدوى معايير سياسة تتجاوز' },
      { en: 'discharge only unnecessarily prolongs isolation harm precaution duration', ar: 'خروج فقط يطيل عزلاً ضرر مدة احتياط غير لازم' },
    ],
  },
  'q-L03-024-09': {
    vignette: { en: 'Dedicated stethoscope cuff isolation room shared equipment organism vehicle.', ar: 'سماعة كم مخصصان غرفة عزل معدات مشتركة وسيلة كائن انتقال.' },
    optionRationales: [
      { en: 'cost saving secondary transmission prevention dedicated equipment rationale', ar: 'توفير تكلفة ثانوي مبرر معدات مخصصة وقاية انتقال' },
      { en: 'Correct — dedicated equipment stops organisms leaving shared items', ar: 'صحيح — معدات مخصصة توقف كائنات مغادرة عناصر مشتركة' },
      { en: 'room size trolley access not equipment dedication purpose', ar: 'حجم غرفة وصول عربة ليس غرض تخصيص معدات' },
      { en: 'staff enter PPE care dedicated equipment transmission control', ar: 'طاقم يدخل معدات وقاية رعاية معدات مخصصة سيطرة انتقال' },
    ],
  },
  'q-L03-024-10': {
    vignette: { en: 'Airborne precautions no single room shared bay curtain improvisation.', ar: 'احتياطات هوائية لا غرفة مفردة عنبر مشترك ستارة ارتجال خطر.' },
    optionRationales: [
      { en: 'transfer suitable room safe escalation airborne containment option', ar: 'نقل غرفة مناسبة تصعيد آمن خيار احتواء هوائي' },
      { en: 'infection prevention escalation room prioritisation expert placement decision', ar: 'تصعيد وقاية عدوى أولوية غرفة قرار موضع خبير' },
      { en: 'documenting delay arranging room accountability interim risk management', ar: 'توثيق تأخير ترتيب غرفة مساءلة إدارة خطر مؤقتة' },
      { en: 'Correct — curtain no ventilation negative pressure airborne spread continues', ar: 'صحيح — ستارة لا تهوية ضغط سلبي انتشار هوائي يستمر' },
    ],
  },
  'q-L03-024-11': {
    vignette: { en: 'Isolated patient falls staff distance call bell belongings reach.', ar: 'مريض معزول سقوط مسافة طاقم جرس نداء أغراض متناول يد.' },
    optionRationales: [
      { en: 'hourly checks alone unaided getting up fall risk', ar: 'فحوص ساعة وحدها نهوض دون مساعدة خطر سقوط' },
      { en: 'Correct — prompt bell response items reach prevents unaided rising', ar: 'صحيح — استجابة جرس فورية أغراض متناول تمنع نهوضاً منفرداً' },
      { en: 'removing bell patient cannot summon help fall injury', ar: 'إزالة جرس مريض لا يستدعي مساعدة إصابة سقوط' },
      { en: 'movement restriction deconditioning dignity falls risk long term', ar: 'تقييد حركة ضعف كرامة خطر سقوط مدى طويل' },
    ],
  },
  'q-L03-024-12': {
    vignette: { en: 'Isolation door sign precaution type PPE entry instruction confidentiality.', ar: 'علامة باب عزل نوع احتياط معدات وقاية تعليم دخول سرية.' },
    optionRationales: [
      { en: 'staff names sign entry PPE instruction missing visitors', ar: 'أسماء طاقم علامة تعليم دخول معدات مفقود زوار' },
      { en: 'diagnosis history corridor confidentiality breach sign purpose violation', ar: 'تشخيص تاريخ ممر كسر سرية انتهاك غرض علامة' },
      { en: 'Correct — precaution type equipment required before entering room', ar: 'صحيح — نوع احتياط معدات مطلوبة قبل دخول غرفة' },
      { en: 'visiting hours information entry precaution PPE instruction absent', ar: 'ساعات زيارة معلومة تعليم احتياط دخول معدات غائب' },
    ],
  },
  // quiz-NV-L03-025 — Innate Immunity
  'q-L03-025-01': {
    vignette: { en: 'Intact skin mucous membranes barrier prevent microbial entry body.', ar: 'جلد سليم أغشية مخاطية حاجز يمنع دخول ميكروب جسم.' },
    optionRationales: [
      { en: 'antibody adaptive third line specific memory response defence', ar: 'ضد تكيفي خط ثالث استجابة ذاكرة محددة دفاع' },
      { en: 'neutrophils second line after entry inflammatory cellular response', ar: 'عدلات خط ثان بعد دخول استجابة خلوية التهابية' },
      { en: 'Correct — skin mucosa first-line barrier defence prevent entry', ar: 'صحيح — جلد مخاطية دفاع حاجز خط أول منع دخول' },
      { en: 'fever second-line systemic response after microbial entry detection', ar: 'حمى استجابة جهازية خط ثان بعد كشف دخول ميكروب' },
    ],
  },
  'q-L03-025-02': {
    vignette: { en: 'Innate response minutes hours no prior exposure adaptive days.', ar: 'استجابة فطرية دقائق ساعات لا تعرض سابق تكيفي أيام توسع.' },
    optionRationales: [
      { en: 'vaccination adaptive memory innate response immediate first encounter', ar: 'تلقيح ذاكرة تكيفية استجابة فطرية فورية لقاء أول' },
      { en: 'week delay adaptive clonal expansion antibody production timing', ar: 'تأخير أسبوع توسع نسيلي تكيفي توقيت إنتاج ضد' },
      { en: 'Correct — innate minutes hours without prior exposure needed', ar: 'صحيح — فطري دقائق ساعات دون تعرض سابق لازم' },
      { en: 'antibody production adaptive later innate cells act immediately', ar: 'إنتاج ضد تكيفي لاحق خلايا فطرية تعمل فوراً' },
    ],
  },
  'q-L03-025-03': {
    vignette: { en: 'Pattern recognition shared microbial damaged-cell structures innate immune cells.', ar: 'تعرف نمط بنى ميكروبية خلية متضررة مشتركة خلايا مناعة فطرية.' },
    optionRationales: [
      { en: 'human DNA self tolerance not innate microbial pattern', ar: 'DNA إنسان تحمل ذاتي لا نمط ميكروبي فطري' },
      { en: 'single strain specificity adaptive lymphocyte receptor memory recognition', ar: 'خصوصية سلالة واحدة تعرف مستقبل لمفاوي تكيفي ذاكرة' },
      { en: 'viral proteins only breadth bacteria fungi damaged cells', ar: 'بروتينات فيروس فقط اتساع بكتيريا فطريات خلايا متضررة' },
      { en: 'Correct — shared patterns many microbes damaged cells recognised', ar: 'صحيح — أنماط مشتركة ميكروبات كثيرة خلايا متضررة تعرف' },
    ],
  },
  'q-L03-025-04': {
    vignette: { en: 'Surgical wound red warm day one sterile tissue injury.', ar: 'جرح جراحي أحمر دافئ يوم أول إصابة نسيج معقمة.' },
    optionRationales: [
      { en: 'Correct — sterile inflammation damaged-cell signals tissue injury response', ar: 'صحيح — التهاب معقم إشارات خلية متضررة استجابة إصابة نسيج' },
      { en: 'negative growth expected inflammation infection watch spreading signs', ar: 'نمو سلبي التهاب متوقع عدوى مراقبة علامات منتشرة' },
      { en: 'suture allergy possible sterile injury inflammation general explanation', ar: 'حساسية خياطة ممكنة التهاب إصابة معقمة تفسير عام' },
      { en: 'red warmth inflammation present healing response not absent', ar: 'احمرار دفء التهاب موجود استجابة شفاء ليست غائبة' },
    ],
  },
  'q-L03-025-05': {
    vignette: { en: 'Fever cytokine hypothalamic set point regulated rise defence response.', ar: 'حمى سيتوكين نقطة ضبط تحت مهاد ارتفاع منظم استجابة دفاع.' },
    optionRationales: [
      { en: 'fever regulated defence comfort treatment selective not abolish', ar: 'حمى دفاع منظم علاج راحة انتقائي لا إلغاء' },
      { en: 'Correct — cytokines raise set point regulated fever response', ar: 'صحيح — سيتوكينات ترفع نقطة ضبط استجابة حمى منظمة' },
      { en: 'normal set point excess heat hyperthermia different mechanism', ar: 'نقطة ضبط طبيعية حرارة زائدة فرط حرارة آلية مختلفة' },
      { en: 'viral inflammation tissue injury fever causes beyond bacteria', ar: 'التهاب فيروسي إصابة نسيج أسباب حمى بعد بكتيريا' },
    ],
  },
  'q-L03-025-06': {
    vignette: { en: 'Fever rigors confusion possible sepsis vital perfusion escalation priority.', ar: 'حمى رعشة ارتباك إنتان محتمل حيويات إرواء أولوية تصعيد عاجل.' },
    optionRationales: [
      { en: 'morning reassessment sepsis deterioration death delay antipyretic masking', ar: 'إعادة تقييم صباح تدهور إنتان موت تأخير إخفاء خافض' },
      { en: 'Correct — escalate possible sepsis assess vitals perfusion immediately', ar: 'صحيح — صعد إنتان محتمل قيم حيويات إرواء فوراً' },
      { en: 'window documentation comfort measures miss time-critical sepsis assessment', ar: 'نافذة توثيق إجراءات راحة تفوت تقييم إنتان حساس وقت' },
      { en: 'routine observation wait rigors confusion red-flag sepsis signs', ar: 'انتظار ملاحظة روتينية رعشة ارتباك علامات إنتان إنذار' },
    ],
  },
  'q-L03-025-07': {
    vignette: { en: 'Indwelling catheter bypass urethral barrier biofilm surface immune protection.', ar: 'قسطرة ساكنة تجاوز حاجز إحليل سطح غشاء حيوي حماية مناعة.' },
    optionRationales: [
      { en: 'phagocyte production marrow catheter local barrier bypass mechanism', ar: 'إنتاج بلعمية نخاع قسطرة آلية تجاوز حاجز موضعي' },
      { en: 'hydration intake output catheter infection biofilm mechanism unrelated', ar: 'إماهة تناول نتاج آلية عدوى قسطرة غشاء لا ترتبط' },
      { en: 'stomach acid gastrointestinal defence urinary catheter local risk', ar: 'حمض معدة دفاع هضمي خطر موضعي قسطرة بولية' },
      { en: 'Correct — catheter bypasses barrier biofilm protects organisms immune', ar: 'صحيح — قسطرة تتجاوز حاجزاً غشاء يحمي كائنات مناعة' },
    ],
  },
  'q-L03-025-08': {
    vignette: { en: 'Poorly controlled diabetes hyperglycaemia neutrophil chemotaxis killing blood flow.', ar: 'سكري سيئ سيطرة فرط سكر انجذاب عدلات قتل تدفق دم.' },
    optionRationales: [
      { en: 'mild anaemia oxygen delivery neutrophil function diabetes stronger', ar: 'أنيميا خفيفة توصيل أكسجين وظيفة عدلات سكري أقوى' },
      { en: 'Correct — hyperglycaemia impairs neutrophil chemotaxis killing function directly', ar: 'صحيح — فرط سكر يضعف انجذاب قتل عدلات وظيفة مباشرة' },
      { en: 'dentures oral hygiene aspiration risk neutrophil function unrelated', ar: 'أطقم نظافة فم خطر شفط وظيفة عدلات لا ترتبط' },
      { en: 'handedness no immune cell function infection defence relevance', ar: 'يد مهيمنة لا وظيفة خلية مناعة صلة دفاع عدوى' },
    ],
  },
  'q-L03-025-09': {
    vignette: { en: 'Frail patient mouth care skin inspection barrier breakdown prevention.', ar: 'مريض هش عناية فم فحص جلد وقاية انكسار حاجز دفاع.' },
    optionRationales: [
      { en: 'routine antibiotics resistance flora harm no barrier support', ar: 'مضادات روتينية مقاومة ضرر فلورا لا دعم حاجز' },
      { en: 'weekly cultures detection not barrier maintenance prevention care', ar: 'مزارع أسبوعية كشف لا صيانة حاجز رعاية وقاية' },
      { en: 'Correct — mouth care skin inspection protect first-line barriers', ar: 'صحيح — عناية فم فحص جلد تحمي حواجز خط أول' },
      { en: 'bed rest pressure damage deconditioning barrier skin breakdown risk', ar: 'راحة سرير ضرر ضغط ضعف خطر انكسار حاجز جلد' },
    ],
  },
  'q-L03-025-10': {
    vignette: { en: 'Antipyretic normalise chart masking rising infection deterioration temperature trend.', ar: 'خافض حرارة تطبيع مخطط إخفاء عدوى صاعدة تدهور اتجاه حرارة.' },
    optionRationales: [
      { en: 'Correct — suppressing fever masks infection deterioration monitoring signal', ar: 'صحيح — كبت حمى يخفي إشارة مراقبة تدهور عدوى' },
      { en: 'bleeding adverse effect specific drugs not always occurrence', ar: 'نزف أثر ضار أدوية محددة لا حدوث دائماً' },
      { en: 'comfort distress fever treatment valid selective antipyretic use', ar: 'راحة ضيق علاج حمى استعمال خافض انتقائي صحيح' },
      { en: 'white count infection inflammation trend not permanent drug', ar: 'تعداد أبيض اتجاه عدوى التهاب لا دواء دائم' },
    ],
  },
  'q-L03-025-11': {
    vignette: { en: 'Stomach acid swallowed bacteria nonspecific innate defence no memory.', ar: 'حمض معدة بكتيريا مبتلعة دفاع فطري غير محدد لا ذاكرة.' },
    optionRationales: [
      { en: 'Correct — acid destroys swallowed bacteria regardless species exposure', ar: 'صحيح — حمض يدمر بكتيريا مبتلعة بغض نوع تعرض' },
      { en: 'memory B IgG adaptive specific prior measles exposure', ar: 'ذاكرة B IgG تكيفي محدد تعرض حصبة سابق' },
      { en: 'vaccine antibody adaptive immune memory response specific antigen', ar: 'ضد لقاح استجابة ذاكرة مناعة تكيفية مستضد محدد' },
      { en: 'cytotoxic T adaptive specific infected-cell recognition killing response', ar: 'T سامة تكيفي محدد تعرف خلية مصابة قتل استجابة' },
    ],
  },
  'q-L03-025-12': {
    vignette: { en: 'Spreading redness warmth purulent discharge local defence failure wound.', ar: 'احمرار منتشر دفء إفراز قيحي فشل دفاع موضعي جرح مصاب.' },
    optionRationales: [
      { en: 'clear serous early expected inflammation fluid healing response', ar: 'مصلي صاف مبكر سائل التهاب متوقع استجابة شفاء' },
      { en: 'closed dry incision barrier restored local defence success', ar: 'شق مغلق جاف حاجز مستعاد نجاح دفاع موضعي' },
      { en: 'mild itching healing dressing irritation not defence failure', ar: 'حكة خفيفة شفاء تهيج ضمادة لا فشل دفاع' },
      { en: 'Correct — spread pus local innate defences losing containment', ar: 'صحيح — انتشار قيح دفاعات فطرية موضعية تخسر احتواء' },
    ],
  },
  // quiz-NV-L03-026 — Inflammation
  'q-L03-026-01': {
    vignette: { en: 'Capillary permeability protein-rich fluid tissue oedema swelling inflammation sign.', ar: 'نفاذية شعيرية سائل غني بروتين نسيج وذمة تورم علامة التهاب.' },
    optionRationales: [
      { en: 'heat vasodilation increased blood flow warm inflamed tissue', ar: 'حرارة توسع وعائي تدفق دم زائد نسيج ملتهب دافئ' },
      { en: 'redness vasodilation blood flow capillary filling inflamed area', ar: 'احمرار توسع وعائي تدفق دم امتلاء شعيري منطقة ملتهبة' },
      { en: 'Correct — leaky capillaries fluid tissue swelling oedema formation', ar: 'صحيح — شعيرات مسربة سائل نسيج تورم تكوين وذمة' },
      { en: 'function loss pain swelling tissue damage movement limitation', ar: 'فقد وظيفة ألم تورم ضرر نسيج تحديد حركة' },
    ],
  },
  'q-L03-026-02': {
    vignette: { en: 'Acute inflammation first day neutrophils arrive hours predominate cells.', ar: 'التهاب حاد يوم أول عدلات تصل ساعات تهيمن خلايا موقع.' },
    optionRationales: [
      { en: 'macrophages later debris clearance repair guidance chronic phase', ar: 'بلعميات لاحقاً إزالة حطام توجيه إصلاح طور مزمن' },
      { en: 'Correct — neutrophils early acute inflammation predominant first response', ar: 'صحيح — عدلات التهاب حاد مبكر مهيمنة استجابة أولى' },
      { en: 'plasma cells adaptive antibody chronic specific immune response', ar: 'خلايا بلازما ضد تكيفي استجابة مناعة محددة مزمنة' },
      { en: 'erythrocytes oxygen transport not inflammatory effector cell predominance', ar: 'كريات حمراء نقل أكسجين لا هيمنة خلية مؤثرة التهابية' },
    ],
  },
  'q-L03-026-03': {
    vignette: { en: 'Mast cell histamine early vasodilation permeability injury inflammation mediator.', ar: 'خلية بدينة هيستامين توسع وعائي مبكر نفاذية إصابة وسيط التهاب.' },
    optionRationales: [
      { en: 'Correct — histamine mast cells immediate vasodilation permeability increase', ar: 'صحيح — هيستامين خلايا بدينة توسع نفاذية فوري زيادة' },
      { en: 'collagen repair scar tissue structural protein later healing', ar: 'كولاجين إصلاح نسيج ندبة بروتين بنيوي شفاء لاحق' },
      { en: 'fibrinogen clotting exudate precursor not early vasodilator mediator', ar: 'فيبرينوجين تخثر سلائف إفراز لا وسيط موسع مبكر' },
      { en: 'keratin skin barrier structural protein inflammation mediator unrelated', ar: 'كيراتين بروتين بنيوي حاجز جلد وسيط التهاب لا يرتبط' },
    ],
  },
  'q-L03-026-04': {
    vignette: { en: 'Purulent drainage dead neutrophils organisms bacterial wound infection assessment.', ar: 'تصريف قيحي عدلات ميتة كائنات تقييم عدوى جرح بكتيرية محتملة.' },
    optionRationales: [
      { en: 'venous insufficiency serous oedema ulcer not purulent drainage', ar: 'قصور وريدي وذمة مصلية قرحة لا تصريف قيحي' },
      { en: 'normal healing clear serous fluid pus infection sign', ar: 'شفاء طبيعي سائل مصلي صاف قيح علامة عدوى' },
      { en: 'Correct — pus bacterial infection neutrophils organisms wound drainage', ar: 'صحيح — قيح عدوى بكتيرية عدلات كائنات تصريف جرح' },
      { en: 'allergy itching clear fluid pus bacterial multiplication indication', ar: 'حساسية حكة سائل صاف قيح استطباب تكاثر بكتيري' },
    ],
  },
  'q-L03-026-05': {
    vignette: { en: 'Wound redness swelling peak cellular inflammation first days expected.', ar: 'احمرار تورم جرح ذروة التهاب خلوي أيام أولى متوقعة شفاء.' },
    optionRationales: [
      { en: 'peak inflammation expected healing not complete failure conclusion', ar: 'ذروة التهاب متوقعة شفاء لا استنتاج فشل كامل' },
      { en: 'day-two inflammation sterile injury infection signs spread assessment', ar: 'التهاب يوم ثان إصابة معقمة علامات عدوى انتشار تقييم' },
      { en: 'tight dressing pain circulation check not universal explanation', ar: 'ضمادة ضيقة ألم فحص دورة لا تفسير عالمي' },
      { en: 'Correct — cellular inflammation phase peaks early wound healing', ar: 'صحيح — طور التهاب خلوي يبلغ ذروة شفاء جرح مبكر' },
    ],
  },
  'q-L03-026-06': {
    vignette: { en: 'Spreading redness foul smell fever wound infection systemic extension.', ar: 'احمرار منتشر رائحة كريهة حمى عدوى جرح امتداد جهازي محتمل.' },
    optionRationales: [
      { en: 'clear serous day one expected inflammatory exudate healing', ar: 'مصلي صاف يوم أول إفراز التهابي متوقع شفاء' },
      { en: 'Correct — spreading foul fever infection beyond local control', ar: 'صحيح — انتشار كريه حمى عدوى بعد سيطرة موضعية' },
      { en: 'mild edge tenderness expected inflammation healing wound assessment', ar: 'ألم حواف خفيف التهاب متوقع شفاء تقييم جرح' },
      { en: 'dry intact suture reassuring healing no immediate report', ar: 'خياطة جافة سليمة شفاء مطمئن لا إبلاغ فوري' },
    ],
  },
  'q-L03-026-07': {
    vignette: { en: 'Fibrinous exudate thick sticky surfaces adhesions tissue binding inflammation.', ar: 'إفراز فيبريني سميك لزج أسطح التصاقات ربط نسيج التهاب مصلي.' },
    optionRationales: [
      { en: 'Correct — thick sticky fibrin exudate forms tissue adhesions', ar: 'صحيح — إفراز فيبرين سميك لزج يكون التصاقات نسيج' },
      { en: 'clear watery serous exudate low protein fluid appearance', ar: 'إفراز مصلي صاف مائي سائل بروتين منخفض مظهر' },
      { en: 'green opaque purulent exudate neutrophils bacteria pus appearance', ar: 'إفراز قيحي أخضر معتم عدلات بكتيريا مظهر قيح' },
      { en: 'bright red fluid haemorrhagic exudate blood vessel leakage', ar: 'سائل أحمر ساطع إفراز نزفي تسرب وعاء دم' },
    ],
  },
  'q-L03-026-08': {
    vignette: { en: 'Tissue destruction collagen repair scar function reduced healing outcome.', ar: 'تدمير نسيج إصلاح كولاجين ندبة وظيفة منخفضة نتيجة شفاء التهاب.' },
    optionRationales: [
      { en: 'brief vasodilation resolves no scar tissue destruction repair', ar: 'توسع وعائي قصير يزول لا ندبة تدمير إصلاح' },
      { en: 'complete resolution normal tissue restoration no scar formation', ar: 'زوال كامل استعادة نسيج طبيعي لا تكوين ندبة' },
      { en: 'Correct — collagen deposition repair leaves scar tissue outcome', ar: 'صحيح — ترسيب كولاجين إصلاح يترك نتيجة نسيج ندبة' },
      { en: 'mild serous exudation resolution possible no collagen scar', ar: 'إفراز مصلي خفيف زوال ممكن لا ندبة كولاجين' },
    ],
  },
  'q-L03-026-09': {
    vignette: { en: 'Pressure ulcer offloading protein moisture balance resolution chronic inflammation.', ar: 'قرحة ضغط تخفيف ضغط بروتين توازن رطوبة زوال التهاب مزمن.' },
    optionRationales: [
      { en: 'Correct — relieve pressure protein moisture support wound resolution', ar: 'صحيح — خفف ضغطاً بروتين رطوبة ادعم زوال جرح' },
      { en: 'dry open air desiccation cell death healing delay', ar: 'جاف هواء مفتوح جفاف موت خلية تأخير شفاء' },
      { en: 'alcohol cleaning cytotoxic tissue damage inflammation persistence wound', ar: 'تنظيف كحول ضرر نسيج سام خلية استمرار التهاب جرح' },
      { en: 'movement restriction pressure deconditioning ulcer cause persists immobility', ar: 'تقييد حركة ضغط ضعف سبب قرحة يستمر عدم حركة' },
    ],
  },
  'q-L03-026-10': {
    vignette: { en: 'Fever tachycardia raised white count systemic local infection response.', ar: 'حمى تسارع قلب تعداد أبيض مرتفع استجابة جهازية عدوى موضعية.' },
    optionRationales: [
      { en: 'wound itching local healing irritation systemic mediator signs absent', ar: 'حكة جرح تهيج شفاء موضعي علامات وسيط جهازي غائبة' },
      { en: 'local warmth vasodilation confined inflammation systemic response absent', ar: 'دفء موضعي توسع وعائي التهاب محصور استجابة جهازية غائبة' },
      { en: 'clear drainage mild pain local expected wound inflammation', ar: 'تصريف صاف ألم خفيف التهاب جرح موضعي متوقع' },
      { en: 'Correct — fever tachycardia leukocytosis mediators circulation systemic response', ar: 'صحيح — حمى تسارع كثرة بيضاء وسطاء دورة استجابة جهازية' },
    ],
  },
  'q-L03-026-11': {
    vignette: { en: 'Inflammatory mediators nerve sensitisation oedema tissue pressure pain mechanism.', ar: 'وسطاء التهاب تحسيس أعصاب وذمة ضغط نسيج آلية ألم موضعي.' },
    optionRationales: [
      { en: 'collagen scar structural protein nerve stimulation pain mediator', ar: 'كولاجين بروتين بنيوي ندبة تحفيز عصب وسيط ألم' },
      { en: 'Correct — mediators sensitise nerves swelling pressure causes pain', ar: 'صحيح — وسطاء تحسس أعصاب تورم ضغط يسبب ألماً' },
      { en: 'neutrophil presence mediators pressure pain cells themselves painless', ar: 'وجود عدلات وسطاء ضغط ألم خلايا نفسها غير مؤلمة' },
      { en: 'red cell acid minor tissue ischaemia mediator sensitisation main', ar: 'حمض كرية حمراء ثانوي إقفار نسيج تحسيس وسيط رئيسي' },
    ],
  },
  'q-L03-026-12': {
    vignette: { en: 'Wound exudate colour amount odour consistency dressing documentation change.', ar: 'إفراز جرح لون كمية رائحة قوام ضمادة توثيق تغيير حالة.' },
    optionRationales: [
      { en: 'smell opinion subjective incomplete exudate assessment documentation record', ar: 'رأي رائحة ذاتي تقييم إفراز غير كامل سجل توثيق' },
      { en: 'drainage word vague improvement deterioration comparison impossible next clinician', ar: 'كلمة تصريف غامضة تحسن تدهور مقارنة مستحيلة طبيب تال' },
      { en: 'dressing changes frequency amount proxy appearance consistency missing', ar: 'تكرار تغيير ضمادة بديل كمية مظهر قوام مفقودان' },
      { en: 'Correct — colour amount odour consistency dressing type documented', ar: 'صحيح — لون كمية رائحة قوام نوع ضمادة توثق' },
    ],
  },
};
