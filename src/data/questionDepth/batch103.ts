/**
 * Phase 103 question depth, batch 103 — quiz-NV-L13-004 (Surveillance Systems and the Epidemiological Triangle), quiz-NV-L13-005 (Screening Programmes), quiz-NV-L13-006 (Health Promotion Models), quiz-NV-L13-007 (The Ottawa Charter), quiz-NV-L13-008 (Community Assessment), quiz-NV-L13-009 (Community Diagnosis and Priority Setting).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH103_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L13-004 — Surveillance Systems and the Epidemiological Triangle
  'q-L13-004-01': {
    vignette: { en: 'Clinics report fever cases weekly and receive trend summaries back.', ar: 'عيادات تبلغ حالات حمى أسبوعياً وتتلقى ملخصات اتجاه عائدة.' },
    optionRationales: [
      { en: 'Treatment after outbreaks is response, not ongoing surveillance itself.', ar: 'علاج بعد تفشيات استجابة، لا ترصد مستمر نفسه.' },
      { en: 'Correct — continuous collection, analysis and feedback for action defines surveillance.', ar: 'صحيح — جمع وتحليل وتغذية راجعة مستمرة لإجراء يعرف ترصداً.' },
      { en: 'Bed counts measure capacity, not population health threats.', ar: 'أعداد أسرة تقيس سعة، لا تهديدات صحة سكان.' },
      { en: 'Annual reports alone arrive too late for early warning.', ar: 'تقارير سنوية وحدها تصل متأخرة جداً لإنذار مبكر.' },
    ],
  },
  'q-L13-004-02': {
    vignette: { en: 'A nurse phones every district clinic seeking unreported measles cases.', ar: 'ممرضة تتصل بكل عيادة حي بحثاً عن حالات حصبة غير مبلغة.' },
    optionRationales: [
      { en: 'Passive systems wait for reports rather than seeking cases.', ar: 'أنظمة سلبية تنتظر بلاغات بدل بحث حالات.' },
      { en: 'Correct — actively seeking cases from clinics is active surveillance.', ar: 'صحيح — بحث حالات بنشاط من عيادات ترصد نشط.' },
      { en: 'Sentinel surveillance uses selected sites, not every clinic.', ar: 'ترصد خافر يستخدم مواقع مختارة، لا كل عيادة.' },
      { en: 'Syndromic surveillance tracks symptom patterns before diagnosis.', ar: 'ترصد متلازمي يتتبع أنماط أعراض قبل تشخيص.' },
    ],
  },
  'q-L13-004-03': {
    vignette: { en: 'Children receive measles vaccination before starting school locally.', ar: 'أطفال يتلقون تطعيم حصبة قبل بدء مدرسة محلياً.' },
    optionRationales: [
      { en: 'Vaccine does not change measles virus itself.', ar: 'لقاح لا يغير فيروس حصبة نفسه.' },
      { en: 'Correct — vaccination strengthens host immunity within epidemiological triangle.', ar: 'صحيح — تطعيم يقوي مناعة مضيف داخل مثلث وبائي.' },
      { en: 'Environment remains unchanged; child resistance changes instead.', ar: 'بيئة تبقى دون تغيير؛ مقاومة طفل تتغير بدلاً من ذلك.' },
      { en: 'Measles has no vector, and vaccine acts on host.', ar: 'حصبة لا ناقل لها، ولقاح يعمل على مضيف.' },
    ],
  },
  'q-L13-004-04': {
    vignette: { en: 'Emergency departments report fever-with-cough presentations daily this winter.', ar: 'أقسام طوارئ تبلغ عروض حمى مع سعال يومياً هذا شتاء.' },
    optionRationales: [
      { en: 'Correct — symptom patterns warn before laboratory diagnoses confirm wave.', ar: 'صحيح — أنماط أعراض تحذر قبل تشخيصات مختبر تؤكد موجة.' },
      { en: 'Death certificates arrive late and capture only fatal outcomes.', ar: 'شهادات وفاة تصل متأخرة وتلتقط نتائج مميتة فقط.' },
      { en: 'Annual audits are far too slow for early warning.', ar: 'تدقيقات سنوية بطيئة جداً لإنذار مبكر.' },
      { en: 'Sentinel laboratories confirm pathogens but miss earliest symptom rise.', ar: 'مختبرات خافرة تؤكد مسببات لكن تفوت ارتفاع أعراض أبكر.' },
    ],
  },
  'q-L13-004-05': {
    vignette: { en: 'A nurse diagnoses measles and completes statutory notification form.', ar: 'ممرضة تشخص حصبة وتكمل نموذج إبلاغ قانوني.' },
    optionRationales: [
      { en: 'Many notifiable diseases are survivable with proper care.', ar: 'أمراض قابلة إبلاغ كثيرة قابلة نجاة برعاية صحيحة.' },
      { en: 'Correct — legal duty to report defines notifiable diseases.', ar: 'صحيح — واجب قانوني إبلاغ يعرف أمراضاً قابلة إبلاغ.' },
      { en: 'Notification applies whether or not admission occurs.', ar: 'إبلاغ ينطبق سواء حدث تنويم أم لا.' },
      { en: 'Nurses and laboratories also report and care for cases.', ar: 'ممرضات ومختبرات تبلغ وترعى حالات أيضاً.' },
    ],
  },
  'q-L13-004-06': {
    vignette: { en: 'Cases double daily while reports arrive a week late.', ar: 'حالات تتضاعف يومياً بينما بلاغات تصل متأخرة أسبوعاً.' },
    optionRationales: [
      { en: 'Perfect historical fields cannot guide decisions needed today.', ar: 'حقول تاريخية كاملة لا تستطيع توجيه قرارات مطلوبة اليوم.' },
      { en: 'Correct — fast outbreaks need timely reports more than exhaustive detail.', ar: 'صحيح — تفشيات سريعة تحتاج بلاغات سريعة أكثر من تفصيل شامل.' },
      { en: 'Long narratives slow reading and delay response decisions.', ar: 'سرد طويل يبطئ قراءة ويؤخر قرارات استجابة.' },
      { en: 'Page count says nothing about usefulness for action.', ar: 'عدد صفحات لا يقول شيئاً عن فائدة لإجراء.' },
    ],
  },
  'q-L13-004-07': {
    vignette: { en: 'A patient vomits after a restaurant meal shared with friends.', ar: 'مريض يتقيأ بعد وجبة مطعم مشتركة مع أصدقاء.' },
    optionRationales: [
      { en: 'Vitals alone cannot identify source or other exposed people.', ar: 'علامات وحدها لا تستطيع تحديد مصدر أو معرضين آخرين.' },
      { en: 'Correct — onset, foods, place and others affected enable source investigation.', ar: 'صحيح — بدء وأطعمة ومكان وآخرون متأثرون يتيحون تحقيق مصدر.' },
      { en: 'Hospital opinions do not trace contaminated food source.', ar: 'آراء مستشفى لا تتبع مصدر غذاء ملوث.' },
      { en: 'Insurance details contribute nothing to outbreak control.', ar: 'تفاصيل تأمين لا تساهم شيئاً بمكافحة تفشٍ.' },
    ],
  },
  'q-L13-004-08': {
    vignette: { en: 'Clinics receive monthly summaries showing how their reports were used.', ar: 'عيادات تتلقى ملخصات شهرية تظهر كيف استُخدمت بلاغاتها.' },
    optionRationales: [
      { en: 'Feedback motivates reporting; paperwork burden is separate issue.', ar: 'تغذية راجعة تحفز إبلاغاً؛ عبء أوراق قضية منفصلة.' },
      { en: 'Correct — seeing data used sustains reporter motivation and quality.', ar: 'صحيح — رؤية بيانات مستخدمة تديم دافع مبلغ وجودة.' },
      { en: 'Case definitions remain essential for consistent counting.', ar: 'تعريفات حالة تبقى أساسية لعد متسق.' },
      { en: 'Laboratory confirmation still identifies pathogens and strains.', ar: 'تأكيد مختبر ما زال يحدد مسببات وسلالات.' },
    ],
  },
  'q-L13-004-09': {
    vignette: { en: 'An older diabetic man catches influenza during winter season.', ar: 'رجل سكري مسن يصاب إنفلونزا أثناء موسم شتاء.' },
    optionRationales: [
      { en: 'Ventilation reduces exposure rather than increasing susceptibility.', ar: 'تهوية تقلل تعرضاً بدل زيادة قابلية.' },
      { en: 'Correct — age and poorly controlled diabetes weaken host defences.', ar: 'صحيح — عمر وسكري غير مضبوط يضعفان دفاعات مضيف.' },
      { en: 'Hand hygiene interrupts transmission and protects host.', ar: 'نظافة يد تقطع انتقالاً وتحمي مضيفاً.' },
      { en: 'Vaccination strengthens immunity against seasonal influenza.', ar: 'تطعيم يقوي مناعة ضد إنفلونزا موسمية.' },
    ],
  },
  'q-L13-004-10': {
    vignette: { en: 'Fever-with-cough visits climb well above usual winter levels.', ar: 'زيارات حمى مع سعال ترتفع فوق مستويات شتاء معتادة بكثير.' },
    optionRationales: [
      { en: 'Single fever is background noise, not population signal.', ar: 'حمى واحدة ضوضاء خلفية، لا إشارة سكان.' },
      { en: 'Correct — rise above seasonal baseline signals possible respiratory wave.', ar: 'صحيح — ارتفاع فوق خط أساس موسمي يشير موجة تنفسية محتملة.' },
      { en: 'Discharge is routine flow, not syndromic warning sign.', ar: 'خروج تدفق روتيني، لا علامة تحذير متلازمية.' },
      { en: 'Staff leave affects capacity, not disease pattern detection.', ar: 'إجازة طاقم تؤثر سعة، لا كشف نمط مرض.' },
    ],
  },
  'q-L13-004-11': {
    vignette: { en: 'Students trace infection from reservoir to susceptible host.', ar: 'طلاب يتتبعون عدوى من مستودع لمضيف قابل.' },
    optionRationales: [
      { en: 'Agent starts chain as organism causing infection.', ar: 'عامل يبدأ سلسلة ككائن مسبب عدوى.' },
      { en: 'Portal of exit lets agent leave reservoir.', ar: 'منفذ خروج يتيح عامل مغادرة مستودع.' },
      { en: 'Transmission mode carries agent to new host.', ar: 'طريقة انتقال تحمل عامل لمضيف جديد.' },
      { en: 'Correct — budgets influence services but are not chain link.', ar: 'صحيح — ميزانيات تؤثر خدمات لكنها ليست حلقة سلسلة.' },
    ],
  },
  'q-L13-004-12': {
    vignette: { en: 'Clinicians report notifiable diseases whenever they happen to diagnose them.', ar: 'أطباء يبلغون أمراضاً قابلة إبلاغ كلما شخصوها صدفة.' },
    optionRationales: [
      { en: 'Missed diagnoses and forgotten reports mean incomplete capture.', ar: 'تشخيصات فائتة وبلاغات منسية تعني التقاطاً ناقصاً.' },
      { en: 'Correct — reliance on voluntary reporting usually undercounts true cases.', ar: 'صحيح — اعتماد على إبلاغ طوعي يقلل عادة حالات حقيقية.' },
      { en: 'Daily clinic visits describe active, not passive, surveillance.', ar: 'زيارات عيادة يومية تصف ترصداً نشطاً، لا سلبياً.' },
      { en: 'Passive notification is lawful foundation of most systems.', ar: 'إبلاغ سلبي أساس قانوني لمعظم أنظمة.' },
    ],
  },
  // quiz-NV-L13-005 — Screening Programmes
  'q-L13-005-01': {
    vignette: { en: 'Healthy women receive invitations for routine breast screening locally.', ar: 'نساء أصحاء يتلقين دعوات فحص ثدي روتيني محلياً.' },
    optionRationales: [
      { en: 'Symptomatic testing is diagnostic workup, not screening.', ar: 'اختبار أعراضي تقييم تشخيصي، لا فحص.' },
      { en: 'Correct — screening seeks unrecognised disease in apparently healthy people.', ar: 'صحيح — فحص يبحث مرضاً غير معروف بناس أصحاء ظاهرياً.' },
      { en: 'Positive screens need diagnostic confirmation before diagnosis made.', ar: 'فحوصات إيجابية تحتاج تأكيداً تشخيصياً قبل صنع تشخيص.' },
      { en: 'False positives and negatives occur in every programme.', ar: 'إيجابيات وسلبيات زائفة تحدث بكل برنامج.' },
    ],
  },
  'q-L13-005-02': {
    vignette: { en: 'Planners assess whether a new screening programme is justified.', ar: 'مخططون يقيمون إن برنامج فحص جديد مبرر.' },
    optionRationales: [
      { en: 'Important health problem is a classic Wilson Jungner criterion.', ar: 'مشكلة صحية مهمة معيار ويلسون يونغنر كلاسيكي.' },
      { en: 'Accepted treatment for detected cases is required criterion.', ar: 'علاج مقبول لحالات مكتشفة معيار مطلوب.' },
      { en: 'Correct — no test is free of false results; acceptability matters.', ar: 'صحيح — لا اختبار خالٍ نتائج زائفة؛ قبول يهم.' },
      { en: 'Detectable early stage is essential screening criterion.', ar: 'مرحلة مبكرة قابلة كشف معيار فحص أساسي.' },
    ],
  },
  'q-L13-005-03': {
    vignette: { en: 'A test detects most people who truly have disease.', ar: 'اختبار يكشف معظم ناس لديهم مرض حقاً.' },
    optionRationales: [
      { en: 'Healthy correctly negative describes specificity, not sensitivity.', ar: 'أصحاء سلبيون صحيحاً تصف نوعية، لا حساسية.' },
      { en: 'Correct — sensitivity is diseased people correctly testing positive.', ar: 'صحيح — حساسية مرضى يختبرون إيجابياً صحيحاً.' },
      { en: 'Positives truly diseased describes positive predictive value.', ar: 'إيجابيون مرضى حقاً تصف قيمة تنبؤية إيجابية.' },
      { en: 'Negatives truly healthy describes negative predictive value.', ar: 'سلبيون أصحاء حقاً تصف قيمة تنبؤية سلبية.' },
    ],
  },
  'q-L13-005-04': {
    vignette: { en: 'A rare disease screening programme recalls many healthy people.', ar: 'برنامج فحص مرض نادر يستدعي أصحاء كثيرين.' },
    optionRationales: [
      { en: 'High specificity problem is false alarms, not missed cases.', ar: 'مشكلة نوعية عالية إنذارات زائفة، لا حالات فائتة.' },
      { en: 'Correct — low prevalence means false positives can outnumber true cases.', ar: 'صحيح — انتشار منخفض يعني إيجابيات زائفة تستطيع تجاوز حالات حقيقية.' },
      { en: 'Reading cost is minor beside follow-up burden created.', ar: 'تكلفة قراءة صغيرة بجانب عبء متابعة منشأ.' },
      { en: 'Screening detects cases; it does not raise true prevalence.', ar: 'فحص يكشف حالات؛ لا يرفع انتشاراً حقيقياً.' },
    ],
  },
  'q-L13-005-05': {
    vignette: { en: 'Same test performs worse in low-risk population screening.', ar: 'اختبار نفسه يؤدي أسوأ بفحص سكان منخفضي خطر.' },
    optionRationales: [
      { en: 'Correct — low prevalence makes positive results more often false.', ar: 'صحيح — انتشار منخفض يجعل نتائج إيجابية زائفة غالباً أكثر.' },
      { en: 'High sensitivity helps find cases, not lower predictive value.', ar: 'حساسية عالية تساعد إيجاد حالات، لا خفض قيمة تنبؤية.' },
      { en: 'Repeating test can improve confidence in positive result.', ar: 'تكرار اختبار يستطيع تحسين ثقة بنتيجة إيجابية.' },
      { en: 'Disease severity does not determine predictive value mathematically.', ar: 'شدة مرض لا تحدد قيمة تنبؤية رياضياً.' },
    ],
  },
  'q-L13-005-06': {
    vignette: { en: 'Screen-detected patients live longer from diagnosis, death date unchanged.', ar: 'مرضى مكتشفون فحصاً يعيشون أطول من تشخيص، تاريخ وفاة دون تغيير.' },
    optionRationales: [
      { en: 'Postponed death would be real benefit, not bias.', ar: 'وفاة مؤجلة منفعة حقيقية، لا تحيز.' },
      { en: 'Correct — earlier diagnosis stretches measured survival without extending life.', ar: 'صحيح — تشخيص مبكر يمد بقاء مقاساً دون إطالة حياة.' },
      { en: 'Screening detects existing disease; incidence reduction is prevention effect.', ar: 'فحص يكشف مرضاً موجوداً؛ خفض حدوث أثر وقاية.' },
      { en: 'False positives remain regardless of lead-time bias.', ar: 'إيجابيات زائفة تبقى بغض نظر تحيز زمن تقدم.' },
    ],
  },
  'q-L13-005-07': {
    vignette: { en: 'Screening finds a slow lesion that would never cause symptoms.', ar: 'فحص يجد آفة بطيئة لن تسبب أعراضاً أبداً.' },
    optionRationales: [
      { en: 'Duplicate diagnosis is recording error, not overdiagnosis.', ar: 'تشخيص مكرر خطأ تسجيل، لا فرط تشخيص.' },
      { en: 'Correct — detecting harmless condition exposes person to unnecessary treatment.', ar: 'صحيح — كشف حالة غير ضارة يعرض شخصاً لعلاج غير ضروري.' },
      { en: 'Laboratory error is false result, different concept entirely.', ar: 'خطأ مختبر نتيجة زائفة، مفهوم مختلف تماماً.' },
      { en: 'Late diagnosis is opposite timing problem from overdiagnosis.', ar: 'تشخيص متأخر مشكلة توقيت معاكسة فرط تشخيص.' },
    ],
  },
  'q-L13-005-08': {
    vignette: { en: 'A woman receives positive screening result by letter today.', ar: 'امرأة تتلقى نتيجة فحص إيجابية برسالة اليوم.' },
    optionRationales: [
      { en: 'Screening positives may be false; certainty would be wrong.', ar: 'إيجابيات فحص قد تكون زائفة؛ يقين سيكون خاطئاً.' },
      { en: 'Correct — further diagnostic tests confirm or exclude disease.', ar: 'صحيح — اختبارات تشخيصية إضافية تؤكد أو تستبعد مرضاً.' },
      { en: 'Silence leaves anxiety and delays necessary follow-up testing.', ar: 'صمت يترك قلقاً ويؤخر اختبار متابعة ضرورياً.' },
      { en: 'Dismissing as mistake may stop her attending confirmation.', ar: 'رفض كخطأ قد يوقف حضورها تأكيداً.' },
    ],
  },
  'q-L13-005-09': {
    vignette: { en: 'Uptake is lowest in deprived neighbourhoods with language barriers.', ar: 'إقبال أدنى بأحياء محرومة ذات حواجز لغة.' },
    optionRationales: [
      { en: 'Central weekday mornings exclude workers and distant residents.', ar: 'صباحات أسبوع مركزية تستبعد عاملين ومقيمين بعيدين.' },
      { en: 'Correct — outreach, evening hours and translation remove access barriers equitably.', ar: 'صحيح — تواصل وساعات مسائية وترجمة تزيل حواجز وصول بعدالة.' },
      { en: 'Ask-only invitation favours informed, confident, advantaged people.', ar: 'دعوة طالب فقط تفضل مطلعين وواثقين ومميزين.' },
      { en: 'Fees deter poorest most and widen screening inequity.', ar: 'رسوم تردع أفقر أكثر وتوسع لاعدالة فحص.' },
    ],
  },
  'q-L13-005-10': {
    vignette: { en: 'Many positive-screen patients never attend diagnostic follow-up appointments.', ar: 'مرضى فحص إيجابي كثيرون لا يحضرون مواعيد متابعة تشخيصية أبداً.' },
    optionRationales: [
      { en: 'Stopping screening denies benefit instead of fixing follow-up pathway.', ar: 'إيقاف فحص ينكر منفعة بدل إصلاح مسار متابعة.' },
      { en: 'Correct — barrier investigation, tracking, reminders and navigation close follow-up gap.', ar: 'صحيح — تحقيق حواجز وتتبع وتذكيرات وملاحة تغلق فجوة متابعة.' },
      { en: 'One letter abandons people facing transport, fear or language barriers.', ar: 'رسالة واحدة تتخلى ناساً يواجهون مواصلات أو خوفاً أو لغة.' },
      { en: 'Reporting patients punishes non-attendance without solving barriers.', ar: 'إبلاغ مرضى يعاقب عدم حضور دون حل حواجز.' },
    ],
  },
  'q-L13-005-11': {
    vignette: { en: 'Researchers evaluate whether screening programme truly saves lives.', ar: 'باحثون يقيمون إن برنامج فحص ينقذ أرواحاً حقاً.' },
    optionRationales: [
      { en: 'More detection may reflect overdiagnosis, not lives saved.', ar: 'كشف أكثر قد يعكس فرط تشخيص، لا أرواحاً منقذة.' },
      { en: 'Correct — randomised mortality reduction proves screening benefit beyond biases.', ar: 'صحيح — خفض وفيات عشوائي يثبت منفعة فحص إلى ما بعد التحيزات.' },
      { en: 'Survival from diagnosis is inflated by lead-time bias.', ar: 'بقاء من تشخيص مضخم بتحيز زمن تقدم.' },
      { en: 'Uptake measures participation, not health outcome improvement.', ar: 'إقبال يقيس مشاركة، لا تحسن نتيجة صحية.' },
    ],
  },
  'q-L13-005-12': {
    vignette: { en: 'A man asks nurse whether screening is right for him.', ar: 'رجل يسأل ممرضة إن فحصاً مناسب له.' },
    optionRationales: [
      { en: 'Deciding for him violates informed choice about screening harms.', ar: 'قرار عنه ينتهك اختياراً مستنيراً عن أضرار فحص.' },
      { en: 'Correct — balanced benefits, false results and overdiagnosis support his decision.', ar: 'صحيح — منافع متوازنة ونتائج زائفة وفرط تشخيص تدعم قراره.' },
      { en: 'Screening is offered, not compulsory, for capable adults.', ar: 'فحص معروض، لا إلزامي، لبالغين قادرين.' },
      { en: 'False alarms and overdiagnosis are real screening harms.', ar: 'إنذارات زائفة وفرط تشخيص أضرار فحص حقيقية.' },
    ],
  },
  // quiz-NV-L13-006 — Health Promotion Models
  'q-L13-006-01': {
    vignette: { en: 'A town redesigns streets so walking becomes safe and easy.', ar: 'بلدة تعيد تصميم شوارع ليصبح مشي آمناً وسهلاً.' },
    optionRationales: [
      { en: 'Information alone describes health education, not broader promotion.', ar: 'معلومات وحدها تصف تثقيفاً صحياً، لا تعزيزاً أوسع.' },
      { en: 'Correct — promotion changes environments and increases control over health.', ar: 'صحيح — تعزيز يغير بيئات ويزيد سيطرة على صحة.' },
      { en: 'Hospital care treats illness rather than promoting population health.', ar: 'رعاية مستشفى تعالج مرضاً بدل تعزيز صحة سكان.' },
      { en: 'Promotion needs community action, not doctor order.', ar: 'تعزيز يحتاج عمل مجتمع، لا أمر طبيب.' },
    ],
  },
  'q-L13-006-02': {
    vignette: { en: 'A man dismisses diabetes risk because relatives never had it.', ar: 'رجل يرفض خطر سكري لأن أقارب لم يصابوا به أبداً.' },
    optionRationales: [
      { en: 'Severity concerns consequences, not his personal likelihood belief.', ar: 'شدة تخص عواقب، لا اعتقاد احتماله الشخصي.' },
      { en: 'Correct — he perceives personal susceptibility as low despite other risks.', ar: 'صحيح — يدرك قابلية شخصية منخفضة رغم مخاطر أخرى.' },
      { en: 'Self-efficacy is confidence to act, not risk perception.', ar: 'كفاءة ذاتية ثقة تصرف، لا إدراك خطر.' },
      { en: 'Cues trigger action; his statement denies vulnerability itself.', ar: 'إشارات تثير إجراء؛ عبارته تنكر هشاشة نفسها.' },
    ],
  },
  'q-L13-006-03': {
    vignette: { en: 'A smoker has no intention of quitting within coming months.', ar: 'مدخن لا نية لديه إقلاع خلال أشهر قادمة.' },
    optionRationales: [
      { en: 'Correct — no consideration of change defines precontemplation stage.', ar: 'صحيح — لا اعتبار تغيير يعرف مرحلة ما قبل تأمل.' },
      { en: 'Contemplation means actively considering quitting soon.', ar: 'تأمل يعني اعتبار إقلاع قريباً بنشاط.' },
      { en: 'Preparation involves planning concrete quit steps imminently.', ar: 'إعداد يشمل تخطيط خطوات إقلاع ملموسة وشيكاً.' },
      { en: 'Maintenance follows successful change sustained over time.', ar: 'صيانة تتبع تغييراً ناجحاً مداماً عبر وقت.' },
    ],
  },
  'q-L13-006-04': {
    vignette: { en: 'A drinker sees harms but enjoys social life around alcohol.', ar: 'شارب يرى أضراراً لكن يستمتع حياة اجتماعية حول كحول.' },
    optionRationales: [
      { en: 'Ignoring ambivalence wastes teachable moment for change.', ar: 'تجاهل تردد يهدر لحظة قابلة تعليم لتغيير.' },
      { en: 'Correct — exploring pros, cons and small step matches contemplation.', ar: 'صحيح — استكشاف إيجابيات وسلبيات وخطوة صغيرة يناسب تأملاً.' },
      { en: 'Strict orders provoke resistance in ambivalent patient.', ar: 'أوامر صارمة تثير مقاومة بمريض متردد.' },
      { en: 'Surgery referral does not address contemplation stage needs.', ar: 'إحالة جراحة لا تعالج احتياجات مرحلة تأمل.' },
    ],
  },
  'q-L13-006-05': {
    vignette: { en: 'A neighbourhood lacks affordable healthy food despite nutrition knowledge.', ar: 'حي يفتقر غذاء صحياً ميسوراً رغم معرفة تغذية.' },
    optionRationales: [
      { en: 'Model centres beliefs; weakness lies beyond individual mind.', ar: 'نموذج يركز معتقدات؛ ضعف يكمن إلى ما بعد العقل الفردي.' },
      { en: 'Correct — environment, habit and norms shape behaviour beyond beliefs.', ar: 'صحيح — بيئة وعادة وأعراف تشكل سلوكاً إلى ما بعد المعتقدات.' },
      { en: 'Model is widely applied to vaccination decisions.', ar: 'نموذج مطبق واسعاً قرارات تطعيم.' },
      { en: 'Belief assessment needs interviews, not laboratory data.', ar: 'تقييم معتقد يحتاج مقابلات، لا بيانات مختبر.' },
    ],
  },
  'q-L13-006-06': {
    vignette: { en: 'A mother rations insulin because she cannot afford refills.', ar: 'أم تقنن إنسولين لأنها لا تستطيع تحمل إعادة تعبئة.' },
    optionRationales: [
      { en: 'Beliefs exploration misses immediate material barrier causing rationing.', ar: 'استكشاف معتقدات يفوت عائقاً مادياً فورياً مسبب تقنين.' },
      { en: 'Correct — cost reduction and support must precede behaviour counselling.', ar: 'صحيح — خفض تكلفة ودعم يجب سبق مشورة سلوك.' },
      { en: 'Trying harder cannot create money she lacks.', ar: 'محاولة أصعب لا تستطيع خلق مال تفتقره.' },
      { en: 'Non-adherent label blames poverty instead of addressing it.', ar: 'وسم غير ملتزمة يلوم فقراً بدل معالجته.' },
    ],
  },
  'q-L13-006-07': {
    vignette: { en: 'School meals, family habits and food policy shape child diet.', ar: 'وجبات مدرسة وعادات أسرة وسياسة غذاء تشكل حمية طفل.' },
    optionRationales: [
      { en: 'Personal beliefs are individual layer models already include.', ar: 'معتقدات شخصية طبقة فردية نماذج تشملها بالفعل.' },
      { en: 'Correct — family, community, system and policy layers surround individual.', ar: 'صحيح — طبقات أسرة ومجتمع ونظام وسياسة تحيط فرداً.' },
      { en: 'Genetic risk is biological, not socio-ecological layer added.', ar: 'خطر وراثي بيولوجي، لا طبقة اجتماعية بيئية مضافة.' },
      { en: 'Laboratory values measure outcomes, not influencing layers.', ar: 'قيم مختبر تقيس نتائج، لا طبقات مؤثرة.' },
    ],
  },
  'q-L13-006-08': {
    vignette: { en: 'A workplace bans smoking and offers cessation help onsite.', ar: 'مكان عمل يحظر تدخيناً ويعرض مساعدة إقلاع بموقع.' },
    optionRationales: [
      { en: 'Lecture educates individuals without changing smoking environment.', ar: 'محاضرة تثقف أفراداً دون تغيير بيئة تدخين.' },
      { en: 'Correct — policy, smoke-free grounds and service create supportive environment.', ar: 'صحيح — سياسة وأرض خالية تدخين وخدمة تخلق بيئة داعمة.' },
      { en: 'Leaflet informs individuals; surroundings remain unchanged.', ar: 'نشرة تعلم أفراداً؛ محيط يبقى دون تغيير.' },
      { en: 'Poster prompts individuals without enabling healthier setting.', ar: 'ملصق يحث أفراداً دون تمكين بيئة أصح.' },
    ],
  },
  'q-L13-006-09': {
    vignette: { en: 'A patient believes she can walk daily despite previous setbacks.', ar: 'مريضة تعتقد تستطيع مشياً يومياً رغم انتكاسات سابقة.' },
    optionRationales: [
      { en: 'Correct — confidence in performing behaviour defines self-efficacy.', ar: 'صحيح — ثقة أداء سلوك تعرف كفاءة ذاتية.' },
      { en: 'Knowledge alone does not equal confidence to act.', ar: 'معرفة وحدها لا تساوي ثقة تصرف.' },
      { en: 'Fear may motivate but is not self-efficacy.', ar: 'خوف قد يحفز لكنه ليس كفاءة ذاتية.' },
      { en: 'Clinic access is environmental resource, not belief.', ar: 'وصول عيادة مورد بيئي، لا معتقد.' },
    ],
  },
  'q-L13-006-10': {
    vignette: { en: 'A man drinks again after months abstinent and feels ashamed.', ar: 'رجل يشرب مجدداً بعد أشهر ممتنع ويشعر خجلاً.' },
    optionRationales: [
      { en: 'Total failure framing destroys motivation to try again.', ar: 'تأطير فشل كامل يدمر دافع محاولة مجدداً.' },
      { en: 'Correct — relapse is common learning point for revised plan.', ar: 'صحيح — انتكاس نقطة تعلم شائعة لخطة منقحة.' },
      { en: 'Models expect recycling through stages after relapse.', ar: 'نماذج تتوقع إعادة تدوير عبر مراحل بعد انتكاس.' },
      { en: 'Discharge abandons him when support matters most.', ar: 'خروج يتخلى عنه عندما دعم يهم أكثر.' },
    ],
  },
  'q-L13-006-11': {
    vignette: { en: 'A nurse plans promotion programme for a new community.', ar: 'ممرضة تخطط برنامج تعزيز لمجتمع جديد.' },
    optionRationales: [
      { en: 'Model first forces problem into ill-fitting framework.', ar: 'نموذج أولاً يجبر مشكلة إطار غير مناسب.' },
      { en: 'Correct — assess, agree priorities, match strategy, then evaluate outcomes.', ar: 'صحيح — قيّم واتفق أولويات وطابق استراتيجية ثم قيّم نتائج.' },
      { en: 'Same leaflet ignores differing needs, literacy and barriers.', ar: 'نشرة نفسها تتجاهل احتياجات ومحو أمية وحواجز مختلفة.' },
      { en: 'Mass media always may miss local priorities entirely.', ar: 'وسائل جماهيرية دائماً قد تفوت أولويات محلية تماماً.' },
    ],
  },
  'q-L13-006-12': {
    vignette: { en: 'Residents avoid walking because streets are dark and dangerous.', ar: 'مقيمون يتجنبون مشياً لأن شوارع مظلمة وخطيرة.' },
    optionRationales: [
      { en: 'Advice alone cannot make unsafe streets walkable.', ar: 'نصيحة وحدها لا تستطيع جعل شوارع غير آمنة قابلة مشي.' },
      { en: 'Correct — lighting, pavements and traffic calming enable walking safely.', ar: 'صحيح — إضاءة وأرصفة وتهدئة مرور تمكن مشياً بأمان.' },
      { en: 'Pedometers count steps residents still cannot safely take.', ar: 'عدادات خطوات تعد خطوات مقيمون ما زالوا لا يستطيعون أخذها بأمان.' },
      { en: 'Monthly weighing monitors outcome without removing barrier.', ar: 'وزن شهري يراقب نتيجة دون إزالة عائق.' },
    ],
  },
  // quiz-NV-L13-007 — The Ottawa Charter
  'q-L13-007-01': {
    vignette: { en: 'Residents gain control over conditions affecting their neighbourhood health.', ar: 'مقيمون يكسبون سيطرة على ظروف تؤثر صحة حيهم.' },
    optionRationales: [
      { en: 'Treating disease is clinical care, not charter promotion definition.', ar: 'علاج مرض رعاية سريرية، لا تعريف تعزيز ميثاق.' },
      { en: 'Correct — enabling control over and improvement of health defines promotion.', ar: 'صحيح — تمكين سيطرة على صحة وتحسينها يعرف تعزيزاً.' },
      { en: 'School education is one setting, not whole definition.', ar: 'تثقيف مدرسة بيئة واحدة، لا تعريف كامل.' },
      { en: 'Screening detects disease; promotion is far broader.', ar: 'فحص يكشف مرضاً؛ تعزيز أوسع بكثير.' },
    ],
  },
  'q-L13-007-02': {
    vignette: { en: 'A city taxes sugary drinks to improve population health.', ar: 'مدينة تفرض ضريبة مشروبات سكرية لتحسين صحة سكان.' },
    optionRationales: [
      { en: 'Hospital beds expand treatment capacity, not charter action area.', ar: 'أسرة مستشفى توسع سعة علاج، لا مجال عمل ميثاق.' },
      { en: 'Correct — healthy public policy is one of five action areas.', ar: 'صحيح — سياسة عامة صحية أحد مجالات عمل خمسة.' },
      { en: 'Medication costs concern access, not named action area.', ar: 'تكاليف دواء تخص وصولاً، لا مجال عمل مسمى.' },
      { en: 'Intensive care expansion is treatment, not health promotion area.', ar: 'توسيع عناية مركزة علاج، لا مجال تعزيز صحة.' },
    ],
  },
  'q-L13-007-03': {
    vignette: { en: 'Law prohibits smoking inside all workplaces across the country.', ar: 'قانون يحظر تدخيناً داخل كل أماكن عمل عبر بلد.' },
    optionRationales: [
      { en: 'Personal skills teach individuals; law changes policy environment.', ar: 'مهارات شخصية تعلم أفراداً؛ قانون يغير بيئة سياسة.' },
      { en: 'Correct — legislation is building healthy public policy in action.', ar: 'صحيح — تشريع بناء سياسة عامة صحية بعمل.' },
      { en: 'Reorienting services changes health care delivery toward prevention.', ar: 'إعادة توجيه خدمات تغير تقديم رعاية نحو وقاية.' },
      { en: 'Community action is residents organising priorities themselves.', ar: 'عمل مجتمع مقيمون ينظمون أولويات أنفسهم.' },
    ],
  },
  'q-L13-007-04': {
    vignette: { en: 'Every clinic patient is asked about tobacco and offered treatment.', ar: 'كل مريض عيادة يُسأل عن تبغ ويُعرض علاج.' },
    optionRationales: [
      { en: 'Correct — services shifting toward prevention is reorienting health services.', ar: 'صحيح — خدمات تتحول نحو وقاية إعادة توجيه خدمات صحية.' },
      { en: 'Public policy would be laws or taxes beyond clinic.', ar: 'سياسة عامة قوانين أو ضرائب إلى ما بعد العيادة.' },
      { en: 'Supportive environments change settings where people live work.', ar: 'بيئات داعمة تغير أماكن يعيش يعمل ناس.' },
      { en: 'Mediating brokers agreement between different sectors interests.', ar: 'وساطة تتوسط اتفاقاً بين مصالح قطاعات مختلفة.' },
    ],
  },
  'q-L13-007-05': {
    vignette: { en: 'School, food company and health department negotiate healthier meals.', ar: 'مدرسة وشركة غذاء وإدارة صحة تتفاوض وجبات أصح.' },
    optionRationales: [
      { en: 'Advocacy argues case publicly for policy change.', ar: 'مناصرة تجادل قضية علناً لتغيير سياسة.' },
      { en: 'Enabling provides resources so people can act themselves.', ar: 'تمكين يوفر موارد ليتصرف ناس أنفسهم.' },
      { en: 'Correct — brokering agreement between sectors is mediating.', ar: 'صحيح — توسط اتفاق بين قطاعات وساطة.' },
      { en: 'Screening tests healthy people for unrecognised disease.', ar: 'فحص يختبر أصحاء مرضاً غير معروف.' },
    ],
  },
  'q-L13-007-06': {
    vignette: { en: 'A nurse presents road injury data arguing for speed limits.', ar: 'ممرضة تقدم بيانات إصابة طريق تجادل حدود سرعة.' },
    optionRationales: [
      { en: 'Correct — arguing evidence to decision-makers for change is advocacy.', ar: 'صحيح — مجادلة أدلة لصناع قرار لتغيير مناصرة.' },
      { en: 'Mediation negotiates between conflicting sector interests.', ar: 'وساطة تتفاوض بين مصالح قطاعات متعارضة.' },
      { en: 'Enabling equips people with resources to act.', ar: 'تمكين يزود ناساً موارد تصرف.' },
      { en: 'Personal skills develop individual abilities through education.', ar: 'مهارات شخصية تطور قدرات فردية عبر تثقيف.' },
    ],
  },
  'q-L13-007-07': {
    vignette: { en: 'Families without shelter, income or education struggle staying healthy.', ar: 'أسر دون مأوى أو دخل أو تعليم تكافح بقاء أصحاء.' },
    optionRationales: [
      { en: 'Private insurance is financing mechanism, not charter prerequisite.', ar: 'تأمين خاص آلية تمويل، لا شرط ميثاق أساسي.' },
      { en: 'Correct — peace, shelter, education and income are fundamental prerequisites.', ar: 'صحيح — سلام ومأوى وتعليم ودخل شروط أساسية.' },
      { en: 'Imaging equipment aids diagnosis, not basic health prerequisite.', ar: 'معدات تصوير تساعد تشخيصاً، لا شرط صحة أساسي.' },
      { en: 'Electronic records support care, not prerequisite for health.', ar: 'سجلات إلكترونية تدعم رعاية، لا شرط صحة.' },
    ],
  },
  'q-L13-007-08': {
    vignette: { en: 'Cooking classes run where fresh food is unaffordable locally.', ar: 'دروس طبخ تجري حيث غذاء طازج غير ميسور محلياً.' },
    optionRationales: [
      { en: 'Class length is minor beside missing food access.', ar: 'مدة درس صغيرة بجانب وصول غذاء مفقود.' },
      { en: 'Correct — skills without supportive environment burden individuals unfairly.', ar: 'صحيح — مهارات دون بيئة داعمة تثقل أفراداً ظلماً.' },
      { en: 'Cooking skills are legitimate health promotion activity.', ar: 'مهارات طبخ نشاط تعزيز صحة مشروع.' },
      { en: 'Hospital location would not fix food affordability.', ar: 'موقع مستشفى لن يصلح قدرة تحمل غذاء.' },
    ],
  },
  'q-L13-007-09': {
    vignette: { en: 'Residents choose priorities and help deliver neighbourhood health action.', ar: 'مقيمون يختارون أولويات ويساعدون تقديم عمل صحة حي.' },
    optionRationales: [
      { en: 'Team deciding everything is top-down, not community action.', ar: 'فريق يقرر كل شيء من أعلى، لا عمل مجتمع.' },
      { en: 'Correct — residents setting priorities and participating strengthens community action.', ar: 'صحيح — مقيمون يضعون أولويات ويشاركون يقوي عمل مجتمع.' },
      { en: 'Professional-only campaigns exclude community ownership and knowledge.', ar: 'حملات مهنية فقط تستبعد ملكية مجتمع ومعرفته.' },
      { en: 'Annual survey consults without sharing real power.', ar: 'مسح سنوي يستشير دون مشاركة قوة حقيقية.' },
    ],
  },
  'q-L13-007-10': {
    vignette: { en: 'Interpreters, transport and evening clinics help group use services.', ar: 'مترجمون ومواصلات وعيادات مسائية تساعد مجموعة استخدام خدمات.' },
    optionRationales: [
      { en: 'Lobbying parliament argues policy change, which is advocacy.', ar: 'ضغط برلمان يجادل تغيير سياسة، وهو مناصرة.' },
      { en: 'Correct — removing practical barriers enables people to act themselves.', ar: 'صحيح — إزالة حواجز عملية تمكن ناساً تصرف أنفسهم.' },
      { en: 'Opinion article advocates publicly for a cause.', ar: 'مقال رأي يناصر علناً قضية.' },
      { en: 'Meeting mayor about funding lobbies decision-maker, advocacy.', ar: 'لقاء عمدة عن تمويل يضغط صانع قرار، مناصرة.' },
    ],
  },
  'q-L13-007-11': {
    vignette: { en: 'A nurse balances policy, environment, community, skills and services planning.', ar: 'ممرضة توازن تخطيط سياسة وبيئة ومجتمع ومهارات وخدمات.' },
    optionRationales: [
      { en: 'Charter is framework, not enforceable legal document.', ar: 'ميثاق إطار، لا وثيقة قانونية قابلة فرض.' },
      { en: 'Correct — planning framework balances five action areas together.', ar: 'صحيح — إطار تخطيط يوازن مجالات عمل خمسة معاً.' },
      { en: 'Clinical protocols guide treatment, not population promotion planning.', ar: 'بروتوكولات سريرية توجه علاجاً، لا تخطيط تعزيز سكان.' },
      { en: 'Funding template is administrative tool, not charter purpose.', ar: 'قالب تمويل أداة إدارية، لا غرض ميثاق.' },
    ],
  },
  'q-L13-007-12': {
    vignette: { en: 'A clinic shifts resources toward prevention and health promotion.', ar: 'عيادة تحول موارد نحو وقاية وتعزيز صحة.' },
    optionRationales: [
      { en: 'Determinants extend far beyond health services alone.', ar: 'محددات تمتد بعيداً إلى ما بعد الخدمات صحية وحدها.' },
      { en: 'Correct — reorienting services toward promotion and prevention is charter action.', ar: 'صحيح — إعادة توجيه خدمات نحو تعزيز ووقاية عمل ميثاق.' },
      { en: 'Emergency-only services abandon prevention and chronic care.', ar: 'خدمات طوارئ فقط تتخلى وقاية ورعاية مزمنة.' },
      { en: 'Services are one action area within promotion.', ar: 'خدمات مجال عمل واحد داخل تعزيز.' },
    ],
  },
  // quiz-NV-L13-008 — Community Assessment
  'q-L13-008-01': {
    vignette: { en: 'Nurses drive slowly through neighbourhood observing housing, shops and transport.', ar: 'ممرضات يقدن ببطء عبر حي يلاحظن سكناً ومحلات ومواصلات.' },
    optionRationales: [
      { en: 'Mailed household survey collects responses, not direct observation.', ar: 'مسح منازل بريدي يجمع ردوداً، لا ملاحظة مباشرة.' },
      { en: 'Correct — systematic first-hand observation defines windshield survey.', ar: 'صحيح — ملاحظة منهجية مباشرة تعرف مسح زجاج أمامي.' },
      { en: 'Water sampling is environmental laboratory testing instead.', ar: 'أخذ عينات ماء اختبار مختبر بيئي بدلاً من ذلك.' },
      { en: 'Hospital records review is secondary data analysis.', ar: 'مراجعة سجلات مستشفى تحليل بيانات ثانوية.' },
    ],
  },
  'q-L13-008-02': {
    vignette: { en: 'Overcrowded buildings show damp walls and broken windows everywhere.', ar: 'مبانٍ مكتظة تظهر جدران رطبة ونوافذ مكسورة في كل مكان.' },
    optionRationales: [
      { en: 'Children playing outside may indicate social life asset.', ar: 'أطفال يلعبون خارجاً قد يشيرون أصل حياة اجتماعية.' },
      { en: 'Correct — damp, damage and crowding signal housing health risk.', ar: 'صحيح — رطوبة وتلف واكتظاظ تشير خطر صحة سكن.' },
      { en: 'New bus stop improves transport access asset.', ar: 'موقف حافلة جديد يحسن أصل وصول مواصلات.' },
      { en: 'Street market may improve food access locally.', ar: 'سوق شارع قد يحسن وصول غذاء محلياً.' },
    ],
  },
  'q-L13-008-03': {
    vignette: { en: 'Two nurses plan route through unfamiliar neighbourhood together.', ar: 'ممرضتان تخططان طريقاً عبر حي غير مألوف معاً.' },
    optionRationales: [
      { en: 'Alone at night endangers nurse and distorts observations.', ar: 'وحدها ليلاً يعرض ممرضة خطراً ويشوه ملاحظات.' },
      { en: 'Correct — daylight, colleague, shared route and no home entry keep safety.', ar: 'صحيح — نهار وزميلة وطريق مشترك ولا دخول منازل تحفظ سلامة.' },
      { en: 'Entering homes invades privacy and exceeds survey purpose.', ar: 'دخول منازل ينتهك خصوصية ويتجاوز غرض مسح.' },
      { en: 'Photographing residents without consent breaches dignity and privacy.', ar: 'تصوير مقيمين دون موافقة ينتهك كرامة وخصوصية.' },
    ],
  },
  'q-L13-008-04': {
    vignette: { en: 'A nurse records broken streetlights on a named street section.', ar: 'ممرضة تسجل مصابيح شارع مكسورة بقسم شارع مسمى.' },
    optionRationales: [
      { en: 'Feels unsafe is subjective impression without observable detail.', ar: 'يبدو غير آمن انطباع ذاتي دون تفصيل قابل ملاحظة.' },
      { en: 'Correct — specific counted finding with location is objective recording.', ar: 'صحيح — نتيجة محددة معدودة بموقع تسجيل موضوعي.' },
      { en: 'People do not care judges motives without evidence.', ar: 'ناس لا يهتمون يحكم دوافع دون دليل.' },
      { en: 'Area is poor is vague label, not observation.', ar: 'منطقة فقيرة وسم غامض، لا ملاحظة.' },
    ],
  },
  'q-L13-008-05': {
    vignette: { en: 'A street quiet at noon becomes crowded after school ends.', ar: 'شارع هادئ ظهراً يصبح مزدحماً بعد انتهاء مدرسة.' },
    optionRationales: [
      { en: 'Checklist completion is not reason for repeat timing.', ar: 'إكمال قائمة فحص ليس سبب توقيت تكرار.' },
      { en: 'Correct — activity, traffic and people present vary by time.', ar: 'صحيح — نشاط ومرور وناس حاضرون يختلفون بوقت.' },
      { en: 'Communities do not move away between survey visits.', ar: 'مجتمعات لا تنتقل بعيداً بين زيارات مسح.' },
      { en: 'Resident conversation complements observation at varied times.', ar: 'حديث مقيمين يكمل ملاحظة بأوقات متنوعة.' },
    ],
  },
  'q-L13-008-06': {
    vignette: { en: 'No pharmacy exists anywhere within a large residential district.', ar: 'لا صيدلية موجودة في أي مكان داخل حي سكني كبير.' },
    optionRationales: [
      { en: 'Opening pharmacy exceeds nurse role and resources.', ar: 'فتح صيدلية يتجاوز دور ممرضة ومواردها.' },
      { en: 'Correct — travel distance and unfilled prescriptions quantify access problem.', ar: 'صحيح — مسافة سفر ووصفات غير مصروفة تقيس مشكلة وصول.' },
      { en: 'Missing pharmacy suggests access gap, not good health.', ar: 'صيدلية مفقودة تشير فجوة وصول، لا صحة جيدة.' },
      { en: 'Reporting residents blames them for service absence.', ar: 'إبلاغ مقيمين يلومهم غياب خدمة.' },
    ],
  },
  'q-L13-008-07': {
    vignette: { en: 'A busy community centre hosts residents committee activities daily.', ar: 'مركز مجتمع مشغول يستضيف أنشطة لجنة مقيمين يومياً.' },
    optionRationales: [
      { en: 'Boarded shops indicate economic decline and vacancy.', ar: 'محلات مغلقة ألواح تشير تراجعاً اقتصادياً وشغوراً.' },
      { en: 'Correct — active committee and centre are community strengths assets.', ar: 'صحيح — لجنة نشطة ومركز أصول قوة مجتمع.' },
      { en: 'Standing water risks mosquitoes and infection spread.', ar: 'ماء راكد يخاطر بعوض وانتشار عدوى.' },
      { en: 'No green space removes recreation and cooling benefit.', ar: 'لا مساحة خضراء تزيل منفعة ترفيه وتبريد.' },
    ],
  },
  'q-L13-008-08': {
    vignette: { en: 'A tidy street hides overcrowding and hunger indoors unseen.', ar: 'شارع مرتب يخفي اكتظاظاً وجوعاً داخلاً غير مرئي.' },
    optionRationales: [
      { en: 'Survey uses observation, not laboratory samples mainly.', ar: 'مسح يستخدم ملاحظة، لا عينات مختبر أساساً.' },
      { en: 'Correct — observer moment view misses hidden indoor problems.', ar: 'صحيح — رؤية مراقب لحظية تفوت مشكلات داخلية مخفية.' },
      { en: 'Simple observation needs no statistical software package.', ar: 'ملاحظة بسيطة لا تحتاج حزمة برامج إحصائية.' },
      { en: 'Surveys can repeat across times and seasons.', ar: 'مسوحات تستطيع تكرار عبر أوقات ومواسم.' },
    ],
  },
  'q-L13-008-09': {
    vignette: { en: 'Children walk beside busy road lacking any safe crossing.', ar: 'أطفال يمشون بجانب طريق مشغول يفتقر أي عبور آمن.' },
    optionRationales: [
      { en: 'Library and park are community assets generally.', ar: 'مكتبة وحديقة أصول مجتمع عموماً.' },
      { en: 'Correct — busy road, no crossing and child pedestrians signal injury risk.', ar: 'صحيح — طريق مشغول ولا عبور وأطفال مشاة تشير خطر إصابة.' },
      { en: 'Pharmacy and clinic improve health service access.', ar: 'صيدلية وعيادة تحسنان وصول خدمة صحية.' },
      { en: 'Places of worship are social assets, not hazards.', ar: 'أماكن عبادة أصول اجتماعية، لا مخاطر.' },
    ],
  },
  'q-L13-008-10': {
    vignette: { en: 'Residents report winter flooding entering ground-floor homes annually.', ar: 'مقيمون يبلغون فيضان شتاء يدخل منازل طابق أرضي سنوياً.' },
    optionRationales: [
      { en: 'Flooding affects respiratory, skin and mental health directly.', ar: 'فيضان يؤثر صحة تنفسية وجلدية ونفسية مباشرة.' },
      { en: 'Correct — linking flood reports to health data prompts authority action.', ar: 'صحيح — ربط بلاغات فيضان بيانات صحية يحث إجراء سلطة.' },
      { en: 'Moving away advice ignores housing constraints residents face.', ar: 'نصيحة انتقال بعيداً تتجاهل قيود سكن يواجهها مقيمون.' },
      { en: 'Anecdote filing wastes actionable environmental health evidence.', ar: 'حفظ حكاية يهدر دليل صحة بيئية قابل إجراء.' },
    ],
  },
  'q-L13-008-11': {
    vignette: { en: 'Survey observations combine with statistics and resident interviews.', ar: 'ملاحظات مسح تتحد إحصاءات ومقابلات مقيمين.' },
    optionRationales: [
      { en: 'Diagnosis synthesises sources; survey is only one input.', ar: 'تشخيص يركب مصادر؛ مسح مدخل واحد فقط.' },
      { en: 'Correct — survey feeds data into broader community diagnosis.', ar: 'صحيح — مسح يغذي بيانات تشخيص مجتمع أوسع.' },
      { en: 'Diagnosis depends partly on survey observations gathered.', ar: 'تشخيص يعتمد جزئياً ملاحظات مسح مجموعة.' },
      { en: 'Survey precedes diagnosis so findings inform it.', ar: 'مسح يسبق تشخيصاً لتفيد نتائج به.' },
    ],
  },
  'q-L13-008-12': {
    vignette: { en: 'Older people wait unsheltered in rain at bus stop.', ar: 'مسنون ينتظرون دون مأوى بمطر عند موقف حافلة.' },
    optionRationales: [
      { en: 'Staying home isolates them and removes independence.', ar: 'بقاء منزل يعزلهم ويزيل استقلالاً.' },
      { en: 'Correct — waiting time and destinations evidence shelter need to authorities.', ar: 'صحيح — وقت انتظار ووجهات دليل حاجة مأوى لسلطات.' },
      { en: 'Transport access determines clinic, food and social participation.', ar: 'وصول مواصلات يحدد عيادة وغذاء ومشاركة اجتماعية.' },
      { en: 'Umbrellas are temporary kindness, not systemic solution.', ar: 'مظلات لطف مؤقت، لا حل نظامي.' },
    ],
  },
  // quiz-NV-L13-009 — Community Diagnosis and Priority Setting
  'q-L13-009-01': {
    vignette: { en: 'A team writes diagnosis for falls among older district residents.', ar: 'فريق يكتب تشخيصاً لسقوط بين مقيمين مسنين بحي.' },
    optionRationales: [
      { en: 'Numbers alone omit population, evidence and contributing causes.', ar: 'أعداد وحدها تحذف سكاناً ودليلاً وأسباباً مساهمة.' },
      { en: 'Correct — population, problem, evidence and factors make diagnosis usable.', ar: 'صحيح — سكان ومشكلة ودليل وعوامل تجعل تشخيصاً قابل استخدام.' },
      { en: 'Staff names do not describe community health problem.', ar: 'أسماء طاقم لا تصف مشكلة صحة مجتمع.' },
      { en: 'Hospital budget is resource context, not diagnosis content.', ar: 'ميزانية مستشفى سياق موارد، لا محتوى تشخيص.' },
    ],
  },
  'q-L13-009-02': {
    vignette: { en: 'Falls data link poor lighting and missing handrails locally.', ar: 'بيانات سقوط تربط إضاءة سيئة ودرابزين مفقود محلياً.' },
    optionRationales: [
      { en: 'Vague statement lacks population, magnitude, evidence and causes.', ar: 'عبارة غامضة تفتقر سكاناً وحجماً ودليلاً وأسباباً.' },
      { en: 'Correct — specified population, measured problem and factors guide action.', ar: 'صحيح — سكان محددون ومشكلة مقاسة وعوامل توجه إجراء.' },
      { en: 'National problem statement gives no local actionable detail.', ar: 'عبارة مشكلة وطنية لا تعطي تفصيلاً محلياً قابل إجراء.' },
      { en: 'We should act expresses intention without diagnosis evidence.', ar: 'يجب أن نتصرف يعبر نية دون دليل تشخيص.' },
    ],
  },
  'q-L13-009-03': {
    vignette: { en: 'A panel ranks community problems using agreed criteria beforehand.', ar: 'لجنة ترتب مشكلات مجتمع بمعايير متفق عليها مسبقاً.' },
    optionRationales: [
      { en: 'Magnitude measures how many people problem affects.', ar: 'حجم يقيس كم ناس تؤثر مشكلة.' },
      { en: 'Feasibility asks whether intervention can realistically succeed.', ar: 'جدوى تسأل إن تدخلاً يستطيع نجاحاً واقعياً.' },
      { en: 'Correct — manager popularity is bias, not legitimate priority criterion.', ar: 'صحيح — شعبية مديرين تحيز، لا معيار أولوية مشروع.' },
      { en: 'Community concern ensures priorities reflect residents lived priorities.', ar: 'اهتمام مجتمع يضمن أولويات تعكس أولويات مقيمين معيشة.' },
    ],
  },
  'q-L13-009-04': {
    vignette: { en: 'Rare fatal outbreak competes with common mild illness programme.', ar: 'تفشٍ مميت نادر ينافس برنامج مرض خفيف شائع.' },
    optionRationales: [
      { en: 'Magnitude counts affected people, favouring common mild problem.', ar: 'حجم يعد ناساً متأثرين، مفضلاً مشكلة خفيفة شائعة.' },
      { en: 'Correct — severity captures death and disability per case.', ar: 'صحيح — شدة تلتقط وفاة وإعاقة لكل حالة.' },
      { en: 'Feasibility concerns intervention practicality, not harm seriousness.', ar: 'جدوى تخص عملية تدخل، لا خطورة ضرر.' },
      { en: 'Community concern reflects worry, not clinical seriousness directly.', ar: 'اهتمام مجتمع يعكس قلقاً، لا خطورة سريرية مباشرة.' },
    ],
  },
  'q-L13-009-05': {
    vignette: { en: 'Residents write ideas silently before group discussion begins.', ar: 'مقيمون يكتبون أفكاراً بصمت قبل بدء نقاش مجموعة.' },
    optionRationales: [
      { en: 'Speed is not main advantage of nominal group method.', ar: 'سرعة ليست ميزة رئيسية طريقة مجموعة اسمية.' },
      { en: 'Correct — independent ideas first prevent senior voices dominating ranking.', ar: 'صحيح — أفكار مستقلة أولاً تمنع أصواتاً أقدم هيمنة ترتيب.' },
      { en: 'Participants are essential source of ideas and ranking.', ar: 'مشاركون مصدر أساسي أفكار وترتيب.' },
      { en: 'Consensus ranking does not produce statistical significance testing.', ar: 'ترتيب إجماع لا ينتج اختبار دلالة إحصائية.' },
    ],
  },
  'q-L13-009-06': {
    vignette: { en: 'Criteria are agreed before any problems are ranked.', ar: 'معايير تُتفق قبل ترتيب أي مشكلات.' },
    optionRationales: [
      { en: 'Report length is irrelevant beside fair decision process.', ar: 'طول تقرير غير ذي صلة بجانب عملية قرار عادلة.' },
      { en: 'Correct — pre-set criteria stop loudest senior voice deciding outcome.', ar: 'صحيح — معايير مسبقة توقف صوتاً أقدم أعلى قرار نتيجة.' },
      { en: 'Data still needed to score each criterion.', ar: 'بيانات ما زالت مطلوبة تسجيل كل معيار.' },
      { en: 'Fair process cannot guarantee funders will pay.', ar: 'عملية عادلة لا تستطيع ضمان ممولين سيدفعون.' },
    ],
  },
  'q-L13-009-07': {
    vignette: { en: 'A falls programme sets measurable target with timeframe specified.', ar: 'برنامج سقوط يضع هدفاً قابل قياس بإطار زمني محدد.' },
    optionRationales: [
      { en: 'Improve health is vague, unmeasurable and timeless objective.', ar: 'تحسين صحة هدف غامض غير قابل قياس ودون زمن.' },
      { en: 'Correct — population, outcome, amount and timeframe make objective measurable.', ar: 'صحيح — سكان ونتيجة وكمية وإطار زمني تجعل هدفاً قابل قياس.' },
      { en: 'More sessions counts activity, not health outcome achieved.', ar: 'جلسات أكثر تعد نشاطاً، لا نتيجة صحية محققة.' },
      { en: 'Working with council is process, not measurable objective.', ar: 'عمل مع مجلس عملية، لا هدف قابل قياس.' },
    ],
  },
  'q-L13-009-08': {
    vignette: { en: 'Residents want youth sports; data show childhood asthma burden.', ar: 'مقيمون يريدون رياضة شباب؛ بيانات تظهر عبء ربو طفولة.' },
    optionRationales: [
      { en: 'Ignoring residents destroys trust and community ownership.', ar: 'تجاهل مقيمين يدمر ثقة وملكية مجتمع.' },
      { en: 'Correct — open trade-off discussion can combine or sequence both priorities.', ar: 'صحيح — نقاش مقايضة مفتوح يستطيع جمع أو تسلسل أولويتين.' },
      { en: 'Community request alone ignores serious measured asthma burden.', ar: 'طلب مجتمع وحده يتجاهل عبء ربو مقاساً خطيراً.' },
      { en: 'Delaying both wastes year while problems continue.', ar: 'تأخير اثنين يهدر سنة بينما مشكلات تواصل.' },
    ],
  },
  'q-L13-009-09': {
    vignette: { en: 'A planner scores problems using Hanlon priority method.', ar: 'مخططة تسجل مشكلات بطريقة هانلون أولوية.' },
    optionRationales: [
      { en: 'Cost and staffing are feasibility inputs, not Hanlon core.', ar: 'تكلفة وتوظيف مدخلات جدوى، لا جوهر هانلون.' },
      { en: 'Correct — size, seriousness and intervention effectiveness combine in Hanlon scoring.', ar: 'صحيح — حجم وخطورة وفعالية تدخل تتحد تسجيل هانلون.' },
      { en: 'Opinion alone ignores magnitude, severity and effectiveness evidence.', ar: 'رأي وحده يتجاهل دليل حجم وشدة وفعالية.' },
      { en: 'Bed occupancy measures hospital use, not community priority.', ar: 'إشغال أسرة يقيس استخدام مستشفى، لا أولوية مجتمع.' },
    ],
  },
  'q-L13-009-10': {
    vignette: { en: 'Baseline falls data are collected before lighting improvements begin.', ar: 'بيانات سقوط أساسية تُجمع قبل بدء تحسينات إضاءة.' },
    optionRationales: [
      { en: 'Writing ease is trivial beside missing baseline problem.', ar: 'سهولة كتابة تافهة بجانب مشكلة أساس مفقود.' },
      { en: 'Correct — baseline and indicators must precede intervention for comparison.', ar: 'صحيح — أساس ومؤشرات يجب سبق تدخل لمقارنة.' },
      { en: 'Evaluation serves accountability and learning, not community only.', ar: 'تقييم يخدم مساءلة وتعلماً، لا مجتمعاً فقط.' },
      { en: 'Objectives define what evaluation indicators should measure.', ar: 'أهداف تعرف ما يجب مؤشرات تقييم قياسه.' },
    ],
  },
  'q-L13-009-11': {
    vignette: { en: 'Four community problems await ranking for limited programme resources.', ar: 'أربع مشكلات مجتمع تنتظر ترتيباً لموارد برنامج محدودة.' },
    optionRationales: [
      { en: 'Correct — staffing capacity and problem trends affect feasible priority order.', ar: 'صحيح — سعة توظيف واتجاهات مشكلة تؤثر ترتيب أولوية مجدٍ.' },
      { en: 'Manager names do not inform problem ranking.', ar: 'أسماء مديرين لا تفيد ترتيب مشكلة.' },
      { en: 'Hospital architecture rarely changes community problem priorities.', ar: 'عمارة مستشفى نادراً تغير أولويات مشكلة مجتمع.' },
      { en: 'Car numbers are irrelevant unless transport problem specified.', ar: 'أعداد سيارات غير ذات صلة ما لم مشكلة مواصلات محددة.' },
    ],
  },
  'q-L13-009-12': {
    vignette: { en: 'New data show a previously minor problem rising rapidly.', ar: 'بيانات جديدة تظهر مشكلة صغيرة سابقاً ترتفع سريعاً.' },
    optionRationales: [
      { en: 'Permanent priorities ignore changing burden and resources.', ar: 'أولويات دائمة تتجاهل عبئاً وموارد متغيرة.' },
      { en: 'Correct — review priorities when data, resources or concern change.', ar: 'صحيح — راجع أولويات عندما بيانات أو موارد أو اهتمام يتغير.' },
      { en: 'Local evidence and community concern also shape priorities.', ar: 'دليل محلي واهتمام مجتمع يشكلان أولويات أيضاً.' },
      { en: 'Nurse-alone priorities lack community legitimacy and input.', ar: 'أولويات ممرضة وحدها تفتقر شرعية مجتمع ومدخلاته.' },
    ],
  },
};
