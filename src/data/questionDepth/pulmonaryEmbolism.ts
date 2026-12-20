/**
 * Phase 23 question depth — quiz-NV-L08-012 (Pulmonary Embolism).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts belong to the local protocol and the prescriber. Draft study
 * material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const PULMONARY_EMBOLISM_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  'q-L08-012-01': {
    vignette: { en: 'A patient recovering from hip surgery develops a swollen, painful calf, then sudden breathlessness the next day.', ar: 'مريض يتعافى من جراحة ورك يصاب بسمانة متورمة مؤلمة ثم ضيق نفس مفاجئ في اليوم التالي.' },
    optionRationales: [
      { en: 'Correct — most pulmonary emboli start as deep vein thrombosis in the legs; clot breaks off, travels through the right heart and lodges in the pulmonary arteries.', ar: 'صحيح — معظم الجلطات الرئوية تبدأ كتخثر وريدي عميق في الساقين؛ تنفصل الجلطة وتمر بالقلب الأيمن وتستقر في الشرايين الرئوية.' },
      { en: 'Brain emboli travel in arteries to the brain itself; the brain is a destination for emboli, not the usual source of a lung clot.', ar: 'جلطات الدماغ تسير في الشرايين إلى الدماغ نفسه؛ الدماغ وجهة للجلطات لا المصدر المعتاد لجلطة الرئة.' },
      { en: 'The kidney filters blood and can be damaged by emboli, but kidney veins are not the common source of pulmonary embolism.', ar: 'الكلية ترشح الدم وقد تتضرر بالجلطات، لكن أوردة الكلية ليست المصدر الشائع للجلطة الرئوية.' },
      { en: 'Liver disease affects clotting, yet clots reaching the lungs overwhelmingly come from the deep leg veins, not the liver.', ar: 'مرض الكبد يؤثر في التجلط، لكن الجلطات الواصلة للرئتين تأتي غالباً من أوردة الساق العميقة لا الكبد.' },
    ],
  },
  'q-L08-012-02': {
    vignette: { en: 'On the ward a patient who was comfortable an hour ago is now gasping and clutching the bed rails, frightened.', ar: 'في الجناح مريض كان مرتاحاً قبل ساعة يلهث الآن ويمسك قضبان السرير خائفاً.' },
    optionRationales: [
      { en: 'Gradual hearing loss points to ear or nerve problems; it has no link with a clot suddenly blocking lung blood flow.', ar: 'فقدان السمع التدريجي يشير لمشاكل أذن أو عصب؛ لا علاقة له بجلطة تسد تدفق دم الرئة فجأة.' },
      { en: 'Correct — sudden breathlessness is the hallmark: blocked pulmonary arteries leave ventilated lung unperfused, so oxygen falls abruptly.', ar: 'صحيح — ضيق النفس المفاجئ هو العلامة المميزة: شرايين رئوية مسدودة تترك رئة مهواة بلا تروية فيهبط الأكسجين فجأة.' },
      { en: 'A rash suggests skin, allergy or infection causes; pulmonary embolism does not present with a rash as its typical symptom.', ar: 'الطفح يشير لأسباب جلدية أو حساسية أو عدوى؛ الجلطة الرئوية لا تظهر بطفح كعرض نموذجي.' },
      { en: 'Itching belongs to allergy or skin conditions; it does not signal obstructed blood flow through the lungs.', ar: 'الحكة تخص الحساسية أو حالات الجلد؛ لا تدل على انسداد تدفق الدم عبر الرئتين.' },
    ],
  },
  'q-L08-012-03': {
    vignette: { en: 'The team suspects pulmonary embolism and needs imaging that will prove or exclude the diagnosis before committing to treatment.', ar: 'يشتبه الفريق في جلطة رئوية ويحتاج تصويراً يثبت التشخيص أو ينفيه قبل الالتزام بالعلاج.' },
    optionRationales: [
      { en: 'Spirometry measures airflow in airways disease such as asthma or COPD; it cannot show a clot inside pulmonary arteries.', ar: 'قياس التنفس يقيس تدفق الهواء في أمراض مجرى الهواء كالربو؛ لا يستطيع إظهار جلطة داخل الشرايين الرئوية.' },
      { en: 'Skin tests identify allergies; they give no information about clots in the lung circulation.', ar: 'اختبارات الجلد تحدد الحساسية؛ لا تعطي معلومة عن جلطات في دورة الرئة الدموية.' },
      { en: 'Correct — CT pulmonary angiography images the pulmonary arteries directly and shows filling defects where clot blocks contrast flow.', ar: 'صحيح — تصوير الشرايين الرئوية المقطعي يصور الشرايين الرئوية مباشرة ويظهر عيوب امتلاء حيث تسد الجلطة تدفق الصبغة.' },
      { en: 'Urinalysis examines urine for infection, blood or protein; it cannot confirm or exclude a pulmonary embolism.', ar: 'تحليل البول يفحص البول عن عدوى أو دم أو بروتين؛ لا يستطيع تأكيد جلطة رئوية أو نفيها.' },
    ],
  },
  'q-L08-012-04': {
    vignette: { en: 'A breathless patient with suspected embolism has low oxygen saturation, and the nurse applies oxygen while help arrives.', ar: 'مريض ضيق النفس باشتباه جلطة لديه تشبع أكسجين منخفض، وتضع الممرضة الأكسجين أثناء وصول المساعدة.' },
    optionRationales: [
      { en: 'Oxygen does not lower blood sugar; glucose is managed with insulin, food and monitoring, not inspired oxygen.', ar: 'الأكسجين لا يخفض سكر الدم؛ يُدار الجلوكوز بالإنسولين والطعام والمراقبة لا بالأكسجين المستنشق.' },
      { en: 'Fever is treated by finding its cause and antipyretics when prescribed; oxygen is not a fever treatment.', ar: 'الحمى تُعالج بإيجاد سببها وخافضات الحرارة عند وصفها؛ الأكسجين ليس علاجاً للحمى.' },
      { en: 'A fast heart rate here compensates for low oxygen; oxygen treats the cause rather than directly slowing the heart.', ar: 'سرعة القلب هنا تعوض نقص الأكسجين؛ الأكسجين يعالج السبب بدل إبطاء القلب مباشرة.' },
      { en: 'Correct — oxygen corrects hypoxaemia from ventilation-perfusion mismatch while the clot itself is treated with anticoagulation or reperfusion.', ar: 'صحيح — الأكسجين يصحح نقص أكسجين الدم من عدم تطابق التهوية والتروية بينما تُعالج الجلطة نفسها بمضاد تجلط أو إعادة تروية.' },
    ],
  },
  'q-L08-012-05': {
    vignette: { en: 'A patient with sudden breathlessness becomes pale, sweaty and faint, and the neck veins look visibly distended.', ar: 'مريض بضيق نفس مفاجئ يصبح شاحباً متعرقاً وشبه مغمي عليه، وأوردة الرقبة منتفخة بوضوح.' },
    optionRationales: [
      { en: 'Correct — hypotension with raised jugular venous pressure means the right ventricle is failing against the blocked lung circulation: massive embolism with shock.', ar: 'صحيح — هبوط ضغط مع ارتفاع ضغط الوريد الوداجي يعني فشل البطين الأيمن أمام دورة رئة مسدودة: جلطة ضخمة مع صدمة.' },
      { en: 'A mild cough alone is non-specific and does not signal circulatory collapse from a massive embolism.', ar: 'سعال خفيف وحده غير محدد ولا يدل على انهيار دورة دموية من جلطة ضخمة.' },
      { en: 'Normal blood pressure argues against massive embolism, which is defined by haemodynamic instability and shock.', ar: 'ضغط دم طبيعي ينفي الجلطة الضخمة، المعرفة بعدم استقرار الدورة الدموية والصدمة.' },
      { en: 'Warm calves may reflect local inflammation or a leg clot, but they say nothing about right heart failure or shock.', ar: 'سمانتان دافئتان قد تعكسان التهاباً موضعياً أو جلطة ساق، لكنهما لا تقولان شيئاً عن فشل القلب الأيمن أو الصدمة.' },
    ],
  },
  'q-L08-012-06': {
    vignette: { en: 'Imaging confirms a pulmonary embolism in a patient whose blood pressure and oxygen are stable on the ward.', ar: 'يؤكد التصوير جلطة رئوية في مريض ضغط دمه وأكسجينه مستقران في الجناح.' },
    optionRationales: [
      { en: 'Antibiotics treat bacterial infection; they do not stop a clot extending or new clots forming in the lungs.', ar: 'المضادات الحيوية تعالج عدوى بكتيرية؛ لا توقف امتداد جلطة أو تكون جلطات جديدة في الرئتين.' },
      { en: 'Correct — anticoagulation is first-line when stable: it prevents clot extension and recurrence while the body gradually dissolves the existing clot.', ar: 'صحيح — مضاد التجلط هو الخط الأول عند الاستقرار: يمنع امتداد الجلطة وتكرارها بينما يذيب الجسم الجلطة الموجودة تدريجياً.' },
      { en: 'A beta blocker slows the heart and can worsen a strained right ventricle; it has no action against the clot.', ar: 'حاصر بيتا يبطئ القلب وقد يفاقم بطيناً أيمن مجهداً؛ لا أثر له ضد الجلطة.' },
      { en: 'Antihistamines treat allergy symptoms; they neither dissolve clot nor prevent it growing.', ar: 'مضادات الهيستامين تعالج أعراض الحساسية؛ لا تذيب جلطة ولا تمنع نموها.' },
    ],
  },
  'q-L08-012-07': {
    vignette: { en: 'A patient with confirmed embolism is in shock despite oxygen, and the emergency team discusses restoring lung blood flow immediately.', ar: 'مريض بجلطة مؤكدة في صدمة رغم الأكسجين، ويناقش فريق الطوارئ استعادة تدفق دم الرئة فوراً.' },
    optionRationales: [
      { en: 'Paracetamol relieves pain and fever only; it cannot reopen blocked pulmonary arteries or reverse shock.', ar: 'الباراسيتامول يخفف الألم والحمى فقط؛ لا يستطيع فتح شرايين رئوية مسدودة أو عكس الصدمة.' },
      { en: 'Metoprolol slows and weakens heart contraction, which can collapse a right ventricle already failing against the clot.', ar: 'الميتوبرولول يبطئ انقباض القلب ويضعفه، وقد ينهار بطين أيمن فاشل أصلاً أمام الجلطة.' },
      { en: 'Correct — with shock, a thrombolytic such as alteplase rapidly dissolves clot and restores flow, accepting bleeding risk because the embolism is life-threatening.', ar: 'صحيح — مع الصدمة، مذيب جلطة كالألتيبلاز يذيب الجلطة بسرعة ويعيد التدفق، مع قبول خطر النزيف لأن الجلطة مهددة للحياة.' },
      { en: 'Omeprazole reduces stomach acid; it has no role in dissolving a pulmonary clot or treating shock.', ar: 'الأوميبرازول يقلل حمض المعدة؛ لا دور له في إذابة جلطة رئوية أو علاج صدمة.' },
    ],
  },
  'q-L08-012-08': {
    vignette: { en: 'Before ordering tests, the clinician scores leg signs, heart rate, previous clots and how likely embolism is versus other diagnoses.', ar: 'قبل طلب الفحوص، يقيّم الطبيب علامات الساق ونبض القلب وجلطات سابقة ومدى احتمال الجلطة مقابل تشخيصات أخرى.' },
    optionRationales: [
      { en: 'Pain severity is scored with pain scales; the Wells score contains no pain rating at all.', ar: 'شدة الألم تُقيّم بمقاييس ألم؛ مقياس ويلز لا يحتوي تقييم ألم إطلاقاً.' },
      { en: 'Consciousness is assessed with AVPU or Glasgow Coma Scale, not with a venous thromboembolism score.', ar: 'الوعي يُقيّم بـ AVPU أو مقياس غلاسكو، لا بمقياس انصمام خثاري وريدي.' },
      { en: 'Nutrition screening uses tools such as MUST; Wells items are all about clot probability.', ar: 'فحص التغذية يستخدم أدوات كـ MUST؛ بنود ويلز كلها عن احتمال الجلطة.' },
      { en: 'Correct — Wells estimates pre-test probability of venous thromboembolism, guiding whether D-dimer or direct imaging is the right next step.', ar: 'صحيح — ويلز يقدر الاحتمال قبل الفحص للانصمام الخثاري الوريدي، موجهاً ما إذا كان D-dimer أو التصوير المباشر هو الخطوة التالية.' },
    ],
  },
  'q-L08-012-09': {
    vignette: { en: 'A breathless patient keeps sliding flat in bed and becomes more distressed each time the head of the bed is lowered.', ar: 'مريض ضيق النفس ينزلق مستلقياً في السرير ويزداد ضيقه كلما خُفض رأس السرير.' },
    optionRationales: [
      { en: 'Correct — sitting semi-upright lets the diaphragm descend and improves ventilation and comfort in acute breathlessness.', ar: 'صحيح — الجلوس شبه منتصب يسمح للحجاب الحاجز بالنزول ويحسن التهوية والراحة في ضيق النفس الحاد.' },
      { en: 'Lying flat pushes abdominal contents against the diaphragm and typically worsens breathlessness.', ar: 'الاستلقاء المسطح يدفع محتويات البطن ضد الحجاب الحاجز ويزيد ضيق النفس عادة.' },
      { en: 'Head-down positioning further restricts breathing and raises aspiration risk; it never eases dyspnoea.', ar: 'وضع الرأس لأسفل يقيد التنفس أكثر ويرفع خطر الشفط؛ لا يخفف ضيق النفس أبداً.' },
      { en: 'Prone positioning is a specialist ventilation strategy in critical care, not the general ward position for easing breathing.', ar: 'الوضع المنبطح استراتيجية تهوية تخصصية في العناية الحرجة، لا وضع الجناح العام لتخفيف التنفس.' },
    ],
  },
  'q-L08-012-10': {
    vignette: { en: 'Suspicion of embolism is high, the scanner is busy for hours, and the patient has no bleeding risk that forbids treatment.', ar: 'اشتباه الجلطة عالٍ، والماسح مشغول لساعات، والمريض بلا خطر نزيف يمنع العلاج.' },
    optionRationales: [
      { en: 'Waiting untreated lets the clot extend or embolise again; delay is dangerous when suspicion is high.', ar: 'الانتظار بلا علاج يسمح للجلطة بالامتداد أو الانصمام مجدداً؛ التأخير خطير عند اشتباه عالٍ.' },
      { en: 'Correct — when suspicion is high and imaging is delayed, anticoagulation is started before the scan if there is no contraindication.', ar: 'صحيح — عند اشتباه عالٍ وتأخر تصوير، يبدأ مضاد التجلط قبل الماسح إن لم يوجد مانع.' },
      { en: 'Antibiotics alone treat infection, not clot; giving only antibiotics leaves the embolism untreated.', ar: 'المضادات الحيوية وحدها تعالج عدوى لا جلطة؛ إعطاؤها فقط يترك الجلطة بلا علاج.' },
      { en: 'Discharge with suspected embolism risks sudden deterioration at home without treatment or monitoring.', ar: 'الخروج مع اشتباه جلطة يخاطر بتدهور مفاجئ في المنزل بلا علاج أو مراقبة.' },
    ],
  },
  'q-L08-012-11': {
    vignette: { en: 'A hypotensive patient with embolism receives a large rapid fluid bolus, then becomes more breathless with distended neck veins.', ar: 'مريض هابط الضغط بجلطة يتلقى دفعة سوائل كبيرة سريعة، ثم يزداد ضيق نفسه مع أوردة رقبة منتفخة.' },
    optionRationales: [
      { en: 'Fluids do not cause hypoglycaemia, and low glucose would not explain distended neck veins and worsening breathlessness.', ar: 'السوائل لا تسبب هبوط سكر، والسكر المنخفض لا يفسر أوردة رقبة منتفخة وضيق نفس متفاقماً.' },
      { en: 'Worsening after fluids is a warning sign of right heart overload, never a normal response to accept.', ar: 'التفاقم بعد السوائل علامة تحذير من حمل زائد على القلب الأيمن، لا استجابة طبيعية تُقبل أبداً.' },
      { en: 'Correct — excess fluid overdistends the already failing right ventricle, shifts the septum and reduces left heart filling, so output falls further.', ar: 'صحيح — سوائل زائدة تمدد البطين الأيمن الفاشل أصلاً وتزيح الحاجز وتقلل امتلاء القلب الأيسر فيهبط الناتج أكثر.' },
      { en: 'Allergy to crystalloid fluid is not the mechanism; the picture is mechanical right ventricular overload.', ar: 'حساسية لسائل بلوري ليست الآلية؛ الصورة حمل ميكانيكي زائد على البطين الأيمن.' },
    ],
  },
  'q-L08-012-12': {
    vignette: { en: 'Four call bells ring together on a surgical ward, and the nurse must choose whose assessment cannot wait.', ar: 'أربعة أجراس نداء ترن معاً في جناح جراحي، وعلى الممرضة اختيار من لا يحتمل تقييمه الانتظار.' },
    optionRationales: [
      { en: 'Leg swelling alone needs assessment for deep vein thrombosis, but it is not immediately life-threatening like shock with hypoxia.', ar: 'تورم ساق وحده يحتاج تقييم تخثر وريدي عميق، لكنه ليس مهدداً للحياة فوراً كصدمة مع نقص أكسجين.' },
      { en: 'Calf pain over days may be a leg clot and matters, yet stable symptoms wait behind a crashing patient.', ar: 'ألم سمانة عبر أيام قد يكون جلطة ساق ويهم، لكن أعراضاً مستقرة تنتظر خلف مريض ينهار.' },
      { en: 'A question about stockings is education that can safely wait until unstable patients are assessed.', ar: 'سؤال عن جوارب تثقيف يمكنه الانتظار بأمان حتى يُقيّم المرضى غير المستقرين.' },
      { en: 'Correct — sudden dyspnoea with hypotension and low saturation after surgery suggests massive embolism: assess first, call for help and resuscitate.', ar: 'صحيح — ضيق نفس مفاجئ مع هبوط ضغط وتشبع منخفض بعد جراحة يشير لجلطة ضخمة: قيّم أولاً واطلب مساعدة وأنعش.' },
    ],
  },
};
