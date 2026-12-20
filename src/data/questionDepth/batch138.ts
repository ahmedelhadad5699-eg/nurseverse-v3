/**
 * Phase 138 question depth, batch 138 — quiz-NV-L05-039 (Pre-Operative and Post-Operative Basic Care — Practice Questions), quiz-NV-L05-040 (Care of the Dying Patient — Practice Questions), quiz-NV-L05-041 (Infection Control During Invasive Procedures — Practice Questions), quiz-NV-L05-042 (Documentation of Nursing Procedures — Practice Questions), quiz-NV-L05-043 (Clinical Integration and Case Synthesis in Fundamental Nursing Practice — Practice Questions), quiz-NV-L05-044 (Fundamentals Review, Exam Preparation and Safety Synthesis — Practice Questions).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH138_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L05-039 — Pre-Operative and Post-Operative Basic Care — Practice Questions
  'q-L05-039-01': {
    vignette: { en: 'Theatre list patient site marked leg surgery safety check.', ar: 'قائمة عمليات مريض موضع معلم جراحة ساق فحص سلامة قبل تخدير عام اليوم بالمستشفى.' },
    optionRationales: [
      { en: 'fasting check prevents aspiration, not wrong-site operation selection', ar: 'فحص صيام يمنع شفطا لا اختيار موضع عملية خاطئ جراحة ساق مريض' },
      { en: 'family asking cannot replace identity procedure site confirmation', ar: 'سؤال أسرة لا يستبدل تأكيد هوية إجراء موضع عملية مريض معلم جراحيا' },
      { en: 'consent reading after surgery far too late safeguard', ar: 'قراءة موافقة بعد جراحة متأخرة جدا حماية موضع عملية مريض جراحي منوم' },
      { en: 'Correct — confirm identity, procedure and site patient and marking', ar: 'صحيح — أكد هوية وإجراء وموضعا مريض وعلامة قبل جراحة موضع محدد بأمان' },
    ],
  },
  'q-L05-039-02': {
    vignette: { en: 'Preoperative patient asks breakfast before morning theatre list operation.', ar: 'مريض قبل عملية يسأل إفطارا قبل عملية قائمة مسرح صباحية جراحة عامة منوم عنبر جراحي.' },
    optionRationales: [
      { en: 'Correct — written fasting policy prevents aspiration unnecessary dehydration balanced timing', ar: 'صحيح — سياسة صيام مكتوبة تمنع شفطا جفافا غير لازم توقيت متوازن قبل تخدير مريض' },
      { en: 'patient preference cannot override anaesthesia aspiration safety policy', ar: 'تفضيل مريض لا يتجاوز سياسة سلامة شفط تخدير قبل عملية جراحية مجدولة صباحا' },
      { en: 'ward custom may conflict current evidence fasting guidance', ar: 'عادة عنبر قد تتعارض إرشاد صيام أدلة حالية سلامة تخدير مريض عملية' },
      { en: 'surgeon memory unreliable policy written fasting instructions govern', ar: 'ذاكرة جراح غير موثوقة تعليمات صيام سياسة مكتوبة تحكم مريض قبل عملية جراحية' },
    ],
  },
  'q-L05-039-03': {
    vignette: { en: 'Recovery patient drowsy airway breathing circulation assessed first priorities.', ar: 'مريض إفاقة نعسان مجرى هواء تنفس دورة قيمت أولويات أولى بعد تخدير عام عملية جراحية.' },
    optionRationales: [
      { en: 'pain comfort important after physiological stability airway secured', ar: 'ألم راحة مهم بعد استقرار فسيولوجي تأمين مجرى هواء مريض إفاقة تخدير' },
      { en: 'Correct — airway breathing circulation first priorities recovery physiological stability', ar: 'صحيح — مجرى هواء تنفس دورة أولويات أولى إفاقة استقرار فسيولوجي مريض بعد عملية جراحية' },
      { en: 'wound dressing inspection follows airway breathing circulation stability', ar: 'فحص ضمادة جرح يتبع استقرار مجرى هواء تنفس دورة مريض إفاقة تخدير عام' },
      { en: 'discharge planning irrelevant immediate recovery airway circulation threats', ar: 'تخطيط خروج غير مرتبط تهديدات مجرى هواء دورة إفاقة فورية مريض بعد عملية' },
    ],
  },
  'q-L05-039-04': {
    vignette: { en: 'Surgical drain filling rapidly fresh blood recovery observation period.', ar: 'مصرف جراحي يمتلئ بسرعة دم حديث فترة ملاحظة إفاقة مريض عملية بطن كبرى منوم عناية جراحية.' },
    optionRationales: [
      { en: 'rapid fresh filling abnormal haemorrhage, not normal drainage', ar: 'امتلاء حديث سريع نزيف غير طبيعي ليس تصريفا طبيعيا مصرف جراحي مريض عملية' },
      { en: 'blocked drain produces little output, not rapid filling', ar: 'مصرف مسدود ينتج نتاجا قليلا لا امتلاء سريعا دم حديث جرح عملية جراحية' },
      { en: 'Correct — rapid drain blood bleeding immediate escalation observations wound check', ar: 'صحيح — دم مصرف سريع نزيف تصعيد فوري ملاحظات فحص جرح مريض عملية جراحية متدهور' },
      { en: 'infection only dismissal misses haemorrhage rapid drain filling', ar: 'رفض عدوى فقط يفوت نزيفا امتلاء مصرف سريع دم حديث مريض عملية' },
    ],
  },
  'q-L05-039-05': {
    vignette: { en: 'Warfarin patient listed surgery anticoagulation plan checked preoperative assessment.', ar: 'مريض وارفارين مدرج جراحة خطة مضاد تخثر فحصت تقييم قبل عملية جراحية مجدولة عنبر جراحي منوم.' },
    optionRationales: [
      { en: 'usual anticoagulant continuing may cause surgical bleeding complications', ar: 'متابعة مضاد تخثر معتاد قد تسبب مضاعفات نزيف جراحي عملية مريض وارفارين مدرج' },
      { en: 'stopping without order risks thrombosis prescriber plan required', ar: 'إيقاف دون أمر يخاطر بتجلط خطة واصف مطلوبة مريض وارفارين قبل جراحة مجدولة' },
      { en: 'ignoring warfarin risks bleeding thrombosis unmanaged perioperative period', ar: 'تجاهل وارفارين يخاطر بنزيف تجلط غير مدبر فترة حول عملية جراحية مريض منوم' },
      { en: 'Correct — check documented anticoagulation plan escalate if absent preoperatively', ar: 'صحيح — افحص خطة مضاد تخثر موثقة صعد إذا غائبة قبل عملية جراحية مريض وارفارين' },
    ],
  },
  'q-L05-039-06': {
    vignette: { en: 'Postoperative patient breathing exercises mobility analgesia chest complication prevention.', ar: 'مريض بعد عملية تمارين تنفس حركة مسكن منع مضاعفة صدر عنبر جراحة عامة تعافي منوم اليوم.' },
    optionRationales: [
      { en: 'Correct — deep breathing early mobility adequate analgesia prevent atelectasis', ar: 'صحيح — تنفس عميق حركة مبكرة مسكن كاف يمنع انخماص رئة مريض بعد عملية جراحية' },
      { en: 'bed rest days promotes atelectasis pneumonia venous clots', ar: 'راحة سرير أيام تعزز انخماصا التهاب رئة جلطات وريدية مريض بعد عملية جراحية' },
      { en: 'fluid restriction dehydrates secretions thickens chest infection risk', ar: 'تقييد سوائل يجفف إفرازات يسمك خطر عدوى صدر مريض بعد عملية جراحية منوم' },
      { en: 'flat positioning reduces lung expansion secretion clearance effectiveness', ar: 'وضع مسطح يقلل توسع رئة فعالية تصفية إفرازات مريض بعد عملية جراحية مؤلمة' },
    ],
  },
  'q-L05-039-07': {
    vignette: { en: 'No urine six hours after surgery bladder discomfort rising.', ar: 'لا بول ست ساعات بعد عملية انزعاج مثانة متزايد مريض عنبر جراحي تعافي منوم اليوم مساء.' },
    optionRationales: [
      { en: 'waiting next day prolongs retention bladder overdistension injury', ar: 'انتظار يوم تال يطيل احتباسا إصابة فرط تمدد مثانة مريض بعد عملية جراحية' },
      { en: 'Correct — assess retention scan escalate ordered postoperative urinary retention', ar: 'صحيح — قيم احتباسا امسح صعد مأمور احتباس بول بعد عملية جراحية مريض متألم مثانة' },
      { en: 'fluid restriction worsens dehydration without relieving bladder retention', ar: 'تقييد سوائل يزيد جفافا دون تخفيف احتباس مثانة مريض بعد عملية جراحية منوم' },
      { en: 'diuretic adds urine obstructed retained bladder worsening distension', ar: 'مدر بول يضيف بولا مثانة محتبسة مسدودة يزيد انتفاخ ألم مريض عملية جراحية' },
    ],
  },
  'q-L05-039-08': {
    vignette: { en: 'Early mobilisation postoperative patient sitting walking short corridor distances.', ar: 'تحريك مبكر مريض بعد عملية جلوس مشي مسافات ممر قصيرة عنبر جراحة تعافي منوم اليوم صباحا.' },
    optionRationales: [
      { en: 'staff time saving not clinical mobilisation recovery purpose', ar: 'توفير وقت طاقم ليس غرض تحريك سريري تعافي مريض بعد عملية جراحية كبرى' },
      { en: 'analgesia need may rise initially mobility pain movement', ar: 'حاجة مسكن قد ترتفع أولا حركة ألم تحرك مريض بعد عملية جراحية حديثة' },
      { en: 'Correct — mobility reduces clots pneumonia ileus speeds recovery overall', ar: 'صحيح — حركة تقلل جلطات التهاب رئة علوصا تسرع تعافي مريض بعد عملية جراحية عموما' },
      { en: 'all complications prevention overclaim mobilisation reduces several risks', ar: 'منع كل مضاعفات ادعاء مبالغ حركة تقلل مخاطر عدة مريض بعد عملية جراحية' },
    ],
  },
  'q-L05-039-09': {
    vignette: { en: 'Drowsy postoperative patient saturation low opioid anaesthesia residual effects.', ar: 'مريض بعد عملية نعسان تشبع منخفض آثار أفيوني تخدير متبقية عنبر إفاقة جراحية منوم مراقبة مستمرة اليوم.' },
    optionRationales: [
      { en: 'document observing delays hypoxia airway emergency treatment escalation', ar: 'توثيق ملاحظة يؤخر علاج طارئ نقص أكسجة مجرى هواء تصعيد مريض إفاقة نعسان' },
      { en: 'sitting leaving unattended risks airway obstruction hypoxia deterioration', ar: 'جلوس ترك دون مراقبة يخاطر بانسداد مجرى هواء تدهور نقص أكسجة مريض إفاقة' },
      { en: 'analgesia may depress respiration worsen drowsy hypoxic patient', ar: 'مسكن قد يثبط تنفسا يزيد مريض نعسان ناقص أكسجة سوءا بعد عملية جراحية' },
      { en: 'Correct — support airway oxygen escalate immediately drowsy hypoxia emergency', ar: 'صحيح — ادعم مجرى هواء أكسجين صعد فورا طارئ نقص أكسجة نعاس مريض إفاقة تخدير' },
    ],
  },
  'q-L05-039-10': {
    vignette: { en: 'Day three postoperative fast pulse breathlessness pleuritic chest pain.', ar: 'يوم ثالث بعد عملية نبض سريع ضيق نفس ألم صدر جنبي مريض عنبر جراحي تعافي منوم اليوم.' },
    optionRationales: [
      { en: 'Correct — escalate immediately suspected pulmonary embolism postoperative clot triad', ar: 'صحيح — صعد فورا انصمام رئوي مشتبه ثلاثي جلطة بعد عملية جراحية مريض ضيق نفس' },
      { en: ' cough suppressant masks breathlessness delays embolism diagnosis treatment', ar: 'مثبط سعال يخفي ضيق نفس يؤخر تشخيص علاج انصمام رئوي مريض بعد عملية' },
      { en: 'vigorous mobilisation may worsen hypoxia suspected pulmonary embolism', ar: 'تحريك قوي قد يزيد نقص أكسجة انصمام رئوي مشتبه مريض بعد عملية جراحية' },
      { en: 'reassurance observing delays life-threatening pulmonary embolism urgent review', ar: 'طمأنينة ملاحظة تؤخر مراجعة عاجلة انصمام رئوي مهدد حياة مريض بعد عملية' },
    ],
  },
  'q-L05-039-11': {
    vignette: { en: 'Wound opens discharge day five postoperative abdominal incision review.', ar: 'جرح ينفتح إفراز يوم خامس مراجعة شق بطن بعد عملية جراحية مريض عنبر تعافي منوم اليوم.' },
    optionRationales: [
      { en: 'pressure leaving wound unsupported infection dehiscence assessment missed', ar: 'ضغط ترك جرح دون دعم عدوى انفصال تقييم فائت مريض شق بطن مفتوح' },
      { en: 'Correct — sterile dressing cover escalate wound dehiscence discharge review', ar: 'صحيح — ضمادة معقمة غط صعد مراجعة انفصال جرح إفراز مريض بعد عملية جراحية' },
      { en: 'alcohol cleaning damages healing tissue does not assess dehiscence', ar: 'تنظيف كحول يتلف نسيجا ملتئما لا يقيم انفصال جرح مريض عملية جراحية مفتوح' },
      { en: 'normal reassurance false wound opening discharge day five', ar: 'طمأنينة طبيعية كاذبة انفتاح جرح إفراز يوم خامس مريض عملية بطن جراحية' },
    ],
  },
  'q-L05-039-12': {
    vignette: { en: 'Theatre preparation checklist consent identity site allergies fasting medicines.', ar: 'قائمة تحضير مسرح موافقة هوية موضع حساسية صيام أدوية مريض عملية جراحية مجدولة عنبر جراحي منوم صباحا.' },
    optionRationales: [
      { en: 'consent only misses identity site allergy fasting risks', ar: 'موافقة فقط تفوت مخاطر هوية موضع حساسية صيام مريض عملية جراحية مجدولة مسرح' },
      { en: 'fasting gown only incomplete theatre safety preparation checklist', ar: 'صيام عباءة فقط قائمة تحضير سلامة مسرح غير مكتملة مريض عملية جراحية مجدولة' },
      { en: 'Correct — consent identity site mark allergies fasting medicines checklist', ar: 'صحيح — موافقة هوية علامة موضع حساسية صيام أدوية قائمة فحص عملية جراحية مريض منوم' },
      { en: 'family signature cannot replace patient consent safety checks', ar: 'توقيع أسرة لا يستبدل موافقة مريض فحوص سلامة عملية جراحية مجدولة مسرح عمليات' },
    ],
  },
  // quiz-NV-L05-040 — Care of the Dying Patient — Practice Questions
  'q-L05-040-01': {
    vignette: { en: 'Dying patient eating drinking less last days life family concern.', ar: 'مريض محتضر أكل شرب أقل آخر أيام حياة قلق أسرة عنبر رعاية تلطيفية منوم هادئ اليوم.' },
    optionRationales: [
      { en: 'Correct — reduced intake normal dying forced feeding causes distress', ar: 'صحيح — مدخول منخفض موت طبيعي تغذية قسرية تسبب ضيقا مريض آخر أيام حياة' },
      { en: 'poor nursing accusation ignores physiology dying reduced appetite', ar: 'اتهام تمريض ضعيف يتجاهل فسيولوجيا موت شهية منخفضة مريض آخر أيام حياة' },
      { en: 'supplements cannot always reverse dying process reduced intake', ar: 'مكملات لا تعكس دائما عملية موت مدخول منخفض مريض آخر أيام حياة محتضر' },
      { en: 'feeding tube forced nutrition distress aspiration dying patient', ar: 'أنبوب تغذية تغذية قسرية ضيق شفط مريض محتضر آخر أيام حياة ضعيف' },
    ],
  },
  'q-L05-040-02': {
    vignette: { en: 'End-of-life care comfort symptom control pain breathlessness secretions mouth.', ar: 'رعاية نهاية حياة راحة ضبط أعراض ألم ضيق نفس إفرازات فم مريض محتضر عنبر تلطيفي هادئ.' },
    optionRationales: [
      { en: 'routine observations disturb comfort rarely change dying care', ar: 'ملاحظات روتينية تزعج راحة نادرا تغير رعاية محتضر آخر أيام حياة مريض منوم' },
      { en: 'Correct — comfort symptom control focus end-of-life nursing care actively', ar: 'صحيح — راحة ضبط أعراض تركيز رعاية تمريض نهاية حياة بنشاط مريض محتضر أعراض مؤلمة' },
      { en: 'daily blood tests burden dying patient without comfort benefit', ar: 'فحوص دم يومية تثقل مريض محتضر دون فائدة راحة آخر أيام حياة منوم' },
      { en: 'maximising intake forced feeding distress aspiration dying process', ar: 'تعظيم مدخول تغذية قسرية ضيق شفط عملية موت مريض آخر أيام حياة' },
    ],
  },
  'q-L05-040-03': {
    vignette: { en: 'Noisy breathing dying patient secretions cannot clear family distressed.', ar: 'تنفس صاخب مريض محتضر إفرازات عاجز تصفية أسرة مضطربة عنبر رعاية تلطيفية هادئ منوم اليوم مساء.' },
    optionRationales: [
      { en: 'severe pain assessment separate noisy secretion breathing explanation', ar: 'تقييم ألم شديد منفصل شرح تنفس إفرازات صاخب مريض محتضر آخر أيام حياة' },
      { en: 'chest infection always overdiagnosis dying secretion pooling sounds', ar: 'عدوى صدر دائما فرط تشخيص أصوات تجمع إفرازات محتضر آخر أيام حياة مريض' },
      { en: 'Correct — secretions cannot clear cause noisy breathing, not pain', ar: 'صحيح — إفرازات عاجز تصفية تسبب تنفسا صاخبا لا ألما مريض محتضر آخر أيام حياة' },
      { en: 'blocked tube absent device explanation secretion pooling dying', ar: 'أنبوب مسدود جهاز غائب شرح تجمع إفرازات محتضر آخر أيام حياة مريض منوم' },
    ],
  },
  'q-L05-040-04': {
    vignette: { en: 'Dying patient asks directly whether death approaching soon now.', ar: 'مريض محتضر يسأل مباشرة هل موت يقترب قريبا الآن عنبر رعاية تلطيفية هادئ أسرة قريبة سرير.' },
    optionRationales: [
      { en: 'changing subject evades patient right honest gentle answer', ar: 'تغيير موضوع يتهرب حق مريض إجابة صادقة لطيفة سؤال موت محتضر مباشر' },
      { en: 'false reassurance everything fine dishonest dying patient question', ar: 'طمأنينة كاذبة كل شيء جيد غير صادقة سؤال مريض محتضر موت مباشر' },
      { en: 'family referral removes patient own question autonomy dignity', ar: 'إحالة أسرة تزيل سؤال مريض نفسه استقلال كرامة محتضر آخر أيام حياة' },
      { en: 'Correct — answer honestly gently explore what patient wants know', ar: 'صحيح — أجب بصدق لطف استكشف ما يريد مريض معرفته موت محتضر مباشر سؤال' },
    ],
  },
  'q-L05-040-05': {
    vignette: { en: 'Dying patient cannot swallow symptom medicines route review needed.', ar: 'مريض محتضر عاجز بلع أدوية أعراض طريق مراجعة لازمة عنبر رعاية تلطيفية ألم ضيق نفس اليوم.' },
    optionRationales: [
      { en: 'Correct — alternative route prescribed symptom medicines continue comfort control', ar: 'صحيح — طريق بديل موصوف أدوية أعراض تتابع ضبط راحة مريض محتضر عاجز بلع' },
      { en: 'stopping all medicines abandons pain breathlessness symptom control', ar: 'إيقاف كل أدوية يتخلى ضبط أعراض ألم ضيق نفس مريض محتضر عاجز بلع' },
      { en: 'forcing oral medicines aspiration choking distress dying patient', ar: 'إجبار أدوية فموية شفط اختناق ضيق مريض محتضر عاجز بلع آخر أيام حياة' },
      { en: 'crushing water giving anyway aspiration unsafe swallow failure', ar: 'سحق ماء إعطاء رغم ذلك شفط غير آمن فشل بلع مريض محتضر ضعيف' },
    ],
  },
  'q-L05-040-06': {
    vignette: { en: 'Family requests feeding tube dying patient not eating meals.', ar: 'أسرة تطلب أنبوب تغذية مريض محتضر لا يأكل وجبات عنبر رعاية تلطيفية هادئ قلق محبة خوف.' },
    optionRationales: [
      { en: 'agreeing tube forced feeding distress aspiration no benefit', ar: 'موافقة أنبوب تغذية قسرية ضيق شفط لا فائدة مريض محتضر آخر أيام حياة' },
      { en: 'Correct — explain gently tube will not help, comfort measures', ar: 'صحيح — اشرح بلطف أنبوب لن يساعد إجراءات راحة مريض محتضر أسرة قلقة محبة' },
      { en: 'not allowed blunt dismissal family fear grief concern', ar: 'غير مسموح رفض فظ خوف أسرة حزن قلق مريض محتضر لا يأكل' },
      { en: 'leaving room abandons family explanation comfort planning discussion', ar: 'ترك غرفة يتخلى شرح أسرة تخطيط راحة مناقشة مريض محتضر أنبوب تغذية' },
    ],
  },
  'q-L05-040-07': {
    vignette: { en: 'After death last offices cultural practice family time dignity.', ar: 'بعد موت عناية أخيرة ممارسة ثقافية وقت أسرة كرامة مريض متوفى عنبر رعاية تلطيفية هادئ اليوم.' },
    optionRationales: [
      { en: 'paperwork before family viewing delays dignity grief needs', ar: 'أوراق قبل رؤية أسرة تؤخر كرامة احتياجات حزن متوفى عناية أخيرة ثقافية محترمة' },
      { en: 'unrecorded property removal risks loss mistrust family distress', ar: 'إزالة ممتلكات غير مسجلة تخاطر بفقد عدم ثقة ضيق أسرة متوفى عناية أخيرة' },
      { en: 'Correct — policy last offices respecting cultural practice supports dignity', ar: 'صحيح — سياسة عناية أخيرة احترام ممارسة ثقافية تدعم كرامة متوفى أسرة حزينة وقت وداع' },
      { en: 'restricting family time harms grief dignity cultural rituals', ar: 'تقييد وقت أسرة يضر حزنا كرامة طقوس ثقافية متوفى عناية أخيرة وداع أخير' },
    ],
  },
  'q-L05-040-08': {
    vignette: { en: 'Routine observations stopped end life comfort direct symptom reviews.', ar: 'ملاحظات روتينية أوقفت نهاية حياة راحة مراجعات أعراض مباشرة مريض محتضر عنبر تلطيفي هادئ منوم اليوم.' },
    optionRationales: [
      { en: 'inaccuracy not reason stopping routine dying observations comfort', ar: 'عدم دقة ليس سبب إيقاف ملاحظات محتضر روتينية راحة آخر أيام حياة مريض' },
      { en: 'not allowed false comfort-focused care decision documented team', ar: 'غير مسموح كاذب قرار رعاية مركزة راحة موثق فريق مريض محتضر آخر أيام' },
      { en: 'infection causation unrelated observation cuffs thermometers routine monitoring', ar: 'سبب عدوى غير مرتبط أكمام ملاحظة موازين حرارة مراقبة روتينية مريض محتضر منوم' },
      { en: 'Correct — observations rarely change care disturb dying patient comfort', ar: 'صحيح — ملاحظات نادرا تغير رعاية تزعج راحة مريض محتضر آخر أيام حياة نوم هادئ' },
    ],
  },
  'q-L05-040-09': {
    vignette: { en: 'Dying patient agitated full bladder constipation pain breathlessness assessment.', ar: 'مريض محتضر هائج مثانة ممتلئة إمساك ألم ضيق نفس تقييم عنبر رعاية تلطيفية هادئ اليوم مساء.' },
    optionRationales: [
      { en: 'Correct — seek pain bladder constipation breathlessness before terminal restlessness', ar: 'صحيح — ابحث ألما مثانة إمساكا ضيق نفس قبل قلق نهائي مريض محتضر هائج متألم' },
      { en: 'immediate sedation masks reversible agitation causes suffering patient', ar: 'تهدئة فورية تخفي أسباب هياج قابلة عكس معاناة مريض محتضر آخر أيام حياة' },
      { en: 'restraint increases distress injury agitation dying patient dignity', ar: 'تقييد يزيد ضيقا إصابة هياجا كرامة مريض محتضر آخر أيام حياة ضعيف هائج' },
      { en: 'ignoring agitation abandons symptom assessment comfort care dying', ar: 'تجاهل هياج يتخلى تقييم أعراض رعاية راحة محتضر آخر أيام حياة مريض متألم' },
    ],
  },
  'q-L05-040-10': {
    vignette: { en: 'Family disagrees resuscitation no documented plan dying patient ward.', ar: 'أسرة تختلف إنعاش لا خطة موثقة مريض محتضر عنبر رعاية تلطيفية قرار طبي أسرة قلقة اليوم.' },
    optionRationales: [
      { en: 'family majority vote not lawful resuscitation decision process', ar: 'تصويت أغلبية أسرة ليس عملية قرار إنعاش قانونية مريض محتضر خطة موثقة غائبة' },
      { en: 'Correct — escalate team documented decision support family discussion process', ar: 'صحيح — صعد فريقا قرار موثق ادعم مناقشة أسرة عملية إنعاش مريض محتضر خلاف قائم' },
      { en: 'nurse alone resuscitation planning exceeds role decision authority', ar: 'تمريض وحده تخطيط إنعاش يتجاوز دور سلطة قرار مريض محتضر أسرة مختلفة' },
      { en: 'avoiding topic leaves crisis undocumented resuscitation decision conflict', ar: 'تجنب موضوع يترك أزمة قرار إنعاش غير موثق نزاع أسرة مريض محتضر منوم' },
    ],
  },
  'q-L05-040-11': {
    vignette: { en: 'Good end-of-life nursing symptom communication family culture support combined.', ar: 'تمريض نهاية حياة جيد أعراض تواصل أسرة ثقافة دعم مجتمع مريض محتضر عنبر تلطيفي هادئ اليوم.' },
    optionRationales: [
      { en: 'maximum intervention monitoring burdens dying comfort dignity goals', ar: 'تدخل مراقبة أقصى يثقل أهداف راحة كرامة محتضر آخر أيام حياة مريض منوم' },
      { en: 'avoiding death topic dishonest family patient communication needs', ar: 'تجنب موضوع موت غير صادق احتياجات تواصل أسرة مريض محتضر آخر أيام حياة' },
      { en: 'Correct — symptom control honest communication family support cultural respect', ar: 'صحيح — ضبط أعراض تواصل صادق دعم أسرة احترام ثقافي تمريض نهاية حياة جيد محتضر' },
      { en: 'frequent tests document decline burden comfort dying patient', ar: 'فحوص متكررة توثق تدهورا تثقل راحة مريض محتضر آخر أيام حياة دون فائدة' },
    ],
  },
  'q-L05-040-12': {
    vignette: { en: 'Nurse distressed repeated deaths debriefing support systems occupational exposure.', ar: 'ممرضة مضطربة وفيات متكررة تفريغ أنظمة دعم تعرض مهني عنبر رعاية تلطيفية فريق تمريض اليوم.' },
    optionRationales: [
      { en: 'avoiding dying patients transfers burden colleagues unresolved grief', ar: 'تجنب مرضى محتضرين ينقل عبئا زملاء حزن غير محلول ممرضة مضطربة وفيات متكررة' },
      { en: 'ignoring feeling cumulative loss burnout compassion fatigue risk', ar: 'تجاهل شعور فقد تراكمي احتراق إرهاق تعاطف خطر ممرضة وفيات متكررة رعاية تلطيفية' },
      { en: 'personal failure interpretation unjust occupational grief exposure support', ar: 'تفسير فشل شخصي غير عادل تعرض حزن مهني دعم ممرضة وفيات متكررة محتضرين' },
      { en: 'Correct — debriefing support systems rather than carrying distress alone', ar: 'صحيح — تفريغ أنظمة دعم بدل حمل ضيق وحده ممرضة وفيات متكررة رعاية نهاية حياة' },
    ],
  },
  // quiz-NV-L05-041 — Infection Control During Invasive Procedures — Practice Questions
  'q-L05-041-01': {
    vignette: { en: 'Invasive procedure infection skin flora operator hands dominant sources.', ar: 'عدوى إجراء غازي فلورا جلد يدا مشغل مصادر مهيمنة عنبر إجراءات معقمة مريض منوم اليوم صباحا.' },
    optionRationales: [
      { en: 'manufacturer equipment sterile packaged rarely infection source procedure', ar: 'معدات مصنع معقمة مغلفة نادرا مصدر عدوى إجراء غازي مريض منوم عنبر' },
      { en: 'Correct — patient skin flora operator hands dominant infection sources', ar: 'صحيح — فلورا جلد مريض يدا مشغل مصادر عدوى مهيمنة إجراء غازي مريض منوم معقم' },
      { en: 'air conditioning only ignores skin hands contamination routes', ar: 'تكييف هواء فقط يتجاهل طرق تلوث جلد يدين إجراء غازي مريض منوم معقم' },
      { en: 'diet unrelated procedural site infection organism introduction route', ar: 'غذاء غير مرتبط طريق إدخال كائن عدوى موضع إجراء غازي مريض منوم عنبر' },
    ],
  },
  'q-L05-041-02': {
    vignette: { en: 'Skin antiseptic contact drying time invasive cannula insertion procedure.', ar: 'مطهر جلد وقت ملامسة جفاف إجراء إدخال قنية غازي مريض عنبر طبي منوم اليوم قبل تسريب وريدي.' },
    optionRationales: [
      { en: 'wiping immediately stops antiseptic before effective contact time', ar: 'مسح فورا يوقف مطهرا قبل وقت ملامسة فعال تعقيم جلد إجراء غازي مريض' },
      { en: 'covering at once prevents drying antiseptic action completion', ar: 'تغطية فورا تمنع جفاف إكمال عمل مطهر جلد إجراء غازي قنية مريض منوم' },
      { en: 'Correct — allow specified contact drying time antisepsis effective procedure', ar: 'صحيح — دع وقت ملامسة جفاف محدد تعقيم فعال إجراء غازي جلد مريض قنية وريدية' },
      { en: 'alcohol substitution may not match prescribed antiseptic evidence', ar: 'استبدال كحول قد لا يطابق أدلة مطهر موصوف إجراء غازي مريض منوم عنبر' },
    ],
  },
  'q-L05-041-03': {
    vignette: { en: 'Phone answered during sterile invasive procedure field contamination risk.', ar: 'هاتف أجيب أثناء إجراء غازي معقم خطر تلوث مجال مريض عنبر إجراءات منوم اليوم أثناء قسطرة.' },
    optionRationales: [
      { en: 'in-date items support sterility, not field breach', ar: 'عناصر صالحة تاريخ تدعم تعقيما لا اختراق مجال معقم إجراء غازي مريض' },
      { en: 'single-use items prevent cross-patient organism transfer sterile procedure', ar: 'عناصر أحادية استخدام تمنع نقل كائن متقاطع مريض إجراء معقم غازي منوم عنبر' },
      { en: 'sterile gloves barrier protection maintaining field asepsis procedure', ar: 'قفازات معقمة حماية حاجز حفاظ تعقيم مجال إجراء غازي مريض منوم عنبر طبي' },
      { en: 'Correct — phone interruption non-sterile contact contaminates sterile field procedure', ar: 'صحيح — مقاطعة هاتف ملامسة غير معقمة تلوث مجالا معقما إجراء غازي مريض منوم عنبر' },
    ],
  },
  'q-L05-041-04': {
    vignette: { en: 'Key device parts touched contaminated gloves invasive procedure preparation.', ar: 'أجزاء جهاز رئيسية لمست قفازات ملوثة تحضير إجراء غازي مريض عنبر طبي منوم اليوم قبل قسطرة وريدية.' },
    optionRationales: [
      { en: 'Correct — key parts never touched contaminated hands gloves organisms entry', ar: 'صحيح — أجزاء رئيسية لا تلمس أبدا يدا قفازات ملوثة دخول كائنات جهاز غازي مريض' },
      { en: 'dry cloth wiping does not sterilise key device parts', ar: 'مسح قماش جاف لا يعقم أجزاء جهاز رئيسية إجراء غازي مريض منوم عنبر' },
      { en: 'one finger touch still transfers skin organisms key part', ar: 'لمس إصبع واحد ما يزال ينقل كائنات جلد جزء رئيسي جهاز غازي مريض' },
      { en: 'reuse between patients transmits organisms defeats device sterility', ar: 'إعادة استخدام بين مرضى تنقل كائنات تهزم تعقيم جهاز غازي إجراء مريض منوم' },
    ],
  },
  'q-L05-041-05': {
    vignette: { en: 'Colleague inserts cannula skin antiseptic still wet glistening.', ar: 'زميلة تدخل قنية مطهر جلد ما يزال مبللا يلمع مريض عنبر طبي منوم تسريب وريدي اليوم صباحا.' },
    optionRationales: [
      { en: 'silence allows ineffective antisepsis infection risk cannula insertion', ar: 'صمت يسمح تعقيما غير فعال خطر عدوى إدخال قنية مريض منوم عنبر طبي' },
      { en: 'Correct — offer moment antiseptic dry before cannula insertion politely', ar: 'صحيح — اعرض لحظة جفاف مطهر قبل إدخال قنية بلطف حماية مريض عدوى إجراء غازي' },
      { en: 'afterwards report cannot undo wet antiseptic insertion breach', ar: 'تقرير بعد لا يلغي اختراق إدخال مطهر مبلل قنية مريض منوم خطر عدوى' },
      { en: 'taking over unnecessary confrontation moment drying solves breach', ar: 'تولي مواجهة غير لازمة لحظة جفاف تحل اختراق تعقيم قنية مريض منوم عنبر' },
    ],
  },
  'q-L05-041-06': {
    vignette: { en: 'Central line insertion bundle chlorhexidine barrier site selection precautions.', ar: 'حزمة إدخال خط مركزي كلورهيكسيدين حاجز اختيار موضع احتياطات مريض عناية مركزة منوم خط وريدي اليوم.' },
    optionRationales: [
      { en: 'weekly routine line changes insertion trauma infection opportunities', ar: 'تغييرات خط روتينية أسبوعية صدمة إدخال فرص عدوى خط مركزي مريض عناية مركزة' },
      { en: 'prophylactic antibiotics resistance selection not insertion bundle prevention', ar: 'مضادات وقائية انتقاء مقاومة ليست منع حزمة إدخال خط مركزي مريض عناية مركزة' },
      { en: 'Correct — chlorhexidine full barrier careful site selection insertion bundle', ar: 'صحيح — كلورهيكسيدين حاجز كامل اختيار موضع حذر حزمة إدخال خط مركزي مريض عناية' },
      { en: 'gauze dressing only hides site lacks transparent inspection', ar: 'ضمادة شاش فقط تخفي موضعا تفتقد فحصا شفافا خط مركزي مريض عناية مركزة' },
    ],
  },
  'q-L05-041-07': {
    vignette: { en: 'Single-use invasive item reuse between patients infection transmission risk.', ar: 'عنصر غازي أحادي استخدام إعادة استخدام بين مرضى خطر نقل عدوى عنبر إجراءات مريض منوم اليوم.' },
    optionRationales: [
      { en: 'cleaning expense irrelevant sterility organism transfer patient safety', ar: 'مصروف تنظيف غير مرتبط تعقيم نقل كائن سلامة مريض عنصر غازي أحادي استخدام' },
      { en: 'shape loss minor beside sterility cross-infection transmission risk', ar: 'فقد شكل ثانوي بجانب تعقيم خطر نقل عدوى متقاطعة عنصر غازي أحادي مريض' },
      { en: 'labelling difficulty trivial compared organism transfer sterility guarantee', ar: 'صعوبة وسم تافهة مقارنة نقل كائن ضمان تعقيم عنصر غازي أحادي استخدام مريض' },
      { en: 'Correct — cannot guarantee sterile carry organisms between patients reuse', ar: 'صحيح — لا ضمان معقم تحمل كائنات بين مرضى إعادة استخدام عنصر غازي أحادي مريض' },
    ],
  },
  'q-L05-041-08': {
    vignette: { en: 'Procedure equipment prepared cleaned surface away movement doors trolley.', ar: 'معدات إجراء حضرت سطح منظف بعيد حركة أبواب عربة مريض عنبر إجراءات معقمة منوم اليوم صباحا.' },
    optionRationales: [
      { en: 'Correct — cleaned surface away movement doors protects sterile field', ar: 'صحيح — سطح منظف بعيد حركة أبواب يحمي مجالا معقما إجراء غازي مريض منوم عنبر' },
      { en: 'patient bed unclean movement contamination sterile equipment field', ar: 'سرير مريض غير نظيف حركة تلوث معدات مجال معقم إجراء غازي منوم عنبر' },
      { en: 'open window air movement contaminates prepared sterile field', ar: 'نافذة مفتوحة حركة هواء تلوث مجالا معقما محضرا إجراء غازي مريض منوم عنبر' },
      { en: 'corridor traffic movement contamination interruption sterile procedure preparation', ar: 'حركة مرور ممر تلوث مقاطعة تحضير إجراء معقم غازي مريض منوم عنبر طبي' },
    ],
  },
  'q-L05-041-09': {
    vignette: { en: 'Infection control audit process feedback team practice improvement results.', ar: 'تدقيق مكافحة عدوى عملية تغذية راجعة فريق تحسين ممارسة نتائج عنبر إجراءات غازية مريض منوم اليوم.' },
    optionRationales: [
      { en: 'glove counting consumption not technique compliance infection outcome', ar: 'عد قفازات استهلاك ليس امتثال تقنية نتيجة عدوى إجراء غازي مريض منوم عنبر' },
      { en: 'Correct — audit process feedback team changes infection control practice', ar: 'صحيح — تدقيق عملية تغذية راجعة فريق يغير ممارسة مكافحة عدوى إجراءات غازية مرضى منومين' },
      { en: 'blaming individuals teaches concealment not safer procedural technique', ar: 'لوم أفراد يعلم إخفاء لا تقنية إجراء أكثر أمانا مكافحة عدوى مرضى منومين' },
      { en: 'annual training only no feedback practice behaviour change', ar: 'تدريب سنوي فقط لا تغذية راجعة تغيير سلوك ممارسة مكافحة عدوى إجراءات غازية' },
    ],
  },
  'q-L05-041-10': {
    vignette: { en: 'Sterile drape wet during invasive procedure moisture wicking organisms.', ar: 'ستارة معقمة مبللة أثناء إجراء غازي رطوبة تسحب كائنات مجال مريض عنبر إجراءات منوم اليوم.' },
    optionRationales: [
      { en: 'clean appearance wet drape wicks organisms through barrier', ar: 'مظهر نظيف ستارة مبللة تسحب كائنات عبر حاجز مجال معقم إجراء غازي مريض' },
      { en: 'sterile swab drying cannot restore wet drape sterility', ar: 'تجفيف مسحة معقمة لا يستعيد تعقيم ستارة مبللة إجراء غازي مجال مريض منوم' },
      { en: 'Correct — wet area contaminated replace drape contacted items procedure', ar: 'صحيح — منطقة مبللة ملوثة استبدل ستارة عناصر ملامسة إجراء غازي مجال معقم مريض منوم' },
      { en: 'covering another drape traps moisture organisms beneath barrier', ar: 'تغطية ستارة أخرى تحبس رطوبة كائنات تحت حاجز مجال معقم إجراء غازي مريض' },
    ],
  },
  'q-L05-041-11': {
    vignette: { en: 'Correct antiseptic out stock invasive procedure scheduled ward patient.', ar: 'مطهر صحيح نفد مخزون إجراء غازي مجدول مريض عنبر طبي منوم اليوم قبل قسطرة وريدية مركزية.' },
    optionRationales: [
      { en: 'alcohol substitution changes evidence antisepsis procedure infection prevention', ar: 'استبدال كحول يغير أدلة تعقيم إجراء منع عدوى مريض غازي منوم عنبر طبي' },
      { en: 'water only no antiseptic organism killing skin preparation', ar: 'ماء فقط لا قتل كائن مطهر تحضير جلد إجراء غازي مريض منوم خطر عدوى' },
      { en: 'no antisepsis skin flora enters invasive procedure site', ar: 'غياب تعقيم فلورا جلد تدخل موضع إجراء غازي مريض منوم عدوى مجرى دم' },
      { en: 'Correct — obtain correct agent delay escalate unsuitable substitution avoidance', ar: 'صحيح — احصل عاملا صحيحا أجل صعد تجنب استبدال غير مناسب مطهر إجراء غازي مريض' },
    ],
  },
  'q-L05-041-12': {
    vignette: { en: 'Invasive procedure protection hand hygiene barriers antisepsis field interruption.', ar: 'حماية إجراء غازي نظافة يد حواجز تعقيم مجال مقاطعة مريض عنبر إجراءات معقمة منوم اليوم صباحا.' },
    optionRationales: [
      { en: 'Correct — hand hygiene barriers dry antisepsis sterile field no interruption', ar: 'صحيح — نظافة يد حواجز تعقيم جاف مجال معقم لا مقاطعة إجراء غازي مريض منوم' },
      { en: 'speed efficiency rushing breaches asepsis key part protection', ar: 'سرعة كفاءة اندفاع تخترق تعقيما حماية جزء رئيسي إجراء غازي مريض منوم عنبر' },
      { en: 'double gloves only hands skin field routes remain', ar: 'قفازات مزدوجة فقط طرق يدان جلد مجال تبقى إجراء غازي مريض منوم عدوى' },
      { en: 'antibiotics afterwards resistance cannot replace aseptic procedure technique', ar: 'مضادات بعد مقاومة لا تستبدل تقنية إجراء معقم غازي مريض منوم منع عدوى' },
    ],
  },
  // quiz-NV-L05-042 — Documentation of Nursing Procedures — Practice Questions
  'q-L05-042-01': {
    vignette: { en: 'Clinical record legal account care communication tool nursing documentation.', ar: 'سجل سريري حساب قانوني رعاية أداة تواصل توثيق تمريض مريض عنبر طبي منوم اليوم وردية تمريض صباحية.' },
    optionRationales: [
      { en: 'private diary understates legal clinical communication record purpose', ar: 'مذكرة خاصة تقلل غرض سجل تواصل سريري قانوني رعاية مريض منوم عنبر طبي' },
      { en: 'verbal care optional record duplication omission proof problems', ar: 'رعاية شفوية سجل اختياري مشاكل تكرار حذف إثبات مريض منوم عنبر طبي تمريض' },
      { en: 'Correct — legal account care communication tool clinical record documentation', ar: 'صحيح — حساب قانوني رعاية أداة تواصل سجل سريري توثيق مريض منوم فريق علاجي عنبر' },
      { en: 'doctors only excludes nursing care legal communication record', ar: 'أطباء فقط يستبعد رعاية تمريض سجل تواصل قانوني مريض منوم فريق متعدد تخصصات عنبر' },
    ],
  },
  'q-L05-042-02': {
    vignette: { en: 'Useful nursing entry time finding action plan reassessment documented.', ar: 'مدخل تمريض مفيد وقت نتيجة إجراء خطة إعادة تقييم موثقة مريض عنبر طبي منوم ألم مسكن اليوم.' },
    optionRationales: [
      { en: 'difficult label judgement no finding action plan documentation', ar: 'وسم صعب حكم لا نتيجة إجراء خطة توثيق مريض منوم عنبر طبي تمريض سريري' },
      { en: 'seen okay vague no time finding action plan', ar: 'رؤي جيد غامض لا وقت نتيجة إجراء خطة مريض منوم توثيق تمريض سريري مفيد' },
      { en: 'as before comparison absent current assessment action plan', ar: 'كما قبل مقارنة غائبة تقييم حالي إجراء خطة مريض منوم توثيق تمريض سريري' },
      { en: 'Correct — timed refusal pain rationale reassessment plan useful entry', ar: 'صحيح — رفض مؤقت ألم مبرر خطة إعادة تقييم مدخل مفيد مريض منوم توثيق تمريض' },
    ],
  },
  'q-L05-042-03': {
    vignette: { en: 'Paper record error correction single line dated signed policy.', ar: 'تصحيح خطأ سجل ورقي خط واحد مؤرخ موقع سياسة مريض عنبر طبي منوم توثيق تمريض اليوم وردية صباحية.' },
    optionRationales: [
      { en: 'Correct — single dated signed line correction visible attributable policy', ar: 'صحيح — خط واحد مؤرخ موقع تصحيح مرئي منسوب سياسة سجل ورقي مريض منوم توثيق تمريض' },
      { en: 'erasing destroys original entry trust legal record integrity', ar: 'محو يدمر مدخلا أصليا ثقة سلامة سجل قانوني مريض منوم توثيق تمريض سريري' },
      { en: 'correction fluid covering error hides attributable correction history', ar: 'سائل تصحيح تغطية خطأ يخفي تاريخ تصحيح منسوب سجل مريض منوم توثيق تمريض' },
      { en: 'rewriting page destroys original record audit trail evidence', ar: 'إعادة كتابة صفحة تدمر سجل أصلي دليل مسار تدقيق مريض منوم توثيق تمريض' },
    ],
  },
  'q-L05-042-04': {
    vignette: { en: 'Late nursing entry backdating actual writing time honesty documentation.', ar: 'مدخل تمريض متأخر تأريخ رجعي وقت كتابة فعلي صدق توثيق مريض عنبر طبي منوم وردية ليلية اليوم.' },
    optionRationales: [
      { en: 'care given does not justify falsified entry time', ar: 'رعاية معطاة لا تبرر وقت مدخل مزور توثيق تمريض مريض منوم سجل سريري قانوني' },
      { en: 'Correct — backdating never acceptable honest late entry actual times', ar: 'صحيح — تأريخ رجعي لا مقبول أبدا مدخل متأخر صادق أوقات فعلية توثيق مريض منوم' },
      { en: 'late entries state care writing times, not backdate', ar: 'مدخلات متأخرة تذكر أوقات رعاية كتابة لا تأريخ رجعي توثيق مريض منوم تمريض' },
      { en: 'shift end allowance falsifies chronological clinical record timeline', ar: 'سماح نهاية وردية يزور خط زمن سجل سريري مريض منوم توثيق تمريض قانوني دقيق' },
    ],
  },
  'q-L05-042-05': {
    vignette: { en: 'Forgotten observation remembered hour later late entry documentation honesty.', ar: 'ملاحظة منسية تذكرت ساعة لاحقا مدخل متأخر توثيق صدق مريض عنبر طبي منوم وردية تمريض ليلية اليوم.' },
    optionRationales: [
      { en: 'original time entry falsifies when observation recorded documentation', ar: 'مدخل وقت أصلي يزور متى سجلت ملاحظة توثيق مريض منوم سجل سريري تمريض' },
      { en: 'leaving out loses clinical observation information team decisions', ar: 'ترك يحذف معلومات ملاحظة سريرية قرارات فريق مريض منوم توثيق تمريض عنبر طبي' },
      { en: 'Correct — actual entry time note writing time honest late documentation', ar: 'صحيح — وقت مدخل فعلي ملاحظة وقت كتابة توثيق متأخر صادق مريض منوم سجل تمريض' },
      { en: 'colleague entry unattributable observation nurse did not record', ar: 'مدخل زميلة ملاحظة غير منسوبة ممرضة لم تسجل مريض منوم توثيق تمريض سريري' },
    ],
  },
  'q-L05-042-06': {
    vignette: { en: 'Procedure note measured wound exudate dressing comparison next clinician.', ar: 'ملاحظة إجراء جرح مقاس إفراز ضمادة مقارنة طبيب تال مريض عنبر جراحي منوم تغيير ضمادة اليوم صباحا.' },
    optionRationales: [
      { en: 'dressing changed task only no wound comparison description', ar: 'تغيير ضمادة مهمة فقط لا وصف مقارنة جرح مريض منوم توثيق إجراء تمريض سريري' },
      { en: 'wound reviewed vague dimensions exudate dressing absent documentation', ar: 'جرح روجع غامض أبعاد إفراز ضمادة غائبة توثيق مريض منوم إجراء تمريض سريري' },
      { en: 'no concerns opinion no measurable wound comparison facts', ar: 'لا مخاوف رأي لا حقائق مقارنة جرح قابلة قياس مريض منوم توثيق إجراء تمريض' },
      { en: 'Correct — measured wound exudate dressing description supports next comparison', ar: 'صحيح — وصف جرح مقاس إفراز ضمادة يدعم مقارنة تالية مريض منوم توثيق إجراء تمريض سريري' },
    ],
  },
  'q-L05-042-07': {
    vignette: { en: 'Medicine given two hours late actual time report documentation.', ar: 'دواء أعطي ساعتين متأخرا وقت فعلي تقرير توثيق مريض عنبر طبي منوم وردية تمريض صباحية اليوم بالعنبر.' },
    optionRationales: [
      { en: 'Correct — record actual administration time report late medicine team', ar: 'صحيح — سجل وقت إعطاء فعلي أبلغ دواء متأخر فريق مريض منوم توثيق تمريض سلامة دواء' },
      { en: 'on-time recording falsifies medicine administration clinical record timeline', ar: 'تسجيل وقت محدد يزور خط زمن سجل سريري إعطاء دواء مريض منوم توثيق تمريض' },
      { en: 'omitting late medicine hides effect next timing decisions', ar: 'حذف دواء متأخر يخفي أثر قرارات توقيت تال مريض منوم توثيق تمريض سلامة' },
      { en: 'changing chart time falsification medicine record legal account', ar: 'تغيير وقت مخطط تزوير سجل دواء حساب قانوني مريض منوم توثيق تمريض سريري' },
    ],
  },
  'q-L05-042-08': {
    vignette: { en: 'Electronic record own login logout attribution nursing documentation security.', ar: 'سجل إلكتروني دخول خاص خروج نسبة توثيق تمريض أمان مريض عنبر طبي منوم نظام معلومات مستشفى اليوم.' },
    optionRationales: [
      { en: 'shared login unattributable entries unsafe electronic record accountability', ar: 'دخول مشترك مدخلات غير منسوبة غير آمن مساءلة سجل إلكتروني مريض منوم توثيق تمريض' },
      { en: 'Correct — own login logout each time reliable attribution documentation', ar: 'صحيح — دخول خاص خروج كل مرة نسبة موثوقة توثيق سجل إلكتروني مريض منوم تمريض سريري' },
      { en: 'open session next shift unauthorised entries attribution confusion', ar: 'جلسة مفتوحة وردية تالية مدخلات غير مصرحة خلط نسبة سجل مريض منوم توثيق' },
      { en: 'colleague data entry falsifies author observation care record', ar: 'إدخال بيانات زميلة يزور مؤلف ملاحظة سجل رعاية مريض منوم توثيق تمريض إلكتروني' },
    ],
  },
  'q-L05-042-09': {
    vignette: { en: 'Patient own words quoted nursing record objective view documentation.', ar: 'كلمات مريض نفسه مقتبسة سجل تمريض رؤية موضوعية توثيق عنبر طبي منوم أعراض ألم اليوم وردية صباحية.' },
    optionRationales: [
      { en: 'shorter length irrelevant accuracy patient meaning preservation documentation', ar: 'طول أقصر غير مرتبط دقة حفظ معنى مريض توثيق سجل تمريض عنبر طبي منوم' },
      { en: 'quotation complements never replaces nursing clinical assessment findings', ar: 'اقتباس يكمل لا يستبدل أبدا نتائج تقييم سريري تمريض مريض منوم توثيق سجل طبي' },
      { en: 'Correct — direct quotation documents patient view accurately objectively meaning', ar: 'صحيح — اقتباس مباشر يوثق رؤية مريض بدقة موضوعية معنى أعراض توثيق تمريض منوم عنبر' },
      { en: 'nurse protection only understates patient voice record accuracy', ar: 'حماية ممرضة فقط تقلل صوت مريض دقة سجل توثيق تمريض عنبر طبي منوم' },
    ],
  },
  'q-L05-042-10': {
    vignette: { en: 'Fall bed height uncertainty honest nursing record known unknown.', ar: 'سقوط ارتفاع سرير عدم يقين سجل تمريض صادق معروف مجهول مريض عنبر طبي منوم حادث سقوط اليوم ليلا.' },
    optionRationales: [
      { en: 'recording low invents uncertain fall circumstance detail documentation', ar: 'تسجيل منخفض يخترع تفصيل ظرف سقوط غير مؤكد توثيق مريض منوم سجل تمريض حادث' },
      { en: 'omitting bed loses relevant fall environment information record', ar: 'حذف سرير يفقد معلومات بيئة سقوط ذات صلة سجل مريض منوم توثيق تمريض حادث' },
      { en: 'colleague confirmation pressure invents agreement uncertain bed height', ar: 'ضغط تأكيد زميلة يخترع اتفاقا ارتفاع سرير غير مؤكد توثيق سقوط مريض منوم تمريض' },
      { en: 'Correct — record known facts state clearly unknown bed height', ar: 'صحيح — سجل حقائق معروفة اذكر بوضوح ارتفاع سرير مجهول توثيق سقوط مريض منوم تمريض صادق' },
    ],
  },
  'q-L05-042-11': {
    vignette: { en: 'Documentation plan next assessment action time protects patient shifts.', ar: 'توثيق خطة تقييم تال إجراء وقت يحمي مريض ورديات عنبر طبي منوم تسليم تمريض اليوم مساء فريق علاجي.' },
    optionRationales: [
      { en: 'Correct — plan next assessment action time closes shift gaps', ar: 'صحيح — خطة تقييم تال إجراء وقت تغلق فجوات ورديات مريض منوم توثيق تمريض تسليم سريري' },
      { en: 'completed tasks only no future watch action plan', ar: 'مهام مكتملة فقط لا خطة مراقبة إجراء مستقبلي مريض منوم توثيق تمريض ورديات متعاقبة' },
      { en: 'weekly summary too late shift patient safety decisions', ar: 'ملخص أسبوعي متأخر جدا قرارات سلامة مريض وردية منوم توثيق تمريض تسليم فريق علاجي' },
      { en: 'verbal handover lost interruption shift end memory failure', ar: 'تسليم شفوي يفقد مقاطعة نهاية وردية فشل ذاكرة مريض منوم توثيق تمريض سلامة ورديات' },
    ],
  },
  'q-L05-042-12': {
    vignette: { en: 'Colleague asks document care not performed falsification record refusal.', ar: 'زميلة تطلب توثيق رعاية لم تؤد تزوير سجل رفض مريض عنبر طبي منوم وردية تمريض ليلية اليوم بالمستشفى.' },
    optionRationales: [
      { en: 'favour falsification endangers patient licence missing care hidden', ar: 'معروف تزوير يعرض مريضا رخصة رعاية مفقودة مخفية توثيق تمريض منوم سجل سريري قانوني' },
      { en: 'Correct — refuse falsifying record unsafe unlawful raise proper channel', ar: 'صحيح — ارفض تزوير سجل غير آمن غير قانوني ارفع قناة مناسبة رعاية مفقودة مريض منوم' },
      { en: 'verbal report documentation still false care performed claim', ar: 'توثيق تقرير شفوي ما يزال ادعاء رعاية مؤداة كاذب سجل مريض منوم تمريض سريري' },
      { en: 'signing colleague name forgery falsification nursing record accountability', ar: 'توقيع اسم زميلة تزوير تزييف مساءلة سجل تمريض مريض منوم رعاية لم تؤد فعلا' },
    ],
  },
  // quiz-NV-L05-043 — Clinical Integration and Case Synthesis in Fundamental Nursing Practice — Practice Questions
  'q-L05-043-01': {
    vignette: { en: 'Several patient problems priority threat soonest severe harm assessment.', ar: 'مشاكل مريض عدة أولوية تهديد أقرب ضرر شديد تقييم عنبر طبي منوم تدهور سريري اليوم وردية تمريض صباحية.' },
    optionRationales: [
      { en: 'easiest task completion ignores life-threatening patient problem priority', ar: 'إكمال مهمة أسهل يتجاهل أولوية مشكلة مريض مهددة حياة عنبر طبي منوم تدهور سريري' },
      { en: 'visible problem may not soonest severe harm threat', ar: 'مشكلة مرئية قد لا تهديد ضرر شديد أقرب مريض منوم تقييم أولوية سريرية تمريض' },
      { en: 'task list order administrative not clinical threat priority', ar: 'ترتيب قائمة مهام إداري ليس أولوية تهديد سريري مريض منوم مشاكل متعددة متدهورة' },
      { en: 'Correct — soonest most severe harm threat sets clinical priority', ar: 'صحيح — تهديد ضرر أقرب أشد يحدد أولوية سريرية مريض منوم مشاكل متعددة إعادة تقييم تدخل' },
    ],
  },
  'q-L05-043-02': {
    vignette: { en: 'New confusion falling saturation outranks routine dressing change task.', ar: 'تشوش جديد تشبع منخفض يتفوق مهمة تغيير ضمادة روتينية مريض عنبر طبي منوم تدهور تنفسي اليوم وردية تمريض.' },
    optionRationales: [
      { en: 'Correct — new confusion hypoxia deteriorating patient airway breathing priority', ar: 'صحيح — تشوش جديد نقص أكسجة مريض متدهور أولوية مجرى هواء تنفس عنبر طبي منوم عاجل' },
      { en: 'dry dressing routine scheduled care waits breathing assessment', ar: 'ضمادة جافة رعاية مجدولة روتينية تنتظر تقييم تنفس مريض متدهور تشوش تشبع منخفض' },
      { en: 'shower request comfort task below hypoxia confusion priority', ar: 'طلب حمام مهمة راحة أسفل أولوية نقص أكسجة تشوش مريض منوم متدهور تنفسيا عاجل' },
      { en: 'soiled linen change routine below deteriorating breathing threat', ar: 'تغيير بياضات متسخة روتيني أسفل تهديد تنفس متدهور مريض تشوش تشبع منخفض عنبر طبي' },
    ],
  },
  'q-L05-043-03': {
    vignette: { en: 'Clustering care uninterrupted rest fewer disturbance infection entries patient.', ar: 'تجميع رعاية راحة غير منقطعة إزعاج أقل دخول عدوى مريض عنبر طبي منوم ملاحظات أدوية نظافة اليوم ليلا.' },
    optionRationales: [
      { en: 'shift speed finishing not patient rest recovery purpose', ar: 'سرعة إنهاء وردية ليست غرض راحة تعافي مريض تجميع رعاية منوم عنبر طبي' },
      { en: 'Correct — uninterrupted rest reduced disturbance clustering care recovery benefit', ar: 'صحيح — راحة غير منقطعة إزعاج أقل تجميع رعاية فائدة تعافي مريض منوم ملاحظات أدوية نظافة' },
      { en: 'documentation still required clustered care entries nursing record', ar: 'توثيق ما يزال مطلوبا دخولات رعاية مجمعة سجل تمريض مريض منوم عنبر طبي سريري' },
      { en: 'avoiding talking patient undermines communication assessment clustered care', ar: 'تجنب كلام مريض يقوض تواصل تقييم رعاية مجمعة منوم عنبر طبي ملاحظات أدوية نظافة' },
    ],
  },
  'q-L05-043-04': {
    vignette: { en: 'Good escalation findings meaning action taken needed response timeframe.', ar: 'تصعيد جيد نتائج معنى إجراء متخذ استجابة لازمة إطار زمني مريض عنبر طبي متدهور منوم اليوم وردية تمريض.' },
    optionRationales: [
      { en: 'observation only listener cannot judge meaning urgency needed', ar: 'ملاحظة فقط مستمع عاجز حكم معنى إلحاح لازم تصعيد مريض متدهور عنبر طبي منوم' },
      { en: 'diagnosis only omits findings actions response needed timeframe', ar: 'تشخيص فقط يحذف نتائج إجراءات استجابة لازمة إطار زمني تصعيد مريض متدهور منوم' },
      { en: 'Correct — findings meaning action needed structured escalation actionable response', ar: 'صحيح — نتائج معنى إجراء لازم تصعيد منظم استجابة قابلة تنفيذ مريض متدهور عنبر طبي منوم' },
      { en: 'complaint tone obscures clinical findings decision needed escalation', ar: 'نبرة شكوى تحجب نتائج سريرية قرار لازم تصعيد مريض متدهور عنبر طبي منوم فريق علاجي' },
    ],
  },
  'q-L05-043-05': {
    vignette: { en: 'Hip surgery opioids no bowels four days bowel regimen.', ar: 'جراحة ورك أفيونات لا أمعاء أربعة أيام نظام أمعاء مريض عنبر عظام تعافي منوم اليوم بعد عملية استبدال.' },
    optionRationales: [
      { en: 'waiting complaint opioid constipation predictable preventable late treatment', ar: 'انتظار شكوى إمساك أفيوني متوقع قابل منع علاج متأخر مريض جراحة ورك منوم' },
      { en: 'daily enema invasive routine opioid constipation prevention inappropriate', ar: 'حقنة يومية غازية منع إمساك أفيوني روتيني غير مناسب مريض جراحة ورك تعافي منوم' },
      { en: 'stopping opioid without order uncontrolled hip surgery pain', ar: 'إيقاف أفيوني دون أمر ألم جراحة ورك غير مضبوط مريض تعافي منوم عنبر عظام' },
      { en: 'Correct — ordered bowel regimen fluids mobility opioid constipation prevention', ar: 'صحيح — نظام أمعاء مأمور سوائل حركة منع إمساك أفيوني مريض جراحة ورك تعافي منوم' },
    ],
  },
  'q-L05-043-06': {
    vignette: { en: 'Catheter confusion patient daily review toileting supervision restraints avoidance.', ar: 'مريض قسطرة تشوش مراجعة يومية مرحاض إشراف تجنب تقييد عنبر طبي منوم مسن هذيان اليوم وردية ليلية.' },
    optionRationales: [
      { en: 'Correct — daily catheter review assisted toileting supervision instead restraints', ar: 'صحيح — مراجعة قسطرة يومية مرحاض مساعد إشراف بدل تقييد مريض مشوش منوم عدوى سقوط هذيان' },
      { en: 'night restraint increases delirium falls catheter trauma distress', ar: 'تقييد ليل يزيد هذيانا سقوطا صدمة قسطرة ضيق مريض مشوش منوم عنبر طبي مسن' },
      { en: 'catheter discharge leaving infection delirium immobility risks accumulate', ar: 'ترك قسطرة خروج مخاطر عدوى هذيان عدم حركة تتراكم مريض مشوش منوم عنبر طبي' },
      { en: 'fluid restriction dehydration delirium concentrated urine worsening confusion', ar: 'تقييد سوائل جفاف هذيان بول مركز يزيد تشوش مريض قسطرة منوم عنبر طبي مسن' },
    ],
  },
  'q-L05-043-07': {
    vignette: { en: 'Dressing change analgesia timing painful procedure patient comfort planning.', ar: 'تغيير ضمادة توقيت مسكن إجراء مؤلم تخطيط راحة مريض عنبر جراحي منوم جرح مؤلم اليوم وردية صباحية.' },
    optionRationales: [
      { en: 'dressing first unnecessary pain analgesia could prevent procedure', ar: 'ضمادة أولا ألم غير لازم مسكن قد يمنع إجراء مريض جرح مؤلم منوم عنبر جراحي' },
      { en: 'Correct — analgesia timed before dressing change proceed comfortable procedure', ar: 'صحيح — مسكن مؤقت قبل تغيير ضمادة تابع إجراء مريح مريض جرح مؤلم منوم عنبر جراحي' },
      { en: 'skipping analgesia cruel painful dressing change patient distress', ar: 'تخطي مسكن تغيير ضمادة مؤلم قاس ضيق مريض جرح منوم عنبر جراحي تعافي اليوم' },
      { en: 'analgesia afterwards misses peak dressing change pain period', ar: 'مسكن بعد يفوت ذروة ألم تغيير ضمادة مريض جرح مؤلم منوم عنبر جراحي تعافي' },
    ],
  },
  'q-L05-043-08': {
    vignette: { en: 'Closing loop escalation confirming review plan changed response received.', ar: 'إغلاق حلقة تصعيد تأكيد مراجعة خطة تغيرت استجابة مستلمة مريض عنبر طبي متدهور منوم اليوم وردية تمريض مسائية.' },
    optionRationales: [
      { en: 'sending message alone no confirmed review plan response', ar: 'إرسال رسالة وحده لا مراجعة مؤكدة خطة استجابة تصعيد مريض متدهور منوم عنبر طبي' },
      { en: 'documenting concern alone escalation outcome unconfirmed team response', ar: 'توثيق قلق وحده نتيجة تصعيد غير مؤكدة استجابة فريق مريض متدهور منوم عنبر طبي' },
      { en: 'Correct — confirm review happened plan changed closing escalation loop', ar: 'صحيح — أكد مراجعة حدثت خطة تغيرت إغلاق حلقة تصعيد مريض متدهور منوم عنبر طبي فريق' },
      { en: 'family telling important not clinical review confirmation loop', ar: 'إخبار أسرة مهم ليس تأكيد مراجعة سريرية حلقة تصعيد مريض متدهور منوم عنبر طبي' },
    ],
  },
  'q-L05-043-09': {
    vignette: { en: 'Safest shift plan clustered care analgesia catheter rest period.', ar: 'خطة وردية أكثر أمانا رعاية مجمعة مسكن قسطرة فترة راحة مريض عنبر طبي منوم اليوم وردية ليلية تمريض.' },
    optionRationales: [
      { en: 'list order tasks repeated disturbance missed timed needs', ar: 'ترتيب قائمة مهام إزعاج متكرر احتياجات مؤقتة فائتة مريض منوم خطة وردية تمريض عنبر' },
      { en: 'spread observations night sleep disturbance clustered care opposite', ar: 'ملاحظات منتشرة ليل إزعاج نوم عكس رعاية مجمعة مريض منوم خطة وردية تمريض آمنة' },
      { en: 'all care first hour exhausting unsafe timed medicines', ar: 'كل رعاية ساعة أولى مرهق غير آمن أدوية مؤقتة مريض منوم خطة وردية تمريض عنبر' },
      { en: 'Correct — clustered care timed analgesia early catheter removal protected rest', ar: 'صحيح — رعاية مجمعة مسكن مؤقت إزالة قسطرة مبكرة راحة محمية خطة وردية مريض منوم آمنة' },
    ],
  },
  'q-L05-043-10': {
    vignette: { en: 'Pneumonia catheter sacral redness breathless patient priority assessment first.', ar: 'التهاب رئة قسطرة احمرار عجزي مريض ضيق نفس أولوية تقييم أولا عنبر طبي منوم متدهور تنفسيا اليوم صباحا.' },
    optionRationales: [
      { en: 'Correct — assess treat breathlessness escalate immediate breathing threat first', ar: 'صحيح — قيم عالج ضيق نفس صعد تهديد تنفس فوري أولا مريض التهاب رئة منوم متدهور' },
      { en: 'reposition pressure area important after breathing stabilised assessment', ar: 'إعادة وضع منطقة ضغط مهمة بعد استقرار تنفس تقييم مريض التهاب رئة ضيق نفس' },
      { en: 'catheter change routine below acute breathlessness deterioration priority', ar: 'تغيير قسطرة روتيني أسفل أولوية تدهور ضيق نفس حاد مريض التهاب رئة منوم' },
      { en: 'documenting redness delays breathing assessment escalation pneumonia patient', ar: 'توثيق احمرار يؤخر تقييم تنفس تصعيد مريض التهاب رئة ضيق نفس منوم متدهور' },
    ],
  },
  'q-L05-043-11': {
    vignette: { en: 'Conflicting mobility instructions teams clarify responsible clinician agreed plan.', ar: 'تعليمات حركة متعارضة فرق وضح طبيب مسؤول خطة متفق عليها مريض عنبر عظام تعافي منوم اليوم بعد جراحة.' },
    optionRationales: [
      { en: 'most recent instruction may breach safety restriction set', ar: 'تعليمة أحدث قد تخترق قيد سلامة موضوع حركة مريض تعافي منوم فرق متعارضة' },
      { en: 'Correct — clarify responsible clinician document agreed mobility plan safely', ar: 'صحيح — وضح طبيب مسؤول وثق خطة حركة متفق عليها بأمان مريض تعافي منوم تعليمات متعارضة' },
      { en: 'patient deciding conflicting professional mobility restrictions unsafe burden', ar: 'مريض يقرر قيود حركة مهنية متعارضة عبء غير آمن تعافي منوم جراحة عظام' },
      { en: 'restricting mobility unresolved deconditioning clots pneumonia risks accumulate', ar: 'تقييد حركة غير محلول ضعف جلطات التهاب رئة مخاطر تتراكم مريض تعافي منوم عظام' },
    ],
  },
  'q-L05-043-12': {
    vignette: { en: 'Handover synthesis pattern likely cause actions needed next nurse.', ar: 'تركيب تسليم نمط سبب محتمل إجراءات لازمة ممرضة تالية مريض عنبر طبي منوم وردية تمريض مسائية اليوم بالعنبر.' },
    optionRationales: [
      { en: 'completed task list no watch pattern future needs', ar: 'قائمة مهام مكتملة لا نمط مراقبة احتياجات مستقبلية تسليم مريض منوم ممرضة تالية عنبر' },
      { en: 'diagnosis only omits trend cause actions outstanding needs', ar: 'تشخيص فقط يحذف اتجاها سببا إجراءات احتياجات قائمة تسليم مريض منوم ممرضة تالية عنبر' },
      { en: 'Correct — pattern likely cause actions still needed useful handover', ar: 'صحيح — نمط سبب محتمل إجراءات ما تزال لازمة تسليم مفيد مريض منوم ممرضة تالية عنبر طبي' },
      { en: 'notes summary repetition no synthesis priority action guidance', ar: 'ملخص ملاحظات تكرار لا تركيب أولوية إرشاد إجراء تسليم مريض منوم ممرضة تالية عنبر' },
    ],
  },
  // quiz-NV-L05-044 — Fundamentals Review, Exam Preparation and Safety Synthesis — Practice Questions
  'q-L05-044-01': {
    vignette: { en: 'Fundamentals exam risk recognition priority safe action clinical judgement.', ar: 'امتحان أساسيات تعرف خطر أولوية إجراء آمن حكم سريري طالب تمريض سيناريو مريض منوم إعداد اختبار اليوم.' },
    optionRationales: [
      { en: 'Correct — risk recognition priority safe action fundamentals exam judgement', ar: 'صحيح — تعرف خطر أولوية إجراء آمن حكم امتحان أساسيات تمريض سيناريو مريض منوم سلامة سريرية' },
      { en: 'memorised steps alone fail unfamiliar scenario priority judgement', ar: 'خطوات محفوظة وحدها تفشل حكم أولوية سيناريو غير مألوف امتحان أساسيات تمريض مريض منوم' },
      { en: 'instrument names trivia not patient risk safe action', ar: 'أسماء أدوات معلومات تافهة ليست خطر مريض إجراء آمن امتحان أساسيات تمريض سريري' },
      { en: 'calculation speed secondary clinical judgement safety priority recognition', ar: 'سرعة حساب ثانوية حكم سريري سلامة أولوية تعرف امتحان أساسيات تمريض مريض منوم سيناريو' },
    ],
  },
  'q-L05-044-02': {
    vignette: { en: 'Two plausible options greatest immediate risk priority choice exam.', ar: 'خياران معقولان خطر فوري أعظم اختيار أولوية امتحان طالب تمريض سيناريو مريض متدهور منوم إعداد اختبار اليوم.' },
    optionRationales: [
      { en: 'quickest performance may ignore greatest immediate patient risk', ar: 'أداء أسرع قد يتجاهل خطر مريض فوري أعظم اختيار امتحان تمريض سيناريو متدهور منوم' },
      { en: 'Correct — greatest immediate risk addressed first plausible options priority', ar: 'صحيح — خطر فوري أعظم يعالج أولا أولوية خيارات معقولة امتحان تمريض مريض متدهور منوم سيناريو' },
      { en: 'least equipment convenience not clinical risk priority rule', ar: 'أقل معدات راحة ليست قاعدة أولوية خطر سريري امتحان تمريض مريض متدهور منوم سيناريو' },
      { en: 'patient preference important below immediate life-threatening risk priority', ar: 'تفضيل مريض مهم أسفل أولوية خطر مهدد حياة فوري امتحان تمريض سيناريو متدهور منوم' },
    ],
  },
  'q-L05-044-03': {
    vignette: { en: 'Tube orifice procedure never force resistance trauma false passage.', ar: 'إجراء أنبوب فتحة لا تجبر مقاومة صدمة ممر كاذب طالب تمريض سيناريو قسطرة مريض منوم إعداد امتحان اليوم.' },
    optionRationales: [
      { en: 'largest size increases trauma resistance orifice tube insertion', ar: 'حجم أكبر يزيد صدمة مقاومة إدخال أنبوب فتحة مريض منوم إجراء تمريض سريري آمن' },
      { en: 'quick insertion force trauma false passage resistance danger', ar: 'إدخال سريع قوة صدمة ممر كاذب خطر مقاومة أنبوب فتحة مريض منوم إجراء تمريض' },
      { en: 'Correct — never force against resistance any tube orifice procedure', ar: 'صحيح — لا تجبر أبدا ضد مقاومة أي إجراء أنبوب فتحة مريض منوم صدمة ممر كاذب' },
      { en: 'lubricant only does not overcome resistance obstruction anatomy', ar: 'مزلق فقط لا يتغلب مقاومة انسداد تشريح أنبوب فتحة مريض منوم إجراء تمريض آمن' },
    ],
  },
  'q-L05-044-04': {
    vignette: { en: 'Before procedure identity two identifiers wrong-patient prevention safety check.', ar: 'قبل إجراء هوية معرفان منع مريض خاطئ فحص سلامة طالب تمريض مريض منوم عنبر طبي اليوم وردية صباحية.' },
    optionRationales: [
      { en: 'visiting time irrelevant identity procedure patient safety confirmation', ar: 'وقت زيارة غير مرتبط تأكيد هوية إجراء سلامة مريض منوم قبل تدخل تمريض سريري' },
      { en: 'shift rota staffing not patient identity procedure confirmation', ar: 'جدول وردية طاقم ليس تأكيد هوية مريض إجراء تمريض منوم سلامة مريض خاطئ منع' },
      { en: 'equipment brand irrelevant identity two identifiers safety check', ar: 'علامة معدات غير مرتبطة فحص سلامة هوية معرفان مريض منوم قبل إجراء تمريض سريري' },
      { en: 'Correct — identity two identifiers confirms correct patient before procedure', ar: 'صحيح — هوية معرفان تؤكد مريضا صحيحا قبل إجراء تمريض منوم منع حدث مريض خاطئ سلامة' },
    ],
  },
  'q-L05-044-05': {
    vignette: { en: 'Acute breathlessness during procedure stop airway breathing help oxygen.', ar: 'ضيق نفس حاد أثناء إجراء توقف مجرى هواء تنفس مساعدة أكسجين مريض منوم عنبر طبي إجراء تمريض اليوم.' },
    optionRationales: [
      { en: 'Correct — stop manage airway breathing first acute breathlessness procedure', ar: 'صحيح — توقف عالج مجرى هواء تنفس أولا ضيق نفس حاد إجراء مريض منوم مساعدة أكسجين' },
      { en: 'finishing quickly prolongs hypoxia airway threat procedure patient', ar: 'إنهاء سريع يطيل نقص أكسجة تهديد مجرى هواء إجراء مريض ضيق نفس حاد منوم' },
      { en: 'continuing reassess after delays breathing emergency help oxygen', ar: 'متابعة إعادة تقييم بعد تؤخر مساعدة طارئ تنفس أكسجين مريض ضيق نفس إجراء منوم' },
      { en: 'document waiting abandons acute breathlessness airway breathing priority', ar: 'توثيق انتظار يتخلى أولوية ضيق نفس حاد مجرى هواء تنفس مريض إجراء منوم' },
    ],
  },
  'q-L05-044-06': {
    vignette: { en: 'Revision mixed practice questions error review retention active retrieval.', ar: 'مراجعة أسئلة ممارسة مختلطة مراجعة خطأ احتفاظ استرجاع نشط طالب تمريض امتحان أساسيات إعداد دراسة اليوم مكتبة جامعية هادئة.' },
    optionRationales: [
      { en: 're-reading passive familiarity weak retention error feedback absence', ar: 'إعادة قراءة ألفة سلبية احتفاظ ضعيف غياب تغذية خطأ مراجعة طالب تمريض امتحان أساسيات' },
      { en: 'Correct — mixed practice error review active retrieval strongest retention', ar: 'صحيح — ممارسة مختلطة مراجعة خطأ استرجاع نشط احتفاظ أقوى طالب تمريض امتحان أساسيات دراسة فعالة' },
      { en: 'highlighting passive recognition little retrieval practice error learning', ar: 'تمييز تعرف سلبي ممارسة استرجاع قليلة تعلم خطأ مراجعة طالب تمريض امتحان أساسيات دراسة' },
      { en: 'videos twice passive watching weak active retrieval retention', ar: 'فيديوهات مرتين مشاهدة سلبية استرجاع نشط احتفاظ ضعيف طالب تمريض امتحان أساسيات مراجعة دراسة' },
    ],
  },
  'q-L05-044-07': {
    vignette: { en: 'Procedure knowledge why checks before common failures exam preparation.', ar: 'معرفة إجراء لماذا فحوص قبل إخفاقات شائعة إعداد امتحان طالب تمريض سيناريو مريض منوم أساسيات سلامة سريرية اليوم.' },
    optionRationales: [
      { en: 'steps only memorisation fails scenario purpose danger recognition', ar: 'خطوات فقط حفظ يفشل سيناريو غرض تعرف خطر إجراء تمريض مريض منوم امتحان أساسيات' },
      { en: 'equipment list only omits checks failures patient risks', ar: 'قائمة معدات فقط تحذف فحوص إخفاقات مخاطر مريض إجراء تمريض منوم امتحان أساسيات سلامة' },
      { en: 'Correct — why procedure checks before common failures knowledge complete', ar: 'صحيح — لماذا إجراء فحوص قبل إخفاقات شائعة معرفة كاملة طالب تمريض امتحان أساسيات مريض منوم' },
      { en: 'documentation form only bureaucratic purpose checks failures absent', ar: 'نموذج توثيق فقط غرض بيروقراطي فحوص إخفاقات غائبة إجراء تمريض مريض منوم امتحان أساسيات' },
    ],
  },
  'q-L05-044-08': {
    vignette: { en: 'Rising respiratory rate new confusion earliest deterioration warning sign.', ar: 'معدل تنفس متزايد تشوش جديد علامة تحذير تدهور أبكر مريض عنبر طبي منوم مراقبة ملاحظات اليوم وردية تمريض ليلية.' },
    optionRationales: [
      { en: 'single temperature nonspecific infection inflammation many causes deterioration', ar: 'حرارة واحدة غير نوعية عدوى التهاب أسباب كثيرة تدهور مريض منوم مراقبة علامات مبكرة' },
      { en: 'analgesia request pain subjective not reliable deterioration sign', ar: 'طلب مسكن ألم ذاتي ليس علامة تدهور موثوقة مريض منوم مراقبة تنفس تشوش مبكر' },
      { en: 'dry mouth dehydration medicines mouth breathing nonspecific sign', ar: 'فم جاف جفاف أدوية تنفس فم علامة غير نوعية تدهور مريض منوم مراقبة سريرية' },
      { en: 'Correct — rising respiratory rate new confusion early deterioration warning', ar: 'صحيح — معدل تنفس متزايد تشوش جديد تحذير تدهور مبكر مريض منوم مراقبة ملاحظات تمريض سريرية' },
    ],
  },
  'q-L05-044-09': {
    vignette: { en: 'Dependent patient mouth care oral bacteria aspiration pneumonia prevention.', ar: 'مريض معتمد عناية فم بكتيريا فموية منع التهاب رئة شفط عنبر طبي منوم ضعيف بلع اليوم وردية تمريض صباحية.' },
    optionRationales: [
      { en: 'Correct — mouth care prevents oral bacteria aspiration pneumonia infection', ar: 'صحيح — عناية فم تمنع بكتيريا فموية عدوى التهاب رئة شفط مريض معتمد منوم ضعيف بلع' },
      { en: 'falls prevention mobility environment, not mouth care aim', ar: 'منع سقوط حركة بيئة ليست هدف عناية فم مريض معتمد منوم بكتيريا فموية شفط' },
      { en: 'identification wristband checks, not oral hygiene infection prevention', ar: 'تعريف فحوص سوار معصم ليست نظافة فم منع عدوى مريض معتمد منوم ضعيف بلع' },
      { en: 'pressure injury repositioning skin, not mouth bacteria aspiration', ar: 'إصابة ضغط إعادة وضع جلد ليست بكتيريا فم شفط مريض معتمد منوم عناية فموية' },
    ],
  },
  'q-L05-044-10': {
    vignette: { en: 'Patient refusing necessary procedure explore reason risk informed refusal.', ar: 'مريض يرفض إجراء لازما استكشف سبب خطر رفض مستنير عنبر طبي منوم موافقة تمريض اليوم وردية صباحية فريق علاجي.' },
    optionRationales: [
      { en: 'performing anyway violates autonomy consent informed refusal rights', ar: 'أداء رغم ذلك ينتهك استقلال موافقة حقوق رفض مستنير مريض منوم إجراء لازم تمريض' },
      { en: 'Correct — explore reason explain risk document informed refusal autonomy', ar: 'صحيح — استكشف سببا اشرح خطرا وثق رفضا مستنيرا استقلال مريض منوم إجراء لازم موافقة تمريض' },
      { en: 'non-compliance label dismisses reasons information documentation refusal process', ar: 'وسم عدم امتثال يتجاهل أسباب معلومات توثيق عملية رفض مريض منوم إجراء لازم موافقة' },
      { en: 'family consent cannot replace competent patient procedure decision', ar: 'موافقة أسرة لا تستبدل قرار إجراء مريض كفء منوم رفض مستنير استقلال موافقة تمريض' },
    ],
  },
  'q-L05-044-11': {
    vignette: { en: 'Level aims airway skin infection fall dignity truthful record.', ar: 'أهداف مستوى مجرى هواء جلد عدوى سقوط كرامة سجل صادق طالب تمريض أساسيات مريض منوم سلامة سريرية اليوم.' },
    optionRationales: [
      { en: 'speed efficiency tidiness quiet administrative not patient safety aims', ar: 'سرعة كفاءة ترتيب هدوء إدارية ليست أهداف سلامة مريض مستوى أساسيات تمريض منوم سريري' },
      { en: 'documentation stock rota systems not unifying patient aims', ar: 'توثيق مخزون جدول أنظمة ليست أهداف مريض موحدة مستوى أساسيات تمريض منوم سلامة سريرية' },
      { en: 'Correct — open airway intact skin no infection fall dignity record', ar: 'صحيح — مجرى هواء مفتوح جلد سليم لا عدوى سقوط كرامة سجل أهداف مستوى تمريض' },
      { en: 'diagnosis prescribing discharge medical processes not fundamentals nursing aims', ar: 'تشخيص وصف خروج عمليات طبية ليست أهداف تمريض أساسيات مريض منوم سلامة كرامة سجل' },
    ],
  },
  'q-L05-044-12': {
    vignette: { en: 'Student procedures memorised freezes unfamiliar scenario principle application transfer.', ar: 'طالب إجراءات محفوظة يتجمد سيناريو غير مألوف تطبيق مبدأ نقل امتحان تمريض أساسيات إعداد دراسة اليوم مكتبة جامعية.' },
    optionRationales: [
      { en: 'memorisation already strong procedure steps known student scenario', ar: 'حفظ قوي فعلا خطوات إجراء معروفة طالب سيناريو امتحان تمريض أساسيات تطبيق مبدأ نقل' },
      { en: 'reading speed not freezing unfamiliar clinical scenario cause', ar: 'سرعة قراءة ليست سبب تجمد سيناريو سريري غير مألوف طالب تمريض امتحان أساسيات مبدأ' },
      { en: 'equipment knowledge memorised procedures gap principle transfer instead', ar: 'معرفة معدات إجراءات محفوظة فجوة نقل مبدأ بدلا طالب تمريض سيناريو غير مألوف امتحان' },
      { en: 'Correct — applying principles unfamiliar situation transfer skill gap freezing', ar: 'صحيح — تطبيق مبادئ وضع غير مألوف فجوة مهارة نقل تجمد طالب تمريض امتحان أساسيات سيناريو' },
    ],
  },
};
