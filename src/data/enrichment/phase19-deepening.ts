// Phase 19 deepening: the 12 shortest lessons in the whole catalog
// (369-374 English words of section body after Phase 15, measured
// across all 751 openable lessons) each gain one further section —
// assessment pearls, red flags, patient teaching and documentation.
// English first, Arabic underneath. Study material awaiting human
// clinical review — every section is draft. No invented doses,
// statistics or guideline thresholds; no question or answer is
// touched. Integration: merge PHASE19_DEEPENING into the enrichment
// overlay in index.ts, appending extraSections to each lesson.
import type { EnrichmentMap } from './types';

export const PHASE19_DEEPENING: EnrichmentMap = {
  'NV-L10-003': {
    extraSections: [
      {
        title: 'Painful or absent periods: history, red flags and reassurance',
        titleAr: 'الدورات المؤلمة أو الغائبة: التاريخ وعلامات الخطر والطمأنة',
        bodyEn: 'Separate primary dysmenorrhoea — cramping pain with periods from early adolescence, no pelvic disease — from secondary pain that starts later, worsens, or comes with pain during intercourse, abnormal bleeding, discharge or infertility, which needs investigation for causes such as endometriosis, fibroids or pelvic infection. Ask when pain starts relative to bleeding, how long it lasts, what relieves it, and how much school or work is missed, because functional impact guides treatment more than pain scores alone. For amenorrhoea, always consider pregnancy first, then weight change, excessive exercise, stress, thyroid or prolactin problems, polycystic ovary syndrome and medicines. Escalate for severe one-sided pain, fever, fainting, very heavy bleeding, or a positive pregnancy test with pain or bleeding. Teach heat, regular exercise and prescribed pain relief taken early rather than after pain peaks, keep a symptom diary, and document cycle dates, pain pattern and impact so change over time is visible.',
        bodyAr: 'فرّق بين عسر الطمث الأولي — ألم تشنجي مع الدورات منذ المراهقة المبكرة دون مرض حوضي — والألم الثانوي الذي يبدأ لاحقاً أو يتفاقم أو يصاحبه ألم أثناء الجماع أو نزيف غير طبيعي أو إفرازات أو عقم، ويحتاج تحقيقاً لأسباب كالانتباذ البطاني الرحمي أو الأورام الليفية أو عدوى الحوض. واسأل متى يبدأ الألم بالنسبة للنزيف وكم يدوم وما يخففه وكم يفوت من المدرسة أو العمل، لأن الأثر الوظيفي يوجه العلاج أكثر من درجات الألم وحدها. وفي انقطاع الطمث فكّر في الحمل أولاً دائماً، ثم تغير الوزن والمجهود المفرط والضغط ومشاكل الدرقية أو البرولاكتين ومتلازمة تكيس المبايض والأدوية. وصعّد عند ألم شديد أحادي الجانب أو حمى أو إغماء أو نزيف غزير جداً أو اختبار حمل إيجابي مع ألم أو نزيف. وعلّم الحرارة والمجهود المنتظم ومسكن الألم الموصوف مبكراً لا بعد ذروة الألم، والاحتفاظ بمذكرة أعراض، ووثّق تواريخ الدورة ونمط الألم وأثره ليظهر التغير مع الوقت.',
        keyPoints: [
          'Primary dysmenorrhoea starts early; later, worsening pain needs investigation',
          'In amenorrhoea consider pregnancy first, then weight, exercise, thyroid, prolactin, PCOS',
          'Red flags: severe one-sided pain, fever, fainting, very heavy bleeding',
          'Heat, exercise, early prescribed pain relief and a symptom diary help',
        ],
        keyPointsAr: [
          'عسر الطمث الأولي يبدأ مبكراً؛ الألم اللاحق المتفاقم يحتاج تحقيقاً',
          'في انقطاع الطمث فكّر في الحمل أولاً، ثم الوزن والمجهود والدرقية والبرولاكتين وتكيس المبايض',
          'علامات الخطر: ألم شديد أحادي الجانب، حمى، إغماء، نزيف غزير جداً',
          'الحرارة والمجهود ومسكن الألم الموصوف مبكراً ومذكرة الأعراض تساعد',
        ],
        draft: true,
      },
    ],
  },
  'NV-L05-044': {
    extraSections: [
      {
        title: 'Fundamentals synthesis: one safe routine for every patient',
        titleAr: 'توليف الأساسيات: روتين آمن واحد لكل مريض',
        bodyEn: 'Fundamentals become safe practice when they run as one routine rather than separate skills: introduce yourself and confirm identity, clean your hands, assess airway, breathing, circulation, consciousness and pain, check the environment for falls and pressure risks, and only then start the planned task. Before any procedure ask what could harm this patient today — allergy, infection risk, fragile skin, confusion, a medicine that changes bleeding or blood pressure — and build the precaution into the plan. During care keep explaining, protect privacy and dignity, and watch the patient rather than only the task; new breathlessness, pallor, sweating, agitation or silence are assessment findings, not interruptions. Afterwards reassess, make the patient safe and comfortable, clean and store equipment, clean your hands again, and document what you found, what you did and how the patient responded. For examinations, practise this sequence aloud until it is automatic: assess, plan, act, reassess, document, hand over.',
        bodyAr: 'تصبح الأساسيات ممارسة آمنة حين تعمل كروتين واحد لا مهارات منفصلة: عرّف بنفسك وأكّد الهوية، نظّف يديك، قيّم مجرى الهواء والتنفس والدورة والوعي والألم، افحص البيئة لمخاطر السقوط والضغط، وعندها فقط ابدأ المهمة المخططة. وقبل أي إجراء اسأل ما الذي قد يضر هذا المريض اليوم — حساسية، خطر عدوى، جلد هش، ارتباك، دواء يغير النزيف أو ضغط الدم — وابنِ الاحتياط في الخطة. وأثناء الرعاية واصل الشرح واحمِ الخصوصية والكرامة وراقب المريض لا المهمة فقط؛ ضيق نفس جديد أو شحوب أو تعرق أو هياج أو صمت هي نتائج تقييم لا مقاطعات. وبعدها أعد التقييم واجعل المريض آمناً ومرتاحاً ونظّف المعدات وخزّنها ونظّف يديك مجدداً ووثّق ما وجدت وما فعلت وكيف استجاب المريض. وللامتحانات تدرّب على هذا التسلسل بصوت عالٍ حتى يصبح تلقائياً: قيّم، خطط، نفّذ، أعد التقييم، وثّق، سلّم.',
        keyPoints: [
          'One routine: identity, hand hygiene, ABCDE, environment, then the task',
          'Ask what could harm this patient today before every procedure',
          'New breathlessness, pallor, sweating or agitation are findings, not interruptions',
          'Assess, plan, act, reassess, document, hand over — practise aloud',
        ],
        keyPointsAr: [
          'روتين واحد: الهوية، نظافة اليدين، ABCDE، البيئة، ثم المهمة',
          'اسأل ما الذي قد يضر هذا المريض اليوم قبل كل إجراء',
          'ضيق نفس أو شحوب أو تعرق أو هياج جديد نتائج لا مقاطعات',
          'قيّم، خطط، نفّذ، أعد التقييم، وثّق، سلّم — تدرّب بصوت عالٍ',
        ],
        draft: true,
      },
    ],
  },
  'NV-L05-019': {
    extraSections: [
      {
        title: 'Choosing a position: match it to the problem and reassess',
        titleAr: 'اختيار الوضعية: طابقها مع المشكلة وأعد التقييم',
        bodyEn: 'Positioning is a treatment, so prescribe it like one: name the problem, choose the position, set a time to review, and record the response. Sit breathless patients upright with arms supported so accessory muscles can work and the diaphragm can descend; patients with one-sided lung disease may oxygenate better with the healthier lung down, but confirm with saturation and comfort rather than habit. For secretion drainage, gravity assists only when the affected segment is uppermost, and head-down positions are unsafe with raised intracranial pressure, recent eye or head surgery, severe reflux or breathlessness — check before you tilt. Protect skin and joints in every position: heels floated, knees and elbows padded, tubes and drains free of kinks and traction, call bell in reach. Reassess breathing rate, saturation, pain and skin after each change, and stop and escalate if saturation falls, pain sharpens or the patient becomes distressed. Document position, duration and response so the next nurse can repeat what worked.',
        bodyAr: 'الوضعية علاج، فاصفها كعلاج: سمِّ المشكلة واختر الوضعية وحدد وقتاً للمراجعة وسجّل الاستجابة. أجلس مرضى ضيق النفس منتصبين مع دعم الذراعين لتعمل العضلات المساعدة وينزل الحجاب الحاجز؛ ومرضى مرض رئة أحادي الجانب قد تتحسن أكسجتهم والرئة الأصح أسفل، لكن أكّد بالتشبع والراحة لا بالعادة. ولتصريف الإفرازات تساعد الجاذبية فقط حين يكون الجزء المصاب في الأعلى، وأوضاع الرأس لأسفل غير آمنة مع ارتفاع الضغط داخل الجمجمة أو جراحة عين أو رأس حديثة أو ارتجاع شديد أو ضيق نفس — افحص قبل الإمالة. واحمِ الجلد والمفاصل في كل وضعية: كعبان مرفوعان، ركب ومرفقان مبطنة، أنابيب ومصارف بلا انثناء أو شد، وجرس النداء في المتناول. وأعد تقييم معدل التنفس والتشبع والألم والجلد بعد كل تغيير، وتوقف وصعّد إن انخفض التشبع أو اشتد الألم أو اضطرب المريض. ووثّق الوضعية والمدة والاستجابة ليكرر الممرض التالي ما نجح.',
        keyPoints: [
          'Prescribe position like treatment: problem, position, review time, response',
          'Upright with supported arms eases breathlessness; confirm with saturation',
          'Head-down drainage is unsafe with raised intracranial pressure or severe reflux',
          'Protect skin, joints, tubes and drains in every position; reassess after',
        ],
        keyPointsAr: [
          'اصف الوضعية كعلاج: المشكلة، الوضعية، وقت المراجعة، الاستجابة',
          'الجلوس منتصباً مع دعم الذراعين يخفف ضيق النفس؛ أكّد بالتشبع',
          'التصريف بالرأس لأسفل غير آمن مع ارتفاع الضغط داخل الجمجمة أو ارتجاع شديد',
          'احمِ الجلد والمفاصل والأنابيب والمصارف في كل وضعية؛ وأعد التقييم بعدها',
        ],
        draft: true,
      },
    ],
  },
  'NV-L08-003': {
    extraSections: [
      {
        title: 'NSTEMI and unstable angina: the quieter heart attack still kills',
        titleAr: 'احتشاء دون ارتفاع ST والذبحة غير المستقرة: الجلطة الأهدأ ما زالت تقتل',
        bodyEn: 'Without ST elevation the ECG may look deceptively calm, so the history and troponin trend carry the diagnosis: chest pain at rest, pain that is new, worsening or triggered by less exertion than usual, or pain with breathlessness, sweating, nausea or palpitations is unstable until proven otherwise. Keep the patient rested and monitored, obtain the ECG promptly and repeat it if pain recurs or changes, secure intravenous access, take bloods as prescribed, and give prescribed antiplatelet, anticoagulant and pain-relief medicines only after allergy and bleeding-risk checks. Watch for the complications that change urgency: ongoing pain, arrhythmia, falling blood pressure, crackles or falling saturation suggesting heart failure. Escalate with SBAR — pain story, ECG findings, troponin trend, vital signs, medicines given and response. Teach the patient that this is still a heart attack risk needing admission and possible angiography, not a false alarm, and document pain episodes with times, triggers and what relieved them.',
        bodyAr: 'دون ارتفاع ST قد يبدو تخطيط القلب هادئاً بخداع، لذا يحمل التاريخ واتجاه التروبونين التشخيص: ألم صدر عند الراحة، أو ألم جديد أو متفاقم أو يثار بمجهود أقل من المعتاد، أو ألم مع ضيق نفس أو تعرق أو غثيان أو خفقان هو غير مستقر حتى يثبت العكس. أبقِ المريض مرتاحاً ومراقباً، واحصل على التخطيط بسرعة وكرره إن عاد الألم أو تغير، وأمّن وصولاً وريدياً، وخذ الدم كما وُصف، وأعطِ مضادات الصفائح ومضادات التخثر ومسكنات الألم الموصوفة فقط بعد فحص الحساسية وخطر النزيف. وراقب المضاعفات التي تغير الإلحاح: ألم مستمر، اضطراب نظم، انخفاض ضغط، خرخرة أو انخفاض تشبع يوحي بفشل قلب. وصعّد بـ SBAR — قصة الألم ونتائج التخطيط واتجاه التروبونين والعلامات الحيوية والأدوية المعطاة والاستجابة. وعلّم المريض أن هذا ما زال خطر جلطة يحتاج دخولاً وربما قسطرة، لا إنذاراً كاذباً، ووثّق نوبات الألم بالأوقات والمحفزات وما خففها.',
        keyPoints: [
          'A calm ECG does not exclude NSTEMI; history and troponin trend decide',
          'Pain at rest, new, worsening or with less exertion is unstable until proven otherwise',
          'Rest, monitor, prompt and repeat ECG, IV access, allergy and bleeding checks first',
          'Escalate ongoing pain, arrhythmia, hypotension or heart-failure signs with SBAR',
        ],
        keyPointsAr: [
          'تخطيط هادئ لا ينفي الاحتشاء دون ارتفاع ST؛ التاريخ واتجاه التروبونين يقرران',
          'ألم عند الراحة أو جديد أو متفاقم أو بمجهود أقل غير مستقر حتى يثبت العكس',
          'راحة ومراقبة وتخطيط سريع ومتكرر ووصول وريدي وفحص حساسية ونزيف أولاً',
          'صعّد الألم المستمر أو اضطراب النظم أو انخفاض الضغط أو علامات فشل القلب بـ SBAR',
        ],
        draft: true,
      },
    ],
  },
  'NV-L08-031': {
    extraSections: [
      {
        title: 'Living with CKD: protect the kidneys that remain',
        titleAr: 'العيش مع مرض الكلى المزمن: احمِ ما تبقى من الكلى',
        bodyEn: 'Chronic kidney disease care is mostly protection: blood pressure and diabetes control as prescribed, medicines reviewed for kidney safety, and every new drug — especially anti-inflammatory painkillers, some antibiotics and contrast dye — checked before it is given. Teach patients to report falling urine output, swelling, breathlessness, nausea, itching, unusual tiredness or confusion, because these can signal fluid overload, potassium or waste-product problems. Monitor weight, fluid balance, blood pressure and blood results as trends, not single numbers, and ask about appetite, sleep, mood and sexual health, which patients rarely volunteer. Diet advice must come from the renal team or dietitian — salt, potassium, phosphate and fluid needs differ by stage and dialysis status, so never give generic restrictions. Prepare patients honestly for possible dialysis or transplant assessment without promising either, support vaccination and cardiovascular risk reduction as prescribed, and document medicines reconciliation carefully at every transition, where kidney harm most often happens.',
        bodyAr: 'رعاية مرض الكلى المزمن حماية في معظمها: ضبط ضغط الدم والسكري كما وُصف، ومراجعة الأدوية لسلامة الكلى، وفحص كل دواء جديد — خاصة مسكنات الالتهاب وبعض المضادات وصبغة التباين — قبل إعطائه. وعلّم المرضى الإبلاغ عن انخفاض البول أو التورم أو ضيق النفس أو الغثيان أو الحكة أو تعب غير معتاد أو ارتباك، لأنها قد تشير لحمل سوائل زائد أو مشاكل بوتاسيوم أو فضلات. وراقب الوزن وتوازن السوائل وضغط الدم ونتائج الدم كاتجاهات لا أرقام مفردة، واسأل عن الشهية والنوم والمزاج والصحة الجنسية، التي نادراً ما يذكرها المرضى تلقائياً. ونصيحة الغذاء يجب أن تأتي من فريق الكلى أو أخصائي التغذية — احتياجات الملح والبوتاسيوم والفوسفات والسوائل تختلف بالمرحلة وحالة الغسيل، فلا تعطِ قيوداً عامة أبداً. وهيئ المرضى بصدق لاحتمال الغسيل أو تقييم الزرع دون وعد بأيٍّ منهما، وادعم التطعيم وتقليل خطر القلب كما وُصف، ووثّق مطابقة الأدوية بعناية عند كل انتقال، حيث يحدث ضرر الكلى غالباً.',
        keyPoints: [
          'Protect remaining kidney function: pressure, diabetes, medicine safety',
          'Check anti-inflammatories, some antibiotics and contrast before giving',
          'Report falling urine, swelling, breathlessness, nausea, itching, confusion',
          'Diet restrictions come from the renal team, never generic advice',
        ],
        keyPointsAr: [
          'احمِ وظيفة الكلى المتبقية: الضغط والسكري وسلامة الأدوية',
          'افحص مضادات الالتهاب وبعض المضادات والصبغة قبل الإعطاء',
          'أبلغ عن انخفاض البول والتورم وضيق النفس والغثيان والحكة والارتباك',
          'قيود الغذاء تأتي من فريق الكلى، لا نصيحة عامة أبداً',
        ],
        draft: true,
      },
    ],
  },
  'NV-L10-011': {
    extraSections: [
      {
        title: 'Hypertension in pregnancy: watch for pre-eclampsia, not just numbers',
        titleAr: 'ارتفاع الضغط في الحمل: راقب ما قبل تسمم الحمل لا الأرقام فقط',
        bodyEn: 'Distinguish chronic hypertension, present before pregnancy or early in it, from gestational hypertension arising later, because the surveillance and delivery planning differ — but in both, the danger to hunt is pre-eclampsia. At every contact ask about headache that does not settle, visual changes such as blurring or flashing lights, pain under the right ribs, sudden swelling of face or hands, reduced urine, and reduced fetal movements, and check blood pressure with correct cuff size and technique, urine protein and fetal wellbeing as local protocol directs. Teach the woman exactly which symptoms mean come in now, day or night, rather than waiting for the next appointment, and confirm she knows how to contact the maternity unit. Give prescribed antihypertensive medicines on time, never advise extra doses for a high home reading without clinical direction, and document readings with symptoms, gestation and fetal movements. Escalate urgently for severe headache, visual disturbance, epigastric pain, breathlessness, seizures or reduced fetal movements.',
        bodyAr: 'فرّق بين ارتفاع الضغط المزمن، الموجود قبل الحمل أو مبكراً فيه، وارتفاع ضغط الحمل الناشئ لاحقاً، لأن المراقبة وتخطيط الولادة يختلفان — لكن في كليهما الخطر المطلوب صيده هو ما قبل تسمم الحمل. وعند كل تواصل اسأل عن صداع لا يهدأ أو تغيرات بصر كالتشوش أو أضواء وامضة أو ألم تحت الأضلاع اليمنى أو تورم مفاجئ في الوجه أو اليدين أو انخفاض البول أو انخفاض حركات الجنين، وافحص ضغط الدم بمقاس كفة وتقنية صحيحين وبروتين البول وسلامة الجنين كما يوجه البروتوكول المحلي. وعلّم المرأة بالضبط أي الأعراض تعني الحضور الآن ليلاً أو نهاراً بدل انتظار الموعد التالي، وأكّد أنها تعرف كيف تتصل بوحدة الولادة. وأعطِ أدوية خفض الضغط الموصوفة في وقتها، ولا تنصح بجرعات إضافية لقراءة منزلية عالية دون توجيه سريري أبداً، ووثّق القراءات مع الأعراض وعمر الحمل وحركات الجنين. وصعّد عاجلاً عند صداع شديد أو اضطراب بصر أو ألم شرسوفي أو ضيق نفس أو تشنجات أو انخفاض حركات الجنين.',
        keyPoints: [
          'Chronic and gestational hypertension differ, but hunt pre-eclampsia in both',
          'Ask headache, vision, right-rib pain, sudden swelling, urine, fetal movements',
          'Teach which symptoms mean come in now, and how to contact the unit',
          'Never advise extra antihypertensive doses without clinical direction',
        ],
        keyPointsAr: [
          'ارتفاع الضغط المزمن والحمل يختلفان، لكن اصطد ما قبل تسمم الحمل في كليهما',
          'اسأل عن الصداع والبصر وألم الأضلاع اليمنى والتورم المفاجئ والبول وحركات الجنين',
          'علّم أي الأعراض تعني الحضور الآن وكيف تتصل بالوحدة',
          'لا تنصح بجرعات إضافية لخفض الضغط دون توجيه سريري أبداً',
        ],
        draft: true,
      },
    ],
  },
  'NV-L05-009': {
    extraSections: [
      {
        title: 'Sleep in hospital: small protections, real recovery',
        titleAr: 'النوم في المستشفى: حمايات صغيرة وتعافٍ حقيقي',
        bodyEn: 'Hospital sleep is broken by noise, light, pain, anxiety, unfamiliar beds and necessary observations, yet sleep is when healing, immune function and emotional coping recover. Cluster night care where safe — observations, medicines, toileting and repositioning together — so the patient gets longer unbroken stretches, and question routine night checks that no longer change decisions, escalating the conversation rather than silently skipping them. Before sleep, treat pain and nausea, offer the toilet, adjust pillows and bedding, dim lights, reduce corridor noise, offer earplugs or an eye mask, and agree how the patient can call without fear of bothering staff. Ask about home sleep habits, snoring or apnoea, caffeine, and medicines that disturb sleep, and be cautious with sedatives, which raise falls and confusion risk especially in older patients. Document sleep quality and daytime drowsiness, because new excessive sleepiness can signal infection, low oxygen or medicine effects rather than laziness.',
        bodyAr: 'نوم المستشفى يقطعه الضجيج والضوء والألم والقلق وأسرّة غير مألوفة وملاحظات ضرورية، ومع ذلك النوم وقت تعافي الشفاء ووظيفة المناعة والتكيف العاطفي. وجمّع رعاية الليل حيث آمن — الملاحظات والأدوية والمرحاض وتغيير الوضعية معاً — ليحصل المريض على فترات أطول دون انقطاع، وتساءل عن فحوص ليل روتينية لم تعد تغير القرارات، مصعّداً الحوار بدل تخطيها بصمت. وقبل النوم عالج الألم والغثيان واعرض المرحاض واضبط الوسائد والفراش وخفف الأضواء وقلل ضجيج الممر واعرض سدادات أذن أو قناع عين واتفق كيف ينادي المريض دون خوف من إزعاج الطاقم. واسأل عن عادات نوم البيت والشخير أو انقطاع النفس والكافيين والأدوية التي تزعج النوم، وكن حذراً مع المهدئات التي ترفع خطر السقوط والارتباك خاصة في كبار السن. ووثّق جودة النوم ونعاس النهار، لأن نعاساً مفرطاً جديداً قد يشير لعدوى أو أكسجين منخفض أو آثار أدوية لا كسلاً.',
        keyPoints: [
          'Cluster night care so patients get longer unbroken sleep',
          'Treat pain and nausea, offer toilet, dim lights, reduce noise before sleep',
          'Ask home habits, apnoea, caffeine and sleep-disturbing medicines',
          'Sedatives raise falls and confusion risk; new sleepiness is a finding',
        ],
        keyPointsAr: [
          'جمّع رعاية الليل ليحصل المرضى على نوم أطول دون انقطاع',
          'عالج الألم والغثيان واعرض المرحاض وخفف الأضواء وقلل الضجيج قبل النوم',
          'اسأل عن عادات البيت وانقطاع النفس والكافيين والأدوية المزعجة للنوم',
          'المهدئات ترفع خطر السقوط والارتباك؛ النعاس الجديد نتيجة تقييم',
        ],
        draft: true,
      },
    ],
  },
  'NV-L06-041': {
    extraSections: [
      {
        title: 'Pharmacology synthesis: five questions before every medicine',
        titleAr: 'توليف علم الأدوية: خمسة أسئلة قبل كل دواء',
        bodyEn: 'Safe medicine practice compresses into five questions asked every time. One: is this the right patient, drug, dose, route and time, checked against the prescription and allergy record, not memory? Two: why is this patient receiving it, and does that indication still hold today? Three: what must I check first — pulse, blood pressure, glucose, kidney function, pain score, last dose, interacting medicines? Four: what harm could it cause in this patient, and what will I watch for, from sedation and falls to bleeding, allergy and organ injury? Five: how will I know it worked, when will I reassess, and what will I document and hand over? Apply the same five to unfamiliar medicines by looking them up before giving, never after, and to discharge teaching by turning them into patient language: what it is for, how to take it, what to expect, what to report, and what never to combine it with. When any answer is unclear, pause and ask — that pause is the skill.',
        bodyAr: 'ممارسة الدواء الآمنة تنضغط في خمسة أسئلة تُسأل كل مرة. واحد: هل هذا المريض والدواء والجرعة والطريق والوقت الصحيح، مفحوصاً مقابل الوصفة وسجل الحساسية لا الذاكرة؟ اثنان: لماذا يتلقى هذا المريض هذا الدواء، وهل ما زال ذلك الداعي قائماً اليوم؟ ثلاثة: ما الذي يجب فحصه أولاً — النبض وضغط الدم والسكر ووظيفة الكلى ودرجة الألم وآخر جرعة والأدوية المتفاعلة؟ أربعة: ما الضرر الذي قد يسببه في هذا المريض، وما الذي سأراقبه، من التهدئة والسقوط إلى النزيف والحساسية وضرر الأعضاء؟ خمسة: كيف سأعرف أنه نجح، ومتى سأعيد التقييم، وما الذي سأوثقه وأسلّمه؟ وطبّق الخمسة نفسها على أدوية غير مألوفة بالبحث عنها قبل الإعطاء لا بعده أبداً، وعلى تعليم الخروج بتحويلها للغة المريض: ما الغرض منه وكيف يُتناول وما المتوقع وما يُبلغ عنه وما لا يُجمع معه أبداً. وحين أي إجابة غير واضحة توقف واسأل — ذلك التوقف هو المهارة.',
        keyPoints: [
          'Right patient, drug, dose, route, time — checked, not remembered',
          'Why this drug, why today, and what must be checked first?',
          'Name the harm you will watch for before you give it',
          'Decide how you will know it worked, then document and hand over',
        ],
        keyPointsAr: [
          'المريض والدواء والجرعة والطريق والوقت الصحيح — مفحوصاً لا متذكراً',
          'لماذا هذا الدواء ولماذا اليوم وما الذي يجب فحصه أولاً؟',
          'سمِّ الضرر الذي ستراقبه قبل أن تعطيه',
          'قرر كيف ستعرف أنه نجح، ثم وثّق وسلّم',
        ],
        draft: true,
      },
    ],
  },
  'NV-L10-032': {
    extraSections: [
      {
        title: 'Newborn hypoglycaemia: feed early, watch the at-risk baby',
        titleAr: 'هبوط سكر حديثي الولادة: أطعم مبكراً وراقب الطفل المعرض للخطر',
        bodyEn: 'Newborns at higher risk include babies of mothers with diabetes, preterm or small-for-gestation babies, large babies, and those who are cold, unwell or feeding poorly, because their glucose stores and feeding are both fragile. Prevention is warmth, early and frequent feeding support, and glucose monitoring exactly as local protocol directs for at-risk babies — thresholds and treatment steps belong to that protocol, not memory. Watch for jitteriness, poor feeding, lethargy, weak cry, low temperature, breathing pauses or seizures, remembering that signs are non-specific and a quiet baby who will not feed is a finding, not a good baby. Support the mother with positioning, attachment and expressing colostrum, document every feed and reading with times, and escalate promptly for repeated low readings, poor feeding, temperature instability or any seizure-like activity. Teach parents why monitoring happens, how feeding protects the baby, and which changes should bring them back after discharge.',
        bodyAr: 'حديثو الولادة الأعلى خطراً يشملون أطفال أمهات مصابات بالسكري والخدج أو صغار الحجم لعمر الحمل والأطفال الكبار ومن هم باردون أو مرضى أو يرضعون ضعيفاً، لأن مخزون سكرهم ورضاعتهم هشّان معاً. والوقاية هي الدفء ودعم رضاعة مبكرة ومتكررة ومراقبة سكر كما يوجه البروتوكول المحلي بالضبط للأطفال المعرضين للخطر — العتبات وخطوات العلاج تنتمي لذلك البروتوكول لا الذاكرة. وراقب الارتعاش وضعف الرضاعة والخمول وبكاءً ضعيفاً وانخفاض حرارة وتوقفات تنفس أو تشنجات، متذكراً أن العلامات غير نوعية وأن طفلاً هادئاً لا يرضع نتيجة تقييم لا طفل جيد. وادعم الأم في الوضعية والالتصاق وعصر اللبأ، ووثّق كل رضعة وقراءة بالأوقات، وصعّد بسرعة عند قراءات منخفضة متكررة أو رضاعة ضعيفة أو عدم استقرار حرارة أو أي نشاط يشبه التشنج. وعلّم الوالدين لماذا تحدث المراقبة وكيف تحمي الرضاعة الطفل وأي التغيرات تعيدهم بعد الخروج.',
        keyPoints: [
          'At risk: maternal diabetes, preterm, small or large babies, cold or unwell',
          'Warmth, early frequent feeding and protocol glucose monitoring prevent harm',
          'Jitteriness, poor feeding, lethargy or weak cry are non-specific warnings',
          'Document feeds and readings with times; escalate repeated lows or seizures',
        ],
        keyPointsAr: [
          'معرضون للخطر: سكري الأم، الخداج، صغار أو كبار الحجم، البارد أو المريض',
          'الدفء والرضاعة المبكرة المتكررة ومراقبة السكر حسب البروتوكول تمنع الضرر',
          'الارتعاش وضعف الرضاعة والخمول والبكاء الضعيف تحذيرات غير نوعية',
          'وثّق الرضعات والقراءات بالأوقات؛ صعّد الانخفاضات المتكررة أو التشنجات',
        ],
        draft: true,
      },
    ],
  },
  'NV-L01-002': {
    extraSections: [
      {
        title: 'Nightingale today: environment, observation and evidence',
        titleAr: 'نايتنجيل اليوم: البيئة والملاحظة والدليل',
        bodyEn: 'Florence Nightingale matters now not as a statue with a lamp but as the founder of three habits modern nursing still runs on. First, environment is treatment: clean air, light, warmth, quiet, clean water, drainage and cleanliness changed survival in the Crimea, and today the same logic drives infection prevention, ventilation, noise reduction and safe ward design. Second, observation is data: she counted deaths, compared wards and seasons, and turned numbers into arguments that forced reform — the direct ancestor of audit, incident reporting and quality dashboards. Third, nursing is educated practice: her training school insisted nurses learn systematically and be accountable for standards, the root of registration and professional codes. When you wash hands before contact, chart a trend instead of a single value, question a noisy night ward, or collect data to prove a change worked, you are practising her method. Teach students to cite her for evidence and environment, not only compassion.',
        bodyAr: 'فلورنس نايتنجيل مهمة الآن لا كتمثال يحمل مصباحاً بل كمؤسسة ثلاث عادات ما زال التمريض الحديث يعمل بها. أولاً البيئة علاج: الهواء النظيف والضوء والدفء والهدوء والماء النظيف والصرف والنظافة غيّرت البقاء في القرم، واليوم المنطق نفسه يقود منع العدوى والتهوية وتقليل الضجيج وتصميم عنابر آمنة. ثانياً الملاحظة بيانات: عدّت الوفيات وقارنت العنابر والفصول وحولت الأرقام لحجج فرضت الإصلاح — السلف المباشر للتدقيق والإبلاغ عن الحوادث ولوحات الجودة. ثالثاً التمريض ممارسة متعلمة: أصرت مدرسة تدريبها على أن يتعلم الممرضون منهجياً ويكونوا مسؤولين عن المعايير، جذر التسجيل والمدونات المهنية. وحين تغسل يديك قبل التلامس أو ترسم اتجاهاً بدل قيمة مفردة أو تتساءل عن عنبر ليلي صاخب أو تجمع بيانات لتثبت نجاح تغيير، فأنت تمارس طريقتها. وعلّم الطلاب الاستشهاد بها للدليل والبيئة لا التعاطف فقط.',
        keyPoints: [
          'Environment is treatment: air, light, warmth, quiet, cleanliness',
          'Observation is data: counting and comparing forced reform',
          'Nursing is educated, accountable practice — root of registration',
          'Hand hygiene, trends, audit and ward design are her living method',
        ],
        keyPointsAr: [
          'البيئة علاج: الهواء والضوء والدفء والهدوء والنظافة',
          'الملاحظة بيانات: العد والمقارنة فرضا الإصلاح',
          'التمريض ممارسة متعلمة ومسؤولة — جذر التسجيل',
          'نظافة اليدين والاتجاهات والتدقيق وتصميم العنابر طريقتها الحية',
        ],
        draft: true,
      },
    ],
  },
  'NV-L05-039': {
    extraSections: [
      {
        title: 'Before and after surgery: the checks that prevent harm',
        titleAr: 'قبل الجراحة وبعدها: الفحوص التي تمنع الضرر',
        bodyEn: 'Pre-operative nursing is verification: correct patient, procedure and site, consent signed and understood, allergies, fasting status, medicines to give or hold as prescribed, baseline observations, pregnancy testing where protocol requires, valuables and dentures managed, and anxiety answered with honest information. Any mismatch — consent, site marking, fasting, blood results — stops the line and escalates before transfer, never after. Post-operatively, assess airway and breathing first, then circulation, consciousness, pain, nausea, wound and drains, urine output and temperature, comparing every value with the pre-operative baseline and the anaesthetist handover. Watch for bleeding, falling saturation, uncontrolled pain, vomiting with aspiration risk, urinary retention and confusion, and mobilise, breathe deeply and prevent clots exactly as the surgical plan directs. Teach wound care, pain relief timing, activity limits and which symptoms mean seek help after discharge. Document checks, observations, intake, output, pain response and patient understanding at each stage.',
        bodyAr: 'تمريض ما قبل الجراحة تحقق: المريض والإجراء والموقع الصحيح، موافقة موقعة ومفهومة، حساسية، حالة صيام، أدوية تُعطى أو تُحجز كما وُصف، ملاحظات أساسية، اختبار حمل حيث يتطلب البروتوكول، إدارة المقتنيات وأطقم الأسنان، وقلق يُجاب بمعلومات صادقة. وأي عدم تطابق — موافقة أو علامة موقع أو صيام أو نتائج دم — يوقف الخط ويصعّد قبل النقل لا بعده أبداً. وبعد الجراحة قيّم مجرى الهواء والتنفس أولاً ثم الدورة والوعي والألم والغثيان والجرح والمصارف وإخراج البول والحرارة، مقارناً كل قيمة بالأساس قبل الجراحة وتسليم طبيب التخدير. وراقب النزيف وانخفاض التشبع والألم غير المضبوط والقيء مع خطر الاستنشاق واحتباس البول والارتباك، وحرّك وتنفس بعمق وامنع الجلطات كما توجه الخطة الجراحية بالضبط. وعلّم عناية الجرح وتوقيت مسكن الألم وحدود النشاط وأي الأعراض تعني طلب المساعدة بعد الخروج. ووثّق الفحوص والملاحظات والدخل والخرج واستجابة الألم وفهم المريض في كل مرحلة.',
        keyPoints: [
          'Verify patient, procedure, site, consent, allergy, fasting before transfer',
          'Any mismatch stops the line and escalates before theatre',
          'Post-op: airway, breathing, circulation, pain, wound, drains, urine, temperature',
          'Compare with baseline; teach wound care and return symptoms',
        ],
        keyPointsAr: [
          'تحقق من المريض والإجراء والموقع والموافقة والحساسية والصيام قبل النقل',
          'أي عدم تطابق يوقف الخط ويصعّد قبل غرفة العمليات',
          'بعد الجراحة: مجرى الهواء والتنفس والدورة والألم والجرح والمصارف والبول والحرارة',
          'قارن بالأساس؛ علّم عناية الجرح وأعراض العودة',
        ],
        draft: true,
      },
    ],
  },
  'NV-L08-026': {
    extraSections: [
      {
        title: 'Status epilepticus: time the seizure, protect, escalate early',
        titleAr: 'حالة الصرع المستمرة: وقّت التشنج واحمِ وصعّد مبكراً',
        bodyEn: 'A convulsive seizure that continues, or repeated seizures without regaining consciousness between them, is status epilepticus — a time-critical emergency where treatment delay worsens brain injury. Start timing immediately, call for help and escalate early, protect the patient from injury, loosen tight clothing, cushion the head, and never put anything in the mouth or restrain movements. Assess airway and breathing, give oxygen as prescribed, position on the side when possible, suction secretions only if trained and needed, and check capillary glucose because hypoglycaemia is a reversible cause. Give prescribed emergency anti-seizure medicines exactly as the local protocol directs, noting drug, route and time, and prepare for senior and critical-care involvement if seizures continue. Afterwards monitor consciousness, breathing, saturation and glucose, look for injury, tongue biting, incontinence and the trigger — missed medicines, infection, alcohol withdrawal, metabolic disturbance — and document duration, movements, medicines, response and recovery for the medical team.',
        bodyAr: 'تشنج اختلاجي يستمر أو تشنجات متكررة دون استعادة الوعي بينها هو حالة صرع مستمرة — طارئ حرج الوقت حيث تأخير العلاج يفاقم ضرر الدماغ. ابدأ التوقيت فوراً واطلب المساعدة وصعّد مبكراً واحمِ المريض من الإصابة وفك الملابس الضيقة وبطّن الرأس ولا تضع أي شيء في الفم أو تقيد الحركات أبداً. وقيّم مجرى الهواء والتنفس وأعطِ الأكسجين كما وُصف وضع المريض على جانبه متى أمكن واشفط الإفرازات فقط إن تدربت واحتجت وقِس سكر الدم الشعري لأن هبوط السكر سبب قابل للعكس. وأعطِ أدوية الطوارئ المضادة للتشنج الموصوفة كما يوجه البروتوكول المحلي بالضبط، ملاحظاً الدواء والطريق والوقت، واستعد لمشاركة الأقدم والرعاية الحرجة إن استمرت التشنجات. وبعدها راقب الوعي والتنفس والتشبع والسكر وابحث عن إصابة وعض لسان وسلس والمحفّز — أدوية فائتة أو عدوى أو انسحاب كحول أو اضطراب استقلابي — ووثّق المدة والحركات والأدوية والاستجابة والتعافي للفريق الطبي.',
        keyPoints: [
          'Continuing or repeated seizures without recovery = time-critical emergency',
          'Time it, call for help, protect from injury, nothing in the mouth',
          'Airway, oxygen as prescribed, side position, check glucose',
          'Protocol anti-seizure medicines with drug, route and time documented',
        ],
        keyPointsAr: [
          'تشنجات مستمرة أو متكررة دون تعافٍ = طارئ حرج الوقت',
          'وقّتها واطلب المساعدة واحمِ من الإصابة ولا شيء في الفم',
          'مجرى الهواء وأكسجين كما وُصف ووضع جانبي وقياس السكر',
          'أدوية مضادة للتشنج حسب البروتوكول مع توثيق الدواء والطريق والوقت',
        ],
        draft: true,
      },
    ],
  },

  // Safety-critical thin six (2026-12-08 content audit): worked
  // recognition, red flags and escalation, EN first / AR underneath.
  'NV-L04-029': {
    extraSections: [
      {
        title: 'Recognising deterioration: the pattern before the numbers crash',
        titleAr: 'التعرف على التدهور: النمط قبل انهيار الأرقام',
        bodyEn: 'Deterioration rarely announces itself with one dramatic value; it creeps as a pattern — respiratory rate climbing a little each hour, heart rate following, blood pressure drifting down, urine output shrinking, and the patient becoming quieter, more anxious or newly confused. Worked example: a post-operative patient whose rate rises from 18 to 24, pulse from 88 to 112, saturation needs more oxygen to hold, and urine halves over four hours is deteriorating even though no single reading looks catastrophic. Compare every observation set with the patient baseline and the last set, use the local early-warning score exactly as protocol directs, and act on the trend plus your worry, not the score alone. Assess ABCDE, sit the patient up if breathless, give oxygen as prescribed, check glucose and temperature, review fluids, medicines and recent changes, and escalate with SBAR: baseline, trend, score, what you have done and what you need. Document times and repeat observations until reviewed.',
        bodyAr: 'التدهور نادراً ما يعلن نفسه بقيمة درامية واحدة؛ يزحف كنمط — معدل تنفس يصعد قليلاً كل ساعة ونبض يتبعه وضغط ينزل تدريجياً وبول يتقلص ومريض يصبح أهدأ أو أكثر قلقاً أو مرتبكاً حديثاً. مثال عملي: مريض بعد جراحة ارتفع معدله من 18 إلى 24 ونبضه من 88 إلى 112 وتشبعه يحتاج أكسجين أكثر ليصمد وبوله تنصّف خلال أربع ساعات هو متدهور رغم أن لا قراءة مفردة تبدو كارثية. قارن كل مجموعة ملاحظات بأساس المريض والمجموعة الأخيرة، واستخدم درجة الإنذار المبكر المحلية كما يوجه البروتوكول بالضبط، وتصرّف بناءً على الاتجاه وقلقك لا الدرجة وحدها. قيّم ABCDE وأجلس المريض منتصباً إن ضاق نفسه وأعطِ الأكسجين كما وُصف وقِس السكر والحرارة وراجع السوائل والأدوية والتغيرات الحديثة وصعّد بـ SBAR: الأساس والاتجاه والدرجة وما فعلت وما تحتاج. ووثّق الأوقات وكرر الملاحظات حتى يُراجع.',
        keyPoints: [
          'Deterioration is a pattern: rate, pulse, pressure, urine, consciousness together',
          'Compare with baseline and last set; act on trend plus worry, not score alone',
          'ABCDE, oxygen as prescribed, glucose, fluids and medicine review',
          'Escalate SBAR with baseline, trend, score, actions and what you need',
        ],
        keyPointsAr: [
          'التدهور نمط: المعدل والنبض والضغط والبول والوعي معاً',
          'قارن بالأساس والمجموعة الأخيرة؛ تصرّف بالاتجاه والقلق لا الدرجة وحدها',
          'ABCDE وأكسجين كما وُصف وسكر ومراجعة سوائل وأدوية',
          'صعّد بـ SBAR بالأساس والاتجاه والدرجة والإجراءات وما تحتاج',
        ],
        draft: true,
      },
    ],
  },
  'NV-L04-005': {
    extraSections: [
      {
        title: 'Vital-sign trends: read the graph, not the snapshot',
        titleAr: 'اتجاهات العلامات الحيوية: اقرأ الرسم لا اللقطة',
        bodyEn: 'A single observation set is a photograph; the chart is the film, and patients deteriorate in the film first. Read respiratory rate before saturation, because rate rises early while saturation can look reassuring on oxygen. Worked example: saturation steady at the same value while oxygen requirement climbs and rate rises from 16 to 26 is worsening gas exchange hidden by a stable number. Plot mentally: pulse and rate climbing together with pressure falling suggests compensation for bleeding, sepsis or dehydration; pulse slowing with pressure rising and irregular breathing after head injury is a different emergency entirely. Always record oxygen device and flow beside saturation, pain and temperature beside pulse, and position beside blood pressure, or the next nurse cannot interpret your numbers. Repeat abnormal sets sooner, compare with the patient own baseline — athletes, chronic lung disease and pregnancy all shift normal — and escalate trends that move the wrong way twice, even inside textbook ranges.',
        bodyAr: 'مجموعة ملاحظات مفردة صورة؛ والسجل فيلم، والمرضى يتدهورون في الفيلم أولاً. اقرأ معدل التنفس قبل التشبع، لأن المعدل يرتفع مبكراً بينما قد يبدو التشبع مطمئناً على الأكسجين. مثال عملي: تشبع ثابت عند القيمة نفسها بينما احتياج الأكسجين يصعد والمعدل يرتفع من 16 إلى 26 هو تبادل غازات يتفاقم يخفيه رقم ثابت. وارسم ذهنياً: نبض ومعدل يصعدان معاً وضغط ينخفض يوحي بتعويض عن نزيف أو إنتان أو جفاف؛ ونبض يبطأ وضغط يرتفع وتنفس غير منتظم بعد إصابة رأس طارئ مختلف تماماً. وسجّل دائماً جهاز الأكسجين وتدفقه بجانب التشبع والألم والحرارة بجانب النبض والوضعية بجانب ضغط الدم، وإلا عجز الممرض التالي عن تفسير أرقامك. وكرر المجموعات غير الطبيعية أبكر وقارن بأساس المريض نفسه — الرياضيون ومرض الرئة المزمن والحمل كلها تزيح الطبيعي — وصعّد اتجاهات تتحرك خطأ مرتين حتى داخل نطاقات الكتب.',
        keyPoints: [
          'Read respiratory rate before saturation; rate rises first',
          'Stable saturation on rising oxygen is hidden deterioration',
          'Record oxygen device, pain, temperature and position beside the numbers',
          'Escalate a wrong-way trend twice, even inside textbook ranges',
        ],
        keyPointsAr: [
          'اقرأ معدل التنفس قبل التشبع؛ المعدل يرتفع أولاً',
          'تشبع ثابت على أكسجين صاعد تدهور مخفي',
          'سجّل جهاز الأكسجين والألم والحرارة والوضعية بجانب الأرقام',
          'صعّد اتجاهاً خاطئاً مرتين حتى داخل نطاقات الكتب',
        ],
        draft: true,
      },
    ],
  },
  'NV-L04-022': {
    extraSections: [
      {
        title: 'Writing a nursing diagnosis that drives care, not paperwork',
        titleAr: 'كتابة تشخيص تمريضي يقود الرعاية لا الأوراق',
        bodyEn: 'A useful nursing diagnosis has three parts: the problem, its related cause in this patient, and the evidence you observed. Worked example: not simply impaired mobility, but impaired physical mobility related to post-operative pain and fear of falling, evidenced by walking ten metres with two staff, pain reported as severe on standing, and refusing to mobilise alone. Each part does work — the problem names the outcome to improve, the cause tells you the intervention, and the evidence gives you the measure to re-evaluate. Distinguish actual problems from risk diagnoses, where no evidence exists yet but risk factors do, and from medical diagnoses you cannot treat independently. Prioritise by airway, breathing, circulation, safety and patient-expressed urgency, limit yourself to diagnoses you will actually act on this shift, and revise or retire them as evidence changes. If another nurse cannot plan care from your diagnosis alone, it is not finished.',
        bodyAr: 'التشخيص التمريضي المفيد له ثلاثة أجزاء: المشكلة وسببها المرتبط في هذا المريض والدليل الذي لاحظته. مثال عملي: ليس مجرد ضعف حركة، بل ضعف حركة جسدية مرتبط بألم ما بعد الجراحة وخوف السقوط، بدليل مشي عشرة أمتار مع موظفين وألم مبلغ كشديد عند الوقوف ورفض الحركة وحده. كل جزء يعمل — المشكلة تسمي النتيجة المطلوب تحسينها والسبب يخبرك بالتدخل والدليل يعطيك مقياس إعادة التقييم. وفرّق بين مشاكل فعلية وتشخيصات خطر، حيث لا دليل بعد لكن عوامل الخطر موجودة، وتشخيصات طبية لا تستطيع علاجها مستقلاً. ورتّب الأولوية بمجرى الهواء والتنفس والدورة والسلامة وإلحاح المريض المعبر، واقتصر على تشخيصات ستعمل عليها فعلاً هذه الوردية، وراجعها أو أغلقها مع تغير الدليل. وإن عجز ممرض آخر عن تخطيط الرعاية من تشخيصك وحده فهو غير منتهٍ.',
        keyPoints: [
          'Three parts: problem, related cause, observed evidence',
          'Cause chooses the intervention; evidence measures re-evaluation',
          'Separate actual, risk and medical diagnoses',
          'Prioritise ABCDE and safety; retire diagnoses as evidence changes',
        ],
        keyPointsAr: [
          'ثلاثة أجزاء: المشكلة والسبب المرتبط والدليل الملاحظ',
          'السبب يختار التدخل؛ الدليل يقيس إعادة التقييم',
          'افصل التشخيصات الفعلية والخطر والطبية',
          'رتّب أولوية ABCDE والسلامة؛ أغلق التشخيصات مع تغير الدليل',
        ],
        draft: true,
      },
    ],
  },
  'NV-L04-033': {
    extraSections: [
      {
        title: 'Objective versus subjective: quote the patient, measure the rest',
        titleAr: 'الموضوعي مقابل الذاتي: اقتبس المريض وقِس الباقي',
        bodyEn: 'Subjective data is what the patient reports — pain, nausea, dizziness, fear — and it is real evidence even though only the patient can feel it; objective data is what you observe and measure — temperature, wound appearance, gait, urine volume. Worked example: patient says I feel feverish and shivery is subjective; temperature measured, skin flushed and tremor observed is objective; together they justify action neither alone might. Document subjective reports in the patient own words with quotation marks and a scale where one exists, and objective findings with values, times and method, never blending them into vague impressions like looks unwell without the signs that made you think so. When the two conflict — severe reported pain with normal observations, or denial of breathlessness while unable to finish sentences — believe both, investigate, and escalate the mismatch itself. Triage, early-warning scores and handover all fail when reported symptoms are dismissed because numbers look calm.',
        bodyAr: 'البيانات الذاتية ما يبلغه المريض — ألم وغثيان ودوخة وخوف — وهي دليل حقيقي رغم أن المريض وحده يشعر بها؛ والبيانات الموضوعية ما تلاحظه وتقيسه — حرارة ومظهر جرح ومشية وحجم بول. مثال عملي: قول المريض أشعر بحمى وارتجاف ذاتي؛ وحرارة مقاسة وجلد متورد ورعشة ملاحظة موضوعي؛ ومعاً يبرران إجراءً قد لا يبرره أيٌّ وحده. ووثّق التقارير الذاتية بكلمات المريض نفسه بين علامتي اقتباس ومقياس حيث يوجد، والنتائج الموضوعية بقيم وأوقات وطريقة، دون خلطهما أبداً في انطباعات غامضة كيبدو مريضاً دون العلامات التي جعلتك تظن ذلك. وحين يتعارضان — ألم مبلغ شديد مع ملاحظات طبيعية أو إنكار ضيق نفس مع عجز عن إنهاء جمل — صدّق كليهما وحقق وصعّد عدم التطابق نفسه. الفرز ودرجات الإنذار المبكر والتسليم كلها تفشل حين تُرفض الأعراض المبلغة لأن الأرقام تبدو هادئة.',
        keyPoints: [
          'Subjective is reported and real; objective is observed and measured',
          'Quote the patient; record values, times and method for measurements',
          'Never write vague impressions without the signs behind them',
          'When report and numbers conflict, escalate the mismatch itself',
        ],
        keyPointsAr: [
          'الذاتي مبلغ وحقيقي؛ الموضوعي ملاحظ ومقاس',
          'اقتبس المريض؛ سجّل القيم والأوقات والطريقة للقياسات',
          'لا تكتب انطباعات غامضة دون العلامات خلفها أبداً',
          'حين يتعارض البلاغ والأرقام صعّد عدم التطابق نفسه',
        ],
        draft: true,
      },
    ],
  },
  'NV-L05-042': {
    extraSections: [
      {
        title: 'Procedure documentation: if it is not written, it did not happen',
        titleAr: 'توثيق الإجراءات: إن لم يُكتب لم يحدث',
        bodyEn: 'Procedure notes protect the patient first and the nurse second: the next clinician must be able to reconstruct what was done, why, how the patient responded and what to watch. Record indication and consent, identity and allergy checks, site and technique, equipment or product batch where protocol requires, start and finish times, patient tolerance and pain, immediate outcome, specimens sent, complications or near misses, aftercare instructions given, and who was informed. Worked example: wound dressed is useless; wound cleaned, appearance and exudate described, dressing type applied, pain before and after, next change due and return advice given is care the next nurse can continue. Write contemporaneously, never back-time or copy forward observations you did not take, correct errors transparently per local policy, and keep opinions out — facts, quotes and measurements only. Incomplete documentation is itself a safety incident pattern: missing allergy, dose-time or response entries are where harm hides at handover.',
        bodyAr: 'ملاحظات الإجراءات تحمي المريض أولاً والممرض ثانياً: يجب أن يستطيع السريري التالي إعادة بناء ما فُعل ولماذا وكيف استجاب المريض وما يُراقب. سجّل الداعي والموافقة وفحوص الهوية والحساسية والموقع والتقنية والمعدات أو دفعة المنتج حيث يتطلب البروتوكول وأوقات البدء والانتهاء وتحمل المريض وألمه والنتيجة الفورية والعينات المرسلة والمضاعفات أو الحوادث القريبة وتعليمات ما بعد الرعاية المعطاة ومن أُبلغ. مثال عملي: ضُمّد الجرح عديم الفائدة؛ نُظّف الجرح ووُصف مظهره وإفرازه وطُبق نوع ضماد والألم قبل وبعد والتغيير التالي مستحق وإرشادات عودة معطاة رعاية يستطيع الممرض التالي متابعتها. واكتب معاصراً ولا تؤرخ رجعياً أو تنسخ ملاحظات لم تأخذها أبداً وصحح الأخطاء بشفافية حسب السياسة المحلية وأبقِ الآراء خارجاً — حقائق واقتباسات وقياسات فقط. التوثيق الناقص نفسه نمط حوادث سلامة: مدخلات حساسية أو وقت جرعة أو استجابة مفقودة حيث يختبئ الضرر عند التسليم.',
        keyPoints: [
          'Record indication, consent, checks, technique, times, response, aftercare',
          'Describe findings so the next nurse can continue the care',
          'Write contemporaneously; never back-time or copy forward',
          'Facts, quotes and measurements only — opinions stay out',
        ],
        keyPointsAr: [
          'سجّل الداعي والموافقة والفحوص والتقنية والأوقات والاستجابة وما بعد الرعاية',
          'صف النتائج ليستطيع الممرض التالي متابعة الرعاية',
          'اكتب معاصراً؛ لا تؤرخ رجعياً أو تنسخ للأمام أبداً',
          'حقائق واقتباسات وقياسات فقط — الآراء تبقى خارجاً',
        ],
        draft: true,
      },
    ],
  },
  'NV-L16-004': {
    extraSections: [
      {
        title: 'Delegation: five rights before you hand over a task',
        titleAr: 'التفويض: خمسة حقوق قبل تسليم مهمة',
        bodyEn: 'Delegation is not dumping work; the registered nurse keeps accountability for the decision to delegate, while the delegatee is responsible for performing the task as instructed. Test five rights: right task — stable, predictable, within unlicensed scope; right circumstance — patient condition and setting allow it; right person — trained, competent and willing; right direction — exactly what, how, limits, and what to report back and when; right supervision — you remain available, check the result and evaluate. Worked example: delegating routine observations on a stable patient with clear report-back thresholds is sound; delegating assessment of a deteriorating patient, medicine administration outside scope, or care planning is not, however busy the shift. Never delegate because someone is free; delegate because the match is safe. Thank, verify, document who did what and the reported findings, and if the result is abnormal the assessment and escalation are yours again immediately.',
        bodyAr: 'التفويض ليس إلقاء عمل؛ يحتفظ الممرض المسجل بالمساءلة عن قرار التفويض بينما المفوض إليه مسؤول عن أداء المهمة كما أُمر. اختبر خمسة حقوق: مهمة صحيحة — مستقرة ومتوقعة وداخل نطاق غير المرخص؛ ظرف صحيح — حالة المريض والمكان يسمحان؛ شخص صحيح — مدرب وكفء وراغب؛ توجيه صحيح — ما بالضبط وكيف والحدود وما يُبلغ ومتى؛ إشراف صحيح — تبقى متاحاً وتفحص النتيجة وتقيّم. مثال عملي: تفويض ملاحظات روتينية لمريض مستقر مع عتبات إبلاغ واضحة سليم؛ وتفويض تقييم مريض متدهور أو إعطاء دواء خارج النطاق أو تخطيط رعاية ليس كذلك مهما ازدحمت الوردية. لا تفوض أبداً لأن شخصاً متفرغ؛ فوّض لأن المطابقة آمنة. اشكر وتحقق ووثّق من فعل ماذا والنتائج المبلغة، وإن كانت النتيجة غير طبيعية فالتقييم والتصعيد لك مجدداً فوراً.',
        keyPoints: [
          'Five rights: task, circumstance, person, direction, supervision',
          'You keep accountability for the decision to delegate',
          'Never delegate assessment, care planning or out-of-scope medicines',
          'Verify the result, document who did what and reported findings',
        ],
        keyPointsAr: [
          'خمسة حقوق: المهمة والظرف والشخص والتوجيه والإشراف',
          'تحتفظ بالمساءلة عن قرار التفويض',
          'لا تفوض التقييم أو تخطيط الرعاية أو أدوية خارج النطاق أبداً',
          'تحقق من النتيجة ووثّق من فعل ماذا والنتائج المبلغة',
        ],
        draft: true,
      },
    ],
  },
};
