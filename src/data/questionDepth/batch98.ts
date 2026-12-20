/**
 * Phase 98 question depth, batch 98 — quiz-NV-L12-014 (Substance Use Disorders: Assessment and Withdrawal Care), quiz-NV-L12-015 (Alcohol Use Disorder: Withdrawal, Delirium Tremens and Care), quiz-NV-L12-016 (Eating Disorders: Anorexia Nervosa and Bulimia Nervosa), quiz-NV-L12-017 (Personality Disorders: Understanding and Therapeutic Boundaries), quiz-NV-L12-018 (Dementia: Assessment and Nursing Care), quiz-NV-L12-019 (Delirium: Recognition, Causes and Management).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH98_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L12-014 — Substance Use Disorders: Assessment and Withdrawal Care
  'q-L12-014-01': {
    vignette: { en: 'A man returns to clinic after a third relapse and apologises repeatedly.', ar: 'رجل يعود إلى العيادة بعد انتكاسة ثالثة ويعتذر مراراً عن حالته الصحية.' },
    optionRationales: [
      { en: 'Moral judgement increases stigma and drives people away from treatment services.', ar: 'الحكم الأخلاقي يزيد الوصمة ويبعد الناس عن خدمات العلاج والدعم الصحي.' },
      { en: 'A single episode does not capture the long-term relapsing course described.', ar: 'حدث واحد لا يعكس المسار الطويل المتكرر الانتكاس الموصوف في الحالة.' },
      { en: 'Correct — it behaves like other chronic illnesses, with relapse and remission over time.', ar: 'صحيح — يشبه أمراضاً مزمنة أخرى مع انتكاس وهدأة عبر الزمن الطويل.' },
      { en: 'A trait label ignores brain changes, craving and loss of control.', ar: 'وصف السمة يتجاهل تغيرات الدماغ والاشتهاء وفقدان السيطرة على التعاطي.' },
    ],
  },
  'q-L12-014-02': {
    vignette: { en: 'Four patients stop different substances on the same busy ward day.', ar: 'أربعة مرضى يوقفون مواد مختلفة في يوم مزدحم واحد داخل الجناح.' },
    optionRationales: [
      { en: 'Cannabis withdrawal is uncomfortable but not usually medically life threatening.', ar: 'انسحاب القنب مزعج لكنه عادة لا يهدد الحياة طبياً بشكل مباشر.' },
      { en: 'Caffeine withdrawal causes headache and fatigue rather than seizures or delirium.', ar: 'انسحاب الكافيين يسبب صداعاً وإرهاقاً لا تشنجات أو هذياناً خطيراً مهدداً.' },
      { en: 'Nicotine withdrawal drives craving and irritability, not autonomic collapse or convulsions.', ar: 'انسحاب النيكوتين يثير اشتهاء وعصبية لا انهياراً ذاتياً أو تشنجات خطيرة.' },
      { en: 'Correct — alcohol and benzodiazepine withdrawal can cause seizures and delirium tremens.', ar: 'صحيح — انسحاب الكحول والبنزوديازيبين قد يسبب تشنجات وهذياناً ارتعاشياً خطيراً.' },
    ],
  },
  'q-L12-014-03': {
    vignette: { en: 'A malnourished drinker needs intravenous glucose for low blood sugar.', ar: 'شارب يعاني سوء تغذية يحتاج جلوكوزاً وريدياً لانخفاض سكر الدم لديه.' },
    optionRationales: [
      { en: 'Correct — thiamine first prevents glucose precipitating Wernicke encephalopathy in depleted patients.', ar: 'صحيح — الثيامين أولاً يمنع الجلوكوز من إثارة اعتلال دماغ فيرنيكه.' },
      { en: 'Insulin would worsen hypoglycaemia and does not protect the brain here.', ar: 'الإنسولين يفاقم نقص السكر ولا يحمي الدماغ في هذه الحالة أبداً.' },
      { en: 'Calcium does not prevent thiamine-deficiency brain injury from glucose loading.', ar: 'الكالسيوم لا يمنع إصابة الدماغ بنقص الثيامين عند إعطاء الجلوكوز.' },
      { en: 'Potassium may need correcting, but it is not the pre-glucose priority.', ar: 'البوتاسيوم قد يحتاج تصحيحاً لكنه ليس الأولوية قبل إعطاء الجلوكوز.' },
    ],
  },
  'q-L12-014-04': {
    vignette: { en: 'A young woman sweats, aches and vomits after stopping heroin abruptly.', ar: 'شابة تتعرق وتتألم وتتقيأ بعد إيقاف الهيروين فجأة دون دعم طبي.' },
    optionRationales: [
      { en: 'Fatality is uncommon in otherwise healthy adults with supportive care provided.', ar: 'الوفاة غير شائعة لدى بالغين أصحاء مع تقديم رعاية داعمة مناسبة.' },
      { en: 'Correct — symptoms are intensely distressing, yet death is rare with support.', ar: 'صحيح — الأعراض مؤلمة جداً لكن الوفاة نادرة مع الدعم الطبي المناسب.' },
      { en: 'Muscle pain, cramps and restlessness are prominent features, not painless ones.', ar: 'ألم العضلات والتقلصات والتململ سمات بارزة لا غياب الألم إطلاقاً هنا.' },
      { en: 'Yawning, tearing, piloerection and diarrhoea make withdrawal very visible clinically.', ar: 'التثاؤب والدموع وانتصاب الشعر والإسهال تجعل الانسحاب واضحاً سريرياً جداً.' },
    ],
  },
  'q-L12-014-05': {
    vignette: { en: 'A nurse screens a new patient for hazardous drinking patterns.', ar: 'ممرضة تفحص مريضاً جديداً بحثاً عن أنماط شرب خطرة على الصحة.' },
    optionRationales: [
      { en: 'That scale screens generalised anxiety symptoms, not alcohol consumption patterns.', ar: 'هذا المقياس يفحص أعراض القلق العام لا أنماط استهلاك الكحول اليومية.' },
      { en: 'That questionnaire screens depressive symptoms rather than hazardous alcohol use.', ar: 'هذا الاستبيان يفحص أعراض الاكتئاب لا تعاطي الكحول الخطر على الصحة.' },
      { en: 'Correct — AUDIT-C is a brief validated screen for hazardous alcohol use.', ar: 'صحيح — أداة معتمدة قصيرة لفحص تعاطي الكحول الخطر على الصحة.' },
      { en: 'That test assesses cognition and memory, not drinking behaviour or risk.', ar: 'هذا الاختبار يقيم الإدراك والذاكرة لا سلوك الشرب أو مخاطره الصحية.' },
    ],
  },
  'q-L12-014-06': {
    vignette: { en: 'Two days after admission a drinker becomes confused, sweaty and tremulous.', ar: 'بعد يومين من الدخول يصبح شارب مشوشاً ومتعرقاً ومرتجفاً بشدة واضحة.' },
    optionRationales: [
      { en: 'Slow pulse and sleepiness suggest sedation or another cause, not this syndrome.', ar: 'بطء النبض والنعاس يشيران لتخدير أو سبب آخر لا هذه المتلازمة.' },
      { en: 'Weight change develops over weeks and does not mark acute withdrawal delirium.', ar: 'تغير الوزن يحدث عبر أسابيع ولا يميز هذيان الانسحاب الحاد أبداً.' },
      { en: 'Hair loss is unrelated to the acute autonomic storm of withdrawal.', ar: 'تساقط الشعر لا علاقة له بالعاصفة الذاتية الحادة أثناء الانسحاب الكحولي.' },
      { en: 'Correct — agitation, tremor, hallucinations and autonomic instability define this emergency.', ar: 'صحيح — الهياج والارتعاش والهلوسات وعدم الاستقرار الذاتي تعرف هذه الطوارئ.' },
    ],
  },
  'q-L12-014-07': {
    vignette: { en: 'An outreach team plans services for people who inject opioids.', ar: 'فريق توعية يخطط خدمات لأشخاص يحقنون المواد الأفيونية في المجتمع المحلي.' },
    optionRationales: [
      { en: 'Correct — naloxone reverses overdose and sterile equipment prevents blood-borne infections.', ar: 'صحيح — النالوكسون يعكس الجرعة الزائدة والمعدات المعقمة تمنع عدوى الدم.' },
      { en: 'Refusing care increases death and infection without reducing drug use.', ar: 'رفض الرعاية يزيد الوفاة والعدوى دون تقليل تعاطي المخدرات أبداً.' },
      { en: 'Isolation removes support and raises overdose risk when using alone.', ar: 'العزلة تزيل الدعم وترفع خطر الجرعة الزائدة عند التعاطي منفرداً.' },
      { en: 'Punishment deters help-seeking and has no place in harm reduction practice.', ar: 'العقاب يثني عن طلب المساعدة ولا مكان له في تقليل الضرر.' },
    ],
  },
  'q-L12-014-08': {
    vignette: { en: 'After six abstinent months a man plans to use his former amount.', ar: 'بعد ستة أشهر امتناع يخطط رجل لتعاطي كميته السابقة المعتادة سابقاً.' },
    optionRationales: [
      { en: 'Risk is real because physiological tolerance falls during abstinence periods.', ar: 'الخطر حقيقي لأن التحمل الفسيولوجي ينخفض خلال فترات الامتناع الطويلة.' },
      { en: 'Correct — fallen tolerance means a previously tolerated amount can now overdose.', ar: 'صحيح — انخفاض التحمل يعني كمية محتملة سابقاً قد تسبب جرعة زائدة.' },
      { en: 'Tolerance decreases, not improves, when the body is no longer exposed.', ar: 'التحمل ينخفض لا يتحسن عندما لا يتعرض الجسم للمادة باستمرار.' },
      { en: 'Allergy is not the mechanism; respiratory depression from lost tolerance is.', ar: 'الحساسية ليست الآلية بل تثبيط التنفس بسبب فقدان التحمل المكتسب.' },
    ],
  },
  'q-L12-014-09': {
    vignette: { en: 'A student writes handover notes about a patient using opioids.', ar: 'طالبة تكتب ملاحظات تسليم عن مريض يتعاطى المواد الأفيونية يومياً بالمستشفى.' },
    optionRationales: [
      { en: 'That label defines the person by the condition and carries stigma.', ar: 'هذا الوصف يعرف الشخص بحالته ويحمل وصمة اجتماعية مؤذية للعلاج.' },
      { en: 'That slang term is derogatory and never acceptable in clinical communication.', ar: 'هذا المصطلح العامي مهين وغير مقبول أبداً في التواصل السريري المهني.' },
      { en: 'Correct — person-first language separates the individual from the health condition.', ar: 'صحيح — لغة الشخص أولاً تفصل الفرد عن حالته الصحية المزمنة.' },
      { en: 'That phrase implies blame and moral failure rather than a health condition.', ar: 'هذه العبارة توحي باللوم والفشل الأخلاقي لا بحالة صحية قابلة للعلاج.' },
    ],
  },
  'q-L12-014-10': {
    vignette: { en: 'A withdrawing patient suddenly stiffens and shakes on the ward floor.', ar: 'مريض في انسحاب يتصلب فجأة ويرتجف على أرضية الجناح أمام الفريق.' },
    optionRationales: [
      { en: 'Restraining limbs during convulsions causes fractures and muscle injury unnecessarily.', ar: 'تقييد الأطراف أثناء التشنجات يسبب كسوراً وإصابات عضلية دون داعٍ طبي.' },
      { en: 'Objects in the mouth break teeth and obstruct the airway dangerously.', ar: 'أجسام في الفم تكسر الأسنان وتسد مجرى الهواء بشكل خطير.' },
      { en: 'Glucose first risks Wernicke encephalopathy and does not stop withdrawal seizures.', ar: 'الجلوكوز أولاً يخاطر باعتلال فيرنيكه ولا يوقف تشنجات الانسحاب الكحولي.' },
      { en: 'Correct — protect the airway, treat per protocol and summon urgent help.', ar: 'صحيح — احم مجرى الهواء وعالج حسب البروتوكول واستدع مساعدة عاجلة.' },
    ],
  },
  'q-L12-014-11': {
    vignette: { en: 'A mother using heroin mentions her toddler is home alone sometimes.', ar: 'أم تتعاطى الهيروين تذكر أن طفلها الصغير يبقى وحده أحياناً بالمنزل.' },
    optionRationales: [
      { en: 'Correct — child safety assessment and safeguarding referral override confidentiality concerns here.', ar: 'صحيح — تقييم سلامة الطفل وإحالة الحماية يتقدمان على مخاوف السرية.' },
      { en: 'Absolute confidentiality cannot be promised where a child may be harmed.', ar: 'لا يمكن وعد بسرية مطلقة حيث قد يتعرض طفل لأذى حقيقي.' },
      { en: 'Ignoring possible neglect leaves a vulnerable toddler at continuing serious risk.', ar: 'تجاهل إهمال محتمل يترك طفلاً ضعيفاً في خطر جسيم مستمر يومياً.' },
      { en: 'Immediate discharge abandons both mother and child without any safety plan.', ar: 'الخروج الفوري يهجر الأم والطفل دون أي خطة سلامة واضحة معدة.' },
    ],
  },
  'q-L12-014-12': {
    vignette: { en: 'A patient asks whether substitution treatment simply swaps one problem another.', ar: 'مريض يسأل إن كان العلاج البديل يستبدل مشكلة بأخرى فقط ببساطة.' },
    optionRationales: [
      { en: 'That stigmatising claim ignores evidence on mortality and stability benefits gained.', ar: 'هذا الادعاء الواصم يتجاهل أدلة فوائد الوفيات والاستقرار المحققة فعلياً.' },
      { en: 'Correct — substitution treatment reduces craving, illicit use, overdose and death rates.', ar: 'صحيح — العلاج البديل يقلل الاشتهاء والتعاطي والجرعة الزائدة والوفيات.' },
      { en: 'It is a mainstay of opioid dependence treatment in many health systems.', ar: 'هو ركيزة علاج الاعتماد الأفيوني في أنظمة صحية كثيرة حول العالم.' },
      { en: 'Recovery is gradual; no treatment cures dependence immediately or permanently alone.', ar: 'التعافي تدريجي ولا علاج يشفي الاعتماد فوراً أو نهائياً وحده أبداً.' },
    ],
  },
  // quiz-NV-L12-015 — Alcohol Use Disorder: Withdrawal, Delirium Tremens and Care
  'q-L12-015-01': {
    vignette: { en: 'A heavy drinker last drank at breakfast and now feels shaky.', ar: 'شارب ثقيل شرب آخر مرة عند الإفطار والآن يشعر بارتجاف واضح.' },
    optionRationales: [
      { en: 'By then severe complications, not first tremor, would be expected typically.', ar: 'عندها تتوقع مضاعفات شديدة لا أول ارتعاش عادة في الانسحاب الكحولي.' },
      { en: 'Blood alcohol is usually still present so early for withdrawal signs.', ar: 'الكحول بالدم ما زال موجوداً عادة لمبكر جداً لعلامات الانسحاب.' },
      { en: 'Withdrawal begins within hours to days, never a month after stopping.', ar: 'الانسحاب يبدأ خلال ساعات لأيام لا شهراً بعد إيقاف الشرب أبداً.' },
      { en: 'Correct — tremor, sweating and anxiety typically start within half a day.', ar: 'صحيح — الارتعاش والتعرق والقلق تبدأ عادة خلال نصف يوم تقريباً.' },
    ],
  },
  'q-L12-015-02': {
    vignette: { en: 'The team plans seizure precautions for a newly admitted heavy drinker.', ar: 'الفريق يخطط احتياطات تشنجات لشارب ثقيل دخل حديثاً إلى المستشفى للعلاج.' },
    optionRationales: [
      { en: 'Correct — withdrawal seizures cluster in the first two days after stopping.', ar: 'صحيح — تشنجات الانسحاب تتجمع في أول يومين بعد إيقاف الشرب.' },
      { en: 'That timing is beyond the usual window for uncomplicated withdrawal seizures.', ar: 'هذا التوقيت يتجاوز النافذة المعتادة لتشنجات الانسحاب غير المعقدة عادة.' },
      { en: 'Minutes after stopping, alcohol is still present and suppressing excitability.', ar: 'دقائق بعد الإيقاف الكحول موجود ويكبح الاستثارة العصبية في الدماغ.' },
      { en: 'Weeks later another cause should be sought for any new seizure.', ar: 'أسابيع لاحقاً يجب البحث عن سبب آخر لأي تشنج جديد يحدث.' },
    ],
  },
  'q-L12-015-03': {
    vignette: { en: 'A patient seems improving, then becomes febrile and hallucinating on day three.', ar: 'مريض يبدو متحسناً ثم يصبح محموماً ومهلوساً في اليوم الثالث بالمستشفى.' },
    optionRationales: [
      { en: 'That is far too early; alcohol still suppresses withdrawal at that point.', ar: 'هذا مبكر جداً فالكحول ما زال يكبح الانسحاب عند تلك النقطة.' },
      { en: 'Correct — delirium tremens typically emerges two to four days after stopping.', ar: 'صحيح — الهذيان الارتعاشي يظهر عادة بعد يومين لأربعة من الإيقاف.' },
      { en: 'Two weeks later delirium tremens would be very unusual indeed clinically.', ar: 'بعد أسبوعين الهذيان الارتعاشي غير معتاد جداً سريرياً في الممارسة.' },
      { en: 'Waiting a month misses the dangerous window entirely for this complication.', ar: 'انتظار شهر يفوت النافذة الخطرة تماماً لهذه المضاعفة المهددة للحياة.' },
    ],
  },
  'q-L12-015-04': {
    vignette: { en: 'Intravenous glucose is prescribed for a malnourished patient in alcohol withdrawal.', ar: 'جلوكوز وريدي موصوف لمريض سيئ التغذية في انسحاب كحولي حاد حالياً.' },
    optionRationales: [
      { en: 'Insulin lowers glucose further and offers no protection against Wernicke encephalopathy.', ar: 'الإنسولين يخفض الجلوكوز أكثر ولا يحمي من اعتلال دماغ فيرنيكه.' },
      { en: 'Heparin prevents clots and has no role before glucose in withdrawal.', ar: 'الهيبارين يمنع الجلطات ولا دور له قبل الجلوكوز في الانسحاب.' },
      { en: 'Correct — thiamine before glucose prevents precipitating Wernicke encephalopathy in depletion.', ar: 'صحيح — الثيامين قبل الجلوكوز يمنع إثارة اعتلال فيرنيكه عند النقص.' },
      { en: 'Morphine sedates and depresses breathing without protecting thiamine-deficient brain tissue.', ar: 'المورفين يخدر ويثبط التنفس دون حماية نسيج دماغ ناقص الثيامين.' },
    ],
  },
  'q-L12-015-05': {
    vignette: { en: 'A nurse scores nausea, tremor, sweats and agitation every few hours.', ar: 'ممرضة تسجل غثياناً وارتعاشاً وتعرقاً وهياجاً كل بضع ساعات في الجناح.' },
    optionRationales: [
      { en: 'Liver failure is assessed with blood tests and clinical signs, not this scale.', ar: 'فشل الكبد يقيم بفحوص دم وعلامات سريرية لا بهذا المقياس أبداً.' },
      { en: 'Pain uses dedicated pain scales, not a withdrawal severity instrument here.', ar: 'الألم يستخدم مقاييس ألم مخصصة لا أداة شدة انسحاب كحولي هنا.' },
      { en: 'Nutrition screening uses different tools focused on intake and weight loss.', ar: 'فحص التغذية يستخدم أدوات مختلفة تركز المدخول وفقدان الوزن الجسمي.' },
      { en: 'Correct — CIWA-Ar grades withdrawal severity and guides symptom-triggered benzodiazepine treatment.', ar: 'صحيح — المقياس يدرج شدة الانسحاب ويوجه علاج البنزوديازيبين حسب الأعراض.' },
    ],
  },
  'q-L12-015-06': {
    vignette: { en: 'One withdrawing patient shakes mildly while another sees insects and sweats.', ar: 'مريض انسحاب يرتجف قليلاً بينما آخر يرى حشرات ويتعرق بشدة واضحة.' },
    optionRationales: [
      { en: 'Correct — disorientation, fever and hallucinations signal delirium tremens, a medical emergency.', ar: 'صحيح — التشوش والحمى والهلوسات تشير هذياناً ارتعاشياً طارئاً طبياً خطيراً.' },
      { en: 'Mild tremor alone fits early withdrawal rather than delirium tremens itself.', ar: 'ارتعاش خفيف وحده يناسب انسحاباً مبكراً لا هذياناً ارتعاشياً بذاته أبداً.' },
      { en: 'Hunger is nonspecific and does not distinguish withdrawal stages clinically at all.', ar: 'الجوع غير نوعي ولا يميز مراحل الانسحاب سريرياً إطلاقاً في الممارسة.' },
      { en: 'Sleepiness suggests sedation or hypoactive states, not the hyperactive delirium picture.', ar: 'النعاس يشير تخديراً أو حالات خمول لا صورة هذيان مفرط نشاط.' },
    ],
  },
  'q-L12-015-07': {
    vignette: { en: 'A confused withdrawing patient misinterprets shadows in a dim side room.', ar: 'مريض انسحاب مشوش يفسر ظلالاً خطأ في غرفة جانبية خافتة الإضاءة.' },
    optionRationales: [
      { en: 'Darkness and absent checks worsen misperceptions and delay detecting deterioration early.', ar: 'الظلام وغياب الفحص يفاقمان سوء الإدراك ويؤخران كشف التدهور مبكراً.' },
      { en: 'Correct — calm lighting, orientation and seizure precautions reduce harm during withdrawal.', ar: 'صحيح — إضاءة هادئة وتوجيه واحتياطات تشنج تقلل الضرر أثناء الانسحاب.' },
      { en: 'Restraint during confusion increases fear, injury and rhabdomyolysis risk substantially overall.', ar: 'التقييد أثناء التشوش يزيد الخوف والإصابة وخطر انحلال العضلات كثيراً.' },
      { en: 'Dehydration worsens withdrawal; fluids are encouraged unless otherwise contraindicated medically.', ar: 'الجفاف يفاقم الانسحاب والسوائل تشجع ما لم يوجد مانع طبي آخر.' },
    ],
  },
  'q-L12-015-08': {
    vignette: { en: 'A man admitted with pneumonia reports drinking heavily every single day.', ar: 'رجل دخل بالتهاب رئوي يفيد بشرب ثقيل كل يوم دون انقطاع.' },
    optionRationales: [
      { en: 'Silence guarantees withdrawal arrives unmonitored and untreated on the ward later.', ar: 'الصمت يضمن وصول الانسحاب دون مراقبة أو علاج في الجناح لاحقاً.' },
      { en: 'Sedatives used per protocol treat withdrawal; blanket refusal endangers the patient.', ar: 'مهدئات حسب بروتوكول تعالج الانسحاب والرفض الشامل يعرض المريض للخطر.' },
      { en: 'Correct — anticipate withdrawal with monitoring, thiamine and symptom-triggered treatment planning.', ar: 'صحيح — توقع الانسحاب بمراقبة وثيامين وخطة علاج حسب الأعراض الظاهرة.' },
      { en: 'Early discharge sends an untreated withdrawal risk home without any support.', ar: 'الخروج المبكر يرسل خطر انسحاب غير معالج للمنزل دون دعم.' },
    ],
  },
  'q-L12-015-09': {
    vignette: { en: 'A drinker walks unsteadily, looks confused and cannot move eyes normally.', ar: 'شارب يمشي بترنح ويبدو مشوشاً ولا يحرك عينيه بشكل طبيعي.' },
    optionRationales: [
      { en: 'Weight gain does not form part of the thiamine-deficiency triad described.', ar: 'زيادة الوزن لا تشكل جزءاً من ثلاثية نقص الثيامين الموصوفة هنا.' },
      { en: 'Rash points toward other deficiencies or allergy, not Wernicke encephalopathy itself.', ar: 'الطفح يشير لنقص آخر أو حساسية لا اعتلال فيرنيكه بذاته أبداً.' },
      { en: 'Hearing loss is not a recognised feature of acute thiamine deficiency.', ar: 'فقدان السمع ليس سمة معروفة لنقص الثيامين الحاد في الدماغ.' },
      { en: 'Correct — confusion, ataxia and eye signs form the classic Wernicke triad.', ar: 'صحيح — التشوش والترنح وعلامات العين تشكل ثلاثية فيرنيكه الكلاسيكية المعروفة.' },
    ],
  },
  'q-L12-015-10': {
    vignette: { en: 'A patient with delirium tremens pulls at lines and shouts fearfully.', ar: 'مريض بهذيان ارتعاشي يشد الخطوط ويصرخ خائفاً في وحدة المراقبة الطبية.' },
    optionRationales: [
      { en: 'Correct — benzodiazepine per protocol treats withdrawal while close monitoring protects safety.', ar: 'صحيح — بنزوديازيبين حسب بروتوكول يعالج الانسحاب ومراقبة قريبة تحمي السلامة.' },
      { en: 'Four-limb restraint worsens agitation, injury and muscle breakdown in delirium tremens.', ar: 'تقييد الأطراف الأربعة يفاقم الهياج والإصابة وتكسر العضلات بالهذيان الارتعاشي.' },
      { en: 'Glucose first risks Wernicke encephalopathy and does not calm withdrawal delirium.', ar: 'الجلوكوز أولاً يخاطر باعتلال فيرنيكه ولا يهدئ هذيان الانسحاب الكحولي.' },
      { en: 'Antipsychotic alone can lower seizure threshold and misses underlying withdrawal treatment.', ar: 'مضاد ذهان وحده قد يخفض عتبة التشنج ويفوت علاج الانسحاب الأساسي.' },
    ],
  },
  'q-L12-015-11': {
    vignette: { en: 'At discharge a man jokes he will celebrate with his usual amount.', ar: 'عند الخروج يمزح رجل أنه سيحتفل بكميته المعتادة من الشرب سابقاً.' },
    optionRationales: [
      { en: 'Physiology has changed; abstinence reverses tolerance built up over years drinking.', ar: 'الفسيولوجيا تغيرت فالامتناع يعكس تحملاً بني عبر سنوات شرب طويلة.' },
      { en: 'Correct — reduced tolerance means the former amount can now prove fatal.', ar: 'صحيح — انخفاض التحمل يعني الكمية السابقة قد تصبح قاتلة الآن.' },
      { en: 'Drinking faster raises peak levels and overdose risk even further dangerously.', ar: 'الشرب أسرع يرفع ذروة المستويات وخطر الجرعة الزائدة أكثر خطورة.' },
      { en: 'Alcohol remains harmful, especially after detox with lowered tolerance now present.', ar: 'الكحول يبقى ضاراً خصوصاً بعد إزالة سمية بتحمل منخفض حالياً.' },
    ],
  },
  'q-L12-015-12': {
    vignette: { en: 'Blood results return for a vomiting, tremulous patient in alcohol withdrawal.', ar: 'نتائج دم تعود لمريض يتقيأ ويرتجف في انسحاب كحولي حاد بالمستشفى.' },
    optionRationales: [
      { en: 'High calcium is not the characteristic dangerous pattern in alcohol withdrawal.', ar: 'ارتفاع الكالسيوم ليس النمط الخطير المميز في الانسحاب الكحولي الحاد.' },
      { en: 'Phosphate typically falls with refeeding rather than rising dangerously in withdrawal.', ar: 'الفوسفات ينخفض عادة مع إعادة التغذية لا يرتفع خطيراً بالانسحاب.' },
      { en: 'Correct — low magnesium and potassium predispose to arrhythmia and seizures.', ar: 'صحيح — انخفاض المغنيسيوم والبوتاسيوم يهيئ لاضطراب نظم وتشنجات خطيرة.' },
      { en: 'Sodium alone misses the magnesium and potassium deficits driving cardiac risk.', ar: 'الصوديوم وحده يفوت نقص المغنيسيوم والبوتاسيوم المسبب خطر القلب الرئيسي.' },
    ],
  },
  // quiz-NV-L12-016 — Eating Disorders: Anorexia Nervosa and Bulimia Nervosa
  'q-L12-016-01': {
    vignette: { en: 'A teenager restricts food, fears weight gain and sees herself as large.', ar: 'مراهقة تقيد الطعام وتخاف زيادة الوزن وترى نفسها كبيرة الحجم دائماً.' },
    optionRationales: [
      { en: 'Correct — low weight, intense fear of gain and distorted body image define it.', ar: 'صحيح — وزن منخفض وخوف شديد زيادة وتشوه صورة جسم تعرفه.' },
      { en: 'Normal weight without fear points away from anorexia nervosa toward other diagnoses.', ar: 'وزن طبيعي دون خوف يبعد عن فقدان الشهية العصبي لتشخيصات أخرى.' },
      { en: 'Binge eating alone, without restriction or low weight, is a different disorder.', ar: 'نهم وحده دون تقييد أو وزن منخفض اضطراب مختلف تماماً سريرياً.' },
      { en: 'Obesity is the opposite weight picture and not part of this diagnosis.', ar: 'السمنة صورة وزن معاكسة وليست جزءاً من هذا التشخيص النفسي أبداً.' },
    ],
  },
  'q-L12-016-02': {
    vignette: { en: 'A very underweight patient feels cold and grows fine body hair.', ar: 'مريضة ناقصة الوزن جداً تشعر بالبرد وينمو شعر جسم ناعم لديها.' },
    optionRationales: [
      { en: 'Obesity and hypertension contradict starvation physiology seen in anorexia nervosa here.', ar: 'السمنة وارتفاع الضغط يناقضان فسيولوجيا المجاعة بفقدان الشهية العصبي هنا.' },
      { en: 'Correct — lanugo hair and bradycardia are classic starvation adaptations in anorexia.', ar: 'صحيح — شعر زغبي وبطء قلب تكيفات مجاعة كلاسيكية بفقدان الشهية.' },
      { en: 'Fever and rash suggest infection or inflammation, not chronic starvation itself.', ar: 'حمى وطفح يشيران عدوى أو التهاباً لا مجاعة مزمنة بذاتها أبداً.' },
      { en: 'Hearing loss is not a recognised physical sign of anorexia nervosa.', ar: 'فقدان السمع ليس علامة جسدية معروفة لفقدان الشهية العصبي سريرياً.' },
    ],
  },
  'q-L12-016-03': {
    vignette: { en: 'A patient with bulimia vomits daily and reports palpitations and weakness.', ar: 'مريضة شره مرضي تتقيأ يومياً وتفيد بخفقان وضعف عام بالجسم.' },
    optionRationales: [
      { en: 'Weight often stays near normal in bulimia and is not the danger.', ar: 'الوزن يبقى قرب الطبيعي بالشره وليس الخطر الرئيسي على الحياة.' },
      { en: 'Dental damage matters, but it does not suddenly stop the heart.', ar: 'ضرر الأسنان مهم لكنه لا يوقف القلب فجأة بشكل مهدد للحياة.' },
      { en: 'Correct — potassium loss from vomiting can trigger fatal cardiac arrhythmia suddenly.', ar: 'صحيح — فقدان البوتاسيوم بالتقيؤ قد يثير اضطراب نظم قلبي قاتل.' },
      { en: 'Constipation causes discomfort, not the most dangerous complication of purging behaviour.', ar: 'الإمساك يسبب انزعاجاً لا أخطر مضاعفة لسلوك التطهير المتكرر يومياً.' },
    ],
  },
  'q-L12-016-04': {
    vignette: { en: 'A dentist notices enamel erosion in a young woman of normal weight.', ar: 'طبيب أسنان يلاحظ تآكل مينا لدى شابة ذات وزن طبيعي ظاهرياً.' },
    optionRationales: [
      { en: 'Lanugo reflects starvation and low weight rather than repeated self-induced vomiting.', ar: 'الشعر الزغبي يعكس مجاعة ووزناً منخفضاً لا تقيؤاً مستحثاً متكرراً يومياً.' },
      { en: 'Cold intolerance follows low body fat and slowed metabolism in starvation.', ar: 'عدم تحمل البرد يتبع دهوناً منخفضة وأيضاً بطيئاً أثناء المجاعة المزمنة.' },
      { en: 'Amenorrhoea reflects energy deficiency, not the mechanical act of vomiting itself.', ar: 'انقطاع الطمث يعكس نقص طاقة لا فعل التقيؤ الميكانيكي بذاته أبداً.' },
      { en: 'Correct — acid erodes teeth and knuckles callus from inducing vomiting repeatedly.', ar: 'صحيح — الحمض يآكل الأسنان والمفاصل تتثفن من استحثاث التقيؤ متكرراً.' },
    ],
  },
  'q-L12-016-05': {
    vignette: { en: 'Feeding restarts after prolonged starvation and blood minerals suddenly plummet.', ar: 'التغذية تستأنف بعد مجاعة طويلة ومعادن الدم تنخفض فجأة بشكل خطير.' },
    optionRationales: [
      { en: 'Correct — insulin drives phosphate, potassium and magnesium into cells, depleting blood levels.', ar: 'صحيح — الإنسولين يدفع فوسفات وبوتاسيوم ومغنيسيوم للخلايا مستنزفاً مستويات الدم.' },
      { en: 'Water alone does not explain the intracellular mineral shifts of refeeding.', ar: 'الماء وحده لا يفسر تحولات المعادن داخل الخلايا بإعادة التغذية.' },
      { en: 'Protein alone is not the driver; carbohydrate-triggered insulin surge is central.', ar: 'البروتين وحده ليس المحرك فاندفاع إنسولين الكربوهيدرات محوري هنا سريرياً.' },
      { en: 'Inactivity does not cause acute electrolyte collapse when feeding resumes again.', ar: 'الخمول لا يسبب انهيار إلكتروليت حاداً عند استئناف التغذية مجدداً أبداً.' },
    ],
  },
  'q-L12-016-06': {
    vignette: { en: 'The dietitian flags one admission for cautious, closely monitored refeeding.', ar: 'أخصائية تغذية تنبه دخولاً واحداً لإعادة تغذية حذرة مراقبة عن قرب.' },
    optionRationales: [
      { en: 'Stable intake and normal weight mean mineral stores are not severely depleted.', ar: 'مدخول مستقر ووزن طبيعي يعني مخازن معادن غير مستنزفة بشدة أبداً.' },
      { en: 'Correct — very low weight with rapid loss means profound total-body depletion.', ar: 'صحيح — وزن منخفض جداً بفقدان سريع يعني استنزافاً عميقاً للجسم.' },
      { en: 'Mild obesity implies adequate reserves, so refeeding risk is low here.', ar: 'سمنة خفيفة تعني احتياطيات كافية فخطر إعادة التغذية منخفض هنا.' },
      { en: 'Recent recovery with restored intake lowers, rather than raises, refeeding risk.', ar: 'تعافٍ حديث بمدخول مستعاد يخفض خطر إعادة التغذية لا يرفعه أبداً.' },
    ],
  },
  'q-L12-016-07': {
    vignette: { en: 'Lunch ends and a patient with bulimia heads straight for the bathroom.', ar: 'ينتهي الغداء ومريضة شره مرضي تتجه مباشرة نحو الحمام بعد الأكل.' },
    optionRationales: [
      { en: 'Leaving her alone creates the exact opportunity purging needs after meals.', ar: 'تركها وحدها يخلق الفرصة الدقيقة التي يحتاجها التطهير بعد الوجبات.' },
      { en: 'Free bathroom access immediately after eating enables vomiting without any detection.', ar: 'دخول حمام حر فور الأكل يمكن التقيؤ دون أي اكتشاف مبكر.' },
      { en: 'Correct — supervised post-meal observation interrupts purging during its highest-risk window.', ar: 'صحيح — مراقبة مشرفة بعد وجبة تقطع التطهير بنافذته الأعلى خطراً.' },
      { en: 'Immediate weighing fuels obsession and does nothing to prevent purging behaviour.', ar: 'وزن فوري يغذي الهوس ولا يفعل شيئاً لمنع سلوك التطهير.' },
    ],
  },
  'q-L12-016-08': {
    vignette: { en: 'Patients compare meal plans and accuse staff of unfair different rules.', ar: 'مريضات يقارن خطط وجبات ويتهمن طاقماً بقواعد مختلفة غير عادلة بينهن.' },
    optionRationales: [
      { en: 'Weight-based different rules intensify competition and perceived injustice between patients greatly.', ar: 'قواعد مختلفة حسب وزن تكثف منافسة وظلماً مدركاً بين المريضات كثيراً.' },
      { en: 'No supervision abandons the structure that keeps meals safe and complete.', ar: 'غياب إشراف يهجر بنية تبقي وجبات آمنة وكاملة للمريضات جميعاً.' },
      { en: 'Uncontrolled outside food undermines prescribed plans and enables restriction or bingeing.', ar: 'طعام خارجي غير مضبوط يقوض خططاً موصوفة ويمكن تقييداً أو نهماً.' },
      { en: 'Correct — identical meal rules feel predictable and fair, reducing negotiation and anxiety.', ar: 'صحيح — قواعد وجبات متماثلة تبدو متوقعة وعادلة تقلل تفاوضاً وقلقاً.' },
    ],
  },
  'q-L12-016-09': {
    vignette: { en: 'Parents ask how they can help their adolescent daughter eat again.', ar: 'والدان يسألان كيف يساعدان ابنتهما المراهقة على الأكل مجدداً بأمان تام.' },
    optionRationales: [
      { en: 'Correct — family based therapy has the strongest evidence for adolescent anorexia.', ar: 'صحيح — علاج أسري لديه أقوى أدلة لفقدان شهية المراهقين سريرياً.' },
      { en: 'Antipsychotics alone do not restore weight or address family meal dynamics.', ar: 'مضادات ذهان وحدها لا تستعيد وزناً أو تعالج ديناميكيات وجبات أسرية.' },
      { en: 'Weight-loss surgery would be dangerous and is never treatment for anorexia.', ar: 'جراحة إنقاص وزن خطيرة وليست علاجاً لفقدان الشهية العصبي أبداً.' },
      { en: 'Antibiotics treat bacterial infection, not the psychopathology of anorexia nervosa itself.', ar: 'مضادات حيوية تعالج عدوى بكتيرية لا مرضية فقدان الشهية العصبي.' },
    ],
  },
  'q-L12-016-10': {
    vignette: { en: 'Blood results and a slow pulse alarm the nurse on morning rounds.', ar: 'نتائج دم ونبض بطيء ينبهان الممرضة أثناء جولة الصباح في الجناح.' },
    optionRationales: [
      { en: 'A larger meal risks refeeding shifts before cardiac danger is stabilised.', ar: 'وجبة أكبر تخاطر تحولات إعادة تغذية قبل استقرار خطر القلب الحاد.' },
      { en: 'Correct — cardiac monitoring, electrolyte correction and urgent medical review come first.', ar: 'صحيح — مراقبة قلب وتصحيح إلكتروليت ومراجعة طبية عاجلة تأتي أولاً.' },
      { en: 'Discharge would send a patient at arrhythmia risk home unmonitored tonight.', ar: 'الخروج يرسل مريضة بخطر اضطراب نظم للمنزل دون مراقبة الليلة.' },
      { en: 'Exercise stresses an already bradycardic, electrolyte-depleted heart and burns needed energy.', ar: 'تمرين يجهد قلباً بطيئاً مستنزف إلكتروليت ويحرق طاقة لازمة للتعافي.' },
    ],
  },
  'q-L12-016-11': {
    vignette: { en: 'On day three of refeeding a patient becomes confused with swollen ankles.', ar: 'في يوم ثالث إعادة تغذية تصبح مريضة مشوشة بكاحلين متورمين واضحين.' },
    optionRationales: [
      { en: 'Increasing feed accelerates the mineral shifts causing refeeding syndrome complications further.', ar: 'زيادة تغذية تسرع تحولات معادن مسببة مضاعفات متلازمة إعادة تغذية أكثر.' },
      { en: 'Extra fluid worsens oedema and cardiac strain in refeeding syndrome here.', ar: 'سوائل إضافية تفاقم وذمة وإجهاد قلب بمتلازمة إعادة التغذية هنا.' },
      { en: 'Correct — slow or stop feeding, check electrolytes urgently and escalate medically.', ar: 'صحيح — أبطئ أو أوقف تغذية وافحص إلكتروليت عاجلاً وصعد طبياً.' },
      { en: 'Reassurance alone misses a potentially fatal metabolic emergency developing right now.', ar: 'طمأنة وحدها تفوت طارئة أيضية قد تكون قاتلة تتطور الآن فوراً.' },
    ],
  },
  'q-L12-016-12': {
    vignette: { en: 'Wrappers in a bag contradict a patient claim of eating nothing today.', ar: 'أغلفة في حقيبة تناقض ادعاء مريضة أنها لم تأكل شيئاً اليوم.' },
    optionRationales: [
      { en: 'Accusations of lying destroy trust and increase secrecy around eating behaviour.', ar: 'اتهامات كذب تدمر ثقة وتزيد سرية حول سلوك الأكل اليومي للمريضة.' },
      { en: 'Ignoring evidence misses bingeing that the treatment plan must address safely.', ar: 'تجاهل دليل يفوت نهماً يجب خطة علاج معالجته بأمان تام.' },
      { en: 'Stopping treatment punishes a symptom of the disorder being treated here.', ar: 'إيقاف علاج يعاقب عرضاً من اضطراب يعالج هنا في الوحدة.' },
      { en: 'Correct — document objectively without accusing, preserving trust while maintaining observation.', ar: 'صحيح — وثق موضوعياً دون اتهام محافظاً ثقة مع استمرار مراقبة سريرية.' },
    ],
  },
  // quiz-NV-L12-017 — Personality Disorders: Understanding and Therapeutic Boundaries
  'q-L12-017-01': {
    vignette: { en: 'A student groups personality disorders by their predominant interpersonal style patterns.', ar: 'طالبة تجمع اضطرابات شخصية حسب أنماط أسلوبها البينشخصي السائد سريرياً عادة.' },
    optionRationales: [
      { en: 'Odd and withdrawn describes cluster A, not the dramatic cluster B group.', ar: 'غريب ومنسحب يصف مجموعة أولى لا مجموعة درامية ثانية أبداً هنا.' },
      { en: 'Correct — cluster B is the dramatic, emotional and erratic personality group.', ar: 'صحيح — مجموعة ثانية هي مجموعة شخصية درامية عاطفية متقلبة السلوك.' },
      { en: 'Anxious and fearful describes cluster C, the avoidant and dependent group.', ar: 'قلق وخائف يصف مجموعة ثالثة تجنبية واعتمادية في التصنيف السريري.' },
      { en: 'Psychosis is not the defining feature of any personality disorder cluster.', ar: 'الذهان ليس سمة معرفة لأي مجموعة اضطراب شخصية في التصنيف.' },
    ],
  },
  'q-L12-017-02': {
    vignette: { en: 'A man avoids promotion fearing criticism despite wanting the role badly.', ar: 'رجل يتجنب ترقية خوف نقد رغم رغبته الشديدة في الدور الجديد.' },
    optionRationales: [
      { en: 'Paranoid pattern belongs to the odd, suspicious cluster A group instead.', ar: 'نمط ارتيابي ينتمي مجموعة غريبة شكاكة أولى بدلاً من ذلك هنا.' },
      { en: 'Antisocial pattern sits in dramatic cluster B, not anxious cluster C.', ar: 'نمط معادٍ مجتمع بمجموعة درامية ثانية لا قلقة ثالثة أبداً سريرياً.' },
      { en: 'Correct — avoidant pattern belongs to anxious, fearful cluster C personality disorders.', ar: 'صحيح — نمط تجنبي ينتمي اضطرابات شخصية مجموعة ثالثة قلقة خائفة.' },
      { en: 'Schizotypal pattern is cluster A, marked by odd beliefs and behaviour.', ar: 'نمط فصامي النوع مجموعة أولى بمعتقدات وسلوك غريب مميز سريرياً.' },
    ],
  },
  'q-L12-017-03': {
    vignette: { en: 'A nurse explains a diagnosis to a patient who feels labelled worthless.', ar: 'ممرضة تشرح تشخيصاً لمريضة تشعر أنها موسومة بلا قيمة إنسانية أبداً.' },
    optionRationales: [
      { en: 'Patterns persist across years and situations, unlike a passing temporary mood.', ar: 'أنماط تستمر عبر سنوات ومواقف بخلاف مزاج مؤقت عابر سريعاً عادة.' },
      { en: 'Framing it as choice blames the patient and ignores developmental origins.', ar: 'تأطيره اختياراً يلوم مريضة ويتجاهل أصولاً نمائية مبكرة للاضطراب النفسي.' },
      { en: 'Intellectual disability is a separate neurodevelopmental condition with different assessment pathways.', ar: 'إعاقة ذهنية حالة نمائية عصبية منفصلة بمسارات تقييم مختلفة تماماً سريرياً.' },
      { en: 'Correct — it describes an enduring inflexible pattern, never the whole person.', ar: 'صحيح — يصف نمطاً دائماً جامداً لا الشخص الكامل أبداً إطلاقاً.' },
    ],
  },
  'q-L12-017-04': {
    vignette: { en: 'A woman with borderline pattern repeatedly self-harms when relationships feel threatened.', ar: 'امرأة بنمط حدي تؤذي نفسها متكرراً عندما تشعر علاقاتها مهددة بالانهيار.' },
    optionRationales: [
      { en: 'Correct — dialectical behaviour therapy builds emotion regulation and distress tolerance skills.', ar: 'صحيح — علاج جدلي سلوكي يبني تنظيم انفعال وتحمل ضيق نفسي.' },
      { en: 'Antibiotics treat bacterial infection and cannot teach emotion regulation skills needed.', ar: 'مضادات حيوية تعالج عدوى بكتيرية ولا تعلم مهارات تنظيم انفعال.' },
      { en: 'ECT treats severe mood or psychotic illness, not borderline pattern itself.', ar: 'علاج كهربائي يعالج مزاجاً شديداً أو ذهاناً لا نمطاً حدياً بذاته.' },
      { en: 'Bed rest provides no skills and may worsen rumination and isolation.', ar: 'راحة سرير لا توفر مهارات وقد تفاقم اجتراراً وعزلة اجتماعية للمريضة.' },
    ],
  },
  'q-L12-017-05': {
    vignette: { en: 'After an argument a patient cuts herself and says tension dropped.', ar: 'بعد جدال تقطع مريضة نفسها وتقول إن التوتر انخفض بعدها مباشرة.' },
    optionRationales: [
      { en: 'That dismissive label misses the internal emotion-regulation function patients describe themselves.', ar: 'هذا الوصف الرافض يفوت وظيفة تنظيم انفعال داخلية تصفها مريضات أنفسهن.' },
      { en: 'Correct — self-harm often regulates unbearable emotion and reduces internal tension.', ar: 'صحيح — إيذاء ذات غالباً ينظم انفعالاً لا يحتمل ويقلل توتراً داخلياً.' },
      { en: 'Infection is a possible complication, never the intended function of self-harm.', ar: 'عدوى مضاعفة محتملة لا وظيفة مقصودة لإيذاء الذات أبداً إطلاقاً هنا.' },
      { en: 'Legal testing does not explain the immediate relief patients report afterwards.', ar: 'اختبار قانون لا يفسر ارتياحاً فورياً تفيد به مريضات بعده مباشرة.' },
    ],
  },
  'q-L12-017-06': {
    vignette: { en: 'Different nurses give one patient different answers about phone call times.', ar: 'ممرضات مختلفات يعطين مريضة إجابات مختلفة عن أوقات مكالمات هاتفية مسموحة.' },
    optionRationales: [
      { en: 'Private deals create inconsistency and set staff against each other eventually.', ar: 'صفقات خاصة تخلق عدم اتساق وتضع طاقماً ضد بعضه أخيراً حتماً.' },
      { en: 'Favourite-patient extras breach fairness and intensify splitting within the team.', ar: 'إضافات مريضة مفضلة تخرق عدالة وتكثف انقساماً داخل فريق الرعاية.' },
      { en: 'Correct — written team-agreed boundaries applied to everyone keep care consistent.', ar: 'صحيح — حدود مكتوبة متفق فريقاً تطبق الجميع تبقي رعاية متسقة.' },
      { en: 'Secrets from the team prevent shared planning and safe consistent responses.', ar: 'أسرار عن فريق تمنع تخطيطاً مشتركاً واستجابات آمنة متسقة للمريضة دائماً.' },
    ],
  },
  'q-L12-017-07': {
    vignette: { en: 'A patient tells each shift that the other shift promised exceptions.', ar: 'مريضة تخبر كل وردية أن الوردية الأخرى وعدت باستثناءات خاصة لها.' },
    optionRationales: [
      { en: 'Longer private conversations deepen special relationships that fuel splitting between staff.', ar: 'محادثات خاصة أطول تعمق علاقات خاصة تغذي انقساماً بين طاقم الرعاية.' },
      { en: 'Different rules per shift are exactly what splitting exploits most successfully.', ar: 'قواعد مختلفة لكل وردية ما يستغله الانقسام بنجاح أكبر عادة سريرياً.' },
      { en: 'Avoiding handover hides inconsistencies until they erupt as team conflict later.', ar: 'تجنب تسليم يخفي عدم اتساق حتى ينفجر صراع فريق لاحقاً حتماً.' },
      { en: 'Correct — consistent communication and shared plans keep the whole team aligned.', ar: 'صحيح — تواصل متسق وخطط مشتركة تبقي فريقاً كاملاً متوافقاً دائماً معاً.' },
    ],
  },
  'q-L12-017-08': {
    vignette: { en: 'A nurse notices strong anger rising toward a demanding patient today.', ar: 'ممرضة تلاحظ غضباً قوياً يتصاعد نحو مريضة مطالبة اليوم في الجناح.' },
    optionRationales: [
      { en: 'Correct — supervision processes countertransference while care stays professional and safe.', ar: 'صحيح — إشراف يعالج تحويلاً مضاداً بينما رعاية تبقى مهنية وآمنة.' },
      { en: 'Angry confrontation damages alliance and may escalate the patient further dangerously.', ar: 'مواجهة غاضبة تضر تحالفاً وقد تصعد مريضة أكثر بشكل خطير.' },
      { en: 'Withdrawing care punishes the patient for feelings belonging to staff reflection.', ar: 'سحب رعاية يعاقب مريضة على مشاعر تنتمي تأمل طاقم مهني.' },
      { en: 'Telling other patients breaches confidentiality and professional boundaries completely and unethically.', ar: 'إخبار مريضات أخريات يخرق سرية وحدوداً مهنية تماماً بلا أخلاقية مهنية.' },
    ],
  },
  'q-L12-017-09': {
    vignette: { en: 'A man with avoidant pattern declines every group activity fearing ridicule.', ar: 'رجل بنمط تجنبي يرفض كل نشاط جماعي خوف سخرية الآخرين منه.' },
    optionRationales: [
      { en: 'Forced confrontation floods anxiety and confirms his fear of humiliation publicly.', ar: 'مواجهة قسرية تغمر قلقاً وتؤكد خوفه إهانة علنية أمام الآخرين جميعاً.' },
      { en: 'Correct — gradual structured exposure builds confidence while encouraging his own decisions.', ar: 'صحيح — تعرض تدريجي منظم يبني ثقة مشجعاً قراراته الخاصة المستقلة.' },
      { en: 'Taking over choices reinforces helplessness and prevents confidence ever developing independently.', ar: 'تولي خيارات يعزز عجزاً ويمنع ثقة تتطور مستقلاً أبداً لدى المريض.' },
      { en: 'Ignoring him confirms expectations of rejection and deepens social avoidance further.', ar: 'تجاهله يؤكد توقعات رفض ويعمق تجنباً اجتماعياً أكثر لدى المريض دائماً.' },
    ],
  },
  'q-L12-017-10': {
    vignette: { en: 'After a family visit a patient with borderline pattern cuts his arm.', ar: 'بعد زيارة أسرية مريض بنمط حدي يقطع ذراعه في الجناح.' },
    optionRationales: [
      { en: 'Punishment increases shame and crisis behaviour rather than reducing future self-harm.', ar: 'عقاب يزيد خجلاً وسلوك أزمة لا يقلل إيذاء ذات مستقبلياً أبداً.' },
      { en: 'Discharge in crisis abandons risk assessment and agreed safety planning completely.', ar: 'خروج بأزمة يهجر تقييم خطر وتخطيط سلامة متفقاً عليه تماماً.' },
      { en: 'Correct — treat the injury, assess suicide risk and follow the agreed plan.', ar: 'صحيح — عالج إصابة وقيم خطر انتحار واتبع خطة متفقاً عليها.' },
      { en: 'Dismissing it as attention seeking misses real risk and escalates distress.', ar: 'رفضه طلب انتباه يفوت خطراً حقيقياً ويصعد ضيقاً نفسياً لدى المريض.' },
    ],
  },
  'q-L12-017-11': {
    vignette: { en: 'A patient whispers an overdose plan and begs the nurse keep secret.', ar: 'مريضة تهمس خطة جرعة زائدة وتتوسل ممرضة حفظ سرها تماماً عن الفريق.' },
    optionRationales: [
      { en: 'Keeping that secret could allow a preventable death to happen tonight.', ar: 'حفظ ذلك السر قد يسمح وفاة يمكن منعها تحدث الليلة فعلاً.' },
      { en: 'Laughing dismisses lethal risk and destroys trust in staff help entirely.', ar: 'ضحك يرفض خطراً قاتلاً ويدمر ثقة بمساعدة طاقم تماماً لدى المريضة.' },
      { en: 'Monitoring alone without team knowledge leaves gaps other shifts cannot cover.', ar: 'مراقبة وحدها دون علم فريق تترك فجوات لا تغطيها ورديات أخرى.' },
      { en: 'Correct — explain safety information must be shared and escalate immediately now.', ar: 'صحيح — اشرح معلومات سلامة يجب مشاركتها وصعد فوراً الآن للفريق.' },
    ],
  },
  'q-L12-017-12': {
    vignette: { en: 'Frequent crises bring a woman with borderline pattern to emergency repeatedly.', ar: 'أزمات متكررة تجلب امرأة بنمط حدي لطوارئ مراراً دون استقرار طويل.' },
    optionRationales: [
      { en: 'Correct — distress tolerance skills plus a written crisis plan build stability.', ar: 'صحيح — مهارات تحمل ضيق وخطة أزمة مكتوبة تبني استقراراً نفسياً.' },
      { en: 'Changing therapists repeatedly prevents trust and skills work from ever consolidating.', ar: 'تغيير معالجين متكرراً يمنع ثقة وعمل مهارات يترسخان أبداً لدى المريضة.' },
      { en: 'Long admissions foster dependence and skills rarely transfer home afterwards successfully.', ar: 'دخول طويل يعزز اعتماداً ومهارات نادراً تنتقل منزلاً بعده بنجاح عادة.' },
      { en: 'No follow-up abandons progress and leaves crises unmanaged between emergency visits.', ar: 'غياب متابعة يهجر تقدماً ويترك أزمات غير مدبرة بين زيارات طوارئ.' },
    ],
  },
  // quiz-NV-L12-018 — Dementia: Assessment and Nursing Care
  'q-L12-018-01': {
    vignette: { en: 'An older woman gradually forgets recent events over several years slowly.', ar: 'امرأة مسنة تنسى تدريجياً أحداثاً حديثة عبر سنوات عدة ببطء واضح.' },
    optionRationales: [
      { en: 'Vitamin deficiency causes a minority of cases and is potentially reversible.', ar: 'نقص فيتامين يسبب أقلية حالات وقابل للعكس محتملاً بالعلاج المبكر المناسب.' },
      { en: 'Head injury contributes sometimes but is not the commonest dementia cause.', ar: 'إصابة رأس تساهم أحياناً لكنها ليست سبب خرف أشيع سريرياً أبداً.' },
      { en: 'Correct — Alzheimer disease accounts for the majority of dementia cases worldwide.', ar: 'صحيح — مرض ألزهايمر يشكل غالبية حالات خرف حول العالم كله.' },
      { en: 'Depression mimics dementia sometimes but does not cause most true cases.', ar: 'اكتئاب يحاكي خرفاً أحياناً لكنه لا يسبب معظم حالات حقيقية.' },
    ],
  },
  'q-L12-018-02': {
    vignette: { en: 'After each small stroke a man function drops another noticeable step.', ar: 'بعد كل جلطة صغيرة تنخفض وظيفة رجل خطوة ملحوظة أخرى إضافية.' },
    optionRationales: [
      { en: 'Vascular brain damage is permanent, though further strokes can be prevented.', ar: 'ضرر دماغ وعائي دائم رغم إمكان منع جلطات أخرى مستقبلاً طبياً.' },
      { en: 'It follows cerebrovascular disease of later life, not childhood onset typically.', ar: 'يتبع مرضاً وعائياً دماغياً بعمر متأخر لا بداية طفولة عادة سريرياً.' },
      { en: 'Memory and executive function both suffer depending on infarct locations involved.', ar: 'ذاكرة ووظيفة تنفيذية تعانيان حسب مواقع احتشاء مصابة في الدماغ.' },
      { en: 'Correct — stepwise decline after strokes is the hallmark of vascular dementia.', ar: 'صحيح — تدهور متدرج بعد جلطات سمة خرف وعائي مميزة سريرياً.' },
    ],
  },
  'q-L12-018-03': {
    vignette: { en: 'A man sees children in his room and alertness fluctuates daily.', ar: 'رجل يرى أطفالاً بغرفته ويقظته تتقلب يومياً بشكل ملحوظ للأسرة.' },
    optionRationales: [
      { en: 'Correct — fluctuating attention with visual hallucinations typifies Lewy body dementia.', ar: 'صحيح — انتباه متقلب بهلوسات بصرية يميز خرف أجسام ليوي سريرياً.' },
      { en: 'It is progressive and incurable, so sudden recovery never occurs spontaneously.', ar: 'هو متقدم غير قابل شفاء فتعافٍ مفاجئ لا يحدث تلقائياً.' },
      { en: 'Language loss alone suggests primary progressive aphasia, a different dementia syndrome.', ar: 'فقدان لغة وحده يشير حبسة تقدمية أولية متلازمة خرف مختلفة.' },
      { en: 'Fever points to infection or delirium rather than Lewy body disease.', ar: 'حمى تشير عدوى أو هذياناً لا مرض أجسام ليوي بذاته.' },
    ],
  },
  'q-L12-018-04': {
    vignette: { en: 'Blood tests are sent before labelling an older patient memory loss dementia.', ar: 'فحوص دم ترسل قبل تسمية فقدان ذاكرة مسن خرفاً نهائياً سريرياً.' },
    optionRationales: [
      { en: 'Alzheimer disease is neurodegenerative and not reversible with vitamin replacement therapy.', ar: 'مرض ألزهايمر تنكسي عصبي غير قابل عكس بعلاج تعويض فيتامين.' },
      { en: 'Correct — vitamin B12 deficiency can mimic dementia and is treatable.', ar: 'صحيح — نقص فيتامين ب اثني عشر يحاكي خرفاً وقابل علاج.' },
      { en: 'Lewy body dementia progresses despite treatment and cannot be reversed currently.', ar: 'خرف أجسام ليوي يتقدم رغم علاج ولا يمكن عكسه حالياً.' },
      { en: 'Frontotemporal dementia is degenerative with no reversible metabolic correction available today.', ar: 'خرف جبهي صدغي تنكسي دون تصحيح أيضي قابل عكس متاح.' },
    ],
  },
  'q-L12-018-05': {
    vignette: { en: 'A woman with dementia paces corridors pulling at her clothing restlessly.', ar: 'امرأة بخرف تخطو ممرات تشد ملابسها بقلق دون توقف واضح.' },
    optionRationales: [
      { en: 'Labelling misbehaviour misses the unmet need driving the behaviour itself entirely.', ar: 'تسمية سوء سلوك تفوت حاجة غير ملباة تدفع سلوكاً بذاته.' },
      { en: 'Restraint increases distress and injury without addressing why she walks.', ar: 'تقييد يزيد ضيقاً وإصابة دون معالجة سبب مشيها المستمر أصلاً.' },
      { en: 'Correct — wandering often signals pain, hunger, thirst or toilet need.', ar: 'صحيح — تجوال غالباً يشير ألماً أو جوعاً أو عطشاً أو مرحاضاً.' },
      { en: 'Attention seeking is a dismissive assumption that delays finding real causes.', ar: 'طلب انتباه افتراض رافض يؤخر إيجاد أسباب حقيقية للسلوك المضطرب.' },
    ],
  },
  'q-L12-018-06': {
    vignette: { en: 'A nurse helps a man with dementia wash and dress himself.', ar: 'ممرضة تساعد رجلاً بخرف يغتسل ويرتدي ملابسه بنفسه صباحاً بهدوء.' },
    optionRationales: [
      { en: 'Rapid multi-part instructions overload impaired processing and increase confusion and distress.', ar: 'تعليمات سريعة متعددة أجزاء تثقل معالجة ضعيفة وتزيد تشوشاً وضيقاً.' },
      { en: 'Arguing facts distresses without improving memory or cooperation with care tasks.', ar: 'جدال حقائق يضيق دون تحسين ذاكرة أو تعاون مهام رعاية.' },
      { en: 'Speaking only to family excludes the person from their own care.', ar: 'كلام لأسرة فقط يستبعد شخصاً من رعايته الخاصة به تماماً.' },
      { en: 'Correct — short sentences, one instruction at a time, reduce cognitive load.', ar: 'صحيح — جمل قصيرة تعليمة واحدة كل مرة تقلل حملاً معرفياً.' },
    ],
  },
  'q-L12-018-07': {
    vignette: { en: 'Hallucinations frighten a man with Lewy body dementia on the ward.', ar: 'هلوسات تخيف رجلاً بخرف أجسام ليوي في جناح المستشفى الليلة.' },
    optionRationales: [
      { en: 'Correct — severe neuroleptic sensitivity can cause rigidity, collapse and death.', ar: 'صحيح — حساسية شديدة مضادات ذهان قد تسبب تصلباً وانهياراً ووفاة.' },
      { en: 'They are last resort here because sensitivity reactions can be fatal.', ar: 'هي ملاذ أخير هنا لأن تفاعلات حساسية قد تكون قاتلة.' },
      { en: 'Harmless is false; even small exposure has caused dangerous reactions previously.', ar: 'غير ضارة خطأ فتعرض صغير سبب تفاعلات خطيرة سابقاً لدى مرضى.' },
      { en: 'Antipsychotics do not improve memory in any dementia subtype at all.', ar: 'مضادات ذهان لا تحسن ذاكرة بأي نوع خرف إطلاقاً سريرياً.' },
    ],
  },
  'q-L12-018-08': {
    vignette: { en: 'A newly diagnosed woman still discusses future wishes clearly with family.', ar: 'امرأة مشخصة حديثاً ما زالت تناقش رغبات مستقبلية بوضوح مع أسرتها.' },
    optionRationales: [
      { en: 'Final days may be too late because capacity is usually lost.', ar: 'أيام أخيرة قد تتأخر جداً لأن أهلية تفقد عادة قبلها.' },
      { en: 'Correct — discuss early while she can express and record her wishes.', ar: 'صحيح — ناقش مبكراً بينما تستطيع تعبيراً وتسجيل رغباتها الخاصة بوضوح.' },
      { en: 'Never discussing wishes forces guesswork and conflict during later crises unnecessarily.', ar: 'عدم مناقشة رغبات أبداً يفرض تخميناً وصراعاً أزمات لاحقة دون داعٍ.' },
      { en: 'Carer views matter, but the person own wishes come first legally.', ar: 'آراء مقدم رعاية تهم لكن رغبات شخص نفسه أولاً قانونياً وأخلاقياً.' },
    ],
  },
  'q-L12-018-09': {
    vignette: { en: 'A bedbound woman with advanced dementia no longer recognises her family.', ar: 'امرأة طريحة فراش بخرف متقدم لم تعد تعرف أسرتها أبداً الآن.' },
    optionRationales: [
      { en: 'Intensive rehabilitation exceeds her capacity and can cause distress without benefit.', ar: 'تأهيل مكثف يتجاوز قدرتها وقد يسبب ضيقاً دون فائدة حقيقية.' },
      { en: 'Repeated orientation testing humiliates and does not improve advanced dementia outcomes.', ar: 'اختبار توجيه متكرر يهين ولا يحسن نتائج خرف متقدم سريرياً أبداً.' },
      { en: 'Correct — comfort, mouth care, pain relief and dignity lead advanced care.', ar: 'صحيح — راحة وعناية فم وتسكين ألم وكرامة تقود رعاية متقدمة.' },
      { en: 'Frequent moves disorient and distress people with advanced dementia very greatly.', ar: 'نقل متكرر يشوش ويضيق أشخاصاً بخرف متقدم بشكل كبير جداً عادة.' },
    ],
  },
  'q-L12-018-10': {
    vignette: { en: 'Overnight a woman with dementia becomes agitated and stops recognising staff.', ar: 'ليلاً تصبح امرأة بخرف هائجة وتتوقف معرفة طاقم الجناح المعتاد.' },
    optionRationales: [
      { en: 'Dementia progresses over months, not dramatically within a single day suddenly.', ar: 'خرف يتقدم عبر أشهر لا درامياً خلال يوم واحد فجأة أبداً.' },
      { en: 'Sedation masks the cause and worsens delirium outcomes in older people.', ar: 'تخدير يخفي سبباً ويفاقم نتائج هذيان لدى مسنين بشكل خطير.' },
      { en: 'Orientation alone cannot treat infection, pain or retention driving acute confusion.', ar: 'توجيه وحده لا يعالج عدوى أو ألماً أو احتباساً يدفع تشوشاً.' },
      { en: 'Correct — acute change means delirium: search infection, pain, constipation, drugs, dehydration.', ar: 'صحيح — تغير حاد يعني هذياناً ابحث عدوى ألم إمساك أدوية جفافاً.' },
    ],
  },
  'q-L12-018-11': {
    vignette: { en: 'A daughter caring for her mother cries she cannot continue anymore.', ar: 'ابنة ترعى أمها تبكي أنها لا تستطيع الاستمرار أكثر من ذلك.' },
    optionRationales: [
      { en: 'Correct — explore respite, support services and assess her own health too.', ar: 'صحيح — استكشف راحة مؤقتة وخدمات دعم وقيم صحتها الخاصة أيضاً.' },
      { en: 'Trying harder ignores exhaustion that risks carer breakdown and unsafe care.', ar: 'محاولة أصعب تتجاهل إرهاقاً يخاطر انهيار مقدم رعاية ورعاية غير آمنة.' },
      { en: 'Ignoring carer collapse guarantees crisis admission for both people eventually soon.', ar: 'تجاهل انهيار مقدم رعاية يضمن دخول أزمة للشخصين أخيراً قريباً حتماً.' },
      { en: 'Admission without discussion removes choice and may distress mother and daughter.', ar: 'دخول دون مناقشة يزيل خياراً وقد يضيق أماً وابنة معاً.' },
    ],
  },
  'q-L12-018-12': {
    vignette: { en: 'A woman with dementia repeatedly asks when her late husband returns.', ar: 'امرأة بخرف تسأل متكرراً متى يعود زوجها المتوفى إلى المنزل.' },
    optionRationales: [
      { en: 'Blunt correction re-traumatises her with fresh grief at every single repetition.', ar: 'تصحيح فظ يعيد صدمتها بحزن جديد عند كل تكرار واحد للسؤال.' },
      { en: 'Correct — acknowledge feeling and redirect gently without bluntly correcting facts.', ar: 'صحيح — اعترف شعوراً ووجه بلطف دون تصحيح فظ للحقائق المؤلمة.' },
      { en: 'Ignoring her leaves anxiety unanswered and questions usually escalate further afterwards.', ar: 'تجاهلها يترك قلقاً دون إجابة وأسئلة تتصاعد أكثر بعدها عادة.' },
      { en: 'Impersonating her husband is deceptive and can frighten or confuse her.', ar: 'انتحال زوجها خادع وقد يخيفها أو يشوشها بشكل مؤذٍ نفسياً.' },
    ],
  },
  // quiz-NV-L12-019 — Delirium: Recognition, Causes and Management
  'q-L12-019-01': {
    vignette: { en: 'After surgery a man cannot sustain attention and awareness fluctuates hourly.', ar: 'بعد جراحة رجل لا يستطيع إدامة انتباه ووعيه يتقلب كل ساعة.' },
    optionRationales: [
      { en: 'Chronic progressive decline describes dementia, which develops over months and years.', ar: 'تدهور مزمن متقدم يصف خرفاً يتطور عبر أشهر وسنوات طويلة.' },
      { en: 'Personality traits are enduring patterns, not acute fluctuating brain failure states.', ar: 'سمات شخصية أنماط دائمة لا حالات فشل دماغ حاد متقلب.' },
      { en: 'Sleep disturbance accompanies delirium but does not define the syndrome itself.', ar: 'اضطراب نوم يرافق هذياناً لكنه لا يعرف متلازمة بذاتها أبداً.' },
      { en: 'Correct — acute fluctuating attention and awareness disturbance defines delirium clinically.', ar: 'صحيح — اضطراب انتباه ووعي حاد متقلب يعرف هذياناً سريرياً بدقة.' },
    ],
  },
  'q-L12-019-02': {
    vignette: { en: 'A quiet postoperative patient sleeps constantly and barely answers questions today.', ar: 'مريض هادئ بعد جراحة ينام باستمرار وبالكاد يجيب أسئلة اليوم.' },
    optionRationales: [
      { en: 'Correct — hypoactive delirium shows quiet withdrawal, sleepiness and reduced responsiveness.', ar: 'صحيح — هذيان خامل يظهر انسحاباً هادئاً ونعاساً واستجابة منخفضة واضحة.' },
      { en: 'Violent aggression describes hyperactive delirium, the opposite motor subtype presentation clinically.', ar: 'عدوان عنيف يصف هذياناً مفرط نشاط نوعاً حركياً معاكساً سريرياً تماماً.' },
      { en: 'Euphoria suggests mania or intoxication rather than hypoactive delirium in hospital.', ar: 'نشوة تشير هوساً أو تسمماً لا هذياناً خاملاً في المستشفى.' },
      { en: 'Hallucinations may occur, but quiet withdrawal is the defining missed picture.', ar: 'هلوسات قد تحدث لكن انسحاباً هادئاً صورة معرفة فائتة عادة.' },
    ],
  },
  'q-L12-019-03': {
    vignette: { en: 'An older woman becomes confused with fever, thirst and burning urination.', ar: 'امرأة مسنة تصبح مشوشة بحمى وعطش وحرقة تبول مؤلمة واضحة اليوم.' },
    optionRationales: [
      { en: 'A haircut has no physiological mechanism to cause acute brain failure.', ar: 'قصة شعر بلا آلية فسيولوجية تسبب فشل دماغ حاداً أبداً.' },
      { en: 'Correct — urinary infection and dehydration commonly precipitate delirium in older people.', ar: 'صحيح — عدوى بولية وجفاف يثيران هذياناً شائعاً لدى مسنين عادة.' },
      { en: 'Reading is cognitively protective activity, not a delirium precipitant in hospital.', ar: 'قراءة نشاط معرفي واقٍ لا مثير هذيان في المستشفى أبداً.' },
      { en: 'Sunny weather does not cause delirium without heat illness or dehydration.', ar: 'طقس مشمس لا يسبب هذياناً دون مرض حرارة أو جفاف شديد.' },
    ],
  },
  'q-L12-019-04': {
    vignette: { en: 'Two confused patients differ: one changed yesterday, one declined over years.', ar: 'مريضان مشوشان يختلفان واحد تغير أمس وآخر تدهور عبر سنوات.' },
    optionRationales: [
      { en: 'Gradual decline over years is dementia course, not delirium distinguishing feature.', ar: 'تدهور تدريجي عبر سنوات مسار خرف لا سمة تمييز هذيان.' },
      { en: 'Stable memory loss fits dementia rather than fluctuating acute delirium episodes.', ar: 'فقدان ذاكرة مستقر يناسب خرفاً لا نوبات هذيان حاد متقلبة.' },
      { en: 'Correct — acute onset with fluctuation separates delirium from chronic dementia clearly.', ar: 'صحيح — بداية حادة بتقلب تفصل هذياناً عن خرف مزمن بوضوح.' },
      { en: 'Attention disturbance is central to delirium, so unchanged attention argues against.', ar: 'اضطراب انتباه محوري هذيان فانتباه ثابت يحاجج ضده سريرياً بقوة عادة.' },
    ],
  },
  'q-L12-019-05': {
    vignette: { en: 'A delirious patient pulls lines while fever and retention go unchecked.', ar: 'مريض هذيان يشد خطوطاً بينما حمى واحتباس دون فحص أو علاج.' },
    optionRationales: [
      { en: 'Sedation masks symptoms, prolongs delirium and delays treating the real cause.', ar: 'تخدير يخفي أعراضاً ويطيل هذياناً ويؤخر علاج سبب حقيقي أساسي.' },
      { en: 'Restraints increase fear, injury and delirium duration without treating underlying causes.', ar: 'قيود تزيد خوفاً وإصابة ومدة هذيان دون علاج أسباب كامنة.' },
      { en: 'Transfer delays medical treatment of a physical cause needing urgent correction.', ar: 'نقل يؤخر علاجاً طبياً سبب جسدي يحتاج تصحيحاً عاجلاً فورياً بالمستشفى.' },
      { en: 'Correct — finding and treating the underlying cause is the actual treatment.', ar: 'صحيح — إيجاد وعلاج سبب كامن هو العلاج الفعلي الحقيقي للهذيان.' },
    ],
  },
  'q-L12-019-06': {
    vignette: { en: 'A prevention bundle is introduced on an older people surgical ward.', ar: 'حزمة وقاية تقدم في جناح جراحة مسنين بالمستشفى هذا الأسبوع الجديد.' },
    optionRationales: [
      { en: 'Correct — glasses, hearing aids and protected sleep preserve orientation and cognition.', ar: 'صحيح — نظارات وسماعات ونوم محمي تحفظ توجيهاً وإدراكاً لدى مسنين.' },
      { en: 'Ward noise fragments sleep and worsens disorientation in vulnerable older brains.', ar: 'ضوضاء جناح تجزئ نوماً وتفاقم تشوشاً بأدمغة مسنين ضعيفة حساسة.' },
      { en: 'Fluid restriction causes dehydration, a common delirium precipitant in older patients.', ar: 'تقييد سوائل يسبب جفافاً مثير هذيان شائعاً لدى مرضى مسنين.' },
      { en: 'Universal bed rest deconditions, constipates and increases delirium risk substantially overall.', ar: 'راحة سرير شاملة تضعف وتسبب إمساكاً وتزيد خطر هذيان كثيراً.' },
    ],
  },
  'q-L12-019-07': {
    vignette: { en: 'Staff consider tying a delirious man who keeps climbing from bed.', ar: 'طاقم يفكر ربط رجل هذيان يواصل تسلق سريره ليلاً بالمستشفى.' },
    optionRationales: [
      { en: 'Restraint usually escalates panic and struggling rather than calming delirious patients.', ar: 'تقييد عادة يصعد ذعراً وكفاحاً لا يهدئ مرضى هذيان أبداً.' },
      { en: 'Correct — restraints increase fear, injury and stay; avoid as first step.', ar: 'صحيح — قيود تزيد خوفاً وإصابة وإقامة تجنبها خطوة أولى دائماً.' },
      { en: 'Falls still occur with restraints, often with worse injuries when struggling.', ar: 'سقوط يحدث قيوداً غالباً بإصابات أسوأ عند كفاح مريض مقيد.' },
      { en: 'Most delirium is managed with cause treatment, orientation and supervision instead.', ar: 'معظم هذيان يدبر علاج سبب وتوجيهاً وإشرافاً بدلاً من قيود.' },
    ],
  },
  'q-L12-019-08': {
    vignette: { en: 'A terrified delirious patient endangers himself despite de-escalation and cause treatment.', ar: 'مريض هذيان مرعوب يعرض نفسه خطراً رغم تهدئة وعلاج سبب.' },
    optionRationales: [
      { en: 'Routine use exposes everyone to stroke, sedation and mortality risks unnecessarily.', ar: 'استخدام روتيني يعرض الجميع جلطة وتخديراً ووفيات دون داعٍ طبي.' },
      { en: 'Long-term continuation after delirium resolves adds harm without ongoing indication usually.', ar: 'استمرار طويل بعد زوال هذيان يضيف ضرراً دون استطباب مستمر عادة.' },
      { en: 'Correct — reserve for severe distress or danger, briefly, reviewing daily.', ar: 'صحيح — احتفظ لضيق شديد أو خطر قصيراً مراجعاً يومياً دائماً.' },
      { en: 'Lewy body disease is where antipsychotics are most dangerous, not first.', ar: 'مرض أجسام ليوي حيث مضادات ذهان أخطر لا أولى أبداً.' },
    ],
  },
  'q-L12-019-09': {
    vignette: { en: 'A nurse needs a rapid bedside screen for acute confusion today.', ar: 'ممرضة تحتاج فحصاً سريعاً جانب سرير لتشوش حاد اليوم في الجناح.' },
    optionRationales: [
      { en: 'That questionnaire screens depression severity, not acute delirium at the bedside.', ar: 'هذا استبيان يفحص شدة اكتئاب لا هذياناً حاداً جانب سرير.' },
      { en: 'That tool screens hazardous alcohol use rather than attention and awareness.', ar: 'هذه أداة تفحص تعاطي كحول خطراً لا انتباهاً ووعياً سريرياً.' },
      { en: 'That scale observes pain behaviours in people unable to self-report pain.', ar: 'هذا مقياس يلاحظ سلوكيات ألم بأشخاص عاجزين تقرير ألم ذاتياً.' },
      { en: 'Correct — the 4AT rapidly screens alertness, attention, orientation and acute change.', ar: 'صحيح — أداة تفحص سريعاً يقظة وانتباهاً وتوجيهاً وتغيراً حاداً سريرياً.' },
    ],
  },
  'q-L12-019-10': {
    vignette: { en: 'At night after hip surgery an older man shouts and tries standing.', ar: 'ليلاً بعد جراحة ورك رجل مسن يصرخ ويحاول وقوفاً وحده.' },
    optionRationales: [
      { en: 'Correct — check oxygen, glucose, pain, bladder and medicines; treat the cause.', ar: 'صحيح — افحص أكسجين جلوكوز ألم مثانة أدوية وعالج سبباً كامناً.' },
      { en: 'Immediate sedation hides hypoxia, pain or retention driving his agitation tonight.', ar: 'تخدير فوري يخفي نقص أكسجة أو ألماً أو احتباساً يدفع هياجه.' },
      { en: 'Restraint increases fear, injury and delirium duration in postoperative older patients.', ar: 'تقييد يزيد خوفاً وإصابة ومدة هذيان بمرضى مسنين بعد جراحة.' },
      { en: 'Sudden night confusion after surgery is delirium until proven otherwise clinically.', ar: 'تشوش ليلي مفاجئ بعد جراحة هذيان حتى يثبت عكس سريرياً.' },
    ],
  },
  'q-L12-019-11': {
    vignette: { en: 'A man with Parkinson disease becomes delirious during a chest infection.', ar: 'رجل بمرض باركنسون يصبح هذيانياً أثناء عدوى صدرية حادة بالمستشفى.' },
    optionRationales: [
      { en: 'Paracetamol treats pain and fever safely and may reduce delirium drivers.', ar: 'باراسيتامول يعالج ألماً وحمى بأمان وقد يقلل دوافع هذيان سريرية.' },
      { en: 'Correct — dopamine-blocking antipsychotics can severely worsen parkinsonism and sensitivity reactions.', ar: 'صحيح — مضادات ذهان حاجبة دوبامين قد تفاقم باركنسونية وتفاعلات حساسية بشدة.' },
      { en: 'Oxygen corrects hypoxia, itself a delirium cause, and should not be avoided.', ar: 'أكسجين يصحح نقص أكسجة سبب هذيان ولا يجب تجنبه أبداً.' },
      { en: 'Fluids treat dehydration driving delirium unless contraindicated by cardiac failure status.', ar: 'سوائل تعالج جفافاً يدفع هذياناً ما لم يمنعها فشل قلب.' },
    ],
  },
  'q-L12-019-12': {
    vignette: { en: 'An older people ward redesigns daily routines to prevent delirium episodes.', ar: 'جناح مسنين يعيد تصميم روتين يومي لمنع نوبات هذيان متكررة بالمستشفى.' },
    optionRationales: [
      { en: 'Nightly sedation fragments sleep architecture and increases delirium and falls risk.', ar: 'تخدير ليلي يجزئ بنية نوم ويزيد هذياناً وخطر سقوط مسنين.' },
      { en: 'Keeping patients in bed causes deconditioning, constipation and disorientation worsening delirium.', ar: 'إبقاء مرضى سريراً يسبب ضعفاً وإمساكاً وتشوشاً يفاقم هذياناً سريرياً أكثر.' },
      { en: 'Correct — orientation, sleep, hydration, mobility and family involvement prevent delirium together.', ar: 'صحيح — توجيه ونوم وترطيب وحركة ومشاركة أسرة تمنع هذياناً معاً.' },
      { en: 'Dim daytime light destroys day-night cues that anchor orientation and sleep.', ar: 'إضاءة نهار خافتة تدمر إشارات ليل نهار تثبت توجيهاً ونوماً.' },
    ],
  },
};
