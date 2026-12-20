// NurseVerse V3 — quiz sets.
// Set 1 is the real 12-question review quiz from 'DKA — Nursing Care Plan +
// Distinctive Presentations' (NurseVerse V3): 7 questions on the DKA plan,
// 5 on distinctive presentations, with the official answer key. Sets 2 and 3
// are authored from the same two verified sources only — no invented diseases.
import type { QuizSet } from './types';

export const QUIZ_SETS: QuizSet[] = [
  {
    id: 'dka-distinctive-presentations',
    title: 'DKA & Distinctive Presentations',
    titleAr: 'الحماض الكيتوني السكري والعرض المميز للأمراض',
    description:
      '12 multiple-choice questions — 7 on the DKA nursing care plan and 5 on distinctive disease presentations. Answer from memory first, then check the key. 10 or more means an excellent review.',
    descriptionAr:
      '12 سؤال اختيار من متعدد — 7 عن خطة رعاية DKA و5 عن العرض المميز للأمراض. جاوب من ذاكرتك الأول، وبعدين راجع مفتاح الإجابات. 10 أو أكثر يعني المراجعة ممتازة.',
    category: 'Review Quiz',
    level: 5,
    questions: [
      {
        id: 'dka-q01',
        question:
          'A 24-year-old patient with type 1 diabetes has blood glucose 486 mg/dL, venous pH 7.18, bicarbonate 10 mEq/L and GCS 13. How is the severity of DKA classified in the training case?',
        questionAr:
          'مريض 24 سنة، سكري نوع أول، سكر 486 ملغ/ديسيلتر، pH وريدي 7.18، بيكربونات 10، GCS 13. ما تصنيف شدة الـ DKA في مثال الحالة التدريبية؟',
        options: ['Mild', 'Moderate', 'Severe', 'Cannot be classified from these values'],
        optionsAr: ['خفيفة', 'متوسطة', 'شديدة', 'لا يمكن تصنيفها من هذه القيم'],
        correctIndex: 1,
        explanation:
          'pH 7.18 falls in the 7.00–7.24 range and bicarbonate 10 in the moderate range; the DKA file describes the case in SBAR as moderate DKA.',
        explanationAr:
          'pH 7.18 يقع في نطاق 7.00–7.24، والبيكربونات 10 في نطاق المتوسطة، وملف الـ DKA يصف المثال في SBAR بأنه DKA متوسط الشدة.',
      },
      {
        id: 'dka-q02',
        question: 'What is the top-priority nursing diagnosis in the DKA care plan?',
        questionAr: 'ما التشخيص التمريضي صاحب الأولوية القصوى الأولى في خطة الـ DKA؟',
        options: [
          'Acute pain and nausea',
          'Deficient Fluid Volume',
          'Deficient knowledge and Sick Day Rules',
          'Ineffective Breathing Pattern',
        ],
        optionsAr: [
          'ألم حاد وغثيان',
          'نقص حجم السوائل Deficient Fluid Volume',
          'نقص المعرفة وقواعد أيام المرض',
          'نمط تنفس غير فعال',
        ],
        correctIndex: 1,
        explanation:
          'The order follows life-threatening severity: fluids and circulation first, then breathing and the acid state.',
        explanationAr:
          'الترتيب يتبع خطورة تهديد الحياة: السوائل والدورة الدموية أولًا، ثم التنفس والحماض.',
      },
      {
        id: 'dka-q03',
        question: 'Why does the plan state: "Do not start the insulin infusion before knowing the potassium"?',
        questionAr:
          'لماذا تنص الخطة على: «لا يبدأ تسريب الإنسولين قبل معرفة البوتاسيوم»؟',
        options: [
          'Because insulin raises blood potassium sharply, pushing potassium out of cells into the bloodstream and causing dangerous hyperkalaemia',
          'Because insulin drives potassium into the cells, so it falls suddenly and may cause a life-threatening arrhythmia',
          'Because insulin only works properly when potassium is high, and is wasted completely if potassium level is low or normal',
          'Because measuring potassium removes the need for insulin altogether, since correcting potassium alone resolves the ketoacidosis fully',
        ],
        optionsAr: [
          'لأن الإنسولين يرفع البوتاسيوم في الدم بشدة دافعاً البوتاسيوم خارج الخلايا لمجرى الدم مسبباً فرطاً خطيراً',
          'لأن الإنسولين يدفع البوتاسيوم داخل الخلايا فينخفض فجأة وقد يسبب اضطراب نظم مهددًا للحياة',
          'لأن الإنسولين لا يعمل إلا مع بوتاسيوم مرتفع ويضيع تماماً إن كان البوتاسيوم منخفضاً أو طبيعياً',
          'لأن قياس البوتاسيوم يلغي الحاجة للإنسولين تماماً إذ تصحيح البوتاسيوم وحده يزيل الحماض الكيتوني',
        ],
        correctIndex: 1,
        explanation:
          'Potassium falls rapidly once insulin starts, even though the first measurement may look normal or high, and a sudden fall may cause a life-threatening arrhythmia.',
        explanationAr:
          'فينخفض البوتاسيوم بسرعة رغم أن قياسه الأول قد يبدو طبيعيًا أو مرتفعًا، وقد يسبب اضطراب نظم مهددًا للحياة.',
      },
      {
        id: 'dka-q04',
        question: 'On the ECG of a patient with DKA, what indicates low potassium?',
        questionAr: 'في تخطيط القلب لمريض DKA، ما الذي يدل على انخفاض البوتاسيوم؟',
        options: [
          'Peaked T waves on ECG tracing',
          'Flattened T wave with a U wave',
          'Widened QRS complex only present',
          'Absent P wave before each QRS complex on the tracing',
        ],
        optionsAr: [
          'قمم T مدببة في تخطيط القلب',
          'تسطح موجة T وظهور موجة U',
          'اتساع QRS فقط دون غيره',
          'غياب موجة P قبل كل مركب QRS في التخطيط',
        ],
        correctIndex: 1,
        explanation:
          'Flattened T waves with a U wave mean low potassium. Peaked T waves mean high potassium — remember the difference: peaked = high, flat + U = low.',
        explanationAr:
          'أما قمم T المدببة فتدل على ارتفاع البوتاسيوم — احفظ الفرق: مدببة = مرتفع، مسطحة + U = منخفض.',
      },
      {
        id: 'dka-q05',
        question: 'When do we say the DKA has resolved? Which of the following is one of the improvement criteria in the plan?',
        questionAr: 'متى نقول إن الـ DKA زالت؟ أي مما يلي من معايير التحسن حسب الخطة؟',
        options: [
          'Glucose falling to normal on its own + appetite returning + vomiting stopped, whatever ketones remain',
          'pH above 7.30 + bicarbonate 15 or more + gradual closure of the anion gap and falling ketones',
          'Vomiting stopping only + drinking normally + walking about, even if acidosis remains severe',
          'Appetite returning + glucose normal + thirst resolved, whatever pH and bicarbonate show',
        ],
        optionsAr: [
          'نزول السكر وحده إلى الطبيعي + عودة الشهية + توقف القيء مهما بقيت الكيتونات مرتفعة في دم المريض',
          'pH أعلى من 7.30 + بيكربونات 15 أو أكثر + إغلاق الفجوة الأنيونية تدريجيًا وانخفاض الكيتونات',
          'توقف القيء فقط + شرب طبيعي + مشي حول الجناح حتى لو بقي الحماض شديداً',
          'عودة الشهية للأكل + سكر طبيعي + زوال العطش مهما أظهرت الحموضة والبيكربونات',
        ],
        correctIndex: 1,
        explanation:
          'The plan states explicitly: a fall in glucose alone is not proof of recovery — monitoring continues until the acidosis and ketones clear.',
        explanationAr:
          'الخطة تنص صراحة: لا يعد نزول السكر وحده دليلًا على الشفاء — يستمر الرصد حتى يزول الحماض والكيتون.',
      },
      {
        id: 'dka-q06',
        question: 'Which signs should make you suspect cerebral edema during DKA treatment?',
        questionAr: 'أي علامات تستدعي الاشتباه في وذمة دماغية أثناء علاج DKA؟',
        options: [
          'Severe thirst + frequent urination + dry mouth and sunken eyes continuing despite fluid replacement and insulin infusion running now today',
          'New severe headache + repeated vomiting + deteriorating consciousness after initial improvement + slow pulse with high blood pressure',
          'Abdominal pain improving steadily as the acidosis improves + nausea settling + breathing slower and shallower now',
          'Sweating + tremor + hunger and palpitations with glucose below 70 during insulin infusion treatment in hospital ward',
        ],
        optionsAr: [
          'عطش شديد + كثرة تبول + فم جاف وعينان غائرتان مستمرة رغم تعويض السوائل وتسريب الإنسولين',
          'صداع شديد جديد + قيء متكرر + تدهور وعي بعد تحسن أولي + بطء نبض مع ارتفاع ضغط',
          'ألم بطن يتحسن مع تحسن الحماض + غثيان يهدأ + تنفس يصبح أبطأ وأقل عمقاً',
          'تعرق + رعشة + جوع مع سكر أقل من 70 أثناء تسريب الإنسولين بالمستشفى',
        ],
        correctIndex: 1,
        explanation:
          'Action: emergency reporting, raise the head of the bed 30 degrees, and prepare transfer to intensive care.',
        explanationAr:
          'التصرف: إبلاغ طارئ ورفع رأس السرير 30 درجة وتجهيز نقل للعناية.',
      },
      {
        id: 'dka-q07',
        question: 'What is the most important Sick Day Rule to teach a patient with diabetes before discharge?',
        questionAr: 'ما قاعدة أيام المرض (Sick Day Rules) الأهم في تعليم مريض السكري قبل الخروج؟',
        options: [
          'Stop basal insulin completely if you do not eat anything at all during illness days at home alone',
          'Never stop basal insulin even if you do not eat, and measure glucose and ketones during illness',
          'Drink only sweetened fluids throughout illness and avoid measuring glucose or ketones at all',
          'Wait until the vomiting stops completely before measuring glucose or ketones during illness',
        ],
        optionsAr: [
          'أوقف الإنسولين القاعدي تماماً إذا لم تأكل شيئاً إطلاقاً أثناء أيام المرض بالمنزل',
          'لا توقف الإنسولين القاعدي أبدًا حتى لو لم تأكل، وقس السكر والكيتون أثناء المرض',
          'اشرب سوائل محلاة فقط طوال المرض وتجنب قياس السكر أو الكيتون',
          'انتظر حتى يزول القيء تماماً قبل قياس السكر أو الكيتون أثناء المرض',
        ],
        correctIndex: 1,
        explanation:
          'Never stop basal insulin, and measure glucose every 2–4 hours and ketones if glucose is high or there is nausea and abdominal pain.',
        explanationAr:
          'مع قياس السكر كل 2–4 ساعات والكيتون إذا كان السكر مرتفعًا أو مع غثيان وألم بطن.',
      },
      {
        id: 'dka-q08',
        question:
          'An elderly patient with type 2 diabetes has glucose above 600 mg/dL, severe dehydration and confusion, without ketones. What is the most likely diagnosis?',
        questionAr:
          'مسن سكري نوع ثانٍ، سكر فوق 600، جفاف وتشوش شديد، بدون كيتونات. التشخيص الأرجح؟',
        options: [
          'DKA — diabetic ketoacidosis with ketones',
          'Hyperosmolar Hyperglycemic State (HHS)',
          'Hypoglycemia — low blood glucose with confusion',
          'Lactic acidosis only from poor perfusion',
        ],
        optionsAr: [
          'الحماض الكيتوني السكري DKA مع كيتونات',
          'متلازمة فرط الأسمولية HHS',
          'نقص سكر الدم المسبب لتشوش ونوبات تعرق متكررة',
          'حماض لاكتيكي فقط من ضعف تروية الأنسجة بالمرض',
        ],
        correctIndex: 1,
        explanation:
          'DKA = ketones + acidosis + Kussmaul breathing and acetone odor (usually type 1, young). HHS = glucose above 600 + severe dehydration and confusion without ketones (usually type 2, elderly).',
        explanationAr:
          'جدول التفرقة السريعة في ملف الأمراض: DKA = كيتونات + حماض + كوسماول ورائحة أسيتون (غالبًا نوع أول وشاب)، HHS = سكر فوق 600 + جفاف وتشوش شديد بدون كيتونات (غالبًا نوع ثانٍ ومسن).',
      },
      {
        id: 'dka-q09',
        question:
          "Beck's triad — hypotension + raised jugular venous pressure + muffled heart sounds — is distinctive of which disease?",
        questionAr:
          'ثالوث بيك (Beck): انخفاض ضغط + احتقان أوردة الرقبة + خفوت أصوات القلب — يميز أي مرض؟',
        options: [
          'Pericarditis',
          'Cardiac Tamponade',
          'Aortic valve stenosis',
          'Myocardial infarction (STEMI)',
        ],
        optionsAr: [
          'التهاب التامور',
          'الدكاك القلبي Cardiac Tamponade',
          'تضيق الصمام الأورطي',
          'احتشاء عضلة القلب STEMI',
        ],
        correctIndex: 1,
        explanation:
          "Beck's triad, as listed for cardiac tamponade in the Cardiovascular section.",
        explanationAr: 'ثالوث بيك كما في قسم القلب والأوعية الدموية، رقم 7.',
      },
      {
        id: 'dka-q10',
        question:
          'Right upper quadrant pain after a fatty meal, radiating to the right shoulder, with a positive Murphy sign (inspiration stops on palpation). What is the diagnosis?',
        questionAr:
          'ألم ربع علوي أيمن بعد أكل دهني ينتشر للكتف الأيمن، مع علامة مورفي الإيجابية (توقف الشهيق عند الجس). التشخيص؟',
        options: [
          'Ascending cholangitis',
          'Acute cholecystitis',
          'Acute pancreatitis',
          'Duodenal ulcer',
        ],
        optionsAr: [
          'التهاب الأقنية الصفراوية الصاعد',
          'التهاب المرارة الحاد',
          'التهاب البنكرياس الحاد',
          'قرحة الاثني عشر',
        ],
        correctIndex: 1,
        explanation:
          'A positive Murphy sign is the distinctive presentation in the file; Charcot’s triad belongs to cholangitis instead.',
        explanationAr:
          'علامة مورفي الإيجابية هي العرض المميز في الملف؛ أما ثالوث شاركو فهو للالتهاب الصفراوي.',
      },
      {
        id: 'dka-q11',
        question:
          'Charcot’s triad — right upper quadrant pain + fever with rigors + jaundice — is distinctive of which disease?',
        questionAr:
          'ثالوث شاركو: ألم ربع علوي أيمن + حمى ورعشة + يرقان — يميز أي مرض؟',
        options: [
          'Acute cholecystitis of gallbladder',
          'Acute ascending cholangitis',
          'Viral hepatitis of liver tissue',
          'Liver abscess within liver tissue',
        ],
        optionsAr: [
          'التهاب المرارة الحاد — التهاب جدار المرارة نفسه بالكامل',
          'التهاب الأقنية الصفراوية الصاعد Acute Cholangitis',
          'التهاب الكبد الفيروسي — التهاب نسيج الكبد بعدوى',
          'خراج الكبد — تجمع صديد داخل نسيج الكبد',
        ],
        correctIndex: 1,
        explanation:
          'Charcot’s triad; adding hypotension and confusion makes Reynolds’ pentad.',
        explanationAr:
          'ثالوث شاركو، ويضاف هبوط الضغط والتشوش في خماسية رينولدز.',
      },
      {
        id: 'dka-q12',
        question:
          'Profuse watery "rice-water" diarrhea without fever or pain, with rapid severe dehydration and skin tenting. What is the diagnosis?',
        questionAr:
          'إسهال مائي غزير «كمياه الأرز» بدون حمى أو ألم، مع جفاف شديد سريع وعلامة خيمة الجلد. التشخيص؟',
        options: ['Cholera', 'Typhoid fever', 'Amebic dysentery', 'Salmonella food poisoning'],
        optionsAr: ['الكوليرا Cholera', 'التيفوئيد', 'الدوسنتاريا الأميبية', 'التسمم الغذائي بالسالمونيلا'],
        correctIndex: 0,
        explanation:
          'Rice-water diarrhea without fever or pain with rapid dehydration, as listed in the Infectious Diseases section.',
        explanationAr:
          'إسهال مياه الأرز بدون حمى أو ألم مع جفاف سريع، كما في قسم الأمراض المعدية.',
      },
    ],
  },
  {
    id: 'dka-deep-dive',
    title: 'DKA Deep Dive',
    titleAr: 'الغوص العميق في DKA',
    description:
      '8 NCLEX-style questions on the DKA nursing care plan: priorities, goals, monitoring, insulin and potassium safety, complications and resolution.',
    descriptionAr:
      '8 أسئلة بأسلوب NCLEX عن خطة رعاية DKA: الأولويات والأهداف والرصد وأمان الإنسولين والبوتاسيوم والمضاعفات وزوال الحالة.',
    category: 'NCLEX-style',
    level: 5,
    questions: [
      {
        id: 'dka-dd-01',
        question:
          'In the first hour of caring for the training-case patient (glucose 486, pH 7.18, GCS 13), which action comes first?',
        questionAr:
          'في أول ساعة من رعاية مريض مثال الحالة (سكر 486، pH 7.18، GCS 13)، أي إجراء يأتي أولًا؟',
        options: [
          'Start patient teaching about Sick Day Rules and diet before any assessment or monitoring begins',
          'ABCDE assessment with heart, breathing and saturation monitoring, plus a large-bore IV cannula',
          'Give oral fluids and a regular meal by mouth, then reassess the patient later today',
          'Weigh the patient and document the diet history only, postponing assessment until ward round',
        ],
                optionsAr: [
          'بدء تعليم المريض قواعد أيام المرض والنظام الغذائي قبل أي تقييم أو مراقبة للعلامات الحيوية',
          'تقييم ABCDE مع مراقبة القلب والتنفس والتشبع، وتركيب كانيولا وريدية كبيرة',
          'إعطاء سوائل ووجبة عادية بالفم ثم إعادة تقييم المريض لاحقاً اليوم',
          'وزن المريض وتوثيق تاريخه الغذائي فقط وتأجيل التقييم حتى جولة الجناح',
        ],
        correctIndex: 1,
        explanation:
          'The golden rule: do not wait for all investigations before starting monitoring. Open the airway, assess breathing and circulation, insert a large-bore IV cannula, monitor heart, glucose and consciousness, and inform the physician immediately.',
        explanationAr:
          'القاعدة الذهبية: لا تنتظر اكتمال كل التحاليل لبدء الرصد. افتح مجرى هواء، قيّم التنفس والدورة الدموية، ركّب كانيولا وريدية كبيرة، ابدأ مراقبة القلب والسكر والوعي، وأبلغ الطبيب فورًا عند الاشتباه.',
      },
      {
        id: 'dka-dd-02',
        question:
          'Which finding shows the goal for Deficient Fluid Volume has been met within 4–6 hours?',
        questionAr:
          'أي نتيجة تدل على تحقق هدف نقص حجم السوائل خلال 4–6 ساعات؟',
        options: [
          'Pulse 128/min and blood pressure 92/58 mmHg with cool peripheries, delayed capillary refill and dry mucous membranes',
          'Pulse below 100, systolic pressure above 100, urine output at least 0.5 mL/kg/hour, moist mucous membranes',
          'Respiratory rate 28/min with deep breathing and dry mucous membranes and sunken eyes present',
          'Glucose below 70 mg/dL with sweating, tremor and confusion after insulin infusion treatment started',
        ],
                optionsAr: [
          'النبض 128/دقيقة وضغط الدم 92/58 ملم زئبق مع أطراف باردة وتأخر امتلاء شعري وأغشية مخاطية جافة وعينين غائرتين بوضوح',
          'النبض أقل من 100، والضغط الانقباضي أعلى من 100، وإخراج البول 0.5 مل/كغ/ساعة على الأقل، والأغشية المخاطية رطبة',
          'معدل التنفس 28/دقيقة مع تنفس عميق وأغشية مخاطية جافة وعينين غائرتين ونبض سريع ضعيف',
          'الجلوكوز أقل من 70 ملغ/ديسيلتر مع تعرق ورعشة وتشوش بعد بدء تسريب الإنسولين الوريدي بالمستشفى',
        ],
        correctIndex: 1,
        explanation:
          'The plan’s goal: within 4–6 hours perfusion improves — pulse below 100, systolic pressure above 100, urine at least 0.5 mL/kg/hour, and clearly moist mucous membranes.',
        explanationAr:
          'هدف الخطة: خلال 4-6 ساعات يتحسن التروية: نبض أقل من 100، ضغط انقباضي أعلى من 100، إخراج بول 0.5 مل/كغ/ساعة على الأقل، وترطيب واضح للأغشية.',
      },
      {
        id: 'dka-dd-03',
        question: 'Which ECG change indicates HIGH potassium in a patient with DKA?',
        questionAr: 'أي تغير في تخطيط القلب يدل على ارتفاع البوتاسيوم عند مريض DKA؟',
        options: [
          'Flattened T wave with a U wave',
          'Peaked T waves',
          'Absent P wave',
          'Short PR interval with a delta wave',
        ],
                optionsAr: [
          'تسطح موجة T مع موجة U',
          'قمم موجة T مدببة',
          'غياب موجة P',
          'قصر فترة PR مع موجة دلتا',
        ],
        correctIndex: 1,
        explanation:
          'Peaked T waves mean high potassium; flattened T waves with a U wave mean low potassium.',
        explanationAr:
          'قمم T مدببة مع ارتفاع البوتاسيوم، وتسطح T وموجة U مع انخفاضه.',
      },
      {
        id: 'dka-dd-04',
        question:
          'During hourly monitoring, the capillary glucose falls faster than 70 mg/dL in one hour. What should the nurse do?',
        questionAr:
          'أثناء الرصد كل ساعة، نزل السكر الشعيري أسرع من 70 ملغ/ديسيلتر في ساعة واحدة. ماذا تفعل الممرضة؟',
        options: [
          'Document it in the notes and wait for the next hour reading before telling anyone, since a fast fall simply means treatment is working very well',
          'Stop the insulin infusion permanently and abandon the DKA protocol without informing the physician, since glucose is falling too fast to continue',
          'Report it at once: a fall faster than 50–70 mg/dL per hour, or below 100, or below 70 is treated as hypoglycemia by protocol and reported immediately',
          'Give the patient a large meal by mouth immediately to slow the glucose fall, and continue the insulin infusion at exactly the same rate',
        ],
                optionsAr: [
          'توثيق الأمر في الملاحظات وانتظار قراءة الساعة التالية قبل إخبار أي مسؤول، لأن النزول السريع يعني ببساطة أن العلاج يعمل جيداً جداً',
          'إيقاف تسريب الإنسولين نهائيًا وترك بروتوكول الحماض دون إبلاغ الطبيب المعالج، لأن الجلوكوز ينزل بسرعة كبيرة لا تسمح بالاستمرار',
          'الإبلاغ فورًا: النزول الأسرع من 50–70 ملغ/ديسيلتر في الساعة، أو أقل من 100، أو أقل من 70 يُعالج كهبوط سكر حسب البروتوكول ويُبلَّغ عنه فورًا',
          'إعطاء المريض وجبة كبيرة بالفم فورًا لإبطاء نزول الجلوكوز، واستمرار تسريب الإنسولين بنفس المعدل تماماً دون تغيير',
        ],
        correctIndex: 2,
        explanation:
          'The monitoring table: report a fall faster than 50–70 mg/dL per hour, or below 100, or below 70 — treat as hypoglycemia by protocol and report immediately.',
        explanationAr:
          'جدول الرصد: أبلغ عن نزول أسرع من 50-70 ملغ/ديسيلتر في الساعة، أو أقل من 100، أو أقل من 70: عالج كهبوط سكر حسب البروتوكول وأبلغ فورًا.',
      },
      {
        id: 'dka-dd-05',
        question:
          'A patient with DKA is improving, then develops a new severe headache, repeated vomiting and a slow pulse with high blood pressure. What is the priority nursing action?',
        questionAr:
          'مريض DKA يتحسن ثم يظهر صداع شديد جديد وقيء متكرر وبطء نبض مع ارتفاع ضغط. ما أولوية التمريض؟',
        options: [
          'Give oral fluids by mouth and reassess the patient again in 4 hours at the next round, since headache and vomiting are expected in DKA',
          'Emergency reporting, raise the head of the bed 30 degrees if not contraindicated, and prepare transfer to intensive care',
          'Stop all IV fluids immediately, lay the patient completely flat and dim the lights, without reporting the new symptoms to anyone responsible',
          'Encourage the patient to walk around the ward to improve circulation and clear the headache, then reassess pulse and blood pressure afterwards',
        ],
                optionsAr: [
          'إعطاء سوائل بالفم وإعادة التقييم بعد 4 ساعات في الجولة التالية، لأن الصداع والقيء متوقعان في الحماض الكيتوني',
          'الإبلاغ الطارئ، ورفع رأس السرير 30 درجة إن لم يكن ممنوعًا، وتجهيز النقل إلى العناية المركزة',
          'إيقاف كل السوائل الوريدية فورًا وإضجاع المريض مستوياً تماماً وتخفيف الإضاءة، دون إبلاغ الأعراض الجديدة لأي مسؤول',
          'تشجيع المريض على المشي حول الجناح لتحسين الدورة الدموية وزوال الصداع، ثم إعادة تقييم النبض وضغط الدم بعد ذلك',
        ],
        correctIndex: 1,
        explanation:
          'These are the warning signs of cerebral edema. Action: emergency reporting, head of bed 30 degrees, prepare transfer to intensive care.',
        explanationAr:
          'هذه علامات الوذمة الدماغية. التصرف: إبلاغ طارئ، رفع رأس السرير 30 درجة، تجهيز نقل للعناية.',
      },
      {
        id: 'dka-dd-06',
        question:
          'The blood glucose has returned to normal, but the pH is still low and ketones are still high. What should the nurse do about the insulin infusion?',
        questionAr:
          'عاد سكر الدم إلى الطبيعي لكن الأس الهيدروجيني ما زال منخفضًا والكيتونات ما زالت مرتفعة. ماذا تفعل الممرضة بتسريب الإنسولين؟',
        options: [
          'Stop the insulin infusion at once because glucose is normal now, whatever the ketones and pH are doing, and switch to routine ward observations',
          'Keep the infusion going and inform the physician — IV glucose may be added while insulin continues until the ketones clear',
          'Double the insulin infusion rate to clear the ketones faster without telling the physician first, and stop checking glucose every hour meanwhile',
          'Switch to oral diabetes tablets immediately and stop monitoring ketones and blood gases, since normal glucose means the episode has fully resolved',
        ],
                optionsAr: [
          'إيقاف التسريب فورًا لأن الجلوكوز طبيعي الآن مهما كانت الكيتونات والحموضة، والتحول لملاحظات الجناح الروتينية',
          'استمرار التسريب وإبلاغ الطبيب — قد يُضاف جلوكوز وريدي مع استمرار الإنسولين حتى تزول الكيتونات',
          'مضاعفة معدل تسريب الإنسولين لزوال الكيتونات أسرع دون إخبار الطبيب أولاً، وإيقاف قياس الجلوكوز كل ساعة',
          'التحول إلى أقراص السكري بالفم فورًا وإيقاف مراقبة الكيتونات وغازات الدم، لأن الجلوكوز الطبيعي يعني زوال النوبة',
        ],
        correctIndex: 1,
        explanation:
          'Do not stop the infusion just because glucose has returned to normal if acidosis or ketones remain; inform the physician — IV glucose may be added while insulin continues until the ketones clear.',
        explanationAr:
          'لا توقف التسريب لمجرد نزول السكر إلى الطبيعي إذا بقي الحماض أو الكيتون، بل أبلغ الطبيب، فقد يُضاف جلوكوز وريدي مع استمرار الإنسولين حتى يزول الكيتون.',
      },
      {
        id: 'dka-dd-07',
        question: 'What is the potassium target range throughout DKA treatment?',
        questionAr: 'ما نطاق البوتاسيوم المستهدف طوال علاج DKA؟',
        options: ['2.5 – 3.0 mEq/L', '3.5 – 5.0 mEq/L', '5.5 – 6.5 mEq/L', '6.0 – 7.0 mEq/L'],
                optionsAr: [
          '2.5 – 3.0 ملي مكافئ/لتر',
          '3.5 – 5.0 ملي مكافئ/لتر',
          '5.5 – 6.5 ملي مكافئ/لتر',
          '6.0 – 7.0 ملي مكافئ/لتر',
        ],
        correctIndex: 1,
        explanation:
          'Goal of diagnosis 3 (Risk for Electrolyte Imbalance): potassium stays between 3.5 and 5.0 mEq/L throughout treatment, without cardiac arrhythmia.',
        explanationAr:
          'هدف التشخيص 3 (خطر اختلال الكهارل): يبقى البوتاسيوم بين 3.5 و5.0 ملي مكافئ/لتر طوال العلاج دون اضطراب نظم قلب.',
      },
      {
        id: 'dka-dd-08',
        question:
          'Which pair of findings is the distinctive presentation of DKA in the diseases file?',
        questionAr: 'أي زوج من العلامات هو العرض المميز لـ DKA في ملف الأمراض؟',
        options: [
          'Moon face and purple abdominal striae',
          'Kussmaul breathing and acetone (fruity) breath odor',
          'Rice-water diarrhea and skin tenting',
          'Pulsatile abdominal mass and abrupt hypotension',
        ],
                optionsAr: [
          'وجه قمري وخطوط بنفسجية على البطن',
          'تنفس كوسماول ورائحة أسيتون (فاكهية) في النفس',
          'إسهال كـ«ماء الأرز» وارتخاء الجلد عند قرصه',
          'كتلة بطنية نابضة وهبوط ضغط مفاجئ',
        ],
        correctIndex: 1,
        explanation:
          'In the Endocrine section, DKA is listed with Kussmaul breathing and acetone breath odor, with very high glucose and abdominal pain.',
        explanationAr:
          'في قسم الغدد، تُذكر DKA بتنفس كوسماول ورائحة أسيتون في النفس، مع سكر مرتفع جدًا وألم بطن.',
      },
    ],
  },
  {
    id: 'distinctive-presentations',
    title: 'Distinctive Presentations',
    titleAr: 'العرض المميز للأمراض',
    description:
      '10 NCLEX-style questions: name the disease from its one or two distinctive presentations, taken from the 222-disease file.',
    descriptionAr:
      '10 أسئلة بأسلوب NCLEX: سمِّ المرض من عرضه المميز، مأخوذة من ملف الـ 222 مرضًا.',
    category: 'NCLEX-style',
    level: 4,
    questions: [
      {
        id: 'dp-q01',
        question:
          'Crushing chest pain radiating to the jaw and left arm, with profuse sweating and nausea, and ST elevation on ECG. What is the diagnosis?',
        questionAr:
          'ألم صدر ساحق ينتشر للفك والذراع اليسرى مع تعرق غزير وغثيان، وارتفاع ST في رسم القلب. ما التشخيص؟',
        options: [
          'Stable angina on exertion relieved by rest',
          'Myocardial infarction (STEMI)',
          'Pericarditis with pain worse lying flat down',
          'Aortic dissection tearing to the back pain',
        ],
                optionsAr: [
          'الذبحة الصدرية المستقرة مع الجهد تزول بالراحة',
          'احتشاء عضلة القلب (STEMI)',
          'التهاب التامور مع ألم يزداد بالاستلقاء',
          'تسلخ الشريان الأورطي ممزقاً لألم الظهر',
        ],
        correctIndex: 1,
        explanation:
          'Crushing chest pain to the jaw and left arm with sweating and nausea, plus ST elevation, is the distinctive presentation of STEMI.',
        explanationAr:
          'ألم صدر ساحق ينتشر للفك والذراع اليسرى مع تعرق غزير وغثيان، وارتفاع ST في رسم القلب — العرض المميز لاحتشاء عضلة القلب STEMI.',
      },
      {
        id: 'dp-q02',
        question:
          'Pain starting around the umbilicus, then moving to McBurney point in the right lower quadrant, with Rovsing and psoas signs. What is the diagnosis?',
        questionAr:
          'ألم يبدأ حول السرة ثم ينتقل إلى نقطة ماكبرني في الربع السفلي الأيمن، مع علامتي روفسنغ والقطنية. ما التشخيص؟',
        options: ['Appendicitis', 'Cholecystitis', 'Bowel obstruction', 'Ectopic pregnancy'],
                optionsAr: [
          'التهاب الزائدة الدودية',
          'التهاب المرارة',
          'انسداد الأمعاء',
          'الحمل خارج الرحم',
        ],
        correctIndex: 0,
        explanation:
          'Umbilical pain migrating to McBurney point with Rovsing and psoas signs is the distinctive presentation of appendicitis.',
        explanationAr:
          'ألم حول السرة ينتقل إلى نقطة ماكبرني مع علامتي روفسنغ والقطنية — العرض المميز لالتهاب الزائدة الدودية.',
      },
      {
        id: 'dp-q03',
        question:
          'Moon face, buffalo hump and central obesity with wide purple abdominal striae and proximal muscle weakness. What is the diagnosis?',
        questionAr:
          'وجه قمري وسنام ثور وسمنة مركزية مع خطوط بنفسجية عريضة على البطن وضعف عضلات قريبة. ما التشخيص؟',
        options: [
          "Addison's disease",
          'Cushing syndrome',
          'Hypothyroidism',
          'Type 1 diabetes mellitus',
        ],
                optionsAr: [
          'مرض أديسون',
          'متلازمة كوشينغ',
          'قصور الغدة الدرقية',
          'السكري من النوع الأول',
        ],
        correctIndex: 1,
        explanation:
          'Moon face, buffalo hump, central obesity and wide purple striae are the distinctive presentation of Cushing syndrome. Addison’s disease is the opposite: dark pigmentation with hypotension and salt craving.',
        explanationAr:
          'وجه قمري وسنام وسمنة مركزية وخطوط بنفسجية عريضة — العرض المميز لمتلازمة كوشينغ. أما أديسون فالعكس: تصبغ داكن مع هبوط ضغط واشتهاء ملح.',
      },
      {
        id: 'dp-q04',
        question:
          'Severe edema with proteinuria above 3.5 g/day, hypoalbuminemia, hyperlipidemia and frothy urine. What is the diagnosis?',
        questionAr:
          'وذمة شديدة مع بروتين بول أكثر من 3.5 غ/يوم ونقص ألبومين وارتفاع دهون دم وبول رغوي. ما التشخيص؟',
        options: [
          'Nephritic syndrome',
          'Nephrotic syndrome',
          'Acute kidney injury',
          'Urinary tract infection',
        ],
                optionsAr: [
          'المتلازمة النفريتية (التهاب كبيبات الكلى)',
          'المتلازمة الكلوية (النفروتية)',
          'إصابة الكلى الحادة',
          'التهاب المسالك البولية',
        ],
        correctIndex: 1,
        explanation:
          'Heavy proteinuria above 3.5 g/day with severe edema, low albumin, high lipids and frothy urine is nephrotic syndrome. Nephritic syndrome instead shows tea/cola-colored blood in the urine with hypertension.',
        explanationAr:
          'بروتين بول أكثر من 3.5 غ/يوم مع وذمة شديدة ونقص ألبومين وارتفاع دهون وبول رغوي — المتلازمة الكلوية. أما النفريتيك فيظهر دمًا بلون الشاي/الكولا مع ارتفاع ضغط.',
      },
      {
        id: 'dp-q05',
        question:
          'Fever + neck stiffness + altered consciousness, with a non-blanching purpuric rash in meningococcal disease. What is the diagnosis?',
        questionAr:
          'حمى + تيبس رقبة + تغير وعي، مع طفح فرفري لا يبيض في المرض السحائي. ما التشخيص؟',
        options: [
          'Viral meningitis',
          'Bacterial meningitis',
          'Encephalitis',
          'Subarachnoid hemorrhage',
        ],
                optionsAr: [
          'التهاب السحايا الفيروسي',
          'التهاب السحايا البكتيري',
          'التهاب الدماغ',
          'نزيف تحت العنكبوتية',
        ],
        correctIndex: 1,
        explanation:
          'The triad of fever, neck stiffness and altered consciousness — plus a non-blanching purpuric rash — is the distinctive presentation of bacterial meningitis.',
        explanationAr:
          'ثالوث حمى وتيبس رقبة وتغير وعي مع طفح فرفري لا يبيض — العرض المميز لالتهاب السحايا البكتيري.',
      },
      {
        id: 'dp-q06',
        question:
          'Resting tremor like counting money, slow movement and cogwheel rigidity, with a shuffling gait and short steps. What is the diagnosis?',
        questionAr:
          'رعشة راحة مثل عد النقود وبطء حركة وتيبس عجلة مسننة، مع مشية جر وخطوات قصيرة. ما التشخيص؟',
        options: [
          "Parkinson's disease",
          "Alzheimer's disease",
          'Multiple sclerosis',
          'Myasthenia gravis',
        ],
                optionsAr: [
          'مرض باركنسون',
          'مرض ألزهايمر',
          'التصلب المتعدد',
          'الوهن العضلي الوبيل',
        ],
        correctIndex: 0,
        explanation:
          'The triad of resting (pill-rolling) tremor, bradykinesia and cogwheel rigidity with a shuffling gait is Parkinson’s disease.',
        explanationAr:
          'ثالوث رعشة راحة (عد النقود) وبطء حركة وتيبس عجلة مسننة مع مشية جر — العرض المميز لمرض باركنسون.',
      },
      {
        id: 'dp-q07',
        question:
          'Jaw stiffness (lockjaw), a sardonic smile and painful spasms arching the back, after a contaminated wound, with intact consciousness. What is the diagnosis?',
        questionAr:
          'تيبس فك (كزاز) وابتسامة ساخرة وتشنجات مؤلمة تقوس الظهر بعد جرح ملوث، مع وعي سليم. ما التشخيص؟',
        options: ['Tetanus', 'Rabies', 'Botulism', 'Meningitis'],
                optionsAr: [
          'الكزاز (التيتانوس)',
          'داء الكلب',
          'التسمم الوشيقي (البوتوليزم)',
          'التهاب السحايا',
        ],
        correctIndex: 0,
        explanation:
          'Lockjaw, risus sardonicus and opisthotonos spasms after a contaminated wound, with intact consciousness, is tetanus.',
        explanationAr:
          'تيبس فك وابتسامة ساخرة وتشنجات تقوس الظهر بعد جرح ملوث مع وعي سليم — العرض المميز للكزاز (التيتانوس).',
      },
      {
        id: 'dp-q08',
        question:
          'The 3 Cs — cough, coryza and conjunctivitis — with Koplik spots in the mouth, then a rash starting behind the ear and spreading downward. What is the diagnosis?',
        questionAr:
          'الثالوث: سعال وزكام والتهاب ملتحمة، مع بقع كوبليك في الفم، ثم طفح يبدأ خلف الأذن وينتشر للأسفل. ما التشخيص؟',
        options: ['Rubella', 'Measles', 'Chickenpox', 'Scarlet fever'],
                optionsAr: [
          'الحصبة الألمانية',
          'الحصبة',
          'جدري الماء',
          'الحمى القرمزية',
        ],
        correctIndex: 1,
        explanation:
          'The 3 Cs with Koplik spots and a rash starting behind the ear and spreading downward is measles.',
        explanationAr:
          'ثالوث السعال والزكام والتهاب الملتحمة مع بقع كوبليك وطفح يبدأ خلف الأذن وينتشر للأسفل — العرض المميز للحصبة.',
      },
      {
        id: 'dp-q09',
        question:
          'Amenorrhea + pelvic pain on one side + light bleeding, then hypotension and fainting when it ruptures, with shoulder pain. What is the diagnosis?',
        questionAr:
          'انقطاع طمث + ألم حوض في جهة واحدة + نزيف خفيف، ثم هبوط ضغط وإغماء عند التمزق مع ألم كتف. ما التشخيص؟',
        options: [
          'Ruptured ectopic pregnancy',
          'Ovarian torsion twisting on its pedicle acutely',
          'Appendicitis inflaming the right iliac fossa area',
          'Placenta previa covering cervix',
        ],
                optionsAr: [
          'الحمل خارج الرحم المتمزق',
          'التواء المبيض ملتفاً على عنقه بشكل حاد',
          'التهاب الزائدة الدودية ملتهباً بالحفرة الحرقفية',
          'المشيمة المنزاحة مغطية فتحة عنق الرحم',
        ],
        correctIndex: 0,
        explanation:
          'Amenorrhea with one-sided pelvic pain and light bleeding, then hypotension, fainting and shoulder pain on rupture, is a ruptured ectopic pregnancy.',
        explanationAr:
          'انقطاع طمث مع ألم حوض في جهة واحدة ونزيف خفيف، ثم هبوط ضغط وإغماء وألم كتف عند التمزق — العرض المميز للحمل خارج الرحم المتمزق.',
      },
      {
        id: 'dp-q10',
        question:
          'Dark skin pigmentation in the creases and scars, with hypotension, salt craving, hyponatremia and hyperkalemia. What is the diagnosis?',
        questionAr:
          'تصبغ جلدي داكن في الثنيات والندوب، مع هبوط ضغط واشتهاء ملح ونقص صوديوم وارتفاع بوتاسيوم. ما التشخيص؟',
        options: [
          'Cushing syndrome',
          "Addison's disease",
          'Hyperthyroidism',
          'Diabetes insipidus',
        ],
                optionsAr: [
          'متلازمة كوشينغ',
          'مرض أديسون',
          'فرط نشاط الغدة الدرقية',
          'السكري الكاذب',
        ],
        correctIndex: 1,
        explanation:
          'Dark pigmentation in creases and scars with hypotension, salt craving, low sodium and high potassium is Addison’s disease — the visual opposite of Cushing syndrome.',
        explanationAr:
          'تصبغ داكن في الثنيات والندوب مع هبوط ضغط واشتهاء ملح ونقص صوديوم وارتفاع بوتاسيوم — العرض المميز لمرض أديسون، وهو العكس البصري لكوشينغ.',
      },
    ],
  },
];
