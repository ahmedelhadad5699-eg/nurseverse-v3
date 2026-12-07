// Phase 15 deepening: the 12 shortest lessons in the whole catalog
// (360-369 English words of section body after Phase 14, measured
// across all 751 openable lessons) each gain one further section —
// assessment pearls, red flags, patient teaching and documentation.
// English first, Arabic underneath. Study material awaiting human
// clinical review — every section is draft. No invented doses,
// statistics or guideline thresholds; no question or answer is
// touched. Integration: merge PHASE15_DEEPENING into the enrichment
// overlay in index.ts, appending extraSections to each lesson.
import type { EnrichmentMap } from './types';

export const PHASE15_DEEPENING: EnrichmentMap = {
  'NV-L10-002': {
    extraSections: [
      {
        title: 'Taking a menstrual history and spotting red flags',
        titleAr: 'أخذ تاريخ الدورة الشهرية ورصد علامات الخطر',
        bodyEn: 'A good menstrual history is structured and unembarrassed: age at first period, usual cycle length and regularity, how many days bleeding lasts and how heavy it is, pain and what relieves it, bleeding between periods or after intercourse, last menstrual period, contraception, and any chance of pregnancy. Ask about associated symptoms — mood, breast tenderness, acne, hair growth, weight change, discharge or fever — because the pattern often points beyond the uterus to thyroid, prolactin or androgen problems. Normal variation is wide, especially in the first years after menarche and around the menopause, so reassure where the pattern fits. Escalate promptly for bleeding that soaks protection very quickly or causes dizziness and pallor, severe or one-sided pelvic pain, fever with pelvic pain or offensive discharge, bleeding after the menopause, or a missed period with pain or bleeding where pregnancy is possible. Document dates rather than impressions, teach the patient to track cycles in a diary or app, and explain which changes should bring her back sooner.',
        bodyAr: 'تاريخ الدورة الجيد منظم وبلا إحراج: عمر أول دورة، وطول الدورة المعتاد وانتظامها، وعدد أيام النزيف وغزارته، والألم وما يخففه، والنزيف بين الدورات أو بعد الجماع، وآخر دورة شهرية، ووسيلة منع الحمل، وأي احتمال للحمل. واسأل عن الأعراض المصاحبة — المزاج، وألم الثدي، وحب الشباب، ونمو الشعر، وتغير الوزن، والإفرازات أو الحمى — لأن النمط غالباً يشير إلى ما وراء الرحم كمشاكل الغدة الدرقية أو البرولاكتين أو الأندروجين. التباين الطبيعي واسع، خاصة في السنوات الأولى بعد أول دورة وحول انقطاع الطمث، فطمئن حيث يناسب النمط. وصعّد بسرعة عند نزيف يبلل الحماية بسرعة كبيرة أو يسبب دوخة وشحوباً، أو ألم حوض شديد أو أحادي الجانب، أو حمى مع ألم حوض أو إفرازات كريهة، أو نزيف بعد انقطاع الطمث، أو غياب دورة مع ألم أو نزيف حيث الحمل محتمل. وثّق التواريخ لا الانطباعات، وعلّم المريضة تتبع الدورات في مذكرة أو تطبيق، واشرح أي التغيرات تستدعي عودتها مبكراً.',
        keyPoints: [
          'Ask cycle length, regularity, heaviness, pain, intermenstrual bleeding and last period',
          'Associated symptoms often point to thyroid, prolactin or androgen causes',
          'Red flags: very heavy bleeding, severe pelvic pain, fever, postmenopausal bleeding',
          'Document dates and teach cycle tracking with clear return advice',
        ],
        keyPointsAr: [
          'اسأل عن طول الدورة وانتظامها وغزارتها والألم والنزيف بين الدورات وآخر دورة',
          'الأعراض المصاحبة غالباً تشير لأسباب درقية أو برولاكتين أو أندروجين',
          'علامات الخطر: نزيف غزير جداً، ألم حوض شديد، حمى، نزيف بعد انقطاع الطمث',
          'وثّق التواريخ وعلّم تتبع الدورة مع إرشادات عودة واضحة',
        ],
        draft: true,
      },
    ],
  },
  'NV-L05-033': {
    extraSections: [
      {
        title: 'Suctioning safely: before, during and after',
        titleAr: 'الشفط بأمان: قبل وأثناء وبعد',
        bodyEn: 'Suction only when there are signs secretions are present — audible gurgling, visible secretions, rising airway pressures, falling oxygen saturation or a patient unable to clear their own airway — not by the clock, because every pass can injure mucosa, provoke coughing, bronchospasm or arrhythmia and drop oxygen levels. Before starting, explain what you will do, position the patient upright if possible, check the suction unit and catheter size, and pre-oxygenate as local protocol directs. Use aseptic technique, insert the catheter gently without suction, then apply suction only while withdrawing with a rotating motion, keeping each pass brief and allowing recovery and re-oxygenation between passes. Watch the patient, not just the tubing: colour, breathing, saturation, heart rate and distress all tell you when to stop. Afterwards reassess breath sounds and saturation, note the amount, colour and consistency of secretions, and document the indication, the patient response and any complication. Blood-stained secretions, persistent desaturation or new wheeze mean stop, oxygenate and escalate.',
        bodyAr: 'اشفط فقط عند وجود علامات على الإفرازات — غرغرة مسموعة، أو إفرازات ظاهرة، أو ارتفاع ضغوط مجرى الهواء، أو هبوط تشبع الأكسجين، أو مريض عاجز عن تنظيف مجراه الهوائي — لا بحسب الساعة، لأن كل مرة قد تجرح الغشاء المخاطي وتثير السعال أو تشنج الشعب أو اضطراب النظم وتهبط الأكسجين. قبل البدء اشرح ما ستفعله، وضع المريض منتصباً إن أمكن، وافحص جهاز الشفط ومقاس القسطرة، وأعطِ أكسجيناً مسبقاً كما يوجه البروتوكول المحلي. استخدم تقنية معقمة، وأدخل القسطرة بلطف دون شفط، ثم اشفط فقط أثناء السحب بحركة دائرية، واجعل كل مرة قصيرة واسمح بالتعافي وإعادة الأكسجة بين المرات. راقب المريض لا الأنبوب فقط: اللون والتنفس والتشبع ونبض القلب والضيق كلها تخبرك متى تتوقف. وبعدها أعد تقييم أصوات التنفس والتشبع، ولاحظ كمية الإفرازات ولونها وقوامها، ووثّق الداعي واستجابة المريض وأي مضاعفة. الإفرازات المدممة أو هبوط التشبع المستمر أو صفير جديد تعني التوقف والأكسجة والتصعيد.',
        keyPoints: [
          'Suction on signs of secretions, never by routine timetable',
          'Explain, position upright, check equipment, pre-oxygenate per protocol',
          'Aseptic technique; suction only on withdrawal, brief passes, recovery between',
          'Reassess and document amount, colour, consistency and patient response',
        ],
        keyPointsAr: [
          'اشفط عند علامات الإفرازات، لا بجدول روتيني أبداً',
          'اشرح، وضع المريض منتصباً، افحص المعدات، وأعطِ أكسجيناً مسبقاً حسب البروتوكول',
          'تقنية معقمة؛ الشفط عند السحب فقط، مرات قصيرة وتعافٍ بينها',
          'أعد التقييم ووثّق الكمية واللون والقوام واستجابة المريض',
        ],
        draft: true,
      },
    ],
  },
  'NV-L06-008': {
    extraSections: [
      {
        title: 'Polypharmacy reviews: the nurse role in spotting harm',
        titleAr: 'مراجعات تعدد الأدوية: دور الممرض في رصد الضرر',
        bodyEn: 'Polypharmacy harm rarely announces itself as a drug problem: it looks like falls, confusion, constipation, dry mouth, urinary retention, bleeding or a patient who is simply "not themselves". Nurses are well placed to spot it because they see the patient across the whole day. Keep an accurate medicines list including over-the-counter products, herbal remedies, eye drops, patches and inhalers, and ask what the patient actually takes rather than what the chart says — adherence gaps and duplicated classes hide there. Watch especially for combinations that add sedation, lower blood pressure on standing, thin the blood, or burden the kidneys, and for the prescribing cascade where a new drug treats the side effect of another. Report new symptoms with a medicines timeline, check lying and standing blood pressure where dizziness is reported, and never stop long-term medicines abruptly without prescriber direction. Teach patients to carry an up-to-date list, use one pharmacy where possible, and ask before adding anything new — including supplements that feel harmless.',
        bodyAr: 'ضرر تعدد الأدوية نادراً ما يعلن نفسه كمشكلة دوائية: يبدو كسقوط أو ارتباك أو إمساك أو جفاف فم أو احتباس بول أو نزيف أو مريض «ليس على طبيعته» ببساطة. الممرضون في موقع جيد لرصده لأنهم يرون المريض طوال اليوم. احتفظ بقائمة أدوية دقيقة تشمل منتجات دون وصفة والأعشاب وقطرات العين واللصقات والبخاخات، واسأل عما يتناوله المريض فعلاً لا ما يقوله السجل — فجوات الالتزام وتكرار الفئات تختبئ هناك. راقب خاصة التوليفات التي تضيف التهدئة أو تخفض الضغط عند الوقوف أو تسيّل الدم أو ترهق الكلى، وسلسلة الوصف حيث يعالج دواء جديد أثراً جانبياً لآخر. أبلغ عن الأعراض الجديدة مع خط زمني للأدوية، وقِس الضغط راقداً وواقفاً حيث تُبلغ الدوخة، ولا توقف أدوية طويلة الأمد فجأة دون توجيه الواصف. وعلّم المرضى حمل قائمة محدثة، واستخدام صيدلية واحدة ما أمكن، والسؤال قبل إضافة أي شيء جديد — بما فيه المكملات التي تبدو غير ضارة.',
        keyPoints: [
          'Drug harm often looks like falls, confusion, constipation or bleeding',
          'Reconcile what the patient actually takes, including OTC and herbal products',
          'Watch sedative, blood-pressure, bleeding and kidney-burden combinations',
          'Report new symptoms with a medicines timeline; never stop abruptly alone',
        ],
        keyPointsAr: [
          'ضرر الأدوية غالباً يبدو كسقوط أو ارتباك أو إمساك أو نزيف',
          'طابق ما يتناوله المريض فعلاً، شاملاً منتجات دون وصفة والأعشاب',
          'راقب توليفات التهدئة والضغط والنزيف وإرهاق الكلى',
          'أبلغ عن الأعراض الجديدة مع خط زمني للأدوية؛ لا توقف فجأة وحدك',
        ],
        draft: true,
      },
    ],
  },
  'NV-L06-035': {
    extraSections: [
      {
        title: 'Teach-back and adherence: making medicine teaching stick',
        titleAr: 'التعليم بالإعادة والالتزام: جعل تعليم الأدوية يثبت',
        bodyEn: 'Patients forget most of what they are told at discharge, especially when they are tired, in pain or anxious, so medicine teaching must be checked, not assumed. Teach one medicine at a time in plain words: what it is for, when and how to take it, whether food matters, the common effects to expect, and the symptoms that mean seek advice. Then use teach-back — "I want to be sure I explained clearly; can you tell me in your own words how you will take this?" — and correct gaps kindly without blame. Explore barriers honestly: cost, swallowing difficulty, complicated timing, side effects, or simply not believing the medicine is needed. Practical aids help: a written list with morning and evening columns, linking doses to daily routines, pill organisers where safe, and involving family with the patient consent. Warn against sharing medicines, doubling missed doses without advice, and stopping treatment because symptoms improved. Document what was taught, who was present, and whether teach-back succeeded, so the next clinician knows what still needs reinforcement.',
        bodyAr: 'ينسى المرضى معظم ما يُقال لهم عند الخروج، خاصة وهم متعبون أو متألمون أو قلقون، لذا يجب التحقق من تعليم الأدوية لا افتراضه. علّم دواءً واحداً في كل مرة بكلمات بسيطة: ما الغرض منه، ومتى وكيف يُتناول، وما إذا كان الطعام مهماً، والآثار الشائعة المتوقعة، والأعراض التي تعني طلب المشورة. ثم استخدم التعليم بالإعادة — «أريد التأكد أني شرحت بوضوح؛ هل تخبرني بكلماتك كيف ستتناول هذا؟» — وصحح الفجوات بلطف دون لوم. واستكشف العوائق بصدق: التكلفة، أو صعوبة البلع، أو توقيت معقد، أو آثار جانبية، أو مجرد عدم الاقتناع بالحاجة للدواء. الوسائل العملية تساعد: قائمة مكتوبة بأعمدة صباح ومساء، وربط الجرعات بالروتين اليومي، ومنظمات الحبوب حيث آمن، وإشراك الأسرة بموافقة المريض. وحذّر من مشاركة الأدوية ومضاعفة الجرعات الفائتة دون مشورة وإيقاف العلاج لأن الأعراض تحسنت. ووثّق ما عُلّم ومن حضر وما إذا نجح التعليم بالإعادة، ليعرف السريري التالي ما يحتاج تعزيزاً بعد.',
        keyPoints: [
          'Teach one medicine at a time: purpose, timing, food, effects, warning symptoms',
          'Use teach-back and correct gaps without blame',
          'Ask about cost, swallowing, timing and belief barriers to adherence',
          'Document what was taught and whether teach-back succeeded',
        ],
        keyPointsAr: [
          'علّم دواءً واحداً كل مرة: الغرض والتوقيت والطعام والآثار وأعراض التحذير',
          'استخدم التعليم بالإعادة وصحح الفجوات دون لوم',
          'اسأل عن عوائق التكلفة والبلع والتوقيت والاقتناع أمام الالتزام',
          'وثّق ما عُلّم وما إذا نجح التعليم بالإعادة',
        ],
        draft: true,
      },
    ],
  },
  'NV-L08-020': {
    extraSections: [
      {
        title: 'Recognising the tiring patient and escalating early',
        titleAr: 'التعرف على المريض المنهك والتصعيد مبكراً',
        bodyEn: 'Respiratory failure is a clinical picture before it is a blood gas: rising respiratory rate, use of neck and abdominal muscles, inability to speak in full sentences, sweating, agitation or new drowsiness, and a saturation that needs ever more oxygen to hold. The most dangerous sign is the patient who was working hard and becomes quiet — exhaustion can look like improvement until the airway or breathing fails. Sit the patient upright, give oxygen titrated to the prescribed target range, keep continuous saturation and respiratory monitoring, and escalate early to senior and critical-care outreach rather than waiting for collapse. Prepare for arterial blood gas sampling as directed, keep the patient nil by mouth if consciousness is impaired or intubation is likely, and have suction and a bag-valve mask checked at the bedside. Reassess after every intervention and document rate, work of breathing, saturation with the oxygen device and flow, consciousness level and who was informed. Families often notice subtle change first — listen when they say the patient is different.',
        bodyAr: 'الفشل التنفسي صورة سريرية قبل أن يكون غازات دم: معدل تنفس متصاعد، واستخدام عضلات الرقبة والبطن، وعجز عن الكلام بجمل كاملة، وتعرق، وهياج أو نعاس جديد، وتشبع يحتاج أكسجيناً متزايداً للحفاظ عليه. أخطر علامة هي المريض الذي كان يبذل جهداً ثم يصبح صامتاً — الإنهاك قد يبدو تحسناً حتى يفشل مجرى الهواء أو التنفس. أجلس المريض منتصباً، وأعطِ أكسجيناً معايراً للنطاق المستهدف الموصوف، وأبقِ مراقبة مستمرة للتشبع والتنفس، وصعّد مبكراً للأقدم وفريق العناية الحرجة بدل انتظار الانهيار. وجهّز لأخذ غازات دم شريانية كما يُوجَّه، وأبقِ المريض صائماً إن كان الوعي مضطرباً أو التنبيب محتملاً، واجعل الشفط وقناع الصمام الكيسي مفحوصين بجانب السرير. أعد التقييم بعد كل تدخل ووثّق المعدل وجهد التنفس والتشبع مع جهاز الأكسجين وتدفقه ومستوى الوعي ومن أُبلغ. العائلات غالباً تلاحظ التغير الدقيق أولاً — استمع حين يقولون إن المريض مختلف.',
        keyPoints: [
          'Rising rate, accessory-muscle use and broken speech precede gas changes',
          'A hard-working patient who goes quiet may be exhausting, not improving',
          'Sit upright, titrate oxygen to target, monitor continuously, escalate early',
          'Document work of breathing and saturation with device and flow',
        ],
        keyPointsAr: [
          'تصاعد المعدل واستخدام العضلات المساعدة وتقطع الكلام تسبق تغيرات الغازات',
          'المريض المجتهد الذي يصمت قد يكون منهكاً لا متحسناً',
          'أجلسه منتصباً، عاير الأكسجين للهدف، راقب باستمرار، صعّد مبكراً',
          'وثّق جهد التنفس والتشبع مع الجهاز والتدفق',
        ],
        draft: true,
      },
    ],
  },
  'NV-L06-012': {
    extraSections: [
      {
        title: 'Opioid safety at the bedside: sedation, bowels and naloxone readiness',
        titleAr: 'سلامة الأفيونات بجانب السرير: التهدئة والأمعاء وجاهزية النالوكسون',
        bodyEn: 'Safe opioid care is monitoring, not just giving. Before each dose, assess pain, sedation level, respiratory rate and depth, blood pressure, and what else sedating the patient has had — other opioids, sleeping tablets, antihistamines or alcohol. A patient who is difficult to rouse, breathing slowly and shallowly, or snoring with pinpoint pupils is showing opioid excess until proven otherwise: stop further doses, stimulate, give oxygen, call for senior help and prepare naloxone as prescribed or per local protocol, remembering its effect may wear off before the opioid does. Prevent the predictable harms from the first dose: prescribe and give laxatives, encourage fluids and mobilisation, treat nausea, and warn about dizziness on standing. Reassess pain after the dose at the time the route should work, and document pain score, sedation, respiratory rate and effect. Teach patients never to share opioids, to store them away from children, and to seek help for unusual sleepiness — and plan tapering with the prescriber rather than stopping suddenly after regular use.',
        bodyAr: 'رعاية الأفيونات الآمنة مراقبة لا مجرد إعطاء. قبل كل جرعة قيّم الألم ومستوى التهدئة ومعدل التنفس وعمقه وضغط الدم وما تناوله المريض من مهدئات أخرى — أفيونات أخرى أو حبوب نوم أو مضادات هيستامين أو كحول. المريض صعب الإيقاظ أو بطيء التنفس سطحيه أو الشاخر بحدقتين دبوسيتين يُظهر زيادة أفيونات حتى يثبت العكس: أوقف جرعات أخرى، ونبّه، وأعطِ أكسجيناً، واطلب مساعدة الأقدم وجهّز النالوكسون كما وُصف أو حسب البروتوكول المحلي، متذكراً أن أثره قد ينتهي قبل الأفيون. وامنع الأضرار المتوقعة من أول جرعة: اصرف وأعطِ الملينات، وشجع السوائل والحركة، وعالج الغثيان، وحذّر من الدوخة عند الوقوف. أعد تقييم الألم بعد الجرعة في وقت عمل الطريق المتوقع، ووثّق درجة الألم والتهدئة ومعدل التنفس والأثر. وعلّم المرضى ألا يشاركوا الأفيونات أبداً، وأن يحفظوها بعيداً عن الأطفال، وأن يطلبوا المساعدة عند نعاس غير معتاد — وخطط للتقليل التدريجي مع الواصف بدل الإيقاف المفاجئ بعد استخدام منتظم.',
        keyPoints: [
          'Before each dose: pain, sedation, respiratory rate/depth, other sedatives',
          'Hard to rouse + slow shallow breathing = stop, oxygenate, escalate, naloxone ready',
          'Prevent constipation, nausea and postural dizziness from the first dose',
          'Reassess and document pain, sedation, respiration and effect',
        ],
        keyPointsAr: [
          'قبل كل جرعة: الألم والتهدئة ومعدل التنفس وعمقه والمهدئات الأخرى',
          'صعوبة إيقاظ + تنفس بطيء سطحي = توقف، أكسجة، تصعيد، نالوكسون جاهز',
          'امنع الإمساك والغثيان ودوخة الوقوف من أول جرعة',
          'أعد التقييم ووثّق الألم والتهدئة والتنفس والأثر',
        ],
        draft: true,
      },
    ],
  },
  'NV-L07-027': {
    extraSections: [
      {
        title: 'Daily weights, fluid balance and the breathless overloaded patient',
        titleAr: 'الأوزان اليومية وتوازن السوائل والمريض المثقل ضيق النفس',
        bodyEn: 'Fluid overload declares itself in trends: daily weight climbing, intake persistently above output, increasing ankle or sacral oedema, raised jugular venous pressure, crackles at the lung bases, and breathlessness that worsens lying flat. Weigh at the same time, on the same scales, in similar clothing, and keep a strict fluid-balance chart — a chart with missing drinks or unmeasured urine misleads everyone. Sit the breathless patient upright, give oxygen to the prescribed target, monitor saturation, respiratory rate and blood pressure, and escalate urgently for frothy sputum, severe breathlessness or falling saturation, which may mean pulmonary oedema. Review what is going in: IV fluids, medicines given in large volumes, oral supplements and salty food all count, and report them with the balance totals. Diuretics and fluid restriction are prescriber decisions; your contribution is accurate measurement, positioning, reassessment after treatment, and teaching the patient daily weights and which changes — rapid weight gain, tighter shoes, needing extra pillows — should prompt early contact.',
        bodyAr: 'يعلن فرط السوائل نفسه في الاتجاهات: وزن يومي متصاعد، ودخول يفوق الخروج باستمرار، ووذمة كاحل أو عجز متزايدة، وضغط وريدي وداجي مرتفع، وخراخر في قاعدتي الرئة، وضيق نفس يسوء عند الاستلقاء. زِن في الوقت نفسه وعلى الميزان نفسه وبملابس مشابهة، واحتفظ بجدول توازن سوائل صارم — الجدول بمشروبات ناقصة أو بول غير مقاس يضلل الجميع. أجلس المريض ضيق النفس منتصباً، وأعطِ أكسجيناً للهدف الموصوف، وراقب التشبع ومعدل التنفس وضغط الدم، وصعّد بعجلة عند بلغم رغوي أو ضيق نفس شديد أو هبوط تشبع، فقد يعني وذمة رئوية. راجع ما يدخل: السوائل الوريدية والأدوية بأحجام كبيرة والمكملات الفموية والطعام المالح كلها تُحسب، وأبلغ عنها مع مجاميع التوازن. مدرات البول وتقييد السوائل قرارات واصف؛ مساهمتك قياس دقيق ووضعية وإعادة تقييم بعد العلاج وتعليم المريض الأوزان اليومية وأي التغيرات — زيادة وزن سريعة، حذاء أضيق، حاجة لوسائد إضافية — تستدعي اتصالاً مبكراً.',
        keyPoints: [
          'Trends matter: daily weight, balance totals, oedema, JVP, crackles, orthopnoea',
          'Same time, same scales, similar clothing; strict intake and output charting',
          'Sit upright, oxygen to target, escalate frothy sputum or severe breathlessness',
          'Count IV fluids, drug volumes, supplements and salt in the review',
        ],
        keyPointsAr: [
          'الاتجاهات مهمة: الوزن اليومي ومجاميع التوازن والوذمة والضغط الوداجي والخراخر وضيق الاستلقاء',
          'الوقت نفسه والميزان نفسه وملابس مشابهة؛ تسجيل صارم للدخول والخروج',
          'أجلسه منتصباً، أكسجين للهدف، صعّد البلغم الرغوي أو ضيق النفس الشديد',
          'احسب السوائل الوريدية وأحجام الأدوية والمكملات والملح في المراجعة',
        ],
        draft: true,
      },
    ],
  },
  'NV-L08-027': {
    extraSections: [
      {
        title: 'Meningitis red flags, isolation and protecting contacts',
        titleAr: 'علامات خطر التهاب السحايا والعزل وحماية المخالطين',
        bodyEn: 'Meningitis can move from fever and headache to collapse within hours, so treat the combination seriously: fever, severe headache, neck stiffness, light sensitivity, vomiting, confusion or drowsiness, seizures, and in meningococcal disease a rash that does not fade under pressure. Infants may show only fever, irritability, poor feeding, a high-pitched cry or a bulging fontanelle, and older adults may present mainly with confusion. Do not wait for every sign. Start ABCDE, give oxygen to target, secure IV access, take bloods and cultures as directed without delaying prescribed antibiotics, and escalate to senior and critical care early. Nurse in isolation with droplet precautions as local policy directs, limit movement around the hospital, and list close contacts for the public-health team, who decide on preventive treatment — staff should not improvise it. Monitor consciousness, pupils, seizures, rash spread, urine output and perfusion closely, keep the room quiet and dim for photophobia, and document times of recognition, escalation and antibiotics, because in this illness the timeline is part of the treatment.',
        bodyAr: 'قد ينتقل التهاب السحايا من الحمى والصداع إلى الانهيار خلال ساعات، فتعامل مع التوليفة بجدية: حمى وصداع شديد وتيبس رقبة وحساسية ضوء وقيء وارتباك أو نعاس ونوبات، وفي مرض المكورات السحائية طفح لا يختفي تحت الضغط. الرضع قد يُظهرون فقط حمى وهياجاً وضعف رضاعة وبكاءً حاداً أو يافوخاً منتفخاً، وكبار السن قد يتقدمون أساساً بارتباك. لا تنتظر كل العلامات. ابدأ ABCDE، وأعطِ أكسجيناً للهدف، وأمّن منفذاً وريدياً، وخذ تحاليل ومزارع كما يُوجَّه دون تأخير المضادات الموصوفة، وصعّد للأقدم والعناية الحرجة مبكراً. مرّض في عزل باحتياطات قطيرات كما توجه السياسة المحلية، وحدّ من الحركة حول المستشفى، واذكر المخالطين المقربين لفريق الصحة العامة الذي يقرر العلاج الوقائي — لا يرتجله الفريق. راقب الوعي والحدقتين والنوبات وانتشار الطفح وخراج البول والتروية عن قرب، وأبقِ الغرفة هادئة وخافتة لحساسية الضوء، ووثّق أوقات التعرف والتصعيد والمضادات، لأن الخط الزمني في هذا المرض جزء من العلاج.',
        keyPoints: [
          'Fever + headache + neck stiffness/photophobia/rash: act, do not await every sign',
          'Infants and older adults present atypically — feeding, cry, fontanelle, confusion',
          'ABCDE, cultures without delaying antibiotics, early senior/critical-care escalation',
          'Droplet isolation, list close contacts for public health, document the timeline',
        ],
        keyPointsAr: [
          'حمى + صداع + تيبس رقبة/حساسية ضوء/طفح: تصرّف، لا تنتظر كل العلامات',
          'الرضع وكبار السن يتقدمون بشكل غير نمطي — رضاعة وبكاء ويافوخ وارتباك',
          'ABCDE، مزارع دون تأخير المضادات، تصعيد مبكر للأقدم/العناية الحرجة',
          'عزل قطيرات، اذكر المخالطين للصحة العامة، وثّق الخط الزمني',
        ],
        draft: true,
      },
    ],
  },
  'NV-L10-020': {
    extraSections: [
      {
        title: 'Recovery after caesarean birth: observations, mobilisation and warning signs',
        titleAr: 'التعافي بعد الولادة القيصرية: الملاحظات والحركة وعلامات التحذير',
        bodyEn: 'Post-caesarean care balances surgical recovery with new motherhood. Observe airway and breathing after anaesthesia, pulse, blood pressure, temperature, respiratory rate and pain, and check the wound dressing, lochia amount and character, uterine contraction and fundal height, urine output and catheter drainage, and leg movement and sensation as spinal anaesthesia wears off. Escalate for heavy or clotted bleeding, a soft poorly contracted uterus, rising pulse with falling blood pressure, wound oozing or separation, fever, foul lochia, calf pain or swelling, chest pain or breathlessness, or inability to pass urine after catheter removal. Support early mobilisation with help, leg exercises and prescribed thrombosis prevention, effective pain relief that still allows her to hold and feed her baby, and wound care teaching before discharge. Explain that lochia, afterpains and wound soreness are expected, how to lift and feed comfortably, and exactly which symptoms — heavy bleeding, fever, wound redness or discharge, leg or chest symptoms, or feeling very unwell — mean seek urgent help, day or night.',
        bodyAr: 'رعاية ما بعد القيصرية توازن بين التعافي الجراحي والأمومة الجديدة. راقب مجرى الهواء والتنفس بعد التخدير والنبض وضغط الدم والحرارة ومعدل التنفس والألم، وافحص ضمادة الجرح وكمية النفاس وطبيعته وانقباض الرحم وارتفاع قاعه وخراج البول وتصريف القسطرة وحركة الساقين وإحساسهما مع زوال التخدير النصفي. صعّد عند نزيف غزير أو متجلط، أو رحم لين ضعيف الانقباض، أو نبض متصاعد مع ضغط هابط، أو نضح جرح أو انفصاله، أو حمى، أو نفاس كريه، أو ألم ساق أو تورمها، أو ألم صدر أو ضيق نفس، أو عجز عن التبول بعد إزالة القسطرة. ادعم الحركة المبكرة بمساعدة وتمارين ساقين ووقاية تجلط موصوفة وتسكين ألم فعال يسمح لها بحمل طفلها وإرضاعه وتعليم العناية بالجرح قبل الخروج. اشرح أن النفاس وآلام ما بعد الولادة ووجع الجرح متوقعة، وكيف ترفع وترضع براحة، وأي الأعراض بالضبط — نزيف غزير، حمى، احمرار جرح أو إفرازه، أعراض ساق أو صدر، أو شعور بتوعك شديد — تعني طلب مساعدة عاجلة ليلاً أو نهاراً.',
        keyPoints: [
          'Observe vitals, wound, lochia, uterine contraction, urine output, leg recovery',
          'Escalate heavy bleeding, soft uterus, fever, calf or chest symptoms',
          'Early mobilisation, thrombosis prevention, pain relief that allows baby care',
          'Teach expected recovery versus urgent warning signs before discharge',
        ],
        keyPointsAr: [
          'راقب العلامات والجرح والنفاس وانقباض الرحم وخراج البول وتعافي الساقين',
          'صعّد النزيف الغزير والرحم اللين والحمى وأعراض الساق أو الصدر',
          'حركة مبكرة ووقاية تجلط وتسكين يسمح برعاية الطفل',
          'علّم التعافي المتوقع مقابل علامات التحذير العاجلة قبل الخروج',
        ],
        draft: true,
      },
    ],
  },
  'NV-L06-034': {
    extraSections: [
      {
        title: 'When an error happens: patient first, honesty and learning',
        titleAr: 'عند حدوث خطأ: المريض أولاً والصدق والتعلم',
        bodyEn: 'The minutes after a medication error decide both patient safety and professional integrity. First, assess and monitor the patient: what was given, how much, by what route, and what effects to expect; inform the prescriber and senior nurse immediately, follow their direction on observation, antidotes or blood tests, and keep checking until the risk window passes. Tell the patient honestly what happened, what it may mean and what you are doing about it, with an apology, as local duty-of-candour policy requires — concealment converts an error into a breach of trust. Document facts, not blame: drug, dose, route, time, observations, who was informed and the patient response. Report through the incident system the same shift, including near misses, because the report is how look-alike packaging, interrupted rounds and confusing charts get fixed for the next nurse. Then reflect with support rather than shame: most errors are system-shaped, and the professional response is openness, learning and changed practice — double-checks for high-alert medicines, no interruptions during preparation, and speaking up whenever something does not add up.',
        bodyAr: 'الدقائق بعد خطأ دوائي تقرر سلامة المريض والنزاهة المهنية معاً. أولاً قيّم المريض وراقبه: ما أُعطي وكم وبأي طريق وما الآثار المتوقعة؛ وأبلغ الواصف والممرض الأقدم فوراً، واتبع توجيههما بشأن الملاحظة أو الترياق أو تحاليل الدم، وواصل الفحص حتى تنقضي نافذة الخطر. أخبر المريض بصدق بما حدث وما قد يعنيه وما تفعله حياله، مع اعتذار، كما تتطلب سياسة واجب الصراحة المحلية — الإخفاء يحوّل الخطأ إلى خرق ثقة. وثّق الحقائق لا اللوم: الدواء والجرعة والطريق والوقت والملاحظات ومن أُبلغ واستجابة المريض. وبلّغ عبر نظام الحوادث في الوردية نفسها، شاملاً ما كاد يحدث، لأن البلاغ هو كيفية إصلاح العبوات المتشابهة والجولات المقاطعة والسجلات المربكة للممرض التالي. ثم تأمل بدعم لا بخجل: معظم الأخطاء مشكّلة نظامياً، والاستجابة المهنية انفتاح وتعلم وممارسة متغيرة — فحوص مزدوجة للأدوية عالية الخطورة، ولا مقاطعات أثناء التحضير، وتحدث كلما لم يستقم شيء.',
        keyPoints: [
          'Patient first: assess, monitor, inform prescriber and senior at once',
          'Honest disclosure with apology under duty-of-candour policy',
          'Document facts and report the incident, including near misses, same shift',
          'Learn from system causes; double-check high-alert medicines, avoid interruptions',
        ],
        keyPointsAr: [
          'المريض أولاً: قيّم وراقب وأبلغ الواصف والأقدم فوراً',
          'إفصاح صادق مع اعتذار بحسب سياسة واجب الصراحة',
          'وثّق الحقائق وبلّغ الحادث شاملاً ما كاد يحدث في الوردية نفسها',
          'تعلّم من أسباب النظام؛ فحص مزدوج للأدوية عالية الخطورة وتجنب المقاطعات',
        ],
        draft: true,
      },
    ],
  },
  'NV-L08-024': {
    extraSections: [
      {
        title: 'After a TIA: urgency, driving advice and secondary prevention teaching',
        titleAr: 'بعد النوبة الإقفارية العابرة: العجلة ونصيحة القيادة وتعليم الوقاية الثانوية',
        bodyEn: 'A transient ischaemic attack is a warning shot: symptoms resolve, but the risk of a completed stroke is highest in the following days, so resolved symptoms never mean resolved urgency. Record exactly what happened, when it started, how long it lasted, and which side and functions were affected, using BE-FAST language, and ensure same-day senior and stroke-service assessment as local pathway directs, with blood pressure, pulse rhythm, glucose and medicines reviewed. Teach the patient and family to call emergency services immediately if symptoms return, even briefly, and not to drive themselves to hospital. Driving and insurance rules after TIA vary by jurisdiction, so give the local written advice and document that it was given. Secondary prevention teaching covers prescribed antiplatelet or anticoagulant therapy and why it must not be stopped, blood-pressure and cholesterol management, diabetes control, smoking cessation support, activity, diet and alcohol — framed as stroke prevention, not blame. Check understanding with teach-back, arrange follow-up before discharge, and document the plan the patient is actually leaving with.',
        bodyAr: 'النوبة الإقفارية العابرة طلقة تحذير: الأعراض تزول، لكن خطر سكتة مكتملة أعلى في الأيام التالية، فزوال الأعراض لا يعني أبداً زوال العجلة. سجّل بالضبط ما حدث ومتى بدأ وكم دام وأي جانب ووظائف تأثرت، بلغة BE-FAST، وتأكد من تقييم الأقدم وخدمة السكتة في اليوم نفسه كما يوجه المسار المحلي، مع مراجعة ضغط الدم ونظم النبض والسكر والأدوية. علّم المريض والعائلة الاتصال بخدمات الطوارئ فوراً إن عادت الأعراض ولو لفترة قصيرة، وألا يقودوا بأنفسهم إلى المستشفى. قواعد القيادة والتأمين بعد النوبة تختلف بحسب المنطقة، فأعطِ النصيحة المحلية المكتوبة ووثّق أنها أُعطيت. تعليم الوقاية الثانوية يشمل علاج مضاد الصفائح أو مضاد التجلط الموصوف ولماذا يجب ألا يُوقف، والتعامل مع ضغط الدم والكوليسترول، وضبط السكري، ودعم الإقلاع عن التدخين، والنشاط والغذاء والكحول — مؤطراً كوقاية من السكتة لا لوماً. تحقق من الفهم بالتعليم بالإعادة، ورتّب المتابعة قبل الخروج، ووثّق الخطة التي يغادر بها المريض فعلاً.',
        keyPoints: [
          'Resolved symptoms, unresolved urgency: stroke risk is highest in following days',
          'Document onset, duration, side and functions in BE-FAST language',
          'Return symptoms mean emergency call at once; never drive yourself',
          'Teach secondary prevention and give local driving/insurance advice in writing',
        ],
        keyPointsAr: [
          'أعراض زائلة وعجلة باقية: خطر السكتة أعلى في الأيام التالية',
          'وثّق البداية والمدة والجانب والوظائف بلغة BE-FAST',
          'عودة الأعراض تعني اتصال طوارئ فوراً؛ لا تقُد بنفسك أبداً',
          'علّم الوقاية الثانوية وأعطِ نصيحة القيادة/التأمين المحلية مكتوبة',
        ],
        draft: true,
      },
    ],
  },
  'NV-L07-005': {
    extraSections: [
      {
        title: 'From screening score to a nutrition care plan',
        titleAr: 'من درجة الفحص إلى خطة رعاية غذائية',
        bodyEn: 'Screening only helps if it changes care. A MUST assessment combines body mass index, unplanned weight loss and acute disease effect; whatever the score, ask why this patient is not eating — pain, nausea, breathlessness, sore mouth or dentures, swallowing difficulty, depression, fasting for procedures, or food they cannot reach, open or recognise. Observe a meal rather than trusting the chart: position upright, dentures in, glasses on, tray within reach, help offered without taking over independence. Act on the score as local policy directs — food charts, prescribed supplements, dietitian referral, weighing schedule — and reassess on the planned date or sooner if condition changes. Watch for refeeding risk in patients who have eaten little for a long time and escalate before feeding is increased rapidly. Document weight, height, score, actions taken and the patient preferences and cultural or religious needs, and hand over nutrition risk at every transfer, because malnutrition is easily lost between teams while its consequences — poor healing, infection, falls, longer stay — are not.',
        bodyAr: 'الفحص يساعد فقط إن غيّر الرعاية. تقييم MUST يجمع مؤشر كتلة الجسم وفقدان الوزن غير المخطط وأثر المرض الحاد؛ ومهما كانت الدرجة اسأل لماذا لا يأكل هذا المريض — ألم أو غثيان أو ضيق نفس أو فم مؤلم أو أطقم أسنان أو صعوبة بلع أو اكتئاب أو صيام لإجراءات أو طعام لا يستطيع الوصول إليه أو فتحه أو التعرف عليه. راقب وجبة بدل الثقة بالسجل: وضعية منتصبة وأطقم مركبة ونظارة على العينين وصينية في المتناول ومساعدة معروضة دون سلب الاستقلال. تصرّف بحسب الدرجة كما توجه السياسة المحلية — جداول طعام ومكملات موصوفة وإحالة أخصائي تغذية وجدول وزن — وأعد التقييم في التاريخ المخطط أو مبكراً إن تغيرت الحالة. راقب خطر إعادة التغذية في مرضى أكلوا قليلاً لوقت طويل وصعّد قبل زيادة التغذية بسرعة. وثّق الوزن والطول والدرجة والإجراءات المتخذة وتفضيلات المريض واحتياجاته الثقافية أو الدينية، وسلّم خطر سوء التغذية عند كل نقل، لأنه يضيع بسهولة بين الفرق بينما عواقبه — ضعف الالتئام والعدوى والسقوط وإقامة أطول — لا تضيع.',
        keyPoints: [
          'MUST combines BMI, unplanned weight loss and acute disease effect',
          'Ask why the patient is not eating; observe a real meal',
          'Act on the score: food charts, supplements, dietitian, reweighing',
          'Watch refeeding risk and hand over nutrition risk at every transfer',
        ],
        keyPointsAr: [
          'MUST يجمع مؤشر الكتلة وفقدان الوزن غير المخطط وأثر المرض الحاد',
          'اسأل لماذا لا يأكل المريض؛ راقب وجبة حقيقية',
          'تصرّف بحسب الدرجة: جداول طعام ومكملات وأخصائي تغذية وإعادة وزن',
          'راقب خطر إعادة التغذية وسلّم خطر التغذية عند كل نقل',
        ],
        draft: true,
      },
    ],
  },
};
