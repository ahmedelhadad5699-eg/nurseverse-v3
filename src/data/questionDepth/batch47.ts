/**
 * Phase 47 question depth, batch 47 — quiz-NV-L16-012 (Communication and
 * Handover in Team Leadership), quiz-NV-L16-013 (Mentoring and Coaching
 * Junior Nurses), quiz-NV-L16-014 (Performance Management and Constructive
 * Feedback), quiz-NV-L16-015 (Health Policy and Nursing Advocacy),
 * quiz-NV-L16-016 (Whistleblowing and Speaking Up for Safety) and
 * quiz-NV-L16-017 (Ethical Leadership and Moral Courage).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH47_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L16-012 — Communication and Handover in Team Leadership
  'q-L16-012-01': {
    vignette: { en: 'Night staff discover a pending result nobody mentioned at handover.', ar: 'طاقم الليل يكتشف نتيجة معلقة لم يذكرها أحد في التسليم.' },
    optionRationales: [
      { en: 'Deliberate lying happens, but it is far rarer than forgetting.', ar: 'الكذب المتعمد يحدث، لكنه أندر بكثير من النسيان.' },
      { en: 'Correct — omitting important information is the commonest handover error.', ar: 'صحيح — إغفال معلومات مهمة هو خطأ التسليم الأكثر شيوعاً.' },
      { en: 'Language barriers matter, yet they are not the usual failure.', ar: 'حواجز اللغة مهمة، لكنها ليست الفشل المعتاد.' },
      { en: 'Slow speech may irritate, but speed is not the main risk.', ar: 'الكلام البطيء قد يزعج، لكن السرعة ليست الخطر الرئيسي.' },
    ],
  },
  'q-L16-012-02': {
    vignette: { en: 'A nurse phones the doctor using SBAR about new confusion.', ar: 'ممرضة تتصل بالطبيب مستخدمة SBAR عن تشوش جديد.' },
    optionRationales: [
      { en: 'Action is close to recommendation, the final SBAR element instead.', ar: 'الإجراء قريب من التوصية، وهي عنصر SBAR الأخير بدلاً منه.' },
      { en: 'Correct — A is Assessment, the nurse clinical interpretation of findings.', ar: 'صحيح — A تعني التقييم، تفسير الممرضة السريري للنتائج.' },
      { en: 'Allergy is vital content, but it is not the letter meaning.', ar: 'الحساسية محتوى حيوي، لكنها ليست معنى الحرف.' },
      { en: 'Agreement may result, yet SBAR never asks for it explicitly.', ar: 'الاتفاق قد ينتج، لكن SBAR لا يطلبه صراحة أبداً.' },
    ],
  },
  'q-L16-012-03': {
    vignette: { en: 'A unit compares its handover tool with the I-PASS method.', ar: 'وحدة تقارن أداة تسليمها بطريقة I-PASS.' },
    optionRationales: [
      { en: 'Billing belongs to administration, not safe clinical handover content.', ar: 'الفوترة تنتمي للإدارة، لا لمحتوى تسليم سريري آمن.' },
      { en: 'Correct — I-PASS adds severity, actions, awareness and contingency planning.', ar: 'صحيح — يضيف I-PASS الشدة والإجراءات والوعي وتخطيط الطوارئ.' },
      { en: 'Break lists help staffing, but they carry no patient risk.', ar: 'قوائم الاستراحات تساعد التوظيف، لكنها لا تحمل خطر مريض.' },
      { en: 'Medication costs do not guide the next nurse actions.', ar: 'تكاليف الدواء لا توجه إجراءات الممرضة التالية.' },
    ],
  },
  'q-L16-012-04': {
    vignette: { en: 'The incoming nurse repeats the plan before taking the keys.', ar: 'الممرضة القادمة تكرر الخطة قبل أخذ المفاتيح.' },
    optionRationales: [
      { en: 'Rushing away prevents questions and hides misunderstanding completely.', ar: 'الاندفاع بعيداً يمنع الأسئلة ويخفي سوء الفهم تماماً.' },
      { en: 'Correct — receiver summary back reveals gaps before care begins.', ar: 'صحيح — تلخيص المستقبِل راجعاً يكشف الفجوات قبل بدء الرعاية.' },
      { en: 'A signature proves attendance, not that content was understood.', ar: 'التوقيع يثبت الحضور، لا أن المحتوى فُهم.' },
      { en: 'A chart at the desk confirms nothing was received.', ar: 'ملف عند المكتب لا يؤكد استلام أي شيء.' },
    ],
  },
  'q-L16-012-05': {
    vignette: { en: 'A deteriorating patient is handed over at shift change tonight.', ar: 'مريض متدهور يُسلَّم عند تغيير الوردية الليلة.' },
    optionRationales: [
      { en: 'Full history buries the current danger under old detail.', ar: 'تاريخ كامل يدفن الخطر الحالي تحت تفاصيل قديمة.' },
      { en: 'Correct — status, trend, plan and escalation triggers enable action.', ar: 'صحيح — الحالة والاتجاه والخطة ومحفزات التصعيد تمكّن الإجراء.' },
      { en: 'Family finances rarely change immediate deterioration management tonight.', ar: 'ماليات العائلة نادراً ما تغير إدارة التدهور الفورية الليلة.' },
      { en: 'Visitor counts say nothing about how sick he is.', ar: 'أعداد الزوار لا تقول شيئاً عن مدى مرضه.' },
    ],
  },
  'q-L16-012-06': {
    vignette: { en: 'A concern about a procedure is waved away twice already.', ar: 'قلق بشأن إجراء يُلوَّح بعيداً مرتين بالفعل.' },
    optionRationales: [
      { en: 'Dose calculation needs checking systems, not assertive escalation language.', ar: 'حساب الجرعة يحتاج أنظمة فحص، لا لغة تصعيد حازمة.' },
      { en: 'Correct — CUS escalates concerned, uncomfortable, then safety issue wording.', ar: 'صحيح — CUS يصعد صياغة قلق وغير مرتاح ثم قضية سلامة.' },
      { en: 'Documentation records care; CUS is spoken insistence language.', ar: 'التوثيق يسجل الرعاية؛ وCUS لغة إصرار منطوقة.' },
      { en: 'Ordering tests is a prescribing task, unrelated to CUS.', ar: 'طلب الفحوص مهمة وصف، لا علاقة لها بـCUS.' },
    ],
  },
  'q-L16-012-07': {
    vignette: { en: 'Phones ring through an unstructured corridor handover every evening.', ar: 'الهواتف ترن عبر تسليم ممر غير منظم كل مساء.' },
    optionRationales: [
      { en: 'Quiet protected time protects attention and reduces omission risk.', ar: 'وقت هادئ محمي يحمي الانتباه ويقلل خطر الإغفال.' },
      { en: 'Correct — interruptions plus no structure lose information most reliably.', ar: 'صحيح — المقاطعات مع غياب بنية تفقد المعلومات بموثوقية أكبر.' },
      { en: 'Standard tools prompt elements people otherwise forget under pressure.', ar: 'أدوات قياسية تذكّر بعناصر ينساها الناس تحت الضغط.' },
      { en: 'Patient involvement corrects errors rather than creating them.', ar: 'إشراك المريض يصحح الأخطاء بدلاً من خلقها.' },
    ],
  },
  'q-L16-012-08': {
    vignette: { en: 'Handover moves to the bedside with the patient listening.', ar: 'التسليم ينتقل لجانب السرير مع إصغاء المريض.' },
    optionRationales: [
      { en: 'Bedside handover may take longer; speed is not its value.', ar: 'تسليم جانب السرير قد يطول؛ السرعة ليست قيمته.' },
      { en: 'Correct — patient involvement plus visual check confirm real condition.', ar: 'صحيح — إشراك المريض مع فحص بصري يؤكدان الحالة الحقيقية.' },
      { en: 'The record still needs updating after bedside conversation ends.', ar: 'السجل ما زال يحتاج تحديثاً بعد انتهاء محادثة السرير.' },
      { en: 'Questions are welcomed, not avoided, in bedside handover practice.', ar: 'الأسئلة مرحب بها، لا متجنبة، في ممارسة تسليم السرير.' },
    ],
  },
  'q-L16-012-09': {
    vignette: { en: 'Allergy information is missing from a new patient handover.', ar: 'معلومات الحساسية مفقودة من تسليم مريض جديد.' },
    optionRationales: [
      { en: 'Assuming resolution gambles with a potentially fatal reaction risk.', ar: 'افتراض الزوال مقامرة بخطر تفاعل قد يكون قاتلاً.' },
      { en: 'Correct — verify in record and with patient, then document.', ar: 'صحيح — تحقق في السجل ومع المريض، ثم وثّق.' },
      { en: 'Waiting a shift leaves prescribing exposed to the gap.', ar: 'انتظار وردية يترك الوصف معرضاً للفجوة.' },
      { en: 'Giving then monitoring tests allergy on the patient body.', ar: 'الإعطاء ثم المراقبة يختبر الحساسية على جسد المريض.' },
    ],
  },
  'q-L16-012-10': {
    vignette: { en: 'A junior nurse challenge is ignored during a procedure briefing.', ar: 'تحدي ممرضة صغيرة يُتجاهل أثناء إحاطة إجراء.' },
    optionRationales: [
      { en: 'Correct — raise the concern twice, then escalate further upward.', ar: 'صحيح — أثر القلق مرتين، ثم صعّد أكثر للأعلى.' },
      { en: 'The limit applies per episode, never across a career.', ar: 'الحد ينطبق لكل حلقة، لا عبر مهنة أبداً.' },
      { en: 'Any team member may challenge, not physicians only ever.', ar: 'أي عضو فريق قد يتحدى، لا الأطباء فقط أبداً.' },
      { en: 'Escalation uses the chain of command, not replaces it.', ar: 'التصعيد يستخدم سلسلة القيادة، لا يستبدلها.' },
    ],
  },
  'q-L16-012-11': {
    vignette: { en: 'A leader reviews repeated handover omissions on her unit.', ar: 'قائدة تراجع إغفالات تسليم متكررة في وحدتها.' },
    optionRationales: [
      { en: 'Exhorting care leaves the omission-prone process exactly unchanged.', ar: 'حث الحرص يترك عملية عرضة للإغفال دون تغيير تماماً.' },
      { en: 'Correct — standard structure, training and audit change the process.', ar: 'صحيح — بنية قياسية وتدريب وتدقيق تغير العملية.' },
      { en: 'Two rushed minutes guarantee more detail gets dropped.', ar: 'دقيقتان متعجلتان تضمنان إسقاط تفاصيل أكثر.' },
      { en: 'Email removes questions, read-back and immediate clarification chances.', ar: 'البريد يزيل الأسئلة والتكرار وفرص التوضيح الفوري.' },
    ],
  },
  'q-L16-012-12': {
    vignette: { en: 'A student asks why the plan changed during handover.', ar: 'طالبة تسأل لماذا تغيرت الخطة أثناء التسليم.' },
    optionRationales: [
      { en: 'Silence from juniors signals fear, not a healthy culture.', ar: 'صمت الصغار يشير لخوف، لا ثقافة سليمة.' },
      { en: 'Correct — questioning unclear plans without fear surfaces hidden omissions.', ar: 'صحيح — مساءلة خطط غامضة دون خوف تظهر إغفالات مخفية.' },
      { en: 'Walking corridor handover invites interruption and confidentiality breaches.', ar: 'تسليم ممر ماشياً يدعو مقاطعة وانتهاكات سرية.' },
      { en: 'One voice speaking prevents receivers checking their understanding.', ar: 'صوت واحد يتكلم يمنع المستقبِلين فحص فهمهم.' },
    ],
  },
  // quiz-NV-L16-013 — Mentoring and Coaching Junior Nurses
  'q-L16-013-01': {
    vignette: { en: 'A senior helps a junior reason through one difficult assessment.', ar: 'ممرضة كبيرة تساعد صغيرة تفكر في تقييم صعب واحد.' },
    optionRationales: [
      { en: 'Whole-person long-term development describes mentoring, not coaching here.', ar: 'تطوير شخص كامل طويل المدى يصف إرشاداً، لا تدريباً هنا.' },
      { en: 'Correct — coaching is short-term and skill-focused, building learner reasoning.', ar: 'صحيح — التدريب قصير المدى ومركز مهارة، يبني تفكير المتعلمة.' },
      { en: 'Discipline punishes conduct; coaching develops clinical skill instead.', ar: 'التأديب يعاقب سلوكاً؛ والتدريب يطور مهارة سريرية بدلاً منه.' },
      { en: 'Money sponsorship has nothing to do with coaching conversations.', ar: 'رعاية مالية لا علاقة لها بمحادثات التدريب.' },
    ],
  },
  'q-L16-013-02': {
    vignette: { en: 'A new nurse realises she charted observations in wrong notes.', ar: 'ممرضة جديدة تدرك أنها وثقت ملاحظات في ملفات خاطئة.' },
    optionRationales: [
      { en: 'Shaming inexperience teaches hiding errors, not learning from them.', ar: 'إخجال قلة الخبرة يعلّم إخفاء الأخطاء، لا التعلم منها.' },
      { en: 'Correct — reflective walk-through builds reasoning and ownership of fix.', ar: 'صحيح — استعراض تأملي يبني تفكيراً وملكية للإصلاح.' },
      { en: 'Dismissing it as nothing wastes the learning moment entirely.', ar: 'تجاهله كلا شيء يهدر لحظة التعلم تماماً.' },
      { en: 'Threatening management first destroys trust and future disclosure.', ar: 'تهديد بالإدارة أولاً يدمر الثقة والإفصاح المستقبلي.' },
    ],
  },
  'q-L16-013-03': {
    vignette: { en: 'A preceptor plans feedback after observing a medicine round.', ar: 'مشرفة تخطط تغذية راجعة بعد مراقبة جولة أدوية.' },
    optionRationales: [
      { en: 'Personality labels cannot be practised or changed by Friday.', ar: 'أوصاف شخصية لا يمكن ممارستها أو تغييرها بحلول الجمعة.' },
      { en: 'Correct — observable behaviour, its effect, and a next step.', ar: 'صحيح — سلوك قابل للملاحظة وأثره وخطوة تالية.' },
      { en: 'Private life is outside legitimate preceptor feedback territory.', ar: 'الحياة الخاصة خارج نطاق تغذية مشرفة مشروعة.' },
      { en: 'Other staff performance distracts from this learner development needs.', ar: 'أداء طاقم آخر يشتت عن احتياجات تطوير هذه المتعلمة.' },
    ],
  },
  'q-L16-013-04': {
    vignette: { en: 'A student quietly avoids asking anyone for help anymore.', ar: 'طالبة تتجنب بهدوء طلب مساعدة أي شخص بعد الآن.' },
    optionRationales: [
      { en: 'Many questions show curiosity and trust in supervisors present.', ar: 'أسئلة كثيرة تظهر فضولاً وثقة في مشرفين حاضرين.' },
      { en: 'Correct — hiding uncertainty signals fear of humiliation or punishment.', ar: 'صحيح — إخفاء عدم اليقين يشير لخوف إهانة أو عقاب.' },
      { en: 'Requesting feedback is exactly what safe learners do.', ar: 'طلب التغذية الراجعة هو ما يفعله متعلمون آمنون تماماً.' },
      { en: 'Lab practice builds skill away from patient risk safely.', ar: 'ممارسة مختبر تبني مهارة بعيداً عن خطر مريض بأمان.' },
    ],
  },
  'q-L16-013-05': {
    vignette: { en: 'A mentor and learner start meeting socially outside work.', ar: 'مرشدة ومتعلمة تبدآن لقاء اجتماعياً خارج العمل.' },
    optionRationales: [
      { en: 'Regular progress meetings are the core mentoring structure itself.', ar: 'لقاءات تقدم منتظمة هي بنية الإرشاد الأساسية نفسها.' },
      { en: 'Correct — romance abuses the power difference in mentoring relationships.', ar: 'صحيح — الرومانسية تسيء فرق القوة في علاقات الإرشاد.' },
      { en: 'Clinical feedback is expected and necessary mentor work daily.', ar: 'تغذية سريرية عمل مرشدة متوقع وضروري يومياً.' },
      { en: 'Referring to experts strengthens learning beyond mentor limits.', ar: 'إحالة لخبراء تقوي تعلماً يتجاوز حدود المرشدة.' },
    ],
  },
  'q-L16-013-06': {
    vignette: { en: 'A learner admits uncertainty about a drug interaction risk.', ar: 'متعلمة تعترف بعدم يقين بشأن خطر تفاعل دوائي.' },
    optionRationales: [
      { en: 'Scolding honesty ensures she never admits gaps again.', ar: 'توبيخ الصدق يضمن أنها لن تعترف بفجوات مجدداً.' },
      { en: 'Correct — look it up together, then teach-back confirms understanding.', ar: 'صحيح — ابحثا معاً، ثم إعادة الشرح تؤكد الفهم.' },
      { en: 'Interactions can kill; rarity never justifies ignoring them.', ar: 'التفاعلات قد تقتل؛ الندرة لا تبرر تجاهلها أبداً.' },
      { en: 'Sending her away abandons a teachable safety moment.', ar: 'إبعادها يهجر لحظة سلامة قابلة للتعليم.' },
    ],
  },
  'q-L16-013-07': {
    vignette: { en: 'A learner confides she sometimes skips identity checks.', ar: 'متعلمة تبوح أنها أحياناً تتخطى فحوص الهوية.' },
    optionRationales: [
      { en: 'Curiosity never justifies breaking mentoring confidentiality boundaries ever.', ar: 'الفضول لا يبرر كسر حدود سرية إرشاد أبداً.' },
      { en: 'Correct — professional duties to report safety concerns still apply.', ar: 'صحيح — واجبات مهنية للإبلاغ عن مخاوف سلامة ما زالت تنطبق.' },
      { en: 'Learner preference cannot override patient safety obligations legally.', ar: 'تفضيل متعلمة لا يتجاوز التزامات سلامة مريض قانونياً.' },
      { en: 'Staffing convenience is not a confidentiality exception ground.', ar: 'ملاءمة توظيف ليست أساس استثناء سرية.' },
    ],
  },
  'q-L16-013-08': {
    vignette: { en: 'A graduate watches a patient whose breathing is worsening.', ar: 'خريجة تراقب مريضاً تنفسه يتدهور.' },
    optionRationales: [
      { en: 'Ready answers create dependence, not independent clinical judgement.', ar: 'إجابات جاهزة تخلق اعتماداً، لا حكماً سريرياً مستقلاً.' },
      { en: 'Correct — predicting next events with reasoning builds anticipation skill.', ar: 'صحيح — توقع أحداث تالية بتفكير يبني مهارة استباق.' },
      { en: 'Unsupervised day-one practice endangers patients and the graduate.', ar: 'ممارسة يوم أول دون إشراف تعرض مرضى وخريجة للخطر.' },
      { en: 'A year of simple tasks stalls judgement development badly.', ar: 'سنة مهام بسيطة تعطل تطوير الحكم بشدة.' },
    ],
  },
  'q-L16-013-09': {
    vignette: { en: 'A learner tearfully asks her mentor for a loan.', ar: 'متعلمة باكية تطلب من مرشدتها قرضاً.' },
    optionRationales: [
      { en: 'Quiet lending entangles gratitude, debt and assessment fairness.', ar: 'إقراض هادئ يشابك امتناناً وديناً وعدالة تقييم.' },
      { en: 'Correct — decline kindly and signpost official support services instead.', ar: 'صحيح — ارفض بلطف ودل على خدمات دعم رسمية بدلاً.' },
      { en: 'Staff collections spread private hardship across the whole unit.', ar: 'جمع طاقم ينشر ضائقة خاصة عبر الوحدة كلها.' },
      { en: 'Silent ending punishes disclosure without solving money problem.', ar: 'إنهاء صامت يعاقب إفصاحاً دون حل مشكلة مال.' },
    ],
  },
  'q-L16-013-10': {
    vignette: { en: 'Months pass and a preceptee manages sicker patients confidently.', ar: 'أشهر تمر ومتدربة تدير مرضى أشد مرضاً بثقة.' },
    optionRationales: [
      { en: 'Timely paperwork says nothing about clinical competence gained.', ar: 'أوراق في وقتها لا تقول شيئاً عن كفاءة سريرية مكتسبة.' },
      { en: 'Correct — progressive responsibility with less support, meeting competencies defined.', ar: 'صحيح — مسؤولية متدرجة بدعم أقل، مع تحقيق كفاءات محددة.' },
      { en: 'Never asking questions more likely signals fear than mastery.', ar: 'عدم سؤال أبداً يشير لخوف أكثر من إتقان.' },
      { en: 'Identical shifts forever prevent independence from ever forming.', ar: 'ورديات متطابقة للأبد تمنع استقلالاً من التكون أبداً.' },
    ],
  },
  'q-L16-013-11': {
    vignette: { en: 'A learner arrives late for the third shift running.', ar: 'متعلمة تصل متأخرة للوردية الثالثة على التوالي.' },
    optionRationales: [
      { en: 'Immediate discipline skips facts like transport or caring crises.', ar: 'تأديب فوري يتخطى حقائق كنقل أو أزمات رعاية.' },
      { en: 'Correct — private conversation explores cause, expectation and impact together.', ar: 'صحيح — محادثة خاصة تستكشف سبباً وتوقعاً وأثراً معاً.' },
      { en: 'Ignoring lateness lets team burden and resentment grow.', ar: 'تجاهل تأخر يترك عبء فريق واستياء ينموان.' },
      { en: 'Covering silently hides pattern and exhausts colleagues unfairly.', ar: 'تغطية صامتة تخفي نمطاً وتنهك زملاء بغير عدل.' },
    ],
  },
  'q-L16-013-12': {
    vignette: { en: 'A learner fears confiding struggles to her appraising manager.', ar: 'متعلمة تخشى بوح صعوبات لمديرتها المقيمة.' },
    optionRationales: [
      { en: 'Same-person roles are possible, but never mandatory always.', ar: 'أدوار شخص واحد ممكنة، لكنها غير إلزامية دائماً.' },
      { en: 'Correct — separation protects candour from appraisal consequences fears.', ar: 'صحيح — الفصل يحمي صراحة من مخاوف عواقب تقييم.' },
      { en: 'Signing appraisals belongs to line management, not mentoring.', ar: 'توقيع تقييمات ينتمي لإدارة خط، لا إرشاد.' },
      { en: 'Managers can mentor when role boundaries stay explicit.', ar: 'مديرون يستطيعون إرشاداً حين تبقى حدود دور صريحة.' },
    ],
  },
  // quiz-NV-L16-014 — Performance Management and Constructive Feedback
  'q-L16-014-01': {
    vignette: { en: 'Vital-sign charts are repeatedly completed long after observations taken.', ar: 'جداول علامات حيوية تُكمل مراراً بعد أخذ الملاحظات بوقت طويل.' },
    optionRationales: [
      { en: 'Discipline first assumes wilfulness before checking clarity or support.', ar: 'تأديب أولاً يفترض تعمداً قبل فحص وضوح أو دعم.' },
      { en: 'Correct — check expectation clarity and resources before judging performance.', ar: 'صحيح — افحص وضوح توقع وموارد قبل الحكم على أداء.' },
      { en: 'Blame hunting poisons trust without fixing documentation delay.', ar: 'صيد لوم يسمم ثقة دون إصلاح تأخر توثيق.' },
      { en: 'Transfer exports an undiagnosed problem to another unit.', ar: 'نقل يصدر مشكلة غير مشخصة لوحدة أخرى.' },
    ],
  },
  'q-L16-014-02': {
    vignette: { en: 'A manager praises a nurse after a calm transfusion check.', ar: 'مديرة تمدح ممرضة بعد فحص نقل دم هادئ.' },
    optionRationales: [
      { en: 'Global praise feels warm but names nothing repeatable specifically.', ar: 'مدح عام دافئ لكنه لا يسمي شيئاً قابلاً للتكرار تحديداً.' },
      { en: 'Correct — specific behaviour plus its effect tells what to repeat.', ar: 'صحيح — سلوك محدد مع أثره يقول ما يُكرر.' },
      { en: 'Always-careless labels attack identity and invite defensive denial.', ar: 'وصف إهمال دائم يهاجم هوية ويدعو إنكاراً دفاعياً.' },
      { en: 'Anonymous everyone claims are gossip, not usable feedback evidence.', ar: 'ادعاءات الجميع مجهولة نميمة، لا دليل تغذية قابلاً للاستخدام.' },
    ],
  },
  'q-L16-014-03': {
    vignette: { en: 'A formal improvement plan is drafted after repeated shortfalls.', ar: 'خطة تحسين رسمية تُصاغ بعد قصور متكرر.' },
    optionRationales: [
      { en: 'Dismissal warning alone gives no route to actually improve.', ar: 'تحذير فصل وحده لا يعطي طريقاً للتحسن فعلاً.' },
      { en: 'Correct — gap, standard, support, dates and review make fairness measurable.', ar: 'صحيح — فجوة ومعيار ودعم وتواريخ ومراجعة تجعل عدالة قابلة للقياس.' },
      { en: 'Naming complainants invites retaliation and breaches process confidentiality.', ar: 'تسمية مشتكين تدعو انتقاماً وتنتهك سرية عملية.' },
      { en: 'Safety issues can never be promised secret from governance.', ar: 'قضايا سلامة لا يمكن وعد سريتها من حوكمة أبداً.' },
    ],
  },
  'q-L16-014-04': {
    vignette: { en: 'A nurse catches a prescribing error before administration today.', ar: 'ممرضة تلتقط خطأ وصف قبل الإعطاء اليوم.' },
    optionRationales: [
      { en: 'Generic monthly thanks connect to no behaviour at all.', ar: 'شكر شهري عام لا يرتبط بسلوك إطلاقاً.' },
      { en: 'Correct — specific timely recognition reinforces exactly that checking behaviour.', ar: 'صحيح — تقدير محدد في وقته يعزز سلوك الفحص ذاك تماماً.' },
      { en: 'Quiet achievers would never be recognised under that rule.', ar: 'منجزون هادئون لن يُقدروا أبداً تحت تلك القاعدة.' },
      { en: 'Seniority awards reward tenure, not behaviours worth repeating.', ar: 'جوائز أقدمية تكافئ مدة خدمة، لا سلوكيات جديرة بالتكرار.' },
    ],
  },
  'q-L16-014-05': {
    vignette: { en: 'A charge nurse scolds a colleague beside an occupied bed.', ar: 'ممرضة مسؤولة توبخ زميلة بجانب سرير مشغول.' },
    optionRationales: [
      { en: 'Time cost is minor beside humiliation and confidence damage.', ar: 'تكلفة وقت صغيرة بجانب إهانة وضرر ثقة.' },
      { en: 'Correct — public correction humiliates and undermines patient confidence badly.', ar: 'صحيح — تصحيح علني يهين ويقوض ثقة مريض بشدة.' },
      { en: 'Documentation may follow, but privacy is the core issue.', ar: 'توثيق قد يتبع، لكن خصوصية هي القضية الأساسية.' },
      { en: 'Law varies; professional inappropriateness does not depend on statute.', ar: 'قانون يختلف؛ عدم ملاءمة مهنية لا يعتمد على تشريع.' },
    ],
  },
  'q-L16-014-06': {
    vignette: { en: 'Staff notice managers appear only when something goes wrong.', ar: 'الطاقم يلاحظ مديرين يظهرون فقط حين يخطئ شيء.' },
    optionRationales: [
      { en: 'Fault-only attention demoralises rather than motivates most staff.', ar: 'انتباه خطأ فقط يحبط بدلاً من تحفيز معظم طاقم.' },
      { en: 'Correct — people conceal problems when attention only follows failure.', ar: 'صحيح — الناس تخفي مشاكل حين يتبع انتباه فشلاً فقط.' },
      { en: 'Fear produces defensive charting, not better honest documentation.', ar: 'خوف ينتج توثيقاً دفاعياً، لا توثيقاً صادقاً أفضل.' },
      { en: 'Blame climates fracture teamwork instead of improving it.', ar: 'مناخات لوم تكسر عمل فريق بدلاً من تحسينه.' },
    ],
  },
  'q-L16-014-07': {
    vignette: { en: 'A manager writes up repeated unsigned controlled-drug counts.', ar: 'مديرة توثق عدّات دواء مراقب غير موقعة متكررة.' },
    optionRationales: [
      { en: 'Bad attitude is an opinion nobody can verify fairly.', ar: 'موقف سيئ رأي لا يستطيع أحد التحقق منه بعدل.' },
      { en: 'Correct — dated observable facts from the register are defensible.', ar: 'صحيح — حقائق مؤرخة قابلة للملاحظة من سجل قابلة للدفاع.' },
      { en: 'Everyone-avoids claims are hearsay without dates or incidents.', ar: 'ادعاءات تجنب الجميع سماع دون تواريخ أو حوادث.' },
      { en: 'Commitment judgements guess motives rather than record behaviour.', ar: 'أحكام التزام تخمن دوافع بدلاً من تسجيل سلوك.' },
    ],
  },
  'q-L16-014-08': {
    vignette: { en: 'Feedback about March arrives during a June appraisal meeting.', ar: 'تغذية عن مارس تصل أثناء لقاء تقييم يونيو.' },
    optionRationales: [
      { en: 'Late feedback is poor practice, not automatically illegal conduct.', ar: 'تغذية متأخرة ممارسة ضعيفة، لا سلوك غير قانوني تلقائياً.' },
      { en: 'Correct — delay disconnects feedback from behaviour needing timely change.', ar: 'صحيح — تأخير يفصل تغذية عن سلوك يحتاج تغييراً في وقته.' },
      { en: 'Paper use is trivial beside lost correction opportunity.', ar: 'استخدام ورق تافه بجانب فرصة تصحيح مفقودة.' },
      { en: 'Witnesses are not required for ordinary constructive feedback.', ar: 'شهود غير مطلوبين لتغذية بناءة عادية.' },
    ],
  },
  'q-L16-014-09': {
    vignette: { en: 'Safety shortfalls persist despite coaching and extra support given.', ar: 'قصور سلامة يستمر رغم تدريب ودعم إضافي معطى.' },
    optionRationales: [
      { en: 'One corrected slip needs thanks, not a formal process.', ar: 'زلّة واحدة مصححة تحتاج شكراً، لا عملية رسمية.' },
      { en: 'Correct — repeated safety shortfall after support requires formal documented process.', ar: 'صحيح — قصور سلامة متكرر بعد دعم يتطلب عملية رسمية موثقة.' },
      { en: 'Asking questions is learning behaviour managers should welcome warmly.', ar: 'سؤال سلوك تعلم يجب مديرون ترحيب به بحرارة.' },
      { en: 'Shift preferences are negotiation, not performance management territory.', ar: 'تفضيلات وردية تفاوض، لا نطاق إدارة أداء.' },
    ],
  },
  'q-L16-014-10': {
    vignette: { en: 'Two nurses miss the same check in similar circumstances.', ar: 'ممرضتان تفوتان الفحص نفسه في ظروف متشابهة.' },
    optionRationales: [
      { en: 'Likeability-based treatment is bias staff quickly detect and resent.', ar: 'معاملة حسب إعجاب تحيز يكتشفه طاقم سريعاً ويستاء منه.' },
      { en: 'Correct — consistent standards and process make comparable cases fair.', ar: 'صحيح — معايير وعملية متسقة تجعل حالات قابلة للمقارنة عادلة.' },
      { en: 'Undocumented handling cannot prove consistency to anyone later.', ar: 'معالجة غير موثقة لا تستطيع إثبات اتساق لأحد لاحقاً.' },
      { en: 'Waiting months lets risk and unfairness both continue.', ar: 'انتظار أشهر يترك خطراً وعدم عدالة يستمرا معاً.' },
    ],
  },
  'q-L16-014-11': {
    vignette: { en: 'A nurse reports a near miss and proposes a fix.', ar: 'ممرضة تبلغ عن حادث قريب وتقترح إصلاحاً.' },
    optionRationales: [
      { en: 'Silence for appearances hides risk until somebody is harmed.', ar: 'صمت للمظاهر يخفي خطراً حتى يتأذى شخص.' },
      { en: 'Correct — recognising speaking up reinforces behaviour preventing future harm.', ar: 'صحيح — تقدير الكلام يعزز سلوكاً يمنع ضرراً مستقبلياً.' },
      { en: 'Skipped breaks breed fatigue errors, not safety excellence.', ar: 'استراحات متخطاة تولد أخطاء إجهاد، لا تميز سلامة.' },
      { en: 'Skipped documentation removes information the next nurse needs.', ar: 'توثيق متخطى يزيل معلومات تحتاجها ممرضة تالية.' },
    ],
  },
  'q-L16-014-12': {
    vignette: { en: 'An improvement plan review date arrives this week finally.', ar: 'تاريخ مراجعة خطة تحسين يصل هذا الأسبوع أخيراً.' },
    optionRationales: [
      { en: 'Forgetting the plan makes support and expectations meaningless.', ar: 'نسيان خطة يجعل دعماً وتوقعات بلا معنى.' },
      { en: 'Correct — review at agreed dates and document outcome fairly.', ar: 'صحيح — راجع بتواريخ متفق عليها ووثق نتيجة بعدل.' },
      { en: 'Broadcasting the plan shames the nurse and breaches confidentiality.', ar: 'إذاعة خطة تخجل ممرضة وتنتهك سرية.' },
      { en: 'Lowering standards to pass betrays patients and honest colleagues.', ar: 'خفض معايير للنجاح يخون مرضى وزملاء صادقين.' },
    ],
  },
  // quiz-NV-L16-015 — Health Policy and Nursing Advocacy
  'q-L16-015-01': {
    vignette: { en: 'A new staffing law changes how many patients each nurse carries.', ar: 'قانون توظيف جديد يغير عدد مرضى تحملهم كل ممرضة.' },
    optionRationales: [
      { en: 'Uniform colour is housekeeping, not bedside care capacity policy.', ar: 'لون زي تدبير منزلي، لا سياسة قدرة رعاية سرير.' },
      { en: 'Correct — mandated ratios directly shape time available per patient.', ar: 'صحيح — نسب مفروضة تشكل مباشرة وقتاً متاحاً لكل مريض.' },
      { en: 'Soap brand choice rarely alters nursing workload or safety.', ar: 'اختيار ماركة صابون نادراً ما يغير عبء تمريض أو سلامة.' },
      { en: 'Party dates do not govern clinical staffing or care.', ar: 'تواريخ حفلة لا تحكم توظيفاً سريرياً أو رعاية.' },
    ],
  },
  'q-L16-015-02': {
    vignette: { en: 'A nurse defends one patient refusal of a procedure.', ar: 'ممرضة تدافع عن رفض مريض واحد لإجراء.' },
    optionRationales: [
      { en: 'Population advocacy targets communities, not this individual patient choice.', ar: 'دفاع سكان يستهدف مجتمعات، لا اختيار مريض فردي هذا.' },
      { en: 'Correct — protecting one patient choice and safety is patient advocacy.', ar: 'صحيح — حماية اختيار وسلامة مريض واحد دفاع مريض.' },
      { en: 'Professional advocacy concerns conditions enabling safe practice generally.', ar: 'دفاع مهني يخص ظروف تمكين ممارسة آمنة عموماً.' },
      { en: 'Lobbying addresses lawmakers, not a bedside refusal today.', ar: 'ضغط يخاطب مشرعين، لا رفض سرير اليوم.' },
    ],
  },
  'q-L16-015-03': {
    vignette: { en: 'Nurses prepare testimony for a staffing policy committee hearing.', ar: 'ممرضات يجهزن شهادة لجلسة لجنة سياسة توظيف.' },
    optionRationales: [
      { en: 'Busy claims without evidence persuade almost no decision makers.', ar: 'ادعاءات انشغال دون دليل لا تقنع صناع قرار تقريباً.' },
      { en: 'Correct — story plus harm data plus specific recommendation persuades.', ar: 'صحيح — قصة مع بيانات ضرر وتوصية محددة تقنع.' },
      { en: 'Emotion without numbers leaves committee nothing concrete to fund.', ar: 'عاطفة دون أرقام تترك لجنة بلا شيء ملموس لتمويله.' },
      { en: 'Hospital history distracts from the decision being requested.', ar: 'تاريخ مستشفى يشتت عن قرار مطلوب اتخاذه.' },
    ],
  },
  'q-L16-015-04': {
    vignette: { en: 'A campaign wants to feature a former patient story.', ar: 'حملة تريد إبراز قصة مريضة سابقة.' },
    optionRationales: [
      { en: 'Naming exposes identity and breaches confidentiality without adding proof.', ar: 'تسمية تكشف هوية وتنتهك سرية دون إضافة إثبات.' },
      { en: 'Correct — consent and anonymisation protect the patient storyteller fully.', ar: 'صحيح — موافقة وإخفاء هوية يحميان راوية قصة مريضة كاملاً.' },
      { en: 'Exaggerated harm destroys campaign credibility when facts emerge.', ar: 'ضرر مبالغ يدمر مصداقية حملة حين تظهر حقائق.' },
      { en: 'Full records disclose far beyond any advocacy need.', ar: 'سجلات كاملة تفصح أبعد بكثير من حاجة دفاع.' },
    ],
  },
  'q-L16-015-05': {
    vignette: { en: 'Nurses campaign for safer staffing and expanded practice scope.', ar: 'ممرضات يحملن لتوظيف آمن ونطاق ممارسة موسع.' },
    optionRationales: [
      { en: 'Individual complaints belong to patient advocacy and feedback routes.', ar: 'شكاوى فردية تنتمي لدفاع مريض ومسارات تغذية.' },
      { en: 'Correct — professional advocacy targets conditions making safe practice possible.', ar: 'صحيح — دفاع مهني يستهدف ظروف جعل ممارسة آمنة ممكنة.' },
      { en: 'Brand marketing serves the institution, not nursing practice conditions.', ar: 'تسويق علامة يخدم مؤسسة، لا ظروف ممارسة تمريض.' },
      { en: 'Cutting salaries undermines retention safe staffing depends upon.', ar: 'قطع رواتب يقوض احتفاظاً يعتمد عليه توظيف آمن.' },
    ],
  },
  'q-L16-015-06': {
    vignette: { en: 'A staff nurse reads a government consultation on staffing.', ar: 'ممرضة طاقم تقرأ مشاورة حكومة عن توظيف.' },
    optionRationales: [
      { en: 'Waiting for promotion surrenders years of frontline influence.', ar: 'انتظار ترقية يستسلم سنوات تأثير خط أمامي.' },
      { en: 'Correct — consultation response with local data influences policy realistically.', ar: 'صحيح — رد مشاورة ببيانات محلية يؤثر سياسة بواقعية.' },
      { en: 'Staff-room complaints reach nobody holding decision power.', ar: 'شكاوى غرفة طاقم لا تصل أحداً يملك قوة قرار.' },
      { en: 'Avoiding associations isolates nurses from collective policy voice.', ar: 'تجنب جمعيات يعزل ممرضات عن صوت سياسة جماعي.' },
    ],
  },
  'q-L16-015-07': {
    vignette: { en: 'A community programme expands screening in a deprived neighbourhood.', ar: 'برنامج مجتمع يوسع فحصاً في حي محروم.' },
    optionRationales: [
      { en: 'One discharge plan is individual patient advocacy work.', ar: 'خطة خروج واحدة عمل دفاع مريض فردي.' },
      { en: 'Correct — screening access and social determinants define population advocacy.', ar: 'صحيح — وصول فحص ومحددات اجتماعية يعرفان دفاع سكان.' },
      { en: 'A unit roster affects staff, not community health outcomes.', ar: 'جدول وحدة يؤثر طاقماً، لا نتائج صحة مجتمع.' },
      { en: 'One workload change is professional advocacy at most.', ar: 'تغيير عبء واحد دفاع مهني على الأكثر.' },
    ],
  },
  'q-L16-015-08': {
    vignette: { en: 'A campaigner is tempted to inflate staffing harm figures.', ar: 'ناشطة تُغرى بتضخيم أرقام ضرر توظيف.' },
    optionRationales: [
      { en: 'Preparation time is trivial beside long-term credibility loss.', ar: 'وقت تحضير تافه بجانب فقدان مصداقية طويل المدى.' },
      { en: 'Correct — overstated evidence damages nursing credibility in future debates.', ar: 'صحيح — دليل مبالغ يضر مصداقية تمريض في نقاشات مستقبلية.' },
      { en: 'Signatures are administration, not the real ethical harm.', ar: 'تواقيع إدارة، لا ضرر أخلاقي حقيقي.' },
      { en: 'Detection timing varies; dishonesty is wrong regardless anyway.', ar: 'توقيت كشف يختلف؛ عدم صدق خطأ بغض النظر.' },
    ],
  },
  'q-L16-015-09': {
    vignette: { en: 'A student asks whether policy concerns bedside nurses really.', ar: 'طالبة تسأل هل سياسة تخص ممرضات سرير فعلاً.' },
    optionRationales: [
      { en: 'Politicians decide, but nurses hold evidence decisions need.', ar: 'سياسيون يقررون، لكن ممرضات يملكن دليلاً تحتاجه قرارات.' },
      { en: 'Correct — nurses have evidence and professional duty toward policy.', ar: 'صحيح — ممرضات لديهن دليل وواجب مهني نحو سياسة.' },
      { en: 'Staffing policy demonstrably changes outcomes at the bedside.', ar: 'سياسة توظيف تغير نتائج عند سرير بشكل مثبت.' },
      { en: 'Policy documents are public professional reading for all nurses.', ar: 'وثائق سياسة قراءة مهنية عامة لكل ممرضات.' },
    ],
  },
  'q-L16-015-10': {
    vignette: { en: 'A committee hears competing voices about nurse staffing levels.', ar: 'لجنة تسمع أصواتاً متنافسة عن مستويات توظيف تمريض.' },
    optionRationales: [
      { en: 'Public relations polish lacks bedside credibility committees trust most.', ar: 'صقل علاقات عامة يفتقر مصداقية سرير تثق بها لجان أكثر.' },
      { en: 'Correct — frontline nurse with local data carries strongest credibility.', ar: 'صحيح — ممرضة خط أمامي ببيانات محلية تحمل مصداقية أقوى.' },
      { en: 'Suppliers profit from decisions, undermining their messenger neutrality.', ar: 'موردون يربحون من قرارات، يقوضون حياد رسولهم.' },
      { en: 'Anonymous letters cannot be questioned or verified by committee.', ar: 'رسائل مجهولة لا يمكن مساءلتها أو التحقق منها بلجنة.' },
    ],
  },
  'q-L16-015-11': {
    vignette: { en: 'A consultation window closes in two weeks from today.', ar: 'نافذة مشاورة تغلق بعد أسبوعين من اليوم.' },
    optionRationales: [
      { en: 'Final versions are decided; influence window has closed.', ar: 'نسخ نهائية مقررة؛ نافذة تأثير أغلقت.' },
      { en: 'Correct — concise evidence response before deadline is effective action.', ar: 'صحيح — رد دليل موجز قبل موعد نهائي إجراء فعال.' },
      { en: 'Assuming predetermination guarantees frontline evidence stays unheard completely.', ar: 'افتراض تحديد مسبق يضمن دليل خط أمامي غير مسموع تماماً.' },
      { en: 'Patients should not carry professional advocacy duties for nurses.', ar: 'مرضى لا يجب حمل واجبات دفاع مهني لممرضات.' },
    ],
  },
  'q-L16-015-12': {
    vignette: { en: 'A vulnerable patient wishes conflict with family demands today.', ar: 'رغبات مريضة ضعيفة تتعارض مع مطالب عائلة اليوم.' },
    optionRationales: [
      { en: 'Efficiency may oppose advocacy when patient choice takes time.', ar: 'كفاءة قد تعارض دفاعاً حين يأخذ اختيار مريض وقتاً.' },
      { en: 'Correct — autonomy respect and protecting vulnerable underlie patient advocacy.', ar: 'صحيح — احترام استقلالية وحماية ضعيفين أساس دفاع مريض.' },
      { en: 'Reputation protection can silence advocacy rather than ground it.', ar: 'حماية سمعة قد تسكت دفاعاً بدلاً من تأسيسه.' },
      { en: 'Cost containment often conflicts with what patient needs.', ar: 'احتواء تكلفة يتعارض غالباً مع ما يحتاجه مريض.' },
    ],
  },
  // quiz-NV-L16-016 — Whistleblowing and Speaking Up for Safety
  'q-L16-016-01': {
    vignette: { en: 'A nurse notices repeated unsafe practice on night shifts.', ar: 'ممرضة تلاحظ ممارسة غير آمنة متكررة في ورديات ليل.' },
    optionRationales: [
      { en: 'Private complaining changes nothing and spreads resentment without record.', ar: 'شكوى خاصة لا تغير شيئاً وتنشر استياء دون سجل.' },
      { en: 'Correct — raising unsafe practice through appropriate channels is speaking up.', ar: 'صحيح — إثارة ممارسة غير آمنة عبر قنوات مناسبة كلام.' },
      { en: 'Refusing every assignment abandons patients needing safe care.', ar: 'رفض كل تكليف يهجر مرضى يحتاجون رعاية آمنة.' },
      { en: 'Media first bypasses channels that could fix it fastest.', ar: 'إعلام أولاً يتجاوز قنوات تستطيع إصلاحه أسرع.' },
    ],
  },
  'q-L16-016-02': {
    vignette: { en: 'Junior staff stay silent despite seeing a clear risk.', ar: 'طاقم صغير يبقى صامتاً رغم رؤية خطر واضح.' },
    optionRationales: [
      { en: 'Clear escalation policy enables speaking, not blocks it.', ar: 'سياسة تصعيد واضحة تمكّن كلاماً، لا تمنعه.' },
      { en: 'Correct — reprisal fear and hierarchy silence staff most strongly.', ar: 'صحيح — خوف انتقام وتسلسل يسكتا طاقماً بقوة أكبر.' },
      { en: 'Incident system access gives concerns somewhere formal to go.', ar: 'وصول نظام حوادث يعطي مخاوف مكاناً رسمياً تذهب إليه.' },
      { en: 'Regular briefings normalise raising risks before harm occurs.', ar: 'إحاطات منتظمة تطبع إثارة مخاطر قبل حدوث ضرر.' },
    ],
  },
  'q-L16-016-03': {
    vignette: { en: 'Sterile technique is broken during a dressing change today.', ar: 'تقنية معقمة تُكسر أثناء تغيير ضمادة اليوم.' },
    optionRationales: [
      { en: 'Seniority never licenses silence about infection risk to patients.', ar: 'أقدمية لا ترخص صمتاً عن خطر عدوى لمرضى أبداً.' },
      { en: 'Correct — direct private factual conversation is the first step.', ar: 'صحيح — محادثة مباشرة خاصة واقعية خطوة أولى.' },
      { en: 'Regulator first skips local resolution that protects patients sooner.', ar: 'منظم أولاً يتخطى حلاً محلياً يحمي مرضى أسرع.' },
      { en: 'Watching colleagues gossip-style builds surveillance, not correction.', ar: 'مراقبة زملاء بأسلوب نميمة تبني ترصداً، لا تصحيحاً.' },
    ],
  },
  'q-L16-016-04': {
    vignette: { en: 'A whistleblower is moved to undesirable shifts after reporting.', ar: 'مبلغة تُنقل لورديات غير مرغوبة بعد إبلاغ.' },
    optionRationales: [
      { en: 'Punishing reporters destroys accountability by hiding future risks.', ar: 'معاقبة مبلغين تدمر مساءلة بإخفاء مخاطر مستقبلية.' },
      { en: 'Correct — punishing one silences others and increases hidden risk.', ar: 'صحيح — معاقبة واحدة تسكت آخرين وتزيد خطراً مخفياً.' },
      { en: 'Colleagues watch consequences closely and adjust their silence.', ar: 'زملاء يراقبون عواقب عن قرب ويعدلون صمتهم.' },
      { en: 'Fear produces defensive records, not reliably better documentation.', ar: 'خوف ينتج سجلات دفاعية، لا توثيقاً أفضل بموثوقية.' },
    ],
  },
  'q-L16-016-05': {
    vignette: { en: 'A dismissed concern needs stronger structured wording now.', ar: 'قلق مرفوض يحتاج صياغة منظمة أقوى الآن.' },
    optionRationales: [
      { en: 'SBAR organises information but lacks escalating insistence language.', ar: 'SBAR ينظم معلومات لكنه يفتقر لغة إصرار متصاعدة.' },
      { en: 'Correct — CUS wording escalates concern until it cannot be ignored.', ar: 'صحيح — صياغة CUS تصعد قلقاً حتى لا يمكن تجاهله.' },
      { en: 'Nursing process guides care planning, not assertive escalation.', ar: 'عملية تمريض توجه تخطيط رعاية، لا تصعيداً حازماً.' },
      { en: 'Maslow ranks needs; it gives no speaking-up script.', ar: 'ماسلو يرتب احتياجات؛ لا يعطي نص كلام.' },
    ],
  },
  'q-L16-016-06': {
    vignette: { en: 'A nurse worries her concern might prove unfounded later.', ar: 'ممرضة تقلق قلقها قد يثبت بلا أساس لاحقاً.' },
    optionRationales: [
      { en: 'Protection would vanish if only correct reporters were safe.', ar: 'حماية تختفي لو مبلغون صحيحون فقط آمنون.' },
      { en: 'Correct — good faith through proper channel generally grounds protection.', ar: 'صحيح — حسن نية عبر قناة سليمة يؤسس حماية عموماً.' },
      { en: 'Anonymous media routes usually sit outside protected disclosure routes.', ar: 'مسارات إعلام مجهولة تجلس عادة خارج مسارات إفصاح محمية.' },
      { en: 'Experience length is irrelevant to whistleblowing protection rights.', ar: 'طول خبرة غير ذي صلة بحقوق حماية إبلاغ.' },
    ],
  },
  'q-L16-016-07': {
    vignette: { en: 'The charge nurse shrugs off a documented safety concern.', ar: 'ممرضة مسؤولة تتجاهل قلق سلامة موثقاً.' },
    optionRationales: [
      { en: 'Dropping it leaves the unsafe practice free to harm.', ar: 'تركه يترك ممارسة غير آمنة حرة للإيذاء.' },
      { en: 'Correct — escalate chain of command and put concern in writing.', ar: 'صحيح — صعّد سلسلة قيادة وضع قلقاً كتابة.' },
      { en: 'A month delay exposes many more patients meanwhile.', ar: 'تأخير شهر يعرض مرضى أكثر بكثير أثناء ذلك.' },
      { en: 'Patients should not be recruited into staff safety disputes.', ar: 'مرضى لا يجب تجنيدهم في نزاعات سلامة طاقم.' },
    ],
  },
  'q-L16-016-08': {
    vignette: { en: 'A nurse drafts a concern about skipped second checks.', ar: 'ممرضة تصيغ قلقاً عن فحوص ثانية متخطاة.' },
    optionRationales: [
      { en: 'Dangerous-and-fire accusations sound vindictive and prove nothing specific.', ar: 'اتهامات خطيرة وافصل تبدو انتقامية ولا تثبت شيئاً محدداً.' },
      { en: 'Correct — dated specific observations are credible and actionable evidence.', ar: 'صحيح — ملاحظات محددة مؤرخة دليل موثوق وقابل للإجراء.' },
      { en: 'Everyone-knows claims are hearsay managers can dismiss easily.', ar: 'ادعاءات الجميع يعرف سماع يستطيع مديرون رفضه بسهولة.' },
      { en: 'Personal dislike frames concern as personality clash only.', ar: 'كراهية شخصية تؤطر قلقاً كصدام شخصية فقط.' },
    ],
  },
  'q-L16-016-09': {
    vignette: { en: 'Weeks pass after a report with no reply received.', ar: 'أسابيع تمر بعد تقرير دون رد مستلم.' },
    optionRationales: [
      { en: 'Silence teaches reporters their effort disappeared into void.', ar: 'صمت يعلّم مبلغين جهدهم اختفى في فراغ.' },
      { en: 'Correct — feedback on actions taken closes the reporting loop.', ar: 'صحيح — تغذية عن إجراءات متخذة تغلق حلقة إبلاغ.' },
      { en: 'Transfer punishes reporter and exports unresolved risk elsewhere.', ar: 'نقل يعاقب مبلغة ويصدر خطراً غير محلول لمكان آخر.' },
      { en: 'Written warning for reporting is reprisal, plainly unlawful territory.', ar: 'تحذير كتابي لإبلاغ انتقام، نطاق غير قانوني بوضوح.' },
    ],
  },
  'q-L16-016-10': {
    vignette: { en: 'A student concern is dismissed as just local custom.', ar: 'قلق طالبة يُرفض كمجرد عادة محلية.' },
    optionRationales: [
      { en: 'Culture changes precisely when concerns get heard and acted on.', ar: 'ثقافة تتغير تحديداً حين تُسمع مخاوف ويُعمل عليها.' },
      { en: 'Correct — dismissing concerns fails professional duty to escalate them.', ar: 'صحيح — رفض مخاوف يفشل واجباً مهنياً لتصعيدها.' },
      { en: 'Students often spot normalised deviance fresh eyes reveal clearly.', ar: 'طالبات غالباً يرصدن انحرافاً مطبعاً تكشفه عيون جديدة بوضوح.' },
      { en: 'Busyness never excuses normalising unsafe practice for learners.', ar: 'انشغال لا يعذر تطبيع ممارسة غير آمنة لمتعلمات أبداً.' },
    ],
  },
  'q-L16-016-11': {
    vignette: { en: 'Leaders want more near-miss reports from frontline staff.', ar: 'قادة يريدون تقارير حوادث قريبة أكثر من طاقم أمامي.' },
    optionRationales: [
      { en: 'Publishing reporter names exposes them to blame and retaliation.', ar: 'نشر أسماء مبلغين يعرضهم للوم وانتقام.' },
      { en: 'Correct — thanks plus visible action prove speaking up works.', ar: 'صحيح — شكر مع إجراء ظاهر يثبتان كلاماً يعمل.' },
      { en: 'Permission gates delay urgent concerns behind managerial approval.', ar: 'بوابات إذن تؤخر مخاوف عاجلة خلف موافقة إدارية.' },
      { en: 'Single-manager limits create bottleneck when that manager dismisses.', ar: 'حدود مدير واحد تخلق عنق زجاجة حين يرفض ذاك.' },
    ],
  },
  'q-L16-016-12': {
    vignette: { en: 'Practice here differs from what a nurse learned elsewhere.', ar: 'ممارسة هنا تختلف عما تعلمته ممرضة في مكان آخر.' },
    optionRationales: [
      { en: 'Immediate reporting without checking may accuse safe variation unfairly.', ar: 'إبلاغ فوري دون فحص قد يتهم تنوعاً آمناً بغير عدل.' },
      { en: 'Correct — check policy and evidence, ask trusted senior, then act.', ar: 'صحيح — افحص سياسة ودليلاً واسأل كبيراً موثوقاً ثم تصرف.' },
      { en: 'Avoidance leaves possible unsafe practice unexamined and continuing.', ar: 'تجنب يترك ممارسة غير آمنة محتملة غير مفحوصة ومستمرة.' },
      { en: 'Majority habit can be normalised deviance, not safety proof.', ar: 'عادة أغلبية قد تكون انحرافاً مطبعاً، لا إثبات سلامة.' },
    ],
  },
  // quiz-NV-L16-017 — Ethical Leadership and Moral Courage
  'q-L16-017-01': {
    vignette: { en: 'Supplies run out while a patient still needs treatment today.', ar: 'إمدادات تنفد بينما مريض ما زال يحتاج علاجاً اليوم.' },
    optionRationales: [
      { en: 'Burnout may follow, but blocked right action defines this.', ar: 'إنهاك قد يتبع، لكن إجراء صحيحاً محجوباً يعرف هذا.' },
      { en: 'Correct — knowing right action yet blocked is moral distress.', ar: 'صحيح — معرفة إجراء صحيح مع حجب ضيق أخلاقي.' },
      { en: 'Compassion fatigue is depletion from caring exposure over time.', ar: 'إجهاد تعاطف استنزاف من تعرض رعاية عبر وقت.' },
      { en: 'Resource shortage is system failure, not nurse incompetence here.', ar: 'نقص موارد فشل نظام، لا عدم كفاءة ممرضة هنا.' },
    ],
  },
  'q-L16-017-02': {
    vignette: { en: 'Speaking up may cost a nurse her preferred shifts.', ar: 'الكلام قد يكلف ممرضة وردياتها المفضلة.' },
    optionRationales: [
      { en: 'Rule ignoring can harm patients and professional registration alike.', ar: 'تجاهل قواعد قد يؤذي مرضى وتسجيلاً مهنياً معاً.' },
      { en: 'Correct — acting rightly despite personal risk is moral courage.', ar: 'صحيح — تصرف بصواب رغم خطر شخصي شجاعة أخلاقية.' },
      { en: 'Conflict avoidance protects comfort, not patients needing advocacy.', ar: 'تجنب خلاف يحمي راحة، لا مرضى يحتاجون دفاعاً.' },
      { en: 'Blind obedience abandons professional judgement nurses are accountable for.', ar: 'طاعة عمياء تهجر حكماً مهنياً ممرضات مسؤولات عنه.' },
    ],
  },
  'q-L16-017-03': {
    vignette: { en: 'A competent patient refuses surgery after full explanation given.', ar: 'مريض كفء يرفض جراحة بعد شرح كامل معطى.' },
    optionRationales: [
      { en: 'Beneficence seeks benefit, but cannot override competent refusal rights.', ar: 'إحسان يبحث منفعة، لكنه لا يتجاوز حقوق رفض كفء.' },
      { en: 'Correct — autonomy protects competent decisions about their own body.', ar: 'صحيح — استقلالية تحمي قرارات كفء عن جسد الشخص نفسه.' },
      { en: 'Non-maleficence avoids harm; refusal right comes from autonomy.', ar: 'عدم إيذاء يتجنب ضرراً؛ حق رفض يأتي من استقلالية.' },
      { en: 'Justice distributes resources fairly, not individual refusal rights.', ar: 'عدالة توزع موارد بعدل، لا حقوق رفض فردية.' },
    ],
  },
  'q-L16-017-04': {
    vignette: { en: 'Moral distress goes unaddressed month after month on unit.', ar: 'ضيق أخلاقي يبقى دون معالجة شهراً بعد شهر بوحدة.' },
    optionRationales: [
      { en: 'Retention falls when distress accumulates without any relief.', ar: 'احتفاظ ينخفض حين يتراكم ضيق دون أي تخفيف.' },
      { en: 'Correct — persistent moral distress drives burnout and leaving intentions.', ar: 'صحيح — ضيق أخلاقي مستمر يقود إنهاكاً ونوايا مغادرة.' },
      { en: 'Unrelieved distress erodes reasoning capacity rather than improving it.', ar: 'ضيق غير مخفف يقوض قدرة تفكير بدلاً من تحسينها.' },
      { en: 'Staffing shrinks as distressed nurses resign or sicken.', ar: 'توظيف ينكمش حين تستقيل ممرضات مضيقات أو يمرضن.' },
    ],
  },
  'q-L16-017-05': {
    vignette: { en: 'Waiting-time figures are massaged before a board report deadline.', ar: 'أرقام وقت انتظار تُدلّك قبل موعد تقرير مجلس.' },
    optionRationales: [
      { en: 'Correct — leader exceptions teach rules are optional when convenient.', ar: 'صحيح — استثناءات قائد تعلّم قواعد اختيارية حين ملائمة.' },
      { en: 'Falsified records teach documentation truth matters less than targets.', ar: 'سجلات مزورة تعلّم صدق توثيق يهم أقل من أهداف.' },
      { en: 'Targets beating ethics is exactly the lesson modelled here.', ar: 'أهداف تهزم أخلاقاً هي الدرس الممثل هنا تماماً.' },
      { en: 'Concealment rewarded teaches transparency gets punished, not praised.', ar: 'إخفاء مكافأ يعلّم شفافية تُعاقب، لا تُمدح.' },
    ],
  },
  'q-L16-017-06': {
    vignette: { en: 'Team members disagree deeply about continuing burdensome treatment.', ar: 'أعضاء فريق يختلفون بعمق عن استمرار علاج مرهق.' },
    optionRationales: [
      { en: 'Solo decisions miss facts, principles and people affected.', ar: 'قرارات منفردة تفوت حقائق ومبادئ وناساً متأثرين.' },
      { en: 'Correct — structured ethics discussion supports a defensible shared decision.', ar: 'صحيح — نقاش أخلاق منظم يدعم قراراً مشتركاً قابلاً للدفاع.' },
      { en: 'Family views matter, but authority and patient wishes govern.', ar: 'آراء عائلة تهم، لكن سلطة ورغبات مريض تحكمان.' },
      { en: 'Indefinite delay is itself a harmful decision by default.', ar: 'تأخير غير محدد قرار مؤذٍ بحد ذاته افتراضياً.' },
    ],
  },
  'q-L16-017-07': {
    vignette: { en: 'One intensive-care bed remains for two equally sick patients.', ar: 'سرير عناية مركزة واحد يبقى لمريضين متساويي مرض.' },
    optionRationales: [
      { en: 'Politeness is favouritism, never a fair allocation criterion.', ar: 'أدب محاباة، ليس معيار تخصيص عادلاً أبداً.' },
      { en: 'Correct — justice asks fair consistent distribution by clinical criteria.', ar: 'صحيح — عدالة تسأل توزيعاً عادلاً متسقاً بمعايير سريرية.' },
      { en: 'Arrival order alone ignores urgency and likely benefit differences.', ar: 'ترتيب وصول وحده يتجاهل إلحاحاً وفروق منفعة محتملة.' },
      { en: 'Cheapest treatment ignores need, benefit and fairness entirely.', ar: 'علاج أرخص يتجاهل حاجة ومنفعة وعدالة تماماً.' },
    ],
  },
  'q-L16-017-08': {
    vignette: { en: 'A junior is told publicly to stop questioning decisions.', ar: 'صغيرة تُقال علناً توقف عن مساءلة قرارات.' },
    optionRationales: [
      { en: 'Total silence abandons the patient concern that prompted questioning.', ar: 'صمت كامل يهجر قلق مريض دفع للمساءلة.' },
      { en: 'Correct — persist respectfully through proper channel, escalate if unresolved.', ar: 'صحيح — استمر باحترام عبر قناة سليمة وصعّد إن لم يُحل.' },
      { en: 'Loud bedside argument frightens patient and weakens credibility.', ar: 'جدال سرير صاخب يخيف مريضاً ويضعف مصداقية.' },
      { en: 'Police involvement is disproportionate for a workplace silencing dispute.', ar: 'تدخل شرطة غير متناسب لنزاع إسكات مكان عمل.' },
    ],
  },
  'q-L16-017-09': {
    vignette: { en: 'A service failure harms several patients before discovery today.', ar: 'فشل خدمة يؤذي مرضى عدة قبل اكتشافه اليوم.' },
    optionRationales: [
      { en: 'Hiding failure protects reputation briefly and repeats harm later.', ar: 'إخفاء فشل يحمي سمعة قصيراً ويكرر ضرراً لاحقاً.' },
      { en: 'Correct — honest disclosure, apology and fixing cause show ethical leadership.', ar: 'صحيح — إفصاح صادق واعتذار وإصلاح سبب يظهران قيادة أخلاقية.' },
      { en: 'Punishing reporters guarantees next failure stays hidden longer.', ar: 'معاقبة مبلغين تضمن فشلاً تالياً يبقى مخفياً أطول.' },
      { en: 'Targets regardless of method reward gaming and harm.', ar: 'أهداف بغض نظر عن طريقة تكافئ تلاعباً وضرراً.' },
    ],
  },
  'q-L16-017-10': {
    vignette: { en: 'Family demands seem opposed to the patient best interest.', ar: 'مطالب عائلة تبدو معارضة لمصلحة مريض فضلى.' },
    optionRationales: [
      { en: 'Overriding first ignores wishes, capacity and legal authority questions.', ar: 'تجاوز أولاً يتجاهل رغبات وقدرة وأسئلة سلطة قانونية.' },
      { en: 'Correct — clarify wishes, facts and decision authority, then seek support.', ar: 'صحيح — وضح رغبات وحقائق وسلطة قرار ثم اطلب دعماً.' },
      { en: 'Refusing care punishes patient for a family dispute.', ar: 'رفض رعاية يعاقب مريضاً على نزاع عائلة.' },
      { en: 'Telling family they are wrong escalates without establishing facts.', ar: 'قول عائلة مخطئة يصعد دون إثبات حقائق.' },
    ],
  },
  'q-L16-017-11': {
    vignette: { en: 'Written values praise honesty while shortcuts get rewarded daily.', ar: 'قيم مكتوبة تمدح صدقاً بينما اختصارات تُكافأ يومياً.' },
    optionRationales: [
      { en: 'Policies alone lose against rewarded daily behaviour every time.', ar: 'سياسات وحدها تخسر ضد سلوك يومي مكافأ كل مرة.' },
      { en: 'Correct — leaders reward, tolerate and model the real climate.', ar: 'صحيح — قادة يكافئون ويتسامحون ويمثلون مناخاً حقيقياً.' },
      { en: 'Climate shapes speaking up, which directly affects patient safety.', ar: 'مناخ يشكل كلاماً، يؤثر مباشرة سلامة مريض.' },
      { en: 'Equipment changes tools, not what behaviour gets rewarded.', ar: 'معدات تغير أدوات، لا سلوكاً يُكافأ.' },
    ],
  },
  'q-L16-017-12': {
    vignette: { en: 'Staff feel complicit in care they believe is wrong.', ar: 'طاقم يشعر بتواطؤ في رعاية يعتقدها خاطئة.' },
    optionRationales: [
      { en: 'Banning discussion bottles distress until burnout or resignation follows.', ar: 'حظر نقاش يحبس ضيقاً حتى يتبع إنهاك أو استقالة.' },
      { en: 'Correct — involvement, honesty about constraints and ethics support help.', ar: 'صحيح — إشراك وصدق عن قيود ودعم أخلاق يساعدون.' },
      { en: 'More overtime deepens exhaustion underlying moral distress further.', ar: 'عمل إضافي أكثر يعمق إنهاكاً تحت ضيق أخلاقي أكثر.' },
      { en: 'Removing ethics committees deletes the support route staff need.', ar: 'إزالة لجان أخلاق تحذف مسار دعم يحتاجه طاقم.' },
    ],
  },
};
