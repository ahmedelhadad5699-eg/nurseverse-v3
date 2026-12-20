// NurseVerse V3 — Disease library detail for every entry in diseases.ts.
// Each disease gets the same complete structure Ahmed approved on the STEMI
// detail screen: key signs & symptoms, nursing management/priorities and an
// exam tip — English first, Arabic explanation directly underneath each line
// (guardrails §6). The distinctive presentation itself stays in diseases.ts.
// No doses and no invented statistics: medicines are named by class/purpose
// only and always "as prescribed"; local protocols govern actual treatment.

/** [English, Arabic underneath] */
export type BilingualLine = readonly [string, string];

export interface DiseaseDetail {
  signs: BilingualLine[];
  management: BilingualLine[];
  examTip: BilingualLine;
}

export const DISEASE_DETAILS: Record<string, DiseaseDetail> = {
  // ---- Cardiovascular -------------------------------------------------------
  'cv-01': {
    signs: [
      ['Crushing central chest pain radiating to the left arm or jaw', 'ألم صدر مركزي ساحق ينتشر للذراع اليسرى أو الفك'],
      ['Sweating, nausea, breathlessness and a sense of doom', 'تعرق وغثيان وضيق نفس وإحساس بقرب الموت'],
      ['ST elevation on ECG with raised troponin', 'ارتفاع ST في رسم القلب مع ارتفاع التروبونين'],
    ],
    management: [
      ['Call for help, keep the patient resting and attach continuous ECG monitoring', 'اطلب المساعدة، خلّي المريض مرتاحاً ووصّله بمراقبة رسم قلب مستمرة'],
      ['12-lead ECG immediately and IV access; give prescribed aspirin, nitrates and pain relief, oxygen only if hypoxic', 'رسم قلب 12 قطباً فوراً ووصول وريدي؛ أعطِ الأسبرين والنيترات ومسكن الألم كما وُصفت، والأكسجين فقط عند نقصه'],
      ['Prepare urgently for reperfusion (PCI or thrombolysis) per protocol — time is muscle', 'جهّز فوراً لإعادة التروية (قسطرة أو مذيب جلطة) حسب البروتوكول — الوقت عضلة'],
      ['Watch for arrhythmias, heart failure and recurrent pain; reassess vital signs often', 'راقب اضطراب النظم وقصور القلب وعودة الألم؛ وأعد تقييم العلامات الحيوية باستمرار'],
    ],
    examTip: ['Crushing chest pain + ST elevation + raised troponin = STEMI; the priority is reperfusion, not waiting for troponin.', 'ألم ساحق + ارتفاع ST + تروبونين مرتفع = STEMI؛ والأولوية إعادة التروية لا انتظار التروبونين.'],
  },
  'cv-02': {
    signs: [
      ['Chest pain at rest, prolonged or increasing in pattern', 'ألم صدر في الراحة، مطوّل أو متزايد النمط'],
      ['Sweating, nausea and breathlessness during pain', 'تعرق وغثيان وضيق نفس أثناء الألم'],
      ['Troponin raised in NSTEMI; ECG may show ST depression or T-wave changes, no ST elevation', 'التروبونين مرتفع في NSTEMI؛ وقد يظهر انخفاض ST أو تغير موجة T دون ارتفاع ST'],
    ],
    management: [
      ['Rest, continuous ECG monitoring and a 12-lead ECG; repeat ECG if pain recurs', 'راحة ومراقبة رسم قلب مستمرة ورسم 12 قطباً؛ ويُعاد الرسم عند عودة الألم'],
      ['IV access and prescribed antiplatelet/anticoagulant therapy; serial troponin as ordered', 'وصول وريدي وعلاج مضاد للصفائح/للتجلط كما وُصف؛ وتروبونين متسلسل حسب الطلب'],
      ['Assess pain, blood pressure and rhythm often; escalate ongoing pain or instability', 'قيّم الألم والضغط والنظم باستمرار؛ وصعّد عند استمرار الألم أو عدم الاستقرار'],
    ],
    examTip: ['Pain at rest separates unstable angina/NSTEMI from stable angina; raised troponin separates NSTEMI from unstable angina.', 'الألم في الراحة يفرّق الذبحة غير المستقرة/NSTEMI عن المستقرة؛ والتروبونين المرتفع يفرّق NSTEMI عن الذبحة غير المستقرة.'],
  },
  'cv-03': {
    signs: [
      ['Chest tightness brought on by exertion or emotion', 'ضيق صدر يظهر مع المجهود أو الانفعال'],
      ['Relieved within minutes by rest or prescribed nitroglycerin', 'يزول خلال دقائق بالراحة أو النيتروجلسرين الموصوف'],
      ['May radiate to arm, neck or jaw with breathlessness', 'قد ينتشر للذراع أو الرقبة أو الفك مع ضيق نفس'],
    ],
    management: [
      ['Stop activity, sit the patient down and assess pain and vital signs', 'أوقف النشاط وأجلس المريض وقيّم الألم والعلامات الحيوية'],
      ['Give prescribed nitroglycerin as directed and reassess; escalate pain that does not settle', 'أعطِ النيتروجلسرين كما وُصف وأعد التقييم؛ وصعّد الألم الذي لا يهدأ'],
      ['Teach trigger avoidance, prescribed preventive medicines and when to seek urgent help', 'علّم تجنب المحفزات والأدوية الوقائية الموصوفة ومتى يطلب مساعدة عاجلة'],
    ],
    examTip: ['Exertional pain relieved by rest = stable angina; pain at rest or not relieved means treat as acute coronary syndrome.', 'ألم مع المجهود يزول بالراحة = ذبحة مستقرة؛ والألم في الراحة أو الذي لا يزول يُعامل كمتلازمة تاجية حادة.'],
  },
  'cv-04': {
    signs: [
      ['Orthopnea, paroxysmal nocturnal dyspnea and exertional breathlessness', 'ضيق نفس عند الاستلقاء وضيق ليلي مفاجئ وضيق مع المجهود'],
      ['Ankle edema, weight gain and raised jugular venous pressure', 'تورم كاحل وزيادة وزن واحتقان أوردة الرقبة'],
      ['Fatigue, crackles at lung bases and reduced exercise tolerance', 'إرهاق وخشخشة في قاعدتي الرئتين وضعف تحمل المجهود'],
    ],
    management: [
      ['Sit upright, monitor oxygen saturation, respiratory rate and lung sounds', 'أجلس المريض منتصباً وراقب تشبع الأكسجين ومعدل التنفس وأصوات الرئة'],
      ['Strict intake/output, daily weights and prescribed diuretics; check electrolytes and renal function', 'حساب دقيق للسوائل الداخلة والخارجة ووزن يومي ومدرات كما وُصفت؛ وافحص الأملاح ووظائف الكلى'],
      ['Teach low-salt diet, fluid guidance, medicine adherence and red-flag symptoms', 'علّم قلة الملح وإرشادات السوائل والالتزام بالدواء وعلامات الخطر'],
    ],
    examTip: ['Orthopnea + PND + edema + raised JVP is the heart-failure pattern; daily weight is the key home monitor.', 'ضيق الاستلقاء + PND + تورم + احتقان رقبة هو نمط قصور القلب؛ والوزن اليومي أهم متابعة منزلية.'],
  },
  'cv-05': {
    signs: [
      ['Sudden severe breathlessness, worse lying flat', 'ضيق نفس شديد مفاجئ يزيد مع الاستلقاء'],
      ['Pink frothy sputum and widespread crackles', 'بلغم وردي رغوي وخشخشة منتشرة'],
      ['Anxiety, sweating, tachycardia and falling oxygen saturation', 'قلق وتعرق وتسارع قلب وانخفاض تشبع الأكسجين'],
    ],
    management: [
      ['Sit fully upright with legs dependent, call for urgent help and give oxygen as prescribed', 'أجلسه منتصباً تماماً مع تدلي الساقين، اطلب مساعدة عاجلة وأعطِ الأكسجين كما وُصف'],
      ['Continuous monitoring of saturation, breathing, blood pressure and urine output', 'مراقبة مستمرة للتشبع والتنفس والضغط وكمية البول'],
      ['Give prescribed diuretics/vasodilators and prepare for ventilatory support if worsening', 'أعطِ المدرات/موسعات الأوعية الموصوفة وجهّز لدعم تنفسي عند التدهور'],
    ],
    examTip: ['Pink frothy sputum + crackles + orthopnea = acute pulmonary edema; sitting upright is the first nursing action.', 'بلغم وردي رغوي + خشخشة + ضيق استلقاء = وذمة رئوية حادة؛ والجلوس منتصباً أول إجراء تمريضي.'],
  },
  'cv-06': {
    signs: [
      ['Sharp chest pain worse lying flat, better sitting and leaning forward', 'ألم صدر حاد يزيد مستلقياً ويتحسن جالساً منحنياً للأمام'],
      ['Pericardial friction rub and fever', 'صوت احتكاك التامور وحمى'],
      ['Pain may radiate to the trapezius ridge; breathlessness when flat', 'قد ينتشر الألم لعضلة شبه المنحرفة؛ وضيق نفس عند الاستلقاء'],
    ],
    management: [
      ['Position sitting and leaning forward; assess pain, breathing and vital signs', 'ضع المريض جالساً منحنياً للأمام؛ وقيّم الألم والتنفس والعلامات الحيوية'],
      ['ECG and monitoring as ordered; give prescribed anti-inflammatory/pain medicines', 'رسم قلب ومراقبة حسب الطلب؛ وأعطِ مضادات الالتهاب/المسكنات الموصوفة'],
      ['Watch for tamponade signs: falling blood pressure, rising neck veins, muffled heart sounds', 'راقب علامات الدكاك: هبوط الضغط وارتفاع أوردة الرقبة وخفوت أصوات القلب'],
    ],
    examTip: ['Pain better leaning forward + friction rub = pericarditis; pain worse with exertion points to angina instead.', 'ألم يتحسن بالانحناء للأمام + احتكاك = التهاب تامور؛ والألم الذي يزيد بالمجهود يشير للذبحة.'],
  },
  'cv-07': {
    signs: [
      ['Beck triad: hypotension, raised jugular venous pressure, muffled heart sounds', 'ثالوث بيك: هبوط ضغط واحتقان أوردة الرقبة وخفوت أصوات القلب'],
      ['Tachycardia, breathlessness and anxiety', 'تسارع قلب وضيق نفس وقلق'],
      ['Pulsus paradoxus: pulse weakens on inspiration', 'نبض متناقض: يضعف النبض مع الشهيق'],
    ],
    management: [
      ['Call emergency help, keep monitored and give oxygen as prescribed', 'اطلب مساعدة طارئة وأبقِ المراقبة وأعطِ الأكسجين كما وُصف'],
      ['IV access and prescribed fluids to support filling while preparing for drainage', 'وصول وريدي وسوائل موصوفة لدعم الامتلاء أثناء التجهيز للتصريف'],
      ['Prepare for urgent pericardiocentesis; reassess blood pressure and perfusion continuously', 'جهّز لبزل التامور العاجل؛ وأعد تقييم الضغط والتروية باستمرار'],
    ],
    examTip: ['Beck triad = tamponade until proven otherwise; the definitive treatment is draining the pericardial fluid.', 'ثالوث بيك = دكاك حتى يثبت العكس؛ والعلاج الحاسم تصريف سائل التامور.'],
  },
  'cv-08': {
    signs: [
      ['Sudden tearing chest pain radiating to the back', 'ألم صدر ممزق مفاجئ ينتشر للظهر'],
      ['Blood-pressure or pulse difference between arms', 'اختلاف الضغط أو النبض بين الذراعين'],
      ['Sweating, anxiety and possible stroke or limb ischemia signs', 'تعرق وقلق واحتمال علامات سكتة أو نقص تروية طرف'],
    ],
    management: [
      ['Keep the patient still and calm, call emergency help and monitor ECG and blood pressure in both arms', 'أبقِ المريض ساكناً وهادئاً، اطلب مساعدة طارئة وراقب رسم القلب والضغط في الذراعين'],
      ['Large-bore IV access, blood samples and cross-match as ordered; nothing by mouth', 'وصول وريدي واسع وعينات دم وتوافق دم حسب الطلب؛ ولا شيء بالفم'],
      ['Give prescribed heart-rate/blood-pressure control and pain relief; prepare for imaging or surgery', 'أعطِ التحكم الموصوف في النبض والضغط وتسكين الألم؛ وجهّز للتصوير أو الجراحة'],
    ],
    examTip: ['Tearing pain to the back + arm pressure difference = dissection; do not give thrombolytics or anticoagulants.', 'ألم ممزق للظهر + اختلاف ضغط الذراعين = تسلخ؛ ولا تُعطَ مذيبات جلطة أو مضادات تجلط.'],
  },
  'cv-09': {
    signs: [
      ['Pulsatile abdominal mass, often found incidentally', 'كتلة بطنية نابضة تُكتشف غالباً بالصدفة'],
      ['Abdominal or back pain if expanding', 'ألم بطن أو ظهر عند التمدد'],
      ['Rupture: sudden severe pain, hypotension and collapse', 'التمزق: ألم شديد مفاجئ وهبوط ضغط وانهيار'],
    ],
    management: [
      ['Do not press deeply on the abdomen; monitor vital signs and pain', 'لا تضغط بعمق على البطن؛ وراقب العلامات الحيوية والألم'],
      ['IV access, blood samples and cross-match; keep nil by mouth if rupture is suspected', 'وصول وريدي وعينات وتوافق دم؛ وصيام عند اشتباه التمزق'],
      ['Escalate immediately for sudden pain or falling blood pressure and prepare for surgery', 'صعّد فوراً عند ألم مفاجئ أو هبوط ضغط وجهّز للجراحة'],
    ],
    examTip: ['Pulsatile mass + hypotension + back/abdominal pain = ruptured AAA until proven otherwise.', 'كتلة نابضة + هبوط ضغط + ألم ظهر/بطن = تمزق تمدد أورطي حتى يثبت العكس.'],
  },
  'cv-10': {
    signs: [
      ['Fever with a new or changing heart murmur', 'حمى مع نفخة قلبية جديدة أو متغيرة'],
      ['Janeway lesions, Osler nodes and splinter hemorrhages', 'بقع جانواي وعقد أوسلر ونزيف شظوي تحت الأظافر'],
      ['Fatigue, night sweats, weight loss and possible embolic signs', 'إرهاق وتعرق ليلي ونقص وزن واحتمال علامات انصمام'],
    ],
    management: [
      ['Take blood cultures as ordered before prescribed antibiotics when possible', 'خذ مزارع دم حسب الطلب قبل المضادات الموصوفة متى أمكن'],
      ['Monitor temperature, heart rhythm, breathing and signs of heart failure or embolism', 'راقب الحرارة ونظم القلب والتنفس وعلامات قصور القلب أو الانصمام'],
      ['Teach dental hygiene and to report fever; reinforce completing the full antibiotic course', 'علّم نظافة الأسنان والإبلاغ عن الحمى؛ وأكّد إكمال كورس المضاد كاملاً'],
    ],
    examTip: ['Fever + new murmur + peripheral stigmata = infective endocarditis; blood cultures before antibiotics is the tested step.', 'حمى + نفخة جديدة + علامات طرفية = التهاب شغاف؛ ومزارع الدم قبل المضاد هي الخطوة الممتحنة.'],
  },
  'cv-11': {
    signs: [
      ['Irregularly irregular pulse with absent P waves', 'نبض غير منتظم تماماً وغياب موجة P'],
      ['Palpitations, breathlessness, fatigue or dizziness', 'خفقان وضيق نفس وإرهاق أو دوخة'],
      ['May present with stroke from atrial clot', 'قد يظهر بسكتة من جلطة أذينية'],
    ],
    management: [
      ['Monitor ECG, pulse rate/rhythm, blood pressure and symptoms', 'راقب رسم القلب ومعدل/نظم النبض والضغط والأعراض'],
      ['Give prescribed rate-control and anticoagulant medicines; watch for bleeding', 'أعطِ أدوية التحكم في المعدل ومضادات التجلط الموصوفة؛ وراقب النزيف'],
      ['Teach pulse checking, anticoagulant safety and stroke warning signs', 'علّم قياس النبض وأمان مضادات التجلط وعلامات تحذير السكتة'],
    ],
    examTip: ['Irregularly irregular + no P waves = atrial fibrillation; remember stroke prevention with anticoagulation as prescribed.', 'غير منتظم تماماً + لا موجة P = رجفان أذيني؛ وتذكّر الوقاية من السكتة بمضاد التجلط الموصوف.'],
  },
  'cv-12': {
    signs: [
      ['Severe bradycardia with dizziness or syncope', 'بطء قلب شديد مع دوخة أو إغماء'],
      ['Fatigue, breathlessness and confusion if output falls', 'إرهاق وضيق نفس وتشوش عند نقص الناتج القلبي'],
      ['ECG: atria and ventricles beat independently', 'رسم القلب: الأذين والبطين ينبضان باستقلال'],
    ],
    management: [
      ['Continuous ECG and blood-pressure monitoring; keep the patient supine and supervised', 'مراقبة مستمرة لرسم القلب والضغط؛ والمريض مستلقٍ وتحت إشراف'],
      ['IV access and prescribed emergency medicines; prepare pacing equipment', 'وصول وريدي وأدوية طارئة موصوفة؛ وجهّز معدات تنظيم النبض'],
      ['Prepare for temporary/permanent pacemaker and teach device precautions after implant', 'جهّز لمنظم نبض مؤقت/دائم وعلّم احتياطات الجهاز بعد الزرع'],
    ],
    examTip: ['Bradycardia + syncope + AV dissociation = complete heart block; pacing is the definitive treatment.', 'بطء قلب + إغماء + انفصال أذيني بطيني = حصار كامل؛ ومنظم النبض هو العلاج الحاسم.'],
  },
  'cv-13': {
    signs: [
      ['Exertional breathlessness, chest pain or syncope in a young person', 'ضيق نفس أو ألم صدر أو إغماء مع المجهود عند شاب'],
      ['Murmur louder on standing/Valsalva, softer on squatting', 'نفخة تزيد وقوفاً/فالسالفا وتقل قرفصاء'],
      ['Palpitations; family history of sudden death', 'خفقان؛ وتاريخ عائلي لموت مفاجئ'],
    ],
    management: [
      ['Assess symptoms and vital signs; stop exertion and escalate syncope or chest pain', 'قيّم الأعراض والعلامات الحيوية؛ أوقف المجهود وصعّد الإغماء أو ألم الصدر'],
      ['ECG/echo preparation and prescribed medicines; maintain hydration as advised', 'تجهيز رسم القلب/الموجات والأدوية الموصوفة؛ والحفاظ على الترطيب كما يُنصح'],
      ['Teach activity limits set by cardiology and family screening importance', 'علّم حدود النشاط التي يحددها طبيب القلب وأهمية فحص العائلة'],
    ],
    examTip: ['Murmur louder on standing is the HCM discriminator — most other murmurs get softer.', 'النفخة التي تزيد وقوفاً هي مميّز تضخم عضلة القلب — معظم النفخات الأخرى تقل.'],
  },
  'cv-14': {
    signs: [
      ['SAD triad: syncope, angina and dyspnea on exertion', 'ثالوث SAD: إغماء وذبحة وضيق نفس مع المجهود'],
      ['Harsh systolic murmur radiating to the neck', 'نفخة انقباضية خشنة تنتشر للرقبة'],
      ['Slow-rising, weak pulse in severe disease', 'نبض بطيء الصعود ضعيف في الحالات الشديدة'],
    ],
    management: [
      ['Monitor exertional symptoms, blood pressure and rhythm; supervise activity', 'راقب أعراض المجهود والضغط والنظم؛ وأشرف على النشاط'],
      ['Give prescribed medicines cautiously and report dizziness or fainting', 'أعطِ الأدوية الموصوفة بحذر وأبلغ عن الدوخة أو الإغماء'],
      ['Prepare for echo and valve intervention assessment; teach endocarditis precautions', 'جهّز للموجات وتقييم تدخل الصمام؛ وعلّم احتياطات التهاب الشغاف'],
    ],
    examTip: ['Exertional syncope + systolic murmur to neck = aortic stenosis; symptoms mean severe disease needing referral.', 'إغماء مجهود + نفخة انقباضية للرقبة = تضيق أورطي؛ والأعراض تعني مرضاً شديداً يحتاج إحالة.'],
  },
  'cv-15': {
    signs: [
      ['Wide pulse pressure with bounding water-hammer pulse', 'ضغط نبضي واسع ونبض مطرقي قافز'],
      ['Early diastolic murmur', 'نفخة انبساطية مبكرة'],
      ['Breathlessness and palpitations, worse lying flat', 'ضيق نفس وخفقان يزيدان مع الاستلقاء'],
    ],
    management: [
      ['Monitor blood pressure, pulse character, breathing and heart-failure signs', 'راقب الضغط وطبيعة النبض والتنفس وعلامات قصور القلب'],
      ['Give prescribed medicines and prepare for echo/valve assessment', 'أعطِ الأدوية الموصوفة وجهّز للموجات/تقييم الصمام'],
      ['Teach reporting breathlessness, chest pain or fainting promptly', 'علّم الإبلاغ السريع عن ضيق النفس أو ألم الصدر أو الإغماء'],
    ],
    examTip: ['Wide pulse pressure + water-hammer pulse = aortic regurgitation; contrast the narrow pressure of aortic stenosis.', 'ضغط نبضي واسع + نبض مطرقي = قلس أورطي؛ وقارنه بضغط التضيق الأورطي الضيق.'],
  },
  'cv-16': {
    signs: [
      ['Diastolic murmur with opening snap', 'نفخة انبساطية مع صوت فتح'],
      ['Breathlessness, orthopnea and hemoptysis', 'ضيق نفس وضيق استلقاء ونفث دم'],
      ['Mitral facies and atrial fibrillation may occur', 'قد يحدث احمرار وجنتين ورجفان أذيني'],
    ],
    management: [
      ['Monitor breathing, saturation, rhythm and fluid status', 'راقب التنفس والتشبع والنظم وحالة السوائل'],
      ['Give prescribed rate-control/diuretic/anticoagulant medicines as ordered', 'أعطِ أدوية المعدل/المدرات/مضادات التجلط الموصوفة حسب الطلب'],
      ['Prepare for echo and valve procedure assessment; teach activity pacing', 'جهّز للموجات وتقييم إجراء الصمام؛ وعلّم تنظيم النشاط'],
    ],
    examTip: ['Opening snap + diastolic murmur = mitral stenosis, classically after rheumatic fever.', 'صوت فتح + نفخة انبساطية = تضيق ميترال، تقليدياً بعد الحمى الروماتيزمية.'],
  },
  'cv-17': {
    signs: [
      ['Holosystolic murmur radiating to the axilla', 'نفخة انقباضية شاملة تنتشر للإبط'],
      ['Breathlessness, fatigue and palpitations', 'ضيق نفس وإرهاق وخفقان'],
      ['Signs of heart failure in advanced disease', 'علامات قصور قلب في المرض المتقدم'],
    ],
    management: [
      ['Monitor breathing, rhythm, blood pressure and fluid balance', 'راقب التنفس والنظم والضغط وتوازن السوائل'],
      ['Give prescribed heart-failure medicines and prepare for echo assessment', 'أعطِ أدوية قصور القلب الموصوفة وجهّز لتقييم الموجات'],
      ['Teach daily weights, salt moderation and red-flag symptoms', 'علّم الوزن اليومي واعتدال الملح وعلامات الخطر'],
    ],
    examTip: ['Holosystolic murmur to axilla = mitral regurgitation; to the neck would suggest aortic stenosis.', 'نفخة شاملة للإبط = قلس ميترال؛ وللرقبة تشير لتضيق أورطي.'],
  },
  'cv-18': {
    signs: [
      ['Delta wave and short PR interval on ECG', 'موجة دلتا وقصر PR في رسم القلب'],
      ['Episodes of rapid palpitations, dizziness or syncope', 'نوبات خفقان سريع ودوخة أو إغماء'],
      ['May be asymptomatic until an arrhythmia occurs', 'قد يكون بلا أعراض حتى يحدث اضطراب نظم'],
    ],
    management: [
      ['Monitor ECG and symptoms during palpitations; record rhythm strips as ordered', 'راقب رسم القلب والأعراض أثناء الخفقان؛ وسجّل شرائط النظم حسب الطلب'],
      ['IV access and prescribed antiarrhythmic treatment; prepare cardioversion if unstable', 'وصول وريدي وعلاج مضاد لاضطراب النظم موصوف؛ وجهّز تقويم النظم عند عدم الاستقرار'],
      ['Teach trigger reporting and follow-up for ablation assessment', 'علّم الإبلاغ عن المحفزات والمتابعة لتقييم الكي'],
    ],
    examTip: ['Delta wave + short PR = WPW; in AF with WPW, AV-nodal blockers can be dangerous — escalate.', 'دلتا + PR قصير = WPW؛ وفي رجفان أذيني مع WPW حاصرات العقدة الأذينية البطينية خطرة — صعّد.'],
  },
  'cv-19': {
    signs: [
      ['Intermittent claudication: calf pain on walking, relieved by rest', 'عرج متقطع: ألم سمانة مع المشي يزول بالراحة'],
      ['Weak or absent peripheral pulses, cool pale leg', 'نبض طرفي ضعيف أو غائب وساق باردة شاحبة'],
      ['Hair loss, shiny skin and slow-healing foot wounds', 'فقدان شعر وجلد لامع وجروح قدم بطيئة الالتئام'],
    ],
    management: [
      ['Assess pulses, color, temperature, pain and skin integrity each shift', 'قيّم النبض واللون والحرارة والألم وسلامة الجلد كل وردية'],
      ['Encourage prescribed walking exercise, smoking cessation and foot protection', 'شجّع تمرين المشي الموصوف وترك التدخين وحماية القدم'],
      ['Give prescribed antiplatelet/statin therapy; escalate rest pain or a cold painful foot', 'أعطِ مضاد الصفائح/الستاتين الموصوف؛ وصعّد ألم الراحة أو قدماً باردة مؤلمة'],
    ],
    examTip: ['Claudication relieved by rest = PAD; pain at rest or tissue loss means critical ischemia.', 'عرج يزول بالراحة = مرض شرايين طرفية؛ وألم الراحة أو فقدان نسيج يعني إقفاراً حرجاً.'],
  },
  'cv-20': {
    signs: [
      ['One swollen leg with pain, redness and warmth', 'ساق واحدة متورمة مع ألم واحمرار وسخونة'],
      ['Calf tenderness; swelling difference between legs', 'ألم عند لمس السمانة؛ وفرق تورم بين الساقين'],
      ['Sudden breathlessness/chest pain suggests pulmonary embolism', 'ضيق نفس/ألم صدر مفاجئ يشير لانصمام رئوي'],
    ],
    management: [
      ['Measure and compare leg circumference; elevate the leg and assess pain', 'قس وقارن محيط الساق؛ ارفع الساق وقيّم الألم'],
      ['Give prescribed anticoagulation and monitor for bleeding', 'أعطِ مضاد التجلط الموصوف وراقب النزيف'],
      ['Encourage mobilization as advised, hydration and compression only if prescribed', 'شجّع الحركة كما يُنصح والترطيب والضغط فقط إن وُصف'],
    ],
    examTip: ['Unilateral leg swelling is the DVT clue; new dyspnea in DVT = suspect PE first.', 'تورم ساق واحدة هو دليل الخثار الوريدي؛ وضيق نفس جديد معه = اشتبه بالانصمام الرئوي أولاً.'],
  },
  'cv-21': {
    signs: [
      ['Tortuous prominent leg veins', 'أوردة ساق متعرجة بارزة'],
      ['Heaviness and aching worse by day end, better with elevation', 'ثقل وألم يزيدان آخر اليوم ويتحسنان بالرفع'],
      ['Ankle swelling, skin discoloration or ulcer in advanced disease', 'تورم كاحل وتغير لون جلد أو قرحة في المرض المتقدم'],
    ],
    management: [
      ['Encourage leg elevation, walking and avoiding prolonged standing', 'شجّع رفع الساق والمشي وتجنب الوقوف الطويل'],
      ['Apply prescribed compression correctly and check skin and circulation', 'طبّق الضغط الموصوف صحيحاً وافحص الجلد والدورة الدموية'],
      ['Teach skin care and reporting bleeding, ulcer or sudden painful swelling', 'علّم العناية بالجلد والإبلاغ عن نزيف أو قرحة أو تورم مؤلم مفاجئ'],
    ],
    examTip: ['Varicose veins improve with elevation; a suddenly swollen painful leg needs DVT exclusion.', 'الدوالي تتحسن بالرفع؛ والساق المتورمة المؤلمة فجأة تحتاج استبعاد الخثار الوريدي.'],
  },
  'cv-22': {
    signs: [
      ['Very high blood pressure with target-organ damage', 'ضغط مرتفع جداً مع تلف عضو مستهدف'],
      ['Headache, blurred vision, chest pain or breathlessness', 'صداع وتشوش رؤية وألم صدر أو ضيق نفس'],
      ['Confusion, reduced urine or neurological signs', 'تشوش وقلة بول أو علامات عصبية'],
    ],
    management: [
      ['Continuous blood-pressure and ECG monitoring; assess brain, heart, lungs and kidneys', 'مراقبة مستمرة للضغط ورسم القلب؛ وقيّم الدماغ والقلب والرئتين والكلى'],
      ['IV access and prescribed controlled blood-pressure lowering — avoid abrupt drops', 'وصول وريدي وخفض ضغط مضبوط موصوف — تجنب الهبوط المفاجئ'],
      ['Strict urine output, neurological checks and escalation for deterioration', 'حساب بول دقيق وفحوص عصبية وتصعيد عند التدهور'],
    ],
    examTip: ['High BP + organ damage = hypertensive emergency; high BP without damage is urgency — management differs.', 'ضغط عالٍ + تلف عضو = طارئة ضغط؛ وضغط عالٍ بلا تلف هو إلحاح — والتدبير يختلف.'],
  },
  // ---- Respiratory ----------------------------------------------------------
  'resp-01': {
    signs: [
      ['Episodic wheeze, cough and chest tightness, often at night', 'أزيز وسعال وضيق صدر نوبي، غالباً ليلاً'],
      ['Breathlessness with prolonged expiration', 'ضيق نفس مع زفير مطوّل'],
      ['Symptoms reversible with prescribed bronchodilators', 'أعراض عكوسة بموسعات الشعب الموصوفة'],
    ],
    management: [
      ['Sit upright, assess breathing, saturation and peak flow as ordered', 'أجلسه منتصباً وقيّم التنفس والتشبع وذروة التدفق حسب الطلب'],
      ['Give prescribed inhaled bronchodilators/steroids and check inhaler technique', 'أعطِ موسعات الشعب/الستيرويدات المستنشقة الموصوفة وافحص تقنية البخاخ'],
      ['Teach trigger avoidance, action plan and when to seek urgent help', 'علّم تجنب المحفزات وخطة العمل ومتى يطلب مساعدة عاجلة'],
    ],
    examTip: ['Reversible wheeze = asthma; a silent chest in severe asthma is an ominous sign, not improvement.', 'أزيز عكوس = ربو؛ والصدر الصامت في الربو الشديد علامة خطرة لا تحسن.'],
  },
  'resp-02': {
    signs: [
      ['Chronic productive cough and progressive breathlessness', 'سعال مزمن منتج وضيق نفس تدريجي'],
      ['Barrel chest, prolonged expiration and wheeze', 'صدر برميلي وزفير مطوّل وأزيز'],
      ['Frequent chest infections; pursed-lip breathing', 'التهابات صدر متكررة؛ وتنفس بشفاه مضمومة'],
    ],
    management: [
      ['Position upright, monitor saturation and breathing; give oxygen only as prescribed/targeted', 'وضع منتصب وراقب التشبع والتنفس؛ والأكسجين فقط كما وُصف/حُدد هدفه'],
      ['Give prescribed inhalers and teach technique; encourage pursed-lip breathing', 'أعطِ البخاخات الموصوفة وعلّم التقنية؛ وشجّع التنفس بشفاه مضمومة'],
      ['Support smoking cessation, vaccinations as advised and pulmonary rehabilitation', 'ادعم ترك التدخين والتطعيمات كما يُنصح والتأهيل الرئوي'],
    ],
    examTip: ['Chronic productive cough in a smoker + barrel chest = COPD; uncontrolled oxygen can worsen CO2 retention.', 'سعال منتج مزمن عند مدخن + صدر برميلي = انسداد رئوي مزمن؛ والأكسجين غير المضبوط قد يزيد احتباس CO2.'],
  },
  'resp-03': {
    signs: [
      ['Fever, rigors and productive cough', 'حمى ورعشة وسعال منتج'],
      ['Rusty or purulent sputum and pleuritic chest pain', 'بلغم صدئي أو قيحي وألم صدري جنبي'],
      ['Crackles, dullness to percussion and raised respiratory rate', 'خشخشة وأصمية قرع وارتفاع معدل التنفس'],
    ],
    management: [
      ['Monitor saturation, respiratory rate, temperature and sputum', 'راقب التشبع ومعدل التنفس والحرارة والبلغم'],
      ['Cultures as ordered, then prescribed antibiotics; encourage fluids if allowed', 'مزارع حسب الطلب ثم مضادات موصوفة؛ وشجّع السوائل إن سُمح'],
      ['Sit upright, encourage deep breathing/coughing and early mobilization', 'جلوس منتصب وتشجيع تنفس عميق/سعال وحركة مبكرة'],
    ],
    examTip: ['Fever + rusty sputum + pleuritic pain = bacterial pneumonia; confusion in an older adult may be the main sign.', 'حمى + بلغم صدئي + ألم جنبي = التهاب رئوي بكتيري؛ والتشوش عند مسن قد يكون العلامة الرئيسية.'],
  },
  'resp-04': {
    signs: [
      ['Cough lasting weeks with hemoptysis', 'سعال لأسابيع مع نفث دم'],
      ['Night sweats, fever and weight loss', 'تعرق ليلي وحمى ونقص وزن'],
      ['Apical cavitation on imaging', 'تجويف في قمة الرئة في التصوير'],
    ],
    management: [
      ['Airborne precautions and a well-ventilated/isolation room per policy', 'احتياطات هوائية وغرفة جيدة التهوية/عزل حسب السياسة'],
      ['Sputum samples as ordered; support completing the full prescribed treatment course', 'عينات بلغم حسب الطلب؛ وادعم إكمال كورس العلاج الموصوف كاملاً'],
      ['Monitor weight, nutrition, hemoptysis and medicine side effects; arrange contact screening', 'راقب الوزن والتغذية ونفث الدم وآثار الدواء؛ ورتّب فحص المخالطين'],
    ],
    examTip: ['Chronic cough + night sweats + hemoptysis + apical cavity = TB; infection control comes before routine care.', 'سعال مزمن + تعرق ليلي + نفث دم + تجويف قمي = سل؛ ومكافحة العدوى قبل الرعاية الروتينية.'],
  },
  'resp-05': {
    signs: [
      ['Sudden breathlessness and pleuritic chest pain', 'ضيق نفس مفاجئ وألم صدري جنبي'],
      ['Tachycardia, tachypnea and falling saturation', 'تسارع قلب وتنفس وانخفاض تشبع'],
      ['Hemoptysis or signs of leg DVT may be present', 'قد يوجد نفث دم أو علامات خثار ساق'],
    ],
    management: [
      ['Call for help, sit upright, monitor saturation/ECG/blood pressure and give oxygen as prescribed', 'اطلب المساعدة وأجلسه منتصباً وراقب التشبع/رسم القلب/الضغط وأعطِ الأكسجين كما وُصف'],
      ['IV access and prescribed anticoagulation; watch for bleeding', 'وصول وريدي ومضاد تجلط موصوف؛ وراقب النزيف'],
      ['Prepare for imaging and escalate hypotension or worsening hypoxia immediately', 'جهّز للتصوير وصعّد هبوط الضغط أو تدهور نقص الأكسجين فوراً'],
    ],
    examTip: ['Sudden dyspnea + pleuritic pain + tachycardia after surgery/immobility = PE until proven otherwise.', 'ضيق مفاجئ + ألم جنبي + تسارع قلب بعد جراحة/قلة حركة = انصمام رئوي حتى يثبت العكس.'],
  },
  'resp-06': {
    signs: [
      ['Sudden one-sided chest pain and breathlessness', 'ألم صدر وضيق نفس مفاجئ في جهة واحدة'],
      ['Absent breath sounds and hyperresonance on affected side', 'غياب أصوات التنفس وفرط رنين بجهة الإصابة'],
      ['Tall thin young man is the classic patient', 'الشاب الطويل النحيف هو المريض التقليدي'],
    ],
    management: [
      ['Monitor saturation, breathing and blood pressure; give oxygen as prescribed', 'راقب التشبع والتنفس والضغط؛ وأعطِ الأكسجين كما وُصف'],
      ['Prepare for imaging and possible chest drain; keep nil by mouth if procedure planned', 'جهّز للتصوير واحتمال أنبوب صدري؛ وصيام إن خُطط لإجراء'],
      ['Watch for tension signs: hypotension, tracheal deviation, severe distress', 'راقب علامات الضغط: هبوط ضغط وانحراف قصبة وضائقة شديدة'],
    ],
    examTip: ['Absent breath sounds + hyperresonance = pneumothorax; dullness instead suggests pleural effusion.', 'غياب أصوات تنفس + فرط رنين = استرواح صدري؛ والأصمية بدلاً منه تشير لانصباب جنبي.'],
  },
  'resp-07': {
    signs: [
      ['Severe breathlessness with hypotension', 'ضيق نفس شديد مع هبوط ضغط'],
      ['Trachea deviated away from affected side, raised neck veins', 'انحراف القصبة بعيداً عن جهة الإصابة واحتقان أوردة الرقبة'],
      ['Absent breath sounds and hyperresonance on affected side', 'غياب أصوات التنفس وفرط رنين بجهة الإصابة'],
    ],
    management: [
      ['Call emergency help immediately — do not wait for imaging', 'اطلب مساعدة طارئة فوراً — لا تنتظر التصوير'],
      ['High-flow oxygen as prescribed and continuous monitoring', 'أكسجين عالي التدفق كما وُصف ومراقبة مستمرة'],
      ['Prepare for immediate needle decompression then chest drain by the medical team', 'جهّز لفك الضغط بالإبرة فوراً ثم أنبوب صدري بواسطة الفريق الطبي'],
    ],
    examTip: ['Tension pneumothorax is a clinical diagnosis: decompress first, image later.', 'الاسترواح الضاغط تشخيص سريري: فك الضغط أولاً والتصوير لاحقاً.'],
  },
  'resp-08': {
    signs: [
      ['Progressive breathlessness, worse lying flat', 'ضيق نفس تدريجي يزيد مع الاستلقاء'],
      ['Reduced breath sounds at the lung base', 'خفوت أصوات التنفس في قاعدة الرئة'],
      ['Stony dullness to percussion', 'أصمية حجرية عند القرع'],
    ],
    management: [
      ['Sit upright and monitor saturation, respiratory rate and pain', 'جلوس منتصب ومراقبة التشبع ومعدل التنفس والألم'],
      ['Prepare for imaging and diagnostic/therapeutic tap as ordered; consent and positioning', 'جهّز للتصوير وبزل تشخيصي/علاجي حسب الطلب؛ والموافقة والوضعية'],
      ['After drainage monitor breathing, blood pressure, drain output and site', 'بعد التصريف راقب التنفس والضغط وكمية المصرف ومكانه'],
    ],
    examTip: ['Stony dullness = effusion; hyperresonance = pneumothorax — percussion separates them.', 'أصمية حجرية = انصباب؛ وفرط رنين = استرواح — والقرع يفرّق بينهما.'],
  },
  'resp-09': {
    signs: [
      ['Severe hypoxemia poorly responsive to oxygen', 'نقص أكسجين شديد ضعيف الاستجابة للأكسجين'],
      ['Rapid breathing and bilateral infiltrates', 'تنفس سريع وارتشاحات ثنائية'],
      ['Follows sepsis, pneumonia, trauma or shock', 'يتبع إنتاناً أو التهاباً رئوياً أو إصابة أو صدمة'],
    ],
    management: [
      ['Continuous saturation/breathing monitoring and urgent critical-care escalation', 'مراقبة مستمرة للتشبع/التنفس وتصعيد عاجل للرعاية الحرجة'],
      ['Support prescribed ventilation and prone positioning only by trained team/protocol', 'ادعم التهوية الموصوفة ووضع الانبطاح فقط بفريق مدرب/بروتوكول'],
      ['Strict fluid balance, infection control and pressure-area care', 'توازن سوائل دقيق ومكافحة عدوى وعناية بمناطق الضغط'],
    ],
    examTip: ['Refractory hypoxemia + bilateral infiltrates after sepsis = ARDS; the underlying cause must also be treated.', 'نقص أكسجين مقاوم + ارتشاحات ثنائية بعد إنتان = ARDS؛ ويجب علاج السبب أيضاً.'],
  },
  'resp-10': {
    signs: [
      ['Progressive exertional breathlessness and dry cough', 'ضيق نفس تدريجي مع المجهود وسعال جاف'],
      ['Finger clubbing', 'تعجر الأصابع'],
      ['Dry Velcro-like crackles at both bases', 'خشخشة جافة كالفيلكرو في القاعدتين'],
    ],
    management: [
      ['Monitor saturation at rest and on exertion; pace activities with rest', 'راقب التشبع في الراحة والمجهود؛ ونظّم النشاط مع راحة'],
      ['Give prescribed antifibrotic/oxygen therapy and monitor side effects', 'أعطِ مضاد التليف/الأكسجين الموصوف وراقب الآثار الجانبية'],
      ['Support smoking cessation, vaccinations as advised and rehabilitation', 'ادعم ترك التدخين والتطعيمات كما يُنصح والتأهيل'],
    ],
    examTip: ['Clubbing + Velcro crackles + progressive dyspnea in an older adult = pulmonary fibrosis pattern.', 'تعجر + خشخشة فيلكرو + ضيق تدريجي عند مسن = نمط التليف الرئوي.'],
  },
  'resp-11': {
    signs: [
      ['Persistent cough, hemoptysis and weight loss', 'سعال مستمر ونفث دم ونقص وزن'],
      ['Chest/shoulder pain, breathlessness and recurrent infections', 'ألم صدر/كتف وضيق نفس والتهابات متكررة'],
      ['Clubbing; Horner syndrome with apical (Pancoast) tumor', 'تعجر؛ ومتلازمة هورنر مع ورم القمة (بانكوست)'],
    ],
    management: [
      ['Assess breathing, pain, hemoptysis and nutrition; support smoking cessation', 'قيّم التنفس والألم ونفث الدم والتغذية؛ وادعم ترك التدخين'],
      ['Prepare for imaging/biopsy and prescribed treatment; manage anxiety with clear information', 'جهّز للتصوير/الخزعة والعلاج الموصوف؛ وعالج القلق بمعلومات واضحة'],
      ['Escalate large hemoptysis, severe breathlessness or new neurological signs', 'صعّد نفث الدم الكبير أو ضيق النفس الشديد أو علامات عصبية جديدة'],
    ],
    examTip: ['Smoker + hemoptysis + weight loss = lung cancer until proven otherwise; shoulder pain + Horner = Pancoast.', 'مدخن + نفث دم + نقص وزن = سرطان رئة حتى يثبت العكس؛ وألم كتف + هورنر = بانكوست.'],
  },
  'resp-12': {
    signs: [
      ['Chronic daily cough with copious purulent sputum', 'سعال يومي مزمن ببلغم قيحي غزير'],
      ['Recurrent chest infections and hemoptysis', 'التهابات صدر متكررة ونفث دم'],
      ['Finger clubbing and coarse crackles', 'تعجر أصابع وخشخشة خشنة'],
    ],
    management: [
      ['Teach airway clearance/postural drainage as advised and sputum monitoring', 'علّم تنظيف مجرى الهواء/التصريف الوضعي كما يُنصح ومراقبة البلغم'],
      ['Sputum culture as ordered and prescribed antibiotics during exacerbations', 'مزرعة بلغم حسب الطلب ومضادات موصوفة أثناء التفاقم'],
      ['Support vaccinations as advised, nutrition and early reporting of exacerbation', 'ادعم التطعيمات كما يُنصح والتغذية والإبلاغ المبكر عن التفاقم'],
    ],
    examTip: ['Copious purulent sputum daily + clubbing = bronchiectasis, not simple chronic bronchitis.', 'بلغم قيحي غزير يومياً + تعجر = توسع قصبات، لا مجرد التهاب شعب مزمن.'],
  },
  'resp-13': {
    signs: [
      ['Recurrent chest infections from childhood with chronic cough', 'التهابات صدر متكررة من الطفولة مع سعال مزمن'],
      ['Fatty bulky stools, poor growth and weight loss', 'براز دهني كبير وسوء نمو ونقص وزن'],
      ['Very salty sweat; clubbing in advanced disease', 'عرق شديد الملوحة؛ وتعجر في المرض المتقدم'],
    ],
    management: [
      ['Daily airway clearance and prescribed inhaled therapies; monitor sputum and saturation', 'تنظيف مجرى هواء يومي وعلاجات مستنشقة موصوفة؛ وراقب البلغم والتشبع'],
      ['Give prescribed pancreatic enzymes with food and monitor nutrition/growth', 'أعطِ إنزيمات البنكرياس الموصوفة مع الطعام وراقب التغذية/النمو'],
      ['Infection control, vaccinations as advised and family education/support', 'مكافحة عدوى وتطعيمات كما يُنصح وتثقيف/دعم الأسرة'],
    ],
    examTip: ['Chest infections + fatty stools + salty sweat = cystic fibrosis; enzymes go with every meal/snack as prescribed.', 'التهابات صدر + براز دهني + عرق مالح = تليف كيسي؛ والإنزيمات مع كل وجبة/وجبة خفيفة كما وُصفت.'],
  },
  'resp-14': {
    signs: [
      ['Loud snoring with witnessed pauses in breathing', 'شخير عالٍ مع توقفات تنفس ملحوظة'],
      ['Severe daytime sleepiness and morning headache', 'نعاس نهاري شديد وصداع صباحي'],
      ['Obesity and raised blood pressure commonly coexist', 'السمنة وارتفاع الضغط يصاحبانه غالباً'],
    ],
    management: [
      ['Assess sleepiness, blood pressure and safety (driving/work risks)', 'قيّم النعاس والضغط والسلامة (مخاطر القيادة/العمل)'],
      ['Support prescribed CPAP use: mask fit, cleaning and adherence', 'ادعم استخدام CPAP الموصوف: ملاءمة القناع والتنظيف والالتزام'],
      ['Encourage weight management, side sleeping and avoiding alcohol/sedatives at night as advised', 'شجّع إدارة الوزن والنوم على الجنب وتجنب الكحول/المهدئات ليلاً كما يُنصح'],
    ],
    examTip: ['Snoring + witnessed apnea + daytime sleepiness = OSA; CPAP adherence is the nursing focus.', 'شخير + انقطاع ملحوظ + نعاس نهاري = انقطاع نفس نومي؛ والالتزام بـCPAP محور التمريض.'],
  },
  'resp-15': {
    signs: [
      ['Dry cough and progressive breathlessness', 'سعال جاف وضيق نفس تدريجي'],
      ['Bilateral hilar lymphadenopathy on imaging', 'تضخم غدد ثنائي في سرة الرئة بالتصوير'],
      ['Erythema nodosum, eye inflammation or joint pain may occur', 'قد تحدث حمامي عقدية أو التهاب عين أو ألم مفاصل'],
    ],
    management: [
      ['Monitor breathing, saturation, eyes, skin and joints', 'راقب التنفس والتشبع والعينين والجلد والمفاصل'],
      ['Give prescribed steroids/immunosuppressants and monitor glucose, blood pressure and infection', 'أعطِ الستيرويدات/مثبطات المناعة الموصوفة وراقب السكر والضغط والعدوى'],
      ['Teach follow-up imaging/lung tests and reporting vision changes', 'علّم متابعة التصوير/اختبارات الرئة والإبلاغ عن تغير الرؤية'],
    ],
    examTip: ['Bilateral hilar nodes + erythema nodosum = sarcoidosis pattern; it is a multisystem granulomatous disease.', 'غدد سرة ثنائية + حمامي عقدية = نمط ساركويد؛ وهو مرض حبيبي متعدد الأجهزة.'],
  },
  'resp-16': {
    signs: [
      ['Exertional breathlessness and fatigue', 'ضيق نفس وإرهاق مع المجهود'],
      ['Syncope or chest pain on exertion', 'إغماء أو ألم صدر مع المجهود'],
      ['Loud pulmonary second sound and right-heart failure signs', 'صوت قلب ثانٍ رئوي عالٍ وعلامات قصور قلب أيمن'],
    ],
    management: [
      ['Monitor saturation, blood pressure, edema and exertional symptoms', 'راقب التشبع والضغط والتورم وأعراض المجهود'],
      ['Give prescribed pulmonary vasodilators/oxygen/diuretics exactly as directed', 'أعطِ موسعات الأوعية الرئوية/الأكسجين/المدرات الموصوفة تماماً كما وُجهت'],
      ['Teach activity pacing and urgent reporting of syncope or worsening breathlessness', 'علّم تنظيم النشاط والإبلاغ العاجل عن إغماء أو تدهور ضيق النفس'],
    ],
    examTip: ['Exertional syncope + loud P2 + right-heart signs = pulmonary hypertension pattern.', 'إغماء مجهود + صوت رئوي عالٍ + علامات قلب أيمن = نمط فرط ضغط الشريان الرئوي.'],
  },
  'resp-17': {
    signs: [
      ['Barking cough with inspiratory stridor in a young child', 'سعال نباحي مع صرير شهيقي عند طفل صغير'],
      ['Hoarse voice and worse symptoms at night', 'بحة صوت وأعراض أسوأ ليلاً'],
      ['Usually follows a cold; child often not toxic', 'يتبع نزلة برد غالباً؛ والطفل غالباً غير سام المظهر'],
    ],
    management: [
      ['Keep child calm and upright with parent; minimize distress and throat examination', 'أبقِ الطفل هادئاً منتصباً مع والده؛ وقلّل الإزعاج وفحص الحلق'],
      ['Monitor stridor, breathing effort, saturation and hydration', 'راقب الصرير وجهد التنفس والتشبع والترطيب'],
      ['Give prescribed steroids/nebulized treatment and escalate stridor at rest or drooling', 'أعطِ الستيرويدات/العلاج بالرذاذ الموصوف وصعّد الصرير في الراحة أو سيلان اللعاب'],
    ],
    examTip: ['Barking cough + stridor = croup; drooling + tripod + high fever points to epiglottitis instead.', 'سعال نباحي + صرير = خانوق؛ وسيلان لعاب + وضع ثلاثي + حمى عالية يشير لالتهاب لسان المزمار.'],
  },
  'resp-18': {
    signs: [
      ['High fever, drooling and difficulty swallowing', 'حمى عالية وسيلان لعاب وصعوبة بلع'],
      ['Tripod position with mouth open and stridor', 'وضعية ثلاثية بفم مفتوح وصرير'],
      ['Toxic-looking child; thumbprint sign on imaging', 'طفل سام المظهر؛ وعلامة بصمة الإبهام في التصوير'],
    ],
    management: [
      ['Do NOT examine the throat or upset the child; call emergency/airway help immediately', 'لا تفحص الحلق ولا تزعج الطفل؛ واطلب مساعدة طارئة/مجرى هواء فوراً'],
      ['Keep upright with parent, monitor saturation and breathing continuously', 'أبقِه منتصباً مع والده وراقب التشبع والتنفس باستمرار'],
      ['Prepare for airway management in theatre and prescribed IV antibiotics after airway secured', 'جهّز لإدارة مجرى الهواء في العمليات والمضادات الوريدية الموصوفة بعد تأمينه'],
    ],
    examTip: ['Drooling + tripod + fever = epiglottitis; never use a tongue depressor — protect the airway first.', 'سيلان لعاب + وضع ثلاثي + حمى = التهاب لسان مزمار؛ لا تستخدم خافض لسان أبداً — احمِ مجرى الهواء أولاً.'],
  },
  // ---- Endocrine & Metabolic -------------------------------------------------
  'endo-01': {
    signs: [
      ['Thirst, polyuria, hunger and weight loss', 'عطش وبول كثير وجوع ونقص وزن'],
      ['Fatigue and blurred vision', 'إرهاق وتشوش رؤية'],
      ['May present first in diabetic ketoacidosis', 'قد يظهر أولاً بحماض كيتوني سكري'],
    ],
    management: [
      ['Monitor glucose and ketones as ordered; assess hydration and breathing', 'راقب السكر والكيتونات حسب الطلب؛ وقيّم الترطيب والتنفس'],
      ['Give prescribed insulin and teach injection sites, storage and hypoglycemia treatment', 'أعطِ الإنسولين الموصوف وعلّم أماكن الحقن والتخزين وعلاج نقص السكر'],
      ['Teach sick-day rules: never omit insulin, check ketones and seek help early', 'علّم قواعد أيام المرض: لا توقف الإنسولين أبداً وافحص الكيتونات واطلب المساعدة مبكراً'],
    ],
    examTip: ['Thin young patient + weight loss + ketosis = type 1; insulin is never stopped, even when not eating.', 'شاب نحيف + نقص وزن + كيتونات = نوع أول؛ والإنسولين لا يوقف أبداً حتى مع عدم الأكل.'],
  },
  'endo-02': {
    signs: [
      ['Often silent; found on screening', 'صامت غالباً؛ يُكتشف بالفحص'],
      ['Thirst, polyuria, fatigue and blurred vision when high', 'عطش وبول كثير وإرهاق وتشوش رؤية عند الارتفاع'],
      ['Acanthosis nigricans, slow wound healing and recurrent infections', 'شواك أسود وبطء التئام جروح والتهابات متكررة'],
    ],
    management: [
      ['Monitor glucose, blood pressure, weight and feet/skin', 'راقب السكر والضغط والوزن والقدمين/الجلد'],
      ['Give prescribed glucose-lowering medicines and teach hypoglycemia risks where relevant', 'أعطِ أدوية خفض السكر الموصوفة وعلّم مخاطر نقص السكر عند اللزوم'],
      ['Teach diet, activity, foot care and regular eye/kidney screening', 'علّم الغذاء والنشاط والعناية بالقدم وفحص العين/الكلى المنتظم'],
    ],
    examTip: ['Gradual onset + insulin resistance signs = type 2; foot and eye screening prevent silent complications.', 'بداية تدريجية + علامات مقاومة إنسولين = نوع ثانٍ؛ وفحص القدم والعين يمنع مضاعفات صامتة.'],
  },
  'endo-03': {
    signs: [
      ['Kussmaul breathing (deep, rapid) and fruity acetone breath', 'تنفس كوسماول العميق السريع ورائحة أسيتون فاكهية'],
      ['Polyuria, thirst, nausea, vomiting and abdominal pain', 'بول كثير وعطش وغثيان وقيء وألم بطن'],
      ['Dehydration, tachycardia and confusion', 'جفاف وتسارع قلب وتشوش'],
    ],
    management: [
      ['Fluids first: prescribed isotonic IV fluids to restore perfusion', 'السوائل أولاً: سوائل وريدية متساوية التوتر موصوفة لاستعادة التروية'],
      ['Check potassium BEFORE insulin — never start insulin without knowing K+', 'افحص البوتاسيوم قبل الإنسولين — لا تبدأ الإنسولين أبداً دون معرفة K+'],
      ['Prescribed fixed-rate insulin infusion with hourly glucose, electrolytes, gases and urine output', 'تسريب إنسولين ثابت المعدل موصوف مع سكر وأملاح وغازات وبول كل ساعة'],
      ['Find and treat the trigger: infection or missed insulin', 'ابحث وعالج المحفز: عدوى أو إنسولين فائت'],
    ],
    examTip: ['Safety rule: no insulin before knowing potassium. Triad: high glucose + ketones + acidosis.', 'قاعدة الأمان: لا إنسولين قبل معرفة البوتاسيوم. الثالوث: سكر عالٍ + كيتونات + حماض.'],
  },
  'endo-04': {
    signs: [
      ['Profound dehydration: dry mouth, poor skin turgor, hypotension', 'جفاف عميق: فم جاف وضعف مرونة جلد وهبوط ضغط'],
      ['Confusion or reduced consciousness in older type 2 patient', 'تشوش أو نقص وعي عند مسن نوع ثانٍ'],
      ['Very high glucose without significant ketones/acidosis', 'سكر مرتفع جداً دون كيتونات/حماض واضح'],
    ],
    management: [
      ['Prescribed IV fluids and strict intake/output; monitor consciousness closely', 'سوائل وريدية موصوفة وحساب دقيق للسوائل؛ وراقب الوعي عن قرب'],
      ['Monitor glucose, electrolytes/osmolality and urine output as ordered', 'راقب السكر والأملاح/الأسمولية وكمية البول حسب الطلب'],
      ['Give prescribed insulin cautiously per protocol and treat the trigger (often infection)', 'أعطِ الإنسولين الموصوف بحذر حسب البروتوكول وعالج المحفز (غالباً عدوى)'],
    ],
    examTip: ['Severe dehydration + confusion + very high glucose, no ketones = HHS; fluids are the priority.', 'جفاف شديد + تشوش + سكر عالٍ جداً بلا كيتونات = HHS؛ والسوائل هي الأولوية.'],
  },
  'endo-05': {
    signs: [
      ['Tremor, sweating, palpitations and hunger', 'رعشة وتعرق وخفقان وجوع'],
      ['Confusion, irritability or unusual behavior', 'تشوش وتهيج أو سلوك غير معتاد'],
      ['Severe: seizures or unconsciousness', 'الشديد: تشنجات أو فقدان وعي'],
    ],
    management: [
      ['Check glucose immediately if safe; give prescribed fast-acting glucose if conscious and able to swallow', 'افحص السكر فوراً إن أمكن بأمان؛ وأعطِ جلوكوزاً سريعاً موصوفاً إن كان واعياً وقادراً على البلع'],
      ['Recheck glucose and follow with longer-acting carbohydrate as advised', 'أعد فحص السكر واتبع بكربوهيدرات أطول مفعولاً كما يُنصح'],
      ['If unconscious: nothing by mouth, recovery position, emergency help and prescribed glucagon/IV glucose', 'إن فقد الوعي: لا شيء بالفم ووضع إفاقة ومساعدة طارئة وجلوكاجون/جلوكوز وريدي موصوف'],
    ],
    examTip: ['Whipple triad: symptoms + low glucose + relief with glucose. Never give oral fluids to an unconscious patient.', 'ثالوث ويبل: أعراض + سكر منخفض + تحسن بالجلوكوز. لا سوائل بالفم أبداً لفقد الوعي.'],
  },
  'endo-06': {
    signs: [
      ['Weight loss despite good appetite, heat intolerance and tremor', 'نقص وزن رغم شهية جيدة وعدم تحمل حر ورعشة'],
      ['Palpitations, anxiety, frequent stools and sweating', 'خفقان وقلق وتبرز متكرر وتعرق'],
      ['Graves: exophthalmos and diffuse goiter with bruit', 'غريفز: جحوظ عين وتضخم درقي منتشر مع لغط'],
    ],
    management: [
      ['Monitor pulse/rhythm, blood pressure, temperature and weight', 'راقب النبض/النظم والضغط والحرارة والوزن'],
      ['Give prescribed antithyroid/beta-blocker medicines; watch for sore throat/fever on antithyroid drugs', 'أعطِ مضادات الدرقية/حاصرات بيتا الموصوفة؛ وراقب ألم الحلق/الحمى مع مضادات الدرقية'],
      ['Eye care for exophthalmos and teach reporting palpitations or fever', 'عناية بالعين للجحوظ وتعليم الإبلاغ عن خفقان أو حمى'],
    ],
    examTip: ['Heat intolerance + tremor + weight loss = hyperthyroidism; eye signs point specifically to Graves.', 'عدم تحمل حر + رعشة + نقص وزن = فرط درقية؛ وعلامات العين تشير لغريفز تحديداً.'],
  },
  'endo-07': {
    signs: [
      ['Very high fever with severe tachycardia or atrial fibrillation', 'حمى عالية جداً مع تسارع قلب شديد أو رجفان أذيني'],
      ['Agitation, delirium or reduced consciousness', 'هياج وهذيان أو نقص وعي'],
      ['Sweating, vomiting, diarrhea and dehydration', 'تعرق وقيء وإسهال وجفاف'],
    ],
    management: [
      ['Emergency escalation, continuous ECG/temperature monitoring and cooling measures as ordered', 'تصعيد طارئ ومراقبة مستمرة لرسم القلب/الحرارة وتبريد حسب الطلب'],
      ['Prescribed IV fluids and antithyroid/beta-blocker/steroid therapy in protocol order', 'سوائل وريدية وعلاج مضاد درقية/حاصر بيتا/ستيرويد موصوف بترتيب البروتوكول'],
      ['Treat the trigger (often infection) and monitor for heart failure', 'عالج المحفز (غالباً عدوى) وراقب قصور القلب'],
    ],
    examTip: ['Fever + AF + delirium in hyperthyroidism = thyroid storm, a life-threatening emergency.', 'حمى + رجفان أذيني + هذيان في فرط الدرقية = عاصفة درقية، طارئة مهددة للحياة.'],
  },
  'endo-08': {
    signs: [
      ['Weight gain, cold intolerance and constipation', 'زيادة وزن وعدم تحمل برد وإمساك'],
      ['Bradycardia, dry skin, hair loss and puffy face', 'بطء قلب وجفاف جلد وتساقط شعر وانتفاخ وجه'],
      ['Fatigue, slowed thinking and delayed reflexes', 'إرهاق وبطء تفكير وتأخر منعكسات'],
    ],
    management: [
      ['Monitor pulse, temperature, weight and bowel habit', 'راقب النبض والحرارة والوزن وعادة الإخراج'],
      ['Give prescribed thyroid hormone consistently, usually before food as directed', 'أعطِ هرمون الدرقية الموصوف بانتظام، غالباً قبل الطعام كما وُجهت'],
      ['Teach lifelong adherence, regular blood tests and reporting chest pain/palpitations', 'علّم الالتزام مدى الحياة وتحاليل الدم المنتظمة والإبلاغ عن ألم صدر/خفقان'],
    ],
    examTip: ['Cold, slow, constipated and gaining weight = hypothyroidism — the mirror image of Graves.', 'برد وبطء وإمساك وزيادة وزن = قصور درقية — صورة معاكسة لغريفز.'],
  },
  'endo-09': {
    signs: [
      ['Hypothermia, bradycardia and hypotension', 'انخفاض حرارة وبطء قلب وهبوط ضغط'],
      ['Reduced consciousness and slow shallow breathing', 'نقص وعي وتنفس بطيء سطحي'],
      ['Puffy face, dry skin and history of untreated hypothyroidism', 'وجه منتفخ وجلد جاف وتاريخ قصور درقية غير معالج'],
    ],
    management: [
      ['Emergency/critical-care escalation; monitor airway, breathing, ECG and temperature', 'تصعيد طارئ/رعاية حرجة؛ وراقب مجرى الهواء والتنفس ورسم القلب والحرارة'],
      ['Passive rewarming with blankets as ordered — avoid rapid external heating', 'تدفئة سلبية ببطانيات حسب الطلب — تجنب التسخين الخارجي السريع'],
      ['Prescribed IV thyroid hormone/steroids and fluids; treat trigger such as infection', 'هرمون درقية/ستيرويدات وسوائل وريدية موصوفة؛ وعالج محفزاً كالعدوى'],
    ],
    examTip: ['Cold + bradycardic + comatose hypothyroid patient = myxedema coma; rewarm gently.', 'مريض قصور درقية بارد + بطيء قلب + غيبوبة = وذمة مخاطية غيبوبية؛ ودفّئ بلطف.'],
  },
  'endo-10': {
    signs: [
      ['Moon face, buffalo hump and central obesity', 'وجه قمري وحدبة جاموس وسمنة مركزية'],
      ['Wide purple striae and easy bruising', 'خطوط بنفسجية عريضة وكدمات سهلة'],
      ['Proximal muscle weakness, hypertension and high glucose', 'ضعف عضلات قريب وارتفاع ضغط وسكر'],
    ],
    management: [
      ['Monitor blood pressure, glucose, weight, mood and infection signs', 'راقب الضغط والسكر والوزن والمزاج وعلامات العدوى'],
      ['Give prescribed treatment and never stop long-term steroids abruptly', 'أعطِ العلاج الموصوف ولا توقف الستيرويدات الطويلة فجأة أبداً'],
      ['Skin protection, fall precautions and bone-health advice as directed', 'حماية جلد واحتياطات سقوط ونصائح صحة عظام كما وُجهت'],
    ],
    examTip: ['Moon face + purple striae + proximal weakness = cortisol excess; long-term steroids are a common cause.', 'وجه قمري + خطوط بنفسجية + ضعف قريب = زيادة كورتيزول؛ والستيرويدات الطويلة سبب شائع.'],
  },
  'endo-11': {
    signs: [
      ['Dark pigmentation of creases, scars and gums', 'تصبغ داكن للثنيات والندبات واللثة'],
      ['Fatigue, weight loss, salt craving and hypotension', 'إرهاق ونقص وزن واشتهاء ملح وهبوط ضغط'],
      ['Hyponatremia with hyperkalemia; crisis: vomiting and collapse', 'نقص صوديوم مع زيادة بوتاسيوم؛ والأزمة: قيء وانهيار'],
    ],
    management: [
      ['Monitor blood pressure (including postural), fluids, electrolytes and glucose', 'راقب الضغط (بما فيه الوضعي) والسوائل والأملاح والسكر'],
      ['Give prescribed steroid replacement exactly; teach sick-day increase rules as advised', 'أعطِ تعويض الستيرويد الموصوف تماماً؛ وعلّم قواعد الزيادة أيام المرض كما يُنصح'],
      ['Medical alert identification and emergency injection training as provided', 'بطاقة تنبيه طبي وتدريب حقنة طارئة كما يُقدم'],
    ],
    examTip: ['Pigmentation + hypotension + low Na/high K = Addison; never omit steroid replacement.', 'تصبغ + هبوط ضغط + صوديوم منخفض/بوتاسيوم عالٍ = أديسون؛ ولا تحذف تعويض الستيرويد أبداً.'],
  },
  'endo-12': {
    signs: [
      ['Hypertension resistant to usual treatment', 'ارتفاع ضغط مقاوم للعلاج المعتاد'],
      ['Muscle weakness, cramps or palpitations from low potassium', 'ضعف عضلات وتشنجات أو خفقان من نقص البوتاسيوم'],
      ['Polyuria and thirst may occur', 'قد يحدث بول كثير وعطش'],
    ],
    management: [
      ['Monitor blood pressure, potassium and ECG if potassium is low', 'راقب الضغط والبوتاسيوم ورسم القلب عند نقص البوتاسيوم'],
      ['Give prescribed aldosterone-antagonist/potassium therapy and monitor response', 'أعطِ مضاد الألدوستيرون/البوتاسيوم الموصوف وراقب الاستجابة'],
      ['Prepare for imaging/adrenal tests as ordered and teach medicine adherence', 'جهّز للتصوير/فحوص الكظرية حسب الطلب وعلّم الالتزام بالدواء'],
    ],
    examTip: ['Resistant hypertension + hypokalemia = Conn syndrome until proven otherwise.', 'ضغط مقاوم + نقص بوتاسيوم = متلازمة كون حتى يثبت العكس.'],
  },
  'endo-13': {
    signs: [
      ['Paroxysms of headache, palpitations and profuse sweating', 'نوبات صداع وخفقان وتعرق غزير'],
      ['Pallor and episodic severe hypertension', 'شحوب وارتفاع ضغط شديد متقطع'],
      ['Tremor, anxiety and weight loss between attacks', 'رعشة وقلق ونقص وزن بين النوبات'],
    ],
    management: [
      ['Monitor blood pressure and ECG during episodes; keep patient calm and supine', 'راقب الضغط ورسم القلب أثناء النوبات؛ وأبقِ المريض هادئاً مستلقياً'],
      ['Give prescribed alpha-blockade/fluids before any beta-blocker per protocol', 'أعطِ حصر ألفا/السوائل الموصوفة قبل أي حاصر بيتا حسب البروتوكول'],
      ['Prepare for biochemical tests/imaging and surgery; avoid abdominal palpation triggers', 'جهّز للفحوص الكيميائية/التصوير والجراحة؛ وتجنب محفزات جس البطن'],
    ],
    examTip: ['Headache + palpitations + sweating + episodic hypertension = pheochromocytoma; alpha-blockade comes first.', 'صداع + خفقان + تعرق + ضغط متقطع = ورم قواتم؛ وحصر ألفا أولاً.'],
  },
  'endo-14': {
    signs: [
      ['Enlarging jaw, hands and feet; ring/shoes no longer fit', 'تضخم فك ويدين وقدمين؛ الخاتم/الحذاء لا يناسبان'],
      ['Coarse facial features, sweating and oily skin', 'ملامح خشنة وتعرق وجلد دهني'],
      ['Headache, visual field loss, sleep apnea and high glucose', 'صداع وفقدان مجال بصري وانقطاع نفس نومي وسكر عالٍ'],
    ],
    management: [
      ['Monitor blood pressure, glucose, vision and sleep-apnea symptoms', 'راقب الضغط والسكر والرؤية وأعراض انقطاع النفس النومي'],
      ['Prepare for pituitary imaging/tests and prescribed medical/surgical treatment', 'جهّز لتصوير/فحوص النخامية والعلاج الطبي/الجراحي الموصوف'],
      ['Support body-image concerns and regular follow-up blood tests', 'ادعم مخاوف صورة الجسم وتحاليل المتابعة المنتظمة'],
    ],
    examTip: ['Growth of jaw/hands/feet in an adult = acromegaly; in a child before plate closure it is gigantism.', 'نمو فك/يدين/قدمين عند بالغ = ضخامة أطراف؛ وعند طفل قبل إغلاق الصفائح هو عملقة.'],
  },
  'endo-15': {
    signs: [
      ['Excessive proportionate height growth in a child/adolescent', 'نمو طول مفرط متناسق عند طفل/مراهق'],
      ['Large hands/feet and coarse features may develop', 'قد تتطور يدان/قدمان كبيرتان وملامح خشنة'],
      ['Headache or visual changes from pituitary tumor', 'صداع أو تغير رؤية من ورم نخامية'],
    ],
    management: [
      ['Plot growth accurately and monitor vision, blood pressure and glucose', 'ارسم النمو بدقة وراقب الرؤية والضغط والسكر'],
      ['Prepare for pituitary tests/imaging and prescribed treatment', 'جهّز لفحوص/تصوير النخامية والعلاج الموصوف'],
      ['Support child/family with body-image and school concerns', 'ادعم الطفل/الأسرة في مخاوف صورة الجسم والمدرسة'],
    ],
    examTip: ['Growth-hormone excess before growth plates close = gigantism; after closure = acromegaly.', 'زيادة هرمون النمو قبل إغلاق الصفائح = عملقة؛ وبعد الإغلاق = ضخامة أطراف.'],
  },
  'endo-16': {
    signs: [
      ['Amenorrhea with galactorrhea in a woman', 'انقطاع طمث مع ثر حليب عند امرأة'],
      ['Infertility and reduced libido', 'عقم ونقص رغبة جنسية'],
      ['Headache and bitemporal visual field loss if large', 'صداع وفقدان رؤية جانبية ثنائية إن كبر الورم'],
    ],
    management: [
      ['Assess menstrual history, vision and pregnancy status as ordered', 'قيّم تاريخ الطمث والرؤية وحالة الحمل حسب الطلب'],
      ['Give prescribed dopamine-agonist therapy and monitor nausea/dizziness', 'أعطِ ناهض الدوبامين الموصوف وراقب الغثيان/الدوخة'],
      ['Teach follow-up prolactin tests, imaging and reporting vision changes', 'علّم متابعة البرولاكتين والتصوير والإبلاغ عن تغير الرؤية'],
    ],
    examTip: ['Amenorrhea + galactorrhea = prolactinoma pattern; check pregnancy and medicines as other causes.', 'انقطاع طمث + ثر حليب = نمط ورم برولاكتين؛ وافحص الحمل والأدوية كأسباب أخرى.'],
  },
  'endo-17': {
    signs: [
      ['Very large volumes of dilute urine day and night', 'كميات بول مخفف كبيرة جداً ليلاً ونهاراً'],
      ['Severe thirst; dehydration if water unavailable', 'عطش شديد؛ وجفاف إن غاب الماء'],
      ['Urine stays dilute despite dehydration', 'يبقى البول مخففاً رغم الجفاف'],
    ],
    management: [
      ['Strict intake/output, daily weights and electrolyte monitoring', 'حساب سوائل دقيق ووزن يومي ومراقبة أملاح'],
      ['Ensure free access to water unless a supervised test is ordered', 'اضمن وصولاً حراً للماء ما لم يُطلب اختبار تحت إشراف'],
      ['Give prescribed desmopressin/other therapy and watch for hyponatremia', 'أعطِ الديزموبريسين/العلاج الموصوف وراقب نقص الصوديوم'],
    ],
    examTip: ['Dilute polyuria + thirst = diabetes insipidus — a water problem, not a glucose problem.', 'بول مخفف غزير + عطش = سكري كاذب — مشكلة ماء لا سكر.'],
  },
  'endo-18': {
    signs: [
      ['Hyponatremia with nausea, headache or confusion', 'نقص صوديوم مع غثيان أو صداع أو تشوش'],
      ['Concentrated urine despite low serum sodium', 'بول مركز رغم انخفاض صوديوم الدم'],
      ['No edema and no dehydration (euvolemic)', 'لا وذمة ولا جفاف (حجم طبيعي)'],
    ],
    management: [
      ['Strict fluid restriction and intake/output as prescribed', 'تقييد سوائل وحساب دقيق كما وُصف'],
      ['Monitor sodium, consciousness and seizure precautions', 'راقب الصوديوم والوعي واحتياطات التشنج'],
      ['Review medicines/causes with the team; correct sodium only at prescribed rate', 'راجع الأدوية/الأسباب مع الفريق؛ وصحح الصوديوم بالمعدل الموصوف فقط'],
    ],
    examTip: ['Low Na + concentrated urine + euvolemia = SIADH; rapid sodium correction is dangerous.', 'صوديوم منخفض + بول مركز + حجم طبيعي = SIADH؛ والتصحيح السريع للصوديوم خطر.'],
  },
  'endo-19': {
    signs: [
      ['Stones: kidney stones; bones: bone pain/fractures', 'حصوات: حصوات كلى؛ عظام: ألم/كسور عظام'],
      ['Groans: abdominal pain, constipation, nausea', 'آلام بطن وإمساك وغثيان'],
      ['Moans: fatigue, low mood and confusion from hypercalcemia', 'إرهاق ومزاج منخفض وتشوش من ارتفاع الكالسيوم'],
    ],
    management: [
      ['Monitor calcium, hydration, urine output and ECG as ordered', 'راقب الكالسيوم والترطيب وكمية البول ورسم القلب حسب الطلب'],
      ['Encourage prescribed fluids/mobility; give prescribed calcium-lowering therapy', 'شجّع السوائل/الحركة الموصوفة؛ وأعطِ علاج خفض الكالسيوم الموصوف'],
      ['Prepare for parathyroid imaging/surgery assessment; fall precautions', 'جهّز لتصوير جارات الدرقية/تقييم الجراحة؛ واحتياطات سقوط'],
    ],
    examTip: ['Stones, bones, groans, moans + high calcium = hyperparathyroidism pattern.', 'حصوات وعظام وآلام بطن وشكاوى نفسية + كالسيوم عالٍ = نمط فرط جارات الدرقية.'],
  },
  'endo-20': {
    signs: [
      ['Tingling around mouth/fingers and muscle cramps', 'تنميل حول الفم/الأصابع وتشنجات عضلية'],
      ['Tetany with Chvostek and Trousseau signs', 'تكزز مع علامتي شفوستك وتروسو'],
      ['Often after thyroid/parathyroid surgery; seizures if severe', 'غالباً بعد جراحة درقية/جارات درقية؛ وتشنجات إن اشتد'],
    ],
    management: [
      ['Monitor calcium, airway/breathing and ECG; seizure precautions', 'راقب الكالسيوم ومجرى الهواء/التنفس ورسم القلب؛ واحتياطات تشنج'],
      ['Give prescribed calcium/vitamin D therapy and reassess symptoms', 'أعطِ الكالسيوم/فيتامين د الموصوف وأعد تقييم الأعراض'],
      ['After neck surgery, report tingling/cramps early and check wound/neck swelling', 'بعد جراحة الرقبة أبلغ مبكراً عن تنميل/تشنجات وافحص الجرح/تورم الرقبة'],
    ],
    examTip: ['Tetany + Chvostek/Trousseau after thyroid surgery = hypocalcemia from hypoparathyroidism.', 'تكزز + شفوستك/تروسو بعد جراحة درقية = نقص كالسيوم من قصور جارات الدرقية.'],
  },
  'endo-21': {
    signs: [
      ['Irregular or absent periods and infertility', 'طمث غير منتظم أو غائب وعقم'],
      ['Hirsutism, acne and weight gain', 'شعرانية وحب شباب وزيادة وزن'],
      ['Insulin resistance signs; polycystic ovaries on ultrasound', 'علامات مقاومة إنسولين؛ ومبايض متكيسة بالسونار'],
    ],
    management: [
      ['Monitor weight, blood pressure, glucose/lipids as ordered', 'راقب الوزن والضغط والسكر/الدهون حسب الطلب'],
      ['Support lifestyle plan and give prescribed hormonal/metabolic medicines', 'ادعم خطة نمط الحياة وأعطِ الأدوية الهرمونية/الأيضية الموصوفة'],
      ['Sensitive fertility/body-image support and long-term diabetes screening', 'دعم حساس للخصوبة/صورة الجسم وفحص سكري طويل الأمد'],
    ],
    examTip: ['Irregular periods + hirsutism/acne + insulin resistance = PCOS pattern.', 'طمث غير منتظم + شعرانية/حب شباب + مقاومة إنسولين = نمط تكيس المبايض.'],
  },
  'endo-22': {
    signs: [
      ['Usually silent until a fragility fracture', 'صامت غالباً حتى كسر هشاشة'],
      ['Height loss, stooped posture and chronic back pain', 'نقص طول وانحناء ظهر وألم ظهر مزمن'],
      ['Vertebral, hip or wrist fractures after minor trauma', 'كسور فقرات أو ورك أو رسغ بعد إصابة بسيطة'],
    ],
    management: [
      ['Fall-risk assessment, safe mobility aids and home safety advice', 'تقييم خطر السقوط ووسائل حركة آمنة ونصائح أمان المنزل'],
      ['Give prescribed bone-protective therapy correctly and monitor calcium/vitamin D', 'أعطِ علاج حماية العظام الموصوف صحيحاً وراقب الكالسيوم/فيتامين د'],
      ['Encourage weight-bearing exercise, adequate nutrition and smoking/alcohol reduction as advised', 'شجّع تمرين حمل الوزن وتغذية كافية وتقليل التدخين/الكحول كما يُنصح'],
    ],
    examTip: ['Height loss + kyphosis + fragility fracture = osteoporosis; bisphosphonate administration instructions are tested.', 'نقص طول + حداب + كسر هشاشة = هشاشة عظام؛ وتعليمات إعطاء البيسفوسفونات ممتحنة.'],
  },
  // ---- Gastrointestinal & Liver ---------------------------------------------
  'gi-01': {
    signs: [
      ['Burning retrosternal pain after meals or lying flat', 'حرقة خلف القص بعد الأكل أو الاستلقاء'],
      ['Acid regurgitation and sour taste', 'ارتجاع حامضي وطعم حامض'],
      ['Chronic cough, hoarseness or dental erosion may occur', 'قد يحدث سعال مزمن أو بحة أو تآكل أسنان'],
    ],
    management: [
      ['Teach smaller meals, avoiding late eating and raising the head of the bed', 'علّم وجبات أصغر وتجنب الأكل المتأخر ورفع رأس السرير'],
      ['Give prescribed acid-suppressing medicines as directed', 'أعطِ أدوية كبح الحمض الموصوفة كما وُجهت'],
      ['Escalate dysphagia, vomiting blood, black stools or weight loss', 'صعّد عسر البلع أو قيء الدم أو البراز الأسود أو نقص الوزن'],
    ],
    examTip: ['Burning worse lying flat after meals = GERD; exertional pressure pain suggests cardiac cause instead.', 'حرقة تزيد مستلقياً بعد الأكل = ارتجاع؛ وألم ضاغط مع المجهود يشير لسبب قلبي.'],
  },
  'gi-02': {
    signs: [
      ['Epigastric pain worsened by eating', 'ألم شرسوفي يزيد بالأكل'],
      ['Nausea, early satiety and weight loss', 'غثيان وشبع مبكر ونقص وزن'],
      ['Vomiting blood or black stools if bleeding', 'قيء دم أو براز أسود عند النزيف'],
    ],
    management: [
      ['Assess pain, vomiting, stool color, pulse and blood pressure', 'قيّم الألم والقيء ولون البراز والنبض والضغط'],
      ['Give prescribed acid suppression and H. pylori therapy if ordered; avoid NSAIDs/alcohol as advised', 'أعطِ كبح الحمض وعلاج جرثومة المعدة الموصوف إن طُلب؛ وتجنب مضادات الالتهاب/الكحول كما يُنصح'],
      ['Escalate hematemesis, melena, severe pain or hypotension immediately', 'صعّد قيء الدم أو البراز الأسود أو الألم الشديد أو هبوط الضغط فوراً'],
    ],
    examTip: ['Pain worse with food + weight loss = gastric ulcer pattern; pain relieved by food suggests duodenal ulcer.', 'ألم يزيد بالأكل + نقص وزن = نمط قرحة معدة؛ وألم يتحسن بالأكل يشير لقرحة اثني عشر.'],
  },
  'gi-03': {
    signs: [
      ['Epigastric pain relieved by eating, returning hours later', 'ألم شرسوفي يتحسن بالأكل ويعود بعد ساعات'],
      ['Night pain waking the patient', 'ألم ليلي يوقظ المريض'],
      ['Bleeding or perforation signs in complications', 'علامات نزيف أو ثقب في المضاعفات'],
    ],
    management: [
      ['Assess pain pattern, bleeding signs and vital signs', 'قيّم نمط الألم وعلامات النزيف والعلامات الحيوية'],
      ['Give prescribed acid suppression/H. pylori therapy; teach NSAID avoidance as advised', 'أعطِ كبح الحمض/علاج الجرثومة الموصوف؛ وعلّم تجنب مضادات الالتهاب كما يُنصح'],
      ['Sudden rigid abdomen or collapse: nil by mouth and emergency escalation', 'بطن متصلب مفاجئ أو انهيار: صيام وتصعيد طارئ'],
    ],
    examTip: ['Night pain relieved by food = duodenal ulcer; board-like rigidity suggests perforation.', 'ألم ليلي يتحسن بالأكل = قرحة اثني عشر؛ والتصلب كاللوح يشير لثقب.'],
  },
  'gi-04': {
    signs: [
      ['Progressive dysphagia to solids and liquids together', 'عسر بلع تدريجي للجوامد والسوائل معاً'],
      ['Regurgitation of undigested food, worse lying flat', 'ارتجاع طعام غير مهضوم يزيد مستلقياً'],
      ['Weight loss and aspiration cough', 'نقص وزن وسعال استنشاق'],
    ],
    management: [
      ['Assess swallowing, nutrition, weight and aspiration signs', 'قيّم البلع والتغذية والوزن وعلامات الاستنشاق'],
      ['Small soft meals, upright eating and remaining upright after meals as advised', 'وجبات لينة صغيرة وأكل منتصباً والبقاء منتصباً بعد الأكل كما يُنصح'],
      ['Prepare for endoscopy/dilation or surgical assessment as ordered', 'جهّز للمنظار/التوسيع أو تقييم الجراحة حسب الطلب'],
    ],
    examTip: ['Dysphagia to liquids AND solids from the start = achalasia; solids first suggests mechanical narrowing.', 'عسر بلع للسوائل والجوامد من البداية = تعذر ارتخاء؛ والجوامد أولاً تشير لتضيق ميكانيكي.'],
  },
  'gi-05': {
    signs: [
      ['Weight loss, early satiety and persistent epigastric pain', 'نقص وزن وشبع مبكر وألم شرسوفي مستمر'],
      ['Vomiting, anemia and fatigue', 'قيء وفقر دم وإرهاق'],
      ['Virchow node above left clavicle in spread', 'عقدة فيرشو فوق الترقوة اليسرى عند الانتشار'],
    ],
    management: [
      ['Monitor nutrition, weight, pain, vomiting and bleeding signs', 'راقب التغذية والوزن والألم والقيء وعلامات النزيف'],
      ['Prepare for endoscopy/biopsy/staging and prescribed treatment', 'جهّز للمنظار/الخزعة/تحديد المرحلة والعلاج الموصوف'],
      ['Psychological support, dietitian referral and clear information', 'دعم نفسي وإحالة تغذية ومعلومات واضحة'],
    ],
    examTip: ['Older adult + weight loss + early satiety + Virchow node = gastric cancer pattern.', 'مسن + نقص وزن + شبع مبكر + عقدة فيرشو = نمط سرطان معدة.'],
  },
  'gi-06': {
    signs: [
      ['Pain starts periumbilical then moves to right lower quadrant', 'ألم يبدأ حول السرة ثم ينتقل للربع السفلي الأيمن'],
      ['Anorexia, nausea, low fever and guarding', 'فقدان شهية وغثيان وحمى خفيفة ودفاع عضلي'],
      ['Rovsing/psoas signs may be positive', 'قد تكون علامتا روفسينغ/البسواس إيجابيتين'],
    ],
    management: [
      ['Nil by mouth, monitor pain, temperature and vital signs', 'صيام ومراقبة الألم والحرارة والعلامات الحيوية'],
      ['IV access/fluids and prescribed analgesia/antibiotics; do not apply heat or laxatives', 'وصول/سوائل وريدية ومسكن/مضاد موصوف؛ ولا حرارة ولا ملينات'],
      ['Prepare for surgery and escalate worsening pain, rigidity or fever', 'جهّز للجراحة وصعّد تدهور الألم أو التصلب أو الحمى'],
    ],
    examTip: ['Migrating pain to McBurney point = appendicitis; sudden relief then worsening may mean perforation.', 'ألم منتقل لنقطة ماكبرني = زائدة؛ وتحسن مفاجئ ثم تدهور قد يعني ثقباً.'],
  },
  'gi-07': {
    signs: [
      ['Right upper quadrant pain after fatty food, radiating to right shoulder', 'ألم ربع علوي أيمن بعد أكل دهني ينتشر للكتف الأيمن'],
      ['Fever, nausea and positive Murphy sign', 'حمى وغثيان وعلامة مورفي إيجابية'],
      ['Pain persists rather than settling quickly', 'يستمر الألم ولا يهدأ سريعاً'],
    ],
    management: [
      ['Nil by mouth initially, monitor pain, temperature and vital signs', 'صيام أولاً ومراقبة الألم والحرارة والعلامات الحيوية'],
      ['IV fluids and prescribed analgesia/antibiotics as ordered', 'سوائل وريدية ومسكن/مضاد موصوف حسب الطلب'],
      ['Prepare for ultrasound/surgery; escalate jaundice, rigors or worsening pain', 'جهّز للسونار/الجراحة؛ وصعّد اليرقان أو الرعشة أو تدهور الألم'],
    ],
    examTip: ['Murphy sign + fever + persistent RUQ pain = cholecystitis; brief pain without fever is biliary colic.', 'مورفي + حمى + ألم أيمن مستمر = التهاب مرارة؛ وألم قصير بلا حمى هو مغص صفراوي.'],
  },
  'gi-08': {
    signs: [
      ['Charcot triad: RUQ pain, fever with rigors, jaundice', 'ثالوث شاركو: ألم أيمن وحمى برعشة ويرقان'],
      ['Dark urine, pale stools and itching', 'بول داكن وبراز فاتح وحكة'],
      ['Hypotension/confusion in Reynolds pentad', 'هبوط ضغط/تشوش في خماسية رينولدز'],
    ],
    management: [
      ['Emergency escalation, sepsis observations and IV access', 'تصعيد طارئ وملاحظات إنتان ووصول وريدي'],
      ['Cultures as ordered, prescribed IV antibiotics/fluids and nil by mouth', 'مزارع حسب الطلب ومضادات/سوائل وريدية موصوفة وصيام'],
      ['Prepare for urgent biliary drainage procedure and monitor perfusion', 'جهّز لإجراء تصريف صفراوي عاجل وراقب التروية'],
    ],
    examTip: ['Charcot triad = cholangitis; adding hypotension + confusion makes it a septic emergency.', 'ثالوث شاركو = التهاب أقنية صفراوية؛ وإضافة هبوط ضغط + تشوش تجعله طارئة إنتانية.'],
  },
  'gi-09': {
    signs: [
      ['Colicky RUQ pain after fatty meals', 'ألم مغصي أيمن علوي بعد وجبات دهنية'],
      ['Nausea and pain radiating to shoulder/back', 'غثيان وألم ينتشر للكتف/الظهر'],
      ['Settles within hours, without fever', 'يهدأ خلال ساعات دون حمى'],
    ],
    management: [
      ['Assess pain, temperature and jaundice; monitor vital signs', 'قيّم الألم والحرارة واليرقان؛ وراقب العلامات الحيوية'],
      ['Give prescribed analgesia/antispasmodic and keep nil by mouth while severe', 'أعطِ المسكن/مضاد التشنج الموصوف وصيام أثناء الشدة'],
      ['Teach low-fat meals pending review and reporting fever/jaundice/persistent pain', 'علّم وجبات قليلة الدهن حتى المراجعة والإبلاغ عن حمى/يرقان/ألم مستمر'],
    ],
    examTip: ['Brief post-fatty-food pain, no fever = biliary colic; fever/persistence shifts to cholecystitis.', 'ألم قصير بعد دهن بلا حمى = مغص صفراوي؛ والحمى/الاستمرار ينقل لالتهاب المرارة.'],
  },
  'gi-10': {
    signs: [
      ['Severe epigastric pain boring to the back, better leaning forward', 'ألم شرسوفي شديد يخترق الظهر ويتحسن بالانحناء للأمام'],
      ['Vomiting, fever, tachycardia and abdominal tenderness', 'قيء وحمى وتسارع قلب وألم بطن عند اللمس'],
      ['Raised amylase/lipase', 'ارتفاع الأميليز/الليبيز'],
    ],
    management: [
      ['Nil by mouth initially, IV fluids as prescribed and strict fluid balance', 'صيام أولاً وسوائل وريدية موصوفة وتوازن سوائل دقيق'],
      ['Monitor pain, breathing, saturation, urine output and glucose/calcium as ordered', 'راقب الألم والتنفس والتشبع والبول والسكر/الكالسيوم حسب الطلب'],
      ['Give prescribed analgesia/antiemetics; escalate breathlessness, hypotension or oliguria', 'أعطِ المسكن/مضاد القيء الموصوف؛ وصعّد ضيق النفس أو هبوط الضغط أو قلة البول'],
    ],
    examTip: ['Pain to back better leaning forward + raised lipase = pancreatitis; gallstones/alcohol are classic causes.', 'ألم للظهر يتحسن منحنياً + ليبيز مرتفع = التهاب بنكرياس؛ والحصوات/الكحول أسباب تقليدية.'],
  },
  'gi-11': {
    signs: [
      ['Chronic upper abdominal pain radiating to back', 'ألم بطن علوي مزمن ينتشر للظهر'],
      ['Fatty foul stools (steatorrhea) and weight loss', 'براز دهني كريه ونقص وزن'],
      ['Diabetes from pancreatic damage', 'سكري من تلف البنكرياس'],
    ],
    management: [
      ['Monitor pain, weight, stools, nutrition and glucose', 'راقب الألم والوزن والبراز والتغذية والسكر'],
      ['Give prescribed pancreatic enzymes with meals and fat-soluble vitamin support as ordered', 'أعطِ إنزيمات البنكرياس الموصوفة مع الوجبات ودعم فيتامينات ذائبة بالدهن حسب الطلب'],
      ['Support alcohol cessation, smoking cessation and dietitian plan', 'ادعم ترك الكحول والتدخين وخطة التغذية'],
    ],
    examTip: ['Chronic pain + steatorrhea + diabetes = chronic pancreatitis triad of damage.', 'ألم مزمن + براز دهني + سكري = ثلاثي تلف التهاب البنكرياس المزمن.'],
  },
  'gi-12': {
    signs: [
      ['Fatigue, nausea and right upper quadrant discomfort', 'إرهاق وغثيان وانزعاج أيمن علوي'],
      ['Jaundice with dark urine and pale stools', 'يرقان مع بول داكن وبراز فاتح'],
      ['Positive HBsAg; may be silent and chronic', 'HBsAg إيجابي؛ وقد يكون صامتاً ومزمناً'],
    ],
    management: [
      ['Standard precautions, safe sharps/blood handling and vaccination advice for contacts', 'احتياطات قياسية وتعامل آمن مع الأدوات الحادة/الدم ونصيحة تطعيم للمخالطين'],
      ['Monitor liver symptoms, nutrition and prescribed antiviral adherence', 'راقب أعراض الكبد والتغذية والالتزام بمضاد الفيروسات الموصوف'],
      ['Teach avoiding alcohol and not sharing razors/needles; regular liver monitoring', 'علّم تجنب الكحول وعدم مشاركة الشفرات/الإبر؛ ومتابعة كبد منتظمة'],
    ],
    examTip: ['HBsAg positive = hepatitis B infection; vaccination protects contacts and health workers.', 'HBsAg إيجابي = عدوى التهاب كبد B؛ والتطعيم يحمي المخالطين والعاملين الصحيين.'],
  },
  'gi-13': {
    signs: [
      ['Spider angiomas, palmar erythema and jaundice', 'عنكبوتات وعائية واحمرار راحة يد ويرقان'],
      ['Ascites, leg edema and splenomegaly', 'استسقاء وتورم ساق وتضخم طحال'],
      ['Muscle wasting, bruising and confusion in decompensation', 'ضمور عضلات وكدمات وتشوش عند اللا تعويض'],
    ],
    management: [
      ['Daily weights, abdominal girth, strict fluid/salt balance as prescribed', 'وزن يومي ومحيط بطن وتوازن سوائل/ملح دقيق كما وُصف'],
      ['Monitor consciousness, bleeding, infection and electrolytes; avoid sedatives unless prescribed', 'راقب الوعي والنزيف والعدوى والأملاح؛ وتجنب المهدئات ما لم توصف'],
      ['Support alcohol cessation, nutrition and variceal bleeding precautions', 'ادعم ترك الكحول والتغذية واحتياطات نزيف الدوالي'],
    ],
    examTip: ['Ascites + spider angiomas + splenomegaly = cirrhosis with portal hypertension.', 'استسقاء + عنكبوتات وعائية + تضخم طحال = تليف مع فرط ضغط بابي.'],
  },
  'gi-14': {
    signs: [
      ['Confusion, personality change and reversed sleep pattern', 'تشوش وتغير شخصية وانقلاب نمط النوم'],
      ['Flapping tremor (asterixis) and hepatic fetor', 'رعشة خفاقة ورائحة كبدية'],
      ['Triggered by GI bleed, infection, constipation or sedatives', 'يُثار بنزيف هضمي أو عدوى أو إمساك أو مهدئات'],
    ],
    management: [
      ['Assess consciousness/airway safety, glucose and vital signs; supervised care', 'قيّم الوعي/أمان مجرى الهواء والسكر والعلامات الحيوية؛ ورعاية تحت إشراف'],
      ['Give prescribed lactulose to achieve soft stools as directed; monitor electrolytes', 'أعطِ اللاكتولوز الموصوف لبراز لين كما وُجهت؛ وراقب الأملاح'],
      ['Search/report triggers: bleeding, infection, constipation and sedating medicines', 'ابحث/أبلغ عن المحفزات: نزيف وعدوى وإمساك وأدوية مهدئة'],
    ],
    examTip: ['Asterixis + confusion in liver disease = hepatic encephalopathy; lactulose and trigger control are key.', 'رعشة خفاقة + تشوش في مرض كبد = اعتلال دماغي كبدي؛ واللاكتولوز وضبط المحفز أساسيان.'],
  },
  'gi-15': {
    signs: [
      ['Sudden large-volume vomiting of blood', 'قيء دم كبير الحجم مفاجئ'],
      ['Black stools, dizziness and hypotension', 'براز أسود ودوخة وهبوط ضغط'],
      ['Known cirrhosis/portal hypertension', 'تليف/فرط ضغط بابي معروف'],
    ],
    management: [
      ['Emergency help, protect airway, keep nil by mouth and position to reduce aspiration', 'مساعدة طارئة وحماية مجرى الهواء وصيام ووضعية تقلل الاستنشاق'],
      ['Large-bore IV access, blood samples/cross-match and continuous vital-sign monitoring', 'وصول وريدي واسع وعينات/توافق دم ومراقبة علامات حيوية مستمرة'],
      ['Give prescribed vasoactive/antibiotic therapy and prepare for urgent endoscopy', 'أعطِ العلاج الفعال وعائياً/المضاد الموصوف وجهّز لمنظار عاجل'],
    ],
    examTip: ['Massive hematemesis in cirrhosis = variceal bleed; airway and resuscitation before endoscopy.', 'قيء دم غزير في تليف = نزيف دوالي؛ ومجرى الهواء والإنعاش قبل المنظار.'],
  },
  'gi-16': {
    signs: [
      ['Right lower quadrant pain, diarrhea and weight loss', 'ألم ربع سفلي أيمن وإسهال ونقص وزن'],
      ['Mouth ulcers and perianal fistulas/abscesses', 'قرح فموية ونواسير/خراجات حول الشرج'],
      ['Skip lesions anywhere from mouth to anus', 'إصابة متقطعة في أي مكان من الفم للشرج'],
    ],
    management: [
      ['Monitor stool frequency/blood, pain, weight, nutrition and hydration', 'راقب تكرار/دم البراز والألم والوزن والتغذية والترطيب'],
      ['Give prescribed anti-inflammatory/immunosuppressant therapy; infection vigilance', 'أعطِ مضاد الالتهاب/مثبط المناعة الموصوف؛ ويقظة للعدوى'],
      ['Perianal skin care, dietitian support and smoking cessation', 'عناية بجلد حول الشرج ودعم تغذية وترك تدخين'],
    ],
    examTip: ['Skip lesions + mouth-to-anus + perianal fistula = Crohn; continuous rectal disease is ulcerative colitis.', 'إصابة متقطعة + فم لشرج + ناسور حول شرج = كرون؛ والإصابة المستمرة من المستقيم قولون تقرحي.'],
  },
  'gi-17': {
    signs: [
      ['Bloody mucoid diarrhea with urgency and tenesmus', 'إسهال دموي مخاطي مع إلحاح وزحير'],
      ['Cramping lower abdominal pain relieved by stool', 'ألم بطن سفلي مغصي يتحسن بالتبرز'],
      ['Fever, anemia and weight loss in severe flare', 'حمى وفقر دم ونقص وزن في التفاقم الشديد'],
    ],
    management: [
      ['Stool chart (frequency/blood), fluid balance, weight and vital signs', 'جدول براز (تكرار/دم) وتوازن سوائل ووزن وعلامات حيوية'],
      ['Give prescribed topical/oral anti-inflammatory therapy exactly; monitor steroids effects', 'أعطِ مضاد الالتهاب الموضعي/الفموي الموصوف تماماً؛ وراقب آثار الستيرويدات'],
      ['Escalate severe pain/distension, heavy bleeding or fever — toxic megacolon risk', 'صعّد ألماً/انتفاخاً شديداً أو نزيفاً غزيراً أو حمى — خطر تضخم قولون سام'],
    ],
    examTip: ['Bloody diarrhea + tenesmus starting at rectum, continuous = ulcerative colitis.', 'إسهال دموي + زحير يبدأ من المستقيم مستمراً = قولون تقرحي.'],
  },
  'gi-18': {
    signs: [
      ['Recurrent abdominal pain related to defecation', 'ألم بطن متكرر مرتبط بالتبرز'],
      ['Change in stool frequency/form; bloating', 'تغير تكرار/شكل البراز؛ وانتفاخ'],
      ['No alarm signs: no blood, weight loss or night symptoms', 'لا علامات إنذار: لا دم ولا نقص وزن ولا أعراض ليلية'],
    ],
    management: [
      ['Symptom/food diary and reassurance after alarm features excluded', 'مذكرة أعراض/طعام وطمأنة بعد استبعاد علامات الإنذار'],
      ['Teach fiber/fluid adjustment, regular meals and stress management as advised', 'علّم ضبط الألياف/السوائل ووجبات منتظمة وإدارة توتر كما يُنصح'],
      ['Give prescribed antispasmodic/other therapy and report alarm symptoms', 'أعطِ مضاد التشنج/العلاج الموصوف وأبلغ عن أعراض إنذار'],
    ],
    examTip: ['Pain relieved by defecation + altered habit + no alarm signs = IBS pattern.', 'ألم يتحسن بالتبرز + تغير عادة + لا إنذار = نمط قولون عصبي.'],
  },
  'gi-19': {
    signs: [
      ['Left lower quadrant pain with fever', 'ألم ربع سفلي أيسر مع حمى'],
      ['Change in bowel habit, nausea and tenderness', 'تغير عادة إخراج وغثيان وألم عند اللمس'],
      ['Raised white cells; older adult typical', 'ارتفاع كريات بيض؛ ومسن نموذجياً'],
    ],
    management: [
      ['Monitor pain, temperature, stool, hydration and vital signs', 'راقب الألم والحرارة والبراز والترطيب والعلامات الحيوية'],
      ['Prescribed fluids/antibiotics and bowel rest or diet as ordered', 'سوائل/مضادات موصوفة وراحة أمعاء أو غذاء حسب الطلب'],
      ['Escalate rigidity, severe pain, vomiting or bleeding — perforation/abscess risk', 'صعّد التصلب أو الألم الشديد أو القيء أو النزيف — خطر ثقب/خراج'],
    ],
    examTip: ['LLQ pain + fever in older adult = diverticulitis — appendicitis on the opposite side.', 'ألم سفلي أيسر + حمى عند مسن = التهاب رتوج — زائدة في الجهة المقابلة.'],
  },
  'gi-20': {
    signs: [
      ['Colicky abdominal pain, distension and vomiting', 'ألم بطن مغصي وانتفاخ وقيء'],
      ['Absolute constipation: no stool or flatus', 'إمساك مطلق: لا براز ولا غازات'],
      ['High-pitched tinkling bowel sounds early, silence late', 'أصوات أمعاء معدنية عالية مبكراً وصمت متأخراً'],
    ],
    management: [
      ['Nil by mouth, NG tube care/output as ordered and IV fluids', 'صيام وعناية/حساب أنبوب أنفي معدي حسب الطلب وسوائل وريدية'],
      ['Strict fluid balance, electrolytes, pain and abdominal girth monitoring', 'توازن سوائل دقيق وأملاح ومراقبة ألم ومحيط بطن'],
      ['Escalate severe constant pain, fever, tachycardia or rigidity — strangulation risk', 'صعّد ألماً ثابتاً شديداً أو حمى أو تسارع قلب أو تصلباً — خطر اختناق'],
    ],
    examTip: ['Vomiting + distension + absolute constipation = obstruction; drip-and-suck is the initial nursing pattern.', 'قيء + انتفاخ + إمساك مطلق = انسداد؛ والسوائل والشفط النمط التمريضي الأولي.'],
  },
  'gi-21': {
    signs: [
      ['Fatty diarrhea, bloating and abdominal pain with gluten', 'إسهال دهني وانتفاخ وألم بطن مع الجلوتين'],
      ['Weight loss, anemia and nutrient deficiency', 'نقص وزن وفقر دم ونقص مغذيات'],
      ['Itchy blistering rash (dermatitis herpetiformis) may occur', 'قد يحدث طفح حاك بثري (التهاب جلد حلئي الشكل)'],
    ],
    management: [
      ['Strict gluten-free diet education and label reading with dietitian', 'تثقيف غذاء خالٍ من الجلوتين تماماً وقراءة ملصقات مع أخصائي تغذية'],
      ['Monitor weight, stools, anemia/nutrient labs and prescribed supplements', 'راقب الوزن والبراز وتحاليل فقر الدم/المغذيات والمكملات الموصوفة'],
      ['Prevent cross-contamination in food preparation', 'امنع التلوث المتبادل في تحضير الطعام'],
    ],
    examTip: ['Malabsorption + villous atrophy + anti-tTG = celiac; treatment is lifelong gluten-free diet.', 'سوء امتصاص + ضمور زغابات + anti-tTG = سيلياك؛ والعلاج غذاء خالٍ من الجلوتين مدى الحياة.'],
  },
  'gi-22': {
    signs: [
      ['Change in bowel habit and blood in stool', 'تغير عادة إخراج ودم في البراز'],
      ['Iron-deficiency anemia, fatigue and weight loss', 'فقر دم نقص حديد وإرهاق ونقص وزن'],
      ['Right-sided: anemia; left-sided: obstruction/thin stools', 'الأيمن: فقر دم؛ والأيسر: انسداد/براز رفيع'],
    ],
    management: [
      ['Monitor stool blood, pain, distension, weight and anemia symptoms', 'راقب دم البراز والألم والانتفاخ والوزن وأعراض فقر الدم'],
      ['Prepare for colonoscopy/surgery/prescribed therapy; stoma education if planned', 'جهّز للمنظار/الجراحة/العلاج الموصوف؛ وتثقيف فغرة إن خُططت'],
      ['Nutrition, psychological support and screening advice for family as directed', 'تغذية ودعم نفسي ونصيحة فحص للعائلة كما وُجهت'],
    ],
    examTip: ['Older adult + altered habit + blood + iron-deficiency anemia = colorectal cancer until proven otherwise.', 'مسن + تغير عادة + دم + فقر دم حديد = سرطان قولون حتى يثبت العكس.'],
  },
  'gi-23': {
    signs: [
      ['Episodes of severe colicky crying with legs drawn up', 'نوبات بكاء مغصي شديد مع ثني الساقين'],
      ['Vomiting and currant-jelly stools', 'قيء وبراز هلام الكشمش'],
      ['Sausage-shaped abdominal mass; lethargy between episodes', 'كتلة بطن كالسجق؛ وخمول بين النوبات'],
    ],
    management: [
      ['Nil by mouth, IV fluids as prescribed and monitor pain/vomiting/stool', 'صيام وسوائل وريدية موصوفة ومراقبة ألم/قيء/براز'],
      ['Urgent escalation and preparation for ultrasound/air enema or surgery', 'تصعيد عاجل وتجهيز لسونار/حقنة هواء أو جراحة'],
      ['Monitor perfusion, hydration and abdominal distension', 'راقب التروية والترطيب وانتفاخ البطن'],
    ],
    examTip: ['Currant-jelly stool + sausage mass + episodic crying = intussusception.', 'براز هلام كشمش + كتلة سجق + بكاء نوبي = انغلاف معوي.'],
  },
  'gi-24': {
    signs: [
      ['Painful irreducible groin lump', 'كتلة إربية مؤلمة لا ترد'],
      ['Vomiting, distension and absolute constipation', 'قيء وانتفاخ وإمساك مطلق'],
      ['Tense tender lump; fever/tachycardia if strangulated', 'كتلة مشدودة مؤلمة؛ وحمى/تسارع قلب عند الاختناق'],
    ],
    management: [
      ['Nil by mouth, do not force the lump back, urgent surgical escalation', 'صيام ولا تدفع الكتلة بالقوة وتصعيد جراحي عاجل'],
      ['IV fluids, analgesia as prescribed and vital-sign monitoring', 'سوائل وريدية ومسكن موصوف ومراقبة علامات حيوية'],
      ['Prepare for emergency surgery and monitor obstruction signs', 'جهّز لجراحة طارئة وراقب علامات الانسداد'],
    ],
    examTip: ['Painful irreducible hernia + obstruction = strangulation risk; never force reduction.', 'فتق مؤلم لا يرد + انسداد = خطر اختناق؛ ولا تردّه بالقوة أبداً.'],
  },
  // ---- Renal & Urinary --------------------------------------------------------
  'renal-01': {
    signs: [
      ['Acute creatinine rise with oliguria over days', 'ارتفاع كرياتينين حاد وقلة بول خلال أيام'],
      ['Fluid overload: edema, breathlessness, hypertension', 'حمل سوائل زائد: تورم وضيق نفس وارتفاع ضغط'],
      ['Nausea, confusion and hyperkalemia in severe cases', 'غثيان وتشوش وفرط بوتاسيوم في الحالات الشديدة'],
    ],
    management: [
      ['Strict intake/output, daily weights and fluid balance', 'حساب سوائل دقيق ووزن يومي وتوازن سوائل'],
      ['Monitor potassium, acid-base, blood pressure and consciousness; review nephrotoxic medicines', 'راقب البوتاسيوم والحموضة والضغط والوعي؛ وراجع الأدوية السامة للكلى'],
      ['Prescribed fluids/diuretics as ordered; prepare for dialysis assessment if indicated', 'سوائل/مدرات موصوفة حسب الطلب؛ وجهّز لتقييم غسيل إن لزم'],
    ],
    examTip: ['Rising creatinine + oliguria = AKI; check bladder/obstruction and medicines as reversible causes.', 'كرياتينين صاعد + قلة بول = إصابة كلى حادة؛ وافحص المثانة/الانسداد والأدوية كأسباب عكوسة.'],
  },
  'renal-02': {
    signs: [
      ['Fatigue, anemia, itching and nocturia', 'إرهاق وفقر دم وحكة وبول ليلي'],
      ['Edema, hypertension and breathlessness as it advances', 'تورم وارتفاع ضغط وضيق نفس مع التقدم'],
      ['Small kidneys and persistently raised creatinine', 'كلى صغيرة وكرياتينين مرتفع مستمر'],
    ],
    management: [
      ['Monitor blood pressure, fluids, weight, electrolytes and anemia symptoms', 'راقب الضغط والسوائل والوزن والأملاح وأعراض فقر الدم'],
      ['Prescribed diet/fluid guidance, medicines review and vaccination as advised', 'إرشادات غذاء/سوائل موصوفة ومراجعة أدوية وتطعيم كما يُنصح'],
      ['Prepare education for dialysis/transplant options and vein preservation', 'جهّز تثقيف خيارات الغسيل/الزرع والحفاظ على الأوردة'],
    ],
    examTip: ['Kidney damage persisting beyond three months = CKD; anemia and bone disease are key complications.', 'تلف كلى يستمر أكثر من ثلاثة أشهر = فشل مزمن؛ وفقر الدم ومرض العظام مضاعفات أساسية.'],
  },
  'renal-03': {
    signs: [
      ['Heavy proteinuria with frothy urine', 'بروتين بول غزير مع بول رغوي'],
      ['Severe edema, especially periorbital and legs', 'وذمة شديدة خاصة حول العين والساقين'],
      ['Hypoalbuminemia and hyperlipidemia', 'نقص ألبومين وارتفاع دهون الدم'],
    ],
    management: [
      ['Daily weights, strict fluid balance and edema/skin assessment', 'وزن يومي وتوازن سوائل دقيق وتقييم وذمة/جلد'],
      ['Urine protein monitoring as ordered; prescribed steroids/diuretics', 'مراقبة بروتين البول حسب الطلب؛ وستيرويدات/مدرات موصوفة'],
      ['Infection and thrombosis vigilance; low-salt diet education', 'يقظة عدوى وخثار؛ وتثقيف غذاء قليل الملح'],
    ],
    examTip: ['Heavy proteinuria + edema + low albumin + high lipids = nephrotic syndrome.', 'بروتين غزير + وذمة + ألبومين منخفض + دهون عالية = متلازمة نفروتيك.'],
  },
  'renal-04': {
    signs: [
      ['Tea/cola-colored urine from blood', 'بول بلون الشاي/الكولا من الدم'],
      ['Hypertension and mild edema, often facial', 'ارتفاع ضغط ووذمة خفيفة غالباً وجهية'],
      ['Oliguria and raised creatinine', 'قلة بول وارتفاع كرياتينين'],
    ],
    management: [
      ['Monitor blood pressure, urine output/color, weight and edema', 'راقب الضغط وكمية/لون البول والوزن والوذمة'],
      ['Fluid/salt restriction as prescribed and electrolyte monitoring', 'تقييد سوائل/ملح موصوف ومراقبة أملاح'],
      ['Escalate severe hypertension, breathlessness or falling urine output', 'صعّد ارتفاع ضغط شديداً أو ضيق نفس أو نقص بول'],
    ],
    examTip: ['Cola urine + hypertension + mild edema = nephritic; heavy proteinuria/edema is nephrotic.', 'بول كولا + ضغط + وذمة خفيفة = نفريتيك؛ وبروتين غزير/وذمة شديدة نفروتيك.'],
  },
  'renal-05': {
    signs: [
      ['Fever, rigors and flank pain', 'حمى ورعشة وألم خاصرة'],
      ['Costovertebral angle tenderness', 'ألم عند قرع زاوية الضلع الفقري'],
      ['Dysuria, frequency, nausea and vomiting', 'حرقة وتكرار بول وغثيان وقيء'],
    ],
    management: [
      ['Sepsis observations, urine/blood cultures as ordered', 'ملاحظات إنتان ومزارع بول/دم حسب الطلب'],
      ['Prescribed antibiotics, fluids and antipyretics/analgesia', 'مضادات وسوائل وخافض حرارة/مسكن موصوف'],
      ['Monitor urine output and escalate hypotension, confusion or persistent vomiting', 'راقب كمية البول وصعّد هبوط ضغط أو تشوشاً أو قيئاً مستمراً'],
    ],
    examTip: ['Fever + flank pain + urinary symptoms = pyelonephritis; absence of fever/flank pain is cystitis.', 'حمى + ألم خاصرة + أعراض بولية = التهاب حويضة وكلية؛ وغيابهما التهاب مثانة.'],
  },
  'renal-06': {
    signs: [
      ['Dysuria, frequency and urgency', 'حرقة بول وتكرار وإلحاح'],
      ['Suprapubic pain and cloudy/offensive urine', 'ألم فوق العانة وبول عكر/كريه'],
      ['No fever or flank pain in uncomplicated cystitis', 'لا حمى ولا ألم خاصرة في التهاب المثانة غير المعقد'],
    ],
    management: [
      ['Urine sample/dipstick as ordered and prescribed antibiotics', 'عينة/شريط بول حسب الطلب ومضادات موصوفة'],
      ['Encourage fluids if allowed and complete the prescribed course', 'شجّع السوائل إن سُمح وإكمال الكورس الموصوف'],
      ['Teach hygiene, voiding after intercourse where relevant and reporting fever/flank pain', 'علّم النظافة والتبول بعد الجماع عند اللزوم والإبلاغ عن حمى/ألم خاصرة'],
    ],
    examTip: ['Dysuria + frequency without fever = cystitis; fever/flank pain moves it to pyelonephritis.', 'حرقة + تكرار بلا حمى = التهاب مثانة؛ والحمى/ألم الخاصرة ينقله لالتهاب حويضة وكلية.'],
  },
  'renal-07': {
    signs: [
      ['Severe wave-like flank-to-groin pain; patient writhes', 'ألم شديد متموج من الخاصرة للأربية؛ والمريض يتلوى'],
      ['Blood in urine, nausea and vomiting', 'دم في البول وغثيان وقيء'],
      ['Frequency/urgency as stone nears bladder', 'تكرار/إلحاح عند اقتراب الحصوة من المثانة'],
    ],
    management: [
      ['Prescribed analgesia/antiemetic first; assess pain and vital signs', 'مسكن/مضاد قيء موصوف أولاً؛ وقيّم الألم والعلامات الحيوية'],
      ['Strain urine for stone, monitor output and hydration as advised', 'صفِّ البول بحثاً عن حصوة وراقب الكمية والترطيب كما يُنصح'],
      ['Escalate fever, anuria, uncontrolled pain or vomiting — infected obstruction risk', 'صعّد حمى أو انقطاع بول أو ألماً/قيئاً غير مسيطر — خطر انسداد مصاب بعدوى'],
    ],
    examTip: ['Writhing flank-to-groin pain + hematuria = renal colic; fever with obstruction is an emergency.', 'ألم خاصرة لأربية مع تلوٍّ + دم بول = مغص كلوي؛ والحمى مع انسداد طارئة.'],
  },
  'renal-08': {
    signs: [
      ['Weak stream, hesitancy and intermittency', 'تيار ضعيف وتردد وتقطع'],
      ['Nocturia, frequency and incomplete emptying', 'بول ليلي وتكرار وعدم إفراغ كامل'],
      ['Acute retention may occur', 'قد يحدث احتباس حاد'],
    ],
    management: [
      ['Assess voiding pattern, residual urine/bladder scan as ordered', 'قيّم نمط التبول والبول المتبقي/مسح المثانة حسب الطلب'],
      ['Give prescribed prostate medicines; teach evening fluid/caffeine adjustment', 'أعطِ أدوية البروستاتا الموصوفة؛ وعلّم ضبط سوائل/كافيين المساء'],
      ['Catheter care if inserted and reporting retention, blood or fever', 'عناية قسطرة إن أُدخلت والإبلاغ عن احتباس أو دم أو حمى'],
    ],
    examTip: ['Older man + weak stream + nocturia = BPH pattern; painful inability to void is retention.', 'مسن + تيار ضعيف + بول ليلي = نمط تضخم بروستاتا؛ والعجز المؤلم عن التبول احتباس.'],
  },
  'renal-09': {
    signs: [
      ['Often silent early; urinary symptoms like BPH', 'صامت مبكراً غالباً؛ وأعراض بولية كالتضخم الحميد'],
      ['Hard irregular prostate nodule; raised PSA', 'عقدة بروستاتا صلبة غير منتظمة؛ وPSA مرتفع'],
      ['Bone/back pain and weight loss in spread', 'ألم عظام/ظهر ونقص وزن عند الانتشار'],
    ],
    management: [
      ['Assess urinary symptoms, pain, weight and psychological concerns', 'قيّم الأعراض البولية والألم والوزن والمخاوف النفسية'],
      ['Prepare for biopsy/imaging and prescribed hormonal/surgical/radiation treatment', 'جهّز للخزعة/التصوير والعلاج الهرموني/الجراحي/الإشعاعي الموصوف'],
      ['Catheter/continence support and bone-pain management as prescribed', 'دعم قسطرة/تحكم بول وإدارة ألم عظام كما وُصف'],
    ],
    examTip: ['Hard nodule + raised PSA + bone pain = prostate cancer pattern; PSA alone is not diagnostic.', 'عقدة صلبة + PSA مرتفع + ألم عظام = نمط سرطان بروستاتا؛ وPSA وحده غير مشخص.'],
  },
  'renal-10': {
    signs: [
      ['Enlarged cystic kidneys and family history', 'كلى متكيسة كبيرة وتاريخ عائلي'],
      ['Hypertension, hematuria and flank pain', 'ارتفاع ضغط ودم بول وألم خاصرة'],
      ['Associated cerebral berry aneurysms', 'تمددات أوعية دماغية مصاحبة'],
    ],
    management: [
      ['Monitor blood pressure, urine blood/infection and pain', 'راقب الضغط ودم/عدوى البول والألم'],
      ['Prescribed blood-pressure control, hydration advice and nephrotoxin avoidance', 'ضبط ضغط موصوف ونصيحة ترطيب وتجنب سموم الكلى'],
      ['Family screening/genetic counseling referral and thunderclap-headache warning', 'إحالة فحص عائلة/استشارة وراثية وتحذير صداع رعدي'],
    ],
    examTip: ['Bilateral cystic kidneys + family history + berry aneurysm = ADPKD.', 'كلى متكيسة ثنائية + تاريخ عائلي + تمدد توتي = كلى متعددة الكيسات الوراثي.'],
  },
  'renal-11': {
    signs: [
      ['Dark tea/cola urine after crush or extreme exertion', 'بول شاي/كولا داكن بعد سحق أو مجهود شديد'],
      ['Muscle pain, weakness and swelling', 'ألم عضلات وضعف وتورم'],
      ['Very high CK; hyperkalemia and AKI risk', 'CK مرتفع جداً؛ وخطر فرط بوتاسيوم وإصابة كلى'],
    ],
    management: [
      ['Prescribed aggressive IV fluids and strict urine output monitoring', 'سوائل وريدية مكثفة موصوفة ومراقبة بول دقيقة'],
      ['Monitor potassium, calcium, acid-base, ECG and compartment signs', 'راقب البوتاسيوم والكالسيوم والحموضة ورسم القلب وعلامات الحيز'],
      ['Avoid nephrotoxic medicines and escalate oliguria or ECG changes', 'تجنب أدوية سامة للكلى وصعّد قلة البول أو تغير رسم القلب'],
    ],
    examTip: ['Dark urine + muscle injury + huge CK = rhabdomyolysis; fluids protect the kidneys.', 'بول داكن + إصابة عضلات + CK هائل = انحلال ربيدات؛ والسوائل تحمي الكلى.'],
  },
  'renal-12': {
    signs: [
      ['Child weeks after throat/skin streptococcal infection', 'طفل بعد أسابيع من عدوى عقدية حلق/جلد'],
      ['Cola urine, morning facial edema and hypertension', 'بول كولا ووذمة وجه صباحية وارتفاع ضغط'],
      ['Low C3 complement', 'انخفاض متمم C3'],
    ],
    management: [
      ['Monitor blood pressure, urine output/color, weight and edema', 'راقب الضغط وكمية/لون البول والوزن والوذمة'],
      ['Fluid/salt restriction and prescribed antihypertensive/diuretic therapy', 'تقييد سوائل/ملح وعلاج ضغط/مدر موصوف'],
      ['Escalate severe hypertension, breathlessness or reduced urine', 'صعّد ارتفاع ضغط شديداً أو ضيق نفس أو نقص بول'],
    ],
    examTip: ['Cola urine + facial edema + hypertension after strep throat = post-streptococcal GN.', 'بول كولا + وذمة وجه + ضغط بعد التهاب حلق عقدي = التهاب كبيبات ما بعد العقديات.'],
  },
  'renal-13': {
    signs: [
      ['Hemoptysis with breathlessness', 'نفث دم مع ضيق نفس'],
      ['Rapidly rising creatinine and blood/protein in urine', 'كرياتينين صاعد سريعاً ودم/بروتين في البول'],
      ['Fatigue and anemia', 'إرهاق وفقر دم'],
    ],
    management: [
      ['Monitor breathing, saturation, hemoptysis, urine output and blood pressure', 'راقب التنفس والتشبع ونفث الدم وكمية البول والضغط'],
      ['Urgent specialist escalation; prepare for biopsy/immunosuppression/plasma exchange as ordered', 'تصعيد تخصصي عاجل؛ وجهّز لخزعة/تثبيط مناعة/تبادل بلازما حسب الطلب'],
      ['Infection precautions and bleeding observation during treatment', 'احتياطات عدوى وملاحظة نزيف أثناء العلاج'],
    ],
    examTip: ['Lung hemorrhage + rapidly progressive GN + anti-GBM = Goodpasture syndrome.', 'نزيف رئة + التهاب كبيبات سريع + anti-GBM = متلازمة غودباستشر.'],
  },
  'renal-14': {
    signs: [
      ['Painful palpable distended bladder above pubis', 'مثانة ممتلئة مؤلمة محسوسة فوق العانة'],
      ['Complete inability to void despite urge', 'عجز كامل عن التبول رغم الرغبة'],
      ['Agitation and lower abdominal pain', 'هياج وألم بطن سفلي'],
    ],
    management: [
      ['Bladder scan as ordered and urgent catheterization per protocol/prescription', 'مسح مثانة حسب الطلب وقسطرة عاجلة حسب البروتوكول/الوصف'],
      ['Monitor drained volume, urine output, blood pressure and post-obstruction diuresis', 'راقب الحجم المصرف وكمية البول والضغط وإدرار ما بعد الانسداد'],
      ['Aseptic catheter care and identify/treat the cause', 'عناية قسطرة معقمة وتحديد/علاج السبب'],
    ],
    examTip: ['Painful distended bladder + cannot void = acute retention; catheter drainage is the priority.', 'مثانة ممتلئة مؤلمة + عجز تبول = احتباس حاد؛ وتصريف القسطرة الأولوية.'],
  },
  // ---- Neurology --------------------------------------------------------------
  'neuro-01': {
    signs: [
      ['Sudden face/arm weakness and speech disturbance (FAST)', 'ضعف وجه/ذراع واضطراب كلام مفاجئ (FAST)'],
      ['Sudden vision loss, neglect or leg weakness may occur', 'قد يحدث فقدان رؤية أو إهمال أو ضعف ساق مفاجئ'],
      ['Deficit maximal at onset, within minutes', 'العجز أقصى عند البداية خلال دقائق'],
    ],
    management: [
      ['FAST assessment, note onset time, emergency escalation and urgent CT pathway', 'تقييم FAST وتسجيل وقت البداية وتصعيد طارئ ومسار مقطعية عاجل'],
      ['Monitor airway, glucose, blood pressure, temperature and swallow before oral intake', 'راقب مجرى الهواء والسكر والضغط والحرارة والبلع قبل الفم'],
      ['Prepare for thrombolysis/thrombectomy if eligible; stroke-unit care and early mobilization as advised', 'جهّز لمذيب جلطة/استئصال خثرة إن كان مؤهلاً؛ ورعاية وحدة سكتة وحركة مبكرة كما يُنصح'],
    ],
    examTip: ['FAST — Face, Arms, Speech, Time. Time is brain; record last-known-well time.', 'FAST — وجه وذراعان وكلام ووقت. الوقت دماغ؛ وسجّل آخر وقت طبيعي.'],
  },
  'neuro-02': {
    signs: [
      ['Sudden severe headache and vomiting', 'صداع شديد مفاجئ وقيء'],
      ['Focal weakness/speech loss with deteriorating consciousness', 'ضعف بؤري/فقدان كلام مع تدهور وعي'],
      ['Severe hypertension often present', 'ارتفاع ضغط شديد غالباً'],
    ],
    management: [
      ['Emergency escalation, airway/consciousness monitoring and urgent CT pathway', 'تصعيد طارئ ومراقبة مجرى هواء/وعي ومسار مقطعية عاجل'],
      ['Nil by mouth until swallow assessed; prescribed blood-pressure control', 'صيام حتى تقييم البلع؛ وضبط ضغط موصوف'],
      ['Frequent neuro observations; escalate pupil changes or falling consciousness', 'ملاحظات عصبية متكررة؛ وصعّد تغير حدقة أو هبوط وعي'],
    ],
    examTip: ['Headache/vomiting + focal deficit + hypertension = hemorrhagic stroke until CT proves otherwise; no thrombolysis.', 'صداع/قيء + عجز بؤري + ضغط = سكتة نزفية حتى تثبت المقطعية العكس؛ ولا مذيب جلطة.'],
  },
  'neuro-03': {
    signs: [
      ['Stroke-like focal deficit that resolves completely', 'عجز بؤري كالسكتة يزول تماماً'],
      ['Face/arm weakness or speech disturbance for minutes', 'ضعف وجه/ذراع أو اضطراب كلام لدقائق'],
      ['No permanent infarction', 'لا احتشاء دائم'],
    ],
    management: [
      ['Treat as emergency even if resolved: FAST, glucose, ECG and urgent assessment', 'عاملها كطارئة حتى لو زالت: FAST وسكر ورسم قلب وتقييم عاجل'],
      ['Monitor for recurrence and prepare carotid/brain imaging as ordered', 'راقب التكرار وجهّز تصوير سباتي/دماغ حسب الطلب'],
      ['Give prescribed antiplatelet/statin therapy and teach stroke warning signs', 'أعطِ مضاد صفائح/ستاتين موصوف وعلّم علامات تحذير السكتة'],
    ],
    examTip: ['Resolved focal deficit = TIA, a warning stroke — same-day urgent evaluation, never reassurance alone.', 'عجز بؤري زال = نوبة عابرة، سكتة تحذيرية — تقييم عاجل في نفس اليوم لا طمأنة فقط.'],
  },
  'neuro-04': {
    signs: [
      ['Thunderclap headache peaking in seconds — worst ever', 'صداع رعدي يبلغ ذروته في ثوانٍ — الأسوأ إطلاقاً'],
      ['Vomiting, neck stiffness and photophobia', 'قيء وتيبس رقبة وخوف من الضوء'],
      ['Collapse, seizure or reduced consciousness may occur', 'قد يحدث انهيار أو تشنج أو نقص وعي'],
    ],
    management: [
      ['Emergency escalation, bed rest in quiet dim room and neuro observations', 'تصعيد طارئ وراحة سرير في غرفة هادئة مظلمة وملاحظات عصبية'],
      ['Nil by mouth initially; prescribed analgesia/antiemetic and blood-pressure plan', 'صيام أولاً؛ ومسكن/مضاد قيء وخطة ضغط موصوفة'],
      ['Prepare for CT/angiography and aneurysm treatment; avoid straining', 'جهّز لمقطعية/تصوير أوعية وعلاج تمدد؛ وتجنب الحزق'],
    ],
    examTip: ['Thunderclap headache = subarachnoid hemorrhage until proven otherwise.', 'صداع رعدي = نزيف تحت عنكبوتية حتى يثبت العكس.'],
  },
  'neuro-05': {
    signs: [
      ['Fever, neck stiffness and altered consciousness', 'حمى وتيبس رقبة وتغير وعي'],
      ['Severe headache, photophobia and vomiting', 'صداع شديد وخوف ضوء وقيء'],
      ['Non-blanching purpuric rash in meningococcal disease', 'طفح فرفري لا يزول بالضغط في المكورات السحائية'],
    ],
    management: [
      ['Emergency escalation, droplet precautions and sepsis observations', 'تصعيد طارئ واحتياطات قطيرات وملاحظات إنتان'],
      ['Blood cultures as ordered without delaying prescribed IV antibiotics', 'مزارع دم حسب الطلب دون تأخير المضادات الوريدية الموصوفة'],
      ['Monitor consciousness, seizures, perfusion and rash spread', 'راقب الوعي والتشنجات والتروية وانتشار الطفح'],
    ],
    examTip: ['Fever + neck stiffness + altered consciousness = meningitis; do not delay antibiotics for lumbar puncture.', 'حمى + تيبس رقبة + تغير وعي = التهاب سحايا؛ ولا تؤخر المضاد لأجل البزل القطني.'],
  },
  'neuro-06': {
    signs: [
      ['Fever with confusion and personality/behavior change', 'حمى مع تشوش وتغير شخصية/سلوك'],
      ['Seizures and headache', 'تشنجات وصداع'],
      ['Temporal lobe involvement on imaging', 'إصابة فص صدغي في التصوير'],
    ],
    management: [
      ['Emergency escalation, neuro observations and seizure precautions', 'تصعيد طارئ وملاحظات عصبية واحتياطات تشنج'],
      ['Prescribed IV antiviral therapy started promptly as ordered', 'علاج مضاد فيروسات وريدي موصوف يبدأ سريعاً حسب الطلب'],
      ['Monitor airway, consciousness, fluids/electrolytes and behavior safely', 'راقب مجرى الهواء والوعي والسوائل/الأملاح والسلوك بأمان'],
    ],
    examTip: ['Fever + behavioral change + seizures = herpes encephalitis until proven otherwise; early aciclovir matters.', 'حمى + تغير سلوك + تشنجات = التهاب دماغ هربسي حتى يثبت العكس؛ والأسيكلوفير المبكر مهم.'],
  },
  'neuro-07': {
    signs: [
      ['Sudden loss of consciousness with stiffening', 'فقدان وعي مفاجئ مع تيبس'],
      ['Rhythmic jerking, tongue biting and incontinence', 'اهتزاز إيقاعي وعض لسان وسلس'],
      ['Postictal sleep, confusion and headache', 'نوم وتشوش وصداع بعد النوبة'],
    ],
    management: [
      ['Protect from injury, time the seizure, loosen tight clothing — nothing in the mouth', 'احمِ من الإصابة ووقّت النوبة وفك الملابس الضيقة — لا شيء في الفم'],
      ['Recovery position when jerking stops; monitor airway/breathing and glucose', 'وضع إفاقة عند توقف الاهتزاز؛ وراقب مجرى الهواء/التنفس والسكر'],
      ['Escalate prolonged/repeated seizures, injury or slow recovery; document details', 'صعّد نوبات مطولة/متكررة أو إصابة أو تعافياً بطيئاً؛ ووثّق التفاصيل'],
    ],
    examTip: ['During a seizure: protect, time, nothing in mouth. Postictal confusion supports a true generalized seizure.', 'أثناء النوبة: احمِ ووقّت ولا شيء بالفم. وتشوش ما بعد النوبة يدعم نوبة معممة حقيقية.'],
  },
  'neuro-08': {
    signs: [
      ['Continuous seizure activity without recovery', 'نشاط تشنجي مستمر دون تعافٍ'],
      ['Repeated seizures without regaining consciousness', 'تشنجات متكررة دون استعادة وعي'],
      ['Hypoxia, acidosis and hyperthermia develop', 'يتطور نقص أكسجين وحماض وارتفاع حرارة'],
    ],
    management: [
      ['Call emergency help, protect airway, give oxygen as prescribed and time seizures', 'اطلب مساعدة طارئة واحمِ مجرى الهواء وأعطِ أكسجين موصوفاً ووقّت التشنجات'],
      ['IV access, glucose check and prescribed rescue antiseizure medicines per protocol', 'وصول وريدي وفحص سكر وأدوية إنقاذ مضادة تشنج موصوفة حسب البروتوكول'],
      ['Continuous monitoring and preparation for critical care/anaesthetic support', 'مراقبة مستمرة وتجهيز لرعاية حرجة/دعم تخدير'],
    ],
    examTip: ['Seizure continuing beyond five minutes = status epilepticus; treat as a time-critical emergency.', 'تشنج يستمر أكثر من خمس دقائق = حالة صرعية؛ وعامله كطارئة وقتية.'],
  },
  'neuro-09': {
    signs: [
      ['Throbbing one-sided headache with nausea', 'صداع نابض في جهة واحدة مع غثيان'],
      ['Sensitivity to light and sound; wants dark quiet room', 'حساسية للضوء والصوت؛ ويريد غرفة مظلمة هادئة'],
      ['Zigzag visual aura may precede pain', 'قد تسبق الألم أورة بصرية متعرجة'],
    ],
    management: [
      ['Quiet dim environment, assess pain/neurology and red flags', 'بيئة هادئة مظلمة وقيّم الألم/الأعصاب وعلامات الإنذار'],
      ['Give prescribed acute migraine therapy early as directed', 'أعطِ علاج الشقيقة الحاد الموصوف مبكراً كما وُجهت'],
      ['Headache diary, trigger management and preventive adherence education', 'مذكرة صداع وإدارة محفزات وتثقيف التزام وقائي'],
    ],
    examTip: ['Aura + unilateral throbbing + photo/phonophobia = migraine; thunderclap onset is not migraine until excluded.', 'أورة + نبض أحادي + خوف ضوء/صوت = شقيقة؛ والبداية الرعدية ليست شقيقة حتى تُستبعد.'],
  },
  'neuro-10': {
    signs: [
      ['Severe one-sided pain around the eye, often at night', 'ألم شديد حول العين في جهة واحدة غالباً ليلاً'],
      ['Tearing, red eye, blocked/runny nostril same side', 'دموع واحمرار عين وانسداد/سيلان أنف بنفس الجهة'],
      ['Restless pacing, cannot lie still', 'تململ ومشي ولا يستطيع الاستلقاء ساكناً'],
    ],
    management: [
      ['Assess pain/autonomic signs and exclude red flags', 'قيّم الألم/العلامات الذاتية واستبعد علامات الإنذار'],
      ['Give prescribed acute therapy (oxygen/triptan as ordered) promptly', 'أعطِ العلاج الحاد الموصوف (أكسجين/تريبتان حسب الطلب) سريعاً'],
      ['Attack diary and trigger (alcohol) avoidance education', 'مذكرة نوبات وتثقيف تجنب محفز (الكحول)'],
    ],
    examTip: ['Restless patient + tearing/red eye + nocturnal orbital pain = cluster headache.', 'مريض متململ + دموع/عين حمراء + ألم محجري ليلي = صداع عنقودي.'],
  },
  'neuro-11': {
    signs: [
      ['Bilateral pressing band-like headache', 'صداع ضاغط كالحزام في الجهتين'],
      ['Mild-moderate, no nausea or aura', 'خفيف لمتوسط بلا غثيان أو أورة'],
      ['Neck/shoulder tension; linked to stress/poor posture', 'شد رقبة/كتف؛ مرتبط بتوتر/وضعية سيئة'],
    ],
    management: [
      ['Screen red flags and assess triggers, sleep, posture and analgesic overuse', 'افحص علامات الإنذار والمحفزات والنوم والوضعية وإفراط المسكنات'],
      ['Prescribed simple analgesia as directed; heat/massage and relaxation', 'مسكن بسيط موصوف كما وُجهت؛ وحرارة/تدليك واسترخاء'],
      ['Teach regular sleep, exercise, hydration and screen breaks', 'علّم نوماً منتظماً وتمريناً وترطيباً واستراحات شاشة'],
    ],
    examTip: ['Band-like bilateral pain without nausea/aura = tension headache; new/worst/thunderclap needs urgent workup.', 'ألم حزامي ثنائي بلا غثيان/أورة = صداع توتر؛ والجديد/الأسوأ/الرعدي يحتاج فحصاً عاجلاً.'],
  },
  'neuro-12': {
    signs: [
      ['Resting pill-rolling tremor', 'رعشة راحة كدحرجة حبة'],
      ['Bradykinesia and cogwheel rigidity', 'بطء حركة وتيبس ترسي'],
      ['Shuffling gait, stooped posture and masked face', 'مشية متثاقلة وانحناء ووجه مقنّع'],
    ],
    management: [
      ['Give prescribed dopaminergic medicines ON TIME — delays worsen mobility/swallowing', 'أعطِ أدوية الدوبامين الموصوفة في وقتها تماماً — التأخير يفاقم الحركة/البلع'],
      ['Fall precautions, mobility/physio support and swallow assessment', 'احتياطات سقوط ودعم حركة/علاج طبيعي وتقييم بلع'],
      ['Monitor constipation, mood, sleep and orthostatic symptoms', 'راقب الإمساك والمزاج والنوم وأعراض الوقوف'],
    ],
    examTip: ['Rest tremor + rigidity + bradykinesia = Parkinson; medicine timing is the tested nursing priority.', 'رعشة راحة + تيبس + بطء = باركنسون؛ وتوقيت الدواء أولوية التمريض الممتحنة.'],
  },
  'neuro-13': {
    signs: [
      ['Gradual loss of recent memory', 'فقدان تدريجي للذاكرة القريبة'],
      ['Word-finding, navigation and judgment difficulty', 'صعوبة إيجاد كلمات وملاحة وحكم'],
      ['Slow decline over years; personality change later', 'تدهور بطيء على سنوات؛ وتغير شخصية لاحقاً'],
    ],
    management: [
      ['Consistent routine, orientation cues and calm communication', 'روتين ثابت وإشارات توجيه وتواصل هادئ'],
      ['Safety assessment: wandering, cooking, medicines, driving referral', 'تقييم أمان: تجول وطبخ وأدوية وإحالة قيادة'],
      ['Support nutrition, activity, sleep and caregiver wellbeing', 'ادعم التغذية والنشاط والنوم ورفاه مقدم الرعاية'],
    ],
    examTip: ['Insidious recent-memory loss over years = Alzheimer; acute fluctuating confusion is delirium instead.', 'فقدان ذاكرة قريبة خفي على سنوات = ألزهايمر؛ والتشوش الحاد المتقلب هذيان.'],
  },
  'neuro-14': {
    signs: [
      ['Painful optic neuritis and double vision', 'التهاب عصب بصري مؤلم وازدواج رؤية'],
      ['Limb weakness/numbness in relapses separated in time/place', 'ضعف/تنميل أطراف في انتكاسات متفرقة زماناً/مكاناً'],
      ['Lhermitte sign, fatigue, bladder and heat sensitivity', 'علامة ليرميت وإرهاق ومثانة وحساسية حر'],
    ],
    management: [
      ['Assess vision, mobility, bladder, fatigue and relapse symptoms', 'قيّم الرؤية والحركة والمثانة والإرهاق وأعراض الانتكاس'],
      ['Give prescribed relapse/disease-modifying therapy; infection vigilance', 'أعطِ علاج الانتكاس/المعدل للمرض الموصوف؛ ويقظة عدوى'],
      ['Energy conservation, cooling strategies, physio and bladder care', 'حفظ طاقة واستراتيجيات تبريد وعلاج طبيعي وعناية مثانة'],
    ],
    examTip: ['Lesions separated in space and time + optic neuritis = multiple sclerosis.', 'آفات متفرقة مكاناً وزماناً + التهاب عصب بصري = تصلب متعدد.'],
  },
  'neuro-15': {
    signs: [
      ['Progressive painless weakness with wasting and fasciculations', 'ضعف تدريجي غير مؤلم مع ضمور وتحزمات'],
      ['Brisk reflexes/stiffness combined with lower motor signs', 'منعكسات نشطة/تيبس مع علامات عصب سفلي'],
      ['Speech/swallow difficulty; sensation and bladder spared', 'صعوبة كلام/بلع؛ والإحساس والمثانة سليمان'],
    ],
    management: [
      ['Assess breathing, cough, swallow, nutrition and mobility', 'قيّم التنفس والسعال والبلع والتغذية والحركة'],
      ['Communication aids, physio/OT/speech therapy coordination', 'وسائل تواصل وتنسيق علاج طبيعي/وظيفي/نطق'],
      ['Advance-care planning support and prescribed symptom medicines', 'دعم تخطيط رعاية مسبق وأدوية أعراض موصوفة'],
    ],
    examTip: ['Upper + lower motor neuron signs together, no sensory loss = ALS pattern.', 'علامات عصب علوي + سفلي معاً بلا فقدان حسي = نمط ALS.'],
  },
  'neuro-16': {
    signs: [
      ['Fatigable weakness worse with activity/end of day', 'ضعف قابل للإجهاد يزيد بالنشاط/آخر اليوم'],
      ['Ptosis and double vision first', 'تدلي جفن وازدواج رؤية أولاً'],
      ['Speech, chewing, swallowing and breathing weakness in crisis', 'ضعف كلام ومضغ وبلع وتنفس في الأزمة'],
    ],
    management: [
      ['Assess breathing, cough, swallow and speech frequently', 'قيّم التنفس والسعال والبلع والكلام باستمرار'],
      ['Give prescribed anticholinesterase/immunosuppressant therapy on schedule', 'أعطِ مضاد الكولينستراز/مثبط المناعة الموصوف في موعده'],
      ['Rest periods, small soft meals and urgent escalation for breathlessness', 'فترات راحة ووجبات لينة صغيرة وتصعيد عاجل لضيق النفس'],
    ],
    examTip: ['Fatigable ptosis/diplopia better with rest = myasthenia; respiratory weakness is the crisis.', 'تدلي/ازدواج قابل للإجهاد يتحسن بالراحة = وهن عضلي؛ وضعف التنفس هو الأزمة.'],
  },
  'neuro-17': {
    signs: [
      ['Symmetrical ascending leg weakness after infection', 'ضعف ساقين صاعد متناظر بعد عدوى'],
      ['Absent reflexes and tingling', 'غياب منعكسات وتنميل'],
      ['Facial, swallow and respiratory muscle weakness may follow', 'قد يتبعه ضعف وجه وبلع وعضلات تنفس'],
    ],
    management: [
      ['Frequent respiratory monitoring: saturation, vital capacity as ordered, cough/swallow', 'مراقبة تنفس متكررة: تشبع وسعة حيوية حسب الطلب وسعال/بلع'],
      ['Continuous ECG/blood-pressure monitoring for autonomic instability', 'مراقبة مستمرة لرسم القلب/الضغط لعدم استقرار ذاتي'],
      ['Prepare prescribed IV immunoglobulin/plasma exchange; VTE/pressure-area prevention', 'جهّز جلوبولين مناعي وريدي/تبادل بلازما موصوف؛ ووقاية خثار/قرح ضغط'],
    ],
    examTip: ['Ascending weakness + absent reflexes after infection = Guillain-Barre; breathing is the priority.', 'ضعف صاعد + غياب منعكسات بعد عدوى = غيلان باريه؛ والتنفس الأولوية.'],
  },
  'neuro-18': {
    signs: [
      ['Sudden paralysis of whole half of face including forehead', 'شلل مفاجئ لنصف الوجه كله بما فيه الجبهة'],
      ['Cannot close eye or raise eyebrow; drooling', 'لا يستطيع إغلاق العين أو رفع الحاجب؛ وسيلان لعاب'],
      ['Ear pain or altered taste may precede', 'قد يسبقه ألم أذن أو تغير تذوق'],
    ],
    management: [
      ['Exclude stroke urgently if any limb/speech signs; assess eye closure', 'استبعد السكتة عاجلاً عند أي علامات طرف/كلام؛ وقيّم إغلاق العين'],
      ['Eye protection: prescribed lubricants, patching/taping as advised', 'حماية عين: مرطبات موصوفة وتغطية/لصق كما يُنصح'],
      ['Give prescribed steroids early as ordered; facial exercises/speech support', 'أعطِ الستيرويدات الموصوفة مبكراً حسب الطلب؛ وتمارين وجه/دعم نطق'],
    ],
    examTip: ['Forehead involved = Bell palsy (lower motor neuron); forehead spared suggests stroke.', 'إصابة الجبهة = شلل بيل (عصب سفلي)؛ وسلامة الجبهة تشير لسكتة.'],
  },
  'neuro-19': {
    signs: [
      ['Involuntary dance-like chorea movements', 'حركات رقصية لا إرادية'],
      ['Cognitive decline and psychiatric symptoms', 'تدهور معرفي وأعراض نفسية'],
      ['Dominant family history, midlife onset', 'تاريخ عائلي سائد وبداية منتصف العمر'],
    ],
    management: [
      ['Assess mobility, falls, swallow, nutrition and mood/suicide risk', 'قيّم الحركة والسقوط والبلع والتغذية والمزاج/خطر الانتحار'],
      ['High-energy diet support as advised and prescribed movement/mood medicines', 'دعم غذاء عالي الطاقة كما يُنصح وأدوية حركة/مزاج موصوفة'],
      ['Genetic counseling referral and family support', 'إحالة استشارة وراثية ودعم أسرة'],
    ],
    examTip: ['Chorea + dementia/psychiatric change + dominant inheritance = Huntington disease.', 'رقص + خرف/تغير نفسي + وراثة سائدة = مرض هنتنغتون.'],
  },
  'neuro-20': {
    signs: [
      ['Magnetic unsteady gait in older adult', 'مشية مغناطيسية غير ثابتة عند مسن'],
      ['Cognitive slowing/dementia', 'بطء معرفي/خرف'],
      ['Urinary incontinence', 'سلس بول'],
    ],
    management: [
      ['Fall precautions, mobility assessment and continence care', 'احتياطات سقوط وتقييم حركة وعناية تحكم بول'],
      ['Prepare for imaging/lumbar puncture test and shunt assessment as ordered', 'جهّز لتصوير/اختبار بزل قطني وتقييم تحويلة حسب الطلب'],
      ['Monitor cognition/gait after procedures and wound/infection signs', 'راقب المعرفة/المشية بعد الإجراءات وعلامات جرح/عدوى'],
    ],
    examTip: ['Wet, wobbly, wacky: incontinence + gait disorder + dementia = normal pressure hydrocephalus.', 'بلل وترنح وخرف: سلس + اضطراب مشية + خرف = استسقاء ضغط طبيعي.'],
  },
  'neuro-21': {
    signs: [
      ['Morning headache worse coughing/bending', 'صداع صباحي يزيد بالسعال/الانحناء'],
      ['New seizures in an adult', 'تشنجات جديدة عند بالغ'],
      ['Papilledema, vomiting, focal deficit or personality change', 'وذمة حليمة وقيء وعجز بؤري أو تغير شخصية'],
    ],
    management: [
      ['Neuro observations, seizure precautions and headache/vomiting assessment', 'ملاحظات عصبية واحتياطات تشنج وتقييم صداع/قيء'],
      ['Give prescribed steroids/antiseizure medicines; prepare imaging/surgery pathway', 'أعطِ ستيرويدات/مضادات تشنج موصوفة؛ وجهّز مسار تصوير/جراحة'],
      ['Psychological support and clear information for patient/family', 'دعم نفسي ومعلومات واضحة للمريض/الأسرة'],
    ],
    examTip: ['Morning headache + papilledema + new adult seizure = raised intracranial pressure/tumor pattern.', 'صداع صباحي + وذمة حليمة + تشنج بالغ جديد = نمط ارتفاع ضغط داخل جمجمة/ورم.'],
  },
  'neuro-22': {
    signs: [
      ['Head injury then lucid interval', 'إصابة رأس ثم فترة صفاء'],
      ['Rapid deterioration: headache, vomiting, reduced consciousness', 'تدهور سريع: صداع وقيء ونقص وعي'],
      ['Dilated pupil on affected side; lens-shaped bleed on CT', 'حدقة متسعة بجهة الإصابة؛ ونزيف عدسي الشكل بالمقطعية'],
    ],
    management: [
      ['Emergency escalation, frequent neuro/pupil observations and airway monitoring', 'تصعيد طارئ وملاحظات عصبية/حدقة متكررة ومراقبة مجرى هواء'],
      ['Nil by mouth, head elevation as ordered and prepare for urgent surgery', 'صيام ورفع رأس حسب الطلب وتجهيز لجراحة عاجلة'],
      ['Avoid sedatives masking consciousness unless prescribed', 'تجنب مهدئات تحجب الوعي ما لم توصف'],
    ],
    examTip: ['Lucid interval + convex lens bleed = epidural hematoma, often middle meningeal artery.', 'فترة صفاء + نزيف عدسي محدب = ورم دموي فوق الجافية، غالباً شريان سحائي أوسط.'],
  },
  'neuro-23': {
    signs: [
      ['Gradual confusion, headache or weakness over days-weeks', 'تشوش أو صداع أو ضعف تدريجي على أيام لأسابيع'],
      ['Older adult/alcohol use after minor head injury', 'مسن/استخدام كحول بعد إصابة رأس بسيطة'],
      ['Crescent-shaped bleed on CT', 'نزيف هلالي الشكل بالمقطعية'],
    ],
    management: [
      ['Neuro observations, fall precautions and consciousness monitoring', 'ملاحظات عصبية واحتياطات سقوط ومراقبة وعي'],
      ['Review anticoagulant medicines with team; prepare imaging/surgery as ordered', 'راجع مضادات التجلط مع الفريق؛ وجهّز تصويراً/جراحة حسب الطلب'],
      ['Escalate worsening headache, vomiting, weakness or drowsiness', 'صعّد تدهور صداع أو قيء أو ضعف أو نعاس'],
    ],
    examTip: ['Crescent bleed + slow deterioration in older adult = subdural hematoma.', 'نزيف هلالي + تدهور بطيء عند مسن = ورم دموي تحت الجافية.'],
  },
  'neuro-24': {
    signs: [
      ['Brief electric-shock facial pain attacks', 'نوبات ألم وجه كصدمة كهربائية قصيرة'],
      ['Triggered by touch, chewing, brushing teeth or cold wind', 'يُثار باللمس أو المضغ أو غسل الأسنان أو هواء بارد'],
      ['Completely pain-free intervals; normal examination', 'فترات بلا ألم تماماً؛ وفحص طبيعي'],
    ],
    management: [
      ['Assess triggers, nutrition, oral hygiene and mood', 'قيّم المحفزات والتغذية ونظافة الفم والمزاج'],
      ['Give prescribed neuropathic pain therapy; monitor dizziness/sedation', 'أعطِ علاج ألم عصبي موصوفاً؛ وراقب الدوخة/التخدير'],
      ['Soft diet during attacks and dental/neurology referral support', 'غذاء لين أثناء النوبات ودعم إحالة أسنان/أعصاب'],
    ],
    examTip: ['Seconds of electric facial pain with triggers = trigeminal neuralgia.', 'ثوانٍ من ألم وجه كهربائي بمحفزات = ألم عصب ثلاثي التوائم.'],
  },
  // ---- Hematology, Immunity & Rheumatology -----------------------------------
  'heme-01': {
    signs: [
      ['Pallor, fatigue and breathlessness on exertion', 'شحوب وإرهاق وضيق نفس مع المجهود'],
      ['Angular cheilitis, spoon nails and pica', 'التهاب زوايا فم وأظافر ملعقية واشتهاء غريب'],
      ['Low MCV (microcytic anemia)', 'MCV منخفض (فقر دم صغير الخلايا)'],
    ],
    management: [
      ['Assess fatigue, bleeding source symptoms, diet and vital signs', 'قيّم الإرهاق وأعراض مصدر نزيف والغذاء والعلامات الحيوية'],
      ['Give prescribed iron correctly; teach dark stools and GI side effects', 'أعطِ الحديد الموصوف صحيحاً؛ وعلّم البراز الداكن وآثار الجهاز الهضمي'],
      ['Support investigations for blood loss and iron-rich diet education', 'ادعم فحوص فقدان الدم وتثقيف غذاء غني بالحديد'],
    ],
    examTip: ['Koilonychia + pica + low MCV = iron deficiency; find the source of loss.', 'أظافر ملعقية + اشتهاء غريب + MCV منخفض = نقص حديد؛ وابحث عن مصدر الفقدان.'],
  },
  'heme-02': {
    signs: [
      ['Pallor, fatigue and smooth painful tongue', 'شحوب وإرهاق ولسان أملس مؤلم'],
      ['Tingling/numbness and gait disturbance', 'تنميل/خدر واضطراب مشية'],
      ['High MCV (megaloblastic anemia)', 'MCV مرتفع (فقر دم ضخم الأرومات)'],
    ],
    management: [
      ['Assess neurology, gait/falls, diet and cognition', 'قيّم الأعصاب والمشية/السقوط والغذاء والمعرفة'],
      ['Give prescribed B12 replacement and monitor blood response', 'أعطِ تعويض B12 الموصوف وراقب استجابة الدم'],
      ['Teach dietary sources and lifelong replacement if absorption is impaired', 'علّم مصادر الغذاء والتعويض مدى الحياة إن ضعف الامتصاص'],
    ],
    examTip: ['Megaloblastic anemia + neurological signs = B12 deficiency; folate deficiency spares nerves.', 'فقر ضخم الأرومات + علامات عصبية = نقص B12؛ ونقص الفولات يبقي الأعصاب سليمة.'],
  },
  'heme-03': {
    signs: [
      ['Pallor, fatigue and glossitis', 'شحوب وإرهاق والتهاب لسان'],
      ['High MCV without neurological signs', 'MCV مرتفع دون علامات عصبية'],
      ['Risk in pregnancy: neural tube defects', 'خطر في الحمل: عيوب أنبوب عصبي'],
    ],
    management: [
      ['Assess diet, alcohol use, medicines and pregnancy status', 'قيّم الغذاء والكحول والأدوية وحالة الحمل'],
      ['Give prescribed folate and monitor blood response', 'أعطِ الفولات الموصوف وراقب استجابة الدم'],
      ['Teach folate-rich foods and periconception supplementation as advised', 'علّم أطعمة غنية بالفولات ومكملات حول الحمل كما يُنصح'],
    ],
    examTip: ['Megaloblastic anemia, no neurology = folate deficiency; check B12 before folate masks it.', 'فقر ضخم الأرومات بلا أعصاب = نقص فولات؛ وافحص B12 قبل أن يحجبه الفولات.'],
  },
  'heme-04': {
    signs: [
      ['Pallor and fatigue from anemia', 'شحوب وإرهاق من فقر الدم'],
      ['Recurrent/severe infections from low white cells', 'التهابات متكررة/شديدة من نقص كريات بيض'],
      ['Bruising/bleeding from low platelets', 'كدمات/نزيف من نقص صفائح'],
    ],
    management: [
      ['Strict infection precautions and temperature monitoring', 'احتياطات عدوى صارمة ومراقبة حرارة'],
      ['Bleeding precautions: soft toothbrush, avoid trauma/IM injections as advised', 'احتياطات نزيف: فرشاة ناعمة وتجنب إصابة/حقن عضلي كما يُنصح'],
      ['Prepare transfusions/immunosuppression/transplant pathway as ordered', 'جهّز نقل دم/تثبيط مناعة/مسار زرع حسب الطلب'],
    ],
    examTip: ['Pancytopenia + empty marrow = aplastic anemia; infection and bleeding precautions dominate nursing care.', 'نقص خلايا شامل + نخاع فارغ = فقر لا تنسجي؛ واحتياطات العدوى والنزيف تهيمن على الرعاية.'],
  },
  'heme-05': {
    signs: [
      ['Pallor with jaundice', 'شحوب مع يرقان'],
      ['Splenomegaly and dark urine', 'تضخم طحال وبول داكن'],
      ['Raised indirect bilirubin/LDH, low haptoglobin', 'بيليروبين غير مباشر/LDH مرتفع وهابتوغلوبين منخفض'],
    ],
    management: [
      ['Monitor hemoglobin symptoms, jaundice, urine color and spleen pain', 'راقب أعراض الهيموغلوبين واليرقان ولون البول وألم الطحال'],
      ['Hydration as advised and prescribed folate/steroid/other therapy', 'ترطيب كما يُنصح وفولات/ستيرويد/علاج موصوف'],
      ['Escalate rapid pallor, breathlessness, chest pain or dark urine increase', 'صعّد شحوباً سريعاً أو ضيق نفس أو ألم صدر أو زيادة بول داكن'],
    ],
    examTip: ['Anemia + jaundice + splenomegaly = hemolysis until proven otherwise.', 'فقر دم + يرقان + تضخم طحال = انحلال دم حتى يثبت العكس.'],
  },
  'heme-06': {
    signs: [
      ['Severe bone pain crises and dactylitis in children', 'أزمات ألم عظام شديد والتهاب أصابع عند أطفال'],
      ['Pallor, jaundice and splenomegaly', 'شحوب ويرقان وتضخم طحال'],
      ['Chest pain/fever/breathlessness in acute chest syndrome', 'ألم صدر/حمى/ضيق نفس في متلازمة الصدر الحادة'],
    ],
    management: [
      ['Prompt prescribed analgesia, warmth and hydration as advised; assess pain often', 'مسكن موصوف سريع ودفء وترطيب كما يُنصح؛ وقيّم الألم باستمرار'],
      ['Monitor saturation, breathing, temperature and hemoglobin symptoms', 'راقب التشبع والتنفس والحرارة وأعراض الهيموغلوبين'],
      ['Teach trigger avoidance, vaccinations/penicillin as prescribed and urgent fever advice', 'علّم تجنب المحفزات والتطعيمات/البنسلين الموصوف ونصيحة حمى عاجلة'],
    ],
    examTip: ['Painful crisis + hemolytic anemia = sickle cell; chest symptoms/fever are an emergency.', 'أزمة مؤلمة + فقر انحلالي = منجلي؛ وأعراض الصدر/الحمى طارئة.'],
  },
  'heme-07': {
    signs: [
      ['Severe anemia from early childhood', 'فقر دم شديد من طفولة مبكرة'],
      ['Liver/spleen enlargement and jaundice', 'تضخم كبد/طحال ويرقان'],
      ['Facial/skull bony changes, hair-on-end appearance', 'تغيرات عظمية وجه/جمجمة ومظهر شعر واقف'],
    ],
    management: [
      ['Prepare regular transfusions and monitor iron overload/chelation adherence', 'جهّز نقل دم منتظماً وراقب حمل الحديد/الالتزام بالاستخلاب'],
      ['Growth, nutrition, infection and spleen monitoring', 'مراقبة نمو وتغذية وعدوى وطحال'],
      ['Family genetic counseling and vaccination support', 'استشارة وراثية للأسرة ودعم تطعيم'],
    ],
    examTip: ['Severe childhood anemia + bony changes + transfusion dependence = beta thalassemia major.', 'فقر طفولة شديد + تغيرات عظمية + اعتماد نقل = ثلاسيميا بيتا كبرى.'],
  },
  'heme-08': {
    signs: [
      ['Petechiae, purpura and easy bruising', 'نمشات وفرفرية وكدمات سهلة'],
      ['Nose/gum bleeding; blood in urine/stool if severe', 'نزيف أنف/لثة؛ ودم بول/براز إن اشتد'],
      ['Very low platelets, other cell lines normal', 'صفائح منخفضة جداً وباقي الخلايا طبيعية'],
    ],
    management: [
      ['Bleeding precautions and activity restriction as advised', 'احتياطات نزيف وتقييد نشاط كما يُنصح'],
      ['Monitor bleeding sites, headache/neurology and hemoglobin symptoms', 'راقب أماكن النزيف والصداع/الأعصاب وأعراض الهيموغلوبين'],
      ['Give prescribed steroids/immunoglobulin; avoid NSAIDs/IM injections as advised', 'أعطِ ستيرويدات/جلوبولين مناعي موصوف؛ وتجنب مضادات التهاب/حقن عضلي كما يُنصح'],
    ],
    examTip: ['Isolated thrombocytopenia + mucocutaneous bleeding = ITP pattern.', 'نقص صفائح معزول + نزيف جلدي مخاطي = نمط نقص صفائح مناعي.'],
  },
  'heme-09': {
    signs: [
      ['Fever with hemolytic anemia and jaundice', 'حمى مع فقر انحلالي ويرقان'],
      ['Purpura/bleeding from thrombocytopenia', 'فرفرية/نزيف من نقص صفائح'],
      ['Confusion/neurological signs and renal impairment', 'تشوش/علامات عصبية وقصور كلوي'],
    ],
    management: [
      ['Emergency specialist escalation and frequent neuro/vital observations', 'تصعيد تخصصي عاجل وملاحظات عصبية/حيوية متكررة'],
      ['Prepare urgent plasma exchange as ordered; monitor lines/bleeding', 'جهّز تبادل بلازما عاجلاً حسب الطلب؛ وراقب الخطوط/النزيف'],
      ['Avoid platelet transfusion unless specialist directs', 'تجنب نقل الصفائح ما لم يوجه الأخصائي'],
    ],
    examTip: ['Schistocytes + thrombocytopenia + hemolysis = TTP until proven otherwise; plasma exchange is urgent.', 'خلايا مشققة + نقص صفائح + انحلال = TTP حتى يثبت العكس؛ وتبادل البلازما عاجل.'],
  },
  'heme-10': {
    signs: [
      ['Bleeding from puncture sites, gums and urine', 'نزيف من أماكن الوخز واللثة والبول'],
      ['Purpura, bruising and possible organ ischemia', 'فرفرية وكدمات واحتمال إقفار أعضاء'],
      ['Occurs with sepsis, trauma, obstetric catastrophe or malignancy', 'يحدث مع إنتان أو إصابة أو كارثة توليدية أو ورم'],
    ],
    management: [
      ['Emergency escalation, treat underlying cause pathway and frequent observations', 'تصعيد طارئ ومسار علاج السبب وملاحظات متكررة'],
      ['Bleeding precautions, pressure on puncture sites and blood-product preparation', 'احتياطات نزيف وضغط على أماكن الوخز وتجهيز منتجات دم'],
      ['Monitor perfusion, urine output, consciousness and limb ischemia', 'راقب التروية وكمية البول والوعي وإقفار الأطراف'],
    ],
    examTip: ['Bleeding AND clotting with consumed factors/platelets = DIC; treating the cause is essential.', 'نزيف وتجلط مع استهلاك عوامل/صفائح = DIC؛ وعلاج السبب أساسي.'],
  },
  'heme-11': {
    signs: [
      ['Deep joint/muscle bleeding after minor trauma', 'نزيف مفاصل/عضلات عميق بعد إصابة بسيطة'],
      ['Prolonged bleeding after procedures/dental work', 'نزيف مطوّل بعد إجراءات/أسنان'],
      ['Prolonged aPTT, low factor VIII', 'aPTT مطوّل وعامل ثامن منخفض'],
    ],
    management: [
      ['Rest/ice/compression/elevation for joint bleed as advised; assess pain/swelling', 'راحة/ثلج/ضغط/رفع لنزيف مفصل كما يُنصح؛ وقيّم ألماً/تورماً'],
      ['Give prescribed factor replacement promptly; avoid IM injections/NSAIDs as advised', 'أعطِ تعويض العامل الموصوف سريعاً؛ وتجنب حقناً عضلياً/مضادات التهاب كما يُنصح'],
      ['Teach home treatment plan, joint protection and head-injury warning', 'علّم خطة علاج منزلي وحماية مفاصل وتحذير إصابة رأس'],
    ],
    examTip: ['Hemarthrosis in a boy + prolonged aPTT = hemophilia A; factor replacement before procedures.', 'نزيف مفصل عند ولد + aPTT مطوّل = هيموفيليا A؛ وتعويض العامل قبل الإجراءات.'],
  },
  'heme-12': {
    signs: [
      ['Nosebleeds and gum bleeding', 'نزيف أنف ولثة'],
      ['Heavy menstrual bleeding and easy bruising', 'طمث غزير وكدمات سهلة'],
      ['Prolonged bleeding after dental/surgical procedures', 'نزيف مطوّل بعد إجراءات أسنان/جراحة'],
    ],
    management: [
      ['Bleeding precautions and menstrual/bleeding diary', 'احتياطات نزيف ومذكرة طمث/نزيف'],
      ['Give prescribed desmopressin/factor therapy for procedures as ordered', 'أعطِ ديزموبريسين/عاملاً موصوفاً للإجراءات حسب الطلب'],
      ['Iron-deficiency monitoring and dental/surgical planning', 'مراقبة نقص حديد وتخطيط أسنان/جراحة'],
    ],
    examTip: ['Mucocutaneous bleeding in both sexes = von Willebrand disease, commonest inherited bleeding disorder.', 'نزيف جلدي مخاطي في الجنسين = فون ويلبراند، أشيع اضطراب نزيف وراثي.'],
  },
  'heme-13': {
    signs: [
      ['Fever, pallor, bruising and bone pain in a child', 'حمى وشحوب وكدمات وألم عظام عند طفل'],
      ['Enlarged glands, liver and spleen', 'تضخم غدد وكبد وطحال'],
      ['Recurrent infections and fatigue', 'التهابات متكررة وإرهاق'],
    ],
    management: [
      ['Infection/bleeding precautions and temperature monitoring', 'احتياطات عدوى/نزيف ومراقبة حرارة'],
      ['Prepare chemotherapy pathway, hydration and tumor-lysis monitoring as ordered', 'جهّز مسار علاج كيميائي وترطيباً ومراقبة تحلل ورم حسب الطلب'],
      ['Family support, nutrition, mouth care and central-line care', 'دعم أسرة وتغذية وعناية فم وخط مركزي'],
    ],
    examTip: ['Child + pallor/bruising/bone pain/hepatosplenomegaly = ALL pattern.', 'طفل + شحوب/كدمات/ألم عظام/تضخم كبد وطحال = نمط لوكيميا لمفاوية حادة.'],
  },
  'heme-14': {
    signs: [
      ['Fatigue, weight loss and night sweats', 'إرهاق ونقص وزن وتعرق ليلي'],
      ['Massive splenomegaly with early satiety', 'تضخم طحال هائل مع شبع مبكر'],
      ['Very high white cell count; Philadelphia chromosome', 'كريات بيض عالية جداً؛ وكروموسوم فيلادلفيا'],
    ],
    management: [
      ['Monitor spleen pain/size, blood counts and infection/bleeding signs', 'راقب ألم/حجم الطحال وعد الدم وعلامات عدوى/نزيف'],
      ['Give prescribed targeted therapy and monitor adherence/side effects', 'أعطِ العلاج المستهدف الموصوف وراقب الالتزام/الآثار'],
      ['Hydration as advised and reporting fever, bruising or left shoulder pain', 'ترطيب كما يُنصح والإبلاغ عن حمى أو كدمات أو ألم كتف أيسر'],
    ],
    examTip: ['Massive spleen + very high WBC + BCR-ABL = chronic myeloid leukemia.', 'طحال هائل + كريات بيض عالية جداً + BCR-ABL = لوكيميا نخاعية مزمنة.'],
  },
  'heme-15': {
    signs: [
      ['Painless rubbery cervical lymph node', 'عقدة رقبة مطاطية غير مؤلمة'],
      ['B symptoms: fever, night sweats, weight loss', 'أعراض B: حمى وتعرق ليلي ونقص وزن'],
      ['Itching and pain after alcohol may occur', 'قد يحدث حكة وألم بعد الكحول'],
    ],
    management: [
      ['Assess nodes, temperature, weight, itching and fatigue', 'قيّم العقد والحرارة والوزن والحكة والإرهاق'],
      ['Prepare biopsy/staging and prescribed chemo/radiation pathway', 'جهّز خزعة/تحديد مرحلة ومسار علاج كيميائي/إشعاعي موصوف'],
      ['Infection precautions, nutrition and psychological support', 'احتياطات عدوى وتغذية ودعم نفسي'],
    ],
    examTip: ['Rubbery node + B symptoms + Reed-Sternberg cells = Hodgkin lymphoma.', 'عقدة مطاطية + أعراض B + خلايا ريد ستيرنبرغ = ليمفوما هودجكين.'],
  },
  'heme-16': {
    signs: [
      ['Back/bone pain and pathological fractures', 'ألم ظهر/عظام وكسور مرضية'],
      ['Anemia, recurrent infections and fatigue', 'فقر دم والتهابات متكررة وإرهاق'],
      ['Renal failure, hypercalcemia and Bence-Jones protein', 'فشل كلوي وارتفاع كالسيوم وبروتين بنس جونز'],
    ],
    management: [
      ['Hydration as prescribed, calcium/renal monitoring and strict fluid balance', 'ترطيب موصوف ومراقبة كالسيوم/كلى وتوازن سوائل دقيق'],
      ['Pain control, mobility/fall precautions and bone-protective therapy as ordered', 'ضبط ألم واحتياطات حركة/سقوط وعلاج حماية عظام حسب الطلب'],
      ['Infection vigilance and prescribed anti-myeloma therapy support', 'يقظة عدوى ودعم علاج ورم نخاعي موصوف'],
    ],
    examTip: ['CRAB: hyperCalcemia, Renal failure, Anemia, Bone lesions = multiple myeloma.', 'CRAB: كالسيوم عالٍ وفشل كلوي وفقر دم وآفات عظام = ورم نخاعي متعدد.'],
  },
  'heme-17': {
    signs: [
      ['Facial redness (plethora) and headache', 'احمرار وجه وصداع'],
      ['Itching after hot shower', 'حكة بعد دش ساخن'],
      ['Splenomegaly, raised hemoglobin and JAK2 mutation', 'تضخم طحال وهيموغلوبين مرتفع وطفرة JAK2'],
    ],
    management: [
      ['Monitor blood counts, blood pressure, spleen and thrombosis symptoms', 'راقب عد الدم والضغط والطحال وأعراض الخثار'],
      ['Prepare prescribed venesection/cytoreductive therapy; hydration advice', 'جهّز فصداً/علاجاً خافض خلايا موصوفاً؛ ونصيحة ترطيب'],
      ['Teach reporting chest pain, dyspnea, visual change or limb swelling', 'علّم الإبلاغ عن ألم صدر أو ضيق نفس أو تغير رؤية أو تورم طرف'],
    ],
    examTip: ['Aquagenic itching + plethora + high Hb + JAK2 = polycythemia vera.', 'حكة بعد ماء + احمرار + هيموغلوبين عالٍ + JAK2 = كثرة حمر حقيقية.'],
  },
  'heme-18': {
    signs: [
      ['Butterfly rash sparing nasolabial folds, photosensitivity', 'طفح فراشة يبقي ثنيات الأنف وحساسية ضوء'],
      ['Joint pain, mouth ulcers, hair loss and fatigue', 'ألم مفاصل وقرح فم وتساقط شعر وإرهاق'],
      ['Proteinuria/renal disease, serositis and cytopenias', 'بروتين بول/مرض كلى والتهاب أغشية ونقص خلايا'],
    ],
    management: [
      ['Monitor urine protein, blood pressure, edema, joints, skin and temperature', 'راقب بروتين البول والضغط والوذمة والمفاصل والجلد والحرارة'],
      ['Give prescribed steroids/immunosuppressants; infection and bone-health vigilance', 'أعطِ ستيرويدات/مثبطات مناعة موصوفة؛ ويقظة عدوى وصحة عظام'],
      ['Sun protection, vaccination advice and flare reporting education', 'حماية شمس ونصيحة تطعيم وتثقيف إبلاغ تفاقم'],
    ],
    examTip: ['Butterfly rash + arthritis + proteinuria + ANA = lupus pattern; kidneys decide severity.', 'طفح فراشة + التهاب مفاصل + بروتين بول + ANA = نمط ذئبة؛ والكلى تحدد الشدة.'],
  },
  'heme-19': {
    signs: [
      ['Symmetrical small-joint pain/swelling of hands/feet', 'ألم/تورم متناظر مفاصل صغيرة يدين/قدمين'],
      ['Morning stiffness lasting over an hour', 'تيبس صباحي أكثر من ساعة'],
      ['Ulnar deviation, swan-neck deformities, fatigue', 'انحراف زندي وتشوهات عنق بجعة وإرهاق'],
    ],
    management: [
      ['Assess pain, stiffness, function and joint protection needs', 'قيّم الألم والتيبس والوظيفة واحتياجات حماية المفاصل'],
      ['Give prescribed DMARD/biologic therapy; infection and lab monitoring', 'أعطِ DMARD/علاجاً بيولوجياً موصوفاً؛ ومراقبة عدوى وتحاليل'],
      ['Heat/cold, pacing, splints/physio and cardiovascular risk education', 'حرارة/برد وتنظيم نشاط وجبائر/علاج طبيعي وتثقيف خطر قلبي'],
    ],
    examTip: ['Symmetrical small joints + prolonged morning stiffness = RA; brief stiffness suggests osteoarthritis.', 'مفاصل صغيرة متناظرة + تيبس صباحي مطوّل = روماتويد؛ والتيبس القصير يشير لخشونة.'],
  },
  'heme-20': {
    signs: [
      ['Sudden excruciating hot swollen big toe (podagra)', 'إبهام قدم حار متورم مؤلم جداً فجأة'],
      ['Pain peaks quickly; skin red/shiny', 'يبلغ الألم ذروته سريعاً؛ وجلد أحمر لامع'],
      ['Triggered by alcohol, red meat, illness or diuretics', 'يُثار بكحول أو لحم أحمر أو مرض أو مدرات'],
    ],
    management: [
      ['Rest, elevate and ice the joint as advised; assess pain', 'راحة ورفع وثلج للمفصل كما يُنصح؛ وقيّم الألم'],
      ['Give prescribed anti-inflammatory/colchicine therapy; hydration as advised', 'أعطِ مضاد التهاب/كولشيسين موصوفاً؛ وترطيب كما يُنصح'],
      ['Long-term urate-lowering adherence and trigger/diet education', 'التزام خافض حمض يوريك طويل الأمد وتثقيف محفزات/غذاء'],
    ],
    examTip: ['Podagra overnight = gout; a hot joint with fever still needs septic arthritis exclusion.', 'إبهام قدم مؤلم ليلاً = نقرس؛ والمفصل الحار مع حمى يحتاج استبعاد التهاب مفصل إنتاني.'],
  },
  'heme-21': {
    signs: [
      ['Joint pain worse with use, better with rest', 'ألم مفصل يزيد بالاستخدام ويتحسن بالراحة'],
      ['Brief morning stiffness and crepitus', 'تيبس صباحي قصير وفرقعة'],
      ['Heberden nodes and bony enlargement', 'عقد هيبردن وتضخم عظمي'],
    ],
    management: [
      ['Weight management, strengthening exercise and physio support', 'إدارة وزن وتمرين تقوية ودعم علاج طبيعي'],
      ['Heat/cold, pacing, walking aids and prescribed analgesia', 'حرارة/برد وتنظيم نشاط ووسائل مشي ومسكن موصوف'],
      ['Prepare joint replacement assessment when function/severity warrants', 'جهّز تقييم استبدال مفصل عند لزوم الوظيفة/الشدة'],
    ],
    examTip: ['Pain worse with use + brief stiffness + Heberden nodes = osteoarthritis.', 'ألم يزيد بالاستخدام + تيبس قصير + عقد هيبردن = خشونة مفاصل.'],
  },
  'heme-22': {
    signs: [
      ['Inflammatory back pain better with movement, worse rest', 'ألم ظهر التهابي يتحسن بالحركة ويزيد بالراحة'],
      ['Morning stiffness and progressive spinal rigidity', 'تيبس صباحي وتصلب فقري تدريجي'],
      ['Bamboo spine; HLA-B27 association; uveitis may occur', 'عمود خيزراني؛ وارتباط HLA-B27؛ وقد يحدث التهاب قزحية'],
    ],
    management: [
      ['Daily spinal mobility/posture exercises and physio plan', 'تمارين حركة/وضعية عمود يومية وخطة علاج طبيعي'],
      ['Give prescribed anti-inflammatory/biologic therapy; monitor infection', 'أعطِ مضاد التهاب/علاجاً بيولوجياً موصوفاً؛ وراقب العدوى'],
      ['Smoking cessation, eye-symptom reporting and fall/fracture precautions', 'ترك تدخين وإبلاغ أعراض عين واحتياطات سقوط/كسر'],
    ],
    examTip: ['Back pain improving with exercise in young man + bamboo spine = ankylosing spondylitis.', 'ألم ظهر يتحسن بالتمرين عند شاب + عمود خيزراني = التهاب فقار لاصق.'],
  },
  'heme-23': {
    signs: [
      ['Severe dry eyes: gritty, burning, red', 'جفاف عين شديد: رملي وحارق وأحمر'],
      ['Dry mouth, difficulty swallowing dry food, dental decay', 'جفاف فم وصعوبة بلع طعام جاف وتسوس أسنان'],
      ['Parotid swelling and joint fatigue', 'تورم نكفية وإرهاق مفاصل'],
    ],
    management: [
      ['Prescribed artificial tears/saliva substitutes and eye/mouth care', 'دموع/بدائل لعاب صناعية موصوفة وعناية عين/فم'],
      ['Frequent sips, sugar-free gum/lozenges as advised and dental hygiene', 'رشفات متكررة وعلكة/أقراص بلا سكر كما يُنصح ونظافة أسنان'],
      ['Monitor eye infection, dental problems and systemic symptoms', 'راقب عدوى عين ومشاكل أسنان وأعراضاً جهازية'],
    ],
    examTip: ['Dry eyes + dry mouth + parotid swelling = Sjogren syndrome.', 'جفاف عين + جفاف فم + تورم نكفية = متلازمة شوغرن.'],
  },
  'heme-24': {
    signs: [
      ['Raynaud phenomenon: white-blue-red fingers in cold', 'ظاهرة رينو: أصابع بيضاء زرقاء حمراء في البرد'],
      ['Tight shiny skin, sclerodactyly and telangiectasia', 'جلد مشدود لامع وتصلب أصابع وتوسع شعيرات'],
      ['Heartburn/dysphagia, breathlessness and hypertension risks', 'حرقة/عسر بلع وضيق نفس ومخاطر ارتفاع ضغط'],
    ],
    management: [
      ['Keep hands/core warm, protect fingers and inspect ulcers', 'أبقِ اليدين/الجسم دافئين واحمِ الأصابع وافحص القرح'],
      ['Monitor blood pressure, breathing, swallow/reflux and skin integrity', 'راقب الضغط والتنفس والبلع/الارتجاع وسلامة الجلد'],
      ['Give prescribed vasodilator/immunosuppressant therapy; smoking cessation', 'أعطِ موسع أوعية/مثبط مناعة موصوفاً؛ وترك تدخين'],
    ],
    examTip: ['Raynaud + tight skin/sclerodactyly = systemic sclerosis; sudden severe hypertension is a renal crisis warning.', 'رينو + جلد مشدود/تصلب أصابع = تصلب جهازي؛ وارتفاع ضغط شديد مفاجئ تحذير أزمة كلوية.'],
  },
  'heme-25': {
    signs: [
      ['New temporal headache in older adult with scalp tenderness', 'صداع صدغي جديد عند مسن مع ألم فروة'],
      ['Jaw pain on chewing (jaw claudication)', 'ألم فك عند المضغ'],
      ['Visual disturbance/loss and very high ESR/CRP', 'اضطراب/فقدان رؤية وESR/CRP عالٍ جداً'],
    ],
    management: [
      ['Urgent escalation for any visual symptoms; assess vision each contact', 'تصعيد عاجل لأي أعراض بصرية؛ وقيّم الرؤية كل تواصل'],
      ['Give prescribed high-dose steroids immediately as ordered — do not delay for biopsy', 'أعطِ ستيرويدات عالية الجرعة موصوفة فوراً حسب الطلب — لا تؤخر للخزعة'],
      ['Monitor glucose, blood pressure, mood, bones and infection on steroids', 'راقب السكر والضغط والمزاج والعظام والعدوى مع الستيرويدات'],
    ],
    examTip: ['Temporal headache + jaw claudication + visual loss risk = giant cell arteritis; steroids before biopsy.', 'صداع صدغي + ألم فك مضغ + خطر فقدان رؤية = التهاب شريان عملاق؛ والستيرويدات قبل الخزعة.'],
  },
  // ---- Infectious Diseases ----------------------------------------------------
  'inf-01': {
    signs: [
      ['Suspected infection with fever or hypothermia', 'عدوى مشتبهة مع حمى أو انخفاض حرارة'],
      ['Confusion, rapid breathing and tachycardia', 'تشوش وتنفس سريع وتسارع قلب'],
      ['Hypotension, mottled skin, oliguria and raised lactate in shock', 'هبوط ضغط وجلد مبقع وقلة بول ولاكتات مرتفع في الصدمة'],
    ],
    management: [
      ['Sepsis escalation: cultures/lactate as ordered without delaying prescribed antibiotics', 'تصعيد إنتان: مزارع/لاكتات حسب الطلب دون تأخير مضادات موصوفة'],
      ['Prescribed IV fluids/oxygen, strict urine output and frequent observations', 'سوائل/أكسجين وريدي موصوف وحساب بول دقيق وملاحظات متكررة'],
      ['Find/control source, monitor perfusion/consciousness and prepare critical care', 'ابحث/سيطر على المصدر وراقب التروية/الوعي وجهّز رعاية حرجة'],
    ],
    examTip: ['Infection + organ dysfunction = sepsis; hypotension despite fluids = septic shock.', 'عدوى + خلل عضو = إنتان؛ وهبوط ضغط رغم السوائل = صدمة إنتانية.'],
  },
  'inf-02': {
    signs: [
      ['Weight loss, chronic diarrhea and recurrent infections', 'نقص وزن وإسهال مزمن والتهابات متكررة'],
      ['Oral thrush, shingles and lymphadenopathy', 'قلاع فم وحزام ناري وتضخم غدد'],
      ['Opportunistic infections such as pneumocystis pneumonia in AIDS', 'عدوى انتهازية كالتهاب رئوي بالمتكيسة في الإيدز'],
    ],
    management: [
      ['Confidential, nonjudgmental care; infection precautions as for all patients', 'رعاية سرية بلا حكم؛ واحتياطات عدوى ككل المرضى'],
      ['Support antiretroviral adherence, viral-load/CD4 monitoring and side-effect reporting', 'ادعم الالتزام بمضادات الفيروسات ومراقبة الحمل الفيروسي/CD4 والإبلاغ عن الآثار'],
      ['Nutrition, mental-health, partner testing/prevention and vaccination advice', 'تغذية وصحة نفسية وفحص/وقاية شريك ونصيحة تطعيم'],
    ],
    examTip: ['Opportunistic infection + low CD4 = AIDS stage; adherence keeps viral load suppressed.', 'عدوى انتهازية + CD4 منخفض = مرحلة إيدز؛ والالتزام يبقي الحمل الفيروسي مكبوتاً.'],
  },
  'inf-03': {
    signs: [
      ['Cyclical fever with rigors then sweating', 'حمى دورية برعشة ثم تعرق'],
      ['Headache, muscle pain, jaundice and splenomegaly', 'صداع وألم عضلات ويرقان وتضخم طحال'],
      ['Travel to endemic area; hemolytic anemia', 'سفر لمنطقة موبوءة؛ وفقر انحلالي'],
    ],
    management: [
      ['Urgent malaria testing pathway, temperature/vital monitoring and blood samples as ordered', 'مسار فحص ملاريا عاجل ومراقبة حرارة/علامات وعينات دم حسب الطلب'],
      ['Give prescribed antimalarial therapy exactly; monitor consciousness/urine', 'أعطِ مضاد الملاريا الموصوف تماماً؛ وراقب الوعي/البول'],
      ['Mosquito-bite prevention education and fever-after-travel warning', 'تثقيف منع لدغ البعوض وتحذير حمى بعد السفر'],
    ],
    examTip: ['Fever in a traveler from an endemic area = malaria until proven otherwise.', 'حمى عند مسافر من منطقة موبوءة = ملاريا حتى يثبت العكس.'],
  },
  'inf-04': {
    signs: [
      ['High fever with severe muscle/joint pain (breakbone)', 'حمى عالية مع ألم عضلات/مفاصل شديد'],
      ['Pain behind eyes, headache and rash', 'ألم خلف العينين وصداع وطفح'],
      ['Low platelets; bleeding/abdominal pain/vomiting are warning signs', 'صفائح منخفضة؛ ونزيف/ألم بطن/قيء علامات تحذير'],
    ],
    management: [
      ['Monitor temperature, hydration, urine output, bleeding and abdominal pain', 'راقب الحرارة والترطيب وكمية البول والنزيف وألم البطن'],
      ['Prescribed fluids and paracetamol-type analgesia; avoid NSAIDs/aspirin as advised', 'سوائل ومسكن نوع باراسيتامول موصوف؛ وتجنب مضادات التهاب/أسبرين كما يُنصح'],
      ['Escalate warning signs around fever settling — plasma leakage phase', 'صعّد علامات التحذير حول هدوء الحمى — مرحلة تسرب البلازما'],
    ],
    examTip: ['Breakbone pain + retro-orbital pain + low platelets = dengue; avoid NSAIDs due bleeding risk.', 'ألم كاسر عظام + ألم خلف عين + صفائح منخفضة = حمى ضنك؛ وتجنب مضادات الالتهاب لخطر النزيف.'],
  },
  'inf-05': {
    signs: [
      ['Stepwise rising prolonged fever', 'حمى مطولة صاعدة تدريجياً'],
      ['Abdominal pain, constipation then diarrhea', 'ألم بطن وإمساك ثم إسهال'],
      ['Rose spots, relative bradycardia and splenomegaly', 'بقع وردية وبطء قلب نسبي وتضخم طحال'],
    ],
    management: [
      ['Enteric precautions, hand hygiene and safe food/water education', 'احتياطات معوية ونظافة يد وتثقيف طعام/ماء آمن'],
      ['Cultures as ordered and prescribed antibiotics; hydration/nutrition support', 'مزارع حسب الطلب ومضادات موصوفة؛ ودعم ترطيب/تغذية'],
      ['Monitor abdomen for bleeding/perforation signs and temperature trend', 'راقب البطن لعلامات نزيف/ثقب واتجاه الحرارة'],
    ],
    examTip: ['Stepwise fever + rose spots + relative bradycardia = typhoid pattern.', 'حمى تدريجية + بقع وردية + بطء قلب نسبي = نمط تيفويد.'],
  },
  'inf-06': {
    signs: [
      ['Profuse rice-water diarrhea without pain/fever', 'إسهال ماء أرز غزير بلا ألم/حمى'],
      ['Vomiting and rapid severe dehydration', 'قيء وجفاف شديد سريع'],
      ['Sunken eyes, skin tenting, weak pulse and oliguria', 'عيون غائرة وخيمة جلد ونبض ضعيف وقلة بول'],
    ],
    management: [
      ['Rapid prescribed rehydration (oral/IV by severity) and strict fluid balance', 'إماهة موصوفة سريعة (فموية/وريدية حسب الشدة) وتوازن سوائل دقيق'],
      ['Enteric precautions, safe stool disposal and hand hygiene', 'احتياطات معوية والتخلص الآمن من البراز ونظافة اليد'],
      ['Monitor electrolytes, urine output, consciousness and ongoing losses', 'راقب الأملاح وكمية البول والوعي والفقدان المستمر'],
    ],
    examTip: ['Rice-water stool + rapid dehydration = cholera; rehydration saves life before antibiotics.', 'براز ماء أرز + جفاف سريع = كوليرا؛ والإماهة تنقذ الحياة قبل المضادات.'],
  },
  'inf-07': {
    signs: [
      ['Jaw stiffness (lockjaw) and sardonic smile', 'تيبس فك وابتسامة ساخرة'],
      ['Painful muscle spasms and arched back (opisthotonos)', 'تشنجات عضلية مؤلمة وظهر مقوس'],
      ['Consciousness preserved; spasms triggered by stimuli', 'الوعي سليم؛ وتشنجات تثار بمحفزات'],
    ],
    management: [
      ['Quiet dark room, minimize stimuli and emergency/critical-care escalation', 'غرفة هادئة مظلمة وتقليل محفزات وتصعيد طارئ/رعاية حرجة'],
      ['Airway/breathing monitoring and prescribed antitoxin/antibiotic/sedation pathway', 'مراقبة مجرى هواء/تنفس ومسار مضاد سم/مضاد حيوي/تهدئة موصوف'],
      ['Wound care and vaccination status review for patient/contacts as advised', 'عناية جرح ومراجعة حالة تطعيم للمريض/المخالطين كما يُنصح'],
    ],
    examTip: ['Lockjaw + spasms + clear consciousness after wound = tetanus.', 'تيبس فك + تشنجات + وعي صافٍ بعد جرح = تيتانوس.'],
  },
  'inf-08': {
    signs: [
      ['Agitation, confusion and hypersalivation', 'هياج وتشوش وزيادة لعاب'],
      ['Hydrophobia: throat spasms at sight/taste of water', 'رهاب ماء: تشنجات حلق عند رؤية/تذوق الماء'],
      ['Fever and painful bite site weeks-months after exposure', 'حمى وألم مكان عض بعد أسابيع لأشهر من التعرض'],
    ],
    management: [
      ['Immediate wound washing and urgent post-exposure pathway after any suspect bite', 'غسل جرح فوري ومسار ما بعد تعرض عاجل بعد أي عض مشتبه'],
      ['Isolation precautions for saliva, calm supportive care and sedation as prescribed', 'احتياطات عزل للعاب ورعاية داعمة هادئة وتهدئة موصوفة'],
      ['Notify public-health/veterinary authorities per policy; assess contacts', 'أبلغ سلطات الصحة العامة/البيطرية حسب السياسة؛ وقيّم المخالطين'],
    ],
    examTip: ['Hydrophobia after animal bite = rabies; prevention must happen before symptoms.', 'رهاب ماء بعد عض حيوان = سعار؛ والوقاية يجب أن تكون قبل الأعراض.'],
  },
  'inf-09': {
    signs: [
      ['Generalized rash including palms and soles', 'طفح معمم يشمل راحتي اليد وباطن القدم'],
      ['Condyloma lata and patchy moth-eaten hair loss', 'ثآليل مسطحة وتساقط شعر رقعي'],
      ['Sore throat, lymphadenopathy and malaise', 'ألم حلق وتضخم غدد وتوعك'],
    ],
    management: [
      ['Confidential sexual-health care, testing for other STIs/HIV as ordered', 'رعاية صحة جنسية سرية وفحص عدوى منقولة/HIV حسب الطلب'],
      ['Give prescribed antibiotic therapy and monitor allergy/reaction', 'أعطِ المضاد الموصوف وراقب حساسية/تفاعلاً'],
      ['Partner notification/treatment support and abstinence advice as directed', 'دعم إشعار/علاج الشريك ونصيحة امتناع كما وُجهت'],
    ],
    examTip: ['Rash on palms/soles + condyloma lata = secondary syphilis.', 'طفح راحتين/باطن قدم + ثآليل مسطحة = زهري ثانوي.'],
  },
  'inf-10': {
    signs: [
      ['Purulent urethral discharge and dysuria in men', 'إفراز إحليلي قيحي وحرقة عند رجال'],
      ['Vaginal discharge, pelvic pain or often silent in women', 'إفراز مهبلي وألم حوض أو صامت غالباً عند نساء'],
      ['Migratory arthritis and skin lesions if disseminated', 'التهاب مفاصل متنقل وآفات جلد عند الانتشار'],
    ],
    management: [
      ['Confidential testing/treatment pathway and other STI screening', 'مسار فحص/علاج سري وفحص عدوى منقولة أخرى'],
      ['Give prescribed antibiotics and teach completing therapy/abstinence as directed', 'أعطِ المضادات الموصوفة وعلّم إكمال العلاج/الامتناع كما وُجهت'],
      ['Partner treatment support and condom education', 'دعم علاج الشريك وتثقيف واقٍ ذكري'],
    ],
    examTip: ['Purulent discharge + dysuria = gonorrhea pattern; treat partners to prevent reinfection/PID.', 'إفراز قيحي + حرقة = نمط سيلان؛ وعالج الشركاء لمنع إعادة عدوى/التهاب حوض.'],
  },
  'inf-11': {
    signs: [
      ['3 Cs: cough, coryza, conjunctivitis with high fever', 'ثلاثة C: سعال وزكام والتهاب ملتحمة مع حمى عالية'],
      ['Koplik spots inside cheeks', 'بقع كوبليك داخل الخدين'],
      ['Rash starts behind ears/face and spreads downward', 'طفح يبدأ خلف الأذنين/الوجه وينتشر لأسفل'],
    ],
    management: [
      ['Airborne isolation and notification per policy; assess breathing/hydration', 'عزل هوائي وإشعار حسب السياسة؛ وقيّم التنفس/الترطيب'],
      ['Supportive fluids/antipyretics as prescribed; vitamin A only as ordered', 'سوائل/خافض حرارة داعم موصوف؛ وفيتامين A فقط حسب الطلب'],
      ['Monitor pneumonia, ear infection, dehydration and encephalitis signs', 'راقب التهاباً رئوياً وعدوى أذن وجفافاً وعلامات التهاب دماغ'],
    ],
    examTip: ['Koplik spots + 3 Cs + descending rash = measles.', 'بقع كوبليك + ثلاثة C + طفح نازل = حصبة.'],
  },
  'inf-12': {
    signs: [
      ['Painful parotid swelling in front of ear', 'تورم نكفية مؤلم أمام الأذن'],
      ['Fever, headache and pain chewing/swallowing', 'حمى وصداع وألم مضغ/بلع'],
      ['Testicular pain/swelling or abdominal pain in complications', 'ألم/تورم خصية أو ألم بطن في المضاعفات'],
    ],
    management: [
      ['Droplet isolation per policy, hydration and soft diet', 'عزل قطيرات حسب السياسة وترطيب وغذاء لين'],
      ['Prescribed analgesia/antipyretics and warm/cold compress comfort', 'مسكن/خافض حرارة موصوف وكمادات دافئة/باردة للراحة'],
      ['Monitor testicular/abdominal pain, headache/neck stiffness and hearing', 'راقب ألم خصية/بطن وصداعاً/تيبس رقبة والسمع'],
    ],
    examTip: ['Parotid swelling + fever = mumps; orchitis is the feared complication in postpubertal males.', 'تورم نكفية + حمى = نكاف؛ والتهاب الخصية المضاعفة المخوفة بعد البلوغ.'],
  },
  'inf-13': {
    signs: [
      ['Mild pink rash starting on face', 'طفح وردي خفيف يبدأ بالوجه'],
      ['Postauricular/cervical lymphadenopathy', 'تضخم غدد خلف الأذن/الرقبة'],
      ['Low fever and joint aches in adults', 'حمى خفيفة وألم مفاصل عند بالغين'],
    ],
    management: [
      ['Droplet isolation per policy and supportive symptom care', 'عزل قطيرات حسب السياسة ورعاية أعراض داعمة'],
      ['Protect pregnant contacts: urgent advice/testing pathway', 'احمِ المخالطات الحوامل: مسار نصيحة/فحص عاجل'],
      ['Vaccination status review and catch-up advice', 'مراجعة حالة التطعيم ونصيحة استدراك'],
    ],
    examTip: ['Mild rash + postauricular nodes = rubella; danger is congenital rubella in pregnancy.', 'طفح خفيف + غدد خلف أذن = حصبة ألمانية؛ والخطر حصبة ألمانية خلقية في الحمل.'],
  },
  'inf-14': {
    signs: [
      ['Very itchy rash with lesions at different stages together', 'طفح شديد الحكة بآفات بمراحل مختلفة معاً'],
      ['Papules, clear vesicles (dew drop) and crusts', 'حطاطات وحويصلات صافية (قطرة ندى) وقشور'],
      ['Fever and malaise; trunk/face prominent', 'حمى وتوعك؛ وجذع/وجه بارزان'],
    ],
    management: [
      ['Airborne/contact isolation per policy until lesions crusted', 'عزل هوائي/تلامس حسب السياسة حتى تتقشر الآفات'],
      ['Skin care, trimmed nails, prescribed antihistamine/antipyretic; avoid scratching', 'عناية جلد وأظافر مقصوصة ومضاد هيستامين/خافض حرارة موصوف؛ وتجنب الحك'],
      ['Protect immunocompromised/pregnant contacts; monitor bacterial superinfection', 'احمِ مخالطين مثبطي مناعة/حوامل؛ وراقب عدوى بكتيرية ثانوية'],
    ],
    examTip: ['Lesions in multiple stages at once = chickenpox; avoid aspirin in children (Reye risk).', 'آفات بمراحل متعددة معاً = جدري ماء؛ وتجنب الأسبرين عند أطفال (خطر راي).'],
  },
  'inf-15': {
    signs: [
      ['Sandpaper rash with flushed cheeks and circumoral pallor', 'طفح كالصنفرة مع احمرار خدود وشحوب حول الفم'],
      ['Strawberry tongue and sore throat', 'لسان فراولة وألم حلق'],
      ['Pastia lines in skin folds; peeling later', 'خطوط باستيا في الثنيات؛ وتقشر لاحقاً'],
    ],
    management: [
      ['Droplet precautions per policy and throat assessment/culture as ordered', 'احتياطات قطيرات حسب السياسة وتقييم/مزرعة حلق حسب الطلب'],
      ['Give prescribed antibiotics fully; fluids and antipyretics as ordered', 'أعطِ المضادات الموصوفة كاملة؛ وسوائل وخافض حرارة حسب الطلب'],
      ['Monitor hydration, urine color/output and rheumatic/renal complications', 'راقب الترطيب ولون/كمية البول ومضاعفات روماتيزمية/كلوية'],
    ],
    examTip: ['Sandpaper rash + strawberry tongue after strep throat = scarlet fever.', 'طفح صنفرة + لسان فراولة بعد حلق عقدي = حمى قرمزية.'],
  },
  'inf-16': {
    signs: [
      ['Fever, widespread sunburn-like rash and hypotension', 'حمى وطفح كحرق شمس منتشر وهبوط ضغط'],
      ['Vomiting, diarrhea, confusion and muscle pain', 'قيء وإسهال وتشوش وألم عضلات'],
      ['Peeling palms/soles during recovery', 'تقشر راحتين/باطن قدم أثناء التعافي'],
    ],
    management: [
      ['Emergency sepsis care: remove tampon/source if present and escalate', 'رعاية إنتان طارئة: أزل سدادة/مصدراً إن وجد وصعّد'],
      ['Cultures as ordered, prescribed IV antibiotics/fluids and organ monitoring', 'مزارع حسب الطلب ومضادات/سوائل وريدية موصوفة ومراقبة أعضاء'],
      ['Strict urine output, consciousness and perfusion observations', 'حساب بول دقيق وملاحظات وعي وتروية'],
    ],
    examTip: ['Fever + rash + hypotension + tampon/wound source = toxic shock syndrome.', 'حمى + طفح + هبوط ضغط + مصدر سدادة/جرح = متلازمة صدمة سمية.'],
  },
  'inf-17': {
    signs: [
      ['Expanding bullseye erythema migrans after tick bite', 'حمامي مهاجرة متوسعة كعين ثور بعد لدغة قراد'],
      ['Fever, fatigue, muscle/joint aches', 'حمى وإرهاق وألم عضلات/مفاصل'],
      ['Facial palsy, meningitis, carditis or arthritis later', 'شلل وجه أو التهاب سحايا أو قلب أو مفاصل لاحقاً'],
    ],
    management: [
      ['Assess tick exposure/rash and remove attached tick correctly per guidance', 'قيّم تعرض قراد/طفحاً وأزل قراداً ملتصقاً صحيحاً حسب الإرشاد'],
      ['Give prescribed antibiotics fully and monitor symptoms', 'أعطِ المضادات الموصوفة كاملة وراقب الأعراض'],
      ['Teach tick prevention, skin checks and reporting expanding rash/fever', 'علّم منع القراد وفحص الجلد والإبلاغ عن طفح متوسع/حمى'],
    ],
    examTip: ['Bullseye rash after tick bite = Lyme disease; early antibiotics prevent late complications.', 'طفح عين ثور بعد قراد = لايم؛ والمضادات المبكرة تمنع مضاعفات متأخرة.'],
  },
  'inf-18': {
    signs: [
      ['Sudden high fever, headache and severe muscle pain', 'حمى عالية مفاجئة وصداع وألم عضلات شديد'],
      ['Dry cough, sore throat and exhaustion', 'سعال جاف وألم حلق وإنهاك'],
      ['Seasonal/winter pattern', 'نمط موسمي/شتوي'],
    ],
    management: [
      ['Droplet precautions, rest, fluids and prescribed antipyretics', 'احتياطات قطيرات وراحة وسوائل وخافض حرارة موصوف'],
      ['Assess breathing/saturation and pneumonia warning signs, especially high-risk patients', 'قيّم التنفس/التشبع وعلامات تحذير التهاب رئوي خاصة عاليي الخطر'],
      ['Give prescribed antivirals early where ordered; vaccination education', 'أعطِ مضادات الفيروسات الموصوفة مبكراً عند الطلب؛ وتثقيف تطعيم'],
    ],
    examTip: ['Abrupt fever + myalgia + dry cough in winter = influenza; breathlessness means reassess for pneumonia.', 'حمى مفاجئة + ألم عضلات + سعال جاف شتاءً = إنفلونزا؛ وضيق النفس يعني إعادة تقييم لالتهاب رئوي.'],
  },
  'inf-19': {
    signs: [
      ['Fever, cough, fatigue and sore throat', 'حمى وسعال وإرهاق وألم حلق'],
      ['Loss of smell/taste in classic presentation', 'فقدان شم/تذوق في العرض التقليدي'],
      ['Breathlessness and falling saturation in severe disease', 'ضيق نفس وانخفاض تشبع في المرض الشديد'],
    ],
    management: [
      ['Isolation/respiratory precautions per current policy and saturation monitoring', 'عزل/احتياطات تنفسية حسب السياسة الحالية ومراقبة تشبع'],
      ['Supportive fluids/antipyretics and prescribed oxygen/antiviral/steroid pathway by severity', 'سوائل/خافض حرارة داعم ومسار أكسجين/مضاد فيروس/ستيرويد موصوف حسب الشدة'],
      ['Escalate breathlessness, chest pain, confusion or saturation fall', 'صعّد ضيق نفس أو ألم صدر أو تشوشاً أو هبوط تشبع'],
    ],
    examTip: ['Loss of smell/taste was the classic COVID clue; silent hypoxia makes saturation checks essential.', 'فقدان الشم/التذوق كان دليل كوفيد التقليدي؛ ونقص الأكسجين الصامت يجعل فحص التشبع أساسياً.'],
  },
  // ---- Musculoskeletal, Skin, Eye & ENT ---------------------------------------
  'msk-01': {
    signs: [
      ['Pain out of proportion, worse on passive stretch', 'ألم غير متناسب يزيد بالشد السلبي'],
      ['Tense swollen compartment after injury/cast', 'حيز مشدود متورم بعد إصابة/جبس'],
      ['Tingling, pallor and weak pulse are late signs', 'تنميل وشحوب ونبض ضعيف علامات متأخرة'],
    ],
    management: [
      ['Remove/loosen cast/dressing as directed and keep limb at heart level', 'أزل/فك جبساً/ضماداً كما وُجهت وأبقِ الطرف بمستوى القلب'],
      ['Urgent surgical escalation; frequent pain/neurovascular checks', 'تصعيد جراحي عاجل؛ وفحوص ألم/عصبية وعائية متكررة'],
      ['Nil by mouth and prepare for fasciotomy; prescribed analgesia', 'صيام وتجهيز لشق لفافة؛ ومسكن موصوف'],
    ],
    examTip: ['Pain on passive stretch is the earliest compartment sign — do not wait for pulselessness.', 'الألم بالشد السلبي أبكر علامة حيز — لا تنتظر غياب النبض.'],
  },
  'msk-02': {
    signs: [
      ['Fever with localized bone pain/tenderness', 'حمى مع ألم/إيلام عظم موضعي'],
      ['Child refuses to move limb or bear weight', 'طفل يرفض تحريك الطرف أو حمل الوزن'],
      ['Swelling/redness over bone; raised inflammatory markers', 'تورم/احمرار فوق العظم؛ وعلامات التهاب مرتفعة'],
    ],
    management: [
      ['Rest/immobilize limb, monitor temperature/pain and sepsis signs', 'راحة/تثبيت طرف ومراقبة حرارة/ألم وعلامات إنتان'],
      ['Cultures/imaging as ordered and prescribed IV antibiotics', 'مزارع/تصوير حسب الطلب ومضادات وريدية موصوفة'],
      ['Prepare possible surgical drainage; monitor line and antibiotic response', 'جهّز تصريفاً جراحياً محتملاً؛ وراقب الخط واستجابة المضاد'],
    ],
    examTip: ['Febrile child + focal bone pain + refusal to move = osteomyelitis until proven otherwise.', 'طفل محموم + ألم عظم بؤري + رفض حركة = التهاب عظم ونقي حتى يثبت العكس.'],
  },
  'msk-03': {
    signs: [
      ['One hot swollen exquisitely painful joint', 'مفصل واحد حار متورم مؤلم جداً'],
      ['Fever and refusal to move/bear weight', 'حمى ورفض حركة/حمل وزن'],
      ['Pain with any passive movement', 'ألم مع أي حركة سلبية'],
    ],
    management: [
      ['Urgent escalation, rest joint and nil by mouth for likely procedure', 'تصعيد عاجل وراحة مفصل وصيام لإجراء محتمل'],
      ['Cultures as ordered, prescribed IV antibiotics after aspiration pathway', 'مزارع حسب الطلب ومضادات وريدية موصوفة بعد مسار البزل'],
      ['Monitor temperature, pain, joint swelling and sepsis signs', 'راقب الحرارة والألم وتورم المفصل وعلامات الإنتان'],
    ],
    examTip: ['Single hot joint + fever = septic arthritis until aspirated; gout is a diagnosis of exclusion here.', 'مفصل حار واحد + حمى = التهاب مفصل إنتاني حتى البزل؛ والنقرس تشخيص استبعاد هنا.'],
  },
  'msk-04': {
    signs: [
      ['Well-defined red plaques with silvery scales', 'لويحات حمراء محددة بقشور فضية'],
      ['Elbows, knees, scalp and lower back typical', 'مرفقان وركبتان وفروة وأسفل ظهر نموذجية'],
      ['Nail pitting and Auspitz pinpoint bleeding', 'تنقر أظافر ونزيف نقطي أوسبيتز'],
    ],
    management: [
      ['Prescribed topical therapy correctly and moisturizers; gentle scale care', 'علاج موضعي موصوف صحيحاً ومرطبات؛ وعناية قشور بلطف'],
      ['Assess joints for psoriatic arthritis, mood and cardiovascular risks', 'قيّم مفاصل لالتهاب صدفي والمزاج ومخاطر قلبية'],
      ['Teach trigger management and prescribed phototherapy/systemic monitoring', 'علّم إدارة محفزات ومراقبة علاج ضوئي/جهازي موصوف'],
    ],
    examTip: ['Silvery scale on extensor surfaces + nail pitting = psoriasis; ask about joint pain.', 'قشور فضية على أسطح باسطة + تنقر أظافر = صدفية؛ واسأل عن ألم مفاصل.'],
  },
  'msk-05': {
    signs: [
      ['Very itchy dry rash in elbow/knee folds', 'طفح جاف شديد الحكة في ثنيات مرفق/ركبة'],
      ['Child with asthma/allergic rhinitis family pattern', 'طفل بنمط عائلي ربو/حساسية أنف'],
      ['Scratching, sleep disturbance and secondary infection', 'حك واضطراب نوم وعدوى ثانوية'],
    ],
    management: [
      ['Frequent moisturizers and prescribed topical anti-inflammatory use', 'مرطبات متكررة واستخدام مضاد التهاب موضعي موصوف'],
      ['Trigger avoidance, cotton clothing, short nails and lukewarm baths', 'تجنب محفزات وملابس قطنية وأظافر قصيرة وحمامات فاترة'],
      ['Monitor infected eczema: pain, crusting, fever or rapid spread', 'راقب إكزيما مصابة: ألم وقشور وحمى أو انتشار سريع'],
    ],
    examTip: ['Itchy flexural eczema + atopic triad = atopic dermatitis; moisturizers are treatment, not cosmetic.', 'إكزيما ثنيات حاكة + ثلاثي تأتبي = التهاب جلد تأتبي؛ والمرطبات علاج لا تجميل.'],
  },
  'msk-06': {
    signs: [
      ['Expanding painful warm redness with ill-defined border', 'احمرار مؤلم حار متوسع بحدود غير محددة'],
      ['Fever, swelling and regional lymphadenopathy', 'حمى وتورم وتضخم غدد ناحية'],
      ['Entry wound, ulcer or athlete foot may be present', 'قد يوجد جرح دخول أو قرحة أو قدم رياضي'],
    ],
    management: [
      ['Mark border, elevate limb and monitor spread/temperature/pain', 'علّم الحد وارفع الطرف وراقب انتشاراً/حرارة/ألماً'],
      ['Give prescribed antibiotics and analgesia; assess tetanus/wound care', 'أعطِ مضادات ومسكناً موصوفاً؛ وقيّم تيتانوس/عناية جرح'],
      ['Escalate severe pain, blistering, purple skin or sepsis signs', 'صعّد ألماً شديداً أو بثوراً أو جلداً بنفسجياً أو علامات إنتان'],
    ],
    examTip: ['Ill-defined spreading redness = cellulitis; pain out of proportion suggests necrotizing fasciitis.', 'احمرار منتشر غير محدد = التهاب خلوي؛ وألم غير متناسب يشير لالتهاب لفافة ناخر.'],
  },
  'msk-07': {
    signs: [
      ['Severe pain out of proportion to skin appearance', 'ألم شديد غير متناسب مع مظهر الجلد'],
      ['Rapid spread, purple blisters, numbness or crepitus', 'انتشار سريع وبثور بنفسجية وخدر أو فرقعة'],
      ['Fever, hypotension and shock', 'حمى وهبوط ضغط وصدمة'],
    ],
    management: [
      ['Emergency surgical escalation immediately — do not wait for imaging', 'تصعيد جراحي طارئ فوراً — لا تنتظر التصوير'],
      ['Sepsis care: cultures as ordered, prescribed IV antibiotics/fluids, nil by mouth', 'رعاية إنتان: مزارع حسب الطلب ومضادات/سوائل وريدية موصوفة وصيام'],
      ['Mark spread, frequent observations and prepare theatre', 'علّم الانتشار وملاحظات متكررة وجهّز العمليات'],
    ],
    examTip: ['Pain out of proportion + rapid deterioration = necrotizing fasciitis; surgery is definitive.', 'ألم غير متناسب + تدهور سريع = التهاب لفافة ناخر؛ والجراحة حاسمة.'],
  },
  'msk-08': {
    signs: [
      ['ABCDE: asymmetry, border irregularity, color variation', 'ABCDE: عدم تناظر وحدود غير منتظمة وتعدد ألوان'],
      ['Diameter enlarging and evolution/change', 'قطر متزايد وتطور/تغير'],
      ['Itching, crusting or bleeding mole', 'شامة حاكة أو متقشرة أو نازفة'],
    ],
    management: [
      ['Do not squeeze/pick lesion; photograph/measure only as directed', 'لا تعصر/تعبث بالآفة؛ وصوّر/قس فقط كما وُجهت'],
      ['Urgent dermatology/excision pathway preparation and sun protection', 'تجهيز مسار جلدية/استئصال عاجل وحماية شمس'],
      ['Teach skin self-checks and reporting changing moles', 'علّم فحص جلد ذاتياً والإبلاغ عن شامات متغيرة'],
    ],
    examTip: ['Changing pigmented lesion by ABCDE = melanoma until excised and examined.', 'آفة مصطبغة متغيرة بـABCDE = ميلانوما حتى تُستأصل وتُفحص.'],
  },
  'msk-09': {
    signs: [
      ['Pearly shiny nodule with rolled edges', 'عقدة لؤلؤية لامعة بحواف ملفوفة'],
      ['Dilated surface vessels (telangiectasia)', 'أوعية سطحية متسعة'],
      ['Non-healing ulcer on sun-exposed face', 'قرحة لا تلتئم على وجه معرض للشمس'],
    ],
    management: [
      ['Protect lesion, wound care and sun protection', 'احمِ الآفة وعناية جرح وحماية شمس'],
      ['Prepare dermatology biopsy/excision pathway as ordered', 'جهّز مسار خزعة/استئصال جلدية حسب الطلب'],
      ['Teach reporting non-healing sores and regular skin checks', 'علّم الإبلاغ عن قروح لا تلتئم وفحص جلد منتظم'],
    ],
    examTip: ['Pearly rolled-edge non-healing lesion = basal cell carcinoma; it rarely metastasizes but destroys locally.', 'آفة لؤلؤية ملفوفة الحواف لا تلتئم = سرطان خلايا قاعدية؛ نادراً ينتشر لكنه يدمر موضعياً.'],
  },
  'msk-10': {
    signs: [
      ['Painful rash with blistering/peeling after new drug', 'طفح مؤلم ببثور/تقشر بعد دواء جديد'],
      ['Mouth/eye/genital mucosal erosions', 'تآكلات مخاطية فم/عين/أعضاء تناسلية'],
      ['Positive Nikolsky sign, fever and skin pain', 'علامة نيكولسكي إيجابية وحمى وألم جلد'],
    ],
    management: [
      ['Stop suspect drug only as directed and emergency escalation; document allergy', 'أوقف دواءً مشتبهاً فقط كما وُجهت وتصعيد طارئ؛ ووثّق حساسية'],
      ['Burns-like skin care, fluids/electrolytes, pain and infection monitoring', 'عناية جلد كالحروق وسوائل/أملاح ومراقبة ألم وعدوى'],
      ['Eye care/ophthalmology pathway and mucosal care', 'عناية عين/مسار طب عيون وعناية مخاطية'],
    ],
    examTip: ['New drug + painful blistering + mucosal involvement = Stevens-Johnson until proven otherwise.', 'دواء جديد + بثور مؤلمة + إصابة مخاطية = ستيفنز جونسون حتى يثبت العكس.'],
  },
  'msk-11': {
    signs: [
      ['Severely painful red eye with blurred vision/halos', 'عين حمراء شديدة الألم مع تشوش رؤية/هالات'],
      ['Fixed mid-dilated pupil and hard eye', 'حدقة ثابتة متوسطة الاتساع وعين صلبة'],
      ['Headache, nausea and vomiting', 'صداع وغثيان وقيء'],
    ],
    management: [
      ['Emergency ophthalmology escalation; do not patch or give dilating drops', 'تصعيد طب عيون طارئ؛ ولا تغطِّ ولا تعطِ قطرات موسعة'],
      ['Give prescribed pressure-lowering therapy and analgesia/antiemetic', 'أعطِ علاج خفض ضغط ومسكناً/مضاد قيء موصوفاً'],
      ['Monitor vision/pain in both eyes; fellow-eye prevention advice', 'راقب رؤية/ألم العينين؛ ونصيحة وقاية عين أخرى'],
    ],
    examTip: ['Painful red eye + halos + fixed mid-dilated pupil = acute angle-closure glaucoma, a vision emergency.', 'عين حمراء مؤلمة + هالات + حدقة ثابتة متوسطة = جلوكوما إغلاق زاوية، طارئة بصر.'],
  },
  'msk-12': {
    signs: [
      ['Flashes of light and new floaters', 'ومضات ضوء وعوائم جديدة'],
      ['Curtain/shadow descending over vision', 'ستارة/ظل ينزل على الرؤية'],
      ['Painless one-eye visual field loss', 'فقدان مجال بصري بعين واحدة بلا ألم'],
    ],
    management: [
      ['Urgent ophthalmology escalation and rest/position as directed', 'تصعيد طب عيون عاجل وراحة/وضعية كما وُجهت'],
      ['Assess vision each eye, protect eye and avoid straining/rubbing', 'قيّم رؤية كل عين واحمِ العين وتجنب حزقاً/فركاً'],
      ['Prepare laser/surgery pathway and post-procedure positioning education', 'جهّز مسار ليزر/جراحة وتثقيف وضعية ما بعد إجراء'],
    ],
    examTip: ['Flashes/floaters + curtain over vision = retinal detachment until proven otherwise.', 'ومضات/عوائم + ستارة على الرؤية = انفصال شبكية حتى يثبت العكس.'],
  },
  'msk-13': {
    signs: [
      ['Painful one-eye vision loss in young woman', 'فقدان رؤية مؤلم بعين واحدة عند شابة'],
      ['Pain on eye movement and washed-out colors', 'ألم بحركة العين وألوان باهتة'],
      ['Relative afferent pupillary defect may be present', 'قد يوجد عيب حدقي وارد نسبي'],
    ],
    management: [
      ['Assess vision/color/pain each eye and urgent neurology/ophthalmology pathway', 'قيّم رؤية/لون/ألم كل عين ومسار أعصاب/عيون عاجل'],
      ['Give prescribed steroids as ordered and monitor glucose/blood pressure', 'أعطِ ستيرويدات موصوفة حسب الطلب وراقب سكراً/ضغطاً'],
      ['Support anxiety and MS evaluation/follow-up education', 'ادعم القلق وتثقيف تقييم/متابعة تصلب متعدد'],
    ],
    examTip: ['Painful monocular vision loss + color desaturation = optic neuritis, linked to MS.', 'فقدان رؤية أحادي مؤلم + بهتان ألوان = التهاب عصب بصري مرتبط بتصلب متعدد.'],
  },
  'msk-14': {
    signs: [
      ['Brief vertigo seconds on rolling over/looking up', 'دوار قصير ثوانٍ عند تقلب/نظر لأعلى'],
      ['Nausea; no tinnitus or hearing loss', 'غثيان؛ بلا طنين أو فقدان سمع'],
      ['Triggered by head position change', 'يُثار بتغير وضع الرأس'],
    ],
    management: [
      ['Fall precautions, sit/lie during episode and assess neurology', 'احتياطات سقوط وجلوس/استلقاء أثناء نوبة وتقييم أعصاب'],
      ['Support prescribed repositioning maneuver (Epley) by trained clinician', 'ادعم مناورة إعادة وضع موصوفة (إيبلي) بطبيب مدرب'],
      ['Teach slow position changes and driving safety during symptoms', 'علّم تغير وضع بطيئاً وأمان قيادة أثناء أعراض'],
    ],
    examTip: ['Seconds of positional vertigo, normal hearing = BPPV; continuous vertigo/neurology needs stroke exclusion.', 'ثوانٍ دوار وضعي وسمع طبيعي = دوار وضعي حميد؛ والدوار المستمر/الأعصاب يحتاج استبعاد سكتة.'],
  },
  'msk-15': {
    signs: [
      ['Vertigo attacks lasting minutes to hours', 'نوبات دوار دقائق لساعات'],
      ['Tinnitus, ear fullness and fluctuating hearing loss', 'طنين وامتلاء أذن وفقدان سمع متقلب'],
      ['Nausea/vomiting during attacks, one ear affected', 'غثيان/قيء أثناء نوبات وأذن واحدة مصابة'],
    ],
    management: [
      ['Fall precautions, quiet rest during attack and prescribed anti-vertigo therapy', 'احتياطات سقوط وراحة هادئة أثناء نوبة وعلاج مضاد دوار موصوف'],
      ['Hearing/tinnitus assessment and low-salt/caffeine advice as directed', 'تقييم سمع/طنين ونصيحة قلة ملح/كافيين كما وُجهت'],
      ['Teach attack diary and driving/height safety', 'علّم مذكرة نوبات وأمان قيادة/ارتفاعات'],
    ],
    examTip: ['Vertigo + tinnitus + aural fullness + fluctuating hearing loss = Meniere disease.', 'دوار + طنين + امتلاء أذن + فقدان سمع متقلب = مرض منيير.'],
  },
  'msk-16': {
    signs: [
      ['Child with fever, ear pain and ear tugging', 'طفل بحمى وألم أذن وشد أذن'],
      ['Red bulging eardrum on examination', 'طبلة أذن حمراء منتفخة بالفحص'],
      ['Irritability, poor sleep/feeding; discharge if perforates', 'تهيج وسوء نوم/رضاعة؛ وإفراز إن ثقبت'],
    ],
    management: [
      ['Prescribed analgesia/antipyretic and comfort measures', 'مسكن/خافض حرارة موصوف وإجراءات راحة'],
      ['Give prescribed antibiotics if ordered and teach completion', 'أعطِ مضادات موصوفة إن طُلبت وعلّم الإكمال'],
      ['Monitor fever, discharge, hearing and mastoid swelling/pain', 'راقب حمى وإفرازاً وسمعاً وتورم/ألم خشاء'],
    ],
    examTip: ['Fever + ear pain + bulging drum = acute otitis media; swelling behind ear suggests mastoiditis.', 'حمى + ألم أذن + طبلة منتفخة = التهاب أذن وسطى حاد؛ وتورم خلف أذن يشير لالتهاب خشاء.'],
  },
  // ---- Psychiatry ---------------------------------------------------------------
  'psych-01': {
    signs: [
      ['Delusions and auditory hallucinations (commenting voices)', 'ضلالات وهلاوس سمعية (أصوات معلقة)'],
      ['Disorganized speech/thinking and behavior', 'كلام/تفكير وسلوك غير منظم'],
      ['Negative symptoms: withdrawal, flat affect, low motivation', 'أعراض سلبية: انسحاب وتبلد ونقص دافعية'],
    ],
    management: [
      ['Calm, respectful communication; assess safety, command hallucinations and self-care', 'تواصل هادئ محترم؛ وقيّم أماناً وهلاوس آمرة وعناية ذاتية'],
      ['Give prescribed antipsychotic therapy; monitor movement/metabolic side effects', 'أعطِ مضاد ذهان موصوفاً؛ وراقب آثار حركة/أيض'],
      ['Support routine, sleep, family education and relapse warning plan', 'ادعم روتيناً ونوماً وتثقيف أسرة وخطة تحذير انتكاس'],
    ],
    examTip: ['Voices commenting + delusions + negative symptoms over months = schizophrenia pattern.', 'أصوات معلقة + ضلالات + أعراض سلبية على أشهر = نمط فصام.'],
  },
  'psych-02': {
    signs: [
      ['Elevated/irritable mood and reduced need for sleep', 'مزاج مرتفع/مهيج ونقص حاجة نوم'],
      ['Pressured speech, racing thoughts and grandiosity', 'كلام مضغوط وأفكار متسارعة وعظمة'],
      ['Reckless spending/sexual behavior and poor judgment', 'إنفاق/سلوك جنسي متهور وحكم ضعيف'],
    ],
    management: [
      ['Low-stimulation safe environment, assess risk to self/others and sleep/nutrition', 'بيئة آمنة قليلة إثارة وتقييم خطر ذات/آخرين ونوم/تغذية'],
      ['Give prescribed mood-stabilizing/antipsychotic therapy; monitor lithium safety if used', 'أعطِ مثبت مزاج/مضاد ذهان موصوفاً؛ وراقب أمان ليثيوم إن استخدم'],
      ['Firm kind limits, hydration/food access and family relapse education', 'حدود حازمة لطيفة ووصول ترطيب/طعام وتثقيف أسرة انتكاس'],
    ],
    examTip: ['Reduced need for sleep + grandiosity + pressured speech = mania; assess risk first.', 'نقص حاجة نوم + عظمة + كلام مضغوط = هوس؛ وقيّم الخطر أولاً.'],
  },
  'psych-03': {
    signs: [
      ['Depressed mood and anhedonia most days', 'مزاج مكتئب وفقدان متعة معظم الأيام'],
      ['Sleep/appetite/concentration change, guilt and fatigue', 'تغير نوم/شهية/تركيز وذنب وإرهاق'],
      ['Suicidal thoughts may be present — ask directly', 'قد توجد أفكار انتحارية — اسأل مباشرة'],
    ],
    management: [
      ['Empathetic assessment of suicide risk, protective factors and safety plan', 'تقييم متعاطف لخطر انتحار وعوامل حماية وخطة أمان'],
      ['Give prescribed antidepressant therapy; monitor activation/side effects and adherence', 'أعطِ مضاد اكتئاب موصوفاً؛ وراقب تنشيطاً/آثاراً والتزاماً'],
      ['Behavioral activation, sleep routine, exercise and therapy engagement', 'تنشيط سلوكي وروتين نوم وتمرين ومشاركة علاج'],
    ],
    examTip: ['Low mood + anhedonia + neurovegetative change = major depression; always assess suicide risk.', 'مزاج منخفض + فقدان متعة + تغير نوم/شهية = اكتئاب جسيم؛ وقيّم خطر الانتحار دائماً.'],
  },
  'psych-04': {
    signs: [
      ['Excessive hard-to-control worry about many topics', 'قلق مفرط صعب التحكم حول مواضيع كثيرة'],
      ['Muscle tension, restlessness and fatigue', 'شد عضلي وتململ وإرهاق'],
      ['Insomnia and poor concentration', 'أرق وضعف تركيز'],
    ],
    management: [
      ['Validate feelings, assess safety, caffeine/substance use and physical causes', 'صدّق المشاعر وقيّم أماناً وكافيين/مواد وأسباباً جسدية'],
      ['Support prescribed therapy/medicines and relaxation/breathing skills', 'ادعم علاجاً/أدوية موصوفة ومهارات استرخاء/تنفس'],
      ['Sleep hygiene, exercise, worry-time and problem-solving education', 'نظافة نوم وتمرين ووقت قلق وتثقيف حل مشاكل'],
    ],
    examTip: ['Free-floating worry most days for months + tension/insomnia = generalized anxiety disorder.', 'قلق عائم معظم الأيام لأشهر + شد/أرق = اضطراب قلق معمم.'],
  },
  'psych-05': {
    signs: [
      ['Sudden panic peaking within minutes', 'ذعر مفاجئ يبلغ ذروته خلال دقائق'],
      ['Palpitations, dyspnea, chest tightness and trembling', 'خفقان وضيق نفس وضيق صدر وارتجاف'],
      ['Fear of dying/losing control and fear of next attack', 'خوف موت/فقدان تحكم وخوف نوبة تالية'],
    ],
    management: [
      ['Exclude medical causes (ECG/vitals as ordered) and stay calmly with patient', 'استبعد أسباباً طبية (رسم قلب/علامات حسب الطلب) وابقَ بهدوء مع المريض'],
      ['Slow breathing/grounding coaching during attack', 'تدريب تنفس بطيء/تأريض أثناء نوبة'],
      ['Support prescribed therapy/medicines and gradual exposure plan', 'ادعم علاجاً/أدوية موصوفة وخطة تعرض تدريجي'],
    ],
    examTip: ['Panic peaks in minutes with fear of recurrence = panic disorder; first exclude cardiac causes.', 'ذعر يبلغ ذروته بدقائق مع خوف تكرار = اضطراب ذعر؛ واستبعد أسباب قلب أولاً.'],
  },
  'psych-06': {
    signs: [
      ['Intrusion: nightmares and flashbacks', 'اقتحام: كوابيس واسترجاعات'],
      ['Avoidance of trauma reminders and emotional numbing', 'تجنب مذكرات صدمة وتخدر عاطفي'],
      ['Hyperarousal: startle, vigilance and insomnia', 'فرط يقظة: إجفال ويقظة وأرق'],
    ],
    management: [
      ['Trauma-informed safety, choice and grounding; assess suicide/substance risk', 'أمان واعٍ بالصدمة واختيار وتأريض؛ وتقييم خطر انتحار/مواد'],
      ['Support prescribed trauma therapy/medicines and sleep routine', 'ادعم علاج صدمة/أدوية موصوفة وروتين نوم'],
      ['Teach coping for triggers and family/support involvement as consented', 'علّم تعاملاً مع محفزات وإشراك أسرة/دعم بالموافقة'],
    ],
    examTip: ['Intrusion + avoidance + hyperarousal after trauma = PTSD triad.', 'اقتحام + تجنب + فرط يقظة بعد صدمة = ثلاثي اضطراب ما بعد الصدمة.'],
  },
  'psych-07': {
    signs: [
      ['Intrusive unwanted obsessions (contamination/doubt/harm)', 'وساوس اقتحامية غير مرغوبة (تلوث/شك/أذى)'],
      ['Compulsive washing/checking/counting to reduce anxiety', 'غسل/فحص/عد قهري لتقليل قلق'],
      ['Time-consuming rituals causing distress/skin damage', 'طقوس مستهلكة وقتاً تسبب ضيقاً/تلف جلد'],
    ],
    management: [
      ['Nonjudgmental assessment of rituals, insight, skin and safety', 'تقييم بلا حكم لطقوس وبصيرة وجلد وأمان'],
      ['Support prescribed exposure-response prevention therapy and medicines', 'ادعم علاج تعرض ومنع استجابة وأدوية موصوفة'],
      ['Do not simply reassure repeatedly; agree gradual ritual-reduction plan', 'لا تطمئن ببساطة تكراراً؛ واتفق على خطة تقليل طقوس تدريجية'],
    ],
    examTip: ['Obsessions drive compulsions that temporarily relieve anxiety = OCD.', 'وساوس تدفع أفعالاً قهرية تخفف قلقاً مؤقتاً = وسواس قهري.'],
  },
  'psych-08': {
    signs: [
      ['Severe intentional weight loss and underweight', 'نقص وزن شديد مقصود ونحافة'],
      ['Intense fear of weight gain and distorted body image', 'خوف شديد من زيادة وزن وصورة جسم مشوهة'],
      ['Amenorrhea, bradycardia, lanugo and cold intolerance', 'انقطاع طمث وبطء قلب وزغب وعدم تحمل برد'],
    ],
    management: [
      ['Monitor weight, vitals, electrolytes, ECG and refeeding risk as ordered', 'راقب وزناً وعلامات وأملاح ورسم قلب وخطر إعادة تغذية حسب الطلب'],
      ['Supervised prescribed meal plan and post-meal observation', 'خطة وجبات موصوفة تحت إشراف وملاحظة بعد أكل'],
      ['Compassionate nonjudgmental care, therapy/family support and exercise limits', 'رعاية رحيمة بلا حكم ودعم علاج/أسرة وحدود تمرين'],
    ],
    examTip: ['Underweight + fear of fatness + body-image distortion = anorexia; refeeding syndrome is the medical danger.', 'نحافة + خوف سمنة + تشوه صورة جسم = فقدان شهية عصبي؛ ومتلازمة إعادة تغذية الخطر الطبي.'],
  },
  'psych-09': {
    signs: [
      ['Recurrent binge eating with loss of control', 'نهم متكرر مع فقدان تحكم'],
      ['Self-induced vomiting, laxatives or excessive exercise', 'قيء ذاتي أو ملينات أو تمرين مفرط'],
      ['Usually normal weight; parotid swelling/dental erosion', 'وزن طبيعي غالباً؛ وتورم نكفية/تآكل أسنان'],
    ],
    management: [
      ['Monitor electrolytes, hydration, dental/parotid signs and suicide risk', 'راقب أملاحاً وترطيباً وعلامات أسنان/نكفية وخطر انتحار'],
      ['Regular prescribed meal pattern and post-meal support', 'نمط وجبات منتظم موصوف ودعم بعد أكل'],
      ['Support therapy/medicines and nonjudgmental body-image work', 'ادعم علاجاً/أدوية وعمل صورة جسم بلا حكم'],
    ],
    examTip: ['Binge + purge at normal weight = bulimia; hypokalemia from vomiting is the danger.', 'نهم + تطهير بوزن طبيعي = شره عصبي؛ ونقص بوتاسيوم من قيء هو الخطر.'],
  },
  'psych-10': {
    signs: [
      ['Inattention: careless errors, loses things, forgetful', 'نقص انتباه: أخطاء إهمال وفقدان أشياء ونسيان'],
      ['Hyperactivity/impulsivity: fidgets, interrupts, cannot wait', 'فرط حركة/اندفاع: تململ ومقاطعة وعجز انتظار'],
      ['Present in home and school settings from childhood', 'موجود في البيت والمدرسة من الطفولة'],
    ],
    management: [
      ['Structured routines, clear short instructions and positive reinforcement', 'روتين منظم وتعليمات قصيرة واضحة وتعزيز إيجابي'],
      ['Give prescribed stimulant/other therapy; monitor appetite, sleep, pulse and growth', 'أعطِ منبهاً/علاجاً موصوفاً؛ وراقب شهية ونوماً ونبضاً ونمواً'],
      ['School/family behavior plan and safety supervision', 'خطة سلوك مدرسة/أسرة وإشراف أمان'],
    ],
    examTip: ['Inattention + hyperactivity/impulsivity across settings = ADHD pattern.', 'نقص انتباه + فرط حركة/اندفاع عبر بيئات = نمط فرط حركة وتشتت انتباه.'],
  },
  'psych-11': {
    signs: [
      ['Persistent social communication/interaction differences', 'اختلافات مستمرة تواصل/تفاعل اجتماعي'],
      ['Restricted repetitive behaviors/interests and routines', 'سلوكيات/اهتمامات مقيدة متكررة وروتين'],
      ['Sensory sensitivities from early childhood', 'حساسيات حسية من طفولة مبكرة'],
    ],
    management: [
      ['Predictable routine, clear literal communication and sensory adjustments', 'روتين متوقع وتواصل واضح حرفي وتعديلات حسية'],
      ['Support speech/OT/behavioral therapies and family education', 'ادعم علاجات نطق/وظيفي/سلوكي وتثقيف أسرة'],
      ['Assess sleep, eating, anxiety, seizures and safety without assumptions', 'قيّم نوماً وأكلاً وقلقاً وتشنجات وأماناً بلا افتراضات'],
    ],
    examTip: ['Social communication differences + repetitive behaviors from early childhood = autism spectrum.', 'اختلافات تواصل اجتماعي + سلوكيات متكررة من طفولة مبكرة = طيف توحد.'],
  },
  'psych-12': {
    signs: [
      ['Acute fluctuating confusion and inattention', 'تشوش حاد متقلب ونقص انتباه'],
      ['Disorientation, hallucinations and altered sleep-wake', 'عدم توجه وهلاوس وتغير نوم يقظة'],
      ['Triggered by infection, dehydration, medicines or metabolic cause', 'يُثار بعدوى أو جفاف أو أدوية أو سبب أيضي'],
    ],
    management: [
      ['Search/treat cause: vitals, glucose, infection, hydration, medicines review', 'ابحث/عالج سبباً: علامات وسكر وعدوى وترطيب ومراجعة أدوية'],
      ['Orientation, glasses/hearing aids, daylight, sleep protection and family presence', 'توجيه ونظارة/سماعات وضوء نهار وحماية نوم وحضور أسرة'],
      ['Safety supervision, fall precautions and avoid restraints/sedation unless prescribed for danger', 'إشراف أمان واحتياطات سقوط وتجنب قيود/تهدئة ما لم توصف لخطر'],
    ],
    examTip: ['Acute fluctuating inattention = delirium, not dementia; find the medical cause.', 'نقص انتباه حاد متقلب = هذيان لا خرف؛ وابحث عن سبب طبي.'],
  },
  // ---- Obstetrics, Gynecology & Pediatrics ------------------------------------
  'ob-01': {
    signs: [
      ['Hypertension after 20 weeks with proteinuria', 'ارتفاع ضغط بعد 20 أسبوعاً مع بروتين بول'],
      ['Headache, blurred vision and epigastric pain in severe disease', 'صداع وتشوش رؤية وألم شرسوفي في المرض الشديد'],
      ['Sudden edema, brisk reflexes and reduced urine', 'وذمة مفاجئة ومنعكسات نشطة وقلة بول'],
    ],
    management: [
      ['Frequent blood pressure, urine protein/output, reflexes and fetal monitoring as ordered', 'ضغط متكرر وبروتين/كمية بول ومنعكسات ومراقبة جنين حسب الطلب'],
      ['Give prescribed antihypertensive/magnesium therapy; seizure precautions', 'أعطِ خافض ضغط/مغنيسيوم موصوفاً؛ واحتياطات تشنج'],
      ['Escalate headache/vision change/epigastric pain; prepare delivery planning', 'صعّد صداعاً/تغير رؤية/ألماً شرسوفياً؛ وجهّز تخطيط ولادة'],
    ],
    examTip: ['Hypertension + proteinuria after 20 weeks = preeclampsia; headache/visual change means severe features.', 'ضغط + بروتين بول بعد 20 أسبوعاً = تسمم حمل؛ وصداع/تغير رؤية يعني سمات شديدة.'],
  },
  'ob-02': {
    signs: [
      ['Tonic-clonic seizure in preeclampsia', 'تشنج توتري رمعي في تسمم حمل'],
      ['Hypertension, headache and visual disturbance beforehand', 'ارتفاع ضغط وصداع واضطراب رؤية قبلها'],
      ['Fetal distress may follow seizure', 'قد تتبع التشنج ضائقة جنين'],
    ],
    management: [
      ['Call obstetric emergency, protect airway, left lateral position and oxygen as prescribed', 'اطلب طارئة توليد واحمِ مجرى هواء ووضعاً جانبياً أيسر وأكسجين موصوفاً'],
      ['Give prescribed magnesium therapy and monitor reflexes, breathing and urine output', 'أعطِ مغنيسيوم موصوفاً وراقب منعكسات وتنفساً وكمية بول'],
      ['Continuous maternal/fetal monitoring and prepare delivery after stabilization', 'مراقبة أم/جنين مستمرة وتجهيز ولادة بعد استقرار'],
    ],
    examTip: ['Seizure + preeclampsia = eclampsia; magnesium is the anticonvulsant of choice as prescribed.', 'تشنج + تسمم حمل = إكلامبسيا؛ والمغنيسيوم مضاد التشنج المختار كما وُصف.'],
  },
  'ob-03': {
    signs: [
      ['Painless bright-red vaginal bleeding in late pregnancy', 'نزيف مهبلي أحمر فاتح غير مؤلم في أواخر حمل'],
      ['Soft non-tender uterus; fetal parts may be palpable', 'رحم لين غير مؤلم؛ وقد تُحس أجزاء جنين'],
      ['Malpresentation is common', 'سوء مجيء شائع'],
    ],
    management: [
      ['No vaginal examination until ultrasound excludes previa', 'لا فحص مهبلي حتى يستبعد السونار المشيمة المتقدمة'],
      ['Monitor bleeding, vitals, fetal heart and IV access/cross-match', 'راقب نزيفاً وعلامات ونبض جنين ووصولاً وريدياً/توافق دم'],
      ['Bed rest/pelvic rest as ordered and prepare cesarean pathway if bleeding/heavy', 'راحة سرير/حوض حسب الطلب وتجهيز مسار قيصرية عند نزيف/غزارة'],
    ],
    examTip: ['Painless late-pregnancy bleeding = placenta previa; painful bleeding suggests abruption.', 'نزيف أواخر حمل غير مؤلم = مشيمة متقدمة؛ ونزيف مؤلم يشير لانفصال.'],
  },
  'ob-04': {
    signs: [
      ['Painful vaginal bleeding with constant abdominal pain', 'نزيف مهبلي مؤلم مع ألم بطن ثابت'],
      ['Hard woody tense tender uterus', 'رحم صلب خشبي مشدود مؤلم'],
      ['Fetal distress and maternal shock; bleeding may be concealed', 'ضائقة جنين وصدمة أم؛ وقد يختفي النزيف داخلياً'],
    ],
    management: [
      ['Obstetric emergency, large-bore IV access, blood samples/cross-match', 'طارئة توليد ووصول وريدي واسع وعينات/توافق دم'],
      ['Continuous maternal vitals, bleeding, urine output and fetal monitoring', 'علامات أم ونزيف وكمية بول ومراقبة جنين مستمرة'],
      ['Prepare urgent delivery/resuscitation and monitor DIC signs', 'جهّز ولادة/إنعاشاً عاجلاً وراقب علامات DIC'],
    ],
    examTip: ['Painful bleeding + woody uterus = placental abruption, even if visible bleeding is small.', 'نزيف مؤلم + رحم خشبي = انفصال مشيمة حتى لو النزيف الظاهر قليلاً.'],
  },
  'ob-05': {
    signs: [
      ['Amenorrhea with one-sided pelvic pain and light bleeding', 'انقطاع طمث مع ألم حوض أحادي ونزيف خفيف'],
      ['Shoulder-tip pain from intraperitoneal blood', 'ألم طرف كتف من دم داخل بطن'],
      ['Dizziness, hypotension and collapse when ruptured', 'دوخة وهبوط ضغط وانهيار عند التمزق'],
    ],
    management: [
      ['Emergency escalation, IV access, blood samples/cross-match and nil by mouth', 'تصعيد طارئ ووصول وريدي وعينات/توافق دم وصيام'],
      ['Monitor vitals, pain, bleeding and consciousness frequently', 'راقب علامات وألماً ونزيفاً ووعياً باستمرار'],
      ['Prepare urgent ultrasound/surgery or prescribed medical therapy if stable', 'جهّز سوناراً/جراحة عاجلة أو علاجاً طبياً موصوفاً إن استقرت'],
    ],
    examTip: ['Amenorrhea + unilateral pain + bleeding/shoulder pain = ruptured ectopic until proven otherwise.', 'انقطاع طمث + ألم أحادي + نزيف/ألم كتف = حمل خارج رحم متمزق حتى يثبت العكس.'],
  },
  'ob-06': {
    signs: [
      ['Cyclical pelvic pain and severe dysmenorrhea', 'ألم حوض دوري وعسر طمث شديد'],
      ['Deep dyspareunia and infertility', 'ألم جماع عميق وعقم'],
      ['Painful bowel/bladder symptoms around periods', 'أعراض أمعاء/مثانة مؤلمة حول طمث'],
    ],
    management: [
      ['Pain assessment/diary, heat and prescribed analgesia/hormonal therapy', 'تقييم/مذكرة ألم وحرارة ومسكن/علاج هرموني موصوف'],
      ['Support fertility concerns, mood and sexual-health discussion', 'ادعم مخاوف خصوبة ومزاجاً ونقاش صحة جنسية'],
      ['Prepare laparoscopy/specialist pathway as ordered', 'جهّز منظار بطن/مسار تخصصي حسب الطلب'],
    ],
    examTip: ['Cyclical pelvic pain + dyspareunia + infertility = endometriosis pattern.', 'ألم حوض دوري + ألم جماع + عقم = نمط بطانة رحم مهاجرة.'],
  },
  'ob-07': {
    signs: [
      ['Heavy/prolonged periods with clots and anemia', 'طمث غزير/مطوّل بجلطات وفقر دم'],
      ['Pelvic pressure, urinary frequency and constipation', 'ضغط حوض وتكرار بول وإمساك'],
      ['Enlarged irregular non-tender uterus', 'رحم كبير غير منتظم غير مؤلم'],
    ],
    management: [
      ['Monitor bleeding, hemoglobin symptoms, pain and urinary retention', 'راقب نزيفاً وأعراض هيموغلوبين وألماً واحتباس بول'],
      ['Give prescribed hormonal/iron/other therapy and prepare imaging/procedure', 'أعطِ علاجاً هرمونياً/حديداً/آخر موصوفاً وجهّز تصويراً/إجراء'],
      ['Teach pad-count reporting and urgent care for flooding/dizziness', 'علّم إبلاغ عد فوط ورعاية عاجلة لإغراق/دوخة'],
    ],
    examTip: ['Heavy periods + pressure symptoms + irregular enlarged uterus = fibroids pattern.', 'طمث غزير + أعراض ضغط + رحم كبير غير منتظم = نمط أورام ليفية.'],
  },
  'ob-08': {
    signs: [
      ['Distinctive facial features and hypotonia', 'ملامح وجه مميزة ونقص توتر عضلي'],
      ['Single palmar crease and sandal-gap toes', 'ثنية راحة واحدة وفجوة إصبع قدم'],
      ['Congenital heart disease and developmental delay', 'مرض قلب خلقي وتأخر نمو'],
    ],
    management: [
      ['Support feeding, growth, cardiac/respiratory assessment and early intervention', 'ادعم رضاعة ونمواً وتقييم قلب/تنفس وتدخلاً مبكراً'],
      ['Hearing/vision/thyroid screening coordination as advised', 'تنسيق فحص سمع/رؤية/درقية كما يُنصح'],
      ['Family-centered education, inclusion and genetic counseling referral', 'تثقيف محوره أسرة وشمول وإحالة استشارة وراثية'],
    ],
    examTip: ['Hypotonia + single palmar crease + AV canal defect = Down syndrome associations.', 'نقص توتر + ثنية راحة واحدة + عيب قناة أذينية بطينية = ارتباطات متلازمة داون.'],
  },
  'ob-09': {
    signs: [
      ['Prolonged fever in a young child', 'حمى مطولة عند طفل صغير'],
      ['Bilateral non-purulent conjunctivitis and strawberry tongue/cracked lips', 'التهاب ملتحمة ثنائي غير قيحي ولسان فراولة/شفاه مشققة'],
      ['Rash, hand/foot swelling-peeling and cervical node', 'طفح وتورم/تقشر يدين قدمين وعقدة رقبة'],
    ],
    management: [
      ['Monitor temperature, hydration, cardiac signs and irritability', 'راقب حرارة وترطيباً وعلامات قلب وتهيجاً'],
      ['Give prescribed immunoglobulin/aspirin pathway exactly and prepare echo', 'أعطِ مسار جلوبولين مناعي/أسبرين موصوفاً تماماً وجهّز موجات قلب'],
      ['Mouth/lip care, fluids and family education on coronary follow-up', 'عناية فم/شفاه وسوائل وتثقيف أسرة متابعة تاجية'],
    ],
    examTip: ['Prolonged fever + conjunctivitis + strawberry tongue + rash = Kawasaki; coronary aneurysm is the risk.', 'حمى مطولة + التهاب ملتحمة + لسان فراولة + طفح = كاواساكي؛ وتمدد تاجي هو الخطر.'],
  },
  'ob-10': {
    signs: [
      ['Infant cough, wheeze and rapid breathing after cold', 'سعال رضيع وأزيز وتنفس سريع بعد برد'],
      ['Poor feeding, nasal flaring and chest recession', 'رضاعة ضعيفة واتساع أنف وانكماش صدر'],
      ['Apnea risk in very young/preterm infants', 'خطر انقطاع نفس عند رضيع صغير جداً/خديج'],
    ],
    management: [
      ['Monitor saturation, breathing effort, feeding and hydration', 'راقب تشبعاً وجهد تنفس ورضاعة وترطيباً'],
      ['Nasal suction, small frequent feeds and prescribed oxygen/fluids as needed', 'شفط أنف ورضعات صغيرة متكررة وأكسجين/سوائل موصوفة عند الحاجة'],
      ['Droplet/contact precautions and parent education on breathing warning signs', 'احتياطات قطيرات/تلامس وتثقيف والدين علامات تحذير تنفس'],
    ],
    examTip: ['Winter infant + wheeze + poor feeding after coryza = RSV bronchiolitis pattern.', 'رضيع شتاء + أزيز + رضاعة ضعيفة بعد زكام = نمط التهاب قصيبات RSV.'],
  },
  'ob-11': {
    signs: [
      ['Brief generalized seizure with high fever in young child', 'تشنج معمم قصير مع حمى عالية عند طفل صغير'],
      ['Rapid recovery without focal deficit', 'تعافٍ سريع دون عجز بؤري'],
      ['No meningism or prior epilepsy in simple febrile seizure', 'لا علامات سحائية أو صرع سابق في تشنج حموي بسيط'],
    ],
    management: [
      ['Protect child, time seizure, recovery position and nothing in mouth', 'احمِ طفلاً ووقّت تشنجاً ووضع إفاقة ولا شيء بالفم'],
      ['Assess fever source, hydration and consciousness after seizure', 'قيّم مصدر حمى وترطيباً ووعياً بعد تشنج'],
      ['Parent education: fever care, seizure first aid and return precautions', 'تثقيف والدين: عناية حمى وإسعاف تشنج واحتياطات عودة'],
    ],
    examTip: ['Simple febrile seizure is brief/generalized with fever and full recovery; focal/prolonged needs workup.', 'تشنج حموي بسيط قصير/معمم مع حمى وتعافٍ كامل؛ والبؤري/المطوّل يحتاج فحصاً.'],
  },
  'ob-12': {
    signs: [
      ['Sunken eyes/fontanelle, dry mouth and few tears', 'عيون/يافوخ غائر وفم جاف ودموع قليلة'],
      ['Reduced urine/wet diapers and thirst', 'قلة بول/حفاضات مبللة وعطش'],
      ['Slow skin pinch, delayed capillary refill and lethargy if severe', 'بطء عودة جلد وتأخر امتلاء شعري وخمول إن اشتد'],
    ],
    management: [
      ['Assess weight, intake/output, vitals and dehydration severity', 'قيّم وزناً وداخلاً/خارجاً وعلامات وشدة جفاف'],
      ['Prescribed oral rehydration in small frequent amounts or IV if severe', 'إماهة فموية موصوفة بكميات صغيرة متكررة أو وريدية إن اشتد'],
      ['Teach continued feeding/breastfeeding and return signs: no urine, vomiting, lethargy', 'علّم استمرار تغذية/رضاعة وعلامات عودة: لا بول وقيء وخمول'],
    ],
    examTip: ['Sunken eyes + few tears + oliguria = pediatric dehydration; oral rehydration is first line when able.', 'عيون غائرة + دموع قليلة + قلة بول = جفاف أطفال؛ والإماهة الفموية خط أول عند القدرة.'],
  },
  'ob-13': {
    signs: [
      ['Painful mouth ulcers with drooling/refusal to eat', 'قرح فم مؤلمة مع سيلان لعاب/رفض أكل'],
      ['Vesicular rash on hands, feet and buttocks', 'طفح حويصلي على يدين وقدمين وأرداف'],
      ['Low fever in nursery-age child', 'حمى خفيفة عند طفل حضانة'],
    ],
    management: [
      ['Hydration with cool fluids/ice pops as tolerated and prescribed analgesia', 'ترطيب بسوائل باردة/مثلجات حسب تحمل ومسكن موصوف'],
      ['Hand hygiene, avoid sharing utensils and exclusion advice per policy', 'نظافة يد وتجنب مشاركة أدوات ونصيحة استبعاد حسب السياسة'],
      ['Monitor urine output and dehydration; escalate poor intake/lethargy', 'راقب كمية بول وجفافاً؛ وصعّد قلة تناول/خمولاً'],
    ],
    examTip: ['Mouth ulcers + hand/foot vesicles in toddler = hand foot and mouth disease.', 'قرح فم + حويصلات يد/قدم عند طفل صغير = مرض يد وقدم وفم.'],
  },
  'ob-14': {
    signs: [
      ['Migratory large-joint arthritis after strep throat', 'التهاب مفاصل كبيرة متنقل بعد حلق عقدي'],
      ['Carditis: murmur, breathlessness or chest pain', 'التهاب قلب: نفخة أو ضيق نفس أو ألم صدر'],
      ['Sydenham chorea, erythema marginatum and nodules', 'رقص سيدنهام وحمامي هامشية وعقد'],
    ],
    management: [
      ['Monitor cardiac signs, temperature, joints and activity tolerance', 'راقب علامات قلب وحرارة ومفاصل وتحمل نشاط'],
      ['Give prescribed antibiotics/anti-inflammatory therapy and rest as advised', 'أعطِ مضادات/مضاد التهاب موصوفاً وراحة كما يُنصح'],
      ['Long-term secondary penicillin prophylaxis adherence education as prescribed', 'تثقيف التزام وقاية بنسلين ثانوية طويلة كما وُصفت'],
    ],
    examTip: ['Jones criteria after strep throat = rheumatic fever; carditis causes lasting valve damage.', 'معايير جونز بعد حلق عقدي = حمى روماتيزمية؛ والتهاب القلب يسبب تلف صمام دائماً.'],
  },
  // ---- Emergencies, Shock & Toxicology -----------------------------------------
  'emerg-01': {
    signs: [
      ['Hypotension with tachycardia and weak pulse', 'هبوط ضغط مع تسارع قلب ونبض ضعيف'],
      ['Cold clammy pale skin and delayed capillary refill', 'جلد بارد رطب شاحب وتأخر امتلاء شعري'],
      ['Thirst, oliguria, confusion after bleeding/fluid loss', 'عطش وقلة بول وتشوش بعد نزيف/فقدان سوائل'],
    ],
    management: [
      ['Call emergency help, control external bleeding and keep warm/supine', 'اطلب مساعدة طارئة وسيطر على نزيف خارجي وأبقِ دافئاً مستلقياً'],
      ['Large-bore IV access, prescribed fluids/blood and strict urine output', 'وصول وريدي واسع وسوائل/دم موصوف وحساب بول دقيق'],
      ['Frequent vitals/perfusion/consciousness and source control pathway', 'علامات/تروية/وعي متكررة ومسار سيطرة مصدر'],
    ],
    examTip: ['Cold clammy + tachycardia + hypotension after loss = hypovolemic shock; stop loss and restore volume.', 'بارد رطب + تسارع قلب + هبوط ضغط بعد فقدان = صدمة نقص حجم؛ وأوقف فقداناً واستعد حجماً.'],
  },
  'emerg-02': {
    signs: [
      ['Hypotension with cold clammy skin after large MI', 'هبوط ضغط وجلد بارد رطب بعد احتشاء كبير'],
      ['Pulmonary congestion, crackles and breathlessness', 'احتقان رئوي وخشخشة وضيق نفس'],
      ['Distended neck veins, oliguria and confusion', 'أوردة رقبة منتفخة وقلة بول وتشوش'],
    ],
    management: [
      ['Emergency/critical-care escalation, ECG/saturation/blood-pressure monitoring', 'تصعيد طارئ/رعاية حرجة ومراقبة رسم قلب/تشبع/ضغط'],
      ['Sit upright if breathless, prescribed oxygen/vasoactive therapy and strict fluids', 'جلوس منتصب إن ضاق نفس وأكسجين/علاج فعال وعائياً موصوف وسوائل دقيقة'],
      ['Prepare reperfusion/mechanical support pathway; avoid fluid overload', 'جهّز مسار إعادة تروية/دعم ميكانيكي؛ وتجنب حمل سوائل زائداً'],
    ],
    examTip: ['Hypotension + pulmonary congestion + cold skin = cardiogenic shock; fluids can worsen it.', 'هبوط ضغط + احتقان رئوي + جلد بارد = صدمة قلبية؛ والسوائل قد تفاقمها.'],
  },
  'emerg-03': {
    signs: [
      ['Sudden urticaria, flushing and lip/tongue swelling', 'شرى مفاجئ واحمرار وتورم شفاه/لسان'],
      ['Wheeze, stridor and severe breathlessness', 'أزيز وصرير وضيق نفس شديد'],
      ['Hypotension, dizziness and collapse after trigger', 'هبوط ضغط ودوخة وانهيار بعد محفز'],
    ],
    management: [
      ['Intramuscular epinephrine immediately as prescribed/protocol and call emergency help', 'إبينفرين عضلي فوراً كما وُصف/بروتوكول وطلب مساعدة طارئة'],
      ['Remove trigger, position by breathing/circulation, oxygen and IV fluids as prescribed', 'أزل محفزاً ووضع حسب تنفس/دورة وأكسجين وسوائل وريدية موصوفة'],
      ['Continuous airway/vital monitoring for biphasic reaction; allergy plan education', 'مراقبة مجرى هواء/علامات مستمرة لتفاعل ثنائي وتثقيف خطة حساسية'],
    ],
    examTip: ['Airway/breathing/circulation compromise after trigger = anaphylaxis; IM epinephrine first, antihistamines never first.', 'خلل مجرى هواء/تنفس/دورة بعد محفز = حساسية مفرطة؛ وإبينفرين عضلي أولاً ومضادات هيستامين ليست أولاً أبداً.'],
  },
  'emerg-04': {
    signs: [
      ['Burn area/depth with pain or insensate full-thickness areas', 'مساحة/عمق حرق مع ألم أو مناطق كاملة السمك عديمة إحساس'],
      ['Facial burns, singed nasal hairs, soot and hoarseness', 'حروق وجه وشعر أنف محترق وسخام وبحة'],
      ['Hypovolemia, hypothermia and swelling in major burns', 'نقص حجم وانخفاض حرارة وتورم في حروق كبرى'],
    ],
    management: [
      ['Stop burning, cool burn as directed, cover sterile/non-adherent and keep patient warm', 'أوقف حرقاً وبرّد حرقاً كما وُجهت وغطِّ معقماً غير لاصق وأبقِ مريضاً دافئاً'],
      ['Airway/breathing assessment, IV fluids as prescribed and strict urine output', 'تقييم مجرى هواء/تنفس وسوائل وريدية موصوفة وحساب بول دقيق'],
      ['Prescribed analgesia, tetanus review and burns-center referral pathway', 'مسكن موصوف ومراجعة تيتانوس ومسار إحالة مركز حروق'],
    ],
    examTip: ['Facial burn + soot/hoarseness = inhalation injury risk; airway edema can close rapidly.', 'حرق وجه + سخام/بحة = خطر إصابة استنشاق؛ ووذمة مجرى هواء قد تغلق سريعاً.'],
  },
  'emerg-05': {
    signs: [
      ['Very high body temperature after heat exposure/exertion', 'حرارة جسم عالية جداً بعد تعرض حر/مجهود'],
      ['Hot skin, confusion, seizures or coma', 'جلد حار وتشوش وتشنجات أو غيبوبة'],
      ['Tachycardia, hypotension and reduced sweating', 'تسارع قلب وهبوط ضغط ونقص تعرق'],
    ],
    management: [
      ['Emergency help and rapid cooling as directed while monitoring airway/temperature', 'مساعدة طارئة وتبريد سريع كما وُجهت مع مراقبة مجرى هواء/حرارة'],
      ['Remove excess clothing, IV fluids as prescribed and seizure precautions', 'أزل ملابس زائدة وسوائل وريدية موصوفة واحتياطات تشنج'],
      ['Monitor electrolytes, renal/liver injury, urine output and consciousness', 'راقب أملاحاً وإصابة كلى/كبد وكمية بول ووعياً'],
    ],
    examTip: ['Hot + confused after heat = heat stroke; cool rapidly — antipyretics do not treat it.', 'حار + مشوش بعد حر = ضربة حر؛ وبرّد سريعاً — خافضات الحرارة لا تعالجها.'],
  },
  'emerg-06': {
    signs: [
      ['Low body temperature with shivering then shivering stops', 'حرارة جسم منخفضة مع رعشة ثم توقفها'],
      ['Bradycardia, slow breathing and confusion', 'بطء قلب وتنفس بطيء وتشوش'],
      ['Cold pale skin, stiff muscles and reduced consciousness', 'جلد بارد شاحب وعضلات متصلبة ونقص وعي'],
    ],
    management: [
      ['Handle gently, remove wet clothing, insulate and rewarm as directed', 'تعامل بلطف وأزل ملابس مبللة واعزل ودفّئ كما وُجهت'],
      ['Continuous ECG/temperature monitoring; check glucose', 'مراقبة مستمرة رسم قلب/حرارة؛ وافحص سكراً'],
      ['Prescribed warmed IV fluids/oxygen and critical-care pathway if severe', 'سوائل/أكسجين دافئ موصوف ومسار رعاية حرجة إن اشتد'],
    ],
    examTip: ['Not dead until warm and dead: prolonged resuscitation/rewarming may be needed in hypothermia.', 'ليس ميتاً حتى يدفأ ويموت: قد يلزم إنعاش/تدفئة مطولة في انخفاض الحرارة.'],
  },
  'emerg-07': {
    signs: [
      ['Headache, dizziness, nausea and confusion in household members', 'صداع ودوخة وغثيان وتشوش عند أفراد منزل'],
      ['Cherry-red skin may occur but is unreliable', 'قد يحدث جلد أحمر كرزي لكنه غير موثوق'],
      ['Pulse oximetry may read falsely normal', 'قد يقرأ قياس التأكسج طبيعياً كاذباً'],
    ],
    management: [
      ['Remove from source to fresh air and call emergency help — do not re-enter', 'أخرج من مصدر لهواء نقي واطلب مساعدة طارئة — لا تعد للدخول'],
      ['High-flow oxygen as prescribed and consciousness/ECG monitoring', 'أكسجين عالي تدفق موصوف ومراقبة وعي/رسم قلب'],
      ['Carboxyhemoglobin testing pathway and household source safety advice', 'مسار فحص كربوكسي هيموغلوبين ونصيحة أمان مصدر منزل'],
    ],
    examTip: ['Multiple household members ill in winter + normal SpO2 = carbon monoxide until proven otherwise.', 'مرض أفراد منزل متعددين شتاءً + تشبع طبيعي = أول أكسيد كربون حتى يثبت العكس.'],
  },
  'emerg-08': {
    signs: [
      ['SLUDGE: salivation, lacrimation, urination, diarrhea, GI cramps, emesis', 'SLUDGE: لعاب ودموع وتبول وإسهال ومغص وقيء'],
      ['Pinpoint pupils, bradycardia and bronchorrhea/wheeze', 'حدقتان نقطيتان وبطء قلب وإفراز شعبي/أزيز'],
      ['Muscle fasciculations, weakness and seizures', 'تحزمات عضلية وضعف وتشنجات'],
    ],
    management: [
      ['Protect staff: remove contaminated clothing and decontaminate as directed', 'احمِ فريقاً: أزل ملابس ملوثة وطهّر كما وُجهت'],
      ['Airway suction/oxygen, emergency escalation and prescribed atropine/pralidoxime pathway', 'شفط مجرى هواء/أكسجين وتصعيد طارئ ومسار أتروبين/براليدوكسيم موصوف'],
      ['Continuous ECG/breathing monitoring and seizure precautions', 'مراقبة مستمرة رسم قلب/تنفس واحتياطات تشنج'],
    ],
    examTip: ['SLUDGE + pinpoint pupils after pesticide exposure = organophosphate poisoning.', 'SLUDGE + حدقتان نقطيتان بعد مبيد = تسمم فوسفات عضوي.'],
  },
  'emerg-09': {
    signs: [
      ['Often no symptoms in first day after overdose', 'غالباً لا أعراض في يوم أول بعد جرعة زائدة'],
      ['Nausea/vomiting then right upper quadrant pain/jaundice', 'غثيان/قيء ثم ألم أيمن علوي/يرقان'],
      ['Liver failure: confusion, bleeding and hypoglycemia', 'فشل كبد: تشوش ونزيف ونقص سكر'],
    ],
    management: [
      ['Urgent toxicology pathway, timed paracetamol level and liver tests as ordered', 'مسار سموم عاجل ومستوى باراسيتامول موقوت وتحاليل كبد حسب الطلب'],
      ['Give prescribed N-acetylcysteine early; monitor allergy/fluid reactions', 'أعطِ ن-أسيتيل سيستين موصوفاً مبكراً؛ وراقب حساسية/تفاعلات سوائل'],
      ['Monitor consciousness, glucose, bleeding and suicide risk with compassionate care', 'راقب وعياً وسكراً ونزيفاً وخطر انتحار برعاية رحيمة'],
    ],
    examTip: ['Silent early paracetamol overdose still needs level/antidote — do not discharge on symptoms alone.', 'جرعة باراسيتامول صامتة مبكراً تحتاج مستوى/ترياقاً — لا تخرج بناءً على أعراض فقط.'],
  },
  'emerg-10': {
    signs: [
      ['Pinpoint pupils with respiratory depression', 'حدقتان نقطيتان مع تثبيط تنفس'],
      ['Reduced consciousness/coma and slow shallow breathing', 'نقص وعي/غيبوبة وتنفس بطيء سطحي'],
      ['Cyanosis and gurgling/snoring respirations', 'زرقة وتنفس غرغرة/شخير'],
    ],
    management: [
      ['Call emergency help, open airway, ventilate/oxygenate as trained and prescribed', 'اطلب مساعدة طارئة وافتح مجرى هواء وهوِّ/أكسج كما دُربت ووُصف'],
      ['Give prescribed naloxone and monitor for renarcotization', 'أعطِ نالوكسون موصوفاً وراقب عودة تخدير'],
      ['Continuous breathing/consciousness monitoring and substance-use support referral', 'مراقبة تنفس/وعي مستمرة وإحالة دعم استخدام مواد'],
    ],
    examTip: ['Pinpoint pupils + respiratory depression + coma = opioid overdose; ventilation and naloxone save life.', 'حدقتان نقطيتان + تثبيط تنفس + غيبوبة = جرعة أفيون زائدة؛ والتهوية والنالوكسون ينقذان حياة.'],
  },
  'emerg-11': {
    signs: [
      ['Tinnitus, nausea/vomiting and sweating', 'طنين وغثيان/قيء وتعرق'],
      ['Hyperventilation with respiratory alkalosis early', 'فرط تهوية مع قلاء تنفسي مبكراً'],
      ['Fever, confusion and metabolic acidosis later', 'حمى وتشوش وحماض أيضي لاحقاً'],
    ],
    management: [
      ['Urgent toxicology pathway, salicylate levels/gases/electrolytes as ordered', 'مسار سموم عاجل ومستويات ساليسيلات/غازات/أملاح حسب الطلب'],
      ['Prescribed IV fluids/bicarbonate and urinary alkalinization monitoring', 'سوائل/بيكربونات وريدية موصوفة ومراقبة قلوية بول'],
      ['Monitor consciousness, breathing, glucose, potassium and fluid balance', 'راقب وعياً وتنفساً وسكراً وبوتاسيوم وتوازن سوائل'],
    ],
    examTip: ['Tinnitus + hyperventilation after aspirin overdose = salicylate toxicity; mixed acid-base disorder is classic.', 'طنين + فرط تهوية بعد جرعة أسبرين = سمية ساليسيلات؛ واضطراب حمض قاعدة مختلط تقليدي.'],
  },
  'emerg-12': {
    signs: [
      ['Puncture marks with rapid swelling and severe pain', 'علامات ثقب مع تورم سريع وألم شديد'],
      ['Bleeding, bruising or blistering depending on venom', 'نزيف أو كدمات أو بثور حسب سم'],
      ['Neurotoxic signs: ptosis, weakness, breathing difficulty', 'علامات سم عصبي: تدلي وضعف وصعوبة تنفس'],
    ],
    management: [
      ['Immobilize limb, remove rings/tight items and urgent emergency transfer', 'ثبّت طرفاً وأزل خواتم/أشياء ضيقة ونقل طارئ عاجل'],
      ['Do not cut, suck, apply tourniquet or ice; mark swelling edge/time', 'لا تقطع ولا تمص ولا رباط ضاغط ولا ثلج؛ وعلّم حد تورم/وقتاً'],
      ['Monitor airway/breathing, vitals, bleeding and prepare antivenom pathway', 'راقب مجرى هواء/تنفس وعلامات ونزيفاً وجهّز مسار مضاد سم'],
    ],
    examTip: ['Immobilize and transport; never suck venom or apply a tourniquet.', 'ثبّت وانقل؛ ولا تمص سماً ولا تضع رباطاً ضاغطاً أبداً.'],
  },
};
