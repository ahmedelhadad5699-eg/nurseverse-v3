/**
 * Phase 134 question depth, batch 134 — quiz-NV-L05-015 (Personal Protective Equipment in Practice — Practice Questions), quiz-NV-L05-016 (Isolation Precautions in Practice — Practice Questions), quiz-NV-L05-017 (Measuring Intake and Output — Practice Questions), quiz-NV-L05-018 (Assisting with Toileting and Continence Care — Practice Questions), quiz-NV-L05-019 (Positioning for Breathing and Drainage — Practice Questions), quiz-NV-L05-020 (Preventing Falls During Daily Care — Practice Questions).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH134_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L05-015 — Personal Protective Equipment in Practice — Practice Questions
  'q-L05-015-01': {
    vignette: { en: 'Nurse prepares to enter room of patient with suspected tuberculosis.', ar: 'ممرضة تستعد لدخول غرفة مريض يشتبه بإصابته بالسل الرئوي.' },
    optionRationales: [
      { en: 'contact barriers stop touch spread, not inhaled airborne particles', ar: 'حواجز التلامس توقف الانتشار باللمس لا الجسيمات المستنشقة بالهواء' },
      { en: 'droplet mask suits larger droplets, not fine airborne organisms', ar: 'قناع القطرات يناسب قطرات أكبر لا كائنات هوائية دقيقة' },
      { en: 'standard precautions alone lack a sealed respiratory barrier', ar: 'الاحتياطات القياسية وحدها تفتقد حاجز تنفس محكم الإغلاق' },
      { en: 'Correct — airborne organisms need a fit-tested respirator with checked seal', ar: 'صحيح — الكائنات الهوائية تحتاج كمامة تنفس مختبرة الملاءمة ومحكمة' },
    ],
  },
  'q-L05-015-02': {
    vignette: { en: 'Nurse dresses outside isolation room before morning medication round.', ar: 'ممرضة ترتدي معدات الوقاية خارج غرفة العزل قبل جولة الأدوية.' },
    optionRationales: [
      { en: 'Correct — gown then mask, eye protection and gloves last over cuffs', ar: 'صحيح — العباءة ثم القناع وحماية العين والقفازات أخيرا فوق الأكمام' },
      { en: 'gloves first become contaminated while dressing in remaining items', ar: 'القفازات أولا تتلوث أثناء ارتداء باقي معدات الوقاية الشخصية' },
      { en: 'gloves before gown leave cuffs uncovered and hands contaminated', ar: 'القفازات قبل العباءة تترك الأكمام مكشوفة واليدين ملوثتين' },
      { en: 'gloves first are soiled by mask and gown handling', ar: 'القفازات أولا تتسخ بملامسة القناع والعباءة أثناء الارتداء' },
    ],
  },
  'q-L05-015-03': {
    vignette: { en: 'Student wears mask slipped down while talking to coughing patient.', ar: 'طالب يرتدي قناعا منزلقا للأسفل أثناء حديثه مع مريض يسعل.' },
    optionRationales: [
      { en: 'below nose leaves main breathing route completely unfiltered', ar: 'أسفل الأنف يترك طريق التنفس الرئيسي بلا ترشيح إطلاقا' },
      { en: 'Correct — over nose and mouth with seal prevents bypass leaks', ar: 'صحيح — فوق الأنف والفم مع إحكام يمنع تسرب الهواء حوله' },
      { en: 'under chin gives no filtration during patient contact', ar: 'تحت الذقن لا يوفر أي ترشيح أثناء ملامسة المريض' },
      { en: 'around neck is storage, not respiratory protection at all', ar: 'حول الرقبة مجرد تعليق وليس حماية تنفسية بأي حال' },
    ],
  },
  'q-L05-015-04': {
    vignette: { en: 'Nurse finishes wound care and begins removing protective equipment.', ar: 'ممرضة تنهي العناية بجرح وتبدأ خلع معدات الوقاية الشخصية.' },
    optionRationales: [
      { en: 'mask removal first exposes face while gloves remain contaminated', ar: 'خلع القناع أولا يعرض الوجه بينما القفازات ما تزال ملوثة' },
      { en: 'eye protection handled with dirty gloves spreads contamination', ar: 'ملامسة حماية العين بقفازات متسخة تنشر التلوث إلى الوجه' },
      { en: 'Correct — gloves are most contaminated, removed first then hand hygiene', ar: 'صحيح — القفازات الأكثر تلوثا تخلع أولا ثم تنظف اليدان جيدا' },
      { en: 'gown removal with dirty gloves contaminates clothing underneath', ar: 'خلع العباءة بقفازات متسخة يلوث الملابس الموجودة تحتها' },
    ],
  },
  'q-L05-015-05': {
    vignette: { en: 'Nurse in isolation room needs urgent advice from colleague outside.', ar: 'ممرضة بغرفة عزل تحتاج مشورة عاجلة من زميلة خارج الغرفة.' },
    optionRationales: [
      { en: 'lowering mask breaks protection inside contaminated room air', ar: 'إنزال القناع يكسر الحماية داخل هواء غرفة ملوثة بالممرضات' },
      { en: 'speaking through mask may be unclear; explanation prefers leaving properly', ar: 'الكلام عبر القناع قد لا يوضح والمفضل الخروج بطريقة صحيحة' },
      { en: 'corridor entry wearing used equipment spreads contamination outside', ar: 'دخول الممر بمعدات مستعملة ينشر التلوث خارج غرفة العزل' },
      { en: 'Correct — leave and remove equipment properly, or use phone system', ar: 'صحيح — اخرج واخلع المعدات بطريقة صحيحة أو استخدم نظام الهاتف' },
    ],
  },
  'q-L05-015-06': {
    vignette: { en: 'Auditor watches glove use between two patients in same bay.', ar: 'مدقق يراقب استخدام القفازات بين مريضين في نفس العنبر.' },
    optionRationales: [
      { en: 'Correct — same gloves for two patients carries organisms between them', ar: 'صحيح — نفس القفازات لمريضين تنقل الكائنات الدقيقة بينهما مباشرة' },
      { en: 'hand cleaning before gloving is required standard practice', ar: 'تنظيف اليدين قبل لبس القفازات ممارسة قياسية مطلوبة دائما' },
      { en: 'apron for bed bath protects clothing from splash contact', ar: 'المئزر لحمام السرير يحمي الملابس من ملامسة الرذاذ والماء' },
      { en: 'removing gloves before leaving contains contamination in room', ar: 'خلع القفازات قبل مغادرة الغرفة يحصر التلوث داخلها' },
    ],
  },
  'q-L05-015-07': {
    vignette: { en: 'Nurse prepares suctioning where blood-stained secretions may splash upward.', ar: 'ممرضة تستعد لشفط إفرازات مخلوطة بالدم قد تتناثر للأعلى.' },
    optionRationales: [
      { en: 'rash alone does not create splash risk to eyes', ar: 'الطفح وحده لا يخلق خطر تناثر يصل إلى العينين' },
      { en: 'Correct — splash risk to conjunctiva requires proper eye protection', ar: 'صحيح — خطر تناثر سوائل للملتحمة يتطلب حماية عين مناسبة ومحكمة' },
      { en: 'side room location alone does not mandate eye protection', ar: 'وجود غرفة جانبية وحده لا يفرض حماية للعينين إطلاقا' },
      { en: 'ordinary glasses leave gaps and are not eye protection', ar: 'النظارة العادية تترك فراغات وليست حماية عين معتمدة' },
    ],
  },
  'q-L05-015-08': {
    vignette: { en: 'Student leaves gown untied while helping patient wash and dress.', ar: 'طالب يترك العباءة غير مربوطة أثناء مساعدة مريض بالغسل واللبس.' },
    optionRationales: [
      { en: 'untied gown is harder, not easier, to remove safely', ar: 'العباءة غير المربوطة أصعب لا أسهل في الخلع الآمن' },
      { en: 'appearance is irrelevant beside barrier coverage during care', ar: 'المظهر لا أهمية له بجانب تغطية الحاجز أثناء الرعاية' },
      { en: 'Correct — tying neck and waist keeps front closed and covered', ar: 'صحيح — ربط الرقبة والخصر يبقي المقدمة مغلقة ومغطاة بالكامل' },
      { en: 'tying does not prevent reuse; disposal policy does', ar: 'الربط لا يمنع إعادة الاستخدام بل سياسة التخلص تفعل' },
    ],
  },
  'q-L05-015-09': {
    vignette: { en: 'Respirator leaks around nose during care of airborne-isolation patient.', ar: 'كمامة التنفس تسرب حول الأنف أثناء رعاية مريض عزل هوائي.' },
    optionRationales: [
      { en: 'close enough still lets unfiltered air bypass seal', ar: 'القرب الكافي ما يزال يسمح بهواء غير مرشح بتجاوز الإحكام' },
      { en: 'tape cannot create reliable fit and damages seal', ar: 'الشريط لا يصنع ملاءمة موثوقة وقد يتلف إحكام الكمامة' },
      { en: 'surgical mask over leak does not fix respirator fit', ar: 'قناع جراحي فوق التسرب لا يصلح ملاءمة كمامة التنفس' },
      { en: 'Correct — leave area and refit or replace before continuing care', ar: 'صحيح — غادر المنطقة وأعد الملاءمة أو الاستبدال قبل متابعة الرعاية' },
    ],
  },
  'q-L05-015-10': {
    vignette: { en: 'Nurse touches own eye with glove used for isolated patient.', ar: 'ممرضة تلمس عينها بقفاز استخدم لمريض معزول عن الآخرين.' },
    optionRationales: [
      { en: 'Correct — stop, remove gloves, clean hands and report exposure assessment', ar: 'صحيح — توقف واخلع القفازات ونظف اليدين وأبلغ لتقييم التعرض' },
      { en: 'waiting until shift end delays assessment of mucosal exposure', ar: 'الانتظار لنهاية الوردية يؤخر تقييم تعرض الغشاء المخاطي للتلوث' },
      { en: 'alcohol on face irritates eye and is not assessment', ar: 'الكحول على الوجه يهيج العين وليس بديلا عن التقييم' },
      { en: 'silence hides exposure needing occupational health follow-up promptly', ar: 'الصمت يخفي تعرضا يحتاج متابعة صحة مهنية بسرعة مناسبة' },
    ],
  },
  'q-L05-015-11': {
    vignette: { en: 'Nurse removes equipment after caring for patient with resistant organism.', ar: 'ممرضة تخلع المعدات بعد رعاية مريض لديه كائن مقاوم.' },
    optionRationales: [
      { en: 'speed with one hand clean leaves self-contamination likely', ar: 'السرعة مع تنظيف يد واحد يترك تلوثا ذاتيا محتملا جدا' },
      { en: 'Correct — gloves first, gown inside out, mask by straps, clean hands', ar: 'صحيح — القفازات أولا والعباءة مقلوبة والقناع بالأربطة ثم تنظيف اليدين' },
      { en: 'mask first exposes airway while contaminated items remain', ar: 'القناع أولا يعرض مجرى الهواء بينما المعدات الملوثة باقية' },
      { en: 'corridor removal spreads contamination into shared clean space', ar: 'الخلع بالممر ينشر التلوث إلى مساحة مشتركة نظيفة' },
    ],
  },
  'q-L05-015-12': {
    vignette: { en: 'Bay patient has resistant wound organism beside vulnerable neighbour.', ar: 'مريض عنبر لديه كائن جرح مقاوم بجوار جار ضعيف المناعة.' },
    optionRationales: [
      { en: 'visitor masks do not interrupt contact transmission route mainly', ar: 'أقنعة الزوار لا تقطع طريق الانتقال بالتلامس أساسا هنا' },
      { en: 'extra cleaning helps but hands and shared equipment remain', ar: 'التنظيف الإضافي يساعد لكن اليدين والمعدات المشتركة تبقى' },
      { en: 'Correct — contact precautions, dedicated equipment and hand hygiene at exits', ar: 'صحيح — احتياطات تلامس ومعدات مخصصة ونظافة يد عند كل خروج' },
      { en: 'moving neighbour without precautions may spread organism further', ar: 'نقل الجار دون احتياطات قد ينشر الكائن إلى مكان آخر' },
    ],
  },
  // quiz-NV-L05-016 — Isolation Precautions in Practice — Practice Questions
  'q-L05-016-01': {
    vignette: { en: 'Patient with measles admitted to negative-pressure isolation room tonight.', ar: 'مريض حصبة أدخل غرفة عزل ذات ضغط سلبي الليلة.' },
    optionRationales: [
      { en: 'Correct — airborne precautions need respirator and negative-pressure room together', ar: 'صحيح — احتياطات الهواء تحتاج كمامة تنفس وغرفة ضغط سلبي معا' },
      { en: 'contact precautions target touch, not airborne particle spread', ar: 'احتياطات التلامس تستهدف اللمس لا انتشار جسيمات الهواء' },
      { en: 'droplet precautions use surgical mask, not negative pressure', ar: 'احتياطات القطرات تستخدم قناعا جراحيا لا ضغطا سلبيا بالغرفة' },
      { en: 'standard precautions alone cannot contain airborne organisms safely', ar: 'الاحتياطات القياسية وحدها لا تحتوي كائنات هوائية بأمان كاف' },
    ],
  },
  'q-L05-016-02': {
    vignette: { en: 'Nurse enters room of patient colonised with resistant skin organism.', ar: 'ممرضة تدخل غرفة مريض مستعمر بكائن جلدي مقاوم للمضادات.' },
    optionRationales: [
      { en: 'surgical mask alone does not block hand and clothing contact', ar: 'قناع جراحي وحده لا يمنع تلامس اليدين والملابس بالمريض' },
      { en: 'Correct — gloves and gown every entry plus dedicated equipment', ar: 'صحيح — قفازات وعباءة عند كل دخول مع معدات مخصصة للمريض' },
      { en: 'respirator targets airborne spread, not contact transmission route', ar: 'كمامة التنفس تستهدف انتشار الهواء لا طريق الانتقال بالتلامس' },
      { en: 'no measures allow organism transfer on hands and items', ar: 'غياب الإجراءات يسمح بنقل الكائن باليدين والأدوات المشتركة' },
    ],
  },
  'q-L05-016-03': {
    vignette: { en: 'Isolation trolley found inside room after previous nurse shift.', ar: 'عربة العزل وجدت داخل الغرفة بعد وردية الممرضة السابقة.' },
    optionRationales: [
      { en: 'inside room trolley becomes contaminated and unavailable before entry', ar: 'العربة داخل الغرفة تتلوث ولا تتوفر قبل دخول الممرضة' },
      { en: 'nurses station is too far when equipment needed urgently', ar: 'محطة التمريض بعيدة جدا عندما تحتاج المعدات بشكل عاجل' },
      { en: 'Correct — outside room, stocked and ready before entering contaminated space', ar: 'صحيح — خارج الغرفة مجهزة وجاهزة قبل دخول المساحة الملوثة بالممرضات' },
      { en: 'sluice storage delays access and mixes clean with dirty', ar: 'التخزين بغرفة الغسيل يؤخر الوصول ويخلط النظيف بالمتسخ' },
    ],
  },
  'q-L05-016-04': {
    vignette: { en: 'Visitor sits close talking with patient under droplet precautions.', ar: 'زائر يجلس قريبا يتحدث مع مريض تحت احتياطات القطرات.' },
    optionRationales: [
      { en: 'procedures only ignores close conversation droplet exposure risk', ar: 'الإجراءات فقط تتجاهل خطر تعرض قطرات الحديث القريب المباشر' },
      { en: 'never wearing mask leaves close contacts unprotected entirely', ar: 'عدم لبس القناع أبدا يترك المخالطين القريبين بلا حماية' },
      { en: 'leaving ward only misses bedside close-contact transmission', ar: 'مغادرة العنبر فقط تفوت انتقال المخالطة القريبة عند السرير' },
      { en: 'Correct — mask needed for close contact with staff and visitors', ar: 'صحيح — القناع لازم للمخالطة القريبة مع الطاقم والزوار حول المريض' },
    ],
  },
  'q-L05-016-05': {
    vignette: { en: 'Ward reviews which patient requires contact precautions starting today.', ar: 'العنبر يراجع أي مريض يحتاج احتياطات تلامس بدءا من اليوم.' },
    optionRationales: [
      { en: 'Correct — Clostridioides difficile diarrhoea spreads by spores through contact', ar: 'صحيح — إسهال المطثية العسيرة ينتشر بالأبواغ عبر التلامس والأسطح' },
      { en: 'healed wound no longer presents same contact transmission risk', ar: 'جرح ملتئم لم يعد يقدم نفس خطر الانتقال بالتلامس' },
      { en: 'hypertension alone is not infectious and needs no isolation', ar: 'ارتفاع الضغط وحده غير معد ولا يحتاج عزلا للمريض' },
      { en: 'awaiting physiotherapy alone gives no infection-control indication', ar: 'انتظار العلاج الطبيعي وحده لا يعطي داعيا لمكافحة عدوى' },
    ],
  },
  'q-L05-016-06': {
    vignette: { en: 'Nurse plans observations, medicines and hygiene for isolated patient.', ar: 'ممرضة تخطط ملاحظات وأدوية ونظافة لمريض معزول بالغرفة.' },
    optionRationales: [
      { en: 'saving gloves is minor beside breach and disturbance reduction', ar: 'توفير القفازات ثانوي بجانب تقليل الاختراق وإزعاج المريض' },
      { en: 'Correct — fewer entries reduce contamination chances and patient disturbance', ar: 'صحيح — دخول أقل يقلل فرص التلوث وإزعاج المريض أثناء راحته' },
      { en: 'law is not the stated reason for clustering care', ar: 'القانون ليس السبب المذكور لتجميع الرعاية في دخول واحد' },
      { en: 'documentation still required however care entries are clustered', ar: 'التوثيق ما يزال مطلوبا مهما جمعت دخولات الرعاية معا' },
    ],
  },
  'q-L05-016-07': {
    vignette: { en: 'Isolated older patient tells nurse room feels like prison.', ar: 'مريض مسن معزول يقول للممرضة إن الغرفة كالسجن تماما.' },
    optionRationales: [
      { en: 'policy statement dismisses distress and explains nothing clearly', ar: 'ذكر السياسة يتجاهل الضيق ولا يشرح شيئا بوضوح للمريض' },
      { en: 'limiting visits worsens loneliness, a known isolation harm', ar: 'تقليل الزيارات يزيد الوحدة وهي ضرر معروف للعزل الطويل' },
      { en: 'Correct — plain explanation plus more contact and stimulation helps', ar: 'صحيح — شرح بسيط مع تواصل وتحفيز أكثر يساعد المريض نفسيا' },
      { en: 'silence leaves fear and misunderstanding unaddressed during isolation', ar: 'الصمت يترك الخوف وسوء الفهم دون معالجة أثناء العزل' },
    ],
  },
  'q-L05-016-08': {
    vignette: { en: 'Blood pressure cuff used in isolation room needed elsewhere.', ar: 'كفة ضغط استخدمت بغرفة عزل وتحتاج بمكان آخر بالعنبر.' },
    optionRationales: [
      { en: 'removing as-is carries contamination into shared ward space', ar: 'إخراجها كما هي يحمل التلوث إلى مساحة عنبر مشتركة' },
      { en: 'leaving permanently wastes equipment and may still be needed', ar: 'تركها نهائيا يهدر المعدات وقد تحتاج لاحقا خارج الغرفة' },
      { en: 'dry cloth does not disinfect contaminated equipment surfaces adequately', ar: 'قماش جاف لا يطهر أسطح معدات ملوثة بشكل كاف أبدا' },
      { en: 'Correct — clean and disinfect first according to local policy', ar: 'صحيح — نظف وطهر أولا وفق سياسة مكافحة العدوى المحلية المعتمدة' },
    ],
  },
  'q-L05-016-09': {
    vignette: { en: 'Airborne-isolation patient must travel to scanner this afternoon safely.', ar: 'مريض عزل هوائي يجب أن يذهب للماسح بعد الظهر بأمان.' },
    optionRationales: [
      { en: 'Correct — surgical mask on patient, notify department and plan route', ar: 'صحيح — قناع جراحي للمريض وإبلاغ القسم وتخطيط طريق النقل الآمن' },
      { en: 'sending alone risks exposure and leaves patient unsupported', ar: 'إرساله وحده يعرض الآخرين ويترك المريض بلا دعم مناسب' },
      { en: 'removing precautions for trip defeats source control entirely', ar: 'إزالة الاحتياطات للرحلة تلغي ضبط المصدر تماما أثناء النقل' },
      { en: 'cancelling indefinitely may harm diagnosis without exploring precautions', ar: 'إلغاء لأجل غير مسمى قد يضر التشخيص دون بحث الاحتياطات' },
    ],
  },
  'q-L05-016-10': {
    vignette: { en: 'Visitor refuses gown before entering contact-precaution patient room today.', ar: 'زائر يرفض العباءة قبل دخول غرفة مريض احتياطات تلامس.' },
    optionRationales: [
      { en: 'unprotected visit risks carrying organism to others afterwards', ar: 'زيارة بلا حماية تخاطر بحمل الكائن للآخرين بعدها مباشرة' },
      { en: 'Correct — explain risk, offer phone alternative and follow visiting policy', ar: 'صحيح — اشرح الخطر واعرض بديل الهاتف واتبع سياسة الزيارة المعتمدة' },
      { en: 'removing precautions for visitor convenience endangers whole bay', ar: 'إزالة الاحتياطات لراحة الزائر تعرض العنبر كله للخطر' },
      { en: 'arguing then ignoring leaves risk and conflict unresolved', ar: 'الجدال ثم التجاهل يترك الخطر والنزاع دون حل مناسب' },
    ],
  },
  'q-L05-016-11': {
    vignette: { en: 'Bay patient develops resistant organism while sharing with neighbour.', ar: 'مريض عنبر يظهر لديه كائن مقاوم أثناء مشاركته جارا بالغرفة.' },
    optionRationales: [
      { en: 'waiting for culture delays precautions while transmission continues', ar: 'انتظار المزرعة يؤخر الاحتياطات بينما يستمر انتقال الكائن المقاوم' },
      { en: 'moving other patient without precautions may seed new area', ar: 'نقل المريض الآخر دون احتياطات قد يزرع منطقة جديدة' },
      { en: 'Correct — start contact precautions, dedicate equipment, ask isolation or cohorting', ar: 'صحيح — ابدأ احتياطات تلامس وخصص معدات واسأل عن عزل أو تجميع' },
      { en: 'closing bay to visitors alone misses staff contact route', ar: 'إغلاق العنبر للزوار وحده يفوت طريق تلامس الطاقم اليومي' },
    ],
  },
  'q-L05-016-12': {
    vignette: { en: 'Older isolated patient becoming withdrawn, confused and unsteady walking.', ar: 'مريض مسن معزول أصبح منسحبا ومشوشا وغير ثابت بالمشي.' },
    optionRationales: [
      { en: 'restricting visitors and shut door deepens isolation harm', ar: 'تقييد الزوار وإغلاق الباب يعمق ضرر العزل على المريض' },
      { en: 'sedation for agitation increases falls and masks causes', ar: 'تهدئة الهياج تزيد السقوط وتخفي أسباب الاضطراب الحقيقية' },
      { en: 'essential entries only reduce orientation, contact and mobility', ar: 'الدخول الأساسي فقط يقلل التوجيه والتواصل والحركة اليومية' },
      { en: 'Correct — frequent visits, orientation, mobility plan and early precaution review', ar: 'صحيح — زيارات متكررة وتوجيه وخطة حركة ومراجعة مبكرة للاحتياطات' },
    ],
  },
  // quiz-NV-L05-017 — Measuring Intake and Output — Practice Questions
  'q-L05-017-01': {
    vignette: { en: 'Nurse completes fluid chart after intravenous antibiotic infusion finishes.', ar: 'ممرضة تكمل مخطط السوائل بعد انتهاء تسريب مضاد وريدي.' },
    optionRationales: [
      { en: 'catheter urine is output, not intake entering patient', ar: 'بول القسطرة نتاج خارج لا مدخول يدخل جسم المريض' },
      { en: 'Correct — diluent for intravenous antibiotic is fluid entering patient', ar: 'صحيح — سائل تخفيف المضاد الوريدي سائل يدخل جسم المريض فعلا' },
      { en: 'vomit in bowl is measured output leaving body', ar: 'قيء الوعاء نتاج مقاس يغادر جسم المريض للخارج' },
      { en: 'drain fluid is output collected from wound site', ar: 'سائل المصرف نتاج يجمع من موضع جرح المريض' },
    ],
  },
  'q-L05-017-02': {
    vignette: { en: 'Catheterised patient urine volume checked during hourly observation round.', ar: 'حجم بول مريض مقسطر يفحص أثناء جولة ملاحظة ساعية.' },
    optionRationales: [
      { en: 'wet pad estimation hides oliguria and is unreliable', ar: 'تقدير الحفاض المبلل يخفي قلة البول وغير موثوق سريريا' },
      { en: 'trip count gives no volume for balance calculation', ar: 'عدد مرات الذهاب لا يعطي حجما لحساب توازن السوائل' },
      { en: 'Correct — measure urine from bag or commode container directly', ar: 'صحيح — قس البول من الكيس أو وعاء المرحاض المتنقل مباشرة' },
      { en: 'patient estimation is inaccurate when output is falling', ar: 'تقدير المريض غير دقيق عندما ينخفض نتاج البول تدريجيا' },
    ],
  },
  'q-L05-017-03': {
    vignette: { en: 'Chart shows more intake than output over twenty-four hours.', ar: 'المخطط يظهر مدخولا أكثر من النتاج خلال أربع وعشرين ساعة.' },
    optionRationales: [
      { en: 'positive balance alone does not prove good hydration state', ar: 'التوازن الإيجابي وحده لا يثبت حالة ترطيب جيدة للمريض' },
      { en: 'kidney failure is one cause, not definition itself', ar: 'فشل الكلى سبب محتمل وليس تعريف التوازن الإيجابي نفسه' },
      { en: 'dehydration usually reflects losses exceeding intake over period', ar: 'الجفاف عادة يعكس خسائر تتجاوز المدخول خلال الفترة المدروسة' },
      { en: 'Correct — more fluid entered than left during measured period', ar: 'صحيح — سائل دخل أكثر مما خرج خلال فترة القياس المسجلة' },
    ],
  },
  'q-L05-017-04': {
    vignette: { en: 'Heart failure patient weighed each morning before breakfast daily.', ar: 'مريض فشل قلب يوزن كل صباح قبل الإفطار يوميا بانتظام.' },
    optionRationales: [
      { en: 'Correct — daily weight trend detects accumulating fluid over days', ar: 'صحيح — اتجاه الوزن اليومي يكشف تراكم السوائل عبر عدة أيام' },
      { en: 'single urine volume misses intake and other losses', ar: 'حجم بول واحد يفوت المدخول وخسائر أخرى من الجسم' },
      { en: 'one meal drink cannot show whole-day fluid balance', ar: 'شراب وجبة واحدة لا يظهر توازن سوائل اليوم كاملا' },
      { en: 'void count without volume cannot quantify fluid change', ar: 'عدد التبول دون حجم لا يقيس تغير سوائل الجسم' },
    ],
  },
  'q-L05-017-05': {
    vignette: { en: 'Adult catheter bag barely rises over two observation hours.', ar: 'كيس قسطرة بالغ بالكاد يرتفع خلال ساعتين من الملاحظة.' },
    optionRationales: [
      { en: 'recording and continuing may miss falling kidney perfusion', ar: 'التسجيل والمتابعة قد يفوت انخفاض تروية الكلى المبكر الخطير' },
      { en: 'Correct — report possible oliguria and check obstruction or dehydration', ar: 'صحيح — أبلغ عن قلة بول محتملة وافحص انسدادا أو جفافا' },
      { en: 'diuretic without assessment may worsen hypovolaemia and kidneys', ar: 'مدر بول دون تقييم قد يزيد نقص الحجم ويضر الكلى' },
      { en: 'rapid oral fluids unsafe without knowing cause and status', ar: 'سوائل فموية سريعة غير آمنة دون معرفة السبب والحالة' },
    ],
  },
  'q-L05-017-06': {
    vignette: { en: 'Patient with negative balance stands and feels light-headed suddenly.', ar: 'مريض بتوازن سلبي يقف ويشعر بدوار مفاجئ عند النهوض.' },
    optionRationales: [
      { en: 'dry mouth alone is nonspecific and less concerning', ar: 'جفاف فم وحده غير نوعي وأقل إثارة للقلق سريريا' },
      { en: 'stable weekly weight argues against progressive volume loss', ar: 'وزن أسبوعي ثابت يعارض فقد حجم متقدما من الجسم' },
      { en: 'Correct — postural dizziness plus rising creatinine signals volume depletion', ar: 'صحيح — دوار وضعي مع ارتفاع كرياتينين يشير لنقص حجم حقيقي' },
      { en: 'normal turgor is reassuring, not a concerning finding', ar: 'مرونة جلد طبيعية مطمئنة وليست علامة مقلقة للمريض أبدا' },
    ],
  },
  'q-L05-017-07': {
    vignette: { en: 'Heart failure patient breathless overnight with strongly positive balance.', ar: 'مريض فشل قلب ضيق نفس ليلا مع توازن إيجابي واضح.' },
    optionRationales: [
      { en: 'more intravenous fluid may worsen pulmonary congestion further', ar: 'سوائل وريدية أكثر قد تزيد احتقان الرئة سوءا وخطورة' },
      { en: 'recording and waiting delays treatment of decompensation signs', ar: 'التسجيل والانتظار يؤخر علاج علامات تدهور فشل القلب' },
      { en: 'restricting all fluids without order exceeds nursing prescription', ar: 'تقييد كل السوائل دون أمر يتجاوز وصفة التمريض المسموحة' },
      { en: 'Correct — escalate review of fluid status and oxygen needs', ar: 'صحيح — صعد لمراجعة حالة السوائل واحتياجات الأكسجين لدى المريض' },
    ],
  },
  'q-L05-017-08': {
    vignette: { en: 'Febrile tachypnoeic patient chart looks balanced yet mouth dry.', ar: 'مريض محموم سريع تنفس مخططه متوازن لكن فمه جاف.' },
    optionRationales: [
      { en: 'Correct — unmeasured skin and lung losses can dehydrate patient', ar: 'صحيح — خسائر جلد ورئة غير مقاسة قد تجفف المريض تدريجيا' },
      { en: 'insensible loss by definition is not chart-measured directly', ar: 'الفقد غير المحسوس بتعريفه لا يقاس مباشرة بالمخطط اليومي' },
      { en: 'fixed exact amount ignores fever and breathing rate', ar: 'كمية ثابتة دقيقة تتجاهل الحمى ومعدل تنفس المريض' },
      { en: 'fever and tachypnoea increase insensible water loss', ar: 'الحمى وتسارع التنفس يزيدان فقد الماء غير المحسوس بالجسم' },
    ],
  },
  'q-L05-017-09': {
    vignette: { en: 'Nurse records drinks and infusions during busy medication round.', ar: 'ممرضة تسجل مشروبات وتسريبات أثناء جولة أدوية مزدحمة بالعنبر.' },
    optionRationales: [
      { en: 'end-of-shift estimation forgets volumes and intravenous fluids', ar: 'تقدير نهاية الوردية ينسى أحجاما وسوائل وريدية مهمة' },
      { en: 'Correct — measure each drink and add intravenous volumes contemporaneously', ar: 'صحيح — قس كل شراب وأضف أحجام الوريد وقت حدوثها مباشرة' },
      { en: 'patient memory alone misses infusions, flushes and sips', ar: 'ذاكرة المريض وحدها تفوت تسريبات وغسولات ورشفات صغيرة' },
      { en: 'counting cups without volume makes totals meaningless clinically', ar: 'عد أكواب دون حجم يجعل المجاميع بلا معنى سريري' },
    ],
  },
  'q-L05-017-10': {
    vignette: { en: 'Post-prostate surgery patient voids tiny amounts with suprapubic fullness.', ar: 'مريض بعد جراحة بروستاتا يبول كميات صغيرة مع امتلاء فوق العانة.' },
    optionRationales: [
      { en: 'frequent small voids with distension are not adequate output', ar: 'تبول صغير متكرر مع انتفاخ ليس نتاجا كافيا للمريض' },
      { en: 'diuretic worsens retention discomfort and does not relieve obstruction', ar: 'مدر البول يزيد انزعاج الاحتباس ولا يزيل الانسداد الموجود' },
      { en: 'Correct — scan or assess retention and escalate for management', ar: 'صحيح — امسح أو قيم الاحتباس وصعد الحالة لتدبير مناسب سريع' },
      { en: 'fluid restriction does not empty an obstructed bladder', ar: 'تقييد السوائل لا يفرغ مثانة مسدودة مخرجها عن التبول' },
    ],
  },
  'q-L05-017-11': {
    vignette: { en: 'Nurse compares two patients, one dry and one overloaded.', ar: 'ممرضة تقارن مريضين أحدهما جاف والآخر محمل بالسوائل.' },
    optionRationales: [
      { en: 'weight gain, raised jugular pressure and crackles indicate overload', ar: 'زيادة وزن وضغط وداجي مرتفع وخراخر تشير لحمل سوائل' },
      { en: 'bilateral oedema with breathlessness points toward fluid overload', ar: 'وذمة ثنائية مع ضيق نفس تشير لحمل سوائل زائد' },
      { en: 'raised pressure and full neck vein suggest overload', ar: 'ضغط مرتفع ووريد رقبة ممتلئ يوحيان بحمل سوائل زائد' },
      { en: 'Correct — weight loss, dry mucosa, postural drop and low urine', ar: 'صحيح — فقد وزن وجفاف أغشية وهبوط وضعي وبول منخفض معا' },
    ],
  },
  'q-L05-017-12': {
    vignette: { en: 'Fluid-restricted patient drinks beyond prescribed daily allowance at lunch.', ar: 'مريض مقيد السوائل يشرب فوق حصته اليومية الموصوفة عند الغداء.' },
    optionRationales: [
      { en: 'Correct — record accurately, inform team and discuss strategies together', ar: 'صحيح — سجل بدقة وأعلم الفريق وناقش استراتيجيات مع المريض بهدوء' },
      { en: 'falsifying record to match order hides real balance', ar: 'تزوير السجل لمطابقة الأمر يخفي التوازن الحقيقي عن الفريق' },
      { en: 'stopping all fluids punitively risks dehydration and conflict', ar: 'إيقاف كل السوائل عقابيا يخاطر بالجفاف والنزاع مع المريض' },
      { en: 'silence prevents plan correction and patient understanding discussion', ar: 'الصمت يمنع تصحيح الخطة ومناقشة فهم المريض للقيود' },
    ],
  },
  // quiz-NV-L05-018 — Assisting with Toileting and Continence Care — Practice Questions
  'q-L05-018-01': {
    vignette: { en: 'Hospital patient newly incontinent after days without bowel motion.', ar: 'مريض مستشفى أصبح سلسا حديثا بعد أيام دون حركة أمعاء.' },
    optionRationales: [
      { en: 'age alone does not explain sudden new incontinence', ar: 'العمر وحده لا يفسر سلسا جديدا مفاجئا بالمستشفى أبدا' },
      { en: 'being male is not a treatable incontinence cause', ar: 'كونه ذكرا ليس سببا قابلا لعلاج سلس البول المفاجئ' },
      { en: 'Correct — constipation is reversible cause pressing on bladder function', ar: 'صحيح — الإمساك سبب قابل للعكس يضغط على وظيفة المثانة والتبول' },
      { en: 'healed fracture does not cause new bladder leakage', ar: 'كسر ملتئم لا يسبب تسرب مثانة جديدا لدى المريض' },
    ],
  },
  'q-L05-018-02': {
    vignette: { en: 'Nurse offers commode after meals and before patient sleeps.', ar: 'ممرضة تعرض المرحاض بعد الوجبات وقبل نوم المريض ليلا.' },
    optionRationales: [
      { en: 'limiting fluids risks dehydration and concentrated irritating urine', ar: 'تقييد السوائل يخاطر بالجفاف وبول مركز مهيج للمثانة' },
      { en: 'pads for everyone abandon continence promotion and dignity', ar: 'حفاضات للجميع تتخلى عن تعزيز التحكم والكرامة الشخصية' },
      { en: 'night catheterisation adds infection risk without proper indication', ar: 'قسطرة ليلية تضيف خطر عدوى دون داع طبي مناسب' },
      { en: 'Correct — offer toilet at set times before urgency strikes', ar: 'صحيح — اعرض المرحاض بأوقات محددة قبل حدوث إلحاح شديد للتبول' },
    ],
  },
  'q-L05-018-03': {
    vignette: { en: 'Team reviews catheter indications during daily ward safety round.', ar: 'الفريق يراجع دواعي القسطرة أثناء جولة سلامة العنبر اليومية.' },
    optionRationales: [
      { en: 'Correct — urinary obstruction is genuine indication for catheter drainage', ar: 'صحيح — انسداد البول داع حقيقي لتصريف القسطرة البولية للمريض' },
      { en: 'incontinence alone should prompt assessment, not automatic catheter', ar: 'السلس وحده يستدعي تقييما لا قسطرة تلقائية لكل مريض' },
      { en: 'staff convenience never justifies infection risk of catheter', ar: 'راحة الطاقم لا تبرر أبدا خطر عدوى القسطرة البولية' },
      { en: 'confusion alone needs cause assessment and toileting support', ar: 'التشوش وحده يحتاج تقييم سبب ودعم مرحاض منتظم للمريض' },
    ],
  },
  'q-L05-018-04': {
    vignette: { en: 'Catheter bag found resting on bed beside sleeping patient.', ar: 'كيس قسطرة وجد مستقرا على السرير بجوار مريض نائم.' },
    optionRationales: [
      { en: 'above bladder causes backflow toward bladder and infection', ar: 'فوق المثانة يسبب ارتجاعا نحو المثانة وخطر عدوى بولية' },
      { en: 'Correct — below bladder and off floor allows gravity drainage', ar: 'صحيح — أسفل المثانة وبعيد عن الأرض يسمح بتصريف الجاذبية الآمن' },
      { en: 'floor placement contaminates bag and drainage outlet surfaces', ar: 'وضعه على الأرض يلوث الكيس وأسطح مخرج التصريف الخارجي' },
      { en: 'on bed beside patient risks backflow and kinking', ar: 'على السرير بجوار المريض يخاطر بالارتجاع وانثناء الأنبوب' },
    ],
  },
  'q-L05-018-05': {
    vignette: { en: 'Confused patient repeatedly pulls out urinary catheter during night.', ar: 'مريض مشوش يسحب قسطرة البول مرارا أثناء الليل بالعنبر.' },
    optionRationales: [
      { en: 'restraint increases distress, injury and delirium risk greatly', ar: 'التقييد يزيد الضيق والإصابة وخطر الهذيان بشكل كبير جدا' },
      { en: 'repeated reinsertion without review multiplies trauma and infection', ar: 'إعادة إدخال متكررة دون مراجعة تضاعف الصدمة والعدوى البولية' },
      { en: 'Correct — assess continuing need and consider safer alternatives first', ar: 'صحيح — قيم الحاجة المستمرة وفكر ببدائل أكثر أمانا أولا للمريض' },
      { en: 'firmer tape does not solve need or confusion cause', ar: 'شريط أقوى لا يحل الحاجة ولا سبب تشوش المريض' },
    ],
  },
  'q-L05-018-06': {
    vignette: { en: 'Patient wets bed then walks alone toward dark bathroom.', ar: 'مريض يبلل السرير ثم يمشي وحده نحو حمام مظلم ليلا.' },
    optionRationales: [
      { en: 'evening fluid restriction concentrates urine and risks dehydration', ar: 'تقييد سوائل المساء يركز البول ويخاطر بجفاف المريض ليلا' },
      { en: 'pad and leaving alone ignores fall risk en route', ar: 'حفاض وتركه وحده يتجاهل خطر سقوطه في الطريق للحمام' },
      { en: 'overnight catheter adds infection without addressing mobility safety', ar: 'قسطرة ليلية تضيف عدوى دون معالجة سلامة الحركة والتنقل' },
      { en: 'Correct — commode before sleep, night light, clear path, quick bell response', ar: 'صحيح — مرحاض قبل النوم وضوء ليلي وطريق واضح واستجابة سريعة للجرس' },
    ],
  },
  'q-L05-018-07': {
    vignette: { en: 'Patient has suprapubic discomfort and no urine for hours.', ar: 'مريض لديه انزعاج فوق العانة ولا بول منذ ساعات طويلة.' },
    optionRationales: [
      { en: 'Correct — suspected retention with discomfort needs bladder scan assessment', ar: 'صحيح — اشتباه احتباس مع انزعاج يحتاج تقييم مسح مثانة فوري' },
      { en: 'normal output gives no reason to scan bladder', ar: 'نتاج طبيعي لا يعطي سببا لمسح مثانة المريض الآن' },
      { en: 'asking for water alone is not retention evidence', ar: 'طلب الماء وحده ليس دليلا على احتباس بول بالمثانة' },
      { en: 'healed wound does not indicate bladder scanning need', ar: 'جرح ملتئم لا يشير لحاجة مسح مثانة المريض حاليا' },
    ],
  },
  'q-L05-018-08': {
    vignette: { en: 'Family suggests withholding drinks to stop night-time bed wetting.', ar: 'أسرة تقترح منع المشروبات لوقف تبليل السرير أثناء الليل.' },
    optionRationales: [
      { en: 'restriction does not increase output; it concentrates urine', ar: 'التقييد لا يزيد النتاج بل يركز بول المريض أكثر' },
      { en: 'Correct — concentrated urine irritates bladder and dehydration causes harm', ar: 'صحيح — بول مركز يهيج المثانة والجفاف يسبب ضررا عاما للمريض' },
      { en: 'constipation may worsen but is not only harm', ar: 'الإمساك قد يسوء لكنه ليس الضرر الوحيد من التقييد' },
      { en: 'restriction clearly affects urine concentration, urgency and hydration', ar: 'التقييد يؤثر بوضوح بتركيز البول والإلحاح وترطيب الجسم' },
    ],
  },
  'q-L05-018-09': {
    vignette: { en: 'Incontinent patient perineal skin red after prolonged pad use.', ar: 'جلد عجان مريض سلس أحمر بعد استخدام حفاض طويل الأمد.' },
    optionRationales: [
      { en: 'pad changed once per shift leaves moisture against skin', ar: 'حفاض يغير مرة بالوردية يترك رطوبة ملامسة لجلد المريض' },
      { en: 'frequent soap washing strips skin and worsens irritation', ar: 'غسل متكرر بالصابون يجرد الجلد ويزيد تهيجه واحمراره أكثر' },
      { en: 'Correct — frequent checks, gentle cleansing and barrier cream protect skin', ar: 'صحيح — فحص متكرر وتنظيف لطيف وكريم حاجز يحمي جلد المريض' },
      { en: 'fluid restriction harms hydration without protecting perineal skin', ar: 'تقييد السوائل يضر الترطيب دون حماية جلد العجان المتضرر' },
    ],
  },
  'q-L05-018-10': {
    vignette: { en: 'Spinal injury patient cannot feel bladder filling during rehabilitation.', ar: 'مريض إصابة عمود فقري لا يشعر بامتلاء المثانة أثناء التأهيل.' },
    optionRationales: [
      { en: 'lifelong indwelling catheter without review invites infection complications', ar: 'قسطرة دائمة مدى الحياة دون مراجعة تدعو لمضاعفات عدوى' },
      { en: 'waiting for sensation fails when sensation is absent', ar: 'انتظار الإحساس يفشل عندما يكون الإحساس غائبا تماما بالمثانة' },
      { en: 'fluid restriction risks dehydration and concentrated urine harm', ar: 'تقييد السوائل يخاطر بالجفاف وضرر بول مركز على المثانة' },
      { en: 'Correct — structured programme with scanning and prescribed intermittent catheterisation', ar: 'صحيح — برنامج منظم مع مسح وقسطرة متقطعة موصوفة حسب خطة المريض' },
    ],
  },
  'q-L05-018-11': {
    vignette: { en: 'Older patient suddenly incontinent and confused within one day.', ar: 'مريض مسن أصبح سلسا ومشوشا فجأة خلال يوم واحد فقط.' },
    optionRationales: [
      { en: 'Correct — screen infection, constipation, retention and drugs, then escalate', ar: 'صحيح — افحص عدوى وإمساكا واحتباسا وأدوية ثم صعد الحالة للفريق' },
      { en: 'accepting as ageing misses delirium and reversible causes', ar: 'قبوله كشيخوخة يفوت هذيانا وأسبابا قابلة للعكس والعلاج' },
      { en: 'immediate catheterisation may worsen delirium and infection risk', ar: 'قسطرة فورية قد تزيد الهذيان وخطر عدوى المسالك البولية' },
      { en: 'fluid restriction worsens dehydration and confusion in delirium', ar: 'تقييد السوائل يزيد الجفاف والتشوش في حالة الهذيان الحاد' },
    ],
  },
  'q-L05-018-12': {
    vignette: { en: 'Hip replacement patient needs toilet while observing movement precautions.', ar: 'مريض استبدال ورك يحتاج مرحاضا مع مراعاة احتياطات الحركة الجراحية.' },
    optionRationales: [
      { en: 'pad and bed rest decondition patient and threaten skin', ar: 'حفاض وراحة سرير يضعفان المريض ويهددان سلامة جلده تدريجيا' },
      { en: 'Correct — scheduled assisted toileting, commode nearby and hip precautions respected', ar: 'صحيح — مرحاض مجدول بمساعدة ومرحاض متنقل قريب واحتياطات ورك محترمة' },
      { en: 'catheter until discharge adds infection and delays mobility', ar: 'قسطرة حتى الخروج تضيف عدوى وتؤخر حركة المريض واستقلاله' },
      { en: 'night fluid restriction risks dehydration and concentrated urine', ar: 'تقييد سوائل الليل يخاطر بالجفاف وبول مركز مهيج للمثانة' },
    ],
  },
  // quiz-NV-L05-019 — Positioning for Breathing and Drainage — Practice Questions
  'q-L05-019-01': {
    vignette: { en: 'Breathless patient leans forward sitting on edge of bed.', ar: 'مريض ضيق نفس يميل للأمام جالسا على حافة السرير.' },
    optionRationales: [
      { en: 'blood pressure change is not main breathing benefit', ar: 'تغير ضغط الدم ليس فائدة التنفس الرئيسية للجلوس منتصبا' },
      { en: 'vomiting prevention is not why upright posture helps', ar: 'منع القيء ليس سبب مساعدة الوضع المنتصب على التنفس' },
      { en: 'heart rate slowing is not primary mechanism described', ar: 'إبطاء ضربات القلب ليس الآلية الأساسية الموصوفة للوضع المنتصب' },
      { en: 'Correct — upright posture increases lung volume and reduces breathing work', ar: 'صحيح — وضع منتصب يزيد حجم الرئة ويقلل جهد التنفس المبذول' },
    ],
  },
  'q-L05-019-02': {
    vignette: { en: 'Patient with right pneumonia breathless when lying flat supine.', ar: 'مريض التهاب رئة أيمن ضيق نفس عند الاستلقاء مسطحا على ظهره.' },
    optionRationales: [
      { en: 'Correct — left side down perfuses better-ventilated unaffected lung preferentially', ar: 'صحيح — الجانب الأيسر أسفل يروي رئة سليمة أفضل تهوية تفضيليا' },
      { en: 'right side down sends blood to poorly ventilated lung', ar: 'الجانب الأيمن أسفل يرسل دما لرئة ضعيفة التهوية المصابة' },
      { en: 'flat supine reduces lung expansion and worsens breathlessness', ar: 'استلقاء مسطح يقلل توسع الرئة ويزيد ضيق نفس المريض' },
      { en: 'head-down position increases breathlessness and aspiration risk greatly', ar: 'وضع رأس لأسفل يزيد ضيق النفس وخطر الشفط كثيرا' },
    ],
  },
  'q-L05-019-03': {
    vignette: { en: 'Physiotherapist tilts patient to drain lower lobe secretions effectively.', ar: 'أخصائي علاج طبيعي يميل مريض لتصريف إفرازات فص سفلي بفعالية.' },
    optionRationales: [
      { en: 'chest pressure alone is not postural drainage mechanism', ar: 'ضغط الصدر وحده ليس آلية تصريف وضعي للإفرازات الرئوية' },
      { en: 'Correct — gravity moves secretions toward larger airways for clearance', ar: 'صحيح — الجاذبية تحرك الإفرازات نحو مجار هوائية أكبر لتصفيتها' },
      { en: 'cold air does not drain lobe secretions by gravity', ar: 'هواء بارد لا يصرف إفرازات فص بالجاذبية نحو الخارج' },
      { en: 'suction alone cannot reach peripheral lobe secretions directly', ar: 'شفط وحده لا يصل لإفرازات فص طرفية مباشرة داخل الرئة' },
    ],
  },
  'q-L05-019-04': {
    vignette: { en: 'Head injury patient with raised intracranial pressure needs clearance.', ar: 'مريض إصابة رأس بضغط داخل جمجمة مرتفع يحتاج تصفية مجرى هواء.' },
    optionRationales: [
      { en: 'cough alone does not forbid carefully chosen positions', ar: 'سعال وحده لا يمنع أوضاعا مختارة بعناية لتصفية الإفرازات' },
      { en: 'common cold alone is not head-down contraindication listed', ar: 'نزلة برد وحدها ليست مانع وضع رأس لأسفل المذكور' },
      { en: 'Correct — head-down raises intracranial pressure and aspiration risk further', ar: 'صحيح — رأس لأسفل يرفع ضغط داخل الجمجمة وخطر الشفط أكثر' },
      { en: 'healed fracture does not affect intracranial pressure positioning', ar: 'كسر ملتئم لا يؤثر بوضعية ضغط داخل جمجمة المريض' },
    ],
  },
  'q-L05-019-05': {
    vignette: { en: 'Patient dizzy and pale during tilted postural drainage session.', ar: 'مريض دائخ وشاحب أثناء جلسة تصريف وضعي مائلة بالسرير.' },
    optionRationales: [
      { en: 'continuing full session risks fainting, vomiting and aspiration', ar: 'متابعة جلسة كاملة تخاطر بالإغماء والقيء وشفط محتويات المعدة' },
      { en: 'increasing tilt worsens dizziness and poor tolerance signs', ar: 'زيادة الميل تزيد الدوار وعلامات عدم تحمل الوضعية الحالية' },
      { en: 'water while tilted risks aspiration and delays stopping', ar: 'ماء أثناء الميل يخاطر بالشفط ويؤخر إيقاف الوضعية الضارة' },
      { en: 'Correct — stop position, sit patient up and reassess tolerance', ar: 'صحيح — أوقف الوضعية وأجلس المريض وأعد تقييم تحمله وحالته' },
    ],
  },
  'q-L05-019-06': {
    vignette: { en: 'Nurse schedules drainage around meals and physiotherapy clearance session.', ar: 'ممرضة تجدول التصريف حول الوجبات وجلسة تصفية العلاج الطبيعي.' },
    optionRationales: [
      { en: 'Correct — before meals reduces vomiting and precedes physiotherapy clearance', ar: 'صحيح — قبل الوجبات يقلل القيء ويسبق تصفية العلاج الطبيعي للإفرازات' },
      { en: 'immediately after large meal provokes reflux and vomiting', ar: 'بعد وجبة كبيرة مباشرة يثير ارتجاعا وقيئا أثناء الميل' },
      { en: 'night session disturbs sleep and lacks supervision support', ar: 'جلسة ليلية تزعج النوم وتفتقد دعم إشراف كاف للمريض' },
      { en: 'waiting for request misses planned secretion clearance benefit', ar: 'انتظار الطلب يفوت فائدة تصفية إفرازات مخططة بانتظام للمريض' },
    ],
  },
  'q-L05-019-07': {
    vignette: { en: 'After positioning, nurse checks saturation and breathing effort carefully.', ar: 'بعد الوضعية تفحص الممرضة التشبع وجهد التنفس بعناية شديدة.' },
    optionRationales: [
      { en: 'sleep may mean exhaustion, not improved oxygenation necessarily', ar: 'نوم قد يعني إرهاقا لا تحسن أكسجة بالضرورة لدى المريض' },
      { en: 'Correct — improved saturation and easier breathing show session helped', ar: 'صحيح — تحسن تشبع وسهولة تنفس يظهران نجاح الجلسة الوضعية للمريض' },
      { en: 'completed chart documents care but not physiological benefit', ar: 'مخطط مكتمل يوثق رعاية لا فائدة فسيولوجية للمريض التنفسية' },
      { en: 'holding position full time despite distress is not success', ar: 'حمل وضعية وقتا كاملا رغم ضيق ليس نجاحا علاجيا' },
    ],
  },
  'q-L05-019-08': {
    vignette: { en: 'Nurse records which side improved saturation during drainage session.', ar: 'ممرضة تسجل أي جانب حسن التشبع أثناء جلسة التصريف الوضعي.' },
    optionRationales: [
      { en: 'billing is not clinical purpose of position recording', ar: 'فوترة ليست غرضا سريريا لتسجيل وضعية مريض بالتصريف' },
      { en: 'position note supplements, never replaces, observation chart entries', ar: 'ملاحظة وضعية تكمل لا تستبدل أبدا مدخلات مخطط الملاحظة' },
      { en: 'Correct — record guides next session toward position that worked', ar: 'صحيح — سجل يوجه جلسة تالية نحو وضعية نجحت مع المريض' },
      { en: 'cooperation proof is less important than response data', ar: 'إثبات تعاون أقل أهمية من بيانات استجابة المريض للوضعية' },
    ],
  },
  'q-L05-019-09': {
    vignette: { en: 'Orthopnoeic patient cannot tolerate flat postural drainage position today.', ar: 'مريض لا يتحمل الاستلقاء لا يستطيع وضع تصريف مسطح اليوم.' },
    optionRationales: [
      { en: 'abandoning permanently loses secretion clearance options for patient', ar: 'تخلي نهائي يفقد خيارات تصفية إفرازات لمريض يحتاجها يوميا' },
      { en: 'forcing flat position worsens breathlessness and distress severely', ar: 'فرض وضع مسطح يزيد ضيق نفس وضيق مريض بشدة' },
      { en: 'suction only cannot clear peripheral secretions as effectively', ar: 'شفط وحده لا يصفي إفرازات طرفية بفعالية مماثلة للتصريف' },
      { en: 'Correct — modified tolerated position plus other clearance techniques helps', ar: 'صحيح — وضع معدل محتمل مع تقنيات تصفية أخرى يساعد المريض' },
    ],
  },
  'q-L05-019-10': {
    vignette: { en: 'Recent eye surgery patient has thick retained airway secretions.', ar: 'مريض جراحة عين حديثة لديه إفرازات مجرى هواء سميكة محتبسة.' },
    optionRationales: [
      { en: 'Correct — avoid head-down; use huffing and supported coughing alternatives', ar: 'صحيح — تجنب رأس لأسفل واستخدم نفخا وسعالا مدعوما بدائل آمنة' },
      { en: 'full head-down drainage raises ocular pressure at surgical site', ar: 'تصريف كامل رأس لأسفل يرفع ضغط عين بموضع الجراحة' },
      { en: 'hourly suction is traumatic and not first alternative', ar: 'شفط ساعي مؤلم وليس بديلا أول لتصفية إفرازات المريض' },
      { en: 'withholding all clearance risks retention, infection and atelectasis', ar: 'حجب كل تصفية يخاطر باحتباس وعدوى وانخماص رئة المريض' },
    ],
  },
  'q-L05-019-11': {
    vignette: { en: 'Ventilated patient saturation rises markedly after prone positioning turn.', ar: 'مريض منفس يرتفع تشبعه بوضوح بعد قلب وضعية الانبطاح العلاجية.' },
    optionRationales: [
      { en: 'returning supine immediately loses demonstrated oxygenation benefit gained', ar: 'عودة استلقاء فورا تفقد فائدة أكسجة مثبتة اكتسبها المريض' },
      { en: 'Correct — maintain position with planned checks, document response and duration', ar: 'صحيح — حافظ وضعية بفحوص مخططة ووثق استجابة ومدة بقاء المريض' },
      { en: 'unmonitored prone patient risks tube, line and pressure harm', ar: 'مريض منبطح بلا مراقبة يخاطر بأنبوب وخط وضرر ضغط' },
      { en: 'stopping sedation is unrelated and may cause distress', ar: 'إيقاف تهدئة غير مرتبط وقد يسبب ضيقا شديدا للمريض' },
    ],
  },
  'q-L05-019-12': {
    vignette: { en: 'Frail older patient needs gentle airway clearance without exhaustion.', ar: 'مريض مسن واهن يحتاج تصفية مجرى هواء لطيفة دون إرهاق.' },
    optionRationales: [
      { en: 'long head-down sessions risk reflux, dizziness and exhaustion', ar: 'جلسات رأس لأسفل طويلة تخاطر بارتجاع ودوار وإرهاق مريض' },
      { en: 'fixed-schedule suction traumatises airway without assessing need', ar: 'شفط بجدول ثابت يؤذي مجرى هواء دون تقييم حاجة' },
      { en: 'Correct — short modified drainage, huffing, hydration and reassessment together', ar: 'صحيح — تصريف معدل قصير ونفخ وترطيب وإعادة تقييم معا بأمان' },
      { en: 'nebulised saline without assessment may provoke coughing distress', ar: 'محلول ملحي مرذذ دون تقييم قد يثير سعالا وضيقا للمريض' },
    ],
  },
  // quiz-NV-L05-020 — Preventing Falls During Daily Care — Practice Questions
  'q-L05-020-01': {
    vignette: { en: 'Patient rings bell urgently needing toilet during night shift.', ar: 'مريض يرن الجرس عاجلا يحتاج مرحاضا أثناء وردية الليل بالعنبر.' },
    optionRationales: [
      { en: 'Correct — toilet need drives most unassisted rising and falls', ar: 'صحيح — حاجة مرحاض تدفع معظم نهوض غير مساعد وسقوط مرضى' },
      { en: 'wanting to read rarely causes urgent unassisted rising', ar: 'رغبة قراءة نادرا تسبب نهوضا عاجلا غير مساعد ليلا' },
      { en: 'looking for nurse is less common than toileting', ar: 'بحث عن ممرضة أقل شيوعا من حاجة الذهاب للمرحاض' },
      { en: 'feeling cold seldom explains sudden unassisted bed exit', ar: 'شعور برد نادرا يفسر خروج سرير مفاجئا غير مساعد' },
    ],
  },
  'q-L05-020-02': {
    vignette: { en: 'Wet floor remains beside bed after patient bed bath.', ar: 'أرضية مبللة تبقى بجوار سرير بعد حمام سرير مريض.' },
    optionRationales: [
      { en: 'warning sign labels hazard but patient may still slip', ar: 'علامة تحذير تصف خطرا لكن مريض قد ينزلق رغمها' },
      { en: 'Correct — dry floor immediately to remove slipping hazard completely', ar: 'صحيح — جفف أرضية فورا لإزالة خطر انزلاق مريض تماما من المكان' },
      { en: 'moving patient is disruptive and floor remains hazardous', ar: 'نقل مريض مزعج وأرضية تبقى خطرة على شخص آخر' },
      { en: 'waiting for housekeeping leaves hazard during vulnerable period', ar: 'انتظار عمال نظافة يترك خطرا خلال فترة ضعف المريض' },
    ],
  },
  'q-L05-020-03': {
    vignette: { en: 'Nurse prepares bed area before leaving unsteady patient alone.', ar: 'ممرضة تجهز منطقة سرير قبل ترك مريض غير ثابت وحده.' },
    optionRationales: [
      { en: 'wall behind bed requires stretching and turning unsafely', ar: 'حائط خلف سرير يتطلب تمددا واستدارة غير آمنة للمريض' },
      { en: 'floor bell cannot be reached from bed safely', ar: 'جرس أرضية لا يمكن الوصول إليه من سرير بأمان' },
      { en: 'Correct — bell within reach without stretching enables calling help', ar: 'صحيح — جرس بمتناول يد دون تمدد يمكن طلب مساعدة بسرعة' },
      { en: 'nurses station bell is useless to patient in bed', ar: 'جرس محطة تمريض عديم فائدة لمريض مستلق بسريره وحده' },
    ],
  },
  'q-L05-020-04': {
    vignette: { en: 'Unsteady patient asks nurse to leave bathroom for privacy.', ar: 'مريض غير ثابت يطلب ممرضة مغادرة حمام لأجل خصوصية شخصية.' },
    optionRationales: [
      { en: 'few minutes alone is enough time for serious fall', ar: 'دقائق قليلة وحده وقت كاف لسقوط خطير بالحمام المبلل' },
      { en: 'request for privacy needs negotiation, not unsafe abandonment', ar: 'طلب خصوصية يحتاج تفاوضا لا تركا غير آمن للمريض' },
      { en: 'busy ward does not remove bathroom fall risk', ar: 'عنبر مزدحم لا يزيل خطر سقوط حمام عن المريض' },
      { en: 'Correct — never leave patient needing help alone in bathroom', ar: 'صحيح — لا تترك أبدا مريضا يحتاج مساعدة وحده بالحمام المغلق' },
    ],
  },
  'q-L05-020-05': {
    vignette: { en: 'Patient with frame walks corridor toward bathroom after surgery.', ar: 'مريض بإطار مشي يسير بممر نحو حمام بعد جراحة حديثة.' },
    optionRationales: [
      { en: 'Correct — walk beside weaker side and stay for return journey', ar: 'صحيح — امش بجوار جانب أضعف وابق لرحلة عودة مريض للسرير' },
      { en: 'walking aid alone does not supervise new environment risks', ar: 'أداة مشي وحدها لا تراقب مخاطر بيئة جديدة على المريض' },
      { en: 'carrying frame removes support patient needs while walking', ar: 'حمل إطار يزيل دعما يحتاجه مريض أثناء مشيه للممر' },
      { en: 'delaying toilet may cause urgency, rushing and incontinence', ar: 'تأخير مرحاض قد يسبب إلحاحا واندفاعا وسلسا لدى المريض' },
    ],
  },
  'q-L05-020-06': {
    vignette: { en: 'Older patient wakes confused needing toilet in dark room.', ar: 'مريض مسن يستيقظ مشوشا يحتاج مرحاضا بغرفة مظلمة أثناء الليل.' },
    optionRationales: [
      { en: 'brighter corridor does not light bedside route itself', ar: 'ممر أكثر إضاءة لا ينير طريق جانب سرير نفسه' },
      { en: 'Correct — night light plus bedside commode shorten dark walk', ar: 'صحيح — ضوء ليلي مع مرحاض جانب سرير يقصران مشيا مظلما خطيرا' },
      { en: 'closed door increases isolation and delays staff hearing', ar: 'باب مغلق يزيد عزلة ويؤخر سماع طاقم نداء مريض' },
      { en: 'lowered rail alone does not guide or shorten route', ar: 'حاجز منخفض وحده لا يوجه طريقا ولا يقصره للمريض' },
    ],
  },
  'q-L05-020-07': {
    vignette: { en: 'Nurse finds patient sitting on floor beside hospital bed.', ar: 'ممرضة تجد مريضا جالسا على أرضية بجوار سرير مستشفى.' },
    optionRationales: [
      { en: 'lifting before assessment may worsen fracture or spinal injury', ar: 'رفع قبل تقييم قد يزيد كسرا أو إصابة عمود فقري' },
      { en: 'bed height check matters later, after patient assessment', ar: 'فحص ارتفاع سرير يهم لاحقا بعد تقييم حالة مريض' },
      { en: 'Correct — assess consciousness, injury and pain before moving patient', ar: 'صحيح — قيم وعيا وإصابة وألما قبل تحريك مريض من أرضية' },
      { en: 'family call follows assessment and urgent clinical help', ar: 'اتصال أسرة يتبع تقييما ومساعدة سريرية عاجلة للمريض الساقط' },
    ],
  },
  'q-L05-020-08': {
    vignette: { en: 'Ward manager reviews fall report for system learning themes.', ar: 'مدير عنبر يراجع تقرير سقوط لموضوعات تعلم نظام رعاية.' },
    optionRationales: [
      { en: 'incident report supplements clinical note, never replaces it', ar: 'تقرير حادث يكمل ملاحظة سريرية ولا يستبدلها أبدا بسجل مريض' },
      { en: 'blame assignment discourages reporting and system learning improvement', ar: 'إلقاء لوم يثبط إبلاغا وتحسين تعلم نظام الرعاية الصحية' },
      { en: 'reporting is required governance, not optional extra paperwork', ar: 'إبلاغ حوكمة مطلوبة ليست أوراقا إضافية اختيارية للطاقم التمريضي' },
      { en: 'Correct — report records system factors to prevent recurrence effectively', ar: 'صحيح — تقرير يسجل عوامل نظام لمنع تكرار سقوط مماثل بفعالية' },
    ],
  },
  'q-L05-020-09': {
    vignette: { en: 'Sedated patient wakes wanting toilet during dark night hours.', ar: 'مريض مهدأ يستيقظ يريد مرحاضا خلال ساعات ليل مظلمة بالعنبر.' },
    optionRationales: [
      { en: 'Correct — assist, check dizziness and consider bedside commode use', ar: 'صحيح — ساعد وافحص دوارا وفكر بمرحاض جانب سرير للمريض ليلا' },
      { en: 'waiting until morning causes distress, rushing or incontinence', ar: 'انتظار حتى صباح يسبب ضيقا واندفاعا أو سلسا للمريض' },
      { en: 'restraint increases agitation, injury and delirium risk substantially', ar: 'تقييد يزيد هياجا وإصابة وخطر هذيان بشكل كبير وملحوظ' },
      { en: 'walking alone under sedation risks serious night fall', ar: 'مشي وحده تحت تهدئة يخاطر بسقوط ليلي خطير على المريض' },
    ],
  },
  'q-L05-020-10': {
    vignette: { en: 'Bathroom fall patient cannot bear weight through painful hip.', ar: 'مريض سقوط حمام لا يحمل وزنا عبر ورك مؤلم بشدة.' },
    optionRationales: [
      { en: 'walking to bed may displace suspected hip fracture', ar: 'مشي لسرير قد يزيح كسر ورك مشتبه به ويزيد ألما' },
      { en: 'Correct — keep still, call help and escalate suspected fracture', ar: 'صحيح — ابق ثابتا واطلب مساعدة وصعد اشتباه كسر ورك للفريق' },
      { en: 'toilet sitting moves hip and delays fracture assessment', ar: 'جلوس مرحاض يحرك وركا ويؤخر تقييم كسر مشتبه به' },
      { en: 'ice and waiting may miss fracture needing urgent imaging', ar: 'ثلج وانتظار قد يفوت كسرا يحتاج تصويرا عاجلا وتقييم جراحة' },
    ],
  },
  'q-L05-020-11': {
    vignette: { en: 'Two night staff plan proactive rounds for high-risk bay.', ar: 'طاقم ليلي من اثنين يخطط جولات استباقية لعنبر عالي خطورة.' },
    optionRationales: [
      { en: 'asking patients to call fails when urgency overrides', ar: 'طلب مرضى الاتصال يفشل عندما يتغلب إلحاح مرحاض عليهم' },
      { en: 'hourly checks without toileting miss main fall trigger', ar: 'فحوص ساعية دون مرحاض تفوت محفز سقوط رئيسيا بالليل' },
      { en: 'Correct — proactive toileting, bedside commodes and bells within reach', ar: 'صحيح — مرحاض استباقي ومراحيض جانب سرير وأجراس بمتناول يد مرضى' },
      { en: 'keeping everyone in bed causes deconditioning and distress', ar: 'إبقاء الجميع بسرير يسبب ضعفا وضيقا ومخاطر أخرى صحية' },
    ],
  },
  'q-L05-020-12': {
    vignette: { en: 'Unsteady patient insists walking alone despite recent near fall.', ar: 'مريض غير ثابت يصر مشيا وحده رغم قرب سقوط حديث.' },
    optionRationales: [
      { en: 'forbidding walking entirely undermines autonomy and mobility recovery', ar: 'منع مشي تماما يقوض استقلالا وتعافي حركة مريض تدريجيا' },
      { en: 'restraint provokes struggle and increases injury risk greatly', ar: 'تقييد يثير صراعا ويزيد خطر إصابة مريض بشكل كبير' },
      { en: 'removing aid makes walking more dangerous, not safer', ar: 'إزالة أداة تجعل مشيا أخطر لا أكثر أمانا للمريض' },
      { en: 'Correct — negotiate supervised walk now, aid provided, route safe', ar: 'صحيح — تفاوض مشيا مراقبا الآن وأداة متوفرة وطريق آمن للمريض' },
    ],
  },
};
