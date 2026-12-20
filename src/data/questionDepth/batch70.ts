/**
 * Question depth, batch 70 — quiz-NV-L07-034 (Urinary Elimination:
 * Normal Patterns and Assessment), quiz-NV-L07-035 (Urinary Retention:
 * Causes, Assessment and Management), quiz-NV-L07-036 (Urinary Catheter
 * Care and Catheter-Associated UTI Prevention), quiz-NV-L07-037 (Bowel
 * Elimination: Normal Patterns and Assessment), quiz-NV-L07-038
 * (Constipation: Causes, Prevention and Management) and quiz-NV-L07-039
 * (Diarrhea: Causes, Assessment and Nursing Management).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH70_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L07-034 — Urinary Elimination: Normal Patterns and Assessment
  'q-L07-034-01': {
    vignette: { en: 'A fluid chart totals a full day of urine for a healthy adult.', ar: 'مخطط سوائل يجمع يوماً كاملاً بولاً لبالغ سليم صحياً.' },
    optionRationales: [
      { en: 'That scanty daily total would signal severe oliguria, not normality.', ar: 'ذلك مجموع يومي شحيح يشير لقلة بول شديدة، لا طبيعية.' },
      { en: 'That volume exceeds usual daily output toward polyuria range.', ar: 'ذلك حجم يتجاوز إخراجاً يومياً معتاداً نحو نطاق كثرة بول.' },
      { en: 'Correct — one to two litres daily reflects adequate hydration and kidney function.', ar: 'صحيح — لتر إلى لترين يومياً يعكس ترطيباً ووظيفة كلى كافيين.' },
      { en: 'Five litres daily suggests diabetes insipidus or excess intake.', ar: 'خمسة لترات يومياً توحي بسكري كاذب أو مدخول زائد.' },
    ],
  },
  'q-L07-034-02': {
    vignette: { en: 'Daily urine totals shrink and the team names the pattern.', ar: 'مجاميع بول يومية تنكمش والفريق يسمي نمط إخراج هذا.' },
    optionRationales: [
      { en: 'That total sits within normal daily urine production range.', ar: 'ذلك مجموع يقع ضمن نطاق إنتاج بول يومي طبيعي.' },
      { en: 'Above normal output cannot define oliguria, a low-output state.', ar: 'فوق إخراج طبيعي لا يعرف قلة بول، حالة منخفضة.' },
      { en: 'High daily volume describes polyuria, opposite of oliguria entirely.', ar: 'حجم يومي عالٍ يصف كثرة بول، عكس قلة بول.' },
      { en: 'Correct — below that daily threshold, kidneys are underperfused or failing.', ar: 'صحيح — تحت حد يومي ذلك، كليتان ناقصتا تروية أو فاشلتان.' },
    ],
  },
  'q-L07-034-03': {
    vignette: { en: 'Urine in the jug looks dark amber after a hot day.', ar: 'بول بإبريق يبدو كهرمانياً داكناً بعد يوم حار طويل.' },
    optionRationales: [
      { en: 'Correct — concentrated urine with less water looks darker amber from dehydration.', ar: 'صحيح — بول مركز بماء أقل يبدو كهرمانياً أغمق من جفاف.' },
      { en: 'Overhydration dilutes urine pale, opposite of this dark appearance.', ar: 'فرط ترطيب يخفف بولاً شاحباً، عكس مظهر داكن هذا.' },
      { en: 'Normal hydration gives pale straw urine, not dark amber.', ar: 'ترطيب طبيعي يعطي بولاً قشياً شاحباً، لا كهرمانياً داكناً.' },
      { en: 'Hypotension may accompany dehydration but colour itself signals concentration.', ar: 'انخفاض ضغط قد يصاحب جفافاً لكن لوناً يشير لتركيز.' },
    ],
  },
  'q-L07-034-04': {
    vignette: { en: 'A dipstick is read beside a patient with burning urination.', ar: 'شريط غمس يُقرأ بجانب مريض بحرقان تبول مؤلم.' },
    optionRationales: [
      { en: 'All-negative dipstick argues against urinary infection being present.', ar: 'شريط سلبي كلياً يجادل ضد وجود عدوى بولية حالياً.' },
      { en: 'Correct — nitrites from bacteria plus leukocytes indicate urinary tract infection.', ar: 'صحيح — نتريتات بكتيريا مع كريات بيضاء تشير لعدوى مسالك بولية.' },
      { en: 'Trace glucose suggests glycosuria, not bacterial urinary infection itself.', ar: 'جلوكوز أثري يوحي ببيلة سكرية، لا عدوى بولية بكتيرية.' },
      { en: 'Negative ketones say nothing about urinary infection presence.', ar: 'كيتونات سلبية لا تقول شيئاً عن وجود عدوى بولية.' },
    ],
  },
  'q-L07-034-05': {
    vignette: { en: 'A urine culture is requested and collection technique is explained.', ar: 'مزرعة بول تُطلب وتقنية جمع تُشرح لمريض بعناية.' },
    optionRationales: [
      { en: 'First drops wash skin bacteria into the specimen container.', ar: 'قطرات أولى تغسل بكتيريا جلد لحاوية عينة بول.' },
      { en: 'Last drops may miss organisms and give insufficient volume.', ar: 'قطرات أخيرة قد تفوت كائنات وتعطي حجماً غير كافٍ.' },
      { en: 'Correct — clean, pass a little, then collect midstream to reduce contamination.', ar: 'صحيح — نظف، مرر قليلاً، ثم اجمع منتصف تيار لخفض تلوث.' },
      { en: 'Bedpan urine is contaminated by skin and environment organisms.', ar: 'بول مبولة ملوث بكائنات جلد وبيئة محيطة بالمريض.' },
    ],
  },
  'q-L07-034-06': {
    vignette: { en: 'Leakage happens only with coughing, laughing or lifting grandchildren.', ar: 'تسرب يحدث فقط مع سعال أو ضحك أو رفع أحفاد.' },
    optionRationales: [
      { en: 'Urge incontinence follows sudden desperate need to void immediately.', ar: 'سلس إلحاحي يتبع حاجة مفاجئة يائسة للتبول فوراً.' },
      { en: 'Overflow leaks from an overfull bladder that cannot empty.', ar: 'فيض يتسرب من مثانة ممتلئة جداً لا تستطيع إفراغاً.' },
      { en: 'Functional incontinence stems from mobility or access barriers instead.', ar: 'سلس وظيفي ينبع من حواجز حركة أو وصول بدلاً.' },
      { en: 'Correct — raised abdominal pressure overcomes weak pelvic floor support.', ar: 'صحيح — ضغط بطن مرتفع يتغلب على دعم قاع حوض ضعيف.' },
    ],
  },
  'q-L07-034-07': {
    vignette: { en: 'Only a small volume of urine appears across a whole shift.', ar: 'حجم صغير فقط بول يظهر عبر وردية كاملة طويلة.' },
    optionRationales: [
      { en: 'Correct — report oliguria and assess fluid status and kidney perfusion urgently.', ar: 'صحيح — أبلغ قلة بول وقيّم حالة سوائل وتروية كلى عاجلاً.' },
      { en: 'Documenting and continuing ignores a clear kidney perfusion warning.', ar: 'توثيق ومتابعة يتجاهلان تحذير تروية كلى واضحاً خطيراً.' },
      { en: 'Caffeine irritates bladder without fixing poor renal perfusion cause.', ar: 'كافيين يهيج مثانة دون إصلاح سبب تروية كلوية ضعيفة.' },
      { en: 'Restricting fluids could worsen perfusion if hypovolaemia drives oliguria.', ar: 'تقييد سوائل قد يفاقم تروية إن نقص حجم يقود قلة بول.' },
    ],
  },
  'q-L07-034-08': {
    vignette: { en: 'Frequency and urgency worsen with strong coffee throughout the day.', ar: 'تكرار وإلحاح يتفاقمان مع قهوة قوية طوال يوم كامل.' },
    optionRationales: [
      { en: 'More coffee stimulates bladder muscle and worsens irritation symptoms.', ar: 'قهوة أكثر تحفز عضلة مثانة وتفاقم أعراض تهيج بولية.' },
      { en: 'Correct — limiting caffeine and alcohol reduces bladder irritation and urgency.', ar: 'صحيح — حد كافيين وكحول يخفض تهيج مثانة وإلحاح تبول.' },
      { en: 'Restricting all fluids concentrates urine and irritates bladder more.', ar: 'تقييد كل سوائل يركز بولاً ويهيج مثانة أكثر فأكثر.' },
      { en: 'Holding urine overstretches bladder and risks infection developing.', ar: 'حبس بول يمدد مثانة زائداً ويخاطر بتطور عدوى بولية.' },
    ],
  },
  'q-L07-034-09': {
    vignette: { en: 'Dipstick findings are matched to a patient with uncontrolled diabetes.', ar: 'نتائج شريط غمس تُطابق لمريض سكري غير مضبوط جيداً.' },
    optionRationales: [
      { en: 'Nitrites point to bacterial infection, not diabetes itself directly.', ar: 'نتريتات تشير لعدوى بكتيرية، لا سكري نفسه مباشرة.' },
      { en: 'Leukocytes indicate inflammation or infection in urinary tract.', ar: 'كريات بيضاء تشير لالتهاب أو عدوى بمسالك بولية.' },
      { en: 'Correct — glucose spills into urine when blood levels exceed renal threshold.', ar: 'صحيح — جلوكوز يفيض لبول عندما مستويات دم تتجاوز حداً كلوياً.' },
      { en: 'Bilirubin in urine suggests liver or bile duct problems.', ar: 'بيليروبين ببول يوحي بمشاكل كبد أو قناة صفراوية.' },
    ],
  },
  'q-L07-034-10': {
    vignette: { en: 'An older man describes weak stream, frequency and post-void dribbling.', ar: 'رجل كبير يصف تياراً ضعيفاً وتكراراً وتنقيطاً بعد تبول.' },
    optionRationales: [
      { en: 'Stress incontinence leaks with cough pressure, not weak stream.', ar: 'سلس إجهادي يتسرب بضغط سعال، لا تيار ضعيف.' },
      { en: 'Diabetes insipidus produces huge dilute urine volumes, not obstruction.', ar: 'سكري كاذب ينتج أحجام بول مخفف ضخمة، لا انسداداً.' },
      { en: 'Renal colic causes severe flank pain from stones.', ar: 'مغص كلوي يسبب ألم خاصرة شديداً من حصوات كلى.' },
      { en: 'Correct — obstructive symptoms suggest benign prostatic enlargement narrowing the urethra.', ar: 'صحيح — أعراض انسدادية توحي بتضخم بروستاتا حميد يضيق إحليلاً.' },
    ],
  },
  'q-L07-034-11': {
    vignette: { en: 'Burning urination now comes with fever and flank pain.', ar: 'حرقان تبول يأتي الآن مع حمى وألم خاصرة شديد.' },
    optionRationales: [
      { en: 'Correct — assess promptly for pyelonephritis and culture urine before treatment.', ar: 'صحيح — قيّم فوراً لالتهاب حويضة وكلى وازرع بولاً قبل علاج.' },
      { en: 'Cranberry juice alone cannot treat kidney infection with fever.', ar: 'عصير توت بري وحده لا يعالج عدوى كلى بحمى.' },
      { en: 'Sending home untested risks sepsis from upper tract infection.', ar: 'إرسال منزل دون فحص يخاطر بإنتان من عدوى علوية.' },
      { en: 'Restricting fluids concentrates urine and worsens infection recovery.', ar: 'تقييد سوائل يركز بولاً ويفاقم تعافي عدوى بولية.' },
    ],
  },
  'q-L07-034-12': {
    vignette: { en: 'Urine chart entries are audited for usefulness to the next shift.', ar: 'إدخالات مخطط بول تُدقق لفائدة وردية تالية قادمة.' },
    optionRationales: [
      { en: 'Voided alone lacks volume, appearance or symptoms for trending.', ar: 'تبول وحده يفتقر حجماً ومظهراً أو أعراضاً لتتبع اتجاه.' },
      { en: 'Correct — time, volume, colour, clarity, odour and symptoms support monitoring.', ar: 'صحيح — وقت وحجم ولون وصفاء ورائحة وأعراض تدعم مراقبة.' },
      { en: 'Normal is an opinion without measurable details behind it.', ar: 'طبيعي رأي دون تفاصيل قابلة قياس خلفه أصلاً.' },
      { en: 'OK tells the next nurse nothing actionable about urine.', ar: 'حسناً لا يخبر ممرضة تالية شيئاً قابلاً إجراء ببول.' },
    ],
  },
  // quiz-NV-L07-035 — Urinary Retention: Causes, Assessment and Management
  'q-L07-035-01': {
    vignette: { en: 'Suprapubic pain builds while no urine has passed for hours.', ar: 'ألم فوق عانة يتصاعد بينما لا بول مر لساعات.' },
    optionRationales: [
      { en: 'Pale polyuria is excess urine production, opposite of retention.', ar: 'كثرة بول شاحب إنتاج بول زائد، عكس احتباس بول.' },
      { en: 'Dry mouth suggests dehydration, not a distended bladder.', ar: 'فم جاف يوحي بجفاف، لا مثانة منتفخة محتقنة.' },
      { en: 'Dysuria without distension fits infection more than acute retention.', ar: 'عسر تبول دون انتفاخ يناسب عدوى أكثر من احتباس حاد.' },
      { en: 'Correct — painful distended bladder with inability to void hallmarks retention.', ar: 'صحيح — مثانة منتفخة مؤلمة مع عجز تبول تميز احتباساً.' },
    ],
  },
  'q-L07-035-02': {
    vignette: { en: 'New medicines precede difficulty starting a urine stream today.', ar: 'أدوية جديدة تسبق صعوبة بدء تيار بول اليوم.' },
    optionRationales: [
      { en: 'Correct — anticholinergics block acetylcholine and weaken detrusor bladder contraction.', ar: 'صحيح — مضادات كولين تمنع أسيتيل كولين وتضعف انقباض عضلة مثانة.' },
      { en: 'Diuretics increase urine production rather than preventing bladder emptying.', ar: 'مدرات تزيد إنتاج بول لا تمنع إفراغ مثانة محتقنة.' },
      { en: 'Insulin lowers glucose without paralysing bladder muscle contraction.', ar: 'إنسولين يخفض جلوكوزاً دون شل انقباض عضلة مثانة.' },
      { en: 'Vitamin C has no anticholinergic effect on bladder emptying.', ar: 'فيتامين سي لا تأثير مضاد كولين له بإفراغ مثانة.' },
    ],
  },
  'q-L07-035-03': {
    vignette: { en: 'After voiding, a scanner is placed over the lower abdomen.', ar: 'بعد تبول، ماسح يوضع فوق بطن سفلي للمريض.' },
    optionRationales: [
      { en: 'Blood pressure needs a cuff, not an abdominal bladder scanner.', ar: 'ضغط دم يحتاج كماً، لا ماسح مثانة بطنياً.' },
      { en: 'Correct — it estimates post-void residual urine left in the bladder.', ar: 'صحيح — يقدر بولاً متبقياً بعد تبول بمثانة مريض.' },
      { en: 'Heart rate is measured by pulse or monitor leads.', ar: 'معدل قلب يُقاس بنبض أو أسلاك شاشة مراقبة.' },
      { en: 'Temperature needs a thermometer, unrelated to bladder scanning purpose.', ar: 'حرارة تحتاج مقياساً، لا علاقة لها بغرض مسح مثانة.' },
    ],
  },
  'q-L07-035-04': {
    vignette: { en: 'A shy postoperative patient cannot void with staff watching nearby.', ar: 'مريض خجول بعد جراحة لا يتبول وطاقم يراقب قريباً.' },
    optionRationales: [
      { en: 'Fluid restriction reduces urine production and worsens dehydration risk.', ar: 'تقييد سوائل يخفض إنتاج بول ويفاقم خطر جفاف جسم.' },
      { en: 'Flat bed rest makes voiding mechanically harder for most patients.', ar: 'راحة سرير مسطحة تجعل تبولاً أصعب ميكانيكياً لمعظم مرضى.' },
      { en: 'Correct — privacy and running water cues can trigger voiding reflex.', ar: 'صحيح — خصوصية وإشارات ماء جارٍ قد تثير منعكس تبول.' },
      { en: 'Cold compress does not relax pelvic floor for voiding.', ar: 'كمادة باردة لا ترخي قاع حوض لتبول طبيعي.' },
    ],
  },
  'q-L07-035-05': {
    vignette: { en: 'Eight hours post-operation, suprapubic discomfort grows without any voiding.', ar: 'ثماني ساعات بعد عملية، انزعاج فوق عانة يكبر دون تبول.' },
    optionRationales: [
      { en: 'More opioids worsen retention by reducing bladder contraction further.', ar: 'أفيونات أكثر تفاقم احتباساً بخفض انقباض مثانة أكثر.' },
      { en: 'Restricting fluids ignores a bladder already painfully distended.', ar: 'تقييد سوائل يتجاهل مثانة منتفخة مؤلمة أصلاً بشدة.' },
      { en: 'Waiting overnight risks bladder overdistension injury and kidney back-pressure.', ar: 'انتظار ليلاً يخاطر بإصابة فرط انتفاخ وضغط عكسي كلى.' },
      { en: 'Correct — palpate or scan bladder and report confirmed retention promptly.', ar: 'صحيح — اجسس أو امسح مثانة وأبلغ احتباساً مؤكداً فوراً.' },
    ],
  },
  'q-L07-035-06': {
    vignette: { en: 'Catheterisation drains a huge volume, then output stays large and pressure falls.', ar: 'قسطرة تصرف حجماً ضخماً، ثم إخراج يبقى كبيراً وضغط يهبط.' },
    optionRationales: [
      { en: 'Correct — post-obstructive diuresis follows relief of chronic urinary obstruction.', ar: 'صحيح — إدرار بعد انسداد يتبع تخفيف انسداد بولي مزمن.' },
      { en: 'Hypotension with massive output is not a normal response.', ar: 'انخفاض ضغط مع إخراج ضخم ليس استجابة طبيعية.' },
      { en: 'Overflow incontinence leaks small amounts from a full bladder.', ar: 'سلس فيض يتسرب كميات صغيرة من مثانة ممتلئة.' },
      { en: 'Dehydration may follow, but the named syndrome is post-obstructive.', ar: 'جفاف قد يتبع، لكن متلازمة مسماة بعد انسداد بولي.' },
    ],
  },
  'q-L07-035-07': {
    vignette: { en: 'Constant dribbling soaks pads while the bladder remains palpably full.', ar: 'تنقيط مستمر ينقع فوطاً بينما مثانة تبقى ممتلئة محسوسة.' },
    optionRationales: [
      { en: 'Stress leaks occur with cough pressure, not constant dribbling.', ar: 'تسربات إجهاد تحدث بضغط سعال، لا تنقيط مستمر.' },
      { en: 'Correct — overflow incontinence leaks small amounts from an overfull bladder.', ar: 'صحيح — سلس فيض يتسرب كميات صغيرة من مثانة ممتلئة جداً.' },
      { en: 'Urge incontinence follows sudden desperate need, not chronic fullness.', ar: 'سلس إلحاحي يتبع حاجة يائسة مفاجئة، لا امتلاء مزمناً.' },
      { en: 'Functional incontinence reflects access barriers, not bladder overdistension.', ar: 'سلس وظيفي يعكس حواجز وصول، لا فرط انتفاخ مثانة.' },
    ],
  },
  'q-L07-035-08': {
    vignette: { en: 'Elderly ward routines are redesigned to prevent urinary retention episodes.', ar: 'روتينات جناح كبار سن يعاد تصميمها لمنع نوبات احتباس.' },
    optionRationales: [
      { en: 'Withholding fluids dehydrates without improving bladder emptying mechanics.', ar: 'حجب سوائل يجفف دون تحسين ميكانيكا إفراغ مثانة.' },
      { en: 'Anticholinergics weaken detrusor contraction and provoke retention episodes.', ar: 'مضادات كولين تضعف انقباض عضلة وتثير نوبات احتباس بول.' },
      { en: 'Correct — treating constipation and early mobilisation relieve bladder neck pressure.', ar: 'صحيح — علاج إمساك وحركة مبكرة يخففان ضغط عنق مثانة.' },
      { en: 'Bed rest worsens constipation and makes voiding position harder.', ar: 'راحة سرير تفاقم إمساكاً وتجعل وضع تبول أصعب.' },
    ],
  },
  'q-L07-035-09': {
    vignette: { en: 'Bladder scan after voiding shows a substantial residual volume remaining.', ar: 'مسح مثانة بعد تبول يظهر حجماً متبقياً كبيراً باقياً.' },
    optionRationales: [
      { en: 'Normal emptying leaves only a small residual behind.', ar: 'إفراغ طبيعي يترك متبقياً صغيراً فقط خلفه بمثانة.' },
      { en: 'Dehydration reduces urine production, not residual after voiding.', ar: 'جفاف يخفض إنتاج بول، لا متبقياً بعد تبول.' },
      { en: 'Overactive bladder causes urgency, not large post-void residuals.', ar: 'مثانة مفرطة نشاط تسبب إلحاحاً، لا متبقيات كبيرة بعد تبول.' },
      { en: 'Correct — residual above that level means significant retention needing action.', ar: 'صحيح — متبقٍ فوق مستوى ذلك يعني احتباساً كبيراً يحتاج إجراء.' },
    ],
  },
  'q-L07-035-10': {
    vignette: { en: 'Intermittent self-catheterisation teaching is checked before discharge home today.', ar: 'تعليم قسطرة ذاتية متقطعة يُفحص قبل خروج منزل اليوم.' },
    optionRationales: [
      { en: 'Correct — hand washing and a clean catheter each time reduce infection.', ar: 'صحيح — غسل يد وقسطرة نظيفة كل مرة يخفضان عدوى.' },
      { en: 'Reusing without cleaning seeds bacteria into the bladder repeatedly.', ar: 'إعادة استخدام دون تنظيف تزرع بكتيريا بمثانة متكرراً خطيراً.' },
      { en: 'Waiting for pain allows overdistension between catheterisation episodes.', ar: 'انتظار ألم يسمح بفرط انتفاخ بين نوبات قسطرة ذاتية.' },
      { en: 'Not recording volumes hides retention trends needing schedule adjustment.', ar: 'عدم تسجيل أحجام يخفي اتجاهات احتباس تحتاج تعديل جدول.' },
    ],
  },
  'q-L07-035-11': {
    vignette: { en: 'Agitation rises in a patient on opioids with a distended bladder.', ar: 'هياج يرتفع بمريض أفيونات مع مثانة منتفخة مؤلمة.' },
    optionRationales: [
      { en: 'More sedation masks retention pain and worsens bladder atony.', ar: 'تخدير أكثر يخفي ألم احتباس ويفاقم ونى مثانة.' },
      { en: 'Correct — assess bladder, report, and review medicines contributing to retention.', ar: 'صحيح — قيّم مثانة، أبلغ، وراجع أدوية تساهم باحتباس بول.' },
      { en: 'Restricting fluids does not empty an already distended bladder.', ar: 'تقييد سوائل لا يفرغ مثانة منتفخة أصلاً بشدة مؤلمة.' },
      { en: 'Reassurance alone leaves painful retention driving the agitation.', ar: 'طمأنة وحدها تترك احتباساً مؤلماً يقود هياج مريض.' },
    ],
  },
  'q-L07-035-12': {
    vignette: { en: 'The catheter will not pass despite gentle attempts in a man.', ar: 'قسطرة لا تمر رغم محاولات لطيفة برجل محتبس بول.' },
    optionRationales: [
      { en: 'Forcing creates urethral trauma and false passage injuries.', ar: 'إجبار يخلق صدمة إحليل وإصابات ممر كاذب خطيرة.' },
      { en: 'A larger catheter increases trauma against the obstruction encountered.', ar: 'قسطرة أكبر تزيد صدمة ضد انسداد مصادف بالإحليل.' },
      { en: 'Correct — stop and escalate to senior or urology clinician.', ar: 'صحيح — توقف وصعّد لكبير أو طبيب مسالك بولية.' },
      { en: 'Repeated tries multiply mucosal injury, bleeding and infection risk.', ar: 'محاولات متكررة تضاعف إصابة مخاطية ونزيفاً وخطر عدوى.' },
    ],
  },
  // quiz-NV-L07-036 — Urinary Catheter Care and Catheter-Associated UTI Prevention
  'q-L07-036-01': {
    vignette: { en: 'Daily ward review asks whether each catheter is still needed.', ar: 'مراجعة جناح يومية تسأل هل كل قسطرة ما زالت مطلوبة.' },
    optionRationales: [
      { en: 'Correct — removing unnecessary catheters eliminates the infection route entirely.', ar: 'صحيح — إزالة قسطرات غير ضرورية تلغي طريق عدوى بالكامل.' },
      { en: 'Daily bag changes break the closed system and add contamination.', ar: 'تغييرات كيس يومية تكسر نظاماً مغلقاً وتضيف تلوثاً بكتيرياً.' },
      { en: 'Regular irrigation opens the system without preventing infection.', ar: 'ري منتظم يفتح نظاماً دون منع عدوى مسالك بولية.' },
      { en: 'Prophylactic antibiotics breed resistance without removing catheter risk.', ar: 'مضادات وقائية تربي مقاومة دون إزالة خطر قسطرة باقية.' },
    ],
  },
  'q-L07-036-02': {
    vignette: { en: 'A drainage bag hangs beside the bed during morning care.', ar: 'كيس تصريف يتدلى بجانب سرير أثناء رعاية صباحية.' },
    optionRationales: [
      { en: 'On the bed, urine can flow back toward the bladder.', ar: 'على سرير، بول قد يتدفق عائداً نحو مثانة مريض.' },
      { en: 'Correct — below bladder level for gravity drainage, off floor against contamination.', ar: 'صحيح — تحت مستوى مثانة لتصريف جاذبية، فوق أرض ضد تلوث.' },
      { en: 'Above the bladder forces backflow and prevents proper drainage.', ar: 'فوق مثانة يجبر تدفقاً عكسياً ويمنع تصريفاً سليماً كاملاً.' },
      { en: 'On the floor, the bag picks up environmental contamination.', ar: 'على أرض، كيس يلتقط تلوثاً بيئياً من حوله.' },
    ],
  },
  'q-L07-036-03': {
    vignette: { en: 'Catheter requests are screened against accepted clinical indications list.', ar: 'طلبات قسطرة تُفحص ضد قائمة مؤشرات سريرية مقبولة معتمدة.' },
    optionRationales: [
      { en: 'Acute retention is a clear indication for catheter drainage.', ar: 'احتباس حاد مؤشر واضح لتصريف قسطرة بولية عاجلة.' },
      { en: 'Strict output measurement in critical illness justifies catheterisation.', ar: 'قياس إخراج صارم بمرض حرج يبرر قسطرة بولية.' },
      { en: 'Correct — staff convenience never justifies infection and trauma risks.', ar: 'صحيح — راحة طاقم لا تبرر أبداً مخاطر عدوى وصدمة.' },
      { en: 'Urinary obstruction needs catheter drainage to protect kidneys.', ar: 'انسداد بولي يحتاج تصريف قسطرة لحماية كليتين من ضغط.' },
    ],
  },
  'q-L07-036-04': {
    vignette: { en: 'Daily meatal care is performed during bed bath routine.', ar: 'رعاية صماخ يومية تُجرى أثناء روتين حمام سرير.' },
    optionRationales: [
      { en: 'Antiseptic irrigation disrupts flora and opens the closed system.', ar: 'ري مطهر يعطل فلورا ويفتح نظاماً مغلقاً معقماً.' },
      { en: 'Powder cakes around the meatus and irritates delicate tissue.', ar: 'بودرة تتكتل حول صماخ وتهيج نسيجاً حساساً رقيقاً.' },
      { en: 'No cleaning lets secretions and organisms accumulate at entry.', ar: 'لا تنظيف يترك إفرازات وكائنات تتراكم عند مدخل.' },
      { en: 'Correct — soap and water daily maintains hygiene without disrupting flora.', ar: 'صحيح — صابون وماء يومياً يحافظان نظافة دون تعطيل فلورا.' },
    ],
  },
  'q-L07-036-05': {
    vignette: { en: 'New confusion and fever appear in a catheterised older adult.', ar: 'تشوش جديد وحمى يظهران بكبير سن مقسطر بولياً حالياً.' },
    optionRationales: [
      { en: 'Correct — delirium with fever suggests catheter infection or urosepsis.', ar: 'صحيح — هذيان مع حمى يوحي بعدوى قسطرة أو إنتان بولي.' },
      { en: 'Dehydration alone must not dismiss fever with new delirium.', ar: 'جفاف وحده يجب ألا يرفض حمى مع هذيان جديد.' },
      { en: 'Pain alone does not explain fever in this presentation.', ar: 'ألم وحده لا يفسر حمى بهذا عرض سريري.' },
      { en: 'Dementia is chronic; new confusion signals acute delirium cause.', ar: 'خرف مزمن؛ تشوش جديد يشير لسبب هذيان حاد.' },
    ],
  },
  'q-L07-036-06': {
    vignette: { en: 'Urine bypasses around the catheter onto the bed linen.', ar: 'بول يتجاوز حول قسطرة على بياضات سرير مريض.' },
    optionRationales: [
      { en: 'Overhydration alone rarely explains bypassing without drainage problem.', ar: 'فرط ترطيب وحده نادراً يفسر تجاوزاً دون مشكلة تصريف.' },
      { en: 'Correct — check blockage, constipation and bladder spasm causing bypassing.', ar: 'صحيح — افحص انسداداً وإمساكاً وتشنج مثانة يسبب تجاوز بول.' },
      { en: 'Bag size does not force urine around the catheter.', ar: 'حجم كيس لا يجبر بولاً حول قسطرة بولية.' },
      { en: 'Weight gain has no mechanical link to catheter bypassing.', ar: 'زيادة وزن لا رابط ميكانيكياً لها بتجاوز قسطرة بول.' },
    ],
  },
  'q-L07-036-07': {
    vignette: { en: 'A catheter urine culture is requested by the medical team.', ar: 'مزرعة بول قسطرة تُطلب من فريق طبي معالج.' },
    optionRationales: [
      { en: 'Disconnecting the bag breaks the closed sterile drainage system.', ar: 'فصل كيس يكسر نظام تصريف مغلقاً معقماً آمناً.' },
      { en: 'Bag urine is old and colonised, not a valid specimen.', ar: 'بول كيس قديم ومستعمر، لا عينة صالحة للزرع.' },
      { en: 'Correct — clean sampling port and aspirate with sterile syringe.', ar: 'صحيح — نظف منفذ أخذ عينة واشفط بمحقنة معقمة.' },
      { en: 'Pouring from tubing contaminates specimen and opens system.', ar: 'صب من أنابيب يلوث عينة ويفتح نظام تصريف.' },
    ],
  },
  'q-L07-036-08': {
    vignette: { en: 'Securement device is applied to the thigh after catheter insertion.', ar: 'جهاز تثبيت يُطبق على فخذ بعد إدخال قسطرة.' },
    optionRationales: [
      { en: 'Flow depends on bag position and tube patency, not securement.', ar: 'تدفق يعتمد وضع كيس وسالكية أنبوب، لا تثبيتاً.' },
      { en: 'Infection prevention matters, but traction protection is the purpose.', ar: 'منع عدوى يهم، لكن حماية شد هي غرض.' },
      { en: 'Urine volume is made by kidneys, unaffected by securement.', ar: 'حجم بول تصنعه كليتان، لا يتأثر بتثبيت قسطرة.' },
      { en: 'Correct — securing prevents traction, urethral trauma and balloon displacement.', ar: 'صحيح — تثبيت يمنع شداً وصدمة إحليل وإزاحة بالون قسطرة.' },
    ],
  },
  'q-L07-036-09': {
    vignette: { en: 'Cloudy urine appears in a long-term catheter patient without symptoms.', ar: 'بول غائم يظهر بمريض قسطرة طويلة دون أعراض.' },
    optionRationales: [
      { en: 'Correct — asymptomatic bacteriuria needs no culture or antibiotic treatment.', ar: 'صحيح — بيلة بكتيرية بلا أعراض لا تحتاج مزرعة أو مضاداً.' },
      { en: 'Antibiotics for colonisation breed resistance without patient benefit.', ar: 'مضادات لاستعمار تربي مقاومة دون فائدة لمريض مقسطر.' },
      { en: 'Daily catheter changes traumatise urethra and introduce organisms.', ar: 'تغييرات قسطرة يومية تصدم إحليلاً وتدخل كائنات بكتيرية جديدة.' },
      { en: 'Irrigation opens closed system and does not clear colonisation.', ar: 'ري يفتح نظاماً مغلقاً ولا ينظف استعماراً بكتيرياً قائماً.' },
    ],
  },
  'q-L07-036-10': {
    vignette: { en: 'Catheter bundle compliance is audited on the morning ward round.', ar: 'امتثال حزمة قسطرة يُدقق بجولة جناح صباحية يومية.' },
    optionRationales: [
      { en: 'Opening system to empty invites bacterial entry each time.', ar: 'فتح نظام لإفراغ يدعو دخول بكتيريا كل مرة.' },
      { en: 'Correct — documented daily need review drives timely catheter removal.', ar: 'صحيح — مراجعة حاجة يومية موثقة تقود إزالة قسطرة بوقتها.' },
      { en: 'Washing the bag does not reduce catheter days or infection.', ar: 'غسل كيس لا يخفض أيام قسطرة أو عدوى.' },
      { en: 'Disconnecting at shift change breaks closed drainage repeatedly.', ar: 'فصل عند تغيير وردية يكسر تصريفاً مغلقاً متكرراً.' },
    ],
  },
  'q-L07-036-11': {
    vignette: { en: 'After a fall, bloody urine, hypotension and tachycardia develop together.', ar: 'بعد سقوط، بول دموي وانخفاض ضغط وتسارع يتطوران معاً.' },
    optionRationales: [
      { en: 'Larger catheter worsens trauma in a bleeding urinary tract.', ar: 'قسطرة أكبر تفاقم صدمة بمسالك بولية نازفة مصابة.' },
      { en: 'Flushing delays resuscitation assessment of haemodynamic compromise present.', ar: 'دفع يؤخر تقييم إنعاش تضرر ديناميكي دموي حاضر.' },
      { en: 'Correct — assess ABCs and escalate urgently for possible haemorrhage.', ar: 'صحيح — قيّم مجرى هواء وتنفس ودورة وصعّد عاجلاً لنزيف محتمل.' },
      { en: 'Removing bag loses output monitoring during unstable presentation.', ar: 'إزالة كيس تفقد مراقبة إخراج أثناء عرض غير مستقر.' },
    ],
  },
  'q-L07-036-12': {
    vignette: { en: 'Routine daily bladder irrigation is requested to prevent catheter infection.', ar: 'ري مثانة يومي روتيني يُطلب لمنع عدوى قسطرة.' },
    optionRationales: [
      { en: 'Doing it quickly still opens a closed system unnecessarily.', ar: 'فعله بسرعة ما زال يفتح نظاماً مغلقاً بلا داعٍ.' },
      { en: 'Twice daily doubles contamination opportunities without proven benefit.', ar: 'مرتين يومياً تضاعف فرص تلوث دون فائدة مثبتة.' },
      { en: 'Antibiotic irrigation breeds resistance and lacks routine indication.', ar: 'ري مضاد حيوي يربي مقاومة ويفتقر مؤشراً روتينياً.' },
      { en: 'Correct — question it; routine irrigation is not recommended for prevention.', ar: 'صحيح — تساءل عنه؛ ري روتيني غير موصى به للوقاية.' },
    ],
  },
  // quiz-NV-L07-037 — Bowel Elimination: Normal Patterns and Assessment
  'q-L07-037-01': {
    vignette: { en: 'Stool chart pictures help a patient describe what they passed.', ar: 'صور مخطط براز تساعد مريضاً وصف ما مرره.' },
    optionRationales: [
      { en: 'Hard lumps are type one, suggesting constipation and straining.', ar: 'كتل صلبة نوع أول، توحي بإمساك وجهد تبول.' },
      { en: 'Correct — type four is smooth soft formed stool, considered normal.', ar: 'صحيح — نوع رابع براز أملس لين متشكل، يعتبر طبيعياً.' },
      { en: 'Watery stool sits at the diarrhoea end of scale.', ar: 'براز مائي يجلس بطرف إسهال من مقياس بريستول.' },
      { en: 'Separate pellets indicate hard stool and slow transit.', ar: 'حبيبات منفصلة تشير لبراز صلب وعبور بطيء أمعاء.' },
    ],
  },
  'q-L07-037-02': {
    vignette: { en: 'Black tarry stool is shown to the nurse after toileting.', ar: 'براز أسود قطراني يُعرض لممرضة بعد استخدام حمام.' },
    optionRationales: [
      { en: 'Brown is the normal stool colour from bile pigments.', ar: 'بني لون براز طبيعي من صبغات صفراوية معوية.' },
      { en: 'Yellow stool suggests bile or fat malabsorption issues.', ar: 'براز أصفر يوحي بمشاكل صفراء أو سوء امتصاص دهون.' },
      { en: 'Correct — black tarry melaena means digested blood from upper gut.', ar: 'صحيح — أسود قطراني يعني دماً مهضوماً من أمعاء علوية.' },
      { en: 'Green stool often reflects rapid transit or diet.', ar: 'براز أخضر يعكس غالباً عبوراً سريعاً أو غذاء.' },
    ],
  },
  'q-L07-037-03': {
    vignette: { en: 'Bowels slow markedly after a new pain medicine begins.', ar: 'أمعاء تبطئ بشكل ملحوظ بعد بدء دواء ألم جديد.' },
    optionRationales: [
      { en: 'Laxatives treat constipation rather than causing slow bowels.', ar: 'ملينات تعالج إمساكاً لا تسبب أمعاء بطيئة حركة.' },
      { en: 'Antibiotics more often loosen stool through flora disruption.', ar: 'مضادات حيوية تلين برازاً غالباً عبر تعطيل فلورا.' },
      { en: 'Metformin commonly causes diarrhoea, not opioid-like constipation.', ar: 'ميتفورمين يسبب إسهالاً شائعاً، لا إمساكاً شبيه أفيون.' },
      { en: 'Correct — opioids slow gut motility and predictably cause constipation.', ar: 'صحيح — أفيونات تبطئ حركة أمعاء وتسبب إمساكاً متوقعاً.' },
    ],
  },
  'q-L07-037-04': {
    vignette: { en: 'Dietary advice is given to support regular soft stool.', ar: 'نصيحة غذائية تُعطى لدعم براز لين منتظم يومياً.' },
    optionRationales: [
      { en: 'Correct — that daily fibre range supports stool bulk and transit.', ar: 'صحيح — نطاق ألياف يومي ذلك يدعم حجم براز وعبوره.' },
      { en: 'Very low fibre leaves stool small, hard and slow.', ar: 'ألياف منخفضة جداً تترك برازاً صغيراً صلباً بطيئاً.' },
      { en: 'Excessive fibre without fluid causes bloating and discomfort.', ar: 'ألياف مفرطة دون سوائل تسبب انتفاخاً وعدم راحة.' },
      { en: 'Extreme fibre intake is impractical and risks obstruction symptoms.', ar: 'مدخول ألياف متطرف غير عملي ويخاطر بأعراض انسداد.' },
    ],
  },
  'q-L07-037-05': {
    vignette: { en: 'A comfortable patient passes soft stool every second day lifelong.', ar: 'مريض مرتاح يمرر برازاً ليناً كل يوم ثانٍ دائماً.' },
    optionRationales: [
      { en: 'Laxatives medicalise a normal pattern and may cause cramping.', ar: 'ملينات تطبع نمطاً طبيعياً وقد تسبب تشنجات بطن.' },
      { en: 'Correct — reassure; normal frequency varies and comfort matters most.', ar: 'صحيح — طمئن؛ تكرار طبيعي يتغير وراحة تهم أكثر.' },
      { en: 'An enema is invasive treatment without any clinical indication.', ar: 'حقنة شرجية علاج غازٍ دون أي مؤشر سريري.' },
      { en: 'Urgent referral is unwarranted for lifelong comfortable bowel habit.', ar: 'إحالة عاجلة غير مبررة لعادة أمعاء مريحة دائمة.' },
    ],
  },
  'q-L07-037-06': {
    vignette: { en: 'Fresh rectal bleeding comes with dizziness on standing up.', ar: 'نزيف شرجي طازج يأتي مع دوخة عند وقوف مريض.' },
    optionRationales: [
      { en: 'Soft daily stool is reassuring normal bowel function evidence.', ar: 'براز لين يومي دليل وظيفة أمعاء طبيعية مطمئن.' },
      { en: 'Mild bloating alone rarely signals an emergency presentation.', ar: 'انتفاخ بسيط وحده نادراً يشير لعرض طارئ خطير.' },
      { en: 'Correct — bleeding with dizziness suggests volume loss needing urgent assessment.', ar: 'صحيح — نزيف مع دوخة يوحي بفقد حجم يحتاج تقييماً عاجلاً.' },
      { en: 'Normal formed stool argues against acute bowel emergency.', ar: 'براز متشكل طبيعي يجادل ضد طارئ أمعاء حاد.' },
    ],
  },
  'q-L07-037-07': {
    vignette: { en: 'A footstool is placed before the toilet for defecation.', ar: 'مسند قدم يوضع قبل مرحاض لتسهيل تبرز مريض.' },
    optionRationales: [
      { en: 'Lying flat fights gravity and straightens nothing for defecation.', ar: 'استلقاء مسطح يحارب جاذبية ولا يقوم شيئاً لتبرز.' },
      { en: 'Standing cannot relax pelvic floor for effective defecation.', ar: 'وقوف لا يرخي قاع حوض لتبرز فعال طبيعي.' },
      { en: 'Prone positioning is impractical and unsafe for toileting.', ar: 'وضع انبطاح غير عملي وغير آمن لاستخدام حمام.' },
      { en: 'Correct — knees above hips straightens anorectal angle like squatting.', ar: 'صحيح — ركبتان فوق وركين تقومان زاوية شرجية مستقيمية كقرفصاء.' },
    ],
  },
  'q-L07-037-08': {
    vignette: { en: 'Bowel history questions are prioritised during admission assessment interview.', ar: 'أسئلة تاريخ أمعاء تُرتب أولوية أثناء مقابلة تقييم دخول.' },
    optionRationales: [
      { en: 'Correct — recent change from usual pattern can signal bowel disease.', ar: 'صحيح — تغير حديث من نمط معتاد قد يشير لمرض أمعاء.' },
      { en: 'Vegetable liking is vague beside pattern change history.', ar: 'حب خضروات غامض بجانب تاريخ تغير نمط أمعاء.' },
      { en: 'Age informs risk but misses the presenting bowel change.', ar: 'عمر يفيد خطراً لكنه يفوت تغير أمعاء عارضاً.' },
      { en: 'Job title rarely explains altered bowel habit directly.', ar: 'مسمى وظيفة نادراً يفسر عادة أمعاء متغيرة مباشرة.' },
    ],
  },
  'q-L07-037-09': {
    vignette: { en: 'Abdominal examination sequence is demonstrated to nursing students today.', ar: 'تسلسل فحص بطن يُعرض لطلاب تمريض اليوم عملياً.' },
    optionRationales: [
      { en: 'Palpation first alters bowel sounds before they are heard.', ar: 'جس أولاً يغير أصوات أمعاء قبل سماعها أصلاً.' },
      { en: 'Correct — auscultate before palpation so sounds remain undisturbed.', ar: 'صحيح — اسمع قبل جس لتبقى أصوات أمعاء دون إزعاج.' },
      { en: 'X-ray is imaging for specific indications, not sound assessment.', ar: 'أشعة تصوير لمؤشرات محددة، لا تقييم أصوات أمعاء.' },
      { en: 'Percussion alone cannot characterise bowel sound activity patterns.', ar: 'قرع وحده لا يميز أنماط نشاط أصوات أمعاء.' },
    ],
  },
  'q-L07-037-10': {
    vignette: { en: 'Five days without stool, distension and vomiting on opioids.', ar: 'خمسة أيام دون براز، انتفاخ وقيء على أفيونات.' },
    optionRationales: [
      { en: 'Normal slowing does not explain vomiting with marked distension.', ar: 'بطء طبيعي لا يفسر قيئاً مع انتفاخ ملحوظ.' },
      { en: 'Gastritis alone misses the absent stool and distension pattern.', ar: 'التهاب معدة وحده يفوت غياب براز ونمط انتفاخ.' },
      { en: 'Correct — faecal impaction or obstruction needs urgent medical review.', ar: 'صحيح — انحشار برازي أو انسداد يحتاج مراجعة طبية عاجلة.' },
      { en: 'Dehydration may coexist but is not the main diagnosis.', ar: 'جفاف قد يتعايش لكنه ليس تشخيصاً رئيسياً هنا.' },
    ],
  },
  'q-L07-037-11': {
    vignette: { en: 'Bowel chart entries are compared for objective detail quality.', ar: 'إدخالات مخطط أمعاء تُقارن لجودة تفاصيل موضوعية مسجلة.' },
    optionRationales: [
      { en: 'Bowels open lacks type, amount, colour or timing detail.', ar: 'أمعاء مفتوحة تفتقر نوعاً وكمية ولوناً أو توقيتاً.' },
      { en: 'Normal is opinion without Bristol type or amount.', ar: 'طبيعي رأي دون نوع بريستول أو كمية براز.' },
      { en: 'Regular describes frequency vaguely, not the stool passed.', ar: 'منتظم يصف تكراراً بغموض، لا برازاً مرر فعلاً.' },
      { en: 'Correct — type, amount, colour, blood absence and time enable trending.', ar: 'صحيح — نوع وكمية ولون وغياب دم ووقت تمكن تتبعاً.' },
    ],
  },
  'q-L07-037-12': {
    vignette: { en: 'Embarrassment about the bedpan makes a patient withhold stool.', ar: 'إحراج من مبولة يجعل مريضاً يحبس برازاً عمداً.' },
    optionRationales: [
      { en: 'Correct — privacy, commode if possible and reassurance restore dignity.', ar: 'صحيح — خصوصية وكرسي حمام إن أمكن وطمأنة تستعيد كرامة.' },
      { en: 'Ignoring embarrassment lets withholding and constipation develop further.', ar: 'تجاهل إحراج يترك حبساً وإمساكاً يتطوران أكثر فأكثر.' },
      { en: 'Laxatives do not solve dignity barriers causing withholding behaviour.', ar: 'ملينات لا تحل حواجز كرامة تسبب سلوك حبس.' },
      { en: 'Insisting on bedpan deepens embarrassment and stool withholding.', ar: 'إصرار على مبولة يعمق إحراجاً وحبس براز مريض.' },
    ],
  },
  // quiz-NV-L07-038 — Constipation: Causes, Prevention and Management
  'q-L07-038-01': {
    vignette: { en: 'Pain control improves while bowel movements become hard and rare.', ar: 'ضبط ألم يتحسن بينما حركات أمعاء تصبح صلبة ونادرة.' },
    optionRationales: [
      { en: 'Lactulose is an osmotic laxative that softens stool.', ar: 'لاكتولوز ملين أسموزي يلين برازاً صلباً بالمريض.' },
      { en: 'Orlistat causes oily loose stool, not constipation pattern.', ar: 'أورليستات يسبب برازاً زيتياً ليناً، لا نمط إمساك.' },
      { en: 'Correct — morphine slows gut motility and causes opioid constipation.', ar: 'صحيح — مورفين يبطئ حركة أمعاء ويسبب إمساك أفيون.' },
      { en: 'Magnesium antacids tend to loosen stool osmotically instead.', ar: 'مضادات حموضة مغنيسيوم تميل لتلين براز أسموزياً بدلاً.' },
    ],
  },
  'q-L07-038-02': {
    vignette: { en: 'Lifestyle habits are reviewed to prevent recurrent constipation episodes.', ar: 'عادات نمط حياة تُراجع لمنع نوبات إمساك متكررة.' },
    optionRationales: [
      { en: 'Ignoring urge blunts rectal reflex and hardens retained stool.', ar: 'تجاهل إلحاح يضعف منعكس مستقيم ويصلب برازاً محتجزاً.' },
      { en: 'Low-fibre diet reduces stool bulk and slows transit.', ar: 'غذاء قليل ألياف يخفض حجم براز ويبطئ عبوره.' },
      { en: 'Bed rest slows gut motility and worsens constipation tendency.', ar: 'راحة سرير تبطئ حركة أمعاء وتفاقم ميل إمساك.' },
      { en: 'Correct — fluids, fibre and exercise together keep stool moving.', ar: 'صحيح — سوائل وألياف وتمرين معاً تبقي برازاً متحركاً.' },
    ],
  },
  'q-L07-038-03': {
    vignette: { en: 'Bulk-forming laxative is dispensed with a large drink of water.', ar: 'ملين مشكل حجم يُصرف مع مشروب ماء كبير.' },
    optionRationales: [
      { en: 'Correct — adequate fluids let fibre swell into soft gel safely.', ar: 'صحيح — سوائل كافية تترك أليافاً تنتفخ لهلام لين بأمان.' },
      { en: 'Fasting without fluid risks a dry obstructing fibre mass.', ar: 'صيام دون سوائل يخاطر بكتلة ألياف جافة مسدودة.' },
      { en: 'Empty stomach alone ignores the essential fluid requirement.', ar: 'معدة فارغة وحدها تتجاهل متطلب سوائل أساسياً للملين.' },
      { en: 'Bed rest slows transit and undermines bulk laxative action.', ar: 'راحة سرير تبطئ عبوراً وتقوض فعل ملين حجم.' },
    ],
  },
  'q-L07-038-04': {
    vignette: { en: 'Years of straining precede bleeding and anal discomfort symptoms.', ar: 'سنوات جهد تسبق نزيفاً وأعراض انزعاج شرجي مؤلم.' },
    optionRationales: [
      { en: 'Hypothermia relates to temperature regulation, not chronic straining.', ar: 'انخفاض حرارة يتعلق بتنظيم حرارة، لا جهد مزمن.' },
      { en: 'Correct — straining engorges anal veins and causes haemorrhoids.', ar: 'صحيح — جهد يحتقن أوردة شرجية ويسبب بواسير مؤلمة نازفة.' },
      { en: 'Pneumonia is lung infection unrelated to bowel straining.', ar: 'التهاب رئوي عدوى رئة لا علاقة له بجهد أمعاء.' },
      { en: 'Anaemia alone misses the venous consequence of straining.', ar: 'فقر دم وحده يفوت نتيجة وريدية لجهد تبرز.' },
    ],
  },
  'q-L07-038-05': {
    vignette: { en: 'Regular opioids are prescribed for ongoing cancer pain control.', ar: 'أفيونات منتظمة تُوصف لضبط ألم سرطان مستمر مزمن.' },
    optionRationales: [
      { en: 'Waiting guarantees constipation because tolerance does not develop.', ar: 'انتظار يضمن إمساكاً لأن تحملاً لا يتطور للأمعاء.' },
      { en: 'Restricting fluids hardens stool and worsens opioid constipation.', ar: 'تقييد سوائل يصلب برازاً ويفاقم إمساك أفيون بالمريض.' },
      { en: 'Correct — laxative prescribed from the start prevents predictable opioid constipation.', ar: 'صحيح — ملين موصوف من بداية يمنع إمساك أفيون متوقعاً.' },
      { en: 'Avoiding fibre reduces stool bulk and slows transit further.', ar: 'تجنب ألياف يخفض حجم براز ويبطئ عبوره أكثر.' },
    ],
  },
  'q-L07-038-06': {
    vignette: { en: 'Liquid leakage soils pads after four days without proper stool.', ar: 'تسرب سائل يلوث فوطاً بعد أربعة أيام دون براز.' },
    optionRationales: [
      { en: 'Infectious diarrhoea usually has fever, cramps and frequent stool.', ar: 'إسهال معدي عادة حمى وتشنجات وبراز متكرر مائي.' },
      { en: 'Leakage after no stool is never a normal pattern.', ar: 'تسرب بعد لا براز ليس نمطاً طبيعياً أبداً.' },
      { en: 'Lactose intolerance causes bloating and loose stool after dairy.', ar: 'عدم تحمل لاكتوز يسبب انتفاخاً وبرازاً ليناً بعد ألبان.' },
      { en: 'Correct — liquid stool bypasses a hard impacted faecal mass.', ar: 'صحيح — براز سائل يتجاوز كتلة برازية صلبة منحشرة.' },
    ],
  },
  'q-L07-038-07': {
    vignette: { en: 'Suspected bowel obstruction changes which laxatives are safe to give.', ar: 'انسداد أمعاء مشتبه يغير أي ملينات آمنة للإعطاء.' },
    optionRationales: [
      { en: 'Correct — stimulants drive peristalsis against obstruction, risking perforation.', ar: 'صحيح — منبهات تقود تمعجاً ضد انسداد، مخاطرة بثقب أمعاء.' },
      { en: 'Fluids support hydration and are not a laxative contraindication.', ar: 'سوائل تدعم ترطيباً وليست مانع ملين بحد ذاتها.' },
      { en: 'Positioning aids comfort without stimulating obstructed bowel dangerously.', ar: 'وضع يساعد راحة دون تحفيز أمعاء مسدودة بخطر.' },
      { en: 'Reassurance is supportive care, not a contraindicated laxative.', ar: 'طمأنة رعاية داعمة، لا ملين ممنوع بمريض انسداد.' },
    ],
  },
  'q-L07-038-08': {
    vignette: { en: 'A cardiac patient is taught never to strain at stool.', ar: 'مريض قلب يُعلم ألا يجهد أبداً عند تبرز.' },
    optionRationales: [
      { en: 'Hypoglycaemia is unrelated to Valsalva straining effects on circulation.', ar: 'نقص جلوكوز لا علاقة له بتأثيرات جهد فالسالفا دورياً.' },
      { en: 'Correct — Valsalva swings blood pressure and can trigger syncope or arrhythmia.', ar: 'صحيح — فالسالفا يقلب ضغط دم وقد يثير إغماء أو اضطراب نظم.' },
      { en: 'Weight gain does not result from straining at stool.', ar: 'زيادة وزن لا تنتج من جهد عند تبرز.' },
      { en: 'Dehydration worsens constipation but is not straining cardiac risk.', ar: 'جفاف يفاقم إمساكاً لكنه ليس خطر جهد قلبياً.' },
    ],
  },
  'q-L07-038-09': {
    vignette: { en: 'Diet changes are planned gradually for a constipated older adult.', ar: 'تغيرات غذاء تُخطط تدريجياً لكبير سن مصاب بإمساك.' },
    optionRationales: [
      { en: 'Sudden fibre without fluid worsens bloating and hard stool.', ar: 'ألياف مفاجئة دون سوائل تفاقم انتفاخاً وبرازاً صلباً.' },
      { en: 'Low-fluid diet dries stool and slows bowel transit.', ar: 'غذاء قليل سوائل يجفف برازاً ويبطئ عبور أمعاء.' },
      { en: 'Correct — gradual fibre increase with plenty fluid softens stool safely.', ar: 'صحيح — زيادة ألياف تدريجية مع سوائل وفيرة تلين برازاً بأمان.' },
      { en: 'White bread only is low fibre and constipating.', ar: 'خبز أبيض فقط قليل ألياف ومسبب إمساك للمريض.' },
    ],
  },
  'q-L07-038-10': {
    vignette: { en: 'Black tarry stool and weight loss accompany chronic constipation.', ar: 'براز أسود قطراني وفقد وزن يصاحبان إمساكاً مزمناً.' },
    optionRationales: [
      { en: 'A laxative alone delays investigation of bleeding red flags.', ar: 'ملين وحده يؤخر تحقيق علامات نزيف حمراء خطيرة.' },
      { en: 'Reassurance dismisses possible gastrointestinal bleeding or malignancy symptoms.', ar: 'طمأنة ترفض نزيفاً هضمياً محتملاً أو أعراض خباثة.' },
      { en: 'Enema treats rectum only and misses upper gut bleeding.', ar: 'حقنة تعالج مستقيماً فقط وتفوت نزيف أمعاء علوية.' },
      { en: 'Correct — report for urgent assessment of bleeding and weight loss.', ar: 'صحيح — أبلغ لتقييم عاجل نزيف وفقد وزن مريض.' },
    ],
  },
  'q-L07-038-11': {
    vignette: { en: 'Laxative teaching is checked by patient explanation before discharge.', ar: 'تعليم ملينات يُفحص بشرح مريض قبل خروج منزل.' },
    optionRationales: [
      { en: 'Correct — fluids with bulk laxatives, stimulants not long term without advice.', ar: 'صحيح — سوائل مع ملينات حجم، منبهات لا طويلاً دون نصيحة.' },
      { en: 'Daily stimulants indefinitely risk dependence and electrolyte disturbance.', ar: 'منبهات يومية لأجل غير مسمى تخاطر باعتماد واضطراب إلكتروليت.' },
      { en: 'No drink with bulk laxatives risks obstructing fibre mass.', ar: 'لا شرب مع ملينات حجم يخاطر بكتلة ألياف مسدودة.' },
      { en: 'Weekly enemas are invasive and unnecessary for routine constipation.', ar: 'حقن أسبوعية غازية وغير ضرورية لإمساك روتيني بسيط.' },
    ],
  },
  'q-L07-038-12': {
    vignette: { en: 'Pain and bleeding on defecation come from an anal fissure.', ar: 'ألم ونزيف عند تبرز يأتيان من شق شرجي.' },
    optionRationales: [
      { en: 'Straining harder tears the fissure and delays healing further.', ar: 'جهد أصعب يمزق شقاً ويؤخر شفاءه أكثر فأكثر.' },
      { en: 'Correct — soft stool from fibre, fluids and topical treatment aids healing.', ar: 'صحيح — براز لين من ألياف وسوائل وعلاج موضعي يساعد شفاء.' },
      { en: 'Restricting fluids hardens stool and reopens the fissure.', ar: 'تقييد سوائل يصلب برازاً ويعيد فتح شق شرجي.' },
      { en: 'Avoiding toilet causes withholding and harder stool later.', ar: 'تجنب حمام يسبب حبساً وبرازاً أصعب لاحقاً بالمريض.' },
    ],
  },
  // quiz-NV-L07-039 — Diarrhea: Causes, Assessment and Nursing Management
  'q-L07-039-01': {
    vignette: { en: 'Stool frequency and consistency are counted over twenty-four hours.', ar: 'تكرار براز وقوامه يُعدان عبر أربع وعشرين ساعة.' },
    optionRationales: [
      { en: 'One soft stool daily sits within normal bowel variation.', ar: 'براز لين واحد يومياً ضمن تغير أمعاء طبيعي.' },
      { en: 'Hard stools weekly describe constipation, opposite of diarrhoea definition.', ar: 'براز صلب أسبوعياً يصف إمساكاً، عكس تعريف إسهال.' },
      { en: 'Blood in stool is a red flag, not definition.', ar: 'دم ببراز علامة حمراء، لا تعريف إسهال نفسه.' },
      { en: 'Correct — three or more loose stools daily defines diarrhoea.', ar: 'صحيح — ثلاثة براز لين أو أكثر يومياً يعرف إسهالاً.' },
    ],
  },
  'q-L07-039-02': {
    vignette: { en: 'After caring for C. difficile diarrhoea, hands must be cleaned.', ar: 'بعد رعاية إسهال مطثية عسيرة، أيدٍ يجب تنظيفها جيداً.' },
    optionRationales: [
      { en: 'Correct — soap and water mechanically removes spores alcohol cannot kill.', ar: 'صحيح — صابون وماء يزيلان ميكانيكياً أبواغاً لا يقتلها كحول.' },
      { en: 'Alcohol gel alone does not kill C. difficile spores.', ar: 'جل كحول وحده لا يقتل أبواغ مطثية عسيرة.' },
      { en: 'Water only lacks soap action to lift spores away.', ar: 'ماء فقط يفتقر فعل صابون لرفع أبواغ بعيداً.' },
      { en: 'Wipes alone are insufficient after spore-forming organism contact.', ar: 'مناديل وحدها غير كافية بعد اتصال كائن مكون أبواغ.' },
    ],
  },
  'q-L07-039-03': {
    vignette: { en: 'Severe diarrhoea continues and circulation and electrolytes are monitored.', ar: 'إسهال شديد يستمر ودورة وإلكتروليتات تُراقبان عن قرب.' },
    optionRationales: [
      { en: 'Weight gain contradicts large fluid losses through stool.', ar: 'زيادة وزن تناقض فقد سوائل كبيراً عبر براز.' },
      { en: 'Correct — dehydration and potassium loss risk shock and arrhythmia.', ar: 'صحيح — جفاف وفقد بوتاسيوم يخاطران بصدمة واضطراب نظم.' },
      { en: 'Hypertension is opposite of hypovolaemia from diarrhoeal losses.', ar: 'ارتفاع ضغط عكس نقص حجم من فقد إسهالي.' },
      { en: 'Fever alone understates volume and electrolyte depletion danger.', ar: 'حمى وحدها تقلل خطر استنزاف حجم وإلكتروليت جسم.' },
    ],
  },
  'q-L07-039-04': {
    vignette: { en: 'Infectious diarrhoea is suspected and isolation precautions are chosen.', ar: 'إسهال معدي مشتبه واحتياطات عزل تُختار للمريض فوراً.' },
    optionRationales: [
      { en: 'No precautions let faecal-oral organisms spread to others.', ar: 'لا احتياطات تترك كائنات برازية فموية تنتشر لآخرين.' },
      { en: 'Airborne precautions target respiratory particles, not stool organisms.', ar: 'احتياطات هوائية تستهدف جسيمات تنفسية، لا كائنات براز.' },
      { en: 'Correct — contact precautions interrupt faecal-oral transmission via hands and surfaces.', ar: 'صحيح — احتياطات اتصال تقطع انتقالاً برازياً فموياً عبر أيدٍ وأسطح.' },
      { en: 'Droplet precautions alone miss contaminated hands and environment route.', ar: 'احتياطات قطرات وحدها تفوت طريق أيدٍ وبيئة ملوثة.' },
    ],
  },
  'q-L07-039-05': {
    vignette: { en: 'Antibiotics precede frequent watery diarrhoea with abdominal pain today.', ar: 'مضادات حيوية تسبق إسهالاً مائياً متكرراً مع ألم بطن.' },
    optionRationales: [
      { en: 'Loperamide traps toxin and worsens possible C. difficile colitis.', ar: 'لوبيراميد يحبس سماً ويفاقم التهاب قولون مطثية محتملاً.' },
      { en: 'Continuing unreported delays testing, isolation and antibiotic review.', ar: 'متابعة دون إبلاغ تؤخر فحصاً وعزلاً ومراجعة مضاد.' },
      { en: 'Discharge spreads infection and abandons dehydration monitoring needs.', ar: 'خروج ينشر عدوى ويهجر احتياجات مراقبة جفاف مريض.' },
      { en: 'Correct — isolate, send stool for C. difficile and report promptly.', ar: 'صحيح — اعزل، أرسل برازاً لمطثية عسيرة وأبلغ فوراً.' },
    ],
  },
  'q-L07-039-06': {
    vignette: { en: 'Blood electrolytes are prioritised during severe diarrhoeal fluid losses.', ar: 'إلكتروليتات دم تُرتب أولوية أثناء فقد سوائل إسهالي شديد.' },
    optionRationales: [
      { en: 'Correct — stool potassium loss causes hypokalaemia affecting muscle and rhythm.', ar: 'صحيح — فقد بوتاسيوم براز يسبب نقصاً يؤثر عضلات ونظماً.' },
      { en: 'Iron relates to anaemia over time, not acute diarrhoea.', ar: 'حديد يتعلق بفقر دم عبر وقت، لا إسهال حاد.' },
      { en: 'Copper is trace element irrelevant to diarrhoeal monitoring priority.', ar: 'نحاس عنصر نزر غير مهم لأولوية مراقبة إسهال.' },
      { en: 'Zinc only misses the cardiac danger from potassium loss.', ar: 'زنك فقط يفوت خطراً قلبياً من فقد بوتاسيوم.' },
    ],
  },
  'q-L07-039-07': {
    vignette: { en: 'Mild diarrhoea at home needs a first-line replacement drink.', ar: 'إسهال بسيط بالمنزل يحتاج مشروب استبدال خط أول.' },
    optionRationales: [
      { en: 'Soda is sugary and low in salts needed.', ar: 'صودا سكرية وقليلة أملاح مطلوبة لاستبدال فقد إسهال.' },
      { en: 'Correct — oral rehydration solution replaces fluid and electrolytes in balance.', ar: 'صحيح — محلول إماهة فموي يستبدل سوائل وإلكتروليتات بتوازن مناسب.' },
      { en: 'Undiluted juice osmotic load can worsen loose stool.', ar: 'حمل عصير غير مخفف أسموزي قد يفاقم برازاً ليناً.' },
      { en: 'Coffee irritates gut and acts as mild diuretic.', ar: 'قهوة تهيج أمعاء وتعمل كمدر بسيط للبول.' },
    ],
  },
  'q-L07-039-08': {
    vignette: { en: 'Diarrhoea losses mount and perfusion signs are reassessed hourly.', ar: 'فقد إسهال يتصاعد وعلامات تروية يعاد تقييمها كل ساعة.' },
    optionRationales: [
      { en: 'Normal pulse argues against severe hypovolaemia at present.', ar: 'نبض طبيعي يجادل ضد نقص حجم شديد حالياً.' },
      { en: 'Moist mucosa suggests hydration is still maintained adequately.', ar: 'مخاطية رطبة توحي بترطيب ما زال محافظاً كافياً.' },
      { en: 'Correct — low pressure with no urine signals severe dehydration needing escalation.', ar: 'صحيح — ضغط منخفض مع لا بول يشير لجفاف شديد يحتاج تصعيداً.' },
      { en: 'Active bowel sounds alone do not grade dehydration severity.', ar: 'أصوات أمعاء نشطة وحدها لا تدرج شدة جفاف.' },
    ],
  },
  'q-L07-039-09': {
    vignette: { en: 'Frequent stools leave perianal skin red, sore and vulnerable.', ar: 'براز متكرر يترك جلداً حول شرج أحمر مؤلماً ضعيفاً.' },
    optionRationales: [
      { en: 'Scrubbing abrades inflamed skin and opens infection entry points.', ar: 'فرك يكشط جلداً ملتهباً ويفتح نقاط دخول عدوى.' },
      { en: 'Powder on moist skin cakes and irritates broken areas.', ar: 'بودرة على جلد رطب تتكتل وتهيج مناطق متكسرة.' },
      { en: 'Leaving soiled skin macerates and breaks down within hours.', ar: 'ترك جلد ملوث يعطن ويتكسر خلال ساعات قليلة.' },
      { en: 'Correct — gentle cleansing and barrier cream protect perianal skin early.', ar: 'صحيح — تنظيف لطيف وكريم حاجز يحميان جلد حول شرج مبكراً.' },
    ],
  },
  'q-L07-039-10': {
    vignette: { en: 'Bloody diarrhoea with fever prompts a request for loperamide.', ar: 'إسهال دموي مع حمى يثير طلب لوبيراميد من مريض.' },
    optionRationales: [
      { en: 'Correct — advise against it and report; antimotility worsens invasive infection.', ar: 'صحيح — انصح ضده وأبلغ؛ مضاد حركة يفاقم عدوى غازية.' },
      { en: 'Giving it traps pathogens and toxin inside inflamed colon.', ar: 'إعطاؤه يحبس ممرضات وسماً داخل قولون ملتهب مصاب.' },
      { en: 'Doubling dose intensifies colitis and toxic dilatation risk.', ar: 'مضاعفة جرعة تكثف التهاب قولون وخطر توسع سمي.' },
      { en: 'Adding antibiotics does not make antimotility safe here.', ar: 'إضافة مضادات لا تجعل مضاد حركة آمناً هنا.' },
    ],
  },
  'q-L07-039-11': {
    vignette: { en: 'A staff member recovers from norovirus and asks about returning.', ar: 'عضو طاقم يتعافى من نوروفيروس ويسأل عن عودة عمل.' },
    optionRationales: [
      { en: 'Returning next day sheds virus onto patients and surfaces.', ar: 'عودة يوم تالٍ تنشر فيروساً على مرضى وأسطح.' },
      { en: 'Correct — stay off until forty-eight hours symptom-free to limit outbreaks.', ar: 'صحيح — ابقَ بعيداً حتى ثمانٍ وأربعين ساعة بلا أعراض لحد تفشٍ.' },
      { en: 'Gloves only cannot contain environmental norovirus contamination spread.', ar: 'قفازات فقط لا تحتوي انتشار تلوث نوروفيروس بيئي واسع.' },
      { en: 'Feeling better does not mean viral shedding has stopped.', ar: 'شعور بتحسن لا يعني توقف إفراز فيروسي معدي.' },
    ],
  },
  'q-L07-039-12': {
    vignette: { en: 'Tube feeding continues while new diarrhoea needs a reversible cause.', ar: 'تغذية أنبوبة تستمر بينما إسهال جديد يحتاج سبباً قابلاً عكس.' },
    optionRationales: [
      { en: 'Stopping all fluids dehydrates without identifying the trigger.', ar: 'إيقاف كل سوائل يجفف دون تحديد محفز إسهال.' },
      { en: 'Doubling feed increases osmotic load and worsens stool losses.', ar: 'مضاعفة غذاء تزيد حملاً أسموزياً وتفاقم فقد براز.' },
      { en: 'Correct — review medicines, feed hang time and rate for causes.', ar: 'صحيح — راجع أدوية ووقت تعليق غذاء ومعدله لأسباب.' },
      { en: 'Laxatives add to diarrhoea and obscure the underlying cause.', ar: 'ملينات تضيف لإسهال وتحجب سبباً أساسياً كامناً خلفه.' },
    ],
  },
};
