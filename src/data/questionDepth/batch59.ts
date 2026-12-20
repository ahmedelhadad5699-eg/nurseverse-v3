/**
 * Phase 59 question depth, batch 59 — quiz-NV-L18-008 (Refugee and
 * Migrant Health Nursing), quiz-NV-L18-009 (Humanitarian and Disaster
 * Nursing), quiz-NV-L18-010 (The Future of Nursing), quiz-NV-L18-011,
 * quiz-NV-L18-012 and quiz-NV-L18-013 (Skills Mastery).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH59_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L18-008 — Refugee and Migrant Health Nursing
  'q-L18-008-01': {
    vignette: { en: 'Two new patients describe very different legal positions at registration.', ar: 'مريضان جديدان يصفان وضعين قانونيين مختلفين تماماً عند التسجيل.' },
    optionRationales: [
      { en: 'Refugees have crossed an international border fleeing persecution or danger.', ar: 'اللاجئون عبروا حدوداً دولية هرباً من اضطهاد أو خطر.' },
      { en: 'Waiting for a decision describes an asylum seeker, not a refugee.', ar: 'انتظار القرار يصف طالب لجوء، لا لاجئاً معترفاً به.' },
      { en: 'Moving for work describes labour migration, not granted protection.', ar: 'الانتقال للعمل يصف هجرة عمل، لا حماية ممنوحة رسمياً.' },
      { en: 'Correct — refugee status has already been formally granted to this person.', ar: 'صحيح — وضع اللاجئ مُنح رسمياً لهذا الشخص بالفعل.' },
    ],
  },
  'q-L18-008-02': {
    vignette: { en: 'A family fled fighting to another province inside their own country.', ar: 'أسرة هربت من القتال إلى محافظة أخرى داخل بلدها نفسه.' },
    optionRationales: [
      { en: 'Correct — displacement without crossing a border is internal displacement.', ar: 'صحيح — النزوح دون عبور حدود هو نزوح داخلي.' },
      { en: 'Refugee status requires crossing an international border for protection.', ar: 'وضع اللاجئ يتطلب عبور حدود دولية طلباً للحماية.' },
      { en: 'Economic migration is movement for livelihood, not forced internal flight.', ar: 'الهجرة الاقتصادية انتقال للرزق، لا هروب داخلي قسري.' },
      { en: 'Statelessness means no nationality, which is a different legal problem.', ar: 'انعدام الجنسية يعني بلا جنسية، وهي مشكلة قانونية مختلفة.' },
    ],
  },
  'q-L18-008-03': {
    vignette: { en: 'A newly arrived man has empty medicine packets from months ago.', ar: 'رجل وصل حديثاً يحمل علب أدوية فارغة منذ شهور.' },
    optionRationales: [
      { en: 'Correct — interrupted chronic treatment hides behind acute arrival needs.', ar: 'صحيح — علاج مزمن متقطع يختفي خلف احتياجات الوصول الحادة.' },
      { en: 'Acute injuries are visible and usually assessed first at arrival.', ar: 'الإصابات الحادة ظاهرة وتُقيّم عادة أولاً عند الوصول.' },
      { en: 'Common colds are minor and rarely cause serious deterioration.', ar: 'نزلات البرد الشائعة بسيطة ونادراً تسبب تدهوراً خطيراً.' },
      { en: 'Missing records matter, but untreated disease harms sooner.', ar: 'سجلات مفقودة مهمة، لكن مرضاً غير معالج يضر أسرع.' },
    ],
  },
  'q-L18-008-04': {
    vignette: { en: 'A well-looking new arrival has a completely normal examination today.', ar: 'وافد جديد يبدو بخير وفحصه طبيعي تماماً اليوم.' },
    optionRationales: [
      { en: 'Correct — latent infection and anaemia can exist with normal examination.', ar: 'صحيح — عدوى كامنة وفقر دم قد يوجدان مع فحص طبيعي.' },
      { en: 'Normal findings do not exclude silent disease needing screening.', ar: 'نتائج طبيعية لا تستبعد مرضاً صامتاً يحتاج فحصاً وقائياً.' },
      { en: 'Appearance and examination cannot prove overall health alone.', ar: 'المظهر والفحص لا يثبتان الصحة العامة وحدهما أبداً.' },
      { en: 'Physical screening needs remain alongside any mental health needs.', ar: 'احتياجات فحص جسدي تبقى بجانب أي احتياجات نفسية.' },
    ],
  },
  'q-L18-008-05': {
    vignette: { en: 'A patient flinches when the examination room door closes behind them.', ar: 'مريض ينتفض عندما يُغلق باب غرفة الفحص خلفه.' },
    optionRationales: [
      { en: 'A closed door may feel like detention rather than privacy.', ar: 'باب مغلق قد يبدو كاحتجاز بدلاً من الخصوصية.' },
      { en: 'Demanding a full violence history first can retraumatise the patient.', ar: 'طلب تاريخ عنف كامل أولاً قد يعيد صدمة المريض.' },
      { en: 'Correct — explanation, permission and visible exits restore control and safety.', ar: 'صحيح — الشرح والإذن ومخارج ظاهرة تعيد التحكم والأمان.' },
      { en: 'Removing belongings unexplained repeats powerlessness and destroys trust.', ar: 'أخذ المتعلقات دون شرح يكرر العجز ويدمر الثقة.' },
    ],
  },
  'q-L18-008-06': {
    vignette: { en: 'A patient whispers that hospital attendance might ruin their claim.', ar: 'مريض يهمس أن حضور المستشفى قد يدمر طلب لجوئه.' },
    optionRationales: [
      { en: 'An absolute promise may be false and later destroy credibility.', ar: 'وعد مطلق قد يكون كاذباً ويدمر المصداقية لاحقاً.' },
      { en: 'Delaying care until a decision risks preventable deterioration meanwhile.', ar: 'تأجيل الرعاية حتى القرار يخاطر بتدهور يمكن منعه.' },
      { en: 'Refusing discussion leaves fear unanswered and deters attendance.', ar: 'رفض النقاش يترك الخوف بلا رد ويردع الحضور.' },
      { en: 'Correct — accurate information about reporting limits builds informed trust.', ar: 'صحيح — معلومات دقيقة عن حدود الإبلاغ تبني ثقة مستنيرة.' },
    ],
  },
  'q-L18-008-07': {
    vignette: { en: 'A new family missed two appointments in an unfamiliar city.', ar: 'أسرة جديدة فاتها موعدان في مدينة غير مألوفة لها.' },
    optionRationales: [
      { en: 'Correct — written details, a map and confirmation turn intention into attendance.', ar: 'صحيح — تفاصيل مكتوبة وخريطة وتأكيد تحول النية إلى حضور.' },
      { en: 'Verbal instructions alone are easily forgotten or misunderstood entirely.', ar: 'تعليمات شفوية وحدها تُنسى أو تُفهم خطأ بسهولة.' },
      { en: 'A bare phone number gives no place, date or route.', ar: 'رقم هاتف مجرد لا يعطي مكاناً أو تاريخاً أو طريقاً.' },
      { en: 'Neighbours may be unavailable, inaccurate or breach family privacy.', ar: 'الجيران قد لا يتوفرون أو يخطئون أو يخرقون الخصوصية.' },
    ],
  },
  'q-L18-008-08': {
    vignette: { en: 'A bereaved patient reports only headaches, insomnia and withdrawal.', ar: 'مريض فاقد يبلغ فقط عن صداع وأرق وانسحاب اجتماعي.' },
    optionRationales: [
      { en: 'Mental health needs are common after loss and displacement.', ar: 'احتياجات الصحة النفسية شائعة بعد الفقد والنزوح القسري.' },
      { en: 'Any trained nurse can ask gently and refer appropriately.', ar: 'أي ممرضة مدربة تستطيع السؤال بلطف والإحالة المناسبة.' },
      { en: 'Many patients accept help when enquiry feels safe.', ar: 'مرضى كثيرون يقبلون المساعدة عندما يبدو السؤال آمناً.' },
      { en: 'Correct — distress often hides as physical symptoms or normalised suffering.', ar: 'صحيح — الضيق يختبئ غالباً كأعراض جسدية أو معاناة معتادة.' },
    ],
  },
  'q-L18-008-09': {
    vignette: { en: 'A migrant with diabetes will move accommodation again next week.', ar: 'مهاجر مصاب بالسكري سينتقل سكنه مجدداً الأسبوع المقبل.' },
    optionRationales: [
      { en: 'Waiting until illness appears allows a preventable treatment gap.', ar: 'الانتظار حتى ظهور المرض يسمح بفجوة علاج يمكن منعها.' },
      { en: 'Correct — bridging supply plus named handover protects continuity during moves.', ar: 'صحيح — إمداد جسر مع تسليم مسمى يحمي الاستمرارية أثناء التنقل.' },
      { en: 'A permanent address may never come before treatment stops.', ar: 'عنوان دائم قد لا يأتي أبداً قبل توقف العلاج.' },
      { en: 'Emergency care cannot replace routine diabetes follow-up and monitoring.', ar: 'رعاية الطوارئ لا تستبدل متابعة سكري روتينية ومراقبة منتظمة.' },
    ],
  },
  'q-L18-008-10': {
    vignette: { en: 'A nurse asks which countries a patient passed through recently.', ar: 'ممرضة تسأل عن البلدان التي مر بها مريض مؤخراً.' },
    optionRationales: [
      { en: 'Judging story credibility is not a nursing clinical role.', ar: 'الحكم على مصداقية القصة ليس دوراً تمريضياً سريرياً.' },
      { en: 'Curiosity alone never justifies intrusive personal questioning here.', ar: 'الفضول وحده لا يبرر أبداً أسئلة شخصية متطفلة هنا.' },
      { en: 'Correct — route guides infection screening and reveals interrupted treatment.', ar: 'صحيح — الطريق يوجه فحص العدوى ويكشف علاجاً متقطعاً.' },
      { en: 'Reporting journeys to authorities breaches trust and confidentiality.', ar: 'إبلاغ السلطات عن الرحلات يخرق الثقة والسرية المهنية.' },
    ],
  },
  'q-L18-008-11': {
    vignette: { en: 'A teenager arrives with an unrelated adult answering every question.', ar: 'مراهق يصل مع بالغ غير قريب يجيب عن كل سؤال.' },
    optionRationales: [
      { en: 'Correct — safeguarding and a lawful decision maker must come first.', ar: 'صحيح — الحماية وصاحب قرار قانوني يجب أن يأتيا أولاً.' },
      { en: 'Presence alone proves no guardianship or safe authority whatsoever.', ar: 'الحضور وحده لا يثبت وصاية أو سلطة آمنة إطلاقاً.' },
      { en: 'Refusing care abandons a vulnerable minor needing protection.', ar: 'رفض الرعاية يهجر قاصراً ضعيفاً يحتاج حماية عاجلة.' },
      { en: 'A child signature cannot replace lawful consent arrangements.', ar: 'توقيع طفل لا يستبدل ترتيبات موافقة قانونية صحيحة.' },
    ],
  },
  'q-L18-008-12': {
    vignette: { en: 'A patient nods through a consent discussion in unfamiliar language.', ar: 'مريض يومئ خلال نقاش موافقة بلغة غير مألوفة له.' },
    optionRationales: [
      { en: 'Family interpreting risks filtering, errors and lost confidentiality.', ar: 'ترجمة الأسرة تخاطر بالتصفية والأخطاء وفقدان السرية.' },
      { en: 'Nodding may signal politeness rather than actual understanding.', ar: 'الإيماء قد يعني أدباً بدلاً من فهم حقيقي فعلي.' },
      { en: 'Unreadable written consent cannot demonstrate informed agreement.', ar: 'موافقة مكتوبة غير مقروءة لا تثبت اتفاقاً مستنيراً.' },
      { en: 'Correct — professional interpreting with teach back confirms real comprehension.', ar: 'صحيح — ترجمة مهنية مع إعادة شرح تؤكد فهماً حقيقياً.' },
    ],
  },
  // quiz-NV-L18-009 — Humanitarian and Disaster Nursing
  'q-L18-009-01': {
    vignette: { en: 'A relief team reviews its charter before entering a conflict zone.', ar: 'فريق إغاثة يراجع ميثاقه قبل دخول منطقة نزاع مسلح.' },
    optionRationales: [
      { en: 'Correct — humanity, impartiality, neutrality and independence govern humanitarian action.', ar: 'صحيح — الإنسانية والحياد وعدم التحيز والاستقلال تحكم العمل الإنساني.' },
      { en: 'Speed and economy are management aims, not humanitarian principles.', ar: 'السرعة والاقتصاد أهداف إدارة، لا مبادئ إنسانية أساسية.' },
      { en: 'Triage and transport are response tasks, not governing principles.', ar: 'الفرز والنقل مهام استجابة، لا مبادئ حاكمة عامة.' },
      { en: 'Assessment through evaluation describes the nursing process cycle.', ar: 'التقييم حتى التقويم يصف دورة عملية التمريض المعروفة.' },
    ],
  },
  'q-L18-009-02': {
    vignette: { en: 'Patients from rival communities arrive at the same field clinic.', ar: 'مرضى من مجتمعات متنافسة يصلون إلى العيادة الميدانية نفسها.' },
    optionRationales: [
      { en: 'Correct — impartial care follows need alone, never identity or allegiance.', ar: 'صحيح — رعاية غير متحيزة تتبع الحاجة وحدها، لا الهوية أو الولاء.' },
      { en: 'Serving the controlling side destroys impartiality and safe access.', ar: 'خدمة الطرف المسيطر تدمر عدم التحيز والوصول الآمن.' },
      { en: 'Ability to pay must never rank humanitarian clinical need.', ar: 'القدرة على الدفع لا ترتب أبداً حاجة سريرية إنسانية.' },
      { en: 'Group size does not outweigh individual urgency of need.', ar: 'حجم المجموعة لا يفوق إلحاح حاجة الفرد الطبية.' },
    ],
  },
  'q-L18-009-03': {
    vignette: { en: 'Dozens of casualties arrive while only two theatre teams work.', ar: 'عشرات المصابين يصلون بينما يعمل فريقا عمليات فقط.' },
    optionRationales: [
      { en: 'Arrival order wastes scarce resources on less urgent cases.', ar: 'ترتيب الوصول يهدر موارد نادرة على حالات أقل إلحاحاً.' },
      { en: 'Age alone ignores injury severity and survival chance.', ar: 'العمر وحده يتجاهل شدة الإصابة وفرصة النجاة المتوقعة.' },
      { en: 'Correct — urgency balanced against available resources saves most lives.', ar: 'صحيح — إلحاح متوازن مع موارد متاحة ينقذ أكثر الأرواح.' },
      { en: 'Family presence must not buy priority over clinical need.', ar: 'حضور الأسرة لا يشتري أولوية فوق الحاجة السريرية.' },
    ],
  },
  'q-L18-009-04': {
    vignette: { en: 'One casualty has catastrophic injuries beyond current treatment capacity.', ar: 'مصاب واحد إصاباته كارثية تفوق قدرة العلاج الحالية المتاحة.' },
    optionRationales: [
      { en: 'Abandonment denies dignity, analgesia and human presence entirely.', ar: 'الهجر ينكر الكرامة وتسكين الألم والحضور الإنساني تماماً.' },
      { en: 'Treating first would consume resources from salvageable casualties.', ar: 'العلاج أولاً سيستهلك موارد من مصابين قابلين للإنقاذ.' },
      { en: 'Correct — comfort care with reassessment respects dignity and changing capacity.', ar: 'صحيح — رعاية راحة مع إعادة تقييم تحترم الكرامة وتغير القدرة.' },
      { en: 'Sending home abandons monitoring, comfort and family support.', ar: 'الإرسال للبيت يهجر المراقبة والراحة ودعم الأسرة كلياً.' },
    ],
  },
  'q-L18-009-05': {
    vignette: { en: 'Smoke and unstable walls surround casualties at a blast scene.', ar: 'دخان وجدران غير مستقرة تحيط بمصابين في موقع انفجار.' },
    optionRationales: [
      { en: 'Equipment matters far less than keeping responders alive.', ar: 'المعدات تهم أقل بكثير من إبقاء المستجيبين أحياء.' },
      { en: 'Tidiness is irrelevant beside collapse and secondary hazards.', ar: 'الترتيب لا علاقة له بجانب انهيار ومخاطر ثانوية.' },
      { en: 'Insurance rules are not the clinical reason for safety.', ar: 'قواعد التأمين ليست السبب السريري لسلامة الموقع.' },
      { en: 'Correct — an injured rescuer consumes resources and reduces response capacity.', ar: 'صحيح — منقذ مصاب يستهلك موارد ويقلل قدرة الاستجابة.' },
    ],
  },
  'q-L18-009-06': {
    vignette: { en: 'A crowded camp has shared latrines and unsafe drinking water.', ar: 'مخيم مزدحم فيه مراحيض مشتركة ومياه شرب غير آمنة.' },
    optionRationales: [
      { en: 'Correct — water, sanitation and measles vaccination prevent mass deaths.', ar: 'صحيح — ماء وصرف صحي وتطعيم حصبة يمنعون وفيات جماعية.' },
      { en: 'Antibiotics treat some illness but cannot stop transmission sources.', ar: 'مضادات حيوية تعالج بعض المرض لكن لا توقف مصادر الانتقال.' },
      { en: 'More beds help individuals while outbreaks keep multiplying cases.', ar: 'أسرّة أكثر تساعد أفراداً بينما تفشيات تضاعف الحالات.' },
      { en: 'Counselling matters, but diarrhoea and measles kill faster.', ar: 'المشورة مهمة، لكن إسهالاً وحصبة يقتلان أسرع بكثير.' },
    ],
  },
  'q-L18-009-07': {
    vignette: { en: 'A bleeding trauma casualty arrives cold, pale and gasping.', ar: 'مصاب صدمة ينزف يصل بارداً شاحباً ويلهث بشدة.' },
    optionRationales: [
      { en: 'Correct — haemorrhage, airway, breathing and hypothermia kill earliest.', ar: 'صحيح — نزيف ومجرى هواء وتنفس وانخفاض حرارة تقتل أبكر.' },
      { en: 'Pain and paperwork matter after immediate life threats.', ar: 'ألم وأوراق يهمان بعد تهديدات حياة فورية مباشرة.' },
      { en: 'Fractures and infection rarely kill before bleeding or hypoxia.', ar: 'كسور وعدوى نادراً تقتل قبل نزيف أو نقص أكسجين.' },
      { en: 'Routine measurements do not replace treating lethal problems first.', ar: 'قياسات روتينية لا تستبدل علاج مشاكل قاتلة أولاً.' },
    ],
  },
  'q-L18-009-08': {
    vignette: { en: 'Rotating teams ask where a transferred child was sent yesterday.', ar: 'فرق متناوبة تسأل أين أُرسل طفل منقول أمس.' },
    optionRationales: [
      { en: 'Correct — records support reunification, supplies and safe team handover.', ar: 'صحيح — سجلات تدعم لم الشمل وإمدادات وتسليم فريق آمن.' },
      { en: 'Documentation has life-saving continuity value beyond tidiness alone.', ar: 'توثيق له قيمة استمرارية منقذة تتجاوز مجرد ترتيب إداري.' },
      { en: 'Records reduce some risk but cannot avoid all liability.', ar: 'سجلات تقلل بعض خطر لكن لا تتجنب كل مسؤولية.' },
      { en: 'Triage still needs clinical judgement despite good documentation.', ar: 'فرز ما زال يحتاج حكماً سريرياً رغم توثيق جيد.' },
    ],
  },
  'q-L18-009-09': {
    vignette: { en: 'Cries come from a damaged building not yet declared safe.', ar: 'صرخات تأتي من مبنى متضرر لم يُعلن آمناً بعد.' },
    optionRationales: [
      { en: 'Uncleared entry risks secondary collapse and more casualties.', ar: 'دخول غير مصرح يخاطر بانهيار ثانوي ومصابين أكثر.' },
      { en: 'Entering alone removes backup if the structure fails.', ar: 'دخول منفرد يزيل دعماً إذا فشل هيكل المبنى.' },
      { en: 'Correct — clearance and rescue coordination protect casualties and responders.', ar: 'صحيح — تصريح وتنسيق إنقاذ يحميان مصابين ومستجيبين معاً.' },
      { en: 'Sending a colleague transfers the same unacceptable risk.', ar: 'إرسال زميل ينقل الخطر غير المقبول نفسه إليه.' },
    ],
  },
  'q-L18-009-10': {
    vignette: { en: 'A clinic treats wounded people from both sides of fighting.', ar: 'عيادة تعالج جرحى من طرفي القتال الدائر معاً.' },
    optionRationales: [
      { en: 'Neutrality still cares deeply about relieving human suffering.', ar: 'حياد ما زال يهتم بعمق بتخفيف معاناة إنسانية.' },
      { en: 'Correct — not taking sides preserves access to everyone needing care.', ar: 'صحيح — عدم الانحياز يحفظ وصولاً لكل محتاج رعاية.' },
      { en: 'Wounded combatants still receive care based on need.', ar: 'مقاتلون جرحى ما زالوا يتلقون رعاية حسب الحاجة.' },
      { en: 'Supporting either side ends neutrality and endangers access.', ar: 'دعم أي طرف ينهي حياداً ويعرض وصولاً للخطر.' },
    ],
  },
  'q-L18-009-11': {
    vignette: { en: 'After flooding, staff cannot wash hands between patient contacts.', ar: 'بعد فيضان، لا يستطيع طاقم غسل أيدي بين ملامسات مرضى.' },
    optionRationales: [
      { en: 'Correct — without safe water and sanitation, infection control collapses.', ar: 'صحيح — دون ماء آمن وصرف صحي، تنهار مكافحة عدوى.' },
      { en: 'Stationery shortage inconveniences records, not pathogen transmission directly.', ar: 'نقص قرطاسية يزعج سجلات، لا انتقال ممرضات مباشرة.' },
      { en: 'Air conditioning affects comfort more than basic hygiene.', ar: 'تكييف يؤثر راحة أكثر من نظافة أساسية ضرورية.' },
      { en: 'Parking problems do not spread enteric infection between patients.', ar: 'مشاكل مواقف لا تنشر عدوى معوية بين مرضى.' },
    ],
  },
  'q-L18-009-12': {
    vignette: { en: 'An exhausted night team prepares to hand over unstable patients.', ar: 'فريق ليل مرهق يستعد لتسليم مرضى غير مستقرين.' },
    optionRationales: [
      { en: 'Leaving silently loses pending tasks and deterioration warnings.', ar: 'مغادرة صامتة تفقد مهام معلقة وتحذيرات تدهور مهمة.' },
      { en: 'Correct — structured handover carries instability, tasks and resource limits.', ar: 'صحيح — تسليم منظم يحمل عدم استقرار ومهام وحدود موارد.' },
      { en: 'Nurses rotating in need the same safety information.', ar: 'ممرضات متناوبات يحتجن معلومات سلامة نفسها تماماً أيضاً.' },
      { en: 'Guessing the story clusters errors at team transitions.', ar: 'تخمين القصة يجمع أخطاء عند انتقالات فرق العمل.' },
    ],
  },
  // quiz-NV-L18-010 — The Future of Nursing
  'q-L18-010-01': {
    vignette: { en: 'A new dashboard flags a patient the nurse finds clinically stable.', ar: 'لوحة جديدة تنبه عن مريض تجده الممرضة مستقراً سريرياً.' },
    optionRationales: [
      { en: 'Algorithms cannot replace bedside context, values or professional judgment.', ar: 'خوارزميات لا تستبدل سياق سرير وقيماً وحكماً مهنياً.' },
      { en: 'Correct — the tool detects patterns; the nurse interprets them in context.', ar: 'صحيح — أداة تكشف أنماطاً؛ والممرضة تفسرها في سياق.' },
      { en: 'Accuracy varies with data quality and patient population.', ar: 'دقة تتغير مع جودة بيانات وفئة مرضى مدروسة.' },
      { en: 'New tools inherit bias from their training data.', ar: 'أدوات جديدة ترث تحيزاً من بيانات تدريبها الأصلية.' },
    ],
  },
  'q-L18-010-02': {
    vignette: { en: 'No sepsis alert fires, yet a patient looks mottled and drowsy.', ar: 'لا تنبيه إنتان يظهر، لكن مريضاً يبدو مرقطاً ونعسان.' },
    optionRationales: [
      { en: 'Correct — clinical assessment outranks a silent tool; escalate and document.', ar: 'صحيح — تقييم سريري يفوق أداة صامتة؛ صعّد ووثّق.' },
      { en: 'Trusting silence over visible deterioration delays life-saving treatment.', ar: 'ثقة بصمت فوق تدهور ظاهر تؤخر علاجاً منقذاً للحياة.' },
      { en: 'Restarting software does nothing for the deteriorating patient.', ar: 'إعادة تشغيل برنامج لا تفعل شيئاً لمريض متدهور.' },
      { en: 'Waiting for routine observations wastes the treatment window.', ar: 'انتظار ملاحظات روتينية يهدر نافذة علاج حاسمة مبكرة.' },
    ],
  },
  'q-L18-010-03': {
    vignette: { en: 'A prescriber reviews genetic results before choosing a medicine.', ar: 'واصف يراجع نتائج وراثية قبل اختيار دواء مناسب.' },
    optionRationales: [
      { en: 'Correct — variants predict how this patient may metabolise a drug.', ar: 'صحيح — متغيرات تتنبأ كيف قد يستقلب مريض دواء.' },
      { en: 'Infection diagnosis needs microbiology, not drug-metabolism genetics.', ar: 'تشخيص عدوى يحتاج ميكروبيولوجي، لا وراثة استقلاب دواء.' },
      { en: 'Renal function is measured by blood and urine tests.', ar: 'وظيفة كلى تُقاس بفحوص دم وبول مخبرية.' },
      { en: 'No test result ever replaces informed patient consent.', ar: 'لا نتيجة فحص تستبدل أبداً موافقة مريض مستنيرة.' },
    ],
  },
  'q-L18-010-04': {
    vignette: { en: 'A genetic result arrives that also affects the patient siblings.', ar: 'نتيجة وراثية تصل وتؤثر أيضاً في إخوة المريض.' },
    optionRationales: [
      { en: 'Cost alone does not create exceptional confidentiality duties.', ar: 'تكلفة وحدها لا تخلق واجبات سرية استثنائية خاصة.' },
      { en: 'Many genetic results are normal or uncertain findings.', ar: 'نتائج وراثية كثيرة طبيعية أو غير مؤكدة المعنى.' },
      { en: 'Correct — genetic data identifies people and reveals relatives information too.', ar: 'صحيح — بيانات وراثية تعرّف أشخاصاً وتكشف معلومات أقارب أيضاً.' },
      { en: 'Storage format matters less than identifiability and family implications.', ar: 'شكل تخزين يهم أقل من قابلية تعريف وتبعات عائلية.' },
    ],
  },
  'q-L18-010-05': {
    vignette: { en: 'A hospital funds targeted therapy while vaccination coverage keeps falling.', ar: 'مستشفى يمول علاجاً موجهاً بينما تغطية تطعيم تستمر بالانخفاض.' },
    optionRationales: [
      { en: 'Correct — costly precision care must not displace high-yield population prevention.', ar: 'صحيح — رعاية دقيقة مكلفة لا تزاحم وقاية سكانية عالية العائد.' },
      { en: 'Precision medicine is complex, not overly simple clinically.', ar: 'طب دقيق معقد، لا بسيط أكثر من اللازم سريرياً.' },
      { en: 'Targeted care complements rather than replaces public health.', ar: 'رعاية موجهة تكمل صحة عامة بدلاً من استبدالها.' },
      { en: 'Selected precision treatments do have supporting evidence bases.', ar: 'علاجات دقيقة مختارة لديها قواعد أدلة داعمة فعلاً.' },
    ],
  },
  'q-L18-010-06': {
    vignette: { en: 'A ward replaces paper charts with an electronic observation system.', ar: 'جناح يستبدل مخططات ورقية بنظام ملاحظات إلكتروني جديد.' },
    optionRationales: [
      { en: 'Score calculation knowledge is new learning technology demands.', ar: 'معرفة حساب درجة تعلم جديد تفرضه تقنية حديثة.' },
      { en: 'Documentation fields change whenever systems are redesigned locally.', ar: 'حقول توثيق تتغير كلما أعيد تصميم أنظمة محلياً.' },
      { en: 'Dashboard skills are acquired with each new platform.', ar: 'مهارات لوحات تُكتسب مع كل منصة جديدة تدخل.' },
      { en: 'Correct — accountability for assessment, escalation and record never changes.', ar: 'صحيح — مساءلة عن تقييم وتصعيد وسجل لا تتغير أبداً.' },
    ],
  },
  'q-L18-010-07': {
    vignette: { en: 'Decision support recommends discharge for a patient still breathless.', ar: 'دعم قرار يوصي بخروج لمريض ما زال ضيق النفس.' },
    optionRationales: [
      { en: 'Correct — state assessment, escalate and document reasons for deviating.', ar: 'صحيح — اعرض تقييماً وصعّد ووثّق أسباب الانحراف.' },
      { en: 'Blind compliance abandons judgment when the tool errs.', ar: 'امتثال أعمى يهجر حكماً عندما تخطئ أداة ذكية.' },
      { en: 'Silent ignoring leaves no defensible reasoning trail behind.', ar: 'تجاهل صامت لا يترك أثر تعليل قابل للدفاع.' },
      { en: 'Patients should not arbitrate professional clinical disagreements alone.', ar: 'مرضى لا يحكّمون خلافات سريرية مهنية وحدهم أبداً.' },
    ],
  },
  'q-L18-010-08': {
    vignette: { en: 'Managers list ward tasks automation might safely support soon.', ar: 'مديرون يسردون مهام جناح قد تدعمها أتمتة بأمان قريباً.' },
    optionRationales: [
      { en: 'Understanding needs human conversation, cues and teach back.', ar: 'فهم يحتاج محادثة بشرية وإشارات وإعادة شرح مؤكدة.' },
      { en: 'Comforting grief is relational work no automation performs.', ar: 'مواساة حزن عمل علائقي لا تؤديه أتمتة أبداً.' },
      { en: 'Correct — flagging numeric score trends suits pattern detection well.', ar: 'صحيح — تنبيه اتجاهات درجات رقمية يناسب كشف أنماط جيداً.' },
      { en: 'Capacity judgement requires nuanced human assessment and law.', ar: 'حكم أهلية يتطلب تقييماً بشرياً دقيقاً وقانوناً مطبقاً.' },
    ],
  },
  'q-L18-010-09': {
    vignette: { en: 'An unfamiliar application recommends changing a patient care plan.', ar: 'تطبيق غير مألوف يوصي بتغيير خطة رعاية مريض.' },
    optionRationales: [
      { en: 'Correct — verify purpose, correct patient data and local approval first.', ar: 'صحيح — تحقق غرضاً وبيانات مريض صحيحة واعتماداً محلياً أولاً.' },
      { en: 'Assumed validation risks acting on untested unsafe advice.', ar: 'تحقق مفترض يخاطر بعمل بنصيحة غير مختبرة وغير آمنة.' },
      { en: 'Patients cannot validate a clinical tool for staff.', ar: 'مرضى لا يستطيعون التحقق من أداة سريرية للطاقم.' },
      { en: 'Night use increases risk when support is thinner.', ar: 'استخدام ليلي يزيد خطراً عندما يكون دعم أرق.' },
    ],
  },
  'q-L18-010-10': {
    vignette: { en: 'A patient asks what a genomic test means for children.', ar: 'مريض يسأل ماذا يعني فحص جينومي لأطفاله مستقبلاً.' },
    optionRationales: [
      { en: 'Correct — nurses explain, consent and safeguard results and family implications.', ar: 'صحيح — ممرضات يشرحن ويأخذن موافقة ويحمين نتائج وتبعات عائلية.' },
      { en: 'Ordering every genetic test is not the nursing role.', ar: 'طلب كل فحص وراثي ليس دور تمريض الأساسي.' },
      { en: 'Genomics supplements anatomy rather than replacing its teaching.', ar: 'جينوميات تكمل تشريحاً بدلاً من استبدال تدريسه الأساسي.' },
      { en: 'Licensure law is not the main stated reason here.', ar: 'قانون ترخيص ليس السبب الرئيسي المذكور هنا إطلاقاً.' },
    ],
  },
  'q-L18-010-11': {
    vignette: { en: 'A prediction model arrives from a very different hospital population.', ar: 'نموذج تنبؤ يصل من فئة مستشفى مختلفة جداً.' },
    optionRationales: [
      { en: 'Speed is a technical detail, not the accuracy risk.', ar: 'سرعة تفصيل تقني، لا خطر دقة سريرية رئيسي.' },
      { en: 'Cost says nothing about whether predictions still hold.', ar: 'تكلفة لا تقول شيئاً عن بقاء تنبؤات صحيحة.' },
      { en: 'Correct — different documentation and patient mix can break model accuracy.', ar: 'صحيح — توثيق وفئة مرضى مختلفان قد يكسران دقة نموذج.' },
      { en: 'Simplicity alone does not invalidate a transferred model.', ar: 'بساطة وحدها لا تبطل نموذجاً منقولاً من مكان آخر.' },
    ],
  },
  'q-L18-010-12': {
    vignette: { en: 'A nurse follows an approved tool recommendation that harms a patient.', ar: 'ممرضة تتبع توصية أداة معتمدة تضر مريضاً فعلياً.' },
    optionRationales: [
      { en: 'Software cannot hold professional accountability for clinical decisions.', ar: 'برنامج لا يحمل مساءلة مهنية عن قرارات سريرية.' },
      { en: 'Regulatory approval permits use without ending professional accountability.', ar: 'اعتماد تنظيمي يسمح استخداماً دون إنهاء مساءلة مهنية.' },
      { en: 'Vendors do not share the nurse registration accountability.', ar: 'بائعون لا يشاركون مساءلة تسجيل ممرضة مهنية قانونياً.' },
      { en: 'Correct — the nurse remains accountable for decisions made using tools.', ar: 'صحيح — ممرضة تبقى مساءلة عن قرارات اتخذت بأدوات.' },
    ],
  },
  // quiz-NV-L18-011 — Skills Mastery
  'q-L18-011-01': {
    vignette: { en: 'A patient breathes faster whenever staff watch the chest openly.', ar: 'مريض يتنفس أسرع كلما راقب طاقم صدره علناً.' },
    optionRationales: [
      { en: 'Patients cannot reliably count their own unconscious breathing.', ar: 'مرضى لا يعدون تنفسهم اللاواعي بموثوقية كافية أبداً.' },
      { en: 'Correct — a full unnoticed minute avoids awareness and multiplication errors.', ar: 'صحيح — دقيقة كاملة دون ملاحظة تتجنب وعياً وأخطاء ضرب.' },
      { en: 'Short counts multiply small errors into large inaccuracies.', ar: 'عد قصير يضاعف أخطاء صغيرة إلى عدم دقة كبيرة.' },
      { en: 'Monitor estimates miss shallow or irregular breathing patterns.', ar: 'تقديرات مراقب تفقد أنماط تنفس ضحلة أو غير منتظمة.' },
    ],
  },
  'q-L18-011-02': {
    vignette: { en: 'Two blood pressure readings differ widely on the same arm.', ar: 'قراءتا ضغط دم تختلفان كثيراً على الذراع نفسها.' },
    optionRationales: [
      { en: 'Correct — cuff size and arm position are commonest error sources.', ar: 'صحيح — مقاس كفة ووضع ذراع أشيع مصادر خطأ.' },
      { en: 'Cuff colour has no effect on pressure measurement.', ar: 'لون كفة لا يؤثر إطلاقاً في قياس ضغط.' },
      { en: 'Time of day influences pressure less than technique.', ar: 'وقت يوم يؤثر ضغطاً أقل من تقنية قياس.' },
      { en: 'Brand matters less than correct sizing and positioning.', ar: 'علامة تهم أقل من مقاس صحيح ووضع سليم.' },
    ],
  },
  'q-L18-011-03': {
    vignette: { en: 'A usually hypertensive patient now reads far below personal baseline.', ar: 'مريض ضغطه مرتفع عادة يقرأ الآن أدنى بكثير من أساسه.' },
    optionRationales: [
      { en: 'A large fall from baseline is never automatically normal.', ar: 'انخفاض كبير عن أساس ليس طبيعياً تلقائياً أبداً.' },
      { en: 'Correct — trend against baseline signals deterioration needing assessment and escalation.', ar: 'صحيح — اتجاه مقابل أساس ينذر تدهوراً يحتاج تقييماً وتصعيداً.' },
      { en: 'Device error is possible but must not be assumed.', ar: 'خطأ جهاز ممكن لكن يجب ألا يُفترض وحده.' },
      { en: 'Anxiety usually raises pressure rather than lowering it.', ar: 'قلق يرفع ضغطاً عادة بدلاً من خفضه كثيراً.' },
    ],
  },
  'q-L18-011-04': {
    vignette: { en: 'A saturation trace keeps dropping out on cold fingers.', ar: 'أثر تشبع يستمر بالانقطاع على أصابع باردة جداً.' },
    optionRationales: [
      { en: 'Correct — cold, poor perfusion and dark polish distort the signal.', ar: 'صحيح — برد وضعف تروية وطلاء داكن تشوه إشارة.' },
      { en: 'Resting patients usually give steadier oximetry signals overall.', ar: 'مرضى مستريحون يعطون إشارات قياس أكسجين أثبت عموماً.' },
      { en: 'Wakefulness alone does not degrade pulse oximetry accuracy.', ar: 'يقظة وحدها لا تدهور دقة قياس أكسجين نبضي.' },
      { en: 'Finger probes are standard when perfusion is adequate.', ar: 'مجسات إصبع قياسية عندما تكون تروية كافية جيداً.' },
    ],
  },
  'q-L18-011-05': {
    vignette: { en: 'A breathless patient speaks in two-word phrases between gasps.', ar: 'مريض ضيق نفس يتكلم بعبارات كلمتين بين لهثات.' },
    optionRationales: [
      { en: 'Correct — accessory muscle use with broken speech signals impending failure.', ar: 'صحيح — استخدام عضلات مساعدة مع كلام متقطع ينذر فشلاً وشيكاً.' },
      { en: 'Clear speech at that rate suggests compensated breathing.', ar: 'كلام واضح عند ذلك معدل يوحي تنفساً معوضاً.' },
      { en: 'A short dry cough alone is less immediately threatening.', ar: 'سعال جاف قصير وحده أقل تهديداً فورياً بكثير.' },
      { en: 'Good saturation on air is reassuring, not concerning.', ar: 'تشبع جيد على هواء مطمئن، لا مقلق سريرياً.' },
    ],
  },
  'q-L18-011-06': {
    vignette: { en: 'An early warning score rises during routine ward observations.', ar: 'درجة إنذار مبكر ترتفع أثناء ملاحظات جناح روتينية.' },
    optionRationales: [
      { en: 'A score signals risk without naming its cause.', ar: 'درجة تنذر خطراً دون تسمية سببه الأساسي الحقيقي.' },
      { en: 'Correct — scores trigger review, interpreted alongside clinical judgement always.', ar: 'صحيح — درجات تحفز مراجعة، تُفسر بجانب حكم سريري دائماً.' },
      { en: 'Scores summarise observations; they never replace taking them.', ar: 'درجات تلخص ملاحظات؛ ولا تستبدل أخذها أبداً إطلاقاً.' },
      { en: 'Discharge needs broader assessment than one score alone.', ar: 'خروج يحتاج تقييماً أوسع من درجة واحدة وحدها.' },
    ],
  },
  'q-L18-011-07': {
    vignette: { en: 'A nurse phones a doctor about a rapidly deteriorating patient.', ar: 'ممرضة تتصل بطبيب عن مريض يتدهور بسرعة كبيرة.' },
    optionRationales: [
      { en: 'Vague worry gives no facts, trend or clear request.', ar: 'قلق غامض لا يعطي حقائق أو اتجاهاً أو طلباً واضحاً.' },
      { en: 'A casual chart request understates urgent clinical deterioration.', ar: 'طلب مخطط عابر يقلل تدهوراً سريرياً عاجلاً خطيراً.' },
      { en: 'Claiming no change contradicts the worry being raised.', ar: 'ادعاء لا تغيير يناقض قلقاً يُثار الآن فعلياً.' },
      { en: 'Correct — facts, trend, actions taken and clear request drive response.', ar: 'صحيح — حقائق واتجاه وإجراءات وطلب واضح تقود استجابة.' },
    ],
  },
  'q-L18-011-08': {
    vignette: { en: 'A patient looks grey and restless despite a low score.', ar: 'مريض يبدو رمادياً وقلقاً رغم درجة منخفضة مسجلة.' },
    optionRationales: [
      { en: 'Low scores can miss deterioration clinicians can already see.', ar: 'درجات منخفضة قد تفقد تدهوراً يراه سريريون بالفعل.' },
      { en: 'Repeating scores until high delays help and falsifies purpose.', ar: 'تكرار درجات حتى ترتفع يؤخر مساعدة ويزيف غرضاً.' },
      { en: 'Correct — clinical concern itself is a valid escalation trigger.', ar: 'صحيح — قلق سريري نفسه محفز تصعيد صالح معتمد.' },
      { en: 'Documentation without escalation leaves the patient unreviewed meanwhile.', ar: 'توثيق دون تصعيد يترك مريضاً بلا مراجعة في هذه الأثناء.' },
    ],
  },
  'q-L18-011-09': {
    vignette: { en: 'Night staff read only that observations were stable earlier.', ar: 'طاقم ليل يقرأ فقط أن ملاحظات كانت مستقرة سابقاً.' },
    optionRationales: [
      { en: 'Correct — values, trend and action are what the next clinician needs.', ar: 'صحيح — قيم واتجاه وإجراء ما يحتاجه سريري تالٍ.' },
      { en: 'Brevity is fine when essential data are present.', ar: 'إيجاز جيد عندما تكون بيانات أساسية حاضرة كاملة.' },
      { en: 'Clinical language is appropriate in professional patient records.', ar: 'لغة سريرية مناسبة في سجلات مرضى مهنية رسمية.' },
      { en: 'Nurses document their own observations and actions independently.', ar: 'ممرضات يوثقن ملاحظاتهن وإجراءاتهن باستقلال مهني كامل.' },
    ],
  },
  'q-L18-011-10': {
    vignette: { en: 'A postoperative patient has cold mottled legs and scant urine.', ar: 'مريض بعد عملية ساقاه باردتان مرقطتان وبوله قليل.' },
    optionRationales: [
      { en: 'Correct — cool mottling, delayed refill and oliguria indicate poor perfusion.', ar: 'صحيح — برودة وترقط وامتلاء متأخر وقلة بول تدل ضعف تروية.' },
      { en: 'Warm hands with brisk refill suggest adequate peripheral perfusion.', ar: 'أيد دافئة وامتلاء سريع يوحيان تروية طرفية كافية.' },
      { en: 'Pink membranes argue against significant perfusion failure here.', ar: 'أغشية وردية تجادل ضد فشل تروية مهم هنا.' },
      { en: 'Alert orientation suggests cerebral perfusion is currently maintained.', ar: 'يقظة وتوجه يوحيان تروية دماغية محفوظة حالياً جيداً.' },
    ],
  },
  'q-L18-011-11': {
    vignette: { en: 'A family insists their mother is simply not herself today.', ar: 'أسرة تصر أن أمهم ليست نفسها ببساطة اليوم.' },
    optionRationales: [
      { en: 'A yes-or-no comfort question hides specific change details.', ar: 'سؤال راحة بنعم أو لا يخفي تفاصيل تغيير محددة.' },
      { en: 'Pain relief matters but does not map deterioration.', ar: 'تسكين ألم يهم لكن لا يرسم تدهوراً سريرياً.' },
      { en: 'Correct — comparing today with yesterday plus onset reveals trajectory.', ar: 'صحيح — مقارنة اليوم بأمس مع بداية تكشف مساراً.' },
      { en: 'Comfort questions miss timing, nature and speed of change.', ar: 'أسئلة راحة تفقد توقيتاً وطبيعة وسرعة تغيير حدث.' },
    ],
  },
  'q-L18-011-12': {
    vignette: { en: 'A nurse chooses close monitoring over immediate escalation tonight.', ar: 'ممرضة تختار مراقبة قريبة بدل تصعيد فوري الليلة.' },
    optionRationales: [
      { en: 'Seniority alone never justifies an undocumented waiting plan.', ar: 'أقدمية وحدها لا تبرر أبداً خطة انتظار غير موثقة.' },
      { en: 'Correct — documented reasoning, recheck time and escalation criteria make waiting a plan.', ar: 'صحيح — تعليل موثق ووقت إعادة ومعايير تصعيد تجعل انتظاراً خطة.' },
      { en: 'Verbal agreement vanishes at handover and proves nothing.', ar: 'اتفاق شفوي يختفي عند تسليم ولا يثبت شيئاً.' },
      { en: 'Planned observation can be defensible with clear safeguards.', ar: 'ملاحظة مخططة قد تكون قابلة للدفاع بضمانات واضحة.' },
    ],
  },
  // quiz-NV-L18-012 — Skills Mastery
  'q-L18-012-01': {
    vignette: { en: 'Two patients with similar surnames occupy neighbouring ward beds tonight.', ar: 'مريضان بلقبين متشابهين يشغلان سريرين متجاورين في جناح الليلة.' },
    optionRationales: [
      { en: 'Bed number and diagnosis change and identify nobody reliably.', ar: 'رقم سرير وتشخيص يتغيران ولا يعرفان أحداً بموثوقية.' },
      { en: 'Appearance is subjective and dangerously similar between patients.', ar: 'مظهر ذاتي ومتشابه بخطر بين مرضى مختلفين أحياناً.' },
      { en: 'Room numbers move; surname alone invites wrong-patient errors.', ar: 'أرقام غرف تتحرك؛ ولقب وحده يدعو أخطاء مريض خاطئ.' },
      { en: 'Correct — two independent identifiers checked against the band confirm identity.', ar: 'صحيح — معرفان مستقلان يُفحصان مقابل سوار يؤكدان هوية.' },
    ],
  },
  'q-L18-012-02': {
    vignette: { en: 'A calculated amount looks far larger than doses given yesterday.', ar: 'كمية محسوبة تبدو أكبر بكثير من جرعات أعطيت أمس.' },
    optionRationales: [
      { en: 'Repeating a wrong method twice still produces wrong answers.', ar: 'تكرار طريقة خاطئة مرتين ينتج إجابات خاطئة أيضاً.' },
      { en: 'Monitoring after a suspected overdose does not prevent harm.', ar: 'مراقبة بعد جرعة زائدة مشتبهة لا تمنع ضرراً.' },
      { en: 'Halving unverified amounts invents a new prescribing decision.', ar: 'تنصيف كميات غير متحقق منها يخترع قرار وصف جديداً.' },
      { en: 'Correct — stop, recheck prescription and concentration, and get a second checker.', ar: 'صحيح — توقف وأعد فحص وصفة وتركيز واحصل مدققاً ثانياً.' },
    ],
  },
  'q-L18-012-03': {
    vignette: { en: 'A handwritten insulin order uses an abbreviation staff read differently.', ar: 'أمر إنسولين مكتوب يستخدم اختصاراً يقرأه طاقم بشكل مختلف.' },
    optionRationales: [
      { en: 'Designated insulin syringes prevent scale confusion and dosing errors.', ar: 'محاقن إنسولين مخصصة تمنع خلط مقياس وأخطاء جرعة.' },
      { en: 'Checking glucose first is a safety step, not error.', ar: 'فحص جلوكوز أولاً خطوة سلامة، لا خطأ.' },
      { en: 'Correct — wrong scales, abbreviations and unmarked syringes cause tenfold errors.', ar: 'صحيح — مقاييس خاطئة واختصارات ومحاقن بلا علامات تسبب أخطاء عشرية.' },
      { en: 'Fridge storage follows product guidance and prevents degradation.', ar: 'تخزين ثلاجة يتبع إرشاد منتج ويمنع تدهور فعالية.' },
    ],
  },
  'q-L18-012-04': {
    vignette: { en: 'A patient grows drowsier after each opioid dose given.', ar: 'مريض يزداد نعاساً بعد كل جرعة أفيونية تعطى.' },
    optionRationales: [
      { en: 'Pupil colour tells nothing about opioid respiratory risk.', ar: 'لون حدقة لا يخبر شيئاً عن خطر تنفس أفيوني.' },
      { en: 'Glucose matters elsewhere, not for opioid sedation monitoring.', ar: 'جلوكوز يهم في سياقات أخرى، لا لمراقبة تخدير أفيوني هنا.' },
      { en: 'Urine concentration does not warn of respiratory depression.', ar: 'تركيز بول لا ينذر اكتئاب تنفس وشيكاً خطيراً.' },
      { en: 'Correct — rising sedation precedes respiratory depression and warns earliest.', ar: 'صحيح — تخدير متزايد يسبق اكتئاب تنفس وينذر أبكر.' },
    ],
  },
  'q-L18-012-05': {
    vignette: { en: 'A rushed nurse considers pushing intravenous potassium quickly by hand.', ar: 'ممرضة مستعجلة تفكر بدفع بوتاسيوم وريدي بسرعة يدوياً.' },
    optionRationales: [
      { en: 'Bruising is trivial beside the cardiac danger involved.', ar: 'كدمة تافهة بجانب خطر قلبي متضمن هنا.' },
      { en: 'Correct — rapid potassium can trigger fatal cardiac arrhythmia and arrest.', ar: 'صحيح — بوتاسيوم سريع قد يحفز اضطراب قلب قاتلاً وتوقفاً.' },
      { en: 'Blood sugar rise is not the bolus danger.', ar: 'ارتفاع سكر دم ليس خطر دفع سريع.' },
      { en: 'Stones do not form immediately from intravenous potassium.', ar: 'حصوات لا تتكون فوراً من بوتاسيوم وريدي معطى.' },
    ],
  },
  'q-L18-012-06': {
    vignette: { en: 'A ward reviews which medicines need independent double checking.', ar: 'جناح يراجع أي أدوية تحتاج تدقيقاً مزدوجاً مستقلاً.' },
    optionRationales: [
      { en: 'Lower-risk medicines rarely justify mandatory independent second checks.', ar: 'أدوية أقل خطراً نادراً تبرر تدقيقات ثانية إلزامية مستقلة.' },
      { en: 'Multivitamins carry far lower serious harm risk generally.', ar: 'فيتامينات متعددة تحمل خطر ضرر خطير أقل بكثير عموماً.' },
      { en: 'Routine fluids differ from high-alert medicine checking rules.', ar: 'سوائل روتينية تختلف عن قواعد تدقيق أدوية عالية تنبيه.' },
      { en: 'Correct — insulin, anticoagulants, opioids and chemotherapy cause serious harm from small errors.', ar: 'صحيح — إنسولين ومضادات تخثر وأفيونات وعلاج كيميائي تسبب ضرراً خطيراً بأخطاء صغيرة.' },
    ],
  },
  'q-L18-012-07': {
    vignette: { en: 'A nurse realises a wrong amount reached the patient minutes ago.', ar: 'ممرضة تدرك كمية خاطئة وصلت مريضاً قبل دقائق.' },
    optionRationales: [
      { en: 'Forms matter after the patient is assessed and treated.', ar: 'نماذج تهم بعد تقييم مريض وعلاجه أولاً.' },
      { en: 'Waiting for harm abandons chances to prevent deterioration.', ar: 'انتظار ضرر يهجر فرص منع تدهور سريري لاحق.' },
      { en: 'Family disclosure follows urgent clinical action and escalation.', ar: 'إفصاح أسرة يتبع إجراء سريرياً عاجلاً وتصعيداً مسؤولاً.' },
      { en: 'Correct — assess, treat, inform the responsible clinician and monitor closely.', ar: 'صحيح — قيّم وعالج وأبلغ سريرياً مسؤولاً وراقب عن قرب.' },
    ],
  },
  'q-L18-012-08': {
    vignette: { en: 'A pharmacist intercepts a prescribing error before dispensing begins.', ar: 'صيدلي يعترض خطأ وصف قبل بدء صرف دواء.' },
    optionRationales: [
      { en: 'Correct — an intercepted error before reaching the patient is a near miss.', ar: 'صحيح — خطأ معترض قبل وصوله مريضاً حادث قريب.' },
      { en: 'Slight harm means the error reached the patient.', ar: 'ضرر بسيط يعني خطأ وصل مريضاً فعلاً.' },
      { en: 'Family complaints are feedback, not intercepted clinical errors.', ar: 'شكاوى أسرة تغذية راجعة، لا أخطاء سريرية معترضة.' },
      { en: 'Documentation delay alone is not this safety concept.', ar: 'تأخر توثيق وحده ليس مفهوم سلامة هذا.' },
    ],
  },
  'q-L18-012-09': {
    vignette: { en: 'Two nearly identical vials sit side by side in storage.', ar: 'قارورتان متطابقتان تقريباً تجلسان جنباً إلى جنب تخزيناً.' },
    optionRationales: [
      { en: 'Correct — reading labels twice and separating similar products interrupts confusion.', ar: 'صحيح — قراءة ملصقات مرتين وفصل منتجات متشابهة يقطع خلطاً.' },
      { en: 'Preparing several patients together multiplies mix-up opportunities greatly.', ar: 'تحضير مرضى عدة معاً يضاعف فرص خلط كثيراً.' },
      { en: 'Vial colour is exactly the unreliable cue causing errors.', ar: 'لون قارورة هو إشارة غير موثوقة تسبب أخطاء.' },
      { en: 'Unlabelled syringes lose identity the moment attention shifts.', ar: 'محاقن بلا ملصق تفقد هوية لحظة تحول انتباه.' },
    ],
  },
  'q-L18-012-10': {
    vignette: { en: 'A competent patient pushes away a prescribed tablet firmly.', ar: 'مريض كفء يدفع قرصاً موصوفاً بعيداً بحزم واضح.' },
    optionRationales: [
      { en: 'Forcing treatment violates autonomy and may constitute assault.', ar: 'فرض علاج ينتهك استقلالية وقد يشكل اعتداء قانونياً.' },
      { en: 'False recording is dishonest and endangers later decisions.', ar: 'تسجيل كاذب غير صادق ويعرض قرارات لاحقة للخطر.' },
      { en: 'Correct — respect refusal, explore reasons, inform prescriber and document.', ar: 'صحيح — احترم رفضاً واستكشف أسباباً وأبلغ واصفاً ووثّق.' },
      { en: 'Another nurse giving it still overrides competent refusal.', ar: 'ممرضة أخرى تعطيه ما زالت تتجاوز رفضاً كفئاً.' },
    ],
  },
  'q-L18-012-11': {
    vignette: { en: 'Phones ring repeatedly while a nurse prepares ward medicines.', ar: 'هواتف ترن مراراً بينما ممرضة تحضر أدوية جناح.' },
    optionRationales: [
      { en: 'Correct — protected preparation for one patient at a time prevents interruption errors.', ar: 'صحيح — تحضير محمي لمريض واحد كل مرة يمنع أخطاء مقاطعة.' },
      { en: 'Phone conversations split attention during critical dose preparation.', ar: 'محادثات هاتف تقسم انتباهاً أثناء تحضير جرعة حاسم.' },
      { en: 'Handover crowds create constant interruptions and distraction risks.', ar: 'ازدحام تسليم يخلق مقاطعات مستمرة ومخاطر تشتيت كبيرة.' },
      { en: 'Watching while chatting adds no real safety barrier.', ar: 'مراقبة أثناء دردشة لا تضيف حاجز سلامة حقيقياً.' },
    ],
  },
  'q-L18-012-12': {
    vignette: { en: 'A wrong tablet was stopped before administration, harming nobody.', ar: 'قرص خاطئ أوقف قبل إعطاء، ولم يضر أحداً.' },
    optionRationales: [
      { en: 'No harm today still reveals a failing process tomorrow.', ar: 'لا ضرر اليوم ما زال يكشف عملية فاشلة غداً.' },
      { en: 'Reporting duties do not depend on who noticed.', ar: 'واجبات إبلاغ لا تعتمد على من لاحظ خطأ.' },
      { en: 'Correct — all errors and near misses show where processes fail.', ar: 'صحيح — كل أخطاء وحوادث قريبة تظهر أين تفشل عمليات.' },
      { en: 'Medicine cost does not determine safety learning value.', ar: 'تكلفة دواء لا تحدد قيمة تعلم سلامة أبداً.' },
    ],
  },
  // quiz-NV-L18-013 — Skills Mastery
  'q-L18-013-01': {
    vignette: { en: 'Weekly wound reviews give conflicting impressions of healing progress.', ar: 'مراجعات جرح أسبوعية تعطي انطباعات متضاربة عن تقدم شفاء.' },
    optionRationales: [
      { en: 'Vague size words cannot show change between assessments.', ar: 'كلمات حجم غامضة لا تظهر تغييراً بين تقييمات.' },
      { en: 'Correct — consistent length, width and depth allow real comparison over time.', ar: 'صحيح — طول وعرض وعمق ثابتة تسمح مقارنة حقيقية عبر وقت.' },
      { en: 'Memory estimates drift and cannot be audited later.', ar: 'تقديرات ذاكرة تنحرف ولا يمكن تدقيقها لاحقاً أبداً.' },
      { en: 'Dressing counts reflect exudate and practice, not healing.', ar: 'عدد ضمادات يعكس إفرازاً وممارسة، لا شفاء فعلياً.' },
    ],
  },
  'q-L18-013-02': {
    vignette: { en: 'Exudate soaks through dressings and macerates surrounding skin daily.', ar: 'إفراز ينقع ضمادات ويعطن جلداً محيطاً يومياً باستمرار.' },
    optionRationales: [
      { en: 'Correct — alginate or hydrofibre absorbs heavy exudate and protects skin.', ar: 'صحيح — ألجينات أو هيدروفايبر يمتص إفرازاً ثقيلاً ويحمي جلداً.' },
      { en: 'Transparent film traps heavy fluid against vulnerable skin.', ar: 'فيلم شفاف يحبس سائلاً ثقيلاً مقابل جلد ضعيف.' },
      { en: 'Dry gauze sticks, damages the bed and leaks.', ar: 'شاش جاف يلتصق ويضر قاع جرح ويسرب.' },
      { en: 'Uncovered wounds dry, contaminate and lose healing moisture.', ar: 'جروح مكشوفة تجف وتتلوث وتفقد رطوبة شفاء.' },
    ],
  },
  'q-L18-013-03': {
    vignette: { en: 'A leg wound smells newly foul and hurts much more.', ar: 'جرح ساق رائحته كريهة جديداً ويؤلم أكثر بكثير.' },
    optionRationales: [
      { en: 'Clean granulation with tidy edges indicates healthy healing.', ar: 'تحبب نظيف وحواف مرتبة يدل شفاء سليماً جيداً.' },
      { en: 'Mild adhesive itching suggests irritation more than infection.', ar: 'حكة لاصق خفيفة توحي تهيجاً أكثر من عدوى.' },
      { en: 'Shrinking size over a week suggests healing progress.', ar: 'حجم منكمش عبر أسبوع يوحي تقدم شفاء حقيقياً.' },
      { en: 'Correct — increasing pain, spreading redness, pus and odour indicate infection.', ar: 'صحيح — ألم متزايد واحمرار منتشر وقيح ورائحة تدل عدوى.' },
    ],
  },
  'q-L18-013-04': {
    vignette: { en: 'A numb diabetic foot shows black tissue at the heel.', ar: 'قدم سكري خدرة تظهر نسيجاً أسود عند كعب.' },
    optionRationales: [
      { en: 'Correct — necrosis with neuropathy risks limb loss and needs urgent specialist assessment.', ar: 'صحيح — نخر مع اعتلال أعصاب يخاطر فقدان طرف ويحتاج تقييم اختصاصي عاجل.' },
      { en: 'A dressing alone cannot assess perfusion or debride necrosis.', ar: 'ضمادة وحدها لا تقيّم تروية أو تنضّر نخراً.' },
      { en: 'Home soaks delay specialist care and macerate tissue.', ar: 'نقع بيتي يؤخر رعاية اختصاصي ويعطن نسيجاً ضعيفاً.' },
      { en: 'Waiting allows infection and tissue loss to advance.', ar: 'انتظار يسمح عدوى وفقدان نسيج بالتقدم خطيراً.' },
    ],
  },
  'q-L18-013-05': {
    vignette: { en: 'Staff plan dressing changes for surgical and device sites.', ar: 'طاقم يخطط تغيير ضمادات لمواقع جراحية وأجهزة غازية.' },
    optionRationales: [
      { en: 'Chronic venous ulcers usually use clean technique instead.', ar: 'قرح وريدية مزمنة تستخدم تقنية نظيفة عادة بدلاً.' },
      { en: 'Correct — acute surgical and invasive device sites require aseptic technique.', ar: 'صحيح — مواقع جراحية حادة وأجهزة غازية تتطلب تقنية معقمة.' },
      { en: 'Superficial grazes rarely need full aseptic precautions taken.', ar: 'خدوش سطحية نادراً تحتاج احتياطات معقمة كاملة متخذة.' },
      { en: 'Healed scars need no wound technique at all.', ar: 'ندوب ملتئمة لا تحتاج تقنية جرح إطلاقاً أبداً.' },
    ],
  },
  'q-L18-013-06': {
    vignette: { en: 'A student wipes from the dirtiest edge toward the centre.', ar: 'طالبة تمسح من أقذر حافة نحو مركز جرح.' },
    optionRationales: [
      { en: 'Dirty-to-clean drags organisms into the wound bed itself.', ar: 'من قذر لنظيف يجر كائنات إلى قاع جرح نفسه.' },
      { en: 'Correct — clean to dirty with fresh swabs prevents transferring organisms inward.', ar: 'صحيح — من نظيف لقذر بمسحات جديدة يمنع نقل كائنات للداخل.' },
      { en: 'Circles regardless of contamination spread organisms unpredictably around.', ar: 'دوائر بغض نظر عن تلوث تنشر كائنات حولاً بلا توقع.' },
      { en: 'Reused swabs carry contamination back across cleaned areas.', ar: 'مسحات معاد استخدامها تحمل تلوثاً عودة عبر مناطق منظفة.' },
    ],
  },
  'q-L18-013-07': {
    vignette: { en: 'An antimicrobial dressing has stayed on for many weeks.', ar: 'ضمادة مضادة ميكروبات بقيت أسابيع كثيرة دون مراجعة.' },
    optionRationales: [
      { en: 'Routine prevention on every wound selects resistance unnecessarily.', ar: 'وقاية روتينية على كل جرح تنتقي مقاومة بلا ضرورة.' },
      { en: 'Correct — time-limited use fits present infection or high risk.', ar: 'صحيح — استخدام محدود وقتاً يناسب عدوى حاضرة أو خطراً عالياً.' },
      { en: 'Indefinite use may impair healing and breed resistance.', ar: 'استخدام غير محدد قد يضعف شفاء ويولد مقاومة.' },
      { en: 'Infected non-surgical wounds may also need antimicrobial dressings.', ar: 'جروح مصابة غير جراحية قد تحتاج أيضاً ضمادات مضادة.' },
    ],
  },
  'q-L18-013-08': {
    vignette: { en: 'A patient cries out whenever adherent dressings are removed.', ar: 'مريض يصرخ كلما أزيلت ضمادات ملتصقة بجرحه المؤلم.' },
    optionRationales: [
      { en: 'Rushing intensifies pain and damages fragile healing tissue.', ar: 'استعجال يكثف ألماً ويضر نسيج شفاء هشاً.' },
      { en: 'Skipping changes leaves exudate and infection unmanaged entirely.', ar: 'تخطي تغييرات يترك إفرازاً وعدوى بلا إدارة تماماً.' },
      { en: 'Dismissing pain destroys trust and future cooperation badly.', ar: 'تجاهل ألم يدمر ثقة وتعاوناً مستقبلياً بشدة كبيرة.' },
      { en: 'Correct — pre-emptive analgesia, gentle technique and stopping protect the patient.', ar: 'صحيح — تسكين استباقي وتقنية لطيفة وتوقف تحمي مريضاً.' },
    ],
  },
  'q-L18-013-09': {
    vignette: { en: 'Dry yellow slough covers most of a wound bed.', ar: 'نسيج أصفر جاف يغطي معظم قاع جرح.' },
    optionRationales: [
      { en: 'Film on dry wounds donates too little moisture.', ar: 'فيلم على جروح جافة يمنح رطوبة قليلة جداً.' },
      { en: 'Dry gauze dries slough further and adheres painfully.', ar: 'شاش جاف يجفف نسيجاً أكثر ويلتصق بألم.' },
      { en: 'Correct — hydrogel donates moisture, softening slough for autolytic debridement.', ar: 'صحيح — هيدروجيل يمنح رطوبة، يلين نسيجاً لتنضير ذاتي.' },
      { en: 'Foam absorbs fluid rather than donating needed moisture.', ar: 'رغوة تمتص سائلاً بدلاً من منح رطوبة لازمة.' },
    ],
  },
  'q-L18-013-10': {
    vignette: { en: 'A pressure wound enlarges despite correctly chosen dressings weekly.', ar: 'جرح ضغط يكبر رغم ضمادات مختارة صحيحاً أسبوعياً.' },
    optionRationales: [
      { en: 'Brand swapping ignores causes driving the deterioration itself.', ar: 'تبديل علامات يتجاهل أسباباً تقود تدهوراً نفسه فعلياً.' },
      { en: 'Stopping changes abandons exudate control and wound assessment.', ar: 'إيقاف تغييرات يهجر تحكم إفراز وتقييم جرح.' },
      { en: 'Extra layers cannot fix pressure, ischaemia or malnutrition.', ar: 'طبقات إضافية لا تصلح ضغطاً أو إقفاراً أو سوء تغذية.' },
      { en: 'Correct — reassess infection, pressure, perfusion and nutrition driving deterioration.', ar: 'صحيح — أعد تقييم عدوى وضغط وتروية وتغذية تقود تدهوراً.' },
    ],
  },
  'q-L18-013-11': {
    vignette: { en: 'Skin around a leaking wound is red, soggy and sore.', ar: 'جلد حول جرح مسرب أحمر ومشبع ومؤلم جداً.' },
    optionRationales: [
      { en: 'Dried exudate irritates skin and traps moisture damage.', ar: 'إفراز جاف يهيج جلداً ويحبس ضرر رطوبة.' },
      { en: 'Alcohol stings, dries and damages peri-wound skin further.', ar: 'كحول يلسع ويجفف ويضر جلد حول جرح أكثر.' },
      { en: 'Tight tape causes adhesive trauma on fragile skin.', ar: 'شريط ضيق يسبب صدمة لاصق على جلد هش.' },
      { en: 'Correct — barrier protection plus absorbent, gently fixed dressing prevents moisture damage.', ar: 'صحيح — حماية حاجز مع ضمادة ماصة مثبتة بلطف تمنع ضرر رطوبة.' },
    ],
  },
  'q-L18-013-12': {
    vignette: { en: 'A nurse raises a phone to photograph a wound.', ar: 'ممرضة ترفع هاتفاً لتصوير جرح مريض ما.' },
    optionRationales: [
      { en: 'Photographing without asking violates consent and privacy rights.', ar: 'تصوير دون سؤال ينتهك موافقة وحقوق خصوصية مريض.' },
      { en: 'Correct — consent, local policy and secure storage govern wound photography.', ar: 'صحيح — موافقة وسياسة محلية وتخزين آمن تحكم تصوير جروح.' },
      { en: 'Messaging groups leak identifiable images beyond clinical control.', ar: 'مجموعات رسائل تسرب صوراً معرفة خارج تحكم سريري.' },
      { en: 'Photographs complement measurement; they never replace recorded dimensions.', ar: 'صور تكمل قياساً؛ ولا تستبدل أبداً أبعاداً مسجلة.' },
    ],
  },
};
