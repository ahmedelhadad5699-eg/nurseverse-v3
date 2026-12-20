/**
 * Phase 82 question depth, batch 82 — quiz-NV-L09-043 (Clinical Integration and Case Synthesis in Adult Health Nursing II), quiz-NV-L09-044 (Adult Health II Review, Exam Preparation and Safety Synthesis), quiz-NV-L10-001 (Anatomy and Physiology of the Female Reproductive System), quiz-NV-L10-002 (The Menstrual Cycle and Hormonal Regulation), quiz-NV-L10-003 (Common Menstrual Disorders: Dysmenorrhoea and Amenorrhoea), quiz-NV-L10-004 (Polycystic Ovary Syndrome: Assessment and Nursing Care).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH82_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L09-043 — Clinical Integration and Case Synthesis in Adult Health Nursing II
  'q-L09-043-01': {
    vignette: { en: 'Several problems compete for attention during a busy ward round.', ar: 'مشكلات عدة تتنافس انتباهاً أثناء جولة جناح مزدحمة جداً اليوم بالمستشفى.' },
    optionRationales: [
      { en: 'Chronic pain matters, but it rarely kills within minutes untreated.', ar: 'ألم مزمن يهم لكن نادراً يقتل خلال دقائق دون علاج فوري.' },
      { en: 'Discharge planning can wait until immediate life threats are controlled.', ar: 'تخطيط خروج يمكن انتظار حتى تهديدات حياة فورية تضبط بأمان أولاً.' },
      { en: 'Diet teaching is important later, not before securing oxygenation first.', ar: 'تعليم حمية مهم لاحقاً لا قبل تأمين أكسجة مريض أولاً عاجلاً.' },
      { en: 'Correct — airway obstruction kills fastest, so it is managed before everything else.', ar: 'صحيح — انسداد مجرى هواء يقتل أسرع لذا يدبر قبل كل شيء.' },
    ],
  },
  'q-L09-043-02': {
    vignette: { en: 'A deteriorating patient must be escalated clearly to the doctor.', ar: 'مريض متدهور يجب تصعيده بوضوح لطبيب مناوب دون إغفال معلومات مهمة.' },
    optionRationales: [
      { en: 'Correct — SBAR structures escalation so situation, background, assessment and recommendation are complete.', ar: 'صحيح — إطار منظم يهيكل تصعيداً لتكتمل حالة وخلفية وتقييم وتوصية واضحة.' },
      { en: 'Pain measurement uses validated scales, not a communication handover framework.', ar: 'قياس ألم يستخدم مقاييس معتمدة لا إطار تواصل تسليم سريري منظم.' },
      { en: 'Intake recording belongs on fluid charts, not escalation conversation structure.', ar: 'تسجيل مدخول ينتمي مخططات سوائل لا بنية محادثة تصعيد سريري عاجل.' },
      { en: 'Dose calculation requires prescription checking, not SBAR communication sequencing alone.', ar: 'حساب جرعة يتطلب فحص وصفة لا تسلسل تواصل منظم وحده أبداً.' },
    ],
  },
  'q-L09-043-03': {
    vignette: { en: 'High-alert medicines are checked independently by two nurses before administration.', ar: 'أدوية عالية تنبيه تفحص مستقلاً ممرضتين قبل إعطاء لمريض بالمستشفى اليوم.' },
    optionRationales: [
      { en: 'Water carries no pharmacological risk requiring independent double checking procedures.', ar: 'ماء لا يحمل خطراً دوائياً يتطلب إجراءات فحص مزدوج مستقل رسمي.' },
      { en: 'Correct — insulin errors can cause severe hypoglycaemia, so independent double checks apply.', ar: 'صحيح — أخطاء إنسولين قد تسبب نقص سكر شديداً لذا فحوص مزدوجة مستقلة تنطبق.' },
      { en: 'Vitamin C has wide safety margin unlike high-alert injectable medicines.', ar: 'فيتامين سي هامش سلامة واسع بخلاف أدوية حقن عالية تنبيه خطيرة.' },
      { en: 'Saline flush maintains line patency without high-alert medication risk profile.', ar: 'غسل ملحي يحفظ سالكية خط دون ملف خطر دواء عالي تنبيه.' },
    ],
  },
  'q-L09-043-04': {
    vignette: { en: 'Discharge instructions are checked by asking the patient to explain back.', ar: 'تعليمات خروج تفحص بسؤال مريض شرحها عائداً بكلماته الخاصة بوضوح تام.' },
    optionRationales: [
      { en: 'Blood pressure is measured with a cuff, not patient explanation.', ar: 'ضغط دم يقاس بكفة لا شرح مريض تعليمات خروج منزلية آمنة.' },
      { en: 'Heart rate comes from pulse assessment, not teach-back conversation technique.', ar: 'معدل قلب يأتي تقييم نبض لا تقنية محادثة إعادة شرح تعليمية.' },
      { en: 'Correct — teach-back confirms understanding when patients explain instructions in own words.', ar: 'صحيح — إعادة شرح تؤكد فهماً عندما مرضى يشرحون تعليمات بكلماتهم الخاصة.' },
      { en: 'Temperature requires a thermometer reading, not verbal repetition of instructions.', ar: 'حرارة تتطلب قراءة ميزان لا تكراراً لفظياً تعليمات خروج منزلية معطاة.' },
    ],
  },
  'q-L09-043-05': {
    vignette: { en: 'Bruising and gum bleeding appear in advanced cirrhosis with portal hypertension.', ar: 'كدمات ونزيف لثة تظهر تليفاً متقدماً بارتفاع ضغط وريد بابي كبدي.' },
    optionRationales: [
      { en: 'High platelets would favour clotting, opposite of cirrhotic bleeding tendency.', ar: 'صفائح مرتفعة تفضل تخثراً عكس ميل نزيف تليفي كبدي معروف سريرياً.' },
      { en: 'Calcium excess does not explain defective clotting factor production liver.', ar: 'زيادة كالسيوم لا تفسر إنتاج عامل تخثر معيباً بكبد متليف متقدم.' },
      { en: 'Insulin excess lowers glucose without impairing platelet number or clotting.', ar: 'زيادة إنسولين تخفض غلوكوزاً دون إضعاف عدد صفائح أو تخثر دم.' },
      { en: 'Correct — failing liver makes fewer clotting factors and platelets fall, causing bleeding.', ar: 'صحيح — كبد فاشل يصنع عوامل تخثر أقل وصفائح تنخفض مسببة نزيفاً.' },
    ],
  },
  'q-L09-043-06': {
    vignette: { en: 'An older hip fracture patient lies flat and breathes shallowly.', ar: 'مريضة كسر ورك مسنة تستلقي مسطحة وتتنفس بضحالة واضحة مؤلمة جداً.' },
    optionRationales: [
      { en: 'Correct — immobility pools secretions and reduces lung expansion, inviting hospital pneumonia.', ar: 'صحيح — عدم حركة يجمع إفرازات ويقلل توسع رئة داعياً التهاب رئة مستشفى.' },
      { en: 'Fever is a sign of pneumonia, not its mechanical predisposing cause.', ar: 'حمى علامة التهاب رئة لا سببها الميكانيكي المؤهب الأساسي قبل حدوثه.' },
      { en: 'Rash on skin does not seed infection into dependent lung bases.', ar: 'طفح جلد لا يبذر عدوى داخل قواعد رئة معتمدة مستلقية مسطحة.' },
      { en: 'Diet composition matters less than immobility for postoperative chest infection risk.', ar: 'تركيب حمية يهم أقل عدم حركة لخطر عدوى صدر بعد عملية.' },
    ],
  },
  'q-L09-043-07': {
    vignette: { en: 'A minor skin infection spreads rapidly during chemotherapy neutropenia nadir.', ar: 'عدوى جلد بسيطة تنتشر بسرعة أثناء حضيض نقص عدلات علاج كيميائي.' },
    optionRationales: [
      { en: 'Gout is crystal joint inflammation, not infection escaping neutrophil control.', ar: 'نقرس التهاب مفصل بلوري لا عدوى تهرب ضبط عدلات مناعية غائبة.' },
      { en: 'Correct — without neutrophils, minor infection can progress rapidly to life-threatening sepsis.', ar: 'صحيح — دون عدلات عدوى بسيطة قد تتقدم بسرعة إنتاناً مهدداً حياة مريض.' },
      { en: 'Asthma narrows airways reversibly and is unrelated to neutropenic infection spread.', ar: 'ربو يضيق مجاري هواء عكسياً ولا علاقة له بانتشار عدوى نقص عدلات.' },
      { en: 'Eczema inflames skin barrier but does not describe systemic infection escalation.', ar: 'إكزيما تلهب حاجز جلد لكن لا تصف تصعيد عدوى جهازية خطيرة.' },
    ],
  },
  'q-L09-043-08': {
    vignette: { en: 'Early warning signs are reviewed during intentional rounding on wards.', ar: 'علامات تحذير مبكرة تُراجع أثناء جولات مقصودة بأجنحة مستشفى مزدحمة جداً.' },
    optionRationales: [
      { en: 'Stable vitals reassure and need routine observation, not urgent escalation.', ar: 'علامات حيوية مستقرة تطمئن وتحتاج ملاحظة روتينية لا تصعيداً عاجلاً فورياً.' },
      { en: 'Good appetite suggests recovery, not hidden organ perfusion failure developing.', ar: 'شهية جيدة تشير تعافياً لا فشل تروية أعضاء خفياً يتطور تدريجياً.' },
      { en: 'Correct — new confusion with falling urine output signals deterioration and hypoperfusion.', ar: 'صحيح — تشوش جديد بإخراج بول منخفض يشير تدهوراً ونقص تروية أعضاء حيوية.' },
      { en: 'Walking independently demonstrates improving function rather than acute clinical deterioration.', ar: 'مشي مستقل يظهر وظيفة متحسنة بدل تدهور سريري حاد خطير مفاجئ.' },
    ],
  },
  'q-L09-043-09': {
    vignette: { en: 'Polypharmacy review is requested for an older patient with interactions.', ar: 'مراجعة تعدد أدوية تطلب مريضاً مسناً بتفاعلات دوائية محتملة كثيرة معقدة.' },
    optionRationales: [
      { en: 'Physiotherapist optimises mobility and function, not complex medicine interaction review.', ar: 'معالج طبيعي يحسن حركة ووظيفة لا مراجعة تفاعل دواء معقدة متخصصة.' },
      { en: 'Radiographer produces imaging, without prescribing or medicines optimisation role generally.', ar: 'مصور أشعة ينتج تصويراً دون دور وصف أو تحسين أدوية عموماً بالمستشفى.' },
      { en: 'Phlebotomist takes blood samples; medication review sits outside that scope.', ar: 'ساحب دم يأخذ عينات ومراجعة دواء تقع خارج نطاقه المهني المعتاد.' },
      { en: 'Correct — pharmacist expertise optimises regimens and screens interactions in complex polypharmacy.', ar: 'صحيح — خبرة صيدلي تحسن أنظمة وتفحص تفاعلات بتعدد أدوية معقد مسنين.' },
    ],
  },
  'q-L09-043-10': {
    vignette: { en: 'Confusion and hypotension accompany gastrointestinal bleeding in a cirrhosis patient.', ar: 'تشوش وانخفاض ضغط يرافقان نزيفاً معدياً معوياً بمريض تليف كبد متقدم.' },
    optionRationales: [
      { en: 'Correct — resuscitate and escalate; bleeding plus encephalopathy are twin emergencies here.', ar: 'صحيح — أنعش وصعّد فنزيف مع اعتلال دماغ طارئان توأمان هنا خطيران.' },
      { en: 'Oral iron works slowly and cannot treat acute haemorrhage shock.', ar: 'حديد فموي يعمل ببطء ولا يعالج صدمة نزيف حاد مهددة حياة.' },
      { en: 'Observation alone lets hypovolaemia and encephalopathy deepen without resuscitation support.', ar: 'ملاحظة وحدها تتيح نقص حجم واعتلال دماغ يعمقان دون دعم إنعاشي.' },
      { en: 'Discharge of a hypotensive confused bleeding patient would be lethal negligence.', ar: 'خروج مريض نازف مشوش منخفض ضغط إهمال قاتل غير مقبول مهنياً.' },
    ],
  },
  'q-L09-043-11': {
    vignette: { en: 'Fear of falling stops an older fracture patient mobilising today.', ar: 'خوف سقوط يوقف مريضة كسر مسنة تحريكاً اليوم رغم تشجيع فريق.' },
    optionRationales: [
      { en: 'Forcing movement risks falls, pain and complete loss of trust.', ar: 'إجبار حركة يخاطر سقوطاً وألماً وفقدان ثقة كاملاً بفريق إعادة تأهيل.' },
      { en: 'Correct — explore fear, treat pain and explain mobilisation benefits before walking together.', ar: 'صحيح — استكشف خوفاً وعالج ألماً واشرح فوائد تحريك قبل مشي معاً.' },
      { en: 'Ignoring refusal invites clots, pneumonia, pressure damage and deconditioning rapidly.', ar: 'تجاهل رفض يدعو جلطات والتهاب رئة وتلف ضغط وتدهور لياقة بسرعة.' },
      { en: 'Sedation increases fall and delirium risk while preventing active rehabilitation participation.', ar: 'تخدير يزيد خطر سقوط وهذيان بينما يمنع مشاركة إعادة تأهيل نشطة.' },
    ],
  },
  'q-L09-043-12': {
    vignette: { en: 'A near miss with insulin is discovered before reaching patient.', ar: 'حدث قريب بإنسولين يكتشف قبل وصوله مريضاً بجناح مستشفى مزدحم اليوم.' },
    optionRationales: [
      { en: 'Hiding errors prevents system learning and lets the same hazard recur.', ar: 'إخفاء أخطاء يمنع تعلم نظام ويتيح خطراً نفسه يتكرر لاحقاً بمرضى.' },
      { en: 'Blaming a colleague fixes nothing in prescribing or checking systems.', ar: 'لوم زميل لا يصلح شيئاً بأنظمة وصف أو فحص دواء آمنة بالمستشفى.' },
      { en: 'Correct — reporting near misses and reviewing practice improves safety systems for everyone.', ar: 'صحيح — إبلاغ أحداث قريبة ومراجعة ممارسة يحسنان أنظمة سلامة للجميع بالمستشفى.' },
      { en: 'Ignoring protocol removes safeguards designed to catch high-alert medicine errors.', ar: 'تجاهل بروتوكول يزيل ضمانات مصممة كشف أخطاء دواء عالي تنبيه خطيرة.' },
    ],
  },
  // quiz-NV-L09-044 — Adult Health II Review, Exam Preparation and Safety Synthesis
  'q-L09-044-01': {
    vignette: { en: 'Priority questions test which framework ranks life threats first always.', ar: 'أسئلة أولوية تختبر إطاراً يرتب تهديدات حياة أولاً دائماً بامتحانات تمريض.' },
    optionRationales: [
      { en: 'Correct — ABC ranks airway, breathing and circulation before all other problems.', ar: 'صحيح — إطار مجرى وتنفس ودورة يرتبها قبل كل مشكلات أخرى دائماً.' },
      { en: 'BMI classifies weight status and never prioritises acute clinical deterioration.', ar: 'مؤشر كتلة جسم يصنف حالة وزن ولا يرتب تدهوراً سريرياً حاداً أبداً.' },
      { en: 'ABO groups blood for transfusion compatibility, not assessment priority ordering.', ar: 'فصائل دم تجمع نقل توافقاً لا ترتيب أولوية تقييم سريري عاجل.' },
      { en: 'GCS grades consciousness only, missing airway and breathing threats entirely.', ar: 'مقياس غلاسكو يدرج وعياً فقط فاقداً تهديدات مجرى وتنفس كلياً تماماً.' },
    ],
  },
  'q-L09-044-02': {
    vignette: { en: 'Acute breathlessness competes with chronic joint pain for nursing attention.', ar: 'ضيق نفس حاد ينافس ألم مفصل مزمناً انتباه تمريض بوردية مزدحمة جداً.' },
    optionRationales: [
      { en: 'Ranking acute after chronic lets life threats progress untreated dangerously.', ar: 'ترتيب حاد بعد مزمن يتيح تهديدات حياة تتقدم غير معالجة خطيراً جداً.' },
      { en: 'Correct — acute problems threaten life sooner, so they rank before chronic problems.', ar: 'صحيح — مشكلات حادة تهدد حياة أبكر لذا ترتب قبل مشكلات مزمنة دائماً.' },
      { en: 'Equal ranking ignores time-critical physiology of acute deterioration in patients.', ar: 'ترتيب متساوٍ يتجاهل فيزيولوجيا حرجة وقت تدهور حاد لدى مرضى مستشفى.' },
      { en: 'Never ranking acute problems abandons triage and patient safety principles.', ar: 'عدم ترتيب مشكلات حادة أبداً يتخلى مبادئ فرز وسلامة مريض أساسية.' },
    ],
  },
  'q-L09-044-03': {
    vignette: { en: 'First-action exam questions reward recognising immediate danger before routine tasks.', ar: 'أسئلة فعل أول امتحانية تكافئ إدراك خطر فوري قبل مهام روتينية.' },
    optionRationales: [
      { en: 'Teaching follows stabilisation; it never precedes immediate safety action first.', ar: 'تعليم يتبع استقراراً ولا يسبق فعل سلامة فورياً أولاً أبداً إطلاقاً.' },
      { en: 'Discharge planning is administrative and unsafe during unresolved acute deterioration episodes.', ar: 'تخطيط خروج إداري وغير آمن أثناء نوبات تدهور حاد غير محلولة حالياً.' },
      { en: 'Correct — assessment or immediate safety action comes before teaching and documentation.', ar: 'صحيح — تقييم أو فعل سلامة فوري يأتي قبل تعليم وتوثيق روتيني.' },
      { en: 'Documentation records care afterwards; it does not rescue deteriorating patients.', ar: 'توثيق يسجل رعاية بعدها ولا ينقذ مرضى متدهورين سريرياً بشكل حاد.' },
    ],
  },
  'q-L09-044-04': {
    vignette: { en: 'High-alert medicine lists are reviewed during medication safety training sessions.', ar: 'قوائم دواء عالي تنبيه تُراجع أثناء جلسات تدريب سلامة دواء للطاقم.' },
    optionRationales: [
      { en: 'Saline flush has minimal harm potential compared with high-alert medicines.', ar: 'غسل ملحي ضرر محتمل أدنى مقارنة أدوية عالية تنبيه خطيرة معروفة.' },
      { en: 'Water is not a medicine and carries no high-alert classification.', ar: 'ماء ليس دواء ولا يحمل تصنيف تنبيه عالٍ دوائياً بأي نظام.' },
      { en: 'Ordinary vitamins have wide margins and rarely cause catastrophic harm.', ar: 'فيتامينات عادية هوامش واسعة ونادراً تسبب ضرراً كارثياً عند خطأ جرعة.' },
      { en: 'Correct — anticoagulants carry major bleeding risk, demanding independent double checks always.', ar: 'صحيح — مضادات تخثر تحمل خطر نزيف كبيراً متطلبة فحوصاً مزدوجة مستقلة دائماً.' },
    ],
  },
  'q-L09-044-05': {
    vignette: { en: 'Stridor after burns signals a closing airway needing immediate action.', ar: 'صرير بعد حروق يشير مجرى هواء ينغلق يحتاج فعلاً فورياً عاجلاً الآن.' },
    optionRationales: [
      { en: 'Correct — airway management takes priority because oedema can obstruct breathing completely.', ar: 'صحيح — تدبير مجرى هواء أولوية لأن وذمة قد تسد تنفساً كلياً بسرعة.' },
      { en: 'Diet teaching can wait until the airway is secured safely.', ar: 'تعليم حمية يمكن انتظار حتى مجرى هواء يؤمن بأمان كافٍ أولاً.' },
      { en: 'Wound swab investigates infection later, after breathing is protected first.', ar: 'مسحة جرح تحقق عدوى لاحقاً بعد حماية تنفس أولاً بشكل عاجل.' },
      { en: 'Discharge with stridor would send a closing airway home unmonitored.', ar: 'خروج بصرير يرسل مجرى هواء ينغلق منزلاً دون مراقبة طبية آمنة.' },
    ],
  },
  'q-L09-044-06': {
    vignette: { en: 'Cirrhosis complications are triaged during an acute medical ward round.', ar: 'مضاعفات تليف تفرز أثناء جولة جناح طبي حاد مزدحم جداً اليوم.' },
    optionRationales: [
      { en: 'Mild fatigue is chronic in cirrhosis and rarely needs urgent action.', ar: 'تعب خفيف مزمن بتليف ونادراً يحتاج فعلاً عاجلاً فورياً بالمستشفى عادة.' },
      { en: 'Correct — haematemesis with confusion means bleeding plus encephalopathy, an emergency combination.', ar: 'صحيح — قيء دم بتشوش يعني نزيفاً مع اعتلال دماغ مزيج طارئ خطير.' },
      { en: 'Dry skin is managed routinely and does not threaten life.', ar: 'جلد جاف يدبر روتينياً ولا يهدد حياة مريض تليف بشكل فوري.' },
      { en: 'Itch from cholestasis distresses but seldom signals immediate life threat.', ar: 'حكة ركود صفراوي تضيق لكن نادراً تشير تهديد حياة فورياً حاداً.' },
    ],
  },
  'q-L09-044-07': {
    vignette: { en: 'Fever during neutropenia is never treated as a minor event.', ar: 'حمى أثناء نقص عدلات لا تعالج حدثاً بسيطاً أبداً بأي بروتوكول.' },
    optionRationales: [
      { en: 'Routine handling wastes the hour when antibiotics save neutropenic lives.', ar: 'تدبير روتيني يهدر ساعة عندما مضادات تنقذ حيوات نقص عدلات خطيرة.' },
      { en: 'Minor labelling underestimates sepsis speed without neutrophil bacterial defence present.', ar: 'وصف بسيط يقلل سرعة إنتان دون دفاع عدلات بكتيري حاضر فعلياً بالجسم.' },
      { en: 'Correct — neutropenic fever is an emergency requiring urgent antibiotics and escalation.', ar: 'صحيح — حمى نقص عدلات طارئ يتطلب مضادات عاجلة وتصعيداً فورياً مناسباً.' },
      { en: 'Expected fever still kills; anticipation never justifies delayed antibiotic treatment.', ar: 'حمى متوقعة ما زالت تقتل وتوقع لا يبرر علاج مضاد مؤجلاً أبداً.' },
    ],
  },
  'q-L09-044-08': {
    vignette: { en: 'Scope boundaries are tested with everyday ward nursing activities listed.', ar: 'حدود نطاق تختبر أنشطة تمريض جناح يومية مدرجة بسؤال امتحان مهني.' },
    optionRationales: [
      { en: 'Assessing patients is core registered nursing practice within professional scope.', ar: 'تقييم مرضى ممارسة تمريض مسجل أساسية داخل نطاق مهني معتمد قانونياً.' },
      { en: 'Teaching self-care is a defining nursing function across all settings.', ar: 'تعليم رعاية ذاتية وظيفة تمريض معرفة عبر كل بيئات رعاية صحية.' },
      { en: 'Monitoring deterioration and escalating findings sits squarely within nursing scope.', ar: 'مراقبة تدهور وتصعيد موجودات يجلس تماماً داخل نطاق تمريض مهني معتمد.' },
      { en: 'Correct — independently prescribing new medicines sits outside standard nursing scope without qualification.', ar: 'صحيح — وصف أدوية جديدة مستقلاً يقع خارج نطاق تمريض قياسي دون تأهيل.' },
    ],
  },
  'q-L09-044-09': {
    vignette: { en: 'Handover quality is audited after a missed deterioration incident review.', ar: 'جودة تسليم تدقق بعد مراجعة حادث تدهور فائت بجناح مستشفى مزدحم.' },
    optionRationales: [
      { en: 'Correct — structured SBAR handover reduces omissions and critical miscommunication between teams.', ar: 'صحيح — تسليم منظم يقلل إغفالات وسوء تواصل حرجاً بين فرق رعاية.' },
      { en: 'Verbal only handover leaves no record and invites forgotten details.', ar: 'تسليم شفهي فقط يترك لا سجل ويدعو تفاصيل منسية خطيرة لاحقاً بالوردية.' },
      { en: 'No documentation breaks continuity and legal accountability for care decisions made.', ar: 'غياب توثيق يكسر استمرارية ومساءلة قانونية قرارات رعاية متخذة سابقاً بعناية.' },
      { en: 'Rushed handover skips allergies, risks and pending results that matter.', ar: 'تسليم متعجل يتخطى حساسية ومخاطر ونتائج معلقة تهم سلامة مريض كثيراً.' },
    ],
  },
  'q-L09-044-10': {
    vignette: { en: 'Two patients deteriorate simultaneously on a short-staffed night ward shift.', ar: 'مريضان يتدهوران معاً بوردية جناح ليلية قصيرة طاقم بشكل خطير جداً.' },
    optionRationales: [
      { en: 'Mild pain can wait minutes while an airway closes fatally.', ar: 'ألم خفيف يمكن انتظار دقائق بينما مجرى هواء ينغلق قاتلاً بسرعة.' },
      { en: 'Correct — attend to the stridor airway first and call for help simultaneously.', ar: 'صحيح — اعتنِ مجرى صرير أولاً واتصل مساعدة بوقت واحد فوراً الآن.' },
      { en: 'Calling families does not open an obstructing airway or relieve pain.', ar: 'اتصال عائلات لا يفتح مجرى مسدوداً أو يخفف ألماً سريرياً فورياً.' },
      { en: 'Documenting first records a death that immediate airway action might prevent.', ar: 'توثيق أولاً يسجل موتاً قد يمنعه فعل مجرى فوري مناسب عاجل.' },
    ],
  },
  'q-L09-044-11': {
    vignette: { en: 'A patient asks about an unfamiliar medicine on her prescription chart.', ar: 'مريضة تسأل دواء غير مألوف بمخطط وصفتها الدوائية بالمستشفى اليوم صباحاً.' },
    optionRationales: [
      { en: 'Guessing risks wrong information about indication, side effects or interactions.', ar: 'تخمين يخاطر معلومات خاطئة داعٍ أو آثار جانبية أو تفاعلات دوائية محتملة.' },
      { en: 'Ignoring her question undermines trust and informed consent for treatment.', ar: 'تجاهل سؤالها يقوض ثقة وموافقة مستنيرة علاج موصوف لها حالياً بالمستشفى.' },
      { en: 'Correct — check prescription and reliable references before answering her medicine question.', ar: 'صحيح — افحص وصفة ومراجع موثوقة قبل إجابة سؤال دوائها بدقة وأمان.' },
      { en: 'Changing dose without prescriber authority exceeds scope and endangers patient safety.', ar: 'تغيير جرعة دون صلاحية واصف يتجاوز نطاقاً ويعرض سلامة مريضة خطراً كبيراً.' },
    ],
  },
  'q-L09-044-12': {
    vignette: { en: 'After a medication error, the nurse\'s next actions are reviewed.', ar: 'بعد خطأ دواء أفعال ممرضة تالية تُراجع بتحقيق سلامة مستشفى رسمي.' },
    optionRationales: [
      { en: 'Hiding an error prevents monitoring for harm and system learning.', ar: 'إخفاء خطأ يمنع مراقبة ضرر وتعلم نظام من حادث سلامة وقع.' },
      { en: 'Blaming others avoids accountability and leaves hazardous processes unchanged afterwards.', ar: 'لوم آخرين يتجنب مساءلة ويترك عمليات خطيرة دون تغيير بعدها بالمستشفى.' },
      { en: 'Delaying reporting postpones patient assessment and antidote or monitoring decisions.', ar: 'تأخير إبلاغ يؤجل تقييم مريض وقرارات ترياق أو مراقبة سلامة لازمة.' },
      { en: 'Correct — report, assess the patient and document honestly after any error.', ar: 'صحيح — أبلغ وقيّم مريضاً ووثق بصدق بعد أي خطأ دوائي يحدث.' },
    ],
  },
  // quiz-NV-L10-001 — Anatomy and Physiology of the Female Reproductive System
  'q-L10-001-01': {
    vignette: { en: 'Sperm travel upward while the ovum moves down the tube.', ar: 'حيوانات منوية تسافر لأعلى بينما بويضة تتحرك أسفل أنبوب فالوب ببطء.' },
    optionRationales: [
      { en: 'Uterus receives the fertilised ovum for implantation days after fertilisation occurs.', ar: 'رحم يستقبل بويضة مخصبة لانغراس أياماً بعد حدوث إخصاب بأنبوب فالوب.' },
      { en: 'Correct — fertilisation usually occurs in the ampulla of the fallopian tube.', ar: 'صحيح — إخصاب يحدث عادة بأمبولة أنبوب فالوب الواسعة قرب مبيض.' },
      { en: 'Cervix produces mucus guiding sperm, but fertilisation happens higher up.', ar: 'عنق رحم ينتج مخاطاً يوجه حيوانات لكن إخصاباً يحدث أعلى بأنبوب.' },
      { en: 'Vagina receives semen; sperm must still travel to the tube.', ar: 'مهبل يستقبل سائلاً منوياً وحيوانات يجب تسافر أنبوب فالوب بعدها للإخصاب.' },
    ],
  },
  'q-L10-001-02': {
    vignette: { en: 'Ovarian hormones prepare the endometrium across each menstrual cycle phase.', ar: 'هرمونات مبيض تحضر بطانة رحم عبر كل مرحلة دورة شهرية متكررة.' },
    optionRationales: [
      { en: 'Insulin comes from pancreatic beta cells regulating blood glucose levels.', ar: 'إنسولين يأتي خلايا بيتا بنكرياس منظمة مستويات غلوكوز دم جسم يومياً.' },
      { en: 'Thyroxine is secreted by thyroid gland controlling metabolic rate bodywide.', ar: 'ثيروكسين يفرز غدة درقية مضبطة معدل أيض بكل جسم الإنسان تقريباً.' },
      { en: 'Correct — the ovary secretes oestrogen and progesterone across the menstrual cycle.', ar: 'صحيح — مبيض يفرز إستروجين وبروجسترون عبر دورة شهرية كاملة متكررة بانتظام.' },
      { en: 'Cortisol comes from adrenal cortex during stress responses and mornings.', ar: 'كورتيزول يأتي قشرة كظرية أثناء استجابات إجهاد وصباحات يومية طبيعية عادة.' },
    ],
  },
  'q-L10-001-03': {
    vignette: { en: 'Postpartum inspection checks tissue between vaginal opening and anal opening.', ar: 'فحص بعد ولادة يفحص نسيجاً بين فتحة مهبل وفتحة شرج بعناية.' },
    optionRationales: [
      { en: 'Urethra and bladder lie anteriorly, not defining the perineal body.', ar: 'إحليل ومثانة يقعان أمامياً لا يعرفان جسم عجان بين فتحتين خلفيتين.' },
      { en: 'Uterus and ovary sit inside pelvis, far from perineal skin.', ar: 'رحم ومبيض يجلسان داخل حوض بعيداً جلد عجان سطحي خارجي تماماً.' },
      { en: 'Rectum and colon are bowel segments above the perineal body.', ar: 'مستقيم وقولون قطع أمعاء فوق جسم عجان بين مهبل وشرج.' },
      { en: 'Correct — perineum spans between vagina and anus and needs postpartum inspection.', ar: 'صحيح — عجان يمتد بين مهبل وشرج ويحتاج فحصاً بعد ولادة دقيقاً.' },
    ],
  },
  'q-L10-001-04': {
    vignette: { en: 'Healthy vaginal flora keep the environment acidic against invading pathogens.', ar: 'فلورا مهبلية صحية تبقي بيئة حمضية ضد ممرضات غازية محتملة يومياً.' },
    optionRationales: [
      { en: 'Correct — lactobacilli convert glycogen to lactic acid, maintaining protective vaginal acidity.', ar: 'صحيح — عصيات لبنية تحول غليكوجين حمض لاكتيك حافظة حموضة مهبل واقية.' },
      { en: 'E. coli dominance suggests contamination or infection, not healthy acidity.', ar: 'هيمنة إشريكية تشير تلوثاً أو عدوى لا حموضة صحية واقية طبيعية.' },
      { en: 'Yeast overgrowth causes thrush when protective lactobacilli are disturbed antibiotics.', ar: 'فرط خميرة يسبب قلاعاً عندما عصيات واقية تضطرب بمضادات حيوية معطاة.' },
      { en: 'Candida is the thrush organism itself, not guardian of acidity.', ar: 'مبيضات كائن قلاع نفسه لا حارس حموضة مهبل صحية واقية أبداً.' },
    ],
  },
  'q-L10-001-05': {
    vignette: { en: 'Pelvic supports hold the uterus above the vaginal canal normally.', ar: 'دعائم حوضية تمسك رحماً فوق قناة مهبلية بشكل طبيعي سليم عادة.' },
    optionRationales: [
      { en: 'Inguinal ligament runs groin to pubic tubercle, not uterine support.', ar: 'رباط إربي يجري أربية حدبة عانية لا دعم رحم حوضي أساسياً.' },
      { en: 'Correct — cardinal ligament is primary pelvic support preventing uterine prolapse descent.', ar: 'صحيح — رباط قلبي دعم حوضي أساسي يمنع هبوط رحم ونزوله لأسفل.' },
      { en: 'Patellar ligament connects kneecap to tibia for knee extension movements.', ar: 'رباط رضفي يصل رضفة بظنبوب لحركات بسط ركبة يومية معتادة بالمشي.' },
      { en: 'Achilles tendon joins calf muscles to heel for plantar flexion.', ar: 'وتر أخيل يصل عضلات ساق بكعب لثني أخمصي قدم أثناء مشي.' },
    ],
  },
  'q-L10-001-06': {
    vignette: { en: 'Small glands beside the vaginal opening lubricate during sexual arousal.', ar: 'غدد صغيرة بجانب فتحة مهبل ترطب أثناء إثارة جنسية طبيعية صحية.' },
    optionRationales: [
      { en: 'Blood from these glands would signal trauma or infection instead.', ar: 'دم غدد هذه يشير صدمة أو عدوى بدل إفراز طبيعي مرطب صحي.' },
      { en: 'Urine exits urethra from bladder, never Bartholin gland ducts bilaterally.', ar: 'بول يخرج إحليلاً مثانة لا قنوات غدة بارثولين ثنائية أبداً إطلاقاً.' },
      { en: 'Correct — Bartholin glands secrete mucus lubricating the vestibule during arousal.', ar: 'صحيح — غدد بارثولين تفرز مخاطاً مرطباً دهليزاً أثناء إثارة جنسية طبيعية.' },
      { en: 'Hormones come from ovaries and endocrine glands, not Bartholin mucus glands.', ar: 'هرمونات تأتي مبايض وغدد صماء لا غدد بارثولين مخاطية مرطبة موضعية.' },
    ],
  },
  'q-L10-001-07': {
    vignette: { en: 'Uterine blood flow rises greatly during pregnancy and labour contractions.', ar: 'تدفق دم رحم يرتفع كثيراً أثناء حمل وانقباضات مخاض ولادة طبيعية.' },
    optionRationales: [
      { en: 'Femoral artery supplies thigh and leg, not pelvic reproductive organs.', ar: 'شريان فخذي يغذي فخذاً وساقاً لا أعضاء تناسلية حوضية داخلية أبداً.' },
      { en: 'Carotid artery supplies brain and head, far above the pelvis.', ar: 'شريان سباتي يغذي دماغاً ورأساً بعيداً فوق حوض نسائي داخلي تماماً.' },
      { en: 'Brachial artery supplies arm structures, unrelated to uterine perfusion needs.', ar: 'شريان عضدي يغذي بنى ذراع لا علاقة له باحتياجات تروية رحم.' },
      { en: 'Correct — uterine artery supplies uterus and anastomoses with ovarian artery branches.', ar: 'صحيح — شريان رحمي يغذي رحماً ويتفاغر فروع شريان مبيضي حوضية قريبة.' },
    ],
  },
  'q-L10-001-08': {
    vignette: { en: 'A full structure in front of uterus affects pelvic examination.', ar: 'بنية ممتلئة أمام رحم تؤثر فحصاً حوضياً نسائياً بشكل واضح ملحوظ.' },
    optionRationales: [
      { en: 'Correct — bladder lies anterior to uterus and should be emptied before examination.', ar: 'صحيح — مثانة تقع أمام رحم ويجب إفراغها قبل فحص حوضي نسائي.' },
      { en: 'Rectum lies posterior to uterus, behind the vaginal canal wall.', ar: 'مستقيم يقع خلف رحم وراء جدار قناة مهبلية خلفي مباشرة تقريباً.' },
      { en: 'Kidneys sit retroperitoneally in flanks, not anterior to pelvic uterus.', ar: 'كليتان تجلسان خلف صفاق بخواصر لا أمام رحم حوضي داخلي أبداً.' },
      { en: 'Spleen lies left upper abdomen beneath ribs, unrelated to uterus.', ar: 'طحال يقع أعلى بطن أيسر تحت أضلاع لا علاقة له برحم.' },
    ],
  },
  'q-L10-001-09': {
    vignette: { en: 'Postnatal exercises retrain muscles supporting bladder, uterus and bowel organs.', ar: 'تمارين بعد ولادة تعيد تدريب عضلات تدعم مثانة ورحماً وأمعاء حوضية.' },
    optionRationales: [
      { en: 'Abdominal fat is tissue mass, not muscle strengthened by exercises.', ar: 'دهن بطن كتلة نسيج لا عضلة تقوى بتمارين قاع حوض يومية.' },
      { en: 'Correct — pelvic floor exercises strengthen levator ani supporting pelvic organs against prolapse.', ar: 'صحيح — تمارين قاع حوض تقوي رافعة شرج داعمة أعضاء حوض ضد هبوط.' },
      { en: 'Bone density responds to loading and hormones, not pelvic floor contractions.', ar: 'كثافة عظم تستجيب تحميلاً وهرمونات لا انقباضات قاع حوض عضلية متكررة.' },
      { en: 'Cartilage cushions joints and is not trained by pelvic exercises.', ar: 'غضروف يوسد مفاصل ولا يدرب بتمارين حوض عضلية بعد ولادة نسائية.' },
    ],
  },
  'q-L10-001-10': {
    vignette: { en: 'Painful vulvar swelling worsens sitting at the vaginal opening side.', ar: 'تورم فرجي مؤلم يتفاقم جلوساً جانب فتحة مهبلية حساسة جداً اليوم.' },
    optionRationales: [
      { en: 'Thyroid sits in neck and never swells beside vaginal opening.', ar: 'درقية تجلس رقبة ولا تتورم بجانب فتحة مهبلية أبداً إطلاقاً أبداً.' },
      { en: 'Adrenal glands cap kidneys in abdomen, far from vulvar swelling.', ar: 'غدد كظرية تغطي كليتين ببطن بعيداً تورم فرجي موضعي مؤلم جداً.' },
      { en: 'Correct — Bartholin cyst or abscess causes painful swelling worsening with sitting.', ar: 'صحيح — كيس أو خراج بارثولين يسبب تورماً مؤلماً يتفاقم جلوساً وضغطاً موضعياً.' },
      { en: 'Pituitary sits inside skull controlling hormones, not vulvar gland swelling.', ar: 'نخامية تجلس داخل جمجمة مضبطة هرمونات لا تورم غدة فرجية موضعياً.' },
    ],
  },
  'q-L10-001-11': {
    vignette: { en: 'Speculum examination preparation protects dignity, consent and psychological safety throughout.', ar: 'تحضير فحص منظار يحمي كرامة وموافقة وسلامة نفسية طوال إجراء نسائي حساس.' },
    optionRationales: [
      { en: 'No explanation violates informed consent for an intimate examination procedure.', ar: 'غياب شرح ينتهك موافقة مستنيرة إجراء فحص حميم حساس نسائياً بالمستشفى دائماً.' },
      { en: 'Open door destroys privacy during exposure of intimate body areas.', ar: 'باب مفتوح يدمر خصوصية أثناء كشف مناطق جسم حميمة حساسة جداً للمريضة.' },
      { en: 'Rushed examination increases pain, anxiety and risk of missing findings.', ar: 'فحص متعجل يزيد ألماً وقلقاً وخطر إغفال موجودات مهمة سريرياً دقيقة.' },
      { en: 'Correct — explain procedure, ensure privacy and offer a chaperone for intimate examination.', ar: 'صحيح — اشرح إجراء واضمن خصوصية واعرض مرافقة لفحص حميم حساس نسائياً.' },
    ],
  },
  'q-L10-001-12': {
    vignette: { en: 'Severe perineal pain after birth exceeds expected afterpains and lochia.', ar: 'ألم عجاني شديد بعد ولادة يتجاوز آلاماً بعدية وهلابة متوقعة طبيعية.' },
    optionRationales: [
      { en: 'Correct — extending perineal haematoma causes severe pain and concealed blood loss requiring reporting.', ar: 'صحيح — ورم دموي عجاني ممتد يسبب ألماً شديداً وفقدان دم مخفياً يتطلب إبلاغاً.' },
      { en: 'Mild afterpains are normal uterine contractions involuting after childbirth delivery.', ar: 'آلام بعدية خفيفة انقباضات رحم طبيعية تنكمش بعد ولادة طفل بأمان.' },
      { en: 'Lochia is expected postpartum discharge changing colour over following weeks gradually.', ar: 'هلابة إفراز بعد ولادة متوقع يتغير لونه عبر أسابيع تالية تدريجياً.' },
      { en: 'Breast fullness accompanies milk production and rarely needs urgent reporting alone.', ar: 'امتلاء ثدي يرافق إنتاج حليب ونادراً يحتاج إبلاغاً عاجلاً وحده دون علامات.' },
    ],
  },
  // quiz-NV-L10-002 — The Menstrual Cycle and Hormonal Regulation
  'q-L10-002-01': {
    vignette: { en: 'Mid-cycle hormone surge ruptures the mature ovarian follicle releasing ovum.', ar: 'ذروة هرمون منتصف دورة تمزق جريب مبيض ناضجاً مطلقة بويضة ناضجة للإخصاب.' },
    optionRationales: [
      { en: 'FSH grows follicles earlier; it does not trigger ovulatory rupture itself.', ar: 'هرمون منبه جريب ينمي جريبات أبكر ولا يثير تمزق إباضة نفسه مباشرة.' },
      { en: 'Progesterone rises after ovulation from corpus luteum, not triggering release.', ar: 'بروجسترون يرتفع بعد إباضة جسم أصفر لا يثير إطلاق بويضة ناضجة أبداً.' },
      { en: 'Correct — luteinizing hormone surge triggers ovulation and release of the mature ovum.', ar: 'صحيح — ذروة هرمون ملوتن تثير إباضة وإطلاق بويضة ناضجة من جريب.' },
      { en: 'Prolactin supports milk production and can suppress ovulation when elevated.', ar: 'برولاكتين يدعم إنتاج حليب وقد يكبت إباضة عندما مرتفع بشكل مزمن.' },
    ],
  },
  'q-L10-002-02': {
    vignette: { en: 'After ovulation the ruptured follicle transforms into a hormone-secreting structure.', ar: 'بعد إباضة جريب ممزق يتحول بنية مفرزة هرموناً داعمة بطانة رحم محتملة.' },
    optionRationales: [
      { en: 'Insulin is pancreatic and unrelated to corpus luteum secretory function.', ar: 'إنسولين بنكرياسي لا علاقة له بوظيفة إفراز جسم أصفر مبيضي هرمونية.' },
      { en: 'Oxytocin contracts uterus and ejects milk, not corpus luteum product.', ar: 'أوكسيتوسين يقبض رحماً ويقذف حليباً لا منتج جسم أصفر مبيضي رئيسي.' },
      { en: 'Thyroxine comes from thyroid gland, not post-ovulatory ovarian tissue structures.', ar: 'ثيروكسين يأتي غدة درقية لا بنى نسيج مبيض بعد إباضة هرمونية.' },
      { en: 'Correct — corpus luteum secretes mainly progesterone maintaining secretory endometrium for implantation.', ar: 'صحيح — جسم أصفر يفرز بروجسترون أساساً حافظاً بطانة إفرازية لانغراس جنين محتمل.' },
    ],
  },
  'q-L10-002-03': {
    vignette: { en: 'Cycle tracking predicts fertile window in a regular monthly pattern.', ar: 'تتبع دورة يتنبأ نافذة خصوبة بنمط شهري منتظم لدى امرأة صحية شابة.' },
    optionRationales: [
      { en: 'Correct — ovulation around mid-cycle, roughly fourteen days before next expected period.', ar: 'صحيح — إباضة حول منتصف دورة تقريباً أربعة عشر يوماً قبل حيض متوقع تالٍ.' },
      { en: 'Day one is menstrual bleeding start, when follicles are only recruiting.', ar: 'يوم أول بدء نزيف حيضي عندما جريبات تجند فقط للنمو المبكر.' },
      { en: 'Day twenty-eight is next period onset in this cycle length example.', ar: 'يوم ثمانية وعشرون بدء حيض تالٍ بمثال طول دورة هذا تحديداً هنا.' },
      { en: 'Day twenty-one is luteal phase, after ovulation has already occurred.', ar: 'يوم واحد وعشرون مرحلة أصفري بعد حدوث إباضة أصلاً بأيام عدة سابقة.' },
    ],
  },
  'q-L10-002-04': {
    vignette: { en: 'Cervical mucus changes help sperm ascend toward the fallopian tube.', ar: 'تغيرات مخاط عنق تساعد حيوانات منوية تصعد نحو أنبوب فالوب للإخصاب.' },
    optionRationales: [
      { en: 'Thick dry mucus is progesterone effect blocking sperm after ovulation.', ar: 'مخاط سميك جاف أثر بروجسترون يسد حيوانات بعد إباضة ناضجة مكتملة.' },
      { en: 'Correct — oestrogen makes cervical mucus thin, watery and stretchy for sperm passage.', ar: 'صحيح — إستروجين يجعل مخاط عنق رقيقاً مائياً مطاطياً لمرور حيوانات منوية صاعدة.' },
      { en: 'Absent mucus would hinder sperm survival and transport through cervix.', ar: 'غياب مخاط يعيق بقاء حيوانات ونقلها عبر عنق رحم نحو أنبوب.' },
      { en: 'Bloody mucus suggests bleeding or infection, not fertile oestrogen effect.', ar: 'مخاط دموي يشير نزيفاً أو عدوى لا أثر إستروجين خصب طبيعي صحي.' },
    ],
  },
  'q-L10-002-05': {
    vignette: { en: 'Hormone patterns shift after the ovum is released mid-cycle.', ar: 'أنماط هرمون تتحول بعد إطلاق بويضة منتصف دورة شهرية منتظمة طبيعية.' },
    optionRationales: [
      { en: 'Follicular phase precedes ovulation while follicles grow under FSH stimulation.', ar: 'مرحلة جريبية تسبق إباضة بينما جريبات تنمو تحت تحفيز هرمون منبه.' },
      { en: 'Menstrual phase starts the cycle with endometrial shedding and bleeding.', ar: 'مرحلة حيضية تبدأ دورة بانسلاخ بطانة رحم ونزيف شهري معتاد طبيعي.' },
      { en: 'Correct — luteal phase follows ovulation, dominated by corpus luteum progesterone secretion.', ar: 'صحيح — مرحلة أصفري تتبع إباضة مهيمنة إفراز بروجسترون جسم أصفر مبيضي.' },
      { en: 'Proliferative phase rebuilds endometrium before ovulation under oestrogen influence mainly.', ar: 'مرحلة تكاثرية تعيد بناء بطانة قبل إباضة تحت تأثير إستروجين أساساً هرمونياً.' },
    ],
  },
  'q-L10-002-06': {
    vignette: { en: 'Morning temperature charting shows a sustained shift after ovulation occurs.', ar: 'مخطط حرارة صباحي يظهر تحولاً مستمراً بعد حدوث إباضة ناضجة كاملة طبيعية.' },
    optionRationales: [
      { en: 'Sharp fall occurs before ovulation sometimes, not sustained luteal pattern.', ar: 'انخفاض حاد يحدث قبل إباضة أحياناً لا نمط أصفري مستمر مرتفع لاحقاً.' },
      { en: 'Staying same misses progesterone thermogenic effect confirming ovulation has passed.', ar: 'بقاء نفسه يفوت أثر بروجسترون مولد حرارة مؤكداً مرور إباضة ناضجة سابقة.' },
      { en: 'Doubling temperature is physiologically impossible and would indicate severe measurement error.', ar: 'مضاعفة حرارة مستحيلة فيزيولوجياً وتشير خطأ قياس شديداً بأداة قياس منزلية.' },
      { en: 'Correct — progesterone raises basal body temperature slightly after ovulation has occurred.', ar: 'صحيح — بروجسترون يرفع حرارة جسم أساسية قليلاً بعد حدوث إباضة ناضجة كاملة.' },
    ],
  },
  'q-L10-002-07': {
    vignette: { en: 'Pituitary hormone recruits ovarian follicles early in the menstrual cycle.', ar: 'هرمون نخامي يجند جريبات مبيض مبكراً بدورة شهرية منتظمة طبيعية صحية.' },
    optionRationales: [
      { en: 'Correct — FSH stimulates follicle growth and oestrogen production in early cycle.', ar: 'صحيح — هرمون منبه جريب يحفز نمو جريب وإنتاج إستروجين بدورة مبكرة طبيعية.' },
      { en: 'Uterine contraction is driven by oxytocin and prostaglandins, not FSH.', ar: 'انقباض رحم يقاد أوكسيتوسين وبروستاغلاندينات لا هرمون منبه جريب نخامي أمامي أبداً.' },
      { en: 'Lactation depends on prolactin and oxytocin, not follicle stimulating hormone.', ar: 'رضاعة تعتمد برولاكتين وأوكسيتوسين لا هرمون منبه جريب مبيضي نخامي أمامي.' },
      { en: 'Ovulation directly follows LH surge, while FSH prepares the follicle.', ar: 'إباضة تتبع ذروة ملوتن مباشرة بينما منبه جريب يحضر جريباً ناضجاً قبلها.' },
    ],
  },
  'q-L10-002-08': {
    vignette: { en: 'Hypothalamic signalling controls pituitary release of cycle-regulating hormones rhythmically daily.', ar: 'إشارة وطائية تضبط إطلاق نخامي هرمونات منظمة دورة إيقاعياً يومياً بانتظام دقيق.' },
    optionRationales: [
      { en: 'FSH is released by anterior pituitary, not hypothalamus itself directly.', ar: 'هرمون منبه جريب يطلق نخامية أمامية لا وطاء نفسه مباشرة أبداً إطلاقاً.' },
      { en: 'Correct — GnRH from hypothalamus controls pituitary FSH and LH release pulsatilely.', ar: 'صحيح — هرمون مطلق موجهة غدد وطائي يضبط إطلاق نخامي منبه وملوتن نبضياً.' },
      { en: 'LH also comes from anterior pituitary under hypothalamic GnRH control.', ar: 'هرمون ملوتن أيضاً يأتي نخامية أمامية تحت ضبط وطائي مطلق موجهة غدد.' },
      { en: 'Oestrogen is ovarian steroid feedback hormone, not hypothalamic releasing factor.', ar: 'إستروجين هرمون ستيرويدي مبيضي تغذية راجعة لا عامل إطلاق وطائي عصبي هرموني.' },
    ],
  },
  'q-L10-002-09': {
    vignette: { en: 'Endometrium rebuilds thickening after menstrual shedding ends each cycle month.', ar: 'بطانة رحم تعيد بناء سماكة بعد انتهاء انسلاخ حيضي كل شهر دورة.' },
    optionRationales: [
      { en: 'Progesterone dominates secretory phase after ovulation, stabilising rather than proliferating endometrium.', ar: 'بروجسترون يهيمن مرحلة إفرازية بعد إباضة مثبتاً بدل تكثير بطانة رحم مبكرة.' },
      { en: 'Prolactin supports lactation and suppresses cycles when chronically elevated pathologically.', ar: 'برولاكتين يدعم رضاعة ويكبت دورات عندما مرتفع مزمناً بشكل مرضي غير طبيعي.' },
      { en: 'Correct — oestrogen drives proliferative phase rebuilding endometrial functional layer after menstruation.', ar: 'صحيح — إستروجين يقود مرحلة تكاثرية معيداً بناء طبقة بطانة وظيفية بعد حيض.' },
      { en: 'Oxytocin contracts myometrium in labour, not endometrial proliferation during follicular phase.', ar: 'أوكسيتوسين يقبض عضلة رحم مخاضاً لا تكاثر بطانة أثناء مرحلة جريبية مبكرة.' },
    ],
  },
  'q-L10-002-10': {
    vignette: { en: 'Cycles lengthening to forty-five days prompt assessment for underlying causes.', ar: 'دورات تطول خمسة وأربعين يوماً تستدعي تقييماً أسباباً كامنة محتملة متعددة هرمونية.' },
    optionRationales: [
      { en: 'Calling it normal misses thyroid, prolactin, PCOS and pregnancy possibilities.', ar: 'وصفه طبيعياً يفوت احتمالات درقية وبرولاكتين وتكيس مبايض وحمل محتمل قائم حالياً.' },
      { en: 'Ignoring oligomenorrhoea delays diagnosis and endometrial protection when bleeding is infrequent.', ar: 'تجاهل قلة حيض يؤخر تشخيصاً وحماية بطانة عندما نزيف غير متكرر طويلاً.' },
      { en: 'Pregnancy test alone misses endocrine causes if result is negative.', ar: 'فحص حمل وحده يفوت أسباباً صماء إذا نتيجة سلبية لدى امرأة شابة.' },
      { en: 'Correct — assess causes of oligomenorrhoea including pregnancy, thyroid, prolactin and PCOS.', ar: 'صحيح — قيّم أسباب قلة حيض شاملة حملاً ودرقية وبرولاكتين وتكيس مبايض محتملاً.' },
    ],
  },
  'q-L10-002-11': {
    vignette: { en: 'Temperature rise mid-cycle is interpreted during fertility awareness teaching session.', ar: 'ارتفاع حرارة منتصف دورة يفسر أثناء جلسة تعليم وعي خصوبة نسائية متخصصة.' },
    optionRationales: [
      { en: 'Correct — sustained temperature rise from progesterone suggests ovulation has already occurred.', ar: 'صحيح — ارتفاع حرارة مستمر بروجسترون يشير إباضة حدثت أصلاً قبل أيام قليلة.' },
      { en: 'Pregnancy needs hormone testing; temperature alone never confirms an embryo implanted.', ar: 'حمل يحتاج فحص هرمون وحرارة وحدها لا تؤكد جنيناً منغرساً أبداً إطلاقاً.' },
      { en: 'Infection fever is higher with illness symptoms, not subtle basal shift.', ar: 'حمى عدوى أعلى أعراض مرض لا تحول أساسي خفيف مستمر بعد إباضة.' },
      { en: 'Menopause means twelve months amenorrhoea, not one temperature rise charted.', ar: 'يأس يعني اثني عشر شهر انقطاع لا ارتفاع حرارة واحداً مخططاً منزلياً.' },
    ],
  },
  'q-L10-002-12': {
    vignette: { en: 'Factors altering menstrual cycles are reviewed during health education teaching.', ar: 'عوامل مغيرة دورات شهرية تُراجع أثناء تعليم صحي نسائي متخصص بالمدرسة أو عيادة.' },
    optionRationales: [
      { en: 'Severe stress suppresses hypothalamic signalling and can delay or stop ovulation.', ar: 'إجهاد شديد يكبت إشارة وطائية وقد يؤخر أو يوقف إباضة ناضجة طبيعية.' },
      { en: 'Correct — hair colour is genetic and unrelated to hormonal cycle regulation pathways.', ar: 'صحيح — لون شعر وراثي لا علاقة له بمسارات تنظيم دورة هرمونية داخلية.' },
      { en: 'Breastfeeding prolactin suppresses GnRH and often causes lactational amenorrhoea naturally postpartum.', ar: 'برولاكتين رضاعة يكبت مطلق موجهة ويسبب غالباً انقطاع رضاعة طبيعياً بعد ولادة.' },
      { en: 'Rapid weight loss reduces leptin signalling and suppresses hypothalamic cycle drive.', ar: 'فقدان وزن سريع يقلل إشارة لبتين ويكبت قيادة وطائية دورة شهرية منتظمة.' },
    ],
  },
  // quiz-NV-L10-003 — Common Menstrual Disorders: Dysmenorrhoea and Amenorrhoea
  'q-L10-003-01': {
    vignette: { en: 'Cramping pain starts with menstrual bleeding in a healthy teenager.', ar: 'ألم تشنجي يبدأ نزيفاً حيضياً لدى مراهقة صحية شابة كل شهر تقريباً.' },
    optionRationales: [
      { en: 'Infection causes pelvic inflammatory pain with discharge and fever usually.', ar: 'عدوى تسبب ألم التهاب حوضي بإفراز وحمى عادة لدى نساء نشطات.' },
      { en: 'Tumour pain is progressive and unrelated to menstrual cycle timing.', ar: 'ألم ورم متقدم لا علاقة له بتوقيت دورة شهرية منتظمة متكررة شهرياً.' },
      { en: 'Pregnancy stops periods; cramping with bleeding needs different urgent assessment.', ar: 'حمل يوقف حيضاً وتشنج بنزيف يحتاج تقييماً عاجلاً مختلفاً تماماً سريرياً دائماً.' },
      { en: 'Correct — prostaglandins drive strong uterine contractions causing primary dysmenorrhoea cramping pain.', ar: 'صحيح — بروستاغلاندينات تقود انقباضات رحم قوية مسببة ألم تشنج عسر حيض أولي.' },
    ],
  },
  'q-L10-003-02': {
    vignette: { en: 'Pain relief choices are discussed for recurrent menstrual cramping episodes.', ar: 'خيارات تخفيف ألم تُناقش نوبات تشنج حيضي متكررة مؤلمة كل شهر تقريباً.' },
    optionRationales: [
      { en: 'Correct — NSAID blocks prostaglandin synthesis, first-line for primary dysmenorrhoea pain relief.', ar: 'صحيح — مضاد التهاب غير ستيرويدي يسد تخليق بروستاغلاندين خطاً أول تخفيف عسر حيض.' },
      { en: 'Antibiotic treats bacterial infection, absent in primary prostaglandin-driven menstrual cramps.', ar: 'مضاد حيوي يعالج عدوى بكتيرية غائبة بتشنجات حيض أولية بروستاغلاندينية مؤلمة متكررة.' },
      { en: 'Antifungal treats candida thrush, not uterine contraction pain during periods.', ar: 'مضاد فطري يعالج قلاع مبيضات لا ألم انقباض رحم أثناء حيض شهري.' },
      { en: 'Steroid cream acts on skin inflammation, never menstrual uterine cramping.', ar: 'كريم ستيرويد يعمل التهاب جلد لا تشنج رحم حيضي أبداً إطلاقاً بأي حال.' },
    ],
  },
  'q-L10-003-03': {
    vignette: { en: 'Previously regular periods stop and duration defines secondary amenorrhoea diagnosis.', ar: 'حيض منتظم سابقاً يتوقف ومدة تعرّف تشخيص انقطاع حيض ثانوي سريرياً بدقة.' },
    optionRationales: [
      { en: 'One day late is normal cycle variation, not secondary amenorrhoea.', ar: 'يوم تأخير واحد تغير دورة طبيعي لا انقطاع حيض ثانوي مشخص سريرياً.' },
      { en: 'Correct — three months absence in previously regular cycles defines secondary amenorrhoea.', ar: 'صحيح — غياب ثلاثة أشهر بدورات منتظمة سابقاً يعرّف انقطاع حيض ثانوياً سريرياً.' },
      { en: 'One week delay commonly follows stress, travel or illness transiently.', ar: 'تأخير أسبوع يتبع غالباً إجهاداً أو سفراً أو مرضاً عابراً مؤقتاً بسيطاً.' },
      { en: 'Ten years absence is menopause territory, far beyond diagnostic threshold needed.', ar: 'غياب عشر سنوات مجال يأس بعيد جداً عتبة تشخيصية لازمة مبكرة للتدخل.' },
    ],
  },
  'q-L10-003-04': {
    vignette: { en: 'Missed period assessment begins with the commonest cause excluded first.', ar: 'تقييم حيض فائت يبدأ استبعاد سبب أشيع أولاً قبل تحقيقات أخرى مكلفة.' },
    optionRationales: [
      { en: 'Chest X-ray images lungs and cannot explain absent menstrual bleeding.', ar: 'أشعة صدر تصور رئتين ولا تفسر غياب نزيف حيضي شهري منتظم أبداً.' },
      { en: 'ECG traces cardiac rhythm, unrelated to amenorrhoea causes in women.', ar: 'تخطيط قلب يرسم نظم قلب لا علاقة له بأسباب انقطاع حيض نساء.' },
      { en: 'Correct — pregnancy test first because pregnancy is commonest cause of amenorrhoea.', ar: 'صحيح — فحص حمل أولاً لأن حملاً أشيع سبب انقطاع حيض لدى نساء.' },
      { en: 'Spirometry measures airflow obstruction, not reproductive hormone or pregnancy status.', ar: 'قياس تنفس يقيس انسداد مجرى هواء لا هرمون تناسلي أو حالة حمل.' },
    ],
  },
  'q-L10-003-05': {
    vignette: { en: 'Progressive pelvic pain with deep dyspareunia raises concern for endometriosis.', ar: 'ألم حوضي متقدم بعسر جماع عميق يثير قلق انتباذ بطانة رحم مهاجرة.' },
    optionRationales: [
      { en: 'Pain only first day fits primary dysmenorrhoea prostaglandin cramps pattern.', ar: 'ألم يوم أول فقط يناسب نمط تشنجات بروستاغلاندين عسر حيض أولي كلاسيكي.' },
      { en: 'Pain since teens without progression suggests primary rather than secondary cause.', ar: 'ألم منذ مراهقة دون تقدم يشير سبباً أولياً بدل ثانوي متطور تدريجياً خطير.' },
      { en: 'NSAID relief supports primary dysmenorrhoea, not progressive deep dyspareunia red flags.', ar: 'تخفيف مضاد التهاب يدعم عسراً أولياً لا علامات عسر جماع عميق متقدم.' },
      { en: 'Correct — progressive pain with deep dyspareunia is classic endometriosis red flag pattern.', ar: 'صحيح — ألم متقدم بعسر جماع عميق نمط علامة حمراء كلاسيكي انتباذ بطانة.' },
    ],
  },
  'q-L10-003-06': {
    vignette: { en: 'Galactorrhoea with amenorrhoea points toward a pituitary hormone secreting tumour.', ar: 'ثر لبن بانقطاع حيض يشير ورم نخامي مفرز هرموناً مرضياً محدداً معروفاً سريرياً.' },
    optionRationales: [
      { en: 'Correct — prolactinoma hypersecretes prolactin, suppressing GnRH and causing amenorrhoea with galactorrhoea.', ar: 'صحيح — ورم برولاكتيني يفرط إفراز برولاكتين كابتاً مطلق موجهة مسبباً انقطاعاً وثر لبن.' },
      { en: 'Menopause lowers oestrogen with high gonadotropins, not prolactin tumour secretion.', ar: 'يأس يخفض إستروجين بموجهات غدد مرتفعة لا إفراز ورم برولاكتين نخامي مرضي.' },
      { en: 'Negative pregnancy test is a result, never a cause itself.', ar: 'فحص حمل سلبي نتيجة لا سبب نفسه انقطاع حيض لدى امرأة أبداً.' },
      { en: 'Exercise suppresses hypothalamus through energy deficit, not prolactin secreting adenoma.', ar: 'تمرين يكبت وطاء عبر عجز طاقة لا ورم غدي مفرز برولاكتين نخامي.' },
    ],
  },
  'q-L10-003-07': {
    vignette: { en: 'An endurance athlete loses periods during intense training and dieting.', ar: 'رياضية تحمل تفقد حيضاً أثناء تدريب مكثف وحمية قاسية طويلة الأمد جداً.' },
    optionRationales: [
      { en: 'Fibroids cause heavy bleeding usually, not exercise-related absent menstrual periods.', ar: 'أورام ليفية تسبب نزيفاً غزيراً عادة لا غياب حيض مرتبط تمرين مكثف.' },
      { en: 'Correct — excessive exercise with low energy availability suppresses hypothalamic GnRH release.', ar: 'صحيح — تمرين مفرط بتوفر طاقة منخفض يكبت إطلاق مطلق موجهة وطائي هرموني.' },
      { en: 'Ovarian cyst may disturb cycles but not this energy-deficit mechanism.', ar: 'كيس مبيض قد يضطرب دورات لكن لا آلية عجز طاقة هذه تحديداً.' },
      { en: 'Infection causes discharge and pain, not athletic hypothalamic amenorrhoea pattern recognised.', ar: 'عدوى تسبب إفرازاً وألماً لا نمط انقطاع وطائي رياضي معروف سريرياً متخصصاً.' },
    ],
  },
  'q-L10-003-08': {
    vignette: { en: 'Gastrointestinal upset accompanies severe menstrual cramps in many young women.', ar: 'اضطراب معدي معوي يرافق تشنجات حيضية شديدة نساء شابات كثيرات كل شهر.' },
    optionRationales: [
      { en: 'Jaundice signals liver or haemolysis disease, not ordinary dysmenorrhoea accompaniment.', ar: 'يرقان يشير مرض كبد أو انحلال دم لا مرافقة عسر حيض عادية.' },
      { en: 'Chest pain needs cardiac assessment and is not dysmenorrhoea symptom.', ar: 'ألم صدر يحتاج تقييم قلب وليس عرض عسر حيض شهري معتاد أبداً.' },
      { en: 'Correct — systemic prostaglandins stimulate gut smooth muscle causing nausea and diarrhoea.', ar: 'صحيح — بروستاغلاندينات جهازية تحفز عضلة أمعاء ملساء مسببة غثياناً وإسهالاً مصاحباً حيضاً.' },
      { en: 'Haematuria points urinary tract disease, unrelated to prostaglandin menstrual cramping effects.', ar: 'بيلة دموية تشير مرض مسالك بولية لا علاقة له بآثار تشنج بروستاغلاندين حيضي.' },
    ],
  },
  'q-L10-003-09': {
    vignette: { en: 'Absent periods with absent pubertal development need prompt endocrine assessment.', ar: 'غياب حيض بغياب تطور بلوغي يحتاج تقييم صماء سريعاً متخصصاً دقيقاً شاملاً مبكراً.' },
    optionRationales: [
      { en: 'Periods at twelve show normal puberty progressing within expected age range.', ar: 'حيض باثني عشر يظهر بلوغاً طبيعياً يتقدم داخل مجال عمر متوقع صحي.' },
      { en: 'Mild cramps imply periods occur, contradicting primary amenorrhoea concern entirely here.', ar: 'تشنجات خفيفة تعني حيضاً يحدث مناقضة قلق انقطاع أولي كلياً هنا تماماً.' },
      { en: 'Irregular cycles at sixteen often reflect maturing axis, less urgent alone.', ar: 'دورات غير منتظمة بستة عشر تعكس غالباً محوراً ينضج أقل عجلة وحدها سريرياً.' },
      { en: 'Correct — no breast development by thirteen warrants prompt endocrine evaluation for delayed puberty.', ar: 'صحيح — غياب تطور ثدي بثلاثة عشر يستدعي تقييم صماء سريعاً بلوغاً متأخراً محتملاً.' },
    ],
  },
  'q-L10-003-10': {
    vignette: { en: 'Eight months without periods threatens an athlete\'s long-term bone health.', ar: 'ثمانية أشهر دون حيض تهدد صحة عظم رياضية طويلة أمد بشكل خطير تراكمي.' },
    optionRationales: [
      { en: 'Correct — low oestrogen from hypothalamic amenorrhoea rapidly reduces bone mineral density.', ar: 'صحيح — إستروجين منخفض انقطاع وطائي يقلل كثافة معدن عظم بسرعة كبيرة تراكمياً.' },
      { en: 'Fever suggests infection, absent in exercise-related hypothalamic amenorrhoea presentation described here.', ar: 'حمى تشير عدوى غائبة بعرض انقطاع وطائي مرتبط تمرين موصوف هنا سريرياً.' },
      { en: 'Infection would show discharge, pain or fever rather than amenorrhoea alone.', ar: 'عدوى تظهر إفرازاً أو ألماً أو حمى بدل انقطاع حيض وحده فقط.' },
      { en: 'Constipation may accompany low energy intake but bone loss dominates concern.', ar: 'إمساك قد يرافق مدخول طاقة منخفضاً لكن فقدان عظم يهيمن قلقاً طبياً رئيسياً.' },
    ],
  },
  'q-L10-003-11': {
    vignette: { en: 'Severe progressive pain with heavy periods needs specialist gynaecological assessment.', ar: 'ألم متقدم شديد بحيض غزير يحتاج تقييماً نسائياً متخصصاً دقيقاً شاملاً مبكراً مناسباً.' },
    optionRationales: [
      { en: 'Reassurance alone misses endometriosis, fibroids or adenomyosis causing progressive symptoms worsening.', ar: 'طمأنة وحدها تفوت انتباذاً أو أوراماً ليفية أو عضالاً غدياً مسبباً أعراضاً متقدمة.' },
      { en: 'Correct — refer for gynaecological assessment and imaging to identify secondary causes.', ar: 'صحيح — أحل تقييماً نسائياً وتصويراً لتحديد أسباب ثانوية كامنة وراء أعراض متقدمة.' },
      { en: 'Indefinite NSAIDs mask progression while underlying pelvic disease advances untreated silently.', ar: 'مضادات التهاب غير محددة تخفي تقدماً بينما مرض حوضي كامن يتقدم غير معالج.' },
      { en: 'Ignoring heavy bleeding risks iron deficiency anaemia and missed pelvic pathology.', ar: 'تجاهل نزيف غزير يخاطر فقر دم نقص حديد ومرض حوضي فائت مشخصاً.' },
    ],
  },
  'q-L10-003-12': {
    vignette: { en: 'NSAID timing advice improves menstrual pain control when started early.', ar: 'نصيحة توقيت مضاد التهاب تحسن ضبط ألم حيضي عند بدء مبكر مناسب.' },
    optionRationales: [
      { en: 'Starting after pain peaks lets prostaglandin surge establish severe uterine cramping.', ar: 'بدء بعد ذروة ألم يتيح ذروة بروستاغلاندين تثبت تشنج رحم شديداً مؤلماً جداً.' },
      { en: 'Once monthly dosing cannot cover days of prostaglandin driven cramping pain.', ar: 'جرعة مرة شهرياً لا تغطي أيام ألم تشنج مقاد بروستاغلاندين حيضي متكرر مؤلم.' },
      { en: 'Correct — start at first sign of bleeding to block prostaglandin surge early.', ar: 'صحيح — ابدأ أول علامة نزيف لسد ذروة بروستاغلاندين مبكراً قبل تشنج شديد.' },
      { en: 'Alcohol irritates stomach and raises NSAID gastrointestinal bleeding risk considerably together.', ar: 'كحول يهيج معدة ويرفع خطر نزيف معدي معوي مضاد التهاب كثيراً معاً.' },
    ],
  },
  // quiz-NV-L10-004 — Polycystic Ovary Syndrome: Assessment and Nursing Care
  'q-L10-004-01': {
    vignette: { en: 'Irregular periods with excess hair growth suggest androgen excess disorder.', ar: 'حيض غير منتظم بنمو شعر زائد يشير اضطراب زيادة أندروجين هرموني نسائي معروف.' },
    optionRationales: [
      { en: 'Correct — irregular periods and hirsutism typify PCOS from hyperandrogenism and anovulation.', ar: 'صحيح — حيض غير منتظم وشعرانية يميزان تكيس مبايض فرط أندروجين وانعدام إباضة متكرر.' },
      { en: 'Regular ovulation contradicts the ovulatory dysfunction defining many PCOS presentations clinically.', ar: 'إباضة منتظمة تناقض خلل إباضة معرفاً عروض تكيس كثيرة سريرياً لدى نساء مصابات.' },
      { en: 'Weight loss is treatment goal; PCOS more often associates weight gain.', ar: 'فقدان وزن هدف علاج وتكيس غالباً يرتبط زيادة وزن جسم تدريجية مزمنة.' },
      { en: 'Low androgens opposite hyperandrogenism causing hirsutism, acne and irregular cycles together.', ar: 'أندروجينات منخفضة عكس فرط أندروجين مسبب شعرانية وحب شباب ودورات غير منتظمة.' },
    ],
  },
  'q-L10-004-02': {
    vignette: { en: 'Diagnostic criteria combine ovulation, androgen and ovarian morphology features together.', ar: 'معايير تشخيصية تجمع إباضة وأندروجين وسمات شكل مبيض معاً بتقييم سريري شامل دقيق.' },
    optionRationales: [
      { en: 'All five features exceed Rotterdam framework which lists only three domains.', ar: 'سمات خمس كلها تتجاوز إطار روتردام يدرج ثلاثة مجالات فقط تشخيصياً معروفاً عالمياً.' },
      { en: 'Correct — Rotterdam requires two of three: hyperandrogenism, ovulatory dysfunction, polycystic morphology.', ar: 'صحيح — روتردام يتطلب اثنين ثلاثة فرط أندروجين وخلل إباضة وشكل متكيس مبيضي.' },
      { en: 'One feature alone insufficient because each occurs in other conditions too.', ar: 'سمة واحدة وحدها غير كافية لأن كلاً تحدث حالات أخرى أيضاً سريرياً متشابهة.' },
      { en: 'No features obviously cannot diagnose a syndrome defined by those features.', ar: 'غياب سمات بوضوح لا يشخص متلازمة معرفة بتلك سمات سريرية هرمونية معروفة.' },
    ],
  },
  'q-L10-004-03': {
    vignette: { en: 'Insulin resistance drives ovarian androgen production in many PCOS patients.', ar: 'مقاومة إنسولين تقود إنتاج أندروجين مبيضي مرضى تكيس كثيرين بشكل مزمن تدريجياً متراكماً.' },
    optionRationales: [
      { en: 'Thyroxine excess causes weight loss and tremor, not PCOS hyperinsulinaemia mechanism.', ar: 'زيادة ثيروكسين تسبب فقدان وزن ورعاشاً لا آلية فرط إنسولين تكيس مبايض هرمونية.' },
      { en: 'Cortisol excess mimics some features but is not core PCOS hormone.', ar: 'زيادة كورتيزول تحاكي سمات بعضاً لكن ليست هرمون تكيس أساسياً معرفاً للمتلازمة.' },
      { en: 'Correct — insulin is raised through resistance, stimulating ovarian androgen production further upwards.', ar: 'صحيح — إنسولين مرتفع مقاومة محفزاً إنتاج أندروجين مبيضي أكثر صعوداً تدريجياً مزمناً ضاراً.' },
      { en: 'Aldosterone regulates salt and pressure, unrelated to PCOS insulin resistance pathway.', ar: 'ألدوستيرون ينظم ملحاً وضغطاً لا علاقة له بمسار مقاومة إنسولين تكيس مبايض.' },
    ],
  },
  'q-L10-004-04': {
    vignette: { en: 'Lifestyle advice forms foundation before medicines for PCOS long-term management.', ar: 'نصيحة نمط حياة تشكل أساساً قبل أدوية تدبير تكيس طويل أمد صحياً مستداماً.' },
    optionRationales: [
      { en: 'Bed rest worsens insulin resistance, weight and cardiovascular risk in PCOS.', ar: 'راحة سرير تفاقم مقاومة إنسولين ووزناً وخطر قلب وعائي بتكيس مبايض مزمن.' },
      { en: 'Fasting extremes are unsustainable and may worsen disordered eating risks considerably.', ar: 'صيام متطرف غير مستدام وقد يفاقم مخاطر أكل مضطرب كثيراً لدى شابات مصابات.' },
      { en: 'High sugar diet drives insulin spikes and weight gain opposing treatment goals.', ar: 'حمية سكر مرتفع تقود ذروات إنسولين وزيادة وزن معارضة أهداف علاج أساسية.' },
      { en: 'Correct — weight loss and exercise improve insulin sensitivity and can restore ovulation.', ar: 'صحيح — فقدان وزن وتمرين يحسنان حساسية إنسولين وقد يعيدان إباضة طبيعية منتظمة تدريجياً.' },
    ],
  },
  'q-L10-004-05': {
    vignette: { en: 'Metformin is discussed for metabolic features rather than hair growth.', ar: 'ميتفورمين يناقش سمات أيضية بدل نمو شعر زائد لدى مريضة تكيس مبايض.' },
    optionRationales: [
      { en: 'Correct — metformin improves insulin sensitivity, lowering insulin and often restoring cycles.', ar: 'صحيح — ميتفورمين يحسن حساسية إنسولين خافضاً إنسولين ومعيداً دورات غالباً بانتظام أفضل تدريجياً.' },
      { en: 'Hirsutism improves slowly with antiandrogens or hair removal, not metformin primarily.', ar: 'شعرانية تتحسن ببطء مضادات أندروجين أو إزالة شعر لا ميتفورمين أساساً علاجياً رئيسياً.' },
      { en: 'Blood pressure benefit is indirect through weight and metabolic improvement only.', ar: 'فائدة ضغط دم غير مباشرة عبر وزن وتحسن أيضي فقط لدى مريضات تكيس.' },
      { en: 'Bone density is not metformin\'s target in PCOS management planning discussions.', ar: 'كثافة عظم ليست هدف ميتفورمين مناقشات تخطيط تدبير تكيس مبايض نسائي متخصص عادة.' },
    ],
  },
  'q-L10-004-06': {
    vignette: { en: 'Ovulation induction is planned for a woman with PCOS infertility.', ar: 'تحفيز إباضة يخطط امرأة عقم تكيس مبايض ترغب حملاً قريباً طبيعياً آمناً.' },
    optionRationales: [
      { en: 'Metformin alone is not first-line ovulation induction for PCOS infertility treatment.', ar: 'ميتفورمين وحده ليس خطاً أول تحفيز إباضة علاج عقم تكيس مبايض نسائي متخصص.' },
      { en: 'Correct — letrozole is recommended first-line ovulation induction in PCOS infertility care.', ar: 'صحيح — ليتروزول موصى خطاً أول تحفيز إباضة رعاية عقم تكيس مبايض نسائية متخصصة.' },
      { en: 'Spironolactone treats hirsutism but must avoid pregnancy due antiandrogen fetal effects.', ar: 'سبيرونولاكتون يعالج شعرانية لكن يجب تجنب حمل آثار مضاد أندروجين جنينية محتملة.' },
      { en: 'Paracetamol relieves pain without inducing ovulation in anovulatory PCOS patients.', ar: 'باراسيتامول يخفف ألماً دون تحفيز إباضة مرضى تكيس منعدمات إباضة مزمنة متكررة دورياً.' },
    ],
  },
  'q-L10-004-07': {
    vignette: { en: 'Months without bleeding leave endometrium exposed to unopposed oestrogen stimulation.', ar: 'أشهر دون نزيف تترك بطانة رحم معرضة تحفيز إستروجين غير معارض بروجسترون طبيعياً.' },
    optionRationales: [
      { en: 'Cervical cancer relates HPV infection, not prolonged amenorrhoea oestrogen exposure mechanism.', ar: 'سرطان عنق يرتبط عدوى فيروس ورم حليمي لا آلية تعرض إستروجين انقطاع مطول.' },
      { en: 'Ovarian torsion is acute twisting pain, not chronic amenorrhoea consequence developing.', ar: 'التواء مبيض ألم لي حاد لا نتيجة انقطاع مزمنة تتطور تدريجياً صامتة خطيرة.' },
      { en: 'Correct — unopposed oestrogen thickens endometrium, raising hyperplasia and cancer risk over time.', ar: 'صحيح — إستروجين غير معارض يثخن بطانة رافعاً خطر فرط تنسج وسرطان عبر وقت.' },
      { en: 'Breast cyst is benign fluid lump unrelated to endometrial oestrogen exposure.', ar: 'كيس ثدي كتلة سائل حميدة لا علاقة لها بتعرض بطانة إستروجين مزمن مطول.' },
    ],
  },
  'q-L10-004-08': {
    vignette: { en: 'Skin and hair changes reflect excess androgen activity in PCOS.', ar: 'تغيرات جلد وشعر تعكس نشاط أندروجين زائداً بتكيس مبايض نسائي هرموني مزمن معروف.' },
    optionRationales: [
      { en: 'Pallor suggests anaemia, not androgen stimulation of hair follicles skin.', ar: 'شحوب يشير فقر دم لا تحفيز أندروجين بصيلات شعر وجلد دهني ملتهب.' },
      { en: 'Oedema reflects fluid retention causes, unrelated to hyperandrogenism skin manifestations typically.', ar: 'وذمة تعكس أسباب احتباس سائل لا علاقة لها بمظاهر جلد فرط أندروجين نموذجية.' },
      { en: 'Bradycardia points conduction or thyroid disease, not excess androgen activity signs.', ar: 'بطء قلب يشير مرض توصيل أو درقية لا علامات نشاط أندروجين زائد هرمونية.' },
      { en: 'Correct — hirsutism and acne reflect androgens stimulating hair follicles and sebaceous glands.', ar: 'صحيح — شعرانية وحب شباب يعكسان أندروجينات تحفز بصيلات شعر وغدداً دهنية جلدية نشطة.' },
    ],
  },
  'q-L10-004-09': {
    vignette: { en: 'Metabolic screening is arranged because insulin resistance predisposes to diabetes.', ar: 'فحص أيضي يرتب لأن مقاومة إنسولين تؤهب سكرياً مستقبلياً لدى مريضات تكيس مبايض.' },
    optionRationales: [
      { en: 'Correct — fasting glucose or HbA1c screens diabetes risk from insulin resistance.', ar: 'صحيح — غلوكوز صائم أو هيموغلوبين سكري يفحص خطر سكري مقاومة إنسولين مزمنة متراكمة.' },
      { en: 'Chest X-ray images lungs and cannot measure glucose metabolism status.', ar: 'أشعة صدر تصور رئتين ولا تقيس حالة أيض غلوكوز جسم أبداً إطلاقاً.' },
      { en: 'ECG records heart rhythm, not blood sugar or diabetes risk.', ar: 'تخطيط قلب يسجل نظم قلب لا سكر دم أو خطر سكري مستقبلي.' },
      { en: 'Spirometry tests airflow, unrelated to insulin resistance metabolic screening needs.', ar: 'قياس تنفس يختبر مجرى هواء لا علاقة له باحتياجات فحص أيضي مقاومة إنسولين.' },
    ],
  },
  'q-L10-004-10': {
    vignette: { en: 'Six months without bleeding requires endometrial protection discussion in PCOS.', ar: 'ستة أشهر دون نزيف تتطلب نقاش حماية بطانة رحم بتكيس مبايض نسائي مزمن.' },
    optionRationales: [
      { en: 'Reassuring harmless ignores unopposed oestrogen thickening endometrium toward hyperplasia risk silently.', ar: 'طمأنة غير ضار تتجاهل إستروجين غير معارض يثخن بطانة نحو خطر فرط تنسج.' },
      { en: 'Correct — ensure endometrial protection discussed because prolonged amenorrhoea raises hyperplasia risk.', ar: 'صحيح — اضمن نقاش حماية بطانة لأن انقطاعاً مطولاً يرفع خطر فرط تنسج رحمي.' },
      { en: 'Ignoring amenorrhoea lets endometrial pathology develop without progesterone opposition protection regularly.', ar: 'تجاهل انقطاع يتيح مرض بطانة يتطور دون حماية معارضة بروجسترون منتظمة دورية آمنة.' },
      { en: 'Weight gain worsens insulin resistance and ovulatory dysfunction in PCOS further.', ar: 'زيادة وزن تفاقم مقاومة إنسولين وخلل إباضة بتكيس مبايض أكثر تدريجياً مزمناً ضاراً.' },
    ],
  },
  'q-L10-004-11': {
    vignette: { en: 'Facial hair distress affects confidence and social life in PCOS.', ar: 'ضيق شعر وجه يؤثر ثقة وحياة اجتماعية بتكيس مبايض نسائي هرموني مزمن مؤلم نفسياً.' },
    optionRationales: [
      { en: 'Saying it does not matter dismisses real psychological burden she experiences.', ar: 'قول لا يهم يرفض عبئاً نفسياً حقيقياً تعيشه يومياً بثقة وحياة اجتماعية متأثرة.' },
      { en: 'Ignoring distress misses depression screening and treatment options discussion opportunities entirely.', ar: 'تجاهل ضيق يفوت فحص اكتئاب وفرص نقاش خيارات علاج متاحة مناسبة لها حالياً.' },
      { en: 'Correct — acknowledge distress and discuss treatment options for hirsutism and psychological support.', ar: 'صحيح — اعترف ضيقاً وناقش خيارات علاج شعرانية ودعماً نفسياً مناسباً لحالتها الفردية الخاصة.' },
      { en: 'Blaming her for weight or grooming deepens shame and disengagement care.', ar: 'لومها وزناً أو عناية يعمق خجلاً وانفصالاً رعاية طبية لازمة طويلة أمد مستقبلاً.' },
    ],
  },
  'q-L10-004-12': {
    vignette: { en: 'Long-term PCOS self-management understanding is checked by teach-back at clinic.', ar: 'فهم تدبير ذاتي تكيس طويل أمد يفحص إعادة شرح بعيادة نسائية متخصصة دورية.' },
    optionRationales: [
      { en: 'Stopping medicines when periods return risks relapse of metabolic and cycle problems.', ar: 'إيقاف أدوية عند عودة حيض يخاطر انتكاس مشكلات أيضية ودورة شهرية سابقة مجدداً تدريجياً.' },
      { en: 'Skipping screening misses diabetes and cardiovascular risk developing silently over years.', ar: 'تخطي فحص يفوت سكرياً وخطر قلب وعائي يتطور صامتاً عبر سنوات طويلة متراكمة.' },
      { en: 'Fasting weeks is unsafe, unsustainable and worsens disordered eating vulnerability considerably.', ar: 'صيام أسابيع غير آمن وغير مستدام ويفاقم قابلية أكل مضطرب كثيراً لدى شابات مصابات.' },
      { en: 'Correct — gradual weight loss with continued follow-up shows sustainable PCOS self-management understanding.', ar: 'صحيح — فقدان وزن تدريجي بمتابعة مستمرة يظهر فهم تدبير ذاتي تكيس مستداماً صحيحاً عملياً.' },
    ],
  },
};
