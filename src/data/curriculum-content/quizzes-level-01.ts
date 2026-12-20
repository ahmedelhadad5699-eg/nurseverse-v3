// NurseVerse V3 — Stage C quiz banks, Level 01, wave 1 (NV-L01-001..005).
// 12 questions per lesson: 4 options (EN + AR), one correct, EN+AR explanations,
// NCLEX-style formats where fitting (prioritisation, teach-back, first
// action). Aligned to recognised standards, not certified by them.
import type { QuizSet } from '../types';

export const LEVEL_01_QUIZZES_WAVE1: QuizSet[] = [
  {
    id: 'quiz-NV-L01-001',
    title: 'History of Nursing — Practice Questions',
    titleAr: 'تاريخ التمريض — أسئلة تدريبية',
    description: '12 questions on the eras, figures and milestones that shaped modern nursing.',
    descriptionAr: '12 سؤالاً عن العصور والشخصيات والمحطات التي شكلت التمريض الحديث.',
    category: 'Nursing Foundations',
    level: 1,
    questions: [
      {
        id: 'q-001-01',
        question: 'Before the nineteenth century, most care of the sick was provided by:',
        questionAr: 'قبل القرن التاسع عشر، كان معظم رعاية المرضى يقدمها:',
        options: [
          'Licensed professional nurses on hospital surgical units',
          'Family members, religious orders and community healers',
          'University-trained physicians in private practice offices',
          'Government health inspectors from regional municipal boards',
        ],
        optionsAr: [
          'ممرضون مهنيون مرخصون في أقسام الجراحة',
          'أفراد الأسرة والرهبان والمعالجون الشعبيون',
          'أطباء مدربون جامعياً في العيادات الخاصة',
          'مفتشو صحة حكوميون من المجالس البلدية',
        ],
        correctIndex: 1,
        explanation:
          'Care was informal and tradition-based: families, religious orders and healers. Formal training, standards and licensure did not exist yet.',
        explanationAr:
          'كانت الرعاية غير رسمية وقائمة على التقليد: الأسر والرهبان والمعالجون. لم يكن هناك تدريب رسمي أو معايير أو ترخيص بعد.',
      },
      {
        id: 'q-001-02',
        question: 'Which event is considered the decisive turning point toward professional nursing?',
        questionAr: 'أي حدث يُعد نقطة التحول الحاسمة نحو التمريض المهني؟',
        options: [
          'The discovery of antibiotics for bacterial infections',
          'Florence Nightingale\'s work in the Crimean War',
          'The invention of the stethoscope for cardiac auscultation',
          'The founding of the Red Cross emblem for battlefield aid',
        ],
        optionsAr: [
          'اكتشاف المضادات الحيوية للعدوى البكتيرية',
          'عمل فلورانس نايتنجيل في حرب القرم',
          'اختراع السماعة الطبية لفحص أصوات القلب',
          'تأسيس شعار الصليب الأحمر للإغاثة الميدانية',
        ],
        correctIndex: 1,
        explanation:
          'Nightingale\'s organised care during the Crimean War (1854) proved that hygiene and statistics cut deaths, launching professional nursing.',
        explanationAr:
          'أثبتت رعاية نايتنجيل المنظمة خلال حرب القرم (1854) أن النظافة والإحصاء يخفضان الوفيات، مما أطلق التمريض المهني.',
      },
      {
        id: 'q-001-03',
        question: 'In 1860, Florence Nightingale opened the first scientific nursing school at:',
        questionAr: 'في 1860، افتتحت فلورانس نايتنجيل أول مدرسة تمريض علمية في:',
        options: [
          'The Hotel Dieu located in central Paris',
          'Bellevue Hospital situated in New York',
          'St Thomas\' Hospital in London',
          'The University of Edinburgh in Scotland',
        ],
        optionsAr: [
          'مستشفى أوتيل ديو الواقع في وسط باريس',
          'مستشفى بلفيو الواقع في مدينة نيويورك',
          'مستشفى سانت توماس في لندن',
          'جامعة إدنبرة الواقعة في دولة إسكتلندا',
        ],
        correctIndex: 2,
        explanation:
          'The Nightingale Training School at St Thomas\' Hospital, London (1860) separated nursing education from religious apprenticeship.',
        explanationAr:
          'مدرسة نايتنجيل للتدريب في مستشفى سانت توماس بلندن (1860) فصلت تعليم التمريض عن التدريب الديني.',
      },
      {
        id: 'q-001-04',
        question: 'Licensure and registration of nurses were introduced primarily to:',
        questionAr: 'أُدخل ترخيص وتسجيل الممرضين أساساً من أجل:',
        options: [
          'Limit the number of nurses entering hospital wards',
          'Protect the public from untrained practitioners',
          'Increase hospital profits from patient admission fees',
          'Standardise nurses\' uniforms across clinical units',
        ],
        optionsAr: [
          'الحد من عدد الممرضين العاملين في الأقسام',
          'حماية الجمهور من ممارسين غير مدربين',
          'زيادة أرباح المستشفيات من رسوم دخول المرضى',
          'توحيد زي الممرضين في الوحدات الإكلينيكية',
        ],
        correctIndex: 1,
        explanation:
          'Registration protects the public by guaranteeing a minimum standard of education and competence — the core purpose of every practice act.',
        explanationAr:
          'يحمي التسجيل الجمهور بضمان حد أدنى من التعليم والكفاءة — وهذا جوهر كل قوانين الممارسة.',
      },
      {
        id: 'q-001-05',
        question: 'According to the WHO State of the World\'s Nursing report, nurses are:',
        questionAr: 'وفق تقرير منظمة الصحة العالمية عن التمريض في العالم، الممرضون هم:',
        options: [
          'A small, specialised technical workforce for laboratories',
          'The largest occupational group in the health workforce globally',
          'Mostly employed in hospital administration offices',
          'Concentrated only in high-income countries globally',
        ],
        optionsAr: [
          'قوة عاملة فنية صغيرة ومتخصصة للمختبرات',
          'أكبر مجموعة مهنية في القوة العاملة الصحية عالمياً',
          'يعمل معظمهم في مكاتب إدارة المستشفيات',
          'مركزون في الدول مرتفعة الدخل فقط عالمياً',
        ],
        correctIndex: 1,
        explanation:
          'WHO reports nursing is the largest occupational group in health care worldwide — roughly half of the global health workforce.',
        explanationAr:
          'تفيد WHO أن التمريض أكبر فئة مهنية في الرعاية الصحية عالمياً — أكثر من نصف القوة العاملة الصحية.',
      },
      {
        id: 'q-001-06',
        question: 'A nurse records vital signs trends and questions an unsafe order. These actions best show how history shaped practice because both grew from:',
        questionAr: 'يسجل ممرض اتجاهات العلامات الحيوية ويستفسر عن أمر غير آمن. تُظهر هاتان الفعلتان أثر التاريخ في الممارسة لأن كليهما نشأ من:',
        options: [
          'Hospital marketing requirements for patient satisfaction',
          'The professional standards built by generations of reform',
          'Insurance company rules for reimbursement claims',
          'Personal preference during daily shift routines',
        ],
        optionsAr: [
          'متطلبات تسويق المستشفى لرضا المرضى',
          'المعايير المهنية التي بنتها أجيال من الإصلاح',
          'قواعد شركات التأمين لمطالبات التعويض',
          'التفضيل الشخصي أثناء روتين المناوبات',
        ],
        correctIndex: 1,
        explanation:
          'Observation, documentation and accountability are professional standards built through nursing\'s reform history.',
        explanationAr:
          'الملاحظة والتوثيق والمساءلة معايير مهنية بناها تاريخ الإصلاح التمريضي.',
      },
      {
        id: 'q-001-07',
        question: 'Which sequence correctly orders nursing\'s historical development?',
        questionAr: 'أي تسلسل يرتب تطور التمريض التاريخي بشكل صحيح؟',
        options: [
          'University education → informal caregiving → licensure and registration',
          'Informal caregiving → Nightingale reforms → licensure and university education',
          'Licensure → Nightingale reforms → informal caregiving and home remedies',
          'Nightingale reforms → informal caregiving → research and advanced university degrees',
        ],
        optionsAr: [
          'التعليم الجامعي ← الرعاية غير الرسمية ← الترخيص والتسجيل',
          'الرعاية غير الرسمية ← إصلاحات نايتنجيل ← الترخيص والتعليم الجامعي',
          'الترخيص ← إصلاحات نايتنجيل ← الرعاية غير الرسمية والعلاجات المنزلية',
          'إصلاحات نايتنجيل ← الرعاية غير الرسمية ← البحث والدرجات الجامعية المتقدمة',
        ],
        correctIndex: 1,
        explanation:
          'Informal care came first, then the nineteenth-century Nightingale reforms, then twentieth-century licensure, science and university education.',
        explanationAr:
          'جاءت الرعاية غير الرسمية أولاً، ثم إصلاحات القرن التاسع عشر، ثم الترخيص والعلم والتعليم الجامعي في القرن العشرين.',
      },
      {
        id: 'q-001-08',
        question: 'The appearance of nurse practitioners and clinical nurse specialists in the twentieth century shows that nursing became:',
        questionAr: 'يشير ظهور الممرضين الممارسين والأخصائيين الإكلينيكيين في القرن العشرين إلى أن التمريض أصبح:',
        options: [
          'A single-task occupation with limited bedside duties',
          'A profession with its own expanding body of knowledge and roles',
          'Dependent on physician supervision for every clinical task',
          'Limited to hospital wards without community outreach',
        ],
        optionsAr: [
          'مهنة ذات مهمة واحدة ذات واجبات سريرية محدودة',
          'مهنة لها قاعدة معرفية وأدوار متوسعة',
          'معتمدة على إشراف الطبيب في كل مهمة سريرية',
          'مقتصرة على أجنحة المستشفيات دون رعاية مجتمعية',
        ],
        correctIndex: 1,
        explanation:
          'Advanced and specialised roles demonstrate a mature profession with its own knowledge base and career pathways.',
        explanationAr:
          'تدل الأدوار المتقدمة والمتخصصة على مهنة ناضجة لها قاعدتها المعرفية ومساراتها المهنية الخاصة.',
      },
      {
        id: 'q-001-09',
        question: 'A student nurse says: "History has nothing to do with my daily work." The best response is that daily practice:',
        questionAr: 'يقول طالب تمريض: "التاريخ لا علاقة له بعملي اليومي." أفضل رد هو أن الممارسة اليومية:',
        options: [
          'Agreed — history is only relevant for classroom exams',
          'Is built directly on standards that history produced, like hygiene and documentation',
          'Should ignore past practice completely in modern wards',
          'Only matters after graduation, when she is working independently on a ward without supervision',
        ],
        optionsAr: [
          'صحيح تماماً — التاريخ مهم للامتحانات الصفية فقط',
          'مبنية مباشرة على معايير أنتجها التاريخ كالنظافة والتوثيق',
          'يجب تجاهل ممارسات الماضي تماماً في الأقسام الحديثة',
          'تهم فقط بعد التخرج عند عملها بشكل مستقل في قسم دون إشراف',
        ],
        correctIndex: 1,
        explanation:
          'Hand hygiene, assessment, documentation and ethics all grew from nursing\'s history — every shift applies that legacy.',
        explanationAr:
          'نظافة اليدين والتقييم والتوثيق والأخلاقيات كلها نتجت عن تاريخ التمريض — وكل وردية تطبق هذا الإرث.',
      },
      {
        id: 'q-001-10',
        question: 'Wars and pandemics repeatedly changed nursing history mainly by:',
        questionAr: 'غيرت الحروب والأوبئة تاريخ التمريض مراراً أساساً عبر:',
        options: [
          'Reducing the need for nurses during civilian crises',
          'Proving nurses are central to every health system and expanding their roles',
          'Ending formal nursing education in wartime hospitals and closing nursing schools across the country',
          'Replacing nurses with machines in emergency rooms',
        ],
        optionsAr: [
          'تقليل الحاجة إلى الممرضين أثناء الأزمات المدنية',
          'إثبات أن الممرضين محور كل نظام صحي وتوسيع أدوارهم',
          'إنهاء تعليم التمريض الرسمي في مستشفيات الحرب وإغلاق مدارس التمريض في البلد',
          'استبدال الممرضين بالآلات في غرف الطوارئ',
        ],
        correctIndex: 1,
        explanation:
          'Each crisis (Crimea, World Wars, COVID-19) demonstrated nurses\' centrality and expanded their responsibilities and recognition.',
        explanationAr:
          'أثبتت كل أزمة (القرم، الحربان العالميتان، كوفيد-19) مركزية الممرضين ووسعت مسؤولياتهم والاعتراف بهم.',
      },
      {
        id: 'q-001-11',
        question: 'Which statement about early caregiving is accurate?',
        questionAr: 'أي عبارة عن الرعاية المبكرة دقيقة؟',
        options: [
          'It followed written national standards for hospital care',
          'It relied on formal examinations administered by guilds',
          'It passed knowledge by tradition without professional recognition',
          'It required university degrees in biological sciences',
        ],
        optionsAr: [
          'اتبعت معايير وطنية مكتوبة لرعاية المستشفيات',
          'اعتمدت على امتحانات رسمية تقيمها النقابات',
          'نقلت المعرفة بالتقليد دون اعتراف مهني',
          'تطلبت درجات جامعية في العلوم البيولوجية',
        ],
        correctIndex: 2,
        explanation:
          'Early care had no formal training, standards or recognition — knowledge moved by tradition alone.',
        explanationAr:
          'لم يكن للرعاية المبكرة تدريب رسمي أو معايير أو اعتراف — انتقلت المعرفة بالتقليد فقط.',
      },
      {
        id: 'q-001-12',
        question: 'Evidence-based practice in nursing has its historical roots in:',
        questionAr: 'للممارسة المبنية على الدليل في التمريض جذور تاريخية في:',
        options: [
          'Random hospital customs practiced by senior surgeons',
          'Nightingale\'s use of data and observation to change care',
          'Pharmaceutical advertising campaigns in journals',
          'Religious rules enforced by monastery leaders',
        ],
        optionsAr: [
          'عادات مستشفى عشوائية يمارسها الجراحون الكبار',
          'استخدام نايتنجيل للبيانات والملاحظة لتغيير الرعاية',
          'حملات إعلانات الأدوية في المجلات الطبية',
          'قواعد دينية يفرضها قادة الأديرة المسيحية',
        ],
        correctIndex: 1,
        explanation:
          'Nightingale measured outcomes and used the data to reform care — the direct ancestor of evidence-based practice.',
        explanationAr:
          'قاست نايتنجيل النتائج واستخدمت البيانات لإصلاح الرعاية — وهذا الأصل المباشر للممارسة المبنية على الدليل.',
      },
    ],
  },
  {
    id: 'quiz-NV-L01-002',
    title: 'Florence Nightingale — Practice Questions',
    titleAr: 'فلورانس نايتنجيل — أسئلة تدريبية',
    description: '12 questions on Nightingale\'s Crimean work, statistics, environmental model and legacy.',
    descriptionAr: '12 سؤالاً عن عمل نايتنجيل في القرم والإحصاء والنموذج البيئي وإرثها.',
    category: 'Nursing Foundations',
    level: 1,
    questions: [
      {
        id: 'q-002-01',
        question: 'At Scutari in 1854, Nightingale found that most soldiers were dying from:',
        questionAr: 'في سكوتاري عام 1854، وجدت نايتنجيل أن معظم الجنود يموتون بسبب:',
        options: [
          'Their severe battlefield wounds from enemy artillery',
          'Infections such as typhus, cholera and dysentery',
          'Lack of surgical instruments for major operations',
          'Cold weather exposure during the winter months',
        ],
        optionsAr: [
          'جروحهم الوخيمة في المعركة من مدفعية العدو',
          'عدوى كالتيفوس والكوليرا والزحار',
          'نقص الأدوات الجراحية للعمليات الكبرى',
          'التعرض للطقس البارد خلال أشهر الشتاء',
        ],
        correctIndex: 1,
        explanation:
          'Far more men died of preventable infection in filthy, overcrowded wards than of their wounds — the insight that drove her reforms.',
        explanationAr:
          'مات رجال بعدوى يمكن الوقاية منها في أجنحة قذرة مزدحمة أكثر بكثير مما ماتوا بجروحهم — وهذه هي الرؤية التي دفعت إصلاحاتها.',
      },
      {
        id: 'q-002-02',
        question: 'Which set of actions did Nightingale organise at Scutari?',
        questionAr: 'أي مجموعة إجراءات نظمتها نايتنجيل في سكوتاري؟',
        options: [
          'Surgery and anaesthesia for wounded soldiers',
          'Cleaning, ventilation, laundry, nutrition and disciplined nursing rounds',
          'Medication manufacturing in the base pharmacy',
          'Ambulance driving across the combat zone',
        ],
        optionsAr: [
          'الجراحة والتخدير للجنود الجرحى في الميدان',
          'التنظيف والتهوية والغسيل والتغذية وجولات تمريض منضبطة',
          'تصنيع الأدوية في صيدلية القاعدة العسكرية',
          'قيادة سيارات الإسعاف عبر منطقة القتال',
        ],
        correctIndex: 1,
        explanation:
          'Her reforms were environmental and organisational: cleanliness, fresh air, laundry, food and structured rounds — and mortality fell sharply.',
        explanationAr:
          'كانت إصلاحاتها بيئية وتنظيمية: النظافة والهواء النقي والغسيل والطعام وجولات منظمة — فانخفضت الوفيات بشدة.',
      },
      {
        id: 'q-002-03',
        question: 'Nightingale\'s polar area (rose) diagram was used to:',
        questionAr: 'استُخدم مخطط نايتنجيل القطبي (الوردي) من أجل:',
        options: [
          'Decorate her reports for the British War Office with coloured wedges and ornamental charts',
          'Make mortality data persuasive enough to force government reform',
          'Map hospital wards and ventilation pathways',
          'Track nurses\' working hours on the battlefield',
        ],
        optionsAr: [
          'تزيين تقاريرها المقدمة لوزارة الحرب البريطانية بأوتاد ملونة ومخططات زخرفية',
          'جعل بيانات الوفيات مقنعة بما يكفي لفرض إصلاح حكومي',
          'رسم خرائط أجنحة المستشفى ومسارات التهوية',
          'تتبع ساعات عمل الممرضين في ساحة المعركة',
        ],
        correctIndex: 1,
        explanation:
          'She visualised causes of death so politicians could not ignore the evidence — an early triumph of data-driven quality improvement.',
        explanationAr:
          'عرضت أسباب الوفيات بصرياً حتى لا يستطيع السياسيون تجاهل الدليل — انتصار مبكر للتحسين المبني على البيانات.',
      },
      {
        id: 'q-002-04',
        question: 'In Nightingale\'s environmental model, the nurse\'s main task is to:',
        questionAr: 'في النموذج البيئي لنايتنجيل، المهمة الرئيسية للممرض هي:',
        options: [
          'Cure disease with specific chemical medicines prescribed for each separate diagnosis',
          'Put the patient in the best condition for nature to act',
          'Perform diagnostic laboratory tests daily',
          'Limit family visitors at all hospital hours',
        ],
        optionsAr: [
          'علاج المرض بأدوية كيميائية محددة موصوفة لكل تشخيص منفصل',
          'وضع المريض في أفضل حالة لتعمل الطبيعة',
          'إجراء فحوص مختبرية تشخيصية يومياً',
          'الحد من الزوار العائليين طوال ساعات المستشفى',
        ],
        correctIndex: 1,
        explanation:
          'Notes on Nursing (1859): nursing manages air, water, light, cleanliness, quiet and nutrition so healing can happen.',
        explanationAr:
          'في "ملاحظات على التمريض" (1859): يدير التمريض الهواء والماء والضوء والنظافة والهدوء والتغذية ليحدث الشفاء.',
      },
      {
        id: 'q-002-05',
        question: 'Which modern practice follows most directly from Nightingale\'s environmental model?',
        questionAr: 'أي ممارسة حديثة تتبع النموذج البيئي لنايتنجيل بشكل مباشر أكثر؟',
        options: [
          'Infection control and ward hygiene standards',
          'Electronic billing systems for hospital accounts',
          'Medical imaging technology for orthopaedics',
          'Pharmacy stock management for drug supplies',
        ],
        optionsAr: [
          'معايير مكافحة العدوى ونظافة الأجنحة',
          'أنظمة الفوترة الإلكترونية لحسابات المستشفيات',
          'تقنية التصوير الطبي لقسم جراحة العظام',
          'إدارة مخزون الصيدلية لإمدادات الأدوية',
        ],
        correctIndex: 0,
        explanation:
          'Infection prevention, ventilation and cleanliness standards descend directly from her environmental approach.',
        explanationAr:
          'تنحدر معايير الوقاية من العدوى والتهوية والنظافة مباشرة من منهجها البيئي.',
      },
      {
        id: 'q-002-06',
        question: 'The Nightingale Training School (1860) established which pattern that persists in nursing education?',
        questionAr: 'أي نمط أسسته مدرسة نايتنجيل للتدريب (1860) وما زال مستمراً في تعليم التمريض؟',
        options: [
          'Informal apprenticeships with religious orders in convents, learning only by watching senior sisters work',
          'Formal admission, supervised clinical practice, lectures and examinations',
          'Self-study with no clinical assessment or supervision',
          'Training only for physicians\' assistants in clinics',
        ],
        optionsAr: [
          'تدريب مهني غير رسمي مع الرهبان في الأديرة بالتعلم من مشاهدة الراهبات الأقدم فقط',
          'قبول رسمي وممارسة إكلينيكية تحت الإشراف ومحاضرات وامتحانات',
          'دراسة ذاتية دون تقييم أو إشراف سريري',
          'تدريب لمساعدي الأطباء فقط في العيادات',
        ],
        correctIndex: 1,
        explanation:
          'Her school introduced structured admission, supervised practice and assessment — the template of modern nursing programmes.',
        explanationAr:
          'أدخلت مدرستها القبول المنظم والممارسة تحت الإشراف والتقييم — وهو قالب برامج التمريض الحديثة.',
      },
      {
        id: 'q-002-07',
        question: 'A nurse washes hands before every patient contact. This is the clearest living example of:',
        questionAr: 'يغسل ممرض يديه قبل كل تعامل مع مريض. هذا أوضح مثال حي على:',
        options: [
          'Nightingale\'s hygiene and infection-prevention legacy',
          'A hospital marketing rule designed to attract new patients and improve public image',
          'A personal habit with no scientific basis at all',
          'An insurance requirement for financial coverage',
        ],
        optionsAr: [
          'إرث نايتنجيل في النظافة والوقاية من العدوى',
          'قاعدة تسويق مستشفى مصممة لجذب مرضى جدد وتحسين الصورة العامة',
          'عادة شخصية بلا أي أساس علمي على الإطلاق',
          'متطلب تأمين للحصول على التغطية المالية',
        ],
        correctIndex: 0,
        explanation:
          'Hand hygiene is the direct descendant of Nightingale\'s demonstration that cleanliness prevents death.',
        explanationAr:
          'نظافة اليدين هي الامتداد المباشر لإثبات نايتنجيل أن النظافة تمنع الوفاة.',
      },
      {
        id: 'q-002-08',
        question: 'Nightingale insisted nursing was:',
        questionAr: 'أصرت نايتنجيل على أن التمريض:',
        options: [
          'Unskilled domestic service performed by untrained maids',
          'A skilled profession requiring educated practitioners',
          'A branch of medicine practiced by failed doctors',
          'Temporary wartime work only for female volunteers',
        ],
        optionsAr: [
          'خدمة منزلية غير ماهرة تؤديها خادمات غير مدربات',
          'مهنة ماهرة تتطلب ممارسين متعلمين',
          'فرع من الطب يمارسه الأطباء الفاشلون مهنياً',
          'عمل مؤقت وقت الحرب فقط للمتطوعات الإناث',
        ],
        correctIndex: 1,
        explanation:
          'She fought for nursing as skilled, educated professional work — the basis of today\'s licensure and university education.',
        explanationAr:
          'ناضلت ليكون التمريض عملاً مهنياً ماهراً يتطلب ممارسين متعلمين — أساس الترخيص والتعليم الجامعي اليوم.',
      },
      {
        id: 'q-002-09',
        question: 'Nightingale\'s nightly rounds with a lamp symbolise which nursing value?',
        questionAr: 'ترمز جولات نايتنجيل الليلية بالمصباح إلى أي قيمة تمريضية؟',
        options: [
          'Vigilance — watching over patients through the night',
          'Saving electricity across the hospital wards during the night shift',
          'Avoiding daytime work assignments by volunteering for the nocturnal shift',
          'Military discipline only within the British army medical department',
        ],
        optionsAr: [
          'اليقظة — مراقبة المرضى طوال الليل',
          'توفير الكهرباء في أجنحة المستشفى طوال مناوبة الليل',
          'تجنب مهام العمل النهاري عبر التطوع للمناوبة الليلية',
          'الانضباط العسكري فقط ضمن دائرة الطب بالجيش البريطاني',
        ],
        correctIndex: 0,
        explanation:
          'The lamp became the emblem of watchful, continuous nursing presence — vigilance as a professional value.',
        explanationAr:
          'أصبح المصباح رمزاً لحضور التمريض اليقظ المستمر — اليقظة كقيمة مهنية.',
      },
      {
        id: 'q-002-10',
        question: 'Which of Nightingale\'s tools is the ancestor of today\'s quality-improvement dashboards?',
        questionAr: 'أي أدوات نايتنجيل هو سلف لوحات مؤشرات تحسين الجودة اليوم؟',
        options: [
          'Her ward maps showing the layout of the military hospital beds',
          'Her statistical charts of mortality',
          'Her personal letters sent home to family and friends in London',
          'Her lamp carried through the dark corridors of Scutari hospital',
        ],
        optionsAr: [
          'خرائط أجنحتها التي توضح تخطيط أسرة المستشفى العسكري',
          'مخططاتها الإحصائية للوفيات',
          'رسائلها الشخصية المرسلة للمنزل إلى العائلة والأصدقاء بلندن',
          'مصباحها المحمول عبر ممرات مستشفى سكوتاري المظلمة',
        ],
        correctIndex: 1,
        explanation:
          'She measured outcomes and presented the data to drive change — the exact logic of modern QI dashboards.',
        explanationAr:
          'قاست النتائج وعرضت البيانات لدفع التغيير — وهو منطق لوحات مؤشرات الجودة الحديثة بالضبط.',
      },
      {
        id: 'q-002-11',
        question: 'Which element was NOT part of Nightingale\'s environmental model?',
        questionAr: 'أي عنصر لم يكن جزءاً من النموذج البيئي لنايتنجيل؟',
        options: [
          'Fresh air and ventilation throughout the ward',
          'Pure water and cleanliness',
          'Antibiotic therapy',
          'Quiet and good nutrition',
        ],
        optionsAr: [
          'الهواء النقي والتهوية في كل القسم',
          'الماء النظيف والنظافة',
          'العلاج بالمضادات الحيوية',
          'الهدوء والتغذية الجيدة',
        ],
        correctIndex: 2,
        explanation:
          'Her model predates antibiotics by decades; it rested on air, water, light, cleanliness, quiet and nutrition.',
        explanationAr:
          'سبق نموذجها المضادات الحيوية بعقود؛ واعتمد على الهواء والماء والضوء والنظافة والهدوء والتغذية.',
      },
      {
        id: 'q-002-12',
        question: 'A unit wants to reduce infections. Applying Nightingale\'s method, the FIRST step is to:',
        questionAr: 'تريد وحدة تقليل العدوى. بتطبيق منهج نايتنجيل، الخطوة الأولى هي:',
        options: [
          'Blame the staff for poor hand hygiene during the busy morning shift',
          'Measure current infection rates and conditions, then act on the data',
          'Close the ward immediately before reviewing any environmental reports',
          'Wait for annual review meetings before assessing the patient rooms',
        ],
        optionsAr: [
          'لوم العاملين على ضعف نظافة اليدين خلال وردية الصباح المزدحمة',
          'قياس معدلات العدوى والظروف الحالية ثم التصرف بناءً على البيانات',
          'إغلاق الجناح فوراً قبل مراجعة أي تقارير تخص البيئة المحيطة',
          'انتظار اجتماعات المراجعة السنوية قبل تقييم غرف المرضى بالقسم',
        ],
        correctIndex: 1,
        explanation:
          'Her method: collect data, identify the environmental causes, reform them, and re-measure — measure, act, verify.',
        explanationAr:
          'منهجها: اجمع البيانات وحدد الأسباب البيئية وأصلحها ثم أعد القياس — قِس وتصرف وتحقق.',
      },
    ],
  },
  {
    id: 'quiz-NV-L01-003',
    title: 'ICN Definition of Nursing — Practice Questions',
    titleAr: 'تعريف ICN للتمريض — أسئلة تدريبية',
    description: '12 questions on the ICN definition and its four core roles in daily practice.',
    descriptionAr: '12 سؤالاً عن تعريف ICN وأدواره الأربعة في الممارسة اليومية.',
    category: 'Nursing Foundations',
    level: 1,
    questions: [
      {
        id: 'q-003-01',
        question: 'Complete the ICN definition: nursing is "autonomous and collaborative care of individuals of all ages, families, groups and communities, ___, in all settings."',
        questionAr: 'أكمل تعريف ICN: التمريض "رعاية مستقلة وتشاركية للأفراد من جميع الأعمار والأسر والجماعات والمجتمعات، ___، وفي جميع البيئات".',
        options: [
          'sick only',
          'sick or well',
          'adults only',
          'hospitalised patients only',
        ],
        optionsAr: [
          'المرضى فقط',
          'مرضى أو أصحاء',
          'البالغون فقط',
          'المنومون بالمستشفى فقط',
        ],
        correctIndex: 1,
        explanation:
          '"Sick or well" anchors prevention and health promotion inside nursing, not only illness care.',
        explanationAr:
          'عبارة "مرضى أو أصحاء" ترسخ الوقاية وتعزيز الصحة داخل التمريض، لا رعاية المرض فقط.',
      },
      {
        id: 'q-003-02',
        question: 'In the ICN definition, "autonomous" means the nurse:',
        questionAr: 'في تعريف ICN، تعني "مستقلة" أن الممرض:',
        options: [
          'Works without any team support in the hospital clinical environment',
          'Makes independent judgements within the nursing scope of practice',
          'Can prescribe any medication listed in the national pharmacopoeia book',
          'Ignores physician orders whenever a disagreement occurs on the ward',
        ],
        optionsAr: [
          'يعمل دون أي دعم فريقي في بيئة المستشفى السريرية المعتادة',
          'يتخذ أحكاماً مستقلة ضمن نطاق ممارسة التمريض',
          'يستطيع وصف أي دواء مدرج في كتاب دستور الأدوية الوطني المعتمد',
          'يتجاهل أوامر الطبيب كلما حدث خلاف حول خطة العلاج بالجناح',
        ],
        correctIndex: 1,
        explanation:
          'Autonomy is independent professional judgement within scope — not isolation and not practising medicine.',
        explanationAr:
          'الاستقلالية حكم مهني مستقل ضمن النطاق — لا عزلة ولا ممارسة للطب.',
      },
      {
        id: 'q-003-03',
        question: 'A nurse runs a vaccination day at a school. Which ICN role is this FIRST of all?',
        questionAr: 'ينظم ممرض يوم تطعيم في مدرسة. أي أدوار ICN هذا أولاً؟',
        options: [
          'Restoring health',
          'Alleviating suffering',
          'Preventing illness',
          'Diagnosing disease',
        ],
        optionsAr: [
          'استعادة الصحة',
          'تخفيف المعاناة',
          'الوقاية من المرض',
          'تشخيص المرض',
        ],
        correctIndex: 2,
        explanation:
          'Immunisation prevents illness before it starts — the prevention role, with health promotion alongside.',
        explanationAr:
          'التطعيم يمنع المرض قبل أن يبدأ — دور الوقاية، ومعه تعزيز الصحة.',
      },
      {
        id: 'q-003-04',
        question: 'Teaching a newly diagnosed patient with diabetes how to inject insulin belongs mainly to which role?',
        questionAr: 'تعليم مريض مشخص حديثاً بالسكري كيفية حقن الأنسولين ينتمي أساساً إلى أي دور؟',
        options: [
          'Promoting health',
          'Preventing illness',
          'Restoring health',
          'Alleviating suffering',
        ],
        optionsAr: [
          'تعزيز الصحة',
          'الوقاية من المرض',
          'استعادة الصحة',
          'تخفيف المعاناة',
        ],
        correctIndex: 0,
        explanation:
          'Self-care teaching that keeps the patient healthy and in control is health promotion in action.',
        explanationAr:
          'تعليم الرعاية الذاتية الذي يحافظ على صحة المريض وسيطرته هو تعزيز للصحة عملياً.',
      },
      {
        id: 'q-003-05',
        question: 'Which action is the clearest example of alleviating suffering?',
        questionAr: 'أي فعل هو أوضح مثال على تخفيف المعاناة؟',
        options: [
          'Documenting vital signs on the medical chart at the nurses station',
          'Repositioning and comforting a dying patient so they are free of pain and fear',
          'Ordering laboratory tests from the hospital pathology department desk for routine morning blood samples',
          'Scheduling staff shifts for the upcoming week in the surgical unit',
        ],
        optionsAr: [
          'توثيق العلامات الحيوية على السجل الطبي بمحطة تمريض القسم',
          'تغيير وضع مريض محتضر ومواساته ليكون بلا ألم أو خوف',
          'طلب فحوص مخبرية من مكتب قسم باثولوجيا المستشفى لعينات دم صباحية روتينية',
          'جدولة ورديات العاملين للأسبوع القادم داخل الوحدة الجراحية',
        ],
        correctIndex: 1,
        explanation:
          'Comfort, dignity and freedom from pain — especially at end of life — are the heart of alleviating suffering.',
        explanationAr:
          'الراحة والكرامة والتحرر من الألم — خاصة في نهاية الحياة — هي جوهر تخفيف المعاناة.',
      },
      {
        id: 'q-003-06',
        question: 'A nurse checks a patient\'s allergy band before giving a prescribed antibiotic. Which role does the check serve?',
        questionAr: 'يتحقق ممرض من سوار الحساسية قبل إعطاء مضاد حيوي موصوف. أي دور يخدم هذا التحقق؟',
        options: [
          'Preventing illness or harm',
          'Restoring health only, after the illness has already caused damage',
          'Research',
          'Administration',
        ],
        optionsAr: [
          'الوقاية من المرض أو الضرر',
          'استعادة الصحة فقط بعد أن سبب المرض ضرراً بالفعل',
          'البحث',
          'الإدارة',
        ],
        correctIndex: 0,
        explanation:
          'The allergy check prevents harm before it happens — prevention layered into a restoring-health task.',
        explanationAr:
          'تحقق الحساسية يمنع الضرر قبل حدوثه — وقاية مدمجة في مهمة استعادة الصحة.',
      },
      {
        id: 'q-003-07',
        question: '"Collaborative" in the ICN definition means nurses work together with:',
        questionAr: 'تعني "تشاركية" في تعريف ICN أن الممرضين يعملون مع:',
        options: [
          'Other nurses only in the hospital',
          'Patients, families and the wider health team',
          'Hospital management only',
          'No one at all — collaboration with others is entirely optional in nursing',
        ],
        optionsAr: [
          'ممرضون آخرون فقط في المستشفى',
          'المرضى والأسر والفريق الصحي الأوسع',
          'إدارة المستشفى فقط',
          'لا أحد إطلاقاً — التعاون مع الآخرين اختياري تماماً في التمريض',
        ],
        correctIndex: 1,
        explanation:
          'Collaboration centres on the patient and family and extends to the whole interdisciplinary team.',
        explanationAr:
          'تتركز التشاركية حول المريض وأسرته وتمتد إلى الفريق متعدد التخصصات كله.',
      },
      {
        id: 'q-003-08',
        question: 'During one medication round the nurse gives a drug, teaches about it, checks allergies and calms an anxious patient. This shows:',
        questionAr: 'خلال جولة أدوية واحدة يعطي الممرض دواءً ويعلم عنه ويتحقق من الحساسية ويطمئن مريضاً قلقاً. هذا يوضح:',
        options: [
          'The four ICN roles can all appear in a single routine task',
          'Medication rounds are purely technical tasks performed by staff',
          'Only one role applies per shift during routine patient treatments',
          'The roles contradict each other when applied in hospital wards',
        ],
        optionsAr: [
          'قد تظهر أدوار ICN الأربعة في مهمة روتينية واحدة',
          'جولات الأدوية مهام فنية بحتة ينفذها الطاقم التمريضي بالقسم',
          'ينطبق دور واحد فقط في كل وردية أثناء العلاجات الروتينية للمرضى',
          'الأدوار متناقضة مع بعضها عند تطبيقها داخل أجنحة المستشفى',
        ],
        correctIndex: 0,
        explanation:
          'Restore (drug), promote (teaching), prevent (allergy check), alleviate (comfort) — all four in one round.',
        explanationAr:
          'استعادة (الدواء) وتعزيز (التعليم) ووقاية (الحساسية) وتخفيف (الطمأنة) — الأدوار الأربعة في جولة واحدة.',
      },
      {
        id: 'q-003-09',
        question: 'Which statement reflects the ICN definition accurately?',
        questionAr: 'أي عبارة تعكس تعريف ICN بدقة؟',
        options: [
          'Nursing happens only in hospitals and acute care medical facilities with inpatient beds and operating theatres',
          'Nursing serves individuals of all ages, families, groups and communities in every setting',
          'Nursing ends when the patient is cured and discharged from the ward',
          'Nursing excludes health promotion and community wellness programs',
        ],
        optionsAr: [
          'يحدث التمريض في المستشفيات ومرافق الرعاية الطبية الحادة ذات الأسرة وغرف العمليات فقط',
          'يخدم التمريض الأفراد من كل الأعمار والأسر والجماعات والمجتمعات في كل بيئة',
          'ينتهي التمريض عند شفاء المريض وخروجه التام من الجناح الطبي',
          'يستبعد التمريض تعزيز الصحة وبرامج العافية المجتمعية المتاحة',
        ],
        correctIndex: 1,
        explanation:
          'The definition spans all ages, groups and settings — wards, clinics, schools, homes and communities.',
        explanationAr:
          'يشمل التعريف كل الأعمار والجماعات والبيئات — الأجنحة والعيادات والمدارس والمنازل والمجتمعات.',
      },
      {
        id: 'q-003-10',
        question: 'A community nurse screens blood pressure at a market and refers high readings. The roles used are:',
        questionAr: 'يفحص ممرض مجتمع ضغط الدم في سوق ويحيل القراءات المرتفعة. الأدوار المستخدمة هي:',
        options: [
          'Promoting health and preventing illness',
          'Alleviating suffering only',
          'Restoring health only',
          'None of these — screening blood pressure in the community is not nursing work',
        ],
        optionsAr: [
          'تعزيز الصحة والوقاية من المرض',
          'تخفيف المعاناة فقط',
          'استعادة الصحة فقط',
          'لا شيء من هذا — فحص ضغط الدم في المجتمع ليس عملاً تمريضياً',
        ],
        correctIndex: 0,
        explanation:
          'Screening finds risk early (prevention) and encourages healthy follow-up (promotion) — nursing outside the hospital.',
        explanationAr:
          'الفحص يكشف الخطر مبكراً (وقاية) ويشجع المتابعة الصحية (تعزيز) — تمريض خارج المستشفى.',
      },
      {
        id: 'q-003-11',
        question: 'The best reason the ICN includes "sick or well" is that:',
        questionAr: 'أفضل سبب لتضمين ICN عبارة "مرضى أو أصحاء" هو أن:',
        options: [
          'It doubles the membership of nursing unions across the country',
          'Prevention and health promotion are nursing work too, not only illness care',
          'Hospitals are always full of patients needing acute medical care and constant nursing observation day and night',
          'It shortens the definition for nursing students and educators',
        ],
        optionsAr: [
          'يضاعف عضوية نقابات التمريض في جميع أنحاء البلاد بشكل دائم',
          'الوقاية وتعزيز الصحة عمل تمريضي أيضاً لا رعاية المرض فقط',
          'المستشفيات ممتلئة دائماً بالمرضى المحتاجين لرعاية طبية حادة وملاحظة تمريضية مستمرة ليلاً ونهاراً',
          'يختصر التعريف لطلاب التمريض والمعلمين في المعاهد الصحية',
        ],
        correctIndex: 1,
        explanation:
          'Including the well makes prevention and promotion core nursing roles rather than optional extras.',
        explanationAr:
          'تضمين الأصحاء يجعل الوقاية والتعزيز أدواراً تمريضية أساسية لا إضافات اختيارية.',
      },
      {
        id: 'q-003-12',
        question: 'Using the ICN definition as a checklist, which act is NOT nursing?',
        questionAr: 'باستخدام تعريف ICN كقائمة تحقق، أي فعل ليس تمريضاً؟',
        options: [
          'Teaching a family wound care',
          'Comforting a frightened child before surgery',
          'Selling hospital souvenirs at the gift shop',
          'Screening elders for fall risk',
        ],
        optionsAr: [
          'تعليم أسرة العناية بالجرح',
          'مواساة طفل خائف قبل الجراحة',
          'بيع تذكارات المستشفى في متجر الهدايا',
          'فحص كبار السن لخطر السقوط',
        ],
        correctIndex: 2,
        explanation:
          'Selling souvenirs serves none of the four roles — a useful test of what counts as nursing work.',
        explanationAr:
          'بيع التذكارات لا يخدم أي دور من الأدوار الأربعة — اختبار مفيد لما يُعد عملاً تمريضياً.',
      },
    ],
  },
  {
    id: 'quiz-NV-L01-004',
    title: 'Professional Nursing Roles — Practice Questions',
    titleAr: 'الأدوار المهنية للتمريض — أسئلة تدريبية',
    description: '12 questions on the clinician, educator, advocate and leader roles.',
    descriptionAr: '12 سؤالاً عن أدوار الممارس والمعلم والمدافع والقائد.',
    category: 'Nursing Foundations',
    level: 1,
    questions: [
      {
        id: 'q-004-01',
        question: 'Noticing a small change in a patient\'s condition and acting on it early is called:',
        questionAr: 'ملاحظة تغير بسيط في حالة المريض والتصرف بناءً عليه مبكراً يسمى:',
        options: [
          'Routine task completion',
          'Clinical judgement',
          'Administrative work',
          'Social visiting',
        ],
        optionsAr: [
          'إتمام مهام روتينية',
          'الحكم الإكلينيكي',
          'عمل إداري',
          'زيارة اجتماعية',
        ],
        correctIndex: 1,
        explanation:
          'Clinical judgement — recognising what matters and responding — is the core of the clinician role.',
        explanationAr:
          'الحكم الإكلينيكي — إدراك المهم والاستجابة له — هو جوهر دور الممارس.',
      },
      {
        id: 'q-004-02',
        question: 'The BEST way for a nurse to confirm a patient understood insulin teaching is to:',
        questionAr: 'أفضل طريقة ليتأكد الممرض من فهم المريض لتعليم الأنسولين هي:',
        options: [
          'Ask "Do you understand?" before leaving the patient room',
          'Have the patient demonstrate and explain it back (teach-back)',
          'Give a written leaflet only, without any verbal instructions or demonstration given to the patient',
          'Ask a family member instead of checking the patient directly',
        ],
        optionsAr: [
          'سؤال "هل فهمت؟" قبل مغادرة غرفة المريض بدقائق معدودة',
          'جعل المريض يُظهر ويشرح ما تعلمه (التعليم بالاسترجاع)',
          'إعطاء نشرة مكتوبة فقط دون أي إرشادات شفهية أو عرض عملي للمريض',
          'سؤال أحد أفراد الأسرة بدلاً من التحقق من المريض نفسه',
        ],
        correctIndex: 1,
        explanation:
          'Teach-back verifies real understanding; "Do you understand?" and leaflets alone do not.',
        explanationAr:
          'التعليم بالاسترجاع يتحقق من الفهم الحقيقي؛ بينما سؤال "هل فهمت؟" والمنشورات وحدها لا تفعل.',
      },
      {
        id: 'q-004-03',
        question: 'A patient refuses a blood transfusion after full explanation. As advocate, the nurse should:',
        questionAr: 'يرفض مريض نقل الدم بعد شرح كامل. كمدافع، يجب على الممرض:',
        options: [
          'Insist until the patient agrees to receive the blood transfusion',
          'Respect and support the informed refusal and notify the team',
          'Ask the family to overrule the patient and permit the treatment',
          'Proceed while the patient is asleep in the hospital bed',
        ],
        optionsAr: [
          'الإصرار حتى يوافق المريض على تلقي نقل الدم الموصوف له',
          'احترام الرفض المستنير ودعمه وإبلاغ الفريق',
          'طلب الأسرة نقض قرار المريض والسماح بإجراء العلاج الطبي',
          'المضي في الإجراء بينما المريض نائم في سريره بالمستشفى',
        ],
        correctIndex: 1,
        explanation:
          'Advocacy protects the competent patient\'s right to refuse; the nurse supports the decision and informs the team.',
        explanationAr:
          'الدفاع يحمي حق المريض الواعي في الرفض؛ يدعم الممرض القرار ويبلغ الفريق.',
      },
      {
        id: 'q-004-04',
        question: 'Which is an example of the nurse\'s leadership role?',
        questionAr: 'أي مما يلي مثال على دور القيادة لدى الممرض؟',
        options: [
          'Prioritising care among several patients and coordinating the team',
          'Following instructions without question from the medical team',
          'Doing every task alone without delegating anything to junior nursing staff or support workers on the ward',
          'Avoiding decisions until the doctor arrives on the clinical unit',
        ],
        optionsAr: [
          'ترتيب أولويات رعاية عدة مرضى وتنسيق الفريق',
          'اتباع التعليمات دون طرح أي أسئلة على الفريق الطبي المعالج',
          'أداء كل مهمة منفرداً دون تفويض أي شيء لطاقم التمريض المساعد أو عمال الدعم بالقسم',
          'تجنب اتخاذ القرارات حتى يصل الطبيب إلى الوحدة السريرية',
        ],
        correctIndex: 0,
        explanation:
          'Prioritising, delegating safely and coordinating the team are everyday nursing leadership.',
        explanationAr:
          'ترتيب الأولويات والتفويض الآمن وتنسيق الفريق قيادة تمريضية يومية.',
      },
      {
        id: 'q-004-05',
        question: 'A nurse finds a prescribed dose far above the safe range. The FIRST advocacy action is to:',
        questionAr: 'يكتشف ممرض أن جرعة موصوفة أعلى بكثير من المدى الآمن. أول فعل دفاعي هو:',
        options: [
          'Give the dose — the doctor ordered it for this patient',
          'Hold the dose and clarify with the prescriber',
          'Give half the dose instead of calling the attending physician',
          'Ask the patient what they prefer to take for the condition',
        ],
        optionsAr: [
          'إعطاء الجرعة — الطبيب أمر بها لهذا المريض بالتحديد',
          'حجب الجرعة والاستيضاح من الواصف',
          'إعطاء نصف الجرعة بدلاً من الاتصال بالطبيب المعالج بالقسم',
          'سؤال المريض عما يفضله تناوله لتخفيف حالته الصحية الحالية',
        ],
        correctIndex: 1,
        explanation:
          'Hold and clarify: protecting the patient from a possible error is advocacy; never adjust doses independently.',
        explanationAr:
          'أوقف الجرعة واستوضح: حماية المريض من خطأ محتمل دفاع؛ ولا تعدل الجرعات استقلالاً أبداً.',
      },
      {
        id: 'q-004-06',
        question: 'While giving a medication, the nurse explains its purpose, checks it fits the patient\'s wishes, and coordinates timing with physiotherapy. The roles combined are:',
        questionAr: 'أثناء إعطاء دواء، يشرح الممرض غرضه ويتحقق من ملاءمته لرغبات المريض وينسق توقيته مع العلاج الطبيعي. الأدوار المجمعة هي:',
        options: [
          'Clinician only',
          'Clinician, educator, advocate and leader',
          'Educator and administrator, concerned mainly with teaching and ward paperwork',
          'Researcher and technician',
        ],
        optionsAr: [
          'الممارس فقط',
          'الممارس والمعلم والمدافع والقائد',
          'المعلم والإداري، المهتم أساساً بالتعليم وأوراق القسم',
          'الباحث والفني',
        ],
        correctIndex: 1,
        explanation:
          'One routine act combines all four roles — the overlap is the normal texture of nursing work.',
        explanationAr:
          'فعل روتيني واحد يجمع الأدوار الأربعة — وهذا التداخل هو الطبيعة اليومية لعمل التمريض.',
      },
      {
        id: 'q-004-07',
        question: 'Effective patient education must always consider:',
        questionAr: 'يجب أن يراعي تثقيف المريض الفعال دائماً:',
        options: [
          'The nurse\'s convenience only',
          'Culture, language and health literacy',
          'Using medical jargon to sound professional',
          'Delivering information as fast as possible',
        ],
        optionsAr: [
          'راحة الممرض فقط',
          'الثقافة واللغة والثقافة الصحية',
          'استخدام المصطلحات الطبية لتبدو مهنياً',
          'تقديم المعلومات بأسرع ما يمكن',
        ],
        correctIndex: 1,
        explanation:
          'Teaching fails without attention to culture, language and health literacy — they shape what the patient actually understands.',
        explanationAr:
          'يفشل التعليم دون مراعاة الثقافة واللغة والثقافة الصحية — فهي تشكل ما يفهمه المريض فعلاً.',
      },
      {
        id: 'q-004-08',
        question: 'When speaking up about a safety concern fails, the nurse\'s NEXT step is to:',
        questionAr: 'عندما لا ينجح التحدث عن مخاوف سلامة، الخطوة التالية للممرض هي:',
        options: [
          'Stay silent to keep the peace among the hospital medical staff',
          'Use the chain of command and document the concern',
          'Post about it on social media platforms from the nursing station',
          'Resign immediately without reporting the issue to nurse managers',
        ],
        optionsAr: [
          'الصمت حفاظاً على السلام بين الطاقم الطبي بالمستشفى العام',
          'استخدام التسلسل القيادي وتوثيق القلق',
          'النشر على وسائل التواصل الاجتماعي من محطة تمريض القسم',
          'الاستقالة فوراً دون إبلاغ مديري التمريض بالمشكلة القائمة',
        ],
        correctIndex: 1,
        explanation:
          'Escalate through the chain of command and document — advocacy continues until the patient is safe.',
        explanationAr:
          'صعّد عبر التسلسل القيادي ووثّق — يستمر الدفاع حتى يصبح المريض آمناً.',
      },
      {
        id: 'q-004-09',
        question: 'Which task belongs to the clinician role rather than the educator role?',
        questionAr: 'أي مهمة تنتمي لدور الممارس الإكلينيكي لا لدور المعلم؟',
        options: [
          'Assessing a wound for signs of infection',
          'Explaining wound care to the family',
          'Showing the patient how to change a dressing',
          'Teaching hand hygiene',
        ],
        optionsAr: [
          'تقييم جرح لعلامات العدوى',
          'شرح العناية بالجرح للأسرة',
          'إظهار كيفية تغيير الضمادة للمريض',
          'تعليم نظافة اليدين',
        ],
        correctIndex: 0,
        explanation:
          'Assessment is clinical judgement; explaining and demonstrating are education.',
        explanationAr:
          'التقييم حكم إكلينيكي؛ بينما الشرح والعرض العملي تعليم.',
      },
      {
        id: 'q-004-10',
        question: 'Patient education reduces readmissions mainly because it:',
        questionAr: 'يقلل تثقيف المرضى إعادة الدخول للمستشفى أساساً لأنه:',
        options: [
          'Shortens documentation time during busy shifts on the hospital ward, freeing nurses for other tasks',
          'Gives patients control to manage their own health correctly at home',
          'Replaces all follow-up care provided by physicians and specialists',
          'Reduces nursing workload only without impacting patient recovery',
        ],
        optionsAr: [
          'يقصر وقت التوثيق خلال المناوبات المزدحمة في جناح المستشفى فيحرر الممرضين لمهام أخرى',
          'يمنح المرضى السيطرة على إدارة صحتهم بشكل صحيح في المنزل',
          'يحل محل كل رعاية متابعة يقدمها الأطباء والاختصاصيون',
          'يقلل عبء التمريض فقط دون التأثير على تعافي المريض',
        ],
        correctIndex: 1,
        explanation:
          'Patients who understand their condition, medications and warning signs manage safely at home and return less often.',
        explanationAr:
          'المرضى الذين يفهمون حالتهم وأدويتهم وعلامات الخطر يديرون أنفسهم بأمان في المنزل ويعودون أقل.',
      },
      {
        id: 'q-004-11',
        question: 'A newly graduated nurse says, "Leadership is only for charge nurses." The best reply:',
        questionAr: 'يقول ممرض حديث التخرج: "القيادة للممرضين المسؤولين فقط." أفضل رد:',
        options: [
          'Correct — wait for promotion to formal leadership roles after graduation before leading anyone at work',
          'Every nurse leads daily by prioritising, delegating and coordinating care',
          'Leadership is not part of nursing practice in acute care settings',
          'Only managers coordinate care during hospital shift handovers',
        ],
        optionsAr: [
          'صحيح — انتظر الترقية إلى أدوار قيادية رسمية بعد التخرج قبل قيادة أي شخص بالعمل',
          'كل ممرض يقود يومياً بترتيب الأولويات والتفويض وتنسيق الرعاية',
          'القيادة ليست جزءاً من ممارسة التمريض في وحدات الرعاية الحادة',
          'المديرون فقط ينسقون الرعاية خلال تسليم المناوبات بالمستشفى',
        ],
        correctIndex: 1,
        explanation:
          'Prioritising your own patient load and coordinating the team is leadership at every level.',
        explanationAr:
          'ترتيب أولويات مرضاك وتنسيق الفريق قيادة في كل مستوى.',
      },
      {
        id: 'q-004-12',
        question: 'Which NCLEX-RN test plan area most directly covers the clinician role?',
        questionAr: 'أي مجال في خطة اختبار NCLEX-RN يغطي دور الممارس الإكلينيكي مباشرة أكثر؟',
        options: [
          'Physiological integrity and safe, effective care environment',
          'Billing and coding standards for hospital finance',
          'Hospital architecture and ventilation systems',
          'Marketing and outreach strategies for clinics',
        ],
        optionsAr: [
          'السلامة الفسيولوجية وبيئة رعاية آمنة وفعالة',
          'معايير الفوترة والترميز الخاصة بالمالية في المستشفى',
          'هندسة المستشفيات وأنظمة التهوية داخل الأقسام',
          'استراتيجيات التسويق والتوعية للعيادات الخارجية',
        ],
        correctIndex: 0,
        explanation:
          'The clinician role maps to physiological integrity and safe/effective care — the largest NCLEX-RN categories.',
        explanationAr:
          'ينطبق دور الممارس على السلامة الفسيولوجية والرعاية الآمنة الفعالة — أكبر فئات NCLEX-RN.',
      },
    ],
  },
  {
    id: 'quiz-NV-L01-005',
    title: 'Scope of Practice — Practice Questions',
    titleAr: 'نطاق الممارسة — أسئلة تدريبية',
    description: '12 questions on legal boundaries, delegation and working beyond scope.',
    descriptionAr: '12 سؤالاً عن الحدود القانونية والتفويض والعمل خارج النطاق.',
    category: 'Nursing Foundations',
    level: 1,
    questions: [
      {
        id: 'q-005-01',
        question: 'A nurse may perform a task safely when ALL of the following are true EXCEPT:',
        questionAr: 'يجوز للممرض أداء مهمة بأمان عندما يتحقق كل ما يلي عدا:',
        options: [
          'The law and the practice act allow it on the hospital ward where she works',
          'Facility policy permits it for the assigned patient',
          'The nurse is competent to do it safely during shifts',
          'A colleague says it is fine, even if policy forbids it',
        ],
        optionsAr: [
          'القانون وقانون الممارسة يسمحان بها في جناح المستشفى الذي تعمل فيه',
          'سياسة المنشأة تسمح بها للمريض المعين في الوحدة',
          'الممرض كفء لأدائها بأمان أثناء المناوبات اليومية',
          'زميل يقول إنها مقبولة حتى لو منعتها السياسة',
        ],
        correctIndex: 3,
        explanation:
          'All three filters must pass: law, policy and competence. A colleague\'s say-so never overrides policy or law.',
        explanationAr:
          'يجب أن تنجح المرشحات الثلاثة: القانون والسياسة والكفاءة. رأي زميل لا يلغي السياسة أو القانون أبداً.',
      },
      {
        id: 'q-005-02',
        question: 'Which activity is INSIDE the registered nurse\'s scope?',
        questionAr: 'أي نشاط داخل نطاق الممرض المسجل؟',
        options: [
          'Diagnosing pneumonia',
          'Assessing breath sounds and reporting deterioration',
          'Prescribing antibiotics',
          'Performing appendectomy',
        ],
        optionsAr: [
          'تشخيص الالتهاب الرئوي',
          'تقييم أصوات التنفس والإبلاغ عن التدهور',
          'وصف المضادات الحيوية',
          'استئصال الزائدة الدودية',
        ],
        correctIndex: 1,
        explanation:
          'Assessment and reporting are core RN practice; diagnosing, prescribing and surgery are medical scope.',
        explanationAr:
          'التقييم والإبلاغ من جوهر ممارسة الممرض المسجل؛ بينما التشخيص والوصف والجراحة من نطاق الطب.',
      },
      {
        id: 'q-005-03',
        question: 'The five rights of delegation include all of the following EXCEPT:',
        questionAr: 'تشمل الحقوق الخمس للتفويض كل ما يلي عدا:',
        options: [
          'Right task',
          'Right person',
          'Right room',
          'Right supervision and evaluation',
        ],
        optionsAr: [
          'المهمة الصحيحة',
          'الشخص الصحيح',
          'الغرفة الصحيحة',
          'الإشراف والتقييم الصحيحان',
        ],
        correctIndex: 2,
        explanation:
          'The five rights are task, circumstance, person, direction/communication, and supervision/evaluation — "room" is not one.',
        explanationAr:
          'الحقوق الخمس هي المهمة والظرف والشخص والتوجيه/التواصل والإشراف/التقييم — "الغرفة" ليست منها.',
      },
      {
        id: 'q-005-04',
        question: 'A nurse delegates feeding to an assistant for a patient with severe swallowing difficulty. Why is this WRONG?',
        questionAr: 'يفوض ممرض إطعام مريض لديه صعوبة بلع شديدة لمساعد. لماذا هذا خطأ؟',
        options: [
          'Feeding is always the nurse\'s favourite task during morning shifts',
          'The circumstance is wrong — this patient is high-risk and needs assessment while feeding',
          'Assistants never feed patients admitted to the medical surgical unit, whatever their swallowing ability may be',
          'It is right — delegation has no limits in acute inpatient wards',
        ],
        optionsAr: [
          'الإطعام دائماً مهمة الممرض المفضلة خلال المناوبات الصباحية',
          'الظرف خاطئ — هذا المريض عالي الخطورة ويحتاج تقييماً أثناء الإطعام',
          'المساعدون لا يطعمون المرضى المنومين في وحدة الجراحة أبداً مهما كانت قدرتهم على البلع',
          'هذا صحيح — التفويض بلا حدود في أجنحة المرضى الداخليين',
        ],
        correctIndex: 1,
        explanation:
          'Aspiration risk makes the circumstance unstable — high-risk tasks requiring judgement cannot be delegated.',
        explanationAr:
          'خطر الاختناق يجعل الظرف غير مستقر — المهام عالية الخطورة التي تتطلب حكماً لا يمكن تفويضها.',
      },
      {
        id: 'q-005-05',
        question: 'After delegating a task, accountability for the outcome stays with:',
        questionAr: 'بعد تفويض مهمة، تبقى المسؤولية عن النتيجة على:',
        options: [
          'The person who did the task',
          'The delegating nurse',
          'The patient',
          'No one',
        ],
        optionsAr: [
          'الشخص الذي أدى المهمة',
          'الممرض المفوِّض',
          'المريض',
          'لا أحد',
        ],
        correctIndex: 1,
        explanation:
          'Delegation transfers the doing, not the responsibility — the nurse supervises and owns the outcome.',
        explanationAr:
          'التفويض ينقل التنفيذ لا المسؤولية — يشرف الممرض ويتحمل النتيجة.',
      },
      {
        id: 'q-005-06',
        question: 'A senior colleague asks a student nurse to give IV medication alone, which is outside student scope. The student should FIRST:',
        questionAr: 'يطلب زميل أقدم من طالب تمريض إعطاء دواء وريدي بمفرده، وهذا خارج نطاق الطالب. يجب على الطالب أولاً:',
        options: [
          'Do it to show initiative to the charge nurse on duty',
          'Decline politely, explain the scope limit, and ask for supervision',
          'Give it quickly before anyone notices the student status or questions her authority to do it',
          'Delegate it to another student in the clinical group',
        ],
        optionsAr: [
          'فعلها لإظهار المبادرة لرئيس الممرضين المناوب في القسم',
          'الرفض بأدب وشرح حد النطاق وطلب الإشراف',
          'إعطاؤها بسرعة قبل أن يلاحظ أحد وضع الطالب التدريبي أو يشكك في صلاحيتها',
          'تفويضها لطالب آخر في المجموعة التدريبية السريرية',
        ],
        correctIndex: 1,
        explanation:
          'Pause, state the scope limit, and seek supervision — protecting the patient and the future licence.',
        explanationAr:
          'توقف ووضح حد النطاق واطلب إشرافاً — حماية للمريض وللترخيص المستقبلي.',
      },
      {
        id: 'q-005-07',
        question: 'Which task is appropriate to delegate to a nursing assistant?',
        questionAr: 'أي مهمة مناسب تفويضها لمساعد تمريض؟',
        options: [
          'Initial assessment of a newly admitted patient with undiagnosed symptoms',
          'Measuring and recording routine vital signs for a stable patient',
          'Adjusting an insulin dose',
          'Deciding the care plan',
        ],
        optionsAr: [
          'التقييم الأولي لمريض مقبول حديثاً بأعراض غير مشخصة',
          'قياس وتسجيل العلامات الحيوية الروتينية لمريض مستقر',
          'تعديل جرعة إنسولين',
          'تحديد خطة الرعاية',
        ],
        correctIndex: 1,
        explanation:
          'Routine, stable, predictable measurement fits assistant scope; assessment, dosing and planning stay with the nurse.',
        explanationAr:
          'القياس الروتيني لمريض مستقر يناسب نطاق المساعد؛ بينما التقييم وضبط الجرعات والتخطيط تبقى للممرض.',
      },
      {
        id: 'q-005-08',
        question: 'When an unfamiliar procedure is requested, the safe sequence is:',
        questionAr: 'عندما يُطلب إجراء غير مألوف، التسلسل الآمن هو:',
        options: [
          'Improvise carefully on the patient in the room',
          'Check policy → get supervision or training → document',
          'Refuse all new tasks forever on this hospital ward, whatever training is offered',
          'Watch a video and proceed alone immediately now',
        ],
        optionsAr: [
          'الارتجال بعناية على المريض الموجود داخل الغرفة',
          'مراجعة السياسة ← الحصول على إشراف أو تدريب ← التوثيق',
          'رفض كل المهام الجديدة للأبد في هذا الجناح الطبي مهما قُدم من تدريب',
          'مشاهدة فيديو والمضي منفرداً فوراً ودون تأخير',
        ],
        correctIndex: 1,
        explanation:
          'Policy first, supervised practice next, documentation always — never first-attempt improvisation on a patient.',
        explanationAr:
          'السياسة أولاً ثم الممارسة تحت الإشراف ثم التوثيق دائماً — لا ارتجال أول على مريض أبداً.',
      },
      {
        id: 'q-005-09',
        question: 'Documenting an incident where you were asked to work beyond scope protects:',
        questionAr: 'توثيق حادثة طُلب فيها منك العمل خارج نطاقك يحمي:',
        options: [
          'Only the hospital\'s public image after an adverse event has already harmed a patient',
          'The patient and the nurse, and helps the system fix the cause',
          'No one — documentation is optional during shifts',
          'Only the person who asked for the procedure',
        ],
        optionsAr: [
          'صورة المستشفى العامة فقط بعد أن أضر حدث عارٍ بمريض بالفعل',
          'المريض والممرض، ويساعد النظام على إصلاح السبب',
          'لا أحد — التوثيق اختياري خلال المناوبات المزدحمة',
          'الشخص الذي طلب الإجراء الطبي في الوحدة فقط',
        ],
        correctIndex: 1,
        explanation:
          'Documentation protects the patient and nurse and feeds quality improvement so the cause is corrected.',
        explanationAr:
          'التوثيق يحمي المريض والممرض ويغذي تحسين الجودة لتصحيح السبب.',
      },
      {
        id: 'q-005-10',
        question: 'Scope of practice differs between a student nurse and a registered nurse mainly because of:',
        questionAr: 'يختلف نطاق الممارسة بين طالب التمريض والممرض المسجل أساساً بسبب:',
        options: [
          'Age',
          'Education completed, licensure and proven competence',
          'Height and strength',
          'Years of friendship with the senior staff working on the ward',
        ],
        optionsAr: [
          'العمر',
          'التعليم المكتمل والترخيص والكفاءة المثبتة',
          'الطول والقوة',
          'سنوات الصداقة مع العاملين الأقدم العاملين في القسم',
        ],
        correctIndex: 1,
        explanation:
          'Scope follows education, licence and demonstrated competence — students work under supervision within a narrower scope.',
        explanationAr:
          'يتبع النطاق التعليم والترخيص والكفاءة المثبتة — يعمل الطلاب تحت إشراف ضمن نطاق أضيق.',
      },
      {
        id: 'q-005-11',
        question: '"Right direction and communication" in delegation means the nurse must:',
        questionAr: 'يعني "التوجيه والتواصل الصحيحان" في التفويض أن الممرض يجب أن:',
        options: [
          'Give vague instructions to allow flexibility in how the task is done on the ward',
          'Give clear instructions, including what to report and when',
          'Avoid communication to save time during busy shifts',
          'Write orders in medical jargon for the assistant',
        ],
        optionsAr: [
          'إعطاء تعليمات غامضة للمرونة في كيفية أداء المهمة بالجناح',
          'إعطاء تعليمات واضحة تشمل ماذا يُبلغ ومتى',
          'تجنب التواصل لتوفير الوقت خلال المناوبات المزدحمة',
          'كتابة الأوامر بمصطلحات طبية للمساعد الطبي',
        ],
        correctIndex: 1,
        explanation:
          'Clear instructions with explicit reporting expectations keep delegated care safe.',
        explanationAr:
          'التعليمات الواضحة مع توقعات إبلاغ صريحة تحافظ على سلامة الرعاية المفوضة.',
      },
      {
        id: 'q-005-12',
        question: 'Refusing an out-of-scope request is best described as:',
        questionAr: 'أفضل وصف لرفض طلب خارج النطاق هو:',
        options: [
          'Insubordination',
          'Professional patient-safety behaviour',
          'Laziness',
          'A reason for immediate dismissal',
        ],
        optionsAr: [
          'عصيان',
          'سلوك مهني لسلامة المرضى',
          'كسل',
          'سبب للفصل الفوري',
        ],
        correctIndex: 1,
        explanation:
          'Holding scope boundaries is exactly the professional, protective behaviour regulators expect.',
        explanationAr:
          'التمسك بحدود النطاق هو بالضبط السلوك المهني الحمائي الذي تتوقعه الجهات التنظيمية.',
      },
    ],
  },
];
