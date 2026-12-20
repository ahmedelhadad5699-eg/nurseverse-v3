/**
 * Phase 51 question depth, batch 51 — quiz-NV-L16-036 (Human Factors
 * and Ergonomics in Patient Safety), quiz-NV-L16-037 (Building a
 * Learning Organisation in Healthcare), quiz-NV-L16-038 (Reducing
 * Healthcare-Associated Infections), quiz-NV-L16-039 (Clinical
 * Integration and Case Synthesis in Leadership, Management and
 * Quality), quiz-NV-L16-040 (Leadership and Quality Review, Exam
 * Preparation and Safety Synthesis) and quiz-NV-L17-001 (PICO).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH51_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L16-036 — Human Factors and Ergonomics in Patient Safety
  'q-L16-036-01': {
    vignette: { en: 'A well-designed pump makes a dangerous connection physically impossible.', ar: 'مضخة مصممة جيداً تجعل توصيلاً خطيراً مستحيلاً فيزيائياً.' },
    optionRationales: [
      { en: 'Expecting zero human error ignores normal human limits.', ar: 'توقع صفر خطأ بشري يتجاهل حدوداً بشرية طبيعية.' },
      { en: 'Correct — error is normal; design accommodates human limits.', ar: 'صحيح — خطأ طبيعي؛ وتصميم يراعي حدوداً بشرية.' },
      { en: 'Training helps but cannot eliminate error under pressure.', ar: 'تدريب يساعد لكنه لا يلغي خطأ تحت ضغط.' },
      { en: 'Careful experts also err when systems invite mistakes.', ar: 'خبراء حذرون يخطئون أيضاً حين تدعو أنظمة أخطاء.' },
    ],
  },
  'q-L16-036-02': {
    vignette: { en: 'A phone call interrupts medicine preparation mid-calculation today.', ar: 'مكالمة هاتف تقاطع تحضير دواء منتصف حساب اليوم.' },
    optionRationales: [
      { en: 'Lost time matters less than lost calculation steps.', ar: 'وقت مفقود يهم أقل من خطوات حساب مفقودة.' },
      { en: 'Correct — interruptions disrupt working memory holding steps and numbers.', ar: 'صحيح — مقاطعات تعطل ذاكرة عاملة تحمل خطوات وأرقاماً.' },
      { en: 'Annoyance is real but not the safety mechanism.', ar: 'انزعاج حقيقي لكنه ليس آلية سلامة.' },
      { en: 'Documentation burden is separate from memory disruption risk.', ar: 'عبء توثيق منفصل عن خطر تعطيل ذاكرة.' },
    ],
  },
  'q-L16-036-03': {
    vignette: { en: 'Leaders rank safety controls by how strongly they protect.', ar: 'قادة يرتبون ضوابط سلامة بمدى قوة حمايتها.' },
    optionRationales: [
      { en: 'Training relies on memory and fades under pressure.', ar: 'تدريب يعتمد ذاكرة ويبهت تحت ضغط.' },
      { en: 'Correct — forcing functions make unsafe actions physically impossible.', ar: 'صحيح — وظائف قسرية تجعل إجراءات غير آمنة مستحيلة فيزيائياً.' },
      { en: 'Posters remind weakly and become invisible over time.', ar: 'ملصقات تذكّر بضعف وتصبح غير مرئية عبر وقت.' },
      { en: 'Policies state expectations without preventing error at bedside.', ar: 'سياسات تعلن توقعات دون منع خطأ عند سرير.' },
    ],
  },
  'q-L16-036-04': {
    vignette: { en: 'Night staff struggle after long runs without rest days.', ar: 'طاقم ليل يعاني بعد فترات طويلة دون أيام راحة.' },
    optionRationales: [
      { en: 'Caffeine masks tiredness without restoring safe cognitive performance.', ar: 'كافيين يخفي تعباً دون استعادة أداء إدراكي آمن.' },
      { en: 'Correct — limiting hours and protecting breaks reduces fatigue.', ar: 'صحيح — تحديد ساعات وحماية استراحات يقلل إجهاداً.' },
      { en: 'Exhorting care cannot overcome physiological fatigue effects reliably.', ar: 'حث على حذر لا يتغلب آثار إجهاد فسيولوجي بموثوقية.' },
      { en: 'Extra documentation adds load to already tired staff.', ar: 'توثيق إضافي يضيف حملاً لطاقم متعب أصلاً.' },
    ],
  },
  'q-L16-036-05': {
    vignette: { en: 'A quiet zone protects nurses preparing medicines from interruptions.', ar: 'منطقة هادئة تحمي ممرضات يحضرن أدوية من مقاطعات.' },
    optionRationales: [
      { en: 'Protection from interruption supports staff, never punishes them.', ar: 'حماية من مقاطعة تدعم طاقماً، لا تعاقبه أبداً.' },
      { en: 'Correct — redesigning environment reduces cognitive load and interruptions.', ar: 'صحيح — إعادة تصميم بيئة تقلل حملاً إدراكياً ومقاطعات.' },
      { en: 'Staffing numbers stay unchanged by a quiet protocol.', ar: 'أعداد توظيف تبقى دون تغيير ببروتوكول هادئ.' },
      { en: 'Documentation remains required after protected preparation finishes safely.', ar: 'توثيق يبقى مطلوباً بعد انتهاء تحضير محمي بأمان.' },
    ],
  },
  'q-L16-036-06': {
    vignette: { en: 'A hoist transfer protects both patient and nurse backs.', ar: 'نقل برافعة يحمي مريضاً وظهور ممرضات معاً.' },
    optionRationales: [
      { en: 'Speed without safety injures staff and frightens patients.', ar: 'سرعة دون سلامة تصيب طاقماً وتخيف مرضى.' },
      { en: 'Correct — ergonomics reduces staff injury and patient falls.', ar: 'صحيح — بيئة عمل تقلل إصابة طاقم وسقوط مريض.' },
      { en: 'Fewer hoists force risky manual lifting more often.', ar: 'رافعات أقل تفرض رفعاً يدوياً خطيراً أكثر.' },
      { en: 'Staffing need follows assessment, not ergonomics purpose itself.', ar: 'حاجة توظيف تتبع تقييماً، لا غرض بيئة عمل نفسه.' },
    ],
  },
  'q-L16-036-07': {
    vignette: { en: 'Steps sit on a checklist instead of in memory.', ar: 'خطوات تجلس على قائمة بدلاً من ذاكرة.' },
    optionRationales: [
      { en: 'Memorised steps vanish under interruption and workload pressure.', ar: 'خطوات محفوظة تختفي تحت مقاطعة وضغط عبء.' },
      { en: 'Correct — checklists externalise steps as work proceeds safely.', ar: 'صحيح — قوائم تخرج خطوات أثناء تقدم عمل بأمان.' },
      { en: 'Verbal handover alone relies entirely on listener memory.', ar: 'تسليم شفهي وحده يعتمد كلياً ذاكرة مستمع.' },
      { en: 'Office policies are unavailable at the moment needed.', ar: 'سياسات مكتب غير متاحة لحظة حاجة إليها.' },
    ],
  },
  'q-L16-036-08': {
    vignette: { en: 'After consecutive nights, a nurse makes an unusual error.', ar: 'بعد ليالٍ متتالية، ممرضة ترتكب خطأ غير معتاد.' },
    optionRationales: [
      { en: 'One fatigue error does not prove unfitness to practise.', ar: 'خطأ إجهاد واحد لا يثبت عدم لياقة ممارسة.' },
      { en: 'Correct — sustained nights impair performance; rostering needs review.', ar: 'صحيح — ليالٍ مستدامة تضعف أداء؛ وجدولة تحتاج مراجعة.' },
      { en: 'Review still finds rostering and process improvements available.', ar: 'مراجعة ما زالت تجد تحسينات جدولة وعملية متاحة.' },
      { en: 'Discipline ignores predictable fatigue created by roster design.', ar: 'تأديب يتجاهل إجهاداً متوقعاً خلقه تصميم جدول.' },
    ],
  },
  'q-L16-036-09': {
    vignette: { en: 'A pump library removes a risky mental calculation entirely.', ar: 'مكتبة مضخة تزيل حساباً ذهنياً خطيراً تماماً.' },
    optionRationales: [
      { en: 'Memorising complex calculations forces humans fitting difficult tasks.', ar: 'حفظ حسابات معقدة يفرض بشراً يناسبون مهام صعبة.' },
      { en: 'Correct — preset libraries fit tasks to human limits.', ar: 'صحيح — مكتبات مسبقة تناسب مهام لحدود بشرية.' },
      { en: 'Working faster increases error under cognitive load greatly.', ar: 'عمل أسرع يزيد خطأ تحت حمل إدراكي كثيراً.' },
      { en: 'Longer shifts worsen fatigue rather than fitting humans.', ar: 'ورديات أطول تسوّئ إجهاداً بدلاً من مناسبة بشر.' },
    ],
  },
  'q-L16-036-10': {
    vignette: { en: 'A safety team compares reminders against equipment redesign options.', ar: 'فريق سلامة يقارن تذكيرات بخيارات إعادة تصميم معدات.' },
    optionRationales: [
      { en: 'Education and reminders are among weakest controls available.', ar: 'تعليم وتذكيرات من أضعف ضوابط متاحة.' },
      { en: 'Correct — standardisation and forcing functions outrank education reminders.', ar: 'صحيح — توحيد ووظائف قسرية تتفوق تعليماً وتذكيرات.' },
      { en: 'Double checks rely on humans; automation removes reliance.', ar: 'فحوص مزدوجة تعتمد بشراً؛ وأتمتة تزيل اعتماداً.' },
      { en: 'Controls differ greatly in strength and reliability achieved.', ar: 'ضوابط تختلف كثيراً قوة وموثوقية محققة.' },
    ],
  },
  'q-L16-036-11': {
    vignette: { en: 'A cramped bay makes hoist transfers awkward and unsafe.', ar: 'حجرة ضيقة تجعل نقل رافعة محرجاً وغير آمن.' },
    optionRationales: [
      { en: 'Floor colour does not determine transfer safety mechanically.', ar: 'لون أرضية لا يحدد سلامة نقل ميكانيكياً.' },
      { en: 'Correct — equipment availability, correct use and space matter.', ar: 'صحيح — توفر معدات واستخدام صحيح ومساحة تهم.' },
      { en: 'Day room chairs are irrelevant to bedside transfers.', ar: 'كراسي غرفة نهار لا علاقة لها بنقل سرير.' },
      { en: 'Television position does not affect handling injury risk.', ar: 'موضع تلفاز لا يؤثر خطر إصابة مناولة.' },
    ],
  },
  'q-L16-036-12': {
    vignette: { en: 'A repetitive labelling task produces errors every single week.', ar: 'مهمة وسم متكررة تنتج أخطاء كل أسبوع.' },
    optionRationales: [
      { en: 'Concentration exhortations fail against repetitive task design flaws.', ar: 'حث تركيز يفشل أمام عيوب تصميم مهمة متكررة.' },
      { en: 'Correct — simplify, standardise and automate repetitive tasks where possible.', ar: 'صحيح — بسّط ووحّد وأتمت مهام متكررة حيث أمكن.' },
      { en: 'Extra double checks add burden without removing opportunities.', ar: 'فحوص مزدوجة إضافية تضيف عبئاً دون إزالة فرص.' },
      { en: 'Rotation spreads errors rather than redesigning task itself.', ar: 'تناوب ينشر أخطاء بدلاً من إعادة تصميم مهمة نفسها.' },
    ],
  },
  // quiz-NV-L16-037 — Building a Learning Organisation in Healthcare
  'q-L16-037-01': {
    vignette: { en: 'A near miss changes how the whole ward works.', ar: 'حادث قريب يغير كيف يعمل جناح كامل.' },
    optionRationales: [
      { en: 'Course counts measure training volume, not changed practice.', ar: 'أعداد دورات تقيس حجم تدريب، لا ممارسة متغيرة.' },
      { en: 'Correct — learning organisations turn experience into changed practice.', ar: 'صحيح — منظمات متعلمة تحول خبرة لممارسة متغيرة.' },
      { en: 'Few incidents may mean under-reporting, not real learning.', ar: 'حوادث قليلة قد تعني نقص إبلاغ، لا تعلماً حقيقياً.' },
      { en: 'Experienced staff alone cannot guarantee organisational learning loops.', ar: 'طاقم خبير وحده لا يضمن حلقات تعلم منظمي.' },
    ],
  },
  'q-L16-037-02': {
    vignette: { en: 'A departing nurse takes hard-won lessons with her today.', ar: 'ممرضة مغادرة تأخذ دروساً مكتسبة بصعوبة معها اليوم.' },
    optionRationales: [
      { en: 'Individual memory leaves when experienced staff move on.', ar: 'ذاكرة فردية تغادر حين ينتقل طاقم خبير.' },
      { en: 'Correct — documented lessons survive turnover and preserve memory.', ar: 'صحيح — دروس موثقة تنجو دوراناً وتحفظ ذاكرة.' },
      { en: 'Fewer meetings reduce sharing without preserving any knowledge.', ar: 'اجتماعات أقل تقلل مشاركة دون حفظ أي معرفة.' },
      { en: 'Avoiding failure discussion buries lessons organisation needs most.', ar: 'تجنب نقاش فشل يدفن دروساً تحتاجها منظمة أكثر.' },
    ],
  },
  'q-L16-037-03': {
    vignette: { en: 'After blame, incident reports from a ward stop completely.', ar: 'بعد لوم، تقارير حوادث جناح تتوقف تماماً.' },
    optionRationales: [
      { en: 'Structured debriefs surface lessons and strengthen organisational learning.', ar: 'تفريغات منظمة تظهر دروساً وتقوي تعلماً منظمياً.' },
      { en: 'Correct — blame after disclosure stops reporting and learning.', ar: 'صحيح — لوم بعد إفصاح يوقف إبلاغاً وتعلماً.' },
      { en: 'Reflection time converts experience into usable shared knowledge.', ar: 'وقت تأمل يحول خبرة لمعرفة مشتركة قابلة استخدام.' },
      { en: 'Sharing across units spreads lessons beyond one team.', ar: 'مشاركة عبر وحدات تنشر دروساً غير فريق واحد.' },
    ],
  },
  'q-L16-037-04': {
    vignette: { en: 'Wound nurses across sites meet to share expertise monthly.', ar: 'ممرضات جروح عبر مواقع يجتمعن مشاركة خبرة شهرياً.' },
    optionRationales: [
      { en: 'Disciplinary committees judge conduct, not shared practice learning.', ar: 'لجان تأديبية تحاكم سلوكاً، لا تعلم ممارسة مشتركاً.' },
      { en: 'Correct — communities of practice share expertise around domains.', ar: 'صحيح — مجتمعات ممارسة تشارك خبرة حول مجالات.' },
      { en: 'Union branches represent staff interests, not practice domains.', ar: 'فروع نقابة تمثل مصالح طاقم، لا مجالات ممارسة.' },
      { en: 'Management meetings direct operations rather than peer learning.', ar: 'اجتماعات إدارة توجه عمليات بدلاً من تعلم أقران.' },
    ],
  },
  'q-L16-037-05': {
    vignette: { en: 'Staff describe a change born from their own concern.', ar: 'طاقم يصف تغييراً وُلد من قلقه الخاص.' },
    optionRationales: [
      { en: 'Report counts alone cannot show learning actually happened.', ar: 'أعداد تقارير وحدها لا تظهر تعلماً حدث فعلاً.' },
      { en: 'Correct — staff describing resulting change evidences real learning.', ar: 'صحيح — وصف طاقم تغييراً ناتجاً يثبت تعلماً حقيقياً.' },
      { en: 'Degrees measure qualifications, not organisational learning loops functioning.', ar: 'شهادات تقيس مؤهلات، لا حلقات تعلم منظمي عاملة.' },
      { en: 'Policy counts say nothing about lessons changing practice.', ar: 'أعداد سياسات لا تقول شيئاً عن دروس تغير ممارسة.' },
    ],
  },
  'q-L16-037-06': {
    vignette: { en: 'A leader asks questions instead of supplying instant answers.', ar: 'قائدة تطرح أسئلة بدلاً من تقديم إجابات فورية.' },
    optionRationales: [
      { en: 'Instant answers create dependence and stop team thinking.', ar: 'إجابات فورية تخلق اعتماداً وتوقف تفكير فريق.' },
      { en: 'Correct — questioning, reflection and resourcing build learning culture.', ar: 'صحيح — تساؤل وتأمل وتوفير موارد يبني ثقافة تعلم.' },
      { en: 'Punishing reporters silences information learning depends upon entirely.', ar: 'معاقبة مبلغين تسكت معلومات يعتمد عليها تعلم كلياً.' },
      { en: 'Hoarding lessons prevents spread across the wider organisation.', ar: 'احتكار دروس يمنع انتشاراً عبر منظمة أوسع.' },
    ],
  },
  'q-L16-037-07': {
    vignette: { en: 'Constant turnover leaves every shift full of strangers.', ar: 'دوران مستمر يترك كل وردية مليئة غرباء.' },
    optionRationales: [
      { en: 'Training cost matters, but safety loss runs deeper.', ar: 'تكلفة تدريب تهم، لكن خسارة سلامة أعمق.' },
      { en: 'Correct — turnover destroys memory and team familiarity together.', ar: 'صحيح — دوران يدمر ذاكرة وألفة فريق معاً.' },
      { en: 'Meeting numbers are trivial beside lost shared knowledge.', ar: 'أعداد اجتماعات تافهة بجانب معرفة مشتركة مفقودة.' },
      { en: 'Recruitment speed is consequence, not main safety mechanism.', ar: 'سرعة توظيف نتيجة، لا آلية سلامة رئيسية.' },
    ],
  },
  'q-L16-037-08': {
    vignette: { en: 'A team debriefs after a difficult resuscitation attempt together.', ar: 'فريق يفرّغ بعد محاولة إنعاش صعبة معاً.' },
    optionRationales: [
      { en: 'Blame assignment silences the very reflection debriefs need.', ar: 'تعيين لوم يسكت التأمل ذاته الذي تحتاجه تفريغات.' },
      { en: 'Correct — debriefs turn experience into shared transferable lessons.', ar: 'صحيح — تفريغات تحول خبرة لدروس مشتركة قابلة نقل.' },
      { en: 'Documentation is by-product, not the learning mechanism itself.', ar: 'توثيق منتج جانبي، لا آلية تعلم نفسها.' },
      { en: 'Staffing numbers do not fall because debriefs happened.', ar: 'أعداد توظيف لا تنخفض لأن تفريغات حدثت.' },
    ],
  },
  'q-L16-037-09': {
    vignette: { en: 'A solved labelling problem surprises the neighbouring ward later.', ar: 'مشكلة وسم محلولة تفاجئ جناحاً مجاوراً لاحقاً.' },
    optionRationales: [
      { en: 'Correct — solved problems recurring elsewhere show transfer failure.', ar: 'صحيح — مشاكل محلولة تتكرر في مكان آخر تظهر فشل نقل.' },
      { en: 'Sharing audit results is knowledge transferring successfully across.', ar: 'مشاركة نتائج تدقيق معرفة تنتقل بنجاح عبر.' },
      { en: 'Updated policies embed incident lessons into organisational memory.', ar: 'سياسات محدثة ترسخ دروس حادث في ذاكرة منظمة.' },
      { en: 'Debriefs create lessons ready for wider sharing afterwards.', ar: 'تفريغات تخلق دروساً جاهزة لمشاركة أوسع بعدها.' },
    ],
  },
  'q-L16-037-10': {
    vignette: { en: 'Busy shifts leave no space to examine what happened.', ar: 'ورديات مزدحمة لا تترك مساحة فحص ما حدث.' },
    optionRationales: [
      { en: 'Reflection time does not permanently reduce clinical workload.', ar: 'وقت تأمل لا يقلل عبء سريرياً دائماً.' },
      { en: 'Correct — learning needs space examining experience beyond busywork.', ar: 'صحيح — تعلم يحتاج مساحة فحص خبرة غير الانشغال.' },
      { en: 'Formal training still teaches skills reflection cannot replace.', ar: 'تدريب رسمي ما زال يعلّم مهارات لا يستبدلها تأمل.' },
      { en: 'Accreditation is incidental beside genuine learning value gained.', ar: 'اعتماد عرضي بجانب قيمة تعلم حقيقية مكتسبة.' },
    ],
  },
  'q-L16-037-11': {
    vignette: { en: 'One ward improvement deserves spreading to other units carefully.', ar: 'تحسين جناح يستحق انتشاراً لوحدات أخرى بحذر.' },
    optionRationales: [
      { en: 'Undocumented local changes cannot spread or be adapted.', ar: 'تغييرات محلية غير موثقة لا تنتشر أو تتكيف.' },
      { en: 'Correct — document, share results and support local adaptation.', ar: 'صحيح — وثّق وشارك نتائج وادعم تكيفاً محلياً.' },
      { en: 'Identical mandates ignore differing contexts and breed resistance.', ar: 'فرض متطابق يتجاهل سياقات مختلفة ويولد مقاومة.' },
      { en: 'Waiting nationally wastes proven local improvement for years.', ar: 'انتظار وطني يهدر تحسيناً محلياً مثبتاً لسنوات.' },
    ],
  },
  'q-L16-037-12': {
    vignette: { en: 'Staff admit uncertainty openly during safety huddles here.', ar: 'طاقم يعترف عدم يقين علناً أثناء اجتماعات سلامة هنا.' },
    optionRationales: [
      { en: 'Intelligence cannot surface information fear keeps hidden away.', ar: 'ذكاء لا يظهر معلومات يخفيها خوف بعيداً.' },
      { en: 'Correct — safety to report and question enables learning.', ar: 'صحيح — أمان إبلاغ وتساؤل يمكّن تعلماً.' },
      { en: 'Standards remain essential alongside psychological safety culture together.', ar: 'معايير تبقى أساسية بجانب ثقافة أمان نفسي معاً.' },
      { en: 'Threat suppresses disclosure learning absolutely depends upon daily.', ar: 'تهديد يقمع إفصاحاً يعتمد عليه تعلم كلياً يومياً.' },
    ],
  },
  // quiz-NV-L16-038 — Reducing Healthcare-Associated Infections
  'q-L16-038-01': {
    vignette: { en: 'A catheter remains days after its indication ended quietly.', ar: 'قسطرة تبقى أياماً بعد انتهاء مؤشرها بهدوء.' },
    optionRationales: [
      { en: 'Daily irrigation adds manipulation without removing catheter risk.', ar: 'ري يومي يضيف مناولة دون إزالة خطر قسطرة.' },
      { en: 'Correct — avoid unnecessary catheters and review need daily.', ar: 'صحيح — تجنب قسطرات غير ضرورية وراجع حاجة يومياً.' },
      { en: 'Larger catheters traumatise urethras and raise infection risk.', ar: 'قسطرات أكبر تصدم مجرى بول وترفع خطر عدوى.' },
      { en: 'Bag changes break closed systems and invite contamination.', ar: 'تغيير أكياس يكسر أنظمة مغلقة ويدعو تلوثاً.' },
    ],
  },
  'q-L16-038-02': {
    vignette: { en: 'A central line insertion trolley is prepared sterilely today.', ar: 'عربة إدخال خط مركزي تُحضّر تعقيمياً اليوم.' },
    optionRationales: [
      { en: 'Routine prophylaxis is not an insertion bundle element.', ar: 'وقاية روتينية ليست عنصر حزمة إدخال.' },
      { en: 'Correct — maximal barriers and chlorhexidine antisepsis belong bundled.', ar: 'صحيح — حواجز قصوى وتطهير كلورهيكسيدين ينتميان حزمة.' },
      { en: 'Unneeded daily dressing changes disturb sterile sites unnecessarily.', ar: 'تغيير ضماد يومي غير لازم يزعج مواقع معقمة دون حاجة.' },
      { en: 'Femoral sites carry higher infection risk than alternatives.', ar: 'مواقع فخذية تحمل خطر عدوى أعلى من بدائل.' },
    ],
  },
  'q-L16-038-03': {
    vignette: { en: 'A ventilated patient lies flat after routine care today.', ar: 'مريض مهوّى يستلقي مسطحاً بعد رعاية روتينية اليوم.' },
    optionRationales: [
      { en: 'Flat positioning promotes aspiration of secretions into lungs.', ar: 'وضع مسطح يشجع شفط إفرازات إلى رئتين.' },
      { en: 'Correct — elevating bed head reduces aspiration risk significantly.', ar: 'صحيح — رفع رأس سرير يقلل خطر شفط كثيراً.' },
      { en: 'Deeper sedation impairs coughing and prolongs ventilation duration.', ar: 'تخدير أعمق يضعف سعالاً ويطيل مدة تهوية.' },
      { en: 'Avoiding oral care increases bacterial colonisation and pneumonia.', ar: 'تجنب رعاية فم يزيد استعماراً بكتيرياً والتهاب رئة.' },
    ],
  },
  'q-L16-038-04': {
    vignette: { en: 'A new admission has no known infection diagnosis yet.', ar: 'دخول جديد بلا تشخيص عدوى معروف بعد.' },
    optionRationales: [
      { en: 'Undiagnosed carriers transmit before anyone labels their infection.', ar: 'حاملون غير مشخصين ينقلون قبل تسمية عداوهم.' },
      { en: 'Correct — standard precautions apply to every patient always.', ar: 'صحيح — احتياطات معيارية تنطبق كل مريض دائماً.' },
      { en: 'Isolation rooms add precautions beyond universal standard ones.', ar: 'غرف عزل تضيف احتياطات غير معيارية شاملة.' },
      { en: 'Routine contact also transmits organisms between patients daily.', ar: 'اتصال روتيني ينقل أيضاً كائنات بين مرضى يومياً.' },
    ],
  },
  'q-L16-038-05': {
    vignette: { en: 'Isolation starts a day after symptoms first appeared here.', ar: 'عزل يبدأ بعد يوم من ظهور أعراض أولاً هنا.' },
    optionRationales: [
      { en: 'Equipment waste is trivial beside transmission already occurring.', ar: 'هدر معدات تافه بجانب انتقال حدث أصلاً.' },
      { en: 'Correct — transmission occurs before delayed precautions finally begin.', ar: 'صحيح — انتقال يحدث قبل بدء احتياطات متأخرة أخيراً.' },
      { en: 'Documentation burden does not explain increased infection risk.', ar: 'عبء توثيق لا يفسر خطر عدوى متزايداً.' },
      { en: 'Morale effects are secondary to organism spread risk.', ar: 'آثار معنويات ثانوية لخطر انتشار كائنات.' },
    ],
  },
  'q-L16-038-06': {
    vignette: { en: 'No documented indication supports this long-standing urinary catheter anymore.', ar: 'لا مؤشر موثق يدعم قسطرة بولية طويلة هذه بعد.' },
    optionRationales: [
      { en: 'Changing catheters retains device risk and adds trauma.', ar: 'تغيير قسطرات يبقي خطر جهاز ويضيف صدمة.' },
      { en: 'Correct — review ongoing need and remove if unindicated.', ar: 'صحيح — راجع حاجة مستمرة وأزل إن غير مؤشرة.' },
      { en: 'Irrigation does not justify keeping an unneeded catheter.', ar: 'ري لا يبرر إبقاء قسطرة غير لازمة.' },
      { en: 'Documenting presence without action leaves infection risk accumulating.', ar: 'توثيق وجود دون إجراء يترك خطر عدوى يتراكم.' },
    ],
  },
  'q-L16-038-07': {
    vignette: { en: 'Antibiotics continue long after cultures suggest stopping them safely.', ar: 'مضادات حيوية تستمر طويلاً بعد اقتراح مزارع إيقافها بأمان.' },
    optionRationales: [
      { en: 'Cost saving is secondary to resistance prevention benefits.', ar: 'توفير تكلفة ثانوي لفوائد منع مقاومة.' },
      { en: 'Correct — unnecessary antibiotics drive resistance and associated infections.', ar: 'صحيح — مضادات غير ضرورية تقود مقاومة وعدوى مرتبطة.' },
      { en: 'Hand hygiene remains essential alongside stewardship programmes together.', ar: 'نظافة يد تبقى أساسية بجانب برامج إشراف معاً.' },
      { en: 'Admissions do not shorten simply through stewardship alone.', ar: 'إقامات لا تقصر ببساطة عبر إشراف وحده.' },
    ],
  },
  'q-L16-038-08': {
    vignette: { en: 'Cultures are pending before antibiotics begin for suspected sepsis.', ar: 'مزارع معلقة قبل بدء مضادات لاشتباه إنتان.' },
    optionRationales: [
      { en: 'Skipping cultures destroys diagnostic yield guiding later narrowing.', ar: 'تخطي مزارع يدمر عائداً تشخيصياً يوجه تضييقاً لاحقاً.' },
      { en: 'Correct — cultures before antibiotics, then prompt need review.', ar: 'صحيح — مزارع قبل مضادات، ثم مراجعة حاجة فورية.' },
      { en: 'Continuing regardless response breeds resistance and drug harm.', ar: 'استمرار بغض استجابة يولد مقاومة وضرر دواء.' },
      { en: 'Allergy documentation protects patients from dangerous antibiotic reactions.', ar: 'توثيق حساسية يحمي مرضى من تفاعلات مضاد خطيرة.' },
    ],
  },
  'q-L16-038-09': {
    vignette: { en: 'Two units use catheters very differently each month here.', ar: 'وحدتان تستخدمان قسطرات بشكل مختلف جداً شهرياً هنا.' },
    optionRationales: [
      { en: 'Raw yearly totals ignore differing device exposure levels.', ar: 'مجاميع سنوية خام تتجاهل مستويات تعرض جهاز مختلفة.' },
      { en: 'Correct — rates per device days adjust for exposure.', ar: 'صحيح — معدلات لكل أيام جهاز تعدل تعرضاً.' },
      { en: 'Isolation room counts measure capacity, not infection rates.', ar: 'أعداد غرف عزل تقيس قدرة، لا معدلات عدوى.' },
      { en: 'Culture counts measure testing activity, not infection incidence.', ar: 'أعداد مزارع تقيس نشاط اختبار، لا حدوث عدوى.' },
    ],
  },
  'q-L16-038-10': {
    vignette: { en: 'Shared equipment moves between patients all day long here.', ar: 'معدات مشتركة تنتقل بين مرضى طوال يوم هنا.' },
    optionRationales: [
      { en: 'Satisfaction improves, but transmission prevention is main purpose.', ar: 'رضا يتحسن، لكن منع انتقال غرض رئيسي.' },
      { en: 'Correct — contaminated surfaces and equipment transmit organisms between patients.', ar: 'صحيح — أسطح ومعدات ملوثة تنقل كائنات بين مرضى.' },
      { en: 'Hand hygiene and cleaning complement each other always.', ar: 'نظافة يد وتنظيف يكملان بعضهما دائماً.' },
      { en: 'Documentation duties remain regardless environmental cleaning quality achieved.', ar: 'واجبات توثيق تبقى بغض جودة تنظيف بيئي محققة.' },
    ],
  },
  'q-L16-038-11': {
    vignette: { en: 'Infection rates fall while device use stays stable here.', ar: 'معدلات عدوى تنخفض بينما استخدام جهاز يبقى مستقراً هنا.' },
    optionRationales: [
      { en: 'Building rooms shows investment, not infections prevented actually.', ar: 'بناء غرف يظهر استثماراً، لا عدوى ممنوعة فعلاً.' },
      { en: 'Correct — sustained rate falls with stable use prove prevention.', ar: 'صحيح — انخفاض معدل مستدام مع استخدام مستقر يثبت منعاً.' },
      { en: 'More cultures may reflect more suspected infections occurring.', ar: 'مزارع أكثر قد تعكس عدوى مشتبهة أكثر حادثة.' },
      { en: 'Training attendance alone never proves infection rates improved.', ar: 'حضور تدريب وحده لا يثبت تحسن معدلات عدوى أبداً.' },
    ],
  },
  'q-L16-038-12': {
    vignette: { en: 'A patient carries a multi-resistant organism on screening today.', ar: 'مريض يحمل كائناً متعدد مقاومة بفحص اليوم.' },
    optionRationales: [
      { en: 'Reused gloves carry organisms directly to next patient.', ar: 'قفازات معاد استخدامها تحمل كائنات مباشرة لمريض تالٍ.' },
      { en: 'Correct — contact precautions, hand hygiene and equipment control.', ar: 'صحيح — احتياطات اتصال ونظافة يد وتحكم معدات.' },
      { en: 'Physiotherapy continues safely with precautions applied properly throughout.', ar: 'علاج طبيعي يستمر بأمان مع احتياطات مطبقة سليماً طوالاً.' },
      { en: 'Wound care continues; precautions prevent cross-transmission during it.', ar: 'رعاية جرح تستمر؛ واحتياطات تمنع انتقالاً متقاطعاً أثناءها.' },
    ],
  },
  // quiz-NV-L16-039 — Clinical Integration and Case Synthesis in Leadership, Management and Quality
  'q-L16-039-01': {
    vignette: { en: 'Short staffing and a deteriorating patient compete for attention.', ar: 'نقص طاقم ومريض متدهور يتنافسان انتباهاً.' },
    optionRationales: [
      { en: 'Clinical skill alone ignores reporting the staffing gap.', ar: 'مهارة سريرية وحدها تتجاهل إبلاغ فجوة توظيف.' },
      { en: 'Correct — judgement, prioritisation and escalation operate together here.', ar: 'صحيح — حكم وأولوية وتصعيد تعمل معاً هنا.' },
      { en: 'Management alone cannot assess which patient deteriorates first.', ar: 'إدارة وحدها لا تقيم أي مريض يتدهور أولاً.' },
      { en: 'Waiting abandons both patient assessment and gap escalation.', ar: 'انتظار يهجر تقييم مريض وتصعيد فجوة معاً.' },
    ],
  },
  'q-L16-039-02': {
    vignette: { en: 'Missed observations precede a postoperative deterioration overnight here.', ar: 'ملاحظات فائتة تسبق تدهوراً بعد جراحة ليلاً هنا.' },
    optionRationales: [
      { en: 'Silent treatment leaves system causes ready to recur.', ar: 'علاج صامت يترك أسباب نظام جاهزة تكراراً.' },
      { en: 'Correct — treat, review, change systems and report staffing.', ar: 'صحيح — عالج وراجع وغير أنظمة وأبلغ توظيفاً.' },
      { en: 'Discipline alone ignores handover and escalation design faults.', ar: 'تأديب وحده يتجاهل عيوب تصميم تسليم وتصعيد.' },
      { en: 'Policy without review may miss actual contributing causes.', ar: 'سياسة دون مراجعة قد تفوت أسباباً مساهمة فعلية.' },
    ],
  },
  'q-L16-039-03': {
    vignette: { en: 'An experienced nurse quietly resists a new safety checklist.', ar: 'ممرضة خبيرة تقاوم بهدوء قائمة سلامة جديدة.' },
    optionRationales: [
      { en: 'Public insistence humiliates and hardens resistance further still.', ar: 'إصرار علني يهين ويصلب مقاومة أكثر.' },
      { en: 'Correct — explore concern privately; simplify process if needed.', ar: 'صحيح — استكشف قلقاً خصوصياً؛ وبسّط عملية إن لزم.' },
      { en: 'Immediate reporting skips learning what resistance signals here.', ar: 'إبلاغ فوري يتخطى تعلم ما تشيره مقاومة هنا.' },
      { en: 'Abandoning checklist loses safety benefit without exploring concerns.', ar: 'هجر قائمة يفقد فائدة سلامة دون استكشاف مخاوف.' },
    ],
  },
  'q-L16-039-04': {
    vignette: { en: 'Discharge pauses because medicines reconciliation is missing today.', ar: 'خروج يتوقف لأن مطابقة أدوية مفقودة اليوم.' },
    optionRationales: [
      { en: 'Safe pauses protect flow from harmful readmission later.', ar: 'وقفات آمنة تحمي تدفقاً من إعادة دخول ضارة لاحقاً.' },
      { en: 'Correct — stopping unsafe discharge is advocacy and safety.', ar: 'صحيح — إيقاف خروج غير آمن مناصرة وسلامة.' },
      { en: 'Management failure framing blames nurse preventing patient harm.', ar: 'تأطير فشل إدارة يلوم ممرضة تمنع ضرر مريض.' },
      { en: 'Delay is necessary until medicines are reconciled safely.', ar: 'تأخير ضروري حتى تطابق أدوية بأمان.' },
    ],
  },
  'q-L16-039-05': {
    vignette: { en: 'A near miss reaches a nurse just in time.', ar: 'حادث قريب يصل ممرضة في وقت مناسب.' },
    optionRationales: [
      { en: 'Ignoring near misses wastes free lessons before harm.', ar: 'تجاهل حوادث قريبة يهدر دروساً مجانية قبل ضرر.' },
      { en: 'Correct — fix, report, analyse, change process, then audit.', ar: 'صحيح — أصلح وأبلغ وحلل وغير عملية ثم دقق.' },
      { en: 'Blame closes reporting without changing contributing system factors.', ar: 'لوم يغلق إبلاغاً دون تغيير عوامل نظام مساهمة.' },
      { en: 'Policy alone rarely changes bedside process behaviour reliably.', ar: 'سياسة وحدها نادراً تغير سلوك عملية سرير بموثوقية.' },
    ],
  },
  'q-L16-039-06': {
    vignette: { en: 'High acuity meets one experienced and one new nurse.', ar: 'حدة عالية تقابل ممرضة خبيرة وأخرى جديدة.' },
    optionRationales: [
      { en: 'Equal unstable loads exceed new nurse competence safely.', ar: 'أحمال غير مستقرة متساوية تتجاوز كفاءة ممرضة جديدة بأمان.' },
      { en: 'Correct — match acuity to competence with clear escalation triggers.', ar: 'صحيح — طابق حدة بكفاءة مع محفزات تصعيد واضحة.' },
      { en: 'Stable patients still need supervision for new nurses.', ar: 'مرضى مستقرون ما زالوا يحتاجون إشرافاً لممرضات جدد.' },
      { en: 'Full charge loads remove oversight whole shift needs.', ar: 'أحمال مسؤول كاملة تزيل إشرافاً تحتاجه وردية كاملة.' },
    ],
  },
  'q-L16-039-07': {
    vignette: { en: 'Leaders create permission; methods convert it into improvement.', ar: 'قادة يخلقون إذناً؛ وطرق تحوله لتحسين.' },
    optionRationales: [
      { en: 'Budgets and audits are fragments, not whole disciplines.', ar: 'ميزانيات وتدقيقات أجزاء، لا تخصصات كاملة.' },
      { en: 'Correct — leadership conditions plus methods produce better care.', ar: 'صحيح — ظروف قيادة مع طرق تنتج رعاية أفضل.' },
      { en: 'Both disciplines intertwine in every successful improvement programme.', ar: 'تخصصان يتشابكان كل برنامج تحسين ناجح.' },
      { en: 'Improvement needs leadership culture, resources and permission sustained.', ar: 'تحسين يحتاج ثقافة قيادة وموارد وإذناً مستداماً.' },
    ],
  },
  'q-L16-039-08': {
    vignette: { en: 'A harmed patient and shaken team both need honesty.', ar: 'مريض متضرر وفريق مهتز كلاهما يحتاج صدقاً.' },
    optionRationales: [
      { en: 'Denial destroys trust and blocks system learning completely.', ar: 'إنكار يدمر ثقة ويمنع تعلم نظام تماماً.' },
      { en: 'Correct — disclose honestly, support people, report for learning.', ar: 'صحيح — أفصح بصدق وادعم أشخاصاً وأبلغ تعلماً.' },
      { en: 'Blaming juniors hides system causes and silences reporting.', ar: 'لوم صغار يخفي أسباب نظام ويسكت إبلاغاً.' },
      { en: 'Calling harm unavoidable prevents honest review and change.', ar: 'تسمية ضرر لا مفر منه تمنع مراجعة صادقة وتغييراً.' },
    ],
  },
  'q-L16-039-09': {
    vignette: { en: 'Discharge reconciliation fails repeatedly despite annual staff training.', ar: 'مطابقة خروج تفشل مراراً رغم تدريب طاقم سنوي.' },
    optionRationales: [
      { en: 'Retraining repeats a weak control already proven insufficient.', ar: 'إعادة تدريب تكرر ضابطاً ضعيفاً ثبت قصوره أصلاً.' },
      { en: 'Correct — analyse, standardise, embed workflow, audit and feedback.', ar: 'صحيح — حلل ووحّد وارسخ سير عمل ودقق وغذِّ راجعاً.' },
      { en: 'Signature boxes document failure without redesigning process itself.', ar: 'مربعات توقيع توثق فشلاً دون إعادة تصميم عملية نفسها.' },
      { en: 'Patients cannot safely own professional reconciliation accountability duties.', ar: 'مرضى لا يملكون بأمان واجبات مساءلة مطابقة مهنية.' },
    ],
  },
  'q-L16-039-10': {
    vignette: { en: 'One action protects a patient and improves the system.', ar: 'إجراء واحد يحمي مريضاً ويحسن نظاماً.' },
    optionRationales: [
      { en: 'Solo audit forms show one domain only here.', ar: 'نماذج تدقيق فردية تظهر مجالاً واحداً فقط هنا.' },
      { en: 'Correct — noticing, reassigning and reporting integrates three domains.', ar: 'صحيح — ملاحظة وإعادة تكليف وإبلاغ يدمج مجالات ثلاثة.' },
      { en: 'Course attendance alone demonstrates no bedside integrated action.', ar: 'حضور دورة وحده لا يثبت إجراء سرير مدمجاً.' },
      { en: 'Writing policy alone lacks immediate patient protection action.', ar: 'كتابة سياسة وحدها تفتقر إجراء حماية مريض فورياً.' },
    ],
  },
  'q-L16-039-11': {
    vignette: { en: 'A nurse is pressured to hide a delay falsely.', ar: 'ممرضة تُضغط إخفاء تأخير زيفاً.' },
    optionRationales: [
      { en: 'Complying falsifies records and endangers future patient care.', ar: 'امتثال يزور سجلات ويعرض رعاية مريض مستقبلية.' },
      { en: 'Correct — refuse, document accurately and raise concern properly.', ar: 'صحيح — ارفض ووثق بدقة وأثر قلقاً سليماً.' },
      { en: 'Indefinite delay also falsifies timing by omission effectively.', ar: 'تأخير غير محدد يزور توقيتاً بإغفال فعلياً أيضاً.' },
      { en: 'Colleague signatures spread falsification rather than resolving it.', ar: 'توقيعات زميلة تنشر تزويراً بدلاً من حله.' },
    ],
  },
  'q-L16-039-12': {
    vignette: { en: 'Reports rise, harm falls and workload feels managed here.', ar: 'تقارير ترتفع وضرر ينخفض وعبء يبدو مداراً هنا.' },
    optionRationales: [
      { en: 'Fewer reports may signal fear, not safer care.', ar: 'تقارير أقل قد تشير خوفاً، لا رعاية آمن.' },
      { en: 'Correct — acted-on reports, improving harm, managed workload succeed.', ar: 'صحيح — تقارير معالجة وضرر متحسن وعبء مدار تنجح.' },
      { en: 'Mission statements alone prove no integrated improvement happening.', ar: 'بيانات مهمة وحدها لا تثبت تحسناً مدمجاً حادثاً.' },
      { en: 'Shorter meetings say nothing about harm or workload.', ar: 'اجتماعات أقصر لا تقول شيئاً عن ضرر أو عبء.' },
    ],
  },
  // quiz-NV-L16-040 — Leadership and Quality Review, Exam Preparation and Safety Synthesis
  'q-L16-040-01': {
    vignette: { en: 'A task moves; accountability stays with the delegating nurse.', ar: 'مهمة تنتقل؛ ومساءلة تبقى مع ممرضة مفوّضة.' },
    optionRationales: [
      { en: 'Accountability never transfers away with a delegated task.', ar: 'مساءلة لا تنتقل أبداً بعيداً مع مهمة مفوّضة.' },
      { en: 'Correct — delegation transfers tasks while accountability remains behind.', ar: 'صحيح — تفويض ينقل مهام بينما مساءلة تبقى خلفه.' },
      { en: 'Physician orders are not required for nursing delegation.', ar: 'أوامر طبيب غير مطلوبة لتفويض تمريضي.' },
      { en: 'Delegation also occurs between registered professionals appropriately sometimes.', ar: 'تفويض يحدث أيضاً بين مهنيين مسجلين مناسباً أحياناً.' },
    ],
  },
  'q-L16-040-02': {
    vignette: { en: 'Confusion and new chest pain erupt simultaneously this shift.', ar: 'تشوش وألم صدر جديد ينفجران متزامنين هذه الوردية.' },
    optionRationales: [
      { en: 'Incident forms wait while life threats need assessment.', ar: 'نماذج حوادث تنتظر بينما تهديدات حياة تحتاج تقييماً.' },
      { en: 'Correct — assess chest pain; summon help for confusion.', ar: 'صحيح — قيّم ألم صدر؛ واستدعِ مساعدة لتشوش.' },
      { en: 'Assistants cannot assess potentially life-threatening chest pain causes.', ar: 'مساعدون لا يقيمون أسباب ألم صدر مهددة حياة محتملاً.' },
      { en: 'Documentation follows immediate assessment and safety actions taken.', ar: 'توثيق يتبع تقييماً فورياً وإجراءات سلامة متخذة.' },
    ],
  },
  'q-L16-040-03': {
    vignette: { en: 'Mattresses sit ready before any patient needs one today.', ar: 'مراتب تجلس جاهزة قبل حاجة أي مريض اليوم.' },
    optionRationales: [
      { en: 'Assessment completion is process delivered to patients directly.', ar: 'إكمال تقييم عملية مقدمة لمرضى مباشرة.' },
      { en: 'Correct — mattress availability is a structural quality input.', ar: 'صحيح — توفر مراتب مدخل جودة هيكلي.' },
      { en: 'Injurious fall rate is an outcome patients suffered.', ar: 'معدل سقوط مؤذٍ نتيجة عاناها مرضى.' },
      { en: 'Satisfaction reflects experience, not structural resource availability.', ar: 'رضا يعكس تجربة، لا توفر موارد هيكلية.' },
    ],
  },
  'q-L16-040-04': {
    vignette: { en: 'A near miss report arrives on the manager desk.', ar: 'تقرير حادث قريب يصل مكتب مديرة.' },
    optionRationales: [
      { en: 'Correct — thank reporter, analyse cause, share resulting change.', ar: 'صحيح — اشكر مبلغاً وحلل سبباً وشارك تغييراً ناتجاً.' },
      { en: 'Silent filing teaches reporting changes absolutely nothing here.', ar: 'حفظ صامت يعلّم أن إبلاغاً لا يغير شيئاً إطلاقاً هنا.' },
      { en: 'Interrogating reporter feels like blame and suppresses disclosure.', ar: 'استجواب مبلغ يبدو لوماً ويقمع إفصاحاً.' },
      { en: 'Waiting for harm wastes the free near-miss lesson.', ar: 'انتظار ضرر يهدر درس حادث قريب مجانياً.' },
    ],
  },
  'q-L16-040-05': {
    vignette: { en: 'Equipment design prevents a dangerous connection being made.', ar: 'تصميم معدات يمنع توصيلاً خطيراً من الحدوث.' },
    optionRationales: [
      { en: 'Reminder emails rely on memory and fade quickly.', ar: 'رسائل تذكير تعتمد ذاكرة وتبهت سريعاً.' },
      { en: 'Correct — forcing functions built into workflow protect strongest.', ar: 'صحيح — وظائف قسرية مبنية سير عمل تحمي أقوى.' },
      { en: 'Double checks rely on fallible human vigilance still.', ar: 'فحوص مزدوجة تعتمد يقظة بشرية قابلة خطأ ما زالت.' },
      { en: 'Education alone cannot prevent errors under workload pressure.', ar: 'تعليم وحده لا يمنع أخطاء تحت ضغط عبء.' },
    ],
  },
  'q-L16-040-06': {
    vignette: { en: 'Rounds decide something a staff nurse believes unsafe.', ar: 'جولة تقرر شيئاً تعتقده ممرضة طاقم غير آمن.' },
    optionRationales: [
      { en: 'Silent compliance abandons advocacy and patient safety duties.', ar: 'امتثال صامت يهجر مناصرة وواجبات سلامة مريض.' },
      { en: 'Correct — raise concern now; escalate if unresolved.', ar: 'صحيح — أثر قلقاً الآن؛ وصعّد إن لم يُحل.' },
      { en: 'Patients should not mediate professional safety disagreements first.', ar: 'مرضى لا يتوسطون خلافات سلامة مهنية أولاً.' },
      { en: 'Next shift delay leaves unsafe decision acting meanwhile.', ar: 'تأخير وردية تالية يترك قراراً غير آمن عاملاً مؤقتاً.' },
    ],
  },
  'q-L16-040-07': {
    vignette: { en: 'Near misses are reported and changes visibly follow here.', ar: 'حوادث قريبة تُبلغ وتغييرات تتبع ظاهرياً هنا.' },
    optionRationales: [
      { en: 'Few reports often signal fear rather than safety.', ar: 'تقارير قليلة تشير خوفاً غالباً بدلاً من سلامة.' },
      { en: 'Correct — reporting plus described changes shows healthy culture.', ar: 'صحيح — إبلاغ مع تغييرات موصوفة يظهر ثقافة سليمة.' },
      { en: 'Retention alone cannot prove staff feel safe reporting.', ar: 'احتفاظ وحده لا يثبت شعور طاقم أمان إبلاغ.' },
      { en: 'No complaints may mean patients fear speaking up.', ar: 'لا شكاوى قد تعني خوف مرضى كلاماً.' },
    ],
  },
  'q-L16-040-08': {
    vignette: { en: 'Acute confusion appears despite a low falls risk score.', ar: 'تشوش حاد يظهر رغم درجة خطر سقوط منخفضة.' },
    optionRationales: [
      { en: 'Scores never override fresh clinical deterioration signs observed.', ar: 'درجات لا تتجاوز علامات تدهور سريري جديدة ملاحظة أبداً.' },
      { en: 'Correct — reassess, investigate cause and prevent falls regardless score.', ar: 'صحيح — أعد تقييماً وحقق سبباً وامنع سقوطاً بغض درجة.' },
      { en: 'Restraint increases injury and distress without treating cause.', ar: 'تقييد يزيد إصابة وضيقاً دون علاج سبب.' },
      { en: 'Documenting score alone leaves confused patient unprotected tonight.', ar: 'توثيق درجة وحده يترك مريضاً مشوشاً دون حماية ليلاً.' },
    ],
  },
  'q-L16-040-09': {
    vignette: { en: 'An assistant performs a task a nurse delegated appropriately.', ar: 'مساعدة تؤدي مهمة فوّضتها ممرضة مناسباً.' },
    optionRationales: [
      { en: 'Performing tasks does not absorb delegating nurse accountability.', ar: 'أداء مهام لا يمتص مساءلة ممرضة مفوّضة.' },
      { en: 'Correct — delegating nurse remains accountable and must supervise.', ar: 'صحيح — ممرضة مفوّضة تبقى مساءلة ويجب إشرافها.' },
      { en: 'Accountability continues through completion and outcome evaluation afterwards.', ar: 'مساءلة تستمر عبر إكمال وتقييم نتيجة بعدها.' },
      { en: 'Patients never become accountable for professional delegation decisions.', ar: 'مرضى لا يصبحون مساءلين قرارات تفويض مهنية أبداً.' },
    ],
  },
  'q-L16-040-10': {
    vignette: { en: 'Catheter infections fall after a prevention programme launches here.', ar: 'عدوى قسطرة تنخفض بعد إطلاق برنامج منع هنا.' },
    optionRationales: [
      { en: 'Stopping collection destroys evidence needed proving sustained improvement.', ar: 'إيقاف جمع يدمر أدلة لازمة إثبات تحسن مستدام.' },
      { en: 'Correct — confirm sustained fall excluding case-mix or under-reporting.', ar: 'صحيح — أكد انخفاضاً مستداماً مستبعداً مزيج حالات أو نقص إبلاغ.' },
      { en: 'New equipment purchases do not validate outcome improvement.', ar: 'مشتريات معدات جديدة لا تصدّق تحسن نتيجة.' },
      { en: 'Completed reports document claims, not verify alternative explanations.', ar: 'تقارير مكتملة توثق ادعاءات، لا تتحقق تفسيرات بديلة.' },
    ],
  },
  'q-L16-040-11': {
    vignette: { en: 'An exam scenario tempts deferring every difficult decision upwards.', ar: 'سيناريو امتحان يغري تأجيل كل قرار صعب للأعلى.' },
    optionRationales: [
      { en: 'Referring upward without action abandons immediate patient protection.', ar: 'إحالة للأعلى دون إجراء تهجر حماية مريض فورية.' },
      { en: 'Correct — protect patient while keeping nurse accountability clear.', ar: 'صحيح — احمِ مريضاً مع إبقاء مساءلة ممرضة واضحة.' },
      { en: 'Seniority alone does not determine correct clinical action.', ar: 'أقدمية وحدها لا تحدد إجراء سريرياً صحيحاً.' },
      { en: 'Avoiding conflict sacrifices advocacy patients depend upon daily.', ar: 'تجنب خلاف يضحي مناصرة يعتمد عليها مرضى يومياً.' },
    ],
  },
  'q-L16-040-12': {
    vignette: { en: 'A busy shift demands risk-based leadership from charge nurse.', ar: 'وردية مزدحمة تتطلب قيادة قائمة خطورة من ممرضة مسؤولة.' },
    optionRationales: [
      { en: 'Doing everything personally creates bottleneck and unsafe delays.', ar: 'فعل كل شيء شخصياً يخلق عنق زجاجة وتأخيرات غير آمنة.' },
      { en: 'Correct — prioritise risk, delegate safely, escalate, report learning.', ar: 'صحيح — رتب خطورة وفوّض بأمان وصعّد وأبلغ تعلماً.' },
      { en: 'Avoiding delegation overloads nurse and delays patient care.', ar: 'تجنب تفويض يحمّل ممرضة زائداً ويؤخر رعاية مريض.' },
      { en: 'Delayed documentation loses detail and hides omissions dangerously.', ar: 'توثيق متأخر يفقد تفاصيل ويخفي إغفالات خطيراً.' },
    ],
  },
  // quiz-NV-L17-001 — PICO
  'q-L17-001-01': {
    vignette: { en: 'A nurse frames a specific readmission decision question today.', ar: 'ممرضة تصوغ سؤال قرار إعادة دخول محدداً اليوم.' },
    optionRationales: [
      { en: 'Pathophysiology questions are background knowledge, not foreground decisions.', ar: 'أسئلة فيزيولوجيا مرضية معرفة خلفية، لا قرارات أمامية.' },
      { en: 'Correct — population, intervention, comparison and outcome define foreground.', ar: 'صحيح — سكان وتدخل ومقارنة ونتيجة تعرّف أمامياً.' },
      { en: 'Kidney physiology is general background understanding for practice.', ar: 'فيزيولوجيا كلى فهم خلفي عام للممارسة.' },
      { en: 'Normal ranges are background facts, not decision questions.', ar: 'نطاقات طبيعية حقائق خلفية، لا أسئلة قرار.' },
    ],
  },
  'q-L17-001-02': {
    vignette: { en: 'Usual care sits opposite the new education programme here.', ar: 'رعاية معتادة تجلس مقابل برنامج تعليم جديد هنا.' },
    optionRationales: [
      { en: 'Conclusions follow evidence appraisal, not PICO question structure.', ar: 'استنتاجات تتبع تقييم أدلة، لا بنية سؤال PICO.' },
      { en: 'Correct — C means comparison against intervention being tested.', ar: 'صحيح — C تعني مقارنة مقابل تدخل مختبر.' },
      { en: 'Cohort is a study design, not PICO element.', ar: 'أتراب تصميم دراسة، لا عنصر PICO.' },
      { en: 'Outcome is O, the final PICO element.', ar: 'نتيجة O، عنصر PICO الأخير.' },
    ],
  },
  'q-L17-001-03': {
    vignette: { en: 'A vague education question frustrates a literature search completely.', ar: 'سؤال تعليم غامض يحبط بحث أدبيات تماماً.' },
    optionRationales: [
      { en: 'Intervention vagueness is only part of overall weakness.', ar: 'غموض تدخل جزء فقط من ضعف شامل.' },
      { en: 'Correct — population, comparison and outcome are all vague.', ar: 'صحيح — سكان ومقارنة ونتيجة كلها غامضة.' },
      { en: 'Outcome absence alone understates how undefined question remains.', ar: 'غياب نتيجة وحده يقلل مدى بقاء سؤال غير معرف.' },
      { en: 'Unsearchable vagueness makes question unusable as written currently.', ar: 'غموض غير قابل بحث يجعل سؤالاً غير صالح كما كُتب حالياً.' },
    ],
  },
  'q-L17-001-04': {
    vignette: { en: 'A therapy decision needs strongest comparative evidence available today.', ar: 'قرار علاج يحتاج أقوى أدلة مقارنة متاحة اليوم.' },
    optionRationales: [
      { en: 'Single cases cannot estimate comparative therapy effects reliably.', ar: 'حالات فردية لا تقدر آثار علاج مقارنة بموثوقية.' },
      { en: 'Correct — trials and systematic reviews answer therapy questions.', ar: 'صحيح — تجارب ومراجعات منهجية تجيب أسئلة علاج.' },
      { en: 'Editorials offer opinion without comparative outcome data collected.', ar: 'افتتاحيات تقدم رأياً دون بيانات نتيجة مقارنة مجموعة.' },
      { en: 'Laboratory findings may not translate into patient benefit.', ar: 'نتائج مختبر قد لا تترجم فائدة مريض.' },
    ],
  },
  'q-L17-001-05': {
    vignette: { en: 'A marker improves while patients feel no better.', ar: 'علامة تتحسن بينما مرضى لا يشعرون أفضل.' },
    optionRationales: [
      { en: 'Laboratory values can be reliable yet clinically unimportant.', ar: 'قيم مختبر قد تكون موثوقة لكن غير مهمة سريرياً.' },
      { en: 'Correct — surrogate changes may not produce experienced benefit.', ar: 'صحيح — تغييرات بديلة قد لا تنتج فائدة مختبرة.' },
      { en: 'Patient importance is criterion, not who chooses outcome.', ar: 'أهمية مريض معيار، لا من يختار نتيجة.' },
      { en: 'Search ease never justifies choosing unimportant outcomes clinically.', ar: 'سهولة بحث لا تبرر اختيار نتائج غير مهمة سريرياً أبداً.' },
    ],
  },
  'q-L17-001-06': {
    vignette: { en: 'Falls worry a ward, but question remains broad.', ar: 'سقوط يقلق جناحاً، لكن سؤالاً يبقى واسعاً.' },
    optionRationales: [
      { en: 'Exact broad wording retrieves unmanageable irrelevant literature results.', ar: 'صياغة واسعة دقيقة تسترجع نتائج أدبيات غير ذات صلة لا تُدار.' },
      { en: 'Correct — convert concern into specific PICO question first.', ar: 'صحيح — حوّل قلقاً لسؤال PICO محدد أولاً.' },
      { en: 'Colleague habits are anecdote, not searched evidence base.', ar: 'عادات زميلة حكاية، لا قاعدة أدلة مبخوثة.' },
      { en: 'Textbook chapters answer background, not specific ward decision.', ar: 'فصول كتب تجيب خلفية، لا قرار جناح محدداً.' },
    ],
  },
  'q-L17-001-07': {
    vignette: { en: 'Another nurse repeats the search and finds same evidence.', ar: 'ممرضة أخرى تكرر بحثاً وتجد أدلة نفسها.' },
    optionRationales: [
      { en: 'Correct — precise population definitions make searches reproducible reliably.', ar: 'صحيح — تعريفات سكان دقيقة تجعل بحوثاً قابلة تكرار بموثوقية.' },
      { en: 'Vagueness makes repetition find different evidence each time.', ar: 'غموض يجعل تكراراً يجد أدلة مختلفة كل مرة.' },
      { en: 'Casual single-database searching misses relevant studies unpredictably often.', ar: 'بحث عابر قاعدة واحدة يفوت دراسات ذات صلة دون توقع غالباً.' },
      { en: 'Colleague memory is neither reproducible nor comprehensive evidence.', ar: 'ذاكرة زميلة ليست قابلة تكرار ولا أدلة شاملة.' },
    ],
  },
  'q-L17-001-08': {
    vignette: { en: 'A well-built search returns absolutely no studies today.', ar: 'بحث مبني جيداً يرجع لا دراسات إطلاقاً اليوم.' },
    optionRationales: [
      { en: 'Empty results themselves inform widening or local audit.', ar: 'نتائج فارغة نفسها تعلم توسيعاً أو تدقيقاً محلياً.' },
      { en: 'Correct — absent evidence or excessive narrowness is informative.', ar: 'صحيح — أدلة غائبة أو ضيق مفرط معلومة مفيدة.' },
      { en: 'Databases functioning elsewhere makes brokenness unlikely explanation here.', ar: 'قواعد عاملة في مكان آخر تجعل عطلاً تفسيراً غير محتمل هنا.' },
      { en: 'Evidence gaps justify other designs, not abandoning evidence.', ar: 'فجوات أدلة تبرر تصاميم أخرى، لا هجر أدلة.' },
    ],
  },
  'q-L17-001-09': {
    vignette: { en: 'Groups are followed forward watching outcomes develop over time.', ar: 'مجموعات تُتابع للأمام مشاهدة نتائج تتطور عبر وقت.' },
    optionRationales: [
      { en: 'Therapy questions need randomised comparison for strongest answers.', ar: 'أسئلة علاج تحتاج مقارنة عشوائية لأقوى إجابات.' },
      { en: 'Correct — cohorts suit prognosis and harm over time.', ar: 'صحيح — أتراب تناسب إنذاراً وضرراً عبر وقت.' },
      { en: 'Diagnostic accuracy needs test against reference standard comparison.', ar: 'دقة تشخيص تحتاج اختباراً مقابل مقارنة معيار مرجعي.' },
      { en: 'Cost questions need economic evaluation designs and data.', ar: 'أسئلة تكلفة تحتاج تصاميم تقييم اقتصادي وبيانات.' },
    ],
  },
  'q-L17-001-10': {
    vignette: { en: 'An app question names patients, intervention and outcome only.', ar: 'سؤال تطبيق يسمي مرضى وتدخلاً ونتيجة فقط.' },
    optionRationales: [
      { en: 'Adults with diabetes clearly state the population element.', ar: 'بالغون بسكر يعلنون عنصر سكان بوضوح.' },
      { en: 'Smartphone reminder app clearly states intervention being tested.', ar: 'تطبيق تذكير هاتف يعلن تدخلاً مختبراً بوضوح.' },
      { en: 'Correct — no comparison such as usual care appears.', ar: 'صحيح — لا مقارنة كرعاية معتادة تظهر.' },
      { en: 'HbA1c reduction clearly states outcome being measured here.', ar: 'خفض HbA1c يعلن نتيجة مقاسة هنا بوضوح.' },
    ],
  },
  'q-L17-001-11': {
    vignette: { en: 'Bedside uncertainty becomes a shareable specific question quickly.', ar: 'عدم يقين سرير يصبح سؤالاً محدداً قابلاً مشاركة سريعاً.' },
    optionRationales: [
      { en: 'PICO structures judgement; it never replaces clinical judgement.', ar: 'PICO ينظم حكماً؛ ولا يستبدل حكماً سريرياً أبداً.' },
      { en: 'Correct — specific questions can be answered and shared.', ar: 'صحيح — أسئلة محددة يمكن إجابتها ومشاركتها.' },
      { en: 'Well-built questions may still return negative evidence findings.', ar: 'أسئلة مبنية جيداً قد ترجع نتائج أدلة سلبية ما زالت.' },
      { en: 'Guidelines remain valuable synthesised evidence for point care.', ar: 'إرشادات تبقى أدلة مركبة قيمة لرعاية نقطة.' },
    ],
  },
  'q-L17-001-12': {
    vignette: { en: 'General understanding and specific decisions need different evidence types.', ar: 'فهم عام وقرارات محددة تحتاج أنواع أدلة مختلفة.' },
    optionRationales: [
      { en: 'Background questions rarely need randomised trial evidence directly.', ar: 'أسئلة خلفية نادراً تحتاج أدلة تجربة عشوائية مباشرة.' },
      { en: 'Correct — textbooks answer background; foreground drives specific decisions.', ar: 'صحيح — كتب تجيب خلفية؛ وأمامي يقود قرارات محددة.' },
      { en: 'Foreground concerns decisions, not always disease mechanisms underlying.', ar: 'أمامي يخص قرارات، لا آليات مرض كامنة دائماً.' },
      { en: 'Different purposes and evidence sources separate question types.', ar: 'أغراض ومصادر أدلة مختلفة تفصل أنواع أسئلة.' },
    ],
  },
};
