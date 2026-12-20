/**
 * Phase 43 question depth, batch 43 — quiz-NV-L15-028 (Stroke
 * Rehabilitation), quiz-NV-L15-029 (Cardiac Rehabilitation),
 * quiz-NV-L15-030 (Pulmonary Rehabilitation), quiz-NV-L15-031
 * (Chronic Disease Self-Management), quiz-NV-L15-032 (Diabetes
 * Self-Management in Long-Term Care) and quiz-NV-L15-033
 * (Rehabilitation After Orthopaedic Surgery and Joint Replacement).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH43_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L15-028 — Stroke Rehabilitation
  'q-L15-028-01': {
    vignette: { en: 'A helper reaches to pull a weak arm while turning a patient in bed.', ar: 'يمد مساعد يده لسحب ذراع ضعيفة أثناء تقليب مريض في السرير.' },
    optionRationales: [
      { en: 'Pulling a flaccid arm can sublux the shoulder and cause lasting pain.', ar: 'سحب ذراع رخوة قد يخلع الكتف جزئياً ويسبب ألماً دائماً.' },
      { en: 'Correct — supporting the arm and never pulling it protects the shoulder joint.', ar: 'صحيح — دعم الذراع وعدم سحبها أبداً يحمي مفصل الكتف.' },
      { en: 'A hanging unsupported arm stretches the joint capsule and invites subluxation.', ar: 'ذراع متدلية دون دعم تمد محفظة المفصل وتدعو الخلع الجزئي.' },
      { en: 'Binding it for weeks stiffens the joint and prevents recovery movement.', ar: 'ربطها لأسابيع يصلّب المفصل ويمنع حركة التعافي.' },
    ],
  },
  'q-L15-028-02': {
    vignette: { en: 'A patient does everything one-handed although the weak hand is improving.', ar: 'يفعل مريض كل شيء بيد واحدة رغم أن اليد الضعيفة تتحسن.' },
    optionRationales: [
      { en: 'Permanent paralysis is a prognosis, not the learned behaviour described.', ar: 'الشلل الدائم توقع مستقبلي، لا السلوك المكتسب الموصوف.' },
      { en: 'Correct — avoiding a recoverable limb teaches non-use and worsens recovery.', ar: 'صحيح — تجنب طرف قابل للتعافي يعلّم عدم الاستخدام ويفاقم التعافي.' },
      { en: 'Pain may limit use, but it is not the definition here.', ar: 'الألم قد يحد الاستخدام، لكنه ليس التعريف هنا.' },
      { en: 'Simple hand preference lacks the harmful suppression of recovery.', ar: 'تفضيل يد بسيط يفتقر لقمع التعافي الضار.' },
    ],
  },
  'q-L15-028-03': {
    vignette: { en: 'Family arrives with juice for a patient admitted with a new stroke.', ar: 'تصل العائلة بعصير لمريض دخل بسكتة جديدة.' },
    optionRationales: [
      { en: 'Testing with water risks silent aspiration before any screening.', ar: 'الاختبار بالماء يخاطر بشفط صامت قبل أي فحص.' },
      { en: 'Correct — nil by mouth until swallowing is screened prevents aspiration.', ar: 'صحيح — الصيام حتى فحص البلع يمنع الشفط.' },
      { en: 'Feeding lying flat sends food towards the airway easily.', ar: 'الإطعام مستلقياً يرسل الطعام نحو مجرى الهواء بسهولة.' },
      { en: 'Thick fluids still need assessment; consistency is prescribed after screening.', ar: 'السوائل السميكة ما زالت تحتاج تقييماً؛ والقوام يوصف بعد الفحص.' },
    ],
  },
  'q-L15-028-04': {
    vignette: { en: 'Lunch arrives for a patient whose swallow was judged unsafe yesterday.', ar: 'يصل الغداء لمريض حُكم على بلعه بأنه غير آمن أمس.' },
    optionRationales: [
      { en: 'Lying flat removes gravity help and raises aspiration risk greatly.', ar: 'الاستلقاء يزيل مساعدة الجاذبية ويرفع خطر الشفط كثيراً.' },
      { en: 'Correct — upright sitting with chin tucked protects the airway while eating.', ar: 'صحيح — الجلوس مستقيماً مع ضم الذقن يحمي المجرى أثناء الأكل.' },
      { en: 'Tilting the head back opens the airway to food entry.', ar: 'إمالة الرأس للخلف تفتح مجرى الهواء لدخول الطعام.' },
      { en: 'Side lying on the weak side impairs control and clearance.', ar: 'الاستلقاء الجانبي على الجانب الضعيف يضعف التحكم والتنظيف.' },
    ],
  },
  'q-L15-028-05': {
    vignette: { en: 'After a few spoonfuls the patient coughs and sounds gurgly.', ar: 'بعد ملاعق قليلة يسعل المريض ويبدو صوته مبللاً.' },
    optionRationales: [
      { en: 'Correct — coughing with a wet, gurgly voice suggests material entered the airway.', ar: 'صحيح — السعال مع صوت رطب مبلل يوحي بدخول مادة للمجرى.' },
      { en: 'Improved appetite says nothing about airway safety during swallowing.', ar: 'تحسن الشهية لا يقول شيئاً عن سلامة المجرى أثناء البلع.' },
      { en: 'Deep sleep after eating is not an aspiration sign itself.', ar: 'النوم العميق بعد الأكل ليس علامة شفط بحد ذاته.' },
      { en: 'Warm hands reflect circulation, not food entering the airway.', ar: 'دفء اليدين يعكس الدورة الدموية، لا دخول طعام للمجرى.' },
    ],
  },
  'q-L15-028-06': {
    vignette: { en: 'A patient understands jokes but cannot find words to answer.', ar: 'يفهم مريض النكات لكنه لا يجد كلمات للرد.' },
    optionRationales: [
      { en: 'Intelligence is often preserved; language access is what fails.', ar: 'الذكاء محفوظ غالباً؛ والوصول للغة هو ما يفشل.' },
      { en: 'Correct — aphasia is a language disorder following brain injury.', ar: 'صحيح — الحبسة اضطراب لغة يتبع إصابة دماغية.' },
      { en: 'Hearing may be intact while language processing is damaged.', ar: 'السمع قد يكون سليماً بينما معالجة اللغة متضررة.' },
      { en: 'Confusion is broader and different from a language disorder.', ar: 'التشوش أوسع ومختلف عن اضطراب اللغة.' },
    ],
  },
  'q-L15-028-07': {
    vignette: { en: 'A nurse needs consent from a patient who struggles to speak.', ar: 'تحتاج ممرضة موافقة من مريض يكافح للكلام.' },
    optionRationales: [
      { en: 'Shouting treats aphasia as deafness and adds distress without clarity.', ar: 'الصراخ يعامل الحبسة كصمم ويضيف ضيقاً دون وضوح.' },
      { en: 'Correct — short sentences, direct speech and extra time support communication.', ar: 'صحيح — جمل قصيرة وكلام مباشر ووقت إضافي يدعم التواصل.' },
      { en: 'Speaking only through family excludes the patient from decisions.', ar: 'الكلام عبر العائلة فقط يستبعد المريض من القرارات.' },
      { en: 'Long detailed sentences overload damaged language processing quickly.', ar: 'جمل طويلة مفصلة تثقل معالجة لغة متضررة سريعاً.' },
    ],
  },
  'q-L15-028-08': {
    vignette: { en: 'Speech is slurred but the words chosen are entirely correct.', ar: 'الكلام متثاقل لكن الكلمات المختارة صحيحة تماماً.' },
    optionRationales: [
      { en: 'Giving time respects effort and lets the message emerge.', ar: 'إتاحة الوقت تحترم الجهد وتترك الرسالة تظهر.' },
      { en: 'Correct — finishing sentences steals autonomy and often guesses wrongly.', ar: 'صحيح — إنهاء الجمل يسرق الاستقلالية ويخمن خطأ غالباً.' },
      { en: 'Asking for repetition clarifies without taking over the conversation.', ar: 'طلب التكرار يوضح دون الاستيلاء على المحادثة.' },
      { en: 'Yes or no questions reduce the articulation burden helpfully.', ar: 'أسئلة نعم أو لا تقلل عبء النطق بشكل مفيد.' },
    ],
  },
  'q-L15-028-09': {
    vignette: { en: 'Discharge is planned to a house the team has never seen.', ar: 'يُخطط للخروج لبيت لم يره الفريق أبداً.' },
    optionRationales: [
      { en: 'Garden size rarely decides whether discharge home is safe.', ar: 'حجم الحديقة نادراً ما يقرر سلامة الخروج للبيت.' },
      { en: 'Correct — stairs, bathroom access, rugs and lighting decide home safety.', ar: 'صحيح — السلالم ووصول الحمام والسجاد والإضاءة تقرر سلامة البيت.' },
      { en: 'Neighbour names are social detail, not a safety assessment.', ar: 'أسماء الجيران تفصيل اجتماعي، لا تقييم سلامة.' },
      { en: 'Television count has no bearing on falls or access.', ar: 'عدد التلفزيونات لا علاقة له بالسقوط أو الوصول.' },
    ],
  },
  'q-L15-028-10': {
    vignette: { en: 'A spouse asks which changes at home mean calling emergency services.', ar: 'يسأل زوج أي تغيرات في البيت تعني الاتصال بالطوارئ.' },
    optionRationales: [
      { en: 'Mild fatigue is expected in recovery and not an emergency.', ar: 'إجهاد خفيف متوقع في التعافي وليس طارئاً.' },
      { en: 'Correct — sudden weakness, facial droop or speech change may be another stroke.', ar: 'صحيح — ضعف مفاجئ أو تدلي وجه أو تغير كلام قد يكون سكتة أخرى.' },
      { en: 'Slow walking is a rehabilitation issue, not an emergency sign.', ar: 'المشي البطيء قضية تأهيل، لا علامة طارئة.' },
      { en: 'Occasional headache alone lacks the sudden focal pattern.', ar: 'صداع عرضي وحده يفتقر للنمط البؤري المفاجئ.' },
    ],
  },
  'q-L15-028-11': {
    vignette: { en: 'A patient walks well but keeps forgetting the therapy timetable.', ar: 'يمشي مريض جيداً لكنه يستمر بنسيان جدول العلاج.' },
    optionRationales: [
      { en: 'Screening guides support; it does not by itself assign diagnosis.', ar: 'الفحص يوجه الدعم؛ ولا يخصص تشخيصاً بحد ذاته.' },
      { en: 'Correct — cognition affects medicines, money handling and driving safety directly.', ar: 'صحيح — المعرفة تؤثر على الأدوية والمال وسلامة القيادة مباشرة.' },
      { en: 'Findings shape therapy rather than simply reducing it.', ar: 'النتائج تشكل العلاج بدلاً من تقليله ببساطة.' },
      { en: 'Skipping screening misses risks that physical recovery hides.', ar: 'تخطي الفحص يفوّت مخاطر يخفيها التعافي الجسدي.' },
    ],
  },
  'q-L15-028-12': {
    vignette: { en: 'A carer cries quietly, saying she has not slept properly in weeks.', ar: 'تبكي مقدمة رعاية بهدوء قائلة إنها لم تنم جيداً منذ أسابيع.' },
    optionRationales: [
      { en: 'Telling her to cope better dismisses a real health risk.', ar: 'قولها أن تتأقلم أفضل يتجاهل خطراً صحياً حقيقياً.' },
      { en: 'Correct — acknowledgement, needs assessment and respite protect carer and patient.', ar: 'صحيح — الاعتراف وتقييم الاحتياج والراحة المؤقتة تحمي مقدم الرعاية والمريض.' },
      { en: 'Ignoring exhaustion invites carer breakdown and unsafe care.', ar: 'تجاهل الإرهاق يدعو انهيار مقدم الرعاية ورعاية غير آمنة.' },
      { en: 'More duties deepen the exhaustion already harming both people.', ar: 'مهام أكثر تعمق الإرهاق الذي يؤذي الشخصين أصلاً.' },
    ],
  },
  // quiz-NV-L15-029 — Cardiac Rehabilitation
  'q-L15-029-01': {
    vignette: { en: 'A patient expects rehabilitation to mean only a treadmill session.', ar: 'يتوقع مريض أن يعني التأهيل جلسة مشاية فقط.' },
    optionRationales: [
      { en: 'Exercise alone misses risk factors, education and psychological recovery.', ar: 'التمرين وحده يفوّت عوامل الخطر والتثقيف والتعافي النفسي.' },
      { en: 'Correct — exercise, risk management, education and psychological support together define rehabilitation.', ar: 'صحيح — التمرين وإدارة الخطر والتثقيف والدعم النفسي معاً تعرّف التأهيل.' },
      { en: 'Medication review is one part, not the whole programme.', ar: 'مراجعة الأدوية جزء واحد، لا البرنامج كله.' },
      { en: 'Diet advice alone leaves fitness and mood unaddressed.', ar: 'نصيحة غذاء وحدها تترك اللياقة والمزاج دون معالجة.' },
    ],
  },
  'q-L15-029-02': {
    vignette: { en: 'Referral lists are reviewed for who never reaches the programme.', ar: 'تُراجع قوائم الإحالة لمن لا يصل للبرنامج أبداً.' },
    optionRationales: [
      { en: 'Living near the centre removes the transport barrier entirely.', ar: 'السكن قرب المركز يزيل عائق النقل تماماً.' },
      { en: 'Correct — distance, age, sex and depression combine to block referral and attendance.', ar: 'صحيح — المسافة والعمر والجنس والاكتئاب تجتمع لحجب الإحالة والحضور.' },
      { en: 'Myocardial infarction is a classic qualifying referral diagnosis.', ar: 'احتشاء عضلة القلب تشخيص إحالة مؤهل كلاسيكي.' },
      { en: 'Bypass surgery patients are routinely referred for rehabilitation.', ar: 'مرضى جراحة المجازة يُحالون روتينياً للتأهيل.' },
    ],
  },
  'q-L15-029-03': {
    vignette: { en: 'During exercise the nurse asks how hard the effort feels.', ar: 'أثناء التمرين تسأل الممرضة كم يبدو الجهد شاقاً.' },
    optionRationales: [
      { en: 'Preference alone can underdose or dangerously overdose exercise.', ar: 'التفضيل وحده قد يقلل الجرعة أو يزيدها بخطر.' },
      { en: 'Correct — target heart rate with perceived exertion keeps intensity therapeutic and safe.', ar: 'صحيح — معدل قلب مستهدف مع جهد مدرك يبقي الشدة علاجية وآمنة.' },
      { en: 'Step counts measure volume, not cardiovascular intensity.', ar: 'عد الخطوات يقيس الحجم، لا الشدة القلبية الوعائية.' },
      { en: 'Time of day does not set a safe exercise intensity.', ar: 'وقت اليوم لا يحدد شدة تمرين آمنة.' },
    ],
  },
  'q-L15-029-04': {
    vignette: { en: 'Midway through a session a patient grips the treadmill rails tightly.', ar: 'في منتصف جلسة يمسك مريض قضبان المشاية بقوة.' },
    optionRationales: [
      { en: 'Mild sweating is an expected response to moderate exercise.', ar: 'تعرق خفيف استجابة متوقعة لتمرين معتدل.' },
      { en: 'Correct — chest pain or severe breathlessness means stop and assess immediately.', ar: 'صحيح — ألم صدر أو ضيق نفس شديد يعني التوقف والتقييم فوراً.' },
      { en: 'Feeling warm accompanies normal exertion without danger signs.', ar: 'الشعور بالدفء يرافق جهداً طبيعياً دون علامات خطر.' },
      { en: 'Slight muscle tiredness is training effect, not a warning.', ar: 'تعب عضلي خفيف أثر تدريب، لا تحذير.' },
    ],
  },
  'q-L15-029-05': {
    vignette: { en: 'Blood results look normal, so a patient wants to stop the statin.', ar: 'تبدو نتائج الدم طبيعية، فيريد مريض إيقاف الستاتين.' },
    optionRationales: [
      { en: 'Calling it habit undermines trust and adherence without explanation.', ar: 'وصفه بالعادة يقوض الثقة والالتزام دون شرح.' },
      { en: 'Correct — statins lower repeat event risk even when cholesterol looks normal.', ar: 'صحيح — الستاتينات تخفض خطر حدث متكرر حتى عندما يبدو الكوليسترول طبيعياً.' },
      { en: 'Blood pressure is treated by other drug classes primarily.', ar: 'ضغط الدم يُعالج بفئات أدوية أخرى أساساً.' },
      { en: 'Stopping removes secondary prevention the patient still needs.', ar: 'الإيقاف يزيل وقاية ثانوية ما زال المريض يحتاجها.' },
    ],
  },
  'q-L15-029-06': {
    vignette: { en: 'A couple hesitates to ask whether intimacy is safe again.', ar: 'يتردد زوجان في سؤال إن كانت العلاقة الحميمة آمنة مجدداً.' },
    optionRationales: [
      { en: 'Walking to the kitchen demands far less than intimacy.', ar: 'المشي للمطبخ يتطلب أقل بكثير من العلاقة الحميمة.' },
      { en: 'Correct — climbing two flights without symptoms shows sufficient exercise capacity.', ar: 'صحيح — صعود طابقين دون أعراض يظهر قدرة تمرين كافية.' },
      { en: 'Lying flat tests almost no cardiovascular reserve at all.', ar: 'الاستلقاء يختبر احتياطياً قلبياً وعائياً شبه معدوم.' },
      { en: 'Breath holding is not a measure of exercise tolerance.', ar: 'حبس النفس ليس مقياس تحمل تمرين.' },
    ],
  },
  'q-L15-029-07': {
    vignette: { en: 'A patient quietly mentions buying erectile dysfunction tablets online.', ar: 'يذكر مريض بهدوء شراء أقراص ضعف انتصاب عبر الإنترنت.' },
    optionRationales: [
      { en: 'Aspirin combines safely with nitrates in cardiac care.', ar: 'الأسبرين يجتمع بأمان مع النترات في رعاية القلب.' },
      { en: 'Correct — sildenafil with nitrates can cause dangerous, profound hypotension.', ar: 'صحيح — السيلدينافيل مع النترات قد يسبب انخفاض ضغط خطيراً عميقاً.' },
      { en: 'Statins have no such interaction with nitrate therapy.', ar: 'الستاتينات لا تفاعل لها كهذا مع علاج النترات.' },
      { en: 'Paracetamol does not potentiate nitrate vasodilation dangerously.', ar: 'الباراسيتامول لا يقوي توسع أوعية النترات بخطر.' },
    ],
  },
  'q-L15-029-08': {
    vignette: { en: 'After infarction the discharge plan lists long-term protective measures.', ar: 'بعد الاحتشاء تسرد خطة الخروج إجراءات حماية طويلة الأمد.' },
    optionRationales: [
      { en: 'Stopping medicines when well removes protection against recurrence.', ar: 'إيقاف الأدوية عند التحسن يزيل الحماية من التكرار.' },
      { en: 'Correct — antiplatelet, statin, pressure control and smoking cessation prevent another event.', ar: 'صحيح — مضاد صفائح وستاتين وضبط ضغط وترك تدخين تمنع حدثاً آخر.' },
      { en: 'Months of bed rest decondition the heart and muscles.', ar: 'أشهر راحة بالسرير تضعف القلب والعضلات.' },
      { en: 'Avoiding exercise loses a proven protective therapy.', ar: 'تجنب التمرين يفقد علاجاً وقائياً مثبتاً.' },
    ],
  },
  'q-L15-029-09': {
    vignette: { en: 'A patient checks their pulse constantly and fears leaving home.', ar: 'يفحص مريض نبضه باستمرار ويخاف مغادرة البيت.' },
    optionRationales: [
      { en: 'Ignoring anxiety lets avoidance shrink the patient life.', ar: 'تجاهل القلق يترك التجنب يقلص حياة المريض.' },
      { en: 'Correct — recognising and treating anxiety prevents excessive invalidism after events.', ar: 'صحيح — معرفة القلق وعلاجه يمنع العجز المفرط بعد الأحداث.' },
      { en: 'Bed rest reinforces fear and accelerates deconditioning further.', ar: 'الراحة بالسرير تعزز الخوف وتسرّع فقد اللياقة أكثر.' },
      { en: 'Labelling weakness adds shame and blocks help seeking.', ar: 'وصمه بالضعف يضيف خجلاً ويحجب طلب المساعدة.' },
    ],
  },
  'q-L15-029-10': {
    vignette: { en: 'Every session begins gently and ends with slow walking.', ar: 'كل جلسة تبدأ بلطف وتنتهي بمشي بطيء.' },
    optionRationales: [
      { en: 'These phases are clinical protection, not timetable padding.', ar: 'هذه المراحل حماية سريرية، لا حشو جدول.' },
      { en: 'Correct — gradual transitions reduce cardiovascular and musculoskeletal strain and risk.', ar: 'صحيح — انتقالات تدريجية تقلل إجهاد وخطر القلب والعضلات.' },
      { en: 'Intensity belongs to the middle phase, not transitions.', ar: 'الشدة تنتمي للمرحلة الوسطى، لا الانتقالات.' },
      { en: 'They lengthen sessions deliberately for safety, not shorten.', ar: 'هي تطيل الجلسات عمداً للسلامة، لا تقصرها.' },
    ],
  },
  'q-L15-029-11': {
    vignette: { en: 'Tablets sit untouched although the patient understands their purpose.', ar: 'تجلس الأقراص دون لمس رغم فهم المريض غرضها.' },
    optionRationales: [
      { en: 'Intelligence alone poorly predicts whether medicines get taken.', ar: 'الذكاء وحده يتنبأ ضعيفاً بأخذ الأدوية.' },
      { en: 'Correct — depression and poor sleep drain the energy adherence requires.', ar: 'صحيح — الاكتئاب وسوء النوم يستنزفان طاقة الالتزام المطلوبة.' },
      { en: 'Height has no relationship with taking cardiac medicines.', ar: 'الطول لا علاقة له بأخذ أدوية القلب.' },
      { en: 'Blood group does not influence medication behaviour meaningfully.', ar: 'زمرة الدم لا تؤثر على سلوك الدواء بشكل ذي معنى.' },
    ],
  },
  'q-L15-029-12': {
    vignette: { en: 'Fresh from bypass surgery a patient asks what walking is realistic.', ar: 'حديثاً بعد جراحة مجازة يسأل مريض أي مشي واقعي.' },
    optionRationales: [
      { en: 'A marathon within days risks wound and cardiac harm.', ar: 'ماراثون خلال أيام يخاطر بضرر جرح وقلب.' },
      { en: 'Correct — short walks twice daily, progressing as tolerated, rebuild capacity safely.', ar: 'صحيح — مشيات قصيرة مرتين يومياً تتقدم حسب التحمل تعيد بناء القدرة بأمان.' },
      { en: 'Weeks of bed rest cause clots, stiffness and deconditioning.', ar: 'أسابيع راحة بالسرير تسبب جلطات وتيبساً وفقد لياقة.' },
      { en: 'Heavy lifting strains the healing sternum dangerously early.', ar: 'رفع ثقيل يجهد عظم قص يلتئم بخطر مبكراً.' },
    ],
  },
  // quiz-NV-L15-030 — Pulmonary Rehabilitation
  'q-L15-030-01': {
    vignette: { en: 'A patient asks whether rehabilitation will fix the lung test numbers.', ar: 'يسأل مريض إن كان التأهيل سيصلح أرقام اختبار الرئة.' },
    optionRationales: [
      { en: 'Spirometry often changes little despite real functional gains.', ar: 'قياس التنفس يتغير قليلاً غالباً رغم مكاسب وظيفية حقيقية.' },
      { en: 'Correct — breathlessness, exercise capacity and quality of life improve with rehabilitation.', ar: 'صحيح — ضيق النفس وقدرة التمرين وجودة الحياة تتحسن بالتأهيل.' },
      { en: 'Saturation alone misses what patients actually feel daily.', ar: 'التشبع وحده يفوّت ما يشعر به المرضى يومياً فعلاً.' },
      { en: 'Weight may matter, but it is not the main outcome.', ar: 'الوزن قد يهم، لكنه ليس النتيجة الرئيسية.' },
    ],
  },
  'q-L15-030-02': {
    vignette: { en: 'Climbing stairs, a patient breathes out slowly through pursed lips.', ar: 'عند صعود سلالم يزفر مريض ببطء عبر شفاه مضمومة.' },
    optionRationales: [
      { en: 'The technique slows breathing rather than speeding it up.', ar: 'التقنية تبطئ التنفس بدلاً من تسريعه.' },
      { en: 'Correct — slow expiration through pursed lips reduces air trapping effectively.', ar: 'صحيح — زفير بطيء عبر شفاه مضمومة يقلل احتباس الهواء بفعالية.' },
      { en: 'Oxygen flow is set by prescription, not lip position.', ar: 'تدفق الأكسجين يحدد بالوصفة، لا وضع الشفاه.' },
      { en: 'Secretion clearance needs cough techniques, not pursed lips.', ar: 'تنظيف الإفرازات يحتاج تقنيات سعال، لا شفاه مضمومة.' },
    ],
  },
  'q-L15-030-03': {
    vignette: { en: 'Breathless after washing, a patient leans over the sink edge.', ar: 'ضيق النفس بعد الغسل، يميل مريض فوق حافة المغسلة.' },
    optionRationales: [
      { en: 'Lying flat worsens breathlessness in most lung disease.', ar: 'الاستلقاء يفاقم ضيق النفس في معظم أمراض الرئة.' },
      { en: 'Correct — leaning forward with supported arms eases breathing work considerably.', ar: 'صحيح — الميل للأمام بذراعين مدعومتين يخفف عمل التنفس كثيراً.' },
      { en: 'Standing straight gives accessory muscles no support advantage.', ar: 'الوقوف مستقيماً لا يعطي عضلات مساعدة ميزة دعم.' },
      { en: 'Side lying is not the classic position of ease.', ar: 'الاستلقاء الجانبي ليس وضع الراحة الكلاسيكي.' },
    ],
  },
  'q-L15-030-04': {
    vignette: { en: 'Oxygen is titrated for a patient known to retain carbon dioxide.', ar: 'يُعاير الأكسجين لمريض معروف باحتباس ثاني أكسيد الكربون.' },
    optionRationales: [
      { en: 'Chasing full saturation risks carbon dioxide retention and acidosis.', ar: 'مطاردة تشبع كامل تخاطر باحتباس ثاني أكسيد الكربون وحماض.' },
      { en: 'Correct — the lower prescribed target range balances oxygenation against retention risk.', ar: 'صحيح — نطاق الهدف الموصوف الأقل يوازن الأكسجة ضد خطر الاحتباس.' },
      { en: 'That range is too low and leaves tissues hypoxic.', ar: 'ذلك النطاق منخفض جداً ويترك الأنسجة ناقصة أكسجة.' },
      { en: 'Near-full saturation over-oxygenates this patient group dangerously.', ar: 'تشبع شبه كامل يفرط أكسجة هذه الفئة بخطر.' },
    ],
  },
  'q-L15-030-05': {
    vignette: { en: 'On the exercise bike a patient becomes breathless but remains stable.', ar: 'على دراجة التمرين يصبح مريض ضيق النفس لكنه يبقى مستقراً.' },
    optionRationales: [
      { en: 'Stopping forever loses the training effect rehabilitation depends on.', ar: 'التوقف للأبد يفقد أثر التدريب الذي يعتمد عليه التأهيل.' },
      { en: 'Correct — expected breathlessness is scored and managed with breathing control.', ar: 'صحيح — ضيق نفس متوقع يُقيّم ويُدار بضبط التنفس.' },
      { en: 'Ignoring it entirely misses the point where intensity adjusts.', ar: 'تجاهله تماماً يفوّت نقطة تعديل الشدة.' },
      { en: 'Sedation suppresses breathing and has no place here.', ar: 'المهدئ يكبح التنفس ولا مكان له هنا.' },
    ],
  },
  'q-L15-030-06': {
    vignette: { en: 'During a session a patient suddenly looks confused and pale.', ar: 'أثناء جلسة يبدو مريض فجأة مشوشاً وشاحباً.' },
    optionRationales: [
      { en: 'Mild sweating accompanies normal supervised exercise effort.', ar: 'تعرق خفيف يرافق جهد تمرين مشرف طبيعي.' },
      { en: 'Correct — chest pain or confusion means stop and assess urgently.', ar: 'صحيح — ألم صدر أو تشوش يعني التوقف والتقييم عاجلاً.' },
      { en: 'Feeling warm is expected and not a stop signal.', ar: 'الشعور بالدفء متوقع وليس إشارة توقف.' },
      { en: 'Slight leg ache reflects muscle work, not danger.', ar: 'ألم ساق خفيف يعكس عمل عضلات، لا خطراً.' },
    ],
  },
  'q-L15-030-07': {
    vignette: { en: 'A patient demonstrates inhaler use and most medicine hits the tongue.', ar: 'يُظهر مريض استخدام بخاخ ومعظم الدواء يصيب اللسان.' },
    optionRationales: [
      { en: 'Correct — correct inhaler technique decides whether medicine reaches the lungs.', ar: 'صحيح — تقنية بخاخ صحيحة تقرر وصول الدواء للرئتين.' },
      { en: 'Ignoring worsening symptoms delays treatment of exacerbations dangerously.', ar: 'تجاهل تفاقم الأعراض يؤخر علاج الانتكاسات بخطر.' },
      { en: 'Avoiding activity accelerates deconditioning and breathlessness spirals.', ar: 'تجنب النشاط يسرّع فقد اللياقة ودوامات ضيق النفس.' },
      { en: 'Vaccines prevent infections that trigger severe exacerbations.', ar: 'اللقاحات تمنع عدوى تحفز انتكاسات شديدة.' },
    ],
  },
  'q-L15-030-08': {
    vignette: { en: 'A fridge door holds a written plan for worsening breathing days.', ar: 'باب ثلاجة يحمل خطة مكتوبة لأيام تنفس متفاقم.' },
    optionRationales: [
      { en: 'The plan empowers decisions rather than avoiding them.', ar: 'الخطة تمكّن القرارات بدلاً من تجنبها.' },
      { en: 'Correct — recognising an exacerbation early allows prompt, effective action.', ar: 'صحيح — التعرف على انتكاسة مبكراً يسمح بفعل سريع فعال.' },
      { en: 'Stopping all medication is the opposite of the plan.', ar: 'إيقاف كل الأدوية عكس الخطة.' },
      { en: 'Follow-up reviews whether the plan worked as intended.', ar: 'المتابعة تراجع إن عملت الخطة كما قُصد.' },
    ],
  },
  'q-L15-030-09': {
    vignette: { en: 'Thick sputum rattles each morning despite regular inhalers.', ar: 'بلغم سميك يخشخش كل صباح رغم بخاخات منتظمة.' },
    optionRationales: [
      { en: 'Lung volume is not what clearance techniques primarily change.', ar: 'حجم الرئة ليس ما تغيره تقنيات التنظيف أساساً.' },
      { en: 'Correct — clearing secretions reduces infection and improves ventilation.', ar: 'صحيح — تنظيف الإفرازات يقلل العدوى ويحسّن التهوية.' },
      { en: 'Blood pressure is unaffected by airway clearance work.', ar: 'ضغط الدم لا يتأثر بعمل تنظيف المجرى.' },
      { en: 'Better sleep may follow, but it is not the purpose.', ar: 'نوم أفضل قد يتبع، لكنه ليس الغرض.' },
    ],
  },
  'q-L15-030-10': {
    vignette: { en: 'One patient returns repeatedly although lung tests match others.', ar: 'يعود مريض مراراً رغم تطابق اختبارات رئته مع آخرين.' },
    optionRationales: [
      { en: 'Correct — anxiety and depression strongly predict readmission in chronic lung disease.', ar: 'صحيح — القلق والاكتئاب يتنبآن بقوة بإعادة الدخول في مرض رئة مزمن.' },
      { en: 'Height does not drive hospital readmission patterns.', ar: 'الطول لا يقود أنماط إعادة دخول المستشفى.' },
      { en: 'Blood group has no meaningful readmission link here.', ar: 'زمرة الدم لا رابط ذا معنى لها بإعادة الدخول هنا.' },
      { en: 'Handedness is irrelevant to exacerbation or admission risk.', ar: 'اليد المهيمنة غير مرتبطة بخطر انتكاسة أو دخول.' },
    ],
  },
  'q-L15-030-11': {
    vignette: { en: 'Housework is split into short bursts with seated rests between.', ar: 'يُقسم عمل البيت لدفعات قصيرة مع راحات جالسة بينها.' },
    optionRationales: [
      { en: 'Doing everything at once exhausts and provokes severe breathlessness.', ar: 'فعل كل شيء دفعة واحدة يرهق ويستفز ضيق نفس شديداً.' },
      { en: 'Correct — pacing breaks tasks into parts with rest and breathing control.', ar: 'صحيح — تنظيم الجهد يقسم المهام مع راحة وضبط تنفس.' },
      { en: 'Avoiding all tasks accelerates weakness and dependence further.', ar: 'تجنب كل المهام يسرّع الضعف والاعتماد أكثر.' },
      { en: 'Increasing speed raises oxygen demand beyond safe capacity.', ar: 'زيادة السرعة ترفع طلب الأكسجين فوق قدرة آمنة.' },
    ],
  },
  'q-L15-030-12': {
    vignette: { en: 'Eligible patients on the ward have never heard of rehabilitation.', ar: 'مرضى مؤهلون في القسم لم يسمعوا بالتأهيل أبداً.' },
    optionRationales: [
      { en: 'Evidence for rehabilitation is strong and long established.', ar: 'أدلة التأهيل قوية وراسخة منذ زمن.' },
      { en: 'Correct — failure to refer eligible patients is the main barrier.', ar: 'صحيح — عدم إحالة مرضى مؤهلين هو العائق الأساسي.' },
      { en: 'Equipment cost matters less than missing referrals entirely.', ar: 'تكلفة المعدات تهم أقل من إحالات مفقودة تماماً.' },
      { en: 'Older patients benefit and should not be excluded.', ar: 'المرضى الأكبر يستفيدون ولا يجب استبعادهم.' },
    ],
  },
  // quiz-NV-L15-031 — Chronic Disease Self-Management
  'q-L15-031-01': {
    vignette: { en: 'Between appointments a patient decides meals, activity and symptom responses daily.', ar: 'بين المواعيد يقرر مريض وجبات ونشاطاً واستجابات أعراض يومياً.' },
    optionRationales: [
      { en: 'Obedience alone ignores the decisions patients make daily.', ar: 'الطاعة وحدها تتجاهل قرارات يتخذها المرضى يومياً.' },
      { en: 'Correct — self-management is the daily decisions of living with chronic illness.', ar: 'صحيح — الإدارة الذاتية قرارات يومية للعيش مع مرض مزمن.' },
      { en: 'Appointments are brief episodes within continuous daily management.', ar: 'المواعيد حلقات قصيرة داخل إدارة يومية مستمرة.' },
      { en: 'Medicines are one tool among many daily decisions.', ar: 'الأدوية أداة واحدة بين قرارات يومية كثيرة.' },
    ],
  },
  'q-L15-031-02': {
    vignette: { en: 'A patient resists advice but talks freely about grandchildren.', ar: 'يقاوم مريض النصيحة لكنه يتحدث بحرية عن الأحفاد.' },
    optionRationales: [
      { en: 'Telling invites resistance and rarely changes lasting behaviour.', ar: 'الإخبار يدعو المقاومة ونادراً ما يغير سلوكاً دائماً.' },
      { en: 'Correct — exploring the patient own reasons builds motivation that lasts.', ar: 'صحيح — استكشاف أسباب المريض الخاصة يبني دافعية تدوم.' },
      { en: 'Warnings alone raise fear without building capability.', ar: 'التحذيرات وحدها ترفع الخوف دون بناء قدرة.' },
      { en: 'Comparisons shame patients and damage therapeutic trust.', ar: 'المقارنات تخجل المرضى وتضر الثقة العلاجية.' },
    ],
  },
  'q-L15-031-03': {
    vignette: { en: 'A care plan goal is written where the patient can see it.', ar: 'هدف خطة رعاية مكتوب حيث يستطيع المريض رؤيته.' },
    optionRationales: [
      { en: 'Vague wishes cannot be measured or celebrated when achieved.', ar: 'أمنيات غامضة لا تُقاس ولا يُحتفل بها عند تحقيقها.' },
      { en: 'Correct — a specific, timed, measurable walk goal guides action clearly.', ar: 'صحيح — هدف مشي محدد موقوت قابل للقياس يوجه الفعل بوضوح.' },
      { en: 'Trying harder blames effort without defining any behaviour.', ar: 'المحاولة أكثر تلوم الجهد دون تعريف أي سلوك.' },
      { en: 'Improving diet is direction without a concrete step.', ar: 'تحسين الغذاء اتجاه دون خطوة ملموسة.' },
    ],
  },
  'q-L15-031-04': {
    vignette: { en: 'After teaching, the nurse asks the patient to explain the plan back.', ar: 'بعد التعليم تطلب الممرضة من المريض شرح الخطة راجعاً.' },
    optionRationales: [
      { en: 'It checks teaching clarity, never the patient intelligence.', ar: 'هي تفحص وضوح التعليم، لا ذكاء المريض أبداً.' },
      { en: 'Correct — explaining in own words confirms real understanding safely.', ar: 'صحيح — الشرح بكلماته الخاصة يؤكد فهماً حقيقياً بأمان.' },
      { en: 'It takes a moment, but prevents costly misunderstanding later.', ar: 'تأخذ لحظة، لكنها تمنع سوء فهم مكلفاً لاحقاً.' },
      { en: 'Attendance records presence, not whether teaching landed.', ar: 'الحضور يسجل الوجود، لا وصول التعليم.' },
    ],
  },
  'q-L15-031-05': {
    vignette: { en: 'A perfect plan collapses against night shifts and bus fares.', ar: 'تنهار خطة مثالية أمام مناوبات ليلية وأجور حافلات.' },
    optionRationales: [
      { en: 'Correct — cost, transport and work shifts commonly make plans impossible.', ar: 'صحيح — التكلفة والنقل ومناوبات العمل تجعل الخطط مستحيلة عادة.' },
      { en: 'Handwriting rarely decides whether a plan survives reality.', ar: 'الخط اليدوي نادراً ما يقرر بقاء خطة أمام الواقع.' },
      { en: 'Clinic colours do not block medicines or appointments.', ar: 'ألوان العيادة لا تحجب أدوية أو مواعيد.' },
      { en: 'Scale brand is trivial beside money and time barriers.', ar: 'علامة الميزان تافهة بجانب عوائق مال ووقت.' },
    ],
  },
  'q-L15-031-06': {
    vignette: { en: 'A patient nods through every instruction, then asks a relative what was said.', ar: 'يومئ مريض خلال كل تعليمة، ثم يسأل قريباً عما قيل.' },
    optionRationales: [
      { en: 'Many questions usually signal engagement, not hidden illiteracy.', ar: 'أسئلة كثيرة تدل عادة على انخراط، لا أمية مخفية.' },
      { en: 'Correct — polite agreement without understanding often masks low health literacy.', ar: 'صحيح — موافقة مهذبة دون فهم تخفي ضعف محو أمية صحية غالباً.' },
      { en: 'Refusing care has many causes beyond literacy level.', ar: 'رفض الرعاية له أسباب كثيرة غير مستوى القراءة.' },
      { en: 'Careful leaflet reading suggests literacy is adequate.', ar: 'قراءة منشور بعناية توحي بكفاية القراءة.' },
    ],
  },
  'q-L15-031-07': {
    vignette: { en: 'Written instructions return unread from a patient who avoids forms.', ar: 'تعود تعليمات مكتوبة دون قراءة من مريض يتجنب النماذج.' },
    optionRationales: [
      { en: 'A long leaflet excludes the patient it should help.', ar: 'منشور طويل يستبعد المريض الذي يجب أن يساعده.' },
      { en: 'Correct — demonstration, pictures and repetition teach without relying on reading.', ar: 'صحيح — العرض والصور والتكرار تعلّم دون اعتماد على القراءة.' },
      { en: 'Technical terms widen the understanding gap even further.', ar: 'مصطلحات تقنية توسع فجوة الفهم أكثر.' },
      { en: 'A link alone assumes reading, access and digital skill.', ar: 'رابط وحده يفترض قراءة ووصولاً ومهارة رقمية.' },
    ],
  },
  'q-L15-031-08': {
    vignette: { en: 'A patient must calculate insulin from food and glucose readings.', ar: 'يجب أن يحسب مريض إنسوليناً من طعام وقراءات غلوكوز.' },
    optionRationales: [
      { en: 'Grading shames patients and teaches nothing about safety.', ar: 'التصنيف يخجل المرضى ولا يعلّم شيئاً عن السلامة.' },
      { en: 'Correct — calculation errors cause dangerous low or high glucose episodes.', ar: 'صحيح — أخطاء حساب تسبب نوبات غلوكوز منخفض أو مرتفع خطيرة.' },
      { en: 'Insulin type is a prescriber decision, not numeracy testing.', ar: 'نوع الإنسولين قرار واصف، لا اختبار حساب.' },
      { en: 'Skipping the check leaves a lethal error source hidden.', ar: 'تخطي الفحص يترك مصدر خطأ قاتلاً مخفياً.' },
    ],
  },
  'q-L15-031-09': {
    vignette: { en: 'Newly diagnosed patients meet others living well with the condition.', ar: 'يقابل مرضى مشخصون حديثاً آخرين يعيشون جيداً مع الحالة.' },
    optionRationales: [
      { en: 'Peer support complements clinical care, never replaces it.', ar: 'دعم الأقران يكمل الرعاية السريرية، لا يحل محلها أبداً.' },
      { en: 'Correct — shared experience reduces isolation and spreads practical strategies.', ar: 'صحيح — خبرة مشتركة تقلل العزل وتنشر استراتيجيات عملية.' },
      { en: 'Medication changes remain prescriber decisions, not peer advice.', ar: 'تغييرات الأدوية تبقى قرارات واصف، لا نصيحة أقران.' },
      { en: 'Follow-up still monitors safety and disease control.', ar: 'المتابعة ما زالت تراقب السلامة وضبط المرض.' },
    ],
  },
  'q-L15-031-10': {
    vignette: { en: 'A new medicine starts and the patient feels unsure at home.', ar: 'يبدأ دواء جديد ويشعر المريض بعدم يقين في البيت.' },
    optionRationales: [
      { en: 'Annual review leaves early problems undiscovered for months.', ar: 'مراجعة سنوية تترك مشاكل مبكرة دون اكتشاف لأشهر.' },
      { en: 'Correct — early follow-up after changes catches problems while they are small.', ar: 'صحيح — متابعة مبكرة بعد تغييرات تلتقط مشاكل وهي صغيرة.' },
      { en: 'Waiting for requests misses patients who struggle silently.', ar: 'انتظار الطلبات يفوّت مرضى يكافحون بصمت.' },
      { en: 'A year delay abandons the patient after change.', ar: 'تأخير سنة يهجر المريض بعد التغيير.' },
    ],
  },
  'q-L15-031-11': {
    vignette: { en: 'A prescription stays unfilled because the price is too high.', ar: 'تبقى وصفة دون صرف لأن السعر مرتفع جداً.' },
    optionRationales: [
      { en: 'Ignoring cost guarantees silent non-adherence and worse control.', ar: 'تجاهل التكلفة يضمن عدم التزام صامتاً وضبطاً أسوأ.' },
      { en: 'Correct — open cost discussion lets prescriber find affordable alternatives.', ar: 'صحيح — نقاش تكلفة مفتوح يترك الواصف يجد بدائل ميسورة.' },
      { en: 'Borrowing money creates debt without solving recurring cost.', ar: 'اقتراض مال يخلق ديناً دون حل تكلفة متكررة.' },
      { en: 'Secret stopping hides risk from the treating team.', ar: 'إيقاف سري يخفي الخطر عن فريق العلاج.' },
    ],
  },
  'q-L15-031-12': {
    vignette: { en: 'An app is suggested to a patient who rarely uses a phone.', ar: 'يُقترح تطبيق لمريض نادراً ما يستخدم هاتفاً.' },
    optionRationales: [
      { en: 'Popularity says nothing about fit, safety or usability.', ar: 'الشعبية لا تقول شيئاً عن ملاءمة أو سلامة أو قابلية استخدام.' },
      { en: 'Correct — agreed, usable support is what patients actually keep using.', ar: 'صحيح — دعم متفق عليه قابل للاستخدام هو ما يستمر المرضى باستخدامه فعلاً.' },
      { en: 'Price does not equal benefit for this patient.', ar: 'السعر لا يساوي فائدة لهذا المريض.' },
      { en: 'Refusing all digital help denies useful options to many.', ar: 'رفض كل مساعدة رقمية يحرم كثيرين خيارات مفيدة.' },
    ],
  },
  // quiz-NV-L15-032 — Diabetes Self-Management in Long-Term Care
  'q-L15-032-01': {
    vignette: { en: 'A glucose reading flashes low and the patient feels shaky.', ar: 'تومض قراءة غلوكوز منخفضة ويشعر المريض برجفة.' },
    optionRationales: [
      { en: 'That level is high, well above any hypoglycaemia definition.', ar: 'ذلك المستوى مرتفع، أعلى بكثير من أي تعريف نقص سكر.' },
      { en: 'That reading is above target for many, not hypoglycaemia.', ar: 'تلك القراءة فوق هدف كثيرين، لا نقص سكر.' },
      { en: 'Correct — below the defined threshold, treatment should start without delay.', ar: 'صحيح — تحت العتبة المعرفة يجب بدء العلاج دون تأخير.' },
      { en: 'Waiting for that depth risks seizures and unconsciousness.', ar: 'انتظار ذلك العمق يخاطر بنوبات وفقد وعي.' },
    ],
  },
  'q-L15-032-02': {
    vignette: { en: 'Before lunch a patient is sweaty, pale and trembling.', ar: 'قبل الغداء مريض متعرق شاحب ومرتجف.' },
    optionRationales: [
      { en: 'Correct — sweating and tremor are adrenergic warning signs of hypoglycaemia.', ar: 'صحيح — تعرق ورجفة علامتا تحذير أدرينالية لنقص السكر.' },
      { en: 'Excess urine belongs to high glucose, not low.', ar: 'بول زائد ينتمي لغلوكوز مرتفع، لا منخفض.' },
      { en: 'Thirst likewise signals hyperglycaemia rather than hypoglycaemia.', ar: 'العطش كذلك يدل على فرط سكر بدلاً من نقصه.' },
      { en: 'Weeks of blurred vision suggest eye disease, not acute lows.', ar: 'أسابيع تشوش رؤية توحي بمرض عين، لا انخفاضات حادة.' },
    ],
  },
  'q-L15-032-03': {
    vignette: { en: 'A conscious patient with low glucose can swallow safely.', ar: 'مريض واعٍ بغلوكوز منخفض يستطيع البلع بأمان.' },
    optionRationales: [
      { en: 'Correct — fast-acting carbohydrate raises glucose quickly in a conscious patient.', ar: 'صحيح — كربوهيدرات سريعة ترفع الغلوكوز سريعاً في مريض واعٍ.' },
      { en: 'Fat slows absorption when speed matters most urgently.', ar: 'الدهن يبطئ الامتصاص عندما تهم السرعة عاجلاً أكثر.' },
      { en: 'Insulin would drive glucose lower and endanger the patient.', ar: 'الإنسولين سيخفض الغلوكوز أكثر ويعرض المريض للخطر.' },
      { en: 'Water contains no glucose to correct the low.', ar: 'الماء لا يحتوي غلوكوزاً لتصحيح الانخفاض.' },
    ],
  },
  'q-L15-032-04': {
    vignette: { en: 'A patient is found unconscious with a very low glucose reading.', ar: 'يُوجد مريض فاقد وعي بقراءة غلوكوز منخفضة جداً.' },
    optionRationales: [
      { en: 'Oral glucose in unconsciousness risks aspiration into the airway.', ar: 'غلوكوز فموي في فقد وعي يخاطر بشفط للمجرى.' },
      { en: 'Correct — glucagon or intravenous glucose bypasses the unsafe swallow.', ar: 'صحيح — غلوكاغون أو غلوكوز وريدي يتجاوز البلع غير الآمن.' },
      { en: 'Insulin deepens hypoglycaemia and can kill the patient.', ar: 'الإنسولين يعمق نقص السكر وقد يقتل المريض.' },
      { en: 'Waiting untreated risks brain injury from prolonged hypoglycaemia.', ar: 'الانتظار دون علاج يخاطر بإصابة دماغ من نقص سكر مطول.' },
    ],
  },
  'q-L15-032-05': {
    vignette: { en: 'Flu strikes and appetite vanishes for a patient using insulin.', ar: 'تضرب إنفلونزا وتختفي الشهية لمريض يستخدم إنسوليناً.' },
    optionRationales: [
      { en: 'Stopping insulin during illness invites ketoacidosis even without eating.', ar: 'إيقاف الإنسولين أثناء مرض يدعو حماضاً كيتونياً حتى دون أكل.' },
      { en: 'Correct — continuing insulin with closer monitoring keeps illness safe.', ar: 'صحيح — استمرار الإنسولين مع مراقبة أقرب يبقي المرض آمناً.' },
      { en: 'Blindly doubling doses risks severe hypoglycaemia without guidance.', ar: 'مضاعفة جرعات عمياء تخاطر بنقص سكر شديد دون إرشاد.' },
      { en: 'Stopping fluids worsens dehydration and ketone risk together.', ar: 'إيقاف السوائل يفاقم الجفاف وخطر الكيتون معاً.' },
    ],
  },
  'q-L15-032-06': {
    vignette: { en: 'Reduced foot sensation means injuries may go completely unnoticed.', ar: 'إحساس قدم منخفض يعني إصابات قد تمر دون ملاحظة تماماً.' },
    optionRationales: [
      { en: 'Barefoot walking invites cuts the patient cannot feel.', ar: 'المشي حافياً يدعو جروحاً لا يشعر بها المريض.' },
      { en: 'Correct — daily foot checks and never walking barefoot prevent ulceration.', ar: 'صحيح — فحص قدمين يومي وعدم المشي حافياً أبداً يمنعان التقرح.' },
      { en: 'Blade surgery on corns creates wounds that heal poorly.', ar: 'جراحة شفرة على مسامير تخلق جروحاً تلتئم ضعيفاً.' },
      { en: 'Hot water burns insensate feet without warning pain.', ar: 'ماء ساخن يحرق قدمين فاقدتي إحساس دون ألم محذر.' },
    ],
  },
  'q-L15-032-07': {
    vignette: { en: 'A new sore appears under the ball of the foot.', ar: 'يظهر قرح جديد تحت باطن مقدمة القدم.' },
    optionRationales: [
      { en: 'Waiting lets infection deepen towards bone and amputation risk.', ar: 'الانتظار يترك عدوى تتعمق نحو عظم وخطر بتر.' },
      { en: 'Correct — urgent review with offloading gives the ulcer healing chance.', ar: 'صحيح — مراجعة عاجلة مع تخفيف حمل تعطي القرحة فرصة التئام.' },
      { en: 'Walking more grinds pressure into the ulcerated tissue.', ar: 'المشي أكثر يطحن ضغطاً في نسيج متقرح.' },
      { en: 'Tight bandaging strangles already compromised foot circulation.', ar: 'رباط ضيق يخنق دورة قدم متضررة أصلاً.' },
    ],
  },
  'q-L15-032-08': {
    vignette: { en: 'A frail older patient lives alone with erratic meals.', ar: 'مريض مسن هش يعيش وحده بوجبات غير منتظمة.' },
    optionRationales: [
      { en: 'Appetite size is not why targets are relaxed.', ar: 'حجم الشهية ليس سبب تخفيف الأهداف.' },
      { en: 'Correct — avoiding severe hypoglycaemia outweighs tight control in frailty.', ar: 'صحيح — تجنب نقص سكر شديد يفوق ضبطاً صارماً في الهشاشة.' },
      { en: 'Meters guide care; inaccuracy does not set targets.', ar: 'المقاييس توجه الرعاية؛ وعدم الدقة لا يحدد أهدافاً.' },
      { en: 'Cost saving is never the stated clinical reason.', ar: 'توفير تكلفة ليس السبب السريري المعلن أبداً.' },
    ],
  },
  'q-L15-032-09': {
    vignette: { en: 'The annual review invitation lists several complication checks together.', ar: 'دعوة مراجعة سنوية تسرد فحوص مضاعفات عدة معاً.' },
    optionRationales: [
      { en: 'Correct — eye, kidney and foot screening catches silent complications early.', ar: 'صحيح — فحص عين وكلى وقدم يلتقط مضاعفات صامتة مبكراً.' },
      { en: 'Chest imaging is not routine diabetes complication screening.', ar: 'تصوير صدر ليس فحص مضاعفات سكري روتينياً.' },
      { en: 'Brain imaging has no annual screening role here.', ar: 'تصوير دماغ لا دور فحص سنوي له هنا.' },
      { en: 'Bone density alone misses the classic triad of complications.', ar: 'كثافة عظم وحدها تفوّت ثلاثية المضاعفات الكلاسيكية.' },
    ],
  },
  'q-L15-032-10': {
    vignette: { en: 'A patient insists injections are fine, yet glucose stays erratic.', ar: 'يصر مريض أن الحقن جيدة، ومع ذلك يبقى الغلوكوز متقلباً.' },
    optionRationales: [
      { en: 'Asking invites a polite yes that hides errors.', ar: 'السؤال يدعو نعم مهذبة تخفي أخطاء.' },
      { en: 'Correct — watching demonstration reveals technique faults directly and kindly.', ar: 'صحيح — مشاهدة العرض تكشف أخطاء تقنية مباشرة وبلطف.' },
      { en: 'Reading together tests literacy, not actual injection skill.', ar: 'القراءة معاً تختبر قراءة، لا مهارة حقن فعلية.' },
      { en: 'Assuming fine leaves a correctable cause untreated.', ar: 'افتراض الجودة يترك سبباً قابلاً للتصحيح دون علاج.' },
    ],
  },
  'q-L15-032-11': {
    vignette: { en: 'Admitted with pneumonia, glucose climbs despite usual insulin doses.', ar: 'دخل بالتهاب رئوي، يرتفع الغلوكوز رغم جرعات إنسولين معتادة.' },
    optionRationales: [
      { en: 'Correct — infection and steroids both drive glucose higher during admission.', ar: 'صحيح — عدوى وستيرويدات كلاهما يرفع الغلوكوز أثناء الدخول.' },
      { en: 'Rest alone does not explain rising inpatient glucose.', ar: 'راحة وحدها لا تفسر غلوكوز مقيم صاعداً.' },
      { en: 'Visiting hours have no metabolic effect on glucose.', ar: 'ساعات زيارة لا أثر أيضي لها على الغلوكوز.' },
      { en: 'Checking glucose measures it; it does not raise it.', ar: 'فحص الغلوكوز يقيسه؛ ولا يرفعه.' },
    ],
  },
  'q-L15-032-12': {
    vignette: { en: 'A patient says diabetes management feels like a second job.', ar: 'يقول مريض إن إدارة السكري تبدو كوظيفة ثانية.' },
    optionRationales: [
      { en: 'Calling it normal silences a treatable burden.', ar: 'وصمه بالطبيعي يسكت عبئاً قابلاً للعلاج.' },
      { en: 'Correct — asking about distress matters because it erodes self-care.', ar: 'صحيح — السؤال عن الضيق يهم لأنه ينخر الرعاية الذاتية.' },
      { en: 'Stricter targets intensify the pressure causing distress.', ar: 'أهداف أصرم تشدد الضغط المسبب للضيق.' },
      { en: 'Labelling non-compliance blames the patient for system burden.', ar: 'وصم عدم الالتزام يلوم المريض على عبء نظام.' },
    ],
  },
  // quiz-NV-L15-033 — Rehabilitation After Orthopaedic Surgery and Joint Replacement
  'q-L15-033-01': {
    vignette: { en: 'A new hip patient reaches down to tie a shoe.', ar: 'مريض ورك جديد ينحني لربط حذاء.' },
    optionRationales: [
      { en: 'Standing and walking are encouraged, not avoided precautions.', ar: 'الوقوف والمشي مشجعان، لا احتياطات متجنبة.' },
      { en: 'Correct — deep flexion, crossing legs and internal rotation risk dislocation.', ar: 'صحيح — ثني عميق وتشابك ساقين ودوران داخلي يخاطر بالخلع.' },
      { en: 'Walking aids protect the new joint during recovery.', ar: 'معينات مشي تحمي المفصل الجديد أثناء التعافي.' },
      { en: 'Ice eases swelling and is not a dislocation risk.', ar: 'الثلج يخفف تورماً وليس خطر خلع.' },
    ],
  },
  'q-L15-033-02': {
    vignette: { en: 'The day after joint replacement the team helps the patient stand.', ar: 'يوم ما بعد استبدال مفصل يساعد الفريق المريض يقف.' },
    optionRationales: [
      { en: 'Earlier discharge follows benefits; it is not the purpose itself.', ar: 'خروج أبكر يتبع فوائد؛ وليس الغرض نفسه.' },
      { en: 'Correct — mobilisation prevents clot, pneumonia and stiffness while restoring function.', ar: 'صحيح — الحركة تمنع جلطة والتهاباً رئوياً وتيبساً مع استعادة وظيفة.' },
      { en: 'Movement may ache initially despite long-term pain benefit.', ar: 'الحركة قد تؤلم أولاً رغم فائدة ألم طويلة الأمد.' },
      { en: 'Physiotherapy guides mobilisation rather than being avoided by it.', ar: 'العلاج الطبيعي يوجه الحركة بدلاً من تجنبه بها.' },
    ],
  },
  'q-L15-033-03': {
    vignette: { en: 'A hip patient feels a clunk and suddenly cannot move the leg.', ar: 'يشعر مريض ورك بطقة وفجأة لا يستطيع تحريك الساق.' },
    optionRationales: [
      { en: 'Mild aching is expected healing discomfort after surgery.', ar: 'ألم خفيف انزعاج التئام متوقع بعد جراحة.' },
      { en: 'Correct — sudden severe pain with shortening and rotation suggests dislocation.', ar: 'صحيح — ألم شديد مفاجئ مع قصر ودوران يوحي بخلع.' },
      { en: 'Warm skin alone suggests inflammation, not joint dislocation.', ar: 'جلد دافئ وحده يوحي بالتهاب، لا خلع مفصل.' },
      { en: 'Ankle swelling is distant from hip joint position.', ar: 'تورم كاحل بعيد عن وضع مفصل الورك.' },
    ],
  },
  'q-L15-033-04': {
    vignette: { en: 'One calf becomes painful and swollen after joint replacement.', ar: 'تصبح ساق واحدة مؤلمة ومتورمة بعد استبدال مفصل.' },
    optionRationales: [
      { en: 'Correct — calf pain with swelling needs urgent assessment for clot.', ar: 'صحيح — ألم سمانة مع تورم يحتاج تقييماً عاجلاً لجلطة.' },
      { en: 'Mild stiffness is expected and treated with exercises.', ar: 'تيبس خفيف متوقع ويُعالج بتمارين.' },
      { en: 'A dry wound is reassuring, not a clot sign.', ar: 'جرح جاف مطمئن، لا علامة جلطة.' },
      { en: 'Good appetite signals recovery, not venous thrombosis.', ar: 'شهية جيدة تدل على تعافٍ، لا خثار وريدي.' },
    ],
  },
  'q-L15-033-05': {
    vignette: { en: 'A knee patient dreads bending exercises because they ache.', ar: 'يخشى مريض ركبة تمارين ثني لأنها تؤلم.' },
    optionRationales: [
      { en: 'Swelling is managed alongside, not the exercise goal.', ar: 'التورم يُدار بجانبها، لا هدف التمرين.' },
      { en: 'Correct — flexion exercises restore range of motion and everyday function.', ar: 'صحيح — تمارين ثني تستعيد مدى حركة ووظيفة يومية.' },
      { en: 'Clot prevention is a bonus, not the only purpose.', ar: 'وقاية جلطة مكافأة، لا الغرض الوحيد.' },
      { en: 'Wound drainage is monitored separately from flexion work.', ar: 'نزح جرح يُراقب منفصلاً عن عمل الثني.' },
    ],
  },
  'q-L15-033-06': {
    vignette: { en: 'After hip fracture surgery an older patient becomes acutely confused.', ar: 'بعد جراحة كسر ورك يصبح مريض أكبر مشوشاً بشكل حاد.' },
    optionRationales: [
      { en: 'Delirium is acute and reversible; dementia is chronic.', ar: 'الهذيان حاد وقابل للعكس؛ والخرف مزمن.' },
      { en: 'Correct — pain, constipation, retention, dehydration and infection commonly drive delirium.', ar: 'صحيح — ألم وإمساك واحتباس وجفاف وعدوى تقود الهذيان عادة.' },
      { en: 'Sedation masks causes and can worsen delirium duration.', ar: 'المهدئ يخفي أسباباً وقد يفاقم مدة الهذيان.' },
      { en: 'Discharge planning waits until confusion causes are treated.', ar: 'تخطيط خروج ينتظر علاج أسباب التشوش.' },
    ],
  },
  'q-L15-033-07': {
    vignette: { en: 'An immobile patient has not left the bed since surgery.', ar: 'مريض غير متحرك لم يغادر السرير منذ الجراحة.' },
    optionRationales: [
      { en: 'Lying flat continuously concentrates pressure on vulnerable skin.', ar: 'استلقاء مسطح مستمر يركز ضغطاً على جلد ضعيف.' },
      { en: 'Correct — repositioning, sitting out and skin inspection prevent pressure injury.', ar: 'صحيح — إعادة وضع وجلوس خارج وفحص جلد تمنع إصابة ضغط.' },
      { en: 'Fluid restriction dehydrates skin and impairs healing.', ar: 'تقييد سوائل يجفف جلداً ويضعف التئاماً.' },
      { en: 'Sedation removes protective movement and worsens pressure risk.', ar: 'المهدئ يزيل حركة واقية ويفاقم خطر ضغط.' },
    ],
  },
  'q-L15-033-08': {
    vignette: { en: 'A patient cannot lift the front of the foot after hip surgery.', ar: 'لا يستطيع مريض رفع مقدمة القدم بعد جراحة ورك.' },
    optionRationales: [
      { en: 'Correct — foot drop suggests nerve injury needing prompt assessment.', ar: 'صحيح — قدم ساقطة توحي بإصابة عصب تحتاج تقييماً سريعاً.' },
      { en: 'New weakness is never dismissed as normal recovery.', ar: 'ضعف جديد لا يُرفض كتعافٍ طبيعي أبداً.' },
      { en: 'Dehydration does not selectively paralyse foot lifting.', ar: 'الجفاف لا يشل رفع قدم انتقائياً.' },
      { en: 'Wound infection causes pain and fever, not foot drop.', ar: 'عدوى جرح تسبب ألماً وحمى، لا قدماً ساقطة.' },
    ],
  },
  'q-L15-033-09': {
    vignette: { en: 'Pain relief is timed before physiotherapy so exercises can happen.', ar: 'يُوقت تسكين ألم قبل علاج طبيعي لحدوث التمارين.' },
    optionRationales: [
      { en: 'Stopping all exercise guarantees stiffness and slower recovery.', ar: 'إيقاف كل تمرين يضمن تيبساً وتعافياً أبطأ.' },
      { en: 'Correct — adequate analgesia enables exercise that prevents stiffness.', ar: 'صحيح — تسكين كافٍ يمكّن تمريناً يمنع التيبس.' },
      { en: 'Early pain is expected and does not mean failure.', ar: 'ألم مبكر متوقع ولا يعني فشلاً.' },
      { en: 'Ice helps swelling and pain when used correctly.', ar: 'الثلج يساعد تورماً وألماً عند استخدامه صحيحاً.' },
    ],
  },
  'q-L15-033-10': {
    vignette: { en: 'A minor fall fractured a hip that should have withstood it.', ar: 'سقوط بسيط كسر وركاً كان يجب أن يتحمله.' },
    optionRationales: [
      { en: 'Ignoring bone health invites the next, worse fracture.', ar: 'تجاهل صحة عظم يدعو الكسر التالي الأسوأ.' },
      { en: 'Correct — assessing and treating osteoporosis prevents the next fragility fracture.', ar: 'صحيح — تقييم هشاشة عظام وعلاجها يمنع كسر الهشاشة التالي.' },
      { en: 'Bed rest weakens bone and muscle even further.', ar: 'راحة سرير تضعف عظماً وعضلة أكثر.' },
      { en: 'Family support helps, but treatment is a clinical duty.', ar: 'دعم عائلة يساعد، لكن العلاج واجب سريري.' },
    ],
  },
  'q-L15-033-11': {
    vignette: { en: 'A patient wants to walk unaided to prove recovery is complete.', ar: 'يريد مريض المشي دون معين لإثبات اكتمال التعافي.' },
    optionRationales: [
      { en: 'Unaided walking early risks falls and joint dislocation.', ar: 'مشي دون معين مبكراً يخاطر بسقوط وخلع مفصل.' },
      { en: 'Correct — prescribed aids with taught technique keep walking safe.', ar: 'صحيح — معينات موصوفة بتقنية معلّمة تبقي المشي آمناً.' },
      { en: 'Permanent wheelchair use abandons recoverable walking function.', ar: 'استخدام كرسي متحرك دائم يهجر وظيفة مشي قابلة للتعافي.' },
      { en: 'Stick side and technique matter; guesswork risks falls.', ar: 'جانب عصا وتقنيتها يهمان؛ والتخمين يخاطر بسقوط.' },
    ],
  },
  'q-L15-033-12': {
    vignette: { en: 'Discharge day approaches and home has steep stairs outside.', ar: 'يقترب يوم خروج وبيت له سلالم شديدة بالخارج.' },
    optionRationales: [
      { en: 'Exercises alone ignore stairs, equipment and falls hazards.', ar: 'تمارين وحدها تتجاهل سلالم ومعدات ومخاطر سقوط.' },
      { en: 'Correct — home assessment, equipment, falls review and follow-up make discharge safe.', ar: 'صحيح — تقييم بيت ومعدات ومراجعة سقوط ومتابعة تجعل الخروج آمناً.' },
      { en: 'New shoes are minor beside access and equipment needs.', ar: 'حذاء جديد بسيط بجانب احتياجات وصول ومعدات.' },
      { en: 'Stopping analgesia blocks exercises recovery depends on.', ar: 'إيقاف تسكين يحجب تمارين يعتمد عليها التعافي.' },
    ],
  },
};
