/**
 * Phase 54 question depth, batch 54 — quiz-NV-L17-014 (Nursing
 * Documentation Systems and Standardised Language), quiz-NV-L17-015
 * (Clinical Decision Support Systems), quiz-NV-L17-016 (Telehealth and
 * Remote Patient Monitoring), quiz-NV-L17-017 (Data Privacy and
 * Cybersecurity in Healthcare), quiz-NV-L17-018 (Health Information
 * Exchange and Interoperability) and quiz-NV-L17-019 (Mobile Health
 * Applications in Patient Care).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH54_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L17-014 — Nursing Documentation Systems and Standardised Language
  'q-L17-014-01': {
    vignette: { en: 'A nurse chooses wording for a confused patient\'s note.', ar: 'تختار ممرضة صياغة لملاحظة مريض مرتبك.' },
    optionRationales: [
      { en: 'Labels like difficult are judgemental and describe no observable behaviour.', ar: 'أوصاف كصعب حكمية ولا تصف سلوكاً قابلاً لملاحظة.' },
      { en: 'Correct — timed, objective observations and actions meet documentation standards.', ar: 'صحيح — ملاحظات موضوعية مؤقتة وإجراءات تلبي معايير توثيق.' },
      { en: 'Vague stability claims hide what was actually assessed or done.', ar: 'ادعاءات استقرار غامضة تخفي ما قُيّم أو فُعل فعلياً.' },
      { en: 'Speculation about pain replaces assessment and patient-reported information.', ar: 'تخمين عن ألم يستبدل تقييماً ومعلومات مبلغة من مريض.' },
    ],
  },
  'q-L17-014-02': {
    vignette: { en: 'A focus-charting note is structured around one patient concern.', ar: 'ملاحظة تركيز منظمة حول قلق مريض واحد.' },
    optionRationales: [
      { en: 'Diagnosis, treatment and outcome describe a different recording structure.', ar: 'تشخيص وعلاج ونتيجة تصف بنية تسجيل مختلفة تماماً.' },
      { en: 'Correct — focus charting records data, action and patient response.', ar: 'صحيح — توثيق تركيز يسجل بيانات وإجراء واستجابة مريض.' },
      { en: 'Subjective, objective and plan belong to a SOAP-style structure.', ar: 'ذاتي وموضوعي وخطة تخص بنية بأسلوب مختلف معروف.' },
      { en: 'Assessment, goal and evaluation omit the action-response focus sequence.', ar: 'تقييم وهدف وتقويم يحذف تسلسل إجراء-استجابة تركيزي.' },
    ],
  },
  'q-L17-014-03': {
    vignette: { en: 'A dressing change is charted before it actually happens.', ar: 'تغيير ضماد يُوثق قبل حدوثه فعلياً.' },
    optionRationales: [
      { en: 'Pre-charting is never acceptable time saving in clinical records.', ar: 'توثيق مسبق ليس توفير وقت مقبولاً في سجلات سريرية أبداً.' },
      { en: 'Correct — charting undone care is falsification of the record.', ar: 'صحيح — توثيق رعاية غير منجزة تزوير للسجل السريري.' },
      { en: 'Care plans schedule care; they do not authorise false charting.', ar: 'خطط رعاية تجدول رعاية؛ لا تجيز توثيقاً كاذباً أبداً.' },
      { en: 'Intention does not make an unperformed intervention documented truthfully.', ar: 'نية لا تجعل تدخلاً غير منجز موثقاً بصدق.' },
    ],
  },
  'q-L17-014-04': {
    vignette: { en: 'A wrong word appears in a paper clinical record.', ar: 'كلمة خاطئة تظهر في سجل سريري ورقي.' },
    optionRationales: [
      { en: 'Erasing destroys the audit trail of what was originally written.', ar: 'محو يدمر مسار تدقيق ما كُتب أصلاً هناك.' },
      { en: 'Correct — single line, correction, initials, date and time preserve transparency.', ar: 'صحيح — خط واحد وتصحيح وأحرف وتاريخ ووقت تحفظ شفافية.' },
      { en: 'Writing over obscures the original entry and looks like concealment.', ar: 'كتابة فوق تحجب إدخالاً أصلياً وتبدو كإخفاء متعمد.' },
      { en: 'Removing pages destroys record integrity and legal credibility entirely.', ar: 'إزالة صفحات تدمر سلامة سجل ومصداقية قانونية كلياً.' },
    ],
  },
  'q-L17-014-05': {
    vignette: { en: 'A busy shift note omits several details about the day.', ar: 'ملاحظة وردية مزدحمة تحذف تفاصيل عدة عن يوم.' },
    optionRationales: [
      { en: 'Occupation may inform care but its omission rarely endangers safety.', ar: 'مهنة قد تفيد رعاية لكن حذفها نادراً يعرض سلامة لخطر.' },
      { en: 'Correct — an undocumented fall hides injury risk and required follow-up.', ar: 'صحيح — سقوط غير موثق يخفي خطر إصابة ومتابعة لازمة.' },
      { en: 'Visitor numbers seldom affect clinical decisions or patient safety.', ar: 'أعداد زوار نادراً تؤثر قرارات سريرية أو سلامة مريض.' },
      { en: 'Dressing brand matters far less than a significant clinical event.', ar: 'علامة ضماد أقل أهمية بكثير من حدث سريري مهم.' },
    ],
  },
  'q-L17-014-06': {
    vignette: { en: 'A patient refuses offered pain relief during the night.', ar: 'يرفض مريض مسكن ألم معروضاً أثناء ليل.' },
    optionRationales: [
      { en: 'Refusal alone leaves pain severity and follow-up completely undocumented.', ar: 'رفض وحده يترك شدة ألم ومتابعة غير موثقة كلياً.' },
      { en: 'Correct — record pain score, alternatives offered and who was informed.', ar: 'صحيح — سجل درجة ألم وبدائل معروضة ومن أُبلغ بذلك.' },
      { en: 'Non-compliant is a judgemental label, not useful clinical documentation.', ar: 'غير ملتزم وصف حكمي، لا توثيق سريري مفيد أبداً.' },
      { en: 'Refusal does not end nursing responsibility for reassessment and escalation.', ar: 'رفض لا ينهي مسؤولية تمريض عن إعادة تقييم وتصعيد.' },
    ],
  },
  'q-L17-014-07': {
    vignette: { en: 'A busy colleague asks another nurse to chart their care.', ar: 'زميلة مزدحمة تطلب ممرضة أخرى توثيق رعايتها.' },
    optionRationales: [
      { en: 'Busyness never justifies misrepresenting who actually provided the care.', ar: 'انشغال لا يبرر أبداً تحريف من قدم رعاية فعلياً.' },
      { en: 'Correct — charting for others falsely attributes care and accountability.', ar: 'صحيح — توثيق للآخرين ينسب رعاية ومساءلة زوراً لغير فاعلها.' },
      { en: 'End-of-shift timing does not cure false attribution of care.', ar: 'توقيت نهاية وردية لا يعالج نسبة رعاية كاذبة.' },
      { en: 'Verbal agreement cannot authorise a false clinical record entry.', ar: 'اتفاق شفهي لا يجيز إدخال سجل سريري كاذباً.' },
    ],
  },
  'q-L17-014-08': {
    vignette: { en: 'Pain is reassessed after an intervention is given.', ar: 'يُعاد تقييم ألم بعد إعطاء تدخل.' },
    optionRationales: [
      { en: 'Note length is not the clinical purpose of recording response.', ar: 'طول ملاحظة ليس غرضاً سريرياً لتسجيل استجابة مريض.' },
      { en: 'Correct — response shows whether care worked and guides next decisions.', ar: 'صحيح — استجابة تظهر ما إذا نجحت رعاية وتوجه قرارات تالية.' },
      { en: 'Checklist satisfaction is secondary to evaluating intervention effectiveness clinically.', ar: 'إرضاء قائمة فحص ثانوي لتقييم فعالية تدخل سريرياً.' },
      { en: 'Avoiding criticism is not why patient responses are documented.', ar: 'تجنب نقد ليس سبب توثيق استجابات مرضى أبداً.' },
    ],
  },
  'q-L17-014-09': {
    vignette: { en: 'A nurse disagrees with how deterioration was handled.', ar: 'تختلف ممرضة مع كيفية التعامل مع تدهور.' },
    optionRationales: [
      { en: 'Blame in clinical notes contaminates the patient record inappropriately.', ar: 'لوم في ملاحظات سريرية يلوث سجل مريض بشكل غير لائق.' },
      { en: 'Correct — incident report for disagreement; note objective findings and actions.', ar: 'صحيح — تقرير حادث للخلاف؛ وثق نتائج موضوعية وإجراءات.' },
      { en: 'Discharge summaries communicate care, not staff disputes or blame.', ar: 'ملخصات خروج تنقل رعاية، لا نزاعات طاقم أو لوماً.' },
      { en: 'Private messages bypass governance and leave concerns formally unaddressed.', ar: 'رسائل خاصة تتجاوز حوكمة وتترك مخاوف دون معالجة رسمية.' },
    ],
  },
  'q-L17-014-10': {
    vignette: { en: 'An event is charted several hours after it occurred.', ar: 'حدث يُوثق بعد ساعات من حدوثه.' },
    optionRationales: [
      { en: 'Writing time alone hides when the event actually happened.', ar: 'وقت كتابة وحده يخفي متى حدث حدث فعلياً.' },
      { en: 'Correct — event time, entry time and delay reason make it transparent.', ar: 'صحيح — وقت حدث وإدخال وسبب تأخير يجعلانه شفافاً.' },
      { en: 'Claiming delay is irrelevant undermines timeline credibility and review.', ar: 'ادعاء تأخير غير مهم يقوض مصداقية خط زمني ومراجعة.' },
      { en: 'Manager signature cannot substitute transparent late-entry timing details.', ar: 'توقيع مدير لا يستبدل تفاصيل توقيت إدخال متأخر شفافة.' },
    ],
  },
  'q-L17-014-11': {
    vignette: { en: 'Two records describe the same period very differently.', ar: 'سجلان يصفان نفس فترة بشكل مختلف جداً.' },
    optionRationales: [
      { en: 'These may differ in purpose without directly contradicting each other.', ar: 'قد يختلفان غرضاً دون تناقض مباشر مع بعضهما.' },
      { en: 'Correct — flowsheet and narrative note often contradict under poor documentation.', ar: 'صحيح — جدول تدفق وملاحظة سردية يتناقضان غالباً بتوثيق سيئ.' },
      { en: 'Dietary and physiotherapy notes cover different care domains entirely.', ar: 'ملاحظات غذائية وعلاج طبيعي تغطي مجالات رعاية مختلفة كلياً.' },
      { en: 'Admission and consent forms serve distinct, non-overlapping purposes generally.', ar: 'نماذج دخول وموافقة تخدم أغراضاً متميزة غير متداخلة عموماً.' },
    ],
  },
  'q-L17-014-12': {
    vignette: { en: 'A patient reports severe calf pain after an injection.', ar: 'يبلغ مريض ألم ربلة شديداً بعد حقنة.' },
    optionRationales: [
      { en: 'Exaggerating is a judgement that dismisses reported pain unfairly.', ar: 'مبالغة حكم يرفض ألماً مبلغاً بغير عدل واضح.' },
      { en: 'Correct — quoted score, timing, site and notification are objective documentation.', ar: 'صحيح — درجة مقتبسة وتوقيت وموقع وإبلاغ توثيق موضوعي سليم.' },
      { en: 'Known complainer is stigmatising and clinically useless documentation wording.', ar: 'شكّاء معروف وصم وصياغة توثيق عديمة فائدة سريرياً.' },
      { en: 'Probably adequate is speculation without reassessment or patient report.', ar: 'كافٍ ربما تخمين دون إعادة تقييم أو تقرير مريض.' },
    ],
  },
  // quiz-NV-L17-015 — Clinical Decision Support Systems
  'q-L17-015-01': {
    vignette: { en: 'An allergy alert interrupts a prescriber during ordering.', ar: 'تنبيه حساسية يقاطع واصفاً أثناء طلب.' },
    optionRationales: [
      { en: 'A stored guideline waits passively and never interrupts ordering.', ar: 'دليل مخزن ينتظر سلبياً ولا يقاطع طلباً أبداً.' },
      { en: 'Correct — an allergy alert at ordering is active decision support.', ar: 'صحيح — تنبيه حساسية عند طلب دعم قرار نشط.' },
      { en: 'A textbook provides reference only when someone consults it.', ar: 'كتاب يقدم مرجعاً فقط عندما يستشيره شخص ما.' },
      { en: 'A library article is passive reference, not active support.', ar: 'مقال مكتبة مرجع سلبي، لا دعم نشط أبداً.' },
    ],
  },
  'q-L17-015-02': {
    vignette: { en: 'Designers decide which alerts may interrupt clinical workflow.', ar: 'مصممون يقررون أي تنبيهات قد تقاطع سير عمل سريري.' },
    optionRationales: [
      { en: 'Interrupting every deviation creates fatigue and alerts get ignored.', ar: 'مقاطعة كل انحراف تخلق إجهاداً وتُهمل تنبيهات مهمة.' },
      { en: 'Correct — reserve interruption for high-risk, time-critical serious harm.', ar: 'صحيح — احجز مقاطعة لضرر خطير عالي خطر وحساس وقت.' },
      { en: 'Documentation reminders suit passive, non-interruptive display much better generally.', ar: 'تذكيرات توثيق تناسب عرضاً سلبياً غير مقاطع أكثر عموماً.' },
      { en: 'Cost savings never justify interrupting urgent clinical workflow routinely.', ar: 'توفير تكلفة لا يبرر مقاطعة سير عمل عاجل روتينياً أبداً.' },
    ],
  },
  'q-L17-015-03': {
    vignette: { en: 'A potassium warning appears with no suggested next step.', ar: 'تحذير بوتاسيوم يظهر دون خطوة تالية مقترحة.' },
    optionRationales: [
      { en: 'Brevity is not the flaw; missing actionable guidance is.', ar: 'إيجاز ليس عيباً؛ غياب إرشاد قابل لتنفيذ هو عيب.' },
      { en: 'Correct — naming a problem without action leaves response unguided.', ar: 'صحيح — تسمية مشكلة دون إجراء تترك استجابة بلا توجيه.' },
      { en: 'Colour use is cosmetic beside the missing clinical action.', ar: 'استخدام لون تجميلي بجانب إجراء سريري مفقود مهم.' },
      { en: 'Time of day is irrelevant to this design flaw.', ar: 'وقت يوم غير ذي صلة بهذا عيب تصميم.' },
    ],
  },
  'q-L17-015-04': {
    vignette: { en: 'A nurse accepts a computer suggestion without assessing the patient.', ar: 'تقبل ممرضة اقتراح حاسوب دون تقييم مريض.' },
    optionRationales: [
      { en: 'Preferring paper is technology resistance, not automation bias itself.', ar: 'تفضيل ورق مقاومة تقنية، لا تحيز أتمتة بذاته.' },
      { en: 'Correct — uncritical acceptance of computer output is automation bias.', ar: 'صحيح — قبول غير نقدي لمخرجات حاسوب تحيز أتمتة واضح.' },
      { en: 'Refusing all alerts is the opposite failure mode entirely.', ar: 'رفض كل تنبيهات نمط فشل معاكس كلياً هنا.' },
      { en: 'Blaming computers afterwards is not the bias during decision-making.', ar: 'لوم حواسيب لاحقاً ليس تحيزاً أثناء اتخاذ قرار.' },
    ],
  },
  'q-L17-015-05': {
    vignette: { en: 'Clinicians override one alert almost every single time.', ar: 'سريريون يتجاوزون تنبيهاً واحداً كل مرة تقريباً.' },
    optionRationales: [
      { en: 'Discipline assumes staff fault before examining alert quality itself.', ar: 'تأديب يفترض خطأ طاقم قبل فحص جودة تنبيه نفسه.' },
      { en: 'Correct — review relevance and design, then modify or retire it.', ar: 'صحيح — راجع صلة وتصميماً، ثم عدّله أو أوقفه.' },
      { en: 'A second alert doubles fatigue without fixing poor relevance.', ar: 'تنبيه ثانٍ يضاعف إجهاداً دون إصلاح صلة ضعيفة.' },
      { en: 'Removing all alerts discards genuinely protective warnings with it.', ar: 'إزالة كل تنبيهات ترمي تحذيرات حامية حقيقية معها.' },
    ],
  },
  'q-L17-015-06': {
    vignette: { en: 'A pneumonia order set becomes the default admission path.', ar: 'مجموعة أوامر التهاب رئوي تصبح مسار دخول افتراضياً.' },
    optionRationales: [
      { en: 'Order sets guide choices; clinicians can still order beyond them.', ar: 'مجموعات أوامر توجه خيارات؛ سريريون يستطيعون طلب أبعد منها.' },
      { en: 'Correct — making evidence-based care default reduces omissions in practice.', ar: 'صحيح — جعل رعاية قائمة على دليل افتراضية يقلل إغفالات عملياً.' },
      { en: 'Assessment remains essential to confirm diagnosis and patient suitability.', ar: 'تقييم يبقى أساسياً لتأكيد تشخيص وملاءمة مريض.' },
      { en: 'Order sets never discharge patients automatically without clinical review.', ar: 'مجموعات أوامر لا تخرج مرضى تلقائياً دون مراجعة سريرية أبداً.' },
    ],
  },
  'q-L17-015-07': {
    vignette: { en: 'A normal early-warning score delays escalation for a worrying patient.', ar: 'درجة إنذار مبكر طبيعية تؤخر تصعيداً لمريض مقلق.' },
    optionRationales: [
      { en: 'Alert fatigue means ignoring alerts, not trusting a normal score.', ar: 'إجهاد تنبيه يعني تجاهل تنبيهات، لا ثقة بدرجة طبيعية.' },
      { en: 'Correct — normal scores can falsely reassure despite uncaptured clinical cues.', ar: 'صحيح — درجات طبيعية قد تطمئن زوراً رغم إشارات سريرية غير ملتقطة.' },
      { en: 'Downtime data loss is a different system failure mode.', ar: 'فقدان بيانات توقف نمط فشل نظام مختلف تماماً.' },
      { en: 'Wrong-patient selection concerns identity, not reassurance from scores.', ar: 'اختيار مريض خاطئ يخص هوية، لا اطمئناناً من درجات.' },
    ],
  },
  'q-L17-015-08': {
    vignette: { en: 'A decision rule has no owner and never gets reviewed.', ar: 'قاعدة قرار بلا مالك ولا تُراجع أبداً.' },
    optionRationales: [
      { en: 'Correct — every rule needs owner, version and review date.', ar: 'صحيح — كل قاعدة تحتاج مالكاً ونسخة وتاريخ مراجعة.' },
      { en: 'Separate passwords add burden without governing rule content quality.', ar: 'كلمات مرور منفصلة تضيف عبئاً دون حوكمة جودة محتوى.' },
      { en: 'Marketing approval has no role in clinical rule governance.', ar: 'موافقة تسويق لا دور لها في حوكمة قواعد سريرية.' },
      { en: 'Printed backup cannot maintain, version or review a rule.', ar: 'نسخة مطبوعة لا تستطيع صيانة قاعدة أو مراجعتها.' },
    ],
  },
  'q-L17-015-09': {
    vignette: { en: 'A sepsis prompt fires often; leaders ask if it works.', ar: 'محفز إنتان ينطلق غالباً؛ قادة يسألون إن كان يعمل.' },
    optionRationales: [
      { en: 'Prompt counts show activity, not whether patients benefited promptly.', ar: 'أعداد محفز تظهر نشاطاً، لا ما إذا استفاد مرضى بسرعة.' },
      { en: 'Correct — timely assessment, treatment and false positives measure effectiveness.', ar: 'صحيح — تقييم وعلاج في وقت وإيجابيات كاذبة تقيس فعالية.' },
      { en: 'Training attendance does not prove prompt-driven care improved outcomes.', ar: 'حضور تدريب لا يثبت رعاية محفزة حسنت نتائج.' },
      { en: 'Licence age says nothing about clinical prompt performance itself.', ar: 'عمر ترخيص لا يقول شيئاً عن أداء محفز سريري نفسه.' },
    ],
  },
  'q-L17-015-10': {
    vignette: { en: 'An adult-validated calculator is used for child patients.', ar: 'حاسبة موثقة للبالغين تُستخدم لمرضى أطفال.' },
    optionRationales: [
      { en: 'Screen layout is cosmetic beside invalid population application risk.', ar: 'تخطيط شاشة تجميلي بجانب خطر تطبيق سكان غير صالح.' },
      { en: 'Correct — estimates may be wrong outside the validated population.', ar: 'صحيح — تقديرات قد تخطئ خارج سكان موثقة عليهم.' },
      { en: 'Children can be assessed with appropriately validated paediatric tools.', ar: 'أطفال يمكن تقييمهم بأدوات أطفال موثقة بشكل مناسب.' },
      { en: 'Calculators are useful when validated for the population assessed.', ar: 'حاسبات مفيدة عندما توثق لسكان يُقيَّمون بها.' },
    ],
  },
  'q-L17-015-11': {
    vignette: { en: 'A support rule repeatedly delays urgent patient care.', ar: 'قاعدة دعم تؤخر مراراً رعاية مريض عاجلة.' },
    optionRationales: [
      { en: 'Silent continued use leaves a known hazard harming future patients.', ar: 'استخدام صامت مستمر يترك خطراً معروفاً يضر مرضى مستقبليين.' },
      { en: 'Correct — patient first, then report through incident and governance routes.', ar: 'صحيح — مريض أولاً، ثم أبلغ عبر حادث وحوكمة.' },
      { en: 'Shutting down everything removes protective functions and creates chaos.', ar: 'إغلاق كل شيء يزيل وظائف حامية ويخلق فوضى.' },
      { en: 'Informal ignoring creates inconsistent, ungoverned variation across the unit.', ar: 'تجاهل غير رسمي يخلق تبايناً غير متسق وغير محوكم بالوحدة.' },
    ],
  },
  'q-L17-015-12': {
    vignette: { en: 'A guideline sits available for clinicians who feel unsure.', ar: 'دليل متاح لسريريين يشعرون بعدم يقين.' },
    optionRationales: [
      { en: 'Lethal interactions need active interruption, not passive reference availability.', ar: 'تفاعلات قاتلة تحتاج مقاطعة نشطة، لا إتاحة مرجع سلبي.' },
      { en: 'Correct — passive support suits references consulted when clinician is unsure.', ar: 'صحيح — دعم سلبي يناسب مراجع تُستشار عند عدم يقين سريري.' },
      { en: 'Deterioration needs active escalation support, not a passive reference.', ar: 'تدهور يحتاج دعم تصعيد نشطاً، لا مرجعاً سلبياً.' },
      { en: 'Stat orders need active verification, not passive reference material.', ar: 'أوامر عاجلة تحتاج تحققاً نشطاً، لا مادة مرجعية سلبية.' },
    ],
  },
  // quiz-NV-L17-016 — Telehealth and Remote Patient Monitoring
  'q-L17-016-01': {
    vignette: { en: 'A video visit replaces an in-person abdominal examination.', ar: 'زيارة فيديو تستبدل فحص بطن حضورياً.' },
    optionRationales: [
      { en: 'Appearance and breathing effort are visible on video assessment.', ar: 'مظهر وجهد تنفس مرئيان في تقييم فيديو سريري.' },
      { en: 'Correct — bowel sounds need auscultation unavailable through ordinary video.', ar: 'صحيح — أصوات أمعاء تحتاج تسمعاً غير متاح عبر فيديو عادي.' },
      { en: 'Gait and standing can be observed safely on camera.', ar: 'مشية ووقوف يمكن ملاحظتهما بأمان على كاميرا.' },
      { en: 'Visible ankle swelling can be shown and compared remotely.', ar: 'تورم كاحل مرئي يمكن عرضه ومقارنته عن بعد.' },
    ],
  },
  'q-L17-016-02': {
    vignette: { en: 'A telehealth visit begins with an unfamiliar patient online.', ar: 'زيارة صحة عن بعد تبدأ بمريض غير مألوف إلكترونياً.' },
    optionRationales: [
      { en: 'Insurance details never precede identity and emergency location confirmation.', ar: 'تفاصيل تأمين لا تسبق أبداً تأكيد هوية وموقع طوارئ.' },
      { en: 'Correct — confirm identity and physical location before clinical assessment.', ar: 'صحيح — أكد هوية وموقعاً فعلياً قبل تقييم سريري.' },
      { en: 'Preferred pharmacy matters later, after identity and location safety.', ar: 'صيدلية مفضلة تهم لاحقاً، بعد سلامة هوية وموقع.' },
      { en: 'Appointment history does not establish who or where they are.', ar: 'تاريخ مواعيد لا يثبت من هم أو أين هم.' },
    ],
  },
  'q-L17-016-03': {
    vignette: { en: 'A pale patient reports crushing chest pain on video.', ar: 'يبلغ مريض شاحب ألم صدر ساحقاً على فيديو.' },
    optionRationales: [
      { en: 'Continuing assessment delays emergency response for possible myocardial infarction.', ar: 'استمرار تقييم يؤخر استجابة طوارئ لاحتشاء عضلة قلب محتمل.' },
      { en: 'Correct — activate emergency services for their location immediately now.', ar: 'صحيح — فعّل خدمات طوارئ لموقعهم فوراً الآن دون تأخير.' },
      { en: 'A chest photograph cannot assess or treat crushing chest pain.', ar: 'صورة صدر لا تستطيع تقييم أو علاج ألم ساحق.' },
      { en: 'Next-day booking dangerously delays a possible cardiac emergency presentation.', ar: 'حجز غد يؤخر بخطر عرض طوارئ قلبية محتملة جداً.' },
    ],
  },
  'q-L17-016-04': {
    vignette: { en: 'A stable rash photograph awaits specialist review online.', ar: 'صورة طفح مستقر تنتظر مراجعة اختصاصي إلكترونياً.' },
    optionRationales: [
      { en: 'Suspected stroke needs immediate emergency assessment, not stored images.', ar: 'سكتة مشتبهة تحتاج تقييم طوارئ فورياً، لا صوراً مخزنة.' },
      { en: 'Correct — stable dermatology images suit store-and-forward review well.', ar: 'صحيح — صور جلدية مستقرة تناسب مراجعة تخزين وإرسال جيداً.' },
      { en: 'Severe breathing difficulty requires immediate live emergency response instead.', ar: 'صعوبة تنفس شديدة تتطلب استجابة طوارئ حية فورية بدلاً.' },
      { en: 'Unresponsive patients need emergency services, not asynchronous message review.', ar: 'مرضى غير مستجيبين يحتاجون طوارئ، لا مراجعة رسائل غير متزامنة.' },
    ],
  },
  'q-L17-016-05': {
    vignette: { en: 'A clinic switches entirely to video-only appointments.', ar: 'عيادة تتحول كلياً لمواعيد فيديو فقط.' },
    optionRationales: [
      { en: 'Smartphone owners with confidence can usually access video services.', ar: 'مالكو هواتف ذكية بثقة يستطيعون عادة وصول خدمات فيديو.' },
      { en: 'Correct — no device, data or digital confidence creates exclusion risk.', ar: 'صحيح — غياب جهاز أو بيانات أو ثقة رقمية يخلق خطر استبعاد.' },
      { en: 'Living nearby does not create digital exclusion from video.', ar: 'سكن قريب لا يخلق استبعاداً رقمياً من فيديو.' },
      { en: 'Morning preference is scheduling convenience, not digital access exclusion.', ar: 'تفضيل صباح راحة جدولة، لا استبعاد وصول رقمي.' },
    ],
  },
  'q-L17-016-06': {
    vignette: { en: 'Voices are heard off-camera during a virtual visit.', ar: 'أصوات تُسمع خارج كاميرا أثناء زيارة افتراضية.' },
    optionRationales: [
      { en: 'Recording is a separate consent issue from who is present.', ar: 'تسجيل قضية موافقة منفصلة عمن هو حاضر هناك.' },
      { en: 'Correct — unseen listeners affect privacy and confidentiality of discussion.', ar: 'صحيح — مستمعون غير مرئيين يؤثرون خصوصية وسرية نقاش.' },
      { en: 'Billing extra people is not why presence is asked.', ar: 'فوترة أشخاص إضافيين ليست سبب سؤال حضور أبداً.' },
      { en: 'Patients need not always be alone; presence must be known.', ar: 'مرضى لا يجب دائماً وحدهم؛ حضور يجب معرفته.' },
    ],
  },
  'q-L17-016-07': {
    vignette: { en: 'A nurse documents what a video assessment could not cover.', ar: 'توثق ممرضة ما لم يغطه تقييم فيديو.' },
    optionRationales: [
      { en: 'Symptoms alone omit modality, attendees and examination limitations entirely.', ar: 'أعراض وحدها تحذف وسيلة وحاضرين وحدود فحص كلياً.' },
      { en: 'Correct — document modality, attendees, remote findings and unexamined areas.', ar: 'صحيح — وثق وسيلة وحاضرين ونتائج بعيدة ومناطق غير مفحوصة.' },
      { en: 'Software brand alone contributes nothing to clinical record completeness.', ar: 'علامة برنامج وحدها لا تساهم بشيء لاكتمال سجل سريري.' },
      { en: 'Internet speed is technical trivia beside assessment limitations documented.', ar: 'سرعة إنترنت تفاهة تقنية بجانب حدود تقييم موثقة.' },
    ],
  },
  'q-L17-016-08': {
    vignette: { en: 'Home readings guide care for a patient monitored remotely.', ar: 'قراءات منزلية توجه رعاية مريض مراقب عن بعد.' },
    optionRationales: [
      { en: 'Cheap unvalidated devices can mislead treatment decisions dangerously often.', ar: 'أجهزة رخيصة غير موثقة قد تضلل قرارات علاج بخطر غالباً.' },
      { en: 'Correct — validated devices with taught, consistent technique produce usable readings.', ar: 'صحيح — أجهزة موثقة بتقنية معلمة متسقة تنتج قراءات قابلة لاستخدام.' },
      { en: 'Social media connection adds privacy risk, not measurement quality.', ar: 'اتصال وسائل تواصل يضيف خطر خصوصية، لا جودة قياس.' },
      { en: 'Weekly replacement wastes resources without ensuring accurate technique itself.', ar: 'استبدال أسبوعي يهدر موارد دون ضمان تقنية دقيقة نفسها.' },
    ],
  },
  'q-L17-016-09': {
    vignette: { en: 'A virtual consultation ends with safety-netting advice given.', ar: 'استشارة افتراضية تنتهي بنصيحة شبكة أمان مقدمة.' },
    optionRationales: [
      { en: 'Vague worsening advice gives no threshold, action or timeframe.', ar: 'نصيحة تدهور غامضة لا تعطي عتبة أو إجراء أو إطاراً.' },
      { en: 'Correct — specific symptoms, actions and timeframes make safety-netting usable.', ar: 'صحيح — أعراض وإجراءات وأطر محددة تجعل شبكة أمان قابلة لاستخدام.' },
      { en: 'Nothing more to do abandons patients if symptoms evolve.', ar: 'لا شيء آخر يهجر مرضى إن تطورت أعراض لاحقاً.' },
      { en: 'Yearly return is unsafe follow-up for an evolving illness.', ar: 'عودة سنوية متابعة غير آمنة لمرض متطور حالياً.' },
    ],
  },
  'q-L17-016-10': {
    vignette: { en: 'Telephone triage proceeds without any visual patient contact.', ar: 'فرز هاتفي يمضي دون أي اتصال بصري بمريض.' },
    optionRationales: [
      { en: 'Symptom duration can be asked and answered reliably by phone.', ar: 'مدة أعراض يمكن سؤالها وإجابتها بموثوقية هاتفياً.' },
      { en: 'Correct — visible signs like cyanosis cannot be assessed by telephone.', ar: 'صحيح — علامات مرئية كزرقة لا تُقيَّم هاتفياً أبداً.' },
      { en: 'Medication lists can be read aloud and reconciled by phone.', ar: 'قوائم أدوية يمكن قراءتها بصوت ومطابقتها هاتفياً بدقة.' },
      { en: 'Understanding can be checked verbally through teach-back by phone.', ar: 'فهم يمكن فحصه شفهياً عبر إعادة شرح هاتفياً.' },
    ],
  },
  'q-L17-016-11': {
    vignette: { en: 'A nurse prepares before a scheduled virtual visit starts.', ar: 'تستعد ممرضة قبل بدء زيارة افتراضية مجدولة.' },
    optionRationales: [
      { en: 'Correct — review record, results, medicines and keep fallback contact ready.', ar: 'صحيح — راجع سجلاً ونتائج وأدوية واحتفظ باتصال بديل جاهزاً.' },
      { en: 'Removing portal access harms communication rather than preparing safely.', ar: 'إزالة وصول بوابة تضر تواصلاً بدلاً من استعداد آمن.' },
      { en: 'Ward-round timing guarantees interruptions and poor patient privacy.', ar: 'توقيت جولة جناح يضمن مقاطعات وخصوصية مريض ضعيفة.' },
      { en: 'Whole-file email creates privacy risk and unmanageable information overload.', ar: 'بريد ملف كامل يخلق خطر خصوصية وحمل معلومات لا يدار.' },
    ],
  },
  'q-L17-016-12': {
    vignette: { en: 'Remote readings arrive daily between clinic appointments.', ar: 'قراءات بعيدة تصل يومياً بين مواعيد عيادة.' },
    optionRationales: [
      { en: 'Monitoring complements, but never wholly replaces, in-person clinical review.', ar: 'مراقبة تكمل، لكن لا تستبدل كلياً، مراجعة سريرية حضورية.' },
      { en: 'Correct — trend detection needs thresholds, reviewers and action responsibilities defined.', ar: 'صحيح — كشف اتجاه يحتاج عتبات ومراجعين ومسؤوليات إجراء محددة.' },
      { en: 'Chronic disease patients often benefit most from remote monitoring.', ar: 'مرضى أمراض مزمنة يستفيدون غالباً أكثر من مراقبة بعيدة.' },
      { en: 'Yearly review would miss deterioration trends needing timely action.', ar: 'مراجعة سنوية تفوت اتجاهات تدهور تحتاج إجراء في وقته.' },
    ],
  },
  // quiz-NV-L17-017 — Data Privacy and Cybersecurity in Healthcare
  'q-L17-017-01': {
    vignette: { en: 'A nurse opens a famous athlete\'s record from curiosity.', ar: 'تفتح ممرضة سجل رياضي مشهور من فضول.' },
    optionRationales: [
      { en: 'System access never authorises viewing records without care need.', ar: 'وصول نظام لا يجيز أبداً عرض سجلات دون حاجة رعاية.' },
      { en: 'Correct — curiosity access is an unauthorised breach even without sharing.', ar: 'صحيح — وصول فضول انتهاك غير مخول حتى دون مشاركة.' },
      { en: 'Secrecy afterwards does not make unauthorised access acceptable practice.', ar: 'سرية لاحقاً لا تجعل وصولاً غير مخول ممارسة مقبولة.' },
      { en: 'Employment in the hospital grants no general record access.', ar: 'عمل بمستشفى لا يمنح وصول سجل عاماً أبداً.' },
    ],
  },
  'q-L17-017-02': {
    vignette: { en: 'Several nurses document under one shared login account.', ar: 'ممرضات عدة يوثقن تحت حساب دخول مشترك واحد.' },
    optionRationales: [
      { en: 'Logging out protects accountability and patient data at shift end.', ar: 'تسجيل خروج يحمي مساءلة وبيانات مريض بنهاية وردية.' },
      { en: 'Correct — shared logins destroy who-did-what accountability in records.', ar: 'صحيح — دخول مشترك يدمر مساءلة من فعل ماذا بسجلات.' },
      { en: 'Strong unique passwords strengthen individual accountability and record security.', ar: 'كلمات مرور قوية فريدة تقوي مساءلة فردية وأمن سجل.' },
      { en: 'Screen locking prevents others acting under your identity unattended.', ar: 'قفل شاشة يمنع آخرين التصرف بهويتك دون مراقبة.' },
    ],
  },
  'q-L17-017-03': {
    vignette: { en: 'An unknown caller claiming to be a doctor requests results.', ar: 'متصل مجهول يدعي طبيباً يطلب نتائج.' },
    optionRationales: [
      { en: 'Claimed medical status is exactly how social engineering succeeds.', ar: 'ادعاء صفة طبية هو كيف تنجح هندسة اجتماعية تماماً.' },
      { en: 'Correct — verify via switchboard or known number, then call back.', ar: 'صحيح — تحقق عبر مقسم أو رقم معروف، ثم عاود اتصالاً.' },
      { en: 'Email from the caller proves nothing about their identity.', ar: 'بريد من متصل لا يثبت شيئاً عن هويته.' },
      { en: 'Name and birth date are identifiers that enable further fraud.', ar: 'اسم وتاريخ ميلاد معرفات تمكن احتيالاً إضافياً لاحقاً.' },
    ],
  },
  'q-L17-017-04': {
    vignette: { en: 'Ransomware locks hospital systems during a busy night shift.', ar: 'برنامج فدية يقفل أنظمة مستشفى أثناء وردية ليل مزدحمة.' },
    optionRationales: [
      { en: 'Car park systems are trivial beside interrupted clinical care access.', ar: 'أنظمة موقف تافهة بجانب وصول رعاية سريرية منقطع.' },
      { en: 'Correct — locked records, results and orders directly interrupt patient care.', ar: 'صحيح — سجلات ونتائج وأوامر مقفلة تقطع رعاية مريض مباشرة.' },
      { en: 'Homepage colours have no bearing on patient safety here.', ar: 'ألوان صفحة رئيسية لا علاقة لها بسلامة مريض هنا.' },
      { en: 'Leave requests can wait; clinical information access cannot safely.', ar: 'طلبات إجازة تستطيع انتظاراً؛ وصول معلومات سريرية لا يستطيع بأمان.' },
    ],
  },
  'q-L17-017-05': {
    vignette: { en: 'An official-looking email demands password re-entry via link.', ar: 'بريد يبدو رسمياً يطالب إعادة إدخال كلمة مرور عبر رابط.' },
    optionRationales: [
      { en: 'Official appearance is precisely the phishing lure being used.', ar: 'مظهر رسمي هو طعم تصيد مستخدم تحديداً هنا.' },
      { en: 'Correct — do not click; report to security and verify independently.', ar: 'صحيح — لا تنقر؛ أبلغ أمناً وتحقق بشكل مستقل.' },
      { en: 'Replying with a password hands attackers the credential they want.', ar: 'رد بكلمة مرور يعطي مهاجمين بيانات اعتماد يريدونها.' },
      { en: 'Forwarding spreads a malicious link to more potential victims.', ar: 'إعادة توجيه تنشر رابطاً خبيثاً لضحايا محتملين أكثر.' },
    ],
  },
  'q-L17-017-06': {
    vignette: { en: 'A printed handover sheet is left behind on public transport.', ar: 'ورقة تسليم مطبوعة تُترك في نقل عام.' },
    optionRationales: [
      { en: 'Correct — identifiable handover lost publicly is a reportable breach.', ar: 'صحيح — تسليم معرف مفقود علناً انتهاك يستوجب إبلاغاً.' },
      { en: 'Approved secure messaging is the correct channel for results.', ar: 'مراسلة آمنة معتمدة قناة صحيحة لنتائج سريرية مرسلة.' },
      { en: 'Logging out before breaks is protective, not a breach.', ar: 'تسجيل خروج قبل استراحات حماية، لا انتهاك أبداً.' },
      { en: 'Two identifiers protect against wrong-patient disclosure and error.', ar: 'معرفان يحميان من كشف مريض خاطئ وخطأ سريري.' },
    ],
  },
  'q-L17-017-07': {
    vignette: { en: 'A locked-out colleague asks to borrow a login urgently.', ar: 'زميلة مقفلة تطلب استعارة دخول بعجلة.' },
    optionRationales: [
      { en: 'One borrowed task still falsifies accountability for that medication.', ar: 'مهمة مستعارة واحدة ما زالت تزيف مساءلة ذلك دواء.' },
      { en: 'Correct — refuse sharing; restore access via IT or supervisor route.', ar: 'صحيح — ارفض مشاركة؛ استعد وصولاً عبر تقنية أو مشرف.' },
      { en: 'Entering under your login misattributes their clinical action entirely.', ar: 'إدخال تحت دخولك ينسب فعلها السريري زوراً كلياً.' },
      { en: 'Written passwords invite theft and unauthorised record access later.', ar: 'كلمات مرور مكتوبة تدعو سرقة ووصول سجل غير مخول لاحقاً.' },
    ],
  },
  'q-L17-017-08': {
    vignette: { en: 'A shared workstation on wheels moves between patient bays.', ar: 'محطة عمل مشتركة بعجلات تتحرك بين أقسام مرضى.' },
    optionRationales: [
      { en: 'Open sessions let anyone document or view under your identity.', ar: 'جلسات مفتوحة تتيح أي شخص توثيقاً أو عرضاً بهويتك.' },
      { en: 'Correct — automatic lock plus logout protects shared mobile workstations.', ar: 'صحيح — قفل تلقائي مع تسجيل خروج يحمي محطات متنقلة مشتركة.' },
      { en: 'Passwords on devices defeat access control completely for everyone.', ar: 'كلمات مرور على أجهزة تهزم تحكم وصول كلياً للجميع.' },
      { en: 'Personal hotspots bypass organisational network security protections entirely here.', ar: 'نقاط اتصال شخصية تتجاوز حمايات أمن شبكة مؤسسية كلياً.' },
    ],
  },
  'q-L17-017-09': {
    vignette: { en: 'A discharge summary goes to the wrong email address.', ar: 'ملخص خروج يذهب لعنوان بريد خاطئ.' },
    optionRationales: [
      { en: 'Waiting lets disclosed data spread without organisational mitigation beginning.', ar: 'انتظار يتيح بيانات مكشوفة انتشاراً دون بدء تخفيف مؤسسي.' },
      { en: 'Correct — report immediately so breach assessment and action can start.', ar: 'صحيح — أبلغ فوراً لبدء تقييم انتهاك وإجراء مؤسسي.' },
      { en: 'Deleting sent copies does not recall data already received.', ar: 'حذف نسخ مرسلة لا يستدعي بيانات استُلمت فعلاً.' },
      { en: 'Patient notification duties are assessed through incident process promptly.', ar: 'واجبات إبلاغ مريض تُقيَّم عبر عملية حادث بسرعة.' },
    ],
  },
  'q-L17-017-10': {
    vignette: { en: 'Clinical photos circulate through personal messaging applications.', ar: 'صور سريرية تدور عبر تطبيقات مراسلة شخصية.' },
    optionRationales: [
      { en: 'Data usage is trivial beside uncontrolled disclosure of patient information.', ar: 'استخدام بيانات تافه بجانب كشف غير متحكم بمعلومات مريض.' },
      { en: 'Correct — personal apps lack organisational control, encryption guarantees and audit.', ar: 'صحيح — تطبيقات شخصية تفتقد تحكماً مؤسسياً وضمانات تشفير وتدقيقاً.' },
      { en: 'Patient preference does not make insecure channels safe practice.', ar: 'تفضيل مريض لا يجعل قنوات غير آمنة ممارسة آمنة.' },
      { en: 'Speed is irrelevant when confidentiality and audit trails fail.', ar: 'سرعة غير مهمة عند فشل سرية ومسارات تدقيق.' },
    ],
  },
  'q-L17-017-11': {
    vignette: { en: 'A nurse browses records beyond her assigned patient group.', ar: 'تتصفح ممرضة سجلات أبعد من مجموعة مرضاها المكلفة.' },
    optionRationales: [
      { en: 'Unit-wide browsing violates minimum-necessary access for patient privacy.', ar: 'تصفح وحدة كاملة ينتهك وصولاً أدنى لازماً لخصوصية مريض.' },
      { en: 'Correct — view only information needed for patients you care for.', ar: 'صحيح — اعرض فقط معلومات لازمة لمرضى تعتني بهم.' },
      { en: 'Former-patient records need a current legitimate care reason.', ar: 'سجلات مرضى سابقين تحتاج سبب رعاية مشروعاً حالياً واضحاً.' },
      { en: 'Relatives being patients grants no access without care responsibility.', ar: 'أقارب كمرضى لا يمنحون وصولاً دون مسؤولية رعاية.' },
    ],
  },
  'q-L17-017-12': {
    vignette: { en: 'A patient asks to see their own clinical record.', ar: 'يطلب مريض رؤية سجله السريري نفسه.' },
    optionRationales: [
      { en: 'Records concern the patient; blanket refusal violates access rights.', ar: 'سجلات تخص مريضاً؛ رفض شامل ينتهك حقوق وصول.' },
      { en: 'Correct — follow organisational access process; patients normally may view records.', ar: 'صحيح — اتبع عملية وصول مؤسسية؛ مرضى عادة يستطيعون عرض سجلات.' },
      { en: 'Unchecked whole-file printing risks third-party information disclosure errors.', ar: 'طباعة ملف كامل دون فحص تخاطر بكشف معلومات طرف ثالث.' },
      { en: 'Other patients have no say over this patient\'s access.', ar: 'مرضى آخرون لا رأي لهم بوصول هذا مريض.' },
    ],
  },
  // quiz-NV-L17-018 — Health Information Exchange and Interoperability
  'q-L17-018-01': {
    vignette: { en: 'An emergency clinician views records from another hospital.', ar: 'سريري طوارئ يعرض سجلات من مستشفى آخر.' },
    optionRationales: [
      { en: 'Record length is irrelevant beside information available for decisions.', ar: 'طول سجل غير مهم بجانب معلومات متاحة لقرارات.' },
      { en: 'Correct — cross-setting information reduces duplicate tests and medication errors.', ar: 'صحيح — معلومات عبر بيئات تقلل فحوصاً مكررة وأخطاء أدوية.' },
      { en: 'Exchange still requires consent and privacy safeguards for sharing.', ar: 'تبادل ما زال يتطلب موافقة وضمانات خصوصية للمشاركة.' },
      { en: 'External information supports assessment; it never replaces examining patients.', ar: 'معلومات خارجية تدعم تقييماً؛ لا تستبدل فحص مرضى أبداً.' },
    ],
  },
  'q-L17-018-02': {
    vignette: { en: 'Laboratory observations need a shared coding vocabulary system.', ar: 'ملاحظات مختبر تحتاج نظام مفردات ترميز مشتركاً.' },
    optionRationales: [
      { en: 'Correct — LOINC codes laboratory observations for consistent exchange meaning.', ar: 'صحيح — نظام لونيك يرمز ملاحظات مختبر لمعنى تبادل متسق.' },
      { en: 'That standard structures exchange resources, not laboratory observation codes.', ar: 'ذلك معيار ينظم موارد تبادل، لا رموز ملاحظات مختبر.' },
      { en: 'Image format standards cannot code laboratory observation meanings clinically.', ar: 'معايير صيغة صورة لا ترمز معاني ملاحظات مختبر سريرياً.' },
      { en: 'Network transport protocols move data without defining clinical meaning.', ar: 'بروتوكولات نقل شبكة تحرك بيانات دون تعريف معنى سريري.' },
    ],
  },
  'q-L17-018-03': {
    vignette: { en: 'Emergency break-glass access opens an external patient record.', ar: 'وصول طوارئ كسر زجاج يفتح سجل مريض خارجياً.' },
    optionRationales: [
      { en: 'Routine convenience use abuses emergency access and patient privacy.', ar: 'استخدام راحة روتيني يسيء وصول طوارئ وخصوصية مريض.' },
      { en: 'Correct — genuine emergencies only, logged for later audit review.', ar: 'صحيح — طوارئ حقيقية فقط، مسجلة لمراجعة تدقيق لاحقة.' },
      { en: 'Learning-case sharing expands disclosure beyond the emergency justification.', ar: 'مشاركة حالة تعلم توسع كشفاً أبعد من مبرر طوارئ.' },
      { en: 'Deleting audit logs destroys accountability for emergency record access.', ar: 'حذف سجلات تدقيق يدمر مساءلة وصول سجل طوارئ.' },
    ],
  },
  'q-L17-018-04': {
    vignette: { en: 'An imported medication list omits a recently started drug.', ar: 'قائمة أدوية مستوردة تحذف دواء بدأ حديثاً.' },
    optionRationales: [
      { en: 'Electronic origin does not guarantee a medication list is current.', ar: 'أصل إلكتروني لا يضمن قائمة أدوية حديثة دائماً.' },
      { en: 'Correct — reconcile patient, current record and prescriber before continuing.', ar: 'صحيح — طابق مريضاً وسجلاً حالياً وواصفاً قبل استمرار.' },
      { en: 'Silent addition risks duplication, interaction and unprescribed medication errors.', ar: 'إضافة صامتة تخاطر تكراراً وتفاعلاً وأخطاء دواء غير موصوف.' },
      { en: 'Patient reports often reveal exactly such list discrepancies first.', ar: 'تقارير مرضى تكشف غالباً تناقضات قوائم كهذه أولاً.' },
    ],
  },
  'q-L17-018-05': {
    vignette: { en: 'Coded allergy data travel between two hospital systems.', ar: 'بيانات حساسية مرمزة تنتقل بين نظامي مستشفى.' },
    optionRationales: [
      { en: 'Storage size is minor beside preserved meaning between systems.', ar: 'حجم تخزين بسيط بجانب معنى محفوظ بين أنظمة.' },
      { en: 'Correct — shared codes preserve meaning and let safety rules act.', ar: 'صحيح — رموز مشتركة تحفظ معنى وتتيح قواعد سلامة تصرفاً.' },
      { en: 'Patient readability is not why coding improves exchange safety.', ar: 'قابلية قراءة مريض ليست سبب تحسين ترميز سلامة تبادل.' },
      { en: 'Coded data still require consent and privacy protection always.', ar: 'بيانات مرمزة ما زالت تتطلب موافقة وحماية خصوصية دائماً.' },
    ],
  },
  'q-L17-018-06': {
    vignette: { en: 'External records show an allergy the patient denies having.', ar: 'سجلات خارجية تظهر حساسية ينفيها مريض.' },
    optionRationales: [
      { en: 'Confirming without clarification may deny needed treatment unnecessarily long-term.', ar: 'تأكيد دون توضيح قد يحرم علاجاً لازماً بلا ضرورة طويلاً.' },
      { en: 'Correct — hold drug, clarify history with patient and source, document.', ar: 'صحيح — أوقف دواء، وضح تاريخاً مع مريض ومصدر، ووثق.' },
      { en: 'Deleting external data exceeds authority and hides safety information.', ar: 'حذف بيانات خارجية يتجاوز سلطة ويخفي معلومات سلامة.' },
      { en: 'Giving it undocumented risks reaction if the allergy is real.', ar: 'إعطاؤه دون توثيق يخاطر تفاعلاً إن كانت حساسية حقيقية.' },
    ],
  },
  'q-L17-018-07': {
    vignette: { en: 'A vendor deliberately obstructs data sharing between hospitals.', ar: 'مورد يعيق عمداً مشاركة بيانات بين مستشفيات.' },
    optionRationales: [
      { en: 'Encryption protects data in transit; it does not block exchange.', ar: 'تشفير يحمي بيانات أثناء نقل؛ لا يعيق تبادلاً.' },
      { en: 'Correct — interfering with access, exchange or use is information blocking.', ar: 'صحيح — تدخل بوصول أو تبادل أو استخدام حجب معلومات.' },
      { en: 'Patient record restrictions are a separate access-rights issue entirely.', ar: 'قيود سجل مريض قضية حقوق وصول منفصلة كلياً.' },
      { en: 'Coded exchange enables sharing rather than blocking information flow.', ar: 'تبادل مرمز يمكّن مشاركة بدلاً من حجب تدفق معلومات.' },
    ],
  },
  'q-L17-018-08': {
    vignette: { en: 'An exchanged result arrives for a patient on the ward.', ar: 'نتيجة متبادلة تصل لمريض في جناح.' },
    optionRationales: [
      { en: 'Document font has no bearing on safe clinical action.', ar: 'خط مستند لا علاقة له بإجراء سريري آمن.' },
      { en: 'Correct — verify patient identity plus result date and time first.', ar: 'صحيح — تحقق هوية مريض وتاريخ نتيجة ووقتها أولاً.' },
      { en: 'Document length does not establish identity, currency or validity.', ar: 'طول مستند لا يثبت هوية أو حداثة أو صلاحية.' },
      { en: 'Sending IT department name is irrelevant to clinical safety.', ar: 'اسم قسم تقنية مرسل غير مهم لسلامة سريرية.' },
    ],
  },
  'q-L17-018-09': {
    vignette: { en: 'One patient has two separate records in the exchange.', ar: 'مريض واحد لديه سجلان منفصلان في تبادل.' },
    optionRationales: [
      { en: 'Storage cost is trivial beside fragmented clinical history risks.', ar: 'تكلفة تخزين تافهة بجانب مخاطر تاريخ سريري مجزأ.' },
      { en: 'Correct — split histories hide allergies, results and orders from clinicians.', ar: 'صحيح — تواريخ مقسمة تخفي حساسيات ونتائج وأوامر عن سريريين.' },
      { en: 'System speed is minor compared with missed allergy information.', ar: 'سرعة نظام بسيطة مقارنة بمعلومات حساسية فائتة خطيرة.' },
      { en: 'Printing costs do not capture the patient-safety problem here.', ar: 'تكاليف طباعة لا تلتقط مشكلة سلامة مريض هنا.' },
    ],
  },
  'q-L17-018-10': {
    vignette: { en: 'A patient opts out of record sharing through exchange.', ar: 'يختار مريض عدم مشاركة سجل عبر تبادل.' },
    optionRationales: [
      { en: 'Safety benefits do not override a patient\'s sharing choice.', ar: 'فوائد سلامة لا تتجاوز اختيار مريض بشأن مشاركة.' },
      { en: 'Correct — respect choice, follow process, seek agreed direct information.', ar: 'صحيح — احترم اختياراً، اتبع عملية، اطلب معلومات مباشرة متفقاً عليها.' },
      { en: 'Refusing care for opting out is coercive and unethical.', ar: 'رفض رعاية لعدم مشاركة قسري وغير أخلاقي تماماً.' },
      { en: 'Opting out is a right, not non-compliance to label.', ar: 'عدم مشاركة حق، لا عدم التزام يُوصم به.' },
    ],
  },
  'q-L17-018-11': {
    vignette: { en: 'An interface sends only unstructured free-text documents onward.', ar: 'واجهة ترسل فقط مستندات نص حر غير منظمة.' },
    optionRationales: [
      { en: 'Unstructured text can be stored; acting on it is problem.', ar: 'نص غير منظم يمكن تخزينه؛ تصرف عليه هو مشكلة.' },
      { en: 'Correct — receiving systems cannot reliably trigger alerts from free text.', ar: 'صحيح — أنظمة مستقبلة لا تستطيع بموثوقية إطلاق تنبيهات من نص حر.' },
      { en: 'Clinicians can read text; machines cannot reliably interpret it.', ar: 'سريريون يستطيعون قراءة نص؛ آلات لا تفسره بموثوقية.' },
      { en: 'Free text still needs full security and privacy protection.', ar: 'نص حر ما زال يحتاج حماية أمن وخصوصية كاملة.' },
    ],
  },
  'q-L17-018-12': {
    vignette: { en: 'A care-home paper medication chart arrives with a patient.', ar: 'جدول أدوية ورقي لدار رعاية يصل مع مريض.' },
    optionRationales: [
      { en: 'Unchecked transcription copies errors straight into the hospital record.', ar: 'نسخ دون فحص ينقل أخطاء مباشرة لسجل مستشفى.' },
      { en: 'Correct — reconcile chart with patient, carers and pharmacy, documenting discrepancies.', ar: 'صحيح — طابق جدولاً مع مريض ومقدمي رعاية وصيدلية، موثقاً تناقضات.' },
      { en: 'Paper charts contain valuable medication history despite not being electronic.', ar: 'جداول ورقية تحتوي تاريخ أدوية قيماً رغم عدم إلكترونيتها.' },
      { en: 'Patient memory alone is unreliable for complex medication regimens.', ar: 'ذاكرة مريض وحدها غير موثوقة لأنظمة أدوية معقدة.' },
    ],
  },
  // quiz-NV-L17-019 — Mobile Health Applications in Patient Care
  'q-L17-019-01': {
    vignette: { en: 'A patient asks whether to download a health application.', ar: 'يسأل مريض ما إذا يحمل تطبيقاً صحياً.' },
    optionRationales: [
      { en: 'Download counts measure popularity, not improved patient outcomes whatsoever.', ar: 'أعداد تحميل تقيس شعبية، لا نتائج مرضى محسنة إطلاقاً.' },
      { en: 'Correct — ask first whether evidence shows relevant outcome improvement.', ar: 'صحيح — اسأل أولاً ما إذا أظهر دليل تحسن نتيجة ذات صلة.' },
      { en: 'Colourful design does not establish clinical benefit or safety.', ar: 'تصميم ملون لا يثبت فائدة سريرية أو سلامة.' },
      { en: 'Hospital cost matters after benefit, safety and privacy evidence.', ar: 'تكلفة مستشفى تهم بعد دليل فائدة وسلامة وخصوصية.' },
    ],
  },
  'q-L17-019-02': {
    vignette: { en: 'An app claims to adjust insulin doses automatically itself.', ar: 'تطبيق يدعي تعديل جرعات إنسولين تلقائياً بنفسه.' },
    optionRationales: [
      { en: 'Automation without clearance can automate dangerous dosing errors rapidly.', ar: 'أتمتة دون تصريح قد تؤتمت أخطاء جرعات خطيرة بسرعة.' },
      { en: 'Correct — check regulatory clearance; dose decisions remain with prescriber.', ar: 'صحيح — تحقق تصريحاً تنظيمياً؛ قرارات جرعة تبقى مع واصف.' },
      { en: 'Patient testing exposes them to unvalidated dosing algorithm risk.', ar: 'اختبار مريض يعرضه لخطر خوارزمية جرعات غير موثقة.' },
      { en: 'App-store presence is not regulatory safety approval for dosing.', ar: 'وجود بمتجر تطبيقات ليس موافقة سلامة تنظيمية لجرعات.' },
    ],
  },
  'q-L17-019-03': {
    vignette: { en: 'An app requests extensive permissions before first use.', ar: 'تطبيق يطلب أذونات واسعة قبل استخدام أول.' },
    optionRationales: [
      { en: 'Icon recognisability has nothing to do with patient privacy.', ar: 'قابلية تعرف أيقونة لا علاقة لها بخصوصية مريض.' },
      { en: 'Correct — ask what data leave device and reach third parties.', ar: 'صحيح — اسأل أي بيانات تغادر جهازاً وتصل أطرافاً ثالثة.' },
      { en: 'Offline function is convenience, not the key privacy question.', ar: 'وظيفة دون اتصال راحة، لا سؤال خصوصية أساسي.' },
      { en: 'Update frequency matters less than data sharing and advertising use.', ar: 'وتيرة تحديث أقل أهمية من مشاركة بيانات واستخدام إعلاني.' },
    ],
  },
  'q-L17-019-04': {
    vignette: { en: 'A complex app is given to a patient with low digital literacy.', ar: 'تطبيق معقد يعطى لمريض ذي محو أمية رقمية منخفض.' },
    optionRationales: [
      { en: 'Modernity does not overcome unusable complexity for this patient.', ar: 'حداثة لا تتغلب تعقيداً غير قابل لاستخدام لهذا مريض.' },
      { en: 'Correct — added difficulty without usable benefit leads to abandonment.', ar: 'صحيح — صعوبة مضافة دون فائدة قابلة لاستخدام تؤدي لهجر.' },
      { en: 'Unsupported complexity worsens, rather than improves, clinical outcomes generally.', ar: 'تعقيد غير مدعوم يسوء نتائج سريرية بدلاً من تحسينها عموماً.' },
      { en: 'Apps do not automatically simplify themselves for struggling users.', ar: 'تطبيقات لا تبسط نفسها تلقائياً لمستخدمين يعانون أبداً.' },
    ],
  },
  'q-L17-019-05': {
    vignette: { en: 'Designers choose features to improve medication adherence support.', ar: 'مصممون يختارون ميزات لتحسين دعم التزام أدوية.' },
    optionRationales: [
      { en: 'Social feeds have weak adherence evidence and privacy downsides.', ar: 'خلاصات اجتماعية دليل التزام ضعيف وعيوب خصوصية واضحة.' },
      { en: 'Correct — simple timely reminders tied to routine have strongest evidence.', ar: 'صحيح — تذكيرات بسيطة في وقتها مرتبطة بروتين أقوى دليل.' },
      { en: 'Animated backgrounds entertain without reliably changing medication-taking behaviour.', ar: 'خلفيات متحركة تسلي دون تغيير سلوك تناول دواء بموثوقية.' },
      { en: 'Points alone are weaker than routine-linked timely reminder support.', ar: 'نقاط وحدها أضعف من دعم تذكير مرتبط بروتين.' },
    ],
  },
  'q-L17-019-06': {
    vignette: { en: 'Home readings come from an unvalidated wrist blood-pressure device.', ar: 'قراءات منزلية تأتي من جهاز ضغط معصم غير موثق.' },
    optionRationales: [
      { en: 'Adjusting treatment on unvalidated readings risks harmful overtreatment decisions.', ar: 'تعديل علاج على قراءات غير موثقة يخاطر قرارات إفراط ضارة.' },
      { en: 'Correct — note device and technique, remeasure validated, interpret cautiously.', ar: 'صحيح — لاحظ جهازاً وتقنية، أعد قياساً موثقاً، فسر بحذر.' },
      { en: 'Discarding everything wastes trend information that cautious review can use.', ar: 'رمي كل شيء يهدر معلومات اتجاه تستطيع مراجعة حذرة استخدامها.' },
      { en: 'Stopping monitoring loses useful data instead of improving technique.', ar: 'إيقاف مراقبة يفقد بيانات مفيدة بدلاً من تحسين تقنية.' },
    ],
  },
  'q-L17-019-07': {
    vignette: { en: 'A symptom checker reassures a patient with worrying symptoms.', ar: 'مدقق أعراض يطمئن مريضاً ذا أعراض مقلقة.' },
    optionRationales: [
      { en: 'Battery use is trivial beside false reassurance delaying care.', ar: 'استخدام بطارية تافه بجانب طمأنينة كاذبة تؤخر رعاية.' },
      { en: 'Correct — checkers can falsely reassure or alarm without clinical assessment.', ar: 'صحيح — مدققات قد تطمئن أو تنذر زوراً دون تقييم سريري.' },
      { en: 'Subscription cost is not the clinical safety harm described.', ar: 'تكلفة اشتراك ليست ضرر سلامة سريرية موصوفاً هنا.' },
      { en: 'Multiple languages improve access rather than causing this harm.', ar: 'لغات متعددة تحسن وصولاً بدلاً من سبب هذا ضرر.' },
    ],
  },
  'q-L17-019-08': {
    vignette: { en: 'App data never reach the hospital clinical record system.', ar: 'بيانات تطبيق لا تصل أبداً نظام سجل مستشفى سريري.' },
    optionRationales: [
      { en: 'Phone storage is minor beside conflicting clinical pictures existing.', ar: 'تخزين هاتف بسيط بجانب صور سريرية متعارضة موجودة.' },
      { en: 'Correct — separate records create two versions; teams may act wrongly.', ar: 'صحيح — سجلات منفصلة تخلق نسختين؛ فرق قد تتصرف خطأ.' },
      { en: 'Paper preference does not explain fragmented-record safety risk here.', ar: 'تفضيل ورق لا يفسر خطر سلامة سجل مجزأ هنا.' },
      { en: 'Updatability is unrelated to teams acting on divergent records.', ar: 'قابلية تحديث لا علاقة لها بفرق تتصرف على سجلات متباينة.' },
    ],
  },
  'q-L17-019-09': {
    vignette: { en: 'Marketing claims for a diabetes app sound miraculous.', ar: 'ادعاءات تسويق لتطبيق سكري تبدو معجزة.' },
    optionRationales: [
      { en: 'Step tracking is a modest, plausible app function claim.', ar: 'تتبع خطوات ادعاء وظيفة تطبيق متواضع ومعقول عموماً.' },
      { en: 'Correct — cure and medication-replacement claims demand strong caution immediately.', ar: 'صحيح — ادعاءات شفاء واستبدال دواء تتطلب حذراً شديداً فوراً.' },
      { en: 'Appointment reminders are ordinary administrative app functions, not miraculous.', ar: 'تذكيرات مواعيد وظائف تطبيق إدارية عادية، لا معجزة.' },
      { en: 'Glucose logging records data without claiming to cure disease.', ar: 'تسجيل جلوكوز يسجل بيانات دون ادعاء شفاء مرض.' },
    ],
  },
  'q-L17-019-10': {
    vignette: { en: 'A monitoring app starts collecting daily patient readings.', ar: 'تطبيق مراقبة يبدأ جمع قراءات مرضى يومية.' },
    optionRationales: [
      { en: 'Store ratings do not define who acts on abnormal readings.', ar: 'تقييمات متجر لا تحدد من يتصرف على قراءات شاذة.' },
      { en: 'Correct — agree reviewers, review frequency and abnormal-reading actions beforehand.', ar: 'صحيح — اتفق مراجعين ووتيرة مراجعة وإجراءات قراءات شاذة مسبقاً.' },
      { en: 'Phone brand is irrelevant to safe monitoring responsibilities agreed.', ar: 'علامة هاتف غير مهمة لمسؤوليات مراقبة آمنة متفق عليها.' },
      { en: 'Monitoring supplements clinic visits; promising replacement is unsafe overclaim.', ar: 'مراقبة تكمل زيارات عيادة؛ وعد استبدال ادعاء مفرط غير آمن.' },
    ],
  },
  'q-L17-019-11': {
    vignette: { en: 'Patients must pay to view their own logged data.', ar: 'مرضى يجب دفع لرؤية بياناتهم المسجلة نفسها.' },
    optionRationales: [
      { en: 'Advertising colours are cosmetic beside charging for own data.', ar: 'ألوان إعلان تجميلية بجانب فرض رسوم على بيانات ذاتية.' },
      { en: 'Correct — paywalling own health data exploits patients and creates inequity.', ar: 'صحيح — حجب بيانات صحية ذاتية يستغل مرضى ويخلق عدم مساواة.' },
      { en: 'Frequent updates do not explain this exploitative access concern.', ar: 'تحديثات متكررة لا تفسر قلق وصول استغلالي هذا.' },
      { en: 'Password protection is normal security, not the inequity described.', ar: 'حماية كلمة مرور أمن عادي، لا عدم مساواة موصوفة.' },
    ],
  },
  'q-L17-019-12': {
    vignette: { en: 'A patient has used a self-management app for months.', ar: 'مريض استخدم تطبيق إدارة ذاتية لأشهر.' },
    optionRationales: [
      { en: 'Design liking does not show adherence or symptoms improved.', ar: 'إعجاب تصميم لا يظهر تحسن التزام أو أعراض.' },
      { en: 'Correct — review agreed outcomes like adherence, symptoms or confidence together.', ar: 'صحيح — راجع نتائج متفقاً عليها كالتزام أو أعراض أو ثقة معاً.' },
      { en: 'Opening counts measure engagement, not health benefit achieved actually.', ar: 'أعداد فتح تقيس تفاعلاً، لا فائدة صحية محققة فعلياً.' },
      { en: 'Store reviews are unrepresentative marketing, not individual outcome evaluation.', ar: 'مراجعات متجر تسويق غير ممثل، لا تقييم نتيجة فردية.' },
    ],
  },
};
