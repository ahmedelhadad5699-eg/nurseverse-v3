// NurseVerse V3 — Stage C full lesson content, Level 01, wave 1 (NV-L01-001..005).
// English first with Arabic under every section, matching the house style.
// Content is aligned to recognised standards (ICN definition of nursing,
// WHO State of the World's Nursing, NCLEX-RN test plan categories) — it is
// aligned to these bodies' published guidance, not certified by them.
import type { Lesson } from '../types';

export const LEVEL_01_CONTENT_WAVE1: Lesson[] = [
  {
    id: 'NV-L01-001',
    level: 1,
    levelId: 'L01',
    levelName: 'Nursing Foundations & Professional Identity',
    domainIds: ['C01'],
    unit: 'Nursing Foundations',
    title: 'The History of Nursing: From Ancient Care to Modern Profession',
    subtitle: 'How caregiving became a scientific profession',
    subtitleAr: 'كيف تحولت رعاية المرضى إلى مهنة علمية',
    durationMin: 15,
    estimatedMinutes: 15,
    difficulty: 'beginner',
    summary:
      'Nursing has grown from informal family caregiving into a recognised scientific profession with its own knowledge base and standards. This lesson traces that journey through key eras, reformers and milestones that shaped modern nursing practice.',
    learningObjectives: [
      'Describe the major historical eras that shaped modern nursing',
      'Identify key figures who advanced nursing as a profession',
      'Explain how historical developments influence current nursing practice',
    ],
    competencyTags: ['ethics', 'communication', 'evidence-based-practice'],
    status: 'published',
    quizSetId: 'quiz-NV-L01-001',
    references: [
      'Aligned to the ICN definition of nursing and ICN historical records (aligned to, not certified by ICN)',
      'WHO State of the World\'s Nursing 2020 (aligned to, not certified by WHO)',
    ],
    sections: [
      {
        title: 'Caregiving before professional nursing',
        titleAr: 'الرعاية قبل التمريض المهني',
        bodyEn:
          'For most of human history, care of the sick was informal: family members, religious orders and community healers provided comfort, hygiene and herbal remedies. Knowledge was passed by tradition rather than study, and caregivers had no formal training, no standards and no professional recognition. Understanding this starting point explains why later reformers fought so hard for education and registration.',
        bodyAr:
          'عبر معظم التاريخ البشري كانت رعاية المرضى غير رسمية: أفراد الأسرة والرهبان والمعالجون الشعبيون قدموا المواساة والنظافة والعلاجات العشبية. انتقلت المعرفة بالتقليد لا بالدراسة، ولم يكن لمقدمي الرعاية تدريب رسمي أو معايير أو اعتراف مهني. فهم هذه البداية يفسر لماذا ناضل المصلحون اللاحقون من أجل التعليم والترخيص.',
        keyPoints: [
          'Early care was informal, family- and religion-based',
          'Knowledge passed by tradition, not formal education',
          'No standards or professional recognition existed',
        ],
        keyPointsAr: [
          'كانت الرعاية المبكرة غير رسمية قائمة على الأسرة والدين',
          'انتقلت المعرفة بالتقليد لا بالتعليم الرسمي',
          'لم تكن هناك معايير أو اعتراف مهني',
        ],
      },
      {
        title: 'The nineteenth-century turning point',
        titleAr: 'نقطة التحول في القرن التاسع عشر',
        bodyEn:
          'The 1800s brought the decisive change. Florence Nightingale\'s work in the Crimean War (1854) showed that organised care, hygiene and statistics could cut death rates dramatically. In 1860 she opened the first scientific nursing school at St Thomas\' Hospital in London, separating nursing education from religious apprenticeship and grounding it in observation and evidence.',
        bodyAr:
          'جاء القرن التاسع عشر بالتغيير الحاسم. أظهر عمل فلورانس نايتنجيل في حرب القرم (1854) أن الرعاية المنظمة والنظافة والإحصاء يمكن أن تخفض الوفيات بشكل كبير. وفي 1860 افتتحت أول مدرسة تمريض علمية في مستشفى سانت توماس بلندن، ففصلت تعليم التمريض عن التدريب الديني وأسسته على الملاحظة والدليل.',
        keyPoints: [
          'Crimean War (1854): organised care reduced deaths',
          '1860: first scientific nursing school in London',
          'Nursing education separated from religious apprenticeship',
        ],
        keyPointsAr: [
          'حرب القرم 1854: الرعاية المنظمة خفضت الوفيات',
          '1860: أول مدرسة تمريض علمية في لندن',
          'انفصل تعليم التمريض عن التدريب الديني',
        ],
      },
      {
        title: 'The twentieth century: licensure, science and specialisation',
        titleAr: 'القرن العشرون: الترخيص والعلم والتخصص',
        bodyEn:
          'The 1900s turned nursing into a regulated profession. Countries introduced licensure and registration to protect the public, nursing moved into universities, and research built a distinct body of knowledge. New roles appeared — nurse practitioners, clinical specialists, nurse educators and researchers — and wars and pandemics repeatedly proved that nurses are central to every health system.',
        bodyAr:
          'حول القرن العشرون التمريض إلى مهنة منظمة. أدخلت الدول الترخيص والتسجيل لحماية الجمهور، وانتقل التمريض إلى الجامعات، وبنى البحث العلمي قاعدة معرفية مستقلة. ظهرت أدوار جديدة — ممرضون ممارسون وأخصائيون إكلينيكيون ومعلمون وباحثون — وأثبتت الحروب والأوبئة مراراً أن الممرضين محور كل نظام صحي.',
        keyPoints: [
          'Licensure and registration protect the public',
          'Nursing education moved into universities',
          'Research built nursing\'s own body of knowledge',
        ],
        keyPointsAr: [
          'الترخيص والتسجيل يحميان الجمهور',
          'انتقل تعليم التمريض إلى الجامعات',
          'بنى البحث قاعدة معرفية خاصة بالتمريض',
        ],
      },
      {
        title: 'Why history matters at the bedside today',
        titleAr: 'لماذا يهم التاريخ بجانب سرير المريض اليوم',
        bodyEn:
          'Modern expectations — hand hygiene, patient assessment, documentation, ethical codes, evidence-based practice — all grew directly from this history. When you record vital signs, question an unsafe order or comfort a frightened patient, you practise what generations of nurses built. The World Health Organization\'s State of the World\'s Nursing report shows nurses are the largest health workforce globally, and history explains both that reach and the responsibility that comes with it.',
        bodyAr:
          'التوقعات الحديثة — نظافة اليدين وتقييم المريض والتوثيق ومدونات الأخلاق والممارسة المبنية على الدليل — نشأت كلها من هذا التاريخ. عندما تسجل العلامات الحيوية أو تستفسر عن أمر غير آمن أو تواسي مريضاً خائفاً، فأنت تمارس ما بناه أجيال من الممرضين. يوضح تقرير منظمة الصحة العالمية عن التمريض في العالم أن الممرضين أكبر قوة عاملة صحية عالمياً، والتاريخ يفسر هذا الانتشار والمسؤولية المصاحبة له.',
        keyPoints: [
          'Modern standards grew directly from nursing history',
          'Daily bedside practice carries that legacy',
          'Nurses are the largest global health workforce (WHO)',
        ],
        keyPointsAr: [
          'نشأت المعايير الحديثة مباشرة من تاريخ التمريض',
          'الممارسة اليومية بجانب السرير تحمل هذا الإرث',
          'الممرضون أكبر قوة عاملة صحية في العالم (WHO)',
        ],
      },
    ],
  },
  {
    id: 'NV-L01-002',
    level: 1,
    levelId: 'L01',
    levelName: 'Nursing Foundations & Professional Identity',
    domainIds: ['C01'],
    unit: 'Nursing Foundations',
    title: 'Florence Nightingale and the Birth of Modern Nursing',
    subtitle: 'Crimea, statistics and the first nursing school',
    subtitleAr: 'القرم والإحصاء وأول مدرسة تمريض',
    durationMin: 15,
    estimatedMinutes: 15,
    difficulty: 'beginner',
    summary:
      'Florence Nightingale transformed nursing during the Crimean War by using observation, hygiene and statistics to reduce deaths among wounded soldiers. Her environmental ideas and her founding of formal nurse training remain the foundation of modern nursing education and practice.',
    learningObjectives: [
      'Describe Nightingale\'s contributions during the Crimean War',
      'Explain the core ideas of Nightingale\'s environmental approach',
      'Discuss how Nightingale\'s work shaped nurse education and professional standards',
    ],
    competencyTags: ['patient-safety', 'evidence-based-practice', 'quality-improvement'],
    status: 'published',
    quizSetId: 'quiz-NV-L01-002',
    references: [
      'Nightingale F. Notes on Nursing (1859) — primary source',
      'Aligned to ICN historical records and WHO State of the World\'s Nursing 2020 (aligned to, not certified by these bodies)',
    ],
    sections: [
      {
        title: 'Scutari: what Nightingale found',
        titleAr: 'سكوتاري: ما وجدته نايتنجيل',
        bodyEn:
          'In 1854 Nightingale arrived at the military hospital in Scutari during the Crimean War. Wounded soldiers lay in overcrowded, filthy wards; more men were dying of infections like typhus, cholera and dysentery than of their wounds. She organised cleaning, ventilation, laundry, nutrition and disciplined nursing rounds — and mortality fell sharply. Her nightly lamp-lit rounds became the lasting image of nursing vigilance.',
        bodyAr:
          'في 1854 وصلت نايتنجيل إلى المستشفى العسكري في سكوتاري خلال حرب القرم. كان الجنود الجرحى يرقدون في أجنحة مزدحمة قذرة، وكان عدد من يموتون بالعدوى كالتيفوس والكوليرا والزحار أكبر ممن يموتون بجروحهم. نظمت التنظيف والتهوية والغسيل والتغذية وجولات تمريض منضبطة — فانخفضت الوفيات بشدة. أصبحت جولاتها الليلية بالمصباح صورة خالدة ليقظة التمريض.',
        keyPoints: [
          'More soldiers died of infection than of wounds',
          'Cleaning, ventilation, laundry and nutrition cut mortality',
          'The lamp: a symbol of vigilant nursing care',
        ],
        keyPointsAr: [
          'مات جنود بالعدوى أكثر مما ماتوا بجروحهم',
          'التنظيف والتهوية والغسيل والتغذية خفضت الوفيات',
          'المصباح: رمز الرعاية التمريضية اليقظة',
        ],
      },
      {
        title: 'Data as a nursing tool',
        titleAr: 'البيانات كأداة تمريضية',
        bodyEn:
          'Nightingale was a pioneering statistician. She collected mortality data, invented her polar area (rose) diagram to make the numbers undeniable, and used them to persuade the British government to reform army health. This is the ancestor of modern quality improvement and evidence-based practice: measure outcomes, show the evidence, change the system.',
        bodyAr:
          'كانت نايتنجيل إحصائية رائدة. جمعت بيانات الوفيات وابتكرت مخططها القطبي (الوردي) لتجعل الأرقام غير قابلة للإنكار، واستخدمتها لإقناع الحكومة البريطانية بإصلاح الصحة العسكرية. هذا هو أصل التحسين المستمر للجودة والممارسة المبنية على الدليل: قِس النتائج، واعرض الدليل، وغيّر النظام.',
        keyPoints: [
          'She used statistics to prove hygiene saves lives',
          'Her rose diagram made data persuasive',
          'Root of evidence-based practice and quality improvement',
        ],
        keyPointsAr: [
          'استخدمت الإحصاء لإثبات أن النظافة تنقذ الأرواح',
          'جعل مخططها الوردي البيانات مقنعة',
          'أصل الممارسة المبنية على الدليل وتحسين الجودة',
        ],
      },
      {
        title: 'The environmental model',
        titleAr: 'النموذج البيئي',
        bodyEn:
          'In Notes on Nursing (1859), Nightingale argued that nursing puts the patient in the best condition for nature to act: fresh air, pure water, light, cleanliness, quiet and good nutrition. The nurse manages the environment so healing can happen. Modern infection control, ward design and patient-comfort standards still follow this logic.',
        bodyAr:
          'في كتابها "ملاحظات على التمريض" (1859) رأت نايتنجيل أن التمريض يضع المريض في أفضل حالة لتعمل الطبيعة: هواء نقي وماء نظيف وضوء ونظافة وهدوء وتغذية جيدة. يدير الممرض البيئة ليحدث الشفاء. لا تزال مكافحة العدوى الحديثة وتصميم الأجنحة ومعايير راحة المريض تتبع هذا المنطق.',
        keyPoints: [
          'Nursing manages the patient\'s environment for healing',
          'Air, water, light, cleanliness, quiet, nutrition',
          'Basis of modern infection control and ward design',
        ],
        keyPointsAr: [
          'يدير التمريض بيئة المريض من أجل الشفاء',
          'الهواء والماء والضوء والنظافة والهدوء والتغذية',
          'أساس مكافحة العدوى وتصميم الأجنحة الحديث',
        ],
      },
      {
        title: 'Her legacy in your education',
        titleAr: 'إرثها في تعليمك',
        bodyEn:
          'The Nightingale Training School (1860) set the pattern your own programme follows: formal admission, supervised clinical practice, lectures and examinations. She insisted nursing was a skilled profession for educated women, not unskilled servitude. Every time you wash your hands before touching a patient, record observations or ask "what does the evidence say?", you are practising Nightingale\'s ideas.',
        bodyAr:
          'وضعت مدرسة نايتنجيل للتدريب (1860) النمط الذي يتبعه برنامجك اليوم: قبول رسمي وممارسة إكلينيكية تحت الإشراف ومحاضرات وامتحانات. أصرت على أن التمريض مهنة ماهرة للنساء المتعلمات لا خدمة غير ماهرة. في كل مرة تغسل يديك قبل لمس مريض أو تسجل الملاحظات أو تسأل "ماذا يقول الدليل؟" فأنت تمارس أفكار نايتنجيل.',
        keyPoints: [
          '1860 school: formal admission, supervised practice, exams',
          'Nursing as skilled, educated work',
          'Hand hygiene and observation are her living legacy',
        ],
        keyPointsAr: [
          'مدرسة 1860: قبول رسمي وممارسة تحت الإشراف وامتحانات',
          'التمريض عمل ماهر متعلم',
          'نظافة اليدين والملاحظة إرثها الحي',
        ],
      },
    ],
  },
  {
    id: 'NV-L01-003',
    level: 1,
    levelId: 'L01',
    levelName: 'Nursing Foundations & Professional Identity',
    domainIds: ['C01'],
    unit: 'Nursing Foundations',
    title: 'The ICN Definition of Nursing and Its Four Core Roles',
    subtitle: 'One definition that guides every setting',
    subtitleAr: 'تعريف واحد يوجه كل بيئات العمل',
    durationMin: 15,
    estimatedMinutes: 15,
    difficulty: 'beginner',
    summary:
      'The International Council of Nurses defines nursing as autonomous and collaborative care of individuals of all ages, families, groups and communities. This lesson explores the four core roles in that definition and shows how they guide everyday nursing practice in every setting.',
    learningObjectives: [
      'State the International Council of Nurses definition of nursing',
      'Explain the four core roles of nursing',
      'Apply the definition to real examples of nursing practice',
    ],
    competencyTags: ['communication', 'ethics', 'health-promotion'],
    status: 'published',
    quizSetId: 'quiz-NV-L01-003',
    references: [
      'International Council of Nurses, The ICN Definition of Nursing (aligned to, not certified by ICN)',
    ],
    sections: [
      {
        title: 'The ICN definition',
        titleAr: 'تعريف المجلس الدولي للتمريض',
        bodyEn:
          'The International Council of Nurses (ICN) defines nursing as "autonomous and collaborative care of individuals of all ages, families, groups and communities, sick or well, and in all settings." Two words carry the profession: autonomous — nurses make independent judgements within their scope — and collaborative — nurses work with patients, families and the wider team. "Sick or well" makes prevention and health promotion as much nursing as bedside care.',
        bodyAr:
          'يعرف المجلس الدولي للتمريض (ICN) التمريض بأنه "رعاية مستقلة وتشاركية للأفراد من جميع الأعمار والأسر والجماعات والمجتمعات، مرضى كانوا أو أصحاء، وفي جميع البيئات". كلمتان تحملان المهنة: مستقلة — يتخذ الممرضون أحكاماً مستقلة ضمن نطاقهم — وتشاركية — يعملون مع المرضى والأسر والفريق الأوسع. عبارة "مرضى أو أصحاء" تجعل الوقاية وتعزيز الصحة جزءاً من التمريض مثل الرعاية بجانب السرير.',
        keyPoints: [
          'ICN: autonomous and collaborative care, all ages, all settings',
          'Autonomy = independent judgement within scope',
          'Care includes the well, not only the sick',
        ],
        keyPointsAr: [
          'ICN: رعاية مستقلة وتشاركية لكل الأعمار في كل البيئات',
          'الاستقلالية = حكم مستقل ضمن النطاق',
          'الرعاية تشمل الأصحاء لا المرضى فقط',
        ],
      },
      {
        title: 'Role one and two: promoting health and preventing illness',
        titleAr: 'الدوران الأول والثاني: تعزيز الصحة والوقاية من المرض',
        bodyEn:
          'The ICN definition names four roles. First, promoting health: teaching, screening, immunisation and supporting healthy lifestyles in clinics, schools and communities. Second, preventing illness: identifying risks early — hand hygiene, fall precautions, pressure-injury prevention, vaccination — so problems never start. Much of this work is invisible when it succeeds, which is exactly the point.',
        bodyAr:
          'يسمي تعريف ICN أربعة أدوار. الأول تعزيز الصحة: التثقيف والفحص والتطعيم ودعم أنماط الحياة الصحية في العيادات والمدارس والمجتمعات. الثاني الوقاية من المرض: كشف المخاطر مبكراً — نظافة اليدين واحتياطات السقوط والوقاية من قرح الضغط والتطعيم — حتى لا تبدأ المشكلات أصلاً. الكثير من هذا العمل غير مرئي عندما ينجح، وهذا هو المقصود تماماً.',
        keyPoints: [
          'Health promotion: teaching, screening, immunisation',
          'Illness prevention: find risks before harm starts',
          'Success here is often invisible — and intended',
        ],
        keyPointsAr: [
          'تعزيز الصحة: التثقيف والفحص والتطعيم',
          'الوقاية: كشف المخاطر قبل حدوث الضرر',
          'النجاح هنا غالباً غير مرئي — وهذا مقصود',
        ],
      },
      {
        title: 'Role three and four: restoring health and alleviating suffering',
        titleAr: 'الدوران الثالث والرابع: استعادة الصحة وتخفيف المعاناة',
        bodyEn:
          'Third, restoring health: assessment, medications, wound care, rehabilitation support and care planning that move a patient from illness back towards function. Fourth, alleviating suffering: pain relief, comfort measures, psychological support and dignified end-of-life care when cure is not possible. These two roles meet at the bedside, where skilled technique and human compassion are both required — often in the same minute.',
        bodyAr:
          'الثالث استعادة الصحة: التقييم والأدوية والعناية بالجروح ودعم التأهيل وتخطيط الرعاية لإعادة المريض من المرض إلى الوظيفة. الرابع تخفيف المعاناة: تسكين الألم وإجراءات الراحة والدعم النفسي ورعاية كريمة لنهاية الحياة عندما يستحيل الشفاء. يلتقي الدوران بجانب السرير، حيث تتطلب المهارة الفنية والرحمة الإنسانية معاً — أحياناً في الدقيقة نفسها.',
        keyPoints: [
          'Restoring health: treatment, rehabilitation, care planning',
          'Alleviating suffering: comfort and dignity, always',
          'Technique and compassion work together',
        ],
        keyPointsAr: [
          'استعادة الصحة: العلاج والتأهيل وتخطيط الرعاية',
          'تخفيف المعاناة: الراحة والكرامة دائماً',
          'المهارة والرحمة يعملان معاً',
        ],
      },
      {
        title: 'Applying the definition to your practice',
        titleAr: 'تطبيق التعريف على ممارستك',
        bodyEn:
          'Test any task against the definition. Giving a medication is restoring health; checking the allergy band first is preventing illness; teaching the patient what the tablet does is promoting health; sitting with an anxious patient is alleviating suffering. One medication round can hold all four roles. The definition is not a slogan — it is a daily checklist for what makes an act nursing rather than just a task.',
        bodyAr:
          'اختبر أي مهمة مقابل التعريف. إعطاء دواء هو استعادة للصحة؛ والتحقق من سوار الحساسية أولاً وقاية من المرض؛ وتعليم المريض ما يفعله القرص تعزيز للصحة؛ والجلوس مع مريض قلق تخفيف للمعاناة. جولة أدوية واحدة قد تحتوي الأدوار الأربعة كلها. التعريف ليس شعاراً — بل قائمة تحقق يومية لما يجعل الفعل تمريضاً لا مجرد مهمة.',
        keyPoints: [
          'Every task maps to one or more of the four roles',
          'One medication round can include all four',
          'The definition separates nursing from task-doing',
        ],
        keyPointsAr: [
          'كل مهمة تنطبق على دور واحد أو أكثر',
          'جولة أدوية واحدة قد تشمل الأدوار الأربعة',
          'التعريف يميز التمريض عن مجرد تنفيذ المهام',
        ],
      },
    ],
  },
  {
    id: 'NV-L01-004',
    level: 1,
    levelId: 'L01',
    levelName: 'Nursing Foundations & Professional Identity',
    domainIds: ['C01'],
    unit: 'Nursing Foundations',
    title: 'Professional Nursing Roles: Clinician, Educator, Advocate and Leader',
    subtitle: 'Many roles, one shift',
    subtitleAr: 'أدوار كثيرة في وردية واحدة',
    durationMin: 15,
    estimatedMinutes: 15,
    difficulty: 'beginner',
    summary:
      'Nurses work as clinicians, educators, advocates, leaders and researchers, often combining several roles in a single shift. This lesson describes each role and explains how nurses move between them to meet the needs of patients, families and communities.',
    learningObjectives: [
      'Describe the major professional roles of the nurse',
      'Give examples of each role in clinical practice',
      'Explain how the roles overlap in everyday nursing work',
    ],
    competencyTags: ['communication', 'leadership', 'patient-education'],
    status: 'published',
    quizSetId: 'quiz-NV-L01-004',
    references: [
      'Aligned to the ICN definition of nursing and the NCLEX-RN test plan category Safe and Effective Care Environment (aligned to, not certified by these bodies)',
    ],
    sections: [
      {
        title: 'Clinician',
        titleAr: 'الممارس الإكلينيكي',
        bodyEn:
          'The clinician role is the visible core: assessing patients, monitoring vital signs and responses, giving medications safely, performing procedures, managing wounds and recognising deterioration early. Clinical judgement — noticing the small change that matters and acting on it — is what separates a professional nurse from a task performer. This role dominates the NCLEX-RN test plan categories of physiological integrity and safe, effective care.',
        bodyAr:
          'دور الممارس الإكلينيكي هو الجوهر المرئي: تقييم المرضى ومراقبة العلامات الحيوية والاستجابات وإعطاء الأدوية بأمان وتنفيذ الإجراءات والعناية بالجروح واكتشاف التدهور مبكراً. الحكم الإكلينيكي — ملاحظة التغير الصغير المهم والتصرف بناءً عليه — هو ما يميز الممرض المهني عن منفذ المهام. يهيمن هذا الدور على فئات السلامة الفسيولوجية والرعاية الآمنة الفعالة في خطة اختبار NCLEX-RN.',
        keyPoints: [
          'Assessment, medication safety, procedures, early warning',
          'Clinical judgement = noticing what matters and acting',
          'Core of NCLEX-RN physiological integrity categories',
        ],
        keyPointsAr: [
          'التقييم وأمان الأدوية والإجراءات والإنذار المبكر',
          'الحكم الإكلينيكي = ملاحظة المهم والتصرف',
          'جوهر فئات السلامة الفسيولوجية في NCLEX-RN',
        ],
      },
      {
        title: 'Educator',
        titleAr: 'المعلّم',
        bodyEn:
          'Nurses teach constantly: how to use an inhaler, how to check blood sugar, what a diagnosis means, how to care for a wound at home. Good teaching checks understanding — ask the patient to show or explain it back (teach-back) — and respects culture, language and health literacy. Education reduces readmissions and gives patients control over their own health.',
        bodyAr:
          'يعلم الممرضون باستمرار: كيفية استخدام البخاخة وفحص سكر الدم ومعنى التشخيص والعناية بالجرح في المنزل. التعليم الجيد يتحقق من الفهم — اطلب من المريض أن يشرح أو يُظهر ما تعلمه (التعليم بالاسترجاع) — ويحترم الثقافة واللغة والثقافة الصحية. التثقيف يقلل إعادة الدخول للمستشفى ويمنح المرضى السيطرة على صحتهم.',
        keyPoints: [
          'Teaching is continuous, not a single session',
          'Teach-back confirms real understanding',
          'Respect culture, language and health literacy',
        ],
        keyPointsAr: [
          'التعليم مستمر وليس جلسة واحدة',
          'التعليم بالاسترجاع يؤكد الفهم الحقيقي',
          'احترم الثقافة واللغة والثقافة الصحية',
        ],
      },
      {
        title: 'Advocate',
        titleAr: 'المدافع',
        bodyEn:
          'Advocacy means protecting the patient\'s rights, choices and safety: making sure consent is truly informed, speaking up about unsafe orders or conditions, supporting a patient\'s refusal of treatment, and connecting families to resources. The nurse is often the only team member at the bedside all day — advocacy grows from that closeness. Document concerns and use the chain of command when speaking up is not enough.',
        bodyAr:
          'الدفاع يعني حماية حقوق المريض وخياراته وسلامته: التأكد من أن الموافقة مستنيرة حقاً، والتحدث عن أوامر أو ظروف غير آمنة، ودعم رفض المريض للعلاج، وربط الأسر بالموارد. الممرض غالباً العضو الوحيد في الفريق الموجود بجانب السرير طوال اليوم — ومن هذا القرب ينشأ الدفاع. وثّق المخاوف واستخدم التسلسل القيادي عندما لا يكفي التحدث.',
        keyPoints: [
          'Protect rights, choices and safety',
          'Speak up about unsafe orders; document concerns',
          'Use the chain of command when needed',
        ],
        keyPointsAr: [
          'احمِ الحقوق والخيارات والسلامة',
          'تحدث عن الأوامر غير الآمنة ووثّق المخاوف',
          'استخدم التسلسل القيادي عند الحاجة',
        ],
      },
      {
        title: 'Leader, coordinator and lifelong learner',
        titleAr: 'القائد والمنسق والمتعلم مدى الحياة',
        bodyEn:
          'Every nurse leads: prioritising care for several patients, delegating safely to support staff, coordinating doctors, pharmacists, physiotherapists and social workers, and guiding students. Leadership also means improving the system — joining audits, reporting near-misses and updating practice with new evidence. The roles overlap constantly: while giving a medication (clinician) you explain it (educator), check it suits the patient\'s wishes (advocate) and coordinate the timing with other care (leader).',
        bodyAr:
          'كل ممرض قائد: يرتب أولويات رعاية عدة مرضى، ويفوض بأمان للعاملين المساعدين، وينسق الأطباء والصيادلة وأخصائيي العلاج الطبيعي والاجتماعيين، ويرشد الطلاب. القيادة تعني أيضاً تحسين النظام — المشاركة في التدقيق والإبلاغ عن الأخطاء الوشيكة وتحديث الممارسة بالدليل الجديد. تتداخل الأدوار باستمرار: أثناء إعطاء دواء (ممارس) تشرحه (معلم) وتتحقق من ملاءمته لرغبات المريض (مدافع) وتنسق توقيته مع باقي الرعاية (قائد).',
        keyPoints: [
          'Prioritise, delegate safely, coordinate the team',
          'Leadership includes improving the system',
          'Roles overlap in every patient interaction',
        ],
        keyPointsAr: [
          'رتب الأولويات وفوض بأمان ونسق الفريق',
          'القيادة تشمل تحسين النظام',
          'تتداخل الأدوار في كل تعامل مع المريض',
        ],
      },
    ],
  },
  {
    id: 'NV-L01-005',
    level: 1,
    levelId: 'L01',
    levelName: 'Nursing Foundations & Professional Identity',
    domainIds: ['C01'],
    unit: 'Nursing Foundations',
    title: 'Scope of Practice: What Nurses Can and Cannot Do',
    subtitle: 'Legal boundaries that protect patients and nurses',
    subtitleAr: 'الحدود القانونية التي تحمي المرضى والممرضين',
    durationMin: 15,
    estimatedMinutes: 15,
    difficulty: 'beginner',
    summary:
      'Scope of practice defines the activities a nurse is educated, licensed and authorised to perform. This lesson explains where those boundaries come from, how delegation works, and what to do when asked to work beyond your scope.',
    learningObjectives: [
      'Define scope of practice and its legal sources',
      'Apply the rules of safe delegation',
      'Respond correctly when asked to act beyond your scope',
    ],
    competencyTags: ['patient-safety', 'ethics', 'leadership'],
    status: 'published',
    quizSetId: 'quiz-NV-L01-005',
    references: [
      'Aligned to the NCLEX-RN test plan (Safe and Effective Care Environment: management of care) and national nursing practice acts (aligned to, not certified by these bodies)',
    ],
    sections: [
      {
        title: 'What scope of practice means',
        titleAr: 'ماذا يعني نطاق الممارسة',
        bodyEn:
          'Scope of practice is the set of activities a nurse is educated, licensed and legally authorised to perform. It comes from nursing practice acts and regulators, institutional policies, and your own proven competence. Three filters must all pass before you act: the law allows it, the facility permits it, and you are competent to do it safely. Scope differs between nursing students, registered nurses and advanced practice nurses.',
        bodyAr:
          'نطاق الممارسة هو مجموعة الأنشطة التي يكون الممرض مؤهلاً ومرخصاً ومخولاً قانوناً بأدائها. مصدره قوانين ممارسة التمريض والجهات التنظيمية وسياسات المنشأة وكفاءتك المثبتة. ثلاثة مرشحات يجب أن تنجح كلها قبل أن تتصرف: القانون يسمح، والمنشأة تسمح، وأنت كفء لأدائها بأمان. يختلف النطاق بين طلاب التمريض والممرضين المسجلين والممرضين الممارسين المتقدمين.',
        keyPoints: [
          'Scope = law + facility policy + personal competence',
          'All three filters must pass before you act',
          'Scope differs by role: student, RN, advanced practice',
        ],
        keyPointsAr: [
          'النطاق = القانون + سياسة المنشأة + الكفاءة الشخصية',
          'يجب أن تنجح المرشحات الثلاثة كلها قبل التصرف',
          'يختلف النطاق حسب الدور: طالب، ممرض مسجل، ممارس متقدم',
        ],
      },
      {
        title: 'Working inside your scope',
        titleAr: 'العمل داخل نطاقك',
        bodyEn:
          'Inside scope, the registered nurse assesses, plans, implements and evaluates care; gives and titrates prescribed medications; teaches patients; and makes independent nursing judgements. Diagnosing disease, prescribing and performing surgery sit outside RN scope. When a task is unfamiliar, the safe sequence is: check policy, ask for supervision or training, and document — never improvise on a patient.',
        bodyAr:
          'داخل النطاق، يقيم الممرض المسجل الرعاية ويخططها وينفذها ويقوّمها؛ ويعطي الأدوية الموصوفة ويعدل جرعاتها ضمن التعليمات؛ ويعلم المرضى؛ ويتخذ أحكاماً تمريضية مستقلة. تشخيص المرض ووصف الأدوية وإجراء الجراحة خارج نطاق الممرض المسجل. عندما تكون المهمة غير مألوفة، التسلسل الآمن هو: راجع السياسة، واطلب إشرافاً أو تدريباً، ووثّق — ولا ترتجل أبداً على مريض.',
        keyPoints: [
          'RN scope: assess, plan, implement, evaluate, teach',
          'Diagnosing and prescribing are outside RN scope',
          'Unfamiliar task: check policy, get supervision, document',
        ],
        keyPointsAr: [
          'نطاق الممرض: يقيم ويخطط وينفذ ويقوّم ويعلم',
          'التشخيص والوصف خارج نطاقه',
          'مهمة غير مألوفة: راجع السياسة واطلب إشرافاً ووثّق',
        ],
      },
      {
        title: 'Safe delegation: the five rights',
        titleAr: 'التفويض الآمن: الحقوق الخمس',
        bodyEn:
          'Delegating to nursing assistants or students follows the five rights: right task (one the person may do), right circumstance (the patient is stable), right person (competent for it), right direction and communication (clear instructions, what to report and when), and right supervision and evaluation (you check the result). The nurse keeps accountability for the outcome even when the task is delegated — delegation transfers the doing, not the responsibility.',
        bodyAr:
          'يتبع التفويض للمساعدين أو الطلاب الحقوق الخمس: المهمة الصحيحة (ما يجوز للشخص فعله)، والظرف الصحيح (المريض مستقر)، والشخص الصحيح (كفء لها)، والتوجيه والتواصل الصحيحان (تعليمات واضحة وماذا يبلغ ومتى)، والإشراف والتقييم الصحيحان (تتحقق من النتيجة). يبقى الممرض مسؤولاً عن النتيجة حتى عند تفويض المهمة — التفويض ينقل التنفيذ لا المسؤولية.',
        keyPoints: [
          'Five rights: task, circumstance, person, direction, supervision',
          'Delegate stable, predictable tasks only',
          'Accountability stays with the nurse',
        ],
        keyPointsAr: [
          'الحقوق الخمس: المهمة والظرف والشخص والتوجيه والإشراف',
          'فوض المهام المستقرة المتوقعة فقط',
          'تبقى المسؤولية على الممرض',
        ],
      },
      {
        title: 'When asked to work beyond your scope',
        titleAr: 'عندما يُطلب منك العمل خارج نطاقك',
        bodyEn:
          'If asked to act beyond your scope or competence: pause, state your concern clearly and professionally, suggest a safe alternative (a qualified person, a supervisor), and document the event per policy. Accepting "just this once" can harm the patient and your licence. Protecting boundaries is not insubordination — it is exactly the patient-safety behaviour regulators and employers expect from a professional nurse.',
        bodyAr:
          'إذا طُلب منك التصرف خارج نطاقك أو كفاءتك: توقف، وعبّر عن قلقك بوضوح واحترافية، واقترح بديلاً آمناً (شخص مؤهل أو مشرف)، ووثّق الحدث وفق السياسة. قبول "هذه المرة فقط" قد يضر المريض وترخيصك. حماية الحدود ليست عصياناً — بل هي بالضبط سلوك سلامة المرضى الذي تتوقعه الجهات التنظيمية وأصحاب العمل من الممرض المهني.',
        keyPoints: [
          'Pause, state the concern, offer a safe alternative',
          'Document the event per policy',
          'Protecting scope protects patients and your licence',
        ],
        keyPointsAr: [
          'توقف وعبّر عن القلق واقترح بديلاً آمناً',
          'وثّق الحدث وفق السياسة',
          'حماية النطاق تحمي المرضى وترخيصك',
        ],
      },
    ],
  },
];
