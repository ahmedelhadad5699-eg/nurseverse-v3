/**
 * Phase 106 question depth, batch 106 — quiz-NV-L13-022 (Chronic Disease Prevention in the Community), quiz-NV-L13-023 (Immunisation in the Community: Programmes, Hesitancy and Herd Protection), quiz-NV-L13-024 (Communicable Disease Control: Contact Tracing and Isolation), quiz-NV-L13-025 (Maternal and Child Health in the Community), quiz-NV-L13-026 (Adolescent Health: Risk Behaviours and Protective Factors), quiz-NV-L13-027 (Substance Use in the Community: Harm Reduction Approaches).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH106_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L13-022 — Chronic Disease Prevention in the Community
  'q-L13-022-01': {
    vignette: { en: 'Many moderate-risk people produce more cases than few high-risk.', ar: 'ناس متوسطو خطر كثيرون ينتجون حالات أكثر من قلة عالي خطر.' },
    optionRationales: [
      { en: 'Prevention works; paradox concerns where cases numerically arise.', ar: 'وقاية تعمل ومفارقة تخص أين تنشأ حالات عددياً.' },
      { en: 'Correct — large moderate-risk group generates most total cases.', ar: 'صحيح — مجموعة متوسطة خطر كبيرة تولد معظم حالات كلية.' },
      { en: 'High-risk people benefit greatly from intensive individual support.', ar: 'عاليو خطر يستفيدون كثيراً دعماً فردياً مكثفاً.' },
      { en: 'Population and high-risk strategies work best combined together.', ar: 'استراتيجيات سكان وعالي خطر تعمل أفضل مجتمعة معاً.' },
    ],
  },
  'q-L13-022-02': {
    vignette: { en: 'Bread manufacturers quietly reduce salt across every loaf sold.', ar: 'مصنعو خبز يقللون ملحاً بهدوء عبر كل رغيف مباع.' },
    optionRationales: [
      { en: 'Treating patients individually is high-risk clinical approach instead.', ar: 'علاج مرضى فردياً مقاربة سريرية عالية خطر بدلاً.' },
      { en: 'Correct — reformulating staple shifts whole population salt intake.', ar: 'صحيح — إعادة صياغة أساسي تزحزح تناول ملح سكان كله.' },
      { en: 'Clinic referral targets selected high-risk individuals only.', ar: 'إحالة عيادة تستهدف أفراداً عاليي خطر مختارين فقط.' },
      { en: 'Age screening detects risk, not population exposure reduction.', ar: 'فحص عمر يكشف خطراً لا تقليل تعرض سكان.' },
    ],
  },
  'q-L13-022-03': {
    vignette: { en: 'Smoking, poor diet, inactivity and alcohol cluster one district.', ar: 'تدخين وغذاء سيئ وخمول وكحول تتجمع منطقة واحدة.' },
    optionRationales: [
      { en: 'Correct — tobacco, diet, inactivity and alcohol drive most burden.', ar: 'صحيح — تبغ وغذاء وخمول وكحول تقود معظم عبء.' },
      { en: 'Genetics modifies risk but cannot explain population patterns alone.', ar: 'وراثة تعدل خطراً لكنها لا تفسر أنماط سكان وحدها.' },
      { en: 'Infections matter, yet chronic burden is behaviourally driven mainly.', ar: 'عدوى تهم لكن عبء مزمن يقوده سلوك أساساً.' },
      { en: 'Stress contributes, but four factors dominate preventable burden.', ar: 'ضغط يساهم لكن عوامل أربعة تهيمن عبء وقائي.' },
    ],
  },
  'q-L13-022-04': {
    vignette: { en: 'Screening finds raised readings with no appointments booked yet.', ar: 'فحص يجد قراءات مرتفعة دون مواعيد محجوزة بعد.' },
    optionRationales: [
      { en: 'Certificates celebrate attendance while raised pressure remains untreated.', ar: 'شهادات تحتفل حضوراً بينما ضغط مرتفع يبقى دون علاج.' },
      { en: 'Correct — confirm measurement and provide treatment pathway appointments.', ar: 'صحيح — أكد قياساً ووفر مواعيد مسار علاج.' },
      { en: 'Repeating screening next year abandons people found today.', ar: 'تكرار فحص عام تالٍ يتخلى عن ناس وُجدوا اليوم.' },
      { en: 'Salt leaflet cannot replace confirmation, assessment and treatment.', ar: 'نشرة ملح لا تستبدل تأكيداً وتقييماً وعلاجاً.' },
    ],
  },
  'q-L13-022-05': {
    vignette: { en: 'A rushed standing reading looks alarmingly high at arrival.', ar: 'قراءة واقفة متعجلة تبدو مرتفعة مقلقاً عند وصول.' },
    optionRationales: [
      { en: 'Arrival exertion and standing falsely raise readings often.', ar: 'جهد وصول ووقوف يرفعان قراءات زيفاً غالباً.' },
      { en: 'Correct — rest, correct cuff and repeat raised readings.', ar: 'صحيح — راحة وكفة صحيحة وكرر قراءات مرتفعة.' },
      { en: 'Undersized cuffs overestimate pressure in larger arms systematically.', ar: 'كفات صغيرة تبالغ ضغطاً بأذرع أكبر منهجياً.' },
      { en: 'Single readings never suffice diagnosing hypertension reliably alone.', ar: 'قراءات مفردة لا تكفي تشخيص ارتفاع ضغط بموثوقية وحدها.' },
    ],
  },
  'q-L13-022-06': {
    vignette: { en: 'A two-minute smoking conversation happens during routine visit.', ar: 'محادثة تدخين دقيقتين تحدث أثناء زيارة روتينية.' },
    optionRationales: [
      { en: 'Hour lectures are neither brief nor feasible routinely.', ar: 'محاضرات ساعة ليست موجزة ولا ممكنة روتينياً.' },
      { en: 'Correct — ask, advise, agree, assist and arrange follow-up.', ar: 'صحيح — اسأل وانصح واتفق وساعد ورتب متابعة.' },
      { en: 'Cancer warning alone omits agreement, assistance and follow-up.', ar: 'تحذير سرطان وحده يحذف اتفاقاً ومساعدة ومتابعة.' },
      { en: 'Psychiatry referral is unnecessary for routine brief advice.', ar: 'إحالة طب نفسي غير لازمة لنصيحة موجزة روتينية.' },
    ],
  },
  'q-L13-022-07': {
    vignette: { en: 'Walking buddies meet each morning at park gate.', ar: 'رفقاء مشي يلتقون كل صباح بوابة حديقة.' },
    optionRationales: [
      { en: 'Single recommendations fade without plan, support or review.', ar: 'توصيات مفردة تتلاشى دون خطة أو دعم أو مراجعة.' },
      { en: 'Correct — goals, specific plan, peers and review sustain habits.', ar: 'صحيح — أهداف وخطة محددة وأقران ومراجعة تحافظ عادات.' },
      { en: 'Gym prescription alone ignores cost, transport and companionship.', ar: 'وصفة نادٍ وحدها تتجاهل تكلفة ونقلاً ورفقة.' },
      { en: 'Warnings motivate briefly; support maintains behaviour over time.', ar: 'تحذيرات تحفز موجزاً ودعم يحافظ سلوكاً عبر زمن.' },
    ],
  },
  'q-L13-022-08': {
    vignette: { en: 'Cheap processed food surrounds unsafe unlit streets locally.', ar: 'طعام معالج رخيص يحيط شوارع غير آمنة مظلمة محلياً.' },
    optionRationales: [
      { en: 'Motivation blame ignores environments constraining every daily choice.', ar: 'لوم دافعية يتجاهل بيئات تقيد كل اختيار يومي.' },
      { en: 'Correct — shared food, street, stress and time conditions cluster behaviours.', ar: 'صحيح — ظروف غذاء وشارع وضغط ووقت مشتركة تجمع سلوكيات.' },
      { en: 'Genetics cannot explain neighbourhood-level clustering patterns observed.', ar: 'وراثة لا تفسر أنماط تجمع مستوى حي ملحوظة.' },
      { en: 'Clustering is systematic, produced by shared living conditions.', ar: 'تجمع منهجي تنتجه ظروف معيشة مشتركة.' },
    ],
  },
  'q-L13-022-09': {
    vignette: { en: 'At-risk neighbours join walking and cooking programme together.', ar: 'جيران معرضون ينضمون برنامج مشي وطبخ معاً.' },
    optionRationales: [
      { en: 'Eye screening detects complications after diabetes already present.', ar: 'فحص عين يكشف مضاعفات بعد حضور سكري أصلاً.' },
      { en: 'Correct — preventing onset in at-risk people is primary prevention.', ar: 'صحيح — منع بدء لدى معرضين وقاية أولية.' },
      { en: 'Insulin treats established diabetes, not prevents its onset.', ar: 'إنسولين يعالج سكرياً قائماً لا يمنع بدأه.' },
      { en: 'Foot education manages neuropathy complications, tertiary prevention level.', ar: 'تعليم قدم يدير مضاعفات اعتلال أعصاب مستوى وقاية ثالثية.' },
    ],
  },
  'q-L13-022-10': {
    vignette: { en: 'One agreed change gets a check date attached.', ar: 'تغير متفق واحد يحصل تاريخ فحص مرفقاً.' },
    optionRationales: [
      { en: 'Adding changes dilutes focus and invites complete abandonment.', ar: 'إضافة تغيرات تخفف تركيزاً وتدعو هجراً كاملاً.' },
      { en: 'Correct — specific plan, checking method and next contact convert intention.', ar: 'صحيح — خطة محددة وطريقة فحص وتواصل تالٍ تحول نية.' },
      { en: 'Leaving entirely alone removes support accountability provides helpfully.', ar: 'ترك وحيداً تماماً يزيل دعماً توفره مساءلة مفيداً.' },
      { en: 'Long sheets bury agreed action under irrelevant information.', ar: 'أوراق طويلة تدفن فعلاً متفقاً تحت معلومات غير مهمة.' },
    ],
  },
  'q-L13-022-11': {
    vignette: { en: 'New hypertension cases fall across target neighbourhood yearly.', ar: 'حالات ارتفاع ضغط جديدة تنخفض عبر حي مستهدف سنوياً.' },
    optionRationales: [
      { en: 'Leaflets printed measure output, never disease prevented actually.', ar: 'نشرات مطبوعة تقيس مخرجاً لا مرضاً مُنع فعلياً أبداً.' },
      { en: 'Correct — falling incidence shows prevention programme actually working.', ar: 'صحيح — حدوث منخفض يظهر برنامج وقاية يعمل فعلياً.' },
      { en: 'Sessions held count activity regardless health outcome achieved.', ar: 'جلسات منعقدة تعد نشاطاً بغض نظر نتيجة صحية محققة.' },
      { en: 'One event attendance cannot demonstrate population incidence change.', ar: 'حضور حدث واحد لا يبرهن تغير حدوث سكان.' },
    ],
  },
  'q-L13-022-12': {
    vignette: { en: 'Intensive coaching goes to people with multiple risk factors.', ar: 'تدريب مكثف يذهب ناساً بعوامل خطر متعددة.' },
    optionRationales: [
      { en: 'Equal intensity wastes resources where need is greatest.', ar: 'شدة متساوية تهدر موارد حيث حاجة أعظم.' },
      { en: 'Correct — high-risk people receive intensive support alongside population measures.', ar: 'صحيح — عاليو خطر يتلقون دعماً مكثفاً بجانب تدابير سكان.' },
      { en: 'Waiting for requests misses people least likely asking.', ar: 'انتظار طلبات يفوت ناساً أقل احتمال سؤال.' },
      { en: 'Adults with established risk need intensive support too.', ar: 'بالغون بخطر قائم يحتاجون دعماً مكثفاً أيضاً.' },
    ],
  },
  // quiz-NV-L13-023 — Immunisation in the Community: Programmes, Hesitancy and Herd Protection
  'q-L13-023-01': {
    vignette: { en: 'Boosters are missed while infant doses look complete.', ar: 'جرعات معززة تفوت بينما جرعات رضيع تبدو كاملة.' },
    optionRationales: [
      { en: 'One national number hides antigen and age gaps.', ar: 'رقم وطني واحد يخفي فجوات مستضد وعمر.' },
      { en: 'Correct — per-antigen age-group coverage reveals missed boosters precisely.', ar: 'صحيح — تغطية مستضد وفئة عمر تكشف معززات فائتة بدقة.' },
      { en: 'Birth-only measurement ignores every later scheduled dose.', ar: 'قياس ولادة فقط يتجاهل كل جرعة مجدولة لاحقة.' },
      { en: 'Vials used count supply, not children actually covered.', ar: 'قوارير مستخدمة تعد إمداداً لا أطفالاً مغطين فعلياً.' },
    ],
  },
  'q-L13-023-02': {
    vignette: { en: 'An unvaccinated baby stays healthy amid immune community.', ar: 'رضيع غير ملقح يبقى صحيحاً وسط مجتمع منيع.' },
    optionRationales: [
      { en: 'No vaccine protects absolutely every recipient every time.', ar: 'لا لقاح يحمي كل متلقٍ مطلقاً كل مرة.' },
      { en: 'Correct — immune people interrupt chains, indirectly shielding unvaccinated.', ar: 'صحيح — منيعون يقطعون سلاسل حامين غير ملقحين غير مباشر.' },
      { en: 'Vaccines prevent infection; they do not cure carriers.', ar: 'لقاحات تمنع عدوى ولا تشفي حاملين.' },
      { en: 'Pathogens persist globally despite strong local herd protection.', ar: 'مسببات تبقى عالمياً رغم حماية قطيع محلية قوية.' },
    ],
  },
  'q-L13-023-03': {
    vignette: { en: 'Measles races through a school with patchy coverage.', ar: 'حصبة تتسابق عبر مدرسة بتغطية متقطعة.' },
    optionRationales: [
      { en: 'Half coverage leaves huge susceptible pools for measles.', ar: 'نصف تغطية يترك تجمعات قابلة إصابة ضخمة لحصبة.' },
      { en: 'That level still permits sustained measles transmission chains.', ar: 'ذلك مستوى يسمح سلاسل انتقال حصبة مستدامة ما زال.' },
      { en: 'Correct — measles contagiousness demands coverage around ninety-five per hundred.', ar: 'صحيح — عدوى حصبة تطالب تغطية حول خمسة وتسعين بالمئة.' },
      { en: 'Near-total coverage exceeds recognised threshold needed preventing outbreaks.', ar: 'تغطية شبه كلية تتجاوز عتبة معروفة لازمة منع تفشيات.' },
    ],
  },
  'q-L13-023-04': {
    vignette: { en: 'A mother repeats a frightening infertility rumour hesitantly.', ar: 'أم تكرر شائعة عقم مخيفة بتردد.' },
    optionRationales: [
      { en: 'Insulting concern hardens refusal and destroys clinic trust.', ar: 'إهانة قلق تصلب رفضاً وتدمر ثقة عيادة.' },
      { en: 'Correct — acknowledge, explore source, give one clear factual answer.', ar: 'صحيح — اعترف واستكشف مصدراً واعطِ إجابة واقعية واضحة واحدة.' },
      { en: 'Volume never answers specific fear parent actually holds.', ar: 'صوت لا يجيب خوفاً محدداً تحمله أم فعلياً أبداً.' },
      { en: 'Refusing future care punishes hesitancy, abandoning child protection.', ar: 'رفض رعاية مستقبلية يعاقب تردداً هاجراً حماية طفل.' },
    ],
  },
  'q-L13-023-05': {
    vignette: { en: 'Fridge temperature alarm sounds during a power cut.', ar: 'إنذار حرارة ثلاجة يرن أثناء انقطاع كهرباء.' },
    optionRationales: [
      { en: 'Door storage suffers temperature swings every opening repeatedly.', ar: 'تخزين باب يعاني تقلبات حرارة كل فتح مراراً.' },
      { en: 'Correct — monitoring and discarding exposed vials protects potency.', ar: 'صحيح — مراقبة ورمي قوارير معرضة يحمي فعالية.' },
      { en: 'Freezing destroys some vaccines rather than preserving them.', ar: 'تجميد يدمر لقاحات بعضاً بدل حفظها.' },
      { en: 'Direct ice can freeze vials and damage vaccine.', ar: 'ثلج مباشر قد يجمد قوارير ويؤذي لقاحاً.' },
    ],
  },
  'q-L13-023-06': {
    vignette: { en: 'A client waits briefly after vaccination before leaving.', ar: 'عميل ينتظر موجزاً بعد تحصين قبل مغادرة.' },
    optionRationales: [
      { en: 'Observation is safety practice, not empty formality performed.', ar: 'مراقبة ممارسة سلامة لا شكلية فارغة تؤدى.' },
      { en: 'Correct — rare anaphylaxis needs immediate recognition and treatment.', ar: 'صحيح — تأق نادر يحتاج تعرفاً وعلاجاً فوريين.' },
      { en: 'Later fever cannot be observed during brief wait.', ar: 'حمى لاحقة لا تراقب أثناء انتظار موجز.' },
      { en: 'Signatures are administration, not reason observing client clinically.', ar: 'توقيعات إدارة لا سبب مراقبة عميل سريرياً.' },
    ],
  },
  'q-L13-023-07': {
    vignette: { en: 'A toddler missed scheduled dose window last month.', ar: 'طفل صغير فوت نافذة جرعة مجدولة شهراً ماضياً.' },
    optionRationales: [
      { en: 'Fully vaccinated children need no defaulter tracing action.', ar: 'أطفال ملقحون كلياً لا يحتاجون تتبع متخلف.' },
      { en: 'Correct — due dose unattended within window defines defaulter.', ar: 'صحيح — جرعة مستحقة غير محضورة بنافذة تعرف متخلفاً.' },
      { en: 'Mild reaction history does not make child defaulter.', ar: 'تاريخ تفاعل خفيف لا يجعل طفلاً متخلفاً.' },
      { en: 'New arrivals need records review, not automatic defaulter label.', ar: 'وافدون جدد يحتاجون مراجعة سجلات لا وسم متخلف تلقائي.' },
    ],
  },
  'q-L13-023-08': {
    vignette: { en: 'Parents warned about sore arm and mild fever beforehand.', ar: 'والدان حُذرا ألم ذراع وحمى خفيفة مسبقاً.' },
    optionRationales: [
      { en: 'Silence lets expected reactions feel like unexpected harm.', ar: 'صمت يجعل تفاعلات متوقعة تبدو أذى غير متوقع.' },
      { en: 'Correct — advance explanation prevents mistaking mild reactions for harm.', ar: 'صحيح — شرح مسبق يمنع خلط تفاعلات خفيفة بأذى.' },
      { en: 'Mild reactions signal immune response, not faulty vaccine.', ar: 'تفاعلات خفيفة تشير استجابة مناعية لا لقاحاً معيباً.' },
      { en: 'Mild reactions settle home without hospital admission usually.', ar: 'تفاعلات خفيفة تهدأ منزلاً دون دخول مستشفى عادة.' },
    ],
  },
  'q-L13-023-09': {
    vignette: { en: 'One unusual event follows vaccination; causality remains unknown.', ar: 'حدث غير معتاد واحد يتبع تحصيناً وسببية تبقى مجهولة.' },
    optionRationales: [
      { en: 'Reporting systems learn signals; they do not punish vaccinators.', ar: 'أنظمة إبلاغ تتعلم إشارات ولا تعاقب ملقحين.' },
      { en: 'Correct — aggregating many reports reveals rare safety signals.', ar: 'صحيح — تجميع بلاغات كثيرة يكشف إشارات سلامة نادرة.' },
      { en: 'Clinic closure is not purpose of adverse reporting.', ar: 'إغلاق عيادة ليس غرض إبلاغ سلبي.' },
      { en: 'Cost reduction never justifies suppressing safety event reports.', ar: 'تقليل تكلفة لا يبرر كتم بلاغات حدث سلامة أبداً.' },
    ],
  },
  'q-L13-023-10': {
    vignette: { en: 'Measles cases appear where coverage lagged below threshold.', ar: 'حالات حصبة تظهر حيث تأخرت تغطية تحت عتبة.' },
    optionRationales: [
      { en: 'Indefinite closure harms education without raising immunity fast.', ar: 'إغلاق غير محدد يؤذي تعليماً دون رفع مناعة سريعاً.' },
      { en: 'Correct — supplementary immunisation plus isolation interrupts outbreak transmission.', ar: 'صحيح — تحصين تكميلي مع عزل يقطع انتقال تفشٍ.' },
      { en: 'Natural immunity costs preventable measles complications and deaths.', ar: 'مناعة طبيعية تكلف مضاعفات حصبة ووفيات وقائية.' },
      { en: 'Staff-only vaccination leaves susceptible community chains continuing.', ar: 'تحصين طاقم فقط يترك سلاسل مجتمع قابلة مستمرة.' },
    ],
  },
  'q-L13-023-11': {
    vignette: { en: 'A mobile family moves before invitation letter arrives.', ar: 'أسرة متنقلة تنتقل قبل وصول خطاب دعوة.' },
    optionRationales: [
      { en: 'Regular attenders are already reached by passive systems.', ar: 'حاضرون منتظمون تبلغهم أنظمة سلبية أصلاً.' },
      { en: 'Correct — mobility and registration barriers require active tracing.', ar: 'صحيح — تنقل وحواجز تسجيل يتطلبان تتبعاً نشطاً.' },
      { en: 'Health workers are reachable through occupational health channels.', ar: 'عاملو صحة قابلون بلوغ عبر قنوات صحة مهنية.' },
      { en: 'Nearby families face fewest access barriers to clinic.', ar: 'أسر قريبة تواجه أقل حواجز وصول عيادة.' },
    ],
  },
  'q-L13-023-12': {
    vignette: { en: 'Outreach sessions move to market day near homes.', ar: 'جلسات وصول تنتقل يوم سوق قرب منازل.' },
    optionRationales: [
      { en: 'Posters cannot identify or reach specific missed children.', ar: 'ملصقات لا تحدد أو تبلغ أطفالاً فائتين محددين.' },
      { en: 'Correct — register review plus reachable outreach finds missed children.', ar: 'صحيح — مراجعة سجل مع وصول قابل بلوغ يجد أطفالاً فائتين.' },
      { en: 'Longer queues deter attendance and worsen missed opportunities.', ar: 'طوابير أطول تردع حضوراً وتفاقم فرصاً فائتة.' },
      { en: 'Fees exclude poorest families whose children missed most.', ar: 'رسوم تستبعد أفقر أسر أطفالها فاتوا أكثر.' },
    ],
  },
  // quiz-NV-L13-024 — Communicable Disease Control: Contact Tracing and Isolation
  'q-L13-024-01': {
    vignette: { en: 'Contacts are found before symptoms could spread infection onward.', ar: 'مخالطون يوجدون قبل أعراض تنشر عدوى تالياً.' },
    optionRationales: [
      { en: 'Punishment deters disclosure and breaks tracing trust completely.', ar: 'عقاب يردع إفصاحاً ويكسر ثقة تتبع تماماً.' },
      { en: 'Correct — finding exposed people for testing, treatment, quarantine breaks transmission.', ar: 'صحيح — إيجاد معرضين لفحص وعلاج وحجر يكسر انتقالاً.' },
      { en: 'Counting cases records burden without interrupting spread itself.', ar: 'عد حالات يسجل عبئاً دون قطع انتشار نفسه.' },
      { en: 'School closure is blunt measure, not tracing purpose.', ar: 'إغلاق مدرسة تدبير فظ لا غرض تتبع.' },
    ],
  },
  'q-L13-024-02': {
    vignette: { en: 'A confirmed case stays home away from household contacts.', ar: 'حالة مؤكدة تبقى منزلاً بعيداً عن مخالطي منزل.' },
    optionRationales: [
      { en: 'Possibly exposed people quarantine during incubation period instead.', ar: 'معرضون محتملون يحجرون أثناء فترة حضانة بدلاً.' },
      { en: 'Correct — isolation separates people known to be infected.', ar: 'صحيح — عزل يفصل ناساً معروف إصابتهم.' },
      { en: 'Health workers isolate or quarantine by exposure status.', ar: 'عاملو صحة يعزلون أو يحجرون بحالة تعرض.' },
      { en: 'Whole neighbourhoods are restricted only under broader measures.', ar: 'أحياء كاملة تقيد فقط بتدابير أوسع.' },
    ],
  },
  'q-L13-024-03': {
    vignette: { en: 'A contact asks who exposed her at work.', ar: 'مخالطة تسأل من عرضها بالعمل.' },
    optionRationales: [
      { en: 'Naming index case breaches confidentiality and future cooperation.', ar: 'تسمية حالة مؤشر تنتهك سرية وتعاوناً مستقبلياً.' },
      { en: 'Correct — never name index case or discuss publicly.', ar: 'صحيح — لا تسمِ حالة مؤشر أو تناقش علناً أبداً.' },
      { en: 'Employers receive only necessary workplace risk information, not lists.', ar: 'أرباب عمل يتلقون معلومات خطر عمل لازمة فقط لا قوائم.' },
      { en: 'Clinic notices identifying cases destroy tracing trust rapidly.', ar: 'إشعارات عيادة تحدد حالات تدمر ثقة تتبع سريعاً.' },
    ],
  },
  'q-L13-024-04': {
    vignette: { en: 'A daily-wage worker leaves quarantine to buy food.', ar: 'عامل أجر يومي يغادر حجراً لشراء طعام.' },
    optionRationales: [
      { en: 'Understanding helps, but hunger and wages override instructions.', ar: 'فهم يساعد لكن جوعاً وأجوراً تتجاوز تعليمات.' },
      { en: 'Correct — unsupported people must work and feed families.', ar: 'صحيح — ناس دون دعم يجب يعملوا ويطعموا أسراً.' },
      { en: 'Quarantine has legal bases in many jurisdictions worldwide.', ar: 'حجر له أسس قانونية بولايات قضائية كثيرة عالمياً.' },
      { en: 'Duration matters less than missing food, income support.', ar: 'مدة تهم أقل من غياب طعام ودعم دخل.' },
    ],
  },
  'q-L13-024-05': {
    vignette: { en: 'An interview begins explaining purpose and confidentiality clearly.', ar: 'مقابلة تبدأ شرح غرض وسرية بوضوح.' },
    optionRationales: [
      { en: 'Blaming opening makes recall defensive and incomplete quickly.', ar: 'افتتاح لوم يجعل تذكراً دفاعياً وغير كامل سريعاً.' },
      { en: 'Correct — purpose and confidentiality first improves accurate disclosure.', ar: 'صحيح — غرض وسرية أولاً يحسنان إفصاحاً دقيقاً.' },
      { en: 'Abrupt list demand lacks context, trust and reassurance.', ar: 'مطالبة قائمة فجائية تفتقد سياقاً وثقة وطمأنة.' },
      { en: 'Threats coerce silence rather than honest contact recall.', ar: 'تهديدات تقسر صمتاً بدل تذكر مخالطين صادق.' },
    ],
  },
  'q-L13-024-06': {
    vignette: { en: 'Fear of neighbours keeps coughing man from testing.', ar: 'خوف جيران يمنع رجلاً سعالاً من فحص.' },
    optionRationales: [
      { en: 'Carelessness is not main mechanism stigma drives transmission.', ar: 'لامبالاة ليست آلية رئيسية يقود وصم انتقالاً بها.' },
      { en: 'Correct — stigma hides symptoms, delaying testing and treatment.', ar: 'صحيح — وصم يخفي أعراضاً مؤخراً فحصاً وعلاجاً.' },
      { en: 'Virulence is pathogen property, unchanged by social stigma.', ar: 'ضراوة خاصية مسبب لا يغيرها وصم اجتماعي.' },
      { en: 'Immunity is not primary pathway stigma extends chains.', ar: 'مناعة ليست مساراً أولياً يمد وصم سلاسل به.' },
    ],
  },
  'q-L13-024-07': {
    vignette: { en: 'A time-limited quarantine arrives with food and income support.', ar: 'حجر محدود زمن يصل مع طعام ودعم دخل.' },
    optionRationales: [
      { en: 'Indefinite restriction is disproportionate and legally indefensible generally.', ar: 'تقييد غير محدد غير متناسب وغير قابل دفاع قانونياً عموماً.' },
      { en: 'Correct — necessary, proportionate, time-limited and supported quarantine is legitimate.', ar: 'صحيح — حجر لازم متناسب محدود زمن مدعوم مشروع.' },
      { en: 'Ethnic targeting is discriminatory and epidemiologically unjustified always.', ar: 'استهداف عرقي تمييزي وغير مبرر وبائياً دائماً.' },
      { en: 'Unexplained orders undermine legitimacy, trust and adherence badly.', ar: 'أوامر غير مشروحة تقوض مشروعية وثقة والتزاماً بشدة.' },
    ],
  },
  'q-L13-024-08': {
    vignette: { en: 'Observed tuberculosis doses continue until treatment course completes.', ar: 'جرعات سل مراقبة تستمر حتى اكتمال مسار علاج.' },
    optionRationales: [
      { en: 'Observation supports completion; distrust framing stigmatises patients unfairly.', ar: 'مراقبة تدعم إكمالاً وتأطير ريبة يوصم مرضى بغير عدالة.' },
      { en: 'Correct — adherence prevents relapse and drug resistance emerging.', ar: 'صحيح — التزام يمنع انتكاساً ومقاومة دواء ناشئة.' },
      { en: 'Cost saving is not rationale for observed therapy.', ar: 'توفير تكلفة ليس مبرر علاج مراقب.' },
      { en: 'Laboratory monitoring remains necessary alongside observed doses.', ar: 'مراقبة مخبرية تبقى لازمة بجانب جرعات مراقبة.' },
    ],
  },
  'q-L13-024-09': {
    vignette: { en: 'A carer cannot leave mother alone during quarantine.', ar: 'مقدمة رعاية لا تستطيع ترك أم وحيدة أثناء حجر.' },
    optionRationales: [
      { en: 'Rigid rule repetition solves no practical caring obstacle.', ar: 'تكرار قاعدة صلبة لا يحل عائق رعاية عملياً.' },
      { en: 'Correct — alternative carer, deliveries and home support enable quarantine.', ar: 'صحيح — مقدم بديل وتوصيلات ودعم منزل يمكن حجراً.' },
      { en: 'Hospital transfer exposes mother and wastes scarce beds.', ar: 'نقل مستشفى يعرض أماً ويهدر أسرة شحيحة.' },
      { en: 'Ignoring obstacle guarantees quarantine failure and household risk.', ar: 'تجاهل عائق يضمن فشل حجر وخطر منزل.' },
    ],
  },
  'q-L13-024-10': {
    vignette: { en: 'Case sleeps separately with windows open for ventilation.', ar: 'حالة تنام منفصلة نوافذ مفتوحة تهوية.' },
    optionRationales: [
      { en: 'Closed windows concentrate infectious air around household contacts.', ar: 'نوافذ مغلقة تركز هواء معدياً حول مخالطي منزل.' },
      { en: 'Correct — separation, ventilation, hygiene and indicated masks reduce transmission.', ar: 'صحيح — فصل وتهوية ونظافة وأقنعة مشار إليها تقلل انتقالاً.' },
      { en: 'Shared towels transfer secretions between household members readily.', ar: 'مناشف مشتركة تنقل إفرازات بين أعضاء منزل بسهولة.' },
      { en: 'Stopping medicines harms case without reducing infectiousness reliably.', ar: 'إيقاف أدوية يؤذي حالة دون تقليل عدوى بموثوقية.' },
    ],
  },
  'q-L13-024-11': {
    vignette: { en: 'Secondary case isolated before infecting anyone else afterwards.', ar: 'حالة ثانوية عزلت قبل إصابة أي أحد بعدها.' },
    optionRationales: [
      { en: 'Telephone calls are process, not transmission interrupted outcome.', ar: 'مكالمات هاتف عملية لا نتيجة انتقال مقطوع.' },
      { en: 'Correct — early secondary detection and isolation proves tracing worked.', ar: 'صحيح — كشف ثانوي مبكر وعزل يبرهن تتبعاً عمل.' },
      { en: 'Public naming breaches confidentiality and deters future disclosure.', ar: 'تسمية علنية تنتهك سرية وتردع إفصاحاً مستقبلياً.' },
      { en: 'More tests alone may miss timing preventing spread.', ar: 'فحوص أكثر وحدها قد تفوت توقيت منع انتشار.' },
    ],
  },
  'q-L13-024-12': {
    vignette: { en: 'Limited tracers start with household and healthcare contacts.', ar: 'متتبعون محدودون يبدؤون مخالطي منزل ورعاية صحية.' },
    optionRationales: [
      { en: 'Easiest-first wastes capacity on lowest transmission risk contacts.', ar: 'أسهل أولاً يهدر سعة مخالطي خطر انتقال أدنى.' },
      { en: 'Correct — severe disease and onward spread risk prioritise tracing.', ar: 'صحيح — خطر مرض شديد وانتشار تالٍ يرتب تتبعاً أولوية.' },
      { en: 'Requesters may be low risk while silent contacts spread.', ar: 'طالبون قد يكونون خطراً منخفضاً بينما صامتون ينشرون.' },
      { en: 'Insurance status is irrelevant, inequitable tracing criterion entirely.', ar: 'حالة تأمين غير مهمة معيار تتبع غير عادل تماماً.' },
    ],
  },
  // quiz-NV-L13-025 — Maternal and Child Health in the Community
  'q-L13-025-01': {
    vignette: { en: 'Bleeding risk peaks around birth and following days.', ar: 'خطر نزيف يبلغ ذروة حول ولادة وأيام تالية.' },
    optionRationales: [
      { en: 'Early pregnancy risks differ and are generally lower.', ar: 'مخاطر حمل مبكر تختلف وأقل عموماً.' },
      { en: 'Correct — birth and immediate postnatal days carry highest risk.', ar: 'صحيح — ولادة وأيام ما بعد ولادة فورية تحمل خطراً أعلى.' },
      { en: 'Risk falls substantially months after uncomplicated birth.', ar: 'خطر ينخفض كثيراً شهوراً بعد ولادة غير معقدة.' },
      { en: 'Pre-pregnancy period lacks obstetric emergency risks entirely.', ar: 'فترة قبل حمل تفتقد مخاطر طوارئ توليد تماماً.' },
    ],
  },
  'q-L13-025-02': {
    vignette: { en: 'Visits check pressure, anaemia, growth and birth plan.', ar: 'زيارات تفحص ضغطاً وفقر دم ونمواً وخطة ولادة.' },
    optionRationales: [
      { en: 'Visit counts without content change no outcomes meaningfully.', ar: 'عد زيارات دون محتوى لا يغير نتائج بمعنى.' },
      { en: 'Correct — assessment and planning content determines antenatal value.', ar: 'صحيح — محتوى تقييم وتخطيط يحدد قيمة رعاية حمل.' },
      { en: 'Clinic size does not guarantee quality assessment inside.', ar: 'حجم عيادة لا يضمن تقييم جودة داخلها.' },
      { en: 'Expensive care can still omit essential screening checks.', ar: 'رعاية مكلفة قد تحذف فحوص فحص أساسية ما زالت.' },
    ],
  },
  'q-L13-025-03': {
    vignette: { en: 'Heavy bleeding and racing pulse follow home birth.', ar: 'نزيف غزير ونبض متسارع يتبعان ولادة منزل.' },
    optionRationales: [
      { en: 'Mild tiredness is expected after birth and newborn care.', ar: 'تعب خفيف متوقع بعد ولادة ورعاية مولود.' },
      { en: 'Correct — heavy bleeding with tachycardia signals postpartum haemorrhage emergency.', ar: 'صحيح — نزيف غزير بتسارع قلب يشير طارئ نزيف بعد ولادة.' },
      { en: 'Breast fullness as milk comes is physiological usually.', ar: 'امتلاء ثدي عند قدوم حليب فيزيولوجي عادة.' },
      { en: 'Lochia continuing a fortnight can be normal recovery.', ar: 'نفاس مستمر أسبوعين قد يكون تعافياً طبيعياً.' },
    ],
  },
  'q-L13-025-04': {
    vignette: { en: 'Decision, journey and facility readiness each delay care.', ar: 'قرار ورحلة وجاهزية منشأة كل يؤخر رعاية.' },
    optionRationales: [
      { en: 'Payment and return are not model three delays.', ar: 'دفع وعودة ليسا تأخيرات نموذج ثلاثة.' },
      { en: 'Correct — deciding, reaching and receiving care are three delays.', ar: 'صحيح — قرار وبلوغ وتلقي رعاية تأخيرات ثلاثة.' },
      { en: 'Clinical steps occur after receiving-care delay already passed.', ar: 'خطوات سريرية تحدث بعد مرور تأخير تلقي رعاية أصلاً.' },
      { en: 'Booking and scanning are antenatal processes, not delays model.', ar: 'حجز وتصوير عمليتا حمل لا نموذج تأخيرات.' },
    ],
  },
  'q-L13-025-05': {
    vignette: { en: 'Transport money and childcare plan sit ready beforehand.', ar: 'مال نقل وخطة رعاية طفل جاهزان مسبقاً.' },
    optionRationales: [
      { en: 'Baby clothes alone solve no transport or decision delay.', ar: 'ملابس رضيع وحدها لا تحل تأخير نقل أو قرار.' },
      { en: 'Correct — money, transport, companion and childcare prepare birth practically.', ar: 'صحيح — مال ونقل ورفيقة ورعاية طفل تجهز ولادة عملياً.' },
      { en: 'Private room booking is comfort, not emergency readiness.', ar: 'حجز غرفة خاصة راحة لا جاهزية طوارئ.' },
      { en: 'Stopping work timing is individual, not preparedness core.', ar: 'توقيت إيقاف عمل فردي لا جوهر استعداد.' },
    ],
  },
  'q-L13-025-06': {
    vignette: { en: 'Newborn chest pulls in with every fast breath.', ar: 'صدر مولود ينسحب داخلاً كل نفس سريع.' },
    optionRationales: [
      { en: 'Newborns sleep much; rousable feeding sleep is normal.', ar: 'مواليد ينامون كثيراً ونوم إطعام قابل إيقاظ طبيعي.' },
      { en: 'Correct — fast breathing with indrawing is newborn danger sign.', ar: 'صحيح — تنفس سريع بانسحاب علامة خطر مولود.' },
      { en: 'Frequent urine shows hydration and kidney function working.', ar: 'بول متكرر يظهر ترطيباً ووظيفة كلى تعمل.' },
      { en: 'Crying at nappy change is normal newborn response.', ar: 'بكاء تغيير حفاض استجابة مولود طبيعية.' },
    ],
  },
  'q-L13-025-07': {
    vignette: { en: 'Tearfulness gets dismissed as ordinary new-mother tiredness.', ar: 'دموع ترفض كتعب أم جديدة عادي.' },
    optionRationales: [
      { en: 'Postpartum depression is real, common and treatable condition.', ar: 'اكتئاب بعد ولادة حقيقي شائع وقابل علاج.' },
      { en: 'Correct — normalising symptoms and never asking misses depression.', ar: 'صحيح — تطبيع أعراض وعدم سؤال أبداً يفوت اكتئاباً.' },
      { en: 'Onset commonly occurs weeks after birth, not year later only.', ar: 'بدء يحدث أسابيع بعد ولادة عادة لا سنة لاحقة فقط.' },
      { en: 'Untreated depression affects bonding, feeding and infant development.', ar: 'اكتئاب غير معالج يؤثر ارتباطاً وإطعاماً ونمو رضيع.' },
    ],
  },
  'q-L13-025-08': {
    vignette: { en: 'Skin-to-skin and positioning help start within first hour.', ar: 'تلامس جلد ومساعدة وضع يبدآن ساعة أولى.' },
    optionRationales: [
      { en: 'Single leaflet cannot correct latch or positioning problems.', ar: 'نشرة مفردة لا تصحح مشكلات التقام أو وضع.' },
      { en: 'Correct — early contact, practical help and follow-up sustain breastfeeding.', ar: 'صحيح — تواصل مبكر ومساعدة عملية ومتابعة تحافظ إرضاعاً.' },
      { en: 'Routine night formula undermines milk production and confidence.', ar: 'حليب صناعي ليلي روتيني يقوض إنتاج حليب وثقة.' },
      { en: 'Expecting pain discourages mothers instead of solving causes.', ar: 'توقع ألم يثبط أمهات بدل حل أسباب.' },
    ],
  },
  'q-L13-025-09': {
    vignette: { en: 'Fast previous labour plus no transport worries family.', ar: 'مخاض سابق سريع مع لا نقل يقلق أسرة.' },
    optionRationales: [
      { en: 'Ambulance may arrive after rapid birth already happens.', ar: 'إسعاف قد يصل بعد حدوث ولادة سريعة أصلاً.' },
      { en: 'Correct — maternity waiting accommodation removes transport delay before term.', ar: 'صحيح — سكن انتظار أمومة يزيل تأخير نقل قبل أوان.' },
      { en: 'Unattended home birth risks haemorrhage without skilled help.', ar: 'ولادة منزل دون حضور تخاطر نزيفاً دون مساعدة ماهرة.' },
      { en: 'Waiting contractions close together leaves no journey time.', ar: 'انتظار انقباضات متقاربة لا يترك وقت رحلة.' },
    ],
  },
  'q-L13-025-10': {
    vignette: { en: 'Tiny premature baby struggles keeping warm and feeding.', ar: 'رضيع خديج صغير يكافح حفاظ دفء وإطعاماً.' },
    optionRationales: [
      { en: 'Piped water protects health rather than raising mortality.', ar: 'ماء أنابيب يحمي صحة بدل رفع وفيات.' },
      { en: 'Correct — low birth weight and prematurity strongest neonatal risks.', ar: 'صحيح — وزن ولادة منخفض وخداج أقوى مخاطر حديثي ولادة.' },
      { en: 'Extended family usually adds care and support resources.', ar: 'أسرة ممتدة تضيف موارد رعاية ودعم عادة.' },
      { en: 'Delayed cord clamping benefits iron stores, not mortality risk.', ar: 'تأخير ربط حبل يفيد مخازن حديد لا خطر وفيات.' },
    ],
  },
  'q-L13-025-11': {
    vignette: { en: 'Specific danger symptoms are named one by one.', ar: 'أعراض خطر محددة تسمى واحداً واحداً.' },
    optionRationales: [
      { en: 'Happiness question screens mood, not obstetric danger signs.', ar: 'سؤال سعادة يفحص مزاجاً لا علامات خطر توليد.' },
      { en: 'Correct — naming bleeding, headache, vision, reduced movement prompts recall.', ar: 'صحيح — تسمية نزيف وصداع وبصر وحركة منخفضة تحفز تذكراً.' },
      { en: 'Car ownership informs transport plan, not symptom detection.', ar: 'امتلاك سيارة يعلم خطة نقل لا كشف أعراض.' },
      { en: 'Family size wishes do not detect current danger.', ar: 'رغبات حجم أسرة لا تكشف خطراً حالياً.' },
    ],
  },
  'q-L13-025-12': {
    vignette: { en: 'Contraception timing discussed before fertility returns after birth.', ar: 'توقيت منع حمل يناقش قبل عودة خصوبة بعد ولادة.' },
    optionRationales: [
      { en: 'Age restriction excludes younger mothers needing spacing most.', ar: 'تقييد عمر يستبعد أمهات أصغر يحتجن مباعدة أكثر.' },
      { en: 'Correct — offer everyone accurate timing respecting individual choice.', ar: 'صحيح — اعرض الجميع توقيتاً دقيقاً محترماً اختياراً فردياً.' },
      { en: 'Sterilisation first pressures permanent choice over reversible options.', ar: 'تعقيم أولاً يضغط اختياراً دائماً فوق خيارات عكوسة.' },
      { en: 'Waiting months risks pregnancy before counselling ever happens.', ar: 'انتظار شهور يخاطر حملاً قبل حدوث مشورة أصلاً.' },
    ],
  },
  // quiz-NV-L13-026 — Adolescent Health: Risk Behaviours and Protective Factors
  'q-L13-026-01': {
    vignette: { en: 'Peers dare each other toward thrill and reward.', ar: 'أقران يتحدون بعضهم نحو إثارة ومكافأة.' },
    optionRationales: [
      { en: 'Ordinary risk-taking is not itself mental illness sign.', ar: 'مخاطرة عادية ليست بذاتها علامة مرض نفسي.' },
      { en: 'Correct — reward-seeking brain development plus environment shapes adolescent risk.', ar: 'صحيح — نمو دماغ باحث مكافأة مع بيئة يشكل خطر مراهق.' },
      { en: 'Moral blame ignores developmental neuroscience and available hazards.', ar: 'لوم أخلاقي يتجاهل علم أعصاب نمو ومخاطر متاحة.' },
      { en: 'Risk-taking typically rises through adolescence, not vanishes early.', ar: 'مخاطرة ترتفع مراهقة عادة لا تختفي مبكراً.' },
    ],
  },
  'q-L13-026-02': {
    vignette: { en: 'A trusted teacher notices when a student withdraws.', ar: 'معلمة موثوقة تلاحظ انسحاب طالبة.' },
    optionRationales: [
      { en: 'Alcohol access increases injury, dependence and unsafe behaviour risks.', ar: 'وصول كحول يزيد مخاطر إصابة واعتماد وسلوك غير آمن.' },
      { en: 'Correct — trusted adult and school belonging strongly protect adolescents.', ar: 'صحيح — بالغ موثوق وانتماء مدرسة يحميان مراهقين بقوة.' },
      { en: 'Frequent absence signals disengagement and lost protective structure.', ar: 'غياب متكرر يشير انفصالاً وبنية واقية مفقودة.' },
      { en: 'Service-free neighbourhoods remove support adolescents may need.', ar: 'أحياء بلا خدمات تزيل دعماً قد يحتاجه مراهقون.' },
    ],
  },
  'q-L13-026-03': {
    vignette: { en: 'A teenager asks contraception advice fearing parental discovery.', ar: 'مراهقة تطلب نصيحة منع حمل خائفة اكتشاف والدين.' },
    optionRationales: [
      { en: 'Refusal leaves pregnancy and infection risks unaddressed entirely.', ar: 'رفض يترك مخاطر حمل وعدوى دون معالجة تماماً.' },
      { en: 'Correct — explain confidentiality limits, provide lawful accurate information.', ar: 'صحيح — اشرح حدود سرية وقدم معلومات دقيقة قانونية.' },
      { en: 'Immediate parental call destroys trust and future disclosure.', ar: 'اتصال والدين فوري يدمر ثقة وإفصاحاً مستقبلياً.' },
      { en: 'Unconditional secrecy promises may break under safeguarding duties.', ar: 'وعود سرية غير مشروطة قد تنكسر واجبات حماية.' },
    ],
  },
  'q-L13-026-04': {
    vignette: { en: 'Students practise refusing cigarettes while shops enforce age limits.', ar: 'طلاب يتدربون رفض سجائر بينما متاجر تطبق حدود عمر.' },
    optionRationales: [
      { en: 'Cancer lecture alone rarely changes peer-driven smoking behaviour.', ar: 'محاضرة سرطان وحدها نادراً تغير تدخيناً يقوده أقران.' },
      { en: 'Correct — refusal skills plus price, access policies reduce smoking.', ar: 'صحيح — مهارات رفض مع سياسات سعر ووصول تقلل تدخيناً.' },
      { en: 'Corridor poster cannot rehearse refusal or restrict sales.', ar: 'ملصق ممر لا يدرب رفضاً أو يقيد مبيعات.' },
      { en: 'Warning video informs without skills or availability change.', ar: 'فيديو تحذير يعلم دون مهارات أو تغير توفر.' },
    ],
  },
  'q-L13-026-05': {
    vignette: { en: 'Evening clinic offers privacy and non-judgemental staff welcome.', ar: 'عيادة مسائية تعرض خصوصية وترحيب طاقم غير حاكم.' },
    optionRationales: [
      { en: 'Waits and formal language deter adolescents returning care.', ar: 'انتظار ولغة رسمية يردعان مراهقين عودة رعاية.' },
      { en: 'Correct — convenient hours, privacy, non-judgemental staff define youth-friendly.', ar: 'صحيح — ساعات مريحة وخصوصية وطاقم غير حاكم تعرف صديق شباب.' },
      { en: 'Universal parental consent blocks confidential sensitive care access.', ar: 'موافقة والدين شاملة تحجب وصول رعاية حساسة سرية.' },
      { en: 'Distant hospitals add transport, cost and visibility barriers.', ar: 'مستشفيات بعيدة تضيف حواجز نقل وتكلفة وظهور.' },
    ],
  },
  'q-L13-026-06': {
    vignette: { en: 'Motorcycle crashes kill more adolescents than infections globally.', ar: 'حوادث دراجات نارية تقتل مراهقين أكثر من عدوى عالمياً.' },
    optionRationales: [
      { en: 'Correct — road traffic injury leads adolescent deaths worldwide.', ar: 'صحيح — إصابة مرور طرق تقود وفيات مراهقين عالمياً.' },
      { en: 'Influenza kills some adolescents, far fewer than roads.', ar: 'إنفلونزا تقتل مراهقين بعضاً أقل بكثير من طرق.' },
      { en: 'Appendicitis is treatable and comparatively uncommon fatal cause.', ar: 'زائدة دودية قابلة علاج وسبب قاتل غير شائع نسبياً.' },
      { en: 'Measles deaths concentrate younger unvaccinated children mainly worldwide.', ar: 'وفيات حصبة تتركز أطفالاً أصغر غير ملقحين أساساً عالمياً.' },
    ],
  },
  'q-L13-026-07': {
    vignette: { en: 'A teenager reveals recent self-harm, asking secrecy.', ar: 'مراهقة تكشف إيذاء ذات حديثاً طالبة سرية.' },
    optionRationales: [
      { en: 'Secrecy promise could leave serious risk unprotected overnight.', ar: 'وعد سرية قد يترك خطراً جدياً دون حماية ليلاً.' },
      { en: 'Correct — assess risk, plan safety, share within safeguarding framework.', ar: 'صحيح — قيّم خطراً وخطط سلامة وشارك إطار حماية.' },
      { en: 'Telling class breaches confidentiality and invites peer harm.', ar: 'قول فصل ينتهك سرية ويدعو أذى أقران.' },
      { en: 'Attention-seeking dismissal misses distress and possible suicidal intent.', ar: 'رفض بحث انتباه يفوت ضيقاً ونية انتحار محتملة.' },
    ],
  },
  'q-L13-026-08': {
    vignette: { en: 'Smoking begun at school tracks into adult chronic disease.', ar: 'تدخين بدأ مدرسة يتتبع مرضاً مزمناً بالغاً.' },
    optionRationales: [
      { en: 'Reach helps, but lifelong pattern formation drives return.', ar: 'بلوغ يساعد لكن تشكل نمط عمر يقود عائداً.' },
      { en: 'Correct — adult risk behaviours and conditions often begin adolescence.', ar: 'صحيح — سلوكيات خطر وحالات بالغ تبدأ مراهقة غالباً.' },
      { en: 'Cost varies; duration benefit is core argument here.', ar: 'تكلفة تختلف وفائدة مدة حجة جوهرية هنا.' },
      { en: 'Current low illness makes prevention window especially valuable.', ar: 'مرض حالي منخفض يجعل نافذة وقاية قيمة خصوصاً.' },
    ],
  },
  'q-L13-026-09': {
    vignette: { en: 'Open questions let teenager explain own drinking reasons.', ar: 'أسئلة مفتوحة تتيح مراهقاً شرح أسباب شربه.' },
    optionRationales: [
      { en: 'Consequence lectures provoke defensiveness and disengagement from conversation.', ar: 'محاضرات عواقب تثير دفاعية وانفصالاً من حوار.' },
      { en: 'Correct — open questions, reflection, one concrete step engage motivation.', ar: 'صحيح — أسئلة مفتوحة وانعكاس وخطوة ملموسة تشغل دافعية.' },
      { en: 'Parental voice ventriloquism undermines trust in nurse neutrality.', ar: 'تكلم بصوت والدين يقوض ثقة حياد ممرضة.' },
      { en: 'Non-compliant label blames adolescent, closing future dialogue.', ar: 'وسم غير ملتزم يلوم مراهقاً مغلقاً حواراً مستقبلياً.' },
    ],
  },
  'q-L13-026-10': {
    vignette: { en: 'Helmet enforcement and speed limits cut young rider deaths.', ar: 'تطبيق خوذة وحدود سرعة يقطعان وفيات راكبين شباب.' },
    optionRationales: [
      { en: 'Cycling encouragement without infrastructure may increase exposure danger.', ar: 'تشجيع دراجات دون بنية تحتية قد يزيد خطر تعرض.' },
      { en: 'Correct — speed, graduated licensing, helmets are proven population measures.', ar: 'صحيح — سرعة وترخيص متدرج وخوذات تدابير سكان مثبتة.' },
      { en: 'Lessons alone cannot overcome speed and unprotected heads.', ar: 'دروس وحدها لا تتغلب سرعة ورؤوساً غير محمية.' },
      { en: 'Assembly warnings are weak beside enforceable road policies.', ar: 'تحذيرات تجمع ضعيفة بجانب سياسات طرق قابلة تطبيق.' },
    ],
  },
  'q-L13-026-11': {
    vignette: { en: 'A mature minor understands treatment decision consequences clearly.', ar: 'قاصر ناضج يفهم عواقب قرار علاج بوضوح.' },
    optionRationales: [
      { en: 'Many jurisdictions recognise competent minors certain decisions lawfully.', ar: 'ولايات قضائية كثيرة تعترف قاصرين أكفاء قرارات معينة قانونياً.' },
      { en: 'Correct — competence depends law and young person understanding.', ar: 'صحيح — كفاءة تعتمد قانوناً وفهم شاب.' },
      { en: 'Automatic parental disclosure deters confidential care seeking early.', ar: 'إفصاح والدين تلقائي يردع طلب رعاية سرية مبكراً.' },
      { en: 'Consent principles still apply, adapted to competence assessed.', ar: 'مبادئ موافقة تنطبق ما زالت مكيفة كفاءة مقيمة.' },
    ],
  },
  'q-L13-026-12': {
    vignette: { en: 'Outlet hours shrink while schools teach refusal skills.', ar: 'ساعات منافذ تنكمش بينما مدارس تعلم مهارات رفض.' },
    optionRationales: [
      { en: 'Single assembly cannot change alcohol availability or skills.', ar: 'تجمع مفرد لا يغير توفر كحول أو مهارات.' },
      { en: 'Correct — availability restriction, age enforcement, skills programmes combine effectively.', ar: 'صحيح — تقييد توفر وتطبيق عمر وبرامج مهارات تجتمع بفعالية.' },
      { en: 'Posters alone leave cheap alcohol easily available everywhere.', ar: 'ملصقات وحدها تترك كحولاً رخيصاً متاحاً بسهولة كل مكان.' },
      { en: 'Parental strictness alone misses community supply and peers.', ar: 'صرامة والدين وحدها تفوت إمداد مجتمع وأقراناً.' },
    ],
  },
  // quiz-NV-L13-027 — Substance Use in the Community: Harm Reduction Approaches
  'q-L13-027-01': {
    vignette: { en: 'Clean equipment offered without demanding abstinence first today.', ar: 'معدات نظيفة تعرض دون مطالبة إقلاع أولاً اليوم.' },
    optionRationales: [
      { en: 'Abstinence-first precondition contradicts harm reduction principle directly.', ar: 'شرط إقلاع أولاً يناقض مبدأ تقليل ضرر مباشرة.' },
      { en: 'Correct — death and disease can reduce during ongoing use.', ar: 'صحيح — وفاة ومرض يمكن تقليلهما أثناء استخدام مستمر.' },
      { en: 'Moral failure framing stigmatises and drives people away.', ar: 'تأطير فشل أخلاقي يوصم ويدفع ناساً بعيداً.' },
      { en: 'Withholding treatment increases preventable harm and disengagement greatly.', ar: 'حجب علاج يزيد ضرراً وقائياً وانفصالاً كثيراً.' },
    ],
  },
  'q-L13-027-02': {
    vignette: { en: 'Exchange returns used needles, supplying sterile equipment instead.', ar: 'تبادل يعيد إبراً مستعملة مورداً معدات معقمة بدلاً.' },
    optionRationales: [
      { en: 'Evidence shows no increase injecting from exchange programmes.', ar: 'دليل يظهر لا زيادة حقن من برامج تبادل.' },
      { en: 'Correct — sterile equipment reduces blood-borne transmission without increasing use.', ar: 'صحيح — معدات معقمة تقلل انتقال دم دون زيادة استخدام.' },
      { en: 'Imprisonment interrupts care and raises post-release overdose risk.', ar: 'سجن يقطع رعاية ويرفع خطر جرعة زائدة بعد إطلاق.' },
      { en: 'People outside treatment benefit most from low-barrier exchange.', ar: 'ناس خارج علاج يستفيدون أكثر تبادلاً منخفض حواجز.' },
    ],
  },
  'q-L13-027-03': {
    vignette: { en: 'Pinpoint pupils accompany barely perceptible slow breathing.', ar: 'حدقات دبوسية تصاحب تنفساً بطيئاً بالكاد يدرك.' },
    optionRationales: [
      { en: 'Dilated pupils, fast breathing suggest stimulant effects instead.', ar: 'حدقات متسعة وتنفس سريع يوحيان آثار منشط بدلاً.' },
      { en: 'Correct — pinpoint pupils with respiratory depression signal opioid overdose.', ar: 'صحيح — حدقات دبوسية بتثبيط تنفس تشير جرعة أفيون زائدة.' },
      { en: 'Fever rash point infection or allergy, not opioid toxicity.', ar: 'حمى طفح تشير عدوى أو حساسية لا سمية أفيون.' },
      { en: 'Severe diarrhoea suggests withdrawal or infection, opposite picture.', ar: 'إسهال شديد يوحي انسحاباً أو عدوى صورة معاكسة.' },
    ],
  },
  'q-L13-027-04': {
    vignette: { en: 'Breathing improves after naloxone, then slows again later.', ar: 'تنفس يتحسن بعد نالوكسون ثم يبطأ مجدداً لاحقاً.' },
    optionRationales: [
      { en: 'Immediate discharge risks recurrent respiratory depression unwitnessed home.', ar: 'خروج فوري يخاطر تثبيط تنفس متكرراً دون شاهد منزلاً.' },
      { en: 'Correct — naloxone wears off sooner; continued monitoring essential.', ar: 'صحيح — نالوكسون يزول أبكر ومراقبة مستمرة أساسية.' },
      { en: 'Oxygen supports breathing and must never be withheld.', ar: 'أكسجين يدعم تنفساً ويجب لا يحجب أبداً.' },
      { en: 'Another opioid would deepen respiratory depression dangerously further.', ar: 'أفيون آخر يعمق تثبيط تنفس بخطر أكثر.' },
    ],
  },
  'q-L13-027-05': {
    vignette: { en: 'Notes describe person respectfully without stigmatising labels attached.', ar: 'ملاحظات تصف شخصاً باحترام دون وسوم موصمة مرفقة.' },
    optionRationales: [
      { en: 'Slurs in records bias every clinician reading them later.', ar: 'شتائم بسجلات تحيز كل سريري يقرأها لاحقاً.' },
      { en: 'Correct — person-first neutral language reduces stigma, improves care.', ar: 'صحيح — لغة محايدة شخص أولاً تقلل وصماً وتحسن رعاية.' },
      { en: 'Hopeless labels abandon therapeutic possibility before assessment begins.', ar: 'وسوم يائسة تتخلى إمكانية علاجية قبل بدء تقييم.' },
      { en: 'Frequent flyer mocks attendance instead of describing needs.', ar: 'طيار متكرر يسخر حضوراً بدل وصف حاجات.' },
    ],
  },
  'q-L13-027-06': {
    vignette: { en: 'Fracture pain is severe despite opioid tolerance history.', ar: 'ألم كسر شديد رغم تاريخ تحمل أفيون.' },
    optionRationales: [
      { en: 'Withholding analgesia punishes dependence and worsens suffering, trust.', ar: 'حجب مسكن يعاقب اعتماداً ويفاقم معاناة وثقة.' },
      { en: 'Correct — treat pain adequately with tolerance-appropriate monitored approach.', ar: 'صحيح — عالج ألماً كفاية بمقاربة مراقبة مناسبة تحمل.' },
      { en: 'Placebo deception is unethical for severe fracture pain.', ar: 'خداع وهمي غير أخلاقي لألم كسر شديد.' },
      { en: 'Discharge untreated abandons injury and pain assessment entirely.', ar: 'خروج دون علاج يتخلى إصابة وتقييم ألم تماماً.' },
    ],
  },
  'q-L13-027-07': {
    vignette: { en: 'Tremor, agitation and confusion escalate after abrupt alcohol cessation.', ar: 'رعاش وهياج وتشوش تتصاعد بعد إيقاف كحول فجائي.' },
    optionRationales: [
      { en: 'Headache alone understates potentially fatal withdrawal syndrome severity.', ar: 'صداع وحده يقلل شدة متلازمة انسحاب قاتلة محتملة.' },
      { en: 'Correct — seizures and delirium tremens can kill without supervision.', ar: 'صحيح — نوبات وهذيان ارتعاشي قد يقتلان دون إشراف.' },
      { en: 'Withdrawal produces prominent autonomic and neurological symptoms often.', ar: 'انسحاب ينتج أعراضاً ذاتية وعصبية بارزة غالباً.' },
      { en: 'Sleep disturbance is minor beside seizure, delirium risks.', ar: 'اضطراب نوم بسيط بجانب مخاطر نوبة وهذيان.' },
    ],
  },
  'q-L13-027-08': {
    vignette: { en: 'Substitution treatment stabilises life and prevents overdose deaths.', ar: 'علاج استبدال يثبت حياة ويمنع وفيات جرعة زائدة.' },
    optionRationales: [
      { en: 'Trading addiction framing ignores mortality and stability evidence.', ar: 'تأطير مقايضة إدمان يتجاهل دليل وفيات واستقرار.' },
      { en: 'Correct — substitution is effective treatment reducing mortality, improving stability.', ar: 'صحيح — استبدال علاج فعال يقلل وفيات ويحسن استقراراً.' },
      { en: 'Maintenance continues beyond detox; detox alone relapses commonly.', ar: 'صيانة تستمر بعد إزالة سم وإزالة وحدها تنتكس عادة.' },
      { en: 'Treatment is healthcare, never punishment for dependence condition.', ar: 'علاج رعاية صحية لا عقاب حالة اعتماد أبداً.' },
    ],
  },
  'q-L13-027-09': {
    vignette: { en: 'Private neutral assessment replaces public labelling in emergency department.', ar: 'تقييم محايد خاص يستبدل وسماً علنياً قسم طوارئ.' },
    optionRationales: [
      { en: 'Announcing visit reason breaches confidentiality and shames patients.', ar: 'إعلان سبب زيارة ينتهك سرية ويخجل مرضى.' },
      { en: 'Correct — neutral language, confidentiality, consistent pain treatment reduce stigma.', ar: 'صحيح — لغة محايدة وسرية وعلاج ألم متسق تقلل وصماً.' },
      { en: 'Refusing known users denies emergency care discriminatorily outright.', ar: 'رفض مستخدمين معروفين ينكر رعاية طوارئ تمييزياً صراحة.' },
      { en: 'Police reports deter care without clinical benefit whatsoever.', ar: 'تقارير شرطة تردع رعاية دون فائدة سريرية إطلاقاً.' },
    ],
  },
  'q-L13-027-10': {
    vignette: { en: 'Families carry naloxone after practical overdose response training.', ar: 'أسر تحمل نالوكسون بعد تدريب استجابة جرعة زائدة عملي.' },
    optionRationales: [
      { en: 'Posters cannot reverse overdose or connect treatment access.', ar: 'ملصقات لا تعكس جرعة زائدة أو تصل وصول علاج.' },
      { en: 'Correct — naloxone access, supervised consumption, accessible treatment prevent deaths.', ar: 'صحيح — وصول نالوكسون واستهلاك مشرف وعلاج متاح تمنع وفيات.' },
      { en: 'Imprisonment raises tolerance-loss overdose after release substantially.', ar: 'سجن يرفع جرعة زائدة فقدان تحمل بعد إطلاق كثيراً.' },
      { en: 'Refusing prescriptions alone leaves illicit supply overdose risk.', ar: 'رفض وصفات وحده يترك خطر جرعة إمداد غير مشروع.' },
    ],
  },
  'q-L13-027-11': {
    vignette: { en: 'Man declines stopping but accepts health checks, equipment.', ar: 'رجل يرفض إيقافاً لكنه يقبل فحوص صحة ومعدات.' },
    optionRationales: [
      { en: 'Ending relationship removes safety contact keeping him alive.', ar: 'إنهاء علاقة يزيل تواصل سلامة يبقيه حياً.' },
      { en: 'Correct — harm reduction, checks, open treatment door maintain engagement.', ar: 'صحيح — تقليل ضرر وفحوص وباب علاج مفتوح تحافظ انخراطاً.' },
      { en: 'Death warning alone offers no practical safer-use support.', ar: 'تحذير وفاة وحده لا يعرض دعم استخدام أكثر أماناً عملياً.' },
      { en: 'Forced treatment through family breaks trust, autonomy badly.', ar: 'علاج قسري عبر أسرة يكسر ثقة واستقلالية بشدة.' },
    ],
  },
  'q-L13-027-12': {
    vignette: { en: 'After prison release, man uses alone with lowered tolerance.', ar: 'بعد إطلاق سجن يستخدم رجل وحيداً بتحمل منخفض.' },
    optionRationales: [
      { en: 'Stable housing generally protects against overdose death risk.', ar: 'سكن مستقر يحمي عموماً ضد خطر وفاة جرعة زائدة.' },
      { en: 'Correct — alone use after tolerance loss is classic overdose pattern.', ar: 'صحيح — استخدام وحيد بعد فقدان تحمل نمط جرعة زائدة كلاسيكي.' },
      { en: 'Regular employment usually stabilises routine, income and contact.', ar: 'توظيف منتظم يثبت روتيناً ودخلاً وتواصلاً عادة.' },
      { en: 'Family support increases chance overdose witnessed and reversed.', ar: 'دعم أسرة يزيد فرصة مشاهدة جرعة زائدة وعكسها.' },
    ],
  },
};
