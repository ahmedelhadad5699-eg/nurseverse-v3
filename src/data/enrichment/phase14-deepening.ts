// Phase 14 deepening: the 13 shortest specialty lessons (350-420 English
// words of section body after Phase 13) each gain two further sections —
// assessment pearls, complications and red flags, patient teaching and
// documentation. English first, Arabic underneath. Study material awaiting
// human clinical review — every section is draft. No invented doses,
// statistics or guideline thresholds; no question or answer is touched.
// Integration: merge PHASE14_DEEPENING into the enrichment overlay in
// index.ts/catalog.ts, appending extraSections to each lesson (none of
// these ids appear in extra-sections.ts, so nothing is overwritten).
import type { EnrichmentMap } from './types';

export const PHASE14_DEEPENING: EnrichmentMap = {
  'emerg-01': {
    extraSections: [
      {
        title: 'Assessment pearls: the quiet patient and the hard history',
        titleAr: 'لآلئ التقييم: المريض الصامت والتاريخ الصعب',
        bodyEn: 'The loudest patient in the waiting room is rarely the sickest one. Pain makes people vocal, while shock, sepsis and a failing brain often make people quiet, pale and withdrawn, so scan the whole room and not only the person in front of you. Give extra care to histories that hide urgency: the older adult who says they are simply tired, the child who has stopped playing and interacting, the pregnant patient whose complaint sounds minor, and anyone whose story is filtered through intoxication, confusion or a language barrier. Use an interpreter rather than guessing, and ask the questions that change priority: how it started, how fast it is changing, allergies, regular medicines, last food and drink, and what the patient fears most. Mechanism matters in trauma, so ask how the injury happened and what forces were involved. A brief, structured history taken calmly at triage prevents the commonest error of all, which is a correct assessment of the wrong problem while the real emergency waits unnoticed behind it.',
        bodyAr: 'أعلى مريض صوتًا في غرفة الانتظار نادرًا ما يكون الأكثر مرضًا. الألم يجعل الناس يعبّرون بصوت عالٍ، بينما الصدمة والإنتان وتدهور وظائف الدماغ تجعلهم غالبًا صامتين وشاحبين ومنسحبين، لذا امسح الغرفة كلها لا الشخص الذي أمامك فقط. وامنح عناية إضافية للقصص التي تُخفي الخطورة: كبير السن الذي يقول إنه متعب فقط، والطفل الذي توقف عن اللعب والتفاعل، والمريضة الحامل التي تبدو شكواها بسيطة، وأي شخص تصل قصته عبر التسمم أو الارتباك أو حاجز اللغة. استخدم مترجمًا بدل التخمين، واسأل الأسئلة التي تغيّر الأولوية: كيف بدأ الأمر، ومدى سرعة تغيّره، والحساسية، والأدوية المنتظمة، وآخر طعام وشراب، وأكثر ما يخافه المريض. وآلية الإصابة مهمة في الحوادث، فاسأل كيف حدثت الإصابة وما القوى المتورطة فيها. التاريخ الموجز المنظّم المأخوذ بهدوء عند الفرز يمنع الخطأ الأكثر شيوعًا على الإطلاق، وهو تقييم صحيح للمشكلة الخاطئة بينما تنتظر الطوارئ الحقيقية دون أن يلاحظها أحد خلفها.',
        keyPoints: [
          'The quiet, pale, withdrawn patient may be sicker than the loud one',
          'Older adults, children, pregnant patients and language barriers hide urgency',
          'Ask what changes priority: onset, speed of change, allergies, medicines, last intake',
          'In trauma, the mechanism of injury is part of the triage decision',
        ],
        keyPointsAr: [
          'المريض الصامت الشاحب المنسحب قد يكون أكثر مرضًا من المريض الصاخب',
          'كبار السن والأطفال والحوامل وحواجز اللغة تُخفي الخطورة',
          'اسأل ما يغيّر الأولوية: البداية وسرعة التغيّر والحساسية والأدوية وآخر تناول',
          'في الحوادث، آلية الإصابة جزء من قرار الفرز',
        ],
        draft: true,
      },
      {
        title: 'Explaining the wait, safety-netting and documenting triage',
        titleAr: 'شرح الانتظار وإرشادات الأمان وتوثيق الفرز',
        bodyEn: 'Triage is also communication, and a patient who understands the system waits more safely than one who feels forgotten. Explain in plain words that patients are seen by urgency rather than arrival order, give an honest sense of the wait without promising a time you cannot keep, and tell every waiting patient exactly which changes should bring them straight back to the desk: new or worsening pain, breathing difficulty, bleeding, vomiting, confusion, or simply feeling much worse. Repeat that invitation at each reassessment, because people hesitate to bother busy staff. Document the triage level, the time, the presenting complaint in the patient own words where possible, the observations, the reason for the priority chosen, and every re-triage with its time and findings. When the patient moves to a treatment area, hand over the level, the red flags you found or ruled out, allergies, and anything that has changed since arrival. Good triage documentation protects the patient twice: the next clinician starts from your findings instead of from zero, and the record shows that waiting was an active, monitored decision rather than neglect.',
        bodyAr: 'الفرز أيضًا تواصل، والمريض الذي يفهم النظام ينتظر بأمان أكبر ممن يشعر أنه منسي. اشرح بكلمات بسيطة أن المرضى يُرَون بحسب الخطورة لا ترتيب الوصول، واعطِ إحساسًا صادقًا بمدة الانتظار دون وعد بوقت لا تستطيع الوفاء به، وقل لكل مريض منتظر بالضبط ما التغيّرات التي يجب أن تعيده فورًا إلى المكتب: ألم جديد أو متفاقم، أو صعوبة في التنفس، أو نزيف، أو قيء، أو ارتباك، أو مجرد الشعور بتدهور شديد. وكرر هذه الدعوة عند كل إعادة تقييم، لأن الناس يترددون في إزعاج فريق مشغول. ووثّق مستوى الفرز والوقت والشكوى الرئيسية بكلمات المريض نفسه ما أمكن والعلامات الحيوية وسبب اختيار الأولوية وكل إعادة فرز بوقتها ونتائجها. وعند انتقال المريض إلى منطقة العلاج، سلّم المستوى وعلامات الخطر التي وجدتها أو استبعدتها والحساسية وأي تغيّر منذ الوصول. توثيق الفرز الجيد يحمي المريض مرتين: يبدأ الطبيب أو الممرض التالي من نتائجك لا من الصفر، ويُظهر السجل أن الانتظار كان قرارًا نشطًا مراقبًا لا إهمالًا.',
        keyPoints: [
          'Explain urgency-based order and never promise a waiting time you cannot keep',
          'Safety-net every waiting patient: name the changes that mean come back now',
          'Document level, time, complaint, observations, reason and every re-triage',
          'Hand over red flags found or ruled out, allergies and changes since arrival',
        ],
        keyPointsAr: [
          'اشرح الترتيب بحسب الخطورة ولا تعد أبدًا بوقت انتظار لا تستطيع الوفاء به',
          'اعطِ كل منتظر إرشادات أمان: سمِّ التغيّرات التي تعني العودة فورًا',
          'وثّق المستوى والوقت والشكوى والعلامات والسبب وكل إعادة فرز',
          'سلّم علامات الخطر الموجودة أو المستبعدة والحساسية والتغيّرات منذ الوصول',
        ],
        draft: true,
      },
    ],
  },
  'pharm-01': {
    extraSections: [
      {
        title: 'Assess before you give, and watch after you give',
        titleAr: 'قيّم قبل الإعطاء وراقب بعده',
        bodyEn: 'The six rights protect the moment of giving, but safe medicines practice starts earlier and ends later. Before giving, ask why this drug, for this patient, now: check the indication still fits, the allergy record is current, and any observations or blood results the drug depends on have been seen, such as pulse and blood pressure before medicines that lower them, or kidney and liver function where the body clears the drug slowly. Ask the patient what they usually take and whether anything looks or feels different, because patients often catch the error that charts miss. After giving, watch for the intended effect and for the harm the class is known for, and know which symptoms mean stop and seek help rather than simply record and continue. Older adults and people taking many medicines deserve extra vigilance, since interactions and sensitivity rise together. If anything does not add up — an unusual dose, a duplicated class, a patient who says this is not their tablet — pause and check with the prescriber or pharmacist. Stopping to ask is a clinical skill, not a delay.',
        bodyAr: 'الحقوق الستة تحمي لحظة الإعطاء، لكن ممارسة الأدوية الآمنة تبدأ قبلها وتنتهي بعدها. قبل الإعطاء اسأل: لماذا هذا الدواء لهذا المريض الآن؟ تحقق أن الداعي ما زال مناسبًا، وأن سجل الحساسية محدّث، وأن أي علامات أو نتائج دم يعتمد عليها الدواء قد رُوجعت، مثل النبض وضغط الدم قبل أدوية تخفضهما، أو وظائف الكلى والكبد حيث يتخلص الجسم من الدواء ببطء. واسأل المريض عما يتناوله عادة وما إذا كان شيء يبدو أو يُحس مختلفًا، لأن المرضى غالبًا يكتشفون الخطأ الذي تفوته السجلات. وبعد الإعطاء راقب الأثر المقصود والضرر المعروف عن هذه الفئة، واعرف أي الأعراض تعني التوقف وطلب المساعدة بدل مجرد التسجيل والاستمرار. كبار السن ومن يتناولون أدوية كثيرة يستحقون يقظة إضافية، إذ تزداد التداخلات والحساسية معًا. وإذا لم يستقم شيء — جرعة غير معتادة، أو تكرار لفئة دوائية، أو مريض يقول إن هذا ليس قرصه — توقف وتحقق مع الواصف أو الصيدلي. التوقف للسؤال مهارة سريرية لا تأخير.',
        keyPoints: [
          'Before giving: indication, allergy, and the observations or results the drug depends on',
          'Ask the patient what they usually take; patients catch errors charts miss',
          'After giving, watch for both the intended effect and the class harm',
          'An unusual dose or a doubtful patient means pause and check, every time',
        ],
        keyPointsAr: [
          'قبل الإعطاء: الداعي والحساسية والعلامات أو النتائج التي يعتمد عليها الدواء',
          'اسأل المريض عما يتناوله عادة؛ المرضى يكتشفون أخطاء تفوتها السجلات',
          'بعد الإعطاء راقب الأثر المقصود وضرر الفئة الدوائية معًا',
          'الجرعة غير المعتادة أو شك المريض يعني التوقف والتحقق في كل مرة',
        ],
        draft: true,
      },
      {
        title: 'Teaching patients about medicines and documenting honestly',
        titleAr: 'تعليم المرضى عن الأدوية والتوثيق بصدق',
        bodyEn: 'A medicine only works in a patient who understands it. Teach the purpose in plain words, when and how to take it, whether food matters, what common effects to expect, and which symptoms should prompt a call for advice rather than silent stopping. Check understanding by asking the patient to explain the plan back in their own words, and involve family or carers where the patient wishes. Warn against sharing medicines, doubling a missed dose without advice, and stopping long-term treatment suddenly because it feels unnecessary. Documentation closes the loop: record what was given, the dose, route and time, the effect observed, and any dose refused, withheld or delayed with the reason and who was informed. If an error or near miss happens, tell the patient honestly as local policy requires, inform the prescriber, monitor the patient, and report through the safety system. Reporting is how the next error is prevented; a culture that hides mistakes repeats them. The record you write is the memory of the whole team, so make it accurate enough for a stranger to continue care safely from it alone.',
        bodyAr: 'الدواء يعمل فقط في مريض يفهمه. علّم الغرض بكلمات بسيطة، ومتى وكيف يُتناول، وما إذا كان الطعام مهمًا، وما الآثار الشائعة المتوقعة، وأي الأعراض تستدعي الاتصال لطلب المشورة بدل التوقف الصامت. وتحقق من الفهم بأن تطلب من المريض شرح الخطة بكلماته، وأشرك الأسرة أو مقدمي الرعاية حيث يرغب المريض. وحذّر من مشاركة الأدوية، ومضاعفة جرعة فائتة دون مشورة، وإيقاف علاج طويل الأمد فجأة لأنه يبدو غير ضروري. والتوثيق يُغلق الحلقة: سجّل ما أُعطي والجرعة والطريق والوقت والأثر الملاحظ وأي جرعة رُفضت أو حُجبت أو تأخرت مع السبب ومن أُبلغ. وإذا حدث خطأ أو كاد يحدث، أخبر المريض بصدق كما تتطلب السياسة المحلية، وأبلغ الواصف، وراقب المريض، وبلّغ عبر نظام السلامة. الإبلاغ هو كيفية منع الخطأ التالي؛ الثقافة التي تخفي الأخطاء تكررها. السجل الذي تكتبه هو ذاكرة الفريق كله، فاجعله دقيقًا بما يكفي لأن يواصل غريب الرعاية بأمان اعتمادًا عليه وحده.',
        keyPoints: [
          'Teach purpose, timing, food, expected effects and when to call for advice',
          'Ask the patient to explain the plan back in their own words',
          'Document given, refused, withheld and delayed doses with reasons',
          'Report errors and near misses openly; reporting prevents the next one',
        ],
        keyPointsAr: [
          'علّم الغرض والتوقيت والطعام والآثار المتوقعة ومتى يتصل لطلب المشورة',
          'اطلب من المريض شرح الخطة بكلماته الخاصة',
          'وثّق الجرعات المعطاة والمرفوضة والمحجوبة والمتأخرة مع الأسباب',
          'بلّغ عن الأخطاء وما كاد يحدث بصراحة؛ الإبلاغ يمنع الخطأ التالي',
        ],
        draft: true,
      },
    ],
  },
  'onc-01': {
    extraSections: [
      {
        title: 'Assessment pearls before and during each cycle',
        titleAr: 'لآلئ التقييم قبل كل دورة وأثناءها',
        bodyEn: 'Each chemotherapy cycle begins with an assessment, not with a bag. Confirm identity and the prescribed regimen, review the latest blood counts and kidney and liver results with the team, and ask how the patient tolerated the previous cycle, because yesterday toxicity shapes today plan. Examine the mouth for soreness and ulceration, ask about nausea, appetite, bowel habit and weight change, and check hands and feet for numbness, tingling or pain that may signal nerve effects. Fatigue deserves direct questions too, since patients under-report it and it affects safety at home. Before starting, confirm the line is patent and blood return is present, the site is comfortable, and the patient knows to report pain, burning, swelling or a feeling that the infusion is not running as before. During the infusion, observe the patient and the site regularly rather than trusting the pump display alone. Small findings recorded clearly — mouth soreness beginning, tingling spreading, appetite falling — allow the team to adjust supportive care early, before manageable effects become reasons to delay or reduce treatment.',
        bodyAr: 'كل دورة علاج كيميائي تبدأ بتقييم لا بكيس محلول. أكّد الهوية والنظام الموصوف، وراجع أحدث تعداد دم ونتائج الكلى والكبد مع الفريق، واسأل كيف تحمّل المريض الدورة السابقة، لأن سمية الأمس تشكّل خطة اليوم. افحص الفم بحثًا عن الألم والتقرح، واسأل عن الغثيان والشهية وعادة الأمعاء وتغيّر الوزن، وتحقق من اليدين والقدمين بحثًا عن خدر أو تنميل أو ألم قد يشير إلى آثار عصبية. والإرهاق يستحق أسئلة مباشرة أيضًا، إذ يقلل المرضى من الإبلاغ عنه وهو يؤثر في السلامة في المنزل. وقبل البدء أكّد أن الخط مفتوح وأن رجوع الدم موجود وأن الموضع مريح وأن المريض يعرف أن يبلّغ عن الألم أو الحرقان أو التورم أو شعور بأن التسريب لا يجري كما قبل. وأثناء التسريب راقب المريض والموضع بانتظام بدل الوثوق بشاشة المضخة وحدها. النتائج الصغيرة المسجلة بوضوح — بدء ألم الفم، انتشار التنميل، تراجع الشهية — تتيح للفريق تعديل الرعاية الداعمة مبكرًا، قبل أن تصبح آثار قابلة للتدبير أسبابًا لتأجيل العلاج أو تخفيضه.',
        keyPoints: [
          'Start each cycle with identity, regimen, blood results and last cycle tolerance',
          'Ask and examine: mouth, nausea, bowels, weight, hands and feet, fatigue',
          'Confirm line patency and blood return; teach the patient what to report',
          'Record small toxicities clearly so supportive care changes early',
        ],
        keyPointsAr: [
          'ابدأ كل دورة بالهوية والنظام ونتائج الدم وتحمّل الدورة السابقة',
          'اسأل وافحص: الفم والغثيان والأمعاء والوزن واليدين والقدمين والإرهاق',
          'أكّد فتح الخط ورجوع الدم وعلّم المريض ما يجب الإبلاغ عنه',
          'سجّل السميات الصغيرة بوضوح لتتغير الرعاية الداعمة مبكرًا',
        ],
        draft: true,
      },
      {
        title: 'Teaching for home: infection precautions and when to call',
        titleAr: 'التعليم للمنزل: احتياطات العدوى ومتى يتصل',
        bodyEn: 'Most chemotherapy risk is lived at home, so teaching is treatment. Explain that treatment lowers the body defence against infection for a period after each cycle, and that fever, shivering, a new cough, burning when passing urine, or feeling suddenly unwell must be reported immediately, day or night, using the contact number provided — never waited out until morning. Teach careful hand hygiene, safe food handling, gentle mouth care, and avoiding close contact with people who are obviously unwell where possible, without isolating the patient from family life. Cover bleeding precautions in plain words: report unusual bruising, nosebleeds that do not stop, or blood in urine or stool. Explain safe handling at home for body fluids and laundry in the days after treatment, following local guidance, and safe storage of any oral chemotherapy away from children, never crushed or shared. Give written information to take home, check understanding by asking the patient and family to explain the plan back, and document what was taught, what written material was given, and the number the patient will call. Confidence at home begins with knowing exactly what to watch for and who will answer.',
        bodyAr: 'معظم مخاطر العلاج الكيميائي تُعاش في المنزل، لذا التعليم علاج. اشرح أن العلاج يخفض دفاع الجسم ضد العدوى لفترة بعد كل دورة، وأن الحمى أو الرعشة أو سعالًا جديدًا أو حرقانًا عند التبول أو شعورًا مفاجئًا بالتوعك يجب الإبلاغ عنه فورًا ليلًا أو نهارًا باستخدام رقم الاتصال المقدم، ولا يُنتظر حتى الصباح أبدًا. وعلّم نظافة اليدين بعناية، والتعامل الآمن مع الطعام، والعناية اللطيفة بالفم، وتجنب الاحتكاك القريب بمن يبدو عليهم المرض بوضوح ما أمكن، دون عزل المريض عن حياة الأسرة. واشرح احتياطات النزيف بكلمات بسيطة: الإبلاغ عن كدمات غير معتادة، أو نزيف أنف لا يتوقف، أو دم في البول أو البراز. واشرح التعامل الآمن في المنزل مع سوائل الجسم والغسيل في الأيام بعد العلاج وفق الإرشادات المحلية، والتخزين الآمن لأي علاج كيميائي فموي بعيدًا عن الأطفال، دون سحق أو مشاركة أبدًا. واعطِ معلومات مكتوبة للمنزل، وتحقق من الفهم بأن تطلب من المريض والأسرة شرح الخطة، ووثّق ما عُلّم وما المادة المكتوبة المعطاة والرقم الذي سيتصل به المريض. الثقة في المنزل تبدأ بمعرفة ما يجب مراقبته بالضبط ومن سيجيب.',
        keyPoints: [
          'Fever or sudden unwellness after chemotherapy is reported immediately, day or night',
          'Teach hand hygiene, food safety, mouth care and bleeding precautions',
          'Safe handling of body fluids, laundry and oral chemotherapy at home',
          'Give written information, check understanding, document teaching and contact number',
        ],
        keyPointsAr: [
          'الحمى أو التوعك المفاجئ بعد العلاج الكيميائي يُبلَّغ عنه فورًا ليلًا أو نهارًا',
          'علّم نظافة اليدين وسلامة الطعام والعناية بالفم واحتياطات النزيف',
          'التعامل الآمن مع سوائل الجسم والغسيل والعلاج الفموي في المنزل',
          'اعطِ معلومات مكتوبة وتحقق من الفهم ووثّق التعليم ورقم الاتصال',
        ],
        draft: true,
      },
    ],
  },
  'crit-03': {
    extraSections: [
      {
        title: 'Assessment pearls: subtle sepsis and vulnerable patients',
        titleAr: 'لآلئ التقييم: الإنتان الخفي والمرضى الأكثر عرضة',
        bodyEn: 'Sepsis rarely announces itself with a label; it whispers through small changes that only matter when someone connects them. New confusion or unusual drowsiness in a patient with infection, breathing that has quietly quickened, skin that looks mottled or feels cooler at the knees, and urine output that is falling away are each easy to explain away and dangerous to ignore together. Ask family what the patient is normally like, because relatives notice a changed mind before charts do. Be especially vigilant where the usual signs are blunted or misleading: older adults who mount little fever, people whose immune system is suppressed by illness or treatment, patients already taking medicines that slow the pulse or lower the pressure, and anyone whose infection source is hidden, such as an obstructed urinary tract or an undrained collection. Reassess after every intervention and compare with the previous set of observations, not with textbook normal. The nurse who says this patient is different from an hour ago, and can show the trend, is often the reason sepsis treatment starts in time.',
        bodyAr: 'نادرًا ما يعلن الإنتان عن نفسه بلافتة؛ إنه يهمس عبر تغيّرات صغيرة لا تهم إلا عندما يربطها أحد ببعضها. ارتباك جديد أو نعاس غير معتاد في مريض مصاب بعدوى، وتنفس تسارع بهدوء، وجلد يبدو مرقّطًا أو أبرد عند الركبتين، وإخراج بول يتناقص، كل منها سهل التبرير وخطير التجاهل مجتمعة. اسأل الأسرة كيف يكون المريض عادة، لأن الأقارب يلاحظون تغيّر العقل قبل السجلات. وكن يقظًا خصوصًا حيث تكون العلامات المعتادة خافتة أو مضللة: كبار السن الذين لا ترتفع حرارتهم كثيرًا، ومن كُبت جهازهم المناعي بالمرض أو العلاج، ومن يتناولون أدوية تبطئ النبض أو تخفض الضغط، وأي شخص مصدر عدواه مخفي كمسلك بولي مسدود أو تجمع غير مُصرَّف. وأعد التقييم بعد كل تدخل وقارن بمجموعة العلامات السابقة لا بالطبيعي في الكتب. الممرض الذي يقول إن هذا المريض مختلف عما كان قبل ساعة ويستطيع إظهار الاتجاه هو غالبًا سبب بدء علاج الإنتان في الوقت المناسب.',
        keyPoints: [
          'Connect small changes: new confusion, quicker breathing, mottled skin, falling urine',
          'Ask family what the patient is normally like; they notice a changed mind first',
          'Fever and pulse responses may be blunted in older or immunosuppressed patients',
          'Compare with the previous observations and show the trend when escalating',
        ],
        keyPointsAr: [
          'اربط التغيّرات الصغيرة: ارتباك جديد وتنفس أسرع وجلد مرقّط وبول متناقص',
          'اسأل الأسرة كيف يكون المريض عادة؛ هم يلاحظون تغيّر العقل أولًا',
          'قد تخفت استجابات الحمى والنبض لدى كبار السن أو مكبوتي المناعة',
          'قارن بالعلامات السابقة وأظهر الاتجاه عند التصعيد',
        ],
        draft: true,
      },
      {
        title: 'After the first hour: watching organs, family and the record',
        titleAr: 'بعد الساعة الأولى: مراقبة الأعضاء والأسرة والسجل',
        bodyEn: 'Starting treatment is not the same as winning. In the hours after the first bundle, watch the organs sepsis injures: consciousness level, breathing effort and oxygen need, pulse and blood pressure trend, skin perfusion, urine output, and pain or swelling that might reveal a source still uncontrolled. Repeat observations and blood tests as the local protocol directs, and escalate a worsening trend even when single values still look acceptable, because sepsis moves faster than shift patterns. Keep the family informed in honest, plain language: what sepsis is, what is being done, what improvement would look like, and that the situation can change quickly. Document exact times for recognition, escalation, cultures, antibiotics, fluids and reassessment, together with who was called and what they advised. Those times are not bureaucracy; they are how the team judges whether treatment is working and how the next clinician reconstructs the story. A clear record, a watched patient and an informed family carry the first hour safely into the hours that follow.',
        bodyAr: 'بدء العلاج ليس الفوز نفسه. في الساعات بعد الحزمة الأولى راقب الأعضاء التي يؤذيها الإنتان: مستوى الوعي، وجهد التنفس والحاجة إلى الأكسجين، واتجاه النبض وضغط الدم، وتروية الجلد، وإخراج البول، والألم أو التورم الذي قد يكشف مصدرًا ما زال غير مسيطر عليه. وكرر العلامات وفحوص الدم كما يوجه البروتوكول المحلي، وصعّد الاتجاه المتدهور حتى عندما تبدو القيم المنفردة مقبولة، لأن الإنتان يتحرك أسرع من أنماط الورديات. وأبقِ الأسرة على اطلاع بلغة صادقة بسيطة: ما الإنتان، وما الذي يُفعل، وكيف يبدو التحسن، وأن الوضع قد يتغير بسرعة. ووثّق الأوقات الدقيقة للتعرف والتصعيد والمزارع والمضادات والسوائل وإعادة التقييم، مع من اتُّصل به وما نصح به. تلك الأوقات ليست بيروقراطية؛ إنها كيفية حكم الفريق على نجاح العلاج وكيفية إعادة الطبيب التالي بناء القصة. سجل واضح ومريض مراقب وأسرة مطلعة تحمل الساعة الأولى بأمان إلى الساعات التي تليها.',
        keyPoints: [
          'After the bundle, watch consciousness, breathing, circulation, skin and urine',
          'Escalate a worsening trend even when single values look acceptable',
          'Inform family honestly: what sepsis is, what is done, what improvement looks like',
          'Document exact times for recognition, escalation, cultures, antibiotics and fluids',
        ],
        keyPointsAr: [
          'بعد الحزمة راقب الوعي والتنفس والدورة الدموية والجلد والبول',
          'صعّد الاتجاه المتدهور حتى عندما تبدو القيم المنفردة مقبولة',
          'أطلع الأسرة بصدق: ما الإنتان وما الذي يُفعل وكيف يبدو التحسن',
          'وثّق الأوقات الدقيقة للتعرف والتصعيد والمزارع والمضادات والسوائل',
        ],
        draft: true,
      },
    ],
  },
  'cardio-01': {
    extraSections: [
      {
        title: 'Look and feel before you listen',
        titleAr: 'انظر والمس قبل أن تستمع',
        bodyEn: 'A stethoscope answers only part of the cardiac assessment, and the examination is stronger when inspection and palpation come first. Look at the patient overall colour, breathing comfort and position, then at the neck veins with the patient propped up, the chest for visible pulsation or scars, the legs and sacrum for swelling, and the hands for warmth and capillary refill. Feel the apex beat and note where it is and how it feels, then work through the peripheral pulses comparing sides, including the feet in anyone with leg pain, ulcers or diabetes. Ask the questions that give sounds their meaning: breathlessness lying flat or waking at night, chest discomfort, palpitations, fainting, ankle swelling and how far the patient can walk compared with before. By the time you listen, you already hold a hypothesis, and each sound either supports it or challenges it. Assessment done in this order also catches what listening alone misses, such as the cold foot, the raised neck veins or the new swelling that together tell a story no murmur can tell by itself.',
        bodyAr: 'السماعة تجيب عن جزء فقط من تقييم القلب، ويكون الفحص أقوى عندما تسبقه المعاينة والجس. انظر إلى لون المريض العام وراحة تنفسه ووضعيته، ثم إلى أوردة الرقبة والمريض مسنود، والصدر بحثًا عن نبض مرئي أو ندوب، والساقين والعجز بحثًا عن تورم، واليدين بحثًا عن الدفء وامتلاء الشعيرات. والمس نبضة القمة ولاحظ أين هي وكيف تُحس، ثم مرّ على النبضات الطرفية مقارنًا الجانبين، بما فيها القدمان لدى أي شخص لديه ألم ساق أو قرح أو سكري. واسأل الأسئلة التي تعطي الأصوات معناها: ضيق النفس عند الاستلقاء أو الاستيقاظ ليلًا، وانزعاج الصدر، والخفقان، والإغماء، وتورم الكاحلين، وكم يستطيع المريض المشي مقارنة بما قبل. وبحلول وقت الاستماع تكون لديك فرضية، وكل صوت إما يدعمها أو يتحداها. والتقييم بهذا الترتيب يكتشف أيضًا ما يفوته الاستماع وحده، كالقدم الباردة أو أوردة الرقبة المرتفعة أو التورم الجديد، التي تحكي معًا قصة لا يستطيع أي نفخة أن تحكيها وحدها.',
        keyPoints: [
          'Inspect first: colour, breathing, neck veins, chest, swelling, hands',
          'Palpate the apex beat and compare peripheral pulses on both sides',
          'Ask about breathlessness lying flat, palpitations, fainting and walking distance',
          'Form a hypothesis before listening, then test it against the sounds',
        ],
        keyPointsAr: [
          'عاين أولًا: اللون والتنفس وأوردة الرقبة والصدر والتورم واليدين',
          'اجس نبضة القمة وقارن النبضات الطرفية في الجانبين',
          'اسأل عن ضيق النفس عند الاستلقاء والخفقان والإغماء ومسافة المشي',
          'كوّن فرضية قبل الاستماع ثم اختبرها مقابل الأصوات',
        ],
        draft: true,
      },
      {
        title: 'Describing findings, teaching patients and documenting',
        titleAr: 'وصف النتائج وتعليم المرضى والتوثيق',
        bodyEn: 'A finding that cannot be described cannot be followed. Record the rate and rhythm, where each sound or murmur is heard best, whether it falls in systole or diastole, where it radiates, how strong the pulses feel on each side, and the patient symptoms at the time. Avoid vague words that hide more than they reveal, and state plainly when you are unsure, because an honest uncertain description invites a second pair of ears while false confidence closes the question. Compare with previous records so change, not just presence, is visible. Teach patients which symptoms deserve prompt reporting after discharge or between visits: new or worsening breathlessness, chest pain or pressure, palpitations with dizziness, fainting, rapidly increasing ankle swelling, or one leg becoming painful, swollen or cold. Explain in plain words what you found and what happens next, without naming a diagnosis that has not been made. Documentation that separates what you observed from what you concluded keeps the whole team accurate and keeps the patient story consistent from shift to shift.',
        bodyAr: 'النتيجة التي لا يمكن وصفها لا يمكن متابعتها. سجّل المعدل والإيقاع، وأين يُسمع كل صوت أو نفخة بشكل أفضل، وما إذا كان في الانقباض أو الانبساط، وأين ينتشر، ومدى قوة النبضات في كل جانب، وأعراض المريض في ذلك الوقت. وتجنب الكلمات الغامضة التي تخفي أكثر مما تكشف، وقل بوضوح عندما تكون غير متأكد، لأن الوصف الصادق غير المؤكد يدعو أذنين أخريين بينما الثقة الزائفة تغلق السؤال. وقارن بالسجلات السابقة ليظهر التغيّر لا مجرد الوجود. وعلّم المرضى أي الأعراض تستحق الإبلاغ الفوري بعد الخروج أو بين الزيارات: ضيق نفس جديد أو متفاقم، أو ألم أو ضغط في الصدر، أو خفقان مع دوخة، أو إغماء، أو تورم كاحلين يزداد بسرعة، أو ساق تصبح مؤلمة أو متورمة أو باردة. واشرح بكلمات بسيطة ما وجدته وما يحدث بعد ذلك، دون تسمية تشخيص لم يُوضع. والتوثيق الذي يفصل ما لاحظته عما استنتجته يُبقي الفريق كله دقيقًا وقصة المريض متسقة من وردية إلى أخرى.',
        keyPoints: [
          'Describe site, timing in the cycle, radiation, pulse strength and symptoms',
          'Say plainly when unsure; an honest description invites a second listener',
          'Compare with previous records so change is visible, not just presence',
          'Teach red-flag symptoms to report and separate observation from conclusion',
        ],
        keyPointsAr: [
          'صِف الموضع والتوقيت في الدورة والانتشار وقوة النبض والأعراض',
          'قل بوضوح عندما تكون غير متأكد؛ الوصف الصادق يدعو مستمعًا ثانيًا',
          'قارن بالسجلات السابقة ليظهر التغيّر لا مجرد الوجود',
          'علّم أعراض الخطر للإبلاغ وافصل الملاحظة عن الاستنتاج',
        ],
        draft: true,
      },
    ],
  },
  'cardio-02': {
    extraSections: [
      {
        title: 'Assessment pearls: artefact, old tracings and the patient',
        titleAr: 'لآلئ التقييم: التشويش والتخطيطات القديمة والمريض',
        bodyEn: 'Every ECG interpretation starts away from the paper. Check the patient first: are they comfortable, in pain, breathless, pale or sweating, and does the pulse you feel match the rate on the monitor? A tracing that disagrees with the patient is often artefact from a loose electrode, dry skin, movement or shivering, so re-prepare the skin, replace electrodes and repeat rather than treating a squiggle. Confirm the leads are placed correctly, since swapped limb leads can imitate serious disease, and check the recording settings printed on the tracing before measuring intervals. Always hunt for a previous ECG, because a pattern that is new carries different weight from one the patient has carried for years, and note the symptoms and observations at the exact time of recording. Medicines and blood results belong in the picture too, especially potassium and drugs that affect rhythm or intervals. The disciplined habit is simple: patient, electrodes, settings, old tracing, then the systematic read. It prevents both false alarms and the quieter error of dismissing a real rhythm as noise.',
        bodyAr: 'كل تفسير لتخطيط القلب يبدأ بعيدًا عن الورق. تحقق من المريض أولًا: هل هو مرتاح أم متألم أم ضيق النفس أم شاحب أم متعرق، وهل يطابق النبض الذي تحسه المعدل على الشاشة؟ التخطيط الذي يختلف مع المريض غالبًا تشويش من قطب مرتخٍ أو جلد جاف أو حركة أو رعشة، لذا أعد تحضير الجلد واستبدل الأقطاب وكرر بدل علاج خط متعرج. وأكّد وضع الأقطاب بشكل صحيح، إذ إن تبديل أقطاب الأطراف قد يحاكي مرضًا خطيرًا، وتحقق من إعدادات التسجيل المطبوعة على التخطيط قبل قياس الفترات. وابحث دائمًا عن تخطيط سابق، لأن النمط الجديد يحمل وزنًا مختلفًا عن نمط يحمله المريض منذ سنوات، ولاحظ الأعراض والعلامات في وقت التسجيل بالضبط. والأدوية ونتائج الدم تنتمي إلى الصورة أيضًا، خصوصًا البوتاسيوم والأدوية المؤثرة في الإيقاع أو الفترات. العادة المنضبطة بسيطة: المريض، الأقطاب، الإعدادات، التخطيط القديم، ثم القراءة المنهجية. إنها تمنع الإنذارات الكاذبة والخطأ الأهدأ وهو رفض إيقاع حقيقي باعتباره ضوضاء.',
        keyPoints: [
          'Check the patient and felt pulse against the monitor before reading',
          'Loose electrodes, movement and swapped leads imitate serious rhythms',
          'Confirm lead placement and recording settings before measuring intervals',
          'Compare with an old ECG and record symptoms at the time of tracing',
        ],
        keyPointsAr: [
          'تحقق من المريض والنبض المحسوس مقابل الشاشة قبل القراءة',
          'الأقطاب المرتخية والحركة وتبديل الأقطاب تحاكي إيقاعات خطيرة',
          'أكّد وضع الأقطاب وإعدادات التسجيل قبل قياس الفترات',
          'قارن بتخطيط قديم وسجّل الأعراض وقت التخطيط',
        ],
        draft: true,
      },
      {
        title: 'Red flags, monitor alarms and documenting the strip',
        titleAr: 'علامات الخطر وإنذارات الشاشة وتوثيق الشريط',
        bodyEn: 'A rhythm becomes an emergency through the patient, not through its name. Chest pain, severe breathlessness, fainting or near-fainting, confusion, pale clammy skin or falling blood pressure alongside any abnormal rhythm means escalate immediately and stay with the patient while help comes. Treat monitor alarms as questions, not noise: look at the patient, check the electrodes, and only then silence and reset, because alarm fatigue grows exactly where alarms are dismissed unread. Keep electrodes fresh and leads tidy so the monitor can do its job, and know how to print or save a strip during symptoms, since a recording made while the patient feels the palpitation is worth more than a normal one afterwards. Document the time, the rhythm as you read it, rate, symptoms, observations, what you did, who you called and their advice, and file the tracing where the team will find it. Teach patients with palpitations to note what they were doing, how long it lasted and any associated dizziness or chest discomfort, and to seek urgent help for fainting, chest pain or severe breathlessness. Good documentation turns a fleeting rhythm into evidence the whole team can act on.',
        bodyAr: 'الإيقاع يصبح طارئًا عبر المريض لا عبر اسمه. ألم الصدر أو ضيق النفس الشديد أو الإغماء أو شبه الإغماء أو الارتباك أو الجلد الشاحب الرطب أو هبوط ضغط الدم بجانب أي إيقاع غير طبيعي يعني التصعيد فورًا والبقاء مع المريض حتى يصل العون. وعامل إنذارات الشاشة كأسئلة لا ضوضاء: انظر إلى المريض وتحقق من الأقطاب ثم فقط اسكت وأعد الضبط، لأن إرهاق الإنذارات ينمو بالضبط حيث تُرفض الإنذارات دون قراءة. وأبقِ الأقطاب جديدة والأسلاك مرتبة لتستطيع الشاشة أداء عملها، واعرف كيفية طباعة شريط أو حفظه أثناء الأعراض، إذ إن تسجيلًا أثناء شعور المريض بالخفقان أثمن من تسجيل طبيعي بعده. ووثّق الوقت والإيقاع كما قرأته والمعدل والأعراض والعلامات وما فعلته ومن اتصلت به ونصيحته، واحفظ التخطيط حيث يجده الفريق. وعلّم مرضى الخفقان تدوين ما كانوا يفعلونه ومدة النوبة وأي دوخة أو انزعاج صدري مصاحب، وطلب العون العاجل عند الإغماء أو ألم الصدر أو ضيق النفس الشديد. التوثيق الجيد يحوّل إيقاعًا عابرًا إلى دليل يستطيع الفريق كله التصرف بناء عليه.',
        keyPoints: [
          'Symptoms make the emergency: chest pain, breathlessness, fainting, confusion',
          'Answer alarms by checking patient and electrodes before silencing',
          'Capture a strip during symptoms; it outweighs a normal one afterwards',
          'Document time, rhythm, symptoms, actions, who was called and their advice',
        ],
        keyPointsAr: [
          'الأعراض تصنع الطارئ: ألم الصدر وضيق النفس والإغماء والارتباك',
          'أجب الإنذارات بفحص المريض والأقطاب قبل الإسكات',
          'التقط شريطًا أثناء الأعراض؛ إنه أثمن من شريط طبيعي بعدها',
          'وثّق الوقت والإيقاع والأعراض والإجراءات ومن اتُّصل به ونصيحته',
        ],
        draft: true,
      },
    ],
  },
  'anat-02': {
    extraSections: [
      {
        title: 'Assessment pearls: reading breathing at the bedside',
        titleAr: 'لآلئ التقييم: قراءة التنفس عند السرير',
        bodyEn: 'Breathing assessment begins before any device is touched. Watch from the foot of the bed: rate, rhythm, depth, symmetry of chest movement, use of neck and shoulder muscles, nasal flaring, pursed lips, and whether the patient can speak in full sentences or only in fragments. Listen for wheeze, crackles, stridor or a worrying quietness, and note cough character and any sputum amount, colour and blood. Look wider for the story around the lungs: finger clubbing, ankle swelling, chest shape and scars, inhalers at the bedside, and how far the patient can walk or wash before stopping. Ask about triggers, night symptoms, recent infections, smoking or vaping, occupational dusts, and what the patient fears about their breathing. Compare everything with how this patient usually is, because a person with chronic lung disease may live at values that would alarm in someone else, while a small change from their baseline may matter greatly. Record what you saw and heard in descriptive words, so the next assessment can show direction of travel rather than starting again from impression.',
        bodyAr: 'تقييم التنفس يبدأ قبل لمس أي جهاز. راقب من عند قدم السرير: المعدل والإيقاع والعمق وتماثل حركة الصدر واستخدام عضلات الرقبة والكتفين واتساع فتحتي الأنف وزم الشفتين وما إذا كان المريض يستطيع الكلام بجمل كاملة أو أجزاء فقط. واستمع بحثًا عن صفير أو خرخرة أو صرير أو هدوء مقلق، ولاحظ طبيعة السعال وأي بلغم من حيث الكمية واللون والدم. وانظر أوسع إلى القصة حول الرئتين: تعجر الأصابع، وتورم الكاحلين، وشكل الصدر وندوبه، والبخاخات عند السرير، وكم يستطيع المريض المشي أو الاغتسال قبل التوقف. واسأل عن المحفزات وأعراض الليل والعدوى الحديثة والتدخين أو التدخين الإلكتروني وغبار العمل وما يخافه المريض بشأن تنفسه. وقارن كل شيء بكيف يكون هذا المريض عادة، لأن مريض الرئة المزمن قد يعيش عند قيم تنذر في غيره، بينما تغيّر صغير عن خطه الأساسي قد يهم كثيرًا. وسجّل ما رأيته وسمعته بكلمات وصفية، ليُظهر التقييم التالي اتجاه السير بدل البدء من الانطباع مجددًا.',
        keyPoints: [
          'Watch rate, depth, symmetry, accessory muscles and speech before devices',
          'Listen for wheeze, crackles, stridor or worrying quietness; note sputum',
          'Look wider: clubbing, swelling, inhalers, exercise tolerance, triggers',
          'Judge change against the patient own baseline and record descriptively',
        ],
        keyPointsAr: [
          'راقب المعدل والعمق والتماثل والعضلات المساعدة والكلام قبل الأجهزة',
          'استمع للصفير والخرخرة والصرير أو الهدوء المقلق ولاحظ البلغم',
          'انظر أوسع: التعجر والتورم والبخاخات وتحمل الجهد والمحفزات',
          'احكم على التغيّر مقابل خط المريض الأساسي وسجّل بوصف دقيق',
        ],
        draft: true,
      },
      {
        title: 'Teaching breathing skills and when to seek help',
        titleAr: 'تعليم مهارات التنفس ومتى يطلب المساعدة',
        bodyEn: 'Understanding the respiratory system becomes useful when it changes daily behaviour. Teach inhaler technique by watching the patient use their own device, correcting gently, and asking them to show it back, because poor technique is common and invisible on a prescription chart. Explain the difference between reliever and preventer inhalers in plain words, and agree what the patient will do when symptoms worsen, following their personal action plan where one exists. Breathing control, pacing activity, sitting upright when breathless, and clearing secretions with effective coughing all help patients feel less at the mercy of their lungs. Offer smoking cessation support without judgement, explaining the benefit at any stage and signposting local services. Safety-net clearly: seek urgent help for breathlessness that reliever treatment does not ease, lips looking blue, difficulty speaking, chest pain, coughing blood, or unusual drowsiness. Document what was taught, the technique observed, written plans given and the patient understanding. A patient who can use their inhaler, pace their day and recognise danger early owns far more of their treatment than the chart alone suggests.',
        bodyAr: 'فهم الجهاز التنفسي يصبح مفيدًا عندما يغيّر السلوك اليومي. علّم تقنية البخاخ بمراقبة المريض يستخدم جهازه، والتصحيح بلطف، وطلب أن يُريك إياها، لأن التقنية الضعيفة شائعة وغير مرئية في سجل الوصفة. واشرح الفرق بين بخاخ الإسعاف وبخاخ الوقاية بكلمات بسيطة، واتفق على ما سيفعله المريض عند تفاقم الأعراض وفق خطة عمله الشخصية حيث توجد. والتحكم في التنفس وتنظيم النشاط والجلوس منتصبًا عند ضيق النفس وإخراج الإفرازات بسعال فعال، كلها تساعد المرضى على الشعور بأنهم أقل تحت رحمة رئتيهم. واعرض دعم الإقلاع عن التدخين دون حكم، موضحًا الفائدة في أي مرحلة ومشيرًا إلى الخدمات المحلية. واعطِ إرشادات أمان واضحة: طلب العون العاجل لضيق نفس لا يخففه علاج الإسعاف، أو شفاه تبدو زرقاء، أو صعوبة في الكلام، أو ألم صدر، أو سعال دم، أو نعاس غير معتاد. ووثّق ما عُلّم والتقنية الملاحظة والخطط المكتوبة المعطاة وفهم المريض. المريض الذي يستطيع استخدام بخاخه وتنظيم يومه والتعرف على الخطر مبكرًا يملك من علاجه أكثر بكثير مما يوحي به السجل وحده.',
        keyPoints: [
          'Watch inhaler technique with the patient own device and ask for show-back',
          'Explain reliever versus preventer and agree a worsening-symptoms plan',
          'Teach breathing control, pacing, upright positioning and effective coughing',
          'Safety-net: unrelieved breathlessness, blue lips, chest pain, blood, drowsiness',
        ],
        keyPointsAr: [
          'راقب تقنية البخاخ بجهاز المريض نفسه واطلب إعادة العرض',
          'اشرح الإسعاف مقابل الوقاية واتفق على خطة لتفاقم الأعراض',
          'علّم التحكم في التنفس والتنظيم والجلوس منتصبًا والسعال الفعال',
          'إرشادات أمان: ضيق نفس لا يخف وشفاه زرقاء وألم صدر ودم ونعاس',
        ],
        draft: true,
      },
    ],
  },
  'surg-02': {
    extraSections: [
      {
        title: 'Assessment pearls: the whole post-operative patient',
        titleAr: 'لآلئ التقييم: مريض ما بعد الجراحة كاملًا',
        bodyEn: 'Post-operative assessment fails when it watches only the wound. Work through the whole patient: airway and breathing, circulation and perfusion, consciousness and pain, temperature trend, urine output, nausea and bowel function, calf pain or swelling, chest sounds and cough, and the wound and drains together. Ask directly about pain at rest and on movement, because uncontrolled pain stops deep breathing, coughing and walking, and those three protect against chest infection and clots. Timing gives clues: problems in the first hours often relate to bleeding or anaesthesia effects, while fever, wound infection, chest infection and clots tend to declare themselves later, so judge each finding against the day of recovery. Compare drain volume and character with the previous shift, check dressings for fresh soaking, and ask whether the patient has passed urine and wind, eaten, sat out of bed and walked. Small stalls — urine falling, bowels silent, pain rising, patient reluctant to move — are early warnings, not inconveniences. Record trends and escalate the pattern, so intervention happens while the complication is still small.',
        bodyAr: 'تقييم ما بعد الجراحة يفشل عندما يراقب الجرح فقط. مرّ على المريض كاملًا: مجرى الهواء والتنفس، والدورة الدموية والتروية، والوعي والألم، واتجاه الحرارة، وإخراج البول، والغثيان ووظيفة الأمعاء، وألم الساق أو تورمها، وأصوات الصدر والسعال، والجرح والمصارف معًا. واسأل مباشرة عن الألم في الراحة وعند الحركة، لأن الألم غير المسيطر عليه يوقف التنفس العميق والسعال والمشي، وهذه الثلاثة تحمي من عدوى الصدر والجلطات. والتوقيت يعطي أدلة: مشكلات الساعات الأولى ترتبط غالبًا بالنزيف أو آثار التخدير، بينما الحمى وعدوى الجرح وعدوى الصدر والجلطات تميل إلى الظهور لاحقًا، فاحكم على كل نتيجة مقابل يوم التعافي. وقارن حجم المصرف وطبيعته بالوردية السابقة، وتحقق من الضمادات بحثًا عن بلل جديد، واسأل ما إذا كان المريض قد تبول وأخرج غازات وأكل وجلس خارج السرير ومشى. التوقفات الصغيرة — بول يتناقص، أمعاء صامتة، ألم يتصاعد، مريض متردد في الحركة — إنذارات مبكرة لا إزعاجات. وسجّل الاتجاهات وصعّد النمط، ليحدث التدخل بينما المضاعفة ما زالت صغيرة.',
        keyPoints: [
          'Assess the whole patient, not only the wound: ABC, pain, urine, bowels, calves, chest',
          'Uncontrolled pain stops breathing deeply, coughing and walking',
          'Judge findings against the day of recovery; timing points to likely causes',
          'Falling urine, silent bowels and rising pain are early warnings to escalate',
        ],
        keyPointsAr: [
          'قيّم المريض كاملًا لا الجرح فقط: الهواء والتنفس والدورة والألم والبول والأمعاء والساقين والصدر',
          'الألم غير المسيطر عليه يوقف التنفس العميق والسعال والمشي',
          'احكم على النتائج مقابل يوم التعافي؛ التوقيت يشير إلى الأسباب المحتملة',
          'تناقص البول وصمت الأمعاء وتصاعد الألم إنذارات مبكرة للتصعيد',
        ],
        draft: true,
      },
      {
        title: 'Discharge teaching: wound care at home and red flags',
        titleAr: 'تعليم الخروج: العناية بالجرح في المنزل وعلامات الخطر',
        bodyEn: 'Recovery continues at home, so discharge teaching is part of the operation. Show the patient and family how to wash hands before touching dressings, how the wound should look as it heals, how to keep it clean and dry as advised, and what to do if a dressing becomes soaked, loosened or falls off. Explain activity guidance in practical terms: walking little and often, breathing deeply and coughing with wound support, eating and drinking as advised, and which lifting or driving restrictions apply under local guidance. Cover pain relief at home, including taking it regularly enough to move and sleep, and watching for constipation. Safety-net with specific return symptoms: spreading redness, increasing pain, swelling, pus or bad smell from the wound, wound opening, fever or shivering, vomiting or inability to eat, calf pain or swelling, chest pain or breathlessness, or bleeding that soaks dressings. Give written instructions and a contact route, check understanding by asking the patient to explain the plan back, and document teaching, written material and follow-up arrangements. A confident patient at home notices problems earlier and reports them sooner.',
        bodyAr: 'التعافي يستمر في المنزل، لذا تعليم الخروج جزء من العملية. أرِ المريض والأسرة كيفية غسل اليدين قبل لمس الضمادات، وكيف يجب أن يبدو الجرح أثناء التئامه، وكيفية إبقائه نظيفًا وجافًا كما نُصح، وما يجب فعله إذا ابتلت ضمادة أو ارتخت أو سقطت. واشرح إرشادات النشاط بعبارات عملية: المشي قليلًا ومرارًا، والتنفس العميق والسعال مع دعم الجرح، والأكل والشرب كما نُصح، وقيود الرفع أو القيادة المطبقة وفق الإرشادات المحلية. واشرح تسكين الألم في المنزل، بما فيه تناوله بانتظام كافٍ للحركة والنوم، ومراقبة الإمساك. واعطِ إرشادات أمان بأعراض عودة محددة: احمرار منتشر، أو ألم متزايد، أو تورم، أو صديد أو رائحة كريهة من الجرح، أو انفتاح الجرح، أو حمى أو رعشة، أو قيء أو عجز عن الأكل، أو ألم ساق أو تورمها، أو ألم صدر أو ضيق نفس، أو نزيف يبلل الضمادات. واعطِ تعليمات مكتوبة وطريق اتصال، وتحقق من الفهم بأن تطلب من المريض شرح الخطة، ووثّق التعليم والمادة المكتوبة وترتيبات المتابعة. المريض الواثق في المنزل يلاحظ المشكلات مبكرًا ويبلّغ عنها أسرع.',
        keyPoints: [
          'Teach hand hygiene, expected wound appearance and dressing problems',
          'Practical activity: walk little and often, breathe deeply, support the wound to cough',
          'Cover home pain relief and constipation watching',
          'Safety-net specific return symptoms and document teaching and follow-up',
        ],
        keyPointsAr: [
          'علّم نظافة اليدين ومظهر الجرح المتوقع ومشكلات الضمادات',
          'نشاط عملي: مشي قليل ومتكرر وتنفس عميق ودعم الجرح للسعال',
          'اشرح تسكين الألم في المنزل ومراقبة الإمساك',
          'اعطِ أعراض عودة محددة ووثّق التعليم والمتابعة',
        ],
        draft: true,
      },
    ],
  },
  'icu-01': {
    extraSections: [
      {
        title: 'Assessment pearls inside the ABCDE sequence',
        titleAr: 'لآلئ التقييم داخل تسلسل ABCDE',
        bodyEn: 'ABCDE works because it forces order on chaos, but each letter still needs skilled observation. For airway, listen before you look: snoring, gurgling, stridor or silence each tell a different story, and a patient who speaks clearly is giving you airway information for free. For breathing, count the rate yourself, watch depth and symmetry, feel for tracheal position where trained, and listen across the chest rather than at one spot. For circulation, combine pulse character, skin colour and temperature, capillary refill, neck veins, urine output and any bleeding or drain losses, because pressure alone can look acceptable while perfusion fails. For disability, grade consciousness consistently, check pupils, glucose and pain or sedation level, and ask what is new compared with baseline. For exposure, examine fully but protect dignity and warmth, checking wounds, lines, drains, calves, pressure areas and rashes. Reassess from A after every intervention, since fixing one letter can disturb another. The sequence is a loop, not a staircase, and the nurse who keeps looping catches deterioration while it is still reversible.',
        bodyAr: 'يعمل ABCDE لأنه يفرض النظام على الفوضى، لكن كل حرف ما زال يحتاج ملاحظة ماهرة. لمجرى الهواء استمع قبل أن تنظر: الشخير أو الغرغرة أو الصرير أو الصمت كل منها يحكي قصة مختلفة، والمريض الذي يتكلم بوضوح يعطيك معلومات مجرى هواء مجانًا. وللتنفس عدّ المعدل بنفسك وراقب العمق والتماثل والمس موضع القصبة الهوائية حيث دُرّبت واستمع عبر الصدر لا في موضع واحد. وللدورة الدموية اجمع طبيعة النبض ولون الجلد وحرارته وامتلاء الشعيرات وأوردة الرقبة وإخراج البول وأي نزيف أو خسائر مصارف، لأن الضغط وحده قد يبدو مقبولًا بينما التروية تفشل. وللإعاقة قيّم الوعي باتساق وتحقق من الحدقتين والجلوكوز ومستوى الألم أو التهدئة واسأل ما الجديد مقارنة بالخط الأساسي. وللتعرض افحص كاملًا لكن احمِ الكرامة والدفء، متحققًا من الجروح والخطوط والمصارف والساقين ومناطق الضغط والطفح. وأعد التقييم من A بعد كل تدخل، إذ إن إصلاح حرف قد يزعج آخر. التسلسل حلقة لا درج، والممرض الذي يستمر في الحلقة يكتشف التدهور بينما ما زال قابلًا للعكس.',
        keyPoints: [
          'Airway: listen first; clear speech is free airway information',
          'Breathing and circulation need combined signs, never one number alone',
          'Disability: consciousness, pupils, glucose, pain and change from baseline',
          'Expose fully with dignity, then loop back to A after every intervention',
        ],
        keyPointsAr: [
          'مجرى الهواء: استمع أولًا؛ الكلام الواضح معلومات مجانية عن مجرى الهواء',
          'التنفس والدورة يحتاجان علامات مجمعة لا رقمًا واحدًا أبدًا',
          'الإعاقة: الوعي والحدقتان والجلوكوز والألم والتغيّر عن الخط الأساسي',
          'اكشف كاملًا بكرامة ثم عد إلى A بعد كل تدخل',
        ],
        draft: true,
      },
      {
        title: 'Handover, family communication and the written record',
        titleAr: 'التسليم والتواصل مع الأسرة والسجل المكتوب',
        bodyEn: 'In critical care, assessment that is not communicated does not protect the patient. Hand over in the same ABCDE order you assessed, leading with what has changed, what you have done, how the patient responded, and what you are worried about next. Use a structured format such as SBAR so the listener receives situation, background, assessment and recommendation without hunting for the point. Name your concern plainly and state the response you are asking for, rather than hoping the listener infers urgency. Keep family informed with honest, jargon-free updates: what the monitors and lines are for, what improvement would look like, and that plans can change quickly. Invite their knowledge of the patient usual self, which often anchors disability assessment. Document observations with times, interventions and responses, escalation calls with names and advice, and family discussions. A record that shows trend, action and response lets any clinician reconstruct the night accurately. Communication is not the paperwork after critical care; it is one of its life-support systems.',
        bodyAr: 'في العناية الحرجة، التقييم غير المُبلَّغ لا يحمي المريض. سلّم بنفس ترتيب ABCDE الذي قيّمت به، بادئًا بما تغيّر وما فعلته وكيف استجاب المريض وما تقلق بشأنه تاليًا. واستخدم صيغة منظمة مثل SBAR ليتلقى المستمع الوضع والخلفية والتقييم والتوصية دون بحث عن النقطة. وسمِّ قلقك بوضوح واذكر الاستجابة التي تطلبها، بدل الأمل أن يستنتج المستمع الخطورة. وأبقِ الأسرة على اطلاع بتحديثات صادقة خالية من المصطلحات: ما الغرض من الشاشات والخطوط، وكيف يبدو التحسن، وأن الخطط قد تتغير بسرعة. وادعُ معرفتهم بذات المريض المعتادة، التي ترسّخ غالبًا تقييم الإعاقة. ووثّق العلامات بالأوقات والتدخلات والاستجابات ومكالمات التصعيد بالأسماء والنصائح ومناقشات الأسرة. السجل الذي يُظهر الاتجاه والإجراء والاستجابة يتيح لأي طبيب أو ممرض إعادة بناء الليلة بدقة. التواصل ليس الأوراق بعد العناية الحرجة؛ إنه أحد أنظمة دعم حياتها.',
        keyPoints: [
          'Hand over in ABCDE order: change, action, response, next worry',
          'Use SBAR and state plainly the response you are asking for',
          'Update family without jargon and invite their knowledge of the patient',
          'Document times, interventions, responses, escalation names and advice',
        ],
        keyPointsAr: [
          'سلّم بترتيب ABCDE: التغيّر والإجراء والاستجابة والقلق التالي',
          'استخدم SBAR واذكر بوضوح الاستجابة التي تطلبها',
          'حدّث الأسرة دون مصطلحات وادعُ معرفتهم بالمريض',
          'وثّق الأوقات والتدخلات والاستجابات وأسماء التصعيد والنصائح',
        ],
        draft: true,
      },
    ],
  },
  'crit-01': {
    extraSections: [
      {
        title: 'Assessment pearls: telling shock types apart at the bedside',
        titleAr: 'لآلئ التقييم: التمييز بين أنواع الصدمة عند السرير',
        bodyEn: 'Shock types separate at the bedside through pattern recognition, not through any single sign. Combine skin temperature and colour, pulse character, neck veins, lung sounds, consciousness, urine output and the story of what happened. Cold clammy skin with flat neck veins and a history of fluid or blood loss points one way; cold clammy skin with raised neck veins, crackles and chest pain points towards pump failure; warm flushed skin early with fever or an allergic trigger warns of distributive shock and must never reassure; distended neck veins with clear lungs and severe breathlessness raise obstruction. Ask about bleeding, vomiting, diarrhoea, fever, chest pain, allergens, recent procedures and medicines, and examine wounds, drains, abdomen and legs for hidden loss or swelling. Reassess frequently and compare with the previous set, because shock is a moving process and the direction matters as much as the values. Describe the pattern when you escalate — skin, veins, lungs, mind, urine and trend — so the responding team arrives already thinking about cause, not only about numbers.',
        bodyAr: 'أنواع الصدمة تتمايز عند السرير عبر التعرف على النمط لا عبر أي علامة منفردة. اجمع حرارة الجلد ولونه وطبيعة النبض وأوردة الرقبة وأصوات الرئة والوعي وإخراج البول وقصة ما حدث. الجلد البارد الرطب مع أوردة رقبة مسطحة وتاريخ فقد سوائل أو دم يشير إلى اتجاه؛ والجلد البارد الرطب مع أوردة رقبة مرتفعة وخرخرة وألم صدر يشير نحو فشل المضخة؛ والجلد الدافئ المتورد مبكرًا مع حمى أو محفز حساسية يحذر من صدمة توزيعية ويجب ألا يطمئن أبدًا؛ وأوردة الرقبة المنتفخة مع رئتين صافيتين وضيق نفس شديد تثير الانسداد. واسأل عن النزيف والقيء والإسهال والحمى وألم الصدر ومسببات الحساسية والإجراءات الحديثة والأدوية، وافحص الجروح والمصارف والبطن والساقين بحثًا عن فقد خفي أو تورم. وأعد التقييم مرارًا وقارن بالمجموعة السابقة، لأن الصدمة عملية متحركة والاتجاه يهم بقدر القيم. وصِف النمط عند التصعيد — الجلد والأوردة والرئتين والعقل والبول والاتجاه — ليصل الفريق المستجيب مفكرًا في السبب لا في الأرقام فقط.',
        keyPoints: [
          'Combine skin, pulse, neck veins, lungs, mind, urine and story',
          'Cold with flat veins suggests loss; cold with raised veins and crackles suggests pump failure',
          'Warm flushed skin early in sepsis or anaphylaxis must never reassure',
          'Escalate the pattern and trend, not only the numbers',
        ],
        keyPointsAr: [
          'اجمع الجلد والنبض وأوردة الرقبة والرئتين والعقل والبول والقصة',
          'البارد مع أوردة مسطحة يوحي بالفقد؛ والبارد مع أوردة مرتفعة وخرخرة يوحي بفشل المضخة',
          'الجلد الدافئ المتورد مبكرًا في الإنتان أو الحساسية يجب ألا يطمئن أبدًا',
          'صعّد النمط والاتجاه لا الأرقام فقط',
        ],
        draft: true,
      },
      {
        title: 'Complications of delay and documenting the response',
        titleAr: 'مضاعفات التأخير وتوثيق الاستجابة',
        bodyEn: 'Shock injures by starving tissues, and the organs declare the debt in order of sensitivity: brain first as confusion and agitation, kidneys as falling urine, gut as pain and ileus, heart and lungs as worsening breathlessness and rhythm disturbance. Every period of poor perfusion deepens injury, which is why recognition and escalation cannot wait for dramatic blood pressure falls; pressure is defended by compensation until late. After first response begins, reassess the endpoints that show perfusion returning: clearer mind, warmer skin with faster refill, stronger pulse, easier breathing and urine flowing again, alongside the observation trend. Watch also for harm from treatment itself, such as breathlessness worsening as fluids are given, and report it promptly rather than assuming more of the same is always better. Document times of recognition, escalation, interventions as prescribed, patient response and who advised what. Teach recovering patients and families, in plain words, which symptoms should prompt urgent return after discharge. The record of a shock episode should let a stranger see how quickly the pattern was recognised and how the patient answered each step.',
        bodyAr: 'الصدمة تؤذي بتجويع الأنسجة، والأعضاء تعلن الدين بترتيب الحساسية: الدماغ أولًا كارتباك وهياج، والكليتان كتناقص بول، والأمعاء كألم وانسداد وظيفي، والقلب والرئتان كضيق نفس متفاقم واضطراب إيقاع. كل فترة تروية ضعيفة تعمّق الإصابة، ولهذا لا يمكن للتعرف والتصعيد انتظار هبوط درامي في ضغط الدم؛ الضغط يدافع عنه التعويض حتى وقت متأخر. وبعد بدء الاستجابة الأولى أعد تقييم النقاط التي تُظهر عودة التروية: عقل أوضح، وجلد أدفأ بامتلاء أسرع، ونبض أقوى، وتنفس أسهل، وبول يتدفق مجددًا، بجانب اتجاه العلامات. وراقب أيضًا ضرر العلاج نفسه، كتفاقم ضيق النفس أثناء إعطاء السوائل، وبلّغ عنه فورًا بدل افتراض أن المزيد من الشيء نفسه أفضل دائمًا. ووثّق أوقات التعرف والتصعيد والتدخلات كما وُصفت واستجابة المريض ومن نصح بماذا. وعلّم المرضى المتعافين والأسر بكلمات بسيطة أي الأعراض تستدعي العودة العاجلة بعد الخروج. سجل نوبة الصدمة يجب أن يتيح لغريب رؤية مدى سرعة التعرف على النمط وكيف أجاب المريض كل خطوة.',
        keyPoints: [
          'Organs declare perfusion debt: brain, kidneys, gut, heart and lungs',
          'Blood pressure is defended until late; do not wait for it to fall',
          'Reassess perfusion endpoints: mind, skin, pulse, breathing, urine',
          'Document recognition, escalation, interventions, response and advice with times',
        ],
        keyPointsAr: [
          'الأعضاء تعلن دين التروية: الدماغ والكليتان والأمعاء والقلب والرئتان',
          'ضغط الدم يُدافع عنه حتى وقت متأخر؛ لا تنتظر هبوطه',
          'أعد تقييم نقاط التروية: العقل والجلد والنبض والتنفس والبول',
          'وثّق التعرف والتصعيد والتدخلات والاستجابة والنصيحة بالأوقات',
        ],
        draft: true,
      },
    ],
  },
  'cardio-03': {
    extraSections: [
      {
        title: 'Assessment pearls: pain history and fluid balance',
        titleAr: 'لآلئ التقييم: تاريخ الألم وتوازن السوائل',
        bodyEn: 'Chest pain assessment is a history taken at speed. Ask where the pain is, where it travels, what it feels like, when it began, what brought it on, what eases or worsens it, how severe it feels, and what travels with it — sweating, nausea, breathlessness, palpitations or a sense of doom. Ask about previous similar episodes, known heart disease, risk factors, allergies and medicines, including anything already taken for the pain. Never let a calm appearance or pain that has eased cancel urgency, since cardiac pain can fade and return. For heart failure, the daily nursing picture is fluid: breathlessness lying flat and at night, ankle and sacral swelling, neck veins, lung sounds, weight trend, intake and urine output charted accurately, and how far the patient can walk or wash compared with yesterday. Weigh under consistent conditions and report sudden change promptly. Together, a sharp pain history and an honest fluid balance give the team the two stories this lesson holds, and both depend on nursing observation more than on any single test.',
        bodyAr: 'تقييم ألم الصدر تاريخ يؤخذ بسرعة. اسأل أين الألم، وأين يسافر، وكيف يُحس، ومتى بدأ، وما جلبه، وما يخففه أو يفاقمه، ومدى شدته، وما يسافر معه — تعرق أو غثيان أو ضيق نفس أو خفقان أو إحساس بالهلاك. واسأل عن نوبات مشابهة سابقة ومرض قلب معروف وعوامل خطر وحساسية وأدوية، بما فيها أي شيء أُخذ للألم بالفعل. ولا تدع مظهرًا هادئًا أو ألمًا خف يلغي الخطورة أبدًا، إذ قد يتلاشى ألم القلب ويعود. ولقصور القلب، الصورة التمريضية اليومية هي السوائل: ضيق النفس عند الاستلقاء وليلًا، وتورم الكاحلين والعجز، وأوردة الرقبة، وأصوات الرئة، واتجاه الوزن، والمدخول وإخراج البول المسجلان بدقة، وكم يستطيع المريض المشي أو الاغتسال مقارنة بالأمس. وزِن في ظروف متسقة وبلّغ عن التغيّر المفاجئ فورًا. معًا، تاريخ ألم حاد وتوازن سوائل صادق يعطيان الفريق القصتين اللتين يحملهما هذا الدرس، وكلتاهما تعتمد على الملاحظة التمريضية أكثر من أي فحص منفرد.',
        keyPoints: [
          'Pain history: site, radiation, character, onset, triggers, severity, companions',
          'Eased pain or a calm appearance never cancels cardiac urgency',
          'Heart failure nursing picture is fluid: weight trend, balance, swelling, breathlessness',
          'Weigh under consistent conditions and report sudden change promptly',
        ],
        keyPointsAr: [
          'تاريخ الألم: الموضع والانتشار والطبيعة والبداية والمحفزات والشدة والمصاحبات',
          'خفوت الألم أو المظهر الهادئ لا يلغي خطورة القلب أبدًا',
          'صورة قصور القلب التمريضية هي السوائل: اتجاه الوزن والتوازن والتورم وضيق النفس',
          'زِن في ظروف متسقة وبلّغ عن التغيّر المفاجئ فورًا',
        ],
        draft: true,
      },
      {
        title: 'Patient teaching: action plans for pain and fluid',
        titleAr: 'تعليم المريض: خطط عمل للألم والسوائل',
        bodyEn: 'Patients who know their action plan act earlier, and earlier is safer. Teach anyone at cardiac risk to stop activity, sit down and call emergency services immediately for chest pain or pressure that is severe, spreading, or accompanied by sweating, nausea or breathlessness, rather than driving themselves or waiting to see. Explain any prescribed emergency medicine exactly as directed by the prescriber and local guidance, and check understanding by asking the patient to explain the plan back. For heart failure, teach daily weights under the same conditions, recording them, and reporting sudden gain, increasing breathlessness, needing more pillows, waking gasping, or rapidly increasing swelling. Cover medicines adherence in practical terms, what to do about a missed dose according to advice given, and following the individual fluid and salt guidance in the care plan rather than generic rules. Encourage activity as advised and smoking cessation support without judgement. Document teaching, written plans given, family involvement and understanding checked. A rehearsed plan, shared with family, turns frightening symptoms into known steps.',
        bodyAr: 'المرضى الذين يعرفون خطة عملهم يتصرفون مبكرًا، والمبكر أكثر أمانًا. علّم أي شخص معرض لخطر القلب أن يوقف النشاط ويجلس ويتصل بخدمات الطوارئ فورًا لألم أو ضغط صدر شديد أو منتشر أو مصاحب بتعرق أو غثيان أو ضيق نفس، بدل القيادة بنفسه أو الانتظار للمراقبة. واشرح أي دواء طوارئ موصوف بالضبط كما وجه الواصف والإرشادات المحلية، وتحقق من الفهم بأن تطلب من المريض شرح الخطة. ولقصور القلب علّم الوزن اليومي في الظروف نفسها وتسجيله والإبلاغ عن زيادة مفاجئة أو ضيق نفس متزايد أو الحاجة إلى وسائد أكثر أو الاستيقاظ لاهثًا أو تورم يزداد بسرعة. واشرح الالتزام بالأدوية بعبارات عملية، وما يجب فعله بشأن جرعة فائتة وفق المشورة المعطاة، واتباع إرشادات السوائل والملح الفردية في خطة الرعاية بدل قواعد عامة. وشجع النشاط كما نُصح ودعم الإقلاع عن التدخين دون حكم. ووثّق التعليم والخطط المكتوبة المعطاة ومشاركة الأسرة والفهم المتحقق منه. الخطة المتمرن عليها والمشتركة مع الأسرة تحوّل الأعراض المخيفة إلى خطوات معروفة.',
        keyPoints: [
          'Chest pain plan: stop, sit, call emergency services; never drive yourself',
          'Explain prescribed emergency medicine exactly as directed; check understanding',
          'Heart failure: daily weights, record, report sudden gain or worsening breathlessness',
          'Follow individual fluid and salt guidance; document teaching and family involvement',
        ],
        keyPointsAr: [
          'خطة ألم الصدر: توقف واجلس واتصل بالطوارئ؛ لا تقد بنفسك أبدًا',
          'اشرح دواء الطوارئ الموصوف بالضبط كما وُجه وتحقق من الفهم',
          'قصور القلب: وزن يومي وتسجيل وإبلاغ عن زيادة مفاجئة أو ضيق نفس متفاقم',
          'اتبع إرشادات السوائل والملح الفردية ووثّق التعليم ومشاركة الأسرة',
        ],
        draft: true,
      },
    ],
  },
  'found-02': {
    extraSections: [
      {
        title: 'Assessment pearls: context makes the numbers honest',
        titleAr: 'لآلئ التقييم: السياق يجعل الأرقام صادقة',
        bodyEn: 'Vital signs are measurements of a person in a moment, and context decides what they mean. Note what the patient was doing just before — walking, eating, in pain, anxious, recently given medicines that affect pulse or pressure — and allow rest where the situation permits before judging a borderline value. Choose the right site and method: an appropriate cuff size, a thermometer site used consistently, a pulse counted for a full minute when irregular, respirations counted without announcing it so the patient does not alter their breathing. Know the patient own baseline and factors such as age, fitness, pregnancy, chronic disease and regular medicines, because a value ordinary for one person may be a change for another. Treat pain assessment as part of the set, since pain drives pulse, pressure and breathing and its relief changes all three. When a value surprises you, repeat it with careful technique and assess the patient, not only the device. Record method and context beside the numbers, so the next clinician can tell a true change from a changed measurement.',
        bodyAr: 'العلامات الحيوية قياسات لشخص في لحظة، والسياق يقرر معناها. لاحظ ما كان المريض يفعله قبلها مباشرة — المشي أو الأكل أو الألم أو القلق أو أدوية أُعطيت حديثًا تؤثر في النبض أو الضغط — واسمح بالراحة حيث يسمح الوضع قبل الحكم على قيمة حدودية. واختر الموضع والطريقة الصحيحين: مقاس كم مناسب، وموضع مقياس حرارة يُستخدم باتساق، ونبض يُعد دقيقة كاملة عند عدم الانتظام، وتنفس يُعد دون إعلان حتى لا يغيّر المريض تنفسه. واعرف خط المريض الأساسي وعوامل مثل العمر واللياقة والحمل والمرض المزمن والأدوية المنتظمة، لأن قيمة عادية لشخص قد تكون تغيّرًا لآخر. وعامل تقييم الألم كجزء من المجموعة، إذ يقود الألم النبض والضغط والتنفس وتخفيفه يغيّر الثلاثة. وعندما تفاجئك قيمة كررها بتقنية حذرة وقيّم المريض لا الجهاز فقط. وسجّل الطريقة والسياق بجانب الأرقام، ليستطيع الطبيب أو الممرض التالي تمييز تغيّر حقيقي من قياس متغيّر.',
        keyPoints: [
          'Note activity, pain, anxiety and recent medicines beside the numbers',
          'Right cuff, consistent thermometer site, full-minute counts when irregular',
          'Judge values against the patient own baseline and personal factors',
          'Repeat surprising values with careful technique and assess the patient',
        ],
        keyPointsAr: [
          'لاحظ النشاط والألم والقلق والأدوية الحديثة بجانب الأرقام',
          'كم صحيح وموضع حرارة متسق وعد دقيقة كاملة عند عدم الانتظام',
          'احكم على القيم مقابل خط المريض الأساسي وعوامله الشخصية',
          'كرر القيم المفاجئة بتقنية حذرة وقيّم المريض',
        ],
        draft: true,
      },
      {
        title: 'Charting trends, escalating early and teaching at home',
        titleAr: 'رسم الاتجاهات والتصعيد المبكر والتعليم في المنزل',
        bodyEn: 'A single set of vital signs is a photograph; the chart is the film. Plot or record values so direction is visible, compare each set with previous ones, and look for the compensating pattern — pulse and respirations climbing while pressure drifts down, temperature rising with new confusion, oxygen need creeping up — even before any value crosses a red-flag line. Escalate the trend with a structured handover, state what has changed and over what period, and document who was informed, their advice and the repeat observations that follow. Never chart a value you did not measure, and never copy forward; the record must be a truthful account, because teams act on it at speed. For patients measuring at home, teach correct technique with their own device, resting before measuring, recording date, time and symptoms, bringing the record to appointments, and which symptoms or repeated unusual readings should prompt contact under their care plan. Document teaching and understanding. Numbers measured well, charted honestly and read as a story are among the earliest warnings nursing owns.',
        bodyAr: 'مجموعة واحدة من العلامات الحيوية صورة؛ والسجل هو الفيلم. ارسم أو سجّل القيم ليظهر الاتجاه، وقارن كل مجموعة بالسابقة، وابحث عن نمط التعويض — نبض وتنفس يتصاعدان بينما الضغط ينحرف هبوطًا، أو حرارة ترتفع مع ارتباك جديد، أو حاجة أكسجين تزحف صعودًا — حتى قبل عبور أي قيمة خط خطر. وصعّد الاتجاه بتسليم منظّم، واذكر ما تغيّر وعبر أي فترة، ووثّق من أُبلغ ونصيحته والعلامات المكررة التي تلي. ولا تسجّل أبدًا قيمة لم تقسها، ولا تنسخ إلى الأمام أبدًا؛ يجب أن يكون السجل رواية صادقة، لأن الفرق تتصرف بناء عليه بسرعة. وللمرضى الذين يقيسون في المنزل علّم التقنية الصحيحة بجهازهم، والراحة قبل القياس، وتسجيل التاريخ والوقت والأعراض، وإحضار السجل إلى المواعيد، وأي أعراض أو قراءات غير معتادة متكررة تستدعي الاتصال وفق خطة رعايتهم. ووثّق التعليم والفهم. الأرقام المقاسة جيدًا والمسجلة بصدق والمقروءة كقصة من أبكر الإنذارات التي يملكها التمريض.',
        keyPoints: [
          'Read the chart as a film: direction and compensating patterns matter',
          'Escalate trends before values cross red-flag lines; document advice given',
          'Never chart unmeasured values or copy forward; the record must be truthful',
          'Teach home measurement technique, recording and when to contact',
        ],
        keyPointsAr: [
          'اقرأ السجل كفيلم: الاتجاه وأنماط التعويض تهم',
          'صعّد الاتجاهات قبل عبور القيم خطوط الخطر ووثّق النصيحة المعطاة',
          'لا تسجّل قيمًا غير مقاسة ولا تنسخ إلى الأمام؛ السجل يجب أن يكون صادقًا',
          'علّم تقنية القياس المنزلي والتسجيل ومتى يتصل',
        ],
        draft: true,
      },
    ],
  },
  'onc-02': {
    extraSections: [
      {
        title: 'Assessment pearls: total pain and the full symptom review',
        titleAr: 'لآلئ التقييم: الألم الكلي ومراجعة الأعراض الكاملة',
        bodyEn: 'Palliative assessment starts from the idea of total pain: physical symptoms woven together with fear, low mood, family strain, money worries and spiritual distress, each amplifying the others. Ask open questions about what troubles the patient most today, what a good day looks like, and what they fear, then review symptoms systematically — pain site, character and pattern, nausea, appetite and weight, bowel and bladder habit, breathlessness, cough, mouth soreness, sleep, fatigue and anxiety. Examine gently where it adds information: mouth, abdomen, skin and pressure areas, swelling, and signs of infection or bleeding that may be reversible causes of distress. Review medicines for burden as well as benefit, since tablets that no longer serve the patient goals add side effects without gain, and raise deprescribing questions with the team. Include family carers in assessment where the patient wishes, asking how they are coping and what they need. Record symptoms with severity and effect on life, not only presence, so response to treatment can be judged honestly at the next visit.',
        bodyAr: 'التقييم التلطيفي يبدأ من فكرة الألم الكلي: أعراض جسدية منسوجة مع الخوف والمزاج المنخفض وإجهاد الأسرة وهموم المال والضيق الروحي، كل منها يضخّم الآخر. اسأل أسئلة مفتوحة عما يزعج المريض أكثر اليوم، وكيف يبدو اليوم الجيد، وما يخافه، ثم راجع الأعراض منهجيًا — موضع الألم وطبيعته ونمطه، والغثيان والشهية والوزن، وعادة الأمعاء والمثانة، وضيق النفس، والسعال، وألم الفم، والنوم، والإرهاق، والقلق. وافحص بلطف حيث يضيف معلومات: الفم والبطن والجلد ومناطق الضغط والتورم وعلامات عدوى أو نزيف قد تكون أسباب ضيق قابلة للعكس. وراجع الأدوية من حيث العبء والفائدة معًا، إذ إن أقراصًا لم تعد تخدم أهداف المريض تضيف آثارًا جانبية دون مكسب، واطرح أسئلة إيقاف الأدوية مع الفريق. وأشرك مقدمي الرعاية الأسريين في التقييم حيث يرغب المريض، سائلًا كيف يتدبرون وما يحتاجونه. وسجّل الأعراض بالشدة والأثر في الحياة لا بالوجود فقط، ليُحكم على الاستجابة للعلاج بصدق في الزيارة التالية.',
        keyPoints: [
          'Total pain: physical, emotional, social and spiritual distress amplify each other',
          'Ask what troubles most, what a good day looks like, and what is feared',
          'Review symptoms systematically and examine gently for reversible causes',
          'Record severity and effect on life so treatment response can be judged',
        ],
        keyPointsAr: [
          'الألم الكلي: الضيق الجسدي والعاطفي والاجتماعي والروحي يضخّم بعضه بعضًا',
          'اسأل ما يزعج أكثر وكيف يبدو اليوم الجيد وما المخوف منه',
          'راجع الأعراض منهجيًا وافحص بلطف بحثًا عن أسباب قابلة للعكس',
          'سجّل الشدة والأثر في الحياة ليُحكم على استجابة العلاج',
        ],
        draft: true,
      },
      {
        title: 'Teaching families: comfort measures and what to expect',
        titleAr: 'تعليم الأسر: إجراءات الراحة وما يمكن توقعه',
        bodyEn: 'Families provide most palliative care, and teaching turns helpless watching into useful presence. Show simple comfort measures: regular mouth care, small frequent sips or ice chips where swallowing is safe, repositioning for breathlessness with pillows and a hand-held fan moving air across the face, keeping the room calm and uncluttered, and gentle skin care with pressure relief. Explain medicines in plain words, including regular and breakthrough pain relief as prescribed, laxatives alongside opioids, and who to call when symptoms escape control, day or night. Prepare the family honestly for changes that may come — increasing sleep, reduced appetite and thirst, cooler hands and feet, irregular breathing patterns — explaining which changes are expected and which should still prompt a call, such as uncontrolled pain, agitation, bleeding or severe breathlessness. Ask about cultural, spiritual and personal wishes and document them where the whole team will honour them. After death, signpost bereavement support according to local services. Document teaching, wishes, plans and contact routes, and revisit them as illness changes. Prepared families remember presence, not panic.',
        bodyAr: 'الأسر تقدم معظم الرعاية التلطيفية، والتعليم يحوّل المشاهدة العاجزة إلى حضور مفيد. أرِ إجراءات راحة بسيطة: عناية منتظمة بالفم، ورشفات صغيرة متكررة أو قطع ثلج حيث البلع آمن، وإعادة وضعية لضيق النفس بالوسائد ومروحة يدوية تحرك الهواء عبر الوجه، وإبقاء الغرفة هادئة وغير مزدحمة، وعناية لطيفة بالجلد مع تخفيف الضغط. واشرح الأدوية بكلمات بسيطة، بما فيها تسكين الألم المنتظم والإسعافي كما وُصف، والملينات بجانب الأفيونات، ومن يتصل به عندما تفلت الأعراض من السيطرة ليلًا أو نهارًا. وحضّر الأسرة بصدق لتغيّرات قد تأتي — نوم متزايد، وشهية وعطش متناقصان، ويدان وقدمان أبرد، وأنماط تنفس غير منتظمة — موضحًا أي التغيّرات متوقعة وأيها ما زال يستدعي الاتصال، كألم غير مسيطر عليه أو هياج أو نزيف أو ضيق نفس شديد. واسأل عن الرغبات الثقافية والروحية والشخصية ووثّقها حيث يكرمها الفريق كله. وبعد الوفاة أشر إلى دعم الحداد وفق الخدمات المحلية. ووثّق التعليم والرغبات والخطط وطرق الاتصال وأعد زيارتها مع تغيّر المرض. الأسر المحضّرة تتذكر الحضور لا الذعر.',
        keyPoints: [
          'Teach mouth care, sips, positioning, fan for breathlessness and skin care',
          'Explain regular and breakthrough relief, laxatives and who to call day or night',
          'Prepare families honestly for expected changes and which still need a call',
          'Document cultural, spiritual and personal wishes where the team will honour them',
        ],
        keyPointsAr: [
          'علّم العناية بالفم والرشفات والوضعية والمروحة لضيق النفس والعناية بالجلد',
          'اشرح التسكين المنتظم والإسعافي والملينات ومن يتصل به ليلًا أو نهارًا',
          'حضّر الأسر بصدق للتغيّرات المتوقعة وأيها ما زال يحتاج اتصالًا',
          'وثّق الرغبات الثقافية والروحية والشخصية حيث يكرمها الفريق',
        ],
        draft: true,
      },
    ],
  },
};
