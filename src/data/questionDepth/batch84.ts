/**
 * Phase 84 question depth, batch 84 — quiz-NV-L10-011 (Gestational Hypertension and Chronic Hypertension in Pregnancy), quiz-NV-L10-012 (Pre-eclampsia: Recognition, Assessment and Management), quiz-NV-L10-013 (Eclampsia and HELLP Syndrome: Emergency Nursing Care), quiz-NV-L10-014 (Gestational Diabetes Mellitus: Screening and Management), quiz-NV-L10-015 (Antepartum Haemorrhage: Placenta Praevia and Abruption), quiz-NV-L10-016 (Stages of Labour: Physiology and Nursing Support).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH84_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L10-011 — Gestational Hypertension and Chronic Hypertension in Pregnancy
  'q-L10-011-01': {
    vignette: { en: 'Blood pressure thresholds in pregnancy are reviewed on the antenatal ward.', ar: 'تُراجع حدود ضغط الدم بالحمل في جناح ما قبل الولادة اليوم.' },
    optionRationales: [
      { en: 'That reading is normal in pregnancy and needs only routine monitoring.', ar: 'تلك القراءة طبيعية بالحمل وتحتاج مراقبة روتينية فقط دون أي تصعيد.' },
      { en: 'A wide pulse pressure alone does not define hypertension in pregnancy.', ar: 'ضغط نبضي واسع وحده لا يعرّف ارتفاع ضغط الدم أثناء الحمل.' },
      { en: 'That low-normal reading is reassuring, not hypertensive, in pregnant women generally.', ar: 'تلك القراءة منخفضة طبيعية مطمئنة لا ارتفاع ضغط لدى الحوامل عموماً.' },
      { en: 'Correct — hypertension in pregnancy starts at the accepted diagnostic threshold requiring assessment.', ar: 'صحيح — ارتفاع ضغط الحمل يبدأ عند حد تشخيصي مقبول يتطلب تقييماً.' },
    ],
  },
  'q-L10-011-02': {
    vignette: { en: 'Timing of raised blood pressure distinguishes chronic from gestational hypertension.', ar: 'توقيت ارتفاع ضغط الدم يميز المزمن من ارتفاع ضغط الحمل المؤقت.' },
    optionRationales: [
      { en: 'Correct — chronic hypertension predates pregnancy or appears before twenty weeks gestation.', ar: 'صحيح — ارتفاع ضغط مزمن يسبق الحمل أو يظهر قبل عشرين أسبوعاً.' },
      { en: 'New hypertension after twenty weeks suggests gestational hypertension or pre-eclampsia instead.', ar: 'ارتفاع ضغط جديد بعد عشرين أسبوعاً يشير ارتفاع حمل أو مقدمات ارتعاج.' },
      { en: 'Labour pain raises readings transiently; chronic disease exists long before labour.', ar: 'ألم المخاض يرفع قراءات عابراً والمرض المزمن يوجد قبل المخاض بكثير.' },
      { en: 'Postpartum onset cannot be chronic hypertension that predated the pregnancy itself.', ar: 'بدء بعد الولادة لا يكون ارتفاعاً مزمناً سبق الحمل نفسه إطلاقاً.' },
    ],
  },
  'q-L10-011-03': {
    vignette: { en: 'Antihypertensive choices are reviewed for safety during pregnancy this morning.', ar: 'تُراجع خيارات خافضات الضغط لسلامتها أثناء الحمل هذا الصباح بالعيادة المتخصصة.' },
    optionRationales: [
      { en: 'Ace inhibitors are fetotoxic and must be stopped before or during pregnancy.', ar: 'مثبطات الإنزيم المحول سامة للجنين ويجب إيقافها قبل الحمل أو أثناءه.' },
      { en: 'Correct — labetalol is a first-line antihypertensive considered safe in pregnancy management.', ar: 'صحيح — لابيتالول خافض ضغط خط أول يعتبر آمناً بتدبير الحمل عادة.' },
      { en: 'Angiotensin receptor blockers share fetotoxicity and are avoided in pregnancy entirely.', ar: 'حاصرات مستقبل أنجيوتنسين تشارك سمية جنينية وتُتجنب بالحمل تماماً دون استثناء.' },
      { en: 'Spironolactone has antiandrogen effects and is not used for pregnancy hypertension.', ar: 'سبيرونولاكتون له آثار مضادة أندروجين ولا يستخدم لارتفاع ضغط الحمل إطلاقاً.' },
    ],
  },
  'q-L10-011-04': {
    vignette: { en: 'Aspirin prophylaxis timing is planned for a high-risk pregnant woman.', ar: 'يُخطط توقيت وقاية الأسبرين لامرأة حامل عالية الخطر لمقدمات الارتعاج الشديدة.' },
    optionRationales: [
      { en: 'Starting at thirty weeks misses early placental development aspirin aims to influence.', ar: 'بدء بثلاثين أسبوعاً يفوت تطور مشيمة مبكراً يهدف الأسبرين التأثير فيه.' },
      { en: 'At birth prevention is pointless; pre-eclampsia risk period has already passed.', ar: 'عند الولادة الوقاية بلا جدوى ففترة خطر مقدمات الارتعاج مرت بالفعل.' },
      { en: 'Correct — low-dose aspirin prophylaxis starts around twelve weeks in high-risk women antenatally.', ar: 'صحيح — وقاية أسبرين جرعة منخفضة تبدأ حول اثني عشر أسبوعاً عاليات الخطر.' },
      { en: 'Before conception is earlier than guidance recommends for aspirin prophylaxis timing.', ar: 'قبل الحمل أبكر مما توصي الإرشادات لتوقيت وقاية الأسبرين بالحمل عادة.' },
    ],
  },
  'q-L10-011-05': {
    vignette: { en: 'Warning symptoms are taught to a woman with gestational hypertension.', ar: 'تُعلّم أعراض تحذيرية لامرأة لديها ارتفاع ضغط حمل في العيادة.' },
    optionRationales: [
      { en: 'Increased appetite is nonspecific and not a pre-eclampsia warning symptom recognised.', ar: 'شهية متزايدة غير نوعية وليست عرض تحذير مقدمات ارتعاج معروفاً سريرياً.' },
      { en: 'Mild backache commonly reflects posture and uterine weight in pregnancy normally.', ar: 'ألم ظهر خفيف يعكس عادة وضعية ووزن رحم أثناء الحمل طبيعياً.' },
      { en: 'Frequent urination comes from bladder pressure, not cerebral pre-eclampsia involvement signs.', ar: 'تكرار البول يأتي ضغط مثانة لا علامات إصابة دماغية بمقدمات الارتعاج.' },
      { en: 'Correct — headache with visual disturbance suggests cerebral involvement needing urgent assessment today.', ar: 'صحيح — صداع باضطراب بصري يشير إصابة دماغية تحتاج تقييماً عاجلاً اليوم فوراً.' },
    ],
  },
  'q-L10-011-06': {
    vignette: { en: 'Blood pressure targets balance maternal safety against placental perfusion needs.', ar: 'أهداف ضغط الدم توازن سلامة الأم مقابل احتياجات تروية المشيمة الجنينية.' },
    optionRationales: [
      { en: 'Correct — excessive lowering reduces placental perfusion because placental circulation lacks autoregulation capacity.', ar: 'صحيح — خفض مفرط يقلل تروية المشيمة لأن دورتها تفتقر تنظيماً ذاتياً كافياً.' },
      { en: 'Diabetes is not a direct consequence of over-treating pregnancy hypertension acutely.', ar: 'السكري ليس نتيجة مباشرة لفرط علاج ارتفاع ضغط الحمل الحاد إطلاقاً.' },
      { en: 'Infection risk does not rise simply because blood pressure fell excessively.', ar: 'خطر العدوى لا يرتفع ببساطة لأن ضغط الدم انخفض بإفراط شديد.' },
      { en: 'Anaemia reflects haemoglobin concentration, not acute antihypertensive overtreatment effects directly either.', ar: 'فقر الدم يعكس تركيز هيموغلوبين لا آثار فرط علاج خافض ضغط حاد.' },
    ],
  },
  'q-L10-011-07': {
    vignette: { en: 'Postnatal blood pressure follow-up duration is explained after gestational hypertension.', ar: 'تُشرح مدة متابعة ضغط ما بعد الولادة بعد ارتفاع ضغط الحمل.' },
    optionRationales: [
      { en: 'Most gestational hypertension resolves after birth, unlike chronic hypertensive disease persisting.', ar: 'معظم ارتفاع ضغط الحمل يزول بعد الولادة بخلاف مرض مزمن مستمر.' },
      { en: 'Correct — resolution within about twelve weeks postpartum distinguishes gestational from chronic hypertension.', ar: 'صحيح — زوال خلال نحو اثني عشر أسبوعاً بعد الولادة يميز الحملي من المزمن.' },
      { en: 'Labour itself does not instantly cure gestational hypertension in most women.', ar: 'المخاض نفسه لا يشفي فوراً ارتفاع ضغط الحمل لدى معظم النساء.' },
      { en: 'One day is too soon; pressures often peak in the first week.', ar: 'يوم واحد مبكر جداً فالضغوط تبلغ ذروة غالباً بالأسبوع الأول بعدها.' },
    ],
  },
  'q-L10-011-08': {
    vignette: { en: 'Proteinuria quantification is requested when blood pressure rises in pregnancy.', ar: 'يُطلب قياس بروتين البول كمياً عندما يرتفع ضغط الدم أثناء الحمل.' },
    optionRationales: [
      { en: 'Chest imaging shows lungs and heart, not urinary protein excretion levels.', ar: 'تصوير الصدر يظهر رئتين وقلباً لا مستويات إفراز بروتين البول إطلاقاً.' },
      { en: 'An electrocardiogram records cardiac rhythm and cannot quantify proteinuria at all.', ar: 'تخطيط القلب يسجل نظم القلب ولا يقيس بروتين البول إطلاقاً أبداً.' },
      { en: 'Correct — urine protein to creatinine ratio quantifies proteinuria accurately for pre-eclampsia assessment.', ar: 'صحيح — نسبة بروتين لكرياتينين البول تقيس بروتين البول بدقة لتقييم مقدمات الارتعاج.' },
      { en: 'Spirometry measures airflow and says nothing about renal protein leakage either.', ar: 'قياس التنفس يقيس تدفق هواء ولا يقول شيئاً عن تسرب بروتين كلوي.' },
    ],
  },
  'q-L10-011-09': {
    vignette: { en: 'Pre-eclampsia risk factors are reviewed at the booking antenatal visit.', ar: 'تُراجع عوامل خطر مقدمات الارتعاج بزيارة حجز متابعة الحمل الأولى للمرأة.' },
    optionRationales: [
      { en: 'A healthy young first pregnancy carries baseline, not high, pre-eclampsia risk.', ar: 'حمل أول شاب صحي يحمل خطر مقدمات ارتعاج أساسياً لا عالياً.' },
      { en: 'Healthy diet is protective generally, not a risk factor for disease.', ar: 'حمية صحية واقية عموماً لا عامل خطر لمرض مقدمات الارتعاج إطلاقاً.' },
      { en: 'Regular exercise supports cardiovascular health and does not raise pre-eclampsia risk.', ar: 'تمرين منتظم يدعم صحة قلب وأوعية ولا يرفع خطر مقدمات الارتعاج.' },
      { en: 'Correct — previous pre-eclampsia is the strongest predictor of recurrence in later pregnancies.', ar: 'صحيح — مقدمات ارتعاج سابقة أقوى متنبئ بالتكرار بالحمول اللاحقة لدى المرأة.' },
    ],
  },
  'q-L10-011-10': {
    vignette: { en: 'Severe hypertension with headache presents late in pregnancy this evening.', ar: 'ارتفاع ضغط شديد بصداع يظهر أواخر الحمل هذا المساء في المستشفى.' },
    optionRationales: [
      { en: 'Correct — escalate urgently for severe hypertension treatment and pre-eclampsia assessment immediately now.', ar: 'صحيح — صعّد عاجلاً لعلاج ارتفاع شديد وتقييم مقدمات ارتعاج فوراً الآن.' },
      { en: 'Reassurance risks stroke or eclampsia from uncontrolled severe hypertension untreated tonight.', ar: 'طمأنة تخاطر بسكتة أو ارتعاج من ارتفاع شديد غير مضبوط الليلة.' },
      { en: 'Home rest delays treatment while cerebral and placental complications may develop.', ar: 'راحة منزلية تؤخر علاجاً بينما مضاعفات دماغية ومشيمية قد تتطور بسرعة.' },
      { en: 'Ignoring severe hypertension with headache is dangerous and professionally indefensible practice.', ar: 'تجاهل ارتفاع شديد بصداع خطير وممارسة لا تُدافع مهنياً إطلاقاً أبداً.' },
    ],
  },
  'q-L10-011-11': {
    vignette: { en: 'Improved readings tempt a woman to stop her labetalol tablets.', ar: 'قراءات متحسنة تغري امرأة إيقاف أقراص لابيتالول الخاصة بها دون استشارة طبية.' },
    optionRationales: [
      { en: 'Abrupt stopping risks rebound hypertension and loss of placental perfusion control.', ar: 'إيقاف مفاجئ يخاطر بارتفاع ارتدادي وفقدان ضبط تروية المشيمة الجنينية الآمنة.' },
      { en: 'Correct — continue as prescribed and review any changes with the maternity team.', ar: 'صحيح — استمري كما وُصف وراجعي أي تغييرات مع فريق الأمومة المعالج.' },
      { en: 'Doubling doses without prescription risks maternal hypotension and fetal compromise developing.', ar: 'مضاعفة جرعات دون وصفة تخاطر بانخفاض أم وضائقة جنين تتطور تدريجياً.' },
      { en: 'Taking tablets only when unwell leaves hypertension uncontrolled between symptomatic episodes.', ar: 'أخذ أقراص عند مرض فقط يترك ارتفاعاً غير مضبوط بين نوبات عرضية.' },
    ],
  },
  'q-L10-011-12': {
    vignette: { en: 'Long-term follow-up after gestational hypertension is discussed before discharge home.', ar: 'تُناقش متابعة طويلة أمد بعد ارتفاع ضغط الحمل قبل الخروج للمنزل.' },
    optionRationales: [
      { en: 'No follow-up misses future hypertension and cardiovascular risk that remains elevated.', ar: 'بلا متابعة يفوت ارتفاع مستقبلي وخطر قلب وعائي يبقى مرتفعاً لديها.' },
      { en: 'Exercise is encouraged for cardiovascular health, not avoided after gestational hypertension.', ar: 'تمرين مشجع لصحة قلب وأوعية لا يُتجنب بعد ارتفاع ضغط الحمل.' },
      { en: 'Correct — lifelong cardiovascular risk is higher, so regular blood pressure follow-up matters.', ar: 'صحيح — خطر قلب وعائي مدى الحياة أعلى لذا متابعة ضغط منتظمة تهم.' },
      { en: 'Stopping all checks leaves silent hypertension undetected until complications occur later.', ar: 'إيقاف كل فحوص يترك ارتفاعاً صامتاً غير مكتشف حتى مضاعفات لاحقة خطيرة.' },
    ],
  },
  // quiz-NV-L10-012 — Pre-eclampsia: Recognition, Assessment and Management
  'q-L10-012-01': {
    vignette: { en: 'Pre-eclampsia timing is clarified during antenatal hypertension teaching for students.', ar: 'يُوضح توقيت مقدمات الارتعاج أثناء تعليم ارتفاع ضغط الحمل للطالبات بالمستشفى.' },
    optionRationales: [
      { en: 'Correct — pre-eclampsia arises after twenty weeks, reflecting abnormal placental development effects.', ar: 'صحيح — مقدمات الارتعاج تنشأ بعد عشرين أسبوعاً عاكسة آثار تطور مشيمة شاذ.' },
      { en: 'Four weeks is far too early; hypertension then suggests chronic disease.', ar: 'أربعة أسابيع مبكر جداً فارتفاع حينها يشير مرضاً مزمناً سابقاً للحمل.' },
      { en: 'It can occur postpartum too, but classic onset is during pregnancy.', ar: 'قد تحدث بعد الولادة أيضاً لكن بدء كلاسيكي أثناء الحمل نفسه.' },
      { en: 'At conception the placenta is not yet driving maternal endothelial dysfunction.', ar: 'عند الحمل المشيمة لا تقود بعد خلل بطانة وعائية لدى الأم.' },
    ],
  },
  'q-L10-012-02': {
    vignette: { en: 'Severe hypertension thresholds trigger urgent treatment protocols on labour ward.', ar: 'حدود ارتفاع شديد تطلق بروتوكولات علاج عاجلة بجناح المخاض والولادة بالمستشفى.' },
    optionRationales: [
      { en: 'That reading is below hypertension thresholds and needs only routine surveillance.', ar: 'تلك القراءة دون حدود ارتفاع وتحتاج مراقبة روتينية فقط دون تصعيد.' },
      { en: 'Correct — severe hypertension at that level needs urgent treatment preventing maternal stroke.', ar: 'صحيح — ارتفاع شديد بذلك المستوى يحتاج علاجاً عاجلاً يمنع سكتة الأم.' },
      { en: 'A low-normal reading poses no hypertensive emergency for mother or fetus.', ar: 'قراءة منخفضة طبيعية لا تشكل طارئ ارتفاع للأم أو الجنين إطلاقاً.' },
      { en: 'Normal blood pressure requires no urgent antihypertensive treatment in pregnancy care.', ar: 'ضغط دم طبيعي لا يتطلب علاج خافض عاجلاً برعاية الحمل إطلاقاً.' },
    ],
  },
  'q-L10-012-03': {
    vignette: { en: 'Seizure prophylaxis is started for severe pre-eclampsia on labour ward.', ar: 'تُبدأ وقاية نوبات لمقدمات ارتعاج شديدة بجناح المخاض والولادة بالمستشفى اليوم.' },
    optionRationales: [
      { en: 'Insulin controls glucose and has no anticonvulsant role in pre-eclampsia management.', ar: 'الإنسولين يضبط غلوكوزاً وبلا دور مضاد نوبات بتدبير مقدمات الارتعاج إطلاقاً.' },
      { en: 'Paracetamol relieves pain and fever, not eclamptic seizure risk itself either.', ar: 'باراسيتامول يخفف ألماً وحمى لا خطر نوبة ارتعاج نفسه إطلاقاً أبداً.' },
      { en: 'Correct — magnesium sulphate prevents eclamptic seizures more effectively than other anticonvulsants studied.', ar: 'صحيح — كبريتات مغنيسيوم تمنع نوبات ارتعاج بفعالية أكثر مضادات نوبات أخرى مدروسة.' },
      { en: 'Amoxicillin treats bacterial infection and cannot prevent cerebral seizure activity developing.', ar: 'أموكسيسيلين يعالج عدوى بكتيرية ولا يمنع نشاط نوبة دماغية يتطور تدريجياً.' },
    ],
  },
  'q-L10-012-04': {
    vignette: { en: 'Severe features are screened for during pre-eclampsia assessment this morning.', ar: 'تُفحص سمات شديدة أثناء تقييم مقدمات الارتعاج هذا الصباح بجناح الأمومة.' },
    optionRationales: [
      { en: 'Mild tiredness is common in pregnancy and not a severe feature.', ar: 'تعب خفيف شائع بالحمل وليس سمة شديدة لمقدمات الارتعاج إطلاقاً أبداً.' },
      { en: 'Increased appetite has no place among severe pre-eclampsia features recognised clinically.', ar: 'شهية متزايدة بلا مكان بين سمات مقدمات ارتعاج شديدة معروفة سريرياً.' },
      { en: 'Dry skin reflects environment or eczema, not cerebral or hepatic involvement.', ar: 'جلد جاف يعكس بيئة أو إكزيما لا إصابة دماغية أو كبدية.' },
      { en: 'Correct — visual flashes indicate cerebral involvement and mark disease as severe.', ar: 'صحيح — ومضات بصرية تشير إصابة دماغية وتعلّم المرض شديداً يحتاج تصعيداً.' },
    ],
  },
  'q-L10-012-05': {
    vignette: { en: 'Magnesium infusion monitoring is charted hourly for a pre-eclamptic woman.', ar: 'تُرسم مراقبة تسريب مغنيسيوم كل ساعة لامرأة بمقدمات ارتعاج شديدة بالمستشفى.' },
    optionRationales: [
      { en: 'Correct — respiratory rate and reflexes fade early as magnesium toxicity develops.', ar: 'صحيح — معدل تنفس ومنعكسات تختفي مبكراً إذ تتطور سمية مغنيسيوم تدريجياً.' },
      { en: 'Weight tracks fluid balance but cannot detect neuromuscular magnesium toxicity signs.', ar: 'وزن يتتبع توازن سوائل لكن لا يكشف علامات سمية مغنيسيوم عصبية عضلية.' },
      { en: 'Hair growth is irrelevant to acute magnesium safety monitoring in hospital.', ar: 'نمو شعر غير ذي صلة بمراقبة سلامة مغنيسيوم حادة بالمستشفى إطلاقاً.' },
      { en: 'Appetite changes do not warn of respiratory depression from magnesium excess.', ar: 'تغيرات شهية لا تحذر من اكتئاب تنفس من زيادة مغنيسيوم خطيرة.' },
    ],
  },
  'q-L10-012-06': {
    vignette: { en: 'The antidote is checked at the bedside before magnesium infusion starts.', ar: 'يُفحص الترياق بجانب السرير قبل بدء تسريب مغنيسيوم للمرأة المريضة.' },
    optionRationales: [
      { en: 'Naloxone reverses opioids, not magnesium neuromuscular and respiratory depression effects either.', ar: 'نالوكسون يعكس أفيونات لا آثار اكتئاب مغنيسيوم عصبي عضلي وتنفسي إطلاقاً.' },
      { en: 'Correct — calcium gluconate antagonises magnesium toxicity and must be immediately available bedside.', ar: 'صحيح — غلوكونات كالسيوم تعاكس سمية مغنيسيوم ويجب توفرها فوراً بجانب السرير.' },
      { en: 'Flumazenil reverses benzodiazepines and has no role in magnesium toxicity treatment.', ar: 'فلومازينيل يعكس بنزوديازيبينات وبلا دور بعلاج سمية مغنيسيوم إطلاقاً أبداً نهائياً.' },
      { en: 'Atropine treats symptomatic bradycardia, not magnesium-induced respiratory depression specifically here.', ar: 'أتروبين يعالج بطء قلب عرضياً لا اكتئاب تنفس مستحث مغنيسيوم تحديداً هنا.' },
    ],
  },
  'q-L10-012-07': {
    vignette: { en: 'Definitive management is discussed when pre-eclampsia worsens despite treatment given.', ar: 'يُناقش تدبير نهائي عندما تسوء مقدمات ارتعاج رغم علاج مقدم لها.' },
    optionRationales: [
      { en: 'Bed rest does not remove the diseased placenta driving endothelial dysfunction.', ar: 'راحة سرير لا تزيل مشيمة مريضة تقود خلل بطانة وعائية لدى الأم.' },
      { en: 'Diuretics risk intravascular depletion and do not cure placental disease process.', ar: 'مدرات بول تخاطر بنضوب داخل وعائي ولا تشفي عملية مرض مشيمة.' },
      { en: 'Correct — delivery removes the placenta, the source of pre-eclampsia disease process.', ar: 'صحيح — الولادة تزيل المشيمة مصدر عملية مرض مقدمات الارتعاج لدى الأم.' },
      { en: 'Aspirin is preventive earlier in pregnancy, not treatment for established disease.', ar: 'أسبرين وقائي أبكر بالحمل لا علاج لمرض قائم بالفعل لدى المرأة.' },
    ],
  },
  'q-L10-012-08': {
    vignette: { en: 'Fluid balance is restricted carefully in severe pre-eclampsia management plans.', ar: 'يُقيد توازن سوائل بحذر بخطط تدبير مقدمات ارتعاج شديدة بالمستشفى اليوم.' },
    optionRationales: [
      { en: 'Anaemia is not the feared consequence of fluid overload in pre-eclampsia.', ar: 'فقر دم ليس نتيجة مخوفة لحمل سوائل زائد بمقدمات الارتعاج إطلاقاً.' },
      { en: 'Hypoglycaemia relates to glucose regulation, not capillary leak fluid shifts either.', ar: 'نقص سكر يرتبط بتنظيم غلوكوز لا تحولات سوائل تسرب شعيرات إطلاقاً.' },
      { en: 'Constipation is unrelated to pulmonary capillary leak from fluid overload states.', ar: 'إمساك غير مرتبط بتسرب شعيرات رئوية من حالات حمل سوائل زائد.' },
      { en: 'Correct — capillary leak plus fluid overload readily precipitates pulmonary oedema in pre-eclampsia.', ar: 'صحيح — تسرب شعيرات مع حمل سوائل يرسب بسهولة وذمة رئوية بمقدمات الارتعاج.' },
    ],
  },
  'q-L10-012-09': {
    vignette: { en: 'Antenatal corticosteroids are offered before anticipated preterm delivery this week.', ar: 'تُعرض كورتيكوستيرويدات قبل ولادة مبكرة متوقعة هذا الأسبوع للمرأة الحامل المريضة.' },
    optionRationales: [
      { en: 'Correct — corticosteroids accelerate fetal lung maturity, reducing respiratory distress after preterm birth.', ar: 'صحيح — كورتيكوستيرويدات تسرع نضج رئة جنين مخففة ضائقة تنفس بعد ولادة مبكرة.' },
      { en: 'Steroids do not treat maternal hypertension and may raise glucose levels.', ar: 'ستيرويدات لا تعالج ارتفاع أم وقد ترفع مستويات غلوكوز لديها مؤقتاً.' },
      { en: 'Curing pre-eclampsia requires delivery, not antenatal corticosteroid injections for fetus alone.', ar: 'شفاء مقدمات ارتعاج يتطلب ولادة لا حقن كورتيكوستيرويد قبلها للجنين وحده.' },
      { en: 'Infection prevention is not the purpose; steroids can mask infection signs.', ar: 'منع عدوى ليس الغرض فستيرويدات قد تخفي علامات عدوى لدى الأم.' },
    ],
  },
  'q-L10-012-10': {
    vignette: { en: 'Slow breathing and absent reflexes appear during magnesium infusion therapy.', ar: 'تنفس بطيء ومنعكسات غائبة تظهران أثناء علاج تسريب مغنيسيوم للمرأة المريضة.' },
    optionRationales: [
      { en: 'Continuing infusion deepens respiratory depression toward respiratory arrest without urgent intervention.', ar: 'استمرار تسريب يعمق اكتئاب تنفس نحو توقف تنفس دون تدخل عاجل.' },
      { en: 'Correct — stop infusion, call urgently and prepare calcium gluconate for toxicity reversal.', ar: 'صحيح — أوقف تسريباً واتصل عاجلاً وجهز غلوكونات كالسيوم لعكس سمية مغنيسيوم.' },
      { en: 'More magnesium would worsen toxicity and could stop her breathing entirely.', ar: 'مغنيسيوم أكثر يفاقم سمية وقد يوقف تنفسها تماماً دون إنعاش فوري.' },
      { en: 'Observation alone lets toxicity progress while antidote and help are delayed.', ar: 'ملاحظة وحدها تتيح سمية تتقدم بينما ترياق ومساعدة يتأخران خطيراً جداً.' },
    ],
  },
  'q-L10-012-11': {
    vignette: { en: 'Sudden epigastric pain with vomiting complicates pre-eclampsia this afternoon unexpectedly.', ar: 'ألم شرسوفي مفاجئ بقيء يعقد مقدمات ارتعاج بعد ظهر اليوم فجأة.' },
    optionRationales: [
      { en: 'Gastritis would not explain this picture within severe pre-eclampsia context safely.', ar: 'التهاب معدة لا يفسر هذه الصورة بسياق مقدمات ارتعاج شديدة بأمان.' },
      { en: 'Reflux is common in pregnancy but this presentation demands excluding HELLP.', ar: 'ارتجاع شائع بالحمل لكن هذا العرض يتطلب استبعاد متلازمة هيلب عاجلاً.' },
      { en: 'Correct — suspect HELLP syndrome or hepatic involvement and obtain urgent blood tests.', ar: 'صحيح — اشتبه متلازمة هيلب أو إصابة كبدية واحصل فحوص دم عاجلة فوراً.' },
      { en: 'Anxiety does not cause epigastric pain with vomiting in pre-eclampsia assessment.', ar: 'قلق لا يسبب ألماً شرسوفياً بقيء بتقييم مقدمات ارتعاج لدى المرأة.' },
    ],
  },
  'q-L10-012-12': {
    vignette: { en: 'The care environment is adjusted for a woman at seizure risk.', ar: 'تُعدل بيئة رعاية لامرأة بخطر نوبة ارتعاج في جناح الأمومة اليوم.' },
    optionRationales: [
      { en: 'Bright lights and crowds increase sensory stimulation and seizure trigger risk.', ar: 'أضواء ساطعة وحشود تزيد تنبيهاً حسياً وخطر محفز نوبة لدى المريضة.' },
      { en: 'Loud noise adds stimulation that may precipitate an eclamptic seizure episode.', ar: 'ضجيج عالٍ يضيف تنبيهاً قد يرسب نوبة ارتعاج لدى المرأة المريضة.' },
      { en: 'Frequent walking is unsafe with severe hypertension and seizure risk present.', ar: 'مشي متكرر غير آمن بارتفاع شديد وخطر نوبة حاضر لدى المريضة.' },
      { en: 'Correct — quiet dim surroundings with minimal stimulation reduce eclamptic seizure trigger risk.', ar: 'صحيح — محيط هادئ خافت بتنبيه أدنى يقلل خطر محفز نوبة ارتعاج كثيراً.' },
    ],
  },
  // quiz-NV-L10-013 — Eclampsia and HELLP Syndrome: Emergency Nursing Care
  'q-L10-013-01': {
    vignette: { en: 'Eclampsia definition is clarified after a seizure on the ward.', ar: 'يُوضح تعريف الارتعاج بعد نوبة بجناح الأمومة في المستشفى هذا الصباح.' },
    optionRationales: [
      { en: 'Hypertension alone, however severe, is not eclampsia without seizure activity occurring.', ar: 'ارتفاع وحده مهما اشتد ليس ارتعاجاً دون حدوث نشاط نوبة فعلاً.' },
      { en: 'Correct — seizures in a woman with pre-eclampsia define eclampsia once other causes excluded.', ar: 'صحيح — نوبات لدى امرأة بمقدمات ارتعاج تعرّف ارتعاجاً بعد استبعاد أسباب أخرى.' },
      { en: 'Proteinuria alone marks renal involvement, not the seizure disorder of eclampsia.', ar: 'بروتين بول وحده يعلّم إصابة كلوية لا اضطراب نوبة الارتعاج نفسه.' },
      { en: 'Oedema is common and nonspecific, never sufficient to diagnose eclampsia alone.', ar: 'وذمة شائعة غير نوعية ولا تكفي أبداً لتشخيص ارتعاج وحدها إطلاقاً.' },
    ],
  },
  'q-L10-013-02': {
    vignette: { en: 'Anticonvulsant choice for eclamptic seizures is reviewed in emergency teaching.', ar: 'يُراجع اختيار مضاد نوبات لنوبات ارتعاج بتعليم طوارئ لطاقم الأمومة اليوم.' },
    optionRationales: [
      { en: 'Phenytoin is less effective than magnesium for preventing recurrent eclamptic seizures.', ar: 'فينيتوين أقل فعالية من مغنيسيوم لمنع نوبات ارتعاج متكررة لدى المرأة.' },
      { en: 'Insulin lowers glucose and has no anticonvulsant action in eclampsia management.', ar: 'إنسولين يخفض غلوكوزاً وبلا فعل مضاد نوبات بتدبير ارتعاج إطلاقاً أبداً.' },
      { en: 'Correct — magnesium sulphate is drug of choice controlling and preventing eclamptic seizures.', ar: 'صحيح — كبريتات مغنيسيوم دواء اختيار يضبط ويمنع نوبات ارتعاج لدى المرأة.' },
      { en: 'Aspirin is preventive earlier, not treatment for active eclamptic seizures tonight.', ar: 'أسبرين وقائي أبكر لا علاج لنوبات ارتعاج نشطة الليلة لدى المريضة.' },
    ],
  },
  'q-L10-013-03': {
    vignette: { en: 'The HELLP acronym is unpacked during a severe pre-eclampsia handover.', ar: 'يُفك اختصار هيلب أثناء تسليم مقدمات ارتعاج شديدة لطاقم المناوبة الليلي.' },
    optionRationales: [
      { en: 'Those body parts do not form the laboratory syndrome acronym meaning here.', ar: 'تلك أجزاء جسم لا تشكل معنى اختصار متلازمة مخبرية هنا إطلاقاً.' },
      { en: 'That organ list misstates a haematological and hepatic laboratory syndrome definition.', ar: 'قائمة أعضاء تلك تخطئ تعريف متلازمة مخبرية دموية وكبدية معروفة سريرياً.' },
      { en: 'Energy and protein words are invented and unrelated to HELLP criteria.', ar: 'كلمات طاقة وبروتين مخترعة وغير مرتبطة بمعايير هيلب السريرية إطلاقاً أبداً.' },
      { en: 'Correct — haemolysis, elevated liver enzymes and low platelets define HELLP syndrome.', ar: 'صحيح — انحلال دم وإنزيمات كبد مرتفعة وصفائح منخفضة تعرّف متلازمة هيلب.' },
    ],
  },
  'q-L10-013-04': {
    vignette: { en: 'Positioning during an eclamptic seizure protects mother and fetus together.', ar: 'وضعية أثناء نوبة ارتعاج تحمي الأم والجنين معاً بجناح الأمومة.' },
    optionRationales: [
      { en: 'Correct — left lateral protects airway and relieves vena cava compression simultaneously.', ar: 'صحيح — جانبية يسرى تحمي مجرى هواء وتخفف ضغط وريد أجوف معاً.' },
      { en: 'Supine flat risks aspiration and aortocaval compression during seizure activity itself.', ar: 'استلقاء مسطح يخاطر بشفط وضغط أبهري أجوف أثناء نشاط نوبة نفسه.' },
      { en: 'Prone positioning endangers airway and gravid abdomen during convulsions occurring now.', ar: 'وضعية انبطاح تعرض مجرى هواء وبطناً حاملاً للخطر أثناء تشنجات حاصلة.' },
      { en: 'Sitting upright risks falls and airway compromise while she convulses uncontrollably.', ar: 'جلوس منتصبة يخاطر بسقوط وتسوية مجرى هواء بينما تتشنج دون ضبط.' },
    ],
  },
  'q-L10-013-05': {
    vignette: { en: 'HELLP warning signs are sought in a woman with pre-eclampsia.', ar: 'تُبحث علامات تحذير هيلب لدى امرأة بمقدمات ارتعاج في جناح الأمومة.' },
    optionRationales: [
      { en: 'Mild ankle swelling is ubiquitous in pregnancy and not HELLP-specific.', ar: 'تورم كاحل خفيف منتشر بالحمل وليس نوعياً لمتلازمة هيلب إطلاقاً أبداً.' },
      { en: 'Correct — right upper quadrant pain with low platelets strongly suggests HELLP syndrome.', ar: 'صحيح — ألم ربع علوي أيمن بصفائح منخفضة يشير بقوة متلازمة هيلب.' },
      { en: 'Increased appetite has no association with hepatic capsule distension pain syndromes.', ar: 'شهية متزايدة بلا ارتباط بمتلازمات ألم تمدد محفظة كبد لدى المرأة.' },
      { en: 'Dry cough points respiratory, not toward haemolysis and thrombocytopenia laboratory changes.', ar: 'سعال جاف يشير تنفسياً لا نحو انحلال دم ونقص صفائح مخبرياً.' },
    ],
  },
  'q-L10-013-06': {
    vignette: { en: 'Early magnesium toxicity signs are checked hourly during infusion therapy.', ar: 'تُفحص علامات سمية مغنيسيوم مبكرة كل ساعة أثناء علاج تسريب وريدي.' },
    optionRationales: [
      { en: 'Hypertension reflects underlying disease; magnesium excess lowers blood pressure instead typically.', ar: 'ارتفاع يعكس مرضاً أساسياً وزيادة مغنيسيوم تخفض ضغط دم بدلاً عادة.' },
      { en: 'Tachycardia is not the classic early neuromuscular sign of magnesium toxicity.', ar: 'تسارع قلب ليس علامة عصبية عضلية مبكرة كلاسيكية لسمية مغنيسيوم إطلاقاً.' },
      { en: 'Correct — deep tendon reflexes disappear before respiratory depression as magnesium accumulates.', ar: 'صحيح — منعكسات وترية عميقة تختفي قبل اكتئاب تنفس إذ يتراكم مغنيسيوم.' },
      { en: 'Fever suggests infection or inflammation, not magnesium accumulation in blood.', ar: 'حمى تشير عدوى أو التهاباً لا تراكم مغنيسيوم بالدم إطلاقاً أبداً.' },
    ],
  },
  'q-L10-013-07': {
    vignette: { en: 'Severe hepatic involvement complications are discussed in HELLP syndrome care.', ar: 'تُناقش مضاعفات إصابة كبدية شديدة برعاية متلازمة هيلب في وحدة الأمومة.' },
    optionRationales: [
      { en: 'Asthma is an airway disease unrelated to hepatic haematoma complications developing.', ar: 'ربو مرض مجرى هواء غير مرتبط بمضاعفات ورم دموي كبدي يتطور.' },
      { en: 'Gout affects joints through urate crystals, not HELLP hepatic pathology either.', ar: 'نقرس يؤثر مفاصل ببلورات يورات لا مرض كبد هيلب إطلاقاً أبداً نهائياً.' },
      { en: 'Cataract is lens opacity with no link to severe pre-eclampsia variants.', ar: 'ساد عتامة عدسة بلا صلة بمتغيرات مقدمات ارتعاج شديدة لدى المرأة.' },
      { en: 'Correct — subcapsular liver haematoma can rupture, causing catastrophic haemorrhage in HELLP syndrome.', ar: 'صحيح — ورم دموي كبدي تحت محفظة قد يتمزق مسبباً نزيفاً كارثياً بهيلب.' },
    ],
  },
  'q-L10-013-08': {
    vignette: { en: 'The room environment is set for a woman recovering from eclampsia.', ar: 'تُضبط بيئة غرفة لامرأة تتعافى من ارتعاج بوحدة رعاية أمومة عالية.' },
    optionRationales: [
      { en: 'Correct — quiet dark room with minimal stimulation reduces further seizure trigger risk.', ar: 'صحيح — غرفة هادئة مظلمة بتنبيه أدنى تقلل خطر محفز نوبة إضافية.' },
      { en: 'Bright lights increase sensory stimulation and may precipitate another seizure episode.', ar: 'أضواء ساطعة تزيد تنبيهاً حسياً وقد ترسب نوبة أخرى لدى المريضة.' },
      { en: 'Loud noise similarly stimulates a cerebrally irritable woman after eclampsia episode.', ar: 'ضجيج عالٍ ينبه بالمثل امرأة متهيجة دماغياً بعد نوبة ارتعاج سابقة.' },
      { en: 'Frequent movement and handling add stimulation and fall risk unnecessarily tonight.', ar: 'حركة ومعالجة متكررة تضيف تنبيهاً وخطر سقوط دون ضرورة الليلة أبداً.' },
    ],
  },
  'q-L10-013-09': {
    vignette: { en: 'Hourly urine output is charted during magnesium therapy for eclampsia.', ar: 'يُرسم إخراج بول كل ساعة أثناء علاج مغنيسيوم لارتعاج المرأة المريضة.' },
    optionRationales: [
      { en: 'Intake charts matter, but output monitoring here has specific safety purposes.', ar: 'مخططات مدخول تهم لكن مراقبة إخراج هنا لأغراض سلامة نوعية مهمة.' },
      { en: 'Correct — oliguria signals renal involvement and magnesium accumulation risk requiring dose review.', ar: 'صحيح — قلة بول تشير إصابة كلوية وخطر تراكم مغنيسيوم يتطلب مراجعة جرعة.' },
      { en: 'Glucose assessment uses blood or urine dipstick, not hourly output volume.', ar: 'تقييم غلوكوز يستخدم دماً أو شريط بول لا حجم إخراج ساعي.' },
      { en: 'Infection screening needs culture; output volume alone cannot diagnose urinary infection.', ar: 'فحص عدوى يحتاج مزرعة وحجم إخراج وحده لا يشخص عدوى بولية.' },
    ],
  },
  'q-L10-013-10': {
    vignette: { en: 'A seizure begins suddenly in a woman with pre-eclampsia.', ar: 'نوبة تبدأ فجأة لدى امرأة بمقدمات ارتعاج بجناح الأمومة هذا المساء.' },
    optionRationales: [
      { en: 'Oral fluids during convulsions risk aspiration into an unprotected airway dangerously.', ar: 'سوائل فموية أثناء تشنجات تخاطر بشفط داخل مجرى هواء غير محمي.' },
      { en: 'Leaving her alone risks injury, aspiration and delayed emergency treatment fatally.', ar: 'تركها وحدها يخاطر بإصابة وشفط وعلاج طارئ متأخر قاتلاً للأسف الشديد.' },
      { en: 'Correct — call for help, protect airway, position laterally and give oxygen.', ar: 'صحيح — اتصل مساعدة واحم مجرى هواء وضع جانبياً وأعط أكسجيناً فوراً.' },
      { en: 'Documentation follows resuscitation; writing first delays life-saving airway actions critically badly.', ar: 'توثيق يتبع إنعاشاً وكتابة أولاً تؤخر إجراءات مجرى هواء منقذة حياة.' },
    ],
  },
  'q-L10-013-11': {
    vignette: { en: 'Absent reflexes with very slow breathing complicate magnesium infusion therapy.', ar: 'منعكسات غائبة بتنفس بطيء جداً تعقد علاج تسريب مغنيسيوم للمرأة المريضة.' },
    optionRationales: [
      { en: 'Increasing magnesium would deepen respiratory depression toward arrest and death quickly.', ar: 'زيادة مغنيسيوم تعمق اكتئاب تنفس نحو توقف وموت بسرعة كبيرة خطيرة.' },
      { en: 'Observation alone watches toxicity worsen without stopping its cause immediately now.', ar: 'ملاحظة وحدها تراقب سمية تسوء دون إيقاف سببها فوراً الآن أبداً.' },
      { en: 'Oxygen supports saturation but does not reverse magnesium neuromuscular blockade itself.', ar: 'أكسجين يدعم تشبعاً لكن لا يعكس حصار مغنيسيوم عصبي عضلي نفسه.' },
      { en: 'Correct — stop magnesium, call urgently and give calcium gluconate antidote as prescribed.', ar: 'صحيح — أوقف مغنيسيوم واتصل عاجلاً وأعط ترياق غلوكونات كالسيوم كما وُصف.' },
    ],
  },
  'q-L10-013-12': {
    vignette: { en: 'Postnatal eclampsia risk is explained before discharge after severe pre-eclampsia.', ar: 'يُشرح خطر ارتعاج بعد ولادة قبل خروج بعد مقدمات ارتعاج شديدة.' },
    optionRationales: [
      { en: 'Correct — eclampsia can occur up to about four weeks after birth still.', ar: 'صحيح — ارتعاج قد يحدث حتى نحو أربعة أسابيع بعد الولادة أيضاً.' },
      { en: 'Never after birth is false reassurance; postpartum seizures are well recognised.', ar: 'أبداً بعد ولادة طمأنة زائفة فنوبات بعدها معروفة جيداً سريرياً عالمياً.' },
      { en: 'Labour is one risk period, but risk continues into the puerperium.', ar: 'مخاض فترة خطر واحدة لكن خطراً يستمر داخل نفاس المرأة بعدها.' },
      { en: 'Before twenty weeks eclampsia is rare; timing described is simply wrong.', ar: 'قبل عشرين أسبوعاً ارتعاج نادر والتوقيت الموصوف خاطئ ببساطة تماماً أبداً.' },
    ],
  },
  // quiz-NV-L10-014 — Gestational Diabetes Mellitus: Screening and Management
  'q-L10-014-01': {
    vignette: { en: 'Gestational diabetes screening timing is booked for a high-risk woman.', ar: 'يُحجز توقيت فحص سكري حمل لامرأة عالية الخطر بعيادة متابعة الحمل.' },
    optionRationales: [
      { en: 'Four weeks precedes placental insulin resistance that reveals gestational diabetes later.', ar: 'أربعة أسابيع تسبق مقاومة إنسولين مشيمية تكشف سكري حمل لاحقاً لدى المرأة.' },
      { en: 'Forty weeks leaves no time to control glucose before birth occurs.', ar: 'أربعون أسبوعاً لا يترك وقتاً لضبط غلوكوز قبل حدوث الولادة أبداً.' },
      { en: 'Correct — screening around twenty-four to twenty-eight weeks catches peak insulin resistance period.', ar: 'صحيح — فحص حول أربعة وعشرين لثمانية وعشرين أسبوعاً يلتقط ذروة مقاومة إنسولين.' },
      { en: 'After birth testing checks persistence, not screening during pregnancy itself either.', ar: 'فحص بعد ولادة يتحقق استمراراً لا غربلة أثناء حمل نفسه إطلاقاً.' },
    ],
  },
  'q-L10-014-02': {
    vignette: { en: 'The diagnostic test for gestational diabetes is explained before fasting.', ar: 'يُشرح فحص تشخيص سكري حمل قبل صيام المرأة لموعد مختبر الغد.' },
    optionRationales: [
      { en: 'Chest imaging shows lungs and cannot measure glucose handling in pregnancy.', ar: 'تصوير صدر يظهر رئتين ولا يقيس تدبير غلوكوز أثناء الحمل إطلاقاً.' },
      { en: 'An electrocardiogram records heart rhythm, unrelated to glucose tolerance assessment entirely.', ar: 'تخطيط قلب يسجل نظم قلب غير مرتبط بتقييم تحمل غلوكوز تماماً.' },
      { en: 'Urine dipstick alone is too insensitive to diagnose gestational diabetes reliably.', ar: 'شريط بول وحده غير حساس كفاية لتشخيص سكري حمل بموثوقية سريرية.' },
      { en: 'Correct — an oral glucose tolerance test measures response to a standard glucose load.', ar: 'صحيح — فحص تحمل غلوكوز فموي يقيس استجابة لحمل غلوكوز معياري محدد.' },
    ],
  },
  'q-L10-014-03': {
    vignette: { en: 'Fetal effects of maternal hyperglycaemia are discussed at diabetes clinic.', ar: 'تُناقش آثار فرط سكر أم على جنين بعيادة سكري الحمل المتخصصة.' },
    optionRationales: [
      { en: 'Correct — maternal glucose crosses placenta, driving fetal insulin and excessive growth macrosomia.', ar: 'صحيح — غلوكوز أم يعبر مشيمة قائداً إنسولين جنين ونمواً مفرطاً عملاقاً.' },
      { en: 'Growth restriction links placental insufficiency more than uncomplicated gestational diabetes hyperglycaemia.', ar: 'تقييد نمو يرتبط قصور مشيمة أكثر من فرط سكر حمل غير معقد.' },
      { en: 'Fetal anaemia suggests haemolysis or parvovirus, not maternal glucose excess effects.', ar: 'فقر دم جنين يشير انحلالاً أو بارفو لا آثار زيادة غلوكوز أم.' },
      { en: 'Jaundice is mainly neonatal after birth, not the characteristic fetal complication.', ar: 'يرقان وليدي أساساً بعد ولادة لا مضاعفة جنينية مميزة لسكري حمل.' },
    ],
  },
  'q-L10-014-04': {
    vignette: { en: 'Newborn monitoring after gestational diabetes is planned before delivery day.', ar: 'تُخطط مراقبة وليد بعد سكري حمل قبل يوم الولادة بالمستشفى مسبقاً.' },
    optionRationales: [
      { en: 'High calcium is not the characteristic metabolic problem after diabetic pregnancy.', ar: 'كالسيوم مرتفع ليس مشكلة أيضية مميزة بعد حمل سكري لدى الوليد.' },
      { en: 'Correct — persistent fetal hyperinsulinism causes neonatal hypoglycaemia once maternal glucose supply stops.', ar: 'صحيح — فرط إنسولين جنين مستمر يسبب نقص سكر وليد عند توقف إمداد أم.' },
      { en: 'Polycythaemia can occur, but hypoglycaemia is the common monitored neonatal problem.', ar: 'كثرة كريات قد تحدث لكن نقص سكر مشكلة وليد شائعة مراقبة أساساً.' },
      { en: 'Newborn hypertension is uncommon and not linked to maternal gestational diabetes.', ar: 'ارتفاع ضغط وليد غير شائع وغير مرتبط بسكري حمل أم إطلاقاً.' },
    ],
  },
  'q-L10-014-05': {
    vignette: { en: 'First-line gestational diabetes management is agreed with the woman today.', ar: 'يُتفق تدبير خط أول سكري حمل مع المرأة اليوم بعيادة متخصصة.' },
    optionRationales: [
      { en: 'Insulin is added when lifestyle measures fail, not automatically at diagnosis.', ar: 'إنسولين يضاف عند فشل تدابير نمط حياة لا تلقائياً عند تشخيص.' },
      { en: 'No treatment leaves hyperglycaemia driving macrosomia and birth complications unchecked dangerously.', ar: 'بلا علاج يبقى فرط سكر قائداً عملقة ومضاعفات ولادة دون ضبط.' },
      { en: 'Correct — diet and exercise control glucose for many women with gestational diabetes.', ar: 'صحيح — حمية وتمرين يضبطان غلوكوزاً لكثير نساء بسكري حمل بفعالية جيدة.' },
      { en: 'Fasting risks ketosis and hypoglycaemia without improving overall glucose patterns safely.', ar: 'صيام يخاطر بكيتوزية ونقص سكر دون تحسين أنماط غلوكوز عامة بأمان.' },
    ],
  },
  'q-L10-014-06': {
    vignette: { en: 'Fasting glucose targets are set in her self-monitoring diary today.', ar: 'تُضبط أهداف غلوكوز صائم بمفكرة مراقبتها الذاتية اليوم بعيادة سكري الحمل.' },
    optionRationales: [
      { en: 'That level is far above target and would sustain fetal hyperinsulinism.', ar: 'ذلك المستوى فوق هدف بكثير ويديم فرط إنسولين جنين داخل رحم.' },
      { en: 'That level is hypoglycaemic and unsafe as a fasting target aim.', ar: 'ذلك المستوى نقص سكر وغير آمن كهدف صائم مقصود للمرأة الحامل.' },
      { en: 'That threshold is too permissive for fasting control in gestational diabetes.', ar: 'ذلك الحد متساهل جداً لضبط صائم بسكري حمل لدى المرأة الحامل.' },
      { en: 'Correct — fasting glucose should stay below the tight target set by guidelines.', ar: 'صحيح — غلوكوز صائم يجب بقاؤه دون هدف ضيق تضعه إرشادات معتمدة.' },
    ],
  },
  'q-L10-014-07': {
    vignette: { en: 'Glucose remains above target despite diet and activity changes made.', ar: 'غلوكوز يبقى فوق هدف رغم تغييرات حمية ونشاط أُجريت بانتظام يومياً.' },
    optionRationales: [
      { en: 'Correct — metformin improves insulin sensitivity and may be used when lifestyle fails.', ar: 'صحيح — ميتفورمين يحسن حساسية إنسولين وقد يستخدم عند فشل نمط حياة.' },
      { en: 'Paracetamol relieves pain and fever without lowering blood glucose levels either.', ar: 'باراسيتامول يخفف ألماً وحمى دون خفض مستويات غلوكوز دم إطلاقاً أبداً.' },
      { en: 'Amoxicillin treats bacterial infection and has no glucose-lowering action in pregnancy.', ar: 'أموكسيسيلين يعالج عدوى بكتيرية وبلا فعل خافض غلوكوز أثناء الحمل إطلاقاً.' },
      { en: 'Aspirin prevents pre-eclampsia in selected women, not hyperglycaemia in gestational diabetes.', ar: 'أسبرين يمنع مقدمات ارتعاج بنساء مختارات لا فرط سكر بسكري حمل.' },
    ],
  },
  'q-L10-014-08': {
    vignette: { en: 'Postnatal diabetes testing is arranged after gestational diabetes pregnancy ends.', ar: 'يُرتب فحص سكري بعد ولادة بعد انتهاء حمل سكري لدى المرأة.' },
    optionRationales: [
      { en: 'Six months delays detecting persistent diabetes that needs treatment much sooner.', ar: 'ستة أشهر تؤخر كشف سكري مستمر يحتاج علاجاً أبكر بكثير من ذلك.' },
      { en: 'Correct — testing in the early postnatal weeks detects diabetes persisting after birth.', ar: 'صحيح — فحص بأسابيع مبكرة بعد ولادة يكشف سكرياً مستمراً بعدها لدى المرأة.' },
      { en: 'Two years is far too late for initial postnatal glucose assessment.', ar: 'سنتان متأخر جداً لتقييم غلوكوز أولي بعد ولادة لدى هذه المرأة.' },
      { en: 'Never testing misses type two diabetes developing silently after gestational diabetes.', ar: 'عدم فحص أبداً يفوت سكري نوع ثانٍ يتطور صامتاً بعد سكري حمل.' },
    ],
  },
  'q-L10-014-09': {
    vignette: { en: 'Gestational diabetes risk factors are screened at the booking visit.', ar: 'تُفحص عوامل خطر سكري حمل بزيارة حجز متابعة الحمل الأولى للمرأة.' },
    optionRationales: [
      { en: 'Low body mass index lowers, rather than raises, gestational diabetes risk generally.', ar: 'مؤشر كتلة جسم منخفض يخفض بدل رفع خطر سكري حمل عموماً.' },
      { en: 'Young first pregnancy without other factors is comparatively low risk overall.', ar: 'حمل أول شاب دون عوامل أخرى منخفض خطر نسبياً عموماً لدى النساء.' },
      { en: 'Correct — a previous large baby suggests earlier undiagnosed hyperglycaemia and recurrence risk.', ar: 'صحيح — طفل كبير سابق يشير فرط سكر غير مشخص سابقاً وخطر تكرار.' },
      { en: 'Regular exercise improves insulin sensitivity and protects against gestational diabetes development.', ar: 'تمرين منتظم يحسن حساسية إنسولين ويحمي من تطور سكري حمل كثيراً.' },
    ],
  },
  'q-L10-014-10': {
    vignette: { en: 'A jittery newborn of a diabetic mother needs prompt assessment.', ar: 'وليد مرتجف لأم سكرية يحتاج تقييماً فورياً بجناح ما بعد الولادة.' },
    optionRationales: [
      { en: 'Water provides no glucose and delays feeding and hypoglycaemia treatment dangerously.', ar: 'ماء لا يوفر غلوكوزاً ويؤخر إطعاماً وعلاج نقص سكر بشكل خطير.' },
      { en: 'Ignoring jitteriness risks seizures from untreated neonatal hypoglycaemia progressing unnoticed tonight.', ar: 'تجاهل ارتجاف يخاطر بنوبات من نقص سكر وليد غير معالج يتقدم.' },
      { en: 'Insulin would worsen hypoglycaemia catastrophically in an already hyperinsulinaemic newborn baby.', ar: 'إنسولين يفاقم نقص سكر كارثياً لدى وليد فرط إنسولين بالفعل كثيراً.' },
      { en: 'Correct — check blood glucose and feed early, escalating if levels remain low.', ar: 'صحيح — افحص غلوكوز دم وأطعم مبكراً مصعداً إن بقيت مستويات منخفضة.' },
    ],
  },
  'q-L10-014-11': {
    vignette: { en: 'Sweating with a low glucose reading occurs on insulin therapy.', ar: 'تعرق بقراءة غلوكوز منخفضة يحدث بعلاج إنسولين لدى المرأة الحامل اليوم.' },
    optionRationales: [
      { en: 'Correct — treat hypoglycaemia with fast carbohydrate and recheck glucose after treatment given.', ar: 'صحيح — عالج نقص سكر بكربوهيدرات سريعة وأعد فحص غلوكوز بعد علاج مقدم.' },
      { en: 'More insulin would drive glucose lower and risk collapse or seizure.', ar: 'إنسولين أكثر يقود غلوكوزاً أدنى ويخاطر بانهيار أو نوبة لدى المرأة.' },
      { en: 'Ignoring symptomatic hypoglycaemia risks unconsciousness, especially while driving or alone home.', ar: 'تجاهل نقص سكر عرضي يخاطر بفقدان وعي خاصة قيادة أو وحدة.' },
      { en: 'Fasting prolongs hypoglycaemia instead of correcting it with fast carbohydrate promptly.', ar: 'صيام يطيل نقص سكر بدل تصحيحه بكربوهيدرات سريعة فوراً لدى المرأة الحامل.' },
    ],
  },
  'q-L10-014-12': {
    vignette: { en: 'Future type two diabetes prevention is discussed at postnatal review.', ar: 'تُناقش وقاية سكري نوع ثانٍ مستقبلية بمراجعة ما بعد الولادة للمرأة.' },
    optionRationales: [
      { en: 'No follow-up misses silent diabetes developing after a gestational diabetes pregnancy.', ar: 'بلا متابعة يفوت سكري صامت يتطور بعد حمل سكري لدى المرأة.' },
      { en: 'Correct — weight management, activity and regular screening reduce future type two diabetes risk.', ar: 'صحيح — تدبير وزن ونشاط وفحص منتظم تقلل خطر سكري نوع ثانٍ مستقبلي.' },
      { en: 'High sugar intake worsens insulin resistance and weight gain after pregnancy.', ar: 'تناول سكر عالٍ يفاقم مقاومة إنسولين وزيادة وزن بعد حمل كثيراً.' },
      { en: 'Smoking damages vessels and worsens metabolic risk rather than protecting health.', ar: 'تدخين يضر أوعية ويفاقم خطراً أيضياً بدل حماية صحة المرأة إطلاقاً.' },
    ],
  },
  // quiz-NV-L10-015 — Antepartum Haemorrhage: Placenta Praevia and Abruption
  'q-L10-015-01': {
    vignette: { en: 'Painless bright red bleeding occurs in late pregnancy this evening.', ar: 'نزيف أحمر ساطع غير مؤلم يحدث أواخر حمل هذا المساء بالمستشفى.' },
    optionRationales: [
      { en: 'Abruption typically causes painful bleeding with a tense, tender uterus instead.', ar: 'انفصال مشيمة يسبب عادة نزيفاً مؤلماً برحم متوتر مؤلم بدلاً من ذلك.' },
      { en: 'Ectopic pregnancy presents early, not with painless late pregnancy bleeding episodes.', ar: 'حمل خارج رحم يظهر مبكراً لا بنوبات نزيف حمل متأخر غير مؤلمة.' },
      { en: 'Miscarriage is an early pregnancy event, unlike this late painless bleeding.', ar: 'إجهاض حدث حمل مبكر بخلاف هذا نزيف متأخر غير مؤلم الحالي.' },
      { en: 'Correct — painless bright red bleeding with soft uterus classically indicates placenta praevia.', ar: 'صحيح — نزيف أحمر ساطع غير مؤلم برحم لين يشير كلاسيكياً مشيمة منزاحة.' },
    ],
  },
  'q-L10-015-02': {
    vignette: { en: 'Painful bleeding with a rigid uterus presents as an emergency.', ar: 'نزيف مؤلم برحم صلب يظهر كطارئ بجناح أمومة هذا الصباح الباكر.' },
    optionRationales: [
      { en: 'Correct — painful bleeding with tense uterus suggests placental abruption separating prematurely inside.', ar: 'صحيح — نزيف مؤلم برحم متوتر يشير انفصال مشيمة مبكراً داخل رحم المرأة.' },
      { en: 'Praevia bleeding is characteristically painless with a soft, non-tender uterus palpably.', ar: 'نزيف منزاحة مميز غير مؤلم برحم لين غير مؤلم عند جس.' },
      { en: 'Fibroids do not cause acute painful bleeding with uterine rigidity antenatally.', ar: 'ألياف لا تسبب نزيفاً مؤلماً حاداً بصلابة رحم قبل ولادة إطلاقاً.' },
      { en: 'Cystitis causes urinary symptoms, not a tense uterus with haemorrhage either.', ar: 'التهاب مثانة يسبب أعراضاً بولية لا رحماً متوتراً بنزيف أيضاً إطلاقاً.' },
    ],
  },
  'q-L10-015-03': {
    vignette: { en: 'Examination choices are reviewed before assessing antepartum haemorrhage cases tonight.', ar: 'تُراجع خيارات فحص قبل تقييم حالات نزيف قبل ولادة الليلة بالمستشفى.' },
    optionRationales: [
      { en: 'Abdominal palpation is safe and assesses uterine tone and tenderness carefully.', ar: 'جس بطن آمن ويقيم توتر رحم وإيلامه بحذر لدى المرأة النازفة.' },
      { en: 'Correct — digital vaginal examination can provoke catastrophic bleeding if placenta praevia present.', ar: 'صحيح — فحص مهبلي إصبعي قد يستفز نزيفاً كارثياً إن وجدت مشيمة منزاحة.' },
      { en: 'Ultrasound locates placenta safely and should precede any vaginal examination decisions.', ar: 'موجات تحدد مشيمة بأمان ويجب أن تسبق أي قرارات فحص مهبلي.' },
      { en: 'Blood pressure measurement is essential shock assessment in antepartum haemorrhage care.', ar: 'قياس ضغط دم تقييم صدمة أساسي برعاية نزيف قبل ولادة عاجلة.' },
    ],
  },
  'q-L10-015-04': {
    vignette: { en: 'Placental site must be located after an antepartum bleeding episode.', ar: 'يجب تحديد موقع مشيمة بعد نوبة نزيف قبل ولادة لدى المرأة.' },
    optionRationales: [
      { en: 'Chest imaging cannot visualise placenta within the pregnant uterus at all.', ar: 'تصوير صدر لا يرى مشيمة داخل رحم حامل إطلاقاً أبداً نهائياً.' },
      { en: 'An electrocardiogram records maternal heart rhythm, not placental site location either.', ar: 'تخطيط قلب يسجل نظم قلب أم لا موقع مشيمة أيضاً إطلاقاً.' },
      { en: 'Correct — ultrasound locates placenta quickly and safely before any vaginal examination.', ar: 'صحيح — موجات تحدد مشيمة بسرعة وأمان قبل أي فحص مهبلي محتمل.' },
      { en: 'Bone scan images skeleton and has no role locating placenta antenatally.', ar: 'مسح عظام يصور هيكلاً وبلا دور بتحديد مشيمة قبل ولادة إطلاقاً.' },
    ],
  },
  'q-L10-015-05': {
    vignette: { en: 'Coagulation changes are anticipated in severe placental abruption cases today.', ar: 'تُتوقع تغيرات تخثر بحالات انفصال مشيمة شديدة اليوم بوحدة أمومة عالية.' },
    optionRationales: [
      { en: 'Platelets are consumed in abruption, so counts fall rather than rise.', ar: 'صفائح تُستهلك بانفصال فتنخفض أعدادها بدل أن ترتفع لدى المرأة النازفة.' },
      { en: 'Significant abruption commonly disturbs coagulation through consumption of clotting factors rapidly.', ar: 'انفصال كبير يضطرب عادة تخثراً باستهلاك عوامل تخثر بسرعة لدى المرأة.' },
      { en: 'Fibrinogen falls in consumption coagulopathy, the opposite direction from that stated.', ar: 'فيبرينوجين ينخفض باعتلال تخثر استهلاكي عكس اتجاه مذكور تماماً لدى المريضة.' },
      { en: 'Correct — falling fibrinogen and platelets signal consumption coagulopathy complicating placental abruption.', ar: 'صحيح — انخفاض فيبرينوجين وصفائح يشير اعتلال تخثر استهلاكياً يعقد انفصال مشيمة.' },
    ],
  },
  'q-L10-015-06': {
    vignette: { en: 'Postpartum haemorrhage risk after abruption is explained to student midwives.', ar: 'يُشرح خطر نزيف بعد ولادة بعد انفصال لطالبات قبالة بالمستشفى اليوم.' },
    optionRationales: [
      { en: 'Correct — blood infiltrating myometrium impairs contraction, so uterus contracts poorly after birth.', ar: 'صحيح — دم مرتشح عضلة رحم يضعف انقباضاً فينقبض رحم ضعيفاً بعد ولادة.' },
      { en: 'A closed cervix does not explain atony risk following placental abruption.', ar: 'عنق مغلق لا يفسر خطر وهن بعد انفصال مشيمة لدى المرأة.' },
      { en: 'High blood pressure is not the mechanism of post-abruption haemorrhage risk.', ar: 'ضغط دم مرتفع ليس آلية خطر نزيف بعد انفصال مشيمة إطلاقاً.' },
      { en: 'Baby size does not determine myometrial contractility after abruption blood infiltration.', ar: 'حجم طفل لا يحدد انقباضية عضلة رحم بعد ارتشاح دم انفصال.' },
    ],
  },
  'q-L10-015-07': {
    vignette: { en: 'Positioning supports perfusion during resuscitation for antepartum haemorrhage tonight urgently.', ar: 'وضعية تدعم تروية أثناء إنعاش لنزيف قبل ولادة الليلة عاجلاً بالمستشفى.' },
    optionRationales: [
      { en: 'Supine positioning compresses vena cava and reduces venous return and perfusion.', ar: 'وضعية استلقاء تضغط وريداً أجوف وتقلل عوداً وريدياً وتروية لدى المرأة.' },
      { en: 'Correct — left lateral relieves aortocaval compression, maintaining cardiac output and placental perfusion.', ar: 'صحيح — جانبية يسرى تخفف ضغطاً أبهرياً أجوفاً صائنة نتاج قلب وتروية مشيمة.' },
      { en: 'Prone positioning is impractical and unsafe with a gravid bleeding uterus.', ar: 'وضعية انبطاح غير عملية وغير آمنة برحم حامل نازف لدى المرأة.' },
      { en: 'Head-down tilt does not reliably improve perfusion and impedes breathing assessment.', ar: 'إمالة رأس لأسفل لا تحسن تروية بموثوقية وتعيق تقييم تنفس المرأة.' },
    ],
  },
  'q-L10-015-08': {
    vignette: { en: 'Anti-D prophylaxis eligibility is checked after antepartum bleeding episode today.', ar: 'تُفحص أهلية وقاية مضاد دال بعد نوبة نزيف قبل ولادة اليوم.' },
    optionRationales: [
      { en: 'Rh positive women already carry antigen, so anti-D gives no benefit.', ar: 'نساء موجبات عامل ريسوس يحملن مستضداً فمضاد دال بلا فائدة لهن.' },
      { en: 'Group O status alone does not determine anti-D need after bleeding.', ar: 'فصيلة صفر وحدها لا تحدد حاجة مضاد دال بعد نزيف أبداً.' },
      { en: 'Correct — Rh negative women receive anti-D preventing sensitisation after bleeding events antenatally.', ar: 'صحيح — نساء سالبات ريسوس يتلقين مضاد دال يمنع تحسساً بعد أحداث نزيف.' },
      { en: 'Group AB status is irrelevant without knowing rhesus type of woman.', ar: 'فصيلة ألف باء غير ذات صلة دون معرفة نوع ريسوس المرأة.' },
    ],
  },
  'q-L10-015-09': {
    vignette: { en: 'Shock recognition is rehearsed for antepartum haemorrhage emergency drills today.', ar: 'يُتدرب تعرف صدمة لتدريبات طوارئ نزيف قبل ولادة اليوم بجناح أمومة.' },
    optionRationales: [
      { en: 'Warm dry skin suggests adequate perfusion, not developing hypovolaemic shock state.', ar: 'جلد دافئ جاف يشير تروية كافية لا حالة صدمة نقص حجم تتطور.' },
      { en: 'Slow pulse contradicts compensatory tachycardia expected in haemorrhagic shock physiology generally.', ar: 'نبض بطيء يناقض تسارعاً تعويضياً متوقعاً بفيزيولوجيا صدمة نزفية عموماً لدى المرأة.' },
      { en: 'Hypertension alone does not signal hypovolaemic shock from antepartum bleeding episodes.', ar: 'ارتفاع وحده لا يشير صدمة نقص حجم من نوبات نزيف قبل ولادة.' },
      { en: 'Correct — tachycardia, pallor and restlessness show compensation straining against blood loss.', ar: 'صحيح — تسارع وشحوب وقلق تظهر تعويضاً يجهد ضد فقدان دم متزايد.' },
    ],
  },
  'q-L10-015-10': {
    vignette: { en: 'Painless bleeding after intercourse occurs late in pregnancy this evening.', ar: 'نزيف غير مؤلم بعد علاقة يحدث أواخر حمل هذا المساء بالمستشفى.' },
    optionRationales: [
      { en: 'Correct — avoid vaginal examination and escalate; placenta praevia must be excluded first.', ar: 'صحيح — تجنب فحصاً مهبلياً وصعّد فمشيمة منزاحة يجب استبعادها أولاً عاجلاً.' },
      { en: 'Vaginal examination could disturb a low placenta and trigger catastrophic haemorrhage.', ar: 'فحص مهبلي قد يزعج مشيمة منخفضة ويطلق نزيفاً كارثياً لدى المرأة.' },
      { en: 'Sending her home risks recurrent heavier bleeding without monitoring or plan.', ar: 'إرسالها منزلاً يخاطر بنزيف أثقل متكرر دون مراقبة أو خطة آمنة.' },
      { en: 'A bath neither assesses bleeding cause nor protects mother and fetus.', ar: 'حمام لا يقيم سبب نزيف ولا يحمي أماً وجنيناً إطلاقاً أبداً.' },
    ],
  },
  'q-L10-015-11': {
    vignette: { en: 'Hypotension with a rigid uterus follows suspected placental abruption today.', ar: 'انخفاض ضغط برحم صلب يتبع انفصال مشيمة مشتبهاً به اليوم بالمستشفى.' },
    optionRationales: [
      { en: 'Oral fluids cannot resuscitate haemorrhagic shock and delay theatre preparation dangerously.', ar: 'سوائل فموية لا تنعش صدمة نزفية وتؤخر تجهيز غرفة عمليات خطيراً.' },
      { en: 'Correct — resuscitate and prepare for urgent delivery with senior multidisciplinary help summoned.', ar: 'صحيح — أنعش وجهز ولادة عاجلة بمساعدة متعددة تخصصات عليا مستدعاة فوراً الآن.' },
      { en: 'Observation alone allows concealed bleeding and fetal compromise to progress fatally.', ar: 'ملاحظة وحدها تتيح نزيفاً خفياً وضائقة جنين تتقدمان قاتلاً دون تدخل.' },
      { en: 'Discharge of a hypotensive abruption patient would be lethal negligent practice.', ar: 'خروج مريضة انفصال منخفضة ضغط ممارسة إهمال قاتلة غير مقبولة مهنياً.' },
    ],
  },
  'q-L10-015-12': {
    vignette: { en: 'Documentation standards for antepartum haemorrhage are audited on labour ward.', ar: 'تُدقق معايير توثيق نزيف قبل ولادة بجناح مخاض وولادة بالمستشفى اليوم.' },
    optionRationales: [
      { en: 'Diagnosis alone omits losses, observations and fetal status guiding resuscitation decisions.', ar: 'تشخيص وحده يحذف خسائر وملاحظات وحالة جنين توجه قرارات إنعاش عاجلة.' },
      { en: 'Treatment alone lacks the clinical picture justifying urgency and response assessment.', ar: 'علاج وحده يفتقر صورة سريرية تبرر عجلة وتقييم استجابة لدى المرأة.' },
      { en: 'Correct — estimated loss, observations and fetal monitoring together guide safe resuscitation decisions.', ar: 'صحيح — فقدان مقدر وملاحظات ومراقبة جنين معاً توجه قرارات إنعاش آمنة.' },
      { en: 'Time alone tells the next team almost nothing clinically useful whatsoever.', ar: 'وقت وحده يقول فريقاً تالياً لا شيء مفيد سريرياً تقريباً إطلاقاً.' },
    ],
  },
  // quiz-NV-L10-016 — Stages of Labour: Physiology and Nursing Support
  'q-L10-016-01': {
    vignette: { en: 'Labour stage boundaries are taught to student midwives this morning.', ar: 'تُعلّم حدود مراحل مخاض لطالبات قبالة هذا الصباح بجناح ولادة بالمستشفى.' },
    optionRationales: [
      { en: 'Correct — first stage ends at full cervical dilatation before active pushing begins.', ar: 'صحيح — مرحلة أولى تنتهي باتساع عنقي كامل قبل بدء دفع نشط.' },
      { en: 'Birth of baby ends second stage, not the first stage boundary.', ar: 'ولادة طفل تنهي مرحلة ثانية لا حد مرحلة أولى من مخاض.' },
      { en: 'Placental delivery ends third stage after baby is already born safely.', ar: 'ولادة مشيمة تنهي مرحلة ثالثة بعد ولادة طفل بأمان بالفعل تماماً.' },
      { en: 'First contraction begins labour processes rather than ending first stage dilatation.', ar: 'انقباضة أولى تبدأ عمليات مخاض بدل إنهاء اتساع مرحلة أولى إطلاقاً.' },
    ],
  },
  'q-L10-016-02': {
    vignette: { en: 'Second stage progress is charted during active pushing with contractions.', ar: 'يُرسم تقدم مرحلة ثانية أثناء دفع نشط بانقباضات بجناح ولادة اليوم.' },
    optionRationales: [
      { en: 'Full dilatation starts second stage; it does not end it either.', ar: 'اتساع كامل يبدأ مرحلة ثانية ولا ينهيها أيضاً إطلاقاً أبداً نهائياً.' },
      { en: 'Correct — second stage spans full dilatation until birth of the baby.', ar: 'صحيح — مرحلة ثانية تمتد اتساعاً كاملاً حتى ولادة طفل بأمان تام.' },
      { en: 'Membrane rupture can occur in any stage and ends none specifically.', ar: 'تمزق أغشية قد يحدث بأي مرحلة ولا ينهي أياً تحديداً إطلاقاً.' },
      { en: 'First contraction belongs to early labour onset, long before second stage.', ar: 'انقباضة أولى تخص بدء مخاض مبكر قبل مرحلة ثانية بكثير زمنياً.' },
    ],
  },
  'q-L10-016-03': {
    vignette: { en: 'Third stage management begins immediately after the baby is born.', ar: 'يبدأ تدبير مرحلة ثالثة فوراً بعد ولادة طفل بجناح ولادة بالمستشفى.' },
    optionRationales: [
      { en: 'Full dilatation ended first stage long before third stage management begins.', ar: 'اتساع كامل أنهى مرحلة أولى قبل بدء تدبير ثالثة بكثير زمنياً.' },
      { en: 'Birth ends second stage and starts, not ends, the third stage.', ar: 'ولادة تنهي مرحلة ثانية وتبدأ لا تنهي مرحلة ثالثة من مخاض.' },
      { en: 'Correct — third stage ends when placenta and membranes are completely delivered.', ar: 'صحيح — مرحلة ثالثة تنتهي عندما تُولد مشيمة وأغشية كاملة تماماً بأمان.' },
      { en: 'Contractions starting mark labour onset, not completion of placental delivery stage.', ar: 'بدء انقباضات يعلّم بدء مخاض لا إكمال مرحلة ولادة مشيمة إطلاقاً.' },
    ],
  },
  'q-L10-016-04': {
    vignette: { en: 'Placental separation signs are watched for after birth of baby.', ar: 'تُراقب علامات انفصال مشيمة بعد ولادة طفل بجناح ولادة هذا المساء.' },
    optionRationales: [
      { en: 'Bradycardia concerns fetal or maternal heart rate, not placental separation signs.', ar: 'بطء قلب يخص معدل قلب جنين أو أم لا علامات انفصال مشيمة.' },
      { en: 'Fever suggests infection and does not indicate placenta has separated physiologically.', ar: 'حمى تشير عدوى ولا تدل مشيمة انفصلت فيزيولوجياً عن رحم المرأة.' },
      { en: 'Vomiting can occur in labour without signalling placental separation at all.', ar: 'قيء قد يحدث بمخاض دون إشارة انفصال مشيمة إطلاقاً أبداً نهائياً.' },
      { en: 'Correct — a gush of blood with cord lengthening signals placental separation.', ar: 'صحيح — دفقة دم بطول حبل سري تشير انفصال مشيمة عن رحم.' },
    ],
  },
  'q-L10-016-05': {
    vignette: { en: 'Oxytocin purpose in third stage is explained before birth occurs.', ar: 'يُشرح غرض أوكسيتوسين بمرحلة ثالثة قبل حدوث ولادة طفل بجناح أمومة.' },
    optionRationales: [
      { en: 'Correct — oxytocin contracts uterus firmly, reducing postpartum haemorrhage after placental delivery.', ar: 'صحيح — أوكسيتوسين يقبض رحماً بحزم مخففاً نزيف بعد ولادة بعد مشيمة.' },
      { en: 'Sleep induction is not an oxytocin effect or third stage aim.', ar: 'تحفيز نوم ليس أثر أوكسيتوسين أو هدف مرحلة ثالثة إطلاقاً أبداً.' },
      { en: 'Blood pressure lowering is not why oxytocin is given after birth.', ar: 'خفض ضغط دم ليس سبب إعطاء أوكسيتوسين بعد ولادة لدى المرأة.' },
      { en: 'Pain relief requires analgesia choices; oxytocin intensifies uterine contractions instead physiologically.', ar: 'تخفيف ألم يتطلب خيارات تسكين وأوكسيتوسين يكثف انقباضات رحم بدلاً فيزيولوجياً.' },
    ],
  },
  'q-L10-016-06': {
    vignette: { en: 'Fetal heart auscultation frequency increases during second stage pushing efforts.', ar: 'يزداد تكرار تسمع قلب جنين أثناء جهود دفع مرحلة ثانية بالمخاض.' },
    optionRationales: [
      { en: 'Hourly checks could miss prolonged deceleration during active pushing second stage.', ar: 'فحوص ساعية قد تفوت تباطؤاً مطولاً أثناء دفع نشط مرحلة ثانية.' },
      { en: 'Correct — frequent checks after contractions catch hypoxia early during second stage.', ar: 'صحيح — فحوص متكررة بعد انقباضات تلتقط نقص أكسجة مبكراً بمرحلة ثانية.' },
      { en: 'One check cannot track fetal response through repeated pushing contractions safely.', ar: 'فحص واحد لا يتتبع استجابة جنين عبر انقباضات دفع متكررة بأمان.' },
      { en: 'Never checking abandons fetal surveillance when compromise risk is highest intrapartum.', ar: 'عدم فحص أبداً يترك مراقبة جنين عندما خطر ضائقة أعلى بمخاض.' },
    ],
  },
  'q-L10-016-07': {
    vignette: { en: 'Intrapartum findings are triaged for reporting to the obstetric team.', ar: 'تُفرز نتائج أثناء مخاض للإبلاغ فريق توليد بجناح ولادة هذا الصباح.' },
    optionRationales: [
      { en: 'Mild backache is expected in labour and needs comfort measures only.', ar: 'ألم ظهر خفيف متوقع بمخاض ويحتاج تدابير راحة فقط عادة بأمان.' },
      { en: 'Frequent urination reflects bladder pressure from presenting part during labour progress.', ar: 'تكرار بول يعكس ضغط مثانة من جزء متقدم أثناء تقدم مخاض.' },
      { en: 'Correct — meconium-stained liquor can indicate fetal compromise and must be reported promptly.', ar: 'صحيح — سائل ملطخ عقي قد يشير ضائقة جنين ويجب إبلاغه فوراً.' },
      { en: 'Hunger is a comfort issue, not an urgent intrapartum fetal finding.', ar: 'جوع قضية راحة لا نتيجة جنينية عاجلة أثناء مخاض لدى المرأة.' },
    ],
  },
  'q-L10-016-08': {
    vignette: { en: 'Latent phase expectations are discussed with a woman in early labour.', ar: 'تُناقش توقعات طور كامن مع امرأة بمخاض مبكر بجناح ولادة اليوم.' },
    optionRationales: [
      { en: 'Full dilatation marks established labour end of first stage, not latent.', ar: 'اتساع كامل يعلّم نهاية مرحلة أولى مخاض قائم لا طوراً كامناً.' },
      { en: 'That minimal dilatation is earlier than latent phase upper boundary usually.', ar: 'ذلك اتساع أدنى أبكر من حد طور كامن علوي عادة سريرياً.' },
      { en: 'Birth ends second stage, far beyond latent phase cervical dilatation limits.', ar: 'ولادة تنهي مرحلة ثانية بعد حدود اتساع طور كامن بكثير جداً.' },
      { en: 'Correct — latent phase runs to about five centimetres with slower progress expected.', ar: 'صحيح — طور كامن يمتد نحو خمسة سنتيمترات بتقدم أبطأ متوقع طبيعياً.' },
    ],
  },
  'q-L10-016-09': {
    vignette: { en: 'Comfort measures are offered throughout a long first stage labour.', ar: 'تُعرض تدابير راحة عبر مخاض مرحلة أولى طويل بجناح ولادة اليوم.' },
    optionRationales: [
      { en: 'Correct — position change and warm compresses ease pain and support coping.', ar: 'صحيح — تغيير وضعية وكمادات دافئة تخفف ألماً وتدعم تكيفاً أثناء مخاض.' },
      { en: 'Strict fasting removes energy and comfort without improving labour progress outcomes.', ar: 'صيام صارم يزيل طاقة وراحة دون تحسين نتائج تقدم مخاض إطلاقاً.' },
      { en: 'Immobility increases pain perception and may slow descent of presenting part.', ar: 'عدم حركة يزيد إدراك ألم وقد يبطئ نزول جزء متقدم جنيني.' },
      { en: 'Bright lights heighten stress and undermine a calm labour environment desired.', ar: 'أضواء ساطعة ترفع توتراً وتقوض بيئة مخاض هادئة مرغوبة للمرأة كثيراً.' },
    ],
  },
  'q-L10-016-10': {
    vignette: { en: 'Prolonged fetal bradycardia occurs during advanced first stage labour tonight.', ar: 'بطء قلب جنين مطول يحدث أثناء مرحلة أولى متقدمة الليلة بالمستشفى.' },
    optionRationales: [
      { en: 'Ignoring prolonged bradycardia risks hypoxic injury while reversible causes go untreated.', ar: 'تجاهل بطء مطول يخاطر بإصابة نقص أكسجة بينما أسباب عكسية تبقى.' },
      { en: 'Correct — reposition, give oxygen as indicated and escalate urgently for assessment.', ar: 'صحيح — غيّر وضعية وأعط أكسجيناً كما مستطب وصعّد عاجلاً لتقييم فوري.' },
      { en: 'Oral fluids do not correct fetal bradycardia or placental perfusion problems.', ar: 'سوائل فموية لا تصحح بطء جنين أو مشكلات تروية مشيمة إطلاقاً.' },
      { en: 'Waiting an hour with bradycardia could allow severe acidosis to develop.', ar: 'انتظار ساعة ببطء قلب قد يتيح حماضاً شديداً يتطور لدى جنين.' },
    ],
  },
  'q-L10-016-11': {
    vignette: { en: 'An urge to push arises before full cervical dilatation achieved.', ar: 'رغبة دفع تنشأ قبل تحقيق اتساع عنقي كامل بجناح ولادة اليوم.' },
    optionRationales: [
      { en: 'Pushing against an incompletely dilated cervix causes oedema and may tear.', ar: 'دفع ضد عنق غير مكتمل اتساع يسبب وذمة وقد يمزق أنسجة.' },
      { en: 'Leaving her unsupported increases distress and uncontrolled pushing against cervix risk.', ar: 'تركها دون دعم يزيد ضيقاً ودفعاً غير مضبوط ضد عنق خطيراً.' },
      { en: 'Correct — encourage breathing techniques and avoid pushing until full dilatation confirmed.', ar: 'صحيح — شجع تقنيات تنفس وتجنب دفعاً حتى تأكيد اتساع كامل سريرياً.' },
      { en: 'Sedation impairs coping and fetal wellbeing without solving premature urge safely.', ar: 'تخدير يضعف تكيفاً وسلامة جنين دون حل رغبة مبكرة بأمان كافٍ.' },
    ],
  },
  'q-L10-016-12': {
    vignette: { en: 'Dignity and respectful care are modelled during labour ward rounds.', ar: 'تُنموذج كرامة ورعاية محترمة أثناء جولات جناح مخاض وولادة بالمستشفى اليوم.' },
    optionRationales: [
      { en: 'Many observers without consent violate privacy and dignity during intimate labour.', ar: 'مراقبون كثيرون دون موافقة ينتهكون خصوصية وكرامة أثناء مخاض حميم حساس.' },
      { en: 'Ignoring her wishes removes autonomy from decisions about her own body.', ar: 'تجاهل رغباتها يزيل استقلالية من قرارات حول جسدها الخاص بها تماماً.' },
      { en: 'Rushing decisions pressures consent and undermines trust in maternity care team.', ar: 'استعجال قرارات يضغط موافقة ويقوض ثقة بفريق رعاية أمومة معالج لها.' },
      { en: 'Correct — explaining procedures and protecting privacy support dignity and informed choice throughout.', ar: 'صحيح — شرح إجراءات وحماية خصوصية يدعمان كرامة واختياراً مستنيراً عبر مخاض.' },
    ],
  },
};
