/**
 * Phase 125 question depth, batch 125 — quiz-NV-L04-003 (Inspection, Palpation, Percussion and Auscultation — Practice Questions), quiz-NV-L04-004 (Measuring and Interpreting Vital Signs — Practice Questions), quiz-NV-L04-005 (Recognising Trends in Vital Signs — Practice Questions), quiz-NV-L04-006 (Pain Assessment Using PQRST — Practice Questions), quiz-NV-L04-007 (Selecting and Using Pain Rating Scales — Practice Questions), quiz-NV-L04-008 (Performing a Head-to-Toe Assessment — Practice Questions).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH125_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L04-003 — Inspection, Palpation, Percussion and Auscultation — Practice Questions
  'q-L04-003-01': {
    vignette: { en: 'A nurse begins physical assessment of a newly admitted patient.', ar: 'ممرضة تبدأ تقييماً بدنياً لمريض دخل حديثاً المستشفى.' },
    optionRationales: [
      { en: 'touching first alters findings inspection would have shown', ar: 'لمس أولاً يغير نتائج كان فحص نظر سيظهرها' },
      { en: 'percussion changes sounds and may provoke guarding early', ar: 'قرع يغير أصواتاً وقد يثير حماية عضلية مبكراً' },
      { en: 'listening before looking misses posture colour and movement', ar: 'سماع قبل نظر يفوت وضعية ولوناً وحركة مريض' },
      { en: 'Correct — inspection first preserves findings for every later technique', ar: 'صحيح — فحص نظر أولاً يحفظ نتائج لكل تقنية لاحقة' },
    ],
  },
  'q-L04-003-02': {
    vignette: { en: 'A student chooses stethoscope side for listening to bowel sounds.', ar: 'طالب يختار جهة سماعة للاستماع لأصوات أمعاء مريض.' },
    optionRationales: [
      { en: 'Correct — diaphragm clarifies high pitched breath bowel heart sounds', ar: 'صحيح — حجاب يوضح أصوات تنفس وأمعاء وقلب عالية' },
      { en: 'bell suits low pitched murmurs, diaphragm suits high', ar: 'جرس يناسب نفخات منخفضة وحجاب يناسب عالية' },
      { en: 'blood pressure measurement uses cuff and artery sounds', ar: 'قياس ضغط دم يستخدم كفة وأصوات شريان' },
      { en: 'early fetal tones need specialised Doppler equipment instead', ar: 'نغمات جنين مبكرة تحتاج جهاز دوبلر متخصصاً بدلاً' },
    ],
  },
  'q-L04-003-03': {
    vignette: { en: 'Percussion over a distended abdomen gives a drum like note.', ar: 'قرع بطن منتفخ يعطي نغمة تشبه طبلاً فارغاً.' },
    optionRationales: [
      { en: 'solid organ gives dull short note not tympany', ar: 'عضو صلب يعطي نغمة باهتة قصيرة لا طبلية' },
      { en: 'Correct — gas in hollow viscus produces drum like tympany', ar: 'صحيح — غاز بأحشاء مجوفة ينتج طبلية تشبه طبلاً' },
      { en: 'free fluid gives dullness shifting with patient position', ar: 'سائل حر يعطي بلادة تنتقل مع وضع مريض' },
      { en: 'bone gives very flat dense percussion note instead', ar: 'عظم يعطي نغمة قرع مسطحة كثيفة بدلاً' },
    ],
  },
  'q-L04-003-04': {
    vignette: { en: 'Chest movement is watched while patient breathes quietly in bed.', ar: 'تراقب حركة صدر بينما مريض يتنفس بهدوء بسريره.' },
    optionRationales: [
      { en: 'skin temperature is felt by palpation with hands', ar: 'حرارة جلد تحس بجس باليدين على جلد' },
      { en: 'abdominal mass is felt through palpation not inspection', ar: 'كتلة بطن تحس بجس لا بفحص نظر' },
      { en: 'Correct — unequal chest expansion seen by watching chest rise', ar: 'صحيح — تمدد صدر غير متساوٍ يرى بمراقبة ارتفاع صدر' },
      { en: 'muscle guarding felt as resistance during palpation examination', ar: 'حماية عضلية تحس مقاومة أثناء فحص جس' },
    ],
  },
  'q-L04-003-05': {
    vignette: { en: 'A patient guards severe pain in right lower abdominal quadrant.', ar: 'مريض يحمي ألماً شديداً بربع بطن أيمن سفلي.' },
    optionRationales: [
      { en: 'painful area first causes guarding hiding remaining abdomen', ar: 'منطقة مؤلمة أولاً تسبب حماية تخفي باقي بطن' },
      { en: 'firm deep pressure worsens pain and obscures findings', ar: 'ضغط عميق قوي يفاقم ألماً ويحجب نتائج فحص' },
      { en: 'skipping palpation loses tenderness and mass information needed', ar: 'تخطي جس يفقد معلومات إيلام وكتلة لازمة' },
      { en: 'Correct — palpate painful quadrant last after other quadrants examined', ar: 'صحيح — اجس ربعاً مؤلماً أخيراً بعد فحص أرباع أخرى' },
    ],
  },
  'q-L04-003-06': {
    vignette: { en: 'No bowel sounds heard during brief abdominal auscultation attempt.', ar: 'لا أصوات أمعاء مسموعة أثناء محاولة تسمع بطن قصيرة.' },
    optionRationales: [
      { en: 'Correct — listen prolonged period before declaring bowel sounds absent', ar: 'صحيح — استمع فترة مطولة قبل إعلان غياب أصوات أمعاء' },
      { en: 'deep palpation stimulating bowel distorts assessment and hurts', ar: 'جس عميق منبه أمعاء يشوه تقييماً ويؤلم' },
      { en: 'firm percussion cannot restart peristalsis in paralytic ileus', ar: 'قرع قوي لا يعيد حركة أمعاء بشلل معوي' },
      { en: 'brief listening misses intermittent quiet bowel sounds easily', ar: 'سماع قصير يفوت أصوات أمعاء متقطعة هادئة' },
    ],
  },
  'q-L04-003-07': {
    vignette: { en: 'Abdominal examination sequence is planned before touching patient abdomen.', ar: 'تسلسل فحص بطن يخطط قبل لمس بطن مريض.' },
    optionRationales: [
      { en: 'percussion stimulates bowel changing sounds heard afterwards significantly', ar: 'قرع ينبه أمعاء مغيراً أصواتاً مسموعة بعده كثيراً' },
      { en: 'Correct — auscultate before percussion palpation preserves true bowel sounds', ar: 'صحيح — تسمع قبل قرع وجس يحفظ أصوات أمعاء حقيقية' },
      { en: 'deep palpation first provokes guarding and bowel activity', ar: 'جس عميق أولاً يثير حماية ونشاط أمعاء' },
      { en: 'eating before examination alters bowel sounds and comfort', ar: 'أكل قبل فحص يغير أصوات أمعاء وراحة مريض' },
    ],
  },
  'q-L04-003-08': {
    vignette: { en: 'Percussion right upper quadrant gives expected dull note today.', ar: 'قرع ربع أيمن علوي يعطي نغمة باهتة متوقعة.' },
    optionRationales: [
      { en: 'stomach bubble left upper quadrant gives tympanic note', ar: 'فقاعة معدة بربع أيسر علوي تعطي نغمة طبلية' },
      { en: 'descending colon left side contains gas giving resonance', ar: 'قولون نازل أيسر يحوي غازاً معطياً رنيناً' },
      { en: 'Correct — solid liver produces dullness over right upper quadrant', ar: 'صحيح — كبد صلب ينتج بلادة فوق ربع أيمن علوي' },
      { en: 'left lung base air filled gives resonant note', ar: 'قاعدة رئة يسرى مملوءة هواء تعطي رنيناً' },
    ],
  },
  'q-L04-003-09': {
    vignette: { en: 'Patient winces as nurse begins deep abdominal palpation pressure.', ar: 'مريض يجفل بينما ممرضة تبدأ ضغط جس بطن عميق.' },
    optionRationales: [
      { en: 'continuing quickly ignores pain information and risks harm', ar: 'متابعة سريعة تتجاهل معلومة ألم وتخاطر بضرر' },
      { en: 'pressing harder for rebound worsens pain unnecessarily today', ar: 'ضغط أقوى لارتداد يفاقم ألماً بلا داعٍ' },
      { en: 'recording normal falsifies examination when pain present clearly', ar: 'تسجيل طبيعي يزيف فحصاً حين ألم حاضر' },
      { en: 'Correct — stop return light palpation ask about pain character', ar: 'صحيح — توقف وعد لجس خفيف واسأل طابع ألم' },
    ],
  },
  'q-L04-003-10': {
    vignette: { en: 'Pulsating midline abdominal mass felt during routine examination today.', ar: 'كتلة بطن نابضة بخط وسط تحس بفحص روتيني.' },
    optionRationales: [
      { en: 'Correct — stop deep palpation document report possible aortic aneurysm', ar: 'صحيح — أوقف جساً عميقاً ووثق وأبلغ تمدد أبهر محتملاً' },
      { en: 'deep pressure measuring size could rupture aneurysm dangerously', ar: 'ضغط عميق لقياس حجم قد يمزق تمدداً خطيراً' },
      { en: 'firm percussion over aneurysm risks rupture and pain', ar: 'قرع قوي فوق تمدد يخاطر تمزقاً وألماً شديداً' },
      { en: 'painless aneurysm still life threatening if it ruptures', ar: 'تمدد بلا ألم ما زال مهدد حياة بتمزق' },
    ],
  },
  'q-L04-003-11': {
    vignette: { en: 'Thin older patient has hyperresonance over both upper lung fields.', ar: 'مريض مسن نحيف لديه فرط رنين فوق حقلي رئة علويين.' },
    optionRationales: [
      { en: 'pleural effusion fluid gives dullness not hyperresonance note', ar: 'انصباب جنبي سائل يعطي بلادة لا فرط رنين' },
      { en: 'Correct — hyperinflation chronic airflow obstruction traps excess air bilaterally', ar: 'صحيح — فرط انتفاخ انسداد هواء مزمن يحبس هواء زائداً' },
      { en: 'pneumonia consolidation gives dullness and bronchial breathing sounds', ar: 'تكثف التهاب رئة يعطي بلادة وأصوات تنفس قصبية' },
      { en: 'bilateral hyperresonance needs interpretation against history examination findings', ar: 'فرط رنين ثنائي يحتاج تفسيراً مقابل تاريخ وفحص' },
    ],
  },
  'q-L04-003-12': {
    vignette: { en: 'Basal crackles clear after patient breathes deeply and coughs.', ar: 'خراخر قاعدية تزول بعد تنفس عميق وسعال مريض.' },
    optionRationales: [
      { en: 'pulmonary oedema crackles persist despite coughing deep breaths', ar: 'خراخر وذمة رئة تستمر رغم سعال وتنفس عميق' },
      { en: 'consolidation crackles do not clear simply with cough', ar: 'خراخر تكثف لا تزول ببساطة مع سعال' },
      { en: 'Correct — atelectatic small airways reopen clearing crackles after cough', ar: 'صحيح — مجاري هواء صغيرة منخمصة تعيد فتح مزيلة خراخر' },
      { en: 'pleural rub is grating sound not clearing crackles', ar: 'احتكاك جنبي صوت صرير لا خراخر تزول' },
    ],
  },
  // quiz-NV-L04-004 — Measuring and Interpreting Vital Signs — Practice Questions
  'q-L04-004-01': {
    vignette: { en: 'Resting adult respiratory rate counted during routine observation round.', ar: 'معدل تنفس بالغ راحة يعد بجولة ملاحظة روتينية.' },
    optionRationales: [
      { en: 'Correct — sixteen breaths minute sits within normal adult range', ar: 'صحيح — ستة عشر نفساً دقيقة ضمن نطاق بالغ طبيعي' },
      { en: 'eight breaths minute is abnormally slow bradypnoea range', ar: 'ثمانية أنفاس دقيقة بطء تنفس غير طبيعي' },
      { en: 'twenty six breaths minute indicates tachypnoea needing assessment', ar: 'ستة وعشرون نفساً دقيقة يدل تسارع تنفس يحتاج تقييماً' },
      { en: 'thirty two breaths minute severe tachypnoea urgent assessment', ar: 'اثنان وثلاثون نفساً دقيقة تسارع شديد يحتاج تقييماً عاجلاً' },
    ],
  },
  'q-L04-004-02': {
    vignette: { en: 'Resting adult pulse checked at radial artery this morning.', ar: 'نبض بالغ راحة يفحص بشريان كعبري هذا الصباح.' },
    optionRationales: [
      { en: 'forty to sixty mostly bradycardia below normal resting', ar: 'أربعون لستين غالباً بطء قلب تحت راحة طبيعية' },
      { en: 'Correct — sixty to hundred normal adult resting pulse range', ar: 'صحيح — ستون لمئة نطاق نبض بالغ راحة طبيعي' },
      { en: 'hundred to twenty tachycardia above normal resting range', ar: 'مئة لعشرين تسارع قلب فوق نطاق راحة طبيعي' },
      { en: 'very fast resting pulse needs urgent cause assessment', ar: 'نبض راحة سريع جداً يحتاج تقييم سبب عاجلاً' },
    ],
  },
  'q-L04-004-03': {
    vignette: { en: 'Healthy adult saturation measured breathing room air at rest.', ar: 'تشبع بالغ سليم يقاس متنفساً هواء غرفة براحة.' },
    optionRationales: [
      { en: 'mid eighties saturation indicates significant hypoxaemia needing action', ar: 'تشبع منتصف ثمانينات يدل نقص أكسجة مهم يحتاج تصرفاً' },
      { en: 'seventies saturation severe hypoxaemia emergency assessment required immediately', ar: 'تشبع سبعينات نقص أكسجة شديد يحتاج تقييم طارئ' },
      { en: 'Correct — ninety five upward normal healthy adult room air', ar: 'صحيح — خمسة وتسعون فأعلى طبيعي لبالغ سليم بهواء غرفة' },
      { en: 'healthy adults vary slightly below perfect saturation normally', ar: 'بالغون أصحاء يتفاوتون قليلاً تحت تشبع كامل طبيعياً' },
    ],
  },
  'q-L04-004-04': {
    vignette: { en: 'Adult temperature measured during suspected infection observation round today.', ar: 'حرارة بالغ تقاس بجولة ملاحظة عدوى مشتبهة اليوم.' },
    optionRationales: [
      { en: 'that temperature is normal not fever threshold adult', ar: 'تلك حرارة طبيعية لا عتبة حمى لبالغ' },
      { en: 'normal body temperature below accepted fever threshold definition', ar: 'حرارة جسم طبيعية تحت تعريف عتبة حمى مقبولة' },
      { en: 'that low temperature indicates hypothermia not fever state', ar: 'تلك حرارة منخفضة تدل انخفاض حرارة لا حمى' },
      { en: 'Correct — thirty eight degrees upward usual adult fever threshold', ar: 'صحيح — ثمانية وثلاثون درجة فأعلى عتبة حمى بالغ معتادة' },
    ],
  },
  'q-L04-004-05': {
    vignette: { en: 'Blood pressure cuff looks small on large patient arm.', ar: 'كفة ضغط دم تبدو صغيرة على ذراع مريض كبيرة.' },
    optionRationales: [
      { en: 'Correct — small bladder needs extra pressure reading falsely high', ar: 'صحيح — مثانة صغيرة تحتاج ضغطاً إضافياً قراءة عالية كاذباً' },
      { en: 'undersized cuff overestimates rather than underestimates arterial pressure', ar: 'كفة صغيرة تبالغ لا تقلل ضغطاً شريانياً مقاساً' },
      { en: 'cuff size significantly affects accuracy of pressure reading', ar: 'حجم كفة يؤثر كثيراً بدقة قراءة ضغط' },
      { en: 'reading obtained but inaccurate until correct cuff used', ar: 'قراءة تحصل لكن غير دقيقة حتى كفة صحيحة' },
    ],
  },
  'q-L04-004-06': {
    vignette: { en: 'Nurse counts respirations while appearing check radial pulse instead.', ar: 'ممرضة تعد تنفساً بينما تبدو تفحص نبضاً كعبرياً.' },
    optionRationales: [
      { en: 'patients can count breaths awareness is real issue', ar: 'مرضى يستطيعون عد أنفاس ووعي مشكلة حقيقية' },
      { en: 'Correct — awareness alters breathing rate depth invalidating recorded count', ar: 'صحيح — وعي يغير معدل عمق تنفس مبطلاً عداً مسجلاً' },
      { en: 'covert counting protects accuracy not merely saves time', ar: 'عد خفي يحمي دقة لا يوفر وقتاً فقط' },
      { en: 'order relative pulse irrelevant reason conceal counting purpose', ar: 'ترتيب مقابل نبض غير ذي صلة بسبب إخفاء' },
    ],
  },
  'q-L04-004-07': {
    vignette: { en: 'Apical and radial pulses counted simultaneously for full minute.', ar: 'نبضا قمة وكعبرة يعدان معاً لدقيقة كاملة اليوم.' },
    optionRationales: [
      { en: 'radial alone misses weak beats not reaching periphery', ar: 'كعبري وحده يفوت نبضات ضعيفة لا تصل طرفاً' },
      { en: 'adding rates double counts same cardiac cycle beats', ar: 'جمع معدلين يعد نبضات دورة قلب نفسها مرتين' },
      { en: 'Correct — difference is pulse deficit report possible atrial fibrillation', ar: 'صحيح — فرق عجز نبض أبلغ رجفان أذيني محتملاً فوراً' },
      { en: 'waiting hours delays assessment weak peripheral perfusion cause', ar: 'انتظار ساعات يؤخر تقييم سبب تروية طرفية ضعيفة' },
    ],
  },
  'q-L04-004-08': {
    vignette: { en: 'Dizzy older patient pressure falls markedly on standing up.', ar: 'ضغط مريض مسن دائخ ينخفض بوضوح عند وقوفه.' },
    optionRationales: [
      { en: 'large postural fall with dizziness needs action now', ar: 'انخفاض وضعي كبير مع دوخة يحتاج تصرفاً الآن' },
      { en: 'standing pressure lower not evidence hypertension diagnosis here', ar: 'ضغط وقوف أقل ليس دليل تشخيص ارتفاع ضغط' },
      { en: 'pattern fits orthostatic hypotension not dismiss as error', ar: 'نمط يناسب انخفاض ضغط وضعي لا يرفض خطأً' },
      { en: 'Correct — orthostatic hypotension explains dizziness falls risk needs action', ar: 'صحيح — انخفاض ضغط وضعي يفسر دوخة وخطر سقوط يحتاج تصرفاً' },
    ],
  },
  'q-L04-004-09': {
    vignette: { en: 'Oximeter reading fluctuates on patient cold moving finger today.', ar: 'قراءة مقياس أكسجة تتذبذب على إصبع مريض بارد متحرك.' },
    optionRationales: [
      { en: 'Correct — good waveform probe position confirm signal truly arterial', ar: 'صحيح — موجة جيدة وموضع مجس يؤكدان إشارة شريانية حقيقية' },
      { en: 'dark nail polish can falsely lower saturation reading', ar: 'طلاء أظافر داكن قد يخفض قراءة تشبع كاذباً' },
      { en: 'cold pale finger poor perfusion unreliable saturation signal', ar: 'إصبع بارد شاحب تروية ضعيفة إشارة تشبع غير موثوقة' },
      { en: 'movement artefact makes displayed number unreliable for decisions', ar: 'تشويش حركة يجعل رقماً معروضاً غير موثوق لقرارات' },
    ],
  },
  'q-L04-004-10': {
    vignette: { en: 'Septic patient blood pressure and mean pressure both low.', ar: 'ضغط مريض إنتان ومتوسط ضغطه كلاهما منخفض اليوم.' },
    optionRationales: [
      { en: 'large cuff falsely lowers but sepsis context matters', ar: 'كفة كبيرة تخفض كاذباً لكن سياق إنتان مهم' },
      { en: 'Correct — low mean pressure threatens vital organ perfusion urgently', ar: 'صحيح — متوسط ضغط منخفض يهدد تروية أعضاء حيوية عاجلاً' },
      { en: 'anxiety does not explain hypotension severe sepsis physiology', ar: 'قلق لا يفسر انخفاض ضغط فيزيولوجيا إنتان شديد' },
      { en: 'waiting hour delays resuscitation review organ perfusion failure', ar: 'انتظار ساعة يؤخر إنعاشاً ومراجعة فشل تروية أعضاء' },
    ],
  },
  'q-L04-004-11': {
    vignette: { en: 'Beta blocked patient vomits blood pressure low pulse normal.', ar: 'مريض حاصر بيتا يتقيأ ضغطه منخفض ونبضه طبيعي.' },
    optionRationales: [
      { en: 'beta blockade blunts tachycardia hypovolaemia still possible here', ar: 'حصر بيتا يخمد تسارع قلب ونقص حجم محتمل' },
      { en: 'low pressure fits vomiting volume loss believe reading', ar: 'ضغط منخفض يناسب فقد حجم قيء صدق قراءة' },
      { en: 'Correct — shock without tachycardia occurs when beta blocked patient', ar: 'صحيح — صدمة دون تسارع قلب تحدث بمريض حاصر بيتا' },
      { en: 'waiting pulse rise delays shock treatment dangerously late', ar: 'انتظار ارتفاع نبض يؤخر علاج صدمة خطيراً' },
    ],
  },
  'q-L04-004-12': {
    vignette: { en: 'COPD patient saturation ninety percent usual oxygen therapy today.', ar: 'مريض انسداد رئوي مزمن تشبعه تسعون بالمئة بأكسجين معتاد.' },
    optionRationales: [
      { en: 'maximum oxygen risks carbon dioxide retention chronic hypercapnia', ar: 'أكسجين أقصى يخاطر احتباس ثاني أكسيد كربون مزمن' },
      { en: 'stopping oxygen worsens hypoxaemia despite retention concerns existing', ar: 'إيقاف أكسجين يفاقم نقص أكسجة رغم مخاوف احتباس' },
      { en: 'recording waiting ignores prescribed target baseline comparison needed', ar: 'تسجيل انتظار يتجاهل مقارنة هدف موصوف وخط أساس' },
      { en: 'Correct — judge against prescribed target range patient baseline first', ar: 'صحيح — احكم مقابل نطاق هدف موصوف وخط أساس مريض' },
    ],
  },
  // quiz-NV-L04-005 — Recognising Trends in Vital Signs — Practice Questions
  'q-L04-005-01': {
    vignette: { en: 'Serial observation chart reviewed during deteriorating patient handover discussion.', ar: 'مخطط ملاحظات متسلسلة يراجع بنقاش تسليم مريض متدهور.' },
    optionRationales: [
      { en: 'ward average hides individual patient change from baseline', ar: 'متوسط عنبر يخفي تغير مريض فردي عن أساسه' },
      { en: 'Correct — own baseline shows direction magnitude change for patient', ar: 'صحيح — خط أساسه يظهر اتجاه حجم تغير للمريض' },
      { en: 'previous bed occupant irrelevant comparison clinical trend interpretation', ar: 'شاغل سرير سابق مقارنة غير ذات صلة بتفسير اتجاه' },
      { en: 'textbook range alone misses meaningful within range change', ar: 'نطاق كتاب وحده يفوت تغيراً مهماً داخل نطاق' },
    ],
  },
  'q-L04-005-02': {
    vignette: { en: 'Early deterioration signs reviewed on observation chart teaching round.', ar: 'علامات تدهور مبكر تراجع بجولة تعليم مخطط ملاحظات.' },
    optionRationales: [
      { en: 'blood pressure maintained late by compensatory vasoconstriction mechanisms', ar: 'ضغط دم يحافظ متأخراً بآليات تضيق أوعية تعويضي' },
      { en: 'saturation falls later especially supplemental oxygen masking decline', ar: 'تشبع ينخفض لاحقاً خاصة أكسجين إضافي يخفي تدهوراً' },
      { en: 'Correct — respiratory rate rises earliest compensating hypoxia acidosis pain', ar: 'صحيح — معدل تنفس يرتفع أبكر معوضاً نقص أكسجة وحماضاً' },
      { en: 'temperature change variable slower not earliest deterioration sign', ar: 'تغير حرارة متغير أبطأ لا أبكر علامة تدهور' },
    ],
  },
  'q-L04-005-03': {
    vignette: { en: 'Blood pressure finally falls in patient deteriorating all day.', ar: 'ضغط دم ينخفض أخيراً بمريض متدهور طوال اليوم.' },
    optionRationales: [
      { en: 'sepsis earliest signs respiratory pulse changes before pressure', ar: 'أبكر علامات إنتان تغيرات تنفس ونبض قبل ضغط' },
      { en: 'consistent fall clinical context not assume measurement error', ar: 'انخفاض ثابت سياق سريري لا افترض خطأ قياس' },
      { en: 'arterial pressure directly determines vital organ perfusion pressure', ar: 'ضغط شرياني يحدد مباشرة ضغط تروية أعضاء حيوية' },
      { en: 'Correct — falling pressure late sign compensatory mechanisms failing now', ar: 'صحيح — انخفاض ضغط علامة متأخرة آليات تعويض تفشل الآن' },
    ],
  },
  'q-L04-005-04': {
    vignette: { en: 'Hourly urine output charted low after major surgery today.', ar: 'نتاج بول ساعي مسجل منخفضاً بعد جراحة كبيرة اليوم.' },
    optionRationales: [
      { en: 'Correct — low urine output warns poor renal perfusion oliguria', ar: 'صحيح — نتاج بول منخفض يحذر تروية كلى ضعيفة وقلة بول' },
      { en: 'adequate hydration normally maintains urine output above threshold', ar: 'ترطيب كافٍ يحافظ عادة نتاج بول فوق عتبة' },
      { en: 'persistent oliguria abnormal renal function perfusion warning sign', ar: 'قلة بول مستمرة علامة تحذير وظيفة تروية كلى' },
      { en: 'excess intake would increase not reduce urine output', ar: 'تناول زائد يزيد لا يقلل نتاج بول مريض' },
    ],
  },
  'q-L04-005-05': {
    vignette: { en: 'Respiratory rate climbs saturation falls across afternoon observation rounds.', ar: 'معدل تنفس يصعد وتشبع ينخفض عبر جولات ملاحظة عصر.' },
    optionRationales: [
      { en: 'waiting scheduled observations delays response deteriorating trend clearly', ar: 'انتظار ملاحظات مجدولة يؤخر استجابة اتجاه متدهور بوضوح' },
      { en: 'Correct — escalate now quoting rising rate falling saturation series', ar: 'صحيح — صعد الآن ذاكراً سلسلة معدل صاعد تشبع هابط' },
      { en: 'recording continuing round ignores clear deterioration trend present', ar: 'تسجيل متابعة جولة يتجاهل اتجاه تدهور واضحاً حاضراً' },
      { en: 'near normal individual values mask dangerous combined trend', ar: 'قيم فردية قرب طبيعية تخفي اتجاهاً مجمعاً خطيراً' },
    ],
  },
  'q-L04-005-06': {
    vignette: { en: 'Pulse rises after patient returns walking from bathroom alone.', ar: 'نبض يرتفع بعد عودة مريض ماشياً من حمام وحده.' },
    optionRationales: [
      { en: 'beta blocker prescribing outside nursing response reversible causes', ar: 'وصف حاصر بيتا خارج استجابة تمريض أسباب عكوسة' },
      { en: 'waiting hours misses pain anxiety activity bladder causes', ar: 'انتظار ساعات يفوت أسباب ألم قلق نشاط مثانة' },
      { en: 'Correct — check pain anxiety activity full bladder before deterioration', ar: 'صحيح — افحص ألماً قلقاً نشاطاً مثانة ممتلئة قبل تدهور' },
      { en: 'documenting alone leaves reversible cause untreated unassessed fully', ar: 'توثيق وحده يترك سبباً عكوساً بلا علاج تقييم' },
    ],
  },
  'q-L04-005-07': {
    vignette: { en: 'Fluid resuscitation response assessed after hypotensive episode this evening.', ar: 'استجابة إنعاش سوائل تقيم بعد نوبة انخفاض ضغط مساءً.' },
    optionRationales: [
      { en: 'rising pulse falling urine indicate worsening perfusion state', ar: 'نبض صاعد بول هابط يدل تروية متفاقمة سوءاً' },
      { en: 'falling pressure despite warm skin not improving perfusion', ar: 'ضغط هابط رغم جلد دافئ لا تروية متحسنة' },
      { en: 'rising respiratory rate suggests compensation continuing not recovery', ar: 'معدل تنفس صاعد يوحي تعويضاً مستمراً لا تعافياً' },
      { en: 'Correct — falling pulse rising urine show perfusion recovering well', ar: 'صحيح — نبض هابط بول صاعد يظهر تروية تتعافى جيداً' },
    ],
  },
  'q-L04-005-08': {
    vignette: { en: 'Afebrile patient tachycardic tachypnoeic after abdominal surgery recovery period.', ar: 'مريض بلا حمى متسارع قلب تنفس بعد جراحة بطن.' },
    optionRationales: [
      { en: 'Correct — sepsis possible normal low temperature tachycardia tachypnoea warning', ar: 'صحيح — إنتان محتمل حرارة طبيعية منخفضة تسارع قلب تنفس تحذير' },
      { en: 'combined tachycardia tachypnoea not dismiss normal postoperative', ar: 'تسارع قلب تنفس مجمع لا يرفض طبيعياً بعد عملية' },
      { en: 'anxiety alone unsafe explanation postoperative warning sign combination', ar: 'قلق وحده تفسير غير آمن تركيبة علامات تحذير' },
      { en: 'temperature not hypothermic warming alone misses possible sepsis', ar: 'حرارة ليست انخفاضاً تدفئة وحدها تفوت إنتاناً محتملاً' },
    ],
  },
  'q-L04-005-09': {
    vignette: { en: 'One saturation reading suddenly low patient comfortable pink warm.', ar: 'قراءة تشبع واحدة منخفضة فجأة مريض مرتاح وردي دافئ.' },
    optionRationales: [
      { en: 'persistent tachycardia repeated checks likely real clinical change', ar: 'تسارع قلب مستمر فحوص متكررة تغير سريري حقيقي' },
      { en: 'Correct — correction warm finger proves probe signal measurement error', ar: 'صحيح — تصحيح إصبع دافئ يثبت خطأ إشارة مجس قياس' },
      { en: 'climbing respiratory rate repeated sets real deterioration trend', ar: 'معدل تنفس صاعد مجموعات متكررة اتجاه تدهور حقيقي' },
      { en: 'pressure fall after large vomit physiologically explained change', ar: 'انخفاض ضغط بعد قيء كبير تغير مفسر فيزيولوجياً' },
    ],
  },
  'q-L04-005-10': {
    vignette: { en: 'Early warning score rises sharply over two observation hours.', ar: 'درجة إنذار مبكر ترتفع بشدة بساعتي ملاحظة متتاليتين.' },
    optionRationales: [
      { en: 'repeating hour later delays triggered escalation response needed', ar: 'إعادة بعد ساعة تؤخر استجابة تصعيد مستثارة لازمة' },
      { en: 'recording routine care ignores purpose early warning score', ar: 'تسجيل رعاية روتينية يتجاهل هدف درجة إنذار مبكر' },
      { en: 'Correct — escalate immediately stay patient rising score demands response', ar: 'صحيح — صعد فوراً ابق مريضاً درجة صاعدة تطالب استجابة' },
      { en: 'waiting medical round common avoidable deterioration delay factor', ar: 'انتظار جولة طبية عامل تأخير تدهور قابل تجنب' },
    ],
  },
  'q-L04-005-11': {
    vignette: { en: 'Oxygen saturation reassuring respiratory rate rising patient becoming drowsy.', ar: 'تشبع أكسجين مطمئن معدل تنفس صاعد مريض يصبح نعساناً.' },
    optionRationales: [
      { en: 'saturation masks failing ventilation drowsiness demands urgent assessment', ar: 'تشبع يخفي تهوية فاشلة نعاس يطالب تقييماً عاجلاً' },
      { en: 'reducing oxygen worsens hypoxaemia without assessing ventilation cause', ar: 'تقليل أكسجين يفاقم نقص أكسجة دون تقييم سبب تهوية' },
      { en: 'drowsiness rising rate not comfortable resting state signs', ar: 'نعاس معدل صاعد ليس علامات راحة مريحة أبداً' },
      { en: 'Correct — supplemental oxygen masks deterioration ventilation consciousness falling together', ar: 'صحيح — أكسجين إضافي يخفي تدهور تهوية وعي هابط معاً' },
    ],
  },
  'q-L04-005-12': {
    vignette: { en: 'Known baseline respiratory rate rises notably saturation pressure normal.', ar: 'معدل تنفس خط أساس معروف يرتفع بوضوح تشبع ضغط طبيعيان.' },
    optionRationales: [
      { en: 'Correct — meaningful baseline rise warrants assessment before saturation falls', ar: 'صحيح — ارتفاع خط أساس مهم يستحق تقييماً قبل هبوط تشبع' },
      { en: 'within textbook range still significant individual baseline change', ar: 'داخل نطاق كتاب ما زال تغير أساس فردي مهماً' },
      { en: 'anxiety possible but cannot assume without assessment first', ar: 'قلق محتمل لكن لا افتراض دون تقييم أولاً' },
      { en: 'normal saturation does not make rate rise error', ar: 'تشبع طبيعي لا يجعل ارتفاع معدل خطأ قياس' },
    ],
  },
  // quiz-NV-L04-006 — Pain Assessment Using PQRST — Practice Questions
  'q-L04-006-01': {
    vignette: { en: 'Pain assessment framework letters reviewed with nursing student today.', ar: 'حروف إطار تقييم ألم تراجع مع طالب تمريض اليوم.' },
    optionRationales: [
      { en: 'analgesia quantity belongs medication record not Q element', ar: 'كمية مسكن تنتمي سجل دواء لا عنصر Q' },
      { en: 'last dose timing medication history not pain quality', ar: 'توقيت آخر جرعة تاريخ دواء لا نوعية ألم' },
      { en: 'Correct — Q asks quality character pain patient own words', ar: 'صحيح — Q يسأل نوعية طابع ألم بكلمات مريض' },
      { en: 'sleep quality consequence pain not Q descriptor element', ar: 'نوعية نوم نتيجة ألم لا عنصر وصف Q' },
    ],
  },
  'q-L04-006-02': {
    vignette: { en: 'Patient reports severe pain despite calm facial appearance observed.', ar: 'مريض يبلغ ألماً شديداً رغم مظهر وجه هادئ ملاحظ.' },
    optionRationales: [
      { en: 'facial impression unreliable patients express pain very differently', ar: 'انطباع وجه غير موثوق مرضى يعبرون ألماً مختلفاً' },
      { en: 'heart rate rises many causes not pain proof', ar: 'معدل قلب يرتفع أسباب كثيرة لا إثبات ألم' },
      { en: 'family opinion supplements never replaces patient own report', ar: 'رأي عائلة يكمل لا يعوض تقرير مريض أبداً' },
      { en: 'Correct — self report standard evidence subjective pain experience itself', ar: 'صحيح — تقرير ذاتي دليل معياري تجربة ألم ذاتية نفسها' },
    ],
  },
  'q-L04-006-03': {
    vignette: { en: 'Chest pain location radiation explored during pain assessment interview.', ar: 'موضع ألم صدر وانتشاره يستكشفان بمقابلة تقييم ألم.' },
    optionRationales: [
      { en: 'Correct — R region radiation where pain spreads from origin', ar: 'صحيح — R منطقة انتشار حيث ألم ينتشر من منشأ' },
      { en: 'severity is S element numeric pain score rating', ar: 'شدة عنصر S تقييم درجة ألم رقمية' },
      { en: 'relief provocation is P element pain framework', ar: 'تخفيف إثارة عنصر P إطار ألم سريري' },
      { en: 'onset timing is T element pain history', ar: 'بدء توقيت عنصر T تاريخ ألم مريض' },
    ],
  },
  'q-L04-006-04': {
    vignette: { en: 'Pain timing questions asked during admission nursing assessment today.', ar: 'أسئلة توقيت ألم تسأل بتقييم تمريض دخول اليوم.' },
    optionRationales: [
      { en: 'worse factors explore provocation P element not timing', ar: 'عوامل أسوأ تستكشف إثارة P لا توقيتاً' },
      { en: 'Correct — night waking timing detail also indicates pain severity', ar: 'صحيح — إيقاظ ليلي تفصيل توقيت يدل أيضاً شدة ألم' },
      { en: 'burning aching describes quality Q element pain character', ar: 'حارق مؤلم يصف نوعية Q طابع ألم' },
      { en: 'spread back explores radiation R element pain location', ar: 'انتشار ظهر يستكشف انتشار R موضع ألم' },
    ],
  },
  'q-L04-006-05': {
    vignette: { en: 'Severe pain score sleepless nights recorded assessment still incomplete.', ar: 'درجة ألم شديدة ليالٍ بلا نوم مسجلة تقييم ناقص.' },
    optionRationales: [
      { en: 'severity score already given patient reported eight ten', ar: 'درجة شدة معطاة مريض أبلغ ثمانية عشرة' },
      { en: 'age demographic not missing descriptive pain assessment element', ar: 'عمر ديموغرافي ليس عنصر تقييم ألم وصفي مفقوداً' },
      { en: 'Correct — provocation quality radiation pattern still needed plan treatment', ar: 'صحيح — نمط إثارة نوعية انتشار ما زال لازماً خطة علاج' },
      { en: 'next round timing irrelevant completing pain assessment framework', ar: 'توقيت جولة تالية غير ذي صلة إكمال إطار' },
    ],
  },
  'q-L04-006-06': {
    vignette: { en: 'Postoperative patient opioid misuse history reports severe pain now.', ar: 'مريض بعد عملية تاريخ سوء أفيون يبلغ ألماً شديداً.' },
    optionRationales: [
      { en: 'withholding analgesia harmful undertreatment postoperative severe pain episode', ar: 'حجب مسكن علاج ناقص ضار ألم شديد بعد عملية' },
      { en: 'non drug measures alone inadequate severe postoperative pain', ar: 'تدابير غير دوائية وحدها غير كافية ألم شديد' },
      { en: 'labelling drug seeking without assessment stigmatises misses pain', ar: 'وصم بحث مخدر دون تقييم يوصم يفوت ألماً' },
      { en: 'Correct — treat reported pain monitor sedation respiratory rate closely', ar: 'صحيح — عالج ألماً مبلغاً راقب تخديراً معدل تنفس عن قرب' },
    ],
  },
  'q-L04-006-07': {
    vignette: { en: 'Pain score halves shortly after intravenous opioid dose given.', ar: 'درجة ألم تنتصف بعد جرعة أفيون وريدية معطاة بقليل.' },
    optionRationales: [
      { en: 'Correct — record response reassess remaining need further analgesia plan', ar: 'صحيح — سجل استجابة أعد تقييم حاجة باقية مسكن إضافي' },
      { en: 'waiting hours misses intravenous opioid peak effect assessment', ar: 'انتظار ساعات يفوت تقييم ذروة تأثير أفيون وريدي' },
      { en: 'recording unchanged falsifies clear reported pain improvement response', ar: 'تسجيل بلا تغير يزيف تحسن ألم مبلغ واضحاً' },
      { en: 'second full dose immediately risks sedation respiratory depression', ar: 'جرعة كاملة ثانية فوراً تخاطر تخديراً كبت تنفس' },
    ],
  },
  'q-L04-006-08': {
    vignette: { en: 'Several patients describe chest discomfort patterns triage nurse reviews.', ar: 'مرضى عدة يصفون أنماط انزعاج صدر تراجعها ممرضة فرز.' },
    optionRationales: [
      { en: 'burning swallowing hot drinks suggests oesophageal irritation cause', ar: 'حرقان بلع مشروبات ساخنة يوحي تهيج مريء سبباً' },
      { en: 'Correct — weight chest radiation jaw classic ischaemic cardiac pattern', ar: 'صحيح — ثقل صدر انتشار فك نمط قلب إقفاري كلاسيكي' },
      { en: 'knee bending pain musculoskeletal joint origin not cardiac', ar: 'ألم ثني ركبة منشأ مفصل عضلي هيكلي لا قلب' },
      { en: 'runny nose sneezing upper respiratory infection pattern instead', ar: 'سيلان أنف عطاس نمط عدوى تنفسية علوية بدلاً' },
    ],
  },
  'q-L04-006-09': {
    vignette: { en: 'Patient limited ward language cannot describe pain character clearly.', ar: 'مريض لغة عنبر محدودة لا يصف طابع ألم بوضوح.' },
    optionRationales: [
      { en: 'pulse alone nonspecific unreliable pain severity measure tool', ar: 'نبض وحده غير نوعي أداة شدة ألم غير موثوقة' },
      { en: 'assuming absent pain discriminates language barrier patient unfairly', ar: 'افتراض غياب ألم يميز مريض حاجز لغة ظلماً' },
      { en: 'Correct — translated scale interpreter behaviour observation documented together properly', ar: 'صحيح — مقياس مترجم مترجم ملاحظة سلوك توثق معاً صحيحاً' },
      { en: 'family guess official score inaccurate excludes patient experience', ar: 'تخمين عائلة درجة رسمية غير دقيق يستبعد تجربة مريض' },
    ],
  },
  'q-L04-006-10': {
    vignette: { en: 'Metastatic cancer pain constant current analgesic dose no longer works.', ar: 'ألم سرطان منتشر ثابت جرعة مسكن حالية لم تعد تعمل.' },
    optionRationales: [
      { en: 'tolerance disease progression possible reassurance alone dismissive unsafe', ar: 'تحمل تقدم مرض محتمل طمأنة وحدها رافضة غير آمنة' },
      { en: 'doubling dose without order unauthorised dangerous prescribing act', ar: 'مضاعفة جرعة دون أمر فعل وصف خطير غير مصرح' },
      { en: 'expected cancer pain still deserves improved control plan', ar: 'ألم سرطان متوقع ما زال يستحق خطة ضبط محسنة' },
      { en: 'Correct — report change review analgesic plan dose route options', ar: 'صحيح — أبلغ تغيراً راجع خطة مسكن خيارات جرعة طريق' },
    ],
  },
  'q-L04-006-11': {
    vignette: { en: 'Abdominal pain eases leaning forward worsens lying flat supine.', ar: 'ألم بطن يخف انحناء أماماً يفاقم استلقاء مسطحاً ظهراً.' },
    optionRationales: [
      { en: 'Correct — pancreatic inflammation classic relief leaning forward positional pattern', ar: 'صحيح — التهاب بنكرياس تخفيف كلاسيكي انحناء أمام نمط وضعي' },
      { en: 'kidney stone colic restless no comfortable position pattern', ar: 'مغص حصوة كلى قلق لا وضع مريح نمطاً' },
      { en: 'reflux worse lying flat but burning acid character', ar: 'ارتجاع أسوأ استلقاء لكن طابع حمض حارق عادة' },
      { en: 'appendicitis pain movement coughing worsen right lower quadrant', ar: 'ألم زائدة حركة سعال يفاقمان ربعاً أيمن سفلياً' },
    ],
  },
  'q-L04-006-12': {
    vignette: { en: 'Patient smiling phone conversation reports very severe pain score.', ar: 'مريض مبتسم محادثة هاتف يبلغ درجة ألم شديدة جداً.' },
    optionRationales: [
      { en: 'lowering score behaviour invalidates subjective self report standard', ar: 'خفض درجة سلوك يبطل معيار تقرير ذاتي شخصي' },
      { en: 'Correct — accept reported score assess further appearance varies widely', ar: 'صحيح — اقبل درجة مبلغة قيم أكثر مظهر يتفاوت واسعاً' },
      { en: 'challenging inconsistency damages trust may silence future reporting', ar: 'تحدي تناقض يضر ثقة قد يسكت إبلاغاً مستقبلياً' },
      { en: 'delaying analgesia behaviour judgment undertreats reported severe pain', ar: 'تأخير مسكن حكم سلوك يعالج ناقصاً ألماً شديداً مبلغاً' },
    ],
  },
  // quiz-NV-L04-007 — Selecting and Using Pain Rating Scales — Practice Questions
  'q-L04-007-01': {
    vignette: { en: 'Numeric pain scale explained patient before surgery recovery assessment.', ar: 'مقياس ألم رقمي يشرح مريضاً قبل تقييم تعافي جراحة.' },
    optionRationales: [
      { en: 'one five scale not standard numeric rating scale', ar: 'مقياس واحد خمسة ليس مقياس تقييم رقمي معياري' },
      { en: 'percentage scale not standard bedside numeric pain rating', ar: 'مقياس نسبة ليس تقييم ألم رقمي سريري معياري' },
      { en: 'three point scale too narrow standard numeric rating', ar: 'مقياس ثلاث نقاط ضيق جداً تقييم رقمي معياري' },
      { en: 'Correct — zero no pain ten worst imaginable pain standard', ar: 'صحيح — صفر لا ألم عشرة أسوأ ألم متخيل معياري' },
    ],
  },
  'q-L04-007-02': {
    vignette: { en: 'Three year old child pain assessed after minor procedure today.', ar: 'ألم طفل ثلاث سنوات يقيم بعد إجراء صغير اليوم.' },
    optionRationales: [
      { en: 'Correct — faces drawings child matches feeling without number concepts', ar: 'صحيح — رسوم وجوه طفل يطابق شعوراً دون مفاهيم أرقام' },
      { en: 'numeric scale requires number understanding beyond toddler ability', ar: 'مقياس رقمي يتطلب فهم أرقام فوق قدرة طفل' },
      { en: 'visual analogue line abstract marking difficult young child', ar: 'خط تناظر بصري علامة مجردة صعبة طفل صغير' },
      { en: 'verbal descriptors require language comprehension toddler lacks reliably', ar: 'واصفات لفظية تتطلب فهم لغة طفل يفتقده بثقة' },
    ],
  },
  'q-L04-007-03': {
    vignette: { en: 'Pain score change reviewed after analgesia effectiveness ward round.', ar: 'تغير درجة ألم يراجع بعد فعالية مسكن جولة عنبر.' },
    optionRationales: [
      { en: 'half point within measurement noise patient barely notices', ar: 'نصف نقطة داخل ضجيج قياس مريض بالكاد يلاحظ' },
      { en: 'Correct — about two points meaningful noticeable change numeric scale', ar: 'صحيح — نحو نقطتين تغير مهم ملحوظ مقياس رقمي معياري' },
      { en: 'five points unnecessarily large threshold meaningful pain improvement', ar: 'خمس نقاط عتبة كبيرة بلا داعٍ تحسن ألم مهم' },
      { en: 'tiny changes may reflect noise not real improvement', ar: 'تغيرات صغيرة قد تعكس ضجيجاً لا تحسناً حقيقياً' },
    ],
  },
  'q-L04-007-04': {
    vignette: { en: 'Pain tools list reviewed nursing education session this afternoon.', ar: 'قائمة أدوات ألم تراجع جلسة تعليم تمريض عصر اليوم.' },
    optionRationales: [
      { en: 'PAINAD validated behavioural pain scale advanced dementia patients', ar: 'PAINAD مقياس ألم سلوكي معتمد مرضى خرف متقدم' },
      { en: 'FLACC validated behavioural scale young children pain assessment', ar: 'FLACC مقياس سلوكي معتمد تقييم ألم أطفال صغار' },
      { en: 'Correct — heart rate physiological sign not validated pain scale', ar: 'صحيح — معدل قلب علامة فيزيولوجية لا مقياس ألم معتمد' },
      { en: 'faces scale validated self report pain tool children', ar: 'مقياس وجوه أداة ألم تقرير ذاتي معتمدة أطفال' },
    ],
  },
  'q-L04-007-05': {
    vignette: { en: 'Advanced dementia patient grimaces guards abdomen during personal care.', ar: 'مريض خرف متقدم يجفل يحمي بطناً أثناء رعاية شخصية.' },
    optionRationales: [
      { en: 'numeric scale requires reliable verbal report dementia prevents', ar: 'مقياس رقمي يتطلب تقريراً لفظياً موثوقاً خرف يمنعه' },
      { en: 'visual analogue line requires comprehension marking ability absent', ar: 'خط تناظر بصري يتطلب فهماً قدرة علامة غائبة' },
      { en: 'blood pressure nonspecific not behavioural pain assessment tool', ar: 'ضغط دم غير نوعي لا أداة تقييم ألم سلوكي' },
      { en: 'Correct — PAINAD scores observable behaviour advanced dementia pain assessment', ar: 'صحيح — PAINAD يدرج سلوكاً ملاحظاً تقييم ألم خرف متقدم' },
    ],
  },
  'q-L04-007-06': {
    vignette: { en: 'Two nurses record equal scores different pain assessment tools.', ar: 'ممرضتان تسجلان درجات متساوية أدوات تقييم ألم مختلفة.' },
    optionRationales: [
      { en: 'Correct — one tool consistently compare only same tool scores', ar: 'صحيح — أداة واحدة بثبات قارن درجات نفس أداة فقط' },
      { en: 'averaging different scales produces meaningless invalid pain number', ar: 'متوسط مقاييس مختلفة ينتج رقم ألم بلا معنى' },
      { en: 'neither tool inherently more accurate different constructs measured', ar: 'لا أداة أدق بذاتها بنى مختلفة تقاس فعلاً' },
      { en: 'higher score official cherry picking distorts trend monitoring', ar: 'درجة أعلى رسمية انتقاء يشوه مراقبة اتجاه ألم' },
    ],
  },
  'q-L04-007-07': {
    vignette: { en: 'Child introduced faces pain scale before dressing change procedure.', ar: 'طفل يقدم مقياس وجوه ألم قبل إجراء تغيير ضمادة.' },
    optionRationales: [
      { en: 'silent use leaves child guessing faces meaning randomly', ar: 'استخدام صامت يترك طفلاً يخمن معنى وجوه عشوائياً' },
      { en: 'Correct — explain rehearse scale child understands choices before scoring', ar: 'صحيح — اشرح تمرن مقياساً طفل يفهم خيارات قبل تدرج' },
      { en: 'parent score replaces child own pain experience report', ar: 'درجة والد تعوض تقرير تجربة ألم طفل نفسه' },
      { en: 'crying nonspecific distress not substitute validated pain scale', ar: 'بكاء ضيق غير نوعي لا بديل مقياس معتمد' },
    ],
  },
  'q-L04-007-08': {
    vignette: { en: 'Post opioid patient asleep breathing slowly sedation concern raised.', ar: 'مريض بعد أفيون نائم يتنفس ببطء قلق تخدير مثار.' },
    optionRationales: [
      { en: 'leaving sleep hours risks unnoticed respiratory depression worsening', ar: 'ترك نوم ساعات يخاطر كبت تنفس متفاقم غير ملاحظ' },
      { en: 'next dose schedule dangerous respiratory rate already low', ar: 'جرعة تالية مجدولة خطيرة معدل تنفس منخفض أصلاً' },
      { en: 'Correct — wake check sedation breathing follow opioid safety protocol', ar: 'صحيح — أيقظ افحص تخديراً تنفساً اتبع بروتوكول سلامة أفيون' },
      { en: 'recording comfort ignores opioid induced respiratory depression signs', ar: 'تسجيل راحة يتجاهل علامات كبت تنفس محدث أفيون' },
    ],
  },
  'q-L04-007-09': {
    vignette: { en: 'Chronic cancer pain goals discussed patient palliative care review.', ar: 'أهداف ألم سرطان مزمن تناقش مراجعة رعاية تلطيفية مريض.' },
    optionRationales: [
      { en: 'zero always often unachievable unnecessary chronic pain goal', ar: 'صفر دائماً غالباً غير قابل تحقيق هدف غير لازم' },
      { en: 'no analgesia requests silence not comfort function goal', ar: 'لا طلبات مسكن صمت لا هدف راحة وظيفة' },
      { en: 'below eight rest still severe pain poor goal', ar: 'تحت ثمانية راحة ما زال ألماً شديداً هدف ضعيف' },
      { en: 'Correct — sleep desired activity function defines successful chronic control', ar: 'صحيح — نوم نشاط مرغوب وظيفة يعرف ضبطاً مزمناً ناجحاً' },
    ],
  },
  'q-L04-007-10': {
    vignette: { en: 'Limited literacy poor vision patient needs usable pain scale.', ar: 'مريض محو أمية محدود بصر ضعيف يحتاج مقياس ألم قابلاً.' },
    optionRationales: [
      { en: 'Correct — verbal descriptors read aloud need neither reading vision', ar: 'صحيح — واصفات لفظية تقرأ عالياً لا تحتاج قراءة بصراً' },
      { en: 'printed visual line requires vision marking precision ability', ar: 'خط بصري مطبوع يتطلب بصراً قدرة علامة دقيقة' },
      { en: 'small print numeric scale inaccessible poor vision literacy', ar: 'مقياس رقمي طباعة صغيرة غير متاح بصر قراءة ضعيفين' },
      { en: 'delaying scale eye test leaves pain unassessed untreated', ar: 'تأخير مقياس فحص عين يترك ألماً بلا تقييم علاج' },
    ],
  },
  'q-L04-007-11': {
    vignette: { en: 'Pain returns halfway prescribed analgesic interval patient requests more.', ar: 'ألم يعود منتصف فترة مسكن موصوفة مريض يطلب المزيد.' },
    optionRationales: [
      { en: 'early dose without order unauthorised medication administration act', ar: 'جرعة مبكرة دون أمر إعطاء دواء غير مصرح' },
      { en: 'Correct — assess pain contact prescriber inadequate interval plan review', ar: 'صحيح — قيم ألماً اتصل واصفاً مراجعة خطة فترة غير كافية' },
      { en: 'telling wait assessment abandons unrelieved pain patient suffering', ar: 'قول انتظر تقييم يترك ألماً غير مخفف معاناة مريض' },
      { en: 'recording effective falsifies patient reported ongoing pain need', ar: 'تسجيل فعال يزيف حاجة ألم مستمر مبلغ مريض' },
    ],
  },
  'q-L04-007-12': {
    vignette: { en: 'Patient declines opioid analgesia requests heat pack instead today.', ar: 'مريض يرفض مسكن أفيون يطلب كمادة حرارة بدلاً اليوم.' },
    optionRationales: [
      { en: 'insisting opioid overrides autonomy patient treatment preference rights', ar: 'إصرار أفيون يتجاوز استقلالية حقوق تفضيل علاج مريض' },
      { en: 'declining drug does not erase reported pain score', ar: 'رفض دواء لا يمحو درجة ألم مبلغة أبداً' },
      { en: 'Correct — respect choice heat pack reassess pain afterwards effectiveness', ar: 'صحيح — احترم اختياراً كمادة حرارة أعد تقييم ألم فعالية' },
      { en: 'withdrawing analgesia offer punishes preference abandons future relief', ar: 'سحب عرض مسكن يعاقب تفضيلاً يترك تخفيفاً مستقبلياً' },
    ],
  },
  // quiz-NV-L04-008 — Performing a Head-to-Toe Assessment — Practice Questions
  'q-L04-008-01': {
    vignette: { en: 'Head toe assessment begins newly admitted ward patient today.', ar: 'تقييم رأس قدم يبدأ مريض عنبر دخل حديثاً اليوم.' },
    optionRationales: [
      { en: 'Correct — general survey consciousness posture appearance before hands on', ar: 'صحيح — مسح عام وعي وضعية مظهر قبل لمس بدني' },
      { en: 'abdomen later sequence after general survey initial regions', ar: 'بطن لاحقاً تسلسل بعد مسح عام مناطق أولية' },
      { en: 'extremities examined later systematic head toe sequence order', ar: 'أطراف تفحص لاحقاً ترتيب تسلسل رأس قدم منهجي' },
      { en: 'back examined later turning patient systematic assessment sequence', ar: 'ظهر يفحص لاحقاً قلب مريض تسلسل تقييم منهجي' },
    ],
  },
  'q-L04-008-02': {
    vignette: { en: 'Abdominal part head toe assessment examination sequence planned carefully.', ar: 'جزء بطني تقييم رأس قدم تسلسل فحص يخطط بعناية.' },
    optionRationales: [
      { en: 'deep palpation first stimulates bowel alters sounds guarding', ar: 'جس عميق أولاً ينبه أمعاء يغير أصواتاً حماية' },
      { en: 'Correct — auscultation before percussion palpation preserves bowel sounds accuracy', ar: 'صحيح — تسمع قبل قرع جس يحفظ دقة أصوات أمعاء' },
      { en: 'routine abdominal auscultation regardless pain report assessment completeness', ar: 'تسمع بطن روتيني بغض تقرير ألم اكتمال تقييم' },
      { en: 'percussion before auscultation stimulates bowel changing sounds heard', ar: 'قرع قبل تسمع ينبه أمعاء مغيراً أصواتاً مسموعة' },
    ],
  },
  'q-L04-008-03': {
    vignette: { en: 'Pupil check performed during neurological part head toe assessment.', ar: 'فحص حدقة يؤدي جزء عصبي تقييم رأس قدم اليوم.' },
    optionRationales: [
      { en: 'iris colour identification not pupil neurological function assessment', ar: 'لون قزحية تعريف لا تقييم وظيفة حدقة عصبية' },
      { en: 'eyebrow distance irrelevant pupil size equality reactivity', ar: 'مسافة حاجب غير ذات صلة حجم حدقة تساوٍ تفاعل' },
      { en: 'Correct — reaction light completes size equality pupil assessment triad', ar: 'صحيح — تفاعل ضوء يكمل ثلاثية حجم تساوي تقييم حدقة' },
      { en: 'eyelid shape external eye not pupil function sign', ar: 'شكل جفن عين خارجية لا علامة وظيفة حدقة' },
    ],
  },
  'q-L04-008-04': {
    vignette: { en: 'Capillary refill tested fingertip during peripheral circulation assessment round.', ar: 'إعادة ملء شعيري تختبر طرف إصبع جولة تقييم دورة طرفية.' },
    optionRationales: [
      { en: 'hydration influences refill primary judgement peripheral perfusion status', ar: 'ترطيب يؤثر إعادة ملء حكم أساسي حالة تروية طرفية' },
      { en: 'nerve sensation tested touch pinprick not refill timing', ar: 'إحساس عصب يختبر لمساً وخزاً لا توقيت إعادة' },
      { en: 'muscle strength tested movement resistance not capillary refill', ar: 'قوة عضلة تختبر حركة مقاومة لا إعادة شعيرية' },
      { en: 'Correct — refill speed indicates peripheral perfusion circulation adequacy tissue', ar: 'صحيح — سرعة إعادة تدل تروية طرفية كفاية دورة نسيج' },
    ],
  },
  'q-L04-008-05': {
    vignette: { en: 'Head toe findings reviewed thyroid surgery patient recovery ward.', ar: 'نتائج رأس قدم تراجع مريض جراحة درقية عنبر تعافٍ.' },
    optionRationales: [
      { en: 'Correct — hoarseness drooling neck surgery airway haematoma emergency escalation', ar: 'صحيح — بحة سيلان لعاب جراحة رقبة مجرى هواء ورم دموي' },
      { en: 'healed appendectomy scar historical finding no urgent action', ar: 'ندبة زائدة ملتئمة نتيجة تاريخية لا تصرف عاجل' },
      { en: 'mild dry shins skin care routine not emergency', ar: 'جفاف ساقين خفيف رعاية جلد روتينية لا طارئة' },
      { en: 'missing molar dental note not immediate escalation finding', ar: 'ضرس مفقود ملاحظة أسنان لا نتيجة تصعيد فوري' },
    ],
  },
  'q-L04-008-06': {
    vignette: { en: 'Crackles heard left lung base only during chest auscultation.', ar: 'خراخر تسمع قاعدة رئة يسرى فقط أثناء تسمع صدر.' },
    optionRationales: [
      { en: 'unilateral crackles abnormal recording normal falsifies assessment finding', ar: 'خراخر أحادية غير طبيعية تسجيل طبيعي يزيف نتيجة' },
      { en: 'Correct — compare right base fever cough breathlessness report finding', ar: 'صحيح — قارن قاعدة يمنى حمى سعال ضيق نفس أبلغ' },
      { en: 'percussing whole chest before recheck delays correlation reporting', ar: 'قرع صدر كامل قبل إعادة فحص يؤخر ارتباط إبلاغ' },
      { en: 'cough finish round ignores unilateral crackles possible infection', ar: 'سعال إنهاء جولة يتجاهل خراخر أحادية عدوى محتملة' },
    ],
  },
  'q-L04-008-07': {
    vignette: { en: 'Limb assessment sequence taught nursing skills laboratory session today.', ar: 'تسلسل تقييم طرف يعلم جلسة مختبر مهارات تمريض اليوم.' },
    optionRationales: [
      { en: 'pulses before colour inspection violates inspection first principle', ar: 'نبضات قبل فحص لون ينتهك مبدأ فحص أولاً' },
      { en: 'both limbs comparison detects asymmetry affected only misses', ar: 'مقارنة طرفين تكشف عدم تناسق متأثر فقط يفوت' },
      { en: 'Correct — inspect colour temperature refill pulses compare sides sequence', ar: 'صحيح — افحص لوناً حرارة إعادة نبضات قارن جانبين تسلسلاً' },
      { en: 'oedema measurement after colour perfusion assessment sequence order', ar: 'قياس وذمة بعد لون تروية ترتيب تسلسل تقييم' },
    ],
  },
  'q-L04-008-08': {
    vignette: { en: 'Braden score falls notably immobile patient pressure injury risk.', ar: 'درجة برادن تنخفض بوضوح مريض غير متحرك خطر إصابة ضغط.' },
    optionRationales: [
      { en: 'falling score rising risk waiting week unsafe delay', ar: 'درجة هابطة خطر صاعد انتظار أسبوع تأخير غير آمن' },
      { en: 'routine turning insufficient new high pressure injury risk', ar: 'قلب روتيني غير كافٍ خطر إصابة ضغط عالٍ جديد' },
      { en: 'dressing intact skin without inspection hides early damage', ar: 'ضمادة جلد سليم دون فحص تخفي تلفاً مبكراً' },
      { en: 'Correct — prevention plan inspect pressure areas skin immediately now', ar: 'صحيح — خطة وقاية افحص جلد مناطق ضغط فوراً الآن' },
    ],
  },
  'q-L04-008-09': {
    vignette: { en: 'Breath sounds auscultated multiple chest regions systematic assessment today.', ar: 'أصوات تنفس تتسمع مناطق صدر متعددة تقييم منهجي اليوم.' },
    optionRationales: [
      { en: 'Correct — diaphragm bare skin mouth breathing clearest breath sounds', ar: 'صحيح — حجاب جلد عارٍ تنفس فم أوضح أصوات تنفس' },
      { en: 'gown fabric creates noise muffles breath sounds accuracy', ar: 'قماش عباءة يخلق ضجيجاً يكتم دقة أصوات تنفس' },
      { en: 'bell sternum only misses peripheral lung fields sounds', ar: 'جرس قص فقط يفوت أصوات حقول رئة طرفية' },
      { en: 'two breaths region insufficient full inspiration expiration assessment', ar: 'نفسان منطقة غير كافيين تقييم شهيق زفير كاملين' },
    ],
  },
  'q-L04-008-10': {
    vignette: { en: 'Sudden confusion unequal pupils develop during head toe assessment.', ar: 'تشوش مفاجئ حدقتان غير متساويتين يتطوران أثناء تقييم رأس قدم.' },
    optionRationales: [
      { en: 'continuing examination delays neurological emergency raised intracranial pressure', ar: 'متابعة فحص تؤخر طارئة عصبية ضغط داخل قحف مرتفع' },
      { en: 'Correct — escalate neurological emergency stay patient immediate medical review', ar: 'صحيح — صعد طارئة عصبية ابق مريضاً مراجعة طبية فورية' },
      { en: 'assuming tiredness ignores unequal pupils confusion red flags', ar: 'افتراض تعب يتجاهل حدقتين غير متساويتين تشوشاً علامات' },
      { en: 'dim lights tomorrow dangerously delays possible mass lesion', ar: 'تعتيم أضواء غداً يؤخر خطيراً آفة كتلة محتملة' },
    ],
  },
  'q-L04-008-11': {
    vignette: { en: 'Cast leg foot cool pale severe passive stretch pain.', ar: 'قدم ساق جبس باردة شاحبة ألم شديد شد سلبي.' },
    optionRationales: [
      { en: 'elevation waiting hours compartment syndrome muscle death risk', ar: 'رفع انتظار ساعات متلازمة حيز خطر موت عضلة' },
      { en: 'analgesia observation masks progressing compartment syndrome ischaemia signs', ar: 'مسكن ملاحظة يخفي علامات إقفار متلازمة حيز متقدمة' },
      { en: 'Correct — report suspected compartment syndrome immediately urgent surgical review', ar: 'صحيح — أبلغ متلازمة حيز مشتبهة فوراً مراجعة جراحية عاجلة' },
      { en: 'loosening bandage waiting round inadequate compartment pressure emergency', ar: 'فك رباط انتظار جولة غير كافٍ طارئة ضغط حيز' },
    ],
  },
  'q-L04-008-12': {
    vignette: { en: 'Older patient confused tachycardic temperature normal no localising symptoms.', ar: 'مريض مسن مشوش متسارع قلب حرارة طبيعية لا أعراض موضعية.' },
    optionRationales: [
      { en: 'age attribution misses atypical serious infection older adults', ar: 'نسبة عمر تفوت عدوى خطيرة غير نموذجية مسنين' },
      { en: 'fever may absent older infection waiting dangerous delay', ar: 'حمى قد تغيب عدوى مسن انتظار تأخير خطير' },
      { en: 'normal temperature does not make confusion tachycardia normal', ar: 'حرارة طبيعية لا تجعل تشوشاً تسارع قلب طبيعيين' },
      { en: 'Correct — possible serious infection escalate urgent review confusion tachycardia', ar: 'صحيح — عدوى خطيرة محتملة صعد مراجعة عاجلة تشوش تسارع' },
    ],
  },
};
