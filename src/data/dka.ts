// NurseVerse V3 — Diabetic Ketoacidosis (DKA) nursing care plan.
// Source: 'Nursing Care Plan — Diabetic Ketoacidosis (DKA), Bilingual Edition'
// (NurseVerse V3). Training case values, NANDA-I diagnoses in priority order,
// hourly monitoring, the potassium/insulin safety rule, Sick Day Rules and
// SBAR are taken from that plan. Educational reference only: it does not
// replace the treating physician's orders or the facility's protocols.
import type { DkaPlan } from './types';

export const DKA_PLAN: DkaPlan = {
  title: 'Diabetic Ketoacidosis (DKA) — Nursing Care Plan',
  titleAr: 'الحماض الكيتوني السكري — خطة رعاية تمريضية',
  intro: {
    en: 'Diabetic ketoacidosis (DKA) is an acute, life-threatening complication of diabetes. It occurs most often in type 1 diabetes, and it can also occur in type 2 diabetes when there is infection or severe stress. The root cause is severe insulin deficiency together with a rise in counter-regulatory hormones such as glucagon and cortisol: the body cannot use glucose, so it starts breaking down fat and producing acidic ketone bodies.',
    ar: 'الحماض الكيتوني السكري (DKA) هو مضاعفة حادة ومهددة للحياة لمرض السكري، تحدث غالبًا في السكري من النوع الأول، وقد تحدث أيضًا في النوع الثاني عند وجود عدوى أو ضغط شديد. السبب الجذري هو نقص الإنسولين الشديد مع ارتفاع هرمونات مضادة مثل الجلوكاجون والكورتيزول، فيعجز الجسم عن استخدام الجلوكوز، ويبدأ في تكسير الدهون منتجًا أجسامًا كيتونية حمضية.',
  },
  case: {
    description:
      'Training case example, to apply the plan. A 24-year-old man, type 1 diabetes for 10 years. He came to the emergency department after two days of vomiting, diarrhea and abdominal pain, and he had stopped taking insulin because he could not eat. He complains of severe thirst and frequent urination, then little urine, and increasing drowsiness. On examination: severe dehydration, deep rapid breathing, acetone odor, diffuse abdominal pain.',
    descriptionAr:
      'مريض 24 عامًا، سكري نوع أول منذ 10 سنوات. حضر إلى الطوارئ بعد يومين من قيء وإسهال وآلام بطن، وتوقف عن أخذ الإنسولين لعدم قدرته على الأكل. يشكو من عطش شديد وكثرة تبول ثم قلة بول، وخمول متزايد. عند الفحص: جفاف شديد، تنفس عميق وسريع، رائحة أسيتون، ألم بطن منتشر. هذا المثال تدريبي فقط، وتُطبق الخطة نفسها مع تعديل الجرعات والقرارات حسب أمر الطبيب وحالة كل مريض.',
    age: 24,
    sex: 'Male',
    diabetesType: 'Type 1 diabetes',
    diabetesDurationYears: 10,
    history:
      'Two days of vomiting, diarrhea and abdominal pain; stopped insulin because he could not eat. Severe thirst, frequent urination then oliguria, increasing drowsiness.',
    historyAr:
      'يومان من قيء وإسهال وآلام بطن، وتوقف عن الإنسولين لعدم قدرته على الأكل. عطش شديد وكثرة تبول ثم قلة بول، وخمول متزايد.',
    severity: 'Moderate',
    glucoseMgDl: 486,
    ph: 7.18,
    bicarbonateMeqL: 10,
    potassiumMeqL: 5.1,
    potassiumNote:
      'Potassium 5.1 mEq/L on admission, then falls with treatment — a first value that looks normal or high does not mean the body has enough potassium.',
    gcs: 13,
    pulsePerMin: 128,
    bloodPressure: '92/58 mmHg',
    respiratoryRatePerMin: 28,
    temperatureC: 37.8,
    spo2Percent: 97,
    ketones: 'High in blood and urine',
    urineOutput: 'Less than 0.5 mL/kg/hour',
  },
  severityCriteria: [
    {
      criterion: 'Blood glucose',
      mild: 'Above 250 mg/dL',
      moderate: 'Above 250 mg/dL',
      severe: 'Above 250 mg/dL (may be lower with SGLT2 medicines)',
    },
    {
      criterion: 'Venous pH',
      mild: '7.25 - 7.30',
      moderate: '7.00 - 7.24',
      severe: 'Below 7.00',
    },
    {
      criterion: 'Bicarbonate',
      mild: '15 - 18 mEq/L',
      moderate: '10 - below 15 mEq/L',
      severe: 'Below 10 mEq/L',
    },
    {
      criterion: 'Mental state',
      mild: 'Alert',
      moderate: 'Alert / drowsy',
      severe: 'Stupor / coma',
    },
  ],
  assessmentABCDE: [
    {
      domain: 'A - Airway',
      domainAr: 'مجرى الهواء',
      assess: 'Airway patency, ability to protect it, vomiting.',
      assessAr: 'انفتاح مجرى الهواء، قدرة على حمايته، وجود قيء.',
      redFlags: 'Coma, repeated vomiting, loss of gag reflex.',
      redFlagsAr: 'غيبوبة، قيء متكرر، فقدان منعكس البلع.',
    },
    {
      domain: 'B - Breathing',
      domainAr: 'التنفس',
      assess: 'Respiratory rate and depth, oxygen saturation, chest sounds.',
      assessAr: 'معدل وعمق التنفس، تشبع الأكسجين، أصوات الصدر.',
      redFlags: 'Deep, rapid Kussmaul breathing, respiratory distress.',
      redFlagsAr: 'تنفس كوسماول عميق وسريع، تعب تنفسي.',
    },
    {
      domain: 'C - Circulation',
      domainAr: 'الدورة الدموية',
      assess: 'Pulse, blood pressure, capillary refill time, warmth of limbs, ECG.',
      assessAr: 'نبض، ضغط، زمن إعادة امتلاء الشعيرات، دفء الأطراف، تخطيط قلب.',
      redFlags: 'Tachycardia, hypotension, cold limbs, ECG changes from potassium.',
      redFlagsAr: 'تسرع قلب، هبوط ضغط، برودة أطراف، تغيرات تخطيط بسبب البوتاسيوم.',
    },
    {
      domain: 'D - Disability (consciousness)',
      domainAr: 'الوعي',
      assess: 'GCS / AVPU, pupils, blood glucose immediately.',
      assessAr: 'GCS / AVPU، حدقتان، سكر الدم فورًا.',
      redFlags:
        'Confusion, drowsiness, rapidly deteriorating consciousness — think of cerebral edema, especially in children.',
      redFlagsAr:
        'تشوش، خمول، تدهور وعي سريع — فكّر في وذمة دماغية خاصة عند الأطفال.',
    },
    {
      domain: 'E - Exposure',
      domainAr: 'الكشف العام',
      assess:
        'Skin and mucous membrane dryness, skin turgor, temperature, source of infection, abdominal pain, weight.',
      assessAr:
        'جفاف الجلد والأغشية، مرونة الجلد، حرارة، مصدر عدوى، ألم بطن، وزن.',
      redFlags: 'Severe dehydration, fever, hidden signs of infection.',
      redFlagsAr: 'جفاف شديد، حمى، علامات عدوى خفية.',
    },
  ],
  diagnoses: [
    {
      priority: 1,
      priorityLabel: 'Top priority',
      diagnosis: 'Deficient Fluid Volume',
      diagnosisAr: 'نقص حجم السوائل',
      relatedTo: 'Osmotic diuresis, vomiting and not taking fluids.',
      relatedToAr: 'إدرار بول أسموزي وقيء وعدم تناول سوائل.',
      definingCharacteristics: [
        'Dry mucous membranes',
        'Poor skin turgor',
        'Tachycardia',
        'Hypotension',
        'Oliguria',
        'Thirst',
        'Hemoconcentration',
      ],
      definingCharacteristicsAr: [
        'جفاف أغشية مخاطية',
        'ضعف مرونة الجلد',
        'تسرع قلب',
        'هبوط ضغط',
        'قلة بول',
        'عطش',
        'ارتفاع تركيز الدم',
      ],
      goals: [
        'Within 4-6 hours perfusion improves: pulse below 100, systolic pressure above 100, urine output at least 0.5 mL/kg/hour, and clearly moist mucous membranes.',
      ],
      goalsAr: [
        'خلال 4-6 ساعات يتحسن التروية: نبض أقل من 100، ضغط انقباضي أعلى من 100، إخراج بول 0.5 مل/كغ/ساعة على الأقل، وترطيب واضح للأغشية.',
      ],
      interventions: [
        'Insert two large-bore IV cannulas, start IV fluids as soon as the physician orders them, and monitor the infusion rate precisely with a pump.',
        'Measure intake and output accurately every hour, and weigh the patient daily on the same scale and in the same clothes.',
        'Monitor vital signs every 15 minutes until stable, then hourly. Report hypotension or persistent oliguria immediately.',
        'Assess for signs of fluid overload in heart, kidney and elderly patients: dyspnea, chest crackles, edema.',
      ],
      interventionsAr: [
        'ركّب قنيتين وريديتين بقطر كبير، وابدأ المحاليل الوريدية فور صدور أمر الطبيب، وراقب معدل التسريب بدقة بمضخة.',
        'قم بقياس دقيق للمدخلات والمخرجات كل ساعة، وزن المريض يوميًا بنفس الميزان والملابس.',
        'راقب العلامات الحيوية كل 15 دقيقة حتى تستقر، ثم كل ساعة. أبلغ فورًا عن هبوط ضغط أو قلة بول مستمرة.',
        'قيّم علامات زيادة السوائل عند مرضى القلب والكلى وكبار السن: ضيق نفس، خرخرة صدرية، وذمة.',
      ],
      rationale:
        'Fluids are the first cornerstone for restoring perfusion and lowering glucose: replacing the volume lost through osmotic diuresis corrects the tachycardia, hypotension and oliguria, while overload must be watched for in cardiac, renal and elderly patients.',
      rationaleAr:
        'السوائل هي حجر الأساس الأول لاستعادة التروية وتخفيف السكر: تعويض الحجم المفقود بالإدرار الأسموزي يصحح تسرع القلب وهبوط الضغط وقلة البول، مع مراقبة علامات زيادة السوائل عند مرضى القلب والكلى وكبار السن.',
      evaluation:
        'The goal is met if urine returns and vital signs and dehydration improve gradually, without signs of pulmonary congestion.',
      evaluationAr:
        'يتحقق الهدف إذا عاد البول وتحسنت العلامات الحيوية والجفاف تدريجيًا دون علامات احتقان رئوي.',
    },
    {
      priority: 2,
      priorityLabel: 'Top priority',
      diagnosis: 'Ineffective Breathing Pattern',
      diagnosisAr: 'نمط تنفس غير فعال',
      relatedTo: 'Metabolic acidosis and deep compensatory (Kussmaul) breathing.',
      relatedToAr: 'حماض أيضي وتنفس تعويضي عميق (كوسماول).',
      definingCharacteristics: [
        'High respiratory rate',
        'Deep breathing',
        'Fatigue',
        'Low bicarbonate and pH',
      ],
      definingCharacteristicsAr: [
        'معدل تنفس مرتفع',
        'تنفس عميق',
        'إجهاد',
        'انخفاض البيكربونات والأس الهيدروجيني',
      ],
      goals: [
        'The respiratory rate returns gradually to 12-20 / minute as blood gases improve, and oxygen saturation stays at 94% or more.',
      ],
      goalsAr: [
        'يعود معدل التنفس تدريجيًا إلى 12-20 / دقيقة مع تحسن غازات الدم، ويبقى تشبع الأكسجين 94% فأكثر.',
      ],
      interventions: [
        'Place the patient semi-sitting unless blood pressure is low, keep the airway open, and have suction ready at the bedside if there is vomiting or disturbed consciousness.',
        'Monitor respiratory rate and depth and oxygen saturation continuously, and follow blood gas and bicarbonate results.',
        'Do not give oxygen routinely if saturation is normal; give it by physician order when saturation is low.',
        'Report sudden slow breathing, respiratory distress or deteriorating consciousness immediately — it may indicate exhaustion or worsening acidosis.',
      ],
      interventionsAr: [
        'ضع المريض نصف جالس ما لم يكن الضغط منخفضًا، وحافظ على مجرى هواء مفتوح وجهّز شفطًا بجانب السرير عند وجود قيء أو اضطراب وعي.',
        'راقب معدل التنفس وعمقه وتشبع الأكسجين باستمرار، وتابع نتائج غازات الدم والبيكربونات.',
        'لا تعطِ أكسجين روتينيًا إذا كان التشبع طبيعيًا، وأعطه حسب أمر الطبيب عند نقص التشبع.',
        'أبلغ فورًا عن بطء تنفس مفاجئ أو تعب تنفسي أو تدهور وعي، فقد يدل على إجهاد أو تدهور حمضي.',
      ],
      rationale:
        'Kussmaul breathing is the body compensating for metabolic acidosis, so the pattern improves only as pH and bicarbonate improve; sudden slowing of breathing may mean exhaustion or worsening acidosis.',
      rationaleAr:
        'تنفس كوسماول هو تعويض الجسم عن الحماض الأيضي، لذلك لا يتحسن النمط إلا مع تحسن الأس الهيدروجيني والبيكربونات؛ وبطء التنفس المفاجئ قد يعني إجهادًا أو تدهورًا حمضيًا.',
    },
    {
      priority: 3,
      priorityLabel: 'High priority',
      diagnosis: 'Risk for Electrolyte Imbalance',
      diagnosisAr: 'خطر اختلال الكهارل',
      relatedTo:
        'Loss of potassium, sodium and phosphate in urine and vomiting, then a rapid fall in potassium with insulin and fluids.',
      relatedToAr:
        'فقدان البوتاسيوم والصوديوم والفوسفات في البول والقيء، ثم انخفاض البوتاسيوم السريع مع الإنسولين والسوائل.',
      definingCharacteristics: [
        'First potassium measurement may look normal or high (5.1 mEq/L in the training case) while total body potassium is depleted',
        'Muscle weakness and palpitations',
        'ECG changes: peaked T waves with high potassium, flattened T waves with a U wave with low potassium',
      ],
      definingCharacteristicsAr: [
        'قد يبدو قياس البوتاسيوم الأول طبيعيًا أو مرتفعًا (5.1 في مثال الحالة) رغم نقص البوتاسيوم الكلي في الجسم',
        'ضعف عضلات وخفقان قلب',
        'تغيرات تخطيط القلب: قمم T مدببة مع ارتفاع البوتاسيوم، وتسطح T وموجة U مع انخفاضه',
      ],
      goals: [
        'Potassium stays between 3.5 and 5.0 mEq/L throughout treatment, without cardiac arrhythmia.',
      ],
      goalsAr: [
        'يبقى البوتاسيوم بين 3.5 و5.0 ملي مكافئ/لتر طوال العلاج دون اضطراب نظم قلب.',
      ],
      interventions: [
        'Check the potassium result before starting insulin and before every adjustment, and confirm urine output exists before giving IV potassium.',
        'Monitor the ECG continuously: peaked T waves with high potassium, and flattened T waves with a U wave with low potassium.',
        'Never mix or push IV potassium as a rapid bolus; use an infusion pump and only the concentration and rate in the protocol.',
        'Also follow sodium, magnesium, phosphate and calcium, and watch for muscle weakness and palpitations.',
      ],
      interventionsAr: [
        'راجع نتيجة البوتاسيوم قبل بدء الإنسولين وقبل كل تعديل، وتأكد من وجود إخراج بول قبل إعطاء بوتاسيوم وريدي.',
        'راقب تخطيط القلب باستمرار: قمم T مدببة مع ارتفاع البوتاسيوم، وتسطح T وموجة U مع انخفاضه.',
        'لا تخلط أو تدفع البوتاسيوم الوريدي دفعة سريعة أبدًا، واستخدم مضخة تسريب وتركيزًا ومعدلًا حسب البروتوكول فقط.',
        'تابع أيضًا الصوديوم والمغنيسيوم والفوسفات والكالسيوم، وراقب ضعف العضلات وخفقان القلب.',
      ],
      rationale:
        'Insulin drives potassium into the cells, so potassium can fall suddenly once insulin and fluids start, even when the first measurement looked normal or high — and a sudden fall can cause a life-threatening arrhythmia.',
      rationaleAr:
        'الإنسولين يدفع البوتاسيوم داخل الخلايا، فيمكن أن ينخفض البوتاسيوم فجأة مع بدء الإنسولين والسوائل حتى لو بدا قياسه الأول طبيعيًا أو مرتفعًا — والانخفاض المفاجئ قد يسبب اضطراب نظم مهددًا للحياة.',
    },
    {
      priority: 4,
      priorityLabel: 'High priority',
      diagnosis: 'Risk for Injury / Acute Confusion',
      diagnosisAr: 'خطر اضطراب الوعي والإصابة',
      relatedTo:
        'Severe acidosis, dehydration, electrolyte disturbance, hypoglycemia during treatment, and cerebral edema, especially in children and young people.',
      relatedToAr:
        'حماض شديد، جفاف، اختلال أملاح، هبوط سكر أثناء العلاج، ووذمة دماغية خاصة عند الأطفال والشباب.',
      definingCharacteristics: [
        'GCS 13 — drowsy and confused',
        'Risk of fall from orthostatic hypotension',
        'Risk of cerebral edema: new severe headache, repeated vomiting, slow pulse with high blood pressure, changed pupils',
      ],
      definingCharacteristicsAr: [
        'GCS 13 — خمول وتشوش',
        'خطر سقوط بسبب هبوط الضغط الانتصابي',
        'خطر وذمة دماغية: صداع شديد جديد، قيء متكرر، بطء نبض مع ارتفاع ضغط، تغير حدقتين',
      ],
      goals: [
        'The patient stays safe, and GCS improves gradually to 15, without a fall or sudden deterioration.',
      ],
      goalsAr: [
        'يبقى المريض آمنًا، ويتحسن GCS تدريجيًا إلى 15 دون سقوط أو تدهور مفاجئ.',
      ],
      interventions: [
        'Assess consciousness with GCS every hour, and every 15 minutes if disturbed. Document any change, even by one point, and inform the physician.',
        'Raise the bed rails, bring the call bell close, accompany the patient when standing, and watch for orthostatic hypotension.',
        'Watch for cerebral edema: new severe headache, repeated vomiting, slow pulse with high blood pressure, changed pupils, deteriorating consciousness after an initial improvement. Do not delay — report immediately.',
        'Keep the patient nil by mouth (NPO) when there is vomiting, disturbed consciousness or severe abdominal pain, until the physician decides.',
      ],
      interventionsAr: [
        'قيّم الوعي بـ GCS كل ساعة، وكل 15 دقيقة إذا كان مضطربًا. وثّق أي تغير ولو بدرجة واحدة وأبلغ الطبيب.',
        'ارفع حواجز السرير، قرّب جرس الاستدعاء، رافق المريض عند النهوض، وراقب هبوط الضغط الانتصابي.',
        'راقب علامات الوذمة الدماغية: صداع شديد جديد، قيء متكرر، بطء نبض مع ارتفاع ضغط، تغير حدقتين، تدهور وعي بعد تحسن أولي. لا تتأخر وأبلغ فورًا.',
        'حافظ على منع تناول شيء بالفم NPO عند وجود قيء أو اضطراب وعي أو ألم بطن شديد حتى يقرر الطبيب.',
      ],
      rationale:
        'Acidosis, dehydration and electrolyte disturbance impair consciousness, and cerebral edema is the most feared complication — especially in children and young people — so any change in GCS, even by one point, is reported at once.',
      rationaleAr:
        'الحماض والجفاف واختلال الأملاح تضعف الوعي، والوذمة الدماغية هي أخطر المضاعفات — خاصة عند الأطفال والشباب — لذلك أي تغير في GCS ولو بدرجة واحدة يُبلَّغ عنه فورًا.',
    },
    {
      priority: 5,
      priorityLabel: 'Priority',
      diagnosis: 'Acute Pain / Nausea',
      diagnosisAr: 'ألم حاد وغثيان',
      relatedTo: 'Acidosis, gastric distension and a trigger such as infection or inflammation.',
      relatedToAr: 'حماض وتمدد معدي وسبب محفز مثل عدوى أو التهاب.',
      definingCharacteristics: [
        'Diffuse abdominal pain that may mimic a surgical abdomen',
        'Nausea and vomiting',
      ],
      definingCharacteristicsAr: [
        'ألم بطن منتشر قد يقلد بطن جراحي',
        'غثيان وقيء',
      ],
      goals: [
        'Pain falls to 3 out of 10 or less and vomiting stops within hours of the acidosis and dehydration improving.',
      ],
      goalsAr: [
        'ينخفض الألم إلى 3 من 10 أو أقل ويتوقف القيء خلال ساعات من تحسن الحماض والجفاف.',
      ],
      interventions: [
        'Assess pain with a numeric scale, its place and character at every assessment, and reassess after any intervention.',
        'Give antiemetics and analgesics only by physician order, and avoid analgesics that could hide a true surgical abdomen without medical assessment.',
        'Note: abdominal pain that does not improve as the acidosis improves, or severe localized pain with muscle guarding, needs immediate medical reassessment.',
        'Frequent oral care, gentle suction when needed, and a safe lateral position when vomiting with disturbed consciousness.',
      ],
      interventionsAr: [
        'قيّم الألم بمقياس رقمي ومكانه وطبيعته كل تقييم، وأعد التقييم بعد أي تدخل.',
        'أعطِ مضادات قيء ومسكنات حسب أمر الطبيب فقط، وتجنب المسكنات التي تخفي بطن جراحي حقيقي دون تقييم طبي.',
        'انتبه: ألم بطن لا يتحسن مع تحسن الحماض، أو ألم موضعي شديد مع دفاع عضلي، يحتاج إعادة تقييم طبي فوري.',
        'عناية فم متكررة، شفط لطيف عند الحاجة، ووضعية آمنة جانبية عند القيء مع اضطراب وعي.',
      ],
      rationale:
        'Abdominal pain in DKA usually follows the acidosis and dehydration and improves as they improve; pain that does not improve, or severe localized pain with guarding, may be a true surgical abdomen and needs immediate medical reassessment.',
      rationaleAr:
        'ألم البطن في DKA يتبع عادة الحماض والجفاف ويتحسن مع تحسنهما؛ أما الألم الذي لا يتحسن، أو الألم الموضعي الشديد مع دفاع عضلي، فقد يكون بطنًا جراحيًا حقيقيًا ويحتاج إعادة تقييم طبي فوري.',
    },
    {
      priority: 6,
      priorityLabel: 'Priority',
      diagnosis: 'Deficient Knowledge: Sick Day Rules',
      diagnosisAr: 'نقص المعرفة وقواعد أيام المرض',
      relatedTo:
        'Not knowing how to manage diabetes during illness, when to measure ketones and when to seek help.',
      relatedToAr:
        'عدم معرفة التعامل مع السكري أثناء المرض ومتى يُقاس الكيتون ومتى يُطلب مساعدة.',
      definingCharacteristics: [
        'Stopping insulin when not eating',
        'Delayed seeking of care',
      ],
      definingCharacteristicsAr: [
        'إيقاف الإنسولين عند عدم الأكل',
        'تأخر طلب الرعاية',
      ],
      goals: [
        'Before discharge, the patient or caregiver explains in their own words: never stop basal insulin, measure glucose and ketones during illness, and the signs for seeking emergency care.',
      ],
      goalsAr: [
        'قبل الخروج، يشرح المريض أو مقدم الرعاية بخطواته الخاصة: عدم إيقاف الإنسولين القاعدي أبدًا، وقياس السكر والكيتون أثناء المرض، وعلامات طلب الطوارئ.',
      ],
      interventions: [
        'Start teaching after consciousness and acidosis stabilize, in short sessions, in simple language, and involve the family.',
        'Use the teach-back method: ask the patient to repeat the steps themselves to confirm understanding.',
        'Review the insulin pen or pump, injection technique, injection sites, insulin storage and expiry date.',
      ],
      interventionsAr: [
        'ابدأ التعليم بعد استقرار الوعي والحماض، بجلسات قصيرة وبلغة بسيطة، واشرك الأسرة.',
        'استخدم أسلوب إعادة الشرح Teach-Back: اطلب من المريض أن يعيد الخطوات بنفسه للتأكد من الفهم.',
        'راجع قلم أو مضخة الإنسولين وتقنية الحقن وأماكن الحقن وتخزين الإنسولين وتاريخ صلاحيته.',
      ],
      rationale:
        'This episode was triggered by stopping insulin while ill and not eating; teaching the Sick Day Rules before discharge — and confirming them with teach-back — prevents the next episode.',
      rationaleAr:
        'هذه النوبة حدثت بسبب إيقاف الإنسولين أثناء المرض وعدم الأكل؛ تعليم قواعد أيام المرض قبل الخروج — والتأكد منها بأسلوب إعادة الشرح — يمنع تكرار النوبة.',
    },
  ],
  firstHourChecklist: [
    {
      en: 'ABCDE assessment, with heart, breathing and saturation monitoring.',
      ar: 'تقييم ABCDE ومراقبة قلب وتنفس وتشبع.',
    },
    {
      en: 'Large-bore IV cannula and blood samples: glucose, ketones, blood gases, electrolytes, kidney function, blood count, and cultures if infection is suspected.',
      ar: 'كانيولا وريدية كبيرة وسحب تحاليل: سكر، كيتون، غازات، أملاح، وظائف كلى، صورة دم، وزرع عند اشتباه عدوى.',
    },
    {
      en: 'Immediate capillary glucose and ECG.',
      ar: 'قياس سكر شعيري فوري وتخطيط قلب.',
    },
    {
      en: 'Start IV fluids by physician order and document the start time.',
      ar: 'بدء سوائل وريدية حسب أمر الطبيب وتوثيق وقت البدء.',
    },
    {
      en: 'Urinary catheter when needed, to measure urine every hour if the physician decides.',
      ar: 'قسطرة بولية عند الحاجة لقياس البول كل ساعة إذا قرر الطبيب.',
    },
    {
      en: 'Inform the physician and the intensive care unit when the case is severe or consciousness is disturbed.',
      ar: 'إبلاغ الطبيب ووحدة العناية عند الشدة أو اضطراب الوعي.',
    },
  ],
  monitoringTable: [
    {
      parameter: 'Capillary blood glucose',
      parameterAr: 'سكر الدم الشعيري',
      frequency: 'Every hour',
      frequencyAr: 'كل ساعة',
      action:
        'Report a fall faster than 50-70 mg/dL per hour, or below 100, or below 70: treat as hypoglycemia by protocol and report immediately.',
      actionAr:
        'أبلغ عن نزول أسرع من 50-70 ملغ/ديسيلتر في الساعة، أو أقل من 100، أو أقل من 70: عالج كهبوط سكر حسب البروتوكول وأبلغ فورًا.',
    },
    {
      parameter: 'Vital signs and GCS',
      parameterAr: 'علامات حيوية و GCS',
      frequency: 'Every 15 minutes, then hourly',
      frequencyAr: 'كل 15 دقيقة ثم كل ساعة',
      action:
        'Any deterioration of consciousness, hypotension or persistent tachycardia needs immediate reporting.',
      actionAr: 'أي تدهور وعي أو هبوط ضغط أو تسرع مستمر يحتاج إبلاغًا فوريًا.',
    },
    {
      parameter: 'Intake, output and urine',
      parameterAr: 'مدخلات ومخرجات وبول',
      frequency: 'Every hour',
      frequencyAr: 'كل ساعة',
      action:
        'Urine below 0.5 mL/kg/hour for two consecutive hours: check the catheter and fluids and inform the physician.',
      actionAr:
        'بول أقل من 0.5 مل/كغ/ساعة لساعتين متتاليتين: راجع القسطرة والسوائل وأبلغ الطبيب.',
    },
    {
      parameter: 'Potassium, electrolytes and blood gases',
      parameterAr: 'بوتاسيوم وأملاح وغازات',
      frequency: 'Usually every 2-4 hours',
      frequencyAr: 'كل 2-4 ساعات غالبًا',
      action:
        'Do not wait for the next appointment if an arrhythmia or severe weakness appears.',
      actionAr: 'لا تنتظر الموعد التالي إذا ظهر اضطراب نظم أو ضعف شديد.',
    },
    {
      parameter: 'Blood ketones',
      parameterAr: 'كيتونات الدم',
      frequency: 'By protocol',
      frequencyAr: 'حسب البروتوكول',
      action:
        'If they stay high although glucose falls, insulin is still needed, with IV glucose by physician order.',
      actionAr:
        'استمرار ارتفاعها رغم نزول السكر يعني استمرار الحاجة للإنسولين مع جلوكوز وريدي حسب أمر الطبيب.',
    },
    {
      parameter: 'ECG and cardiac monitoring',
      parameterAr: 'تخطيط ومراقبة قلب',
      frequency: 'Continuous in moderate and severe cases',
      frequencyAr: 'مستمر في الحالات المتوسطة والشديدة',
      action:
        'Document any change in the T wave or heart rhythm and link it to the potassium result.',
      actionAr: 'وثّق أي تغير في موجة T أو نظم القلب واربطه بنتيجة البوتاسيوم.',
    },
  ],
  safetyWarning: {
    en: 'Do not start the insulin infusion before knowing the potassium. If potassium is very low, insulin is postponed and potassium is replaced first by physician order, because insulin drives potassium into the cells and may cause a life-threatening arrhythmia.',
    ar: 'لا يبدأ تسريب الإنسولين قبل معرفة البوتاسيوم. إذا كان البوتاسيوم منخفضًا جدًا يؤجل الإنسولين ويُعوض البوتاسيوم أولًا حسب أمر الطبيب، لأن الإنسولين يدفع البوتاسيوم داخل الخلايا وقد يسبب اضطراب نظم مهددًا للحياة.',
  },
  resolutionCriteria: [
    {
      en: 'pH above 7.30.',
      ar: 'الأس الهيدروجيني أعلى من 7.30.',
    },
    {
      en: 'Bicarbonate 15 or more, and improving.',
      ar: 'البيكربونات 15 أو أكثر وتتحسن.',
    },
    {
      en: 'Ketones clearly falling and approaching normal.',
      ar: 'انخفاض الكيتونات بوضوح واقترابها من الطبيعي.',
    },
    {
      en: 'Gradual closure of the anion gap.',
      ar: 'إغلاق الفجوة الأنيونية تدريجيًا.',
    },
    {
      en: 'Controlled glucose with the ability to eat and drink.',
      ar: 'سكر مضبوط مع قدرة على الأكل والشرب.',
    },
    {
      en: 'Full consciousness, stable perfusion and normal urine.',
      ar: 'وعي كامل وتروية مستقرة وبول طبيعي.',
    },
    {
      en: 'A fall in glucose alone is not proof of recovery. Monitoring continues until the acidosis and ketones clear.',
      ar: 'لا يُعد نزول السكر وحده دليلًا على الشفاء. يستمر الرصد حتى يزول الحماض والكيتون.',
    },
  ],
  complications: [
    {
      name: 'Low potassium and arrhythmia',
      nameAr: 'هبوط بوتاسيوم واضطراب نظم',
      warningSigns: 'Palpitations, weakness, flattened T wave and U wave, arrhythmia.',
      warningSignsAr: 'خفقان، ضعف، تسطح T وموجة U، اضطراب نظم.',
      action:
        'Cardiac monitoring, immediate reporting, prepare repeat electrolytes and ECG.',
      actionAr: 'مراقبة قلب، إبلاغ فوري، تجهيز إعادة قياس أملاح وتخطيط.',
    },
    {
      name: 'Hypoglycemia',
      nameAr: 'هبوط سكر الدم',
      warningSigns: 'Sweating, tremor, confusion, glucose below 70 mg/dL.',
      warningSignsAr: 'تعرق، رعشة، تشوش، سكر أقل من 70.',
      action:
        'Apply the hypoglycemia protocol, remeasure after 15 minutes, inform the physician.',
      actionAr: 'نفّذ بروتوكول هبوط السكر، أعد القياس بعد 15 دقيقة، أبلغ الطبيب.',
    },
    {
      name: 'Cerebral edema',
      nameAr: 'وذمة دماغية',
      warningSigns:
        'Severe headache, vomiting, deteriorating consciousness after improvement, slow pulse and high blood pressure.',
      warningSignsAr:
        'صداع شديد، قيء، تدهور وعي بعد تحسن، بطء نبض وارتفاع ضغط.',
      action:
        'Emergency reporting, raise the head of the bed 30 degrees if not medically contraindicated, prepare transfer to intensive care.',
      actionAr:
        'إبلاغ طارئ، رفع رأس السرير 30 درجة إذا لم يُمنع طبيًا، تجهيز نقل للعناية.',
    },
    {
      name: 'Acute kidney failure / shock',
      nameAr: 'فشل كلوي حاد / صدمة',
      warningSigns: 'Persistent oliguria, rising creatinine, hypotension.',
      warningSignsAr: 'قلة بول مستمرة، ارتفاع كرياتينين، هبوط ضغط.',
      action:
        'Tighten urine and fluid measurement, report, prepare intensive care assessment.',
      actionAr: 'تشديد قياس البول والسوائل، إبلاغ، تجهيز تقييم عناية مركزة.',
    },
    {
      name: 'Worsening infection / sepsis',
      nameAr: 'عدوى متفاقمة / إنتان',
      warningSigns: 'Fever, hypotension, tachycardia, an obvious source of infection.',
      warningSignsAr: 'حمى، هبوط ضغط، تسرع، مصدر عدوى واضح.',
      action:
        'Take cultures before the antibiotic when possible without delaying it, report, monitor for sepsis.',
      actionAr: 'أخذ مزارع قبل المضاد إن أمكن دون تأخيره، إبلاغ، رصد إنتان.',
    },
  ],
  sickDayRules: [
    {
      en: 'Never stop basal insulin, even if you do not eat, and ask the diabetes team about correction doses.',
      ar: 'لا توقف الإنسولين القاعدي أبدًا حتى لو لم تأكل، واستشر فريق السكري عن جرعات التصحيح.',
    },
    {
      en: 'Measure glucose every 2-4 hours during illness, and measure ketones if glucose is high or you feel nausea and abdominal pain.',
      ar: 'قس السكر كل 2-4 ساعات أثناء المرض، وقس الكيتونات إذا كان السكر مرتفعًا أو شعرت بغثيان وألم بطن.',
    },
    {
      en: 'Drink fluids regularly if you can, and try easy carbohydrates if glucose is low or normal.',
      ar: 'اشرب سوائل بانتظام إن استطعت، وحاول تناول كربوهيدرات سهلة إذا كان السكر منخفضًا أو طبيعيًا.',
    },
    {
      en: 'Seek emergency care immediately for: repeated vomiting, abdominal pain, deep rapid breathing, drowsiness or confusion, ketones that stay high, or inability to drink.',
      ar: 'اطلب طوارئ فورًا عند: قيء متكرر، ألم بطن، تنفس سريع عميق، خمول أو تشوش، كيتونات مرتفعة لا تنخفض، أو عدم قدرة على الشرب.',
    },
    {
      en: 'Always keep ketone strips or a ketone meter in date, and a written plan from the diabetes team.',
      ar: 'احتفظ دائمًا بشرائط أو جهاز قياس كيتون صالح التاريخ وخطة مكتوبة من فريق السكري.',
    },
    {
      en: 'Review the cause of this episode: infection, missed doses, pump failure, and agree with the team on a plan to prevent recurrence.',
      ar: 'راجع سبب هذه النوبة: عدوى، جرعات فائتة، عطل مضخة، واتفق مع الفريق على خطة منع تكرار.',
    },
  ],
  sbar: {
    situation:
      'Type 1 diabetes patient, moderate DKA, glucose 486 and pH 7.18, with dehydration and mild confusion.',
    situationAr:
      'مريض سكري نوع أول، DKA متوسط الشدة، سكر 486 و pH 7.18 مع جفاف وتشوش بسيط.',
    background:
      'Stopped insulin for two days because of vomiting and diarrhea, and no known allergy.',
    backgroundAr: 'توقف عن الإنسولين يومين بسبب قيء وإسهال، ولا حساسية معروفة.',
    assessment:
      'Fluids started, urine output low, potassium needs monitoring before and during insulin, consciousness GCS 13.',
    assessmentAr:
      'بدأت السوائل، البول قليل، البوتاسيوم يحتاج متابعة قبل وأثناء الإنسولين، الوعي GCS 13.',
    recommendation:
      'Needs hourly monitoring and admission to intensive care or a high-dependency unit until the acidosis and consciousness stabilize.',
    recommendationAr:
      'يحتاج رصد كل ساعة وقبول عناية مركزة أو وحدة رصد عالٍ حتى يستقر الحماض والوعي.',
  },
  redFlags: {
    en: 'Deteriorating consciousness or a falling GCS — blood pressure falling or pulse racing despite fluids — urine stopping — an arrhythmia or a new ECG change — breathing suddenly slowing or becoming labored — glucose below 70 — severe headache and new vomiting in a child or young person. Do not wait for the next round: inform the physician and activate your facility’s emergency pathway.',
    ar: 'تدهور وعي أو GCS ينخفض — ضغط ينخفض أو نبض يتسارع رغم السوائل — بول ينقطع — اضطراب نظم أو تغير تخطيط جديد — تنفس يبطأ فجأة أو يجهد — سكر أقل من 70 — صداع شديد وقيء جديد عند طفل أو شاب. لا تنتظر الجولة التالية: أبلغ الطبيب وفعّل مسار الطوارئ في منشأتك.',
  },
  sourceNote:
    'Built on the principles of the American Diabetes Association (ADA) guidance for managing diabetic ketoacidosis and evidence-based nursing practice. Educational reference only; all doses, rates and concentrations are set by a written medical order and verified by the nurse before administration.',
};
