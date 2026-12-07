// Phase 13 enrichment — Level 18 (Advanced & Global Practice, Skills Mastery,
// Integrated Reasoning, Exam Preparation). Case studies only, per
// docs/audit-phase13/gaps-level-18.json. English first, Arabic underneath.
// Study material awaiting human clinical review.
import type { EnrichmentMap } from './types';

export const LEVEL_18_ENRICHMENT: EnrichmentMap = {
  'NV-L18-001': {
    caseStudy: {
      patient: 'A nurse practitioner runs a clinic for patients with long-term conditions. A patient needs a medicine that local law allows her to prescribe only under a collaborative agreement, which has just expired.',
      patientAr: 'تدير ممرضة ممارسة متقدمة عيادة لمرضى الحالات طويلة الأمد. يحتاج مريض دواء يسمح القانون المحلي بوصفه فقط بموجب اتفاق تعاوني انتهى للتو.',
      vitals: [
        { label: 'Blood pressure', labelAr: 'ضغط الدم', value: '146/86 mmHg' },
        { label: 'Role', labelAr: 'الدور', value: 'Graduate-prepared nurse practitioner' },
        { label: 'Barrier', labelAr: 'العائق', value: 'Collaborative agreement expired' },
      ],
      reasoningEn: 'The nurse practitioner assesses, diagnoses, orders tests and prescribes within law, built on continuity, prevention and whole-person care. But scope is set by law, not confidence: full practice authority, collaborative agreement or protocol vary by jurisdiction, and legal scope and employer policy bind practice regardless of competence.',
      reasoningAr: 'الممرضة الممارسة المتقدمة تقيّم وتشخّص وتطلب فحوصاً وتصف ضمن القانون، بناء على الاستمرارية والوقاية ورعاية الشخص الكلي. لكن النطاق يحدده القانون لا الثقة: فسلطة الممارسة الكاملة أو الاتفاق التعاوني أو البروتوكول تختلف بحسب الاختصاص، والنطاق القانوني وسياسة جهة العمل يقيّدان الممارسة بغض النظر عن الكفاءة.',
      steps: [
        { en: 'Complete the nursing assessment of function, social context and prevention needs.', ar: 'أكمل تقييم التمريض للوظيفة والسياق الاجتماعي واحتياجات الوقاية.' },
        { en: 'Check exactly what current law, formulary limits and employer policy permit today.', ar: 'تحقق بالضبط مما يسمح به القانون الحالي وحدود قائمة الأدوية وسياسة جهة العمل اليوم.' },
        { en: 'Do not prescribe outside authority; arrange prescriber review or renew the agreement urgently.', ar: 'لا تصف خارج السلطة؛ رتّب مراجعة واصف أو جدّد الاتفاق عاجلاً.' },
        { en: 'Explain the delay honestly to the patient and safety-net the interim plan.', ar: 'اشرح التأخير بصدق للمريض وضع شبكة أمان للخطة المؤقتة.' },
        { en: 'Document assessment, reasoning, referral and follow-up responsibility.', ar: 'وثّق التقييم والتعليل والإحالة ومسؤولية المتابعة.' },
      ],
      mistakes: [
        { en: 'Prescribing because she is competent, ignoring expired legal authority.', ar: 'الوصف لأنها كفؤة مع تجاهل السلطة القانونية المنتهية.' },
        { en: 'Assuming scope from another jurisdiction applies here.', ar: 'افتراض أن نطاق اختصاص آخر ينطبق هنا.' },
        { en: 'Dropping whole-person nursing assessment in favour of a narrow medical task list.', ar: 'ترك تقييم التمريض للشخص الكلي لصالح قائمة مهام طبية ضيقة.' },
      ],
      escalate: [
        { en: 'The patient condition needs same-day prescribing: escalate to an authorised prescriber now.', ar: 'حالة المريض تحتاج وصفاً في اليوم نفسه: صعّد إلى واصف مخوّل الآن.' },
        { en: 'Agreement renewal is stalled: escalate to management and governance.', ar: 'تجديد الاتفاق متعثر: صعّد إلى الإدارة والحوكمة.' },
        { en: 'Red-flag findings on assessment: escalate clinically regardless of role boundaries.', ar: 'نتائج علامات خطر في التقييم: صعّد سريرياً بغض النظر عن حدود الدور.' },
      ],
      selfCheck: [
        { q: 'What sets advanced practice scope?', qAr: 'ما الذي يحدد نطاق الممارسة المتقدمة؟', a: 'Law, formulary limits and employer policy, not personal confidence or competence alone.', aAr: 'القانون وحدود قائمة الأدوية وسياسة جهة العمل، لا الثقة الشخصية أو الكفاءة وحدها.' },
        { q: 'What stays central in nurse practitioner care?', qAr: 'ما الذي يبقى مركزياً في رعاية الممرضة الممارسة؟', a: 'Continuity, prevention, function and social context alongside diagnosis and treatment.', aAr: 'الاستمرارية والوقاية والوظيفة والسياق الاجتماعي إلى جانب التشخيص والعلاج.' },
      ],
    },
  },
  'NV-L18-002': {
    caseStudy: {
      patient: 'A clinical nurse specialist notices repeated heart-failure readmissions on her unit. Individual nurses manage each crisis well, yet the pattern keeps returning month after month.',
      patientAr: 'تلاحظ أخصائية تمريض سريري دخولاً متكرراً لقصور القلب في قسمها. يدير الممرضون الأفراد كل أزمة جيداً، لكن النمط يعود شهراً بعد شهر.',
      vitals: [
        { label: 'Pattern', labelAr: 'النمط', value: 'Repeated heart-failure readmissions' },
        { label: 'Spheres', labelAr: 'المجالات', value: 'Patient, staff and system' },
        { label: 'Need', labelAr: 'الحاجة', value: 'Baseline, intervention, measurement' },
      ],
      reasoningEn: 'The clinical nurse specialist works in three spheres: expert direct care for complex patients, teaching and coaching staff, and system work on policy, quality and evidence implementation. Population ownership reveals patterns a single shift cannot, and improvement needs baseline, an owned intervention and measurement over time.',
      reasoningAr: 'تعمل أخصائية التمريض السريري في ثلاثة مجالات: رعاية مباشرة خبيرة لمرضى معقدين، وتعليم الطاقم وتدريبه، وعمل نظامي في السياسة والجودة وتنفيذ الأدلة. وملكية الفئة تكشف أنماطاً لا تستطيع وردية واحدة رؤيتها، والتحسين يحتاج خط أساس وتدخلاً مملوكاً وقياساً عبر الزمن.',
      steps: [
        { en: 'Review complex readmitted patients directly to understand failure points.', ar: 'راجع المرضى المعقدين المعاد دخولهم مباشرة لفهم نقاط الفشل.' },
        { en: 'Measure the baseline readmission pattern before changing anything.', ar: 'قِس نمط إعادة الدخول الأساسي قبل تغيير أي شيء.' },
        { en: 'Coach staff on discharge teaching and early-warning follow-up.', ar: 'درّب الطاقم على تعليم الخروج ومتابعة الإنذار المبكر.' },
        { en: 'Change the system: pathway, documentation prompts and clinic linkage.', ar: 'غيّر النظام: المسار ومحفزات التوثيق والربط بالعيادة.' },
        { en: 'Show whether the change held over time, not only in the first month.', ar: 'أظهر ما إذا ثبت التغيير عبر الزمن لا في الشهر الأول فقط.' },
      ],
      mistakes: [
        { en: 'Working only at the bedside and never addressing the system pattern.', ar: 'العمل عند السرير فقط وعدم معالجة نمط النظام أبداً.' },
        { en: 'Launching change without a baseline, so improvement cannot be shown.', ar: 'إطلاق تغيير دون خط أساس فلا يمكن إظهار التحسن.' },
        { en: 'Consulting without mentoring, leaving staff no stronger afterwards.', ar: 'الاستشارة دون إرشاد، فيبقى الطاقم غير أقوى بعدها.' },
      ],
      escalate: [
        { en: 'A complex patient is deteriorating now: provide expert care and escalate clinically.', ar: 'مريض معقد يتدهور الآن: قدّم رعاية خبيرة وصعّد سريرياً.' },
        { en: 'Readmissions stem from service gaps beyond the unit: escalate to system leadership.', ar: 'إعادة الدخول تنبع من فجوات خدمة خارج القسم: صعّد إلى قيادة النظام.' },
        { en: 'Data suggest unsafe discharge practice: raise through quality governance.', ar: 'البيانات تشير إلى ممارسة خروج غير آمنة: ارفعها عبر حوكمة الجودة.' },
      ],
      selfCheck: [
        { q: 'Name the three spheres of clinical nurse specialist practice.', qAr: 'اذكر مجالات ممارسة أخصائية التمريض السريري الثلاثة.', a: 'Patient sphere, staff sphere and system sphere.', aAr: 'مجال المريض ومجال الطاقم ومجال النظام.' },
        { q: 'What does population ownership reveal?', qAr: 'ماذا تكشف ملكية الفئة؟', a: 'Patterns across patients and time that a single shift cannot see.', aAr: 'أنماطاً عبر المرضى والزمن لا تستطيع وردية واحدة رؤيتها.' },
      ],
    },
  },
  'NV-L18-003': {
    caseStudy: {
      patient: 'A nurse prescriber reviews a patient requesting antibiotics for a cold. The patient also takes several medicines, has a recorded allergy, and is pregnant.',
      patientAr: 'تراجع ممرضة واصفة مريضاً يطلب مضادات حيوية لنزلة برد. يتناول المريض أيضاً أدوية عدة، ولديه حساسية مسجلة، وهو حامل.',
      vitals: [
        { label: 'Temperature', labelAr: 'الحرارة', value: '37.4 C' },
        { label: 'Request', labelAr: 'الطلب', value: 'Antibiotics for a cold' },
        { label: 'Checks needed', labelAr: 'الفحوص اللازمة', value: 'Allergy, interactions, pregnancy' },
      ],
      reasoningEn: 'Prescribing authority routes differ: independent, supplementary and protocol-led, and accountability follows the route used; protocol supply is not independent prescribing. The decision starts with assessment, diagnosis and treatment goal, then checks allergies, interactions, organ function and pregnancy, within antimicrobial stewardship.',
      reasoningAr: 'طرق سلطة الوصف تختلف: مستقل وتكميلي وبقيادة بروتوكول، والمساءلة تتبع الطريق المستخدم؛ والإمداد بالبروتوكول ليس وصفاً مستقلاً. ويبدأ القرار بالتقييم والتشخيص وهدف العلاج، ثم فحص الحساسية والتفاعلات ووظيفة الأعضاء والحمل، ضمن الإشراف على مضادات الميكروبات.',
      steps: [
        { en: 'Assess and confirm the diagnosis and whether an antibiotic goal exists at all.', ar: 'قيّم وأكّد التشخيص وما إذا كان هدف مضاد حيوي موجوداً أصلاً.' },
        { en: 'Check allergies, current medicines for interactions, organ function and pregnancy.', ar: 'افحص الحساسية والأدوية الحالية للتفاعلات ووظيفة الأعضاء والحمل.' },
        { en: 'Confirm which prescribing route authorises this decision and its limits.', ar: 'أكّد أي طريق وصف يخوّل هذا القرار وحدوده.' },
        { en: 'If prescribing, choose dose, route and duration deliberately and write legibly.', ar: 'إن وصفت، اختر الجرعة والطريق والمدة بتأنٍ واكتب بوضوح.' },
        { en: 'Arrange monitoring, review and safety-net advice, and document reasoning.', ar: 'رتّب المراقبة والمراجعة ونصيحة شبكة الأمان ووثّق التعليل.' },
      ],
      mistakes: [
        { en: 'Prescribing to satisfy the request when assessment shows a viral cold.', ar: 'الوصف لإرضاء الطلب بينما يُظهر التقييم نزلة فيروسية.' },
        { en: 'Treating protocol supply as independent prescribing authority.', ar: 'اعتبار الإمداد بالبروتوكول سلطة وصف مستقل.' },
        { en: 'Skipping pregnancy and interaction checks under time pressure.', ar: 'تخطي فحوص الحمل والتفاعلات تحت ضغط الوقت.' },
      ],
      escalate: [
        { en: 'Signs of bacterial complication or deterioration: escalate for medical review.', ar: 'علامات مضاعفة بكتيرية أو تدهور: صعّد للمراجعة الطبية.' },
        { en: 'The needed medicine is outside your route or formulary: refer to an authorised prescriber.', ar: 'الدواء اللازم خارج طريقك أو قائمتك: أحل إلى واصف مخوّل.' },
        { en: 'Allergy history is unclear and treatment urgent: verify before any prescription.', ar: 'تاريخ الحساسية غير واضح والعلاج عاجل: تحقق قبل أي وصفة.' },
      ],
      selfCheck: [
        { q: 'What comes before choosing a medicine?', qAr: 'ما الذي يأتي قبل اختيار دواء؟', a: 'Assessment, diagnosis and treatment goal, then allergy, interaction, organ function and pregnancy checks.', aAr: 'التقييم والتشخيص وهدف العلاج، ثم فحوص الحساسية والتفاعلات ووظيفة الأعضاء والحمل.' },
        { q: 'Is protocol supply independent prescribing?', qAr: 'هل الإمداد بالبروتوكول وصف مستقل؟', a: 'No. Routes differ in authority and accountability follows the route used.', aAr: 'لا. الطرق تختلف في السلطة والمساءلة تتبع الطريق المستخدم.' },
      ],
    },
  },
  'NV-L18-004': {
    caseStudy: {
      patient: 'A nurse manager reads new WHO guidance on hypertension care and wonders how a global document should change her local clinic, where many patients pay for medicines themselves.',
      patientAr: 'تقرأ مديرة تمريض إرشادات جديدة لمنظمة الصحة العالمية عن رعاية ارتفاع الضغط وتتساءل كيف يجب أن يغيّر مستند عالمي عيادتها المحلية، حيث يدفع مرضى كثيرون ثمن الأدوية بأنفسهم.',
      vitals: [
        { label: 'Guidance source', labelAr: 'مصدر الإرشاد', value: 'WHO norms and guidance' },
        { label: 'Local reality', labelAr: 'الواقع المحلي', value: 'Patients pay for medicines' },
        { label: 'Frame', labelAr: 'الإطار', value: 'SDG 3 and universal health coverage' },
      ],
      reasoningEn: 'The WHO is a UN agency that sets norms and guidance, monitors health trends, coordinates outbreak response and supports health systems; its authority is technical and convening, not enforcement. SDG 3 frames the targets, universal health coverage means care without financial hardship, and nurses deliver most primary care.',
      reasoningAr: 'منظمة الصحة العالمية وكالة أمم متحدة تضع المعايير والإرشادات وتراقب الاتجاهات الصحية وتنسق الاستجابة للفاشيات وتدعم النظم الصحية؛ وسلطتها تقنية وجامعة لا إنفاذية. والهدف الثالث للتنمية المستدامة يؤطر الأهداف، والتغطية الصحية الشاملة تعني رعاية دون مشقة مالية، والممرضون يقدمون معظم الرعاية الأولية.',
      steps: [
        { en: 'Read the guidance as norms to adapt, checking national policy alignment.', ar: 'اقرأ الإرشاد كمعايير تُكيَّف، مع فحص مواءمة السياسة الوطنية.' },
        { en: 'Map recommendations against local medicine affordability and supply.', ar: 'طابق التوصيات مع قدرة تحمل الأدوية محلياً وإمدادها.' },
        { en: 'Use nurse-led primary care follow-up to deliver continuity the guidance assumes.', ar: 'استخدم متابعة رعاية أولية بقيادة التمريض لتقديم الاستمرارية التي يفترضها الإرشاد.' },
        { en: 'Track clinic indicators that show whether coverage without hardship improves.', ar: 'تتبّع مؤشرات عيادة تُظهر ما إذا تحسنت التغطية دون مشقة.' },
        { en: 'Feed local barriers back through professional and ministry channels.', ar: 'أعد العوائق المحلية عبر القنوات المهنية والوزارية.' },
      ],
      mistakes: [
        { en: 'Treating WHO guidance as law that overrides national policy automatically.', ar: 'اعتبار إرشاد المنظمة قانوناً يتجاوز السياسة الوطنية تلقائياً.' },
        { en: 'Copying a model that assumes free medicines into a pay-out-of-pocket setting unchanged.', ar: 'نسخ نموذج يفترض أدوية مجانية إلى بيئة دفع ذاتي دون تغيير.' },
        { en: 'Ignoring financial hardship when judging whether care is truly accessible.', ar: 'تجاهل المشقة المالية عند الحكم على إمكانية الوصول الحقيقية للرعاية.' },
      ],
      escalate: [
        { en: 'An outbreak signal appears locally: notify public health authorities through required channels.', ar: 'تظهر إشارة فاشية محلياً: أخطر سلطات الصحة العامة عبر القنوات المطلوبة.' },
        { en: 'Essential medicines stock out repeatedly: escalate supply failure to management.', ar: 'الأدوية الأساسية تنفد مراراً: صعّد فشل الإمداد إلى الإدارة.' },
        { en: 'Guidance conflicts with national policy: seek clarification before changing practice.', ar: 'الإرشاد يتعارض مع السياسة الوطنية: اطلب توضيحاً قبل تغيير الممارسة.' },
      ],
      selfCheck: [
        { q: 'What kind of authority does the WHO hold?', qAr: 'أي نوع سلطة تحمل منظمة الصحة العالمية؟', a: 'Technical and convening authority: norms, guidance, monitoring and coordination, not enforcement.', aAr: 'سلطة تقنية وجامعة: معايير وإرشاد ومراقبة وتنسيق، لا إنفاذ.' },
        { q: 'What does universal health coverage mean?', qAr: 'ماذا تعني التغطية الصحية الشاملة؟', a: 'Needed care without financial hardship for the patient.', aAr: 'رعاية لازمة دون مشقة مالية للمريض.' },
      ],
    },
  },
  'NV-L18-005': {
    caseStudy: {
      patient: 'In a rural clinic with intermittent water and few gloves, a nurse must care for a patient with a draining wound and another needing a urinary catheter review.',
      patientAr: 'في عيادة ريفية بمياه متقطعة وقفازات قليلة، يجب أن ترعى ممرضة مريضاً بجرح نازف وآخر يحتاج مراجعة قسطرة بولية.',
      vitals: [
        { label: 'Resources', labelAr: 'الموارد', value: 'Intermittent water, few gloves' },
        { label: 'Patient A', labelAr: 'المريض أ', value: 'Draining wound' },
        { label: 'Patient B', labelAr: 'المريض ب', value: 'Catheter possibly no longer needed' },
      ],
      reasoningEn: 'In low-resource settings the goal stays the same and the route adapts; scarcity forces explicit prioritisation. Safe improvisation is documented while unsafe improvisation hides gaps. Removing unnecessary invasive devices first, alcohol rub where hands are not visibly soiled, and policy-led reuse decisions protect patients.',
      reasoningAr: 'في البيئات محدودة الموارد يبقى الهدف نفسه ويتكيّف الطريق؛ والندرة تفرض أولويات صريحة. والارتجال الآمن يُوثَّق بينما الارتجال غير الآمن يخفي الفجوات. وإزالة الأجهزة الغازية غير الضرورية أولاً، وفرك الكحول حيث اليدان غير متسختين ظاهرياً، وقرارات إعادة استخدام بقيادة سياسة تحمي المرضى.',
      steps: [
        { en: 'Prioritise explicitly between patients and record the reasoning.', ar: 'رتّب الأولويات صراحة بين المرضى وسجّل التعليل.' },
        { en: 'Remove the catheter if no longer indicated; each device day adds infection risk.', ar: 'أزل القسطرة إن لم تعد مستطبة؛ فكل يوم جهاز يضيف خطر عدوى.' },
        { en: 'Use alcohol rub where hands are not visibly soiled; soap and water when they are.', ar: 'استخدم فرك الكحول حيث اليدان غير متسختين ظاهرياً؛ والصابون والماء عندما تتسخان.' },
        { en: 'Reserve gloves for fluid exposure and wound care, not routine contact.', ar: 'احتفظ بالقفازات للتعرض للسوائل ورعاية الجروح لا الاتصال الروتيني.' },
        { en: 'Document adaptations and resource gaps so the system sees them.', ar: 'وثّق التكييفات وفجوات الموارد حتى يراها النظام.' },
      ],
      mistakes: [
        { en: 'Reusing single-use items by individual convenience rather than policy.', ar: 'إعادة استخدام مواد أحادية الاستخدام براحة فردية بدل سياسة.' },
        { en: 'Keeping devices in place because removal takes effort, adding infection risk.', ar: 'إبقاء الأجهزة لأن الإزالة تحتاج جهداً، فيضاف خطر عدوى.' },
        { en: 'Hiding shortages through silent improvisation so nothing improves.', ar: 'إخفاء النقص بارتجال صامت فلا يتحسن شيء.' },
      ],
      escalate: [
        { en: 'Water or essential supplies fail completely: escalate to district management urgently.', ar: 'الماء أو الإمدادات الأساسية تفشل كلياً: صعّد إلى إدارة المنطقة عاجلاً.' },
        { en: 'A patient shows spreading wound infection: arrange referral or escalation of care.', ar: 'مريض يُظهر عدوى جرح منتشرة: رتّب إحالة أو تصعيد رعاية.' },
        { en: 'Task shifting beyond safe competence is proposed: raise limits through governance.', ar: 'يُقترح نقل مهام خارج الكفاءة الآمنة: ارفع الحدود عبر الحوكمة.' },
      ],
      selfCheck: [
        { q: 'What is the first infection-control move under scarcity?', qAr: 'ما أول خطوة مكافحة عدوى تحت الندرة؟', a: 'Remove unnecessary invasive devices, then protect hand hygiene with available means.', aAr: 'إزالة الأجهزة الغازية غير الضرورية، ثم حماية نظافة اليدين بالوسائل المتاحة.' },
        { q: 'Who decides reuse of items?', qAr: 'من يقرر إعادة استخدام المواد؟', a: 'Policy, not individual convenience.', aAr: 'السياسة لا الراحة الفردية.' },
      ],
    },
  },
  'NV-L18-006': {
    caseStudy: {
      patient: 'A patient declines examination by a male nurse and wants her husband present for decisions. A colleague mutters a stereotype about her background within earshot of the bay.',
      patientAr: 'ترفض مريضة فحص ممرض ذكر وتريد حضور زوجها للقرارات. تتمتم زميلة بصورة نمطية عن خلفيتها على مسمع من العنبر.',
      vitals: [
        { label: 'Preference', labelAr: 'التفضيل', value: 'Female examiner, husband present' },
        { label: 'Risk', labelAr: 'الخطر', value: 'Stereotyping by staff' },
        { label: 'Approach', labelAr: 'المقاربة', value: 'Ask, do not assume' },
      ],
      reasoningEn: 'Culture includes family, religion, profession and generation, and shapes explanations of illness, decision-making and modesty. It must be explored per person and never assumed from nationality: asking discovers, stereotyping assumes. Professional interpreters, chaperones and same-gender staff offers support culturally safe care.',
      reasoningAr: 'الثقافة تشمل العائلة والدين والمهنة والجيل، وتشكّل تفسيرات المرض وصنع القرار والحشمة. ويجب استكشافها لكل شخص وعدم افتراضها أبداً من الجنسية: فالسؤال يكتشف والتنميط يفترض. والمترجمون المهنيون والمرافقون وعروض طاقم من الجنس نفسه تدعم رعاية آمنة ثقافياً.',
      steps: [
        { en: 'Ask permission, offer a chaperone and same-gender staff where possible.', ar: 'اطلب الإذن واعرض مرافقة وطاقماً من الجنس نفسه حيث أمكن.' },
        { en: 'Ask about home management, decision makers and belief conflicts respectfully.', ar: 'اسأل عن التدبير المنزلي وصناع القرار وتعارضات المعتقد باحترام.' },
        { en: 'Use a professional interpreter for language needs, not family members.', ar: 'استخدم مترجماً مهنياً لاحتياجات اللغة لا أفراد العائلة.' },
        { en: 'Challenge the stereotype calmly and refocus the team on this patient preferences.', ar: 'تحدَّ الصورة النمطية بهدوء وأعد تركيز الفريق على تفضيلات هذه المريضة.' },
        { en: 'Document preferences so every shift honours them without re-asking badly.', ar: 'وثّق التفضيلات حتى تحترمها كل وردية دون إعادة سؤال سيئة.' },
      ],
      mistakes: [
        { en: 'Assuming beliefs and practices from nationality or appearance.', ar: 'افتراض المعتقدات والممارسات من الجنسية أو المظهر.' },
        { en: 'Using children or family to interpret sensitive information.', ar: 'استخدام الأطفال أو العائلة لترجمة معلومات حساسة.' },
        { en: 'Treating modesty or family decision-making as obstruction rather than preference.', ar: 'اعتبار الحشمة أو صنع قرار العائلة عائقاً بدل تفضيل.' },
      ],
      escalate: [
        { en: 'Preferences cannot be met and care is urgent: involve senior staff to negotiate safely.', ar: 'التفضيلات لا يمكن تلبيتها والرعاية عاجلة: أشرك طاقماً أقدم للتفاوض بأمان.' },
        { en: 'Discriminatory behaviour by staff recurs: escalate through management.', ar: 'سلوك تمييزي من الطاقم يتكرر: صعّد عبر الإدارة.' },
        { en: 'The patient own wishes differ from family statements: create private space to hear her.', ar: 'رغبات المريضة نفسها تختلف عن أقوال العائلة: اخلق مكاناً خاصاً لسماعها.' },
      ],
      selfCheck: [
        { q: 'Asking versus stereotyping: what is the difference?', qAr: 'السؤال مقابل التنميط: ما الفرق؟', a: 'Asking discovers this person preferences; stereotyping assumes them from group labels.', aAr: 'السؤال يكتشف تفضيلات هذا الشخص؛ والتنميط يفترضها من تسميات جماعية.' },
        { q: 'What does culture include beyond nationality?', qAr: 'ماذا تشمل الثقافة غير الجنسية؟', a: 'Family, religion, profession and generation, among other influences.', aAr: 'العائلة والدين والمهنة والجيل، بين مؤثرات أخرى.' },
      ],
    },
  },
  'NV-L18-007': {
    caseStudy: {
      patient: 'Two patients receive the same discharge plan. One has a car, paid leave and a pharmacy nearby; the other relies on buses, shift work and a food bank. Only one plan actually works.',
      patientAr: 'يتلقى مريضان خطة الخروج نفسها. أحدهما لديه سيارة وإجازة مدفوعة وصيدلية قريبة؛ والآخر يعتمد على الحافلات وعمل الورديات وبنك طعام. خطة واحدة فقط تعمل فعلاً.',
      vitals: [
        { label: 'Plan', labelAr: 'الخطة', value: 'Identical for both patients' },
        { label: 'Determinants', labelAr: 'المحددات', value: 'Income, transport, food, housing' },
        { label: 'Principle', labelAr: 'المبدأ', value: 'Equity, not only equality' },
      ],
      reasoningEn: 'Equality gives the same; equity gives what each needs, because identical plans produce different outcomes under unequal conditions. Income, housing, food and transport shape outcomes, screening for them is nursing assessment, and they change which plan is realistic to agree. Equity is a clinical requirement, not a preference.',
      reasoningAr: 'المساواة تعطي الشيء نفسه؛ والإنصاف يعطي ما يحتاجه كل شخص، لأن الخطط المتماثلة تنتج نتائج مختلفة تحت ظروف غير متكافئة. والدخل والسكن والطعام والنقل تشكّل النتائج، والفحص عنها تقييم تمريضي، وتغيّر الخطة الواقعية للاتفاق. والإنصاف متطلب سريري لا تفضيل.',
      steps: [
        { en: 'Screen for income, housing, food and transport barriers as part of assessment.', ar: 'افحص عوائق الدخل والسكن والطعام والنقل كجزء من التقييم.' },
        { en: 'Adapt the plan: appointment timing, medicine supply route, follow-up method.', ar: 'كيّف الخطة: توقيت الموعد وطريق إمداد الدواء وطريقة المتابعة.' },
        { en: 'Connect to social support, pharmacy delivery or community services where available.', ar: 'صل بدعم اجتماعي أو توصيل صيدلية أو خدمات مجتمع حيث تتاح.' },
        { en: 'Check your own bias in how effort and credibility are judged.', ar: 'افحص تحيزك في كيفية الحكم على الجهد والمصداقية.' },
        { en: 'Document barriers and adaptations so the team sustains them.', ar: 'وثّق العوائق والتكييفات حتى يحافظ عليها الفريق.' },
      ],
      mistakes: [
        { en: 'Calling identical treatment fair when conditions are unequal.', ar: 'تسمية المعاملة المتماثلة عادلة بينما الظروف غير متكافئة.' },
        { en: 'Labelling the patient non-compliant when the plan was impossible.', ar: 'وصف المريض بعدم الالتزام بينما كانت الخطة مستحيلة.' },
        { en: 'Advocating in ways that breach professional boundaries or confidentiality.', ar: 'المناصرة بطرق تخرق الحدود المهنية أو السرية.' },
      ],
      escalate: [
        { en: 'No food, housing or medicine access tonight: escalate to social work urgently.', ar: 'لا طعام أو سكن أو وصول لدواء الليلة: صعّد إلى الخدمة الاجتماعية عاجلاً.' },
        { en: 'Systematic barriers affect many patients: raise data through governance.', ar: 'عوائق منهجية تؤثر في مرضى كثيرين: ارفع البيانات عبر الحوكمة.' },
        { en: 'Bias in the encounter is harming care: involve senior staff.', ar: 'التحيز في اللقاء يضر الرعاية: أشرك طاقماً أقدم.' },
      ],
      selfCheck: [
        { q: 'Equality versus equity?', qAr: 'المساواة مقابل الإنصاف؟', a: 'Equality gives everyone the same; equity gives each what they need for a fair outcome.', aAr: 'المساواة تعطي الجميع الشيء نفسه؛ والإنصاف يعطي كل شخص ما يحتاجه لنتيجة عادلة.' },
        { q: 'Why screen social determinants at the bedside?', qAr: 'لماذا نفحص المحددات الاجتماعية عند السرير؟', a: 'They shape outcomes and decide which plan is realistic to agree.', aAr: 'لأنها تشكّل النتائج وتقرر الخطة الواقعية للاتفاق.' },
      ],
    },
  },
  'NV-L18-008': {
    caseStudy: {
      patient: 'A newly arrived asylum seeker attends clinic with interrupted diabetes treatment, no records, limited shared language and visible anxiety when asked about the journey.',
      patientAr: 'يحضر طالب لجوء وصل حديثاً عيادة بعلاج سكري منقطع، دون سجلات، ولغة مشتركة محدودة وقلق ظاهر عند سؤاله عن الرحلة.',
      vitals: [
        { label: 'Status', labelAr: 'الحالة', value: 'Asylum seeker, entitlements to confirm' },
        { label: 'Clinical need', labelAr: 'الحاجة السريرية', value: 'Interrupted chronic treatment' },
        { label: 'Approach', labelAr: 'المقاربة', value: 'Trauma-informed, interpreter-led' },
      ],
      reasoningEn: 'Refugee, asylum seeker, migrant and displaced statuses carry different entitlements, but practical situation matters more than the label. Untreated chronic disease after interrupted care is common; consider tuberculosis, anaemia, parasites and pregnancy even if examination is normal, and restarting interrupted treatment prevents the worst outcomes.',
      reasoningAr: 'حالات اللاجئ وطالب اللجوء والمهاجر والنازح تحمل استحقاقات مختلفة، لكن الوضع العملي يهم أكثر من التسمية. والمرض المزمن غير المعالج بعد رعاية منقطعة شائع؛ وفكّر في السل وفقر الدم والطفيليات والحمل حتى لو كان الفحص طبيعياً، وإعادة بدء العلاج المنقطع تمنع أسوأ النتائج.',
      steps: [
        { en: 'Book a professional interpreter and explain confidentiality and entitlements.', ar: 'احجز مترجماً مهنياً واشرح السرية والاستحقاقات.' },
        { en: 'Ask about the journey only as far as it changes care.', ar: 'اسأل عن الرحلة فقط بقدر ما تغيّر الرعاية.' },
        { en: 'Reconstruct treatment history and restart interrupted therapy safely with prescriber input.', ar: 'أعد بناء تاريخ العلاج وأعد بدء العلاج المنقطع بأمان بمدخل الواصف.' },
        { en: 'Screen and refer for tuberculosis, anaemia, parasites, pregnancy and vaccination gaps per policy.', ar: 'افحص وأحل للسل وفقر الدم والطفيليات والحمل وفجوات التطعيم وفق السياسة.' },
        { en: 'Connect to registration, pharmacy access and community support organisations.', ar: 'صل بالتسجيل ووصول الصيدلية ومنظمات دعم المجتمع.' },
      ],
      mistakes: [
        { en: 'Pressing for trauma details that do not change today care.', ar: 'الضغط لتفاصيل صدمة لا تغيّر رعاية اليوم.' },
        { en: 'Using family or other patients to interpret sensitive history.', ar: 'استخدام العائلة أو مرضى آخرين لترجمة تاريخ حساس.' },
        { en: 'Assuming normal examination excludes tuberculosis, anaemia or pregnancy.', ar: 'افتراض أن الفحص الطبيعي يستبعد السل أو فقر الدم أو الحمل.' },
      ],
      escalate: [
        { en: 'Symptoms suggest tuberculosis or acute illness: escalate and apply infection control.', ar: 'الأعراض تشير إلى سل أو مرض حاد: صعّد وطبّق مكافحة العدوى.' },
        { en: 'No entitlement route to essential medicines: escalate through management and charities.', ar: 'لا طريق استحقاق لأدوية أساسية: صعّد عبر الإدارة والجمعيات الخيرية.' },
        { en: 'Safeguarding or exploitation concerns: follow safeguarding pathways.', ar: 'مخاوف حماية أو استغلال: اتبع طرق الحماية.' },
      ],
      selfCheck: [
        { q: 'How much journey history should you seek?', qAr: 'كم من تاريخ الرحلة يجب أن تطلب؟', a: 'Only as far as it changes care; practical situation matters more than the label.', aAr: 'فقط بقدر ما تغيّر الرعاية؛ فالوضع العملي يهم أكثر من التسمية.' },
        { q: 'What should be considered even with normal examination?', qAr: 'ما الذي يجب التفكير فيه حتى مع فحص طبيعي؟', a: 'Tuberculosis, anaemia, parasites and pregnancy, plus interrupted chronic treatment.', aAr: 'السل وفقر الدم والطفيليات والحمل، إضافة إلى علاج مزمن منقطع.' },
      ],
    },
  },
  'NV-L18-009': {
    caseStudy: {
      patient: 'After an earthquake, a nurse works in a field clinic where casualties arrive faster than beds. A lightly injured official demands priority while a quiet child shows signs of internal bleeding.',
      patientAr: 'بعد زلزال، تعمل ممرضة في عيادة ميدانية يصل فيها المصابون أسرع من الأسرة. يطالب مسؤول مصاب بخفة بالأولوية بينما يُظهر طفل هادئ علامات نزيف داخلي.',
      vitals: [
        { label: 'Child', labelAr: 'الطفل', value: 'Pale, fast pulse, quiet' },
        { label: 'Official', labelAr: 'المسؤول', value: 'Minor injury, demanding priority' },
        { label: 'System', labelAr: 'النظام', value: 'Recognised triage, recorded decisions' },
      ],
      reasoningEn: 'Humanitarian principles come before procedures: humanity, impartiality, neutrality and independence. Impartiality means care by need alone, neutrality protects access and staff safety, and triage sorts by urgency and available resources, not arrival order or status, aiming at the greatest good for the greatest number.',
      reasoningAr: 'المبادئ الإنسانية تأتي قبل الإجراءات: الإنسانية وعدم التحيز والحياد والاستقلال. وعدم التحيز يعني رعاية بالحاجة وحدها، والحياد يحمي الوصول وسلامة الطاقم، والفرز يرتّب بالإلحاح والموارد المتاحة لا ترتيب الوصول أو المكانة، مستهدفاً أكبر خير لأكبر عدد.',
      steps: [
        { en: 'Triage by urgency and resources using the recognised system, recording decisions.', ar: 'افرز بالإلحاح والموارد مستخدماً النظام المعترف به، مع تسجيل القرارات.' },
        { en: 'Treat the child first by need; explain the system calmly to the official.', ar: 'عالج الطفل أولاً بالحاجة؛ واشرح النظام بهدوء للمسؤول.' },
        { en: 'Check scene safety for yourself and the team before entering damaged areas.', ar: 'افحص سلامة الموقع لك وللفريق قبل دخول مناطق متضررة.' },
        { en: 'Re-triage as resources and conditions change through the first hours and days.', ar: 'أعد الفرز مع تغير الموارد والظروف عبر الساعات والأيام الأولى.' },
        { en: 'Protect neutrality: care for all sides by need alone.', ar: 'احمِ الحياد: رعاية لجميع الأطراف بالحاجة وحدها.' },
      ],
      mistakes: [
        { en: 'Treating by status, payment or arrival order instead of need.', ar: 'العلاج بالمكانة أو الدفع أو ترتيب الوصول بدل الحاجة.' },
        { en: 'Entering an unsafe scene and becoming another casualty.', ar: 'دخول موقع غير آمن وتصبح مصاباً آخر.' },
        { en: 'Making unrecorded triage decisions that cannot be reviewed.', ar: 'اتخاذ قرارات فرز غير مسجلة لا يمكن مراجعتها.' },
      ],
      escalate: [
        { en: 'Casualties overwhelm capacity: escalate for mutual aid and evacuation support.', ar: 'المصابون يطغون على القدرة: صعّد لعون متبادل ودعم إخلاء.' },
        { en: 'Threats to staff or neutrality: withdraw to safety and notify coordination.', ar: 'تهديدات للطاقم أو الحياد: انسحب للأمان وأخطر التنسيق.' },
        { en: 'The child deteriorates: escalate to surgical or critical care route immediately.', ar: 'الطفل يتدهور: صعّد إلى طريق الجراحة أو الرعاية الحرجة فوراً.' },
      ],
      selfCheck: [
        { q: 'What does impartiality require in triage?', qAr: 'ماذا يتطلب عدم التحيز في الفرز؟', a: 'Care ordered by need alone, not status, side or arrival order.', aAr: 'رعاية مرتبة بالحاجة وحدها لا المكانة أو الطرف أو ترتيب الوصول.' },
        { q: 'Why protect neutrality?', qAr: 'لماذا نحمي الحياد؟', a: 'It protects access to casualties and staff safety.', aAr: 'لأنه يحمي الوصول إلى المصابين وسلامة الطاقم.' },
      ],
    },
  },
  'NV-L18-010': {
    caseStudy: {
      patient: 'A ward introduces an AI deterioration score and a patient receives a genomic result affecting drug choice. The score is high, but the patient looks well and asks who else will see the genetic result.',
      patientAr: 'يقدّم قسم درجة تدهور بالذكاء الاصطناعي ويتلقى مريض نتيجة جينومية تؤثر في اختيار الدواء. الدرجة عالية، لكن المريض يبدو جيداً ويسأل من آخر سيرى النتيجة الجينية.',
      vitals: [
        { label: 'AI score', labelAr: 'درجة الذكاء الاصطناعي', value: 'High, patient looks well' },
        { label: 'Genomic result', labelAr: 'النتيجة الجينومية', value: 'Affects drug response' },
        { label: 'Patient concern', labelAr: 'قلق المريض', value: 'Who sees genetic data' },
      ],
      reasoningEn: 'Algorithms detect patterns but do not understand context, inherit bias from training data and may not transfer between sites; the nurse remains interpreter of the score. Genomics already guides oncology, drug response and carrier screening, and nursing work is explanation, consent, data protection and family implications, since genetic data is uniquely identifiable.',
      reasoningAr: 'الخوارزميات تكشف أنماطاً لكنها لا تفهم السياق، وترث تحيزاً من بيانات التدريب وقد لا تنتقل بين المواقع؛ وتبقى الممرضة مفسرة الدرجة. والجينوميات توجّه أصلاً الأورام واستجابة الدواء وفحص الحاملين، وعمل التمريض هو الشرح والموافقة وحماية البيانات وآثار العائلة، لأن البيانات الجينية قابلة للتعريف بشكل فريد.',
      steps: [
        { en: 'Assess the patient yourself and reconcile the score with bedside findings.', ar: 'قيّم المريض بنفسك وطابق الدرجة مع نتائج السرير.' },
        { en: 'Check data quality feeding the score: missing or wrong inputs mislead it.', ar: 'افحص جودة البيانات المغذية للدرجة: فالمدخلات المفقودة أو الخاطئة تضللها.' },
        { en: 'Explain the genomic result, consent choices and family implications in plain language.', ar: 'اشرح النتيجة الجينومية وخيارات الموافقة وآثار العائلة بلغة بسيطة.' },
        { en: 'Protect genetic data with the highest confidentiality and need-to-know access.', ar: 'احمِ البيانات الجينية بأعلى سرية ووصول الحاجة للمعرفة.' },
        { en: 'Document interpretation, discussion and escalation decisions.', ar: 'وثّق التفسير والنقاش وقرارات التصعيد.' },
      ],
      mistakes: [
        { en: 'Obeying or dismissing the score without bedside assessment.', ar: 'طاعة الدرجة أو رفضها دون تقييم عند السرير.' },
        { en: 'Sharing genetic results widely because they are interesting.', ar: 'مشاركة النتائج الجينية على نطاق واسع لأنها مثيرة للاهتمام.' },
        { en: 'Letting precision targeting narrow care away from the whole person.', ar: 'ترك الاستهداف الدقيق يضيّق الرعاية بعيداً عن الشخص الكلي.' },
      ],
      escalate: [
        { en: 'Assessment suggests deterioration despite debate about the score: escalate clinically.', ar: 'التقييم يشير إلى تدهور رغم جدل الدرجة: صعّد سريرياً.' },
        { en: 'Genomic result needs specialist counselling: refer to genetics services.', ar: 'النتيجة الجينومية تحتاج استشارة متخصصة: أحل إلى خدمات الجينات.' },
        { en: 'The score performs poorly for a patient group: report bias through governance.', ar: 'الدرجة تؤدي ضعيفاً لمجموعة مرضى: أبلغ عن التحيز عبر الحوكمة.' },
      ],
      selfCheck: [
        { q: 'Who interprets the AI score?', qAr: 'من يفسر درجة الذكاء الاصطناعي؟', a: 'The nurse, integrating pattern output with patient context the algorithm cannot understand.', aAr: 'الممرضة، بدمج مخرجات النمط مع سياق المريض الذي لا تستطيع الخوارزمية فهمه.' },
        { q: 'Why does genetic data need highest confidentiality?', qAr: 'لماذا تحتاج البيانات الجينية أعلى سرية؟', a: 'It is uniquely identifiable and carries family implications.', aAr: 'لأنها قابلة للتعريف بشكل فريد وتحمل آثاراً للعائلة.' },
      ],
    },
  },
  'NV-L18-011': {
    caseStudy: {
      patient: 'A patient observations chart shows a normal saturation, but the nurse notices faster breathing, new confusion and a family saying he is not himself today.',
      patientAr: 'يُظهر مخطط ملاحظات مريض تشبعاً طبيعياً، لكن الممرضة تلاحظ تنفساً أسرع وتشوشاً جديداً وعائلة تقول إنه ليس نفسه اليوم.',
      vitals: [
        { label: 'Respiratory rate', labelAr: 'معدل التنفس', value: '26/min, counted a full minute' },
        { label: 'Oxygen saturation', labelAr: 'تشبع الأكسجين', value: '95% on air' },
        { label: 'Change', labelAr: 'التغيير', value: 'New confusion, family concerned' },
      ],
      reasoningEn: 'Technique errors change the number, so cuff size, probe site and cold hands matter, and respirations are counted for a full minute without warning the patient. Trends against baseline matter more than single values, and asking what is different today catches change people notice before numbers do.',
      reasoningAr: 'أخطاء التقنية تغيّر الرقم، لذا يهم حجم الكفة وموقع المسبار واليدان الباردتان، ويُعدّ التنفس دقيقة كاملة دون تحذير المريض. والاتجاهات مقابل خط الأساس تهم أكثر من القيم المفردة، وسؤال ما المختلف اليوم يلتقط تغييراً يلاحظه الناس قبل الأرقام.',
      steps: [
        { en: 'Repeat observations with correct technique and compare with the patient baseline.', ar: 'كرر الملاحظات بتقنية صحيحة وقارن مع خط أساس المريض.' },
        { en: 'Do a focused assessment: work of breathing, perfusion, pain and bowel function.', ar: 'أجرِ تقييماً مركزاً: جهد التنفس والتروية والألم ووظيفة الأمعاء.' },
        { en: 'Score early warning and escalate on trend plus family concern, not one value.', ar: 'احسب الإنذار المبكر وصعّد بناء على الاتجاه وقلق العائلة لا قيمة واحدة.' },
        { en: 'Keep the whole patient in view while following the presenting problem.', ar: 'أبقِ المريض الكلي في النظر أثناء متابعة المشكلة المقدمة.' },
        { en: 'Document and hand over observations with trend and actions taken.', ar: 'وثّق وسلّم الملاحظات مع الاتجاه والأفعال المتخذة.' },
      ],
      mistakes: [
        { en: 'Reassurance from one normal saturation while breathing and mentation worsen.', ar: 'الطمأنينة من تشبع طبيعي واحد بينما يزداد التنفس والإدراك سوءاً.' },
        { en: 'Estimating respiratory rate in a glance or warning the patient first.', ar: 'تقدير معدل التنفس بنظرة أو تحذير المريض أولاً.' },
        { en: 'Dismissing family concern because numbers look acceptable.', ar: 'رفض قلق العائلة لأن الأرقام تبدو مقبولة.' },
      ],
      escalate: [
        { en: 'Early warning score or trend crosses local escalation threshold: call for review now.', ar: 'درجة الإنذار المبكر أو الاتجاه يعبر عتبة التصعيد المحلية: اطلب مراجعة الآن.' },
        { en: 'New confusion with fast breathing: escalate as possible deterioration or sepsis.', ar: 'تشوش جديد مع تنفس سريع: صعّد كتدهور أو إنتان محتمل.' },
        { en: 'You cannot obtain reliable observations: escalate rather than chart guesses.', ar: 'لا تستطيع الحصول على ملاحظات موثوقة: صعّد بدل تسجيل تخمينات.' },
      ],
      selfCheck: [
        { q: 'How should respiratory rate be counted?', qAr: 'كيف يجب عدّ معدل التنفس؟', a: 'For a full minute, without warning the patient, with attention to technique.', aAr: 'لدقيقة كاملة دون تحذير المريض، مع انتباه للتقنية.' },
        { q: 'What matters more than a single value?', qAr: 'ما الذي يهم أكثر من قيمة مفردة؟', a: 'Trend against the patient own baseline, plus what is different today.', aAr: 'الاتجاه مقابل خط أساس المريض نفسه، إضافة إلى ما المختلف اليوم.' },
      ],
    },
  },
  'NV-L18-012': {
    caseStudy: {
      patient: 'During a busy round, two look-alike vials sit side by side and the calculated dose looks unusually large. A colleague says just give it, the doctor wrote it.',
      patientAr: 'أثناء جولة مزدحمة، قارورتان متشابهتان جنباً إلى جنب والجرعة المحسوبة تبدو كبيرة بشكل غير معتاد. تقول زميلة أعطِها فقط، الطبيب كتبها.',
      vitals: [
        { label: 'Hazard', labelAr: 'الخطر', value: 'Look-alike vials, large-looking dose' },
        { label: 'Pressure', labelAr: 'الضغط', value: 'Busy round, colleague urging speed' },
        { label: 'Rule', labelAr: 'القاعدة', value: 'A dose that looks wrong may be wrong' },
      ],
      reasoningEn: 'The rights of administration are targeted error checks, not a ritual: two identifiers, never room or bed number, one patient at a time without interruptions, immediate labelling, and a second checker for high-risk medicines and uncertain calculations. Concentration, expiry and look-alike vials are known hazards.',
      reasoningAr: 'حقوق الإعطاء فحوص خطأ مستهدفة لا طقس: معرفان أبداً رقم غرفة أو سرير، ومريض واحد في كل مرة دون مقاطعات، وتوسيم فوري، وفاحص ثانٍ للأدوية عالية الخطورة والحسابات غير المؤكدة. والتركيز والانتهاء والقارورات المتشابهة مخاطر معروفة.',
      steps: [
        { en: 'Stop the round for this medicine and verify the prescription and calculation.', ar: 'أوقف الجولة لهذا الدواء وتحقق من الوصفة والحساب.' },
        { en: 'Check concentration, expiry and vial identity against the order.', ar: 'افحص التركيز والانتهاء وهوية القارورة مقابل الأمر.' },
        { en: 'Use a second checker for this high-risk or uncertain calculation.', ar: 'استخدم فاحصاً ثانياً لهذا الحساب عالي الخطورة أو غير المؤكد.' },
        { en: 'Confirm two patient identifiers at the bedside before giving.', ar: 'أكّد معرفي المريض عند السرير قبل الإعطاء.' },
        { en: 'Label immediately and document administration and response.', ar: 'وسّم فوراً ووثّق الإعطاء والاستجابة.' },
      ],
      mistakes: [
        { en: 'Giving a dose that looks wrong because a prescriber wrote it.', ar: 'إعطاء جرعة تبدو خاطئة لأن واصفاً كتبها.' },
        { en: 'Preparing medicines for several patients at once amid interruptions.', ar: 'تحضير أدوية لمرضى عدة دفعة واحدة وسط مقاطعات.' },
        { en: 'Identifying the patient by bed number.', ar: 'تعريف المريض برقم السرير.' },
      ],
      escalate: [
        { en: 'The prescription still looks unsafe after checks: contact prescriber and pharmacist before giving.', ar: 'الوصفة ما تزال تبدو غير آمنة بعد الفحوص: اتصل بالواصف والصيدلي قبل الإعطاء.' },
        { en: 'An error or near miss occurs: disclose, monitor the patient and report honestly.', ar: 'يحدث خطأ أو كاد يحدث: افصح وراقب المريض وأبلغ بصدق.' },
        { en: 'Look-alike storage keeps causing near misses: escalate to medication safety.', ar: 'تخزين المتشابهات يستمر في التسبب بكاد يحدث: صعّد إلى سلامة الأدوية.' },
      ],
      selfCheck: [
        { q: 'How should patients be identified for medicines?', qAr: 'كيف يجب تعريف المرضى للأدوية؟', a: 'With two patient identifiers, never a room or bed number.', aAr: 'بمعرفي مريض، أبداً رقم غرفة أو سرير.' },
        { q: 'When is a second checker required?', qAr: 'متى يلزم فاحص ثانٍ؟', a: 'For high-risk medicines and uncertain calculations.', aAr: 'للأدوية عالية الخطورة والحسابات غير المؤكدة.' },
      ],
    },
  },
  'NV-L18-013': {
    caseStudy: {
      patient: 'A leg ulcer chart says dressing changed, wound fine for a week. Today the dressing is soaked, odour is strong, pain has increased and the edge looks inflamed.',
      patientAr: 'يقول مخطط قرحة ساق غُيّرت الضمادة والجرح جيد منذ أسبوع. اليوم الضمادة مشبعة والرائحة قوية والألم ازداد والحافة تبدو ملتهبة.',
      vitals: [
        { label: 'Exudate', labelAr: 'النضح', value: 'Dressing soaked through' },
        { label: 'Pain', labelAr: 'الألم', value: 'Increased from baseline' },
        { label: 'Edge and odour', labelAr: 'الحافة والرائحة', value: 'Inflamed edge, strong odour' },
      ],
      reasoningEn: 'A wound must be described so others can see it: site, size in centimetres, depth, bed tissue, exudate, odour, edge and pain, in consistent terms so trends are visible. Moist, not wet, beds heal faster; dressing class matches exudate and tissue, and antimicrobial dressings are time-limited, not routine.',
      reasoningAr: 'يجب وصف الجرح حتى يراه الآخرون: الموقع والحجم بالسنتيمترات والعمق ونسيج القاع والنضح والرائحة والحافة والألم، بمصطلحات متسقة حتى تظهر الاتجاهات. والقاع الرطب لا المبلل يشفى أسرع؛ وفئة الضمادة تطابق النضح والنسيج، والضمادات المضادة للميكروبات محدودة الوقت لا روتينية.',
      steps: [
        { en: 'Assess and record site, size, depth, tissue, exudate, odour, edge and pain.', ar: 'قيّم وسجّل الموقع والحجم والعمق والنسيج والنضح والرائحة والحافة والألم.' },
        { en: 'Compare with previous descriptions to judge deterioration objectively.', ar: 'قارن مع أوصاف سابقة للحكم على التدهور موضوعياً.' },
        { en: 'Choose dressing class for exudate level and tissue type, keeping the bed moist not wet.', ar: 'اختر فئة ضمادة لمستوى النضح ونوع النسيج، مع إبقاء القاع رطباً لا مبللاً.' },
        { en: 'Use aseptic technique, manage pain before the procedure, protect comfort and dignity.', ar: 'استخدم تقنية معقمة وعالج الألم قبل الإجراء واحمِ الراحة والكرامة.' },
        { en: 'Photograph only with consent and per policy; set review interval by exudate.', ar: 'صوّر فقط بالموافقة ووفق السياسة؛ وحدّد فترة المراجعة بالنضح.' },
      ],
      mistakes: [
        { en: 'Writing wound fine, which hides trend and deterioration.', ar: 'كتابة الجرح جيد، ما يخفي الاتجاه والتدهور.' },
        { en: 'Leaving an antimicrobial dressing on indefinitely as routine.', ar: 'ترك ضمادة مضادة للميكروبات إلى أجل غير مسمى كروتين.' },
        { en: 'Choosing dressing by habit rather than exudate and tissue.', ar: 'اختيار الضمادة بالعادة بدل النضح والنسيج.' },
      ],
      escalate: [
        { en: 'Spreading redness, fever or rising pain suggests infection: escalate for review.', ar: 'احمرار منتشر أو حمى أو ألم متصاعد يشير إلى عدوى: صعّد للمراجعة.' },
        { en: 'Exposed tendon, bone or rapid enlargement: refer to specialist tissue viability.', ar: 'وتر أو عظم مكشوف أو تضخم سريع: أحل إلى أخصائي حيوية الأنسجة.' },
        { en: 'Pain uncontrolled by prescribed analgesia: escalate pain management.', ar: 'ألم غير مضبوط بالمسكن الموصوف: صعّد إدارة الألم.' },
      ],
      selfCheck: [
        { q: 'What must a wound description include?', qAr: 'ماذا يجب أن يشمل وصف الجرح؟', a: 'Site, size in centimetres, depth, bed tissue, exudate, odour, edge and pain.', aAr: 'الموقع والحجم بالسنتيمترات والعمق ونسيج القاع والنضح والرائحة والحافة والألم.' },
        { q: 'Moist or wet: which heals faster?', qAr: 'رطب أم مبلل: أيهما يشفى أسرع؟', a: 'Moist, not wet; dressing choice matches exudate and tissue type.', aAr: 'الرطب لا المبلل؛ واختيار الضمادة يطابق النضح ونوع النسيج.' },
      ],
    },
  },
  'NV-L18-014': {
    caseStudy: {
      patient: 'A mobile patient with incontinence is requested for catheterisation to keep the bed dry overnight. She can reach a commode with help and has no retention.',
      patientAr: 'يُطلب قسطرة مريضة متحركة بسلس بول لإبقاء السرير جافاً ليلاً. تستطيع الوصول إلى كرسي مرحاض بمساعدة وليس لديها احتباس.',
      vitals: [
        { label: 'Indication claimed', labelAr: 'الداعي المدعى', value: 'Incontinence, dry bed' },
        { label: 'Mobility', labelAr: 'الحركة', value: 'Reaches commode with help' },
        { label: 'Retention', labelAr: 'الاحتباس', value: 'None' },
      ],
      reasoningEn: 'Catheter indications are retention, accurate output measurement, irrigation, selected surgery and wounds, not incontinence, convenience or immobility. Alternatives come first because each catheter day adds infection risk. If inserted, aseptic technique, smallest suitable gauge, stop at resistance, and inflate the balloon only after urine flows.',
      reasoningAr: 'دواعي القسطرة هي الاحتباس وقياس الإخراج الدقيق والغسل وجراحة وجروح مختارة، لا سلس البول أو الراحة أو عدم الحركة. والبدائل تأتي أولاً لأن كل يوم قسطرة يضيف خطر عدوى. وإن أُدخلت، فتقنية معقمة وأصغر مقاس مناسب وتوقف عند المقاومة ونفخ البالون فقط بعد تدفق البول.',
      steps: [
        { en: 'Challenge the indication and offer alternatives: commode plan, pads, timed toileting.', ar: 'تحدَّ الداعي واعرض بدائل: خطة كرسي مرحاض وفوط ومرحاض مجدول.' },
        { en: 'If a true indication exists, consent, privacy, aseptic technique and sterile single-use kit.', ar: 'إن وجد داعٍ حقيقي، فالموافقة والخصوصية والتقنية المعقمة وعدة معقمة أحادية الاستخدام.' },
        { en: 'Choose the smallest suitable gauge and stop at resistance; never force.', ar: 'اختر أصغر مقاس مناسب وتوقف عند المقاومة؛ لا تجبر أبداً.' },
        { en: 'Inflate the balloon only after urine flows, with the stated volume.', ar: 'انفخ البالون فقط بعد تدفق البول بالحجم المذكور.' },
        { en: 'Secure, keep drainage below bladder, document indication and review daily for removal.', ar: 'ثبّت وأبقِ التصريف أسفل المثانة ووثّق الداعي وراجع يومياً للإزالة.' },
      ],
      mistakes: [
        { en: 'Catheterising for incontinence or staff convenience.', ar: 'القسطرة لسلس البول أو راحة الطاقم.' },
        { en: 'Forcing past resistance or inflating the balloon before urine flows.', ar: 'الإجبار past المقاومة أو نفخ البالون قبل تدفق البول.' },
        { en: 'Leaving the catheter in without daily review of need.', ar: 'ترك القسطرة دون مراجعة يومية للحاجة.' },
      ],
      escalate: [
        { en: 'No urine drains, pain or bypassing with retention signs: escalate for review.', ar: 'لا بول يصرف أو ألم أو تسرب مع علامات احتباس: صعّد للمراجعة.' },
        { en: 'Fever, flank pain or cloudy offensive urine suggests infection: escalate.', ar: 'حمى أو ألم خاصرة أو بول عكر كريه يشير إلى عدوى: صعّد.' },
        { en: 'Trauma or bleeding on insertion: stop and seek senior help.', ar: 'صدمة أو نزيف عند الإدخال: توقف واطلب مساعدة أقدم.' },
      ],
      selfCheck: [
        { q: 'Name valid catheter indications.', qAr: 'اذكر دواعي قسطرة صحيحة.', a: 'Retention, accurate output measurement, irrigation, selected surgery and wounds.', aAr: 'الاحتباس وقياس الإخراج الدقيق والغسل وجراحة وجروح مختارة.' },
        { q: 'When is the balloon inflated?', qAr: 'متى يُنفخ البالون؟', a: 'Only after urine flows, with the stated volume.', aAr: 'فقط بعد تدفق البول بالحجم المذكور.' },
      ],
    },
  },
  'NV-L18-015': {
    caseStudy: {
      patient: 'A nurse prepares intravenous fluids. The cannula site is red and painful, the prescription rate is unclear, and a second attempt at a new site has just failed.',
      patientAr: 'تحضّر ممرضة سوائل وريدية. موقع القنية أحمر ومؤلم، ومعدل الوصفة غير واضح، ومحاولة ثانية في موقع جديد فشلت للتو.',
      vitals: [
        { label: 'Site', labelAr: 'الموقع', value: 'Red, painful cannula site' },
        { label: 'Prescription', labelAr: 'الوصفة', value: 'Rate unclear' },
        { label: 'Attempts', labelAr: 'المحاولات', value: 'Two failed at new site' },
      ],
      reasoningEn: 'Peripheral access suits short courses; central access is for vesicants, high osmolarity and long therapy. Confirm fluid, rate, additives and compatibility before starting, choose distal vein first, allow two attempts maximum before seeking help, then confirm patency, secure visibly and label date and time.',
      reasoningAr: 'الوصول المحيطي يناسب الدورات القصيرة؛ والوصول المركزي للمهيجات والأسمولية العالية والعلاج الطويل. أكّد السائل والمعدل والإضافات والتوافق قبل البدء، واختر وريداً بعيداً أولاً، واسمح بمحاولتين كحد أقصى قبل طلب المساعدة، ثم أكّد النفاذية وثبّت بشكل مرئي ووسّم التاريخ والوقت.',
      steps: [
        { en: 'Stop and clarify the prescription: fluid, rate, additives and compatibility.', ar: 'توقف ووضّح الوصفة: السائل والمعدل والإضافات والتوافق.' },
        { en: 'Assess the red painful site; remove and resite if phlebitis or infiltration is present.', ar: 'قيّم الموقع الأحمر المؤلم؛ أزل وأعد الموقع إن وجد التهاب وريد أو تسرب.' },
        { en: 'After two attempts, seek help rather than continuing to puncture.', ar: 'بعد محاولتين اطلب المساعدة بدل مواصلة الوخز.' },
        { en: 'Confirm patency, secure with a visible dressing and label date and time.', ar: 'أكّد النفاذية وثبّت بضمادة مرئية ووسّم التاريخ والوقت.' },
        { en: 'Monitor rate, site, fluid balance and overload signs through the infusion.', ar: 'راقب المعدل والموقع وتوازن السوائل وعلامات الحمل الزائد أثناء التسريب.' },
      ],
      mistakes: [
        { en: 'Starting fluids with an unclear rate or unchecked compatibility.', ar: 'بدء سوائل بمعدل غير واضح أو توافق غير مفحوص.' },
        { en: 'Repeated attempts beyond two without seeking help.', ar: 'محاولات متكررة أكثر من اثنتين دون طلب مساعدة.' },
        { en: 'Infusing through a red painful site because it still flushes.', ar: 'التسريب عبر موقع أحمر مؤلم لأنه ما يزال يغسل.' },
      ],
      escalate: [
        { en: 'Signs of fluid overload, breathlessness or crackles: stop or slow per protocol and escalate.', ar: 'علامات حمل سوائل زائد أو ضيق نفس أو خرخرة: أوقف أو أبطئ وفق البروتوكول وصعّد.' },
        { en: 'Verbal emergency orders given: document and confirm promptly in writing.', ar: 'أوامر طوارئ شفهية أُعطيت: وثّق وأكّد كتابة سريعاً.' },
        { en: 'No peripheral access in a deteriorating patient: escalate for senior or central access decision.', ar: 'لا وصول محيطي في مريض متدهور: صعّد لقرار وصول أقدم أو مركزي.' },
      ],
      selfCheck: [
        { q: 'How many cannulation attempts before seeking help?', qAr: 'كم محاولة قنية قبل طلب المساعدة؟', a: 'Two attempts maximum.', aAr: 'محاولتان كحد أقصى.' },
        { q: 'What must be confirmed before starting fluids?', qAr: 'ما الذي يجب تأكيده قبل بدء السوائل؟', a: 'Fluid, rate, additives and compatibility, plus a patent healthy site.', aAr: 'السائل والمعدل والإضافات والتوافق، إضافة إلى موقع سليم نافذ.' },
      ],
    },
  },
  'NV-L18-016': {
    caseStudy: {
      patient: 'A drowsy patient gurgles, cannot clear secretions and has stopped talking. A colleague reaches for an oropharyngeal airway while the patient still gags when suctioned.',
      patientAr: 'مريض نعسان يغرغر ولا يستطيع تصفية الإفرازات وتوقف عن الكلام. يمد زميل يده إلى مجرى هواء فموي بلعومي بينما ما يزال المريض يتقيأ عند الشفط.',
      vitals: [
        { label: 'Airway sounds', labelAr: 'أصوات مجرى الهواء', value: 'Gurgling, secretions present' },
        { label: 'Consciousness', labelAr: 'الوعي', value: 'Drowsy, stopped talking' },
        { label: 'Gag reflex', labelAr: 'منعكس التقيؤ', value: 'Present' },
      ],
      reasoningEn: 'Assess before acting: stridor, gurgling, silent chest and falling consciousness are red flags, and a patient who stops talking is deteriorating. Head tilt chin lift, jaw thrust if trauma is suspected, brief suction of visible material only, and oropharyngeal airway only without a gag reflex; never force an adjunct.',
      reasoningAr: 'قيّم قبل التصرف: فالصرير والغرغرة والصدر الصامت وانخفاض الوعي علامات خطر، والمريض الذي يتوقف عن الكلام يتدهور. وإمالة الرأس ورفع الذقن، ودفع الفك إن اشتبه بصدمة، وشفط قصير للمواد المرئية فقط، ومجرى هواء فموي بلعومي فقط دون منعكس تقيؤ؛ لا تجبر مساعداً أبداً.',
      steps: [
        { en: 'Call for help early while opening the airway with head tilt chin lift.', ar: 'اطلب المساعدة مبكراً أثناء فتح مجرى الهواء بإمالة الرأس ورفع الذقن.' },
        { en: 'Suction briefly and only what is visible; prolonged suction causes hypoxia.', ar: 'اشفط باختصار وما هو مرئي فقط؛ فالشفط المطول يسبب نقص أكسجين.' },
        { en: 'Do not insert an oropharyngeal airway while a gag reflex is present.', ar: 'لا تدخل مجرى هواء فموياً بلعومياً بينما منعكس التقيؤ موجود.' },
        { en: 'Give oxygen by the right device to the prescribed target range and reassess.', ar: 'أعطِ الأكسجين بالجهاز الصحيح إلى مجال الهدف الموصوف وأعد التقييم.' },
        { en: 'Reassess after every airway intervention and document response.', ar: 'أعد التقييم بعد كل تدخل مجرى هواء ووثّق الاستجابة.' },
      ],
      mistakes: [
        { en: 'Forcing an adjunct against a gag reflex, risking vomiting and aspiration.', ar: 'إجبار مساعد ضد منعكس تقيؤ، مخاطرة بالقيء والشفط.' },
        { en: 'Prolonged deep suction that worsens hypoxia.', ar: 'شفط عميق مطول يفاقم نقص الأكسجين.' },
        { en: 'Giving oxygen without a target or reassessment.', ar: 'إعطاء أكسجين دون هدف أو إعادة تقييم.' },
      ],
      escalate: [
        { en: 'Airway cannot be maintained or saturation falls: escalate to emergency airway help.', ar: 'لا يمكن الحفاظ على مجرى الهواء أو ينخفض التشبع: صعّد إلى مساعدة مجرى هواء طارئة.' },
        { en: 'Stridor or silent chest develops: treat as airway emergency.', ar: 'يتطور صرير أو صدر صامت: عامل كطارئة مجرى هواء.' },
        { en: 'Consciousness continues to fall: escalate to critical care outreach or arrest team as indicated.', ar: 'الوعي يستمر في الانخفاض: صعّد إلى تواصل الرعاية الحرجة أو فريق التوقف حسب الاستطباب.' },
      ],
      selfCheck: [
        { q: 'When may an oropharyngeal airway be used?', qAr: 'متى يمكن استخدام مجرى هواء فموي بلعومي؟', a: 'Only when the gag reflex is absent; never force an adjunct.', aAr: 'فقط عندما يغيب منعكس التقيؤ؛ لا تجبر مساعداً أبداً.' },
        { q: 'Name airway red flags.', qAr: 'اذكر علامات خطر مجرى الهواء.', a: 'Stridor, gurgling, silent chest, falling consciousness and stopping talking.', aAr: 'الصرير والغرغرة والصدر الصامت وانخفاض الوعي والتوقف عن الكلام.' },
      ],
    },
  },
  'NV-L18-017': {
    caseStudy: {
      patient: 'A nurse moves from a patient with diarrhoea to a clean dressing procedure. Her hands look clean, she wears a ring and nail polish, and she reaches for alcohol rub and gloves.',
      patientAr: 'تنتقل ممرضة من مريض بإسهال إلى إجراء ضمادة نظيف. يداها تبدوان نظيفتين، وترتدي خاتماً وطلاء أظافر، وتمد يدها إلى فرك الكحول والقفازات.',
      vitals: [
        { label: 'Previous task', labelAr: 'المهمة السابقة', value: 'Care of patient with diarrhoea' },
        { label: 'Next task', labelAr: 'المهمة التالية', value: 'Clean dressing procedure' },
        { label: 'Barriers', labelAr: 'العوائق', value: 'Ring, nail polish, wrong hand method' },
      ],
      reasoningEn: 'Standard precautions apply to every patient, with transmission-based precautions added on top, never instead. The five moments structure hand hygiene; bare below elbows, short nails, no polish or rings, and soap and water for visible soiling and spore formers, where alcohol rub is not enough.',
      reasoningAr: 'الاحتياطات القياسية تنطبق على كل مريض، مع احتياطات قائمة على الانتقال تُضاف فوقها أبداً بدلاً منها. واللحظات الخمس تنظّم نظافة اليدين؛ وعارٍ أسفل المرفقين وأظافر قصيرة ودون طلاء أو خواتم، وصابون وماء للاتساخ الظاهر ومكونات الأبواغ، حيث فرك الكحول لا يكفي.',
      steps: [
        { en: 'Remove ring, address nail polish policy, and be bare below the elbows.', ar: 'أزل الخاتم وعالج سياسة طلاء الأظافر وكن عارياً أسفل المرفقين.' },
        { en: 'Wash with soap and water after diarrhoea care and before the clean procedure.', ar: 'اغسل بالصابون والماء بعد رعاية الإسهال وقبل الإجراء النظيف.' },
        { en: 'Apply the five moments through the shift, not only when hands look dirty.', ar: 'طبّق اللحظات الخمس عبر الوردية لا عندما تبدو اليدان متسختين فقط.' },
        { en: 'Choose PPE by risk, don and doff in sequence without contaminating yourself.', ar: 'اختر معدات الحماية بالخطر وارتدِ واخلع بتسلسل دون تلويث نفسك.' },
        { en: 'Dispose of sharps and waste correctly and clean the environment as required.', ar: 'تخلص من الحادة والنفايات بشكل صحيح ونظّف البيئة حسب الحاجة.' },
      ],
      mistakes: [
        { en: 'Alcohol rub after spore-former risk where soap and water are required.', ar: 'فرك الكحول بعد خطر مكونات أبواغ حيث يلزم الصابون والماء.' },
        { en: 'Gloves as a substitute for hand hygiene between patients.', ar: 'القفازات بديلاً عن نظافة اليدين بين المرضى.' },
        { en: 'Airborne precautions without fit-tested mask and negative pressure where required.', ar: 'احتياطات هوائية دون قناع مختبر ملاءمة وضغط سلبي حيث يلزم.' },
      ],
      escalate: [
        { en: 'Suspected outbreak of diarrhoea on the unit: escalate to infection prevention.', ar: 'اشتباه فاشية إسهال في القسم: صعّد إلى الوقاية من العدوى.' },
        { en: 'PPE or isolation rooms unavailable for airborne risk: escalate before admission.', ar: 'معدات حماية أو غرف عزل غير متاحة لخطر هوائي: صعّد قبل الدخول.' },
        { en: 'Needlestick injury occurs: follow exposure protocol immediately.', ar: 'تحدث إصابة وخز إبرة: اتبع بروتوكول التعرض فوراً.' },
      ],
      selfCheck: [
        { q: 'When is soap and water required over alcohol rub?', qAr: 'متى يلزم الصابون والماء بدل فرك الكحول؟', a: 'For visible soiling and spore-forming organisms.', aAr: 'للاتساخ الظاهر والكائنات المكونة للأبواغ.' },
        { q: 'How do transmission-based precautions relate to standard ones?', qAr: 'كيف ترتبط الاحتياطات القائمة على الانتقال بالقياسية؟', a: 'They are added on top, never used instead of standard precautions.', aAr: 'تُضاف فوقها ولا تُستخدم أبداً بدل الاحتياطات القياسية.' },
      ],
    },
  },
  'NV-L18-018': {
    caseStudy: {
      patient: 'A dependent patient needs moving from bed to chair. One nurse starts to lift under the arms alone while the hoist stands in the corridor with a flat battery reported yesterday.',
      patientAr: 'يحتاج مريض معتمد النقل من السرير إلى كرسي. تبدأ ممرضة الرفع تحت الإبطين وحدها بينما تقف الرافعة في الممر ببطارية فارغة أُبلغ عنها أمس.',
      vitals: [
        { label: 'Patient', labelAr: 'المريض', value: 'Dependent, limited weight bearing' },
        { label: 'Equipment', labelAr: 'المعدات', value: 'Hoist battery flat, reported' },
        { label: 'Risk', labelAr: 'الخطر', value: 'Manual lift injury to both' },
      ],
      reasoningEn: 'Assess the person and the task first: weight-bearing ability, cooperation, attachments, environment, distance, staffing and equipment. Guessing assistance injures both parties. Load close, feet apart, straight back, bend hips and knees, never twist under load, and use the hoist for dependent adults.',
      reasoningAr: 'قيّم الشخص والمهمة أولاً: قدرة تحمل الوزن والتعاون والملحقات والبيئة والمسافة والتوظيف والمعدات. وتخمين المساعدة يصيب الطرفين. والحمل قريب والقدمان متباعدتان والظهر مستقيم وثني الوركين والركبتين، ولا تلتوِ أبداً تحت الحمل، واستخدم الرافعة للبالغين المعتمدين.',
      steps: [
        { en: 'Stop the manual lift and assess weight bearing, cooperation and attachments.', ar: 'أوقف الرفع اليدوي وقيّم تحمل الوزن والتعاون والملحقات.' },
        { en: 'Get a working hoist and enough staff; report the broken equipment formally.', ar: 'احصل على رافعة عاملة وطاقم كافٍ؛ وأبلغ عن المعدات المعطلة رسمياً.' },
        { en: 'Explain the move, protect dignity, privacy and skin during transfer.', ar: 'اشرح النقل واحمِ الكرامة والخصوصية والجلد أثناء النقل.' },
        { en: 'Apply safe principles: load close, stable base, no twisting under load.', ar: 'طبّق مبادئ آمنة: حمل قريب وقاعدة ثابتة ودون التواء تحت الحمل.' },
        { en: 'Reposition for pressure relief and reassess comfort and falls risk in the chair.', ar: 'أعد الوضع لتخفيف الضغط وأعد تقييم الراحة وخطر السقوط في الكرسي.' },
      ],
      mistakes: [
        { en: 'Lifting a dependent adult manually to save time.', ar: 'رفع بالغ معتمد يدوياً لتوفير الوقت.' },
        { en: 'Twisting under load instead of turning with the feet.', ar: 'الالتواء تحت الحمل بدل الدوران بالقدمين.' },
        { en: 'Guessing the level of assistance without assessment.', ar: 'تخمين مستوى المساعدة دون تقييم.' },
      ],
      escalate: [
        { en: 'No working hoist and the move is essential: escalate equipment failure to management.', ar: 'لا رافعة عاملة والنقل أساسي: صعّد فشل المعدات إلى الإدارة.' },
        { en: 'Patient pain, dizziness or line displacement during move: stop and assess.', ar: 'ألم مريض أو دوخة أو إزاحة خط أثناء النقل: توقف وقيّم.' },
        { en: 'Staff injury during handling: report and seek occupational health review.', ar: 'إصابة طاقم أثناء المناولة: أبلغ واطلب مراجعة صحة مهنية.' },
      ],
      selfCheck: [
        { q: 'What is assessed before moving a patient?', qAr: 'ما الذي يُقيَّم قبل نقل مريض؟', a: 'Weight bearing, cooperation, attachments, environment, distance, staffing and equipment.', aAr: 'تحمل الوزن والتعاون والملحقات والبيئة والمسافة والتوظيف والمعدات.' },
        { q: 'How should a dependent adult be moved?', qAr: 'كيف يجب نقل بالغ معتمد؟', a: 'With a hoist and assessed staffing, not a manual lift.', aAr: 'برافعة وتوظيف مقيّم لا رفع يدوي.' },
      ],
    },
  },
  'NV-L18-019': {
    caseStudy: {
      patient: 'A post-operative patient is subtly changed over hours: breathing faster, urine output falling, slightly muddled. Blood pressure is still acceptable and the family says he is not right.',
      patientAr: 'مريض بعد جراحة تغيّر بمهارة عبر ساعات: يتنفس أسرع وإخراج البول ينخفض ومشوش قليلاً. ضغط الدم ما يزال مقبولاً والعائلة تقول إنه ليس بخير.',
      vitals: [
        { label: 'Respiratory rate', labelAr: 'معدل التنفس', value: '26/min, up from 16' },
        { label: 'Blood pressure', labelAr: 'ضغط الدم', value: '118/70 mmHg' },
        { label: 'Urine output', labelAr: 'إخراج البول', value: 'Falling over 4 hours' },
      ],
      reasoningEn: 'Deterioration starts hours before arrest with subtle changes; respiratory rate is the most sensitive and most often missed observation, and patient or family concern is a valid trigger. ABCDE in order, treating each problem before moving on, call for help early, and judge perfusion by more than blood pressure.',
      reasoningAr: 'التدهور يبدأ قبل ساعات من التوقف بتغييرات خفية؛ ومعدل التنفس أكثر ملاحظة حساسية وأكثرها فواتاً، وقلق المريض أو العائلة محفز صحيح. وABCDE بالترتيب مع علاج كل مشكلة قبل الانتقال، وطلب المساعدة مبكراً، والحكم على التروية بأكثر من ضغط الدم.',
      steps: [
        { en: 'Call for help early, then work through ABCDE in order.', ar: 'اطلب المساعدة مبكراً ثم اعمل عبر ABCDE بالترتيب.' },
        { en: 'Assess airway, breathing rate and work, saturation and chest movement.', ar: 'قيّم مجرى الهواء ومعدل التنفس وجهده والتشبع وحركة الصدر.' },
        { en: 'Judge perfusion by pulse, capillary refill, mentation, urine and skin, not pressure alone.', ar: 'احكم على التروية بالنبض وإعادة ملء الشعيرات والإدراك والبول والجلد لا الضغط وحده.' },
        { en: 'Give oxygen to target, secure access, take bloods and review charts as directed.', ar: 'أعطِ الأكسجين إلى الهدف وثبّت الوصول وخذ دماً وراجع المخططات حسب التوجيه.' },
        { en: 'Reassess frequently and hand over trend, family concern and response.', ar: 'أعد التقييم مراراً وسلّم الاتجاه وقلق العائلة والاستجابة.' },
      ],
      mistakes: [
        { en: 'Waiting for blood pressure to fall before escalating.', ar: 'انتظار انخفاض ضغط الدم قبل التصعيد.' },
        { en: 'Estimating respiratory rate instead of counting it.', ar: 'تقدير معدل التنفس بدل عدّه.' },
        { en: 'Completing a long assessment before calling for help.', ar: 'إكمال تقييم طويل قبل طلب المساعدة.' },
      ],
      escalate: [
        { en: 'Early warning score rising or family concern persists: escalate to critical care outreach.', ar: 'درجة الإنذار المبكر ترتفع أو قلق العائلة يستمر: صعّد إلى تواصل الرعاية الحرجة.' },
        { en: 'Airway, breathing or circulation compromise at any point: emergency call.', ar: 'اختراق مجرى هواء أو تنفس أو دورة في أي نقطة: اتصال طوارئ.' },
        { en: 'Treatment limits are unclear: clarify escalation and resuscitation status with senior team.', ar: 'حدود العلاج غير واضحة: وضّح حالة التصعيد والإنعاش مع الفريق الأقدم.' },
      ],
      selfCheck: [
        { q: 'Which observation is most sensitive and most missed?', qAr: 'أي ملاحظة أكثر حساسية وأكثر فواتاً؟', a: 'Respiratory rate.', aAr: 'معدل التنفس.' },
        { q: 'Is family concern a valid escalation trigger?', qAr: 'هل قلق العائلة محفز تصعيد صحيح؟', a: 'Yes. People notice change before numbers do.', aAr: 'نعم. الناس يلاحظون التغيير قبل الأرقام.' },
      ],
    },
  },
  'NV-L18-020': {
    caseStudy: {
      patient: 'An older woman with diabetes reports epigastric discomfort, nausea and unusual fatigue rather than crushing chest pain. Her first ECG is normal and she wants to go home.',
      patientAr: 'تبلغ امرأة مسنة بالسكري عن انزعاج شرسوفي وغثيان وتعب غير معتاد بدل ألم صدر ساحق. تخطيط قلبها الأول طبيعي وتريد الذهاب إلى المنزل.',
      vitals: [
        { label: 'Symptoms', labelAr: 'الأعراض', value: 'Epigastric discomfort, nausea, fatigue' },
        { label: 'ECG', labelAr: 'تخطيط القلب', value: 'First tracing normal' },
        { label: 'Risk', labelAr: 'الخطر', value: 'Atypical ischaemic presentation' },
      ],
      reasoningEn: 'Central pressure with radiation and autonomic symptoms suggests ischaemia, but women, older adults and diabetics may present atypically, and a single normal ECG does not exclude acute coronary syndrome. Upright position, oxygen to target, monitoring, access, bloods, ECG within ten minutes and repeat with symptom change are the nursing essentials.',
      reasoningAr: 'الضغط المركزي مع انتشار وأعراض ذاتية يشير إلى إقفار، لكن النساء وكبار السن ومرضى السكري قد يقدمون بشكل غير نمطي، وتخطيط قلب طبيعي واحد لا يستبعد متلازمة الشريان التاجي الحادة. والوضع المنتصب والأكسجين إلى الهدف والمراقبة والوصول والدم وتخطيط خلال عشر دقائق وتكراره مع تغير الأعراض هي أساسيات التمريض.',
      steps: [
        { en: 'Keep her monitored, upright, with intravenous access and bloods taken.', ar: 'أبقها مراقبة منتصبة مع وصول وريدي ودم مأخوذ.' },
        { en: 'Ensure ECG within ten minutes of arrival and repeat if symptoms change.', ar: 'اضمن تخطيط قلب خلال عشر دقائق من الوصول وكرره إن تغيرت الأعراض.' },
        { en: 'Give oxygen only to target range and prescribed medicines after contraindication checks.', ar: 'أعطِ الأكسجين فقط إلى مجال الهدف والأدوية الموصوفة بعد فحوص موانع الاستعمال.' },
        { en: 'Check nitrate contraindications before giving any nitrate.', ar: 'افحص موانع النترات قبل إعطاء أي نترات.' },
        { en: 'Explain why staying for serial assessment matters despite a normal first ECG.', ar: 'اشرح لماذا يهم البقاء لتقييم متسلسل رغم تخطيط أول طبيعي.' },
      ],
      mistakes: [
        { en: 'Discharging on one normal ECG with ongoing suspicious symptoms.', ar: 'الخروج بناء على تخطيط طبيعي واحد مع أعراض مشبوهة مستمرة.' },
        { en: 'Expecting textbook crushing pain in every ischaemic patient.', ar: 'توقع ألم ساحق كتابي في كل مريض إقفاري.' },
        { en: 'Giving nitrate without checking contraindications and blood pressure.', ar: 'إعطاء نترات دون فحص موانع الاستعمال وضغط الدم.' },
      ],
      escalate: [
        { en: 'Pain worsens, ECG changes or instability develops: escalate immediately.', ar: 'الألم يزداد أو يتغير التخطيط أو يتطور عدم استقرار: صعّد فوراً.' },
        { en: 'Features suggest dangerous alternatives such as dissection or embolism: urgent senior review.', ar: 'السمات تشير إلى بدائل خطيرة مثل التسلخ أو الانصمام: مراجعة أقدم عاجلة.' },
        { en: 'The patient insists on leaving against advice: involve senior staff and document capacity discussion.', ar: 'المريضة تصر على المغادرة ضد النصيحة: أشرك طاقماً أقدم ووثّق نقاش الأهلية.' },
      ],
      selfCheck: [
        { q: 'Does a normal ECG exclude acute coronary syndrome?', qAr: 'هل يستبعد تخطيط طبيعي متلازمة الشريان التاجي الحادة؟', a: 'No. A single normal ECG does not exclude it; serial assessment is needed.', aAr: 'لا. تخطيط طبيعي واحد لا يستبعدها؛ والتقييم المتسلسل لازم.' },
        { q: 'Who may present atypically?', qAr: 'من قد يقدم بشكل غير نمطي؟', a: 'Women, older adults and people with diabetes, among others.', aAr: 'النساء وكبار السن ومرضى السكري، بين آخرين.' },
      ],
    },
  },
  'NV-L18-021': {
    caseStudy: {
      patient: 'A patient with asthma becomes suddenly quieter. Wheeze is barely audible, speech is single words, and saturation has not yet fallen far. A colleague says the wheeze improving means treatment works.',
      patientAr: 'يصبح مريض ربو أهدأ فجأة. الصفير بالكاد مسموع والكلام كلمات مفردة والتشبع لم ينخفض كثيراً بعد. تقول زميلة إن تحسن الصفير يعني أن العلاج يعمل.',
      vitals: [
        { label: 'Speech', labelAr: 'الكلام', value: 'Single words only' },
        { label: 'Chest', labelAr: 'الصدر', value: 'Near-silent, little wheeze' },
        { label: 'Work of breathing', labelAr: 'جهد التنفس', value: 'High, tiring' },
      ],
      reasoningEn: 'Classify before treating and assess severity, not just saturation: work of breathing and speech reveal severity better than saturation alone. A silent chest in asthma is deterioration, sudden onset suggests embolism, pneumothorax or aspiration, and drowsiness with flushing suggests rising carbon dioxide.',
      reasoningAr: 'صنّف قبل العلاج وقيّم الشدة لا التشبع فقط: فجهد التنفس والكلام يكشفان الشدة أفضل من التشبع وحده. والصدر الصامت في الربو تدهور، والبداية المفاجئة تشير إلى انصمام أو استرواح صدر أو شفط، والنعاس مع الاحمرار يشير إلى ارتفاع ثاني أكسيد الكربون.',
      steps: [
        { en: 'Sit the patient upright, call for help and assess ABCDE urgently.', ar: 'أجلس المريض منتصباً واطلب المساعدة وقيّم ABCDE عاجلاً.' },
        { en: 'Give oxygen to target and prescribed bronchodilator therapy without delay.', ar: 'أعطِ الأكسجين إلى الهدف وعلاج موسع قصبات موصوفاً دون تأخير.' },
        { en: 'Judge severity by speech, work of breathing, exhaustion and mentation.', ar: 'احكم على الشدة بالكلام وجهد التنفس والإنهاك والإدراك.' },
        { en: 'Monitor continuously and prepare for escalation to critical care.', ar: 'راقب باستمرار واستعد للتصعيد إلى الرعاية الحرجة.' },
        { en: 'Reassess after each intervention and document response.', ar: 'أعد التقييم بعد كل تدخل ووثّق الاستجابة.' },
      ],
      mistakes: [
        { en: 'Reading a quieter chest as improvement in severe asthma.', ar: 'قراءة صدر أهدأ كتحسن في ربو شديد.' },
        { en: 'Reassurance from saturation while speech and effort worsen.', ar: 'الطمأنينة من التشبع بينما يزداد الكلام والجهد سوءاً.' },
        { en: 'Sedating breathlessness without treating its cause.', ar: 'تهدئة ضيق النفس دون علاج سببه.' },
      ],
      escalate: [
        { en: 'Silent chest, exhaustion or drowsiness: emergency escalation now.', ar: 'صدر صامت أو إنهاك أو نعاس: تصعيد طارئ الآن.' },
        { en: 'Sudden breathlessness with chest pain: consider embolism or pneumothorax and escalate.', ar: 'ضيق نفس مفاجئ مع ألم صدر: فكّر في انصمام أو استرواح صدر وصعّد.' },
        { en: 'Orthopnoea and night breathlessness suggest cardiac cause: escalate for cardiac assessment.', ar: 'ضيق نفس عند الاستلقاء وليلي يشيران إلى سبب قلبي: صعّد لتقييم قلبي.' },
      ],
      selfCheck: [
        { q: 'What does a silent chest in asthma mean?', qAr: 'ماذا يعني صدر صامت في الربو؟', a: 'Deterioration: too little air movement to generate wheeze.', aAr: 'تدهور: حركة هواء قليلة جداً لتوليد صفير.' },
        { q: 'What reveals severity better than saturation?', qAr: 'ما الذي يكشف الشدة أفضل من التشبع؟', a: 'Work of breathing, speech, exhaustion and mentation.', aAr: 'جهد التنفس والكلام والإنهاك والإدراك.' },
      ],
    },
  },
  'NV-L18-022': {
    caseStudy: {
      patient: 'An older immunosuppressed patient with a urinary catheter is newly confused, mottled and passing little urine. Temperature is low rather than high, and staff debate whether infection is present.',
      patientAr: 'مريض مسن مثبط مناعة بقسطرة بولية مشوش حديثاً ومرقّش ويمرر بولاً قليلاً. الحرارة منخفضة لا عالية، والطاقم يتناقش ما إذا كانت عدوى موجودة.',
      vitals: [
        { label: 'Temperature', labelAr: 'الحرارة', value: '35.8 C, hypothermic' },
        { label: 'Mentation', labelAr: 'الإدراك', value: 'New confusion' },
        { label: 'Urine output', labelAr: 'إخراج البول', value: 'Oliguria, mottled skin' },
      ],
      reasoningEn: 'Sepsis is infection plus new organ dysfunction, not fever alone. Confusion, oliguria, mottling and rising lactate are early clues, and older or immunosuppressed patients may be hypothermic. The first hour needs lactate, cultures before antibiotics when possible, prompt broad-spectrum antibiotics and fluid resuscitation with reassessment.',
      reasoningAr: 'الإنتان عدوى إضافة إلى خلل أعضاء جديد لا حمى وحدها. والتشوش وقلة البول والترقش وارتفاع اللاكتات إشارات مبكرة، وكبار السن أو مثبطو المناعة قد يكونون منخفضي الحرارة. والساعة الأولى تحتاج لاكتات ومزارع قبل المضادات حيث أمكن ومضادات واسعة الطيف سريعة وإنعاش سوائل مع إعادة تقييم.',
      steps: [
        { en: 'Escalate immediately and start ABCDE with oxygen to target and access.', ar: 'صعّد فوراً وابدأ ABCDE مع أكسجين إلى الهدف ووصول.' },
        { en: 'Take lactate and cultures before antibiotics when this does not delay them.', ar: 'خذ اللاكتات والمزارع قبل المضادات عندما لا يؤخرها ذلك.' },
        { en: 'Ensure prompt prescribed broad-spectrum antibiotics are given and timed.', ar: 'اضمن إعطاء مضادات واسعة الطيف موصوفة سريعاً وتوقيتها.' },
        { en: 'Give fluid resuscitation for hypotension or raised lactate, then reassess.', ar: 'أعطِ إنعاش سوائل لانخفاض الضغط أو ارتفاع اللاكتات ثم أعد التقييم.' },
        { en: 'Monitor hourly urine output, fluid balance, mentation and perfusion.', ar: 'راقب إخراج البول كل ساعة وتوازن السوائل والإدراك والتروية.' },
      ],
      mistakes: [
        { en: 'Excluding sepsis because temperature is low or normal.', ar: 'استبعاد الإنتان لأن الحرارة منخفضة أو طبيعية.' },
        { en: 'Delaying antibiotics while awaiting every test result.', ar: 'تأخير المضادات أثناء انتظار كل نتيجة فحص.' },
        { en: 'Forgetting source control: the catheter may be the source.', ar: 'نسيان ضبط المصدر: فقد تكون القسطرة هي المصدر.' },
      ],
      escalate: [
        { en: 'Hypotension, rising lactate or worsening confusion: critical care escalation.', ar: 'انخفاض ضغط أو ارتفاع لاكتات أو تشوش متفاقم: تصعيد رعاية حرجة.' },
        { en: 'No improvement after first-hour measures: urgent senior review.', ar: 'لا تحسن بعد إجراءات الساعة الأولى: مراجعة أقدم عاجلة.' },
        { en: 'Source needs drainage or device removal: escalate to the responsible team.', ar: 'المصدر يحتاج تصريفاً أو إزالة جهاز: صعّد إلى الفريق المسؤول.' },
      ],
      selfCheck: [
        { q: 'What defines sepsis?', qAr: 'ما الذي يعرّف الإنتان؟', a: 'Infection plus new organ dysfunction, not fever alone.', aAr: 'عدوى إضافة إلى خلل أعضاء جديد لا حمى وحدها.' },
        { q: 'Name early clues beyond temperature.', qAr: 'اذكر إشارات مبكرة غير الحرارة.', a: 'Confusion, oliguria, mottling and rising lactate.', aAr: 'التشوش وقلة البول والترقش وارتفاع اللاكتات.' },
      ],
    },
  },
  'NV-L18-023': {
    caseStudy: {
      patient: 'A patient has severe abdominal pain out of proportion to a soft examination, then develops guarding, vomiting and a fast pulse with cool peripheries.',
      patientAr: 'لدى مريض ألم بطن شديد غير متناسب مع فحص لين، ثم يتطور شد عضلي وقيء ونبض سريع وأطراف باردة.',
      vitals: [
        { label: 'Pain', labelAr: 'الألم', value: 'Severe, out of proportion initially' },
        { label: 'Abdomen', labelAr: 'البطن', value: 'Guarding developing, vomiting' },
        { label: 'Perfusion', labelAr: 'التروية', value: 'Fast pulse, cool peripheries' },
      ],
      reasoningEn: 'Describe onset, site, migration, character and associated symptoms precisely. Pain out of proportion suggests ischaemic bowel; guarding, rigidity and rebound indicate peritonitis. Nil by mouth until reviewed, intravenous access, bloods and fluids, nasogastric tube for vomiting or distension, and prescribed analgesia, which does not obscure diagnosis.',
      reasoningAr: 'صف البداية والموقع والانتقال والطابع والأعراض المصاحبة بدقة. والألم غير المتناسب يشير إلى أمعاء إقفارية؛ والشد والصلابة والارتداد تشير إلى التهاب صفاق. ولا شيء بالفم حتى المراجعة، ووصول وريدي ودم وسوائل، وأنبوب أنفي معدي للقيء أو الانتفاخ، ومسكن موصوف لا يحجب التشخيص.',
      steps: [
        { en: 'Keep nil by mouth, secure access, take bloods and start prescribed fluids.', ar: 'أبقِ لا شيء بالفم وثبّت الوصول وخذ دماً وابدأ سوائل موصوفة.' },
        { en: 'Assess ABCDE and shock type: perfusion, pulse, pressure, mentation, urine.', ar: 'قيّم ABCDE ونوع الصدمة: التروية والنبض والضغط والإدراك والبول.' },
        { en: 'Give prescribed analgesia and antiemetic; reassess pain character and abdomen.', ar: 'أعطِ مسكناً ومضاد قيء موصوفين؛ وأعد تقييم طابع الألم والبطن.' },
        { en: 'Insert nasogastric tube if vomiting or distension, measuring aspirate.', ar: 'أدخل أنبوباً أنفياً معدياً إن وجد قيء أو انتفاخ، مع قياس الشفاطة.' },
        { en: 'Hand over precisely: onset, migration, signs, fluids, output and response.', ar: 'سلّم بدقة: البداية والانتقال والعلامات والسوائل والإخراج والاستجابة.' },
      ],
      mistakes: [
        { en: 'Withholding analgesia for fear of obscuring diagnosis.', ar: 'حجب المسكن خوفاً من حجب التشخيص.' },
        { en: 'Allowing oral intake before surgical review.', ar: 'السماح بتناول فموي قبل مراجعة جراحية.' },
        { en: 'Dismissing severe pain because the abdomen first felt soft.', ar: 'رفض ألم شديد لأن البطن بدا ليناً أولاً.' },
      ],
      escalate: [
        { en: 'Peritonitis signs or shock: urgent surgical and critical care escalation.', ar: 'علامات التهاب صفاق أو صدمة: تصعيد جراحي ورعاية حرجة عاجل.' },
        { en: 'Pain out of proportion persists: escalate ischaemic bowel concern explicitly.', ar: 'ألم غير متناسب يستمر: صعّد قلق الأمعاء الإقفارية صراحة.' },
        { en: 'Falling urine output or mentation: escalate resuscitation review.', ar: 'انخفاض إخراج البول أو الإدراك: صعّد مراجعة الإنعاش.' },
      ],
      selfCheck: [
        { q: 'What does pain out of proportion suggest?', qAr: 'إلى ماذا يشير ألم غير متناسب؟', a: 'Ischaemic bowel until proven otherwise.', aAr: 'أمعاء إقفارية حتى يثبت العكس.' },
        { q: 'Does analgesia obscure abdominal diagnosis?', qAr: 'هل يحجب المسكن تشخيص البطن؟', a: 'No. Prescribed analgesia is appropriate and does not obscure diagnosis.', aAr: 'لا. المسكن الموصوف مناسب ولا يحجب التشخيص.' },
      ],
    },
  },
  'NV-L18-024': {
    caseStudy: {
      patient: 'A man is found with facial droop, arm weakness and slurred speech. His wife last saw him well at breakfast. A colleague offers him a sip of water while glucose is checked.',
      patientAr: 'يُوجد رجل بتدلي وجه وضعف ذراع وكلام متلعثم. رأته زوجته آخر مرة بخير عند الإفطار. يعرض عليه زميل رشفة ماء أثناء فحص الجلوكوز.',
      vitals: [
        { label: 'Screen', labelAr: 'الفحص', value: 'Face, arm and speech positive' },
        { label: 'Last known well', labelAr: 'آخر معروف بخير', value: 'At breakfast, exact time needed' },
        { label: 'Glucose', labelAr: 'الجلوكوز', value: 'Being checked: mimic possible' },
      ],
      reasoningEn: 'Screen for facial droop, arm weakness and speech disturbance, establish exact time last known well, and check glucose because hypoglycaemia mimics stroke. ABCDE then rapid validated neurological assessment, nil by mouth until swallowing is assessed, avoid glucose fluids and aggressive blood pressure lowering unless directed.',
      reasoningAr: 'افحص تدلي الوجه وضعف الذراع واضطراب الكلام، وحدّد وقت آخر معروف بخير بالضبط، وافحص الجلوكوز لأن نقصه يحاكي السكتة. وABCDE ثم تقييم عصبي سريع معتمد، ولا شيء بالفم حتى تقييم البلع، وتجنب سوائل الجلوكوز وخفض ضغط الدم العدواني ما لم يوجَّه.',
      steps: [
        { en: 'Stop oral intake; nil by mouth until swallowing is assessed.', ar: 'أوقف التناول الفموي؛ لا شيء بالفم حتى تقييم البلع.' },
        { en: 'Activate the stroke pathway and record exact last-known-well time.', ar: 'فعّل مسار السكتة وسجّل وقت آخر معروف بخير بالضبط.' },
        { en: 'Check glucose immediately and treat hypoglycaemia per protocol if present.', ar: 'افحص الجلوكوز فوراً وعالج نقصه وفق البروتوكول إن وجد.' },
        { en: 'Complete ABCDE and a rapid validated neurological assessment.', ar: 'أكمل ABCDE وتقييماً عصبياً سريعاً معتمداً.' },
        { en: 'Prepare for imaging and thrombolysis or thrombectomy nursing as directed.', ar: 'استعد للتصوير وتمريض إذابة الجلطة أو استئصالها حسب التوجيه.' },
      ],
      mistakes: [
        { en: 'Offering water before swallow assessment, risking aspiration.', ar: 'عرض ماء قبل تقييم البلع، مخاطرة بالشفط.' },
        { en: 'Recording found time instead of last known well.', ar: 'تسجيل وقت العثور بدل آخر معروف بخير.' },
        { en: 'Skipping glucose and missing a hypoglycaemic mimic.', ar: 'تخطي الجلوكوز وفوات محاكي نقص الجلوكوز.' },
      ],
      escalate: [
        { en: 'Any positive stroke screen: immediate stroke team escalation.', ar: 'أي فحص سكتة إيجابي: تصعيد فريق سكتة فوري.' },
        { en: 'Consciousness falls or airway threatened: emergency airway help.', ar: 'الوعي ينخفض أو مجرى الهواء مهدد: مساعدة مجرى هواء طارئة.' },
        { en: 'Symptoms resolve completely: still escalate, transient attack needs urgent assessment.', ar: 'الأعراض تزول كلياً: صعّد رغم ذلك، فالنوبة العابرة تحتاج تقييماً عاجلاً.' },
      ],
      selfCheck: [
        { q: 'What time must be established?', qAr: 'ما الوقت الذي يجب تحديده؟', a: 'The exact time the patient was last known well.', aAr: 'وقت آخر معروف بخير للمريض بالضبط.' },
        { q: 'Why check glucose in suspected stroke?', qAr: 'لماذا نفحص الجلوكوز في سكتة مشتبهة؟', a: 'Hypoglycaemia mimics stroke and is rapidly treatable.', aAr: 'لأن نقص الجلوكوز يحاكي السكتة وقابل للعلاج سريعاً.' },
      ],
    },
  },
  'NV-L18-025': {
    caseStudy: {
      patient: 'Hours after abdominal surgery a patient is drowsy, breathing shallowly, tachycardic with falling urine output. The drain has filled quickly and pain prevents deep breathing.',
      patientAr: 'بعد ساعات من جراحة بطن مريض نعسان يتنفس بضحالة ومتسرع القلب مع انخفاض إخراج البول. امتلأ المصرف سريعاً والألم يمنع التنفس العميق.',
      vitals: [
        { label: 'Sedation', labelAr: 'التهدئة', value: 'Drowsy, shallow breathing' },
        { label: 'Pulse and urine', labelAr: 'النبض والبول', value: 'Tachycardic, oliguria' },
        { label: 'Drain', labelAr: 'المصرف', value: 'Filled quickly, blood-stained' },
      ],
      reasoningEn: 'Watch airway obstruction, residual paralysis and opioid respiratory depression; sedation score rises before breathing fails, and adequate analgesia enables deep breathing preventing atelectasis. Postoperative hypotension is bleeding until excluded, and tachycardia with oliguria precede the fall in blood pressure.',
      reasoningAr: 'راقب انسداد مجرى الهواء والشلل المتبقي وكبت التنفس بالأفيونات؛ ودرجة التهدئة ترتفع قبل فشل التنفس، والمسكن الكافي يمكّن التنفس العميق مانعاً الانخماص. وانخفاض الضغط بعد الجراحة نزيف حتى يُستبعد، وتسرع القلب مع قلة البول يسبقان انخفاض ضغط الدم.',
      steps: [
        { en: 'Assess airway, breathing, sedation score and saturation; call for help.', ar: 'قيّم مجرى الهواء والتنفس ودرجة التهدئة والتشبع؛ واطلب المساعدة.' },
        { en: 'Check circulation, drain output, wound, fluid balance and urine hourly.', ar: 'افحص الدورة وإخراج المصرف والجرح وتوازن السوائل والبول كل ساعة.' },
        { en: 'Treat hypotension as bleeding until excluded: access, bloods, escalate.', ar: 'عامل انخفاض الضغط كنزيف حتى يُستبعد: وصول ودم وتصعيد.' },
        { en: 'Balance analgesia: enough for deep breathing, not so much as to depress it.', ar: 'وازن المسكن: كافٍ للتنفس العميق لا كثيراً يكبته.' },
        { en: 'Manage nausea, early mobilisation and complication watch by post-operative day.', ar: 'عالج الغثيان والتحريك المبكر ومراقبة المضاعفات بحسب يوم ما بعد الجراحة.' },
      ],
      mistakes: [
        { en: 'Waiting for hypotension while tachycardia and oliguria already signal bleeding.', ar: 'انتظار انخفاض الضغط بينما تسرع القلب وقلة البول يشيران أصلاً إلى نزيف.' },
        { en: 'Withholding analgesia so pain causes shallow breathing and atelectasis.', ar: 'حجب المسكن فيسبب الألم تنفساً ضحلاً وانخماصاً.' },
        { en: 'Charting drain output vaguely instead of precise volumes.', ar: 'تسجيل إخراج المصرف بغموض بدل حجوم دقيقة.' },
      ],
      escalate: [
        { en: 'Rising sedation or slow shallow breathing: emergency review for opioid or airway cause.', ar: 'تهدئة متصاعدة أو تنفس بطيء ضحل: مراجعة طارئة لسبب أفيوني أو مجرى هواء.' },
        { en: 'Drain fills rapidly or haemodynamic instability: surgical escalation now.', ar: 'المصرف يمتلئ سريعاً أو عدم استقرار ديناميكي: تصعيد جراحي الآن.' },
        { en: 'Fever, wound breakdown or ileus in later days: escalate per complication pattern.', ar: 'حمى أو تفكك جرح أو علوص في أيام لاحقة: صعّد بحسب نمط المضاعفة.' },
      ],
      selfCheck: [
        { q: 'Postoperative hypotension is what until excluded?', qAr: 'انخفاض الضغط بعد الجراحة ماذا حتى يُستبعد؟', a: 'Bleeding, with tachycardia and oliguria preceding the pressure fall.', aAr: 'نزيف، مع تسرع قلب وقلة بول يسبقان انخفاض الضغط.' },
        { q: 'What rises before breathing fails with opioids?', qAr: 'ما الذي يرتفع قبل فشل التنفس مع الأفيونات؟', a: 'The sedation score.', aAr: 'درجة التهدئة.' },
      ],
    },
  },
  'NV-L18-026': {
    caseStudy: {
      patient: 'An older patient with heart failure, kidney disease, diabetes and arthritis takes many medicines plus herbal products. Perfect control of one condition keeps worsening another, and she falls at home.',
      patientAr: 'مريضة مسنة بقصور قلب ومرض كلى وسكري والتهاب مفاصل تتناول أدوية كثيرة إضافة إلى منتجات عشبية. الضبط الكامل لحالة يفاقم أخرى، وتسقط في المنزل.',
      vitals: [
        { label: 'Conditions', labelAr: 'الحالات', value: 'Heart, kidney, diabetes, arthritis' },
        { label: 'Medicines', labelAr: 'الأدوية', value: 'Many, plus herbal products' },
        { label: 'Function', labelAr: 'الوظيفة', value: 'Frailty and falls at home' },
      ],
      reasoningEn: 'Each medicine may treat one condition and harm another, so collect the full list including over-the-counter and herbal products and know the indication for every medicine. Ask what will cause harm in the next 24 hours, because perfect control of one condition can endanger another and patient goals decide which target matters now.',
      reasoningAr: 'كل دواء قد يعالج حالة ويضر أخرى، لذا اجمع القائمة الكاملة بما فيها منتجات دون وصفة وعشبية واعرف داعي كل دواء. واسأل ما الذي سيسبب ضرراً في الساعات الأربع والعشرين القادمة، لأن الضبط الكامل لحالة قد يعرّض أخرى للخطر وأهداف المريضة تقرر الهدف المهم الآن.',
      steps: [
        { en: 'Reconcile every medicine, including over-the-counter and herbal products, with indications.', ar: 'طابق كل دواء بما فيه منتجات دون وصفة وعشبية مع الدواعي.' },
        { en: 'Prioritise by harm in the next 24 hours, not by disease list order.', ar: 'رتّب الأولويات بضرر الساعات الأربع والعشرين القادمة لا ترتيب قائمة الأمراض.' },
        { en: 'Assess frailty, falls, function, cognition and home support.', ar: 'قيّم الوهن والسقوط والوظيفة والإدراك ودعم المنزل.' },
        { en: 'Discuss deprescribing and honest goals: which target matters most to her now.', ar: 'ناقش إيقاف الأدوية والأهداف الصادقة: أي هدف يهمها أكثر الآن.' },
        { en: 'Coordinate one plan across teams so advice does not contradict itself.', ar: 'نسّق خطة واحدة عبر الفرق حتى لا تناقض النصيحة نفسها.' },
      ],
      mistakes: [
        { en: 'Treating the admission diagnosis and ignoring the whole list.', ar: 'علاج تشخيص الدخول وتجاهل القائمة الكاملة.' },
        { en: 'Missing herbal and over-the-counter products in reconciliation.', ar: 'فوات المنتجات العشبية ودون وصفة في المطابقة.' },
        { en: 'Chasing perfect numbers that increase falls and harm.', ar: 'مطاردة أرقام كاملة تزيد السقوط والضرر.' },
      ],
      escalate: [
        { en: 'A medicine interaction is causing acute harm: escalate to prescriber and pharmacist.', ar: 'تفاعل دوائي يسبب ضرراً حاداً: صعّد إلى الواصف والصيدلي.' },
        { en: 'Falls with injury or unsafe home situation: escalate therapy and social assessment.', ar: 'سقوط بإصابة أو وضع منزل غير آمن: صعّد تقييم العلاج والاجتماعي.' },
        { en: 'Goals of care are contested: involve senior and palliative support.', ar: 'أهداف الرعاية متنازع عليها: أشرك الدعم الأقدم والتلطيفي.' },
      ],
      selfCheck: [
        { q: 'What prioritising question cuts through multimorbidity?', qAr: 'ما سؤال الأولوية الذي يخترق تعدد الأمراض؟', a: 'What will cause harm in the next 24 hours?', aAr: 'ما الذي سيسبب ضرراً في الساعات الأربع والعشرين القادمة؟' },
        { q: 'What must the medicine list include?', qAr: 'ماذا يجب أن تشمل قائمة الأدوية؟', a: 'Everything, including over-the-counter and herbal products, with an indication for each.', aAr: 'كل شيء بما فيه منتجات دون وصفة وعشبية، مع داعٍ لكل منها.' },
      ],
    },
  },
  'NV-L18-027': {
    caseStudy: {
      patient: 'A candidate preparing for licensure panics because a practice adaptive test stopped early. She studies by rereading notes for hours and tracks only her overall average.',
      patientAr: 'مرشحة تستعد للترخيص تصاب بالذعر لأن اختباراً تكيفياً تدريبياً توقف مبكراً. تدرس بإعادة قراءة الملاحظات لساعات وتتتبع متوسطها العام فقط.',
      vitals: [
        { label: 'Exam type', labelAr: 'نوع الامتحان', value: 'Adaptive, stops when ability estimated' },
        { label: 'Study method', labelAr: 'طريقة الدراسة', value: 'Passive rereading, long sessions' },
        { label: 'Tracking', labelAr: 'التتبع', value: 'Overall average only' },
      ],
      reasoningEn: 'Know the exam format, length, timing, pass standard and review rules. Adaptive tests stop when ability is estimated, and number of questions does not indicate pass or fail. Short active sessions with practice questions beat passive reading; track accuracy by domain, and space repetition with sleep.',
      reasoningAr: 'اعرف صيغة الامتحان وطوله وتوقيته ومعيار النجاح وقواعد المراجعة. والاختبارات التكيفية تتوقف عندما تُقدَّر القدرة، وعدد الأسئلة لا يشير إلى نجاح أو رسوب. والجلسات النشطة القصيرة بأسئلة تدريبية تتفوق على القراءة السلبية؛ وتتبّع الدقة بالمجال، وباعد التكرار مع النوم.',
      steps: [
        { en: 'Learn the exact format, timing, pass standard and review rules of your exam.', ar: 'تعلّم الصيغة والتوقيت ومعيار النجاح وقواعد المراجعة لامتحانك بالضبط.' },
        { en: 'Replace rereading with short active practice-question sessions.', ar: 'استبدل إعادة القراءة بجلسات أسئلة تدريبية نشطة قصيرة.' },
        { en: 'Track accuracy by domain to target weak areas, not overall average.', ar: 'تتبّع الدقة بالمجال لاستهداف المناطق الضعيفة لا المتوسط العام.' },
        { en: 'Space repetition across days and protect sleep as part of preparation.', ar: 'باعد التكرار عبر الأيام واحمِ النوم كجزء من التحضير.' },
        { en: 'Practise clinical judgement items: recognise cues, prioritise, act, evaluate.', ar: 'تدرّب على بنود الحكم السريري: تعرّف الإشارات ورتّب الأولويات وتصرف وقيّم.' },
      ],
      mistakes: [
        { en: 'Reading early test stop as failure; adaptive length signals neither result.', ar: 'قراءة توقف الاختبار المبكر كرسوب؛ فطول التكيفي لا يشير إلى أي نتيجة.' },
        { en: 'Passive rereading for hours instead of active retrieval.', ar: 'إعادة قراءة سلبية لساعات بدل استرجاع نشط.' },
        { en: 'Sacrificing sleep in the final days, impairing judgement.', ar: 'التضحية بالنوم في الأيام الأخيرة، ما يضعف الحكم.' },
      ],
      escalate: [
        { en: 'Anxiety or circumstances threaten exam access: contact the testing body about accommodations early.', ar: 'القلق أو الظروف تهدد وصول الامتحان: اتصل بهيئة الاختبار بشأن التسهيلات مبكراً.' },
        { en: 'A domain remains unsafe despite study: seek educator support and targeted practice.', ar: 'مجال يبقى غير آمن رغم الدراسة: اطلب دعم معلم وتدريباً مستهدفاً.' },
        { en: 'Illness on exam day: follow official rescheduling rules rather than sitting impaired.', ar: 'مرض يوم الامتحان: اتبع قواعد إعادة الجدولة الرسمية بدل الجلوس معاقاً.' },
      ],
      selfCheck: [
        { q: 'What does adaptive test length indicate?', qAr: 'إلى ماذا يشير طول الاختبار التكيفي؟', a: 'Neither pass nor fail; it stops when ability is estimated precisely enough.', aAr: 'لا نجاح ولا رسوب؛ يتوقف عندما تُقدَّر القدرة بدقة كافية.' },
        { q: 'How should accuracy be tracked?', qAr: 'كيف يجب تتبع الدقة؟', a: 'By domain, so weak areas get targeted practice.', aAr: 'بالمجال، حتى تحصل المناطق الضعيفة على تدريب مستهدف.' },
      ],
    },
  },
  'NV-L18-028': {
    caseStudy: {
      patient: 'In a practice exam a candidate rushes to the options, misses the word first in the stem, and chooses a correct-sounding action that is unsafe for this patient.',
      patientAr: 'في امتحان تدريبي تندفع مرشحة إلى الخيارات، وتفوت كلمة أولاً في الجذع، وتختار فعلاً يبدو صحيحاً لكنه غير آمن لهذا المريض.',
      vitals: [
        { label: 'Error', labelAr: 'الخطأ', value: 'Missed qualifier: first' },
        { label: 'Chosen option', labelAr: 'الخيار المختار', value: 'Plausible but unsafe here' },
        { label: 'Fix', labelAr: 'الإصلاح', value: 'Read stem, predict, eliminate' },
      ],
      reasoningEn: 'Read the stem completely and identify whether the item asks assessment, action, evaluation or teaching; qualifier words change the answer more than content. Predict before reading options, eliminate unsafe, out-of-scope, absolute and premature options, and if two remain choose the one protecting against imminent harm.',
      reasoningAr: 'اقرأ الجذع كاملاً وحدّد ما إذا كان البند يسأل تقييماً أو فعلاً أو تقويماً أو تعليماً؛ وكلمات التأهيل تغيّر الإجابة أكثر من المحتوى. وتنبأ قبل قراءة الخيارات، واستبعد الخيارات غير الآمنة وخارج النطاق والمطلقة والمبكرة، وإن بقي اثنان اختر الذي يحمي من ضرر وشيك.',
      steps: [
        { en: 'Read the whole stem and name the task: assess, act, evaluate or teach.', ar: 'اقرأ الجذع كله وسمِّ المهمة: قيّم أو تصرف أو قوّم أو علّم.' },
        { en: 'Circle qualifier words such as first, priority, except and most.', ar: 'ضع دائرة حول كلمات تأهيل مثل أولاً وأولوية وباستثناء والأكثر.' },
        { en: 'Predict your answer before looking at the options.', ar: 'تنبأ بإجابتك قبل النظر إلى الخيارات.' },
        { en: 'Eliminate unsafe, out-of-scope, absolute and premature options.', ar: 'استبعد الخيارات غير الآمنة وخارج النطاق والمطلقة والمبكرة.' },
        { en: 'Compare survivors for safety, immediacy and specificity; manage time by format.', ar: 'قارن الباقين للسلامة والفورية والتحديد؛ وأدر الوقت بحسب الصيغة.' },
      ],
      mistakes: [
        { en: 'Choosing the first familiar option without reading qualifiers.', ar: 'اختيار أول خيار مألوف دون قراءة المؤهلات.' },
        { en: 'Picking an absolute always or never option in a nuanced stem.', ar: 'اختيار خيار مطلق دائماً أو أبداً في جذع دقيق.' },
        { en: 'Acting before assessing when the stem asks for assessment.', ar: 'التصرف قبل التقييم عندما يسأل الجذع عن تقييم.' },
      ],
      escalate: [
        { en: 'In real practice the unsafe option is about to happen: stop and escalate, exam logic aside.', ar: 'في الممارسة الحقيقية الخيار غير الآمن على وشك الحدوث: توقف وصعّد، منطق الامتحان جانباً.' },
        { en: 'Repeated qualifier errors in practice: seek educator review of technique.', ar: 'أخطاء مؤهلات متكررة في التدريب: اطلب مراجعة معلم للتقنية.' },
        { en: 'Time management repeatedly leaves items blank: practise under timed conditions.', ar: 'إدارة الوقت تترك بنوداً فارغة مراراً: تدرّب تحت ظروف موقوتة.' },
      ],
      selfCheck: [
        { q: 'What changes answers more than content?', qAr: 'ما الذي يغيّر الإجابات أكثر من المحتوى؟', a: 'Qualifier words in the stem, such as first, priority and except.', aAr: 'كلمات التأهيل في الجذع مثل أولاً وأولوية وباستثناء.' },
        { q: 'Two options remain: how choose?', qAr: 'يبقى خياران: كيف تختار؟', a: 'Choose the one that protects against imminent harm.', aAr: 'اختر الذي يحمي من ضرر وشيك.' },
      ],
    },
  },
  'NV-L18-029': {
    caseStudy: {
      patient: 'A candidate knows catheterisation theory perfectly but in the OSCE forgets consent, hand hygiene and introducing herself, losing marks before touching equipment.',
      patientAr: 'مرشحة تعرف نظرية القسطرة تماماً لكنها في امتحان المهارات تنسى الموافقة ونظافة اليدين وتقديم نفسها، فتخسر علامات قبل لمس المعدات.',
      vitals: [
        { label: 'Station', labelAr: 'المحطة', value: 'Procedure: catheterisation' },
        { label: 'Knowledge', labelAr: 'المعرفة', value: 'Theory strong' },
        { label: 'Marks lost', labelAr: 'العلامات المفقودة', value: 'Opening behaviours not shown' },
      ],
      reasoningEn: 'An OSCE uses short stations each testing a defined skill set; marks follow demonstrated behaviour, not knowledge, so say and do what the marking scheme expects. History, examination, procedure, communication and prioritisation stations each have checklists of observable steps, and documentation stations test structured summaries.',
      reasoningAr: 'يستخدم امتحان المهارات محطات قصيرة كل تختبر مجموعة مهارات محددة؛ والعلامات تتبع السلوك المُظهر لا المعرفة، لذا قل وافعل ما يتوقعه مخطط العلامات. ومحطات التاريخ والفحص والإجراء والتواصل والأولويات لكل منها قوائم خطوات ملاحظة، ومحطات التوثيق تختبر ملخصات منظمة.',
      steps: [
        { en: 'Open every station with introduction, identity check, consent and hand hygiene.', ar: 'افتح كل محطة بتقديم وفحص هوية وموافقة ونظافة يدين.' },
        { en: 'Verbalise reasoning and safety checks the examiner cannot see otherwise.', ar: 'عبّر لفظياً عن التفكير وفحوص السلامة التي لا يستطيع الفاحص رؤيتها غير ذلك.' },
        { en: 'Follow the station checklist logic: preparation, technique, aftercare, documentation.', ar: 'اتبع منطق قائمة المحطة: تحضير وتقنية ورعاية لاحقة وتوثيق.' },
        { en: 'Manage station time: do not let one step consume the whole station.', ar: 'أدر وقت المحطة: لا تدع خطوة تستهلك المحطة كلها.' },
        { en: 'Close with summary, safety-net and handover where the station expects it.', ar: 'اختم بملخص وشبكة أمان وتسليم حيث تتوقع المحطة ذلك.' },
      ],
      mistakes: [
        { en: 'Assuming knowledge earns marks without demonstrated behaviour.', ar: 'افتراض أن المعرفة تكسب علامات دون سلوك مُظهر.' },
        { en: 'Skipping opening behaviours that carry early checklist marks.', ar: 'تخطي سلوكيات الافتتاح التي تحمل علامات قائمة مبكرة.' },
        { en: 'Silent performance that hides reasoning from the examiner.', ar: 'أداء صامت يخفي التفكير عن الفاحص.' },
      ],
      escalate: [
        { en: 'A critical safety step is missed in practice: seek supervised rehearsal before the real OSCE.', ar: 'خطوة سلامة حرجة فائتة في التدريب: اطلب تمريناً مشرفاً قبل الامتحان الحقيقي.' },
        { en: 'Equipment fails in a station: state the problem calmly and follow examiner direction.', ar: 'المعدات تفشل في محطة: اذكر المشكلة بهدوء واتبع توجيه الفاحص.' },
        { en: 'Anxiety prevents performance: access student support and mock stations early.', ar: 'القلق يمنع الأداء: وصل بدعم الطلاب ومحطات تجريبية مبكراً.' },
      ],
      selfCheck: [
        { q: 'What do OSCE marks follow?', qAr: 'ماذا تتبع علامات امتحان المهارات؟', a: 'Demonstrated behaviour against a checklist, not knowledge alone.', aAr: 'السلوك المُظهر مقابل قائمة، لا المعرفة وحدها.' },
        { q: 'Name common station types.', qAr: 'اذكر أنواع محطات شائعة.', a: 'History, examination, procedure, communication, prioritisation, documentation and handover.', aAr: 'التاريخ والفحص والإجراء والتواصل والأولويات والتوثيق والتسليم.' },
      ],
    },
  },
  'NV-L18-030': {
    caseStudy: {
      patient: 'In a communication station, a simulated patient tearfully asks whether her cancer has spread. The candidate immediately reassures her that everything will be fine and starts listing treatments.',
      patientAr: 'في محطة تواصل، تسأل مريضة محاكاة دامعة ما إذا انتشر سرطانها. تطمئنها المرشحة فوراً أن كل شيء سيكون بخير وتبدأ سرد العلاجات.',
      vitals: [
        { label: 'Patient emotion', labelAr: 'عاطفة المريضة', value: 'Tearful, fear of spread' },
        { label: 'Candidate move', labelAr: 'حركة المرشحة', value: 'Premature reassurance, information dump' },
        { label: 'Needed', labelAr: 'المطلوب', value: 'Acknowledge, explore, then share' },
      ],
      reasoningEn: 'Open with structure: introduce, confirm identity and prior knowledge, agree an agenda, then explore, share, check understanding, plan together and close safely. Empathy is marked: name the emotion, pause, use the patient own words and ask what worries them most; reassurance before acknowledgement is scored against you.',
      reasoningAr: 'افتح ببنية: قدّم وأكّد الهوية والمعرفة السابقة واتفق على أجندة، ثم استكشف وشارك وافحص الفهم وخطط معاً واختم بأمان. والتعاطف يُعلَّم: سمِّ العاطفة وتوقف واستخدم كلمات المريضة نفسها واسأل ما يقلقها أكثر؛ والطمأنينة قبل الإقرار تُحسب ضدك.',
      steps: [
        { en: 'Introduce yourself, confirm identity, prior knowledge and agree an agenda.', ar: 'قدّم نفسك وأكّد الهوية والمعرفة السابقة واتفق على أجندة.' },
        { en: 'Name the emotion, pause, and ask what worries her most.', ar: 'سمِّ العاطفة وتوقف واسأل ما يقلقها أكثر.' },
        { en: 'Explore understanding before sharing information in small chunks.', ar: 'استكشف الفهم قبل مشاركة معلومات في أجزاء صغيرة.' },
        { en: 'Check understanding, plan together and gain consent for next steps.', ar: 'افحص الفهم وخطط معاً واحصل على موافقة للخطوات التالية.' },
        { en: 'Close safely with summary, safety-net and follow-up arrangements.', ar: 'اختم بأمان بملخص وشبكة أمان وترتيبات متابعة.' },
      ],
      mistakes: [
        { en: 'Reassuring before acknowledging fear, which examiners score against you.', ar: 'الطمأنينة قبل الإقرار بالخوف، وهو ما يحسبه الفاحصون ضدك.' },
        { en: 'Dumping information without checking prior knowledge or understanding.', ar: 'إلقاء معلومات دون فحص معرفة سابقة أو فهم.' },
        { en: 'Skipping the opening and losing structure and empathy marks early.', ar: 'تخطي الافتتاح وخسارة علامات البنية والتعاطف مبكراً.' },
      ],
      escalate: [
        { en: 'The patient discloses thoughts of self-harm: respond with risk assessment and referral.', ar: 'المريضة تفصح عن أفكار إيذاء ذات: استجب بتقييم خطر وإحالة.' },
        { en: 'Bad news needs senior presence in real practice: involve the responsible team.', ar: 'الأخبار السيئة تحتاج حضوراً أقدم في الممارسة الحقيقية: أشرك الفريق المسؤول.' },
        { en: 'Language barriers block empathy and consent: use a professional interpreter.', ar: 'حواجز اللغة تعيق التعاطف والموافقة: استخدم مترجماً مهنياً.' },
      ],
      selfCheck: [
        { q: 'What is scored against you in communication stations?', qAr: 'ما الذي يُحسب ضدك في محطات التواصل؟', a: 'Reassurance before acknowledgement of the patient emotion.', aAr: 'الطمأنينة قبل الإقرار بعاطفة المريضة.' },
        { q: 'How is empathy demonstrated for marks?', qAr: 'كيف يُظهر التعاطف للعلامات؟', a: 'Name the emotion, pause, use patient own words, ask what worries them most.', aAr: 'سمِّ العاطفة وتوقف واستخدم كلمات المريضة نفسها واسأل ما يقلقها أكثر.' },
      ],
    },
  },
  'NV-L18-031': {
    caseStudy: {
      patient: 'In a skills station a candidate prepares a sterile dressing trolley, touches the sterile field with an ungloved hand, notices, and is tempted to continue quietly to save time.',
      patientAr: 'في محطة مهارات تحضّر مرشحة عربة ضمادة معقمة، وتلمس الحقل المعقم بيد غير مقفزة، وتلاحظ، وتُغرى بالاستمرار بصمت لتوفير الوقت.',
      vitals: [
        { label: 'Station', labelAr: 'المحطة', value: 'Sterile dressing procedure' },
        { label: 'Event', labelAr: 'الحدث', value: 'Sterile field contaminated, noticed' },
        { label: 'Correct move', labelAr: 'الحركة الصحيحة', value: 'Declare and restart sterile setup' },
      ],
      reasoningEn: 'Preparation earns marks: equipment, identity, consent, allergies and hand hygiene first, with position, privacy and comfort marked separately; the pre-procedure phase is where most marks are lost. Use the taught sequence and verbalise it, protect the sterile field, and declare contamination at once because continuing is a critical failure.',
      reasoningAr: 'التحضير يكسب علامات: المعدات والهوية والموافقة والحساسية ونظافة اليدين أولاً، مع الوضع والخصوصية والراحة معلَّمة منفصلاً؛ ومرحلة ما قبل الإجراء حيث تُفقد معظم العلامات. واستخدم التسلسل المدرَّس وعبّر عنه لفظياً، واحمِ الحقل المعقم، واعلن التلوث فوراً لأن الاستمرار فشل حرج.',
      steps: [
        { en: 'Check equipment, identity, consent, allergies and perform hand hygiene first.', ar: 'افحص المعدات والهوية والموافقة والحساسية وأجرِ نظافة اليدين أولاً.' },
        { en: 'Position the patient with privacy and comfort before opening sterile items.', ar: 'ضع المريض مع الخصوصية والراحة قبل فتح مواد معقمة.' },
        { en: 'Declare the contamination immediately and restart with a fresh sterile field.', ar: 'اعلن التلوث فوراً وأعد البدء بحقل معقم جديد.' },
        { en: 'Follow the taught sequence, verbalising safety checks as you go.', ar: 'اتبع التسلسل المدرَّس مع التعبير لفظياً عن فحوص السلامة أثناء التقدم.' },
        { en: 'Finish with aftercare, documentation and safety-net advice.', ar: 'اختم برعاية لاحقة وتوثيق ونصيحة شبكة أمان.' },
      ],
      mistakes: [
        { en: 'Continuing with a contaminated field to save time.', ar: 'الاستمرار بحقل ملوث لتوفير الوقت.' },
        { en: 'Rushing preparation, where most marks are actually lost.', ar: 'الاستعجال في التحضير حيث تُفقد معظم العلامات فعلاً.' },
        { en: 'Forgetting allergies, consent or identity checks in procedure stations.', ar: 'نسيان فحوص الحساسية أو الموافقة أو الهوية في محطات الإجراءات.' },
      ],
      escalate: [
        { en: 'In real practice contamination reaches the patient: stop, replace, assess and report.', ar: 'في الممارسة الحقيقية التلوث يصل إلى المريض: توقف واستبدل وقيّم وأبلغ.' },
        { en: 'The patient becomes unwell during the station: state actions and follow examiner lead.', ar: 'المريض يمرض أثناء المحطة: اذكر الأفعال واتبع قيادة الفاحص.' },
        { en: 'Repeated asepsis breaks in training: seek supervised skills practice.', ar: 'كسور تعقيم متكررة في التدريب: اطلب ممارسة مهارات مشرفة.' },
      ],
      selfCheck: [
        { q: 'What must happen when the sterile field is contaminated?', qAr: 'ماذا يجب أن يحدث عندما يتلوث الحقل المعقم؟', a: 'Declare it at once and restart; continuing is a critical failure.', aAr: 'اعلنه فوراً وأعد البدء؛ فالاستمرار فشل حرج.' },
        { q: 'Where are most OSCE skills marks lost?', qAr: 'أين تُفقد معظم علامات مهارات الامتحان؟', a: 'In the pre-procedure preparation phase.', aAr: 'في مرحلة التحضير قبل الإجراء.' },
      ],
    },
  },
  'NV-L18-032': {
    caseStudy: {
      patient: 'A candidate blanks on a familiar topic in a mock exam, heart racing, rereading the same stem repeatedly while time drains away.',
      patientAr: 'تفرغ مرشحة في موضوع مألوف في امتحان تجريبي، قلبها يتسارع، وتعيد قراءة الجذع نفسه مراراً بينما يستنزف الوقت.',
      vitals: [
        { label: 'Signs', labelAr: 'العلامات', value: 'Racing heart, blanking, rereading' },
        { label: 'Mechanism', labelAr: 'الآلية', value: 'Anxiety narrows working memory' },
        { label: 'Tools', labelAr: 'الأدوات', value: 'Timed practice, slow breathing, sleep' },
      ],
      reasoningEn: 'High anxiety narrows working memory, causing blanks and rereading; physical signs are a normal stress response, not evidence of failure, and naming the response is the first step to managing it. Practise under exam conditions with a timer, use slow breathing with a longer out-breath, and protect sleep across the week.',
      reasoningAr: 'القلق العالي يضيّق الذاكرة العاملة مسبباً فراغات وإعادة قراءة؛ والعلامات الجسدية استجابة ضغط طبيعية لا دليل رسوب، وتسمية الاستجابة أول خطوة لإدارتها. وتدرّب تحت ظروف امتحان بمؤقت، واستخدم تنفساً بطيئاً بزفير أطول، واحمِ النوم عبر الأسبوع.',
      steps: [
        { en: 'Name the response: this is anxiety narrowing memory, not absence of knowledge.', ar: 'سمِّ الاستجابة: هذا قلق يضيّق الذاكرة لا غياب معرفة.' },
        { en: 'Slow the breathing with a longer out-breath to lower arousal quickly.', ar: 'أبطئ التنفس بزفير أطول لخفض الاستثارة سريعاً.' },
        { en: 'Move to the next item and return later rather than rereading in a loop.', ar: 'انتقل إلى البند التالي وعد لاحقاً بدل إعادة القراءة في حلقة.' },
        { en: 'Practise under timed exam conditions before the real day.', ar: 'تدرّب تحت ظروف امتحان موقوتة قبل اليوم الحقيقي.' },
        { en: 'Plan sleep across the week and arrival time to remove avoidable stress.', ar: 'خطط النوم عبر الأسبوع ووقت الوصول لإزالة ضغط يمكن تجنبه.' },
      ],
      mistakes: [
        { en: 'Interpreting a racing heart as proof of impending failure.', ar: 'تفسير قلب متسارع كدليل رسوب وشيك.' },
        { en: 'Cramming all night before the exam, destroying working memory.', ar: 'الحشو طوال الليل قبل الامتحان مدمراً الذاكرة العاملة.' },
        { en: 'Staying stuck on one item while easier marks expire.', ar: 'البقاء عالقاً في بند واحد بينما تنتهي علامات أسهل.' },
      ],
      escalate: [
        { en: 'Anxiety is disabling despite techniques: seek student support and possible accommodations.', ar: 'القلق معطّل رغم التقنيات: اطلب دعم الطلاب وتسهيلات محتملة.' },
        { en: 'Panic symptoms suggest a medical problem: seek assessment rather than assuming anxiety.', ar: 'أعراض ذعر تشير إلى مشكلة طبية: اطلب تقييماً بدل افتراض القلق.' },
        { en: 'Thoughts of self-harm around exams: access urgent support pathways.', ar: 'أفكار إيذاء ذات حول الامتحانات: وصل بطرق دعم عاجل.' },
      ],
      selfCheck: [
        { q: 'What does high anxiety do to thinking?', qAr: 'ماذا يفعل القلق العالي بالتفكير؟', a: 'It narrows working memory, causing blanks and rereading.', aAr: 'يضيّق الذاكرة العاملة مسبباً فراغات وإعادة قراءة.' },
        { q: 'Which breathing pattern lowers arousal quickly?', qAr: 'أي نمط تنفس يخفض الاستثارة سريعاً؟', a: 'Slow breathing with a longer out-breath than in-breath.', aAr: 'تنفس بطيء بزفير أطول من الشهيق.' },
      ],
    },
  },
  'NV-L18-033': {
    caseStudy: {
      patient: 'A newly registered nurse is allocated a full caseload including a medicine she has never given. She fears looking incompetent if she asks for supervision.',
      patientAr: 'تُخصص لممرضة مسجلة حديثاً حالة كاملة تشمل دواء لم تعطه أبداً. تخشى أن تبدو غير كفؤة إن طلبت إشرافاً.',
      vitals: [
        { label: 'Stage', labelAr: 'المرحلة', value: 'First year, transition gap normal' },
        { label: 'Task', labelAr: 'المهمة', value: 'Unfamiliar medicine, full caseload' },
        { label: 'Safety behaviour', labelAr: 'سلوك السلامة', value: 'Ask, check, escalate, reflect' },
      ],
      reasoningEn: 'The first year shifts from supervised tasks to owning a caseload and judgements; a transition gap is normal, not unsuitability, and it closes by asking, checking, escalating and reflecting. Stay within competence, request observed practice and feedback, and say plainly when something cannot be done safely, offering an alternative.',
      reasoningAr: 'السنة الأولى تنتقل من مهام مشرفة إلى امتلاك حالة وأحكام؛ وفجوة الانتقال طبيعية لا عدم ملاءمة، وتُغلق بالسؤال والفحص والتصعيد والتأمل. وابقَ ضمن الكفاءة واطلب ممارسة ملاحظة وتغذية راجعة، وقل بوضوح عندما لا يمكن فعل شيء بأمان مع عرض بديل.',
      steps: [
        { en: 'Say plainly you have not given this medicine and request observed practice.', ar: 'قل بوضوح إنك لم تعطِ هذا الدواء واطلب ممارسة ملاحظة.' },
        { en: 'Check the prescription, patient and medicine with a second checker.', ar: 'افحص الوصفة والمريض والدواء مع فاحص ثانٍ.' },
        { en: 'Offer an alternative plan so the patient care is not delayed unsafely.', ar: 'اعرض خطة بديلة حتى لا تتأخر رعاية المريض بشكل غير آمن.' },
        { en: 'Request feedback after supervised practice and record learning.', ar: 'اطلب تغذية راجعة بعد ممارسة مشرفة وسجّل التعلم.' },
        { en: 'Protect rest and support networks; reputation grows from safe honesty.', ar: 'احمِ الراحة وشبكات الدعم؛ فالسمعة تنمو من الصدق الآمن.' },
      ],
      mistakes: [
        { en: 'Giving an unfamiliar medicine alone to avoid looking incompetent.', ar: 'إعطاء دواء غير مألوف وحيداً لتجنب الظهور غير كفؤ.' },
        { en: 'Treating the transition gap as evidence of unsuitability.', ar: 'اعتبار فجوة الانتقال دليل عدم ملاءمة.' },
        { en: 'Refusing a task with no alternative offered for the patient.', ar: 'رفض مهمة دون بديل معروض للمريض.' },
      ],
      escalate: [
        { en: 'Allocation is unsafe for competence level: escalate to nurse in charge.', ar: 'التخصيص غير آمن لمستوى الكفاءة: صعّد إلى الممرضة المسؤولة.' },
        { en: 'Pressure to practise beyond competence continues: escalate through management.', ar: 'ضغط الممارسة خارج الكفاءة يستمر: صعّد عبر الإدارة.' },
        { en: 'Distress or exhaustion affecting safety: involve occupational health and mentor.', ar: 'ضيق أو إنهاك يؤثر في السلامة: أشرك الصحة المهنية والمرشدة.' },
      ],
      selfCheck: [
        { q: 'How does the transition gap close?', qAr: 'كيف تُغلق فجوة الانتقال؟', a: 'By asking, checking, escalating and reflecting within structured support.', aAr: 'بالسؤال والفحص والتصعيد والتأمل ضمن دعم منظم.' },
        { q: 'What should you say when a task is beyond competence?', qAr: 'ماذا يجب أن تقول عندما تكون مهمة خارج الكفاءة؟', a: 'Say plainly you cannot do it safely yet, and offer an alternative.', aAr: 'قل بوضوح إنك لا تستطيع فعله بأمان بعد، واعرض بديلاً.' },
      ],
    },
  },
  'NV-L18-034': {
    caseStudy: {
      patient: 'A nurse applying for a specialist post submits a folder of certificates. The panel asks what changed in her practice, and she has no examples ready.',
      patientAr: 'ممرضة تتقدم لوظيفة أخصائية تقدم ملف شهادات. تسأل اللجنة ما الذي تغيّر في ممارستها، وليس لديها أمثلة جاهزة.',
      vitals: [
        { label: 'Portfolio held', labelAr: 'الملف المحفوظ', value: 'Certificates of attendance' },
        { label: 'Panel question', labelAr: 'سؤال اللجنة', value: 'What changed in practice' },
        { label: 'Routes', labelAr: 'الطرق', value: 'Clinical, education, management, research, advanced' },
      ],
      reasoningEn: 'A portfolio evidences competence for revalidation, promotion and applications: show what you did, what you learned and what changed, because certificates prove attendance while described change proves development. Career routes span clinical, education, management, research and advanced practice; read the person specification and work backwards.',
      reasoningAr: 'الملف يثبت الكفاءة لإعادة الاعتماد والترقية والتقديمات: أظهر ما فعلت وما تعلمت وما تغيّر، لأن الشهادات تثبت الحضور بينما التغيير الموصوف يثبت التطور. وطرق المهنة تمتد عبر السريري والتعليم والإدارة والبحث والممارسة المتقدمة؛ واقرأ مواصفات الشخص واعمل رجعياً.',
      steps: [
        { en: 'Rebuild entries as did, learned, changed, with dates and evidence.', ar: 'أعد بناء القيود كفعلت وتعلمت وتغيّر، مع تواريخ وأدلة.' },
        { en: 'Read the person specification and work backwards to gaps.', ar: 'اقرأ مواصفات الشخص واعمل رجعياً إلى الفجوات.' },
        { en: 'Talk to someone in the role before committing to a qualification.', ar: 'تحدث إلى شخص في الدور قبل الالتزام بمؤهل.' },
        { en: 'Prepare interview examples that show judgement, not only attendance.', ar: 'حضّر أمثلة مقابلة تُظهر الحكم لا الحضور فقط.' },
        { en: 'Plan sustaining habits: reflection, CPD rhythm and support networks.', ar: 'خطط عادات مستدامة: تأمل وإيقاع تطوير وشبكات دعم.' },
      ],
      mistakes: [
        { en: 'Presenting attendance certificates as proof of development.', ar: 'تقديم شهادات حضور كدليل تطور.' },
        { en: 'Choosing a qualification before understanding the target role.', ar: 'اختيار مؤهل قبل فهم الدور المستهدف.' },
        { en: 'Writing applications without reading the person specification.', ar: 'كتابة تقديمات دون قراءة مواصفات الشخص.' },
      ],
      escalate: [
        { en: 'Portfolio evidence gaps affect revalidation: seek educator or manager support early.', ar: 'فجوات أدلة الملف تؤثر في إعادة الاعتماد: اطلب دعم معلم أو مديرة مبكراً.' },
        { en: 'Pressure to fabricate CPD evidence: refuse and report through professional channels.', ar: 'ضغط لتلفيق أدلة تطوير: ارفض وأبلغ عبر القنوات المهنية.' },
        { en: 'Career route requires scope beyond current registration: clarify legal pathway first.', ar: 'طريق المهنة يتطلب نطاقاً خارج التسجيل الحالي: وضّح الطريق القانوني أولاً.' },
      ],
      selfCheck: [
        { q: 'Certificates versus described change: which proves development?', qAr: 'الشهادات مقابل التغيير الموصوف: أيهما يثبت التطور؟', a: 'Described change; certificates prove attendance only.', aAr: 'التغيير الموصوف؛ فالشهادات تثبت الحضور فقط.' },
        { q: 'How should a career move be planned?', qAr: 'كيف يجب تخطيط انتقال مهني؟', a: 'Read the person specification, work backwards, and talk to someone in the role.', aAr: 'اقرأ مواصفات الشخص واعمل رجعياً وتحدث إلى شخص في الدور.' },
      ],
    },
  },
  'NV-L18-035': {
    caseStudy: {
      patient: 'An older patient with several conditions, many medicines and a daughter who provides care is reviewed in a clinic with limited tests. The team must build one plan that fits her actual life.',
      patientAr: 'تُراجع مريضة مسنة بحالات عدة وأدوية كثيرة وابنة تقدم الرعاية في عيادة بفحوص محدودة. يجب أن يبني الفريق خطة واحدة تناسب حياتها الفعلية.',
      vitals: [
        { label: 'Person', labelAr: 'الشخص', value: 'Function, home, family, goals first' },
        { label: 'Resources', labelAr: 'الموارد', value: 'Limited tests available' },
        { label: 'Plan need', labelAr: 'حاجة الخطة', value: 'Equitable, coordinated, realistic' },
      ],
      reasoningEn: 'Synthesis starts with the person: function, home, family, understanding and goals, then maps conditions and medicines onto that life looking for interactions. Same reasoning applies with fewer tests in low-resource settings, where history, examination and structured observation carry more weight, and only tests that could change management are ordered.',
      reasoningAr: 'يبدأ التركيب بالشخص: الوظيفة والمنزل والعائلة والفهم والأهداف، ثم يطابق الحالات والأدوية على تلك الحياة بحثاً عن تفاعلات. والتفكير نفسه ينطبق بفحوص أقل في بيئات محدودة الموارد، حيث يحمل التاريخ والفحص والملاحظة المنظمة وزناً أكبر، وتُطلب فقط الفحوص التي قد تغيّر التدبير.',
      steps: [
        { en: 'Start with function, home, family, understanding and her own goals.', ar: 'ابدأ بالوظيفة والمنزل والعائلة والفهم وأهدافها نفسها.' },
        { en: 'Map conditions and medicines onto that life and look for interactions.', ar: 'طابق الحالات والأدوية على تلك الحياة وابحث عن تفاعلات.' },
        { en: 'Order only tests that could change management in this setting.', ar: 'اطلب فقط فحوصاً قد تغيّر التدبير في هذه البيئة.' },
        { en: 'Build equity into the plan: transport, cost, language and caregiver capacity.', ar: 'ابنِ الإنصاف في الخطة: النقل والتكلفة واللغة وقدرة مقدمة الرعاية.' },
        { en: 'Coordinate across systems with one shared plan and named follow-up.', ar: 'نسّق عبر الأنظمة بخطة مشتركة واحدة ومتابعة مسماة.' },
      ],
      mistakes: [
        { en: 'Task completion for each disease with no whole-person synthesis.', ar: 'إكمال مهام لكل مرض دون تركيب شخص كلي.' },
        { en: 'Ordering tests that cannot change management where resources are scarce.', ar: 'طلب فحوص لا تستطيع تغيير التدبير حيث الموارد نادرة.' },
        { en: 'A plan the daughter cannot sustain, however correct on paper.', ar: 'خطة لا تستطيع الابنة الحفاظ عليها مهما صحت على الورق.' },
      ],
      escalate: [
        { en: 'Caregiver breakdown or unsafe home: escalate social and community support.', ar: 'انهيار مقدمة الرعاية أو منزل غير آمن: صعّد الدعم الاجتماعي والمجتمعي.' },
        { en: 'A medicine interaction is harming her now: prescriber and pharmacist review urgently.', ar: 'تفاعل دوائي يضرها الآن: مراجعة واصف وصيدلي عاجلاً.' },
        { en: 'Needed service is unavailable locally: escalate referral and transport barriers.', ar: 'خدمة لازمة غير متاحة محلياً: صعّد عوائق الإحالة والنقل.' },
      ],
      selfCheck: [
        { q: 'Where does advanced synthesis start?', qAr: 'من أين يبدأ التركيب المتقدم؟', a: 'With the person: function, home, family, understanding and goals.', aAr: 'بالشخص: الوظيفة والمنزل والعائلة والفهم والأهداف.' },
        { q: 'Which tests should be ordered with limited resources?', qAr: 'أي فحوص يجب طلبها بموارد محدودة؟', a: 'Only those that could change management.', aAr: 'فقط التي قد تغيّر التدبير.' },
      ],
    },
  },
  'NV-L18-036': {
    caseStudy: {
      patient: 'In a final mock exam, questions mix a deteriorating patient, a privacy dilemma, a leadership conflict and a medicine calculation. The candidate must find the domain before choosing.',
      patientAr: 'في امتحان تجريبي أخير، تخلط الأسئلة مريضاً متدهوراً ومعضلة خصوصية وصراع قيادة وحساب دواء. يجب أن تجد المرشحة المجال قبل الاختيار.',
      vitals: [
        { label: 'Domains', labelAr: 'المجالات', value: 'Safety, person-centred, professionalism, leadership, systems' },
        { label: 'First action pattern', labelAr: 'نمط الفعل الأول', value: 'Assessment or escalation usually' },
        { label: 'Order', labelAr: 'الترتيب', value: 'Airway, breathing, circulation, disability, then rest' },
      ],
      reasoningEn: 'Questions circle a few domains: safety, person-centred care, professionalism, leadership and systems; naming the domain removes unsafe options quickly. For physical risk use airway, breathing, circulation, disability then everything else; for non-physical risk ask whether the patient is unsafe now and whether this is in my role.',
      reasoningAr: 'الأسئلة تدور حول مجالات قليلة: السلامة والرعاية المتمحورة حول الشخص والمهنية والقيادة والأنظمة؛ وتسمية المجال تزيل الخيارات غير الآمنة سريعاً. وللخطر الجسدي استخدم مجرى الهواء والتنفس والدورة والإعاقة ثم كل شيء آخر؛ وللخطر غير الجسدي اسأل ما إذا كان المريض غير آمن الآن وما إذا كان هذا في دوري.',
      steps: [
        { en: 'Name the domain before comparing options.', ar: 'سمِّ المجال قبل مقارنة الخيارات.' },
        { en: 'Remove unsafe and out-of-role options first.', ar: 'أزل الخيارات غير الآمنة وخارج الدور أولاً.' },
        { en: 'For physical deterioration, order by ABCDE.', ar: 'للتدهور الجسدي، رتّب بـ ABCDE.' },
        { en: 'Expect first action to be assessment or escalation in most stems.', ar: 'توقع أن يكون الفعل الأول تقييماً أو تصعيداً في معظم الجذوع.' },
        { en: 'After failure or error, review by domain and rebuild weak areas.', ar: 'بعد رسوب أو خطأ، راجع بالمجال وأعد بناء المناطق الضعيفة.' },
      ],
      mistakes: [
        { en: 'Comparing options before identifying safety and domain.', ar: 'مقارنة الخيارات قبل تحديد السلامة والمجال.' },
        { en: 'Choosing a leadership or documentation action while airway is at risk.', ar: 'اختيار فعل قيادة أو توثيق بينما مجرى الهواء في خطر.' },
        { en: 'Treating one failed mock as final readiness evidence either way.', ar: 'اعتبار امتحان تجريبي راسب واحد دليل جاهزية نهائياً في أي اتجاه.' },
      ],
      escalate: [
        { en: 'In real practice the patient is unsafe now: escalate before any exam-style debate.', ar: 'في الممارسة الحقيقية المريض غير آمن الآن: صعّد قبل أي جدل بأسلوب امتحان.' },
        { en: 'A professionalism dilemma involves harm or dishonesty: escalate through governance.', ar: 'معضلة مهنية تشمل ضرراً أو عدم صدق: صعّد عبر الحوكمة.' },
        { en: 'Repeated failure in one domain: seek educator plan rather than more random questions.', ar: 'رسوب متكرر في مجال واحد: اطلب خطة معلم بدل أسئلة عشوائية أكثر.' },
      ],
      selfCheck: [
        { q: 'What two questions govern non-physical risk items?', qAr: 'ما السؤالان اللذان يحكمان بنود الخطر غير الجسدي؟', a: 'Is the patient unsafe now, and is this in my role?', aAr: 'هل المريض غير آمن الآن، وهل هذا في دوري؟' },
        { q: 'What is usually the first action?', qAr: 'ما الفعل الأول عادة؟', a: 'Assessment or escalation.', aAr: 'التقييم أو التصعيد.' },
      ],
    },
  },
};
