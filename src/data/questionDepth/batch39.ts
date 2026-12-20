/**
 * Phase 39 question depth, batch 39 — quiz-NV-L15-004 (Anaesthesia
 * Basics: General, Regional and Local Techniques), quiz-NV-L15-005
 * (The Airway in Anaesthesia: Assessment and Difficult Airway
 * Planning), quiz-NV-L15-006 (Intraoperative Roles: The Scrub Nurse),
 * quiz-NV-L15-007 (Intraoperative Roles: The Circulating Nurse),
 * quiz-NV-L15-008 (Surgical Site Infection Prevention: Asepsis and the
 * Surgical Safety Checklist) and quiz-NV-L15-009 (The Post-Anaesthesia
 * Care Unit: Assessment and Recovery Criteria).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH39_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L15-004 — Anaesthesia Basics: General, Regional and Local Techniques
  'q-L15-004-01': {
    vignette: { en: 'A patient wakes after abdominal surgery and asks whether the numbness will last forever.', ar: 'يستيقظ مريض بعد جراحة بطن ويسأل إن كان الخدر سيدوم للأبد.' },
    optionRationales: [
      { en: 'Unconsciousness is a core intended effect of general anaesthesia.', ar: 'فقد الوعي أثر مقصود أساسي للتخدير العام.' },
      { en: 'Amnesia for the procedure is also an intended effect.', ar: 'فقد ذاكرة الإجراء أيضاً أثر مقصود.' },
      { en: 'Muscle relaxation helps surgery and airway management, then wears off.', ar: 'ارتخاء العضلات يساعد الجراحة وإدارة المجرى، ثم يزول.' },
      { en: 'Correct — general anaesthesia is reversible; permanent loss would mean nerve injury.', ar: 'صحيح — التخدير العام قابل للعكس؛ والفقد الدائم يعني إصابة عصبية.' },
    ],
  },
  'q-L15-004-02': {
    vignette: { en: 'The anaesthetist explains the journey from going to sleep to waking up.', ar: 'يشرح طبيب التخدير الرحلة من النوم حتى الاستيقاظ.' },
    optionRationales: [
      { en: 'Correct — induction starts it, maintenance sustains it, emergence reverses it.', ar: 'صحيح — التحريض يبدأه والاستدامة تحفظه والإفاقة تعكسه.' },
      { en: 'Those are haemodynamic or generic terms, not anaesthetic phases.', ar: 'تلك مصطلحات دورة دموية أو عامة، لا أطوار تخدير.' },
      { en: 'Assess, plan and review describe the nursing process, not anaesthesia.', ar: 'التقييم والتخطيط والمراجعة تصف عملية التمريض، لا التخدير.' },
      { en: 'Those are the three WHO checklist points, not anaesthetic phases.', ar: 'تلك نقاط قائمة منظمة الصحة الثلاث، لا أطوار التخدير.' },
    ],
  },
  'q-L15-004-03': {
    vignette: { en: 'A mother for caesarean section asks how a spinal differs from an epidural.', ar: 'أم لعملية قيصرية تسأل كيف يختلف الشوكي عن فوق الجافية.' },
    optionRationales: [
      { en: 'A catheter left in place describes the epidural technique instead.', ar: 'قسطرة متروكة في مكانها تصف تقنية فوق الجافية بدلاً من ذلك.' },
      { en: 'Correct — a spinal is one injection into cerebrospinal fluid; an epidural uses a catheter.', ar: 'صحيح — الشوكي حقنة واحدة في السائل الدماغي الشوكي؛ وفوق الجافية يستخدم قسطرة.' },
      { en: 'Spinal block commonly drops blood pressure through sympathetic blockade.', ar: 'الحجب الشوكي يخفض ضغط الدم عادة عبر الحجب الودي.' },
      { en: 'Regional techniques keep the patient awake and usually avoid intubation.', ar: 'التقنيات الموضعية تبقي المريض مستيقظاً وتتجنب التنبيب عادة.' },
    ],
  },
  'q-L15-004-04': {
    vignette: { en: 'Minutes after a spinal injection the monitor shows the blood pressure falling.', ar: 'بعد دقائق من حقنة شوكية تظهر المراقبة ضغط الدم ينخفض.' },
    optionRationales: [
      { en: 'Vasodilation lowers pressure; a rise is not the expected effect.', ar: 'التوسع الوعائي يخفض الضغط؛ والارتفاع ليس الأثر المتوقع.' },
      { en: 'Correct — sympathetic blockade dilates vessels, so fluids and vasopressors are ready.', ar: 'صحيح — الحجب الودي يوسع الأوعية، لذا تُجهز السوائل والرافعات.' },
      { en: 'Fever is not an immediate effect of spinal anaesthesia.', ar: 'الحمى ليست أثراً فورياً للتخدير الشوكي.' },
      { en: 'Bradycardia may occur, but usually alongside the hypotension.', ar: 'بطء القلب قد يحدث، لكن عادة بجانب هبوط الضغط.' },
    ],
  },
  'q-L15-004-05': {
    vignette: { en: 'The tube is placed and the team looks for proof it sits in the trachea.', ar: 'يوضع الأنبوب ويبحث الفريق عن دليل أنه في الرغامى.' },
    optionRationales: [
      { en: 'Saturation can stay normal briefly even with a misplaced tube.', ar: 'التشبع قد يبقى طبيعياً لفترة قصيرة حتى مع أنبوب في غير مكانه.' },
      { en: 'Correct — a sustained exhaled carbon dioxide waveform confirms tracheal placement.', ar: 'صحيح — موجة ثاني أكسيد كربون زفيرية مستمرة تؤكد الموضع الرغامي.' },
      { en: 'Blood pressure says nothing about where the tube tip lies.', ar: 'ضغط الدم لا يقول شيئاً عن مكان طرف الأنبوب.' },
      { en: 'Auscultation alone can mislead and never replaces capnography.', ar: 'السمع وحده قد يضلل ولا يحل أبداً محل الكابنوغرافيا.' },
    ],
  },
  'q-L15-004-06': {
    vignette: { en: 'The surgeon is gowned, the patient draped, and the whole team pauses together.', ar: 'الجراح مرتدٍ والمريض مغطى والفريق كله يتوقف معاً.' },
    optionRationales: [
      { en: 'Before induction is sign in, the first checklist point.', ar: 'قبل التحريض هو التسجيل، نقطة القائمة الأولى.' },
      { en: 'Correct — time out confirms patient, procedure and site before the first cut.', ar: 'صحيح — التوقف يؤكد المريض والإجراء والموقع قبل أول شق.' },
      { en: 'After the patient leaves is too late to prevent wrong-site surgery.', ar: 'بعد مغادرة المريض متأخر جداً لمنع جراحة موقع خاطئ.' },
      { en: 'Discharge checks cannot catch an error made in theatre.', ar: 'فحوص الخروج لا تلتقط خطأ ارتُكب في غرفة العمليات.' },
    ],
  },
  'q-L15-004-07': {
    vignette: { en: 'As anaesthesia lightens a patient coughs, strains and the airway sounds tight.', ar: 'مع خفة التخدير يسعل مريض ويجهد ويبدو مجرى الهواء ضيقاً.' },
    optionRationales: [
      { en: 'Correct — returning reflexes can trigger laryngospasm and obstruct the airway.', ar: 'صحيح — عودة المنعكسات قد تثير تشنج حنجرة وتسد مجرى الهواء.' },
      { en: 'Permanent paralysis is a complication, not an emergence risk.', ar: 'الشلل الدائم مضاعفة، لا خطر إفاقة.' },
      { en: 'Reflexes return unevenly; not all become hyperactive together.', ar: 'المنعكسات تعود بشكل غير متساوٍ؛ ولا تصبح كلها مفرطة النشاط معاً.' },
      { en: 'Consciousness returns gradually, which is exactly when risk peaks.', ar: 'الوعي يعود تدريجياً، وهو بالضبط وقت ذروة الخطر.' },
    ],
  },
  'q-L15-004-08': {
    vignette: { en: 'Hours after a spinal block a patient has a full bladder but cannot void.', ar: 'بعد ساعات من حجب شوكي لدى مريض مثانة ممتلئة لكنه لا يستطيع التبول.' },
    optionRationales: [
      { en: 'Retention means urine is held back, not produced in excess.', ar: 'الاحتباس يعني حبس البول، لا إنتاجه بزيادة.' },
      { en: 'Correct — blocked bladder sensation and detrusor function prevent emptying until the block fades.', ar: 'صحيح — حجب إحساس المثانة ووظيفة النافصة يمنع الإفراغ حتى يزول الحجب.' },
      { en: 'Kidney failure is not the mechanism of post-block retention.', ar: 'الفشل الكلوي ليس آلية احتباس ما بعد الحجب.' },
      { en: 'Dehydration reduces urine volume rather than trapping it.', ar: 'الجفاف يقلل حجم البول بدلاً من حبسه.' },
    ],
  },
  'q-L15-004-09': {
    vignette: { en: 'Mid-operation the circulating nurse spots an arm pressed against a metal bar.', ar: 'في منتصف العملية تلاحظ الممرضة الدوارة ذراعاً مضغوطة على قضيب معدني.' },
    optionRationales: [
      { en: 'Ignoring it risks nerve and pressure injury the patient cannot report.', ar: 'تجاهله يخاطر بإصابة عصب وضغط لا يستطيع المريض الإبلاغ عنها.' },
      { en: 'Correct — repositioning and padding now prevents injury during anaesthesia.', ar: 'صحيح — إعادة الوضع والحشو الآن يمنعان الإصابة أثناء التخدير.' },
      { en: 'Documentation later does not undo hours of pressure.', ar: 'التوثيق لاحقاً لا يلغي ساعات من الضغط.' },
      { en: 'Stopping surgery is unnecessary for a fix the nurse can make.', ar: 'إيقاف الجراحة غير لازم لإصلاح تستطيع الممرضة عمله.' },
    ],
  },
  'q-L15-004-10': {
    vignette: { en: 'The patient rolls into recovery and the nurse asks for the anaesthetic story.', ar: 'يُدفع المريض للإنعاش وتطلب الممرضة قصة التخدير.' },
    optionRationales: [
      { en: 'The procedure name alone hides drugs, fluids and airway events.', ar: 'اسم الإجراء وحده يخفي الأدوية والسوائل وأحداث المجرى.' },
      { en: 'Correct — drugs, fluids, blood loss, airway and complications predict recovery problems.', ar: 'صحيح — الأدوية والسوائل وفقد الدم والمجرى والمضاعفات تتنبأ بمشاكل الإفاقة.' },
      { en: 'An address helps administration, not anticipating complications.', ar: 'العنوان يساعد الإدارة، لا توقع المضاعفات.' },
      { en: 'The theatre schedule is irrelevant to this patient recovery.', ar: 'جدول غرفة العمليات غير مرتبط بإفاقة هذا المريض.' },
    ],
  },
  'q-L15-004-11': {
    vignette: { en: 'A patient with a cut hand needs stitches in the emergency department.', ar: 'مريض بيده جرح يحتاج غرزاً في قسم الطوارئ.' },
    optionRationales: [
      { en: 'Opening the abdomen needs general or regional anaesthesia, not infiltration.', ar: 'فتح البطن يحتاج تخديراً عاماً أو موضعياً جهوياً، لا ارتشاحاً.' },
      { en: 'Correct — infiltration numbs a small area, ideal for suturing a laceration.', ar: 'صحيح — الارتشاح يخدر منطقة صغيرة، مثالي لخياطة جرح.' },
      { en: 'Caesarean section needs a spinal, epidural or general anaesthetic.', ar: 'القيصرية تحتاج تخديراً شوكياً أو فوق جافية أو عاماً.' },
      { en: 'Opening the chest is major surgery far beyond local infiltration.', ar: 'فتح الصدر جراحة كبرى تتجاوز بكثير الارتشاح الموضعي.' },
    ],
  },
  'q-L15-004-12': {
    vignette: { en: 'In recovery a patient shakes uncontrollably under a thin blanket.', ar: 'في الإنعاش يرتجف مريض بلا سيطرة تحت بطانية رقيقة.' },
    optionRationales: [
      { en: 'Shivering raises oxygen demand and may signal hypothermia or pain.', ar: 'الرعشة ترفع طلب الأكسجين وقد تشير لانخفاض حرارة أو ألم.' },
      { en: 'Correct — assess temperature, warm the patient, treat pain and report.', ar: 'صحيح — قيّم الحرارة ودفئ المريض وعالج الألم وأبلغ.' },
      { en: 'A hot drink risks aspiration while reflexes are still returning.', ar: 'مشروب ساخن يخاطر بالاستنشاق بينما المنعكسات ما زالت تعود.' },
      { en: 'Removing the blanket deepens heat loss and worsens shivering.', ar: 'إزالة البطانية تعمق فقد الحرارة وتسوء الرعشة.' },
    ],
  },
  // quiz-NV-L15-005 — The Airway in Anaesthesia: Assessment and Difficult Airway Planning
  'q-L15-005-01': {
    vignette: { en: 'At preassessment a patient can barely tilt the head back for examination.', ar: 'في التقييم المسبق بالكاد يستطيع مريض إمالة رأسه للخلف للفحص.' },
    optionRationales: [
      { en: 'That class shows structures well and predicts an easy view.', ar: 'ذلك الصنف يظهر البنى جيداً ويتنبأ برؤية سهلة.' },
      { en: 'That distance is reassuring, not a warning sign.', ar: 'تلك المسافة مطمئنة، لا علامة تحذير.' },
      { en: 'Correct — limited neck extension with a short thyromental distance predicts difficulty.', ar: 'صحيح — بسط رقبة محدود مع مسافة درقية ذقنية قصيرة يتنبأ بالصعوبة.' },
      { en: 'Full mouth opening helps laryngoscopy rather than hindering it.', ar: 'فتح فم كامل يساعد منظار الحنجرة بدلاً من إعاقته.' },
    ],
  },
  'q-L15-005-02': {
    vignette: { en: 'The nurse checks how wide the patient can open the mouth before theatre.', ar: 'تفحص الممرضة مدى اتساع فتح فم المريض قبل غرفة العمليات.' },
    optionRationales: [
      { en: 'That opening is too narrow to insert a laryngoscope safely.', ar: 'ذلك الفتح أضيق من إدخال منظار حنجرة بأمان.' },
      { en: 'That opening is still restricted and warns of difficulty.', ar: 'ذلك الفتح ما زال مقيداً ويحذر من صعوبة.' },
      { en: 'Correct — about three finger widths allows laryngoscope insertion.', ar: 'صحيح — نحو ثلاثة أصابع عرضاً تسمح بإدخال منظار الحنجرة.' },
      { en: 'That width exceeds normal mouth opening and is not required.', ar: 'ذلك العرض يتجاوز فتح الفم الطبيعي وغير مطلوب.' },
    ],
  },
  'q-L15-005-03': {
    vignette: { en: 'The tube will not pass and the saturation begins to drift downward.', ar: 'الأنبوب لا يمر والتشبع يبدأ بالانجراف للأسفل.' },
    optionRationales: [
      { en: 'Persisting at any cost causes trauma and worsens hypoxia.', ar: 'الإصرار بأي ثمن يسبب رضحاً ويسوء نقص الأكسجة.' },
      { en: 'Correct — oxygenation matters more than the tube; mask or supraglottic airway first.', ar: 'صحيح — الأكسجة أهم من الأنبوب؛ القناع أو مجرى فوق المزمار أولاً.' },
      { en: 'Documentation matters later, after the patient is oxygenated.', ar: 'التوثيق يهم لاحقاً، بعد أكسجة المريض.' },
      { en: 'Calling family does nothing for a falling saturation now.', ar: 'الاتصال بالعائلة لا يفعل شيئاً لتشبع متناقص الآن.' },
    ],
  },
  'q-L15-005-04': {
    vignette: { en: 'No tube passes, no mask ventilation works, and saturation keeps falling.', ar: 'لا أنبوب يمر ولا تهوية قناع تعمل والتشبع يواصل الانخفاض.' },
    optionRationales: [
      { en: 'Waiting minutes in this emergency allows hypoxic brain injury.', ar: 'انتظار دقائق في هذه الطارئة يسمح بإصابة دماغ نقص أكسجة.' },
      { en: 'Correct — a surgical airway restores oxygenation when every other route has failed.', ar: 'صحيح — مجرى جراحي يستعيد الأكسجة عند فشل كل طريق آخر.' },
      { en: 'Help is called, but waiting for it must not delay the airway.', ar: 'تُطلب المساعدة، لكن انتظارها يجب ألا يؤخر المجرى.' },
      { en: 'A bronchodilator cannot open an airway that cannot be ventilated.', ar: 'موسع قصبات لا يستطيع فتح مجرى لا يمكن تهويته.' },
    ],
  },
  'q-L15-005-05': {
    vignette: { en: 'A tight-fitting mask delivers oxygen while the patient breathes normally.', ar: 'قناع محكم يوصل الأكسجين بينما يتنفس المريض طبيعياً.' },
    optionRationales: [
      { en: 'Drying the airway is not the purpose of preoxygenation.', ar: 'تجفيف المجرى ليس غرض الأكسجة المسبقة.' },
      { en: 'Correct — filling the lungs with oxygen extends safe apnoea time.', ar: 'صحيح — ملء الرئتين بالأكسجين يطيل زمن انقطاع النفس الآمن.' },
      { en: 'Blood pressure control is not what preoxygenation achieves.', ar: 'ضبط ضغط الدم ليس ما تحققه الأكسجة المسبقة.' },
      { en: 'Nausea prevention comes from other drugs and measures.', ar: 'منع الغثيان يأتي من أدوية وتدابير أخرى.' },
    ],
  },
  'q-L15-005-06': {
    vignette: { en: 'After repeated laryngoscopy the view is bloodier and more swollen each time.', ar: 'بعد تنظير حنجرة متكرر تصبح الرؤية أكثر دموية وتورماً كل مرة.' },
    optionRationales: [
      { en: 'Correct — trauma, bleeding and oedema make each next attempt harder.', ar: 'صحيح — الرضح والنزف والوذمة تجعل كل محاولة تالية أصعب.' },
      { en: 'Repeated attempts reduce, not improve, the chance of success.', ar: 'المحاولات المتكررة تقلل فرصة النجاح، لا تحسنها.' },
      { en: 'Blood pressure changes are not the reason attempts are limited.', ar: 'تغيرات ضغط الدم ليست سبب تحديد المحاولات.' },
      { en: 'Airway trauma slows recovery and risks obstruction afterwards.', ar: 'رضح المجرى يبطئ التعافي ويخاطر بالانسداد بعده.' },
    ],
  },
  'q-L15-005-07': {
    vignette: { en: 'A predicted difficult airway is booked and the trolley is checked before induction.', ar: 'مجرى صعب متوقع محجوز وتُفحص العربة قبل التحريض.' },
    optionRationales: [
      { en: 'One standard blade leaves no rescue plan if it fails.', ar: 'شفرة معيارية واحدة لا تترك خطة إنقاذ إن فشلت.' },
      { en: 'Correct — video laryngoscope, bougie, supraglottic airway and surgical kit cover the rescue plan.', ar: 'صحيح — منظار فيديو وبوجي ومجرى فوق مزمار وعدة جراحية تغطي خطة الإنقاذ.' },
      { en: 'A nasal cannula cannot rescue a failed intubation.', ar: 'قنية أنفية لا تستطيع إنقاذ تنبيب فاشل.' },
      { en: 'A mask alone is not a plan for a predicted difficulty.', ar: 'قناع وحده ليس خطة لصعوبة متوقعة.' },
    ],
  },
  'q-L15-005-08': {
    vignette: { en: 'In recovery the team judges whether the tube can safely come out.', ar: 'في الإنعاش يحكم الفريق إن كان الأنبوب يستطيع الخروج بأمان.' },
    optionRationales: [
      { en: 'Deep sleep means reflexes are absent and extubation is unsafe.', ar: 'نوم عميق يعني غياب المنعكسات ونزع الأنبوب غير آمن.' },
      { en: 'Correct — obeying commands, breathing well and coughing show reflexes have returned.', ar: 'صحيح — إطاعة الأوامر والتنفس جيداً والسعال تظهر عودة المنعكسات.' },
      { en: 'Tolerating a gastric tube says nothing about airway protection.', ar: 'تحمل أنبوب معدي لا يقول شيئاً عن حماية المجرى.' },
      { en: 'Lying flat is a position, not a readiness criterion.', ar: 'الاستلقاء مسطحاً وضع، لا معيار جاهزية.' },
    ],
  },
  'q-L15-005-09': {
    vignette: { en: 'Intubation was very difficult and the patient is now recovering safely.', ar: 'كان التنبيب صعباً جداً والمريض الآن يتعافى بأمان.' },
    optionRationales: [
      { en: 'Hiding the event endangers the next anaesthetist and patient.', ar: 'إخفاء الحدث يعرض طبيب التخدير التالي والمريض للخطر.' },
      { en: 'Correct — documenting and informing the patient protects the next anaesthetic.', ar: 'صحيح — التوثيق وإعلام المريض يحميان التخدير التالي.' },
      { en: 'Quick discharge skips airway observation after a difficult intubation.', ar: 'الخروج السريع يتخطى مراقبة المجرى بعد تنبيب صعب.' },
      { en: 'Withholding analgesia punishes the patient and helps nobody.', ar: 'حجب التسكين يعاقب المريض ولا يساعد أحداً.' },
    ],
  },
  'q-L15-005-10': {
    vignette: { en: 'The nurse reviews past anaesthetic records before the operating list.', ar: 'تراجع الممرضة سجلات تخدير سابقة قبل قائمة العمليات.' },
    optionRationales: [
      { en: 'A previous easy intubation is reassuring, not a warning.', ar: 'تنبيب سهل سابق مطمئن، لا تحذير.' },
      { en: 'Correct — previous difficulty is the strongest single predictor of difficulty again.', ar: 'صحيح — صعوبة سابقة أقوى منبئ منفرد بالصعوبة مجدداً.' },
      { en: 'That past operation says little about airway anatomy.', ar: 'تلك العملية السابقة تقول القليل عن تشريح المجرى.' },
      { en: 'Childhood asthma affects breathing, not intubation anatomy.', ar: 'ربو الطفولة يؤثر في التنفس، لا تشريح التنبيب.' },
    ],
  },
  'q-L15-005-11': {
    vignette: { en: 'The bed is ramped and pillows arranged before laryngoscopy begins.', ar: 'يُرفع السرير وتُرتب الوسائد قبل بدء تنظير الحنجرة.' },
    optionRationales: [
      { en: 'Correct — ear-to-sternal-notch alignment opens the view of the glottis.', ar: 'صحيح — محاذاة الأذن لثلمة القص تفتح رؤية المزمار.' },
      { en: 'Chin on chest flexes the neck and hides the larynx.', ar: 'ذقن على صدر يثني الرقبة ويخفي الحنجرة.' },
      { en: 'Head-down positioning worsens the view and ventilation.', ar: 'وضع الرأس للأسفل يسوء الرؤية والتهوية.' },
      { en: 'Full neck flexion closes the angle the laryngoscope needs.', ar: 'ثني رقبة كامل يغلق الزاوية التي يحتاجها منظار الحنجرة.' },
    ],
  },
  'q-L15-005-12': {
    vignette: { en: 'Emergency surgery is needed for a patient with a known difficult airway.', ar: 'جراحة طارئة لازمة لمريض بمجرى صعب معروف.' },
    optionRationales: [
      { en: 'The most junior doctor alone is the riskiest pairing here.', ar: 'الطبيب الأصغر وحده هو الاقتران الأكثر خطورة هنا.' },
      { en: 'Correct — an awake or planned senior approach keeps breathing while securing the airway.', ar: 'صحيح — نهج يقظ أو مخطط بأطباء كبار يبقي التنفس أثناء تأمين المجرى.' },
      { en: 'Mask ventilation alone cannot support emergency surgery safely.', ar: 'تهوية قناع وحدها لا تستطيع دعم جراحة طارئة بأمان.' },
      { en: 'No plan in a known difficult airway invites catastrophe.', ar: 'لا خطة في مجرى صعب معروف يدعو الكارثة.' },
    ],
  },
  // quiz-NV-L15-006 — Intraoperative Roles: The Scrub Nurse
  'q-L15-006-01': {
    vignette: { en: 'Gowned and gloved, the scrub nurse stands beside the instrument trolley.', ar: 'مرتدية ومعقمة، تقف الممرضة المعقمة بجانب عربة الأدوات.' },
    optionRationales: [
      { en: 'The anaesthetic belongs to the anaesthetist, not the scrub nurse.', ar: 'التخدير يخص طبيب التخدير، لا الممرضة المعقمة.' },
      { en: 'Correct — guarding the sterile field and passing instruments is the scrub role.', ar: 'صحيح — حراسة الحقل المعقم وتمرير الأدوات هو دور المعقمة.' },
      { en: 'Booking the list is scheduling work outside theatre.', ar: 'حجز القائمة عمل جدولة خارج غرفة العمليات.' },
      { en: 'Discharge happens on the ward long after the operation.', ar: 'الخروج يحدث في الجناح بعد العملية بوقت طويل.' },
    ],
  },
  'q-L15-006-02': {
    vignette: { en: 'While gowning, a sterile glove brushes against an unsterile surface.', ar: 'أثناء الارتداء، يلامس قفاز معقم سطحاً غير معقم.' },
    optionRationales: [
      { en: 'A pack opened correctly in view remains sterile.', ar: 'رزمة فُتحت بشكل صحيح أمام النظر تبقى معقمة.' },
      { en: 'Correct — contact with unsterile material contaminates the glove immediately.', ar: 'صحيح — ملامسة مادة غير معقمة تلوث القفاز فوراً.' },
      { en: 'An instrument resting on the sterile trolley stays sterile.', ar: 'أداة مستقرة على العربة المعقمة تبقى معقمة.' },
      { en: 'A freshly placed sterile drape is part of the field.', ar: 'غطاء معقم وُضع حديثاً جزء من الحقل.' },
    ],
  },
  'q-L15-006-03': {
    vignette: { en: 'Irrigation fluid soaks through the drape beside the wound.', ar: 'سائل غسيل ينقع عبر الغطاء بجانب الجرح.' },
    optionRationales: [
      { en: 'Leaving it lets bacteria wick through the wet fabric.', ar: 'تركه يتيح للبكتيريا النفاذ عبر القماش المبلل.' },
      { en: 'Correct — moisture wicks bacteria through, so the drape is replaced.', ar: 'صحيح — الرطوبة تنفذ البكتيريا عبره، لذا يُستبدل الغطاء.' },
      { en: 'Drying does not restore a barrier already struck through.', ar: 'التجفيف لا يستعيد حاجزاً اختُرق أصلاً.' },
      { en: 'Another wet drape adds more strike-through, not protection.', ar: 'غطاء مبلل آخر يضيف مزيداً من الاختراق، لا حماية.' },
    ],
  },
  'q-L15-006-04': {
    vignette: { en: 'Swabs and instruments are counted aloud with the circulating nurse.', ar: 'تُعد المسحات والأدوات بصوت مسموع مع الممرضة الدوارة.' },
    optionRationales: [
      { en: 'One final count discovers a retained item too late.', ar: 'عد أخير واحد يكشف عنصراً محتجزاً متأخراً جداً.' },
      { en: 'Correct — each count point covers a stage where items could be left behind.', ar: 'صحيح — كل نقطة عد تغطي مرحلة قد تُترك فيها عناصر خلفاً.' },
      { en: 'Counts are mandatory safety checks, not surgeon preference.', ar: 'العد فحوص سلامة إلزامية، لا تفضيل جراح.' },
      { en: 'After the patient leaves, a missing swab means another operation.', ar: 'بعد مغادرة المريض، مسحة مفقودة تعني عملية أخرى.' },
    ],
  },
  'q-L15-006-05': {
    vignette: { en: 'Skin closure begins and the swab count does not reconcile.', ar: 'يبدأ إغلاق الجلد وعد المسحات لا يتطابق.' },
    optionRationales: [
      { en: 'Closing over a missing swab causes severe complications.', ar: 'الإغلاق فوق مسحة مفقودة يسبب مضاعفات شديدة.' },
      { en: 'Correct — closure stops until the discrepancy resolves, with X-ray if needed.', ar: 'صحيح — يتوقف الإغلاق حتى يُحل التباين، بأشعة إن لزم.' },
      { en: 'Falsifying the count hides a retained swab inside the patient.', ar: 'تزوير العد يخفي مسحة محتجزاً داخل المريض.' },
      { en: 'The anaesthetised patient cannot account for a missing swab.', ar: 'المريض المخدر لا يستطيع تفسير مسحة مفقودة.' },
    ],
  },
  'q-L15-006-06': {
    vignette: { en: 'Waiting for the next instrument, the scrub nurse holds position at the trolley.', ar: 'بانتظار الأداة التالية، تحافظ الممرضة المعقمة على وضعها عند العربة.' },
    optionRationales: [
      { en: 'Hands at the sides drop below the sterile field boundary.', ar: 'أيدٍ عند الجوانب تنزل دون حد الحقل المعقم.' },
      { en: 'Correct — above waist level and in view keeps hands within the sterile field.', ar: 'صحيح — فوق مستوى الخصر وأمام النظر يبقي الأيدي داخل الحقل المعقم.' },
      { en: 'Pockets are unsterile and contaminate sterile gloves.', ar: 'الجيوب غير معقمة وتلوث القفازات المعقمة.' },
      { en: 'Below the trolley is outside the sterile field entirely.', ar: 'أسفل العربة خارج الحقل المعقم تماماً.' },
    ],
  },
  'q-L15-006-07': {
    vignette: { en: 'The surgeon reaches out and the next instrument is already in hand.', ar: 'يمد الجراح يده والأداة التالية في اليد أصلاً.' },
    optionRationales: [
      { en: 'Waiting to be asked slows the operation and breaks flow.', ar: 'انتظار الطلب يبطئ العملية ويكسر الانسياب.' },
      { en: 'Correct — knowing the steps and preparing ahead shortens operating time.', ar: 'صحيح — معرفة الخطوات والتحضير مسبقاً يقصران زمن العملية.' },
      { en: 'Chatter distracts; anticipation is about readiness, not talk.', ar: 'الثرثرة تشتت؛ والتوقع عن الجاهزية، لا الكلام.' },
      { en: 'Leaving theatre abandons the sterile field and surgeon.', ar: 'مغادرة غرفة العمليات تتخلى عن الحقل المعقم والجراح.' },
    ],
  },
  'q-L15-006-08': {
    vignette: { en: 'A syringe label does not match what the scrub nurse saw drawn up.', ar: 'ملصق محقنة لا يطابق ما رأت الممرضة المعقمة سحبه.' },
    optionRationales: [
      { en: 'Using it risks giving the wrong drug to the patient.', ar: 'استخدامها يخاطر بإعطاء دواء خاطئ للمريض.' },
      { en: 'Correct — stopping and telling the team prevents a medication error.', ar: 'صحيح — التوقف وإخبار الفريق يمنع خطأ دوائياً.' },
      { en: 'Quiet relabelling guesses at contents and hides the error.', ar: 'إعادة ملصق بهدوء تخمن المحتوى وتخفي الخطأ.' },
      { en: 'Silent disposal leaves the team unaware of a system fault.', ar: 'التخلص الصامت يترك الفريق غير واعٍ بخلل نظام.' },
    ],
  },
  'q-L15-006-09': {
    vignette: { en: 'An unscrubbed colleague reaches across the trolley for a chart.', ar: 'زميل غير معقم يمد يده عبر العربة نحو ملف.' },
    optionRationales: [
      { en: 'Leaning over sheds skin flora onto the sterile field.', ar: 'الانحناء فوقه ينثر فلورا جلد على الحقل المعقم.' },
      { en: 'Correct — distance and never reaching across protect the field from contamination.', ar: 'صحيح — البعد وعدم المد عبره أبداً يحميان الحقل من التلوث.' },
      { en: 'Sharing instruments between sterile and unsterile hands contaminates them.', ar: 'مشاركة أدوات بين أيدٍ معقمة وغير معقمة تلوثها.' },
      { en: 'Opening packs over the field drops contaminants onto it.', ar: 'فتح رزم فوق الحقل يسقط ملوثات عليه.' },
    ],
  },
  'q-L15-006-10': {
    vignette: { en: 'Both nurses sign the count record before the patient leaves theatre.', ar: 'توقع الممرضتان سجل العد قبل مغادرة المريض غرفة العمليات.' },
    optionRationales: [
      { en: 'Signatures are accountability, never mere decoration.', ar: 'التواقيع مساءلة، أبداً ليست مجرد زينة.' },
      { en: 'Correct — named responsibility makes this safety check real and auditable.', ar: 'صحيح — مسؤولية مسماة تجعل فحص السلامة هذا حقيقياً وقابلاً للتدقيق.' },
      { en: 'Billing uses procedure codes, not count signatures.', ar: 'الفوترة تستخدم رموز إجراءات، لا تواقيع عد.' },
      { en: 'Signing takes moments and does not shorten surgery.', ar: 'التوقيع يأخذ لحظات ولا يقصر الجراحة.' },
    ],
  },
  'q-L15-006-11': {
    vignette: { en: 'The wristband name does not match the operating list name.', ar: 'اسم سوار المعصم لا يطابق اسم قائمة العمليات.' },
    optionRationales: [
      { en: 'Proceeding risks operating on the wrong patient entirely.', ar: 'المضي يخاطر بعملية على المريض الخاطئ تماماً.' },
      { en: 'Correct — an identity discrepancy is a stop-the-line event for the whole team.', ar: 'صحيح — تباين هوية حدث إيقاف خط للفريق كله.' },
      { en: 'Changing the band destroys the evidence of the mismatch.', ar: 'تغيير السوار يدمر دليل عدم التطابق.' },
      { en: 'Family confirmation later cannot undo a wrong-patient operation.', ar: 'تأكيد عائلة لاحقاً لا يلغي عملية مريض خاطئ.' },
    ],
  },
  'q-L15-006-12': {
    vignette: { en: 'A scalpel needs to pass between scrub nurse and surgeon repeatedly.', ar: 'مشرط يحتاج المرور بين الممرضة المعقمة والجراح مراراً.' },
    optionRationales: [
      { en: 'Hand-to-hand sharps cause needlestick injuries to both people.', ar: 'أدوات حادة يداً ليد تسبب إصابات وخز لكلا الشخصين.' },
      { en: 'Correct — a neutral zone or tray lets sharps pass without hand contact.', ar: 'صحيح — منطقة محايدة أو صينية تتيح مرور الحادة دون تماس يد.' },
      { en: 'Recapping needles is a classic cause of needlestick injury.', ar: 'إعادة غطاء الإبر سبب كلاسيكي لإصابة وخز.' },
      { en: 'Sharps hidden on drapes injure hands reaching blindly.', ar: 'حادة مخفية على الأغطية تجرح أيدياً تمد بعمى.' },
    ],
  },
  // quiz-NV-L15-007 — Intraoperative Roles: The Circulating Nurse
  'q-L15-007-01': {
    vignette: { en: 'One nurse moves freely around theatre fetching equipment and documenting.', ar: 'ممرضة واحدة تتحرك بحرية حول غرفة العمليات تجلب معدات وتوثق.' },
    optionRationales: [
      { en: 'Inside the sterile field is the scrub nurse territory.', ar: 'داخل الحقل المعقم منطقة الممرضة المعقمة.' },
      { en: 'Correct — the circulating role is unsterile by design so it can run the room.', ar: 'صحيح — الدور الدوار غير معقم بالتصميم ليدير الغرفة.' },
      { en: 'Recovery is a later stage, not the circulating role.', ar: 'الإنعاش مرحلة لاحقة، لا الدور الدوار.' },
      { en: 'Ward care resumes after theatre, not during it.', ar: 'رعاية الجناح تستأنف بعد غرفة العمليات، لا أثناءها.' },
    ],
  },
  'q-L15-007-02': {
    vignette: { en: 'Before incision the patient is positioned, padded and counted in.', ar: 'قبل الشق يوضع المريض ويُحشى ويُعد للداخل.' },
    optionRationales: [
      { en: 'Passing instruments belongs to the scrubbed nurse at the field.', ar: 'تمرير الأدوات يخص الممرضة المعقمة عند الحقل.' },
      { en: 'Correct — positioning and counting with the scrub nurse are circulating duties.', ar: 'صحيح — الوضع والعد مع الممرضة المعقمة واجبات دوارة.' },
      { en: 'Administering anaesthesia belongs to the anaesthetist.', ar: 'إعطاء التخدير يخص طبيب التخدير.' },
      { en: 'Closing the wound is surgical work at the sterile field.', ar: 'إغلاق الجرح عمل جراحي عند الحقل المعقم.' },
    ],
  },
  'q-L15-007-03': {
    vignette: { en: 'An anaesthetised patient arm rests on an arm board for abdominal surgery.', ar: 'ذراع مريض مخدر تستقر على لوح ذراع لجراحة بطن.' },
    optionRationales: [
      { en: 'Hyperabduction stretches the brachial plexus and weakens the arm.', ar: 'الإبعاد المفرط يشد الضفيرة العضدية ويضعف الذراع.' },
      { en: 'Correct — keeping abduction within the stated limit protects the plexus.', ar: 'صحيح — إبقاء الإبعاد ضمن الحد المذكور يحمي الضفيرة.' },
      { en: 'Arms overhead stretch nerves and compromise circulation.', ar: 'أذرع فوق الرأس تشد الأعصاب وتضعف الدورة.' },
      { en: 'An arm under the body suffers pressure and ischaemia.', ar: 'ذراع تحت الجسم تعاني ضغطاً ونقص تروية.' },
    ],
  },
  'q-L15-007-04': {
    vignette: { en: 'After induction the patient eyelids stay slightly open on the table.', ar: 'بعد التحريض تبقى جفنا المريض مفتوحين قليلاً على الطاولة.' },
    optionRationales: [
      { en: 'Open eyes dry out without a blink reflex to protect them.', ar: 'عيون مفتوحة تجف دون منعكس رمش يحميها.' },
      { en: 'Correct — closed, padded eyes prevent corneal drying and abrasion.', ar: 'صحيح — عيون مغلقة محشوة تمنع جفاف القرنية وسحجها.' },
      { en: 'Taping eyes open guarantees exposure injury during surgery.', ar: 'لصق العيون مفتوحة يضمن إصابة تعرض أثناء الجراحة.' },
      { en: 'A wet swab alone neither closes nor protects the cornea.', ar: 'مسحة مبللة وحدها لا تغلق القرنية ولا تحميها.' },
    ],
  },
  'q-L15-007-05': {
    vignette: { en: 'A tissue specimen is handed off the sterile field to the circulating nurse.', ar: 'عينة نسيج تُسلم من الحقل المعقم للممرضة الدوارة.' },
    optionRationales: [
      { en: 'Labelling before surgery invites the wrong label entirely.', ar: 'الملصق قبل الجراحة يدعو الملصق الخاطئ تماماً.' },
      { en: 'Correct — immediate bedside labelling with identifiers prevents specimen mix-ups.', ar: 'صحيح — ملصق فوري بجانب السرير بمعرفات يمنع خلط العينات.' },
      { en: 'By shift end, memory of which specimen is whose has faded.', ar: 'بحلول نهاية الوردية، ذاكرة أي عينة لمن تلاشت.' },
      { en: 'The laboratory cannot identify an unlabelled specimen safely.', ar: 'المختبر لا يستطيع تعريف عينة بلا ملصق بأمان.' },
    ],
  },
  'q-L15-007-06': {
    vignette: { en: 'A tray of pre-labelled pots waits ready before the list begins.', ar: 'صينية أوعية ملصقة مسبقاً تنتظر جاهزة قبل بدء القائمة.' },
    optionRationales: [
      { en: 'Wasted labels are trivial beside a wrong-patient result.', ar: 'ملصقات مهدورة تافهة بجانب نتيجة مريض خاطئ.' },
      { en: 'Correct — advance labels get applied to whatever specimen comes next.', ar: 'صحيح — ملصقات مسبقة تُلصق على أي عينة تأتي تالياً.' },
      { en: 'Pre-labelling saves time, which is exactly its danger.', ar: 'الملصق المسبق يوفر وقتاً، وهو بالضبط خطره.' },
      { en: 'Supplier rules are not why the practice is unsafe.', ar: 'قواعد مورد ليست سبب عدم أمان الممارسة.' },
    ],
  },
  'q-L15-007-07': {
    vignette: { en: 'Staff keep entering and leaving theatre during a joint replacement.', ar: 'يواصل الطاقم الدخول والخروج من غرفة العمليات أثناء استبدال مفصل.' },
    optionRationales: [
      { en: 'Open doors stir airborne organisms toward the wound.', ar: 'أبواب مفتوحة تثير كائنات محمولة جواً نحو الجرح.' },
      { en: 'Correct — limiting traffic and closed doors keep airborne contamination down.', ar: 'صحيح — تحديد الحركة وأبواب مغلقة تبقي التلوث المحمول جواً منخفضاً.' },
      { en: 'More people shed more skin flora into theatre air.', ar: 'أشخاص أكثر ينثرون فلورا جلد أكثر في هواء غرفة العمليات.' },
      { en: 'Removing caps exposes hair flora above the sterile field.', ar: 'إزالة القبعات تعرض فلورا شعر فوق الحقل المعقم.' },
    ],
  },
  'q-L15-007-08': {
    vignette: { en: 'A long operation leaves the patient cold despite theatre heating.', ar: 'عملية طويلة تترك المريض بارداً رغم تدفئة غرفة العمليات.' },
    optionRationales: [
      { en: 'Correct — hypothermia raises infection, bleeding and cardiac event risk.', ar: 'صحيح — انخفاض الحرارة يرفع خطر العدوى والنزف وأحداث القلب.' },
      { en: 'Comfort matters, but the harms go far beyond it.', ar: 'الراحة تهم، لكن الأضرار تتجاوزها بكثير.' },
      { en: 'Cold patients heal worse and bleed more, not insignificantly.', ar: 'مرضى باردون يشفون أسوأ وينزفون أكثر، لا بلا أهمية.' },
      { en: 'Shivering is one sign; the deeper risks are systemic.', ar: 'الرعشة علامة واحدة؛ والمخاطر الأعمق جهازية.' },
    ],
  },
  'q-L15-007-09': {
    vignette: { en: 'A limb tourniquet is inflated and the circulating nurse starts the record.', ar: 'يُنفخ رباط ضاغط لطرف وتبدأ الممرضة الدوارة السجل.' },
    optionRationales: [
      { en: 'Billing never justifies tourniquet time documentation.', ar: 'الفوترة لا تبرر أبداً توثيق زمن الرباط الضاغط.' },
      { en: 'Correct — recorded times guard against ischaemic nerve and muscle injury.', ar: 'صحيح — أزمنة مسجلة تحرس ضد إصابة عصب وعضلة نقص تروية.' },
      { en: 'Tourniquet timing is a mandatory safety record.', ar: 'توقيت الرباط الضاغط سجل سلامة إلزامي.' },
      { en: 'Records protect the limb, not surgeon preference.', ar: 'السجلات تحمي الطرف، لا تفضيل الجراح.' },
    ],
  },
  'q-L15-007-10': {
    vignette: { en: 'A colleague returns toward theatre having removed their cap outside.', ar: 'زميل يعود نحو غرفة العمليات بعد إزالة قبعته خارجاً.' },
    optionRationales: [
      { en: 'Ignoring it lets hair flora contaminate the theatre air.', ar: 'تجاهله يتيح لفلورا الشعر تلوث هواء غرفة العمليات.' },
      { en: 'Correct — immediate respectful correction protects the patient now.', ar: 'صحيح — تصحيح فوري محترم يحمي المريض الآن.' },
      { en: 'Reporting afterwards does not undo contamination already shed.', ar: 'الإبلاغ بعده لا يلغي تلوثاً نُثر أصلاً.' },
      { en: 'Closing the door still admits an uncapped colleague.', ar: 'إغلاق الباب ما زال يدخل زميلاً بلا قبعة.' },
    ],
  },
  'q-L15-007-11': {
    vignette: { en: 'The anaesthetised patient cannot speak, move or protect their dignity.', ar: 'المريض المخدر لا يستطيع الكلام أو الحركة أو حماية كرامته.' },
    optionRationales: [
      { en: 'Correct — the circulating nurse speaks for interests the patient cannot voice.', ar: 'صحيح — الممرضة الدوارة تتكلم عن مصالح لا يستطيع المريض التعبير عنها.' },
      { en: 'Deciding the operation belongs to surgeon and patient consent.', ar: 'قرار العملية يخص الجراح وموافقة المريض.' },
      { en: 'Consent is signed by the patient, never the nurse.', ar: 'الموافقة يوقعها المريض، أبداً لا الممرضة.' },
      { en: 'Billing the insurer is administration, not advocacy.', ar: 'فوترة المؤمن إدارة، لا مناصرة.' },
    ],
  },
  'q-L15-007-12': {
    vignette: { en: 'A prosthetic joint is implanted and its packaging kept for records.', ar: 'يُزرع مفصل صناعي ويُحتفظ بتغليفه للسجلات.' },
    optionRationales: [
      { en: 'Brand colour cannot trace a recalled implant years later.', ar: 'لون علامة لا يستطيع تتبع زرعة مستدعاة بعد سنوات.' },
      { en: 'Correct — type, lot and serial numbers make the implant traceable.', ar: 'صحيح — النوع ورقم الدفعة والتسلسلي يجعلان الزرعة قابلة للتتبع.' },
      { en: 'Surgeon preference alone identifies no specific device.', ar: 'تفضيل جراح وحده لا يعرف جهازاً محدداً.' },
      { en: 'Recording nothing breaks traceability for recalls and complications.', ar: 'تسجيل لا شيء يكسر التتبع للاستدعاءات والمضاعفات.' },
    ],
  },
  // quiz-NV-L15-008 — Surgical Site Infection Prevention: Asepsis and the Surgical Safety Checklist
  'q-L15-008-01': {
    vignette: { en: 'A wound infection grows organisms that normally live on skin.', ar: 'عدوى جرح تنمو كائنات تعيش طبيعياً على الجلد.' },
    optionRationales: [
      { en: 'Surgeon hands matter, but they are not the only source.', ar: 'أيدي الجراح تهم، لكنها ليست المصدر الوحيد.' },
      { en: 'Correct — the patient own flora plus team hands and environment seed most infections.', ar: 'صحيح — فلورا المريض نفسه مع أيدي الفريق والبيئة تزرع معظم العدوى.' },
      { en: 'Sterile dressings protect the wound rather than infecting it.', ar: 'ضمادات معقمة تحمي الجرح بدلاً من إعدائه.' },
      { en: 'Anaesthetic gas does not carry skin organisms to wounds.', ar: 'غاز التخدير لا يحمل كائنات جلد للجروح.' },
    ],
  },
  'q-L15-008-02': {
    vignette: { en: 'The prophylactic antibiotic is drawn up as the patient is prepared.', ar: 'يُسحب المضاد الوقائي بينما يُحضر المريض.' },
    optionRationales: [
      { en: 'Given the night before, levels have fallen by incision.', ar: 'معطى الليلة السابقة، المستويات انخفضت بحلول الشق.' },
      { en: 'Correct — tissue levels must be adequate at the moment of incision.', ar: 'صحيح — مستويات الأنسجة يجب أن تكون كافية لحظة الشق.' },
      { en: 'After closure, contamination has already entered the wound.', ar: 'بعد الإغلاق، التلوث دخل الجرح أصلاً.' },
      { en: 'A long course adds resistance without extra protection.', ar: 'دورة طويلة تضيف مقاومة دون حماية إضافية.' },
    ],
  },
  'q-L15-008-03': {
    vignette: { en: 'The chart shows prophylaxis continuing day after day after surgery.', ar: 'يظهر الملف وقاية مستمرة يوماً بعد يوم بعد الجراحة.' },
    optionRationales: [
      { en: 'Correct — stopping within the stated window avoids resistance and gut infection risk.', ar: 'صحيح — الإيقاف ضمن النافذة المذكورة يتجنب المقاومة وخطر عدوى الأمعاء.' },
      { en: 'That duration is treatment length, not prophylaxis.', ar: 'تلك المدة طول علاج، لا وقاية.' },
      { en: 'That long course breeds resistance with no added benefit.', ar: 'تلك الدورة الطويلة تولد مقاومة بلا فائدة مضافة.' },
      { en: 'Until discharge ties antibiotics to stay, not evidence.', ar: 'حتى الخروج يربط المضادات بالإقامة، لا بالدليل.' },
    ],
  },
  'q-L15-008-04': {
    vignette: { en: 'The team reviews which single habit prevents most wound infections.', ar: 'يراجع الفريق أي عادة واحدة تمنع معظم عدوى الجروح.' },
    optionRationales: [
      { en: 'Longer courses add harm without reducing infection further.', ar: 'دورات أطول تضيف ضرراً دون تقليل عدوى أكثر.' },
      { en: 'Correct — hand hygiene and aseptic technique carry the strongest evidence.', ar: 'صحيح — نظافة الأيدي وتقنية التعقيم تحملان أقوى دليل.' },
      { en: 'Extra drapes cannot compensate for contaminated hands.', ar: 'أغطية إضافية لا تعوض أيدياً ملوثة.' },
      { en: 'Theatre lighting levels do not change infection rates.', ar: 'مستويات إضاءة غرفة العمليات لا تغير معدلات العدوى.' },
    ],
  },
  'q-L15-008-05': {
    vignette: { en: 'Fluid darkens the drape and reaches the outer surface beside the wound.', ar: 'سائل يغمق الغطاء ويصل السطح الخارجي بجانب الجرح.' },
    optionRationales: [
      { en: 'A struck-through drape has lost its sterile barrier.', ar: 'غطاء مخترق فقد حاجزه المعقم.' },
      { en: 'Correct — moisture passing through carries bacteria and contaminates the field.', ar: 'صحيح — رطوبة نافذة عبره تحمل بكتيريا وتلوث الحقل.' },
      { en: 'Size is irrelevant once fluid has struck through.', ar: 'الحجم غير مرتبط بمجرد نفاذ السائل عبره.' },
      { en: 'Disposable or not, strike-through means contamination.', ar: 'قابل للرمي أم لا، الاختراق يعني تلوثاً.' },
    ],
  },
  'q-L15-008-06': {
    vignette: { en: 'Skin antiseptic is applied and the team waits before draping.', ar: 'يُطبق مطهر جلد وينتظر الفريق قبل التغطية.' },
    optionRationales: [
      { en: 'Wiping it off removes antisepsis before it can act.', ar: 'مسحه يزيل التطهير قبل أن يستطيع العمل.' },
      { en: 'Correct — complete drying maximises effect and prevents pooling burns.', ar: 'صحيح — تجفيف كامل يعظم الأثر ويمنع حروق التجمع.' },
      { en: 'Diluting weakens the antiseptic below effective strength.', ar: 'التخفيف يضعف المطهر دون قوة فعالة.' },
      { en: 'Wet antiseptic under drapes pools and can burn with diathermy.', ar: 'مطهر مبلل تحت الأغطية يتجمع وقد يحرق مع الكي.' },
    ],
  },
  'q-L15-008-07': {
    vignette: { en: 'Preassessment flags one patient whose wound healing is likely impaired.', ar: 'التقييم المسبق يرصد مريضاً واحداً شفاء جرحه محتمل الضعف.' },
    optionRationales: [
      { en: 'Controlled blood pressure does not impair wound defence.', ar: 'ضغط دم مضبوط لا يضعف دفاع الجرح.' },
      { en: 'Correct — high glucose impairs neutrophil function and healing.', ar: 'صحيح — جلوكوز عالٍ يضعف وظيفة العدلات والشفاء.' },
      { en: 'Mild anxiety does not seed surgical site infection.', ar: 'قلق خفيف لا يزرع عدوى موقع جراحي.' },
      { en: 'Wearing glasses has no link to wound infection.', ar: 'لبس نظارة بلا صلة بعدوى جرح.' },
    ],
  },
  'q-L15-008-08': {
    vignette: { en: 'Before incision the whole team stops and speaks the checks aloud.', ar: 'قبل الشق يتوقف الفريق كله وينطق الفحوص بصوت مسموع.' },
    optionRationales: [
      { en: 'The rota is staffing administration, not a safety pause.', ar: 'الجدول إدارة توظيف، لا توقف سلامة.' },
      { en: 'Correct — patient, procedure, site, imaging, antibiotics and equipment are confirmed.', ar: 'صحيح — المريض والإجراء والموقع والتصوير والمضادات والمعدات تُؤكد.' },
      { en: 'Billing codes never prevent wrong-site surgery.', ar: 'رموز فوترة لا تمنع أبداً جراحة موقع خاطئ.' },
      { en: 'Visiting hours are ward information, not theatre safety.', ar: 'ساعات زيارة معلومات جناح، لا سلامة غرفة عمليات.' },
    ],
  },
  'q-L15-008-09': {
    vignette: { en: 'Sharp bone fragments and heavy bleeding are expected in this case.', ar: 'شظايا عظم حادة ونزف غزير متوقعان في هذه الحالة.' },
    optionRationales: [
      { en: 'Minor cases carry low perforation risk for routine double-gloving.', ar: 'حالات بسيطة تحمل خطر ثقب منخفض لقفاز مزدوج روتيني.' },
      { en: 'Correct — double-gloving cuts perforation and blood exposure in high-risk cases.', ar: 'صحيح — قفاز مزدوج يقطع الثقب والتعرض للدم في حالات عالية الخطر.' },
      { en: 'Cases without instruments have no sharps risk to guard.', ar: 'حالات بلا أدوات بلا خطر حادة لحراسته.' },
      { en: 'Never ignores proven protection where risk is highest.', ar: 'أبداً يتجاهل حماية مثبتة حيث الخطر أعلى.' },
    ],
  },
  'q-L15-008-10': {
    vignette: { en: 'Incision is made and the nurse realises prophylaxis was never given.', ar: 'يُعمل الشق وتدرك الممرضة أن الوقاية لم تُعطَ أبداً.' },
    optionRationales: [
      { en: 'Silence leaves the wound unprotected and the record false.', ar: 'الصمت يترك الجرح بلا حماية والسجل زائفاً.' },
      { en: 'Correct — telling the team and giving it promptly, documenting delay, still helps.', ar: 'صحيح — إخبار الفريق وإعطاؤه فوراً مع توثيق التأخير ما زال يساعد.' },
      { en: 'Waiting until closure misses the contamination window entirely.', ar: 'الانتظار حتى الإغلاق يفوّت نافذة التلوث تماماً.' },
      { en: 'Doubling later adds toxicity without restoring timing.', ar: 'المضاعفة لاحقاً تضيف سمية دون استعادة التوقيت.' },
    ],
  },
  'q-L15-008-11': {
    vignette: { en: 'Irrigation splashes the field during a long abdominal operation.', ar: 'غسيل يرش الحقل أثناء عملية بطن طويلة.' },
    optionRationales: [
      { en: 'Reaching across sheds contaminants onto the sterile field.', ar: 'المد عبره ينثر ملوثات على الحقل المعقم.' },
      { en: 'Correct — a dry field with wet drapes replaced blocks strike-through contamination.', ar: 'صحيح — حقل جاف مع استبدال أغطية مبللة يحجب تلوث الاختراق.' },
      { en: 'Unsterile scissors carry organisms straight into the wound.', ar: 'مقص غير معقم يحمل كائنات مباشرة داخل الجرح.' },
      { en: 'Leaning over the trolley sheds skin flora onto instruments.', ar: 'الانحناء فوق العربة ينثر فلورا جلد على الأدوات.' },
    ],
  },
  'q-L15-008-12': {
    vignette: { en: 'A patient awaiting elective joint surgery has an untreated urinary infection.', ar: 'مريض بانتظار جراحة مفصل اختيارية لديه عدوى بولية غير معالجة.' },
    optionRationales: [
      { en: 'Cost is not why remote infection delays elective surgery.', ar: 'التكلفة ليست سبب تأخير عدوى بعيدة لجراحة اختيارية.' },
      { en: 'Correct — bacteria from a remote site can seed the fresh wound or implant.', ar: 'صحيح — بكتيريا من موقع بعيد قد تزرع الجرح الطازج أو الزرعة.' },
      { en: 'List delay is a consequence, not the clinical reason.', ar: 'تأخير القائمة نتيجة، لا السبب السريري.' },
      { en: 'The danger is wound seeding, beyond anaesthetic effects.', ar: 'الخطر زرع جرح، بما يتجاوز آثار التخدير.' },
    ],
  },
  // quiz-NV-L15-009 — The Post-Anaesthesia Care Unit: Assessment and Recovery Criteria
  'q-L15-009-01': {
    vignette: { en: 'A drowsy patient arrives in recovery with oxygen and monitors attached.', ar: 'يصل مريض نعسان للإنعاش مع أكسجين ومراقبات ملصقة.' },
    optionRationales: [
      { en: 'Pain and wound checks never outrank a threatened airway.', ar: 'فحوص ألم وجرح لا تتفوق أبداً على مجرى مهدد.' },
      { en: 'Correct — airway, breathing and circulation first catch life threats early.', ar: 'صحيح — مجرى وتنفس ودورة أولاً تلتقط تهديدات حياة مبكراً.' },
      { en: 'Documentation while the airway obstructs endangers the patient.', ar: 'توثيق بينما المجرى مسدود يعرض المريض للخطر.' },
      { en: 'One measurement misses airway and breathing deterioration.', ar: 'قياس واحد يفوّت تدهور مجرى وتنفس.' },
    ],
  },
  'q-L15-009-02': {
    vignette: { en: 'A harsh crowing sound comes from a recovering patient throat.', ar: 'صوت صياح خشن يأتي من حلق مريض يتعافى.' },
    optionRationales: [
      { en: 'Bronchospasm wheezes from lower airways, not stridor.', ar: 'تشنج قصبات يصفّر من مجارٍ سفلية، لا صرير.' },
      { en: 'Correct — stridor signals laryngospasm needing immediate help and positive pressure.', ar: 'صحيح — صرير يشير لتشنج حنجرة يحتاج مساعدة فورية وضغطاً إيجابياً.' },
      { en: 'Embolism causes breathlessness and hypoxia, not stridor.', ar: 'انصمام يسبب ضيق نفس ونقص أكسجة، لا صريراً.' },
      { en: 'Stridor is never a normal recovery breathing sound.', ar: 'الصرير أبداً ليس صوت تنفس إفاقة طبيعياً.' },
    ],
  },
  'q-L15-009-03': {
    vignette: { en: 'After opioid analgesia the breathing slows while saturation still looks fine.', ar: 'بعد تسكين أفيوني يبطأ التنفس بينما التشبع ما زال يبدو جيداً.' },
    optionRationales: [
      { en: 'Cyanosis is a late sign after hypoventilation is advanced.', ar: 'ازرقاق علامة متأخرة بعد تقدم نقص التهوية.' },
      { en: 'Correct — rising carbon dioxide and falling rate appear before desaturation.', ar: 'صحيح — ثاني أكسيد كربون صاعد ومعدل متناقص يظهران قبل نقص التشبع.' },
      { en: 'Blood pressure rise is not the early opioid warning.', ar: 'ارتفاع ضغط دم ليس تحذير أفيون مبكراً.' },
      { en: 'Bradycardia comes later than respiratory slowing.', ar: 'بطء قلب يأتي بعد بطء التنفس.' },
    ],
  },
  'q-L15-009-04': {
    vignette: { en: 'The drain bottle fills rapidly with fresh blood and pulse climbs.', ar: 'زجاجة التصريف تمتلئ سريعاً بدم طازج والنبض يصعد.' },
    optionRationales: [
      { en: 'Waiting lets postoperative haemorrhage progress to shock.', ar: 'الانتظار يتيح لنزف ما بعد جراحة التقدم لصدمة.' },
      { en: 'Correct — rapid bloody drainage with tachycardia is bleeding until proven otherwise.', ar: 'صحيح — تصريف دموي سريع مع تسارع قلب نزف حتى يثبت العكس.' },
      { en: 'Clamping hides blood loss inside the patient silently.', ar: 'المشبك يخفي فقد دم داخل المريض بصمت.' },
      { en: 'Analgesia does not treat or report haemorrhage.', ar: 'التسكين لا يعالج النزف ولا يبلغ عنه.' },
    ],
  },
  'q-L15-009-05': {
    vignette: { en: 'The ward bed is ready and recovery judges discharge readiness.', ar: 'سرير الجناح جاهز والإنعاش يحكم جاهزية الخروج.' },
    optionRationales: [
      { en: 'Sleep may mean residual anaesthesia and an unsafe airway.', ar: 'نوم قد يعني تخديراً متبقياً ومجرى غير آمن.' },
      { en: 'Correct — stable signs, patent airway and adequate oxygenation define safe discharge.', ar: 'صحيح — علامات مستقرة ومجرى مفتوح وأكسجة كافية تعرّف خروجاً آمناً.' },
      { en: 'Family wishes cannot override physiological discharge criteria.', ar: 'رغبات عائلة لا تستطيع تجاوز معايير خروج فسيولوجية.' },
      { en: 'Eating is neither required nor safe straight after anaesthesia.', ar: 'الأكل ليس مطلوباً ولا آمناً مباشرة بعد التخدير.' },
    ],
  },
  'q-L15-009-06': {
    vignette: { en: 'The recovery nurse scores the patient before transfer to the ward.', ar: 'تسجل ممرضة الإنعاش درجة المريض قبل النقل للجناح.' },
    optionRationales: [
      { en: 'Surgical complexity is scored elsewhere, not by Aldrete.', ar: 'تعقيد جراحي يُسجل في مكان آخر، لا بألدريت.' },
      { en: 'Correct — activity, breathing, circulation, consciousness and oxygenation set the threshold.', ar: 'صحيح — نشاط وتنفس ودورة ووعي وأكسجة تحدد العتبة.' },
      { en: 'Pain is assessed separately from the Aldrete components.', ar: 'الألم يُقيّم منفصلاً عن مكونات ألدريت.' },
      { en: 'Wound size plays no part in recovery scoring.', ar: 'حجم جرح لا دور له في تسجيل إفاقة.' },
    ],
  },
  'q-L15-009-07': {
    vignette: { en: 'A patient guards the wound, breathes shallowly and refuses to move.', ar: 'مريض يحمي الجرح ويتنفس سطحياً ويرفض الحركة.' },
    optionRationales: [
      { en: 'Correct — pain drives tachycardia, shallow breathing and delayed mobilisation.', ar: 'صحيح — الألم يدفع تسارع قلب وتنفساً سطحياً وتحريكاً مؤجلاً.' },
      { en: 'Unrelieved pain delays recovery rather than speeding it.', ar: 'ألم غير مخفف يؤخر التعافي بدلاً من تسريعه.' },
      { en: 'Pain raises sympathetic tone and usually blood pressure.', ar: 'الألم يرفع التوتر الودي وضغط الدم عادة.' },
      { en: 'Pain is physiological stress with measurable body effects.', ar: 'الألم إجهاد فسيولوجي بآثار جسم قابلة للقياس.' },
    ],
  },
  'q-L15-009-08': {
    vignette: { en: 'A sedated patient retches soon after arriving in recovery.', ar: 'مريض مهدأ يتقيأ جافاً بعد وصوله الإنعاش بقليل.' },
    optionRationales: [
      { en: 'Correct — vomiting while sedated risks aspiration and stresses the wound.', ar: 'صحيح — قيء أثناء تهدئة يخاطر بالاستنشاق ويجهد الجرح.' },
      { en: 'Glucose rise is not the danger vomiting creates.', ar: 'ارتفاع جلوكوز ليس الخطر الذي يخلقه القيء.' },
      { en: 'Bradycardia is not the main vomiting risk here.', ar: 'بطء قلب ليس خطر قيء رئيسياً هنا.' },
      { en: 'Excess urine has no link to postoperative vomiting.', ar: 'بول زائد بلا صلة بقيء ما بعد جراحة.' },
    ],
  },
  'q-L15-009-09': {
    vignette: { en: 'A recovering patient thrashes, confused and pulling at lines.', ar: 'مريض يتعافى يتخبط مرتبكاً ويشد الخطوط.' },
    optionRationales: [
      { en: 'Restraint without assessment misses hypoxia or a full bladder.', ar: 'تقييد دون تقييم يفوّت نقص أكسجة أو مثانة ممتلئة.' },
      { en: 'Correct — oxygenation, pain, pressure, glucose and bladder explain most agitation.', ar: 'صحيح — أكسجة وألم وضغط وجلوكوز ومثانة تفسر معظم الهياج.' },
      { en: 'Sedation before assessment can mask hypoxia dangerously.', ar: 'تهدئة قبل تقييم قد تخفي نقص أكسجة بشكل خطير.' },
      { en: 'Family presence helps later, after causes are checked.', ar: 'حضور عائلة يساعد لاحقاً، بعد فحص الأسباب.' },
    ],
  },
  'q-L15-009-10': {
    vignette: { en: 'The anaesthetist hands over beside the recovery bed before leaving.', ar: 'يسلم طبيب التخدير بجانب سرير الإنعاش قبل المغادرة.' },
    optionRationales: [
      { en: 'Politeness is not why handover protects patients.', ar: 'الأدب ليس سبب حماية التسليم للمرضى.' },
      { en: 'Correct — drugs, airway events and blood loss predict recovery complications.', ar: 'صحيح — أدوية وأحداث مجرى وفقد دم تتنبأ بمضاعفات إفاقة.' },
      { en: 'A signature without content leaves recovery blind.', ar: 'توقيع بلا محتوى يترك الإنعاش أعمى.' },
      { en: 'Billing has nothing to do with safe recovery care.', ar: 'الفوترة بلا صلة برعاية إفاقة آمنة.' },
    ],
  },
  'q-L15-009-11': {
    vignette: { en: 'Observations are charted repeatedly through the first recovery hour.', ar: 'تُسجل الملاحظات مراراً عبر ساعة إفاقة أولى.' },
    optionRationales: [
      { en: 'That interval misses deterioration while it is still reversible.', ar: 'ذلك الفاصل يفوّت تدهوراً بينما ما زال قابلاً للعكس.' },
      { en: 'Correct — frequent early observations catch problems while they are reversible.', ar: 'صحيح — ملاحظات مبكرة متكررة تلتقط مشاكل بينما هي قابلة للعكس.' },
      { en: 'Arrival values alone cannot show a falling trend.', ar: 'قيم وصول وحدها لا تظهر اتجاهاً متناقصاً.' },
      { en: 'Sedated patients cannot reliably report their deterioration.', ar: 'مرضى مهدأون لا يستطيعون الإبلاغ بموثوقية عن تدهورهم.' },
    ],
  },
  'q-L15-009-12': {
    vignette: { en: 'A patient pushes the oxygen mask away while saturation stays low.', ar: 'مريض يدفع قناع الأكسجين بعيداً بينما التشبع يبقى منخفضاً.' },
    optionRationales: [
      { en: 'Silent acceptance ignores hypoxia that needs escalation.', ar: 'قبول صامت يتجاهل نقص أكسجة يحتاج تصعيداً.' },
      { en: 'Correct — explain the risk, encourage oxygen and report persistent low saturation.', ar: 'صحيح — اشرح الخطر وشجع الأكسجين وأبلغ عن تشبع منخفض مستمر.' },
      { en: 'Forcing a mask on a refusing patient is assault, not care.', ar: 'فرض قناع على مريض رافض اعتداء، لا رعاية.' },
      { en: 'Discharging a hypoxic patient abandons a treatable danger.', ar: 'خروج مريض ناقص أكسجة يتخلى عن خطر قابل للعلاج.' },
    ],
  },
};
