/**
 * Phase 48 question depth, batch 48 — quiz-NV-L16-018 (Leading
 * Interprofessional Rounds), quiz-NV-L16-019 (Managing Difficult
 * Conversations with Staff), quiz-NV-L16-020 (Patient Safety Culture and
 * Just Culture), quiz-NV-L16-021 (Incident Reporting and Learning from
 * Errors), quiz-NV-L16-022 (Root Cause Analysis and Systems Thinking) and
 * quiz-NV-L16-023 (Sentinel Events and Never Events).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH48_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L16-018 — Leading Interprofessional Rounds
  'q-L16-018-01': {
    vignette: { en: 'Doctors, nurses and therapists gather around one patient bed.', ar: 'أطباء وممرضات ومعالجون يجتمعون حول سرير مريض واحد.' },
    optionRationales: [
      { en: 'Faster paperwork is a side effect, not the purpose.', ar: 'أوراق أسرع أثر جانبي، لا الغرض.' },
      { en: 'Correct — rounds agree one coordinated plan across all professions.', ar: 'صحيح — جولات تتفق خطة منسقة واحدة عبر كل مهن.' },
      { en: 'Coordination does not reduce bedside nursing numbers needed safely.', ar: 'تنسيق لا يقلل أعداد تمريض سرير مطلوبة بأمان.' },
      { en: 'Handover still transfers shift detail rounds cannot carry.', ar: 'تسليم ما زال ينقل تفاصيل وردية لا تحملها جولات.' },
    ],
  },
  'q-L16-018-02': {
    vignette: { en: 'The team asks how the patient managed overnight yesterday.', ar: 'فريق يسأل كيف تدبر مريض ليلاً أمس.' },
    optionRationales: [
      { en: 'Radiology interpretation belongs to radiologists and treating physicians.', ar: 'تفسير أشعة ينتمي لأطباء أشعة ومعالجين.' },
      { en: 'Correct — continuous presence gives the full day-and-night response picture.', ar: 'صحيح — حضور مستمر يعطي صورة استجابة ليل ونهار كاملة.' },
      { en: 'Drug cost analysis is pharmacy and finance territory mainly.', ar: 'تحليل تكلفة دواء نطاق صيدلة ومالية أساساً.' },
      { en: 'Physiotherapy planning is led by physiotherapists, informed by nurses.', ar: 'تخطيط علاج طبيعي يقوده معالجون، مستنيراً بممرضات.' },
    ],
  },
  'q-L16-018-03': {
    vignette: { en: 'Rounds change precautions while bedside nurse is on break.', ar: 'جولات تغير احتياطات بينما ممرضة سرير في استراحة.' },
    optionRationales: [
      { en: 'Meeting length is trivial beside delivering a superseded plan.', ar: 'طول اجتماع تافه بجانب تقديم خطة مستبدلة.' },
      { en: 'Correct — uninformed nurse continues old plan or misses precautions.', ar: 'صحيح — ممرضة غير مبلغة تستمر خطة قديمة أو تفوت احتياطات.' },
      { en: 'Extra documentation does not endanger the patient directly.', ar: 'توثيق إضافي لا يعرض مريضاً للخطر مباشرة.' },
      { en: 'Family visiting is unrelated to uncommunicated plan changes.', ar: 'زيارة عائلة لا علاقة لها بتغييرات خطة غير مبلغة.' },
    ],
  },
  'q-L16-018-04': {
    vignette: { en: 'Round actions are listed before the team moves on.', ar: 'إجراءات جولة تُدرج قبل انتقال فريق.' },
    optionRationales: [
      { en: 'Unrecorded verbal agreement evaporates by the next shift change.', ar: 'اتفاق شفهي غير مسجل يتبخر بتغيير وردية تالٍ.' },
      { en: 'Correct — named owner, timeframe and read-back create accountable actions.', ar: 'صحيح — مالك مسمى وإطار زمني وتكرار يخلقون إجراءات مساءلة.' },
      { en: 'Longer discussion without owners still leaves actions orphaned.', ar: 'نقاش أطول دون مالكين ما زال يترك إجراءات يتيمة.' },
      { en: 'Excluding patient saves minutes and loses goal alignment.', ar: 'استبعاد مريض يوفر دقائق ويفقد مواءمة هدف.' },
    ],
  },
  'q-L16-018-05': {
    vignette: { en: 'A junior knows the patient stopped eating two days ago.', ar: 'صغيرة تعرف مريضاً توقف أكلاً قبل يومين.' },
    optionRationales: [
      { en: 'Hierarchical silence lets a plan proceed on false assumptions.', ar: 'صمت تسلسلي يترك خطة تمضي على افتراضات خاطئة.' },
      { en: 'Correct — stating it at decision point can change plan.', ar: 'صحيح — قولها عند نقطة قرار قد يغير خطة.' },
      { en: 'After rounds, decisions have hardened and team dispersed.', ar: 'بعد جولات، قرارات تصلبت وفريق تفرق.' },
      { en: 'Silent documentation reaches nobody before plan is enacted.', ar: 'توثيق صامت لا يصل أحداً قبل تنفيذ خطة.' },
    ],
  },
  'q-L16-018-06': {
    vignette: { en: 'One voice speaks while everyone else studies the floor.', ar: 'صوت واحد يتكلم بينما الجميع يدرس الأرضية.' },
    optionRationales: [
      { en: 'Expertise is present; other professions contributions are missing.', ar: 'خبرة حاضرة؛ مساهمات مهن أخرى مفقودة.' },
      { en: 'Correct — without structure and invitation, hierarchy silences other voices.', ar: 'صحيح — دون بنية ودعوة، تسلسل يسكت أصواتاً أخرى.' },
      { en: 'Records are usually available; invitation is what lacks.', ar: 'سجلات متاحة عادة؛ دعوة هي ما ينقص.' },
      { en: 'Medication orders exist, but nursing knowledge goes unheard.', ar: 'أوامر دواء موجودة، لكن معرفة تمريض غير مسموعة.' },
    ],
  },
  'q-L16-018-07': {
    vignette: { en: 'A patient joins rounds and states her discharge hopes.', ar: 'مريضة تنضم جولات وتعرض آمال خروجها.' },
    optionRationales: [
      { en: 'Patient involvement often slows rounds slightly, worthily so.', ar: 'إشراك مريض يبطئ جولات قليلاً غالباً، بجدارة.' },
      { en: 'Correct — goal alignment, understanding and control improve with involvement.', ar: 'صحيح — مواءمة هدف وفهم وتحكم يتحسنون بإشراك.' },
      { en: 'Test numbers should follow need, not patient presence.', ar: 'أعداد فحوص يجب اتباع حاجة، لا حضور مريض.' },
      { en: 'Attendance depends on scheduling, not patient joining rounds.', ar: 'حضور يعتمد جدولة، لا انضمام مريض جولات.' },
    ],
  },
  'q-L16-018-08': {
    vignette: { en: 'A rounds decision strikes the bedside nurse as unsafe.', ar: 'قرار جولات يبدو لممرضة سرير غير آمن.' },
    optionRationales: [
      { en: 'Silent compliance makes nurse party to foreseeable harm.', ar: 'امتثال صامت يجعل ممرضة طرفاً في ضرر متوقع.' },
      { en: 'Correct — raise it now, escalate through chain if unresolved.', ar: 'صحيح — أثره الآن وصعّد عبر سلسلة إن لم يُحل.' },
      { en: 'Refusing all care abandons patient instead of challenging decision.', ar: 'رفض كل رعاية يهجر مريضاً بدلاً من تحدي قرار.' },
      { en: 'Family first bypasses professional channels that can act.', ar: 'عائلة أولاً تتجاوز قنوات مهنية تستطيع تصرفاً.' },
    ],
  },
  'q-L16-018-09': {
    vignette: { en: 'The team huddles briefly after rounds finish this morning.', ar: 'فريق يجتمع قصيراً بعد انتهاء جولات هذا الصباح.' },
    optionRationales: [
      { en: 'Repeating everything wastes the huddle brief focused purpose.', ar: 'تكرار كل شيء يهدر غرض اجتماع قصير مركز.' },
      { en: 'Correct — confirming who does what by when surfaces risks.', ar: 'صحيح — تأكيد من يفعل ماذا بمتى يظهر مخاطر.' },
      { en: 'Rosters belong to scheduling meetings, not post-rounds huddles.', ar: 'جداول تنتمي اجتماعات جدولة، لا اجتماعات بعد جولات.' },
      { en: 'Incident reports need separate time and factual detail.', ar: 'تقارير حوادث تحتاج وقتاً منفصلاً وتفاصيل واقعية.' },
    ],
  },
  'q-L16-018-10': {
    vignette: { en: 'Mobility and nutrition plans lag behind medical decisions daily.', ar: 'خطط حركة وتغذية تتأخر خلف قرارات طبية يومياً.' },
    optionRationales: [
      { en: 'Correct — pharmacy and allied health often missing despite outcome impact.', ar: 'صحيح — صيدلة وصحة مساندة مفقودتان غالباً رغم أثر نتائج.' },
      { en: 'Administration absence rarely changes todays bedside plan directly.', ar: 'غياب إدارة نادراً ما يغير خطة سرير اليوم مباشرة.' },
      { en: 'Security presence does not shape clinical recovery plans.', ar: 'حضور أمن لا يشكل خطط تعافٍ سريرية.' },
      { en: 'Billing officers affect charges, not patient recovery outcomes.', ar: 'موظفو فوترة يؤثرون رسوماً، لا نتائج تعافي مريض.' },
    ],
  },
  'q-L16-018-11': {
    vignette: { en: 'A nurse prepares notes before rounds reach her bay.', ar: 'ممرضة تجهز ملاحظات قبل وصول جولات لجناحها.' },
    optionRationales: [
      { en: 'Entire records for everyone cannot fit round time available.', ar: 'سجلات كاملة للجميع لا تناسب وقت جولة متاحاً.' },
      { en: 'Correct — structured summary, concerns and clear question influence plan.', ar: 'صحيح — ملخص منظم ومخاوف وسؤال واضح يؤثرون خطة.' },
      { en: 'Waiting silently surrenders nursing knowledge team needs most.', ar: 'انتظار صامت يستسلم معرفة تمريض يحتاجها فريق أكثر.' },
      { en: 'Discharge date alone ignores deterioration, symptoms and concerns.', ar: 'تاريخ خروج وحده يتجاهل تدهوراً وأعراضاً ومخاوف.' },
    ],
  },
  'q-L16-018-12': {
    vignette: { en: 'Months of new rounds are reviewed by unit leaders.', ar: 'أشهر جولات جديدة تُراجع بقادة وحدة.' },
    optionRationales: [
      { en: 'Fast meetings can still produce conflicting duplicated plans.', ar: 'اجتماعات سريعة قد تنتج خططاً متعارضة مكررة ما زالت.' },
      { en: 'Correct — fewer duplicates, conflicts and clearer discharge plans prove effectiveness.', ar: 'صحيح — تكرارات وتعارضات أقل وخطط خروج أوضح تثبت فعالية.' },
      { en: 'Senior-only speaking signals hierarchy, not coordinated effective care.', ar: 'كلام كبار فقط يشير تسلسلاً، لا رعاية منسقة فعالة.' },
      { en: 'High attendance without changed outcomes is theatre, not effectiveness.', ar: 'حضور عالٍ دون نتائج متغيرة مسرح، لا فعالية.' },
    ],
  },
  // quiz-NV-L16-019 — Managing Difficult Conversations with Staff
  'q-L16-019-01': {
    vignette: { en: 'A leader postpones feedback for the third week running.', ar: 'قائدة تؤجل تغذية للأسبوع الثالث على التوالي.' },
    optionRationales: [
      { en: 'Facts are usually known; courage to speak is missing.', ar: 'حقائق معروفة عادة؛ شجاعة كلام مفقودة.' },
      { en: 'Correct — fear of damaging relationship or being disliked drives avoidance.', ar: 'صحيح — خوف إضرار علاقة أو كره يقود تجنباً.' },
      { en: 'Leaders hold authority and duty to address performance.', ar: 'قادة يملكون سلطة وواجب معالجة أداء.' },
      { en: 'Writing preference rarely explains weeks of total silence.', ar: 'تفضيل كتابة نادراً ما يفسر أسابيع صمت كامل.' },
    ],
  },
  'q-L16-019-02': {
    vignette: { en: 'A manager opens a conversation about late medicine rounds.', ar: 'مديرة تفتح محادثة عن جولات دواء متأخرة.' },
    optionRationales: [
      { en: 'Attitude labels accuse character and trigger immediate defensive denial.', ar: 'أوصاف موقف تتهم شخصية وتثير إنكاراً دفاعياً فورياً.' },
      { en: 'Correct — direct factual purpose sets up a solvable problem discussion.', ar: 'صحيح — غرض واقعي مباشر يهيئ نقاش مشكلة قابلة للحل.' },
      { en: 'Small-talk ambush feels manipulative once real purpose lands.', ar: 'كمين حديث صغير يبدو تلاعبياً بمجرد وصول غرض حقيقي.' },
      { en: 'Sit-down seriousness frightens before facts are even stated.', ar: 'جدية اجلس تخيف قبل قول حقائق حتى.' },
    ],
  },
  'q-L16-019-03': {
    vignette: { en: 'Tears come midway through a performance conversation today.', ar: 'دموع تأتي منتصف محادثة أداء اليوم.' },
    optionRationales: [
      { en: 'Rushing through tears ensures nothing said is actually heard.', ar: 'اندفاع عبر دموع يضمن لا شيء يقال يُسمع فعلاً.' },
      { en: 'Correct — pause, acknowledge emotion, allow moment before continuing together.', ar: 'صحيح — توقف واعترف بعاطفة واسمح لحظة قبل استمرار معاً.' },
      { en: 'Permanent ending leaves performance problem completely unaddressed forever.', ar: 'إنهاء دائم يترك مشكلة أداء دون معالجة تماماً للأبد.' },
      { en: 'Control-yourself shaming destroys trust and future honest conversation.', ar: 'إخجال تحكم بنفسك يدمر ثقة ومحادثة صادقة مستقبلية.' },
    ],
  },
  'q-L16-019-04': {
    vignette: { en: 'A leader plans the flow of a structured conversation.', ar: 'قائدة تخطط تدفق محادثة منظمة.' },
    optionRationales: [
      { en: 'Agreeing steps before hearing response imposes, not agrees.', ar: 'اتفاق خطوات قبل سماع رد يفرض، لا يتفق.' },
      { en: 'Correct — facts, then listening, then agreed next steps follow.', ar: 'صحيح — حقائق ثم إصغاء ثم خطوات تالية متفق عليها تتبع.' },
      { en: 'Avoiding next steps leaves conversation warm but completely changeless.', ar: 'تجنب خطوات تالية يترك محادثة دافئة لكن دون تغيير تماماً.' },
      { en: 'Opinions and defence close ears before facts land.', ar: 'آراء ودفاع يغلقان آذاناً قبل وصول حقائق.' },
    ],
  },
  'q-L16-019-05': {
    vignette: { en: 'Bad news is softened with promises nobody can keep.', ar: 'أخبار سيئة تُليّن بوعود لا يستطيع أحد حفظها.' },
    optionRationales: [
      { en: 'Time spent is minor beside betrayal felt later.', ar: 'وقت منفق صغير بجانب خيانة محسوسة لاحقاً.' },
      { en: 'Correct — false reassurance destroys trust when truth eventually emerges.', ar: 'صحيح — طمأنينة كاذبة تدمر ثقة حين تظهر حقيقة أخيراً.' },
      { en: 'Documentation duties do not explain why reassurance harms.', ar: 'واجبات توثيق لا تفسر لماذا طمأنينة تؤذي.' },
      { en: 'Employment law is not the main trust mechanism here.', ar: 'قانون توظيف ليس آلية ثقة رئيسية هنا.' },
    ],
  },
  'q-L16-019-06': {
    vignette: { en: 'Voices rise and a staff member makes threats aloud.', ar: 'أصوات ترتفع وعضو طاقم يطلق تهديدات بصوت عالٍ.' },
    optionRationales: [
      { en: 'Continuing through threats endangers everyone in the room.', ar: 'استمرار عبر تهديدات يعرض الجميع في غرفة للخطر.' },
      { en: 'Correct — end conversation, ensure safety, follow unacceptable-behaviour policy.', ar: 'صحيح — أنهِ محادثة واضمن سلامة واتبع سياسة سلوك غير مقبول.' },
      { en: 'Shouting back escalates danger and models unprofessional conduct.', ar: 'صراخ رداً يصعد خطراً ويمثل سلوكاً غير مهني.' },
      { en: 'Ignoring threats teaches they successfully end accountability conversations.', ar: 'تجاهل تهديدات يعلّم أنها تنهي محادثات مساءلة بنجاح.' },
    ],
  },
  'q-L16-019-07': {
    vignette: { en: 'Serious underperformance has just been discussed in private.', ar: 'أداء ضعيف خطير نوقش للتو بخصوصية.' },
    optionRationales: [
      { en: 'Nothing-further promises may be false and remove improvement incentive.', ar: 'وعود لا شيء لاحقاً قد تكون كاذبة وتزيل حافز تحسن.' },
      { en: 'Correct — clear plan, support, review dates and assistance access help.', ar: 'صحيح — خطة واضحة ودعم وتواريخ مراجعة ووصول مساعدة يساعدون.' },
      { en: 'Undiscussed transfer punishes and exports problem without support.', ar: 'نقل غير مناقش يعاقب ويصدر مشكلة دون دعم.' },
      { en: 'Silence alone leaves person guessing expectations and support.', ar: 'صمت وحده يترك شخصاً يخمن توقعات ودعماً.' },
    ],
  },
  'q-L16-019-08': {
    vignette: { en: 'Weeks pass while a behaviour problem continues unchallenged daily.', ar: 'أسابيع تمر بينما مشكلة سلوك تستمر دون تحدي يومياً.' },
    optionRationales: [
      { en: 'Forgotten details matter less than growing team unfairness perception.', ar: 'تفاصيل منسية تهم أقل من إدراك عدم عدالة فريق متنامٍ.' },
      { en: 'Correct — problem grows and staff lose confidence in fairness.', ar: 'صحيح — مشكلة تنمو وطاقم يفقد ثقة بعدالة.' },
      { en: 'Paperwork expiry is administration, not the human cost.', ar: 'انتهاء أوراق إدارة، لا تكلفة بشرية.' },
      { en: 'Promotion is unlikely; tolerated behaviour is the reward.', ar: 'ترقية غير محتملة؛ سلوك متسامح هو مكافأة.' },
    ],
  },
  'q-L16-019-09': {
    vignette: { en: 'A staff member explains her side of events fully.', ar: 'عضو طاقم تشرح جانبها من أحداث كاملاً.' },
    optionRationales: [
      { en: 'Constant interruption signals verdict reached before hearing evidence.', ar: 'مقاطعة مستمرة تشير حكماً وصل قبل سماع دليل.' },
      { en: 'Correct — listening fully before responding shows respect and gathers facts.', ar: 'صحيح — إصغاء كامل قبل رد يظهر احتراماً ويجمع حقائق.' },
      { en: 'Discussing afterwards with colleagues breaches conversation confidentiality badly.', ar: 'نقاش بعدها مع زملاء ينتهك سرية محادثة بشدة.' },
      { en: 'Raised voice controls room by fear, not respect.', ar: 'صوت مرتفع يتحكم غرفة بخوف، لا احترام.' },
    ],
  },
  'q-L16-019-10': {
    vignette: { en: 'An agreed change needs checking a fortnight later on.', ar: 'تغيير متفق عليه يحتاج فحصاً بعد أسبوعين.' },
    optionRationales: [
      { en: 'Total avoidance signals conversation was punishment, not support.', ar: 'تجنب كامل يشير محادثة كانت عقاباً، لا دعماً.' },
      { en: 'Correct — follow up at agreed time and check progress.', ar: 'صحيح — تابع بوقت متفق عليه وافحص تقدماً.' },
      { en: 'Telling team breaches privacy and humiliates the person.', ar: 'قول فريق ينتهك خصوصية ويهين شخصاً.' },
      { en: 'Assuming resolution misses relapse and support needs entirely.', ar: 'افتراض حل يفوت انتكاساً واحتياجات دعم تماماً.' },
    ],
  },
  'q-L16-019-11': {
    vignette: { en: 'Unsafe practice repeats after informal feedback and support given.', ar: 'ممارسة غير آمنة تتكرر بعد تغذية غير رسمية ودعم معطى.' },
    optionRationales: [
      { en: 'First minor lateness needs conversation, not formal process.', ar: 'تأخر بسيط أول يحتاج محادثة، لا عملية رسمية.' },
      { en: 'Correct — repeated unsafe pattern after feedback requires formal documented process.', ar: 'صحيح — نمط غير آمن متكرر بعد تغذية يتطلب عملية رسمية موثقة.' },
      { en: 'Leave requests are routine management, not performance discipline.', ar: 'طلبات إجازة إدارة روتينية، لا تأديب أداء.' },
      { en: 'Policy questions are learning, deserving a helpful answer.', ar: 'أسئلة سياسة تعلم، تستحق إجابة مساعدة.' },
    ],
  },
  'q-L16-019-12': {
    vignette: { en: 'A leader prepares to deliver disappointing news tomorrow morning.', ar: 'قائدة تستعد لتقديم أخبار مخيبة صباح غد.' },
    optionRationales: [
      { en: 'Reactions cannot be scripted; controlling them invites false performance.', ar: 'ردود لا يمكن كتابتها؛ تحكم بها يدعو أداء كاذباً.' },
      { en: 'Correct — facts, purpose, support options, private setting and time prepared.', ar: 'صحيح — حقائق وغرض وخيارات دعم وإعداد خاص ووقت مجهزون.' },
      { en: 'Several colleagues feel like ambush and breach privacy.', ar: 'زملاء عدة يبدون كميناً وينتهكون خصوصية.' },
      { en: 'Busiest-time scheduling guarantees rushed, overheard, inhumane delivery.', ar: 'جدولة وقت أزدحم تضمن تقديماً متعجلاً مسموعاً غير إنساني.' },
    ],
  },
  // quiz-NV-L16-020 — Patient Safety Culture and Just Culture
  'q-L16-020-01': {
    vignette: { en: 'Leaders survey staff about speaking up and teamwork climate.', ar: 'قادة يستطلعون طاقماً عن كلام ومناخ عمل فريق.' },
    optionRationales: [
      { en: 'Poster counts measure printing, not lived safety culture.', ar: 'أعداد ملصقات تقيس طباعة، لا ثقافة سلامة معاشة.' },
      { en: 'Correct — staff perceptions of teamwork, openness, feedback and staffing measure culture.', ar: 'صحيح — إدراكات طاقم عمل فريق وانفتاح وتغذية وتوظيف تقيس ثقافة.' },
      { en: 'Policy volume can coexist with total reporting fear.', ar: 'حجم سياسات قد يتعايش مع خوف إبلاغ كامل.' },
      { en: 'Accreditation dates say nothing about daily openness experienced.', ar: 'تواريخ اعتماد لا تقول شيئاً عن انفتاح يومي معاش.' },
    ],
  },
  'q-L16-020-02': {
    vignette: { en: 'A slip occurs despite following the correct process carefully.', ar: 'زلّة تحدث رغم اتباع عملية صحيحة بعناية.' },
    optionRationales: [
      { en: 'Warning for unintended slip teaches concealment, not safer care.', ar: 'تحذير لزلّة غير مقصودة يعلّم إخفاء، لا رعاية آمنة.' },
      { en: 'Correct — support person and review system allowing the slip.', ar: 'صحيح — ادعم شخصاً وراجع نظاماً سمح بزلّة.' },
      { en: 'Suspension punishes human error and silences future reporting.', ar: 'إيقاف يعاقب خطأ بشرياً ويسكت إبلاغاً مستقبلياً.' },
      { en: 'Regulator referral is disproportionate for honest process-following slips.', ar: 'إحالة منظم غير متناسبة لزلّات صادقة متبعة عملية.' },
    ],
  },
  'q-L16-020-03': {
    vignette: { en: 'A nurse works impaired despite knowing the obvious risk.', ar: 'ممرضة تعمل ضعيفة رغم معرفة خطر واضح.' },
    optionRationales: [
      { en: 'One forgotten observation is human error needing system support.', ar: 'ملاحظة منسية واحدة خطأ بشري يحتاج دعم نظام.' },
      { en: 'Correct — knowingly ignoring substantial risk is reckless behaviour warranting sanction.', ar: 'صحيح — تجاهل خطر كبير عن علم سلوك متهور يستحق جزاء.' },
      { en: 'Unrecognised shortcut risk is at-risk behaviour needing coaching.', ar: 'خطر اختصار غير مدرك سلوك خطر يحتاج تدريباً.' },
      { en: 'Reporting concerns is protected behaviour culture depends upon.', ar: 'إبلاغ مخاوف سلوك محمي تعتمد عليه ثقافة.' },
    ],
  },
  'q-L16-020-04': {
    vignette: { en: 'A wrong medicine is caught moments before administration today.', ar: 'دواء خاطئ يُلتقط لحظات قبل إعطاء اليوم.' },
    optionRationales: [
      { en: 'Near misses reveal systems, not simply careless individuals.', ar: 'حوادث قريبة تكشف أنظمة، لا أفراداً مهملين ببساطة.' },
      { en: 'Correct — numerous near misses reveal weaknesses before harm occurs.', ar: 'صحيح — حوادث قريبة عديدة تكشف ضعفاً قبل حدوث ضرر.' },
      { en: 'Near-miss learning complements investigations, never replaces serious ones.', ar: 'تعلم حادث قريب يكمل تحقيقات، لا يستبدل خطيرة أبداً.' },
      { en: 'Legal duty is not their main learning value.', ar: 'واجب قانوني ليس قيمة تعلمهم الرئيسية.' },
    ],
  },
  'q-L16-020-05': {
    vignette: { en: 'Incident forms pile up while practice stays exactly unchanged.', ar: 'نماذج حوادث تتراكم بينما ممارسة تبقى دون تغيير تماماً.' },
    optionRationales: [
      { en: 'Excellent culture changes systems in response to reports.', ar: 'ثقافة ممتازة تغير أنظمة استجابة لتقارير.' },
      { en: 'Correct — reporting without learning loop collects data, repeats harm.', ar: 'صحيح — إبلاغ دون حلقة تعلم يجمع بيانات ويكرر ضرراً.' },
      { en: 'Psychological safety is not excessive when learning absent.', ar: 'سلامة نفسية ليست مفرطة حين يغيب تعلم.' },
      { en: 'Documentation exists abundantly; action and feedback are missing.', ar: 'توثيق موجود بوفرة؛ إجراء وتغذية مفقودان.' },
    ],
  },
  'q-L16-020-06': {
    vignette: { en: 'A reporter hears what changed because she spoke up.', ar: 'مبلغة تسمع ما تغير لأنها تكلمت.' },
    optionRationales: [
      { en: 'Punishing reporter deters reporting, not the underlying risk.', ar: 'معاقبة مبلغة تردع إبلاغاً، لا خطراً كامناً.' },
      { en: 'Correct — thanking reporter and sharing change closes loop visibly.', ar: 'صحيح — شكر مبلغة ومشاركة تغيير يغلقان حلقة ظاهراً.' },
      { en: 'Total secrecy prevents team learning from reported risks.', ar: 'سرية كاملة تمنع تعلم فريق من مخاطر مبلغة.' },
      { en: 'Discouraging embarrassing reports protects image over patient safety.', ar: 'تثبيط تقارير محرجة يحمي صورة فوق سلامة مريض.' },
    ],
  },
  'q-L16-020-07': {
    vignette: { en: 'Alerts are routinely bypassed because they fire constantly daily.', ar: 'تنبيهات تُتجاوز روتينياً لأنها تنطلق باستمرار يومياً.' },
    optionRationales: [
      { en: 'Dismissal ignores process design making shortcut feel necessary.', ar: 'فصل يتجاهل تصميم عملية يجعل اختصاراً يبدو ضرورياً.' },
      { en: 'Correct — coach person and redesign process tempting the shortcut.', ar: 'صحيح — درّب شخصاً وأعد تصميم عملية تغري اختصاراً.' },
      { en: 'No response normalises bypass until harm eventually occurs.', ar: 'لا رد يطبع تجاوزاً حتى يحدث ضرر أخيراً.' },
      { en: 'Police involvement is absurd for alert-fatigue workaround behaviour.', ar: 'تدخل شرطة عبثي لسلوك التفاف إجهاد تنبيه.' },
    ],
  },
  'q-L16-020-08': {
    vignette: { en: 'Staff weigh whether raising a concern feels personally safe.', ar: 'طاقم يزن هل إثارة قلق تبدو آمنة شخصياً.' },
    optionRationales: [
      { en: 'Safety rules still matter; voice makes them workable.', ar: 'قواعد سلامة ما زالت تهم؛ صوت يجعلها قابلة للعمل.' },
      { en: 'Correct — without psychological safety, reporting and speaking up stop.', ar: 'صحيح — دون سلامة نفسية، إبلاغ وكلام يتوقفان.' },
      { en: 'Errors still happen; safety makes them visible earlier.', ar: 'أخطاء ما زالت تحدث؛ سلامة تجعلها ظاهرة مبكراً.' },
      { en: 'Leadership creates safety; safety never replaces leadership responsibility.', ar: 'قيادة تخلق سلامة؛ سلامة لا تستبدل مسؤولية قيادة أبداً.' },
    ],
  },
  'q-L16-020-09': {
    vignette: { en: 'A serious event review gathers everyone who was involved.', ar: 'مراجعة حدث خطير تجمع كل من كان مشاركاً.' },
    optionRationales: [
      { en: 'Filing away buries learning other units desperately need.', ar: 'حفظ بعيداً يدفن تعلماً تحتاجه وحدات أخرى بشدة.' },
      { en: 'Correct — structured after-action review, shared widely, embeds organisational learning.', ar: 'صحيح — مراجعة بعد إجراء منظمة مشتركة واسعاً ترسخ تعلماً تنظيمياً.' },
      { en: 'Discipline silences witnesses and hides system causes completely.', ar: 'تأديب يسكت شهوداً ويخفي أسباب نظام تماماً.' },
      { en: 'Deleting audit data falsifies the safety record itself.', ar: 'حذف بيانات تدقيق يزور سجل سلامة نفسه.' },
    ],
  },
  'q-L16-020-10': {
    vignette: { en: 'A nurse owns her error while system fixes proceed.', ar: 'ممرضة تملك خطأها بينما إصلاحات نظام تمضي.' },
    optionRationales: [
      { en: 'Blame shames person; accountability answers for choices made.', ar: 'لوم يخجل شخصاً؛ مساءلة تجيب عن خيارات متخذة.' },
      { en: 'Correct — accountability without blame is exactly just culture aim.', ar: 'صحيح — مساءلة دون لوم هدف ثقافة عادلة تماماً.' },
      { en: 'Punishment is one tool, not proof accountability exists.', ar: 'عقاب أداة واحدة، لا إثبات مساءلة موجودة.' },
      { en: 'Reckless choices remain individually accountable under just culture.', ar: 'خيارات متهورة تبقى مساءلة فردياً تحت ثقافة عادلة.' },
    ],
  },
  'q-L16-020-11': {
    vignette: { en: 'Pressure mounts to skip a safety check this shift.', ar: 'ضغط يتصاعد لتخطي فحص سلامة هذه الوردية.' },
    optionRationales: [
      { en: 'Agreeing under pressure teaches standards bend whenever busy.', ar: 'موافقة تحت ضغط تعلّم معايير تنحني حين انشغال.' },
      { en: 'Correct — support check, fix workload cause, standard holds clearly.', ar: 'صحيح — ادعم فحصاً وأصلح سبب عبء ومعيار يصمد بوضوح.' },
      { en: 'Leader silence leaves nurse carrying risk alone unsupported.', ar: 'صمت قائد يترك ممرضة تحمل خطراً وحدها دون دعم.' },
      { en: 'Moving nurse punishes raising workload and hides cause.', ar: 'نقل ممرضة يعاقب إثارة عبء ويخفي سبباً.' },
    ],
  },
  'q-L16-020-12': {
    vignette: { en: 'Reporting rises alongside visible system changes each quarter.', ar: 'إبلاغ يرتفع بجانب تغييرات نظام ظاهرة كل ربع.' },
    optionRationales: [
      { en: 'Few reports usually signal fear, not absence of risk.', ar: 'تقارير قليلة تشير خوفاً عادة، لا غياب خطر.' },
      { en: 'Correct — high reporting plus system change indicates mature culture.', ar: 'صحيح — إبلاغ عالٍ مع تغيير نظام يشير ثقافة ناضجة.' },
      { en: 'Stable staffing can coexist with silent unsafe practice.', ar: 'توظيف مستقر قد يتعايش مع ممارسة غير آمنة صامتة.' },
      { en: 'No complaints may mean patients fear complaining too.', ar: 'لا شكاوى قد تعني مرضى يخافون شكوى أيضاً.' },
    ],
  },
  // quiz-NV-L16-021 — Incident Reporting and Learning from Errors
  'q-L16-021-01': {
    vignette: { en: 'A wrong medicine is stopped at the bedside check.', ar: 'دواء خاطئ يُوقف عند فحص جانب سرير.' },
    optionRationales: [
      { en: 'Moderate-harm incidents matter, but question asks no-harm value.', ar: 'حوادث ضرر متوسط تهم، لكن سؤال يسأل قيمة لا ضرر.' },
      { en: 'Correct — near miss reveals live failure before harm version happens.', ar: 'صحيح — حادث قريب يكشف فشلاً حياً قبل نسخة ضرر.' },
      { en: 'Food complaints rarely reveal medication system weaknesses directly.', ar: 'شكاوى طعام نادراً ما تكشف ضعف نظام دواء مباشرة.' },
      { en: 'Rota errors matter administratively, not as clinical near misses.', ar: 'أخطاء جدول تهم إدارياً، لا كحوادث سريرية قريبة.' },
    ],
  },
  'q-L16-021-02': {
    vignette: { en: 'A patient deteriorates immediately after a safety incident occurs.', ar: 'مريض يتدهور فوراً بعد حدوث حادث سلامة.' },
    optionRationales: [
      { en: 'Forms wait while a deteriorating patient needs treatment now.', ar: 'نماذج تنتظر بينما مريض متدهور يحتاج علاجاً الآن.' },
      { en: 'Correct — stabilise and assess patient before documentation or investigation.', ar: 'صحيح — ثبّت وقيم مريضاً قبل توثيق أو تحقيق.' },
      { en: 'Media offices never outrank a deteriorating patient clinically.', ar: 'مكاتب إعلام لا تتفوق مريضاً متدهوراً سريرياً أبداً.' },
      { en: 'Witness interviews follow patient stabilisation, not precede it.', ar: 'مقابلات شهود تتبع تثبيت مريض، لا تسبقه.' },
    ],
  },
  'q-L16-021-03': {
    vignette: { en: 'A family asks what went wrong during treatment yesterday.', ar: 'عائلة تسأل ما أخطأ أثناء علاج أمس.' },
    optionRationales: [
      { en: 'Avoiding disclosure breeds complaints and destroys trust completely.', ar: 'تجنب إفصاح يولد شكاوى ويدمر ثقة تماماً.' },
      { en: 'Correct — honest timely disclosure is a duty of candour.', ar: 'صحيح — إفصاح صادق في وقته واجب صراحة.' },
      { en: 'Waiting months for investigation leaves family in darkness.', ar: 'انتظار أشهر تحقيق يترك عائلة في ظلام.' },
      { en: 'Nurses share disclosure duties within team communication responsibilities.', ar: 'ممرضات يشاركن واجبات إفصاح داخل مسؤوليات تواصل فريق.' },
    ],
  },
  'q-L16-021-04': {
    vignette: { en: 'A nurse writes an incident entry after a medicine error.', ar: 'ممرضة تكتب إدخال حادث بعد خطأ دواء.' },
    optionRationales: [
      { en: 'Careless labels blame person and omit usable timed facts.', ar: 'أوصاف إهمال تلوم شخصاً وتحذف حقائق مؤقتة قابلة للاستخدام.' },
      { en: 'Correct — factual timed specific entry without blame supports learning.', ar: 'صحيح — إدخال واقعي مؤقت محدد دون لوم يدعم تعلماً.' },
      { en: 'Vague something-wrong entries cannot be investigated or learned from.', ar: 'إدخالات شيء خطأ غامضة لا يمكن تحقيقها أو تعلم منها.' },
      { en: 'Pharmacy generalisations are opinion, not this event facts.', ar: 'تعميمات صيدلة رأي، لا حقائق حدث هذا.' },
    ],
  },
  'q-L16-021-05': {
    vignette: { en: 'Recommendations from last year were never actually implemented anywhere.', ar: 'توصيات سنة ماضية لم تُنفذ فعلاً في أي مكان.' },
    optionRationales: [
      { en: 'Reports get written; follow-through is what usually vanishes.', ar: 'تقارير تُكتب؛ متابعة هي ما يختفي عادة.' },
      { en: 'Correct — implementing actions and re-auditing confirm improvement actually happened.', ar: 'صحيح — تنفيذ إجراءات وإعادة تدقيق يؤكدان تحسناً حدث فعلاً.' },
      { en: 'Disclosure happens; organisational action is the broken link.', ar: 'إفصاح يحدث؛ إجراء تنظيمي حلقة مكسورة.' },
      { en: 'Manager notification is routine; verified change is rarer.', ar: 'إشعار مدير روتيني؛ تغيير متحقق أندر.' },
    ],
  },
  'q-L16-021-06': {
    vignette: { en: 'A nurse involved in harm cannot sleep for weeks.', ar: 'ممرضة مشاركة في ضرر لا تستطيع نوماً لأسابيع.' },
    optionRationales: [
      { en: 'Second patient would be another harmed person, different concept.', ar: 'مريض ثانٍ شخص متأذٍ آخر، مفهوم مختلف.' },
      { en: 'Correct — involved staff member may be traumatised second victim.', ar: 'صحيح — عضو طاقم مشارك قد يكون ضحية ثانية مصدومة.' },
      { en: 'Insurers face costs, not clinical trauma needing support.', ar: 'مؤمّنون يواجهون تكاليف، لا صدمة سريرية تحتاج دعماً.' },
      { en: 'Family suffering is real but named differently here.', ar: 'معاناة عائلة حقيقية لكنها تسمى بشكل مختلف هنا.' },
    ],
  },
  'q-L16-021-07': {
    vignette: { en: 'An honest error is reported promptly by its nurse.', ar: 'خطأ صادق يُبلغ فوراً بممرضته.' },
    optionRationales: [
      { en: 'Permanent removal loses expertise and teaches concealment to others.', ar: 'إزالة دائمة تفقد خبرة وتعلّم إخفاء لآخرين.' },
      { en: 'Correct — support nurse, review process, share learning widely together.', ar: 'صحيح — ادعم ممرضة وراجع عملية وشارك تعلماً واسعاً معاً.' },
      { en: 'Be-careful exhortation fixes no process that allowed error.', ar: 'حث كن حريصاً لا يصلح عملية سمحت خطأ.' },
      { en: 'Team secrecy prevents others avoiding identical trap tomorrow.', ar: 'سرية فريق تمنع آخرين تجنب فخ متطابق غداً.' },
    ],
  },
  'q-L16-021-08': {
    vignette: { en: 'A syringe from an incident sits on the trolley.', ar: 'محقنة من حادث تجلس على عربة.' },
    optionRationales: [
      { en: 'Discarding destroys evidence explaining what actually went wrong.', ar: 'رمي يدمر دليلاً يفسر ما أخطأ فعلاً.' },
      { en: 'Correct — preserve evidence as policy directs for investigation.', ar: 'صحيح — احفظ دليلاً كما توجه سياسة لتحقيق.' },
      { en: 'Taking evidence home breaches policy and chain of custody.', ar: 'أخذ دليل منزل ينتهك سياسة وسلسلة حفظ.' },
      { en: 'Family handover contaminates evidence and creates safety risks.', ar: 'تسليم عائلة يلوث دليلاً ويخلق مخاطر سلامة.' },
    ],
  },
  'q-L16-021-09': {
    vignette: { en: 'Reporting rates stay low despite repeated safety campaigns yearly.', ar: 'معدلات إبلاغ تبقى منخفضة رغم حملات سلامة متكررة سنوياً.' },
    optionRationales: [
      { en: 'Long mandatory forms raise effort and suppress reporting rates.', ar: 'نماذج إلزامية طويلة ترفع جهداً وتقمع معدلات إبلاغ.' },
      { en: 'Correct — easy access, non-punitive framing and feedback increase reporting.', ar: 'صحيح — وصول سهل وتأطير غير عقابي وتغذية تزيد إبلاغاً.' },
      { en: 'Manager approval gates add fear and delay to reporting.', ar: 'بوابات موافقة مدير تضيف خوفاً وتأخيراً لإبلاغ.' },
      { en: 'Anonymous-only without follow-up feels futile and unlearnable.', ar: 'مجهول فقط دون متابعة يبدو عبثياً وغير قابل للتعلم.' },
    ],
  },
  'q-L16-021-10': {
    vignette: { en: 'A colleague error from last shift is discovered now.', ar: 'خطأ زميلة من وردية ماضية يُكتشف الآن.' },
    optionRationales: [
      { en: 'Protective silence leaves patient unassessed and risk unreported.', ar: 'صمت حماية يترك مريضاً غير مقيم وخطراً غير مبلغ.' },
      { en: 'Correct — assess patient, inform team, report event factually.', ar: 'صحيح — قيم مريضاً وأبلغ فريقاً وبلغ حدثاً واقعياً.' },
      { en: 'Public confrontation humiliates without helping patient assessment first.', ar: 'مواجهة علنية تهين دون مساعدة تقييم مريض أولاً.' },
      { en: 'Altering documentation is falsification and a serious professional offence.', ar: 'تغيير توثيق تزوير ومخالفة مهنية خطيرة.' },
    ],
  },
  'q-L16-021-11': {
    vignette: { en: 'Leaders decide which events merit deep investigation resources.', ar: 'قادة يقررون أحداثاً تستحق موارد تحقيق عميق.' },
    optionRationales: [
      { en: 'Every minor omission deep-dived would exhaust investigation capacity.', ar: 'كل إغفال بسيط محقق بعمق يستنزف قدرة تحقيق.' },
      { en: 'Correct — serious harm, sentinel events, high-risk near misses trigger proportionately.', ar: 'صحيح — ضرر خطير وأحداث منبهة وحوادث قريبة عالية خطر تحفز تناسبياً.' },
      { en: 'Staff complaints vary widely; severity should drive depth.', ar: 'شكاوى طاقم تختلف واسعاً؛ شدة يجب قيادة عمق.' },
      { en: 'Routine reviews monitor trends, not replace sentinel investigation.', ar: 'مراجعات روتينية تراقب اتجاهات، لا تستبدل تحقيق منبه.' },
    ],
  },
  'q-L16-021-12': {
    vignette: { en: 'A year of reporting data is presented to board.', ar: 'سنة بيانات إبلاغ تُعرض لمجلس.' },
    optionRationales: [
      { en: 'More reports show activity, not necessarily less harm.', ar: 'تقارير أكثر تظهر نشاطاً، لا ضرراً أقل بالضرورة.' },
      { en: 'Correct — measured harm-rate fall after actions proves safety improved.', ar: 'صحيح — انخفاض معدل ضرر مقاس بعد إجراءات يثبت سلامة تحسنت.' },
      { en: 'Redesigned forms are tools, not patient outcome evidence.', ar: 'نماذج معاد تصميمها أدوات، لا دليل نتيجة مريض.' },
      { en: 'Workshop attendance proves presence, not reduced patient harm.', ar: 'حضور ورشة يثبت وجوداً، لا ضرر مريض منخفضاً.' },
    ],
  },
  // quiz-NV-L16-022 — Root Cause Analysis and Systems Thinking
  'q-L16-022-01': {
    vignette: { en: 'Investigators map staffing, workflow and equipment around an error.', ar: 'محققون يرسمون توظيفاً وسير عمل ومعدات حول خطأ.' },
    optionRationales: [
      { en: 'Person-hunting ends inquiry before design causes are found.', ar: 'صيد شخص ينهي استفساراً قبل إيجاد أسباب تصميم.' },
      { en: 'Correct — systems thinking asks how work design made error likely.', ar: 'صحيح — تفكير أنظمة يسأل كيف جعل تصميم عمل خطأ محتملاً.' },
      { en: 'Vigilance exhortation ignores limits of human attention design.', ar: 'حث يقظة يتجاهل حدود تصميم انتباه بشري.' },
      { en: 'Less documentation removes information defences rely upon daily.', ar: 'توثيق أقل يزيل معلومات تعتمد عليها دفاعات يومياً.' },
    ],
  },
  'q-L16-022-02': {
    vignette: { en: 'An investigation team begins after a serious harm event.', ar: 'فريق تحقيق يبدأ بعد حدث ضرر خطير.' },
    optionRationales: [
      { en: 'Punish-first destroys witness candour investigations depend upon completely.', ar: 'عقاب أولاً يدمر صراحة شهود تعتمد عليها تحقيقات تماماً.' },
      { en: 'Correct — timeline, repeated why, contributing factors, agreed actions sequence.', ar: 'صحيح — خط زمني ولماذا متكرر وعوامل مساهمة وإجراءات متفق عليها تسلسل.' },
      { en: 'One witness cannot reveal system-wide contributing factors reliably.', ar: 'شاهد واحد لا يكشف عوامل مساهمة نظام واسع بموثوقية.' },
      { en: 'Policy change without analysis may fix wrong cause.', ar: 'تغيير سياسة دون تحليل قد يصلح سبباً خاطئاً.' },
    ],
  },
  'q-L16-022-03': {
    vignette: { en: 'Leaders choose between reminders and redesigning a connector system.', ar: 'قادة يختارون بين تذكيرات وإعادة تصميم نظام موصل.' },
    optionRationales: [
      { en: 'Careful emails fade within days and change no design.', ar: 'رسائل حريصة تبهت خلال أيام ولا تغير تصميماً.' },
      { en: 'Correct — forcing function makes incorrect action impossible by design.', ar: 'صحيح — وظيفة إجبار تجعل إجراء خاطئاً مستحيلاً بتصميم.' },
      { en: 'Posters become wallpaper staff stop seeing within weeks.', ar: 'ملصقات تصبح ورق حائط يتوقف طاقم رؤيته خلال أسابيع.' },
      { en: 'Education decays and misses new starters joining later.', ar: 'تعليم يتحلل ويفوت مبتدئين جدد ينضمون لاحقاً.' },
    ],
  },
  'q-L16-022-04': {
    vignette: { en: 'Reviewers judge decisions knowing the patient died afterwards.', ar: 'مراجعون يحكمون قرارات عارفين مريضاً مات بعدها.' },
    optionRationales: [
      { en: 'Correct — knowing outcome makes past decisions seem obviously wrong.', ar: 'صحيح — معرفة نتيجة تجعل قرارات ماضية تبدو خاطئة بوضوح.' },
      { en: 'Forgotten timelines are memory failure, not hindsight bias.', ar: 'خطوط زمنية منسية فشل ذاكرة، لا تحيز إدراك متأخر.' },
      { en: 'Patient cooperation is unrelated to reviewer outcome knowledge.', ar: 'تعاون مريض لا علاقة له بمعرفة مراجع نتيجة.' },
      { en: 'Late reports delay learning but define different problem.', ar: 'تقارير متأخرة تؤخر تعلماً لكنها تعرف مشكلة مختلفة.' },
    ],
  },
  'q-L16-022-05': {
    vignette: { en: 'A pump library lacks a newly introduced concentration option.', ar: 'مكتبة مضخة تفتقر خيار تركيز مدخل حديثاً.' },
    optionRationales: [
      { en: 'Correct — missing pump-library concentration is a system contributing factor.', ar: 'صحيح — تركيز مكتبة مضخة مفقود عامل نظام مساهم.' },
      { en: 'Tiredness is context; design should tolerate predictable human fatigue.', ar: 'تعب سياق؛ تصميم يجب تحمل إجهاد بشري متوقع.' },
      { en: 'Room location alone causes nothing without system interaction.', ar: 'موقع غرفة وحده لا يسبب شيئاً دون تفاعل نظام.' },
      { en: 'Night shift timing is context, not a cause itself.', ar: 'توقيت وردية ليل سياق، لا سبب بحد ذاته.' },
    ],
  },
  'q-L16-022-06': {
    vignette: { en: 'A year later, leaders check whether analysis worked.', ar: 'بعد سنة، قادة يفحصون هل تحليل نجح.' },
    optionRationales: [
      { en: 'On-time reports can still leave risk completely unchanged.', ar: 'تقارير في وقتها قد تترك خطراً دون تغيير تماماً.' },
      { en: 'Correct — event impossible or much less likely proves success.', ar: 'صحيح — حدث مستحيل أو أقل احتمالاً بكثير يثبت نجاحاً.' },
      { en: 'Meeting counts measure activity, not risk reduction achieved.', ar: 'أعداد اجتماعات تقيس نشاطاً، لا خفض خطر محققاً.' },
      { en: 'Emailed findings without strong actions change little practice.', ar: 'نتائج مرسلة دون إجراءات قوية تغير ممارسة قليلاً.' },
    ],
  },
  'q-L16-022-07': {
    vignette: { en: 'Frontline nurses describe workarounds managers never knew existed.', ar: 'ممرضات أماميات يصفن حلولاً التفافية لم يعرفها مديرون أبداً.' },
    optionRationales: [
      { en: 'Discipline hunting silences the knowledge investigation needs most.', ar: 'صيد تأديب يسكت معرفة يحتاجها تحقيق أكثر.' },
      { en: 'Correct — frontline staff know actual work, including risky workarounds.', ar: 'صحيح — طاقم أمامي يعرف عملاً فعلياً، شاملاً حلولاً خطرة.' },
      { en: 'Union representation may help, but knowledge is reason.', ar: 'تمثيل نقابة قد يساعد، لكن معرفة هي سبب.' },
      { en: 'Speed without frontline truth produces fast wrong conclusions.', ar: 'سرعة دون حقيقة أمامية تنتج استنتاجات خاطئة سريعة.' },
    ],
  },
  'q-L16-022-08': {
    vignette: { en: 'Double checks, alerts and protocols all failed one night.', ar: 'فحوص مزدوجة وتنبيهات وبروتوكولات فشلت كلها ليلة واحدة.' },
    optionRationales: [
      { en: 'Event cost is finance, not defence-layer analysis purpose.', ar: 'تكلفة حدث مالية، لا غرض تحليل طبقات دفاع.' },
      { en: 'Correct — barrier analysis asks which defences failed and why.', ar: 'صحيح — تحليل حواجز يسأل دفاعات فشلت ولماذا.' },
      { en: 'Duty roster names people, not why defences collapsed.', ar: 'جدول واجب يسمي ناساً، لا لماذا انهارت دفاعات.' },
      { en: 'Signed policies can still fail completely in practice.', ar: 'سياسات موقعة قد تفشل تماماً في ممارسة ما زالت.' },
    ],
  },
  'q-L16-022-09': {
    vignette: { en: 'A recommendation list circulates with no owners attached anywhere.', ar: 'قائمة توصيات تدور دون مالكين مرفقين في أي مكان.' },
    optionRationales: [
      { en: 'Ownerless actions drift while everyone assumes someone else acts.', ar: 'إجراءات بلا مالك تنجرف بينما يفترض الجميع آخر يتصرف.' },
      { en: 'Correct — no owner or deadline means implementation rarely verified.', ar: 'صحيح — لا مالك أو موعد يعني تنفيذاً نادراً ما يتحقق.' },
      { en: 'Safety improves through done actions, not listed intentions.', ar: 'سلامة تتحسن بإجراءات منجزة، لا نوايا مدرجة.' },
      { en: 'Audits need owners and dates to check against.', ar: 'تدقيقات تحتاج مالكين وتواريخ للفحص ضدها.' },
    ],
  },
  'q-L16-022-10': {
    vignette: { en: 'System causes and a reckless choice both contributed here.', ar: 'أسباب نظام وخيار متهور ساهما معاً هنا.' },
    optionRationales: [
      { en: 'Systems thinking never erases responsibility for reckless choices.', ar: 'تفكير أنظمة لا يمحو مسؤولية خيارات متهورة أبداً.' },
      { en: 'Correct — explain system, retain accountability for reckless behaviour still.', ar: 'صحيح — اشرح نظاماً واحتفظ مساءلة سلوك متهور ما زالت.' },
      { en: 'Blame alone leaves design trap ready for next person.', ar: 'لوم وحده يترك فخ تصميم جاهزاً لشخص تالٍ.' },
      { en: 'Staffing, communication and workflow are systems too, beyond equipment.', ar: 'توظيف وتواصل وسير عمل أنظمة أيضاً، خارج معدات.' },
    ],
  },
  'q-L16-022-11': {
    vignette: { en: 'A unit debates medicine-error prevention investments this year.', ar: 'وحدة تناقش استثمارات منع خطأ دواء هذا العام.' },
    optionRationales: [
      { en: 'Barcode scanning physically verifies medicine at administration moment.', ar: 'مسح باركود يتحقق دواء فيزيائياً عند لحظة إعطاء.' },
      { en: 'Correct — memo reminders are weakest, changing no system design.', ar: 'صحيح — تذكيرات مذكرة أضعف، لا تغير تصميم نظام.' },
      { en: 'Standard concentrations remove calculation variation that breeds errors.', ar: 'تركيزات قياسية تزيل تنوع حساب يولد أخطاء.' },
      { en: 'Separating look-alikes prevents selection errors at shelf physically.', ar: 'فصل متشابهات يمنع أخطاء اختيار عند رف فيزيائياً.' },
    ],
  },
  'q-L16-022-12': {
    vignette: { en: 'A serious event response is designed by senior leaders.', ar: 'استجابة حدث خطير تُصمم بقادة كبار.' },
    optionRationales: [
      { en: 'Disciplining one person leaves system trap fully armed.', ar: 'تأديب شخص واحد يترك فخ نظام مسلحاً كاملاً.' },
      { en: 'Correct — support, analyse factors, strong actions, audit effect together.', ar: 'صحيح — دعم وتحليل عوامل وإجراءات قوية وتدقيق أثر معاً.' },
      { en: 'Longer policies add reading burden without redesigning work.', ar: 'سياسات أطول تضيف عبء قراءة دون إعادة تصميم عمل.' },
      { en: 'Permanent extra supervision is costly and rarely sustainable.', ar: 'إشراف إضافي دائم مكلف ونادراً ما مستدام.' },
    ],
  },
  // quiz-NV-L16-023 — Sentinel Events and Never Events
  'q-L16-023-01': {
    vignette: { en: 'Unexpected serious harm triggers urgent organisational investigation immediately today.', ar: 'ضرر خطير غير متوقع يحفز تحقيقاً تنظيمياً عاجلاً فوراً اليوم.' },
    optionRationales: [
      { en: 'Any reported incident includes trivial no-harm events too.', ar: 'أي حادث مبلغ يشمل أحداثاً تافهة بلا ضرر أيضاً.' },
      { en: 'Correct — unexpected death or serious harm risk defines sentinel events.', ar: 'صحيح — وفاة غير متوقعة أو خطر ضرر خطير يعرف أحداثاً منبهة.' },
      { en: 'Family complaints need response, not sentinel classification automatically.', ar: 'شكاوى عائلة تحتاج رداً، لا تصنيف منبه تلقائياً.' },
      { en: 'Staffing shortfalls are risks, not sentinel events themselves.', ar: 'نقص توظيف مخاطر، لا أحداث منبهة بحد ذاتها.' },
    ],
  },
  'q-L16-023-02': {
    vignette: { en: 'A surgical list includes two knees needing careful identification.', ar: 'قائمة جراحية تشمل ركبتين تحتاجان تعريفاً حريصاً.' },
    optionRationales: [
      { en: 'Antibiotic rash can occur despite correct prescribing and monitoring.', ar: 'طفح مضاد حيوي قد يحدث رغم وصف ومراقبة صحيحين.' },
      { en: 'Correct — wrong-knee surgery is a recognised never event.', ar: 'صحيح — جراحة ركبة خاطئة حدث لا يجب معترف به.' },
      { en: 'Patient refusal is autonomy exercised, not a never event.', ar: 'رفض مريض استقلالية ممارسة، لا حدث لا يجب.' },
      { en: 'Routine physiotherapy delay is service issue, not never event.', ar: 'تأخر علاج طبيعي روتيني قضية خدمة، لا حدث لا يجب.' },
    ],
  },
  'q-L16-023-03': {
    vignette: { en: 'Theatre team prepares for a limb operation this morning.', ar: 'فريق مسرح يستعد لعملية طرف هذا الصباح.' },
    optionRationales: [
      { en: 'Surgeon-only verbal confirmation has no independent cross-check defence.', ar: 'تأكيد جراح شفهي فقط بلا دفاع فحص متقاطع مستقل.' },
      { en: 'Correct — site marking, checklist time-out and identity verification layer defences.', ar: 'صحيح — علامة موقع وتوقف قائمة وتحقق هوية طبقات دفاع.' },
      { en: 'Longer consent forms do not verify correct limb physically.', ar: 'نماذج موافقة أطول لا تتحقق طرفاً صحيحاً فيزيائياً.' },
      { en: 'Extra sedation removes patient voice from identity checks.', ar: 'تخدير إضافي يزيل صوت مريض من فحوص هوية.' },
    ],
  },
  'q-L16-023-04': {
    vignette: { en: 'An oral medicine is drawn up for intravenous use.', ar: 'دواء فموي يُسحب لاستخدام وريدي.' },
    optionRationales: [
      { en: 'Route change can be fatal regardless of amount adjusted.', ar: 'تغيير مسار قد يكون قاتلاً بغض نظر عن كمية معدلة.' },
      { en: 'Correct — wrong-route preparation is potential never event, stop immediately.', ar: 'صحيح — تحضير مسار خاطئ حدث لا يجب محتمل، أوقف فوراً.' },
      { en: 'Bedside nurse stopping it is immediate safety duty.', ar: 'إيقاف ممرضة سرير له واجب سلامة فوري.' },
      { en: 'Emergencies never license wrong-route administration of oral medicines.', ar: 'طوارئ لا ترخص إعطاء مسار خاطئ لأدوية فموية أبداً.' },
    ],
  },
  'q-L16-023-05': {
    vignette: { en: 'Swabs and instruments are counted before wound closure begins.', ar: 'مسحات وأدوات تُعد قبل بدء إغلاق جرح.' },
    optionRationales: [
      { en: 'Surgeon memory alone fails under fatigue and interruption.', ar: 'ذاكرة جراح وحدها تفشل تحت إجهاد ومقاطعة.' },
      { en: 'Correct — standardised counting, documented reconciliation and radiopaque detection defend reliably.', ar: 'صحيح — عد قياسي ومصالحة موثقة وكشف ظليل أشعة يدافعون بموثوقية.' },
      { en: 'Faster surgery increases retained-item risk, not reduces it.', ar: 'جراحة أسرع تزيد خطر عنصر محتجَز، لا تقلله.' },
      { en: 'Fewer theatre staff weakens independent counting cross-checks further.', ar: 'طاقم مسرح أقل يضعف فحوص عد متقاطعة مستقلة أكثر.' },
    ],
  },
  'q-L16-023-06': {
    vignette: { en: 'A faulty device batch remains in other theatres tonight.', ar: 'دفعة جهاز معيبة تبقى في مسارح أخرى الليلة.' },
    optionRationales: [
      { en: 'Waiting for full report lets identical event recur meanwhile.', ar: 'انتظار تقرير كامل يترك حدثاً متطابقاً يتكرر أثناء ذلك.' },
      { en: 'Correct — immediate organisation-wide alert prevents second identical event fast.', ar: 'صحيح — تنبيه تنظيمي فوري واسع يمنع حدثاً متطابقاً ثانياً سريعاً.' },
      { en: 'Discipline does not quarantine the dangerous batch elsewhere.', ar: 'تأديب لا يعزل دفعة خطرة في مكان آخر.' },
      { en: 'Senior-only secrecy leaves frontline teams exposed to risk.', ar: 'سرية كبار فقط تترك فرقاً أمامية معرضة لخطر.' },
    ],
  },
  'q-L16-023-07': {
    vignette: { en: 'A student asks what makes an event a never event.', ar: 'طالبة تسأل ما يجعل حدثاً حدث لا يجب.' },
    optionRationales: [
      { en: 'Unavoidable complications lack the preventability defining never events.', ar: 'مضاعفات لا مفر منها تفتقر قابلية منع تعرف أحداث لا يجب.' },
      { en: 'Correct — serious, largely preventable and reportable defines never events.', ar: 'صحيح — خطير وقابل للمنع غالباً وقابل للإبلاغ يعرف أحداث لا يجب.' },
      { en: 'Wrong-route and transfusion never events occur outside surgery.', ar: 'أحداث مسار خاطئ ونقل لا يجب تحدث خارج جراحة.' },
      { en: 'No-harm never events still need investigation and reporting.', ar: 'أحداث لا يجب بلا ضرر ما زالت تحتاج تحقيقاً وإبلاغاً.' },
    ],
  },
  'q-L16-023-08': {
    vignette: { en: 'Wrong-group blood is stopped as patient becomes unwell.', ar: 'دم مجموعة خاطئة يُوقف حين يصبح مريض متوعكاً.' },
    optionRationales: [
      { en: 'Incident form waits while patient needs stabilisation now.', ar: 'نموذج حادث ينتظر بينما مريض يحتاج تثبيتاً الآن.' },
      { en: 'Correct — assess, stabilise, inform team, preserve bag and tubing.', ar: 'صحيح — قيم وثبّت وأبلغ فريقاً واحفظ كيساً وأنابيب.' },
      { en: 'Physician and team notification precede family call clinically.', ar: 'إشعار طبيب وفريق يسبق مكالمة عائلة سريرياً.' },
      { en: 'Returning bag immediately destroys evidence investigation needs preserved.', ar: 'إرجاع كيس فوراً يدمر دليلاً يحتاجه تحقيق محفوظاً.' },
    ],
  },
  'q-L16-023-09': {
    vignette: { en: 'Similar never events appear in hospitals across the country.', ar: 'أحداث لا يجب متشابهة تظهر في مستشفيات عبر بلد.' },
    optionRationales: [
      { en: 'National systems learn patterns, not allocate individual blame.', ar: 'أنظمة وطنية تتعلم أنماطاً، لا توزع لوماً فردياً.' },
      { en: 'Correct — cross-organisation patterns drive system-wide prevention design improvements.', ar: 'صحيح — أنماط عبر منظمات تقود تحسينات تصميم منع نظام واسع.' },
      { en: 'Hospital charges are finance, unrelated to national learning.', ar: 'رسوم مستشفى مالية، لا علاقة لها بتعلم وطني.' },
      { en: 'Staff reduction is not a never-event reporting purpose.', ar: 'خفض طاقم ليس غرض إبلاغ حدث لا يجب.' },
    ],
  },
  'q-L16-023-10': {
    vignette: { en: 'Checklist boxes are ticked after the procedure has finished.', ar: 'خانات قائمة تُعلّم بعد انتهاء إجراء.' },
    optionRationales: [
      { en: 'Full-team time-out is exactly what makes checklists protective.', ar: 'توقف فريق كامل هو ما يجعل قوائم حامية تماماً.' },
      { en: 'Correct — retrospective ticking removes discussion and cross-check protection.', ar: 'صحيح — تعليم بأثر رجعي يزيل نقاشاً وحماية فحص متقاطع.' },
      { en: 'Clear roles strengthen ownership of each checklist item.', ar: 'أدوار واضحة تقوي ملكية كل عنصر قائمة.' },
      { en: 'Compliance auditing exposes tick-box drift before harm occurs.', ar: 'تدقيق التزام يكشف انجراف خانات قبل حدوث ضرر.' },
    ],
  },
  'q-L16-023-11': {
    vignette: { en: 'Theatre list runs late and time-out feels expendable today.', ar: 'قائمة مسرح تتأخر وتوقف يبدو قابلاً للاستغناء اليوم.' },
    optionRationales: [
      { en: 'Skipping saves minutes and risks wrong-patient catastrophic surgery.', ar: 'تخطي يوفر دقائق ويخاطر جراحة مريض خاطئ كارثية.' },
      { en: 'Correct — insist on time-out regardless of schedule pressure always.', ar: 'صحيح — أصر على توقف بغض نظر عن ضغط جدول دائماً.' },
      { en: 'Anaesthetised patients cannot decide safety-check policy for theatre.', ar: 'مرضى مخدرون لا يستطيعون قرار سياسة فحص سلامة لمسرح.' },
      { en: 'Retrospective recording is falsification, not a time-out performed.', ar: 'تسجيل بأثر رجعي تزوير، لا توقف منفذ.' },
    ],
  },
  'q-L16-023-12': {
    vignette: { en: 'Leaders redesign a process where catastrophic error was possible.', ar: 'قادة يعيدون تصميم عملية كان خطأ كارثي ممكناً فيها.' },
    optionRationales: [
      { en: 'Vigilance fails predictably under fatigue, interruption and pressure.', ar: 'يقظة تفشل بتوقع تحت إجهاد ومقاطعة وضغط.' },
      { en: 'Correct — reliable standardised design makes error difficult or impossible.', ar: 'صحيح — تصميم قياسي موثوق يجعل خطأ صعباً أو مستحيلاً.' },
      { en: 'Punishment hides errors without redesigning the trap itself.', ar: 'عقاب يخفي أخطاء دون إعادة تصميم فخ نفسه.' },
      { en: 'More documentation burdens attention without physical error-proofing design.', ar: 'توثيق أكثر يثقل انتباهاً دون تصميم منع خطأ فيزيائي.' },
    ],
  },
};
