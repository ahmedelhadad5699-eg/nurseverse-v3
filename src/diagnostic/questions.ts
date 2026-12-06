/**
 * NurseVerse V3 — NCLEX readiness diagnostic question bank.
 *
 * 30 original, single-best-answer questions written for NurseVerse in
 * NCLEX style: six client-needs categories, five questions each.
 * English first, with an Arabic explanation underneath every rationale,
 * matching the bilingual rule used across the app.
 *
 * This is an educational readiness estimate only. It is not an official
 * NCLEX predictor, it is not affiliated with NCSBN, and a score here
 * does not guarantee any exam, licensing, immigration or employment
 * outcome. Every question points at a real NurseVerse lesson so the
 * study plan can send the learner straight to the teaching content.
 */

export type DiagnosticCategoryId =
  | 'safe-effective-care'
  | 'health-promotion'
  | 'psychosocial'
  | 'pharmacology'
  | 'reduction-of-risk'
  | 'physiological-adaptation';

export interface DiagnosticCategory {
  id: DiagnosticCategoryId;
  title: string;
  titleAr: string;
  blurb: string;
  blurbAr: string;
  /** Real NurseVerse lesson ids that teach this category (catalog-index). */
  lessonIds: string[];
}

export const DIAGNOSTIC_CATEGORIES: DiagnosticCategory[] = [
  {
    id: 'safe-effective-care',
    title: 'Safe & Effective Care Environment',
    titleAr: 'بيئة رعاية آمنة وفعّالة',
    blurb: 'Prioritisation, delegation, infection control, consent and fall safety.',
    blurbAr: 'ترتيب الأولويات، التفويض، مكافحة العدوى، الموافقة المستنيرة، والوقاية من السقوط.',
    lessonIds: ['NV-L04-025', 'NV-L04-037', 'NV-L03-016'],
  },
  {
    id: 'health-promotion',
    title: 'Health Promotion & Maintenance',
    titleAr: 'تعزيز الصحة والحفاظ عليها',
    blurb: 'Immunisation, screening, prevention teaching and healthy choices.',
    blurbAr: 'التطعيمات، الفحص المبكر، التوعية الوقائية، والاختيارات الصحية.',
    lessonIds: ['NV-L13-006', 'NV-L03-032', 'NV-L08-040'],
  },
  {
    id: 'psychosocial',
    title: 'Psychosocial Integrity',
    titleAr: 'السلامة النفسية والاجتماعية',
    blurb: 'Therapeutic communication, crisis, dementia care and safety at home.',
    blurbAr: 'التواصل العلاجي، الأزمات النفسية، رعاية الخرف، والسلامة في المنزل.',
    lessonIds: ['NV-L12-002', 'NV-L12-011', 'NV-L12-018'],
  },
  {
    id: 'pharmacology',
    title: 'Pharmacological & Parenteral Therapies',
    titleAr: 'العلاجات الدوائية والحقنية',
    blurb: 'High-alert medicines, insulin, anticoagulants and drug safety checks.',
    blurbAr: 'الأدوية عالية الخطورة، الأنسولين، مضادات التجلط، وفحوصات سلامة الدواء.',
    lessonIds: ['NV-L06-021', 'NV-L06-020', 'NV-L06-015'],
  },
  {
    id: 'reduction-of-risk',
    title: 'Reduction of Risk Potential',
    titleAr: 'تقليل احتمالات الخطر',
    blurb: 'Postoperative complications, transfusion reactions, drains and labs.',
    blurbAr: 'مضاعفات ما بعد الجراحة، تفاعلات نقل الدم، الدرنقات، والتحاليل.',
    lessonIds: ['NV-L15-010', 'NV-L14-040', 'NV-L02-030'],
  },
  {
    id: 'physiological-adaptation',
    title: 'Physiological Adaptation & Clinical Judgment',
    titleAr: 'التكيّف الفسيولوجي والحكم السريري',
    blurb: 'Recognising deterioration: heart failure, asthma, sepsis, stroke, DKA.',
    blurbAr: 'التعرّف على التدهور: فشل القلب، الربو، الإنتان، الجلطة، وحماض الكيتون السكري.',
    lessonIds: ['NV-L04-038', 'NV-L08-005', 'NV-L08-036'],
  },
];

export interface DiagnosticQuestion {
  id: string;
  category: DiagnosticCategoryId;
  topic: string;
  stem: string;
  options: [string, string, string, string];
  correctIndex: number;
  rationale: string;
  rationaleAr: string;
  /** Real NurseVerse lesson that teaches this topic. */
  lessonId: string;
}

export const DIAGNOSTIC_QUESTIONS: DiagnosticQuestion[] = [
  // ------------------------------------------------------------------
  // Safe & Effective Care Environment (5)
  // ------------------------------------------------------------------
  {
    id: 'nd-01',
    category: 'safe-effective-care',
    topic: 'Delegation',
    stem: 'The nurse is planning care with an unlicensed assistive personnel (UAP). Which task is most appropriate to delegate?',
    options: [
      'Assessing a newly admitted patient with chest pain',
      'Ambulating a stable patient on postoperative day 2 and reporting any dizziness',
      'Teaching a patient how to inject insulin at home',
      'Deciding whether a confused patient needs restraints',
    ],
    correctIndex: 1,
    rationale:
      'Delegation fits tasks that are routine, predictable and do not require nursing judgment. Ambulating a stable patient with clear reporting instructions is appropriate; assessment, teaching and restraint decisions stay with the nurse.',
    rationaleAr:
      'التفويض يناسب المهام الروتينية المتوقعة التي لا تحتاج حكماً تمريضياً. تمشية مريض مستقر مع تعليمات واضحة للإبلاغ مناسبة، أما التقييم والتعليم وقرار التقييد فتبقى مسؤولية الممرض.',
    lessonId: 'NV-L16-004',
  },
  {
    id: 'nd-02',
    category: 'safe-effective-care',
    topic: 'Prioritisation',
    stem: 'The nurse receives report on four patients. Which patient should the nurse assess first?',
    options: [
      'A patient with chronic back pain requesting a scheduled analgesic',
      'A patient due for discharge teaching about a low-salt diet',
      'A patient reporting new chest pressure with sweating and nausea',
      'A stable patient waiting for routine morning blood work',
    ],
    correctIndex: 2,
    rationale:
      'New chest pressure with sweating and nausea may signal a cardiac emergency, so airway, breathing and circulation come first. Pain relief, teaching and routine labs can wait until the unstable patient is assessed.',
    rationaleAr:
      'ألم الصدر الجديد مع العرق والغثيان قد يعني طارئاً قلبياً، لذلك تأتي الأولوية للمجرى الهوائي والتنفس والدورة الدموية. المسكّن والتعليم والتحاليل الروتينية تنتظر حتى تقييم المريض غير المستقر.',
    lessonId: 'NV-L04-025',
  },
  {
    id: 'nd-03',
    category: 'safe-effective-care',
    topic: 'Infection control',
    stem: 'A patient with suspected pulmonary tuberculosis is admitted. Which precaution is required?',
    options: [
      'Contact precautions with gloves and gown only',
      'Droplet precautions with a surgical mask at the bedside',
      'Airborne precautions: fit-tested respirator and a negative-pressure room',
      'Standard precautions only, because tuberculosis is not airborne',
    ],
    correctIndex: 2,
    rationale:
      'Tuberculosis spreads through tiny airborne particles that stay suspended in air. Care requires airborne precautions: a fit-tested respirator for staff and a negative-pressure isolation room.',
    rationaleAr:
      'ينتشر السل عبر جسيمات هوائية دقيقة تبقى عالقة في الهواء. لذلك يلزم احتياطات هوائية: كمامة تنفسية مُحكمة القياس للطاقم وغرفة عزل بضغط سلبي.',
    lessonId: 'NV-L03-016',
  },
  {
    id: 'nd-04',
    category: 'safe-effective-care',
    topic: 'Fall prevention',
    stem: 'An older adult with new confusion keeps trying to climb out of bed. Which nursing action best promotes safety?',
    options: [
      'Apply wrist restraints so the patient cannot climb out',
      'Keep the bed low, place the call bell in reach, and round frequently to meet needs such as toileting',
      'Raise all four side rails and leave the room dark so the patient sleeps',
      'Tell the family they must stay at the bedside at all times',
    ],
    correctIndex: 1,
    rationale:
      'Confused patients often climb out to toilet or because of unmet needs. A low bed, reachable call bell and frequent rounding reduce falls without the harm and agitation that restraints and raised rails can cause.',
    rationaleAr:
      'المريض المشوّش غالباً يحاول النزول لقضاء حاجة أو لاحتياج غير مُلبّى. السرير المنخفض وجرس النداء في المتناول والمرور المتكرر يقللان السقوط دون أضرار التقييد والحواجز المرفوعة.',
    lessonId: 'NV-L05-020',
  },
  {
    id: 'nd-05',
    category: 'safe-effective-care',
    topic: 'Informed consent',
    stem: 'Before signing the surgical consent form, the patient tells the nurse, "I still do not understand what the risks of this operation are." What should the nurse do?',
    options: [
      'Explain all the surgical risks in detail so the form can be signed',
      'Reassure the patient that the operation is routine and witness the signature',
      'Ask a family member to sign on the patient’s behalf',
      'Pause the signing and notify the surgeon so the risks can be explained and questions answered',
    ],
    correctIndex: 3,
    rationale:
      'Informed consent requires the patient to understand the procedure, risks, benefits and alternatives, and explaining them is the provider’s responsibility. The nurse advocates by pausing the process and contacting the surgeon.',
    rationaleAr:
      'الموافقة المستنيرة تتطلب فهم المريض للإجراء ومخاطره وفوائده وبدائله، وشرح ذلك مسؤولية الطبيب المعالج. دور الممرض هو إيقاف التوقيع وإبلاغ الجرّاح ليشرح ويجيب عن الأسئلة.',
    lessonId: 'NV-L01-026',
  },

  // ------------------------------------------------------------------
  // Health Promotion & Maintenance (5)
  // ------------------------------------------------------------------
  {
    id: 'nd-06',
    category: 'health-promotion',
    topic: 'Immunisation',
    stem: 'A healthy toddler is due for a scheduled vaccine and has a mild runny nose without fever. What is the best nursing action?',
    options: [
      'Cancel the vaccine until the cold has completely resolved',
      'Proceed with vaccination, because mild illness without fever is generally not a reason to delay',
      'Give half the dose because the child is unwell',
      'Give an antibiotic first, then vaccinate the next day',
    ],
    correctIndex: 1,
    rationale:
      'Mild illness such as a runny nose without fever is generally not a contraindication to vaccination, and delaying leaves the child unprotected. Moderate or severe acute illness is the usual reason to postpone.',
    rationaleAr:
      'المرض البسيط مثل سيلان الأنف دون حرارة ليس عادةً سبباً لتأجيل التطعيم، والتأجيل يترك الطفل دون حماية. المرض الحاد المتوسط أو الشديد هو السبب المعتاد للتأجيل.',
    lessonId: 'NV-L03-032',
  },
  {
    id: 'nd-07',
    category: 'health-promotion',
    topic: 'Behaviour change',
    stem: 'A patient who smokes says, "I know smoking is bad for me, but I am not ready to quit." Which response best supports health promotion?',
    options: [
      '"You must quit now, or you will seriously damage your lungs."',
      '"There is no point discussing it until you are ready."',
      '"What do you enjoy about smoking, and what concerns you about it?"',
      '"I will document that you refused all health advice."',
    ],
    correctIndex: 2,
    rationale:
      'Exploring the patient’s own reasons for and against change, without judgment, builds motivation and keeps the conversation open. Threats and dismissal usually create resistance rather than change.',
    rationaleAr:
      'استكشاف أسباب المريض نفسه مع التغيير وضده دون إصدار أحكام يبني الدافعية ويبقي الحوار مفتوحاً. التهديد والتجاهل يخلقان مقاومة بدلاً من التغيير.',
    lessonId: 'NV-L13-006',
  },
  {
    id: 'nd-08',
    category: 'health-promotion',
    topic: 'Screening',
    stem: 'A healthy 46-year-old with no family history asks about colorectal cancer screening. Which teaching is correct?',
    options: [
      'Screening is only needed if blood appears in the stool',
      'Average-risk adults should begin colorectal cancer screening at age 45',
      'Screening starts at age 65 for everyone',
      'A normal blood test replaces the need for screening',
    ],
    correctIndex: 1,
    rationale:
      'Current guidance recommends that average-risk adults begin colorectal cancer screening at age 45, before symptoms appear, because early detection improves outcomes.',
    rationaleAr:
      'توصي الإرشادات الحالية بأن يبدأ البالغون متوسطو الخطر فحص سرطان القولون والمستقيم عند عمر 45 سنة، قبل ظهور الأعراض، لأن الاكتشاف المبكر يحسّن النتائج.',
    lessonId: 'NV-L09-009',
  },
  {
    id: 'nd-09',
    category: 'health-promotion',
    topic: 'Diabetes foot care',
    stem: 'Which statement by a patient with diabetes shows correct understanding of foot care?',
    options: [
      '"I will soak my feet in hot water every evening."',
      '"I walk barefoot at home so my feet can breathe."',
      '"I inspect my feet daily, wash with lukewarm water, and never walk barefoot."',
      '"I trim my toenails in a deep curve to prevent ingrown nails."',
    ],
    correctIndex: 2,
    rationale:
      'Daily inspection, lukewarm washing and always wearing footwear protect feet with reduced sensation and circulation. Hot soaks, barefoot walking and curved nail trimming increase injury and infection risk.',
    rationaleAr:
      'الفحص اليومي والغسل بماء فاتر ولبس حذاء دائماً يحمي القدمين مع ضعف الإحساس والدورة الدموية. النقع بالماء الساخن والمشي حافياً وقص الأظافر بمنحنى عميق يزيد خطر الإصابة والعدوى.',
    lessonId: 'NV-L08-040',
  },
  {
    id: 'nd-10',
    category: 'health-promotion',
    topic: 'Pregnancy nutrition',
    stem: 'A woman planning pregnancy asks why folic acid is recommended before conception. The nurse explains it mainly helps prevent:',
    options: [
      'Gestational diabetes',
      'Neural tube defects in the baby',
      'Pre-eclampsia',
      'Iron-deficiency anaemia in the mother',
    ],
    correctIndex: 1,
    rationale:
      'Folic acid taken before conception and in early pregnancy reduces the risk of neural tube defects such as spina bifida, because the neural tube closes very early, often before pregnancy is recognised.',
    rationaleAr:
      'حمض الفوليك قبل الحمل وفي بدايته يقلل خطر عيوب الأنبوب العصبي مثل الصلب المشقوق، لأن الأنبوب العصبي يُغلق مبكراً جداً، غالباً قبل اكتشاف الحمل.',
    lessonId: 'NV-L10-010',
  },

  // ------------------------------------------------------------------
  // Psychosocial Integrity (5)
  // ------------------------------------------------------------------
  {
    id: 'nd-11',
    category: 'psychosocial',
    topic: 'Therapeutic communication',
    stem: 'A patient whose spouse died yesterday says, "I still cannot believe she is gone." Which nurse response is most therapeutic?',
    options: [
      '"You should stay strong for your children."',
      '"At least she is no longer suffering."',
      '"Tell me what these last two days have been like for you."',
      '"Let’s talk about your discharge paperwork instead."',
    ],
    correctIndex: 2,
    rationale:
      'An open-ended invitation lets the patient express grief in their own words. False reassurance, minimising the loss and changing the subject block communication.',
    rationaleAr:
      'الدعوة المفتوحة تتيح للمريض التعبير عن حزنه بكلماته. الطمأنة الزائفة والتقليل من الفقد وتغيير الموضوع كلها تغلق باب التواصل.',
    lessonId: 'NV-L12-002',
  },
  {
    id: 'nd-12',
    category: 'psychosocial',
    topic: 'Suicide risk',
    stem: 'A patient treated for depression has become suddenly calm and is giving away personal belongings. What is the nurse’s priority action?',
    options: [
      'Congratulate the patient on feeling better and reduce observation',
      'Ask directly about thoughts of self-harm, intent and any plan, and keep the patient safe',
      'Avoid mentioning suicide so the idea is not suggested',
      'Document the behaviour and reassess at the end of the shift',
    ],
    correctIndex: 1,
    rationale:
      'Sudden calm and giving away belongings can be warning signs of a suicide plan. Asking directly about thoughts, intent and plan does not plant the idea; it allows safety measures to start immediately.',
    rationaleAr:
      'الهدوء المفاجئ وإهداء الممتلكات قد يكونان علامتي تحذير لخطة انتحار. السؤال المباشر عن الأفكار والنية والخطة لا يزرع الفكرة، بل يسمح ببدء إجراءات السلامة فوراً.',
    lessonId: 'NV-L12-011',
  },
  {
    id: 'nd-13',
    category: 'psychosocial',
    topic: 'Panic attack',
    stem: 'A patient is having a panic attack: trembling, breathing fast and saying, "I feel like I am dying." What should the nurse do first?',
    options: [
      'Leave the patient alone in a quiet room until it passes',
      'Stay with the patient, speak calmly in short sentences, and guide slow breathing',
      'Explain in detail the physiology of anxiety',
      'Ask the patient to describe childhood experiences that caused the anxiety',
    ],
    correctIndex: 1,
    rationale:
      'During panic the patient cannot process long explanations. Staying present, using a calm voice and simple instructions, and slowing breathing reduce fear and hyperventilation.',
    rationaleAr:
      'أثناء نوبة الهلع لا يستطيع المريض استيعاب شرح طويل. البقاء بجانبه والصوت الهادئ والتعليمات البسيطة وإبطاء التنفس يقلل الخوف وفرط التنفس.',
    lessonId: 'NV-L12-005',
  },
  {
    id: 'nd-14',
    category: 'psychosocial',
    topic: 'Dementia care',
    stem: 'An older adult with dementia becomes agitated every evening, calling out and trying to leave. Which approach is best?',
    options: [
      'Sedate the patient each evening before the agitation starts',
      'Check basic needs such as pain, toileting and hunger, keep a calm routine and familiar cues',
      'Argue gently until the patient accepts that they are in hospital',
      'Move the patient to a new room each day for variety',
    ],
    correctIndex: 1,
    rationale:
      'Evening agitation in dementia is often triggered by unmet needs, fatigue or an unfamiliar environment. Meeting basic needs and keeping routine, lighting and familiar cues calm the patient without routine sedation.',
    rationaleAr:
      'الهياج المسائي في الخرف غالباً سببه احتياجات غير مُلبّاة أو إرهاق أو بيئة غير مألوفة. تلبية الاحتياجات الأساسية والحفاظ على الروتين والإضاءة والعلامات المألوفة يهدئ المريض دون مهدئات روتينية.',
    lessonId: 'NV-L12-018',
  },
  {
    id: 'nd-15',
    category: 'psychosocial',
    topic: 'Safeguarding',
    stem: 'A patient has bruises in different stages of healing and avoids eye contact while the partner answers every question. What should the nurse do?',
    options: [
      'Ask the partner directly whether they caused the injuries',
      'Speak with the patient alone in private, assess safety, and offer support resources',
      'Document "accidental bruising" to avoid conflict',
      'Tell the patient they must leave the partner today',
    ],
    correctIndex: 1,
    rationale:
      'Possible intimate-partner violence requires a private, non-judgmental conversation, a safety assessment and information about support services, following local safeguarding policy. Confronting the partner can increase danger.',
    rationaleAr:
      'احتمال العنف من الشريك يتطلب حديثاً خاصاً دون أحكام، وتقييماً للسلامة، ومعلومات عن خدمات الدعم وفق سياسة الحماية المحلية. مواجهة الشريك قد تزيد الخطر.',
    lessonId: 'NV-L11-020',
  },

  // ------------------------------------------------------------------
  // Pharmacological & Parenteral Therapies (5)
  // ------------------------------------------------------------------
  {
    id: 'nd-16',
    category: 'pharmacology',
    topic: 'Hypoglycaemia',
    stem: 'A patient who took insulin is sweaty, shaky and anxious. Blood glucose is 58 mg/dL (3.2 mmol/L) and the patient can swallow safely. What should the nurse do?',
    options: [
      'Give the next scheduled insulin dose early',
      'Give about 15 g of fast-acting carbohydrate and recheck glucose in 15 minutes',
      'Give a full meal with extra protein and recheck in 2 hours',
      'Encourage the patient to walk to raise the glucose',
    ],
    correctIndex: 1,
    rationale:
      'A conscious patient who can swallow is treated with roughly 15 g of fast-acting carbohydrate, then glucose is rechecked after about 15 minutes and treatment repeated if still low.',
    rationaleAr:
      'المريض الواعي القادر على البلع يُعالج بحوالي 15 غراماً من كربوهيدرات سريعة، ثم يُعاد قياس السكر بعد نحو 15 دقيقة ويُكرر العلاج إذا ظل منخفضاً.',
    lessonId: 'NV-L08-037',
  },
  {
    id: 'nd-17',
    category: 'pharmacology',
    topic: 'Warfarin teaching',
    stem: 'Which statement shows a patient starting warfarin understands the teaching?',
    options: [
      '"I will stop eating all green vegetables completely."',
      '"I will report unusual bruising or bleeding and keep my vitamin K intake consistent."',
      '"I can take ibuprofen freely for headaches."',
      '"I only need blood tests if I feel unwell."',
    ],
    correctIndex: 1,
    rationale:
      'Warfarin teaching includes reporting bleeding, keeping vitamin K intake consistent rather than eliminating it, avoiding interacting painkillers unless advised, and attending regular INR monitoring.',
    rationaleAr:
      'تعليم الوارفارين يشمل الإبلاغ عن أي نزيف، وثبات كمية فيتامين K بدلاً من منعه تماماً، وتجنب المسكنات المتفاعلة دون استشارة، والالتزام بفحص INR بانتظام.',
    lessonId: 'NV-L06-015',
  },
  {
    id: 'nd-18',
    category: 'pharmacology',
    topic: 'Opioid safety',
    stem: 'After receiving morphine, a patient is difficult to arouse with a respiratory rate of 8 per minute and pinpoint pupils. What is the priority action?',
    options: [
      'Document the findings and reassess in one hour',
      'Give a stimulant drink and sit the patient up',
      'Support breathing, call for help, and give naloxone as prescribed or per protocol',
      'Give the next morphine dose at half strength',
    ],
    correctIndex: 2,
    rationale:
      'Slow breathing, pinpoint pupils and reduced consciousness after an opioid indicate opioid-induced respiratory depression. Airway and breathing support come first, with naloxone as prescribed or per protocol.',
    rationaleAr:
      'بطء التنفس وضيق حدقة العين وانخفاض الوعي بعد مسكّن أفيوني تعني تثبيطاً تنفسياً بسببه. دعم المجرى الهوائي والتنفس أولاً، مع النالوكسون حسب الوصفة أو البروتوكول.',
    lessonId: 'NV-L14-025',
  },
  {
    id: 'nd-19',
    category: 'pharmacology',
    topic: 'Digoxin safety',
    stem: 'A patient taking digoxin reports nausea and seeing yellow halos around lights. The apical pulse is 52 per minute. What should the nurse do?',
    options: [
      'Give the digoxin with food to reduce nausea',
      'Hold the digoxin, assess the patient, and notify the provider',
      'Encourage extra fluids and give the dose late',
      'Reassure the patient these are expected effects',
    ],
    correctIndex: 1,
    rationale:
      'Nausea, visual changes and a slow pulse are classic signs of digoxin toxicity. The dose is held, the patient assessed, and the provider notified so levels and potassium can be checked.',
    rationaleAr:
      'الغثيان وتغيّر الرؤية وبطء النبض علامات كلاسيكية لتسمم الديجوكسين. يُوقَف الدواء ويُقيَّم المريض ويُبلَّغ الطبيب لفحص مستوى الدواء والبوتاسيوم.',
    lessonId: 'NV-L06-020',
  },
  {
    id: 'nd-20',
    category: 'pharmacology',
    topic: 'Beta-blocker teaching',
    stem: 'A patient with diabetes starts a beta-blocker. Which teaching point is most important?',
    options: [
      'The medicine will cure the diabetes over time',
      'It can mask some warning signs of low blood glucose, such as a racing heart, so glucose monitoring matters',
      'Insulin can be stopped once the beta-blocker starts',
      'Blood pressure no longer needs checking at home',
    ],
    correctIndex: 1,
    rationale:
      'Beta-blockers can blunt the adrenaline-driven warning signs of hypoglycaemia, such as tremor and palpitations, so patients must rely more on regular glucose monitoring and other symptoms such as sweating.',
    rationaleAr:
      'حاصرات بيتا قد تُخفي علامات تحذير هبوط السكر المرتبطة بالأدرينالين مثل الرعشة وخفقان القلب، لذلك يعتمد المريض أكثر على قياس السكر بانتظام وعلامات أخرى مثل العرق.',
    lessonId: 'NV-L06-013',
  },

  // ------------------------------------------------------------------
  // Reduction of Risk Potential (5)
  // ------------------------------------------------------------------
  {
    id: 'nd-21',
    category: 'reduction-of-risk',
    topic: 'Postoperative bleeding',
    stem: 'Two hours after abdominal surgery, a patient is restless, heart rate 122, blood pressure 92/58, and the dressing is saturated with blood. What is the nurse’s priority?',
    options: [
      'Offer oral fluids to replace the lost volume',
      'Assess airway and circulation, call the surgeon or rapid response team urgently, and prepare IV access and fluids as ordered',
      'Change the dressing and reassess in one hour',
      'Give a sedative for the restlessness',
    ],
    correctIndex: 1,
    rationale:
      'Restlessness, tachycardia, hypotension and a saturated dressing suggest postoperative haemorrhage and early shock. Urgent assessment, escalation and IV access come before oral fluids, sedation or watchful waiting.',
    rationaleAr:
      'الأرق وتسارع النبض وانخفاض الضغط وتشبّع الضمادة بالدم تشير إلى نزيف بعد الجراحة وصدمة مبكرة. التقييم العاجل والتصعيد وتجهيز وريد ومحاليل حسب الأوامر قبل السوائل الفموية أو المهدئات أو الانتظار.',
    lessonId: 'NV-L15-010',
  },
  {
    id: 'nd-22',
    category: 'reduction-of-risk',
    topic: 'Transfusion reaction',
    stem: 'Fifteen minutes into a blood transfusion, the patient develops fever, chills and back pain. What should the nurse do first?',
    options: [
      'Slow the transfusion and give an antipyretic',
      'Stop the transfusion, keep the IV line open with normal saline through new tubing, and notify the provider and blood bank',
      'Finish the unit quickly so the reaction ends sooner',
      'Add the patient’s next antibiotic to the blood bag',
    ],
    correctIndex: 1,
    rationale:
      'Fever, chills and back pain during transfusion may signal a haemolytic reaction. The transfusion is stopped immediately, venous access kept open with saline via new tubing, and the provider and blood bank notified.',
    rationaleAr:
      'الحرارة والقشعريرة وألم الظهر أثناء نقل الدم قد تعني تفاعلاً انحلالياً. يُوقَف النقل فوراً ويُبقى الوريد مفتوحاً بمحلول ملحي عبر أنبوب جديد ويُبلَّغ الطبيب وبنك الدم.',
    lessonId: 'NV-L14-040',
  },
  {
    id: 'nd-23',
    category: 'reduction-of-risk',
    topic: 'Chest drain',
    stem: 'A patient with a chest drain has continuous bubbling in the water-seal chamber. How should the nurse interpret this?',
    options: [
      'It is always normal and needs no action',
      'It suggests an air leak; check connections and the system, assess the patient, and escalate if it persists',
      'It means the lung has fully re-expanded, so clamp the drain',
      'It means suction should be increased to maximum',
    ],
    correctIndex: 1,
    rationale:
      'Gentle tidaling with breathing can be normal, but continuous bubbling in the water seal suggests an air leak somewhere in the system or from the lung. Connections are checked, the patient assessed, and persistent leaks escalated; the drain is not clamped.',
    rationaleAr:
      'التموّج البسيط مع التنفس قد يكون طبيعياً، أما الفقاعات المستمرة في ختم الماء فتشير إلى تسرب هواء في النظام أو من الرئة. تُفحص الوصلات ويُقيَّم المريض ويُصعَّد التسرب المستمر، ولا يُغلق الدرنق بمشبك.',
    lessonId: 'NV-L08-019',
  },
  {
    id: 'nd-24',
    category: 'reduction-of-risk',
    topic: 'Hyperkalaemia',
    stem: 'A patient’s potassium result is 6.2 mmol/L and the ECG shows peaked T waves. What is the priority nursing action?',
    options: [
      'Encourage potassium-rich foods to stabilise the heart',
      'Place the patient on cardiac monitoring, notify the provider urgently, and hold potassium supplements',
      'Repeat the test next week as an outpatient',
      'Give oral potassium chloride as previously scheduled',
    ],
    correctIndex: 1,
    rationale:
      'A potassium of 6.2 mmol/L with ECG changes is a cardiac emergency risk. Continuous cardiac monitoring, urgent escalation and stopping potassium sources come first while treatment is prescribed.',
    rationaleAr:
      'بوتاسيوم 6.2 مع تغيّرات في تخطيط القلب خطر طارئ على القلب. المراقبة القلبية المستمرة والتصعيد العاجل وإيقاف مصادر البوتاسيوم تأتي أولاً أثناء وصف العلاج.',
    lessonId: 'NV-L02-030',
  },
  {
    id: 'nd-25',
    category: 'reduction-of-risk',
    topic: 'Post-thyroidectomy',
    stem: 'After thyroid surgery, a patient reports tingling around the mouth and fingers, and facial twitching occurs when the cheek is tapped. What does this suggest?',
    options: [
      'Hypercalcaemia from excess parathyroid hormone',
      'Hypocalcaemia, possibly from parathyroid gland injury; assess the airway and notify the provider',
      'Normal healing that needs no follow-up',
      'A reaction to the surgical dressing',
    ],
    correctIndex: 1,
    rationale:
      'Perioral tingling and facial twitching (Chvostek sign) after thyroidectomy suggest hypocalcaemia from parathyroid injury, which can progress to tetany and airway spasm. Airway assessment and urgent notification are required.',
    rationaleAr:
      'الوخز حول الفم وارتعاش الوجه بعد استئصال الغدة الدرقية يشيران إلى نقص الكالسيوم بسبب إصابة الغدد جار الدرقية، وقد يتطور إلى تشنج وانسداد مجرى الهواء. يلزم تقييم المجرى الهوائي وإبلاغ عاجل.',
    lessonId: 'NV-L07-032',
  },

  // ------------------------------------------------------------------
  // Physiological Adaptation & Clinical Judgment (5)
  // ------------------------------------------------------------------
  {
    id: 'nd-26',
    category: 'physiological-adaptation',
    topic: 'Heart failure',
    stem: 'A patient with heart failure is suddenly short of breath, cannot lie flat, has crackles throughout the lungs and oxygen saturation of 88%. What should the nurse do first?',
    options: [
      'Lay the patient flat to rest the heart',
      'Sit the patient upright, apply oxygen, assess, and escalate urgently',
      'Encourage a large glass of water',
      'Wait for the routine morning round',
    ],
    correctIndex: 1,
    rationale:
      'Orthopnoea, widespread crackles and low saturation suggest acute pulmonary oedema. Sitting upright eases breathing, oxygen supports saturation, and urgent escalation allows treatment such as diuretics to be prescribed.',
    rationaleAr:
      'ضيق النفس عند الاستلقاء والخرخرة المنتشرة وانخفاض التشبع تشير إلى وذمة رئوية حادة. الجلوس منتصباً يسهّل التنفس والأكسجين يدعم التشبع والتصعيد العاجل يتيح وصف علاج مثل مدرات البول.',
    lessonId: 'NV-L08-005',
  },
  {
    id: 'nd-27',
    category: 'physiological-adaptation',
    topic: 'Asthma',
    stem: 'During an asthma attack, a patient can speak only single words, uses neck muscles to breathe, and wheezing has become very quiet. How should the nurse interpret this?',
    options: [
      'The attack is resolving because the wheeze is quieter',
      'This is a severe attack with very limited airflow; give prescribed reliever therapy and escalate urgently',
      'The patient needs reassurance only',
      'The patient should be encouraged to cough forcefully for several minutes',
    ],
    correctIndex: 1,
    rationale:
      'Speaking in single words, accessory muscle use and a quiet chest mean air is barely moving — a life-threatening sign, not improvement. Urgent reliever therapy and escalation are required.',
    rationaleAr:
      'الكلام بكلمات مفردة واستخدام عضلات الرقبة وهدوء الصدر تعني أن الهواء بالكاد يتحرك، وهي علامة مهددة للحياة لا تحسّن. يلزم علاج موسّع عاجل وتصعيد فوري.',
    lessonId: 'NV-L08-013',
  },
  {
    id: 'nd-28',
    category: 'physiological-adaptation',
    topic: 'Sepsis',
    stem: 'A patient with a urinary infection now has fever, heart rate 118, blood pressure 94/56, fast breathing and new confusion. What is the nurse’s priority?',
    options: [
      'Recheck vital signs at the next routine round',
      'Recognise possible sepsis, escalate urgently, and prepare for cultures, fluids and antibiotics as ordered without delay',
      'Give oral fluids and encourage sleep',
      'Document the findings for the next shift',
    ],
    correctIndex: 1,
    rationale:
      'Fever, tachycardia, hypotension, fast breathing and new confusion in infection suggest sepsis with organ dysfunction. Early recognition and rapid escalation for the sepsis bundle save lives; waiting is dangerous.',
    rationaleAr:
      'الحرارة وتسارع النبض وانخفاض الضغط وسرعة التنفس والتشوش الجديد مع عدوى تشير إلى إنتان مع خلل في الأعضاء. التعرّف المبكر والتصعيد السريع لحزمة علاج الإنتان ينقذ الحياة، والانتظار خطير.',
    lessonId: 'NV-L09-042',
  },
  {
    id: 'nd-29',
    category: 'physiological-adaptation',
    topic: 'Stroke',
    stem: 'A patient suddenly develops facial droop, right arm weakness and slurred speech. What is the nurse’s priority action?',
    options: [
      'Offer water to check whether swallowing is safe',
      'Note the time symptoms started or last known well, activate the stroke response urgently, and keep the patient nil by mouth until assessed',
      'Let the patient rest and reassess after lunch',
      'Ask the family to drive the patient to another hospital',
    ],
    correctIndex: 1,
    rationale:
      'Sudden face, arm and speech changes suggest stroke, where treatment is time-critical. Recording last-known-well time and activating the stroke team come first; oral intake waits until swallowing is assessed.',
    rationaleAr:
      'التغيّر المفاجئ في الوجه والذراع والكلام يشير إلى جلطة دماغية علاجها مرتبط بالوقت. تسجيل وقت آخر حالة طبيعية وتفعيل فريق الجلطات أولاً، ويُمنع الأكل والشرب حتى تقييم البلع.',
    lessonId: 'NV-L14-033',
  },
  {
    id: 'nd-30',
    category: 'physiological-adaptation',
    topic: 'Diabetic ketoacidosis',
    stem: 'A patient with diabetic ketoacidosis is dehydrated with deep rapid breathing. Potassium is 3.1 mmol/L before insulin is started. Why must the nurse escalate this result before insulin?',
    options: [
      'Insulin raises potassium, so the level is safe',
      'Insulin drives potassium into cells and can worsen hypokalaemia, risking cardiac arrhythmia; potassium usually needs replacement first as ordered',
      'Potassium has no effect on the heart',
      'The breathing pattern will correct the potassium on its own',
    ],
    correctIndex: 1,
    rationale:
      'In DKA total body potassium is depleted even when serum levels look normal. Insulin shifts potassium into cells, so starting it with a low level can trigger dangerous hypokalaemia and arrhythmia; replacement comes first as ordered.',
    rationaleAr:
      'في حماض الكيتون السكري يكون بوتاسيوم الجسم الكلي مستنزفاً حتى لو بدا مستوى الدم طبيعياً. الأنسولين ينقل البوتاسيوم داخل الخلايا، فبدؤه مع مستوى منخفض قد يسبب نقصاً خطيراً واضطراب نظم القلب؛ التعويض أولاً حسب الأوامر.',
    lessonId: 'NV-L08-036',
  },
];
