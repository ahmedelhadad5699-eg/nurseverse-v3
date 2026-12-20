/**
 * Phase 37 question depth, batch 37 — quiz-NV-L14-039 (Fluid
 * Resuscitation: Crystalloids, Colloids and Balanced Strategies),
 * quiz-NV-L14-041 (Hypothermia and Hyperthermia Emergencies),
 * quiz-NV-L14-042 (Drowning and Near-Drowning: Emergency Care),
 * quiz-NV-L14-043 (End-of-Life Care in Critical Care), quiz-NV-L14-044
 * (Handover and Communication in Emergency and Critical Care) and
 * quiz-NV-L14-045 (Clinical Integration and Case Synthesis in Emergency
 * and Critical Care).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH37_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L14-039 — Fluid Resuscitation: Crystalloids, Colloids and Balanced Strategies
  'q-L14-039-01': {
    vignette: { en: 'A hypotensive patient needs resuscitation fluid and several crystalloid bags are available.', ar: 'مريض منخفض الضغط يحتاج سائل إنعاش وتتوفر أكياس بلوريات عدة.' },
    optionRationales: [
      { en: 'Saline carries a chloride load well above plasma, so it is not the closest match.', ar: 'الملح يحمل حمل كلوريد أعلى بكثير من البلازما، لذا ليس الأقرب مطابقة.' },
      { en: 'Correct — balanced solutions resemble plasma in chloride and buffer content most closely.', ar: 'صحيح — المحاليل المتوازنة تقارب البلازما في محتوى الكلوريد والمنظم أكثر من غيرها.' },
      { en: 'Dextrose solution is mostly free water once the sugar is metabolised.', ar: 'محلول الدكستروز ماء حر في معظمه بعد استقلاب السكر.' },
      { en: 'Hypertonic saline is far more concentrated than plasma and used for specific indications.', ar: 'الملح مفرط التوتر أكثر تركيزاً بكثير من البلازما ويُستخدم لدواعٍ خاصة.' },
    ],
  },
  'q-L14-039-02': {
    vignette: { en: 'After large-volume saline resuscitation the blood gas shows a worsening acidosis.', ar: 'بعد إنعاش بملح كبير الحجم يظهر غاز الدم حماضاً متفاقماً.' },
    optionRationales: [
      { en: 'Correct — the excess chloride load drives hyperchloraemic metabolic acidosis.', ar: 'صحيح — حمل الكلوريد الزائد يدفع حماضاً استقلابياً بفرط الكلور.' },
      { en: 'Saline adds chloride, so chloride rises rather than falls.', ar: 'الملح يضيف كلوريداً، لذا يرتفع الكلوريد لا ينخفض.' },
      { en: 'Saline contains no calcium and does not raise serum calcium.', ar: 'الملح لا يحتوي كالسيوم ولا يرفع كالسيوم المصل.' },
      { en: 'The disturbance produced is acidosis, the opposite of alkalosis.', ar: 'الاضطراب الناتج حماض، عكس القلاء.' },
    ],
  },
  'q-L14-039-03': {
    vignette: { en: 'A trauma patient is bleeding heavily, cold and hypotensive despite initial measures.', ar: 'مريض رضح ينزف بشدة بارد ومنخفض الضغط رغم التدابير الأولية.' },
    optionRationales: [
      { en: 'Large crystalloid volumes dilute clotting factors and worsen bleeding.', ar: 'أحجام بلوريات كبيرة تميع عوامل التخثر وتسوء النزف.' },
      { en: 'Correct — blood products replace what was lost, including clotting capacity.', ar: 'صحيح — منتجات الدم تعوض ما فُقد، بما فيه قدرة التخثر.' },
      { en: 'Dextrose provides no oxygen carriage or clotting factors for haemorrhage.', ar: 'الدكستروز لا يوفر حمل أكسجين أو عوامل تخثر للنزف.' },
      { en: 'Albumin alone cannot replace red cells, platelets or clotting factors.', ar: 'الألبومين وحده لا يعوض الكريات الحمر أو الصفيحات أو عوامل التخثر.' },
    ],
  },
  'q-L14-039-04': {
    vignette: { en: 'A fluid bolus finishes and the nurse returns to reassess the patient.', ar: 'تنتهي جرعة سائل وتعود الممرضة لإعادة تقييم المريض.' },
    optionRationales: [
      { en: 'Pressure alone misses perfusion signs and early lung congestion.', ar: 'الضغط وحده يفوّت علامات التروية واحتقان الرئة المبكر.' },
      { en: 'Correct — perfusion endpoints plus lung sounds judge both benefit and tolerance.', ar: 'صحيح — نقاط التروية مع أصوات الرئة تحكم على الفائدة والتحمل معاً.' },
      { en: 'Temperature does not show whether fluid restored perfusion or flooded lungs.', ar: 'الحرارة لا تظهر إن استعاد السائل التروية أو غمر الرئتين.' },
      { en: 'Weight tracks cumulative balance over time, not the immediate bolus response.', ar: 'الوزن يتتبع التوازن التراكمي عبر الزمن، لا استجابة الجرعة الفورية.' },
    ],
  },
  'q-L14-039-05': {
    vignette: { en: 'After repeated boluses a patient needs more oxygen and breathes faster.', ar: 'بعد جرعات متكررة يحتاج مريض أكسجين أكثر ويتنفس أسرع.' },
    optionRationales: [
      { en: 'Falling venous pressure suggests less filling, not fluid overload.', ar: 'هبوط الضغط الوريدي يوحي بامتلاء أقل، لا بتحميل سوائل زائد.' },
      { en: 'Correct — rising venous pressure, crackles and falling saturation signal pulmonary congestion.', ar: 'صحيح — ضغط وريدي صاعد وخراخر وتشبع هابط تشير لاحتقان رئوي.' },
      { en: 'Better urine output alone usually means perfusion improved, not overload.', ar: 'تحسن إخراج البول وحده يعني عادة تحسن التروية، لا التحميل الزائد.' },
      { en: 'Warm dry skin is a perfusion sign, not a marker of overload.', ar: 'جلد دافئ جاف علامة تروية، لا مؤشر تحميل زائد.' },
    ],
  },
  'q-L14-039-06': {
    vignette: { en: 'A patient with known heart failure is hypotensive and poorly perfused.', ar: 'مريض بقصور قلب معروف منخفض الضغط وضعيف التروية.' },
    optionRationales: [
      { en: 'Large rapid boluses can flood lungs that a failing heart cannot handle.', ar: 'جرعات كبيرة سريعة قد تغمر رئتين لا يتحملهما قلب فاشل.' },
      { en: 'Correct — small aliquots with close monitoring test response while limiting harm.', ar: 'صحيح — دفعات صغيرة بمراقبة دقيقة تختبر الاستجابة مع حد الضرر.' },
      { en: 'Withholding all fluid abandons a hypotensive patient who may still respond.', ar: 'حجب كل السوائل يتخلى عن مريض منخفض الضغط قد يستجيب بعد.' },
      { en: 'Dextrose does not restore circulating volume effectively in hypotension.', ar: 'الدكستروز لا يستعيد حجم الدورة بفعالية في هبوط الضغط.' },
    ],
  },
  'q-L14-039-07': {
    vignette: { en: 'The team debates whether another bolus will actually raise cardiac output.', ar: 'يتناقش الفريق إن كانت جرعة أخرى سترفع النتاج القلبي فعلاً.' },
    optionRationales: [
      { en: 'A fixed volume ignores individual response and risks overload in non-responders.', ar: 'حجم ثابت يتجاهل الاستجابة الفردية ويخاطر بالتحميل الزائد لغير المستجيبين.' },
      { en: 'Correct — a rise in stroke volume or pulse pressure proves the heart uses volume.', ar: 'صحيح — ارتفاع حجم الضربة أو ضغط النبض يثبت أن القلب يستخدم الحجم.' },
      { en: 'Age predicts risk generally but not whether this bolus will work.', ar: 'العمر يتنبأ بالخطر عموماً لا إن كانت هذه الجرعة ستعمل.' },
      { en: 'Haemoglobin reflects oxygen carriage, not dynamic fluid responsiveness.', ar: 'الهيموجلوبين يعكس حمل الأكسجين، لا الاستجابة الديناميكية للسوائل.' },
    ],
  },
  'q-L14-039-08': {
    vignette: { en: 'A head-injured patient with raised intracranial pressure needs intravenous fluid.', ar: 'مريض بإصابة رأس وارتفاع ضغط قحفي يحتاج سائلاً وريدياً.' },
    optionRationales: [
      { en: 'Isotonic saline maintains osmolality and is acceptable in this setting.', ar: 'الملح متساوي التوتر يحافظ على الأسمولية ومقبول في هذا الوضع.' },
      { en: 'Correct — hypotonic fluid lowers osmolality and drives water into swollen brain.', ar: 'صحيح — السائل منخفض التوتر يخفض الأسمولية ويدفع الماء داخل دماغ متورم.' },
      { en: 'Balanced crystalloid is isotonic and does not worsen brain oedema this way.', ar: 'البلوري المتوازن متساوي التوتر ولا يسوء وذمة الدماغ بهذه الطريقة.' },
      { en: 'Blood products treat haemorrhage and are not avoided for intracranial pressure.', ar: 'منتجات الدم تعالج النزف ولا تُتجنب لأجل الضغط القحفي.' },
    ],
  },
  'q-L14-039-09': {
    vignette: { en: 'Several clinicians have given boluses across the shift to one patient.', ar: 'أعطى أطباء عدة جرعات عبر المناوبة لمريض واحد.' },
    optionRationales: [
      { en: 'Billing never justifies the record; clinical decisions depend on it.', ar: 'الفوترة لا تبرر السجل أبداً؛ فالقرارات السريرية تعتمد عليه.' },
      { en: 'Correct — timed volumes with responses show cumulative effect and early harm.', ar: 'صحيح — أحجام موقوتة مع الاستجابات تظهر الأثر التراكمي والضرر المبكر.' },
      { en: 'Good documentation adds charting, but it prevents dangerous repeated boluses.', ar: 'التوثيق الجيد يضيف تسجيلاً، لكنه يمنع جرعات متكررة خطيرة.' },
      { en: 'Undocumented fluid is invisible to the next clinician and unsafe.', ar: 'سائل غير موثق غير مرئي للطبيب التالي وغير آمن.' },
    ],
  },
  'q-L14-039-10': {
    vignette: { en: 'A colleague asks whether an expensive colloid would resuscitate better.', ar: 'يسأل زميل إن كان غروي مكلف سينعش بشكل أفضل.' },
    optionRationales: [
      { en: 'Trials have not shown a clear mortality reduction from colloids.', ar: 'التجارب لم تظهر خفضاً واضحاً للوفيات من الغرويات.' },
      { en: 'Correct — colloids cost more without a proven survival advantage over crystalloids.', ar: 'صحيح — الغرويات أغلى بلا ميزة بقاء مثبتة على البلوريات.' },
      { en: 'Crystalloids remain first-line in sepsis; colloids are not always preferred.', ar: 'البلوريات تبقى خطاً أول في الإنتان؛ والغرويات ليست مفضلة دائماً.' },
      { en: 'Colloid solutions are suspended in salt solutions and do contain sodium.', ar: 'محاليل الغرويات معلقة في محاليل ملحية وتحتوي صوديوم فعلاً.' },
    ],
  },
  'q-L14-039-11': {
    vignette: { en: 'A profoundly dehydrated patient in diabetic ketoacidosis arrives for treatment.', ar: 'يصل مريض جاف بشدة في حماض كيتوني سكري للعلاج.' },
    optionRationales: [
      { en: 'Dextrose first would worsen hyperglycaemia before the deficit is corrected.', ar: 'الدكستروز أولاً سيسوء فرط الجلوكوز قبل تصحيح العجز.' },
      { en: 'Correct — isotonic crystalloid restores perfusion and corrects the fluid deficit first.', ar: 'صحيح — البلوري متساوي التوتر يستعيد التروية ويصحح عجز السوائل أولاً.' },
      { en: 'Albumin is not first-line fluid for the ketoacidosis volume deficit.', ar: 'الألبومين ليس سائل خط أول لعجز حجم الحماض الكيتوني.' },
      { en: 'Hypertonic saline has no routine role in ketoacidosis resuscitation.', ar: 'الملح مفرط التوتر بلا دور روتيني في إنعاش الحماض الكيتوني.' },
    ],
  },
  'q-L14-039-12': {
    vignette: { en: 'After large-volume saline a patient sits bolt upright, breathless with crackles.', ar: 'بعد ملح كبير الحجم يجلس مريض منتصباً ضيق النفس مع خراخر.' },
    optionRationales: [
      { en: 'Another bolus adds volume to already flooded lungs.', ar: 'جرعة أخرى تضيف حجماً لرئتين مغمرتين أصلاً.' },
      { en: 'Correct — stop fluid, sit up, give oxygen and escalate for pulmonary oedema.', ar: 'صحيح — أوقف السائل وأجلسه وأعطِ أكسجيناً وصعّد لوذمة رئوية.' },
      { en: 'Increasing the rate accelerates the overload causing the breathlessness.', ar: 'زيادة المعدل تسرع التحميل الزائد المسبب لضيق النفس.' },
      { en: 'Potassium does not treat pulmonary oedema and may harm if levels rise.', ar: 'البوتاسيوم لا يعالج الوذمة الرئوية وقد يضر إن ارتفعت مستوياته.' },
    ],
  },
  // quiz-NV-L14-041 — Hypothermia and Hyperthermia Emergencies
  'q-L14-041-01': {
    vignette: { en: 'A patient found outdoors overnight has a very low core temperature recorded.', ar: 'مريض وُجد خارجاً ليلاً سُجلت له حرارة مركزية منخفضة جداً.' },
    optionRationales: [
      { en: 'That threshold marks hypothermia beginning, not its severe stage.', ar: 'تلك العتبة تعلم بدء انخفاض الحرارة، لا مرحلته الشديدة.' },
      { en: 'That range is moderate hypothermia, dangerous but not yet severe.', ar: 'ذلك النطاق انخفاض حرارة متوسط، خطير لكنه ليس شديداً بعد.' },
      { en: 'Correct — below this core temperature arrhythmia and arrest risk rise sharply.', ar: 'صحيح — دون هذه الحرارة المركزية يرتفع خطر اضطراب النظم والتوقف بشدة.' },
      { en: 'That value is below the severe threshold, not where severity begins.', ar: 'تلك القيمة دون عتبة الشدة، لا حيث تبدأ الشدة.' },
    ],
  },
  'q-L14-041-02': {
    vignette: { en: 'A cold patient who was shivering vigorously now lies still and confused.', ar: 'مريض بارد كان يرتجف بقوة يستلقي الآن ساكناً مرتبكاً.' },
    optionRationales: [
      { en: 'Vigorous shivering shows heat generation still working, an earlier stage.', ar: 'ارتجاف قوي يظهر توليد حرارة ما زال يعمل، مرحلة أبكر.' },
      { en: 'Correct — lost shivering with bradycardia and confusion means compensatory failure.', ar: 'صحيح — فقدان الارتجاف مع بطء قلب وارتباك يعني فشل التعويض.' },
      { en: 'Sweating belongs to heat illness, not worsening hypothermia.', ar: 'التعرق ينتمي لمرض الحرارة، لا لتفاقم انخفاض الحرارة.' },
      { en: 'Fever is raised temperature, the opposite direction of travel.', ar: 'الحمى حرارة مرتفعة، الاتجاه المعاكس للسير.' },
    ],
  },
  'q-L14-041-03': {
    vignette: { en: 'A hypothermic patient remains in cardiac arrest while rewarming is arranged.', ar: 'يبقى مريض منخفض الحرارة في توقف قلب بينما تُرتب إعادة التدفئة.' },
    optionRationales: [
      { en: 'Stopping early abandons patients whose cold brain may still recover.', ar: 'التوقف مبكراً يتخلى عن مرضى قد يتعافى دماغهم البارد بعد.' },
      { en: 'Correct — cold protects the brain, so prolonged resuscitation during rewarming is justified.', ar: 'صحيح — البرد يحمي الدماغ، لذا الإنعاش المطول أثناء إعادة التدفئة مبرر.' },
      { en: 'Avoiding resuscitation denies a recognised chance of intact survival.', ar: 'تجنب الإنعاش ينكر فرصة معروفة لبقاء سليم.' },
      { en: 'Shock limits ignore that defibrillation may succeed only after rewarming.', ar: 'حدود الصدمات تتجاهل أن إزالة الرجفان قد تنجح فقط بعد إعادة التدفئة.' },
    ],
  },
  'q-L14-041-04': {
    vignette: { en: 'Staff prepare to move a severely hypothermic patient onto a trolley.', ar: 'يستعد الطاقم لنقل مريض شديد انخفاض الحرارة إلى نقالة.' },
    optionRationales: [
      { en: 'Waking is not the concern; provoking a lethal rhythm is.', ar: 'الإيقاظ ليس القلق؛ إثارة نظم قاتل هو القلق.' },
      { en: 'Correct — the cold myocardium is irritable and rough movement can trigger fibrillation.', ar: 'صحيح — عضلة القلب الباردة متهيجة والحركة الخشنة قد تثير الرجفان.' },
      { en: 'Sheet cleanliness is irrelevant beside the arrhythmia risk of handling.', ar: 'نظافة الأغطية غير مهمة بجانب خطر اضطراب النظم من المناولة.' },
      { en: 'Sweating is not a feature to prevent in a hypothermic patient.', ar: 'التعرق ليس سمة تُمنع لدى مريض منخفض الحرارة.' },
    ],
  },
  'q-L14-041-05': {
    vignette: { en: 'A collapsed worker in a heatwave is hot, confused and disoriented.', ar: 'عامل منهار في موجة حر ساخن مرتبك ومشوش التوجه.' },
    optionRationales: [
      { en: 'Correct — extreme temperature with altered mental state defines heat stroke.', ar: 'صحيح — حرارة قصوى مع حالة عقلية متغيرة تعرّف ضربة الحر.' },
      { en: 'Heavy sweating with normal temperature is heat exhaustion territory, not stroke.', ar: 'تعرق غزير بحرارة طبيعية مجال إنهاك حر، لا ضربة.' },
      { en: 'Mild headache alone lacks the organ dysfunction of heat stroke.', ar: 'صداع خفيف وحده يفتقر لاختلال الأعضاء في ضربة الحر.' },
      { en: 'Heart rate usually rises in heat stroke; bradycardia is not characteristic.', ar: 'نبض القلب يرتفع عادة في ضربة الحر؛ وبطء القلب ليس مميزاً.' },
    ],
  },
  'q-L14-041-06': {
    vignette: { en: 'Heat stroke is confirmed and the team gathers cooling equipment urgently.', ar: 'تُؤكد ضربة الحر ويجمع الفريق معدات التبريد عاجلاً.' },
    optionRationales: [
      { en: 'Correct — rapid cooling plus fluid and organ support determines outcome.', ar: 'صحيح — تبريد سريع مع سوائل ودعم أعضاء يقرر النتيجة.' },
      { en: 'Antipyretics alone cannot lower a temperature driven by failed heat loss.', ar: 'خافضات الحرارة وحدها لا تخفض حرارة يدفعها فشل فقد الحرارة.' },
      { en: 'Warm blankets trap heat and worsen the life-threatening hyperthermia.', ar: 'أغطية دافئة تحبس الحرارة وتسوء فرط الحرارة المهدد للحياة.' },
      { en: 'Oral rehydration alone is far too slow for a confused heat-stroke patient.', ar: 'إماهة فموية وحدها أبطأ بكثير لمريض ضربة حر مرتبك.' },
    ],
  },
  'q-L14-041-07': {
    vignette: { en: 'A very hot patient receives an antipyretic with no fall in temperature.', ar: 'مريض ساخن جداً يتلقى خافض حرارة بلا هبوط في الحرارة.' },
    optionRationales: [
      { en: 'Infective fever raises the set point, so antipyretics can work there.', ar: 'حمى العدوى ترفع نقطة الضبط، لذا خافضات الحرارة قد تعمل هناك.' },
      { en: 'Correct — in hyperthermia the set point is normal, so antipyretics fail.', ar: 'صحيح — في فرط الحرارة نقطة الضبط طبيعية، لذا تفشل خافضات الحرارة.' },
      { en: 'Post-operative fever is a set-point fever that may respond to antipyretics.', ar: 'حمى ما بعد الجراحة حمى نقطة ضبط قد تستجيب لخافضات الحرارة.' },
      { en: 'Pneumonia fever is infective and antipyretics can lower it.', ar: 'حمى الالتهاب الرئوي عدوية وخافضات الحرارة قد تخفضها.' },
    ],
  },
  'q-L14-041-08': {
    vignette: { en: 'After starting an antipsychotic a patient becomes rigid, febrile and unstable.', ar: 'بعد بدء مضاد ذهان يصبح مريض متصلباً محموماً وغير مستقر.' },
    optionRationales: [
      { en: 'Correct — rigidity, high fever and autonomic instability after antipsychotics signal this syndrome.', ar: 'صحيح — تصلب وحمى عالية وعدم استقرار ذاتي بعد مضادات الذهان تشير لهذه المتلازمة.' },
      { en: 'Flushing with diarrhoea points toward serotonin excess or other causes.', ar: 'احمرار مع إسهال يشير نحو فرط سيروتونين أو أسباب أخرى.' },
      { en: 'Clonus and hyperreflexia characterise serotonin syndrome, not this syndrome.', ar: 'الرمع وفرط المنعكسات يميزان متلازمة السيروتونين، لا هذه المتلازمة.' },
      { en: 'Bradycardia with hypothermia is the opposite temperature and autonomic picture.', ar: 'بطء قلب مع انخفاض حرارة صورة الحرارة والذاتي المعاكسة.' },
    ],
  },
  'q-L14-041-09': {
    vignette: { en: 'A heat-stroke patient cools down and the team watches for organ injury.', ar: 'يبرد مريض ضربة حر ويراقب الفريق إصابة الأعضاء.' },
    optionRationales: [
      { en: 'Correct — muscle breakdown releases myoglobin that injures kidneys after heat stroke.', ar: 'صحيح — تكسر العضلات يطلق ميوجلوبيناً يصيب الكليتين بعد ضربة الحر.' },
      { en: 'Glucose problems may occur but are not the anticipated organ complication.', ar: 'مشاكل الجلوكوز قد تحدث لكنها ليست مضاعفة الأعضاء المتوقعة.' },
      { en: 'Coagulation typically worsens toward disseminated clotting, never improves.', ar: 'التخثر يسوء عادة نحو تخثر منتشر، أبداً لا يتحسن.' },
      { en: 'Tachycardia accompanies heat stroke; bradycardia is not the expected complication.', ar: 'تسارع القلب يرافق ضربة الحر؛ وبطء القلب ليس المضاعفة المتوقعة.' },
    ],
  },
  'q-L14-041-10': {
    vignette: { en: 'Severe hypothermia with cardiac arrest needs rewarming faster than blankets allow.', ar: 'انخفاض حرارة شديد مع توقف قلب يحتاج إعادة تدفئة أسرع مما تسمح الأغطية.' },
    optionRationales: [
      { en: 'A single blanket only insulates and cannot rewarm an arrested patient.', ar: 'بطانية واحدة تعزل فقط ولا تستطيع إعادة تدفئة مريض متوقف.' },
      { en: 'Correct — warmed fluids or extracorporeal circulation rewarm the core actively.', ar: 'صحيح — سوائل مدفأة أو دورة خارج الجسم تعيد تدفئة المركز بنشاط.' },
      { en: 'Warm drinks are impossible in arrest and far too slow anyway.', ar: 'مشروبات دافئة مستحيلة في التوقف وأبطأ بكثير على أي حال.' },
      { en: 'Vigorous massage risks arrhythmia and does not rewarm the core.', ar: 'تدليك قوي يخاطر باضطراب نظم ولا يعيد تدفئة المركز.' },
    ],
  },
  'q-L14-041-11': {
    vignette: { en: 'Several patients are assessed on a freezing night for hypothermia risk.', ar: 'يُقيّم مرضى عدة في ليلة متجمدة لخطر انخفاض الحرارة.' },
    optionRationales: [
      { en: 'A young athlete indoors generates heat and is sheltered from cold.', ar: 'رياضي شاب داخلاً يولد حرارة ومحمي من البرد.' },
      { en: 'Correct — an older person immobile outdoors overnight loses heat for hours.', ar: 'صحيح — مسن غير متحرك خارجاً ليلاً يفقد حرارة لساعات.' },
      { en: 'A warm room protects the child from environmental heat loss.', ar: 'غرفة دافئة تحمي الطفل من فقد حرارة بيئي.' },
      { en: 'Fever raises temperature, moving away from hypothermia risk.', ar: 'الحمى ترفع الحرارة مبتعدة عن خطر انخفاضها.' },
    ],
  },
  'q-L14-041-12': {
    vignette: { en: 'A marathon runner arrives confused and extremely hot after racing in heat.', ar: 'يصل عداء ماراثون مرتبكاً وساخناً بشدة بعد سباق في الحر.' },
    optionRationales: [
      { en: 'An antipyretic with observation wastes the cooling window that saves organs.', ar: 'خافض حرارة مع ملاحظة يهدر نافذة التبريد التي تنقذ الأعضاء.' },
      { en: 'Correct — exertional heat stroke needs rapid cooling, fluids and organ monitoring.', ar: 'صحيح — ضربة حر جهدية تحتاج تبريداً سريعاً وسوائل ومراقبة أعضاء.' },
      { en: 'Blankets trap heat in a patient already dangerously overheated.', ar: 'الأغطية تحبس حرارة لدى مريض محموم بشكل خطير أصلاً.' },
      { en: 'Warm fluids add heat when the priority is removing it fast.', ar: 'سوائل دافئة تضيف حرارة حين الأولوية إزالتها بسرعة.' },
    ],
  },
  // quiz-NV-L14-042 — Drowning and Near-Drowning: Emergency Care
  'q-L14-042-01': {
    vignette: { en: 'A submerged patient is pulled out apnoeic, cyanosed and unresponsive.', ar: 'مريض مغمور يُسحب خارجاً بلا تنفس مزرقاً وغير مستجيب.' },
    optionRationales: [
      { en: 'Hypothermia may accompany drowning but is not the main killing mechanism.', ar: 'انخفاض الحرارة قد يرافق الغرق لكنه ليس آلية القتل الرئيسية.' },
      { en: 'Correct — water in the airway blocks gas exchange, causing lethal hypoxia.', ar: 'صحيح — ماء في مجرى الهواء يسد تبادل الغاز مسبباً نقص أكسجة قاتلاً.' },
      { en: 'Low glucose does not explain apnoea after submersion in water.', ar: 'جلوكوز منخفض لا يفسر انقطاع تنفس بعد غمر في الماء.' },
      { en: 'Head injury can coexist but drowning itself kills through hypoxia.', ar: 'إصابة الرأس قد تتعايش لكن الغرق نفسه يقتل عبر نقص الأكسجة.' },
    ],
  },
  'q-L14-042-02': {
    vignette: { en: 'A bystander wants to tip the rescued patient up to drain the lungs.', ar: 'يريد مار قلب المريض المنقذ لتصريف الرئتين.' },
    optionRationales: [
      { en: 'Ventilation is the first priority; draining attempts only delay it.', ar: 'التهوية الأولوية الأولى؛ ومحاولات التصريف تؤخرها فقط.' },
      { en: 'Correct — draining wastes time, delays ventilation and provokes aspiration.', ar: 'صحيح — التصريف يهدر الوقت ويؤخر التهوية ويثير الاستنشاق.' },
      { en: 'CPR must never wait for a manoeuvre that does not clear lungs.', ar: 'الإنعاش يجب ألا ينتظر أبداً مناورة لا تصفي الرئتين.' },
      { en: 'Salt water is absorbed too; draining helps in neither type.', ar: 'الماء المالح يُمتص أيضاً؛ والتصريف لا يساعد في أي نوع.' },
    ],
  },
  'q-L14-042-03': {
    vignette: { en: 'A drowning victim has no pulse and rescuers begin resuscitation.', ar: 'ضحية غرق بلا نبض ويبدأ المنقذون الإنعاش.' },
    optionRationales: [
      { en: 'Compressions first suit primary cardiac arrest, not hypoxic drowning arrest.', ar: 'الضغطات أولاً تناسب توقف قلب أولياً، لا توقف غرق ناقص الأكسجة.' },
      { en: 'Correct — rescue breaths first treat the hypoxia that caused this arrest.', ar: 'صحيح — أنفاس إنقاذ أولاً تعالج نقص الأكسجة الذي سبب هذا التوقف.' },
      { en: 'A shock treats shockable rhythms after oxygenation, not as the opening step.', ar: 'الصدمة تعالج نظماً قابلة للصدم بعد الأكسجة، لا كخطوة افتتاحية.' },
      { en: 'Abdominal thrusts treat choking obstruction, not water in the airway.', ar: 'دفعات البطن تعالج انسداد اختناق، لا ماء في مجرى الهواء.' },
    ],
  },
  'q-L14-042-04': {
    vignette: { en: 'A person struggles in deep water while untrained bystanders watch from the bank.', ar: 'شخص يكافح في ماء عميق بينما يراقب مارة غير مدربين من الضفة.' },
    optionRationales: [
      { en: 'Swimming out untrained commonly creates a second drowning victim.', ar: 'السباحة خارجاً بلا تدريب تخلق عادة ضحية غرق ثانية.' },
      { en: 'Correct — rescuer safety first: reach, throw or use a boat.', ar: 'صحيح — سلامة المنقذ أولاً: مد أو ارمِ أو استخدم قارباً.' },
      { en: 'Diving to search endangers the rescuer in unknown water.', ar: 'الغوص للبحث يعرض المنقذ للخطر في ماء مجهول.' },
      { en: 'Waiting passively wastes minutes when reach or throw could help.', ar: 'الانتظار السلبي يهدر دقائق حين المد أو الرمي قد يساعد.' },
    ],
  },
  'q-L14-042-05': {
    vignette: { en: 'A rescued swimmer looks well, breathes comfortably and wants to leave.', ar: 'سباح منقذ يبدو جيداً يتنفس براحة ويريد المغادرة.' },
    optionRationales: [
      { en: 'Immediate discharge misses delayed pulmonary oedema hours later.', ar: 'الخروج الفوري يفوّت وذمة رئوية متأخرة بعد ساعات.' },
      { en: 'Correct — observation with oxygen to target catches delayed hypoxia safely.', ar: 'صحيح — ملاحظة مع أكسجين للهدف تلتقط نقص أكسجة متأخراً بأمان.' },
      { en: 'Oral fluids do not monitor lungs for developing oedema.', ar: 'سوائل فموية لا تراقب الرئتين لوذمة متطورة.' },
      { en: 'Advice alone cannot detect falling saturation at home unmonitored.', ar: 'نصيحة وحدها لا تكشف تشبعاً هابطاً في البيت بلا مراقبة.' },
    ],
  },
  'q-L14-042-06': {
    vignette: { en: 'A diver strikes the bottom of a shallow pool head first.', ar: 'غواص يضرب قاع مسبح ضحل برأسه أولاً.' },
    optionRationales: [
      { en: 'Correct — axial loading on impact commonly injures the cervical spine.', ar: 'صحيح — حمل محوري عند الاصطدام يصيب عادة العمود الفقري العنقي.' },
      { en: 'An ankle sprain does not fit a head-first shallow-water impact.', ar: 'التواء كاحل لا يناسب اصطدام ماء ضحل بالرأس أولاً.' },
      { en: 'Hip fracture follows falls onto the hip, not head-first diving.', ar: 'كسر الورك يتبع سقوطاً على الورك، لا غوصاً بالرأس أولاً.' },
      { en: 'Wrist fracture is not the classic injury of this mechanism.', ar: 'كسر المعصم ليس الإصابة الكلاسيكية لهذه الآلية.' },
    ],
  },
  'q-L14-042-07': {
    vignette: { en: 'The rescue team hands over a near-drowning patient to the emergency department.', ar: 'يسلم فريق الإنقاذ مريض شبه غرق لقسم الطوارئ.' },
    optionRationales: [
      { en: 'Favourite sport has no bearing on prognosis or treatment.', ar: 'رياضة مفضلة بلا أثر على الإنذار أو العلاج.' },
      { en: 'Correct — water type, temperature, submersion time and rescue details guide prognosis.', ar: 'صحيح — نوع الماء وحرارته ووقت الغمر وتفاصيل الإنقاذ توجه الإنذار.' },
      { en: 'Shoe size contributes nothing to assessing submersion injury.', ar: 'مقاس الحذاء لا يسهم بشيء في تقييم إصابة الغمر.' },
      { en: 'Ward number locates the patient, not the severity of drowning.', ar: 'رقم الجناح يحدد موقع المريض، لا شدة الغرق.' },
    ],
  },
  'q-L14-042-08': {
    vignette: { en: 'Hours after near-drowning a patient becomes increasingly breathless and hypoxic.', ar: 'بعد ساعات من شبه غرق يصبح مريض ضيق النفس وناقص الأكسجة متزايداً.' },
    optionRationales: [
      { en: 'Correct — aspiration inflammation and surfactant loss progress to respiratory distress.', ar: 'صحيح — التهاب الاستنشاق وفقد المادة الفعالة سطحياً يتقدمان لضائقة تنفسية.' },
      { en: 'Hypertension is not the characteristic delayed lung complication.', ar: 'ارتفاع الضغط ليس مضاعفة الرئة المتأخرة المميزة.' },
      { en: 'Constipation does not explain progressive breathlessness after aspiration.', ar: 'الإمساك لا يفسر ضيق نفس متقدماً بعد الاستنشاق.' },
      { en: 'High glucose is not the common delayed complication watched for.', ar: 'جلوكوز عالٍ ليس المضاعفة المتأخرة الشائعة المراقبة.' },
    ],
  },
  'q-L14-042-09': {
    vignette: { en: 'A community plans drowning prevention around pools and open water.', ar: 'يخطط مجتمع لوقاية من الغرق حول المسابح والماء المفتوح.' },
    optionRationales: [
      { en: 'Swimming lessons help but alone do not prevent most child drownings.', ar: 'دروس السباحة تساعد لكنها وحدها لا تمنع معظم غرق الأطفال.' },
      { en: 'Correct — supervision with fencing and life jackets gives layered, proven protection.', ar: 'صحيح — إشراف مع سياج وسترات نجاة يعطي حماية متطبقة مثبتة.' },
      { en: 'Avoiding all water is impractical and not the evidenced strategy.', ar: 'تجنب كل الماء غير عملي وليس الاستراتيجية المثبتة.' },
      { en: 'Swimming alone at night removes supervision and maximises risk.', ar: 'السباحة وحيداً ليلاً تزيل الإشراف وتعظم الخطر.' },
    ],
  },
  'q-L14-042-10': {
    vignette: { en: 'A cold-water drowning victim remains pulseless despite prolonged CPR.', ar: 'ضحية غرق ماء بارد تبقى بلا نبض رغم إنعاش مطول.' },
    optionRationales: [
      { en: 'Stopping ignores brain protection from cold-water hypothermia.', ar: 'التوقف يتجاهل حماية الدماغ من انخفاض حرارة الماء البارد.' },
      { en: 'Correct — continue resuscitation while rewarming; cold-water survival is documented.', ar: 'صحيح — واصل الإنعاش أثناء إعادة التدفئة؛ فبقاء الماء البارد موثق.' },
      { en: 'Oral fluids in a pulseless patient are aspirated, never helpful.', ar: 'سوائل فموية لدى مريض بلا نبض تُستنشق، أبداً لا تساعد.' },
      { en: 'Declaring death before rewarming misses potentially reversible hypothermic arrest.', ar: 'إعلان الوفاة قبل إعادة التدفئة يفوّت توقفاً منخفض الحرارة قابلاً للعكس محتملاً.' },
    ],
  },
  'q-L14-042-11': {
    vignette: { en: 'Oxygen runs for a near-drowning patient whose saturation is recovering.', ar: 'يجري الأكسجين لمريض شبه غرق يتعافى تشبعه.' },
    optionRationales: [
      { en: 'That lower range suits chronic carbon dioxide retainers, not near-drowning.', ar: 'ذلك النطاق الأدنى يناسب محتجزي ثاني أكسيد كربون مزمنين، لا شبه الغرق.' },
      { en: 'Correct — a normal saturation range corrects hypoxia without prolonged hyperoxia harm.', ar: 'صحيح — نطاق تشبع طبيعي يصحح نقص الأكسجة دون ضرر فرط أكسجة مطول.' },
      { en: 'Sustained maximal saturation exposes recovering lungs to hyperoxia injury.', ar: 'تشبع أقصى مستمر يعرض رئتين متعافيتين لإصابة فرط أكسجة.' },
      { en: 'Without a target, oxygen is given blindly and hypoxia or excess is missed.', ar: 'بلا هدف يُعطى الأكسجين أعمى ويُفوّت نقص أو فرط.' },
    ],
  },
  'q-L14-042-12': {
    vignette: { en: 'A near-drowning patient under observation changes during the nursing round.', ar: 'مريض شبه غرق تحت الملاحظة يتغير أثناء جولة التمريض.' },
    optionRationales: [
      { en: 'Mild tiredness after rescue is expected and needs routine observation.', ar: 'تعب خفيف بعد الإنقاذ متوقع ويحتاج ملاحظة روتينية.' },
      { en: 'Correct — rising respiratory rate, falling saturation and confusion demand urgent escalation.', ar: 'صحيح — معدل تنفس صاعد وتشبع هابط وارتباك تتطلب تصعيداً عاجلاً.' },
      { en: 'A dry cough alone, without hypoxia, is watched rather than escalated urgently.', ar: 'سعال جاف وحده، دون نقص أكسجة، يُراقب لا يُصعّد عاجلاً.' },
      { en: 'A normal chest examination is reassuring, not a reason to escalate.', ar: 'فحص صدر طبيعي مطمئن، لا سبب للتصعيد.' },
    ],
  },
  // quiz-NV-L14-043 — End-of-Life Care in Critical Care
  'q-L14-043-01': {
    vignette: { en: 'Cure is no longer achievable and the team discusses changing the goal of care.', ar: 'الشفاء لم يعد قابلاً للتحقيق ويناقش الفريق تغيير هدف الرعاية.' },
    optionRationales: [
      { en: 'Care continues actively; only its goal changes, so this is not giving up.', ar: 'الرعاية تستمر بنشاط؛ هدفها فقط يتغير، لذا هذا ليس استسلاماً.' },
      { en: 'Correct — the goal shifts from cure to comfort when cure is unachievable.', ar: 'صحيح — الهدف يتحول من الشفاء للراحة حين الشفاء غير قابل للتحقيق.' },
      { en: 'Comfort care is intensive nursing care, never stopping all care.', ar: 'رعاية الراحة رعاية تمريض مكثفة، أبداً لا توقف كل الرعاية.' },
      { en: 'The decision involves patient, family and team, not the nurse alone.', ar: 'القرار يشمل المريض والعائلة والفريق، لا الممرضة وحدها.' },
    ],
  },
  'q-L14-043-02': {
    vignette: { en: 'Care becomes comfort-focused and the chart is reviewed for burdensome interventions.', ar: 'تصبح الرعاية مركزة على الراحة ويُراجع السجل لتدخلات مرهقة.' },
    optionRationales: [
      { en: 'Analgesia is central to comfort and must continue, not stop.', ar: 'التسكين محوري للراحة ويجب أن يستمر، لا يتوقف.' },
      { en: 'Correct — tests and imaging that no longer change care only add distress.', ar: 'صحيح — فحوص وتصوير لم تعد تغير الرعاية تضيف ضيقاً فقط.' },
      { en: 'Mouth care prevents thirst distress and continues until death.', ar: 'رعاية الفم تمنع ضيق العطش وتستمر حتى الوفاة.' },
      { en: 'Positioning relieves breathlessness and pressure, so it continues.', ar: 'الوضعية تخفف ضيق النفس والضغط، لذا تستمر.' },
    ],
  },
  'q-L14-043-03': {
    vignette: { en: 'A dying patient is breathless and frightened by air hunger.', ar: 'مريض محتضر ضيق النفس وخائف من جوع الهواء.' },
    optionRationales: [
      { en: 'Titrated opioids aim at comfort; hastening death is not their purpose.', ar: 'أفيونات معايرة تهدف للراحة؛ وتسريع الموت ليس غرضها.' },
      { en: 'Correct — opioids relieve pain and the sensation of air hunger.', ar: 'صحيح — الأفيونات تخفف الألم وإحساس جوع الهواء.' },
      { en: 'Medication is prescribed for the patient, never to sedate family.', ar: 'الدواء يوصف للمريض، أبداً لا لتخدير العائلة.' },
      { en: 'Oxygen may still help comfort; opioids treat the breathlessness sensation itself.', ar: 'الأكسجين قد يساعد الراحة بعد؛ والأفيونات تعالج إحساس ضيق النفس نفسه.' },
    ],
  },
  'q-L14-043-04': {
    vignette: { en: 'The team weighs not starting a treatment against stopping one already running.', ar: 'يوازن الفريق عدم بدء علاج مقابل إيقاف علاج جارٍ أصلاً.' },
    optionRationales: [
      { en: 'Ethics rests on patient benefit, not on whether treatment had started.', ar: 'الأخلاق تستند لفائدة المريض، لا إن كان العلاج قد بدأ.' },
      { en: 'Correct — withdrawing and withholding are ethically equivalent when treatment no longer benefits.', ar: 'صحيح — السحب والحجب متكافئان أخلاقياً حين العلاج لم يعد يفيد.' },
      { en: 'Both are lawful when properly decided and documented with the team.', ar: 'كلاهما قانوني عند قراره وتوثيقه بشكل صحيح مع الفريق.' },
      { en: 'Family views inform the decision but do not decide alone.', ar: 'آراء العائلة تُعلم القرار لكنها لا تقرر وحدها.' },
    ],
  },
  'q-L14-043-05': {
    vignette: { en: 'Ventilation withdrawal is planned with family present at the bedside.', ar: 'يُخطط سحب التهوية مع حضور العائلة بجانب السرير.' },
    optionRationales: [
      { en: 'Families usually wish to be present; excluding them adds distress.', ar: 'العائلات تتمنى عادة الحضور؛ واستبعادها يضيف ضيقاً.' },
      { en: 'Correct — pre-emptive sedation and analgesia prevent air-hunger distress after withdrawal.', ar: 'صحيح — تخدير وتسكين استباقيان يمنعان ضيق جوع الهواء بعد السحب.' },
      { en: 'Monitoring decisions follow comfort needs, not blanket removal beforehand.', ar: 'قرارات المراقبة تتبع احتياجات الراحة، لا إزالة شاملة مسبقاً.' },
      { en: 'Waking the patient to withdraw ventilation would cause severe distress.', ar: 'إيقاظ المريض لسحب التهوية سيسبب ضيقاً شديداً.' },
    ],
  },
  'q-L14-043-06': {
    vignette: { en: 'A family asks what will actually happen when the ventilator stops.', ar: 'تسأل عائلة عما سيحدث فعلاً عند توقف جهاز التنفس.' },
    optionRationales: [
      { en: 'Sleep euphemisms confuse families about whether death is occurring.', ar: 'تعبيرات النوم الملطفة تربك العائلات إن كان الموت يحدث.' },
      { en: 'Correct — plain honest language about dying, breathing changes and comfort reduces fear.', ar: 'صحيح — لغة صريحة صادقة عن الموت وتغيرات التنفس والراحة تقلل الخوف.' },
      { en: 'Vague reassurance hides that treatment is being withdrawn and death expected.', ar: 'طمأنة غامضة تخفي أن العلاج يُسحب والموت متوقع.' },
      { en: 'Exact timing cannot be promised; false precision destroys trust.', ar: 'توقيت دقيق لا يمكن الوعد به؛ والدقة الزائفة تدمر الثقة.' },
    ],
  },
  'q-L14-043-07': {
    vignette: { en: 'After withdrawal the breathing pattern becomes irregular with long pauses.', ar: 'بعد السحب يصبح نمط التنفس غير منتظم مع توقفات طويلة.' },
    optionRationales: [
      { en: 'Ignoring it leaves families interpreting expected dying as suffering.', ar: 'تجاهله يترك العائلات تفسر موتاً متوقعاً كمعاناة.' },
      { en: 'Correct — explaining irregular breathing in advance prevents fear when it appears.', ar: 'صحيح — شرح التنفس غير المنتظم مسبقاً يمنع الخوف عند ظهوره.' },
      { en: 'Stimulants fight the dying process without adding comfort.', ar: 'المنبهات تقاوم عملية الموت دون إضافة راحة.' },
      { en: 'Reintubation reverses an agreed comfort-focused plan without benefit.', ar: 'إعادة التنبيب تعكس خطة راحة متفقاً عليها دون فائدة.' },
    ],
  },
  'q-L14-043-08': {
    vignette: { en: 'Family members gather around a dying patient in intensive care.', ar: 'يتجمع أفراد عائلة حول مريض محتضر في العناية المركزة.' },
    optionRationales: [
      { en: 'Leaflets alone cannot replace presence, privacy and personal support.', ar: 'منشورات وحدها لا تعوض الحضور والخصوصية والدعم الشخصي.' },
      { en: 'Correct — privacy, time, participation and spiritual support are core family care.', ar: 'صحيح — خصوصية ووقت ومشاركة ودعم روحي رعاية عائلة أساسية.' },
      { en: 'Removing family denies presence at death and worsens grief.', ar: 'إبعاد العائلة ينكر الحضور عند الموت ويسوء الحزن.' },
      { en: 'Withholding information leaves families unprepared and distrustful.', ar: 'حجب المعلومات يترك العائلات غير مستعدة وغير واثقة.' },
    ],
  },
  'q-L14-043-09': {
    vignette: { en: 'Staff who withdrew ventilation sit quietly after the patient dies.', ar: 'طاقم سحب التهوية يجلس بهدوء بعد وفاة المريض.' },
    optionRationales: [
      { en: 'Debriefing supports staff; assigning blame destroys its purpose.', ar: 'التفريغ يدعم الطاقم؛ وإسناد اللوم يدمر غرضه.' },
      { en: 'Correct — emotional burden affects wellbeing and practice, so debriefing protects both.', ar: 'صحيح — العبء العاطفي يؤثر على الرفاه والممارسة، لذا التفريغ يحمي كليهما.' },
      { en: 'Staffing levels are a management issue, not a debriefing aim.', ar: 'مستويات التوظيف قضية إدارة، لا هدف تفريغ.' },
      { en: 'Legal duty is not the reason; staff welfare and learning are.', ar: 'الواجب القانوني ليس السبب؛ رفاه الطاقم والتعلم هما السبب.' },
    ],
  },
  'q-L14-043-10': {
    vignette: { en: 'A goals-of-care conversation begins with an uncertain, distressed family.', ar: 'تبدأ محادثة أهداف رعاية مع عائلة غير متأكدة وضائقة.' },
    optionRationales: [
      { en: 'Asking about stopping forces a decision before values are explored.', ar: 'السؤال عن الإيقاف يفرض قراراً قبل استكشاف القيم.' },
      { en: 'Correct — asking what mattered most to the patient opens values-based discussion.', ar: 'صحيح — السؤال عما كان الأهم للمريض يفتح نقاشاً قائماً على القيم.' },
      { en: 'Testing understanding bluntly can sound confrontational and close discussion.', ar: 'اختبار الفهم بفظاظة قد يبدو تصادمياً ويغلق النقاش.' },
      { en: 'Signing a form is paperwork, not the start of a conversation.', ar: 'توقيع نموذج أوراق، لا بداية محادثة.' },
    ],
  },
  'q-L14-043-11': {
    vignette: { en: 'Comfort care continues through the final hours of a dying patient.', ar: 'تستمر رعاية الراحة عبر الساعات الأخيرة لمريض محتضر.' },
    optionRationales: [
      { en: 'Hourly blood gases cause pain without guiding comfort care.', ar: 'غازات دم كل ساعة تسبب ألماً دون توجيه رعاية الراحة.' },
      { en: 'Correct — mouth and pressure-area care prevent distress and preserve dignity.', ar: 'صحيح — رعاية الفم ومناطق الضغط تمنع الضيق وتحفظ الكرامة.' },
      { en: 'Daily imaging burdens a dying patient without changing comfort decisions.', ar: 'تصوير يومي يرهق مريضاً محتضراً دون تغيير قرارات الراحة.' },
      { en: 'Routine blood tests add needle distress with no comfort benefit.', ar: 'فحوص دم روتينية تضيف ضيق إبر بلا فائدة راحة.' },
    ],
  },
  'q-L14-043-12': {
    vignette: { en: 'Family demand everything despite a documented wish for comfort only.', ar: 'تطالب عائلة بكل شيء رغم رغبة موثقة بالراحة فقط.' },
    optionRationales: [
      { en: 'Silent compliance overrides the patient documented wishes unlawfully.', ar: 'امتثال صامت يتجاوز رغبات المريض الموثقة بشكل غير قانوني.' },
      { en: 'Correct — explain the documented wish and involve team and ethics support.', ar: 'صحيح — اشرح الرغبة الموثقة وأشرك الفريق ودعم الأخلاقيات.' },
      { en: 'Ignoring both abandons patient wishes and family distress alike.', ar: 'تجاهل كليهما يتخلى عن رغبات المريض وضيق العائلة معاً.' },
      { en: 'A lone nurse decision lacks authority for this conflict.', ar: 'قرار ممرضة وحيدة يفتقر لسلطة لهذا النزاع.' },
    ],
  },
  // quiz-NV-L14-044 — Handover and Communication in Emergency and Critical Care
  'q-L14-044-01': {
    vignette: { en: 'A pending result was never mentioned and the next shift misses it.', ar: 'نتيجة معلقة لم تُذكر أبداً وتفوّتها المناوبة التالية.' },
    optionRationales: [
      { en: 'Wrong diagnoses occur, but silence about known facts harms more often.', ar: 'تشخيصات خاطئة تحدث، لكن الصمت عن حقائق معروفة يضر أكثر غالباً.' },
      { en: 'Correct — omitted information cannot be acted on by the receiving team.', ar: 'صحيح — معلومات محذوفة لا يستطيع الفريق المستلم التصرف بها.' },
      { en: 'Excess detail buries priorities, yet omission is the commoner failure.', ar: 'تفصيل زائد يدفن الأولويات، لكن الحذف الفشل الأشيع.' },
      { en: 'Slow speech aids understanding; it does not cause handover failure.', ar: 'كلام بطيء يساعد الفهم؛ لا يسبب فشل تسليم.' },
    ],
  },
  'q-L14-044-02': {
    vignette: { en: 'A nurse structures an escalation call before phoning the doctor.', ar: 'تهيكل ممرضة مكالمة تصعيد قبل الاتصال بالطبيب.' },
    optionRationales: [
      { en: 'Correct — Situation, Background, Assessment, Recommendation moves concern to specific request.', ar: 'صحيح — موقف وخلفية وتقييم وتوصية تنقل القلق لطلب محدد.' },
      { en: 'Those words invent a structure that omits assessment and recommendation.', ar: 'تلك الكلمات تخترع هيكلاً يحذف التقييم والتوصية.' },
      { en: 'That expansion loses the clinical story and the explicit ask.', ar: 'ذلك التوسيع يفقد القصة السريرية والطلب الصريح.' },
      { en: 'That sequence resembles handover tools but is not this acronym.', ar: 'ذلك التسلسل يشبه أدوات تسليم لكنه ليس هذا الاختصار.' },
    ],
  },
  'q-L14-044-03': {
    vignette: { en: 'Shift change approaches with several complex patients to hand over.', ar: 'يقترب تغيير مناوبة مع مرضى معقدين عدة للتسليم.' },
    optionRationales: [
      { en: 'A rushed corridor guarantees interruptions and omitted information.', ar: 'ممر مستعجل يضمن مقاطعات ومعلومات محذوفة.' },
      { en: 'Correct — quiet space with notes and monitoring visible protects completeness.', ar: 'صحيح — مكان هادئ مع ملاحظات ومراقبة مرئية يحمي الاكتمال.' },
      { en: 'Walking while phoning divides attention from notes and patient data.', ar: 'المشي أثناء الاتصال يقسم الانتباه عن الملاحظات وبيانات المريض.' },
      { en: 'Group chat fragments information without questions or confirmation.', ar: 'محادثة جماعية تجزئ المعلومات دون أسئلة أو تأكيد.' },
    ],
  },
  'q-L14-044-04': {
    vignette: { en: 'A receiving nurse prepares questions during a busy handover.', ar: 'تجهز ممرضة مستلمة أسئلة أثناء تسليم مشغول.' },
    optionRationales: [
      { en: 'Meal preference matters for comfort but rarely causes immediate harm.', ar: 'تفضيل وجبة مهم للراحة لكنه نادراً يسبب ضرراً فورياً.' },
      { en: 'Correct — allergies, current issues and pending actions prevent immediate harm.', ar: 'صحيح — حساسية ومشاكل حالية وإجراءات معلقة تمنع ضرراً فورياً.' },
      { en: 'Car park details never guide safe care on the next shift.', ar: 'تفاصيل موقف سيارات لا توجه أبداً رعاية آمنة في المناوبة التالية.' },
      { en: 'Staff rota is management information, not patient handover content.', ar: 'جدول الطاقم معلومات إدارة، لا محتوى تسليم مريض.' },
    ],
  },
  'q-L14-044-05': {
    vignette: { en: 'A patient deteriorates and the nurse needs senior help now.', ar: 'يتدهور مريض وتحتاج الممرضة مساعدة كبيرة الآن.' },
    optionRationales: [
      { en: 'Waiting until shift end abandons a deteriorating patient for hours.', ar: 'الانتظار لنهاية المناوبة يتخلى عن مريض متدهور لساعات.' },
      { en: 'Correct — explicit concern with a named, specific, immediate request gets response.', ar: 'صحيح — قلق صريح مع طلب مسمى محدد فوري يحصل على استجابة.' },
      { en: 'A message without confirmation may sit unread while patient worsens.', ar: 'رسالة دون تأكيد قد تبقى غير مقروءة بينما يسوء المريض.' },
      { en: 'Documentation alone summons nobody to the deteriorating bedside.', ar: 'توثيق وحده لا يستدعي أحداً لسرير متدهور.' },
    ],
  },
  'q-L14-044-06': {
    vignette: { en: 'Escalation brings no action while observations keep worsening.', ar: 'التصعيد لا يجلب إجراءً بينما تسوء الملاحظات باستمرار.' },
    optionRationales: [
      { en: 'Accepting inaction leaves a deteriorating patient without needed help.', ar: 'قبول الخمول يترك مريضاً متدهوراً دون مساعدة لازمة.' },
      { en: 'Correct — re-escalate or use the formal pathway; persistence is a safety duty.', ar: 'صحيح — أعد التصعيد أو استخدم المسار الرسمي؛ فالإصرار واجب سلامة.' },
      { en: 'Next shift may be far too late for a deteriorating patient.', ar: 'المناوبة التالية قد تكون متأخرة جداً لمريض متدهور.' },
      { en: 'Recording without acting documents harm rather than preventing it.', ar: 'تسجيل دون تصرف يوثق الضرر بدل منعه.' },
    ],
  },
  'q-L14-044-07': {
    vignette: { en: 'An escalation call ends with an agreed plan for review.', ar: 'تنتهي مكالمة تصعيد بخطة متفق عليها للمراجعة.' },
    optionRationales: [
      { en: 'Noting a call alone proves nothing about concern or plan.', ar: 'تدوين مكالمة وحده لا يثبت شيئاً عن القلق أو الخطة.' },
      { en: 'Correct — time, person, concern and agreed plan make the record defensible.', ar: 'صحيح — وقت وشخص وقلق وخطة متفق عليها تجعل السجل قابلاً للدفاع.' },
      { en: 'Doctor mood is irrelevant and unprofessional in clinical records.', ar: 'مزاج الطبيب غير مهم وغير مهني في سجلات سريرية.' },
      { en: 'A phone number alone omits what was raised and decided.', ar: 'رقم هاتف وحده يحذف ما أُثير وقُرر.' },
    ],
  },
  'q-L14-044-08': {
    vignette: { en: 'A critical laboratory value is phoned through to the ward nurse.', ar: 'قيمة مختبر حرجة تُتصل هاتفياً لممرضة الجناح.' },
    optionRationales: [
      { en: 'Read-back adds seconds; its purpose is accuracy, not speed.', ar: 'إعادة القراءة تضيف ثوانٍ؛ غرضها الدقة، لا السرعة.' },
      { en: 'Correct — repeating back confirms exact hearing and understanding of critical values.', ar: 'صحيح — التكرار يؤكد سماعاً وفهماً دقيقين لقيم حرجة.' },
      { en: 'Read-back supports documentation; it never reduces the need for it.', ar: 'إعادة القراءة تدعم التوثيق؛ أبداً لا تقلل الحاجة له.' },
      { en: 'A verbal check cannot replace the written clinical record.', ar: 'فحص شفهي لا يعوض السجل السريري المكتوب.' },
    ],
  },
  'q-L14-044-09': {
    vignette: { en: 'A patient transfers to another unit with family at the bedside.', ar: 'ينتقل مريض لوحدة أخرى مع عائلة بجانب السرير.' },
    optionRationales: [
      { en: 'Politeness helps, but accountability and early warning are the real gains.', ar: 'الأدب يساعد، لكن المساءلة والتحذير المبكر المكاسب الحقيقية.' },
      { en: 'Correct — families who know who is responsible raise concerns earlier.', ar: 'صحيح — عائلات تعرف المسؤول تثير المخاوف أبكر.' },
      { en: 'Introductions do not change staffing numbers on either unit.', ar: 'التعريفات لا تغير أعداد التوظيف في أي وحدة.' },
      { en: 'Speed is secondary to family knowing who now leads care.', ar: 'السرعة ثانوية لمعرفة العائلة من يقود الرعاية الآن.' },
    ],
  },
  'q-L14-044-10': {
    vignette: { en: 'A unit audits why pending tasks keep being missed at handover.', ar: 'تراجع وحدة لماذا تُفوّت مهام معلقة باستمرار عند التسليم.' },
    optionRationales: [
      { en: 'Verbal-only handover depends on memory and invites omission.', ar: 'تسليم شفهي فقط يعتمد على الذاكرة ويدعو الحذف.' },
      { en: 'Correct — a standardised checklist read aloud covers every patient consistently.', ar: 'صحيح — قائمة موحدة تُقرأ بصوت عالٍ تغطي كل مريض بثبات.' },
      { en: 'Memory fails under pressure, especially for quiet stable patients.', ar: 'الذاكرة تفشل تحت الضغط، خاصة لمرضى هادئين مستقرين.' },
      { en: 'Skipping stable patients hides slow deterioration and pending tasks.', ar: 'تخطي مرضى مستقرين يخفي تدهوراً بطيئاً ومهام معلقة.' },
    ],
  },
  'q-L14-044-11': {
    vignette: { en: 'A frightened patient asks what the team is doing and why.', ar: 'يسأل مريض خائف عما يفعله الفريق ولماذا.' },
    optionRationales: [
      { en: 'Explanation affects cooperation and symptom reporting, so it is never optional.', ar: 'الشرح يؤثر على التعاون وإبلاغ الأعراض، لذا أبداً ليس اختيارياً.' },
      { en: 'Correct — informed patients cooperate, report changes and feel safer.', ar: 'صحيح — مرضى مطلعون يتعاونون ويبلغون التغيرات ويشعرون بأمان أكثر.' },
      { en: 'Every clinician explains their own care; nursing explanation is essential.', ar: 'كل طبيب يشرح رعايته؛ وشرح التمريض أساسي.' },
      { en: 'Brief explanation in emergencies reduces panic and improves cooperation.', ar: 'شرح موجز في الطوارئ يقلل الذعر ويحسن التعاون.' },
    ],
  },
  'q-L14-044-12': {
    vignette: { en: 'Phones and questions repeatedly interrupt a complex handover.', ar: 'هواتف وأسئلة تقاطع مراراً تسليماً معقداً.' },
    optionRationales: [
      { en: 'Skipping the rest guarantees omissions in a complex patient.', ar: 'تخطي الباقي يضمن حذفاً لدى مريض معقد.' },
      { en: 'Correct — pause, protect the handover and resume the checklist where stopped.', ar: 'صحيح — توقف واحمِ التسليم واستأنف القائمة حيث توقفت.' },
      { en: 'Speaking faster increases mishearing and skipped detail.', ar: 'كلام أسرع يزيد سوء السماع وتفصيلاً متخطى.' },
      { en: 'Corridor handover later repeats the interruption problem without notes.', ar: 'تسليم ممر لاحقاً يكرر مشكلة المقاطعة دون ملاحظات.' },
    ],
  },
  // quiz-NV-L14-045 — Clinical Integration and Case Synthesis in Emergency and Critical Care
  'q-L14-045-01': {
    vignette: { en: 'A patient arrives with several problems competing for attention at once.', ar: 'يصل مريض بمشاكل عدة تتنافس على الانتباه دفعة واحدة.' },
    optionRationales: [
      { en: 'Likely diagnosis matters later; immediate threats kill before diagnosis completes.', ar: 'تشخيص محتمل مهم لاحقاً؛ وتهديدات فورية تقتل قبل اكتمال التشخيص.' },
      { en: 'Correct — treating the immediate life threat buys time for everything else.', ar: 'صحيح — علاج تهديد الحياة الفوري يشتري وقتاً لكل شيء آخر.' },
      { en: 'Family concerns deserve attention after life threats are controlled.', ar: 'مخاوف العائلة تستحق انتباهاً بعد ضبط تهديدات الحياة.' },
      { en: 'Documentation follows resuscitation, never precedes treating lethal problems.', ar: 'التوثيق يتبع الإنعاش، أبداً لا يسبق علاج مشاكل قاتلة.' },
    ],
  },
  'q-L14-045-02': {
    vignette: { en: 'Four patients wait while one observation chart shows a worsening trend.', ar: 'ينتظر أربعة مرضى بينما يظهر مخطط ملاحظة اتجاهاً متفاقماً.' },
    optionRationales: [
      { en: 'A stable fracture can wait safely behind a deteriorating patient.', ar: 'كسر مستقر يستطيع الانتظار بأمان خلف مريض متدهور.' },
      { en: 'Correct — rapid deterioration with falling saturation needs intervention now.', ar: 'صحيح — تدهور سريع مع تشبع هابط يحتاج تدخلاً الآن.' },
      { en: 'Stable headache lacks the time-critical trend of the deteriorating patient.', ar: 'صداع مستقر يفتقر لاتجاه حرج زمنياً للمريض المتدهور.' },
      { en: 'A dressing change is routine beside falling oxygen saturation.', ar: 'تغيير ضماد روتيني بجانب تشبع أكسجين هابط.' },
    ],
  },
  'q-L14-045-03': {
    vignette: { en: 'Orders fly across a noisy resuscitation room to several staff.', ar: 'تطير أوامر عبر غرفة إنعاش صاخبة لطاقم عدة.' },
    optionRationales: [
      { en: 'Sending alone leaves receipt, understanding and completion unconfirmed.', ar: 'إرسال وحده يترك الاستلام والفهم والإكمال غير مؤكدة.' },
      { en: 'Correct — named receiver, repeat-back and completion confirmation close the loop.', ar: 'صحيح — مستقبل مسمى وتكرار وتأكيد إكمال يغلقون الحلقة.' },
      { en: 'Volume does not confirm who heard or understood the order.', ar: 'علو الصوت لا يؤكد من سمع أو فهم الأمر.' },
      { en: 'Later writing cannot catch a misheard order before it is given.', ar: 'كتابة لاحقة لا تلتقط أمراً مسموعاً خطأ قبل إعطائه.' },
    ],
  },
  'q-L14-045-04': {
    vignette: { en: 'A new critical finding changes the picture mid-resuscitation.', ar: 'موجود حرج جديد يغير الصورة وسط الإنعاش.' },
    optionRationales: [
      { en: 'Announcing shares awareness; blame has no place in resuscitation.', ar: 'الإعلان يشارك الوعي؛ واللوم بلا مكان في الإنعاش.' },
      { en: 'Correct — shared awareness stops actions based on an outdated picture.', ar: 'صحيح — وعي مشترك يوقف إجراءات قائمة على صورة قديمة.' },
      { en: 'A clear announcement may briefly add noise but prevents conflicting actions.', ar: 'إعلان واضح قد يضيف ضجيجاً قصيراً لكنه يمنع إجراءات متعارضة.' },
      { en: 'Policy reflects the safety logic; compliance alone is not the point.', ar: 'السياسة تعكس منطق السلامة؛ والامتثال وحده ليس النقطة.' },
    ],
  },
  'q-L14-045-05': {
    vignette: { en: 'Blood is needed urgently and several staff stand ready to help.', ar: 'دم لازم عاجلاً وطاقم عدة يقف جاهزاً للمساعدة.' },
    optionRationales: [
      { en: 'An unnamed request may be done by nobody or everybody.', ar: 'طلب غير مسمى قد يفعله لا أحد أو الجميع.' },
      { en: 'Correct — named person, specific task and report-back prevent the order vanishing.', ar: 'صحيح — شخص مسمى ومهمة محددة وإبلاغ يمنعون اختفاء الأمر.' },
      { en: 'A vague plea names neither owner, product nor confirmation step.', ar: 'نداء غامض لا يسمي مالكاً ولا منتجاً ولا خطوة تأكيد.' },
      { en: 'Stating need without an owner leaves the task unclaimed.', ar: 'ذكر الحاجة دون مالك يترك المهمة غير مطالب بها.' },
    ],
  },
  'q-L14-045-06': {
    vignette: { en: 'An intervention finishes during resuscitation and the team looks to the monitor.', ar: 'ينتهي تدخل أثناء الإنعاش وينظر الفريق للمراقب.' },
    optionRationales: [
      { en: 'Continuing blindly may repeat a failing or harmful intervention.', ar: 'مواصلة عمياء قد تكرر تدخلاً فاشلاً أو ضاراً.' },
      { en: 'Correct — reassessment shows whether the intervention worked and what follows.', ar: 'صحيح — إعادة التقييم تظهر إن عمل التدخل وما يتبع.' },
      { en: 'Waiting for a round wastes the response window after intervention.', ar: 'انتظار جولة يهدر نافذة الاستجابة بعد التدخل.' },
      { en: 'End-only documentation loses the response that guides next steps.', ar: 'توثيق النهاية فقط يفقد الاستجابة التي توجه الخطوات التالية.' },
    ],
  },
  'q-L14-045-07': {
    vignette: { en: 'A scribe stands ready while a fast-moving emergency unfolds.', ar: 'يقف كاتب جاهزاً بينما تتكشف طارئة سريعة الحركة.' },
    optionRationales: [
      { en: 'Delayed records rely on memory that loses times and responses.', ar: 'سجلات مؤخرة تعتمد على ذاكرة تفقد أوقاتاً واستجابات.' },
      { en: 'Correct — real-time times and responses capture detail and guide ongoing care.', ar: 'صحيح — أوقات واستجابات فورية تلتقط التفصيل وتوجه رعاية جارية.' },
      { en: 'Survival does not remove the need for an accurate record.', ar: 'البقاء لا يزيل الحاجة لسجل دقيق.' },
      { en: 'Next-day memory reconstructs events unreliably and indefensibly.', ar: 'ذاكرة اليوم التالي تعيد بناء أحداث بلا موثوقية ودفاع.' },
    ],
  },
  'q-L14-045-08': {
    vignette: { en: 'The team gathers after a difficult resuscitation to review what happened.', ar: 'يجتمع الفريق بعد إنعاش صعب لمراجعة ما حدث.' },
    optionRationales: [
      { en: 'Blaming individuals silences learning and leaves system faults untouched.', ar: 'لوم الأفراد يسكت التعلم ويترك أعطال نظام دون مساس.' },
      { en: 'Correct — system factors and lost time are fixable causes of recurrence.', ar: 'صحيح — عوامل نظام ووقت مفقود أسباب قابلة للإصلاح للتكرار.' },
      { en: 'Ranking staff humiliates without improving the next resuscitation.', ar: 'ترتيب الطاقم يهين دون تحسين الإنعاش التالي.' },
      { en: 'Less documentation weakens records that debriefing itself relies on.', ar: 'توثيق أقل يضعف سجلات يعتمد عليها التفريغ نفسه.' },
    ],
  },
  'q-L14-045-09': {
    vignette: { en: 'A nurse draws up a resuscitation drug but doubts the dose is right.', ar: 'تسحب ممرضة دواء إنعاش لكنها تشك أن الجرعة صحيحة.' },
    optionRationales: [
      { en: 'Giving quietly risks a serious medication error under pressure.', ar: 'إعطاء بهدوء يخاطر بخطأ دواء خطير تحت الضغط.' },
      { en: 'Correct — stating uncertainty aloud and confirming prevents a serious error.', ar: 'صحيح — ذكر الشك بصوت عالٍ والتأكيد يمنعان خطأ خطيراً.' },
      { en: 'Skipping silently may withhold a needed drug without team knowledge.', ar: 'تخطي صامت قد يحجب دواء لازماً دون معرفة الفريق.' },
      { en: 'Doubling an uncertain dose compounds the possible error dangerously.', ar: 'مضاعفة جرعة غير مؤكدة تضاعف الخطأ المحتمل بشكل خطير.' },
    ],
  },
  'q-L14-045-10': {
    vignette: { en: 'Access, blood and chest decompression are all needed simultaneously.', ar: 'وصول ودم وتخفيف ضغط صدر كلها لازمة معاً.' },
    optionRationales: [
      { en: 'One nurse doing everything serially delays definitive treatment badly.', ar: 'ممرضة واحدة تفعل كل شيء تسلسلياً تؤخر علاجاً حاسماً بشدة.' },
      { en: 'Correct — parallel tasks with clear roles shorten time to definitive treatment.', ar: 'صحيح — مهام متوازية بأدوار واضحة تقصر وقت العلاج الحاسم.' },
      { en: 'Waiting for one person blocks tasks others can start now.', ar: 'انتظار شخص واحد يسد مهام يستطيع آخرون بدءها الآن.' },
      { en: 'Paperwork first delays interventions that determine survival.', ar: 'أوراق أولاً تؤخر تدخلات تقرر البقاء.' },
    ],
  },
  'q-L14-045-11': {
    vignette: { en: 'Team members pursue different priorities and coordination starts to fray.', ar: 'يسعى أعضاء فريق لأولويات مختلفة ويبدأ التنسيق بالتآكل.' },
    optionRationales: [
      { en: 'Silent continuation lets conflicting priorities harm the patient.', ar: 'مواصلة صامتة تدع أولويات متعارضة تضر المريض.' },
      { en: 'Correct — a brief huddle restating priorities realigns the team quickly.', ar: 'صحيح — تجمع قصير يعيد ذكر الأولويات يعيد محاذاة الفريق بسرعة.' },
      { en: 'Leaving removes hands and knowledge from a struggling team.', ar: 'المغادرة تزيل أيدياً ومعرفة من فريق يكافح.' },
      { en: 'Documenting alone does not realign actions happening now.', ar: 'توثيق وحده لا يعيد محاذاة إجراءات تحدث الآن.' },
    ],
  },
  'q-L14-045-12': {
    vignette: { en: 'A trauma patient suddenly deteriorates during the primary survey.', ar: 'يتدهور مريض رضح فجأة أثناء المسح الأولي.' },
    optionRationales: [
      { en: 'An arm bruise is minor beside threats to breathing and circulation.', ar: 'كدمة ذراع طفيفة بجانب تهديدات للتنفس والدورة.' },
      { en: 'Correct — absent breath sounds with falling pressure suggests tension pneumothorax needing decompression.', ar: 'صحيح — غياب أصوات تنفس مع ضغط هابط يوحي باسترواح صدر توتري يحتاج تخفيف ضغط.' },
      { en: 'Mild anxiety does not redirect the trauma plan urgently.', ar: 'قلق خفيف لا يعيد توجيه خطة الرضح عاجلاً.' },
      { en: 'A small scalp cut bleeds visibly but rarely changes immediate priorities.', ar: 'جرح فروة صغير ينزف بوضوح لكنه نادراً يغير أولويات فورية.' },
    ],
  },
};
