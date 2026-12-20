// NurseVerse V3 — Wave-1 specialty tracks.
// Six real tracks, each with 2 lessons (2 sections each), 1 quiz set of
// 4 questions and 1 flashcard deck of 6 cards. English first, Arabic
// explanation underneath, matching the bilingual source files.
// General nursing education only: it does not replace physician orders,
// facility protocols, accredited clinical training or licensure prep.
import type { FlashcardDeck, Lesson, QuizSet } from './types';
import { WAVE2_TRACKS_A } from './specialties-wave2';
import { WAVE2_TRACKS_B } from './specialties-wave2b';

export interface SpecialtyTrack {
  id: string;
  name: string;
  nameAr: string;
  tagline: string;
  taglineAr: string;
  description: string;
  descriptionAr: string;
  standards: string[];
  lessons: Lesson[];
  quizSets: QuizSet[];
  decks: FlashcardDeck[];
}

export const SPECIALTY_TRACKS: SpecialtyTrack[] = [
  {
    id: 'icu',
    name: 'Critical Care (ICU)',
    nameAr: 'العناية المركزة',
    tagline: 'Care for the sickest patients, minute by minute',
    taglineAr: 'رعاية أشد المرضى خطورة، دقيقة بدقيقة',
    description:
      'Critical care nursing is the continuous assessment and support of patients with life-threatening illness or injury. The ICU nurse watches trends, not single numbers: a falling blood pressure with a rising heart rate, a falling urine output, a change in consciousness. This track is the front door to the full ICU pathway below: 51 real lessons in 7 stages — recognise and respond, airway and ventilation, circulation, shock and sepsis, cardiac arrest, brain and metabolic emergencies, trauma, and ICU daily care with family and mastery — with simulations, quizzes and flashcards linked at every stage.',
    descriptionAr:
      'تمريض العناية المركزة هو التقييم والرعاية المستمران للمرضى المصابين بأمراض أو إصابات مهددة للحياة. ممرض العناية يراقب الاتجاهات لا الأرقام المنفردة: هبوط الضغط مع تسارع النبض، أو نقص إدرار البول، أو تغير الوعي. هذا المسار هو الباب الأمامي لمسار العناية المركزة الكامل أسفله: 51 درساً حقيقياً في 7 مراحل — التعرّف والاستجابة، ومجرى الهواء والتنفس الصناعي، والدورة والصدمة والإنتان، وتوقف القلب، وطوارئ الدماغ والأيض، والإصابات، والرعاية اليومية مع الأسرة والإتقان — مع محاكاة واختبارات وبطاقات مرتبطة في كل مرحلة.',
    standards: ['NCLEX', 'QSEN', 'ICN', 'WHO'],
    lessons: [
      {
        id: 'icu-01',
        level: 5,
        levelName: 'Specialty',
        unit: 'Critical Care (ICU)',
        title: 'ABCDE Assessment in Critical Care',
        subtitle: 'Airway, Breathing, Circulation, Disability, Exposure — in order',
        subtitleAr: 'مجرى الهواء والتنفس والدورة الدموية والعجز والتعرض — بالترتيب',
        durationMin: 18,
        quizSetId: 'icu-quiz-01',
        sections: [
          {
            title: 'The ABCDE approach',
            titleAr: 'منهج ABCDE',
            bodyEn:
              'ABCDE is a structured way to assess a deteriorating patient: Airway, Breathing, Circulation, Disability, Exposure. Work in order and treat life-threatening problems as you find them — do not move to Breathing while the Airway is blocked. Airway: is it patent, is there noise (stridor, gurgling), can the patient speak? Breathing: rate, depth, effort, chest movement, SpO2 and breath sounds. Circulation: pulse, blood pressure, capillary refill, skin colour and temperature, bleeding. Disability: consciousness (GCS or AVPU), pupils, blood glucose. Exposure: temperature and a full head-to-toe look for rashes, wounds or swelling.',
            bodyAr:
              'منهج ABCDE طريقة منظمة لتقييم المريض المتدهور: مجرى الهواء والتنفس والدورة الدموية والعجز والتعرض. اعمل بالترتيب وعالج المشاكل المهددة للحياة فور اكتشافها — فلا تنتقل للتنفس بينما مجرى الهواء مسدود. مجرى الهواء: هل هو مفتوح؟ هل يوجد صوت غريب (صرير أو غرغرة)؟ هل يستطيع المريض الكلام؟ التنفس: المعدل والعمق والجهد وحركة الصدر وتشبع الأكسجين وأصوات التنفس. الدورة الدموية: النبض والضغط وعودة الشعيرات ولون الجلد وحرارته والنزيف. العجز: الوعي (GCS أو AVPU) والحدقتان وسكر الدم. التعرض: الحرارة وفحص كامل من الرأس لأخمص القدم بحثاً عن طفح أو جروح أو تورم.',
            keyPoints: [
              'Work A to E in order; treat life threats as you find them',
              'Airway first: patency, noise, ability to speak',
              'Disability means consciousness, pupils and blood glucose',
            ],
            keyPointsAr: [
              'اعمل من A إلى E بالترتيب وعالج تهديد الحياة فور اكتشافه',
              'مجرى الهواء أولاً: الانفتاح والصوت والقدرة على الكلام',
              'العجز يعني الوعي والحدقتين وسكر الدم',
            ],
          },
          {
            title: 'Early warning and escalation',
            titleAr: 'الإنذار المبكر والتصعيد',
            bodyEn:
              'Early warning scores such as NEWS2 turn vital signs into one number: the higher the score, the sicker the patient and the faster the response must be. But a score never replaces clinical judgement — a patient who looks wrong, sounds wrong or has changed from their baseline needs escalation even with a low score. Escalate with SBAR: Situation, Background, Assessment, Recommendation. State the problem, the relevant history, what you found, and what you need — for example: "I need you to review this patient now." Document the time, who you called and what was agreed.',
            bodyAr:
              'درجات الإنذار المبكر مثل NEWS2 تحوّل العلامات الحيوية إلى رقم واحد: كلما ارتفع الرقم زادت خطورة المريض ووجب أسرع استجابة. لكن الدرجة لا تحل محل الحكم السريري أبداً — فالمريض الذي يبدو متغيراً أو مختلفاً عن أساسه يحتاج تصعيداً حتى مع درجة منخفضة. صعّد باستخدام SBAR: الموقف والخلفية والتقييم والتوصية. اذكر المشكلة والتاريخ المرتبط وما وجدته وما تحتاجه — مثلاً: «أحتاج أن تراجع هذا المريض الآن». وثّق الوقت ومن اتصلت به وما تم الاتفاق عليه.',
            keyPoints: [
              'NEWS2 turns vital signs into one score; higher means sicker',
              'A changed patient needs escalation even with a low score',
              'Escalate with SBAR and document who you called and when',
            ],
            keyPointsAr: [
              'درجة NEWS2 تحوّل العلامات الحيوية لرقم واحد؛ الأعلى يعني أخطر',
              'المريض المتغير يحتاج تصعيداً حتى مع درجة منخفضة',
              'صعّد بـ SBAR ووثّق من اتصلت به والوقت',
            ],
          },
          {
            title: 'Airway and breathing in depth',
            titleAr: 'مجرى الهواء والتنفس بعمق',
            draft: true,
            bodyEn:
              'At the airway step, look, listen and feel: partial obstruction gurgles or snores, complete obstruction is silent, and a talking patient has a patent airway for now. Simple manoeuvres — head tilt-chin lift or jaw thrust when spinal injury is possible — open most obstructed airways, and suction clears secretions you can see. At breathing, count the rate for a full minute, watch the work of breathing, and measure saturation; give oxygen to reach the prescribed target, commonly 94-98%, and 88-92% for patients at risk of carbon dioxide retention such as severe COPD. Escalate early: a rising respiratory rate is the single most sensitive warning sign of deterioration.',
            bodyAr:
              'في خطوة مجرى الهواء انظر واسمع واجس: الانسداد الجزئي يُسمع غرغرة أو شخيراً، والكامل صامت، والمريض المتكلم مجرى هوائه سالك حالياً. المناورات البسيطة — إمالة الرأس مع رفع الذقن أو دفع الفك عند احتمال إصابة العمود الفقري — تفتح معظم المجاري المسدودة، والشفط يزيل الإفرازات المرئية. في التنفس عدّ المعدل لدقيقة كاملة وراقب جهد التنفس وقس التشبع؛ أعطِ الأكسجين للهدف الموصوف، غالباً 94-98%، و88-92% لمرضى خطر احتباس ثاني أكسيد الكربون كالانسداد الرئوي المزمن الشديد. صعّد مبكراً: ارتفاع معدل التنفس أوضح علامة إنذار للتدهور.',
            keyPoints: [
              'Silent chest or gurgling means airway trouble',
              'Oxygen targets: usually 94-98%, 88-92% if CO2 retention risk',
              'Rising respiratory rate is the most sensitive deterioration sign',
            ],
            keyPointsAr: [
              'الصدر الصامت أو الغرغرة يعنيان مشكلة في مجرى الهواء',
              'أهداف الأكسجين: عادة 94-98% و88-92% عند خطر احتباس ثاني أكسيد الكربون',
              'ارتفاع معدل التنفس أوضح علامة إنذار مبكر',
            ],
          },
          {
            title: 'Circulation, disability and exposure in depth',
            titleAr: 'الدورة والإعاقة والكشف بعمق',
            draft: true,
            bodyEn:
              'Circulation: feel the pulse rate and character, measure blood pressure, check capillary refill (over two seconds is abnormal) and look for bleeding or cool, mottled skin; gain IV access and send bloods as ordered. Disability: assess consciousness with AVPU or GCS, check pupils for size and reaction, and always check blood glucose in any confused or unconscious patient — hypoglycaemia imitates stroke and kills quietly. Exposure: examine head to toe, including the back, then cover the patient, because a warm patient keeps blood clotting and a hidden wound keeps bleeding. Chart every number with its time; trends save lives more than single readings.',
            bodyAr:
              'الدورة: اجس معدل النبض وصفته وقس الضغط وافحص إعادة الامتلاء الشعري (أكثر من ثانيتين غير طبيعي) وابحث عن نزيف أو جلد بارد مبقع، وافتح وريداً وأرسل التحاليل المطلوبة. الإعاقة: قيّم الوعي بـAVPU أو GCS وافحص الحدقتين، وقس سكر الدم دائماً في أي مريض مشوش أو فاقد للوعي — فهبوط السكر يقلد السكتة ويقتل بصمت. الكشف: افحص من الرأس إلى القدم بما فيها الظهر ثم غطِّ المريض، فالدفء يحفظ التجلط والجرح المخفي يستمر بالنزيف. سجّل كل رقم مع وقته؛ فالاتجاهات تنقذ الأرواح أكثر من القراءات المفردة.',
            keyPoints: [
              'Capillary refill over 2 seconds is abnormal',
              'Always check glucose in altered consciousness',
              'Record every value with its time — trends matter most',
            ],
            keyPointsAr: [
              'إعادة الامتلاء الشعري فوق ثانيتين غير طبيعية',
              'افحص سكر الدم دائماً عند تغير الوعي',
              'سجّل كل قيمة مع وقتها — الاتجاهات أهم',
            ],
          },
        ],
      },
      {
        id: 'icu-02',
        level: 5,
        levelName: 'Specialty',
        unit: 'Critical Care (ICU)',
        title: 'Mechanical Ventilation Basics for Nurses',
        subtitle: 'Modes, settings, alarms and preventing ventilator harm',
        subtitleAr: 'الأنماط والإعدادات والإنذارات والوقاية من ضرر جهاز التنفس',
        durationMin: 20,
        quizSetId: 'icu-quiz-01',
        sections: [
          {
            title: 'Modes and settings',
            titleAr: 'الأنماط والإعدادات',
            bodyEn:
              'A ventilator moves air in and out when the patient cannot breathe well enough alone. In controlled modes the machine delivers set breaths; in support modes such as CPAP or pressure support the patient triggers breaths and the machine assists. The key settings are the respiratory rate, tidal volume (the size of each breath, often 6–8 mL per kg of predicted body weight to protect the lungs), FiO2 (the oxygen fraction) and PEEP (positive pressure kept at the end of each breath to hold alveoli open). Never change settings on your own — report changes in the patient and follow the prescribed plan and local protocol.',
            bodyAr:
              'جهاز التنفس الصناعي يحرّك الهواء دخولاً وخروجاً عندما لا يستطيع المريض التنفس بكفاية وحده. في الأنماط المضبوطة يعطي الجهاز أنفاساً محددة، وفي أنماط الدعم مثل CPAP أو دعم الضغط يبدأ المريض النفس ويساعده الجهاز. الإعدادات الأساسية هي معدل التنفس وحجم النفس (حجم كل نفس، غالباً 6–8 مل لكل كغ من وزن الجسم المتوقع لحماية الرئة) وFiO2 (نسبة الأكسجين) وPEEP (ضغط موجب يُبقى في نهاية كل نفس لإبقاء الحويصلات مفتوحة). لا تغيّر الإعدادات بنفسك أبداً — بلّغ عن أي تغير في المريض والتزم بالخطة الموصوفة وبروتوكول المنشأة.',
            keyPoints: [
              'Controlled modes deliver set breaths; support modes assist the patient',
              'Tidal volume is often 6–8 mL/kg of predicted body weight',
              'PEEP keeps alveoli open at the end of each breath',
            ],
            keyPointsAr: [
              'الأنماط المضبوطة تعطي أنفاساً محددة؛ أنماط الدعم تساعد المريض',
              'حجم النفس غالباً 6–8 مل/كغ من وزن الجسم المتوقع',
              'الـ PEEP يبقي الحويصلات مفتوحة في نهاية كل نفس',
            ],
          },
          {
            title: 'Alarms, suction and VAP prevention',
            titleAr: 'الإنذارات والشفط والوقاية من التهاب الرئة المرتبط بالجهاز',
            bodyEn:
              'A ventilator alarm is a call to the bedside, never a sound to silence from the door. High-pressure alarms suggest obstruction — secretions, kinking, biting the tube, coughing or a pneumothorax. Low-pressure alarms suggest a leak or disconnection. Check the patient first, then the circuit, then the machine. Suction only when there are signs of secretions (visible secretions, coarse sounds, falling SpO2, rising pressures), using sterile technique and pre-oxygenation where protocol requires it. The ventilator bundle prevents ventilator-associated pneumonia (VAP): head of bed raised 30–45 degrees, daily sedation review and spontaneous breathing trial where ordered, oral care, and peptic ulcer and deep vein thrombosis prophylaxis.',
            bodyAr:
              'إنذار جهاز التنفس نداء إلى سرير المريض، وليس صوتاً يُكتم من الباب. إنذار الضغط المرتفع يوحي بانسداد — إفرازات أو التواء أو عض الأنبوب أو سعال أو استرواح صدري. وإنذار الضغط المنخفض يوحي بتسرب أو انفصال. افحص المريض أولاً ثم الدائرة ثم الجهاز. اشفط فقط عند وجود علامات إفرازات (إفرازات ظاهرة أو أصوات خشنة أو هبوط التشبع أو ارتفاع الضغوط) بتقنية معقمة وأكسجة مسبقة حيث يتطلب البروتوكول. حزمة جهاز التنفس تمنع التهاب الرئة المرتبط بالجهاز: رفع رأس السرير 30–45 درجة، ومراجعة التهدئة اليومية وتجربة التنفس التلقائي حيث تُطلب، والعناية بالفم، والوقاية من قرحة المعدة وتجلط الأوردة العميقة.',
            keyPoints: [
              'Check the patient first, then the circuit, then the machine',
              'High pressure = obstruction; low pressure = leak or disconnection',
              'VAP bundle: head up 30–45°, oral care, daily sedation review',
            ],
            keyPointsAr: [
              'افحص المريض أولاً ثم الدائرة ثم الجهاز',
              'الضغط المرتفع = انسداد؛ الضغط المنخفض = تسرب أو انفصال',
              'حزمة VAP: رفع الرأس 30–45° والعناية بالفم ومراجعة التهدئة',
            ],
          },
          {
            title: 'The ABCDEF bundle: pain, sedation, delirium, mobility, family',
            titleAr: 'حزمة ABCDEF: الألم والتهدئة والهذيان والحركة والأسرة',
            bodyEn:
              'Ventilation is only one part of ICU care. The ABCDEF bundle ties the rest together: Assess and treat pain first, because pain drives agitation and ventilator fighting; run Both spontaneous awakening and breathing trials daily where ordered; Choose light sedation over deep sedation whenever safe; assess Delirium every shift with a validated tool such as CAM-ICU and treat causes — pain, infection, hypoxia, retention, sleep loss; Early mobility, sitting out of bed and walking even while ventilated where the team judges it safe; and Family engagement, because relatives calm the patient, notice change first and carry decisions with the team. A patient who is comfortable, lightly sedated, delirium-free and moving leaves the ventilator and the ICU sooner.',
            bodyAr:
              'التنفس الصناعي جزء واحد فقط من رعاية العناية المركزة. حزمة ABCDEF تربط الباقي معاً: قيّم الألم وعالجه أولاً لأن الألم يقود الهياج ومقاومة الجهاز؛ واجرِ يومياً تجربتي الإيقاظ التلقائي والتنفس التلقائي حيث تُطلبان؛ واختر التهدئة الخفيفة بدل العميقة كلما كان ذلك آمناً؛ وقيّم الهذيان كل وردية بأداة معتمدة مثل CAM-ICU وعالج أسبابه — الألم والعدوى ونقص الأكسجين والاحتباس وقلة النوم؛ والحركة المبكرة والجلوس خارج السرير والمشي حتى أثناء التنفس الصناعي حيث يرى الفريق ذلك آمناً؛ وإشراك الأسرة لأن الأقارب يهدئون المريض ويلاحظون التغير أولاً ويشاركون القرارات مع الفريق. المريض المرتاح خفيف التهدئة الخالي من الهذيان المتحرك يترك الجهاز والعناية أسرع.',
            keyPoints: [
              'Treat pain before deepening sedation',
              'Daily awakening + breathing trials where ordered; assess delirium every shift',
              'Early mobility and family engagement shorten ventilation',
            ],
            keyPointsAr: [
              'عالج الألم قبل تعميق التهدئة',
              'إيقاظ وتنفس تلقائي يومياً حيث يُطلب؛ قيّم الهذيان كل وردية',
              'الحركة المبكرة وإشراك الأسرة يقصّران مدة التنفس الصناعي',
            ],
          },
          {
            title: 'Weaning and extubation: readiness and the first hour after',
            titleAr: 'الفطام ونزع الأنبوب: الجاهزية والساعة الأولى بعده',
            bodyEn:
              'Weaning starts when the cause of ventilation is improving: the patient is awake enough to protect the airway, coughs strongly, handles secretions, and breathes comfortably on low support during a spontaneous breathing trial. Before extubation the nurse confirms the plan, suction equipment, oxygen and re-intubation kit at the bedside, and that the patient is sat up and fasted as ordered. After the tube comes out, watch the first hour closely: voice, stridor, respiratory rate, saturation, work of breathing and consciousness. Stridor, rising rate or falling saturation is reported at once — post-extubation distress is treated early, never watched quietly. Encourage coughing, deep breathing, oral care and sitting out of bed the same day where safe.',
            bodyAr:
              'يبدأ الفطام عندما يتحسن سبب التنفس الصناعي: المريض مستيقظ بما يكفي لحماية مجرى الهواء، ويسعل بقوة، ويتعامل مع الإفرازات، ويتنفس براحة على دعم منخفض أثناء تجربة التنفس التلقائي. قبل نزع الأنبوب يؤكد الممرض الخطة ووجود الشفط والأكسجين وعدة إعادة الإدخال بجوار السرير، وأن المريض جالس وصائم كما هو مطلوب. بعد خروج الأنبوب راقب الساعة الأولى عن قرب: الصوت والصرير ومعدل التنفس والتشبع وجهد التنفس والوعي. الصرير أو ارتفاع المعدل أو هبوط التشبع يُبلَّغ فوراً — ضيق ما بعد النزع يُعالج مبكراً ولا يُراقب بصمت أبداً. شجّع السعال والتنفس العميق والعناية بالفم والجلوس خارج السرير في اليوم نفسه حيث يكون آمناً.',
            keyPoints: [
              'Readiness: awake, strong cough, handles secretions, comfortable on low support',
              'Suction, oxygen and re-intubation kit at the bedside before extubation',
              'Watch the first hour: stridor, rate, saturation, work of breathing',
            ],
            keyPointsAr: [
              'الجاهزية: مستيقظ وسعال قوي ويتعامل مع الإفرازات ومرتاح على دعم منخفض',
              'الشفط والأكسجين وعدة إعادة الإدخال بجوار السرير قبل النزع',
              'راقب الساعة الأولى: الصرير والمعدل والتشبع وجهد التنفس',
            ],
          },
        ],
      },
    ],
    quizSets: [
      {
        id: 'icu-quiz-01',
        title: 'Critical Care Quiz',
        titleAr: 'اختبار العناية المركزة',
        description: '10 questions on ABCDE assessment, early warning and ventilation basics.',
        descriptionAr: '10 أسئلة عن تقييم ABCDE والإنذار المبكر وأساسيات التنفس الصناعي.',
        category: 'Specialty Quiz',
        level: 5,
        questions: [
          {
            id: 'icu-q01',
            question: 'A patient is noisy-breathing with stridor and cannot speak in full sentences. Which ABCDE step is the priority?',
            questionAr: 'مريض يتنفس بصوت مع صرير ولا يستطيع الكلام بجمل كاملة. ما خطوة ABCDE ذات الأولوية؟',
            options: ['Airway', 'Breathing', 'Circulation', 'Exposure'],
            optionsAr: ['مجرى الهواء', 'التنفس', 'الدورة الدموية', 'التعرض'],
            correctIndex: 0,
            explanation:
              'Airway comes first in ABCDE: a noisy airway and inability to speak suggest a threatened airway, which must be treated before moving on.',
            explanationAr:
              'مجرى الهواء أولاً في ABCDE: الصوت الغريب وعدم القدرة على الكلام يوحيان بتهديد مجرى الهواء، ويجب علاجه قبل الانتقال للخطوة التالية.',
          },
          {
            id: 'icu-q02',
            question: 'Which finding best fits a high-pressure ventilator alarm?',
            questionAr: 'أي مما يلي يناسب إنذار الضغط المرتفع في جهاز التنفس الصناعي؟',
            options: [
              'A disconnected circuit',
              'Secretions blocking the tube',
              'The patient breathing on their own',
              'A low oxygen supply',
            ],
            optionsAr: [
              'انفصال الدائرة',
              'إفرازات تسد الأنبوب',
              'تنفس المريض بنفسه',
              'انخفاض إمداد الأكسجين',
            ],
            correctIndex: 1,
            explanation:
              'High pressure means obstruction — secretions, kinking, biting the tube or coughing. A leak or disconnection causes a low-pressure alarm.',
            explanationAr:
              'الضغط المرتفع يعني انسداداً — إفرازات أو التواء أو عض الأنبوب أو سعال. أما التسرب أو الانفصال فيسبب إنذار ضغط منخفض.',
          },
          {
            id: 'icu-q03',
            question: 'What is the purpose of PEEP on a ventilator?',
            questionAr: 'ما الغرض من الـ PEEP في جهاز التنفس الصناعي؟',
            options: [
              'To deliver extra oxygen only, with no effect on alveoli',
              'To keep alveoli open at the end of each breath',
              'To stop the patient breathing on their own completely',
              'To measure blood pressure continuously through the ventilator',
            ],
            optionsAr: [
              'لتوصيل أكسجين إضافي فقط دون تأثير على الحويصلات',
              'لإبقاء الحويصلات مفتوحة في نهاية كل نفس',
              'لإيقاف تنفس المريض بنفسه بشكل كامل تماماً',
              'لقياس ضغط الدم باستمرار عبر جهاز التنفس',
            ],
            correctIndex: 1,
            explanation:
              'PEEP is positive pressure held at the end of expiration; it keeps alveoli open so gas exchange continues between breaths.',
            explanationAr:
              'الـ PEEP ضغط موجب يُبقى في نهاية الزفير؛ يبقي الحويصلات مفتوحة فيستمر تبادل الغازات بين الأنفاس.',
          },
          {
            id: 'icu-q04',
            question: 'A patient’s NEWS2 score is low, but they look different from their baseline and their family says "something is wrong". What should the nurse do?',
            questionAr: 'درجة NEWS2 للمريض منخفضة، لكنه يبدو مختلفاً عن أساسه وأسرته تقول «شيء ما خطأ». ماذا يفعل الممرض؟',
            options: [
              'Wait for the next routine observation round before deciding anything',
              'Escalate now — clinical judgement and change from baseline matter',
              'Discharge the patient home because the score itself is low',
              'Repeat the score only and do nothing else for the patient',
            ],
            optionsAr: [
              'انتظار الجولة الروتينية التالية للملاحظات قبل اتخاذ قرار',
              'التصعيد الآن — الحكم السريري والتغير عن الأساس مهمان',
              'خروج المريض للمنزل لأن الدرجة نفسها منخفضة',
              'إعادة الدرجة فقط دون أي إجراء آخر للمريض',
            ],
            correctIndex: 1,
            explanation:
              'A score never replaces clinical judgement. A change from baseline or a worried family is a reason to escalate with SBAR immediately.',
            explanationAr:
              'الدرجة لا تحل محل الحكم السريري أبداً. التغير عن الأساس أو قلق الأسرة سبب للتصعيد بـ SBAR فوراً.',
          },
          {
            id: 'icu-q05',
            draft: true,
            question: 'In the ABCDE approach, what does the nurse assess and fix first?',
            questionAr: 'في منهج ABCDE، ماذا يقيّم الممرض ويعالج أولاً؟',
            options: [
              'Breathing and oxygen saturation',
              'Airway',
              'Circulation and blood pressure',
              'Disability and glucose',
            ],
            optionsAr: [
              'التنفس وتشبع الأكسجين',
              'مجرى الهواء',
              'الدورة الدموية وضغط الدم',
              'الإعاقة وسكر الدم',
            ],
            correctIndex: 1,
            explanation:
              'Problems are corrected in the order that kills fastest, and that order is Airway, Breathing, Circulation, Disability, Exposure. A blocked airway ends everything downstream, so it is always assessed and fixed first.',
            explanationAr:
              'تُصحح المشاكل بالترتيب الأسرع قتلاً: مجرى الهواء ثم التنفس ثم الدورة ثم الإعاقة ثم الكشف. مجرى الهواء المسدود ينهي كل ما بعده، لذا يُقيّم ويُعالج أولاً دائماً.',
          },
          {
            id: 'icu-q06',
            draft: true,
            question: 'What is the usual prescribed oxygen saturation target for a patient with severe COPD at risk of carbon dioxide retention?',
            questionAr: 'ما الهدف الموصوف المعتاد لتشبع الأكسجين لمريض انسداد رئوي مزمن شديد معرض لاحتباس ثاني أكسيد الكربون؟',
            options: [
              '100% at all times',
              '94-98%',
              '88-92%',
              'As high as the mask can deliver',
            ],
            optionsAr: [
              '100% دائماً',
              '94-98%',
              '88-92%',
              'أعلى ما يستطيع القناع إيصاله',
            ],
            correctIndex: 2,
            explanation:
              'Patients at risk of carbon dioxide retention are commonly prescribed 88-92%, because uncontrolled high-flow oxygen can worsen retention. Most other patients target 94-98%.',
            explanationAr:
              'المرضى المعرضون لاحتباس ثاني أكسيد الكربون يُوصف لهم غالباً 88-92% لأن الأكسجين العالي غير المضبوط قد يزيد الاحتباس. معظم المرضى الآخرين هدفهم 94-98%.',
          },
          {
            id: 'icu-q07',
            draft: true,
            question: 'During the circulation step, a capillary refill time of four seconds means what?',
            questionAr: 'أثناء خطوة الدورة الدموية، ماذا تعني إعادة امتلاء شعري لأربع ثوانٍ؟',
            options: [
              'Normal perfusion with healthy circulation to the skin and organs',
              'Abnormal — suggests poor perfusion or shock',
              'A nail-bed problem only, with no significance for circulation',
              'A reason to recheck in an hour and do nothing now',
            ],
            optionsAr: [
              'تروية طبيعية مع دورة صحية للجلد والأعضاء',
              'غير طبيعي — يوحي بضعف التروية أو الصدمة',
              'مشكلة في فراش الظفر فقط دون أهمية للدورة',
              'سبب لإعادة الفحص بعد ساعة وعدم فعل شيء',
            ],
            correctIndex: 1,
            explanation:
              'Capillary refill over two seconds is abnormal and suggests poor peripheral perfusion, as in shock or hypovolaemia. It is reported and trended with pulse, blood pressure and urine output.',
            explanationAr:
              'إعادة الامتلاء الشعري فوق ثانيتين غير طبيعية وتوحي بضعف التروية الطرفية كما في الصدمة أو نقص الحجم. تُبلَّغ وتُتابع مع النبض والضغط وكمية البول.',
          },
          {
            id: 'icu-q08',
            draft: true,
            question: 'A confused patient is brought in. Alongside airway, breathing and circulation, which bedside test is always part of the disability step?',
            questionAr: 'أُحضر مريض مشوش. بجانب مجرى الهواء والتنفس والدورة، أي فحص سريري يكون دائماً جزءاً من خطوة الإعاقة؟',
            options: [
              'Blood glucose',
              'Chest X-ray',
              'Full blood count',
              'Urinalysis',
            ],
            optionsAr: [
              'سكر الدم',
              'أشعة صدر',
              'صورة دم كاملة',
              'تحليل بول',
            ],
            correctIndex: 0,
            explanation:
              'Hypoglycaemia imitates stroke and other brain emergencies and kills quietly, so blood glucose is checked in every confused or unconscious patient during the disability step.',
            explanationAr:
              'هبوط السكر يقلد السكتة وطوارئ الدماغ الأخرى ويقتل بصمت، لذا يُقاس سكر الدم في كل مريض مشوش أو فاقد للوعي خلال خطوة الإعاقة.',
          },
          {
            id: 'icu-q09',
            draft: true,
            question: 'Which single observation is usually the earliest and most sensitive sign that a ward patient is deteriorating?',
            questionAr: 'أي ملاحظة مفردة تكون غالباً أوضح وأدق علامة مبكرة على تدهور مريض في الجناح؟',
            options: [
              'Falling blood pressure',
              'Rising respiratory rate',
              'Low-grade fever',
              'Reduced appetite',
            ],
            optionsAr: [
              'هبوط ضغط الدم',
              'ارتفاع معدل التنفس',
              'حمى خفيفة',
              'ضعف الشهية',
            ],
            correctIndex: 1,
            explanation:
              'The respiratory rate rises hours before blood pressure falls in most deterioration. It is the observation most often missed and the one early-warning scores weight most heavily.',
            explanationAr:
              'معدل التنفس يرتفع قبل هبوط الضغط بساعات في معظم حالات التدهور. وهو الملاحظة الأكثر إغفالاً والأثقل وزناً في درجات الإنذار المبكر.',
          },
          {
            id: 'icu-q10',
            draft: true,
            question: 'A ventilated patient suddenly shows high airway pressures. What does the nurse do first?',
            questionAr: 'مريض على التنفس الصناعي تظهر لديه فجأة ضغوط مجرى هوائي مرتفعة. ما أول ما يفعله الممرض؟',
            options: [
              'Silence the alarm and watch the patient for a minute first',
              'Increase the pressure limit on the ventilator machine settings',
              'Assess the patient and check the tubing for kinks or secretions',
              'Reduce the oxygen concentration delivered through the ventilator circuit',
            ],
            optionsAr: [
              'اكتم الإنذار وراقب المريض دقيقة أولاً بهدوء',
              'ارفع حد الضغط على إعدادات جهاز التنفس الصناعي للمريض',
              'قيّم المريض وافحص الأنابيب عن التواءات أو إفرازات',
              'خفّض تركيز الأكسجين المقدم عبر دائرة جهاز التنفس',
            ],
            correctIndex: 2,
            explanation:
              'Treat the patient, not the alarm: high pressures usually mean kinked tubing, secretions, biting or a patient problem such as bronchospasm or pneumothorax. Look at the patient first, clear the tube, and escalate if it does not settle.',
            explanationAr:
              'عالج المريض لا الإنذار: الضغوط المرتفعة تعني غالباً انعقال الأنبوب أو إفرازات أو عضّاً أو مشكلة في المريض كالتشنج القصبي أو الاسترواح. انظر للمريض أولاً وصفِّ الأنبوب وصعّد إن لم يهدأ.',
          },
        ],
      },
    ],
    decks: [
      {
        id: 'icu-deck-01',
        title: 'Critical Care Essentials',
        titleAr: 'أساسيات العناية المركزة',
        description: 'ABCDE, early warning, ventilation and VAP prevention in six cards.',
        descriptionAr: 'منهج ABCDE والإنذار المبكر والتنفس الصناعي والوقاية من VAP في 6 بطاقات.',
        cards: [
          {
            id: 'icu-fc-01',
            front: 'What does ABCDE stand for?',
            back: 'Airway, Breathing, Circulation, Disability, Exposure — assess in order and treat life threats as you find them.',
            backAr: 'مجرى الهواء والتنفس والدورة الدموية والعجز والتعرض — قيّم بالترتيب وعالج تهديد الحياة فور اكتشافه.',
          },
          {
            id: 'icu-fc-02',
            front: 'What does "Disability" cover in ABCDE?',
            back: 'Consciousness (GCS or AVPU), pupils and blood glucose.',
            backAr: 'الوعي (GCS أو AVPU) والحدقتان وسكر الدم.',
          },
          {
            id: 'icu-fc-03',
            front: 'What does a high NEWS2 score mean?',
            back: 'A sicker patient who needs a faster response — but a low score never overrules clinical judgement.',
            backAr: 'مريض أخطر يحتاج استجابة أسرع — لكن الدرجة المنخفضة لا تلغي الحكم السريري أبداً.',
          },
          {
            id: 'icu-fc-04',
            front: 'What does SBAR stand for?',
            back: 'Situation, Background, Assessment, Recommendation — the structured way to escalate a deteriorating patient.',
            backAr: 'الموقف والخلفية والتقييم والتوصية — الطريقة المنظمة للتصعيد عند تدهور المريض.',
          },
          {
            id: 'icu-fc-05',
            front: 'High-pressure ventilator alarm: what does it suggest?',
            back: 'Obstruction — secretions, kinking, biting the tube, coughing or pneumothorax. Check the patient first.',
            backAr: 'انسداد — إفرازات أو التواء أو عض الأنبوب أو سعال أو استرواح صدري. افحص المريض أولاً.',
          },
          {
            id: 'icu-fc-06',
            front: 'Name two parts of the VAP prevention bundle.',
            back: 'Head of bed 30–45 degrees and oral care (plus daily sedation review and spontaneous breathing trial where ordered).',
            backAr: 'رفع رأس السرير 30–45 درجة والعناية بالفم (مع مراجعة التهدئة اليومية وتجربة التنفس التلقائي حيث تُطلب).',
          },
        ],
      },
    ],
  },
  {
    id: 'emerg',
    name: 'Emergency',
    nameAr: 'الطوارئ',
    tagline: 'First minutes, right priorities',
    taglineAr: 'الدقائق الأولى والأولويات الصحيحة',
    description:
      'Emergency nursing is rapid assessment, triage and stabilisation when minutes matter. The emergency nurse sorts patients by urgency, recognises shock and deterioration early, and acts in a team under pressure. This track covers triage systems and the recognition and first response to shock. This track is the front door to the full pathway below: 53 real lessons in 8 stages, with quizzes and flashcards linked at every stage.',
    descriptionAr:
      'تمريض الطوارئ هو التقييم السريع والفرز والتثبيت عندما تكون الدقائق حاسمة. ممرض الطوارئ يرتّب المرضى حسب الإلحاح ويكتشف الصدمة والتدهور مبكراً ويعمل ضمن فريق تحت الضغط. يغطي هذا المسار أنظمة الفرز والتعرف على الصدمة والاستجابة الأولى لها. هذا المسار هو الباب الأمامي للمسار الكامل أسفله: 53 درساً حقيقياً في 8 مراحل، مع اختبارات وبطاقات مرتبطة في كل مرحلة.',
    standards: ['NCLEX', 'QSEN', 'ICN', 'WHO'],
    lessons: [
      {
        id: 'emerg-01',
        level: 5,
        levelName: 'Specialty',
        unit: 'Emergency',
        title: 'Triage: Sorting Patients by Priority',
        subtitle: 'Who needs care first when everyone needs care',
        subtitleAr: 'من يحتاج الرعاية أولاً عندما يحتاجها الجميع',
        durationMin: 16,
        quizSetId: 'emerg-quiz-01',
        sections: [
          {
            title: 'What triage is',
            titleAr: 'ما هو الفرز',
            bodyEn:
              'Triage means sorting patients by how urgently they need care, not by who arrived first. In a crowded emergency department the sickest patient may have arrived last — triage finds them first. Common systems use five levels: Level 1 is resuscitation (immediate, life-threatening), Level 2 is emergent (minutes), Level 3 is urgent (hours), Level 4 is less urgent, and Level 5 is non-urgent. Triage is a brief, focused assessment: chief complaint, vital signs, a quick look at airway, breathing and circulation, and the key history that changes priority — chest pain, severe bleeding, altered consciousness, breathing difficulty.',
            bodyAr:
              'الفرز يعني ترتيب المرضى حسب إلحاح حاجتهم للرعاية، لا حسب من وصل أولاً. في قسم طوارئ مزدحم قد يكون أخطر مريض هو آخر من وصل — الفرز يجده أولاً. الأنظمة الشائعة تستخدم خمسة مستويات: المستوى 1 إنعاش (فوري ومهدد للحياة)، والمستوى 2 طارئ (دقائق)، والمستوى 3 عاجل (ساعات)، والمستوى 4 أقل إلحاحاً، والمستوى 5 غير عاجل. الفرز تقييم موجز ومركّز: الشكوى الرئيسية والعلامات الحيوية ونظرة سريعة على مجرى الهواء والتنفس والدورة الدموية والتاريخ الأساسي الذي يغيّر الأولوية — ألم الصدر والنزيف الشديد وتغير الوعي وصعوبة التنفس.',
            keyPoints: [
              'Triage sorts by urgency, not by arrival order',
              'Five levels: resuscitation, emergent, urgent, less urgent, non-urgent',
              'Triage is brief: complaint, vitals, ABC and priority-changing history',
            ],
            keyPointsAr: [
              'الفرز يرتّب حسب الإلحاح لا حسب ترتيب الوصول',
              'خمسة مستويات: إنعاش وطارئ وعاجل وأقل إلحاحاً وغير عاجل',
              'الفرز موجز: الشكوى والعلامات الحيوية وABC والتاريخ المغيّر للأولوية',
            ],
          },
          {
            title: 'Red flags that jump the queue',
            titleAr: 'علامات الخطر التي تتقدم الصف',
            bodyEn:
              'Some findings always mean high priority: chest pain or pressure, severe shortness of breath, uncontrolled bleeding, a sudden change in consciousness, signs of stroke (face droop, arm weakness, speech difficulty), severe abdominal pain, and a very high fever with a stiff neck or rash. Triage is not a one-time decision — re-triage patients who wait, because a stable-looking patient can deteriorate. Document the triage level, the time and the reason, and tell the patient and family what to expect and when to call for help.',
            bodyAr:
              'بعض النتائج تعني دائماً أولوية عالية: ألم أو ضغط في الصدر، وضيق تنفس شديد، ونزيف غير متحكم فيه، وتغير مفاجئ في الوعي، وعلامات السكتة (تدلي الوجه وضعف الذراع وصعوبة الكلام)، وألم بطن شديد، وحمى مرتفعة جداً مع تيبس الرقبة أو طفح. الفرز ليس قراراً لمرة واحدة — أعد فرز المرضى المنتظرين لأن المريض الذي يبدو مستقراً قد يتدهور. وثّق مستوى الفرز والوقت والسبب، وأخبر المريض وأسرته بما يتوقعونه ومتى يطلبون المساعدة.',
            keyPoints: [
              'Chest pain, severe dyspnoea, uncontrolled bleeding and stroke signs are always high priority',
              'Re-triage waiting patients — stable-looking patients can deteriorate',
              'Document the level, time and reason, and tell patients when to call for help',
            ],
            keyPointsAr: [
              'ألم الصدر وضيق التنفس الشديد والنزيف غير المتحكم فيه وعلامات السكتة أولوية عالية دائماً',
              'أعد فرز المرضى المنتظرين — فالمستقر ظاهرياً قد يتدهور',
              'وثّق المستوى والوقت والسبب وأخبر المرضى متى يطلبون المساعدة',
            ],
          },
          {
            title: 'The primary survey: ABCDE',
            titleAr: 'المسح الأولي: مجرى الهواء والتنفس والدورة والإعاقة والكشف',
            draft: true,
            bodyEn:
              'When a patient may be critically ill, assess in the order that kills fastest. Airway: talk to the patient — a clear answer means an open airway; gurgling, stridor or silence does not. Breathing: rate, work, oxygen saturation and chest movement. Circulation: pulse, blood pressure, capillary refill, bleeding and skin temperature. Disability: level of consciousness (AVPU or GCS), pupils and blood glucose. Exposure: look at the whole patient, then keep them warm. Fix what you find before moving on — a blocked airway is corrected before the breathing assessment continues.',
            bodyAr:
              'عندما يُحتمل أن يكون المريض حرجاً قيّم بالترتيب الذي يقتل أسرع. مجرى الهواء: كلم المريض — إجابة واضحة تعني مجرى مفتوحاً، والغرغرة أو الصرير أو الصمت لا. التنفس: المعدل والجهد وتشبع الأكسجين وحركة الصدر. الدورة: النبض والضغط وإعادة الامتلاء الشعري والنزيف وحرارة الجلد. الإعاقة: مستوى الوعي (AVPU أو GCS) والحدقتان وسكر الدم. الكشف: انظر للمريض كله ثم أبقه دافئاً. عالج ما تجده قبل الانتقال — مجرى الهواء المسدود يُصحح قبل استكمال تقييم التنفس.',
            keyPoints: [
              'ABCDE in order, fix each problem before moving on',
              'A talking patient has an open airway',
              'Disability includes glucose — check it in altered consciousness',
            ],
            keyPointsAr: [
              'ABCDE بالترتيب وعالج كل مشكلة قبل الانتقال',
              'المريض المتكلم مجرى هوائه مفتوح',
              'الإعاقة تشمل سكر الدم — افحصه عند تغير الوعي',
            ],
          },
          {
            title: 'Reassessment and waiting-room risk',
            titleAr: 'إعادة التقييم وخطر غرفة الانتظار',
            draft: true,
            bodyEn:
              'Triage is a snapshot, and patients change. Waiting-room deterioration kills: chest pain becomes arrest, a drowsy patient becomes unresponsive. Set a mental timer for every waiting patient and reassess on schedule — and immediately if anyone voices concern, including the cleaner who says a patient \'looks worse\'. Red flags that jump the queue: new confusion, breathing difficulty, chest pain, signs of stroke, uncontrolled bleeding and a worried parent of a quiet child. Trust the pattern, not the paperwork.',
            bodyAr:
              'الفرز لقطة لحظية والمرضى يتغيرون. تدهور غرفة الانتظار قاتل: ألم الصدر يصبح توقف قلب، والمريض النعس يصبح غير مستجيب. اضبط مؤقتاً ذهنياً لكل منتظر وأعد التقييم في موعده — وفوراً إن أبدى أحد قلقاً حتى لو كان عامل النظافة الذي يقول إن المريض يبدو أسوأ. العلامات الحمراء التي تتجاوز الطابور: التشوش الجديد وصعوبة التنفس وألم الصدر وعلامات السكتة والنزيف غير المسيطر ووالدٌ قلق لطفل هادئ بشكل غير معتاد. ثق بالنمط لا بالأوراق.',
            keyPoints: [
              'Triage is dynamic — reassess waiting patients on schedule',
              'Anyone\'s concern is a reason to look again',
              'Red flags: new confusion, breathing difficulty, chest pain, stroke signs, uncontrolled bleeding',
            ],
            keyPointsAr: [
              'الفرز ديناميكي — أعد تقييم المنتظرين في مواعيدهم',
              'قلق أي شخص سبب لإعادة النظر',
              'علامات حمراء: تشوش جديد وصعوبة تنفس وألم صدر وعلامات سكتة ونزيف غير مسيطر',
            ],
          },
        ],
      },
      {
        id: 'emerg-02',
        level: 5,
        levelName: 'Specialty',
        unit: 'Emergency',
        title: 'Shock: Recognition and First Response',
        subtitle: 'When perfusion fails, act fast',
        subtitleAr: 'عندما يفشل التروية، تصرّف بسرعة',
        durationMin: 18,
        quizSetId: 'emerg-quiz-01',
        sections: [
          {
            title: 'What shock is and its types',
            titleAr: 'ما هي الصدمة وأنواعها',
            bodyEn:
              'Shock is failure of blood flow to meet the body’s needs — tissues do not get enough oxygen, and organs begin to fail. The main types are hypovolaemic (not enough volume, for example bleeding or severe dehydration), cardiogenic (the heart cannot pump, for example after a large heart attack), distributive (vessels dilate and blood pools, for example sepsis or anaphylaxis) and obstructive (something blocks flow, for example a large pulmonary embolism or cardiac tamponade). Early shock can look deceptively mild: the body compensates with a faster heart rate and narrowed vessels, so a normal blood pressure does not rule shock out.',
            bodyAr:
              'الصدمة هي فشل تدفق الدم في تلبية احتياجات الجسم — فالأنسجة لا تحصل على أكسجين كافٍ وتبدأ الأعضاء في الفشل. الأنواع الرئيسية: نقص الحجم (حجم غير كافٍ، مثل النزيف أو الجفاف الشديد)، والقلبية (القلب لا يستطيع الضخ، مثل احتشاء كبير)، والتوزيعية (تتوسع الأوعية ويتجمع الدم، مثل الإنتان أو التأق)، والانسدادية (شيء يسد التدفق، مثل الانصمام الرئوي الكبير أو التامور القلبي). الصدمة المبكرة قد تبدو خادعة: فالجسم يعوّض بتسارع القلب وتضيّق الأوعية، لذا فالضغط الطبيعي لا يستبعد الصدمة.',
            keyPoints: [
              'Shock = blood flow failing to meet tissue oxygen needs',
              'Four types: hypovolaemic, cardiogenic, distributive, obstructive',
              'Early shock can hide behind a normal blood pressure',
            ],
            keyPointsAr: [
              'الصدمة = فشل تدفق الدم في تلبية احتياجات الأنسجة من الأكسجين',
              'أربعة أنواع: نقص الحجم والقلبية والتوزيعية والانسدادية',
              'الصدمة المبكرة قد تختبئ خلف ضغط طبيعي',
            ],
          },
          {
            title: 'Recognise it and act',
            titleAr: 'التعرف عليها والتصرف',
            bodyEn:
              'Suspect shock when you see a rising heart rate with a narrowing pulse pressure, cool clammy or mottled skin, delayed capillary refill, restlessness or confusion, falling urine output, and a falling blood pressure late in the course. Act at once: call for help, keep the airway open, give oxygen if prescribed or per protocol, lay the patient flat (unless breathing or head injury says otherwise), stop visible bleeding with direct pressure, secure intravenous access, and monitor vital signs, oxygen saturation, urine output and consciousness continuously. Do not give oral fluids to a shocked patient, and do not wait for the blood pressure to fall — hypotension is a late sign.',
            bodyAr:
              'اشتبه في الصدمة عند رؤية تسارع نبض مع تضيّق فرق الضغط، وجلد بارد رطب أو مبرقش، وتأخر عودة الشعيرات، وقلق أو ارتباك، ونقص إدرار البول، وهبوط الضغط في مرحلة متأخرة. تصرّف فوراً: اطلب المساعدة، وحافظ على مجرى الهواء مفتوحاً، وأعطِ الأكسجين إذا وُصف أو حسب البروتوكول، ومدّد المريض مستلقياً (ما لم يمنع ذلك التنفس أو إصابة الرأس)، وأوقف النزيف الظاهر بالضغط المباشر، وأمّن وصولاً وريدياً، وراقب العلامات الحيوية والتشبع وإدرار البول والوعي باستمرار. لا تعطِ سوائل بالفم لمريض في صدمة، ولا تنتظر هبوط الضغط — فانخفاض الضغط علامة متأخرة.',
            keyPoints: [
              'Early signs: tachycardia, cool clammy skin, delayed refill, confusion, low urine output',
              'Hypotension is a late sign — do not wait for it',
              'Call for help, airway, oxygen, lie flat, stop bleeding, IV access, monitor',
            ],
            keyPointsAr: [
              'العلامات المبكرة: تسارع النبض وجلد بارد رطب وتأخر عودة الشعيرات وارتباك ونقص البول',
              'هبوط الضغط علامة متأخرة — لا تنتظره',
              'اطلب المساعدة، مجرى الهواء، أكسجين، استلقاء، إيقاف النزيف، وصول وريدي، مراقبة',
            ],
          },
        ],
      },
    ],
    quizSets: [
      {
        id: 'emerg-quiz-01',
        title: 'Emergency Quiz',
        titleAr: 'اختبار الطوارئ',
        description: '10 questions on triage levels, red flags and shock recognition.',
        descriptionAr: '10 أسئلة عن مستويات الفرز وعلامات الخطر والتعرف على الصدمة.',
        category: 'Specialty Quiz',
        level: 5,
        questions: [
          {
            id: 'emerg-q01',
            question: 'In triage, which patient is seen first?',
            questionAr: 'في الفرز، أي مريض يُرى أولاً؟',
            options: [
              'The patient who arrived first',
              'The patient with the most urgent need',
              'The patient with the longest complaint list',
              'The patient who asks loudest',
            ],
            optionsAr: [
              'المريض الذي وصل أولاً',
              'المريض صاحب الحاجة الأكثر إلحاحاً',
              'المريض صاحب أطول قائمة شكاوى',
              'المريض الذي يطلب بصوت أعلى',
            ],
            correctIndex: 1,
            explanation:
              'Triage sorts by urgency, not arrival order — the sickest patient may have arrived last.',
            explanationAr:
              'الفرز يرتّب حسب الإلحاح لا حسب ترتيب الوصول — فأخطر مريض قد يكون آخر من وصل.',
          },
          {
            id: 'emerg-q02',
            question: 'A patient arrives with face droop, arm weakness and slurred speech that started 30 minutes ago. What is the triage priority?',
            questionAr: 'وصل مريض بتدلي الوجه وضعف الذراع وثقل الكلام بدأ منذ 30 دقيقة. ما أولوية الفرز؟',
            options: ['Non-urgent — can safely wait in the waiting room', 'Less urgent — review after other minor cases are seen', 'Urgent — can wait hours before medical assessment happens', 'Emergent — immediate, minutes matter'],
            optionsAr: ['غير عاجل — يمكنه الانتظار بأمان بغرفة الانتظار', 'أقل إلحاحاً — مراجعة بعد الحالات البسيطة الأخرى', 'عاجل — يمكنه الانتظار ساعات قبل التقييم الطبي', 'طارئ — فوري، الدقائق مهمة'],
            correctIndex: 3,
            explanation:
              'Face droop, arm weakness and speech difficulty are stroke signs. Stroke is time-critical: emergent priority and immediate assessment.',
            explanationAr:
              'تدلي الوجه وضعف الذراع وثقل الكلام علامات سكتة. السكتة حساسة للوقت: أولوية طارئة وتقييم فوري.',
          },
          {
            id: 'emerg-q03',
            question: 'Which type of shock is caused by severe bleeding?',
            questionAr: 'أي نوع من الصدمة يسببه النزيف الشديد؟',
            options: ['Cardiogenic', 'Hypovolaemic', 'Obstructive', 'Neurogenic'],
            optionsAr: ['قلبية', 'نقص الحجم', 'انسدادية', 'عصبية'],
            correctIndex: 1,
            explanation:
              'Severe bleeding loses volume, so it is hypovolaemic shock. Cardiogenic is pump failure; obstructive is blocked flow; neurogenic is a distributive form.',
            explanationAr:
              'النزيف الشديد يفقد الحجم فهي صدمة نقص الحجم. القلبية فشل المضخة، والانسدادية انسداد التدفق، والعصبية شكل توزيعي.',
          },
          {
            id: 'emerg-q04',
            question: 'A shocked patient has a heart rate of 128 and cool, clammy skin, but blood pressure is still 118/78. What does this mean?',
            questionAr: 'مريض في صدمة نبضه 128 وجلده بارد رطب، لكن ضغطه ما زال 118/78. ماذا يعني هذا؟',
            options: [
              'Shock is ruled out completely — blood pressure reading is still normal today in clinic',
              'Early compensated shock — the body is compensating and hypotension comes late',
              'The patient is recovering well and needs no further assessment or monitoring',
              'The heart rate reading must be wrong and should simply be ignored now',
            ],
            optionsAr: [
              'الصدمة مستبعدة تماماً — قراءة الضغط ما زالت طبيعية اليوم',
              'صدمة مبكرة معاوضة — الجسم يعوّض وهبوط الضغط يأتي متأخراً',
              'المريض يتعافى جيداً ولا يحتاج مزيداً من التقييم أو المراقبة',
              'قراءة النبض لا بد أنها خاطئة ويجب تجاهلها الآن',
            ],
            correctIndex: 1,
            explanation:
              'In early shock the body compensates with tachycardia and vasoconstriction, so blood pressure can stay normal. Hypotension is a late sign.',
            explanationAr:
              'في الصدمة المبكرة يعوّض الجسم بتسارع النبض وتضيّق الأوعية فيبقى الضغط طبيعياً. هبوط الضغط علامة متأخرة.',
          },
          {
            id: 'emerg-q05',
            draft: true,
            question: 'In a five-level triage system, a patient in cardiac arrest belongs to which level?',
            questionAr: 'في نظام فرز من خمسة مستويات، إلى أي مستوى ينتمي مريض توقف قلبه؟',
            options: [
              'Level 1 — resuscitation, immediate',
              'Level 2 — emergent, minutes',
              'Level 3 — urgent, hours',
              'Level 5 — non-urgent',
            ],
            optionsAr: [
              'المستوى 1 — إنعاش، فوري',
              'المستوى 2 — طارئ، دقائق',
              'المستوى 3 — عاجل، ساعات',
              'المستوى 5 — غير عاجل',
            ],
            correctIndex: 0,
            explanation:
              'Level 1 is resuscitation: conditions that threaten life and need immediate care, such as cardiac arrest, blocked airway or uncontrolled bleeding.',
            explanationAr:
              'المستوى 1 هو الإنعاش: حالات تهدد الحياة وتحتاج رعاية فورية كتوقف القلب وانسداد مجرى الهواء والنزيف غير المسيطر.',
          },
          {
            id: 'emerg-q06',
            draft: true,
            question: 'Triage sorts patients by what?',
            questionAr: 'الفرز يرتب المرضى حسب ماذا؟',
            options: [
              'Order of arrival',
              'Urgency of need',
              'Age, oldest first',
              'Ability to pay',
            ],
            optionsAr: [
              'ترتيب الوصول',
              'إلحاح الحاجة',
              'العمر، الأكبر أولاً',
              'القدرة على الدفع',
            ],
            correctIndex: 1,
            explanation:
              'Triage sorts by how urgently patients need care, not by arrival order. In a crowded department the sickest patient may have arrived last, and triage exists to find them first.',
            explanationAr:
              'الفرز يرتب حسب إلحاح الحاجة للرعاية لا ترتيب الوصول. في القسم المزدحم قد يكون أخطر مريض آخر الواصلين، والفرز موجود ليجده أولاً.',
          },
          {
            id: 'emerg-q07',
            draft: true,
            question: 'Which waiting-room change is a red flag that demands immediate re-triage?',
            questionAr: 'أي تغير في غرفة الانتظار يُعد علامة حمراء تستوجب إعادة الفرز فوراً؟',
            options: [
              'The patient asks for water',
              'New confusion in a waiting patient',
              'A patient falls asleep in the chair',
              'A relative asks how long the wait is',
            ],
            optionsAr: [
              'المريض يطلب ماء',
              'تشوش جديد في مريض منتظر',
              'مريض ينام على الكرسي',
              'قريب يسأل عن مدة الانتظار',
            ],
            correctIndex: 1,
            explanation:
              'New confusion, breathing difficulty, chest pain, stroke signs and uncontrolled bleeding are red flags that jump the queue. Waiting patients are reassessed on schedule and immediately when anyone voices concern.',
            explanationAr:
              'التشوش الجديد وصعوبة التنفس وألم الصدر وعلامات السكتة والنزيف غير المسيطر علامات حمراء تتجاوز الطابور. المنتظرون يُعاد تقييمهم في مواعيدهم وفوراً عند أي قلق.',
          },
          {
            id: 'emerg-q08',
            draft: true,
            question: 'A triaged patient waiting with chest pain becomes pale, sweaty and drowsy. What happens next?',
            questionAr: 'مريض فُرز وهو ينتظر بألم صدر أصبح شاحباً متعرقاً نعساً. ماذا يحدث تالياً؟',
            options: [
              'He keeps his original triage category',
              'He is re-triaged and moved up immediately',
              'He is given a chair further from the door',
              'His details are updated at reception',
            ],
            optionsAr: [
              'يحتفظ بفئة فرزه الأصلية',
              'يُعاد فرزه ويُرفع فوراً',
              'يُنقل لكرسي أبعد عن الباب',
              'تُحدَّث بياناته عند الاستقبال',
            ],
            correctIndex: 2,
            explanation:
              'Triage is a snapshot and patients change. Deterioration in the waiting room — pallor, sweating, drowsiness with chest pain — means immediate re-triage and escalation, since chest pain can become arrest.',
            explanationAr:
              'الفرز لقطة لحظية والمرضى يتغيرون. التدهور في الانتظار — شحوب وتعرق ونعاس مع ألم صدر — يعني إعادة فرز وتصعيداً فورياً لأن ألم الصدر قد يصبح توقف قلب.',
          },
          {
            id: 'emerg-q09',
            draft: true,
            question: 'In first response to suspected shock, after calling for help, the nurse prioritises what?',
            questionAr: 'في الاستجابة الأولى لشك الصدمة، بعد طلب المساعدة، ما أولوية الممرض؟',
            options: [
              'A full head-to-toe examination before any resuscitation steps are started',
              'Airway, breathing and circulation, with the patient laid flat',
              'A detailed medical history taken from patient and family members first',
              'Food and fluids by mouth to keep strength up during shock',
            ],
            optionsAr: [
              'فحص كامل من الرأس للقدم قبل بدء أي خطوات إنعاش للمريض',
              'مجرى الهواء والتنفس والدورة مع إضجاع المريض مستوياً',
              'تاريخ طبي مفصل مأخوذ من المريض وأفراد العائلة',
              'طعام وشراب بالفم للحفاظ على القوة أثناء الصدمة',
            ],
            correctIndex: 1,
            explanation:
              'Shock care is ABCDE first: an open airway, supported breathing, circulation with IV access, control of any bleeding, and the patient kept flat and warm. Detailed history and examination follow stabilisation.',
            explanationAr:
              'رعاية الصدمة تبدأ بـABCDE: مجرى هواء مفتوح وتنفس مدعوم ودورة بفتح وريد والسيطرة على أي نزيف وإضجاع المريض مستوياً ودافئاً. التاريخ والفحص المفصلان يأتيان بعد التثبيت.',
          },
          {
            id: 'emerg-q10',
            draft: true,
            question: 'A mother insists her quiet, listless child is "not himself", though his vital signs are borderline normal. What should the triage nurse do?',
            questionAr: 'أم تصر أن طفلها الهادئ الخامل "ليس على طبيعته" رغم أن علاماته الحيوية على حدود الطبيعي. ماذا تفعل ممرضة الفرز؟',
            options: [
              'Reassure her the vital sign numbers are fine and send them home today',
              'Treat the parental concern as a red flag and look again carefully',
              'Ask them to wait their turn in the waiting room queue',
              'Book a clinic appointment for next week and discharge them today',
            ],
            optionsAr: [
              'طمئنها أن أرقام العلامات الحيوية سليمة وأرسلهم إلى المنزل',
              'عامل قلق الأهل كعلامة حمراء وأعد الفحص بعناية',
              'اطلب منهم انتظار دورهم في طابور غرفة الانتظار',
              'احجز موعد عيادة للأسبوع القادم واصرفهم اليوم',
            ],
            correctIndex: 1,
            explanation:
              'A worried parent of a quiet child is a recognised red flag: carers know the baseline better than any chart. Concern from anyone — including non-clinical staff — is a reason to reassess immediately.',
            explanationAr:
              'قلق والد لطفل هادئ علامة حمراء معروفة: مقدمو الرعاية يعرفون خط الأساس أفضل من أي سجل. قلق أي شخص — حتى غير الكلينيكيين — سبب لإعادة التقييم فوراً.',
          },
        ],
      },
    ],
    decks: [
      {
        id: 'emerg-deck-01',
        title: 'Emergency Essentials',
        titleAr: 'أساسيات الطوارئ',
        description: 'Triage levels, stroke signs and shock recognition in six cards.',
        descriptionAr: 'مستويات الفرز وعلامات السكتة والتعرف على الصدمة في 6 بطاقات.',
        cards: [
          {
            id: 'emerg-fc-01',
            front: 'What does triage sort by?',
            back: 'By urgency of need — not by arrival order.',
            backAr: 'حسب إلحاح الحاجة — لا حسب ترتيب الوصول.',
          },
          {
            id: 'emerg-fc-02',
            front: 'Name the five triage levels.',
            back: '1 Resuscitation, 2 Emergent, 3 Urgent, 4 Less urgent, 5 Non-urgent.',
            backAr: '1 إنعاش، 2 طارئ، 3 عاجل، 4 أقل إلحاحاً، 5 غير عاجل.',
          },
          {
            id: 'emerg-fc-03',
            front: 'What are the three FAST stroke signs?',
            back: 'Face droop, Arm weakness, Speech difficulty — Time to call for help immediately.',
            backAr: 'تدلي الوجه وضعف الذراع وصعوبة الكلام — وقت طلب المساعدة فوراً.',
          },
          {
            id: 'emerg-fc-04',
            front: 'What is shock?',
            back: 'Failure of blood flow to meet tissue oxygen needs — organs begin to fail.',
            backAr: 'فشل تدفق الدم في تلبية احتياجات الأنسجة من الأكسجين — فتبدأ الأعضاء في الفشل.',
          },
          {
            id: 'emerg-fc-05',
            front: 'Name the four main types of shock.',
            back: 'Hypovolaemic, cardiogenic, distributive, obstructive.',
            backAr: 'نقص الحجم والقلبية والتوزيعية والانسدادية.',
          },
          {
            id: 'emerg-fc-06',
            front: 'Why is a normal blood pressure not reassuring in early shock?',
            back: 'The body compensates with tachycardia and vasoconstriction; hypotension is a late sign.',
            backAr: 'الجسم يعوّض بتسارع النبض وتضيّق الأوعية؛ وهبوط الضغط علامة متأخرة.',
          },
        ],
      },
    ],
  },
  {
    id: 'peds',
    name: 'Pediatrics',
    nameAr: 'طب الأطفال',
    tagline: 'Small patients, different rules',
    taglineAr: 'مرضى صغار وقواعد مختلفة',
    description:
      'Children are not small adults: their airways, vital signs, fluid needs and drug doses all change with age and weight, and their development shapes how they understand illness and pain. The paediatric nurse assesses the child and supports the family. This track covers paediatric assessment and the common problems of fever and dehydration. This track is the front door to the full pathway below: 42 real lessons in 8 stages, with quizzes and flashcards linked at every stage.',
    descriptionAr:
      'الأطفال ليسوا بالغين صغاراً: فمجرى الهواء والعلامات الحيوية واحتياجات السوائل وجرعات الأدوية كلها تتغير مع العمر والوزن، ونموهم يشكّل فهمهم للمرض والألم. ممرض الأطفال يقيّم الطفل ويدعم الأسرة. يغطي هذا المسار تقييم الأطفال والمشكلتين الشائعتين الحمى والجفاف. هذا المسار هو الباب الأمامي للمسار الكامل أسفله: 42 درساً حقيقياً في 8 مراحل، مع اختبارات وبطاقات مرتبطة في كل مرحلة.',
    standards: ['NCLEX', 'QSEN', 'ICN', 'WHO'],
    lessons: [
      {
        id: 'peds-01',
        level: 5,
        levelName: 'Specialty',
        unit: 'Pediatrics',
        title: 'Paediatric Assessment: Children Are Not Small Adults',
        subtitle: 'Age, weight and development change everything',
        subtitleAr: 'العمر والوزن والنمو يغيّرون كل شيء',
        durationMin: 17,
        quizSetId: 'peds-quiz-01',
        sections: [
          {
            title: 'How children differ',
            titleAr: 'كيف يختلف الأطفال',
            bodyEn:
              'A child’s airway is narrower, shorter and higher than an adult’s, so it blocks more easily and the tongue can obstruct it. Infants breathe mainly through the nose and through the diaphragm, and their heart and respiratory rates are much faster — a newborn may breathe 30–60 times a minute and have a heart rate of 120–160. Body surface area is large relative to weight, so children lose heat and fluid faster. Almost every drug dose and fluid amount is calculated by weight in kilograms, so an accurate weight is a safety step, not paperwork: weigh the child, double-check the calculation, and have a second nurse check high-risk doses.',
            bodyAr:
              'مجرى هواء الطفل أضيق وأقصر وأعلى من البالغ فينسد بسهولة أكبر وقد يسده اللسان. والرضع يتنفسون أساساً عبر الأنف وبالحجاب الحاجز، ومعدل القلب والتنفس لديهم أسرع بكثير — فالمولود قد يتنفس 30–60 مرة في الدقيقة ونبضه 120–160. ومساحة سطح الجسم كبيرة بالنسبة للوزن فيفقدون الحرارة والسوائل أسرع. وتُحسب كل جرعة دواء وكمية سوائل تقريباً بالوزن بالكيلوغرام، لذا فالوزن الدقيق خطوة أمان لا أوراق: زِن الطفل وتحقق مرتين من الحساب واطلب من ممرض ثانٍ مراجعة الجرعات عالية الخطورة.',
            keyPoints: [
              'Narrower, higher airway that blocks easily; infants are nose breathers',
              'Faster heart and respiratory rates; faster heat and fluid loss',
              'Doses and fluids are weight-based — accurate weight is a safety step',
            ],
            keyPointsAr: [
              'مجرى هواء أضيق وأعلى ينسد بسهولة؛ والرضع يتنفسون عبر الأنف',
              'معدل قلب وتنفس أسرع؛ وفقد أسرع للحرارة والسوائل',
              'الجرعات والسوائل حسب الوزن — الوزن الدقيق خطوة أمان',
            ],
          },
          {
            title: 'Assessing the child and the family',
            titleAr: 'تقييم الطفل والأسرة',
            bodyEn:
              'Assess the child in the parent’s arms or lap when possible — a crying, frightened child gives misleading vital signs. Watch first, touch last: observe work of breathing, colour, alertness and interaction before you touch the child. Ask about feeding, wet nappies or urine output, immunisations, allergies, recent illness and who cares for the child at home. Match your language to the child’s age: toddlers need simple words and a parent nearby, school-age children want to know what will happen and why, and adolescents need privacy and to be spoken to directly. Always explain to parents what you are doing and what to watch for at home.',
            bodyAr:
              'قيّم الطفل في حضن والده أو على رجليه كلما أمكن — فالطفل الباكي الخائف يعطي علامات حيوية مضللة. راقب أولاً والمس أخيراً: لاحظ جهد التنفس واللون واليقظة والتفاعل قبل لمس الطفل. واسأل عن الرضاعة والحفاضات المبللة أو إدرار البول والتطعيمات والحساسية والمرض الحديث ومن يعتني بالطفل في البيت. وطابق لغتك مع عمر الطفل: فالصغار يحتاجون كلمات بسيطة ووالداً قريباً، وأطفال المدرسة يريدون معرفة ما سيحدث ولماذا، والمراهقون يحتاجون خصوصية ومخاطبة مباشرة. واشرح للوالدين دائماً ما تفعله وما يراقبانه في البيت.',
            keyPoints: [
              'Assess in the parent’s arms when possible; watch first, touch last',
              'Ask about feeding, urine output, immunisations and allergies',
              'Match language to age; adolescents need privacy and direct talk',
            ],
            keyPointsAr: [
              'قيّم في حضن الوالد كلما أمكن؛ راقب أولاً والمس أخيراً',
              'اسأل عن الرضاعة وإدرار البول والتطعيمات والحساسية',
              'طابق اللغة مع العمر؛ والمراهقون يحتاجون خصوصية ومخاطبة مباشرة',
            ],
          },
        ],
      },
      {
        id: 'peds-02',
        level: 5,
        levelName: 'Specialty',
        unit: 'Pediatrics',
        title: 'Fever and Dehydration in Children',
        subtitle: 'Common, usually mild — and sometimes dangerous',
        subtitleAr: 'شائعة وغالباً بسيطة — وأحياناً خطيرة',
        durationMin: 16,
        quizSetId: 'peds-quiz-01',
        sections: [
          {
            title: 'Assessing fever',
            titleAr: 'تقييم الحمى',
            bodyEn:
              'Fever is a temperature of 38.0 °C or higher, and in children it is usually a sign that the body is fighting infection — the height of the fever alone does not tell you how sick the child is. What matters is how the child looks and behaves: alertness, colour, breathing, feeding, urine output and response to the parent. Red flags are a fever in an infant under 3 months, a temperature above 40 °C, a stiff neck, a rash that does not fade when pressed, a fit (seizure), difficulty breathing, persistent vomiting, or a child who is unusually drowsy or inconsolable. Measure temperature correctly for the age and site, record it with the method, and give antipyretics only as prescribed — they ease discomfort but do not treat the cause.',
            bodyAr:
              'الحمى حرارة 38.0 درجة مئوية أو أكثر، وعند الأطفال غالباً ما تكون علامة أن الجسم يقاوم عدوى — وارتفاع الحمى وحده لا يخبرك بمدى مرض الطفل. المهم هو شكل الطفل وتصرفه: اليقظة واللون والتنفس والرضاعة وإدرار البول واستجابته لوالده. علامات الخطر هي الحمى عند رضيع دون 3 أشهر، وحرارة فوق 40 درجة، وتيبس الرقبة، وطفح لا يختفي عند الضغط، ونوبة تشنج، وصعوبة تنفس، وقيء مستمر، أو طفل نعسان بشكل غير معتاد أو لا يهدأ. قِس الحرارة بالطريقة الصحيحة للعمر والموقع وسجّلها مع الطريقة، وأعطِ خافض الحرارة فقط كما وُصف — فهو يخفف الانزعاج ولا يعالج السبب.',
            keyPoints: [
              'Fever is 38.0 °C or higher; its height alone does not show severity',
              'Judge the child, not the number: alertness, colour, breathing, feeding, urine',
              'Red flags: under 3 months, above 40 °C, stiff neck, non-fading rash, seizure',
            ],
            keyPointsAr: [
              'الحمى 38.0 درجة أو أكثر؛ وارتفاعها وحده لا يدل على الشدة',
              'قيّم الطفل لا الرقم: اليقظة واللون والتنفس والرضاعة والبول',
              'علامات الخطر: دون 3 أشهر وفوق 40 درجة وتيبس الرقبة وطفح لا يختفي وتشنج',
            ],
          },
          {
            title: 'Dehydration and oral rehydration',
            titleAr: 'الجفاف والإماهة الفموية',
            bodyEn:
              'Children dehydrate faster than adults because they have more body water turnover and smaller reserves, and vomiting or diarrhoea can tip them over quickly. Mild dehydration shows as a dry mouth, fewer wet nappies or less urine, and thirst; moderate adds a sunken fontanelle in infants, sunken eyes, fewer tears, a dry tongue and reduced activity; severe adds lethargy or unconsciousness, very dry skin, a fast weak pulse and almost no urine — a medical emergency. Oral rehydration solution (ORS) is the first treatment for mild to moderate dehydration: small frequent sips, about 5 mL every few minutes, increasing as tolerated. Do not give sugary drinks, sports drinks or plain water alone for rehydration — ORS replaces water and salts in the right balance. Teach parents the signs to return for: no urine for 8 hours, blood in stool, persistent vomiting, extreme sleepiness or a fever that does not settle.',
            bodyAr:
              'الأطفال يجفّون أسرع من البالغين لأن دوران الماء في أجسامهم أكبر واحتياطياتهم أصغر، والقيء أو الإسهال قد يقلبهم بسرعة. الجفاف الخفيف يظهر كجفاف الفم وقلة الحفاضات المبللة أو البول والعطش؛ والمتوسط يضيف يافوخاً غائراً عند الرضع وعيوناً غائرة وقلة دموع ولساناً جافاً ونشاطاً أقل؛ والشديد يضيف خمولاً أو فقدان وعي وجلداً جافاً جداً ونبضاً سريعاً ضعيفاً وبولاً شبه منعدم — طارئ طبي. محلول الإماهة الفموية (ORS) هو العلاج الأول للجفاف الخفيف والمتوسط: رشفات صغيرة متكررة، نحو 5 مل كل بضع دقائق، تزيد حسب التحمل. لا تعطِ مشروبات سكرية أو رياضية أو ماءً وحده للإماهة — فـ ORS يعوّض الماء والأملاح بالتوازن الصحيح. وعلّم الوالدين علامات العودة: لا بول 8 ساعات، أو دم في البراز، أو قيء مستمر، أو نعاس شديد، أو حمى لا تهدأ.',
            keyPoints: [
              'Children dehydrate fast: small reserves, vomiting and diarrhoea tip them over',
              'ORS in small frequent sips is first treatment for mild to moderate dehydration',
              'Severe signs — lethargy, almost no urine, fast weak pulse — are an emergency',
            ],
            keyPointsAr: [
              'الأطفال يجفّون بسرعة: احتياطيات صغيرة والقيء والإسهال يقلبانهم',
              'محلول ORS برشفات صغيرة متكررة هو العلاج الأول للجفاف الخفيف والمتوسط',
              'علامات الشدة — الخمول وبول شبه منعدم ونبض سريع ضعيف — طارئ',
            ],
          },
        ],
      },
    ],
    quizSets: [
      {
        id: 'peds-quiz-01',
        title: 'Pediatrics Quiz',
        titleAr: 'اختبار طب الأطفال',
        description: '10 questions on paediatric assessment, fever and dehydration.',
        descriptionAr: '10 أسئلة عن تقييم الأطفال والحمى والجفاف.',
        category: 'Specialty Quiz',
        level: 5,
        questions: [
          {
            id: 'peds-q01',
            question: 'How are most drug doses calculated for children?',
            questionAr: 'كيف تُحسب معظم جرعات الأدوية للأطفال؟',
            options: [
              'By adult dose, halved',
              'By weight in kilograms',
              'By height only',
              'The same dose for every child',
            ],
            optionsAr: [
              'بنصف جرعة البالغ',
              'حسب الوزن بالكيلوغرام',
              'حسب الطول فقط',
              'نفس الجرعة لكل طفل',
            ],
            correctIndex: 1,
            explanation:
              'Almost every paediatric dose and fluid amount is weight-based, so an accurate weight in kilograms is a safety step.',
            explanationAr:
              'كل جرعة أطفال وكمية سوائل تقريباً تُحسب حسب الوزن، لذا فالوزن الدقيق بالكيلوغرام خطوة أمان.',
          },
          {
            id: 'peds-q02',
            question: 'A 2-month-old infant has a fever of 38.5 °C. What is the correct action?',
            questionAr: 'رضيع عمره شهران حرارته 38.5 درجة مئوية. ما التصرف الصحيح؟',
            options: [
              'Reassure the parents — fever is always harmless',
              'Treat it as a red flag and escalate for urgent assessment',
              'Wait a week to see what happens',
              'Give an adult dose of antipyretic',
            ],
            optionsAr: [
              'طمأنة الوالدين — الحمى دائماً غير ضارة',
              'التعامل معها كعلامة خطر والتصعيد لتقييم عاجل',
              'الانتظار أسبوعاً لمعرفة ما يحدث',
              'إعطاء جرعة بالغ من خافض الحرارة',
            ],
            correctIndex: 1,
            explanation:
              'Fever in an infant under 3 months is a red flag — young infants can deteriorate quickly and need urgent assessment.',
            explanationAr:
              'الحمى عند رضيع دون 3 أشهر علامة خطر — فالرضع الصغار قد يتدهورون بسرعة ويحتاجون تقييماً عاجلاً.',
          },
          {
            id: 'peds-q03',
            question: 'Which finding suggests moderate dehydration in an infant?',
            questionAr: 'أي مما يلي يوحي بجفاف متوسط عند رضيع؟',
            options: [
              'Sunken fontanelle, sunken eyes and fewer tears',
              'A single wet nappy in 24 hours with lethargy',
              'Normal tears and normal activity',
              'A slightly faster heart rate only',
            ],
            optionsAr: [
              'يافوخ غائر وعيون غائرة ودموع أقل',
              'حفاضة مبللة واحدة في 24 ساعة مع خمول',
              'دموع طبيعية ونشاط طبيعي',
              'تسارع طفيف في النبض فقط',
            ],
            correctIndex: 0,
            explanation:
              'Sunken fontanelle, sunken eyes, fewer tears and reduced activity are moderate signs. Almost no urine with lethargy is severe.',
            explanationAr:
              'اليافوخ الغائر والعيون الغائرة وقلة الدموع وقلة النشاط علامات متوسطة. أما بول شبه منعدم مع خمول فهو شديد.',
          },
          {
            id: 'peds-q04',
            question: 'What is the first treatment for mild to moderate dehydration in a child?',
            questionAr: 'ما العلاج الأول للجفاف الخفيف والمتوسط عند الطفل؟',
            options: [
              'Sugary fizzy drinks given in large volumes to replace fluid losses',
              'Plain water only, with no salts or sugar added at all',
              'Oral rehydration solution (ORS) in small frequent sips',
              'No fluids at all until diarrhoea stops completely by itself',
            ],
            optionsAr: [
              'مشروبات غازية سكرية بكميات كبيرة لتعويض سوائل الجسم المفقودة',
              'ماء وحده دون أملاح أو سكر مضاف إطلاقاً',
              'محلول الإماهة الفموية (ORS) برشفات صغيرة متكررة',
              'لا سوائل إطلاقاً حتى يتوقف الإسهال تماماً وحده',
            ],
            correctIndex: 2,
            explanation:
              'ORS replaces water and salts in the right balance. Sugary drinks and plain water alone do not, and can make diarrhoea worse.',
            explanationAr:
              'محلول ORS يعوّض الماء والأملاح بالتوازن الصحيح. أما المشروبات السكرية والماء وحده فلا، وقد تزيد الإسهال سوءاً.',
          },
          {
            id: 'peds-q05',
            draft: true,
            question: 'Before giving any medicine to a child, the nurse must first confirm what?',
            questionAr: 'قبل إعطاء أي دواء لطفل، ما الذي يجب أن يؤكده الممرض أولاً؟',
            options: [
              'The child’s favourite flavour',
              'The child’s current weight in kilograms',
              'The parents’ insurance status',
              'The child’s school year',
            ],
            optionsAr: [
              'النكهة المفضلة للطفل',
              'وزن الطفل الحالي بالكيلوغرام',
              'حالة تأمين الوالدين',
              'الصف الدراسي للطفل',
            ],
            correctIndex: 1,
            explanation:
              'Paediatric doses are calculated per kilogram, so an up-to-date measured weight is essential before dosing. Estimating weight from age alone is a recognised source of dangerous dosing errors.',
            explanationAr:
              'جرعات الأطفال تُحسب بالكيلوغرام، لذا الوزن المقاس الحديث ضروري قبل الجرعة. تقدير الوزن من العمر وحده مصدر معروف لأخطاء جرعات خطيرة.',
          },
          {
            id: 'peds-q06',
            draft: true,
            question: 'Which set of findings suggests dehydration in a young child?',
            questionAr: 'أي مجموعة نتائج توحي بالجفاف عند طفل صغير؟',
            options: [
              'Sunken eyes, dry mouth, few wet nappies, lethargy',
              'High energy, moist mouth, frequent urination and normal skin turgor',
              'Weight gain, oedema, bounding pulses and raised blood pressure',
              'Rash, sneezing and itchy eyes with clear nasal discharge present',
            ],
            optionsAr: [
              'عينان غائرتان وفم جاف وحفاضات مبللة قليلة وخمول',
              'نشاط عالٍ وفم رطب وتبول متكرر ومرونة جلد طبيعية تماماً',
              'زيادة وزن ووذمة ونبضات واثبة وارتفاع ضغط الدم',
              'طفح وعطاس وحكة في العينين مع إفرازات أنفية',
            ],
            correctIndex: 0,
            explanation:
              'Dehydration in children shows as sunken eyes and fontanelle, dry mucous membranes, reduced urine output (few wet nappies), lethargy and poor feeding. Urine output is one of the most reliable markers.',
            explanationAr:
              'يظهر الجفاف عند الأطفال بغور العينين واليافوخ وجفاف الأغشية المخاطية وقلة البول (حفاضات مبللة قليلة) والخمول وضعف الرضاعة. كمية البول من أصدق المؤشرات.',
          },
          {
            id: 'peds-q07',
            draft: true,
            question: 'A two-month-old baby has a measured temperature of 38.2 °C. Why does this matter?',
            questionAr: 'رضيع عمره شهران حرارته المقاسة 38.2 درجة. لماذا يهم هذا؟',
            options: [
              'It is normal for this age and needs no medical review at all today or tomorrow',
              'Any fever in an infant under three months needs urgent medical review',
              'It only matters above 40 °C, so wait and watch at home',
              'Fever this young is always teething and nothing more serious ever',
            ],
            optionsAr: [
              'هذا طبيعي في هذا العمر ولا يحتاج مراجعة طبية إطلاقاً اليوم',
              'أي حمى في رضيع دون ثلاثة أشهر تحتاج مراجعة طبية عاجلة',
              'يهم فقط فوق 40 درجة لذا انتظر وراقب بالمنزل',
              'الحمى في هذا العمر دائماً بسبب التسنين لا أكثر',
            ],
            correctIndex: 1,
            explanation:
              'Infants under three months have immature immunity and can hide serious bacterial infection behind non-specific signs. A fever of 38 °C or more in this age group is always escalated for urgent review.',
            explanationAr:
              'الرضع دون ثلاثة أشهر مناعتهم غير مكتملة وقد يخفون عدوى بكتيرية خطيرة خلف علامات غير نوعية. حمى 38 درجة أو أكثر في هذا العمر تُصعَّد دائماً لمراجعة عاجلة.',
          },
          {
            id: 'peds-q08',
            draft: true,
            question: 'Compared with an adult, a normal resting heart rate for a toddler is what?',
            questionAr: 'مقارنة بالبالغ، معدل نبض الراحة الطبيعي لطفل صغير يكون ماذا؟',
            options: [
              'Lower',
              'About the same',
              'Higher',
              'Unmeasurable',
            ],
            optionsAr: [
              'أقل',
              'نحو نفس المعدل',
              'أعلى',
              'لا يمكن قياسه',
            ],
            correctIndex: 2,
            explanation:
              'Children run faster hearts and faster breathing than adults, and the normal range narrows as they grow. A toddler rate that would signal shock in an adult can be entirely normal — paediatric ranges must be used.',
            explanationAr:
              'قلوب الأطفال وتنفسهم أسرع من البالغين، والنطاق الطبيعي يضيق مع النمو. معدل يوحي بالصدمة عند بالغ قد يكون طبيعياً تماماً لطفل صغير — يجب استخدام نطاقات الأطفال.',
          },
          {
            id: 'peds-q09',
            draft: true,
            question: 'When assessing circulation in a sick child, a capillary refill time over how many seconds is abnormal?',
            questionAr: 'عند تقييم الدورة الدموية في طفل مريض، إعادة امتلاء شعري تتجاوز كم ثانية تُعد غير طبيعية؟',
            options: [
              'One second',
              'Two seconds',
              'Five seconds',
              'Ten seconds',
            ],
            optionsAr: [
              'ثانية واحدة',
              'ثانيتان',
              'خمس ثوانٍ',
              'عشر ثوانٍ',
            ],
            correctIndex: 1,
            explanation:
              'As in adults, capillary refill over two seconds is abnormal in children and suggests poor perfusion, dehydration or shock. It is assessed with pulse, blood pressure, urine output and level of activity.',
            explanationAr:
              'كما في البالغين، إعادة الامتلاء الشعري فوق ثانيتين غير طبيعية عند الأطفال وتوحي بضعف التروية أو الجفاف أو الصدمة. تُقاس مع النبض والضغط والبول ومستوى النشاط.',
          },
          {
            id: 'peds-q10',
            draft: true,
            question: 'Which single measure best tracks whether a dehydrated child is improving with treatment?',
            questionAr: 'أي قياس مفرد يتتبع أفضل ما إذا كان الطفل المصاب بالجفاف يتحسن مع العلاج؟',
            options: [
              'Temperature',
              'Urine output and weight',
              'Appetite for sweets',
              'Screen time',
            ],
            optionsAr: [
              'الحرارة',
              'كمية البول والوزن',
              'الشهية للحلوى',
              'وقت الشاشات',
            ],
            correctIndex: 1,
            explanation:
              'Urine output and weight are the objective markers of hydration: rising wet nappies and weight moving back toward baseline show rehydration is working. Behaviour improves too, but it is subjective.',
            explanationAr:
              'كمية البول والوزن هما المؤشران الموضوعيان للترطيب: زيادة الحفاضات المبللة وعودة الوزن نحو الأساس تظهر نجاح المعالجة. السلوك يتحسن أيضاً لكنه ذاتي.',
          },
        ],
      },
    ],
    decks: [
      {
        id: 'peds-deck-01',
        title: 'Pediatrics Essentials',
        titleAr: 'أساسيات طب الأطفال',
        description: 'Weight-based dosing, fever red flags and dehydration in six cards.',
        descriptionAr: 'الجرعات حسب الوزن وعلامات خطر الحمى والجفاف في 6 بطاقات.',
        cards: [
          {
            id: 'peds-fc-01',
            front: 'How are paediatric drug doses usually calculated?',
            back: 'By weight in kilograms — an accurate weight is a safety step, and high-risk doses need a second check.',
            backAr: 'حسب الوزن بالكيلوغرام — والوزن الدقيق خطوة أمان، والجرعات عالية الخطورة تحتاج مراجعة ثانية.',
          },
          {
            id: 'peds-fc-02',
            front: 'What is a normal newborn heart rate?',
            back: 'About 120–160 beats per minute — much faster than an adult.',
            backAr: 'نحو 120–160 نبضة في الدقيقة — أسرع بكثير من البالغ.',
          },
          {
            id: 'peds-fc-03',
            front: 'Why assess a child in the parent’s arms when possible?',
            back: 'A crying, frightened child gives misleading vital signs; a calm child gives truer ones.',
            backAr: 'الطفل الباكي الخائف يعطي علامات حيوية مضللة؛ والطفل الهادئ يعطي قياسات أدق.',
          },
          {
            id: 'peds-fc-04',
            front: 'What temperature counts as fever in a child?',
            back: '38.0 °C or higher — but judge the child (alertness, breathing, feeding, urine), not the number alone.',
            backAr: '38.0 درجة أو أكثر — لكن قيّم الطفل (اليقظة والتنفس والرضاعة والبول) لا الرقم وحده.',
          },
          {
            id: 'peds-fc-05',
            front: 'Fever in an infant under 3 months: reassure or escalate?',
            back: 'Escalate — it is a red flag needing urgent assessment.',
            backAr: 'صعّد — فهي علامة خطر تحتاج تقييماً عاجلاً.',
          },
          {
            id: 'peds-fc-06',
            front: 'What is ORS and when is it used?',
            back: 'Oral rehydration solution — first treatment for mild to moderate dehydration, given in small frequent sips.',
            backAr: 'محلول الإماهة الفموية — العلاج الأول للجفاف الخفيف والمتوسط، يُعطى برشفات صغيرة متكررة.',
          },
        ],
      },
    ],
  },
  {
    id: 'ob',
    name: 'Obstetrics & Maternity',
    nameAr: 'التوليد والأمومة',
    tagline: 'Safe birth, supported mothers',
    taglineAr: 'ولادة آمنة وأمهات مدعومات',
    description:
      'Maternity nursing supports women through pregnancy, labour, birth and the postnatal period — two patients at once, mother and baby. The maternity nurse knows normal labour, watches for the complications that can turn it dangerous, and supports bonding and breastfeeding. This track covers the stages of normal labour and the leading cause of maternal death worldwide: postpartum haemorrhage. This track is the front door to the full pathway below: 44 real lessons in 8 stages, with quizzes and flashcards linked at every stage.',
    descriptionAr:
      'تمريض الأمومة يدعم النساء خلال الحمل والمخاض والولادة وفترة ما بعد الولادة — مريضان في آن واحد: الأم والطفل. ممرض التوليد يعرف المخاض الطبيعي ويراقب المضاعفات التي قد تجعله خطيراً ويدعم الترابط والرضاعة الطبيعية. يغطي هذا المسار مراحل المخاض الطبيعي والسبب الأول لوفيات الأمهات عالمياً: نزيف ما بعد الولادة. هذا المسار هو الباب الأمامي للمسار الكامل أسفله: 44 درساً حقيقياً في 8 مراحل، مع اختبارات وبطاقات مرتبطة في كل مرحلة.',
    standards: ['NCLEX', 'QSEN', 'ICN', 'WHO'],
    lessons: [
      {
        id: 'ob-01',
        level: 5,
        levelName: 'Specialty',
        unit: 'Obstetrics & Maternity',
        title: 'Normal Labour: Stages and Nursing Support',
        subtitle: 'Four stages, one continuous watch',
        subtitleAr: 'أربع مراحل ومراقبة مستمرة واحدة',
        durationMin: 18,
        quizSetId: 'ob-quiz-01',
        sections: [
          {
            title: 'The four stages of labour',
            titleAr: 'مراحل المخاض الأربع',
            bodyEn:
              'Labour has four stages. Stage 1 is cervical dilatation, from the start of regular contractions until the cervix is fully dilated at 10 cm — the longest stage, with a latent phase (slow, early) and an active phase (faster, from about 4–6 cm). Stage 2 is from full dilatation to the birth of the baby, when pushing begins. Stage 3 is from the birth of the baby to the birth of the placenta. Stage 4 is the first 1–2 hours after birth, when the uterus must stay contracted and bleeding must be watched closely. Throughout labour, monitor the mother’s vital signs, contractions, pain, fluid intake and urine output, and the baby’s heart rate and movements.',
            bodyAr:
              'للمخاض أربع مراحل. المرحلة الأولى اتساع عنق الرحم من بداية الانقباضات المنتظمة حتى الاتساع الكامل 10 سم — وهي الأطول، بطور كامن (بطيء ومبكر) وطور نشط (أسرع، من نحو 4–6 سم). المرحلة الثانية من الاتساع الكامل حتى ولادة الطفل، وفيها يبدأ الدفع. المرحلة الثالثة من ولادة الطفل حتى ولادة المشيمة. المرحلة الرابعة هي أول ساعة إلى ساعتين بعد الولادة، وفيها يجب أن يبقى الرحم منقبضاً وأن يُراقب النزيف عن كثب. وطوال المخاض راقب العلامات الحيوية للأم والانقباضات والألم والسوائل وإدرار البول، ومعدل قلب الطفل وحركاته.',
            keyPoints: [
              'Stage 1: dilatation to 10 cm (latent, then active); Stage 2: birth of the baby',
              'Stage 3: birth of the placenta; Stage 4: first 1–2 hours after birth',
              'Monitor mother (vitals, contractions, pain, urine) and baby (heart rate, movements)',
            ],
            keyPointsAr: [
              'المرحلة 1: اتساع حتى 10 سم (كامن ثم نشط)؛ المرحلة 2: ولادة الطفل',
              'المرحلة 3: ولادة المشيمة؛ المرحلة 4: أول ساعة إلى ساعتين بعد الولادة',
              'راقب الأم (العلامات والانقباضات والألم والبول) والطفل (معدل القلب والحركات)',
            ],
          },
          {
            title: 'Supporting the woman in labour',
            titleAr: 'دعم المرأة أثناء المخاض',
            bodyEn:
              'Good labour support is continuous presence, calm explanation and respect for the woman’s choices. Encourage movement and upright positions in the first stage, which can shorten labour and ease pain; encourage emptying the bladder regularly, sips of fluid, and rest between contractions. Pain relief options include breathing and relaxation, position changes, water, massage, and prescribed medicines or epidural analgesia — explain each option honestly, including benefits and limits, and support the woman’s choice. Watch for warning signs at every stage: heavy bleeding, severe headache or visual changes, a sudden fall in the baby’s heart rate, fever, or a cord or hand presenting before the baby.',
            bodyAr:
              'الدعم الجيد للمخاض هو الحضور المستمر والشرح الهادئ واحترام خيارات المرأة. شجّع الحركة والوضعيات القائمة في المرحلة الأولى، فقد تقصّر المخاض وتخفف الألم؛ وشجّع إفراغ المثانة بانتظام ورشفات السوائل والراحة بين الانقباضات. خيارات تخفيف الألم تشمل التنفس والاسترخاء وتغيير الوضعية والماء والتدليك والأدوية الموصوفة أو التخدير فوق الجافية — اشرح كل خيار بصدق، بما فيه الفوائد والحدود، وادعم اختيار المرأة. وراقب علامات التحذير في كل مرحلة: نزيف غزير أو صداع شديد أو تغيرات بصرية أو هبوط مفاجئ في قلب الطفل أو حمى أو ظهور الحبل السري أو يد قبل الطفل.',
            keyPoints: [
              'Continuous presence, calm explanation, respect for choices',
              'Movement and upright positions can shorten stage 1 and ease pain',
              'Watch for heavy bleeding, headache with visual change, or a falling fetal heart rate',
            ],
            keyPointsAr: [
              'حضور مستمر وشرح هادئ واحترام للخيارات',
              'الحركة والوضعيات القائمة قد تقصّر المرحلة الأولى وتخفف الألم',
              'راقب النزيف الغزير والصداع مع تغير بصري أو هبوط قلب الجنين',
            ],
          },
        ],
      },
      {
        id: 'ob-02',
        level: 5,
        levelName: 'Specialty',
        unit: 'Obstetrics & Maternity',
        title: 'Postpartum Haemorrhage: Recognise and Act',
        subtitle: 'The leading cause of maternal death — and largely preventable',
        subtitleAr: 'السبب الأول لوفيات الأمهات — ويمكن الوقاية منه غالباً',
        durationMin: 18,
        quizSetId: 'ob-quiz-01',
        sections: [
          {
            title: 'What it is and why it happens',
            titleAr: 'ما هو ولماذا يحدث',
            bodyEn:
              'Postpartum haemorrhage (PPH) is blood loss of 500 mL or more after a vaginal birth, or 1000 mL or more after a caesarean — though any bleeding that makes the mother unwell counts, and blood loss is often underestimated. The causes are remembered as the four Ts: Tone (the uterus does not contract — atony, the commonest cause), Trauma (tears or rupture), Tissue (retained placenta or membranes) and Thrombin (a clotting problem). Risk factors include a long labour, multiple pregnancy, a large baby, previous PPH, and a placenta that was low-lying or retained. Active management of the third stage — a uterotonic drug, controlled cord traction where trained and appropriate, and checking the placenta is complete — reduces the risk.',
            bodyAr:
              'نزيف ما بعد الولادة هو فقد دم 500 مل أو أكثر بعد الولادة المهبلية، أو 1000 مل أو أكثر بعد القيصرية — مع أن أي نزيف يجعل الأم غير بخير يُحسب، وغالباً ما يُقلل تقدير فقد الدم. الأسباب تُحفظ بأربع كلمات تبدأ بـ T: Tone (الرحم لا ينقبض — الوهن، وهو السبب الأشهر)، وTrauma (تمزقات أو تمزق الرحم)، وTissue (مشيمة أو أغشية محتبسة)، وThrombin (مشكلة تخثر). عوامل الخطر تشمل مخاضاً طويلاً وحملاً متعدداً وطفلاً كبيراً ونزيفاً سابقاً بعد الولادة ومشيمة منزاحة أو محتبسة. والإدارة النشطة للمرحلة الثالثة — دواء مقبض للرحم وشد الحبل المضبوط حيث يتوفر التدريب والملاءمة والتأكد من اكتمال المشيمة — تقلل الخطر.',
            keyPoints: [
              'PPH: 500 mL or more after vaginal birth, 1000 mL or more after caesarean',
              'Four Ts: Tone (atony, commonest), Trauma, Tissue, Thrombin',
              'Active management of the third stage reduces the risk',
            ],
            keyPointsAr: [
              'نزيف ما بعد الولادة: 500 مل أو أكثر مهبلياً و1000 مل أو أكثر قيصرياً',
              'الأسباب الأربعة: الوهن (الأشهر) والرضح والأنسجة المحتبسة والتخثر',
              'الإدارة النشطة للمرحلة الثالثة تقلل الخطر',
            ],
          },
          {
            title: 'Recognise it and act',
            titleAr: 'التعرف عليه والتصرف',
            bodyEn:
              'Do not wait for the blood pressure to fall — a healthy young woman can lose a large volume before her pressure drops, so tachycardia, pallor, restlessness, dizziness and a soft, boggy uterus are the early warnings. Act at once: call for help, keep the mother flat, massage the uterus to help it contract, empty the bladder, measure and record the blood loss (weigh pads where protocol allows), secure intravenous access, give oxygen if prescribed or per protocol, and give uterotonic drugs only as prescribed. Keep checking the uterus, the bleeding, the pulse and the blood pressure, and stay with the mother — reassure her and her family while the team works. Document the time, the amount lost, the drugs given and who was called.',
            bodyAr:
              'لا تنتظر هبوط الضغط — فامرأة شابة سليمة قد تفقد حجماً كبيراً قبل أن ينخفض ضغطها، لذا فتسارع النبض والشحوب والقلق والدوار ورحم رخو طري هي الإنذارات المبكرة. تصرّف فوراً: اطلب المساعدة، وأبقِ الأم مستلقية، ودلّك الرحم لمساعدته على الانقباض، وأفرغ المثانة، وقِس وسجّل فقد الدم (زِن الفوط حيث يسمح البروتوكول)، وأمّن وصولاً وريدياً، وأعطِ الأكسجين إذا وُصف أو حسب البروتوكول، وأعطِ أدوية قبض الرحم فقط كما وُصفت. واستمر في فحص الرحم والنزيف والنبض والضغط، وابقَ مع الأم — طمئنها وأسرتها بينما يعمل الفريق. ووثّق الوقت والكمية المفقودة والأدوية المعطاة ومن تم استدعاؤه.',
            keyPoints: [
              'Early warnings: tachycardia, pallor, restlessness, soft boggy uterus',
              'Call for help, lie flat, massage the uterus, empty bladder, measure loss, IV access',
              'Do not wait for blood pressure to fall — it drops late',
            ],
            keyPointsAr: [
              'الإنذارات المبكرة: تسارع النبض والشحوب والقلق ورحم رخو طري',
              'اطلب المساعدة، استلقاء، تدليك الرحم، إفراغ المثانة، قياس الفقد، وصول وريدي',
              'لا تنتظر هبوط الضغط — فهو ينخفض متأخراً',
            ],
          },
        ],
      },
    ],
    quizSets: [
      {
        id: 'ob-quiz-01',
        title: 'Obstetrics & Maternity Quiz',
        titleAr: 'اختبار التوليد والأمومة',
        description: '10 questions on the stages of labour and postpartum haemorrhage.',
        descriptionAr: '10 أسئلة عن مراحل المخاض ونزيف ما بعد الولادة.',
        category: 'Specialty Quiz',
        level: 5,
        questions: [
          {
            id: 'ob-q01',
            question: 'Stage 1 of labour ends when the cervix is fully dilated. How many centimetres is that?',
            questionAr: 'تنتهي المرحلة الأولى من المخاض عندما يتسع عنق الرحم بالكامل. كم سنتيمتراً؟',
            options: ['4 cm', '6 cm', '8 cm', '10 cm'],
            optionsAr: ['4 سم', '6 سم', '8 سم', '10 سم'],
            correctIndex: 3,
            explanation:
              'Full dilatation is 10 cm. Stage 1 runs from the start of regular contractions to 10 cm; stage 2 is from full dilatation to the birth of the baby.',
            explanationAr:
              'الاتساع الكامل 10 سم. المرحلة الأولى من بداية الانقباضات المنتظمة حتى 10 سم؛ والمرحلة الثانية من الاتساع الكامل حتى ولادة الطفل.',
          },
          {
            id: 'ob-q02',
            question: 'Which stage of labour is the birth of the placenta?',
            questionAr: 'أي مرحلة من مراحل المخاض هي ولادة المشيمة؟',
            options: ['Stage 1', 'Stage 2', 'Stage 3', 'Stage 4'],
            optionsAr: ['المرحلة 1', 'المرحلة 2', 'المرحلة 3', 'المرحلة 4'],
            correctIndex: 2,
            explanation:
              'Stage 3 is from the birth of the baby to the birth of the placenta. Stage 4 is the first 1–2 hours after birth.',
            explanationAr:
              'المرحلة الثالثة من ولادة الطفل حتى ولادة المشيمة. والمرحلة الرابعة هي أول ساعة إلى ساعتين بعد الولادة.',
          },
          {
            id: 'ob-q03',
            question: 'What is the commonest cause of postpartum haemorrhage?',
            questionAr: 'ما السبب الأشهر لنزيف ما بعد الولادة؟',
            options: [
              'A clotting problem (Thrombin) causing failure of blood to clot normally',
              'Uterine atony — the uterus does not contract (Tone)',
              'A retained placenta only, with uterus contracting firmly and normally',
              'A tear of the cervix only, with uterus contracting firmly normally',
            ],
            optionsAr: [
              'مشكلة تخثر (Thrombin) تسبب فشل تجلط الدم طبيعياً',
              'وهن الرحم — الرحم لا ينقبض (Tone)',
              'مشيمة محتبسة فقط مع انقباض الرحم بتماسك طبيعي',
              'تمزق عنق الرحم فقط مع انقباض الرحم بتماسك طبيعي',
            ],
            correctIndex: 1,
            explanation:
              'Tone — uterine atony — is the commonest cause of PPH. The four Ts are Tone, Trauma, Tissue and Thrombin.',
            explanationAr:
              'الوهن (Tone) هو السبب الأشهر لنزيف ما بعد الولادة. والأسباب الأربعة هي Tone وTrauma وTissue وThrombin.',
          },
          {
            id: 'ob-q04',
            question: 'A woman 30 minutes after birth has a soft, boggy uterus, a pulse of 122 and ongoing vaginal bleeding. What is the first action?',
            questionAr: 'امرأة بعد 30 دقيقة من الولادة رحمها رخو طري ونبضها 122 ونزيف مهبلي مستمر. ما أول إجراء؟',
            options: [
              'Wait for the blood pressure to fall before acting',
              'Call for help and massage the uterus while the team responds',
              'Send her home with reassurance',
              'Give oral fluids and leave her alone',
            ],
            optionsAr: [
              'انتظار هبوط الضغط قبل التصرف',
              'طلب المساعدة وتدليك الرحم بينما يستجيب الفريق',
              'إرسالها للبيت مع الطمأنة',
              'إعطاء سوائل بالفم وتركها وحدها',
            ],
            correctIndex: 1,
            explanation:
              'A soft boggy uterus with tachycardia and bleeding is PPH from atony. Call for help and massage the uterus at once — blood pressure falls late.',
            explanationAr:
              'رحم رخو طري مع تسارع نبض ونزيف هو نزيف ما بعد الولادة بسبب الوهن. اطلب المساعدة ودلّك الرحم فوراً — فالضغط يهبط متأخراً.',
          },
          {
            id: 'ob-q05',
            draft: true,
            question: 'Postpartum haemorrhage after a vaginal birth is defined as blood loss of at least how much?',
            questionAr: 'نزيف ما بعد الولادة بعد ولادة مهبلية يُعرَّف بفقدان دم لا يقل عن كم؟',
            options: [
              '100 mL',
              '250 mL',
              '500 mL',
              '2000 mL',
            ],
            optionsAr: [
              '100 مل',
              '250 مل',
              '500 مل',
              '2000 مل',
            ],
            correctIndex: 2,
            explanation:
              'Postpartum haemorrhage is blood loss of 500 mL or more within 24 hours of birth (1000 mL after caesarean). Visual estimates undercount real loss, so bleeding that looks heavy is treated, not debated.',
            explanationAr:
              'نزيف ما بعد الولادة هو فقدان 500 مل أو أكثر خلال 24 ساعة من الولادة (1000 مل بعد القيصرية). التقدير البصري يقلل الكمية الحقيقية، فالنزيف الذي يبدو غزيراً يُعالج ولا يُناقش.',
          },
          {
            id: 'ob-q06',
            draft: true,
            question: 'A newly delivered woman begins to bleed heavily and her uterus feels soft and boggy. After calling for help, what does the nurse do first?',
            questionAr: 'امرأة بعد الولادة مباشرة تبدأ نزيفاً غزيراً ورحمها يبدو طرياً مرتخياً. بعد طلب المساعدة، ما أول ما تفعله الممرضة؟',
            options: [
              'Massage the uterus until it firms, and gain IV access',
              'Give oral fluids and reassure',
              'Place her in a sitting position',
              'Wait for the doctor to arrive before touching her',
            ],
            optionsAr: [
              'دلّك الرحم حتى يتماسك، وافتح وريداً',
              'أعطِ سوائل فموية وطمئن',
              'أجلسها في وضع الجلوس',
              'انتظر وصول الطبيب قبل لمسها',
            ],
            correctIndex: 0,
            explanation:
              'A boggy uterus is atony, the commonest cause of postpartum haemorrhage. Fundal massage until the uterus contracts, IV access, and the prescribed uterotonic (oxytocin is the usual first line) are the immediate steps.',
            explanationAr:
              'الرحم المرتخي هو انبساط الرحم، أشيع أسباب نزيف ما بعد الولادة. تدليك القاع حتى ينقبض الرحم وفتح وريد وإعطاء مقبض الرحم الموصوف (الأوكسيتوسين الخط الأول المعتاد) هي الخطوات الفورية.',
          },
          {
            id: 'ob-q07',
            draft: true,
            question: 'Which medication is the usual first-line uterotonic for an atonic postpartum haemorrhage?',
            questionAr: 'أي دواء هو مقبض الرحم المعتاد في الخط الأول لنزيف ما بعد الولادة الانبساطي؟',
            options: [
              'Oxytocin',
              'Amoxicillin',
              'Insulin',
              'Salbutamol',
            ],
            optionsAr: [
              'الأوكسيتوسين',
              'الأموكسيسيلين',
              'الإنسولين',
              'السالبوتامول',
            ],
            correctIndex: 0,
            explanation:
              'Oxytocin is the standard first-line uterotonic: it contracts the uterine muscle, compressing the bleeding vessels. It is given per protocol while other causes — trauma, retained tissue, clotting problems — are excluded.',
            explanationAr:
              'الأوكسيتوسين هو مقبض الرحم القياسي في الخط الأول: يقبض عضلة الرحم فيضغط الأوعية النازفة. يُعطى حسب البروتوكول مع استبعاد الأسباب الأخرى — الرضوض والأنسجة المحتبسة ومشاكل التجلط.',
          },
          {
            id: 'ob-q08',
            draft: true,
            question: 'The first stage of labour describes which process?',
            questionAr: 'الطور الأول من الولادة يصف أي عملية؟',
            options: [
              'Delivery of the baby',
              'Cervical effacement and dilation',
              'Delivery of the placenta',
              'The first hour after birth',
            ],
            optionsAr: [
              'خروج الجنين',
              'تمحي عنق الرحم وتوسعه',
              'خروج المشيمة',
              'الساعة الأولى بعد الولادة',
            ],
            correctIndex: 1,
            explanation:
              'The first stage runs from the start of regular contractions to full cervical dilation. The second stage is the birth of the baby, and the third is delivery of the placenta.',
            explanationAr:
              'الطور الأول يمتد من بدء الانقباضات المنتظمة حتى اكتمال توسع عنق الرحم. الطور الثاني ولادة الجنين، والثالث خروج المشيمة.',
          },
          {
            id: 'ob-q09',
            draft: true,
            question: 'During the third stage, which sign warns that the placenta may be retained?',
            questionAr: 'خلال الطور الثالث، أي علامة تحذر من احتمال احتباس المشيمة؟',
            options: [
              'A firmly contracted, round uterus with bleeding stopped completely after birth',
              'Continued bleeding with the placenta undelivered after the expected time',
              'A drop in the baby temperature measured after delivery in theatre',
              'Mild cramping as the uterus shrinks down after placenta delivery',
            ],
            optionsAr: [
              'رحم منقبض بتماسك ومدور مع توقف النزيف تماماً بعد الولادة',
              'استمرار النزيف مع عدم خروج المشيمة بعد الوقت المتوقع',
              'انخفاض حرارة الجنين المقاسة بعد الولادة في العمليات',
              'تقلصات خفيفة مع انكماش الرحم بعد خروج المشيمة',
            ],
            correctIndex: 1,
            explanation:
              'A placenta that has not delivered within the expected window (about 30 minutes with active management) with ongoing bleeding is retained — a cause of haemorrhage that needs urgent review and usually manual or surgical removal.',
            explanationAr:
              'المشيمة التي لم تخرج خلال النافذة المتوقعة (نحو 30 دقيقة مع التدبير الفعال) مع استمرار النزيف تُعد محتبسة — سبب للنزيف يحتاج مراجعة عاجلة وعادة إزالة يدوية أو جراحية.',
          },
          {
            id: 'ob-q10',
            draft: true,
            question: 'After delivery, routine postpartum monitoring of the mother focuses on what?',
            questionAr: 'بعد الولادة، تركز المراقبة الروتينية للأم على ماذا؟',
            options: [
              'Fundal tone, lochia, vital signs and urine output',
              'Only the baby feeding pattern and weight gain after delivery',
              'Her blood type and antibody status recorded at booking visit',
              'Her birth plan preferences discussed during antenatal clinic visits',
            ],
            optionsAr: [
              'تماسك القاع والسلى والعلامات الحيوية وكمية البول',
              'رضاعة الطفل فقط ونمط زيادة وزنه بعد الولادة في المستشفى',
              'فصيلة دمها وحالة الأجسام المضادة المسجلة بالحجز',
              'تفضيلات خطة الولادة المناقشة بزيارات عيادة الحمل',
            ],
            correctIndex: 0,
            explanation:
              'Postpartum checks track the uterus (firm, midline, descending fundus), lochia (amount and character), vital signs for early haemorrhage or infection, and urine output — a full bladder can stop the uterus contracting and trigger bleeding.',
            explanationAr:
              'فحوص ما بعد الولادة تتابع الرحم (قاع متماسك منتصف الهابط)، والسلى (كمية وصفة)، والعلامات الحيوية للنزيف أو العدوى المبكرين، وكمية البول — فالمثانة الممتلئة تمنع انقباض الرحم وتثير النزيف.',
          },
        ],
      },
    ],
    decks: [
      {
        id: 'ob-deck-01',
        title: 'Obstetrics Essentials',
        titleAr: 'أساسيات التوليد',
        description: 'Labour stages and postpartum haemorrhage in six cards.',
        descriptionAr: 'مراحل المخاض ونزيف ما بعد الولادة في 6 بطاقات.',
        cards: [
          {
            id: 'ob-fc-01',
            front: 'How many stages of labour are there?',
            back: 'Four: 1 dilatation to 10 cm, 2 birth of the baby, 3 birth of the placenta, 4 first 1–2 hours after birth.',
            backAr: 'أربع: 1 الاتساع حتى 10 سم، 2 ولادة الطفل، 3 ولادة المشيمة، 4 أول ساعة إلى ساعتين بعد الولادة.',
          },
          {
            id: 'ob-fc-02',
            front: 'When does stage 2 of labour begin?',
            back: 'At full cervical dilatation (10 cm) — when pushing begins.',
            backAr: 'عند الاتساع الكامل لعنق الرحم (10 سم) — عندما يبدأ الدفع.',
          },
          {
            id: 'ob-fc-03',
            front: 'What is postpartum haemorrhage?',
            back: 'Blood loss of 500 mL or more after vaginal birth, or 1000 mL or more after caesarean — or any bleeding that makes the mother unwell.',
            backAr: 'فقد دم 500 مل أو أكثر بعد الولادة المهبلية، أو 1000 مل أو أكثر بعد القيصرية — أو أي نزيف يجعل الأم غير بخير.',
          },
          {
            id: 'ob-fc-04',
            front: 'What are the four Ts of PPH causes?',
            back: 'Tone (atony, commonest), Trauma, Tissue (retained placenta), Thrombin (clotting problem).',
            backAr: 'الوهن (الأشهر) والرضح والأنسجة المحتبسة والتخثر.',
          },
          {
            id: 'ob-fc-05',
            front: 'What does a soft, boggy uterus after birth suggest?',
            back: 'Uterine atony — the uterus is not contracting, so bleeding continues. Massage it and call for help.',
            backAr: 'وهن الرحم — الرحم لا ينقبض فيستمر النزيف. دلّكه واطلب المساعدة.',
          },
          {
            id: 'ob-fc-06',
            front: 'What does active management of the third stage include?',
            back: 'A uterotonic drug, controlled cord traction where trained and appropriate, and checking the placenta is complete.',
            backAr: 'دواء مقبض للرحم وشد الحبل المضبوط حيث يتوفر التدريب والملاءمة والتأكد من اكتمال المشيمة.',
          },
        ],
      },
    ],
  },
  {
    id: 'mh',
    name: 'Mental Health',
    nameAr: 'الصحة النفسية',
    tagline: 'Listen first, judge never',
    taglineAr: 'استمع أولاً ولا تحكم أبداً',
    description:
      'Mental health nursing is care for people whose thoughts, feelings or behaviour cause them distress or put them at risk. The mental health nurse builds trust, communicates therapeutically, de-escalates crises and keeps people safe. This track covers therapeutic communication and the assessment of suicide risk with safety planning. This track is the front door to the full pathway below: 42 real lessons in 9 stages, with quizzes and flashcards linked at every stage.',
    descriptionAr:
      'تمريض الصحة النفسية هو رعاية الأشخاص الذين تسبب أفكارهم أو مشاعرهم أو سلوكهم ضيقاً أو خطراً عليهم. ممرض الصحة النفسية يبني الثقة ويتواصل علاجياً ويهدئ الأزمات ويحافظ على سلامة الناس. يغطي هذا المسار التواصل العلاجي وتقييم خطر الانتحار مع التخطيط للسلامة. هذا المسار هو الباب الأمامي للمسار الكامل أسفله: 42 درساً حقيقياً في 9 مراحل، مع اختبارات وبطاقات مرتبطة في كل مرحلة.',
    standards: ['NCLEX', 'QSEN', 'ICN', 'WHO'],
    lessons: [
      {
        id: 'mh-01',
        level: 5,
        levelName: 'Specialty',
        unit: 'Mental Health',
        title: 'Therapeutic Communication in Mental Health',
        subtitle: 'How you speak is part of the treatment',
        subtitleAr: 'كيف تتحدث جزء من العلاج',
        durationMin: 16,
        quizSetId: 'mh-quiz-01',
        sections: [
          {
            title: 'Principles of therapeutic communication',
            titleAr: 'مبادئ التواصل العلاجي',
            bodyEn:
              'Therapeutic communication is purposeful, respectful talk that helps a person feel heard and understood. Use open questions ("Can you tell me more about how you have been feeling?") rather than closed ones, listen without interrupting, and reflect back what you heard in your own words to check understanding. Keep your tone calm and your body language open — sit at the same level, keep a comfortable distance, and make eye contact that fits the person’s culture. Avoid judging, arguing, giving false reassurance ("Everything will be fine") or offering quick advice; instead, name what you observe ("You look very tired today") and invite the person to talk. Silence is also a tool — give the person time to think and speak.',
            bodyAr:
              'التواصل العلاجي هو حديث هادف ومحترم يساعد الشخص على الشعور بأنه مسموع ومفهوم. استخدم أسئلة مفتوحة («هل تستطيع أن تخبرني أكثر عن شعورك؟») بدلاً من المغلقة، واستمع دون مقاطعة، وأعد صياغة ما سمعته بكلماتك للتحقق من الفهم. وحافظ على نبرة هادئة ولغة جسد منفتحة — اجلس على نفس المستوى وحافظ على مسافة مريحة وتواصل بصري يناسب ثقافة الشخص. وتجنب الحكم والجدال والطمأنة الكاذبة («كل شيء سيكون بخير») والنصائح السريعة؛ وبدلاً من ذلك سمِّ ما تلاحظه («تبدو متعباً جداً اليوم») وادعُ الشخص للكلام. والصمت أيضاً أداة — أعطِ الشخص وقتاً للتفكير والكلام.',
            keyPoints: [
              'Open questions, listening without interrupting, reflecting back',
              'Calm tone, same level, comfortable distance, culturally fitting eye contact',
              'No judging, arguing or false reassurance; silence is a tool',
            ],
            keyPointsAr: [
              'أسئلة مفتوحة واستماع دون مقاطعة وإعادة صياغة',
              'نبرة هادئة ونفس المستوى ومسافة مريحة وتواصل بصري مناسب ثقافياً',
              'لا حكم ولا جدال ولا طمأنة كاذبة؛ والصمت أداة',
            ],
          },
          {
            title: 'De-escalation in a crisis',
            titleAr: 'تهدئة الأزمة',
            bodyEn:
              'When a person becomes agitated or aggressive, the goal is safety for everyone and the least restrictive response. Stay calm, keep a safe distance and an exit behind you, and do not crowd the person or touch them without need. Speak slowly and simply, in short sentences: acknowledge the feeling ("I can see you are very angry"), set one clear limit ("I cannot let you hurt anyone"), and offer a choice ("Would you like to talk here or walk to a quieter room?"). Reduce noise and onlookers, remove dangerous objects if you can do so safely, and call for help early — do not wait until the situation is out of control. After the crisis, debrief with the team and with the person when they are calm, and document what happened, what helped and what did not.',
            bodyAr:
              'عندما يصبح الشخص مضطرباً أو عدوانياً فالهدف سلامة الجميع والاستجابة الأقل تقييداً. ابقَ هادئاً وحافظ على مسافة آمنة ومخرج خلفك، ولا تحاصر الشخص أو تلمسه دون حاجة. وتحدث ببطء وبساطة بجمل قصيرة: اعترف بالمشاعر («أرى أنك غاضب جداً»)، وضع حداً واحداً واضحاً («لا أستطيع أن أسمح لك بإيذاء أحد»)، وقدّم خياراً («هل تريد أن نتحدث هنا أم ننتقل لغرفة أهدأ؟»). وقلل الضوضاء والمتفرجين، وأبعد الأشياء الخطرة إذا استطعت بأمان، واطلب المساعدة مبكراً — ولا تنتظر حتى يخرج الموقف عن السيطرة. وبعد الأزمة راجع مع الفريق ومع الشخص عندما يهدأ، ووثّق ما حدث وما ساعد وما لم يساعد.',
            keyPoints: [
              'Stay calm, keep distance and an exit, do not crowd or touch without need',
              'Acknowledge feeling, set one clear limit, offer a choice',
              'Call for help early; debrief and document after the crisis',
            ],
            keyPointsAr: [
              'ابقَ هادئاً وحافظ على مسافة ومخرج ولا تحاصر أو تلمس دون حاجة',
              'اعترف بالمشاعر وضع حداً واحداً واضحاً وقدّم خياراً',
              'اطلب المساعدة مبكراً؛ وراجع ووثّق بعد الأزمة',
            ],
          },
        ],
      },
      {
        id: 'mh-02',
        level: 5,
        levelName: 'Specialty',
        unit: 'Mental Health',
        title: 'Suicide Risk Assessment and Safety Planning',
        subtitle: 'Ask directly, listen carefully, plan together',
        subtitleAr: 'اسأل مباشرة واستمع بعناية وخطط معاً',
        durationMin: 18,
        quizSetId: 'mh-quiz-01',
        sections: [
          {
            title: 'Assessing risk',
            titleAr: 'تقييم الخطر',
            bodyEn:
              'Asking about suicide does not put the idea into a person’s head — it opens the door to help. Ask directly and calmly: "Have you had thoughts of harming yourself or ending your life?" Then explore the detail: how often, how strong, any plan, any method available, any previous attempts, and what has kept them safe so far. Risk is higher with a previous attempt, a specific plan with access to means, hopelessness, severe depression or psychosis, alcohol or drug use, a recent loss or crisis, and social isolation. Protective factors matter too: supportive relationships, reasons for living, religious or cultural beliefs against suicide, and engagement with care. Assess risk at every contact — it can change quickly.',
            bodyAr:
              'السؤال عن الانتحار لا يزرع الفكرة في رأس الشخص — بل يفتح باب المساعدة. اسأل مباشرة وبهدوء: «هل فكرت في إيذاء نفسك أو إنهاء حياتك؟» ثم استكشف التفاصيل: كم مرة وكم شدتها وهل يوجد خطة ووسيلة متاحة ومحاولات سابقة وما الذي حافظ على سلامته حتى الآن. والخطر أعلى مع محاولة سابقة أو خطة محددة مع وسيلة متاحة أو يأس أو اكتئاب شديد أو ذهان أو تعاطي كحول أو مخدرات أو فقد أو أزمة حديثة أو عزلة اجتماعية. وعوامل الحماية مهمة أيضاً: علاقات داعمة وأسباب للعيش ومعتقدات دينية أو ثقافية ضد الانتحار والارتباط بالرعاية. وقيّم الخطر في كل لقاء — فقد يتغير بسرعة.',
            keyPoints: [
              'Asking about suicide does not cause it — it opens the door to help',
              'Ask directly, then explore frequency, plan, means and previous attempts',
              'Higher risk: previous attempt, specific plan, hopelessness, isolation, substance use',
            ],
            keyPointsAr: [
              'السؤال عن الانتحار لا يسببه — بل يفتح باب المساعدة',
              'اسأل مباشرة ثم استكشف التكرار والخطة والوسيلة والمحاولات السابقة',
              'خطر أعلى: محاولة سابقة وخطة محددة ويأس وعزلة وتعاطي مواد',
            ],
          },
          {
            title: 'Safety planning and what to do now',
            titleAr: 'التخطيط للسلامة وماذا تفعل الآن',
            bodyEn:
              'A safety plan is made together with the person, while they are calm enough to take part. It lists personal warning signs, coping strategies they can use alone, people and places that distract or comfort, trusted contacts to call, and how to make the environment safer — for example removing or locking away medicines, sharp objects and other means, with the person’s agreement and the family’s help where appropriate. Never leave a person at immediate risk alone: stay with them, involve the team and the responsible clinician at once, and follow local protocol for observation and referral. Document the assessment, the plan and who was informed, and arrange follow-up before the person leaves — a person who has disclosed suicidal thoughts must not leave without a plan and a next contact.',
            bodyAr:
              'خطة السلامة تُصنع مع الشخص بينما هو هادئ بما يكفي للمشاركة. وتشمل علامات الإنذار الشخصية واستراتيجيات التأقلم التي يستطيع استخدامها وحده وأشخاصاً وأماكن تشتت أو تريح وجهات اتصال موثوقة للاتصال وكيفية جعل البيئة أكثر أماناً — مثل إزالة أو إغلاق الأدوية والأشياء الحادة ووسائل أخرى بموافقته وبمساعدة الأسرة حيث يناسب. ولا تترك شخصاً في خطر فوري وحده أبداً: ابقَ معه وأشرك الفريق والطبيب المسؤول فوراً واتبع بروتوكول المنشأة للمراقبة والإحالة. ووثّق التقييم والخطة ومن تم إبلاغه، ورتّب متابعة قبل أن يغادر الشخص — فمن أفصح عن أفكار انتحارية يجب ألا يغادر دون خطة واتصال تالٍ.',
            keyPoints: [
              'Safety plan made together: warning signs, coping, contacts, safer environment',
              'Never leave a person at immediate risk alone — stay and involve the team at once',
              'No one who disclosed suicidal thoughts leaves without a plan and a next contact',
            ],
            keyPointsAr: [
              'خطة السلامة معاً: علامات الإنذار والتأقلم وجهات الاتصال وبيئة أكثر أماناً',
              'لا تترك شخصاً في خطر فوري وحده أبداً — ابقَ وأشرك الفريق فوراً',
              'من أفصح عن أفكار انتحارية لا يغادر دون خطة واتصال تالٍ',
            ],
          },
        ],
      },
    ],
    quizSets: [
      {
        id: 'mh-quiz-01',
        title: 'Mental Health Quiz',
        titleAr: 'اختبار الصحة النفسية',
        description: '10 questions on therapeutic communication, de-escalation and suicide risk.',
        descriptionAr: '10 أسئلة عن التواصل العلاجي وتهدئة الأزمة وخطر الانتحار.',
        category: 'Specialty Quiz',
        level: 5,
        questions: [
          {
            id: 'mh-q01',
            question: 'Which is a therapeutic communication technique?',
            questionAr: 'أي مما يلي تقنية تواصل علاجي؟',
            options: [
              'Giving false reassurance: "Everything will be fine" whatever the person is describing to you',
              'Reflecting back what the person said to check understanding',
              'Arguing with the person until they agree with your view of their situation',
              'Giving quick advice before listening properly to what the person is saying',
            ],
            optionsAr: [
              'طمأنة كاذبة: «كل شيء سيكون بخير» مهما وصف الشخص لك',
              'إعادة صياغة ما قاله الشخص للتحقق من الفهم',
              'الجدال مع الشخص حتى يوافق على وجهة نظرك لوضعه',
              'تقديم نصيحة سريعة قبل الاستماع جيداً لما يقوله الشخص',
            ],
            correctIndex: 1,
            explanation:
              'Reflecting back shows the person was heard and checks understanding. False reassurance, arguing and quick advice shut communication down.',
            explanationAr:
              'إعادة الصياغة تُظهر أن الشخص مسموع وتتحقق من الفهم. أما الطمأنة الكاذبة والجدال والنصيحة السريعة فتغلق التواصل.',
          },
          {
            id: 'mh-q02',
            question: 'A patient becomes agitated and aggressive. What is the best first approach?',
            questionAr: 'أصبح مريض مضطرباً وعدوانياً. ما أفضل نهج أول؟',
            options: [
              'Crowd the patient closely and touch their shoulder to calm them down quickly',
              'Stay calm, keep distance and an exit, speak slowly and offer a choice',
              'Raise your voice to match theirs so they hear you clearly',
              'Leave the area without telling anyone where you have gone',
            ],
            optionsAr: [
              'محاصرة المريض عن قرب ولمس كتفه لتهدئته بسرعة رغم هياجه الشديد المتواصل',
              'البقاء هادئاً والحفاظ على مسافة ومخرج والتحدث ببطء وتقديم خيار',
              'رفع الصوت لمطابقة صوتهم حتى يسمعوك بوضوح فوق صراخهم',
              'مغادرة المكان دون إخبار أحد أين ذهبت أو متى تعود',
            ],
            correctIndex: 1,
            explanation:
              'De-escalation means calm, distance, an exit, short simple sentences, one clear limit and a choice — and calling for help early.',
            explanationAr:
              'التهدئة تعني الهدوء والمسافة والمخرج وجملاً قصيرة بسيطة وحداً واحداً واضحاً وخياراً — وطلب المساعدة مبكراً.',
          },
          {
            id: 'mh-q03',
            question: 'Does asking a person directly about suicide put the idea in their head?',
            questionAr: 'هل السؤال المباشر عن الانتحار يزرع الفكرة في رأس الشخص؟',
            options: [
              'Yes — never ask about it because asking directly causes suicidal thoughts to start',
              'No — asking opens the door to help and does not cause suicidal thoughts',
              'Yes — but only if the person is already depressed and distressed',
              'No — but it should only be asked once a year at annual review appointment',
            ],
            optionsAr: [
              'نعم — لا تسأل عنه أبداً لأن السؤال المباشر يسبب بدء أفكار انتحارية',
              'لا — السؤال يفتح باب المساعدة ولا يسبب أفكاراً انتحارية',
              'نعم — لكن فقط إذا كان الشخص مكتئباً ومضطرباً',
              'لا — لكن يجب سؤاله مرة واحدة في السنة فقط عند المراجعة',
            ],
            correctIndex: 1,
            explanation:
              'Evidence and guidance agree: asking directly about suicide does not cause it. It shows the person they can talk about it and opens the door to help.',
            explanationAr:
              'الأدلة والإرشادات متفقة: السؤال المباشر عن الانتحار لا يسببه. بل يُظهر للشخص أنه يستطيع الحديث عنه ويفتح باب المساعدة.',
          },
          {
            id: 'mh-q04',
            question: 'Which finding indicates the highest suicide risk?',
            questionAr: 'أي مما يلي يدل على أعلى خطر انتحار؟',
            options: [
              'Vague thoughts with no plan and strong family support around them at home',
              'A specific plan with access to means and a previous attempt',
              'Feeling sad after a bad day at work with no thoughts of self harm',
              'Worrying about the future and money problems without any plan or intent',
            ],
            optionsAr: [
              'أفكار غامضة دون خطة ودعم أسري قوي حولهم بالمنزل',
              'خطة محددة مع وسيلة متاحة ومحاولة سابقة',
              'شعور بالحزن بعد يوم سيئ دون أفكار إيذاء نفس',
              'قلق بشأن المستقبل ومشاكل المال دون خطة أو نية',
            ],
            correctIndex: 1,
            explanation:
              'A specific plan with access to means plus a previous attempt is the highest risk combination — never leave the person alone and involve the team at once.',
            explanationAr:
              'خطة محددة مع وسيلة متاحة ومحاولة سابقة هي أعلى تركيبة خطر — لا تترك الشخص وحده أبداً وأشرك الفريق فوراً.',
          },
          {
            id: 'mh-q05',
            draft: true,
            question: 'When suicide risk is suspected, what does asking the patient directly about suicidal thoughts do?',
            questionAr: 'عند الاشتباه بخطر الانتحار، ماذا يفعل سؤال المريض مباشرة عن الأفكار الانتحارية؟',
            options: [
              'It plants the idea in their mind and must be avoided in every assessment',
              'It does not plant the idea — it opens the door to honest assessment',
              'It is only allowed by psychiatrists, never by nursing staff',
              'It is documented in notes instead of asked directly to patient',
            ],
            optionsAr: [
              'يزرع الفكرة في ذهنهم ويجب تجنبه في كل تقييم نفسي',
              'لا يزرع الفكرة — بل يفتح باب التقييم الصادق',
              'مسموح للأطباء النفسيين فقط أبداً لطاقم التمريض',
              'يُوثَّق بدل أن يُسأل مباشرة للمريض نفسه',
            ],
            correctIndex: 1,
            explanation:
              'Evidence shows asking directly about suicide does not increase risk. A calm, direct question — "Are you thinking of killing yourself?" — is the only way to assess risk and plan safety.',
            explanationAr:
              'تظهر الأدلة أن السؤال المباشر عن الانتحار لا يزيد الخطر. سؤال هادئ ومباشر — "هل تفكر في قتل نفسك؟" — هو الطريق الوحيد لتقييم الخطر وتخطيط السلامة.',
          },
          {
            id: 'mh-q06',
            draft: true,
            question: 'A patient voices active suicidal intent with a plan. What is the nursing priority?',
            questionAr: 'مريض يعبّر عن نية انتحارية فعلية مع خطة. ما أولوية التمريض؟',
            options: [
              'Immediate safety: do not leave the patient alone and escalate to the mental health team',
              'Schedule an outpatient review for next month and send him home today alone now unsupervised',
              'Ask the family to watch him at home without any professional assessment or follow up',
              'Offer a distraction activity on the ward and recheck tomorrow morning during rounds',
            ],
            optionsAr: [
              'السلامة الفورية: لا تترك المريض وحده وصعّد للفريق النفسي',
              'جدولة مراجعة خارجية للشهر القادم وإرساله للمنزل اليوم وحده الآن',
              'اطلب من الأهل مراقبته في البيت دون تقييم مهني',
              'اعرض نشاط تشتيت وأعد الفحص غداً صباحاً بالجناح',
            ],
            correctIndex: 0,
            explanation:
              'Active intent with a plan is high risk: continuous observation, removal of means of harm, and urgent mental health review come before anything else. Safety outranks every other task.',
            explanationAr:
              'النية الفعلية مع خطة خطر عالٍ: مراقبة مستمرة وإزالة وسائل الأذى ومراجعة نفسية عاجلة قبل أي شيء آخر. السلامة تتقدم على كل مهمة أخرى.',
          },
          {
            id: 'mh-q07',
            draft: true,
            question: 'Which element belongs in a suicide safety plan?',
            questionAr: 'أي عنصر ينتمي إلى خطة سلامة من الانتحار؟',
            options: [
              'A promise never to feel sad again, signed by the patient and family members together',
              'Warning signs, coping steps, people and places for distraction, crisis contacts and means restriction',
              'A list of everyone who upset the patient, with reasons for each grievance recorded in full detail for review',
              'A signed contract to be cheerful at all times, whatever the patient is feeling inside',
            ],
            optionsAr: [
              'وعد بألا يحزن أبداً ثانية موقع من المريض وأفراد العائلة معاً في خطة السلامة',
              'علامات الإنذار وخطوات التكيف وأشخاص وأماكن للتشتيت وجهات اتصال الأزمات وتقييد الوسائل',
              'قائمة بكل من أزعج المريض مع أسباب كل شكوى مسجلة بالتفصيل الكامل في الملف الطبي للمريض النفسي',
              'عقد موقع بأن يكون مرحاً في كل الأوقات مهما كان شعور المريض داخلياً',
            ],
            correctIndex: 1,
            explanation:
              'Safety plans are practical: recognising personal warning signs, internal coping steps, people and places that distract, people to ask for help, crisis numbers, and making the environment safer by restricting access to means.',
            explanationAr:
              'خطط السلامة عملية: التعرف على علامات الإنذار الشخصية وخطوات التكيف الداخلية والأشخاص والأماكن المشتتة ومن يُطلب منه المساعدة وأرقام الأزمات وجعل البيئة أكثر أماناً بتقييد الوصول للوسائل.',
          },
          {
            id: 'mh-q08',
            draft: true,
            question: 'During de-escalation of an agitated patient, the nurse should do what?',
            questionAr: 'أثناء تهدئة مريض متهيج، ماذا يجب أن يفعل الممرض؟',
            options: [
              'Speak calmly, keep a safe distance and listen',
              'Argue the patient out of their belief by contradicting everything they say',
              'Stand over the patient closely to show authority and control the situation',
              'Turn away and ignore the behaviour until calm',
            ],
            optionsAr: [
              'تكلم بهدوء وحافظ على مسافة آمنة واستمع',
              'جادل المريض ليخرجه من اعتقاده بمعارضة كل ما يقوله',
              'قف فوق المريض عن قرب لإظهار السلطة والسيطرة',
              'أدر ظهرك وتجاهل السلوك تماماً حتى يهدأ وحده',
            ],
            correctIndex: 0,
            explanation:
              'De-escalation is calm voice, low stimulation, respecting personal space, listening to the concern behind the behaviour and offering choices. Arguing, crowding or ignoring raises arousal and risk.',
            explanationAr:
              'التهدئة صوت هادئ ومثيرات منخفضة واحترام المساحة الشخصية وإنصات للهم خلف السلوك وعرض الخيارات. الجدال أو التكدس أو التجاهل يرفع الاستثارة والخطر.',
          },
          {
            id: 'mh-q09',
            draft: true,
            question: 'Which change in a patient with depression can paradoxically signal rising suicide risk?',
            questionAr: 'أي تغير في مريض اكتئاب قد يشير — بشكل متناقض — إلى ارتفاع خطر الانتحار؟',
            options: [
              'Gradual return of appetite and interest in food at mealtimes each day',
              'Sudden calm or lift in mood after deep despair',
              'Sleeping longer than before through the night without waking early',
              'Asking more questions about medication doses and side effects expected',
            ],
            optionsAr: [
              'عودة تدريجية للشهية والاهتمام بالطعام في أوقات الوجبات',
              'هدوء مفاجئ أو ارتفاع مزاج بعد يأس عميق',
              'نوم أطول من قبل خلال الليل دون استيقاظ مبكر',
              'أسئلة أكثر عن الدواء وجرعاته وآثاره الجانبية المتوقعة',
            ],
            correctIndex: 1,
            explanation:
              'A sudden calm after deep despair can mean the patient has decided on suicide and feels relief at having a plan. Combined with giving away possessions or saying goodbye, it must trigger direct risk assessment.',
            explanationAr:
              'الهدوء المفاجئ بعد يأس عميق قد يعني أن المريض قرر الانتحار ويشعر بارتياح لوجود خطة. مع توزيع المقتنيات أو الوداع، يجب أن يستدعي تقييماً مباشراً للخطر.',
          },
          {
            id: 'mh-q10',
            draft: true,
            question: 'A patient asks the nurse to keep their suicidal thoughts "just between us". What is the correct response?',
            questionAr: 'مريض يطلب من الممرض إبقاء أفكاره الانتحارية "بيننا فقط". ما الرد الصحيح؟',
            options: [
              'Promise complete secrecy to keep trust, whatever risk the patient describes to you',
              'Explain honestly that safety information must be shared with the care team',
              'Change the subject quickly to something lighter and less distressing for both',
              'Ask them to write it down instead of telling anyone on the team',
            ],
            optionsAr: [
              'عِد بالسرية الكاملة للحفاظ على الثقة مهما وصف المريض من خطر لك',
              'اشرح بصدق أن معلومات السلامة يجب مشاركتها مع فريق الرعاية',
              'غيّر الموضوع بسرعة لشيء أخف وأقل إزعاجاً لكليكما',
              'اطلب منه كتابتها بدلاً من ذلك بدل إخبار أي عضو بالفريق',
            ],
            correctIndex: 1,
            explanation:
              'Confidentiality has limits where safety is concerned. The nurse is honest: anything affecting the patient’s safety must reach the team, and sharing it is care, not betrayal.',
            explanationAr:
              'للسرية حدود عندما يتعلق الأمر بالسلامة. الممرض صادق: أي شيء يمس سلامة المريض يجب أن يصل الفريق، ومشاركته رعاية لا خيانة.',
          },
        ],
      },
    ],
    decks: [
      {
        id: 'mh-deck-01',
        title: 'Mental Health Essentials',
        titleAr: 'أساسيات الصحة النفسية',
        description: 'Therapeutic communication, de-escalation and safety planning in six cards.',
        descriptionAr: 'التواصل العلاجي وتهدئة الأزمة والتخطيط للسلامة في 6 بطاقات.',
        cards: [
          {
            id: 'mh-fc-01',
            front: 'What is therapeutic communication?',
            back: 'Purposeful, respectful talk that helps a person feel heard and understood — open questions, listening, reflecting back.',
            backAr: 'حديث هادف ومحترم يساعد الشخص على الشعور بأنه مسموع ومفهوم — أسئلة مفتوحة واستماع وإعادة صياغة.',
          },
          {
            id: 'mh-fc-02',
            front: 'Name one thing to avoid in therapeutic communication.',
            back: 'False reassurance ("Everything will be fine"), judging, arguing or quick advice before listening.',
            backAr: 'الطمأنة الكاذبة («كل شيء سيكون بخير») أو الحكم أو الجدال أو النصيحة السريعة قبل الاستماع.',
          },
          {
            id: 'mh-fc-03',
            front: 'What are the three steps of de-escalation talk?',
            back: 'Acknowledge the feeling, set one clear limit, offer a choice.',
            backAr: 'اعترف بالمشاعر وضع حداً واحداً واضحاً وقدّم خياراً.',
          },
          {
            id: 'mh-fc-04',
            front: 'Does asking about suicide cause suicidal thoughts?',
            back: 'No — asking directly opens the door to help and does not put the idea in the person’s head.',
            backAr: 'لا — السؤال المباشر يفتح باب المساعدة ولا يزرع الفكرة في رأس الشخص.',
          },
          {
            id: 'mh-fc-05',
            front: 'Name three suicide risk factors.',
            back: 'Previous attempt, a specific plan with access to means, hopelessness, isolation, substance use, recent loss or crisis.',
            backAr: 'محاولة سابقة وخطة محددة مع وسيلة متاحة ويأس وعزلة وتعاطي مواد وفقد أو أزمة حديثة.',
          },
          {
            id: 'mh-fc-06',
            front: 'What does a safety plan include?',
            back: 'Warning signs, coping strategies, people and places that help, trusted contacts, and a safer environment.',
            backAr: 'علامات الإنذار واستراتيجيات التأقلم وأشخاص وأماكن تساعد وجهات اتصال موثوقة وبيئة أكثر أماناً.',
          },
        ],
      },
    ],
  },
  {
    id: 'comm',
    name: 'Community Health',
    nameAr: 'صحة المجتمع',
    tagline: 'Health where people live',
    taglineAr: 'الصحة حيث يعيش الناس',
    description:
      'Community health nursing brings care out of the hospital and into homes, schools and neighbourhoods. The community nurse prevents illness, promotes health, finds people at risk early and links them to care. This track covers immunisation — one of the most effective public health measures — and home visiting with health promotion. This track is the front door to the full pathway below: 42 real lessons in 8 stages, with quizzes and flashcards linked at every stage.',
    descriptionAr:
      'تمريض صحة المجتمع يخرج الرعاية من المستشفى إلى البيوت والمدارس والأحياء. ممرض المجتمع يمنع المرض ويعزز الصحة ويكتشف المعرضين للخطر مبكراً ويربطهم بالرعاية. يغطي هذا المسار التطعيم — أحد أكثر إجراءات الصحة العامة فعالية — والزيارات المنزلية مع تعزيز الصحة. هذا المسار هو الباب الأمامي للمسار الكامل أسفله: 42 درساً حقيقياً في 8 مراحل، مع اختبارات وبطاقات مرتبطة في كل مرحلة.',
    standards: ['NCLEX', 'QSEN', 'ICN', 'WHO'],
    lessons: [
      {
        id: 'comm-01',
        level: 5,
        levelName: 'Specialty',
        unit: 'Community Health',
        title: 'Immunisation: The Nurse’s Role',
        subtitle: 'Safe vaccines, protected communities',
        subtitleAr: 'لقاحات آمنة ومجتمعات محمية',
        durationMin: 16,
        quizSetId: 'comm-quiz-01',
        sections: [
          {
            title: 'How vaccines protect',
            titleAr: 'كيف تحمي اللقاحات',
            bodyEn:
              'A vaccine trains the immune system to recognise a germ without causing the disease, so the body can fight it quickly if it meets the real germ later. When enough people in a community are immune, the germ cannot spread easily — this is herd immunity, and it protects people who cannot be vaccinated, such as newborns and people with weak immune systems. Nurses give most vaccines, so they carry the safety of the whole programme: check the right person, the right vaccine, the right dose, the right route and site, and the right time, and check the record before giving anything.',
            bodyAr:
              'اللقاح يدرّب جهاز المناعة على التعرف على الجرثومة دون التسبب في المرض، فيستطيع الجسم محاربتها بسرعة إذا قابل الجرثومة الحقيقية لاحقاً. وعندما يكون عدد كافٍ من الناس في المجتمع محصنين لا ينتشر الجرثومة بسهولة — هذه هي مناعة القطيع، وتحمي من لا يستطيعون التطعيم مثل حديثي الولادة وأصحاب المناعة الضعيفة. والممرضون يعطون معظم اللقاحات، فيحملون سلامة البرنامج كله: تحقق من الشخص الصحيح واللقاح الصحيح والجرعة الصحيحة والطريق والموقع الصحيحين والوقت الصحيح، وراجع السجل قبل إعطاء أي شيء.',
            keyPoints: [
              'Vaccines train immunity without causing the disease',
              'Herd immunity protects people who cannot be vaccinated',
              'Five rights before every vaccine: person, vaccine, dose, route and site, time',
            ],
            keyPointsAr: [
              'اللقاحات تدرّب المناعة دون التسبب في المرض',
              'مناعة القطيع تحمي من لا يستطيعون التطعيم',
              'خمسة حقوق قبل كل لقاح: الشخص واللقاح والجرعة والطريق والموقع والوقت',
            ],
          },
          {
            title: 'Cold chain, consent and aftercare',
            titleAr: 'سلسلة التبريد والموافقة والرعاية بعد التطعيم',
            bodyEn:
              'Most vaccines must stay cold — usually 2–8 °C — from the factory to the patient. This is the cold chain: a fridge that is checked and recorded, vaccines stored correctly, and any vaccine left out of range or past expiry reported and not used. Before vaccinating, explain the vaccine, its benefits and its common side effects (a sore arm, mild fever, tiredness for a day or two), ask about allergies and previous reactions, and get informed consent. After vaccinating, watch the person for at least 15 minutes for an allergic reaction, record the vaccine, batch, site and date, and tell the person what to expect and when to seek help — for example difficulty breathing, swelling of the face or a spreading rash.',
            bodyAr:
              'معظم اللقاحات يجب أن تبقى باردة — غالباً 2–8 درجات مئوية — من المصنع حتى المريض. هذه هي سلسلة التبريد: ثلاجة تُفحص وتُسجَّل ولقاحات تُخزَّن بشكل صحيح، وأي لقاح خارج النطاق أو منتهي الصلاحية يُبلَّغ عنه ولا يُستخدم. وقبل التطعيم اشرح اللقاح وفوائده وآثاره الجانبية الشائعة (ذراع مؤلمة وحمى خفيفة وتعب ليوم أو يومين) واسأل عن الحساسية والتفاعلات السابقة واحصل على موافقة مستنيرة. وبعد التطعيم راقب الشخص 15 دقيقة على الأقل لأي تفاعل تحسسي، وسجّل اللقاح والدفعة والموقع والتاريخ، وأخبر الشخص بما يتوقع ومتى يطلب المساعدة — مثل صعوبة التنفس أو تورم الوجه أو طفح منتشر.',
            keyPoints: [
              'Cold chain: most vaccines stay at 2–8 °C; never use an out-of-range or expired vaccine',
              'Explain benefits and side effects, check allergies, get informed consent',
              'Observe for 15 minutes after vaccinating; record vaccine, batch, site and date',
            ],
            keyPointsAr: [
              'سلسلة التبريد: معظم اللقاحات تبقى 2–8 درجات؛ ولا تستخدم لقاحاً خارج النطاق أو منتهياً',
              'اشرح الفوائد والآثار الجانبية وتحقق من الحساسية واحصل على موافقة مستنيرة',
              'راقب 15 دقيقة بعد التطعيم؛ وسجّل اللقاح والدفعة والموقع والتاريخ',
            ],
          },
        ],
      },
      {
        id: 'comm-02',
        level: 5,
        levelName: 'Specialty',
        unit: 'Community Health',
        title: 'Home Visiting and Health Promotion',
        subtitle: 'See the whole person in their own world',
        subtitleAr: 'رؤية الشخص كاملاً في عالمه الخاص',
        durationMin: 16,
        quizSetId: 'comm-quiz-01',
        sections: [
          {
            title: 'The home visit',
            titleAr: 'الزيارة المنزلية',
            bodyEn:
              'A home visit shows what a clinic never can: how the person lives, eats, moves, manages medicines and copes day to day. Prepare before you go — read the record, know the purpose of the visit, and take what you need. On arrival, introduce yourself, explain why you are there, and ask permission before you look around or examine anyone. Assess the person, the home and the support around them: food and water, heating, stairs and fall hazards, medicines (are they stored safely, in date, and being taken as prescribed?), and who helps when things go wrong. Respect privacy and culture, and never judge the home — your job is to understand and to help, not to inspect.',
            bodyAr:
              'الزيارة المنزلية تُظهر ما لا تستطيع العيادة إظهاره أبداً: كيف يعيش الشخص ويأكل ويتحرك ويدير أدويته ويتعامل يوماً بيوم. استعد قبل الذهاب — اقرأ السجل واعرف غرض الزيارة وخذ ما تحتاجه. وعند الوصول عرّف بنفسك واشرح سبب وجودك واطلب الإذن قبل النظر حولك أو فحص أي شخص. وقيّم الشخص والبيت والدعم حوله: الطعام والماء والتدفئة والسلالم ومخاطر السقوط والأدوية (هل تُخزَّن بأمان وسارية وتؤخذ كما وُصفت؟) ومن يساعد عند حدوث مشكلة. واحترم الخصوصية والثقافة، ولا تحكم على البيت أبداً — فمهمتك الفهم والمساعدة لا التفتيش.',
            keyPoints: [
              'A home visit shows how the person really lives, eats, moves and manages medicines',
              'Introduce yourself, explain why you are there, ask permission first',
              'Assess the person, the home and the support — never judge the home',
            ],
            keyPointsAr: [
              'الزيارة المنزلية تُظهر كيف يعيش الشخص فعلاً ويأكل ويتحرك ويدير أدويته',
              'عرّف بنفسك واشرح سبب وجودك واطلب الإذن أولاً',
              'قيّم الشخص والبيت والدعم — ولا تحكم على البيت أبداً',
            ],
          },
          {
            title: 'Health promotion and referral',
            titleAr: 'تعزيز الصحة والإحالة',
            bodyEn:
              'Health promotion means helping people gain control over their health: clear teaching in plain language, small changes they can actually keep, and linking them to services that help. Teach one thing at a time and check understanding by asking the person to explain it back — "teach-back" — rather than asking "Do you understand?" Find out what matters to the person: stopping smoking, eating better, moving more, taking medicines regularly. Know your local services and refer when the need is beyond your role: the GP or clinic, social care, food support, housing help, mental health services or a community group. Record the visit, the assessment, the teaching given and the referrals made, and agree the next visit or contact before you leave.',
            bodyAr:
              'تعزيز الصحة يعني مساعدة الناس على التحكم في صحتهم: تعليم واضح بلغة بسيطة وتغييرات صغيرة يستطيعون الحفاظ عليها فعلاً وربطهم بخدمات تساعدهم. علّم شيئاً واحداً في كل مرة وتحقق من الفهم بأن تطلب من الشخص أن يشرحه بنفسه — «التعليم الراجع» — بدلاً من سؤال «هل فهمت؟». واكتشف ما يهم الشخص: الإقلاع عن التدخين أو الأكل الأفضل أو الحركة أكثر أو تناول الأدوية بانتظام. واعرف خدمات منطقتك وأحِل عندما تتجاوز الحاجة دورك: الطبيب العام أو العيادة أو الرعاية الاجتماعية أو دعم الغذاء أو المساعدة السكنية أو خدمات الصحة النفسية أو مجموعة مجتمعية. وسجّل الزيارة والتقييم والتعليم المقدم والإحالات، واتفق على الزيارة أو الاتصال التالي قبل المغادرة.',
            keyPoints: [
              'Health promotion: plain teaching, small keepable changes, linking to services',
              'Check understanding with teach-back, not "Do you understand?"',
              'Refer beyond your role and agree the next contact before you leave',
            ],
            keyPointsAr: [
              'تعزيز الصحة: تعليم بسيط وتغييرات صغيرة قابلة للاستمرار وربط بالخدمات',
              'تحقق من الفهم بالتعليم الراجع لا بسؤال «هل فهمت؟»',
              'أحِل ما يتجاوز دورك واتفق على الاتصال التالي قبل المغادرة',
            ],
          },
        ],
      },
    ],
    quizSets: [
      {
        id: 'comm-quiz-01',
        title: 'Community Health Quiz',
        titleAr: 'اختبار صحة المجتمع',
        description: '10 questions on immunisation, the cold chain and home visiting.',
        descriptionAr: '10 أسئلة عن التطعيم وسلسلة التبريد والزيارات المنزلية.',
        category: 'Specialty Quiz',
        level: 5,
        questions: [
          {
            id: 'comm-q01',
            question: 'What is herd immunity?',
            questionAr: 'ما هي مناعة القطيع؟',
            options: [
              'Immunity that only animals have naturally, with no equivalent protection occurring in human populations at all',
              'When enough people are immune that the germ cannot spread easily, protecting those who cannot be vaccinated',
              'Immunity from one vaccine for life in every person, whatever disease the vaccine targets originally',
              'Immunity that needs no vaccines at all because germs stop spreading by themselves over time',
            ],
            optionsAr: [
              'مناعة توجد عند الحيوانات فقط طبيعياً دون حماية مكافئة تحدث في التجمعات البشرية إطلاقاً أبداً',
              'عندما يكون عدد كافٍ من الناس محصنين فلا ينتشر الجرثومة بسهولة، فيحمي من لا يستطيعون التطعيم',
              'مناعة من لقاح واحد مدى الحياة في كل شخص مهما كان المرض المستهدف أصلاً',
              'مناعة لا تحتاج لقاحات إطلاقاً لأن الجراثيم تتوقف عن الانتشار وحدها مع الوقت',
            ],
            correctIndex: 1,
            explanation:
              'Herd immunity happens when enough of a community is immune that a germ cannot spread easily — protecting newborns and people with weak immune systems.',
            explanationAr:
              'مناعة القطيع تحدث عندما يكون عدد كافٍ من المجتمع محصناً فلا ينتشر الجرثومة بسهولة — فيحمي حديثي الولادة وأصحاب المناعة الضعيفة.',
          },
          {
            id: 'comm-q02',
            question: 'Most vaccines must be stored at what temperature?',
            questionAr: 'معظم اللقاحات يجب تخزينها في أي درجة حرارة؟',
            options: ['Below freezing at −20 °C', '2–8 °C', 'Room temperature, 20–25 °C', 'Above 30 °C'],
            optionsAr: ['دون التجمد عند −20 درجة', '2–8 درجات مئوية', 'حرارة الغرفة 20–25 درجة', 'فوق 30 درجة'],
            correctIndex: 1,
            explanation:
              'Most vaccines need the cold chain at 2–8 °C. A vaccine left out of range or past expiry must be reported and not used.',
            explanationAr:
              'معظم اللقاحات تحتاج سلسلة التبريد عند 2–8 درجات. واللقاح خارج النطاق أو منتهي الصلاحية يُبلَّغ عنه ولا يُستخدم.',
          },
          {
            id: 'comm-q03',
            question: 'After giving a vaccine, how long should the person be observed for an allergic reaction?',
            questionAr: 'بعد إعطاء لقاح، كم يجب مراقبة الشخص لأي تفاعل تحسسي؟',
            options: ['No observation is needed', 'At least 15 minutes', 'At least 2 hours', 'Until the next day'],
            optionsAr: ['لا حاجة لأي مراقبة', '15 دقيقة على الأقل', 'ساعتان على الأقل', 'حتى اليوم التالي'],
            correctIndex: 1,
            explanation:
              'Observe for at least 15 minutes after vaccinating, so an allergic reaction (for example difficulty breathing or facial swelling) is caught at once.',
            explanationAr:
              'راقب 15 دقيقة على الأقل بعد التطعيم حتى يُكتشف أي تفاعل تحسسي (مثل صعوبة التنفس أو تورم الوجه) فوراً.',
          },
          {
            id: 'comm-q04',
            question: 'What is the best way to check a person understood your teaching during a home visit?',
            questionAr: 'ما أفضل طريقة للتحقق من فهم الشخص لتعليمك أثناء الزيارة المنزلية؟',
            options: [
              'Ask "Do you understand?"',
              'Ask them to explain it back in their own words (teach-back)',
              'Repeat the same words louder',
              'Assume they understood because they nodded',
            ],
            optionsAr: [
              'سؤال «هل فهمت؟»',
              'طلب أن يشرحوه بكلماتهم (التعليم الراجع)',
              'تكرار نفس الكلمات بصوت أعلى',
              'الافتراض أنهم فهموا لأنهم أومأوا',
            ],
            correctIndex: 1,
            explanation:
              'Teach-back — asking the person to explain it back — shows real understanding. "Do you understand?" and a nod do not.',
            explanationAr:
              'التعليم الراجع — طلب أن يشرح الشخص بنفسه — يُظهر فهماً حقيقياً. أما سؤال «هل فهمت؟» والإيماء فلا.',
          },
          {
            id: 'comm-q05',
            draft: true,
            question: 'Most routine vaccines must be stored within which temperature range?',
            questionAr: 'معظم اللقاحات الروتينية يجب تخزينها ضمن أي مدى حراري؟',
            options: [
              '-20 to -15 °C',
              '2 to 8 °C',
              '15 to 25 °C',
              'Any room temperature',
            ],
            optionsAr: [
              'من -20 إلى -15 درجة',
              'من 2 إلى 8 درجات',
              'من 15 إلى 25 درجة',
              'أي حرارة غرفة',
            ],
            correctIndex: 1,
            explanation:
              'The cold chain for most vaccines is 2-8 °C from manufacturer to patient. Freezing destroys many vaccines and warmth inactivates them, so fridge temperatures are logged twice daily.',
            explanationAr:
              'سلسلة التبريد لمعظم اللقاحات 2-8 درجات من المصنع حتى المريض. التجميد يتلف كثيراً من اللقاحات والحرارة تعطلها، لذا تُسجل حرارة الثلاجة مرتين يومياً.',
          },
          {
            id: 'comm-q06',
            draft: true,
            question: 'A vaccine fridge is found at 14 °C with an unknown duration of failure. What happens to the vaccines?',
            questionAr: 'وُجدت ثلاجة لقاحات عند 14 درجة مع مدة عطل مجهولة. ماذا يحدث للقاحات؟',
            options: [
              'Use them quickly before they warm further, starting with the most vulnerable patients first',
              'Quarantine them, label "do not use" and report to the vaccine coordinator',
              'Refreeze them at -20 °C overnight and return them to the fridge next morning',
              'Give them to adults only, since adults need less vaccine potency than children do',
            ],
            optionsAr: [
              'استخدمها بسرعة قبل مزيد من الدفء بدءاً بالمرضى الأكثر ضعفاً أولاً',
              'اعزلها ووسمها "لا تُستخدم" وأبلغ منسق اللقاحات',
              'أعد تجميدها عند -20 طوال الليل وأعدها للثلاجة صباح اليوم التالي',
              'أعطها للبالغين فقط لأن البالغين يحتاجون فعالية لقاح أقل من الأطفال',
            ],
            correctIndex: 1,
            explanation:
              'After a cold-chain breach, affected vaccines are quarantined and labelled until the coordinator or manufacturer advises on viability. They are never used or discarded on a nurse’s guess.',
            explanationAr:
              'بعد كسر سلسلة التبريد، تُعزل اللقاحات المتأثرة وتُوسم حتى يفتي المنسق أو المصنع بصلاحيتها. لا تُستخدم ولا تُتلف بناءً على تخمين ممرض.',
          },
          {
            id: 'comm-q07',
            draft: true,
            question: 'Before a home visit, which is a standard lone-working safety step?',
            questionAr: 'قبل زيارة منزلية، ما خطوة السلامة القياسية للعمل الفردي؟',
            options: [
              'Share your itinerary and check in with the base at agreed times',
              'Switch your phone off to avoid distraction',
              'Park far away so the car is not seen',
              'Visit after dark when the family is home',
            ],
            optionsAr: [
              'شارك مسارك وتواصل مع القاعدة في أوقات متفق عليها',
              'أطفئ هاتفك لتجنب التشتت',
              'أوقف السيارة بعيداً حتى لا تُرى',
              'زر بعد الغروب عندما تكون الأسرة في البيت',
            ],
            correctIndex: 0,
            explanation:
              'Lone workers share their schedule and location, check in at agreed points, carry a charged phone and trust their instincts — leaving and reporting any situation that feels unsafe.',
            explanationAr:
              'العاملون الفرديون يشاركون جدولهم وموقعهم ويتواصلون في نقاط متفق عليها ويحملون هاتفاً مشحوناً ويثقون بحدسهم — يغادرون ويبلغون عن أي موقف غير آمن.',
          },
          {
            id: 'comm-q08',
            draft: true,
            question: 'The first step of any community health promotion programme is what?',
            questionAr: 'الخطوة الأولى لأي برنامج تعزيز صحة مجتمعية هي ماذا؟',
            options: [
              'Print leaflets about the topic and distribute them locally first',
              'Assess the community’s own priorities and needs',
              'Book a hall for meetings and invite residents to attend sessions there',
              'Apply for funding from local authorities before speaking to community members',
            ],
            optionsAr: [
              'طباعة منشورات عن الموضوع وتوزيعها حول الحي أولاً قبل أي شيء',
              'تقييم أولويات المجتمع واحتياجاته',
              'حجز قاعة للاجتماعات ودعوة السكان لحضور جلسات هناك',
              'التقدم للتمويل من السلطات المحلية قبل التحدث لأعضاء المجتمع',
            ],
            correctIndex: 1,
            explanation:
              'Programmes built on the community’s assessed needs and priorities engage people; programmes built on assumptions do not. Assessment comes before planning, intervention and evaluation.',
            explanationAr:
              'البرامج المبنية على احتياجات المجتمع وأولوياته المقيَّمة تشرك الناس؛ والمبنية على الافتراضات لا. التقييم يسبق التخطيط والتدخل والتقويم.',
          },
          {
            id: 'comm-q09',
            draft: true,
            question: 'Immunisation is an example of which level of prevention?',
            questionAr: 'التطعيم مثال على أي مستوى من الوقاية؟',
            options: [
              'Primary prevention',
              'Secondary prevention',
              'Tertiary prevention',
              'No prevention',
            ],
            optionsAr: [
              'الوقاية الأولية',
              'الوقاية الثانوية',
              'الوقاية الثالثية',
              'لا وقاية',
            ],
            correctIndex: 0,
            explanation:
              'Primary prevention stops disease before it starts — immunisation, hand hygiene, health education. Secondary is early detection such as screening; tertiary limits damage from established disease.',
            explanationAr:
              'الوقاية الأولية توقف المرض قبل بدئه — التطعيم ونظافة اليدين والتثقيف الصحي. الثانوية الكشف المبكر كالفحص الدوري؛ والثالثية تحد أضرار المرض القائم.',
          },
          {
            id: 'comm-q10',
            draft: true,
            question: 'During a home visit, the nurse’s assessment includes the home environment because of what?',
            questionAr: 'خلال الزيارة المنزلية، يشمل تقييم الممرض بيئة المنزل بسبب ماذا؟',
            options: [
              'Curtains and decoration affect recovery speed more than any clinical treatment given',
              'Hazards such as loose rugs, poor lighting and stairs drive falls and injury risk',
              'A tidy home proves compliance with every medication and appointment scheduled for them',
              'It determines the visiting fee charged for each home nursing visit made',
            ],
            optionsAr: [
              'الستائر والديكور تؤثر في سرعة التعافي أكثر من أي علاج سريري مقدم للمريض بالمنزل',
              'مخاطر كالسجاد المنزلق والإضاءة الضعيفة والسلالم ترفع خطر السقوط والإصابة',
              'المنزل المرتب يثبت الالتزام بكل دواء وموعد مجدول لهم في العيادة والمستشفى',
              'تحدد رسوم الزيارة المحصلة عن كل زيارة تمريض منزلي يقوم بها الفريق',
            ],
            correctIndex: 1,
            explanation:
              'Home hazards are modifiable risks: loose rugs, poor lighting, clutter and unsafe stairs cause falls, especially in older adults. Part of the community nurse’s role is spotting them and advising simple fixes.',
            explanationAr:
              'مخاطر المنزل عوامل خطر قابلة للتعديل: السجاد المنزلق والإضاءة الضعيفة والفوضى والسلالم غير الآمنة تسبب السقوط خاصة لكبار السن. من دور ممرض المجتمع رصدها ونصح إصلاحات بسيطة.',
          },
        ],
      },
    ],
    decks: [
      {
        id: 'comm-deck-01',
        title: 'Community Health Essentials',
        titleAr: 'أساسيات صحة المجتمع',
        description: 'Vaccines, the cold chain, home visits and teach-back in six cards.',
        descriptionAr: 'اللقاحات وسلسلة التبريد والزيارات المنزلية والتعليم الراجع في 6 بطاقات.',
        cards: [
          {
            id: 'comm-fc-01',
            front: 'What does a vaccine do?',
            back: 'It trains the immune system to recognise a germ without causing the disease.',
            backAr: 'يدرّب جهاز المناعة على التعرف على الجرثومة دون التسبب في المرض.',
          },
          {
            id: 'comm-fc-02',
            front: 'What is herd immunity?',
            back: 'When enough people are immune that a germ cannot spread easily — protecting those who cannot be vaccinated.',
            backAr: 'عندما يكون عدد كافٍ من الناس محصنين فلا ينتشر الجرثومة بسهولة — فيحمي من لا يستطيعون التطعيم.',
          },
          {
            id: 'comm-fc-03',
            front: 'At what temperature are most vaccines stored?',
            back: '2–8 °C (the cold chain). Never use a vaccine left out of range or past expiry.',
            backAr: '2–8 درجات مئوية (سلسلة التبريد). ولا تستخدم لقاحاً خارج النطاق أو منتهي الصلاحية أبداً.',
          },
          {
            id: 'comm-fc-04',
            front: 'How long do you observe a person after vaccinating?',
            back: 'At least 15 minutes, watching for an allergic reaction.',
            backAr: '15 دقيقة على الأقل، مع مراقبة أي تفاعل تحسسي.',
          },
          {
            id: 'comm-fc-05',
            front: 'What should you do first on a home visit?',
            back: 'Introduce yourself, explain why you are there, and ask permission before looking around or examining anyone.',
            backAr: 'عرّف بنفسك واشرح سبب وجودك واطلب الإذن قبل النظر حولك أو فحص أي شخص.',
          },
          {
            id: 'comm-fc-06',
            front: 'What is teach-back?',
            back: 'Asking the person to explain the teaching back in their own words — the best check of understanding.',
            backAr: 'طلب أن يشرح الشخص التعليم بكلماته — أفضل تحقق من الفهم.',
          },
        ],
      },
    ],
  },
  // Wave 2: Surgery, Oncology, Dialysis & Nephrology, Home Care.
  ...WAVE2_TRACKS_A,
  ...WAVE2_TRACKS_B,
];

export function getSpecialtyTrack(id: string) {
  return SPECIALTY_TRACKS.find((track) => track.id === id);
}
