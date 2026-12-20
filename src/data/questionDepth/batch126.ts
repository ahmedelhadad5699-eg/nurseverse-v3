/**
 * Phase 126 question depth, batch 126 — quiz-NV-L04-009 (Cardiovascular Assessment — Practice Questions), quiz-NV-L04-010 (Auscultating Heart Sounds — Practice Questions), quiz-NV-L04-011 (Respiratory Assessment — Practice Questions), quiz-NV-L04-012 (Auscultating Breath Sounds — Practice Questions), quiz-NV-L04-013 (Neurological Assessment and the Glasgow Coma Scale — Practice Questions), quiz-NV-L04-014 (Assessing the Cranial Nerves — Practice Questions).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH126_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L04-009 — Cardiovascular Assessment — Practice Questions
  'q-L04-009-01': {
    vignette: { en: 'Heart failure patient needs extra pillows sleep flat breathless.', ar: 'مريض فشل قلب يحتاج وسائد إضافية نوم مسطح ضيق نفس.' },
    optionRationales: [
      { en: 'exertional breathlessness dyspnoea not orthopnoea positional symptom definition', ar: 'ضيق جهد ضيق نفس لا عرض وضعي تعريف استلقاء' },
      { en: 'Correct — breathlessness lying flat defines orthopnoea pillow number severity', ar: 'صحيح — ضيق استلقاء مسطح يعرف ضيق استلقاء عدد وسائد شدة' },
      { en: 'pleuritic pain breathing pleural inflammation not orthopnoea symptom', ar: 'ألم جنبي تنفس التهاب جنبة لا عرض استلقاء' },
      { en: 'productive night cough bronchitis secretion not positional breathlessness', ar: 'سعال ليلي منتج التهاب قصبات إفراز لا ضيق وضعي' },
    ],
  },
  'q-L04-009-02': {
    vignette: { en: 'Jugular venous pressure assessed neck veins semi recumbent patient.', ar: 'ضغط وريدي وداجي يقيم أوردة رقبة مريض شبه مستلقٍ.' },
    optionRationales: [
      { en: 'flat position distends neck veins unreadable venous column', ar: 'وضع مسطح ينتفخ أوردة رقبة عمود وريدي غير مقروء' },
      { en: 'standing collapses neck veins venous column disappears below', ar: 'وقوف ينهار أوردة رقبة عمود وريدي يختفي تحت' },
      { en: 'Correct — forty five degrees readable venous column sternal angle', ar: 'صحيح — خمسة وأربعون درجة عمود وريدي مقروء زاوية قصية' },
      { en: 'prone face down impossible assess jugular venous pressure', ar: 'منبطح وجه أسفل مستحيل تقييم ضغط وريدي وداجي' },
    ],
  },
  'q-L04-009-03': {
    vignette: { en: 'Peripheral perfusion checked fingertips cool patient observation round today.', ar: 'تروية طرفية تفحص أطراف أصابع مريض بارد جولة ملاحظة.' },
    optionRationales: [
      { en: 'warm pink extremities indicate good peripheral perfusion present', ar: 'أطراف دافئة وردية تدل تروية طرفية جيدة حاضرة' },
      { en: 'bounding pulses strong flow not reduced peripheral perfusion', ar: 'نبضات قافزة تدفق قوي لا تروية طرفية منخفضة' },
      { en: 'one second refill brisk normal capillary perfusion sign', ar: 'إعادة ثانية واحدة سريعة علامة تروية شعيرية طبيعية' },
      { en: 'Correct — four second refill blood reaches capillary bed slowly', ar: 'صحيح — إعادة أربع ثوانٍ دم يصل سريراً شعيرياً ببطء' },
    ],
  },
  'q-L04-009-04': {
    vignette: { en: 'Heart failure fluid retention tracked daily ward observation chart.', ar: 'احتباس سوائل فشل قلب يتتبع مخطط ملاحظة عنبر يومي.' },
    optionRationales: [
      { en: 'Correct — body weight total fluid changes before oedema appears', ar: 'صحيح — وزن جسم سائل كلي يتغير قبل ظهور وذمة' },
      { en: 'ankle circumference local oedema late insensitive fluid measure', ar: 'محيط كاحل وذمة موضعية قياس سائل متأخر غير حساس' },
      { en: 'urine colour concentration diet drugs not fluid volume', ar: 'لون بول تركيز غذاء أدوية لا حجم سائل' },
      { en: 'blood pressure many influences insensitive daily fluid retention', ar: 'ضغط دم تأثيرات كثيرة غير حساس احتباس سائل يومي' },
    ],
  },
  'q-L04-009-05': {
    vignette: { en: 'Patient wakes night gasping breath sitting edge bed frightened.', ar: 'مريض يستيقظ ليلاً لاهثاً جالساً حافة سرير خائفاً.' },
    optionRationales: [
      { en: 'chronic bronchitis cough sputum not sudden nocturnal gasping', ar: 'التهاب قصبات مزمن سعال بلغم لا لهاث ليلي مفاجئ' },
      { en: 'Correct — paroxysmal nocturnal dyspnoea left ventricular failure pulmonary congestion', ar: 'صحيح — ضيق ليلي انتيابي فشل بطين أيسر احتقان رئوي' },
      { en: 'pulmonary embolus sudden breathlessness any time pleuritic pain', ar: 'انصمام رئوي ضيق مفاجئ أي وقت ألم جنبي' },
      { en: 'anxiety panic possible but cardiac cause exclude first', ar: 'قلق ذعر محتمل لكن سبب قلب يستبعد أولاً' },
    ],
  },
  'q-L04-009-06': {
    vignette: { en: 'Falling cardiac output signs reviewed shocked patient bedside assessment.', ar: 'علامات هبوط نتاج قلب تراجع تقييم سرير مريض صدمة.' },
    optionRationales: [
      { en: 'warm dry skin full pulse good output perfusion', ar: 'جلد دافئ جاف نبض ممتلئ نتاج تروية جيدان' },
      { en: 'bounding pulses flushed skin high flow state signs', ar: 'نبضات قافزة جلد محمر علامات حالة تدفق عالٍ' },
      { en: 'Correct — cool mottled thready pulse oliguria periphery starved flow', ar: 'صحيح — بارد مرقط نبض خيطي قلة بول طرف محروم تدفق' },
      { en: 'ankle swelling strong pulse fluid overload preserved output', ar: 'تورم كاحل نبض قوي حمل سائل نتاج محفوظ' },
    ],
  },
  'q-L04-009-07': {
    vignette: { en: 'Heart failure weight gains rapidly three days home monitoring.', ar: 'وزن فشل قلب يزداد سريعاً ثلاثة أيام مراقبة منزلية.' },
    optionRationales: [
      { en: 'recording continuing misses decompensation rapid fluid retention warning', ar: 'تسجيل متابعة يفوت لا تعويض تحذير احتباس سائل سريع' },
      { en: 'fluid restriction without order unauthorised may harm kidneys', ar: 'تقييد سائل دون أمر غير مصرح قد يضر كليتين' },
      { en: 'repeating next week delays decompensation treatment review dangerously', ar: 'إعادة أسبوع قادم تؤخر مراجعة علاج لا تعويض' },
      { en: 'Correct — assess breathlessness oedema crackles report review diuretic plan', ar: 'صحيح — قيم ضيقاً وذمة خراخر أبلغ مراجعة خطة مدر بول' },
    ],
  },
  'q-L04-009-08': {
    vignette: { en: 'Peripheral arterial disease legs examined vascular assessment clinic today.', ar: 'ساقا مرض شرياني طرفي تفحصان عيادة تقييم وعائي اليوم.' },
    optionRationales: [
      { en: 'Correct — shiny hairless skin weak pulses chronic arterial insufficiency', ar: 'صحيح — جلد لامع بلا شعر نبضات ضعيفة قصور شرياني مزمن' },
      { en: 'warm swollen ankle ulcers venous disease pattern instead', ar: 'ساقان دافئتان متورمتان قرح كاحل نمط وريدي بدلاً' },
      { en: 'bounding foot pulses good arterial flow not disease', ar: 'نبضات قدم قافزة تدفق شرياني جيد لا مرض' },
      { en: 'red hot painful calf inflammation thrombosis infection consideration', ar: 'ربلة حمراء ساخنة مؤلمة التهاب خثار عدوى اعتبار' },
    ],
  },
  'q-L04-009-09': {
    vignette: { en: 'Chest pain patterns compared angina musculoskeletal triage assessment interview.', ar: 'أنماط ألم صدر تقارن ذبحة عضلي هيكلي مقابلة تقييم فرز.' },
    optionRationales: [
      { en: 'arm lifting pain shoulder musculoskeletal movement related pattern', ar: 'ألم رفع ذراع كتف عضلي هيكلي نمط حركة' },
      { en: 'Correct — exertional tightness relieved rest minutes classic ischaemic angina', ar: 'صحيح — ضيق جهد يخف راحة دقائق ذبحة إقفارية كلاسيكية' },
      { en: 'deep breathing pain pleuritic chest wall origin pattern', ar: 'ألم تنفس عميق جنبي منشأ جدار صدر نمط' },
      { en: 'migrating joint pain inflammatory arthritis not cardiac angina', ar: 'ألم مفاصل متنقل التهاب مفاصل لا ذبحة قلبية' },
    ],
  },
  'q-L04-009-10': {
    vignette: { en: 'Pulmonary oedema pink frothy sputum crackles mid zones breathless.', ar: 'وذمة رئة بلغم وردي رغوي خراخر مناطق وسطى ضيق نفس.' },
    optionRationales: [
      { en: 'lying flat worsens pulmonary congestion breathlessness venous return', ar: 'استلقاء مسطح يفاقم احتقاناً رئوياً ضيقاً عودة وريدية' },
      { en: 'oral fluids add volume worsening pulmonary oedema congestion', ar: 'سوائل فموية تضيف حجماً مفاقمة احتقان وذمة رئة' },
      { en: 'Correct — sit upright oxygen prescribed escalate urgently reduce congestion', ar: 'صحيح — اجلس منتصباً أكسجين موصوف صعد عاجلاً قلل احتقاناً' },
      { en: 'waiting round delays life threatening pulmonary oedema treatment', ar: 'انتظار جولة يؤخر علاج وذمة رئة مهددة حياة' },
    ],
  },
  'q-L04-009-11': {
    vignette: { en: 'Fatigued patient narrow pulse pressure low systolic pressure reading.', ar: 'مريض مرهق ضغط نبض ضيق قراءة ضغط انقباضي منخفض.' },
    optionRationales: [
      { en: 'narrow pulse pressure abnormal warning not accept normal', ar: 'ضغط نبض ضيق تحذير غير طبيعي لا يقبل طبيعياً' },
      { en: 'waiting hours delays low stroke volume perfusion assessment', ar: 'انتظار ساعات يؤخر تقييم تروية حجم ضربة منخفض' },
      { en: 'fatigue plus narrow pressure together perfusion warning cluster', ar: 'إرهاق زائد ضغط ضيق معاً عنقود تحذير تروية' },
      { en: 'Correct — narrow pulse pressure low stroke volume assess perfusion', ar: 'صحيح — ضغط نبض ضيق حجم ضربة منخفض قيم تروية' },
    ],
  },
  'q-L04-009-12': {
    vignette: { en: 'Atrial fibrillation older patient palpitations dizziness radial pulse moderate.', ar: 'رجفان أذيني مريض مسن خفقان دوخة نبض كعبري معتدل.' },
    optionRationales: [
      { en: 'Correct — apical rate postural pressure report symptoms radial underreads', ar: 'صحيح — معدل قمة ضغط وضعي أبلغ أعراضاً كعبري يقلل' },
      { en: 'rate number reassurance ignores palpitations dizziness symptomatic patient', ar: 'طمأنة رقم معدل تتجاهل خفقاناً دوخة مريض عرضي' },
      { en: 'radial only misses pulse deficit atrial fibrillation beats', ar: 'كعبري فقط يفوت عجز نبض نبضات رجفان أذيني' },
      { en: 'dizziness palpitations likely related rhythm perfusion assess together', ar: 'دوخة خفقان غالباً مرتبطان نظم تروية قيما معاً' },
    ],
  },
  // quiz-NV-L04-010 — Auscultating Heart Sounds — Practice Questions
  'q-L04-010-01': {
    vignette: { en: 'Heart auscultation areas mapped chest wall nursing skills practice.', ar: 'مناطق تسمع قلب ترسم جدار صدر ممارسة مهارات تمريض.' },
    optionRationales: [
      { en: 'fifth space midclavicular mitral apex area not aortic', ar: 'مسافة خامسة خط ترقوة وسط منطقة قمة تاجي لا أبهري' },
      { en: 'second left sternal border pulmonic area not aortic', ar: 'حد قصي أيسر ثانٍ منطقة رئوي لا أبهري' },
      { en: 'Correct — second right sternal border aortic auscultation area landmark', ar: 'صحيح — حد قصي أيمن ثانٍ علامة منطقة تسمع أبهري' },
      { en: 'fourth left lower sternal tricuspid area not aortic', ar: 'رابعة قصية يسرى سفلى منطقة ثلاثي لا أبهري' },
    ],
  },
  'q-L04-010-02': {
    vignette: { en: 'First heart sound timing systole beginning explained skills session.', ar: 'توقيت صوت قلب أول بدء انقباض يشرح جلسة مهارات.' },
    optionRationales: [
      { en: 'aortic pulmonic semilunar closure second heart sound instead', ar: 'إغلاق أبهري رئوي هلالي صوت قلب ثانٍ بدلاً' },
      { en: 'mitral aortic mixed atrioventricular semilunar no single sound', ar: 'تاجي أبهري مختلط أذيني بطيني هلالي لا صوت واحد' },
      { en: 'tricuspid pulmonic mixed valves closure not first sound', ar: 'ثلاثي رئوي صمامات مختلطة إغلاق لا صوت أول' },
      { en: 'Correct — mitral tricuspid atrioventricular closure starts systole first sound', ar: 'صحيح — إغلاق تاجي ثلاثي أذيني بطيني يبدأ انقباض صوت أول' },
    ],
  },
  'q-L04-010-03': {
    vignette: { en: 'Low pitched third heart sound sought apex breathless adult.', ar: 'صوت قلب ثالث منخفض يبحث قمة بالغ ضيق نفس.' },
    optionRationales: [
      { en: 'Correct — bell light pressure skin filter low frequency sounds', ar: 'صحيح — جرس ضغط خفيف جلد مرشح أصوات تردد منخفض' },
      { en: 'diaphragm firm pressure filters out low pitched sounds', ar: 'حجاب ضغط قوي يرشح أصواتاً منخفضة النغمة خارجاً' },
      { en: 'clothing noise obscures faint low pitched heart sounds', ar: 'ضجيج ملابس يحجب أصوات قلب منخفضة خافتة جداً' },
      { en: 'apex correct site bell detects third heart sound', ar: 'قمة موضع صحيح جرس يكشف صوت قلب ثالثاً' },
    ],
  },
  'q-L04-010-04': {
    vignette: { en: 'Mitral area located chest wall before heart auscultation practice.', ar: 'منطقة تاجي تحدد جدار صدر قبل ممارسة تسمع قلب.' },
    optionRationales: [
      { en: 'second right sternal aortic area not mitral apex', ar: 'قصي أيمن ثانٍ منطقة أبهري لا قمة تاجي' },
      { en: 'Correct — fifth intercostal midclavicular apex mitral auscultation area', ar: 'صحيح — خامسة بين ضلعية خط ترقوة وسط قمة منطقة تاجي' },
      { en: 'third left sternal Erb point not mitral area', ar: 'ثالثة قصية يسرى نقطة إرب لا منطقة تاجي' },
      { en: 'suprasternal notch great vessels not mitral valve area', ar: 'ثلمة فوق قص أوعية كبيرة لا منطقة صمام تاجي' },
    ],
  },
  'q-L04-010-05': {
    vignette: { en: 'Split second heart sound widens inspiration young healthy patient.', ar: 'صوت قلب ثانٍ منقسم يتسع شهيقاً مريض شاب سليم.' },
    optionRationales: [
      { en: 'aortic stenosis murmur radiation neck not inspiratory split', ar: 'نفخة تضيق أبهري انتشار رقبة لا انقسام شهيقي' },
      { en: 'pericardial rub scratchy both phases not split sound', ar: 'احتكاك تأموري خشن طورين لا صوت منقسم أبداً' },
      { en: 'Correct — inspiratory widening split physiological delayed pulmonary valve closure', ar: 'صحيح — اتساع شهيقي انقسام فيزيولوجي تأخر إغلاق صمام رئوي' },
      { en: 'fixed split bundle branch block inspiratory widening normal', ar: 'انقسام ثابت حصار حزمة اتساع شهيقي طبيعي عادة' },
    ],
  },
  'q-L04-010-06': {
    vignette: { en: 'New third heart sound breathless adult ward assessment finding.', ar: 'صوت قلب ثالث جديد بالغ ضيق نفس نتيجة تقييم عنبر.' },
    optionRationales: [
      { en: 'symptomatic adult S3 abnormal comment report assessment needed', ar: 'بالغ عرضي S3 غير طبيعي تعليق إبلاغ تقييم لازم' },
      { en: 'pericardial inflammation rub pain fever not gallop sound', ar: 'التهاب تأمور احتكاك ألم حمى لا صوت عدو' },
      { en: 'valve infection fever murmur change not isolated S3', ar: 'عدوى صمام حمى تغير نفخة لا S3 معزول' },
      { en: 'Correct — volume overload ventricular failure dilated ventricle gallop sound', ar: 'صحيح — حمل حجم فشل بطيني بطين متسع صوت عدو' },
    ],
  },
  'q-L04-010-07': {
    vignette: { en: 'Mitral murmur auscultation positioning patient examination couch practice today.', ar: 'وضع مريض تسمع نفخة تاجي أريكة فحص ممارسة اليوم.' },
    optionRationales: [
      { en: 'Correct — left lateral apex closer chest wall murmur clearer', ar: 'صحيح — جانبي أيسر قمة أقرب جدار صدر نفخة أوضح' },
      { en: 'sitting upright aortic murmur leaning forward better position', ar: 'جلوس منتصب نفخة أبهري انحناء أمام وضع أفضل' },
      { en: 'prone position apex away chest wall sounds muffled', ar: 'وضع منبطح قمة بعيدة جدار صدر أصوات مكتومة' },
      { en: 'standing leaning forward aortic regurgitation murmur position instead', ar: 'وقوف انحناء أمام وضع نفخة ارتجاع أبهري بدلاً' },
    ],
  },
  'q-L04-010-08': {
    vignette: { en: 'Loud systolic murmur patient new fever breathlessness develops suddenly.', ar: 'نفخة انقباضية عالية مريض حمى جديدة ضيق نفس يتطور فجأة.' },
    optionRationales: [
      { en: 'changed clinical picture murmur record unchanged false reassurance', ar: 'صورة سريرية متغيرة تسجيل نفخة بلا تغير طمأنة كاذبة' },
      { en: 'Correct — report urgent review valve infection endocarditis possible cause', ar: 'صحيح — أبلغ مراجعة عاجلة عدوى صمام التهاب شغاف سبب محتمل' },
      { en: 'murmurs change infection valve damage fever breathlessness warning', ar: 'نفخات تتغير عدوى تلف صمام حمى ضيق تحذير' },
      { en: 'routine echocardiogram waiting delays endocarditis urgent assessment treatment', ar: 'مخطط صدى روتيني انتظار يؤخر تقييم علاج التهاب شغاف' },
    ],
  },
  'q-L04-010-09': {
    vignette: { en: 'Scratchy chest sound both cardiac phases breath holding persists.', ar: 'صوت صدر خشن طورا قلب حبس نفس يستمر واضحاً.' },
    optionRationales: [
      { en: 'blowing systolic apex murmur mitral regurgitation pattern sound', ar: 'نفخ انقباضي قمة نفخة نمط ارتجاع تاجي صوت' },
      { en: 'rumbling diastolic apex mitral stenosis murmur pattern sound', ar: 'دمدمة انبساطية قمة نفخة تضيق تاجي نمط صوت' },
      { en: 'Correct — scratchy systole diastole breath hold pericardial friction rub', ar: 'صحيح — خشن انقباض انبساط حبس نفس احتكاك تأموري فركي' },
      { en: 'continuous machinery base patent ductus murmur pattern sound', ar: 'آلي مستمر قاعدة نفخة قناة مفتوحة نمط صوت' },
    ],
  },
  'q-L04-010-10': {
    vignette: { en: 'Loud single second sound systolic murmur radiates neck patient.', ar: 'صوت ثانٍ وحيد عالٍ نفخة انقباضية تنتشر رقبة مريض.' },
    optionRationales: [
      { en: 'mitral regurgitation murmur radiates axilla apex blowing sound', ar: 'نفخة ارتجاع تاجي تنتشر إبطاً قمة صوت نفخ' },
      { en: 'tricuspid regurgitation left sternal edge inspiratory increase murmur', ar: 'ارتجاع ثلاثي حافة قصية يسرى زيادة شهيقية نفخة' },
      { en: 'loud single second radiating murmur abnormal examination finding', ar: 'ثانٍ وحيد عالٍ نفخة منتشرة نتيجة فحص غير طبيعية' },
      { en: 'Correct — aortic stenosis carotid radiation single loud second sound', ar: 'صحيح — تضيق أبهري انتشار سباتي صوت ثانٍ وحيد عالٍ' },
    ],
  },
  'q-L04-010-11': {
    vignette: { en: 'Nothing heard apex base heart sounds loud examination discrepancy.', ar: 'لا شيء مسموع قمة أصوات قلب قاعدة عالية تناقض فحص.' },
    optionRationales: [
      { en: 'Correct — reposition bell apex compare previous record technique first', ar: 'صحيح — أعد وضعاً جرس قمة قارن سجلاً سابقاً تقنية أولاً' },
      { en: 'absent impulse conclusion premature technique position chest piece', ar: 'استنتاج غياب دفعة مبكر تقنية وضع قطعة صدر' },
      { en: 'prosthetic valve assumption unsupported history examination evidence absent', ar: 'افتراض صمام اصطناعي تاريخ فحص دليل غائب غير مدعوم' },
      { en: 'waiting next shift delays real change detection assessment', ar: 'انتظار وردية تالية يؤخر كشف تغير حقيقي تقييم' },
    ],
  },
  'q-L04-010-12': {
    vignette: { en: 'Mechanical valve anticoagulant doses missed new breathlessness reported today.', ar: 'صمام ميكانيكي جرعات مضاد تخثر فائتة ضيق نفس جديد مبلغ.' },
    optionRationales: [
      { en: 'recording observation delays valve thrombosis life threatening obstruction', ar: 'تسجيل ملاحظة يؤخر خثار صمام انسداد مهدد حياة' },
      { en: 'Correct — escalate immediately valve thrombosis assessment breathlessness anticoagulant interruption', ar: 'صحيح — صعد فوراً تقييم خثار صمام ضيق انقطاع مضاد تخثر' },
      { en: 'doubling dose unauthorised bleeding risk prescriber decision required', ar: 'مضاعفة جرعة غير مصرحة خطر نزيف قرار واصف لازم' },
      { en: 'missed doses mechanical valve thrombosis risk matters greatly', ar: 'جرعات فائتة صمام ميكانيكي خطر خثار يهم كثيراً' },
    ],
  },
  // quiz-NV-L04-011 — Respiratory Assessment — Practice Questions
  'q-L04-011-01': {
    vignette: { en: 'Adult respiratory rate range reviewed observation chart teaching session.', ar: 'نطاق معدل تنفس بالغ يراجع جلسة تعليم مخطط ملاحظة.' },
    optionRationales: [
      { en: 'twenty thirty tachypnoea above normal resting adult range', ar: 'عشرون ثلاثون تسارع تنفس فوق نطاق راحة بالغ' },
      { en: 'six ten bradypnoea below normal resting adult range', ar: 'ستة عشرة بطء تنفس تحت نطاق راحة بالغ' },
      { en: 'thirty forty severe tachypnoea urgent assessment required immediately', ar: 'ثلاثون أربعون تسارع شديد تقييم عاجل مطلوب فوراً' },
      { en: 'Correct — twelve twenty normal resting adult respiratory rate range', ar: 'صحيح — اثنا عشر عشرون نطاق معدل تنفس راحة بالغ طبيعي' },
    ],
  },
  'q-L04-011-02': {
    vignette: { en: 'Work breathing assessed breathless patient sitting upright bed edge.', ar: 'عمل تنفس يقيم مريض ضيق نفس جالس منتصب حافة سرير.' },
    optionRationales: [
      { en: 'Correct — accessory neck muscles diaphragm alone insufficient increased work', ar: 'صحيح — عضلات رقبة مساعدة حجاب وحده غير كافٍ عمل زائد' },
      { en: 'regular sixteen rate normal comfortable breathing pattern sign', ar: 'معدل ستة عشر منتظم علامة نمط تنفس مريح طبيعي' },
      { en: 'equal expansion normal ventilation not increased work sign', ar: 'تمدد متساوٍ تهوية طبيعية لا علامة عمل زائد' },
      { en: 'pink warm extremities perfusion oxygenation not work breathing', ar: 'أطراف وردية دافئة تروية أكسجة لا عمل تنفس' },
    ],
  },
  'q-L04-011-03': {
    vignette: { en: 'Rust coloured sputum produced febrile patient lobar pneumonia suspected.', ar: 'بلغم لون صدأ ينتجه مريض محموم التهاب رئة فصي مشتبه.' },
    optionRationales: [
      { en: 'pulmonary oedema pink frothy sputum not rust coloured', ar: 'وذمة رئة بلغم وردي رغوي لا لون صدأ' },
      { en: 'Correct — pneumococcal lobar pneumonia blood breakdown rust coloured sputum', ar: 'صحيح — التهاب رئة مكورات فصي تحطم دم بلغم صدئي' },
      { en: 'chronic bronchitis white mucoid sputum long standing cough', ar: 'التهاب قصبات مزمن بلغم مخاطي أبيض سعال طويل' },
      { en: 'viral upper respiratory clear sputum coryza symptoms pattern', ar: 'فيروسي تنفسي علوي بلغم صافٍ أعراض زكام نمط' },
    ],
  },
  'q-L04-011-04': {
    vignette: { en: 'Central cyanosis assessed hypoxaemic patient lips tongue examination light.', ar: 'زرقة مركزية تقيم مريض نقص أكسجة شفاه لسان ضوء فحص.' },
    optionRationales: [
      { en: 'fingertips peripheral cyanosis cold circulation not central assessment', ar: 'أطراف أصابع زرقة طرفية دورة باردة لا تقييم مركزي' },
      { en: 'earlobes peripheral site less reliable central cyanosis detection', ar: 'شحمتا أذن موضع طرفي أقل ثقة كشف زرقة مركزية' },
      { en: 'Correct — lips tongue central cyanosis low arterial oxygen sign', ar: 'صحيح — شفاه لسان زرقة مركزية علامة أكسجين شرياني منخفض' },
      { en: 'toes peripheral cyanosis circulation cold not arterial oxygen', ar: 'أصابع قدم زرقة طرفية دورة باردة لا أكسجين شرياني' },
    ],
  },
  'q-L04-011-05': {
    vignette: { en: 'Asthma wheeze disappears chest silent respiratory rate falling patient.', ar: 'صفير ربو يختفي صدر صامت معدل تنفس هابط مريض.' },
    optionRationales: [
      { en: 'silent chest tiring critically low airflow not improvement', ar: 'صدر صامت إجهاد تدفق هواء منخفض حرج لا تحسن' },
      { en: 'nebuliser waiting hour delays life threatening asthma help', ar: 'بخاخ انتظار ساعة يؤخر مساعدة ربو مهدد حياة' },
      { en: 'cough tomorrow dangerously delays exhausted asthma patient rescue', ar: 'سعال غداً يؤخر خطيراً إنقاذ مريض ربو منهك' },
      { en: 'Correct — life threatening obstruction urgent help silent chest exhaustion', ar: 'صحيح — انسداد مهدد حياة مساعدة عاجلة صدر صامت إنهاك' },
    ],
  },
  'q-L04-011-06': {
    vignette: { en: 'Sputum changes charted patient chest infection ward observation round.', ar: 'تغيرات بلغم تسجل مريض عدوى صدر جولة ملاحظة عنبر.' },
    optionRationales: [
      { en: 'Correct — white copious yellow green fever new bacterial infection', ar: 'صحيح — أبيض غزير أصفر أخضر حمى عدوى بكتيرية جديدة' },
      { en: 'clearing white sputum hydration improvement not alarming change', ar: 'صفاء بلغم أبيض تحسن ترطيب لا تغير مقلق' },
      { en: 'small morning sputum overnight secretion clearance normal pattern', ar: 'بلغم صباحي صغير تصفية إفراز ليلي نمط طبيعي' },
      { en: 'thinner steam sputum easier expectoration improvement sign usually', ar: 'بلغم بخار أرق بصاق أسهل علامة تحسن عادة' },
    ],
  },
  'q-L04-011-07': {
    vignette: { en: 'Large pleural effusion trachea position examined breathless patient today.', ar: 'انصباب جنبي كبير موضع رغامى يفحص مريض ضيق نفس اليوم.' },
    optionRationales: [
      { en: 'collapse pulls trachea toward affected side not effusion', ar: 'انخماص يسحب رغامى نحو جانب متأثر لا انصباب' },
      { en: 'Correct — large effusion pushes mediastinum trachea away affected side', ar: 'صحيح — انصباب كبير يدفع منصفاً رغامى بعيداً جانب متأثر' },
      { en: 'large collection volume displaces trachea deviation expected finding', ar: 'تجمع كبير حجم يزيح رغامى انحراف نتيجة متوقعة' },
      { en: 'deviation constant position not expiration only phenomenon sign', ar: 'انحراف موضع ثابت لا ظاهرة زفير فقط علامة' },
    ],
  },
  'q-L04-011-08': {
    vignette: { en: 'Tactile fremitus palpated chest wall pneumonia pneumothorax comparison teaching.', ar: 'اهتزاز لمسي يجس جدار صدر تعليم مقارنة التهاب رئة استرواح.' },
    optionRationales: [
      { en: 'consolidated lung transmits vibration fremitus increased not decreased', ar: 'رئة متكثفة تنقل اهتزازاً اهتزاز زائد لا منقص' },
      { en: 'solid mass transmits vibration fremitus preserved increased locally', ar: 'كتلة صلبة تنقل اهتزازاً اهتزاز محفوظ زائد موضعياً' },
      { en: 'Correct — pleural air blocks vibration transmission fremitus decreased pneumothorax', ar: 'صحيح — هواء جنبي يحجب نقل اهتزاز اهتزاز منقص استرواح' },
      { en: 'fibrotic tissue solid transmission fremitus not decreased typically', ar: 'نسيج ليفي نقل صلب اهتزاز لا ينقص نموذجياً' },
    ],
  },
  'q-L04-011-09': {
    vignette: { en: 'Pneumonia patient breathless cannot finish sentence speaking ward bed.', ar: 'مريض التهاب رئة ضيق نفس لا يكمل جملة كلام سرير عنبر.' },
    optionRationales: [
      { en: 'sputum sample later position oxygen immediate physiological priority', ar: 'عينة بلغم لاحقاً وضع أكسجين أولوية فيزيولوجية فورية' },
      { en: 'lying flat worsens breathlessness ventilation pneumonia patient distress', ar: 'استلقاء مسطح يفاقم ضيقاً تهوية ضيق مريض التهاب رئة' },
      { en: 'waiting observations delays oxygen positioning breathless pneumonia patient', ar: 'انتظار ملاحظات يؤخر أكسجين وضع مريض التهاب رئة ضيق' },
      { en: 'Correct — sit upright oxygen prescribed target stabilise breathing first', ar: 'صحيح — اجلس منتصباً أكسجين هدف موصوف ثبت تنفساً أولاً' },
    ],
  },
  'q-L04-011-10': {
    vignette: { en: 'Chronic lung drowsy slow breathing high flow oxygen saturation high.', ar: 'رئة مزمنة نعسان تنفس بطيء أكسجين تدفق عالٍ تشبع عالٍ.' },
    optionRationales: [
      { en: 'Correct — reduce prescribed target escalate carbon dioxide retention warning', ar: 'صحيح — قلل هدفاً موصوفاً صعد تحذير احتباس ثاني أكسيد كربون' },
      { en: 'more oxygen worsens hypercapnia drowsiness respiratory depression risk', ar: 'أكسجين أكثر يفاقم فرط كربون نعاساً خطر كبت تنفس' },
      { en: 'drowsiness slow rate abnormal not normal ageing sign', ar: 'نعاس معدل بطيء غير طبيعي لا علامة شيخوخة طبيعية' },
      { en: 'recording continuing misses oxygen induced hypercapnia deterioration danger', ar: 'تسجيل متابعة يفوت تدهور فرط كربون محدث أكسجين خطراً' },
    ],
  },
  'q-L04-011-11': {
    vignette: { en: 'Rib fracture shallow breathing new basal crackles pain splinting.', ar: 'كسر ضلع تنفس ضحل خراخر قاعدية جديدة حماية ألم.' },
    optionRationales: [
      { en: 'fluid restriction does not treat atelectasis pain splinting', ar: 'تقييد سائل لا يعالج انخماصاً حماية ألم أبداً' },
      { en: 'Correct — analgesia deep breathing mobilisation report prevent pneumonia development', ar: 'صحيح — مسكن تنفس عميق تحريك إبلاغ امنع تطور التهاب رئة' },
      { en: 'waiting radiograph delays analgesia breathing exercises atelectasis prevention', ar: 'انتظار أشعة يؤخر مسكن تمارين تنفس وقاية انخماص' },
      { en: 'bed rest shallow breathing worsens atelectasis pneumonia risk', ar: 'راحة سرير تنفس ضحل يفاقم انخماصاً خطر التهاب رئة' },
    ],
  },
  'q-L04-011-12': {
    vignette: { en: 'Suspected pulmonary embolism sudden breathlessness pleuritic pain saturation low.', ar: 'انصمام رئوي مشتبه ضيق مفاجئ ألم جنبي تشبع منخفض.' },
    optionRationales: [
      { en: 'sputum waiting delays time critical embolism emergency assessment', ar: 'بلغم انتظار يؤخر تقييم طارئة انصمام حرجة وقت' },
      { en: 'walking suspected embolism unsafe delays oxygen medical help', ar: 'مشي انصمام مشتبه غير آمن يؤخر أكسجين مساعدة طبية' },
      { en: 'Correct — urgent medical help oxygen monitoring suspected embolism priority', ar: 'صحيح — مساعدة طبية عاجلة أكسجين مراقبة أولوية انصمام مشتبه' },
      { en: 'bronchodilator waiting hour misses embolism clot obstruction cause', ar: 'موسع قصبات انتظار ساعة يفوت سبب انسداد جلطة انصمام' },
    ],
  },
  // quiz-NV-L04-012 — Auscultating Breath Sounds — Practice Questions
  'q-L04-012-01': {
    vignette: { en: 'Lung fields auscultation order systematic chest examination skills practice.', ar: 'ترتيب تسمع حقول رئة ممارسة مهارات فحص صدر منهجي.' },
    optionRationales: [
      { en: 'Correct — apices bases compare sides each level asymmetry detection', ar: 'صحيح — قمم قواعد قارن جانبين كل مستوى كشف عدم تناسق' },
      { en: 'left bases apices only misses right lung comparison', ar: 'قواعد قمم يسرى فقط يفوت مقارنة رئة يمنى' },
      { en: 'random patient pointing misses zones systematic comparison completeness', ar: 'عشوائي إشارة مريض يفوت مناطق مقارنة منهجية اكتمال' },
      { en: 'anterior only misses posterior basal lung fields important', ar: 'أمامي فقط يفوت حقول رئة قاعدية خلفية مهمة' },
    ],
  },
  'q-L04-012-02': {
    vignette: { en: 'Vesicular breath sounds peripheral lung fields healthy adult auscultation.', ar: 'أصوات تنفس حويصلية حقول رئة طرفية تسمع بالغ سليم.' },
    optionRationales: [
      { en: 'expiration longer bronchial sounds central airways not vesicular', ar: 'زفير أطول أصوات قصبية مجاري مركزية لا حويصلية' },
      { en: 'Correct — inspiration longer expiration soft peripheral vesicular breath sounds', ar: 'صحيح — شهيق أطول زفيراً أصوات تنفس حويصلية طرفية ناعمة' },
      { en: 'equal phases bronchovesicular central chest areas sound pattern', ar: 'طوران متساويان نمط صوت مناطق صدر مركزية قصبية حويصلية' },
      { en: 'absent sound abnormal effusion pneumothorax consolidation severe obstruction', ar: 'صوت غائب غير طبيعي انصباب استرواح تكثف انسداد شديد' },
    ],
  },
  'q-L04-012-03': {
    vignette: { en: 'Harsh inspiratory stridor heard child upper airway narrowing emergency.', ar: 'صرير شهيقي خشن يسمع طفل تضيق مجرى هواء علوي طارئة.' },
    optionRationales: [
      { en: 'alveolar fluid crackles bases not harsh upper stridor', ar: 'سائل حويصلي خراخر قواعد لا صرير علوي خشن' },
      { en: 'pleural inflammation rub pleuritic pain not inspiratory stridor', ar: 'التهاب جنبة احتكاك ألم جنبي لا صرير شهيقي' },
      { en: 'Correct — upper airway obstruction larynx trachea harsh inspiratory stridor', ar: 'صحيح — انسداد مجرى علوي حنجرة رغامى صرير شهيقي خشن' },
      { en: 'consolidated lung bronchial breathing crackles not upper stridor', ar: 'رئة متكثفة تنفس قصبي خراخر لا صرير علوي' },
    ],
  },
  'q-L04-012-04': {
    vignette: { en: 'Breath sound quality instruction patient chest auscultation examination today.', ar: 'تعليم جودة صوت تنفس مريض فحص تسمع صدر اليوم.' },
    optionRationales: [
      { en: 'nose breathing filters airflow muffles breath sounds quality', ar: 'تنفس أنف يرشح تدفق هواء يكتم جودة أصوات' },
      { en: 'breath holding produces no airflow sounds auscultate assessment', ar: 'حبس نفس لا ينتج أصوات تدفق هواء تقييم تسمع' },
      { en: 'shallow breathing faint sounds misses crackles wheeze details', ar: 'تنفس ضحل أصوات خافتة يفوت تفاصيل خراخر صفير' },
      { en: 'Correct — mouth breathing clearer airflow breath sounds auscultation quality', ar: 'صحيح — تنفس فم تدفق هواء أوضح جودة تسمع أصوات' },
    ],
  },
  'q-L04-012-05': {
    vignette: { en: 'Fine basal crackles orthopnoea third heart sound breathless patient.', ar: 'خراخر قاعدية دقيقة ضيق استلقاء صوت قلب ثالث مريض ضيق.' },
    optionRationales: [
      { en: 'Correct — pulmonary oedema heart failure bilateral congestion S3 cluster', ar: 'صحيح — وذمة رئة فشل قلب احتقان ثنائي عنقود S3' },
      { en: 'bacterial pneumonia focal crackles fever consolidation unilateral signs', ar: 'التهاب رئة بكتيري خراخر بؤرية حمى تكثف علامات أحادية' },
      { en: 'pneumothorax absent sounds hyperresonance not bilateral fine crackles', ar: 'استرواح أصوات غائبة فرط رنين لا خراخر دقيقة ثنائية' },
      { en: 'chronic bronchitis coarse sounds sputum not orthopnoea S3', ar: 'التهاب قصبات مزمن أصوات خشنة بلغم لا استلقاء S3' },
    ],
  },
  'q-L04-012-06': {
    vignette: { en: 'Absent right breath sounds trachea deviated left breathless patient.', ar: 'أصوات تنفس يمنى غائبة رغامى منحرفة يساراً مريض ضيق نفس.' },
    optionRationales: [
      { en: 'consolidation bronchial sounds dullness trachea central not deviated', ar: 'تكثف أصوات قصبية بلادة رغامى مركزية لا منحرفة' },
      { en: 'Correct — large effusion pneumothorax pushes trachea away blocks sound', ar: 'صحيح — انصباب كبير استرواح يدفع رغامى بعيداً يحجب صوتاً' },
      { en: 'asthma widespread wheeze hyperinflation trachea central position usually', ar: 'ربو صفير واسع فرط انتفاخ رغامى موضع مركزي عادة' },
      { en: 'small atelectasis limited volume loss not major deviation', ar: 'انخماص صغير فقد حجم محدود لا انحراف كبير' },
    ],
  },
  'q-L04-012-07': {
    vignette: { en: 'Coarse crackles clear patient coughs secretions chest physiotherapy session.', ar: 'خراخر خشنة تزول مريض يسعل إفرازات جلسة علاج طبيعي صدر.' },
    optionRationales: [
      { en: 'fibrosis fine crackles persist coughing fixed lung pathology', ar: 'تليف خراخر دقيقة تستمر سعالاً مرض رئة ثابت' },
      { en: 'effusion absent diminished sounds dullness not clearing crackles', ar: 'انصباب أصوات غائبة منقصة بلادة لا خراخر تزول' },
      { en: 'Correct — retained secretions coarse crackles clear after effective coughing', ar: 'صحيح — إفرازات محتبسة خراخر خشنة تزول بعد سعال فعال' },
      { en: 'consolidation crackles bronchial breathing persist despite coughing efforts', ar: 'تكثف خراخر تنفس قصبي تستمر رغم جهود سعال' },
    ],
  },
  'q-L04-012-08': {
    vignette: { en: 'Asthma widespread expiratory wheeze bronchodilator prescribed patient breathless ward.', ar: 'ربو صفير زفيري واسع موسع قصبات موصوف مريض ضيق عنبر.' },
    optionRationales: [
      { en: 'withholding treatment bronchospasm worsens waiting doctor round delay', ar: 'حجب علاج تشنج قصبي يفاقم انتظار جولة طبيب تأخير' },
      { en: 'document waiting hours untreated bronchospasm deterioration risk patient', ar: 'توثيق انتظار ساعات تشنج غير معالج خطر تدهور مريض' },
      { en: 'apices only misses widespread wheeze zones reassessment comparison', ar: 'قمم فقط يفوت مناطق صفير واسع مقارنة إعادة تقييم' },
      { en: 'Correct — prescribed bronchodilator reassess same zones prove response effectiveness', ar: 'صحيح — موسع موصوف أعد تقييم نفس مناطق أثبت فعالية استجابة' },
    ],
  },
  'q-L04-012-09': {
    vignette: { en: 'Breath sound documentation handover next clinician ward round review.', ar: 'توثيق صوت تنفس تسليم طبيب تالٍ مراجعة جولة عنبر.' },
    optionRationales: [
      { en: 'Correct — zone phase character comparison previous record judge change', ar: 'صحيح — منطقة طور طابع مقارنة سجل سابق احكم تغيراً' },
      { en: 'bad vague no zone character phase comparison usefulness', ar: 'سيئ غامض لا منطقة طابع طور فائدة مقارنة' },
      { en: 'clear noise bottom contradictory vague location character documentation', ar: 'صافٍ ضجيج أسفل متناقض موضع طابع توثيق غامض' },
      { en: 'see notes defers finding no usable clinical information', ar: 'انظر ملاحظات يؤجل نتيجة لا معلومة سريرية قابلة' },
    ],
  },
  'q-L04-012-10': {
    vignette: { en: 'Bronchial breath sounds right mid zone dullness percussion smoker.', ar: 'أصوات تنفس قصبية منطقة وسطى يمنى بلادة قرع مدخن.' },
    optionRationales: [
      { en: 'pneumothorax hyperresonance absent sounds not bronchial dullness combination', ar: 'استرواح فرط رنين أصوات غائبة لا تركيبة قصبي بلادة' },
      { en: 'Correct — consolidation solid lung transmits bronchial sound dull percussion', ar: 'صحيح — تكثف رئة صلبة تنقل صوتاً قصبياً قرعاً باهتاً' },
      { en: 'asthma wheeze hyperresonance not focal bronchial dullness signs', ar: 'ربو صفير فرط رنين لا علامات قصبية بلادة بؤرية' },
      { en: 'focal bronchial dullness abnormal consolidation tumour pneumonia investigation', ar: 'قصبي بلادة بؤري غير طبيعي تكثف ورم التهاب تحقيق' },
    ],
  },
  'q-L04-012-11': {
    vignette: { en: 'Crackles unchanged saturation falls after chest physiotherapy treatment session.', ar: 'خراخر بلا تغير تشبع ينخفض بعد جلسة علاج طبيعي صدر.' },
    optionRationales: [
      { en: 'repeating ineffective physiotherapy delays medical review deteriorating saturation', ar: 'تكرار علاج غير فعال يؤخر مراجعة طبية تشبع متدهور' },
      { en: 'routine care ignores nonresponse falling saturation warning trend', ar: 'رعاية روتينية تتجاهل لا استجابة اتجاه تحذير تشبع هابط' },
      { en: 'Correct — escalate review current plan failing saturation falling patient', ar: 'صحيح — صعد مراجعة خطة حالية فاشلة تشبع هابط مريض' },
      { en: 'oral fluids tomorrow delay assessment worsening gas exchange', ar: 'سوائل فموية غداً تؤخر تقييم تبادل غاز متفاقم' },
    ],
  },
  'q-L04-012-12': {
    vignette: { en: 'Pleural rub pleuritic pain new breathlessness saturation low patient.', ar: 'احتكاك جنبي ألم جنبي ضيق جديد تشبع منخفض مريض.' },
    optionRationales: [
      { en: 'analgesia waiting hours misses effusion embolism breathlessness cause', ar: 'مسكن انتظار ساعات يفوت سبب انصباب انصمام ضيق' },
      { en: 'rub unchanged documentation ignores new breathlessness desaturation deterioration', ar: 'توثيق احتكاك بلا تغير يتجاهل ضيقاً جديداً تدهور تشبع' },
      { en: 'deep breathing alone inadequate possible effusion embolism emergency', ar: 'تنفس عميق وحده غير كافٍ انصباب انصمام طارئة محتملة' },
      { en: 'Correct — escalate urgently effusion embolism time critical breathlessness desaturation', ar: 'صحيح — صعد عاجلاً انصباب انصمام ضيق هبوط تشبع حرج وقت' },
    ],
  },
  // quiz-NV-L04-013 — Neurological Assessment and the Glasgow Coma Scale — Practice Questions
  'q-L04-013-01': {
    vignette: { en: 'Glasgow coma scale components eyes verbal motor teaching chart.', ar: 'مكونات مقياس غلاسكو غيبوبة عيون لفظي حركي مخطط تعليم.' },
    optionRationales: [
      { en: 'ten below maximum eyes verbal motor components sum', ar: 'عشرة تحت أقصى مجموع مكونات عيون لفظي حركي' },
      { en: 'Correct — eyes four verbal five motor six fifteen maximum', ar: 'صحيح — عيون أربعة لفظي خمسة حركي ستة خمسة عشر أقصى' },
      { en: 'twelve impaired consciousness score not maximum possible total', ar: 'اثنا عشر درجة وعي مضطرب لا أقصى مجموع ممكن' },
      { en: 'twenty exceeds component maxima sum fifteen scale ceiling', ar: 'عشرون يتجاوز قصوى مكونات مجموع خمسة عشر سقف مقياس' },
    ],
  },
  'q-L04-013-02': {
    vignette: { en: 'Unresponsive patient no eye verbal motor response coma scale.', ar: 'مريض غير مستجيب لا عين لفظي حركي استجابة مقياس غيبوبة.' },
    optionRationales: [
      { en: 'zero impossible each component minimum score one point', ar: 'صفر مستحيل كل مكون درجة دنيا نقطة واحدة' },
      { en: 'one impossible three components each score at least', ar: 'واحد مستحيل ثلاثة مكونات كل درجة على الأقل' },
      { en: 'Correct — three minimum no response any component score total', ar: 'صحيح — ثلاثة أدنى لا استجابة أي مكون مجموع درجة' },
      { en: 'five some response present above minimum coma score', ar: 'خمسة استجابة ما حاضرة فوق أدنى درجة غيبوبة' },
    ],
  },
  'q-L04-013-03': {
    vignette: { en: 'Patient opens eyes when nurse speaks name loudly bedside.', ar: 'مريض يفتح عينين حين ممرضة تنادي اسماً عالياً سريراً.' },
    optionRationales: [
      { en: 'four spontaneous eye opening without voice pain stimulus', ar: 'أربعة فتح عين تلقائي دون منبه صوت ألم' },
      { en: 'two eye opening pain stimulus not voice response', ar: 'اثنان فتح عين منبه ألم لا استجابة صوت' },
      { en: 'one no eye opening any stimulus coma assessment', ar: 'واحد لا فتح عين أي منبه تقييم غيبوبة' },
      { en: 'Correct — three eye opening voice stimulus Glasgow eyes component', ar: 'صحيح — ثلاثة فتح عين منبه صوت مكون عيون غلاسكو' },
    ],
  },
  'q-L04-013-04': {
    vignette: { en: 'Orientation questions person place time neurological assessment patient interview.', ar: 'أسئلة توجه شخص مكان وقت تقييم عصبي مقابلة مريض.' },
    optionRationales: [
      { en: 'Correct — where are you tests orientation place current location', ar: 'صحيح — أين أنت يختبر توجه مكان موضع حالي مريض' },
      { en: 'name tests orientation person identity not place awareness', ar: 'اسم يختبر توجه شخص هوية لا وعي مكان' },
      { en: 'year tests orientation time date not place location', ar: 'سنة تختبر توجه وقت تاريخ لا موضع مكان' },
      { en: 'hand squeeze motor command following not orientation place', ar: 'ضغط يد اتباع أمر حركي لا توجه مكان' },
    ],
  },
  'q-L04-013-05': {
    vignette: { en: 'Glasgow components eyes three verbal four motor five recorded.', ar: 'مكونات غلاسكو عيون ثلاثة لفظي أربعة حركي خمسة مسجلة.' },
    optionRationales: [
      { en: 'total alone hides which components deficits pattern present', ar: 'مجموع وحده يخفي أي مكونات نمط عجز حاضر' },
      { en: 'Correct — twelve total components listed same total different deficits', ar: 'صحيح — اثنا عشر مجموع مكونات مدرجة نفس مجموع عجز مختلف' },
      { en: 'lowest component not total Glasgow score recording method', ar: 'أدنى مكون لا مجموع طريقة تسجيل درجة غلاسكو' },
      { en: 'talking confused verbal four not perfect fifteen score', ar: 'كلام مشوش لفظي أربعة لا درجة خمسة عشر كاملة' },
    ],
  },
  'q-L04-013-06': {
    vignette: { en: 'Intubated patient eyes pain no verbal withdraws pain stimulus.', ar: 'مريض منبوب عيون ألم لا لفظي ينسحب منبه ألم.' },
    optionRationales: [
      { en: 'nine miscounts eyes motor verbal components intubated patient', ar: 'تسعة يخطئ عد عيون حركي لفظي مكونات مريض منبوب' },
      { en: 'eleven overstates verbal response tube prevents speech assessment', ar: 'أحد عشر يبالغ استجابة لفظية أنبوب يمنع تقييم كلام' },
      { en: 'Correct — eight verbal one T eyes two motor four', ar: 'صحيح — ثمانية لفظي واحد T عيون اثنان حركي أربعة' },
      { en: 'components measurable intubation verbal T notation records airway', ar: 'مكونات قابلة قياس تنبيب ترميز T لفظي يسجل مجرى' },
    ],
  },
  'q-L04-013-07': {
    vignette: { en: 'Head injury patient orientated morning confused midday neurological change.', ar: 'مريض إصابة رأس متوجه صباحاً مشوش ظهراً تغير عصبي.' },
    optionRationales: [
      { en: 'sleep deprivation assumption misses intracranial deterioration head injury', ar: 'افتراض حرمان نوم يفوت تدهوراً داخل قحف إصابة رأس' },
      { en: 'waiting hours delays expanding haematoma neurological deterioration recognition', ar: 'انتظار ساعات يؤخر تعرف تدهور عصبي ورم دموي متسع' },
      { en: 'documenting without reporting change no urgent review triggered', ar: 'توثيق دون إبلاغ تغير لا مراجعة عاجلة مستثارة' },
      { en: 'Correct — full GCS pupils glucose escalate immediately new confusion', ar: 'صحيح — غلاسكو كامل حدقتان غلوكوز صعد فوراً تشوش جديد' },
    ],
  },
  'q-L04-013-08': {
    vignette: { en: 'Pupil findings head injury patient neurological observation chart review.', ar: 'نتائج حدقة مريض إصابة رأس مراجعة مخطط ملاحظة عصبية.' },
    optionRationales: [
      { en: 'Correct — dilated unreactive pupil third nerve compression raised pressure', ar: 'صحيح — حدقة متسعة غير متفاعلة ضغط عصب ثالث ضغط مرتفع' },
      { en: 'equal reactive pupils reassuring normal neurological observation finding', ar: 'حدقتان متساويتان متفاعلتان مطمئنة نتيجة ملاحظة عصبية طبيعية' },
      { en: 'small equal opioid pupils reactive pattern explained medication', ar: 'حدقتان صغيرتان متساويتان أفيون نمط متفاعل مفسر دواء' },
      { en: 'slight reactive asymmetry common benign variant less concerning', ar: 'عدم تناسق متفاعل خفيف متغير حميد شائع أقل قلقاً' },
    ],
  },
  'q-L04-013-09': {
    vignette: { en: 'Early hemiparesis detection drowsy patient arm drift test examination.', ar: 'كشف شلل نصفي مبكر مريض نعسان فحص انجراف ذراع.' },
    optionRationales: [
      { en: 'grip voluntary effort masks mild unilateral weakness sometimes', ar: 'جهد قبضة إرادي يخفي ضعفاً أحادياً خفيفاً أحياناً' },
      { en: 'Correct — arms up eyes closed drift reveals mild hemiparesis', ar: 'صحيح — ذراعان عالياً عينان مغلقتان انجراف يكشف شللاً خفيفاً' },
      { en: 'walking drowsy hemiparetic patient unsafe falls assessment method', ar: 'مشي مريض نعسان مشلول غير آمن طريقة تقييم سقوط' },
      { en: 'reflexes later changes not sensitive early weakness detection', ar: 'منعكسات تغيرات لاحقة لا حساسة كشف ضعف مبكر' },
    ],
  },
  'q-L04-013-10': {
    vignette: { en: 'Sudden severe headache vomiting Glasgow fourteen patient neurological emergency.', ar: 'صداع شديد مفاجئ قيء غلاسكو أربعة عشر مريض طارئة عصبية.' },
    optionRationales: [
      { en: 'antiemetic waiting hour delays intracranial bleed pressure recognition', ar: 'مضاد قيء انتظار ساعة يؤخر تعرف نزيف ضغط قحفي' },
      { en: 'side effect documentation dismisses thunderclap headache vomiting red flags', ar: 'توثيق أثر جانبي يرفض صداع رعد قيء علامات حمراء' },
      { en: 'Correct — escalate immediately possible intracranial bleed raised pressure emergency', ar: 'صحيح — صعد فوراً نزيف داخل قحف محتمل طارئة ضغط مرتفع' },
      { en: 'sleep encouragement obscures deterioration delays urgent neurological imaging', ar: 'تشجيع نوم يحجب تدهوراً يؤخر تصويراً عصبياً عاجلاً' },
    ],
  },
  'q-L04-013-11': {
    vignette: { en: 'Drowsiness develops two hours after morphine dose ward patient.', ar: 'نعاس يتطور ساعتين بعد جرعة مورفين مريض عنبر.' },
    optionRationales: [
      { en: 'assuming opioid next dose dangerous neurological event missed', ar: 'افتراض أفيون جرعة تالية خطير حدث عصبي فائت' },
      { en: 'recording observations alone no sedation breathing pupil assessment', ar: 'تسجيل ملاحظات وحده لا تقييم تخدير تنفس حدقة' },
      { en: 'family normality opinion cannot exclude opioid neurological cause', ar: 'رأي عائلة طبيعية لا يستبعد سبب أفيون عصبي' },
      { en: 'Correct — assess sedation respiratory pupils glucose before opioid attribution', ar: 'صحيح — قيم تخديراً تنفساً حدقتين غلوكوز قبل نسبة أفيون' },
    ],
  },
  'q-L04-013-12': {
    vignette: { en: 'Warfarin older patient fall head strike Glasgow fifteen no injury.', ar: 'وارفارين مريض مسن سقوط ضرب رأس غلاسكو خمسة عشر لا إصابة.' },
    optionRationales: [
      { en: 'Correct — report fall anticoagulant urgent assessment delayed bleed risk', ar: 'صحيح — أبلغ سقوطاً مضاد تخثر تقييم عاجل خطر نزيف متأخر' },
      { en: 'normal score discharge misses delayed intracranial bleeding anticoagulation', ar: 'خروج درجة طبيعية يفوت نزيفاً قحفياً متأخراً مضاد تخثر' },
      { en: 'waiting day reassessment delayed bleed deterioration unobserved home', ar: 'انتظار يوم إعادة تقييم تدهور نزيف متأخر غير ملاحظ' },
      { en: 'vitamin K without order unauthorised reversal thrombotic risk', ar: 'فيتامين K دون أمر عكس غير مصرح خطر خثار' },
    ],
  },
  // quiz-NV-L04-014 — Assessing the Cranial Nerves — Practice Questions
  'q-L04-014-01': {
    vignette: { en: 'Smell identification each nostril cranial nerve examination teaching session.', ar: 'تعريف رائحة كل منخر جلسة تعليم فحص أعصاب قحفية.' },
    optionRationales: [
      { en: 'optic nerve vision acuity fields not smell sensation', ar: 'عصب بصري بصر حدة مجالات لا إحساس رائحة' },
      { en: 'trigeminal facial sensation chewing not olfactory smell pathway', ar: 'ثلاثي توائم إحساس وجه مضغ لا مسار رائحة شمي' },
      { en: 'Correct — olfactory nerve one smell each nostril familiar scent', ar: 'صحيح — عصب شمي واحد رائحة كل منخر عطر مألوف' },
      { en: 'facial nerve expression taste anterior tongue not smell', ar: 'عصب وجه تعبير تذوق لسان أمامي لا رائحة' },
    ],
  },
  'q-L04-014-02': {
    vignette: { en: 'Optic nerve function screened acuity visual fields patient examination.', ar: 'وظيفة عصب بصري تفحص حدة مجالات بصرية فحص مريض.' },
    optionRationales: [
      { en: 'hearing vestibulocochlear nerve eight auditory balance function pathway', ar: 'سمع عصب دهليزي قوقعي ثمانية وظيفة سمع توازن مسار' },
      { en: 'facial movement facial nerve seven expression muscle supply', ar: 'حركة وجه عصب وجه سبعة إمداد عضلات تعبير' },
      { en: 'tongue movement hypoglossal nerve twelve motor supply tongue', ar: 'حركة لسان عصب تحت لسان اثنا عشر إمداد حركي' },
      { en: 'Correct — vision optic nerve two acuity visual fields screening', ar: 'صحيح — بصر عصب بصري اثنان حدة مجالات بصرية فحص' },
    ],
  },
  'q-L04-014-03': {
    vignette: { en: 'Tongue protrusion deviation cranial nerve examination stroke assessment patient.', ar: 'بروز لسان انحراف فحص أعصاب قحفية تقييم سكتة مريض.' },
    optionRationales: [
      { en: 'Correct — hypoglossal twelve tongue motor deviation weak side sign', ar: 'صحيح — تحت لسان اثنا عشر حركي لسان انحراف جانب ضعيف' },
      { en: 'accessory eleven trapezius sternocleidomastoid shoulder shrug head rotation', ar: 'إضافي أحد عشر شبه منحرف قصية ترقوية هز كتف دوران' },
      { en: 'glossopharyngeal nine taste posterior tongue gag sensation pathway', ar: 'لساني بلعومي تسعة تذوق لسان خلفي إحساس تقيؤ مسار' },
      { en: 'vagus ten palate larynx swallowing voice autonomic functions', ar: 'مبهم عشرة حنك حنجرة بلع صوت وظائف ذاتية' },
    ],
  },
  'q-L04-014-04': {
    vignette: { en: 'Shoulder shrug resistance trapezius strength cranial nerve examination today.', ar: 'هز كتف مقاومة قوة شبه منحرف فحص عصب قحفي اليوم.' },
    optionRationales: [
      { en: 'facial seven expression muscles not shoulder shrug trapezius', ar: 'وجه سبعة عضلات تعبير لا هز كتف شبه منحرف' },
      { en: 'Correct — accessory eleven trapezius sternocleidomastoid shrug head turning test', ar: 'صحيح — إضافي أحد عشر شبه منحرف قصية ترقوية هز دوران رأس' },
      { en: 'trigeminal five facial sensation jaw chewing muscles function', ar: 'ثلاثي خمسة إحساس وجه عضلات مضغ فك وظيفة' },
      { en: 'oculomotor three eyelid eye movement pupil constriction functions', ar: 'محرك عين ثلاثة جفن حركة عين تضيق حدقة وظائف' },
    ],
  },
  'q-L04-014-05': {
    vignette: { en: 'Right eye cannot look outward abduction failure examination finding.', ar: 'عين يمنى لا تنظر خارجاً فشل تبعيد نتيجة فحص.' },
    optionRationales: [
      { en: 'oculomotor three most eye movements eyelid pupil functions', ar: 'محرك عين ثلاثة معظم حركات عين جفن حدقة وظائف' },
      { en: 'trochlear four superior oblique down inward eye movement', ar: 'بكري أربعة مائلة علوية حركة عين أسفل داخل' },
      { en: 'Correct — abducens six lateral rectus outward eye abduction movement', ar: 'صحيح — مبعد ستة مستقيمة جانبية تبعيد عين خارجاً حركة' },
      { en: 'optic two vision sensory nerve no eye movement', ar: 'بصري اثنان بصر عصب حسي لا حركة عين' },
    ],
  },
  'q-L04-014-06': {
    vignette: { en: 'Drooping eyelid dilated pupil eye outward downward position patient.', ar: 'جفن متدلٍ حدقة متسعة عين وضع خارج أسفل مريض.' },
    optionRationales: [
      { en: 'facial seven expression weakness eyelid closure not ptosis', ar: 'وجه سبعة ضعف تعبير إغلاق جفن لا تدلي' },
      { en: 'cataract lens opacity vision blur not pupil position', ar: 'ساد عتامة عدسة ضباب بصر لا وضع حدقة' },
      { en: 'trigeminal neuralgia facial pain shocks not pupil ptosis', ar: 'ألم ثلاثي وجه صدمات لا حدقة تدلي جفن' },
      { en: 'Correct — third nerve palsy levator pupil eye muscles triad', ar: 'صحيح — شلل عصب ثالث رافعة حدقة عضلات عين ثلاثية' },
    ],
  },
  'q-L04-014-07': {
    vignette: { en: 'Peripheral facial palsy forehead wrinkling affected side examination comparison.', ar: 'شلل وجه طرفي تجعد جبهة جانب متأثر مقارنة فحص.' },
    optionRationales: [
      { en: 'Correct — peripheral lesion upper lower face forehead wrinkling lost', ar: 'صحيح — آفة طرفية وجه علوي سفلي تجعد جبهة مفقود' },
      { en: 'central lesion forehead spared bilateral cortical input pattern', ar: 'آفة مركزية جبهة محفوظة نمط مدخل قشري ثنائي' },
      { en: 'forehead only weakness not peripheral facial palsy pattern', ar: 'ضعف جبهة فقط لا نمط شلل وجه طرفي' },
      { en: 'forehead facial nerve branches same seventh nerve supply', ar: 'جبهة فروع عصب وجه نفس إمداد عصب سابع' },
    ],
  },
  'q-L04-014-08': {
    vignette: { en: 'Corneal sensation loss patient rubbing eye protective blink absent.', ar: 'فقد إحساس قرنية مريض يفرك عيناً رمشة واقية غائبة.' },
    optionRationales: [
      { en: 'warm compress does not protect insensate cornea ulceration', ar: 'كمادة دافئة لا تحمي قرنية غير حساسة تقرحاً' },
      { en: 'Correct — protect lubricate eye lost blink corneal ulcer prevention', ar: 'صحيح — احمِ رطب عيناً رمشة مفقودة وقاية قرحة قرنية' },
      { en: 'tight patch week delay inspection infection ulcer risk', ar: 'رقعة ضيقة أسبوع تأخير فحص خطر عدوى قرحة' },
      { en: 'hourly acuity testing does not prevent corneal damage', ar: 'فحص حدة ساعي لا يمنع تلف قرنية أبداً' },
    ],
  },
  'q-L04-014-09': {
    vignette: { en: 'Stroke patient coughs drinking water swallow safety assessment concern.', ar: 'مريض سكتة يسعل شرب ماء قلق تقييم سلامة بلع.' },
    optionRationales: [
      { en: 'thickening fluids feeding without assessment aspiration risk remains', ar: 'تكثيف سوائل تغذية دون تقييم خطر استنشاق باقٍ' },
      { en: 'small sips straw still aspiration unsafe swallow mechanism', ar: 'رشفات صغيرة قشة ما زال استنشاق آلية بلع غير آمنة' },
      { en: 'Correct — nil mouth request swallow assessment aspiration precaution first', ar: 'صحيح — لا فم اطلب تقييم بلع احتياط استنشاق أولاً' },
      { en: 'encouraging fluids dehydration prevention overrides aspiration pneumonia risk', ar: 'تشجيع سوائل وقاية جفاف يتجاوز خطر التهاب استنشاق' },
    ],
  },
  'q-L04-014-10': {
    vignette: { en: 'Sudden double vision dilated unreactive pupil patient emergency assessment.', ar: 'رؤية مزدوجة مفاجئة حدقة متسعة غير متفاعلة تقييم طارئة مريض.' },
    optionRationales: [
      { en: 'reassurance common dismisses third nerve compression expanding lesion', ar: 'طمأنة شائع يرفض ضغط عصب ثالث آفة متسعة' },
      { en: 'covering eye tomorrow delays aneurysm lesion urgent imaging', ar: 'تغطية عين غداً تؤخر تصويراً عاجلاً تمدد آفة' },
      { en: 'routine round waiting fixed dilated pupil diplopia danger', ar: 'انتظار جولة روتينية حدقة ثابتة متسعة ازدواج خطر' },
      { en: 'Correct — escalate immediately possible third nerve compression urgent review', ar: 'صحيح — صعد فوراً ضغط عصب ثالث محتمل مراجعة عاجلة' },
    ],
  },
  'q-L04-014-11': {
    vignette: { en: 'Tongue deviates left left face weak neurological examination pattern.', ar: 'لسان ينحرف يساراً وجه أيسر ضعيف نمط فحص عصبي.' },
    optionRationales: [
      { en: 'Correct — left lower motor neuron seven twelve ipsilateral weakness', ar: 'صحيح — عصبون حركي سفلي أيسر سبعة اثنا عشر ضعف نفس جانب' },
      { en: 'bilateral cortical lesion forehead sparing pattern not ipsilateral', ar: 'آفة قشرية ثنائية نمط حفظ جبهة لا نفس جانب' },
      { en: 'trigeminal lesion facial sensation jaw not tongue deviation', ar: 'آفة ثلاثي إحساس وجه فك لا انحراف لسان' },
      { en: 'cerebellar lesion coordination ataxia not facial tongue weakness', ar: 'آفة مخيخ تنسيق ترنح لا ضعف وجه لسان' },
    ],
  },
  'q-L04-014-12': {
    vignette: { en: 'Neck surgery nasal voice uvula deviates right swallow concern.', ar: 'جراحة رقبة صوت أنفي لهاة تنحرف يميناً قلق بلع.' },
    optionRationales: [
      { en: 'water swallow test aspiration risk vagal injury unassessed', ar: 'فحص بلع ماء خطر استنشاق إصابة مبهم غير مقيمة' },
      { en: 'Correct — nil mouth escalate airway swallow vagal injury assessment', ar: 'صحيح — لا فم صعد تقييم مجرى هواء بلع إصابة مبهم' },
      { en: 'voice change expected reassurance misses vagus nerve injury', ar: 'تغير صوت متوقع طمأنة تفوت إصابة عصب مبهم' },
      { en: 'ice chips observation oral intake before swallow assessment', ar: 'رقائق ثلج ملاحظة تناول فموي قبل تقييم بلع' },
    ],
  },
};
