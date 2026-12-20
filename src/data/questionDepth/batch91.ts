/**
 * Phase 91 question depth, batch 91 — quiz-NV-L11-012 (Asthma in Children: Assessment and Management), quiz-NV-L11-013 (Dehydration and Gastroenteritis in Children), quiz-NV-L11-014 (Congenital Heart Disease in Children: An Overview), quiz-NV-L11-015 (Type 1 Diabetes in Children and Adolescents), quiz-NV-L11-016 (Febrile Seizures: Recognition and Parent Education), quiz-NV-L11-017 (Pain Assessment in Children: FLACC and Wong-Baker Scales).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH91_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L11-012 — Asthma in Children: Assessment and Management
  'q-L11-012-01': {
    vignette: { en: 'Wheeze disappears while the child struggles harder to breathe in.', ar: 'أزيز يختفي بينما طفل يكافح أكثر تنفساً داخلاً بصعوبة شديدة خطيرة جداً.' },
    optionRationales: [
      { en: 'Correct — silent chest means airflow too poor to generate wheeze; life-threatening.', ar: 'صحيح — صدر صامت يعني تدفق هواء أضعف توليد أزيز مهدد حياة.' },
      { en: 'Loud wheeze at least proves air is still moving through airways.', ar: 'أزيز عالٍ يثبت على الأقل هواء ما زال يتحرك مجاري هوائية.' },
      { en: 'Full sentences indicate a much milder attack with adequate airflow.', ar: 'جمل كاملة تشير نوبة أخف بكثير تدفق هواء كافٍ تنفس طفل.' },
      { en: 'That saturation is reassuring and argues against life-threatening obstruction currently.', ar: 'تشبع ذلك مطمئن ويحاجج ضد انسداد مهدد حياة حالياً لدى طفل.' },
    ],
  },
  'q-L11-012-02': {
    vignette: { en: 'Speech fragments into single words between laboured breaths during attack.', ar: 'كلام يتفتت كلمات مفردة بين أنفاس مجهدة أثناء نوبة ربو حادة.' },
    optionRationales: [
      { en: 'Mild attacks allow full sentences without pausing for breath repeatedly.', ar: 'نوبات خفيفة تتيح جملاً كاملة دون توقف تنفساً متكرراً لدى طفل.' },
      { en: 'Correct — speaking only single words marks a severe asthma attack.', ar: 'صحيح — كلام كلمات مفردة فقط يعلم نوبة ربو شديدة خطيرة جداً.' },
      { en: 'Breathlessness fragmenting speech is asthma severity, not absence of asthma.', ar: 'ضيق نفس يفتت كلاماً شدة ربو لا غياب ربو طفل مريض.' },
      { en: 'Anxiety alone rarely fragments speech with objective respiratory distress signs.', ar: 'قلق وحده نادراً يفتت كلاماً علامات ضائقة تنفسية موضوعية واضحة سريرياً.' },
    ],
  },
  'q-L11-012-03': {
    vignette: { en: 'Spacer technique is taught to parents before discharge home today.', ar: 'تقنية مباعد تعلم والدين قبل خروج منزلاً اليوم طفل ربو مستقر.' },
    optionRationales: [
      { en: 'Nebulisers work but are not the only effective delivery route.', ar: 'بخاخات رذاذ تعمل لكن ليست طريق توصيل فعالاً وحيداً نوبات ربو.' },
      { en: 'Oral syrup acts slowly and poorly compared with inhaled bronchodilators.', ar: 'شراب فموي يعمل ببطء وضعف مقارنة موسعات قصبات مستنشقة سريعة فعالة.' },
      { en: 'Correct — inhaler with valved spacer is preferred delivery in most paediatric attacks.', ar: 'صحيح — منشقة مباعد صمامي توصيل مفضل معظم نوبات ربو أطفال صغار.' },
      { en: 'Injections are reserved for extreme situations, not routine attack delivery.', ar: 'حقن محفوظة حالات قصوى لا توصيل نوبة روتيني أطفال ربو عادة.' },
    ],
  },
  'q-L11-012-04': {
    vignette: { en: 'Oxygen is titrated carefully during an acute childhood asthma attack.', ar: 'أكسجين يعاير بعناية أثناء نوبة ربو طفولة حادة خطيرة بالمستشفى اليوم.' },
    optionRationales: [
      { en: 'That range leaves significant hypoxaemia uncorrected in an acute attack.', ar: 'نطاق ذلك يترك نقص أكسجة كبيراً غير مصحح نوبة حادة خطيرة.' },
      { en: 'Chasing perfect saturation risks hyperoxia without added clinical benefit whatsoever.', ar: 'مطاردة تشبع كامل تخاطر فرط أكسجة دون فائدة سريرية إضافية إطلاقاً.' },
      { en: 'Lower targets suit some chronic conditions, not all asthmatic children.', ar: 'أهداف أدنى تناسب حالات مزمنة بعضها لا كل أطفال ربو مرضى.' },
      { en: 'Correct — target saturation ninety-four to ninety-eight percent during acute childhood attacks.', ar: 'صحيح — تشبع مستهدف أربعة وتسعون لثمانية وتسعين بالمئة نوبات طفولة حادة.' },
    ],
  },
  'q-L11-012-05': {
    vignette: { en: 'Preventer adherence is reviewed at the asthma clinic appointment today.', ar: 'التزام وقائي يراجع موعد عيادة ربو اليوم طفل مستقر ظاهرياً صحياً.' },
    optionRationales: [
      { en: 'Correct — preventer inhalers are used every day, even when well.', ar: 'صحيح — منشقات وقائية تستخدم كل يوم حتى عند عافية طفل كاملة.' },
      { en: 'Attack-only use confuses preventer with reliever and leaves inflammation untreated.', ar: 'استخدام نوبة فقط يخلط وقائياً مسكناً ويترك التهاباً غير معالج مزمناً.' },
      { en: 'Winter-only use ignores year-round airway inflammation and other triggers entirely.', ar: 'استخدام شتاء فقط يتجاهل التهاب مجرى طوال سنة ومحفزات أخرى كلياً.' },
      { en: 'Monthly use cannot suppress daily airway inflammation in persistent asthma.', ar: 'استخدام شهري لا يكبت التهاب مجرى يومياً ربو مستمر طفل مريض.' },
    ],
  },
  'q-L11-012-06': {
    vignette: { en: 'Spacer breathing technique determines how much medicine reaches narrowed airways.', ar: 'تقنية تنفس مباعد تحدد كم دواء يصل مجاري ضيقة طفل ربو.' },
    optionRationales: [
      { en: 'One breath leaves much medicine stranded inside the spacer chamber.', ar: 'نفس واحد يترك دواء كثيراً عالقاً داخل حجرة مباعد بلاستيكية شفافة.' },
      { en: 'Correct — about five breaths between puffs empties the spacer effectively.', ar: 'صحيح — نحو خمسة أنفاس بين نفخات تفرغ مباعداً بفعالية كافية آمنة.' },
      { en: 'Twenty breaths wastes time and distresses an already breathless child.', ar: 'عشرون نفساً تهدر وقتاً وتضيق طفلاً ضيق نفس أصلاً مريضاً متعباً.' },
      { en: 'No breaths means no medicine reaches the lungs at all.', ar: 'غياب أنفاس يعني لا دواء يصل رئتين إطلاقاً علاج نوبة ربو.' },
    ],
  },
  'q-L11-012-07': {
    vignette: { en: 'Home triggers are reviewed after repeated night-time asthma symptoms worsen.', ar: 'محفزات منزلية تراجع بعد تفاقم أعراض ربو ليلية متكررة طفل صغير مريض.' },
    optionRationales: [
      { en: 'Carpet removal helps some, but smoke exposure harms far more.', ar: 'إزالة سجاد تساعد بعضاً لكن تعرض دخان يضر أكثر بكثير جداً.' },
      { en: 'Shut windows trap indoor pollutants and do not remove triggers.', ar: 'نوافذ مغلقة تحبس ملوثات داخلية ولا تزيل محفزات ربو طفل مريض.' },
      { en: 'Correct — completely smoke-free home and car is the most important trigger measure.', ar: 'صحيح — منزل وسيارة خاليان دخاناً كلياً أهم إجراء محفز ربو طفل.' },
      { en: 'Avoiding exercise harms fitness; controlled asthma should allow normal activity.', ar: 'تجنب تمرين يضر لياقة وربو مضبوط يجب يتيح نشاطاً طبيعياً يومياً.' },
    ],
  },
  'q-L11-012-08': {
    vignette: { en: 'Families need clear steps when symptoms change at home overnight.', ar: 'عائلات تحتاج خطوات واضحة عندما أعراض تتغير منزلاً ليلاً طفل ربو.' },
    optionRationales: [
      { en: 'Diagnosis alone gives no instructions for worsening symptoms at home.', ar: 'تشخيص وحده لا يعطي تعليمات أعراض متفاقمة منزلاً ليلاً طفل ربو.' },
      { en: 'Pharmacy address does not guide reliever use or help-seeking decisions.', ar: 'عنوان صيدلية لا يوجه استخدام مسكن أو قرارات طلب مساعدة عاجلة.' },
      { en: 'A plan silent on treatment fails its entire purpose completely.', ar: 'خطة صامتة علاجاً تفشل غرضها كاملاً كلياً عائلة طفل ربو مريض.' },
      { en: 'Correct — action plans state what to do as symptoms change.', ar: 'صحيح — خطط عمل تذكر ما يفعل مع تغير أعراض طفل.' },
    ],
  },
  'q-L11-012-09': {
    vignette: { en: 'Control questions probe symptoms between clinic visits over recent weeks.', ar: 'أسئلة ضبط تستكشف أعراضاً بين زيارات عيادة عبر أسابيع حديثة ماضية.' },
    optionRationales: [
      { en: 'Correct — night waking with symptoms best reflects current asthma control quality.', ar: 'صحيح — استيقاظ ليلي أعراضاً يعكس جودة ضبط ربو حالي أفضل شكل.' },
      { en: 'Height tracks growth, not day-to-day asthma symptom control levels directly.', ar: 'طول يتتبع نمواً لا مستويات ضبط أعراض ربو يومية مباشرة أبداً.' },
      { en: 'Past colds say little about present control between viral illnesses.', ar: 'نزلات ماضية تقول قليلاً ضبطاً حاضراً بين أمراض فيروسية متكررة موسمية.' },
      { en: 'Sport preference does not measure symptoms, reliever use or exacerbations.', ar: 'تفضيل رياضة لا يقيس أعراضاً أو استخدام مسكن أو تفاقمات ربو.' },
    ],
  },
  'q-L11-012-10': {
    vignette: { en: 'Low saturation, retractions and word-only speech converge in one child.', ar: 'تشبع منخفض وانكماشات وكلام كلمات فقط تتقارب طفلاً واحداً مريضاً خطيراً.' },
    optionRationales: [
      { en: 'Oral reliever is too slow for severe attack with hypoxaemia.', ar: 'مسكن فموي بطيء جداً نوبة شديدة نقص أكسجة طفل مريض خطيراً.' },
      { en: 'Correct — oxygen, spacer salbutamol, ipratropium and steroids with escalation treat severity.', ar: 'صحيح — أكسجين وسالبوتامول مباعد وإبراتروبيوم وستيرويدات بتصعيد تعالج شدة نوبة ربو.' },
      { en: 'Sending home risks respiratory arrest without treatment or monitoring whatsoever.', ar: 'إرسال منزلاً يخاطر توقف تنفس دون علاج أو مراقبة إطلاقاً خطيراً.' },
      { en: 'Antibiotics do not reverse bronchospasm in an acute asthma attack.', ar: 'مضادات لا تعكس تشنج قصبات نوبة ربو حادة طفل مريض خطيراً.' },
    ],
  },
  'q-L11-012-11': {
    vignette: { en: 'Reliever frequency reveals control better than clinic-day appearance alone does.', ar: 'تكرار مسكن يكشف ضبطاً أفضل مظهر يوم عيادة وحده سريرياً عادة.' },
    optionRationales: [
      { en: 'Frequent daily reliever need is the opposite of well-controlled asthma.', ar: 'حاجة مسكن يومية متكررة عكس ربو مضبوط جيداً طفل مريض مزمناً.' },
      { en: 'Technique should be checked, but frequency itself signals poor control.', ar: 'تقنية يجب تفحص لكن تكراراً نفسه يشير ضبطاً ضعيفاً ربو طفل.' },
      { en: 'Correct — frequent reliever use means poor control needing treatment review promptly.', ar: 'صحيح — استخدام مسكن متكرر يعني ضبطاً ضعيفاً يحتاج مراجعة علاج سريعة.' },
      { en: 'Ignoring reliever overuse misses preventable severe exacerbations ahead for child.', ar: 'تجاهل إفراط مسكن يفوت تفاقمات شديدة قابلة منع أمام طفل ربو.' },
    ],
  },
  'q-L11-012-12': {
    vignette: { en: 'Parents fear sport will provoke attacks in their asthmatic child.', ar: 'والدون يخافون رياضة تثير نوبات طفلهم مصاب ربو مزمناً نامياً نشطاً.' },
    optionRationales: [
      { en: 'Forbidding sport harms fitness, weight and confidence without improving control.', ar: 'حظر رياضة يضر لياقة ووزناً وثقة دون تحسين ضبط ربو طفل.' },
      { en: 'Indoor-only restriction is unnecessary when asthma is properly controlled daily.', ar: 'قيد داخلي فقط غير ضروري عندما ربو مضبوط صح يومياً بعلاج.' },
      { en: 'Stopping preventer before sport removes inflammation control when needed most.', ar: 'إيقاف وقائي قبل رياضة يزيل ضبط التهاب عندما يحتاج أكثر شيء.' },
      { en: 'Correct — encourage activity, with pre-treatment before exercise if advised clinically.', ar: 'صحيح — شجع نشاطاً بعلاج مسبق قبل تمرين إن نصح سريرياً مناسباً.' },
    ],
  },
  // quiz-NV-L11-013 — Dehydration and Gastroenteritis in Children
  'q-L11-013-01': {
    vignette: { en: 'Percentage weight loss grades dehydration severity in children with gastroenteritis.', ar: 'نسبة فقدان وزن تدرج شدة جفاف أطفال التهاب معدة أمعاء مرضى.' },
    optionRationales: [
      { en: 'That loss range describes moderate to severe dehydration, not mild.', ar: 'نطاق فقدان ذلك يصف جفافاً متوسطاً لشديد لا خفيفاً طفل مريض.' },
      { en: 'Correct — mild dehydration is loss under five percent of body weight.', ar: 'صحيح — جفاف خفيف فقدان دون خمسة بالمئة وزن جسم طفل.' },
      { en: 'That loss would be catastrophic and incompatible with mild grading.', ar: 'فقدان ذلك كارثي وغير متوافق تدرج خفيف جفاف طفل صغير مريض.' },
      { en: 'Losses that large mean severe dehydration with shock risk present.', ar: 'خسائر كبيرة كهذه تعني جفافاً شديداً خطر صدمة حاضراً طفل مريض.' },
    ],
  },
  'q-L11-013-02': {
    vignette: { en: 'Moderate dehydration without shock still allows gut absorption of fluids.', ar: 'جفاف متوسط دون صدمة ما زال يتيح امتصاص أمعاء سوائل علاجية.' },
    optionRationales: [
      { en: 'Intravenous bolus is for shock, unnecessary risk without perfusion failure.', ar: 'دفعة وريدية صدمة خطر غير ضروري دون فشل تروية طفل مريض.' },
      { en: 'Antidiarrhoeals mask losses and risk ileus in young children badly.', ar: 'مضادات إسهال تخفي خسائر وتخاطر علوصاً أطفال صغار بشكل سيئ خطير.' },
      { en: 'Correct — oral rehydration solution is first-line for moderate dehydration without shock.', ar: 'صحيح — محلول إماهة فموية خط أول جفاف متوسط دون صدمة.' },
      { en: 'Antibiotics do not replace fluid and most gastroenteritis is viral.', ar: 'مضادات لا تعوض سائلاً ومعظم التهاب معدة أمعاء فيروسي سبباً عادة.' },
    ],
  },
  'q-L11-013-03': {
    vignette: { en: 'Dehydration signs progress from thirst to lethargy and poor perfusion.', ar: 'علامات جفاف تتقدم عطشاً خمولاً وتروية ضعيفة طفل مريض صغير جاف.' },
    optionRationales: [
      { en: 'Dry mouth alone appears early in mild to moderate dehydration.', ar: 'فم جاف وحده يظهر مبكراً جفاف خفيف لمتوسط طفل صغير مريض.' },
      { en: 'Mild thirst is the earliest, least severe dehydration symptom present.', ar: 'عطش خفيف عرض جفاف أبكر وأقل شدة حاضر طفل مريض جاف.' },
      { en: 'One loose stool says nothing about total fluid deficit accumulated.', ar: 'براز رخو واحد لا يقول شيئاً عجز سائل كلي متراكم طفل.' },
      { en: 'Correct — lethargy with poor perfusion indicates severe dehydration needing urgent treatment.', ar: 'صحيح — خمول بتروية ضعيفة يشير جفافاً شديداً يحتاج علاجاً عاجلاً سريعاً.' },
    ],
  },
  'q-L11-013-04': {
    vignette: { en: 'Small frequent sips stay down better than large drinks given.', ar: 'رشفات صغيرة متكررة تبقى أفضل مشروبات كبيرة معطاة طفلاً مريضاً جافاً.' },
    optionRationales: [
      { en: 'Correct — small spoonfuls every minute or two reduce vomiting during rehydration.', ar: 'صحيح — ملاعق صغيرة كل دقيقة أو اثنتين تقلل قيئاً أثناء إماهة.' },
      { en: 'Hourly large volumes provoke vomiting and replace losses too slowly.', ar: 'حجوم كبيرة كل ساعة تثير قيئاً وتعوض خسائر ببطء شديد خطير.' },
      { en: 'Drinking maximally at once distends stomach and triggers vomiting again.', ar: 'شرب أقصى مرة واحدة يمدد معدة ويثير قيئاً مجدداً طفل مريض.' },
      { en: 'Thirst lags deficit; scheduled sips replace losses before thirst drives.', ar: 'عطش يتأخر عجزاً ورشفات مجدولة تعوض خسائر قبل دفع عطش شرباً.' },
    ],
  },
  'q-L11-013-05': {
    vignette: { en: 'Each loose stool adds ongoing losses beyond the initial deficit.', ar: 'كل براز رخو يضيف خسائر مستمرة فوق عجز أولي طفل جاف.' },
    optionRationales: [
      { en: 'That replacement is far below actual stool fluid losses occurring.', ar: 'تعويض ذلك أقل بكثير خسائر سائل براز فعلية تحدث طفل مريض.' },
      { en: 'Correct — replace ongoing losses with a weight-based amount per loose stool.', ar: 'صحيح — عوض خسائر مستمرة كمية قائمة وزن لكل براز رخو.' },
      { en: 'That replacement overshoots losses and risks fluid overload in children.', ar: 'تعويض ذلك يتجاوز خسائر ويخاطر حمل سائل زائداً أطفال صغار مرضى.' },
      { en: 'No replacement lets deficit deepen with every further loose stool.', ar: 'غياب تعويض يتيح عجزاً يعمق كل براز رخو إضافي طفل جاف.' },
    ],
  },
  'q-L11-013-06': {
    vignette: { en: 'Shock needs rapid intravascular volume expansion with the right fluid type.', ar: 'صدمة تحتاج توسع حجم داخل وعائي سريعاً نوع سائل صحيح مناسب.' },
    optionRationales: [
      { en: 'Hypotonic fluid shifts into cells and poorly expands circulating volume.', ar: 'سائل منخفض توتر ينتقل خلايا ويوسع حجماً دورانياً بضعف شديد خطير.' },
      { en: 'Glucose solutions distribute widely and fail to restore perfusion pressure.', ar: 'محاليل غلوكوز تتوزع واسعاً وتفشل استعادة ضغط تروية طفل مصدوم خطيراً.' },
      { en: 'Correct — isotonic crystalloid bolus, weight-based, is standard paediatric shock treatment initially.', ar: 'صحيح — دفعة بلوراني متساوي توتر قائمة وزن علاج صدمة أطفال قياسي ابتدائياً.' },
      { en: 'Concentrated dextrose is for hypoglycaemia, never volume resuscitation in shock.', ar: 'دكستروز مركز نقص سكر لا إنعاش حجم صدمة أبداً إطلاقاً تقريباً.' },
    ],
  },
  'q-L11-013-07': {
    vignette: { en: 'Early refeeding supports gut recovery during childhood gastroenteritis episodes nowadays.', ar: 'إعادة إطعام مبكرة تدعم تعافي أمعاء أثناء نوبات التهاب معدة طفولة.' },
    optionRationales: [
      { en: 'Fasting does not cure infection; pathogens clear by immune response.', ar: 'صيام لا يشفي عدوى وممرضات تصفى استجابة مناعية جسم طفل مريض.' },
      { en: 'Fasting worsens fluid and calorie deficits rather than preventing dehydration.', ar: 'صيام يفاقم عجز سائل وسعرات بدل منع جفاف طفل صغير مريض.' },
      { en: 'Fever follows infection course, not whether the child eats.', ar: 'حمى تتبع مسار عدوى لا هل طفل يأكل طعاماً يومياً.' },
      { en: 'Correct — fasting prolongs diarrhoea and delays recovery; feed early when tolerated.', ar: 'صحيح — صيام يطيل إسهالاً ويؤخر تعافياً فأطعم مبكراً عند تحمل طفل.' },
    ],
  },
  'q-L11-013-08': {
    vignette: { en: 'Micronutrient supplementation shortens diarrhoeal episodes in deficient child populations worldwide.', ar: 'مكملات مغذيات دقيقة تقصر نوبات إسهال مجموعات أطفال ناقصة عالمياً منتشراً.' },
    optionRationales: [
      { en: 'Correct — zinc supplementation shortens duration and severity of diarrhoeal episodes.', ar: 'صحيح — مكمل زنك يقصر مدة وشدة نوبات إسهال طفل صغير مريض.' },
      { en: 'Vitamin C has no proven effect shortening childhood diarrhoea episodes.', ar: 'فيتامين سي لا أثر مثبتاً تقصير نوبات إسهال طفولة مرضية شائعة.' },
      { en: 'Iron treats anaemia later; during diarrhoea it may worsen stools.', ar: 'حديد يعالج فقر دم لاحقاً وأثناء إسهال قد يفاقم برازاً رخواً.' },
      { en: 'Calcium does not shorten diarrhoeal illness in children at all.', ar: 'كالسيوم لا يقصر مرض إسهال أطفال إطلاقاً بأي جرعة مكمل غذائي.' },
    ],
  },
  'q-L11-013-09': {
    vignette: { en: 'Rehydration monitoring watches for giving more fluid than circulation handles.', ar: 'مراقبة إماهة تراقب إعطاء سائل أكثر مما دورة دم تتحمل.' },
    optionRationales: [
      { en: 'Falling heart rate usually signals improving perfusion during successful rehydration.', ar: 'انخفاض معدل قلب يشير عادة تروية متحسنة أثناء إماهة ناجحة علاجية.' },
      { en: 'Correct — rising respiratory rate with new oedema suggests fluid overload developing.', ar: 'صحيح — ارتفاع معدل تنفس بوذمة جديدة يشير حمل سائل زائداً يتطور.' },
      { en: 'Returning urine output shows kidneys reperfusing, a reassuring recovery sign.', ar: 'عودة إخراج بول تظهر كليتين تترويان علامة تعافٍ مطمئنة طفل مريض.' },
      { en: 'Improving dry mouth means mucosal hydration is recovering as intended.', ar: 'تحسن فم جاف يعني إماهة مخاطية تتعافى كما مقصود علاجاً ناجحاً.' },
    ],
  },
  'q-L11-013-10': {
    vignette: { en: 'Weight-based bolus calculation guides first shock treatment in diarrhoeal dehydration.', ar: 'حساب دفعة قائم وزن يوجه علاج صدمة أول جفاف إسهالي خطير.' },
    optionRationales: [
      { en: 'Glucose fluid fails to expand circulating volume in hypovolaemic shock.', ar: 'سائل غلوكوز يفشل توسع حجم دوراني صدمة نقص حجم خطيرة جداً.' },
      { en: 'Half-strength saline is hypotonic and the volume overshoots weight-based need.', ar: 'محلول ملحي نصف قوة منخفض توتر وحجم يتجاوز حاجة قائمة وزن.' },
      { en: 'Correct — isotonic sodium chloride bolus calculated from weight treats diarrhoeal shock.', ar: 'صحيح — دفعة كلوريد صوديوم متساوية توتر محسوبة وزناً تعالج صدمة إسهالية.' },
      { en: 'Tiny dextrose volume cannot restore perfusion in shocked dehydrated infants.', ar: 'حجم دكستروز ضئيل لا يستعيد تروية رضّع مصدومين جافين مرضى خطيراً.' },
    ],
  },
  'q-L11-013-11': {
    vignette: { en: 'No urine with sunken fontanelle signals severe dehydration in infancy.', ar: 'غياب بول بيافوخ غائر يشير جفافاً شديداً رضاعة صغيرة نامية خطيرة.' },
    optionRationales: [
      { en: 'Home oral solution alone is unsafe with these severe signs.', ar: 'محلول فموي منزلي وحده غير آمن علامات شديدة هذه رضيع مريض.' },
      { en: 'Juice lacks sodium balance and worsens osmotic diarrhoea losses further.', ar: 'عصير يفتقر توازن صوديوم ويفاقم خسائر إسهال تناضحي أكثر طفل مريض.' },
      { en: 'Antidiarrhoeals hide losses and risk ileus in dehydrated young infants.', ar: 'مضادات إسهال تخفي خسائر وتخاطر علوصاً رضّع صغار جافين مرضى خطيراً.' },
      { en: 'Correct — assess for shock and start urgent rehydration without delay now.', ar: 'صحيح — قيّم صدمة وابدأ إماهة عاجلة دون تأخير الآن فوراً بسرعة.' },
    ],
  },
  'q-L11-013-12': {
    vignette: { en: 'Homemade solutions risk dangerous salt and sugar concentration errors easily.', ar: 'محاليل منزلية تخاطر أخطاء تركيز ملح وسكر خطيرة بسهولة كبيرة جداً.' },
    optionRationales: [
      { en: 'Correct — homemade solution is last resort and needs exact recipe adherence.', ar: 'صحيح — محلول منزلي ملاذ أخير ويحتاج التزام وصفة دقيقة كاملة.' },
      { en: 'Commercial sachets are standardised and safer than homemade mixtures generally.', ar: 'أكياس تجارية قياسية وأأمن خلطات منزلية عموماً إماهة طفل مريض جاف.' },
      { en: 'Excess sugar worsens osmotic diarrhoea; excess salt risks hypernatraemia dangerously.', ar: 'سكر زائد يفاقم إسهالاً تناضحياً وملح زائد يخاطر فرط صوديوم خطيراً.' },
      { en: 'No home solution replaces assessment when severe dehydration signs appear.', ar: 'لا محلول منزلي يحل تقييماً عندما علامات جفاف شديدة تظهر طفلاً.' },
    ],
  },
  // quiz-NV-L11-014 — Congenital Heart Disease in Children: An Overview
  'q-L11-014-01': {
    vignette: { en: 'Pressure differences drive blood across a hole between the ventricles.', ar: 'فروق ضغط تدفع دماً عبر ثقب بين بطيني قلب طفل صغير.' },
    optionRationales: [
      { en: 'Right-to-left shunting causes cyanosis, typical of tetralogy-type lesions instead.', ar: 'تحويلة يمين ليسار تسبب زرقة نموذجية آفات رباعية بدلاً ثقب بطيني.' },
      { en: 'A ventricular septal defect by definition allows shunting between ventricles.', ar: 'ثقب حاجز بطيني بتعريف يتيح تحويلة بين بطيني قلب طفل مريض.' },
      { en: 'Correct — ventricular septal defect shunts oxygenated blood left to right initially.', ar: 'صحيح — ثقب حاجز بطيني يحول دماً مؤكسجاً يساراً ليمين ابتدائياً عادة.' },
      { en: 'Bidirectional flow occurs only when pulmonary pressures rise very high.', ar: 'تدفق ثنائي اتجاه يحدث فقط عندما ضغوط رئوية ترتفع جداً عالياً.' },
    ],
  },
  'q-L11-014-02': {
    vignette: { en: 'Duct closure after birth can collapse circulation in dependent lesions.', ar: 'انغلاق قناة شريانية بعد ولادة قد ينهار دورة آفات معتمدة عليها.' },
    optionRationales: [
      { en: 'Small atrial defects cause mild shunting, never duct-dependent collapse newborns.', ar: 'ثقوب أذينية صغيرة تسبب تحويلة خفيفة لا انهياراً معتمد قناة مواليد.' },
      { en: 'Mild pulmonary stenosis tolerates duct closure without circulatory collapse occurring.', ar: 'تضيق رئوي خفيف يتحمل انغلاق قناة دون انهيار دوراني يحدث عادة.' },
      { en: 'Patent foramen ovale is common and usually clinically insignificant newborns.', ar: 'ثقبة بيضوية مفتوحة شائعة وغير مهمة سريرياً عادة مواليد جدد أصحاء.' },
      { en: 'Correct — transposition of great arteries depends on ductal mixing for survival.', ar: 'صحيح — تبدل شرايين كبيرة يعتمد خلطاً قنوياً بقاء مولود جديد حياً.' },
    ],
  },
  'q-L11-014-03': {
    vignette: { en: 'Cyanotic children instinctively squat during exertion to feel better quickly.', ar: 'أطفال مزرقون يقرفصون غريزياً أثناء جهد شعوراً أفضل بسرعة كبيرة ملحوظة.' },
    optionRationales: [
      { en: 'Correct — squatting raises systemic resistance, reducing right-to-left shunt and improving oxygenation.', ar: 'صحيح — قرفصاء ترفع مقاومة جهازية مقللة تحويلة يمين ليسار محسنة أكسجة.' },
      { en: 'Squatting relieves cyanosis; that is exactly why children adopt it.', ar: 'قرفصاء تخفف زرقة لذا أطفال يتبنونها بالضبط غريزياً أثناء جهد بدني.' },
      { en: 'Repeated squatting signals cyanotic heart disease, not normal developmental behaviour.', ar: 'قرفصاء متكررة تشير مرض قلب مزرقاً لا سلوكاً تطورياً طبيعياً طفل.' },
      { en: 'Heart failure causes breathlessness and poor growth, not relief squatting.', ar: 'فشل قلب يسبب ضيق نفس ونمواً ضعيفاً لا قرفصاء مخففة أعراض.' },
    ],
  },
  'q-L11-014-04': {
    vignette: { en: 'Pulmonary overcirculation makes feeding hard work for young infants daily.', ar: 'فرط دورة رئوية يجعل رضاعة عملاً صعباً رضّع صغار يومياً باستمرار متعباً.' },
    optionRationales: [
      { en: 'Deep cyanosis suggests right-to-left shunting, not large left-to-right shunt.', ar: 'زرقة عميقة تشير تحويلة يمين ليسار لا تحويلة يسار ليمين كبيرة.' },
      { en: 'Correct — poor feeding and poor weight gain typify large left-to-right shunts.', ar: 'صحيح — رضاعة ضعيفة وكسب وزن ضعيف يميزان تحويلات يسار ليمين كبيرة.' },
      { en: 'Clubbing develops over months of chronic hypoxaemia, never at birth.', ar: 'تعجر يتطور عبر أشهر نقص أكسجة مزمن لا عند ولادة أبداً.' },
      { en: 'Absent leg pulses suggest coarctation, not a ventricular septal defect.', ar: 'غياب نبض ساقين يشير تضيق أبهر لا ثقب حاجز بطيني قلب.' },
    ],
  },
  'q-L11-014-05': {
    vignette: { en: 'Sudden deep cyanosis and irritability mark a hypercyanotic spell beginning.', ar: 'زرقة عميقة مفاجئة وتهيج يعلمان بدء نوبة فرط زرقة خطيرة طفل.' },
    optionRationales: [
      { en: 'Fluids may help later, but positioning and oxygen come first.', ar: 'سوائل قد تساعد لاحقاً لكن وضعية وأكسجين يأتيان أولاً نوبة زرقة.' },
      { en: 'Laying flat worsens right-to-left shunting and deepens cyanosis during spells.', ar: 'استلقاء مسطحاً يفاقم تحويلة يمين ليسار ويعمق زرقة أثناء نوبات خطيرة.' },
      { en: 'Correct — knee-to-chest position with oxygen is first action for hypercyanotic spells.', ar: 'صحيح — وضعية ركبة لصدر بأكسجين فعل أول نوبات فرط زرقة خطيرة.' },
      { en: 'Antibiotics do not treat infundibular spasm causing hypercyanotic spell physiology.', ar: 'مضادات لا تعالج تشنجاً قمعياً مسبباً فيزيولوجيا نوبة فرط زرقة خطيرة.' },
    ],
  },
  'q-L11-014-06': {
    vignette: { en: 'Newborn screening catches critical heart lesions before collapse at home.', ar: 'فحص مولود يكشف آفات قلب حرجة قبل انهيار منزلاً بعد خروج.' },
    optionRationales: [
      { en: 'Chest imaging is not a population screening test for newborns.', ar: 'تصوير صدر ليس فحص مسح سكاني مواليد جدد أصحاء ظاهرياً عادة.' },
      { en: 'ECG alone misses many critical duct-dependent lesions in newborn screening.', ar: 'تخطيط قلب وحده يفوت آفات معتمدة قناة حرجة كثيرة فحص مولود.' },
      { en: 'Blood culture screens infection, not congenital heart disease in newborns.', ar: 'مزرعة دم تفحص عدوى لا مرض قلب خلقي مواليد جدد صغار.' },
      { en: 'Correct — pre- and post-ductal pulse oximetry screens newborns for critical heart disease.', ar: 'صحيح — قياس تأكسج نبض قبل وبعد قناة يفحص مواليد مرض قلب حرجاً.' },
    ],
  },
  'q-L11-014-07': {
    vignette: { en: 'Infusion therapy buys time until definitive cardiac treatment is arranged.', ar: 'علاج تسريب يشتري وقتاً حتى ترتيب علاج قلبي نهائي مولود مريض.' },
    optionRationales: [
      { en: 'Correct — prostaglandin infusion keeps the ductus arteriosus open in duct-dependent lesions.', ar: 'صحيح — تسريب بروستاغلاندين يبقي قناة شريانية مفتوحة آفات معتمدة قناة خطيرة.' },
      { en: 'Closing the duct is opposite of what duct-dependent circulation needs.', ar: 'إغلاق قناة عكس ما دورة معتمدة قناة تحتاج بقاء مولود حياً.' },
      { en: 'Blood pressure lowering is a side effect, not the purpose.', ar: 'خفض ضغط دم أثر جانبي لا غرض تسريب بروستاغلاندين علاجي أساسي.' },
      { en: 'Prostaglandin has no antibacterial action against newborn infection whatsoever clinically.', ar: 'بروستاغلاندين لا فعل مضاد بكتيريا عدوى مولود إطلاقاً سريرياً بأي شكل.' },
    ],
  },
  'q-L11-014-08': {
    vignette: { en: 'Four-limb pressures localise obstruction along the aortic arch in children.', ar: 'ضغوط أطراف أربعة تحدد انسداداً قوس أبهر لدى أطفال صغار مرضى.' },
    optionRationales: [
      { en: 'Equal arm and leg pressures argue against significant aortic coarctation.', ar: 'ضغوط ذراع وساق متساوية تحاجج ضد تضيق أبهر كبير مهم سريرياً.' },
      { en: 'Correct — higher arm than leg pressure suggests coarctation obstructing lower-body flow.', ar: 'صحيح — ضغط ذراع أعلى ساقاً يشير تضيقاً يسد تدفق جسم سفلي.' },
      { en: 'Low arm pressure alone does not localise coarctation physiology pattern.', ar: 'ضغط ذراع منخفض وحده لا يحدد نمط فيزيولوجيا تضيق أبهر طفل.' },
      { en: 'High leg pressure reverses the coarctation gradient found on examination.', ar: 'ضغط ساق عالٍ يعكس تدرج تضيق موجوداً فحصاً سريرياً طفل مريض.' },
    ],
  },
  'q-L11-014-09': {
    vignette: { en: 'Antibiotic prophylaxis narrowed as evidence balanced benefit against resistance risks.', ar: 'وقاية مضاد ضاقت مع موازنة أدلة فائدة مخاطر مقاومة بكتيرية متزايدة.' },
    optionRationales: [
      { en: 'Innocent murmurs need no prophylaxis and treating all wastes antibiotics.', ar: 'نفخات بريئة لا تحتاج وقاية وعلاج كل يهدر مضادات بلا فائدة.' },
      { en: 'Most congenital defects no longer qualify under current prophylaxis guidance.', ar: 'معظم عيوب خلقية لم تعد تؤهل إرشاد وقاية حالي حديث معتمد.' },
      { en: 'Correct — endocarditis prophylaxis is now reserved for highest-risk lesions only.', ar: 'صحيح — وقاية التهاب شغاف محفوظة الآن آفات أخطر فقط دون غيرها.' },
      { en: 'Highest-risk patients still benefit, so never is too absolute here.', ar: 'مرضى أخطر ما زالوا يستفيدون لذا أبداً مطلق جداً هنا سريرياً.' },
    ],
  },
  'q-L11-014-10': {
    vignette: { en: 'Sweaty tachypnoeic feeds with no weight gain signal infant heart failure.', ar: 'رضاعات متعرقة سريعة تنفس دون كسب وزن تشير فشل قلب رضيع.' },
    optionRationales: [
      { en: 'Larger volumes worsen breathlessness when the heart already fails feeding.', ar: 'حجوم أكبر تفاقم ضيق نفس عندما قلب يفشل رضاعة أصلاً متعباً.' },
      { en: 'Waiting months risks deterioration, poor growth and hospital admission emergency.', ar: 'انتظار أشهر يخاطر تدهوراً ونمواً ضعيفاً وقبول مستشفى طارئاً خطيراً جداً.' },
      { en: 'Antibiotics do not treat heart failure from a large shunt.', ar: 'مضادات لا تعالج فشل قلب تحويلة كبيرة رضيع صغير مريض خطيراً.' },
      { en: 'Correct — assess for heart failure and support feeding and treatment promptly.', ar: 'صحيح — قيّم فشل قلب وادعم رضاعة وعلاجاً بسرعة مناسبة عاجلة جداً.' },
    ],
  },
  'q-L11-014-11': {
    vignette: { en: 'Softer murmur with deeper cyanosis paradoxically means less pulmonary flow.', ar: 'نفخة أخف بزرقة أعمق تعني مفارقة تدفقاً رئوياً أقل طفل مريض.' },
    optionRationales: [
      { en: 'Correct — deep cyanosis, irritability and softer murmur indicate hypercyanotic spell urgently.', ar: 'صحيح — زرقة عميقة وتهيج ونفخة أخف تشير نوبة فرط زرقة عاجلاً.' },
      { en: 'Normal variants never include deep cyanosis with marked irritability together.', ar: 'تباينات طبيعية لا تشمل زرقة عميقة بتهيج واضح معاً أبداً إطلاقاً.' },
      { en: 'Recovery lightens cyanosis; deepening colour means worsening pulmonary blood flow.', ar: 'تعافٍ يخفف زرقة وتعمق لون يعني تدفق دم رئوي متفاقماً خطيراً.' },
      { en: 'Sepsis may coexist, but spell physiology explains this picture best.', ar: 'إنتان قد يتعايش لكن فيزيولوجيا نوبة تفسر صورة هذه أفضل سريرياً.' },
    ],
  },
  'q-L11-014-12': {
    vignette: { en: 'Home monitoring catches heart failure deterioration between cardiology clinic visits.', ar: 'مراقبة منزلية تكشف تدهور فشل قلب بين زيارات عيادة قلب أطفال.' },
    optionRationales: [
      { en: 'Large single feeds overwhelm breathless infants and worsen failure symptoms.', ar: 'رضاعات مفردة كبيرة تثقل رضّعاً ضيقي نفس وتفاقم أعراض فشل قلب.' },
      { en: 'Correct — small frequent feeds and daily weights support infant heart failure care.', ar: 'صحيح — رضاعات صغيرة متكررة وأوزان يومية تدعم رعاية فشل قلب رضيع.' },
      { en: 'Stopping diuretics when better invites fluid retention and relapse quickly.', ar: 'إيقاف مدرات عند تحسن يدعو احتباس سائل وانتكاساً بسرعة كبيرة خطيرة.' },
      { en: 'Immunisations protect vulnerable cardiac infants and should not be avoided.', ar: 'تحصينات تحمي رضّع قلب عرضة ويجب لا تتجنب أبداً دون سبب.' },
    ],
  },
  // quiz-NV-L11-015 — Type 1 Diabetes in Children and Adolescents
  'q-L11-015-01': {
    vignette: { en: 'Insulin deficiency, not resistance, drives this form of childhood diabetes.', ar: 'نقص إنسولين لا مقاومة يقود شكل سكري طفولة هذا مناعياً ذاتياً خطيراً.' },
    optionRationales: [
      { en: 'Insulin resistance defines type two diabetes, not autoimmune beta-cell loss.', ar: 'مقاومة إنسولين تعرف سكري نوع ثانٍ لا فقدان خلايا بيتا مناعياً.' },
      { en: 'Sugar intake does not cause autoimmune destruction of pancreatic beta cells.', ar: 'تناول سكر لا يسبب تدميراً مناعياً ذاتياً خلايا بيتا بنكرياس طفل.' },
      { en: 'Liver viral infection does not destroy insulin-producing pancreatic beta cells.', ar: 'عدوى كبد فيروسية لا تدمر خلايا بيتا بنكرياس منتجة إنسولين طفل.' },
      { en: 'Correct — autoimmune destruction of beta cells causes type one diabetes insulin deficiency.', ar: 'صحيح — تدمير مناعي ذاتي خلايا بيتا يسبب نقص إنسولين سكري نوع أول.' },
    ],
  },
  'q-L11-015-02': {
    vignette: { en: 'Acidosis drives deep breathing while vomiting worsens dehydration in diabetes.', ar: 'حماض يقود تنفساً عميقاً بينما قيء يفاقم جفافاً سكري طفل مريض.' },
    optionRationales: [
      { en: 'Correct — vomiting, abdominal pain and deep breathing suggest diabetic ketoacidosis developing.', ar: 'صحيح — قيء وألم بطن وتنفس عميق تشير حماضاً كيتونياً سكرياً يتطور.' },
      { en: 'Mild thirst alone fits hyperglycaemia without ketoacidosis features present yet.', ar: 'عطش خفيف وحده يناسب فرط سكر دون سمات حماض كيتوني حاضرة.' },
      { en: 'Weight gain opposes the catabolic weight loss of uncontrolled diabetes.', ar: 'كسب وزن يعاكس فقدان وزن هدمي سكري غير مضبوط طفل مريض.' },
      { en: 'Bradycardia is not a feature; dehydration usually causes tachycardia instead.', ar: 'بطء قلب ليس سمة وجفاف يسبب تسرع قلب عادة بدلاً منه.' },
    ],
  },
  'q-L11-015-03': {
    vignette: { en: 'Treatment thresholds trigger fast carbohydrate before severe symptoms develop further.', ar: 'عتبات علاج تثير كربوهيدرات سريعة قبل تطور أعراض شديدة أكثر خطورة.' },
    optionRationales: [
      { en: 'That level is normal glucose, well above hypoglycaemia treatment threshold.', ar: 'مستوى ذلك غلوكوز طبيعي فوق عتبة علاج نقص سكر بكثير جداً.' },
      { en: 'Correct — glucose below the stated threshold defines hypoglycaemia needing prompt treatment.', ar: 'صحيح — غلوكوز دون عتبة مذكورة يعرف نقص سكر يحتاج علاجاً سريعاً.' },
      { en: 'That level indicates hyperglycaemia, the opposite metabolic problem entirely here.', ar: 'مستوى ذلك يشير فرط سكر مشكلة أيضية معاكسة كلياً هنا طفل.' },
      { en: 'Waiting that low risks seizures and unconsciousness before treating hypoglycaemia.', ar: 'انتظار منخفضاً كهذا يخاطر نوبات وفقدان وعي قبل علاج نقص سكر.' },
    ],
  },
  'q-L11-015-04': {
    vignette: { en: 'Conscious hypoglycaemic children can swallow fast-acting carbohydrate safely by mouth.', ar: 'أطفال نقص سكر واعون يبلعون كربوهيدرات سريعة فعل بأمان فماً عادة.' },
    optionRationales: [
      { en: 'Chocolate fat slows glucose absorption when rapid rise is needed.', ar: 'دهن شوكولاتة يبطئ امتصاص غلوكوز عندما ارتفاع سريع لازم طفل مريض.' },
      { en: 'Insulin lowers glucose further and could cause seizures or coma.', ar: 'إنسولين يخفض غلوكوزاً أكثر وقد يسبب نوبات أو غيبوبة خطيرة جداً.' },
      { en: 'Correct — fast-acting carbohydrate by mouth is first treatment when conscious.', ar: 'صحيح — كربوهيدرات سريعة فعل فماً علاج أول عندما طفل واعٍ.' },
      { en: 'Water contains no glucose and cannot correct hypoglycaemia at all.', ar: 'ماء لا يحتوي غلوكوزاً ولا يصحح نقص سكر إطلاقاً طفل مريض.' },
    ],
  },
  'q-L11-015-05': {
    vignette: { en: 'Recheck timing confirms treatment worked without overtreating rebound hyperglycaemia unnecessarily.', ar: 'توقيت إعادة فحص يؤكد علاجاً نجح دون إفراط علاج فرط سكر ارتدادي.' },
    optionRationales: [
      { en: 'Waiting an hour leaves persistent hypoglycaemia untreated far too long.', ar: 'انتظار ساعة يترك نقص سكر مستمراً غير معالج طويلاً جداً خطيراً.' },
      { en: 'Four hours risks prolonged neuroglycopenia and severe symptoms developing unchecked.', ar: 'أربع ساعات تخاطر نقص سكر عصبي مطولاً وأعراضاً شديدة تتطور دون ضبط.' },
      { en: 'Five minutes is too soon for oral carbohydrate absorption effect.', ar: 'خمس دقائق مبكر جداً أثر امتصاص كربوهيدرات فموية غلوكوز دم طفل.' },
      { en: 'Correct — recheck glucose fifteen minutes after fast-acting carbohydrate treatment given.', ar: 'صحيح — أعد فحص غلوكوز خمس عشرة دقيقة بعد علاج كربوهيدرات سريعة.' },
    ],
  },
  'q-L11-015-06': {
    vignette: { en: 'Unconsciousness removes safe swallowing, changing hypoglycaemia treatment route completely immediately.', ar: 'فقدان وعي يزيل بلعاً آمناً مغيراً طريق علاج نقص سكر كلياً.' },
    optionRationales: [
      { en: 'Correct — glucagon with emergency help treats unconscious hypoglycaemia without oral intake.', ar: 'صحيح — غلوكاغون بمساعدة طارئة يعالج نقص سكر فاقد وعي دون فم.' },
      { en: 'Oral glucose in unconsciousness risks aspiration into the lungs dangerously.', ar: 'غلوكوز فموي فقدان وعي يخاطر استنشاقاً رئتين بشكل خطير جداً قاتل.' },
      { en: 'Insulin deepens hypoglycaemia and worsens brain glucose starvation further rapidly.', ar: 'إنسولين يعمق نقص سكر ويفاقم تجويع دماغ غلوكوزاً أكثر بسرعة خطيرة.' },
      { en: 'Juice by mouth is unsafe when swallowing reflexes are absent.', ar: 'عصير فماً غير آمن عندما منعكسات بلع غائبة طفل فاقد وعي.' },
    ],
  },
  'q-L11-015-07': {
    vignette: { en: 'Illness raises insulin needs even when appetite and eating fall.', ar: 'مرض يرفع احتياجات إنسولين حتى عندما شهية وأكل ينخفضان طفل مريض.' },
    optionRationales: [
      { en: 'Stopping insulin during illness precipitates diabetic ketoacidosis very quickly indeed.', ar: 'إيقاف إنسولين أثناء مرض يثير حماضاً كيتونياً سكرياً بسرعة كبيرة فعلاً خطيراً.' },
      { en: 'Correct — continue insulin with glucose and ketone checks on sick days.', ar: 'صحيح — استمر إنسوليناً بفحوص غلوكوز وكيتون أيام مرض طفل سكري مريض.' },
      { en: 'Blind doubling risks severe hypoglycaemia without monitoring guiding dose adjustment.', ar: 'مضاعفة عمياء تخاطر نقص سكر شديداً دون مراقبة توجه تعديل جرعة.' },
      { en: 'Basal insulin is needed fasting too, not only when eating.', ar: 'إنسولين قاعدي لازم صياماً أيضاً لا عند أكل فقط طفل سكري.' },
    ],
  },
  'q-L11-015-08': {
    vignette: { en: 'Injection site health determines predictable insulin absorption day after day.', ar: 'صحة موقع حقن تحدد امتصاص إنسولين متوقعاً يوماً بعد يوم بثبات.' },
    optionRationales: [
      { en: 'Same-spot injections cause lipohypertrophy and erratic insulin absorption over time.', ar: 'حقن موقع نفسه تسبب تضخماً شحمياً وامتصاص إنسولين متقلباً عبر وقت.' },
      { en: 'Sharing pens risks blood-borne infection between siblings using same device.', ar: 'مشاركة أقلام تخاطر عدوى منقولة دماً إخوة يستخدمون جهازاً نفسه معاً.' },
      { en: 'Correct — rotate injection sites within the same region for consistent absorption.', ar: 'صحيح — دوّر مواقع حقن داخل منطقة نفسها امتصاصاً متسقاً إنسولين يومياً.' },
      { en: 'Reused needles blunt, hurt more and increase infection and lipohypertrophy.', ar: 'إبر معاد استخدامها تثلم وتؤلم أكثر وتزيد عدوى وتضخماً شحمياً موضعياً.' },
    ],
  },
  'q-L11-015-09': {
    vignette: { en: 'Long-term control targets balance complications against hypoglycaemia risk in children.', ar: 'أهداف ضبط طويل أمد توازن مضاعفات خطر نقص سكر أطفال سكري.' },
    optionRationales: [
      { en: 'That target is too lax and raises long-term complication risk.', ar: 'هدف ذلك متراخٍ جداً ويرفع خطر مضاعفات طويل أمد طفل سكري.' },
      { en: 'That target is unrealistically tight and guarantees frequent severe hypoglycaemia.', ar: 'هدف ذلك ضيق غير واقعي ويضمن نقص سكر شديداً متكرراً خطيراً.' },
      { en: 'Without targets, control drifts and complications accumulate silently over years.', ar: 'دون أهداف ضبط ينجرف ومضاعفات تتراكم بصمت عبر سنوات طفولة نامية.' },
      { en: 'Correct — target below seven percent balances control and hypoglycaemia risk generally.', ar: 'صحيح — هدف دون سبعة بالمئة يوازن ضبطاً وخطر نقص سكر عموماً.' },
    ],
  },
  'q-L11-015-10': {
    vignette: { en: 'Vomiting with high glucose and ketones signals impending ketoacidosis emergency.', ar: 'قيء بغلوكوز عالٍ وكيتونات يشير طارئ حماض كيتوني وشيكاً خطيراً جداً.' },
    optionRationales: [
      { en: 'Correct — treat as impending ketoacidosis and escalate for fluids and insulin.', ar: 'صحيح — عالج حماضاً كيتونياً وشيكاً وصعّد سوائل وإنسوليناً عاجلاً الآن فوراً.' },
      { en: 'Home oral fluids cannot correct acidosis or insulin deficiency safely.', ar: 'سوائل فموية منزلية لا تصحح حماضاً أو نقص إنسولين بأمان كافٍ.' },
      { en: 'Stopping insulin accelerates ketone production and worsening acidosis very rapidly.', ar: 'إيقاف إنسولين يسرع إنتاج كيتون وحماضاً متفاقماً بسرعة كبيرة خطيرة جداً.' },
      { en: 'Large snacks raise glucose further without addressing ketosis or dehydration.', ar: 'وجبات خفيفة كبيرة ترفع غلوكوزاً أكثر دون معالجة كيتوز أو جفاف.' },
    ],
  },
  'q-L11-015-11': {
    vignette: { en: 'School plans must make hypoglycaemia treatment immediate, not locked away.', ar: 'خطط مدرسة يجب تجعل علاج نقص سكر فورياً لا مقفلاً بعيداً.' },
    optionRationales: [
      { en: 'Banning activity harms fitness and inclusion without improving diabetes safety.', ar: 'حظر نشاط يضر لياقة وشمولاً دون تحسين سلامة سكري طفل مدرسة.' },
      { en: 'Correct — access to fast carbohydrate and glucagon with trained staff is essential.', ar: 'صحيح — وصول كربوهيدرات سريعة وغلوكاغون طاقماً مدرباً أساسي مدرسة طفل سكري.' },
      { en: 'Locked-away insulin delays treatment and separates child from needed supplies.', ar: 'إنسولين مقفل بعيداً يؤخر علاجاً ويفصل طفلاً لوازم لازمة صحته يومياً.' },
      { en: 'Meal timing still matters alongside insulin and activity planning daily.', ar: 'توقيت وجبات ما زال يهم بجانب تخطيط إنسولين ونشاط يومي منتظم.' },
    ],
  },
  'q-L11-015-12': {
    vignette: { en: 'Early-morning hormones raise glucose before waking in many adolescents daily.', ar: 'هرمونات صباح مبكر ترفع غلوكوزاً قبل استيقاظ مراهقين كثيرين يومياً بانتظام.' },
    optionRationales: [
      { en: 'Stopping insulin worsens morning hyperglycaemia and risks ketoacidosis developing quickly.', ar: 'إيقاف إنسولين يفاقم فرط سكر صباحي ويخاطر حماضاً كيتونياً يتطور بسرعة.' },
      { en: 'Extra night sugar raises morning glucose even higher without benefit.', ar: 'سكر ليلي إضافي يرفع غلوكوز صباح أعلى أكثر دون فائدة علاجية.' },
      { en: 'Correct — dawn phenomenon likely; review basal insulin timing and amount with team.', ar: 'صحيح — ظاهرة فجر محتملة فراجع توقيت وكمية إنسولين قاعدي فريقاً علاجياً.' },
      { en: 'Ignoring patterns leaves sustained hyperglycaemia harming long-term health silently over years.', ar: 'تجاهل أنماط يترك فرط سكر مستمراً يضر صحة طويل أمد بصمت.' },
    ],
  },
  // quiz-NV-L11-016 — Febrile Seizures: Recognition and Parent Education
  'q-L11-016-01': {
    vignette: { en: 'Duration and focal features separate simple from complex febrile seizures.', ar: 'مدة وسمات بؤرية تفصل نوبات حمى بسيطة معقدة أطفال صغار مرضى.' },
    optionRationales: [
      { en: 'Correct — simple febrile seizures last under fifteen minutes and are generalised.', ar: 'صحيح — نوبات حمى بسيطة تدوم دون خمس عشرة دقيقة ومعممة عادة.' },
      { en: 'Over thirty minutes is status epilepticus territory, never a simple seizure.', ar: 'فوق ثلاثين دقيقة منطقة حالة صرعية لا نوبة بسيطة أبداً إطلاقاً.' },
      { en: 'That duration already exceeds the simple febrile seizure definition limit.', ar: 'مدة تلك تتجاوز حد تعريف نوبة حمى بسيطة أصلاً طفل مريض.' },
      { en: 'Hours-long convulsions are life-threatening emergencies, not simple febrile seizures ever.', ar: 'تشنجات ساعات طوارئ مهددة حياة لا نوبات حمى بسيطة أبداً إطلاقاً.' },
    ],
  },
  'q-L11-016-02': {
    vignette: { en: 'Immature brain excitability with fever defines a characteristic childhood window.', ar: 'استثارة دماغ غير ناضج بحمى تعرف نافذة طفولة مميزة نوبات حمى.' },
    optionRationales: [
      { en: 'Seizures that young suggest meningitis or metabolic causes needing investigation.', ar: 'نوبات صغيرة كهذه تشير التهاب سحايا أو أسباباً أيضية تحتاج تحقيقاً.' },
      { en: 'Correct — febrile seizures typically occur six months to five years old.', ar: 'صحيح — نوبات حمى تحدث عادة ستة أشهر لخمس سنوات عمراً.' },
      { en: 'School-age seizures with fever need other causes excluded more thoroughly.', ar: 'نوبات عمر مدرسة بحمى تحتاج أسباباً أخرى مستبعدة بدقة أكبر سريرياً.' },
      { en: 'Age limits matter; outside the window, investigate alternative seizure causes.', ar: 'حدود عمر تهم وخارج نافذة حقق أسباب نوبة بديلة محتملة خطيرة.' },
    ],
  },
  'q-L11-016-03': {
    vignette: { en: 'Convulsions frighten bystanders into harmful interventions unless guidance is clear.', ar: 'تشنجات تخيف متفرجين تدخلات ضارة ما لم إرشاد واضحاً بسيطاً مسبقاً.' },
    optionRationales: [
      { en: 'Objects in the mouth break teeth and obstruct the airway.', ar: 'أشياء فم تكسر أسناناً وتسد مجرى هواء طفل متشنج مريض.' },
      { en: 'Restraining limbs causes fractures and does not stop seizure activity.', ar: 'تقييد أطراف يسبب كسوراً ولا يوقف نشاط نوبة دماغية طفل متشنج.' },
      { en: 'Correct — protect from injury, loosen clothing and time the seizure carefully.', ar: 'صحيح — احمِ إصابة وخفف ملابس ووقّت نوبة بعناية دقيقة هادئة.' },
      { en: 'Oral fluids during convulsions risk aspiration into the lungs dangerously.', ar: 'سوائل فموية أثناء تشنجات تخاطر استنشاقاً رئتين بشكل خطير جداً قاتل.' },
    ],
  },
  'q-L11-016-04': {
    vignette: { en: 'Post-ictal drowsiness threatens the airway once convulsions finally stop moving.', ar: 'نعاس بعد نوبة يهدد مجرى هواء عندما تشنجات تتوقف أخيراً حركة.' },
    optionRationales: [
      { en: 'Sitting up immediately risks falls while consciousness remains impaired post-ictally.', ar: 'جلوس فوراً يخاطر سقوطاً بينما وعي ما زال ضعيفاً بعد نوبة.' },
      { en: 'Food before full alertness risks choking and aspiration into lungs.', ar: 'طعام قبل يقظة كاملة يخاطر اختناقاً واستنشاقاً رئتين طفل نعسان مريض.' },
      { en: 'Supine position lets vomit or secretions enter the unprotected airway.', ar: 'وضعية مستلقية تتيح قيئاً أو إفرازات تدخل مجرى غير محمي خطيراً.' },
      { en: 'Correct — recovery position protects the airway after movements stop post-seizure.', ar: 'صحيح — وضعية إفاقة تحمي مجرى هواء بعد توقف حركات نوبة.' },
    ],
  },
  'q-L11-016-05': {
    vignette: { en: 'Focal onset or prolonged duration changes febrile seizure classification significantly.', ar: 'بدء بؤري أو مدة مطولة يغير تصنيف نوبة حمى كثيراً سريرياً.' },
    optionRationales: [
      { en: 'Correct — focal features or duration over fifteen minutes define complex febrile seizures.', ar: 'صحيح — سمات بؤرية أو مدة فوق خمس عشرة دقيقة تعرف نوبات معقدة.' },
      { en: 'Generalised brief seizures are simple, the opposite of complex features.', ar: 'نوبات معممة قصيرة بسيطة عكس سمات معقدة نوبة حمى طفل مريض.' },
      { en: 'Very short generalised seizures fit simple febrile seizure criteria well.', ar: 'نوبات معممة قصيرة جداً تناسب معايير نوبة حمى بسيطة جيداً سريرياً.' },
      { en: 'Afebrile seizures are by definition not febrile seizures at all.', ar: 'نوبات دون حمى بتعريف ليست نوبات حمى إطلاقاً بأي شكل كان.' },
    ],
  },
  'q-L11-016-06': {
    vignette: { en: 'Parents hope fever control will prevent further seizures from recurring.', ar: 'والدون يأملون ضبط حمى يمنع نوبات إضافية تكراراً طفلهم صغير مريض.' },
    optionRationales: [
      { en: 'Antipyretics do not reliably prevent febrile seizure recurrence despite fever lowering.', ar: 'خافضات حرارة لا تمنع تكرار نوبة حمى بموثوقية رغم خفض حمى.' },
      { en: 'Correct — antipyretics relieve discomfort but do not prevent febrile seizures recurring.', ar: 'صحيح — خافضات حرارة تخفف انزعاجاً لكن لا تمنع نوبات حمى متكررة.' },
      { en: 'Round-the-clock dosing adds toxicity risk without seizure prevention benefit proven.', ar: 'جرعات طوال يوم تضيف خطر سمية دون فائدة منع نوبة مثبتة.' },
      { en: 'Antipyretics are allowed for comfort; they are not contraindicated here.', ar: 'خافضات حرارة مسموحة راحة وليست ممنوعة هنا طفل محموم مريض صغير.' },
    ],
  },
  'q-L11-016-07': {
    vignette: { en: 'Well children after simple febrile seizures need examination, not batteries.', ar: 'أطفال أصحاء بعد نوبات حمى بسيطة يحتاجون فحصاً لا بطاريات فحوص.' },
    optionRationales: [
      { en: 'Lumbar puncture is reserved for suspected meningitis signs, not routine.', ar: 'بزل قطني محفوظ علامات التهاب سحايا مشتبهة لا روتيني كل طفل.' },
      { en: 'EEG does not predict recurrence usefully after simple febrile seizures.', ar: 'تخطيط دماغ لا يتنبأ تكراراً مفيداً بعد نوبات حمى بسيطة عادة.' },
      { en: 'Correct — no routine tests are needed after simple febrile seizure when well.', ar: 'صحيح — لا فحوص روتينية لازمة بعد نوبة حمى بسيطة عند عافية.' },
      { en: 'Head imaging exposes radiation without changing simple febrile seizure management.', ar: 'تصوير رأس يعرض إشعاعاً دون تغيير تدبير نوبة حمى بسيطة سريرياً.' },
    ],
  },
  'q-L11-016-08': {
    vignette: { en: 'Recurrence counselling helps parents prepare without living in constant fear.', ar: 'مشورة تكرار تساعد والدين استعداداً دون عيش خوف مستمر يومي مرهق.' },
    optionRationales: [
      { en: 'Almost all overstates recurrence and frightens families unnecessarily about prognosis.', ar: 'تقريباً كل يبالغ تكراراً ويخيف عائلات بلا ضرورة مآل طفل مريض.' },
      { en: 'None is false reassurance; recurrences do happen in many children.', ar: 'لا أحد طمأنة زائفة وتكرارات تحدث أطفالاً كثيرين فعلياً بعد نوبة.' },
      { en: 'Nine in ten greatly exaggerates the true febrile seizure recurrence.', ar: 'تسعة عشرة يبالغ كثيراً تكرار نوبة حمى حقيقي أطفال صغار مرضى.' },
      { en: 'Correct — about one third of children have recurrent febrile seizures.', ar: 'صحيح — نحو ثلث أطفال لديهم نوبات حمى متكررة لاحقاً عادة.' },
    ],
  },
  'q-L11-016-09': {
    vignette: { en: 'Clear emergency thresholds stop parents waiting too long at home.', ar: 'عتبات طارئة واضحة توقف والدين انتظاراً طويلاً جداً منزلاً طفل متشنج.' },
    optionRationales: [
      { en: 'Correct — call emergency services if seizure lasts over five minutes.', ar: 'صحيح — اتصل خدمات طارئة إن نوبة تدوم فوق خمس دقائق.' },
      { en: 'Runny nose alone needs no emergency call after febrile seizure.', ar: 'سيلان أنف وحده لا يحتاج اتصالاً طارئاً بعد نوبة حمى طفل.' },
      { en: 'That fever level alone is common and not an emergency.', ar: 'مستوى حمى ذلك وحده شائع وليس طارئاً طفل محموم مريض صغير.' },
      { en: 'Post-ictal sleep is expected briefly after a febrile seizure ends.', ar: 'نوم بعد نوبة متوقع قصيراً بعد انتهاء نوبة حمى طفل مريض.' },
    ],
  },
  'q-L11-016-10': {
    vignette: { en: 'First febrile seizure in infancy may mask central nervous infection.', ar: 'نوبة حمى أولى رضاعة قد تخفي عدوى جهاز عصبي مركزي خطيرة.' },
    optionRationales: [
      { en: 'Discharge without review could miss meningitis in a young infant.', ar: 'خروج دون مراجعة قد يفوت التهاب سحايا رضيع صغير مريض محموم.' },
      { en: 'Correct — urgent assessment for possible central nervous system infection is priority.', ar: 'صحيح — تقييم عاجل عدوى جهاز عصبي مركزي محتملة أولوية رضيع مريض.' },
      { en: 'Home observation alone is unsafe for first seizure in infancy.', ar: 'ملاحظة منزلية وحدها غير آمنة نوبة أولى رضاعة صغيرة نامية خطيرة.' },
      { en: 'Long-term anticonvulsants are not started after a single febrile seizure.', ar: 'مضادات تشنج طويل أمد لا تبدأ بعد نوبة حمى مفردة واحدة.' },
    ],
  },
  'q-L11-016-11': {
    vignette: { en: 'Brain damage fears dominate parents questions after witnessing a seizure.', ar: 'مخاوف تلف دماغ تهيمن أسئلة والدين بعد مشاهدة نوبة طفلهم متشنجاً.' },
    optionRationales: [
      { en: 'Always causing damage is false and terrifies families without evidence.', ar: 'تسبب تلفاً دائماً زائف ويرعب عائلات دون دليل علمي موثوق أبداً.' },
      { en: 'Most children never develop epilepsy after simple febrile seizures occur.', ar: 'معظم أطفال لا يطورون صرعاً أبداً بعد نوبات حمى بسيطة تحدث.' },
      { en: 'Correct — simple febrile seizures do not cause brain damage in children.', ar: 'صحيح — نوبات حمى بسيطة لا تسبب تلف دماغ لدى أطفال صغار.' },
      { en: 'Lifelong medication is not required after simple febrile seizures generally.', ar: 'دواء مدى حياة غير لازم بعد نوبات حمى بسيطة عموماً عادة.' },
    ],
  },
  'q-L11-016-12': {
    vignette: { en: 'Recovery trajectory after seizure distinguishes benign course from ongoing pathology.', ar: 'مسار تعافٍ بعد نوبة يميز مساراً حميداً مرضاً مستمراً خطيراً كامناً.' },
    optionRationales: [
      { en: 'Crying shows returning responsiveness and airway protection after the seizure.', ar: 'بكاء يظهر استجابة عائدة وحماية مجرى هواء بعد نوبة طفل مريض.' },
      { en: 'Wanting water suggests recovery progressing normally after a febrile seizure.', ar: 'رغبة ماء تشير تعافياً يتقدم طبيعياً بعد نوبة حمى طفل صغير.' },
      { en: 'That fever level is expected with the underlying infection present.', ar: 'مستوى حمى ذلك متوقع عدوى كامنة حاضرة طفل محموم مريض صغير.' },
      { en: 'Correct — persistent drowsiness without returning to normal needs immediate escalation now.', ar: 'صحيح — نعاس مستمر دون عودة طبيعية يحتاج تصعيداً فورياً الآن بسرعة.' },
    ],
  },
  // quiz-NV-L11-017 — Pain Assessment in Children: FLACC and Wong-Baker Scales
  'q-L11-017-01': {
    vignette: { en: 'Behavioural observation scales quantify pain in preverbal young children reliably.', ar: 'مقاييس ملاحظة سلوكية تقيس ألماً أطفال صغار قبل كلام بموثوقية كافية.' },
    optionRationales: [
      { en: 'Vital signs alone are non-specific and never define FLACC scoring.', ar: 'علامات حيوية وحدها غير محددة ولا تعرف تقييم فلاك أبداً إطلاقاً.' },
      { en: 'Correct — FLACC scores face, legs, activity, cry and consolability behaviours.', ar: 'صحيح — فلاك يقيم سلوكيات وجه وساقين ونشاط وبكاء وقابلية مواساة طفل.' },
      { en: 'No blood test measures pain intensity in children at bedside.', ar: 'لا فحص دم يقيس شدة ألم أطفال جانب سرير مستشفى أبداً.' },
      { en: 'Pupil size reflects drugs and light, not validated pain assessment.', ar: 'حجم حدقة يعكس أدوية وضوءاً لا تقييم ألم معتمداً طفل مريض.' },
    ],
  },
  'q-L11-017-02': {
    vignette: { en: 'Pain is subjective, so the experiencer report carries greatest weight.', ar: 'ألم ذاتي لذا تقرير مجربه يحمل وزناً أعظم تقييماً سريرياً دقيقاً.' },
    optionRationales: [
      { en: 'Heart rate rises with fever and anxiety too, not pain alone.', ar: 'معدل قلب يرتفع حمى وقلقاً أيضاً لا ألماً وحده طفل مريض.' },
      { en: 'Nurse impression underestimates pain compared with child self-report consistently often.', ar: 'انطباع ممرضة يقلل ألماً مقارنة تقرير طفل ذاتي باستمرار غالباً سريرياً.' },
      { en: 'Correct — child own report is gold standard in verbal children.', ar: 'صحيح — تقرير طفل نفسه معيار ذهبي أطفالاً لفظيين قادرين كلاماً واضحاً.' },
      { en: 'Parent guess supplements but never outranks the verbal child report.', ar: 'تخمين والد يكمل لكن لا يتفوق تقرير طفل لفظي أبداً إطلاقاً.' },
    ],
  },
  'q-L11-017-03': {
    vignette: { en: 'Abstract number concepts must develop before numeric pain scales work.', ar: 'مفاهيم أرقام مجردة يجب تتطور قبل مقاييس ألم رقمية تعمل بدقة.' },
    optionRationales: [
      { en: 'Toddlers cannot reliably map pain onto abstract numeric scales yet.', ar: 'أطفال صغار لا يربطون ألماً مقاييس رقمية مجردة بموثوقية بعد إطلاقاً.' },
      { en: 'Infants need behavioural scales; numbers mean nothing to them developmentally.', ar: 'رضّع يحتاجون مقاييس سلوكية وأرقام لا تعني شيئاً لهم تطورياً أبداً.' },
      { en: 'Waiting until adulthood wastes years when children can self-report.', ar: 'انتظار حتى بلوغ يهدر سنوات عندما أطفال يبلغون ذاتياً ألماً بدقة.' },
      { en: 'Correct — numeric rating suits children from about eight years old.', ar: 'صحيح — تقييم رقمي يناسب أطفالاً نحو ثماني سنوات عمراً فأكبر عادة.' },
    ],
  },
  'q-L11-017-04': {
    vignette: { en: 'Newborn pain assessment combines behaviour with physiological responses observed closely.', ar: 'تقييم ألم مولود يجمع سلوكاً استجابات فيزيولوجية ملاحظة عن قرب دقيقاً.' },
    optionRationales: [
      { en: 'Correct — PIPP or NIPS scales are designed for neonatal pain assessment.', ar: 'صحيح — مقاييس بيب أو نيبس مصممة تقييم ألم مواليد جدد.' },
      { en: 'Faces scales need the child to choose, impossible for neonates.', ar: 'مقاييس وجوه تحتاج طفلاً يختار مستحيل مواليد جدد صغار حساسين جداً.' },
      { en: 'Numeric rating requires abstract thinking newborns do not possess yet.', ar: 'تقييم رقمي يتطلب تفكيراً مجرداً مواليد لا يمتلكونه بعد إطلاقاً أبداً.' },
      { en: 'Visual analogue lines require marking ability far beyond neonatal development.', ar: 'خطوط بصرية تناظرية تتطلب قدرة تعليم فوق تطور مولود بكثير جداً.' },
    ],
  },
  'q-L11-017-05': {
    vignette: { en: 'Quiet withdrawal after surgery is often mistaken for comfortable sleep.', ar: 'انسحاب هادئ بعد جراحة يخطأ غالباً نوماً مريحاً طفل مريض متألم.' },
    optionRationales: [
      { en: 'Stillness may be splinting against pain, not comfort at all.', ar: 'سكون قد يكون تجبيراً ضد ألم لا راحة إطلاقاً طفل جراحة.' },
      { en: 'Correct — withdrawn stillness may mean pain and needs proper assessment.', ar: 'صحيح — سكون منسحب قد يعني ألماً ويحتاج تقييماً صح مناسباً دقيقاً.' },
      { en: 'Assuming sleep skips analgesia review the child may urgently need.', ar: 'افتراض نوم يتخطى مراجعة مسكن طفل قد يحتاجها عاجلاً جداً الآن.' },
      { en: 'Postoperative pain is expected, never impossible after surgical tissue injury.', ar: 'ألم بعد عملية متوقع لا مستحيل أبداً بعد إصابة نسيج جراحية.' },
    ],
  },
  'q-L11-017-06': {
    vignette: { en: 'Physiological responses accompany pain but also many other childhood stressors.', ar: 'استجابات فيزيولوجية ترافق ألماً لكن ضغوط طفولة أخرى كثيرة أيضاً يومياً.' },
    optionRationales: [
      { en: 'Acute pain stimulates sympathetic system, raising rather than slowing rate.', ar: 'ألم حاد يحفز جهازاً ودياً رافعاً معدلاً بدل إبطائه طفل مريض.' },
      { en: 'Hypothermia reflects environment or sepsis, not acute pain response typically.', ar: 'انخفاض حرارة يعكس بيئة أو إنتاناً لا استجابة ألم حاد عادة.' },
      { en: 'Correct — tachycardia accompanies acute pain but remains non-specific in children.', ar: 'صحيح — تسرع قلب يرافق ألماً حاداً لكن يبقى غير محدد أطفالاً.' },
      { en: 'Weight gain occurs over weeks, unrelated to acute pain physiology.', ar: 'كسب وزن يحدث عبر أسابيع لا علاقة له بفيزيولوجيا ألم حاد.' },
    ],
  },
  'q-L11-017-07': {
    vignette: { en: 'Analgesia without reassessment leaves ineffective treatment unnoticed for hours afterwards.', ar: 'مسكن دون إعادة تقييم يترك علاجاً غير فعال غير ملحوظ ساعات بعدها.' },
    optionRationales: [
      { en: 'Daily reassessment abandons children in pain between ward rounds entirely.', ar: 'إعادة تقييم يومية تهجر أطفالاً ألماً بين جولات جناح كلياً تماماً.' },
      { en: 'Waiting for complaints misses stoic, preverbal or frightened children suffering.', ar: 'انتظار شكاوى يفوت أطفالاً صابرين أو قبل كلام أو خائفين يعانون.' },
      { en: 'Never reassessing breaks the basic pain management cycle of care.', ar: 'غياب إعادة تقييم أبداً يكسر دورة تدبير ألم أساسية رعاية أطفال.' },
      { en: 'Correct — reassess pain after every intervention to judge treatment effectiveness.', ar: 'صحيح — أعد تقييم ألم بعد كل تدخل حكماً فعالية علاج معطى.' },
    ],
  },
  'q-L11-017-08': {
    vignette: { en: 'Parents know baseline behaviour and subtle pain cues professionals miss.', ar: 'والدون يعرفون سلوكاً أساسياً وإشارات ألم خفية مهنيون يفوتونها أحياناً سريرياً.' },
    optionRationales: [
      { en: 'Correct — parent report is strong secondary source, especially for non-verbal children.', ar: 'صحيح — تقرير والد مصدر ثانوي قوي خاصة أطفالاً غير لفظيين صغاراً.' },
      { en: 'Ignoring parents discards expert knowledge of the child normal behaviour.', ar: 'تجاهل والدين يهدر معرفة خبيرة سلوك طفل طبيعي معتاد يومياً منزلياً.' },
      { en: 'Verbal child report still outranks parent report when both available.', ar: 'تقرير طفل لفظي ما زال يتفوق تقرير والد عند توفر كليهما.' },
      { en: 'Parent reports are generally valuable, not unreliable in all cases.', ar: 'تقارير والدين قيمة عموماً لا غير موثوقة كل حالات أطفال مرضى.' },
    ],
  },
  'q-L11-017-09': {
    vignette: { en: 'Consistent tools make pain trends comparable across shifts and interventions.', ar: 'أدوات متسقة تجعل اتجاهات ألم قابلة مقارنة عبر ورديات وتدخلات علاجية.' },
    optionRationales: [
      { en: 'Time cost is minor compared with losing comparable pain trend data.', ar: 'تكلفة وقت بسيطة مقارنة فقدان بيانات اتجاه ألم قابلة مقارنة سريرياً.' },
      { en: 'Correct — changing tools each time makes scores incomparable over time.', ar: 'صحيح — تغيير أدوات كل مرة يجعل درجات غير قابلة مقارنة زمنياً.' },
      { en: 'Novelty confuses children and breaks scoring consistency between assessments repeatedly.', ar: 'جدة تربك أطفالاً وتكسر اتساق تقييم بين تقييمات متكررة جناح أطفال.' },
      { en: 'Switching tools reduces accuracy of trend judgement, never improves it.', ar: 'تبديل أدوات يقلل دقة حكم اتجاه لا يحسنها أبداً إطلاقاً سريرياً.' },
    ],
  },
  'q-L11-017-10': {
    vignette: { en: 'Procedural preparation shapes whether children trust staff next time too.', ar: 'تحضير إجرائي يشكل هل أطفال يثقون طاقماً مرة تالية أيضاً مستقبلاً.' },
    optionRationales: [
      { en: 'Promising no pain destroys trust when the needle inevitably hurts.', ar: 'وعد غياب ألم يدمر ثقة عندما إبرة تؤلم حتماً طفلاً صغيراً.' },
      { en: 'No explanation lets imagination magnify fear beyond the actual procedure.', ar: 'غياب شرح يتيح خيالاً يضخم خوفاً فوق إجراء فعلي بسيط قصير.' },
      { en: 'Correct — honest simple explanation, play and comfort position choice prepare best.', ar: 'صحيح — شرح بسيط صادق ولعب وخيار وضعية راحة يحضران أفضل شكل.' },
      { en: 'Silent restraint traumatises and increases pain perception during future procedures.', ar: 'تقييد صامت يصدم ويزيد إدراك ألم أثناء إجراءات مستقبلية طفل صغير.' },
    ],
  },
  'q-L11-017-11': {
    vignette: { en: 'High behavioural pain scores persist despite analgesia already given earlier.', ar: 'درجات ألم سلوكية عالية تستمر رغم مسكن معطى أبكر طفل مريض.' },
    optionRationales: [
      { en: 'Documenting without acting abandons a toddler in severe ongoing pain.', ar: 'توثيق دون فعل يهجر طفلاً صغيراً ألم شديد مستمر دون علاج.' },
      { en: 'Repeating doses hourly without review risks overdose and misses causes.', ar: 'تكرار جرعات كل ساعة دون مراجعة يخاطر جرعة زائدة ويفوت أسباباً.' },
      { en: 'Dismissing scores ignores validated behavioural evidence of severe pain present.', ar: 'رفض درجات يتجاهل دليلاً سلوكياً معتمداً ألم شديد حاضر طفل مريض.' },
      { en: 'Correct — escalate for analgesia review when high scores persist despite treatment.', ar: 'صحيح — صعّد مراجعة مسكن عندما درجات عالية تستمر رغم علاج معطى.' },
    ],
  },
  'q-L11-017-12': {
    vignette: { en: 'Systematic documentation closes the loop between assessment, treatment and reassessment.', ar: 'توثيق منهجي يغلق حلقة بين تقييم وعلاج وإعادة تقييم ألم طفل.' },
    optionRationales: [
      { en: 'Correct — documented tool, score, intervention and reassessment improves ward pain care.', ar: 'صحيح — أداة ودرجة وتدخل وإعادة تقييم موثقة تحسن رعاية ألم جناح.' },
      { en: 'Crying-only assessment misses quiet, withdrawn children in severe pain silently.', ar: 'تقييم بكاء فقط يفوت أطفالاً هادئين منسحبين ألم شديد بصمت تام.' },
      { en: 'Vital signs alone are non-specific and underestimate childhood pain badly.', ar: 'علامات حيوية وحدها غير محددة وتقلل ألم طفولة بشكل سيئ جداً.' },
      { en: 'Single admission scores cannot guide ongoing analgesia adjustments over time.', ar: 'درجات قبول مفردة لا توجه تعديلات مسكن مستمرة عبر وقت علاج.' },
    ],
  },
};
