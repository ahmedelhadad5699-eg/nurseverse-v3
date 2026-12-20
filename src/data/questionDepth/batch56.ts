/**
 * Phase 56 question depth, batch 56 — quiz-NV-L17-026 (Simulation-Based
 * Nursing Education), quiz-NV-L17-027 (Giving Feedback and Debriefing
 * After Simulation), quiz-NV-L17-028 (Teaching Patients), quiz-NV-L17-029
 * (Designing a Teaching Session for Nurses), quiz-NV-L17-030 (Assessing
 * Learning and Competency in Clinical Practice) and quiz-NV-L17-031
 * (Mentoring New Graduates Through Preceptorship).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH56_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L17-026 — Simulation-Based Nursing Education
  'q-L17-026-01': {
    vignette: { en: 'Students must practise telling a family that treatment has failed.', ar: 'يجب أن يتدرب الطلاب على إخبار عائلة بفشل العلاج.' },
    optionRationales: [
      { en: 'A part task trainer builds injection technique, not conversational responsiveness.', ar: 'مدرب المهمة الجزئية يبني تقنية الحقن، لا الاستجابة الحوارية.' },
      { en: 'Correct — a standardised patient reacts, challenges and feeds back realistically.', ar: 'صحيح — المريض المعياري يتفاعل ويتحدى ويعطي تغذية راجعة واقعية.' },
      { en: 'A written case cannot answer back or show emotional reactions.', ar: 'حالة مكتوبة لا تستطيع الرد أو إظهار ردود فعل عاطفية.' },
      { en: 'Watching a lecture is passive and gives no speaking practice.', ar: 'مشاهدة محاضرة سلبية ولا تعطي تدرباً على الكلام.' },
    ],
  },
  'q-L17-026-02': {
    vignette: { en: 'A resuscitation drill runs in the actual emergency bay tonight.', ar: 'تدريب إنعاش يجري في منطقة الطوارئ الفعلية الليلة.' },
    optionRationales: [
      { en: 'Cost may fall, but saving money is not its main value.', ar: 'قد تنخفض التكلفة، لكن توفير المال ليس قيمته الرئيسية.' },
      { en: 'Correct — real surroundings expose missing equipment and broken processes.', ar: 'صحيح — المحيط الحقيقي يكشف معدات مفقودة وعمليات معطلة.' },
      { en: 'Debriefing remains essential wherever the simulation takes place.', ar: 'التفريغ يبقى أساسياً أينما جرت المحاكاة.' },
      { en: 'Real patients are never used as simulation material in situ.', ar: 'المرضى الحقيقيون لا يُستخدمون أبداً كمادة محاكاة في الموقع.' },
    ],
  },
  'q-L17-026-03': {
    vignette: { en: 'The manikin deteriorates only when learners delay escalation again.', ar: 'الدمية تتدهور فقط حين يؤخر المتعلمون التصعيد مجدداً.' },
    optionRationales: [
      { en: 'Looking human is physical fidelity, a different dimension entirely.', ar: 'الشبه بالإنسان واقعية جسدية، بُعد مختلف تماماً.' },
      { en: 'Correct — conceptual fidelity means responses follow plausible clinical logic.', ar: 'صحيح — الواقعية المفاهيمية تعني استجابات تتبع منطقاً سريرياً معقولاً.' },
      { en: 'Ward decoration contributes environmental, not conceptual, fidelity here.', ar: 'ديكور الجناح يساهم بواقعية بيئية، لا مفاهيمية هنا.' },
      { en: 'Expensive equipment guarantees nothing about logical scenario behaviour.', ar: 'معدات غالية لا تضمن شيئاً عن سلوك سيناريو منطقي.' },
    ],
  },
  'q-L17-026-04': {
    vignette: { en: 'Before starting, the facilitator asks everyone to treat this seriously.', ar: 'قبل البدء، يطلب الميسر من الجميع أخذ الأمر بجدية.' },
    optionRationales: [
      { en: 'No legal waiver defines this shared understanding between participants.', ar: 'لا تنازل قانوني يعرّف هذا الفهم المشترك بين المشاركين.' },
      { en: 'Correct — participants agree to act as if it were real.', ar: 'صحيح — يتفق المشاركون على التصرف كما لو كان حقيقياً.' },
      { en: 'Supplier contracts concern purchasing, not learner behaviour agreements.', ar: 'عقود الموردين تخص الشراء، لا اتفاقات سلوك المتعلمين.' },
      { en: 'Discussion afterwards is essential, never banned by this contract.', ar: 'النقاش بعدها أساسي، ولا يحظره هذا العقد أبداً.' },
    ],
  },
  'q-L17-026-05': {
    vignette: { en: 'A student freezes and tears up midway through the scenario.', ar: 'طالبة تتجمد وتدمع عيناها في منتصف السيناريو.' },
    optionRationales: [
      { en: 'Pushing through distress destroys safety and any learning value.', ar: 'الاستمرار عبر الضيق يدمر الأمان وأي قيمة تعليمية.' },
      { en: 'Correct — pausing protects wellbeing and lets learning resume safely.', ar: 'صحيح — الإيقاف المؤقت يحمي الرفاه ويدع التعلم يستأنف بأمان.' },
      { en: 'Distress in simulation never justifies expelling a learner outright.', ar: 'الضيق في المحاكاة لا يبرر طرد متعلم نهائياً أبداً.' },
      { en: 'Waiting until debrief leaves a distressed learner unsupported meanwhile.', ar: 'الانتظار حتى التفريغ يترك متعلماً مضطرباً دون دعم مؤقتاً.' },
    ],
  },
  'q-L17-026-06': {
    vignette: { en: 'The team sits down, still breathing hard after the scenario.', ar: 'يجلس الفريق، ما زال يتنفس بصعوبة بعد السيناريو.' },
    optionRationales: [
      { en: 'Opening with danger and mistakes triggers defensiveness, not reflection.', ar: 'الافتتاح بالخطر والأخطاء يثير الدفاعية، لا التأمل.' },
      { en: 'Correct — feelings first, then their account, opens honest reflection.', ar: 'صحيح — المشاعر أولاً، ثم روايتهم، تفتح تأملاً صادقاً.' },
      { en: 'Dictating answers skips the reasoning learners must examine themselves.', ar: 'إملاء الإجابات يتخطى الاستدلال الذي يجب فحصه بأنفسهم.' },
      { en: 'Silence wastes the richest learning phase of simulation entirely.', ar: 'الصمت يهدر أغنى مرحلة تعلم في المحاكاة تماماً.' },
    ],
  },
  'q-L17-026-07': {
    vignette: { en: 'Two groups both missed the same deteriorating observation cue.', ar: 'مجموعتان فاتتهما إشارة الملاحظة المتدهورة نفسها معاً.' },
    optionRationales: [
      { en: 'Failing learners for practice errors defeats simulation purpose entirely.', ar: 'إفشال متعلمين لأخطاء تدريب يهزم غرض المحاكاة تماماً.' },
      { en: 'Correct — errors reveal reasoning gaps and system design flaws.', ar: 'صحيح — الأخطاء تكشف فجوات استدلال وعيوب تصميم نظام.' },
      { en: 'Deleting records destroys learning data and accountability alike.', ar: 'حذف السجلات يدمر بيانات التعلم والمساءلة معاً.' },
      { en: 'Repeated identical errors point to teaching, not manikin faults.', ar: 'أخطاء متطابقة متكررة تشير للتعليم، لا أعطال دمية.' },
    ],
  },
  'q-L17-026-08': {
    vignette: { en: 'A skills lab stocks simple models for repeated technique practice.', ar: 'معمل مهارات يخزن نماذج بسيطة لتدريب تقنية متكرر.' },
    optionRationales: [
      { en: 'Team recognition of deterioration needs a full unfolding scenario.', ar: 'تعرف فريق على تدهور يحتاج سيناريو كاملاً متكشفاً.' },
      { en: 'Correct — sterile dressing technique suits repetitive low fidelity practice.', ar: 'صحيح — تقنية ضماد معقم تناسب تدريباً متكرراً منخفض الواقعية.' },
      { en: 'Leading resuscitation demands team dynamics no trainer provides.', ar: 'قيادة إنعاش تتطلب ديناميكيات فريق لا يوفرها مدرب.' },
      { en: 'Disclosing error to family needs a responsive human actor.', ar: 'الإفصاح عن خطأ لعائلة يحتاج ممثلاً بشرياً مستجيباً.' },
    ],
  },
  'q-L17-026-09': {
    vignette: { en: 'Learners gather nervously outside the simulation room door today.', ar: 'يتجمع المتعلمون بتوتر خارج باب غرفة المحاكاة اليوم.' },
    optionRationales: [
      { en: 'A timetable alone leaves objectives and safety unaddressed completely.', ar: 'جدول وحده يترك الأهداف والسلامة دون معالجة تماماً.' },
      { en: 'Correct — objectives, rules, orientation and permission to err prepare learners.', ar: 'صحيح — أهداف وقواعد وتوجيه وإذن بالخطأ تجهز المتعلمين.' },
      { en: 'Prebriefing never assigns blame before anyone has acted.', ar: 'الإحاطة المسبقة لا توزع لوماً قبل أن يتصرف أحد.' },
      { en: 'Grades are not announced before the scenario even begins.', ar: 'الدرجات لا تُعلن قبل أن يبدأ السيناريو أصلاً.' },
    ],
  },
  'q-L17-026-10': {
    vignette: { en: 'A new sepsis pathway is rehearsed before ward launch day.', ar: 'مسار إنتان جديد يُتدرب عليه قبل يوم إطلاق الجناح.' },
    optionRationales: [
      { en: 'Simulation complements placements; it can never replace real patients.', ar: 'المحاكاة تكمل التدريب العملي؛ ولا تستبدل مرضى حقيقيين أبداً.' },
      { en: 'Correct — rehearsing protocols and roles finds flaws before patients.', ar: 'صحيح — التدرب على بروتوكولات وأدوار يجد عيوباً قبل المرضى.' },
      { en: 'Competency assessment remains necessary however good simulation becomes.', ar: 'تقييم الكفاءة يبقى ضرورياً مهما جادت المحاكاة.' },
      { en: 'No training method can guarantee zero adverse events ever.', ar: 'لا طريقة تدريب تضمن صفر أحداث سلبية أبداً.' },
    ],
  },
  'q-L17-026-11': {
    vignette: { en: 'A department debates buying the priciest manikin available anywhere.', ar: 'قسم يناقش شراء أغلى دمية متاحة في أي مكان.' },
    optionRationales: [
      { en: 'Fragility is not the main argument against overspending here.', ar: 'الهشاشة ليست الحجة الرئيسية ضد الإفراط في الإنفاق هنا.' },
      { en: 'Correct — fidelity must match the objective, not the budget.', ar: 'صحيح — الواقعية يجب أن تطابق الهدف، لا الميزانية.' },
      { en: 'Modern manikins can speak through operator voice systems readily.', ar: 'دمى حديثة تستطيع الكلام عبر أنظمة صوت المشغل بسهولة.' },
      { en: 'Trained facilitators, not doctors, normally operate simulation manikins.', ar: 'ميسرون مدربون، لا أطباء، يشغلون دمى المحاكاة عادة.' },
    ],
  },
  'q-L17-026-12': {
    vignette: { en: 'In debrief, the facilitator replays one decision point slowly.', ar: 'في التفريغ، يعيد الميسر نقطة قرار واحدة ببطء.' },
    optionRationales: [
      { en: 'Lecturing correct management silences the reasoning needing exploration.', ar: 'محاضرة إدارة صحيحة تسكت الاستدلال المحتاج استكشافاً.' },
      { en: 'Correct — observed actions plus curious inquiry uncover underlying frames.', ar: 'صحيح — أفعال ملاحظة مع استفسار فضولي تكشف أطراً كامنة.' },
      { en: 'Listing every error overwhelms and shames rather than teaches.', ar: 'سرد كل خطأ يرهق ويخزي بدلاً من التعليم.' },
      { en: 'Public peer grading destroys psychological safety for honest discussion.', ar: 'تقييم أقران علني يدمر أماناً نفسياً لنقاش صادق.' },
    ],
  },
  // quiz-NV-L17-027 — Giving Feedback and Debriefing After Simulation
  'q-L17-027-01': {
    vignette: { en: 'A preceptor explains why she separates coaching from grading.', ar: 'مشرفة تشرح لماذا تفصل التدريب عن التقييم بالدرجات.' },
    optionRationales: [
      { en: 'This reverses both terms: grades belong to evaluation instead.', ar: 'هذا يعكس المصطلحين: الدرجات تنتمي للتقييم بدلاً.' },
      { en: 'Correct — feedback guides adjustment; evaluation judges against standards.', ar: 'صحيح — التغذية الراجعة توجه التعديل؛ والتقييم يحكم بمعايير.' },
      { en: 'They serve different purposes and must not be conflated.', ar: 'يخدمان أغراضاً مختلفة ولا يجب خلطهما.' },
      { en: 'Either can be written or spoken depending on context.', ar: 'أي منهما قد يكون مكتوباً أو منطوقاً حسب السياق.' },
    ],
  },
  'q-L17-027-02': {
    vignette: { en: 'After the scenario, the facilitator turns to the learner first.', ar: 'بعد السيناريو، يتوجه الميسر إلى المتعلم أولاً.' },
    optionRationales: [
      { en: 'Telling first anchors the learner and blocks self-assessment.', ar: 'الإخبار أولاً يرسخ المتعلم ويمنع التقييم الذاتي.' },
      { en: 'Correct — ask first, so learners assess their own performance.', ar: 'صحيح — اسأل أولاً، ليقيم المتعلمون أداءهم بأنفسهم.' },
      { en: 'Colleague comments come later, after the learner speaks.', ar: 'تعليقات الزملاء تأتي لاحقاً، بعد أن يتكلم المتعلم.' },
      { en: 'Forms belong to evaluation, not this opening conversation.', ar: 'النماذج تنتمي للتقييم، لا هذه المحادثة الافتتاحية.' },
    ],
  },
  'q-L17-027-03': {
    vignette: { en: 'A student completes transfusion checks under direct observation today.', ar: 'طالبة تكمل فحوص نقل دم تحت ملاحظة مباشرة اليوم.' },
    optionRationales: [
      { en: 'Vague confidence advice gives no behaviour to change specifically.', ar: 'نصيحة ثقة غامضة لا تعطي سلوكاً لتغييره تحديداً.' },
      { en: 'Correct — specific observed strength plus one concrete next step.', ar: 'صحيح — قوة ملاحظة محددة مع خطوة تالية ملموسة واحدة.' },
      { en: 'Fine overall tells the learner nothing actionable at all.', ar: 'جيد عموماً لا يقول للمتعلم شيئاً قابلاً للتنفيذ.' },
      { en: 'Always labels character and invites defensiveness, not improvement.', ar: 'دائماً تصف الشخصية وتدعو دفاعية، لا تحسناً.' },
    ],
  },
  'q-L17-027-04': {
    vignette: { en: 'Pain relief reached a postoperative patient far too late.', ar: 'تسكين الألم وصل مريض ما بعد جراحة متأخراً جداً.' },
    optionRationales: [
      { en: 'Good intentions do not erase harm or prevent repetition.', ar: 'نوايا حسنة لا تمحو ضرراً ولا تمنع تكراراً.' },
      { en: 'Correct — acknowledge intent, name impact, agree what changes.', ar: 'صحيح — اعترف بالنية وسمِّ الأثر واتفق على التغيير.' },
      { en: 'Delaying until appraisal loses the teachable moment entirely.', ar: 'التأجيل حتى التقييم السنوي يفقد لحظة التعليم تماماً.' },
      { en: 'Reporting without conversation skips fair, direct feedback first.', ar: 'الإبلاغ دون محادثة يتخطى تغذية راجعة مباشرة عادلة أولاً.' },
    ],
  },
  'q-L17-027-05': {
    vignette: { en: 'A teacher noticed hesitation before calling for help yesterday.', ar: 'معلمة لاحظت تردداً قبل طلب المساعدة أمس.' },
    optionRationales: [
      { en: 'Stating answers teaches content, not the reasoning behind actions.', ar: 'ذكر الإجابات يعلّم محتوى، لا الاستدلال خلف الأفعال.' },
      { en: 'Correct — advocacy states observation; inquiry explores the reasoning.', ar: 'صحيح — المناصرة تذكر الملاحظة؛ والاستفسار يستكشف الاستدلال.' },
      { en: 'Speaking in meetings is representation, not this debrief technique.', ar: 'الكلام في اجتماعات تمثيل، لا تقنية التفريغ هذه.' },
      { en: 'Self-grading is evaluation, not advocacy with inquiry combined.', ar: 'التقييم الذاتي تقويم، لا مناصرة مع استفسار مجتمعين.' },
    ],
  },
  'q-L17-027-06': {
    vignette: { en: 'Minutes after an arrest, the team gathers in the corridor.', ar: 'بعد دقائق من توقف قلب، يجتمع الفريق في الممر.' },
    optionRationales: [
      { en: 'Hunting mistakes immediately silences and distresses the team.', ar: 'صيد الأخطاء فوراً يسكت الفريق ويضطربه.' },
      { en: 'Correct — events, strengths, changes and team wellbeing come first.', ar: 'صحيح — أحداث وقوى وتغييرات ورفاه فريق تأتي أولاً.' },
      { en: 'Incident forms follow later; people and learning come first.', ar: 'نماذج الحوادث تتبع لاحقاً؛ الناس والتعلم أولاً.' },
      { en: 'Full history review belongs to later structured case review.', ar: 'مراجعة تاريخ كامل تنتمي لمراجعة حالة منظمة لاحقة.' },
    ],
  },
  'q-L17-027-07': {
    vignette: { en: 'Junior staff glance at the manager before speaking honestly.', ar: 'طاقم صغير ينظر للمديرة قبل الكلام بصدق.' },
    optionRationales: [
      { en: 'Longer sessions cannot compensate for fear of punishment.', ar: 'جلسات أطول لا تعوض خوفاً من العقاب.' },
      { en: 'Correct — psychological safety determines whether truth gets spoken.', ar: 'صحيح — الأمان النفسي يحدد إن كانت الحقيقة ستقال.' },
      { en: 'Senior facilitators can actually inhibit honesty through hierarchy.', ar: 'ميسرون كبار قد يثبطون الصدق فعلاً عبر التسلسل الهرمي.' },
      { en: 'Room booking is logistics, irrelevant to speaking honestly.', ar: 'حجز الغرفة لوجستيات، لا علاقة له بالكلام بصدق.' },
    ],
  },
  'q-L17-027-08': {
    vignette: { en: 'A preceptor reviews her feedback habits after a difficult shift.', ar: 'مشرفة تراجع عادات تغذيتها الراجعة بعد وردية صعبة.' },
    optionRationales: [
      { en: 'Timely feedback keeps detail fresh and change achievable.', ar: 'تغذية راجعة في وقتها تبقي التفاصيل طازجة والتغيير ممكناً.' },
      { en: 'Private feedback protects dignity and encourages honest listening.', ar: 'تغذية راجعة خاصة تحمي الكرامة وتشجع إصغاء صادقاً.' },
      { en: 'Correct — labelling someone careless publicly shames, not teaches.', ar: 'صحيح — وصف شخص بالإهمال علناً يخزي، لا يعلّم.' },
      { en: 'Agreed next steps turn feedback into changed behaviour.', ar: 'خطوات تالية متفق عليها تحول التغذية لسلوك متغير.' },
    ],
  },
  'q-L17-027-09': {
    vignette: { en: 'The same unsafe shortcut appears for the third time.', ar: 'الاختصار غير الآمن نفسه يظهر للمرة الثالثة.' },
    optionRationales: [
      { en: 'Repeating identical conversations ignores that feedback already failed.', ar: 'تكرار محادثات متطابقة يتجاهل أن التغذية فشلت أصلاً.' },
      { en: 'Correct — escalate formally while patients remain protected meanwhile.', ar: 'صحيح — صعّد رسمياً بينما يبقى المرضى محميين مؤقتاً.' },
      { en: 'Prior feedback never excuses ongoing unsafe practice continuing.', ar: 'تغذية سابقة لا تعذر ممارسة غير آمنة مستمرة أبداً.' },
      { en: 'Permanent removal skips due process and remediation routes.', ar: 'إزالة دائمة تتخطى إجراءات عادلة ومسارات معالجة.' },
    ],
  },
  'q-L17-027-10': {
    vignette: { en: 'A learner draws two columns after her first simulation.', ar: 'متعلمة ترسم عمودين بعد محاكاتها الأولى.' },
    optionRationales: [
      { en: 'Qualifications listing plays no part in plus-delta reflection.', ar: 'سرد المؤهلات لا دور له في تأمل زائد ناقص.' },
      { en: 'Correct — plus keeps strengths; delta names changes needed.', ar: 'صحيح — الزائد يبقي القوى؛ والناقص يسمي تغييرات لازمة.' },
      { en: 'Comparing with colleagues breeds shame, not self-directed learning.', ar: 'المقارنة بزملاء تولد خزياً، لا تعلماً ذاتي التوجيه.' },
      { en: 'Policy explanation is teaching content, not reflective feedback.', ar: 'شرح سياسة تعليم محتوى، لا تغذية تأملية.' },
    ],
  },
  'q-L17-027-11': {
    vignette: { en: 'The preceptor wonders whether yesterday feedback actually landed.', ar: 'المشرفة تتساءل إن كانت تغذية أمس وصلت فعلاً.' },
    optionRationales: [
      { en: 'Repeated apology signals shame, not understood change needed.', ar: 'اعتذار متكرر يشير لخزي، لا تغيير مفهوم لازم.' },
      { en: 'Correct — stating specific different actions shows feedback worked.', ar: 'صحيح — ذكر أفعال مختلفة محددة يظهر نجاح التغذية.' },
      { en: 'Silence may mean confusion, fear or quiet disagreement.', ar: 'الصمت قد يعني ارتباكاً أو خوفاً أو خلافاً هادئاً.' },
      { en: 'Avoidance suggests feedback felt unsafe or shaming instead.', ar: 'التجنب يوحي أن التغذية بدت غير آمنة أو مخزية.' },
    ],
  },
  'q-L17-027-12': {
    vignette: { en: 'Staff involved in a death linger after shift end.', ar: 'طاقم شارك في وفاة يبقى بعد انتهاء الوردية.' },
    optionRationales: [
      { en: 'Professionalism never cancels human need for support afterwards.', ar: 'المهنية لا تلغي حاجة بشرية لدعم بعدها أبداً.' },
      { en: 'Correct — conversation, processing time and formal support if needed.', ar: 'صحيح — محادثة ووقت معالجة ودعم رسمي عند الحاجة.' },
      { en: 'Automatic suspension punishes involvement before facts are known.', ar: 'إيقاف تلقائي يعاقب المشاركة قبل معرفة الحقائق.' },
      { en: 'Written warnings assume fault without any fair review.', ar: 'تحذيرات مكتوبة تفترض خطأ دون أي مراجعة عادلة.' },
    ],
  },
  // quiz-NV-L17-028 — Teaching Patients
  'q-L17-028-01': {
    vignette: { en: 'A patient struggles to use a discharge leaflet at home.', ar: 'مريض يعاني استخدام نشرة خروج في المنزل.' },
    optionRationales: [
      { en: 'University reading level is far beyond what literacy requires.', ar: 'مستوى قراءة جامعي يتجاوز بكثير ما تتطلبه القرائية.' },
      { en: 'Correct — obtaining, understanding and using information for decisions.', ar: 'صحيح — الحصول على معلومات وفهمها واستخدامها لقرارات.' },
      { en: 'Multilingual ability is separate from health information skills.', ar: 'قدرة متعددة اللغات منفصلة عن مهارات معلومات صحية.' },
      { en: 'Memorising terminology does not equal using information well.', ar: 'حفظ مصطلحات لا يساوي استخدام معلومات جيداً.' },
    ],
  },
  'q-L17-028-02': {
    vignette: { en: 'Before discharge, a nurse checks inhaler understanding carefully today.', ar: 'قبل الخروج، ممرضة تفحص فهم جهاز استنشاق بعناية اليوم.' },
    optionRationales: [
      { en: 'Asking understood invites polite yes without proving anything.', ar: 'سؤال فهمت يدعو نعم مهذبة دون إثبات شيء.' },
      { en: 'Correct — patients explain in own words what they will do.', ar: 'صحيح — المرضى يشرحون بكلماتهم ما سيفعلونه.' },
      { en: 'Written quizzes test reading and shame struggling patients.', ar: 'اختبارات مكتوبة تختبر قراءة وتخزي مرضى يعانون.' },
      { en: 'Louder repetition never fixes misunderstood instructions at all.', ar: 'تكرار أعلى صوتاً لا يصلح تعليمات مفهومة خطأ أبداً.' },
    ],
  },
  'q-L17-028-03': {
    vignette: { en: 'Tablets remain untouched in the box a week later.', ar: 'الأقراص تبقى دون مساس في العلبة بعد أسبوع.' },
    optionRationales: [
      { en: 'Labelling patients difficult blames them for teaching failures.', ar: 'وصف مرضى بالصعوبة يلومهم على فشل تعليم.' },
      { en: 'Correct — vague instruction plus unchecked understanding explains non-use.', ar: 'صحيح — تعليم غامض مع فهم غير مفحوص يفسر عدم الاستخدام.' },
      { en: 'Nothing suggests the prescription itself was clinically wrong.', ar: 'لا شيء يوحي أن الوصفة نفسها خاطئة سريرياً.' },
      { en: 'Reading ability was never assessed in this scenario.', ar: 'قدرة قراءة لم تُقيّم أبداً في هذا السيناريو.' },
    ],
  },
  'q-L17-028-04': {
    vignette: { en: 'A nurse rewrites discharge instructions for an elderly patient.', ar: 'ممرضة تعيد كتابة تعليمات خروج لمريض مسن.' },
    optionRationales: [
      { en: 'Administer and regimen are jargon patients rarely use.', ar: 'أعطِ ونظام مصطلحات نادراً ما يستخدمها المرضى.' },
      { en: 'Correct — plain words, clear timing, one simple action stated.', ar: 'صحيح — كلمات بسيطة وتوقيت واضح وفعل بسيط واحد مذكور.' },
      { en: 'Utilise as directed says nothing concrete to follow.', ar: 'استخدم حسب التوجيه لا يقول شيئاً ملموساً لاتباعه.' },
      { en: 'Commence and ambulation are professional, not plain, language.', ar: 'ابدأ والمشي لغة مهنية، لا بسيطة.' },
    ],
  },
  'q-L17-028-05': {
    vignette: { en: 'A nurse plans teaching for a newly diagnosed patient.', ar: 'ممرضة تخطط تعليماً لمريض مشخص حديثاً.' },
    optionRationales: [
      { en: 'Cramming everything guarantees overload and poor retention afterwards.', ar: 'حشو كل شيء يضمن حملاً زائداً واحتفاظاً ضعيفاً بعدها.' },
      { en: 'Correct — few prioritised points are remembered and acted upon.', ar: 'صحيح — نقاط قليلة ذات أولوية تُذكر ويُعمل بها.' },
      { en: 'Ten points overwhelm anyone absorbing a new diagnosis.', ar: 'عشر نقاط ترهق أي شخص يستوعب تشخيصاً جديداً.' },
      { en: 'Leaflets alone cannot check understanding or answer questions.', ar: 'نشرة وحدها لا تفحص فهماً ولا تجيب أسئلة.' },
    ],
  },
  'q-L17-028-06': {
    vignette: { en: 'A postoperative patient grimaces while discharge teaching is due.', ar: 'مريض ما بعد جراحة يتجهم بينما تعليم الخروج مستحق.' },
    optionRationales: [
      { en: 'Teaching through severe pain produces almost no retention.', ar: 'تعليم عبر ألم شديد ينتج احتفاظاً شبه معدوم.' },
      { en: 'Correct — relieve pain first, then teach in short sessions.', ar: 'صحيح — خفف الألم أولاً، ثم علّم بجلسات قصيرة.' },
      { en: 'Leaflet only abandons checking understanding before discharge home.', ar: 'نشرة فقط تهجر فحص فهم قبل خروج للمنزل.' },
      { en: 'Family reading aloud replaces neither teaching nor teach-back.', ar: 'قراءة عائلة بصوت عالٍ لا تستبدل تعليماً ولا إعادة شرح.' },
    ],
  },
  'q-L17-028-07': {
    vignette: { en: 'A patient hears a diabetes diagnosis for the first time.', ar: 'مريض يسمع تشخيص سكري للمرة الأولى.' },
    optionRationales: [
      { en: 'Full pathophysiology overwhelms before basics are even grasped.', ar: 'فيزيولوجيا مرضية كاملة ترهق قبل إدراك أساسيات أصلاً.' },
      { en: 'Correct — assess existing knowledge and beliefs before teaching anything.', ar: 'صحيح — قيّم معرفة ومعتقدات موجودة قبل تعليم أي شيء.' },
      { en: 'Booklets follow assessment; they cannot replace conversation first.', ar: 'كتيبات تتبع التقييم؛ ولا تستبدل محادثة أولاً.' },
      { en: 'Signatures document teaching, they do not start it.', ar: 'توقيعات توثق تعليماً، ولا تبدأه.' },
    ],
  },
  'q-L17-028-08': {
    vignette: { en: 'A clinic reviews its patient leaflets for actual usefulness.', ar: 'عيادة تراجع نشرات مرضاها لفائدتها الفعلية.' },
    optionRationales: [
      { en: 'Colour printing does not make content understandable alone.', ar: 'طباعة ملونة لا تجعل محتوى مفهوماً وحدها.' },
      { en: 'Correct — matched reading level, language and discussion make materials work.', ar: 'صحيح — مستوى قراءة ولغة مطابقان ونقاش يجعلون المواد تعمل.' },
      { en: 'Longer materials usually reduce, not increase, patient reading.', ar: 'مواد أطول تقلل قراءة مرضى عادة، لا تزيدها.' },
      { en: 'Precise terminology excludes the very readers needing help.', ar: 'مصطلحات دقيقة تستبعد القراء المحتاجين مساعدة أنفسهم.' },
    ],
  },
  'q-L17-028-09': {
    vignette: { en: 'Four patients leave today with very different teaching needs.', ar: 'أربعة مرضى يغادرون اليوم باحتياجات تعليم مختلفة جداً.' },
    optionRationales: [
      { en: 'Walking stick use is low risk and easily checked.', ar: 'استخدام عصا مشي منخفض خطورة وسهل الفحص.' },
      { en: 'Correct — anticoagulant bleeding risk demands planned follow-up contact.', ar: 'صحيح — خطر نزيف مضاد تخثر يتطلب اتصال متابعة مخططاً.' },
      { en: 'Visiting hours carry no clinical risk needing follow-up.', ar: 'ساعات زيارة لا تحمل خطراً سريرياً يحتاج متابعة.' },
      { en: 'Cafeteria directions need no clinical follow-up whatsoever.', ar: 'اتجاهات مقصف لا تحتاج متابعة سريرية إطلاقاً.' },
    ],
  },
  'q-L17-028-10': {
    vignette: { en: 'A patient quietly admits the sheet makes no sense.', ar: 'مريض يعترف بهدوء أن الورقة لا معنى لها.' },
    optionRationales: [
      { en: 'Trying harder shames literacy difficulty and teaches nothing.', ar: 'المحاولة أكثر تخزي صعوبة قرائية ولا تعلّم شيئاً.' },
      { en: 'Correct — verbal teach-back, pictures and agreed carer involvement help.', ar: 'صحيح — إعادة شرح شفوية وصور ومشاركة مقدم رعاية متفق عليها تساعد.' },
      { en: 'Handing over to family abandons the patient own understanding.', ar: 'التسليم لعائلة يهجر فهم المريض نفسه.' },
      { en: 'Inability to read is not refusal of teaching.', ar: 'عدم قدرة قراءة ليس رفضاً للتعليم.' },
    ],
  },
  'q-L17-028-11': {
    vignette: { en: 'A nurse completes the teaching record after discharge education.', ar: 'ممرضة تكمل سجل التعليم بعد تعليم خروج.' },
    optionRationales: [
      { en: 'Date alone proves nothing about content or understanding.', ar: 'تاريخ وحده لا يثبت شيئاً عن محتوى أو فهم.' },
      { en: 'Correct — content, understanding check, attendees and agreed actions recorded.', ar: 'صحيح — محتوى وفحص فهم وحاضرون وأفعال متفق عليها مسجلة.' },
      { en: 'Intelligence opinions are judgemental and clinically useless documentation.', ar: 'آراء ذكاء حكمية وتوثيق عديم فائدة سريرية.' },
      { en: 'Leaflet numbers say nothing about what patient learned.', ar: 'أرقام نشرة لا تقول شيئاً عما تعلمه مريض.' },
    ],
  },
  'q-L17-028-12': {
    vignette: { en: 'A patient smiles and nods through every instruction given.', ar: 'مريض يبتسم ويومئ عبر كل تعليم معطى.' },
    optionRationales: [
      { en: 'Patients are not lying; nodding often signals politeness.', ar: 'مرضى لا يكذبون؛ إيماء غالباً يشير لأدب.' },
      { en: 'Correct — yes may hide shame or politeness, not understanding.', ar: 'صحيح — نعم قد تخفي خزياً أو أدباً، لا فهماً.' },
      { en: 'Teach-back takes moments and prevents dangerous misunderstanding later.', ar: 'إعادة شرح تأخذ لحظات وتمنع سوء فهم خطير لاحقاً.' },
      { en: 'Asking is allowed; relying on yes alone is weak.', ar: 'السؤال مسموح؛ والاعتماد على نعم وحدها ضعيف.' },
    ],
  },
  // quiz-NV-L17-029 — Designing a Teaching Session for Nurses
  'q-L17-029-01': {
    vignette: { en: 'An educator is asked to run wound care teaching.', ar: 'معلمة تُطلب لإدارة تعليم عناية جروح.' },
    optionRationales: [
      { en: 'Slide templates come long after purpose and audience understood.', ar: 'قوالب شرائح تأتي بعد فهم غرض وجمهور بوقت طويل.' },
      { en: 'Correct — assess learning need and prior knowledge before designing.', ar: 'صحيح — قيّم حاجة تعلم ومعرفة سابقة قبل التصميم.' },
      { en: 'Room size follows group and methods, not vice versa.', ar: 'حجم غرفة يتبع مجموعة وطرقاً، لا العكس.' },
      { en: 'Attendance sheets are administration, never the starting point.', ar: 'أوراق حضور إدارة، لا نقطة بداية أبداً.' },
    ],
  },
  'q-L17-029-02': {
    vignette: { en: 'Audits show delayed sepsis treatment despite trained, knowledgeable staff.', ar: 'تدقيقات تظهر علاج إنتان متأخر رغم طاقم مدرب عارف.' },
    optionRationales: [
      { en: 'Unknown criteria are exactly what teaching can fix.', ar: 'معايير مجهولة هي بالضبط ما يصلحه التعليم.' },
      { en: 'Incorrect technique responds to supervised skills teaching well.', ar: 'تقنية خاطئة تستجيب لتعليم مهارات مشرف جيداً.' },
      { en: 'Correct — distant equipment is a system problem, not knowledge.', ar: 'صحيح — معدات بعيدة مشكلة نظام، لا معرفة.' },
      { en: 'Never taught interpretation is a classic teaching gap.', ar: 'تفسير لم يُعلّم أبداً فجوة تعليم كلاسيكية.' },
    ],
  },
  'q-L17-029-03': {
    vignette: { en: 'An educator drafts objectives for a sepsis session tomorrow.', ar: 'معلمة تصوغ أهدافاً لجلسة إنتان غداً.' },
    optionRationales: [
      { en: 'Understand is unobservable and cannot be assessed fairly.', ar: 'افهم غير قابل ملاحظة ولا يمكن تقييمه بعدل.' },
      { en: 'Correct — observable action, condition and escalation outcome specified clearly.', ar: 'صحيح — فعل قابل ملاحظة وشرط ونتيجة تصعيد محددة بوضوح.' },
      { en: 'Learn well is vague, unmeasurable and therefore unusable.', ar: 'تعلم جيداً غامض غير قابل قياس وبالتالي غير قابل استخدام.' },
      { en: 'Awareness alone does not describe demonstrable performance expected.', ar: 'وعي وحده لا يصف أداء قابل إظهار متوقعاً.' },
    ],
  },
  'q-L17-029-04': {
    vignette: { en: 'Heads nod during a long uninterrupted slide presentation today.', ar: 'رؤوس تومئ أثناء عرض شرائح طويل دون انقطاع اليوم.' },
    optionRationales: [
      { en: 'Alternating demonstration and practice sustains attention very effectively.', ar: 'تناوب عرض وتدريب يحافظ انتباهاً بفعالية كبيرة.' },
      { en: 'Correct — passive listening stretches drain attention and retention quickly.', ar: 'صحيح — فترات إصغاء سلبي تستنزف انتباهاً واحتفاظاً بسرعة.' },
      { en: 'Case discussion actively engages learners throughout the session.', ar: 'نقاش حالة يشرك متعلمين بنشاط طوال الجلسة.' },
      { en: 'Short activities with feedback re-energise attention repeatedly well.', ar: 'أنشطة قصيرة بتغذية تعيد طاقة انتباه مراراً جيداً.' },
    ],
  },
  'q-L17-029-05': {
    vignette: { en: 'Students can describe catheterisation but fumble the actual procedure.', ar: 'طلاب يصفون قسطرة لكن يتعثرون بالإجراء الفعلي.' },
    optionRationales: [
      { en: 'Boredom is not why lectures fail skills learning.', ar: 'ملل ليس سبب فشل محاضرات تعلم مهارات.' },
      { en: 'Correct — psychomotor competence needs supervised hands-on practice repeatedly.', ar: 'صحيح — كفاءة حركية نفسية تحتاج تدريباً عملياً مشرفاً متكرراً.' },
      { en: 'Lecture length is irrelevant to motor skill acquisition.', ar: 'طول محاضرة لا علاقة له باكتساب مهارة حركية.' },
      { en: 'Preference does not explain why practice is required.', ar: 'تفضيل لا يفسر لماذا التدريب مطلوب.' },
    ],
  },
  'q-L17-029-06': {
    vignette: { en: 'The session ends and staff return to busy wards.', ar: 'تنتهي الجلسة ويعود الطاقم لأجنحة مشغولة.' },
    optionRationales: [
      { en: 'Rereading objectives creates no personal commitment to act.', ar: 'إعادة قراءة أهداف لا تخلق التزاماً شخصياً بالفعل.' },
      { en: 'Correct — one specific intended change bridges learning to practice.', ar: 'صحيح — تغيير مقصود محدد واحد يربط تعلماً بممارسة.' },
      { en: 'Photographs document attendance, never transfer of learning.', ar: 'صور توثق حضوراً، لا انتقال تعلم أبداً.' },
      { en: 'Silent forms evaluate reaction, not future practice change.', ar: 'نماذج صامتة تقيم رد فعل، لا تغيير ممارسة مستقبلي.' },
    ],
  },
  'q-L17-029-07': {
    vignette: { en: 'Evaluation forms glow with praise after an entertaining session.', ar: 'نماذج تقييم تتوهج مدحاً بعد جلسة مسلية.' },
    optionRationales: [
      { en: 'Enjoyment never proves bedside practice actually changed afterwards.', ar: 'استمتاع لا يثبت تغير ممارسة سرير فعلاً بعدها.' },
      { en: 'Correct — satisfaction measures reaction, not learning or behaviour change.', ar: 'صحيح — رضا يقيس رد فعل، لا تعلماً أو تغير سلوك.' },
      { en: 'Patient outcomes require clinical audit, not smile sheets.', ar: 'نتائج مرضى تتطلب تدقيقاً سريرياً، لا أوراق ابتسامة.' },
      { en: 'Objectives met needs assessment against those objectives directly.', ar: 'تحقق أهداف يحتاج تقييماً ضد تلك الأهداف مباشرة.' },
    ],
  },
  'q-L17-029-08': {
    vignette: { en: 'A manager asks whether hand hygiene teaching actually worked.', ar: 'مديرة تسأل إن كان تعليم نظافة يدين نجح فعلاً.' },
    optionRationales: [
      { en: 'Attendance counts presence, never changed clinical behaviour afterwards.', ar: 'حضور يعد وجوداً، لا سلوكاً سريرياً متغيراً بعدها.' },
      { en: 'Correct — auditing practice later shows real transfer to work.', ar: 'صحيح — تدقيق ممارسة لاحقاً يظهر انتقالاً حقيقياً لعمل.' },
      { en: 'Enjoyment surveys measure reaction only, as established earlier.', ar: 'استطلاعات استمتاع تقيس رد فعل فقط، كما ثبت سابقاً.' },
      { en: 'Room bookings are logistics unrelated to learning outcomes.', ar: 'حجوزات غرفة لوجستيات لا علاقة لها بنتائج تعلم.' },
    ],
  },
  'q-L17-029-09': {
    vignette: { en: 'Four complex topics are squeezed into one short slot.', ar: 'أربعة مواضيع معقدة تُحشر في فترة قصيرة واحدة.' },
    optionRationales: [
      { en: 'Depth is impossible when time per topic collapses.', ar: 'عمق مستحيل حين ينهار وقت كل موضوع.' },
      { en: 'Correct — superficial coverage leaves little retained or usable afterwards.', ar: 'صحيح — تغطية سطحية تترك قليلاً محتفظاً أو قابل استخدام بعدها.' },
      { en: 'Outcomes cannot improve from rushed, forgotten content delivery.', ar: 'نتائج لا تتحسن من محتوى متسرع منسي.' },
      { en: 'One topic taught well beats four skimmed superficially.', ar: 'موضوع واحد معلّم جيداً يهزم أربعة ممسوحة سطحياً.' },
    ],
  },
  'q-L17-029-10': {
    vignette: { en: 'The educator opens with questions about current ward practice.', ar: 'المعلمة تفتتح بأسئلة عن ممارسة جناح حالية.' },
    optionRationales: [
      { en: 'It is purposeful diagnosis, not filler for latecomers.', ar: 'إنه تشخيص هادف، لا حشو لمتأخرين.' },
      { en: 'Correct — prior knowledge lets depth and misconceptions be targeted.', ar: 'صحيح — معرفة سابقة تدع عمقاً ومفاهيم خاطئة تُستهدف.' },
      { en: 'Excluding learners contradicts inclusive session design principles entirely.', ar: 'استبعاد متعلمين يناقض مبادئ تصميم جلسة شاملة تماماً.' },
      { en: 'Appraisal data is not purpose of opening questions.', ar: 'بيانات تقييم سنوي ليست غرض أسئلة افتتاحية.' },
    ],
  },
  'q-L17-029-11': {
    vignette: { en: 'The projector bulb fails five minutes before teaching starts.', ar: 'مصباح جهاز عرض يفشل قبل بدء التعليم بخمس دقائق.' },
    optionRationales: [
      { en: 'Cancelling wastes assembled learners and a fixable problem.', ar: 'إلغاء يهدر متعلمين مجتمعين ومشكلة قابلة إصلاح.' },
      { en: 'Correct — handouts plus slide-free core plan keep session running.', ar: 'صحيح — مطبوعات وخطة أساسية دون شرائح تبقي جلسة جارية.' },
      { en: 'Imagining slides teaches nothing and insults learners intelligence.', ar: 'تخيل شرائح لا يعلّم شيئاً ويهين ذكاء متعلمين.' },
      { en: 'Relocating hospitals is wildly disproportionate to equipment failure.', ar: 'نقل مستشفيات غير متناسب بشدة مع فشل معدات.' },
    ],
  },
  'q-L17-029-12': {
    vignette: { en: 'An annual session repeats content nobody uses anymore today.', ar: 'جلسة سنوية تكرر محتوى لا يستخدمه أحد بعد اليوم.' },
    optionRationales: [
      { en: 'Highly rated useful content should normally stay included.', ar: 'محتوى مفيد عالي تقييم يجب بقاؤه مشمولاً عادة.' },
      { en: 'Correct — retire content changing nothing and required by nobody.', ar: 'صحيح — أوقف محتوى لا يغير شيئاً ولا يطلبه أحد.' },
      { en: 'Difficult content often matters most for patient safety.', ar: 'محتوى صعب يهم غالباً أكثر لسلامة مرضى.' },
      { en: 'New staff requests signal genuine unmet learning need.', ar: 'طلبات طاقم جديد تشير لحاجة تعلم حقيقية غير ملباة.' },
    ],
  },
  // quiz-NV-L17-030 — Assessing Learning and Competency in Clinical Practice
  'q-L17-030-01': {
    vignette: { en: 'A manager defines competence for a new competency framework.', ar: 'مديرة تعرّف كفاءة لإطار كفاءة جديد.' },
    optionRationales: [
      { en: 'Study hours measure attendance, never demonstrated practice ability.', ar: 'ساعات دراسة تقيس حضوراً، لا قدرة ممارسة مظهرة أبداً.' },
      { en: 'Correct — performing to standard in real practice defines competence.', ar: 'صحيح — أداء بمعيار في ممارسة حقيقية يعرّف كفاءة.' },
      { en: 'Written scores cannot capture judgement at the bedside.', ar: 'درجات مكتوبة لا تلتقط حكماً عند السرير.' },
      { en: 'Years served do not guarantee current safe performance.', ar: 'سنوات خدمة لا تضمن أداء آمناً حالياً.' },
    ],
  },
  'q-L17-030-02': {
    vignette: { en: 'Mid-placement, a mentor gives feedback with no grade attached.', ar: 'منتصف تدريب، مرشدة تعطي تغذية دون درجة مرفقة.' },
    optionRationales: [
      { en: 'Pass fail decisions describe summative, not formative, assessment.', ar: 'قرارات نجاح رسوب تصف تقييماً ختامياً، لا تكوينياً.' },
      { en: 'Correct — formative feedback guides learning without formal consequences attached.', ar: 'صحيح — تغذية تكوينية توجه تعلماً دون عواقب رسمية مرفقة.' },
      { en: 'Formative assessment is frequently observed and spoken aloud.', ar: 'تقييم تكويني غالباً ملاحظ ومنطوق بصوت عالٍ.' },
      { en: 'External examiners belong to summative high stakes assessment.', ar: 'ممتحنون خارجيون ينتمون لتقييم ختامي عالي مخاطر.' },
    ],
  },
  'q-L17-030-03': {
    vignette: { en: 'An assessor wants to hear how a nurse reasons.', ar: 'مقيّمة تريد سماع كيف تستدل ممرضة.' },
    optionRationales: [
      { en: 'Definition recall tests memory, not clinical decision reasoning.', ar: 'استدعاء تعريفات يختبر ذاكرة، لا استدلال قرار سريري.' },
      { en: 'Correct — case discussion exposes decisions, alternatives and reasoning aloud.', ar: 'صحيح — نقاش حالة يكشف قرارات وبدائل واستدلالاً بصوت عالٍ.' },
      { en: 'Equipment checklists assess handling, never thinking processes involved.', ar: 'قوائم معدات تقيم تعاملاً، لا عمليات تفكير معنية أبداً.' },
      { en: 'Course counts say nothing about reasoning quality shown.', ar: 'أعداد دورات لا تقول شيئاً عن جودة استدلال مظهرة.' },
    ],
  },
  'q-L17-030-04': {
    vignette: { en: 'Two assessors reach opposite judgements about one learner performance.', ar: 'مقيّمتان تصلان لحكمين متعاكسين عن أداء متعلمة واحدة.' },
    optionRationales: [
      { en: 'Single observers introduce bias however senior they are.', ar: 'ملاحظون منفردون يدخلون تحيزاً مهما علت أقدميتهم.' },
      { en: 'Correct — multiple observations by trained assessors stabilise judgement reliability.', ar: 'صحيح — ملاحظات متعددة بمقيّمين مدربين تثبت موثوقية حكم.' },
      { en: 'Higher pass marks change standards, not judgement consistency.', ar: 'علامات نجاح أعلى تغير معايير، لا اتساق حكم.' },
      { en: 'Checklists afterwards cannot improve observation already completed earlier.', ar: 'قوائم بعدها لا تحسن ملاحظة اكتملت سابقاً أصلاً.' },
    ],
  },
  'q-L17-030-05': {
    vignette: { en: 'An exam board maps questions against curriculum importance weights.', ar: 'مجلس امتحان يرسم أسئلة ضد أوزان أهمية منهج.' },
    optionRationales: [
      { en: 'Shortness is convenience, not the blueprint purpose here.', ar: 'قصر راحة، لا غرض مخطط هنا.' },
      { en: 'Correct — blueprint sampling mirrors curriculum importance proportionately and fairly.', ar: 'صحيح — عينة مخطط تعكس أهمية منهج تناسبياً وبعدل.' },
      { en: 'Blueprints never guarantee passes for unprepared learners sitting.', ar: 'مخططات لا تضمن نجاحاً لمتعلمين غير مستعدين أبداً.' },
      { en: 'Seniority restrictions play no part in blueprint design.', ar: 'قيود أقدمية لا دور لها بتصميم مخطط.' },
    ],
  },
  'q-L17-030-06': {
    vignette: { en: 'A confident learner rates herself expert before observed practice.', ar: 'متعلمة واثقة تقيم نفسها خبيرة قبل ممارسة ملاحظة.' },
    optionRationales: [
      { en: 'Dishonesty is not the mechanism; miscalibration is instead.', ar: 'عدم صدق ليس الآلية؛ سوء معايرة هو بدلاً.' },
      { en: 'Correct — weakest performers often overestimate ability most dangerously.', ar: 'صحيح — أضعف مؤدين غالباً يبالغون بقدرة بأخطر شكل.' },
      { en: 'Self assessment is quick; speed is not problem.', ar: 'تقييم ذاتي سريع؛ سرعة ليست المشكلة.' },
      { en: 'Paperwork absence does not invalidate self assessment alone.', ar: 'غياب أوراق لا يبطل تقييماً ذاتياً وحده.' },
    ],
  },
  'q-L17-030-07': {
    vignette: { en: 'A learner fails her final summative medication assessment today.', ar: 'متعلمة ترسب بتقييم دواء ختامي نهائي اليوم.' },
    optionRationales: [
      { en: 'Telling colleagues breaches confidentiality and invites stigma unfairly.', ar: 'إخبار زملاء ينتهك سرية ويدعو وصماً بغير عدل.' },
      { en: 'Correct — specific remediation, criteria, timeframe and reassessment planned fairly.', ar: 'صحيح — معالجة محددة ومعايير وإطار زمني وإعادة تقييم مخططة بعدل.' },
      { en: 'Popularity must never override demonstrated unsafe performance standards.', ar: 'شعبية لا يجب أن تتجاوز معايير أداء غير آمن مظهر أبداً.' },
      { en: 'One failure ends nothing; remediation routes exist precisely.', ar: 'رسوب واحد لا ينهي شيئاً؛ مسارات معالجة توجد تحديداً.' },
    ],
  },
  'q-L17-030-08': {
    vignette: { en: 'An assessor comments on a learner accent after observation.', ar: 'مقيّمة تعلق على لهجة متعلمة بعد ملاحظة.' },
    optionRationales: [
      { en: 'Shared criteria improve transparency and fairness for learners.', ar: 'معايير مشتركة تحسن شفافية وعدالة لمتعلمين.' },
      { en: 'Correct — confidence or accent judgements bias assessment unfairly.', ar: 'صحيح — أحكام ثقة أو لهجة تحيز تقييماً بغير عدل.' },
      { en: 'Multiple assessors reduce individual bias, improving fairness overall.', ar: 'مقيّمون متعددون يقللون تحيزاً فردياً ويحسنون عدالة عموماً.' },
      { en: 'Assessor training strengthens consistent, fair judgement across learners.', ar: 'تدريب مقيّمين يقوي حكماً متسقاً عادلاً عبر متعلمين.' },
    ],
  },
  'q-L17-030-09': {
    vignette: { en: 'Students rotate through timed stations with standardised patients today.', ar: 'طلاب يدورون عبر محطات مؤقتة بمرضى معياريين اليوم.' },
    optionRationales: [
      { en: 'Written papers test knowledge, not observed station performance.', ar: 'أوراق مكتوبة تختبر معرفة، لا أداء محطة ملاحظاً.' },
      { en: 'Correct — standardised stations observe performance against set criteria consistently.', ar: 'صحيح — محطات معيارية تلاحظ أداء ضد معايير محددة باتساق.' },
      { en: 'Essays explore theory, never live clinical performance directly.', ar: 'مقالات تستكشف نظرية، لا أداء سريرياً حياً مباشرة أبداً.' },
      { en: 'Self reports cannot substitute for observed performance evidence.', ar: 'تقارير ذاتية لا تستبدل دليل أداء ملاحظ.' },
    ],
  },
  'q-L17-030-10': {
    vignette: { en: 'A learner asks whether today observation counts towards qualification.', ar: 'متعلمة تسأل إن كانت ملاحظة اليوم تحسب نحو تأهيل.' },
    optionRationales: [
      { en: 'Withholding purpose increases anxiety and undermines informed participation.', ar: 'حجب غرض يزيد قلقاً ويقوض مشاركة مستنيرة.' },
      { en: 'Correct — declare formative or summative plus criteria expected beforehand.', ar: 'صحيح — أعلن تكوينياً أو ختامياً مع معايير متوقعة مسبقاً.' },
      { en: 'Predetermined results make assessment a sham exercise entirely.', ar: 'نتائج محددة سلفاً تجعل تقييماً تمريناً زائفاً تماماً.' },
      { en: 'Time limits alone leave standards completely unknown beforehand.', ar: 'حدود وقت وحدها تترك معايير مجهولة تماماً مسبقاً.' },
    ],
  },
  'q-L17-030-11': {
    vignette: { en: 'A normally careful student errs once during observed dressing.', ar: 'طالبة حذرة عادة تخطئ مرة أثناء ضماد ملاحظ.' },
    optionRationales: [
      { en: 'Errors matter; single sampling is the weakness here.', ar: 'أخطاء تهم؛ عينة واحدة هي الضعف هنا.' },
      { en: 'Correct — one observation samples too little, possibly atypical performance.', ar: 'صحيح — ملاحظة واحدة تعيّن قليلاً جداً، ربما أداء غير نمطي.' },
      { en: 'Checklist reliability is separate from sampling size problem.', ar: 'موثوقية قائمة منفصلة عن مشكلة حجم عينة.' },
      { en: 'Assessment remains essential; breadth of sampling matters.', ar: 'تقييم يبقى أساسياً؛ اتساع عينة يهم.' },
    ],
  },
  'q-L17-030-12': {
    vignette: { en: 'An assessor writes up today competency decision for the file.', ar: 'مقيّمة تكتب قرار كفاءة اليوم للملف.' },
    optionRationales: [
      { en: 'Personal opinions are indefensible if decision is challenged.', ar: 'آراء شخصية غير قابلة دفاع إن طُعن بقرار.' },
      { en: 'Correct — factual behaviours, criteria met or not, plus plan.', ar: 'صحيح — سلوكيات واقعية ومعايير محققة أو لا، مع خطة.' },
      { en: 'Verbal only records vanish and cannot support decisions.', ar: 'سجلات شفوية فقط تختفي ولا تدعم قرارات.' },
      { en: 'Learner hears outcome before team, preserving dignity always.', ar: 'متعلمة تسمع نتيجة قبل فريق، حفظاً لكرامة دائماً.' },
    ],
  },
  // quiz-NV-L17-031 — Mentoring New Graduates Through Preceptorship
  'q-L17-031-01': {
    vignette: { en: 'A new graduate cries after her first full caseload.', ar: 'خريجة جديدة تبكي بعد أول حمل حالات كامل لها.' },
    optionRationales: [
      { en: 'Distress does not mean career choice was wrong.', ar: 'ضيق لا يعني اختيار مهنة كان خاطئاً.' },
      { en: 'Correct — predictable education-to-practice gap produces transition shock commonly.', ar: 'صحيح — فجوة تعليم لممارسة متوقعة تنتج صدمة انتقال شائعاً.' },
      { en: 'Extending training years ignores support needs in practice.', ar: 'تمديد تدريب سنوات يتجاهل احتياجات دعم بممارسة.' },
      { en: 'Strong students experience transition shock just as commonly.', ar: 'طلاب أقوياء يعانون صدمة انتقال بالشيوع نفسه.' },
    ],
  },
  'q-L17-031-02': {
    vignette: { en: 'Two senior nurses support one graduate in different ways.', ar: 'ممرضتان كبيرتان تدعمان خريجة واحدة بطرق مختلفة.' },
    optionRationales: [
      { en: 'Signing competence is preceptor assessment responsibility, not mentoring.', ar: 'توقيع كفاءة مسؤولية تقييم مشرفة، لا إرشاد.' },
      { en: 'Correct — mentors give longer term career and emotional support.', ar: 'صحيح — مرشدون يعطون دعم مهنة وعاطفي أطول مدى.' },
      { en: 'Rosters are management administration, unrelated to mentor role.', ar: 'جداول إدارة، لا علاقة لها بدور مرشد.' },
      { en: 'Leave approval belongs to line management authority only.', ar: 'موافقة إجازة تنتمي لسلطة إدارة مباشرة فقط.' },
    ],
  },
  'q-L17-031-03': {
    vignette: { en: 'A graduate assignment grows week by week this month.', ar: 'تكليف خريجة ينمو أسبوعاً بعد أسبوع هذا الشهر.' },
    optionRationales: [
      { en: 'Full caseload day one overwhelms and endangers patients.', ar: 'حمل كامل يوم أول يرهق ويعرض مرضى.' },
      { en: 'Correct — responsibility rises only as competence is demonstrated.', ar: 'صحيح — مسؤولية ترتفع فقط كلما أُظهرت كفاءة.' },
      { en: 'Permanent reduction prevents ever reaching full practice readiness.', ar: 'تقليل دائم يمنع بلوغ جاهزية ممارسة كاملة أبداً.' },
      { en: 'Stable only forever blocks learning complex patient care.', ar: 'مستقر فقط للأبد يمنع تعلم رعاية مرضى معقدين.' },
    ],
  },
  'q-L17-031-04': {
    vignette: { en: 'A previously chatty graduate has gone quiet after incident.', ar: 'خريجة ثرثارة سابقاً صمتت بعد حادثة.' },
    optionRationales: [
      { en: 'Many questions signal engagement and safe help seeking.', ar: 'أسئلة كثيرة تشير انخراطاً وطلب مساعدة آمناً.' },
      { en: 'Correct — early arrival, avoidance and silence flag struggling graduate.', ar: 'صحيح — وصول مبكر وتجنب وصمت تنذر خريجة تعاني.' },
      { en: 'Full breaks show healthy self care, not warning.', ar: 'استراحات كاملة تظهر عناية ذات صحية، لا تحذيراً.' },
      { en: 'Attending check-ins is engagement, a protective sign instead.', ar: 'حضور لقاءات انخراط، علامة حماية بدلاً.' },
    ],
  },
  'q-L17-031-05': {
    vignette: { en: 'A preceptor meets her graduate every Friday afternoon regularly.', ar: 'مشرفة تقابل خريجتها كل جمعة عصراً بانتظام.' },
    optionRationales: [
      { en: 'Task lists miss feelings, difficulty and support needs.', ar: 'قوائم مهام تفوت مشاعر وصعوبة واحتياجات دعم.' },
      { en: 'Correct — asking how, what difficult, what support needed helps.', ar: 'صحيح — سؤال كيف وما الصعب وما الدعم اللازم يساعد.' },
      { en: 'Public error lists shame rather than support graduates.', ar: 'قوائم أخطاء علنية تخزي بدلاً من دعم خريجين.' },
      { en: 'Rare optional meetings cannot catch problems early enough.', ar: 'لقاءات اختيارية نادرة لا تلتقط مشاكل مبكراً كفاية.' },
    ],
  },
  'q-L17-031-06': {
    vignette: { en: 'Night shift, a graduate hesitates outside a deteriorating room.', ar: 'وردية ليل، خريجة تتردد خارج غرفة متدهورة.' },
    optionRationales: [
      { en: 'Manager phone calls are not purpose of named person.', ar: 'مكالمات مديرة ليست غرض شخص مسمى.' },
      { en: 'Correct — unknown help routes breed improvisation or dangerous silence.', ar: 'صحيح — مسارات مساعدة مجهولة تولد ارتجالاً أو صمتاً خطيراً.' },
      { en: 'Audit trails document care, not support access routes.', ar: 'مسارات تدقيق توثق رعاية، لا مسارات وصول دعم.' },
      { en: 'Keeping busy is workload, not safety support purpose.', ar: 'إبقاء مشغولاً عبء عمل، لا غرض دعم سلامة.' },
    ],
  },
  'q-L17-031-07': {
    vignette: { en: 'A unit wonders why graduates keep leaving within year.', ar: 'وحدة تتساءل لماذا يستمر خريجون بمغادرة خلال سنة.' },
    optionRationales: [
      { en: 'Small pay rises rarely outweigh isolation and unsupported shifts.', ar: 'زيادات راتب صغيرة نادراً ما تفوق عزلة وورديات غير مدعومة.' },
      { en: 'Correct — belonging and team support retain new graduates strongest.', ar: 'صحيح — انتماء ودعم فريق يحتفظان بخريجين جدد بأقوى شكل.' },
      { en: 'Longer booklets cannot substitute for human support daily.', ar: 'كتيبات أطول لا تستبدل دعماً بشرياً يومياً.' },
      { en: 'Hardest patients early accelerates burnout and early leaving.', ar: 'أصعب مرضى مبكراً يسرع احتراقاً ومغادرة مبكرة.' },
    ],
  },
  'q-L17-031-08': {
    vignette: { en: 'Calculation errors keep appearing in a graduate medication rounds.', ar: 'أخطاء حساب تستمر بالظهور بجولات دواء خريجة.' },
    optionRationales: [
      { en: 'Silence leaves patients exposed to repeated calculation errors.', ar: 'صمت يترك مرضى معرضين لأخطاء حساب متكررة.' },
      { en: 'Correct — feedback, targeted practice, extra checking, escalate if persists.', ar: 'صحيح — تغذية وتدريب مستهدف وفحص إضافي وتصعيد إن استمر.' },
      { en: 'Removing from profession skips remediation and due process.', ar: 'إزالة من مهنة تتخطى معالجة وإجراءات عادلة.' },
      { en: 'Silent takeover hides deficit and teaches graduate nothing.', ar: 'استيلاء صامت يخفي عجزاً ولا يعلّم خريجة شيئاً.' },
    ],
  },
  'q-L17-031-09': {
    vignette: { en: 'A mentor resists simply telling her graduate the answer.', ar: 'مرشدة تقاوم إخبار خريجتها بالإجابة ببساطة.' },
    optionRationales: [
      { en: 'Giving answers quickly describes advising, not coaching approach.', ar: 'إعطاء إجابات سريعاً يصف نصحاً، لا منهج تدريب.' },
      { en: 'Correct — coaching questions help person reach own solution.', ar: 'صحيح — أسئلة تدريب تساعد شخصاً بلوغ حلّه نفسه.' },
      { en: 'Coaching in nursing still requires clinical knowledge base.', ar: 'تدريب بتمريض ما زال يتطلب قاعدة معرفة سريرية.' },
      { en: 'Coaching suits every grade, including newest graduates daily.', ar: 'تدريب يناسب كل درجة، شاملاً أحدث خريجين يومياً.' },
    ],
  },
  'q-L17-031-10': {
    vignette: { en: 'A graduate confides everything only to her mentor lately.', ar: 'خريجة تفضي بكل شيء لمرشدتها فقط مؤخراً.' },
    optionRationales: [
      { en: 'Sole confidante creates dependency and boundary risk both.', ar: 'مؤتمنة وحيدة تخلق اعتماداً وخطر حدود معاً.' },
      { en: 'Correct — support development without becoming sole support or manager.', ar: 'صحيح — ادعم تطوراً دون أن تصبح دعماً وحيداً أو مديرة.' },
      { en: 'Hiding safety concerns from managers endangers patients directly.', ar: 'إخفاء مخاوف سلامة عن مديرين يعرض مرضى مباشرة.' },
      { en: 'Approving all decisions destroys graduate developing clinical autonomy.', ar: 'موافقة كل قرارات تدمر استقلالية سريرية متطورة لخريجة.' },
    ],
  },
  'q-L17-031-11': {
    vignette: { en: 'After a difficult death, a graduate sits alone quietly.', ar: 'بعد وفاة صعبة، خريجة تجلس وحدها بهدوء.' },
    optionRationales: [
      { en: 'Fault hunting silences reflection and damages trust badly.', ar: 'صيد خطأ يسكت تأملاً ويدمر ثقة بشدة.' },
      { en: 'Correct — explore events, feelings and next time supportively together.', ar: 'صحيح — استكشف أحداثاً ومشاعر ومرة تالية بدعم معاً.' },
      { en: 'Annual review is far too late for processing.', ar: 'مراجعة سنوية متأخرة جداً للمعالجة.' },
      { en: 'Avoidance leaves distress unprocessed and learning completely lost.', ar: 'تجنب يترك ضيقاً غير معالج وتعلماً مفقوداً تماماً.' },
    ],
  },
  'q-L17-031-12': {
    vignette: { en: 'Orientation week is planned for twelve new graduates starting.', ar: 'أسبوع توجيه مخطط لاثني عشر خريجاً جديداً بادئين.' },
    optionRationales: [
      { en: 'Organisational history does not prevent bedside errors early.', ar: 'تاريخ منظمة لا يمنع أخطاء سرير مبكرة.' },
      { en: 'Correct — equipment, escalation and documentation orientation prevents early errors.', ar: 'صحيح — توجيه معدات وتصعيد وتوثيق يمنع أخطاء مبكرة.' },
      { en: 'Social events build belonging but not practical safety.', ar: 'فعاليات اجتماعية تبني انتماء لا سلامة عملية.' },
      { en: 'Senior names alone teach no escalation route whatsoever.', ar: 'أسماء كبار وحدها لا تعلّم مسار تصعيد إطلاقاً.' },
    ],
  },
};
