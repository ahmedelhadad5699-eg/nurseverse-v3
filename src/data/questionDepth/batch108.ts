/**
 * Phase 108 question depth, batch 108 — quiz-NV-L13-034 (Rural and Remote Community Nursing), quiz-NV-L13-035 (Primary Health Care: Principles and the Nurse Role), quiz-NV-L13-036 (Case Management and Care Coordination in the Community), quiz-NV-L13-037 (Health Literacy: Assessing and Supporting Understanding), quiz-NV-L13-038 (Evaluating Community Health Programmes: Outcomes and Quality), quiz-NV-L13-039 (Clinical Integration and Case Synthesis in Community and Public Health Nursing).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH108_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L13-034 — Rural and Remote Community Nursing
  'q-L13-034-01': {
    vignette: { en: 'A lone rural nurse assesses, treats and decides transfers without specialists nearby.', ar: 'ممرضة ريفية وحيدة تقيم وتعالج وتقرر تحويلات دون متخصصين قريبين منها.' },
    optionRationales: [
      { en: 'Rural practice widens scope because backup and supervision are distant.', ar: 'ممارسة ريفية توسع نطاقاً لأن دعماً وإشرافاً بعيدان عن موقعها.' },
      { en: 'Correct — greater autonomy, wider scope and less backup define rural nursing.', ar: 'صحيح — استقلالية أكبر ونطاق أوسع ودعم أقل يعرفون تمريضاً ريفياً.' },
      { en: 'Emergencies still occur and transfer decisions become more complex remotely.', ar: 'طوارئ ما زالت تحدث وقرارات تحويل تصبح أعقد عن بعد.' },
      { en: 'Clinical assessment and treatment dominate; administration is only part of role.', ar: 'تقييم وعلاج سريريان يهيمنان، وإدارة جزء فقط من دورها المهني.' },
    ],
  },
  'q-L13-034-02': {
    vignette: { en: 'A stroke patient faces a long road journey to hospital care.', ar: 'مريض سكتة يواجه رحلة طريق طويلة لرعاية مستشفى متخصص بعيد.' },
    optionRationales: [
      { en: 'Scheduling matters, but minutes also decide eligibility for time-critical treatment.', ar: 'جدولة مهمة، لكن دقائق تقرر أيضاً أهلية علاج حساس زمنياً.' },
      { en: 'Correct — travel time determines whether time-critical treatments remain possible options.', ar: 'صحيح — زمن سفر يحدد إن بقيت علاجات حساسة زمنياً ممكنة.' },
      { en: 'Distance changes treatment feasibility, not prescribed dose calculation for patient.', ar: 'مسافة تغير إمكانية علاج، لا حساب جرعة موصوفة للمريض نفسه.' },
      { en: 'Delayed arrival can close treatment windows and worsen outcomes substantially.', ar: 'وصول متأخر قد يغلق نوافذ علاج ويسيء نتائج بصورة جوهرية.' },
    ],
  },
  'q-L13-034-03': {
    vignette: { en: 'Farmers gather in town on market day, not harvest mornings.', ar: 'مزارعون يجتمعون بلدة يوم سوق، لا صباحات حصاد مزدحمة أبداً.' },
    optionRationales: [
      { en: 'Weekday mornings clash with field work and reduce attendance sharply.', ar: 'صباحات أيام عمل تتعارض عمل حقل وتقلل حضوراً بشدة كبيرة.' },
      { en: 'Correct — market-day outreach outside harvest peaks fits farming life patterns.', ar: 'صحيح — توعية يوم سوق خارج ذروات حصاد تناسب أنماط حياة زراعية.' },
      { en: 'Postal appointments cannot examine, vaccinate or build trust with families.', ar: 'مواعيد بريدية لا تستطيع فحصاً أو تطعيماً أو بناء ثقة أسر.' },
      { en: 'Distant evening clinics add travel burden after exhausting farm workdays.', ar: 'عيادات مسائية بعيدة تضيف عبء سفر بعد أيام زراعة مرهقة.' },
    ],
  },
  'q-L13-034-04': {
    vignette: { en: 'No scanner exists; a nurse must assess abdominal pain carefully.', ar: 'لا ماسح موجود، وممرضة يجب تقيم ألم بطن بعناية فائقة.' },
    optionRationales: [
      { en: 'Typing speed does not distinguish surgical abdomen from benign pain.', ar: 'سرعة كتابة لا تميز بطناً جراحياً من ألم حميد بسيط.' },
      { en: 'Correct — structured history and physical assessment carry diagnosis without imaging.', ar: 'صحيح — تاريخ منظم وتقييم جسدي يحملان تشخيصاً دون تصوير متاح.' },
      { en: 'Billing accuracy is administrative, not a substitute for clinical examination.', ar: 'دقة فوترة إدارية، لا بديل عن فحص سريري دقيق للمريض.' },
      { en: 'Scheduling organises visits but cannot identify red-flag examination findings itself.', ar: 'جدولة تنظم زيارات لكنها لا تحدد نتائج فحص خطيرة نفسها.' },
    ],
  },
  'q-L13-034-05': {
    vignette: { en: 'In a tiny clinic, vaccines and emergency medicines depend on nurse checks.', ar: 'بعيادة صغيرة، لقاحات وأدوية طوارئ تعتمد فحوص ممرضة منتظمة دقيقة.' },
    optionRationales: [
      { en: 'Board decisions sit with governance, not lone clinic nurse daily.', ar: 'قرارات مجلس لدى حوكمة، لا ممرضة عيادة وحيدة يومياً أبداً.' },
      { en: 'Correct — stock, cold chain and emergency medicine availability often rest with nurse.', ar: 'صحيح — مخزون وسلسلة تبريد وتوفر دواء طوارئ غالباً بيد ممرضة.' },
      { en: 'National policy is set centrally, though nurses can advocate upward.', ar: 'سياسة وطنية توضع مركزياً، وإن استطاعت ممرضات مناصرة صعوداً مهنياً.' },
      { en: 'Medical licensing belongs to regulator, never individual rural clinic nurse.', ar: 'ترخيص طبي يخص منظماً، لا ممرضة عيادة ريفية فردية أبداً.' },
    ],
  },
  'q-L13-034-06': {
    vignette: { en: 'Neighbours ask a nurse who attended the sexual health clinic.', ar: 'جيران يسألون ممرضة من حضر عيادة صحة جنسية اليوم محلياً.' },
    optionRationales: [
      { en: 'Open case discussion identifies people instantly in small communities everywhere.', ar: 'نقاش حالات علني يعرف أشخاصاً فوراً بمجتمعات صغيرة في كل مكان.' },
      { en: 'Correct — neither confirm nor deny attendance; never discuss cases publicly.', ar: 'صحيح — لا تؤكد ولا تنف حضوراً، ولا تناقش حالات علناً.' },
      { en: 'Community leaders have no right to individual clinical records whatsoever.', ar: 'قادة مجتمع لا حق لهم بسجلات سريرية فردية إطلاقاً أبداً.' },
      { en: 'Attendance lists can reveal diagnosis by clinic type in villages.', ar: 'قوائم حضور قد تكشف تشخيصاً بنوع عيادة في قرى صغيرة.' },
    ],
  },
  'q-L13-034-07': {
    vignette: { en: 'Family asks whether their very sick father can stay locally.', ar: 'أسرة تسأل إن استطاع أبوهم شديد المرض بقاء محلياً بأمان.' },
    optionRationales: [
      { en: 'Promising full local treatment misleads when surgery or intensive care unavailable.', ar: 'وعد علاج محلي كامل يضلل عندما جراحة أو عناية مركزة غير متاحة.' },
      { en: 'Correct — explain honestly local capability, transfer needs and concrete travel plan.', ar: 'صحيح — اشرح بصدق قدرة محلية واحتياجات تحويل وخطة سفر ملموسة.' },
      { en: 'Silence leaves family unprepared and destroys trust when transfer happens.', ar: 'صمت يترك أسرة غير مستعدة ويدمر ثقة عندما يحدث تحويل.' },
      { en: 'Unexplained referral feels like abandonment and delays family preparation badly.', ar: 'إحالة غير مفسرة تبدو هجراً وتؤخر استعداد أسرة بشدة كبيرة.' },
    ],
  },
  'q-L13-034-08': {
    vignette: { en: 'Video calls freeze repeatedly in a remote mountain village clinic.', ar: 'مكالمات فيديو تتجمد متكرراً بعيادة قرية جبلية نائية بعيدة جداً.' },
    optionRationales: [
      { en: 'Remote areas usually lack specialists, which is why telehealth matters.', ar: 'مناطق نائية عادة تفتقر متخصصين، ولهذا تهم صحة عن بعد.' },
      { en: 'Correct — unreliable connectivity and limited devices are practical telehealth barriers.', ar: 'صحيح — اتصال غير موثوق وأجهزة محدودة عوائق عملية لصحة بعيدة.' },
      { en: 'Privacy can be scarce in shared homes, not excessive there.', ar: 'خصوصية قد تكون نادرة بمنازل مشتركة، لا مفرطة هناك أبداً.' },
      { en: 'Appointment scarcity, not excess, characterises most remote service access problems.', ar: 'ندرة مواعيد، لا فائضها، تميز معظم مشكلات وصول خدمة نائية.' },
    ],
  },
  'q-L13-034-09': {
    vignette: { en: 'A sole nurse feels isolated after difficult night decisions alone.', ar: 'ممرضة وحيدة تشعر عزلة بعد قرارات ليلية صعبة وحدها تماماً.' },
    optionRationales: [
      { en: 'Bigger building does not reduce isolation or clinical decision risk.', ar: 'مبنى أكبر لا يقلل عزلة أو خطر قرار سريري وحيد.' },
      { en: 'Correct — supervision, peer contact and clear escalation pathways support lone nurses.', ar: 'صحيح — إشراف وتواصل أقران ومسارات تصعيد واضحة تدعم ممرضات وحيدات.' },
      { en: 'More paperwork adds burden without advice, backup or emotional support.', ar: 'أوراق أكثر تضيف عبئاً دون نصيحة أو دعم أو مساندة عاطفية.' },
      { en: 'Less training increases risk where scope is already widest locally.', ar: 'تدريب أقل يزيد خطراً حيث نطاق أوسع أصلاً محلياً بكثير.' },
    ],
  },
  'q-L13-034-10': {
    vignette: { en: 'A pregnant woman lives hours away and labours very quickly.', ar: 'امرأة حامل تعيش بعيداً ساعات وتلد بسرعة كبيرة جداً عادة.' },
    optionRationales: [
      { en: 'Easy hospital access removes transport delay waiting homes exist to solve.', ar: 'وصول مستشفى سهل يزيل تأخير مواصلات وجدت بيوت انتظار لحله.' },
      { en: 'Correct — distant women at risk of rapid or complicated birth benefit most.', ar: 'صحيح — نساء بعيدات بخطر ولادة سريعة أو معقدة يستفدن أكثر.' },
      { en: 'Postpartum need varies; waiting homes target pre-birth transport risk mainly.', ar: 'حاجة بعد ولادة تختلف، وبيوت انتظار تستهدف خطر مواصلات قبل ولادة.' },
      { en: 'Home-birth preference alone does not indicate waiting-home admission need clinically.', ar: 'تفضيل ولادة منزلية وحده لا يشير حاجة دخول بيت انتظار.' },
    ],
  },
  'q-L13-034-11': {
    vignette: { en: 'A remote clinic rehearses transfer of a deteriorating child monthly.', ar: 'عيادة نائية تتدرب تحويل طفل متدهور شهرياً مع فريقها الصغير.' },
    optionRationales: [
      { en: 'Reception furniture does not improve resuscitation or transfer speed whatsoever.', ar: 'أثاث استقبال لا يحسن إنعاشاً أو سرعة تحويل إطلاقاً أبداً.' },
      { en: 'Correct — drills, checked emergency kit and written transfer protocol build readiness.', ar: 'صحيح — تدريبات وحقيبة طوارئ مفحوصة وبروتوكول تحويل مكتوب تبني جاهزية.' },
      { en: 'Longer hours without drills or equipment leave crisis response unprepared.', ar: 'ساعات أطول دون تدريبات أو معدات تترك استجابة أزمة غير مستعدة.' },
      { en: 'Leaflets educate but cannot replace practised roles and checked equipment.', ar: 'نشـرات تثقف لكنها لا تستبدل أدواراً متدرباً عليها ومعدات مفحوصة جاهزة.' },
    ],
  },
  'q-L13-034-12': {
    vignette: { en: 'Rural patients arrive later and sicker than urban counterparts repeatedly.', ar: 'مرضى ريفيون يصلون متأخرين وأشد مرضاً من نظرائهم حضريين متكرراً.' },
    optionRationales: [
      { en: 'Distance and workforce shortages usually make rural access worse, not better.', ar: 'مسافة ونقص قوى عاملة عادة يجعلان وصولاً ريفياً أسوأ لا أفضل.' },
      { en: 'Correct — distance and workforce shortages produce worse rural outcomes measurably.', ar: 'صحيح — مسافة ونقص قوى عاملة ينتجان نتائج ريفية أسوأ قياساً.' },
      { en: 'Travel delay demonstrably changes treatment windows, attendance and outcomes overall.', ar: 'تأخير سفر يغير بوضوح نوافذ علاج وحضوراً ونتائج إجمالاً للمرضى.' },
      { en: 'Wide scope and autonomy demand additional rural-specific skills and support.', ar: 'نطاق واسع واستقلالية يتطلبان مهارات ودعماً خاصين بالريف إضافياً دائماً.' },
    ],
  },
  // quiz-NV-L13-035 — Primary Health Care: Principles and the Nurse Role
  'q-L13-035-01': {
    vignette: { en: 'A family uses one clinic first for every new health concern.', ar: 'أسرة تستخدم عيادة واحدة أولاً لكل قلق صحي جديد يظهر.' },
    optionRationales: [
      { en: 'Primary care serves everyone; cheap care for poor people stigmatises.', ar: 'رعاية أولية تخدم الجميع، ورعاية رخيصة لفقراء توصم الناس ظلماً.' },
      { en: 'Correct — first contact coordinating care over time defines primary health care.', ar: 'صحيح — اتصال أول ينسق رعاية عبر زمن يعرف رعاية صحية أولية.' },
      { en: 'Emergency treatment is hospital work; primary care emphasises continuity prevention.', ar: 'علاج طوارئ عمل مستشفى، ورعاية أولية تؤكد استمرارية ووقاية مجتمعية.' },
      { en: 'Building type irrelevant; function, continuity and coordination define service level.', ar: 'نوع مبنى غير مهم، فوظيفة واستمرارية وتنسيق تعرف مستوى خدمة.' },
    ],
  },
  'q-L13-035-02': {
    vignette: { en: 'A district plans services with residents, schools and water authorities.', ar: 'حي يخطط خدمات مع سكان ومدارس وسلطات مياه محلية معاً.' },
    optionRationales: [
      { en: 'Centralised specialists contradict equitable first-contact community-based care principles entirely here.', ar: 'متخصصون مركزيون يناقضون مبادئ رعاية مجتمع عادلة اتصال أول كلياً.' },
      { en: 'Correct — equity, community participation and intersectoral action are Alma-Ata principles.', ar: 'صحيح — عدالة ومشاركة مجتمع وعمل بين قطاعات مبادئ ألما آتا.' },
      { en: 'Fees at point of care can deter poorest from seeking help.', ar: 'رسوم عند رعاية قد تردع أفقر ناس عن طلب مساعدة.' },
      { en: 'Hospital-first planning starves prevention and community services of resources locally.', ar: 'تخطيط مستشفى أولاً يجوع وقاية وخدمات مجتمع موارد محلياً بشدة.' },
    ],
  },
  'q-L13-035-03': {
    vignette: { en: 'A child with fever goes home with clear return advice.', ar: 'طفل محموم يعود منزلاً بنصيحة عودة واضحة لأهله القلقين عليه.' },
    optionRationales: [
      { en: 'Prescription alone leaves family unsure which worsening signs matter most.', ar: 'وصفة وحدها تترك أسرة غير متأكدة أي علامات تدهور تهم.' },
      { en: 'Correct — explaining worsening signs and when to return is safety-netting.', ar: 'صحيح — شرح علامات تدهور ومتى تعود هو شبكة أمان سريرية.' },
      { en: 'Routine yearly review is far too late for evolving illness.', ar: 'مراجعة سنوية روتينية متأخرة جداً لمرض متطور عند طفل صغير.' },
      { en: 'Referring everyone overwhelms hospitals and abandons primary care assessment role.', ar: 'إحالة الجميع ترهق مستشفيات وتهجر دور تقييم رعاية أولية الأساسي.' },
    ],
  },
  'q-L13-035-04': {
    vignette: { en: 'A man returns repeatedly with pain despite repeated identical prescriptions.', ar: 'رجل يعود متكرراً بألم رغم وصفات متماثلة متكررة دون تحسن.' },
    optionRationales: [
      { en: 'Repeating failed prescription ignores why symptoms persist or treatment fails.', ar: 'تكرار وصفة فاشلة يتجاهل سبب استمرار أعراض أو فشل علاج.' },
      { en: 'Correct — review whole picture, social context and unmet need first.', ar: 'صحيح — راجع صورة كاملة وسياقاً اجتماعياً وحاجة غير ملباة أولاً.' },
      { en: 'Labelling frequent attender blames patient and stops diagnostic thinking prematurely.', ar: 'وسم مراجع متكرر يلوم مريضاً ويوقف تفكيراً تشخيصياً قبل أوانه.' },
      { en: 'Removing him abandons unresolved need and likely worsens health outcomes.', ar: 'إزالته تهجر حاجة غير محلولة وترجح إساءة نتائج صحته كثيراً.' },
    ],
  },
  'q-L13-035-05': {
    vignette: { en: 'Nurses run hypertension clinics previously led only by doctors locally.', ar: 'ممرضات يدرن عيادات ضغط قادها أطباء فقط محلياً سابقاً دائماً.' },
    optionRationales: [
      { en: 'Unsupervised task-shifting risks missed complications and unsupported clinical decisions daily.', ar: 'نقل مهام دون إشراف يخاطر بمضاعفات فائتة وقرارات غير مدعومة.' },
      { en: 'Correct — clear protocols, training and supervision make task-shifting safe.', ar: 'صحيح — بروتوكولات واضحة وتدريب وإشراف يجعلون نقل مهام آمناً مهنياً.' },
      { en: 'No records destroy continuity, accountability and safe follow-up of patients.', ar: 'غياب سجلات يدمر استمرارية ومساءلة ومتابعة آمنة للمرضى في العيادة.' },
      { en: 'Permanent doctor absence removes escalation route complex cases still need.', ar: 'غياب أطباء دائم يزيل طريق تصعيد ما زالت حالات معقدة تحتاجه.' },
    ],
  },
  'q-L13-035-06': {
    vignette: { en: 'A referred patient returns with no hospital letter or plan.', ar: 'مريض محال يعود دون خطاب مستشفى أو خطة علاج واضحة.' },
    optionRationales: [
      { en: 'One-way referral leaves primary team blind to findings and follow-up.', ar: 'إحالة باتجاه واحد تترك فريقاً أولياً أعمى نتائج ومتابعة لاحقة.' },
      { en: 'Correct — two-way communication with feedback makes referral systems function safely.', ar: 'صحيح — تواصل باتجاهين مع تغذية راجعة يجعل أنظمة إحالة تعمل بأمان.' },
      { en: 'Large hospital size cannot compensate absent communication between teams involved.', ar: 'حجم مستشفى كبير لا يعوض غياب تواصل بين فرق معنية.' },
      { en: 'Transport helps attendance but not information flow after hospital assessment.', ar: 'مواصلات تساعد حضوراً لا تدفق معلومات بعد تقييم مستشفى متخصص.' },
    ],
  },
  'q-L13-035-07': {
    vignette: { en: 'Countries investing in primary care compare outcomes and spending overall.', ar: 'بلدان تستثمر رعاية أولية تقارن نتائج وإنفاقاً إجمالاً عبر سنوات.' },
    optionRationales: [
      { en: 'Evidence links strong primary care to better, not worse, outcomes.', ar: 'دليل يربط رعاية أولية قوية بنتائج أفضل لا أسوأ أبداً.' },
      { en: 'Correct — better outcomes, lower costs and less inequality accompany strong primary care.', ar: 'صحيح — نتائج أفضل وكلف أقل وعدم مساواة أقل تصاحب رعاية قوية.' },
      { en: 'Good primary care prevents many admissions through early chronic management.', ar: 'رعاية أولية جيدة تمنع دخولات كثيرة بتدبير مزمن مبكر فعال.' },
      { en: 'Prevention is core primary care work, not reduced by strength.', ar: 'وقاية عمل رعاية أولية أساسي، لا تقل بقوتها في النظام.' },
    ],
  },
  'q-L13-035-08': {
    vignette: { en: 'A clinic schedules diabetes reviews, medicines checks and lifestyle support.', ar: 'عيادة تجدول مراجعات سكري وفحوص أدوية ودعم نمط حياة منتظم.' },
    optionRationales: [
      { en: 'Major trauma surgery needs operating theatre, transfusion and intensive support.', ar: 'جراحة إصابات كبرى تحتاج غرفة عمليات ونقل دم ودعماً مكثفاً.' },
      { en: 'Correct — chronic disease review with medicines and lifestyle support fits primary care.', ar: 'صحيح — مراجعة مرض مزمن وأدوية ودعم حياة يناسب رعاية أولية.' },
      { en: 'Coronary bypass is specialist hospital surgery with intensive postoperative care.', ar: 'مجازة تاجية جراحة مستشفى متخصصة برعاية مكثفة بعد عملية جراحية.' },
      { en: 'Neonatal intensive care requires specialist unit, equipment and staffing ratios.', ar: 'عناية حديثي ولادة مكثفة تتطلب وحدة ومعدات ونسب طاقم متخصصة.' },
    ],
  },
  'q-L13-035-09': {
    vignette: { en: 'Managers ask whether residents can actually reach first-contact care promptly.', ar: 'مديرون يسألون إن استطاع سكان وصول رعاية اتصال أول بسرعة.' },
    optionRationales: [
      { en: 'Buildings can exist while staffing, hours or transport block access.', ar: 'مبانٍ قد توجد بينما توظيف أو ساعات أو مواصلات تحجب وصولاً.' },
      { en: 'Correct — regular source of care and timely first contact measure access.', ar: 'صحيح — مصدر رعاية منتظم واتصال أول في وقته يقيسان وصولاً.' },
      { en: 'Salary levels influence recruitment but do not measure patient access.', ar: 'مستويات رواتب تؤثر توظيفاً لكنها لا تقيس وصول مرضى فعلياً.' },
      { en: 'Prescription counts may rise while unmet need remains completely hidden.', ar: 'أعداد وصفات قد ترتفع بينما حاجة غير ملباة مخفية تماماً.' },
    ],
  },
  'q-L13-035-10': {
    vignette: { en: 'A woman sees familiar nurses who know her history well.', ar: 'امرأة ترى ممرضات مألوفات يعرفن تاريخها الصحي جيداً عبر سنوات.' },
    optionRationales: [
      { en: 'Changing clinician each visit forces repetition and fragments accumulated knowledge.', ar: 'تغيير طبيب كل زيارة يفرض تكراراً ويفتت معرفة متراكمة عنها.' },
      { en: 'Correct — consistent team and shared record following person support continuity.', ar: 'صحيح — فريق متسق وسجل مشترك يتبع شخصاً يدعمان استمرارية رعاية.' },
      { en: 'Patient-held notes alone can be lost and lack team access.', ar: 'ملاحظات بيد مريض وحدها قد تفقد وتفتقر وصول فريق كامل.' },
      { en: 'Frequent clinic changes break relationships, records and follow-up plans repeatedly.', ar: 'تغييرات عيادة متكررة تكسر علاقات وسجلات وخطط متابعة مراراً وتكراراً.' },
    ],
  },
  'q-L13-035-11': {
    vignette: { en: 'A man attends for ear pain; nurse checks smoking and immunisations.', ar: 'رجل يحضر ألم أذن، وممرضة تفحص تدخيناً وتطعيمات سابقة له.' },
    optionRationales: [
      { en: 'Separate prevention days miss people who never attend preventive clinics.', ar: 'أيام وقاية منفصلة تفوت أشخاصاً لا يحضرون عيادات وقائية أبداً.' },
      { en: 'Correct — opportunistic immunisation, blood-pressure and smoking checks use every visit.', ar: 'صحيح — فحوص انتهازية تطعيم وضغط وتدخين تستخدم كل زيارة متاحة.' },
      { en: 'Posted leaflets cannot measure pressure or update immunisation status directly.', ar: 'نشـرات بريدية لا تستطيع قياس ضغط أو تحديث حالة تطعيم مباشرة.' },
      { en: 'Waiting for requests misses silent risks patients do not recognise.', ar: 'انتظار طلبات يفوت مخاطر صامتة لا يعرفها مرضى بأنفسهم أصلاً.' },
    ],
  },
  'q-L13-035-12': {
    vignette: { en: 'Chronic disease medicines repeatedly run out at a rural clinic.', ar: 'أدوية أمراض مزمنة تنفد متكرراً بعيادة ريفية صغيرة بعيدة جداً.' },
    optionRationales: [
      { en: 'Substitutions from memory risk unsafe, ineffective or interacting medicine choices.', ar: 'بدائل من ذاكرة تخاطر بخيارات دواء غير آمنة أو غير فعالة.' },
      { en: 'Correct — report gap, manage stock and advocate supply-chain fixes systematically.', ar: 'صحيح — أبلغ فجوة وأدر مخزوناً وناصر إصلاحات سلسلة إمداد منهجياً.' },
      { en: 'Buying abroad shifts cost and quality risk onto poorest patients.', ar: 'شراء خارجاً ينقل كلفة وخطر جودة لأفقر مرضى في المجتمع.' },
      { en: 'Stopping chronic clinics abandons patients whose control depends regular review.', ar: 'إيقاف عيادات مزمنة يهجر مرضى يعتمد ضبطهم مراجعة منتظمة مستمرة.' },
    ],
  },
  // quiz-NV-L13-036 — Case Management and Care Coordination in the Community
  'q-L13-036-01': {
    vignette: { en: 'A frail woman has heart failure, diabetes, admissions and housing problems.', ar: 'امرأة هشة لديها فشل قلب وسكري ودخولات ومشكلات سكن متزامنة.' },
    optionRationales: [
      { en: 'One acute illness in healthy adult needs ordinary episodic care.', ar: 'مرض حاد واحد ببالغ سليم يحتاج رعاية عرضية عادية بسيطة.' },
      { en: 'Correct — multiple conditions, frequent admissions and social complexity need case management.', ar: 'صحيح — حالات متعددة ودخولات متكررة وتعقيد اجتماعي تحتاج إدارة حالة.' },
      { en: 'Managing everyone dilutes coordinator time away from complex patients needing it.', ar: 'إدارة الجميع تخفف وقت منسق بعيداً عن مرضى معقدين يحتاجونه.' },
      { en: 'Need is clinical and social complexity, never insurance status alone.', ar: 'حاجة تعقيد سريري واجتماعي، لا حالة تأمين وحدها أبداً إطلاقاً.' },
    ],
  },
  'q-L13-036-02': {
    vignette: { en: 'Several agencies visit one man without knowing each other plans.', ar: 'وكالات عدة تزور رجلاً دون معرفة خطط بعضها بعضاً أبداً.' },
    optionRationales: [
      { en: 'New clinician each visit fragments knowledge, trust and accountability further.', ar: 'طبيب جديد كل زيارة يفتت معرفة وثقة ومساءلة أكثر فأكثر.' },
      { en: 'Correct — named coordinator, comprehensive plan and active monitoring reduce fragmentation.', ar: 'صحيح — منسق مسمى وخطة شاملة ومراقبة نشطة تقلل تفتت رعاية.' },
      { en: 'Long report nobody acts on does not coordinate daily care.', ar: 'تقرير طويل لا يتصرف بناء عليه أحد لا ينسق رعاية يومية.' },
      { en: 'Annual review misses deterioration and service gaps between long intervals.', ar: 'مراجعة سنوية تفوت تدهوراً وفجوات خدمة بين فترات طويلة جداً.' },
    ],
  },
  'q-L13-036-03': {
    vignette: { en: 'Discharge medicines change, but community team receives no updated list.', ar: 'أدوية خروج تتغير، لكن فريق مجتمع لا يتلقى قائمة محدثة.' },
    optionRationales: [
      { en: 'Routine reviews usually allow checking, unlike rushed handover between settings.', ar: 'مراجعات روتينية عادة تسمح فحصاً، بخلاف تسليم متعجل بين بيئات.' },
      { en: 'Correct — transitions between services lose information, medicines and responsibility most often.', ar: 'صحيح — انتقالات بين خدمات تفقد معلومات وأدوية ومسؤولية غالباً أكثر.' },
      { en: 'Laboratory errors occur, but handover gaps dominate complex patient failures.', ar: 'أخطاء مختبر تحدث، لكن فجوات تسليم تهيمن إخفاقات مرضى معقدين.' },
      { en: 'Annual checks are planned events with time for reconciliation usually.', ar: 'فحوص سنوية أحداث مخططة بوقت مطابقة أدوية عادة كافٍ ومتاح.' },
    ],
  },
  'q-L13-036-04': {
    vignette: { en: 'Soon after discharge, a nurse phones to check medicines and symptoms.', ar: 'قريباً بعد خروج، ممرضة تتصل فحص أدوية وأعراض مريض منزلياً.' },
    optionRationales: [
      { en: 'Billing accuracy is not purpose of early clinical follow-up call.', ar: 'دقة فوترة ليست غرض مكالمة متابعة سريرية مبكرة بعد خروج.' },
      { en: 'Correct — early contact catches missed medicines and unrecognised deterioration before readmission.', ar: 'صحيح — تواصل مبكر يلتقط أدوية فائتة وتدهوراً غير معروف قبل إعادة دخول.' },
      { en: 'Staff absence planning is roster work, not patient follow-up outcome.', ar: 'تخطيط غياب طاقم عمل جداول، لا نتيجة متابعة مريض سريرية.' },
      { en: 'Record duplication may surface, but preventing readmission is main benefit.', ar: 'تكرار سجل قد يظهر، لكن منع إعادة دخول فائدة رئيسية.' },
    ],
  },
  'q-L13-036-05': {
    vignette: { en: 'A man recovering from stroke states what matters most personally.', ar: 'رجل يتعافى سكتة يصرح ما يهمه أكثر شخصياً في حياته.' },
    optionRationales: [
      { en: 'Compliance language centres service orders, not his own life goals.', ar: 'لغة امتثال تمركز أوامر خدمة، لا أهداف حياته الخاصة به.' },
      { en: 'Correct — walking to mosque again by Ramadan is person-owned meaningful goal.', ar: 'صحيح — مشي لمسجد مجدداً بحلول رمضان هدف ذو معنى يملكه.' },
      { en: 'Treating non-adherence as a fault frames him as problem rather than partner planning.', ar: 'تصحيح عدم التزام يؤطره مشكلة لا شريكاً بتخطيط رعايته الصحية.' },
      { en: 'Family supervision may help, but it is not his goal.', ar: 'إشراف أسرة قد يساعد، لكنه ليس هدفه الشخصي المعلن أبداً.' },
    ],
  },
  'q-L13-036-06': {
    vignette: { en: 'At discharge, old and new medicine lists differ in several places.', ar: 'عند خروج، قائمتا أدوية قديمة وجديدة تختلفان مواضع عدة مهمة.' },
    optionRationales: [
      { en: 'Printing list without comparison preserves omissions, duplications and interactions silently.', ar: 'طباعة قائمة دون مقارنة تحفظ إغفالات وتكرارات وتفاعلات بصمت خطير.' },
      { en: 'Correct — compare pre-admission, inpatient and discharge medicines; explain every change.', ar: 'صحيح — قارن أدوية قبل دخول وأثناءه وعند خروج واشرح كل تغيير.' },
      { en: 'Stopping everything previous risks withdrawal and loss of needed treatment.', ar: 'إيقاف كل سابق يخاطر بانسحاب وفقدان علاج مطلوب لمريض مزمن.' },
      { en: 'Pharmacy advises, but accountable team must reconcile and explain changes.', ar: 'صيدلية تنصح، لكن فريقاً مسؤولاً يجب يطابق ويشرح تغييرات أدوية.' },
    ],
  },
  'q-L13-036-07': {
    vignette: { en: 'A frail woman living alone is ordered home without support arranged.', ar: 'امرأة هشة تعيش وحدها تؤمر منزلاً دون دعم مرتب لها.' },
    optionRationales: [
      { en: 'Silent obedience makes nurse complicit in foreseeable unsafe discharge harm.', ar: 'طاعة صامتة تجعل ممرضة شريكة بضرر خروج غير آمن متوقع.' },
      { en: 'Correct — document risk, arrange support and escalate unsafe discharge plan.', ar: 'صحيح — وثق خطراً ورتب دعماً وصعد خطة خروج غير آمنة.' },
      { en: 'Care home without consent violates autonomy and legal rights seriously.', ar: 'دار رعاية دون موافقة تنتهك استقلالية وحقوقاً قانونية بشدة كبيرة.' },
      { en: 'Secret indefinite delay hides risk and blocks proper planning discussions.', ar: 'تأخير سري غير محدد يخفي خطراً ويحجب نقاشات تخطيط سليمة.' },
    ],
  },
  'q-L13-036-08': {
    vignette: { en: 'One coordinator carries so many cases she only sends automated messages.', ar: 'منسقة واحدة تحمل حالات كثيرة فترسل رسائل آلية فقط لهم.' },
    optionRationales: [
      { en: 'Regular real contact is exactly what effective coordination requires daily.', ar: 'تواصل حقيقي منتظم هو بالضبط ما يتطلبه تنسيق فعال يومياً.' },
      { en: 'Correct — oversized caseload reducing contact to automation signals box-ticking practice.', ar: 'صحيح — عبء حالات مفرط يقلل تواصلاً لأتمتة يشير ممارسة شكلية.' },
      { en: 'Documented goals support coordination when person helped set them personally.', ar: 'أهداف موثقة تدعم تنسيقاً عندما ساعد شخص وضعها بنفسه شخصياً.' },
      { en: 'Shared plans reduce fragmentation and clarify responsibilities between services involved.', ar: 'خطط مشتركة تقلل تفتتاً وتوضح مسؤوليات بين خدمات معنية بالرعاية.' },
    ],
  },
  'q-L13-036-09': {
    vignette: { en: 'Discharge plan assumes daughter quits work to provide constant care.', ar: 'خطة خروج تفترض ابنة تترك عملاً تقديم رعاية ثابتة لوالدها.' },
    optionRationales: [
      { en: 'Physiotherapy referral supports recovery and usually reduces long-term care burden.', ar: 'إحالة علاج طبيعي تدعم تعافياً وعادة تقلل عبء رعاية طويلاً.' },
      { en: 'Correct — unpaid family care requiring stopping work without support must be challenged.', ar: 'صحيح — رعاية أسرة غير مدفوعة تتطلب ترك عمل دون دعم تُتحدى.' },
      { en: 'Follow-up appointment is ordinary safety measure, not unreasonable family burden.', ar: 'موعد متابعة إجراء سلامة عادي، لا عبء أسرة غير معقول.' },
      { en: 'Medicine review protects patient and carer from errors and interactions.', ar: 'مراجعة أدوية تحمي مريضاً ومقدم رعاية أخطاء وتفاعلات دوائية محتملة.' },
    ],
  },
  'q-L13-036-10': {
    vignette: { en: 'Night nurse opens shared plan during sudden deterioration at home.', ar: 'ممرضة ليلية تفتح خطة مشتركة أثناء تدهور مفاجئ بمنزل مريض.' },
    optionRationales: [
      { en: 'Opening hours alone cannot guide medicines, goals or escalation decisions.', ar: 'ساعات فتح وحدها لا توجه أدوية أو أهدافاً أو قرارات تصعيد.' },
      { en: 'Correct — diagnoses, medicines, goals, responsibilities and escalation triggers are essential.', ar: 'صحيح — تشخيصات وأدوية وأهداف ومسؤوليات ومثيرات تصعيد عناصر أساسية بالخطة.' },
      { en: 'Financial history is private and rarely needed for safe coordination.', ar: 'تاريخ مالي خاص ونادراً مطلوب تنسيقاً آمناً لرعاية مريض معقد.' },
      { en: 'Staff rota changes often and does not define patient care.', ar: 'جدول طاقم يتغير غالباً ولا يعرف رعاية مريض نفسه أبداً.' },
    ],
  },
  'q-L13-036-11': {
    vignette: { en: 'Managers review a year of coordinated care for complex patients.', ar: 'مديرون يراجعون عام رعاية منسقة لمرضى معقدين في المجتمع المحلي.' },
    optionRationales: [
      { en: 'Meeting counts show activity, not whether patients benefited from coordination.', ar: 'أعداد اجتماعات تظهر نشاطاً، لا إن استفاد مرضى تنسيقاً فعلاً.' },
      { en: 'Correct — fewer avoidable admissions and better person-reported outcomes demonstrate effectiveness.', ar: 'صحيح — دخولات قابلة لتجنب أقل ونتائج مبلغة أفضل تظهران فعالية.' },
      { en: 'Longer plans may be unreadable and still fail patients completely.', ar: 'خطط أطول قد تكون غير مقروءة وتفشل مرضى تماماً رغمها.' },
      { en: 'More referrals can mean more fragmentation, not better coordinated care.', ar: 'إحالات أكثر قد تعني تفتتاً أكبر، لا رعاية منسقة أفضل.' },
    ],
  },
  'q-L13-036-12': {
    vignette: { en: 'A woman with dementia refuses home help her family requests.', ar: 'امرأة مصابة بخرف ترفض مساعدة منزلية تطلبها أسرتها القلقة عليها.' },
    optionRationales: [
      { en: 'Overriding without capacity assessment violates autonomy and legal safeguards required.', ar: 'تجاوز دون تقييم أهلية ينتهك استقلالية وضمانات قانونية مطلوبة دائماً.' },
      { en: 'Correct — assess decision-specific capacity, explore refusal, act in best interests lawfully.', ar: 'صحيح — قيم أهلية قرار محدد واستكشف رفضاً وتصرف بمصلحتها قانونياً.' },
      { en: 'Family views inform best interests but do not automatically decide.', ar: 'آراء أسرة تعلم مصلحة فضلى لكنها لا تقرر تلقائياً وحدها.' },
      { en: 'Withdrawing everything abandons needs because one service was refused today.', ar: 'سحب كل شيء يهجر احتياجات لأن خدمة واحدة رُفضت اليوم.' },
    ],
  },
  // quiz-NV-L13-037 — Health Literacy: Assessing and Supporting Understanding
  'q-L13-037-01': {
    vignette: { en: 'A patient compares websites, questions claims and chooses treatment wisely.', ar: 'مريض يقارن مواقع ويشكك ادعاءات ويختار علاجاً بحكمة ووعي صحي.' },
    optionRationales: [
      { en: 'Textbook reading is professional study, not everyday health decision skill.', ar: 'قراءة كتب طبية دراسة مهنية، لا مهارة قرار صحي يومي.' },
      { en: 'Correct — finding, understanding, judging and using health information defines literacy.', ar: 'صحيح — إيجاد معلومات صحية وفهمها والحكم عليها واستخدامها يعرف محو أمية.' },
      { en: 'Graduates can still struggle judging unfamiliar health claims and instructions.', ar: 'خريجون قد يكافحون حكماً ادعاءات وتعليمات صحية غير مألوفة لهم.' },
      { en: 'Language fluency helps access but does not guarantee judging information.', ar: 'طلاقة لغة تساعد وصولاً لكنها لا تضمن حكماً على معلومات.' },
    ],
  },
  'q-L13-037-02': {
    vignette: { en: 'A man nods politely, then takes medicines completely wrong at home.', ar: 'رجل يومئ بأدب، ثم يتناول أدوية خطأ تماماً بمنزله وحده.' },
    optionRationales: [
      { en: 'Low health literacy is common across ages, incomes and education.', ar: 'محو أمية صحية منخفض شائع عبر أعمار ودخول وتعليم مختلف.' },
      { en: 'Correct — shame makes people hide difficulty and rarely admit misunderstanding.', ar: 'صحيح — خجل يجعل ناساً يخفون صعوبة ونادراً يعترفون سوء فهم.' },
      { en: 'Adults managing complex regimens are heavily affected, not only children.', ar: 'بالغون يديرون أنظمة معقدة متأثرون بشدة، لا أطفال فقط أبداً.' },
      { en: 'Education level poorly predicts understanding unfamiliar medical instructions under stress.', ar: 'مستوى تعليم يتنبأ ضعيفاً فهم تعليمات طبية غريبة تحت ضغط.' },
    ],
  },
  'q-L13-037-03': {
    vignette: { en: 'Forms return blank and tablets are taken at wrong times repeatedly.', ar: 'نماذج تعود فارغة وأقراص تؤخذ أوقاتاً خاطئة متكرراً في المنزل.' },
    optionRationales: [
      { en: 'Detailed questions usually show engagement and confidence seeking clarification actively.', ar: 'أسئلة مفصلة عادة تظهر مشاركة وثقة طلب توضيح بنشاط واضح.' },
      { en: 'Correct — incomplete forms and incorrect medicine use are behavioural cues.', ar: 'صحيح — نماذج ناقصة واستخدام دواء خاطئ مؤشرات سلوكية لصعوبة فهم.' },
      { en: 'Bringing family may reflect support, transport or preference, not literacy.', ar: 'إحضار أسرة قد يعكس دعماً أو مواصلات أو تفضيلاً لا أمية.' },
      { en: 'Early arrival shows punctuality or transport timing, not reading difficulty.', ar: 'وصول مبكر يظهر التزام مواعيد أو توقيت مواصلات لا صعوبة قراءة.' },
    ],
  },
  'q-L13-037-04': {
    vignette: { en: 'After inhaler teaching, nurse asks patient to demonstrate tomorrow routine.', ar: 'بعد تعليم بخاخ، ممرضة تطلب مريضاً يعرض روتين غد عملياً.' },
    optionRationales: [
      { en: 'Yes-no understanding questions invite polite yes despite hidden confusion remaining.', ar: 'أسئلة فهم نعم لا تدعو نعم مهذبة رغم ارتباك مخفي.' },
      { en: 'Correct — showing how medicine will be taken tests real comprehension.', ar: 'صحيح — عرض كيفية أخذ دواء يختبر فهماً حقيقياً لدى مريض.' },
      { en: 'Asking if clear produces same polite agreement without demonstrating understanding.', ar: 'سؤال إن كان واضحاً ينتج اتفاقاً مهذباً دون إظهار فهم.' },
      { en: 'Open invitation helps some, but silent patients may still misunderstand.', ar: 'دعوة مفتوحة تساعد بعضهم، لكن مرضى صامتين قد يسيئون فهماً.' },
    ],
  },
  'q-L13-037-05': {
    vignette: { en: 'Discharge nurse limits teaching to essentials patient must remember tonight.', ar: 'ممرضة خروج تحد تعليماً أساسيات يجب يتذكرها مريض الليلة بمنزله.' },
    optionRationales: [
      { en: 'Long lists overload memory, especially when ill, tired or anxious.', ar: 'قوائم طويلة ترهق ذاكرة، خصوصاً عند مرض أو تعب أو قلق.' },
      { en: 'Correct — few key points, most important first, improve recall substantially.', ar: 'صحيح — نقاط أساسية قليلة، أهمها أولاً، تحسن تذكراً بصورة جوهرية.' },
      { en: 'Written-only long lists fail low-literacy patients and bury urgent warnings.', ar: 'قوائم مكتوبة طويلة تفشل مرضى أمية وتدفن تحذيرات عاجلة مهمة.' },
      { en: 'No explanation leaves patient unsafe despite avoiding information overload entirely.', ar: 'غياب شرح يترك مريضاً غير آمن رغم تجنب إرهاق معلومات.' },
    ],
  },
  'q-L13-037-06': {
    vignette: { en: 'A patient who reads little needs wound-care steps at home.', ar: 'مريض يقرأ قليلاً يحتاج خطوات عناية جرح بمنزله يومياً بأمان.' },
    optionRationales: [
      { en: 'Dense multi-page sheets overwhelm and are often discarded unread completely.', ar: 'أوراق كثيفة متعددة صفحات ترهق وغالباً تُرمى دون قراءة تماماً.' },
      { en: 'Correct — single page, pictures and numbered steps remain usable regardless reading.', ar: 'صحيح — صفحة واحدة وصور وخطوات مرقمة تبقى قابلة استخدام بغض قراءة.' },
      { en: 'Web link assumes device, data, navigation skill and reading ability.', ar: 'رابط ويب يفترض جهازاً وبيانات ومهارة تنقل وقدرة قراءة جيدة.' },
      { en: 'Journal article uses professional jargon far beyond patient practical needs.', ar: 'مقال مجلة يستخدم مصطلحات مهنية بعيدة جداً احتياجات مريض عملية.' },
    ],
  },
  'q-L13-037-07': {
    vignette: { en: 'Clinic letters use abbreviations and forms demand complex written answers.', ar: 'خطابات عيادة تستخدم اختصارات ونماذج تتطلب إجابات مكتوبة معقدة طويلة.' },
    optionRationales: [
      { en: 'Plain language reduces system demands and helps every patient understand.', ar: 'لغة بسيطة تقلل مطالب نظام وتساعد كل مريض فهماً أفضل.' },
      { en: 'Correct — complex forms, jargon letters and rushed appointments create literacy barriers.', ar: 'صحيح — نماذج معقدة وخطابات مصطلحات ومواعيد متعجلة تخلق عوائق أمية.' },
      { en: 'Interpreters remove language barriers rather than contributing to misunderstanding problems.', ar: 'مترجمون يزيلون عوائق لغة بدل مساهمة مشكلات سوء فهم صحية.' },
      { en: 'Pictograms support understanding for people who struggle with written text.', ar: 'صور توضيحية تدعم فهم أشخاص يكافحون نصاً مكتوباً في التعليمات.' },
    ],
  },
  'q-L13-037-08': {
    vignette: { en: 'Doctor says pyrexia; patient nods although word means nothing to him.', ar: 'طبيب يقول حمى بمصطلح، ومريض يومئ رغم جهله معناه تماماً.' },
    optionRationales: [
      { en: 'Jargon may be precise professionally, yet still incomprehensible to patients.', ar: 'مصطلحات قد تكون دقيقة مهنياً، لكنها غير مفهومة لمرضى رغمها.' },
      { en: 'Correct — patients rarely interrupt asking meaning, creating false agreement silently.', ar: 'صحيح — مرضى نادراً يقاطعون سؤال معنى، خالقين اتفاقاً زائفاً صامتاً.' },
      { en: 'Apparent time saved returns as errors, calls and repeat visits.', ar: 'وقت موفر ظاهرياً يعود أخطاء ومكالمات وزيارات متكررة لاحقاً دائماً.' },
      { en: 'Law requires understandable consent information, not professional jargon in explanations.', ar: 'قانون يتطلب معلومات موافقة مفهومة، لا مصطلحات مهنية بشروح مرضى.' },
    ],
  },
  'q-L13-037-09': {
    vignette: { en: 'A label uses everyday words naming action, trigger and limit clearly.', ar: 'ملصق يستخدم كلمات يومية تسمي فعلاً ومثيراً وحداً بوضوح تام.' },
    optionRationales: [
      { en: 'Latin abbreviations and pyrexia are classic professional jargon for patients.', ar: 'اختصارات لاتينية وحمى مصطلحات مهنية كلاسيكية غير مفهومة لمرضى كثيرين.' },
      { en: 'Correct — everyday action, trigger and limit wording is plain language.', ar: 'صحيح — صياغة فعل ومثير وحد بكلمات يومية لغة بسيطة واضحة.' },
      { en: 'Commence and regimen are formal words many patients cannot interpret.', ar: 'ابدأ ونظام كلمات رسمية كثير مرضى لا يستطيعون تفسيرها بدقة.' },
      { en: 'Adequate hydration is vague; amount and signs remain unspecified practically.', ar: 'ترطيب كافٍ غامض، فكمية وعلامات تبقى غير محددة عملياً للمريض.' },
    ],
  },
  'q-L13-037-10': {
    vignette: { en: 'Clinic uses plain language and teach-back with every patient routinely.', ar: 'عيادة تستخدم لغة بسيطة وإعادة تعليم كل مريض روتينياً دائماً.' },
    optionRationales: [
      { en: 'Reading tests shame people and miss stress-related misunderstanding in clinic.', ar: 'اختبارات قراءة تخجل ناساً وتفوت سوء فهم مرتبطاً ضغطاً بالعيادة.' },
      { en: 'Correct — plain language and teach-back for everyone avoids singling out.', ar: 'صحيح — لغة بسيطة وإعادة تعليم للجميع يتجنبان تمييز أشخاص بعينهم.' },
      { en: 'Leaflets alone do not check understanding or correct dangerous misunderstandings.', ar: 'نشـرات وحدها لا تفحص فهماً أو تصحح سوء فهم خطيراً.' },
      { en: 'Only simplifying on request misses people hiding difficulty through shame.', ar: 'تبسيط عند طلب فقط يفوت أشخاصاً يخفون صعوبة بسبب خجل.' },
    ],
  },
  'q-L13-037-11': {
    vignette: { en: 'A man cannot read labels but manages medicines alone daily.', ar: 'رجل لا يستطيع قراءة ملصقات لكنه يدير أدوية وحده يومياً.' },
    optionRationales: [
      { en: 'Neighbour dependence risks privacy, availability and another person reading errors.', ar: 'اعتماد جار يخاطر بخصوصية وتوفر وأخطاء قراءة شخص آخر يومياً.' },
      { en: 'Correct — pictograms, organiser, demonstration and consented carer support work without reading.', ar: 'صحيح — صور ومنظم وعرض ودعم مقدم بموافقة تعمل دون قراءة نص.' },
      { en: 'Larger print helps vision problems, not inability to read words.', ar: 'طباعة أكبر تساعد مشكلات نظر، لا عجز قراءة كلمات مكتوبة أصلاً.' },
      { en: 'Different drug still carries label instructions he cannot read safely.', ar: 'دواء مختلف ما زال يحمل تعليمات ملصق لا يقرأها بأمان.' },
    ],
  },
  'q-L13-037-12': {
    vignette: { en: 'Follow-up checks whether patients recall action plan and avoid errors.', ar: 'متابعة تفحص إن تذكر مرضى خطة عمل وتجنبوا أخطاء أدوية.' },
    optionRationales: [
      { en: 'Leaflet counts measure distribution, not comprehension or safer medicine use.', ar: 'أعداد نشرات تقيس توزيعاً، لا فهماً أو استخدام دواء آمناً.' },
      { en: 'Correct — fewer medicine errors and better action-plan recall show intervention worked.', ar: 'صحيح — أخطاء أدوية أقل وتذكر خطة عمل أفضل يظهران نجاح تدخل.' },
      { en: 'Longer consultations may reflect confusion rather than improved understanding achieved.', ar: 'استشارات أطول قد تعكس ارتباكاً لا فهماً محسناً محققاً فعلاً.' },
      { en: 'Satisfaction can coexist with dangerous misunderstanding of medicine instructions daily.', ar: 'رضا قد يتعايش سوء فهم خطيراً تعليمات أدوية يومية بمنزل.' },
    ],
  },
  // quiz-NV-L13-038 — Evaluating Community Health Programmes: Outcomes and Quality
  'q-L13-038-01': {
    vignette: { en: 'A walking programme team plans evaluation before collecting any data.', ar: 'فريق برنامج مشي يخطط تقييماً قبل جمع أي بيانات ميدانية.' },
    optionRationales: [
      { en: 'Collecting everything first produces description without answering a defined question.', ar: 'جمع كل شيء أولاً ينتج وصفاً دون إجابة سؤال محدد.' },
      { en: 'Correct — define evaluation question, indicators and data sources first.', ar: 'صحيح — عرف سؤال تقييم ومؤشرات ومصادر بيانات أولاً قبل جمع.' },
      { en: 'Final report comes after analysis, not before evaluation design exists.', ar: 'تقرير نهائي يأتي بعد تحليل، لا قبل وجود تصميم تقييم.' },
      { en: 'Celebration may follow success, but cannot substitute evaluation planning work.', ar: 'احتفال قد يتبع نجاحاً، لكنه لا يستبدل عمل تخطيط تقييم.' },
    ],
  },
  'q-L13-038-02': {
    vignette: { en: 'After vaccination campaign, proportion of children immunised rises across district.', ar: 'بعد حملة تطعيم، ترتفع نسبة أطفال محصنين عبر حي كامل.' },
    optionRationales: [
      { en: 'Structure means resources and organisation available, not population coverage achieved.', ar: 'بنية تعني موارد وتنظيماً متاحاً، لا تغطية سكان محققة فعلاً.' },
      { en: 'Process counts activities delivered, whereas coverage is resulting population state.', ar: 'عملية تعد أنشطة مقدمة، بينما تغطية حالة سكان ناتجة عنها.' },
      { en: 'Correct — immunisation coverage is an outcome indicator of population change.', ar: 'صحيح — تغطية تحصين مؤشر نتيجة لتغير حالة سكان مستهدفين.' },
      { en: 'Inputs are vaccines, staff and money invested before campaign delivery.', ar: 'مدخلات لقاحات وطاقم ومال مستثمر قبل تقديم حملة للمجتمع المحلي.' },
    ],
  },
  'q-L13-038-03': {
    vignette: { en: 'A programme reports many nurses completed training this year locally.', ar: 'برنامج يبلغ ممرضات كثيرات أكملن تدريباً هذا العام محلياً بنجاح.' },
    optionRationales: [
      { en: 'Training counts resources created, not whether population health improved afterwards.', ar: 'تدريب يعد موارد منشأة، لا إن تحسنت صحة سكان بعده.' },
      { en: 'Correct — nurses trained is structure or input indicator of capacity.', ar: 'صحيح — ممرضات مدربات مؤشر بنية أو مدخل لقدرة خدمة.' },
      { en: 'Mortality impact requires death outcomes, not staff training numbers alone.', ar: 'أثر وفيات يتطلب نتائج موت، لا أعداد تدريب طاقم وحدها.' },
      { en: 'Balancing measures detect unintended harm elsewhere, not workforce capacity created.', ar: 'مقاييس موازنة تكشف ضرراً غير مقصود بمكان آخر، لا قدرة قوى عاملة.' },
    ],
  },
  'q-L13-038-04': {
    vignette: { en: 'Faster clinic appointments create longer waits for home visits elsewhere.', ar: 'مواعيد عيادة أسرع تخلق انتظاراً أطول زيارات منزلية بمكان آخر.' },
    optionRationales: [
      { en: 'Sample size concerns precision, not unintended consequences of improvement work.', ar: 'حجم عينة يخص دقة، لا عواقب غير مقصودة عمل تحسين.' },
      { en: 'Correct — balancing measures detect harm created elsewhere while target improves.', ar: 'صحيح — مقاييس موازنة تكشف ضرراً منشأ بمكان آخر أثناء تحسن هدف.' },
      { en: 'Honest evaluation exposes trade-offs; cosmetic reporting destroys credibility and learning.', ar: 'تقييم صادق يكشف مقايضات، وإبلاغ تجميلي يدمر مصداقية وتعلماً مهنياً.' },
      { en: 'Balancing measures complement outcomes; replacing them hides whether benefit occurred.', ar: 'مقاييس موازنة تكمل نتائج، واستبدالها يخفي إن حدثت فائدة أصلاً.' },
    ],
  },
  'q-L13-038-05': {
    vignette: { en: 'Clinic attendance rises after campaign during seasonal illness peak period.', ar: 'حضور عيادة يرتفع بعد حملة أثناء ذروة مرض موسمي محلي.' },
    optionRationales: [
      { en: 'Before-after designs are often cheap; attribution weakness is main limitation.', ar: 'تصاميم قبل بعد غالباً رخيصة، وضعف نسبة أثر قيد رئيسي.' },
      { en: 'Correct — without comparison, programme effect cannot separate from trends or seasonality.', ar: 'صحيح — دون مقارنة، أثر برنامج لا ينفصل اتجاهات أو موسمية.' },
      { en: 'Data are still required; design weakness is interpreting change causally.', ar: 'بيانات ما زالت مطلوبة، وضعف تصميم تفسير تغيير سببياً بثقة.' },
      { en: 'Bias direction varies; seasonal falls can also mask real benefit.', ar: 'اتجاه تحيز يختلف، وانخفاضات موسمية قد تخفي فائدة حقيقية أيضاً.' },
    ],
  },
  'q-L13-038-06': {
    vignette: { en: 'Health-conscious volunteers flock to screening while high-risk residents stay away.', ar: 'متطوعون واعون صحياً يتدفقون فحصاً بينما سكان عالي خطر يبتعدون.' },
    optionRationales: [
      { en: 'Random allocation reduces selection differences between compared areas or groups.', ar: 'تخصيص عشوائي يقلل فروق اختيار بين مناطق أو مجموعات مقارنة.' },
      { en: 'Correct — motivated volunteers differ from population, creating selection bias in evaluation.', ar: 'صحيح — متطوعون متحفزون يختلفون سكاناً، خالقين تحيز اختيار بالتقييم العلمي.' },
      { en: 'Validated tools reduce measurement error, not who chooses to attend.', ar: 'أدوات معتمدة تقلل خطأ قياس، لا من يختار حضور فحص.' },
      { en: 'Counts with percentages improve transparency, not volunteer selection differences themselves.', ar: 'أعداد مع نسب تحسن شفافية، لا فروق اختيار متطوعين نفسها.' },
    ],
  },
  'q-L13-038-07': {
    vignette: { en: 'Outcomes flat, but sessions were cancelled and staff never trained.', ar: 'نتائج ثابتة، لكن جلسات ألغيت وطاقم لم يدرب أبداً أصلاً.' },
    optionRationales: [
      { en: 'Cost-benefit matters later; first learn whether intervention actually happened.', ar: 'كلفة فائدة تهم لاحقاً، أولاً اعرف إن حدث تدخل فعلاً.' },
      { en: 'Correct — distinguish ineffective programme from one not implemented as intended.', ar: 'صحيح — ميز برنامجاً غير فعال من غير منفذ كما قصد.' },
      { en: 'Setting comparison cannot explain failure when delivery itself never occurred.', ar: 'مقارنة بيئة لا تستطيع تفسير فشل عندما تقديم نفسه لم يحدث.' },
      { en: 'Professional leadership is secondary to fidelity of intended intervention delivery.', ar: 'قيادة مهنية ثانوية إخلاص تقديم تدخل مقصود للمجتمع المستهدف أصلاً.' },
    ],
  },
  'q-L13-038-08': {
    vignette: { en: 'A tiny village programme reports outcomes for very few participants.', ar: 'برنامج قرية صغيرة يبلغ نتائج مشاركين قليلين جداً في العدد.' },
    optionRationales: [
      { en: 'Precise percentage hides instability when denominator is extremely small overall.', ar: 'نسبة دقيقة تخفي عدم استقرار عندما مقام صغير جداً إجمالاً.' },
      { en: 'Correct — counts with indication of uncertainty honestly show small-number limits.', ar: 'صحيح — أعداد مع إشارة عدم يقين تظهر بصدق حدود أعداد صغيرة.' },
      { en: 'Significance alone hides effect size and practical importance for community.', ar: 'دلالة وحدها تخفي حجم أثر وأهمية عملية للمجتمع المحلي المستفيد.' },
      { en: 'Averaging averages distorts groups of different sizes and compounds error.', ar: 'متوسط متوسطات يشوه مجموعات مختلفة أحجام ويضاعف خطأ تحليل نتائج.' },
    ],
  },
  'q-L13-038-09': {
    vignette: { en: 'Residents gave time and data; findings are ready to share.', ar: 'سكان أعطوا وقتاً وبيانات، ونتائج جاهزة مشاركة مع جميع معنيين.' },
    optionRationales: [
      { en: 'Funders matter, but participants deserve findings before external audiences hear.', ar: 'ممولون مهمون، لكن مشاركين يستحقون نتائج قبل سماع جمهور خارجي.' },
      { en: 'Correct — share first with community participants in plain accessible language.', ar: 'صحيح — شارك أولاً مشاركي مجتمع بلغة بسيطة ميسرة مفهومة لهم.' },
      { en: 'Journals are slow and inaccessible to people who contributed data.', ar: 'مجلات بطيئة وغير ميسرة لأشخاص ساهموا بيانات بحث مجتمعي مشترك.' },
      { en: 'Media first can distort findings and betray participant trust badly.', ar: 'إعلام أولاً قد يشوه نتائج ويخون ثقة مشاركين بشدة كبيرة.' },
    ],
  },
  'q-L13-038-10': {
    vignette: { en: 'New forms capture visits previously unrecorded, so activity appears doubled.', ar: 'نماذج جديدة تلتقط زيارات غير مسجلة سابقاً، فنشاط يبدو مضاعفاً.' },
    optionRationales: [
      { en: 'Recording change says nothing directly about programme costs falling overall.', ar: 'تغير تسجيل لا يقول شيئاً مباشراً انخفاض كلف برنامج إجمالاً.' },
      { en: 'Correct — better documentation can falsely suggest care itself improved substantially.', ar: 'صحيح — توثيق أفضل قد يوحي زيفاً رعاية نفسها تحسنت جوهرياً.' },
      { en: 'Staff numbers are separate workforce data, not inferred from records.', ar: 'أعداد طاقم بيانات قوى عاملة منفصلة، لا تستنتج سجلات نشاط.' },
      { en: 'Patient movement requires population data, not improved visit recording alone.', ar: 'حركة مرضى تتطلب بيانات سكان، لا تسجيل زيارات محسناً وحده.' },
    ],
  },
  'q-L13-038-11': {
    vignette: { en: 'Diabetes programme wants proof health status changed, not activity counts.', ar: 'برنامج سكري يريد دليل تغير حالة صحية، لا أعداد نشاط.' },
    optionRationales: [
      { en: 'Posters printed measure output production, not participant health improvement achieved.', ar: 'ملصقات مطبوعة تقيس إنتاج مخرجات، لا تحسن صحة مشاركين محقق.' },
      { en: 'Correct — proportion with controlled long-term glucose marker measures health outcome.', ar: 'صحيح — نسبة ضبط مؤشر سكر طويل أجل تقيس نتيجة صحية.' },
      { en: 'Staff meetings are process activity, however useful for coordination internally.', ar: 'اجتماعات طاقم نشاط عملية، مهما أفادت تنسيقاً داخلياً بين فريق.' },
      { en: 'Opening hours describe access structure, not diabetes control among participants.', ar: 'ساعات فتح تصف بنية وصول، لا ضبط سكري بين مشاركين.' },
    ],
  },
  'q-L13-038-12': {
    vignette: { en: 'Programme reaches fit residents while sickest households never enrol locally.', ar: 'برنامج يصل سكاناً لائقين بينما أسر أشد مرضاً لا تسجل.' },
    optionRationales: [
      { en: 'Reaching easiest people widens inequality and misses greatest health need.', ar: 'وصول أسهل ناس يوسع عدم مساواة ويفوت أعظم حاجة صحية.' },
      { en: 'Correct — coverage equity problem requires changing targeting toward underserved residents.', ar: 'صحيح — مشكلة عدالة تغطية تتطلب تغيير استهداف نحو سكان محرومين.' },
      { en: 'Pattern is real service reach data, not mere statistical error.', ar: 'نمط بيانات وصول خدمة حقيقية، لا مجرد خطأ إحصائي عشوائي.' },
      { en: 'Funding may contribute, but targeting and outreach design must change.', ar: 'تمويل قد يساهم، لكن تصميم استهداف وتوعية يجب يتغير عملياً.' },
    ],
  },
  // quiz-NV-L13-039 — Clinical Integration and Case Synthesis in Community and Public Health Nursing
  'q-L13-039-01': {
    vignette: { en: 'One nurse visits families; another analyses district disease patterns overall.', ar: 'ممرضة تزور أسراً، وأخرى تحلل أنماط مرض حي إجمالاً بانتظام.' },
    optionRationales: [
      { en: 'Both may use same medicines; focus of care distinguishes fields.', ar: 'كلاهما قد يستخدم أدوية نفسها، وتركيز رعاية يميز مجالين مهنيين.' },
      { en: 'Correct — unit of care is individuals and families versus populations.', ar: 'صحيح — وحدة رعاية أفراد وأسر مقابل سكان كاملين في منطقة.' },
      { en: 'Training levels overlap; neither field is simply more qualified overall.', ar: 'مستويات تدريب تتداخل، ولا مجال مؤهل أكثر ببساطة إجمالاً دائماً.' },
      { en: 'Settings overlap too; population focus is deeper distinguishing feature here.', ar: 'بيئات تتداخل أيضاً، وتركيز سكان سمة تمييز أعمق هنا مهنياً.' },
    ],
  },
  'q-L13-039-02': {
    vignette: { en: 'A toddler has lead poisoning from peeling paint at home.', ar: 'طفل صغير لديه تسمم رصاص من طلاء متقشر بمنزله القديم.' },
    optionRationales: [
      { en: 'Treating child alone returns him to source poisoning siblings too.', ar: 'علاج طفل وحده يعيده مصدراً يسمم إخوته أيضاً في منزل.' },
      { en: 'Correct — investigate home source and protect other residents from exposure.', ar: 'صحيح — حقق مصدر منزل واحم سكاناً آخرين تعرض رصاص خطير.' },
      { en: 'Quick discharge without source control guarantees continuing lead exposure daily.', ar: 'خروج سريع دون ضبط مصدر يضمن تعرض رصاص مستمراً يومياً.' },
      { en: 'Unsupported moving advice is unrealistic and leaves hazard for others.', ar: 'نصيحة انتقال غير مدعومة غير واقعية وتترك خطراً لآخرين قادمين.' },
    ],
  },
  'q-L13-039-03': {
    vignette: { en: 'Asthma remains uncontrolled despite prescriptions; inhaler often empty at home.', ar: 'ربو يبقى غير مضبوط رغم وصفات، وبخاخ غالباً فارغ منزلياً.' },
    optionRationales: [
      { en: 'Anxiety matters, but cost and damp housing may drive symptoms.', ar: 'قلق مهم، لكن كلفة وسكناً رطباً قد يدفعان أعراض ربو.' },
      { en: 'Correct — ask inhaler affordability and damp housing before blaming adherence.', ar: 'صحيح — اسأل قدرة شراء بخاخ ورطوبة سكن قبل لوم التزام.' },
      { en: 'Family history explains predisposition, not current uncontrolled symptoms or empty inhaler.', ar: 'تاريخ أسرة يفسر استعداداً، لا أعراضاً حالية غير مضبوطة وبخاخاً فارغاً.' },
      { en: 'Distant occupation history is less immediate than cost and housing.', ar: 'تاريخ مهنة بعيد أقل فورية كلفة وسكن حاليين مؤثرين يومياً.' },
    ],
  },
  'q-L13-039-04': {
    vignette: { en: 'A child safeguarding concern arrives during routine audit work today.', ar: 'قلق حماية طفل يصل أثناء عمل تدقيق روتيني اليوم بالعيادة.' },
    optionRationales: [
      { en: 'Routine audit can wait; immediate child harm risk cannot safely.', ar: 'تدقيق روتيني يستطيع انتظاراً، وخطر أذى طفل فوري لا يستطيع.' },
      { en: 'Correct — immediate safeguarding concern outranks routine quality work under pressure.', ar: 'صحيح — قلق حماية فوري يفوق عمل جودة روتينياً تحت ضغط.' },
      { en: 'Leaflet updates are postponable beside possible serious harm to child.', ar: 'تحديث نشرات قابل تأجيل بجانب أذى خطير محتمل لطفل صغير.' },
      { en: 'Social events never justify delaying urgent child protection action needed.', ar: 'أحداث اجتماعية لا تبرر أبداً تأخير إجراء حماية طفل عاجل.' },
    ],
  },
  'q-L13-039-05': {
    vignette: { en: 'Nurse phones mental health team about deteriorating mood and safety.', ar: 'ممرضة تتصل فريق صحة نفسية مزاج متدهور وسلامة مريضة قلقة.' },
    optionRationales: [
      { en: 'Long history buries urgent concern before listener reaches actual request.', ar: 'تاريخ طويل يدفن قلقاً عاجلاً قبل وصول مستمع طلباً فعلياً.' },
      { en: 'Correct — state worry about mood and safety, ask seen this week.', ar: 'صحيح — اذكر قلق مزاج وسلامة واطلب رؤية هذا الأسبوع تحديداً.' },
      { en: 'Patient request alone gives no risk information for prioritising referral.', ar: 'طلب مريضة وحده لا يعطي معلومات خطر ترتيب أولوية إحالة.' },
      { en: 'Vague assess-and-manage requests are easily deprioritised by busy specialist teams.', ar: 'طلبات قيم وتدبر غامضة سهلة خفض أولوية فرق متخصصة مشغولة.' },
    ],
  },
  'q-L13-039-06': {
    vignette: { en: 'A structured handover moves from concern to clear recommendation quickly.', ar: 'تسليم منظم ينتقل قلقاً لتوصية واضحة بسرعة بين فرق رعاية.' },
    optionRationales: [
      { en: 'Those words rearrange structure and lose assessment plus recommendation steps.', ar: 'تلك كلمات تعيد ترتيب بنية وتفقد خطوتي تقييم وتوصية أساسيتين.' },
      { en: 'Correct — Situation, Background, Assessment, Recommendation is the SBAR structure.', ar: 'صحيح — موقف وخلفية وتقييم وتوصية هي بنية إس بي إيه آر.' },
      { en: 'Safety audit language belongs governance, not structured clinical handover format.', ar: 'لغة تدقيق سلامة تخص حوكمة، لا صيغة تسليم سريري منظم.' },
      { en: 'Service benefit wording does not guide urgent clinical communication sequence.', ar: 'صياغة فائدة خدمة لا توجه تسلسل تواصل سريري عاجل بين فرق.' },
    ],
  },
  'q-L13-039-07': {
    vignette: { en: 'Weeks pass; nobody knows whether referred patient was ever seen.', ar: 'أسابيع تمر، ولا أحد يعرف إن رُئي مريض محال أبداً.' },
    optionRationales: [
      { en: 'Sending form starts referral; lost forms and appointments remain possible.', ar: 'إرسال نموذج يبدأ إحالة، ونماذج ومواعيد مفقودة تبقى ممكنة دائماً.' },
      { en: 'Correct — confirm receipt, attendance and known outcome to close loop.', ar: 'صحيح — أكد استلاماً وحضوراً ونتيجة معروفة إغلاق حلقة إحالة كاملة.' },
      { en: 'Telling family does not verify service received or acted referral.', ar: 'إخبار أسرة لا يتحقق خدمة استلمت أو تصرفت بناء إحالة.' },
      { en: 'Filing copy proves paperwork kept, not patient seen or outcome.', ar: 'حفظ نسخة يثبت أوراقاً محفوظة، لا مريضاً مرئياً أو نتيجة.' },
    ],
  },
  'q-L13-039-08': {
    vignette: { en: 'Several neighbours in one building develop same waterborne illness simultaneously.', ar: 'جيران عدة بمبنى واحد يصابون مرضاً منقولاً ماء نفسه متزامناً.' },
    optionRationales: [
      { en: 'Single complaint needs response but not population source investigation usually.', ar: 'شكوى واحدة تحتاج استجابة لا تحقيق مصدر سكان عادة أبداً.' },
      { en: 'Correct — cluster in one building suggests shared environmental source requiring investigation.', ar: 'صحيح — تجمع بمبنى واحد يشير مصدراً بيئياً مشتركاً يتطلب تحقيقاً.' },
      { en: 'One missed appointment is individual follow-up, not outbreak pattern evidence.', ar: 'موعد فائت واحد متابعة فردية، لا دليل نمط تفشٍ وبائي.' },
      { en: 'Late prescription is service issue unless pattern affects many patients.', ar: 'وصفة متأخرة قضية خدمة إلا نمطاً يؤثر مرضى كثيرين معاً.' },
    ],
  },
  'q-L13-039-09': {
    vignette: { en: 'Next nurse reads exactly what warning advice patient received yesterday.', ar: 'ممرضة تالية تقرأ بالضبط نصيحة تحذير تلقاها مريض أمس منزلياً.' },
    optionRationales: [
      { en: 'File filling is bureaucracy; consistency and misunderstanding detection are purposes.', ar: 'ملء ملف بيروقراطية، واتساق وكشف سوء فهم غرضان حقيقيان للتوثيق.' },
      { en: 'Correct — recorded advice lets next clinician reinforce message and detect misunderstanding.', ar: 'صحيح — نصيحة مسجلة تتيح طبيباً تالياً تعزيز رسالة وكشف سوء فهم.' },
      { en: 'Legal defence is secondary benefit, not main clinical communication reason.', ar: 'دفاع قانوني فائدة ثانوية، لا سبب تواصل سريري رئيسي للتوثيق.' },
      { en: 'Advice record complements care plan; it cannot replace responsibilities overall.', ar: 'سجل نصيحة يكمل خطة رعاية، ولا يستطيع استبدال مسؤوليات إجمالاً.' },
    ],
  },
  'q-L13-039-10': {
    vignette: { en: 'Visit list exceeds available nurse hours after sickness absence today.', ar: 'قائمة زيارات تتجاوز ساعات ممرضة متاحة بعد غياب مرضي اليوم.' },
    optionRationales: [
      { en: 'List order ignores clinical risk; urgent patients may sit last.', ar: 'ترتيب قائمة يتجاهل خطراً سريرياً، ومرضى عاجلون قد يكونون أخيراً.' },
      { en: 'Correct — triage by risk, arrange alternatives, document trade-off honestly.', ar: 'صحيح — افرز بخطر ورتب بدائل ووثق مقايضة بصدق مهني كامل.' },
      { en: 'Cancelling all abandons urgent needs alongside routine visits unnecessarily today.', ar: 'إلغاء الكل يهجر احتياجات عاجلة بجانب زيارات روتينية دون ضرورة.' },
      { en: 'Silent unpaid overtime hides unsafe staffing and burns out nurse.', ar: 'عمل إضافي صامت غير مدفوع يخفي توظيفاً غير آمن ويرهق ممرضة.' },
    ],
  },
  'q-L13-039-11': {
    vignette: { en: 'Treating asthma patient reveals damp housing affecting whole street repeatedly.', ar: 'علاج مريض ربو يكشف سكناً رطباً يؤثر شارعاً كاملاً متكرراً.' },
    optionRationales: [
      { en: 'Individual-only care repeats cases while shared cause remains untouched locally.', ar: 'رعاية فردية فقط تكرر حالات بينما سبب مشترك يبقى دون مساس.' },
      { en: 'Statistics alone abandon suffering person needing treatment and support today.', ar: 'إحصاءات وحدها تهجر شخصاً يعاني يحتاج علاجاً ودعماً اليوم فوراً.' },
      { en: 'Correct — treat person and act on pattern that produced case.', ar: 'صحيح — عالج شخصاً وتصرف نمطاً أنتج حالة مرضية هذه أصلاً.' },
      { en: 'Hospital referral cannot fix housing, prevention or community pattern causes.', ar: 'إحالة مستشفى لا تستطيع إصلاح سكن أو وقاية أو أسباب نمط.' },
    ],
  },
  'q-L13-039-12': {
    vignette: { en: 'Specialist plan assumes daily visits family cannot safely provide home.', ar: 'خطة متخصص تفترض زيارات يومية لا تستطيع أسرة تقديمها بأمان.' },
    optionRationales: [
      { en: 'Silent compliance implements plan known unsafe in actual home context.', ar: 'امتثال صامت ينفذ خطة معروفة غير آمنة سياق منزل فعلي.' },
      { en: 'Correct — raise concern with evidence, propose alternative, escalate if unresolved.', ar: 'صحيح — ارفع قلقاً بدليل واقترح بديلاً وصعد إن لم يحل.' },
      { en: 'Refusing visits abandons patient instead of challenging unsafe plan constructively.', ar: 'رفض زيارات يهجر مريضاً بدل تحد خطة غير آمنة بنائياً.' },
      { en: 'Family complaint shifts professional advocacy duty onto relatives under strain.', ar: 'شكوى أسرة تنقل واجب مناصرة مهنية أقارب تحت ضغط شديد.' },
    ],
  },
};
