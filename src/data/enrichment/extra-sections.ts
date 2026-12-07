// Phase 13 completeness: one additional section for each specialty lesson
// that still had only three sections after enrichment, bringing each to four.
// Study material awaiting human clinical review — every section is draft.
// No drug doses, statistics or thresholds beyond the lessons themselves.
import type { EnrichmentMap } from './types';

export const EXTRA_SECTIONS: EnrichmentMap = {
  'ob-01': {
    extraSections: [
      {
        title: 'Watching progress and handing over clearly',
        titleAr: 'متابعة التقدم والتسليم بوضوح',
        bodyEn: 'Labour care is a continuous watch, and the value of that watch lies in noticing change over time rather than in any single observation. A contraction pattern that strengthens, pain that the woman is coping with less well, a bladder that has not been emptied, falling fluid intake, rising temperature or a change in the baby heart rate each mean little alone but together they tell the story of how labour is progressing. Record observations as you make them, in the order and at the times your local chart requires, so that the next midwife or nurse can see the trend at a glance instead of reconstructing it from memory. When you hand over, lead with the stage of labour and how long the woman has been in it, then the pattern of contractions, the latest maternal observations, the baby heart rate and movements, pain relief used and how it is working, fluids taken, urine passed, and anything that worries you. Name your worry plainly rather than hinting at it, and say what you have already done and what response you are asking for. Escalate early when warning signs appear: heavy bleeding, severe headache or visual change, fever, or a sudden fall in the baby heart rate. A calm, structured handover protects the woman twice over, because nothing important is lost between shifts and help arrives while there is still time to use it well.',
        bodyAr: 'رعاية المخاض مراقبة مستمرة، وقيمة هذه المراقبة في ملاحظة التغيّر عبر الزمن لا في ملاحظة واحدة منفردة. نمط انقباضات يقوى، وألم تتحمله المرأة بصعوبة متزايدة، ومثانة لم تُفرَّغ، وتراجع في شرب السوائل، وارتفاع في الحرارة، أو تغيّر في نبض قلب الجنين، كل منها وحده قليل الدلالة، لكنها معًا تحكي قصة تقدّم المخاض. سجّل الملاحظات وقت حدوثها وبالترتيب والأوقات التي يتطلبها سجلّك المحلي، حتى يرى من يستلم منك الاتجاه بنظرة واحدة بدل إعادة بنائه من الذاكرة. وعند التسليم ابدأ بمرحلة المخاض ومدة بقاء المرأة فيها، ثم نمط الانقباضات، وآخر علامات الأم، ونبض الجنين وحركاته، وتسكين الألم المستخدم ومدى نجاحه، والسوائل المتناولة، والبول المُخرَج، وأي شيء يقلقك. سمِّ قلقك بوضوح بدل التلميح إليه، وقل ما فعلته بالفعل وما الاستجابة التي تطلبها. وصعّد مبكرًا عند ظهور علامات الخطر: نزيف غزير، أو صداع شديد أو تغيّر في النظر، أو حمى، أو هبوط مفاجئ في نبض الجنين. التسليم الهادئ المنظّم يحمي المرأة مرتين، إذ لا يضيع شيء مهم بين الورديات ويصل العون بينما ما زال هناك وقت لاستخدامه جيدًا.',
        keyPoints: [
          'Trends over time matter more than any single observation in labour',
          'Record observations as you make them so the next clinician sees the trend',
          'Hand over stage, contractions, mother and baby observations, pain relief and your worry',
          'Escalate early for heavy bleeding, headache with visual change, fever or a falling fetal heart rate',
        ],
        keyPointsAr: [
          'الاتجاهات عبر الزمن أهم من أي ملاحظة منفردة في المخاض',
          'سجّل الملاحظات وقت حدوثها ليرى من بعدك الاتجاه',
          'سلّم المرحلة والانقباضات وعلامات الأم والجنين وتسكين الألم وقلقك',
          'صعّد مبكرًا عند النزيف الغزير أو الصداع مع تغيّر النظر أو الحمى أو هبوط نبض الجنين',
        ],
        draft: true,
      },
    ],
  },
  'ob-02': {
    extraSections: [
      {
        title: 'After the bleeding slows: watching for its return',
        titleAr: 'بعد تباطؤ النزيف: مراقبة عودته',
        bodyEn: 'The minutes after bleeding slows are not the end of a postpartum haemorrhage; they are a second watch that must be kept with the same discipline as the first. A uterus that contracted under massage can relax again, a clot can hide continuing loss, and a mother who looked stable can become pale, restless and tachycardic as the true volume lost declares itself. Keep checking the tone of the uterus, the amount and character of the loss, the pulse and blood pressure, the colour and warmth of the skin, and how the mother feels and responds, at the frequency your local protocol sets, and compare each set of observations with the one before rather than judging it alone. Keep the bladder empty, because a full bladder pushes the uterus up and stops it contracting well. Weigh or measure further loss instead of estimating it by eye, since blood loss is so often underestimated, and record times, amounts, drugs given as prescribed, and who was called and when. Stay with the mother and explain what is happening in calm, honest words; a frightening bleed is remembered long after the body recovers, and her partner or family may need the same explanation and a chance to ask questions. Before the episode is closed, make sure the cause found among the four Ts, the treatment given and the plan for continued observation are documented and handed over, so the next nurse knows exactly what to watch for.',
        bodyAr: 'الدقائق التي تلي تباطؤ النزيف ليست نهاية نزيف ما بعد الولادة؛ إنها مراقبة ثانية يجب أن تُحفظ بنفس انضباط الأولى. الرحم الذي انقبض بالتدليك قد يرتخي مجددًا، والجلطة قد تخفي فقدًا مستمرًا، والأم التي بدت مستقرة قد تصبح شاحبة قلقة سريعة النبض حين يظهر الحجم الحقيقي للدم المفقود. واصل فحص قوة انقباض الرحم، وكمية الفقد وطبيعته، والنبض وضغط الدم، ولون الجلد ودفئه، وكيف تشعر الأم وتستجيب، بالتواتر الذي يحدده بروتوكولك المحلي، وقارن كل مجموعة علامات بسابقتها بدل الحكم عليها وحدها. وأبقِ المثانة فارغة، لأن المثانة الممتلئة تدفع الرحم لأعلى وتمنعه من الانقباض جيدًا. وزِن الفقد الإضافي أو قِسه بدل تقديره بالعين، إذ كثيرًا ما يُستهان بفقد الدم، وسجّل الأوقات والكميات والأدوية المعطاة كما وُصفت ومن استُدعي ومتى. وابقَ مع الأم واشرح ما يحدث بكلمات هادئة صادقة؛ فالنزيف المخيف يُتذكَّر طويلًا بعد تعافي الجسم، وقد يحتاج شريكها أو أسرتها الشرح نفسه وفرصة للأسئلة. وقبل إغلاق الحادثة تأكد أن السبب المكتشف من بين الأسباب الأربعة والعلاج المعطى وخطة المراقبة المستمرة موثقة ومُسلَّمة، ليعرف الممرض التالي بالضبط ما الذي يراقبه.',
        keyPoints: [
          'A uterus that contracted can relax again — the watch continues after bleeding slows',
          'Compare each set of observations with the last; keep the bladder empty',
          'Measure further loss rather than estimating it by eye, and record times and actions',
          'Explain calmly to the mother and family, and hand over cause, treatment and watch plan',
        ],
        keyPointsAr: [
          'الرحم الذي انقبض قد يرتخي مجددًا — المراقبة تستمر بعد تباطؤ النزيف',
          'قارن كل مجموعة علامات بسابقتها؛ وأبقِ المثانة فارغة',
          'قِس الفقد الإضافي بدل تقديره بالعين، وسجّل الأوقات والإجراءات',
          'اشرح بهدوء للأم والأسرة، وسلّم السبب والعلاج وخطة المراقبة',
        ],
        draft: true,
      },
    ],
  },
  'peds-01': {
    extraSections: [
      {
        title: 'Pain, procedures and preparing the child',
        titleAr: 'الألم والإجراءات وتحضير الطفل',
        bodyEn: 'Children feel pain, fear it, and remember how it was handled, so assessing and easing pain is part of assessment itself rather than an extra added afterwards. A young child may show pain by crying, guarding a part of the body, refusing to move or becoming unusually quiet, while an older child can usually point to where it hurts and describe it if asked in simple words. Watch the child with the parent first, since behaviour in the arms of a trusted adult is the truest baseline, and ask the parent what is normal for this child and what usually comforts them. Before any procedure, prepare the child at their level: toddlers need a brief, honest explanation just before it happens and a parent holding them, school-age children want to know the sequence and how long each step lasts, and adolescents need privacy, direct information and a say in who is present. Never promise that something will not hurt if it may; a broken promise costs trust for every procedure that follows. Use comfort measures alongside prescribed pain relief: positioning with the parent, distraction with a toy, song or story, and praise afterwards for what the child did well. Record what you observed, what was given as prescribed, and how the child responded, so the next nurse starts from knowledge rather than guesswork, and tell parents what pain to expect at home and when to seek help.',
        bodyAr: 'الأطفال يشعرون بالألم ويخافونه ويتذكرون كيف عومل، لذا تقييم الألم وتخفيفه جزء من التقييم نفسه لا إضافة لاحقة. قد يُظهر الطفل الصغير الألم بالبكاء أو حماية جزء من جسمه أو رفض الحركة أو الهدوء غير المعتاد، بينما يستطيع الطفل الأكبر عادة الإشارة إلى موضع الألم ووصفه إذا سُئل بكلمات بسيطة. راقب الطفل مع أحد والديه أولًا، فالسلوك بين ذراعي بالغ موثوق هو خط الأساس الأصدق، واسأل الوالد ما الطبيعي لهذا الطفل وما الذي يهدّئه عادة. وقبل أي إجراء حضّر الطفل بحسب مستواه: الصغار يحتاجون شرحًا قصيرًا صادقًا قبل الإجراء مباشرة ووالدًا يحتضنهم، وأطفال المدرسة يريدون معرفة التسلسل ومدة كل خطوة، والمراهقون يحتاجون الخصوصية ومعلومات مباشرة ورأيًا في من يحضر. لا تعد أبدًا بأن شيئًا لن يؤلم إن كان قد يؤلم؛ فالوعد المكسور يكلّف الثقة في كل إجراء يليه. واستخدم وسائل الراحة بجانب مسكنات الألم الموصوفة: الوضعية مع الوالد، والإلهاء بلعبة أو أغنية أو قصة، والثناء بعدها على ما أحسنه الطفل. وسجّل ما لاحظته وما أُعطي كما وُصف وكيف استجاب الطفل، ليبدأ الممرض التالي من معرفة لا تخمين، وأخبر الوالدين بالألم المتوقع في المنزل ومتى يطلبان المساعدة.',
        keyPoints: [
          'Pain shows in behaviour — compare with the baseline the parent describes',
          'Prepare the child at their age level; never promise no pain if it may hurt',
          'Comfort measures and parental holding sit alongside prescribed pain relief',
          'Record observation, treatment and response; tell parents what to expect at home',
        ],
        keyPointsAr: [
          'يظهر الألم في السلوك — قارن بخط الأساس الذي يصفه الوالد',
          'حضّر الطفل بحسب عمره؛ ولا تعد أبدًا بغياب الألم إن كان محتملًا',
          'وسائل الراحة واحتضان الوالد بجانب مسكنات الألم الموصوفة',
          'سجّل الملاحظة والعلاج والاستجابة؛ وأخبر الوالدين بما يتوقعانه في المنزل',
        ],
        draft: true,
      },
    ],
  },
  'peds-02': {
    extraSections: [
      {
        title: 'Teaching parents: fluids, records and when to return',
        titleAr: 'تعليم الوالدين: السوائل والسجلات ومتى يعودون',
        bodyEn: 'Most children with fever and early dehydration are cared for at home, so what the parents understand before they leave decides whether home care succeeds. Teach in plain language and check understanding by asking the parent to explain the plan back in their own words, correcting gently where needed. Show how to give oral rehydration solution in small frequent sips and how to keep offering it after vomiting or diarrhoea, and explain why sugary drinks and plain water alone are not substitutes, because the salts matter as much as the water. Agree what to watch and, where it helps, what to write down: how much fluid goes in, how many wet nappies or trips to pass urine, episodes of vomiting or diarrhoea, temperature measured the way you showed them, and how alert and responsive the child seems. A simple record turns a worried memory into evidence the next clinician can use. Then give clear return advice using the red flags from this lesson: a baby under three months with fever, a temperature above the level you discussed, a stiff neck, a rash that does not fade when pressed, a fit, difficulty breathing, persistent vomiting, blood in the stool, no urine for the period you agreed, or a child who becomes unusually drowsy, inconsolable or simply not themselves. Tell parents exactly where to go and whom to call, day or night, and reassure them that returning early is always the right choice when they are worried.',
        bodyAr: 'معظم الأطفال المصابين بالحمى والجفاف المبكر يُرعَون في المنزل، لذا ما يفهمه الوالدان قبل المغادرة يقرر نجاح الرعاية المنزلية. علّم بلغة بسيطة وتحقق من الفهم بأن تطلب من الوالد شرح الخطة بكلماته، مصححًا بلطف عند الحاجة. وبيّن كيفية إعطاء محلول الإماهة الفموية برشفات صغيرة متكررة وكيفية مواصلة عرضه بعد القيء أو الإسهال، واشرح لماذا لا تحل المشروبات السكرية والماء وحده محله، لأن الأملاح مهمة بقدر الماء. واتفق على ما يُراقَب، وعند الحاجة ما يُدوَّن: كمية السوائل الداخلة، وعدد الحفاضات المبللة أو مرات التبول، ونوبات القيء أو الإسهال، والحرارة مقاسة بالطريقة التي أريتهم إياها، ومدى يقظة الطفل واستجابته. السجل البسيط يحوّل الذاكرة القلقة إلى دليل يستخدمه الطبيب التالي. ثم أعطِ إرشادات عودة واضحة بعلامات الخطر من هذا الدرس: رضيع دون ثلاثة أشهر مع حمى، أو حرارة فوق المستوى الذي ناقشتموه، أو تيبّس رقبة، أو طفح لا يختفي بالضغط، أو نوبة تشنج، أو صعوبة تنفس، أو قيء مستمر، أو دم في البراز، أو انقطاع البول للمدة المتفق عليها، أو طفل يصبح نعسانًا على غير عادته أو لا يهدأ أو ببساطة ليس على طبيعته. وأخبر الوالدين بالضبط أين يذهبان ومن يتصلان به، ليلًا أو نهارًا، وطمئنهما أن العودة المبكرة دائمًا هي الاختيار الصحيح عند القلق.',
        keyPoints: [
          'Check understanding with teach-back, not by asking if they understood',
          'Small frequent sips of oral rehydration solution; sugary drinks are not a substitute',
          'A simple home record of fluids in, urine out and behaviour guides the next clinician',
          'Give explicit return advice and exactly where to go or whom to call, day or night',
        ],
        keyPointsAr: [
          'تحقق من الفهم بإعادة الشرح من الوالد، لا بسؤاله إن فهم',
          'رشفات صغيرة متكررة من محلول الإماهة؛ والمشروبات السكرية ليست بديلًا',
          'سجل منزلي بسيط للسوائل الداخلة والبول والسلوك يرشد الطبيب التالي',
          'أعطِ إرشادات عودة صريحة وأين يذهبون أو من يتصلون به بالضبط، ليلًا ونهارًا',
        ],
        draft: true,
      },
    ],
  },
  'neph-02': {
    extraSections: [
      {
        title: 'Between sessions: the daily work of dialysis life',
        titleAr: 'بين الجلسات: العمل اليومي لحياة الغسيل',
        bodyEn: 'Dialysis replaces only part of what healthy kidneys do, and only for the hours or exchanges when it runs, so the days between sessions carry much of the treatment. Fluid and salt taken in between haemodialysis sessions must wait to be removed, which is why the care team sets an individual fluid allowance and asks the patient to weigh themselves at home and note breathlessness, swelling and how much urine they still pass. A steady record brought to each session helps the team judge how much fluid to remove without causing the hypotension and cramps that come from removing too much too fast. Food choices matter in the same way, and the renal dietitian, not guesswork, should guide them; the nurse role is to reinforce that advice, ask what the patient actually eats and drinks, and report difficulties honestly rather than letting them stay hidden. Medicines need the same care, because some are removed by dialysis and doses or timing may be set around sessions by the prescriber, so patients should bring an up-to-date list and ask before starting anything new, including remedies bought without prescription. Teach patients to report problems between sessions rather than waiting: increasing breathlessness, chest pain, fever, redness or pain at the access, loss of the thrill in a fistula, cloudy peritoneal fluid, or being unable to complete exchanges. A patient who understands the between-session work is a partner in the treatment, not merely a recipient of it.',
        bodyAr: 'الغسيل يعوّض جزءًا فقط مما تفعله الكليتان السليمتان، وفقط في الساعات أو التبادلات التي يعمل فيها، لذا تحمل الأيام بين الجلسات جانبًا كبيرًا من العلاج. السوائل والملح المتناولة بين جلسات الغسيل الدموي يجب أن تنتظر الإزالة، ولهذا يحدد فريق الرعاية كمية سوائل فردية ويطلب من المريض وزن نفسه في المنزل وملاحظة ضيق التنفس والتورم وكمية البول التي ما زال يخرجها. السجل الثابت الذي يُحضَر لكل جلسة يساعد الفريق على تقدير كمية السوائل الواجب إزالتها دون التسبب في هبوط الضغط والتشنجات الناتجة عن إزالة الكثير بسرعة. وخيارات الطعام مهمة بالطريقة نفسها، وأخصائي تغذية الكلى، لا التخمين، هو من يرشدها؛ ودور الممرض تعزيز تلك النصيحة وسؤال المريض عما يأكله ويشربه فعلًا والإبلاغ عن الصعوبات بصدق بدل تركها مخفية. والأدوية تحتاج العناية نفسها، لأن بعضها يُزال بالغسيل وقد يحدد الواصف الجرعات أو التوقيت حول الجلسات، لذا ينبغي أن يحضر المرضى قائمة محدثة وأن يسألوا قبل بدء أي شيء جديد، بما فيه العلاجات المشتراة دون وصفة. وعلّم المرضى الإبلاغ عن المشكلات بين الجلسات بدل الانتظار: ضيق تنفس متزايد، أو ألم صدر، أو حمى، أو احمرار أو ألم عند الوصلة، أو فقدان الاهتزاز في الناسور، أو تعكّر سائل البريتون، أو تعذّر إتمام التبادلات. المريض الذي يفهم عمل ما بين الجلسات شريك في العلاج لا مجرد متلقٍّ له.',
        keyPoints: [
          'Fluid taken between sessions waits to be removed — home weights and symptoms guide the team',
          'Diet advice comes from the renal dietitian; the nurse reinforces and reports difficulties',
          'Bring an up-to-date medicine list and ask before starting anything new',
          'Report breathlessness, access redness, lost thrill or cloudy peritoneal fluid between sessions',
        ],
        keyPointsAr: [
          'السوائل بين الجلسات تنتظر الإزالة — أوزان المنزل والأعراض ترشد الفريق',
          'نصيحة الغذاء من أخصائي تغذية الكلى؛ والممرض يعززها ويبلغ عن الصعوبات',
          'أحضر قائمة أدوية محدثة واسأل قبل بدء أي شيء جديد',
          'أبلغ عن ضيق التنفس أو احمرار الوصلة أو فقدان الاهتزاز أو تعكّر سائل البريتون بين الجلسات',
        ],
        draft: true,
      },
    ],
  },
  'mh-01': {
    extraSections: [
      {
        title: 'Boundaries, self-awareness and working across cultures',
        titleAr: 'الحدود والوعي الذاتي والعمل عبر الثقافات',
        bodyEn: 'Therapeutic communication also depends on the nurse knowing where the professional relationship begins and ends. Warmth is part of the treatment, but the relationship exists for the care of the person, not for friendship: keep contact within the care setting, be careful with personal disclosures and gifts, and explain kindly and early if a request crosses a boundary, offering what you can do instead. Self-awareness protects both parties. Notice your own reactions during a conversation, such as irritation, sadness, rescue fantasies or a wish to avoid a particular person, and treat them as information to reflect on in supervision rather than instructions to act on at the bedside. A nurse who recognises a rising emotional response can slow down, return to open questions and listening, and seek support afterwards instead of letting the feeling steer the conversation. Culture shapes every exchange as well: eye contact, touch, personal space, directness about feelings and who should be involved in decisions all vary, and none of these differences signals rudeness or resistance. Ask rather than assume, use a trained interpreter rather than family members when language is a barrier, and check that translated words for distress or illness carry the meaning the person intends. Finally, document the conversation factually: what the person said in their own words where it matters, what you observed, what was agreed, and any risk disclosed, so the whole team communicates from the same understanding.',
        bodyAr: 'يعتمد التواصل العلاجي أيضًا على معرفة الممرض أين تبدأ العلاقة المهنية وأين تنتهي. الدفء جزء من العلاج، لكن العلاقة موجودة لرعاية الشخص لا للصداقة: أبقِ التواصل داخل إطار الرعاية، واحذر الإفصاح الشخصي والهدايا، واشرح بلطف ومبكرًا إن تجاوز طلبٌ حدًّا ما، عارضًا ما تستطيع فعله بدلًا من ذلك. والوعي الذاتي يحمي الطرفين. لاحظ ردود فعلك أثناء المحادثة، كالانزعاج أو الحزن أو أوهام الإنقاذ أو الرغبة في تجنب شخص معين، وعاملها كمعلومات تتأملها في الإشراف لا تعليمات تنفذها عند السرير. الممرض الذي يدرك استجابة عاطفية متصاعدة يستطيع الإبطاء والعودة إلى الأسئلة المفتوحة والاستماع وطلب الدعم بعدها بدل ترك الشعور يقود المحادثة. والثقافة تشكّل كل تبادل أيضًا: التواصل البصري واللمس والمسافة الشخصية والمباشرة في المشاعر ومن ينبغي إشراكه في القرارات، كلها تختلف، ولا يدل أي منها على وقاحة أو مقاومة. اسأل بدل أن تفترض، واستخدم مترجمًا مدرّبًا بدل أفراد الأسرة عند وجود حاجز لغوي، وتحقق أن الكلمات المترجمة للضيق أو المرض تحمل المعنى الذي يقصده الشخص. وأخيرًا وثّق المحادثة بموضوعية: ما قاله الشخص بكلماته حيث يهم، وما لاحظته، وما اتُّفق عليه، وأي خطر أُفصح عنه، ليتواصل الفريق كله من الفهم نفسه.',
        keyPoints: [
          'Warmth with clear boundaries: the relationship exists for the care of the person',
          'Notice your own reactions and take them to supervision, not to the bedside',
          'Eye contact, touch and directness vary by culture — ask rather than assume',
          'Use trained interpreters and document words, observations and agreements factually',
        ],
        keyPointsAr: [
          'دفء مع حدود واضحة: العلاقة موجودة لرعاية الشخص',
          'لاحظ ردود فعلك وخذها إلى الإشراف لا إلى سرير المريض',
          'التواصل البصري واللمس والمباشرة تختلف بالثقافة — اسأل بدل أن تفترض',
          'استخدم مترجمين مدرّبين ووثّق الكلمات والملاحظات والاتفاقات بموضوعية',
        ],
        draft: true,
      },
    ],
  },
  'mh-02': {
    extraSections: [
      {
        title: 'Continuity after disclosure: follow-up and family',
        titleAr: 'الاستمرارية بعد الإفصاح: المتابعة والأسرة',
        bodyEn: 'A disclosure of suicidal thoughts is the beginning of a period of care, not a single assessment that settles the matter, because risk rises and falls with sleep, conflict, alcohol, bad news and the simple passing of a crisis night. Continuity is therefore a safety intervention in its own right: the person should know who will contact them next, when, and how to reach help in between, and that next contact should actually happen even if the person seems brighter, since apparent calm can mislead. At each contact, revisit the safety plan together rather than treating it as paperwork: which warning signs appeared, which coping strategies were tried and helped, which contacts were used, and whether the environment is still as safe as agreed, then update the plan in their own words. Involve family or trusted others with the consent of the person wherever possible, explaining what they can usefully do, such as staying in contact, helping keep means out of reach, and knowing whom to call, while respecting confidentiality and sharing only what is needed for safety. Where consent is refused but risk is immediate, follow local protocol and the responsible clinician direction, and document the reasoning. Hand over risk clearly between shifts and services, naming current thoughts, plan, means, protective factors and the agreed next contact, so no team assumes another is watching. Care for the team matters too: supporting a person at risk is demanding work, and debriefing and supervision keep judgement steady for the next person who needs it.',
        bodyAr: 'الإفصاح عن أفكار انتحارية بداية فترة رعاية لا تقييم منفرد يحسم الأمر، لأن الخطر يرتفع وينخفض مع النوم والخلاف والكحول والأخبار السيئة ومجرد مرور ليلة أزمة. لذا الاستمرارية تدخل سلامة بحد ذاتها: ينبغي أن يعرف الشخص من سيتواصل معه بعد ذلك ومتى وكيف يصل إلى المساعدة في الأثناء، وأن يحدث ذلك التواصل فعلًا حتى لو بدا الشخص أكثر إشراقًا، إذ قد يخدع الهدوء الظاهري. وفي كل تواصل أعد زيارة خطة السلامة معًا بدل معاملتها كورق: أي علامات تحذير ظهرت، وأي استراتيجيات تأقلم جُرّبت ونفعت، وأي جهات اتصال استُخدمت، وهل البيئة ما زالت آمنة كما اتُّفق، ثم حدّث الخطة بكلمات الشخص نفسه. وأشرك الأسرة أو الموثوقين بموافقة الشخص حيثما أمكن، شارحًا ما يمكنهم فعله نافعًا كالبقاء على تواصل والمساعدة في إبعاد الوسائل ومعرفة من يتصلون به، مع احترام السرية ومشاركة ما يلزم للسلامة فقط. وحيث تُرفض الموافقة لكن الخطر فوري، اتبع البروتوكول المحلي وتوجيه الطبيب المسؤول ووثّق التعليل. وسلّم الخطر بوضوح بين الورديات والخدمات، مسميًا الأفكار الحالية والخطة والوسائل والعوامل الواقية والتواصل التالي المتفق عليه، حتى لا يفترض فريق أن آخر يراقب. ورعاية الفريق مهمة أيضًا: دعم شخص معرّض للخطر عمل مرهق، والتفريغ والإشراف يبقيان الحكم ثابتًا للشخص التالي الذي يحتاجه.',
        keyPoints: [
          'Risk changes over time — the agreed next contact must actually happen',
          'Revisit and update the safety plan at every contact, in their own words',
          'Involve family or trusted others with consent, sharing only what safety needs',
          'Hand over thoughts, plan, means, protective factors and next contact explicitly',
        ],
        keyPointsAr: [
          'الخطر يتغير عبر الزمن — التواصل التالي المتفق عليه يجب أن يحدث فعلًا',
          'أعد زيارة خطة السلامة وتحديثها في كل تواصل، بكلمات الشخص نفسه',
          'أشرك الأسرة أو الموثوقين بالموافقة، مشاركًا ما تحتاجه السلامة فقط',
          'سلّم الأفكار والخطة والوسائل والعوامل الواقية والتواصل التالي صراحة',
        ],
        draft: true,
      },
    ],
  },
  'comm-01': {
    extraSections: [
      {
        title: 'Hesitancy, missed doses and keeping records complete',
        titleAr: 'التردد والجرعات الفائتة واستكمال السجلات',
        bodyEn: 'A vaccination programme succeeds one conversation at a time, and some of those conversations begin with doubt. A parent who hesitates is usually protecting their child with the information they have, so arguing or dismissing the worry closes the door, while listening first keeps it open. Ask what concerns them most, answer that specific concern honestly in plain language, acknowledge the common side effects already covered in this lesson rather than minimising them, and explain the diseases the vaccine prevents and what those diseases can do. Offer written information to take away, time to think, and a definite way back into the clinic, because a respectful conversation today often becomes a vaccinated child at the next visit. Missed appointments deserve the same non-judgemental follow-up: contact the family, find out whether transport, work, illness or fear was the barrier, help solve the practical problem where you can, and rebook rather than letting the child drift out of the schedule. Catch-up vaccination then follows the local schedule and guidance, checked against the child record rather than memory. Records are the quiet backbone of all of this. Every dose given, declined or missed should be documented with the vaccine, batch, site and date where given, and the reason and follow-up plan where not, so that any nurse meeting this family later can see exactly where protection stands and what conversation has already happened.',
        bodyAr: 'ينجح برنامج التطعيم محادثة واحدة في كل مرة، وبعض تلك المحادثات يبدأ بالشك. الوالد المتردد عادة يحمي طفله بالمعلومات التي لديه، لذا الجدال أو استبعاد القلق يغلق الباب، بينما الاستماع أولًا يبقيه مفتوحًا. اسأل ما الذي يقلقه أكثر، وأجب عن ذلك القلق المحدد بصدق وبلغة بسيطة، واعترف بالآثار الجانبية الشائعة المغطاة في هذا الدرس بدل التقليل منها، واشرح الأمراض التي يقي منها اللقاح وما يمكن أن تفعله تلك الأمراض. واعرض معلومات مكتوبة يأخذها معه ووقتًا للتفكير وطريق عودة محددًا إلى العيادة، لأن محادثة محترمة اليوم كثيرًا ما تصبح طفلًا مطعّمًا في الزيارة التالية. والمواعيد الفائتة تستحق المتابعة غير الحاكمة نفسها: تواصل مع الأسرة، واعرف إن كان النقل أو العمل أو المرض أو الخوف هو العائق، وساعد في حل المشكلة العملية حيث تستطيع، وأعد الحجز بدل ترك الطفل يخرج من الجدول. ثم يتبع تطعيم التعويض الجدول والإرشادات المحلية، متحققًا منه مقابل سجل الطفل لا الذاكرة. والسجلات هي العمود الفقري الهادئ لكل هذا. كل جرعة أُعطيت أو رُفضت أو فاتت ينبغي توثيقها باللقاح والدفعة والموقع والتاريخ حيث أُعطيت، وبالسبب وخطة المتابعة حيث لم تُعطَ، ليرى أي ممرض يقابل هذه الأسرة لاحقًا بالضبط أين تقف الحماية وأي محادثة حدثت بالفعل.',
        keyPoints: [
          'Listen first to hesitancy; answer the specific concern honestly and plainly',
          'Offer written information, time to think and a definite way back',
          'Follow up missed appointments without judgement and rebook, solving practical barriers',
          'Document doses given, declined or missed so protection status is always visible',
        ],
        keyPointsAr: [
          'استمع أولًا إلى التردد؛ وأجب عن القلق المحدد بصدق وببساطة',
          'اعرض معلومات مكتوبة ووقتًا للتفكير وطريق عودة محددًا',
          'تابع المواعيد الفائتة دون حكم وأعد الحجز، حالًّا العوائق العملية',
          'وثّق الجرعات المعطاة أو المرفوضة أو الفائتة لتبقى حالة الحماية ظاهرة دائمًا',
        ],
        draft: true,
      },
    ],
  },
  'comm-02': {
    extraSections: [
      {
        title: 'The wider picture: living conditions and safeguarding',
        titleAr: 'الصورة الأوسع: ظروف المعيشة والحماية',
        bodyEn: 'Health is shaped far beyond the clinic walls, and the home visit is where the nurse sees those forces directly. Food that runs out before the end of the month, a cold or damp room, stairs that make leaving home an expedition, work that leaves no time for appointments, or loneliness that flattens motivation will defeat the best teaching plan unless they are named and addressed. Assess these wider conditions with the same care as the body of the person: ask what a normal day looks like, what is hardest at the moment, and what help, if any, already arrives. Then connect the answers to action, whether that is food support, housing or benefits advice, a community group, transport help, or a referral to social care, and follow up whether the link actually worked rather than assuming it did. The visit is also a safeguarding opportunity. Unexplained injuries, fearfulness around a particular person, a child or older adult who is consistently hungry, unwashed or left alone, medicines or money controlled by someone else, or a carer at breaking point are all observations to record factually and raise through the local safeguarding pathway, not to investigate alone or explain away. Balance this vigilance with respect: explain why you ask personal questions, involve the person in decisions about referrals wherever possible, and set goals that are small, chosen by the person and reviewed at the next visit, so progress is visible and trust keeps growing.',
        bodyAr: 'تتشكل الصحة بعيدًا عن جدران العيادة، والزيارة المنزلية هي حيث يرى الممرض تلك القوى مباشرة. طعام ينفد قبل نهاية الشهر، أو غرفة باردة أو رطبة، أو سلالم تجعل مغادرة المنزل رحلة شاقة، أو عمل لا يترك وقتًا للمواعيد، أو وحدة تطفئ الدافعية، كلها ستهزم أفضل خطة تعليم ما لم تُسمَّ وتُعالج. قيّم هذه الظروف الأوسع بالعناية نفسها التي توليها لجسم الشخص: اسأل كيف يبدو اليوم العادي، وما الأصعب حاليًا، وما المساعدة التي تصل بالفعل إن وجدت. ثم اربط الإجابات بفعل، سواء دعم غذائي أو مشورة سكن أو مزايا أو مجموعة مجتمعية أو مساعدة نقل أو إحالة إلى الرعاية الاجتماعية، وتابع إن نجح الربط فعلًا بدل افتراض نجاحه. والزيارة أيضًا فرصة للحماية. إصابات غير مفسرة، أو خوف من شخص معين، أو طفل أو مسنّ جائع باستمرار أو غير مغتسل أو متروك وحده، أو أدوية أو مال يتحكم فيه غيره، أو مقدم رعاية على حافة الانهيار، كلها ملاحظات تُسجَّل بموضوعية وتُرفع عبر مسار الحماية المحلي، لا تُحقَّق منفردًا أو تُبرَّر بعيدًا. ووازن هذه اليقظة بالاحترام: اشرح لماذا تسأل أسئلة شخصية، وأشرك الشخص في قرارات الإحالة حيثما أمكن، وضع أهدافًا صغيرة يختارها الشخص وتُراجع في الزيارة التالية، ليكون التقدم ظاهرًا وتستمر الثقة في النمو.',
        keyPoints: [
          'Food, warmth, stairs, work and loneliness shape health as much as illness does',
          'Link each wider problem to a service and follow up whether the link worked',
          'Record safeguarding concerns factually and raise them through the local pathway',
          'Set small goals chosen by the person and review them at the next visit',
        ],
        keyPointsAr: [
          'الطعام والدفء والسلالم والعمل والوحدة تشكّل الصحة بقدر المرض',
          'اربط كل مشكلة أوسع بخدمة وتابع إن نجح الربط',
          'سجّل مخاوف الحماية بموضوعية وارفعها عبر المسار المحلي',
          'ضع أهدافًا صغيرة يختارها الشخص وراجعها في الزيارة التالية',
        ],
        draft: true,
      },
    ],
  },
  'home-01': {
    extraSections: [
      {
        title: 'Coordinating care and documenting the visit',
        titleAr: 'تنسيق الرعاية وتوثيق الزيارة',
        bodyEn: 'Home care rarely involves one nurse alone. Family, neighbours, home-care workers, the general practitioner or clinic, pharmacy, therapy services and social care may all hold a piece of the picture, and the visiting nurse is often the person who sees how the pieces fit. Coordination therefore starts before the visit, with reading what others recorded, and ends after it, with a record the next professional can act on without telephoning you. Document what you found in the environment and the person, what you did, what medicines you checked and any discrepancy you found in the brown-bag review, what you taught and whether understanding was checked, and what has changed since the last visit, since change from baseline is the earliest warning this setting gives. Write concerns plainly and name who you informed and what response was agreed, with times, so nothing rests on an assumption that someone else knows. Agree the plan with the patient and family before leaving: who does what between visits, what supplies are needed and who orders them, when the next visit falls, and exactly whom to call, day or night, if things worsen, with that number left somewhere visible. Review the care plan itself at intervals rather than repeating it by habit, asking whether each task is still needed, whether equipment still fits the person mobility and skin, and whether the visit pattern still matches the risk. Good coordination is invisible when it works, and its absence is felt by the patient first.',
        bodyAr: 'نادرًا ما تنطوي الرعاية المنزلية على ممرض واحد وحده. الأسرة والجيران وعمال الرعاية المنزلية والطبيب العام أو العيادة والصيدلية وخدمات العلاج والرعاية الاجتماعية قد يملك كل منهم قطعة من الصورة، والممرض الزائر غالبًا هو من يرى كيف تتناسب القطع. لذا يبدأ التنسيق قبل الزيارة بقراءة ما سجّله الآخرون، وينتهي بعدها بسجل يستطيع المهني التالي التصرف بناءً عليه دون الاتصال بك. وثّق ما وجدته في البيئة والشخص، وما فعلته، وما فحصته من أدوية وأي اختلاف وجدته في مراجعة كل الأدوية، وما علّمته وهل تحققت من الفهم، وما تغيّر منذ الزيارة الأخيرة، إذ التغيّر عن خط الأساس هو أبكر تحذير يعطيه هذا الإطار. واكتب المخاوف بوضوح وسمِّ من أبلغت وما الاستجابة المتفق عليها، مع الأوقات، حتى لا يستند شيء إلى افتراض أن غيرك يعلم. واتفق على الخطة مع المريض والأسرة قبل المغادرة: من يفعل ماذا بين الزيارات، وما المستلزمات اللازمة ومن يطلبها، ومتى تقع الزيارة التالية، ومن يُتصل به بالضبط، ليلًا أو نهارًا، إن ساءت الأمور، مع ترك ذلك الرقم في مكان ظاهر. وراجع خطة الرعاية نفسها على فترات بدل تكرارها بالعادة، سائلًا إن كانت كل مهمة ما زالت لازمة، وإن كانت المعدات ما زالت تناسب حركة الشخص وجلده، وإن كان نمط الزيارات ما زال يوافق الخطر. التنسيق الجيد غير مرئي حين ينجح، وغيابه يشعر به المريض أولًا.',
        keyPoints: [
          'Read what others recorded before the visit; leave a record others can act on',
          'Document findings, medicine discrepancies, teaching and change from baseline',
          'Name who was informed and the agreed response, with times',
          'Agree tasks, supplies, next visit and the day-or-night contact before leaving',
        ],
        keyPointsAr: [
          'اقرأ ما سجّله الآخرون قبل الزيارة؛ واترك سجلًا يتصرف الآخرون بناءً عليه',
          'وثّق النتائج واختلافات الأدوية والتعليم والتغيّر عن خط الأساس',
          'سمِّ من أُبلغ والاستجابة المتفق عليها، مع الأوقات',
          'اتفق على المهام والمستلزمات والزيارة التالية وجهة اتصال الليل والنهار قبل المغادرة',
        ],
        draft: true,
      },
    ],
  },
  'home-02': {
    extraSections: [
      {
        title: 'Planning ahead: escalation and carer contingency',
        titleAr: 'التخطيط المسبق: التصعيد وطوارئ مقدم الرعاية',
        bodyEn: 'Deterioration at home is managed best when the decisions have been thought through before the frightening night arrives. An escalation plan agreed in calm conditions names the changes that should trigger a call, using the baseline signs from this lesson such as new confusion, reduced drinking, new falls or breathlessness at rest, and sets out whom the family calls first, what number works out of hours, and what information to have ready, including the medicine list and what has changed and since when. Rehearse it briefly with the carer rather than only writing it down, because a plan that has been spoken aloud is easier to use under stress. The same foresight applies to the carer. Ask what would happen if the carer became ill tonight: who could step in, who holds a key, where medicines and essential information are kept, and which service should be told. Writing that contingency down, with the carer consent, turns a potential crisis for two people into a problem with a first step. Advance conversations about what the patient would want if they became much more unwell, including hospital admission and resuscitation wishes, belong with the responsible clinician and local process, but the nurse can open the door gently, record that the conversation is wanted, and make sure it is not postponed forever. Review both plans whenever health, medicines or household circumstances change, and after every episode of deterioration, asking what the family noticed first and building that observation into the plan, because their worry is data this lesson has already taught you to respect.',
        bodyAr: 'يُدار التدهور في المنزل بأفضل صورة حين تكون القرارات قد فُكّر فيها قبل وصول الليلة المخيفة. خطة التصعيد المتفق عليها في ظروف هادئة تسمي التغيّرات التي ينبغي أن تستدعي اتصالًا، مستخدمة علامات خط الأساس من هذا الدرس كالتشوش الجديد أو تراجع الشرب أو السقوط الجديد أو ضيق التنفس عند الراحة، وتبيّن من تتصل به الأسرة أولًا، وأي رقم يعمل خارج ساعات العمل، وما المعلومات الواجب تجهيزها، بما فيها قائمة الأدوية وما تغيّر ومنذ متى. تدرّب عليها باختصار مع مقدم الرعاية بدل كتابتها فقط، لأن خطة قيلت بصوت عالٍ أسهل استخدامًا تحت الضغط. والبصيرة نفسها تنطبق على مقدم الرعاية. اسأل ماذا سيحدث لو مرض مقدم الرعاية الليلة: من يستطيع الحلول محله، ومن يحمل مفتاحًا، وأين تُحفظ الأدوية والمعلومات الأساسية، وأي خدمة ينبغي إخبارها. كتابة تلك الخطة البديلة، بموافقة مقدم الرعاية، تحوّل أزمة محتملة لشخصين إلى مشكلة لها خطوة أولى. والمحادثات المسبقة عما يريده المريض إن ازداد مرضه كثيرًا، بما فيها دخول المستشفى ورغبات الإنعاش، مكانها مع الطبيب المسؤول والإجراء المحلي، لكن الممرض يستطيع فتح الباب بلطف وتسجيل أن المحادثة مرغوبة والتأكد أنها لا تُؤجَّل إلى الأبد. وراجع الخطتين كلما تغيّرت الصحة أو الأدوية أو ظروف المنزل، وبعد كل نوبة تدهور، سائلًا ما لاحظته الأسرة أولًا وبانيًا تلك الملاحظة في الخطة، لأن قلقهم بيانات علّمك هذا الدرس احترامها.',
        keyPoints: [
          'Agree escalation triggers and out-of-hours contacts before a crisis night',
          'Rehearse the plan aloud with the carer; keep the medicine list ready',
          'Write a carer contingency: who steps in, who holds a key, who is told',
          'Review both plans after every change or episode of deterioration',
        ],
        keyPointsAr: [
          'اتفق على محفزات التصعيد وجهات اتصال خارج الساعات قبل ليلة أزمة',
          'تدرّب على الخطة بصوت عالٍ مع مقدم الرعاية؛ وأبقِ قائمة الأدوية جاهزة',
          'اكتب خطة بديلة لمقدم الرعاية: من يحل محله ومن يحمل مفتاحًا ومن يُخبَر',
          'راجع الخطتين بعد كل تغيّر أو نوبة تدهور',
        ],
        draft: true,
      },
    ],
  },
  'emerg-02': {
    extraSections: [
      {
        title: 'Reassessment, trends and structured handover',
        titleAr: 'إعادة التقييم والاتجاهات والتسليم المنظّم',
        bodyEn: 'Shock is a moving condition, so the first response in this lesson is only the opening move; what protects the patient next is disciplined reassessment. Repeat the same observations in the same order, heart rate, blood pressure and pulse pressure, respiratory rate and oxygen saturation, capillary refill, skin colour and temperature, consciousness and urine output, and read them as a trend against the earlier sets rather than as isolated numbers. A heart rate settling, refill quickening, skin warming, urine returning and a patient becoming less restless together suggest perfusion improving, while the opposite pattern, even with a blood pressure that has not yet fallen, says the cause is still winning and must be escalated again. Note the response to each intervention you give under prescription or protocol, with times, because the team deciding the next step needs to know what has already been tried and what it did. Keep the patient warm, keep them nil by mouth as this lesson directs, and protect dignity and communication throughout, explaining briefly what is happening and what happens next, since fear raises heart rate and clouds assessment. When handing over, use a structure: who the patient is, what you suspect and which type of shock fits, the trend of observations, the likely cause if known, what has been done and the response, and what you need now. A handover built on trends rather than a single snapshot lets the receiving team continue the response without losing the minutes that shock does not forgive.',
        bodyAr: 'الصدمة حالة متحركة، لذا الاستجابة الأولى في هذا الدرس مجرد الحركة الافتتاحية؛ وما يحمي المريض بعدها هو إعادة التقييم المنضبطة. كرر الملاحظات نفسها بالترتيب نفسه، النبض وضغط الدم وضغط النبض ومعدل التنفس وتشبع الأكسجين وامتلاء الشعيرات ولون الجلد وحرارته والوعي وإخراج البول، واقرأها كاتجاه مقابل المجموعات السابقة لا كأرقام منعزلة. نبض يهدأ وامتلاء يسرع وجلد يدفأ وبول يعود ومريض يقل قلقه، معًا توحي بتحسن التروية، بينما النمط المعاكس، حتى مع ضغط دم لم يهبط بعد، يقول إن السبب ما زال غالبًا ويجب التصعيد مجددًا. ودوّن الاستجابة لكل تدخل تعطيه بوصفة أو بروتوكول، مع الأوقات، لأن الفريق الذي يقرر الخطوة التالية يحتاج معرفة ما جُرّب بالفعل وما فعله. وأبقِ المريض دافئًا، وأبقِه دون طعام أو شراب بالفم كما يوجه هذا الدرس، واحمِ الكرامة والتواصل طوال الوقت، شارحًا باختصار ما يحدث وما يليه، إذ الخوف يرفع النبض ويعكّر التقييم. وعند التسليم استخدم بنية: من المريض، وما تشتبه فيه وأي نوع صدمة يناسب، واتجاه العلامات، والسبب المحتمل إن عُرف، وما فُعل والاستجابة، وما تحتاجه الآن. التسليم المبني على الاتجاهات لا لقطة واحدة يتيح للفريق المستلم مواصلة الاستجابة دون خسارة الدقائق التي لا تسامح الصدمة فيها.',
        keyPoints: [
          'Repeat the same observations in the same order and read them as a trend',
          'Improving perfusion shows across heart rate, refill, skin, urine and restlessness together',
          'Record each intervention and its response, with times',
          'Hand over suspicion, trend, cause, actions, response and what you need now',
        ],
        keyPointsAr: [
          'كرر الملاحظات نفسها بالترتيب نفسه واقرأها كاتجاه',
          'تحسن التروية يظهر في النبض والامتلاء والجلد والبول والقلق معًا',
          'سجّل كل تدخل واستجابته، مع الأوقات',
          'سلّم الاشتباه والاتجاه والسبب والإجراءات والاستجابة وما تحتاجه الآن',
        ],
        draft: true,
      },
    ],
  },
  'icu-02': {
    extraSections: [
      {
        title: 'The person on the ventilator: comfort and communication',
        titleAr: 'الشخص على جهاز التنفس: الراحة والتواصل',
        bodyEn: 'Behind every set of ventilator settings is a person who cannot speak, may not be able to move freely, and is often frightened, in pain or confused, so nursing care of the ventilated patient is as much about comfort and communication as about alarms and bundles. Explain before you touch: say who you are, what you are about to do and how long it will take, even when sedation makes response unlikely, because hearing and awareness cannot be assumed absent. Agree a way to communicate where the patient is awake enough, such as nodding, squeezing a hand, pointing at letters or pictures, or writing, and ask simple questions one at a time, checking pain, breathlessness, thirst, position and fear rather than waiting for distress to show on the monitor. Basic care carries extra weight here: mouth care and eye care as protocol directs, skin inspection and pressure relief at every reposition, keeping the tube secured and its position checked, and keeping the head of the bed raised as the ventilator bundle in this lesson requires unless the care plan says otherwise. Watch for the quiet complications of immobility and critical illness, such as new confusion when sedation lightens, weak cough, stiff joints and low mood, and report them as faithfully as a pressure alarm. Involve family as partners where the unit allows: explain the machine and its sounds, prepare them for how their relative looks, and let them talk to and touch the patient, because familiar voices are part of recovery that no setting on the ventilator can provide.',
        bodyAr: 'خلف كل مجموعة إعدادات لجهاز التنفس شخص لا يستطيع الكلام، وقد لا يستطيع الحركة بحرية، وكثيرًا ما يكون خائفًا أو متألمًا أو مشوشًا، لذا رعاية المريض على الجهاز تتعلق بالراحة والتواصل بقدر تعلقها بالإنذارات والحزم الوقائية. اشرح قبل أن تلمس: قل من أنت وما ستفعله وكم سيستغرق، حتى حين يجعل التخدير الاستجابة غير محتملة، إذ لا يمكن افتراض غياب السمع والوعي. واتفق على وسيلة تواصل حيث يكون المريض يقظًا بما يكفي، كالإيماء أو ضغط اليد أو الإشارة إلى حروف أو صور أو الكتابة، واسأل أسئلة بسيطة واحدًا في كل مرة، فاحصًا الألم وضيق التنفس والعطش والوضعية والخوف بدل انتظار ظهور الضيق على الشاشة. والرعاية الأساسية تحمل وزنًا إضافيًا هنا: العناية بالفم والعينين كما يوجه البروتوكول، وفحص الجلد وتخفيف الضغط عند كل تغيير وضعية، وإبقاء الأنبوب مثبتًا وموضعه مفحوصًا، وإبقاء رأس السرير مرفوعًا كما تتطلب حزمة جهاز التنفس في هذا الدرس ما لم تقل خطة الرعاية غير ذلك. وراقب المضاعفات الهادئة لقلة الحركة والمرض الحرج، كالتشوش الجديد عند تخفيف التخدير والسعال الضعيف وتيبّس المفاصل وانخفاض المزاج، وأبلغ عنها بأمانة إنذار الضغط نفسها. وأشرك الأسرة كشركاء حيث تسمح الوحدة: اشرح الجهاز وأصواته، وحضّرهم لمظهر قريبهم، ودعهم يحدثون المريض ويلمسونه، لأن الأصوات المألوفة جزء من التعافي لا يستطيع أي إعداد على الجهاز توفيره.',
        keyPoints: [
          'Explain before touching, even under sedation — awareness cannot be assumed absent',
          'Agree a communication method and ask about pain, breathlessness and fear directly',
          'Mouth, eye, skin and tube care carry extra weight in ventilated patients',
          'Report confusion, weak cough and low mood as faithfully as a pressure alarm',
        ],
        keyPointsAr: [
          'اشرح قبل اللمس، حتى تحت التخدير — لا يمكن افتراض غياب الوعي',
          'اتفق على وسيلة تواصل واسأل عن الألم وضيق التنفس والخوف مباشرة',
          'العناية بالفم والعينين والجلد والأنبوب تحمل وزنًا إضافيًا لدى مرضى الجهاز',
          'أبلغ عن التشوش والسعال الضعيف وانخفاض المزاج بأمانة إنذار الضغط نفسها',
        ],
        draft: true,
      },
    ],
  },
};
