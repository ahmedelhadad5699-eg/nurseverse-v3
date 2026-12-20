/**
 * Phase 102 question depth, batch 102 — quiz-NV-L12-038 (Relapse Prevention and Community Mental Health Support), quiz-NV-L12-039 (Clinical Integration and Case Synthesis in Mental Health Nursing), quiz-NV-L12-040 (Mental Health Review, Exam Preparation and Safety Synthesis), quiz-NV-L13-001 (Social Determinants of Health), quiz-NV-L13-002 (Epidemiology Basics), quiz-NV-L13-003 (Outbreak Investigation).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH102_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L12-038 — Relapse Prevention and Community Mental Health Support
  'q-L12-038-01': {
    vignette: { en: 'A man recovering from psychosis has slept poorly for two weeks now.', ar: 'رجل يتعافى من الذهان ينام بشكل سيئ منذ أسبوعين الآن.' },
    optionRationales: [
      { en: 'Relapse rarely strikes without prodromal changes people can learn to spot.', ar: 'الانتكاس نادراً ما يضرب دون تغيرات منذرة يستطيع الناس تعلم رصدها.' },
      { en: 'Relapse can begin during admission, not only after discharge home.', ar: 'الانتكاس قد يبدأ أثناء التنويم، لا بعد الخروج للمنزل فقط.' },
      { en: 'Correct — subtle changes in sleep, mood and behaviour precede full relapse.', ar: 'صحيح — تغيرات خفية في النوم والمزاج والسلوك تسبق الانتكاس الكامل.' },
      { en: 'Stress, substances and stopping treatment also precipitate relapse episodes.', ar: 'الضغط والمواد وإيقاف العلاج تعجل أيضاً نوبات الانتكاس.' },
    ],
  },
  'q-L12-038-02': {
    vignette: { en: 'A woman stops answering messages and stays awake most nights lately.', ar: 'امرأة تتوقف عن الرد على الرسائل وتبقى مستيقظة معظم الليالي مؤخراً.' },
    optionRationales: [
      { en: 'Weight gain is a medication effect, not a typical early warning sign.', ar: 'زيادة الوزن أثر دوائي، لا علامة إنذار مبكر نموذجية.' },
      { en: 'Improved appetite usually signals recovery rather than approaching relapse.', ar: 'تحسن الشهية يشير عادة للتعافي بدلاً من اقتراب الانتكاس.' },
      { en: 'Regular exercise is protective and part of staying well.', ar: 'التمرين المنتظم وقائي وجزء من البقاء بخير.' },
      { en: 'Correct — broken sleep and social withdrawal commonly herald returning illness.', ar: 'صحيح — النوم المتقطع والانسحاب الاجتماعي ينذران عادة بعودة المرض.' },
    ],
  },
  'q-L12-038-03': {
    vignette: { en: 'A patient feeling well discusses what helps when symptoms return.', ar: 'مريض يشعر بخير يناقش ما يساعد عندما تعود الأعراض.' },
    optionRationales: [
      { en: 'Correct — planning while well captures preferences before insight fades in crisis.', ar: 'صحيح — التخطيط أثناء العافية يلتقط التفضيلات قبل تلاشي البصيرة في الأزمة.' },
      { en: 'During crisis, distress and impaired insight make planning unreliable.', ar: 'أثناء الأزمة، الضيق وضعف البصيرة يجعلان التخطيط غير موثوق.' },
      { en: 'Staff-only plans ignore personal triggers and preferred responses.', ar: 'خطط الطاقم وحده تتجاهل المثيرات الشخصية والاستجابات المفضلة.' },
      { en: 'Waiting until after discharge leaves the riskiest period without a plan.', ar: 'الانتظار لما بعد الخروج يترك الفترة الأخطر دون خطة.' },
    ],
  },
  'q-L12-038-04': {
    vignette: { en: 'A young man starts a supported college course after psychosis recovery.', ar: 'شاب يبدأ دورة جامعية مدعومة بعد التعافي من الذهان.' },
    optionRationales: [
      { en: 'Isolation removes support, structure and early warning observers.', ar: 'العزلة تزيل الدعم والبنية ومراقبي الإنذار المبكر.' },
      { en: 'Correct — meaningful roles rebuild identity, routine, income and social connection.', ar: 'صحيح — الأدوار ذات المعنى تعيد بناء الهوية والروتين والدخل والتواصل الاجتماعي.' },
      { en: 'Frequent moves disrupt care continuity and supportive relationships.', ar: 'التنقل المتكرر يعطل استمرارية الرعاية والعلاقات الداعمة.' },
      { en: 'Avoiding follow-up lets early signs progress unnoticed to crisis.', ar: 'تجنب المتابعة يترك العلامات المبكرة تتقدم دون ملاحظة للأزمة.' },
    ],
  },
  'q-L12-038-05': {
    vignette: { en: 'A patient leaves the ward structure for an empty flat alone.', ar: 'مريض يغادر بنية الجناح إلى شقة فارغة وحده.' },
    optionRationales: [
      { en: 'Medicines keep working if taken; the environment change is the risk.', ar: 'الأدوية تواصل العمل إن أُخذت؛ فتغير البيئة هو الخطر.' },
      { en: 'Discharge means stability enough to leave, not cure of illness.', ar: 'الخروج يعني استقراراً كافياً للمغادرة، لا شفاء المرض.' },
      { en: 'Correct — sudden loss of routine, observation and support destabilises recovery.', ar: 'صحيح — الفقدان المفاجئ للروتين والملاحظة والدعم يزعزع التعافي.' },
      { en: 'Almost everything changes at discharge, which is precisely the danger.', ar: 'كل شيء تقريباً يتغير عند الخروج، وهذا تحديداً الخطر.' },
    ],
  },
  'q-L12-038-06': {
    vignette: { en: 'A man with schizophrenia misses his community appointment without explanation today.', ar: 'رجل مصاب بالفصام يفوت موعد مجتمعه دون تفسير اليوم.' },
    optionRationales: [
      { en: 'Closing the file abandons someone possibly relapsing or at risk.', ar: 'إغلاق الملف يتخلى عن شخص ربما ينتكس أو في خطر.' },
      { en: 'Waiting a year guarantees problems escalate beyond easy help.', ar: 'انتظار سنة يضمن تصعيد المشكلات إلى ما بعد المساعدة السهلة.' },
      { en: 'A letter alone is passive when phone or visit could reach him.', ar: 'رسالة وحدها سلبية عندما مكالمة أو زيارة تستطيع الوصول إليه.' },
      { en: 'Correct — assertive outreach distinguishes disengagement from relapse or practical barriers.', ar: 'صحيح — التواصل الحازم يميز الانفصال عن الانتكاس أو العوائق العملية.' },
    ],
  },
  'q-L12-038-07': {
    vignette: { en: 'A mother writes her crisis plan while feeling stable and well.', ar: 'أم تكتب خطة أزمتها بينما تشعر بالاستقرار والعافية.' },
    optionRationales: [
      { en: 'Correct — practical arrangements for dependents and medicines prevent chaos during crisis.', ar: 'صحيح — الترتيبات العملية للمعالين والأدوية تمنع الفوضى أثناء الأزمة.' },
      { en: 'A number alone omits triggers, preferences and practical responsibilities.', ar: 'رقم وحده يحذف المثيرات والتفضيلات والمسؤوليات العملية.' },
      { en: 'Diagnosis alone tells responders nothing about what helps her.', ar: 'التشخيص وحده لا يخبر المستجيبين شيئاً عما يساعدها.' },
      { en: 'Impractical plans fail exactly when she cannot organise anything herself.', ar: 'الخطط غير العملية تفشل تحديداً عندما لا تستطيع تنظيم شيء بنفسها.' },
    ],
  },
  'q-L12-038-08': {
    vignette: { en: 'After a crisis admission, patient and team revisit her prevention plan together.', ar: 'بعد تنويم أزمة، المريضة والفريق يعيدان النظر في خطة وقايتها معاً.' },
    optionRationales: [
      { en: 'Blame discourages honesty about what actually happened before crisis.', ar: 'اللوم يثبط الصدق عما حدث فعلاً قبل الأزمة.' },
      { en: 'Correct — reviewing failures reveals missed signs and needed plan changes.', ar: 'صحيح — مراجعة الإخفاقات تكشف علامات فائتة وتغييرات خطة مطلوبة.' },
      { en: 'Crisis signals more support is needed, not case closure.', ar: 'الأزمة تشير لحاجة دعم أكثر، لا إغلاق حالة.' },
      { en: 'Treating review as formality wastes the best learning opportunity.', ar: 'معاملة المراجعة كشكلية تهدر أفضل فرصة تعلم.' },
    ],
  },
  'q-L12-038-09': {
    vignette: { en: 'A peer worker shares her own recovery story with a new patient.', ar: 'عاملة أقران تشارك قصة تعافيها مع مريض جديد.' },
    optionRationales: [
      { en: 'Prescribing requires medical qualification peer workers do not hold.', ar: 'الوصف يتطلب تأهيلاً طبياً لا يملكه عمال الأقران.' },
      { en: 'They complement clinicians rather than replacing medical care.', ar: 'هم يكملون الأطباء بدلاً من استبدال الرعاية الطبية.' },
      { en: 'Correct — lived experience brings hope and credibility professionals cannot replicate.', ar: 'صحيح — الخبرة المعيشة تجلب أملاً ومصداقية لا يستطيع المهنيون تكرارها.' },
      { en: 'Rule enforcement would destroy the trust peer relationships build.', ar: 'فرض القواعد سيدمر الثقة التي تبنيها علاقات الأقران.' },
    ],
  },
  'q-L12-038-10': {
    vignette: { en: 'A man feeling well stopped his antipsychotic without telling anyone.', ar: 'رجل يشعر بخير أوقف مضاد الذهان دون إخبار أحد.' },
    optionRationales: [
      { en: 'Feeling well often means treatment works, not that illness vanished.', ar: 'الشعور بخير يعني غالباً أن العلاج يعمل، لا أن المرض اختفى.' },
      { en: 'Discharge removes monitoring during a high-risk medication change.', ar: 'الخروج يزيل المراقبة أثناء تغيير دوائي عالي الخطر.' },
      { en: 'Ignoring it lets relapse develop until crisis forces admission.', ar: 'تجاهله يترك الانتكاس يتطور حتى تجبر الأزمة التنويم.' },
      { en: 'Correct — explore reasons like side effects, explain risk, involve prescriber.', ar: 'صحيح — استكشف أسباباً كالآثار الجانبية واشرح الخطر وأشرك الواصف.' },
    ],
  },
  'q-L12-038-11': {
    vignette: { en: 'Parents ask what changes to watch for after their son discharge.', ar: 'والدان يسألان ما التغيرات التي يراقبانها بعد خروج ابنهما.' },
    optionRationales: [
      { en: 'Correct — with consent, shared warning signs and contacts enable early help.', ar: 'صحيح — بالموافقة، علامات إنذار وجهات اتصال مشتركة تتيح مساعدة مبكرة.' },
      { en: 'Refusing discussion leaves family anxious and unable to help early.', ar: 'رفض النقاش يترك الأسرة قلقة وغير قادرة على المساعدة مبكراً.' },
      { en: 'False reassurance prevents vigilance during the highest-risk period.', ar: 'الطمأنينة الزائفة تمنع اليقظة أثناء الفترة الأعلى خطراً.' },
      { en: 'Police are for emergencies; health contacts should come first.', ar: 'الشرطة للطوارئ؛ فجهات الصحة يجب أن تأتي أولاً.' },
    ],
  },
  'q-L12-038-12': {
    vignette: { en: 'A community team receives a patient discharged from the ward yesterday.', ar: 'فريق مجتمع يستقبل مريضاً خرج من الجناح أمس.' },
    optionRationales: [
      { en: 'Medicines alone omit risk, triggers and follow-up arrangements.', ar: 'الأدوية وحدها تحذف الخطر والمثيرات وترتيبات المتابعة.' },
      { en: 'Correct — summary with diagnosis, risk and plan ensures continuity without gaps.', ar: 'صحيح — ملخص بالتشخيص والخطر والخطة يضمن استمرارية دون فجوات.' },
      { en: 'Ward name tells community staff nothing clinically useful.', ar: 'اسم الجناح لا يخبر طاقم المجتمع شيئاً مفيداً سريرياً.' },
      { en: 'Nothing written forces guesswork and repeats assessments unnecessarily.', ar: 'لا شيء مكتوب يجبر التخمين ويكرر التقييمات بلا ضرورة.' },
    ],
  },
  // quiz-NV-L12-039 — Clinical Integration and Case Synthesis in Mental Health Nursing
  'q-L12-039-01': {
    vignette: { en: 'A usually calm patient suddenly becomes agitated and incoherent this afternoon.', ar: 'مريض هادئ عادة يصبح فجأة هائجاً وغير مترابط هذا العصر.' },
    optionRationales: [
      { en: 'Psychiatric history alone risks missing a medical cause like hypoxia.', ar: 'التاريخ النفسي وحده يخاطر بتفويت سبب طبي كنقص الأكسجين.' },
      { en: 'Family opinion helps later; immediate physiology comes first.', ar: 'رأي الأسرة يساعد لاحقاً؛ فالفسيولوجيا الفورية تأتي أولاً.' },
      { en: 'Ward rules do not explain sudden behavioural change.', ar: 'قواعد الجناح لا تفسر تغيراً سلوكياً مفاجئاً.' },
      { en: 'Correct — airway, breathing, circulation, glucose and consciousness exclude life threats first.', ar: 'صحيح — مجرى الهواء والتنفس والدورة والجلوكوز والوعي تستبعد تهديدات الحياة أولاً.' },
    ],
  },
  'q-L12-039-02': {
    vignette: { en: 'Three patients need attention simultaneously on a busy mental health ward.', ar: 'ثلاثة مرضى يحتاجون انتباهاً معاً في جناح صحة نفسية مزدحم.' },
    optionRationales: [
      { en: 'Correct — life threat and reversibility determine who is seen first.', ar: 'صحيح — تهديد الحياة وقابلية العكس يحددان من يُرى أولاً.' },
      { en: 'Staff convenience must never outrank patient safety needs.', ar: 'راحة الطاقم يجب ألا تتفوق أبداً على احتياجات سلامة المرضى.' },
      { en: 'Admission order says nothing about current clinical urgency.', ar: 'ترتيب التنويم لا يقول شيئاً عن الإلحاح السريري الحالي.' },
      { en: 'Age alone does not rank urgency between competing patients.', ar: 'العمر وحده لا يرتب الإلحاح بين مرضى متنافسين.' },
    ],
  },
  'q-L12-039-03': {
    vignette: { en: 'A night nurse reads notes about a patient she has never met.', ar: 'ممرضة ليلية تقرأ ملاحظات عن مريض لم تقابله أبداً.' },
    optionRationales: [
      { en: 'Private shorthand fails the next clinician who must act.', ar: 'الاختزال الخاص يخذل الطبيب التالي الذي يجب أن يتصرف.' },
      { en: 'Correct — clear notes let any colleague continue care safely without guessing.', ar: 'صحيح — ملاحظات واضحة تتيح أي زميل مواصلة الرعاية بأمان دون تخمين.' },
      { en: 'Hiding uncertainty creates false confidence and unsafe decisions.', ar: 'إخفاء عدم اليقين يخلق ثقة زائفة وقرارات غير آمنة.' },
      { en: 'Avoiding facts leaves records useless for care and accountability.', ar: 'تجنب الحقائق يترك السجلات عديمة فائدة للرعاية والمساءلة.' },
    ],
  },
  'q-L12-039-04': {
    vignette: { en: 'An agitated diabetic patient is sweating and trembling on the ward.', ar: 'مريض سكري هائج يتعرق ويرتجف في الجناح.' },
    optionRationales: [
      { en: 'Mild anxiety does not explain sweating, tremor and agitation together.', ar: 'القلق الخفيف لا يفسر التعرق والرعاش والهياج معاً.' },
      { en: 'Insomnia worsens mood but is not an immediate mimic here.', ar: 'الأرق يسوء المزاج لكنه ليس محاكياً فورياً هنا.' },
      { en: 'Correct — low glucose and low oxygen mimic psychiatric agitation and kill quickly.', ar: 'صحيح — انخفاض الجلوكوز والأكسجين يحاكيان الهياج النفسي ويقتلان سريعاً.' },
      { en: 'Sadness does not produce this acute physiological presentation.', ar: 'الحزن لا ينتج هذا العرض الفسيولوجي الحاد.' },
    ],
  },
  'q-L12-039-05': {
    vignette: { en: 'A withdrawing patient expresses suicidal plans while physically deteriorating today.', ar: 'مريض في انسحاب يعبر عن خطط انتحارية بينما يتدهور جسدياً اليوم.' },
    optionRationales: [
      { en: 'Long-term planning waits until immediate dangers are controlled.', ar: 'التخطيط طويل الأمد ينتظر حتى تُضبط الأخطار الفورية.' },
      { en: 'Family requests matter but cannot precede life-threatening risks.', ar: 'طلبات الأسرة تهم لكنها لا تستطيع سبق مخاطر مهددة للحياة.' },
      { en: 'Paperwork never outranks a deteriorating, suicidal patient.', ar: 'الأوراق لا تتفوق أبداً على مريض متدهور انتحاري.' },
      { en: 'Correct — physical danger, then suicide, withdrawal, then longer-term planning.', ar: 'صحيح — خطر جسدي ثم انتحار وانسحاب ثم تخطيط أطول أجلاً.' },
    ],
  },
  'q-L12-039-06': {
    vignette: { en: 'One nurse faces several deteriorating patients needing her at once.', ar: 'ممرضة واحدة تواجه مرضى متدهورين عدة يحتاجونها معاً.' },
    optionRationales: [
      { en: 'Correct — escalating brings help and shared prioritisation instead of silent rationing.', ar: 'صحيح — التصعيد يجلب مساعدة وتحديد أولويات مشتركاً بدل تقنين صامت.' },
      { en: 'Silent choosing hides unsafe staffing from those who can fix it.', ar: 'الاختيار الصامت يخفي توظيفاً غير آمن عمن يستطيع إصلاحه.' },
      { en: 'The quietest patient may be deteriorating most dangerously unnoticed.', ar: 'المريض الأهدأ قد يتدهور بشكل أخطر دون ملاحظة.' },
      { en: 'Leaving abandons every patient and breaches professional duty.', ar: 'المغادرة تتخلى عن كل مريض وتنتهك الواجب المهني.' },
    ],
  },
  'q-L12-039-07': {
    vignette: { en: 'A nurse gathers history, examination and results before naming the problem.', ar: 'ممرضة تجمع التاريخ والفحص والنتائج قبل تسمية المشكلة.' },
    optionRationales: [
      { en: 'Starting with a label anchors thinking and misses alternatives.', ar: 'البدء بوسم يرسخ التفكير ويفوت البدائل.' },
      { en: 'Correct — diagnosis concludes reasoning after evidence is gathered and weighed.', ar: 'صحيح — التشخيص يختم الاستدلال بعد جمع الأدلة وموازنتها.' },
      { en: 'Diagnosis guides treatment, so it is far from irrelevant.', ar: 'التشخيص يوجه العلاج، فهو بعيد عن عدم الأهمية.' },
      { en: 'Presentations overlap; obvious first impressions are often wrong.', ar: 'العروض تتداخل؛ فالانطباعات الأولى الواضحة خاطئة غالباً.' },
    ],
  },
  'q-L12-039-08': {
    vignette: { en: 'Shift handover covers a patient who escalated twice overnight.', ar: 'تسليم المناوبة يغطي مريضاً تصاعد مرتين أثناء الليل.' },
    optionRationales: [
      { en: 'Personal opinions bias the next shift against the patient.', ar: 'الآراء الشخصية تحيّز المناوبة التالية ضد المريض.' },
      { en: 'Gossip wastes handover and breaches professional confidentiality.', ar: 'النميمة تهدر التسليم وتنتهك السرية المهنية.' },
      { en: 'Correct — risk, plan and triggers let next staff prevent repeat escalation.', ar: 'صحيح — الخطر والخطة والمثيرات تتيح الطاقم التالي منع تكرار التصعيد.' },
      { en: 'Diagnosis alone omits tonight risks and what helps.', ar: 'التشخيص وحده يحذف مخاطر الليلة وما يساعد.' },
    ],
  },
  'q-L12-039-09': {
    vignette: { en: 'A nurse documents a difficult interaction after a ward incident.', ar: 'ممرضة توثق تفاعلاً صعباً بعد حادث جناح.' },
    optionRationales: [
      { en: 'Labels like manipulative judge character instead of describing behaviour.', ar: 'وسوم كالمتلاعب تحكم على الشخصية بدل وصف السلوك.' },
      { en: 'Personal opinions have no place in a clinical record.', ar: 'الآراء الشخصية لا مكان لها في سجل سريري.' },
      { en: 'Jokes trivialise care and look unprofessional if records are reviewed.', ar: 'النكات تستخف بالرعاية وتبدو غير مهنية إن رُوجعت السجلات.' },
      { en: 'Correct — timed, contextual observed behaviour is factual and defensible.', ar: 'صحيح — سلوك ملاحظ مؤقت وسياقي واقعي وقابل للدفاع.' },
    ],
  },
  'q-L12-039-10': {
    vignette: { en: 'Two days after admission, a depressed patient shouts, sweats and seems confused.', ar: 'بعد يومين من التنويم، مريض مكتئب يصرخ ويتعرق ويبدو مشوشاً.' },
    optionRationales: [
      { en: 'Correct — vitals, glucose and temperature may reveal delirium or withdrawal.', ar: 'صحيح — العلامات والجلوكوز والحرارة قد تكشف هذياناً أو انسحاباً.' },
      { en: 'More antidepressant treats neither delirium nor withdrawal causes.', ar: 'مزيد مضاد اكتئاب لا يعالج أسباب هذيان أو انسحاب.' },
      { en: 'Immediate restraint without assessment may worsen a medical emergency.', ar: 'التقييد الفوري دون تقييم قد يفاقم طارئة طبية.' },
      { en: 'Assuming depression misses reversible physical causes of confusion.', ar: 'افتراض الاكتئاب يفوت أسباب تشوش جسدية قابلة للعكس.' },
    ],
  },
  'q-L12-039-11': {
    vignette: { en: 'A junior nurse asks why a patient observation level was increased.', ar: 'ممرضة مبتدئة تسأل لماذا زيد مستوى ملاحظة مريض.' },
    optionRationales: [
      { en: 'Dismissing questions suppresses safety concerns and learning.', ar: 'رفض الأسئلة يقمع مخاوف السلامة والتعلم.' },
      { en: 'Correct — explaining reasoning teaches judgement and invites challenge if wrong.', ar: 'صحيح — شرح الاستدلال يعلم الحكم ويدعو التحدي إن كان خاطئاً.' },
      { en: 'Policy alone does not explain this patient specific findings.', ar: 'السياسة وحدها لا تشرح نتائج هذا المريض الخاصة.' },
      { en: 'Ignoring her leaves uncertainty that may affect tonight care.', ar: 'تجاهلها يترك عدم يقين قد يؤثر رعاية الليلة.' },
    ],
  },
  'q-L12-039-12': {
    vignette: { en: 'After a missed deterioration, a nurse reflects on her shift decisions.', ar: 'بعد تدهور فائت، ممرضة تتأمل قرارات مناوبتها.' },
    optionRationales: [
      { en: 'Blame hunting prevents honest learning from the incident.', ar: 'بحث اللوم يمنع التعلم الصادق من الحادث.' },
      { en: 'Speed without accuracy is not good clinical judgement.', ar: 'السرعة دون دقة ليست حكماً سريرياً جيداً.' },
      { en: 'Correct — examining assumptions and misses directly improves future reasoning.', ar: 'صحيح — فحص الافتراضات والفائت يحسن الاستدلال المستقبلي مباشرة.' },
      { en: 'Finished paperwork says nothing about decision quality.', ar: 'الأوراق المنتهية لا تقول شيئاً عن جودة القرار.' },
    ],
  },
  // quiz-NV-L12-040 — Mental Health Review, Exam Preparation and Safety Synthesis
  'q-L12-040-01': {
    vignette: { en: 'A student revises mental health questions before her nursing examination.', ar: 'طالبة تراجع أسئلة الصحة النفسية قبل امتحان التمريض.' },
    optionRationales: [
      { en: 'Correct — stems usually test prioritisation and the safest first action.', ar: 'صحيح — الجذوع تختبر عادة تحديد الأولويات وأسلم إجراء أول.' },
      { en: 'Dose calculations belong mainly to medication administration papers.', ar: 'حسابات الجرعات تنتمي أساساً لأوراق إعطاء الأدوية.' },
      { en: 'Anatomy recall is rarely the focus of mental health items.', ar: 'استرجاع التشريح نادراً ما يكون تركيز بنود الصحة النفسية.' },
      { en: 'Psychiatry history does not test safe clinical decision-making.', ar: 'تاريخ الطب النفسي لا يختبر اتخاذ قرار سريري آمن.' },
    ],
  },
  'q-L12-040-02': {
    vignette: { en: 'An exam scenario describes a patient threatening to harm himself tonight.', ar: 'سيناريو امتحان يصف مريضاً يهدد بإيذاء نفسه الليلة.' },
    optionRationales: [
      { en: 'Reassuring and leaving abandons an expressed lethal risk.', ar: 'الطمأنينة والمغادرة تتخلى عن خطر مميت معبر عنه.' },
      { en: 'Correct — assessing risk and protecting safety outrank every other option.', ar: 'صحيح — تقييم الخطر وحماية السلامة يتفوقان على كل خيار آخر.' },
      { en: 'Arguing with delusions escalates distress without reducing risk.', ar: 'الجدال مع الضلالات يصعد الضيق دون تقليل الخطر.' },
      { en: 'Promising secrecy prevents protective action when risk emerges.', ar: 'وعد السرية يمنع إجراءً وقائياً عندما يظهر الخطر.' },
    ],
  },
  'q-L12-040-03': {
    vignette: { en: 'A dependent drinker admitted yesterday now trembles and feels anxious.', ar: 'شارب معتمد نُوّم أمس يرتجف الآن ويشعر بالقلق.' },
    optionRationales: [
      { en: 'Minutes after stopping is far too early for withdrawal seizures.', ar: 'دقائق بعد التوقف مبكرة جداً لنوبات الانسحاب.' },
      { en: 'By a week, the peak seizure window has usually passed.', ar: 'بحلول أسبوع، نافذة ذروة النوبات مرت عادة.' },
      { en: 'Correct — withdrawal seizures typically emerge within the first two days.', ar: 'صحيح — نوبات الانسحاب تظهر عادة خلال أول يومين.' },
      { en: 'A month later, new seizures need another explanation entirely.', ar: 'بعد شهر، نوبات جديدة تحتاج تفسيراً آخر تماماً.' },
    ],
  },
  'q-L12-040-04': {
    vignette: { en: 'After starting an antipsychotic, a patient becomes febrile, rigid and unstable.', ar: 'بعد بدء مضاد ذهان، مريض يصبح محموماً ومتصلباً وغير مستقر.' },
    optionRationales: [
      { en: 'Serotonin syndrome shows clonus and hyperreflexia rather than lead-pipe rigidity.', ar: 'متلازمة السيروتونين تظهر رمعاً وفرط منعكسات بدل تصلب أنبوبي.' },
      { en: 'Refeeding syndrome is electrolyte shifts after starvation, not rigidity.', ar: 'متلازمة إعادة التغذية تحولات كهارل بعد جوع، لا تصلب.' },
      { en: 'Wernicke encephalopathy causes confusion, ataxia and eye signs, not rigidity.', ar: 'اعتلال فيرنيكه يسبب تشوشاً وترنحاً وعلامات عين، لا تصلباً.' },
      { en: 'Correct — fever, rigidity and autonomic instability after antipsychotics define this emergency.', ar: 'صحيح — حمى وتصلب وعدم استقرار لاإرادي بعد مضادات الذهان تعرف هذه الطارئة.' },
    ],
  },
  'q-L12-040-05': {
    vignette: { en: 'A patient on serotonergic medicines becomes agitated with jerking ankles.', ar: 'مريض على أدوية سيروتونينية يصبح هائجاً مع اهتزاز كاحلين.' },
    optionRationales: [
      { en: 'Correct — clonus and brisk reflexes distinguish serotonin syndrome from neuroleptic rigidity.', ar: 'صحيح — الرمع والمنعكسات النشطة تميز متلازمة السيروتونين عن تصلب مضادات الذهان.' },
      { en: 'Rigidity without clonus points toward neuroleptic malignant syndrome instead.', ar: 'تصلب دون رمع يشير لمتلازمة مضادات الذهان الخبيثة بدلاً من ذلك.' },
      { en: 'Weight gain is a longer-term metabolic effect, not this syndrome.', ar: 'زيادة الوزن أثر استقلابي أطول أجلاً، لا هذه المتلازمة.' },
      { en: 'Hair loss is unrelated to acute serotonin excess.', ar: 'تساقط الشعر لا علاقة له بفرط سيروتونين حاد.' },
    ],
  },
  'q-L12-040-06': {
    vignette: { en: 'A patient can consent to bloods but not to complex surgery today.', ar: 'مريض يستطيع الموافقة على تحاليل لكن لا جراحة معقدة اليوم.' },
    optionRationales: [
      { en: 'Complexity differs between decisions, so capacity differs too.', ar: 'التعقيد يختلف بين القرارات، فالقدرة تختلف أيضاً.' },
      { en: 'Correct — capacity is judged separately for each specific decision.', ar: 'صحيح — القدرة تُحكم منفصلة لكل قرار محدد.' },
      { en: 'Diagnosis alone never removes capacity to decide.', ar: 'التشخيص وحده لا يزيل أبداً قدرة القرار.' },
      { en: 'Capacity fluctuates with illness, treatment and time of day.', ar: 'القدرة تتقلب مع المرض والعلاج ووقت اليوم.' },
    ],
  },
  'q-L12-040-07': {
    vignette: { en: 'A patient with resistant schizophrenia attends regular blood monitoring appointments.', ar: 'مريض فصام مقاوم يحضر مواعيد مراقبة دم منتظمة.' },
    optionRationales: [
      { en: 'Paracetamol needs no routine blood count monitoring programme.', ar: 'الباراسيتامول لا يحتاج برنامج مراقبة تعداد دم روتيني.' },
      { en: 'Amoxicillin courses do not require scheduled blood counts.', ar: 'دورات الأموكسيسيلين لا تتطلب تعدادات دم مجدولة.' },
      { en: 'Correct — clozapine can suppress white cells, so counts are mandatory.', ar: 'صحيح — الكلوزابين قد يثبط خلايا بيضاء، فالتعدادات إلزامية.' },
      { en: 'Salbutamol inhalers need technique review, not blood counts.', ar: 'بخاخات السالبوتامول تحتاج مراجعة تقنية، لا تعدادات دم.' },
    ],
  },
  'q-L12-040-08': {
    vignette: { en: 'A severely malnourished patient restarts eating after prolonged starvation.', ar: 'مريض سوء تغذية شديد يستأنف الأكل بعد جوع مطول.' },
    optionRationales: [
      { en: 'Height does not change with refeeding electrolyte shifts.', ar: 'الطول لا يتغير مع تحولات كهارل إعادة التغذية.' },
      { en: 'Hair colour gives no warning of dangerous electrolyte falls.', ar: 'لون الشعر لا يعطي تحذيراً من انخفاضات كهارل خطيرة.' },
      { en: 'Blood group is fixed and irrelevant to refeeding monitoring.', ar: 'فصيلة الدم ثابتة وغير ذات صلة بمراقبة إعادة التغذية.' },
      { en: 'Correct — falling phosphate, potassium and magnesium signal refeeding syndrome.', ar: 'صحيح — انخفاض الفوسفات والبوتاسيوم والمغنيسيوم يشير لمتلازمة إعادة التغذية.' },
    ],
  },
  'q-L12-040-09': {
    vignette: { en: 'A patient prepares to leave the ward after a crisis admission.', ar: 'مريض يستعد لمغادرة الجناح بعد تنويم أزمة.' },
    optionRationales: [
      { en: 'Correct — confirmed follow-up, medicines and crisis contact prevent care gaps.', ar: 'صحيح — متابعة مؤكدة وأدوية وجهة أزمة تمنع فجوات رعاية.' },
      { en: 'A leaflet alone cannot replace appointments or human contact.', ar: 'نشرة وحدها لا تستطيع استبدال مواعيد أو تواصل بشري.' },
      { en: 'Transport home does not arrange ongoing treatment or support.', ar: 'النقل للمنزل لا يرتب علاجاً أو دعماً مستمراً.' },
      { en: 'A new label without follow-up leaves risk unmanaged.', ar: 'وسم جديد دون متابعة يترك خطراً غير مدار.' },
    ],
  },
  'q-L12-040-10': {
    vignette: { en: 'A manic patient demands discharge to spend all his savings today.', ar: 'مريض هوس يطالب بالخروج لإنفاق كل مدخراته اليوم.' },
    optionRationales: [
      { en: 'Immediate discharge risks financial ruin and other manic harms.', ar: 'الخروج الفوري يخاطر بخراب مالي وأضرار هوس أخرى.' },
      { en: 'Correct — assess capacity and risk, follow law, involve team and family.', ar: 'صحيح — قيّم القدرة والخطر واتبع القانون وأشرك الفريق والأسرة.' },
      { en: 'Arguing about money escalates mania without assessing capacity.', ar: 'الجدال عن المال يصعد الهوس دون تقييم قدرة.' },
      { en: 'Hiding clothes is deceptive restriction without legal assessment.', ar: 'إخفاء الملابس تقييد خادع دون تقييم قانوني.' },
    ],
  },
  'q-L12-040-11': {
    vignette: { en: 'An exam stem asks what the nurse should do first for agitation.', ar: 'جذع امتحان يسأل ما يجب أن تفعله الممرضة أولاً للهياج.' },
    optionRationales: [
      { en: 'Long-term plans follow once immediate safety is secured.', ar: 'خطط طويلة الأمد تتبع بعد تأمين سلامة فورية.' },
      { en: 'Ignoring risk is exactly what first-action questions punish.', ar: 'تجاهل الخطر تحديداً ما تعاقبه أسئلة الإجراء الأول.' },
      { en: 'Correct — first means the most immediate action that keeps people safe.', ar: 'صحيح — أولاً يعني الإجراء الأكثر فورية الذي يبقي الناس آمنين.' },
      { en: 'Options differ in urgency; any choice is not acceptable.', ar: 'الخيارات تختلف في الإلحاح؛ فأي اختيار غير مقبول.' },
    ],
  },
  'q-L12-040-12': {
    vignette: { en: 'A nurse feels shaken after a violent incident on the ward.', ar: 'ممرضة تشعر بالاهتزاز بعد حادث عنيف في الجناح.' },
    optionRationales: [
      { en: 'Working without breaks exhausts judgement and increases errors.', ar: 'العمل دون استراحات ينهك الحكم ويزيد الأخطاء.' },
      { en: 'Avoiding questions stops learning and hides safety concerns.', ar: 'تجنب الأسئلة يوقف التعلم ويخفي مخاوف سلامة.' },
      { en: 'Hiding mistakes prevents system fixes and corrodes trust.', ar: 'إخفاء الأخطاء يمنع إصلاحات نظام ويقوض ثقة.' },
      { en: 'Correct — debriefing and supervision process strain and sharpen future judgement.', ar: 'صحيح — المناقشة والإشراف يعالجان الإجهاد ويشحذان حكماً مستقبلياً.' },
    ],
  },
  // quiz-NV-L13-001 — Social Determinants of Health
  'q-L13-001-01': {
    vignette: { en: 'Two neighbours with asthma fare differently in damp and dry housing.', ar: 'جاران مصابان بالربو يختلف مصيرهما في سكن رطب وجاف.' },
    optionRationales: [
      { en: 'Genetics influence health but are not social determinants.', ar: 'الوراثة تؤثر الصحة لكنها ليست محددات اجتماعية.' },
      { en: 'Correct — life conditions and systems shaping them define social determinants.', ar: 'صحيح — ظروف الحياة والأنظمة المشكلة لها تعرف المحددات الاجتماعية.' },
      { en: 'Hospital buildings matter less than conditions people live in daily.', ar: 'مباني المستشفيات تهم أقل من ظروف يعيش فيها الناس يومياً.' },
      { en: 'Physician numbers describe services, not broader social conditions.', ar: 'أعداد الأطباء تصف خدمات، لا ظروفاً اجتماعية أوسع.' },
    ],
  },
  'q-L13-001-02': {
    vignette: { en: 'A man in debt skips medicines to pay rent and food.', ar: 'رجل مديون يتخطى أدوية لدفع إيجار وطعام.' },
    optionRationales: [
      { en: 'Correct — debt forces material trade-offs between medicines, food and housing.', ar: 'صحيح — الدين يجبر مقايضات مادية بين أدوية وطعام وسكن.' },
      { en: 'Behaviour is shaped by stress and availability, not free choice alone.', ar: 'السلوك يتشكل بالضغط والتوفر، لا اختيار حر وحده.' },
      { en: 'Genes do not explain why debt itself damages health.', ar: 'الجينات لا تفسر لماذا الدين نفسه يضر الصحة.' },
      { en: 'Distance to hospitals is not how his debt harms him.', ar: 'بعد المستشفيات ليس كيف يضره دينه.' },
    ],
  },
  'q-L13-001-03': {
    vignette: { en: 'A poor district has far shorter life expectancy than a wealthy one.', ar: 'حي فقير عمره المتوقع أقصر بكثير من حي غني.' },
    optionRationales: [
      { en: 'Variation is neutral; this gap is unfair and avoidable.', ar: 'التباين محايد؛ فهذه الفجوة غير عادلة ويمكن تجنبها.' },
      { en: 'Correct — unjust, avoidable health differences are inequities, not mere inequalities.', ar: 'صحيح — فروق صحية غير عادلة ويمكن تجنبها لاعدالات، لا مجرد لامساواة.' },
      { en: 'Incidence counts new cases, not fairness of differences.', ar: 'معدل الحدوث يعد حالات جديدة، لا عدالة فروق.' },
      { en: 'Prevalence counts existing cases, not whether gaps are unjust.', ar: 'معدل الانتشار يعد حالات موجودة، لا إن كانت فجوات غير عادلة.' },
    ],
  },
  'q-L13-001-04': {
    vignette: { en: 'Civil servants health improved with every step up the employment ladder.', ar: 'صحة موظفي الحكومة تحسنت مع كل درجة أعلى في سلم العمل.' },
    optionRationales: [
      { en: 'Grades differed clearly; health was not equal across them.', ar: 'الدرجات اختلفت بوضوح؛ فالصحة لم تكن متساوية عبرها.' },
      { en: 'Each grade fared worse than the one above, not only the bottom.', ar: 'كل درجة كانت أسوأ من التي فوقها، لا القاعدة فقط.' },
      { en: 'Correct — stepwise improvement demonstrated the social gradient in health.', ar: 'صحيح — تحسن متدرج أظهر التدرج الاجتماعي في الصحة.' },
      { en: 'Status and income were strongly related to mortality differences.', ar: 'المكانة والدخل ارتبطا بقوة بفروق الوفيات.' },
    ],
  },
  'q-L13-001-05': {
    vignette: { en: 'A newly diagnosed diabetic man repeatedly misses clinic appointments.', ar: 'رجل سكري حديث التشخيص يفوت مواعيد عيادة مراراً.' },
    optionRationales: [
      { en: 'Understanding matters, but practical barriers usually explain repeated absence first.', ar: 'الفهم يهم، لكن عوائق عملية تفسر عادة الغياب المتكرر أولاً.' },
      { en: 'Correct — transport, shifts, medicine cost and caring duties commonly block attendance.', ar: 'صحيح — مواصلات ومناوبات وتكلفة دواء وأعباء رعاية تمنع الحضور عادة.' },
      { en: 'Labelling non-compliance blames him before barriers are explored.', ar: 'وسم عدم الالتزام يلومه قبل استكشاف العوائق.' },
      { en: 'Family history does not explain why appointments are missed.', ar: 'تاريخ الأسرة لا يفسر لماذا تُفوت المواعيد.' },
    ],
  },
  'q-L13-001-06': {
    vignette: { en: 'A clinic reviews why working patients cannot attend daytime appointments.', ar: 'عيادة تراجع لماذا مرضى عاملون لا يستطيعون حضور مواعيد نهارية.' },
    optionRationales: [
      { en: 'One family voucher is downstream help, not population-level change.', ar: 'قسيمة أسرة واحدة مساعدة قريبة، لا تغيير مستوى سكان.' },
      { en: 'One referral helps an individual, not the whole population.', ar: 'إحالة واحدة تساعد فرداً، لا كل السكان.' },
      { en: 'Correct — changing clinic hours removes a barrier for everyone working.', ar: 'صحيح — تغيير ساعات العيادة يزيل عائقاً لكل عامل.' },
      { en: 'Teaching one patient is individual education, not upstream action.', ar: 'تعليم مريض واحد تثقيف فردي، لا إجراء بعيد المدى.' },
    ],
  },
  'q-L13-001-07': {
    vignette: { en: 'A nurse lists factors shaping a neighbourhood health profile.', ar: 'ممرضة تسرد عوامل تشكل ملف صحة حي.' },
    optionRationales: [
      { en: 'Housing quality strongly shapes respiratory and mental health.', ar: 'جودة السكن تشكل بقوة صحة تنفسية ونفسية.' },
      { en: 'Education influences income, literacy and health choices.', ar: 'التعليم يؤثر الدخل ومحو الأمية وخيارات الصحة.' },
      { en: 'Correct — blood group is biological inheritance, not a social condition.', ar: 'صحيح — فصيلة الدم وراثة بيولوجية، لا ظرف اجتماعي.' },
      { en: 'Food security determines nutrition and chronic disease risk.', ar: 'الأمن الغذائي يحدد تغذية وخطر مرض مزمن.' },
    ],
  },
  'q-L13-001-08': {
    vignette: { en: 'A community nurse surveys overcrowded homes in a deprived district.', ar: 'ممرضة مجتمع تمسح منازل مكتظة في حي محروم.' },
    optionRationales: [
      { en: 'Correct — crowding, mould and cold directly drive respiratory and infectious illness.', ar: 'صحيح — اكتظاظ وعفن وبرد تقود مباشرة مرضاً تنفسياً ومعدياً.' },
      { en: 'A new supermarket may improve food access, not housing risk.', ar: 'سوبرماركت جديد قد يحسن وصول غذاء، لا خطر سكن.' },
      { en: 'Phone ownership says little about housing-related health hazards.', ar: 'ملكية هاتف تقول قليلاً عن مخاطر صحية سكنية.' },
      { en: 'Schools are assets; they do not signal housing danger.', ar: 'المدارس أصول؛ فهي لا تشير لخطر سكن.' },
    ],
  },
  'q-L13-001-09': {
    vignette: { en: 'A nurse reviews notes calling a shift worker non-compliant repeatedly.', ar: 'ممرضة تراجع ملاحظات تصف عامل مناوبات بعدم الالتزام مراراً.' },
    optionRationales: [
      { en: 'Difficult and refuses care labels him without explaining barriers.', ar: 'صعب ويرفض رعاية يوسمه دون شرح عوائق.' },
      { en: 'Correct — factual barrier documentation plus referral shows cause and action taken.', ar: 'صحيح — توثيق عائق واقعي مع إحالة يظهر سبباً وإجراء متخذاً.' },
      { en: 'Claiming he does not care assumes motive without evidence.', ar: 'ادعاء أنه لا يهتم يفترض دافعاً دون دليل.' },
      { en: 'Family pressure ignores transport problem causing the absences.', ar: 'ضغط أسرة يتجاهل مشكلة مواصلات مسببة الغياب.' },
    ],
  },
  'q-L13-001-10': {
    vignette: { en: 'Child asthma admissions cluster in damp, pest-infested housing blocks.', ar: 'تنويمات ربو أطفال تتجمع في مبانٍ سكنية رطبة موبوءة بالآفات.' },
    optionRationales: [
      { en: 'More inhalers treat symptoms while triggers remain at home.', ar: 'بخاخات أكثر تعالج أعراضاً بينما مثيرات تبقى بالمنزل.' },
      { en: 'Correct — fixing damp and pests removes the determinant driving admissions.', ar: 'صحيح — إصلاح رطوبة وآفات يزيل محدداً يقود تنويمات.' },
      { en: 'Another clinic expands treatment, not prevention of triggers.', ar: 'عيادة أخرى توسع علاجاً، لا وقاية مثيرات.' },
      { en: 'Action plans help attacks but do not fix housing.', ar: 'خطط عمل تساعد نوبات لكنها لا تصلح سكناً.' },
    ],
  },
  'q-L13-001-11': {
    vignette: { en: 'Health worsens gradually at every income level below the top.', ar: 'الصحة تسوء تدريجياً عند كل مستوى دخل دون القمة.' },
    optionRationales: [
      { en: 'Gradient affects everyone, so poorest-only services miss most burden.', ar: 'التدرج يؤثر الجميع، فخدمات الأفقر فقط تفوت معظم عبء.' },
      { en: 'Correct — stepwise risk justifies proportionate prevention across whole population.', ar: 'صحيح — خطر متدرج يبرر وقاية متناسبة عبر كل سكان.' },
      { en: 'Middle groups carry measurable extra chronic disease risk too.', ar: 'مجموعات وسطى تحمل خطر مرض مزمن إضافي قابل قياس أيضاً.' },
      { en: 'Genetics cannot explain stepwise social patterning of health.', ar: 'الوراثة لا تستطيع تفسير نمط اجتماعي متدرج للصحة.' },
    ],
  },
  'q-L13-001-12': {
    vignette: { en: 'A man chooses between groceries and heart medicines this month.', ar: 'رجل يختار بين بقالة وأدوية قلب هذا الشهر.' },
    optionRationales: [
      { en: 'Eating less harms nutrition and ignores available assistance.', ar: 'أكل أقل يضر تغذية ويتجاهل مساعدة متاحة.' },
      { en: 'Correct — cheaper equivalents, assistance and food resources address both needs.', ar: 'صحيح — بدائل أرخص ومساعدة وموارد غذاء تعالج حاجتين معاً.' },
      { en: 'Stopping heart medicine unilaterally risks serious cardiac events.', ar: 'إيقاف دواء قلب منفرداً يخاطر بأحداث قلبية خطيرة.' },
      { en: 'Silent discharge abandons a solvable material barrier.', ar: 'خروج صامت يتخلى عن عائق مادي قابل حل.' },
    ],
  },
  // quiz-NV-L13-002 — Epidemiology Basics
  'q-L13-002-01': {
    vignette: { en: 'A town counts new influenza cases among its adult population this month.', ar: 'بلدة تعد حالات إنفلونزا جديدة بين سكانها البالغين هذا الشهر.' },
    optionRationales: [
      { en: 'That understates the share by a factor of ten.', ar: 'ذلك يقلل النسبة بعامل عشرة.' },
      { en: 'Correct — new cases divided by population at risk gives this proportion.', ar: 'صحيح — حالات جديدة مقسومة على سكان معرضين تعطي هذه النسبة.' },
      { en: 'That overstates the share by a factor of ten.', ar: 'ذلك يبالغ النسبة بعامل عشرة.' },
      { en: 'A proportion of people cannot exceed the whole population.', ar: 'نسبة أشخاص لا تستطيع تجاوز كل سكان.' },
    ],
  },
  'q-L13-002-02': {
    vignette: { en: 'Better treatment helps people live longer with a chronic disease.', ar: 'علاج أفضل يساعد ناساً يعيشون أطول بمرض مزمن.' },
    optionRationales: [
      { en: 'Falling incidence with quick deaths empties the prevalence pool.', ar: 'انخفاض حدوث مع وفيات سريعة يفرغ مجمع انتشار.' },
      { en: 'Correct — more new cases or longer survival both enlarge existing cases.', ar: 'صحيح — حالات جديدة أكثر أو بقاء أطول كلاهما يكبر حالات موجودة.' },
      { en: 'Younger populations usually carry less chronic disease prevalence.', ar: 'سكان أصغر يحملون عادة انتشار مرض مزمن أقل.' },
      { en: 'Later detection hides cases rather than increasing true prevalence.', ar: 'اكتشاف متأخر يخفي حالات بدل زيادة انتشار حقيقي.' },
    ],
  },
  'q-L13-002-03': {
    vignette: { en: 'A manager funds appointments for everyone currently living with diabetes locally.', ar: 'مديرة تمول مواعيد لكل من يعيش حالياً بالسكري محلياً.' },
    optionRationales: [
      { en: 'Incidence counts new diagnoses, missing established patients needing care.', ar: 'حدوث يعد تشخيصات جديدة، فيفوت مرضى قائمين يحتاجون رعاية.' },
      { en: 'Correct — prevalence measures existing caseload needing appointments now.', ar: 'صحيح — انتشار يقيس عبء حالات موجودة تحتاج مواعيد الآن.' },
      { en: 'Case fatality measures deaths, not service volume needed.', ar: 'معدل إماتة حالة يقيس وفيات، لا حجم خدمة مطلوب.' },
      { en: 'Attack rate suits outbreaks, not chronic clinic planning.', ar: 'معدل هجوم يناسب تفشيات، لا تخطيط عيادة مزمنة.' },
    ],
  },
  'q-L13-002-04': {
    vignette: { en: 'Officials ask how deadly a newly diagnosed infection is.', ar: 'مسؤولون يسألون كم عدوى مشخصة حديثاً مميتة.' },
    optionRationales: [
      { en: 'Correct — deaths divided by diagnosed cases measures case fatality.', ar: 'صحيح — وفيات مقسومة على حالات مشخصة تقيس إماتة حالة.' },
      { en: 'New cases per year describes incidence, not deadliness.', ar: 'حالات جديدة سنوياً تصف حدوثاً، لا إماتة.' },
      { en: 'Cases per bed measures capacity, not proportion dying.', ar: 'حالات لكل سرير تقيس سعة، لا نسبة وفاة.' },
      { en: 'Vaccination coverage is unrelated to fatality among cases.', ar: 'تغطية تطعيم لا علاقة لها بإماتة بين حالات.' },
    ],
  },
  'q-L13-002-05': {
    vignette: { en: 'Depression disables many people for years while rarely killing directly.', ar: 'اكتئاب يعيق ناساً كثيرين لسنوات بينما نادراً يقتل مباشرة.' },
    optionRationales: [
      { en: 'Low mortality makes case fatality miss most burden.', ar: 'وفيات منخفضة تجعل إماتة حالة تفوت معظم عبء.' },
      { en: 'Correct — years lived with disability capture non-fatal burden within DALYs.', ar: 'صحيح — سنوات عيش بإعاقة تلتقط عبئاً غير مميت ضمن سنوات عمر معدلة بإعاقة.' },
      { en: 'Attack rate measures outbreak spread, not chronic disability.', ar: 'معدل هجوم يقيس انتشار تفشٍ، لا إعاقة مزمنة.' },
      { en: 'Point prevalence counts cases but not severity or duration.', ar: 'انتشار نقطي يعد حالات لكن لا شدة أو مدة.' },
    ],
  },
  'q-L13-002-06': {
    vignette: { en: 'Wedding guests who ate one dish fall ill afterwards.', ar: 'ضيوف زفاف أكلوا طبقاً واحداً يمرضون بعده.' },
    optionRationales: [
      { en: 'Deaths over population measures mortality, not attack rate.', ar: 'وفيات على سكان تقيس وفيات، لا معدل هجوم.' },
      { en: 'Correct — ill people divided by exposed people gives attack rate.', ar: 'صحيح — مرضى مقسومون على معرضين يعطي معدل هجوم.' },
      { en: 'Hospital beds are irrelevant denominator for exposure risk.', ar: 'أسرة مستشفى مقام غير ذي صلة لخطر تعرض.' },
      { en: 'Historical cases do not define risk among exposed guests.', ar: 'حالات تاريخية لا تعرف خطراً بين ضيوف معرضين.' },
    ],
  },
  'q-L13-002-07': {
    vignette: { en: 'Diabetes prevalence climbs while new diagnoses stay steady locally.', ar: 'انتشار سكري يرتفع بينما تشخيصات جديدة تبقى ثابتة محلياً.' },
    optionRationales: [
      { en: 'Earlier deaths would shrink, not grow, prevalence pool.', ar: 'وفيات مبكرة ستقلص، لا تكبر، مجمع انتشار.' },
      { en: 'Correct — longer survival and better detection accumulate existing cases.', ar: 'صحيح — بقاء أطول واكتشاف أفضل يراكمان حالات موجودة.' },
      { en: 'Shrinking population alone does not explain rising prevalence pattern.', ar: 'تقلص سكان وحده لا يفسر نمط انتشار مرتفع.' },
      { en: 'Dismissing detected cases ignores real care needs created.', ar: 'رفض حالات مكتشفة يتجاهل احتياجات رعاية حقيقية منشأة.' },
    ],
  },
  'q-L13-002-08': {
    vignette: { en: 'An elderly district shows more deaths than a young university district.', ar: 'حي مسن يظهر وفيات أكثر من حي جامعي شاب.' },
    optionRationales: [
      { en: 'Raw counts punish older populations without adjusting age structure.', ar: 'أعداد خام تعاقب سكاناً مسنين دون تعديل بنية عمر.' },
      { en: 'Correct — age standardisation removes age-structure differences before comparing rates.', ar: 'صحيح — توحيد عمر يزيل فروق بنية عمر قبل مقارنة معدلات.' },
      { en: 'Attack rates compare exposed groups in outbreaks, not districts.', ar: 'معدلات هجوم تقارن مجموعات معرضة بتفشيات، لا أحياء.' },
      { en: 'Case definitions classify illness, not adjust mortality comparisons.', ar: 'تعريفات حالة تصنف مرضاً، لا تعدل مقارنات وفيات.' },
    ],
  },
  'q-L13-002-09': {
    vignette: { en: 'A report gives disease prevalence specifically among oldest residents.', ar: 'تقرير يعطي انتشار مرض تحديداً بين أقدم مقيمين.' },
    optionRationales: [
      { en: 'Age-specific prevalence cannot be applied to whole district.', ar: 'انتشار خاص بعمر لا يستطيع تطبيق على كل حي.' },
      { en: 'Correct — within that age group, that share currently has disease.', ar: 'صحيح — داخل تلك فئة عمر، تلك نسبة لديها مرض حالياً.' },
      { en: 'Lifetime risk differs from prevalence measured right now.', ar: 'خطر مدى حياة يختلف عن انتشار مقاس الآن.' },
      { en: 'Prevalence is not proportion dying from disease.', ar: 'انتشار ليس نسبة وفاة من مرض.' },
    ],
  },
  'q-L13-002-10': {
    vignette: { en: 'Students match incidence and prevalence to planning questions.', ar: 'طلاب يطابقون حدوثاً وانتشاراً لأسئلة تخطيط.' },
    optionRationales: [
      { en: 'That reverses both measures and their planning uses.', ar: 'ذلك يعكس مقياسين واستخدامات تخطيطهما.' },
      { en: 'Correct — incidence counts arising cases; prevalence counts existing cases now.', ar: 'صحيح — حدوث يعد حالات ناشئة؛ انتشار يعد حالات موجودة الآن.' },
      { en: 'Severity and deaths belong to fatality measures instead.', ar: 'شدة ووفيات تنتميان لمقاييس إماتة بدلاً من ذلك.' },
      { en: 'Deaths and vaccination match neither measure described.', ar: 'وفيات وتطعيم لا يطابقان أي مقياس موصوف.' },
    ],
  },
  'q-L13-002-11': {
    vignette: { en: 'Screening uncovers many previously hidden chronic disease cases locally.', ar: 'فحص يكشف حالات مرض مزمن مخفية سابقاً كثيرة محلياً.' },
    optionRationales: [
      { en: 'Finding hidden cases does not immediately stop new disease arising.', ar: 'إيجاد حالات مخفية لا يوقف فوراً مرضاً جديداً ناشئاً.' },
      { en: 'Correct — counted prevalence rises as hidden cases enter records.', ar: 'صحيح — انتشار محسوب يرتفع مع دخول حالات مخفية سجلات.' },
      { en: 'Earlier detection usually lowers, not raises, case fatality eventually.', ar: 'اكتشاف مبكر يخفض عادة، لا يرفع، إماتة حالة أخيراً.' },
      { en: 'Attack rate is an outbreak measure, unaffected here.', ar: 'معدل هجوم مقياس تفشٍ، غير متأثر هنا.' },
    ],
  },
  'q-L13-002-12': {
    vignette: { en: 'A prevention programme reports results after several years work.', ar: 'برنامج وقاية يبلغ نتائج بعد سنوات عمل عدة.' },
    optionRationales: [
      { en: 'Total cases may rise from ageing despite prevention working.', ar: 'حالات كلية قد ترتفع من شيخوخة رغم عمل وقاية.' },
      { en: 'Correct — falling new cases in target group shows prevention effect.', ar: 'صحيح — انخفاض حالات جديدة بمجموعة مستهدفة يظهر أثر وقاية.' },
      { en: 'Leaflets measure activity, not health outcome change.', ar: 'نشرات تقيس نشاطاً، لا تغير نتيجة صحية.' },
      { en: 'Staff trained is process output, not disease prevented.', ar: 'طاقم مدرب مخرج عملية، لا مرض ممنوع.' },
    ],
  },
  // quiz-NV-L13-003 — Outbreak Investigation
  'q-L13-003-01': {
    vignette: { en: 'Measles cases exceed the usual number for this district and season.', ar: 'حالات حصبة تتجاوز عدداً معتاداً لهذا حي وموسم.' },
    optionRationales: [
      { en: 'One case may be sporadic unless disease is normally absent.', ar: 'حالة واحدة قد تكون متفرقة ما لم مرض غائب عادة.' },
      { en: 'Correct — excess over expected in place and time defines outbreak.', ar: 'صحيح — تجاوز متوقع بمكان ووقت يعرف تفشياً.' },
      { en: 'Outbreaks need not kill many to count as outbreaks.', ar: 'تفشيات لا تحتاج قتل كثيرين لتعد تفشيات.' },
      { en: 'Familiar diseases cause outbreaks when cases exceed expectations.', ar: 'أمراض مألوفة تسبب تفشيات عندما حالات تتجاوز توقعات.' },
    ],
  },
  'q-L13-003-02': {
    vignette: { en: 'Several diarrhoea cases are reported from one care home.', ar: 'حالات إسهال عدة مبلغة من دار رعاية واحدة.' },
    optionRationales: [
      { en: 'Mass antibiotics before diagnosis may harm and obscure cause.', ar: 'مضادات جماعية قبل تشخيص قد تؤذي وتحجب سبباً.' },
      { en: 'Correct — confirm diagnosis and excess cases before launching full investigation.', ar: 'صحيح — أكد تشخيصاً وحالات زائدة قبل إطلاق تحقيق كامل.' },
      { en: 'Press releases before verification spread possibly false alarm.', ar: 'بيانات صحفية قبل تحقق تنشر إنذاراً ربما زائفاً.' },
      { en: 'Closing schools is disproportionate without confirmed outbreak evidence.', ar: 'إغلاق مدارس غير متناسب دون دليل تفشٍ مؤكد.' },
    ],
  },
  'q-L13-003-03': {
    vignette: { en: 'Investigators define who counts as a case in a foodborne cluster.', ar: 'محققون يعرفون من يعد حالة بتجمع منقول غذاء.' },
    optionRationales: [
      { en: 'Confirmed-only definitions miss probable cases and distort patterns.', ar: 'تعريفات مؤكدة فقط تفوت حالات محتملة وتشوه أنماطاً.' },
      { en: 'Correct — clinical criteria with time, place, person and certainty levels classify consistently.', ar: 'صحيح — معايير سريرية مع وقت ومكان وشخص ومستويات يقين تصنف باتساق.' },
      { en: 'Every hospital patient includes unrelated illnesses, diluting investigation.', ar: 'كل مريض مستشفى يشمل أمراضاً غير ذات صلة، فيخفف تحقيقاً.' },
      { en: 'Contact names aid tracing but do not define cases.', ar: 'أسماء مخالطين تساعد تتبعاً لكنها لا تعرف حالات.' },
    ],
  },
  'q-L13-003-04': {
    vignette: { en: 'Cases spike sharply after one shared celebration meal together.', ar: 'حالات ترتفع بحدة بعد وجبة احتفال مشتركة واحدة معاً.' },
    optionRationales: [
      { en: 'Person-to-person spread produces successive waves, not one sharp peak.', ar: 'انتشار شخص لشخص ينتج موجات متتابعة، لا ذروة حادة واحدة.' },
      { en: 'Correct — single peak within incubation period points to point source.', ar: 'صحيح — ذروة واحدة خلال فترة حضانة تشير لمصدر نقطي.' },
      { en: 'Continuous source gives plateau over several incubation periods.', ar: 'مصدر مستمر يعطي هضبة عبر فترات حضانة عدة.' },
      { en: 'Vector spread usually follows vector activity patterns over time.', ar: 'انتشار ناقل يتبع عادة أنماط نشاط ناقل عبر وقت.' },
    ],
  },
  'q-L13-003-05': {
    vignette: { en: 'Cases continue steadily while a contaminated water supply remains in use.', ar: 'حالات تواصل بثبات بينما إمداد ماء ملوث يبقى مستخدماً.' },
    optionRationales: [
      { en: 'Point source ends after one exposure, producing single peak.', ar: 'مصدر نقطي ينتهي بعد تعرض واحد، منتجاً ذروة واحدة.' },
      { en: 'Correct — ongoing exposure sustains cases across incubation periods.', ar: 'صحيح — تعرض مستمر يديم حالات عبر فترات حضانة.' },
      { en: 'Propagated spread shows successive rising generations of cases.', ar: 'انتشار متوالد يظهر أجيال حالات مرتفعة متتابعة.' },
      { en: 'Steady genuine cases over time are not laboratory error.', ar: 'حالات حقيقية ثابتة عبر وقت ليست خطأ مختبر.' },
    ],
  },
  'q-L13-003-06': {
    vignette: { en: 'Investigators still await laboratory results from a vomiting outbreak.', ar: 'محققون ما زالوا ينتظرون نتائج مختبر من تفشي قيء.' },
    optionRationales: [
      { en: 'Waiting lets transmission continue while simple measures could help.', ar: 'انتظار يترك انتقالاً يواصل بينما تدابير بسيطة تستطيع مساعدة.' },
      { en: 'Correct — feasible hygiene and isolation guidance start before final proof.', ar: 'صحيح — إرشاد نظافة وعزل مجدٍ يبدأ قبل إثبات نهائي.' },
      { en: 'Announcing unconfirmed source misleads public and businesses unfairly.', ar: 'إعلان مصدر غير مؤكد يضلل جمهوراً وأعمالاً ظلماً.' },
      { en: 'Stopping specimens destroys evidence needed to identify cause.', ar: 'إيقاف عينات يدمر أدلة مطلوبة لتحديد سبب.' },
    ],
  },
  'q-L13-003-07': {
    vignette: { en: 'Wedding guests eating one dish fall ill far more often.', ar: 'ضيوف زفاف آكلو طبق واحد يمرضون أكثر بكثير.' },
    optionRationales: [
      { en: 'Correct — highest attack rate among eaters implicates that dish.', ar: 'صحيح — أعلى معدل هجوم بين آكلين يورط ذلك طبق.' },
      { en: 'Lower attack rate makes dessert a weaker suspect.', ar: 'معدل هجوم أقل يجعل حلوى مشتبهاً أضعف.' },
      { en: 'Bottled water eaters illness rate does not stand out.', ar: 'معدل مرض شاربي ماء معبأ لا يبرز.' },
      { en: 'Bread shows no excess illness among its eaters.', ar: 'خبز لا يظهر مرضاً زائداً بين آكليه.' },
    ],
  },
  'q-L13-003-08': {
    vignette: { en: 'Nurses record exact symptom start dates for every outbreak case.', ar: 'ممرضات يسجلن تواريخ بدء أعراض دقيقة لكل حالة تفشٍ.' },
    optionRationales: [
      { en: 'Billing does not need onset precision investigators require.', ar: 'فوترة لا تحتاج دقة بدء يتطلبها محققون.' },
      { en: 'Correct — onset dates build epidemic curve and estimate incubation period.', ar: 'صحيح — تواريخ بدء تبني منحنى وبائياً وتقدر فترة حضانة.' },
      { en: 'Dates show timing, not identity of index case.', ar: 'تواريخ تظهر توقيتاً، لا هوية حالة أولى.' },
      { en: 'Timing complements laboratory testing rather than replacing it.', ar: 'توقيت يكمل اختبار مختبر بدل استبداله.' },
    ],
  },
  'q-L13-003-09': {
    vignette: { en: 'Contacts of a measles case are offered vaccination promptly.', ar: 'مخالطو حالة حصبة يعرض عليهم تطعيم سريعاً.' },
    optionRationales: [
      { en: 'Chlorinating water acts on environment, not host susceptibility.', ar: 'كلورة ماء تعمل على بيئة، لا قابلية مضيف.' },
      { en: 'Removing food eliminates source in environment, not host.', ar: 'إزالة غذاء تقضي مصدراً ببيئة، لا مضيف.' },
      { en: 'Correct — vaccinating contacts strengthens host resistance directly.', ar: 'صحيح — تطعيم مخالطين يقوي مقاومة مضيف مباشرة.' },
      { en: 'Closing kitchen interrupts environmental source, not host immunity.', ar: 'إغلاق مطبخ يقطع مصدراً بيئياً، لا مناعة مضيف.' },
    ],
  },
  'q-L13-003-10': {
    vignette: { en: 'Three classmates are admitted with same unusual rash this week.', ar: 'ثلاثة زملاء فصل ينومون بطفح غير معتاد نفسه هذا أسبوع.' },
    optionRationales: [
      { en: 'Clustered unusual illness is exactly what surveillance should catch.', ar: 'مرض غير معتاد متجمع تحديداً ما يجب ترصد التقاطه.' },
      { en: 'Correct — prompt reporting lets public health assess cluster early.', ar: 'صحيح — إبلاغ سريع يتيح صحة عامة تقييم تجمع مبكراً.' },
      { en: 'Waiting for more cases loses early control opportunity.', ar: 'انتظار حالات أكثر يفقد فرصة مكافحة مبكرة.' },
      { en: 'Parents alone cannot investigate source or protect others.', ar: 'والدون وحدهم لا يستطيعون تحقيق مصدر أو حماية آخرين.' },
    ],
  },
  'q-L13-003-11': {
    vignette: { en: 'Investigators compare ill and well guests food histories.', ar: 'محققون يقارنون تواريخ غذاء ضيوف مرضى وأصحاء.' },
    optionRationales: [
      { en: 'Counting cases is descriptive work preceding analytic study.', ar: 'عد حالات عمل وصفي يسبق دراسة تحليلية.' },
      { en: 'Correct — analytic studies test exposure-illness association statistically.', ar: 'صحيح — دراسات تحليلية تختبر ارتباط تعرض بمرض إحصائياً.' },
      { en: 'Treatment speed is clinical care, not analytic purpose.', ar: 'سرعة علاج رعاية سريرية، لا غرض تحليلي.' },
      { en: 'Surveillance continues alongside analytic investigation work.', ar: 'ترصد يواصل بجانب عمل تحقيق تحليلي.' },
    ],
  },
  'q-L13-003-12': {
    vignette: { en: 'Rumours spread faster than confirmed facts during an outbreak.', ar: 'شائعات تنتشر أسرع من حقائق مؤكدة أثناء تفشٍ.' },
    optionRationales: [
      { en: 'Withholding information fuels rumours and prevents protective action.', ar: 'حجب معلومات يغذي شائعات ويمنع إجراء وقائياً.' },
      { en: 'Correct — timely honesty about uncertainty with clear actions builds trust.', ar: 'صحيح — صدق سريع عن عدم يقين مع إجراءات واضحة يبني ثقة.' },
      { en: 'Blaming groups stigmatises and drives cases underground.', ar: 'لوم مجموعات يوصم ويدفع حالات للخفاء.' },
      { en: 'Technical language excludes public who must act.', ar: 'لغة تقنية تستبعد جمهوراً يجب أن يتصرف.' },
    ],
  },
};
