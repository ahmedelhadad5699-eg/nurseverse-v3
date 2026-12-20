/**
 * Phase 127 question depth, batch 127 — quiz-NV-L04-015 (Abdominal Assessment — Practice Questions), quiz-NV-L04-016 (Musculoskeletal Assessment — Practice Questions), quiz-NV-L04-017 (Skin Assessment and Lesion Description — Practice Questions), quiz-NV-L04-018 (Assessing Peripheral Pulses and Oedema — Practice Questions), quiz-NV-L04-019 (Focused Versus Comprehensive Assessment — Practice Questions), quiz-NV-L04-020 (Assessing the Older Adult — Practice Questions).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH127_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L04-015 — Abdominal Assessment — Practice Questions
  'q-L04-015-01': {
    vignette: { en: 'Abdominal assessment sequence planned before nurse touches patient abdomen.', ar: 'تسلسل تقييم بطن يخطط قبل لمس ممرضة بطن مريض.' },
    optionRationales: [
      { en: 'deep palpation stimulates bowel changes sounds guarding assessment', ar: 'جس عميق ينبه أمعاء يغير أصواتاً حماية تقييم' },
      { en: 'percussion tapping bowel changes sounds before auscultation listening', ar: 'قرع نقر أمعاء يغير أصواتاً قبل تسمع سماع' },
      { en: 'routine auscultation regardless pain bowel sound baseline assessment', ar: 'تسمع روتيني بغض ألم تقييم خط أساس صوت أمعاء' },
      { en: 'Correct — auscultation before percussion palpation preserves true bowel sounds', ar: 'صحيح — تسمع قبل قرع جس يحفظ أصوات أمعاء حقيقية' },
    ],
  },
  'q-L04-015-02': {
    vignette: { en: 'Abdominal wall relaxation position patient examination couch knees supported.', ar: 'وضع إرخاء جدار بطن أريكة فحص مريض ركب مدعومة.' },
    optionRationales: [
      { en: 'Correct — supine knees bent releases rectus tension palpation reliable', ar: 'صحيح — مستلقٍ ركب مثنية يحرر توتر مستقيمة جس موثوق' },
      { en: 'standing upright abdominal muscles tense guarding palpation difficult', ar: 'وقوف منتصب عضلات بطن متوترة حماية جس صعب' },
      { en: 'prone face down abdomen compressed inaccessible palpation examination', ar: 'منبطح وجه أسفل بطن مضغوط غير متاح جس فحص' },
      { en: 'sitting forward flexed trunk compresses abdomen muscles tense', ar: 'جلوس أمام جذع مثني يضغط بطناً عضلات متوترة' },
    ],
  },
  'q-L04-015-03': {
    vignette: { en: 'Tympanic percussion note abdomen gas filled bowel loops examination.', ar: 'نغمة قرع طبلية بطن حلقات أمعاء مملوءة غاز فحص.' },
    optionRationales: [
      { en: 'solid organ dull short percussion note not tympany', ar: 'عضو صلب نغمة قرع باهتة قصيرة لا طبلية' },
      { en: 'Correct — gas hollow bowel drum like tympanic percussion note', ar: 'صحيح — غاز أمعاء مجوفة نغمة قرع طبلية تشبه طبلاً' },
      { en: 'free fluid dullness shifting position not tympanic note', ar: 'سائل حر بلادة تنتقل وضعاً لا نغمة طبلية' },
      { en: 'full bladder suprapubic dullness fluid filled organ percussion', ar: 'مثانة ممتلئة بلادة فوق عانة عضو مملوء سائل' },
    ],
  },
  'q-L04-015-04': {
    vignette: { en: 'Right upper quadrant percussion liver area abdominal examination finding.', ar: 'قرع ربع أيمن علوي منطقة كبد نتيجة فحص بطن.' },
    optionRationales: [
      { en: 'tympany liver abnormal gas hollow viscus note instead', ar: 'طبلية كبد غير طبيعية غاز أحشاء مجوفة نغمة بدلاً' },
      { en: 'fluid wave ascites test not normal liver percussion', ar: 'موجة سائل فحص استسقاء لا قرع كبد طبيعي' },
      { en: 'Correct — dullness solid liver normal right upper quadrant percussion', ar: 'صحيح — بلادة كبد صلب قرع ربع أيمن علوي طبيعي' },
      { en: 'shifting dullness ascites free fluid abnormal percussion finding', ar: 'بلادة منتقلة استسقاء سائل حر نتيجة قرع غير طبيعية' },
    ],
  },
  'q-L04-015-05': {
    vignette: { en: 'High pitched rushing bowel sounds cramping abdominal pain patient.', ar: 'أصوات أمعاء عالية مندفعة ألم بطن مغصي مريض اليوم.' },
    optionRationales: [
      { en: 'paralytic ileus absent diminished bowel sounds silent abdomen', ar: 'شلل معوي أصوات أمعاء غائبة منقصة بطن صامت' },
      { en: 'normal digestion soft intermittent gurgles no cramping pain', ar: 'هضم طبيعي قرقرة ناعمة متقطعة لا ألم مغصي' },
      { en: 'peritonitis rigid abdomen absent sounds severe constant pain', ar: 'التهاب صفاق بطن صلب أصوات غائبة ألم ثابت شديد' },
      { en: 'Correct — obstruction narrowed lumen high pitched rushes cramping pain', ar: 'صحيح — انسداد تجويف ضيق اندفاعات عالية ألم مغصي نمط' },
    ],
  },
  'q-L04-015-06': {
    vignette: { en: 'Distended silent abdomen prolonged listening no bowel sounds heard.', ar: 'بطن منتفخ صامت سماع مطول لا أصوات أمعاء مسموعة.' },
    optionRationales: [
      { en: 'Correct — report withhold oral intake ileus obstruction review pending', ar: 'صحيح — أبلغ احجب تناولاً فموياً شلل انسداد مراجعة معلقة' },
      { en: 'laxative suspected obstruction ileus worsens distension perforation risk', ar: 'ملين انسداد شلل مشتبه يفاقم انتفاخاً خطر ثقب' },
      { en: 'large meal stimulates obstructed bowel vomiting aspiration distension', ar: 'وجبة كبيرة تنبه أمعاء مسدودة قيء استنشاق انتفاخ' },
      { en: 'documenting normal falsifies silent distended abdomen dangerous finding', ar: 'توثيق طبيعي يزيف بطناً صامتاً منتفخاً نتيجة خطيرة' },
    ],
  },
  'q-L04-015-07': {
    vignette: { en: 'Abdominal guarding disappears patient distracted conversation examination palpation finding.', ar: 'حماية بطن تختفي مريض مشتت محادثة نتيجة جس فحص.' },
    optionRationales: [
      { en: 'involuntary rigidity persists distraction peritoneal inflammation board like', ar: 'صلابة لا إرادية تستمر تشتيتاً التهاب صفاق تشبه لوحاً' },
      { en: 'Correct — voluntary guarding conscious expected pain disappears distraction relaxation', ar: 'صحيح — حماية إرادية ألم متوقع واعٍ تختفي تشتيتاً إرخاء' },
      { en: 'rebound tenderness pain release pressure peritoneal irritation sign', ar: 'إيلام ارتدادي ألم تحرير ضغط علامة تهيج صفاق' },
      { en: 'hernia protrusion cough impulse not guarding distraction pattern', ar: 'فتق بروز دفعة سعال لا نمط حماية تشتيت' },
    ],
  },
  'q-L04-015-08': {
    vignette: { en: 'Shifting dullness percussion patient turns side abdominal fluid assessment.', ar: 'بلادة منتقلة قرع مريض يدور جانباً تقييم سائل بطن.' },
    optionRationales: [
      { en: 'full stomach epigastric dullness food fluid not shifting', ar: 'معدة ممتلئة بلادة شرسوفية طعام سائل لا منتقلة' },
      { en: 'normal liver fixed right dullness does not shift', ar: 'كبد طبيعي بلادة يمنى ثابتة لا تنتقل أبداً' },
      { en: 'Correct — ascites free fluid moves dullness shifts turning patient', ar: 'صحيح — استسقاء سائل حر يتحرك بلادة تنتقل دوران مريض' },
      { en: 'small hernia local protrusion not shifting dullness fluid', ar: 'فتق صغير بروز موضعي لا بلادة سائل منتقلة' },
    ],
  },
  'q-L04-015-09': {
    vignette: { en: 'Left lower palpation pain right lower quadrant reported patient.', ar: 'جس أيسر سفلي ألم ربع أيمن سفلي مبلغ مريض.' },
    optionRationales: [
      { en: 'opposite side pain abnormal peritoneal irritation not normal', ar: 'ألم جانب مقابل غير طبيعي تهيج صفاق لا طبيعي' },
      { en: 'constipation left colon loading not rebound peritoneal sign', ar: 'إمساك تحميل قولون أيسر لا علامة صفاق ارتدادية' },
      { en: 'hernia local bulge cough not opposite quadrant pain', ar: 'فتق انتفاخ موضعي سعال لا ألم ربع مقابل' },
      { en: 'Correct — rebound tenderness peritoneal irritation pain opposite palpation release', ar: 'صحيح — إيلام ارتدادي تهيج صفاق ألم مقابل تحرير جس' },
    ],
  },
  'q-L04-015-10': {
    vignette: { en: 'Board like rigid abdomen tachycardia patient awaiting urgent review.', ar: 'بطن صلب يشبه لوحاً تسارع قلب مريض ينتظر مراجعة عاجلة.' },
    optionRationales: [
      { en: 'Correct — nil mouth monitoring escalate peritonitis perforation immediate priority', ar: 'صحيح — لا فم مراقبة صعد التهاب صفاق ثقب أولوية فورية' },
      { en: 'large drink tolerance test worsens perforation peritonitis contamination', ar: 'فحص تحمل شراب كبير يفاقم ثقباً التهاب صفاق تلوثاً' },
      { en: 'oral analgesia waiting hour delays surgical emergency review', ar: 'مسكن فموي انتظار ساعة يؤخر مراجعة طارئة جراحية' },
      { en: 'deep palpation confirming rigidity pain harm no benefit', ar: 'جس عميق تأكيد صلابة ألم ضرر لا فائدة' },
    ],
  },
  'q-L04-015-11': {
    vignette: { en: 'Older mild discomfort rigid lower abdomen low grade temperature.', ar: 'مسن انزعاج خفيف بطن سفلي صلب حرارة منخفضة الدرجة.' },
    optionRationales: [
      { en: 'mild pain older adults underestimates serious abdominal pathology', ar: 'ألم خفيف مسنين يقلل مرض بطن خطير تقديراً' },
      { en: 'Correct — rigidity significant escalate despite mild symptoms older patient', ar: 'صحيح — صلابة مهمة صعد رغم أعراض خفيفة مريض مسن' },
      { en: 'waiting higher temperature older fever response blunted dangerous', ar: 'انتظار حرارة أعلى استجابة حمى مسن مخمدة خطير' },
      { en: 'enema presumed constipation rigid abdomen perforation risk harm', ar: 'حقنة شرجية إمساك مفترض بطن صلب خطر ثقب ضرر' },
    ],
  },
  'q-L04-015-12': {
    vignette: { en: 'Post abdominal surgery distension silence vomiting twice recovery patient.', ar: 'بعد جراحة بطن انتفاخ صمت قيء مرتين مريض تعافٍ.' },
    optionRationales: [
      { en: 'sips water worsen distension vomiting ileus obstruction risk', ar: 'رشفات ماء تفاقم انتفاخاً قيء شلل انسداد خطر' },
      { en: 'immediate ambulation vomiting distended silent abdomen unsafe priority', ar: 'مشي فوري قيء بطن منتفخ صامت أولوية غير آمنة' },
      { en: 'Correct — nil mouth nasogastric prescribed report decompression review needed', ar: 'صحيح — لا فم أنفي معدي موصوف أبلغ تخفيف ضغط مراجعة لازمة' },
      { en: 'expected findings documentation misses ileus obstruction postoperative complication', ar: 'توثيق نتائج متوقعة يفوت شللاً انسداداً مضاعفة بعد عملية' },
    ],
  },
  // quiz-NV-L04-016 — Musculoskeletal Assessment — Practice Questions
  'q-L04-016-01': {
    vignette: { en: 'Muscle strength grading resistance limb examination physiotherapy assessment patient.', ar: 'تدرج قوة عضلة مقاومة فحص طرف تقييم علاج طبيعي مريض.' },
    optionRationales: [
      { en: 'Correct — grade five normal movement against full resistance strength', ar: 'صحيح — درجة خمسة حركة طبيعية ضد مقاومة كاملة قوة' },
      { en: 'gravity eliminated movement grade two muscle strength scale', ar: 'حركة إلغاء جاذبية درجة اثنان مقياس قوة عضلة' },
      { en: 'no contraction grade zero bottom muscle strength scale', ar: 'لا انقباض درجة صفر أسفل مقياس قوة عضلة' },
      { en: 'against gravity only grade three muscle strength scale', ar: 'ضد جاذبية فقط درجة ثلاثة مقياس قوة عضلة' },
    ],
  },
  'q-L04-016-02': {
    vignette: { en: 'No visible palpable muscle contraction limb neurological musculoskeletal examination.', ar: 'لا انقباض عضلة مرئي محسوس طرف فحص عصبي عضلي هيكلي.' },
    optionRationales: [
      { en: 'normal strength grade five full resistance movement present', ar: 'قوة طبيعية درجة خمسة حركة مقاومة كاملة حاضرة' },
      { en: 'Correct — grade zero no contraction visible palpable muscle activity', ar: 'صحيح — درجة صفر لا انقباض نشاط عضلة مرئي محسوس' },
      { en: 'flicker contraction no movement grade one strength scale', ar: 'وميض انقباض لا حركة درجة واحد مقياس قوة' },
      { en: 'gravity eliminated movement grade two strength scale definition', ar: 'حركة إلغاء جاذبية درجة اثنان تعريف مقياس قوة' },
    ],
  },
  'q-L04-016-03': {
    vignette: { en: 'Joint stiffness patterns osteoarthritis rheumatoid comparison clinic assessment history.', ar: 'أنماط تيبس مفصل مقارنة خشونة روماتويد تاريخ تقييم عيادة.' },
    optionRationales: [
      { en: 'symmetrical small joints prolonged stiffness rheumatoid inflammatory pattern', ar: 'مفاصل صغيرة متناظرة تيبس مطول نمط روماتويد التهابي' },
      { en: 'fever hot swollen joint septic arthritis emergency pattern', ar: 'حمى مفصل ساخن متورم نمط التهاب مفصل إنتاني طارئ' },
      { en: 'Correct — morning stiffness under half hour osteoarthritis pattern typical', ar: 'صحيح — تيبس صباحي تحت نصف ساعة نمط خشونة نموذجي' },
      { en: 'sudden knee locking fall mechanical derangement meniscus injury', ar: 'قفل ركبة مفاجئ سقوط اضطراب ميكانيكي إصابة غضروف' },
    ],
  },
  'q-L04-016-04': {
    vignette: { en: 'Gait observation foot clearance walking corridor physiotherapy assessment patient.', ar: 'ملاحظة مشية خلوص قدم مشي ممر تقييم علاج طبيعي مريض.' },
    optionRationales: [
      { en: 'antalgic short stance pain avoidance injured limb gait', ar: 'مسكن قصير وقفة تجنب ألم مشية طرف مصاب' },
      { en: 'wide based unsteady cerebellar sensory ataxia gait pattern', ar: 'واسع قاعدة غير ثابت نمط مشية ترنح مخيخي حسي' },
      { en: 'shuffling small steps parkinsonian gait festination freezing pattern', ar: 'جر خطوات صغيرة مشية باركنسون تسارع تجمد نمط' },
      { en: 'Correct — steppage high foot lift dorsiflexion weakness foot drop', ar: 'صحيح — خطوية رفع قدم عالٍ ضعف ثني ظهري سقوط قدم' },
    ],
  },
  'q-L04-016-05': {
    vignette: { en: 'Shoulder passive movement greater active range examination pain weakness.', ar: 'حركة كتف سلبية أكبر مدى نشط فحص ألم ضعف.' },
    optionRationales: [
      { en: 'Correct — tendon muscle problem joint moves examiner patient cannot', ar: 'صحيح — مشكلة وتر عضلة مفصل يتحرك فاحص مريض لا يستطيع' },
      { en: 'joint surface problem restricts passive active movement both', ar: 'مشكلة سطح مفصل تقيد حركة سلبية نشطة كلتيهما' },
      { en: 'large passive active difference abnormal shoulder function finding', ar: 'فرق سلبي نشط كبير نتيجة وظيفة كتف غير طبيعية' },
      { en: 'nerve damage possible tendon muscle limitation broader explanation', ar: 'تلف عصب محتمل قيد وتر عضلة تفسير أوسع' },
    ],
  },
  'q-L04-016-06': {
    vignette: { en: 'Hot red swollen knee fever severe pain emergency assessment.', ar: 'ركبة ساخنة حمراء متورمة حمى ألم شديد تقييم طارئة.' },
    optionRationales: [
      { en: 'heat mobilising septic joint spreads infection cartilage destruction', ar: 'حرارة تحريك مفصل إنتاني تنشر عدوى تدمير غضروف' },
      { en: 'Correct — escalate urgent aspiration antibiotics septic arthritis cartilage threat', ar: 'صحيح — صعد عاجلاً بزلاً مضادات التهاب مفصل إنتاني تهديد غضروف' },
      { en: 'massage infected joint pain spread tissue damage risk', ar: 'تدليك مفصل مصاب ألم انتشار خطر تلف نسيج' },
      { en: 'waiting settle septic arthritis destroys cartilage days untreated', ar: 'انتظار هدوء التهاب إنتاني يدمر غضروفاً أياماً بلا علاج' },
    ],
  },
  'q-L04-016-07': {
    vignette: { en: 'Older recurrent falls multifactorial assessment clinic home safety review.', ar: 'سقوط مسن متكرر تقييم متعدد عوامل عيادة مراجعة سلامة منزل.' },
    optionRationales: [
      { en: 'bed rest deconditioning weakness balance worsens falls risk', ar: 'راحة سرير فقد لياقة ضعف توازن يفاقم خطر سقوط' },
      { en: 'injured limb only misses vision medicines balance hazards', ar: 'طرف مصاب فقط يفوت بصراً أدوية توازناً مخاطر' },
      { en: 'Correct — strength balance vision medicines home hazards multifactorial assessment', ar: 'صحيح — قوة توازن بصر أدوية مخاطر منزل تقييم متعدد' },
      { en: 'falls normal ageing dismisses reversible causes injury risk', ar: 'سقوط شيخوخة طبيعية يرفض أسباباً عكوسة خطر إصابة' },
    ],
  },
  'q-L04-016-08': {
    vignette: { en: 'First walk after surgery mobilisation safety checks nurse physiotherapist.', ar: 'أول مشي بعد جراحة فحوص سلامة تحريك ممرضة معالج طبيعي.' },
    optionRationales: [
      { en: 'weight alone ignores balance strength assistance footwear environment', ar: 'وزن وحده يتجاهل توازناً قوة مساعدة حذاء بيئة' },
      { en: 'last meal timing nausea consideration not mobilisation safety', ar: 'توقيت آخر وجبة اعتبار غثيان لا سلامة تحريك' },
      { en: 'dressing colour wound check not walking safety readiness', ar: 'لون ضمادة فحص جرح لا جاهزية سلامة مشي' },
      { en: 'Correct — strength balance assistance footwear environment safe mobilisation checks', ar: 'صحيح — قوة توازن مساعدة حذاء بيئة فحوص تحريك آمن' },
    ],
  },
  'q-L04-016-09': {
    vignette: { en: 'Rheumatoid morning stiffness two hours activity planning nursing assessment.', ar: 'تيبس روماتويد صباحي ساعتان تخطيط نشاط تقييم تمريض مريض.' },
    optionRationales: [
      { en: 'Correct — report duration plan later activity active inflammation review', ar: 'صحيح — أبلغ مدة خطط نشاطاً لاحقاً مراجعة التهاب نشط' },
      { en: 'vigorous morning exercise stiff inflamed joints pain damage', ar: 'تمرين صباحي قوي مفاصل ملتهبة متيبسة ألم تلف' },
      { en: 'prolonged stiffness rheumatoid not expected osteoarthritis short pattern', ar: 'تيبس مطول روماتويد لا نمط خشونة قصير متوقع' },
      { en: 'ice all joints blanket advice inflammation stiffness management', ar: 'ثلج كل مفاصل نصيحة عامة إدارة التهاب تيبس' },
    ],
  },
  'q-L04-016-10': {
    vignette: { en: 'Below knee cast severe pain toes immobile foot pale.', ar: 'جبس تحت ركبة ألم شديد أصابع غير متحركة قدم شاحبة.' },
    optionRationales: [
      { en: 'elevation above head reduces arterial inflow compartment ischaemia', ar: 'رفع فوق رأس يقلل تدفقاً شريانياً إقفار حيز' },
      { en: 'Correct — report compartment syndrome immediately limb heart level assessment', ar: 'صحيح — أبلغ متلازمة حيز فوراً طرف مستوى قلب تقييم' },
      { en: 'analgesia waiting hours compartment muscle nerve death risk', ar: 'مسكن انتظار ساعات خطر موت عضلة عصب حيز' },
      { en: 'toe exercises severe pain ischaemia delays surgical assessment', ar: 'تمارين أصابع ألم شديد إقفار يؤخر تقييماً جراحياً' },
    ],
  },
  'q-L04-016-11': {
    vignette: { en: 'Hip replacement sudden pop leg shortening external rotation patient.', ar: 'استبدال ورك فرقعة مفاجئة قصر ساق دوران خارجي مريض.' },
    optionRationales: [
      { en: 'walking test dislocated hip pain prosthesis tissue damage', ar: 'فحص مشي ورك مخلوع ألم تلف نسيج اصطناعي' },
      { en: 'passive movement dislocated joint further damage pain risk', ar: 'حركة سلبية مفصل مخلوع تلف إضافي خطر ألم' },
      { en: 'Correct — keep still escalate suspected dislocation urgent orthopaedic review', ar: 'صحيح — ابق ساكناً صعد خلعاً مشتبهاً مراجعة عظام عاجلة' },
      { en: 'traction reduction nurse unauthorised dislocation manipulation harm risk', ar: 'شد رد ممرضة معالجة خلع غير مصرحة خطر ضرر' },
    ],
  },
  'q-L04-016-12': {
    vignette: { en: 'Osteoporosis sudden severe back pain lifting mobilisation session patient.', ar: 'هشاشة عظام ألم ظهر شديد مفاجئ رفع جلسة تحريك مريض.' },
    optionRationales: [
      { en: 'walking stretch vertebral fracture movement worsens injury pain', ar: 'مشي شد كسر فقري حركة تفاقم إصابة ألماً' },
      { en: 'heat continuing mobility fracture assessment delayed movement harm', ar: 'حرارة متابعة تحريك تأخير تقييم كسر ضرر حركة' },
      { en: 'analgesia documentation alone misses vertebral fracture urgent assessment', ar: 'مسكن توثيق وحده يفوت تقييم كسر فقري عاجلاً' },
      { en: 'Correct — stop mobilisation spine still urgent vertebral fracture assessment', ar: 'صحيح — أوقف تحريكاً عموداً ساكناً تقييم كسر فقري عاجل' },
    ],
  },
  // quiz-NV-L04-017 — Skin Assessment and Lesion Description — Practice Questions
  'q-L04-017-01': {
    vignette: { en: 'Pressure injury earliest sign bony prominence skin inspection immobile patient.', ar: 'أبكر علامة إصابة ضغط بروز عظمي فحص جلد مريض غير متحرك.' },
    optionRationales: [
      { en: 'deep open wound late full thickness pressure damage', ar: 'جرح مفتوح عميق تلف ضغط سماكة كاملة متأخر' },
      { en: 'Correct — non blanchable erythema bony prominence first pressure injury', ar: 'صحيح — حمامى لا تبيض بروز عظمي أول إصابة ضغط' },
      { en: 'black eschar necrotic late pressure injury stage finding', ar: 'خشارة سوداء نخرية نتيجة مرحلة إصابة ضغط متأخرة' },
      { en: 'purulent discharge infection complication not first pressure sign', ar: 'إفراز قيحي مضاعفة عدوى لا أول علامة ضغط' },
    ],
  },
  'q-L04-017-02': {
    vignette: { en: 'Skin lesion terminology flat coloured spot examination description teaching.', ar: 'مصطلحات آفة جلد بقعة ملونة مسطحة تعليم وصف فحص.' },
    optionRationales: [
      { en: 'raised fluid blister vesicle bulla lesion terminology definition', ar: 'بثرة سائل مرتفعة حويصلة فقاعة تعريف مصطلح آفة' },
      { en: 'pus filled lesion pustule not flat macule definition', ar: 'آفة مملوءة قيح بثرة قيحية لا تعريف بقعة مسطحة' },
      { en: 'Correct — flat coloured lesion macule colour change no elevation', ar: 'صحيح — آفة ملونة مسطحة بقعة تغير لون لا ارتفاع' },
      { en: 'deep nodule palpable solid lesion not surface macule', ar: 'عقيدة عميقة آفة صلبة محسوسة لا بقعة سطحية' },
    ],
  },
  'q-L04-017-03': {
    vignette: { en: 'Pressure injury common sites immobile patient mattress bony prominences.', ar: 'مواقع إصابة ضغط شائعة مريض غير متحرك فراش بروزات عظمية.' },
    optionRationales: [
      { en: 'mid abdomen soft tissue no mattress bony pressure', ar: 'وسط بطن نسيج رخو لا ضغط عظمي فراش' },
      { en: 'forearm uncommon pressure site compared sacrum heels ischia', ar: 'ساعد موقع ضغط غير شائع مقارنة عجز كعبين إسك' },
      { en: 'forehead uncommon supine pressure injury site immobile patient', ar: 'جبهة موقع إصابة ضغط مستلقٍ غير شائع مريض غير متحرك' },
      { en: 'Correct — sacrum mattress pressure commonest immobile patient injury site', ar: 'صحيح — عجز ضغط فراش أشيع موقع إصابة مريض غير متحرك' },
    ],
  },
  'q-L04-017-04': {
    vignette: { en: 'Small blister lesion contents skin terminology herpes friction burn.', ar: 'محتويات آفة بثرة صغيرة مصطلح جلد هربس حرق احتكاك.' },
    optionRationales: [
      { en: 'Correct — clear serous fluid vesicle small blister lesion definition', ar: 'صحيح — سائل مصلي صافٍ حويصلة تعريف آفة بثرة صغيرة' },
      { en: 'pus pustule infected lesion not clear vesicle contents', ar: 'قيح بثرة قيحية آفة مصابة لا محتويات حويصلة صافية' },
      { en: 'blood blister haemorrhagic lesion not typical vesicle fluid', ar: 'بثرة دم آفة نزفية لا سائل حويصلة نموذجي' },
      { en: 'keratin hard skin scale plug not vesicle fluid', ar: 'كيراتين قشرة جلد صلبة سدادة لا سائل حويصلة' },
    ],
  },
  'q-L04-017-05': {
    vignette: { en: 'Pressure injury fat exposed muscle bone not visible staging.', ar: 'إصابة ضغط دهن مكشوف عضلة عظم غير مرئيين تدريج.' },
    optionRationales: [
      { en: 'stage one intact skin non blanchable erythema only', ar: 'مرحلة واحد جلد سليم حمامى لا تبيض فقط' },
      { en: 'Correct — stage three full thickness fat visible deeper structures', ar: 'صحيح — مرحلة ثلاثة سماكة كاملة دهن مرئي بنى أعمق' },
      { en: 'stage two partial thickness shallow open blister wound', ar: 'مرحلة اثنان سماكة جزئية جرح بثرة مفتوح ضحل' },
      { en: 'stage four muscle bone tendon exposed full thickness', ar: 'مرحلة أربعة عضلة عظم وتر مكشوفة سماكة كاملة' },
    ],
  },
  'q-L04-017-06': {
    vignette: { en: 'Thick slough wound depth hidden staging pressure injury assessment.', ar: 'خشارة سميكة عمق جرح مخفي تدريج تقييم إصابة ضغط.' },
    optionRationales: [
      { en: 'stage two visible shallow base partial thickness wound', ar: 'مرحلة اثنان قاعدة ضحلة مرئية جرح سماكة جزئية' },
      { en: 'deep tissue intact purple maroon skin painful area', ar: 'نسيج عميق جلد بنفسجي كستنائي سليم منطقة مؤلمة' },
      { en: 'Correct — unstageable slough eschar hides wound base depth staging', ar: 'صحيح — غير قابل تدريج خشارة قشرة تخفي قاعدة جرح عمقاً' },
      { en: 'moisture damage skin fold maceration not slough wound', ar: 'تلف رطوبة طية جلد تعطن لا جرح خشارة' },
    ],
  },
  'q-L04-017-07': {
    vignette: { en: 'High risk pressure injury prevention repositioning support surface plan.', ar: 'وقاية إصابة ضغط خطر عالٍ إعادة وضع خطة سطح دعم.' },
    optionRationales: [
      { en: 'massaging reddened heels tissue damage pressure injury worsening', ar: 'تدليك كعبين محمرين تلف نسيج تفاقم إصابة ضغط' },
      { en: 'moist soap skin maceration barrier damage pressure risk', ar: 'جلد صابون رطب تعطن تلف حاجز خطر ضغط' },
      { en: 'head bed upright prolonged sacral shear pressure injury', ar: 'رأس سرير منتصب مطول قص عجزي إصابة ضغط' },
      { en: 'Correct — scheduled repositioning support surface redistributes pressure duration intensity', ar: 'صحيح — إعادة وضع مجدولة سطح دعم يعيد توزيع ضغط مدة شدة' },
    ],
  },
  'q-L04-017-08': {
    vignette: { en: 'Groin fold redness maceration diarrhoea moisture skin damage assessment.', ar: 'طية أربية احمرار تعطن إسهال تقييم تلف جلد رطوبة.' },
    optionRationales: [
      { en: 'Correct — moisture associated damage fold friction diarrhoea skin maceration', ar: 'صحيح — تلف مرتبط رطوبة احتكاك طية إسهال تعطن جلد' },
      { en: 'stage two pressure bony prominence partial thickness wound', ar: 'مرحلة اثنان ضغط بروز عظمي جرح سماكة جزئية' },
      { en: 'deep tissue purple intact bony prominence painful pressure', ar: 'نسيج عميق بنفسجي سليم بروز عظمي ضغط مؤلم' },
      { en: 'cellulitis spreading warmth pain fever bacterial skin infection', ar: 'التهاب خلوي انتشار دفء ألم حمى عدوى جلد بكتيرية' },
    ],
  },
  'q-L04-017-09': {
    vignette: { en: 'Braden score falls high risk pressure injury prevention escalation.', ar: 'درجة برادن تنخفض خطر عالٍ تصعيد وقاية إصابة ضغط.' },
    optionRationales: [
      { en: 'documenting continuing plan falling score rising risk ignored', ar: 'توثيق متابعة خطة درجة هابطة خطر صاعد متجاهل' },
      { en: 'Correct — increase prevention inspect pressure areas falling Braden score', ar: 'صحيح — زد وقاية افحص مناطق ضغط درجة برادن هابطة' },
      { en: 'reducing repositioning rest increases pressure duration injury risk', ar: 'تقليل إعادة وضع راحة يزيد مدة ضغط خطر إصابة' },
      { en: 'single sacral dressing ignores heels other pressure areas', ar: 'ضمادة عجزية واحدة تتجاهل كعبين مناطق ضغط أخرى' },
    ],
  },
  'q-L04-017-10': {
    vignette: { en: 'Pressure injury spreading redness warmth foul smell infection signs.', ar: 'إصابة ضغط انتشار احمرار دفء رائحة كريهة علامات عدوى.' },
    optionRationales: [
      { en: 'cleaning waiting days spreading infection deeper tissue risk', ar: 'تنظيف انتظار أيام عدوى منتشرة خطر نسيج أعمق' },
      { en: 'longer dressing interval infected wound exudate odour worsening', ar: 'فترة ضمادة أطول جرح مصاب إفراز رائحة تفاقم' },
      { en: 'Correct — escalate infection assessment cultures ordered spreading inflammation odour', ar: 'صحيح — صعد تقييم عدوى مزارع موصوفة التهاب منتشر رائحة' },
      { en: 'massaging surrounding skin spreads infection tissue damage pain', ar: 'تدليك جلد محيط ينشر عدوى تلف نسيج ألم' },
    ],
  },
  'q-L04-017-11': {
    vignette: { en: 'Dark skin purple intact painful heel pressure area patient.', ar: 'جلد داكن بنفسجي سليم كعب مؤلم منطقة ضغط مريض.' },
    optionRationales: [
      { en: 'normal pigmentation painful purple heel pressure change abnormal', ar: 'تصبغ طبيعي كعب بنفسجي مؤلم تغير ضغط غير طبيعي' },
      { en: 'stage one erythema purple intact deep tissue indication', ar: 'مرحلة واحد حمامى بنفسجي سليم دلالة نسيج عميق' },
      { en: 'bruise dismissal deep tissue injury deteriorates rapidly heel', ar: 'رفض كدمة إصابة نسيج عميق تتدهور سريعاً كعباً' },
      { en: 'Correct — deep tissue pressure injury purple maroon intact painful', ar: 'صحيح — إصابة ضغط نسيج عميق بنفسجي كستنائي سليم مؤلم' },
    ],
  },
  'q-L04-017-12': {
    vignette: { en: 'Stage three sacral black eschar no infection immobile patient.', ar: 'مرحلة ثلاثة عجزية خشارة سوداء لا عدوى مريض غير متحرك.' },
    optionRationales: [
      { en: 'Correct — stable dry eschar intact dry tissue viability referral', ar: 'صحيح — خشارة جافة مستقرة سليمة جافة إحالة حيوية نسيج' },
      { en: 'bedside debridement expertise infection bleeding tissue damage risk', ar: 'تنضير سريري خبرة عدوى نزيف خطر تلف نسيج' },
      { en: 'massaging cream eschar maceration infection pressure damage worsening', ar: 'تدليك كريم خشارة تعطن عدوى تفاقم تلف ضغط' },
      { en: 'tight cover stopping repositioning pressure moisture injury progression', ar: 'غطاء ضيق إيقاف إعادة وضع تقدم إصابة ضغط رطوبة' },
    ],
  },
  // quiz-NV-L04-018 — Assessing Peripheral Pulses and Oedema — Practice Questions
  'q-L04-018-01': {
    vignette: { en: 'Foot pulse palpation behind medial malleolus ankle examination landmark.', ar: 'جس نبض قدم خلف كعب إنسي علامة فحص كاحل.' },
    optionRationales: [
      { en: 'dorsalis pedis top foot between toe tendons', ar: 'ظهر قدم أعلى قدم بين أوتار أصابع قدم' },
      { en: 'popliteal behind knee deep pulse difficult palpation', ar: 'مأبضي خلف ركبة نبض عميق جس صعب' },
      { en: 'Correct — posterior tibial behind medial malleolus foot perfusion check', ar: 'صحيح — ظنبوبي خلفي خلف كعب إنسي فحص تروية قدم' },
      { en: 'femoral groin crease pulse proximal leg arterial assessment', ar: 'فخذي ثنية أربية نبض تقييم شرياني ساق قريبة' },
    ],
  },
  'q-L04-018-02': {
    vignette: { en: 'Pulse grading strongest palpable bounding peripheral pulse examination scale.', ar: 'تدرج نبض أقوى محسوس قافز مقياس فحص نبض طرفي.' },
    optionRationales: [
      { en: 'absent grade zero no palpable pulse flow sign', ar: 'غائب درجة صفر لا نبض محسوس علامة تدفق' },
      { en: 'thready weak grade one barely palpable pulse strength', ar: 'خيطي ضعيف درجة واحد قوة نبض بالكاد محسوسة' },
      { en: 'normal grade two expected palpable pulse strength assessment', ar: 'طبيعي درجة اثنان قوة نبض محسوسة متوقعة تقييم' },
      { en: 'Correct — bounding grade four strongest palpable pulse amplitude scale', ar: 'صحيح — قافز درجة أربعة أقوى سعة نبض محسوسة مقياس' },
    ],
  },
  'q-L04-018-03': {
    vignette: { en: 'Pitting oedema indentation depth grading ankle pressure finger test.', ar: 'عمق انطباع وذمة انطباعية تدرج فحص إصبع ضغط كاحل.' },
    optionRationales: [
      { en: 'Correct — two plus about four millimetres indentation resolves quickly', ar: 'صحيح — اثنان زائد نحو أربعة مليمترات انطباع يزول سريعاً' },
      { en: 'one millimetre trace one plus barely detectable pitting', ar: 'مليمتر واحد أثر واحد زائد انطباع بالكاد يكشف' },
      { en: 'eight millimetres deeper three plus pitting oedema grade', ar: 'ثمانية مليمترات أعمق ثلاثة زائد درجة وذمة انطباعية' },
      { en: 'twelve millimetres very deep four plus pitting oedema', ar: 'اثنا عشر مليمتراً عميق جداً أربعة زائد وذمة انطباعية' },
    ],
  },
  'q-L04-018-04': {
    vignette: { en: 'Chronic venous insufficiency leg skin changes medial ankle examination.', ar: 'قصور وريدي مزمن تغيرات جلد ساق فحص كاحل إنسي.' },
    optionRationales: [
      { en: 'shiny hairless absent pulses arterial insufficiency trophic pattern', ar: 'لامع بلا شعر نبضات غائبة نمط غذائي قصور شرياني' },
      { en: 'Correct — brown haemosiderin pigmentation medial malleolus venous hypertension sign', ar: 'صحيح — تصبغ هيموسيدرين بني كعب إنسي علامة ارتفاع ضغط وريدي' },
      { en: 'bounding foot pulse arterial flow not venous insufficiency', ar: 'نبض قدم قافز تدفق شرياني لا قصور وريدي' },
      { en: 'pale cool toes arterial ischaemia perfusion deficit pattern', ar: 'أصابع شاحبة باردة إقفار شرياني نمط عجز تروية' },
    ],
  },
  'q-L04-018-05': {
    vignette: { en: 'Swollen warm tender calf postoperative day three thrombosis concern.', ar: 'ربلة متورمة دافئة مؤلمة بعد عملية يوم ثلاثة قلق خثار.' },
    optionRationales: [
      { en: 'massage calf clot dislodgement embolism risk suspected thrombosis', ar: 'تدليك ربلة خلع جلطة خطر انصمام خثار مشتبه' },
      { en: 'compression stockings suspected thrombosis assessment before application decision', ar: 'جوارب ضغط خثار مشتبه تقييم قبل قرار تطبيق' },
      { en: 'Correct — report suspected deep vein thrombosis avoid massage compression', ar: 'صحيح — أبلغ خثار وريد عميق مشتبهاً تجنب تدليكاً ضغطاً' },
      { en: 'vigorous leg exercise clot dislodgement pain swelling worsening', ar: 'تمرين ساق قوي خلع جلطة ألم تورم تفاقم' },
    ],
  },
  'q-L04-018-06': {
    vignette: { en: 'Bilateral ankle swelling breathlessness raised jugular venous pressure patient.', ar: 'تورم كاحل ثنائي ضيق نفس ضغط وريدي وداجي مرتفع مريض.' },
    optionRationales: [
      { en: 'deep vein thrombosis usually unilateral calf swelling pain', ar: 'خثار وريد عميق عادة تورم ربلة أحادي ألم' },
      { en: 'cellulitis unilateral redness warmth fever skin infection pattern', ar: 'التهاب خلوي احمرار أحادي دفء حمى نمط عدوى جلد' },
      { en: 'arterial occlusion pale cool painful pulseless limb emergency', ar: 'انسداد شرياني طرف شاحب بارد مؤلم بلا نبض طارئة' },
      { en: 'Correct — heart failure systemic congestion bilateral oedema raised venous', ar: 'صحيح — فشل قلب احتقان جهازي وذمة ثنائية وريدي مرتفع' },
    ],
  },
  'q-L04-018-07': {
    vignette: { en: 'Foot pulse impalpable fingers Doppler assessment peripheral circulation examination.', ar: 'نبض قدم غير محسوس أصابع تقييم دوبلر فحص دورة طرفية.' },
    optionRationales: [
      { en: 'Correct — handheld Doppler confirm flow fingers cannot feel pulse', ar: 'صحيح — دوبلر يدوي يؤكد تدفقاً أصابع لا تحس نبضاً' },
      { en: 'recording absent premature Doppler flow may present undetected', ar: 'تسجيل غائب مبكر تدفق دوبلر قد حاضر غير مكشوف' },
      { en: 'massage foot suspected arterial disease tissue damage risk', ar: 'تدليك قدم مرض شرياني مشتبه خطر تلف نسيج' },
      { en: 'warm pack tomorrow delays ischaemic foot perfusion assessment', ar: 'كمادة دافئة غداً تؤخر تقييم تروية قدم إقفارية' },
    ],
  },
  'q-L04-018-08': {
    vignette: { en: 'Marked oedema mid shin calf asymmetry measurement comparison legs.', ar: 'وذمة واضحة منتصف ساق عدم تناسق ربلة قياس مقارنة ساقين.' },
    optionRationales: [
      { en: 'recording without measurement asymmetry thrombosis significance missed documentation', ar: 'تسجيل دون قياس عدم تناسق أهمية خثار توثيق فائت' },
      { en: 'Correct — marked point measure compare report asymmetry unilateral cause', ar: 'صحيح — نقطة معلمة قس قارن أبلغ عدم تناسق سبب أحادي' },
      { en: 'elevation ignoring asymmetry possible deep vein thrombosis missed', ar: 'رفع تجاهل عدم تناسق خثار وريد عميق محتمل فائت' },
      { en: 'compression both legs unassessed thrombosis arterial disease risk', ar: 'ضغط ساقين غير مقيمتين خثار خطر مرض شرياني' },
    ],
  },
  'q-L04-018-09': {
    vignette: { en: 'Bedbound supine oedema dependent fluid sacral area skin check.', ar: 'طريح فراش مستلقٍ وذمة سائل معتمد منطقة عجزية فحص جلد.' },
    optionRationales: [
      { en: 'forehead nondependent supine fluid does not collect there', ar: 'جبهة غير معتمدة مستلقٍ سائل لا يجمع هناك' },
      { en: 'abdomen ascites assessment not dependent oedema bedbound check', ar: 'بطن تقييم استسقاء لا فحص وذمة معتمدة طريح' },
      { en: 'Correct — sacrum dependent fluid supine bedbound oedema check site', ar: 'صحيح — عجز سائل معتمد مستلقٍ طريح موقع فحص وذمة' },
      { en: 'forearm elevated nondependent oedema missed sacral fluid collection', ar: 'ساعد مرتفع وذمة غير معتمدة تجمع سائل عجزي فائت' },
    ],
  },
  'q-L04-018-10': {
    vignette: { en: 'Suspected thrombosis sudden breathlessness pleuritic pain pulmonary embolism emergency.', ar: 'خثار مشتبه ضيق مفاجئ ألم جنبي طارئة انصمام رئوي.' },
    optionRationales: [
      { en: 'walking suspected embolism collapse delays oxygen urgent help', ar: 'مشي انصمام مشتبه انهيار يؤخر أكسجين مساعدة عاجلة' },
      { en: 'massage leg clot dislodgement embolism worsening pressure relief', ar: 'تدليك ساق خلع جلطة تفاقم انصمام تخفيف ضغط' },
      { en: 'analgesia waiting hour pulmonary embolism time critical deterioration', ar: 'مسكن انتظار ساعة انصمام رئوي تدهور حرج وقت' },
      { en: 'Correct — urgent help oxygen prescribed still suspected pulmonary embolism', ar: 'صحيح — مساعدة عاجلة أكسجين موصوف سكون انصمام رئوي مشتبه' },
    ],
  },
  'q-L04-018-11': {
    vignette: { en: 'Peripheral arterial disease swollen leg elevation pain perfusion effect.', ar: 'مرض شرياني طرفي ساق متورمة رفع ألم تأثير تروية.' },
    optionRationales: [
      { en: 'Correct — elevation reduces arterial inflow worsens ischaemic pain perfusion', ar: 'صحيح — رفع يقلل تدفقاً شريانياً يفاقم ألم إقفار تروية' },
      { en: 'elevation venous drainage helps arterial inflow pressure falls', ar: 'رفع تصريف وريدي يساعد ضغط تدفق شرياني ينخفض' },
      { en: 'gravity position significantly alters arterial perfusion pressure leg', ar: 'وضع جاذبية يغير كثيراً ضغط تروية شريانية ساق' },
      { en: 'elevation temporary swelling arterial disease underlying narrowing persists', ar: 'رفع تورم مؤقت مرض شرياني تضيق أساسي يستمر' },
    ],
  },
  'q-L04-018-12': {
    vignette: { en: 'Calcium channel blocker bilateral ankle oedema no breathlessness older.', ar: 'حاصر قناة كالسيوم وذمة كاحل ثنائية لا ضيق نفس مسن.' },
    optionRationales: [
      { en: 'heart failure assumption breathlessness absent medicine cause assessment', ar: 'افتراض فشل قلب ضيق غائب تقييم سبب دواء' },
      { en: 'Correct — record report medicine review calcium blocker dependent oedema', ar: 'صحيح — سجل أبلغ مراجعة دواء وذمة معتمدة حاصر كالسيوم' },
      { en: 'compression unassessed arterial venous cardiac causes oedema risk', ar: 'ضغط غير مقيم أسباب شريانية وريدية قلبية خطر وذمة' },
      { en: 'bilateral oedema medicine adverse effect review needed documentation', ar: 'وذمة ثنائية أثر دواء ضار مراجعة لازمة توثيق' },
    ],
  },
  // quiz-NV-L04-019 — Focused Versus Comprehensive Assessment — Practice Questions
  'q-L04-019-01': {
    vignette: { en: 'Comprehensive assessment admission unstable patient every system covered examination.', ar: 'تقييم شامل دخول مريض غير مستقر كل نظام مغطى فحص.' },
    optionRationales: [
      { en: 'patient request alone admission instability indications comprehensive assessment', ar: 'طلب مريض وحده دخول عدم استقرار دلالات تقييم شامل' },
      { en: 'medicine round focused checks not comprehensive every time', ar: 'جولة دواء فحوص مركزة لا شاملة كل مرة' },
      { en: 'intensive care comprehensive ward admission unstable also requires', ar: 'عناية مركزة شامل دخول عنبر غير مستقر يتطلب أيضاً' },
      { en: 'Correct — admission instability comprehensive assessment every system baseline safety', ar: 'صحيح — دخول عدم استقرار تقييم شامل كل نظام أساس سلامة' },
    ],
  },
  'q-L04-019-02': {
    vignette: { en: 'Focused assessment presenting problem system depth relevant negatives examination.', ar: 'تقييم مركز مشكلة حاضرة نظام عمق سلبيات ذات صلة فحص.' },
    optionRationales: [
      { en: 'Correct — one system problem depth focused assessment presenting complaint', ar: 'صحيح — نظام واحد مشكلة عمق تقييم مركز شكوى حاضرة' },
      { en: 'every system briefly comprehensive screening not focused depth', ar: 'كل نظام باختصار فحص شامل لا عمق مركز' },
      { en: 'vital signs component assessment not whole focused examination', ar: 'علامات حيوية مكون تقييم لا فحص مركز كامل' },
      { en: 'home environment discharge planning not focused clinical system', ar: 'بيئة منزل تخطيط خروج لا نظام سريري مركز' },
    ],
  },
  'q-L04-019-03': {
    vignette: { en: 'Emergency assessment collapsed patient life threats first ABC sequence.', ar: 'تقييم طارئة مريض منهار تهديدات حياة أولاً تسلسل ABC.' },
    optionRationales: [
      { en: 'skin inspection later life threats airway breathing circulation', ar: 'فحص جلد لاحقاً تهديدات حياة مجرى تنفس دورة' },
      { en: 'Correct — airway breathing circulation emergency assessment life threats first', ar: 'صحيح — مجرى هواء تنفس دورة تقييم طارئة تهديدات أولاً' },
      { en: 'medication history after stabilisation emergency ABC assessment priority', ar: 'تاريخ دواء بعد تثبيت أولوية تقييم ABC طارئة' },
      { en: 'nutrition screen nonurgent emergency life threat assessment sequence', ar: 'فحص تغذية غير عاجل تسلسل تقييم تهديد حياة طارئة' },
    ],
  },
  'q-L04-019-04': {
    vignette: { en: 'Ongoing interval assessment changing postoperative risks epidural analgesia patient.', ar: 'تقييم فترة مستمر مخاطر بعد عملية متغيرة مريض مسكن فوق جافية.' },
    optionRationales: [
      { en: 'repeat prescription stable outpatient no interval ongoing assessment', ar: 'وصفة متكررة عيادة مستقرة لا تقييم فترة مستمر' },
      { en: 'healed wound routine review no scheduled ongoing assessment', ar: 'جرح ملتئم مراجعة روتينية لا تقييم مستمر مجدول' },
      { en: 'Correct — major surgery epidural changing risks scheduled reassessment intervals', ar: 'صحيح — جراحة كبيرة فوق جافية مخاطر متغيرة إعادة تقييم مجدولة' },
      { en: 'health advice single encounter no ongoing interval assessment', ar: 'نصيحة صحية لقاء واحد لا تقييم فترة مستمر' },
    ],
  },
  'q-L04-019-05': {
    vignette: { en: 'Chest pain arrival focused cardiac comprehensive stable sequence assessment.', ar: 'وصول ألم صدر مركز قلبي شامل مستقر تسلسل تقييم.' },
    optionRationales: [
      { en: 'comprehensive only delays immediate cardiac threat focused assessment', ar: 'شامل فقط يؤخر تهديداً قلبياً فورياً تقييماً مركزاً' },
      { en: 'waiting medical team delays nurse cardiac assessment escalation', ar: 'انتظار فريق طبي يؤخر تقييم تمريض قلبي تصعيداً' },
      { en: 'chest only misses respiratory perfusion associated systems assessment', ar: 'صدر فقط يفوت تقييم تنفس تروية أنظمة مصاحبة' },
      { en: 'Correct — focused cardiac now comprehensive stable immediate threat first', ar: 'صحيح — مركز قلبي الآن شامل مستقر تهديد فوري أولاً' },
    ],
  },
  'q-L04-019-06': {
    vignette: { en: 'Focused wound assessment completeness distal circulation temperature pain additions.', ar: 'اكتمال تقييم جرح مركز دورة بعيدة حرارة ألم إضافات.' },
    optionRationales: [
      { en: 'Correct — distal circulation temperature pain wound perfusion infection completeness', ar: 'صحيح — دورة بعيدة حرارة ألم تروية جرح عدوى اكتمال' },
      { en: 'dietary likes nutrition general not focused wound completeness', ar: 'أذواق غذائية تغذية عامة لا اكتمال جرح مركز' },
      { en: 'visitor number social context not wound clinical assessment', ar: 'عدد زوار سياق اجتماعي لا تقييم جرح سريري' },
      { en: 'last bath hygiene timing not distal perfusion infection', ar: 'آخر حمام توقيت نظافة لا تروية بعيدة عدوى' },
    ],
  },
  'q-L04-019-07': {
    vignette: { en: 'Ankle injury urgent care focused musculoskeletal neurovascular assessment examination.', ar: 'إصابة كاحل رعاية عاجلة تقييم مركز عضلي هيكلي عصبي وعائي.' },
    optionRationales: [
      { en: 'head toe comprehensive delays focused ankle injury care', ar: 'رأس قدم شامل يؤخر رعاية إصابة كاحل مركزة' },
      { en: 'Correct — focused musculoskeletal neurovascular ankle circulation sensation movement assessment', ar: 'صحيح — مركز عضلي هيكلي عصبي وعائي كاحل دورة إحساس حركة' },
      { en: 'nutrition screen irrelevant acute ankle injury clinical question', ar: 'فحص تغذية غير ذي صلة سؤال إصابة كاحل حادة' },
      { en: 'medication review before assessment delays pain neurovascular examination', ar: 'مراجعة دواء قبل تقييم تؤخر فحص ألم عصبي وعائي' },
    ],
  },
  'q-L04-019-08': {
    vignette: { en: 'Focused respiratory assessment new chest pain symptom widening assessment.', ar: 'تقييم تنفسي مركز عرض ألم صدر جديد توسيع تقييم.' },
    optionRationales: [
      { en: 'finishing ignoring chest pain cardiac ischaemia missed danger', ar: 'إنهاء تجاهل ألم صدر إقفار قلبي فائت خطر' },
      { en: 'recording next shift delays chest pain cardiac assessment', ar: 'تسجيل وردية تالية يؤخر تقييم ألم صدر قلبي' },
      { en: 'Correct — widen cardiac perfusion checks new symptom changes question', ar: 'صحيح — وسع فحوص قلب تروية عرض جديد يغير سؤالاً' },
      { en: 'repeating respiratory only misses cardiac cause chest pain', ar: 'تكرار تنفسي فقط يفوت سبباً قلبياً ألم صدر' },
    ],
  },
  'q-L04-019-09': {
    vignette: { en: 'Assessment scope documentation handover next clinician record entry usefulness.', ar: 'توثيق نطاق تقييم تسليم فائدة قيد سجل طبيب تالٍ.' },
    optionRationales: [
      { en: 'patient assessed vague systems covered omissions unknown handover', ar: 'مريض قيم غامض أنظمة مغطاة إغفالات مجهولة تسليم' },
      { en: 'full check done undefined scope systems findings handover', ar: 'فحص كامل منجز نطاق غير معرف أنظمة نتائج تسليم' },
      { en: 'nothing abnormal scope unknown negative findings systems covered', ar: 'لا شيء غير طبيعي نطاق مجهول نتائج سلبية أنظمة' },
      { en: 'Correct — focused cardiac chest pain respiratory neurovascular checked scope', ar: 'صحيح — مركز قلبي ألم صدر تنفسي عصبي وعائي مفحوص نطاق' },
    ],
  },
  'q-L04-019-10': {
    vignette: { en: 'Normal focused assessment hour ago confusion rising warning score.', ar: 'تقييم مركز طبيعي قبل ساعة تشوش درجة إنذار صاعدة.' },
    optionRationales: [
      { en: 'Correct — comprehensive assessment escalate consciousness score change narrow explanation', ar: 'صحيح — تقييم شامل صعد تغير وعي درجة تفسير ضيق' },
      { en: 'repeating focused misses systemic cause confusion deterioration score', ar: 'تكرار مركز يفوت سبباً جهازياً تشوش تدهور درجة' },
      { en: 'waiting round rising score confusion delayed escalation danger', ar: 'انتظار جولة درجة صاعدة تشوش تصعيد متأخر خطر' },
      { en: 'anxiety recording dismisses delirium sepsis hypoxia confusion causes', ar: 'تسجيل قلق يرفض هذياناً إنتاناً نقص أكسجة أسباب تشوش' },
    ],
  },
  'q-L04-019-11': {
    vignette: { en: 'Hip fracture older leg focused omission delirium hydration pressure.', ar: 'كسر ورك مسن ساق مركز إغفال هذيان ترطيب ضغط.' },
    optionRationales: [
      { en: 'shoe size mobility footwear minor immediate risk omission', ar: 'مقاس حذاء تحرك حذاء إغفال خطر فوري صغير' },
      { en: 'Correct — delirium hydration pressure areas hip fracture major risks', ar: 'صحيح — هذيان ترطيب مناطق ضغط كسر ورك مخاطر كبرى' },
      { en: 'hobbies psychosocial history not immediate hip fracture harm', ar: 'هوايات تاريخ نفسي اجتماعي لا ضرر كسر ورك فوري' },
      { en: 'family history background not immediate delirium dehydration pressure', ar: 'تاريخ عائلة خلفية لا هذيان جفاف ضغط فوري' },
    ],
  },
  'q-L04-019-12': {
    vignette: { en: 'Chronic leg ulcer unchanged weight loss focused wound checks.', ar: 'قرحة ساق مزمنة بلا تغير فقد وزن فحوص جرح مركزة.' },
    optionRationales: [
      { en: 'same wound check systemic healing impediment weight loss', ar: 'فحص جرح نفسه عائق شفاء جهازي فقد وزن' },
      { en: 'dressing frequency only nutrition systemic disease unassessed healing', ar: 'تكرار ضمادة فقط تغذية مرض جهازي غير مقيم شفاء' },
      { en: 'Correct — broaden nutrition systemic disease impede healing weight loss', ar: 'صحيح — وسع تغذية مرضاً جهازياً يعيق شفاء فقد وزن' },
      { en: 'stable stop assessing nonhealing ulcer weight loss danger', ar: 'مستقر إيقاف تقييم قرحة غير ملتئمة خطر فقد وزن' },
    ],
  },
  // quiz-NV-L04-020 — Assessing the Older Adult — Practice Questions
  'q-L04-020-01': {
    vignette: { en: 'Older adult infection presentation confusion fever response blunted assessment.', ar: 'عرض عدوى بالغ مسن تشوش استجابة حمى مخمدة تقييم.' },
    optionRationales: [
      { en: 'Correct — new confusion without fever common older infection presentation', ar: 'صحيح — تشوش جديد دون حمى عرض عدوى مسن شائع' },
      { en: 'high fever rigors younger robust infection response pattern', ar: 'حمى عالية رعشة نمط استجابة عدوى أصغر قوي' },
      { en: 'productive cough pleuritic pain localising pneumonia presentation signs', ar: 'سعال منتج ألم جنبي علامات عرض التهاب رئة موضعية' },
      { en: 'wound redness local infection sign not systemic presentation', ar: 'احمرار جرح علامة عدوى موضعية لا عرض جهازي' },
    ],
  },
  'q-L04-020-02': {
    vignette: { en: 'Delirium acute fluctuating attention awareness older hospital patient assessment.', ar: 'هذيان حاد متذبذب انتباه وعي تقييم مريض مستشفى مسن.' },
    optionRationales: [
      { en: 'chronic progressive memory dementia slow decline not delirium', ar: 'ذاكرة مزمنة تقدمية خرف تدهور بطيء لا هذيان' },
      { en: 'Correct — acute fluctuating attention awareness delirium hours days onset', ar: 'صحيح — انتباه وعي حاد متذبذب هذيان بدء ساعات أيام' },
      { en: 'persistent low mood depression not fluctuating attention awareness', ar: 'مزاج منخفض مستمر اكتئاب لا انتباه وعي متذبذب' },
      { en: 'normal ageing delirium pathological acute brain dysfunction cause', ar: 'شيخوخة طبيعية هذيان خلل دماغ حاد مرضي سبب' },
    ],
  },
  'q-L04-020-03': {
    vignette: { en: 'Older dizziness postural blood pressure lying standing measurement assessment.', ar: 'دوخة مسن ضغط دم وضعي قياس استلقاء وقوف تقييم.' },
    optionRationales: [
      { en: 'sitting only misses postural drop dizziness falls cause', ar: 'جلوس فقط يفوت انخفاضاً وضعياً سبب دوخة سقوط' },
      { en: 'pulse exercise unsafe dizziness postural pressure assessment priority', ar: 'نبض تمرين غير آمن دوخة أولوية تقييم ضغط وضعي' },
      { en: 'Correct — lying standing pressure postural drop dizziness falls explanation', ar: 'صحيح — ضغط استلقاء وقوف انخفاض وضعي تفسير دوخة سقوط' },
      { en: 'night temperature infection screen not postural dizziness mechanism', ar: 'حرارة ليل فحص عدوى لا آلية دوخة وضعية' },
    ],
  },
  'q-L04-020-04': {
    vignette: { en: 'Collateral history older confusion decline baseline family account importance.', ar: 'تاريخ جانبي تشوش مسن تدهور خط أساس أهمية رواية عائلة.' },
    optionRationales: [
      { en: 'replacing patient account autonomy voice collateral supplements assessment', ar: 'تعويض رواية مريض استقلالية صوت جانبي يكمل تقييماً' },
      { en: 'legal requirement every case collateral history not universal', ar: 'متطلب قانوني كل حالة تاريخ جانبي لا عالمي' },
      { en: 'examination still needed collateral history guides focused assessment', ar: 'فحص ما زال لازماً تاريخ جانبي يوجه تقييماً مركزاً' },
      { en: 'Correct — usual state comparison confusion decline new change detection', ar: 'صحيح — مقارنة حالة معتادة كشف تغير تشوش تدهور جديد' },
    ],
  },
  'q-L04-020-05': {
    vignette: { en: 'Older fall admission temperature normal pulse raised infection assessment.', ar: 'دخول سقوط مسن حرارة طبيعية نبض مرتفع تقييم عدوى.' },
    optionRationales: [
      { en: 'Correct — assess infection dehydration delirium temperature unreliable older screening', ar: 'صحيح — قيم عدوى جفافاً هذياناً حرارة غير موثوقة فحص مسن' },
      { en: 'excluding infection no fever older blunted response danger', ar: 'استبعاد عدوى لا حمى استجابة مسن مخمدة خطر' },
      { en: 'waiting fever delays infection fall cause investigation treatment', ar: 'انتظار حمى يؤخر تحقيق علاج سبب عدوى سقوط' },
      { en: 'age alone attribution misses infection dehydration delirium causes', ar: 'نسبة عمر وحده تفوت أسباب عدوى جفاف هذيان' },
    ],
  },
  'q-L04-020-06': {
    vignette: { en: 'Dementia sudden overnight confusion agitation delirium superimposed assessment patient.', ar: 'خرف تشوش هياج ليلي مفاجئ هذيان متراكب تقييم مريض.' },
    optionRationales: [
      { en: 'expected dementia progression sudden change delirium cause search', ar: 'تقدم خرف متوقع تغير مفاجئ بحث سبب هذيان' },
      { en: 'Correct — delirium cause pain infection retention sudden dementia change', ar: 'صحيح — سبب هذيان ألم عدوى احتباس تغير خرف مفاجئ' },
      { en: 'restraint falls prevention worsens delirium agitation injury risk', ar: 'تقييد وقاية سقوط يفاقم هذياناً هياجاً خطر إصابة' },
      { en: 'sedative without assessment masks delirium cause respiratory harm', ar: 'مهدئ دون تقييم يخفي سبب هذيان ضرر تنفس' },
    ],
  },
  'q-L04-020-07': {
    vignette: { en: 'Medicine review new fall older antihypertensive postural drop explanation.', ar: 'مراجعة دواء سقوط جديد مسن خافض ضغط تفسير انخفاض وضعي.' },
    optionRationales: [
      { en: 'stable inhaler bronchodilator unlikely new fall postural mechanism', ar: 'بخاخ موسع مستقر غير محتمل آلية وضعية سقوط جديد' },
      { en: 'topical emollient skin cream no systemic fall effect', ar: 'مطري موضعي كريم جلد لا تأثير سقوط جهازي' },
      { en: 'Correct — new antihypertensive postural drop reversible fall cause medicine', ar: 'صحيح — خافض ضغط جديد انخفاض وضعي سبب سقوط دوائي عكوس' },
      { en: 'vitamin supplement stable unlikely acute fall mechanism explanation', ar: 'مكمل فيتامين مستقر غير محتمل تفسير آلية سقوط حاد' },
    ],
  },
  'q-L04-020-08': {
    vignette: { en: 'Older patient refuses investigation capacity decision nurse response assessment.', ar: 'مريض مسن يرفض تحقيقاً قدرة قرار استجابة ممرضة تقييم.' },
    optionRationales: [
      { en: 'family overrule capacitous adult autonomy rights decision making', ar: 'عائلة تلغي استقلالية بالغ قادر حقوق اتخاذ قرار' },
      { en: 'doctor order proceeding consent refusal capacity violation harm', ar: 'أمر طبيب متابعة موافقة رفض انتهاك قدرة ضرر' },
      { en: 'noncompliance recording no exploration concerns capacity support abandonment', ar: 'تسجيل عدم امتثال لا استكشاف قلق قدرة دعم ترك' },
      { en: 'Correct — explain explore concerns respect capacitous decision informed support', ar: 'صحيح — اشرح استكشف قلقاً احترم قراراً قادراً دعماً مستنيراً' },
    ],
  },
  'q-L04-020-09': {
    vignette: { en: 'Geriatric screen domains function cognition nutrition continence falls assessment.', ar: 'مجالات فحص مسنين وظيفة إدراك تغذية سلس سقوط تقييم.' },
    optionRationales: [
      { en: 'Correct — function cognition nutrition continence falls geriatric syndromes screen', ar: 'صحيح — وظيفة إدراك تغذية سلس سقوط فحص متلازمات مسنين' },
      { en: 'height weight blood group measurements not geriatric domains', ar: 'طول وزن فصيلة دم قياسات لا مجالات مسنين' },
      { en: 'vision dental only narrow screen misses function cognition', ar: 'بصر أسنان فقط فحص ضيق يفوت وظيفة إدراكاً' },
      { en: 'cardiac enzymes radiograph investigations not geriatric assessment domains', ar: 'إنزيمات قلب أشعة تحقيقات لا مجالات تقييم مسنين' },
    ],
  },
  'q-L04-020-10': {
    vignette: { en: 'Urinary infection older drowsy inattentive delirium multifactorial care assessment.', ar: 'عدوى بولية مسن نعسان غير منتبه هذيان رعاية متعددة عوامل تقييم.' },
    optionRationales: [
      { en: 'ageing acceptance drowsiness delirium infection cause missed danger', ar: 'قبول شيخوخة نعاس هذيان سبب عدوى فائت خطر' },
      { en: 'Correct — delirium treat infection hydration pain constipation multifactorial care', ar: 'صحيح — هذيان عالج عدوى ترطيباً ألماً إمساكاً رعاية متعددة' },
      { en: 'fluid restriction frequency worsens dehydration delirium urinary infection', ar: 'تقييد سائل تكرار يفاقم جفافاً هذياناً عدوى بولية' },
      { en: 'night sedative sleep worsens delirium falls respiratory depression', ar: 'مهدئ ليلي نوم يفاقم هذياناً سقوطاً كبت تنفس' },
    ],
  },
  'q-L04-020-11': {
    vignette: { en: 'Frail older multiple conditions limited prognosis care planning priorities.', ar: 'مسن واهن حالات متعددة إنذار محدود أولويات تخطيط رعاية.' },
    optionRationales: [
      { en: 'clinic order logistics patient goals deterioration preferences planning', ar: 'ترتيب عيادة لوجستيات أهداف مريض تفضيلات تدهور تخطيط' },
      { en: 'family preference without patient autonomy goals voice excluded', ar: 'تفضيل عائلة دون مريض استقلالية أهداف صوت مستبعد' },
      { en: 'Correct — what matters patient deterioration wishes goals care planning', ar: 'صحيح — ما يهم مريض رغبات تدهور أهداف تخطيط رعاية' },
      { en: 'shortest waiting ward access not patient centred goals', ar: 'أقصر انتظار عنبر وصول لا أهداف متمركزة مريض' },
    ],
  },
  'q-L04-020-12': {
    vignette: { en: 'Hip fracture repair day two acute confusion delirium harm reduction.', ar: 'إصلاح كسر ورك يوم اثنان تشوش حاد تقليل ضرر هذيان.' },
    optionRationales: [
      { en: 'wrist restraints night delirium agitation injury falls worsening', ar: 'قيود معصم ليل هذيان هياج إصابة تفاقم سقوط' },
      { en: 'fluid reduction toilet visits dehydration delirium worsening cause', ar: 'تقليل سائل زيارات حمام جفاف تفاقم سبب هذيان' },
      { en: 'benzodiazepine sleep delirium confusion falls prolonged hospital stay', ar: 'بنزوديازيبين نوم هذيان تشوش سقوط إقامة مستشفى مطولة' },
      { en: 'Correct — find pain constipation retention hypoxia drugs non-drug measures', ar: 'صحيح — جد ألماً إمساكاً احتباساً نقص أكسجة أدوية تدابير غير دوائية' },
    ],
  },
};
