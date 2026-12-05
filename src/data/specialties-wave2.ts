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
      'Perioperative nursing follows the patient through the whole surgical journey: preparing them safely, protecting them in theatre, and catching complications early in recovery. This track covers pre-operative assessment and preparation, post-operative monitoring, and wound care with infection prevention.',
    descriptionAr:
      'تمريض ما حول العمليات يرافق المريض في رحلة الجراحة كلها: تجهيزه بأمان، وحمايته في غرفة العمليات، واكتشاف المضاعفات مبكراً في الإفاقة. يغطي هذا المسار التقييم والتحضير قبل العملية، والمتابعة بعدها، والعناية بالجروح والوقاية من العدوى.',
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
        ],
      },
    ],
    quizSets: [
      {
        id: 'surg-quiz-01',
        title: 'Perioperative Nursing Quiz',
        titleAr: 'اختبار تمريض ما حول العمليات',
        description: '4 questions on pre-op preparation, recovery monitoring and wound care.',
        descriptionAr: '4 أسئلة عن التحضير قبل العملية ومتابعة الإفاقة والعناية بالجروح.',
        category: 'Specialty Quiz',
        level: 8,
        questions: [
          {
            id: 'surg-q01',
            question: 'A pre-operative patient says they are no longer sure they want the operation, though consent was signed yesterday. What should the nurse do first?',
            questionAr: 'مريض قبل العملية يقول إنه لم يعد متأكداً من رغبته في الجراحة رغم توقيع الموافقة أمس. ما أول ما يجب أن يفعله الممرض؟',
            options: [
              'Reassure the patient that the surgeon is excellent and proceed',
              'Report the doubt to the surgical team before the patient goes to theatre',
              'Ask the family to convince the patient',
              'Document that consent was signed and continue preparation',
            ],
            optionsAr: [
              'طمأن المريض بأن الجراح ممتاز وأكمل الإجراءات',
              'أبلغ الفريق الجراحي بالشك قبل ذهاب المريض لغرفة العمليات',
              'اطلب من الأهل إقناع المريض',
              'وثّق أن الموافقة موقعة وأكمل التحضير',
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
              'Normal anaesthesia effect; recheck in 4 hours',
              'Pain; give the ordered analgesia and wait',
              'Possible internal bleeding; assess and escalate urgently',
              'Hunger from fasting; offer clear fluids',
            ],
            optionsAr: [
              'تأثير طبيعي للتخدير؛ أعد الفحص بعد 4 ساعات',
              'ألم؛ أعطِ المسكن المطلوب وانتظر',
              'احتمال نزيف داخلي؛ قيّم وصعّد بشكل عاجل',
              'جوع من الصيام؛ قدّم سوائل صافية',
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
              'Atelectasis',
              'Wound infection or deep vein thrombosis',
              'Anaesthetic drug reaction',
              'Pre-existing community pneumonia',
            ],
            optionsAr: [
              'انخماص رئوي',
              'عدوى الجرح أو جلطة الأوردة العميقة',
              'تفاعل مع أدوية التخدير',
              'التهاب رئوي مجتمعي سابق',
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
              'Slight redness at the wound edges',
              'Minimal dry ooze on the dressing',
              'Spreading redness with warmth and increasing pain',
              'A small blood-stained spot on the first dressing',
            ],
            optionsAr: [
              'احمرار بسيط عند حواف الجرح',
              'إفراز قليل جاف على الضماد',
              'احمرار منتشر مع سخونة وألم متزايد',
              'بقعة صغيرة ممزوجة بالدم على الضماد الأول',
            ],
            correctIndex: 2,
            explanation:
              'Slight edge redness and minimal ooze are expected. Spreading redness, warmth, increasing pain, pus, odour or dehiscence are warning signs of surgical site infection and must be reported.',
            explanationAr:
              'الاحمرار البسيط عند الحواف والإفراز القليل متوقعان. الاحمرار المنتشر والسخونة والألم المتزايد والصديد والرائحة وانفصال الجرح علامات تحذير لعدوى موقع الجراحة ويجب الإبلاغ عنها.',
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
      'Oncology nursing combines treatment safety with human support: understanding cancer basics and staging language, handling chemotherapy safely, spotting dangerous side effects early, and controlling symptoms at every stage including palliative care.',
    descriptionAr:
      'تمريض الأورام يجمع بين سلامة العلاج والدعم الإنساني: فهم أساسيات السرطان ولغة المراحل، والتعامل الآمن مع العلاج الكيميائي، واكتشاف الآثار الجانبية الخطيرة مبكراً، والسيطرة على الأعراض في كل مرحلة بما فيها الرعاية التلطيفية.',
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
        ],
      },
    ],
    quizSets: [
      {
        id: 'onc-quiz-01',
        title: 'Oncology Nursing Quiz',
        titleAr: 'اختبار تمريض الأورام',
        description: '4 questions on chemotherapy safety, emergencies and palliative care.',
        descriptionAr: '4 أسئلة عن سلامة العلاج الكيميائي والطوارئ والرعاية التلطيفية.',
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
              'Take paracetamol and call back if it continues',
              'Rest and increase fluids; recheck tomorrow',
              'Come in now — this may be febrile neutropenia and needs antibiotics within the hour',
              'Book a routine appointment next week',
            ],
            optionsAr: [
              'خذ باراسيتامول واتصل إن استمرت',
              'استرح وأكثر من السوائل؛ أعد القياس غداً',
              'تعال الآن — قد تكون حمى مع نقص عدلات وتحتاج مضاداً حيوياً خلال الساعة',
              'احجز موعداً روتينياً الأسبوع القادم',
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
