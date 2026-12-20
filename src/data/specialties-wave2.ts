// NurseVerse V3 — Wave-2 specialty tracks: Surgery and Oncology.
// Same shape and bilingual rules as Wave 1 (see specialties.ts):
// 2 lessons (2 sections each), 1 quiz set of 4, 1 deck of 6 per track.
// General nursing education only — facility protocols, physician
// orders and accredited training always come first.
import type { SpecialtyTrack } from './specialties';

export const WAVE2_TRACKS_A: SpecialtyTrack[] = [
  {
    id: 'surg',
    name: 'Surgery (Perioperative)',
    nameAr: 'الجراحة (ما حول العمليات)',
    tagline: 'Safe care before, during and after the operation',
    taglineAr: 'رعاية آمنة قبل العملية وأثناءها وبعدها',
    description:
      'Perioperative nursing follows the patient through the whole surgical journey: preparing them safely, protecting them in theatre, and catching complications early in recovery. This track covers pre-operative assessment and preparation, post-operative monitoring, and wound care with infection prevention. This track is the front door to the full pathway below: 26 real lessons in 7 stages, with quizzes and flashcards linked at every stage.',
    descriptionAr:
      'تمريض ما حول العمليات يرافق المريض في رحلة الجراحة كلها: تجهيزه بأمان، وحمايته في غرفة العمليات، واكتشاف المضاعفات مبكراً في الإفاقة. يغطي هذا المسار التقييم والتحضير قبل العملية، والمتابعة بعدها، والعناية بالجروح والوقاية من العدوى. هذا المسار هو الباب الأمامي للمسار الكامل أسفله: 26 درساً حقيقياً في 7 مراحل، مع اختبارات وبطاقات مرتبطة في كل مرحلة.',
    standards: ['QSEN', 'NCLEX', 'WHO', 'ICN'],
    lessons: [
      {
        id: 'surg-01',
        level: 8,
        levelName: 'Specialty',
        unit: 'Surgery (Perioperative)',
        title: 'Pre-Operative Assessment and Preparation',
        subtitle: 'Checklist, consent, fasting and what to report',
        subtitleAr: 'قائمة التحقق والموافقة والصيام وما يجب الإبلاغ عنه',
        durationMin: 18,
        quizSetId: 'surg-quiz-01',
        sections: [
          {
            title: 'Assessment and checklist',
            titleAr: 'التقييم وقائمة التحقق',
            bodyEn:
              'Good surgery starts before theatre. Confirm identity, the planned procedure and the site — surgical site marking and the WHO Surgical Safety Checklist exist because wrong-site surgery still happens. Review history: allergies, previous anaesthesia problems, bleeding tendencies, and comorbidities such as diabetes or heart disease. Check baseline vitals, recent labs and any ordered tests (ECG, chest X-ray, blood type and crossmatch where required). Document everything; an undocumented check did not happen.',
            bodyAr:
              'الجراحة الجيدة تبدأ قبل غرفة العمليات. أكّد الهوية والعملية المخططة ومكانها — فتحديد موقع الجراحة وقائمة التحقق الجراحية لمنظمة الصحة العالمية وُجدا لأن الخطأ في الموقع ما زال يحدث. راجع التاريخ: الحساسية، ومشاكل التخدير السابقة، وقابلية النزيف، والأمراض المصاحبة كالسكري وأمراض القلب. افحص العلامات الحيوية الأساسية والتحاليل الحديثة وأي فحوصات مطلوبة (رسم قلب، أشعة صدر، فصيلة الدم والمطابقة عند الحاجة). وثّق كل شيء؛ فالفحص غير الموثق كأنه لم يحدث.',
            keyPoints: [
              'Confirm identity, procedure and site — every time',
              'Allergies, bleeding risk and comorbidities change the plan',
              'Document every check; undocumented means not done',
            ],
            keyPointsAr: [
              'أكّد الهوية والعملية والموقع — في كل مرة',
              'الحساسية وخطر النزيف والأمراض المصاحبة تغيّر الخطة',
              'وثّق كل فحص؛ غير الموثق يعني لم يتم',
            ],
          },
          {
            title: 'Consent, fasting and medicines',
            titleAr: 'الموافقة والصيام والأدوية',
            bodyEn:
              'Informed consent is the surgeon\'s responsibility to obtain, but the nurse verifies it is signed and the patient still agrees — report any doubt or new question before the patient leaves the ward. Fasting rules protect against aspiration: typically no solid food for 6–8 hours and clear fluids up to 2 hours before anaesthesia, following local policy. Review regular medicines with the team: some continue with sips of water (many cardiac drugs), some are held (metformin, anticoagulants, some diabetes medicines) — always by order, never by habit.',
            bodyAr:
              'الموافقة المستنيرة مسؤولية الجراح في الحصول عليها، لكن الممرض يتحقق من توقيعها وأن المريض ما زال موافقاً — بلّغ عن أي شك أو سؤال جديد قبل مغادرة المريض للجناح. قواعد الصيام تحمي من الاستنشاق: عادة لا طعام صلب لمدة 6–8 ساعات وسوائل صافية حتى ساعتين قبل التخدير، حسب السياسة المحلية. راجع الأدوية المنتظمة مع الفريق: بعضها يُستمر برشفات ماء (كثير من أدوية القلب)، وبعضها يُوقف (الميتفورمين ومضادات التجلط وبعض أدوية السكري) — دائماً بأمر طبي، وليس بالعادة.',
            keyPoints: [
              'Verify consent is signed and the patient still agrees',
              'Fasting: 6–8 hours solids, clear fluids up to 2 hours',
              'Medicine changes are by medical order, not by habit',
            ],
            keyPointsAr: [
              'تحقق من توقيع الموافقة واستمرار موافقة المريض',
              'الصيام: 6–8 ساعات للطعام الصلب، وسوائل صافية حتى ساعتين',
              'تغيير الأدوية يكون بأمر طبي وليس بالعادة',
            ],
          },
          {
            title: 'Fasting and medication instructions',
            titleAr: 'تعليمات الصيام والأدوية',
            draft: true,
            bodyEn:
              'Aspiration of stomach contents during anaesthesia is rare but life-threatening, which is why fasting rules exist. Common adult guidance is no solid food for six to eight hours before anaesthesia and no clear fluids for two hours, but the anaesthesia team\'s orders for this patient always win. Regular medicines need individual decisions: some are usually continued with a sip of water (for example many blood pressure medicines), while others such as anticoagulants, certain diabetes medicines and some herbal products are held or adjusted. Never guess: check the written orders and ask the team when a medicine is not listed.',
            bodyAr:
              'استنشاق محتويات المعدة أثناء التخدير نادر لكنه مهدد للحياة، ولهذا توجد قواعد الصيام. الإرشاد الشائع للبالغين: لا طعام صلب لست إلى ثماني ساعات قبل التخدير ولا سوائل صافية لساعتين، وأوامر فريق التخدير لهذا المريض هي المرجع دائماً. بعض الأدوية تُستأنف برشفة ماء وكثير من أدوية الضغط مثالها، وبعضها يُوقف أو يُعدَّل كمضادات التجلط وبعض أدوية السكري. لا تخمّن أبداً: راجع الأوامر المكتوبة واسأل الفريق.',
            keyPoints: [
              'Common fasting rule: 6-8 h solids, 2 h clear fluids — team orders win',
              'Some medicines continue, others are held: check the written orders',
              'Never guess about a medicine that is not listed',
            ],
            keyPointsAr: [
              'قاعدة صيام شائعة: 6-8 ساعات للطعام الصلب وساعتان للسوائل الصافية وأوامر الفريق تغلب',
              'بعض الأدوية تُستأنف وأخرى تُوقف: راجع الأوامر المكتوبة',
              'لا تخمّن أبداً بشأن دواء غير مدرج',
            ],
          },
          {
            title: 'Informed consent and the day of surgery',
            titleAr: 'الموافقة المستنيرة ويوم الجراحة',
            draft: true,
            bodyEn:
              'The surgeon explains the procedure, its risks, benefits and alternatives; the nurse confirms the patient understood and still agrees, witnesses the signature and reports any doubt. Consent is a process, not a form — a confused or pressured patient cannot give valid consent, and the patient may withdraw it at any time. On the day of surgery the nurse rechecks identity, allergy band, fasting status, consent, site marking and baseline vitals, removes dentures, jewellery and nail polish, and hands over clearly to the theatre team.',
            bodyAr:
              'يشرح الجرّاح العملية ومخاطرها وفوائدها وبدائلها، ويتأكد الممرض أن المريض فهم وما زال موافقاً ويشهد على التوقيع ويبلّغ عن أي شك. الموافقة عملية مستمرة لا ورقة — المريض المشوّش أو المضغوط لا يمكنه منح موافقة صحيحة، وله أن يسحبها في أي وقت. يوم الجراحة يعيد الممرض فحص الهوية وسوار الحساسية وحالة الصيام والموافقة وتحديد الموقع والعلامات الحيوية، ويزيل أطقم الأسنان والمجوهرات وطلاء الأظافر، ويسلّم لفريق العمليات بوضوح.',
            keyPoints: [
              'Consent is a process, not a signature',
              'A patient can withdraw consent at any time',
              'Day-of-surgery recheck: identity, allergies, fasting, consent, site, vitals',
            ],
            keyPointsAr: [
              'الموافقة عملية مستمرة لا مجرد توقيع',
              'يمكن للمريض سحب موافقته في أي وقت',
              'فحص يوم الجراحة: الهوية والحساسية والصيام والموافقة والموقع والعلامات الحيوية',
            ],
          },
        ],
      },
      {
        id: 'surg-02',
        level: 8,
        levelName: 'Specialty',
        unit: 'Surgery (Perioperative)',
        title: 'Post-Operative Monitoring and Wound Care',
        subtitle: 'Recovery observations, complications and infection prevention',
        subtitleAr: 'ملاحظات الإفاقة والمضاعفات والوقاية من العدوى',
        durationMin: 20,
        quizSetId: 'surg-quiz-01',
        sections: [
          {
            title: 'Recovery and early complications',
            titleAr: 'الإفاقة والمضاعفات المبكرة',
            bodyEn:
              'In recovery the priorities are airway, breathing and circulation, then pain, temperature and the surgical site. Frequent observations at first — a falling blood pressure with a rising pulse can mean bleeding; a falling oxygen saturation can mean hypoventilation from anaesthesia or opioids. Watch urine output: oliguria is an early sign of poor perfusion. Later complications follow a pattern: fever in the first day or two is often atelectasis, around day 3 think urinary or respiratory infection, around day 5–7 think wound infection and deep vein thrombosis. Encourage early mobilisation, deep breathing and coughing with wound support.',
            bodyAr:
              'في الإفاقة الأولويات هي مجرى الهواء والتنفس والدورة الدموية، ثم الألم والحرارة وموقع الجراحة. ملاحظات متكررة في البداية — فهبوط الضغط مع تسارع النبض قد يعني نزيفاً، وهبوط تشبع الأكسجين قد يعني نقص تهوية من التخدير أو الأفيونات. راقب إدرار البول: فقلة البول علامة مبكرة على ضعف التروية. المضاعفات المتأخرة تتبع نمطاً: الحمى في اليوم الأول أو الثاني غالباً انخماص رئوي، وحوالي اليوم الثالث فكّر في عدوى بولية أو تنفسية، وحوالي اليوم الخامس إلى السابع فكّر في عدوى الجرح وجلطة الأوردة العميقة. شجّع الحركة المبكرة والتنفس العميق والسعال مع دعم الجرح.',
            keyPoints: [
              'Airway, breathing, circulation first in recovery',
              'Falling BP with rising pulse suggests bleeding',
              'Fever timing points to the likely cause',
            ],
            keyPointsAr: [
              'مجرى الهواء والتنفس والدورة الدموية أولاً في الإفاقة',
              'هبوط الضغط مع تسارع النبض يوحي بنزيف',
              'توقيت الحمى يدل على السبب المحتمل',
            ],
          },
          {
            title: 'Wound care and infection prevention',
            titleAr: 'العناية بالجروح والوقاية من العدوى',
            bodyEn:
              'Assess the wound and dressing regularly: expected findings are slight redness at the edges and minimal dry or slightly blood-stained ooze. Warning signs are spreading redness, swelling, increasing pain, warmth, pus, odour, wound edges opening (dehiscence) or fever — report these. Use aseptic non-touch technique for dressing changes, hand hygiene before and after, and document the wound\'s appearance. Surgical site infection is the most common healthcare-associated infection in surgical patients; prevention is bundle thinking: glucose control, normothermia, hair clipping rather than shaving when removal is needed, and antibiotics within the ordered window.',
            bodyAr:
              'قيّم الجرح والضماد بانتظام: المتوقع هو احمرار بسيط عند الحواف وإفراز قليل جاف أو ممزوج بقليل من الدم. علامات التحذير هي احمرار منتشر وتورم وألم متزايد وسخونة وصديد ورائحة وانفتاح حواف الجرح (انفصال الجرح) أو حمى — بلّغ عنها. استخدم تقنية معقمة دون لمس عند تغيير الضماد، مع نظافة اليدين قبل وبعد، ووثّق مظهر الجرح. عدوى موقع الجراحة هي أكثر العدوى المرتبطة بالرعاية الصحية شيوعاً في مرضى الجراحة؛ والوقاية تعتمد على الحزمة: ضبط السكر، والحفاظ على حرارة الجسم، وقص الشعر بدلاً من الحلاقة عند الحاجة، والمضادات الحيوية ضمن النافذة المطلوبة.',
            keyPoints: [
              'Expected: slight edge redness, minimal ooze',
              'Report spreading redness, pus, odour or dehiscence',
              'Aseptic technique and hand hygiene for every dressing',
            ],
            keyPointsAr: [
              'المتوقع: احمرار بسيط عند الحواف وإفراز قليل',
              'بلّغ عن الاحمرار المنتشر أو الصديد أو الرائحة أو انفصال الجرح',
              'تقنية معقمة ونظافة يدين مع كل تغيير ضماد',
            ],
          },
          {
            title: 'The post-operative observation schedule',
            titleAr: 'جدول الملاحظات بعد الجراحة',
            draft: true,
            bodyEn:
              'Vital signs after surgery follow a rhythm: very frequent on arrival from theatre, then spaced out as the patient stabilises — always following the surgeon\'s and hospital\'s protocol. What matters most is the trend. A pulse that climbs while blood pressure drifts down is bleeding until proven otherwise; report it before the blood pressure falls, because young patients compensate until they crash. Add temperature (fever patterns point to different complications by post-operative day), pain scores, urine output, and the wound and drain checks to every set. Compare each set with the last, and escalate a trend, not a single number.',
            bodyAr:
              'العلامات الحيوية بعد الجراحة لها إيقاع: متكررة جداً عند القدوم من العمليات ثم تتباعد مع استقرار المريض — وفق بروتوكول الجرّاح والمستشفى دائماً. والأهم هو الاتجاه. نبض يتصاعد مع ضغط ينحدر يعني نزيفاً حتى يثبت العكس؛ أبلغ قبل هبوط الضغط لأن الشباب يعوّضون حتى الانهيار. أضف الحرارة (أنماط الحمى تشير لمضاعفات مختلفة حسب اليوم بعد الجراحة) ودرجات الألم وكمية البول وفحص الجرح والمصارف لكل جولة. قارن كل جولة بسابقتها وصعّد الاتجاه لا الرقم المفرد.',
            keyPoints: [
              'Watch the trend: rising pulse with falling pressure means bleeding',
              'Report before the blood pressure falls',
              'Escalate a trend, not a single reading',
            ],
            keyPointsAr: [
              'راقب الاتجاه: نبض متصاعد مع ضغط منحدر يعني نزيفاً',
              'أبلغ قبل هبوط الضغط',
              'صعّد الاتجاه لا القراءة المفردة',
            ],
          },
          {
            title: 'Drains, catheters and getting moving',
            titleAr: 'المصارف والقساطر والتحرك المبكر',
            draft: true,
            bodyEn:
              'Post-operative devices need the same daily question as every device: is it still needed, and is it behaving? Drains: note the volume and character every shift — a sudden gush of blood or a drain that stops swinging may mean bleeding or blockage. Urinary catheters: keep the bag below the bladder, the tubing unkinked, and remove as early as the protocol allows to prevent infection. Early mobilisation prevents pneumonia, clots and ileus: sitting out of bed and short walks start as soon as the team allows, with pain controlled enough to make deep breathing and coughing possible. Support the wound with a pillow when coughing.',
            bodyAr:
              'الأجهزة بعد الجراحة تحتاج السؤال اليومي نفسه: هل ما زالت لازمة وهل تعمل كما ينبغي؟ المصارف: سجّل الكمية والصفة كل وردية — اندفاع دم مفاجئ أو مصرف توقف عن التأرجح قد يعني نزيفاً أو انسداداً. قسطرة البول: أبقِ الكيس تحت مستوى المثانة والأنبوب غير معقود وأزلها مبكراً حسب البروتوكول للوقاية من العدوى. التحرك المبكر يقي من الالتهاب الرئوي والجلطات وانسداد الأمعاء: الجلوس خارج السرير ومشيات قصيرة تبدأ فور سماح الفريق مع ضبط الألم بما يكفي للتنفس العميق والسعال. اسند الجرح بوسادة عند السعال.',
            keyPoints: [
              'Chart drain volume and character every shift',
              'Remove catheters as early as the protocol allows',
              'Early mobilisation prevents pneumonia, clots and ileus',
            ],
            keyPointsAr: [
              'سجّل كمية المصارف وصفتها كل وردية',
              'أزل القساطر مبكراً حسب البروتوكول',
              'التحرك المبكر يقي من الالتهاب الرئوي والجلطات',
            ],
          },
        ],
      },
    ],
    quizSets: [
      {
        id: 'surg-quiz-01',
        title: 'Perioperative Nursing Quiz',
        titleAr: 'اختبار تمريض ما حول العمليات',
        description: '10 questions on pre-op preparation, recovery monitoring and wound care.',
        descriptionAr: '10 أسئلة عن التحضير قبل العملية ومتابعة الإفاقة والعناية بالجروح.',
        category: 'Specialty Quiz',
        level: 8,
        questions: [
          {
            id: 'surg-q01',
            question: 'A pre-operative patient says they are no longer sure they want the operation, though consent was signed yesterday. What should the nurse do first?',
            questionAr: 'مريض قبل العملية يقول إنه لم يعد متأكداً من رغبته في الجراحة رغم توقيع الموافقة أمس. ما أول ما يجب أن يفعله الممرض؟',
            options: [
              'Reassure the patient that the surgeon is excellent and proceed with theatre preparation as planned',
              'Report the doubt to the surgical team before the patient goes to theatre',
              'Ask the family to convince the patient to go ahead with operation they consented to',
              'Document that consent was signed yesterday and continue preparation without telling surgical team',
            ],
            optionsAr: [
              'طمأن المريض بأن الجراح ممتاز وأكمل إجراءات التحضير للعمليات كما خطط',
              'أبلغ الفريق الجراحي بالشك قبل ذهاب المريض لغرفة العمليات',
              'اطلب من الأهل إقناع المريض بالمضي بالعملية التي وافق عليها',
              'وثّق أن الموافقة موقعة وأكمل التحضير دون إخبار الفريق الجراحي',
            ],
            correctIndex: 1,
            explanation:
              'Consent must be current and willing, not just signed. Any new doubt or question must reach the surgical team before the patient leaves for theatre; proceeding against a voiced doubt violates informed consent.',
            explanationAr:
              'الموافقة يجب أن تكون حالية وراغبة، وليست مجرد توقيع. أي شك أو سؤال جديد يجب أن يصل للفريق الجراحي قبل مغادرة المريض لغرفة العمليات؛ والاستمرار رغم شك معلن ينتهك الموافقة المستنيرة.',
          },
          {
            id: 'surg-q02',
            question: 'Six hours after abdominal surgery, a patient\'s blood pressure is falling and pulse is rising. What is the most likely cause and first nursing action?',
            questionAr: 'بعد ست ساعات من جراحة بطن، ضغط المريض يهبط ونبضه يتسارع. ما السبب الأكثر احتمالاً وأول إجراء تمريضي؟',
            options: [
              'Normal anaesthesia effect wearing off; recheck observations again in 4 hours time',
              'Pain from operation site; give the ordered analgesia and wait for improvement',
              'Possible internal bleeding; assess and escalate urgently',
              'Hunger from fasting before surgery; offer clear fluids by mouth to drink',
            ],
            optionsAr: [
              'تأثير طبيعي للتخدير يزول؛ أعد الفحص بعد 4 ساعات',
              'ألم؛ أعطِ المسكن المطلوب وانتظر تحسن العلامات الحيوية',
              'احتمال نزيف داخلي؛ قيّم وصعّد بشكل عاجل',
              'جوع من الصيام؛ قدّم سوائل صافية بالفم للشرب',
            ],
            correctIndex: 2,
            explanation:
              'Falling blood pressure with a rising pulse in the early post-operative period is the classic bleeding pattern. It needs immediate assessment (site, drains, abdomen, haemoglobin trend) and urgent escalation — shock kills faster than wounds heal.',
            explanationAr:
              'هبوط الضغط مع تسارع النبض في الفترة المبكرة بعد العملية هو النمط التقليدي للنزيف. يحتاج تقييماً فورياً (الموقع والأنابيب والبطن ومنحنى الهيموغلوبين) وتصعيداً عاجلاً — فالصدمة تقتل أسرع مما يلتئم الجرح.',
          },
          {
            id: 'surg-q03',
            question: 'On day 6 after surgery a patient develops fever. Which complication fits this timing best?',
            questionAr: 'في اليوم السادس بعد الجراحة يصاب المريض بحمى. أي مضاعفة تناسب هذا التوقيت أكثر؟',
            options: [
              'Atelectasis of lung bases after anaesthesia given',
              'Wound infection or deep vein thrombosis',
              'Anaesthetic drug reaction during operation in theatre',
              'Pre-existing community pneumonia before admission date',
            ],
            optionsAr: [
              'انخماص رئوي لقواعد الرئة بعد التخدير',
              'عدوى الجرح أو جلطة الأوردة العميقة',
              'تفاعل مع أدوية التخدير أثناء العملية',
              'التهاب رئوي مجتمعي سابق قبل تاريخ الإدخال',
            ],
            correctIndex: 1,
            explanation:
              'Fever timing guides the cause: atelectasis in the first 1–2 days, urinary and respiratory infections around day 3, and wound infection plus deep vein thrombosis around days 5–7. Day 6 fits wound infection or DVT — inspect the wound and the calves.',
            explanationAr:
              'توقيت الحمى يوجّه للسبب: الانخماص في أول يوم أو يومين، والعدوى البولية والتنفسية حوالي اليوم الثالث، وعدوى الجرح وجلطة الأوردة العميقة حوالي اليوم الخامس إلى السابع. اليوم السادس يناسب عدوى الجرح أو الجلطة — افحص الجرح وبطّة الساق.',
          },
          {
            id: 'surg-q04',
            question: 'Which wound finding after surgery should be reported rather than documented as expected?',
            questionAr: 'أي ملاحظة في الجرح بعد الجراحة يجب الإبلاغ عنها بدلاً من توثيقها كمتوقعة؟',
            options: [
              'Slight redness at the wound edges in first days after surgery operation',
              'Minimal dry ooze on the dressing noted at first wound inspection',
              'Spreading redness with warmth and increasing pain',
              'A small blood-stained spot on the first dressing after operation day',
            ],
            optionsAr: [
              'احمرار بسيط عند حواف الجرح بالأيام الأولى',
              'إفراز قليل جاف على الضماد عند أول فحص',
              'احمرار منتشر مع سخونة وألم متزايد',
              'بقعة صغيرة ممزوجة بالدم على الضماد الأول',
            ],
            correctIndex: 2,
            explanation:
              'Slight edge redness and minimal ooze are expected. Spreading redness, warmth, increasing pain, pus, odour or dehiscence are warning signs of surgical site infection and must be reported.',
            explanationAr:
              'الاحمرار البسيط عند الحواف والإفراز القليل متوقعان. الاحمرار المنتشر والسخونة والألم المتزايد والصديد والرائحة وانفصال الجرح علامات تحذير لعدوى موقع الجراحة ويجب الإبلاغ عنها.',
          },
          {
            id: 'surg-q05',
            draft: true,
            question: 'Common adult fasting guidance before anaesthesia is what?',
            questionAr: 'الإرشاد الشائع لصيام البالغين قبل التخدير هو ماذا؟',
            options: [
              'No solid food for 6-8 hours and no clear fluids for 2 hours',
              'No food or drink at all for 24 hours before any anaesthetic is given',
              'Only water allowed for 12 hours before surgery, no other fluids permitted',
              'Fasting is not needed at all for morning surgery lists in theatre',
            ],
            optionsAr: [
              'لا طعام صلب 6-8 ساعات ولا سوائل صافية لساعتين',
              'لا طعام ولا شراب إطلاقاً لـ24 ساعة قبل أي تخدير',
              'ماء فقط مسموح لـ12 ساعة قبل الجراحة دون سوائل',
              'لا صيام لجراحات الصباح إطلاقاً في قوائم العمليات',
            ],
            correctIndex: 0,
            explanation:
              'Standard guidance is 6-8 hours for solids and 2 hours for clear fluids, protecting against aspiration while avoiding unnecessary dehydration. The anaesthesia team’s own orders for the patient always take priority.',
            explanationAr:
              'الإرشاد القياسي 6-8 ساعات للطعام الصلب وساعتان للسوائل الصافية، حماية من الاستنشاق مع تجنب الجفاف غير اللازم. أوامر فريق التخدير الخاصة بالمريض تتقدم دائماً.',
          },
          {
            id: 'surg-q06',
            draft: true,
            question: 'Two hours after surgery, a patient’s pulse has climbed from 88 to 118 while blood pressure drifts downward. What does this pattern suggest?',
            questionAr: 'بعد الجراحة بساعتين، صعد نبض مريض من 88 إلى 118 بينما ينحدر ضغطه. ماذا يوحي هذا النمط؟',
            options: [
              'Normal recovery pattern expected after any operation done',
              'Bleeding until proven otherwise — escalate now',
              'Too much pain relief given, slowing circulation and raising pulse rate',
              'Anxiety about discharge home making pulse climb and pressure drift down',
            ],
            optionsAr: [
              'إفاقة طبيعية متوقعة بعد أي عملية تحت تخدير عام',
              'نزيف حتى يثبت العكس — صعّد الآن',
              'إفراط في المسكنات المعطاة يبطئ الدورة ويرفع النبض',
              'قلق من الخروج للمنزل يرفع النبض ويخفض الضغط',
            ],
            correctIndex: 1,
            explanation:
              'A rising pulse with drifting blood pressure is the classic early pattern of post-operative bleeding. Report the trend before the pressure falls: young patients compensate until they crash.',
            explanationAr:
              'نبض متصاعد مع ضغط منحدر هو النمط المبكر الكلاسيكي للنزيف بعد الجراحة. أبلغ عن الاتجاه قبل هبوط الضغط: المرضى الشباب يعوّضون حتى الانهيار.',
          },
          {
            id: 'surg-q07',
            draft: true,
            question: 'Which set of findings suggests a surgical wound infection?',
            questionAr: 'أي مجموعة نتائج توحي بعدوى جرح جراحي؟',
            options: [
              'A dry, sealed, pale wound edge healing cleanly after operation',
              'Redness, warmth, swelling, pus or fever',
              'A flat scar with mild itching as skin heals over weeks',
              'Bruising around the dressing from surgery itself noted early',
            ],
            optionsAr: [
              'حافة جرح جافة منغلقة شاحبة تلتئم نظيفة',
              'احمرار وسخونة وتورم وصديد أو حمى',
              'ندبة مستوية مع حكة خفيفة مع التئام الجلد',
              'كدمات حول الضماد من الجراحة نفسها مبكراً',
            ],
            correctIndex: 1,
            explanation:
              'Wound infection shows as spreading redness, warmth, swelling, pain, purulent discharge or fever. Wounds are inspected at every dressing change and any of these signs is reported and documented.',
            explanationAr:
              'عدوى الجرح تظهر باحمرار منتشر وسخونة وتورم وألم وإفراز صديدي أو حمى. تُفحص الجروح مع كل تغيير ضماد وأي من هذه العلامات يُبلَّغ ويُوثَّق.',
          },
          {
            id: 'surg-q08',
            draft: true,
            question: 'Early mobilisation after surgery mainly prevents which trio of complications?',
            questionAr: 'التحرك المبكر بعد الجراحة يقي أساساً من أي ثلاثية مضاعفات؟',
            options: [
              'Infection, bleeding and pain at the surgical wound site after operation',
              'Pneumonia, venous thromboembolism and ileus',
              'Scars, adhesions and hernias forming around the operation site later',
              'Fever, rash and itching caused by anaesthetic drugs used in theatre',
            ],
            optionsAr: [
              'العدوى والنزيف والألم في موقع الجرح الجراحي بعد العملية',
              'الالتهاب الرئوي والخثار الوريدي وانسداد الأمعاء',
              'الندبات والالتصاقات والفتق المتكون حول موقع العملية لاحقاً',
              'الحمى والطفح والحكة بسبب أدوية التخدير المستخدمة',
            ],
            correctIndex: 1,
            explanation:
              'Immobility after surgery drives chest infection, deep vein thrombosis and gut stasis. Sitting out of bed and short walks as soon as the team allows, with pain controlled enough to breathe deeply and cough, prevent all three.',
            explanationAr:
              'قلة الحركة بعد الجراحة تدفع لعدوى الصدر والخثار الوريدي العميق وركود الأمعاء. الجلوس خارج السرير ومشيات قصيرة فور سماح الفريق مع ضبط الألم بما يكفي للتنفس العميق والسعال يقي من الثلاثة.',
          },
          {
            id: 'surg-q09',
            draft: true,
            question: 'On the morning of surgery a patient says they no longer consent. The signed form is on the chart. What applies?',
            questionAr: 'صباح الجراحة يقول المريض إنه لم يعد موافقاً. النموذج الموقع في الملف. ما الذي يسري؟',
            options: [
              'The signed form overrules the spoken word, so surgery proceeds as originally planned today regardless',
              'The patient may withdraw consent at any time — the team must be told before anything proceeds',
              'Surgery proceeds if the family agrees, even though the patient has withdrawn consent now',
              'Consent is only verbal, so the signed form is void and family decides instead',
            ],
            optionsAr: [
              'النموذج الموقع يعلو على الكلمة المنطوقة فتجرى الجراحة كما خطط أصلاً',
              'يحق للمريض سحب الموافقة في أي وقت — ويجب إبلاغ الفريق قبل أي إجراء',
              'تُجرى الجراحة إذا وافق الأهل رغم سحب المريض موافقته الآن',
              'الموافقة شفهية فقط فالنموذج باطل والعائلة تقرر بدلاً منه',
            ],
            correctIndex: 1,
            explanation:
              'Consent is a continuing process, not a signature. Withdrawal at any point — even in the anaesthetic room — stops the procedure, and the surgical and anaesthesia teams are informed immediately.',
            explanationAr:
              'الموافقة عملية مستمرة لا توقيع. سحبها في أي لحظة — حتى في غرفة التخدير — يوقف الإجراء، ويُبلَّغ فريقا الجراحة والتخدير فوراً.',
          },
          {
            id: 'surg-q10',
            draft: true,
            question: 'Which is part of the nurse’s day-of-surgery final check?',
            questionAr: 'أي مما يلي جزء من فحص الممرض النهائي يوم الجراحة؟',
            options: [
              'Identity, allergy band, fasting status, consent, site marking and baseline vitals',
              'Choosing the suture material and instruments the surgeon will use in theatre today',
              'Confirming the surgeon parking space and theatre list order for the morning session',
              'Writing the discharge summary and follow up clinic letters before surgery starts',
            ],
            optionsAr: [
              'الهوية وسوار الحساسية وحالة الصيام والموافقة وتحديد الموقع والعلامات الحيوية الأساسية',
              'اختيار مادة الخياطة والأدوات التي سيستخدمها الجراح في غرفة العمليات اليوم صباحاً قبل البدء',
              'تأكيد موقف سيارة الجراح وترتيب قائمة العمليات الصباحية في غرفة العمليات',
              'كتابة ملخص الخروج وخطابات عيادة المتابعة قبل بدء الجراحة في العمليات',
            ],
            correctIndex: 0,
            explanation:
              'The final pre-theatre check confirms identity, allergy band, fasting, consent, site marking and baseline vitals, with dentures, jewellery and nail polish removed. A clear handover to the theatre team completes it.',
            explanationAr:
              'الفحص النهائي قبل العمليات يؤكد الهوية وسوار الحساسية والصيام والموافقة وتحديد الموقع والعلامات الحيوية، مع إزالة أطقم الأسنان والمجوهرات وطلاء الأظافر. ويكتمل بتسليم واضح لفريق العمليات.',
          },
        ],
      },
    ],
    decks: [
      {
        id: 'surg-deck-01',
        title: 'Perioperative Essentials',
        titleAr: 'أساسيات ما حول العمليات',
        description: '6 cards: pre-op checks, fasting, recovery and wound warning signs.',
        descriptionAr: '6 بطاقات: فحوصات ما قبل العملية والصيام والإفاقة وعلامات تحذير الجرح.',
        cards: [
          {
            id: 'surg-c01',
            front: 'What three things are confirmed before any surgery?',
            frontAr: 'ما الأشياء الثلاثة التي تُؤكَّد قبل أي جراحة؟',
            back: 'Patient identity, the planned procedure and the surgical site (site marking + WHO Surgical Safety Checklist).',
            backAr: 'هوية المريض والعملية المخططة وموقع الجراحة (تحديد الموقع + قائمة التحقق الجراحية لمنظمة الصحة العالمية).',
          },
          {
            id: 'surg-c02',
            front: 'Standard fasting rule before anaesthesia',
            frontAr: 'قاعدة الصيام القياسية قبل التخدير',
            back: 'No solid food 6–8 hours; clear fluids allowed up to 2 hours before, per local policy — protects against aspiration.',
            backAr: 'لا طعام صلب 6–8 ساعات؛ وسوائل صافية مسموحة حتى ساعتين قبل، حسب السياسة المحلية — للحماية من الاستنشاق.',
          },
          {
            id: 'surg-c03',
            front: 'Falling BP + rising pulse after surgery means?',
            frontAr: 'هبوط الضغط + تسارع النبض بعد الجراحة يعني؟',
            back: 'Possible bleeding — assess the site, drains and abdomen and escalate urgently.',
            backAr: 'احتمال نزيف — قيّم الموقع والأنابيب والبطن وصعّد بشكل عاجل.',
          },
          {
            id: 'surg-c04',
            front: 'Fever on day 1–2 after surgery is most often…',
            frontAr: 'الحمى في اليوم الأول أو الثاني بعد الجراحة غالباً…',
            back: 'Atelectasis — encourage deep breathing, coughing with wound support and early mobilisation.',
            backAr: 'انخماص رئوي — شجّع التنفس العميق والسعال مع دعم الجرح والحركة المبكرة.',
          },
          {
            id: 'surg-c05',
            front: 'Name four wound warning signs to report',
            frontAr: 'اذكر أربع علامات تحذير في الجرح يجب الإبلاغ عنها',
            back: 'Spreading redness, warmth/swelling with increasing pain, pus or odour, and wound edges opening (dehiscence).',
            backAr: 'احمرار منتشر، وسخونة/تورم مع ألم متزايد، وصديد أو رائحة، وانفتاح حواف الجرح (انفصال).',
          },
          {
            id: 'surg-c06',
            front: 'Technique for post-operative dressing changes',
            frontAr: 'تقنية تغيير الضماد بعد العملية',
            back: 'Hand hygiene + aseptic non-touch technique; document the wound\'s appearance every time.',
            backAr: 'نظافة اليدين + تقنية معقمة دون لمس؛ ووثّق مظهر الجرح في كل مرة.',
          },
        ],
      },
    ],
  },
  {
    id: 'onc',
    name: 'Oncology',
    nameAr: 'الأورام',
    tagline: 'Safe chemotherapy care and comfort through the journey',
    taglineAr: 'رعاية آمنة للعلاج الكيميائي وراحة طوال الرحلة',
    description:
      'Oncology nursing combines treatment safety with human support: understanding cancer basics and staging language, handling chemotherapy safely, spotting dangerous side effects early, and controlling symptoms at every stage including palliative care. This track is the front door to the full pathway below: 22 real lessons in 7 stages, with quizzes and flashcards linked at every stage.',
    descriptionAr:
      'تمريض الأورام يجمع بين سلامة العلاج والدعم الإنساني: فهم أساسيات السرطان ولغة المراحل، والتعامل الآمن مع العلاج الكيميائي، واكتشاف الآثار الجانبية الخطيرة مبكراً، والسيطرة على الأعراض في كل مرحلة بما فيها الرعاية التلطيفية. هذا المسار هو الباب الأمامي للمسار الكامل أسفله: 22 درساً حقيقياً في 7 مراحل، مع اختبارات وبطاقات مرتبطة في كل مرحلة.',
    standards: ['ICN', 'QSEN', 'NCLEX', 'WHO'],
    lessons: [
      {
        id: 'onc-01',
        level: 15,
        levelName: 'Specialty',
        unit: 'Oncology',
        title: 'Chemotherapy Safety and Side Effects',
        subtitle: 'Safe handling, extravasation and the febrile neutropenia emergency',
        subtitleAr: 'التعامل الآمن والتسرب خارج الوريد وطارئ الحمى مع نقص العدلات',
        durationMin: 20,
        quizSetId: 'onc-quiz-01',
        sections: [
          {
            title: 'Safe administration',
            titleAr: 'الإعطاء الآمن',
            bodyEn:
              'Chemotherapy is dangerous to receive and dangerous to handle. Before each dose: two identifiers, the right drug at the right dose against the protocol, current blood counts (many regimens need an adequate neutrophil count), and functioning venous access — central lines are preferred for vesicant drugs. Nurses who prepare or give chemotherapy use personal protective equipment: chemotherapy-tested gloves, gown and eye protection. Body fluids of treated patients stay hazardous for about 48 hours after treatment; use gloves and double flushing per policy.',
            bodyAr:
              'العلاج الكيميائي خطير على المريض وخطير في التعامل. قبل كل جرعة: معرّفان، والدواء الصحيح بالجرعة الصحيحة حسب البروتوكول، وتعداد دم حديث (كثير من الأنظمة تحتاج عدد عدلات كافياً)، ووصول وريدي سليم — والخطوط المركزية مفضلة للأدوية الحارقة. الممرضات اللواتي يحضّرن أو يعطين العلاج الكيميائي يستخدمن معدات الوقاية: قفازات مختبرة للكيماوي ورداء وواقي عيون. سوائل جسم المرضى المعالجين تظل خطرة حوالي 48 ساعة بعد العلاج؛ استخدم القفازات والغسل المزدوج حسب السياسة.',
            keyPoints: [
              'Two identifiers, right drug and dose, current blood counts',
              'PPE for anyone preparing or giving chemotherapy',
              'Body fluids stay hazardous for about 48 hours',
            ],
            keyPointsAr: [
              'معرّفان ودواء وجرعة صحيحة وتعداد دم حديث',
              'معدات وقاية لكل من يحضّر أو يعطي العلاج الكيميائي',
              'سوائل الجسم تظل خطرة حوالي 48 ساعة',
            ],
          },
          {
            title: 'Extravasation and febrile neutropenia',
            titleAr: 'التسرب خارج الوريد والحمى مع نقص العدلات',
            bodyEn:
              'Extravasation — vesicant drug leaking out of the vein — can destroy tissue. Signs: pain, burning, swelling or redness at the site, or no blood return. Stop the infusion immediately, keep the cannula in place and aspirate if possible, then follow the drug-specific protocol (warm or cold compress, antidote where one exists) and document. The killer complication is febrile neutropenia: a single temperature of 38.3°C or higher, or 38.0°C sustained, in a patient with low neutrophils is an emergency — cultures and broad-spectrum antibiotics should start within one hour, following the sepsis pathway.',
            bodyAr:
              'التسرب خارج الوريد — تسرب دواء حارق خارج الوريد — يمكن أن يدمّر الأنسجة. علاماته: ألم أو حرقان أو تورم أو احمرار في الموقع، أو غياب رجوع الدم. أوقف التسريب فوراً، وأبقِ القنية مكانها واشفط إن أمكن، ثم اتبع بروتوكول الدواء المحدد (كمادة دافئة أو باردة، وترياق حيث يوجد) ووثّق. المضاعفة القاتلة هي الحمى مع نقص العدلات: حرارة 38.3 درجة أو أكثر، أو 38.0 مستمرة، في مريض عدلاته منخفضة هي حالة طارئة — تُؤخذ المزارع ويبدأ المضاد الحيوي واسع الطيف خلال ساعة واحدة، باتباع مسار الإنتان.',
            keyPoints: [
              'Extravasation: stop infusion, keep cannula, aspirate, protocol',
              'Fever 38.3°C with low neutrophils is an emergency',
              'Antibiotics within one hour for febrile neutropenia',
            ],
            keyPointsAr: [
              'التسرب: أوقف التسريب وأبقِ القنية واشفط واتبع البروتوكول',
              'حرارة 38.3 مع نقص العدلات حالة طارئة',
              'المضاد الحيوي خلال ساعة واحدة للحمى مع نقص العدلات',
            ],
          },
          {
            title: 'Protecting yourself and the patient',
            titleAr: 'حماية نفسك والمريض',
            draft: true,
            bodyEn:
              'Chemotherapy drugs are hazardous to handle. Wear chemotherapy-tested gloves and a gown when preparing or giving them and when handling the patient\'s vomit, urine or stool for roughly 48 hours after a dose — body fluids can contain active drug. Use closed-system transfer devices where available, never crush or split cytotoxic tablets, and treat every spill with a chemotherapy spill kit. For the patient, check venous access carefully before and during infusion: extravasation of a vesicant drug can destroy tissue, so pain, swelling or a lost blood return means stop the infusion immediately.',
            bodyAr:
              'أدوية العلاج الكيميائي خطرة عند التعامل معها. البس قفازات مخصصة للكيماوي ورداءً عند تحضيرها أو إعطائها وعند التعامل مع قيء المريض أو بوله أو برازه لنحو 48 ساعة بعد الجرعة — فسوائل الجسم قد تحوي الدواء الفعال. استخدم أنظمة النقل المغلقة حيث توفرت، ولا تسحق الأقراص السامة للخلايا أبداً، وتعامل مع أي انسكاب بحقيبة مخصصة. وللمريض: افحص الوصول الوريدي قبل التسريب وأثناءه — فتسرّب الدواء الحارق خارج الوريد قد يدمر الأنسجة، وأي ألم أو تورم أو فقدان رجعان الدم يعني أوقف التسريب فوراً.',
            keyPoints: [
              'Chemo gloves and gown for handling drug and body fluids (~48 h)',
              'Never crush cytotoxic tablets; use spill kits',
              'Pain, swelling or lost blood return: stop the infusion',
            ],
            keyPointsAr: [
              'قفازات ورداء للتعامل مع الدواء وسوائل الجسم نحو 48 ساعة',
              'لا تسحق أقراص العلاج الكيميائي أبداً',
              'ألم أو تورم أو فقدان رجعان الدم: أوقف التسريب فوراً',
            ],
          },
          {
            title: 'Side effects nurses watch for',
            titleAr: 'الأعراض الجانبية التي يراقبها الممرض',
            draft: true,
            bodyEn:
              'Chemotherapy hits fast-dividing cells, so its familiar side effects follow the body\'s fastest tissues. Bone marrow: neutropenia means infection risk — neutropenic precautions, hand hygiene and reporting a single temperature spike, which can be the only sign of sepsis. Gut: nausea and vomiting are controlled best by giving antiemetics before they start, and mucositis needs gentle mouth care and soft food. Hair follicles: alopecia is temporary but distressing, so acknowledge it. Fatigue accumulates across cycles. Document onset and severity of each effect — the oncologist adjusts the next cycle on your observations.',
            bodyAr:
              'العلاج الكيميائي يصيب الخلايا سريعة الانقسام لذا تتبع أعراضه أنسجة الجسم الأسرع. نخاع العظم: قلة العدلات تعني خطر العدوى — احتياطات قلة العدلات ونظافة اليدين والإبلاغ عن أي ارتفاع حرارة فقد يكون العلامة الوحيدة للإنتان. الجهاز الهضمي: الغثيان يُضبط أفضل بإعطاء مضادات القيء قبل بدئه، والتهاب الغشاء المخاطي يحتاج عناية فموية لطيفة وطعاماً ليناً. تساقط الشعر مؤقت لكنه مؤلم نفسياً فاعترف بأثره. وثّق بدء كل عرض وشدته — فطبيب الأورام يعدّل الدورة التالية بناءً على ملاحظاتك.',
            keyPoints: [
              'Neutropenia: one fever can be the only sign of sepsis',
              'Give antiemetics before nausea starts',
              'Document onset and severity — it shapes the next cycle',
            ],
            keyPointsAr: [
              'قلة العدلات: حمى واحدة قد تكون العلامة الوحيدة للإنتان',
              'أعطِ مضادات القيء قبل بدء الغثيان',
              'وثّق بدء الأعراض وشدتها فهي تشكّل الدورة التالية',
            ],
          },
        ],
      },
      {
        id: 'onc-02',
        level: 15,
        levelName: 'Specialty',
        unit: 'Oncology',
        title: 'Palliative Symptom Control and Family Support',
        subtitle: 'Pain, nausea, breathlessness and honest conversations',
        subtitleAr: 'الألم والغثيان وضيق التنفس والمحادثات الصادقة',
        durationMin: 18,
        quizSetId: 'onc-quiz-01',
        sections: [
          {
            title: 'Controlling the common symptoms',
            titleAr: 'السيطرة على الأعراض الشائعة',
            bodyEn:
              'Palliative care is active care: comfort is a treatment goal at every stage, not only at the end of life. Pain: assess with a scale the patient understands, give analgesia by the WHO ladder — non-opioid, then weak opioid, then strong opioid — by the clock, not only on request. Nausea: antiemetics before chemotherapy where ordered, small frequent meals, and review the cause (drugs, constipation, anxiety). Breathlessness: position upright, cool moving air, pacing of activity, and low-dose opioids where prescribed. Constipation from opioids is predictable — start a laxative with the opioid, not after three days.',
            bodyAr:
              'الرعاية التلطيفية رعاية فعّالة: الراحة هدف علاجي في كل مرحلة، وليس فقط في نهاية العمر. الألم: قيّمه بمقياس يفهمه المريض، وأعطِ المسكنات حسب سلم منظمة الصحة العالمية — غير أفيوني ثم أفيوني ضعيف ثم أفيوني قوي — بالساعة المجدولة لا عند الطلب فقط. الغثيان: مضادات القيء قبل العلاج الكيميائي حيث تُطلب، ووجبات صغيرة متكررة، ومراجعة السبب (أدوية، إمساك، قلق). ضيق التنفس: وضعية قائمة وهواء بارد متحرك وتنظيم النشاط، وأفيونات بجرعة منخفضة حيث تُوصف. الإمساك من الأفيونات متوقع — ابدأ المليّن مع الأفيوني، وليس بعد ثلاثة أيام.',
            keyPoints: [
              'Comfort is a treatment goal at every stage',
              'Analgesia by the WHO ladder, by the clock',
              'Start a laxative with the opioid — not days later',
            ],
            keyPointsAr: [
              'الراحة هدف علاجي في كل مرحلة',
              'المسكنات حسب سلم منظمة الصحة العالمية وبالساعة المجدولة',
              'ابدأ المليّن مع الأفيوني — وليس بعد أيام',
            ],
          },
          {
            title: 'Supporting patients and families',
            titleAr: 'دعم المرضى والأهالي',
            bodyEn:
              'Honest, kind communication is a clinical skill. Ask what the patient already understands and what they want to know before explaining — most people tell you how much truth they can carry. Breaking bad news follows a structure such as SPIKES: private Setting, assess Perception, ask for Invitation, give Knowledge in small pieces, respond to Emotion, agree a Strategy and summary. Families need information, involvement in care and permission to rest; watch for exhaustion and complicated grief. Advocacy is part of the ICN code: the patient\'s wishes — including refusing treatment — are documented and respected.',
            bodyAr:
              'التواصل الصادق والرحيم مهارة سريرية. اسأل عما يفهمه المريض بالفعل وما يريد معرفته قبل الشرح — فأغلب الناس يخبرونك بمقدار الحقيقة الذي يحتملونه. إيصال الأخبار السيئة يتبع هيكلاً مثل SPIKES: مكان خاص، وتقييم الإدراك، وطلب الإذن، وإعطاء المعرفة على دفعات صغيرة، والاستجابة للمشاعر، والاتفاق على استراتيجية وملخص. الأهالي يحتاجون معلومات ومشاركة في الرعاية وإذناً بالراحة؛ راقب الإنهاك والحزن المعقد. المناصرة جزء من ميثاق المجلس الدولي للتمريض: رغبات المريض — بما فيها رفض العلاج — تُوثَّق وتُحترَم.',
            keyPoints: [
              'Ask what the patient understands and wants to know first',
              'SPIKES structures breaking bad news',
              'The patient\'s wishes are documented and respected',
            ],
            keyPointsAr: [
              'اسأل أولاً عما يفهمه المريض ويريد معرفته',
              'SPIKES ينظّم إيصال الأخبار السيئة',
              'رغبات المريض تُوثَّق وتُحترَم',
            ],
          },
          {
            title: 'Pain management principles in palliative care',
            titleAr: 'مبادئ ضبط الألم في الرعاية التلطيفية',
            draft: true,
            bodyEn:
              'Palliative pain control follows the WHO analgesic ladder: start with non-opioids, add weak then strong opioids as pain demands, and use adjuvants — drugs like gabapentin for nerve pain — at every step. Give analgesia by the clock, not only on request; scheduled dosing keeps pain down, with extra breakthrough doses for the pain that escapes between them. Opioid fears are common and mostly misplaced at end of life: addiction is not the concern here, respiratory depression is rare with careful titration, and untreated pain harms more than the medicine. Assess pain with a scale the patient can use, and believe the patient\'s number — pain is what the patient says it is.',
            bodyAr:
              'ضبط الألم التلطيفي يتبع سُلّم منظمة الصحة العالمية: ابدأ بغير الأفيونات، ثم أضف الأفيونات الضعيفة فالقوية حسب الحاجة، واستخدم الأدوية المساعدة — كالجابابنتين لألم الأعصاب — في كل درجة. أعطِ المسكنات بجدول ثابت لا عند الطلب فقط؛ فالجرعات المجدولة تُبقي الألم منخفضاً مع جرعات إضافية للألم المتسلل بينها. مخاوف الأفيونات شائعة وغالباً مبالغ فيها في نهاية العمر: الإدمان ليس الشاغل هنا، وتثبيط التنفس نادر مع المعايرة الحذرة، والألم غير المعالج يضر أكثر من الدواء. قيّم الألم بمقياس يستطيع المريض استخدامه وصدّق رقمه — الألم ما يقوله المريض.',
            keyPoints: [
              'WHO ladder: non-opioid, weak opioid, strong opioid, plus adjuvants',
              'By the clock, with breakthrough doses for escaping pain',
              'Believe the patient\'s number — pain is what they say it is',
            ],
            keyPointsAr: [
              'سلّم الصحة العالمية: غير أفيوني ثم ضعيف ثم قوي مع مساعدات',
              'بجدول ثابت مع جرعات للألم المتسلل',
              'صدّق رقم المريض — الألم ما يقوله المريض',
            ],
          },
          {
            title: 'Honest conversations and advance care planning',
            titleAr: 'المحادثات الصادقة والتخطيط المسبق للرعاية',
            draft: true,
            bodyEn:
              'Families remember how news was given long after they forget the words. Good communication is structured: find out what the patient already understands, ask how much they want to know, then give information in small pieces with plain words, silence allowed, and check understanding before moving on. Advance care planning records what matters to the patient while they can still say it — preferred place of care, ceilings of treatment, resuscitation decisions — and it changes: revisit it as the illness moves. Hope is not the enemy of honesty; you can be truthful about the disease and still protect what the patient is hoping for, which is often time, comfort or one more family event.',
            bodyAr:
              'تتذكر العائلات كيف أُعطيت الأخبار بعد نسيان الكلمات بزمن طويل. التواصل الجيد منظم: اعرف ما يفهمه المريض أصلاً، واسأل كم يريد أن يعرف، ثم أعطِ المعلومات قطعاً صغيرة بكلمات بسيطة وسماحاً بالصمت، وتحقق من الفهم قبل المتابعة. التخطيط المسبق للرعاية يسجل ما يهم المريض وهو قادر على قوله — مكان الرعاية المفضل وحدود العلاج وقرارات الإنعاش — وهو يتغير: أعد النظر فيه مع تقدم المرض. الأمل ليس عدو الصدق؛ يمكنك أن تصدق عن المرض وتحمي ما يأمله المريض، وهو غالباً الوقت أو الراحة أو مناسبة عائلية أخرى.',
            keyPoints: [
              'Ask what they know and how much they want to know first',
              'Advance care plans are revisited as illness changes',
              'Honesty and hope can coexist',
            ],
            keyPointsAr: [
              'اسأل أولاً ما يعرفه وكم يريد أن يعرف',
              'خطط الرعاية المسبقة تُراجع مع تغير المرض',
              'الصدق والأمل يمكن أن يجتمعا',
            ],
          },
        ],
      },
    ],
    quizSets: [
      {
        id: 'onc-quiz-01',
        title: 'Oncology Nursing Quiz',
        titleAr: 'اختبار تمريض الأورام',
        description: '10 questions on chemotherapy safety, emergencies and palliative care.',
        descriptionAr: '10 أسئلة عن سلامة العلاج الكيميائي والطوارئ والرعاية التلطيفية.',
        category: 'Specialty Quiz',
        level: 15,
        questions: [
          {
            id: 'onc-q01',
            question: 'During a vesicant chemotherapy infusion the patient reports burning and swelling at the cannula site. What is the first action?',
            questionAr: 'أثناء تسريب علاج كيميائي حارق يشكو المريض من حرقان وتورم عند موقع القنية. ما أول إجراء؟',
            options: [
              'Slow the infusion and reassess in 30 minutes',
              'Stop the infusion immediately and keep the cannula in place',
              'Remove the cannula and apply pressure',
              'Flush the line with saline to dilute the drug',
            ],
            optionsAr: [
              'أبطئ التسريب وأعد التقييم بعد 30 دقيقة',
              'أوقف التسريب فوراً وأبقِ القنية مكانها',
              'أزل القنية واضغط على الموقع',
              'اغسل الخط بالمحلول الملحي لتخفيف الدواء',
            ],
            correctIndex: 1,
            explanation:
              'Suspected extravasation: stop the infusion immediately, keep the cannula in place and aspirate residual drug if possible, then follow the drug-specific protocol. Removing the cannula first loses the aspiration route; flushing or continuing pushes more drug into the tissue.',
            explanationAr:
              'عند الاشتباه بالتسرب خارج الوريد: أوقف التسريب فوراً وأبقِ القنية مكانها واشفط الدواء المتبقي إن أمكن، ثم اتبع بروتوكول الدواء المحدد. إزالة القنية أولاً تفقد مسار الشفط؛ والغسل أو الاستمرار يدفع مزيداً من الدواء إلى الأنسجة.',
          },
          {
            id: 'onc-q02',
            question: 'A chemotherapy patient at home calls: temperature 38.4°C, day 8 after treatment. What is the correct advice?',
            questionAr: 'مريض علاج كيميائي في المنزل يتصل: حرارة 38.4 درجة، في اليوم الثامن بعد العلاج. ما النصيحة الصحيحة؟',
            options: [
              'Take paracetamol at home and call back only if fever continues for several more days',
              'Rest at home and increase fluids; recheck temperature tomorrow morning before calling anyone',
              'Come in now — this may be febrile neutropenia and needs antibiotics within the hour',
              'Book a routine appointment next week at clinic and wait until then for review',
            ],
            optionsAr: [
              'خذ باراسيتامول بالمنزل واتصل فقط إن استمرت الحمى أياماً أخرى متتالية دون تحسن',
              'استرح بالمنزل وأكثر من السوائل؛ أعد القياس غداً قبل الاتصال',
              'تعال الآن — قد تكون حمى مع نقص عدلات وتحتاج مضاداً حيوياً خلال الساعة',
              'احجز موعداً روتينياً الأسبوع القادم بالعيادة وانتظر حتى ذلك الحين',
            ],
            correctIndex: 2,
            explanation:
              'A single temperature of 38.3°C or more in a chemotherapy patient is febrile neutropenia until proven otherwise — a medical emergency. The neutrophil nadir is often 7–14 days after treatment. Assessment, cultures and broad-spectrum antibiotics within one hour save lives.',
            explanationAr:
              'حرارة واحدة 38.3 درجة أو أكثر في مريض علاج كيميائي تعتبر حمى مع نقص عدلات حتى يثبت العكس — وهي حالة طارئة. الحضيض الأدنى للعدلات غالباً بين 7–14 يوماً بعد العلاج. التقييم والمزارع والمضاد الحيوي واسع الطيف خلال ساعة واحدة ينقذ الأرواح.',
          },
          {
            id: 'onc-q03',
            question: 'A patient starting opioids for cancer pain should routinely also start what?',
            questionAr: 'مريض يبدأ الأفيونات لألم السرطان يجب أن يبدأ معها روتينياً ماذا؟',
            options: [
              'An antiemetic for life',
              'A stimulant laxative',
              'A daily antibiotic',
              'An antacid infusion',
            ],
            optionsAr: [
              'مضاد قيء مدى الحياة',
              'مليّن منبّه',
              'مضاد حيوي يومي',
              'تسريب مضاد حموضة',
            ],
            correctIndex: 1,
            explanation:
              'Opioid-induced constipation is predictable and does not resolve with tolerance. A laxative starts with the opioid, alongside fluids and mobility where possible — not after the patient has suffered for days.',
            explanationAr:
              'الإمساك الناتج عن الأفيونات متوقع ولا يزول مع التعود. يبدأ المليّن مع الأفيوني، مع السوائل والحركة حيث أمكن — وليس بعد أن يعاني المريض لأيام.',
          },
          {
            id: 'onc-q04',
            question: 'Before explaining a scan result, the SPIKES approach starts with which two steps?',
            questionAr: 'قبل شرح نتيجة فحص، بأي خطوتين يبدأ منهج SPIKES؟',
            options: [
              'Give all Knowledge, then summarise',
              'Set a private Setting and assess the patient\'s Perception',
              'Respond to Emotion, then Strategy',
              'Invite the family, then give Knowledge',
            ],
            optionsAr: [
              'أعطِ كل المعرفة ثم لخّص',
              'هيّئ مكاناً خاصاً وقيّم إدراك المريض',
              'استجب للمشاعر ثم ضع استراتيجية',
              'ادعُ الأهل ثم أعطِ المعرفة',
            ],
            correctIndex: 1,
            explanation:
              'SPIKES order: Setting (private, seated), Perception (what does the patient understand?), Invitation (how much do they want to know?), Knowledge (small chunks), Emotion (respond with empathy), Strategy and summary.',
            explanationAr:
              'ترتيب SPIKES: المكان (خاص وجالس)، والإدراك (ماذا يفهم المريض؟)، والإذن (كم يريد أن يعرف؟)، والمعرفة (دفعات صغيرة)، والمشاعر (الاستجابة بتعاطف)، والاستراتيجية والملخص.',
          },
          {
            id: 'onc-q05',
            draft: true,
            question: 'A patient on chemotherapy develops a single temperature of 38.3 °C ten days after treatment. Why does the nurse escalate immediately?',
            questionAr: 'مريض على علاج كيميائي تظهر لديه حرارة 38.3 درجة بعد عشرة أيام من العلاج. لماذا تصعّد الممرضة فوراً؟',
            options: [
              'Fever is normal and expected at this stage after every chemotherapy treatment cycle',
              'In neutropenia one fever can be the only sign of sepsis',
              'The thermometer is unreliable at home, so fever readings can safely be ignored',
              'It means the cancer is spreading rapidly to other organs in the body',
            ],
            optionsAr: [
              'الحمى طبيعية ومتوقعة في هذه المرحلة بعد كل دورة علاج كيميائي',
              'في قلة العدلات قد تكون حمى واحدة العلامة الوحيدة للإنتان',
              'مقياس الحرارة غير موثوق بالمنزل لذا يمكن تجاهل قراءات الحمى',
              'تعني انتشار السرطان بسرعة لأعضاء أخرى في الجسم',
            ],
            correctIndex: 1,
            explanation:
              'Around 7-14 days after chemotherapy the white count is lowest. With few neutrophils the usual signs of infection are absent, so a single fever can be the only warning of neutropenic sepsis — a medical emergency.',
            explanationAr:
              'حوالي 7-14 يوماً بعد العلاج الكيميائي يكون عدد الكريات البيض في أدناه. مع قلة العدلات تغيب علامات العدوى المعتادة، فقد تكون حمى واحدة الإنذار الوحيد لإنتان قلة العدلات — وهو طارئة طبية.',
          },
          {
            id: 'onc-q06',
            draft: true,
            question: 'When giving chemotherapy or handling the patient’s vomit or urine for about 48 hours after a dose, the nurse wears what?',
            questionAr: 'عند إعطاء العلاج الكيميائي أو التعامل مع قيء المريض أو بوله لنحو 48 ساعة بعد الجرعة، ماذا تلبس الممرضة؟',
            options: [
              'No protection — it is only a drug',
              'Chemotherapy-tested gloves and a gown',
              'A sterile theatre gown and full face shield',
              'Double surgical masks only',
            ],
            optionsAr: [
              'لا حماية — هو مجرد دواء',
              'قفازات مخصصة للكيماوي ورداء',
              'رداء عمليات معقم وواقي وجه كامل',
              'كمامتان جراحيتان فقط',
            ],
            correctIndex: 1,
            explanation:
              'Chemotherapy drugs are hazardous, and body fluids can contain active drug for roughly 48 hours. Chemotherapy-tested gloves and a gown protect the nurse during administration and body-fluid handling; spills need a spill kit.',
            explanationAr:
              'أدوية العلاج الكيميائي خطرة، وسوائل الجسم قد تحوي الدواء الفعال نحو 48 ساعة. القفازات المخصصة والرداء يحميان الممرضة أثناء الإعطاء والتعامل مع السوائل؛ والانسكابات تحتاج حقيبة مخصصة.',
          },
          {
            id: 'onc-q07',
            draft: true,
            question: 'During a chemotherapy infusion the patient reports burning pain at the cannula site and the area looks swollen. What is the immediate action?',
            questionAr: 'أثناء تسريب علاج كيميائي يشكو المريض ألماً حارقاً عند القنية وتبدو المنطقة متورمة. ما الإجراء الفوري؟',
            options: [
              'Slow the infusion rate down and continue watching the site for further swelling',
              'Stop the infusion immediately — possible extravasation',
              'Flush the line with extra saline to clear the drug through the vein',
              'Apply firm pressure to the area to stop the swelling getting any worse',
            ],
            optionsAr: [
              'بطّئ التسريب وواصل مراقبة الموقع بحثاً عن مزيد من التورم',
              'أوقف التسريب فوراً — احتمال تسرّب خارج الوريد',
              'اغسل الخط بمحلول إضافي لتمرير الدواء عبر الوريد',
              'اضغط على المنطقة بقوة لوقف التورم من التفاقم',
            ],
            correctIndex: 1,
            explanation:
              'Pain, burning, swelling or a lost blood return during a vesicant infusion suggests extravasation — drug leaking into tissue, which can destroy it. The infusion stops immediately and the extravasation protocol begins.',
            explanationAr:
              'الألم أو الحرقان أو التورم أو فقدان رجعان الدم أثناء تسريب دواء حارق يوحي بالتسرب خارج الوريد — تسرّب الدواء للنسيج وقد يدمره. يتوقف التسريب فوراً ويبدأ بروتوكول التسرب.',
          },
          {
            id: 'onc-q08',
            draft: true,
            question: 'The best time to give a scheduled antiemetic to a chemotherapy patient is when?',
            questionAr: 'أفضل وقت لإعطاء مضاد القيء المجدول لمريض علاج كيميائي هو متى؟',
            options: [
              'After the third vomit',
              'Before nausea starts',
              'Only at night',
              'After every meal',
            ],
            optionsAr: [
              'بعد القيء الثالث',
              'قبل بدء الغثيان',
              'في الليل فقط',
              'بعد كل وجبة',
            ],
            correctIndex: 1,
            explanation:
              'Antiemetics work best preventively: scheduled doses before nausea starts control it far better than chasing established vomiting. Breakthrough doses still cover the nausea that escapes.',
            explanationAr:
              'مضادات القيء تعمل أفضل وقائياً: الجرعات المجدولة قبل بدء الغثيان تضبطه أفضل بكثير من ملاحقة قيء قائم. الجرعات الإضافية تغطي الغثيان المتسلل.',
          },
          {
            id: 'onc-q09',
            draft: true,
            question: 'A patient with painful mouth ulcers on chemotherapy needs which mouth care approach?',
            questionAr: 'مريض بقرحات فموية مؤلمة على العلاج الكيميائي يحتاج أي نهج عناية فموية؟',
            options: [
              'No mouth care until they heal',
              'Gentle, regular mouth care with a soft brush and soft food',
              'Strong alcohol mouthwash four times daily',
              'Toothbrushing is stopped completely',
            ],
            optionsAr: [
              'لا عناية فموية حتى تشفى',
              'عناية فموية لطيفة منتظمة بفرشاة ناعمة وطعام لين',
              'غسول فم كحولي قوي أربع مرات يومياً',
              'يُوقف تنظيف الأسنان تماماً',
            ],
            correctIndex: 1,
            explanation:
              'Mucositis care is gentle and regular: soft brush or sponges, bland rinses as prescribed, soft non-irritating food, and analgesia before meals. Alcohol-based washes and rough brushing worsen the pain and damage.',
            explanationAr:
              'عناية التهاب الغشاء المخاطي لطيفة ومنتظمة: فرشاة ناعمة أو إسفنج وغرغرات لطيفة حسب الوصفة وطعام لين غير مهيج ومسكنات قبل الوجبات. الغسول الكحولي والتنظيف الخشن يزيدان الألم والضرر.',
          },
          {
            id: 'onc-q10',
            draft: true,
            question: 'In palliative care, regular opioid analgesia is given how?',
            questionAr: 'في الرعاية التلطيفية، كيف يُعطى المسكن الأفيوني المنتظم؟',
            options: [
              'Only when the patient asks twice and pain is clearly severe and uncontrolled',
              'By the clock, with breakthrough doses for escaping pain',
              'Only at night so the patient sleeps through without waking in pain',
              'Once a week to avoid dependence developing on opioid pain medicines used',
            ],
            optionsAr: [
              'فقط عندما يطلب المريض مرتين والألم شديد وغير مسيطر',
              'بجدول ثابت مع جرعات إضافية للألم المتسلل',
              'في الليل فقط لينام المريض دون استيقاظ بألم',
              'مرة أسبوعياً لتجنب الاعتماد على أدوية أفيونية للألم',
            ],
            correctIndex: 1,
            explanation:
              'Scheduled by-the-clock dosing keeps pain down; waiting for requests lets pain break through and then needs larger doses to control. Breakthrough doses cover escapes, and the regular dose is reviewed from how many are used.',
            explanationAr:
              'الجرعات المجدولة الثابتة تُبقي الألم منخفضاً؛ انتظار الطلبات يسمح بتسلل الألم ثم يحتاج جرعات أكبر للضبط. الجرعات الإضافية تغطي التسلل، وتُراجع الجرعة المنتظمة من عدد ما استُخدم منها.',
          },
        ],
      },
    ],
    decks: [
      {
        id: 'onc-deck-01',
        title: 'Oncology Essentials',
        titleAr: 'أساسيات الأورام',
        description: '6 cards: chemo safety, extravasation, febrile neutropenia and comfort care.',
        descriptionAr: '6 بطاقات: سلامة الكيماوي والتسرب والحمى مع نقص العدلات ورعاية الراحة.',
        cards: [
          {
            id: 'onc-c01',
            front: 'Three checks before every chemotherapy dose',
            frontAr: 'ثلاثة فحوصات قبل كل جرعة علاج كيميائي',
            back: 'Two patient identifiers, drug and dose against the protocol, and current blood counts (neutrophils).',
            backAr: 'معرّفان للمريض، والدواء والجرعة حسب البروتوكول، وتعداد دم حديث (العدلات).',
          },
          {
            id: 'onc-c02',
            front: 'How long are body fluids hazardous after chemotherapy?',
            frontAr: 'كم تظل سوائل الجسم خطرة بعد العلاج الكيميائي؟',
            back: 'About 48 hours — gloves and double flushing per policy.',
            backAr: 'حوالي 48 ساعة — قفازات وغسل مزدوج حسب السياسة.',
          },
          {
            id: 'onc-c03',
            front: 'First action in suspected extravasation',
            frontAr: 'أول إجراء عند الاشتباه بالتسرب خارج الوريد',
            back: 'Stop the infusion immediately, keep the cannula, aspirate if possible, then follow the drug-specific protocol and document.',
            backAr: 'أوقف التسريب فوراً، وأبقِ القنية، واشفط إن أمكن، ثم اتبع بروتوكول الدواء المحدد ووثّق.',
          },
          {
            id: 'onc-c04',
            front: 'Define the febrile neutropenia emergency',
            frontAr: 'عرّف طارئ الحمى مع نقص العدلات',
            back: 'Temp ≥38.3°C (or 38.0°C sustained) with low neutrophils — cultures and broad-spectrum antibiotics within 1 hour.',
            backAr: 'حرارة ≥38.3 درجة (أو 38.0 مستمرة) مع عدلات منخفضة — مزارع ومضاد حيوي واسع الطيف خلال ساعة.',
          },
          {
            id: 'onc-c05',
            front: 'WHO analgesic ladder order',
            frontAr: 'ترتيب سلم المسكنات لمنظمة الصحة العالمية',
            back: 'Non-opioid → weak opioid → strong opioid, given by the clock, not only on request.',
            backAr: 'غير أفيوني ← أفيوني ضعيف ← أفيوني قوي، يُعطى بالساعة المجدولة لا عند الطلب فقط.',
          },
          {
            id: 'onc-c06',
            front: 'SPIKES steps for breaking bad news',
            frontAr: 'خطوات SPIKES لإيصال الأخبار السيئة',
            back: 'Setting, Perception, Invitation, Knowledge, Emotion, Strategy/summary.',
            backAr: 'المكان، والإدراك، والإذن، والمعرفة، والمشاعر، والاستراتيجية/الملخص.',
          },
        ],
      },
    ],
  },
];
