/**
 * Phase 24 question depth — quiz-NV-L08-005 (Heart Failure: Nursing Management and Patient Education).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts belong to the local protocol and the prescriber. Draft study
 * material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const HEART_FAILURE_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  'q-L08-005-01': {
    vignette: {
      en: "A breathless patient with heart failure has ankle oedema, crackles and raised neck veins from fluid overload.",
      ar: "مريض فشل قلب ضيق النفس لديه وذمة كاحل وخراخر وأوردة رقبة منتفخة من زيادة السوائل.",
    },
    optionRationales: [
      { en: "Antibiotics treat bacterial infection; they do not remove the excess fluid causing congestion.", ar: "المضادات الحيوية تعالج عدوى بكتيرية؛ لا تزيل السوائل الزائدة المسببة للاحتقان." },
      { en: "Correct — loop diuretics increase urine output, removing excess fluid and relieving pulmonary and peripheral congestion.", ar: "صحيح — المدرات العروية تزيد إخراج البول فتزيل السوائل الزائدة وتخفف الاحتقان الرئوي والطرفي." },
      { en: "Anticonvulsants control seizures and have no role in relieving heart failure congestion.", ar: "مضادات التشنج تتحكم في النوبات ولا دور لها في تخفيف احتقان فشل القلب." },
      { en: "Antihistamines ease allergy symptoms; they do not shift fluid or unload the failing heart.", ar: "مضادات الهيستامين تخفف أعراض الحساسية؛ لا تحرك السوائل ولا تخفف عبء القلب الفاشل." },
    ],
  },
  'q-L08-005-02': {
    vignette: {
      en: "Weeks after starting an ACE inhibitor, a heart failure patient reports a dry cough that keeps them awake.",
      ar: "بعد أسابيع من بدء مثبط الإنزيم المحول يبلغ مريض فشل قلب عن سعال جاف يبقيه مستيقظاً.",
    },
    optionRationales: [
      { en: "A new persistent cough is not a sign of cure and should be reported, not celebrated.", ar: "سعال مستمر جديد ليس علامة شفاء ويجب إبلاغه لا الاحتفال به." },
      { en: "The timing after starting the drug makes a link likely, so calling it unrelated would miss a drug effect.", ar: "التوقيت بعد بدء الدواء يجعل الارتباط مرجحاً، فوصفه بغير المرتبط يفوّت أثراً دوائياً." },
      { en: "Correct — ACE inhibitors commonly cause a dry persistent cough through bradykinin accumulation in the airways.", ar: "صحيح — مثبطات الإنزيم المحول تسبب عادة سعالاً جافاً مستمراً عبر تراكم البراديكينين في مجرى الهواء." },
      { en: "Pneumonia causes fever and productive cough with systemic upset; this dry cough alone is not always pneumonia.", ar: "الالتهاب الرئوي يسبب حمى وسعالاً منتجاً مع اضطراب عام؛ هذا السعال الجاف وحده ليس دائماً التهاباً رئوياً." },
    ],
  },
  'q-L08-005-03': {
    vignette: {
      en: "A heart failure patient is taught to weigh themselves every morning and record the result in a diary.",
      ar: "يُعلّم مريض فشل قلب أن يزن نفسه كل صباح ويسجل النتيجة في مذكرة.",
    },
    optionRationales: [
      { en: "Rapid day-to-day change is water, not fat; fat mass changes far more slowly than this.", ar: "التغير السريع يوماً بيوم ماء لا دهون؛ كتلة الدهون تتغير أبطأ بكثير من هذا." },
      { en: "Muscle gain is gradual with training and nutrition, not a sudden overnight weight rise.", ar: "اكتساب العضلات تدريجي مع التدريب والتغذية لا ارتفاع وزن مفاجئ بين ليلة وضحاها." },
      { en: "Adult height does not change with heart failure status and is not what daily weighing tracks.", ar: "طول البالغ لا يتغير مع حالة فشل القلب وليس ما تتابعه الأوزان اليومية." },
      { en: "Correct — daily weights detect early fluid retention before oedema or breathlessness becomes obvious.", ar: "صحيح — الأوزان اليومية تكشف احتباس السوائل المبكر قبل أن تصبح الوذمة أو ضيق النفس واضحين." },
    ],
  },
  'q-L08-005-04': {
    vignette: {
      en: "The nurse is about to give digoxin to a patient whose heart rate may have slowed overnight.",
      ar: "الممرضة على وشك إعطاء الديجوكسين لمريض قد يكون نبض قلبه تباطأ أثناء الليل.",
    },
    optionRationales: [
      { en: "Correct — check the apical pulse for a full minute first; a slow rate means hold the dose and report.", ar: "صحيح — افحص النبض القمي دقيقة كاملة أولاً؛ النبض البطيء يعني إيقاف الجرعة والإبلاغ." },
      { en: "Temperature does not reveal digoxin-related bradycardia and cannot clear the dose as safe.", ar: "الحرارة لا تكشف بطء نبض مرتبطاً بالديجوكسين ولا تستطيع اعتماد الجرعة آمنة." },
      { en: "Blood glucose is not the safety check that decides whether digoxin can be given.", ar: "سكر الدم ليس فحص الأمان الذي يقرر إن كان الديجوكسين يمكن إعطاؤه." },
      { en: "Peak flow measures airway obstruction in asthma, not the cardiac effect of digoxin.", ar: "ذروة التدفق تقيس انسداد مجرى الهواء في الربو لا الأثر القلبي للديجوكسين." },
    ],
  },
  'q-L08-005-05': {
    vignette: {
      en: "Blood results return for a patient on digoxin and a loop diuretic, and the nurse reviews electrolytes.",
      ar: "تعود نتائج الدم لمريض على الديجوكسين ومدر عروي وتراجع الممرضة الشوارد.",
    },
    optionRationales: [
      { en: "High sodium does not sensitise the myocardium to digoxin in the way potassium loss does.", ar: "الصوديوم المرتفع لا يحسّس عضلة القلب للديجوكسين كما يفعل فقدان البوتاسيوم." },
      { en: "Correct — low potassium sensitises the myocardium to digoxin, so toxicity can occur even at usual levels.", ar: "صحيح — البوتاسيوم المنخفض يحسّس عضلة القلب للديجوكسين فقد تحدث السمية حتى بمستويات معتادة." },
      { en: "Phosphate disturbance is not the classic electrolyte trigger for digoxin toxicity here.", ar: "اضطراب الفوسفات ليس محرض الشوارد الكلاسيكي لسمية الديجوكسين هنا." },
      { en: "It is low, not high, magnesium that adds to risk, and potassium is the key disturbance asked for.", ar: "المغنيسيوم المنخفض لا المرتفع يضيف للخطر والبوتاسيوم هو الاضطراب الأساسي المطلوب." },
    ],
  },
  'q-L08-005-06': {
    vignette: {
      en: "A patient taking digoxin reports nausea, poor appetite and seeing yellow-green halos around lights.",
      ar: "مريض يأخذ الديجوكسين يبلغ عن غثيان وضعف شهية ورؤية هالات صفراء خضراء حول الأضواء.",
    },
    optionRationales: [
      { en: "Dry mouth is non-specific and is not the recognised early picture of digoxin toxicity.", ar: "جفاف الفم غير نوعي وليس الصورة المبكرة المعروفة لسمية الديجوكسين." },
      { en: "Hair loss is not a feature of digoxin toxicity and points the nurse away from the real risk.", ar: "تساقط الشعر ليس سمة لسمية الديجوكسين ويبعد الممرضة عن الخطر الحقيقي." },
      { en: "Correct — nausea with yellow-green visual halos is a classic early sign of digoxin toxicity needing urgent review.", ar: "صحيح — الغثيان مع هالات بصرية صفراء خضراء علامة مبكرة كلاسيكية لسمية الديجوكسين تحتاج مراجعة عاجلة." },
      { en: "Ringing in the ears alone is not the typical presentation of digoxin toxicity.", ar: "طنين الأذن وحده ليس العرض النموذجي لسمية الديجوكسين." },
    ],
  },
  'q-L08-005-07': {
    vignette: {
      en: "After several days of furosemide, a patient feels dizzy and light-headed each time they stand up.",
      ar: "بعد أيام عدة من الفوروسيميد يشعر مريض بدوخة وخفة رأس كلما وقف.",
    },
    optionRationales: [
      { en: "Low glucose can cause dizziness, but the standing pattern after diuresis points first to volume loss.", ar: "انخفاض السكر قد يسبب دوخة لكن نمط الوقوف بعد الإدرار يشير أولاً لفقدان الحجم." },
      { en: "Anxiety does not explain reproducible dizziness on standing after fluid removal.", ar: "القلق لا يفسر دوخة متكررة عند الوقوف بعد إزالة السوائل." },
      { en: "Infection usually brings fever and systemic signs, not isolated postural dizziness after diuretics.", ar: "العدوى تجلب عادة حمى وعلامات عامة لا دوخة وضعية معزولة بعد المدرات." },
      { en: "Correct — diuresis lowers blood volume, so pressure falls on standing and causes postural dizziness.", ar: "صحيح — الإدرار يخفض حجم الدم فيهبط الضغط عند الوقوف ويسبب دوخة وضعية." },
    ],
  },
  'q-L08-005-08': {
    vignette: {
      en: "Before discharge the nurse asks a heart failure patient to explain their daily self-care plan back.",
      ar: "قبل الخروج تطلب الممرضة من مريض فشل قلب شرح خطة رعايته الذاتية اليومية.",
    },
    optionRationales: [
      { en: "Correct — weighing each morning and reporting quick gains catches fluid retention early for treatment adjustment.", ar: "صحيح — الوزن كل صباح وإبلاغ الزيادات السريعة يكشف احتباس السوائل مبكراً لتعديل العلاج." },
      { en: "Added salt increases fluid retention and directly worsens heart failure congestion.", ar: "الملح المضاف يزيد احتباس السوائل ويسوء احتقان فشل القلب مباشرة." },
      { en: "Stopping medicines when swelling settles invites relapse; therapy continues even when symptoms ease.", ar: "إيقاف الأدوية عند زوال التورم يدعو للانتكاس؛ العلاج يستمر حتى عند خفة الأعراض." },
      { en: "Avoiding all activity causes deconditioning; graded activity as tolerated is part of self-care.", ar: "تجنب كل نشاط يسبب فقدان اللياقة؛ النشاط المتدرج حسب التحمل جزء من الرعاية الذاتية." },
    ],
  },
  'q-L08-005-09': {
    vignette: {
      en: "A heart failure prescription chart is reviewed to see which medicine needs potassium monitoring.",
      ar: "تُراجع قائمة وصفات فشل قلب لمعرفة أي دواء يحتاج مراقبة البوتاسيوم.",
    },
    optionRationales: [
      { en: "Paracetamol does not retain potassium and needs no potassium monitoring for this reason.", ar: "الباراسيتامول لا يحتفظ بالبوتاسيوم ولا يحتاج مراقبته لهذا السبب." },
      { en: "Correct — spironolactone spares potassium, so levels can rise dangerously and must be monitored.", ar: "صحيح — السبيرونولاكتون يحتفظ بالبوتاسيوم فقد ترتفع مستوياته بخطر ويجب مراقبتها." },
      { en: "Omeprazole reduces stomach acid and is not the potassium-retaining drug in this list.", ar: "الأوميبرازول يقلل حمض المعدة وليس الدواء المحتفظ بالبوتاسيوم في هذه القائمة." },
      { en: "Amoxicillin treats bacterial infection and does not drive potassium retention here.", ar: "الأموكسيسيلين يعالج عدوى بكتيرية ولا يدفع احتباس البوتاسيوم هنا." },
    ],
  },
  'q-L08-005-10': {
    vignette: {
      en: "A patient in acute pulmonary oedema receives intravenous furosemide and is reassessed an hour later.",
      ar: "مريض في وذمة رئوية حادة يتلقى فوروسيميداً وريدياً ويعاد تقييمه بعد ساعة.",
    },
    optionRationales: [
      { en: "Weight gain means more fluid retained, the opposite of successful decongestion.", ar: "زيادة الوزن تعني سوائل أكثر محتبسة عكس إزالة احتقان ناجحة." },
      { en: "Falling urine output shows the diuretic is not working or perfusion is worsening.", ar: "هبوط إخراج البول يظهر أن المدر لا يعمل أو التروية تسوء." },
      { en: "Correct — rising urine output with easier breathing shows fluid is leaving and pulmonary congestion is easing.", ar: "صحيح — إخراج بول صاعد مع تنفس أسهل يظهر سوائل تغادر واحتقاناً رئوياً يخف." },
      { en: "Louder crackles mean more fluid in the lungs, signalling deterioration not effectiveness.", ar: "خراخر أعلى تعني سوائل أكثر في الرئتين تشير لتدهور لا فعالية." },
    ],
  },
  'q-L08-005-11': {
    vignette: {
      en: "Four heart failure patients are reviewed on the ward round and one needs urgent medical review.",
      ar: "أربعة مرضى فشل قلب يراجعون في جولة الجناح وأحدهم يحتاج مراجعة طبية عاجلة.",
    },
    optionRationales: [
      { en: "Stable weight suggests fluid balance is controlled and does not demand urgent review.", ar: "وزن مستقر يشير لتوازن سوائل متحكم فيه ولا يتطلب مراجعة عاجلة." },
      { en: "A symptom-free patient shows compensation, not the decompensation needing urgent review.", ar: "مريض بلا أعراض يظهر تعويضاً لا اللا تعويض المحتاج مراجعة عاجلة." },
      { en: "Normal activity tolerance indicates stability rather than acute deterioration.", ar: "تحمل نشاط طبيعي يشير لاستقرار لا تدهور حاد." },
      { en: "Correct — new orthopnoea with rapid weight gain signals acute decompensation needing urgent medical review.", ar: "صحيح — ضيق نفس اضطجاعي جديد مع زيادة وزن سريعة يشير للا تعويض حاد يحتاج مراجعة طبية عاجلة." },
    ],
  },
  'q-L08-005-12': {
    vignette: {
      en: "A heart failure patient due a beta blocker has a slow pulse and feels dizzy when sitting up.",
      ar: "مريض فشل قلب مستحق حاصر بيتا لديه نبض بطيء ويشعر بدوخة عند الجلوس.",
    },
    optionRationales: [
      { en: "Correct — symptomatic bradycardia is a reason to withhold the beta blocker and report it for review.", ar: "صحيح — بطء النبض المصحوب بأعراض سبب لحجب حاصر بيتا وإبلاغه للمراجعة." },
      { en: "Giving it could worsen bradycardia and hypotension, so withholding is the safe action.", ar: "إعطاؤه قد يسوء بطء النبض وانخفاض الضغط فالحجب هو الفعل الآمن." },
      { en: "Holding a drug for a documented safety reason and reporting it is not a medication error.", ar: "حجب دواء لسبب أمان موثق وإبلاغه ليس خطأ دوائياً." },
      { en: "The dizziness makes this necessary; a slow symptomatic pulse must never be ignored.", ar: "الدوخة تجعل هذا لازماً؛ نبض بطيء مصحوب بأعراض يجب ألا يُتجاهل أبداً." },
    ],
  },
};
