// Phase 20 deepening: the next 12 shortest lessons in the whole
// catalog (374-379 English words of section body after Phase 19,
// measured on the merged catalog) each gain one further section —
// assessment pearls, red flags, patient teaching and documentation.
// Several are safety-critical (high-alert medicines, chemotherapy
// handling, hyperkalaemia, acute kidney injury, controlled drugs,
// neonatal sepsis). English first, Arabic underneath. Study
// material awaiting human clinical review — every section is draft.
// No invented doses, statistics or guideline thresholds; no
// question or answer is touched. Merged via enrichment/index.ts and
// delivered to learners through enrichment/apply.ts (Phase 20 fix).
import type { EnrichmentMap } from './types';

export const PHASE20_DEEPENING: EnrichmentMap = {
  'NV-L09-019': {
    extraSections: [
      {
        title: 'Gallbladder pain: pattern, red flags and post-operative care',
        titleAr: 'ألم المرارة: النمط وعلامات الخطر ورعاية ما بعد العملية',
        bodyEn: 'Separate biliary colic — episodic right-upper-quadrant pain after fatty food, settling within hours — from cholecystitis, where pain persists with fever, tenderness and a positive Murphy sign, and from cholangitis, where jaundice and rigors signal an obstructed, infected duct needing urgent escalation. Ask about pain radiation to the right shoulder, nausea, pale stools, dark urine and itching, and check temperature, pulse and blood pressure for sepsis. Keep the patient nil by mouth when surgery or severe inflammation is likely, give prescribed analgesia and antiemetics, and reassess pain rather than assuming it settled. After laparoscopic cholecystectomy, watch for bleeding, bile leak (increasing pain, fever, jaundice), shoulder-tip pain from gas, and wound infection; encourage early mobilisation and deep breathing. Teach a gradual return to normal diet, wound care, and to seek help for fever, worsening pain, vomiting or yellowing of the eyes.',
        bodyAr: 'فرّق بين المغص المراري — ألم نوبي في الربع العلوي الأيمن بعد طعام دهني يهدأ خلال ساعات — والتهاب المرارة حيث يستمر الألم مع حمى وإيلام وعلامة مورفي إيجابية، والتهاب القناة الصفراوية حيث يشير اليرقان والرعشات لقناة مسدودة مصابة تحتاج تصعيداً عاجلاً. واسأل عن انتشار الألم للكتف الأيمن والغثيان والبراز الشاحب والبول الداكن والحكة، وافحص الحرارة والنبض وضغط الدم للإنتان. وأبقِ المريض صائماً عند احتمال الجراحة أو الالتهاب الشديد، وأعطِ المسكنات ومضادات القيء الموصوفة، وأعد تقييم الألم بدل افتراض هدوئه. وبعد استئصال المرارة بالمنظار راقب النزيف وتسرب الصفراء (ألم متزايد وحمى ويرقان) وألم طرف الكتف من الغاز وعدوى الجرح؛ وشجع الحركة المبكرة والتنفس العميق. وعلّم العودة التدريجية للغذاء الطبيعي ورعاية الجرح وطلب المساعدة عند حمى أو ألم متفاقم أو قيء أو اصفرار العينين.',
        keyPoints: [
          'Colic settles in hours; persistent pain + fever suggests cholecystitis',
          'Jaundice + rigors = possible cholangitis: escalate urgently',
          'Post-op watch: bleeding, bile leak, wound infection',
          'Teach gradual diet return and red-flag return advice',
        ],
        keyPointsAr: [
          'المغص يهدأ خلال ساعات؛ ألم مستمر + حمى يشير لالتهاب المرارة',
          'يرقان + رعشات = احتمال التهاب قناة صفراوية: صعّد عاجلاً',
          'بعد العملية راقب: النزيف وتسرب الصفراء وعدوى الجرح',
          'علّم العودة التدريجية للغذاء ونصائح علامات الخطر',
        ],
        draft: true,
      },
    ],
  },
  'NV-L10-023': {
    extraSections: [
      {
        title: 'Breastfeeding support: latch, milk transfer and when to refer',
        titleAr: 'دعم الرضاعة الطبيعية: الالتقام ونقل الحليب ومتى تُحيل',
        bodyEn: 'Good support starts with observation, not assumption: watch a whole feed for positioning (baby close, head and body aligned, nose to nipple), deep latch (wide mouth, chin touching breast, more areola visible above than below), rhythmic sucking with audible swallowing, and a mother who is comfortable rather than in pain. Signs of effective milk transfer are swallowing, breast softening, a content baby who releases the breast, and age-appropriate wet and dirty nappies with steady weight gain. Sore or cracked nipples usually mean shallow latch — correct attachment before reaching for creams — while a hot, red, painful area with fever suggests mastitis: keep feeding or expressing, use prescribed treatment, and escalate if it worsens. Refer promptly for poor weight gain, dehydration signs, jaundice with poor feeding, or a mother in significant pain or distress. Document feeds observed, latch quality, nappy counts, weight trend and the feeding plan agreed with the mother.',
        bodyAr: 'الدعم الجيد يبدأ بالملاحظة لا الافتراض: راقب رضعة كاملة للوضعية (الطفل قريب، الرأس والجسم على خط واحد، الأنف مقابل الحلمة) والالتقام العميق (فم واسع، ذقن يلامس الثدي، هالة ظاهرة أعلى أكثر من أسفل) والمص الإيقاعي مع بلع مسموع وأم مرتاحة لا متألمة. وعلامات نقل الحليب الفعال البلع وارتخاء الثدي وطفل راضٍ يترك الثدي وحفاضات مبللة ومتسخة مناسبة للعمر مع زيادة وزن ثابتة. والحلمات المؤلمة أو المتشققة تعني عادة التقاماً سطحياً — صحّح الالتقام قبل الكريمات — بينما منطقة ساخنة حمراء مؤلمة مع حمى تشير لالتهاب الثدي: واصل الإرضاع أو الشفط واستخدم العلاج الموصوف وصعّد إن ساء. وأحل سريعاً عند ضعف زيادة الوزن أو علامات جفاف أو يرقان مع رضاعة ضعيفة أو أم بألم أو ضيق شديد. ووثّق الرضعات المراقبة وجودة الالتقام وعدد الحفاضات واتجاه الوزن وخطة التغذية المتفق عليها مع الأم.',
        keyPoints: [
          'Observe a whole feed: position, latch, swallowing, comfort',
          'Effective transfer: swallowing, softening, nappies, weight gain',
          'Sore nipples usually mean shallow latch — fix attachment first',
          'Hot red painful area + fever: mastitis — keep feeding, escalate if worse',
        ],
        keyPointsAr: [
          'راقب رضعة كاملة: الوضعية والالتقام والبلع والراحة',
          'النقل الفعال: بلع وارتخاء وحفاضات وزيادة وزن',
          'حلمات مؤلمة تعني عادة التقاماً سطحياً — صحّح الالتقام أولاً',
          'منطقة ساخنة حمراء مؤلمة + حمى: التهاب ثدي — واصل الإرضاع وصعّد إن ساء',
        ],
        draft: true,
      },
    ],
  },
  'NV-L06-020': {
    extraSections: [
      {
        title: 'High-alert medicines: independent checks that actually catch errors',
        titleAr: 'الأدوية عالية الخطورة: فحوص مستقلة تلتقط الأخطاء فعلاً',
        bodyEn: 'High-alert medicines — such as insulin, anticoagulants, opioids, concentrated electrolytes and chemotherapy — cause serious harm when an error reaches the patient, so safeguards must be independent, not ceremonial. A real double-check means the second nurse verifies patient, drug, dose, route, time, expiry, allergy status and the calculation from the original prescription before seeing the first nurse’s work; signing together afterwards catches nothing. Use standard concentrations, smart-pump libraries and pre-mixed preparations where available, store look-alike/sound-alike products apart, and never borrow another patient’s medicine. Before administration, check the indication and the latest relevant observations or laboratory results, and know the antidote or reversal plan and where it is kept. After administration, monitor for the expected effect and the known harm, document what was given and the response, and hand over any infusion, patch or pending check explicitly. Report near misses without blame: they are free lessons that reveal weak points in the system.',
        bodyAr: 'الأدوية عالية الخطورة — كالإنسولين ومضادات التخثر والأفيونات والشوارد المركزة والعلاج الكيميائي — تسبب ضرراً جسيماً حين يصل خطأ للمريض، فيجب أن تكون الضمانات مستقلة لا شكلية. والفحص المزدوج الحقيقي يعني أن يتحقق الممرض الثاني من المريض والدواء والجرعة والطريق والوقت والانتهاء والحساسية والحساب من الوصفة الأصلية قبل رؤية عمل الممرض الأول؛ والتوقيع معاً بعدها لا يلتقط شيئاً. واستخدم تركيزات قياسية ومكتبات مضخات ذكية ومستحضرات جاهزة حيث تتوفر، وخزّن المتشابهات شكلاً/اسماً منفصلة، ولا تستعر دواء مريض آخر أبداً. وقبل الإعطاء افحص الداعي وأحدث الملاحظات أو النتائج المخبرية ذات الصلة، واعرف الترياق أو خطة المعاكسة ومكان حفظها. وبعد الإعطاء راقب المفعول المتوقع والضرر المعروف ووثّق ما أُعطي والاستجابة وسلّم أي تسريب أو لاصقة أو فحص معلق صراحة. وأبلغ عن الأخطاء الوشيكة دون لوم: دروس مجانية تكشف نقاط ضعف النظام.',
        keyPoints: [
          'Independent double-check: verify from the prescription, not from each other',
          'Standard concentrations, smart pumps, separate look-alikes',
          'Check indication, latest observations/labs, allergy, antidote location',
          'Monitor, document response, hand over infusions explicitly',
        ],
        keyPointsAr: [
          'فحص مزدوج مستقل: تحقق من الوصفة لا من بعضكما',
          'تركيزات قياسية ومضخات ذكية وفصل المتشابهات',
          'افحص الداعي وأحدث الملاحظات/المختبر والحساسية ومكان الترياق',
          'راقب ووثّق الاستجابة وسلّم التسريبات صراحة',
        ],
        draft: true,
      },
    ],
  },
  'NV-L06-036': {
    extraSections: [
      {
        title: 'Safe chemotherapy handling: protect patient, staff and environment',
        titleAr: 'التعامل الآمن مع العلاج الكيميائي: احمِ المريض والطاقم والبيئة',
        bodyEn: 'Cytotoxic medicines are hazardous to healthy tissue, so every step — receipt, storage, preparation, administration, waste and excreta — follows the local hazardous-drugs policy. Verify the regimen, cycle, patient identity, allergy status, recent blood results and organ function against the prescription with an independent second checker before administration, and confirm venous access patency because extravasation of vesicant drugs can destroy tissue. Use the specified personal protective equipment and closed-system devices where provided, prime lines as policy directs, and never crush or split cytotoxic tablets outside pharmacy direction. Know the spill procedure and where the spill kit lives before you need it, and treat vomit, urine and other excreta as hazardous for the period policy states. Teach the patient which symptoms to report immediately — fever or feeling unwell during the low-count period, infusion-site pain or swelling, uncontrolled vomiting, mouth ulcers or unusual bleeding — and document drug, dose, route, site, checks and patient response.',
        bodyAr: 'الأدوية السامة للخلايا خطرة على النسيج السليم، فكل خطوة — الاستلام والتخزين والتحضير والإعطاء والنفايات والإفرازات — تتبع سياسة الأدوية الخطرة المحلية. وتحقق من النظام والدورة وهوية المريض والحساسية ونتائج الدم الحديثة ووظائف الأعضاء مقابل الوصفة مع فاحص ثانٍ مستقل قبل الإعطاء، وأكّد سلامة الوصول الوريدي لأن تسرب الأدوية الحويصلية قد يدمر النسيج. واستخدم معدات الوقاية المحددة وأجهزة النظام المغلق حيث تتوفر، وهيّئ الأنابيب كما توجه السياسة، ولا تسحق أو تقسم أقراصاً سامة للخلايا خارج توجيه الصيدلية. واعرف إجراء الانسكاب ومكان عدته قبل الحاجة، وعامل القيء والبول والإفرازات الأخرى كخطرة للفترة التي تنص عليها السياسة. وعلّم المريض الأعراض الواجب إبلاغها فوراً — حمى أو شعور بالمرض في فترة انخفاض العد، ألم أو تورم موقع التسريب، قيء غير مسيطر، قرح فم أو نزيف غير معتاد — ووثّق الدواء والجرعة والطريق والموقع والفحوص واستجابة المريض.',
        keyPoints: [
          'Independent check: regimen, cycle, identity, bloods, organ function',
          'Confirm venous patency — vesicant extravasation destroys tissue',
          'PPE, closed systems, spill kit location known before starting',
          'Teach fever/low-count and extravasation red flags',
        ],
        keyPointsAr: [
          'فحص مستقل: النظام والدورة والهوية والدم ووظائف الأعضاء',
          'أكّد سلامة الوريد — تسرب الحويصلي يدمر النسيج',
          'وقاية وأنظمة مغلقة ومكان عدة الانسكاب معروف قبل البدء',
          'علّم علامات خطر الحمى/انخفاض العد والتسرب',
        ],
        draft: true,
      },
    ],
  },
  'NV-L07-031': {
    extraSections: [
      {
        title: 'Hyperkalaemia at the bedside: ECG, causes and escalation',
        titleAr: 'فرط بوتاسيوم الدم بجانب السرير: تخطيط القلب والأسباب والتصعيد',
        bodyEn: 'High potassium is dangerous because the heart is the target organ: peaked T waves, flattened or absent P waves, widened QRS and, at the extreme, a sine-wave pattern or arrest. Any ECG change, muscle weakness, or a rapidly rising level is an emergency — attach cardiac monitoring, stop potassium-containing fluids and potassium-raising medicines as prescribed, and escalate immediately rather than waiting for a repeat result. First exclude a false reading: a haemolysed sample, prolonged tourniquet or fist clenching can falsely raise potassium, so repeat the sample carefully while still treating the patient in front of you as real until proven otherwise. Review causes systematically — kidney failure, acidosis, tissue breakdown, potassium supplements, and medicines such as ACE inhibitors, potassium-sparing diuretics and trimethoprim. Treatment follows local protocol and prescription; the nurse’s role is monitoring, intravenous access, accurate intake/output and urine output measurement, repeat bloods as ordered, and documenting ECG findings, actions and response.',
        bodyAr: 'البوتاسيوم المرتفع خطر لأن القلب العضو المستهدف: موجات T مدببة، موجات P مسطحة أو غائبة، مركب QRS واسع، وفي الطرف نمط موجة جيبية أو توقف. وأي تغير في التخطيط أو ضعف عضلي أو مستوى يرتفع بسرعة طارئ — صِل مراقبة القلب، أوقف السوائل المحتوية بوتاسيوم والأدوية الرافعة له كما وُصف، وصعّد فوراً بدل انتظار نتيجة معادة. واستبعد أولاً قراءة كاذبة: عينة منحلة أو عاصبة مطولة أو قبض قبضة قد ترفع البوتاسيوم كذباً، فأعد العينة بعناية مع معاملة المريض أمامك كحقيقي حتى يثبت العكس. وراجع الأسباب منهجياً — فشل الكلى والحماض وتحلل النسيج ومكملات البوتاسيوم وأدوية كمثبطات ACE والمدرات الحافظة للبوتاسيوم والتريميثوبريم. والعلاج يتبع البروتوكول المحلي والوصفة؛ ودور الممرض المراقبة والوصول الوريدي وقياس دقيق للمدخلات/المخرجات والبول ودم معاد كما طُلب وتوثيق نتائج التخطيط والإجراءات والاستجابة.',
        keyPoints: [
          'ECG changes or weakness = emergency: monitor, stop K+ sources, escalate',
          'Exclude haemolysed/false sample — but treat as real until proven otherwise',
          'Causes: kidney failure, acidosis, tissue breakdown, K+-raising drugs',
          'Monitor, IV access, strict fluid balance, repeat bloods, document',
        ],
        keyPointsAr: [
          'تغيرات تخطيط أو ضعف = طارئ: راقب وأوقف مصادر البوتاسيوم وصعّد',
          'استبعد عينة منحلة/كاذبة — لكن عامل كحقيقي حتى يثبت العكس',
          'الأسباب: فشل كلى وحماض وتحلل نسيج وأدوية رافعة للبوتاسيوم',
          'مراقبة ووصول وريدي وتوازن سوائل صارم ودم معاد وتوثيق',
        ],
        draft: true,
      },
    ],
  },
  'NV-L08-030': {
    extraSections: [
      {
        title: 'Acute kidney injury: early detection and the nurse’s bundle',
        titleAr: 'إصابة الكلى الحادة: الكشف المبكر وحزمة الممرض',
        bodyEn: 'Acute kidney injury is often silent at first, so detection depends on trends: falling urine output, rising creatinine, fluid overload signs and a medicine chart full of nephrotoxic risks. Measure and chart urine output accurately — hourly when the patient is acutely unwell or catheterised — keep a strict fluid-balance chart, weigh daily, and assess for breathlessness, crackles, oedema and raised blood pressure. Review every medicine for kidney risk and dose adjustment with the prescriber and pharmacist, especially NSAIDs, ACE inhibitors, diuretics and aminoglycosides, and check whether contrast studies or surgery are planned. Ensure prescribed fluids are actually given and reassessed, treat the underlying cause such as sepsis, dehydration or obstruction, and confirm the bladder is emptying — a blocked catheter mimics kidney failure. Escalate for anuria, breathlessness, confusion, dangerous potassium or acidosis. Document urine output, balance, weights, medicine reviews and escalation so the trend is visible at a glance.',
        bodyAr: 'إصابة الكلى الحادة صامتة غالباً في البداية، فيعتمد الكشف على الاتجاهات: بول منخفض وكرياتينين مرتفع وعلامات فرط سوائل وجدول أدوية مليء بمخاطر سمية كلوية. وقِس البول وسجّله بدقة — كل ساعة عند مرض حاد أو قسطرة — واحتفظ بجدول توازن سوائل صارم وزِن يومياً وقيّم ضيق النفس والخراخر والوذمة وارتفاع ضغط الدم. وراجع كل دواء لخطر الكلى وتعديل الجرعة مع الواصف والصيدلي، خاصة مضادات الالتهاب ومثبطات ACE والمدرات والأمينوغليكوزيدات، وافحص هل تُخطط دراسات تباين أو جراحة. وتأكد أن السوائل الموصوفة تُعطى فعلاً وتُعاد إعادة تقييمها، وعالج السبب الأساسي كالإنتان أو الجفاف أو الانسداد، وأكّد أن المثانة تفرغ — قسطرة مسدودة تشبه فشل الكلى. وصعّد عند انقطاع البول أو ضيق النفس أو الارتباك أو بوتاسيوم أو حماض خطر. ووثّق البول والتوازن والأوزان ومراجعات الأدوية والتصعيد ليظهر الاتجاه بنظرة.',
        keyPoints: [
          'Trends detect AKI: urine output, creatinine, fluid overload',
          'Hourly urine, strict balance, daily weights when acutely unwell',
          'Review nephrotoxic medicines with prescriber and pharmacist',
          'Check bladder emptying — blocked catheter mimics kidney failure',
        ],
        keyPointsAr: [
          'الاتجاهات تكشف الإصابة: البول والكرياتينين وفرط السوائل',
          'بول كل ساعة وتوازن صارم ووزن يومي عند المرض الحاد',
          'راجع الأدوية السامة للكلى مع الواصف والصيدلي',
          'افحص إفراغ المثانة — قسطرة مسدودة تشبه فشل الكلى',
        ],
        draft: true,
      },
    ],
  },
  'NV-L09-029': {
    extraSections: [
      {
        title: 'Back pain triage: red flags that change everything',
        titleAr: 'فرز ألم الظهر: علامات خطر تغير كل شيء',
        bodyEn: 'Most back pain is mechanical and improves with activity, simple prescribed analgesia and reassurance — but the nurse’s first job is excluding the dangerous minority. Escalate urgently for cauda equina signs: new bladder or bowel dysfunction, saddle numbness, or bilateral leg weakness. Also escalate for significant trauma, fever or infection risk, history of cancer, unexplained weight loss, pain that is severe, constant and unrelieved by rest, or progressive neurological deficit such as foot drop. Examine gait, leg power, sensation and reflexes, ask about bladder function directly rather than waiting for the patient to volunteer it, and document the neurological findings and red-flag screen. For mechanical pain, teach staying active rather than bed rest, safe lifting and pacing, heat or cold as preferred, and prescribed pain relief taken regularly enough to keep moving. Give clear return advice: seek urgent help for leg weakness, numbness around the saddle area, or any change in bladder or bowel control.',
        bodyAr: 'معظم ألم الظهر ميكانيكي ويتحسن بالنشاط ومسكنات موصوفة بسيطة وطمأنة — لكن مهمة الممرض الأولى استبعاد الأقلية الخطرة. وصعّد عاجلاً لعلامات ذيل الفرس: خلل جديد في المثانة أو الأمعاء أو خدر سرجي أو ضعف ساقين ثنائي. وصعّد أيضاً لرضح مهم أو حمى أو خطر عدوى أو تاريخ سرطان أو فقد وزن غير مفسر أو ألم شديد ثابت لا يخف بالراحة أو عجز عصبي متقدم كسقوط القدم. وافحص المشية وقوة الساق والإحساس والمنعكسات، واسأل عن وظيفة المثانة مباشرة بدل انتظار تطوع المريض، ووثّق النتائج العصبية وفحص علامات الخطر. وللألم الميكانيكي علّم البقاء نشطاً بدل راحة السرير والرفع الآمن وتنظيم الجهد والحرارة أو البرودة حسب التفضيل ومسكناً موصوفاً بانتظام يكفي لمواصلة الحركة. وأعطِ نصيحة عودة واضحة: اطلب مساعدة عاجلة لضعف ساق أو خدر حول منطقة السرج أو أي تغير في تحكم المثانة أو الأمعاء.',
        keyPoints: [
          'Cauda equina: bladder/bowel change, saddle numbness, bilateral weakness',
          'Ask about bladder function directly; document neuro exam',
          'Mechanical pain: stay active, avoid bed rest, pace activity',
          'Give explicit urgent-return advice every time',
        ],
        keyPointsAr: [
          'ذيل الفرس: تغير مثانة/أمعاء وخدر سرجي وضعف ثنائي',
          'اسأل عن وظيفة المثانة مباشرة ووثّق الفحص العصبي',
          'ألم ميكانيكي: ابقَ نشطاً وتجنب راحة السرير ونظّم الجهد',
          'أعطِ نصيحة عودة عاجلة صريحة كل مرة',
        ],
        draft: true,
      },
    ],
  },
  'NV-L06-011': {
    extraSections: [
      {
        title: 'Paracetamol and NSAIDs: ceilings, combinations and kidney risk',
        titleAr: 'الباراسيتامول ومضادات الالتهاب: الحدود والتركيبات وخطر الكلى',
        bodyEn: 'The commonest paracetamol error is duplication: combination cold, flu and pain products already contain it, so check every medicine the patient takes, including over-the-counter ones, against the prescribed total before giving another dose. Respect the maximum daily amount on the prescription and local formulary, reduce and seek advice for low body weight, liver disease, chronic alcohol use or malnutrition, and remember staggered overdose over days can injure the liver as surely as a single large dose. For NSAIDs, assess kidney function, hydration, blood pressure, heart failure, asthma sensitivity, ulcer history and interacting medicines such as anticoagulants, ACE inhibitors and diuretics before administration; give with food where directed and use the lowest effective prescribed dose for the shortest time. Monitor pain relief, urine output, oedema, blood pressure and any black stools, vomiting blood or severe stomach pain. Teach patients to read labels, never exceed the stated maximum, and seek help after any extra doses.',
        bodyAr: 'أشيع خطأ باراسيتامول التكرار: منتجات البرد والإنفلونزا والألم المركبة تحتويه أصلاً، فافحص كل دواء يتناوله المريض بما فيه دون وصفة مقابل المجموع الموصوف قبل إعطاء جرعة أخرى. واحترم الحد اليومي الأقصى في الوصفة والدليل المحلي، وخفّض واطلب مشورة لوزن منخفض أو مرض كبد أو كحول مزمن أو سوء تغذية، وتذكّر أن جرعة زائدة متدرجة عبر أيام قد تؤذي الكبد كجرعة كبيرة واحدة. ولمضادات الالتهاب قيّم وظائف الكلى والترطيب وضغط الدم وفشل القلب وحساسية الربو وتاريخ القرحة والأدوية المتفاعلة كمضادات التخثر ومثبطات ACE والمدرات قبل الإعطاء؛ وأعطِ مع الطعام حيث وُجه واستخدم أقل جرعة موصوفة فعالة لأقصر وقت. وراقب تخفيف الألم والبول والوذمة وضغط الدم وأي براز أسود أو قيء دم أو ألم معدة شديد. وعلّم المرضى قراءة الملصقات وعدم تجاوز الحد المذكور أبداً وطلب المساعدة بعد أي جرعات إضافية.',
        keyPoints: [
          'Check combination products — duplication is the classic paracetamol error',
          'Lower threshold for advice: low weight, liver disease, alcohol, malnutrition',
          'NSAIDs: check kidneys, hydration, ulcer risk, interacting medicines',
          'Teach label reading and never exceeding the stated maximum',
        ],
        keyPointsAr: [
          'افحص المنتجات المركبة — التكرار خطأ الباراسيتامول الكلاسيكي',
          'عتبة مشورة أقل: وزن منخفض ومرض كبد وكحول وسوء تغذية',
          'مضادات الالتهاب: افحص الكلى والترطيب وخطر القرحة والتفاعلات',
          'علّم قراءة الملصق وعدم تجاوز الحد المذكور أبداً',
        ],
        draft: true,
      },
    ],
  },
  'NV-L06-033': {
    extraSections: [
      {
        title: 'Controlled drugs: counts, witnesses and discrepancy response',
        titleAr: 'الأدوية الخاضعة للرقابة: العد والشهود والاستجابة للاختلاف',
        bodyEn: 'Controlled-drug safety rests on an unbroken chain: secure storage, a register that matches physical stock, and two authorised nurses checking together at administration, handover and any waste disposal. At administration, verify patient, prescription, drug, dose, route, expiry and allergy status, witness the dose being given or the waste being destroyed as policy requires, and record administration, effect and remaining balance immediately — never in advance and never from memory at the end of a shift. If the count disagrees with the register, stop, recount with a second nurse, check recent entries and waste records, inform the nurse in charge and follow local policy for pharmacy and management notification; do not adjust the register to make it agree. Keys stay with the authorised nurse in charge and are handed over person to person. Document pain or symptom response after administration, monitor sedation and breathing for opioids, and hand over patches, infusions and due doses explicitly so nothing is duplicated or missed.',
        bodyAr: 'سلامة الأدوية الخاضعة للرقابة تقوم على سلسلة غير منقطعة: تخزين آمن وسجل يطابق المخزون الفعلي وممرضان مخولان يفحصان معاً عند الإعطاء والتسليم وأي إتلاف نفايات. وعند الإعطاء تحقق من المريض والوصفة والدواء والجرعة والطريق والانتهاء والحساسية، واشهد إعطاء الجرعة أو إتلاف النفاية كما تتطلب السياسة، وسجّل الإعطاء والمفعول والرصيد المتبقي فوراً — لا مقدماً أبداً ولا من الذاكرة نهاية الوردية. وإن اختلف العد عن السجل توقف وأعد العد مع ممرض ثانٍ وافحص القيود الحديثة وسجلات النفايات وأبلغ الممرض المسؤول واتبع السياسة المحلية لإشعار الصيدلية والإدارة؛ ولا تعدّل السجل ليطابق. وتبقى المفاتيح مع الممرض المخول المسؤول وتُسلّم شخصاً لشخص. ووثّق استجابة الألم أو العرض بعد الإعطاء وراقب التخدير والتنفس للأفيونات وسلّم اللاصقات والتسريبات والجرعات المستحقة صراحة حتى لا يتكرر شيء أو يُفوّت.',
        keyPoints: [
          'Two authorised nurses: administration, waste, handover counts',
          'Record immediately — never in advance, never from memory',
          'Discrepancy: stop, recount, check entries, escalate; never adjust to fit',
          'Keys hand over person to person; monitor sedation and breathing',
        ],
        keyPointsAr: [
          'ممرضان مخولان: الإعطاء والنفايات وعد التسليم',
          'سجّل فوراً — لا مقدماً ولا من الذاكرة أبداً',
          'اختلاف: توقف وأعد العد وافحص القيود وصعّد؛ لا تعدّل ليطابق',
          'المفاتيح تُسلّم شخصاً لشخص؛ راقب التخدير والتنفس',
        ],
        draft: true,
      },
    ],
  },
  'NV-L08-018': {
    extraSections: [
      {
        title: 'Pleural effusion: breathlessness assessment and drain care',
        titleAr: 'الانصباب الجنبي: تقييم ضيق النفس ورعاية المصرف',
        bodyEn: 'Assess breathlessness as a trend, not a snapshot: respiratory rate, oxygen saturation, ability to speak in sentences, position of comfort, chest expansion and breath sounds, plus fever, chest pain and sputum that suggest infection. Sit the patient upright with arms supported, give oxygen as prescribed to the target range, and escalate for falling saturation, increasing work of breathing, confusion or chest pain. After diagnostic aspiration or chest-drain insertion, monitor observations, drain patency, swinging and bubbling where relevant, drainage volume and character, insertion-site dressing and pain; keep the drainage system below chest level, secured and unkinked, and never clamp or disconnect except as policy and prescription direct. Sudden breathlessness, surgical emphysema, heavy bleeding or a drain that stops draining with worsening symptoms needs urgent review. Teach breathing exercises, supported coughing, mobilisation as able, and to report worsening breathlessness, fever or drain-site leakage. Document assessment, drainage, observations and escalation.',
        bodyAr: 'قيّم ضيق النفس كاتجاه لا لقطة: معدل التنفس وتشبع الأكسجين والقدرة على الكلام بجمل ووضعية الراحة وتمدد الصدر وأصوات التنفس، مع حمى وألم صدر وبلغم تشير لعدوى. وأجلس المريض منتصباً مع دعم الذراعين وأعطِ الأكسجين كما وُصف للنطاق المستهدف وصعّد لتشبع منخفض أو جهد تنفس متزايد أو ارتباك أو ألم صدر. وبعد بزل تشخيصي أو تركيب مصرف صدري راقب الملاحظات وسلامة المصرف والتأرجح والفقاعات حيث يلزم وحجم التصريف وطبيعته وضماد موقع التركيب والألم؛ وأبقِ نظام التصريف أسفل مستوى الصدر مثبتاً وبلا انثناء، ولا تغلق أو تفصل أبداً إلا كما توجه السياسة والوصفة. وضيق نفس مفاجئ أو انتفاخ جراحي أو نزيف غزير أو مصرف توقف مع أعراض متفاقمة يحتاج مراجعة عاجلة. وعلّم تمارين التنفس والسعال المدعوم والحركة حسب القدرة والإبلاغ عن ضيق نفس متفاقم أو حمى أو تسرب موقع المصرف. ووثّق التقييم والتصريف والملاحظات والتصعيد.',
        keyPoints: [
          'Trend breathlessness: rate, saturation, speech, work of breathing',
          'Upright, supported arms, oxygen to prescribed target range',
          'Drain below chest, secured, unkinked; volume and character charted',
          'Sudden breathlessness or stopped drain + worsening = urgent review',
        ],
        keyPointsAr: [
          'اتجاه ضيق النفس: المعدل والتشبع والكلام وجهد التنفس',
          'منتصب وذراعان مدعومتان وأكسجين للنطاق الموصوف',
          'مصرف أسفل الصدر مثبت بلا انثناء؛ الحجم والطبيعة مسجلان',
          'ضيق مفاجئ أو مصرف متوقف + تفاقم = مراجعة عاجلة',
        ],
        draft: true,
      },
    ],
  },
  'NV-L05-029': {
    extraSections: [
      {
        title: 'Bladder scanning and intermittent catheterisation: avoid harm',
        titleAr: 'مسح المثانة والقسطرة المتقطعة: تجنب الضرر',
        bodyEn: 'Scan before you catheterise: a bladder scan distinguishes retention from low urine production and prevents unnecessary catheterisation, which carries infection and trauma risk. Scan with correct positioning and gel, interpret the volume alongside symptoms, palpation, fluid intake, kidney function and time since last void, and repeat after voiding to measure residual when retention is suspected. For intermittent catheterisation, use aseptic technique, adequate lubrication, gentle insertion without force, and stop and seek help for resistance, pain or bleeding; choose the catheter size and schedule from the care plan and document volume drained, urine character and any difficulty. Teach patients who self-catheterise hand hygiene, clean technique as taught locally, complete bladder emptying, adequate fluid intake unless restricted, and to seek help for fever, flank pain, blood in urine, inability to pass the catheter or recurrent retention. Review regularly whether catheterisation is still needed and whether a trial without catheter is appropriate with the medical team.',
        bodyAr: 'امسح قبل أن تقسطر: مسح المثانة يفرق الاحتباس عن إنتاج بول منخفض ويمنع قسطرة غير لازمة تحمل خطر عدوى ورضح. وامسح بوضعية وجل صحيحين وفسّر الحجم مع الأعراض والجس ومدخلات السوائل ووظائف الكلى والوقت منذ آخر تبول، وأعد بعد التبول لقياس المتبقي عند اشتباه الاحتباس. وللقسطرة المتقطعة استخدم تقنية معقمة وتزليقاً كافياً وإدخالاً لطيفاً دون قوة، وتوقف واطلب مساعدة عند مقاومة أو ألم أو نزيف؛ واختر مقاس القسطرة والجدول من خطة الرعاية ووثّق الحجم المصرف وطبيعة البول وأي صعوبة. وعلّم من يقسطر نفسه نظافة اليدين والتقنية النظيفة كما تُدرّس محلياً وإفراغ المثانة الكامل ومدخلات سوائل كافية ما لم تُقيّد وطلب المساعدة عند حمى أو ألم خاصرة أو دم في البول أو عجز تمرير القسطرة أو احتباس متكرر. وراجع بانتظام هل ما زالت القسطرة لازمة وهل تجربة دون قسطرة مناسبة مع الفريق الطبي.',
        keyPoints: [
          'Scan first: retention versus low production changes the action',
          'Aseptic, lubricated, gentle — never force against resistance',
          'Document volume, character, difficulty; review continued need',
          'Teach self-catheterisation hygiene and red-flag return advice',
        ],
        keyPointsAr: [
          'امسح أولاً: الاحتباس مقابل إنتاج منخفض يغير الإجراء',
          'معقم ومزلّق ولطيف — لا قوة ضد مقاومة أبداً',
          'وثّق الحجم والطبيعة والصعوبة وراجع استمرار الحاجة',
          'علّم نظافة القسطرة الذاتية ونصائح علامات الخطر',
        ],
        draft: true,
      },
    ],
  },
  'NV-L10-033': {
    extraSections: [
      {
        title: 'Neonatal sepsis: subtle signs, fast escalation',
        titleAr: 'إنتان حديثي الولادة: علامات خفية وتصعيد سريع',
        bodyEn: 'Newborn sepsis rarely announces itself clearly: poor feeding, lethargy or irritability, temperature instability (fever or low temperature), fast or laboured breathing, apnoea, pale or mottled colour, poor perfusion and low blood glucose can each be the first sign. Any baby who is “not right” in the first days of life, especially after prolonged rupture of membranes, maternal fever or infection, prematurity or low birth weight, needs urgent senior and neonatal review rather than watchful waiting. Keep the baby warm, monitor temperature, breathing, heart rate, saturation and glucose as directed, support feeding only as the neonatal team advises, and prepare for blood cultures, laboratory tests, lumbar puncture and prescribed antibiotics without delaying escalation to complete paperwork. Practise strict hand hygiene and aseptic technique for every line and procedure, and keep parents informed with clear, honest updates. Document observations, feeding, risk factors, times of escalation, investigations and treatment so delays are visible and auditable.',
        bodyAr: 'إنتان حديثي الولادة نادراً ما يعلن نفسه بوضوح: رضاعة ضعيفة أو خمول أو عصبية أو عدم استقرار حرارة (حمى أو حرارة منخفضة) أو تنفس سريع أو مجهد أو انقطاع نفس أو لون شاحب أو مرقش أو تروية ضعيفة أو سكر دم منخفض قد تكون كل منها العلامة الأولى. وأي طفل «ليس على ما يرام» في الأيام الأولى، خاصة بعد تمزق أغشية مطول أو حمى أم أو عدوى أو خداج أو وزن ولادة منخفض، يحتاج مراجعة أقدم وحديثي ولادة عاجلة بدل انتظار مراقب. وأبقِ الطفل دافئاً وراقب الحرارة والتنفس والنبض والتشبع والسكر كما وُجه وادعم التغذية فقط كما ينصح فريق حديثي الولادة وهيّئ لمزارع دم وفحوص مخبرية وبزل قطني ومضادات موصوفة دون تأخير التصعيد لإكمال أوراق. ومارس نظافة يدين صارمة وتقنية معقمة لكل خط وإجراء وأبقِ الوالدين على علم بتحديثات واضحة صادقة. ووثّق الملاحظات والتغذية وعوامل الخطر وأوقات التصعيد والفحوص والعلاج لتظهر التأخيرات وقابليتها للتدقيق.',
        keyPoints: [
          'Subtle first signs: poor feeding, lethargy, temperature instability',
          '“Not right” newborn + risk factors = urgent neonatal review',
          'Warmth, monitoring, glucose; prepare cultures and prescribed antibiotics',
          'Strict hand hygiene; document escalation times',
        ],
        keyPointsAr: [
          'علامات أولى خفية: رضاعة ضعيفة وخمول وعدم استقرار حرارة',
          'حديث ولادة «ليس على ما يرام» + عوامل خطر = مراجعة عاجلة',
          'دفء ومراقبة وسكر؛ هيّئ مزارع ومضادات موصوفة',
          'نظافة يدين صارمة وتوثيق أوقات التصعيد',
        ],
        draft: true,
      },
    ],
  },
};
