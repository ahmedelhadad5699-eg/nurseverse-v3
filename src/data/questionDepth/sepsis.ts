/**
 * Phase 21 question depth — quiz-NV-L09-042 (Sepsis).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the local sepsis bundle and the
 * prescriber. Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const SEPSIS_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  'q-L09-042-01': {
    vignette: {
      en: 'A patient with a urinary infection is newly confused, breathing fast and passing very little urine.',
      ar: 'مريض بعدوى بولية أصبح مشوشاً حديثاً ويتنفس بسرعة ويخرج بولاً قليلاً جداً.',
    },
    optionRationales: [
      { en: 'A simple infection without organ dysfunction is infection, not sepsis — the organ injury is what makes it life-threatening.', ar: 'عدوى بسيطة بلا خلل أعضاء هي عدوى لا إنتان — إصابة الأعضاء هي ما يجعله مهدداً للحياة.' },
      { en: 'Fever alone can occur with any infection or inflammation; it does not define sepsis, and sepsis can occur without fever.', ar: 'الحمى وحدها تحدث مع أي عدوى أو التهاب؛ لا تعرّف الإنتان، وقد يحدث الإنتان دون حمى.' },
      { en: 'Correct — sepsis is life-threatening organ dysfunction caused by a dysregulated response to infection; confusion, fast breathing and oliguria here are the organ dysfunction.', ar: 'صحيح — الإنتان خلل أعضاء مهدد للحياة بسبب استجابة غير منظمة للعدوى؛ والتشوش وسرعة التنفس وقلة البول هنا هي خلل الأعضاء.' },
      { en: 'Low blood pressure is a late, severe feature (shock); sepsis is already present before pressure falls.', ar: 'انخفاض الضغط علامة متأخرة شديدة (صدمة)؛ والإنتان موجود قبل أن ينخفض الضغط.' },
    ],
  },
  'q-L09-042-02': {
    vignette: {
      en: 'The sepsis pathway is activated and the prescriber orders blood cultures and antibiotics.',
      ar: 'فُعّل مسار الإنتان والواصف يطلب مزارع دم ومضادات حيوية.',
    },
    optionRationales: [
      { en: 'After antibiotics the blood may be sterilised and the organism never identified, so source and targeted therapy are lost.', ar: 'بعد المضادات قد يتعقم الدم ولا يُعرف الميكروب أبداً، فيضيع المصدر والعلاج الموجه.' },
      { en: 'Waiting until tomorrow delays both diagnosis and treatment while organ dysfunction progresses.', ar: 'الانتظار للغد يؤخر التشخيص والعلاج معاً بينما يتقدم خلل الأعضاء.' },
      { en: 'Cultures guide de-escalation to targeted antibiotics and source control — skipping them harms stewardship and the patient.', ar: 'المزارع توجه التحول لمضاد موجه والسيطرة على المصدر — تخطيها يضر المريض وترشيد المضادات.' },
      { en: 'Correct — draw cultures first, then give antibiotics immediately after; taking cultures must not delay the antibiotic.', ar: 'صحيح — اسحب المزارع أولاً ثم أعطِ المضاد فوراً بعدها؛ وأخذ المزارع يجب ألا يؤخر المضاد.' },
    ],
  },
  'q-L09-042-03': {
    vignette: {
      en: 'Sepsis is recognised at triage; the antibiotic is prescribed and the pharmacy is preparing it.',
      ar: 'عُرف الإنتان في الفرز؛ والمضاد موصوف والصيدلية تحضّره.',
    },
    optionRationales: [
      { en: 'Correct — the bundle target is antibiotics within the first hour of recognition; every hour of delay worsens survival.', ar: 'صحيح — هدف الحزمة المضاد خلال الساعة الأولى من التعرف؛ وكل ساعة تأخير تسوء النجاة.' },
      { en: 'Half a day of untreated sepsis allows progression to shock and multi-organ failure.', ar: 'نصف يوم من إنتان بلا علاج يسمح بالتقدم للصدمة وفشل أعضاء متعدد.' },
      { en: 'A full day is far outside any sepsis bundle — this is a time-critical emergency, not a routine prescription.', ar: 'يوم كامل خارج أي حزمة إنتان بكثير — هذا طارئ حساس للوقت لا وصفة روتينية.' },
      { en: 'A week would be abandonment of a life-threatening condition, not treatment.', ar: 'أسبوع سيكون تركاً لحالة مهددة للحياة لا علاجاً.' },
    ],
  },
  'q-L09-042-04': {
    vignette: {
      en: 'A septic patient is hypotensive with mottled skin; IV access is in and fluids are prescribed per the bundle.',
      ar: 'مريض إنتان منخفض الضغط بجلد مرقش؛ والوصول الوريدي جاهز والسوائل موصوفة حسب الحزمة.',
    },
    optionRationales: [
      { en: 'A token volume cannot refill a vasodilated, leaking circulation — it only creates a false sense of treatment.', ar: 'حجم رمزي لا يملأ دورة متوسعة الأوعية ومتسربة — يخلق فقط إحساساً زائفاً بالعلاج.' },
      { en: 'Correct — the bundle starts with a weight-based crystalloid volume to restore circulating volume, then reassesses response and overload signs.', ar: 'صحيح — تبدأ الحزمة بحجم بلوري محسوب بالوزن لاستعادة حجم الدورة، ثم يعاد تقييم الاستجابة وعلامات الحمل الزائد.' },
      { en: 'A huge fixed volume given blindly risks fluid overload, especially with cardiac or renal disease — volume is weight-based and reassessed.', ar: 'حجم ثابت ضخم يعطى عشوائياً يهدد بحمل سوائل زائد خاصة مع مرض قلب أو كلى — الحجم بالوزن ويعاد تقييمه.' },
      { en: 'Withholding fluids in hypoperfusion deepens organ injury; fluids are a core bundle element alongside antibiotics.', ar: 'حجب السوائل في نقص التروية يعمق إصابة الأعضاء؛ والسوائل عنصر أساسي في الحزمة بجانب المضادات.' },
    ],
  },
  'q-L09-042-05': {
    vignette: {
      en: 'After bundle fluids the blood pressure is still low and the patient remains confused and oliguric.',
      ar: 'بعد سوائل الحزمة ما زال الضغط منخفضاً والمريض مشوشاً وقليل البول.',
    },
    optionRationales: [
      { en: 'Oral fluids cannot resuscitate shock and are unsafe in a confused patient who may aspirate.', ar: 'سوائل الفم لا تنعش الصدمة وغير آمنة في مشوش قد يستنشق.' },
      { en: 'Sedation lowers blood pressure further and masks the mental-status sign you are monitoring.', ar: 'التخدير يخفض الضغط أكثر ويخفي علامة الوعي التي تراقبها.' },
      { en: 'Correct — persistent hypotension after fluids is septic shock: vasopressors restore vascular tone while critical care is involved.', ar: 'صحيح — انخفاض الضغط المستمر بعد السوائل صدمة إنتانية: قابضات الأوعية تعيد توتر الأوعية مع إشراك العناية الحرجة.' },
      { en: 'Diuretics remove volume from an already underfilled circulation and worsen perfusion.', ar: 'المدرات تسحب حجماً من دورة ناقصة الامتلاء أصلاً وتسوء التروية.' },
    ],
  },
  'q-L09-042-06': {
    vignette: {
      en: 'You reassess a septic patient one hour into the bundle and check the peripheries and urine bag.',
      ar: 'تعيد تقييم مريض إنتان بعد ساعة من الحزمة وتفحص الأطراف وكيس البول.',
    },
    optionRationales: [
      { en: 'Warm dry skin can appear early from vasodilation, but alone it does not show failing microcirculation.', ar: 'جلد دافئ جاف قد يظهر مبكراً من توسع الأوعية، لكنه وحده لا يظهر فشل الدورة الدقيقة.' },
      { en: 'Appetite is not a perfusion measure and is usually absent in acute sepsis anyway.', ar: 'الشهية ليست مقياس تروية وغالباً غائبة في الإنتان الحاد أصلاً.' },
      { en: 'Normal urine output is reassuring — it argues against poor perfusion, not for it.', ar: 'بول طبيعي مطمئن — ينفي نقص التروية لا يثبته.' },
      { en: 'Correct — mottled cool skin with low urine output shows blood is being shunted away from skin and kidneys: the microcirculation is failing.', ar: 'صحيح — جلد مرقش بارد مع بول قليل يظهر تحويل الدم عن الجلد والكلى: الدورة الدقيقة تفشل.' },
    ],
  },
  'q-L09-042-07': {
    vignette: {
      en: 'The blood gas result returns for a patient with suspected sepsis and the lactate is flagged.',
      ar: 'عادت نتيجة غازات الدم لمريض يشتبه بإنتانه واللاكتات معلّمة.',
    },
    optionRationales: [
      { en: 'Correct — above this value lactate signals cellular hypoperfusion and higher risk of death, so it triggers bundle escalation and repeat measurement.', ar: 'صحيح — فوق هذه القيمة تشير اللاكتات لنقص تروية خلوي وخطر وفاة أعلى، فتطلق تصعيد الحزمة وإعادة القياس.' },
      { en: 'This is well within the normal range and would not flag high risk.', ar: 'هذا داخل النطاق الطبيعي بكثير ولن يعلم خطراً عالياً.' },
      { en: 'Still a normal value; risk rises once lactate climbs above the bundle threshold.', ar: 'ما زالت قيمة طبيعية؛ يرتفع الخطر حين تتجاوز اللاكتات عتبة الحزمة.' },
      { en: 'A very low value carries no perfusion warning at all.', ar: 'قيمة منخفضة جداً لا تحمل أي إنذار تروية.' },
    ],
  },
  'q-L09-042-08': {
    vignette: {
      en: 'A long-stay patient with a central line develops rigors during a line flush.',
      ar: 'مريض إقامة طويلة بقسطرة مركزية أصابته رعشة أثناء غسل الخط.',
    },
    optionRationales: [
      { en: 'Sunburn is skin injury, not a bloodstream infection source in hospital patients.', ar: 'حرق الشمس إصابة جلد لا مصدر عدوى مجرى دم في مرضى المستشفى.' },
      { en: 'Correct — central catheters bypass skin defences and give organisms a direct route to the bloodstream, a frequent hospital sepsis source.', ar: 'صحيح — القسطرات المركزية تتجاوز دفاعات الجلد وتمنح الميكروبات طريقاً مباشراً لمجرى الدم، مصدر إنتان مستشفى متكرر.' },
      { en: 'Gout is crystal inflammation in a joint; it can mimic infection but is not a sepsis source.', ar: 'النقرس التهاب بلوري في مفصل؛ قد يشبه العدوى لكنه ليس مصدر إنتان.' },
      { en: 'Asthma is airway inflammation, not an infection source for sepsis.', ar: 'الربو التهاب مجرى هواء لا مصدر عدوى للإنتان.' },
    ],
  },
  'q-L09-042-09': {
    vignette: {
      en: 'On the ward round you review every line your patients still have in place.',
      ar: 'في جولة العنبر تراجع كل خط ما زال في مرضاك.',
    },
    optionRationales: [
      { en: 'Routine daily replacement adds insertion risk and cost without reducing infection — lines are changed for cause, not calendar.', ar: 'الاستبدال اليومي الروتيني يضيف خطر إدخال وتكلفة دون تقليل العدوى — الخطوط تغير لسبب لا لتقويم.' },
      { en: 'Ignoring the site misses the earliest signs of line infection: redness, pain, discharge.', ar: 'تجاهل الموضع يفوّت أبكر علامات عدوى الخط: احمرار وألم وإفراز.' },
      { en: 'Correct — aseptic handling every time, daily necessity review and prompt removal of lines no longer needed are what actually prevent line sepsis.', ar: 'صحيح — التعامل المعقم كل مرة ومراجعة الضرورة يومياً وإزالة الخطوط غير اللازمة فوراً هي ما يمنع إنتان الخط فعلاً.' },
      { en: 'Open lines invite contamination straight into the bloodstream.', ar: 'خطوط مفتوحة تدعو التلوث مباشرة لمجرى الدم.' },
    ],
  },
  'q-L09-042-10': {
    vignette: {
      en: 'Observations show low blood pressure, fast breathing, new confusion and a raised lactate.',
      ar: 'العلامات تظهر ضغطاً منخفضاً وتنفساً سريعاً وتشوشاً جديداً ولاكتات مرتفعة.',
    },
    optionRationales: [
      { en: 'Oral fluids are too slow and unsafe in a confused, shocked patient.', ar: 'سوائل الفم بطيئة جداً وغير آمنة في مريض مشوش مصدوم.' },
      { en: 'Observing without acting lets shock deepen; this picture demands immediate bundle treatment and escalation.', ar: 'المراقبة دون فعل تترك الصدمة تتعمق؛ هذه الصورة تتطلب علاج حزمة وتصعيداً فوريين.' },
      { en: 'A sedative drops blood pressure and hides deterioration in consciousness.', ar: 'مهدئ يخفض الضغط ويخفي تدهور الوعي.' },
      { en: 'Correct — hypotension, tachypnoea, confusion and raised lactate together are septic shock until proven otherwise: activate the pathway and start the bundle now.', ar: 'صحيح — انخفاض ضغط وسرعة تنفس وتشوش ولاكتات مرتفعة معاً صدمة إنتانية حتى يثبت العكس: فعّل المسار وابدأ الحزمة الآن.' },
    ],
  },
  'q-L09-042-11': {
    vignette: {
      en: 'Bundle fluids are complete but the blood pressure has not recovered and urine output is still minimal.',
      ar: 'اكتملت سوائل الحزمة لكن الضغط لم يتعافَ والبول ما زال ضئيلاً.',
    },
    optionRationales: [
      { en: 'Correct — fluid-refractory hypotension needs vasopressors to restore vascular tone and critical-care referral for monitoring and source control.', ar: 'صحيح — انخفاض ضغط مقاوم للسوائل يحتاج قابضات أوعية لاستعادة توتر الأوعية وإحالة عناية حرجة للمراقبة والسيطرة على المصدر.' },
      { en: 'More oral fluid cannot fix vasodilatory shock and risks aspiration.', ar: 'سوائل فم إضافية لا تصلح صدمة توسع الأوعية وتهدد بالاستنشاق.' },
      { en: 'Discharging a patient in septic shock would be life-threatening neglect.', ar: 'خروج مريض في صدمة إنتانية إهمال مهدد للحياة.' },
      { en: 'Diuretics worsen the underfilled, vasodilated circulation.', ar: 'المدرات تسوء الدورة ناقصة الامتلاء متوسعة الأوعية.' },
    ],
  },
  'q-L09-042-12': {
    vignette: {
      en: 'Four patients are waiting; one is mid-chemotherapy and has just spiked a fever.',
      ar: 'أربعة مرضى ينتظرون؛ أحدهم في منتصف علاج كيميائي وارتفعت حرارته للتو.',
    },
    optionRationales: [
      { en: 'A healthy adult with a cold has intact defences and a self-limiting viral illness.', ar: 'بالغ سليم بنزلة برد دفاعاته سليمة ومرضه الفيروسي محدود ذاتياً.' },
      { en: 'Correct — neutropenia removes the main defence against bacteria, so a new fever is an emergency needing immediate assessment and bundle antibiotics.', ar: 'صحيح — نقص العدلات يزيل الدفاع الرئيسي ضد البكتيريا، فحمى جديدة طارئ يحتاج تقييماً ومضادات حزمة فوراً.' },
      { en: 'A sprain is musculoskeletal injury without infection or immune compromise.', ar: 'التواء إصابة عضلية هيكلية بلا عدوى أو ضعف مناعة.' },
      { en: 'A rash alone, without systemic features or immune compromise, is far lower risk.', ar: 'طفح وحده بلا ملامح جهازية أو ضعف مناعة خطر أقل بكثير.' },
    ],
  },
};
