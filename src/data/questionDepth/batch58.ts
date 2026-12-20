/**
 * Phase 58 question depth, batch 58 — quiz-NV-L18-002 (The Clinical Nurse
 * Specialist Role), quiz-NV-L18-003 (Nurse Prescribing), quiz-NV-L18-004
 * (Global Health and the Role of the WHO), quiz-NV-L18-005 (Nursing in
 * Low-Resource Settings), quiz-NV-L18-006 (Cultural Competence and
 * Transcultural Nursing) and quiz-NV-L18-007 (Health Equity and Social
 * Justice in Nursing).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH58_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L18-002 — The Clinical Nurse Specialist Role
  'q-L18-002-01': {
    vignette: { en: 'A specialist describes her role to a new manager today.', ar: 'أخصائية تصف دورها لمديرة جديدة اليوم.' },
    optionRationales: [
      { en: 'Teaching research administration are functions, not the three spheres.', ar: 'تعليم وبحث وإدارة وظائف، لا المجالات الثلاثة.' },
      { en: 'Ward theatre clinic are locations, not spheres of influence.', ar: 'جناح وعمليات وعيادة مواقع، لا مجالات تأثير.' },
      { en: 'Assessment planning evaluation is nursing process, not specialist spheres.', ar: 'تقييم وتخطيط وتقويم عملية تمريض، لا مجالات أخصائي.' },
      { en: 'Correct — patient, staff and system spheres define specialist practice.', ar: 'صحيح — مجالات مريض وطاقم ونظام تعرّف ممارسة أخصائي.' },
    ],
  },
  'q-L18-002-02': {
    vignette: { en: 'Ward nurses rarely see the specialist at any bedside.', ar: 'ممرضات جناح نادراً ما يرين الأخصائية عند أي سرير.' },
    optionRationales: [
      { en: 'Absence from bedside rarely makes specialists popular with staff.', ar: 'غياب عن سرير نادراً ما يجعل أخصائيين محبوبين بطاقم.' },
      { en: 'Pay levels do not change with committee attendance patterns.', ar: 'مستويات أجر لا تتغير بأنماط حضور لجان.' },
      { en: 'Correct — losing clinical credibility weakens staff and system influence.', ar: 'صحيح — فقدان مصداقية سريرية يضعف تأثير طاقم ونظام.' },
      { en: 'Autonomy grows from credibility, not committee absence elsewhere.', ar: 'استقلالية تنمو من مصداقية، لا غياب لجان بمكان آخر.' },
    ],
  },
  'q-L18-002-03': {
    vignette: { en: 'A specialist plans her week across all three spheres.', ar: 'أخصائية تخطط أسبوعها عبر المجالات الثلاثة كلها.' },
    optionRationales: [
      { en: 'Bedside wound assessment belongs to patient sphere practice.', ar: 'تقييم جرح سرير ينتمي ممارسة مجال مريض.' },
      { en: 'Comforting families is direct patient sphere care work.', ar: 'مواساة عائلات عمل رعاية مجال مريض مباشر.' },
      { en: 'Teaching one nurse sits squarely in staff sphere.', ar: 'تعليم ممرضة واحدة يجلس تماماً بمجال طاقم.' },
      { en: 'Correct — hospital-wide bundle implementation changes system level practice.', ar: 'صحيح — تنفيذ حزمة بمستشفى كامل يغير ممارسة مستوى نظام.' },
    ],
  },
  'q-L18-002-04': {
    vignette: { en: 'A specialist follows heart failure patients across repeated admissions.', ar: 'أخصائية تتابع مرضى قصور قلب عبر دخولات متكررة.' },
    optionRationales: [
      { en: 'Population ownership does not shorten working hours automatically.', ar: 'ملكية سكان لا تقصر ساعات عمل تلقائياً.' },
      { en: 'Correct — readmission and infection patterns become visible across population.', ar: 'صحيح — أنماط إعادة دخول وعدوى تصبح ظاهرة عبر سكان.' },
      { en: 'Documentation needs persist whatever ownership model is used.', ar: 'احتياجات توثيق تبقى أياً كان نموذج ملكية مستخدماً.' },
      { en: 'Population work increases, not reduces, colleague consultation needs.', ar: 'عمل سكان يزيد احتياجات استشارة زملاء، لا يقللها.' },
    ],
  },
  'q-L18-002-05': {
    vignette: { en: 'A falls project claims success after three months work.', ar: 'مشروع سقوط يدعي نجاحاً بعد ثلاثة أشهر عمل.' },
    optionRationales: [
      { en: 'Large committees produce meetings, not evidence of improvement.', ar: 'لجان كبيرة تنتج اجتماعات، لا دليل تحسين.' },
      { en: 'Correct — baseline plus repeated measurement shows whether change worked.', ar: 'صحيح — خط أساس مع قياس متكرر يظهر إن نجح تغيير.' },
      { en: 'Policy documents alone never prove practice actually changed.', ar: 'وثائق سياسة وحدها لا تثبت تغير ممارسة فعلاً أبداً.' },
      { en: 'Training days show attendance, not improved patient outcomes.', ar: 'أيام تدريب تظهر حضوراً، لا نتائج مرضى محسنة.' },
    ],
  },
  'q-L18-002-06': {
    vignette: { en: 'A ward nurse consults the specialist about a complex wound.', ar: 'ممرضة جناح تستشير أخصائية بشأن جرح معقد.' },
    optionRationales: [
      { en: 'Instant answers skip context and undermine nurse learning.', ar: 'إجابات فورية تتخطى سياقاً وتقوض تعلم ممرضة.' },
      { en: 'Correct — questions first understand problem and what was tried.', ar: 'صحيح — أسئلة أولاً تفهم مشكلة وما جُرّب.' },
      { en: 'Taking over deskills ward nurses and breaks continuity.', ar: 'استيلاء يضعف مهارات ممرضات جناح ويكسر استمرارية.' },
      { en: 'Criticism silences future consultations and damages professional trust.', ar: 'نقد يسكت استشارات مستقبلية ويدمر ثقة مهنية.' },
    ],
  },
  'q-L18-002-07': {
    vignette: { en: 'The specialist takes leave; the ward manages deterioration well.', ar: 'الأخصائية تأخذ إجازة؛ جناح يدير تدهوراً جيداً.' },
    optionRationales: [
      { en: 'Session counts measure delivery, not capability built afterwards.', ar: 'أعداد جلسات تقيس تقديماً، لا قدرة مبنية بعدها.' },
      { en: 'More consultations may signal dependency, not successful mentoring.', ar: 'استشارات أكثر قد تشير اعتماداً، لا إرشاداً ناجحاً.' },
      { en: 'Correct — team acting safely confidently without specialist proves mentoring worked.', ar: 'صحيح — فريق يتصرف بأمان وثقة دون أخصائية يثبت نجاح إرشاد.' },
      { en: 'Constant agreement signals compliance, not independent clinical judgement.', ar: 'اتفاق مستمر يشير امتثالاً، لا حكماً سريرياً مستقلاً.' },
    ],
  },
  'q-L18-002-08': {
    vignette: { en: 'Finance questions funding for the specialist post this year.', ar: 'مالية تشكك تمويل منصب أخصائية هذا العام.' },
    optionRationales: [
      { en: 'Correct — measured outcomes attributable to role persuade budget holders.', ar: 'صحيح — نتائج مقاسة منسوبة لدور تقنع أصحاب ميزانية.' },
      { en: 'International recognition alone rarely moves local budget decisions.', ar: 'اعتراف دولي وحده نادراً ما يحرك قرارات ميزانية محلية.' },
      { en: 'Workload complaints without outcomes sound like special pleading.', ar: 'شكاوى عبء دون نتائج تبدو التماساً خاصاً.' },
      { en: 'Informal lobbying lacks evidence finance committees require formally.', ar: 'ضغط غير رسمي يفتقر دليلاً تتطلبه لجان مالية رسمياً.' },
    ],
  },
  'q-L18-002-09': {
    vignette: { en: 'Late escalations cluster on one ward this month repeatedly.', ar: 'تصعيدات متأخرة تتجمع بجناح واحد هذا الشهر مراراً.' },
    optionRationales: [
      { en: 'Prescribing antibiotics is patient sphere treatment activity here.', ar: 'وصف مضادات حيوية نشاط علاج مجال مريض هنا.' },
      { en: 'Strategic plans belong system sphere organisational work instead.', ar: 'خطط استراتيجية تنتمي عملاً تنظيمياً مجال نظام بدلاً.' },
      { en: 'Correct — bedside teaching on deterioration develops staff sphere capability.', ar: 'صحيح — تعليم سرير عن تدهور يطور قدرة مجال طاقم.' },
      { en: 'Pharmacy stock audits are system logistics, not staff development.', ar: 'تدقيقات مخزون صيدلية لوجستيات نظام، لا تطوير طاقم.' },
    ],
  },
  'q-L18-002-10': {
    vignette: { en: 'A specialist has influence but no line management authority.', ar: 'أخصائية لديها تأثير دون سلطة إدارة مباشرة.' },
    optionRationales: [
      { en: 'Disciplinary threats require authority specialists usually do not hold.', ar: 'تهديدات تأديبية تتطلب سلطة لا يملكها أخصائيون عادة.' },
      { en: 'Correct — credibility, data and relationships carry specialist influence forward.', ar: 'صحيح — مصداقية وبيانات وعلاقات تحمل تأثير أخصائية أماماً.' },
      { en: 'Ignoring resistance lets it harden into active opposition.', ar: 'تجاهل مقاومة يدعها تتصلب معارضة نشطة.' },
      { en: 'Escalating everything burns relationships influence depends upon daily.', ar: 'تصعيد كل شيء يحرق علاقات يعتمد عليها تأثير يومياً.' },
    ],
  },
  'q-L18-002-11': {
    vignette: { en: 'Infection data arrives showing six months of rising rates.', ar: 'بيانات عدوى تصل تظهر ستة أشهر معدلات صاعدة.' },
    optionRationales: [
      { en: 'Correct — rising infections with unit variation justify specialist led project.', ar: 'صحيح — عدوى صاعدة بتباين وحدات تبرر مشروعاً بقيادة أخصائية.' },
      { en: 'Single dressing preference is opinion, not improvement signal.', ar: 'تفضيل ضماد واحد رأي، لا إشارة تحسين.' },
      { en: 'Food compliments indicate catering satisfaction, not clinical need.', ar: 'مجاملات طعام تشير رضا تقديم طعام، لا حاجة سريرية.' },
      { en: 'One resignation is workforce issue, not specialist project trigger.', ar: 'استقالة واحدة قضية قوى عاملة، لا محفز مشروع أخصائية.' },
    ],
  },
  'q-L18-002-12': {
    vignette: { en: 'Ward nurses run their own audit after specialist coaching.', ar: 'ممرضات جناح يديرن تدقيقهن بعد تدريب أخصائية.' },
    optionRationales: [
      { en: 'Correct — capability stays in team; improvement continues without specialist.', ar: 'صحيح — قدرة تبقى بفريق؛ تحسين يستمر دون أخصائية.' },
      { en: 'Specialist accountability for support quality remains fully intact.', ar: 'مساءلة أخصائية عن جودة دعم تبقى سليمة كاملاً.' },
      { en: 'Time saving is side effect, not main purpose.', ar: 'توفير وقت أثر جانبي، لا غرض رئيسي.' },
      { en: 'Audit needs expertise; teaching transfers it to team.', ar: 'تدقيق يحتاج خبرة؛ تعليم ينقلها لفريق.' },
    ],
  },
  // quiz-NV-L18-003 — Nurse Prescribing
  'q-L18-003-01': {
    vignette: { en: 'Two nurses supply medicines under very different legal arrangements.', ar: 'ممرضتان تقدمان أدوية بترتيبات قانونية مختلفة جداً.' },
    optionRationales: [
      { en: 'Speed is workflow, not legal accountability distinction here.', ar: 'سرعة سير عمل، لا تمييز مساءلة قانونية هنا.' },
      { en: 'Documentation duties apply to every prescribing decision made.', ar: 'واجبات توثيق تنطبق على كل قرار وصف منجز.' },
      { en: 'Correct — independent prescriber accountable whole decision, whether and what treat.', ar: 'صحيح — واصف مستقل مسؤول قرار كامل، إن وماذا يعالج.' },
      { en: 'Controlled drug rights depend law and formulary limits.', ar: 'حقوق دواء مراقب تعتمد قانوناً وحدود قائمة.' },
    ],
  },
  'q-L18-003-02': {
    vignette: { en: 'A prescriber reviews safety checks before writing a prescription.', ar: 'واصفة تراجع فحوص سلامة قبل كتابة وصفة.' },
    optionRationales: [
      { en: 'Allergies and current medicines prevent harmful interactions daily.', ar: 'حساسيات وأدوية حالية تمنع تفاعلات ضارة يومياً.' },
      { en: 'Renal hepatic function changes drug handling and safety.', ar: 'وظيفة كلى وكبد تغير تعامل دواء وسلامة.' },
      { en: 'Pregnancy breastfeeding status affects fetal infant drug exposure.', ar: 'حالة حمل ورضاعة تؤثر تعرض جنين ورضيع دواء.' },
      { en: 'Correct — star signs have no place in prescribing safety checks.', ar: 'صحيح — أبراج لا مكان لها بفحوص سلامة وصف.' },
    ],
  },
  'q-L18-003-03': {
    vignette: { en: 'A patient with clear discharge demands antibiotics for cold.', ar: 'مريض بإفراز صافٍ يطالب مضادات حيوية لنزلة برد.' },
    optionRationales: [
      { en: 'Broad spectrum for viral cold breeds resistance, helps nobody.', ar: 'طيف واسع لبرد فيروسي يولد مقاومة ولا يساعد أحداً.' },
      { en: 'Abdicating conversation abandons patient education and safety netting.', ar: 'تنازل محادثة يهجر تعليم مريض وشبكة أمان.' },
      { en: 'Correct — explain likely viral illness, symptomatic advice and safety netting.', ar: 'صحيح — اشرح مرضاً فيروسياً مرجحاً ونصيحة عرضية وشبكة أمان.' },
      { en: 'Smaller amounts still expose resistance without treating virus.', ar: 'كميات أصغر ما زالت تعرض مقاومة دون علاج فيروس.' },
    ],
  },
  'q-L18-003-04': {
    vignette: { en: 'A prescription is checked before dispensing to the patient.', ar: 'وصفة تُفحص قبل صرفها لمريض.' },
    optionRationales: [
      { en: 'Open ended duration invites indefinite unreviewed treatment continuing.', ar: 'مدة مفتوحة تدعو علاجاً غير مراجع لأجل غير مسمى مستمراً.' },
      { en: 'Advertised brands do not determine safe appropriate prescribing.', ar: 'علامات معلنة لا تحدد وصفاً آمناً مناسباً.' },
      { en: 'Largest licensed amount maximises adverse effects without benefit.', ar: 'أكبر كمية مرخصة تعظم آثاراً سلبية دون فائدة.' },
      { en: 'Correct — clear amount, route, frequency and duration make prescription safe.', ar: 'صحيح — كمية وطريق وتكرار ومدة واضحة تجعل وصفة آمنة.' },
    ],
  },
  'q-L18-003-05': {
    vignette: { en: 'A new medicine starts; follow-up arrangements are agreed today.', ar: 'دواء جديد يبدأ؛ ترتيبات متابعة متفق عليها اليوم.' },
    optionRationales: [
      { en: 'Feeling well now does not exclude delayed adverse effects.', ar: 'شعور جيد الآن لا يستبعد آثاراً سلبية متأخرة.' },
      { en: 'Automatic repeats bypass review of benefit and harm.', ar: 'تكرارات تلقائية تتجاوز مراجعة فائدة وضرر.' },
      { en: 'Remembering name alone monitors neither safety nor effectiveness.', ar: 'تذكر اسم وحده لا يراقب سلامة أو فعالية.' },
      { en: 'Correct — named adverse effects, required tests and review date planned.', ar: 'صحيح — آثار سلبية مسماة وفحوص لازمة وتاريخ مراجعة مخطط.' },
    ],
  },
  'q-L18-003-06': {
    vignette: { en: 'Suspected sepsis needs cultures and antibiotics without any delay.', ar: 'إنتان مشتبه يحتاج مزارع ومضادات حيوية دون أي تأخير.' },
    optionRationales: [
      { en: 'Correct — culture first, then antibiotics promptly, treatment never delayed.', ar: 'صحيح — مزرعة أولاً، ثم مضادات فوراً، علاج لا يؤخر أبداً.' },
      { en: 'Never culturing loses organism identification and targeted therapy.', ar: 'عدم زرع أبداً يفقد تعرف كائن وعلاجاً مستهدفاً.' },
      { en: 'Waiting results while sepsis progresses can kill patient.', ar: 'انتظار نتائج بينما يتقدم إنتان قد يقتل مريضاً.' },
      { en: 'Conditional cultures miss early organism capture opportunity entirely.', ar: 'مزارع مشروطة تفوت فرصة التقاط كائن مبكرة تماماً.' },
    ],
  },
  'q-L18-003-07': {
    vignette: { en: 'A second line agent is chosen over usual first choice.', ar: 'عامل خط ثانٍ مختار فوق اختيار أول معتاد.' },
    optionRationales: [
      { en: 'Record length is irrelevant beside reasoning being visible.', ar: 'طول سجل لا صلة له بجانب ظهور استدلال.' },
      { en: 'Monitoring obligations remain whatever agent is chosen today.', ar: 'التزامات مراقبة تبقى أياً كان عامل مختاراً اليوم.' },
      { en: 'Correct — documented reasoning withstands later review or questioning scrutiny.', ar: 'صحيح — استدلال موثق يصمد مراجعة أو مساءلة لاحقة.' },
      { en: 'Consent requirements persist regardless of documentation quality provided.', ar: 'متطلبات موافقة تبقى بغض نظر عن جودة توثيق مقدم.' },
    ],
  },
  'q-L18-003-08': {
    vignette: { en: 'An experienced prescriber meets a formulary limit at clinic.', ar: 'واصفة خبيرة تواجه حد قائمة بعيادة.' },
    optionRationales: [
      { en: 'Limits bind every prescriber, not only new graduates.', ar: 'حدود تلزم كل واصف، لا خريجين جدد فقط.' },
      { en: 'Legislative limits are mandatory, never merely advisory guidance.', ar: 'حدود تشريعية إلزامية، لا إرشاد استشاري مجرد أبداً.' },
      { en: 'Emergencies do not suspend prescribing law or policy.', ar: 'طوارئ لا تعلق قانون وصف أو سياسة.' },
      { en: 'Correct — legislation and local policy limits apply regardless experience.', ar: 'صحيح — حدود تشريع وسياسة محلية تنطبق بغض نظر عن خبرة.' },
    ],
  },
  'q-L18-003-09': {
    vignette: { en: 'Culture results allow narrowing antibiotic cover safely today now.', ar: 'نتائج مزرعة تدع تضييق تغطية مضاد حيوي بأمان اليوم الآن.' },
    optionRationales: [
      { en: 'Price varies; stewardship, not cost, drives narrow choice.', ar: 'سعر يتباين؛ إشراف، لا تكلفة، يقود اختياراً ضيقاً.' },
      { en: 'Monitoring remains necessary for every antibiotic course prescribed.', ar: 'مراقبة تبقى ضرورية لكل دورة مضاد حيوي موصوفة.' },
      { en: 'Speed of effect does not follow spectrum width.', ar: 'سرعة أثر لا تتبع عرض طيف.' },
      { en: 'Correct — narrow cover limits flora damage and resistance pressure.', ar: 'صحيح — تغطية ضيقة تحد ضرر فلورا وضغط مقاومة.' },
    ],
  },
  'q-L18-003-10': {
    vignette: { en: 'Black stools appear soon after starting anticoagulant treatment recently.', ar: 'براز أسود يظهر قريباً بعد بدء علاج مضاد تخثر مؤخراً.' },
    optionRationales: [
      { en: 'Waiting a month risks major gastrointestinal bleeding progressing.', ar: 'انتظار شهر يخاطر نزيف معدي معوي كبير متقدم.' },
      { en: 'Correct — possible gastrointestinal bleeding needs urgent assessment right now.', ar: 'صحيح — نزيف معدي معوي محتمل يحتاج تقييماً عاجلاً الآن.' },
      { en: 'Increasing amount would worsen bleeding risk catastrophically here.', ar: 'زيادة كمية ستفاقم خطر نزيف كارثياً هنا.' },
      { en: 'Reassurance without assessment misses a bleeding emergency sign.', ar: 'طمأنينة دون تقييم تفوت علامة طارئ نزيف.' },
    ],
  },
  'q-L18-003-11': {
    vignette: { en: 'A patient leaves with a new prescription and questions.', ar: 'مريض يغادر بوصفة جديدة وأسئلة.' },
    optionRationales: [
      { en: 'Wholesale prices do not help patients take medicines safely.', ar: 'أسعار جملة لا تساعد مرضى أخذ أدوية بأمان.' },
      { en: 'Share prices are irrelevant to safe medicine use.', ar: 'أسعار أسهم لا صلة لها باستخدام دواء آمن.' },
      { en: 'Correct — missed amount actions and urgent symptoms explained clearly.', ar: 'صحيح — أفعال كمية فائتة وأعراض عاجلة مشروحة بوضوح.' },
      { en: 'Salary bands have no place in prescribing education.', ar: 'درجات راتب لا مكان لها بتعليم وصف.' },
    ],
  },
  'q-L18-003-12': {
    vignette: { en: 'A supplementary prescriber reviews a clinical management plan today.', ar: 'واصفة تكميلية تراجع خطة إدارة سريرية اليوم.' },
    optionRationales: [
      { en: 'Outside plan prescribing breaks supplementary legal agreement completely.', ar: 'وصف خارج خطة يكسر اتفاقاً قانونياً تكميلياً تماماً.' },
      { en: 'Undocumented changes hide accountability and endanger patient safety.', ar: 'تغييرات غير موثقة تخفي مساءلة وتعرض سلامة مريض.' },
      { en: 'Correct — work within agreed plan and patient specific agreement always.', ar: 'صحيح — اعمل ضمن خطة متفق عليها واتفاق خاص بمريض دائماً.' },
      { en: 'Students cannot receive delegated prescribing authority from anyone.', ar: 'طلاب لا يستطيعون تلقي سلطة وصف مفوضة من أحد.' },
    ],
  },
  // quiz-NV-L18-004 — Global Health and the Role of the WHO
  'q-L18-004-01': {
    vignette: { en: 'A ministry drafts national policy using international guidance documents.', ar: 'وزارة تصوغ سياسة وطنية باستخدام وثائق إرشاد دولية.' },
    optionRationales: [
      { en: 'Correct — technical guidance, standards and convening power shape national policy.', ar: 'صحيح — إرشاد تقني ومعايير وقوة جمع تشكل سياسة وطنية.' },
      { en: 'WHO cannot enforce laws inside sovereign member countries.', ar: 'منظمة صحة عالمية لا تستطيع فرض قوانين داخل دول أعضاء ذات سيادة.' },
      { en: 'National health workers are employed by their own systems.', ar: 'عاملون صحيون وطنيون توظفهم أنظمتهم نفسها.' },
      { en: 'Hospital budgets remain national and local funding responsibilities.', ar: 'ميزانيات مستشفى تبقى مسؤوليات تمويل وطنية ومحلية.' },
    ],
  },
  'q-L18-004-02': {
    vignette: { en: 'A family sells assets to pay for emergency surgery.', ar: 'عائلة تبيع أصولاً لدفع جراحة طارئة.' },
    optionRationales: [
      { en: 'Citizens only excludes residents and migrants needing care.', ar: 'مواطنون فقط يستبعد مقيمين ومهاجرين يحتاجون رعاية.' },
      { en: 'Ownership model is separate from coverage for everyone.', ar: 'نموذج ملكية منفصل عن تغطية للجميع.' },
      { en: 'Correct — needed care for everyone without financial hardship suffered.', ar: 'صحيح — رعاية لازمة للجميع دون معاناة مالية.' },
      { en: 'Formal employee insurance leaves informal workers completely uncovered.', ar: 'تأمين موظفين رسميين يترك عمالاً غير رسميين دون تغطية تماماً.' },
    ],
  },
  'q-L18-004-03': {
    vignette: { en: 'A student maps nursing work to sustainable development goals.', ar: 'طالبة ترسم عمل تمريض لأهداف تنمية مستدامة.' },
    optionRationales: [
      { en: 'Goal one targets poverty, closely related but distinct.', ar: 'هدف واحد يستهدف فقراً، مرتبط وثيقاً لكن مميز.' },
      { en: 'Correct — goal three covers good health and wellbeing globally.', ar: 'صحيح — هدف ثلاثة يغطي صحة جيدة ورفاهاً عالمياً.' },
      { en: 'Goal seven concerns affordable clean energy access worldwide.', ar: 'هدف سبعة يخص وصول طاقة نظيفة ميسورة عالمياً.' },
      { en: 'Goal twelve addresses responsible consumption and production patterns.', ar: 'هدف اثنا عشر يعالج أنماط استهلاك وإنتاج مسؤولين.' },
    ],
  },
  'q-L18-004-04': {
    vignette: { en: 'An unusual cluster of severe illness appears near border.', ar: 'تجمع غير معتاد مرض شديد يظهر قرب حدود.' },
    optionRationales: [
      { en: 'Blanket border closure is not regulations required response.', ar: 'إغلاق حدود شامل ليس استجابة لوائح مطلوبة.' },
      { en: 'Correct — detect, assess, report and respond to potential international concern events.', ar: 'صحيح — اكشف وقيّم وأبلغ واستجب أحداث قلق دولي محتمل.' },
      { en: 'Patient names are protected; anonymised event data shared.', ar: 'أسماء مرضى محمية؛ بيانات حدث مجهولة مشاركة.' },
      { en: 'Travel bans are not automatic international regulations requirement.', ar: 'حظر سفر ليس متطلب لوائح دولية تلقائياً.' },
    ],
  },
  'q-L18-004-05': {
    vignette: { en: 'A febrile traveller arrives at a busy triage desk.', ar: 'مسافر محموم يصل مكتب فرز مشغولاً.' },
    optionRationales: [
      { en: 'Finance ministries fund systems; they never detect cases.', ar: 'وزارات مالية تمول أنظمة؛ لا تكشف حالات أبداً.' },
      { en: 'Suppliers deliver stock, not frontline outbreak detection work.', ar: 'موردون يسلمون مخزوناً، لا عمل كشف تفشٍ خط أمامي.' },
      { en: 'Lawyers advise institutions after events, not detect outbreaks.', ar: 'محامون ينصحون مؤسسات بعد أحداث، لا يكشفون تفشيات.' },
      { en: 'Correct — triage nurse asks travel symptoms, isolates suspected cases first.', ar: 'صحيح — ممرضة فرز تسأل سفراً وأعراضاً وتعزل حالات مشتبهة أولاً.' },
    ],
  },
  'q-L18-004-06': {
    vignette: { en: 'Staff hesitate reporting a cluster to district authorities today.', ar: 'طاقم يتردد إبلاغ تجمع لسلطات منطقة اليوم.' },
    optionRationales: [
      { en: 'Telephones usually exist; fear, not hardware, delays reporting.', ar: 'هواتف توجد عادة؛ خوف، لا أجهزة، يؤخر إبلاغاً.' },
      { en: 'Correct — fear of blame and punishment suppresses early outbreak reporting.', ar: 'صحيح — خوف لوم وعقاب يقمع إبلاغ تفشٍ مبكراً.' },
      { en: 'More staff should speed detection, not delay reporting.', ar: 'طاقم أكثر يجب تسريع كشف، لا تأخير إبلاغ.' },
      { en: 'Laboratory capacity supports confirmation, never causes reporting silence.', ar: 'قدرة مختبر تدعم تأكيداً، لا تسبب صمت إبلاغ أبداً.' },
    ],
  },
  'q-L18-004-07': {
    vignette: { en: 'A clinic has no running water this dry season.', ar: 'عيادة بلا ماء جارٍ هذا الموسم الجاف.' },
    optionRationales: [
      { en: 'Correct — keep transmission prevention intent, use available alcohol rub methods.', ar: 'صحيح — احفظ قصد منع انتقال واستخدم طرق فرك كحول متاحة.' },
      { en: 'Abandoning hygiene guarantees cross infection between vulnerable patients.', ar: 'هجر نظافة يضمن عدوى متقاطعة بين مرضى ضعفاء.' },
      { en: 'Exact copying impossible guidance produces failure, not safety.', ar: 'نسخ دقيق إرشاد مستحيل ينتج فشلاً، لا سلامة.' },
      { en: 'Waiting infrastructure leaves patients unprotected for years meanwhile.', ar: 'انتظار بنية تحتية يترك مرضى دون حماية سنوات مؤقتاً.' },
    ],
  },
  'q-L18-004-08': {
    vignette: { en: 'Community clinics are staffed almost entirely by nurses daily.', ar: 'عيادات مجتمع يعمل بها ممرضات تقريباً كاملاً يومياً.' },
    optionRationales: [
      { en: 'Legislation is written by parliaments, not nursing workforce.', ar: 'تشريع تكتبه برلمانات، لا قوى تمريض عاملة.' },
      { en: 'Hospital ownership sits governments and private organisations mainly.', ar: 'ملكية مستشفى تجلس حكومات ومنظمات خاصة أساساً.' },
      { en: 'Budget control belongs finance authorities, not bedside nurses.', ar: 'ضبط ميزانية ينتمي سلطات مالية، لا ممرضات سرير.' },
      { en: 'Correct — nurses deliver most primary and community care worldwide.', ar: 'صحيح — ممرضات يقدمن معظم رعاية أولية ومجتمع عالمياً.' },
    ],
  },
  'q-L18-004-09': {
    vignette: { en: 'A country reports progress against maternal health targets annually.', ar: 'دولة تبلغ تقدماً ضد أهداف صحة أم سنوياً.' },
    optionRationales: [
      { en: 'Car parks measure infrastructure, never maternal health outcomes.', ar: 'مواقف سيارات تقيس بنية تحتية، لا نتائج صحة أم أبداً.' },
      { en: 'Private clinic counts say nothing about birth safety.', ar: 'أعداد عيادات خاصة لا تقول شيئاً عن سلامة ولادة.' },
      { en: 'Correct — maternal mortality ratio and skilled attendant birth proportion reported.', ar: 'صحيح — نسبة وفيات أم ونسبة ولادات مرافق ماهر مبلغة.' },
      { en: 'Consultation length does not track maternal survival outcomes.', ar: 'طول استشارة لا يتتبع نتائج نجاة أم.' },
    ],
  },
  'q-L18-004-10': {
    vignette: { en: 'A ministry sets targets for non communicable disease reduction.', ar: 'وزارة تضع أهداف خفض أمراض غير معدية.' },
    optionRationales: [
      { en: 'Malaria is communicable parasitic disease, not non communicable.', ar: 'ملاريا مرض طفيلي معدٍ، لا غير معدٍ.' },
      { en: 'Cholera is infectious diarrhoeal disease with outbreak potential.', ar: 'كوليرا مرض إسهال معدٍ بإمكان تفشٍ.' },
      { en: 'Tuberculosis cure belongs infectious disease programme targets instead.', ar: 'شفاء سل ينتمي أهداف برنامج مرض معدٍ بدلاً.' },
      { en: 'Correct — premature mortality cardiovascular, cancer, diabetes, chronic lung diseases targeted.', ar: 'صحيح — وفيات مبكرة قلبية وسرطان وسكري ورئة مزمنة مستهدفة.' },
    ],
  },
  'q-L18-004-11': {
    vignette: { en: 'A local protocol differs from international guidance for documented reasons.', ar: 'بروتوكول محلي يختلف إرشاداً دولياً لأسباب موثقة.' },
    optionRationales: [
      { en: 'Self protection is side benefit, not main purpose.', ar: 'حماية ذات فائدة جانبية، لا غرض رئيسي.' },
      { en: 'Training needs increase when protocols differ from guidance.', ar: 'احتياجات تدريب تزيد حين تختلف بروتوكولات عن إرشاد.' },
      { en: 'Forms satisfaction is bureaucracy, not clinical transparency value.', ar: 'إرضاء نماذج بيروقراطية، لا قيمة شفافية سريرية.' },
      { en: 'Correct — documented adaptation becomes transparent and reviewable by others.', ar: 'صحيح — تكيف موثق يصبح شفافاً وقابل مراجعة آخرين.' },
    ],
  },
  'q-L18-004-12': {
    vignette: { en: 'A nurse checks status of WHO guidance before citing.', ar: 'ممرضة تفحص حالة إرشاد منظمة صحة قبل استشهاد.' },
    optionRationales: [
      { en: 'Correct — authoritative technical advice implemented through national policy locally.', ar: 'صحيح — نصيحة تقنية موثوقة تنفذ عبر سياسة وطنية محلياً.' },
      { en: 'Guidance is not legally binding inside member countries.', ar: 'إرشاد غير ملزم قانونياً داخل دول أعضاء.' },
      { en: 'National guidelines adapt, not vanish before, WHO guidance.', ar: 'دلائل وطنية تتكيف، لا تختفي أمام، إرشاد منظمة.' },
      { en: 'Guidance applies every income level country worldwide equally.', ar: 'إرشاد ينطبق كل مستوى دخل دولة عالمياً بالتساوي.' },
    ],
  },
  // quiz-NV-L18-005 — Nursing in Low-Resource Settings
  'q-L18-005-01': {
    vignette: { en: 'Equipment shortages force a ward to rethink care delivery.', ar: 'نقص معدات يجبر جناحاً إعادة تفكير تقديم رعاية.' },
    optionRationales: [
      { en: 'Lowering goals institutionalises second class care for poor patients.', ar: 'خفض أهداف يرسخ رعاية درجة ثانية لمرضى فقراء.' },
      { en: 'Correct — goal unchanged; route adapted to available resources creatively.', ar: 'صحيح — هدف دون تغيير؛ طريق مكيف موارد متاحة بإبداع.' },
      { en: 'Families inform goals; clinical standards still govern care.', ar: 'عائلات تعلم أهدافاً؛ معايير سريرية ما زالت تحكم رعاية.' },
      { en: 'Ignoring goals until resources arrive abandons current patients.', ar: 'تجاهل أهداف حتى تصل موارد يهجر مرضى حاليين.' },
    ],
  },
  'q-L18-005-02': {
    vignette: { en: 'One oximeter serves a whole respiratory ward tonight unfortunately.', ar: 'مقياس أكسجين واحد يخدم جناح تنفس كاملاً الليلة للأسف.' },
    optionRationales: [
      { en: 'Correct — greatest respiratory risk first, decision documented for accountability.', ar: 'صحيح — أكبر خطر تنفسي أولاً وقرار موثق لمساءلة.' },
      { en: 'First seen allocation ignores clinical risk differences entirely.', ar: 'تخصيص أول مرئي يتجاهل اختلافات خطر سريري تماماً.' },
      { en: 'Locking away protects device while patients deteriorate unmonitored.', ar: 'قفل بعيداً يحمي جهازاً بينما يتدهور مرضى دون مراقبة.' },
      { en: 'Admissions only misses deteriorating established ward patients completely.', ar: 'دخولات فقط تفوت مرضى جناح متدهورين راسخين تماماً.' },
    ],
  },
  'q-L18-005-03': {
    vignette: { en: 'Water is scarce and hands show no visible soiling.', ar: 'ماء شحيح ويدان لا تظهران اتساخاً مرئياً.' },
    optionRationales: [
      { en: 'Soap water preferred when soiled, wasteful when water scarce.', ar: 'صابون ماء مفضل عند اتساخ، مهدر عند شح ماء.' },
      { en: 'Correct — alcohol based rub cleans unsoiled hands without water.', ar: 'صحيح — فرك كحولي ينظف يدين غير متسختين دون ماء.' },
      { en: 'Towel wiping spreads organisms rather than removing them.', ar: 'مسح منشفة ينشر كائنات بدلاً من إزالتها.' },
      { en: 'Scarcity never cancels hand hygiene between patient contacts.', ar: 'شح لا يلغي نظافة يدين بين اتصالات مرضى أبداً.' },
    ],
  },
  'q-L18-005-04': {
    vignette: { en: 'Catheters remain in patients long after indication has ended.', ar: 'قساطر تبقى بمرضى طويلاً بعد انتهاء مؤشرها.' },
    optionRationales: [
      { en: 'More antibiotics treat infection, never prevent device colonisation.', ar: 'مضادات أكثر تعالج عدوى، لا تمنع استعمار جهاز أبداً.' },
      { en: 'Visiting hours do not drive device related infection rates.', ar: 'ساعات زيارة لا تقود معدلات عدوى مرتبطة جهاز.' },
      { en: 'Correct — removing unnecessary invasive devices eliminates infection entry route.', ar: 'صحيح — إزالة أجهزة غازية غير ضرورية تلغي طريق دخول عدوى.' },
      { en: 'Extra gloves cannot compensate devices left in unnecessarily.', ar: 'قفازات إضافية لا تعوض أجهزة متروكة دون ضرورة.' },
    ],
  },
  'q-L18-005-05': {
    vignette: { en: 'Community workers take on screening tasks from nurses locally.', ar: 'عمال مجتمع يأخذون مهام فحص من ممرضات محلياً.' },
    optionRationales: [
      { en: 'Verbal agreements leave competence and accountability dangerously unclear.', ar: 'اتفاقات شفوية تترك كفاءة ومساءلة غامضتين بخطورة.' },
      { en: 'Correct — training, supervision, clear protocols and referral route required.', ar: 'صحيح — تدريب وإشراف وبروتوكولات واضحة ومسار إحالة مطلوبة.' },
      { en: 'Pay matters fairness, not clinical safety of shifting.', ar: 'أجر يهم عدالة، لا سلامة سريرية نقل.' },
      { en: 'Patient consent alone cannot make unsafe shifting safe.', ar: 'موافقة مريض وحدها لا تجعل نقلاً غير آمن آمناً.' },
    ],
  },
  'q-L18-005-06': {
    vignette: { en: 'A nurse delegates screening to a community health worker.', ar: 'ممرضة تفوض فحصاً لعامل صحة مجتمع.' },
    optionRationales: [
      { en: 'Delegation transfers task, never professional accountability for decision.', ar: 'تفويض ينقل مهمة، لا مساءلة مهنية عن قرار أبداً.' },
      { en: 'Transport logistics are management concern, not delegation accountability.', ar: 'لوجستيات نقل قلق إدارة، لا مساءلة تفويض.' },
      { en: 'Salary payment belongs employer, not delegating nurse personally.', ar: 'دفع راتب ينتمي صاحب عمل، لا ممرضة مفوضة شخصياً.' },
      { en: 'Correct — accountable judging delegation safe, supervised, within worker competence.', ar: 'صحيح — مسؤولة حكم تفويض آمن مشرف ضمن كفاءة عامل.' },
    ],
  },
  'q-L18-005-07': {
    vignette: { en: 'Usual blood pressure medicine stock runs out this week.', ar: 'مخزون دواء ضغط دم معتاد ينفد هذا الأسبوع.' },
    optionRationales: [
      { en: 'Silent stopping risks stroke and hides supply failure.', ar: 'إيقاف صامت يخاطر سكتة ويخفي فشل إمداد.' },
      { en: 'Correct — protocol approved alternative, review and supply arranged promptly.', ar: 'صحيح — بديل معتمد بروتوكول ومراجعة وإمداد مرتب فوراً.' },
      { en: 'Unrelated drug manipulation is dangerous improvisation without indication.', ar: 'تلاعب دواء غير مرتبط ارتجال خطير دون مؤشر.' },
      { en: 'Unverified sellers risk counterfeit, unsafe, unmonitored medicines supply.', ar: 'بائعون غير موثقين يخاطرون أدوية مزيفة غير آمنة غير مراقبة.' },
    ],
  },
  'q-L18-005-08': {
    vignette: { en: 'The same shortage recurs every month without written record.', ar: 'نقص نفسه يتكرر كل شهر دون سجل مكتوب.' },
    optionRationales: [
      { en: 'Correct — unrecorded shortages stay invisible; patterns drive system correction.', ar: 'صحيح — نقص غير مسجل يبقى غير مرئي؛ أنماط تقود تصحيح نظام.' },
      { en: 'Blame protection is minor beside system learning value.', ar: 'حماية لوم صغيرة بجانب قيمة تعلم نظام.' },
      { en: 'Reporting complements improvisation today, never replaces safe adaptation.', ar: 'إبلاغ يكمل ارتجال اليوم، لا يستبدل تكيفاً آمناً أبداً.' },
      { en: 'Reports guarantee visibility, never instant resupply arriving tomorrow.', ar: 'تقارير تضمن ظهوراً، لا إعادة إمداد فورية غداً أبداً.' },
    ],
  },
  'q-L18-005-09': {
    vignette: { en: 'Staff improvise around shortages in several different ways today.', ar: 'طاقم يرتجل حول نقص بطرق مختلفة عدة اليوم.' },
    optionRationales: [
      { en: 'Paper charts with later transcription preserve record safely.', ar: 'مخططات ورقية بنسخ لاحق تحفظ سجلاً بأمان.' },
      { en: 'Full minute respiratory counting is sound clinical assessment.', ar: 'عد تنفس دقيقة كاملة تقييم سريري سليم.' },
      { en: 'Correct — reusing single use needle unreported risks bloodborne infection transmission.', ar: 'صحيح — إعادة استخدام إبرة أحادية دون إبلاغ تخاطر عدوى منقولة دم.' },
      { en: 'Colleague double checking strengthens safety under resource pressure.', ar: 'فحص زميل مزدوج يقوي سلامة تحت ضغط موارد.' },
    ],
  },
  'q-L18-005-10': {
    vignette: { en: 'A lone nurse works nights without light or security.', ar: 'ممرضة وحيدة تعمل ليالي دون ضوء أو أمن.' },
    optionRationales: [
      { en: 'Framing personal challenge blames nurse for system failures.', ar: 'تأطير تحدٍ شخصي يلوم ممرضة على فشل نظام.' },
      { en: 'Normalising danger prevents fixing lethal working conditions ever.', ar: 'تطبيع خطر يمنع إصلاح ظروف عمل قاتلة أبداً.' },
      { en: 'Correct — system failure must be reported and fixed organisationally.', ar: 'صحيح — فشل نظام يجب إبلاغه وإصلاحه تنظيمياً.' },
      { en: 'Permanent refusal abandons patients; escalation fixes conditions instead.', ar: 'رفض دائم يهجر مرضى؛ تصعيد يصلح ظروفاً بدلاً.' },
    ],
  },
  'q-L18-005-11': {
    vignette: { en: 'Laboratory testing is unavailable for a breathless child today.', ar: 'فحص مختبر غير متاح لطفل ضيق نفس اليوم.' },
    optionRationales: [
      { en: 'Correct — structured assessment, validated bedside signs, escalate when concerned.', ar: 'صحيح — تقييم منظم وعلامات سرير معتمدة وتصعيد عند قلق.' },
      { en: 'Guessing results fabricates data guiding dangerous treatment decisions.', ar: 'تخمين نتائج يختلق بيانات توجه قرارات علاج خطيرة.' },
      { en: 'Skipping assessment abandons deteriorating patients without any evaluation.', ar: 'تخطي تقييم يهجر مرضى متدهورين دون أي تقويم.' },
      { en: 'Patient opinion informs, never replaces, structured clinical assessment.', ar: 'رأي مريض يعلم تقييماً سريرياً منظماً، لا يستبدله أبداً.' },
    ],
  },
  'q-L18-005-12': {
    vignette: { en: 'Equipment reuse decisions arise weekly on a resource limited unit.', ar: 'قرارات إعادة استخدام معدات تظهر أسبوعياً بوحدة محدودة موارد.' },
    optionRationales: [
      { en: 'Correct — organisational policy, validated decontamination, documented practice decide reuse.', ar: 'صحيح — سياسة منظمة وتطهير معتمد وممارسة موثقة تقرر إعادة استخدام.' },
      { en: 'Individual case decisions produce inconsistent, unsafe reuse practices.', ar: 'قرارات حالة فردية تنتج ممارسات إعادة استخدام غير متسقة غير آمنة.' },
      { en: 'Reusing everything risks cross infection exceeding savings made.', ar: 'إعادة استخدام كل شيء تخاطر عدوى متقاطعة تتجاوز وفورات محققة.' },
      { en: 'Ability to pay must never determine infection safety.', ar: 'قدرة دفع لا يجب أن تحدد سلامة عدوى أبداً.' },
    ],
  },
  // quiz-NV-L18-006 — Cultural Competence and Transcultural Nursing
  'q-L18-006-01': {
    vignette: { en: 'Two patients from one country want very different care.', ar: 'مريضان من دولة واحدة يريدان رعاية مختلفة جداً.' },
    optionRationales: [
      { en: 'Correct — shared learned beliefs values expectations family religion profession generation.', ar: 'صحيح — معتقدات وقيم وتوقعات مشتركة متعلمة عائلة دين مهنة جيل.' },
      { en: 'Nationality alone predicts almost nothing about individual beliefs.', ar: 'جنسية وحدها تتنبأ تقريباً لا شيء بمعتقدات فرد.' },
      { en: 'Fixed ethnic rules stereotype individuals and mislead care.', ar: 'قواعد عرقية ثابتة تنمط أفراداً وتضلل رعاية.' },
      { en: 'Language is one expression, never whole of culture.', ar: 'لغة تعبير واحد، لا ثقافة كاملة أبداً.' },
    ],
  },
  'q-L18-006-02': {
    vignette: { en: 'A new patient care plan needs cultural needs assessed.', ar: 'خطة رعاية مريض جديد تحتاج تقييم احتياجات ثقافية.' },
    optionRationales: [
      { en: 'Correct — ask usual practices, decision makers, conflicts with plan directly.', ar: 'صحيح — اسأل ممارسات معتادة وصناع قرار وتعارضات خطة مباشرة.' },
      { en: 'Country reading gives stereotypes, not this patient preferences.', ar: 'قراءة دولة تعطي تنميطات، لا تفضيلات هذا المريض.' },
      { en: 'Names reveal nothing reliable about beliefs or practices.', ar: 'أسماء لا تكشف شيئاً موثوقاً عن معتقدات أو ممارسات.' },
      { en: 'Same background colleagues cannot speak for individual patient.', ar: 'زملاء خلفية نفسها لا يتكلمون عن مريض فرد.' },
    ],
  },
  'q-L18-006-03': {
    vignette: { en: 'A child interprets consent discussion for her mother today.', ar: 'طفلة تترجم نقاش موافقة لأمها اليوم.' },
    optionRationales: [
      { en: 'Informality is minor beside consent distortion and burden.', ar: 'غير رسمية صغيرة بجانب تشويه موافقة وعبء.' },
      { en: 'Correct — distorts consent, hides sensitive information, burdens child unfairly.', ar: 'صحيح — يشوه موافقة ويخفي معلومات حساسة ويحمل طفلة بغير عدل.' },
      { en: 'Speed never justifies unsafe interpreting for consent discussions.', ar: 'سرعة لا تبرر ترجمة غير آمنة لنقاشات موافقة أبداً.' },
      { en: 'Bilingual children still lack medical interpreting competence needed.', ar: 'أطفال ثنائيو لغة ما زالوا يفتقرون كفاءة ترجمة طبية لازمة.' },
    ],
  },
  'q-L18-006-04': {
    vignette: { en: 'A form is signed after interpreted explanation given quickly.', ar: 'نموذج يوقع بعد شرح مترجم معطى سريعاً.' },
    optionRationales: [
      { en: 'Correct — comprehension required; unchecked understanding invalidates consent obtained.', ar: 'صحيح — فهم مطلوب؛ فهم غير مفحوص يبطل موافقة محصلة.' },
      { en: 'Signatures record agreement, never prove understanding behind it.', ar: 'توقيعات تسجل اتفاقاً، لا تثبت فهماً خلفه أبداً.' },
      { en: 'Witnesses attest signing, not patient comprehension of risks.', ar: 'شهود يشهدون توقيعاً، لا فهم مريض مخاطر.' },
      { en: 'Family agreement cannot substitute capacitous patient own understanding.', ar: 'اتفاق عائلة لا يستبدل فهم مريض ذي أهلية نفسه.' },
    ],
  },
  'q-L18-006-05': {
    vignette: { en: 'A nurse reflects after a culturally difficult consultation yesterday.', ar: 'ممرضة تتأمل بعد استشارة صعبة ثقافياً أمس.' },
    optionRationales: [
      { en: 'Patient beliefs alone ignore nurse power shaping encounter.', ar: 'معتقدات مريض وحدها تتجاهل قوة ممرضة تشكل لقاء.' },
      { en: 'Family structure is context, not cultural safety core.', ar: 'بنية عائلة سياق، لا جوهر أمان ثقافي.' },
      { en: 'Policy review alone never examines personal assumptions held.', ar: 'مراجعة سياسة وحدها لا تفحص افتراضات شخصية محمولة أبداً.' },
      { en: 'Correct — examine own assumptions and power held in relationship.', ar: 'صحيح — افحص افتراضاتك وقوة محمولة بعلاقة.' },
    ],
  },
  'q-L18-006-06': {
    vignette: { en: 'Before examination, a chaperone is offered to patient respectfully.', ar: 'قبل فحص، مرافق يعرض لمريض باحترام.' },
    optionRationales: [
      { en: 'Modesty protection is never wasted clinical time spent.', ar: 'حماية احتشام ليست وقتاً سريرياً مهدراً أبداً.' },
      { en: 'Correct — good practice respects modesty and supports consent process.', ar: 'صحيح — ممارسة جيدة تحترم احتشاماً وتدعم عملية موافقة.' },
      { en: 'Chaperones protect every gender patient and clinician alike.', ar: 'مرافقون يحمون كل جنس مريض وسري معاً.' },
      { en: 'Requirements vary; good practice transcends legal minimums everywhere.', ar: 'متطلبات تتباين؛ ممارسة جيدة تتجاوز حدوداً قانونية دنيا بكل مكان.' },
    ],
  },
  'q-L18-006-07': {
    vignette: { en: 'A patient requests same gender caregiver for personal care.', ar: 'مريض يطلب مقدم رعاية جنس نفسه لرعاية شخصية.' },
    optionRationales: [
      { en: 'Flat refusal ignores dignity need behind request made.', ar: 'رفض قاطع يتجاهل حاجة كرامة خلف طلب منجز.' },
      { en: 'Correct — try accommodate, explain honestly impossibility, document discussion held.', ar: 'صحيح — حاول استيعاباً واشرح استحالة بصدق ووثق نقاشاً منجزاً.' },
      { en: 'Ignoring requests teaches patients their dignity does not matter.', ar: 'تجاهل طلبات يعلّم مرضى كرامتهم لا تهم.' },
      { en: 'Dismissing importance shames modesty concerns patients voiced bravely.', ar: 'رفض أهمية يخزي مخاوف احتشام عبر عنها مرضى بشجاعة.' },
    ],
  },
  'q-L18-006-08': {
    vignette: { en: 'A patient declines standard treatment team strongly recommends today.', ar: 'مريض يرفض علاجاً قياسياً يوصي به فريق بقوة اليوم.' },
    optionRationales: [
      { en: 'Non-compliance labels blame before understanding is even checked.', ar: 'أوصاف عدم امتثال تلوم قبل فحص فهم أصلاً.' },
      { en: 'Proceeding overrides autonomy of capacitous adult patient completely.', ar: 'استمرار يتجاوز استقلالية مريض بالغ ذي أهلية تماماً.' },
      { en: 'Family persuasion pressures patient before their reasoning heard.', ar: 'إقناع عائلة يضغط مريضاً قبل سماع استدلاله.' },
      { en: 'Correct — check understanding and whether plan accounted patient priorities.', ar: 'صحيح — افحص فهماً وإن راعت خطة أولويات مريض.' },
    ],
  },
  'q-L18-006-09': {
    vignette: { en: 'Discharge instructions confuse a patient with limited literacy skills.', ar: 'تعليمات خروج تربك مريضاً بمهارات قرائية محدودة.' },
    optionRationales: [
      { en: 'Long leaflets overwhelm limited literacy and teach nothing.', ar: 'نشرات طويلة ترهق قرائية محدودة ولا تعلّم شيئاً.' },
      { en: 'Correct — teach back, simple pictures, checking understanding support literacy needs.', ar: 'صحيح — إعادة شرح وصور بسيطة وفحص فهم تدعم احتياجات قرائية.' },
      { en: 'Louder speech does not improve written comprehension problems.', ar: 'كلام أعلى لا يحسن مشاكل فهم مكتوب.' },
      { en: 'Family reading later abandons patient own understanding check.', ar: 'قراءة عائلة لاحقاً تهجر فحص فهم مريض نفسه.' },
    ],
  },
  'q-L18-006-10': {
    vignette: { en: 'A nurse assumes diet preferences from a patient surname.', ar: 'ممرضة تفترض تفضيلات حمية من لقب مريض.' },
    optionRationales: [
      { en: 'Time saved stereotyping costs wrong care and trust.', ar: 'وقت موفر تنميطاً يكلف رعاية خاطئة وثقة.' },
      { en: 'Stereotyping distorts every care domain, not language only.', ar: 'تنميط يشوه كل مجال رعاية، لا لغة فقط.' },
      { en: 'Correct — assumption replaces individual assessment, leading to wrong care.', ar: 'صحيح — افتراض يستبدل تقييماً فردياً ويقود رعاية خاطئة.' },
      { en: 'Competence individualises; stereotyping does opposite in every encounter.', ar: 'كفاءة تفرد؛ تنميط يفعل عكساً بكل لقاء.' },
    ],
  },
  'q-L18-006-11': {
    vignette: { en: 'A patient asks prayer times be respected during admission.', ar: 'مريض يطلب احترام أوقات صلاة أثناء دخول.' },
    optionRationales: [
      { en: 'Routine first dismisses spiritual need central to patient.', ar: 'روتين أولاً يرفض حاجة روحية مركزية لمريض.' },
      { en: 'Correct — ask needed, check feasible, plan into care together.', ar: 'صحيح — اسأل لازماً وافحص ممكناً وخطط برعاية معاً.' },
      { en: 'Refusal assumes delay without exploring feasible accommodation options.', ar: 'رفض يفترض تأخيراً دون استكشاف خيارات استيعاب ممكنة.' },
      { en: 'Family delegation abandons nursing responsibility for care planning.', ar: 'تفويض عائلة يهجر مسؤولية تمريض تخطيط رعاية.' },
    ],
  },
  'q-L18-006-12': {
    vignette: { en: 'A nurse admits unfamiliarity with a patient cultural practices.', ar: 'ممرضة تعترف عدم ألفة بممارسات مريض ثقافية.' },
    optionRationales: [
      { en: 'Correct — not knowing, asking patient teach what matters, shows humility.', ar: 'صحيح — عدم معرفة وسؤال مريض تعليم ما يهم يظهر تواضعاً.' },
      { en: 'Claiming total knowledge closes learning and invites error.', ar: 'ادعاء معرفة كاملة يغلق تعلماً ويدعو خطأ.' },
      { en: 'Avoidance leaves cultural needs unassessed and unmet completely.', ar: 'تجنب يترك احتياجات ثقافية غير مقيمة وغير ملباة تماماً.' },
      { en: 'Nationality checklists stereotype rather than individualise care given.', ar: 'قوائم جنسية تنمط بدلاً من تفريد رعاية معطاة.' },
    ],
  },
  // quiz-NV-L18-007 — Health Equity and Social Justice in Nursing
  'q-L18-007-01': {
    vignette: { en: 'Two patients need very different support reaching same appointment.', ar: 'مريضان يحتاجان دعماً مختلفاً جداً بلوغ موعد نفسه.' },
    optionRationales: [
      { en: 'Identical care ignores unequal starting points patients face.', ar: 'رعاية متطابقة تتجاهل نقاط بداية غير متساوية يواجهها مرضى.' },
      { en: 'Same treatment regardless need is equality, not equity.', ar: 'معاملة نفسها بغض نظر حاجة مساواة، لا إنصاف.' },
      { en: 'Correct — give what needed reaching similar chance of health.', ar: 'صحيح — أعط ما لازم بلوغ فرصة صحة مشابهة.' },
      { en: 'Equal fees can still exclude poorest patients completely.', ar: 'رسوم متساوية ما زالت تستبعد أفقر مرضى تماماً.' },
    ],
  },
  'q-L18-007-02': {
    vignette: { en: 'A discharge plan fails because housing is unstable tonight.', ar: 'خطة خروج تفشل لأن سكناً غير مستقر الليلة.' },
    optionRationales: [
      { en: 'Correct — housing stability and income shape health outcomes powerfully.', ar: 'صحيح — استقرار سكن ودخل يشكلان نتائج صحة بقوة.' },
      { en: 'Blood group is biology, not social determinant category.', ar: 'فصيلة دم بيولوجيا، لا فئة محدد اجتماعي.' },
      { en: 'Height does not determine access, resources or exposures.', ar: 'طول لا يحدد وصولاً أو موارد أو تعرضات.' },
      { en: 'Eye colour has no social pathway to health.', ar: 'لون عين لا مسار اجتماعي له لصحة.' },
    ],
  },
  'q-L18-007-03': {
    vignette: { en: 'One patient quietly cannot afford prescribed medicine this month.', ar: 'مريض بهدوء لا يستطيع تحمل دواء موصوف هذا الشهر.' },
    optionRationales: [
      { en: 'Identical inaction abandons patient to untreated illness risk.', ar: 'تقاعس متطابق يهجر مريضاً لخطر مرض غير معالج.' },
      { en: 'Correct — ask cost, explore cheaper equivalent or assistance scheme options.', ar: 'صحيح — اسأل تكلفة واستكشف مكافئاً أرخص أو خيارات مخطط مساعدة.' },
      { en: 'Borrowing advice pushes debt onto sick vulnerable patient.', ar: 'نصيحة اقتراض تدفع ديناً على مريض مريض ضعيف.' },
      { en: 'Pre-emptive non-compliance labels poverty as patient fault unfairly.', ar: 'عدم امتثال استباقي يصف فقراً خطأ مريض بغير عدل.' },
    ],
  },
  'q-L18-007-04': {
    vignette: { en: 'Recovery plan depends meals and transport after discharge home.', ar: 'خطة تعافٍ تعتمد وجبات ونقلاً بعد خروج منزلاً.' },
    optionRationales: [
      { en: 'Practical conditions determine whether nursing plans succeed home.', ar: 'ظروف عملية تحدد إن نجحت خطط تمريض منزلاً.' },
      { en: 'Correct — assessing practical conditions plan depends on is nursing assessment.', ar: 'صحيح — تقييم ظروف عملية تعتمد عليها خطة تقييم تمريض.' },
      { en: 'Cooking transport directly affect nutrition, attendance, recovery outcomes.', ar: 'طبخ ونقل يؤثران مباشرة تغذية وحضوراً ونتائج تعافٍ.' },
      { en: 'Respectful practical questions protect, not invade, patient privacy.', ar: 'أسئلة عملية محترمة تحمي خصوصية مريض، لا تغزوها.' },
    ],
  },
  'q-L18-007-05': {
    vignette: { en: 'Same protocol, yet explanations differ by patient language group.', ar: 'بروتوكول نفسه، ومع ذلك شروح تختلف بمجموعة لغة مريض.' },
    optionRationales: [
      { en: 'Shared pathway shows protocol consistency, not delivery disparity.', ar: 'مسار مشترك يظهر اتساق بروتوكول، لا تفاوت تقديم.' },
      { en: 'Published ratios are transparency, not unequal care delivery.', ar: 'نسب منشورة شفافية، لا تقديم رعاية غير متساوٍ.' },
      { en: 'Same stock means protocol resources match between units.', ar: 'مخزون نفسه يعني موارد بروتوكول تطابق بين وحدات.' },
      { en: 'Correct — shorter explanations fewer pain questions show delivery disparity.', ar: 'صحيح — شروح أقصر أسئلة ألم أقل تظهر تفاوت تقديم.' },
    ],
  },
  'q-L18-007-06': {
    vignette: { en: 'One community consistently waits longer for same clinic appointments.', ar: 'مجتمع واحد ينتظر باستمرار أطول لمواعيد عيادة نفسها.' },
    optionRationales: [
      { en: 'Individual effort cannot fix systemic process producing disparity.', ar: 'جهد فردي لا يصلح عملية نظامية تنتج تفاوتاً.' },
      { en: 'Silence protects disparity and lets pattern continue unchecked.', ar: 'صمت يحمي تفاوتاً ويدع نمطاً يستمر دون فحص.' },
      { en: 'Correct — measure, name pattern, change process or system producing it.', ar: 'صحيح — قس وسمِّ نمطاً وغير عملية أو نظاماً ينتجه.' },
      { en: 'Waiting national policy abandons local patients meanwhile indefinitely.', ar: 'انتظار سياسة وطنية يهجر مرضى محليين مؤقتاً لأجل غير مسمى.' },
    ],
  },
  'q-L18-007-07': {
    vignette: { en: 'A nurse advocates interpreter funding at governance meeting tomorrow.', ar: 'ممرضة تناصر تمويل مترجم باجتماع حوكمة غداً.' },
    optionRationales: [
      { en: 'Emotion alone rarely persuades decision makers allocating resources.', ar: 'عاطفة وحدها نادراً ما تقنع صناع قرار يخصصون موارد.' },
      { en: 'Solo advocacy lacks allies evidence and implementation support.', ar: 'مناصرة منفردة تفتقر حلفاء ودليلاً ودعم تنفيذ.' },
      { en: 'After discharge advocacy arrives too late helping patient.', ar: 'مناصرة بعد خروج تصل متأخراً جداً مساعدة مريض.' },
      { en: 'Correct — evidence plus workable alternative in right forum succeeds.', ar: 'صحيح — دليل مع بديل قابل عمل بمنتدى صحيح ينجح.' },
    ],
  },
  'q-L18-007-08': {
    vignette: { en: 'Discharge destination has no heating during freezing winter weather.', ar: 'وجهة خروج بلا تدفئة أثناء طقس شتاء متجمد.' },
    optionRationales: [
      { en: 'Correct — escalate unsafe discharge, seek alternatives or support beforehand.', ar: 'صحيح — صعّد خروجاً غير آمن وابحث بدائل أو دعماً مسبقاً.' },
      { en: 'Cold housing directly threatens recovery and readmission risk.', ar: 'سكن بارد يهدد مباشرة تعافياً وخطر إعادة دخول.' },
      { en: 'Buying heater assumes money patient may not have.', ar: 'شراء مدفأة يفترض مالاً قد لا يملكه مريض.' },
      { en: 'Documentation without action records harm knowingly allowed happening.', ar: 'توثيق دون فعل يسجل ضرراً سُمح حدوثه علماً.' },
    ],
  },
  'q-L18-007-09': {
    vignette: { en: 'Free care exists, yet rural patients still miss appointments.', ar: 'رعاية مجانية توجد، ومع ذلك مرضى ريف يفوتون مواعيد.' },
    optionRationales: [
      { en: 'Outcome differences persist through housing, work, environment, discrimination.', ar: 'اختلافات نتائج تبقى عبر سكن وعمل وبيئة وتمييز.' },
      { en: 'Correct — financial barriers fall; transport and language barriers persist.', ar: 'صحيح — عوائق مالية تسقط؛ عوائق نقل ولغة تبقى.' },
      { en: 'Universal access definitions include residents beyond citizens alone.', ar: 'تعريفات وصول شامل تشمل مقيمين يتجاوزون المواطنين وحدهم.' },
      { en: 'Primary community care sits central universal access models.', ar: 'رعاية أولية مجتمع تجلس مركزية نماذج وصول شامل.' },
    ],
  },
  'q-L18-007-10': {
    vignette: { en: 'Referral rates differ sharply between two patient communities locally.', ar: 'معدلات إحالة تختلف بشدة بين مجتمعي مرضى محلياً.' },
    optionRationales: [
      { en: 'Assumed preference without checking may hide systematic bias.', ar: 'تفضيل مفترض دون فحص قد يخفي تحيزاً منهجياً.' },
      { en: 'Quiet individual correction leaves system pattern invisible unaddressed.', ar: 'تصحيح فردي هادئ يترك نمط نظام غير مرئي غير معالج.' },
      { en: 'Correct — audit referral patterns, discuss finding with team openly.', ar: 'صحيح — دقق أنماط إحالة وناقش نتيجة مع فريق علناً.' },
      { en: 'Small numbers still warrant checking consistent community pattern.', ar: 'أعداد صغيرة ما زالت تستحق فحص نمط مجتمع متسق.' },
    ],
  },
  'q-L18-007-11': {
    vignette: { en: 'Instructions misunderstood lead missed medicines and unsafe self care.', ar: 'تعليمات مفهومة خطأ تقود أدوية فائتة ورعاية ذات غير آمنة.' },
    optionRationales: [
      { en: 'Income correlation does not explain literacy mechanism harming outcomes.', ar: 'ارتباط دخل لا يفسر آلية قرائية تضر نتائج.' },
      { en: 'Literacy is skill access, never measure of intelligence.', ar: 'قرائية وصول مهارة، لا مقياس ذكاء أبداً.' },
      { en: 'Correct — people act understood information; poor comprehension harms adherence safety.', ar: 'صحيح — ناس يعملون معلومات مفهومة؛ فهم ضعيف يضر التزاماً وسلامة.' },
      { en: 'Legal categories do not drive bedside comprehension consequences.', ar: 'فئات قانونية لا تقود عواقب فهم سرير.' },
    ],
  },
  'q-L18-007-12': {
    vignette: { en: 'Consent discussions repeatedly fail without interpreter service available locally.', ar: 'نقاشات موافقة تفشل مراراً دون خدمة مترجم متاحة محلياً.' },
    optionRationales: [
      { en: 'Correct — advocating interpreter service after failed consent shows social justice.', ar: 'صحيح — مناصرة خدمة مترجم بعد موافقة فاشلة تظهر عدالة اجتماعية.' },
      { en: 'Identical treatment ignores unequal language access needs present.', ar: 'معاملة متطابقة تتجاهل احتياجات وصول لغة غير متساوية حاضرة.' },
      { en: 'Refusing cost discussion abandons affordability barriers patients face.', ar: 'رفض نقاش تكلفة يهجر عوائق تحمل يواجهها مرضى.' },
      { en: 'Overtime masks staffing injustice instead of challenging system.', ar: 'عمل إضافي يقنع ظلم توظيف بدلاً من تحدي نظام.' },
    ],
  },
};
