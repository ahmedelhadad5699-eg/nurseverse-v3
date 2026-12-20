/**
 * Phase 89 question depth, batch 89 — quiz-NV-L10-042 (Maternal and Newborn Review, Exam Preparation and Safety Synthesis), quiz-NV-L11-001 (Growth and Development: The Infant from Birth to Twelve Months), quiz-NV-L11-002 (Growth and Development: The Toddler from One to Three Years), quiz-NV-L11-003 (Growth and Development: The Preschool Child from Three to Five Years), quiz-NV-L11-004 (Growth and Development: The School-Age Child from Six to Twelve Years), quiz-NV-L11-005 (Adolescent Growth and Development: Puberty and Identity).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH89_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L10-042 — Maternal and Newborn Review, Exam Preparation and Safety Synthesis
  'q-L10-042-01': {
    vignette: { en: 'A pregnant woman attends her routine antenatal clinic appointment today.', ar: 'امرأة حامل تحضر موعد عيادة ما قبل الولادة الروتيني اليوم بالمستشفى.' },
    optionRationales: [
      { en: 'Chest imaging is not routine antenatally and involves radiation exposure considerations.', ar: 'تصوير صدر ليس روتينياً قبل ولادة وينطوي اعتبارات تعرض إشعاع للجنين.' },
      { en: 'Bone density scanning has no place in routine antenatal visit assessment.', ar: 'فحص كثافة عظم لا مكان له بتقييم زيارة ما قبل ولادة روتينية.' },
      { en: 'Correct — blood pressure and urine protein screen for pre-eclampsia at every visit.', ar: 'صحيح — ضغط دم وبروتين بول يفحصان مقدمات تسمم حمل بكل زيارة.' },
      { en: 'Vision testing alone misses hypertensive disease developing silently during pregnancy.', ar: 'فحص نظر وحده يفوت مرض ضغط يتطور بصمت أثناء حمل المرأة.' },
    ],
  },
  'q-L10-042-02': {
    vignette: { en: 'Heavy bleeding follows birth and the uterus feels soft and boggy.', ar: 'نزيف غزير يتبع ولادة ورحم يبدو ليناً مترهلاً عند جس بطن.' },
    optionRationales: [
      { en: 'Uterine cancer is a rare cause of acute bleeding after birth.', ar: 'سرطان رحم سبب نادر نزيف حاد بعد ولادة طفل مباشرة عادة.' },
      { en: 'Anaemia worsens tolerance of blood loss but does not cause it.', ar: 'فقر دم يفاقم تحمل فقدان دم لكن لا يسببه بنفسه أبداً.' },
      { en: 'Urinary infection causes dysuria and fever, not immediate postpartum haemorrhage.', ar: 'عدوى بولية تسبب عسر تبول وحمى لا نزيف ما بعد ولادة فورياً.' },
      { en: 'Correct — uterine atony, failure to contract, is the commonest cause of postpartum haemorrhage.', ar: 'صحيح — ونى رحم فشل انقباض أشيع سبب نزيف ما بعد ولادة.' },
    ],
  },
  'q-L10-042-03': {
    vignette: { en: 'A newborn on the postnatal ward is observed during feeding time.', ar: 'مولود جديد بجناح ما بعد ولادة يلاحظ أثناء وقت رضاعة طبيعية اليوم.' },
    optionRationales: [
      { en: 'Correct — grunting with chest recession signals respiratory distress needing immediate attention.', ar: 'صحيح — أنين بانكماش صدر يشير ضائقة تنفسية تحتاج انتباهاً فورياً عاجلاً الآن.' },
      { en: 'Hiccups after feeding are common and harmless in healthy newborns.', ar: 'فواق بعد رضاعة شائع وغير ضار لدى مواليد جدد أصحاء عادة.' },
      { en: 'Startle reflex is a normal primitive reflex in newborn infants.', ar: 'منعكس إجفال منعكس بدائي طبيعي لدى رضّع مواليد جدد أصحاء تماماً.' },
      { en: 'Passing meconium on the first day is expected and reassuring.', ar: 'خروج عقي بيوم أول متوقع ومطمئن لوظيفة أمعاء مولود جديد سليمة.' },
    ],
  },
  'q-L10-042-04': {
    vignette: { en: 'Labour is progressing and fetal wellbeing is monitored continuously throughout.', ar: 'مخاض يتقدم وعافية جنين تراقب باستمرار طوال مراحل ولادة طبيعية كاملة.' },
    optionRationales: [
      { en: 'Maternal hair loss reflects hormonal shifts, not fetal oxygenation status.', ar: 'تساقط شعر أم يعكس تحولات هرمونية لا حالة أكسجة جنين داخل رحم.' },
      { en: 'Correct — fetal heart rate pattern is the main intrapartum window on fetal wellbeing.', ar: 'صحيح — نمط معدل قلب جنين نافذة رئيسية أثناء مخاض لعافية جنين.' },
      { en: 'Fundal height tracks growth antenatally, not compromise during labour contractions.', ar: 'ارتفاع قاع يتتبع نمواً قبل ولادة لا تدهوراً أثناء انقباضات مخاض.' },
      { en: 'Nipple colour changes with pregnancy hormones, unrelated to fetal distress.', ar: 'لون حلمة يتغير هرمونات حمل لا علاقة له بضائقة جنين حادة.' },
    ],
  },
  'q-L10-042-05': {
    vignette: { en: 'Severe headache develops after birth with markedly raised blood pressure readings.', ar: 'صداع شديد يتطور بعد ولادة بقراءات ضغط دم مرتفعة بوضوح خطير.' },
    optionRationales: [
      { en: 'Waiting until tomorrow risks eclampsia, stroke and maternal death overnight.', ar: 'انتظار حتى غد يخاطر تشنج حمل وسكتة وموت أم أثناء ليل.' },
      { en: 'Oral iron treats anaemia slowly and does nothing for hypertensive crisis.', ar: 'حديد فموي يعالج فقر دم ببطء ولا يفعل شيئاً لأزمة ضغط.' },
      { en: 'Correct — urgent antihypertensive treatment and magnesium sulfate assessment prevent eclampsia after birth.', ar: 'صحيح — علاج خافض ضغط عاجل وتقييم كبريتات مغنيسيوم يمنعان تشنج حمل بعد ولادة.' },
      { en: 'Discharging a hypertensive crisis home removes monitoring when seizures threaten.', ar: 'إخراج أزمة ضغط منزلاً يزيل مراقبة عندما نوبات تشنج تهدد أماً.' },
    ],
  },
  'q-L10-042-06': {
    vignette: { en: 'Night shift handover covers a mother recovering after caesarean birth.', ar: 'تسليم وردية ليلية يغطي أماً تتعافى بعد ولادة قيصرية بالمستشفى اليوم صباحاً.' },
    optionRationales: [
      { en: 'Visitor numbers affect comfort, not recognition of clinical deterioration triggers.', ar: 'أعداد زوار تؤثر راحة لا إدراك محفزات تدهور سريري خطير لدى أم.' },
      { en: 'Room number locates the patient but says nothing about escalation.', ar: 'رقم غرفة يحدد مريضة لكن لا يقول شيئاً عن تصعيد رعاية.' },
      { en: 'Baby clothing is a comfort detail, irrelevant to preventing harm.', ar: 'ملابس طفل تفصيل راحة لا صلة له بمنع ضرر سريري خطير.' },
      { en: 'Correct — naming the specific observation to escalate makes the next nurse act promptly.', ar: 'صحيح — تسمية ملاحظة محددة للتصعيد تجعل ممرضة تالية تتصرف بسرعة مناسبة.' },
    ],
  },
  'q-L10-042-07': {
    vignette: { en: 'Bleeding that had settled becomes heavy and bright again at home.', ar: 'نزيف كان استقر يصبح غزيراً فاتحاً مجدداً بمنزل أم بعد ولادة.' },
    optionRationales: [
      { en: 'Correct — heavy bright bleeding later suggests haemorrhage or retained products needing escalation.', ar: 'صحيح — نزيف فاتح غزير لاحقاً يشير نزيفاً أو بقايا محتجزة تحتاج تصعيداً.' },
      { en: 'Reassurance alone misses secondary haemorrhage that can worsen very quickly.', ar: 'طمأنة وحدها تفوت نزيفاً ثانوياً قد يتفاقم بسرعة كبيرة خطيرة جداً.' },
      { en: 'More walking does not treat retained tissue or uterine subinvolution.', ar: 'مشي أكثر لا يعالج نسيجاً محتجَزاً أو عدم انكماش رحم كافٍ.' },
      { en: 'Laxatives ease constipation and have no role in postpartum bleeding.', ar: 'ملينات تخفف إمساكاً ولا دور لها بنزيف ما بعد ولادة أبداً.' },
    ],
  },
  'q-L10-042-08': {
    vignette: { en: 'A wet newborn lies on the delivery bed moments after birth.', ar: 'مولود مبلل يستلقي سرير ولادة لحظات بعد خروج طفل لعالم خارجي.' },
    optionRationales: [
      { en: 'Immediate bathing cools the newborn and risks dangerous cold stress.', ar: 'استحمام فوري يبرد مولوداً ويخاطر إجهاد برد خطيراً على رضيع صغير.' },
      { en: 'Correct — drying, covering the head and skin-to-skin warmth prevent newborn cold stress.', ar: 'صحيح — تجفيف وتغطية رأس ودفء جلد لجلد يمنعان إجهاد برد مولود.' },
      { en: 'Leaving the baby unwrapped loses heat rapidly from wet skin surfaces.', ar: 'ترك طفل غير ملفوف يفقد حرارة بسرعة أسطح جلد مبللة مكشوفة.' },
      { en: 'Cold compresses worsen hypothermia and have no newborn thermoregulation role.', ar: 'كمادات باردة تفاقم انخفاض حرارة ولا دور لها بتنظيم حرارة مولود.' },
    ],
  },
  'q-L10-042-09': {
    vignette: { en: 'A baby is born limp and makes no breathing effort.', ar: 'طفل يولد مرتخياً ولا يبذل أي جهد تنفس عند ولادة مباشرة.' },
    optionRationales: [
      { en: 'Weighing can wait; a non-breathing baby needs resuscitation steps first.', ar: 'وزن يمكن انتظار وطفل غير متنفس يحتاج خطوات إنعاش أولاً عاجلاً.' },
      { en: 'Oral feeding a non-breathing baby risks aspiration and delays resuscitation.', ar: 'إطعام فموي طفل غير متنفس يخاطر استنشاقاً ويؤخر إنعاشاً منقذ حياة.' },
      { en: 'Correct — newborn resuscitation starts with warmth, drying, stimulation and airway positioning.', ar: 'صحيح — إنعاش مولود يبدأ دفئاً وتجفيفاً وتحفيزاً ووضع مجرى هواء صحيحاً.' },
      { en: 'Parents matter, but calling them first delays life-saving airway actions.', ar: 'والدان يهمان لكن اتصال بهما أولاً يؤخر أفعال مجرى منقذة حياة.' },
    ],
  },
  'q-L10-042-10': {
    vignette: { en: 'Fever and fast pulse accompany labour near full term pregnancy.', ar: 'حمى ونبض سريع يرافقان مخاضاً قرب اكتمال مدة حمل طبيعية كاملة.' },
    optionRationales: [
      { en: 'Paracetamol masks fever while intrauterine infection continues harming mother and fetus.', ar: 'باراسيتامول يخفي حمى بينما عدوى داخل رحم تستمر إيذاء أم وجنين.' },
      { en: 'Sending her home abandons a possible intra-amniotic infection untreated dangerously.', ar: 'إرسالها منزلاً يهجر عدوى محتملة داخل أمنيوس غير معالجة بشكل خطير.' },
      { en: 'Stopping monitoring hides fetal deterioration from infection and maternal fever.', ar: 'إيقاف مراقبة يخفي تدهور جنين عدوى وحمى أم متصاعدة بسرعة خطيرة.' },
      { en: 'Correct — treat as possible chorioamnionitis with cultures, antibiotics, fluids, monitoring and escalation.', ar: 'صحيح — عالج التهاب أغشية محتملاً بمزارع ومضادات وسوائل ومراقبة وتصعيد عاجل.' },
    ],
  },
  'q-L10-042-11': {
    vignette: { en: 'A wrong medicine was prepared but spotted before reaching the mother.', ar: 'دواء خاطئ حُضّر لكن اكتشف قبل وصوله أماً بجناح ولادة مزدحم.' },
    optionRationales: [
      { en: 'Correct — near misses reveal system gaps before a patient is actually harmed.', ar: 'صحيح — أحداث قريبة تكشف ثغرات نظام قبل تضرر مريضة فعلياً بأي شكل.' },
      { en: 'Legal records matter, but learning and prevention are the purpose.', ar: 'سجلات قانونية تهم لكن تعلماً ومنعاً هما غرض إبلاغ أحداث قريبة.' },
      { en: 'Punishing individuals suppresses reporting and hides hazards from the system.', ar: 'معاقبة أفراد تكبت إبلاغاً وتخفي مخاطر عن نظام سلامة مستشفى كاملاً.' },
      { en: 'Reporting feeds incident review; it never replaces structured review processes.', ar: 'إبلاغ يغذي مراجعة حادث ولا يحل محل عمليات مراجعة منظمة أبداً.' },
    ],
  },
  'q-L10-042-12': {
    vignette: { en: 'Mother and baby both need attention during a complicated delivery.', ar: 'أم وطفل كلاهما يحتاجان انتباهاً أثناء ولادة معقدة صعبة بالمستشفى اليوم.' },
    optionRationales: [
      { en: 'Baby-first always ignores that maternal physiology sustains the baby too.', ar: 'طفل أولاً دائماً يتجاهل فيزيولوجيا أم تسند طفلاً أيضاً بشكل حيوي.' },
      { en: 'Correct — assess both, treat maternal physiology first, escalate early and communicate clearly.', ar: 'صحيح — قيّم كليهما وعالج فيزيولوجيا أم أولاً وصعّد مبكراً وتواصل بوضوح.' },
      { en: 'Waiting for the doctor before assessing wastes resuscitation time critically.', ar: 'انتظار طبيب قبل تقييم يهدر وقت إنعاش حرجاً لسلامة أم وطفل.' },
      { en: 'Delayed documentation loses detail and breaks continuity between care teams.', ar: 'توثيق مؤجل يفقد تفاصيل ويكسر استمرارية بين فرق رعاية متعاقبة بالمستشفى.' },
    ],
  },
  // quiz-NV-L11-001 — Growth and Development: The Infant from Birth to Twelve Months
  'q-L11-001-01': {
    vignette: { en: 'A young infant lifts the head before sitting with trunk support.', ar: 'رضيع صغير يرفع رأساً قبل جلوس بدعم جذع جسمه الصغير النامي.' },
    optionRationales: [
      { en: 'Proximodistal describes centre-to-periphery control, like trunk before fine finger movements.', ar: 'قريب لبعيد يصف ضبط مركز لمحيط كجذع قبل حركات أصابع دقيقة.' },
      { en: 'Correct — cephalocaudal development proceeds head to toe, so head control comes first.', ar: 'صحيح — تطور رأسي ذيلي يتقدم رأساً لقدم لذا ضبط رأس أولاً.' },
      { en: 'Distal to proximal reverses the true direction of motor maturation.', ar: 'بعيد لقريب يعكس اتجاه نضج حركي حقيقي لدى رضّع صغار نامين.' },
      { en: 'Development follows predictable sequences, never random order in healthy infants.', ar: 'تطور يتبع تسلسلات متوقعة لا ترتيباً عشوائياً لدى رضّع أصحاء أبداً إطلاقاً.' },
    ],
  },
  'q-L11-001-02': {
    vignette: { en: 'Parents delight when their baby smiles back at their faces.', ar: 'والدان يبتهجان عندما طفلهما يبتسم عائداً لوجوههما أثناء لعب يومي دافئ.' },
    optionRationales: [
      { en: 'Newborn smiles are reflexive, not social responses to caregiver faces.', ar: 'ابتسامات مولود انعكاسية لا استجابات اجتماعية وجوه مقدمي رعاية مقربين له.' },
      { en: 'By six months the social smile is long established already.', ar: 'بعمر ستة أشهر ابتسامة اجتماعية راسخة منذ زمن طويل أصلاً لدى رضيع.' },
      { en: 'Correct — a responsive social smile usually appears at about two months.', ar: 'صحيح — ابتسامة اجتماعية مستجيبة تظهر عادة بعمر شهرين تقريباً لدى رضيع.' },
      { en: 'Waiting until twelve months would signal significant developmental concern instead.', ar: 'انتظار حتى اثني عشر شهراً يشير قلقاً تطورياً كبيراً بدل طبيعية متوقعة.' },
    ],
  },
  'q-L11-001-03': {
    vignette: { en: 'An infant sits on the floor playing with both hands free.', ar: 'رضيع يجلس أرضاً يلعب بيديه حرتين دون دعم وسائد خلف ظهره.' },
    optionRationales: [
      { en: 'Three months brings head control, not independent unsupported sitting balance.', ar: 'ثلاثة أشهر تجلب ضبط رأس لا توازن جلوس مستقل دون دعم خارجي.' },
      { en: 'Six weeks is far too early for trunk strength to sit.', ar: 'ستة أسابيع مبكر جداً قوة جذع للجلوس دون أي دعم مساند.' },
      { en: 'Eighteen months is walking and climbing stage, long after sitting.', ar: 'ثمانية عشر شهراً مرحلة مشي وتسلق بعد جلوس بزمن طويل أصلاً.' },
      { en: 'Correct — sitting without support is usually achieved by about nine months.', ar: 'صحيح — جلوس دون دعم يتحقق عادة بعمر تسعة أشهر تقريباً لدى رضيع.' },
    ],
  },
  'q-L11-001-04': {
    vignette: { en: 'Growth charts are reviewed at the first birthday health check.', ar: 'مخططات نمو تراجع بفحص صحة عيد ميلاد أول لطفل صغير نامٍ.' },
    optionRationales: [
      { en: 'Correct — birth weight usually triples by twelve months in healthy infants.', ar: 'صحيح — وزن ولادة يتضاعف ثلاثاً عادة باثني عشر شهراً لدى رضّع أصحاء.' },
      { en: 'Doubling birth weight happens around five months, not twelve months.', ar: 'مضاعفة وزن ولادة تحدث حول خمسة أشهر لا اثني عشر شهراً كاملة.' },
      { en: 'Such small gain over a year would signal failure to thrive.', ar: 'زيادة صغيرة كهذه عبر سنة تشير فشل نمو لدى رضيع صغير.' },
      { en: 'That gain far exceeds expected infant growth and suggests overfeeding.', ar: 'زيادة تلك تتجاوز نمو رضيع متوقعاً بكثير وتشير إفراط إطعام محتملاً خطيراً.' },
    ],
  },
  'q-L11-001-05': {
    vignette: { en: 'Head circumference is measured at every early infant clinic visit.', ar: 'محيط رأس يقاس بكل زيارة عيادة رضيع مبكرة منتظمة لمتابعة نمو دماغ.' },
    optionRationales: [
      { en: 'Second year head growth slows as brain growth rate eases.', ar: 'سنة ثانية نمو رأس يبطئ مع تراجع معدل نمو دماغ تدريجياً.' },
      { en: 'Correct — head circumference increases most rapidly during the first three months.', ar: 'صحيح — محيط رأس يزداد أسرع أثناء أشهر ثلاثة أولى من عمر رضيع.' },
      { en: 'School-age head growth is slow and nearly complete by then.', ar: 'نمو رأس عمر مدرسة بطيء وشبه مكتمل بحلول ذلك وقت تقريباً.' },
      { en: 'Puberty grows the body, not head circumference at infant speed.', ar: 'بلوغ ينمي جسماً لا محيط رأس بسرعة رضيع مبكرة أبداً إطلاقاً.' },
    ],
  },
  'q-L11-001-06': {
    vignette: { en: 'A developmental check reviews milestones reached during the first year.', ar: 'فحص تطوري يراجع معالم محققة أثناء سنة أولى عمر طفل صغير.' },
    optionRationales: [
      { en: 'Babbling is expected and reassuring language development at this age.', ar: 'مناغاة متوقعة ومطمئنة تطور لغة بهذا عمر رضيع صغير نامٍ صحياً.' },
      { en: 'Stranger anxiety is a normal attachment milestone in later infancy.', ar: 'قلق غرباء معلم تعلق طبيعي برضاعة متأخرة لدى أطفال صغار أصحاء.' },
      { en: 'Correct — unable to sit without support at nine months is a red flag.', ar: 'صحيح — عجز جلوس دون دعم بتسعة أشهر علامة خطر تطورية مهمة.' },
      { en: 'Emerging pincer grasp shows fine motor progress, not developmental delay.', ar: 'قبضة كماشة ناشئة تظهر تقدماً حركياً دقيقاً لا تأخراً تطورياً مقلقاً أبداً.' },
    ],
  },
  'q-L11-001-07': {
    vignette: { en: 'Parents worry after one weighing seems lower than expected today.', ar: 'والدان يقلقان بعد وزن واحد يبدو أقل متوقعاً اليوم بعيادة أطفال.' },
    optionRationales: [
      { en: 'One weight can reflect feeding, clothing or scale error effects.', ar: 'وزن واحد قد يعكس آثار رضاعة أو ملابس أو خطأ ميزان.' },
      { en: 'Siblings grow differently; comparison misleads more than it reassures parents.', ar: 'إخوة ينمون بشكل مختلف ومقارنة تضلل أكثر مما تطمئن والدين قلقين.' },
      { en: 'Adult scales lack precision needed for small infant weight changes.', ar: 'موازين بالغين تفتقر دقة لازمة تغيرات وزن رضيع صغيرة مهمة سريرياً.' },
      { en: 'Correct — plotting the trend over visits gives the most reliable growth picture.', ar: 'صحيح — رسم اتجاه عبر زيارات يعطي صورة نمو أكثر موثوقية بكثير.' },
    ],
  },
  'q-L11-001-08': {
    vignette: { en: 'Length measurement technique changes as the child grows older steadily.', ar: 'تقنية قياس طول تتغير مع نمو طفل أكبر سناً بثبات تدريجياً طبيعياً.' },
    optionRationales: [
      { en: 'Correct — recumbent length on a board is used until about two years.', ar: 'صحيح — طول مستلقٍ على لوح يستخدم حتى عمر سنتين تقريباً لدى طفل.' },
      { en: 'Stopping board measurement in early infancy loses accuracy for length.', ar: 'إيقاف قياس لوح برضاعة مبكرة يفقد دقة طول طفل صغير نامٍ.' },
      { en: 'Standing height is reliable well before five years of age.', ar: 'طول واقف موثوق قبل خمس سنوات عمر بكثير لدى أطفال أصحاء.' },
      { en: 'Board measurement into later childhood is unnecessary and impractical clinically.', ar: 'قياس لوح لطفولة متأخرة غير ضروري وغير عملي سريرياً بأي عيادة.' },
    ],
  },
  'q-L11-001-09': {
    vignette: { en: 'A toddler makes no words and has never babbled before.', ar: 'طفل صغير لا ينطق كلمات ولم يناغِ أبداً من قبل إطلاقاً.' },
    optionRationales: [
      { en: 'Sex-based reassurance delays detection of hearing or developmental problems significantly.', ar: 'طمأنة قائمة جنس تؤخر كشف مشكلات سمع أو تطور بشكل كبير خطير.' },
      { en: 'Correct — arrange developmental assessment and hearing test for absent babbling and words.', ar: 'صحيح — رتب تقييماً تطورياً وفحص سمع لغياب مناغاة وكلمات طفل صغير.' },
      { en: 'Waiting until school loses years of early intervention opportunity entirely.', ar: 'انتظار حتى مدرسة يفقد سنوات فرصة تدخل مبكر كلياً لدى طفل محتاج.' },
      { en: 'Speech exercises alone miss hearing loss as a treatable cause.', ar: 'تمارين كلام وحدها تفوت فقدان سمع سبباً قابلاً علاجاً مهماً سريرياً جداً.' },
    ],
  },
  'q-L11-001-10': {
    vignette: { en: 'Skills once present disappear over recent weeks, worrying the parents.', ar: 'مهارات كانت حاضرة تختفي عبر أسابيع حديثة مقلقة والدين قلقين جداً اليوم.' },
    optionRationales: [
      { en: 'Losing gained skills is never normal variation in infant development.', ar: 'فقدان مهارات مكتسبة ليس تبايناً طبيعياً أبداً بتطور رضيع صغير نامٍ.' },
      { en: 'Tiredness does not erase sitting and reaching for weeks together.', ar: 'تعب لا يمحو جلوساً ووصولاً لأسابيع معاً لدى رضيع صغير مريض.' },
      { en: 'Correct — developmental regression with lost skills needs urgent neurological review promptly.', ar: 'صحيح — تراجع تطوري بمهارات مفقودة يحتاج مراجعة عصبية عاجلة بسرعة مناسبة جداً.' },
      { en: 'Teething causes discomfort, not loss of motor milestones previously achieved.', ar: 'تسنين يسبب انزعاجاً لا فقدان معالم حركية محققة سابقاً لدى رضيع.' },
    ],
  },
  'q-L11-001-11': {
    vignette: { en: 'One arm moves less and fists stay tightly closed persistently.', ar: 'ذراع واحدة تتحرك أقل وقبضات تبقى مغلقة بإحكام باستمرار ملحوظ واضح.' },
    optionRationales: [
      { en: 'Routine reassurance delays therapy during the best neuroplasticity window period.', ar: 'طمأنة روتينية تؤخر علاجاً أثناء أفضل نافذة لدونة عصبية لدى رضيع صغير.' },
      { en: 'Extra feeding does not treat abnormal tone or asymmetric movement.', ar: 'إطعام إضافي لا يعالج توتراً شاذاً أو حركة غير متناظرة أبداً.' },
      { en: 'Delaying immunisation leaves the infant unprotected without helping motor signs.', ar: 'تأخير تحصين يترك رضيعاً غير محمي دون مساعدة علامات حركية شاذة.' },
      { en: 'Correct — persistent fisting, stiffness and asymmetry need prompt neurological assessment and referral.', ar: 'صحيح — قبض مستمر وتيبس وعدم تناظر تحتاج تقييماً عصبياً عاجلاً وإحالة مناسبة.' },
    ],
  },
  'q-L11-001-12': {
    vignette: { en: 'Parents ask how everyday interaction builds their baby language skills.', ar: 'والدان يسألان كيف تفاعل يومي يبني مهارات لغة طفلهما الصغير النامي.' },
    optionRationales: [
      { en: 'Correct — talking, singing and reading face to face daily builds infant language.', ar: 'صحيح — كلام وغناء وقراءة وجهاً لوجه يومياً تبني لغة رضيع صغير.' },
      { en: 'Background television is passive and displaces responsive caregiver conversation time.', ar: 'تلفاز خلفي سلبي ويزيح وقت محادثة مقدم رعاية مستجيب تفاعلياً مع طفل.' },
      { en: 'Silence during feeds wastes prime face-to-face communication opportunities daily together.', ar: 'صمت أثناء رضاعات يهدر فرص تواصل وجه لوجه رئيسية يومياً معاً.' },
      { en: 'Recorded sounds lack responsive turn-taking that drives early language learning.', ar: 'أصوات مسجلة تفتقر تبادل أدوار مستجيباً يقود تعلم لغة مبكراً لدى رضيع.' },
    ],
  },
  // quiz-NV-L11-002 — Growth and Development: The Toddler from One to Three Years
  'q-L11-002-01': {
    vignette: { en: 'Growth slows noticeably after the rapid first year of life.', ar: 'نمو يبطئ بوضوح بعد سنة أولى سريعة من عمر طفل صغير.' },
    optionRationales: [
      { en: 'That pace matches infancy, not slower toddler growth after one year.', ar: 'وتيرة تلك تطابق رضاعة لا نمو طفل صغير أبطأ بعد سنة.' },
      { en: 'Such tiny yearly gain would suggest undernutrition needing assessment promptly.', ar: 'زيادة سنوية ضئيلة كهذه تشير نقص تغذية يحتاج تقييماً سريعاً مناسباً جداً.' },
      { en: 'Correct — toddlers typically gain about two to three kilograms each year.', ar: 'صحيح — أطفال صغار يكسبون عادة كيلوغرامين لثلاثة كل سنة نمو طبيعية.' },
      { en: 'That gain would be excessive and risks early childhood obesity.', ar: 'زيادة تلك مفرطة وتخاطر سمنة طفولة مبكرة لدى طفل صغير نامٍ.' },
    ],
  },
  'q-L11-002-02': {
    vignette: { en: 'The soft spot on the toddler head is palpated gently.', ar: 'بقعة لينة برأس طفل صغير تجس بلطف أثناء فحص نمو روتيني.' },
    optionRationales: [
      { en: 'Closure that early would be premature and needs specialist review.', ar: 'إغلاق مبكر كهذا سابق أوانه ويحتاج مراجعة اختصاصي أطفال دقيقة سريعة.' },
      { en: 'Fontanelle persisting that long suggests delayed skull bone fusion problems.', ar: 'يافوخ مستمر طويلاً كهذا يشير مشكلات تأخر اندماج عظم جمجمة طفل.' },
      { en: 'School-age closure is far beyond the normal fontanelle timetable expected.', ar: 'إغلاق عمر مدرسة بعيد جداً جدول يافوخ طبيعي متوقع لدى طفل.' },
      { en: 'Correct — anterior fontanelle normally closes between nine and eighteen months of age.', ar: 'صحيح — يافوخ أمامي ينغلق طبيعياً بين تسعة وثمانية عشر شهراً عمراً.' },
    ],
  },
  'q-L11-002-03': {
    vignette: { en: 'A toddler insists on dressing independently despite shoes on wrong feet.', ar: 'طفل صغير يصر لبساً مستقلاً رغم حذاء بقدمين خاطئتين صباحاً اليوم.' },
    optionRationales: [
      { en: 'Correct — autonomy versus shame and doubt is the toddler Erikson stage.', ar: 'صحيح — استقلالية مقابل خجل وشك مرحلة إريكسون طفل صغير نامٍ مستقل.' },
      { en: 'Trust versus mistrust belongs to infancy and caregiver attachment formation.', ar: 'ثقة مقابل عدم ثقة تنتمي رضاعة وتشكيل تعلق مقدم رعاية مقرب.' },
      { en: 'Industry versus inferiority is the school-age competence stage later on.', ar: 'اجتهاد مقابل دونية مرحلة كفاءة عمر مدرسة لاحقاً بتطور طفل نامٍ.' },
      { en: 'Identity versus role confusion defines adolescence, not toddlerhood independence struggles.', ar: 'هوية مقابل تشوش دور تعرف مراهقة لا صراعات استقلالية طفل صغير.' },
    ],
  },
  'q-L11-002-04': {
    vignette: { en: 'Two-word phrases emerge as vocabulary expands during the second year.', ar: 'عبارات كلمتين تنشأ مع توسع مفردات أثناء سنة ثانية عمر طفل.' },
    optionRationales: [
      { en: 'Five words only would suggest expressive language delay needing assessment.', ar: 'خمس كلمات فقط تشير تأخر لغة تعبيرية يحتاج تقييماً متخصصاً دقيقاً سريعاً.' },
      { en: 'Correct — about fifty words is typical vocabulary at twenty-four months old.', ar: 'صحيح — نحو خمسين كلمة مفردات نموذجية بعمر أربعة وعشرين شهراً كاملة.' },
      { en: 'That vocabulary belongs to an older preschool child, not toddlers.', ar: 'مفردات تلك تنتمي طفل ما قبل مدرسة أكبر لا أطفالاً صغاراً.' },
      { en: 'A thousand words far exceeds expected expressive language at two.', ar: 'ألف كلمة تتجاوز لغة تعبيرية متوقعة بسنتين بكثير لدى طفل صغير.' },
    ],
  },
  'q-L11-002-05': {
    vignette: { en: 'A toddler screams on the shop floor wanting a toy.', ar: 'طفل صغير يصرخ أرضية متجر راغباً لعبة ملونة أمامه الآن فوراً.' },
    optionRationales: [
      { en: 'Shouting back escalates distress and models losing emotional control publicly.', ar: 'صراخ عائد يصعّد ضائقة وينمذج فقدان ضبط عاطفي علناً أمام طفل.' },
      { en: 'Buying the toy rewards tantrums and makes them more likely.', ar: 'شراء لعبة يكافئ نوبات غضب ويجعلها أكثر احتمالاً مستقبلاً لدى طفل.' },
      { en: 'Correct — stay calm, keep the child safe and wait the tantrum out.', ar: 'صحيح — ابقَ هادئاً واحفظ طفلاً آمناً وانتظر نوبة غضب تنتهي طبيعياً.' },
      { en: 'Leaving a toddler alone in a shop is unsafe abandonment.', ar: 'ترك طفل صغير وحيداً بمتجر هجر غير آمن خطير جداً إطلاقاً.' },
    ],
  },
  'q-L11-002-06': {
    vignette: { en: 'Parents wonder whether their toddler is ready for toilet training.', ar: 'والدان يتساءلان هل طفلهما صغير جاهز تدريب مرحاض منزلي يومي مستقل.' },
    optionRationales: [
      { en: 'Exact age alone ignores individual bladder and bowel readiness signs.', ar: 'عمر دقيق وحده يتجاهل علامات جاهزية مثانة وأمعاء فردية طفل صغير.' },
      { en: 'Work schedules suit adults, not child developmental readiness for training.', ar: 'جداول عمل تناسب بالغين لا جاهزية تطورية طفل لتدريب مرحاض يومي.' },
      { en: 'Reading ability is unrelated to sphincter control and toilet interest.', ar: 'قدرة قراءة لا علاقة لها بضبط عضلات عاصرة واهتمام مرحاض منزلي.' },
      { en: 'Correct — staying dry two hours with toilet interest signals training readiness.', ar: 'صحيح — بقاء جافاً ساعتين باهتمام مرحاض يشير جاهزية تدريب طفل صغير.' },
    ],
  },
  'q-L11-002-07': {
    vignette: { en: 'A toddler drinks milk at every meal and snack time.', ar: 'طفل صغير يشرب حليباً بكل وجبة ووقت وجبة خفيفة يومية منزلية.' },
    optionRationales: [
      { en: 'Correct — about two cups daily supports calcium without displacing iron-rich foods.', ar: 'صحيح — نحو كوبين يومياً يدعمان كالسيوم دون إزاحة أطعمة غنية حديداً.' },
      { en: 'Excess milk fills the toddler and causes iron deficiency anaemia.', ar: 'حليب زائد يشبع طفلاً صغيراً ويسبب فقر دم نقص حديد خطيراً.' },
      { en: 'No milk at all risks inadequate calcium for growing bones.', ar: 'غياب حليب كلياً يخاطر كالسيوم غير كافٍ عظاماً نامية طفل صغير.' },
      { en: 'Night-only milk promotes tooth decay and poor daytime nutrition balance.', ar: 'حليب ليلي فقط يعزز تسوس أسنان وتوازن تغذية نهارية ضعيفاً لدى طفل.' },
    ],
  },
  'q-L11-002-08': {
    vignette: { en: 'Snack choices are reviewed for a toddler learning to chew.', ar: 'خيارات وجبة خفيفة تراجع طفلاً صغيراً يتعلم مضغ طعام صلب بأمان.' },
    optionRationales: [
      { en: 'Mashed potato is soft and easily swallowed by toddlers safely.', ar: 'بطاطا مهروسة لينة وسهلة بلع أطفال صغار بأمان عادة دون اختناق.' },
      { en: 'Correct — whole grapes are round and firm, a major toddler choking hazard.', ar: 'صحيح — عنب كامل مستدير وصلب خطر اختناق رئيسي طفل صغير نامٍ.' },
      { en: 'Yoghurt is smooth and poses minimal choking risk for toddlers.', ar: 'زبادي ناعم ويشكل خطر اختناق أدنى أطفال صغار أثناء أكل يومي.' },
      { en: 'Scrambled egg is soft and breaks apart easily when chewed.', ar: 'بيض مخفوق لين ويتفكك بسهولة عند مضغ طفل صغير له بأمان.' },
    ],
  },
  'q-L11-002-09': {
    vignette: { en: 'Bath water safety is discussed during a home safety visit.', ar: 'سلامة ماء استحمام تناقش أثناء زيارة سلامة منزلية لعائلة طفل صغير.' },
    optionRationales: [
      { en: 'That temperature scalds young skin within seconds of contact exposure.', ar: 'حرارة تلك تحرق جلداً صغيراً خلال ثوانٍ تعرض تماس ماء ساخن.' },
      { en: 'Even hotter water causes deep scalds almost instantly in toddlers.', ar: 'ماء أسخن يسبب حروقاً عميقة فوراً تقريباً لدى أطفال صغار حساسين جداً.' },
      { en: 'Correct — keeping water below fifty degrees prevents scald burns in young children.', ar: 'صحيح — إبقاء ماء دون خمسين درجة يمنع حروق سلق أطفال صغار.' },
      { en: 'No limit leaves toddlers exposed to preventable severe scald injuries.', ar: 'غياب حد يترك أطفالاً صغاراً معرضين إصابات سلق شديدة يمكن منعها.' },
    ],
  },
  'q-L11-002-10': {
    vignette: { en: 'Daytime dryness is achieved but nights remain wet for now.', ar: 'جفاف نهاري محقق لكن ليالٍ تبقى مبللة حالياً لدى طفل صغير نامٍ.' },
    optionRationales: [
      { en: 'Night wetting at this age is developmental, not surgical disease.', ar: 'تبليل ليلي بهذا عمر تطوري لا مرض جراحي يحتاج عملية أبداً.' },
      { en: 'Hourly waking exhausts everyone and does not train bladder control.', ar: 'إيقاظ كل ساعة ينهك الجميع ولا يدرب ضبط مثانة طفل صغير.' },
      { en: 'Stopping fluids from noon risks dehydration without curing night wetting.', ar: 'إيقاف سوائل ظهراً يخاطر جفافاً دون شفاء تبليل ليلي طفل صغير نامٍ.' },
      { en: 'Correct — night control often comes later, up to three or four years.', ar: 'صحيح — ضبط ليلي يأتي لاحقاً غالباً حتى ثلاث أو أربع سنوات عمراً.' },
    ],
  },
  'q-L11-002-11': {
    vignette: { en: 'A toddler walks well but has not started running yet.', ar: 'طفل صغير يمشي جيداً لكن لم يبدأ ركضاً بعد حتى الآن.' },
    optionRationales: [
      { en: 'Correct — running usually appears between eighteen and twenty-four months, so review later.', ar: 'صحيح — ركض يظهر عادة بين ثمانية عشر وأربعة وعشرين شهراً فراجع لاحقاً.' },
      { en: 'Brain imaging is not indicated for a normally developing toddler.', ar: 'تصوير دماغ غير مستطب طفلاً صغيراً يتطور طبيعياً دون علامات عصبية شاذة.' },
      { en: 'Absent running alone never diagnoses cerebral palsy in a toddler.', ar: 'غياب ركض وحده لا يشخص شللاً دماغياً أبداً لدى طفل صغير نامٍ.' },
      { en: 'Ignoring movement concerns entirely could miss genuine motor delay signs.', ar: 'تجاهل مخاوف حركة كلياً قد يفوت علامات تأخر حركي حقيقي مهمة سريرياً.' },
    ],
  },
  'q-L11-002-12': {
    vignette: { en: 'New mobility lets the toddler reach cupboards, stairs and water.', ar: 'حركة جديدة تتيح طفلاً صغيراً يصل خزائن وسلالم وماء بمنزل عائلته.' },
    optionRationales: [
      { en: 'Driving lessons belong to adolescence, far beyond toddler anticipatory guidance.', ar: 'دروس قيادة تنتمي مراهقة بعيداً إرشاد استباقي طفل صغير نامٍ تماماً جداً.' },
      { en: 'Correct — childproofing against poisons, stairs and drowning matters most at this age.', ar: 'صحيح — تأمين منزل ضد سموم وسلالم وغرق يهم أكثر بهذا عمر.' },
      { en: 'School readiness comes years later, after preschool development is complete.', ar: 'جاهزية مدرسة تأتي سنوات لاحقاً بعد اكتمال تطور ما قبل مدرسة.' },
      { en: 'Organised sports registration is not a toddler safety priority now.', ar: 'تسجيل رياضة منظمة ليس أولوية سلامة طفل صغير حالياً بأي شكل.' },
    ],
  },
  // quiz-NV-L11-003 — Growth and Development: The Preschool Child from Three to Five Years
  'q-L11-003-01': {
    vignette: { en: 'Preschool growth is steadier and slower than toddler growth patterns.', ar: 'نمو ما قبل مدرسة أثبت وأبطأ أنماط نمو طفل صغير سابقاً.' },
    optionRationales: [
      { en: 'That pace resembles infancy growth, far faster than preschool years.', ar: 'وتيرة تلك تشبه نمو رضاعة أسرع بكثير سنوات ما قبل مدرسة.' },
      { en: 'No growth at all would signal chronic disease needing investigation.', ar: 'غياب نمو كلياً يشير مرضاً مزمناً يحتاج تحقيقاً طبياً دقيقاً سريعاً مناسباً.' },
      { en: 'Such rapid yearly growth does not occur in preschool children.', ar: 'نمو سنوي سريع كهذا لا يحدث أطفال ما قبل مدرسة أصحاء.' },
      { en: 'Correct — preschoolers grow roughly five to seven centimetres and two kilograms yearly.', ar: 'صحيح — أطفال ما قبل مدرسة ينمون نحو خمسة لسبعة سنتيمترات وكيلوغرامين سنوياً.' },
    ],
  },
  'q-L11-003-02': {
    vignette: { en: 'Drawing shapes shows fine motor coordination maturing through preschool years.', ar: 'رسم أشكال يظهر تنسيقاً حركياً دقيقاً ينضج عبر سنوات ما قبل مدرسة.' },
    optionRationales: [
      { en: 'Correct — copying a cross is typically achieved at about four years.', ar: 'صحيح — نسخ صليب يتحقق عادة بعمر أربع سنوات تقريباً لدى طفل.' },
      { en: 'Two-year-olds scribble and imitate lines, not copy crosses accurately yet.', ar: 'أطفال سنتين يخربشون ويقلدون خطوطاً لا ينسخون صلباناً بدقة بعد إطلاقاً.' },
      { en: 'Six years brings far more complex drawing than copying crosses.', ar: 'ست سنوات تجلب رسماً أعقد بكثير نسخ صلبان بسيطة لدى طفل.' },
      { en: 'Eight years is well beyond this early fine motor milestone.', ar: 'ثماني سنوات بعيدة جداً معلم حركي دقيق مبكر هذا لدى طفل.' },
    ],
  },
  'q-L11-003-03': {
    vignette: { en: 'A preschooler plans elaborate pretend games and asks endless questions.', ar: 'طفل ما قبل مدرسة يخطط ألعاب تظاهر متقنة ويسأل أسئلة لا تنتهي.' },
    optionRationales: [
      { en: 'Autonomy versus shame is the earlier toddler independence stage instead.', ar: 'استقلالية مقابل خجل مرحلة استقلال طفل صغير أبكر بدلاً من ذلك.' },
      { en: 'Correct — initiative versus guilt is the preschool Erikson developmental stage.', ar: 'صحيح — مبادرة مقابل ذنب مرحلة إريكسون تطورية ما قبل مدرسة أساسية.' },
      { en: 'Industry versus inferiority belongs to school-age competence building later on.', ar: 'اجتهاد مقابل دونية ينتمي بناء كفاءة عمر مدرسة لاحقاً بتطور طفل.' },
      { en: 'Intimacy versus isolation is a young adult relationship stage entirely.', ar: 'حميمية مقابل عزلة مرحلة علاقة بالغ شاب كلياً بعيدة طفولة مبكرة.' },
    ],
  },
  'q-L11-003-04': {
    vignette: { en: 'A preschooler sets a place at table for an invisible companion.', ar: 'طفل ما قبل مدرسة يضع مكاناً بطاولة رفيقاً غير مرئي متخيلاً يومياً.' },
    optionRationales: [
      { en: 'Imaginary friends are normal play, not a sign of psychosis.', ar: 'أصدقاء خياليون لعب طبيعي لا علامة ذهان لدى طفل ما قبل مدرسة.' },
      { en: 'No medication is needed for healthy imaginative preschool play behaviour.', ar: 'لا دواء لازم سلوك لعب خيالي صحي ما قبل مدرسة طبيعياً.' },
      { en: 'Correct — imaginary friends are common and usually healthy in preschool children.', ar: 'صحيح — أصدقاء خياليون شائعون وصحيون عادة أطفال ما قبل مدرسة نامين.' },
      { en: 'Punishing imagination damages creativity and trust without any benefit whatsoever.', ar: 'معاقبة خيال تضر إبداعاً وثقة دون أي فائدة إطلاقاً لدى طفل صغير.' },
    ],
  },
  'q-L11-003-05': {
    vignette: { en: 'Children assign roles and negotiate rules during group pretend play.', ar: 'أطفال يعينون أدواراً ويتفاوضون قواعد أثناء لعب تظاهر جماعي مشترك منظم.' },
    optionRationales: [
      { en: 'Solitary play only describes much younger infants and toddlers playing.', ar: 'لعب انفرادي فقط يصف رضّعاً وأطفالاً أصغر بكثير يلعبون وحدهم عادة.' },
      { en: 'Onlooker play precedes active group participation in younger toddler children.', ar: 'لعب متفرج يسبق مشاركة جماعية نشطة أطفال صغار أصغر سناً عادة.' },
      { en: 'Competitive team sport demands skills beyond typical four-year-old development levels.', ar: 'رياضة فريق تنافسية تتطلب مهارات فوق مستويات تطور أربع سنوات نموذجية.' },
      { en: 'Correct — cooperative play with roles and rules is typical at four years.', ar: 'صحيح — لعب تعاوني بأدوار وقواعد نموذجي بعمر أربع سنوات طفل نامٍ.' },
    ],
  },
  'q-L11-003-06': {
    vignette: { en: 'Morning routines go better with short clear step-by-step instructions given.', ar: 'روتين صباحي يسير أفضل تعليمات قصيرة واضحة خطوة خطوة معطاة طفلاً.' },
    optionRationales: [
      { en: 'Correct — short two-step instructions suit preschool working memory and attention span.', ar: 'صحيح — تعليمات خطوتين قصيرة تناسب ذاكرة عاملة وانتباه ما قبل مدرسة.' },
      { en: 'Independent full routines overload preschool planning and sequencing abilities greatly.', ar: 'روتين كامل مستقل يثقل قدرات تخطيط وتسلسل ما قبل مدرسة كثيراً جداً.' },
      { en: 'Most preschoolers cannot read lists to follow morning instructions independently.', ar: 'معظم أطفال ما قبل مدرسة لا يقرأون قوائم اتباع تعليمات صباح مستقلاً.' },
      { en: 'Planning a whole day exceeds preschool concept of time understanding.', ar: 'تخطيط يوم كامل يتجاوز فهم مفهوم وقت ما قبل مدرسة نامٍ.' },
    ],
  },
  'q-L11-003-07': {
    vignette: { en: 'Silent sensory problems can undermine learning before school entry begins.', ar: 'مشكلات حسية صامتة قد تقوض تعلماً قبل بدء دخول مدرسة ابتدائية رسمية.' },
    optionRationales: [
      { en: 'Chest imaging is not screening for healthy preschool children routinely.', ar: 'تصوير صدر ليس فحصاً أطفال ما قبل مدرسة أصحاء روتينياً أبداً.' },
      { en: 'Correct — vision and hearing screening is essential at every preschool visit.', ar: 'صحيح — فحص نظر وسمع أساسي بكل زيارة ما قبل مدرسة دورية.' },
      { en: 'Blood group never changes and needs no repeated preschool screening.', ar: 'فصيلة دم لا تتغير أبداً ولا تحتاج فحص ما قبل مدرسة متكرراً.' },
      { en: 'Allergy panels are targeted tests, not universal preschool visit screening.', ar: 'لوحات حساسية فحوص مستهدفة لا فحص زيارة ما قبل مدرسة شاملاً روتينياً.' },
    ],
  },
  'q-L11-003-08': {
    vignette: { en: 'Storytelling vocabulary expands rapidly before starting formal school education soon.', ar: 'مفردات سرد قصص تتوسع بسرعة قبل بدء تعليم مدرسي رسمي قريباً.' },
    optionRationales: [
      { en: 'Fifty words describes a two-year-old toddler vocabulary, not five years.', ar: 'خمسون كلمة تصف مفردات طفل سنتين لا خمس سنوات عمراً كاملة.' },
      { en: 'Two hundred words is far below expected five-year-old expressive vocabulary.', ar: 'مئتا كلمة أقل بكثير مفردات تعبيرية متوقعة خمس سنوات عمر طفل.' },
      { en: 'Correct — five-year-olds typically command about two thousand words or more expressively.', ar: 'صحيح — أطفال خمس سنوات يتقنون نحو ألفي كلمة أو أكثر تعبيرياً.' },
      { en: 'Ten thousand words belongs to much older children and adults.', ar: 'عشرة آلاف كلمة تنتمي أطفالاً أكبر بكثير وبالغين ناضجين لغوياً تماماً تقريباً.' },
    ],
  },
  'q-L11-003-09': {
    vignette: { en: 'Magical thinking colours how preschoolers explain events and avoid trouble.', ar: 'تفكير سحري يلون كيف أطفال ما قبل مدرسة يفسرون أحداثاً ويتجنبون مشكلات.' },
    optionRationales: [
      { en: 'Commanding voices are concerning and need prompt specialist assessment always.', ar: 'أصوات آمرة مقلقة وتحتاج تقييم اختصاصي سريعاً دائماً لدى طفل صغير.' },
      { en: 'Losing walking is regression, a serious neurological red flag sign.', ar: 'فقدان مشي تراجع علامة خطر عصبية خطيرة تحتاج تقييماً عاجلاً دقيقاً.' },
      { en: 'Absent eye contact entirely warrants developmental and autism assessment promptly.', ar: 'غياب تواصل بصري كلياً يستحق تقييماً تطورياً وتوحداً سريعاً متخصصاً دقيقاً مناسباً.' },
      { en: 'Correct — lying to avoid consequences is common normal behaviour at four years.', ar: 'صحيح — كذب تجنب عواقب سلوك طبيعي شائع بعمر أربع سنوات طفل.' },
    ],
  },
  'q-L11-003-10': {
    vignette: { en: 'Delays span drawing, speech clarity and playing with other children.', ar: 'تأخرات تشمل رسماً ووضوح كلام ولعباً أطفالاً آخرين بمدرسة حضانة محلية.' },
    optionRationales: [
      { en: 'Correct — arrange developmental and hearing assessment for delays across multiple domains.', ar: 'صحيح — رتب تقييماً تطورياً وسمعياً تأخرات عبر مجالات متعددة طفل صغير.' },
      { en: 'School cannot fix unassessed multi-domain delay without early intervention support.', ar: 'مدرسة لا تصلح تأخر مجالات متعددة غير مقيم دون دعم تدخل مبكر.' },
      { en: 'Waiting years loses the early intervention window before school entry.', ar: 'انتظار سنوات يفقد نافذة تدخل مبكر قبل دخول مدرسة ابتدائية رسمية.' },
      { en: 'More cartoons replace interaction and worsen speech and social delay.', ar: 'رسوم متحركة أكثر تستبدل تفاعلاً وتفاقم تأخر كلام واجتماعي طفل صغير.' },
    ],
  },
  'q-L11-003-11': {
    vignette: { en: 'A preschooler proudly attempts tasks that often end up messy.', ar: 'طفل ما قبل مدرسة يحاول بفخر مهام تنتهي غالباً فوضوية غير مرتبة.' },
    optionRationales: [
      { en: 'Constantly correcting every attempt breeds guilt and discourages trying new things.', ar: 'تصحيح كل محاولة يولد ذنباً ويثبط تجربة أشياء جديدة لدى طفل صغير.' },
      { en: 'Correct — offering two acceptable choices and praising effort supports healthy initiative.', ar: 'صحيح — عرض خيارين مقبولين ومدح جهد يدعم مبادرة صحية طفل صغير.' },
      { en: 'Doing everything for the child prevents independence and skill practice.', ar: 'فعل كل شيء طفلاً يمنع استقلالية وممارسة مهارات نامية مهمة جداً.' },
      { en: 'Punishing mess teaches fear of trying rather than careful skills.', ar: 'معاقبة فوضى تعلم خوف محاولة بدل مهارات حذرة لدى طفل صغير.' },
    ],
  },
  'q-L11-003-12': {
    vignette: { en: 'School-entry check reviews speech, movement and drawing skills together carefully.', ar: 'فحص دخول مدرسة يراجع كلاماً وحركة ومهارات رسم معاً بعناية دقيقة.' },
    optionRationales: [
      { en: 'Asking many questions shows curiosity typical of healthy five-year-olds everywhere.', ar: 'سؤال أسئلة كثيرة يظهر فضولاً نموذجياً أطفال خمس سنوات أصحاء بكل مكان.' },
      { en: 'Hopping on one foot is an expected gross motor milestone.', ar: 'قفز قدم واحدة معلم حركي كبير متوقع بعمر خمس سنوات طفل.' },
      { en: 'Correct — speech unintelligible to strangers at five years needs speech referral.', ar: 'صحيح — كلام غير مفهوم غرباء بخمس سنوات يحتاج إحالة نطق متخصصة.' },
      { en: 'Drawing a person shows fine motor and cognitive progress reassuringly.', ar: 'رسم شخص يظهر تقدماً حركياً دقيقاً ومعرفياً مطمئناً لدى طفل صغير نامٍ.' },
    ],
  },
  // quiz-NV-L11-004 — Growth and Development: The School-Age Child from Six to Twelve Years
  'q-L11-004-01': {
    vignette: { en: 'Steady growth continues through primary school before the pubertal spurt.', ar: 'نمو ثابت يستمر عبر مدرسة ابتدائية قبل طفرة بلوغ سريعة لاحقة.' },
    optionRationales: [
      { en: 'Correct — school-age children grow about five centimetres a year before puberty.', ar: 'صحيح — أطفال عمر مدرسة ينمون نحو خمسة سنتيمترات سنة قبل بلوغ.' },
      { en: 'That pace resembles pubertal spurt growth, not steady school-age years.', ar: 'وتيرة تلك تشبه نمو طفرة بلوغ لا سنوات عمر مدرسة ثابتة.' },
      { en: 'Such slow growth would suggest chronic illness or endocrine disorder.', ar: 'نمو بطيء كهذا يشير مرضاً مزمناً أو اضطراب غدد صماء خطيراً.' },
      { en: 'Children grow continuously; growth never pauses until puberty begins later.', ar: 'أطفال ينمون باستمرار ونمو لا يتوقف أبداً حتى بدء بلوغ لاحقاً.' },
    ],
  },
  'q-L11-004-02': {
    vignette: { en: 'New back teeth appear without any baby tooth falling out.', ar: 'أسنان خلفية جديدة تظهر دون سقوط أي سن لبني طفل صغير.' },
    optionRationales: [
      { en: 'Incisors are front teeth; molars erupt at the back instead.', ar: 'قواطع أسنان أمامية وأضراس تبرز خلفاً بدلاً من ذلك بفم طفل.' },
      { en: 'Correct — first permanent molars erupt behind the last primary tooth around six.', ar: 'صحيح — أضراس دائمة أولى تبرز خلف آخر سن لبني حول ست سنوات.' },
      { en: 'Newborns have no erupted permanent molars at birth normally ever.', ar: 'مواليد جدد لا أضراس دائمة بارزة عند ولادة طبيعياً أبداً إطلاقاً.' },
      { en: 'Waiting beyond twelve misses molars that erupted years earlier already.', ar: 'انتظار بعد اثنتي عشرة يفوت أضراساً برزت سنوات أبكر أصلاً بفم طفل.' },
    ],
  },
  'q-L11-004-03': {
    vignette: { en: 'Mastering schoolwork and friendships builds confidence in this age group.', ar: 'إتقان عمل مدرسي وصداقات يبني ثقة بهذه فئة عمرية مدرسية نامية.' },
    optionRationales: [
      { en: 'Trust versus mistrust is the infancy attachment stage long past.', ar: 'ثقة مقابل عدم ثقة مرحلة تعلق رضاعة ماضية منذ زمن طويل.' },
      { en: 'Autonomy versus shame belongs to toddler independence struggles earlier on.', ar: 'استقلالية مقابل خجل تنتمي صراعات استقلال طفل صغير أبكر بتطور نامٍ.' },
      { en: 'Correct — industry versus inferiority is the school-age Erikson developmental stage.', ar: 'صحيح — اجتهاد مقابل دونية مرحلة إريكسون تطورية عمر مدرسة أساسية مهمة.' },
      { en: 'Generativity versus stagnation concerns middle-aged adults guiding younger generations onward.', ar: 'إنتاجية مقابل ركود تخص بالغين متوسطي عمر يوجهون أجيالاً أصغر لاحقاً.' },
    ],
  },
  'q-L11-004-04': {
    vignette: { en: 'Pouring water between glasses no longer fools the school-age child.', ar: 'صب ماء بين أكواب لم يعد يخدع طفل عمر مدرسة ذكياً.' },
    optionRationales: [
      { en: 'Abstract theoretical reasoning develops later, during adolescence formal operations stage.', ar: 'استدلال نظري مجرد يتطور لاحقاً أثناء مرحلة عمليات شكلية مراهقة ناضجة.' },
      { en: 'Imitating sounds is infant behaviour, far below school-age cognition levels.', ar: 'تقليد أصوات سلوك رضيع أقل بكثير مستويات معرفة عمر مدرسة نامية.' },
      { en: 'School-age children can take another viewpoint, unlike egocentric preschool thinking.', ar: 'أطفال عمر مدرسة يأخذون وجهة نظر أخرى بخلاف تفكير ما قبل مدرسة متمركز.' },
      { en: 'Correct — concrete operations allow classifying objects and understanding conservation of quantity.', ar: 'صحيح — عمليات ملموسة تتيح تصنيف أشياء وفهم حفظ كمية مادة ثابتة.' },
    ],
  },
  'q-L11-004-05': {
    vignette: { en: 'Tiredness in class prompts review of the child sleep routine.', ar: 'تعب بصف يدفع مراجعة روتين نوم طفل مدرسة ابتدائية يومي منتظم.' },
    optionRationales: [
      { en: 'Correct — nine to eleven hours nightly is recommended sleep at nine years.', ar: 'صحيح — تسع لإحدى عشرة ساعة ليلياً نوم موصى به بتسع سنوات.' },
      { en: 'So little sleep impairs learning, mood and growth in children.', ar: 'نوم قليل كهذا يضعف تعلماً ومزاجاً ونمواً لدى أطفال عمر مدرسة.' },
      { en: 'That much sleep suits toddlers, exceeding school-age nightly sleep needs.', ar: 'نوم كثير كهذا يناسب أطفالاً صغاراً متجاوزاً احتياجات نوم عمر مدرسة ليلية.' },
      { en: 'Seven hours leaves most nine-year-olds chronically sleep deprived at school.', ar: 'سبع ساعات تترك معظم أطفال تسع سنوات محرومي نوم مزمناً بمدرسة.' },
    ],
  },
  'q-L11-004-06': {
    vignette: { en: 'A previously attentive pupil suddenly misses instructions in class daily.', ar: 'تلميذ منتبه سابقاً يفوت تعليمات بصف يومياً فجأة دون سبب واضح.' },
    optionRationales: [
      { en: 'Diabetes causes thirst and polyuria, not isolated classroom inattention first.', ar: 'سكري يسبب عطشاً وبوالاً لا عدم انتباه صف معزولاً أولاً عادة.' },
      { en: 'Correct — check hearing first; subtle hearing loss often masquerades as inattention.', ar: 'صحيح — افحص سمعاً أولاً ففقدان سمع خفي يتنكر عدم انتباه غالباً.' },
      { en: 'Anaemia alone is a less likely first explanation than hearing.', ar: 'فقر دم وحده تفسير أول أقل احتمالاً سمع لدى طفل مدرسة.' },
      { en: 'Vision problems matter now, not only at twelve years old.', ar: 'مشكلات نظر تهم الآن لا بعمر اثنتي عشرة سنة فقط إطلاقاً.' },
    ],
  },
  'q-L11-004-07': {
    vignette: { en: 'Car seat safety is reviewed for a primary school child passenger.', ar: 'سلامة مقعد سيارة تراجع راكب طفل مدرسة ابتدائية صغير نامٍ يومياً.' },
    optionRationales: [
      { en: 'Rear-facing infant seats are far too small for seven-year-old children.', ar: 'مقاعد رضيع خلفية الاتجاه صغيرة جداً أطفال سبع سنوات نامين أكبر.' },
      { en: 'No restraint leaves the child unprotected in any crash impact.', ar: 'غياب قيد يترك طفلاً غير محمي بأي صدمة حادث سيارة خطيرة.' },
      { en: 'Correct — a booster seat positions adult belts correctly until the child grows taller.', ar: 'صحيح — مقعد معزز يضع أحزمة بالغين صح حتى نمو طفل أطول كفاية.' },
      { en: 'Lap belt alone rides over the abdomen and injures organs.', ar: 'حزام حضن وحده يركب فوق بطن ويصيب أعضاء داخلية بحادث سيارة.' },
    ],
  },
  'q-L11-004-08': {
    vignette: { en: 'Screen time is displacing outdoor play after school each day.', ar: 'وقت شاشة يزيح لعباً خارجياً بعد مدرسة كل يوم لدى طفل نامٍ.' },
    optionRationales: [
      { en: 'Ten minutes falls far short of daily activity needs children.', ar: 'عشر دقائق تقصر كثيراً احتياجات نشاط يومي أطفال عمر مدرسة نامين.' },
      { en: 'Three hours daily exceeds guidance and is unrealistic for families.', ar: 'ثلاث ساعات يومياً تتجاوز إرشاداً وغير واقعية عائلات مشغولة عادة يومياً.' },
      { en: 'Activity requirements exist because inactivity harms heart, bone and mood.', ar: 'متطلبات نشاط موجودة لأن خمولاً يضر قلباً وعظماً ومزاج طفل نامٍ.' },
      { en: 'Correct — at least sixty minutes daily moderate-to-vigorous activity supports school-age health.', ar: 'صحيح — ستون دقيقة يومياً على الأقل نشاطاً متوسطاً لقوي يدعم صحة عمر مدرسة.' },
    ],
  },
  'q-L11-004-09': {
    vignette: { en: 'An older primary child undresses for examination behind a curtain.', ar: 'طفل ابتدائي أكبر يخلع ملابس فحصاً خلف ستارة عيادة أطفال محلية.' },
    optionRationales: [
      { en: 'Correct — examining and interviewing with privacy and consent respects developing autonomy.', ar: 'صحيح — فحص ومقابلة بخصوصية وموافقة يحترمان استقلالية نامية طفل عمر مدرسة.' },
      { en: 'Discussing results before friends humiliates and breaches child confidentiality badly.', ar: 'مناقشة نتائج أمام أصدقاء تهين وتخرق سرية طفل بشكل سيئ جداً.' },
      { en: 'Refusing to speak to the child silences their own health voice.', ar: 'رفض كلام طفلاً يسكت صوت صحته الخاص بتقييم سريري مهم جداً.' },
      { en: 'Sharing notes with classmates is a serious confidentiality breach always.', ar: 'مشاركة ملاحظات زملاء صف خرق سرية خطير دائماً بأي بيئة رعاية.' },
    ],
  },
  'q-L11-004-10': {
    vignette: { en: 'Secondary bedwetting arrives with falling marks and social withdrawal together.', ar: 'تبول ليلي ثانوي يصل علامات هابطة وانسحاباً اجتماعياً معاً لدى طفل مدرسة.' },
    optionRationales: [
      { en: 'New bedwetting with withdrawal is not normal development at ten.', ar: 'تبول ليلي جديد بانسحاب ليس تطوراً طبيعياً بعمر عشر سنوات طفل.' },
      { en: 'Correct — consider psychosocial stress or bullying, plus physical causes, first together.', ar: 'صحيح — اعتبر إجهاداً نفسياً اجتماعياً أو تنمراً مع أسباب جسدية أولاً معاً.' },
      { en: 'Labelling attention seeking dismisses distress that needs exploring sensitively first.', ar: 'وصف سعي انتباه يرفض ضائقة تحتاج استكشافاً حساساً أولاً لدى طفل متألم.' },
      { en: 'Laziness explains neither secondary enuresis nor sudden academic decline together.', ar: 'كسل لا يفسر تبولاً ثانوياً ولا انخفاضاً أكاديمياً مفاجئاً معاً لدى طفل.' },
    ],
  },
  'q-L11-004-11': {
    vignette: { en: 'Growth chart lines are compared across several school health visits.', ar: 'خطوط مخطط نمو تقارن عبر زيارات صحة مدرسية عدة متتابعة زمنياً بعناية.' },
    optionRationales: [
      { en: 'Following one centile steadily is healthy consistent growth over time.', ar: 'اتباع مئوي واحد بثبات نمو صحي متسق عبر وقت طفل نامٍ.' },
      { en: 'Pubertal growth spurt is expected acceleration, not a warning sign.', ar: 'طفرة نمو بلوغ تسارع متوقع لا علامة تحذير صحية خطيرة أبداً.' },
      { en: 'Correct — crossing two centile lines downwards needs assessment for underlying illness.', ar: 'صحيح — عبور خطي مئويين نزولاً يحتاج تقييماً مرضاً كامناً محتملاً خطيراً جداً.' },
      { en: 'That yearly weight gain is normal for school-age children generally.', ar: 'زيادة وزن سنوية تلك طبيعية أطفال عمر مدرسة عموماً دون قلق.' },
    ],
  },
  'q-L11-004-12': {
    vignette: { en: 'Rapid adolescent growth can worsen an unnoticed spinal curvature quickly.', ar: 'نمو مراهقة سريع قد يفاقم انحناء عمود فقري غير ملحوظ بسرعة.' },
    optionRationales: [
      { en: 'Toddler screening misses curves that progress during adolescent growth spurts.', ar: 'فحص طفل صغير يفوت انحناءات تتقدم أثناء طفرات نمو مراهقة سريعة.' },
      { en: 'Waiting for symptoms delays bracing while curvature may still progress.', ar: 'انتظار أعراض يؤخر دعامة بينما انحناء قد ما زال يتقدم بسرعة.' },
      { en: 'Never screening abandons early detection where services offer it routinely.', ar: 'غياب فحص أبداً يتخلى كشفاً مبكراً حيث خدمات تعرضه روتينياً منتظماً.' },
      { en: 'Correct — screening around ten to twelve years matters where the service provides it.', ar: 'صحيح — فحص حول عشر لاثنتي عشرة سنة يهم حيث خدمة توفره.' },
    ],
  },
  // quiz-NV-L11-005 — Adolescent Growth and Development: Puberty and Identity
  'q-L11-005-01': {
    vignette: { en: 'Early pubertal changes are discussed sensitively with a young girl.', ar: 'تغيرات بلوغ مبكرة تناقش بحساسية فتاة صغيرة نامية بعيادة أطفال محلية.' },
    optionRationales: [
      { en: 'Menarche comes later, after breast development and growth spurt progress.', ar: 'حيض أول يأتي لاحقاً بعد تطور ثدي وتقدم طفرة نمو جسم.' },
      { en: 'Correct — breast budding is usually the first sign of puberty in girls.', ar: 'صحيح — تبرعم ثدي عادة علامة أولى بلوغ لدى فتيات ناميات صغيرات.' },
      { en: 'Pubic hair usually follows breast budding in typical female puberty.', ar: 'شعر عانة يتبع تبرعم ثدي عادة ببلوغ أنثوي نموذجي متسلسل طبيعياً.' },
      { en: 'Axillary hair appears later still, well after breast budding begins.', ar: 'شعر إبط يظهر لاحقاً أكثر بعد بدء تبرعم ثدي بزمن واضح.' },
    ],
  },
  'q-L11-005-02': {
    vignette: { en: 'A boy wonders which change signals puberty has started for him.', ar: 'فتى يتساءل أي تغير يشير بدء بلوغ له شخصياً قريباً جداً.' },
    optionRationales: [
      { en: 'Voice change is a later pubertal event in adolescent boys.', ar: 'تغير صوت حدث بلوغ لاحق لدى فتيان مراهقين نامين أكبر سناً.' },
      { en: 'Facial hair appears late, near the end of male puberty.', ar: 'شعر وجه يظهر متأخراً قرب نهاية بلوغ ذكري كامل تقريباً عادة.' },
      { en: 'Correct — testicular enlargement is the first sign of puberty in boys.', ar: 'صحيح — تضخم خصية علامة أولى بلوغ لدى فتيان نامين صغار عادة.' },
      { en: 'Growth spurt follows testicular enlargement in the male pubertal sequence.', ar: 'طفرة نمو تتبع تضخم خصية بتسلسل بلوغ ذكري طبيعي متدرج زمنياً.' },
    ],
  },
  'q-L11-005-03': {
    vignette: { en: 'Experimenting with styles and values occupies the adolescent mind daily.', ar: 'تجريب أنماط وقيم يشغل عقل مراهق يومياً أثناء نمو هوية شخصية.' },
    optionRationales: [
      { en: 'Industry versus inferiority is the earlier school-age competence stage instead.', ar: 'اجتهاد مقابل دونية مرحلة كفاءة عمر مدرسة أبكر بدلاً من ذلك.' },
      { en: 'Intimacy versus isolation follows identity formation in young adult years.', ar: 'حميمية مقابل عزلة تتبع تشكيل هوية بسنوات بالغ شاب لاحقة عادة.' },
      { en: 'Autonomy versus shame belongs to toddlerhood independence struggles long past.', ar: 'استقلالية مقابل خجل تنتمي صراعات استقلال طفولة صغيرة ماضية منذ زمن.' },
      { en: 'Correct — identity versus role confusion is the adolescent Erikson developmental stage.', ar: 'صحيح — هوية مقابل تشوش دور مرحلة إريكسون تطورية مراهقة أساسية مهمة.' },
    ],
  },
  'q-L11-005-04': {
    vignette: { en: 'Parents ask when periods might start after breast development began.', ar: 'والدان يسألان متى حيض قد يبدأ بعد بدء تطور ثدي ابنتهما.' },
    optionRationales: [
      { en: 'Correct — menarche usually follows breast budding by about two to two-and-a-half years.', ar: 'صحيح — حيض أول يتبع تبرعم ثدي بنحو سنتين لسنتين ونصف عادة.' },
      { en: 'Two months is far too soon after thelarche for menarche.', ar: 'شهران مبكر جداً بعد تبرعم ثدي لحيض أول لدى فتاة نامية.' },
      { en: 'Six years delay would suggest pubertal disorder needing endocrine assessment.', ar: 'تأخر ست سنوات يشير اضطراب بلوغ يحتاج تقييم غدد صماء متخصصاً.' },
      { en: 'Same-week menarche never follows initial breast budding in normal puberty.', ar: 'حيض أسبوع نفسه لا يتبع تبرعم ثدي أولياً أبداً ببلوغ طبيعي.' },
    ],
  },
  'q-L11-005-05': {
    vignette: { en: 'A teenager feels every classmate notices a small spot today.', ar: 'مراهق يشعر كل زميل صف يلاحظ بقعة صغيرة اليوم بوجهه المحرج.' },
    optionRationales: [
      { en: 'Personal fable is invulnerability belief, not feeling watched by everyone.', ar: 'خرافة شخصية اعتقاد حصانة لا شعور مراقبة الجميع مراهقاً محرجاً اجتماعياً.' },
      { en: 'Correct — imaginary audience is believing everyone watches and judges the adolescent.', ar: 'صحيح — جمهور خيالي اعتقاد الجميع يراقب ويحكم مراهقاً باستمرار يومياً تقريباً.' },
      { en: 'Concrete operations describe school-age logical thinking, not adolescent self-consciousness feelings.', ar: 'عمليات ملموسة تصف تفكيراً منطقياً عمر مدرسة لا مشاعر وعي ذاتي مراهق.' },
      { en: 'Infant egocentrism cannot take viewpoints, unlike adolescent imaginary audience beliefs.', ar: 'تمركز رضيع لا يأخذ وجهات نظر بخلاف اعتقادات جمهور خيالي مراهق.' },
    ],
  },
  'q-L11-005-06': {
    vignette: { en: 'Heavy periods and growth together raise nutritional needs in adolescence.', ar: 'حيض غزير ونمو معاً يرفعان احتياجات تغذية بمراهقة فتاة نامية سريعاً.' },
    optionRationales: [
      { en: 'Sodium need does not rise specifically because of menstrual losses.', ar: 'حاجة صوديوم لا ترتفع تحديداً بسبب فقدان حيض شهري منتظم متكرر.' },
      { en: 'Fluoride supports teeth, unrelated to menstrual blood loss replacement needs.', ar: 'فلورايد يدعم أسناناً لا علاقة له باحتياجات تعويض فقدان دم حيض.' },
      { en: 'Correct — iron need rises most in adolescent girls because of menstruation.', ar: 'صحيح — حاجة حديد ترتفع أكثر فتيات مراهقات بسبب حيض شهري منتظم.' },
      { en: 'Vitamin K supports clotting but is not lost with periods.', ar: 'فيتامين كاف يدعم تخثراً لكن لا يفقد بحيض شهري منتظم أبداً.' },
    ],
  },
  'q-L11-005-07': {
    vignette: { en: 'Late nights and early school starts leave a teenager exhausted.', ar: 'ليالٍ متأخرة وبدايات مدرسة مبكرة تترك مراهقاً منهكاً متعباً يومياً باستمرار.' },
    optionRationales: [
      { en: 'So little sleep causes chronic deficit harming learning and mood.', ar: 'نوم قليل كهذا يسبب عجزاً مزمناً يضر تعلماً ومزاج مراهق نامٍ.' },
      { en: 'Twelve hours exceeds typical adolescent sleep need on school nights.', ar: 'اثنتا عشرة ساعة تتجاوز حاجة نوم مراهق نموذجية ليالي مدرسة عادية.' },
      { en: 'Four hours is severe deprivation, dangerous for health and safety.', ar: 'أربع ساعات حرمان شديد خطير صحة وسلامة مراهق نامٍ صغير جداً.' },
      { en: 'Correct — adolescents typically need eight to ten hours of sleep nightly.', ar: 'صحيح — مراهقون يحتاجون عادة ثماني لعشر ساعات نوم ليلياً منتظماً كافياً.' },
    ],
  },
  'q-L11-005-08': {
    vignette: { en: 'A teenager sits silent beside a parent in clinic today.', ar: 'مراهق يجلس صامتاً بجانب والد بعيادة اليوم دون كلام تقريباً إطلاقاً.' },
    optionRationales: [
      { en: 'Correct — open, normalising questions asked privately open adolescent conversation best.', ar: 'صحيح — أسئلة مفتوحة مطبعة خصوصياً تفتح محادثة مراهق أفضل شكل ممكن.' },
      { en: 'Interviewing only the parent silences the adolescent own health concerns.', ar: 'مقابلة والد فقط تسكت مخاوف صحة مراهق الخاصة المهمة سريرياً جداً.' },
      { en: 'Lectures on risks close down trust and honest adolescent disclosure.', ar: 'محاضرات مخاطر تغلق ثقة وإفصاح مراهق صادقاً عن صحته الخاصة حساسة.' },
      { en: 'Demanding eye contact feels confrontational and increases adolescent guardedness further.', ar: 'مطالبة تواصل بصري تبدو مواجهة وتزيد تحفظ مراهق أكثر بعيادة حساسة.' },
    ],
  },
  'q-L11-005-09': {
    vignette: { en: 'Risky dares feel safe to a teenager convinced of invulnerability.', ar: 'تحديات خطيرة تبدو آمنة مراهقاً مقتنعاً حصانة شخصية كاملة ضد أذى.' },
    optionRationales: [
      { en: 'Feeling watched is imaginary audience, not the personal fable belief.', ar: 'شعور مراقبة جمهور خيالي لا اعتقاد خرافة شخصية مراهق نامٍ متهور.' },
      { en: 'Correct — personal fable belief says harm happens to others, not me.', ar: 'صحيح — اعتقاد خرافة شخصية يقول أذى يحدث آخرين لا لي أبداً.' },
      { en: 'Believing rules fair does not drive invulnerability-based risk taking behaviour.', ar: 'اعتقاد قواعد عادلة لا يقود سلوك مخاطرة قائم حصانة شخصية وهمية.' },
      { en: 'Adolescents often question adult authority rather than believe adults always.', ar: 'مراهقون يشككون سلطة بالغين غالباً بدل تصديق بالغين دائماً بكل شيء.' },
    ],
  },
  'q-L11-005-10': {
    vignette: { en: 'No pubertal changes have appeared despite reaching mid-teenage years already.', ar: 'لا تغيرات بلوغ ظهرت رغم بلوغ سنوات مراهقة متوسطة أصلاً حتى الآن.' },
    optionRationales: [
      { en: 'Simple reassurance misses causes of delayed puberty needing timely treatment.', ar: 'طمأنة بسيطة تفوت أسباب بلوغ متأخر تحتاج علاجاً بوقته مناسباً دقيقاً.' },
      { en: 'Weight advice alone ignores hormonal causes of absent pubertal development.', ar: 'نصيحة وزن وحدها تتجاهل أسباباً هرمونية غياب تطور بلوغ فتاة مراهقة.' },
      { en: 'Correct — absent breast development by fourteen needs endocrine assessment referral promptly.', ar: 'صحيح — غياب تطور ثدي بأربعة عشر يحتاج إحالة تقييم غدد صماء سريعاً.' },
      { en: 'Waiting until adulthood loses bone, growth and psychosocial intervention windows.', ar: 'انتظار حتى بلوغ راشد يفقد نوافذ تدخل عظم ونمو ونفسي اجتماعي.' },
    ],
  },
  'q-L11-005-11': {
    vignette: { en: 'A teenager discloses self-harm and begs for complete secrecy today.', ar: 'مراهق يفصح إيذاء ذات ويرجو سرية كاملة اليوم بعيادة أطفال حساسة.' },
    optionRationales: [
      { en: 'Promising secrecy leaves serious harm risk unmanaged and the adolescent unprotected.', ar: 'وعد سرية يترك خطر أذى خطيراً غير مدار ومراهقاً غير محمي.' },
      { en: 'Ignoring disclosure abandons a young person at risk of harm.', ar: 'تجاهل إفصاح يهجر شخصاً صغيراً معرض خطر أذى خطير محتمل قريباً.' },
      { en: 'Telling the whole class breaches privacy and destroys trust completely.', ar: 'إخبار صف كامل يخرق خصوصية ويدمر ثقة مراهق كلياً بشكل خطير.' },
      { en: 'Correct — explain confidentiality limits and involve the team to keep them safe.', ar: 'صحيح — اشرح حدود سرية وأشرك فريقاً إبقاء مراهق آمناً محمياً جيداً.' },
    ],
  },
  'q-L11-005-12': {
    vignette: { en: 'Pubertal progress is reviewed for a boy in mid-adolescence today.', ar: 'تقدم بلوغ يراجع فتى بمنتصف مراهقة اليوم بعيادة أطفال محلية هادئة.' },
    optionRationales: [
      { en: 'Correct — no testicular enlargement by fourteen years suggests pubertal delay needing assessment.', ar: 'صحيح — غياب تضخم خصية بأربعة عشر عاماً يشير تأخر بلوغ يحتاج تقييماً.' },
      { en: 'Voice change at fourteen is normal mid-pubertal progression in boys.', ar: 'تغير صوت بأربعة عشر تقدم منتصف بلوغ طبيعي لدى فتيان مراهقين.' },
      { en: 'Pubic hair at thirteen falls within normal male pubertal timing.', ar: 'شعر عانة بثلاثة عشر يقع توقيت بلوغ ذكري طبيعي متوقع عادة.' },
      { en: 'Growth spurt at fourteen is expected during male puberty progression.', ar: 'طفرة نمو بأربعة عشر متوقعة أثناء تقدم بلوغ ذكري طبيعي متسلسل.' },
    ],
  },
};
