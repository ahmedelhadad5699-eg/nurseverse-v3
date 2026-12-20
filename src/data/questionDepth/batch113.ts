/**
 * Phase 113 question depth, batch 113 — quiz-NV-L01-029 (Clinical Integration and Case Synthesis in Nursing Foundations), quiz-NV-L01-030 (Foundations Review, Exam Preparation and Safety Synthesis), quiz-NV-L02-001 (Cells: Structure, Organelles and Function), quiz-NV-L02-002 (Cell Division, Growth and Tissue Repair), quiz-NV-L02-003 (Epithelial, Connective, Muscle and Nervous Tissue), quiz-NV-L02-004 (Homeostasis and Negative Feedback Loops).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH113_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L01-029 — Clinical Integration and Case Synthesis in Nursing Foundations
  'q-L01-029-01': {
    vignette: { en: 'A nurse takes over four unfamiliar patients at the start of a shift.', ar: 'تتسلم ممرضة أربعة مرضى لا تعرفهم في بداية الوردية.' },
    optionRationales: [
      { en: 'Correct — chart, handover and patient together establish the current baseline before acting.', ar: 'صحيح — الملف والتسليم والمريض معاً يحددون خط الأساس الحالي قبل أي تصرف.' },
      { en: 'Medicines given before assessment could be unsafe if the condition has changed.', ar: 'إعطاء الأدوية قبل التقييم قد يكون غير آمن إذا تغيرت الحالة.' },
      { en: 'A care plan written without data would be guesswork, not planned care.', ar: 'خطة رعاية تُكتب دون بيانات تكون تخميناً لا رعاية مخططة.' },
      { en: 'Family contact matters later, but it does not replace assessing the patient first.', ar: 'التواصل مع الأسرة مهم لاحقاً، لكنه لا يحل محل تقييم المريض أولاً.' },
    ],
  },
  'q-L01-029-02': {
    vignette: { en: 'One observation reading is unexpectedly high while the patient looks comfortable.', ar: 'قراءة واحدة للعلامات الحيوية مرتفعة بشكل غير متوقع بينما يبدو المريض مرتاحاً.' },
    optionRationales: [
      { en: 'Recording and moving on leaves a possibly real deterioration unexamined.', ar: 'التسجيل والمضي قدماً يترك تدهوراً محتملاً حقيقياً دون فحص.' },
      { en: 'Treating a single unverified number risks treating measurement error instead of the patient.', ar: 'علاج رقم واحد غير مؤكد يخاطر بعلاج خطأ القياس بدلاً من المريض.' },
      { en: 'Dismissing it as artefact without checking could miss genuine clinical change.', ar: 'تجاهله باعتباره خطأ قياس دون تحقق قد يفوت تغيراً سريرياً حقيقياً.' },
      { en: 'Correct — repeating the measurement and examining the patient confirms whether it is real.', ar: 'صحيح — إعادة القياس وفحص المريض يؤكدان ما إذا كانت القراءة حقيقية.' },
    ],
  },
  'q-L01-029-03': {
    vignette: { en: 'A postoperative patient becomes restless before other observations change noticeably.', ar: 'مريض بعد الجراحة يصبح قلقاً قبل أن تتغير بقية العلامات بشكل ملحوظ.' },
    optionRationales: [
      { en: 'Falling temperature is not the usual earliest warning of deterioration.', ar: 'انخفاض الحرارة ليس عادة أبكر علامة تحذير من التدهور.' },
      { en: 'Correct — breathing rate rises early as the body compensates, often before other signs.', ar: 'صحيح — يرتفع معدل التنفس مبكراً مع تعويض الجسم، غالباً قبل العلامات الأخرى.' },
      { en: 'Rising urine output generally suggests improving perfusion, not early deterioration.', ar: 'زيادة إخراج البول تشير عموماً إلى تحسن التروية لا إلى تدهور مبكر.' },
      { en: 'Widening pulse pressure is not the classic earliest sign nurses watch for.', ar: 'اتساع ضغط النبض ليس العلامة المبكرة الكلاسيكية التي يراقبها الممرضون.' },
    ],
  },
  'q-L01-029-04': {
    vignette: { en: 'A nurse phones the doctor about a patient who is getting worse.', ar: 'تتصل ممرضة بالطبيب بشأن مريض تتدهور حالته.' },
    optionRationales: [
      { en: 'Vague worry gives the responder no trend, severity or timeframe to judge.', ar: 'القلق الغامض لا يعطي المستجيب اتجاهاً أو شدة أو إطاراً زمنياً للحكم.' },
      { en: 'Looking unwell is subjective and does not convey how fast things changed.', ar: 'قول إنه يبدو مريضاً انطباع ذاتي لا ينقل سرعة تغير الحالة.' },
      { en: 'Correct — specific values, timeframe and new confusion communicate trend and urgency clearly.', ar: 'صحيح — القيم المحددة والإطار الزمني والتشوش الجديد تنقل الاتجاه والإلحاح بوضوح.' },
      { en: 'Calling observations abnormal hides which sign changed and by how much.', ar: 'وصف العلامات بأنها غير طبيعية يخفي أي علامة تغيرت وبأي مقدار.' },
    ],
  },
  'q-L01-029-05': {
    vignette: { en: 'Four call bells ring together on a busy medical ward.', ar: 'ترن أربعة أجراس نداء معاً في جناح طبي مزدحم.' },
    optionRationales: [
      { en: 'A routine dressing can wait safely while a breathing problem is assessed.', ar: 'الغيار الروتيني يمكن أن ينتظر بأمان أثناء تقييم مشكلة تنفس.' },
      { en: 'A blanket is comfort care and never outranks threatened breathing.', ar: 'البطانية رعاية راحة ولا تتقدم أبداً على تنفس مهدد.' },
      { en: 'Correct — new breathlessness with falling saturation threatens life and comes first.', ar: 'صحيح — ضيق النفس الجديد مع انخفاض التشبع يهدد الحياة ويأتي أولاً.' },
      { en: 'Discharge paperwork is administrative and yields to any physiological emergency.', ar: 'أوراق الخروج إدارية وتتراجع أمام أي طارئ فسيولوجي.' },
    ],
  },
  'q-L01-029-06': {
    vignette: { en: 'A registered nurse plans work with a trained support colleague.', ar: 'تخطط ممرضة مسجلة العمل مع زميل دعم مدرب.' },
    optionRationales: [
      { en: 'New chest pain needs registered nurse assessment, not delegation to support staff.', ar: 'ألم الصدر الجديد يحتاج تقييم ممرضة مسجلة لا تفويضاً لطاقم الدعم.' },
      { en: 'Correct — routine observations on a stable patient fit a trained colleague scope.', ar: 'صحيح — العلامات الروتينية لمريض مستقر تناسب نطاق زميل مدرب.' },
      { en: 'Deciding escalation is clinical judgement that stays with the registered nurse.', ar: 'قرار التصعيد حكم سريري يبقى لدى الممرضة المسجلة.' },
      { en: 'Teaching insulin to a newly diagnosed patient requires registered nurse education skills.', ar: 'تعليم الأنسولين لمريض مشخص حديثاً يتطلب مهارات تثقيف الممرضة المسجلة.' },
    ],
  },
  'q-L01-029-07': {
    vignette: { en: 'A patient insists something feels wrong although observations look normal.', ar: 'تصر مريضة على أن شيئاً ما خطأ رغم أن العلامات تبدو طبيعية.' },
    optionRationales: [
      { en: 'Correct — patients may sense deterioration before numbers move, so reassess and monitor closer.', ar: 'صحيح — قد يشعر المرضى بالتدهور قبل تحرك الأرقام، فأعد التقييم وراقب عن قرب.' },
      { en: 'Reassurance from numbers alone dismisses an early warning the patient is giving.', ar: 'الطمأنة بالأرقام وحدها تتجاهل تحذيراً مبكراً تقدمه المريضة.' },
      { en: 'Labelling her anxious records an assumption instead of investigating her concern.', ar: 'وصفها بالقلقة يسجل افتراضاً بدلاً من التحقق من مخاوفها.' },
      { en: 'Waiting for the routine round could let early deterioration progress unnoticed.', ar: 'انتظار الجولة الروتينية قد يترك تدهوراً مبكراً يتقدم دون ملاحظة.' },
    ],
  },
  'q-L01-029-08': {
    vignette: { en: 'A student asks what pulling foundation knowledge together actually means.', ar: 'يسأل طالب عما يعنيه فعلاً تجميع معرفة الأساسيات معاً.' },
    optionRationales: [
      { en: 'Separate facts alone do not guide decisions for a real patient.', ar: 'الحقائق المنفصلة وحدها لا توجه القرارات لمريض حقيقي.' },
      { en: 'Correct — integration applies assessment, safety and communication together to one patient now.', ar: 'صحيح — التكامل يطبق التقييم والسلامة والتواصل معاً على مريض واحد الآن.' },
      { en: 'Blindly following a plan ignores changes the patient is showing today.', ar: 'اتباع الخطة دون تفكير يتجاهل التغيرات التي يظهرها المريض اليوم.' },
      { en: 'Speed without reasoning completes tasks while missing what matters clinically.', ar: 'السرعة دون تفكير تنجز المهام بينما تفوت ما يهم سريرياً.' },
    ],
  },
  'q-L01-029-09': {
    vignette: { en: 'The chart lists an allergy the patient says she does not have.', ar: 'يذكر الملف حساسية تقول المريضة إنها ليست لديها.' },
    optionRationales: [
      { en: 'Correct — asking the patient and verifying the source resolves which record is right.', ar: 'صحيح — سؤال المريضة والتحقق من المصدر يحسم أي سجل هو الصحيح.' },
      { en: 'Charts contain transcription errors, so trusting them blindly can cause harm.', ar: 'الملفات تحوي أخطاء نسخ، فالثقة العمياء بها قد تسبب ضرراً.' },
      { en: 'Memory also fails, so the patient account alone is not proof either.', ar: 'الذاكرة تخطئ أيضاً، فقول المريضة وحده ليس دليلاً كذلك.' },
      { en: 'Recording both without action leaves a safety discrepancy unresolved for others.', ar: 'تسجيل الاثنين دون تصرف يترك تعارض سلامة دون حل للآخرين.' },
    ],
  },
  'q-L01-029-10': {
    vignette: { en: 'A nurse gave pain relief and returns to check the patient.', ar: 'أعطت ممرضة مسكن ألم وعادت للاطمئنان على المريض.' },
    optionRationales: [
      { en: 'Recording an order shows instruction, not whether treatment worked.', ar: 'تسجيل الأمر يبين التعليمات لا ما إذا نجح العلاج.' },
      { en: 'Documenting completion proves the task happened, not that it helped.', ar: 'توثيق الإنجاز يثبت حدوث المهمة لا أنها أفادت.' },
      { en: 'Handover passes information on but does not evaluate the outcome itself.', ar: 'التسليم ينقل المعلومات لكنه لا يقيم النتيجة نفسها.' },
      { en: 'Correct — reassessment against the intended outcome shows whether the intervention worked.', ar: 'صحيح — إعادة التقييم مقابل النتيجة المقصودة تبين ما إذا نجح التدخل.' },
    ],
  },
  'q-L01-029-11': {
    vignette: { en: 'Short staffing leaves one patient waiting far too long for care.', ar: 'نقص الطاقم يترك مريضاً ينتظر الرعاية طويلاً جداً.' },
    optionRationales: [
      { en: 'Family help is welcome support, not a substitute for safe staffing.', ar: 'مساعدة الأسرة دعم مرحب به وليست بديلاً عن توظيف آمن.' },
      { en: 'Skipping documentation hides care gaps and creates legal and safety risks.', ar: 'تخطي التوثيق يخفي فجوات الرعاية ويخلق مخاطر قانونية وسلامة.' },
      { en: 'Delaying everyone equally ignores that some patients face greater risk.', ar: 'تأخير الجميع بالتساوي يتجاهل أن بعض المرضى يواجهون خطراً أكبر.' },
      { en: 'Correct — escalating the gap and prioritising by risk addresses cause and danger.', ar: 'صحيح — تصعيد الفجوة وترتيب الأولويات حسب الخطر يعالج السبب والخطر.' },
    ],
  },
  'q-L01-029-12': {
    vignette: { en: 'A student works through a deteriorating patient scenario step by step.', ar: 'يمر طالب عبر سيناريو مريض متدهور خطوة بخطوة.' },
    optionRationales: [
      { en: 'Reporting before assessing gives others no data to act upon.', ar: 'الإبلاغ قبل التقييم لا يعطي الآخرين بيانات للتصرف بناء عليها.' },
      { en: 'Acting before assessing risks treating the wrong problem entirely.', ar: 'التصرف قبل التقييم يخاطر بعلاج المشكلة الخاطئة تماماً.' },
      { en: 'Correct — assess, interpret, prioritise, act, then reassess forms sound clinical reasoning.', ar: 'صحيح — التقييم والتفسير والأولوية والتصرف ثم إعادة التقييم يشكل تفكيراً سريرياً سليماً.' },
      { en: 'Documenting first records nothing useful while the patient still needs assessment.', ar: 'التوثيق أولاً لا يسجل شيئاً مفيداً بينما المريض ما زال يحتاج تقييماً.' },
    ],
  },
  // quiz-NV-L01-030 — Foundations Review, Exam Preparation and Safety Synthesis
  'q-L01-030-01': {
    vignette: { en: 'A foundation student reviews what the first level should have built.', ar: 'يراجع طالب الأساسيات ما كان يجب أن يبنيه المستوى الأول.' },
    optionRationales: [
      { en: 'Filing and stock tasks are clerical, not core clinical capabilities.', ar: 'مهام الملفات والمخزون إدارية وليست قدرات سريرية أساسية.' },
      { en: 'Diagnosing, prescribing and operating sit outside foundation nursing scope.', ar: 'التشخيص والوصف والجراحة خارج نطاق تمريض الأساسيات.' },
      { en: 'Correct — assessing, spotting danger, safe medicines, infection prevention and communication underpin everything.', ar: 'صحيح — التقييم واكتشاف الخطر وسلامة الأدوية ومنع العدوى والتواصل أساس كل شيء.' },
      { en: 'Teaching, research and leadership build later on these foundation abilities.', ar: 'التعليم والبحث والقيادة تُبنى لاحقاً على قدرات الأساسيات هذه.' },
    ],
  },
  'q-L01-030-02': {
    vignette: { en: 'An exam candidate faces a long scenario question with four options.', ar: 'يواجه مرشح امتحان سؤال سيناريو طويلاً بأربعة خيارات.' },
    optionRationales: [
      { en: 'Correct — understanding the stem first prevents picking a true but irrelevant statement.', ar: 'صحيح — فهم نص السؤال أولاً يمنع اختيار عبارة صحيحة لكن غير ذات صلة.' },
      { en: 'Option length is a test-taking myth, not a guide to correctness.', ar: 'طول الخيار خرافة امتحانات وليس دليلاً على الصحة.' },
      { en: 'Counting options tells nothing about what the question asks.', ar: 'عد الخيارات لا يخبر شيئاً عما يسأله السؤال.' },
      { en: 'A familiar word may be a distractor planted to mislead.', ar: 'الكلمة المألوفة قد تكون مشتتاً مزروعاً للتضليل.' },
    ],
  },
  'q-L01-030-03': {
    vignette: { en: 'Two answers look right for a patient who is currently stable.', ar: 'تبدو إجابتان صحيحتين لمريض مستقر حالياً.' },
    optionRationales: [
      { en: 'Mentioning a doctor does not make an option clinically correct.', ar: 'ذكر الطبيب لا يجعل الخيار صحيحاً سريرياً.' },
      { en: 'Intervening blindly in a stable patient may treat the wrong problem.', ar: 'التدخل الأعمى في مريض مستقر قد يعالج المشكلة الخاطئة.' },
      { en: 'Brevity has no relationship to which answer is safest.', ar: 'الاختصار لا علاقة له بالإجابة الأكثر أماناً.' },
      { en: 'Correct — with stability, more assessment data decides which intervention fits.', ar: 'صحيح — مع الاستقرار، بيانات تقييم إضافية تقرر التدخل المناسب.' },
    ],
  },
  'q-L01-030-04': {
    vignette: { en: 'A nurse is about to give a prescribed medicine at the bedside.', ar: 'ممرضة على وشك إعطاء دواء موصوف عند السرير.' },
    optionRationales: [
      { en: 'Correct — two identifiers, such as name and date of birth, confirm identity.', ar: 'صحيح — معرفان مثل الاسم وتاريخ الميلاد يؤكدان الهوية.' },
      { en: 'One identifier is too easily confused between similar patients.', ar: 'معرف واحد يسهل الخلط به بين مرضى متشابهين.' },
      { en: 'Standard practice requires two identifiers, not an extra third check.', ar: 'الممارسة القياسية تتطلب معرفين لا فحصاً ثالثاً إضافياً.' },
      { en: 'Bed numbers change when patients move and never identify a person.', ar: 'أرقام الأسرة تتغير عند نقل المرضى ولا تعرف شخصاً أبداً.' },
    ],
  },
  'q-L01-030-05': {
    vignette: { en: 'An examiner watches a student prepare medicines for administration.', ar: 'يراقب ممتحن طالباً يحضر الأدوية للإعطاء.' },
    optionRationales: [
      { en: 'Speed saves minutes but sacrifices the checks that prevent errors.', ar: 'السرعة توفر دقائق لكنها تضحي بالفحوص التي تمنع الأخطاء.' },
      { en: 'Correct — allergy checking and independent calculation catch most medication errors early.', ar: 'صحيح — فحص الحساسية والحساب المستقل يلتقطان معظم أخطاء الأدوية مبكراً.' },
      { en: 'Late documentation leaves the record inaccurate for the next clinician.', ar: 'التوثيق المتأخر يترك السجل غير دقيق للسريري التالي.' },
      { en: 'Patient confirmation helps but never replaces professional safety checks.', ar: 'تأكيد المريض يساعد لكنه لا يحل أبداً محل فحوص السلامة المهنية.' },
    ],
  },
  'q-L01-030-06': {
    vignette: { en: 'A candidate finishes an exam with time still remaining.', ar: 'ينهي مرشح امتحاناً وما زال لديه وقت متبق.' },
    optionRationales: [
      { en: 'Recopying answers wastes time and invites transcription mistakes.', ar: 'إعادة نسخ الإجابات تهدر الوقت وتدعو لأخطاء النقل.' },
      { en: 'Changing answers on instinct often overturns correct reasoning.', ar: 'تغيير الإجابات بالحدس غالباً يقلب تفكيراً صحيحاً.' },
      { en: 'Leaving early abandons a chance to catch real errors.', ar: 'المغادرة مبكراً تتخلى عن فرصة لالتقاط أخطاء حقيقية.' },
      { en: 'Correct — revisiting marked items and re-reasoning them finds genuine mistakes.', ar: 'صحيح — العودة للأسئلة المعلّمة وإعادة التفكير فيها تجد الأخطاء الحقيقية.' },
    ],
  },
  'q-L01-030-07': {
    vignette: { en: 'A student blanks on a scenario question during an exam.', ar: 'يتجمد طالب أمام سؤال سيناريو أثناء امتحان.' },
    optionRationales: [
      { en: 'Cost and convenience never outrank a threatened airway or circulation.', ar: 'التكلفة والراحة لا تتقدمان أبداً على مجرى هواء أو دورة مهددة.' },
      { en: 'Correct — airway, breathing, circulation and safety settle most scenario priorities.', ar: 'صحيح — مجرى الهواء والتنفس والدورة والسلامة تحسم معظم أولويات السيناريو.' },
      { en: 'Paperwork matters, but it does not resolve physiological priority questions.', ar: 'الأوراق مهمة لكنها لا تحسم أسئلة الأولوية الفسيولوجية.' },
      { en: 'Speed and efficiency can actively harm when safety is at stake.', ar: 'السرعة والكفاءة قد تضران فعلياً عندما تكون السلامة على المحك.' },
    ],
  },
  'q-L01-030-08': {
    vignette: { en: 'A nurse finishes wound care and moves to the next patient.', ar: 'تنهي ممرضة رعاية جرح وتنتقل للمريض التالي.' },
    optionRationales: [
      { en: 'Gloves worn all shift carry organisms from patient to patient.', ar: 'القفازات الملبوسة طوال الوردية تنقل الكائنات من مريض لآخر.' },
      { en: 'Correct — hand hygiene between patients and tasks breaks cross-infection chains.', ar: 'صحيح — نظافة اليدين بين المرضى والمهام تكسر سلاسل العدوى المتصالبة.' },
      { en: 'Invisible contamination spreads infection long before soil is visible.', ar: 'التلوث غير المرئي ينشر العدوى قبل ظهور الأوساخ بوقت طويل.' },
      { en: 'Hourly gel ignores the moments when transmission actually occurs.', ar: 'الجل كل ساعة يتجاهل اللحظات التي يحدث فيها الانتقال فعلياً.' },
    ],
  },
  'q-L01-030-09': {
    vignette: { en: 'A patient receives pain relief and settles quietly in bed.', ar: 'يتلقى مريض مسكن ألم ويستقر بهدوء في السرير.' },
    optionRationales: [
      { en: 'Correct — reassessing pain and response shows whether relief actually worked.', ar: 'صحيح — إعادة تقييم الألم والاستجابة تبين ما إذا نجح المسكن فعلاً.' },
      { en: 'Discharge planning does not tell whether pain is controlled.', ar: 'تخطيط الخروج لا يخبر ما إذا كان الألم مسيطراً عليه.' },
      { en: 'A new scale measures pain but cannot replace reassessment itself.', ar: 'مقياس جديد يقيس الألم لكنه لا يحل محل إعادة التقييم نفسها.' },
      { en: 'Quiet may mean exhaustion or sedation, not comfort.', ar: 'الهدوء قد يعني إرهاقاً أو تخديراً لا راحة.' },
    ],
  },
  'q-L01-030-10': {
    vignette: { en: 'A new nurse makes a small medication error on a busy shift.', ar: 'ترتكب ممرضة جديدة خطأ دوائياً صغيراً في وردية مزدحمة.' },
    optionRationales: [
      { en: 'Errors happen to competent beginners and signal learning needs, not unsuitability.', ar: 'الأخطاء تحدث للمبتدئين الأكفاء وتشير لحاجات تعلم لا لعدم ملاءمة.' },
      { en: 'Hiding errors endangers patients and the licence far more.', ar: 'إخفاء الأخطاء يعرض المرضى والترخيص لخطر أكبر بكثير.' },
      { en: 'Small unreported errors repeat and grow into serious harm.', ar: 'الأخطاء الصغيرة غير المبلغة تتكرر وتكبر إلى ضرر جسيم.' },
      { en: 'Correct — reporting every error protects patients and builds safe competence.', ar: 'صحيح — الإبلاغ عن كل خطأ يحمي المرضى ويبني كفاءة آمنة.' },
    ],
  },
  'q-L01-030-11': {
    vignette: { en: 'A priority question includes one option clearly beyond nursing scope.', ar: 'سؤال أولوية يتضمن خياراً واحداً خارج نطاق التمريض بوضوح.' },
    optionRationales: [
      { en: 'Escalation is a legitimate nursing action and often the answer.', ar: 'التصعيد تصرف تمريضي مشروع وغالباً هو الإجابة.' },
      { en: 'Assessment is core nursing work and rarely eliminated first.', ar: 'التقييم عمل تمريضي أساسي ونادراً ما يُستبعد أولاً.' },
      { en: 'Correct — actions outside the nurse role are never the correct choice.', ar: 'صحيح — التصرفات خارج دور الممرضة ليست أبداً الاختيار الصحيح.' },
      { en: 'Reassessment is expected nursing practice after any intervention.', ar: 'إعادة التقييم ممارسة تمريضية متوقعة بعد أي تدخل.' },
    ],
  },
  'q-L01-030-12': {
    vignette: { en: 'A graduate wonders whether foundation skills matter in specialist areas.', ar: 'يتساءل خريج ما إذا كانت مهارات الأساسيات مهمة في التخصصات.' },
    optionRationales: [
      { en: 'Salary depends on many factors beyond foundation competence alone.', ar: 'الراتب يعتمد على عوامل كثيرة تتجاوز كفاءة الأساسيات وحدها.' },
      { en: 'Faster charting is a minor benefit compared with safer care.', ar: 'التوثيق الأسرع فائدة صغيرة مقارنة برعاية أكثر أماناً.' },
      { en: 'Correct — assessment, prioritisation and communication make every specialty safer.', ar: 'صحيح — التقييم والأولوية والتواصل يجعل كل تخصص أكثر أماناً.' },
      { en: 'Foundation abilities are used daily long after the first exam.', ar: 'قدرات الأساسيات تُستخدم يومياً بعد الامتحان الأول بوقت طويل.' },
    ],
  },
  // quiz-NV-L02-001 — Cells: Structure, Organelles and Function
  'q-L02-001-01': {
    vignette: { en: 'A student labels organelles on a diagram of a muscle cell.', ar: 'يسمي طالب العضيات على رسم لخلية عضلية.' },
    optionRationales: [
      { en: 'Correct — mitochondria produce most ATP using oxygen in human cells.', ar: 'صحيح — الميتوكوندريا تنتج معظم ATP باستخدام الأكسجين في الخلايا البشرية.' },
      { en: 'Lysosomes digest waste and microbes rather than generating energy.', ar: 'الليسوسومات تهضم الفضلات والميكروبات بدلاً من توليد الطاقة.' },
      { en: 'The Golgi apparatus packages proteins for delivery, not ATP production.', ar: 'جهاز غولجي يعبئ البروتينات للتسليم لا لإنتاج ATP.' },
      { en: 'The nucleolus assembles ribosomal subunits inside the nucleus.', ar: 'النوية تجمع الوحدات الريبوسومية داخل النواة.' },
    ],
  },
  'q-L02-001-02': {
    vignette: { en: 'A genetics lesson asks where the instruction manual of the cell sits.', ar: 'درس وراثة يسأل أين يوجد دليل تعليمات الخلية.' },
    optionRationales: [
      { en: 'Ribosomes read messenger copies but store no DNA themselves.', ar: 'الريبوسومات تقرأ نسخاً رسولية لكنها لا تخزن DNA نفسها.' },
      { en: 'The plasma membrane controls entry and exit, not genetic storage.', ar: 'الغشاء البلازمي يتحكم في الدخول والخروج لا في التخزين الوراثي.' },
      { en: 'Correct — nuclear DNA holds instructions for every protein the cell makes.', ar: 'صحيح — DNA النووي يحمل تعليمات كل بروتين تصنعه الخلية.' },
      { en: 'Lysosomes contain digestive enzymes, not the genetic code.', ar: 'الليسوسومات تحوي إنزيمات هاضمة لا الشفرة الوراثية.' },
    ],
  },
  'q-L02-001-03': {
    vignette: { en: 'A white cell engulfs bacteria and must destroy them inside.', ar: 'خلية بيضاء تبتلع البكتيريا ويجب أن تدمرها بالداخل.' },
    optionRationales: [
      { en: 'Smooth reticulum makes lipids and detoxifies drugs in liver cells.', ar: 'الشبكة الملساء تصنع الدهون وتزيل سمية الأدوية في خلايا الكبد.' },
      { en: 'Mitochondria generate ATP and do not digest engulfed bacteria.', ar: 'الميتوكوندريا تولد ATP ولا تهضم البكتيريا المبتلعة.' },
      { en: 'Centrioles organise the spindle during cell division instead.', ar: 'المريكزات تنظم المغزل أثناء انقسام الخلية بدلاً من ذلك.' },
      { en: 'Correct — lysosomal enzymes break down bacteria and worn-out organelles for recycling.', ar: 'صحيح — إنزيمات الليسوسوم تفكك البكتيريا والعضيات التالفة لإعادة التدوير.' },
    ],
  },
  'q-L02-001-04': {
    vignette: { en: 'A teacher describes the cell membrane as a selective gatekeeper.', ar: 'يصف معلم غشاء الخلية بأنه بواب انتقائي.' },
    optionRationales: [
      { en: 'Equal passage for everything would destroy the cell internal chemistry.', ar: 'المرور المتساوي لكل شيء سيدمر كيمياء الخلية الداخلية.' },
      { en: 'Water-soluble molecules do cross, using channels, carriers or pumps.', ar: 'الجزيئات الذائبة في الماء تعبر فعلاً باستخدام قنوات أو ناقلات أو مضخات.' },
      { en: 'Correct — selective permeability means controlling which substances enter and leave.', ar: 'صحيح — النفاذية الانتقائية تعني التحكم في المواد التي تدخل وتخرج.' },
      { en: 'Substances move both ways; entry is regulated, not forbidden.', ar: 'المواد تتحرك في الاتجاهين؛ الدخول منظم لا ممنوع.' },
    ],
  },
  'q-L02-001-05': {
    vignette: { en: 'A patient with liver disease accumulates a medicine unexpectedly.', ar: 'مريض بمرض كبدي يتراكم لديه دواء بشكل غير متوقع.' },
    optionRationales: [
      { en: 'Rough reticulum makes export proteins, not drug-detoxifying enzymes.', ar: 'الشبكة الخشنة تصنع بروتينات للتصدير لا إنزيمات إزالة سمية الأدوية.' },
      { en: 'The nucleolus builds ribosomal subunits and plays no detoxifying role.', ar: 'النوية تبني الوحدات الريبوسومية ولا دور لها في إزالة السمية.' },
      { en: 'Centrioles serve division and never metabolise medicines.', ar: 'المريكزات تخدم الانقسام ولا تستقلب الأدوية أبداً.' },
      { en: 'Correct — smooth reticulum in hepatocytes holds enzymes that modify many drugs.', ar: 'صحيح — الشبكة الملساء في خلايا الكبد تحمل إنزيمات تعدل أدوية كثيرة.' },
    ],
  },
  'q-L02-001-06': {
    vignette: { en: 'Heart muscle cells look packed with mitochondria under the microscope.', ar: 'خلايا عضلة القلب تبدو مكتظة بالميتوكوندريا تحت المجهر.' },
    optionRationales: [
      { en: 'Calcium storage is mainly the sarcoplasmic reticulum job in muscle.', ar: 'تخزين الكالسيوم وظيفة الشبكة الساركوبلازمية أساساً في العضلات.' },
      { en: 'Correct — nonstop contraction demands continuous oxygen-dependent ATP supply.', ar: 'صحيح — الانقباض المتواصل يتطلب إمداد ATP مستمراً معتمداً على الأكسجين.' },
      { en: 'Clotting factors are synthesised largely by liver cells instead.', ar: 'عوامل التخثر تُصنع أساساً في خلايا الكبد بدلاً من ذلك.' },
      { en: 'Digestion of damaged proteins belongs to lysosomes, not mitochondria.', ar: 'هضم البروتينات التالفة يخص الليسوسومات لا الميتوكوندريا.' },
    ],
  },
  'q-L02-001-07': {
    vignette: { en: 'A fat-soluble medicine reaches a target cell in the bloodstream.', ar: 'دواء ذائب في الدهون يصل إلى خلية مستهدفة في مجرى الدم.' },
    optionRationales: [
      { en: 'Correct — lipid-soluble molecules dissolve through the phospholipid bilayer by diffusion.', ar: 'صحيح — الجزيئات الذائبة في الدهون تذوب عبر الطبقة الفوسفوليبيدية بالانتشار.' },
      { en: 'Pumping with ATP is needed for ions moved against gradients.', ar: 'الضخ بـATP لازم للأيونات المنقولة عكس التدرجات.' },
      { en: 'Lysosomes digest contents; they do not ferry drugs into cells.', ar: 'الليسوسومات تهضم المحتويات؛ لا تنقل الأدوية إلى الخلايا.' },
      { en: 'The nucleus stores DNA and is not a drug entry route.', ar: 'النواة تخزن DNA وليست طريق دخول للدواء.' },
    ],
  },
  'q-L02-001-08': {
    vignette: { en: 'A nurse explains where digoxin acts on heart cells.', ar: 'تشرح ممرضة أين يعمل الديجوكسين على خلايا القلب.' },
    optionRationales: [
      { en: 'Correct — the sodium-potassium pump is a protein sitting in the plasma membrane.', ar: 'صحيح — مضخة الصوديوم والبوتاسيوم بروتين موجود في الغشاء البلازمي.' },
      { en: 'The Golgi apparatus packages proteins and holds no such pump.', ar: 'جهاز غولجي يعبئ البروتينات ولا يحمل مضخة كهذه.' },
      { en: 'Ribosomes build proteins; the pump works at the surface membrane.', ar: 'الريبوسومات تبني البروتينات؛ المضخة تعمل عند الغشاء السطحي.' },
      { en: 'The pump is not confined to the nuclear envelope at all.', ar: 'المضخة ليست محصورة في الغلاف النووي إطلاقاً.' },
    ],
  },
  'q-L02-001-09': {
    vignette: { en: 'A toxin destroys most ribosomes inside a liver cell.', ar: 'سم يدمر معظم الريبوسومات داخل خلية كبدية.' },
    optionRationales: [
      { en: 'Oxygen diffusion is passive and needs no ribosomes.', ar: 'انتشار الأكسجين سلبي ولا يحتاج ريبوسومات.' },
      { en: 'Correct — without ribosomes, messenger RNA cannot be translated into protein.', ar: 'صحيح — دون ريبوسومات لا يمكن ترجمة RNA الرسول إلى بروتين.' },
      { en: 'Osmosis moves water across membranes independently of ribosomes.', ar: 'التناضح يحرك الماء عبر الأغشية مستقلاً عن الريبوسومات.' },
      { en: 'DNA remains stored in the nucleus even without ribosomes.', ar: 'يبقى DNA مخزناً في النواة حتى دون ريبوسومات.' },
    ],
  },
  'q-L02-001-10': {
    vignette: { en: 'A severely anaemic patient becomes breathless climbing a few steps.', ar: 'مريض بفقر دم شديد يلهث عند صعود درجات قليلة.' },
    optionRationales: [
      { en: 'Lysosomal enzymes are not digesting muscle in anaemia.', ar: 'الإنزيمات الليسوسومية لا تهضم العضلات في فقر الدم.' },
      { en: 'Transcription continues; the problem is oxygen delivery, not DNA reading.', ar: 'النسخ يستمر؛ المشكلة تسليم الأكسجين لا قراءة DNA.' },
      { en: 'Correct — fewer red cells deliver less oxygen, limiting mitochondrial ATP production.', ar: 'صحيح — قلة الكريات الحمراء تسلم أكسجين أقل فتحد إنتاج ATP الميتوكوندري.' },
      { en: 'Golgi packaging of hormones is unrelated to exertional breathlessness here.', ar: 'تعبئة غولجي للهرمونات لا علاقة لها بضيق النفس الجهدي هنا.' },
    ],
  },
  'q-L02-001-11': {
    vignette: { en: 'During cardiac arrest, tissues are starved of oxygen minute by minute.', ar: 'أثناء توقف القلب تُحرم الأنسجة من الأكسجين دقيقة بعد دقيقة.' },
    optionRationales: [
      { en: 'Ribosomes do not multiply to rescue an oxygen-starved cell.', ar: 'الريبوسومات لا تتكاثر لإنقاذ خلية محرومة من الأكسجين.' },
      { en: 'ATP falls without oxygen, so pumps fail rather than speed up.', ar: 'ينخفض ATP دون أكسجين فتفشل المضخات بدلاً من التسارع.' },
      { en: 'DNA does not double and divide in a dying ischaemic cell.', ar: 'لا يتضاعف DNA وينقسم في خلية إقفارية محتضرة.' },
      { en: 'Correct — ATP collapse stops pumps, sodium and water enter, and cells swell.', ar: 'صحيح — انهيار ATP يوقف المضخات ويدخل الصوديوم والماء وتنتفخ الخلايا.' },
    ],
  },
  'q-L02-001-12': {
    vignette: { en: 'A patient asks why an antibiotic harms bacteria but spares her cells.', ar: 'تسأل مريضة لماذا يضر مضاد حيوي البكتيريا ويحمي خلاياها.' },
    optionRationales: [
      { en: 'Human cells are full of ribosomes making their own proteins.', ar: 'الخلايا البشرية مليئة بالريبوسومات التي تصنع بروتيناتها.' },
      { en: 'Correct — bacterial ribosomes differ structurally, so the drug binds them selectively.', ar: 'صحيح — الريبوسومات البكتيرية تختلف بنيوياً فيرتبط الدواء بها انتقائياً.' },
      { en: 'The drug blocks bacterial protein making; it never dissolves human nuclei.', ar: 'الدواء يمنع صنع البروتين البكتيري؛ لا يذيب أنوية بشرية أبداً.' },
      { en: 'Bacteria generally lack mitochondria, while human cells contain many.', ar: 'البكتيريا تفتقر عموماً للميتوكوندريا بينما الخلايا البشرية تحوي كثيراً منها.' },
    ],
  },
  // quiz-NV-L02-002 — Cell Division, Growth and Tissue Repair
  'q-L02-002-01': {
    vignette: { en: 'A student tracks a skin cell preparing to divide.', ar: 'يتتبع طالب خلية جلدية تستعد للانقسام.' },
    optionRationales: [
      { en: 'G1 is growth and preparation before DNA copying begins.', ar: 'G1 نمو وتحضير قبل بدء نسخ DNA.' },
      { en: 'Telophase ends mitosis with nuclei re-forming around separated chromosomes.', ar: 'الطور النهائي ينهي الانقسام بإعادة تشكل الأنوية حول كروموسومات منفصلة.' },
      { en: 'G2 checks copied DNA and prepares for mitosis itself.', ar: 'G2 يفحص DNA المنسوخ ويحضر للانقسام نفسه.' },
      { en: 'Correct — S phase is when each chromosome is replicated during interphase.', ar: 'صحيح — طور S هو عندما يُنسخ كل كروموسوم أثناء الطور البيني.' },
    ],
  },
  'q-L02-002-02': {
    vignette: { en: 'Under the microscope, chromatids are being pulled toward opposite poles.', ar: 'تحت المجهر تُسحب الكروماتيدات نحو قطبين متقابلين.' },
    optionRationales: [
      { en: 'Correct — anaphase separates sister chromatids to opposite poles of the cell.', ar: 'صحيح — الطور الانفصالي يفصل الكروماتيدات الشقيقة إلى قطبين متقابلين.' },
      { en: 'Metaphase only lines chromosomes up along the cell equator.', ar: 'الطور الاستوائي يصف الكروموسومات فقط على خط استواء الخلية.' },
      { en: 'Telophase re-forms nuclei after separation is already complete.', ar: 'الطور النهائي يعيد تشكيل الأنوية بعد اكتمال الانفصال.' },
      { en: 'Prophase condenses chromosomes and builds the spindle apparatus.', ar: 'الطور التمهيدي يكثف الكروموسومات ويبني جهاز المغزل.' },
    ],
  },
  'q-L02-002-03': {
    vignette: { en: 'A wound edge cell divides to replace lost skin cells.', ar: 'خلية حافة جرح تنقسم لتعويض خلايا جلد مفقودة.' },
    optionRationales: [
      { en: 'Four cells with half chromosomes describes meiosis making gametes.', ar: 'أربع خلايا بنصف الكروموسومات تصف الانقسام المنصف لصنع الأمشاج.' },
      { en: 'Daughter cells with different DNA would break tissue identity.', ar: 'خلايا بنات بـDNA مختلف ستكسر هوية النسيج.' },
      { en: 'Correct — mitosis yields two genetically identical cells with full chromosome sets.', ar: 'صحيح — الانقسام المتساوي يعطي خليتين متطابقتين وراثياً بمجموعات كروموسومات كاملة.' },
      { en: 'One cell with double DNA is a stage before division completes.', ar: 'خلية واحدة بـDNA مضاعف مرحلة قبل اكتمال الانقسام.' },
    ],
  },
  'q-L02-002-04': {
    vignette: { en: 'After a heart attack, part of the heart wall becomes stiff scar.', ar: 'بعد نوبة قلبية يصبح جزء من جدار القلب ندبة صلبة.' },
    optionRationales: [
      { en: 'Skin epithelium divides readily and regenerates after grazes.', ar: 'ظهارة الجلد تنقسم بسهولة وتتجدد بعد الخدوش.' },
      { en: 'Correct — cardiac muscle barely divides, so infarcts heal with non-contractile scar.', ar: 'صحيح — عضلة القلب بالكاد تنقسم فتلتئم الاحتشاءات بندبة غير منقبضة.' },
      { en: 'Intestinal lining renews itself constantly throughout life.', ar: 'بطانة الأمعاء تجدد نفسها باستمرار طوال الحياة.' },
      { en: 'Bone marrow produces new blood cells every day.', ar: 'نخاع العظم ينتج خلايا دم جديدة كل يوم.' },
    ],
  },
  'q-L02-002-05': {
    vignette: { en: 'Chemotherapy leaves a patient with mouth sores and thinning hair.', ar: 'العلاج الكيميائي يترك مريضاً بقروح فم وشعر خفيف.' },
    optionRationales: [
      { en: 'Correct — cytotoxic drugs injure rapidly dividing mucosa and hair follicles too.', ar: 'صحيح — الأدوية السامة للخلايا تؤذي المخاطية وبصيلات الشعر سريعة الانقسام أيضاً.' },
      { en: 'If only tumour cells died, these side effects would not occur.', ar: 'لو ماتت خلايا الورم فقط لما حدثت هذه الآثار الجانبية.' },
      { en: 'Sodium-potassium pump blockade is not how chemotherapy causes sores.', ar: 'منع مضخة الصوديوم والبوتاسيوم ليس كيفية تسبب العلاج الكيميائي بالقروح.' },
      { en: 'These drugs often trigger cell death rather than stopping apoptosis.', ar: 'هذه الأدوية غالباً تثير موت الخلية بدلاً من إيقاف الاستماتة.' },
    ],
  },
  'q-L02-002-06': {
    vignette: { en: 'A lecturer calls one protein the guardian of the genome.', ar: 'يسمي محاضر بروتيناً واحداً حارس الجينوم.' },
    optionRationales: [
      { en: 'Speeding division at checkpoints would spread damaged DNA dangerously.', ar: 'تسريع الانقسام عند نقاط الفحص سينشر DNA تالفاً بشكل خطير.' },
      { en: 'Energy storage as ATP is mitochondrial work, not this protein.', ar: 'تخزين الطاقة كـATP عمل ميتوكوندري لا عمل هذا البروتين.' },
      { en: 'Correct — p53 senses DNA damage, pausing the cycle or triggering apoptosis.', ar: 'صحيح — p53 يستشعر تلف DNA فيوقف الدورة أو يثير الاستماتة.' },
      { en: 'Ribosome assembly in the nucleolus is a different job entirely.', ar: 'تجميع الريبوسومات في النوية وظيفة مختلفة تماماً.' },
    ],
  },
  'q-L02-002-07': {
    vignette: { en: 'A diabetic patient surgical wound granulates very slowly.', ar: 'جرح جراحي لمريض سكري يتكون نسيجه الحبيبي ببطء شديد.' },
    optionRationales: [
      { en: 'Correct — high glucose and poor perfusion starve proliferation and granulation formation.', ar: 'صحيح — ارتفاع السكر وضعف التروية يجوعان التكاثر وتكوين النسيج الحبيبي.' },
      { en: 'Initial clotting happens early and is not the main delay here.', ar: 'التخثر الأولي يحدث مبكراً وليس التأخير الرئيسي هنا.' },
      { en: 'Neuron death does not explain slow wound granulation.', ar: 'موت العصبونات لا يفسر بطء تحبب الجرح.' },
      { en: 'Meiosis makes gametes and never occurs in a wound bed.', ar: 'الانقسام المنصف يصنع الأمشاج ولا يحدث أبداً في قاع جرح.' },
    ],
  },
  'q-L02-002-08': {
    vignette: { en: 'A biopsy report describes a tumour invading nearby tissue.', ar: 'تقرير خزعة يصف ورماً يغزو النسيج المجاور.' },
    optionRationales: [
      { en: 'Slow encapsulated growth is typical benign behaviour, not malignant.', ar: 'النمو البطيء المغلف سلوك حميد نموذجي لا خبيث.' },
      { en: 'Malignant tumours frequently need urgent treatment, not none.', ar: 'الأورام الخبيثة تحتاج غالباً علاجاً عاجلاً لا لا شيء.' },
      { en: 'Malignant cells are abnormal in structure and behaviour.', ar: 'الخلايا الخبيثة غير طبيعية في البنية والسلوك.' },
      { en: 'Correct — invasion and metastasis are the defining features of malignancy.', ar: 'صحيح — الغزو والانتشار هما السمتان المحددتان للخباثة.' },
    ],
  },
  'q-L02-002-09': {
    vignette: { en: 'A chemotherapy patient blood count falls about a week after treatment.', ar: 'ينخفض تعداد دم مريض علاج كيميائي بعد أسبوع تقريباً من العلاج.' },
    optionRationales: [
      { en: 'The drug suppresses marrow production rather than stimulating neutrophils.', ar: 'الدواء يكبت إنتاج النخاع بدلاً من تحفيز العدلات.' },
      { en: 'Correct — rapidly dividing marrow precursors are hit, so neutrophils reach their nadir then.', ar: 'صحيح — سلائف النخاع سريعة الانقسام تُضرب فتصل العدلات لأدنى مستوى حينها.' },
      { en: 'Skin division slows temporarily but does not cause neutropenia timing.', ar: 'انقسام الجلد يبطأ مؤقتاً لكنه لا يسبب توقيت نقص العدلات.' },
      { en: 'Lymph node filtering continues; the defect is neutrophil production.', ar: 'ترشيح العقد اللمفية يستمر؛ الخلل في إنتاج العدلات.' },
    ],
  },
  'q-L02-002-10': {
    vignette: { en: 'Damaged tissue cells pause at a checkpoint while DNA is repaired.', ar: 'خلايا نسيج تالف تتوقف عند نقطة فحص أثناء إصلاح DNA.' },
    optionRationales: [
      { en: 'Apoptosis remains available if repair fails; the pause does not remove it.', ar: 'الاستماتة تبقى متاحة إذا فشل الإصلاح؛ التوقف لا يزيلها.' },
      { en: 'Repair pauses reduce mutations rather than increasing them.', ar: 'توقفات الإصلاح تقلل الطفرات بدلاً من زيادتها.' },
      { en: 'Checkpoints regulate mitosis; they never convert it into meiosis.', ar: 'نقاط الفحص تنظم الانقسام المتساوي؛ لا تحوله أبداً لمنصف.' },
      { en: 'Correct — pausing prevents damaged DNA being copied into daughter cells.', ar: 'صحيح — التوقف يمنع نسخ DNA التالف إلى الخلايا البنات.' },
    ],
  },
  'q-L02-002-11': {
    vignette: { en: 'A stroke patient asks whether lost brain cells will grow back.', ar: 'يسأل مريض سكتة ما إذا كانت خلايا الدماغ المفقودة ستنمو مجدداً.' },
    optionRationales: [
      { en: 'Skin renews constantly; mature neurons almost never divide.', ar: 'الجلد يتجدد باستمرار؛ العصبونات الناضجة بالكاد تنقسم أبداً.' },
      { en: 'Correct — mature neurons rarely divide, so losses are largely permanent.', ar: 'صحيح — العصبونات الناضجة نادراً ما تنقسم فالخسائر دائمة إلى حد كبير.' },
      { en: 'Neurons are body cells and never undergo meiosis.', ar: 'العصبونات خلايا جسدية ولا تخضع أبداً للانقسام المنصف.' },
      { en: 'Brain repair is limited and often leaves lasting deficits.', ar: 'إصلاح الدماغ محدود وغالباً يترك عجزاً دائماً.' },
    ],
  },
  'q-L02-002-12': {
    vignette: { en: 'A lump feels fixed, irregular and attached to deeper tissue.', ar: 'كتلة تبدو ثابتة وغير منتظمة وملتصقة بنسيج أعمق.' },
    optionRationales: [
      { en: 'Stronger p53 response would restrain growth, not cause fixation.', ar: 'استجابة p53 أقوى ستقيد النمو لا تسبب الثبات.' },
      { en: 'Dividing once and stopping produces no enlarging fixed mass.', ar: 'الانقسام مرة والتوقف لا ينتج كتلة ثابتة متضخمة.' },
      { en: 'Correct — ignoring contact signals and invading neighbours creates fixed irregular masses.', ar: 'صحيح — تجاهل إشارات التلامس وغزو الجيران يخلق كتلاً ثابتة غير منتظمة.' },
      { en: 'Cells resting permanently in G0 cannot enlarge a tumour.', ar: 'خلايا راقدة دائماً في G0 لا تستطيع تضخيم ورم.' },
    ],
  },
  // quiz-NV-L02-003 — Epithelial, Connective, Muscle and Nervous Tissue
  'q-L02-003-01': {
    vignette: { en: 'A histology slide shows linings of mouth, vessels and airways.', ar: 'شريحة نسيجية تظهر بطانات الفم والأوعية والمجاري الهوائية.' },
    optionRationales: [
      { en: 'Correct — epithelium forms surfaces and linings throughout the body.', ar: 'صحيح — الظهارة تشكل الأسطح والبطانات في كل الجسم.' },
      { en: 'Connective tissue supports and binds rather than lining surfaces.', ar: 'النسيج الضام يدعم ويربط بدلاً من تبطين الأسطح.' },
      { en: 'Muscle tissue contracts to produce movement or pumping.', ar: 'النسيج العضلي ينقبض لإنتاج الحركة أو الضخ.' },
      { en: 'Nervous tissue conducts signals, not protective linings.', ar: 'النسيج العصبي يوصل الإشارات لا البطانات الواقية.' },
    ],
  },
  'q-L02-003-02': {
    vignette: { en: 'A patient lifts an arm deliberately during physiotherapy exercises.', ar: 'يرفع مريض ذراعه عمداً أثناء تمارين العلاج الطبيعي.' },
    optionRationales: [
      { en: 'Cardiac muscle beats involuntarily under its own pacemaker control.', ar: 'عضلة القلب تنبض لا إرادياً تحت تحكم منظمها الخاص.' },
      { en: 'Correct — skeletal muscle answers conscious commands from the somatic system.', ar: 'صحيح — العضلات الهيكلية تستجيب لأوامر واعية من الجهاز الجسدي.' },
      { en: 'Smooth muscle works involuntarily in vessel and organ walls.', ar: 'العضلات الملساء تعمل لا إرادياً في جدران الأوعية والأعضاء.' },
      { en: 'Intestinal wall muscle moves contents without conscious control.', ar: 'عضلات جدار الأمعاء تحرك المحتويات دون تحكم واع.' },
    ],
  },
  'q-L02-003-03': {
    vignette: { en: 'A layer under the skin cushions organs and conserves warmth.', ar: 'طبقة تحت الجلد توسد الأعضاء وتحفظ الدفء.' },
    optionRationales: [
      { en: 'Correct — adipose tissue stores fat, insulates and cushions organs.', ar: 'صحيح — النسيج الشحمي يخزن الدهون ويعزل ويوسد الأعضاء.' },
      { en: 'Cartilage supports joints and airways; it stores no fat.', ar: 'الغضروف يدعم المفاصل والمجاري الهوائية؛ لا يخزن دهوناً.' },
      { en: 'Smooth muscle contracts in organ walls, not energy storage.', ar: 'العضلات الملساء تنقبض في جدران الأعضاء لا تخزين الطاقة.' },
      { en: 'Dense regular tissue forms tendons and ligaments for pulling.', ar: 'النسيج الكثيف المنتظم يشكل الأوتار والأربطة للشد.' },
    ],
  },
  'q-L02-003-04': {
    vignette: { en: 'Oxygen crosses alveolar walls into blood with every breath.', ar: 'يعبر الأكسجين جدران الحويصلات إلى الدم مع كل نفس.' },
    optionRationales: [
      { en: 'Thick stratified layers resist friction but block rapid diffusion.', ar: 'الطبقات المطبقة السميكة تقاوم الاحتكاك لكنها تمنع الانتشار السريع.' },
      { en: 'Columnar epithelium secretes and absorbs; it is too tall for alveoli.', ar: 'الظهارة العمودية تفرز وتمتص؛ طويلة جداً للحويصلات.' },
      { en: 'Cardiac muscle belongs in the heart wall, not alveoli.', ar: 'عضلة القلب مكانها جدار القلب لا الحويصلات.' },
      { en: 'Correct — one thin flat layer gives the shortest diffusion distance possible.', ar: 'صحيح — طبقة واحدة رقيقة مسطحة تعطي أقصر مسافة انتشار ممكنة.' },
    ],
  },
  'q-L02-003-05': {
    vignette: { en: 'A torn Achilles tendon takes far longer to heal than a graze.', ar: 'وتر أخيل ممزق يستغرق وقتاً أطول بكثير للشفاء من خدش.' },
    optionRationales: [
      { en: 'Tendons are dense connective tissue, not nervous tissue.', ar: 'الأوتار نسيج ضام كثيف لا نسيج عصبي.' },
      { en: 'Tendons are rich in collagen fibres aligned for strength.', ar: 'الأوتار غنية بألياف كولاجين مصطفة للقوة.' },
      { en: 'Correct — poor blood supply and few cells make tendon repair slow.', ar: 'صحيح — ضعف إمداد الدم وقلة الخلايا يجعلان إصلاح الوتر بطيئاً.' },
      { en: 'No epithelial lining covers a tendon to limit its healing.', ar: 'لا بطانة ظهارية تغطي الوتر لتحد شفاءه.' },
    ],
  },
  'q-L02-003-06': {
    vignette: { en: 'The heart chambers squeeze together as one coordinated unit.', ar: 'حجرات القلب تنعصر معاً كوحدة منسقة واحدة.' },
    optionRationales: [
      { en: 'Correct — intercalated discs link cardiac cells electrically and mechanically.', ar: 'صحيح — الأقراص البينية تربط خلايا القلب كهربائياً وميكانيكياً.' },
      { en: 'Cardiac muscle is striated, like skeletal muscle fibres.', ar: 'عضلة القلب مخططة مثل ألياف العضلات الهيكلية.' },
      { en: 'Each fibre is not under voluntary nerve command.', ar: 'كل ليف ليس تحت أمر عصبي إرادي.' },
      { en: 'Cardiac muscle attaches to itself, never to bone by tendons.', ar: 'عضلة القلب ترتبط بنفسها لا بالعظم بأوتار أبداً.' },
    ],
  },
  'q-L02-003-07': {
    vignette: { en: 'Nurses reposition an immobile patient regularly through the night.', ar: 'يعيد الممرضون وضع مريض غير متحرك بانتظام طوال الليل.' },
    optionRationales: [
      { en: 'Repositioning does not stimulate growth of new neurons.', ar: 'إعادة الوضع لا تحفز نمو عصبونات جديدة.' },
      { en: 'Correct — relieving pressure prevents ischaemic damage to skin and connective tissue.', ar: 'صحيح — تخفيف الضغط يمنع الضرر الإقفاري للجلد والنسيج الضام.' },
      { en: 'Cartilage calcification is unrelated to pressure injury prevention.', ar: 'تكلس الغضروف لا علاقة له بمنع إصابة الضغط.' },
      { en: 'Intercalated discs sit in heart muscle, untouched by turning.', ar: 'الأقراص البينية في عضلة القلب لا يمسها التقليب.' },
    ],
  },
  'q-L02-003-08': {
    vignette: { en: 'A multiple sclerosis patient signals travel slowly along damaged nerves.', ar: 'إشارات مريض تصلب متعدد تسافر ببطء على أعصاب تالفة.' },
    optionRationales: [
      { en: 'Contractile muscle proteins are actin and myosin, not myelin.', ar: 'بروتينات العضلات المنقبضة أكتين وميوسين لا ميالين.' },
      { en: 'Basement membrane underlies epithelium and is not a nerve sheath.', ar: 'الغشاء القاعدي تحت الظهارة وليس غمداً عصبياً.' },
      { en: 'Correct — myelin is fatty insulation letting impulses jump and speed up.', ar: 'صحيح — الميالين عزل دهني يتيح للإشارات القفز والتسارع.' },
      { en: 'Calcium storage in bone involves mineralised matrix, not myelin.', ar: 'تخزين الكالسيوم في العظم يتضمن مصفوفة معدنية لا ميالين.' },
    ],
  },
  'q-L02-003-09': {
    vignette: { en: 'After a crush injury, urine turns dark brown and creatinine rises.', ar: 'بعد إصابة سحق يصبح البول بنياً داكناً ويرتفع الكرياتينين.' },
    optionRationales: [
      { en: 'Cartilage collagen release does not darken urine or injure kidneys.', ar: 'إطلاق كولاجين الغضروف لا يغمق البول ولا يؤذي الكلى.' },
      { en: 'Keratin from epithelium stays in skin and hair structures.', ar: 'الكيراتين من الظهارة يبقى في الجلد والشعر.' },
      { en: 'Adipose lipids leaking do not explain this renal picture.', ar: 'تسرب دهون النسيج الشحمي لا يفسر هذه الصورة الكلوية.' },
      { en: 'Correct — damaged skeletal muscle releases myoglobin that can block renal tubules.', ar: 'صحيح — العضلات الهيكلية التالفة تطلق ميوغلوبين قد يسد الأنابيب الكلوية.' },
    ],
  },
  'q-L02-003-10': {
    vignette: { en: 'A nurse ranks tissues by how well they regenerate after injury.', ar: 'ترتب ممرضة الأنسجة حسب قدرتها على التجدد بعد الإصابة.' },
    optionRationales: [
      { en: 'Neurons regenerate least, so this order is reversed.', ar: 'العصبونات تتجدد أقل فهذا الترتيب معكوس.' },
      { en: 'Correct — skin renews constantly, cardiac muscle scars, neurons barely replace.', ar: 'صحيح — الجلد يتجدد باستمرار وعضلة القلب تندب والعصبونات بالكاد تتعوض.' },
      { en: 'Cardiac muscle cannot out-regenerate constantly renewing skin epithelium.', ar: 'عضلة القلب لا تتفوق تجدداً على ظهارة جلد متجددة باستمرار.' },
      { en: 'Neurons regenerate less than cardiac muscle, not more.', ar: 'العصبونات تتجدد أقل من عضلة القلب لا أكثر.' },
    ],
  },
  'q-L02-003-11': {
    vignette: { en: 'Weeks in bed leave a patient weak with thinning bones.', ar: 'أسابيع في السرير تترك مريضاً ضعيفاً بعظام رقيقة.' },
    optionRationales: [
      { en: 'Heat to joints does not rebuild muscle or bone strength.', ar: 'حرارة المفاصل لا تعيد بناء قوة العضلات أو العظام.' },
      { en: 'Restricting activity accelerates atrophy and bone loss further.', ar: 'تقييد النشاط يسرع الضمور وفقدان العظم أكثر.' },
      { en: 'Calcium alone cannot replace mechanical loading signals.', ar: 'الكالسيوم وحده لا يحل محل إشارات التحميل الميكانيكي.' },
      { en: 'Correct — graded weight-bearing and movement restore tissue load and strength.', ar: 'صحيح — تحمل الوزن والحركة المتدرجان يعيدان تحميل النسيج وقوته.' },
    ],
  },
  'q-L02-003-12': {
    vignette: { en: 'A deep burn destroys the basement membrane beneath the skin.', ar: 'حرق عميق يدمر الغشاء القاعدي تحت الجلد.' },
    optionRationales: [
      { en: 'Muscle cells cannot migrate to resurface a burn wound.', ar: 'خلايا العضلات لا تهاجر لإعادة تغطية جرح حرق.' },
      { en: 'Nerve cells never take over epithelial covering function.', ar: 'الخلايا العصبية لا تتولى أبداً وظيفة التغطية الظهارية.' },
      { en: 'Correct — epithelial cells need the basement membrane scaffold to migrate across.', ar: 'صحيح — الخلايا الظهارية تحتاج سقالة الغشاء القاعدي للهجرة عبرها.' },
      { en: 'Adipose tissue does not convert into surface epithelium.', ar: 'النسيج الشحمي لا يتحول إلى ظهارة سطحية.' },
    ],
  },
  // quiz-NV-L02-004 — Homeostasis and Negative Feedback Loops
  'q-L02-004-01': {
    vignette: { en: 'Body temperature drifts and a feedback loop switches on.', ar: 'تنحرف حرارة الجسم وتعمل حلقة تغذية راجعة.' },
    optionRationales: [
      { en: 'The effector carries out correction, such as shivering muscle.', ar: 'المؤثر ينفذ التصحيح مثل العضلات المرتجفة.' },
      { en: 'The response is the correction itself, not the detector.', ar: 'الاستجابة هي التصحيح نفسه لا الكاشف.' },
      { en: 'The set point is the target value being defended.', ar: 'نقطة الضبط هي القيمة المستهدفة المدافع عنها.' },
      { en: 'Correct — receptors sense the change and inform the control centre.', ar: 'صحيح — المستقبلات تستشعر التغير وتبلغ مركز التحكم.' },
    ],
  },
  'q-L02-004-02': {
    vignette: { en: 'After a meal, blood glucose rises and the pancreas responds.', ar: 'بعد وجبة يرتفع سكر الدم ويستجيب البنكرياس.' },
    optionRationales: [
      { en: 'Correct — insulin promotes glucose uptake into cells and glycogen storage.', ar: 'صحيح — الأنسولين يعزز دخول السكر للخلايا وتخزينه غليكوجيناً.' },
      { en: 'Glucagon does the opposite, releasing glucose from the liver.', ar: 'الغلوكاغون يفعل العكس فيطلق السكر من الكبد.' },
      { en: 'Cortisol raises glucose during stress over longer periods.', ar: 'الكورتيزول يرفع السكر أثناء الإجهاد على فترات أطول.' },
      { en: 'Adrenaline raises glucose in fight-or-flight responses.', ar: 'الأدرينالين يرفع السكر في استجابات الكر أو الفر.' },
    ],
  },
  'q-L02-004-03': {
    vignette: { en: 'A feverish patient shivers, then sweats as temperature resets.', ar: 'مريض محموم يرتجف ثم يتعرق مع إعادة ضبط الحرارة.' },
    optionRationales: [
      { en: 'The cerebellum coordinates movement and balance, not temperature.', ar: 'المخيخ ينسق الحركة والتوازن لا الحرارة.' },
      { en: 'The medulla governs breathing and heart rate mainly.', ar: 'النخاع المستطيل يحكم التنفس ومعدل القلب أساساً.' },
      { en: 'The occipital lobe processes vision at the back of the brain.', ar: 'الفص القذالي يعالج الرؤية في مؤخرة الدماغ.' },
      { en: 'Correct — the hypothalamus compares temperature with its set point and responds.', ar: 'صحيح — الوطاء يقارن الحرارة بنقطة ضبطه ويستجيب.' },
    ],
  },
  'q-L02-004-04': {
    vignette: { en: 'A student wonders whether negative feedback means something harmful.', ar: 'يتساءل طالب ما إذا كانت التغذية الراجعة السلبية تعني شيئاً ضاراً.' },
    optionRationales: [
      { en: 'Correct — negative describes direction: the response opposes the original change.', ar: 'صحيح — سلبية تصف الاتجاه: الاستجابة تعاكس التغير الأصلي.' },
      { en: 'Negative feedback is normal healthy regulation, not disease only.', ar: 'التغذية الراجعة السلبية تنظيم صحي طبيعي لا مرض فقط.' },
      { en: 'Responses can be powerful, like vigorous shivering or sweating.', ar: 'الاستجابات قد تكون قوية كالارتجاف أو التعرق الشديد.' },
      { en: 'The mechanism protects the body rather than harming it.', ar: 'الآلية تحمي الجسم بدلاً من إضراره.' },
    ],
  },
  'q-L02-004-05': {
    vignette: { en: 'A patient temperature spikes, then the body tries to lose heat.', ar: 'ترتفع حرارة مريض فجأة ثم يحاول الجسم فقدان الحرارة.' },
    optionRationales: [
      { en: 'Shivering generates heat when the body is too cold.', ar: 'الارتجاف يولد حرارة عندما يكون الجسم بارداً جداً.' },
      { en: 'Vasoconstriction conserves heat by reducing skin blood flow.', ar: 'تضيق الأوعية يحفظ الحرارة بتقليل تدفق دم الجلد.' },
      { en: 'Correct — sweating and skin vasodilation shed heat effectively together.', ar: 'صحيح — التعرق وتوسع أوعية الجلد يبددان الحرارة بفعالية معاً.' },
      { en: 'Glucagon regulates glucose and plays no heat-loss role.', ar: 'الغلوكاغون ينظم السكر ولا دور له في فقدان الحرارة.' },
    ],
  },
  'q-L02-004-06': {
    vignette: { en: 'After blood loss, pulse races while blood pressure still looks normal.', ar: 'بعد فقدان دم يتسارع النبض بينما يبدو الضغط طبيعياً.' },
    optionRationales: [
      { en: 'Normal pressure here reflects compensation, not stability or safety.', ar: 'الضغط الطبيعي هنا يعكس تعويضاً لا استقراراً أو سلامة.' },
      { en: 'A racing palpable pulse is real, not an oximeter fault.', ar: 'النبض المتسارع المحسوس حقيقي لا عطل مقياس أكسجة.' },
      { en: 'Anxiety alone does not explain this picture after haemorrhage.', ar: 'القلق وحده لا يفسر هذه الصورة بعد نزيف.' },
      { en: 'Correct — tachycardia and vasoconstriction mask significant volume loss until compensation fails.', ar: 'صحيح — تسارع القلب وتضيق الأوعية يخفيان فقدان حجم كبير حتى يفشل التعويض.' },
    ],
  },
  'q-L02-004-07': {
    vignette: { en: 'A beta-blocked patient feels sweaty but not palpitations when hypoglycaemic.', ar: 'مريض على حاصر بيتا يتعرق دون خفقان عند نقص السكر.' },
    optionRationales: [
      { en: 'Hypoglycaemia commonly causes sweating, tremor and palpitations normally.', ar: 'نقص السكر يسبب عادة تعرقاً ورعشة وخفقاناً طبيعياً.' },
      { en: 'Correct — beta blockade blunts adrenergic warning signs like racing heart.', ar: 'صحيح — حصر بيتا يخفف علامات التحذير الأدرينالية كتسارع القلب.' },
      { en: 'Beta blockers do not raise glucose as their action.', ar: 'حاصرات بيتا لا ترفع السكر كفعل لها.' },
      { en: 'Glucagon release is not permanently abolished by beta blockers.', ar: 'إطلاق الغلوكاغون لا يُلغى دائماً بحاصرات بيتا.' },
    ],
  },
  'q-L02-004-08': {
    vignette: { en: 'A nurse checks capillary glucose before mealtime insulin is given.', ar: 'تفحص ممرضة سكر الشعيرات قبل إعطاء أنسولين الوجبة.' },
    optionRationales: [
      { en: 'Correct — an external effector input must match the current value measured.', ar: 'صحيح — مدخل مؤثر خارجي يجب أن يناسب القيمة الحالية المقاسة.' },
      { en: 'Insulin without checking risks overshooting into hypoglycaemia.', ar: 'الأنسولين دون فحص يخاطر بالتجاوز إلى نقص السكر.' },
      { en: 'Glucose before meals is not always above target.', ar: 'السكر قبل الوجبات ليس دائماً فوق الهدف.' },
      { en: 'Feedback control depends on monitoring the controlled variable.', ar: 'التحكم بالتغذية الراجعة يعتمد على مراقبة المتغير المضبوط.' },
    ],
  },
  'q-L02-004-09': {
    vignette: { en: 'A septic patient remains confused despite fluids being given.', ar: 'مريض إنتان يبقى مشوشاً رغم إعطاء السوائل.' },
    optionRationales: [
      { en: 'Normal breathing rate would be reassuring, not decompensation.', ar: 'معدل تنفس طبيعي مطمئن لا علامة انهيار تعويض.' },
      { en: 'Correct — rising lactate with new confusion signals tissues are underperfused.', ar: 'صحيح — ارتفاع اللاكتات مع تشوش جديد يشير لنقص تروية الأنسجة.' },
      { en: 'Warm dry skin alone does not show failing compensation.', ar: 'جلد دافئ جاف وحده لا يظهر فشل التعويض.' },
      { en: 'Stable weight says nothing about acute perfusion failure.', ar: 'وزن مستقر لا يقول شيئاً عن فشل تروية حاد.' },
    ],
  },
  'q-L02-004-10': {
    vignette: { en: 'One observation looks normal while the patient is clearly deteriorating.', ar: 'علامة واحدة تبدو طبيعية بينما المريض يتدهور بوضوح.' },
    optionRationales: [
      { en: 'Vital signs are valuable; context improves their interpretation.', ar: 'العلامات الحيوية قيمة؛ السياق يحسن تفسيرها.' },
      { en: 'Breathing, pulse, pressure and consciousness all carry warning information.', ar: 'التنفس والنبض والضغط والوعي كلها تحمل معلومات تحذير.' },
      { en: 'Correct — compensation can hold one value normal while trends reveal deterioration.', ar: 'صحيح — التعويض قد يبقي قيمة طبيعية بينما تكشف الاتجاهات التدهور.' },
      { en: 'Normal-range results still matter when they are changing.', ar: 'النتائج ضمن الطبيعي تهم أيضاً عندما تتغير.' },
    ],
  },
  'q-L02-004-11': {
    vignette: { en: 'A hot dehydrated patient is intensely thirsty with scant urine.', ar: 'مريض حار مجفف عطشان بشدة وبوله قليل.' },
    optionRationales: [
      { en: 'Aldosterone rises to retain sodium and water in dehydration.', ar: 'يرتفع الألدوستيرون لاحتجاز الصوديوم والماء في الجفاف.' },
      { en: 'Osmolality is raised here, so ADH increases, not falls.', ar: 'الأسمولالية مرتفعة هنا فيزيد ADH لا ينخفض.' },
      { en: 'Correct — sensed osmolality triggers ADH release and thirst, conserving water.', ar: 'صحيح — الأسمولالية المستشعرة تثير إطلاق ADH والعطش فتحفظ الماء.' },
      { en: 'Suppressing thirst would worsen dehydration, not correct it.', ar: 'كبت العطش سيزيد الجفاف سوءاً لا يصححه.' },
    ],
  },
  'q-L02-004-12': {
    vignette: { en: 'Postoperative pulse climbs and urine falls, but pressure is unchanged.', ar: 'نبض ما بعد الجراحة يرتفع والبول ينخفض والضغط ثابت.' },
    optionRationales: [
      { en: 'Waiting hours risks missing bleeding while compensation still holds.', ar: 'انتظار ساعات يخاطر بتفويت نزيف بينما التعويض ما زال صامداً.' },
      { en: 'Correct — assess for bleeding or hypovolaemia and notify the provider promptly.', ar: 'صحيح — قيّم النزيف أو نقص الحجم وأبلغ مقدم الرعاية فوراً.' },
      { en: 'An antipyretic treats fever, not suspected volume loss.', ar: 'خافض الحرارة يعالج الحمى لا فقدان حجم مشتبهاً.' },
      { en: 'Cutting fluids would worsen hypovolaemia and kidney perfusion.', ar: 'تقليل السوائل سيزيد نقص الحجم وسوء تروية الكلى.' },
    ],
  },
};
