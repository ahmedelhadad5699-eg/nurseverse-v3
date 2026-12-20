/**
 * Phase 50 question depth, batch 50 — quiz-NV-L16-030 (Six Sigma and
 * Reducing Variation in Care), quiz-NV-L16-031 (Clinical Audit),
 * quiz-NV-L16-032 (Measuring Quality), quiz-NV-L16-033 (Patient
 * Experience and Satisfaction), quiz-NV-L16-034 (Surgical Safety
 * Checklists and the WHO Checklist) and quiz-NV-L16-035 (High-Alert
 * Medications and Double-Checking Systems).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH50_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L16-030 — Six Sigma and Reducing Variation in Care
  'q-L16-030-01': {
    vignette: { en: 'Specimen labels differ wildly between two busy hospital wards.', ar: 'ملصقات العينات تختلف بشدة بين جناحين مزدحمين بالمستشفى.' },
    optionRationales: [
      { en: 'Removing waiting is lean thinking about flow, not six sigma.', ar: 'إزالة الانتظار تفكير لين حول التدفق، لا ستة سيغما.' },
      { en: 'Correct — six sigma uses data to reduce variation and defects.', ar: 'صحيح — ستة سيغما تستخدم البيانات لتقليل التباين والعيوب.' },
      { en: 'Cutting staffing cost is a budget goal, not the method aim.', ar: 'خفض تكلفة التوظيف هدف ميزانية، لا هدف المنهجية.' },
      { en: 'More documentation alone never defines six sigma improvement work.', ar: 'توثيق أكثر وحده لا يعرّف عمل تحسين ستة سيغما أبداً.' },
    ],
  },
  'q-L16-030-02': {
    vignette: { en: 'A project team pins its improvement sequence on the wall.', ar: 'فريق مشروع يعلّق تسلسل تحسينه على الحائط للجميع.' },
    optionRationales: [
      { en: 'Correct — define, measure, analyse, improve and control form DMAIC.', ar: 'صحيح — عرّف وقِس وحلّل وحسّن وتحكّم تشكّل DMAIC.' },
      { en: 'Design and audit wording invents a sequence six sigma rejects.', ar: 'صياغة التصميم والتدقيق تخترع تسلسلاً ترفضه ستة سيغما.' },
      { en: 'Document and check wording is not the DMAIC sequence.', ar: 'صياغة التوثيق والفحص ليست تسلسل DMAIC المعروف.' },
      { en: 'Decide and close wording misses measuring and analysing entirely.', ar: 'صياغة القرار والإغلاق تفوت القياس والتحليل تماماً.' },
    ],
  },
  'q-L16-030-03': {
    vignette: { en: 'Rejected specimens pile up for several different reasons weekly.', ar: 'عينات مرفوضة تتراكم لأسباب مختلفة عدة كل أسبوع.' },
    optionRationales: [
      { en: 'Control charts track stability over time, not ranked causes.', ar: 'مخططات التحكم تتبع الاستقرار عبر الوقت، لا أسباباً مرتبة.' },
      { en: 'Correct — a Pareto chart ranks causes by their frequency.', ar: 'صحيح — مخطط باريتو يرتب الأسباب حسب تكرار حدوثها.' },
      { en: 'Run charts show trends over time without ranking causes.', ar: 'مخططات التشغيل تظهر اتجاهات عبر الوقت دون ترتيب أسباب.' },
      { en: 'Gantt charts schedule project tasks, not cause frequency.', ar: 'مخططات غانت تجدول مهام المشروع، لا تكرار الأسباب.' },
    ],
  },
  'q-L16-030-04': {
    vignette: { en: 'Falls bounce up and down month after month unpredictably.', ar: 'السقوط يتذبذب صعوداً وهبوطاً شهراً بعد شهر دون توقع.' },
    optionRationales: [
      { en: 'Responsibility lists belong in rosters, not control charting.', ar: 'قوائم المسؤوليات مكانها الجداول، لا مخططات التحكم.' },
      { en: 'Correct — control charts separate normal variation from real change.', ar: 'صحيح — مخططات التحكم تفصل التباين الطبيعي عن تغيير حقيقي.' },
      { en: 'Incident documentation records events, not process stability patterns.', ar: 'توثيق الحوادث يسجل أحداثاً، لا أنماط استقرار عملية.' },
      { en: 'Dose calculation is prescribing work, never a chart purpose.', ar: 'حساب الجرعات عمل وصف، وليس غرض مخطط أبداً.' },
    ],
  },
  'q-L16-030-05': {
    vignette: { en: 'A celebrated improvement quietly fades after the project team leaves.', ar: 'تحسين مُحتفى به يبهت بهدوء بعد مغادرة فريق المشروع.' },
    optionRationales: [
      { en: 'Closing paperwork alone protects nothing once attention moves away.', ar: 'إغلاق الأوراق وحده لا يحمي شيئاً حين ينتقل الانتباه.' },
      { en: 'Correct — control prevents improvement decaying after attention moves on.', ar: 'صحيح — التحكم يمنع تحلل التحسين بعد انتقال الانتباه.' },
      { en: 'Raising workload is a harm, not the control purpose.', ar: 'رفع عبء العمل ضرر، لا غرض مرحلة التحكم.' },
      { en: 'Control depends on continued measurement rather than replacing it.', ar: 'التحكم يعتمد على قياس مستمر بدلاً من استبداله.' },
    ],
  },
  'q-L16-030-06': {
    vignette: { en: 'Leaders choose between quick tests and a hospital-wide project.', ar: 'قادة يختارون بين اختبارات سريعة ومشروع على مستوى المستشفى.' },
    optionRationales: [
      { en: 'One forgotten label suits a small local PDSA test.', ar: 'ملصق منسي واحد يناسب اختبار PDSA محلياً صغيراً.' },
      { en: 'Correct — persistent unexplained rejection across sites suits six sigma.', ar: 'صحيح — رفض مستمر غير مفسر عبر المواقع يناسب ستة سيغما.' },
      { en: 'A single noise complaint needs local response, not six sigma.', ar: 'شكوى ضوضاء واحدة تحتاج استجابة محلية، لا ستة سيغما.' },
      { en: 'Form preference is a design choice, not complex variation.', ar: 'تفضيل نموذج خيار تصميم، لا تباين معقد غامض.' },
    ],
  },
  'q-L16-030-07': {
    vignette: { en: 'Two wards count the same defect in opposite ways.', ar: 'جناحان يحسبان العيب نفسه بطريقتين متعاكستين تماماً.' },
    optionRationales: [
      { en: 'Bad measurement slows learning by forcing repeated rechecking later.', ar: 'قياس سيئ يبطئ التعلم بفرض إعادة فحص متكررة لاحقاً.' },
      { en: 'Correct — unreliable measurement invalidates conclusions and wastes improvement effort.', ar: 'صحيح — قياس غير موثوق يبطل الاستنتاجات ويهدر جهد التحسين.' },
      { en: 'Engagement falls when staff distrust the numbers shown.', ar: 'الانخراط ينخفض حين لا يثق الطاقم بالأرقام المعروضة.' },
      { en: 'Nothing guarantees improvement, least of all faulty measurement.', ar: 'لا شيء يضمن التحسين، خصوصاً قياساً معيباً غير موثوق.' },
    ],
  },
  'q-L16-030-08': {
    vignette: { en: 'A dashboard glows green while patients still feel unsafe.', ar: 'لوحة مؤشرات تتوهج خضراء بينما المرضى ما زالوا يشعرون بعدم أمان.' },
    optionRationales: [
      { en: 'Six sigma usually involves many staff across the process.', ar: 'ستة سيغما تشمل عادة طاقماً كثيراً عبر العملية.' },
      { en: 'Correct — easy metrics may displace what matters to patients.', ar: 'صحيح — مقاييس سهلة قد تزيح ما يهم المرضى فعلاً.' },
      { en: 'The method is built entirely around collecting reliable data.', ar: 'المنهجية مبنية كلياً حول جمع بيانات موثوقة دقيقة.' },
      { en: 'Hospitals use six sigma widely, so impossibility is false.', ar: 'المستشفيات تستخدم ستة سيغما واسعاً، فالاستحالة ادعاء خاطئ.' },
    ],
  },
  'q-L16-030-09': {
    vignette: { en: 'A nurse compares two improvement approaches before choosing one.', ar: 'ممرضة تقارن منهجي تحسين قبل اختيار واحد منهما.' },
    optionRationales: [
      { en: 'This reverses both methods and their actual improvement targets.', ar: 'هذا يعكس المنهجين وهدفي تحسينهما الفعليين معاً.' },
      { en: 'Correct — lean improves flow; six sigma reduces variation defects.', ar: 'صحيح — لين يحسن التدفق؛ وستة سيغما تقلل تباين العيوب.' },
      { en: 'Shared tools do not make the two approaches identical.', ar: 'أدوات مشتركة لا تجعل المنهجين متطابقين في الهدف.' },
      { en: 'Both approaches transferred successfully into healthcare long ago.', ar: 'كلا المنهجين انتقل بنجاح إلى الرعاية الصحية منذ زمن.' },
    ],
  },
  'q-L16-030-10': {
    vignette: { en: 'A team brainstorms why discharge summaries arrive so late.', ar: 'فريق يعصف ذهنياً لماذا تصل ملخصات الخروج متأخرة جداً.' },
    optionRationales: [
      { en: 'Ranking by frequency is the Pareto chart job specifically.', ar: 'الترتيب بالتكرار مهمة مخطط باريتو تحديداً دون غيره.' },
      { en: 'Correct — fishbone diagrams group possible causes into categories.', ar: 'صحيح — مخططات عظمة السمكة تجمع أسباباً محتملة في فئات.' },
      { en: 'Timelines belong to Gantt charts and project plans.', ar: 'الخطوط الزمنية مكانها مخططات غانت وخطط المشاريع.' },
      { en: 'Cost calculation needs finance data, not cause categories.', ar: 'حساب التكلفة يحتاج بيانات مالية، لا فئات أسباب.' },
    ],
  },
  'q-L16-030-11': {
    vignette: { en: 'Auditors disagree about what counts as a late dose.', ar: 'مدققون يختلفون حول ما يُعد جرعة متأخرة فعلاً.' },
    optionRationales: [
      { en: 'Vagueness makes observers count different things every time.', ar: 'الغموض يجعل المراقبين يحسبون أشياء مختلفة كل مرة.' },
      { en: 'Correct — specific measurable definitions make observers count identically.', ar: 'صحيح — تعريفات محددة قابلة للقياس تجعل المراقبين يحسبون بتطابق.' },
      { en: 'Frontline staff should help define defects they record.', ar: 'طاقم الخط الأمامي يجب أن يساعد بتعريف عيوب يسجلها.' },
      { en: 'Weekly definition changes destroy comparability of trend data.', ar: 'تغيير التعريف أسبوعياً يدمر قابلية مقارنة بيانات الاتجاه.' },
    ],
  },
  'q-L16-030-12': {
    vignette: { en: 'Months after handover, leaders ask whether gains truly held.', ar: 'بعد أشهر من التسليم، قادة يسألون هل صمدت المكاسب فعلاً.' },
    optionRationales: [
      { en: 'A signed report proves paperwork, not sustained process performance.', ar: 'تقرير موقع يثبت أوراقاً، لا أداء عملية مستداماً.' },
      { en: 'Correct — sustained low defects on control charts prove holding.', ar: 'صحيح — عيوب منخفضة مستدامة على مخططات تحكم تثبت الصمود.' },
      { en: 'Meeting attendance says nothing about defect rates afterwards.', ar: 'حضور اجتماع لا يقول شيئاً عن معدلات عيوب لاحقاً.' },
      { en: 'Spending a budget never demonstrates improvement was sustained.', ar: 'إنفاق ميزانية لا يثبت أبداً أن التحسين استدام.' },
    ],
  },
  // quiz-NV-L16-031 — Clinical Audit
  'q-L16-031-01': {
    vignette: { en: 'A ward compares its falls assessments against national guidance.', ar: 'جناح يقارن تقييمات سقوطه بالإرشادات الوطنية المعتمدة حالياً.' },
    optionRationales: [
      { en: 'Generating new knowledge describes research, not clinical audit.', ar: 'توليد معرفة جديدة يصف البحث، لا التدقيق السريري.' },
      { en: 'Correct — audit compares practice with standards and improves gaps.', ar: 'صحيح — التدقيق يقارن الممارسة بمعايير ويحسن الفجوات.' },
      { en: 'Disciplinary review judges people; audit examines practice systems.', ar: 'مراجعة تأديبية تحاكم أشخاصاً؛ والتدقيق يفحص أنظمة ممارسة.' },
      { en: 'Financial inspection checks money, not clinical practice standards.', ar: 'تفتيش مالي يفحص أموالاً، لا معايير ممارسة سريرية.' },
    ],
  },
  'q-L16-031-02': {
    vignette: { en: 'After changes, the team returns to measure practice again.', ar: 'بعد التغييرات، يعود الفريق لقياس الممارسة مجدداً بدقة.' },
    optionRationales: [
      { en: 'Choosing topics starts audits and one-off collections alike.', ar: 'اختيار موضوعات يبدأ تدقيقات وجمعاً لمرة واحدة معاً.' },
      { en: 'Correct — re-auditing after change distinguishes audit from collection.', ar: 'صحيح — إعادة التدقيق بعد تغيير تميز التدقيق عن الجمع.' },
      { en: 'Reports can end any data exercise without improvement.', ar: 'تقارير قد تنهي أي تمرين بيانات دون تحسين.' },
      { en: 'Sampling happens in both audit and simple collection.', ar: 'أخذ العينات يحدث في التدقيق والجمع البسيط معاً.' },
    ],
  },
  'q-L16-031-03': {
    vignette: { en: 'A new auditor must pick her very first topic.', ar: 'مدققة جديدة يجب أن تختار موضوعها الأول تماماً.' },
    optionRationales: [
      { en: 'Rare yearly cases give too little data to improve.', ar: 'حالات سنوية نادرة تعطي بيانات أقل من التحسين.' },
      { en: 'Correct — high-volume high-risk processes offer greatest improvement potential.', ar: 'صحيح — عمليات عالية حجم وخطورة تقدم أكبر إمكان تحسين.' },
      { en: 'Uniform preference is opinion, not a quality standard.', ar: 'تفضيل زي رأي شخصي، لا معيار جودة سريري.' },
      { en: 'Marketing campaigns sit outside clinical audit purposes entirely.', ar: 'حملات تسويق خارج أغراض التدقيق السريري تماماً.' },
    ],
  },
  'q-L16-031-04': {
    vignette: { en: 'A team drafts the standard its practice will meet.', ar: 'فريق يصوغ المعيار الذي ستلتقي به ممارسته.' },
    optionRationales: [
      { en: 'Correct — sourced standards need explicit criteria for legitimate exceptions.', ar: 'صحيح — معايير موثقة تحتاج معايير صريحة لاستثناءات مشروعة.' },
      { en: 'One clinician opinion is neither sourced nor defensible.', ar: 'رأي سريري واحد لا موثق ولا قابل للدفاع.' },
      { en: 'Undefined measurement makes comparison impossible and unfair always.', ar: 'قياس غير معرف يجعل المقارنة مستحيلة وغير عادلة دائماً.' },
      { en: 'Financial targets cannot define good clinical practice standards.', ar: 'أهداف مالية لا تعرّف معايير ممارسة سريرية جيدة.' },
    ],
  },
  'q-L16-031-05': {
    vignette: { en: 'A busy ward wonders how many records to review.', ar: 'جناح مزدحم يتساءل كم سجلاً يجب مراجعته.' },
    optionRationales: [
      { en: 'Reviewing every historical case wastes effort without benefit.', ar: 'مراجعة كل حالة تاريخية تهدر جهداً دون فائدة.' },
      { en: 'Correct — small well-defined consecutive samples suit most audits.', ar: 'صحيح — عينات متتالية صغيرة معرفة جيداً تناسب معظم التدقيقات.' },
      { en: 'Bad cases only bias findings and hide typical practice.', ar: 'حالات سيئة فقط تحيز نتائج وتخفي ممارسة نموذجية.' },
      { en: 'Manager-chosen cases invite selection bias into the audit.', ar: 'حالات يختارها مدير تدعو تحيز اختيار للتدقيق.' },
    ],
  },
  'q-L16-031-06': {
    vignette: { en: 'Several audited records lack the required assessment entry.', ar: 'سجلات مدققة عدة تفتقر إدخال التقييم المطلوب.' },
    optionRationales: [
      { en: 'Quiet exclusion hides the very gap audit should reveal.', ar: 'استبعاد هادئ يخفي الفجوة ذاتها التي يكشفها التدقيق.' },
      { en: 'Correct — incomplete records count as exceptions, keeping gaps visible.', ar: 'صحيح — سجلات ناقصة تُحسب استثناءات، وتبقي الفجوات ظاهرة.' },
      { en: 'Inventing retrospective values falsifies the audit evidence base.', ar: 'اختراع قيم بأثر رجعي يزور قاعدة أدلة التدقيق.' },
      { en: 'Missing documentation is itself meaningful quality data here.', ar: 'توثيق مفقود بحد ذاته بيانات جودة ذات معنى هنا.' },
    ],
  },
  'q-L16-031-07': {
    vignette: { en: 'Audit findings sit unread in an inbox for months.', ar: 'نتائج تدقيق تجلس غير مقروءة في بريد لأشهر.' },
    optionRationales: [
      { en: 'Delayed corporate publication arrives after momentum has died.', ar: 'نشر مؤسسي متأخر يصل بعد موت الزخم تماماً.' },
      { en: 'Correct — prompt actionable non-punitive feedback drives practice change.', ar: 'صحيح — تغذية فورية قابلة للتنفيذ غير عقابية تقود تغيير ممارسة.' },
      { en: 'Ranking individuals creates fear and gaming, not improvement.', ar: 'ترتيب أفراد يخلق خوفاً وتلاعباً، لا تحسيناً حقيقياً.' },
      { en: 'Hiding results from clinicians prevents any practice change.', ar: 'إخفاء نتائج عن سريريين يمنع أي تغيير ممارسة.' },
    ],
  },
  'q-L16-031-08': {
    vignette: { en: 'Nurses cannot find the falls form buried in menus.', ar: 'ممرضات لا يجدن نموذج السقوط مدفوناً في قوائم.' },
    optionRationales: [
      { en: 'Memos cannot fix a form staff cannot find.', ar: 'مذكرات لا تصلح نموذجاً لا يجده الطاقم أصلاً.' },
      { en: 'Correct — redesign the system so assessment is unmissable.', ar: 'صحيح — أعد تصميم النظام ليصبح التقييم لا يُفوّت.' },
      { en: 'Discipline punishes nurses for a system design fault.', ar: 'تأديب يعاقب ممرضات على خطأ تصميم نظام.' },
      { en: 'Stopping audit hides falls risk without reducing it.', ar: 'إيقاف تدقيق يخفي خطر سقوط دون تقليله.' },
    ],
  },
  'q-L16-031-09': {
    vignette: { en: 'A student confuses audit approval with research ethics review.', ar: 'طالبة تخلط موافقة تدقيق بمراجعة أخلاقيات بحث.' },
    optionRationales: [
      { en: 'Different purposes and methods separate audit from research.', ar: 'أغراض وطرق مختلفة تفصل التدقيق عن البحث.' },
      { en: 'Correct — audit checks known practice; research tests new questions.', ar: 'صحيح — التدقيق يفحص ممارسة معروفة؛ والبحث يختبر أسئلة جديدة.' },
      { en: 'Standard-practice audit usually needs no ethics approval process.', ar: 'تدقيق ممارسة معيارية لا يحتاج عادة موافقة أخلاقيات.' },
      { en: 'Patient research generally requires ethical review before starting.', ar: 'بحث مرضى يتطلب عموماً مراجعة أخلاقية قبل البدء.' },
    ],
  },
  'q-L16-031-10': {
    vignette: { en: 'Leaders ask whether the audit cycle truly closed.', ar: 'قادة يسألون هل أُغلقت دورة التدقيق فعلاً.' },
    optionRationales: [
      { en: 'Filed reports prove documentation, not changed clinical practice.', ar: 'تقارير محفوظة تثبت توثيقاً، لا ممارسة سريرية متغيرة.' },
      { en: 'Correct — measured compliance improvement on re-audit proves closure.', ar: 'صحيح — تحسن التزام مقاس عند إعادة تدقيق يثبت إغلاقاً.' },
      { en: 'Presentation attendance never demonstrates practice actually improved afterwards.', ar: 'حضور عرض لا يثبت أبداً تحسن ممارسة لاحقاً.' },
      { en: 'Updating standards alone shows no measured practice change.', ar: 'تحديث معايير وحده لا يظهر تغيير ممارسة مقاساً.' },
    ],
  },
  'q-L16-031-11': {
    vignette: { en: 'Two auditors independently review identical records this morning.', ar: 'مدققان يراجعان سجلات متطابقة باستقلالية هذا الصباح.' },
    optionRationales: [
      { en: 'Duplicate review increases work, not reduces sample size.', ar: 'مراجعة مكررة تزيد عملاً، لا تقلل حجم عينة.' },
      { en: 'Correct — agreement checks reliability of definitions and collection.', ar: 'صحيح — اتفاق يفحص موثوقية تعريفات وجمع بيانات.' },
      { en: 'Double reviewing slows collection while improving its trustworthiness.', ar: 'مراجعة مزدوجة تبطئ جمعاً بينما تحسن جدارته بالثقة.' },
      { en: 'Finance satisfaction is unrelated to inter-rater agreement testing.', ar: 'رضا مالية لا علاقة له باختبار اتفاق مقيّمين.' },
    ],
  },
  'q-L16-031-12': {
    vignette: { en: 'A ward team receives audit findings at handover today.', ar: 'فريق جناح يتلقى نتائج تدقيق عند التسليم اليوم.' },
    optionRationales: [
      { en: 'Lengthy reports bury actions teams need to take.', ar: 'تقارير مطولة تدفن إجراءات يحتاجها الفريق لاتخاذها.' },
      { en: 'Correct — concise standard, performance and agreed changes enable action.', ar: 'صحيح — معيار وأداء وتغييرات متفق عليها موجزة تمكّن إجراء.' },
      { en: 'Ranking nurses breeds defensiveness rather than shared improvement.', ar: 'ترتيب ممرضات يولد دفاعية بدلاً من تحسين مشترك.' },
      { en: 'Named exception lists shame people without guiding change.', ar: 'قوائم استثناء مسماة تخجل أشخاصاً دون توجيه تغيير.' },
    ],
  },
  // quiz-NV-L16-032 — Measuring Quality
  'q-L16-032-01': {
    vignette: { en: 'A dashboard lists tonight staffing beside infection rates together.', ar: 'لوحة تسرد توظيف الليلة بجانب معدلات عدوى معاً.' },
    optionRationales: [
      { en: 'Correct — staffing levels are structural inputs to care.', ar: 'صحيح — مستويات توظيف مدخلات هيكلية للرعاية المقدمة.' },
      { en: 'Process measures what staff actually do for patients.', ar: 'عملية تقيس ما يفعله الطاقم فعلاً للمرضى.' },
      { en: 'Outcomes are results patients experience after receiving care.', ar: 'نتائج هي ما يختبره مرضى بعد تلقي رعاية.' },
      { en: 'Experience captures patient reports, not staffing establishment numbers.', ar: 'تجربة تلتقط تقارير مرضى، لا أعداد ملاك توظيف.' },
    ],
  },
  'q-L16-032-02': {
    vignette: { en: 'Theatre audits whether every checklist pause actually happened.', ar: 'غرفة عمليات تدقق هل حدثت كل وقفة قائمة فعلاً.' },
    optionRationales: [
      { en: 'Structure is resources available before care even begins.', ar: 'هيكل موارد متاحة قبل بدء رعاية أصلاً.' },
      { en: 'Correct — checklist completion measures care delivered, a process.', ar: 'صحيح — إكمال قائمة يقيس رعاية مقدمة، أي عملية.' },
      { en: 'Outcomes would be complications patients suffered after surgery.', ar: 'نتائج ستكون مضاعفات عاناها مرضى بعد جراحة.' },
      { en: 'Cost measures spending, not whether checklist happened.', ar: 'تكلفة تقيس إنفاقاً، لا هل حدثت قائمة.' },
    ],
  },
  'q-L16-032-03': {
    vignette: { en: 'Leaders review catheter infections across wards this quarter.', ar: 'قادة يراجعون عدوى قسطرة عبر أجنحة هذا الربع.' },
    optionRationales: [
      { en: 'Dispenser counts are structural resources, not patient results.', ar: 'أعداد موزعات موارد هيكلية، لا نتائج مرضى.' },
      { en: 'Correct — infection rate is an outcome patients experienced.', ar: 'صحيح — معدل عدوى نتيجة اختبرها مرضى فعلاً.' },
      { en: 'Training percentage measures preparation, a structural input.', ar: 'نسبة تدريب تقيس إعداداً، أي مدخل هيكلي.' },
      { en: 'Policy existence is structure, not harm that occurred.', ar: 'وجود سياسة هيكل، لا ضرر حدث فعلاً.' },
    ],
  },
  'q-L16-032-04': {
    vignette: { en: 'Two analysts calculate the same indicator differently today.', ar: 'محللان يحسبان المؤشر نفسه بشكل مختلف اليوم.' },
    optionRationales: [
      { en: 'Correct — clear numerator, denominator and exclusions define indicators.', ar: 'صحيح — بسط ومقام واستبعادات واضحة تعرّف مؤشرات بدقة.' },
      { en: 'Annual measurement hides trends needing timely clinical action.', ar: 'قياس سنوي يخفي اتجاهات تحتاج إجراء سريرياً في وقته.' },
      { en: 'Undefined sources make results irreproducible and untrustworthy always.', ar: 'مصادر غير معرفة تجعل نتائج غير قابلة تكرار وثقة دائماً.' },
      { en: 'Finance targets do not define clinical quality indicators.', ar: 'أهداف مالية لا تعرّف مؤشرات جودة سريرية.' },
    ],
  },
  'q-L16-032-05': {
    vignette: { en: 'A single monthly number triggers panic every few months.', ar: 'رقم شهري واحد يثير ذعراً كل بضعة أشهر.' },
    optionRationales: [
      { en: 'Appearance never justifies a measurement display choice clinically.', ar: 'مظهر لا يبرر أبداً خيار عرض قياس سريرياً.' },
      { en: 'Correct — charts reveal variation, preventing noise mistaken as change.', ar: 'صحيح — مخططات تكشف تبايناً، وتمنع ضوضاء تُحسب تغييراً.' },
      { en: 'Charts need repeated data points, not less data.', ar: 'مخططات تحتاج نقاط بيانات متكررة، لا بيانات أقل.' },
      { en: 'Targets still guide interpretation alongside variation charts.', ar: 'أهداف ما زالت توجه تفسيراً بجانب مخططات تباين.' },
    ],
  },
  'q-L16-032-06': {
    vignette: { en: 'A strict target makes complex patients suddenly unwelcome here.', ar: 'هدف صارم يجعل مرضى معقدين غير مرحب بهم فجأة هنا.' },
    optionRationales: [
      { en: 'Pressure usually reduces honesty rather than increasing it.', ar: 'ضغط يقلل صدقاً عادة بدلاً من زيادته أبداً.' },
      { en: 'Correct — strict targets invite avoidance and case reclassification gaming.', ar: 'صحيح — أهداف صارمة تدعو تجنباً وتلاعب إعادة تصنيف حالات.' },
      { en: 'Gaming can improve numbers while patient outcomes worsen.', ar: 'تلاعب قد يحسن أرقاماً بينما نتائج مرضى تسوء.' },
      { en: 'Targets increase data scrutiny, not remove collection need.', ar: 'أهداف تزيد تدقيق بيانات، لا تزيل حاجة جمع.' },
    ],
  },
  'q-L16-032-07': {
    vignette: { en: 'A falls programme chooses measures for its new dashboard.', ar: 'برنامج سقوط يختار مقاييس للوحته الجديدة القادمة.' },
    optionRationales: [
      { en: 'Fall counts alone cannot show programme delivery quality.', ar: 'أعداد سقوط وحدها لا تظهر جودة تقديم برنامج.' },
      { en: 'Correct — structure, process and outcome together balance measurement.', ar: 'صحيح — هيكل وعملية ونتيجة معاً توازن قياساً كاملاً.' },
      { en: 'Training hours ignore assessments delivered and injuries occurring.', ar: 'ساعات تدريب تتجاهل تقييمات مقدمة وإصابات حادثة.' },
      { en: 'Satisfaction alone misses whether injurious falls actually fell.', ar: 'رضا وحده يفوت هل انخفض سقوط مؤذٍ فعلاً.' },
    ],
  },
  'q-L16-032-08': {
    vignette: { en: 'A dashboard carries dozens of indicators nobody discusses.', ar: 'لوحة تحمل عشرات مؤشرات لا يناقشها أحد أبداً.' },
    optionRationales: [
      { en: 'Overload diffuses priorities instead of sharpening team focus.', ar: 'حمل زائد يشتت أولويات بدلاً من شحذ تركيز فريق.' },
      { en: 'Correct — excessive indicators diffuse attention and obscure priorities.', ar: 'صحيح — مؤشرات مفرطة تشتت انتباهاً وتحجب أولويات واضحة.' },
      { en: 'Unfocused measurement rarely accelerates any improvement work anywhere.', ar: 'قياس غير مركز نادراً يسرّع أي عمل تحسين.' },
      { en: 'More indicators strain collection and worsen data quality.', ar: 'مؤشرات أكثر تجهد جمعاً وتسوّئ جودة بيانات.' },
    ],
  },
  'q-L16-032-09': {
    vignette: { en: 'Monthly dashboard meetings end with named actions agreed together.', ar: 'اجتماعات لوحة شهرية تنتهي بإجراءات مسماة متفق عليها معاً.' },
    optionRationales: [
      { en: 'Storage improves through systems, not review meeting discussions.', ar: 'تخزين يتحسن بأنظمة، لا مناقشات اجتماع مراجعة.' },
      { en: 'Correct — agreed actions link measurement directly to improvement.', ar: 'صحيح — إجراءات متفق عليها تربط قياساً مباشرة بتحسين.' },
      { en: 'Attendance is a by-product, not the main gain.', ar: 'حضور منتج جانبي، لا مكسب رئيسي مقصود.' },
      { en: 'Indicator count need not grow for action improving.', ar: 'عدد مؤشرات لا يحتاج نمواً لتحسين إجراء.' },
    ],
  },
  'q-L16-032-10': {
    vignette: { en: 'Nurses want an indicator their practice directly influences daily.', ar: 'ممرضات يردن مؤشراً تؤثر فيه ممارستهن مباشرة يومياً.' },
    optionRationales: [
      { en: 'Hospital mortality reflects many services beyond nursing alone.', ar: 'وفيات مستشفى تعكس خدمات كثيرة غير التمريض وحده.' },
      { en: 'Correct — admission risk assessment documentation directly reflects nursing.', ar: 'صحيح — توثيق تقييم خطورة دخول يعكس تمريضاً مباشرة.' },
      { en: 'Total expenditure is finance, not nursing care quality.', ar: 'إنفاق كلي مالية، لا جودة رعاية تمريضية.' },
      { en: 'Occupied beds measure demand, not nursing practice quality.', ar: 'أسرّة مشغولة تقيس طلباً، لا جودة ممارسة تمريضية.' },
    ],
  },
  'q-L16-032-11': {
    vignette: { en: 'Falls spike for one week after months of stability.', ar: 'سقوط يقفز لأسبوع بعد أشهر من استقرار.' },
    optionRationales: [
      { en: 'One spike cannot declare a whole programme failed.', ar: 'قفزة واحدة لا تعلن فشل برنامج كامل.' },
      { en: 'Correct — check variation and investigate cases before acting.', ar: 'صحيح — افحص تبايناً وحقق حالات قبل اتخاذ إجراء.' },
      { en: 'Wholesale change reacting to noise wastes stable gains.', ar: 'تغيير شامل رداً على ضوضاء يهدر مكاسب مستقرة.' },
      { en: 'Removing falls hides risk instead of understanding it.', ar: 'إزالة سقوط تخفي خطراً بدلاً من فهمه.' },
    ],
  },
  'q-L16-032-12': {
    vignette: { en: 'Process compliance rises while infection outcomes lag behind still.', ar: 'التزام عملية يرتفع بينما نتائج عدوى تتخلف ما زالت.' },
    optionRationales: [
      { en: 'Process measures show delivery and predict later outcomes.', ar: 'مقاييس عملية تظهر تقديماً وتتنبأ نتائج لاحقة.' },
      { en: 'Correct — process measures respond faster, showing intended delivery.', ar: 'صحيح — مقاييس عملية تستجيب أسرع، وتظهر تقديماً مقصوداً.' },
      { en: 'Outcomes lag and reflect many influences beyond care.', ar: 'نتائج تتخلف وتعكس مؤثرات كثيرة غير الرعاية.' },
      { en: 'Delivery and results are distinct measurement concepts entirely.', ar: 'تقديم ونتائج مفهوما قياس متميزان تماماً.' },
    ],
  },
  // quiz-NV-L16-033 — Patient Experience and Satisfaction
  'q-L16-033-01': {
    vignette: { en: 'A survey asks whether nurses explained medicines clearly enough.', ar: 'استبيان يسأل هل شرحت ممرضات أدوية بوضوح كافٍ.' },
    optionRationales: [
      { en: 'Experience scores are not automatically higher than satisfaction.', ar: 'درجات تجربة ليست أعلى تلقائياً من رضا.' },
      { en: 'Correct — experience describes events; satisfaction judges against expectations.', ar: 'صحيح — تجربة تصف أحداثاً؛ ورضا يحكم مقابل توقعات.' },
      { en: 'Communication is central to most patient experience measures.', ar: 'تواصل محوري لمعظم مقاييس تجربة مريض.' },
      { en: 'Frontline teams commonly collect experience feedback themselves daily.', ar: 'فرق خط أمامي تجمع تغذية تجربة بنفسها يومياً عادة.' },
    ],
  },
  'q-L16-033-02': {
    vignette: { en: 'Patients describe what mattered most during their hospital stay.', ar: 'مرضى يصفون ما أهمهم أكثر أثناء إقامة مستشفى.' },
    optionRationales: [
      { en: 'Ward colour rarely dominates what patients remember most.', ar: 'لون جناح نادراً يهيمن على ما يتذكره مرضى أكثر.' },
      { en: 'Correct — dignity and being listened to matter consistently.', ar: 'صحيح — كرامة وإصغاء إليهم يهمان باستمرار دائماً.' },
      { en: 'Gift shops are peripheral to care experience quality.', ar: 'متاجر هدايا هامشية لجودة تجربة رعاية.' },
      { en: 'Bed numbers describe capacity, not how care felt.', ar: 'أعداد أسرّة تصف قدرة، لا كيف بدت رعاية.' },
    ],
  },
  'q-L16-033-03': {
    vignette: { en: 'A patient says nobody explained her new medicine today.', ar: 'مريضة تقول لا أحد شرح دواءها الجديد اليوم.' },
    optionRationales: [
      { en: 'Arguing information was given dismisses her lived experience.', ar: 'جدال أن معلومات أعطيت يرفض تجربتها المعيشة.' },
      { en: 'Correct — acknowledge, apologise and explain the medicine now.', ar: 'صحيح — اعترف واعتذر واشرح الدواء الآن بوضوح.' },
      { en: 'Referral alone leaves her immediate information need unmet.', ar: 'إحالة وحدها تترك حاجة معلومات فورية دون تلبية.' },
      { en: 'Defensive documentation protects records, not the patient experience.', ar: 'توثيق دفاعي يحمي سجلات، لا تجربة مريضة.' },
    ],
  },
  'q-L16-033-04': {
    vignette: { en: 'Feedback forms pile up while nothing visibly changes afterwards.', ar: 'نماذج تغذية تتراكم بينما لا شيء يتغير ظاهرياً بعدها.' },
    optionRationales: [
      { en: 'Volume is rarely the core feedback system failure.', ar: 'حجم نادراً فشل نظام تغذية الأساسي.' },
      { en: 'Correct — collecting without closing loops teaches voices matter not.', ar: 'صحيح — جمع دون إغلاق حلقات يعلّم أن أصواتاً لا تهم.' },
      { en: 'Surveys are legitimate tools when findings drive action.', ar: 'استبيانات أدوات مشروعة حين تقود نتائج إجراء.' },
      { en: 'Involving patients strengthens feedback rather than harming it.', ar: 'إشراك مرضى يقوي تغذية بدلاً من إضرارها.' },
    ],
  },
  'q-L16-033-05': {
    vignette: { en: 'Before discharge, a nurse asks what felt confusing today.', ar: 'قبل خروج، ممرضة تسأل ما بدا مربكاً اليوم.' },
    optionRationales: [
      { en: 'Cost saving is incidental, not the clinical value.', ar: 'توفير تكلفة عرضي، لا قيمة سريرية مقصودة.' },
      { en: 'Correct — real-time feedback permits correction during current care.', ar: 'صحيح — تغذية فورية تسمح تصحيحاً أثناء رعاية حالية.' },
      { en: 'Other measures still capture outcomes real-time feedback misses.', ar: 'مقاييس أخرى ما زالت تلتقط نتائج تفوتها تغذية فورية.' },
      { en: 'Law rarely mandates this specific feedback timing practice.', ar: 'قانون نادراً يفرض ممارسة توقيت تغذية محددة هذه.' },
    ],
  },
  'q-L16-033-06': {
    vignette: { en: 'A nurse introduces herself before starting wound care today.', ar: 'ممرضة تعرّف بنفسها قبل بدء رعاية جرح اليوم.' },
    optionRationales: [
      { en: 'Silent speed can feel frightening and impersonal to patients.', ar: 'سرعة صامتة قد تبدو مخيفة وغير شخصية لمرضى.' },
      { en: 'Correct — introducing, explaining and checking understanding improves experience.', ar: 'صحيح — تعريف وشرح وفحص فهم يحسن تجربة.' },
      { en: 'Excluding family removes support patients often value greatly.', ar: 'استبعاد عائلة يزيل دعماً يقدّره مرضى كثيراً غالباً.' },
      { en: 'Avoiding plan discussion leaves patients anxious and uninformed.', ar: 'تجنب نقاش خطة يترك مرضى قلقين وغير مطلعين.' },
    ],
  },
  'q-L16-033-07': {
    vignette: { en: 'A complaint conversation begins at the bedside this afternoon.', ar: 'محادثة شكوى تبدأ عند سرير بعد ظهر اليوم.' },
    optionRationales: [
      { en: 'Acknowledging experience is essential, so it belongs included.', ar: 'اعتراف بتجربة أساسي، لذا ينتمي للمشمولات.' },
      { en: 'Apologising for distress belongs in good complaint responses.', ar: 'اعتذار عن ضيق ينتمي لاستجابات شكوى جيدة.' },
      { en: 'Correct — arguing facts first is the excluded behaviour.', ar: 'صحيح — جدال حقائق أولاً سلوك مستبعد هنا.' },
      { en: 'Explaining next steps and following up belongs included.', ar: 'شرح خطوات تالية ومتابعة ينتمي للمشمولات المطلوبة.' },
    ],
  },
  'q-L16-033-08': {
    vignette: { en: 'A team chases satisfaction scores at any cost now.', ar: 'فريق يطارد درجات رضا بأي تكلفة الآن.' },
    optionRationales: [
      { en: 'Better pain management legitimately improves patient experience scores.', ar: 'إدارة ألم أفضل تحسن درجات تجربة مريض مشروعاً.' },
      { en: 'Clearer explanations legitimately improve understanding and experience together.', ar: 'شروح أوضح تحسن فهماً وتجربة مشروعاً معاً.' },
      { en: 'Correct — withholding prognosis truth for scores is inappropriate.', ar: 'صحيح — حجب حقيقة إنذار لأجل درجات غير لائق.' },
      { en: 'Faster bell response legitimately improves felt care quality.', ar: 'استجابة جرس أسرع تحسن جودة رعاية محسوسة مشروعاً.' },
    ],
  },
  'q-L16-033-09': {
    vignette: { en: 'Discharge delays need specific current detail to fix quickly.', ar: 'تأخيرات خروج تحتاج تفاصيل حالية محددة لإصلاح سريع.' },
    optionRationales: [
      { en: 'Annual surveys arrive too late for specific processes.', ar: 'استبيانات سنوية تصل متأخرة جداً لعمليات محددة.' },
      { en: 'Correct — focused real-time conversations give actionable specific detail.', ar: 'صحيح — محادثات فورية مركزة تعطي تفاصيل محددة قابلة تنفيذ.' },
      { en: 'Reputation scores are too broad to fix processes.', ar: 'درجات سمعة واسعة جداً لإصلاح عمليات محددة.' },
      { en: 'Social mentions are unrepresentative and rarely process-specific enough.', ar: 'إشارات اجتماعية غير ممثلة ونادراً محددة عملية كفاية.' },
    ],
  },
  'q-L16-033-10': {
    vignette: { en: 'A patient chooses between two acceptable treatment plans today.', ar: 'مريض يختار بين خطتي علاج مقبولتين اليوم.' },
    optionRationales: [
      { en: 'Shared decisions may take time, not reduce workload.', ar: 'قرارات مشتركة قد تأخذ وقتاً، لا تقلل عبئاً.' },
      { en: 'Correct — involvement increases control and alignment with goals.', ar: 'صحيح — إشراك يزيد تحكماً وتوافقاً مع أهداف.' },
      { en: 'Admissions do not shorten simply through patient involvement.', ar: 'إقامات لا تقصر ببساطة عبر إشراك مريض.' },
      { en: 'Consent remains legally and ethically required regardless involvement.', ar: 'موافقة تبقى مطلوبة قانونياً وأخلاقياً بغض إشراك.' },
    ],
  },
  'q-L16-033-11': {
    vignette: { en: 'Different teams give a patient conflicting discharge dates repeatedly.', ar: 'فرق مختلفة تعطي مريضاً تواريخ خروج متضاربة مراراً.' },
    optionRationales: [
      { en: 'Staff numbers do not show information consistency experienced.', ar: 'أعداد طاقم لا تظهر اتساق معلومات مختبراً.' },
      { en: 'Correct — consistent information across teams reflects experienced coordination.', ar: 'صحيح — معلومات متسقة عبر فرق تعكس تنسيقاً مختبراً.' },
      { en: 'Available beds measure capacity, not coordination felt.', ar: 'أسرّة متاحة تقيس قدرة، لا تنسيقاً محسوساً.' },
      { en: 'Budget size says nothing about consistent patient information.', ar: 'حجم ميزانية لا يقول شيئاً عن معلومات مريض متسقة.' },
    ],
  },
  'q-L16-033-12': {
    vignette: { en: 'Patients asked for quieter nights on the ward recently.', ar: 'مرضى طلبوا ليالي أهدأ في جناح مؤخراً.' },
    optionRationales: [
      { en: 'Response rates measure collection, not changes made afterwards.', ar: 'معدلات استجابة تقيس جمعاً، لا تغييرات منجزة بعدها.' },
      { en: 'Correct — making and reporting back change closes loops.', ar: 'صحيح — صنع تغيير وإبلاغه يغلق حلقات تغذية.' },
      { en: 'Redesigned forms alone change no patient experience whatsoever.', ar: 'نماذج معاد تصميمها وحدها لا تغير تجربة مريض إطلاقاً.' },
      { en: 'Annual filing buries feedback without visible action taken.', ar: 'حفظ سنوي يدفن تغذية دون إجراء ظاهر متخذ.' },
    ],
  },
  // quiz-NV-L16-034 — Surgical Safety Checklists and the WHO Checklist
  'q-L16-034-01': {
    vignette: { en: 'A theatre team rehearses its safety pauses before lists.', ar: 'فريق عمليات يتدرب وقفات سلامته قبل قوائم.' },
    optionRationales: [
      { en: 'Admission and discharge frame care, not checklist phases.', ar: 'دخول وخروج يؤطران رعاية، لا مراحل قائمة.' },
      { en: 'Correct — sign in, time out and sign out.', ar: 'صحيح — تسجيل دخول ووقفة وتسجيل خروج مراحل.' },
      { en: 'Cleaning follows surgery; it is no checklist phase.', ar: 'تنظيف يتبع جراحة؛ وليس مرحلة قائمة.' },
      { en: 'Consent and recovery surround, not structure, checklist pauses.', ar: 'موافقة وإفاقة تحيطان وقفات قائمة لا تنظمانها.' },
    ],
  },
  'q-L16-034-02': {
    vignette: { en: 'The surgeon pauses with scalpel still untouched on tray.', ar: 'جراح يتوقف ومشرط ما زال دون لمس على صينية.' },
    optionRationales: [
      { en: 'Before theatre entry is too early for time out.', ar: 'قبل دخول عمليات مبكر جداً لوقفة تحقق.' },
      { en: 'Correct — time out precedes incision with attentive team.', ar: 'صحيح — وقفة تسبق شقاً مع فريق منتبه.' },
      { en: 'After closure, wrong-site prevention opportunity has already passed.', ar: 'بعد إغلاق، فرصة منع موقع خاطئ مرت أصلاً.' },
      { en: 'Recovery checks cannot prevent an incision already made.', ar: 'فحوص إفاقة لا تمنع شقاً أُجري أصلاً.' },
    ],
  },
  'q-L16-034-03': {
    vignette: { en: 'One nurse ticks every box alone after surgery ends.', ar: 'ممرضة تعلّم كل مربع وحدها بعد انتهاء جراحة.' },
    optionRationales: [
      { en: 'Solo retrospective ticking loses the team communication benefit.', ar: 'تعليم فردي رجعي يفقد فائدة تواصل فريق.' },
      { en: 'Correct — retrospective ticking is ineffective and falsely reassuring.', ar: 'صحيح — تعليم رجعي غير فعال ومطمئن زيفاً.' },
      { en: 'False assurance can be worse than honest absence.', ar: 'طمأنينة زائفة قد تكون أسوأ من غياب صادق.' },
      { en: 'WHO requires team pauses, never solo retrospective completion.', ar: 'منظمة صحة تتطلب وقفات فريق، لا إكمالاً فردياً رجعياً.' },
    ],
  },
  'q-L16-034-04': {
    vignette: { en: 'A junior nurse spots a discrepancy but stays silent.', ar: 'ممرضة صغيرة تلاحظ تبايناً لكنها تبقى صامتة.' },
    optionRationales: [
      { en: 'Named coordinators strengthen checklist ownership and team participation.', ar: 'منسقون مسمون يقوون ملكية قائمة ومشاركة فريق.' },
      { en: 'Correct — hierarchy silencing juniors undermines checklist effectiveness badly.', ar: 'صحيح — هرمية تسكت صغاراً تقوض فعالية قائمة بشدة.' },
      { en: 'Pre-list briefings build shared awareness supporting checklist use.', ar: 'إحاطات قبل قائمة تبني وعياً مشتركاً يدعم استخدام قائمة.' },
      { en: 'Audit with feedback sustains behaviour rather than undermining.', ar: 'تدقيق مع تغذية يستديم سلوكاً بدلاً من تقويضه.' },
    ],
  },
  'q-L16-034-05': {
    vignette: { en: 'Before leaving theatre, counts and specimens need confirming.', ar: 'قبل مغادرة عمليات، أعداد وعينات تحتاج تأكيداً.' },
    optionRationales: [
      { en: 'Identity and site confirmation belongs earlier, before incision.', ar: 'تأكيد هوية وموقع ينتمي مبكراً، قبل شق.' },
      { en: 'Correct — sign out confirms counts and specimen labelling.', ar: 'صحيح — تسجيل خروج يؤكد أعداداً ووسم عينات.' },
      { en: 'Machine checks belong at sign in before induction.', ar: 'فحوص آلة تنتمي تسجيل دخول قبل تخدير.' },
      { en: 'Booking next cases is scheduling, not sign out.', ar: 'حجز حالات تالية جدولة، لا تسجيل خروج.' },
    ],
  },
  'q-L16-034-06': {
    vignette: { en: 'Consent and site mark name opposite knees this morning.', ar: 'موافقة وعلامة موقع يسميان ركبتين متعاكستين هذا الصباح.' },
    optionRationales: [
      { en: 'Experience never overrides an unresolved site discrepancy safely.', ar: 'خبرة لا تتجاوز أبداً تباين موقع غير محلول بأمان.' },
      { en: 'Correct — stop and resolve discrepancy before any incision.', ar: 'صحيح — توقف وحل تبايناً قبل أي شق.' },
      { en: 'Anaesthetised patients cannot settle documentation discrepancies in theatre.', ar: 'مرضى مخدرون لا يحسمون تباينات توثيق في عمليات.' },
      { en: 'Silent correction hides error and may compound it.', ar: 'تصحيح صامت يخفي خطأ وقد يضاعفه.' },
    ],
  },
  'q-L16-034-07': {
    vignette: { en: 'Before the list, the whole theatre team gathers briefly.', ar: 'قبل قائمة، فريق عمليات كامل يجتمع باختصار.' },
    optionRationales: [
      { en: 'Briefings support time out; they never replace it.', ar: 'إحاطات تدعم وقفة؛ ولا تستبدلها أبداً.' },
      { en: 'Correct — briefings share plan, equipment and anticipated risks.', ar: 'صحيح — إحاطات تشارك خطة ومعدات ومخاطر متوقعة.' },
      { en: 'Case numbers are scheduling decisions, not briefing purpose.', ar: 'أعداد حالات قرارات جدولة، لا غرض إحاطة.' },
      { en: 'Documentation follows care; briefing creates shared awareness.', ar: 'توثيق يتبع رعاية؛ وإحاطة تخلق وعياً مشتركاً.' },
    ],
  },
  'q-L16-034-08': {
    vignette: { en: 'Leaders review whether checklist culture truly changed theatre practice.', ar: 'قادة يراجعون هل غيرت ثقافة قائمة ممارسة عمليات فعلاً.' },
    optionRationales: [
      { en: 'Signatures prove paperwork, not pauses or prevented harm.', ar: 'توقيعات تثبت أوراقاً، لا وقفات أو ضرراً ممنوعاً.' },
      { en: 'Correct — fewer complications with observed participation proves working.', ar: 'صحيح — مضاعفات أقل مع مشاركة ملاحظة تثبت عملاً.' },
      { en: 'Speed can rise while safety behaviour remains ritualistic.', ar: 'سرعة قد ترتفع بينما سلوك سلامة يبقى طقسياً.' },
      { en: 'Staffing reductions are not checklist programme success measures.', ar: 'خفض توظيف ليس مقياس نجاح برنامج قائمة.' },
    ],
  },
  'q-L16-034-09': {
    vignette: { en: 'An instrument count disagrees during wound closure checks today.', ar: 'عد أدوات يختلف أثناء فحوص إغلاق جرح اليوم.' },
    optionRationales: [
      { en: 'Ward nurses receive patients after counts already resolved.', ar: 'ممرضات جناح يستقبلن مرضى بعد حسم أعداد أصلاً.' },
      { en: 'Correct — scrub and circulating nurses perform theatre counts.', ar: 'صحيح — ممرضات تعقيم ودوران يؤدين أعداد عمليات.' },
      { en: 'Recovery nurses detect consequences, not count discrepancies first.', ar: 'ممرضات إفاقة يكتشفن عواقب، لا تباينات عد أولاً.' },
      { en: 'Bed managers coordinate flow, never instrument count verification.', ar: 'مديرو أسرّة ينسقون تدفقاً، لا تحقق عد أدوات أبداً.' },
    ],
  },
  'q-L16-034-10': {
    vignette: { en: 'Anyone in theatre may halt the case here today.', ar: 'أي شخص بعمليات قد يوقف حالة هنا اليوم.' },
    optionRationales: [
      { en: 'Culture determines whether concerns surface during checklist pauses.', ar: 'ثقافة تحدد هل تظهر مخاوف أثناء وقفات قائمة.' },
      { en: 'Correct — anyone speaking up and stopping underpins checklist.', ar: 'صحيح — كلام أي شخص وإيقافه يدعم قائمة.' },
      { en: 'Restricting speech to surgeons silences vital safety concerns.', ar: 'حصر كلام بجراحين يسكت مخاوف سلامة حيوية.' },
      { en: 'Briefings and checklist pauses complement each other always.', ar: 'إحاطات ووقفات قائمة تكمل بعضها دائماً.' },
    ],
  },
  'q-L16-034-11': {
    vignette: { en: 'A theatre leader invites every role to speak up.', ar: 'قائدة عمليات تدعو كل دور للكلام بصراحة.' },
    optionRationales: [
      { en: 'Solo form completion destroys the team pause entirely.', ar: 'إكمال نموذج فردي يدمر وقفة فريق تماماً.' },
      { en: 'Correct — pausing, inviting contributions and thanking raisers supports.', ar: 'صحيح — توقف ودعوة مساهمات وشكر مثيرين يدعم.' },
      { en: 'Skipping pauses under pressure teaches checklist is optional.', ar: 'تخطي وقفات تحت ضغط يعلّم أن قائمة اختيارية.' },
      { en: 'Signature audits miss whether real participation happened.', ar: 'تدقيقات توقيع تفوت هل حدثت مشاركة حقيقية.' },
    ],
  },
  'q-L16-034-12': {
    vignette: { en: 'Critical moments in surgery need deliberate team communication pauses.', ar: 'لحظات حرجة بجراحة تحتاج وقفات تواصل فريق متعمدة.' },
    optionRationales: [
      { en: 'Legal protection is incidental, not the safety purpose.', ar: 'حماية قانونية عرضية، لا غرض سلامة مقصود.' },
      { en: 'Correct — communication at critical moments catches preventable errors.', ar: 'صحيح — تواصل بلحظات حرجة يلتقط أخطاء قابلة منع.' },
      { en: 'Checklists add structured communication, not merely save documentation.', ar: 'قوائم تضيف تواصلاً منظماً، لا توفر توثيقاً فقط.' },
      { en: 'Accreditation alone never justifies ritual without real pauses.', ar: 'اعتماد وحده لا يبرر طقساً دون وقفات حقيقية أبداً.' },
    ],
  },
  // quiz-NV-L16-035 — High-Alert Medications and Double-Checking Systems
  'q-L16-035-01': {
    vignette: { en: 'A medicine cupboard review flags drugs needing extra controls.', ar: 'مراجعة خزانة أدوية تعلّم أدوية تحتاج ضوابط إضافية.' },
    optionRationales: [
      { en: 'Oral paracetamol errors rarely cause catastrophic immediate harm.', ar: 'أخطاء باراسيتامول فموي نادراً تسبب ضرراً فورياً كارثياً.' },
      { en: 'Correct — intravenous insulin errors can cause severe hypoglycaemia.', ar: 'صحيح — أخطاء إنسولين وريدي قد تسبب نقص سكر شديداً.' },
      { en: 'Saline nasal spray carries minimal systemic harm risk.', ar: 'بخاخ أنف ملحي يحمل خطر ضرر جهازي ضئيلاً.' },
      { en: 'Topical antifungal cream is not high-alert systemic therapy.', ar: 'كريم مضاد فطري موضعي ليس علاجاً جهازياً عالي تنبيه.' },
    ],
  },
  'q-L16-035-02': {
    vignette: { en: 'Two nurses verify an infusion preparation separately this morning.', ar: 'ممرضتان تتحققان تحضير تسريب منفصلتين هذا الصباح.' },
    optionRationales: [
      { en: 'Agreeing with a stated answer is confirmation, not independence.', ar: 'موافقة إجابة مذكورة تأكيد، لا استقلال تحقق.' },
      { en: 'Correct — independent verification happens without hearing first answer.', ar: 'صحيح — تحقق مستقل يحدث دون سماع إجابة أولى.' },
      { en: 'Signing afterwards documents nothing about actual checking performed.', ar: 'توقيع بعدها لا يوثق شيئاً عن فحص منجز فعلاً.' },
      { en: 'Seniority does not substitute for independent verification process.', ar: 'أقدمية لا تحل محل عملية تحقق مستقل.' },
    ],
  },
  'q-L16-035-03': {
    vignette: { en: 'Concentrated potassium sits beside routine ward medicines today.', ar: 'بوتاسيوم مركز يجلس بجانب أدوية جناح روتينية اليوم.' },
    optionRationales: [
      { en: 'Memos rely on memory and fade within weeks.', ar: 'مذكرات تعتمد ذاكرة وتبهت خلال أسابيع.' },
      { en: 'Correct — removing concentrates prevents erroneous selection entirely by design.', ar: 'صحيح — إزالة مركزات تمنع اختياراً خاطئاً تماماً بالتصميم.' },
      { en: 'Posters warn but cannot stop a wrong selection.', ar: 'ملصقات تحذر لكنها لا توقف اختياراً خاطئاً.' },
      { en: 'Patients cannot verify concentrations or preparation safety reliably.', ar: 'مرضى لا يتحققون تركيزات أو سلامة تحضير بموثوقية.' },
    ],
  },
  'q-L16-035-04': {
    vignette: { en: 'An emergency infusion cannot wait for routine staffing patterns.', ar: 'تسريب طارئ لا ينتظر أنماط توظيف روتينية.' },
    optionRationales: [
      { en: 'Silent skipping hides risk and breaks required policy.', ar: 'تخطٍ صامت يخفي خطراً ويكسر سياسة مطلوبة.' },
      { en: 'Correct — follow exception policy, document, use technology, inform team.', ar: 'صحيح — اتبع سياسة استثناء ووثق واستخدم تقنية وأبلغ فريقاً.' },
      { en: 'Indefinite waiting endangers the deteriorating emergency patient further.', ar: 'انتظار غير محدد يعرض مريض طارئ متدهوراً أكثر.' },
      { en: 'Untrained visitors cannot competently verify high-alert preparations safely.', ar: 'زوار غير مدربين لا يتحققون تحضيرات عالية تنبيه بكفاءة وأمان.' },
    ],
  },
  'q-L16-035-05': {
    vignette: { en: 'A colleague signs for a check never witnessed.', ar: 'زميلة توقع فحصاً لم تشهده أبداً.' },
    optionRationales: [
      { en: 'Trust never converts an absent check into presence.', ar: 'ثقة لا تحول أبداً فحصاً غائباً إلى حضور.' },
      { en: 'Correct — signing unwitnessed checks falsifies records and control.', ar: 'صحيح — توقيع فحوص غير مشهودة يزور سجلات وضابطاً.' },
      { en: 'Busyness does not legitimise false safety documentation anywhere.', ar: 'انشغال لا يشرعن توثيق سلامة زائفاً في أي مكان.' },
      { en: 'False records remain false regardless drug alert category.', ar: 'سجلات زائفة تبقى زائفة بغض فئة تنبيه دواء.' },
    ],
  },
  'q-L16-035-06': {
    vignette: { en: 'A smart pump alarms during infusion programming this shift.', ar: 'مضخة ذكية تنذر أثناء برمجة تسريب هذه الوردية.' },
    optionRationales: [
      { en: 'Pump numbers are inventory, not drug library purpose.', ar: 'أعداد مضخات مخزون، لا غرض مكتبة أدوية.' },
      { en: 'Correct — libraries alert outside limits and standardise concentrations.', ar: 'صحيح — مكتبات تنذر خارج حدود وتوحد تركيزات.' },
      { en: 'Recording names is audit trail, not main protection.', ar: 'تسجيل أسماء مسار تدقيق، لا حماية رئيسية.' },
      { en: 'Prescriptions remain legally required before pump programming starts.', ar: 'وصفات تبقى مطلوبة قانونياً قبل بدء برمجة مضخة.' },
    ],
  },
  'q-L16-035-07': {
    vignette: { en: 'The first nurse announces her calculation before checking begins.', ar: 'ممرضة أولى تعلن حسابها قبل بدء فحص.' },
    optionRationales: [
      { en: 'Separate independent checking is exactly what protects patients.', ar: 'فحص مستقل منفصل بالضبط ما يحمي مرضى.' },
      { en: 'Correct — announcing answers anchors second checker into confirmation.', ar: 'صحيح — إعلان إجابات يرسخ فاحصة ثانية في تأكيد.' },
      { en: 'Documenting both names supports accountability for checks performed.', ar: 'توثيق اسمين يدعم مساءلة فحوص منجزة.' },
      { en: 'Calculators reduce arithmetic slips when used independently properly.', ar: 'آلات حاسبة تقلل زلات حسابية عند استخدام مستقل سليم.' },
    ],
  },
  'q-L16-035-08': {
    vignette: { en: 'Anticoagulant therapy needs protection across prescribing and monitoring stages.', ar: 'علاج مضاد تخثر يحتاج حماية عبر مراحل وصف ومراقبة.' },
    optionRationales: [
      { en: 'Reminders and experience are weak single-layer controls alone.', ar: 'تذكيرات وخبرة ضوابط طبقة واحدة ضعيفة وحدها.' },
      { en: 'Correct — layered order sets, checks and monitoring protect.', ar: 'صحيح — مجموعات أوامر وفحوص ومراقبة متطبقة تحمي.' },
      { en: 'Longer forms add burden without layered error protection.', ar: 'نماذج أطول تضيف عبئاً دون حماية خطأ متطبقة.' },
      { en: 'Fixed timing ignores response monitoring anticoagulants require clinically.', ar: 'توقيت ثابت يتجاهل مراقبة استجابة تتطلبها مضادات تخثر سريرياً.' },
    ],
  },
  'q-L16-035-09': {
    vignette: { en: 'Short staffing pressures a nurse to skip second checking.', ar: 'نقص طاقم يضغط ممرضة لتخطي فحص ثانٍ.' },
    optionRationales: [
      { en: 'Giving first bypasses protection the check exists providing.', ar: 'إعطاء أولاً يتجاوز حماية وُجد فحص لتقديمها.' },
      { en: 'Correct — find competent checker, escalate gap, follow policy.', ar: 'صحيح — جد فاحصة كفؤة وصعّد فجوة واتبع سياسة.' },
      { en: 'Refusing all care abandons patient needing safe treatment.', ar: 'رفض كل رعاية يهجر مريضاً يحتاج علاجاً آمناً.' },
      { en: 'Families lack competence and accountability for dose checking.', ar: 'عائلات تفتقر كفاءة ومساءلة لفحص جرعة.' },
    ],
  },
  'q-L16-035-10': {
    vignette: { en: 'Barcode scanning beeps at the wrong bedside this morning.', ar: 'مسح باركود يصفر عند سرير خاطئ هذا الصباح.' },
    optionRationales: [
      { en: 'Prescribing frequency errors occur before administration scanning stage.', ar: 'أخطاء تكرار وصف تحدث قبل مرحلة مسح إعطاء.' },
      { en: 'Correct — scanning verifies patient identity against the order.', ar: 'صحيح — مسح يتحقق هوية مريض مقابل أمر.' },
      { en: 'Refusal is patient choice scanning cannot detect beforehand.', ar: 'رفض خيار مريض لا يكتشفه مسح مسبقاً.' },
      { en: 'Food interactions need prescribing review, not identity scanning.', ar: 'تفاعلات طعام تحتاج مراجعة وصف، لا مسح هوية.' },
    ],
  },
  'q-L16-035-11': {
    vignette: { en: 'After double checking, the administering nurse gives the drug.', ar: 'بعد فحص مزدوج، ممرضة معطية تعطي دواء.' },
    optionRationales: [
      { en: 'Second checkers add protection without absorbing full accountability.', ar: 'فاحصون ثانون يضيفون حماية دون امتصاص مساءلة كاملة.' },
      { en: 'Correct — administering nurse remains accountable after second checking.', ar: 'صحيح — ممرضة معطية تبقى مساءلة بعد فحص ثانٍ.' },
      { en: 'Pharmacy shares supply duties, not administration accountability alone.', ar: 'صيدلية تشارك واجبات إمداد، لا مساءلة إعطاء وحدها.' },
      { en: 'Prescribers answer prescribing; administrators answer giving safely always.', ar: 'واصفون يجيبون وصفاً؛ ومعطون يجيبون إعطاء آمناً دائماً.' },
    ],
  },
  'q-L16-035-12': {
    vignette: { en: 'Concentrated electrolytes live locked away from routine stock shelves.', ar: 'إلكتروليتات مركزة تعيش مقفلة بعيداً عن رفوف مخزون روتيني.' },
    optionRationales: [
      { en: 'Shelf space is convenience, not the safety rationale.', ar: 'مساحة رف راحة، لا مبرر سلامة مقصود.' },
      { en: 'Correct — separation prevents accidental concentrate selection for routine use.', ar: 'صحيح — فصل يمنع اختيار مركز عرضياً لاستخدام روتيني.' },
      { en: 'Documentation duties remain unchanged by storage location choices.', ar: 'واجبات توثيق تبقى دون تغيير بخيارات موقع تخزين.' },
      { en: 'Stock counting ease never outweighs catastrophic selection risk.', ar: 'سهولة عد مخزون لا تفوق خطر اختيار كارثياً أبداً.' },
    ],
  },
};
