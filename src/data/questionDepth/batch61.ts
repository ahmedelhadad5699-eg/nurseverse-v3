/**
 * Phase 61 question depth, batch 61 — quiz-NV-L18-020, quiz-NV-L18-021,
 * quiz-NV-L18-022, quiz-NV-L18-023, quiz-NV-L18-024 and quiz-NV-L18-025
 * (Integrated Reasoning).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH61_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L18-020 — Integrated Reasoning
  'q-L18-020-01': {
    vignette: { en: 'Central chest pressure arrives with sweating, nausea and pallor.', ar: 'ضغط صدر مركزي يصل مع تعرق وغثيان وشحوب.' },
    optionRationales: [
      { en: 'Musculoskeletal pain rarely causes sweating and nausea together.', ar: 'ألم عضلي هيكلي نادراً يسبب تعرقاً وغثياناً معاً.' },
      { en: 'Anxiety must never be assumed before excluding ischaemia.', ar: 'قلق لا يُفترض أبداً قبل استبعاد إقفار قلبي.' },
      { en: 'Correct — possible acute coronary syndrome needs immediate assessment and ECG.', ar: 'صحيح — متلازمة تاجية حادة محتملة تحتاج تقييماً فورياً وتخطيط قلب.' },
      { en: 'Reflux does not explain autonomic symptoms this strongly.', ar: 'ارتجاع لا يفسر أعراضاً ذاتية بهذه القوة.' },
    ],
  },
  'q-L18-020-02': {
    vignette: { en: 'An older adult falls, newly confused, without chest pain.', ar: 'بالغ مسن يسقط مرتبكاً جديداً دون ألم صدر.' },
    optionRationales: [
      { en: 'Classic crushing pain is obvious and less easily missed.', ar: 'ألم ساحق كلاسيكي واضح وأقل سهولة فقدان.' },
      { en: 'Correct — confusion, syncope or falls may be the infarction presentation.', ar: 'صحيح — ارتباك أو إغماء أو سقوط قد يكون عرض احتشاء.' },
      { en: 'Obvious sweating with pallor usually triggers cardiac assessment.', ar: 'تعرق واضح مع شحوب يحفز عادة تقييم قلب.' },
      { en: 'Severe central pain with vomiting is rarely overlooked.', ar: 'ألم مركزي شديد مع قيء نادراً يُغفل.' },
    ],
  },
  'q-L18-020-03': {
    vignette: { en: 'Suspected coronary syndrome arrives at the emergency department door.', ar: 'متلازمة تاجية مشتبهة تصل باب قسم طوارئ.' },
    optionRationales: [
      { en: 'Hours of delay lose myocardium and reperfusion opportunities.', ar: 'ساعات تأخير تفقد عضلة قلب وفرص إعادة تروية.' },
      { en: 'An hour still delays ST-elevation recognition unacceptably here.', ar: 'ساعة ما زالت تؤخر تعرف ارتفاع مقطع بلا قبول.' },
      { en: 'Correct — immediate ECG within minutes triggers reperfusion without delay.', ar: 'صحيح — تخطيط فوري خلال دقائق يحفز إعادة تروية دون تأخير.' },
      { en: 'Waiting troponin delays ECG diagnosis of ST elevation.', ar: 'انتظار تروبونين يؤخر تشخيص تخطيط ارتفاع مقطع.' },
    ],
  },
  'q-L18-020-04': {
    vignette: { en: 'A chest-pain patient recently used a phosphodiesterase inhibitor medicine.', ar: 'مريض ألم صدر استخدم مؤخراً دواء مثبط فوسفوديستيراز.' },
    optionRationales: [
      { en: 'Correct — recent inhibitor use or severe aortic stenosis makes nitrates dangerous.', ar: 'صحيح — استخدام مثبط حديث أو تضيق أبهر شديد يجعل نترات خطيرة.' },
      { en: 'Pain duration alone does not contraindicate nitrate therapy.', ar: 'مدة ألم وحدها لا تمنع علاج نترات.' },
      { en: 'Older age alone never prohibits carefully monitored nitrates.', ar: 'عمر أكبر وحده لا يمنع نترات مراقبة بعناية.' },
      { en: 'Hypertension history often coexists with safe nitrate use.', ar: 'تاريخ ضغط مرتفع يتعايش غالباً استخدام نترات آمن.' },
    ],
  },
  'q-L18-020-05': {
    vignette: { en: 'Tearing pain shoots to the back; arm pressures differ markedly.', ar: 'ألم ممزق ينطلق ظهراً؛ ضغطا ذراع يختلفان ملحوظاً.' },
    optionRationales: [
      { en: 'Correct — tearing back pain with unequal arm pressures suggests aortic dissection.', ar: 'صحيح — ألم ظهر ممزق وضغطا ذراع غير متساويين يوحيان تسلخ أبهر.' },
      { en: 'Muscle strain never causes inter-arm pressure differences.', ar: 'شد عضلي لا يسبب أبداً فروق ضغط بين ذراعين.' },
      { en: 'Pericarditis pain is positional, not tearing to back.', ar: 'ألم التهاب تامور وضعي، لا ممزق للظهر.' },
      { en: 'Pneumonia causes fever and pleuritic pain, not pressure gaps.', ar: 'التهاب رئة يسبب حمى وألماً جنبياً، لا فجوات ضغط.' },
    ],
  },
  'q-L18-020-06': {
    vignette: { en: 'Days after surgery, pleuritic pain and tachycardia appear suddenly.', ar: 'أيام بعد جراحة، ألم جنبي وتسارع قلب يظهران فجأة.' },
    optionRationales: [
      { en: 'Reflux does not cause postoperative tachycardia and breathlessness.', ar: 'ارتجاع لا يسبب تسارع قلب وضيق نفس بعد جراحة.' },
      { en: 'Correct — postoperative immobility plus this triad suggests pulmonary embolism.', ar: 'صحيح — سكون بعد جراحة مع ثلاثي هذا يوحي انصماماً رئوياً.' },
      { en: 'Costochondritis pain is reproducible and lacks breathlessness usually.', ar: 'ألم غضروف ضلعي قابل إعادة ويفتقد ضيق نفس عادة.' },
      { en: 'Anxiety must follow exclusion of embolism postoperatively first.', ar: 'قلق يجب يتبع استبعاد انصمام بعد جراحة أولاً.' },
    ],
  },
  'q-L18-020-07': {
    vignette: { en: 'A schoolchild reports chest pain after playground exertion yesterday.', ar: 'طفل مدرسة يبلغ ألم صدر بعد جهد ملعب أمس.' },
    optionRationales: [
      { en: 'Coronary artery disease is rare in childhood presentations.', ar: 'مرض شريان تاجي نادر في عروض طفولة.' },
      { en: 'Congenital heart disease explains only a minority here.', ar: 'مرض قلب خلقي يفسر أقلية فقط هنا.' },
      { en: 'Aortic dissection is exceptionally uncommon in children generally.', ar: 'تسلخ أبهر غير شائع استثنائياً عند أطفال عموماً.' },
      { en: 'Correct — musculoskeletal and respiratory causes dominate childhood chest pain.', ar: 'صحيح — أسباب عضلية هيكلية وتنفسية تهيمن ألم صدر طفولة.' },
    ],
  },
  'q-L18-020-08': {
    vignette: { en: 'A pregnant patient develops sudden breathlessness and one swollen leg.', ar: 'مريضة حامل تطور ضيق نفس مفاجئاً وساقاً منتفخة واحدة.' },
    optionRationales: [
      { en: 'Meal-related heartburn is common and lacks cardiorespiratory signs.', ar: 'حرقة مرتبطة وجبات شائعة وتفتقد علامات قلب تنفس.' },
      { en: 'Correct — pregnancy is prothrombotic; this cluster demands urgent embolism investigation.', ar: 'صحيح — حمل مهيئ خثار؛ عنقود هذا يطلب تحقيق انصمام عاجل.' },
      { en: 'Term back pain lacks pleuritic pain and tachycardia.', ar: 'ألم ظهر نهاية حمل يفتقد ألماً جنبياً وتسارع قلب.' },
      { en: 'Early nausea is physiological without breathlessness or swelling.', ar: 'غثيان مبكر فسيولوجي دون ضيق نفس أو انتفاخ.' },
    ],
  },
  'q-L18-020-09': {
    vignette: { en: 'Trachea deviates away from a silent, painful chest side.', ar: 'قصبة تنحرف بعيداً عن جانب صدر صامت مؤلم.' },
    optionRationales: [
      { en: 'Pneumonia does not push trachea away from affected side.', ar: 'التهاب رئة لا يدفع قصبة بعيداً جانب مصاب.' },
      { en: 'Pericarditis causes positional pain without tracheal deviation signs.', ar: 'التهاب تامور يسبب ألماً وضعياً دون علامات انحراف قصبة.' },
      { en: 'Embolism rarely abolishes breath sounds with tracheal shift.', ar: 'انصمام نادراً يلغي أصوات تنفس مع إزاحة قصبة.' },
      { en: 'Correct — reduced breath sounds with tracheal deviation indicates tension pneumothorax.', ar: 'صحيح — أصوات تنفس منخفضة وانحراف قصبة تدل استرواح صدر توتري.' },
    ],
  },
  'q-L18-020-10': {
    vignette: { en: 'Chest pain follows cocaine use in a young adult.', ar: 'ألم صدر يتبع استخدام كوكايين عند بالغ شاب.' },
    optionRationales: [
      { en: 'Correct — cocaine causes coronary spasm and thrombosis despite normal arteries.', ar: 'صحيح — كوكايين يسبب تشنجاً تاجياً وخثاراً رغم شرايين طبيعية.' },
      { en: 'Drug-related pain can still be myocardial infarction itself.', ar: 'ألم مرتبط مخدر قد يكون احتشاء عضلة نفسه.' },
      { en: 'Anxiety assessment follows excluding stimulant-induced ischaemia first always.', ar: 'تقييم قلق يتبع استبعاد إقفار محفز منشط أولاً دائماً.' },
      { en: 'Muscle strain cannot be assumed with stimulant exposure.', ar: 'شد عضلي لا يُفترض مع تعرض منشطات.' },
    ],
  },
  'q-L18-020-11': {
    vignette: { en: 'Ischaemic chest pain continues while medical review is awaited.', ar: 'ألم صدر إقفاري يستمر بينما مراجعة طبية منتظرة.' },
    optionRationales: [
      { en: 'Correct — upright or semi-recumbent rest with monitoring reduces myocardial demand.', ar: 'صحيح — راحة منتصبة أو شبه مستلقية بمراقبة تقلل طلب عضلة قلب.' },
      { en: 'Flat positioning worsens breathlessness and cardiac workload sometimes.', ar: 'وضع مسطح يزيد ضيق نفس وحمل قلب أحياناً.' },
      { en: 'Walking increases myocardial oxygen demand during ischaemia dangerously.', ar: 'مشي يزيد طلب أكسجين عضلة أثناء إقفار بخطر.' },
      { en: 'Prone positioning impedes monitoring, breathing and emergency access.', ar: 'وضع منبطح يعيق مراقبة وتنفساً ووصول طوارئ.' },
    ],
  },
  'q-L18-020-12': {
    vignette: { en: 'Agitation and breathlessness follow a nitrate dose given recently.', ar: 'هياج وضيق نفس يتبعان جرعة نترات أعطيت مؤخراً.' },
    optionRationales: [
      { en: 'Another dose deepens suspected nitrate-induced hypotension further dangerously.', ar: 'جرعة أخرى تعمق انخفاض ضغط محفز نترات مشتبهاً أكثر بخطر.' },
      { en: 'Documentation alone ignores a deteriorating hypotensive patient meanwhile.', ar: 'توثيق وحده يتجاهل مريض منخفض ضغط متدهوراً في هذه الأثناء.' },
      { en: 'Correct — stop nitrate, check blood pressure and reassess for hypotension immediately.', ar: 'صحيح — أوقف نترات وافحص ضغط دم وأعد تقييم انخفاض فوراً.' },
      { en: 'Telling calm dismisses physiological cause needing urgent treatment.', ar: 'طلب هدوء يرفض سبباً فسيولوجياً يحتاج علاجاً عاجلاً.' },
    ],
  },
  // quiz-NV-L18-021 — Integrated Reasoning
  'q-L18-021-01': {
    vignette: { en: 'Sudden pleuritic breathlessness accompanies a completely clear chest examination.', ar: 'ضيق نفس جنبي مفاجئ يرافق فحص صدر صاف تماماً.' },
    optionRationales: [
      { en: 'Correct — clear chest with sudden hypoxia pattern suggests pulmonary embolism.', ar: 'صحيح — صدر صاف ونمط نقص أكسجين مفاجئ يوحيان انصماماً رئوياً.' },
      { en: 'Pneumonia usually gives crackles, fever and productive cough.', ar: 'التهاب رئة يعطي عادة خراخر وحمى وسعالاً منتجاً.' },
      { en: 'Obstructive disease causes wheeze and prolonged expiration findings.', ar: 'مرض انسدادي يسبب صفيراً ونتائج زفير مطول.' },
      { en: 'Effusion dulls percussion and reduces breath sounds locally.', ar: 'انصباب يخفت قرعاً ويقلل أصوات تنفس موضعياً.' },
    ],
  },
  'q-L18-021-02': {
    vignette: { en: 'A patient cannot finish sentences despite acceptable saturation reading.', ar: 'مريض لا ينهي جملاً رغم قراءة تشبع مقبولة.' },
    optionRationales: [
      { en: 'Correct — work of breathing and broken speech mark severe compromise.', ar: 'صحيح — عمل تنفس وكلام متقطع يعلمان اختلالاً شديداً.' },
      { en: 'Speech failure is never mild disease needing nothing.', ar: 'فشل كلام ليس مرضاً خفيفاً يحتاج لا شيء.' },
      { en: 'Device error cannot explain visible breathing effort signs.', ar: 'خطأ جهاز لا يفسر علامات جهد تنفس ظاهرة.' },
      { en: 'Anxiety alone rarely prevents sentence completion this way.', ar: 'قلق وحده نادراً يمنع إكمال جمل هكذا.' },
    ],
  },
  'q-L18-021-03': {
    vignette: { en: 'Wheeze disappears while a severe asthma patient still struggles.', ar: 'صفير يختفي بينما مريض ربو شديد ما زال يعاني.' },
    optionRationales: [
      { en: 'Correct — silent chest means airflow too poor to generate wheeze.', ar: 'صحيح — صدر صامت يعني تدفق هواء أضعف توليد صفير.' },
      { en: 'Resolved wheeze accompanies easier breathing, not continued struggle.', ar: 'صفير محلول يرافق تنفساً أسهل، لا معاناة مستمرة.' },
      { en: 'Improvement shows relaxed breathing and complete sentences returning.', ar: 'تحسن يظهر تنفساً مسترخياً وجملاً كاملة عائدة.' },
      { en: 'Equipment fault must not delay recognising pre-arrest silence.', ar: 'عطل معدات لا يؤخر تعرف صمت ما قبل توقف.' },
    ],
  },
  'q-L18-021-04': {
    vignette: { en: 'Breathlessness wakes a patient nightly unless propped on pillows.', ar: 'ضيق نفس يوقظ مريضاً ليلياً إلا مدعوماً بوسائد.' },
    optionRationales: [
      { en: 'Airways disease rarely improves simply by sitting upright.', ar: 'مرض مجاري نادراً يتحسن مجرد جلوس منتصباً.' },
      { en: 'Pneumothorax causes sudden unilateral pain, not nocturnal orthopnoea.', ar: 'استرواح صدر يسبب ألماً أحادياً مفاجئاً، لا ضيق استلقاء ليلي.' },
      { en: 'Embolism presents suddenly rather than positional nightly episodes.', ar: 'انصمام يعرض فجأة بدل نوبات وضعية ليلية.' },
      { en: 'Correct — orthopnoea and paroxysmal nocturnal dyspnoea point to heart failure.', ar: 'صحيح — ضيق استلقاء وضيق ليلي انتيابي يشيران فشل قلب.' },
    ],
  },
  'q-L18-021-05': {
    vignette: { en: 'A breathless patient panics while awaiting prescribed treatment effect.', ar: 'مريض ضيق نفس يذعر بينما ينتظر تأثير علاج موصوف.' },
    optionRationales: [
      { en: 'Lying flat increases breathlessness and panic in most patients.', ar: 'استلقاء مسطحاً يزيد ضيق نفس وذعراً معظم مرضى.' },
      { en: 'Isolation amplifies fear and delays noticing deterioration signs.', ar: 'عزلة تضخم خوفاً وتؤخر ملاحظة علامات تدهور.' },
      { en: 'Correct — upright posture, calm explanation and fan airflow ease distress.', ar: 'صحيح — وضع منتصب وشرح هادئ وتدفق مروحة يخففان ضيقاً.' },
      { en: 'Fast deep breathing worsens exhaustion and air trapping.', ar: 'تنفس سريع عميق يزيد إرهاقاً واحتباس هواء.' },
    ],
  },
  'q-L18-021-06': {
    vignette: { en: 'Saturation reads normally yet tissues show oxygen starvation signs.', ar: 'تشبع يقرأ طبيعياً لكن أنسجة تظهر علامات حرمان أكسجين.' },
    optionRationales: [
      { en: 'Normal haemoglobin provides adequate oxygen carrying capacity generally.', ar: 'هيموغلوبين طبيعي يوفر سعة حمل أكسجين كافية عموماً.' },
      { en: 'Correct — severe anaemia reduces carrying capacity despite saturated remaining haemoglobin.', ar: 'صحيح — فقر دم شديد يقلل سعة حمل رغم تشبع هيموغلوبين متبق.' },
      { en: 'Warm environments do not cause tissue hypoxia alone.', ar: 'بيئات دافئة لا تسبب نقص أكسجين نسيجي وحده.' },
      { en: 'Mild anxiety does not starve tissues of oxygen.', ar: 'قلق خفيف لا يجوع أنسجة من أكسجين.' },
    ],
  },
  'q-L18-021-07': {
    vignette: { en: 'Flushing, headache and drowsiness develop during oxygen therapy tonight.', ar: 'احمرار وصداع ونعاس تتطور أثناء علاج أكسجين الليلة.' },
    optionRationales: [
      { en: 'Drowsiness during oxygen is deterioration until proven otherwise.', ar: 'نعاس أثناء أكسجين تدهور حتى يثبت عكس.' },
      { en: 'Dehydration alone misses dangerous carbon dioxide retention signs.', ar: 'جفاف وحده يفقد علامات احتباس ثاني أكسيد كربون خطيرة.' },
      { en: 'Allergy causes rash or swelling, not this pattern.', ar: 'حساسية تسبب طفحاً أو انتفاخاً، لا نمط هذا.' },
      { en: 'Correct — rising carbon dioxide needs blood gas assessment and escalation.', ar: 'صحيح — ثاني أكسيد كربون متزايد يحتاج تقييم غازات وتصعيداً.' },
    ],
  },
  'q-L18-021-08': {
    vignette: { en: 'Unstable hypotension accompanies absent breath sounds and tracheal deviation.', ar: 'انخفاض ضغط غير مستقر يرافق غياب أصوات تنفس وانحراف قصبة.' },
    optionRationales: [
      { en: 'Imaging first delays decompression of a lethal tension pneumothorax.', ar: 'تصوير أولاً يؤخر تخفيف استرواح توتري قاتل.' },
      { en: 'Antibiotics cannot release trapped pleural air under pressure.', ar: 'مضادات لا تحرر هواء جنبياً محبوساً تحت ضغط.' },
      { en: 'Nebulisers do not treat mechanical tension physiology here.', ar: 'بخاخات لا تعالج فسيولوجيا توتر ميكانيكية هنا.' },
      { en: 'Correct — immediate needle decompression precedes imaging in unstable tension pneumothorax.', ar: 'صحيح — تخفيف إبرة فوري يسبق تصويراً باسترواح توتري غير مستقر.' },
    ],
  },
  'q-L18-021-09': {
    vignette: { en: 'Staff label breathlessness anxiety before taking any observations.', ar: 'طاقم يسمي ضيق نفس قلقاً قبل أخذ ملاحظات.' },
    optionRationales: [
      { en: 'Sedatives mask hypoxia and depress respiratory drive dangerously.', ar: 'مهدئات تخفي نقص أكسجين وتكبت دافع تنفس بخطر.' },
      { en: 'Family opinion cannot exclude physical breathlessness causes.', ar: 'رأي أسرة لا يستبعد أسباب ضيق نفس جسدية.' },
      { en: 'Correct — exclude hypoxia and physical causes with assessment and observations first.', ar: 'صحيح — استبعد نقص أكسجين وأسباباً جسدية بتقييم وملاحظات أولاً.' },
      { en: 'Waiting calm risks missing rapidly progressive respiratory failure.', ar: 'انتظار هدوء يخاطر فقد فشل تنفس متقدم بسرعة.' },
    ],
  },
  'q-L18-021-10': {
    vignette: { en: 'Four breathless patients compete for immediate senior review attention.', ar: 'أربعة مرضى ضيق نفس يتنافسون انتباه مراجعة أكبر فورية.' },
    optionRationales: [
      { en: 'Correct — exhaustion, drowsiness and rising carbon dioxide signal impending failure.', ar: 'صحيح — إرهاق ونعاس وثاني أكسيد كربون متزايد تنذر فشلاً وشيكاً.' },
      { en: 'Normal speech with mild cough suggests compensated breathing.', ar: 'كلام طبيعي وسعال خفيف يوحيان تنفساً معوضاً.' },
      { en: 'Usual baseline saturation in chronic disease is less urgent.', ar: 'تشبع أساس معتاد بمرض مزمن أقل إلحاحاً.' },
      { en: 'Improving wheeze after treatment indicates response, not failure.', ar: 'صفير متحسن بعد علاج يدل استجابة، لا فشلاً.' },
    ],
  },
  'q-L18-021-11': {
    vignette: { en: 'Crackles and raised jugular pressure accompany heart-failure breathlessness tonight.', ar: 'خراخر وضغط وداجي مرتفع يرافقان ضيق نفس فشل قلب الليلة.' },
    optionRationales: [
      { en: 'Rapid fluids worsen pulmonary oedema in fluid overload.', ar: 'سوائل سريعة تزيد وذمة رئوية بحمل سائل زائد.' },
      { en: 'Chest drains treat pleural collections, not cardiac overload.', ar: 'مصارف صدر تعالج تجمعات جنبية، لا حمل قلب زائد.' },
      { en: 'Bolus beta blockade can collapse acute heart failure.', ar: 'حصر بيتا دفعة قد ينهار فشل قلب حاداً.' },
      { en: 'Correct — diuretic therapy, upright positioning and oxygen to target treat overload.', ar: 'صحيح — علاج مدر ووضع منتصب وأكسجين لهدف يعالجان حملاً زائداً.' },
    ],
  },
  'q-L18-021-12': {
    vignette: { en: 'Acute respiratory failure needs tracking through the night shift.', ar: 'فشل تنفس حاد يحتاج تتبعاً عبر وردية ليل.' },
    optionRationales: [
      { en: 'Temperature and weight miss ventilation and consciousness changes.', ar: 'حرارة ووزن يفقدان تغييرات تهوية ووعي مهمة.' },
      { en: 'Urine colour alone cannot track respiratory failure progression.', ar: 'لون بول وحده لا يتتبع تقدم فشل تنفس.' },
      { en: 'Pain alone ignores gas exchange and work of breathing.', ar: 'ألم وحده يتجاهل تبادل غازات وعمل تنفس.' },
      { en: 'Correct — rate, work, saturation, pulse, pressure and consciousness together detect deterioration.', ar: 'صحيح — معدل وعمل وتشبع ونبض وضغط ووعي معاً تكشف تدهوراً.' },
    ],
  },
  // quiz-NV-L18-022 — Integrated Reasoning
  'q-L18-022-01': {
    vignette: { en: 'Infection accompanies confusion, oliguria and falling blood pressure today.', ar: 'عدوى ترافق ارتباكاً وقلة بول وضغط دم هابطاً اليوم.' },
    optionRationales: [
      { en: 'Correct — life-threatening organ dysfunction from dysregulated infection response defines sepsis.', ar: 'صحيح — خلل عضو مهدد حياة من استجابة عدوى مختلة يعرف إنتاناً.' },
      { en: 'Fever with raised white cells may be uncomplicated infection.', ar: 'حمى وكريات بيضاء مرتفعة قد تكون عدوى غير معقدة.' },
      { en: 'Positive cultures without dysfunction do not alone define sepsis.', ar: 'مزارع إيجابية دون خلل لا تعرف إنتاناً وحدها.' },
      { en: 'Localised redness without organ dysfunction is local infection.', ar: 'احمرار موضعي دون خلل عضو عدوى موضعية.' },
    ],
  },
  'q-L18-022-02': {
    vignette: { en: 'An older patient is afebrile but newly confused and mottled.', ar: 'مريض مسن بلا حمى لكن مرتبك جديداً ومرقط.' },
    optionRationales: [
      { en: 'Mild constipation alone rarely signals organ dysfunction sepsis.', ar: 'إمساك خفيف وحده نادراً ينذر إنتان خلل عضو.' },
      { en: 'A week dry cough lacks acute organ dysfunction signs.', ar: 'سعال جاف أسبوع يفتقد علامات خلل عضو حاد.' },
      { en: 'Stable pressure can coexist compensated sepsis, not reassurance.', ar: 'ضغط مستقر قد يتعايش إنتاناً معوضاً، لا طمأنة.' },
      { en: 'Correct — confusion, reduced urine and mottling indicate organ dysfunction without fever.', ar: 'صحيح — ارتباك وبول منخفض وترقط تدل خلل عضو دون حمى.' },
    ],
  },
  'q-L18-022-03': {
    vignette: { en: 'Septic shock is suspected and antibiotics are being prepared.', ar: 'صدمة إنتانية مشتبهة ومضادات حيوية تُحضر الآن.' },
    optionRationales: [
      { en: 'Waiting a day loses organism identification and narrowing opportunities.', ar: 'انتظار يوم يفقد تعريف كائن وفرص تضييق.' },
      { en: 'Afebrile sepsis still needs cultures before antibiotics ideally.', ar: 'إنتان بلا حمى ما زال يحتاج مزارع قبل مضادات مثالياً.' },
      { en: 'Cultures guide later therapy and should not be skipped.', ar: 'مزارع توجه علاجاً لاحقاً ولا يجب تخطيها.' },
      { en: 'Correct — cultures before antibiotics, provided administration is never delayed thereby.', ar: 'صحيح — مزارع قبل مضادات، بشرط عدم تأخير إعطاء أبداً.' },
    ],
  },
  'q-L18-022-04': {
    vignette: { en: 'Hourly urine measurements guide sepsis resuscitation decisions overnight.', ar: 'قياسات بول ساعية توجه قرارات إنعاش إنتان ليلاً.' },
    optionRationales: [
      { en: 'Antibiotic choice belongs prescribers with microbiology advice input.', ar: 'اختيار مضاد ينتمي واصفين بمدخلات نصيحة ميكروبيولوجي.' },
      { en: 'Correct — exact intake, output and hourly urine recording is nursing-owned data.', ar: 'صحيح — تسجيل دقيق مدخلات ومخرجات وبول ساعي بيانات تمريضية.' },
      { en: 'Surgical decisions belong surgical teams after specialist assessment.', ar: 'قرارات جراحية تنتمي فرق جراحة بعد تقييم اختصاصي.' },
      { en: 'Vasopressor prescribing is medical, within critical care protocols.', ar: 'وصف قابض أوعية طبي، داخل بروتوكولات عناية حرجة.' },
    ],
  },
  'q-L18-022-05': {
    vignette: { en: 'Perfusion markers are rechecked after a sepsis fluid bolus.', ar: 'علامات تروية يعاد فحصها بعد دفعة سائل إنتان.' },
    optionRationales: [
      { en: 'Rising lactate and falling urine show worsening hypoperfusion.', ar: 'لاكتات متزايدة وبول هابط يظهران نقص تروية متدهوراً.' },
      { en: 'Correct — falling lactate, better refill and rising urine show effective resuscitation.', ar: 'صحيح — لاكتات هابطة وامتلاء أفضل وبول متزايد تظهر إنعاشاً فعالاً.' },
      { en: 'New confusion indicates brain organ dysfunction worsening meanwhile.', ar: 'ارتباك جديد يدل خلل عضو دماغ متدهوراً في هذه الأثناء.' },
      { en: 'Persistent hypotension means resuscitation goals remain unmet still.', ar: 'انخفاض ضغط مستمر يعني أهداف إنعاش غير محققة.' },
    ],
  },
  'q-L18-022-06': {
    vignette: { en: 'Hypotension persists despite adequate fluids and lactate keeps rising.', ar: 'انخفاض ضغط يستمر رغم سوائل كافية ولاكتات تستمر صعوداً.' },
    optionRationales: [
      { en: 'Normal pressure with falling lactate suggests resuscitation succeeding.', ar: 'ضغط طبيعي ولاكتات هابطة يوحيان نجاح إنعاش.' },
      { en: 'Improving urine output indicates perfusion recovering with fluids.', ar: 'إخراج بول متحسن يدل تروية متعافية بسوائل.' },
      { en: 'Mild tachycardia with warm peripheries may need monitoring only.', ar: 'تسارع خفيف وأطراف دافئة قد يحتاج مراقبة فقط.' },
      { en: 'Correct — fluid-unresponsive hypotension with rising lactate needs vasopressor escalation.', ar: 'صحيح — انخفاض ضغط غير مستجيب سوائل ولاكتات متزايدة يحتاج تصعيد قابض أوعية.' },
    ],
  },
  'q-L18-022-07': {
    vignette: { en: 'An infected line remains while antibiotics run through it.', ar: 'خط مصاب يبقى بينما مضادات تعمل عبره.' },
    optionRationales: [
      { en: 'Correct — removing devices, draining collections or relieving obstruction controls source.', ar: 'صحيح — إزالة أجهزة وتصريف تجمعات أو تخفيف انسداد يتحكم مصدراً.' },
      { en: 'More antibiotics cannot sterilise an undrained collection reliably.', ar: 'مضادات أكثر لا تعقم تجمعاً غير مصرف بموثوقية.' },
      { en: 'Faster fluids support perfusion without removing infection source.', ar: 'سوائل أسرع تدعم تروية دون إزالة مصدر عدوى.' },
      { en: 'Repeat cultures monitor, but do not control source.', ar: 'مزارع متكررة تراقب، لكن لا تتحكم مصدراً.' },
    ],
  },
  'q-L18-022-08': {
    vignette: { en: 'An older sepsis patient becomes breathless after repeated boluses.', ar: 'مريض إنتان مسن يصبح ضيق نفس بعد دفعات متكررة.' },
    optionRationales: [
      { en: 'Improving urine output indicates perfusion responding to resuscitation.', ar: 'إخراج بول متحسن يدل تروية تستجيب إنعاشاً.' },
      { en: 'Falling lactate shows tissue perfusion improving, not overload.', ar: 'لاكتات هابطة تظهر تروية نسيج تتحسن، لا حملاً زائداً.' },
      { en: 'Warm peripheries suggest vasodilation improving with treatment response.', ar: 'أطراف دافئة توحي توسع أوعية يتحسن باستجابة علاج.' },
      { en: 'Correct — breathlessness, crackles and raised jugular pressure indicate fluid overload.', ar: 'صحيح — ضيق نفس وخراخر وضغط وداجي مرتفع تدل حمل سائل زائد.' },
    ],
  },
  'q-L18-022-09': {
    vignette: { en: 'Lines and catheters remain days beyond their original indications.', ar: 'خطوط وقسطرات تبقى أياماً تتجاوز مؤشراتها الأصلية تماماً.' },
    optionRationales: [
      { en: 'Correct — daily necessity review and early removal prevent most device sepsis.', ar: 'صحيح — مراجعة ضرورة يومية وإزالة مبكرة تمنعان معظم إنتان أجهزة.' },
      { en: 'Prophylactic antibiotics breed resistance without removing device risk.', ar: 'مضادات وقائية تولد مقاومة دون إزالة خطر جهاز.' },
      { en: 'Weekly dressings leave unnecessary devices in place meanwhile.', ar: 'ضمادات أسبوعية تترك أجهزة غير لازمة مكانها في هذه الأثناء.' },
      { en: 'Visiting restrictions do not address device-day infection risk.', ar: 'قيود زيارة لا تعالج خطر عدوى أيام جهاز.' },
    ],
  },
  'q-L18-022-10': {
    vignette: { en: 'Normal pressure masks a markedly raised lactate result today.', ar: 'ضغط طبيعي يخفي نتيجة لاكتات مرتفعة ملحوظاً اليوم.' },
    optionRationales: [
      { en: 'Correct — raised lactate reveals occult hypoperfusion needing fluids and review.', ar: 'صحيح — لاكتات مرتفعة تكشف نقص تروية خفياً يحتاج سوائل ومراجعة.' },
      { en: 'Normal pressure does not exclude compensated shock physiology.', ar: 'ضغط طبيعي لا يستبعد فسيولوجيا صدمة معوضة.' },
      { en: 'Waiting pressure fall allows decompensation and organ injury.', ar: 'انتظار هبوط ضغط يسمح انهيار تعويض وإصابة عضو.' },
      { en: 'Half-day recheck delays resuscitation of proven hypoperfusion badly.', ar: 'إعادة فحص نصف يوم تؤخر إنعاش نقص تروية مثبت بشدة.' },
    ],
  },
  'q-L18-022-11': {
    vignette: { en: 'An immunosuppressed septic patient presents cold rather than febrile.', ar: 'مريض إنتان مثبط مناعة يعرض بارداً بدل محموم.' },
    optionRationales: [
      { en: 'Correct — fever, normal temperature or hypothermia all occur in sepsis.', ar: 'صحيح — حمى أو حرارة طبيعية أو انخفاض حرارة كلها تحدث إنتاناً.' },
      { en: 'Many septic patients never mount high fever responses.', ar: 'مرضى إنتان كثيرون لا يرفعون حمى عالية أبداً.' },
      { en: 'Hypothermia is possible, not universal, in septic presentations.', ar: 'انخفاض حرارة ممكن، لا عالمي، بعروض إنتانية.' },
      { en: 'Temperature patterns carry prognostic and diagnostic value always.', ar: 'أنماط حرارة تحمل قيمة إنذارية وتشخيصية دائماً.' },
    ],
  },
  'q-L18-022-12': {
    vignette: { en: 'Test results are pending while suspected sepsis deteriorates visibly.', ar: 'نتائج فحوص معلقة بينما إنتان مشتبه يتدهور ظاهراً.' },
    optionRationales: [
      { en: 'Bed availability never drives urgent sepsis escalation decisions.', ar: 'توفر سرير لا يقود قرارات تصعيد إنتان عاجلة.' },
      { en: 'Documentation follows resuscitation, not reasons for escalation.', ar: 'توثيق يتبع إنعاشاً، لا أسباب تصعيد سريري.' },
      { en: 'Correct — mortality rises hourly with delayed antibiotics and resuscitation.', ar: 'صحيح — وفيات ترتفع ساعياً مع مضادات وإنعاش مؤخرين.' },
      { en: 'Laboratory workload is irrelevant beside survival time sensitivity.', ar: 'عبء مختبر لا علاقة له بجانب حساسية وقت بقاء.' },
    ],
  },
  // quiz-NV-L18-023 — Integrated Reasoning
  'q-L18-023-01': {
    vignette: { en: 'A rigid abdomen rebounds painfully when palpation pressure releases.', ar: 'بطن صلب يرتد ألماً عندما يتحرر ضغط جس.' },
    optionRationales: [
      { en: 'Constipation does not cause board-like rigidity with rebound.', ar: 'إمساك لا يسبب صلابة لوحية مع ارتداد.' },
      { en: 'Gastroenteritis causes cramps and diarrhoea, not peritoneal rigidity.', ar: 'التهاب معدة أمعاء يسبب مغصاً وإسهالاً، لا صلابة صفاقية.' },
      { en: 'Anxiety never explains objective rebound tenderness findings.', ar: 'قلق لا يفسر أبداً نتائج إيلام ارتدادي موضوعية.' },
      { en: 'Correct — rigidity with rebound indicates peritonitis, a surgical emergency.', ar: 'صحيح — صلابة وارتداد يدلان التهاب صفاق، طارئ جراحي.' },
    ],
  },
  'q-L18-023-02': {
    vignette: { en: 'Excruciating pain accompanies a surprisingly soft abdominal examination.', ar: 'ألم مبرح يرافق فحص بطن ليناً مفاجئاً.' },
    optionRationales: [
      { en: 'Muscle strain pain matches examination tenderness proportionately usually.', ar: 'ألم شد عضلي يناسب إيلام فحص تناسبياً عادة.' },
      { en: 'Urinary infection causes dysuria and suprapubic discomfort mainly.', ar: 'عدوى بولية تسبب عسر بول وانزعاجاً فوق عانة أساساً.' },
      { en: 'Correct — pain out of proportion classically suggests ischaemic bowel.', ar: 'صحيح — ألم غير متناسب يوحي كلاسيكياً أمعاء إقفارية.' },
      { en: 'Indigestion never causes this degree of disproportionate pain.', ar: 'عسر هضم لا يسبب أبداً درجة ألم غير متناسبة هذه.' },
    ],
  },
  'q-L18-023-03': {
    vignette: { en: 'Acute abdominal pain awaits urgent surgical review assessment.', ar: 'ألم بطن حاد ينتظر تقييم مراجعة جراحية عاجلة.' },
    optionRationales: [
      { en: 'Oral fluids risk aspiration if anaesthesia becomes necessary.', ar: 'سوائل فموية تخاطر شفطاً إذا لزم تخدير.' },
      { en: 'Large meals worsen distension, vomiting and aspiration risk.', ar: 'وجبات كبيرة تزيد انتفاخاً وقيئاً وخطر شفط.' },
      { en: 'Correct — nil by mouth with prescribed intravenous fluids protects possible surgery.', ar: 'صحيح — لا شيء فموياً وسوائل وريدية موصوفة تحمي جراحة محتملة.' },
      { en: 'Brief pain settling can precede perforation deterioration suddenly.', ar: 'استقرار ألم قصير قد يسبق تدهور ثقب فجأة.' },
    ],
  },
  'q-L18-023-04': {
    vignette: { en: 'Staff withhold analgesia fearing masking surgical abdominal signs.', ar: 'طاقم يحجب تسكيناً خوف إخفاء علامات بطن جراحية.' },
    optionRationales: [
      { en: 'Evidence shows analgesia preserves important diagnostic examination findings.', ar: 'أدلة تظهر تسكيناً يحفظ نتائج فحص تشخيصية مهمة.' },
      { en: 'No modern standard mandates withholding prescribed pain relief.', ar: 'لا معيار حديث يفرض حجب تسكين ألم موصوف.' },
      { en: 'Correct — prescribed analgesia does not obscure diagnosis; untreated pain harms.', ar: 'صحيح — تسكين موصوف لا يحجب تشخيصاً؛ ألم غير معالج يضر.' },
      { en: 'Pain coercion is unethical and destroys patient cooperation.', ar: 'إكراه ألم غير أخلاقي ويدمر تعاون مريض.' },
    ],
  },
  'q-L18-023-05': {
    vignette: { en: 'Cold peripheries accompany distended neck veins and hypotension.', ar: 'أطراف باردة ترافق أوردة رقبة منتفخة وانخفاض ضغط.' },
    optionRationales: [
      { en: 'Hypovolaemia gives flat neck veins from volume depletion.', ar: 'نقص حجم يعطي أوردة رقبة مسطحة من استنزاف حجم.' },
      { en: 'Septic shock usually starts warm with bounding pulses.', ar: 'صدمة إنتانية تبدأ عادة دافئة بنبضات قافزة.' },
      { en: 'Correct — failing pump backs pressure centrally while periphery stays cold.', ar: 'صحيح — مضخة فاشلة ترفع ضغطاً مركزياً بينما طرف يبقى بارداً.' },
      { en: 'Neurogenic shock is warm from lost vascular tone.', ar: 'صدمة عصبية دافئة من فقد توتر وعائي.' },
    ],
  },
  'q-L18-023-06': {
    vignette: { en: 'Vomiting and distension suggest obstructed stomach emptying today.', ar: 'قيء وانتفاخ يوحيان إفراغ معدة مسدوداً اليوم.' },
    optionRationales: [
      { en: 'Feeding an obstructed stomach worsens vomiting and aspiration.', ar: 'تغذية معدة مسدودة تزيد قيئاً وشفطاً رئوياً.' },
      { en: 'Oral drugs will not absorb through obstructed stomach.', ar: 'أدوية فموية لن تمتص عبر معدة مسدودة.' },
      { en: 'Tubes do not prevent coughing; aspiration precautions do.', ar: 'أنابيب لا تمنع سعالاً؛ احتياطات شفط تفعل.' },
      { en: 'Correct — nasogastric decompression relieves distension and measures losses accurately.', ar: 'صحيح — تخفيف أنفي معدي يخفف انتفاخاً ويقيس خسائر بدقة.' },
    ],
  },
  'q-L18-023-07': {
    vignette: { en: 'Sudden severe pain leaves a silent board-like abdomen.', ar: 'ألم شديد مفاجئ يترك بطناً صامتاً لوحياً.' },
    optionRationales: [
      { en: 'Normal bowel sounds argue against established perforation peritonitis.', ar: 'أصوات أمعاء طبيعية تجادل ضد التهاب صفاق ثقب مستقر.' },
      { en: 'Mild tenderness with stable observations is less concerning.', ar: 'إيلام خفيف وملاحظات مستقرة أقل إقلاقاً بكثير.' },
      { en: 'Correct — sudden pain, board rigidity and absent sounds suggest perforation.', ar: 'صحيح — ألم مفاجئ وصلابة لوحية وغياب أصوات توحي ثقباً.' },
      { en: 'Antacid relief points toward reflux or gastritis instead.', ar: 'راحة مضاد حموضة تشير ارتجاعاً أو التهاب معدة بدلاً.' },
    ],
  },
  'q-L18-023-08': {
    vignette: { en: 'Heart rate climbs while urine output falls despite fluids.', ar: 'معدل قلب يصعد بينما إخراج بول يهبط رغم سوائل.' },
    optionRationales: [
      { en: 'Returning appetite usually signals recovery, not acute deterioration.', ar: 'شهية عائدة تنذر تعافياً عادة، لا تدهوراً حاداً.' },
      { en: 'Improving pain may reflect treatment response or perforation relief.', ar: 'ألم متحسن قد يعكس استجابة علاج أو راحة ثقب.' },
      { en: 'Correct — tachycardia with oliguria despite fluids signals ongoing loss or bleeding.', ar: 'صحيح — تسارع قلب وقلة بول رغم سوائل ينذران فقداً أو نزيفاً مستمراً.' },
      { en: 'Normal temperature cannot exclude serious abdominal deterioration alone.', ar: 'حرارة طبيعية لا تستبعد تدهور بطن خطيراً وحدها.' },
    ],
  },
  'q-L18-023-09': {
    vignette: { en: 'A woman collapses with severe lower abdominal pain.', ar: 'امرأة تنهار بألم بطن سفلي شديد.' },
    optionRationales: [
      { en: 'Correct — ectopic pregnancy can rupture; urgent pregnancy testing is essential.', ar: 'صحيح — حمل خارج رحم قد يتمزق؛ اختبار حمل عاجل أساسي.' },
      { en: 'Gastroenteritis rarely causes collapse with this pain pattern.', ar: 'التهاب معدة أمعاء نادراً يسبب انهياراً بنمط ألم هذا.' },
      { en: 'Urinary infection alone misses life-threatening pregnancy causes here.', ar: 'عدوى بولية وحدها تفقد أسباب حمل مهددة حياة هنا.' },
      { en: 'Anxiety never explains collapse with severe abdominal pain.', ar: 'قلق لا يفسر أبداً انهياراً وألم بطن شديداً.' },
    ],
  },
  'q-L18-023-10': {
    vignette: { en: 'Shock types differ around a busy resuscitation bay tonight.', ar: 'أنواع صدمة تختلف حول حجرة إنعاش مزدحمة الليلة.' },
    optionRationales: [
      { en: 'Cardiogenic shock may worsen dangerously with large fluid volumes.', ar: 'صدمة قلبية قد تسوء بخطر بأحجام سائل كبيرة.' },
      { en: 'Oral fluids cannot resuscitate shock or guarantee absorption.', ar: 'سوائل فموية لا تنعش صدمة أو تضمن امتصاصاً.' },
      { en: 'Hypovolaemic and septic shock often need intravenous fluids.', ar: 'صدمة نقص حجم وإنتانية تحتاجان غالباً سوائل وريدية.' },
      { en: 'Correct — shock type determines fluid benefit; assess before and after boluses.', ar: 'صحيح — نوع صدمة يحدد فائدة سائل؛ قيّم قبل وبعد دفعات.' },
    ],
  },
  'q-L18-023-11': {
    vignette: { en: 'Handover begins for a patient with evolving abdominal pain.', ar: 'تسليم يبدأ لمريض ألم بطن متطور.' },
    optionRationales: [
      { en: 'Mood gives no trajectory, urgency or intervention information.', ar: 'مزاج لا يعطي مساراً أو إلحاحاً أو معلومات تدخل.' },
      { en: 'Correct — pain sequence, observations over time and actions show urgency.', ar: 'صحيح — تسلسل ألم وملاحظات عبر وقت وإجراءات تظهر إلحاحاً.' },
      { en: 'Visitor numbers do not guide clinical abdominal decisions.', ar: 'عدد زوار لا يوجه قرارات بطن سريرية.' },
      { en: 'Food quality is irrelevant to acute abdomen handover.', ar: 'جودة طعام لا علاقة لها بتسليم بطن حاد.' },
    ],
  },
  'q-L18-023-12': {
    vignette: { en: 'Faeculent vomiting accompanies marked abdominal distension and constipation.', ar: 'قيء برازي يرافق انتفاخ بطن ملحوظاً وإمساكاً.' },
    optionRationales: [
      { en: 'Mild gastritis never produces faeculent vomiting with distension.', ar: 'التهاب معدة خفيف لا ينتج أبداً قيئاً برازياً وانتفاخاً.' },
      { en: 'Faeculent vomiting is always pathological and needs assessment.', ar: 'قيء برازي مرضي دائماً ويحتاج تقييماً عاجلاً.' },
      { en: 'Correct — prolonged stasis from bowel obstruction causes faeculent vomiting.', ar: 'صحيح — ركود مطول من انسداد أمعاء يسبب قيئاً برازياً.' },
      { en: 'Anxiety does not cause distension with faeculent vomiting.', ar: 'قلق لا يسبب انتفاخاً وقيئاً برازياً أبداً.' },
    ],
  },
  // quiz-NV-L18-024 — Integrated Reasoning
  'q-L18-024-01': {
    vignette: { en: 'Family debates when facial droop first appeared this morning.', ar: 'أسرة تناقش متى ظهر تدلي وجه أولاً هذا صباح.' },
    optionRationales: [
      { en: 'Smoking history matters later, not treatment eligibility timing.', ar: 'تاريخ تدخين يهم لاحقاً، لا توقيت أهلية علاج.' },
      { en: 'Occupation does not determine thrombolysis or thrombectomy windows.', ar: 'مهنة لا تحدد نوافذ حل خثرة أو استئصالها.' },
      { en: 'Correct — exact last-known-well time determines treatment eligibility decisions.', ar: 'صحيح — وقت آخر معرفة بخير دقيق يحدد قرارات أهلية علاج.' },
      { en: 'Family diabetes history is background, not onset timing.', ar: 'تاريخ سكري أسرة خلفية، لا توقيت بداية.' },
    ],
  },
  'q-L18-024-02': {
    vignette: { en: 'Sudden weakness could be stroke or a metabolic mimic.', ar: 'ضعف مفاجئ قد يكون سكتة أو محاكاة استقلابية.' },
    optionRationales: [
      { en: 'Chest imaging delays excluding a rapidly reversible mimic.', ar: 'تصوير صدر يؤخر استبعاد محاكاة قابلة عكس بسرعة.' },
      { en: 'Abdominal ultrasound has no role in immediate stroke mimic exclusion.', ar: 'موجات بطن لا دور لها باستبعاد محاكاة سكتة فوري.' },
      { en: 'Urine culture results arrive far too late here.', ar: 'نتائج زرع بول تصل متأخرة جداً هنا.' },
      { en: 'Correct — immediate glucose excludes hypoglycaemia mimicking stroke within minutes.', ar: 'صحيح — جلوكوز فوري يستبعد نقص سكر يحاكي سكتة خلال دقائق.' },
    ],
  },
  'q-L18-024-03': {
    vignette: { en: 'A stroke patient coughs weakly and pockets saliva visibly.', ar: 'مريض سكتة يسعل ضعيفاً ويجمع لعاباً ظاهراً.' },
    optionRationales: [
      { en: 'Nausea is not the main nil-by-mouth reason.', ar: 'غثيان ليس سبب لا شيء فموياً رئيسياً.' },
      { en: 'Cost saving never justifies aspiration risk exposure.', ar: 'توفير تكلفة لا يبرر تعرض خطر شفط.' },
      { en: 'Correct — impaired swallowing makes aspiration a major preventable complication.', ar: 'صحيح — بلع ضعيف يجعل شفطاً مضاعفة رئيسية قابلة منع.' },
      { en: 'Nil by mouth risks dehydration without intravenous replacement.', ar: 'لا شيء فموياً يخاطر جفافاً دون تعويض وريدي.' },
    ],
  },
  'q-L18-024-04': {
    vignette: { en: 'Fluids are prescribed during acute ischaemic stroke care tonight.', ar: 'سوائل توصف أثناء رعاية سكتة إقفارية حادة الليلة.' },
    optionRationales: [
      { en: 'Saline is commonly used when fluids are indicated.', ar: 'محلول ملحي يستخدم عادة عندما سوائل مؤشرة.' },
      { en: 'Prescribed potassium solutions follow electrolytes, not stroke prohibition.', ar: 'محاليل بوتاسيوم موصوفة تتبع كهارل، لا حظر سكتة.' },
      { en: 'Prescribed balanced solutions are acceptable acute stroke fluids.', ar: 'محاليل متوازنة موصوفة سوائل سكتة حادة مقبولة.' },
      { en: 'Correct — glucose fluids worsen ischaemic injury unless treating hypoglycaemia.', ar: 'صحيح — سوائل جلوكوز تزيد إصابة إقفارية إلا علاج نقص سكر.' },
    ],
  },
  'q-L18-024-05': {
    vignette: { en: 'Thrombolysis infusion finishes and bleeding risk remains highest early.', ar: 'تسريب حل خثرة ينتهي وخطر نزيف يبقى أعلى مبكراً.' },
    optionRationales: [
      { en: 'Correct — frequent neurological and pressure checks detect bleeding while intervention possible.', ar: 'صحيح — فحوص عصبية وضغط متكررة تكشف نزيفاً بينما تدخل ممكن.' },
      { en: 'Daily observations miss early haemorrhage deterioration completely meanwhile.', ar: 'ملاحظات يومية تفقد تدهور نزيف مبكر تماماً في هذه الأثناء.' },
      { en: 'Temperature alone cannot detect neurological bleeding signs.', ar: 'حرارة وحدها لا تكشف علامات نزيف عصبي.' },
      { en: 'Weekly bloods are irrelevant to immediate post-thrombolysis monitoring.', ar: 'دم أسبوعي لا علاقة له بمراقبة ما بعد حل خثرة فورية.' },
    ],
  },
  'q-L18-024-06': {
    vignette: { en: 'Sudden drowsiness and vomiting interrupt thrombolysis infusion administration.', ar: 'نعاس وقيء مفاجئان يقطعان إعطاء تسريب حل خثرة.' },
    optionRationales: [
      { en: 'Continuing infusion may enlarge intracranial haemorrhage catastrophically meanwhile.', ar: 'استمرار تسريب قد يكبر نزيفاً داخل قحف كارثياً في هذه الأثناء.' },
      { en: 'Head lowering alone ignores possible haemorrhage and airway.', ar: 'خفض رأس وحده يتجاهل نزيفاً محتملاً ومجرى هواء.' },
      { en: 'Oral fluids risk aspiration in a drowsy patient.', ar: 'سوائل فموية تخاطر شفطاً عند مريض نعسان.' },
      { en: 'Correct — stop infusion, protect airway, check glucose and escalate immediately.', ar: 'صحيح — أوقف تسريباً واحم مجرى وافحص جلوكوزاً وصعّد فوراً.' },
    ],
  },
  'q-L18-024-07': {
    vignette: { en: 'Unilateral face and arm weakness appears with clear consciousness.', ar: 'ضعف وجه وذراع أحادي يظهر بوعي صاف.' },
    optionRationales: [
      { en: 'Glucose-responsive confusion indicates hypoglycaemia mimic rather than stroke.', ar: 'ارتباك مستجيب جلوكوزاً يدل محاكاة نقص سكر بدل سكتة.' },
      { en: 'Sweating tremor relieved food is classic hypoglycaemia pattern.', ar: 'تعرق ورعشة يخففها طعام نمط نقص سكر كلاسيكي.' },
      { en: 'Correct — sudden focal unilateral deficits with preserved consciousness typify stroke.', ar: 'صحيح — عجز بؤري أحادي مفاجئ ووعي محفوظ يميزان سكتة.' },
      { en: 'Bilateral weakness with hunger suggests systemic metabolic cause.', ar: 'ضعف ثنائي وجوع يوحيان سبباً استقلابياً جهازياً.' },
    ],
  },
  'q-L18-024-08': {
    vignette: { en: 'Blood pressure runs high during acute ischaemic stroke.', ar: 'ضغط دم يجري مرتفعاً أثناء سكتة إقفارية حادة.' },
    optionRationales: [
      { en: 'Correct — salvageable penumbra perfusion depends on maintained arterial pressure.', ar: 'صحيح — تروية منطقة قابلة إنقاذ تعتمد ضغطاً شريانياً محفوظاً.' },
      { en: 'Fall prevention is unrelated to acute pressure targets.', ar: 'منع سقوط لا علاقة له بأهداف ضغط حادة.' },
      { en: 'Documentation ease never guides stroke pressure management.', ar: 'سهولة توثيق لا توجه إدارة ضغط سكتة أبداً.' },
      { en: 'Workload considerations cannot override brain perfusion needs.', ar: 'اعتبارات عبء عمل لا تتجاوز احتياجات تروية دماغ.' },
    ],
  },
  'q-L18-024-09': {
    vignette: { en: 'A patient wakes with weakness unseen since previous evening.', ar: 'مريض يستيقظ بضعف غير مرئي منذ مساء سابق.' },
    optionRationales: [
      { en: 'Discovery time overstates recency and may falsely permit treatment.', ar: 'وقت اكتشاف يبالغ حداثة وقد يسمح علاجاً خطأ.' },
      { en: 'Midnight is invented without evidence of wellness then.', ar: 'منتصف ليل مخترع دون دليل عافية حينها.' },
      { en: 'Correct — last known well the previous evening defines onset time.', ar: 'صحيح — آخر معرفة بخير مساء سابق يعرف وقت بداية.' },
      { en: 'Arrival time measures system delay, not stroke onset.', ar: 'وقت وصول يقيس تأخير نظام، لا بداية سكتة.' },
    ],
  },
  'q-L18-024-10': {
    vignette: { en: 'Facial weakness makes drinking spill from one mouth corner.', ar: 'ضعف وجه يجعل شرباً ينسكب من زاوية فم.' },
    optionRationales: [
      { en: 'Thin fluids aspirate most easily with impaired swallowing.', ar: 'سوائل رقيقة تُشفط بسهولة أكبر ببلع ضعيف.' },
      { en: 'Correct — nil by mouth until formal swallow screening protects airway.', ar: 'صحيح — لا شيء فموياً حتى فحص بلع رسمي يحمي مجرى.' },
      { en: 'Fast feeding increases aspiration and choking risk greatly.', ar: 'تغذية سريعة تزيد خطر شفط واختناق كثيراً.' },
      { en: 'Large sips overwhelm weak swallow coordination and airway protection.', ar: 'رشفات كبيرة تغمر تنسيق بلع ضعيف وحماية مجرى.' },
    ],
  },
  'q-L18-024-11': {
    vignette: { en: 'Thrombectomy transfer is arranged against a closing treatment window.', ar: 'نقل استئصال خثرة يرتب مقابل نافذة علاج تغلق.' },
    optionRationales: [
      { en: 'Discharge summaries do not affect thrombectomy eligibility speed.', ar: 'ملخصات خروج لا تؤثر سرعة أهلية استئصال خثرة.' },
      { en: 'Reduced monitoring risks deterioration unnoticed during urgent transfer.', ar: 'مراقبة منخفضة تخاطر تدهوراً غير ملحوظ أثناء نقل عاجل.' },
      { en: 'Routine test delays lose salvageable brain tissue hourly.', ar: 'تأخيرات فحص روتينية تفقد نسيج دماغ قابل إنقاذ ساعياً.' },
      { en: 'Correct — stability, exact times and family preparation maximise transfer benefit.', ar: 'صحيح — استقرار وأوقات دقيقة وتحضير أسرة يعظم فائدة نقل.' },
    ],
  },
  'q-L18-024-12': {
    vignette: { en: 'Pinpoint pupils and slow breathing follow opioid use history.', ar: 'حدقتان نقطيتان وتنفس بطيء يتبعان تاريخ استخدام أفيون.' },
    optionRationales: [
      { en: 'Unilateral weakness is a focal stroke sign classically.', ar: 'ضعف أحادي علامة سكتة بؤرية كلاسيكياً.' },
      { en: 'Facial droop suggests focal neurological lesion until excluded.', ar: 'تدلي وجه يوحي آفة عصبية بؤرية حتى استبعاد.' },
      { en: 'Correct — opioid triad indicates reversible toxicity needing immediate treatment first.', ar: 'صحيح — ثلاثي أفيون يدل سمية قابلة عكس تحتاج علاجاً فورياً أولاً.' },
      { en: 'Expressive aphasia localises dominant hemisphere stroke injury typically.', ar: 'حبسة تعبيرية تحدد إصابة سكتة نصف مهيمن عادة.' },
    ],
  },
  // quiz-NV-L18-025 — Integrated Reasoning
  'q-L18-025-01': {
    vignette: { en: 'Postoperative opioid doses accumulate and drowsiness deepens gradually overnight.', ar: 'جرعات أفيون بعد جراحة تتراكم ونعاس يعمق تدريجياً ليلاً.' },
    optionRationales: [
      { en: 'Correct — sedation rises before rate falls; scoring both catches depression early.', ar: 'صحيح — تخدير يرتفع قبل هبوط معدل؛ قياسهما يلتقط اكتئاباً مبكراً.' },
      { en: 'Pressure and temperature miss early opioid respiratory depression.', ar: 'ضغط وحرارة يفقدان اكتئاب تنفس أفيوني مبكراً.' },
      { en: 'Pain relief can coexist dangerous sedation and hypoventilation.', ar: 'راحة ألم قد تتعايش تخديراً خطيراً ونقص تهوية.' },
      { en: 'Urine output does not warn respiratory depression timing.', ar: 'إخراج بول لا ينذر توقيت اكتئاب تنفس.' },
    ],
  },
  'q-L18-025-02': {
    vignette: { en: 'Blood pressure falls unexpectedly hours after major abdominal surgery.', ar: 'ضغط دم يهبط مفاجئاً ساعات بعد جراحة بطن كبرى.' },
    optionRationales: [
      { en: 'Pain usually raises pressure and heart rate together.', ar: 'ألم يرفع عادة ضغطاً ومعدل قلب معاً.' },
      { en: 'Postoperative hypotension is never assumed normal without exclusion.', ar: 'انخفاض ضغط بعد جراحة لا يُفترض طبيعياً دون استبعاد.' },
      { en: 'Correct — treat as possible bleeding until examination and tests exclude it.', ar: 'صحيح — عالج كنزيف محتمل حتى فحص وفحوص تستبعده.' },
      { en: 'Anxiety rarely causes sustained postoperative hypotension alone.', ar: 'قلق نادراً يسبب انخفاض ضغط مستمراً بعد جراحة وحده.' },
    ],
  },
  'q-L18-025-03': {
    vignette: { en: 'Cool peripheries and tachycardia precede pressure collapse after bleeding.', ar: 'أطراف باردة وتسارع قلب يسبقان انهيار ضغط بعد نزيف.' },
    optionRationales: [
      { en: 'Bradycardia with warmth suggests vagal or neurogenic causes.', ar: 'بطء قلب ودفء يوحيان أسباباً مبهمية أو عصبية.' },
      { en: 'Appetite changes do not signal compensated haemorrhage physiology.', ar: 'تغيرات شهية لا تنذر فسيولوجيا نزيف معوض.' },
      { en: 'Correct — compensatory tachycardia, vasoconstriction and oliguria precede pressure fall.', ar: 'صحيح — تسارع تعويضي وتضيق أوعية وقلة بول تسبق هبوط ضغط.' },
      { en: 'Pain improvement may mask bleeding rather than exclude.', ar: 'تحسن ألم قد يخفي نزيفاً بدلاً من استبعاده.' },
    ],
  },
  'q-L18-025-04': {
    vignette: { en: 'Incision pain stops deep breathing and coughing exercises today.', ar: 'ألم شق يوقف تمارين تنفس عميق وسعال اليوم.' },
    optionRationales: [
      { en: 'Forcing exercises through pain fails and splints breathing.', ar: 'فرض تمارين عبر ألم يفشل ويجبس تنفساً.' },
      { en: 'Restricting mobilisation promotes atelectasis, thrombosis and deconditioning complications.', ar: 'تقييد حركة يعزز انخماصاً وخثاراً ومضاعفات ضعف تكييف.' },
      { en: 'Correct — prescribed analgesia first enables breathing exercises and early mobilisation.', ar: 'صحيح — تسكين موصوف أولاً يتيح تمارين تنفس وحركة مبكرة.' },
      { en: 'Withholding fluids worsens perfusion without improving breathing mechanics.', ar: 'حجب سوائل يزيد تروية سوءاً دون تحسين ميكانيكا تنفس.' },
    ],
  },
  'q-L18-025-05': {
    vignette: { en: 'Fever, wound pain and discharge emerge several days postoperatively.', ar: 'حمى وألم جرح وإفراز تظهر أياماً عدة بعد جراحة.' },
    optionRationales: [
      { en: 'First-hour fever reflects atelectasis or transfusion reactions usually.', ar: 'حمى ساعة أولى تعكس انخماصاً أو تفاعلات نقل عادة.' },
      { en: 'Many wound infections declare before hospital discharge occurs.', ar: 'عدوى جروح كثيرة تعلن قبل حدوث خروج مستشفى.' },
      { en: 'Late presentation happens, but typical timing is earlier.', ar: 'عرض متأخر يحدث، لكن توقيتاً نموذجياً أبكر.' },
      { en: 'Correct — surgical site infection typically appears in the first several days.', ar: 'صحيح — عدوى موقع جراحي تظهر عادة أياماً عدة أولى.' },
    ],
  },
  'q-L18-025-06': {
    vignette: { en: 'Discharge teaching covers complications arising after returning home.', ar: 'تعليم خروج يغطي مضاعفات تنشأ بعد عودة بيت.' },
    optionRationales: [
      { en: 'Correct — venous thromboembolism often peaks after discharge; teach warning signs.', ar: 'صحيح — انصمام خثاري وريدي يبلغ ذروة بعد خروج غالباً؛ علم علامات تحذير.' },
      { en: 'Laryngospasm is an immediate anaesthetic recovery complication only.', ar: 'تشنج حنجرة مضاعفة تعاف تخدير فورية فقط.' },
      { en: 'Anaesthetic awareness concerns intraoperative experience, not home complications.', ar: 'وعي تخدير يخص تجربة أثناء جراحة، لا مضاعفات بيت.' },
      { en: 'Surgical counts are theatre safety processes, not discharge symptoms.', ar: 'عد جراحي عمليات سلامة مسرح، لا أعراض خروج.' },
    ],
  },
  'q-L18-025-07': {
    vignette: { en: 'Shallow breathing and immobility threaten postoperative lung collapse.', ar: 'تنفس ضحل وسكون يهددان انهيار رئة بعد جراحة.' },
    optionRationales: [
      { en: 'Flat stillness promotes alveolar collapse and secretion retention.', ar: 'سكون مسطح يعزز انهيار أسناخ واحتباس إفرازات.' },
      { en: 'Correct — deep breathing, early mobilisation and analgesia reopen collapsed alveoli.', ar: 'صحيح — تنفس عميق وحركة مبكرة وتسكين تعيد فتح أسناخ منهارة.' },
      { en: 'Fluid restriction thickens secretions and worsens perfusion meanwhile.', ar: 'تقييد سوائل يسمك إفرازات ويزيد تروية سوءاً في هذه الأثناء.' },
      { en: 'Avoiding spirometry removes a useful lung expansion aid.', ar: 'تجنب قياس تنفس يزيل وسيلة توسع رئة مفيدة.' },
    ],
  },
  'q-L18-025-08': {
    vignette: { en: 'Fresh blood suddenly floods a postoperative drain within an hour.', ar: 'دم طازج يغمر فجأة مصرفاً بعد جراحة خلال ساعة.' },
    optionRationales: [
      { en: 'Waiting shift end risks exsanguination without senior review.', ar: 'انتظار نهاية وردية يخاطر نزيفاً مميتاً دون مراجعة أكبر.' },
      { en: 'Correct — escalate immediately with observations and assess bleeding signs.', ar: 'صحيح — صعّد فوراً بملاحظات وقيّم علامات نزيف.' },
      { en: 'Clamping hides blood loss and causes internal accumulation.', ar: 'مشبك يخفي فقد دم ويسبب تراكماً داخلياً.' },
      { en: 'Vigorous milking dislodges clots and worsens bleeding potentially.', ar: 'حلب قوي يزيح جلطات ويزيد نزيفاً محتملاً.' },
    ],
  },
  'q-L18-025-09': {
    vignette: { en: 'Enhanced recovery aims to restore function sooner after surgery.', ar: 'تعاف معزز يهدف استعادة وظيفة أسرع بعد جراحة.' },
    optionRationales: [
      { en: 'Prolonged bed rest causes deconditioning, thrombosis and atelectasis.', ar: 'راحة سرير مطولة تسبب ضعف تكييف وخثاراً وانخماصاً.' },
      { en: 'Routine starvation delays healing and gut function recovery.', ar: 'تجويع روتيني يؤخر شفاء وتعاف وظيفة أمعاء.' },
      { en: 'Correct — early intake, mobilisation and device removal define enhanced recovery.', ar: 'صحيح — تناول وحركة وإزالة أجهزة مبكرة تعرف تعافياً معززاً.' },
      { en: 'Delayed mobilisation increases complications enhanced recovery seeks preventing.', ar: 'حركة مؤخرة تزيد مضاعفات يسعى تعاف معزز منعها.' },
    ],
  },
  'q-L18-025-10': {
    vignette: { en: 'Calf pain and sudden breathlessness strike days after surgery.', ar: 'ألم ساق وضيق نفس مفاجئ يضربان أياماً بعد جراحة.' },
    optionRationales: [
      { en: 'Massaging calf can dislodge clot toward pulmonary circulation.', ar: 'تدليك ساق قد يزيح جلطة نحو دورة رئوية.' },
      { en: 'Heat and tomorrow reassessment delay life-threatening embolism treatment.', ar: 'حرارة وإعادة تقييم غداً تؤخران علاج انصمام مهدد حياة.' },
      { en: 'Vigorous exercise may embolise clot and worsen hypoxia.', ar: 'تمرين قوي قد يصم جلطة ويزيد نقص أكسجين.' },
      { en: 'Correct — urgent thromboembolism escalation, stillness and oxygen to target.', ar: 'صحيح — تصعيد انصمام خثاري عاجل وسكون وأكسجين لهدف.' },
    ],
  },
  'q-L18-025-11': {
    vignette: { en: 'Leg movement remains absent long beyond expected spinal resolution.', ar: 'حركة ساق تبقى غائبة طويلاً يتجاوز زوال شوكي متوقع.' },
    optionRationales: [
      { en: 'Mild injection-site discomfort is common and usually benign.', ar: 'انزعاج موقع حقن خفيف شائع وحميد عادة.' },
      { en: 'Correct — prolonged block with new numbness may indicate haematoma or nerve injury.', ar: 'صحيح — حصر مطول وخدر جديد قد يدلان ورماً دموياً أو إصابة عصب.' },
      { en: 'Postoperative sleepiness alone rarely indicates spinal complications specifically.', ar: 'نعاس بعد جراحة وحده نادراً يدل مضاعفات شوكية تحديداً.' },
      { en: 'Mild thirst reflects fasting and fluid shifts commonly.', ar: 'عطش خفيف يعكس صياماً وتحولات سوائل عادة.' },
    ],
  },
  'q-L18-025-12': {
    vignette: { en: 'Hidden fluid shifts follow major surgery despite stable charts.', ar: 'تحولات سوائل خفية تتبع جراحة كبرى رغم مخططات مستقرة.' },
    optionRationales: [
      { en: 'Billing calculations never drive clinical fluid balance recording.', ar: 'حسابات فوترة لا تقود تسجيل توازن سوائل سريرياً أبداً.' },
      { en: 'Urine output is valuable precisely when recorded accurately.', ar: 'إخراج بول قيم تحديداً عندما يسجل بدقة.' },
      { en: 'Accurate balance increases documentation because assessment needs it.', ar: 'توازن دقيق يزيد توثيقاً لأن تقييماً يحتاجه.' },
      { en: 'Correct — invisible third-space losses mask hypovolaemia or overload without records.', ar: 'صحيح — خسائر حيز ثالث غير مرئية تخفي نقص حجم أو حملاً زائداً دون سجلات.' },
    ],
  },
};
