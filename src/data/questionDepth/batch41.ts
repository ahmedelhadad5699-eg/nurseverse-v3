/**
 * Phase 41 question depth, batch 41 — quiz-NV-L15-016 (Chemotherapy:
 * Principles, Administration and Safety), quiz-NV-L15-017
 * (Chemotherapy Side Effects: Nausea, Myelosuppression and
 * Mucositis), quiz-NV-L15-018 (Radiation Therapy Nursing: Care
 * Before, During and After Treatment), quiz-NV-L15-019
 * (Oncological Emergencies: Febrile Neutropenia), quiz-NV-L15-020
 * (Oncological Emergencies: Tumour Lysis Syndrome) and
 * quiz-NV-L15-021 (Immunotherapy and Targeted Therapy: Nursing
 * Considerations).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH41_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L15-016 — Chemotherapy: Principles, Administration and Safety
  'q-L15-016-01': {
    vignette: { en: 'A patient starting chemotherapy asks why hair may fall out.', ar: 'يسأل مريض يبدأ العلاج الكيميائي لماذا قد يتساقط شعره.' },
    optionRationales: [
      { en: 'The scalp is not burned; follicle cells are the target.', ar: 'فروة الرأس لا تُحرق؛ وخلايا البصيلة هي المستهدفة.' },
      { en: 'Correct — rapidly dividing follicle cells are hit alongside cancer cells.', ar: 'صحيح — خلايا البصيلة سريعة الانقسام تُضرب بجانب خلايا السرطان.' },
      { en: 'Hair loss here is cellular toxicity, not poor blood flow.', ar: 'تساقط الشعر هنا سمية خلوية، لا ضعف تدفق دم.' },
      { en: 'Allergy causes rash or swelling, not this patterned shedding.', ar: 'الحساسية تسبب طفحاً أو تورماً، لا هذا التساقط النمطي.' },
    ],
  },
  'q-L15-016-02': {
    vignette: { en: 'A cytotoxic dose arrives and a junior nurse looks for a bench.', ar: 'تصل جرعة سامة للخلايا وتبحث ممرضة مبتدئة عن منضدة.' },
    optionRationales: [
      { en: 'An open ward bench exposes staff, patients and surfaces.', ar: 'منضدة قسم مفتوحة تعرّض الموظفين والمرضى والأسطح للخطر.' },
      { en: 'Correct — a biological safety cabinet with protective equipment contains exposure.', ar: 'صحيح — كابينة سلامة بيولوجية مع معدات واقية تحتوي التعرض.' },
      { en: 'Bedside preparation risks spills beside an unprotected patient.', ar: 'التحضير بجانب السرير يخاطر بانسكاب قرب مريض غير محمي.' },
      { en: 'The sluice is contaminated space, never a preparation area.', ar: 'غرفة التطهير مساحة ملوثة، وليست أبداً منطقة تحضير.' },
    ],
  },
  'q-L15-016-03': {
    vignette: { en: 'The rota is checked before anyone handles cytotoxic drugs today.', ar: 'يُفحص جدول المناوبة قبل أن يتداول أحد أدوية سامة اليوم.' },
    optionRationales: [
      { en: 'Experience improves safety; it is not a reason to avoid.', ar: 'الخبرة تحسّن السلامة؛ وليست سبباً للتجنب إطلاقاً.' },
      { en: 'Correct — pregnancy and breastfeeding risk fetal and infant exposure.', ar: 'صحيح — الحمل والرضاعة يخاطران بتعرض الجنين والرضيع للدواء.' },
      { en: 'Sex alone does not determine cytotoxic handling risk.', ar: 'الجنس وحده لا يقرر خطر تداول الأدوية السامة.' },
      { en: 'Glasses are eye protection, not a handling contraindication.', ar: 'النظارة حماية للعين، لا مانع لتداول الدواء.' },
    ],
  },
  'q-L15-016-04': {
    vignette: { en: 'Before the infusion starts the nurse reviews the latest blood results.', ar: 'قبل بدء التسريب تراجع الممرضة أحدث نتائج الدم المتاحة.' },
    optionRationales: [
      { en: 'Blood group matters for transfusion, not chemotherapy readiness.', ar: 'فصيلة الدم تهم لنقل الدم، لا لجاهزية العلاج الكيميائي.' },
      { en: 'Correct — neutrophils and platelets show marrow recovery and bleeding risk.', ar: 'صحيح — العدلات والصفائح تظهر تعافي النخاع وخطر النزيف.' },
      { en: 'Height alone cannot show whether marrow has recovered.', ar: 'الطول وحده لا يظهر إن كان النخاع قد تعافى.' },
      { en: 'Urine colour does not measure marrow suppression safety.', ar: 'لون البول لا يقيس سلامة كبت نخاع العظم.' },
    ],
  },
  'q-L15-016-05': {
    vignette: { en: 'A vesicant drug is prescribed and venous access is being planned.', ar: 'دواء مسبب للبثور موصوف ويُخطط للوصول الوريدي المناسب.' },
    optionRationales: [
      { en: 'A small peripheral vein raises extravasation tissue injury risk.', ar: 'وريد طرفي صغير يرفع خطر إصابة نسيج التسرب الخارجي.' },
      { en: 'Correct — central access dilutes vesicants in high blood flow.', ar: 'صحيح — الوصول المركزي يخفف المسببات للبثور بتدفق دم عالٍ.' },
      { en: 'Intramuscular vesicant can destroy muscle and surrounding tissue.', ar: 'مسبب بثور عضلي قد يدمر العضلة والنسيج المحيط بها.' },
      { en: 'Subcutaneous vesicant causes local necrosis, never safe delivery.', ar: 'مسبب بثور تحت الجلد يسبب نخراً موضعياً، لا توصيلاً آمناً.' },
    ],
  },
  'q-L15-016-06': {
    vignette: { en: 'Mid-infusion a patient reports burning pain at the cannula site.', ar: 'أثناء التسريب يبلّغ مريض عن ألم حارق عند القنية.' },
    optionRationales: [
      { en: 'Slowing still leaks vesicant into tissue and worsens injury.', ar: 'الإبطاء ما زال يسرّب الدواء للنسيج ويفاقم الإصابة.' },
      { en: 'Correct — stop at once and follow the extravasation protocol.', ar: 'صحيح — أوقف فوراً واتبع بروتوكول التسرب خارج الوريد.' },
      { en: 'Flushing pushes more drug into already injured tissue.', ar: 'الدفع بالمحلول يدفع دواء أكثر لنسيج مصاب أصلاً.' },
      { en: 'Heat and continuing can spread damage, depending on drug.', ar: 'الحرارة والاستمرار قد ينشرا الضرر حسب نوع الدواء.' },
    ],
  },
  'q-L15-016-07': {
    vignette: { en: 'At home after chemotherapy a patient records a raised temperature.', ar: 'في البيت بعد العلاج الكيميائي يسجل مريض حرارة مرتفعة.' },
    optionRationales: [
      { en: 'Paracetamol masks fever while neutropenic sepsis advances unseen.', ar: 'الباراسيتامول يخفي الحمى بينما يتقدم إنتان نقص العدلات خفياً.' },
      { en: 'Correct — fever during chemotherapy is an emergency until proven otherwise.', ar: 'صحيح — الحمى أثناء العلاج الكيميائي طارئ حتى يثبت العكس.' },
      { en: 'Rest at home delays cultures and life-saving antibiotics.', ar: 'الراحة بالبيت تؤخر المزارع ومضادات تنقذ الحياة فعلاً.' },
      { en: 'Waiting until morning gives infection hours to overwhelm defences.', ar: 'الانتظار للصباح يعطي العدوى ساعات لتغلب الدفاعات الضعيفة.' },
    ],
  },
  'q-L15-016-08': {
    vignette: { en: 'A patient worries that chemotherapy hair loss will be permanent.', ar: 'يقلق مريض أن تساقط شعر العلاج الكيميائي سيكون دائماً.' },
    optionRationales: [
      { en: 'Follicles usually recover once cytotoxic treatment ends.', ar: 'البصيلات تتعافى عادة بمجرد انتهاء العلاج السام للخلايا.' },
      { en: 'Correct — shedding is usually temporary and regrowth follows treatment.', ar: 'صحيح — التساقط مؤقت عادة ونمو جديد يتبع انتهاء العلاج.' },
      { en: 'Intravenous regimens also commonly cause hair shedding.', ar: 'الأنظمة الوريدية أيضاً تسبب تساقط شعر بشكل شائع.' },
      { en: 'Washing frequency cannot protect follicles from cytotoxic drugs.', ar: 'تكرار الغسل لا يحمي البصيلات من الأدوية السامة.' },
    ],
  },
  'q-L15-016-09': {
    vignette: { en: 'After surgery the oncologist proposes further chemotherapy cycles.', ar: 'بعد الجراحة يقترح طبيب الأورام دورات علاج كيميائي إضافية.' },
    optionRationales: [
      { en: 'Before surgery to shrink tumour is neoadjuvant treatment.', ar: 'قبل الجراحة لتصغير الورم هو علاج مساعد جديد قبلي.' },
      { en: 'Correct — adjuvant therapy after surgery targets microscopic residual disease.', ar: 'صحيح — العلاج المساعد بعد الجراحة يستهدف مرضاً مجهرياً متبقياً.' },
      { en: 'Symptom-only treatment describes palliative intent, not adjuvant.', ar: 'علاج الأعراض فقط يصف قصداً تلطيفياً، لا مساعداً.' },
      { en: 'Adjuvant use follows curative surgery, not only advanced stage.', ar: 'الاستخدام المساعد يتبع جراحة شافية، لا مرحلة متقدمة فقط.' },
    ],
  },
  'q-L15-016-10': {
    vignette: { en: 'Lifetime exposure is tallied before another anthracycline cycle proceeds.', ar: 'يُحسب التعرض مدى الحياة قبل دورة أنثراسيكلين أخرى قادمة.' },
    optionRationales: [
      { en: 'Kidney injury is tracked for other agents more typically.', ar: 'إصابة الكلى تُتابع لأدوية أخرى بشكل أكثر نموذجية.' },
      { en: 'Correct — cumulative doxorubicin exposure can cause irreversible heart failure.', ar: 'صحيح — تعرض دوكسوروبيسين التراكمي قد يسبب فشل قلب لا رجعة فيه.' },
      { en: 'Cataracts are linked more to steroids and radiation.', ar: 'المياه البيضاء مرتبطة أكثر بالستيرويدات والإشعاع العلاجي.' },
      { en: 'Hearing loss is a platinum drug concern instead.', ar: 'فقد السمع همّ أدوية البلاتين بدلاً من ذلك.' },
    ],
  },
  'q-L15-016-11': {
    vignette: { en: 'Discharge teaching focuses on staying safe between chemotherapy cycles.', ar: 'تعليم الخروج يركز على البقاء آمناً بين دورات العلاج.' },
    optionRationales: [
      { en: 'Skipping hand hygiene invites infection when neutrophils fall.', ar: 'ترك نظافة اليدين يدعو عدوى عندما تنخفض العدلات.' },
      { en: 'Correct — hand hygiene, avoiding crowds and early fever reporting protect.', ar: 'صحيح — نظافة اليدين وتجنب الزحام والإبلاغ المبكر عن الحمى تحمي.' },
      { en: 'Sharing utensils spreads organisms to an immunosuppressed patient.', ar: 'مشاركة الأدوات تنشر كائنات لمريض مكبوت المناعة بشدة.' },
      { en: 'Stopping fluids dehydrates and harms kidneys during treatment.', ar: 'إيقاف السوائل يجفف ويؤذي الكلى أثناء فترة العلاج.' },
    ],
  },
  'q-L15-016-12': {
    vignette: { en: 'A cytotoxic bag leaks and fluid spreads across the floor.', ar: 'كيس سام للخلايا يتسرب وسائل ينتشر على الأرضية.' },
    optionRationales: [
      { en: 'A paper towel spreads contamination and exposes bare hands.', ar: 'منشفة ورقية تنشر التلوث وتعرّض يدين عاريتين للخطر.' },
      { en: 'Correct — use the spill kit, documented procedure and report it.', ar: 'صحيح — استخدم عدة الانسكاب والإجراء الموثق وبلّغ عنه فوراً.' },
      { en: 'Drying leaves cytotoxic residue for later contact exposure.', ar: 'التجفيف يترك بقايا سامة لتعرض تماس لاحق خطير.' },
      { en: 'Water alone spreads the spill without decontaminating properly.', ar: 'الماء وحده ينشر الانسكاب دون إزالة تلوث صحيحة.' },
    ],
  },
  // quiz-NV-L15-017 — Chemotherapy Side Effects: Nausea, Myelosuppression and Mucositis
  'q-L15-017-01': {
    vignette: { en: 'A patient feels nauseated in the car park before treatment.', ar: 'يشعر مريض بغثيان في موقف السيارات قبل بدء العلاج.' },
    optionRationales: [
      { en: 'No drug is running yet, so conditioning explains symptoms.', ar: 'لا دواء يسير بعد، فالتكييف الشرطي يفسر الأعراض.' },
      { en: 'Correct — memory and anxiety trigger nausea before the infusion.', ar: 'صحيح — الذاكرة والقلق يثيران الغثيان قبل بدء التسريب.' },
      { en: 'Food from weeks earlier cannot trigger anticipatory nausea.', ar: 'طعام من أسابيع سابقة لا يثير غثياناً توقعياً.' },
      { en: 'Low blood sugar causes sweating and tremor, not conditioning.', ar: 'انخفاض سكر الدم يسبب عرقاً ورعشة، لا تكييفاً شرطياً.' },
    ],
  },
  'q-L15-017-02': {
    vignette: { en: 'The antiemetic chart is timed around a highly emetogenic regimen.', ar: 'جدول مضادات القيء موقّت حول نظام عالي الإقياء.' },
    optionRationales: [
      { en: 'Waiting for vomiting lets nausea pathways become established.', ar: 'انتظار القيء يترك مسارات الغثيان تصبح راسخة بقوة.' },
      { en: 'Correct — scheduled prophylaxis matched to emetogenic risk works best.', ar: 'صحيح — وقاية مجدولة متناسبة مع خطر الإقياء تعمل أفضل.' },
      { en: 'Weekly dosing misses the days when nausea peaks.', ar: 'جرعة أسبوعية تفوّت الأيام التي يبلغ الغثيان ذروته.' },
      { en: 'Route follows absorption and protocol, not oral only.', ar: 'الطريق يتبع الامتصاص والبروتوكول، لا الفم فقط أبداً.' },
    ],
  },
  'q-L15-017-03': {
    vignette: { en: 'Blood counts are watched closely in the week after chemotherapy.', ar: 'تُراقب تعدادات الدم عن قرب في أسبوع ما بعد العلاج.' },
    optionRationales: [
      { en: 'Red cells live longest, so anaemia develops more slowly.', ar: 'خلايا الدم الحمراء تعيش أطول، ففقر الدم يتطور ببطء.' },
      { en: 'Correct — short-lived white cells fall first after marrow suppression.', ar: 'صحيح — خلايا بيضاء قصيرة العمر تسقط أولاً بعد كبت النخاع.' },
      { en: 'Platelets fall later than neutrophils in typical nadir patterns.', ar: 'الصفائح تسقط بعد العدلات في أنماط الحضيض النموذجية.' },
      { en: 'Plasma proteins are not a marrow cell line.', ar: 'بروتينات البلازما ليست سلالة خلايا نخاع عظم.' },
    ],
  },
  'q-L15-017-04': {
    vignette: { en: 'A neutropenic patient arrives febrile and looks quietly unwell.', ar: 'يصل مريض ناقص العدلات محموماً ويبدو متوعكاً بهدوء.' },
    optionRationales: [
      { en: 'Tomorrow is far too late for neutropenic sepsis treatment.', ar: 'غداً متأخر جداً لعلاج إنتان نقص العدلات الخطير.' },
      { en: 'Correct — cultures then prompt antibiotics are the emergency standard.', ar: 'صحيح — مزارع ثم مضادات سريعة هي معيار الطوارئ.' },
      { en: 'Cooling the skin does nothing against bloodstream infection.', ar: 'تبريد الجلد لا يفعل شيئاً ضد عدوى مجرى الدم.' },
      { en: 'Fever may be the only sign without neutrophils.', ar: 'الحمى قد تكون العلامة الوحيدة دون عدلات كافية.' },
    ],
  },
  'q-L15-017-05': {
    vignette: { en: 'Ward care is adapted for a patient with very low neutrophils.', ar: 'تُكيّف رعاية القسم لمريض عدلاته منخفضة جداً حالياً.' },
    optionRationales: [
      { en: 'Hand hygiene is protective and must be intensified instead.', ar: 'نظافة اليدين واقية ويجب تكثيفها بدلاً من تجنبها.' },
      { en: 'Correct — rectal instrumentation can breach mucosa and seed sepsis.', ar: 'صحيح — أدوات مستقيمية قد تخترق مخاطية وتزرع إنتاناً.' },
      { en: 'Gentle oral hygiene prevents mucosal infection entry points.', ar: 'نظافة فم لطيفة تمنع نقاط دخول عدوى مخاطية.' },
      { en: 'Thoroughly cooked food lowers foodborne organism exposure risk.', ar: 'طعام مطبوخ جيداً يخفض خطر تعرض كائنات منقولة غذائياً.' },
    ],
  },
  'q-L15-017-06': {
    vignette: { en: 'Mouth soreness develops several days after a chemotherapy cycle.', ar: 'يتطور ألم فم بعد عدة أيام من دورة علاج كيميائي.' },
    optionRationales: [
      { en: 'Mucosal cells need days to fail after cytotoxic injury.', ar: 'خلايا مخاطية تحتاج أياماً لتفشل بعد إصابة سامة.' },
      { en: 'Correct — mucositis typically emerges days after treatment, at nadir.', ar: 'صحيح — التهاب الفم يظهر عادة أياماً بعد العلاج عند الحضيض.' },
      { en: 'Waiting many weeks misses the usual mucositis window.', ar: 'انتظار أسابيع كثيرة يفوّت نافذة التهاب الفم المعتادة.' },
      { en: 'Chemotherapy alone commonly causes mucositis without any radiotherapy.', ar: 'العلاج الكيميائي وحده يسبب التهاب فم شائعاً دون إشعاع.' },
    ],
  },
  'q-L15-017-07': {
    vignette: { en: 'An ulcerated mouth makes even toothpaste sting unbearably today.', ar: 'فم متقرح يجعل حتى معجون الأسنان يلسع لا يُطاق.' },
    optionRationales: [
      { en: 'Alcohol mouthwash burns ulcerated mucosa and worsens pain.', ar: 'غسول كحولي يحرق مخاطية متقرحة ويفاقم الألم كثيراً.' },
      { en: 'Correct — soft brush with saline or bicarbonate rinses soothes.', ar: 'صحيح — فرشاة ناعمة مع غسول ملحي أو بيكربونات يهدئ.' },
      { en: 'Firm brushing tears fragile mucosa and invites bleeding.', ar: 'فرش قوي يمزق مخاطية هشة ويدعو نزيفاً مؤلماً.' },
      { en: 'No oral care lets plaque and infection flourish unchecked.', ar: 'لا عناية فم تترك لويحات وعدوى تزدهر دون رقابة.' },
    ],
  },
  'q-L15-017-08': {
    vignette: { en: 'White patches coat the tongue during chemotherapy nadir week.', ar: 'بقع بيضاء تغطي اللسان أثناء أسبوع حضيض العلاج.' },
    optionRationales: [
      { en: 'White plaques are not a sign of normal healing.', ar: 'لويحات بيضاء ليست علامة التئام طبيعي سليم.' },
      { en: 'Correct — oral candidiasis thrives when immunity is suppressed.', ar: 'صحيح — داء مبيضات فموي يزدهر عندما تُكبت المناعة.' },
      { en: 'Dehydration dries the mouth without white fungal plaques.', ar: 'الجفاف يجفف الفم دون لويحات فطرية بيضاء مميزة.' },
      { en: 'Untreated thrush spreads and makes eating painful.', ar: 'قلاع غير معالج ينتشر ويجعل الأكل مؤلماً جداً.' },
    ],
  },
  'q-L15-017-09': {
    vignette: { en: 'Exhaustion persists despite a full night of sleep daily.', ar: 'إرهاق يستمر رغم ليلة نوم كاملة كل يوم.' },
    optionRationales: [
      { en: 'Complete bed rest deconditions muscles and deepens fatigue.', ar: 'راحة سرير كاملة تضعف العضلات وتعمّق الإرهاق أكثر.' },
      { en: 'Correct — treat causes like anaemia and pace planned activity.', ar: 'صحيح — عالج أسباباً كفقر الدم ووازن نشاطاً مخططاً.' },
      { en: 'Stimulants for everyone ignore causes and add harm.', ar: 'منبهات للجميع تتجاهل الأسباب وتضيف ضرراً إضافياً.' },
      { en: 'Ignoring fatigue misses reversible contributors needing treatment.', ar: 'تجاهل الإرهاق يفوّت مساهمات قابلة للعكس تحتاج علاجاً.' },
    ],
  },
  'q-L15-017-10': {
    vignette: { en: 'A young patient is counselled before the first chemotherapy cycle.', ar: 'يُستشار مريض شاب قبل دورة العلاج الكيميائي الأولى.' },
    optionRationales: [
      { en: 'Records are not the reason for urgent fertility counselling.', ar: 'السجلات ليست سبب استشارة خصوبة عاجلة قبل العلاج.' },
      { en: 'Correct — preservation must happen before gonadotoxic treatment begins.', ar: 'صحيح — الحفظ يجب أن يحدث قبل بدء علاج سام للغدد.' },
      { en: 'Drug cost does not drive the timing of discussion.', ar: 'كلفة الدواء لا تدفع توقيت هذا النقاش المهم.' },
      { en: 'After treatment ends the preservation window may be closed.', ar: 'بعد انتهاء العلاج قد تكون نافذة الحفظ مغلقة.' },
    ],
  },
  'q-L15-017-11': {
    vignette: { en: 'Platelets are low and the nurse inspects skin and gums.', ar: 'الصفائح منخفضة وتفحص الممرضة الجلد واللثة بعناية.' },
    optionRationales: [
      { en: 'Correct — new bruising and bleeding gums signal thrombocytopenic bleeding.', ar: 'صحيح — كدمات جديدة ولثة نازفة تدل على نزيف نقص صفائح.' },
      { en: 'Mild fatigue is common and not a bleeding sign.', ar: 'إرهاق خفيف شائع وليس علامة نزيف خطيرة.' },
      { en: 'Increased appetite does not indicate platelet bleeding risk.', ar: 'شهية متزايدة لا تدل على خطر نزيف صفائح.' },
      { en: 'Dry skin alone is not a haemorrhage warning sign.', ar: 'جلد جاف وحده ليس علامة تحذير نزيف.' },
    ],
  },
  'q-L15-017-12': {
    vignette: { en: 'Cooking smells at home trigger waves of chemotherapy nausea.', ar: 'روائح طبخ بالبيت تثير موجات غثيان علاج كيميائي.' },
    optionRationales: [
      { en: 'Large fatty meals sit heavily and provoke vomiting.', ar: 'وجبات كبيرة دهنية تثقل المعدة وتثير القيء.' },
      { en: 'Correct — small meals and avoiding strong smells ease nausea.', ar: 'صحيح — وجبات صغيرة وتجنب روائح قوية يخففان الغثيان.' },
      { en: 'Fluids with meals can overfill a sensitive stomach.', ar: 'سوائل مع وجبات قد تملأ معدة حساسة بإفراط.' },
      { en: 'Lying flat after eating worsens reflux and nausea.', ar: 'استلقاء مسطح بعد أكل يفاقم ارتجاعاً وغثياناً معاً.' },
    ],
  },
  // quiz-NV-L15-018 — Radiation Therapy Nursing: Care Before, During and After Treatment
  'q-L15-018-01': {
    vignette: { en: 'A patient asks how a beam of radiation treats cancer.', ar: 'يسأل مريض كيف يعالج شعاع إشعاع مرض السرطان.' },
    optionRationales: [
      { en: 'Correct — DNA damage prevents cancer cells dividing successfully.', ar: 'صحيح — ضرر الحمض النووي يمنع خلايا سرطان تنقسم بنجاح.' },
      { en: 'Radiotherapy targets tumour cells, not bacterial infection primarily.', ar: 'العلاج الإشعاعي يستهدف خلايا ورم، لا عدوى بكتيرية أساساً.' },
      { en: 'Immune effects may occur, but DNA damage is central.', ar: 'آثار مناعية قد تحدث، لكن ضرر الحمض النووي مركزي.' },
      { en: 'Cooling is cryotherapy, a completely different treatment method.', ar: 'التبريد علاج بالبرد، طريقة علاج مختلفة تماماً عن الإشعاع.' },
    ],
  },
  'q-L15-018-02': {
    vignette: { en: 'Skin reddens only where the treatment beam was aimed.', ar: 'جلد يحمر فقط حيث وُجّه شعاع العلاج الإشعاعي.' },
    optionRationales: [
      { en: 'External beam effects are local, not whole-body equally.', ar: 'آثار شعاع خارجي موضعية، لا جسم كامل بالتساوي.' },
      { en: 'Correct — side effects arise in tissues within the field.', ar: 'صحيح — آثار جانبية تنشأ في أنسجة داخل المجال.' },
      { en: 'Hair loss occurs only if scalp is treated.', ar: 'تساقط شعر يحدث فقط إن عولجت فروة الرأس.' },
      { en: 'Blood effects depend on marrow volume inside field.', ar: 'آثار دم تعتمد على حجم نخاع داخل المجال.' },
    ],
  },
  'q-L15-018-03': {
    vignette: { en: 'Family hesitates to visit after external beam treatment today.', ar: 'تتردد عائلة بزيارة بعد علاج شعاع خارجي اليوم.' },
    optionRationales: [
      { en: 'External beam leaves no radioactivity in the patient.', ar: 'شعاع خارجي لا يترك نشاطاً إشعاعياً في المريض.' },
      { en: 'Correct — the patient is not radioactive and visitors are safe.', ar: 'صحيح — المريض ليس مشعاً والزوار آمنون تماماً حوله.' },
      { en: 'No radiation is emitted to endanger pregnant staff.', ar: 'لا إشعاع ينبعث ليعرّض موظفات حوامل للخطر.' },
      { en: 'Isolation applies to some brachytherapy, not external beam.', ar: 'عزل ينطبق على بعض علاج داخلي، لا شعاع خارجي.' },
    ],
  },
  'q-L15-018-04': {
    vignette: { en: 'Irradiated skin feels tender and the patient fears washing it.', ar: 'جلد مشعع يؤلم ويخاف المريض غسله بالماء.' },
    optionRationales: [
      { en: 'Not washing allows sweat and bacteria to irritate skin.', ar: 'عدم الغسل يترك عرقاً وبكتيريا تهيّج الجلد الحساس.' },
      { en: 'Correct — gentle washing with mild soap protects irradiated skin.', ar: 'صحيح — غسل لطيف بصابون خفيف يحمي جلداً مشععاً.' },
      { en: 'Alcohol dries and burns already inflamed irradiated skin.', ar: 'كحول يجفف ويحرق جلداً مشععاً ملتهباً أصلاً بشدة.' },
      { en: 'A stiff brush abrades fragile skin and breaks it.', ar: 'فرشاة قاسية تكشط جلداً هشاً وتكسر سطحه الرقيق.' },
    ],
  },
  'q-L15-018-05': {
    vignette: { en: 'A patient reaches for deodorant over an irradiated axilla.', ar: 'يمد مريض يده لمزيل عرق فوق إبط مشعع.' },
    optionRationales: [
      { en: 'Prescribed emollient is approved skin care, not avoided.', ar: 'مرطب موصوف عناية جلد معتمدة، لا يُتجنب أبداً.' },
      { en: 'Correct — deodorant and talc irritate field skin unless approved.', ar: 'صحيح — مزيل عرق وطلق يهيّجان جلد مجال ما لم يُعتمدا.' },
      { en: 'Mild soap is part of recommended gentle washing.', ar: 'صابون خفيف جزء من غسل لطيف موصى به.' },
      { en: 'Warm water is safe for gentle field skin care.', ar: 'ماء دافئ آمن لعناية لطيفة بجلد المجال.' },
    ],
  },
  'q-L15-018-06': {
    vignette: { en: 'Head and neck treatment makes swallowing increasingly sore daily.', ar: 'علاج رأس ورقبة يجعل البلع مؤلماً متزايداً يومياً.' },
    optionRationales: [
      { en: 'Correct — oral mucosa and salivary glands lie in field.', ar: 'صحيح — مخاطية فم وغدد لعابية تقع داخل المجال.' },
      { en: 'Blood in urine follows pelvic, not head treatment.', ar: 'دم بالبول يتبع علاج حوض، لا علاج رأس.' },
      { en: 'Peripheral neuropathy is mainly a chemotherapy toxicity pattern.', ar: 'اعتلال أعصاب طرفية نمط سمية علاج كيميائي أساساً.' },
      { en: 'Cataract risk concerns eye exposure, not common mucosal effects.', ar: 'خطر مياه بيضاء يخص تعرض عين، لا آثار مخاطية شائعة.' },
    ],
  },
  'q-L15-018-07': {
    vignette: { en: 'During pelvic treatment bowel and bladder become irritable together.', ar: 'أثناء علاج حوض يصبح أمعاء ومثانة متهيجين معاً.' },
    optionRationales: [
      { en: 'Correct — bowel and bladder in the field become inflamed.', ar: 'صحيح — أمعاء ومثانة داخل المجال يلتهبان أثناء العلاج.' },
      { en: 'Scalp hair is far outside a pelvic field.', ar: 'شعر فروة بعيد جداً خارج مجال حوض علاجي.' },
      { en: 'Dry eyes follow head treatment, not pelvic irradiation.', ar: 'عيون جافة تتبع علاج رأس، لا إشعاع حوض.' },
      { en: 'Hearing structures are not in a pelvic field.', ar: 'بنى سمع ليست داخل مجال حوض علاجي.' },
    ],
  },
  'q-L15-018-08': {
    vignette: { en: 'Skin in the field starts weeping where it has broken.', ar: 'جلد بالمجال يبدأ ينز حيث انكسر سطحه الرقيق.' },
    optionRationales: [
      { en: 'Mild dry redness is expected and managed with skin care.', ar: 'احمرار جاف خفيف متوقع ويُدار بعناية جلد لطيفة.' },
      { en: 'Correct — moist desquamation risks infection and needs prompt review.', ar: 'صحيح — تقشر رطب يخاطر بعدوى ويحتاج مراجعة سريعة.' },
      { en: 'Slight itching alone is a mild expected reaction.', ar: 'حكة خفيفة وحدها تفاعل متوقع خفيف عادة.' },
      { en: 'Dry skin responds to emollients and routine monitoring.', ar: 'جلد جاف يستجيب لمرطبات ومراقبة روتينية منتظمة عادة.' },
    ],
  },
  'q-L15-018-09': {
    vignette: { en: 'Visitor time is limited while an internal source is placed.', ar: 'وقت زوار محدود بينما مصدر داخلي موضوع بالجسم.' },
    optionRationales: [
      { en: 'Brachytherapy definitely uses radiation, delivered from inside.', ar: 'علاج داخلي يستخدم إشعاعاً بالتأكيد، يُوصّل من الداخل.' },
      { en: 'Correct — an internal source irradiates nearby tumour and visitors.', ar: 'صحيح — مصدر داخلي يشعع ورماً قريباً وزواراً أيضاً.' },
      { en: 'A tablet describes some systemic therapies, not brachytherapy.', ar: 'قرص يصف بعض علاجات جهازية، لا علاجاً إشعاعياً داخلياً.' },
      { en: 'Local side effects still occur with internal treatment.', ar: 'آثار موضعية ما زالت تحدث مع علاج داخلي.' },
    ],
  },
  'q-L15-018-10': {
    vignette: { en: 'A dentist reviews teeth before head and neck radiotherapy.', ar: 'يراجع طبيب أسنان الأسنان قبل إشعاع رأس ورقبة.' },
    optionRationales: [
      { en: 'Appearance is minor beside lifelong dental bone risks.', ar: 'مظهر بسيط بجانب مخاطر عظم أسنان مدى الحياة.' },
      { en: 'Correct — dry mouth and poor healing threaten teeth and jaw.', ar: 'صحيح — فم جاف والتئام ضعيف يهددان أسناناً وفكاً.' },
      { en: 'Dental review does not change prescribed radiation dose.', ar: 'مراجعة أسنان لا تغير جرعة إشعاع موصوفة للمريض.' },
      { en: 'Skipping review risks extractions in irradiated jaw later.', ar: 'ترك مراجعة يخاطر بخلع أسنان بفك مشعع لاحقاً.' },
    ],
  },
  'q-L15-018-11': {
    vignette: { en: 'Tiredness deepens week by week through a radiotherapy course.', ar: 'تعب يتعمق أسبوعاً بعد أسبوع عبر كورس إشعاعي.' },
    optionRationales: [
      { en: 'Fatigue usually accumulates rather than improving during treatment.', ar: 'إرهاق يتراكم عادة بدلاً من تحسن أثناء العلاج.' },
      { en: 'Correct — radiation fatigue builds during treatment, then gradually eases.', ar: 'صحيح — إرهاق إشعاع يبني أثناء علاج ثم يخف تدريجياً.' },
      { en: 'Fatigue is one of the commonest radiotherapy side effects.', ar: 'إرهاق من أشيع آثار علاج إشعاعي جانبية.' },
      { en: 'Paced activity helps more than complete bed rest.', ar: 'نشاط متوازن يساعد أكثر من راحة سرير كاملة.' },
    ],
  },
  'q-L15-018-12': {
    vignette: { en: 'Faint skin marks guide daily beam positioning on the couch.', ar: 'علامات جلد خفيفة توجه وضع شعاع يومي بالأريكة.' },
    optionRationales: [
      { en: 'Washing marks off destroys accurate treatment positioning daily.', ar: 'غسل علامات يدمر وضع علاج دقيق يومياً تماماً.' },
      { en: 'Correct — keep approved markings visible and never redraw them.', ar: 'صحيح — أبق علامات معتمدة مرئية ولا تعيد رسمها أبداً.' },
      { en: 'Any pen risks inaccurate marks and skin irritation.', ar: 'أي قلم يخاطر بعلامات غير دقيقة وتهيج جلد.' },
      { en: 'Tape irritates irradiated skin and hides positioning marks.', ar: 'شريط يهيّج جلداً مشععاً ويخفي علامات وضع.' },
    ],
  },
  // quiz-NV-L15-019 — Oncological Emergencies: Febrile Neutropenia
  'q-L15-019-01': {
    vignette: { en: 'Fever develops while neutrophils are at their lowest point.', ar: 'حمى تتطور بينما عدلات عند أدنى نقطة لها.' },
    optionRationales: [
      { en: 'Normal white cells would not define neutropenic fever.', ar: 'خلايا بيضاء طبيعية لا تعرّف حمى نقص عدلات.' },
      { en: 'Correct — fever plus very low neutrophils defines this emergency.', ar: 'صحيح — حمى مع عدلات منخفضة جداً تعرّف هذا الطارئ.' },
      { en: 'Low platelets cause bleeding risk, not febrile neutropenia.', ar: 'صفائح منخفضة تسبب خطر نزيف، لا حمى نقص عدلات.' },
      { en: 'Anaemia causes fatigue and breathlessness, not this definition.', ar: 'فقر دم يسبب إرهاقاً وضيقاً، لا هذا التعريف.' },
    ],
  },
  'q-L15-019-02': {
    vignette: { en: 'A febrile neutropenic patient has almost no localising infection signs.', ar: 'مريض محموم ناقص عدلات بلا علامات عدوى متمركزة تقريباً.' },
    optionRationales: [
      { en: 'Discomfort is trivial beside risk of overwhelming sepsis.', ar: 'انزعاج تافه بجانب خطر إنتان غامر قاتل.' },
      { en: 'Correct — without neutrophils infection spreads fast with muted signs.', ar: 'صحيح — دون عدلات عدوى تنتشر بسرعة بعلامات خافتة.' },
      { en: 'Imaging may help, but speed of antibiotics matters most.', ar: 'تصوير قد يساعد، لكن سرعة مضادات تهم أكثر.' },
      { en: 'Isolation varies; rapid sepsis progression drives urgency.', ar: 'عزل يختلف؛ وتقدم إنتان سريع يدفع الإلحاح.' },
    ],
  },
  'q-L15-019-03': {
    vignette: { en: 'The emergency department clock starts at triage recognition time.', ar: 'ساعة طوارئ تبدأ عند وقت تعرف فرز أولي.' },
    optionRationales: [
      { en: 'Correct — antibiotics within the first hour improve survival.', ar: 'صحيح — مضادات خلال ساعة أولى تحسّن بقاء المريض.' },
      { en: 'Waiting many hours lets sepsis advance without treatment.', ar: 'انتظار ساعات كثيرة يترك إنتاناً يتقدم دون علاج.' },
      { en: 'A full day delay is dangerously unacceptable here.', ar: 'تأخير يوم كامل غير مقبول بخطر هنا.' },
      { en: 'Culture results take days; empiric treatment cannot wait.', ar: 'نتائج مزارع تأخذ أياماً؛ وعلاج تجريبي لا ينتظر.' },
    ],
  },
  'q-L15-019-04': {
    vignette: { en: 'Initial assessment begins while antibiotics are being prepared urgently.', ar: 'تقييم أولي يبدأ بينما مضادات تُحضّر بشكل عاجل.' },
    optionRationales: [
      { en: 'Imaging must never delay first antibiotic administration here.', ar: 'تصوير لا يجب أن يؤخر مضاداً أول هنا أبداً.' },
      { en: 'Correct — cultures, lactate and observations guide sepsis management.', ar: 'صحيح — مزارع ولاكتات وملاحظات توجه إدارة إنتان خطير.' },
      { en: 'Rectal swabs breach mucosa and are not routine.', ar: 'مسحات مستقيمية تخترق مخاطية وليست روتينية آمنة أبداً.' },
      { en: 'Fluids support circulation in sepsis, not stopped routinely.', ar: 'سوائل تدعم دوراناً بإنتان، لا تُوقف روتينياً أبداً.' },
    ],
  },
  'q-L15-019-05': {
    vignette: { en: 'Family brings fresh salad for a neutropenic inpatient today.', ar: 'تجلب عائلة سلطة طازجة لمريض ناقص عدلات اليوم.' },
    optionRationales: [
      { en: 'Raw produce can carry organisms dangerous without neutrophils.', ar: 'منتجات نيئة قد تحمل كائنات خطرة دون عدلات.' },
      { en: 'Correct — well-cooked food and peeled fruit reduce exposure.', ar: 'صحيح — طعام مطبوخ جيداً وفاكهة مقشرة يقللان تعرضاً.' },
      { en: 'Unpasteurised dairy can carry listeria and other pathogens.', ar: 'ألبان غير مبسترة قد تحمل ليستيريا وممرضات أخرى.' },
      { en: 'Takeaway hygiene and temperature control are uncertain risks.', ar: 'نظافة طعام جاهز وضبط حرارته مخاطر غير مؤكدة.' },
    ],
  },
  'q-L15-019-06': {
    vignette: { en: 'A vase of flowers arrives for a neutropenic patient room.', ar: 'تصل مزهرية زهور لغرفة مريض ناقص عدلات حالياً.' },
    optionRationales: [
      { en: 'Correct — flowers and standing water harbour environmental organisms.', ar: 'صحيح — زهور وماء راكد يؤويان كائنات بيئية خطرة.' },
      { en: 'Air conditioning itself is not the exposure avoided.', ar: 'تكييف هواء نفسه ليس تعرضاً يجب تجنبه.' },
      { en: 'Cooked vegetables are a safer food choice here.', ar: 'خضار مطبوخة خيار طعام أكثر أماناً هنا.' },
      { en: 'Indoor walking maintains mobility without environmental exposure risk.', ar: 'مشي داخلي يحافظ على حركة دون خطر تعرض بيئي.' },
    ],
  },
  'q-L15-019-07': {
    vignette: { en: 'Constipation is reported during profound neutropenia on the ward.', ar: 'يُبلّغ إمساك أثناء نقص عدلات عميق بالقسم.' },
    optionRationales: [
      { en: 'Oral care protects mucosa and should continue gently.', ar: 'عناية فم تحمي مخاطية ويجب استمرارها بلطف.' },
      { en: 'Correct — rectal procedures can tear mucosa and seed sepsis.', ar: 'صحيح — إجراءات مستقيمية قد تمزق مخاطية وتزرع إنتاناً.' },
      { en: 'Blood pressure measurement is non-invasive and essential monitoring.', ar: 'قياس ضغط دم غير غازٍ ومراقبة أساسية مهمة.' },
      { en: 'Skin inspection finds entry points without breaking barriers.', ar: 'فحص جلد يجد نقاط دخول دون كسر حواجز.' },
    ],
  },
  'q-L15-019-08': {
    vignette: { en: 'A neutropenic patient looks well despite a raised temperature reading.', ar: 'يبدو مريض ناقص عدلات جيداً رغم قراءة حرارة مرتفعة.' },
    optionRationales: [
      { en: 'Rechecking later wastes the golden hour for antibiotics.', ar: 'إعادة فحص لاحقاً تضيع ساعة ذهبية للمضادات الحيوية.' },
      { en: 'Correct — appearance deceives; fever alone triggers emergency action.', ar: 'صحيح — مظهر يخدع؛ وحمى وحدها تثير إجراء طارئاً.' },
      { en: 'Discharge risks collapse at home from untreated sepsis.', ar: 'خروج يخاطر بانهيار بالبيت من إنتان غير معالج.' },
      { en: 'Assuming virus without assessment misses bacterial sepsis often.', ar: 'افتراض فيروس دون تقييم يفوّت إنتاناً بكتيرياً غالباً.' },
    ],
  },
  'q-L15-019-09': {
    vignette: { en: 'A patient goes home knowing neutrophils will fall soon.', ar: 'يذهب مريض لبيته عارفاً أن عدلاته ستنخفض قريباً.' },
    optionRationales: [
      { en: 'Paracetamol at home masks fever and delays presentation.', ar: 'باراسيتامول بالبيت يخفي حمى ويؤخر حضوراً للمستشفى.' },
      { en: 'Correct — measure temperature and attend immediately when febrile.', ar: 'صحيح — قس حرارة واحضر فوراً عندما تكون محموماً.' },
      { en: 'Sepsis does not wait for office hours ever.', ar: 'إنتان لا ينتظر ساعات عمل مكتبية أبداً إطلاقاً.' },
      { en: 'Stopping antibiotics early risks relapse and resistant infection.', ar: 'إيقاف مضادات مبكراً يخاطر بانتكاس وعدوى مقاومة خطرة.' },
    ],
  },
  'q-L15-019-10': {
    vignette: { en: 'Observations trend while the team watches for septic deterioration.', ar: 'ملاحظات تتجه بينما فريق يراقب تدهور إنتان محتمل.' },
    optionRationales: [
      { en: 'White count is low by definition, not a trend.', ar: 'تعداد أبيض منخفض بالتعريف، لا اتجاه مراقبة مفيد.' },
      { en: 'Correct — lactate with breathing and pressure trends reveal sepsis.', ar: 'صحيح — لاكتات مع اتجاهات تنفس وضغط تكشف إنتاناً.' },
      { en: 'Temperature alone misses shock developing without fever rise.', ar: 'حرارة وحدها تفوّت صدمة تتطور دون ارتفاع حمى.' },
      { en: 'Weight changes too slowly to detect acute sepsis.', ar: 'وزن يتغير ببطء شديد لكشف إنتان حاد.' },
    ],
  },
  'q-L15-019-11': {
    vignette: { en: 'The central line exit site is inspected during neutropenia.', ar: 'يُفحص موقع خروج خط مركزي أثناء نقص عدلات.' },
    optionRationales: [
      { en: 'Clean dry dressing is reassuring, not an urgent finding.', ar: 'ضمادة نظيفة جافة مطمئنة، لا نتيجة عاجلة مقلقة.' },
      { en: 'Correct — exit-site inflammation may be the sepsis source.', ar: 'صحيح — التهاب موقع خروج قد يكون مصدر إنتان.' },
      { en: 'A secure suture is expected line fixation, not infection.', ar: 'غرزة ثابتة تثبيت خط متوقع، لا علامة عدوى.' },
      { en: 'Transparent dressing allows inspection and is standard care.', ar: 'ضمادة شفافة تسمح بفحص وهي رعاية قياسية.' },
    ],
  },
  'q-L15-019-12': {
    vignette: { en: 'Fever charting guides decisions during neutropenic sepsis treatment.', ar: 'رسم حمى يوجه قرارات أثناء علاج إنتان نقص عدلات.' },
    optionRationales: [
      { en: 'Routine masking hides response and ongoing infection signals.', ar: 'إخفاء روتيني يخفي استجابة وعلامات عدوى مستمرة مهمة.' },
      { en: 'Correct — discuss antipyretics so fever pattern remains interpretable.', ar: 'صحيح — ناقش خافضات حرارة ليبقى نمط حمى قابلاً لتفسير.' },
      { en: 'Antipyretics never replace antibiotics in neutropenic sepsis care.', ar: 'خافضات حرارة لا تحل محل مضادات برعاية إنتان أبداً.' },
      { en: 'Rectal administration breaches mucosa in neutropenic patients dangerously.', ar: 'إعطاء مستقيمي يخترق مخاطية بمرضى ناقصي عدلات بخطر.' },
    ],
  },
  // quiz-NV-L15-020 — Oncological Emergencies: Tumour Lysis Syndrome
  'q-L15-020-01': {
    vignette: { en: 'A bulky fast-growing lymphoma starts treatment this morning urgently.', ar: 'لمفوما ضخمة سريعة نمو تبدأ علاجاً هذا الصباح عاجلاً.' },
    optionRationales: [
      { en: 'Spontaneous lysis can occur, but treatment usually precipitates it.', ar: 'تحلل عفوي قد يحدث، لكن علاج يرسبه عادة.' },
      { en: 'Correct — rapid cell kill after treatment floods blood metabolites.', ar: 'صحيح — قتل خلايا سريع بعد علاج يغمر مستقلبات دم.' },
      { en: 'Years into remission there is no mass cell death.', ar: 'بعد سنوات هدأة لا يوجد موت خلايا جماعي.' },
      { en: 'Chemotherapy and targeted drugs also cause tumour lysis.', ar: 'علاج كيميائي وأدوية مستهدفة تسبب تحلل ورم أيضاً.' },
    ],
  },
  'q-L15-020-02': {
    vignette: { en: 'Blood results return abnormal the day after treatment starts.', ar: 'نتائج دم تعود غير طبيعية يوماً بعد بدء علاج.' },
    optionRationales: [
      { en: 'Calcium falls and potassium rises in tumour lysis.', ar: 'كالسيوم ينخفض وبوتاسيوم يرتفع في تحلل ورم.' },
      { en: 'Correct — potassium and phosphate rise while calcium falls.', ar: 'صحيح — بوتاسيوم وفوسفات يرتفعان بينما كالسيوم ينخفض تدريجياً.' },
      { en: 'Intracellular contents raise, not lower, potassium and phosphate.', ar: 'محتويات داخل خلية ترفع بوتاسيوم وفوسفات لا تخفضهما.' },
      { en: 'Phosphate binds calcium, driving serum calcium down instead.', ar: 'فوسفات يرتبط بكالسيوم فيدفع كالسيوم مصل لأسفل بدلاً.' },
    ],
  },
  'q-L15-020-03': {
    vignette: { en: 'Urine output falls as uric acid climbs after chemotherapy.', ar: 'إخراج بول ينخفض بينما حمض يوريك يرتفع بعد علاج.' },
    optionRationales: [
      { en: 'Correct — urate and phosphate crystals obstruct renal tubules.', ar: 'صحيح — بلورات يورات وفوسفات تسد أنابيب كلوية دقيقة.' },
      { en: 'Infection may coexist, but crystals drive this injury.', ar: 'عدوى قد ترافق، لكن بلورات تدفع هذه الإصابة.' },
      { en: 'Hypotension contributes sometimes, not the main crystal mechanism.', ar: 'انخفاض ضغط يساهم أحياناً، لا آلية بلورات رئيسية.' },
      { en: 'Contrast injury is separate from tumour lysis pathophysiology.', ar: 'إصابة صبغة منفصلة عن فيزيولوجيا تحلل ورم المرضية.' },
    ],
  },
  'q-L15-020-04': {
    vignette: { en: 'Prevention starts before the first dose for high-risk disease.', ar: 'وقاية تبدأ قبل جرعة أولى لمرض عالي خطر.' },
    optionRationales: [
      { en: 'Fluid restriction concentrates urate and worsens kidney injury.', ar: 'تقييد سوائل يركّز يورات ويفاقم إصابة كلى حادة.' },
      { en: 'Correct — generous hydration flushes metabolites and protects kidneys.', ar: 'صحيح — إماهة سخية تغسل مستقلبات وتحمي كليتين معاً.' },
      { en: 'Potassium supplements worsen already dangerous hyperkalaemia risk greatly.', ar: 'مكملات بوتاسيوم تفاقم خطر فرط بوتاسيوم خطير أصلاً كثيراً.' },
      { en: 'Bed rest does nothing to clear uric acid.', ar: 'راحة سرير لا تفعل شيئاً لتصفية حمض يوريك.' },
    ],
  },
  'q-L15-020-05': {
    vignette: { en: 'Allopurinol is started before chemotherapy in high-risk tumour lysis.', ar: 'يبدأ ألوبيورينول قبل علاج كيميائي بتحلل ورم عالي خطر.' },
    optionRationales: [
      { en: 'Breaking down existing uric acid describes rasburicase instead.', ar: 'تكسير حمض يوريك موجود يصف راسبوريكاز بدلاً من ذلك.' },
      { en: 'Correct — allopurinol blocks new uric acid production upstream.', ar: 'صحيح — ألوبيورينول يمنع إنتاج حمض يوريك جديد مبكراً.' },
      { en: 'Potassium lowering needs other specific emergency treatments instead.', ar: 'خفض بوتاسيوم يحتاج علاجات طارئة محددة أخرى بدلاً.' },
      { en: 'Raising calcium is not an allopurinol action ever.', ar: 'رفع كالسيوم ليس عمل ألوبيورينول إطلاقاً بأي حال.' },
    ],
  },
  'q-L15-020-06': {
    vignette: { en: 'Enzyme therapy is considered and red cell history checked.', ar: 'يُنظر بعلاج إنزيمي ويُفحص تاريخ خلايا حمراء.' },
    optionRationales: [
      { en: 'Correct — rasburicase can haemolyse red cells in G6PD deficiency.', ar: 'صحيح — راسبوريكاز قد يحلّل خلايا حمراء بنقص إنزيم معين.' },
      { en: 'Hypertension alone does not contraindicate rasburicase therapy use.', ar: 'ارتفاع ضغط وحده لا يمنع استخدام علاج راسبوريكاز.' },
      { en: 'Asthma is not the recognised rasburicase contraindication here.', ar: 'ربو ليس مانع راسبوريكاز المعروف في هذا السياق.' },
      { en: 'Diabetes does not forbid rasburicase when otherwise indicated.', ar: 'سكري لا يمنع راسبوريكاز عندما يكون مستطباً لسبب آخر.' },
    ],
  },
  'q-L15-020-07': {
    vignette: { en: 'The cardiac monitor changes as potassium rises dangerously high.', ar: 'مراقب قلب يتغير بينما بوتاسيوم يرتفع بخطر عالٍ.' },
    optionRationales: [
      { en: 'Correct — peaked T waves and widening QRS warn hyperkalaemia.', ar: 'صحيح — موجات مدببة واتساع مركب يحذران فرط بوتاسيوم.' },
      { en: 'PR prolongation alone is not the classic hyperkalaemia sign.', ar: 'إطالة فترة وحدها ليست علامة فرط بوتاسيوم كلاسيكية.' },
      { en: 'Tall P waves suggest atrial enlargement, not hyperkalaemia.', ar: 'موجات أذينية طويلة توحي بتضخم أذين لا فرط بوتاسيوم.' },
      { en: 'Short QT points towards hypercalcaemia, the opposite problem.', ar: 'فترة قصيرة تشير لفرط كالسيوم، المشكلة المعاكسة تماماً.' },
    ],
  },
  'q-L15-020-08': {
    vignette: { en: 'Severe hyperkalaemia threatens the heart on the monitor now.', ar: 'فرط بوتاسيوم شديد يهدد قلباً على المراقب الآن.' },
    optionRationales: [
      { en: 'Correct — calcium stabilises cardiac membrane while potassium is lowered.', ar: 'صحيح — كالسيوم يثبّت غشاء قلب بينما يُخفض بوتاسيوم.' },
      { en: 'Diuretic alone is too slow for cardiac protection.', ar: 'مدر وحده بطيء جداً لحماية قلب مهدد.' },
      { en: 'Binders act slowly in gut, not immediate protection.', ar: 'روابط تعمل ببطء بأمعاء، لا حماية فورية أبداً.' },
      { en: 'Saline alone does not stabilise an irritable myocardium.', ar: 'محلول ملحي وحده لا يثبّت عضلة قلب متهيجة.' },
    ],
  },
  'q-L15-020-09': {
    vignette: { en: 'Calcium is low but the patient feels completely well.', ar: 'كالسيوم منخفض لكن مريض يشعر بخير تماماً حالياً.' },
    optionRationales: [
      { en: 'Routine correction precipitates calcium phosphate in tissues dangerously.', ar: 'تصحيح روتيني يرسب فوسفات كالسيوم بأنسجة بخطر كبير.' },
      { en: 'Correct — treat hypocalcaemia only when symptoms demand it.', ar: 'صحيح — عالج نقص كالسيوم فقط عندما تتطلب أعراض.' },
      { en: 'Giving phosphate worsens calcium phosphate precipitation risk further.', ar: 'إعطاء فوسفات يفاقم خطر ترسب فوسفات كالسيوم أكثر.' },
      { en: 'Potassium worsens hyperkalaemia and does not treat calcium.', ar: 'بوتاسيوم يفاقم فرط بوتاسيوم ولا يعالج كالسيوم منخفضاً.' },
    ],
  },
  'q-L15-020-10': {
    vignette: { en: 'Hydration fluids are chosen carefully during tumour lysis risk.', ar: 'سوائل إماهة تُختار بعناية أثناء خطر تحلل ورم.' },
    optionRationales: [
      { en: 'Normal saline is standard potassium-free hydration fluid here.', ar: 'محلول ملحي طبيعي سائل إماهة خال بوتاسيوم قياسي.' },
      { en: 'Correct — potassium-containing fluids add to dangerous hyperkalaemia burden.', ar: 'صحيح — سوائل تحتوي بوتاسيوم تضيف لعبء فرط بوتاسيوم خطير.' },
      { en: 'Glucose with insulin shifts potassium into cells therapeutically.', ar: 'جلوكوز مع إنسولين ينقل بوتاسيوم لخلايا علاجياً بفعالية.' },
      { en: 'Prescribed bicarbonate may treat severe acidosis in protocol.', ar: 'بيكربونات موصوفة قد تعالج حماضاً شديداً بالبروتوكول العلاجي.' },
    ],
  },
  'q-L15-020-11': {
    vignette: { en: 'Hourly urine measurements are charted after treatment begins today.', ar: 'قياسات بول بالساعة تُرسم بعد بدء علاج اليوم.' },
    optionRationales: [
      { en: 'Correct — falling urine output warns kidneys are struggling early.', ar: 'صحيح — إخراج بول منخفض يحذر كليتين تكافحان مبكراً.' },
      { en: 'Calcium falls in lysis; rising calcium is not warning.', ar: 'كالسيوم ينخفض بتحلل؛ وارتفاعه ليس تحذيراً مبكراً.' },
      { en: 'Weight loss is slow and unrelated to acute compromise.', ar: 'فقد وزن بطيء وغير مرتبط بتدهور كلوي حاد.' },
      { en: 'Improved appetite suggests recovery, not renal compromise warning.', ar: 'شهية محسنة توحي بتعافٍ، لا تحذير تدهور كلوي.' },
    ],
  },
  'q-L15-020-12': {
    vignette: { en: 'Two infusions are checked before sharing one intravenous line.', ar: 'تسريبان يُفحصان قبل مشاركة خط وريدي واحد معاً.' },
    optionRationales: [
      { en: 'Colour similarity has nothing to do with incompatibility.', ar: 'تشابه لون لا علاقة له بعدم توافق أدوية.' },
      { en: 'Correct — calcium and bicarbonate precipitate and block lines.', ar: 'صحيح — كالسيوم وبيكربونات يترسبان ويسدان خطوطاً وريدية معاً.' },
      { en: 'Infection risk is separate from chemical precipitation incompatibility.', ar: 'خطر عدوى منفصل عن عدم توافق ترسب كيميائي.' },
      { en: 'Bicarbonate is alkaline, so acidity explanation is wrong.', ar: 'بيكربونات قلوية، فتفسير حمضية خاطئ تماماً هنا.' },
    ],
  },
  // quiz-NV-L15-021 — Immunotherapy and Targeted Therapy: Nursing Considerations
  'q-L15-021-01': {
    vignette: { en: 'Tumour testing results decide whether a targeted drug fits.', ar: 'نتائج فحص ورم تقرر إن ناسب دواء مستهدف.' },
    optionRationales: [
      { en: 'Size alone does not predict targeted drug response.', ar: 'حجم وحده لا يتنبأ باستجابة دواء مستهدف محدد.' },
      { en: 'Correct — targeted therapy needs its matching molecular marker.', ar: 'صحيح — علاج مستهدف يحتاج علامته الجزيئية المطابقة له.' },
      { en: 'Young age does not substitute for marker testing.', ar: 'عمر شاب لا يحل محل فحص علامات جزيئية.' },
      { en: 'Radiotherapy combination is not what makes targeting work.', ar: 'جمع إشعاع ليس ما يجعل استهدافاً يعمل بفعالية.' },
    ],
  },
  'q-L15-021-02': {
    vignette: { en: 'A patient asks how immunotherapy differs from chemotherapy drugs.', ar: 'يسأل مريض كيف يختلف علاج مناعي عن كيميائي.' },
    optionRationales: [
      { en: 'Direct poisoning describes cytotoxic chemotherapy, not checkpoint immunotherapy.', ar: 'تسميم مباشر يصف علاجاً كيميائياً ساماً، لا مناعياً نقطياً.' },
      { en: 'Correct — releasing immune brakes lets T cells attack tumour.', ar: 'صحيح — تحرير مكابح مناعة يترك خلايا تائية تهاجم ورماً.' },
      { en: 'Killing all dividing cells is broad cytotoxic action.', ar: 'قتل كل خلايا منقسمة عمل سام واسع النطاق.' },
      { en: 'Reducing blood supply describes anti-angiogenic therapy instead mainly.', ar: 'تقليل إمداد دم يصف علاجاً مضاد أوعية أساساً.' },
    ],
  },
  'q-L15-021-03': {
    vignette: { en: 'Persistent diarrhoea develops during checkpoint inhibitor treatment course.', ar: 'إسهال مستمر يتطور أثناء كورس مثبط نقطة تفتيش.' },
    optionRationales: [
      { en: 'Hair loss is a cytotoxic chemotherapy effect mainly.', ar: 'تساقط شعر أثر علاج كيميائي سام أساساً.' },
      { en: 'Correct — immune colitis is a recognised immune-related event.', ar: 'صحيح — التهاب قولون مناعي حدث مرتبط مناعة معروف.' },
      { en: 'Neutropenia follows marrow-suppressing chemotherapy, not checkpoint blockade typically.', ar: 'نقص عدلات يتبع علاجاً كابت نخاع، لا حجب نقطة عادة.' },
      { en: 'Mucositis is mainly cytotoxic or radiation mucosal injury.', ar: 'التهاب فم أساساً إصابة مخاطية سامة أو إشعاعية.' },
    ],
  },
  'q-L15-021-04': {
    vignette: { en: 'Symptoms start long after the last immunotherapy dose given.', ar: 'أعراض تبدأ بعد وقت طويل من جرعة مناعية أخيرة.' },
    optionRationales: [
      { en: 'Infusion reactions are early; immune events come later.', ar: 'تفاعلات تسريب مبكرة؛ وأحداث مناعية تأتي لاحقاً عادة.' },
      { en: 'Correct — immune activation persists weeks to months after stopping.', ar: 'صحيح — تنشيط مناعي يستمر أسابيع لأشهر بعد إيقاف.' },
      { en: 'First-hour timing describes infusion reactions, not immune events.', ar: 'توقيت ساعة أولى يصف تفاعلات تسريب لا أحداثاً مناعية.' },
      { en: 'Intravenous checkpoint drugs also cause delayed immune events.', ar: 'أدوية نقطة وريدية أيضاً تسبب أحداثاً مناعية مؤجلة.' },
    ],
  },
  'q-L15-021-05': {
    vignette: { en: 'A patient on immunotherapy phones with new worrying symptoms.', ar: 'يتصل مريض بعلاج مناعي بأعراض جديدة مقلقة.' },
    optionRationales: [
      { en: 'Mild fatigue is common and monitored routinely instead.', ar: 'إرهاق خفيف شائع ويُراقب روتينياً بدلاً من طوارئ.' },
      { en: 'Correct — breathlessness or persistent diarrhoea may signal organ inflammation.', ar: 'صحيح — ضيق نفس أو إسهال مستمر قد يدلان التهاب عضو.' },
      { en: 'Dry skin is managed with emollients and routine review.', ar: 'جلد جاف يُدار بمرطبات ومراجعة روتينية منتظمة عادة.' },
      { en: 'Hair thinning is not an immunotherapy emergency sign.', ar: 'ترقق شعر ليس علامة طارئ علاج مناعي.' },
    ],
  },
  'q-L15-021-06': {
    vignette: { en: 'Immune colitis is confirmed and treatment is planned urgently.', ar: 'يُؤكد التهاب قولون مناعي ويُخطط علاج عاجلاً.' },
    optionRationales: [
      { en: 'Antibiotics treat infection, not autoimmune organ inflammation primarily.', ar: 'مضادات تعالج عدوى، لا التهاب عضو مناعياً ذاتياً أساساً.' },
      { en: 'Correct — corticosteroids suppress the overactive immune response causing damage.', ar: 'صحيح — كورتيكوستيرويدات تكبت استجابة مناعية مفرطة مسببة ضرراً.' },
      { en: 'More immunotherapy would intensify the immune attack further.', ar: 'علاج مناعي أكثر سيكثف هجوماً مناعياً أكثر خطورة.' },
      { en: 'Radiotherapy has no role treating immune-related colitis inflammation.', ar: 'علاج إشعاعي لا دور له بعلاج التهاب قولون مناعي.' },
    ],
  },
  'q-L15-021-07': {
    vignette: { en: 'The first monoclonal antibody infusion is watched very closely.', ar: 'يُراقب تسريب جسم مضاد وحيد نسيلة أول عن قرب.' },
    optionRationales: [
      { en: 'Days later suggests delayed immune events, not infusion reaction.', ar: 'بعد أيام يوحي أحداثاً مناعية مؤجلة، لا تفاعل تسريب.' },
      { en: 'Correct — infusion reactions cluster during early first exposure.', ar: 'صحيح — تفاعلات تسريب تتجمع أثناء تعرض أول مبكر.' },
      { en: 'After discharge is too late for typical infusion reaction.', ar: 'بعد خروج متأخر جداً لتفاعل تسريب نموذجي.' },
      { en: 'Later doses are usually better tolerated than first.', ar: 'جرعات لاحقة تُتحمل أفضل من أولى عادة.' },
    ],
  },
  'q-L15-021-08': {
    vignette: { en: 'Chills and back pain start midway through an infusion.', ar: 'قشعريرة وألم ظهر يبدآن منتصف تسريب وريدي حالي.' },
    optionRationales: [
      { en: 'Speeding up intensifies reaction and risks anaphylaxis progression.', ar: 'تسريع يكثف تفاعلاً ويخاطر بتقدم حساسية مفرطة خطرة.' },
      { en: 'Correct — stop or slow infusion and treat per protocol.', ar: 'صحيح — أوقف أو أبطئ تسريباً وعالج حسب بروتوكول.' },
      { en: 'Ignoring reaction risks airway and circulation collapse quickly.', ar: 'تجاهل تفاعل يخاطر بانهيار مجرى ودوران سريعاً.' },
      { en: 'Next drug compounds reaction before assessment and stabilisation.', ar: 'دواء تالٍ يفاقم تفاعلاً قبل تقييم وتثبيت حالة.' },
    ],
  },
  'q-L15-021-09': {
    vignette: { en: 'Breakfast habits are reviewed with oral targeted therapy tablets.', ar: 'عادات فطور تُراجع مع أقراص علاج مستهدف فموية.' },
    optionRationales: [
      { en: 'Correct — grapefruit inhibits metabolism and raises drug levels.', ar: 'صحيح — جريب فروت يثبط أيض الدواء ويرفع مستوياته بالدم.' },
      { en: 'Water is the usual recommended fluid for tablets.', ar: 'ماء سائل موصى به عادة مع أقراص دوائية.' },
      { en: 'Boiled rice has no meaningful targeted therapy interaction.', ar: 'أرز مسلوق لا تفاعل مهم له بعلاج مستهدف.' },
      { en: 'Walking supports health and does not alter metabolism.', ar: 'مشي يدعم صحة ولا يغير أيض دواء.' },
    ],
  },
  'q-L15-021-10': {
    vignette: { en: 'An acne-like rash spreads across face and upper trunk.', ar: 'طفح شبيه حب شباب ينتشر بوجه وجذع علوي.' },
    optionRationales: [
      { en: 'Stopping immediately is reserved for severe toxicity grades.', ar: 'إيقاف فوري محفوظ لدرجات سمية شديدة فقط عادة.' },
      { en: 'Correct — emollients, sun protection and early prescribed treatment help.', ar: 'صحيح — مرطبات وحماية شمس وعلاج موصوف مبكر تساعد.' },
      { en: 'Scrubbing breaks inflamed skin and invites secondary infection.', ar: 'فرك يكسر جلداً ملتهباً ويدعو عدوى ثانوية مؤلمة.' },
      { en: 'Alcohol burns rash and worsens dryness and cracking.', ar: 'كحول يحرق طفحاً ويفاقم جفافاً وتشققاً جلدياً مؤلماً.' },
    ],
  },
  'q-L15-021-11': {
    vignette: { en: 'Tablets at home feel easier than hospital infusion treatment.', ar: 'أقراص بالبيت تبدو أسهل من علاج تسريب مستشفى.' },
    optionRationales: [
      { en: 'Oral targeted drugs cause rash, diarrhoea and organ toxicity.', ar: 'أدوية مستهدفة فموية تسبب طفحاً وإسهالاً وسمية عضو.' },
      { en: 'Correct — oral route does not mean harmless; monitoring continues.', ar: 'صحيح — طريق فموي لا يعني آمناً؛ ومراقبة تستمر.' },
      { en: 'Supplements can interact and alter drug blood levels.', ar: 'مكملات قد تتفاعل وتغير مستويات دواء بالدم.' },
      { en: 'Follow-up detects toxicity and response despite home dosing.', ar: 'متابعة تكشف سمية واستجابة رغم جرعات بيت يومية.' },
    ],
  },
  'q-L15-021-12': {
    vignette: { en: 'New cough with falling saturation develops during immunotherapy treatment.', ar: 'سعال جديد مع تشبع منخفض يتطور أثناء علاج مناعي.' },
    optionRationales: [
      { en: 'Correct — immune pneumonitis can progress to respiratory failure.', ar: 'صحيح — التهاب رئة مناعي قد يتقدم لفشل تنفسي.' },
      { en: 'Mild dry eyes are uncomfortable, not an emergency.', ar: 'عيون جافة خفيفة مزعجة، لا حالة طارئة خطرة.' },
      { en: 'Hair thinning does not threaten breathing or organs.', ar: 'ترقق شعر لا يهدد تنفساً أو أعضاء حيوية.' },
      { en: 'Dry mouth is managed supportively, not an emergency.', ar: 'فم جاف يُدار داعماً، لا حالة طارئة خطرة.' },
    ],
  },
};
