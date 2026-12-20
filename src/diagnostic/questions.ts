/**
 * NurseVerse V3 — NCLEX readiness diagnostic question bank.
 *
 * 30 original, single-best-answer questions written for NurseVerse in
 * NCLEX style: six client-needs categories, five questions each.
 * English first, with Arabic underneath the stem, every option and
 * every rationale, matching the bilingual rule used across the app.
 *
 * Bank v2 (2026-12-10): Arabic stem/options added, correct answers
 * rebalanced across A-D and distractors lengthened so the correct
 * option is no longer usually the longest. Option ORDER changed, so
 * stored answers (option indexes) from v1 must never be re-graded
 * against this bank — see DIAGNOSTIC_BANK_VERSION gating in logic.ts.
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

/** Bump whenever option order/text changes: stored answers are option
 * indexes, so results saved under an older bank version are discarded
 * on load instead of being silently re-graded (logic.ts). */
export const DIAGNOSTIC_BANK_VERSION = 2;

export interface DiagnosticQuestion {
  id: string;
  category: DiagnosticCategoryId;
  topic: string;
  stem: string;
  /** Arabic translation of the stem, shown underneath the English. */
  stemAr: string;
  options: [string, string, string, string];
  /** Arabic translations, index-aligned with `options`. */
  optionsAr: [string, string, string, string];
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
    stemAr: 'يخطط الممرض للرعاية مع مساعد تمريض غير مرخّص (UAP). أي مهمة هي الأنسب للتفويض؟',
    options: [
      'Ambulating a stable patient on postoperative day 2 and reporting any dizziness',
      'Assessing a newly admitted patient with chest pain, including character, radiation and associated symptoms',
      'Teaching a patient how to inject insulin at home, including site rotation and sharps disposal',
      'Deciding whether a confused patient needs restraints tonight',
    ],
    optionsAr: [
      'تمشية مريض مستقر في اليوم الثاني بعد الجراحة والإبلاغ عن أي دوخة',
      'تقييم مريض قُبل حديثاً بألم في الصدر، بما في ذلك طبيعة الألم وانتشاره والأعراض المصاحبة',
      'تعليم مريض كيفية حقن الأنسولين في المنزل، بما في ذلك تدوير مواضع الحقن والتخلص من الإبر',
      'تقرير ما إذا كان المريض المشوّش يحتاج إلى تقييد الليلة',
    ],
    correctIndex: 0,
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
    stemAr: 'يتلقى الممرض تقريراً عن أربعة مرضى. أي مريض يجب أن يقيّمه الممرض أولاً؟',
    options: [
      'A patient due for discharge teaching about a low-salt diet and daily weights at home',
      'A stable patient waiting for routine morning blood work before breakfast is served',
      'A patient with chronic back pain requesting a scheduled analgesic that is now due',
      'A patient reporting new chest pressure with sweating and nausea',
    ],
    optionsAr: [
      'مريض حان وقت تعليمه قبل الخروج عن حمية قليلة الملح وقياس الوزن يومياً في المنزل',
      'مريض مستقر ينتظر تحاليل دم صباحية روتينية قبل تقديم الإفطار',
      'مريض بألم مزمن في الظهر يطلب مسكّناً مجدولاً حان وقت جرعته',
      'مريض يشتكي من ضغط جديد في الصدر مع عرق وغثيان',
    ],
    correctIndex: 3,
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
    stemAr: 'قُبل مريض يُشتبه بإصابته بسل رئوي. أي احتياطات مطلوبة؟',
    options: [
      'Standard precautions only, because tuberculosis spreads by large droplets that fall quickly',
      'Airborne precautions: fit-tested respirator and a negative-pressure room',
      'Contact precautions with gloves and gown only, plus dedicated equipment in the room',
      'Droplet precautions with a surgical mask at the bedside',
    ],
    optionsAr: [
      'الاحتياطات القياسية فقط، لأن السل ينتشر برذاذ كبير يسقط بسرعة',
      'احتياطات هوائية: كمامة تنفسية مُحكمة القياس وغرفة بضغط سلبي',
      'احتياطات تلامس بالقفازات والعباءة فقط، مع معدات مخصصة داخل الغرفة',
      'احتياطات رذاذ مع كمامة جراحية بجانب السرير',
    ],
    correctIndex: 1,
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
    stemAr:
      'مسنّ يعاني تشوشاً جديداً يحاول باستمرار النزول من السرير. أي إجراء تمريضي يعزز السلامة أكثر؟',
    options: [
      'Apply wrist restraints so the patient cannot climb out, and check circulation every hour',
      'Raise all four side rails and leave the room dark and quiet so the patient settles to sleep',
      'Keep the bed low, place the call bell in reach, and round frequently to meet needs such as toileting',
      'Tell the family they must stay at the bedside at all times, including overnight, to watch the patient',
    ],
    optionsAr: [
      'تطبيق قيود على المعصمين حتى لا يستطيع المريض النزول، وفحص الدورة الدموية كل ساعة',
      'رفع الحواجز الجانبية الأربعة وترك الغرفة مظلمة وهادئة حتى يستقر المريض وينام',
      'إبقاء السرير منخفضاً ووضع جرس النداء في المتناول والمرور المتكرر لتلبية احتياجات مثل قضاء الحاجة',
      'إخبار الأسرة بأن عليها البقاء بجانب السرير في كل الأوقات، بما في ذلك الليل، لمراقبة المريض ومنعه من النزول',
    ],
    correctIndex: 2,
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
    stemAr:
      'قبل توقيع نموذج الموافقة على الجراحة، يقول المريض للممرض: «ما زلت لا أفهم ما مخاطر هذه العملية». ماذا يجب أن يفعل الممرض؟',
    options: [
      'Pause the signing and notify the surgeon so the risks can be explained and questions answered',
      'Reassure the patient that the operation is routine, that complications are rare, and witness the signature',
      'Ask a family member to sign the consent form on the patient’s behalf',
      'Explain all the surgical risks in detail, including anaesthetic risks, so the form can be signed',
    ],
    optionsAr: [
      'إيقاف التوقيع وإبلاغ الجرّاح حتى تُشرح المخاطر ويُجاب عن الأسئلة',
      'طمأنة المريض بأن العملية روتينية وأن المضاعفات نادرة، ثم الشهادة على التوقيع',
      'طلب توقيع أحد أفراد الأسرة على نموذج الموافقة نيابة عن المريض',
      'شرح كل مخاطر الجراحة بالتفصيل، بما في ذلك مخاطر التخدير، حتى يمكن توقيع النموذج',
    ],
    correctIndex: 0,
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
    stemAr:
      'طفل صغير سليم حان موعد تطعيمه المجدول وعنده سيلان أنف بسيط دون حرارة. ما أفضل إجراء تمريضي؟',
    options: [
      'Give an antibiotic first to clear the runny nose, then vaccinate the child the next day',
      'Cancel the vaccine until the cold has completely resolved and rebook in two to four weeks',
      'Proceed with vaccination, because mild illness without fever is generally not a reason to delay',
      'Give half the dose because the child is unwell, and give the other half at the next visit',
    ],
    optionsAr: [
      'إعطاء مضاد حيوي أولاً لعلاج سيلان الأنف، ثم تطعيم الطفل في اليوم التالي',
      'إلغاء التطعيم حتى يزول البرد تماماً وإعادة الحجز بعد أسبوعين إلى أربعة أسابيع',
      'المضي في التطعيم، لأن المرض البسيط دون حرارة ليس عادة سبباً للتأجيل',
      'إعطاء نصف الجرعة لأن الطفل مريض، وإعطاء النصف الآخر في الزيارة التالية',
    ],
    correctIndex: 2,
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
    stemAr:
      'مريض يدخن يقول: «أعرف أن التدخين يضرني، لكنني لست مستعداً للإقلاع». أي رد يدعم تعزيز الصحة أكثر؟',
    options: [
      '"What do you enjoy about smoking, and what concerns you about it?"',
      '"You must quit now, or you will seriously damage your lungs and may need oxygen at home."',
      '"There is no point discussing it until you are ready, so we will leave it for another visit."',
      '"I will document that you refused all health advice, and we will not raise it again."',
    ],
    optionsAr: [
      '«ما الذي تستمتع به في التدخين، وما الذي يقلقك بشأنه؟»',
      '«يجب أن تقلع الآن، وإلا ستتلف رئتيك بشدة وقد تحتاج أكسجين في المنزل».',
      '«لا فائدة من مناقشة الأمر حتى تكون مستعداً، لذا سنتركه لزيارة أخرى».',
      '«سأوثق أنك رفضت كل النصائح الصحية، ولن نطرح الموضوع مجدداً».',
    ],
    correctIndex: 0,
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
    stemAr:
      'شخص سليم عمره 46 سنة دون تاريخ عائلي يسأل عن فحص سرطان القولون والمستقيم. أي تعليم صحيح؟',
    options: [
      'Screening starts at age 65 for everyone, the same age as most other cancer screening tests',
      'A normal blood test, including tumour markers, replaces the need for bowel screening',
      'Screening is only needed if blood appears in the stool or bowel habits change for weeks',
      'Average-risk adults should begin colorectal cancer screening at age 45',
    ],
    optionsAr: [
      'يبدأ الفحص عند عمر 65 سنة للجميع، وهو نفس عمر معظم فحوصات السرطان الأخرى',
      'تحليل دم طبيعي، بما في ذلك دلالات الأورام، يغني عن فحص الأمعاء',
      'الفحص لازم فقط إذا ظهر دم في البراز أو تغيّرت عادات الإخراج لأسابيع',
      'يجب أن يبدأ البالغون متوسطو الخطر فحص سرطان القولون والمستقيم عند عمر 45 سنة',
    ],
    correctIndex: 3,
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
    stemAr: 'أي عبارة من مريض بالسكري تُظهر فهماً صحيحاً للعناية بالقدمين؟',
    options: [
      '"I trim my toenails in a deep curve at the corners to prevent ingrown nails forming."',
      '"I inspect my feet daily, wash with lukewarm water, and never walk barefoot."',
      '"I will soak my feet in hot water every evening to improve the circulation in my toes."',
      '"I walk barefoot at home so my feet can breathe."',
    ],
    optionsAr: [
      '«أقص أظافر قدميّ بمنحنى عميق عند الزوايا لمنع نمو الأظافر داخل الجلد».',
      '«أفحص قدميّ يومياً، وأغسلهما بماء فاتر، ولا أمشي حافياً أبداً».',
      '«سأنقع قدميّ في ماء ساخن كل مساء لتحسين الدورة الدموية في أصابعي».',
      '«أمشي حافياً في المنزل حتى تتنفس قدماي».',
    ],
    correctIndex: 1,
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
    stemAr:
      'امرأة تخطط للحمل تسأل لماذا يُنصح بحمض الفوليك قبل الحمل. يشرح الممرض أنه يساعد أساساً في الوقاية من:',
    options: [
      'Gestational diabetes developing in the second half of pregnancy',
      'Pre-eclampsia and high blood pressure late in pregnancy',
      'Neural tube defects in the baby',
      'Iron-deficiency anaemia in the mother during pregnancy',
    ],
    optionsAr: [
      'سكري الحمل الذي يظهر في النصف الثاني من الحمل',
      'تسمم الحمل وارتفاع ضغط الدم في أواخر الحمل',
      'عيوب الأنبوب العصبي لدى الطفل',
      'أنيميا نقص الحديد لدى الأم أثناء الحمل',
    ],
    correctIndex: 2,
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
    stemAr:
      'مريض توفيت زوجته أمس يقول: «ما زلت لا أصدق أنها رحلت». أي رد من الممرض هو الأكثر علاجية؟',
    options: [
      '"At least she is no longer suffering, and she had a long life with her family around her."',
      '"Let’s talk about your discharge paperwork instead, so everything is ready when you leave."',
      '"You should stay strong for your children, who will be looking to you for support now."',
      '"Tell me what these last two days have been like for you."',
    ],
    optionsAr: [
      '«على الأقل لم تعد تتألم، وقد عاشت حياة طويلة وأسرتها حولها».',
      '«لنتحدث عن أوراق خروجك بدلاً من ذلك، حتى يكون كل شيء جاهزاً عند مغادرتك».',
      '«يجب أن تبقى قوياً من أجل أولادك، الذين سيعتمدون عليك في الدعم الآن».',
      '«احكِ لي كيف كان هذان اليومان الأخيران بالنسبة لك».',
    ],
    correctIndex: 3,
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
    stemAr:
      'مريض يُعالج من الاكتئاب أصبح هادئاً فجأة ويهدي ممتلكاته الشخصية. ما إجراء الممرض ذو الأولوية؟',
    options: [
      'Ask directly about thoughts of self-harm, intent and any plan, and keep the patient safe',
      'Document the behaviour in the notes and reassess the patient at the end of the shift',
      'Congratulate the patient on feeling better, reduce observation, and allow unaccompanied walks',
      'Avoid mentioning suicide or self-harm so the idea is not suggested to the patient',
    ],
    optionsAr: [
      'السؤال مباشرة عن أفكار إيذاء النفس والنية وأي خطة، والحفاظ على سلامة المريض',
      'توثيق السلوك في الملاحظات وإعادة تقييم المريض في نهاية الوردية',
      'تهنئة المريض على تحسّن شعوره وتقليل المراقبة والسماح بالمشي دون مرافق خارج الجناح وحده',
      'تجنب ذكر الانتحار أو إيذاء النفس حتى لا تُقترح الفكرة على المريض',
    ],
    correctIndex: 0,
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
    stemAr:
      'مريض يعاني نوبة هلع: يرتجف ويتنفس بسرعة ويقول: «أشعر أنني أموت». ماذا يجب أن يفعل الممرض أولاً؟',
    options: [
      'Leave the patient alone in a quiet, dim room until the attack passes on its own',
      'Stay with the patient, speak calmly in short sentences, and guide slow breathing',
      'Explain in detail the physiology of anxiety, adrenaline and hyperventilation symptoms',
      'Ask the patient to describe childhood experiences that may have caused the anxiety',
    ],
    optionsAr: [
      'ترك المريض وحده في غرفة هادئة خافتة الإضاءة حتى تمر النوبة من تلقاء نفسها',
      'البقاء مع المريض والتحدث بهدوء بجمل قصيرة وتوجيهه لتنفس بطيء',
      'شرح فسيولوجيا القلق والأدرينالين وأعراض فرط التنفس بالتفصيل',
      'طلب وصف تجارب الطفولة التي قد تكون سببت القلق',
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
    stemAr: 'مسنّ مصاب بالخرف يهيج كل مساء، ينادي ويحاول المغادرة. أي أسلوب هو الأفضل؟',
    options: [
      'Argue gently and repeatedly until the patient accepts that they are in hospital and cannot leave',
      'Move the patient to a new room each day for variety, so the evenings feel less monotonous',
      'Sedate the patient each evening before the agitation starts, using the prescribed as-needed dose',
      'Check basic needs such as pain, toileting and hunger, keep a calm routine and familiar cues',
    ],
    optionsAr: [
      'المجادلة بلطف وبشكل متكرر حتى يقبل المريض أنه في المستشفى ولا يستطيع المغادرة',
      'نقل المريض إلى غرفة جديدة كل يوم للتنويع، حتى تبدو الأمسيات أقل رتابة',
      'تخدير المريض كل مساء قبل بدء الهياج، باستخدام جرعة عند الحاجة الموصوفة',
      'فحص الاحتياجات الأساسية مثل الألم وقضاء الحاجة والجوع، والحفاظ على روتين هادئ وعلامات مألوفة',
    ],
    correctIndex: 3,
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
    stemAr:
      'مريض لديه كدمات في مراحل مختلفة من الشفاء ويتجنب التواصل البصري بينما يجيب الشريك عن كل سؤال. ماذا يجب أن يفعل الممرض؟',
    options: [
      'Tell the patient they must leave the partner today and not return home tonight',
      'Ask the partner directly, in front of the patient, whether they caused the injuries',
      'Speak with the patient alone in private, assess safety, and offer support resources',
      'Document “accidental bruising” in the notes to avoid conflict with the partner',
    ],
    optionsAr: [
      'إخبار المريض بأنه يجب أن يترك الشريك اليوم ولا يعود إلى المنزل الليلة',
      'سؤال الشريك مباشرة، أمام المريض، عما إذا كان قد سبب الإصابات',
      'التحدث مع المريض وحده على انفراد وتقييم السلامة وعرض موارد الدعم',
      'توثيق «كدمات عرضية» في الملاحظات لتجنب الخلاف مع الشريك',
    ],
    correctIndex: 2,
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
    stemAr:
      'مريض أخذ أنسولين وهو يعرق ويرتجف وقلق. سكر الدم 58 ملغ/ديسيلتر (3.2 مليمول/لتر) والمريض قادر على البلع بأمان. ماذا يجب أن يفعل الممرض؟',
    options: [
      'Give about 15 g of fast-acting carbohydrate and recheck glucose in 15 minutes',
      'Give the next scheduled insulin dose early, before the meal tray arrives on the ward',
      'Give a full meal with extra protein and fat, and recheck the glucose in 2 hours',
      'Encourage the patient to walk to raise the glucose level',
    ],
    optionsAr: [
      'إعطاء حوالي 15 غراماً من كربوهيدرات سريعة المفعول وإعادة قياس السكر بعد 15 دقيقة',
      'إعطاء جرعة الأنسولين المجدولة التالية مبكراً، قبل وصول صينية الوجبة إلى الجناح',
      'إعطاء وجبة كاملة مع بروتين ودهون إضافية، وإعادة قياس السكر بعد ساعتين من بدء تناولها',
      'تشجيع المريض على المشي لرفع مستوى السكر',
    ],
    correctIndex: 0,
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
    stemAr: 'أي عبارة تُظهر أن مريضاً يبدأ الوارفارين فهم التعليم؟',
    options: [
      '"I can take ibuprofen freely for headaches, as long as I take it with food and water."',
      '"I only need blood tests if I feel unwell or notice bleeding that will not stop."',
      '"I will stop eating all green vegetables completely so the medicine works at full strength."',
      '"I will report unusual bruising or bleeding and keep my vitamin K intake consistent."',
    ],
    optionsAr: [
      '«يمكنني أخذ الإيبوبروفين بحرية للصداع، ما دمت آخذه مع الطعام والماء».',
      '«أحتاج تحاليل دم فقط إذا شعرت بتوعك أو لاحظت نزيفاً لا يتوقف».',
      '«سأتوقف عن أكل كل الخضروات الخضراء تماماً حتى يعمل الدواء بكامل قوته».',
      '«سأبلّغ عن أي كدمات أو نزيف غير معتاد وسأحافظ على ثبات كمية فيتامين K التي أتناولها».',
    ],
    correctIndex: 3,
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
    stemAr:
      'بعد أخذ المورفين، يصعب إيقاظ المريض ومعدل تنفسه 8 في الدقيقة وحدقتا عينيه ضيقتان جداً. ما الإجراء ذو الأولوية؟',
    options: [
      'Give the next morphine dose at half strength so pain stays controlled overnight',
      'Support breathing, call for help, and give naloxone as prescribed or per protocol',
      'Document the findings, dim the lights, and reassess the patient in one hour',
      'Give a stimulant drink such as strong coffee and sit the patient fully upright',
    ],
    optionsAr: [
      'إعطاء جرعة المورفين التالية بنصف القوة حتى يبقى الألم مسيطراً عليه ليلاً',
      'دعم التنفس وطلب المساعدة وإعطاء النالوكسون حسب الوصفة أو البروتوكول',
      'توثيق النتائج وتخفيف الإضاءة وإعادة تقييم المريض بعد ساعة',
      'إعطاء مشروب منبّه مثل قهوة قوية وإجلاس المريض منتصباً تماماً',
    ],
    correctIndex: 1,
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
    stemAr:
      'مريض يأخذ الديجوكسين يشتكي غثياناً ويرى هالات صفراء حول الأضواء. النبض القمي 52 في الدقيقة. ماذا يجب أن يفعل الممرض؟',
    options: [
      'Give the digoxin with food and an antiemetic to reduce the nausea before the dose',
      'Encourage extra fluids throughout the day and give the dose a few hours late',
      'Hold the digoxin, assess the patient, and notify the provider',
      'Reassure the patient these are expected effects that settle as the body adjusts',
    ],
    optionsAr: [
      'إعطاء الديجوكسين مع الطعام ومضاد للقيء لتقليل الغثيان قبل الجرعة',
      'تشجيع سوائل إضافية طوال اليوم وإعطاء الجرعة متأخرة بضع ساعات',
      'إيقاف الديجوكسين وتقييم المريض وإبلاغ الطبيب',
      'طمأنة المريض بأن هذه آثار متوقعة تزول مع تكيّف الجسم',
    ],
    correctIndex: 2,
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
    stemAr: 'مريض بالسكري يبدأ حاصر بيتا. أي نقطة تعليم هي الأهم؟',
    options: [
      'It can mask some warning signs of low blood glucose, such as a racing heart, so glucose monitoring matters',
      'Insulin can be stopped once the beta-blocker starts controlling the heart rate',
      'Blood pressure no longer needs checking at home once the dose is established',
      'The medicine will gradually cure the diabetes over time as blood pressure improves',
    ],
    optionsAr: [
      'قد يُخفي بعض علامات تحذير هبوط سكر الدم، مثل تسارع ضربات القلب، لذا فإن قياس السكر مهم',
      'يمكن إيقاف الأنسولين بمجرد أن يبدأ حاصر بيتا في التحكم بمعدل ضربات القلب',
      'لم يعد قياس ضغط الدم في المنزل لازماً بمجرد تثبيت الجرعة',
      'الدواء سيشفي السكري تدريجياً مع الوقت مع تحسّن ضغط الدم',
    ],
    correctIndex: 0,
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
    stemAr:
      'بعد ساعتين من جراحة في البطن، المريض قلق، نبضه 122، ضغطه 92/58، والضمادة مشبعة بالدم. ما أولوية الممرض؟',
    options: [
      'Give a sedative for the restlessness and dim the lights so the patient can rest and the heart rate settles down',
      'Offer oral fluids in small sips to replace the lost volume while the dressing is reinforced and observations are repeated in 30 minutes',
      'Change the saturated dressing for a clean dry one, mark the drainage, and reassess the patient’s vital signs in one hour',
      'Assess airway and circulation, call the surgeon or rapid response team urgently, and prepare IV access and fluids as ordered',
    ],
    optionsAr: [
      'إعطاء مهدئ للقلق وتخفيف الإضاءة حتى يرتاح المريض ويستقر نبضه',
      'تقديم سوائل فموية برشفات صغيرة لتعويض الحجم المفقود أثناء تدعيم الضمادة وإعادة العلامات الحيوية بعد 30 دقيقة',
      'تغيير الضمادة المشبعة بأخرى نظيفة جافة، وتعليم كمية الإفراز، وإعادة تقييم العلامات الحيوية بعد ساعة',
      'تقييم المجرى الهوائي والدورة الدموية، واستدعاء الجرّاح أو فريق الاستجابة السريعة عاجلاً، وتجهيز وريد ومحاليل حسب الأوامر',
    ],
    correctIndex: 3,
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
    stemAr:
      'بعد خمس عشرة دقيقة من بدء نقل دم، ظهرت على المريض حرارة وقشعريرة وألم في الظهر. ماذا يجب أن يفعل الممرض أولاً؟',
    options: [
      'Slow the transfusion to a keep-vein-open rate, give a prescribed antipyretic, and observe whether the fever and chills settle',
      'Stop the transfusion, keep the IV line open with normal saline through new tubing, and notify the provider and blood bank',
      'Finish the unit more quickly so the reaction ends sooner, then send blood samples and a urine specimen to the laboratory',
      'Add the patient’s next antibiotic dose to the blood bag so both infusions finish together through the same line',
    ],
    optionsAr: [
      'إبطاء النقل إلى معدل إبقاء الوريد مفتوحاً، وإعطاء خافض حرارة، ومراقبة ما إذا كانت الحرارة والقشعريرة تزولان',
      'إيقاف النقل، وإبقاء الوريد مفتوحاً بمحلول ملحي طبيعي عبر أنبوب جديد، وإبلاغ الطبيب وبنك الدم',
      'إنهاء الوحدة بسرعة أكبر حتى ينتهي التفاعل أسرع، ثم إرسال عينات دم وبول إلى المختبر',
      'إضافة جرعة المضاد الحيوي التالية إلى كيس الدم حتى ينتهي التسريبان معاً عبر نفس الخط',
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
    stemAr: 'مريض لديه درنق صدري تظهر فقاعات مستمرة في حجرة ختم الماء. كيف يجب أن يفسّر الممرض ذلك؟',
    options: [
      'It suggests an air leak; check connections and the system, assess the patient, and escalate if it persists',
      'It means the lung has fully re-expanded and sealed, so clamp the drain and prepare for its removal',
      'It means suction should be increased to maximum until the bubbling stops and the water level stabilises',
      'It is always normal after chest surgery and needs no action beyond routine hourly drainage measurements',
    ],
    optionsAr: [
      'يشير إلى تسرب هواء؛ افحص الوصلات والنظام، وقيّم المريض، وصعّد الأمر إذا استمر',
      'يعني أن الرئة تمددت من جديد بالكامل وانغلقت، لذا أغلق الدرنق بمشبك وجهّز لإزالته',
      'يعني أنه يجب زيادة الشفط إلى الحد الأقصى حتى تتوقف الفقاعات ويستقر مستوى الماء',
      'هذا طبيعي دائماً بعد جراحة الصدر ولا يحتاج إجراءً سوى قياس الإفراز كل ساعة بشكل روتيني',
    ],
    correctIndex: 0,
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
    stemAr:
      'نتيجة بوتاسيوم مريض 6.2 مليمول/لتر وتخطيط القلب يُظهر موجات T مدببة. ما إجراء التمريض ذو الأولوية؟',
    options: [
      'Give oral potassium chloride as previously scheduled, because the ECG changes may be a recording artefact',
      'Encourage potassium-rich foods such as bananas and oranges to stabilise the heart rhythm over the next few hours',
      'Place the patient on cardiac monitoring, notify the provider urgently, and hold potassium supplements',
      'Repeat the test next week as an outpatient, reporting palpitations meanwhile',
    ],
    optionsAr: [
      'إعطاء كلوريد البوتاسيوم فموياً كما هو مجدول سابقاً، لأن تغيّرات التخطيط قد تكون خطأ تسجيل',
      'تشجيع أطعمة غنية بالبوتاسيوم مثل الموز والبرتقال لتثبيت نظم القلب خلال الساعات التالية',
      'وضع المريض على مراقبة قلبية، وإبلاغ الطبيب عاجلاً، وإيقاف مكملات البوتاسيوم',
      'إعادة التحليل الأسبوع القادم في العيادة الخارجية والإبلاغ عن الخفقان في هذه الأثناء',
    ],
    correctIndex: 2,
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
    stemAr:
      'بعد جراحة الغدة الدرقية، يشتكي مريض وخزاً حول الفم والأصابع، ويحدث ارتعاش في الوجه عند النقر على الخد. ماذا يشير ذلك؟',
    options: [
      'Hypercalcaemia from excess parathyroid hormone released during surgery, which usually settles without treatment',
      'Normal healing that needs no follow-up beyond routine wound checks',
      'A skin reaction to the surgical dressing adhesive, best treated by changing to a hypoallergenic dressing',
      'Hypocalcaemia, possibly from parathyroid gland injury; assess the airway and notify the provider',
    ],
    optionsAr: [
      'فرط كالسيوم الدم بسبب هرمون جار درقي زائد أُطلق أثناء الجراحة، ويزول عادة دون علاج أو تدخل',
      'شفاء طبيعي لا يحتاج متابعة سوى فحص الجرح الروتيني',
      'تفاعل جلدي مع لاصق ضمادة الجراحة، وأفضل علاج له تغييرها إلى ضمادة مضادة للحساسية',
      'نقص كالسيوم الدم، ربما بسبب إصابة الغدد جار الدرقية؛ قيّم المجرى الهوائي وأبلغ الطبيب',
    ],
    correctIndex: 3,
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
    stemAr:
      'مريض بفشل القلب ضاق نفسه فجأة، لا يستطيع الاستلقاء، خرخرة في كل رئتيه وتشبع أكسجينه 88%. ماذا يجب أن يفعل الممرض أولاً؟',
    options: [
      'Encourage a large glass of water and a salty snack to support the blood pressure before reassessing',
      'Sit the patient upright, apply oxygen, assess, and escalate urgently',
      'Wait for the routine morning round, keeping the patient under hourly observation in the meantime',
      'Lay the patient flat with the legs elevated to rest the heart and improve venous return to the circulation',
    ],
    optionsAr: [
      'تشجيع كوب كبير من الماء ووجبة خفيفة مالحة لدعم ضغط الدم قبل إعادة التقييم',
      'إجلاس المريض منتصباً، وإعطاء الأكسجين، والتقييم، والتصعيد عاجلاً',
      'انتظار المرور الصباحي الروتيني، مع إبقاء المريض تحت مراقبة كل ساعة في هذه الأثناء',
      'إرقاد المريض مسطحاً مع رفع الساقين لإراحة القلب وتحسين العود الوريدي إلى الدورة الدموية',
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
    stemAr:
      'أثناء نوبة ربو، يستطيع المريض الكلام بكلمات مفردة فقط، يستخدم عضلات رقبته للتنفس، وأصبح الصفير هادئاً جداً. كيف يجب أن يفسّر الممرض ذلك؟',
    options: [
      'This is a severe attack with very limited airflow; give prescribed reliever therapy and escalate urgently',
      'The patient should be encouraged to cough forcefully for several minutes to clear mucus from the airways',
      'The attack is resolving because the wheeze is quieter and the airways are opening up as the prescribed treatment takes effect',
      'The patient needs calm reassurance only, because anxiety is now the main cause of the breathlessness',
    ],
    optionsAr: [
      'هذه نوبة شديدة بتدفق هواء محدود جداً؛ أعطِ العلاج الموسّع الموصوف وصعّد عاجلاً',
      'يجب تشجيع المريض على السعال بقوة لعدة دقائق لطرد المخاط من المجاري الهوائية',
      'النوبة تزول لأن الصفير أصبح أهدأ والمجاري الهوائية تنفتح مع بدء مفعول العلاج الموصوف',
      'المريض يحتاج طمأنة هادئة فقط، لأن القلق أصبح الآن السبب الرئيسي لضيق النفس',
    ],
    correctIndex: 0,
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
    stemAr:
      'مريض بعدوى في المسالك البولية الآن لديه حرارة، نبض 118، ضغط 94/56، تنفس سريع وتشوش جديد. ما أولوية الممرض؟',
    options: [
      'Recheck the vital signs at the next routine observation round and compare them with the admission baseline',
      'Give oral fluids in small frequent sips and encourage sleep so the fever breaks naturally overnight',
      'Recognise possible sepsis, escalate urgently, and prepare for cultures, fluids and antibiotics as ordered without delay',
      'Document the findings carefully in the notes for the next shift to review with the medical team',
    ],
    optionsAr: [
      'إعادة قياس العلامات الحيوية في جولة المراقبة الروتينية التالية ومقارنتها بخط أساس القبول',
      'إعطاء سوائل فموية برشفات صغيرة متكررة وتشجيع النوم حتى تنكسر الحرارة طبيعياً ليلاً',
      'التعرّف على إنتان محتمل، والتصعيد عاجلاً، والتجهيز للمزارع والمحاليل والمضادات الحيوية حسب الأوامر دون تأخير',
      'توثيق النتائج بعناية في الملاحظات لتراجعها الوردية التالية مع الفريق الطبي',
    ],
    correctIndex: 2,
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
    stemAr:
      'ظهر على مريض فجأة تدلّي في الوجه وضعف في الذراع اليمنى وكلام متلعثم. ما إجراء الممرض ذو الأولوية؟',
    options: [
      'Let the patient rest in a quiet room and reassess the weakness and speech after lunch and medication',
      'Ask the family to drive the patient to another hospital that has a larger neurology department',
      'Offer small sips of water to check whether swallowing is safe before calling the medical team for review',
      'Note the time symptoms started or last known well, activate the stroke response urgently, and keep the patient nil by mouth until assessed',
    ],
    optionsAr: [
      'ترك المريض يرتاح في غرفة هادئة وإعادة تقييم الضعف والكلام بعد الغداء والدواء',
      'طلب أن تقود الأسرة المريض إلى مستشفى آخر لديه قسم أعصاب أكبر',
      'تقديم رشفات صغيرة من الماء للتحقق من سلامة البلع قبل استدعاء الفريق الطبي للمراجعة',
      'تسجيل وقت بدء الأعراض أو آخر وقت كان فيه طبيعياً، وتفعيل استجابة الجلطات عاجلاً، ومنع الأكل والشرب حتى التقييم',
    ],
    correctIndex: 3,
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
    stemAr:
      'مريض بحماض الكيتون السكري جاف وتنفسه عميق سريع. البوتاسيوم 3.1 مليمول/لتر قبل بدء الأنسولين. لماذا يجب أن يصعّد الممرض هذه النتيجة قبل الأنسولين؟',
    options: [
      'The deep rapid breathing pattern will correct the potassium on its own as the acidosis gradually resolves',
      'Insulin drives potassium into cells and can worsen hypokalaemia, risking cardiac arrhythmia; potassium usually needs replacement first as ordered',
      'Insulin raises serum potassium as it corrects the acidosis, so a level of 3.1 is safe to proceed with treatment',
      'Potassium has no meaningful effect on cardiac rhythm, so the result can be filed and repeated tomorrow',
    ],
    optionsAr: [
      'نمط التنفس العميق السريع سيصحح البوتاسيوم من تلقاء نفسه مع زوال الحماض تدريجياً',
      'الأنسولين يدفع البوتاسيوم داخل الخلايا وقد يفاقم نقصه، مخاطراً باضطراب نظم القلب؛ عادة يحتاج البوتاسيوم تعويضاً أولاً حسب الأوامر',
      'الأنسولين يرفع بوتاسيوم الدم أثناء تصحيحه الحماض، لذا مستوى 3.1 آمن للمضي في العلاج',
      'ليس للبوتاسيوم تأثير يُذكر على نظم القلب، لذا يمكن حفظ النتيجة وإعادتها غداً',
    ],
    correctIndex: 1,
    rationale:
      'In DKA total body potassium is depleted even when serum levels look normal. Insulin shifts potassium into cells, so starting it with a low level can trigger dangerous hypokalaemia and arrhythmia; replacement comes first as ordered.',
    rationaleAr:
      'في حماض الكيتون السكري يكون بوتاسيوم الجسم الكلي مستنزفاً حتى لو بدا مستوى الدم طبيعياً. الأنسولين ينقل البوتاسيوم داخل الخلايا، فبدؤه مع مستوى منخفض قد يسبب نقصاً خطيراً واضطراب نظم القلب؛ التعويض أولاً حسب الأوامر.',
    lessonId: 'NV-L08-036',
  },
];
