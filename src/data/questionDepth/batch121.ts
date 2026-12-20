/**
 * Phase 121 question depth, batch 121 — quiz-NV-L03-015 (Standard Precautions in Everyday Nursing Care), quiz-NV-L03-016 (Transmission-Based Precautions), quiz-NV-L03-017 (Hand Hygiene and the Five Moments), quiz-NV-L03-018 (Personal Protective Equipment), quiz-NV-L03-019 (Principles of Asepsis and the Sterile Field), quiz-NV-L03-020 (Sterile Technique for Invasive Procedures).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH121_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L03-015 — Standard Precautions in Everyday Nursing Care
  'q-L03-015-01': {
    vignette: { en: 'New admission unknown infection status routine nursing care begins ward.', ar: 'دخول جديد حالة عدوى مجهولة رعاية تمريض روتينية تبدأ جناحاً.' },
    optionRationales: [
      { en: 'fever absence does not exclude infectious carrier state', ar: 'غياب حمى لا يستبعد حالة حامل معدية أبداً' },
      { en: 'waiting confirmed diagnosis leaves exposure gap transmission risk', ar: 'انتظار تشخيص مؤكد يترك فجوة تعرض خطر انتقال' },
      { en: 'Correct — standard precautions every patient infection known unknown', ar: 'صحيح — احتياطات قياسية كل مريض عدوى معروفة مجهولة' },
      { en: 'isolation patients additional precautions; standard baseline applies universally', ar: 'مرضى عزل احتياطات إضافية؛ أساس قياسي ينطبق عالمياً' },
    ],
  },
  'q-L03-015-02': {
    vignette: { en: 'Nurse emptying catheter bag anticipates urine splash contact hands.', ar: 'ممرضة تفرغ كيس قسطرة تتوقع تماس رذاذ بول أيدي.' },
    optionRationales: [
      { en: 'Correct — blood fluids secretions excretions non-intact skin glove indication', ar: 'صحيح — دم سوائل إفرازات إخراجات جلد غير سليم استطباب قفاز' },
      { en: 'routine intact-skin contact hand hygiene, gloves every contact wasteful', ar: 'تماس روتيني جلد سليم نظافة يد قفازات كل تماس مهدرة' },
      { en: 'unknown carriers shed organisms; exposure risk decides gloves', ar: 'حاملون مجهولون يطرحون كائنات؛ خطر تعرض يقرر قفازات' },
      { en: 'ward fluid exposure also requires gloves, not theatre only', ar: 'تعرض سوائل جناح يتطلب قفازات أيضاً لا مسرح فقط' },
    ],
  },
  'q-L03-015-03': {
    vignette: { en: 'Airway suctioning secretions may spray toward nurse face eyes.', ar: 'شفط مجرى هواء إفرازات قد ترش وجه عيون ممرضة.' },
    optionRationales: [
      { en: 'finger-prick no spray low splash risk eye protection', ar: 'وخز إصبع لا رش خطر رذاذ منخفض حماية عين' },
      { en: 'radial pulse intact skin no secretion splash exposure', ar: 'نبض كعبري جلد سليم لا تعرض رذاذ إفرازات' },
      { en: 'linen changing routine no facial secretion spray anticipated task', ar: 'تغيير بياضات روتيني لا رش إفرازات وجه متوقع مهمة' },
      { en: 'Correct — suctioning spray risk requires mask eye protection', ar: 'صحيح — خطر رش شفط يتطلب قناع حماية عين' },
    ],
  },
  'q-L03-015-04': {
    vignette: { en: 'Used needle bedside sharps container within easy reach nurse.', ar: 'إبرة مستعملة وعاء أدوات حادة سرير متناول سهل ممرضة.' },
    optionRationales: [
      { en: 'bending needle creates needlestick injury contamination risk handling', ar: 'ثني إبرة يخلق إصابة وخز خطر تلوث تعامل' },
      { en: 'two-hand recapping classic needlestick injury cause nursing practice', ar: 'إعادة غطاء يدين سبب كلاسيكي إصابة وخز ممارسة تمريض' },
      { en: 'Correct — direct sharps container disposal without recapping needle', ar: 'صحيح — تخلص مباشر وعاء أدوات دون إعادة غطاء إبرة' },
      { en: 'general waste needle penetrates bag injures waste handlers', ar: 'نفايات عامة إبرة تخترق كيساً تصيب متعاملين نفايات' },
    ],
  },
  'q-L03-015-05': {
    vignette: { en: 'Blood splash nurse eye during wound irrigation procedure suddenly.', ar: 'رش دم عين ممرضة أثناء إجراء ري جرح فجأة.' },
    optionRationales: [
      { en: 'waiting symptoms delays irrigation post-exposure prophylaxis effectiveness window', ar: 'انتظار أعراض يؤخر ري نافذة فعالية وقاية بعد تعرض' },
      { en: 'Correct — immediate prolonged eye irrigation water saline first', ar: 'صحيح — ري عين فوري مطول ماء محلول ملحي أولاً' },
      { en: 'eye drops continuing work inadequate decontamination exposure management', ar: 'قطرات عين استمرار عمل إزالة تلوث غير كافية إدارة' },
      { en: 'end shift reporting delays prophylaxis assessment urgent exposure', ar: 'إبلاغ نهاية وردية يؤخر تقييم وقاية تعرض عاجل' },
    ],
  },
  'q-L03-015-06': {
    vignette: { en: 'Same gloves worn moving patient patient busy medication round.', ar: 'قفازات نفسها تلبس تنقل مريض مريض جولة دواء مشغولة.' },
    optionRationales: [
      { en: 'transmission harm central, cost secondary infection control issue', ar: 'ضرر انتقال مركزي تكلفة قضية سيطرة عدوى ثانوية' },
      { en: 'contamination transfer occurs regardless glove strength remaining intact', ar: 'نقل تلوث يحدث بغض قوة قفاز باقية سليمة' },
      { en: 'allergy possible but cross-patient organism transfer main danger', ar: 'حساسية ممكنة لكن نقل كائن بين مرضى خطر رئيسي' },
      { en: 'Correct — contaminated gloves carry organisms surfaces next patient', ar: 'صحيح — قفازات ملوثة تحمل كائنات أسطح مريض تال' },
    ],
  },
  'q-L03-015-07': {
    vignette: { en: 'Standard precautions bundle hand hygiene PPE sharps waste equipment cleaning.', ar: 'حزمة احتياطات قياسية نظافة يد معدات وقاية أدوات نفايات تنظيف معدات.' },
    optionRationales: [
      { en: 'staff antibiotic prophylaxis not standard precautions component routine', ar: 'وقاية مضاد طاقم ليست مكون احتياطات قياسية روتيني' },
      { en: 'private rooms transmission-based isolation, not every patient standard', ar: 'غرف خاصة عزل قائم انتقال لا كل مريض قياسي' },
      { en: 'Correct — safe sharps handling disposal standard precautions element', ar: 'صحيح — تعامل تخلص أدوات حادة آمن عنصر احتياطات قياسية' },
      { en: 'visitor screening additional measure, not core standard bundle', ar: 'فحص زوار إجراء إضافي لا حزمة قياسية أساسية' },
    ],
  },
  'q-L03-015-08': {
    vignette: { en: 'Blood spill floor ward cleaner nurse preparing absorbent material.', ar: 'انسكاب دم أرض جناح ممرضة تحضر مادة ماصة تنظيف.' },
    optionRationales: [
      { en: 'mask alone leaves hands clothing blood contact exposure', ar: 'قناع وحده يترك أيدي ملابس تعرض تماس دم' },
      { en: 'small blood volume still treated potentially infectious always', ar: 'حجم دم صغير يعامل محتمل عدوى دائماً احتياطاً' },
      { en: 'gloves before cleaning contact, not after spill dries', ar: 'قفازات قبل تماس تنظيف لا بعد جفاف انسكاب' },
      { en: 'Correct — gloves apron splash risk hand hygiene afterwards', ar: 'صحيح — قفازات مئزر خطر رش نظافة يد بعدها' },
    ],
  },
  'q-L03-015-09': {
    vignette: { en: 'Apparently well patient may shed organism before diagnosis made.', ar: 'مريض سليم ظاهرياً قد يطرح كائناً قبل تشخيص يتم.' },
    optionRationales: [
      { en: 'universal precaution assumption, not claim everyone infected actually', ar: 'افتراض احتياط عالمي لا ادعاء الجميع مصاب فعلياً' },
      { en: 'Correct — pre-diagnosis infectious asymptomatic carriers justify universal precautions', ar: 'صحيح — معد قبل تشخيص حاملون بلا أعراض يبررون احتياطات عالمية' },
      { en: 'diagnosis usually useful; gap before recognition creates risk', ar: 'تشخيص مفيد عادة؛ فجوة قبل تعرف تخلق خطراً' },
      { en: 'patient staff safety rationale, not merely legal compliance', ar: 'مبرر سلامة مريض طاقم لا امتثال قانوني فقط' },
    ],
  },
  'q-L03-015-10': {
    vignette: { en: 'Glucose lancet used bedside waste segregation decision nursing staff.', ar: 'مشرط غلوكوز مستعمل سرير قرار فصل نفايات طاقم تمريض.' },
    optionRationales: [
      { en: 'Correct — lancet penetrates skin rigid sharps container disposal', ar: 'صحيح — مشرط يخترق جلداً تخلص وعاء أدوات صلب' },
      { en: 'soiled dressing clinical waste, not rigid sharps container', ar: 'ضمادة متسخة نفايات سريرية لا وعاء أدوات صلب' },
      { en: 'empty fluid bag non-sharp waste stream appropriate disposal', ar: 'كيس سائل فارغ تيار نفايات غير حاد تخلص مناسب' },
      { en: 'paper towel general waste, cannot penetrate skin injury', ar: 'منشفة ورق نفايات عامة لا تخترق إصابة جلد' },
    ],
  },
  'q-L03-015-11': {
    vignette: { en: 'Colleague repeatedly skips hand hygiene between patient contacts ward.', ar: 'زميل يتخطى تكراراً نظافة يد بين تماس مرضى جناح.' },
    optionRationales: [
      { en: 'Correct — respectful prompt escalate proper channel continued lapses', ar: 'صحيح — تنبيه محترم صعد قناة صحيحة استمرار هفوات' },
      { en: 'silence normalises unsafe culture patient transmission risk continues', ar: 'صمت يطبع ثقافة غير آمنة خطر انتقال مريض يستمر' },
      { en: 'patients not reporting channel colleague performance safety concern', ar: 'مرضى ليسوا قناة إبلاغ قلق سلامة أداء زميل' },
      { en: 'taking all work unsustainable hides system behaviour problem', ar: 'أخذ كل عمل غير مستدام يخفي مشكلة سلوك نظام' },
    ],
  },
  'q-L03-015-12': {
    vignette: { en: 'Busy ward dispensers sharps containers placed point care bedsides.', ar: 'جناح مشغول موزعات أوعية أدوات موضوعة نقطة رعاية أسرة.' },
    optionRationales: [
      { en: 'annual lectures knowledge alone poor access compliance barrier', ar: 'محاضرات سنوية معرفة وحدها وصول ضعيف حاجز امتثال' },
      { en: 'Correct — point-care products containers make correct action easy', ar: 'صحيح — منتجات أوعية نقطة رعاية تجعل فعلاً صحيحاً سهلاً' },
      { en: 'central cupboard distance delays discourages moments hand hygiene', ar: 'خزانة مركزية مسافة تؤخر تثبط لحظات نظافة يد' },
      { en: 'removing gloves cost saving increases fluid exposure risk', ar: 'إزالة قفازات توفير تكلفة تزيد خطر تعرض سوائل' },
    ],
  },
  // quiz-NV-L03-016 — Transmission-Based Precautions
  'q-L03-016-01': {
    vignette: { en: 'MRSA wound dressing changes gloves gown dedicated equipment ward.', ar: 'تغيير ضمادة جرح MRSA قفازات رداء معدات مخصصة جناح.' },
    optionRationales: [
      { en: 'Correct — MRSA hands contact environment contact precautions required', ar: 'صحيح — MRSA أيدي تماس بيئة احتياطات تماس مطلوبة' },
      { en: 'airborne nuclei not MRSA wound transmission route principal', ar: 'نوى هوائية ليست طريق انتقال جرح MRSA رئيسي' },
      { en: 'droplet respiratory spread not wound MRSA contact route', ar: 'انتشار رذاذ تنفسي لا طريق تماس جرح MRSA' },
      { en: 'standard alone insufficient known MRSA wound colonisation infection', ar: 'قياسي وحده غير كاف استعمار عدوى جرح MRSA معروف' },
    ],
  },
  'q-L03-016-02': {
    vignette: { en: 'Nurse close droplet patient coughing respiratory secretions bay bed.', ar: 'ممرضة قرب مريض رذاذ سعال إفرازات تنفسية سرير عنبر.' },
    optionRationales: [
      { en: 'gloves only leave respiratory mucosa droplet exposure unprotected', ar: 'قفازات فقط تترك مخاطية تنفس تعرض رذاذ غير محمي' },
      { en: 'fitted respirator airborne nuclei, droplet large short-range particles', ar: 'كمامة محكمة نوى هوائية رذاذ جسيمات كبيرة قصيرة' },
      { en: 'Correct — surgical mask stops large respiratory droplets close range', ar: 'صحيح — قناع جراحي يوقف رذاذ تنفسي كبير مدى قريب' },
      { en: 'gown only clothing barrier, face droplet exposure remains', ar: 'رداء فقط حاجز ملابس تعرض وجه رذاذ يبقى' },
    ],
  },
  'q-L03-016-03': {
    vignette: { en: 'Active pulmonary tuberculosis isolation room airflow door closed corridor.', ar: 'سل رئوي نشط غرفة عزل تدفق هواء باب مغلق ممر.' },
    optionRationales: [
      { en: 'closed window no ventilation traps nuclei staff exposure', ar: 'نافذة مغلقة لا تهوية تحبس نوى تعرض طاقم' },
      { en: 'open door defeats containment nuclei escape corridor patients', ar: 'باب مفتوح يهزم احتواء نوى تهرب ممر مرضى' },
      { en: 'sharing tuberculosis room policy cohorting exceptional not requirement', ar: 'مشاركة غرفة سل سياسة تجميع استثنائية لا متطلب' },
      { en: 'Correct — negative pressure closed door exhausts air safely', ar: 'صحيح — ضغط سلبي باب مغلق يطرد هواء بأمان' },
    ],
  },
  'q-L03-016-04': {
    vignette: { en: 'Respirator seal checked before entering airborne isolation room patient.', ar: 'ختم كمامة يفحص قبل دخول غرفة عزل هوائي مريض.' },
    optionRationales: [
      { en: 'Correct — edge leak unfiltered airborne particles bypass filter protection', ar: 'صحيح — تسرب حافة جسيمات هوائية غير مفلترة تتجاوز حماية' },
      { en: 'tightening use does not guarantee seal each donning', ar: 'شد استعمال لا يضمن ختم كل ارتداء جديد' },
      { en: 'fit check seal test, does not sterilise respirator', ar: 'فحص ملاءمة اختبار ختم لا يعقم كمامة تنفس' },
      { en: 'safety seal purpose central, not legal formality alone', ar: 'غرض ختم سلامة مركزي لا شكلية قانونية فقط' },
    ],
  },
  'q-L03-016-05': {
    vignette: { en: 'Spore diarrhoea alcohol rub ineffective mechanical washing required hands.', ar: 'إسهال أبواغ فرك كحول غير فعال غسل ميكانيكي لازم أيدي.' },
    optionRationales: [
      { en: 'Correct — difficile spores resist alcohol soap water contact precautions', ar: 'صحيح — أبواغ صعبة تقاوم كحولاً صابون ماء احتياطات تماس' },
      { en: 'influenza droplet precautions alcohol hand hygiene effective routine', ar: 'إنفلونزا احتياطات رذاذ نظافة يد كحول فعالة روتينية' },
      { en: 'measles airborne precautions, not spore soap-water exception', ar: 'حصبة احتياطات هوائية لا استثناء أبواغ صابون ماء' },
      { en: 'meningococcal droplet precautions, alcohol rub effective hand hygiene', ar: 'مكورات سحائية احتياطات رذاذ فرك كحول نظافة فعالة' },
    ],
  },
  'q-L03-016-06': {
    vignette: { en: 'Droplet precautions patient leaves room scan department corridor transport.', ar: 'مريض احتياطات رذاذ يغادر غرفة فحص قسم ممر نقل.' },
    optionRationales: [
      { en: 'unmasked coughing droplets expose corridor imaging staff contacts', ar: 'رذاذ سعال بلا قناع يعرض ممر طاقم تصوير مخالطين' },
      { en: 'Correct — patient surgical mask contains exhaled droplets transport', ar: 'صحيح — قناع جراحي مريض يحتوي رذاذ زفير نقل' },
      { en: 'respirator staff airborne protection; patient source mask surgical', ar: 'كمامة حماية طاقم هوائية؛ قناع مصدر مريض جراحي' },
      { en: 'gown gloves contact barrier miss respiratory droplet source', ar: 'رداء قفازات حاجز تماس يفوت مصدر رذاذ تنفسي' },
    ],
  },
  'q-L03-016-07': {
    vignette: { en: 'Measles isolation staffing roster immunity records checked charge nurse.', ar: 'جدول طاقم عزل حصبة سجلات مناعة تفحص ممرضة مسؤولة.' },
    optionRationales: [
      { en: 'non-immune staff highest infection risk measles airborne exposure', ar: 'طاقم غير منيع أعلى خطر عدوى تعرض حصبة هوائي' },
      { en: 'any staff ignores immunity highly infectious airborne measles', ar: 'أي طاقم يتجاهل مناعة حصبة هوائية شديدة عدوى' },
      { en: 'Correct — known immune staff ideally care measles patient', ar: 'صحيح — طاقم منيع معروف يعتني مثالياً مريض حصبة' },
      { en: 'age alone does not prove measles immunity protection', ar: 'عمر وحده لا يثبت حماية مناعة حصبة موثقة' },
    ],
  },
  'q-L03-016-08': {
    vignette: { en: 'Contact precautions patient withdrawn no visitors several days isolation.', ar: 'مريض احتياطات تماس منسحب لا زوار أيام عدة عزل.' },
    optionRationales: [
      { en: 'essential-only entry worsens loneliness neglected basic needs harm', ar: 'دخول أساسي فقط يفاقم وحدة احتياجات أساسية مهملة ضرر' },
      { en: 'Correct — talk explain precautions call bell water reach', ar: 'صحيح — تحدث اشرح احتياطات جرس نداء ماء متناول' },
      { en: 'removing precautions visits transmission risk, support within precautions', ar: 'إزالة احتياطات زيارات خطر انتقال دعم داخل احتياطات' },
      { en: 'family exclusion discharge worsens isolation distress support loss', ar: 'استبعاد عائلة خروج يفاقم ضيق عزل فقد دعم' },
    ],
  },
  'q-L03-016-09': {
    vignette: { en: 'Influenza antiviral treatment improving fever cough droplet precautions review.', ar: 'علاج إنفلونزا مضاد فيروس تحسن حمى سعال مراجعة احتياطات رذاذ.' },
    optionRationales: [
      { en: 'culture negativity not usual influenza precaution discontinuation criterion', ar: 'سلبية مزرعة ليست معيار إيقاف احتياط إنفلونزا معتاد' },
      { en: 'first dose immediate shedding still high transmission risk', ar: 'أول جرعة طرح فوري ما زال خطر انتقال عال' },
      { en: 'Correct — effective treatment interval plus clinical improvement policy criteria', ar: 'صحيح — فاصل علاج فعال تحسن سريري معايير سياسة' },
      { en: 'patient request leaving does not end infectious shedding', ar: 'طلب مريض مغادرة لا ينهي طرحاً معدياً تنفسياً' },
    ],
  },
  'q-L03-016-10': {
    vignette: { en: 'Isolation supplies cart anteroom outside patient room door area.', ar: 'عربة مستلزمات عزل غرفة أمامية خارج باب غرفة مريض.' },
    optionRationales: [
      { en: 'theft concern not infection-control rationale supplies location design', ar: 'قلق سرقة ليس مبرر سيطرة عدوى تصميم موقع' },
      { en: 'supplies not spoil room; workflow contamination breaks technique', ar: 'مستلزمات لا تفسد غرفة؛ سير عمل تلوث يكسر تقنية' },
      { en: 'space saving minor; donning doffing sequence protection main', ar: 'توفير مساحة ثانوي؛ تسلسل ارتداء خلع حماية رئيسي' },
      { en: 'Correct — outside supplies prevent contaminated exits re-entries fetching', ar: 'صحيح — مستلزمات خارجية تمنع خروجات ملوثة عودات جلب' },
    ],
  },
  'q-L03-016-11': {
    vignette: { en: 'Single rooms unavailable same organism patients grouped dedicated staff.', ar: 'غرف مفردة غير متاحة مرضى كائن نفسه يجمعون طاقم مخصص.' },
    optionRationales: [
      { en: 'cohorting supplements never replaces hand hygiene between contacts', ar: 'تجميع يكمل لا يستبدل نظافة يد بين تماس أبداً' },
      { en: 'cohorting same ward area grouping, not hospital transfer', ar: 'تجميع منطقة جناح نفسها لا نقل مستشفى آخر' },
      { en: 'mixing infected uninfected defeats cohorting transmission control purpose', ar: 'خلط مصابين غير مصابين يهزم غرض تجميع سيطرة انتقال' },
      { en: 'Correct — same organism shared area single rooms unavailable', ar: 'صحيح — كائن نفسه منطقة مشتركة غرف مفردة غير متاحة' },
    ],
  },
  'q-L03-016-12': {
    vignette: { en: 'Airborne isolation door propped open convenience staff passing frequently.', ar: 'باب عزل هوائي مسند مفتوح راحة طاقم مرور متكرر.' },
    optionRationales: [
      { en: 'patient transport surgical mask source control correct practice', ar: 'نقل مريض قناع جراحي سيطرة مصدر ممارسة صحيحة' },
      { en: 'Correct — open door nuclei drift corridor undoing negative pressure', ar: 'صحيح — باب مفتوح نوى تنجرف ممر تهزم ضغطاً سلبياً' },
      { en: 'equipment cleaning between patients supports precautions infection control', ar: 'تنظيف معدات بين مرضى يدعم احتياطات سيطرة عدوى' },
      { en: 'daily precaution review appropriate discontinuation criteria assessment practice', ar: 'مراجعة احتياط يومية مناسبة تقييم معايير إيقاف ممارسة' },
    ],
  },
  // quiz-NV-L03-017 — Hand Hygiene and the Five Moments
  'q-L03-017-01': {
    vignette: { en: 'WHO hand hygiene model poster moments patient care sequence.', ar: 'ملصق نموذج نظافة يد منظمة صحة لحظات تسلسل رعاية مريض.' },
    optionRationales: [
      { en: 'seven not WHO moments model defined patient care', ar: 'سبع ليست لحظات نموذج منظمة معرفة رعاية مريض' },
      { en: 'three omits aseptic surroundings moments protection points care', ar: 'ثلاث تحذف لحظات معقمة محيط نقاط حماية رعاية' },
      { en: 'Correct — five moments before after contact aseptic surroundings', ar: 'صحيح — خمس لحظات قبل بعد تماس معقم محيط' },
      { en: 'ten exceeds defined model moments hand hygiene framework', ar: 'عشر تتجاوز لحظات نموذج معرف إطار نظافة يد' },
    ],
  },
  'q-L03-017-02': {
    vignette: { en: 'Nurse cleans hands immediately before touching next patient bedside.', ar: 'ممرضة تنظف أيدي فوراً قبل لمس مريض تال سرير.' },
    optionRationales: [
      { en: 'after contact protects nurse next patient environment transfer', ar: 'بعد تماس يحمي ممرضة مريض تال انتقال بيئة' },
      { en: 'Correct — before contact prevents nurse organisms reaching patient', ar: 'صحيح — قبل تماس يمنع كائنات ممرضة وصول مريض' },
      { en: 'after surroundings protects subsequent contact, not current patient start', ar: 'بعد محيط يحمي تماس لاحق لا بدء مريض حالي' },
      { en: 'glove removal hygiene after exposure, timing differs before', ar: 'نظافة خلع قفاز بعد تعرض توقيت يختلف قبل' },
    ],
  },
  'q-L03-017-03': {
    vignette: { en: 'Alcohol rub hands kept wet coverage thumbs fingertips drying.', ar: 'فرك كحول أيدي تبقى رطبة تغطية إبهام أطراف أصابع جفاف.' },
    optionRationales: [
      { en: 'cool feeling does not prove coverage contact time', ar: 'شعور برودة لا يثبت تغطية زمن تماس كاف' },
      { en: 'brief rub insufficient wet contact coverage all surfaces', ar: 'فرك قصير تماس رطب غير كاف تغطية كل أسطح' },
      { en: 'excessive duration unnecessary correct wet coverage technique adherence', ar: 'مدة مفرطة غير لازمة تقنية تغطية رطبة صحيحة التزام' },
      { en: 'Correct — sustained wet rub until dry full coverage', ar: 'صحيح — فرك رطب مستمر حتى جفاف تغطية كاملة' },
    ],
  },
  'q-L03-017-04': {
    vignette: { en: 'Visibly soiled hands difficile care alcohol rub choice questioned.', ar: 'أيدي متسخة ظاهراً رعاية صعبة اختيار فرك كحول يساءل.' },
    optionRationales: [
      { en: 'Correct — visible soil spores require soap water mechanical washing', ar: 'صحيح — اتساخ ظاهر أبواغ تتطلب غسل صابون ماء ميكانيكي' },
      { en: 'alcohol preferred most moments faster gentler effective hands', ar: 'كحول مفضل معظم لحظات أسرع ألطف فعال أيدي' },
      { en: 'toilet washing important but soil spores also indications', ar: 'غسل مرحاض مهم لكن اتساخ أبواغ استطبابات أيضاً' },
      { en: 'glove use alone alcohol hygiene usually sufficient afterwards', ar: 'استعمال قفاز وحده نظافة كحول كافية عادة بعدها' },
    ],
  },
  'q-L03-017-05': {
    vignette: { en: 'Gloves blood pressure measurement hand hygiene before after removal.', ar: 'قفازات قياس ضغط دم نظافة يد قبل بعد خلع.' },
    optionRationales: [
      { en: 'Correct — hygiene before donning after removing gloves required', ar: 'صحيح — نظافة قبل ارتداء بعد خلع قفازات مطلوبة' },
      { en: 'micro-defects removal contamination gloves never substitute hand hygiene', ar: 'عيوب دقيقة تلوث خلع قفازات لا تستبدل نظافة يد' },
      { en: 'gown mask no splash respiratory indication blood pressure', ar: 'رداء قناع لا استطباب رش تنفسي ضغط دم' },
      { en: 'intact gloves removal still contaminates hands hygiene needed', ar: 'خلع قفازات سليمة يلوث أيدي نظافة لازمة رغم' },
    ],
  },
  'q-L03-017-06': {
    vignette: { en: 'Staff clean after patient miss bed rail pump chart.', ar: 'طاقم ينظف بعد مريض يفوت قضيب سرير مضخة مخطط.' },
    optionRationales: [
      { en: 'toilet moment personal hygiene not audited missed ward moment', ar: 'لحظة مرحاض نظافة شخصية لا لحظة جناح مدققة فائتة' },
      { en: 'first patient before-contact generally remembered shift start routine', ar: 'مريض أول قبل تماس يتذكر عادة بدء وردية روتين' },
      { en: 'Correct — after surroundings moment commonly missed clinical practice', ar: 'صحيح — لحظة بعد محيط تفوت شائعاً ممارسة سريرية' },
      { en: 'sterile procedure moment high salience usually observed carefully', ar: 'لحظة إجراء معقم بروز عال تلاحظ عادة بعناية' },
    ],
  },
  'q-L03-017-07': {
    vignette: { en: 'Hands washed thoroughly drying paper towel tap turned off.', ar: 'أيدي مغسولة جيداً تجفيف منشفة ورق صنبور يغلق بها.' },
    optionRationales: [
      { en: 'soap residue minor; moisture organism transfer growth main', ar: 'بقايا صابون ثانوية؛ رطوبة نقل كائن نمو رئيسي' },
      { en: 'Correct — wet hands transfer organisms support microbial growth', ar: 'صحيح — أيدي رطبة تنقل كائنات تدعم نمواً ميكروبياً' },
      { en: 'towel tearing irrelevant infection control drying rationale practice', ar: 'تمزق منشفة غير مهم مبرر تجفيف سيطرة عدوى' },
      { en: 'comfort secondary transfer reduction barrier skin protection purpose', ar: 'راحة ثانوية تقليل نقل حماية حاجز جلد غرض' },
    ],
  },
  'q-L03-017-08': {
    vignette: { en: 'Empty dispensers workload spikes hand hygiene compliance falls ward.', ar: 'موزعات فارغة ذروات عبء عمل امتثال نظافة يد ينخفض جناح.' },
    optionRationales: [
      { en: 'knowledge generally present access time barriers dominate practice', ar: 'معرفة موجودة عموماً حواجز وصول وقت تهيمن ممارسة' },
      { en: 'Correct — empty dispensers high workload practical compliance barriers', ar: 'صحيح — موزعات فارغة عبء عال حواجز امتثال عملية' },
      { en: 'more sinks improve access, not cause poor compliance', ar: 'أحواض أكثر تحسن وصولاً لا تسبب امتثالاً ضعيفاً' },
      { en: 'alcohol availability supports compliance gentler faster hand hygiene', ar: 'توفر كحول يدعم امتثالاً نظافة يد ألطف أسرع' },
    ],
  },
  'q-L03-017-09': {
    vignette: { en: 'Catheter bag emptied then intravenous infusion adjustment needed immediately.', ar: 'كيس قسطرة فرغ ثم تعديل تسريب وريدي لازم فوراً مريض.' },
    optionRationales: [
      { en: 'Correct — remove gloves hand hygiene before clean infusion', ar: 'صحيح — اخلع قفازات نظافة يد قبل تسريب نظيف' },
      { en: 'glove change alone hands contaminated removal dirty task', ar: 'تغيير قفاز وحده أيدي ملوثة خلع مهمة قذرة' },
      { en: 'wiping gloves alcohol inadequate decontamination dirty clean transition', ar: 'مسح قفازات كحول إزالة تلوث غير كافية انتقال قذر نظيف' },
      { en: 'worn gloves contaminated bag organisms transfer infusion equipment', ar: 'قفازات ملبوسة كيس ملوث كائنات تنقل معدات تسريب' },
    ],
  },
  'q-L03-017-10': {
    vignette: { en: 'Rings long artificial nails chipped polish clinical hand hygiene.', ar: 'خواتم أظافر طويلة صناعية طلاء متقشر نظافة يد سريرية.' },
    optionRationales: [
      { en: 'watches also removed bare-below-elbow; rings nails matter', ar: 'ساعات تزال أيضاً عار أسفل كوع؛ خواتم أظافر تهم' },
      { en: 'jewellery nail edges harbour organisms survive alcohol rub', ar: 'مجوهرات حواف أظافر تأوي كائنات تنجو فرك كحول' },
      { en: 'artificial nails prohibited clinical areas organism harbourage risk', ar: 'أظافر صناعية ممنوعة مناطق سريرية خطر إيواء كائنات' },
      { en: 'Correct — rings long nails polish harbour organisms reduce effectiveness', ar: 'صحيح — خواتم أظافر طويلة طلاء تأوي كائنات تقلل فعالية' },
    ],
  },
  'q-L03-017-11': {
    vignette: { en: 'Body fluid disposal handwash sink splash tap surrounding area.', ar: 'تخلص سائل جسم حوض غسل يد رش صنبور منطقة محيطة.' },
    optionRationales: [
      { en: 'dispenser damage not infection rationale sink separation purpose', ar: 'ضرر موزع ليس مبرر عدوى فصل حوض غرض' },
      { en: 'blockage plumbing issue secondary contamination splash infection risk', ar: 'انسداد سباكة قضية ثانوية تلوث رش خطر عدوى' },
      { en: 'Correct — splashes contaminate handwash area tap clean hands', ar: 'صحيح — رش يلوث منطقة غسل يد صنبور أيدي نظيفة' },
      { en: 'infection contamination designated sluice disposal, not cleaning only', ar: 'تلوث عدوى تخلص مصرف مخصص لا تنظيف فقط' },
    ],
  },
  'q-L03-017-12': {
    vignette: { en: 'Ward audit feedback hand hygiene compliance trend improves months.', ar: 'تدقيق جناح تغذية راجعة اتجاه امتثال نظافة يد يتحسن شهوراً.' },
    optionRationales: [
      { en: 'public punishment concealment culture, not sustained behaviour improvement', ar: 'عقاب علني ثقافة إخفاء لا تحسن سلوك مستدام' },
      { en: 'single induction session effect decays without feedback reinforcement', ar: 'جلسة تعريف واحدة أثر يضمحل دون تغذية تعزيز' },
      { en: 'posters alone weak access feedback behaviour change intervention', ar: 'ملصقات وحدها ضعيفة وصول تغذية تدخل تغيير سلوك' },
      { en: 'Correct — regular audit non-punitive feedback reliably improves compliance', ar: 'صحيح — تدقيق منتظم تغذية غير عقابية يحسن امتثالاً موثوقاً' },
    ],
  },
  // quiz-NV-L03-018 — Personal Protective Equipment
  'q-L03-018-01': {
    vignette: { en: 'Wound irrigation splash risk conjunctiva mucous membrane portal entry.', ar: 'خطر رش ري جرح ملتحمة غشاء مخاطي بوابة دخول.' },
    optionRationales: [
      { en: 'gown clothing barrier, eyes splash exposure remains unprotected', ar: 'رداء حاجز ملابس عيون تعرض رش تبقى غير محمية' },
      { en: 'surgical mask nose mouth, conjunctiva exposed splash droplets', ar: 'قناع جراحي أنف فم ملتحمة معرضة رذاذ رش' },
      { en: 'gloves hands only, facial mucous membranes remain exposed', ar: 'قفازات أيدي فقط أغشية مخاطية وجه تبقى معرضة' },
      { en: 'Correct — goggles face shield protect conjunctiva splash exposure', ar: 'صحيح — نظارات درع وجه تحمي ملتحمة تعرض رش' },
    ],
  },
  'q-L03-018-02': {
    vignette: { en: 'Donning PPE isolation room gown mask eye gloves sequence.', ar: 'ارتداء معدات وقاية غرفة عزل رداء قناع عين قفازات تسلسل.' },
    optionRationales: [
      { en: 'gloves before gown cuffs coverage sequence incorrect donning', ar: 'قفازات قبل أكمام رداء تغطية تسلسل ارتداء خاطئ' },
      { en: 'gloves first contaminated donning other items sequence wrong', ar: 'قفازات أولاً تلوث ارتداء عناصر أخرى تسلسل خاطئ' },
      { en: 'Correct — hand hygiene gown mask eye protection gloves last', ar: 'صحيح — نظافة يد رداء قناع حماية عين قفازات أخيراً' },
      { en: 'gloves before mask eye contaminates facial protection donning', ar: 'قفازات قبل قناع عين تلوث حماية وجه ارتداء' },
    ],
  },
  'q-L03-018-03': {
    vignette: { en: 'Doffing contaminated PPE gloves most contaminated item removal sequence.', ar: 'خلع معدات ملوثة قفازات عنصر أكثر تلوثاً تسلسل إزالة آمن.' },
    optionRationales: [
      { en: 'Correct — gloves removed first followed hand hygiene doffing', ar: 'صحيح — قفازات تزال أولاً تليها نظافة يد خلع' },
      { en: 'mask last protects face removing other contaminated items', ar: 'قناع أخيراً يحمي وجهاً إزالة عناصر ملوثة أخرى' },
      { en: 'gown after gloves hand hygiene sequence contamination control', ar: 'رداء بعد قفازات نظافة يد تسلسل سيطرة تلوث' },
      { en: 'eye protection after gloves gown, straps handling carefully', ar: 'حماية عين بعد قفازات رداء تعامل أشرطة بعناية' },
    ],
  },
  'q-L03-018-04': {
    vignette: { en: 'Used surgical mask front contaminated respiratory secretions removal technique.', ar: 'قناع جراحي مستعمل أمام ملوث إفرازات تنفسية تقنية إزالة آمنة.' },
    optionRationales: [
      { en: 'cutting straps unnecessary scissors contamination handling mask front', ar: 'قطع أشرطة مقص غير لازم تلوث تعامل أمام قناع' },
      { en: 'pinching front transfers secretions hands self-contamination risk removal', ar: 'قرص أمام ينقل إفرازات أيدي خطر تلوث ذاتي إزالة' },
      { en: 'chin hanging mask contaminates clothing neck repositioning exposure', ar: 'قناع معلق ذقن يلوث ملابس رقبة إعادة وضع تعرض' },
      { en: 'Correct — remove straps only avoid touching contaminated front', ar: 'صحيح — أزل أشرطة فقط تجنب لمس أمام ملوث' },
    ],
  },
  'q-L03-018-05': {
    vignette: { en: 'Beard breaks respirator edge seal airborne isolation care entry.', ar: 'لحية تكسر ختم حافة كمامة دخول رعاية عزل هوائي.' },
    optionRationales: [
      { en: 'duration wear alone seal fit maintained checked properly', ar: 'مدة لبس وحدها ختم ملاءمة يحافظ يفحص صحيحاً' },
      { en: 'Correct — facial hair seal leak unfiltered air bypass', ar: 'صحيح — شعر وجه تسرب ختم هواء غير مفلتر تجاوز' },
      { en: 'glasses over respirator generally seal remains skin contact', ar: 'نظارات فوق كمامة ختم يبقى تماس جلد عموماً' },
      { en: 'small nose correct size moulding seal fit check', ar: 'أنف صغير مقاس صحيح تشكيل ختم فحص ملاءمة' },
    ],
  },
  'q-L03-018-06': {
    vignette: { en: 'Isolation patient feels stigmatised gown mask nurse explanation dignity.', ar: 'مريض عزل يشعر وصمة رداء قناع شرح ممرضة كرامة.' },
    optionRationales: [
      { en: 'policy dismissal subject change leaves stigma cooperation harm', ar: 'رفض سياسة تغيير موضوع يترك وصمة ضرر تعاون' },
      { en: 'Correct — explain protects both not dirty avoided person', ar: 'صحيح — اشرح يحمي كليهما ليس قذراً شخصاً متجنباً' },
      { en: 'do not worry dismissive anxiety dignity explanation needed', ar: 'لا تقلق رفض قلق كرامة شرح لازم مريض' },
      { en: 'infectious dangerous language stigmatising frightening cooperation undermined trust', ar: 'لغة معد خطير واصمة مخيفة تعاون يقوض ثقة' },
    ],
  },
  'q-L03-018-07': {
    vignette: { en: 'Needlestick through glove blood volume reduced penetration still occurs.', ar: 'وخز إبرة عبر قفاز حجم دم منخفض اختراق يحدث رغم.' },
    optionRationales: [
      { en: 'double gloves still penetrated needle sharps injury prevention', ar: 'قفازات مزدوجة تخترق إبرة وقاية إصابة أدوات حادة' },
      { en: 'complete protection false needle easily penetrates glove material', ar: 'حماية كاملة خطأ إبرة تخترق مادة قفاز بسهولة' },
      { en: 'Correct — gloves reduce blood volume not prevent penetration', ar: 'صحيح — قفازات تقلل حجم دم لا تمنع اختراقاً' },
      { en: 'latex material penetrated sharps safe handling real protection', ar: 'مادة لاتكس تخترق أدوات تعامل آمن حماية حقيقية' },
    ],
  },
  'q-L03-018-08': {
    vignette: { en: 'Eye protection cleaned disinfected stored designated container reuse policy.', ar: 'حماية عين تنظف تطهر تخزن وعاء مخصص سياسة إعادة استعمال.' },
    optionRationales: [
      { en: 'surgical mask single-use contaminated front disposal after removal', ar: 'قناع جراحي استعمال واحد أمام ملوث تخلص بعد خلع' },
      { en: 'Correct — goggles face shield reusable after policy reprocessing', ar: 'صحيح — نظارات درع وجه قابلة إعادة بعد معالجة سياسة' },
      { en: 'examination gloves single-use contamination removal disposal hand hygiene', ar: 'قفازات فحص استعمال واحد تلوث خلع تخلص نظافة يد' },
      { en: 'disposable gown single-use change patients soiling contamination control', ar: 'رداء قابل تخلص استعمال واحد تغيير مرضى اتساخ سيطرة' },
    ],
  },
  'q-L03-018-09': {
    vignette: { en: 'Respirator shortage aerosol procedures airborne patients prioritised supply allocation.', ar: 'نقص كمامات إجراءات رذاذ مرضى هوائيون أولوية تخصيص إمداد نادر.' },
    optionRationales: [
      { en: 'clerical desk no airborne patient exposure respirator need', ar: 'مكتب كتابي لا تعرض مريض هوائي حاجة كمامة' },
      { en: 'routine blood pressure droplet contact surgical mask usually', ar: 'ضغط دم روتيني تماس رذاذ قناع جراحي عادة' },
      { en: 'Correct — aerosol generating airborne care highest exposure priority', ar: 'صحيح — توليد رذاذ رعاية هوائية أعلى أولوية تعرض' },
      { en: 'ward kitchen no airborne infection exposure respirator indication', ar: 'مطبخ جناح لا تعرض عدوى هوائية استطباب كمامة' },
    ],
  },
  'q-L03-018-10': {
    vignette: { en: 'Same gown several patients close contact contamination transfer environment.', ar: 'رداء نفسه مرضى عدة تماس قريب نقل تلوث بيئة جناح.' },
    optionRationales: [
      { en: 'Correct — contaminated gown transfers organisms patients environment surfaces', ar: 'صحيح — رداء ملوث ينقل كائنات مرضى أسطح بيئة' },
      { en: 'appearance minor cross-contamination infection risk central gown reuse', ar: 'مظهر ثانوي تلوث متبادل خطر عدوى مركزي إعادة رداء' },
      { en: 'reuse contamination accumulation, gown strength irrelevant protection failure', ar: 'إعادة تراكم تلوث قوة رداء غير مهمة فشل حماية' },
      { en: 'gloves still exposure indicated gown reuse contamination persists', ar: 'قفازات ما زالت تعرض مستطب تلوث إعادة رداء يستمر' },
    ],
  },
  'q-L03-018-11': {
    vignette: { en: 'Prolonged gloves occlusion sweat washing dermatitis skin barrier damage.', ar: 'قفازات مطولة انسداد عرق غسل التهاب جلد ضرر حاجز جلد.' },
    optionRationales: [
      { en: 'Correct — occlusion sweat repeated washing break skin barrier', ar: 'صحيح — انسداد عرق غسل متكرر يكسر حاجز جلد' },
      { en: 'gloves no antibiotics; moisture friction washing dermatitis mechanism', ar: 'قفازات لا مضادات؛ رطوبة احتكاك غسل آلية التهاب جلد' },
      { en: 'sweat trapped inside glove, not absorbed air moisture', ar: 'عرق محبوس داخل قفاز لا رطوبة هواء ممتصة' },
      { en: 'damaged skin portal entry painful hygiene compliance falls', ar: 'جلد متضرر بوابة دخول نظافة مؤلمة امتثال ينخفض' },
    ],
  },
  'q-L03-018-12': {
    vignette: { en: 'Surgical mask droplet protection airborne nuclei seal bypass particles.', ar: 'قناع جراحي حماية رذاذ نوى هوائية ختم تجاوز جسيمات دقيقة.' },
    optionRationales: [
      { en: 'mask changed soiled moist damaged between patients policy', ar: 'قناع يغير متسخ رطب متضرر بين مرضى سياسة' },
      { en: 'surgical mask loose seal not fitted respirator equivalence', ar: 'قناع جراحي ختم فضفاض لا معادلة كمامة محكمة' },
      { en: 'neck hanging contaminates clothing mask front secretions transfer', ar: 'تعليق رقبة يلوث ملابس أمام قناع نقل إفرازات' },
      { en: 'Correct — droplets blocked airborne nuclei bypass loose seal', ar: 'صحيح — رذاذ يحجب نوى هوائية تتجاوز ختم فضفاض' },
    ],
  },
  // quiz-NV-L03-019 — Principles of Asepsis and the Sterile Field
  'q-L03-019-01': {
    vignette: { en: 'Urinary catheterisation enters sterile cavity breaches body barrier procedure.', ar: 'قسطرة بولية تدخل تجويفاً معقماً تكسر حاجز جسم إجراء غازي.' },
    optionRationales: [
      { en: 'mouth care clean technique mucous membrane routine assistance', ar: 'عناية فم تقنية نظيفة غشاء مخاطي مساعدة روتينية' },
      { en: 'occupied bed making clean technique environmental linen handling', ar: 'صنع سرير مشغول تقنية نظيفة تعامل بياضات بيئة' },
      { en: 'feeding clean technique gastrointestinal tract not sterile cavity', ar: 'إطعام تقنية نظيفة جهاز هضمي لا تجويف معقم' },
      { en: 'Correct — catheter insertion surgical asepsis sterile cavity entry', ar: 'صحيح — إدخال قسطرة تعقيم جراحي دخول تجويف معقم' },
    ],
  },
  'q-L03-019-02': {
    vignette: { en: 'Sterile field waist height view items below considered contaminated.', ar: 'مجال معقم ارتفاع خصر نظر عناصر أسفل تعتبر ملوثة.' },
    optionRationales: [
      { en: 'above head awkward visibility contamination dropping items field', ar: 'فوق رأس رؤية محرجة تلوث سقوط عناصر مجال' },
      { en: 'below knees unseen unsterile areas contamination sterile items', ar: 'أسفل ركب مناطق غير معقمة غير مرئية تلوث عناصر' },
      { en: 'Correct — waist level visible sterile field maintained safely', ar: 'صحيح — مستوى خصر مجال معقم مرئي يحافظ بأمان' },
      { en: 'large drape height visibility contamination rules still apply', ar: 'غطاء كبير ارتفاع رؤية قواعد تلوث تنطبق رغم' },
    ],
  },
  'q-L03-019-03': {
    vignette: { en: 'Sterile glove touches drape edge beyond top sterile surface.', ar: 'قفاز معقم يلمس حافة غطاء بعد سطح معقم علوي.' },
    optionRationales: [
      { en: 'turning glove inside out does not restore sterility', ar: 'قلب قفاز داخل خارج لا يستعيد تعقيماً أبداً' },
      { en: 'drape edges unsterile only top surface sterile field', ar: 'حواف غطاء غير معقمة سطح علوي فقط مجال معقم' },
      { en: 'alcohol wiping glove unreliable sterility chemical damage material', ar: 'مسح قفاز كحول تعقيم غير موثوق ضرر كيميائي مادة' },
      { en: 'Correct — edge contact contaminates glove replace sterile glove', ar: 'صحيح — تماس حافة يلوث قفازاً استبدل قفازاً معقماً' },
    ],
  },
  'q-L03-019-04': {
    vignette: { en: 'Sterile items dropped packaging field reaching shaking early setup risks.', ar: 'عناصر معقمة تسقط تغليف مجال وصول هز إعداد مبكر مخاطر.' },
    optionRationales: [
      { en: 'reaching across field clothing arms contaminate sterile surface', ar: 'وصول عبر مجال ملابس ذراعان تلوث سطحاً معقماً' },
      { en: 'Correct — dropping packaged items avoids wrapper field contact', ar: 'صحيح — إسقاط عناصر مغلفة يتجنب تماس غلاف مجال' },
      { en: 'shaking drape air currents organisms settle sterile field', ar: 'هز غطاء تيارات هواء كائنات تستقر مجال معقم' },
      { en: 'early unattended field contamination exposure procedure starts later', ar: 'مجال مبكر غير مراقب تعرض تلوث إجراء يبدأ لاحقاً' },
    ],
  },
  'q-L03-019-05': {
    vignette: { en: 'Talking coughing over open sterile field droplets settle surface.', ar: 'كلام سعال فوق مجال معقم مفتوح رذاذ يستقر سطحاً.' },
    optionRationales: [
      { en: 'patient disturbance secondary droplet organism contamination field risk', ar: 'إزعاج مريض ثانوي تلوث كائن رذاذ خطر مجال' },
      { en: 'Correct — mouth droplets carry organisms onto sterile field', ar: 'صحيح — رذاذ فم يحمل كائنات مجال معقم مفتوح' },
      { en: 'drape drying irrelevant droplet contamination sterile field principle', ar: 'جفاف غطاء غير مهم تلوث رذاذ مبدأ مجال معقم' },
      { en: 'sterility date packaging, talking contamination field contents risk', ar: 'تاريخ تعقيم تغليف كلام تلوث محتويات مجال خطر' },
    ],
  },
  'q-L03-019-06': {
    vignette: { en: 'Sterile pack wrapper small tear moisture damaged seal discovered.', ar: 'غلاف حزمة معقمة تمزق صغير رطوبة ختم متضرر يكتشف.' },
    optionRationales: [
      { en: 'tape tear cannot restore sterile barrier pack integrity', ar: 'شريط تمزق لا يستعيد سلامة حاجز حزمة معقم' },
      { en: 'small tear still barrier breach contents considered unsterile', ar: 'تمزق صغير كسر حاجز محتويات تعتبر غير معقمة' },
      { en: 'Correct — torn wrapper pack unused obtain new sterile pack', ar: 'صحيح — حزمة غلاف ممزق لا تستعمل احصل حزمة معقمة جديدة' },
      { en: 'wound size irrelevant sterile barrier integrity pack requirement', ar: 'حجم جرح غير مهم سلامة حاجز معقم متطلب حزمة' },
    ],
  },
  'q-L03-019-07': {
    vignette: { en: 'Patient coughs toward sterile field dressing procedure bedside setup.', ar: 'مريض يسعل نحو مجال معقم إجراء ضمادة إعداد سرير.' },
    optionRationales: [
      { en: 'Correct — cough projects droplets across sterile field surface', ar: 'صحيح — سعال يقذف رذاذاً عبر سطح مجال معقم' },
      { en: 'still hands sides avoid field contact contamination risk', ar: 'أيدي ساكنة جوانب تتجنب تماس مجال خطر تلوث' },
      { en: 'question talking droplets less forceful cough projection field', ar: 'سؤال كلام رذاذ أقل قوة قذف سعال مجال' },
      { en: 'closed eyes no droplet contact sterile field contamination', ar: 'عيون مغلقة لا تماس رذاذ تلوث مجال معقم' },
    ],
  },
  'q-L03-019-08': {
    vignette: { en: 'Sterile solution poured bottle lip container field drip contamination.', ar: 'محلول معقم يصب شفة قارورة وعاء مجال تلوث قطرات.' },
    optionRationales: [
      { en: 'bare-hand recapping contaminates bottle lip sterile solution contents', ar: 'إعادة غطاء يد عارية تلوث شفة قارورة محتويات محلول' },
      { en: 'bottle over field drips unsterile exterior fall field', ar: 'قارورة فوق مجال قطرات خارج غير معقم تسقط مجالاً' },
      { en: 'bottle touching sterile container contaminates container rim contents', ar: 'قارورة تلمس وعاء معقم تلوث حافة وعاء محتويات' },
      { en: 'Correct — lip away field bottle not over field', ar: 'صحيح — شفة بعيد مجال قارورة ليست فوق مجال' },
    ],
  },
  'q-L03-019-09': {
    vignette: { en: 'Sterile drape becomes wet moisture wicks organisms surface below.', ar: 'غطاء معقم يبتل رطوبة تسحب كائنات سطح أسفل غطاء.' },
    optionRationales: [
      { en: 'Correct — wet field contaminated stop restart sterile procedure', ar: 'صحيح — مجال مبلل ملوث أوقف أعد إجراء معقم' },
      { en: 'blanket request comfort dignity not sterility breach itself', ar: 'طلب بطانية راحة كرامة لا كسر تعقيم نفسه' },
      { en: 'glove change correct response contamination maintains sterile technique', ar: 'تغيير قفاز استجابة صحيحة تلوث يحافظ تقنية معقمة' },
      { en: 'dim light visibility issue not field sterility contamination', ar: 'ضوء خافت قضية رؤية لا تلوث تعقيم مجال' },
    ],
  },
  'q-L03-019-10': {
    vignette: { en: 'Equipment gathered patient prepared before opening sterile field drape.', ar: 'معدات تجمع مريض يحضر قبل فتح غطاء مجال معقم.' },
    optionRationales: [
      { en: 'sterility date packaging unaffected preparation order field opening', ar: 'تاريخ تعقيم تغليف لا يتأثر ترتيب تحضير فتح مجال' },
      { en: 'drape warmth irrelevant sterile field contamination dignity timing', ar: 'دفء غطاء غير مهم تلوث مجال كرامة توقيت إجراء' },
      { en: 'Correct — patient not exposed unattended field gathering equipment', ar: 'صحيح — مريض لا يعرض مجال غير مراقب جمع معدات' },
      { en: 'sterile gloves single procedure reuse contamination infection risk', ar: 'قفازات معقمة إجراء واحد إعادة تلوث خطر عدوى' },
    ],
  },
  'q-L03-019-11': {
    vignette: { en: 'Injections catheterisation wound care invasive procedures ward sterile technique.', ar: 'حقن قسطرة عناية جرح إجراءات غازية جناح تقنية معقمة مطلوبة.' },
    optionRationales: [
      { en: 'Correct — barrier broken sterile technique wherever procedure occurs', ar: 'صحيح — حاجز مكسور تقنية معقمة حيثما إجراء يحدث' },
      { en: 'clean technique reduces organisms spores not reliably removed', ar: 'تقنية نظيفة تقلل كائنات أبواغ لا تزال موثوقاً' },
      { en: 'clean sterile indications differ barrier breach infection risk', ar: 'استطبابات نظيف معقم تختلف كسر حاجز خطر عدوى' },
      { en: 'ward invasive procedures also sterile technique theatre only false', ar: 'إجراءات جناح غازية تقنية معقمة أيضاً مسرح فقط خطأ' },
    ],
  },
  'q-L03-019-12': {
    vignette: { en: 'Dropped instrument sterility uncertain looks clean procedure field setup.', ar: 'أداة ساقطة تعقيم غير مؤكد تبدو نظيفة إعداد مجال إجراء.' },
    optionRationales: [
      { en: 'clean appearance cannot prove sterility dropped instrument contamination', ar: 'مظهر نظيف لا يثبت تعقيم تلوث أداة ساقطة' },
      { en: 'Correct — doubt treated contamination replace instrument sterile field', ar: 'صحيح — شك يعامل تلوثاً استبدل أداة مجال معقم' },
      { en: 'sterile water rinse does not resterilise dropped instrument', ar: 'شطف ماء معقم لا يعيد تعقيم أداة ساقطة' },
      { en: 'patient opinion cannot determine instrument sterility safety standard', ar: 'رأي مريض لا يحدد معيار سلامة تعقيم أداة' },
    ],
  },
  // quiz-NV-L03-020 — Sterile Technique for Invasive Procedures
  'q-L03-020-01': {
    vignette: { en: 'Surgical wound cleaned least contaminated outward new swab stroke.', ar: 'جرح جراحي ينظف أقل تلوثاً خارجاً مسحة جديدة ضربة تنظيف.' },
    optionRationales: [
      { en: 'edges inward drags skin organisms into wound centre', ar: 'حواف داخلياً تجر كائنات جلد مركز جرح مصاب' },
      { en: 'Correct — cleanest outward prevents dragging organisms wound interior', ar: 'صحيح — أنظف خارجاً يمنع جر كائنات داخل جرح' },
      { en: 'dirtiest cleanest spreads contamination wound healing tissue area', ar: 'أقذر أنظف ينشر تلوثاً منطقة نسيج شفاء جرح' },
      { en: 'random circles recontaminate cleaned areas swab stroke direction', ar: 'دوائر عشوائية تعيد تلوث مناطق منظفة اتجاه ضربة مسحة' },
    ],
  },
  'q-L03-020-02': {
    vignette: { en: 'Antiseptic skin cannulation allowed dry kill time stinging reduction.', ar: 'مطهر جلد قنية يسمح يجف زمن قتل تقليل لسع إدخال.' },
    optionRationales: [
      { en: 'skin colour change irrelevant antiseptic kill contact time', ar: 'تغير لون جلد غير مهم زمن تماس قتل مطهر' },
      { en: 'Correct — drying completes organism kill prevents insertion stinging', ar: 'صحيح — جفاف يكمل قتل كائن يمنع لسع إدخال' },
      { en: 'needle bending technique force, antiseptic drying unrelated mechanical', ar: 'انحناء إبرة تقنية قوة جفاف مطهر لا يرتبط ميكانيكياً' },
      { en: 'gloves exposure precaution still indicated cannulation blood contact', ar: 'قفازات احتياط تعرض مستطبة قنية تماس دم رغم' },
    ],
  },
  'q-L03-020-03': {
    vignette: { en: 'Old heavily contaminated dressing removal clean gloves hand hygiene afterwards.', ar: 'إزالة ضمادة قديمة ملوثة بشدة قفازات نظيفة نظافة يد بعدها.' },
    optionRationales: [
      { en: 'Correct — clean examination gloves remove contaminated old dressing', ar: 'صحيح — قفازات فحص نظيفة تزيل ضمادة قديمة ملوثة' },
      { en: 'sterile gloves wasted removal then contaminated wound application', ar: 'قفازات معقمة مهدرة إزالة ثم ملوثة تطبيق جرح' },
      { en: 'bare hands dressing organisms blood fluid exposure contamination', ar: 'أيدي عارية كائنات ضمادة تعرض دم سائل تلوث' },
      { en: 'utility gloves cleaning tasks dexterity fit wound care', ar: 'قفازات خدمة مهام تنظيف براعة ملاءمة عناية جرح' },
    ],
  },
  'q-L03-020-04': {
    vignette: { en: 'Deep wound packing drainage escape tissue pressure damage healing base.', ar: 'حشو جرح عميق هروب تصريف ضرر ضغط نسيج شفاء قاعدة.' },
    optionRationales: [
      { en: 'packing indicated deep cavity dead space drainage management', ar: 'حشو مستطب تجويف عميق مساحة ميتة إدارة تصريف' },
      { en: 'tight packing compresses tissue blocks drainage pressure necrosis', ar: 'حشو ضيق يضغط نسيجاً يحجب تصريفاً نخر ضغط' },
      { en: 'surface-only packing closes top cavity abscess healing trapped', ar: 'حشو سطح فقط يغلق أعلى تجويف خراج شفاء محبوس' },
      { en: 'Correct — loose packing drainage escape tissue undamaged healing', ar: 'صحيح — حشو رخو هروب تصريف نسيج غير متضرر شفاء' },
    ],
  },
  'q-L03-020-05': {
    vignette: { en: 'Cannula site redness swelling pain discharge phlebitis infection signs.', ar: 'موقع قنية احمرار تورم ألم إفراز علامات التهاب وريد عدوى.' },
    optionRationales: [
      { en: 'visible vein normal anatomy not phlebitis infection sign', ar: 'وريد ظاهر تشريح طبيعي لا علامة التهاب عدوى' },
      { en: 'dry dressing reassuring site inspection no immediate report', ar: 'ضمادة جافة مطمئنة فحص موقع لا إبلاغ فوري' },
      { en: 'Correct — redness swelling pain possible phlebitis infection report immediately', ar: 'صحيح — احمرار تورم ألم التهاب عدوى محتمل أبلغ فوراً' },
      { en: 'sleepiness systemic assessment unrelated local cannula site signs', ar: 'نعاس تقييم جهازي لا يرتبط علامات موقع قنية موضعية' },
    ],
  },
  'q-L03-020-06': {
    vignette: { en: 'Catheterisation patient pale sweaty vagal response assessment airway circulation.', ar: 'قسطرة مريض شاحب متعرق استجابة مبهمة تقييم هواء دورة دموية.' },
    optionRationales: [
      { en: 'Correct — stop maintain field assess patient call help needed', ar: 'صحيح — أوقف حافظ مجال قيم مريضاً اطلب مساعدة لازمة' },
      { en: 'continuing quickly worsens vagal collapse patient safety risk', ar: 'استمرار بسرعة يفاقم انهيار مبهم خطر سلامة مريض' },
      { en: 'oral fluids aspiration faint patient assessment before intake', ar: 'سوائل فم شفط مريض إغماء تقييم قبل تناول' },
      { en: 'leaving room unattended pale patient sterile field abandonment', ar: 'مغادرة غرفة مريض شاحب غير مراقب ترك مجال معقم' },
    ],
  },
  'q-L03-020-07': {
    vignette: { en: 'Second nurse opens packaging sterile operator touches field only.', ar: 'ممرضة ثانية تفتح تغليف مشغل معقم يلمس مجالاً فقط إجراء.' },
    optionRationales: [
      { en: 'helper holding field leaving unattended contamination visibility loss', ar: 'مساعد يمسك مجال مغادرة غير مراقب تلوث فقد رؤية' },
      { en: 'shared sterile field two operators contamination accountability confusion', ar: 'مجال معقم مشترك مشغلان تلوث مساءلة ارتباك إجرائي' },
      { en: 'bare hands drape directly contaminate sterile field surface', ar: 'أيدي عارية غطاء مباشرة تلوث سطح مجال معقم' },
      { en: 'Correct — helper opens wrappers gloved nurse touches field', ar: 'صحيح — مساعد يفتح أغلفة ممرضة مقفزة تلمس مجالاً' },
    ],
  },
  'q-L03-020-08': {
    vignette: { en: 'Used sharps bedside procedure immediate rigid container point use.', ar: 'أدوات حادة مستعملة إجراء سرير وعاء صلب فوري نقطة استعمال.' },
    optionRationales: [
      { en: 'clinical waste bag needle penetration handler injury risk', ar: 'كيس نفايات سريرية اختراق إبرة خطر إصابة متعامل' },
      { en: 'drape sharps injury patient staff procedure end delay', ar: 'أدوات غطاء إصابة مريض طاقم تأخير نهاية إجراء' },
      { en: 'overbed table loose sharps forgotten needlestick injury risk', ar: 'طاولة سرير أدوات سائبة منسية خطر إصابة وخز' },
      { en: 'Correct — directly sharps container bedside immediate disposal standard', ar: 'صحيح — مباشرة وعاء أدوات سرير تخلص فوري معيار' },
    ],
  },
  'q-L03-020-09': {
    vignette: { en: 'Dressing change documentation wound healing deterioration comparison next nurse.', ar: 'توثيق تغيير ضمادة شفاء جرح تدهور مقارنة ممرضة تالية رعاية.' },
    optionRationales: [
      { en: 'changed alone no size appearance drainage healing comparison', ar: 'تغيرت وحدها لا حجم مظهر تصريف مقارنة شفاء' },
      { en: 'time alone trend wound condition dressing tolerance absent', ar: 'وقت وحده اتجاه حالة جرح تحمل ضمادة غائب' },
      { en: 'Correct — size appearance drainage dressing tolerance documented comparison', ar: 'صحيح — حجم مظهر تصريف ضمادة تحمل توثق مقارنة' },
      { en: 'doctor name accountability only wound assessment details missing', ar: 'اسم طبيب مساءلة فقط تفاصيل تقييم جرح مفقودة' },
    ],
  },
  'q-L03-020-10': {
    vignette: { en: 'Peripheral cannula breaks skin enters bloodstream sterile technique required.', ar: 'قنية طرفية تكسر جلداً تدخل مجرى دم تقنية معقمة مطلوبة.' },
    optionRationales: [
      { en: 'linen changing clean technique environmental contact intact skin', ar: 'تغيير بياضات تقنية نظيفة تماس بيئة جلد سليم' },
      { en: 'bathing clean technique skin surface routine personal care', ar: 'استحمام تقنية نظيفة سطح جلد رعاية شخصية روتينية' },
      { en: 'Correct — cannulation skin bloodstream barrier sterile technique indication', ar: 'صحيح — قنية جلد مجرى دم حاجز استطباب تقنية معقمة' },
      { en: 'teeth brushing clean technique oral mucosa routine care', ar: 'فرش أسنان تقنية نظيفة مخاطية فم رعاية روتينية' },
    ],
  },
  'q-L03-020-11': {
    vignette: { en: 'Transparent cannula dressing daily site inspection phlebitis early signs.', ar: 'ضمادة قنية شفافة فحص موقع يومي علامات التهاب وريد مبكرة.' },
    optionRationales: [
      { en: 'cost secondary inspection infection detection dressing choice rationale', ar: 'تكلفة ثانوية فحص كشف عدوى مبرر اختيار ضمادة' },
      { en: 'Correct — transparent dressing inspection without removal early phlebitis', ar: 'صحيح — ضمادة شفافة فحص دون إزالة التهاب مبكر' },
      { en: 'arm warmth comfort not cannula dressing clinical purpose', ar: 'دفء ذراع راحة ليس غرضاً سريرياً ضمادة قنية' },
      { en: 'hiding puncture opaque dressing delays phlebitis sign detection', ar: 'إخفاء وخز ضمادة معتمة يؤخر كشف علامة التهاب' },
    ],
  },
  'q-L03-020-12': {
    vignette: { en: 'Sterile drape slipped below table edge unseen unsterile surfaces.', ar: 'غطاء معقم انزلق أسفل حافة طاولة أسطح غير معقمة غير مرئية.' },
    optionRationales: [
      { en: 'Correct — below table part contaminated do not use', ar: 'صحيح — جزء أسفل طاولة ملوث لا تستعمله أبداً' },
      { en: 'pulling back up contaminated part re-enters sterile field', ar: 'سحب لأعلى جزء ملوث يعيد دخول مجال معقم' },
      { en: 'taping table does not resterilise slipped drape portion', ar: 'لصق طاولة لا يعيد تعقيم جزء غطاء منزلق' },
      { en: 'clean items contaminated drape transfer organisms procedure field', ar: 'عناصر نظيفة غطاء ملوث ينقل كائنات مجال إجراء' },
    ],
  },
};
