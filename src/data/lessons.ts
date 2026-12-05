// NurseVerse V3 — lessons (Learning Path).
// English first, Arabic explanation under each section, matching the
// bilingual source files. The DKA lesson is built from the verified DKA
// nursing care plan (training case: glucose 486 mg/dL, pH 7.18, 6 NANDA
// diagnoses) and links to quiz set 'dka-distinctive-presentations'.
// Educational reference only: it does not replace physician orders or
// facility protocols.
import type { Lesson } from './types';

export const LESSONS: Lesson[] = [
  {
    id: 'found-01',
    level: 1,
    levelName: 'Foundations',
    unit: 'Nursing Foundations',
    title: 'Introduction to Nursing',
    subtitle: 'History, roles and professional standards',
    subtitleAr: 'تاريخ التمريض وأدواره ومعاييره المهنية',
    durationMin: 15,
    quizSetId: 'quiz-NV-L01-004',
    sections: [
      {
        title: 'What is nursing?',
        titleAr: 'ما هو التمريض؟',
        bodyEn:
          'Nursing is the protection, promotion and optimisation of health and abilities, the prevention of illness and injury, the alleviation of suffering through diagnosis and treatment of human responses, and advocacy in the care of individuals, families and communities. A nurse combines clinical skill, critical thinking and compassion — the science and the art of caring.',
        bodyAr:
          'التمريض هو حماية الصحة وتعزيزها وتحسين القدرات، والوقاية من المرض والإصابة، وتخفيف المعاناة من خلال تشخيص وعلاج الاستجابات البشرية، والدفاع عن المرضى وأسرهم ومجتمعاتهم. يجمع الممرض بين المهارة السريرية والتفكير الناقد والرحمة — علم فن الرعاية.',
        keyPoints: [
          'Nursing covers health promotion, illness prevention, care and advocacy',
          'It combines clinical science with critical thinking and compassion',
          'Nurses care for individuals, families and communities',
        ],
      },
      {
        title: 'Roles of the nurse',
        titleAr: 'أدوار الممرض',
        bodyEn:
          'A nurse is a caregiver, educator, advocate, communicator, coordinator and leader. At the bedside you assess, give medications, perform procedures and monitor responses. As an educator you teach patients and families. As an advocate you speak up when a patient cannot, and as a coordinator you keep the whole care team working together.',
        bodyAr:
          'الممرض مقدم رعاية ومعلّم ومدافع ومُتواصِل ومنسّق وقائد. بجانب سرير المريض يقيّم ويعطي الأدوية وينفذ الإجراءات ويراقب الاستجابة. وكمعلّم يثقّف المرضى والأسر، وكمدافع يتحدث باسم من لا يستطيع، وكمنسّق يجعل فريق الرعاية يعمل معاً.',
        keyPoints: [
          'Caregiver, educator, advocate, communicator, coordinator, leader',
          'Teaching patients and families is a core nursing role',
          'Advocacy means speaking up for patients who cannot speak for themselves',
        ],
      },
      {
        title: 'Professional standards and ethics',
        titleAr: 'المعايير المهنية والأخلاقيات',
        bodyEn:
          'Professional nursing is guided by codes of ethics, standards of practice and the law. Four principles guide daily decisions: autonomy (respect the patient\'s choices), beneficence (do good), non-maleficence (do no harm) and justice (treat people fairly). Confidentiality, informed consent and accurate documentation protect both the patient and the nurse.',
        bodyAr:
          'التمريض المهني تحكمه مدونات الأخلاق ومعايير الممارسة والقانون. أربعة مبادئ توجه القرارات اليومية: احترام استقلالية المريض، والإحسان، وعدم الإضرار، والعدالة. السرية والموافقة المستنيرة والتوثيق الدقيق تحمي المريض والممرض معاً.',
        keyPoints: [
          'Four ethical principles: autonomy, beneficence, non-maleficence, justice',
          'Confidentiality and informed consent are non-negotiable',
          'Accurate documentation is a professional and legal duty',
        ],
      },
      {
        title: 'The nursing process: ADPIE',
        titleAr: 'العملية التمريضية: التقييم والتشخيص والتخطيط والتنفيذ والتقييم النهائي',
        draft: true,
        bodyEn:
          'Nurses organise care with a five-step cycle. Assessment: gather data through interview, examination and records. Diagnosis: identify the human responses that nursing can treat, such as pain, anxiety or risk of falls. Planning: set goals that are specific and measurable, and choose interventions. Implementation: carry out the plan and document it. Evaluation: check whether the goals were met and revise the plan. The cycle never really ends, because each evaluation starts a new assessment.',
        bodyAr:
          'العملية التمريضية دورة من خمس خطوات: التقييم بجمع البيانات، ثم التشخيص التمريضي للاستجابات التي يمكن للتمريض علاجها، ثم التخطيط بأهداف قابلة للقياس، ثم التنفيذ والتوثيق، ثم التقييم النهائي ومراجعة الخطة. الدورة لا تنتهي فعلياً لأن كل تقييم نهائي يبدأ تقييماً جديداً.',
        keyPoints: [
          'ADPIE: Assess, Diagnose, Plan, Implement, Evaluate',
          'Goals must be specific and measurable',
          'Every evaluation restarts the cycle',
        ],
        keyPointsAr: [
          'الخطوات الخمس: التقييم، التشخيص، التخطيط، التنفيذ، التقييم النهائي',
          'الأهداف يجب أن تكون محددة وقابلة للقياس',
          'كل تقييم نهائي يعيد بدء الدورة',
        ],
      },
      {
        title: 'A short history of modern nursing',
        titleAr: 'نبذة قصيرة عن تاريخ التمريض الحديث',
        draft: true,
        bodyEn:
          'Modern professional nursing grew out of the work of Florence Nightingale, who showed during the Crimean War that clean wards, fresh air and organised care save lives, and who later opened a nursing school at St Thomas\' Hospital in London in 1860. Since then nursing has moved from apprenticeship to a licensed, evidence-based profession with its own research, degrees and codes of ethics. Knowing this history matters: registration, standards and continuing education exist to protect the public.',
        bodyAr:
          'نشأ التمريض المهني الحديث مع فلورنس نايتينجيل التي أثبتت في حرب القرم أن النظافة والتهوية والرعاية المنظمة تنقذ الأرواح، ثم افتتحت مدرسة للتمريض في مستشفى سانت توماس بلندن عام 1860. ومنذ ذلك الحين تحول التمريض من تدريب بالممارسة إلى مهنة مرخّصة قائمة على الدليل لها أبحاثها ودرجاتها العلمية ومدونات أخلاقها.',
        keyPoints: [
          'Florence Nightingale founded modern nursing in the 19th century',
          'Nursing is now a licensed, evidence-based profession',
          'Registration and standards exist to protect the public',
        ],
        keyPointsAr: [
          'فلورنس نايتينجيل أسست التمريض الحديث في القرن التاسع عشر',
          'التمريض اليوم مهنة مرخّصة قائمة على الدليل',
          'الترخيص والمعايير موجودان لحماية الجمهور',
        ],
      },
    ],
  },
  {
    id: 'found-02',
    level: 1,
    levelName: 'Foundations',
    unit: 'Nursing Foundations',
    title: 'Vital Signs: The Basics',
    subtitle: 'Temperature, pulse, respiration and blood pressure',
    subtitleAr: 'الحرارة والنبض والتنفس وضغط الدم',
    durationMin: 18,
    quizSetId: 'quiz-NV-L04-004',
    sections: [
      {
        title: 'Why vital signs matter',
        titleAr: 'لماذا العلامات الحيوية مهمة؟',
        bodyEn:
          'Vital signs are the quickest window into how the body is coping: temperature, pulse, respiration, blood pressure and oxygen saturation. A change in trend matters more than a single number — a rising heart rate with falling blood pressure can be the first sign of bleeding or shock, hours before the patient looks unwell.',
        bodyAr:
          'العلامات الحيوية هي أسرع نافذة على كيفية تعامل الجسم: الحرارة والنبض والتنفس وضغط الدم وتشبع الأكسجين. تغيّر الاتجاه أهم من رقم واحد — فتسارع القلب مع هبوط الضغط قد يكون أول علامة لنزيف أو صدمة قبل أن يبدو المريض متعباً بساعات.',
        keyPoints: [
          'Five vital signs: temperature, pulse, respiration, blood pressure, SpO2',
          'Trends matter more than single readings',
          'Early changes warn of deterioration before it is visible',
        ],
      },
      {
        title: 'Normal adult ranges',
        titleAr: 'المعدلات الطبيعية للبالغين',
        bodyEn:
          'For a resting adult: temperature 36.5–37.5 °C, pulse 60–100 beats per minute, respirations 12–20 per minute, blood pressure below 120/80 mmHg, and oxygen saturation 95% or higher. Age, pain, fever, exercise, anxiety and medicines all shift these numbers — always interpret them in context.',
        bodyAr:
          'للبالغ في الراحة: حرارة 36.5–37.5 درجة مئوية، نبض 60–100 نبضة/دقيقة، تنفس 12–20/دقيقة، ضغط أقل من 120/80، وتشبع أكسجين 95% أو أكثر. العمر والألم والحمى والمجهود والقلق والأدوية تغيّر هذه الأرقام — فسّرها دائماً في سياقها.',
        keyPoints: [
          'Temperature 36.5–37.5 °C · Pulse 60–100/min · Respirations 12–20/min',
          'Blood pressure below 120/80 mmHg · SpO2 95% or higher',
          'Pain, fever, exercise and medicines shift the normal ranges',
        ],
      },
      {
        title: 'Measuring technique',
        titleAr: 'تقنية القياس',
        bodyEn:
          'Count the pulse and respirations for a full minute when they are irregular or abnormal — never guess from 15 seconds. Measure blood pressure with the correct cuff size, the arm supported at heart level, and the patient seated and rested for five minutes. Record the site, position and method every time, and re-check any surprising value before acting on it.',
        bodyAr:
          'عُدّ النبض والتنفس دقيقة كاملة عند عدم الانتظام أو وجود خلل — ولا تخمّن من 15 ثانية. قِس الضغط بمقاس كفة صحيح والذراع مسنودة بمستوى القلب والمريض جالس مرتاح خمس دقائق. سجّل الموقع والوضعية والطريقة في كل مرة، وأعد قياس أي قيمة مفاجئة قبل التصرف.',
        keyPoints: [
          'Count pulse and respirations for a full minute when irregular',
          'Correct cuff size, arm at heart level, patient rested 5 minutes',
          'Re-check a surprising value before acting on it',
        ],
      },
      {
        title: 'Red flags to report',
        titleAr: 'علامات الخطر التي تستدعي التبليغ',
        bodyEn:
          'Report immediately: a pulse below 50 or above 120, respirations below 10 or above 28, systolic pressure below 90 or above 180, SpO2 below 92%, temperature above 38.5 °C, or any sudden change from the patient\'s baseline. A falling blood pressure with a rising pulse is a classic early warning — do not wait for the next routine round.',
        bodyAr:
          'بلّغ فوراً عن: نبض أقل من 50 أو فوق 120، تنفس أقل من 10 أو فوق 28، ضغط انقباضي أقل من 90 أو فوق 180، تشبع أقل من 92%، حرارة فوق 38.5 درجة، أو أي تغير مفاجئ عن أساس المريض. هبوط الضغط مع تسارع النبض إنذار مبكر كلاسيكي — لا تنتظر الجولة الروتينية التالية.',
        keyPoints: [
          'Pulse < 50 or > 120 · Respirations < 10 or > 28 · SpO2 < 92%',
          'Systolic BP < 90 or > 180 · Temperature > 38.5 °C',
          'Falling BP with rising pulse is an early warning — report now',
        ],
      },
    ],
  },
  {
    id: 'anat-01',
    level: 2,
    levelName: 'Anatomy & Physiology',
    unit: 'Body Systems',
    title: 'Anatomy & Physiology Overview',
    subtitle: 'Body systems and how they work together',
    subtitleAr: 'أجهزة الجسم وكيف تعمل معاً',
    durationMin: 20,
    quizSetId: 'quiz-NV-L02-004',
    sections: [
      {
        title: 'From cells to systems',
        titleAr: 'من الخلية إلى الجهاز',
        bodyEn:
          'The body is organised in levels: cells form tissues, tissues form organs, and organs work together as systems. Eleven systems — including cardiovascular, respiratory, nervous, endocrine, renal, digestive and immune — constantly interact. A problem in one system almost always shows up in another: heart failure causes breathlessness, kidney failure changes blood pressure.',
        bodyAr:
          'الجسم منظم في مستويات: الخلايا تكوّن أنسجة، والأنسجة تكوّن أعضاء، والأعضاء تعمل معاً كأجهزة. أحد عشر جهازاً — منها القلبي الوعائي والتنفسي والعصبي والغدد الصماء والكلوي والهضمي والمناعي — تتفاعل باستمرار. مشكلة في جهاز تظهر غالباً في آخر: قصور القلب يسبب ضيق نفس، وقصور الكلى يغيّر الضغط.',
        keyPoints: [
          'Cells → tissues → organs → systems',
          'Eleven body systems work together, never in isolation',
          'One system failing shows up as symptoms in another',
        ],
      },
      {
        title: 'Homeostasis',
        titleAr: 'الاتزان الداخلي (Homeostasis)',
        bodyEn:
          'Homeostasis is the body keeping its internal environment stable — temperature near 37 °C, blood pH near 7.4, glucose and electrolytes in narrow ranges. Feedback loops correct drift: when glucose rises, insulin is released; when blood pressure falls, the heart beats faster. Disease is often homeostasis failing, and nursing care is often helping it recover.',
        bodyAr:
          'الاتزان الداخلي هو حفاظ الجسم على بيئته الداخلية مستقرة — حرارة قرب 37 درجة، وpH دم قرب 7.4، وسكر وأملاح في نطاقات ضيقة. حلقات التغذية الراجعة تصحح الانحراف: عند ارتفاع السكر يُفرز الإنسولين، وعند هبوط الضغط يتسارع القلب. المرض غالباً فشل في الاتزان، والرعاية التمريضية غالباً مساعدته على التعافي.',
        keyPoints: [
          'Homeostasis keeps temperature, pH, glucose and electrolytes stable',
          'Feedback loops correct drift automatically',
          'Disease is often failed homeostasis; nursing helps restore it',
        ],
      },
      {
        title: 'Why this matters at the bedside',
        titleAr: 'لماذا يهم هذا بجانب السرير؟',
        bodyEn:
          'Anatomy explains where to listen, palpate and inject; physiology explains what you are seeing. Knowing that the kidneys regulate potassium explains why a patient with kidney failure is at risk of arrhythmia. Knowing that insulin moves potassium into cells explains the most dangerous moment in DKA care. Learn the normal first — abnormal only makes sense against it.',
        bodyAr:
          'التشريح يوضح أين تستمع وتجسّ وتحقن، والفسيولوجيا توضح ما تراه. معرفة أن الكلى تنظم البوتاسيوم تفسر خطر اضطراب النظم عند قصور الكلى. ومعرفة أن الإنسولين يدفع البوتاسيوم داخل الخلايا تفسر أخطر لحظة في رعاية DKA. تعلّم الطبيعي أولاً — فغير الطبيعي لا يُفهم إلا بمقارنته به.',
        keyPoints: [
          'Anatomy tells you where; physiology tells you why',
          'Normal physiology is the baseline for recognising abnormal',
          'Every nursing action has an anatomical or physiological reason',
        ],
      },
      {
        title: 'From cells to systems',
        titleAr: 'من الخلايا إلى الأجهزة',
        draft: true,
        bodyEn:
          'The body is built in levels of rising complexity. Cells are the smallest living units; similar cells form tissues (epithelial, connective, muscle and nervous); tissues form organs such as the heart or kidney; organs work together in systems — cardiovascular, respiratory, nervous, digestive, urinary, musculoskeletal, endocrine, immune and reproductive. Two ideas explain most of physiology: structure fits function (thin alveolar walls for gas exchange, thick ventricular muscle for pumping), and every system depends on the others, so disease in one shows up in the rest.',
        bodyAr:
          'يُبنى الجسم في مستويات متصاعدة التعقيد: الخلية أصغر وحدة حية، والخلايا المتشابهة تكوّن الأنسجة (الطلائية والضامة والعضلية والعصبية)، والأنسجة تكوّن الأعضاء كالقلب والكلى، وتعمل الأعضاء معاً في أجهزة — القلب والأوعية والتنفس والعصبي والهضمي والبولي والعضلي الهيكلي والغدد الصماء والمناعي والتناسلي. فكرتان تفسران معظم الفسيولوجيا: البنية تناسب الوظيفة، وكل جهاز يعتمد على غيره فمرض واحد منها يظهر في الباقي.',
        keyPoints: [
          'Cell, tissue, organ, system: the body\'s levels of organisation',
          'Structure fits function at every level',
          'Systems are interdependent — one failing affects the rest',
        ],
        keyPointsAr: [
          'الخلية فالنسيج فالعضو فالجهاز: مستويات تنظيم الجسم',
          'البنية تناسب الوظيفة في كل مستوى',
          'الأجهزة مترابطة وخلل أحدها يؤثر في الباقي',
        ],
      },
      {
        title: 'Homeostasis and why nurses watch it',
        titleAr: 'الاتزان الداخلي ولماذا يراقبه الممرض',
        draft: true,
        bodyEn:
          'Homeostasis is the body\'s constant work of holding internal conditions — temperature, glucose, pH, blood pressure, fluid and oxygen — inside narrow safe ranges. Most control loops are negative feedback: a sensor detects a change, a control centre compares it with the set point, and an effector reverses it, as when sweating cools a fever or insulin lowers blood glucose. Vital signs are the nurse\'s window into these loops: a rising temperature, pulse or respiratory rate is often the first measurable sign that homeostasis is failing, hours before a crisis.',
        bodyAr:
          'الاتزان الداخلي هو عمل الجسم المستمر لإبقاء الظروف الداخلية — الحرارة والسكر والحموضة والضغط والسوائل والأكسجين — ضمن نطاقات آمنة ضيقة. معظم حلقات التحكم تغذية راجعة سلبية: مستشعر يكشف التغير ومركز تحكم يقارنه بنقطة الضبط ومؤثر يعكسه. العلامات الحيوية نافذة الممرض على هذه الحلقات: ارتفاع الحرارة أو النبض أو معدل التنفس غالباً أول علامة قابلة للقياس على فشل الاتزان قبل الأزمة بساعات.',
        keyPoints: [
          'Homeostasis keeps internal conditions in narrow safe ranges',
          'Negative feedback: sensor, control centre, effector',
          'Vital signs are the earliest window into failing homeostasis',
        ],
        keyPointsAr: [
          'الاتزان يُبقي الظروف الداخلية في نطاقات آمنة ضيقة',
          'التغذية الراجعة السلبية: مستشعر ومركز تحكم ومؤثر',
          'العلامات الحيوية أول نافذة على فشل الاتزان',
        ],
      },
    ],
  },
  {
    id: 'anat-02',
    level: 2,
    levelName: 'Anatomy & Physiology',
    unit: 'Body Systems',
    title: 'The Respiratory System',
    subtitle: 'Airways, gas exchange and ABG basics',
    subtitleAr: 'المجاري الهوائية وتبادل الغازات وأساسيات غازات الدم',
    durationMin: 18,
    quizSetId: 'quiz-NV-L02-019',
    sections: [
      {
        title: 'Airways and lungs',
        titleAr: 'المجاري الهوائية والرئتان',
        bodyEn:
          'Air travels through the nose and mouth, pharynx, larynx, trachea, bronchi and bronchioles to the alveoli — about 300 million tiny air sacs where gas exchange happens. The diaphragm is the main muscle of breathing: it contracts and flattens to draw air in, and relaxes to let air out. The right lung has three lobes, the left has two, making room for the heart.',
        bodyAr:
          'يسافر الهواء عبر الأنف والفم والبلعوم والحنجرة والقصبة الهوائية والشعب والشعيبات إلى الحويصلات — نحو 300 مليون كيس هوائي صغير حيث يحدث تبادل الغازات. الحجاب الحاجز هو عضلة التنفس الرئيسية: ينقبض وينبسط ليسحب الهواء للداخل، ويسترخي ليخرجه. الرئة اليمنى ثلاث فصوص واليسرى فصان لإفساح مكان للقلب.',
        keyPoints: [
          'Airway: nose/mouth → pharynx → larynx → trachea → bronchi → alveoli',
          'Gas exchange happens in about 300 million alveoli',
          'The diaphragm is the main muscle of breathing',
        ],
      },
      {
        title: 'Gas exchange and ABG basics',
        titleAr: 'تبادل الغازات وأساسيات غازات الدم الشرياني',
        bodyEn:
          'Oxygen diffuses from alveoli into blood and carbon dioxide diffuses out. Arterial blood gas (ABG) values summarise this: normal pH 7.35–7.45, PaCO2 35–45 mmHg, PaO2 80–100 mmHg, bicarbonate 22–26 mEq/L. A low pH with high PaCO2 means respiratory acidosis; a low pH with low bicarbonate means metabolic acidosis — the pattern seen in DKA, where the training case had pH 7.18 and bicarbonate 10 mEq/L.',
        bodyAr:
          'ينتشر الأكسجين من الحويصلات إلى الدم وينتشر ثاني أكسيد الكربون للخارج. غازات الدم الشرياني تلخص ذلك: pH طبيعي 7.35–7.45، وPaCO2 ‏35–45، وPaO2 ‏80–100، والبيكربونات 22–26. انخفاض pH مع ارتفاع PaCO2 يعني حماضاً تنفسياً، وانخفاضه مع انخفاض البيكربونات يعني حماضاً أيضياً — وهو نمط DKA، حيث كانت حالة التدريب pH ‏7.18 وبيكربونات 10.',
        keyPoints: [
          'Normal ABG: pH 7.35–7.45 · PaCO2 35–45 · HCO3 22–26 mEq/L',
          'Low pH + high PaCO2 = respiratory acidosis',
          'Low pH + low HCO3 = metabolic acidosis (as in DKA)',
        ],
      },
      {
        title: 'Assessing breathing',
        titleAr: 'تقييم التنفس',
        bodyEn:
          'Assess rate, rhythm, depth, effort and sounds. Normal is 12–20 breaths per minute, quiet and effortless. Look for use of accessory muscles, nasal flaring, pursed lips, cyanosis, and listen for wheeze, crackles or absent sounds. Kussmaul breathing — deep and rapid — is the body blowing off CO2 to compensate for metabolic acidosis, and is a classic sign of DKA.',
        bodyAr:
          'قيّم المعدل والإيقاع والعمق والجهد والأصوات. الطبيعي 12–20 نفساً/دقيقة بهدوء وبدون جهد. ابحث عن استخدام عضلات مساعدة واتساع فتحتي الأنف وضم الشفاه والزرقة، واستمع للأزيز والطقطقة أو غياب الأصوات. تنفس كوسماول — العميق السريع — هو محاولة الجسم التخلص من CO2 لتعويض الحماض الأيضي، وهو علامة كلاسيكية في DKA.',
        keyPoints: [
          'Assess rate, rhythm, depth, effort and sounds',
          'Accessory muscle use, flaring and cyanosis signal distress',
          'Kussmaul breathing compensates for metabolic acidosis',
        ],
      },
      {
        title: 'Oxygen delivery devices',
        titleAr: 'أجهزة إيصال الأكسجين',
        draft: true,
        bodyEn:
          'Match the device to the need. Nasal cannula gives low-flow oxygen (about 24-40% at 1-6 litres per minute) and lets the patient talk and eat. A simple face mask gives moderate flow (about 40-60% at 5-10 litres per minute); never run it below 5 litres, or exhaled carbon dioxide is rebreathed. A non-rebreather mask with a reservoir bag delivers high concentrations (60% or more at 10-15 litres per minute) for the seriously hypoxic patient. Whatever the device, titrate to the prescribed saturation target, keep the tubing unkinked, and watch the patient, not the number: rising work of breathing means escalate even when the saturation still reads acceptable.',
        bodyAr:
          'طابق الجهاز مع الحاجة. القنية الأنفية تعطي تدفقاً منخفضاً (نحو 24-40% عند 1-6 لتر/دقيقة) وتسمح للمريض بالكلام والأكل. القناع البسيط يعطي تدفقاً متوسطاً (نحو 40-60% عند 5-10 لتر/دقيقة) ولا تشغّله أبداً تحت 5 لترات حتى لا يُعاد استنشاق ثاني أكسيد الكربون. قناع عدم إعادة الاستنشاق بكيس خزان يعطي تركيزات عالية (60% أو أكثر عند 10-15 لتر/دقيقة) للمريض شديد نقص الأكسجة. مع أي جهاز: عايِر للهدف الموصوف، وأبقِ الأنبوب غير معقود، وراقب المريض لا الرقم: ازدياد جهد التنفس يعني التصعيد حتى لو كان التشبع مقبولاً.',
        keyPoints: [
          'Cannula 24-40%, simple mask 40-60%, non-rebreather 60%+',
          'Never run a simple mask below 5 L/min',
          'Watch the work of breathing, not only the number',
        ],
        keyPointsAr: [
          'القنية 24-40% والقناع البسيط 40-60% وقناع عدم إعادة الاستنشاق 60% فأكثر',
          'لا تشغّل القناع البسيط تحت 5 لتر/دقيقة أبداً',
          'راقب جهد التنفس لا الرقم وحده',
        ],
      },
      {
        title: 'Reading an ABG step by step',
        titleAr: 'قراءة غازات الدم الشرياني خطوة بخطوة',
        draft: true,
        bodyEn:
          'Read an arterial blood gas in a fixed order. First pH (7.35-7.45): below is acidaemia, above is alkalaemia. Second, carbon dioxide (35-45 mmHg), the respiratory lever: high CO2 with low pH is respiratory acidosis, as in hypoventilation. Third, bicarbonate (22-26 mEq/L), the metabolic lever: low bicarbonate with low pH is metabolic acidosis, as in DKA. Finally oxygen: PaO2 tells you about oxygenation, not about the acid-base problem. When the two levers point in opposite directions, the body is compensating. Always interpret the numbers beside the patient — a mild-looking gas in a tiring patient can precede collapse.',
        bodyAr:
          'اقرأ غازات الدم الشرياني بترتيب ثابت. أولاً pH (7.35-7.45): الأقل حماض دموي والأعلى قلاء. ثانياً ثاني أكسيد الكربون (35-45 ملم زئبق) وهو ذراع التنفس: ارتفاعه مع انخفاض pH حماض تنفسي كما في نقص التهوية. ثالثاً البيكربونات (22-26 ملي مكافئ/لتر) وهي الذراع الاستقلابية: انخفاضها مع انخفاض pH حماض استقلابي كما في الحماض الكيتوني. أخيراً الأكسجين: PaO2 يخبرك عن الأكسجة لا عن مشكلة الحموضة. عندما يشير الذراعان لاتجاهين متعاكسين فالجسم يعوّض. فسّر الأرقام دائماً بجانب المريض — فغازات تبدو خفيفة في مريض منهك قد تسبق الانهيار.',
        keyPoints: [
          'Order: pH, then CO2 (respiratory), then bicarbonate (metabolic), then oxygen',
          'High CO2 + low pH = respiratory acidosis; low bicarbonate + low pH = metabolic',
          'Interpret numbers beside the patient, not alone',
        ],
        keyPointsAr: [
          'الترتيب: pH ثم ثاني أكسيد الكربون ثم البيكربونات ثم الأكسجين',
          'CO2 مرتفع مع pH منخفض = حماض تنفسي؛ بيكربونات منخفضة مع pH منخفض = استقلابي',
          'فسّر الأرقام بجانب المريض لا وحدها',
        ],
      },
    ],
  },
  {
    id: 'micro-01',
    level: 3,
    levelName: 'Microbiology & Infection Control',
    unit: 'Microbiology',
    title: 'Microorganisms & the Chain of Infection',
    subtitle: 'Bacteria, viruses, fungi and how infection spreads',
    subtitleAr: 'البكتيريا والفيروسات والفطريات وكيف تنتشر العدوى',
    durationMin: 16,
    quizSetId: 'quiz-NV-L03-013',
    sections: [
      {
        title: 'Meet the microbes',
        titleAr: 'تعرّف على الميكروبات',
        bodyEn:
          'Bacteria are single-celled organisms that can live on their own; some cause disease, many are harmless or helpful. Viruses must invade a host cell to reproduce. Fungi include yeasts and moulds, and parasites live on or in a host. Normal flora — the microbes that normally live on skin and in the gut — protect us, and antibiotics and illness can disturb them.',
        bodyAr:
          'البكتيريا كائنات وحيدة الخلية تعيش بمفردها؛ بعضها يسبب المرض وكثير منها غير ضار أو نافع. الفيروسات يجب أن تغزو خلية مضيفة لتتكاثر. الفطريات تشمل الخمائر والعفن، والطفيليات تعيش على المضيف أو داخله. الفلورا الطبيعية — الميكروبات التي تعيش عادة على الجلد وفي الأمعاء — تحمينا، والمضادات الحيوية والمرض قد يخلّان بها.',
        keyPoints: [
          'Bacteria live independently; viruses need a host cell',
          'Fungi and parasites are the other main groups',
          'Normal flora protect us and can be disturbed by antibiotics',
        ],
      },
      {
        title: 'The chain of infection',
        titleAr: 'سلسلة العدوى',
        bodyEn:
          'Infection needs six links: an infectious agent, a reservoir where it lives, a portal of exit, a mode of transmission, a portal of entry, and a susceptible host. Break any link and infection stops. Hand hygiene breaks transmission; sterile technique blocks the portal of entry; vaccination and good nutrition reduce host susceptibility.',
        bodyAr:
          'العدوى تحتاج ست حلقات: عامل مُعدٍ، ومستودع يعيش فيه، وبوابة خروج، وطريقة انتقال، وبوابة دخول، ومضيف قابل للإصابة. اكسر أي حلقة تتوقف العدوى. نظافة اليدين تكسر الانتقال، والتقنية المعقمة تسد بوابة الدخول، والتطعيم والتغذية الجيدة يقللان قابلية المضيف.',
        keyPoints: [
          'Six links: agent, reservoir, exit, transmission, entry, host',
          'Breaking any single link stops infection',
          'Hand hygiene is the most powerful break in the chain',
        ],
      },
      {
        title: 'Who is most at risk?',
        titleAr: 'من الأكثر عرضة للخطر؟',
        bodyEn:
          'Very young, very old, malnourished, diabetic and immunosuppressed patients are the most susceptible hosts. Invasive devices — urinary catheters, IV lines, ventilators — create new portals of entry. That is why device care, early removal and daily review of every line and catheter are infection-control priorities, not paperwork.',
        bodyAr:
          'الأكثر قابلية للإصابة: الصغار جداً وكبار السن وسوء التغذية ومرضى السكري ونقص المناعة. الأجهزة الغازية — قساطر البول والخطوط الوريدية وأجهزة التنفس — تخلق بوابات دخول جديدة. لذلك العناية بالأجهزة وإزالتها المبكرة ومراجعتها اليومية أولويات لمكافحة العدوى وليست أوراقاً.',
        keyPoints: [
          'Highest risk: extremes of age, diabetes, malnutrition, immunosuppression',
          'Every invasive device is a new portal of entry',
          'Review every line and catheter daily and remove it as soon as possible',
        ],
      },
      {
        title: 'Breaking the chain in practice',
        titleAr: 'كسر السلسلة عملياً',
        draft: true,
        bodyEn:
          'Every link of the chain of infection has a matching defence. Infectious agent: sterilise and disinfect equipment and treat infections promptly. Reservoir: keep the environment clean and cover wounds. Portal of exit and entry: cover coughs, care for skin and mucous membranes, and use aseptic technique for every invasive device. Mode of transmission: hand hygiene before and after every contact, plus gloves, gowns and masks matched to the route. Susceptible host: protect with vaccination, good nutrition and by removing lines and catheters as soon as they are no longer needed.',
        bodyAr:
          'لكل حلقة في سلسلة العدوى دفاع يقابلها. العامل المعدي: تعقيم الأدوات وعلاج العدوى مبكراً. المستودع: بيئة نظيفة وتغطية الجروح. بوابتا الخروج والدخول: تغطية السعال والعناية بالجلد والأغشية المخاطية وتقنية معقمة لكل جهاز غازٍ. طريقة الانتقال: نظافة اليدين قبل وبعد كل ملامسة مع قفازات وأردية وكمامات تناسب الطريق. المضيف المعرض: التطعيم والتغذية الجيدة وإزالة القساطر فور عدم الحاجة إليها.',
        keyPoints: [
          'Each link of the chain has a matching defence',
          'Hand hygiene and aseptic technique break transmission',
          'Remove invasive devices as soon as they are not needed',
        ],
        keyPointsAr: [
          'لكل حلقة دفاع يقابلها',
          'نظافة اليدين والتقنية المعقمة تقطعان الانتقال',
          'أزل الأجهزة الغازية فور عدم الحاجة إليها',
        ],
      },
      {
        title: 'Healthcare-associated infections',
        titleAr: 'العدوى المرتبطة بالرعاية الصحية',
        draft: true,
        bodyEn:
          'Infections picked up during care are common and largely preventable. The big four are central-line bloodstream infections, catheter-associated urinary tract infections, surgical site infections and ventilator-associated pneumonia; Clostridioides difficile diarrhoea follows antibiotic disruption of gut flora. Prevention comes in bundles: insert devices only when needed, use maximal sterile precautions for central lines, secure and check catheters daily, elevate the head of the bed for ventilated patients, and review every device every day with one question — can it come out today?',
        bodyAr:
          'العدوى المكتسبة أثناء الرعاية شائعة ويمكن الوقاية منها إلى حد كبير. الأربعة الكبرى: عدوى مجرى الدم المرتبطة بالقسطرة المركزية، وعدوى المسالك البولية المرتبطة بالقسطرة، وعدوى موقع الجراحة، والالتهاب الرئوي المرتبط بالتنفس الصناعي، ويأتي إسهال كلوستريديوديس ديفيسيل بعد اضطراب المضادات الحيوية لفلورا الأمعاء. الوقاية حزم إجراءات: لا تُدخل الأجهزة إلا عند الحاجة، واحتياطات تعقيم قصوى للقساطر المركزية، وفحص يومي، ورفع رأس السرير لمرضى التنفس الصناعي، وسؤال يومي: هل يمكن إزالته اليوم؟',
        keyPoints: [
          'The big four: CLABSI, CAUTI, SSI and ventilator-associated pneumonia',
          'Antibiotics can trigger C. difficile diarrhoea',
          'Daily device review: can it come out today?',
        ],
        keyPointsAr: [
          'الأربعة الكبرى: عدوى القسطرة المركزية والمسالك البولية وموقع الجراحة والالتهاب الرئوي',
          'المضادات الحيوية قد تسبب إسهال كلوستريديوديس ديفيسيل',
          'مراجعة يومية للجهاز: هل يمكن إزالته اليوم؟',
        ],
      },
    ],
  },
  {
    id: 'micro-02',
    level: 3,
    levelName: 'Microbiology & Infection Control',
    unit: 'Infection Control',
    title: 'Infection Control: Standard Precautions & Hand Hygiene',
    subtitle: 'The five moments, PPE and safe sharps practice',
    subtitleAr: 'اللحظات الخمس ومعدات الوقاية والتعامل الآمن مع الأدوات الحادة',
    durationMin: 14,
    quizSetId: 'quiz-NV-L03-017',
    sections: [
      {
        title: 'Standard precautions',
        titleAr: 'الاحتياطات القياسية',
        bodyEn:
          'Standard precautions apply to every patient, every time: treat all blood, body fluids, secretions, non-intact skin and mucous membranes as potentially infectious. They include hand hygiene, gloves, gown, mask and eye protection when exposure is likely, safe sharps handling, and correct cleaning and disposal. Transmission-based precautions (contact, droplet, airborne) are added on top when needed.',
        bodyAr:
          'الاحتياطات القياسية تنطبق على كل مريض في كل مرة: اعتبر كل الدم وسوائل الجسم والإفرازات والجلد غير السليم والأغشية المخاطية معدية محتملة. تشمل نظافة اليدين والقفازات والرداء والقناع وحماية العين عند احتمال التعرض، والتعامل الآمن مع الأدوات الحادة، والتنظيف والتخلص الصحيح. وتُضاف احتياطات حسب طريق الانتقال (تماس، رذاذ، هواء) عند الحاجة.',
        keyPoints: [
          'Standard precautions apply to every patient, every time',
          'Treat all blood and body fluids as potentially infectious',
          'Add contact, droplet or airborne precautions when indicated',
        ],
      },
      {
        title: 'Hand hygiene: the five moments',
        titleAr: 'نظافة اليدين: اللحظات الخمس',
        bodyEn:
          'The WHO five moments are: before touching a patient, before a clean or aseptic procedure, after body fluid exposure risk, after touching a patient, and after touching patient surroundings. Use alcohol hand rub on clean hands, and soap and water when hands are visibly soiled or after caring for a patient with diarrhoea. Hand hygiene is the single most effective infection-control measure.',
        bodyAr:
          'اللحظات الخمس لمنظمة الصحة العالمية: قبل لمس المريض، قبل إجراء نظيف أو معقم، بعد خطر التعرض لسوائل الجسم، بعد لمس المريض، وبعد لمس محيط المريض. استخدم المطهر الكحولي للأيدي النظيفة، والماء والصابون عند اتساخ واضح أو بعد رعاية مريض بإسهال. نظافة اليدين هي أنجع إجراء لمكافحة العدوى.',
        keyPoints: [
          'Five moments: before touch, before aseptic task, after fluid risk, after touch, after surroundings',
          'Alcohol rub for clean hands; soap and water when visibly soiled',
          'Hand hygiene is the single most effective infection-control measure',
        ],
      },
      {
        title: 'PPE and sharps safety',
        titleAr: 'معدات الوقاية وسلامة الأدوات الحادة',
        bodyEn:
          'Choose PPE for the risk: gloves for contact with fluids, gown when splashing is likely, mask and eye protection for sprays. Put PPE on before exposure and remove it without contaminating yourself, then perform hand hygiene. Never recap needles; dispose of sharps immediately in a puncture-proof container, and report any sharps injury at once.',
        bodyAr:
          'اختر معدات الوقاية حسب الخطر: قفازات عند ملامسة السوائل، ورداء عند احتمال الرش، وقناع وحماية عين عند احتمال التناثر. ارتدِها قبل التعرض واخلعها دون تلويث نفسك، ثم نظّف يديك. لا تُعِد تغطية الإبر أبداً؛ تخلص من الأدوات الحادة فوراً في حاوية مقاومة للثقب، وبلّغ عن أي إصابة فوراً.',
        keyPoints: [
          'Match PPE to the exposure risk',
          'Remove PPE without self-contamination, then clean hands',
          'Never recap needles; report sharps injuries immediately',
        ],
      },
      {
        title: 'The five moments for hand hygiene',
        titleAr: 'اللحظات الخمس لنظافة اليدين',
        draft: true,
        bodyEn:
          'The WHO defines five moments when hand hygiene protects patients: (1) before touching the patient, (2) before a clean or aseptic procedure, (3) after body fluid exposure risk, (4) after touching the patient, and (5) after touching the patient\'s surroundings. Alcohol-based hand rub is the default for routine care — twenty to thirty seconds, covering all surfaces until dry — while soap and water is required when hands are visibly soiled or after caring for a patient with suspected or confirmed spore-forming infection such as Clostridioides difficile.',
        bodyAr:
          'تحدد منظمة الصحة العالمية خمس لحظات تحمي فيها نظافة اليدين المرضى: قبل لمس المريض، وقبل إجراء نظيف أو معقم، وبعد خطر التعرض لسوائل الجسم، وبعد لمس المريض، وبعد لمس محيط المريض. المطهر الكحولي هو الافتراضي للرعاية الروتينية لعشرين إلى ثلاثين ثانية حتى يجف، والماء والصابون واجبان عند اتساخ اليدين ظاهرياً أو بعد رعاية مريض بعدوى بوغية مثل كلوستريديوديس ديفيسيل.',
        keyPoints: [
          'Five moments: before patient, before aseptic task, after fluids, after patient, after surroundings',
          'Alcohol rub for routine care; soap and water for visible soil or spores',
          'Rub all surfaces until dry — about 20-30 seconds',
        ],
        keyPointsAr: [
          'اللحظات الخمس: قبل المريض وقبل الإجراء المعقم وبعد السوائل وبعد المريض وبعد المحيط',
          'الكحول للروتين والماء والصابون للاتساخ الظاهر أو الأبواغ',
          'افرك كل الأسطح حتى يجف المحلول',
        ],
      },
      {
        title: 'Gloves, gowns and sharps safety',
        titleAr: 'القفازات والأردية وسلامة الأدوات الحادة',
        draft: true,
        bodyEn:
          'Gloves are for one task on one patient, then off and hand hygiene — they are not a substitute for clean hands, and wearing the same pair between tasks spreads infection. Gowns, masks and eye protection are chosen by anticipating what will splash or spray, not by habit. Sharps injuries carry bloodborne risk: never recap a used needle, activate the safety device, drop it straight into a sharps container at the point of use, and report any injury immediately so post-exposure care can start.',
        bodyAr:
          'القفازات لمهمة واحدة لمريض واحد ثم تُخلع مع نظافة اليدين — ليست بديلاً عن اليدين النظيفتين، وارتداء الزوج نفسه بين المهام ينشر العدوى. الأردية والكمامات وواقيات العين تُختار بتوقع ما قد يتناثر لا بالعادة. إصابات الأدوات الحادة تحمل خطر العدوى المنقولة بالدم: لا تُعد تغطية الإبرة المستعملة أبداً، وفعّل جهاز الأمان، وألقها فوراً في حاوية الأدوات الحادة، وأبلغ عن أي إصابة فوراً لبدء رعاية ما بعد التعرض.',
        keyPoints: [
          'One pair of gloves, one task, one patient — then hand hygiene',
          'Choose PPE by anticipated exposure, not habit',
          'Never recap a used needle; report sharps injuries at once',
        ],
        keyPointsAr: [
          'زوج قفازات واحد لمهمة واحدة لمريض واحد ثم نظافة اليدين',
          'اختر واقياتك حسب التعرض المتوقع لا بالعادة',
          'لا تُعد تغطية الإبرة أبداً وأبلغ فوراً عن الإصابات',
        ],
      },
    ],
  },
  {
    id: 'cardio-01',
    level: 4,
    levelName: 'Health Assessment',
    unit: 'Cardiovascular Assessment',
    title: 'Cardiac Assessment: Heart Sounds & Pulses',
    subtitle: 'S1, S2, murmurs and peripheral pulses',
    subtitleAr: 'أصوات القلب S1 وS2 والنفخات والنبض الطرفي',
    durationMin: 18,
    quizSetId: 'quiz-NV-L04-010',
    sections: [
      {
        title: 'What are S1 and S2?',
        titleAr: 'ما هما S1 وS2؟',
        bodyEn:
          'S1 is the sound of the mitral and tricuspid valves closing at the start of systole — the "lub". S2 is the aortic and pulmonic valves closing at the start of diastole — the "dub". Together they form the normal "lub-dub" rhythm. Listen at the apex for S1 and at the base for S2.',
        bodyAr:
          'الصوت الأول S1 هو صوت إغلاق الصمامين الميترالي وثلاثي الشرفات في بداية الانقباض، والصوت الثاني S2 هو صوت إغلاق الصمامين الأورطي والرئوي في بداية الانبساط. معاً يكوّنان الإيقاع الطبيعي "لوب-دوب".',
        keyPoints: [
          'S1 = AV valves close (systole) · S2 = semilunar valves close (diastole)',
          'Listen at the apex for S1 and at the base for S2',
        ],
      },
      {
        title: 'Where to listen',
        titleAr: 'أين تستمع؟',
        bodyEn:
          'Use the diaphragm of the stethoscope for high-pitched sounds (S1, S2, murmurs) and the bell for low-pitched sounds (S3, S4). The five classic areas are: aortic, pulmonic, Erb\u2019s point, tricuspid and mitral (apical). Always listen with the patient lying at 30–45 degrees in a quiet room.',
        bodyAr:
          'استخدم الغشاء (diaphragm) للأصوات عالية النبرة مثل S1 وS2، والجرس (bell) للأصوات منخفضة النبرة مثل S3 وS4. المناطق الخمس الكلاسيكية هي: الأورطي، الرئوي، نقطة إرب، ثلاثي الشرفات، والميترالي (القمي).',
        keyPoints: [
          'Diaphragm for high-pitched sounds, bell for low-pitched sounds',
          'Five areas: aortic, pulmonic, Erb\u2019s point, tricuspid, mitral',
          'Patient at 30–45 degrees in a quiet room',
        ],
      },
      {
        title: 'Palpating peripheral pulses',
        titleAr: 'جس النبض الطرفي',
        bodyEn:
          'Assess rate, rhythm, strength and symmetry at the radial, brachial, femoral, popliteal, posterior tibial and dorsalis pedis sites. Grade strength from 0 (absent) to 4+ (bounding). A weak, thready pulse with cool skin can signal poor perfusion — report it early.',
        bodyAr:
          'قيّم معدل النبض وإيقاعه وقوته وتناظره في المواقع الطرفية: الكعبري والعضدي والفخذي والمأبضي والظنبوبي الخلفي وظهري القدم. ضعف النبض مع برودة الجلد قد يشير إلى ضعف التروية — بلّغ مبكراً.',
        keyPoints: [
          'Grade pulses 0 (absent) to 4+ (bounding)',
          'Always compare both sides for symmetry',
          'Weak, thready pulse with cool skin signals poor perfusion',
        ],
      },
      {
        title: 'Red flags to report',
        titleAr: 'علامات الخطر التي تستدعي التبليغ',
        bodyEn:
          'New murmurs, an irregular rhythm, a pulse deficit (apical rate higher than radial rate), chest pain, or sudden shortness of breath are all red flags. Document the finding, the site, the rate and rhythm, and notify the physician promptly.',
        bodyAr:
          'أي نفخة جديدة، أو عدم انتظام في الإيقاع، أو عجز نبضي (معدل قمي أعلى من الكعبري)، أو ألم صدري، أو ضيق نفس مفاجئ — كلها علامات تستدعي التبليغ الفوري مع توثيق الموقع والمعدل والإيقاع.',
        keyPoints: [
          'Report new murmurs, irregular rhythm, pulse deficit or chest pain immediately',
          'Document the finding, site, rate and rhythm',
        ],
      },
      {
        title: 'Listening systematically',
        titleAr: 'الاستماع بانتظام',
        draft: true,
        bodyEn:
          'Auscultate in a quiet room with the patient leaning forward or on the left side, and move through the four valve areas in order: aortic (right second intercostal space), pulmonic (left second), tricuspid (left lower sternal border) and mitral (the apex, fifth intercostal space, mid-clavicular line). S1 marks the atrioventricular valves closing at the start of systole; S2 marks the semilunar valves closing at the start of diastole. An S3 gallop after S2 suggests volume overload or heart failure; a murmur is turbulent flow and is described by timing, location and grade. Always listen before you palpate or percuss — noise from your hands hides faint sounds.',
        bodyAr:
          'أصغِ في غرفة هادئة والمريض مائل للأمام أو على جانبه الأيسر، وتنقل بين مناطق الصمامات الأربع بالترتيب: الأبهري (الوربي الثاني الأيمن)، والرئوي (الثاني الأيسر)، وثلاثي الشرفات (الحافة القصية السفلى اليسرى)، والتاجي (القمة، الوربي الخامس على خط الترقوة الأوسط). S1 إغلاق الصمامات الأذينية البطينية بدء الانقباض، وS2 إغلاق الصمامات الهلالية بدء الانبساط. صوت S3 بعد S2 يوحي بفرط الحجم أو فشل القلب. أصغِ دائماً قبل الجس أو القرع — فضجيج يديك يخفي الأصوات الخافتة.',
        keyPoints: [
          'Four areas: aortic, pulmonic, tricuspid, mitral (apex)',
          'S1 closes AV valves; S2 closes semilunar valves',
          'S3 after S2 suggests volume overload or heart failure',
        ],
        keyPointsAr: [
          'أربع مناطق: الأبهري والرئوي وثلاثي الشرفات والتاجي',
          'S1 إغلاق الصمامات الأذينية البطينية وS2 إغلاق الهلالية',
          'S3 بعد S2 يوحي بفرط الحجم أو فشل القلب',
        ],
      },
      {
        title: 'Assessing pulses',
        titleAr: 'تقييم النبضات',
        draft: true,
        bodyEn:
          'Feel rate, rhythm and strength, and always compare both sides. Rate and rhythm over a full minute when irregular; strength on a 0 to 4+ scale, from absent (0) through weak (1+), normal (2+), strong (3+) to bounding (4+). The radial pulse screens the arm; the carotid is the one to find in collapse; the femoral, popliteal, posterior tibial and dorsalis pedis map the leg — cold feet with lost pedal pulses is an emergency of arterial supply, not a warm blanket problem. In atrial fibrillation the radial pulse misses beats the heart actually makes, so pair it with apical listening.',
        bodyAr:
          'اجس المعدل والنظم والقوة وقارن الجانبين دائماً. المعدل والنظم لدقيقة كاملة عند عدم الانتظام، والقوة على مقياس من 0 إلى 4+ من الغائب إلى الضعيف فالطبيعي فالقوي فالواثب. النبض الكعبري يفحص الذراع، والسباتي هو المطلوب عند الانهيار، والفخذي والأنسبلي والظنبوبي الخلفي وظهر القدم يرسمون خريطة الساق — قدمان باردتان مع نبض مفقود حالة طارئة في التروية الشريانية لا مشكلة تدفئة. في الرجفان الأذيني يفوّت النبض الكعبري ضربات حقيقية فقارنه بالإصغاء القمّي.',
        keyPoints: [
          'Rate, rhythm, strength (0 to 4+), and compare sides',
          'Cold foot with lost pedal pulse is a vascular emergency',
          'In atrial fibrillation, compare radial with apical',
        ],
        keyPointsAr: [
          'المعدل والنظم والقوة (0 إلى 4+) وقارن الجانبين',
          'قدم باردة بنبض مفقود حالة وعائية طارئة',
          'في الرجفان الأذيني قارن الكعبري بالقمّي',
        ],
      },
    ],
  },
  {
    id: 'cardio-02',
    level: 4,
    levelName: 'Health Assessment',
    unit: 'Cardiovascular Assessment',
    title: 'ECG Essentials for Nurses',
    subtitle: 'Reading rhythms and recognising emergencies',
    subtitleAr: 'قراءة إيقاعات القلب وتمييز الطوارئ',
    durationMin: 20,
    quizSetId: 'quiz-NV-L08-008',
    sections: [
      {
        title: 'Reading an ECG strip',
        titleAr: 'قراءة شريط تخطيط القلب',
        bodyEn:
          'Read an ECG in order: rate, rhythm, P wave, PR interval, QRS complex, ST segment and T wave. A normal rhythm is regular with a P wave before every QRS and a narrow QRS. Count the rate from the R-R interval, and always compare the tracing with the patient in front of you — a monitor can lie, the patient cannot.',
        bodyAr:
          'اقرأ التخطيط بترتيب: المعدل، الإيقاع، موجة P، وفترة PR، ومركب QRS، وقطعة ST، وموجة T. الإيقاع الطبيعي منتظم مع موجة P قبل كل QRS وQRS ضيق. احسب المعدل من المسافة بين R وR، وقارن التخطيط دائماً بالمريض أمامك — فالجهاز قد يخطئ والمريض لا.',
        keyPoints: [
          'Order: rate, rhythm, P wave, PR interval, QRS, ST segment, T wave',
          'Normal: regular, P before every QRS, narrow QRS',
          'Always compare the tracing with the patient',
        ],
      },
      {
        title: 'Rhythms you must recognise',
        titleAr: 'إيقاعات يجب أن تميّزها',
        bodyEn:
          'Atrial fibrillation is irregularly irregular with no distinct P waves. Ventricular tachycardia is a fast, wide-complex rhythm that can collapse a patient. Complete heart block shows P waves and QRS complexes marching independently. Asystole is a flat line — no electrical activity. Learn these four first; they are the ones that change what you do next.',
        bodyAr:
          'الرجفان الأذيني غير منتظم تماماً بدون موجات P واضحة. تسارع البطين إيقاع سريع بمركب عريض قد يُسقط المريض. الحصار القلبي الكامل تظهر فيه موجات P ومركبات QRS مستقلة عن بعضها. توقف القلب (Asystole) خط مسطح — لا نشاط كهربائي. تعلّم هذه الأربعة أولاً؛ فهي التي تغيّر ما تفعله بعدها.',
        keyPoints: [
          'Atrial fibrillation: irregularly irregular, no distinct P waves',
          'Ventricular tachycardia: fast, wide-complex — can collapse the patient',
          'Complete heart block: P waves and QRS march independently',
        ],
      },
      {
        title: 'Potassium and the ECG',
        titleAr: 'البوتاسيوم وتخطيط القلب',
        bodyEn:
          'The ECG is a window on potassium: high potassium gives peaked T waves, wide QRS and eventually a sine-wave pattern; low potassium gives flattened T waves, a U wave and arrhythmia. In DKA, potassium shifts dangerously as fluids and insulin start, which is why continuous ECG monitoring is required in moderate and severe cases and every T-wave change must be documented and linked to the potassium result.',
        bodyAr:
          'التخطيط نافذة على البوتاسيوم: ارتفاعه يعطي موجات T مدببة وQRS عريضاً، وانخفاضه يعطي تسطح T وموجة U واضطراب نظم. في DKA يتغير البوتاسيوم بشكل خطير مع بدء السوائل والإنسولين، لذلك يلزم تخطيط مستمر في الحالات المتوسطة والشديدة، وتوثيق كل تغير في T وربطه بنتيجة البوتاسيوم.',
        keyPoints: [
          'High potassium: peaked T waves, wide QRS',
          'Low potassium: flattened T waves, U wave, arrhythmia',
          'In DKA, link every T-wave change to the potassium result',
        ],
      },
      {
        title: 'A systematic strip read in six steps',
        titleAr: 'قراءة الشريط بانتظام في ست خطوات',
        draft: true,
        bodyEn:
          'Read every strip in the same order so nothing is skipped. Rate: count the large boxes between R waves (300 divided by the number of boxes) or count complexes in six seconds and multiply by ten. Rhythm: are the R-R intervals regular? P waves: is there one before every QRS, and does it look the same each time? PR interval: normal is 0.12 to 0.20 seconds (three to five small boxes). QRS: narrow is under 0.12 seconds; wide means ventricular origin or a block. QT: prolongation raises the risk of dangerous rhythms, and many drugs lengthen it. Write the six findings down; a pattern you cannot name still has measurements you can report.',
        bodyAr:
          'اقرأ كل شريط بالترتيب نفسه حتى لا يُفوتك شيء. المعدل: عدّ المربعات الكبيرة بين موجات R (300 مقسومة على عددها) أو عدّ الموجات في ست ثوانٍ واضرب في عشرة. النظم: هل الفواصل بين R منتظمة؟ موجات P: هل توجد واحدة قبل كل QRS وبنفس الشكل؟ فترة PR: الطبيعي 0.12 إلى 0.20 ثانية. QRS: الضيق أقل من 0.12 ثانية والواسع يعني منشأ بطينياً أو حصاراً. QT: إطالته ترفع خطر النظم الخطيرة وكثير من الأدوية تطيله. سجّل النتائج الست؛ فحتى نمط لا تستطيع تسميته له قياسات يمكنك الإبلاغ عنها.',
        keyPoints: [
          'Six steps: rate, rhythm, P waves, PR, QRS, QT',
          'Rate shortcut: 300 divided by large boxes between R waves',
          'Report measurements even when you cannot name the rhythm',
        ],
        keyPointsAr: [
          'ست خطوات: المعدل والنظم وموجات P وPR وQRS وQT',
          'اختصار المعدل: 300 على عدد المربعات الكبيرة',
          'أبلغ بالقياسات حتى لو لم تعرف اسم النظم',
        ],
      },
      {
        title: 'ST changes and when to escalate',
        titleAr: 'تغيرات مقطع ST ومتى تصعّد',
        draft: true,
        bodyEn:
          'The ST segment should sit flat on the baseline. Elevation in two neighbouring leads suggests acute injury — treat it as a heart attack until proven otherwise: call the medical team or activate the chest pain pathway, get a 12-lead ECG, give oxygen only if saturation is low, and prepare for reperfusion decisions. Depression or new T-wave inversion suggests ischaemia and still needs urgent review. Do not wait for the full picture in a patient with chest pain: time is myocardium, and the nurse who recognises and escalates a changing ST segment saves the heart.',
        bodyAr:
          'يجب أن يستقر مقطع ST على خط الأساس. ارتفاعه في إطلالتين متجاورتين يوحي بإصابة حادة — عامله كاحتشاء قلب حتى يثبت العكس: نادِ الفريق الطبي أو فعّل مسار ألم الصدر، واطلب رسم قلب باثني عشر اتجاهاً، وأعطِ الأكسجين فقط إن كان التشبع منخفضاً، وجهّز لقرارات إعادة التروية. انخفاض ST أو انقلاب موجة T الجديد يوحي بالإقفار ويحتاج مراجعة عاجلة. لا تنتظر اكتمال الصورة مع مريض ألم صدر: الوقت عضلة قلب، والممرض الذي يتعرف على تغير ST ويصعّده ينقذ القلب.',
        keyPoints: [
          'ST elevation in two neighbouring leads: treat as a heart attack',
          'Activate the chest pain pathway; 12-lead ECG now',
          'Time is myocardium — escalate, do not wait',
        ],
        keyPointsAr: [
          'ارتفاع ST في إطلالتين متجاورتين: عامله كاحتشاء',
          'فعّل مسار ألم الصدر واطلب رسم قلب بـ12 اتجاهاً فوراً',
          'الوقت عضلة قلب — صعّد ولا تنتظر',
        ],
      },
    ],
  },
  {
    id: 'pharm-01',
    level: 5,
    levelName: 'Pharmacology',
    unit: 'Pharmacology',
    title: 'Pharmacology Basics: Drug Safety & the Six Rights',
    subtitle: 'Drug classes, the six rights and high-alert medicines',
    subtitleAr: 'فئات الأدوية والحقوق الستة والأدوية عالية الخطورة',
    durationMin: 16,
    quizSetId: 'quiz-NV-L06-021',
    sections: [
      {
        title: 'How drugs are named and grouped',
        titleAr: 'كيف تُسمى الأدوية وتُجمع؟',
        bodyEn:
          'Every drug has a generic name and often a brand name; nurses use the generic name to avoid confusion. Drugs are grouped by class and by what they do — ACE inhibitors end in "-pril" (lisinopril), angiotensin receptor blockers in "-sartan" (losartan), beta blockers in "-olol" (metoprolol). Learning the suffix often tells you the class, the use and the main side effects.',
        bodyAr:
          'لكل دواء اسم علمي وغالباً اسم تجاري؛ والممرض يستخدم الاسم العلمي لتجنب الالتباس. تُجمع الأدوية حسب فئتها وعملها — مثبطات ACE تنتهي بـ "-pril" مثل ليزينوبريل، وحاصرات مستقبلات الأنجيوتنسين بـ "-sartan" مثل لوسارتان، وحاصرات بيتا بـ "-olol" مثل ميتوبرولول. تعلّم اللاحقة يخبرك غالباً بالفئة والاستخدام والآثار الجانبية الرئيسية.',
        keyPoints: [
          'Use the generic name to avoid confusion',
          'Suffixes hint at the class: -pril, -sartan, -olol',
          'Class predicts use and main side effects',
        ],
      },
      {
        title: 'The six rights of medication administration',
        titleAr: 'الحقوق الستة لإعطاء الدواء',
        bodyEn:
          'Before every dose, check the six rights: right patient, right drug, right dose, right route, right time, and right documentation. Add three checks: when you take the drug out, when you prepare it, and at the bedside before giving it. Two patient identifiers — never a room number — confirm the right patient.',
        bodyAr:
          'قبل كل جرعة تحقق من الحقوق الستة: المريض الصحيح، الدواء الصحيح، الجرعة الصحيحة، الطريق الصحيح، الوقت الصحيح، والتوثيق الصحيح. وأضف ثلاثة فحوصات: عند إخراج الدواء، وعند تحضيره، وعند سرير المريض قبل إعطائه. معرّفان للمريض — وليس رقم الغرفة أبداً — يؤكدان المريض الصحيح.',
        keyPoints: [
          'Six rights: patient, drug, dose, route, time, documentation',
          'Three checks: take out, prepare, at the bedside',
          'Two patient identifiers — never the room number',
        ],
      },
      {
        title: 'High-alert medicines and antidotes',
        titleAr: 'الأدوية عالية الخطورة والترياقات',
        bodyEn:
          'High-alert medicines — insulin, heparin, opioids, chemotherapy — can cause serious harm from a small error, so they need independent double-checks. Know the antidotes: naloxone reverses opioids, protamine sulfate reverses heparin, vitamin K reverses warfarin, and flumazenil reverses benzodiazepines. And never give IV potassium as a rapid bolus — it must go by infusion pump at the protocol rate.',
        bodyAr:
          'الأدوية عالية الخطورة — الإنسولين والهيبارين والمواد الأفيونية والعلاج الكيماوي — قد تسبب ضرراً جسيماً من خطأ صغير، لذلك تحتاج فحصاً مزدوجاً مستقلاً. اعرف الترياقات: النالوكسون يعاكس الأفيونات، والبروتامين سلفات يعاكس الهيبارين، وفيتامين K يعاكس الوارفارين، والفلومازينيل يعاكس البنزوديازيبينات. ولا تعطِ البوتاسيوم الوريدي كجرعة سريعة أبداً — بل بمضخة تسريب بالمعدل المحدد في البروتوكول.',
        keyPoints: [
          'High-alert drugs (insulin, heparin, opioids) need independent double-checks',
          'Naloxone → opioids · Protamine → heparin · Vitamin K → warfarin',
          'Never push IV potassium as a bolus — infusion pump only',
        ],
      },
      {
        title: 'The six rights in practice',
        titleAr: 'الحقوق الست عملياً',
        draft: true,
        bodyEn:
          'The six rights are a moment-by-moment discipline, not a slogan. Right patient: two identifiers, checked against the wristband, every time. Right drug: compare the label with the order three times — when you pick it up, when you prepare it, and at the bedside. Right dose: recalculate anything unusual and have weight-based or high-alert doses independently double-checked. Right route: a wrong-route error can kill, so never force an oral liquid into an IV line. Right time and right documentation: give as scheduled and record immediately after, never before. Any near-miss is a report, not a secret.',
        bodyAr:
          'الحقوق الست انضباط لحظة بلحظة لا شعار. المريض الصحيح: معرّفان يطابقان سوار المعصم في كل مرة. الدواء الصحيح: قارن الملصق بالأمر ثلاث مرات — عند التقاطه وعند تحضيره وعند سرير المريض. الجرعة الصحيحة: أعد حساب أي شيء غير معتاد وافحص الجرعات عالية الخطورة بمراجعة مستقلة. طريقة الإعطاء الصحيحة: خطأ الطريق قد يقتل. الوقت الصحيح والتوثيق الصحيح: أعطِ كما هو مجدول وسجّل فوراً بعد الإعطاء لا قبله. وأي خطأ كاد يقع هو بلاغ لا سر.',
        keyPoints: [
          'Two patient identifiers, checked at the bedside, every time',
          'Check the drug label against the order three times',
          'Document after giving, never before',
        ],
        keyPointsAr: [
          'معرّفان للمريض عند السرير في كل مرة',
          'قارن ملصق الدواء بالأمر ثلاث مرات',
          'وثّق بعد الإعطاء لا قبله',
        ],
      },
      {
        title: 'High-alert medications',
        titleAr: 'الأدوية عالية الخطورة',
        draft: true,
        bodyEn:
          'Some drugs injure badly when they err, so they carry extra safeguards. Insulin, anticoagulants, opioids, concentrated potassium and chemotherapy top the list. Standard defences include independent double checks by two clinicians before administration, standardised concentrations, smart-pump limits, and never storing concentrated potassium in ward stock. For insulin, confirm the type and the recent glucose; for anticoagulants, the latest laboratory values; for opioids, sedation and respiratory rate. If anything about a high-alert dose feels wrong, stop — the pause is the safety net working.',
        bodyAr:
          'بعض الأدوية تؤذي بشدة عند الخطأ فيها فتحمل ضمانات إضافية، وعلى رأسها الإنسولين ومضادات التجلط والأفيونات والبوتاسيوم المركز والعلاج الكيميائي. الضمانات القياسية: فحص مزدوج مستقل من ممارسَين قبل الإعطاء، وتركيزات قياسية، وحدود المضخات الذكية، وعدم تخزين البوتاسيوم المركز في الجناح. للإنسولين أكّد النوع وسكر الدم الحديث، ولمضادات التجلط آخر التحاليل، وللأفيونات التهوية ومعدل التنفس. إذا شعرت أن شيئاً ما خطأ فتوقف — التوقف هو شبكة الأمان وهي تعمل.',
        keyPoints: [
          'High-alert list: insulin, anticoagulants, opioids, concentrated potassium, chemotherapy',
          'Independent double checks before giving high-alert drugs',
          'If a dose feels wrong, stop and check',
        ],
        keyPointsAr: [
          'القائمة عالية الخطورة: الإنسولين ومضادات التجلط والأفيونات والبوتاسيوم المركز والعلاج الكيميائي',
          'فحص مزدوج مستقل قبل إعطاء الأدوية عالية الخطورة',
          'إن بدت الجرعة خطأ فتوقف وتحقق',
        ],
      },
    ],
  },
  {
    id: 'crit-02',
    level: 5,
    levelName: 'Pharmacology',
    unit: 'Endocrine Emergencies',
    title: 'DKA: Diabetic Ketoacidosis',
    subtitle: 'Pathophysiology, fluids and safe insulin use',
    subtitleAr: 'الفيزيولوجيا المرضية والسوائل والاستخدام الآمن للإنسولين',
    durationMin: 25,
    quizSetId: 'dka-distinctive-presentations',
    sections: [
      {
        title: 'Recognition: the training case',
        titleAr: 'التعرف على الحالة: مثال الحالة التدريبية',
        bodyEn:
          'A 24-year-old man with type 1 diabetes for 10 years came to the emergency department after two days of vomiting, diarrhea and abdominal pain. He had stopped taking insulin because he could not eat. He complained of severe thirst and frequent urination, then little urine, and increasing drowsiness. On examination: severe dehydration, deep rapid breathing, acetone odor, diffuse abdominal pain. His glucose was 486 mg/dL, pH 7.18, bicarbonate 10 mEq/L, potassium 5.1 mEq/L, pulse 128/min, blood pressure 92/58 mmHg, respiratory rate 28/min, temperature 37.8 °C, SpO2 97%, GCS 13, urine output below 0.5 mL/kg/hour. The classic triad is hyperglycaemia (above 250 mg/dL), ketosis and metabolic acidosis (pH below 7.30).',
        bodyAr:
          'مريض 24 عاماً، سكري نوع أول منذ 10 سنوات، حضر إلى الطوارئ بعد يومين من قيء وإسهال وآلام بطن، وتوقف عن أخذ الإنسولين لعدم قدرته على الأكل. يشكو من عطش شديد وكثرة تبول ثم قلة بول، وخمول متزايد. عند الفحص: جفاف شديد، تنفس عميق وسريع، رائحة أسيتون، ألم بطن منتشر. سكره 486 ملغ/ديسيلتر، وpH ‏7.18، وبيكربونات 10، وبوتاسيوم 5.1، ونبض 128، وضغط 92/58، وتنفس 28، وحرارة 37.8، وتشبع 97%، وGCS ‏13، وبول أقل من 0.5 مل/كغ/ساعة. الثلاثي الكلاسيكي: ارتفاع السكر (فوق 250)، والكيتونات، والحماض الأيضي (pH أقل من 7.30).',
        keyPoints: [
          'Training case: 24-year-old man, type 1 diabetes for 10 years, stopped insulin while ill',
          'Glucose 486 mg/dL · pH 7.18 · bicarbonate 10 mEq/L · potassium 5.1 mEq/L · GCS 13',
          'Triad: hyperglycaemia + ketosis + metabolic acidosis (pH < 7.30)',
          'Look for Kussmaul breathing, fruity breath, vomiting, abdominal pain, dehydration',
        ],
      },
      {
        title: 'Pathophysiology: why it happens',
        titleAr: 'الفيزيولوجيا المرضية: لماذا يحدث؟',
        bodyEn:
          'DKA starts with severe insulin deficiency together with a rise in counter-regulatory hormones such as glucagon and cortisol. Without insulin, glucose cannot enter cells, so blood glucose rises while cells starve. The body breaks down fat instead, producing acidic ketone bodies. High glucose causes osmotic diuresis — water, sodium, potassium and phosphate are lost in urine and vomiting — so the patient becomes severely dehydrated. Potassium is the trap: total body potassium is depleted even when the first measurement looks normal or high (5.1 mEq/L in the training case). Severity is graded by pH and bicarbonate: mild pH 7.25–7.30 and bicarbonate 15–18, moderate pH 7.00–7.24 and bicarbonate 10–below 15, severe pH below 7.00 and bicarbonate below 10. The training case (pH 7.18, bicarbonate 10) is moderate.',
        bodyAr:
          'يبدأ DKA بنقص شديد في الإنسولين مع ارتفاع هرمونات مضادة مثل الجلوكاجون والكورتيزول. بدون إنسولين لا يدخل الجلوكوز للخلايا، فيرتفع سكر الدم بينما الخلايا جائعة. يحرق الجسم الدهون منتجاً أجساماً كيتونية حمضية. السكر المرتفع يسبب إدرار بول أسموزياً — فيفقد الجسم الماء والصوديوم والبوتاسيوم والفوسفات في البول والقيء — فيحدث جفاف شديد. والبوتاسيوم هو الفخ: إجمالي بوتاسيوم الجسم مستنفد حتى لو بدا القياس الأول طبيعياً أو مرتفعاً (5.1 في مثال الحالة). تُدرَّج الشدة بـpH والبيكربونات: خفيف pH ‏7.25–7.30 وبيكربونات 15–18، ومتوسط pH ‏7.00–7.24 وبيكربونات 10–أقل من 15، وشديد pH أقل من 7.00 وبيكربونات أقل من 10. مثال الحالة (pH ‏7.18 وبيكربونات 10) متوسط.',
        keyPoints: [
          'Severe insulin deficiency + counter-regulatory hormones (glucagon, cortisol)',
          'Fat breakdown produces acidic ketones; osmotic diuresis causes severe dehydration',
          'Total body potassium is depleted even when the first value looks normal or high (5.1 mEq/L)',
          'Moderate DKA: pH 7.00–7.24 and bicarbonate 10–below 15 mEq/L — the training case',
        ],
      },
      {
        title: 'ABCDE assessment',
        titleAr: 'التقييم ABCDE',
        bodyEn:
          'Assess in ABCDE order. Airway: patency, ability to protect it, vomiting — coma, repeated vomiting or loss of the gag reflex are red flags. Breathing: deep rapid (Kussmaul) breathing, rate 28/min in the training case, SpO2 97%. Circulation: pulse 128/min, blood pressure 92/58 mmHg, cold limbs, severe dehydration — tachycardia, hypotension and ECG changes from potassium are red flags. Disability: GCS 13 and increasing drowsiness — any fall in consciousness needs immediate reporting. Exposure: temperature 37.8 °C, acetone odor, diffuse abdominal pain; check for a trigger such as infection. In the first hour: ABCDE assessment with cardiac and saturation monitoring, a large-bore IV cannula, blood samples (glucose, ketones, blood gases, electrolytes, kidney function, blood count, cultures if infection is suspected), immediate capillary glucose and ECG, IV fluids by physician order, a urinary catheter when needed, and informing the physician and intensive care unit when the case is severe or consciousness is disturbed.',
        bodyAr:
          'قيّم بترتيب ABCDE. مجرى الهواء: الانفتاح والقدرة على حمايته والقيء — الغيبوبة والقيء المتكرر وفقدان منعكس البلع علامات خطر. التنفس: تنفس كوسماول العميق السريع، معدل 28 في مثال الحالة، وتشبع 97%. الدورة الدموية: نبض 128 وضغط 92/58 وأطراف باردة وجفاف شديد — تسرع القلب وهبوط الضغط وتغيرات تخطيط القلب من البوتاسيوم علامات خطر. الوعي: GCS ‏13 وخمول متزايد — أي تدهور في الوعي يحتاج إبلاغاً فورياً. الفحص العام: حرارة 37.8 ورائحة أسيتون وألم بطن منتشر؛ وابحث عن محفز كالعدوى. في الساعة الأولى: تقييم ABCDE مع مراقبة قلب وتشبع، وكانيولا وريدية كبيرة، وتحاليل دم (سكر وكيتون وغازات وأملاح ووظائف كلى وصورة دم وزرع عند اشتباه عدوى)، وسكر شعيري فوري وتخطيط قلب، وسوائل وريدية حسب أمر الطبيب، وقسطرة بولية عند الحاجة، وإبلاغ الطبيب والعناية المركزة عند الشدة أو اضطراب الوعي.',
        keyPoints: [
          'A: airway patency and vomiting · B: Kussmaul breathing, rate 28/min',
          'C: pulse 128/min, BP 92/58 mmHg, severe dehydration',
          'D: GCS 13, increasing drowsiness · E: temperature 37.8 °C, acetone odor',
          'First hour: ABCDE, large-bore IV, bloods, capillary glucose, ECG, fluids',
        ],
      },
      {
        title: 'Fluid & insulin management — the potassium safety rule',
        titleAr: 'إدارة السوائل والإنسولين — قاعدة أمان البوتاسيوم',
        bodyEn:
          'Fluids come first: IV isotonic fluids (0.9% NaCl) by physician order restore circulation and perfusion — document the start time. Then potassium, then insulin. The safety rule: do not start the insulin infusion before knowing the potassium. If potassium is very low, insulin is postponed and potassium is replaced first by physician order, because insulin drives potassium into the cells and may cause a life-threatening arrhythmia. Check the potassium result before starting insulin and before every adjustment, and confirm urine output exists before giving IV potassium. Never mix or push IV potassium as a rapid bolus; use an infusion pump and only the concentration and rate in the protocol. Monitor the ECG continuously: peaked T waves with high potassium, flattened T waves with a U wave with low potassium.',
        bodyAr:
          'السوائل أولاً: سوائل وريدية متساوية التوتر (0.9% NaCl) حسب أمر الطبيب لاستعادة الدورة والتروية — ووثّق وقت البدء. ثم البوتاسيوم، ثم الإنسولين. قاعدة الأمان: لا تبدأ تسريب الإنسولين قبل معرفة البوتاسيوم. إذا كان البوتاسيوم منخفضاً جداً يؤجل الإنسولين ويُعوض البوتاسيوم أولاً حسب أمر الطبيب، لأن الإنسولين يدفع البوتاسيوم داخل الخلايا وقد يسبب اضطراب نظم مهدداً للحياة. تحقق من نتيجة البوتاسيوم قبل بدء الإنسولين وقبل كل تعديل، وتأكد من وجود إخراج بولي قبل إعطاء البوتاسيوم الوريدي. لا تخلط البوتاسيوم الوريدي ولا تدفعه كجرعة سريعة أبداً؛ استخدم مضخة تسريب وبالتركيز والمعدل المحددين في البروتوكول فقط. راقب تخطيط القلب باستمرار: موجات T مدببة مع ارتفاع البوتاسيوم، ومسطحة مع موجة U مع انخفاضه.',
        keyPoints: [
          'Fluids first (0.9% NaCl), then potassium, then insulin',
          'NEVER start insulin before knowing the potassium — insulin drives K+ into cells',
          'Confirm urine output before IV potassium; never push IV potassium as a bolus',
          'ECG: peaked T waves (high K+) · flattened T waves + U wave (low K+)',
        ],
      },
      {
        title: 'Monitoring',
        titleAr: 'المراقبة والرصد',
        bodyEn:
          'Monitor hourly: capillary blood glucose (report a fall faster than 50–70 mg/dL per hour, or below 100, or below 70 — treat as hypoglycaemia by protocol), vital signs and GCS (every 15 minutes, then hourly), and intake, output and urine (urine below 0.5 mL/kg/hour for two consecutive hours: check the catheter and fluids and inform the physician). Check potassium, electrolytes and blood gases usually every 2–4 hours, and blood ketones by protocol — if ketones stay high although glucose falls, insulin is still needed, with IV glucose by physician order. Use continuous ECG and cardiac monitoring in moderate and severe cases, and document any change in the T wave or heart rhythm linked to the potassium result. DKA is resolved when pH is above 7.30, bicarbonate is 15 or more and improving, ketones are clearly falling, the anion gap is closing, glucose is controlled with the ability to eat and drink, and consciousness, perfusion and urine are normal. A fall in glucose alone is not proof of recovery — monitoring continues until the acidosis and ketones clear.',
        bodyAr:
          'راقب كل ساعة: سكر الدم الشعيري (أبلغ عن نزول أسرع من 50–70 ملغ/ديسيلتر في الساعة، أو أقل من 100، أو أقل من 70 — عالج كهبوط سكر حسب البروتوكول)، والعلامات الحيوية وGCS (كل 15 دقيقة ثم كل ساعة)، والمدخلات والمخرجات والبول (بول أقل من 0.5 مل/كغ/ساعة لساعتين متتاليتين: راجع القسطرة والسوائل وأبلغ الطبيب). قِس البوتاسيوم والأملاح وغازات الدم غالباً كل 2–4 ساعات، وكيتونات الدم حسب البروتوكول — فاستمرار ارتفاعها رغم نزول السكر يعني استمرار الحاجة للإنسولين مع جلوكوز وريدي حسب أمر الطبيب. استخدم تخطيطاً ومراقبة قلب مستمرين في الحالات المتوسطة والشديدة، ووثّق أي تغير في موجة T أو نظم القلب واربطه بنتيجة البوتاسيوم. يزول DKA عندما يكون pH فوق 7.30 والبيكربونات 15 أو أكثر وتتحسن، والكيتونات تنخفض بوضوح، والفجوة الأنيونية تُغلق، والسكر مضبوط مع القدرة على الأكل والشرب، والوعي والتروية والبول طبيعية. نزول السكر وحده ليس دليل شفاء — يستمر الرصد حتى يزول الحماض والكيتون.',
        keyPoints: [
          'Hourly: glucose, vitals/GCS, intake/output and urine',
          'Potassium, electrolytes and ABG usually every 2–4 hours; ketones by protocol',
          'Urine below 0.5 mL/kg/hour for two hours: check catheter and fluids, inform physician',
          'Resolved when pH > 7.30, HCO3 ≥ 15, ketones falling — glucose fall alone is not recovery',
        ],
      },
      {
        title: 'Patient education: Sick Day Rules',
        titleAr: 'تثقيف المريض: قواعد أيام المرض',
        bodyEn:
          'This episode was triggered by stopping insulin while ill and not eating. Before discharge, teach the Sick Day Rules and confirm them with teach-back — the patient or caregiver explains in their own words: never stop basal insulin, even if you do not eat, and ask the diabetes team about correction doses; measure glucose and ketones during illness; and know the signs for seeking emergency care (vomiting, abdominal pain, deep rapid breathing, fruity breath, drowsiness, very high glucose or ketones). Review the insulin pen or pump, injection technique, injection sites, insulin storage and expiry date. The six NANDA diagnoses behind this lesson — Deficient Fluid Volume, Ineffective Breathing Pattern, Risk for Electrolyte Imbalance, Risk for Injury / Acute Confusion, Acute Pain / Nausea, and Deficient Knowledge: Sick Day Rules — are covered in full in the DKA nursing care plan.',
        bodyAr:
          'حدثت هذه النوبة بسبب إيقاف الإنسولين أثناء المرض وعدم الأكل. قبل الخروج علّم قواعد أيام المرض وتأكد منها بطريقة إعادة الشرح — يشرح المريض أو مقدّم الرعاية بكلماته: لا توقف الإنسولين القاعدي أبداً حتى لو لم تأكل، واسأل فريق السكري عن جرعات التصحيح؛ وقِس السكر والكيتونات أثناء المرض؛ واعرف علامات طلب الرعاية الطارئة (القيء وألم البطن والتنفس العميق السريع ورائحة الفاكهة والخمول والسكر أو الكيتونات المرتفعة جداً). راجع قلم أو مضخة الإنسولين وتقنية الحقن ومواضعه وتخزين الإنسولين وتاريخ صلاحيته. التشخيصات التمريضية الستة NANDA وراء هذا الدرس — نقص حجم السوائل، ونمط تنفس غير فعال، وخطر اختلال الكهارل، وخطر الإصابة / الارتباك الحاد، وألم حاد / غثيان، ونقص المعرفة: قواعد أيام المرض — مشروحة بالكامل في خطة رعاية DKA.',
        keyPoints: [
          'Never stop basal insulin, even if you do not eat',
          'Measure glucose and ketones during illness; know the emergency signs',
          'Confirm teaching with teach-back before discharge',
          'Review pen/pump, technique, sites, storage and expiry date',
        ],
      },
    ],
  },
  {
    id: 'cardio-03',
    level: 4,
    levelName: 'Health Assessment',
    unit: 'Cardiovascular Assessment',
    title: 'Cardiac Emergencies: Chest Pain & Heart Failure',
    subtitle: 'Chest pain, heart failure and what to do first',
    subtitleAr: 'ألم الصدر وفشل القلب وما يجب فعله أولاً',
    durationMin: 20,
    quizSetId: 'quiz-NV-L08-005',
    sections: [
      {
        title: 'Chest pain: act fast',
        titleAr: 'ألم الصدر: تصرّف بسرعة',
        bodyEn:
          'Chest pain that is crushing or pressing, radiates to the jaw or left arm, and comes with sweating, nausea or breathlessness must be treated as a possible myocardial infarction until proven otherwise. Stop the patient\'s activity, sit them down, assess airway and breathing, check vital signs and oxygen saturation, obtain a 12-lead ECG and notify the physician immediately. Do not leave the patient alone and do not wait for the pain to pass.',
        bodyAr:
          'ألم الصدر الساحق أو الضاغط الذي ينتشر إلى الفك أو الذراع اليسرى ويصاحبه تعرق أو غثيان أو ضيق نفس يجب التعامل معه كاحتشاء عضلة قلب محتمل حتى يثبت العكس. أوقف نشاط المريض وأجلسه وقيّم مجرى الهواء والتنفس والعلامات الحيوية وتشبع الأكسجين واعمل تخطيط قلب 12 قناة وبلّغ الطبيب فوراً. لا تترك المريض وحده ولا تنتظر زوال الألم.',
        keyPoints: [
          'Crushing chest pain + radiation to jaw/arm + sweating/nausea = possible MI',
          'Stop activity, sit the patient down, assess ABCs and vital signs',
          'Obtain a 12-lead ECG and notify the physician immediately',
        ],
      },
      {
        title: 'Heart failure: signs to recognise',
        titleAr: 'فشل القلب: علامات يجب تمييزها',
        bodyEn:
          'Heart failure means the heart cannot pump enough blood to meet the body\'s needs. The distinctive presentation is orthopnea and paroxysmal nocturnal dyspnea — breathlessness when lying flat and waking up gasping at night — together with ankle edema, raised jugular venous pressure, fatigue and a persistent cough. A sudden weight gain of 2 kg in two days or 3 kg in a week usually means fluid retention and must be reported.',
        bodyAr:
          'فشل القلب يعني أن القلب لا يستطيع ضخ دم كافٍ لاحتياجات الجسم. العرض المميز هو ضيق النفس عند الاستلقاء والاستيقاظ ليلاً يلهث طلباً للهواء، مع تورم الكاحلين واحتقان أوردة الرقبة والإرهاق والسعال المستمر. زيادة وزن مفاجئة 2 كغ في يومين أو 3 كغ في أسبوع تعني غالباً احتباس سوائل ويجب التبليغ عنها.',
        keyPoints: [
          'Hallmarks: orthopnea, paroxysmal nocturnal dyspnea, ankle edema, raised JVP',
          'Sudden weight gain (2 kg in 2 days) means fluid retention — report it',
          'Fatigue and a persistent cough are common early signs',
        ],
      },
      {
        title: 'What the nurse does first',
        titleAr: 'ما الذي يفعله الممرض أولاً؟',
        bodyEn:
          'In any cardiac emergency, follow the ABCs: airway, breathing, circulation. Give oxygen if ordered and the saturation is low, attach the cardiac monitor, record a full set of vital signs and keep the patient still and calm. Note the exact time the pain started, what the patient was doing, and what relieves or worsens it — the physician will ask. Document everything, including the ECG time and who was notified, and stay with the patient until help arrives.',
        bodyAr:
          'في أي طارئ قلبي اتبع ABCs: مجرى الهواء والتنفس والدورة الدموية. أعطِ الأكسجين إن طُلب وكان التشبع منخفضاً، وصِل جهاز مراقبة القلب، وسجّل مجموعة كاملة من العلامات الحيوية، وأبقِ المريض هادئاً بلا حركة. دوّن وقت بدء الألم بالضبط وما كان يفعله المريض وما يخففه أو يزيده — فسيسأل الطبيب عن ذلك. وثّق كل شيء بما فيه وقت التخطيط ومن أُبلغ، وابقَ مع المريض حتى وصول المساعدة.',
        keyPoints: [
          'ABCs first: airway, breathing, circulation',
          'Oxygen if ordered, cardiac monitor on, full vital signs recorded',
          'Record pain onset time, triggers, relieving factors and who was notified',
        ],
      },
    ],
  },
  {
    id: 'crit-01',
    level: 5,
    levelName: 'Critical Care',
    unit: 'Critical Care',
    title: 'Shock Recognition: Types & First Response',
    subtitle: 'Hypovolemic, cardiogenic, distributive and obstructive shock',
    subtitleAr: 'أنواع الصدمة: نقص الحجم والقلبية والتوزيعية والانسدادية',
    durationMin: 20,
    quizSetId: 'quiz-NV-L14-014',
    sections: [
      {
        title: 'What shock is',
        titleAr: 'ما هي الصدمة؟',
        bodyEn:
          'Shock is not low blood pressure alone — it is inadequate tissue perfusion: the organs are not getting enough oxygen and nutrients. The earliest warning is often a rising heart rate with a falling blood pressure, before the patient looks unwell. Other early signs are restlessness or confusion, cool clammy pale skin, a prolonged capillary refill time (over 2 seconds), and falling urine output. Shock is always an emergency: recognise it early and call for help.',
        bodyAr:
          'الصدمة ليست انخفاض ضغط الدم وحده — بل نقص تروية الأنسجة: الأعضاء لا تحصل على أكسجين ومغذيات كافية. أقدم إنذار غالباً هو تسارع النبض مع هبوط الضغط قبل أن يبدو المريض متعباً. ومن العلامات المبكرة الأخرى: القلق أو الارتباك وبرودة الجلد ورطوبته وشحوبه وطول زمن إعادة امتلاء الشعيرات (أكثر من ثانيتين) وقلة إخراج البول. الصدمة طارئ دائماً: ميّزها مبكراً واطلب المساعدة.',
        keyPoints: [
          'Shock = inadequate tissue perfusion, not just low blood pressure',
          'Earliest warning: rising heart rate with falling blood pressure',
          'Confusion, cool clammy skin, refill over 2 seconds, falling urine output',
        ],
      },
      {
        title: 'The four types of shock',
        titleAr: 'أنواع الصدمة الأربعة',
        bodyEn:
          'Hypovolemic shock follows fluid loss — bleeding or severe dehydration — with cold clammy skin and a thready pulse. Cardiogenic shock follows pump failure, for example after a large myocardial infarction, with chest pain, breathlessness and a weak pulse. Distributive shock includes septic shock (infection with organ dysfunction) and anaphylactic shock (minutes after a sting, drug or food, with urticaria, lip and tongue swelling, wheeze and hypotension) — the skin is often warm and flushed early on. Obstructive shock is a mechanical block, such as a tension pneumothorax or cardiac tamponade (Beck\'s triad: hypotension, raised jugular venous pressure and muffled heart sounds).',
        bodyAr:
          'صدمة نقص الحجم تتبع فقدان سوائل — نزيف أو جفاف شديد — مع جلد بارد رطب ونبض خيطي. الصدمة القلبية تتبع فشل المضخة، مثلاً بعد احتشاء كبير، مع ألم صدري وضيق نفس ونبض ضعيف. الصدمة التوزيعية تشمل الإنتانية (عدوى مع خلل أعضاء) والتحسسية (بعد لدغة أو دواء أو طعام بدقائق، مع شرى وتورم شفاه ولسان وأزيز وهبوط ضغط) — والجلد غالباً دافئ محمر في البداية. الصدمة الانسدادية انسداد ميكانيكي مثل الاسترواح الصدري الضاغط أو الانصباب التاموري (ثالوث بيك: هبوط ضغط واحتقان أوردة رقبة وخفوت أصوات القلب).',
        keyPoints: [
          'Hypovolemic: fluid loss (bleeding, dehydration) — cold, clammy, thready pulse',
          'Cardiogenic: pump failure (e.g. large MI) — chest pain, breathlessness, weak pulse',
          'Distributive: septic and anaphylactic — often warm, flushed skin early',
          'Obstructive: mechanical block (tension pneumothorax, tamponade, Beck\'s triad)',
        ],
      },
      {
        title: 'First response: ABCs, fluids, reporting',
        titleAr: 'الاستجابة الأولى: ABCs والسوائل والتبليغ',
        bodyEn:
          'First response follows the ABCs: secure the airway, assess breathing and give oxygen if ordered, then circulation — attach the monitor, record vital signs and check capillary refill and urine output. Lay the patient flat and keep them warm; do not give food or drink. IV fluids are usually ordered to restore circulation, and the underlying cause must be treated — stop the bleeding, treat the infection, give intramuscular epinephrine immediately in anaphylaxis. Report early: shock is easier to reverse in the first hour than after organs start to fail.',
        bodyAr:
          'الاستجابة الأولى تتبع ABCs: أمّن مجرى الهواء وقيّم التنفس وأعطِ الأكسجين إن طُلب، ثم الدورة الدموية — صِل جهاز المراقبة وسجّل العلامات الحيوية وراجع زمن امتلاء الشعيرات وإخراج البول. أرقِد المريض مسطحاً ودفّئه ولا تعطِه طعاماً أو شراباً. تُطلب السوائل الوريدية عادة لاستعادة الدورة، ويجب علاج السبب — أوقف النزيف وعالج العدوى وأعطِ الإبينفرين العضلي فوراً في الصدمة التحسسية. بلّغ مبكراً: عكس الصدمة أسهل في الساعة الأولى من بعد بدء فشل الأعضاء.',
        keyPoints: [
          'ABCs: airway, breathing, oxygen if ordered, monitor and vital signs',
          'Lay the patient flat, keep them warm, nothing by mouth',
          'Treat the cause: stop bleeding, treat infection, IM epinephrine in anaphylaxis',
        ],
      },
    ],
  },
  {
    id: 'crit-03',
    level: 5,
    levelName: 'Critical Care',
    unit: 'Critical Care',
    title: 'Sepsis Basics: Recognition & the First Hour',
    subtitle: 'qSOFA, cultures and the first hour of care',
    subtitleAr: 'qSOFA والزرع والساعة الأولى من الرعاية',
    durationMin: 18,
    quizSetId: 'quiz-NV-L04-038',
    sections: [
      {
        title: 'What sepsis is',
        titleAr: 'ما هو الإنتان؟',
        bodyEn:
          'Sepsis is life-threatening organ dysfunction caused by a dysregulated host response to infection. In plain terms: an infection that has escaped local control and is now damaging organs. It can start from pneumonia, a urinary infection, an abdominal infection or an infected wound. The patient may have a fever or be unusually cold, a fast heart rate, fast breathing, confusion and low blood pressure that does not respond to fluids. Sepsis can progress to septic shock within hours — speed matters more than anything.',
        bodyAr:
          'الإنتان خلل أعضاء مهدد للحياة بسبب استجابة مضطربة من الجسم للعدوى. ببساطة: عدوى خرجت عن السيطرة الموضعية وبدأت تضر الأعضاء. قد يبدأ من التهاب رئوي أو التهاب بول أو عدوى بطنية أو جرح ملوث. قد يكون المريض محموماً أو بارداً بشكل غير عادي مع تسارع قلب وتنفس وارتباك وهبوط ضغط لا يستجيب للسوائل. وقد يتطور إلى صدمة إنتانية خلال ساعات — السرعة أهم من أي شيء.',
        keyPoints: [
          'Sepsis = infection + organ dysfunction from a dysregulated response',
          'Common sources: lungs, urinary tract, abdomen, infected wounds',
          'It can progress to septic shock within hours',
        ],
      },
      {
        title: 'Recognising sepsis: qSOFA',
        titleAr: 'تمييز الإنتان: qSOFA',
        bodyEn:
          'The quick SOFA (qSOFA) score flags patients at risk with three bedside signs: respiratory rate of 22 or more per minute, systolic blood pressure of 100 mmHg or less, and altered mental status (GCS below 15). Two or more signs mean a high risk of poor outcome — escalate immediately. A raised lactate also signals poor tissue perfusion. Do not wait for all the signs to appear: a new confusion with fever and tachycardia after an infection is enough to act.',
        bodyAr:
          'مقياس qSOFA السريع يحدد المرضى المعرضين للخطر بثلاث علامات سريرية: معدل تنفس 22 أو أكثر في الدقيقة، وضغط انقباضي 100 أو أقل، وتغير في الحالة العقلية (GCS أقل من 15). علامتان أو أكثر تعنيان خطراً عالياً — صعّد فوراً. واللاكتات المرتفع أيضاً يشير إلى ضعف تروية الأنسجة. لا تنتظر ظهور كل العلامات: ارتباك جديد مع حمى وتسارع قلب بعد عدوى يكفي للتصرف.',
        keyPoints: [
          'qSOFA: respiratory rate ≥ 22, systolic BP ≤ 100, GCS < 15',
          'Two or more qSOFA signs = high risk — escalate immediately',
          'Raised lactate signals poor tissue perfusion',
        ],
      },
      {
        title: 'The first hour: cultures, antibiotics, fluids',
        titleAr: 'الساعة الأولى: الزرع والمضادات والسوائل',
        bodyEn:
          'The first hour of sepsis care is a bundle: take blood cultures before antibiotics when it does not delay them, give broad-spectrum antibiotics as ordered, give IV fluids to restore perfusion, measure lactate, and monitor urine output and vital signs closely. Record the exact times of cultures, antibiotics and fluids — every minute of delay in antibiotics increases the risk of death. After the first hour, keep monitoring: repeat lactate, watch for falling blood pressure, and report any deterioration at once.',
        bodyAr:
          'الساعة الأولى من رعاية الإنتان حزمة متكاملة: خذ زرع الدم قبل المضادات عندما لا يؤخرها، وأعطِ مضادات واسعة الطيف حسب الأمر، وأعطِ سوائل وريدية لاستعادة التروية، وقِس اللاكتات، وراقب إخراج البول والعلامات الحيوية عن قرب. سجّل أوقات الزرع والمضادات والسوائل بالضبط — فكل دقيقة تأخير في المضادات تزيد خطر الوفاة. وبعد الساعة الأولى واصل المراقبة: أعد قياس اللاكتات وراقب هبوط الضغط وبلّغ عن أي تدهور فوراً.',
        keyPoints: [
          'First hour: blood cultures, broad-spectrum antibiotics, IV fluids, lactate',
          'Take cultures before antibiotics only if it causes no delay',
          'Record exact times — every minute of antibiotic delay raises the risk',
        ],
      },
    ],
  },
];
