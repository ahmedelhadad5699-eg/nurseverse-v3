/**
 * Phase 115 question depth, batch 115 — quiz-NV-L02-011 (The Central Nervous System: Brain Structure and Function), quiz-NV-L02-012 (The Spinal Cord and Spinal Reflexes), quiz-NV-L02-013 (The Peripheral Nervous System: Somatic and Autonomic Divisions), quiz-NV-L02-014 (The Autonomic Nervous System: Sympathetic and Parasympathetic Control), quiz-NV-L02-015 (Sensory Systems: Vision, Hearing and Touch), quiz-NV-L02-016 (The Cardiovascular System: Heart Structure and the Cardiac Cycle).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH115_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L02-011 — The Central Nervous System: Brain Structure and Function
  'q-L02-011-01': {
    vignette: { en: 'A patient with normal eyes cannot see after a head injury.', ar: 'مريض بعينين طبيعيتين لا يستطيع الرؤية بعد إصابة رأس.' },
    optionRationales: [
      { en: 'Correct — occipital lobe at the back processes visual input.', ar: 'صحيح — فص قذالي في الخلف يعالج إدخالاً بصرياً.' },
      { en: 'Temporal lobe handles hearing, memory and language comprehension mainly.', ar: 'فص صدغي يعالج سمعاً وذاكرة وفهم لغة أساساً.' },
      { en: 'Frontal lobe governs planning, personality and voluntary movement.', ar: 'فص جبهي يحكم تخطيطاً وشخصية وحركة إرادية.' },
      { en: 'Parietal lobe integrates touch, position and spatial awareness.', ar: 'فص جداري يدمج لمساً ووضعاً ووعياً مكانياً.' },
    ],
  },
  'q-L02-011-02': {
    vignette: { en: 'Brainstem injury threatens breathing and heart rate control directly.', ar: 'إصابة جذع دماغ تهدد تحكم تنفس ومعدل قلب مباشرة.' },
    optionRationales: [
      { en: 'Thalamus relays sensory signals toward the cortex.', ar: 'مهاد يرحل إشارات حسية نحو قشرة.' },
      { en: 'Cerebellum coordinates movement and balance, not vital centres.', ar: 'مخيخ ينسق حركة وتوازناً لا مراكز حيوية.' },
      { en: 'Correct — medulla contains respiratory and cardiovascular control centres.', ar: 'صحيح — نخاع مستطيل يحوي مراكز تحكم تنفس وقلب وأوعية.' },
      { en: 'Corpus callosum connects hemispheres and drives no vital function.', ar: 'جسم ثفني يصل نصفي كرة ولا يقود وظيفة حيوية.' },
    ],
  },
  'q-L02-011-03': {
    vignette: { en: 'A patient gait is wide-based and unsteady after cerebellar damage.', ar: 'مشية مريض واسعة القاعدة وغير ثابتة بعد ضرر مخيخي.' },
    optionRationales: [
      { en: 'Vision loss points to occipital lobe or optic pathways.', ar: 'فقد رؤية يشير لفص قذالي أو مسارات بصرية.' },
      { en: 'Memory problems implicate temporal structures more than cerebellum.', ar: 'مشاكل ذاكرة تتضمن بنى صدغية أكثر من مخيخ.' },
      { en: 'Hearing loss involves ear or temporal auditory areas.', ar: 'فقد سمع يتضمن أذناً أو مناطق سمعية صدغية.' },
      { en: 'Correct — cerebellar damage causes ataxia with uncoordinated, unsteady movement.', ar: 'صحيح — ضرر مخيخي يسبب رنحاً بحركة غير منسقة وغير ثابتة.' },
    ],
  },
  'q-L02-011-04': {
    vignette: { en: 'A bystander uses a rapid stroke recognition screen.', ar: 'يستخدم شاهد فحص تعرف سكتة سريعاً.' },
    optionRationales: [
      { en: 'Correct — F stands for face drooping in the FAST screen.', ar: 'صحيح — F تعني تدلي وجه في فحص FAST.' },
      { en: 'Fever is not part of this stroke screen.', ar: 'حمى ليست جزءاً من فحص سكتة هذا.' },
      { en: 'Fatigue is nonspecific and not a FAST element.', ar: 'إرهاق غير نوعي وليس عنصر FAST.' },
      { en: 'Fainting suggests other causes and is not the F.', ar: 'إغماء يشير لأسباب أخرى وليس F.' },
    ],
  },
  'q-L02-011-05': {
    vignette: { en: 'Imaging shows a stroke in the left cerebral hemisphere.', ar: 'تصوير يظهر سكتة في نصف كرة دماغي أيسر.' },
    optionRationales: [
      { en: 'Correct — motor fibres cross, so left stroke weakens the right side.', ar: 'صحيح — ألياف حركية تتقاطع فسكتة يسرى تضعف جانباً أيمن.' },
      { en: 'Same-side weakness would occur only below fibre crossing points.', ar: 'ضعف جانب نفسه يحدث فقط أسفل نقاط تقاطع ألياف.' },
      { en: 'Vision loss patterns differ and are not single-eye only here.', ar: 'أنماط فقد رؤية تختلف وليست عيناً واحدة فقط هنا.' },
      { en: 'Hemisphere stroke commonly causes clear motor deficit opposite.', ar: 'سكتة نصف كرة تسبب عادة عجزاً حركياً واضحاً مقابلاً.' },
    ],
  },
  'q-L02-011-06': {
    vignette: { en: 'Speech flows fluently but makes no sense, with poor understanding.', ar: 'كلام يتدفق بطلاقة لكن بلا معنى مع فهم ضعيف.' },
    optionRationales: [
      { en: 'Broca damage gives halting effortful speech, comprehension preserved.', ar: 'ضرر بروكا يعطي كلاماً متقطعاً مجهداً وفهماً محفوظاً.' },
      { en: 'Correct — Wernicke damage causes fluent meaningless speech and poor comprehension.', ar: 'صحيح — ضرر فيرنيكه يسبب كلاماً طليقاً بلا معنى وفهماً ضعيفاً.' },
      { en: 'Occipital cortex processes vision, not language comprehension.', ar: 'قشرة قذالية تعالج رؤية لا فهم لغة.' },
      { en: 'Cerebellar vermis coordinates trunk movement, not speech meaning.', ar: 'دودة مخيخية تنسق حركة جذع لا معنى كلام.' },
    ],
  },
  'q-L02-011-07': {
    vignette: { en: 'An awake suspected stroke patient asks for a drink of water.', ar: 'مريض سكتة مشتبه مستيقظ يطلب شربة ماء.' },
    optionRationales: [
      { en: 'A test sip can still be aspirated into lungs.', ar: 'رشفة فحص قد تُشفط أيضاً للرئتين.' },
      { en: 'Correct — nil by mouth until a trained swallow screen is completed.', ar: 'صحيح — لا شيء بالفم حتى يكتمل فحص بلع مدرب.' },
      { en: 'Thickened fluids are prescribed after assessment, not routinely before.', ar: 'سوائل مثخنة توصف بعد تقييم لا روتينياً قبله.' },
      { en: 'A full glass greatly increases aspiration risk before screening.', ar: 'كوب كامل يزيد خطر شفط كثيراً قبل فحص.' },
    ],
  },
  'q-L02-011-08': {
    vignette: { en: 'The team asks exactly when stroke symptoms first began.', ar: 'يسأل فريق متى بدأت أعراض سكتة بالضبط.' },
    optionRationales: [
      { en: 'Onset time drives treatment eligibility, not billing.', ar: 'وقت بدء يقود أهلية علاج لا فوترة.' },
      { en: 'Diet decisions follow swallow screening, not onset timing.', ar: 'قرارات غذاء تتبع فحص بلع لا توقيت بدء.' },
      { en: 'Urine colour has no link to stroke onset time.', ar: 'لون بول لا صلة له بوقت بدء سكتة.' },
      { en: 'Correct — clot treatment eligibility depends on time since onset.', ar: 'صحيح — أهلية علاج جلطة تعتمد على وقت منذ بدء.' },
    ],
  },
  'q-L02-011-09': {
    vignette: { en: 'Weakness and speech difficulty could be stroke or a mimic.', ar: 'ضعف وصعوبة كلام قد يكونان سكتة أو مقلداً.' },
    optionRationales: [
      { en: 'Hypoglycaemia does not automatically forbid clot treatment decisions.', ar: 'نقص سكر لا يمنع تلقائياً قرارات علاج جلطة.' },
      { en: 'Low glucose does not cause most brain haemorrhages.', ar: 'سكر منخفض لا يسبب معظم نزيف دماغ.' },
      { en: 'Correct — hypoglycaemia mimics stroke focal signs and reverses quickly.', ar: 'صحيح — نقص سكر يقلد علامات سكتة بؤرية وينعكس بسرعة.' },
      { en: 'Myelin damage is not how low glucose mimics stroke.', ar: 'ضرر ميالين ليس كيفية تقليد سكر منخفض لسكتة.' },
    ],
  },
  'q-L02-011-10': {
    vignette: { en: 'Brain perfusion pressure is calculated from arterial and intracranial pressures.', ar: 'يُحسب ضغط تروية دماغ من ضغطي شرياني وداخل جمجمة.' },
    optionRationales: [
      { en: 'Adding pressures together is not how perfusion pressure works.', ar: 'جمع ضغطين معاً ليس كيفية عمل ضغط تروية.' },
      { en: 'Arterial pressure alone ignores pressure opposing brain inflow.', ar: 'ضغط شرياني وحده يتجاهل ضغطاً يعاكس تدفق دماغ.' },
      { en: 'Correct — subtracting intracranial pressure leaves dangerously low perfusion risking ischaemia.', ar: 'صحيح — طرح ضغط داخل جمجمة يترك تروية منخفضة خطيراً تخاطر بإقفار.' },
      { en: 'Intracranial pressure alone is not the perfusion pressure.', ar: 'ضغط داخل جمجمة وحده ليس ضغط تروية.' },
    ],
  },
  'q-L02-011-11': {
    vignette: { en: 'Fever and high glucose accompany an evolving stroke.', ar: 'حمى وسكر مرتفع يرافقان سكتة متطورة.' },
    optionRationales: [
      { en: 'Raised metabolism harms vulnerable penumbra, never protects it.', ar: 'أيض مرتفع يؤذي منطقة شبه ظل هشة لا يحميها أبداً.' },
      { en: 'Fever and glucose affect brain outcome, not kidneys only.', ar: 'حمى وسكر يؤثران على نتيجة دماغ لا كلى فقط.' },
      { en: 'Both clearly worsen stroke outcome if untreated.', ar: 'كلاهما يزيد نتيجة سكتة سوءاً بوضوح دون علاج.' },
      { en: 'Correct — extra metabolic demand and acidosis enlarge penumbral damage.', ar: 'صحيح — طلب أيضي إضافي وحماض يكبران ضرر شبه ظل.' },
    ],
  },
  'q-L02-011-12': {
    vignette: { en: 'A stroke patient consciousness falls with vomiting and severe headache.', ar: 'ينخفض وعي مريض سكتة مع قيء وصداع شديد.' },
    optionRationales: [
      { en: 'Mild therapy fatigue is expected and not an emergency.', ar: 'إرهاق علاج خفيف متوقع وليس طارئاً.' },
      { en: 'Correct — falling consciousness with vomiting suggests bleeding or raised pressure.', ar: 'صحيح — انخفاض وعي مع قيء يشير لنزيف أو ضغط مرتفع.' },
      { en: 'Poor appetite alone needs routine review, not urgent escalation.', ar: 'شهية ضعيفة وحدها تحتاج مراجعة روتينية لا تصعيداً عاجلاً.' },
      { en: 'Extra pillows are comfort requests without emergency significance.', ar: 'وسائد إضافية طلبات راحة دون أهمية طارئة.' },
    ],
  },
  // quiz-NV-L02-012 — The Spinal Cord and Spinal Reflexes
  'q-L02-012-01': {
    vignette: { en: 'Motor neuron cell bodies cluster in one horn of the cord.', ar: 'تتجمع أجسام خلايا عصبونات حركية في قرن واحد من حبل.' },
    optionRationales: [
      { en: 'Dorsal horn receives and processes sensory input.', ar: 'قرن ظهري يتلقى ويعالج إدخالاً حسياً.' },
      { en: 'Central canal carries cerebrospinal fluid through the cord.', ar: 'قناة مركزية تحمل سائلاً دماغياً شوكياً عبر حبل.' },
      { en: 'Dorsal columns carry position and vibration signals upward.', ar: 'أعمدة ظهرية تحمل إشارات وضع واهتزاز لأعلى.' },
      { en: 'Correct — ventral horn holds motor neuron bodies sending axons outward.', ar: 'صحيح — قرن بطني يحمل أجسام عصبونات حركية ترسل محاور للخارج.' },
    ],
  },
  'q-L02-012-02': {
    vignette: { en: 'A reflex signal travels from receptor to muscle response.', ar: 'تسافر إشارة منعكس من مستقبل لاستجابة عضلة.' },
    optionRationales: [
      { en: 'This reverses the arc, starting at the effector.', ar: 'هذا يعكس قوساً بادئاً عند مؤثر.' },
      { en: 'Integration cannot precede receptor detection of stimulus.', ar: 'دمج لا يمكن أن يسبق اكتشاف مستقبل لمنبه.' },
      { en: 'Motor output before sensory input breaks reflex sequence.', ar: 'مخرج حركي قبل إدخال حسي يكسر تسلسل منعكس.' },
      { en: 'Correct — receptor, sensory neuron, centre, motor neuron, then effector.', ar: 'صحيح — مستقبل فعصبون حسي فمركز فعصبون حركي ثم مؤثر.' },
    ],
  },
  'q-L02-012-03': {
    vignette: { en: 'A lumbar puncture needle enters low in the back.', ar: 'تدخل إبرة بزل قطني منخفضاً في ظهر.' },
    optionRationales: [
      { en: 'Correct — cord ends higher, leaving fluid sac with floating roots below.', ar: 'صحيح — حبل ينتهي أعلى تاركاً كيس سائل بجذور عائمة أسفل.' },
      { en: 'Cord is absent at puncture level, not thickest there.', ar: 'حبل غائب عند مستوى بزل لا أسمك هناك.' },
      { en: 'Meninges continue forming the sac being entered.', ar: 'سحايا تستمر مشكلة كيساً يُدخل.' },
      { en: 'Brain sits in skull, far above lumbar puncture site.', ar: 'دماغ في جمجمة بعيداً فوق موقع بزل قطني.' },
    ],
  },
  'q-L02-012-04': {
    vignette: { en: 'High cord injury threatens the main breathing muscle.', ar: 'إصابة حبل عالية تهدد عضلة تنفس رئيسية.' },
    optionRationales: [
      { en: 'Thoracic roots supply trunk muscles, not diaphragm.', ar: 'جذور صدرية تغذي عضلات جذع لا حجاباً حاجزاً.' },
      { en: 'Correct — phrenic nerve from cervical roots supplies the diaphragm.', ar: 'صحيح — عصب حجابي من جذور عنقية يغذي حجاباً حاجزاً.' },
      { en: 'Lumbar roots supply legs and lower trunk.', ar: 'جذور قطنية تغذي ساقين وجذعاً سفلياً.' },
      { en: 'Sacral roots govern bladder, bowel and perineum mainly.', ar: 'جذور عجزية تحكم مثانة وأمعاء وعجاناً أساساً.' },
    ],
  },
  'q-L02-012-05': {
    vignette: { en: 'Tapping the patellar tendon makes the lower leg kick.', ar: 'طرق وتر رضفة يجعل ساقاً سفلية تركل.' },
    optionRationales: [
      { en: 'Cough reflex protects airways from irritants.', ar: 'منعكس سعال يحمي مجاري هوائية من مهيجات.' },
      { en: 'Correct — tendon tap stretches spindles triggering a stretch reflex contraction.', ar: 'صحيح — طرق وتر يمد مغازل مثيراً انقباض منعكس مد.' },
      { en: 'Withdrawal pulls limb away from painful stimulus.', ar: 'انسحاب يسحب طرفاً بعيداً عن منبه مؤلم.' },
      { en: 'Pupillary reflex constricts pupil to bright light.', ar: 'منعكس حدقة يقبض حدقة لضوء ساطع.' },
    ],
  },
  'q-L02-012-06': {
    vignette: { en: 'A high cord injury patient develops pounding headache and flushing.', ar: 'مريض إصابة حبل عالية يطور صداعاً نابضاً واحمراراً.' },
    optionRationales: [
      { en: 'Lying flat raises pressure further in autonomic dysreflexia.', ar: 'استلقاء مسطح يرفع ضغطاً أكثر في خلل انعكاس ذاتي.' },
      { en: 'Extra fluids do not remove the triggering stimulus.', ar: 'سوائل إضافية لا تزيل منبهاً مثيراً.' },
      { en: 'Correct — sitting upright, loosening clothing and finding triggers lowers pressure.', ar: 'صحيح — جلوس منتصب وتخفيف ملابس وإيجاد مثيرات يخفض ضغطاً.' },
      { en: 'Hot drink delays emergency trigger removal.', ar: 'مشروب ساخن يؤخر إزالة مثير طارئة.' },
    ],
  },
  'q-L02-012-07': {
    vignette: { en: 'Cervical trauma brings low pressure, slow pulse and warm dry skin.', ar: 'صدمة عنقية تجلب ضغطاً منخفضاً ونبضاً بطيئاً وجلداً دافئاً جافاً.' },
    optionRationales: [
      { en: 'Bleeding shock usually gives fast pulse and cold skin.', ar: 'صدمة نزيف تعطي عادة نبضاً سريعاً وجلداً بارداً.' },
      { en: 'Septic shock typically shows fever and fast pulse.', ar: 'صدمة إنتانية تظهر عادة حمى ونبضاً سريعاً.' },
      { en: 'Correct — lost sympathetic tone causes vasodilation with unopposed vagal slowing.', ar: 'صحيح — فقد توتر ودي يسبب توسع أوعية مع إبطاء مبهم غير معاكس.' },
      { en: 'Anaphylaxis adds airway swelling, wheeze and allergen exposure.', ar: 'تأق يضيف تورم مجرى هواء وصفيراً وتعرضاً لمحسس.' },
    ],
  },
  'q-L02-012-08': {
    vignette: { en: 'Half the cord is injured on the right side.', ar: 'نصف حبل مصاب في جانب أيمن.' },
    optionRationales: [
      { en: 'Hemisection spares pathways on the opposite side partly.', ar: 'قطع نصف يحمي مسارات جانب مقابل جزئياً.' },
      { en: 'Correct — same-side weakness and position loss, opposite pain and temperature loss.', ar: 'صحيح — ضعف وفقد وضع جانب نفسه وفقد ألم وحرارة مقابل.' },
      { en: 'Pain fibres cross early, so loss appears opposite.', ar: 'ألياف ألم تتقاطع مبكراً فيظهر فقد مقابلاً.' },
      { en: 'Motor fibres cross in medulla, so weakness is same-side.', ar: 'ألياف حركية تتقاطع في نخاع مستطيل فضعف جانب نفسه.' },
    ],
  },
  'q-L02-012-09': {
    vignette: { en: 'Reflexes are absent with flaccid wasting weakness.', ar: 'منعكسات غائبة مع ضعف رخو ضامر.' },
    optionRationales: [
      { en: 'Upper motor lesions give spasticity and brisk reflexes.', ar: 'آفات حركية علوية تعطي تشنجاً ومنعكسات نشطة.' },
      { en: 'Wasting with absent reflexes is pathological, not normal ageing.', ar: 'ضمور مع منعكسات غائبة مرضي لا شيخوخة طبيعية.' },
      { en: 'Cerebellar lesions cause incoordination with normal reflex patterns.', ar: 'آفات مخيخية تسبب عدم تنسيق بأنماط منعكس طبيعية.' },
      { en: 'Correct — lower motor neuron loss removes final path to muscle.', ar: 'صحيح — فقد عصبون حركي سفلي يزيل طريقاً أخيراً لعضلة.' },
    ],
  },
  'q-L02-012-10': {
    vignette: { en: 'A suspected cervical injury patient must be transferred safely.', ar: 'يجب نقل مريض إصابة عنقية مشتبهة بأمان.' },
    optionRationales: [
      { en: 'Flexing neck risks worsening an unstable cord injury.', ar: 'ثني رقبة يخاطر بزيادة إصابة حبل غير مستقرة.' },
      { en: 'Sitting up unaided moves the injured spine dangerously.', ar: 'جلوس دون مساعدة يحرك عموداً مصاباً بخطورة.' },
      { en: 'Correct — in-line stabilisation and coordinated log roll protect the cord.', ar: 'صحيح — تثبيت بمحاذاة ودحرجة جذع منسقة يحميان حبلاً.' },
      { en: 'Twisting shoulders against hips rotates the injured spine.', ar: 'لف أكتاف ضد وركين يدير عموداً مصاباً.' },
    ],
  },
  'q-L02-012-11': {
    vignette: { en: 'Vital capacity falls and cough weakens after cervical injury.', ar: 'تنخفض سعة حيوية ويضعف سعال بعد إصابة عنقية.' },
    optionRationales: [
      { en: 'Correct — close respiratory monitoring and early escalation anticipate ventilatory failure.', ar: 'صحيح — مراقبة تنفس قريبة وتصعيد مبكر يتوقعان فشل تهوية.' },
      { en: 'Bed rest alone ignores ascending cord oedema risk.', ar: 'راحة سرير وحدها تتجاهل خطر وذمة حبل صاعدة.' },
      { en: 'Reducing oxygen worsens hypoxia in weakening breathing.', ar: 'تقليل أكسجين يزيد نقص أكسجة في تنفس ضعيف.' },
      { en: 'Fluid restriction does not support failing respiratory muscles.', ar: 'تقييد سوائل لا يدعم عضلات تنفس فاشلة.' },
    ],
  },
  'q-L02-012-12': {
    vignette: { en: 'Sensation is tested in strips of skin to localise injury.', ar: 'يُفحص إحساس في شرائط جلد لتحديد إصابة.' },
    optionRationales: [
      { en: 'Correct — dermatomes map each spinal nerve skin territory for localisation.', ar: 'صحيح — قطاعات جلدية ترسم منطقة جلد كل عصب شوكي للتحديد.' },
      { en: 'Myotomes map muscle groups, not skin sensation strips.', ar: 'قطاعات عضلية ترسم مجموعات عضلات لا شرائط إحساس جلد.' },
      { en: 'Meninges cover cord and give no sensory map.', ar: 'سحايا تغطي حبلاً ولا تعطي خريطة حسية.' },
      { en: 'Ventricles hold brain fluid, unrelated to skin testing.', ar: 'بطينات تحمل سائل دماغ لا علاقة لها بفحص جلد.' },
    ],
  },
  // quiz-NV-L02-013 — The Peripheral Nervous System: Somatic and Autonomic Divisions
  'q-L02-013-01': {
    vignette: { en: 'A student counts nerve pairs leaving the brain.', ar: 'يعد طالب أزواج أعصاب تغادر دماغاً.' },
    optionRationales: [
      { en: 'Eight pairs does not match cranial nerve anatomy.', ar: 'ثمانية أزواج لا تطابق تشريح أعصاب قحفية.' },
      { en: 'Correct — twelve pairs of cranial nerves leave the brain.', ar: 'صحيح — اثنا عشر زوجاً من أعصاب قحفية تغادر دماغاً.' },
      { en: 'Twenty-four counts individual nerves, not pairs.', ar: 'أربعة وعشرون تعد أعصاباً فردية لا أزواجاً.' },
      { en: 'Thirty-one pairs are spinal nerves from the cord.', ar: 'واحد وثلاثون زوجاً أعصاب شوكية من حبل.' },
    ],
  },
  'q-L02-013-02': {
    vignette: { en: 'Visual signals travel from retina toward the brain.', ar: 'تسافر إشارات بصرية من شبكية نحو دماغ.' },
    optionRationales: [
      { en: 'Hypoglossal nerve moves the tongue for speech and swallowing.', ar: 'عصب تحت لسان يحرك لساناً لكلام وبلع.' },
      { en: 'Olfactory nerve carries smell from nasal receptors.', ar: 'عصب شمي يحمل شماً من مستقبلات أنفية.' },
      { en: 'Facial nerve controls expression and some taste.', ar: 'عصب وجهي يتحكم بتعبير وبعض تذوق.' },
      { en: 'Correct — optic nerve carries vision from retina to brain.', ar: 'صحيح — عصب بصري يحمل رؤية من شبكية لدماغ.' },
    ],
  },
  'q-L02-013-03': {
    vignette: { en: 'One nerve slows heart and also serves swallowing and voice.', ar: 'عصب واحد يبطئ قلباً ويخدم أيضاً بلعاً وصوتاً.' },
    optionRationales: [
      { en: 'Trigeminal nerve carries face sensation and chewing muscles.', ar: 'عصب ثلاثي توائم يحمل إحساس وجه وعضلات مضغ.' },
      { en: 'Accessory nerve supplies neck and shoulder muscles.', ar: 'عصب إضافي يغذي عضلات رقبة وكتف.' },
      { en: 'Abducens nerve moves the eye outward laterally.', ar: 'عصب مبعد يحرك عيناً للخارج جانبياً.' },
      { en: 'Correct — vagus gives parasympathetic heart control plus pharynx and larynx.', ar: 'صحيح — مبهم يعطي تحكم قلب نظير ودي إضافة لبلعوم وحنجرة.' },
    ],
  },
  'q-L02-013-04': {
    vignette: { en: 'A patient deliberately moves skeletal muscles on command.', ar: 'يحرك مريض عضلات هيكلية عمداً عند أمر.' },
    optionRationales: [
      { en: 'Heart control is autonomic and involuntary, not somatic.', ar: 'تحكم قلب ذاتي ولا إرادي لا جسدي.' },
      { en: 'Correct — somatic system controls skeletal muscle voluntarily.', ar: 'صحيح — جهاز جسدي يتحكم بعضلات هيكلية إرادياً.' },
      { en: 'Glands are controlled by autonomic division instead.', ar: 'غدد يتحكم بها قسم ذاتي بدلاً من ذلك.' },
      { en: 'Somatic nerves are peripheral, outside central nervous system.', ar: 'أعصاب جسدية محيطية خارج جهاز عصبي مركزي.' },
    ],
  },
  'q-L02-013-05': {
    vignette: { en: 'Thumb, index and middle fingers tingle worse at night.', ar: 'إبهام وسبابة ووسطى تنمل أسوأ ليلاً.' },
    optionRationales: [
      { en: 'Correct — median nerve compression in carpal tunnel gives this distribution.', ar: 'صحيح — انضغاط عصب متوسط في نفق رسغي يعطي هذا توزيعاً.' },
      { en: 'Radial nerve affects back of hand and wrist extension.', ar: 'عصب كعبري يؤثر على ظهر يد ومد رسغ.' },
      { en: 'Ulnar nerve supplies little finger and inner hand.', ar: 'عصب زندي يغذي إصبعاً صغيراً ويداً داخلية.' },
      { en: 'Femoral nerve supplies front thigh and knee extension.', ar: 'عصب فخذي يغذي فخذاً أمامياً ومد ركبة.' },
    ],
  },
  'q-L02-013-06': {
    vignette: { en: 'A casted leg cannot lift the foot, with lateral numbness.', ar: 'ساق مجبسة لا تستطيع رفع قدم مع خدر جانبي.' },
    optionRationales: [
      { en: 'Femoral injury weakens knee extension, not foot lifting.', ar: 'إصابة فخذي تضعف مد ركبة لا رفع قدم.' },
      { en: 'Observation alone risks permanent peroneal nerve damage.', ar: 'ملاحظة وحدها تخاطر بضرر عصب شظوي دائم.' },
      { en: 'Correct — peroneal compression at fibular head needs urgent cast check.', ar: 'صحيح — انضغاط شظوي عند رأس شظية يحتاج فحص جبس عاجلاً.' },
      { en: 'Radial nerve is in the arm, unrelated to foot drop.', ar: 'عصب كعبري في ذراع لا علاقة له بسقوط قدم.' },
    ],
  },
  'q-L02-013-07': {
    vignette: { en: 'Lower face droops but forehead wrinkles normally after stroke.', ar: 'يتدلى وجه سفلي لكن جبهة تتجعد طبيعياً بعد سكتة.' },
    optionRationales: [
      { en: 'Correct — forehead sparing suggests central upper motor neuron lesion.', ar: 'صحيح — حماية جبهة تشير لآفة عصبون حركي علوي مركزية.' },
      { en: 'Bell palsy paralyses whole face including forehead.', ar: 'شلل بيل يشل وجهاً كاملاً شاملاً جبهة.' },
      { en: 'Carpal tunnel affects hand sensation, never facial movement.', ar: 'نفق رسغي يؤثر على إحساس يد لا حركة وجه أبداً.' },
      { en: 'New facial droop after stroke is never normal variation.', ar: 'تدلي وجه جديد بعد سكتة ليس متغيراً طبيعياً أبداً.' },
    ],
  },
  'q-L02-013-08': {
    vignette: { en: 'Both feet burn and bath water temperature cannot be felt.', ar: 'قدمان تحترقان ولا يمكن شعور بحرارة ماء حمام.' },
    optionRationales: [
      { en: 'Correct — symmetrical stocking neuropathy commonly follows diabetes.', ar: 'صحيح — اعتلال أعصاب جوارب متماثل يتبع سكرياً عادة.' },
      { en: 'Single nerve compression would affect one territory only.', ar: 'انضغاط عصب واحد سيؤثر على منطقة واحدة فقط.' },
      { en: 'Occipital stroke disturbs vision, not foot sensation symmetrically.', ar: 'سكتة قذالية تزعج رؤية لا إحساس قدم متماثلاً.' },
      { en: 'Cerebellar lesions impair coordination, not temperature feeling.', ar: 'آفات مخيخية تضعف تنسيقاً لا شعور حرارة.' },
    ],
  },
  'q-L02-013-09': {
    vignette: { en: 'After spinal surgery, saddle numbness and urinary difficulty appear.', ar: 'بعد جراحة عمود يظهر خدر سرجي وصعوبة بول.' },
    optionRationales: [
      { en: 'Waiting until morning risks permanent bladder and bowel loss.', ar: 'انتظار حتى صباح يخاطر بفقد مثانة وأمعاء دائم.' },
      { en: 'Fluids do not relieve cauda equina compression.', ar: 'سوائل لا تخفف انضغاط ذيل فرس.' },
      { en: 'Correct — immediate escalation for suspected cauda equina compression is essential.', ar: 'صحيح — تصعيد فوري لانضغاط ذيل فرس مشتبه أساسي.' },
      { en: 'Heat pack delays urgent surgical assessment.', ar: 'كمادة حرارة تؤخر تقييماً جراحياً عاجلاً.' },
    ],
  },
  'q-L02-013-10': {
    vignette: { en: 'Airway suctioning suddenly slows the heart rate sharply.', ar: 'شفط مجرى هواء يبطئ معدل قلب فجأة بشدة.' },
    optionRationales: [
      { en: 'Calcium channel blockade is drug action, not suction reflex.', ar: 'حصر قنوات كالسيوم فعل دواء لا منعكس شفط.' },
      { en: 'Sympathetic activation would speed heart, not slow it.', ar: 'تنشيط ودي سيسرع قلباً لا يبطئه.' },
      { en: 'Insulin release does not explain suction bradycardia.', ar: 'إطلاق أنسولين لا يفسر بطء قلب شفط.' },
      { en: 'Correct — vagal stimulation from airway triggers reflex bradycardia.', ar: 'صحيح — تحفيز مبهم من مجرى هواء يثير بطء قلب انعكاسياً.' },
    ],
  },
  'q-L02-013-11': {
    vignette: { en: 'Little finger tingles after elbow rests on a bed rail.', ar: 'ينمل إصبع صغير بعد استناد كوع على حاجز سرير.' },
    optionRationales: [
      { en: 'Tight bandage increases ulnar nerve compression at elbow.', ar: 'ضمادة ضيقة تزيد انضغاط عصب زندي عند كوع.' },
      { en: 'Correct — padding, repositioning and avoiding leaning remove ulnar pressure.', ar: 'صحيح — تبطين وإعادة وضع وتجنب استناد يزيل ضغطاً زندياً.' },
      { en: 'Massaging finger does not relieve elbow nerve compression.', ar: 'تدليك إصبع لا يخفف انضغاط عصب كوع.' },
      { en: 'Week-long immobilisation is excessive and causes stiffness.', ar: 'تثبيت أسبوع مفرط ويسبب تيبساً.' },
    ],
  },
  'q-L02-013-12': {
    vignette: { en: 'An arm moves against gravity but not added resistance.', ar: 'ذراع تتحرك ضد جاذبية لا مقاومة إضافية.' },
    optionRationales: [
      { en: 'Grade one is only a flicker of contraction.', ar: 'درجة واحد مجرد وميض انقباض.' },
      { en: 'Grade two moves with gravity eliminated.', ar: 'درجة اثنان تتحرك مع إلغاء جاذبية.' },
      { en: 'Correct — grade three describes movement against gravity without resistance.', ar: 'صحيح — درجة ثلاثة تصف حركة ضد جاذبية دون مقاومة.' },
      { en: 'Grade five is normal power against full resistance.', ar: 'درجة خمسة قوة طبيعية ضد مقاومة كاملة.' },
    ],
  },
  // quiz-NV-L02-014 — The Autonomic Nervous System: Sympathetic and Parasympathetic Control
  'q-L02-014-01': {
    vignette: { en: 'Resting heart rate stays low under vagal influence.', ar: 'يبقى معدل قلب راحة منخفضاً تحت تأثير مبهم.' },
    optionRationales: [
      { en: 'Sympathetic activity speeds heart rate and force.', ar: 'نشاط ودي يسرع معدل قلب وقوته.' },
      { en: 'Somatic system moves skeletal muscle, not heart rate.', ar: 'جهاز جسدي يحرك عضلات هيكلية لا معدل قلب.' },
      { en: 'Correct — parasympathetic vagus slows the sinoatrial node.', ar: 'صحيح — مبهم نظير ودي يبطئ عقدة جيبية أذينية.' },
      { en: 'Enteric division governs gut activity mainly.', ar: 'قسم معوي يحكم نشاط أمعاء أساساً.' },
    ],
  },
  'q-L02-014-02': {
    vignette: { en: 'Sympathetic postganglionic fibres release their transmitter at organs.', ar: 'تطلق ألياف ودية بعد عقدية ناقلها عند أعضاء.' },
    optionRationales: [
      { en: 'GABA inhibits neurons within the brain mainly.', ar: 'GABA يثبط عصبونات داخل دماغ أساساً.' },
      { en: 'Dopamine alone is not the main sympathetic transmitter.', ar: 'دوبامين وحده ليس ناقلاً ودياً رئيسياً.' },
      { en: 'Acetylcholine is parasympathetic postganglionic transmitter mainly.', ar: 'أسيتيل كولين ناقل نظير ودي بعد عقدي أساساً.' },
      { en: 'Correct — most sympathetic postganglionic neurons release noradrenaline.', ar: 'صحيح — معظم عصبونات ودية بعد عقدية تطلق نورأدرينالين.' },
    ],
  },
  'q-L02-014-03': {
    vignette: { en: 'Fight-or-flight prepares the body for sudden exertion.', ar: 'كر أو فر يحضر جسماً لجهد مفاجئ.' },
    optionRationales: [
      { en: 'Pupil constriction is parasympathetic rest-and-digest activity.', ar: 'تقبض حدقة نشاط نظير ودي راحة وهضم.' },
      { en: 'Correct — bronchodilation with increased heart rate boosts oxygen delivery.', ar: 'صحيح — توسع قصبات مع زيادة معدل قلب يعزز تسليم أكسجين.' },
      { en: 'Gut motility increases under parasympathetic control.', ar: 'حركة أمعاء تزيد تحت تحكم نظير ودي.' },
      { en: 'Salivation increases with parasympathetic stimulation.', ar: 'إلعاب يزيد بتحفيز نظير ودي.' },
    ],
  },
  'q-L02-014-04': {
    vignette: { en: 'Anaphylaxis threatens airway and circulation within minutes.', ar: 'تأق يهدد مجرى هواء ودورة خلال دقائق.' },
    optionRationales: [
      { en: 'Atropine treats bradycardia, not anaphylactic shock.', ar: 'أتروبين يعالج بطء قلب لا صدمة تأقية.' },
      { en: 'Oral antihistamine is slow adjunct, never first-line rescue.', ar: 'مضاد هيستامين فموي مساعد بطيء لا إنقاذ خط أول أبداً.' },
      { en: 'Inhaled steroid prevents inflammation over time, not acute collapse.', ar: 'ستيرويد مستنشق يمنع التهاباً مع وقت لا انهياراً حاداً.' },
      { en: 'Correct — intramuscular adrenaline reverses vasodilation, bronchospasm and shock.', ar: 'صحيح — أدرينالين عضلي يعكس توسع أوعية وتشنج قصبات وصدمة.' },
    ],
  },
  'q-L02-014-05': {
    vignette: { en: 'An asthma inhaler relaxes tight bronchial smooth muscle.', ar: 'منشقة ربو ترخي عضلات قصبية ملساء ضيقة.' },
    optionRationales: [
      { en: 'Alpha receptors constrict vessels rather than open airways.', ar: 'مستقبلات ألفا تقبض أوعية بدلاً من فتح مجار هوائية.' },
      { en: 'Muscarinic stimulation would constrict bronchi further.', ar: 'تحفيز مسكاريني سيقبض قصبات أكثر.' },
      { en: 'Correct — beta receptor stimulation relaxes bronchial smooth muscle.', ar: 'صحيح — تحفيز مستقبلات بيتا يرخي عضلات قصبية ملساء.' },
      { en: 'Nicotinic receptors act at neuromuscular junction mainly.', ar: 'مستقبلات نيكوتينية تعمل عند وصلة عصبية عضلية أساساً.' },
    ],
  },
  'q-L02-014-06': {
    vignette: { en: 'Atropine is given to treat symptomatic bradycardia.', ar: 'يُعطى أتروبين لعلاج بطء قلب عرضي.' },
    optionRationales: [
      { en: 'Muscarinic blockade dries secretions rather than increasing salivation.', ar: 'حصر مسكاريني يجفف إفرازات بدلاً من زيادة إلعاب.' },
      { en: 'Correct — dry mouth, blurred vision and urinary difficulty follow muscarinic blockade.', ar: 'صحيح — جفاف فم ورؤية ضبابية وصعوبة بول تتبع حصراً مسكارينياً.' },
      { en: 'Atropine dilates pupils rather than pinpointing them.', ar: 'أتروبين يوسع حدقات بدلاً من تقبيضها.' },
      { en: 'Gut slowing causes constipation tendency, not diarrhoea.', ar: 'إبطاء أمعاء يسبب ميل إمساك لا إسهالاً.' },
    ],
  },
  'q-L02-014-07': {
    vignette: { en: 'Standing up makes a medicated patient dizzy as pressure falls.', ar: 'وقوف يجعل مريضاً مداوى دواراً مع انخفاض ضغط.' },
    optionRationales: [
      { en: 'Standing quickly worsens dizziness and fall risk.', ar: 'وقوف بسرعة يزيد دواراً وخطر سقوط.' },
      { en: 'Correct — rising slowly in stages and reporting finding prevents falls.', ar: 'صحيح — نهوض ببطء بمراحل وإبلاغ نتيجة يمنع سقوطاً.' },
      { en: 'Stopping fluids worsens volume depletion and hypotension.', ar: 'إيقاف سوائل يزيد استنفاد حجم وانخفاض ضغط.' },
      { en: 'Vigorous exercise risks collapse while pressure is low.', ar: 'تمرين قوي يخاطر بانهيار بينما ضغط منخفض.' },
    ],
  },
  'q-L02-014-08': {
    vignette: { en: 'A beta blocker is considered for a patient with asthma.', ar: 'يُنظر في حاصر بيتا لمريض ربو.' },
    optionRationales: [
      { en: 'Correct — blocking airway beta receptors can trigger bronchoconstriction.', ar: 'صحيح — حصر مستقبلات بيتا مجرى هواء قد يثير تقبض قصبات.' },
      { en: 'Mucus clearance improvement is not beta blocker action.', ar: 'تحسن إزالة مخاط ليس فعل حاصر بيتا.' },
      { en: 'Beta blockade opposes bronchodilation rather than causing it.', ar: 'حصر بيتا يعاكس توسع قصبات بدلاً من سببه.' },
      { en: 'Oxygen saturation may fall if bronchospasm occurs.', ar: 'تشبع أكسجين قد ينخفض إذا حدث تشنج قصبات.' },
    ],
  },
  'q-L02-014-09': {
    vignette: { en: 'Postoperative pulse races with sweating and cool pale skin.', ar: 'نبض ما بعد جراحة يتسارع مع تعرق وجلد بارد شاحب.' },
    optionRationales: [
      { en: 'Sedating assumed anxiety could mask bleeding or pain.', ar: 'تخدير قلق مفترض قد يخفي نزيفاً أو ألماً.' },
      { en: 'Parasympathetic overactivity would slow pulse, not race it.', ar: 'فرط نشاط نظير ودي سيبطئ نبضاً لا يسرعه.' },
      { en: 'Waiting a shift ignores possible compensated blood loss.', ar: 'انتظار وردية يتجاهل فقد دم معوضاً محتملاً.' },
      { en: 'Correct — sympathetic compensation for pain or bleeding needs cause assessment.', ar: 'صحيح — تعويض ودي لألم أو نزيف يحتاج تقييم سبب.' },
    ],
  },
  'q-L02-014-10': {
    vignette: { en: 'Neostigmine raises acetylcholine to reverse muscle relaxation.', ar: 'نيوستيغمين يرفع أسيتيل كولين لعكس ارتخاء عضلات.' },
    optionRationales: [
      { en: 'Correct — bradycardia and secretions are prevented by atropine or glycopyrrolate.', ar: 'صحيح — بطء قلب وإفرازات تُمنع بأتروبين أو غليكوبيرولات.' },
      { en: 'Excess acetylcholine lowers heart rate rather than raising pressure.', ar: 'أسيتيل كولين زائد يخفض معدل قلب بدلاً من رفع ضغط.' },
      { en: 'Tachycardia is opposite of muscarinic excess effect.', ar: 'تسارع قلب عكس تأثير فرط مسكاريني.' },
      { en: 'Pupils constrict with acetylcholine excess, not dilate.', ar: 'حدقات تتقبض بفرط أسيتيل كولين لا تتوسع.' },
    ],
  },
  'q-L02-014-11': {
    vignette: { en: 'During infusion, wheeze, facial swelling and hypotension develop suddenly.', ar: 'أثناء تسريب يتطور صفير وتورم وجه وانخفاض ضغط فجأة.' },
    optionRationales: [
      { en: 'Oral antihistamine and waiting delay life-saving adrenaline.', ar: 'مضاد هيستامين فموي وانتظار يؤخران أدرينالين منقذ حياة.' },
      { en: 'Slowing infusion continues trigger exposure during anaphylaxis.', ar: 'إبطاء تسريب يستمر بتعرض مثير أثناء تأق.' },
      { en: 'Correct — stop infusion, call emergency help and give adrenaline per protocol.', ar: 'صحيح — أوقف تسريباً واطلب مساعدة طارئة وأعط أدرينالين حسب بروتوكول.' },
      { en: 'Sitting up with drink risks airway and aspiration.', ar: 'جلوس مع شراب يخاطر بمجرى هواء وشفط.' },
    ],
  },
  'q-L02-014-12': {
    vignette: { en: 'After a meal, digestion becomes the body priority.', ar: 'بعد وجبة يصبح هضم أولوية جسم.' },
    optionRationales: [
      { en: 'Correct — parasympathetic activity increases gastric secretion and gut motility.', ar: 'صحيح — نشاط نظير ودي يزيد إفراز معدة وحركة أمعاء.' },
      { en: 'Pupil dilation belongs to sympathetic arousal.', ar: 'توسع حدقة ينتمي ليقظة ودية.' },
      { en: 'Heart rate rises with sympathetic activation.', ar: 'معدل قلب يرتفع بتنشيط ودي.' },
      { en: 'Liver glucose release supports fight-or-flight energy.', ar: 'إطلاق سكر كبد يدعم طاقة كر أو فر.' },
    ],
  },
  // quiz-NV-L02-015 — Sensory Systems: Vision, Hearing and Touch
  'q-L02-015-01': {
    vignette: { en: 'Bright light vision gives colour and fine detail.', ar: 'رؤية ضوء ساطع تعطي لوناً وتفاصيل دقيقة.' },
    optionRationales: [
      { en: 'Correct — cones detect colour and detail, densest in macula.', ar: 'صحيح — مخاريط تكتشف لوناً وتفاصيل أكثف في بقعة صفراء.' },
      { en: 'Ganglion axons carry signals onward, not colour detection.', ar: 'محاور عقدية تحمل إشارات قدماً لا اكتشاف لون.' },
      { en: 'Rods serve dim light without colour vision.', ar: 'عصي تخدم ضوءاً خافتاً دون رؤية لون.' },
      { en: 'Cornea focuses light and contains no photoreceptors.', ar: 'قرنية تركز ضوءاً ولا تحوي مستقبلات ضوئية.' },
    ],
  },
  'q-L02-015-02': {
    vignette: { en: 'Sound vibrations cross the middle ear through tiny bones.', ar: 'تعبر اهتزازات صوت أذناً وسطى عبر عظام صغيرة.' },
    optionRationales: [
      { en: 'Radius, ulna and humerus form the arm.', ar: 'كعبرة وزند وعضد تشكل ذراعاً.' },
      { en: 'Femur, tibia and fibula form the leg.', ar: 'فخذ وساق وشظية تشكل ساقاً.' },
      { en: 'Correct — malleus, incus and stapes transmit vibrations to cochlea.', ar: 'صحيح — مطرقة وسندان وركاب تنقل اهتزازات لقوقعة.' },
      { en: 'Hyoid, vomer and sphenoid are skull and neck bones.', ar: 'لامي وميكعة ووتدي عظام جمجمة ورقبة.' },
    ],
  },
  'q-L02-015-03': {
    vignette: { en: 'A lingering dull burning pain follows tissue injury.', ar: 'ألم حارق باهت مستمر يتبع إصابة نسيج.' },
    optionRationales: [
      { en: 'Correct — unmyelinated C fibres carry slow dull burning pain.', ar: 'صحيح — ألياف C غير مميالينة تحمل ألماً حارقاً باهتاً بطيئاً.' },
      { en: 'Motor fibres command muscle and carry no pain.', ar: 'ألياف حركية تأمر عضلات ولا تحمل ألماً.' },
      { en: 'A-delta fibres carry sharp well-localised pain quickly.', ar: 'ألياف A دلتا تحمل ألماً حاداً محدداً بسرعة.' },
      { en: 'Proprioceptive fibres report position and movement sense.', ar: 'ألياف استقبال ذاتي تبلغ حس وضع وحركة.' },
    ],
  },
  'q-L02-015-04': {
    vignette: { en: 'Peripheral vision narrows gradually with raised eye pressure.', ar: 'تضيق رؤية محيطية تدريجياً مع ضغط عين مرتفع.' },
    optionRationales: [
      { en: 'Correct — open-angle glaucoma damages optic nerve and peripheral vision first.', ar: 'صحيح — زرق مفتوح زاوية يؤذي عصباً بصرياً ورؤية محيطية أولاً.' },
      { en: 'Presbyopia blurs near focus with ageing lens stiffness.', ar: 'طول نظر شيخوخي يضبب تركيزاً قريباً بتيبس عدسة شيخوخة.' },
      { en: 'Cataract clouds lens causing generalised blurred vision.', ar: 'ساد يعتم عدسة مسبباً رؤية ضبابية عامة.' },
      { en: 'Conjunctivitis inflames surface causing redness and discharge.', ar: 'التهاب ملتحمة يلتهب سطحاً مسبباً احمراراً وإفرازاً.' },
    ],
  },
  'q-L02-015-05': {
    vignette: { en: 'Gentamicin treatment brings ringing ears and dizziness.', ar: 'علاج جنتاميسين يجلب طنين أذنين ودواراً.' },
    optionRationales: [
      { en: 'Next dose before review risks irreversible ear damage.', ar: 'جرعة تالية قبل مراجعة تخاطر بضرر أذن لا عكسي.' },
      { en: 'Ringing with dizziness is never normal reassurance territory.', ar: 'طنين مع دوار ليس منطقة طمأنة طبيعية أبداً.' },
      { en: 'Increasing dose would intensify ototoxic risk.', ar: 'زيادة جرعة ستكثف خطر سمية أذن.' },
      { en: 'Correct — prompt reporting addresses possible aminoglycoside ototoxicity.', ar: 'صحيح — إبلاغ فوري يعالج سمية أذن أمينوغليكوزيد محتملة.' },
    ],
  },
  'q-L02-015-06': {
    vignette: { en: 'After a cold, a child has earache and muffled hearing.', ar: 'بعد زكام طفل لديه ألم أذن وسمع مكتوم.' },
    optionRationales: [
      { en: 'Cochlear damage gives sensorineural loss, not post-cold earache pattern.', ar: 'ضرر قوقعة يعطي فقداً حسياً عصبياً لا نمط ألم أذن بعد زكام.' },
      { en: 'Central loss from stroke is rare and not this picture.', ar: 'فقد مركزي من سكتة نادر وليس هذه صورة.' },
      { en: 'Correct — middle ear fluid dampens ossicles causing conductive hearing loss.', ar: 'صحيح — سائل أذن وسطى يخمد عظيمات مسبباً فقد سمع توصيلياً.' },
      { en: 'Noise exposure damages cochlea over time, not acute earache.', ar: 'تعرض ضوضاء يؤذي قوقعة مع وقت لا ألم أذن حاداً.' },
    ],
  },
  'q-L02-015-07': {
    vignette: { en: 'Heart attack pain is felt in arm and jaw.', ar: 'ألم نوبة قلبية يُشعر به في ذراع وفك.' },
    optionRationales: [
      { en: 'Retinal transduction concerns vision, not cardiac pain referral.', ar: 'تحويل شبكي يخص رؤية لا إحالة ألم قلب.' },
      { en: 'Phantom pain follows limb amputation, not heart attack.', ar: 'ألم شبحي يتبع بتر طرف لا نوبة قلبية.' },
      { en: 'Correct — visceral and somatic fibres converge on same spinal segments.', ar: 'صحيح — ألياف حشوية وجسدية تتقارب على قطاعات شوكية نفسها.' },
      { en: 'Adaptation reduces receptor response to constant stimuli.', ar: 'تكيف يقلل استجابة مستقبل لمنبهات ثابتة.' },
    ],
  },
  'q-L02-015-08': {
    vignette: { en: 'A blind patient settles into an unfamiliar ward room.', ar: 'مريض أعمى يستقر في غرفة جناح غير مألوفة.' },
    optionRationales: [
      { en: 'Moving items destroys the patient mental map and safety.', ar: 'نقل أشياء يدمر خريطة مريض عقلية وسلامته.' },
      { en: 'Far call bell leaves patient unable to summon help.', ar: 'جرس نداء بعيد يترك مريضاً عاجزاً عن طلب مساعدة.' },
      { en: 'Silent touch startles and undermines dignity and trust.', ar: 'لمس صامت يفزع ويقوض كرامة وثقة.' },
      { en: 'Correct — voice introduction, orientation and consistent placement support independence.', ar: 'صحيح — تعريف صوتي وتوجيه ووضع ثابت يدعم استقلالاً.' },
    ],
  },
  'q-L02-015-09': {
    vignette: { en: 'A diabetic patient has missed eye screening for years.', ar: 'مريض سكري فوت فحص عين لسنوات.' },
    optionRationales: [
      { en: 'Cataracts occur, but retinal damage is the screening priority.', ar: 'ساد يحدث لكن ضرر شبكية أولوية فحص.' },
      { en: 'Correct — retinopathy progresses silently until sight is threatened.', ar: 'صحيح — اعتلال شبكية يتقدم بصمت حتى تُهدد رؤية.' },
      { en: 'Waiting for blur means disease is already advanced.', ar: 'انتظار ضبابية يعني مرضاً متقدماً أصلاً.' },
      { en: 'Glucose damages retinal capillaries causing leakage and bleeding.', ar: 'سكر يؤذي شعيرات شبكية مسبباً تسرباً ونزيفاً.' },
    ],
  },
  'q-L02-015-10': {
    vignette: { en: 'An older adult withdraws and answers questions inappropriately.', ar: 'مسن ينسحب ويجيب أسئلة بشكل غير مناسب.' },
    optionRationales: [
      { en: 'Increased touch does not explain inappropriate answers.', ar: 'لمس متزايد لا يفسر إجابات غير مناسبة.' },
      { en: 'Taste sensitivity excess does not mimic confusion.', ar: 'فرط حساسية تذوق لا يقلد تشوشاً.' },
      { en: 'Vestibular overactivity causes vertigo, not withdrawal pattern.', ar: 'فرط نشاط دهليزي يسبب دواراً لا نمط انسحاب.' },
      { en: 'Correct — unrecognised hearing loss or wax often mimics confusion.', ar: 'صحيح — فقد سمع غير معروف أو شمع يقلد تشوشاً غالباً.' },
    ],
  },
  'q-L02-015-11': {
    vignette: { en: 'Vision vanishes suddenly and painlessly in one eye.', ar: 'تختفي رؤية فجأة وبلا ألم في عين واحدة.' },
    optionRationales: [
      { en: 'Waiting for outpatient review risks permanent sight loss.', ar: 'انتظار مراجعة عيادة يخاطر بفقد رؤية دائم.' },
      { en: 'Correct — emergency medical and ophthalmic assessment may save vision.', ar: 'صحيح — تقييم طبي وعيني طارئ قد ينقذ رؤية.' },
      { en: 'Warm compress cannot treat retinal artery occlusion.', ar: 'كمادة دافئة لا تعالج انسداد شريان شبكية.' },
      { en: 'Another patient drops are unsafe and diagnostically useless.', ar: 'قطرات مريض آخر غير آمنة وعديمة فائدة تشخيصياً.' },
    ],
  },
  'q-L02-015-12': {
    vignette: { en: 'After stroke, one hand cannot feel heat at all.', ar: 'بعد سكتة يد واحدة لا تشعر بحرارة إطلاقاً.' },
    optionRationales: [
      { en: 'Hot packs on insensate skin cause silent burns.', ar: 'كمادات ساخنة على جلد غير حساس تسبب حروقاً صامتة.' },
      { en: 'Correct — testing temperature safely and checking limb prevents unnoticed injury.', ar: 'صحيح — فحص حرارة بأمان وفحص طرف يمنع إصابة غير ملحوظة.' },
      { en: 'Ignoring sensory loss leaves burn risk unaddressed.', ar: 'تجاهل فقد حسي يترك خطر حرق دون معالجة.' },
      { en: 'Unsupervised hot drinks on affected side invite scalds.', ar: 'مشروبات ساخنة دون إشراف جانباً مصاباً تدعو حروقاً.' },
    ],
  },
  // quiz-NV-L02-016 — The Cardiovascular System: Heart Structure and the Cardiac Cycle
  'q-L02-016-01': {
    vignette: { en: 'Blood passes from left atrium into left ventricle.', ar: 'يمر دم من أذين أيسر لبطين أيسر.' },
    optionRationales: [
      { en: 'Tricuspid valve guards right atrium to right ventricle.', ar: 'صمام ثلاثي شرف يحرس أذيناً أيمن لبطين أيمن.' },
      { en: 'Pulmonary valve guards right ventricular outflow to lungs.', ar: 'صمام رئوي يحرس مخرج بطين أيمن لرئتين.' },
      { en: 'Aortic valve guards left ventricular outflow to body.', ar: 'صمام أبهري يحرس مخرج بطين أيسر لجسم.' },
      { en: 'Correct — mitral valve lies between left atrium and ventricle.', ar: 'صحيح — صمام تاجي يقع بين أذين وبطين أيسرين.' },
    ],
  },
  'q-L02-016-02': {
    vignette: { en: 'One node normally sets the heart rhythm fastest.', ar: 'عقدة واحدة تضبط إيقاع قلب أسرع طبيعياً.' },
    optionRationales: [
      { en: 'Atrioventricular node delays conduction and acts as backup.', ar: 'عقدة أذينية بطينية تؤخر توصيلاً وتعمل احتياطياً.' },
      { en: 'Purkinje fibres distribute impulse through ventricles rapidly.', ar: 'ألياف بوركينجي توزع إشارة عبر بطينين بسرعة.' },
      { en: 'Correct — sinoatrial node depolarises fastest as natural pacemaker.', ar: 'صحيح — عقدة جيبية أذينية تزيل استقطاباً أسرع كمنظم طبيعي.' },
      { en: 'Bundle of His carries impulse toward ventricles.', ar: 'حزمة هيس تحمل إشارة نحو بطينين.' },
    ],
  },
  'q-L02-016-03': {
    vignette: { en: 'An ECG complex spikes as ventricles activate electrically.', ar: 'مركب تخطيط قلب يرتفع مع تنشيط بطينين كهربائياً.' },
    optionRationales: [
      { en: 'Atrial depolarisation produces the P wave instead.', ar: 'إزالة استقطاب أذين تنتج موجة P بدلاً من ذلك.' },
      { en: 'Ventricular repolarisation produces the T wave.', ar: 'إعادة استقطاب بطين تنتج موجة T.' },
      { en: 'Correct — QRS represents ventricular depolarisation of large muscle mass.', ar: 'صحيح — QRS يمثل إزالة استقطاب بطين لكتلة عضلية كبيرة.' },
      { en: 'SA firing itself is hidden within atrial activation.', ar: 'إطلاق عقدة جيبية نفسه مخفي داخل تنشيط أذين.' },
    ],
  },
  'q-L02-016-04': {
    vignette: { en: 'Cardiac output depends on rate and volume per beat.', ar: 'يعتمد نتاج قلب على معدل وحجم لكل نبضة.' },
    optionRationales: [
      { en: 'Pressure divided by rate does not give output volume.', ar: 'ضغط مقسوم على معدل لا يعطي حجم نتاج.' },
      { en: 'Correct — heart rate multiplied by stroke volume gives output.', ar: 'صحيح — معدل قلب مضروب بحجم ضربة يعطي نتاجاً.' },
      { en: 'Dividing volume by rate shrinks as rate rises, wrongly.', ar: 'قسمة حجم على معدل تصغر مع ارتفاع معدل خطأ.' },
      { en: 'Adding rate and volume mixes unlike quantities.', ar: 'جمع معدل وحجم يخلط كميات مختلفة.' },
    ],
  },
  'q-L02-016-05': {
    vignette: { en: 'The first heart sound marks start of ventricular systole.', ar: 'صوت قلب أول يعلن بدء انقباض بطين.' },
    optionRationales: [
      { en: 'Correct — mitral and tricuspid valve closure produces S1.', ar: 'صحيح — إغلاق صمامين تاجي وثلاثي شرف ينتج S1.' },
      { en: 'Aortic and pulmonary closure produces second sound S2.', ar: 'إغلاق أبهري ورئوي ينتج صوتاً ثانياً S2.' },
      { en: 'Rapid filling may produce third sound in failure.', ar: 'ملء سريع قد ينتج صوتاً ثالثاً في فشل.' },
      { en: 'Atrial contraction may produce fourth sound when stiff.', ar: 'انقباض أذين قد ينتج صوتاً رابعاً عند تيبس.' },
    ],
  },
  'q-L02-016-06': {
    vignette: { en: 'Left ventricular wall is much thicker than right.', ar: 'جدار بطين أيسر أسمك بكثير من أيمن.' },
    optionRationales: [
      { en: 'Correct — pumping against high systemic pressure needs thicker muscle.', ar: 'صحيح — ضخ ضد ضغط جهازي مرتفع يحتاج عضلة أسمك.' },
      { en: 'Wall thickness reflects pressure work, not blood storage.', ar: 'سماكة جدار تعكس عمل ضغط لا تخزين دم.' },
      { en: 'Valve number does not determine ventricular wall thickness.', ar: 'عدد صمامات لا يحدد سماكة جدار بطين.' },
      { en: 'Left ventricle pumps to body; right pumps to lungs.', ar: 'بطين أيسر يضخ لجسم؛ أيمن يضخ لرئتين.' },
    ],
  },
  'q-L02-016-07': {
    vignette: { en: 'Slow pulse with fainting shows dissociated atrial and ventricular activity.', ar: 'نبض بطيء مع إغماء يظهر نشاط أذين وبطين منفصلاً.' },
    optionRationales: [
      { en: 'Correct — complete heart block needs urgent help and pacing preparation.', ar: 'صحيح — إحصار قلب كامل يحتاج مساعدة عاجلة وتحضير تنظيم ضربات.' },
      { en: 'Dissociated waves with syncope are never sinus rhythm observation.', ar: 'موجات منفصلة مع إغماء ليست ملاحظة إيقاع جيبي أبداً.' },
      { en: 'Flutter discharge would abandon a syncopal bradycardic patient.', ar: 'خروج رفرفة سيتخلى عن مريض بطء قلب مغمي.' },
      { en: 'Fainting with dissociation is pathological, not normal variant.', ar: 'إغماء مع انفصال مرضي لا متغير طبيعي.' },
    ],
  },
  'q-L02-016-08': {
    vignette: { en: 'An older diabetic woman has fatigue, nausea and breathlessness only.', ar: 'امرأة سكرية مسنة لديها إرهاق وغثيان وضيق نفس فقط.' },
    optionRationales: [
      { en: 'Nausea can accompany infarction and never excludes it.', ar: 'غثيان قد يرافق احتشاء ولا يستبعده أبداً.' },
      { en: 'Diabetes increases infarction risk and masks pain.', ar: 'سكري يزيد خطر احتشاء ويخفي ألماً.' },
      { en: 'Chest pain is absent in many genuine infarctions.', ar: 'ألم صدر غائب في احتشاءات حقيقية كثيرة.' },
      { en: 'Correct — atypical presentations are common in women, older and diabetic patients.', ar: 'صحيح — عروض غير نمطية شائعة في نساء ومسنين ومرضى سكري.' },
    ],
  },
  'q-L02-016-09': {
    vignette: { en: 'Gallop sound, ankle swelling and lung crackles appear together.', ar: 'يظهر صوت عدو وتورم كاحل وخراخر رئة معاً.' },
    optionRationales: [
      { en: 'This combination is pathological, not normal ageing.', ar: 'هذا مزيج مرضي لا شيخوخة طبيعية.' },
      { en: 'Goitre is neck thyroid enlargement, unrelated to crackles.', ar: 'دراق تضخم درقية رقبة لا علاقة له بخراخر.' },
      { en: 'Dehydration gives dry signs, not oedema and crackles.', ar: 'جفاف يعطي علامات جافة لا وذمة وخراخر.' },
      { en: 'Correct — gallop with oedema and crackles suggests failure with overload.', ar: 'صحيح — عدو مع وذمة وخراخر يشير لفشل مع حمل زائد.' },
    ],
  },
  'q-L02-016-10': {
    vignette: { en: 'Very fast heart rate leaves the patient poorly perfused.', ar: 'معدل قلب سريع جداً يترك مريضاً ضعيف تروية.' },
    optionRationales: [
      { en: 'Coronary arteries fill mainly during diastole, not systole.', ar: 'شرايين تاجية تمتلئ أساساً أثناء انبساط لا انقباض.' },
      { en: 'Correct — shortened diastole cuts filling and coronary perfusion, dropping output.', ar: 'صحيح — انبساط مقصر يقلل ملئاً وتروية تاجية منقصاً نتاجاً.' },
      { en: 'Stroke volume falls when filling time shortens.', ar: 'حجم ضربة ينخفض عندما يقصر وقت ملء.' },
      { en: 'Valve opening width does not compensate lost filling.', ar: 'عرض فتح صمام لا يعوض ملئاً مفقوداً.' },
    ],
  },
  'q-L02-016-11': {
    vignette: { en: 'Inferior infarction brings slow pulse and low pressure.', ar: 'احتشاء سفلي يجلب نبضاً بطيئاً وضغطاً منخفضاً.' },
    optionRationales: [
      { en: 'Left anterior descending supplies front wall mainly.', ar: 'شريان أمامي نازل أيسر يغذي جداراً أمامياً أساساً.' },
      { en: 'Aortic valve generates no cardiac rhythm at all.', ar: 'صمام أبهري لا يولد إيقاع قلب إطلاقاً.' },
      { en: 'Correct — right coronary often supplies inferior wall and nodal tissue.', ar: 'صحيح — تاجي أيمن يغذي غالباً جداراً سفلياً ونسيجاً عقدياً.' },
      { en: 'Pulmonary artery carries blood to lungs, not nodal supply.', ar: 'شريان رئوي يحمل دماً لرئتين لا إمداداً عقدياً.' },
    ],
  },
  'q-L02-016-12': {
    vignette: { en: 'Oxygenated blood returns from lungs to left atrium.', ar: 'يعود دم مؤكسج من رئتين لأذين أيسر.' },
    optionRationales: [
      { en: 'Pulmonary arteries carry deoxygenated blood toward lungs.', ar: 'شرايين رئوية تحمل دماً غير مؤكسج نحو رئتين.' },
      { en: 'Correct — pulmonary veins carry oxygenated blood to left atrium.', ar: 'صحيح — أوردة رئوية تحمل دماً مؤكسجاً لأذين أيسر.' },
      { en: 'Venae cavae return systemic venous blood to right atrium.', ar: 'أوردة جوفاء تعيد دماً وريدياً جهازياً لأذين أيمن.' },
      { en: 'Coronary sinus drains heart muscle veins to right atrium.', ar: 'جيب تاجي يصرف أوردة عضلة قلب لأذين أيمن.' },
    ],
  },
};
