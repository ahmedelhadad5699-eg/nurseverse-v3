/**
 * Phase 109 question depth, batch 109 — quiz-NV-L13-040 (Community Health Review, Exam Preparation and Safety Synthesis), quiz-NV-L01-006 (Nursing Regulation, Licensure and Registration), quiz-NV-L01-007 (Professional Accountability and Responsibility in Nursing), quiz-NV-L01-008 (The Nurse as Patient Advocate), quiz-NV-L01-009 (Professional Identity Formation in Nursing), quiz-NV-L01-010 (Nursing Specialties and Career Pathways).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH109_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L13-040 — Community Health Review, Exam Preparation and Safety Synthesis
  'q-L13-040-01': {
    vignette: { en: 'A nurse new to a district begins by understanding its population.', ar: 'ممرضة جديدة بحي تبدأ فهم سكانه واحتياجاتهم الصحية المتنوعة أولاً.' },
    optionRationales: [
      { en: 'Medicine choice follows assessment of person and population needs first.', ar: 'اختيار دواء يتبع تقييم احتياجات شخص وسكان أولاً قبل قرار.' },
      { en: 'Correct — asking who this population is begins community assessment properly.', ar: 'صحيح — سؤال من هؤلاء السكان يبدأ تقييم مجتمع بصورة سليمة.' },
      { en: 'Cost reduction before assessment risks cutting services population needs most.', ar: 'خفض كلفة قبل تقييم يخاطر بقطع خدمات يحتاجها سكان أكثر.' },
      { en: 'Clinic location follows population distribution, access barriers and priority needs.', ar: 'موقع عيادة يتبع توزيع سكان وعوائق وصول واحتياجات أولوية محلية.' },
    ],
  },
  'q-L13-040-02': {
    vignette: { en: 'A programme launches before anyone asks residents their main health problem.', ar: 'برنامج ينطلق قبل سؤال سكان مشكلتهم الصحية الرئيسية في حيهم.' },
    optionRationales: [
      { en: 'Too much data is unlikely when assessment never happened first.', ar: 'بيانات كثيرة جداً غير مرجحة عندما لم يحدث تقييم أولاً.' },
      { en: 'Correct — without assessment, programme may address wrong problem entirely locally.', ar: 'صحيح — دون تقييم، برنامج قد يعالج مشكلة خاطئة تماماً محلياً.' },
      { en: 'Staff objections possible, but misdirected resources are principal risk here.', ar: 'اعتراضات طاقم ممكنة، لكن موارد مضللة خطر رئيسي هنا فعلاً.' },
      { en: 'Funding increase would not fix solving an unprioritised health problem.', ar: 'زيادة تمويل لا تصلح حل مشكلة صحية غير ذات أولوية.' },
    ],
  },
  'q-L13-040-03': {
    vignette: { en: 'At a home visit, nurse confirms identity and allergy history first.', ar: 'بزيارة منزلية، ممرضة تؤكد هوية وتاريخ حساسية أولاً قبل علاج.' },
    optionRationales: [
      { en: 'Hourly observations suit unstable inpatients, not every community home visit.', ar: 'ملاحظات كل ساعة تناسب مرضى غير مستقرين، لا كل زيارة منزلية.' },
      { en: 'Correct — identity and allergy checks prevent serious avoidable harm everywhere.', ar: 'صحيح — فحوص هوية وحساسية تمنع أذى خطيراً قابلاً لتجنب بكل مكان.' },
      { en: 'Continuous cardiac monitoring is specialist indication, not universal home practice.', ar: 'مراقبة قلب مستمرة استطباب متخصص، لا ممارسة منزلية شاملة لكل مريض.' },
      { en: 'Daily blood tests need clinical indication, not routine home visiting.', ar: 'فحوص دم يومية تحتاج استطباباً سريرياً، لا زيارة منزلية روتينية عامة.' },
    ],
  },
  'q-L13-040-04': {
    vignette: { en: 'Exam question asks intervention for whole neighbourhood, not one patient.', ar: 'سؤال امتحان يطلب تدخلاً حي كامل، لا مريض واحد فقط.' },
    optionRationales: [
      { en: 'Intensive individual treatment mismatches population unit in question stem wording.', ar: 'علاج فردي مكثف لا يطابق وحدة سكان بصياغة سؤال امتحان.' },
      { en: 'Correct — act on group or environment affecting group for population intervention.', ar: 'صحيح — تصرف مجموعة أو بيئة تؤثر مجموعة لتدخل سكان شامل.' },
      { en: 'Hospital equipment focus narrows answer away from community population action.', ar: 'تركيز معدات مستشفى يضيق إجابة بعيداً عن عمل سكان مجتمع.' },
      { en: 'Specialist dependence misses nurse-led group and environmental interventions available locally.', ar: 'اعتماد متخصص يفوت تدخلات مجموعة وبيئة بقيادة تمريض متاحة محلياً.' },
    ],
  },
  'q-L13-040-05': {
    vignette: { en: 'Two reasonable options exist; one assesses and prevents, other treats immediately.', ar: 'خياران معقولان موجودان، واحد يقيم ويقي وآخر يعالج فوراً.' },
    optionRationales: [
      { en: 'Fastest maximal intervention risks overtreatment before understanding problem fully first.', ar: 'تدخل أسرع أقصى يخاطر بعلاج مفرط قبل فهم مشكلة كلياً.' },
      { en: 'Correct — assess or prevent before treating when both clinically reasonable.', ar: 'صحيح — قيم أو قِ قبل علاج عندما كلاهما معقول سريرياً.' },
      { en: 'New technology is not automatically safer, cheaper or more appropriate.', ar: 'تقنية جديدة ليست تلقائياً أكثر أماناً أو رخصاً أو ملاءمة.' },
      { en: 'Higher cost alone never makes an option clinically preferable overall.', ar: 'كلفة أعلى وحدها لا تجعل خياراً مفضلاً سريرياً إجمالاً أبداً.' },
    ],
  },
  'q-L13-040-06': {
    vignette: { en: 'Report celebrates visit numbers without showing health improved at all.', ar: 'تقرير يحتفي أعداد زيارات دون إظهار تحسن صحة إطلاقاً أبداً.' },
    optionRationales: [
      { en: 'Blood-pressure control rate is health outcome, not mere activity count.', ar: 'معدل ضبط ضغط نتيجة صحية، لا مجرد عدد نشاط مقدم.' },
      { en: 'Correct — home-visit numbers are process, not proof health improved.', ar: 'صحيح — أعداد زيارات منزلية عملية، لا دليل تحسن صحة سكان.' },
      { en: 'Mortality is ultimate outcome measure, however influenced by many factors.', ar: 'وفيات مقياس نتيجة نهائي، مهما تأثرت عوامل كثيرة متداخلة معاً.' },
      { en: 'Immunisation coverage shows population protection achieved, an outcome indicator clearly.', ar: 'تغطية تحصين تظهر حماية سكان محققة، مؤشر نتيجة بوضوح تام.' },
    ],
  },
  'q-L13-040-07': {
    vignette: { en: 'Referral sent weeks ago; patient still awaits appointment nobody confirmed.', ar: 'إحالة أرسلت قبل أسابيع، ومريض ما زال ينتظر موعداً غير مؤكد.' },
    optionRationales: [
      { en: 'Duplicate sending still does not confirm receipt, attendance or outcome.', ar: 'إرسال مكرر ما زال لا يؤكد استلاماً أو حضوراً أو نتيجة.' },
      { en: 'Correct — tracking referral and confirming outcome prevents assumed completion error.', ar: 'صحيح — تتبع إحالة وتأكيد نتيجة يمنع خطأ افتراض اكتمالها تلقائياً.' },
      { en: 'Patient alone may lack language, confidence or contact details needed.', ar: 'مريض وحده قد يفتقر لغة أو ثقة أو تفاصيل اتصال.' },
      { en: 'Filing form records sending, not care actually received by patient.', ar: 'حفظ نموذج يسجل إرسالاً، لا رعاية تلقاها مريض فعلاً بنجاح.' },
    ],
  },
  'q-L13-040-08': {
    vignette: { en: 'A nurse visits an unfamiliar home alone after dark tonight.', ar: 'ممرضة تزور منزلاً غير مألوف وحدها بعد ظلام الليلة منفردة.' },
    optionRationales: [
      { en: 'Internet speed is inconvenience, not core lone-working personal safety consideration.', ar: 'سرعة إنترنت إزعاج، لا اعتبار سلامة شخصية أساسي عمل منفرد.' },
      { en: 'Correct — personal safety plan, check-ins and knowing when to leave matter.', ar: 'صحيح — خطة سلامة شخصية واطمئنان ومعرفة متى تغادر أمور مهمة.' },
      { en: 'Paperwork burden exists everywhere and does not protect lone nurse.', ar: 'عبء أوراق موجود بكل مكان ولا يحمي ممرضة وحيدة منزلياً.' },
      { en: 'Fewer visits may result, but safety planning is essential consideration.', ar: 'زيارات أقل قد تنتج، لكن تخطيط سلامة اعتبار أساسي ضروري.' },
    ],
  },
  'q-L13-040-09': {
    vignette: { en: 'One dramatic case dominates meetings while larger pattern goes unexamined.', ar: 'حالة درامية واحدة تهيمن اجتماعات بينما نمط أكبر يبقى غير مفحوص.' },
    optionRationales: [
      { en: 'Ignoring case loses learning and may miss emerging pattern signal.', ar: 'تجاهل حالة يفقد تعلماً وقد يفوت إشارة نمط ناشئ مهم.' },
      { en: 'Correct — record case and review aggregate data for pattern membership.', ar: 'صحيح — سجل حالة وراجع بيانات مجمعة عضوية نمط أوسع محتمل.' },
      { en: 'Media reporting amplifies drama and risks confidentiality without improving analysis.', ar: 'إبلاغ إعلام يضخم دراما ويخاطر بسرية دون تحسين تحليل بيانات.' },
      { en: 'Refer and close removes case from population pattern review entirely.', ar: 'إحالة وإغلاق يزيلان حالة مراجعة نمط سكان تماماً من نظر.' },
    ],
  },
  'q-L13-040-10': {
    vignette: { en: 'Community nurse runs immunisation, screening and chronic review clinics locally.', ar: 'ممرضة مجتمع تدير عيادات تحصين وفحص ومراجعة مزمنة محلياً بانتظام.' },
    optionRationales: [
      { en: 'Chemotherapy prescribing is specialist oncology scope with complex toxicity management.', ar: 'وصف علاج كيميائي نطاق أورام متخصص بتدبير سمية معقدة خطيرة.' },
      { en: 'Correct — immunisation, screening, chronic review, home assessment and referral fit scope.', ar: 'صحيح — تحصين وفحص ومراجعة مزمنة وتقييم منزل وإحالة تناسب نطاقاً.' },
      { en: 'Surgery requires surgical training, theatre team and anaesthetic support systems.', ar: 'جراحة تتطلب تدريباً جراحياً وفريق غرفة عمليات ودعم تخدير متخصص.' },
      { en: 'Imaging reporting is radiologist scope, not community nurse core role.', ar: 'إبلاغ تصوير نطاق طبيب أشعة، لا دور ممرضة مجتمع أساسي.' },
    ],
  },
  'q-L13-040-11': {
    vignette: { en: 'Patient demonstrates new inhaler and explains routine back to nurse.', ar: 'مريض يعرض بخاخاً جديداً ويشرح روتيناً عائداً لممرضة بثقة واضحة.' },
    optionRationales: [
      { en: 'Asking understood invites polite yes hiding technique errors completely often.', ar: 'سؤال فهم يدعو نعم مهذبة تخفي أخطاء تقنية تماماً غالباً.' },
      { en: 'Correct — demonstration and explaining back reveal actual comprehension and technique.', ar: 'صحيح — عرض وشرح عائد يكشفان فهماً وتقنية فعليين لدى مريض.' },
      { en: 'Leaflet supports memory but cannot verify patient can perform regimen.', ar: 'نشرة تدعم ذاكرة لكنها لا تستطيع تحقق أداء مريض نظاماً.' },
      { en: 'Larger font helps vision, not misunderstanding of sequence or purpose.', ar: 'خط أكبر يساعد نظراً، لا سوء فهم تسلسل أو غرض.' },
    ],
  },
  'q-L13-040-12': {
    vignette: { en: 'Starting in new community, team sequences assessment through evaluation carefully.', ar: 'بدء بمجتمع جديد، فريق يسلسل تقييماً حتى تقويم بعناية مهنية.' },
    optionRationales: [
      { en: 'Planning before assessment guesses priorities residents may not share locally.', ar: 'تخطيط قبل تقييم يخمن أولويات قد لا يشاركها سكان محلياً.' },
      { en: 'Correct — assess, identify priorities, plan with community, implement, then evaluate.', ar: 'صحيح — قيم وحدد أولويات وخطط مع مجتمع ونفذ ثم قوم.' },
      { en: 'Implementing before planning wastes resources on untested, unprioritised activities locally.', ar: 'تنفيذ قبل تخطيط يهدر موارد أنشطة غير مختبرة وغير أولوية.' },
      { en: 'Evaluation before assessment has no baseline or programme to judge.', ar: 'تقويم قبل تقييم لا خط أساس أو برنامج للحكم عليه.' },
    ],
  },
  // quiz-NV-L01-006 — Nursing Regulation, Licensure and Registration
  'q-L01-006-01': {
    vignette: { en: 'A regulator removes an unsafe nurse from practice after investigation.', ar: 'منظم يزيل ممرضة غير آمنة ممارسة بعد تحقيق رسمي شامل.' },
    optionRationales: [
      { en: 'Uniform rules are employer policy, not purpose of statutory regulation.', ar: 'قواعد زي سياسة صاحب عمل، لا غرض تنظيم قانوني أساسي.' },
      { en: 'Regulation protects public even when decisions harm professional income interests.', ar: 'تنظيم يحمي جمهوراً حتى عندما تضر قرارات مصالح دخل مهني.' },
      { en: 'Workforce numbers are planning issue; regulation judges individual fitness safety.', ar: 'أعداد قوى عاملة قضية تخطيط، وتنظيم يحكم صلاحية فرد وسلامته.' },
      { en: 'Correct — protecting the public is primary purpose of nursing regulation.', ar: 'صحيح — حماية جمهور غرض رئيسي لتنظيم تمريض قانوني في بلد.' },
    ],
  },
  'q-L01-006-02': {
    vignette: { en: 'A regulator approves a nursing programme and updates public register.', ar: 'منظم يعتمد برنامج تمريض ويحدث سجلاً عاماً للممارسين المرخصين رسمياً.' },
    optionRationales: [
      { en: 'Hiring managers is employer responsibility, not regulatory authority function legally.', ar: 'توظيف مديرين مسؤولية صاحب عمل، لا وظيفة سلطة تنظيمية قانوناً.' },
      { en: 'Salaries are negotiated employment matters outside regulator statutory role entirely.', ar: 'رواتب مسائل توظيف متفاوض عليها خارج دور منظم قانوني كلياً.' },
      { en: 'Correct — approving education programmes and maintaining register are regulator roles.', ar: 'صحيح — اعتماد برامج تعليم وحفظ سجل أدوار منظم قانوني أساسية.' },
      { en: 'Hospital design belongs architects and health system planners, not regulator.', ar: 'تصميم مستشفى يخص معماريين ومخططي نظام صحي، لا منظم تمريض.' },
    ],
  },
  'q-L01-006-03': {
    vignette: { en: 'Her licence requires supervision, but rota schedules her alone tonight.', ar: 'ترخيصها يتطلب إشرافاً، لكن جدول يجدولها وحدها الليلة في جناح.' },
    optionRationales: [
      { en: 'Unsupervised work breaches licence condition and hides risk from employer.', ar: 'عمل دون إشراف ينتهك شرط ترخيص ويخفي خطراً عن صاحب عمل.' },
      { en: 'Conditions are legally binding safety limits, not mere administrative paperwork.', ar: 'شروط حدود سلامة ملزمة قانوناً، لا مجرد أوراق إدارية شكلية.' },
      { en: 'Correct — follow condition and tell employer so supervision can be arranged.', ar: 'صحيح — اتبع شرطاً وأخبر صاحب عمل ترتيب إشراف مطلوب قانوناً.' },
      { en: 'Colleague signing falsifies record and implicates both nurses professionally seriously.', ar: 'توقيع زميلة يزور سجلاً ويورط ممرضتين مهنياً بصورة خطيرة جداً.' },
    ],
  },
  'q-L01-006-04': {
    vignette: { en: 'Fitness panel considers nurse health, honesty and clinical competence together.', ar: 'لجنة صلاحية تنظر صحة ممرضة وصدقها وكفاءتها سريرية معاً شاملاً.' },
    optionRationales: [
      { en: 'Examination success alone does not prove current health or character.', ar: 'نجاح امتحان وحده لا يثبت صحة حالية أو شخصية مناسبة.' },
      { en: 'Correct — fitness to practise includes health, character and competence together.', ar: 'صحيح — صلاحية ممارسة تتضمن صحة وشخصية وكفاءة معاً دون انفصال.' },
      { en: 'Long experience cannot offset impairment, dishonesty or unsafe clinical practice.', ar: 'خبرة طويلة لا تعوض ضعفاً أو عدم صدق أو ممارسة غير آمنة.' },
      { en: 'Physical strength is task-specific, not whole fitness to practise judgement.', ar: 'قوة جسدية خاصة مهمة، لا حكم صلاحية ممارسة كامل شامل.' },
    ],
  },
  'q-L01-006-05': {
    vignette: { en: 'A colleague smelling of alcohol makes a medication error on shift.', ar: 'زميل تفوح منه رائحة كحول يرتكب خطأ دواء أثناء نوبة.' },
    optionRationales: [
      { en: 'Correct — ensure patient safety first, then report through proper channel.', ar: 'صحيح — اضمن سلامة مريض أولاً، ثم أبلغ عبر قناة سليمة.' },
      { en: 'Covering error endangers patient and makes team complicit in concealment.', ar: 'تغطية خطأ تهدد مريضاً وتجعل فريقاً شريكاً إخفاء خطير مهنياً.' },
      { en: 'Watching silently leaves impaired practice and patient risk continuing unchecked.', ar: 'مراقبة صامتة تترك ممارسة ضعيفة وخطر مريض مستمرين دون ضبط.' },
      { en: 'Corridor gossip spreads allegation without protecting patient or ensuring assessment.', ar: 'نميمة ممر تنشر ادعاء دون حماية مريض أو ضمان تقييم.' },
    ],
  },
  'q-L01-006-06': {
    vignette: { en: 'Licence renewal approaches; nurse gathers learning record and declarations required.', ar: 'تجديد ترخيص يقترب، وممرضة تجمع سجل تعلم وإقرارات مطلوبة رسمياً.' },
    optionRationales: [
      { en: 'Annual re-examination is not usual renewal requirement for registered nurses.', ar: 'إعادة امتحان سنوية ليست متطلب تجديد معتاد ممرضات مسجلات مهنياً.' },
      { en: 'New degree yearly would be disproportionate and unrelated to currency.', ar: 'شهادة جديدة سنوياً غير متناسبة وغير ذات صلة حداثة ممارسة.' },
      { en: 'Patient letter cannot verify competence, conduct or continuing professional development.', ar: 'خطاب مريض لا يستطيع تحقق كفاءة أو سلوك أو تطوير مهني.' },
      { en: 'Correct — continuing education and declaration of good standing usually renew licence.', ar: 'صحيح — تعليم مستمر وإقرار حسن سيرة عادة يجددان ترخيص ممرضة.' },
    ],
  },
  'q-L01-006-07': {
    vignette: { en: 'Suspended nurse is asked to cover a short-staffed ward shift.', ar: 'ممرضة موقوفة تُطلب تغطية نوبة جناح ناقص طاقم الليلة عاجلاً.' },
    optionRationales: [
      { en: 'Suspension removes legal right to practise; breach is serious offence.', ar: 'إيقاف يزيل حق ممارسة قانوني، وانتهاكه جريمة خطيرة مهنية قانونية.' },
      { en: 'Correct — practising while suspended is legal offence potentially ending practice permanently.', ar: 'صحيح — ممارسة أثناء إيقاف جريمة قانونية قد تنهي ممارسة نهائياً.' },
      { en: 'Short staffing never restores suspended legal right to practise nursing.', ar: 'نقص طاقم لا يستعيد أبداً حق ممارسة تمريض موقوفاً قانونياً.' },
      { en: 'Manager request cannot override regulator suspension or nursing law requirements.', ar: 'طلب مدير لا يستطيع تجاوز إيقاف منظم أو متطلبات قانون تمريض.' },
    ],
  },
  'q-L01-006-08': {
    vignette: { en: 'Complaint is judged against published standards of conduct and competence.', ar: 'شكوى تُحكم مقابل معايير منشورة سلوك وكفاءة مهنية واضحة للجميع.' },
    optionRationales: [
      { en: 'Budgets belong employers and governments, not conduct standards for nurses.', ar: 'ميزانيات تخص أصحاب عمل وحكومات، لا معايير سلوك ممرضات مهنياً.' },
      { en: 'Standards guide practice and judgement; exam difficulty is separate design.', ar: 'معايير توجه ممارسة وحكماً، وصعوبة امتحان تصميم منفصل تماماً عنها.' },
      { en: 'Correct — standards show acceptable practice and allow complaints judged fairly.', ar: 'صحيح — معايير تظهر ممارسة مقبولة وتتيح حكم شكاوى بعدالة واضحة.' },
      { en: 'Reducing nurse numbers is workforce policy, not conduct standard purpose.', ar: 'تقليل أعداد ممرضات سياسة قوى عاملة، لا غرض معيار سلوك.' },
    ],
  },
  'q-L01-006-09': {
    vignette: { en: 'A nurse emigrates and wants to start hospital work immediately abroad.', ar: 'ممرضة تهاجر وتريد بدء عمل مستشفى فوراً خارج بلدها الأصلي.' },
    optionRationales: [
      { en: 'Correct — check recognition and registration requirements before practising in new country.', ar: 'صحيح — افحص متطلبات اعتراف وتسجيل قبل ممارسة ببلد جديد أجنبي.' },
      { en: 'Licences are national or regional, never automatically valid worldwide everywhere.', ar: 'تراخيص وطنية أو إقليمية، لا صالحة تلقائياً عالمياً بكل مكان.' },
      { en: 'Practising before registration is unlawful even if qualification is genuine.', ar: 'ممارسة قبل تسجيل غير قانونية حتى إن كان مؤهل حقيقياً.' },
      { en: 'Registration is personal legal status; colleague cannot obtain it for her.', ar: 'تسجيل حالة قانونية شخصية، وزميلة لا تستطيع الحصول عليه لها.' },
    ],
  },
  'q-L01-006-10': {
    vignette: { en: 'Employer checks public register before offering nurse a clinical post.', ar: 'صاحب عمل يفحص سجلاً عاماً قبل عرض وظيفة سريرية ممرضة.' },
    optionRationales: [
      { en: 'Complaints may affect registration, but register primarily records who may practise.', ar: 'شكاوى قد تؤثر تسجيلاً، لكن سجلاً أساساً يسجل من يمارس.' },
      { en: 'Register covers registrants across employers, not one hospital staff list.', ar: 'سجل يغطي مسجلين عبر أصحاب عمل، لا قائمة طاقم مستشفى.' },
      { en: 'Employers must check register; secrecy would defeat public protection purpose.', ar: 'أصحاب عمل يجب يفحصون سجلاً، وسرية تهزم غرض حماية جمهور.' },
      { en: 'Correct — register publicly records who may practise and under what conditions.', ar: 'صحيح — سجل يسجل علناً من يمارس وبأي شروط قانونية محددة.' },
    ],
  },
  'q-L01-006-11': {
    vignette: { en: 'Investigation letter cites specific standards from her own regulator code.', ar: 'خطاب تحقيق يستشهد معايير محددة مدونة منظمها المهني الخاص بها.' },
    optionRationales: [
      { en: 'Correct — complaints and investigations are judged against her regulator standards.', ar: 'صحيح — شكاوى وتحقيقات تُحكم مقابل معايير منظمها المهني الخاص بها.' },
      { en: 'Regulator standards sit above employer policy; both may apply simultaneously.', ar: 'معايير منظم فوق سياسة صاحب عمل، وكلاهما قد ينطبق متزامناً.' },
      { en: 'Every registrant is accountable to standards, not managers alone professionally.', ar: 'كل مسجلة مساءلة معايير، لا مديرون وحدهم مهنياً في منظمة.' },
      { en: 'Standards differ by country and regulator; local code governs practice.', ar: 'معايير تختلف بلداً ومنظماً، ومدونة محلية تحكم ممارسة ممرضة هناك.' },
    ],
  },
  'q-L01-006-12': {
    vignette: { en: 'Patient sees protected nurse title on badge during admission assessment.', ar: 'مريض يرى لقب ممرضة محمياً شارة أثناء تقييم دخول مستشفى.' },
    optionRationales: [
      { en: 'Title signals registration, not greatest experience on that ward team.', ar: 'لقب يشير تسجيلاً، لا أعظم خبرة فريق جناح ذلك اليوم.' },
      { en: 'Correct — protected title holder is registered and accountable to regulator.', ar: 'صحيح — حاملة لقب محمي مسجلة ومساءلة منظماً مهنياً قانونياً رسمياً.' },
      { en: 'Registration sets minimum standards; humans can still make mistakes unfortunately.', ar: 'تسجيل يضع معايير دنيا، وبشر ما زالوا يرتكبون أخطاء للأسف.' },
      { en: 'Registered nurses work public, private and voluntary sectors alike everywhere.', ar: 'ممرضات مسجلات يعملن قطاعات عامة وخاصة وتطوعية سواء بكل مكان.' },
    ],
  },
  // quiz-NV-L01-007 — Professional Accountability and Responsibility in Nursing
  'q-L01-007-01': {
    vignette: { en: 'Blood pressure falls repeatedly, but nurse never escalates concern to doctor.', ar: 'ضغط دم ينخفض متكرراً، لكن ممرضة لا تصعد قلقاً لطبيب.' },
    optionRationales: [
      { en: 'Correct — failing to escalate deterioration is accountable omission requiring reporting afterwards.', ar: 'صحيح — فشل تصعيد تدهور إغفال مساءل يتطلب إبلاغاً بعد حدوثه.' },
      { en: 'Pharmacy closure is system delay, though nurse still communicates and documents.', ar: 'إغلاق صيدلية تأخير نظام، وإن تواصلت ممرضة ووثقت ما حدث.' },
      { en: 'Refusing untrained task protects patient and recognises competence limits appropriately.', ar: 'رفض مهمة غير مدربة يحمي مريضاً ويعترف حدود كفاءة بصورة مناسبة.' },
      { en: 'Asking help is accountable practice, not omission or failure itself.', ar: 'طلب مساعدة ممارسة مساءلة، لا إغفال أو فشل بحد ذاته.' },
    ],
  },
  'q-L01-007-02': {
    vignette: { en: 'Doctor orders medicine nurse believes unsafe for this particular patient today.', ar: 'طبيب يأمر دواء تعتقد ممرضة غير آمن هذا مريض اليوم.' },
    optionRationales: [
      { en: 'Prescriber responsibility never removes nurse accountability for administering unsafe medicine.', ar: 'مسؤولية واصف لا تزيل أبداً مساءلة ممرضة إعطاء دواء غير آمن.' },
      { en: 'Correct — clarify order, may refuse, accountable for her own action.', ar: 'صحيح — وضح أمراً وقد ترفض، ومساءلة عن فعلها الخاص بها.' },
      { en: 'Altering prescribed amount independently is unauthorised and still potentially unsafe.', ar: 'تغيير كمية موصوفة مستقلاً غير مصرح وما زال محتمل خطورة مريض.' },
      { en: 'Passing unsafe task colleague transfers harm, not professional accountability away.', ar: 'تمرير مهمة غير آمنة زميلة ينقل ضرراً، لا مساءلة مهنية بعيداً.' },
    ],
  },
  'q-L01-007-03': {
    vignette: { en: 'After a fall, nurse completes incident report describing facts clearly.', ar: 'بعد سقوط، ممرضة تكمل تقرير حادث يصف حقائق بوضوح تام.' },
    optionRationales: [
      { en: 'Incident reporting supplements honest disclosure; it never replaces telling patient.', ar: 'إبلاغ حادث يكمل إفصاحاً صادقاً، ولا يستبدل أبداً إخبار مريض.' },
      { en: 'Punitive use silences reporting and prevents system learning from errors.', ar: 'استخدام عقابي يسكت إبلاغاً ويمنع تعلم نظام أخطاء سابقة متكررة.' },
      { en: 'Clinical record remains legal patient account; incident report is separate.', ar: 'سجل سريري يبقى حساب مريض قانونياً، وتقرير حادث منفصل عنه.' },
      { en: 'Correct — record facts for learning and system improvement after incident.', ar: 'صحيح — سجل حقائق تعلماً وتحسين نظام بعد حادث سريري وقع.' },
    ],
  },
  'q-L01-007-04': {
    vignette: { en: 'Nurse is asked perform procedure she has never been trained doing.', ar: 'ممرضة تُطلب إجراء لم تدرب أبداً على أدائه عملياً سابقاً.' },
    optionRationales: [
      { en: 'Secret watching colleague does not create competence or accountable supervision.', ar: 'مراقبة زميلة سراً لا تخلق كفاءة أو إشرافاً مساءلاً رسمياً.' },
      { en: 'Careful hope is not competence; patient bears risk of inexperience.', ar: 'أمل حذر ليس كفاءة، ومريض يتحمل خطر قلة خبرة ممارسة.' },
      { en: 'Correct — state not competent, ask supervision or training before proceeding.', ar: 'صحيح — صرح بعدم كفاءة واطلب إشرافاً أو تدريباً قبل مضي.' },
      { en: 'Refusing discussion leaves staffing problem and patient need unresolved entirely.', ar: 'رفض نقاش يترك مشكلة توظيف وحاجة مريض غير محلولتين كلياً.' },
    ],
  },
  'q-L01-007-05': {
    vignette: { en: 'Wrong amount given, patient currently unaffected, nurse realises error immediately.', ar: 'كمية خاطئة أعطيت، ومريض حالياً غير متأثر، وممرضة تدرك خطأ فوراً.' },
    optionRationales: [
      { en: 'Correct — report, document and monitor patient despite no immediate harm.', ar: 'صحيح — أبلغ ووثق وراقب مريضاً رغم غياب ضرر فوري ظاهر.' },
      { en: 'No harm yet does not erase error or delayed effect risk.', ar: 'غياب ضرر بعد لا يمحو خطأ أو خطر أثر متأخر.' },
      { en: 'Altering record to conceal error is falsification and professional misconduct.', ar: 'تغيير سجل إخفاء خطأ تزوير وسوء سلوك مهني خطير جداً.' },
      { en: 'Waiting passively misses monitoring window and honest disclosure opportunity entirely.', ar: 'انتظار سلبي يفوت نافذة مراقبة وفرصة إفصاح صادق تماماً للمريض.' },
    ],
  },
  'q-L01-007-06': {
    vignette: { en: 'Nurse delegates observations to assistant whose competence she assessed beforehand.', ar: 'ممرضة تفوض ملاحظات مساعدة قيمت كفاءتها قبل تفويض مهمة لها.' },
    optionRationales: [
      { en: 'Registered nurses delegate daily within scope, not managers alone professionally.', ar: 'ممرضات مسجلات يفوضن يومياً ضمن نطاق، لا مديرون وحدهم مهنياً.' },
      { en: 'Assistant answers own actions, but delegation judgement remains nurse accountability.', ar: 'مساعدة تجيب أفعالها، لكن حكم تفويض يبقى مساءلة ممرضة مفوضة.' },
      { en: 'Correct — delegating nurse remains accountable for judgement to delegate task.', ar: 'صحيح — ممرضة مفوضة تبقى مساءلة حكم تفويض مهمة لمساعدة أخرى.' },
      { en: 'Agreement cannot make task outside role, training or competence delegable.', ar: 'اتفاق لا يستطيع جعل مهمة خارج دور أو تدريب قابلة تفويض.' },
    ],
  },
  'q-L01-007-07': {
    vignette: { en: 'After difficult shift, nurse writes structured reflection for supervision discussion.', ar: 'بعد نوبة صعبة، ممرضة تكتب تأملاً منظماً نقاش إشراف مهني.' },
    optionRationales: [
      { en: 'Manager summary replaces nurse own learning and emotional processing entirely.', ar: 'ملخص مدير يستبدل تعلم ممرضة ومعالجتها عاطفية كلياً دون مشاركتها.' },
      { en: 'Mistakes-only list creates shame without strengths, context or change plan.', ar: 'قائمة أخطاء فقط تخلق خجلاً دون نقاط قوة أو سياق أو تغيير.' },
      { en: 'Correct — event, feelings, good and bad, and change structure reflection.', ar: 'صحيح — حدث ومشاعر وجيد وسيئ وتغيير يبنون تأملاً مهنياً منظماً.' },
      { en: 'Hours diary records workload, not learning from clinical experience itself.', ar: 'مذكرة ساعات تسجل عبئاً، لا تعلماً تجربة سريرية نفسها أبداً.' },
    ],
  },
  'q-L01-007-08': {
    vignette: { en: 'Nurse apologises honestly after error and explains what happens next.', ar: 'ممرضة تعتذر بصدق بعد خطأ وتشرح ما يحدث تالياً للمريض.' },
    optionRationales: [
      { en: 'Apology complements documentation; record still legally and clinically required always.', ar: 'اعتذار يكمل توثيقاً، وسجل ما زال مطلوباً قانونياً وسريرياً دائماً.' },
      { en: 'Honest apology may reduce anger but cannot guarantee no complaint.', ar: 'اعتذار صادق قد يقلل غضباً لكنه لا يضمن غياب شكوى.' },
      { en: 'Incident report still feeds system learning after apology to patient.', ar: 'تقرير حادث ما زال يغذي تعلم نظام بعد اعتذار مريض.' },
      { en: 'Correct — honesty valued by patients; apology usually not legal liability admission.', ar: 'صحيح — صدق يقدره مرضى، واعتذار عادة ليس اعتراف مسؤولية قانونية.' },
    ],
  },
  'q-L01-007-09': {
    vignette: { en: 'Nurse follows regulator standards and code of ethics in practice.', ar: 'ممرضة تتبع معايير منظم ومدونة أخلاق ممارستها اليومية مع مرضى.' },
    optionRationales: [
      { en: 'Union fees buy representation, not professional accountability to public standards.', ar: 'رسوم نقابة تشتري تمثيلاً، لا مساءلة مهنية معايير جمهور عامة.' },
      { en: 'Correct — meeting regulator standards and ethics code is professional accountability.', ar: 'صحيح — تلبية معايير منظم ومدونة أخلاق مساءلة مهنية حقيقية للممرضة.' },
      { en: 'Social attendance has no bearing conduct or competence with patients.', ar: 'حضور اجتماعي لا علاقة له سلوكاً أو كفاءة مع مرضى.' },
      { en: 'Uniform colour is employer presentation rule, not accountability to regulator.', ar: 'لون زي قاعدة مظهر صاحب عمل، لا مساءلة منظم مهني.' },
    ],
  },
  'q-L01-007-10': {
    vignette: { en: 'Colleague charts observations never taken during busy night shift repeatedly.', ar: 'زميلة توثق ملاحظات لم تؤخذ أبداً نوبة ليلية مزدحمة متكرراً.' },
    optionRationales: [
      { en: 'Correct — report false documentation through proper channel; record is legal document.', ar: 'صحيح — أبلغ توثيقاً زائفاً قناة سليمة، فسجل وثيقة قانونية رسمية.' },
      { en: 'Quiet correction conceals falsification and leaves pattern unaddressed systemically overall.', ar: 'تصحيح هادئ يخفي تزويراً ويترك نمطاً غير معالج نظامياً إجمالاً.' },
      { en: 'False records endanger any patient and undermine team decisions everywhere.', ar: 'سجلات زائفة تهدد أي مريض وتقوض قرارات فريق بكل مكان.' },
      { en: 'Patient disclosure may follow process, but formal reporting is required action.', ar: 'إفصاح مريض قد يتبع عملية، لكن إبلاغاً رسمياً إجراء مطلوب.' },
    ],
  },
  'q-L01-007-11': {
    vignette: { en: 'Junior nurse raises concern; leader thanks her and acts visibly.', ar: 'ممرضة مبتدئة ترفع قلقاً، وقائدة تشكرها وتتصرف بوضوح أمام فريق.' },
    optionRationales: [
      { en: 'Strict punishment silences reporting and hides risk until harm occurs.', ar: 'عقاب صارم يسكت إبلاغاً ويخفي خطراً حتى يحدث ضرر فعلي.' },
      { en: 'Correct — non-blaming leader response and action create psychological safety speaking up.', ar: 'صحيح — استجابة قائد غير لائمة وتصرف يخلقان سلامة نفسية كلام.' },
      { en: 'Containing concerns shift prevents organisational learning and repeated harm elsewhere.', ar: 'حصر قلق نوبة يمنع تعلماً تنظيمياً وضرراً متكرراً بمكان آخر.' },
      { en: 'Near misses reported early prevent harm; waiting loses learning opportunity.', ar: 'أخطاء وشيكة مبلغة مبكراً تمنع ضرراً، وانتظار يفقد فرصة تعلم.' },
    ],
  },
  'q-L01-007-12': {
    vignette: { en: 'Nurse declines unfamiliar procedure and requests supervised training instead today.', ar: 'ممرضة ترفض إجراء غير مألوف وتطلب تدريباً مشرفاً بدلاً اليوم.' },
    optionRationales: [
      { en: 'Correct — accountability includes recognising and stating limits of own competence.', ar: 'صحيح — مساءلة تتضمن اعترافاً وتصريحاً حدود كفاءة ذاتية مهنية بوضوح.' },
      { en: 'Competent nurses remain answerable decisions, records and escalation choices daily.', ar: 'ممرضات كفؤات يبقين مسؤولات قرارات وسجلات وخيارات تصعيد يومية دائماً.' },
      { en: 'Every registrant accountable regardless seniority, grade or years experience accumulated.', ar: 'كل مسجلة مساءلة بغض أقدمية أو درجة أو سنوات خبرة.' },
      { en: 'Competence includes judgement, communication and knowing limits, not technique alone.', ar: 'كفاءة تتضمن حكماً وتواصلاً ومعرفة حدود، لا تقنية وحدها أبداً.' },
    ],
  },
  // quiz-NV-L01-008 — The Nurse as Patient Advocate
  'q-L01-008-01': {
    vignette: { en: 'Nurse ensures a quiet patient wishes shape his treatment plan.', ar: 'ممرضة تضمن رغبات مريض هادئ تشكل خطة علاجه الصحية فعلاً.' },
    optionRationales: [
      { en: 'Deciding without asking replaces patient voice with professional preference paternalistically.', ar: 'قرار دون سؤال يستبدل صوت مريض تفضيلاً مهنياً أبوياً متسلطاً.' },
      { en: 'Correct — advocacy protects patient rights, wishes and best interests actively.', ar: 'صحيح — مناصرة تحمي حقوق مريض ورغباته ومصالحه الفضلى بنشاط دائم.' },
      { en: 'Family requests may conflict patient wishes; patient remains centre advocacy.', ar: 'طلبات أسرة قد تتعارض رغبات مريض، ومريض يبقى مركز مناصرة.' },
      { en: 'Avoiding colleague conflict can abandon patient when challenge is needed.', ar: 'تجنب نزاع زملاء قد يهجر مريضاً عندما تحدٍ مطلوب مهنياً.' },
    ],
  },
  'q-L01-008-02': {
    vignette: { en: 'Relatives answer every question while patient tries to speak himself.', ar: 'أقارب يجيبون كل سؤال بينما مريض يحاول كلاماً بنفسه شخصياً.' },
    optionRationales: [
      { en: 'Correct — ask patient directly and give him time to answer.', ar: 'صحيح — اسأل مريضاً مباشرة وامنحه وقتاً إجابة بنفسه بهدوء كافٍ.' },
      { en: 'Accepting family answers silences capable patient and distorts assessment information.', ar: 'قبول إجابات أسرة يسكت مريضاً قادراً ويشوه معلومات تقييم سريري.' },
      { en: 'Expelling family is unnecessarily hostile when polite redirection usually works.', ar: 'طرد أسرة عدائي دون ضرورة عندما إعادة توجيه مهذبة تعمل عادة.' },
      { en: 'Documenting cannot speak is false and removes his decision-making voice.', ar: 'توثيق عجز كلام زائف ويزيل صوته صنع قرار علاجي شخصي.' },
    ],
  },
  'q-L01-008-03': {
    vignette: { en: 'Patient nods at discharge instructions in language he barely understands.', ar: 'مريض يومئ تعليمات خروج بلغة بالكاد يفهمها في مستشفى غريب.' },
    optionRationales: [
      { en: 'Correct — arrange professional interpreter so understanding and questions are reliable.', ar: 'صحيح — رتب مترجماً مهنياً ليكون فهم وأسئلة موثوقين فعلاً بأمان.' },
      { en: 'Child relative may mistranslate, filter sensitive content and suffer burden.', ar: 'قريب طفل قد يخطئ ترجمة ويصفي محتوى حساساً ويتحمل عبئاً.' },
      { en: 'Louder speech does not translate meaning or check comprehension safely.', ar: 'كلام أعلى لا يترجم معنى أو يفحص فهماً بأمان أبداً.' },
      { en: 'Nodding often signals politeness, not understanding instructions or consent agreement.', ar: 'إيماء غالباً يشير أدباً، لا فهم تعليمات أو اتفاق موافقة.' },
    ],
  },
  'q-L01-008-04': {
    vignette: { en: 'Unconscious patient previously nominated sister to reflect his wishes legally.', ar: 'مريض فاقد وعي رشح سابقاً أخته عكس رغباته قانونياً عند عجزه.' },
    optionRationales: [
      { en: 'Availability does not create legal authority or knowledge patient wishes.', ar: 'توفر لا يخلق سلطة قانونية أو معرفة رغبات مريض سابقة.' },
      { en: 'Nurse advocates and informs process, but substitute decision maker decides.', ar: 'ممرضة تناصر وتعلم عملية، لكن صانع قرار بديل يقرر قانوناً.' },
      { en: 'Correct — nominated substitute decision maker reflects patient wishes when he cannot decide.', ar: 'صحيح — صانع قرار بديل مرشح يعكس رغبات مريض عند عجزه.' },
      { en: 'Seniority gives clinical expertise, not authority override patient nominated representative.', ar: 'أقدمية تعطي خبرة سريرية، لا سلطة تجاوز ممثل مريض مرشح.' },
    ],
  },
  'q-L01-008-05': {
    vignette: { en: 'Student nurse notices patient cannot understand consent discussion without interpreter.', ar: 'طالبة تمريض تلاحظ مريضاً لا يفهم نقاش موافقة دون مترجم.' },
    optionRationales: [
      { en: 'Correct — asking interpreter when patient does not understand is student advocacy.', ar: 'صحيح — طلب مترجم عندما لا يفهم مريض مناصرة طالبة تمريض.' },
      { en: 'Prescribing exceeds student scope and legal authority in clinical setting.', ar: 'وصف يتجاوز نطاق طالبة وسلطة قانونية بيئة سريرية في مستشفى.' },
      { en: 'Ward policy change needs governance process beyond student authority alone.', ar: 'تغيير سياسة جناح يحتاج عملية حوكمة تتجاوز سلطة طالبة وحدها.' },
      { en: 'Discharge authorisation requires accountable registered and medical team assessment process.', ar: 'تصريح خروج يتطلب عملية تقييم فريق مسجل وطبي مسؤول كاملة.' },
    ],
  },
  'q-L01-008-06': {
    vignette: { en: 'Serious diagnosis is disclosed in busy corridor within strangers hearing.', ar: 'تشخيص خطير يُفصح ممر مزدحم بسماع غرباء حول مريض مصدوم.' },
    optionRationales: [
      { en: 'Doctor choice place does not erase dignity and confidentiality duties.', ar: 'اختيار طبيب مكاناً لا يمحو واجبات كرامة وسرية نحو مريض.' },
      { en: 'Faster discharge avoids conversation patient needs understand diagnosis and options.', ar: 'خروج أسرع يتجنب حديثاً يحتاجه مريض فهم تشخيص وخيارات علاج.' },
      { en: 'Written summary helps later but cannot restore privacy already breached.', ar: 'ملخص مكتوب يساعد لاحقاً لكنه لا يستعيد خصوصية منتهكة أصلاً.' },
      { en: 'Correct — advocate private space and chance to ask questions calmly.', ar: 'صحيح — ناصر مساحة خاصة وفرصة طرح أسئلة بهدوء وكرامة كاملة.' },
    ],
  },
  'q-L01-008-07': {
    vignette: { en: 'Nurse raises repeated unsafe staffing with dates, incidents and request.', ar: 'ممرضة ترفع توظيفاً غير آمن متكرراً بتواريخ وحوادث وطلب محدد.' },
    optionRationales: [
      { en: 'Anonymous-only reporting weakens follow-up, credibility and accountability for response.', ar: 'إبلاغ مجهول فقط يضعف متابعة ومصداقية ومساءلة استجابة إدارة معنية.' },
      { en: 'Corridor complaints vent frustration without reaching decision makers or record.', ar: 'شكاوى ممر تنفس إحباطاً دون وصول صناع قرار أو سجل.' },
      { en: 'Waiting harm converts preventable risk into injured patient before action.', ar: 'انتظار ضرر يحول خطراً قابلاً وقاية مريضاً مصاباً قبل تصرف.' },
      { en: 'Correct — state concern, evidence and request; record response received afterwards.', ar: 'صحيح — اذكر قلقاً ودليلاً وطلباً، وسجل استجابة متلقاة بعدها رسمياً.' },
    ],
  },
  'q-L01-008-08': {
    vignette: { en: 'Broken hoist forces manual lifting of many dependent ward patients daily.', ar: 'رافعة معطلة تفرض رفعاً يدوياً مرضى جناح معتمدين كثيرين يومياً خطيراً.' },
    optionRationales: [
      { en: 'Colleague manner complaint is interpersonal, not group patient safety advocacy.', ar: 'شكوى أسلوب زميلة بين شخصية، لا مناصرة سلامة مرضى مجموعة.' },
      { en: 'Correct — raising missing working hoist addresses system risk affecting many patients.', ar: 'صحيح — رفع غياب رافعة عاملة يعالج خطر نظام يؤثر مرضى كثيرين.' },
      { en: 'Refusing team work may harm patients without fixing system cause.', ar: 'رفض عمل فريق قد يضر مرضى دون إصلاح سبب نظام.' },
      { en: 'Shift pattern preference is staff interest, not patient group advocacy.', ar: 'تفضيل نمط نوبة مصلحة طاقم، لا مناصرة مجموعة مرضى متأثرين.' },
    ],
  },
  'q-L01-008-09': {
    vignette: { en: 'Unconscious bleeding patient arrives, wishes and family unknown to team.', ar: 'مريض نازف فاقد وعي يصل، ورغباته وأسرته مجهولة لفريق علاج.' },
    optionRationales: [
      { en: 'Loudest relative has no automatic authority over emergency best-interest treatment.', ar: 'قريب أعلى صوتاً لا سلطة تلقائية له علاج طارئ مصلحة فضلى.' },
      { en: 'Waiting family decision while bleeding risks death or irreversible harm.', ar: 'انتظار قرار أسرة أثناء نزيف يخاطر بموت أو ضرر لا يعكس.' },
      { en: 'Correct — treat in patient best interest emergency, discuss afterwards with family.', ar: 'صحيح — عالج مصلحة مريض فضلى طارئاً، وناقش أسرة بعدها لاحقاً.' },
      { en: 'Absence directive does not require withholding life-saving emergency treatment legally.', ar: 'غياب توجيه لا يتطلب حجب علاج طارئ منقذ حياة قانوناً.' },
    ],
  },
  'q-L01-008-10': {
    vignette: { en: 'Nurse informs manager before challenging unsafe discharge plan for patient.', ar: 'ممرضة تعلم مديرة قبل تحد خطة خروج غير آمنة لمريض.' },
    optionRationales: [
      { en: 'Support cannot guarantee patient agreement with advocacy position taken professionally.', ar: 'دعم لا يستطيع ضمان اتفاق مريض موقف مناصرة متخذ مهنياً.' },
      { en: 'Informing manager shares support; individual professional responsibility remains with nurse.', ar: 'إعلام مديرة يشارك دعماً، ومسؤولية مهنية فردية تبقى ممرضة نفسها.' },
      { en: 'Documentation still required concern, evidence, escalation and response received formally.', ar: 'توثيق ما زال مطلوباً قلقاً ودليلاً وتصعيداً واستجابة متلقاة رسمياً.' },
      { en: 'Correct — support reduces isolation and makes escalation likelier to succeed.', ar: 'صحيح — دعم يقلل عزلة ويجعل تصعيداً أرجح نجاحاً في منظمة.' },
    ],
  },
  'q-L01-008-11': {
    vignette: { en: 'Patient cannot afford food needed recovery after discharge home alone.', ar: 'مريض لا يستطيع شراء غذاء مطلوب تعافياً بعد خروج منزلاً وحده.' },
    optionRationales: [
      { en: 'Nutrition and poverty directly affect healing, readmission and treatment success.', ar: 'تغذية وفقر يؤثران مباشرة شفاءً وإعادة دخول ونجاح علاج مريض.' },
      { en: 'Bringing home food assumes money, storage, cooking ability he lacks.', ar: 'إحضار غذاء منزل يفترض مالاً وتخزيناً وقدرة طبخ يفتقرها أصلاً.' },
      { en: 'Correct — involve social worker or financial service, document need clearly.', ar: 'صحيح — أشرك أخصائياً اجتماعياً أو خدمة مالية ووثق حاجة بوضوح.' },
      { en: 'Eating less worsens malnutrition and undermines recovery plan prescribed clinically.', ar: 'أكل أقل يسيء سوء تغذية ويقوض خطة تعافٍ موصوفة سريرياً.' },
    ],
  },
  'q-L01-008-12': {
    vignette: { en: 'Nurse amplifies patient own words in ward round discussion today.', ar: 'ممرضة تضخم كلمات مريض نفسه نقاش جولة جناح اليوم أمام فريق.' },
    optionRationales: [
      { en: 'Choosing treatment for patient is paternalism, not advocacy protecting voice.', ar: 'اختيار علاج لمريض أبوية، لا مناصرة تحمي صوته وحقوقه الشخصية.' },
      { en: 'Correct — advocacy ensures patient voice heard rather than replacing it.', ar: 'صحيح — مناصرة تضمن سماع صوت مريض بدل استبداله برأي ممرضة.' },
      { en: 'Speaking patients also face power imbalance and need advocacy support.', ar: 'مرضى متكلمون أيضاً يواجهون اختلال سلطة ويحتاجون دعم مناصرة مهنية.' },
      { en: 'Everyday advocacy often succeeds conversation without formal complaint process needed.', ar: 'مناصرة يومية غالباً تنجح حديثاً دون عملية شكوى رسمية مطلوبة.' },
    ],
  },
  // quiz-NV-L01-009 — Professional Identity Formation in Nursing
  'q-L01-009-01': {
    vignette: { en: 'Off duty, a nurse still thinks and acts through nursing values.', ar: 'خارج عمل، ممرضة ما زالت تفكر وتتصرف عبر قيم تمريضية راسخة.' },
    optionRationales: [
      { en: 'Salary grade is employment band, not internal sense being nurse.', ar: 'درجة راتب نطاق توظيف، لا إحساس داخلي كونها ممرضة مهنياً.' },
      { en: 'Uniform signals role externally; identity guides behaviour without it too.', ar: 'زي يشير دوراً خارجياً، وهوية توجه سلوكاً دونه أيضاً في حياة.' },
      { en: 'Badge title labels job; values, knowledge and experience form identity.', ar: 'لقب شارة يسمي وظيفة، وقيم ومعرفة وخبرة تشكل هوية مهنية.' },
      { en: 'Correct — internal sense being nurse shaped values, knowledge and experience.', ar: 'صحيح — إحساس داخلي كونها ممرضة تشكله قيم ومعرفة وخبرة متراكمة.' },
    ],
  },
  'q-L01-009-02': {
    vignette: { en: 'New nurse watches senior colleagues handle conflict, error and compassion daily.', ar: 'ممرضة جديدة تراقب زميلات كبيرات يدبرن نزاعاً وخطأ ورحمة يومياً.' },
    optionRationales: [
      { en: 'Hospital logo is branding, not lived lesson professional behaviour daily.', ar: 'شعار مستشفى علامة تجارية، لا درس معيش سلوك مهني يومي.' },
      { en: 'Reading code once gives rules; daily modelling tests values practically.', ar: 'قراءة مدونة مرة تعطي قواعد، ونمذجة يومية تختبر قيماً عملياً.' },
      { en: 'Correct — role models and daily unit experience shape first-year identity most.', ar: 'صحيح — قدوات وخبرة وحدة يومية تشكل هوية سنة أولى أكثر.' },
      { en: 'Car park size has no meaningful influence professional identity formation.', ar: 'حجم موقف سيارات لا تأثير ذا معنى تكوين هوية مهنية.' },
    ],
  },
  'q-L01-009-03': {
    vignette: { en: 'Newcomer learns unwritten rules about handover, hierarchy and asking help.', ar: 'وافدة جديدة تتعلم قواعد غير مكتوبة تسليم وتسلسل وطلب مساعدة.' },
    optionRationales: [
      { en: 'Correct — socialisation is learning workplace culture, language and unwritten rules.', ar: 'صحيح — تنشئة تعلم ثقافة مكان عمل ولغته وقواعده غير مكتوبة.' },
      { en: 'Anatomy is curriculum knowledge, not absorption into workplace culture itself.', ar: 'تشريح معرفة منهج، لا اندماج ثقافة مكان عمل نفسها اجتماعياً.' },
      { en: 'Licensing exam tests competence threshold, not belonging unit culture daily.', ar: 'امتحان ترخيص يختبر عتبة كفاءة، لا انتماء ثقافة وحدة يومياً.' },
      { en: 'Union membership is optional association, not workplace socialisation process itself.', ar: 'عضوية نقابة ارتباط اختياري، لا عملية تنشئة مكان عمل نفسها.' },
    ],
  },
  'q-L01-009-04': {
    vignette: { en: 'Ward custom skips a safety check evidence and policy require.', ar: 'عادة جناح تتخطى فحص سلامة يتطلبه دليل وسياسة رسمية معتمدة.' },
    optionRationales: [
      { en: 'Correct — follow evidence and policy, raise difference respectfully with team.', ar: 'صحيح — اتبع دليلاً وسياسة وارفع اختلافاً باحترام مع فريق علاج.' },
      { en: 'Copying unsafe custom to fit in endangers patients and identity.', ar: 'نسخ عادة غير آمنة اندماجاً يهدد مرضى وهوية مهنية سليمة.' },
      { en: 'Fastest personal method ignores evidence, policy and team accountability completely.', ar: 'طريقة شخصية أسرع تتجاهل دليلاً وسياسة ومساءلة فريق تماماً دائماً.' },
      { en: 'Anonymous whole-team report escalates before respectful local conversation attempted first.', ar: 'إبلاغ مجهول فريق كامل يصعد قبل محاولة حديث محلي محترم.' },
    ],
  },
  'q-L01-009-05': {
    vignette: { en: 'Nurse knows patient needs advocacy but staffing prevents proper care.', ar: 'ممرضة تعرف مريضاً يحتاج مناصرة لكن توظيفاً يمنع رعاية سليمة.' },
    optionRationales: [
      { en: 'Taste disagreement lacks moral conflict about right patient care action.', ar: 'اختلاف ذوق يفتقر نزاعاً أخلاقياً فعل رعاية مريض صحيح مطلوب.' },
      { en: 'Tiredness after nights is fatigue, not constrained moral action distress.', ar: 'تعب بعد ليالٍ إرهاق، لا ضيق فعل أخلاقي مقيد نظامياً.' },
      { en: 'Correct — moral distress is knowing right action but being prevented taking it.', ar: 'صحيح — ضيق أخلاقي معرفة فعل صحيح ومنع اتخاذه بقيود نظام.' },
      { en: 'Exam nerves are performance anxiety, not conflict values and constraint.', ar: 'توتر امتحان قلق أداء، لا نزاع قيم وقيد ممارسة سريرية.' },
    ],
  },
  'q-L01-009-06': {
    vignette: { en: 'Repeated unsafe discharges leave nurse distressed and unable sleep properly.', ar: 'خروجات غير آمنة متكررة تترك ممرضة مضغوطة عاجزة نوماً سليماً ليلاً.' },
    optionRationales: [
      { en: 'Silence isolates nurse and leaves system cause unchanged for patients.', ar: 'صمت يعزل ممرضة ويترك سبب نظام دون تغيير لمرضى قادمين.' },
      { en: 'Correct — name conflict and use ethics or escalation route for support.', ar: 'صحيح — سم نزاعاً واستخدم طريق أخلاق أو تصعيد دعماً مهنياً.' },
      { en: 'Immediate resignation may sometimes follow, but first seek route addressing conflict.', ar: 'استقالة فورية قد تتبع أحياناً، لكن ابحث أولاً طريقاً يعالج نزاعاً.' },
      { en: 'Confronting family misdirects distress caused by system constraints beyond them.', ar: 'مواجهة أسرة تضلل ضيقاً تسببه قيود نظام خارج سيطرتهم الشخصية.' },
    ],
  },
  'q-L01-009-07': {
    vignette: { en: 'Nurse manages routine caseload reliably and starts teaching junior colleagues.', ar: 'ممرضة تدير عبء حالات روتينياً بموثوقية وتبدأ تعليم زميلات مبتدئات.' },
    optionRationales: [
      { en: 'Constant reassurance every task suggests earlier novice development stage instead.', ar: 'طمأنة ثابتة كل مهمة تشير مرحلة تطور مبتدئة أبكر بدلاً.' },
      { en: 'Correct — reliable routine work and beginning teaching others reflect competent stage.', ar: 'صحيح — عمل روتيني موثوق وبدء تعليم آخرين يعكسان مرحلة كفؤة.' },
      { en: 'Unexplained intuition alone is unsafe and associated later expert pattern recognition.', ar: 'حدس غير مفسر وحده غير آمن ويرتبط تعرف أنماط خبير لاحقاً.' },
      { en: 'Avoiding responsibility contradicts competence, accountability and professional growth expected stage.', ar: 'تجنب مسؤولية يناقض كفاءة ومساءلة ونمواً مهنياً متوقعاً مرحلة تطور.' },
    ],
  },
  'q-L01-009-08': {
    vignette: { en: 'Exhausted nurse remains respectful and honest during chaotic night shift.', ar: 'ممرضة مرهقة تبقى محترمة وصادقة أثناء نوبة ليلية فوضوية مزدحمة.' },
    optionRationales: [
      { en: 'Correct — pressure reveals what nurse actually does when practice difficult.', ar: 'صحيح — ضغط يكشف ما تفعله ممرضة فعلاً عندما ممارسة صعبة.' },
      { en: 'Pressure increases temptation shortcuts; values become more necessary, not less.', ar: 'ضغط يزيد إغراء اختصارات، وقيم تصبح ألزم لا أقل أهمية.' },
      { en: 'Every registrant lives values bedside; managers do not own them.', ar: 'كل مسجلة تعيش قيماً سريرياً، ومديرون لا يملكونها وحدهم مهنياً.' },
      { en: 'Difficult conditions test identity precisely because easy respect proves little.', ar: 'ظروف صعبة تختبر هوية تحديداً لأن احتراماً سهلاً يثبت قليلاً.' },
    ],
  },
  'q-L01-009-09': {
    vignette: { en: 'Nurse seeks specific feedback and records reflection after complex cases.', ar: 'ممرضة تطلب تغذية راجعة محددة وتسجل تأملاً بعد حالات معقدة.' },
    optionRationales: [
      { en: 'Comparing weaker colleagues flatters confidence without identifying growth needs honestly.', ar: 'مقارنة زميلات أضعف تملق ثقة دون تحديد احتياجات نمو بصدق.' },
      { en: 'Avoiding feedback protects feelings briefly while freezing development level indefinitely.', ar: 'تجنب تغذية راجعة يحمي مشاعر مؤقتاً ويجمد مستوى تطور نهائياً.' },
      { en: 'One task forever narrows competence and professional identity over career.', ar: 'مهمة واحدة للأبد تضيق كفاءة وهوية مهنية عبر مسيرة عمل.' },
      { en: 'Correct — seeking feedback and reflective record support professional growth deliberately.', ar: 'صحيح — طلب تغذية راجعة وسجل تأملي يدعمان نمواً مهنياً مقصوداً.' },
    ],
  },
  'q-L01-009-10': {
    vignette: { en: 'Preceptor models calm escalation and explains expectations to new nurse.', ar: 'مشرفة تنمذج تصعيداً هادئاً وتشرح توقعات ممرضة جديدة بوضوح عملي.' },
    optionRationales: [
      { en: 'Licensing exam remains regulator requirement separate workplace preceptorship support role.', ar: 'امتحان ترخيص يبقى متطلب منظم منفصلاً دور دعم إشراف مكان عمل.' },
      { en: 'Paperwork checking is minor beside modelling practice and permission asking.', ar: 'فحص أوراق بسيط بجانب نمذجة ممارسة وإذن سؤال آمن يومياً.' },
      { en: 'Correct — preceptors model behaviour and make expectations explicit for newcomers.', ar: 'صحيح — مشرفات ينمذجن سلوكاً ويجعلن توقعات صريحة وافدات جدد مهنياً.' },
      { en: 'Salary decisions belong employer grading systems, not individual preceptor authority.', ar: 'قرارات راتب تخص أنظمة درجات صاحب عمل، لا سلطة مشرفة فردية.' },
    ],
  },
  'q-L01-009-11': {
    vignette: { en: 'Nurse feels unit shortcuts conflict her values about patient dignity.', ar: 'ممرضة تشعر اختصارات وحدة تتعارض قيمها كرامة مريض أساسية يومياً.' },
    optionRationales: [
      { en: 'Complaining patients burdens them and breaches professional boundaries in care.', ar: 'شكوى لمرضى تثقلهم وتنتهك حدوداً مهنية رعاية سريرية مباشرة لهم.' },
      { en: 'Immediate resignation skips identifying whether conflict can be resolved constructively.', ar: 'استقالة فورية تتخطى تحديد إن أمكن حل نزاع بنائياً محلياً.' },
      { en: 'Adopting unit shortcuts abandons values causing distress in first place.', ar: 'تبني اختصارات وحدة يهجر قيماً تسبب ضيقاً أصلاً في ممارسة.' },
      { en: 'Correct — identify specific conflict, discuss mentor or manager constructively first.', ar: 'صحيح — حدد نزاعاً محدداً وناقش مرشدة أو مديرة بنائياً أولاً.' },
    ],
  },
  'q-L01-009-12': {
    vignette: { en: 'After burnout and specialty change, nurse rebuilds confidence and identity.', ar: 'بعد احتراق وتغيير تخصص، ممرضة تعيد بناء ثقة وهوية مهنية.' },
    optionRationales: [
      { en: 'Graduation begins identity; roles and experience continue reshaping it lifelong.', ar: 'تخرج يبدأ هوية، وأدوار وخبرة تستمر إعادة تشكيلها مدى حياة.' },
      { en: 'Correct — identity keeps developing and can be rebuilt choices and experience.', ar: 'صحيح — هوية تستمر تطوراً ويمكن إعادة بنائها خيارات وخبرة متراكمة.' },
      { en: 'Exam score cannot capture values, relationships or later professional growth.', ar: 'درجة امتحان لا تستطيع التقاط قيم أو علاقات أو نمو لاحق.' },
      { en: 'New roles challenge and expand identity throughout nursing career stages.', ar: 'أدوار جديدة تتحدى وتوسع هوية عبر مراحل مسيرة تمريض مهنية.' },
    ],
  },
  // quiz-NV-L01-010 — Nursing Specialties and Career Pathways
  'q-L01-010-01': {
    vignette: { en: 'Paediatric ward cares children across many different body systems daily.', ar: 'جناح أطفال يرعى أطفالاً عبر أنظمة جسم مختلفة كثيرة يومياً.' },
    optionRationales: [
      { en: 'Shift pattern describes rota, not patient group defining paediatric specialty.', ar: 'نمط نوبة يصف جدولاً، لا مجموعة مرضى تعرف تخصص أطفال.' },
      { en: 'Cardiology or neurology organise body system; paediatrics crosses systems all.', ar: 'قلب أو أعصاب ينظمان نظام جسم، وأطفال يعبر أنظمة كلها.' },
      { en: 'Education or management organise function; paediatrics defined by age group.', ar: 'تعليم أو إدارة ينظمان وظيفة، وأطفال يعرف فئة عمرية محددة.' },
      { en: 'Correct — paediatrics is specialty organised by population, namely children.', ar: 'صحيح — طب أطفال تخصص منظم سكاناً، أي أطفال تحديداً أساساً.' },
    ],
  },
  'q-L01-010-02': {
    vignette: { en: 'Emergency department fills suddenly; nurse sorts sickest patients first rapidly.', ar: 'قسم طوارئ يمتلئ فجأة، وممرضة تفرز أشد مرضى أولاً بسرعة.' },
    optionRationales: [
      { en: 'Discharge planning matters later; immediate sorting saves lives first here.', ar: 'تخطيط خروج يهم لاحقاً، وفرز فوري ينقذ حياة أولاً هنا.' },
      { en: 'Long relationships suit community care more than undifferentiated emergency arrivals.', ar: 'علاقات طويلة تناسب رعاية مجتمع أكثر وصول طوارئ غير مشخص.' },
      { en: 'Correct — triage judgement and prioritising under pressure define emergency nursing strength.', ar: 'صحيح — حكم فرز وترتيب أولويات تحت ضغط يعرفان قوة تمريض طوارئ.' },
      { en: 'Slow routine delays recognition deteriorating patients among crowded waiting area.', ar: 'روتين بطيء يؤخر تعرف مرضى متدهورين بين منطقة انتظار مزدحمة.' },
    ],
  },
  'q-L01-010-03': {
    vignette: { en: 'Small toddler and large adolescent need individually calculated medicine amounts safely.', ar: 'طفل صغير ومراهق كبير يحتاجان كميات دواء محسوبة فردياً بأمان.' },
    optionRationales: [
      { en: 'Weight is recorded precisely because calculation depends upon it clinically.', ar: 'وزن يسجل بدقة لأن حساباً يعتمد عليه سريرياً سلامة طفل.' },
      { en: 'Correct — children vary widely size, so amounts calculated from body weight.', ar: 'صحيح — أطفال يختلفون حجماً واسعاً، فكميات تحسب وزن جسم فردياً.' },
      { en: 'Adults are weighed too; childhood size variation makes calculation essential.', ar: 'بالغون يوزنون أيضاً، وتباين حجم طفولة يجعل حساباً أساسياً سلامة.' },
      { en: 'Weight matters medicines and fluids throughout paediatrics, not surgery alone.', ar: 'وزن يهم أدوية وسوائل عبر طب أطفال، لا جراحة وحدها.' },
    ],
  },
  'q-L01-010-04': {
    vignette: { en: 'Advanced clinician assesses, diagnoses within scope and may prescribe medicines.', ar: 'ممارسة متقدمة تقيم وتشخص ضمن نطاق وقد تصف أدوية قانوناً.' },
    optionRationales: [
      { en: 'Correct — nurse practitioner is an advanced practice nursing role recognised.', ar: 'صحيح — ممارسة تمريض متقدمة دور تمريض ممارسة متقدمة معترف به.' },
      { en: 'Health care assistant supports care under delegation, not advanced practitioner.', ar: 'مساعدة رعاية صحية تدعم رعاية بتفويض، لا ممارسة متقدمة مستقلة.' },
      { en: 'Ward clerk provides administration, not registered advanced nursing practice role.', ar: 'كاتبة جناح تقدم إدارة، لا دور ممارسة تمريض متقدمة مسجلة.' },
      { en: 'Pharmacy technician is separate profession supporting medicines supply and dispensing.', ar: 'فنية صيدلة مهنة منفصلة تدعم إمداد أدوية وصرفها في مستشفى.' },
    ],
  },
  'q-L01-010-05': {
    vignette: { en: 'New graduate chooses first post building broad assessment skills foundation.', ar: 'خريجة جديدة تختار وظيفة أولى تبني مهارات تقييم واسعة أساسية.' },
    optionRationales: [
      { en: 'Correct — solid general foundation before specialising builds transferable assessment skills.', ar: 'صحيح — أساس عام متين قبل تخصص يبني مهارات تقييم قابلة نقل.' },
      { en: 'Prestigious unit immediately may overwhelm without broad clinical foundation first.', ar: 'وحدة مرموقة فوراً قد ترهق دون أساس سريري واسع أولاً.' },
      { en: 'Early masters without practice experience lacks clinical context applying theory.', ar: 'ماجستير مبكر دون خبرة ممارسة يفتقر سياقاً سريرياً تطبيق نظرية.' },
      { en: 'Avoiding feedback freezes confidence and competence at novice level indefinitely.', ar: 'تجنب تغذية راجعة يجمد ثقة وكفاءة مستوى مبتدئة إلى أجل.' },
    ],
  },
  'q-L01-010-06': {
    vignette: { en: 'Nurse is calmest sitting distressed patients, listening without rushing them.', ar: 'ممرضة أهدأ جلوساً مرضى مضغوطين، تستمع دون استعجالهم أبداً إطلاقاً.' },
    optionRationales: [
      { en: 'Theatre demands rapid task focus, sterile technique and limited conversation.', ar: 'غرفة عمليات تتطلب تركيز مهمة سريعاً وتقنية عقيمة وحديثاً محدوداً.' },
      { en: 'Correct — therapeutic communication and calm presence suit mental health nursing.', ar: 'صحيح — تواصل علاجي وحضور هادئ يناسبان تمريض صحة نفسية مجتمعي.' },
      { en: 'Emergency triage rewards rapid sorting under intense time pressure constantly.', ar: 'فرز طوارئ يكافئ فرزاً سريعاً تحت ضغط زمن شديد ثابت.' },
      { en: 'Recovery unit focuses immediate postoperative physiology, speed and technical monitoring.', ar: 'وحدة إفاقة تركز فسيولوجيا بعد عملية وسرعة ومراقبة فنية دقيقة.' },
    ],
  },
  'q-L01-010-07': {
    vignette: { en: 'Applicant for specialty post gathers certificates, reflections and supervisor feedback.', ar: 'متقدمة وظيفة تخصص تجمع شهادات وتأملات وتغذية مشرفة راجعة موثقة.' },
    optionRationales: [
      { en: 'Unrelated years alone do not prove competence this specialty setting.', ar: 'سنوات غير ذات صلة وحدها لا تثبت كفاءة بيئة تخصص.' },
      { en: 'Correct — certificates, relevant courses, reflections and area feedback evidence specialty readiness.', ar: 'صحيح — شهادات ودورات ذات صلة وتأملات وتغذية مجال تثبت جاهزية.' },
      { en: 'Hobbies may show character but not clinical specialty competence evidence.', ar: 'هوايات قد تظهر شخصية لا دليل كفاءة سريرية تخصصية مطلوبة.' },
      { en: 'Shift counts elsewhere lack relevance, quality and assessed competence demonstration.', ar: 'أعداد نوبات بمكان آخر تفتقر صلة وجودة وإظهار كفاءة مقيمة.' },
    ],
  },
  'q-L01-010-08': {
    vignette: { en: 'Nurse weighs night shifts, lifting, commute and childcare before accepting post.', ar: 'ممرضة توازن نوبات ليل ورفعاً وتنقلاً ورعاية أطفال قبل قبول.' },
    optionRationales: [
      { en: 'Reputation cannot compensate unsustainable rota, travel or physical load daily.', ar: 'سمعة لا تستطيع تعويض جدول أو سفر أو حمل جسدي مستحيل.' },
      { en: 'Fast promotion leading burnout is not sustainable career planning overall.', ar: 'ترقية سريعة تقود احتراقاً ليست تخطيط مسيرة مستداماً إجمالاً للمرضة.' },
      { en: 'Salary matters, but health and family costs determine staying power.', ar: 'راتب مهم، لكن كلف صحة وأسرة تحدد قدرة بقاء مهني.' },
      { en: 'Correct — shift pattern, physical load, commute and family needs affect sustainability.', ar: 'صحيح — نمط نوبة وحمل جسدي وتنقل واحتياجات أسرة تؤثر استدامة.' },
    ],
  },
  'q-L01-010-09': {
    vignette: { en: 'Community nurse moves acute ward, bringing assessment and communication skills.', ar: 'ممرضة مجتمع تنتقل جناحاً حاداً، جالبة مهارات تقييم وتواصل قوية.' },
    optionRationales: [
      { en: 'Core assessment, safety and communication skills transfer across specialty settings.', ar: 'مهارات تقييم وسلامة وتواصل أساسية تنتقل عبر بيئات تخصص مختلفة.' },
      { en: 'Specialty choices can change as interests, health and opportunities evolve.', ar: 'خيارات تخصص تستطيع تغيراً بتطور اهتمامات وصحة وفرص مهنية متاحة.' },
      { en: 'Correct — most nurses move areas during career and skills transfer.', ar: 'صحيح — معظم ممرضات ينتقلن مجالات أثناء مسيرة ومهارات تنتقل معهن.' },
      { en: 'Staff nurses commonly change specialty; management is not prerequisite movement.', ar: 'ممرضات طاقم عادة يغيرن تخصصاً، وإدارة ليست شرط انتقال مهني.' },
    ],
  },
  'q-L01-010-10': {
    vignette: { en: 'Informatics nurse redesigns electronic record alerts reducing medicine errors hospital-wide.', ar: 'ممرضة معلوماتية تعيد تصميم تنبيهات سجل إلكتروني تقلل أخطاء أدوية.' },
    optionRationales: [
      { en: 'Office location does not erase nursing knowledge shaping clinical systems.', ar: 'موقع مكتب لا يمحو معرفة تمريض تشكل أنظمة سريرية يومية.' },
      { en: 'Direct bedside care is one pathway, not definition being nurse.', ar: 'رعاية سريرية مباشرة طريق واحد، لا تعريف كونها ممرضة مهنياً.' },
      { en: 'Registration status is legal criterion separate informatics role legitimacy itself.', ar: 'حالة تسجيل معيار قانوني منفصل شرعية دور معلوماتية نفسها مهنية.' },
      { en: 'Correct — informatics is legitimate nursing pathway shaping how nurses work.', ar: 'صحيح — معلوماتية طريق تمريض مشروع يشكل كيفية عمل ممرضات يومياً.' },
    ],
  },
  'q-L01-010-11': {
    vignette: { en: 'Nurse chooses course targeting skill gap for desired advanced role.', ar: 'ممرضة تختار دورة تستهدف فجوة مهارة دور متقدم مرغوب مستقبلاً.' },
    optionRationales: [
      { en: 'Correct — qualification without clear use rarely improves practice or prospects.', ar: 'صحيح — مؤهل دون استخدام واضح نادراً يحسن ممارسة أو آفاقاً.' },
      { en: 'Purposeful study develops competence, confidence and career options over time.', ar: 'دراسة هادفة تطور كفاءة وثقة وخيارات مسيرة عبر زمن مهني.' },
      { en: 'Employers value relevant qualifications evidencing assessed specialist knowledge and commitment.', ar: 'أصحاب عمل يقدرون مؤهلات ذات صلة تثبت معرفة متخصصة مقيمة.' },
      { en: 'Short courses can fill precise gaps degrees may not address.', ar: 'دورات قصيرة تستطيع ملء فجوات دقيقة قد لا تعالجها شهادات.' },
    ],
  },
  'q-L01-010-12': {
    vignette: { en: 'Specialty certificate requires experience, examination and periodic renewal to maintain.', ar: 'شهادة تخصص تتطلب خبرة وامتحاناً وتجديداً دورياً حفاظاً عليها مهنياً.' },
    optionRationales: [
      { en: 'Certification requirements vary specialty and jurisdiction; not universally mandatory everywhere.', ar: 'متطلبات شهادة تختلف تخصصاً وولاية، وليست إلزامية عالمياً بكل مكان.' },
      { en: 'Licence remains legal permission practise; certification sits above it additionally.', ar: 'ترخيص يبقى إذن ممارسة قانونياً، وشهادة فوقه إضافياً تخصصاً محدداً.' },
      { en: 'Correct — certification demonstrates verified specialty competence, often experience and examination required.', ar: 'صحيح — شهادة تظهر كفاءة تخصص موثقة، وغالباً خبرة وامتحان مطلوبان.' },
      { en: 'Most certifications expire, requiring continuing competence evidence renewal periodically thereafter.', ar: 'معظم شهادات تنتهي، متطلبة دليل كفاءة مستمرة تجديداً دورياً بعدها.' },
    ],
  },
};
