/**
 * Phase 99 question depth, batch 99 — quiz-NV-L12-020 (Antidepressants: Mechanisms, Side Effects and Nursing Care), quiz-NV-L12-021 (Antipsychotic Medications: Benefits, Risks and Monitoring), quiz-NV-L12-022 (Mood Stabilisers and Lithium: Monitoring and Patient Safety), quiz-NV-L12-023 (Anxiolytics and Sedative-Hypnotics: Safe Use and Risks), quiz-NV-L12-024 (Electroconvulsive Therapy: Principles, Procedure and Nursing Care), quiz-NV-L12-025 (Cognitive Behavioural Therapy: Principles for Nursing Practice).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH99_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L12-020 — Antidepressants: Mechanisms, Side Effects and Nursing Care
  'q-L12-020-01': {
    vignette: { en: 'A patient asks why mood has not lifted after three days treatment.', ar: 'مريض يسأل لماذا لم يتحسن مزاجه بعد ثلاثة أيام علاج فقط.' },
    optionRationales: [
      { en: 'Correct — receptor adaptation and mood improvement typically take several weeks consistently.', ar: 'صحيح — تكيف مستقبلات وتحسن مزاج يستغرقان عادة أسابيع عدة بانتظام.' },
      { en: 'One hour is far too soon; early effects are usually side effects.', ar: 'ساعة مبكرة جداً فتأثيرات مبكرة عادة آثار جانبية لا تحسن مزاج.' },
      { en: 'Waiting that long without review would miss non-response needing treatment change.', ar: 'انتظار طويل دون مراجعة يفوت عدم استجابة يحتاج تغيير علاج سريرياً.' },
      { en: 'A year delay is unrealistic and would leave depression untreated dangerously.', ar: 'تأخير سنة غير واقعي ويترك اكتئاباً دون علاج بشكل خطير.' },
    ],
  },
  'q-L12-020-02': {
    vignette: { en: 'A prescriber chooses initial antidepressant treatment for moderate depression in primary care.', ar: 'واصف يختار علاجاً مضاد اكتئاب أولياً لاكتئاب متوسط برعاية أولية عامة.' },
    optionRationales: [
      { en: 'MAOIs are reserved later because diet and drug interactions are dangerous.', ar: 'مثبطات أكسيداز تحفظ لاحقاً لأن تفاعلات غذاء وأدوية خطيرة جداً.' },
      { en: 'Correct — SSRIs are first line through safety and tolerability balance.', ar: 'صحيح — مثبطات استرداد سيروتونين خط أول لتوازن سلامة وتحمل.' },
      { en: 'Tricyclics are more toxic in overdose and cause more anticholinergic effects.', ar: 'ثلاثية حلقات أكثر سمية جرعة زائدة وتسبب آثاراً مضادة كولين أكثر.' },
      { en: 'Barbiturates sedate dangerously and have no antidepressant role in modern practice.', ar: 'باربيتورات تخدر خطيراً ولا دور مضاد اكتئاب لها بممارسة حديثة.' },
    ],
  },
  'q-L12-020-03': {
    vignette: { en: 'After a new serotonergic medicine a patient becomes febrile, agitated and twitchy.', ar: 'بعد دواء سيروتونيني جديد يصبح مريض محموماً هائجاً مرتعش العضلات بشدة.' },
    optionRationales: [
      { en: 'Slow pulse and sleep suggest sedation, opposite of serotonergic hyperactivity syndrome.', ar: 'نبض بطيء ونوم يشيران تخديراً عكس متلازمة فرط نشاط سيروتونيني.' },
      { en: 'Hair loss is unrelated to acute serotonin excess in the brain.', ar: 'تساقط شعر لا علاقة له بفرط سيروتونين حاد في الدماغ.' },
      { en: 'Correct — agitation, clonus, hyperreflexia and fever mark serotonin syndrome emergency.', ar: 'صحيح — هياج ورمع وفرط منعكسات وحمى تميز طارئة متلازمة سيروتونين.' },
      { en: 'Weight change is chronic and never defines this acute toxic syndrome.', ar: 'تغير وزن مزمن ولا يعرف متلازمة سمية حادة هذه أبداً.' },
    ],
  },
  'q-L12-020-04': {
    vignette: { en: 'Two weeks into treatment a patient moves more but still feels hopeless.', ar: 'بعد أسبوعين علاج يتحرك مريض أكثر لكنه ما زال يائساً.' },
    optionRationales: [
      { en: 'Loss of effect is not the early monitoring concern described here.', ar: 'فقدان تأثير ليس قلق مراقبة مبكرة موصوفاً هنا في الحالة.' },
      { en: 'Blood pressure change is not the principal early suicide-risk mechanism involved.', ar: 'تغير ضغط دم ليس آلية خطر انتحار مبكرة رئيسية معنية.' },
      { en: 'Blindness is not a recognised early antidepressant effect requiring close monitoring.', ar: 'عمى ليس تأثيراً مبكراً معروفاً مضادات اكتئاب يتطلب مراقبة قريبة.' },
      { en: 'Correct — energy and activation may return before mood, raising suicide risk.', ar: 'صحيح — طاقة وتنشيط قد يعودان قبل مزاج رافعين خطر انتحار.' },
    ],
  },
  'q-L12-020-05': {
    vignette: { en: 'A man quietly stops his antidepressant without telling the clinic team why.', ar: 'رجل يوقف مضاد اكتئابه بهدوء دون إخبار فريق عيادة سبباً واضحاً.' },
    optionRationales: [
      { en: 'Correct — sexual dysfunction is common, distressing and rarely volunteered without asking.', ar: 'صحيح — خلل جنسي شائع مؤلم ونادراً يذكر دون سؤال مباشر.' },
      { en: 'Hair colour does not change with antidepressants and needs no enquiry.', ar: 'لون شعر لا يتغير بمضادات اكتئاب ولا يحتاج استفساراً سريرياً.' },
      { en: 'Adult height is unaffected by antidepressant treatment in any meaningful way.', ar: 'طول بالغ لا يتأثر علاج مضاد اكتئاب بأي شكل معنى.' },
      { en: 'Shoe size is irrelevant to antidepressant adverse effects or adherence decisions.', ar: 'مقاس حذاء لا علاقة له آثار مضاد اكتئاب أو التزام.' },
    ],
  },
  'q-L12-020-06': {
    vignette: { en: 'An older woman becomes confused shortly after starting an SSRI medicine.', ar: 'امرأة مسنة تصبح مشوشة بعد بدء دواء مثبط سيروتونين بفترة قصيرة.' },
    optionRationales: [
      { en: 'Teenagers after long treatment are not the highest-risk group described clinically.', ar: 'مراهقون بعد علاج طويل ليسوا مجموعة أعلى خطر موصوفة سريرياً.' },
      { en: 'Correct — older adults early in treatment are most vulnerable to hyponatraemia.', ar: 'صحيح — مسنون مبكر علاج أكثر عرضة نقص صوديوم دم خطير.' },
      { en: 'Athletes lose sodium through sweat by a different mechanism entirely here.', ar: 'رياضيون يفقدون صوديوم عرقاً بآلية مختلفة تماماً هنا في الحالة.' },
      { en: 'SSRIs are not used that way in toddlers, unlike older adults.', ar: 'مثبطات سيروتونين لا تستخدم هكذا بأطفال صغار بخلاف مسنين كبار.' },
    ],
  },
  'q-L12-020-07': {
    vignette: { en: 'A patient on an MAOI asks about a cheese and wine evening.', ar: 'مريض على مثبط أكسيداز يسأل عن أمسية جبن ونبيذ مع أصدقاء.' },
    optionRationales: [
      { en: 'White rice contains negligible tyramine and poses no hypertensive crisis risk.', ar: 'أرز أبيض يحتوي تيراميناً مهملاً ولا خطر أزمة ارتفاع ضغط.' },
      { en: 'Lettuce is low in tyramine and safe with MAOI treatment generally.', ar: 'خس منخفض تيرامين وآمن مع علاج مثبط أكسيداز عموماً عادة.' },
      { en: 'Correct — tyramine-rich aged foods can trigger hypertensive crisis with MAOIs.', ar: 'صحيح — أطعمة معتقة غنية تيرامين قد تثير أزمة ضغط بمثبطات.' },
      { en: 'Water contains no tyramine and cannot precipitate a hypertensive crisis reaction.', ar: 'ماء بلا تيرامين ولا يمكن يثير تفاعل أزمة ارتفاع ضغط.' },
    ],
  },
  'q-L12-020-08': {
    vignette: { en: 'A prescriber reviews bupropion for a patient with bulimia and past seizures.', ar: 'واصف يراجع بوبروبيون لمريضة شره وتشنجات سابقة في تاريخها الطبي.' },
    optionRationales: [
      { en: 'Hypertension needs monitoring but is not the key avoidance reason here.', ar: 'ارتفاع ضغط يحتاج مراقبة لكنه ليس سبب تجنب رئيسياً هنا.' },
      { en: 'Asthma is not a contraindication driven by bupropion seizure threshold lowering.', ar: 'ربو ليس مانعاً مدفوعاً خفض بوبروبيون عتبة تشنج دماغي أبداً.' },
      { en: 'Eczema does not interact with bupropion in a dangerous seizure-related way.', ar: 'إكزيما لا تتفاعل بوبروبيون بشكل خطير متعلق تشنجات دماغية أبداً.' },
      { en: 'Correct — bupropion lowers seizure threshold, dangerous in eating disorders and epilepsy.', ar: 'صحيح — بوبروبيون يخفض عتبة تشنج خطيراً باضطرابات أكل وصرع معروف.' },
    ],
  },
  'q-L12-020-09': {
    vignette: { en: 'A patient stops sertraline suddenly before a holiday and feels dreadful.', ar: 'مريض يوقف سيرترالين فجأة قبل عطلة ويشعر بسوء شديد غير متوقع.' },
    optionRationales: [
      { en: 'Correct — discontinuation causes dizziness, flu-like feelings and electric shock sensations.', ar: 'صحيح — إيقاف يسبب دوخة وشعور إنفلونزا وإحساس صدمات كهربائية مزعجة.' },
      { en: 'Symptoms are common after abrupt stopping, which is why tapering matters.', ar: 'أعراض شائعة بعد إيقاف مفاجئ لذا تناقص تدريجي يهم سريرياً.' },
      { en: 'Mood usually worsens or discontinuation symptoms dominate, not sudden improvement overall.', ar: 'مزاج يسوء عادة أو أعراض إيقاف تسود لا تحسن مفاجئ.' },
      { en: 'Hair growth is not a recognised SSRI discontinuation symptom in patients.', ar: 'نمو شعر ليس عرض إيقاف مثبط سيروتونين معروفاً لدى مرضى.' },
    ],
  },
  'q-L12-020-10': {
    vignette: { en: 'Tramadol is added to sertraline and fever with twitching follows quickly.', ar: 'ترامادول يضاف سيرترالين وحمى بارتعاش عضلي تتبع سريعاً بعدها بالمستشفى.' },
    optionRationales: [
      { en: 'Another serotonergic dose would intensify a potentially fatal serotonin syndrome further.', ar: 'جرعة سيروتونينية أخرى تكثف متلازمة سيروتونين قد تكون قاتلة أكثر.' },
      { en: 'Correct — stop serotonergic drugs, escalate urgently and monitor vital signs closely.', ar: 'صحيح — أوقف أدوية سيروتونينية وصعد عاجلاً وراقب علامات حيوية قريباً.' },
      { en: 'Ignoring fever and twitching risks hyperthermia, seizures and death without treatment.', ar: 'تجاهل حمى وارتعاش يخاطر فرط حرارة وتشنجات ووفاة دون علاج.' },
      { en: 'An anti-inflammatory alone cannot treat serotonin excess or its hyperthermia danger.', ar: 'مضاد التهاب وحده لا يعالج فرط سيروتونين أو خطر حرارته.' },
    ],
  },
  'q-L12-020-11': {
    vignette: { en: 'Confusion develops in an older patient recently started on an SSRI.', ar: 'تشوش يتطور لدى مريض مسن بدأ حديثاً مثبط استرداد سيروتونين.' },
    optionRationales: [
      { en: 'High glucose does not explain a low sodium result causing confusion.', ar: 'جلوكوز مرتفع لا يفسر نتيجة صوديوم منخفض تسبب تشوشاً ذهنياً.' },
      { en: 'High calcium causes confusion but sodium is the abnormal result given.', ar: 'كالسيوم مرتفع يسبب تشوشاً لكن صوديوم نتيجة شاذة معطاة هنا.' },
      { en: 'Correct — SSRI-induced hyponatraemia commonly confuses older adults early in treatment.', ar: 'صحيح — نقص صوديوم مثبط سيروتونين يشوش مسنين شائعاً مبكر علاج.' },
      { en: 'Protein intake does not lower serum sodium to confuse older patients.', ar: 'مدخول بروتين لا يخفض صوديوم مصل ليشوش مرضى مسنين أبداً.' },
    ],
  },
  'q-L12-020-12': {
    vignette: { en: 'Feeling better after a few weeks, a patient wants stopping treatment.', ar: 'شاعراً تحسناً بعد أسابيع قليلة مريض يريد إيقاف علاج اكتئابه.' },
    optionRationales: [
      { en: 'Early stopping carries high relapse risk despite feeling better right now.', ar: 'إيقاف مبكر يحمل خطر انتكاس عالياً رغم شعور تحسن الآن.' },
      { en: 'Improvement suggests treatment worked, not that it was unnecessary all along.', ar: 'تحسن يشير علاجاً نجح لا أنه كان غير ضروري أصلاً.' },
      { en: 'Doubling without prescriber review increases side effects without preventing relapse better.', ar: 'مضاعفة دون مراجعة واصف تزيد آثاراً جانبية دون منع انتكاس أفضل.' },
      { en: 'Correct — continuing months after improvement substantially reduces depressive relapse risk overall.', ar: 'صحيح — استمرار أشهر بعد تحسن يقلل خطر انتكاس اكتئاب كثيراً.' },
    ],
  },
  // quiz-NV-L12-021 — Antipsychotic Medications: Benefits, Risks and Monitoring
  'q-L12-021-01': {
    vignette: { en: 'A man hears voices and believes neighbours plot against him daily.', ar: 'رجل يسمع أصواتاً ويعتقد جيراناً يتآمرون ضده كل يوم باستمرار.' },
    optionRationales: [
      { en: 'Negative symptoms like apathy respond least well to antipsychotic medication overall.', ar: 'أعراض سلبية كلامبالاة تستجيب أقل جيداً دواء مضاد ذهان عموماً.' },
      { en: 'Correct — hallucinations and delusions, the positive symptoms, respond best to antipsychotics.', ar: 'صحيح — هلوسات وضلالات أعراض إيجابية تستجيب أفضل مضادات ذهان عادة.' },
      { en: 'Memory loss is a possible side effect, never the treatment target.', ar: 'فقدان ذاكرة أثر جانبي محتمل لا هدف علاج أبداً إطلاقاً.' },
      { en: 'Personality traits are enduring patterns not changed by antipsychotic medication itself.', ar: 'سمات شخصية أنماط دائمة لا يغيرها دواء مضاد ذهان بذاته.' },
    ],
  },
  'q-L12-021-02': {
    vignette: { en: 'Hours after a first antipsychotic a young man neck twists sideways.', ar: 'ساعات بعد مضاد ذهان أول يلتوي عنق شاب جانباً بشكل مؤلم.' },
    optionRationales: [
      { en: 'Weight gain develops over weeks, not as an acute muscle spasm.', ar: 'زيادة وزن تتطور أسابيع لا تشنج عضلي حاد مفاجئ أبداً.' },
      { en: 'Rash suggests allergy or photosensitivity, not an extrapyramidal muscle reaction here.', ar: 'طفح يشير حساسية أو حساسية ضوء لا تفاعل عضلي خارج هرمي.' },
      { en: 'Correct — neck spasm or upward eye deviation is acute dystonia.', ar: 'صحيح — تشنج عنق أو انحراف عين لأعلى خلل توتر حاد.' },
      { en: 'Hair loss is not an early extrapyramidal effect of antipsychotic medicines.', ar: 'تساقط شعر ليس تأثيراً خارج هرمي مبكراً أدوية مضادة ذهان.' },
    ],
  },
  'q-L12-021-03': {
    vignette: { en: 'A patient paces the corridor saying sitting still feels utterly impossible.', ar: 'مريض يخطو ممراً قائلاً جلوس ساكناً يبدو مستحيلاً تماماً عليه الآن.' },
    optionRationales: [
      { en: 'Resting tremor describes parkinsonism, a different extrapyramidal effect from akathisia itself.', ar: 'ارتعاش راحة يصف باركنسونية تأثيراً خارج هرمي مختلفاً عن تعذر جلوس.' },
      { en: 'Facial rash is dermatological, not a movement disorder from antipsychotic treatment.', ar: 'طفح وجه جلدي لا اضطراب حركة من علاج مضاد ذهان.' },
      { en: 'Sleep disturbance may accompany it, but restless movement defines akathisia clinically.', ar: 'اضطراب نوم قد يرافقه لكن حركة قلقة تعرف تعذر جلوس.' },
      { en: 'Correct — akathisia is inner restlessness with inability to sit still.', ar: 'صحيح — تعذر جلوس قلق داخلي بعجز جلوس ساكناً تماماً أبداً.' },
    ],
  },
  'q-L12-021-04': {
    vignette: { en: 'After years treatment a woman lips and tongue move involuntarily constantly.', ar: 'بعد سنوات علاج تتحرك شفتا امرأة ولسانها لا إرادياً باستمرار واضح.' },
    optionRationales: [
      { en: 'Correct — involuntary tongue, lip and jaw movements characterise tardive dyskinesia.', ar: 'صحيح — حركات لسان وشفة وفك لا إرادية تميز خلل حركة متأخراً.' },
      { en: 'Neck stiffness alone suggests acute dystonia or parkinsonism, not tardive dyskinesia.', ar: 'تصلب عنق وحده يشير خلل توتر حاداً أو باركنسونية لا متأخراً.' },
      { en: 'Weight loss is opposite of typical metabolic effects and not dyskinesia.', ar: 'فقدان وزن عكس تأثيرات أيضية معتادة وليس خلل حركة أبداً.' },
      { en: 'Blurred vision is anticholinergic, not an involuntary movement disorder of treatment.', ar: 'تشوش رؤية مضاد كولين لا اضطراب حركة لا إرادية علاج.' },
    ],
  },
  'q-L12-021-05': {
    vignette: { en: 'Clozapine is started for treatment-resistant schizophrenia under specialist supervision and monitoring.', ar: 'كلوزابين يبدأ لفصام مقاوم علاج بإشراف متخصص ومراقبة منتظمة دقيقة.' },
    optionRationales: [
      { en: 'Eye pressure monitoring belongs glaucoma care, not clozapine agranulocytosis prevention programme.', ar: 'مراقبة ضغط عين تنتمي رعاية جلوكوما لا منع ندرة محببات كلوزابين.' },
      { en: 'Correct — regular full blood counts detect neutropenia before life-threatening infection develops.', ar: 'صحيح — عد دم كامل منتظم يكشف نقص عدلات قبل عدوى قاتلة.' },
      { en: 'Hearing tests do not detect the bone-marrow suppression clozapine can cause.', ar: 'فحوص سمع لا تكشف كبت نخاع عظم قد يسببه كلوزابين.' },
      { en: 'Bone density matters long term elsewhere, not clozapine mandatory safety monitoring.', ar: 'كثافة عظم تهم طويلاً بمكان آخر لا مراقبة سلامة كلوزابين إلزامية.' },
    ],
  },
  'q-L12-021-06': {
    vignette: { en: 'A woman on antipsychotics reports missed periods and milky nipple discharge.', ar: 'امرأة على مضادات ذهان تفيد فوات طمث وإفراز حليبي حلمات.' },
    optionRationales: [
      { en: 'Weight loss does not signal prolactin excess from dopamine blockade effects.', ar: 'فقدان وزن لا يشير فرط برولاكتين من تأثيرات حجب دوبامين.' },
      { en: 'Hypertension is not the characteristic presentation of raised prolactin levels clinically.', ar: 'ارتفاع ضغط ليس عرضاً مميزاً مستويات برولاكتين مرتفعة سريرياً أبداً.' },
      { en: 'Correct — galactorrhoea and amenorrhoea suggest hyperprolactinaemia from pituitary dopamine blockade.', ar: 'صحيح — ثر حليب وانقطاع طمث يشيران فرط برولاكتين حجب دوبامين نخامية.' },
      { en: 'Constipation is anticholinergic and unrelated to prolactin secretion changes in pituitary.', ar: 'إمساك مضاد كولين لا علاقة له تغيرات إفراز برولاكتين نخامية.' },
    ],
  },
  'q-L12-021-07': {
    vignette: { en: 'A family asks about long-term antipsychotics for dementia-related shouting at night.', ar: 'أسرة تسأل مضادات ذهان طويلة صراخ ليلي مرتبط خرف مسن.' },
    optionRationales: [
      { en: 'Risk-free is false; stroke and death risks rise in this group.', ar: 'خالٍ خطر خطأ فمخاطر جلطة ووفاة ترتفع بهذه مجموعة.' },
      { en: 'Cognition does not improve and sedation often worsens confusion in dementia.', ar: 'إدراك لا يتحسن وتخدير غالباً يفاقم تشوشاً بخرف مسنين عادة.' },
      { en: 'Long-term first-line use contradicts guidance because harms outweigh modest benefits.', ar: 'استخدام خط أول طويل يناقض إرشادات لأن أضراراً تفوق فوائد متواضعة.' },
      { en: 'Correct — raised stroke and mortality mean brief use only for severe distress.', ar: 'صحيح — جلطة ووفيات مرتفعة تعني استخداماً قصيراً لضيق شديد فقط.' },
    ],
  },
  'q-L12-021-08': {
    vignette: { en: 'A patient on antipsychotics becomes febrile, rigid, confused and sweaty suddenly.', ar: 'مريض مضادات ذهان يصبح محموماً متصلباً مشوشاً متعرقاً فجأة بالمستشفى.' },
    optionRationales: [
      { en: 'Correct — fever, rigidity and confusion suggest neuroleptic malignant syndrome emergency.', ar: 'صحيح — حمى وتصلب وتشوش تشير طارئة متلازمة خبيثة مضادات ذهان.' },
      { en: 'Mild dry mouth is common anticholinergic effect needing routine, not emergency, reporting.', ar: 'جفاف فم خفيف تأثير مضاد كولين شائع يحتاج إبلاغاً روتينياً.' },
      { en: 'Night sleepiness may be intended sedation rather than a medical emergency.', ar: 'نعاس ليلي قد يكون تخديراً مقصوداً لا طارئة طبية خطيرة.' },
      { en: 'Increased appetite needs metabolic monitoring, not immediate emergency escalation by itself.', ar: 'شهية متزايدة تحتاج مراقبة أيضية لا تصعيد طارئة فورياً بذاتها.' },
    ],
  },
  'q-L12-021-09': {
    vignette: { en: 'A man repeatedly forgets tablets and relapses despite liking treatment effect.', ar: 'رجل ينسى أقراصاً متكرراً وينتكس رغم إعجابه تأثير علاج نفسي.' },
    optionRationales: [
      { en: 'Refusing all treatment raises consent issues an injection cannot simply bypass.', ar: 'رفض علاج كامل يثير قضايا موافقة لا تتجاوزها حقنة ببساطة.' },
      { en: 'Correct — long-acting injections remove daily tablet adherence burden for willing patients.', ar: 'صحيح — حقن طويلة فعل تزيل عبء التزام أقراص يومية لمرضى راغبين.' },
      { en: 'Absent symptoms usually prompt review of need, not starting depot treatment.', ar: 'غياب أعراض عادة يدفع مراجعة حاجة لا بدء علاج حقني.' },
      { en: 'Pregnancy requires specialist risk discussion, not automatic depot antipsychotic selection here.', ar: 'حمل يتطلب مناقشة مخاطر متخصصة لا اختيار مضاد ذهان حقني تلقائياً.' },
    ],
  },
  'q-L12-021-10': {
    vignette: { en: 'After a dose increase a patient paces and cannot sit down.', ar: 'بعد زيادة جرعة مريض يخطو ولا يستطيع جلوساً ساكناً أبداً.' },
    optionRationales: [
      { en: 'Increasing dose worsens akathisia and may drive distress or suicidal thoughts.', ar: 'زيادة جرعة تفاقم تعذر جلوس وقد تدفع ضيقاً أو أفكار انتحار.' },
      { en: 'Restraint punishes a drug side effect and increases fear and injury.', ar: 'تقييد يعاقب أثراً جانبياً دوائياً ويزيد خوفاً وإصابة جسدية للمريض.' },
      { en: 'Correct — recognise akathisia, report it and discuss reduction or treatment.', ar: 'صحيح — تعرف تعذر جلوس وأبلغه وناقش تخفيضاً أو علاجاً مناسباً.' },
      { en: 'Labelling aggression misreads restlessness and leads to harmful dose escalation instead.', ar: 'تسمية عدواناً تسيء قراءة قلق وتقود تصعيد جرعة ضاراً بدلاً.' },
    ],
  },
  'q-L12-021-11': {
    vignette: { en: 'A patient neck locks rigidly and eyes roll upward after antipsychotic.', ar: 'عنق مريض يقفل متصلباً وعيناه تنقلبان لأعلى بعد مضاد ذهان.' },
    optionRationales: [
      { en: 'More antipsychotic intensifies the dystonic reaction and may threaten the airway.', ar: 'مضاد ذهان أكثر يكثف تفاعل خلل توتر وقد يهدد هواء.' },
      { en: 'Ignoring dystonia risks laryngeal spasm, distress and airway compromise developing quickly.', ar: 'تجاهل خلل توتر يخاطر تشنج حنجرة وضيقاً وتسوية هواء سريعاً.' },
      { en: 'Fluid restriction does nothing for an acute extrapyramidal muscle spasm reaction.', ar: 'تقييد سوائل لا يفعل شيئاً تشنج عضلي خارج هرمي حاد.' },
      { en: 'Correct — anticholinergic treatment reverses acute dystonia; escalate and monitor airway.', ar: 'صحيح — علاج مضاد كولين يعكس خلل توتر حاداً صعد وراقب هواء.' },
    ],
  },
  'q-L12-021-12': {
    vignette: { en: 'Clothes tighten quickly after starting an antipsychotic known for metabolic effects.', ar: 'ملابس تضيق سريعاً بعد بدء مضاد ذهان معروف تأثيرات أيضية جانبية.' },
    optionRationales: [
      { en: 'Correct — check glucose and lipids and discuss diet, activity and switching options.', ar: 'صحيح — افحص جلوكوزاً ودهوناً وناقش حمية ونشاطاً وخيارات تبديل علاج.' },
      { en: 'Ignoring rapid gain misses diabetes and cardiovascular risk developing silently early.', ar: 'تجاهل زيادة سريعة يفوت سكرياً وخطر قلب يتطوران صامتاً مبكراً.' },
      { en: 'Abrupt stopping risks psychotic relapse; changes need prescriber planning and tapering.', ar: 'إيقاف مفاجئ يخاطر انتكاس ذهان تغييرات تحتاج تخطيط واصف وتناقصاً.' },
      { en: 'Higher dose usually worsens appetite and metabolic harm without addressing weight.', ar: 'جرعة أعلى عادة تفاقم شهية وضرراً أيضياً دون معالجة وزن.' },
    ],
  },
  // quiz-NV-L12-022 — Mood Stabilisers and Lithium: Monitoring and Patient Safety
  'q-L12-022-01': {
    vignette: { en: 'Dehydration and low salt intake raise a patient lithium level unexpectedly.', ar: 'جفاف ومدخول ملح منخفض يرفعان مستوى ليثيوم مريض بشكل غير متوقع.' },
    optionRationales: [
      { en: 'Calcium handling differs; lithium follows renal sodium pathways most closely clinically.', ar: 'تداول كالسيوم يختلف ليثيوم يتبع مسارات صوديوم كلوية أقرب سريرياً.' },
      { en: 'Iron is stored and transported differently, unlike lithium renal sodium handling.', ar: 'حديد يخزن وينقل مختلفاً بخلاف تداول ليثيوم صوديوم كلوي دقيق.' },
      { en: 'Correct — kidneys handle lithium like sodium, so sodium depletion retains lithium.', ar: 'صحيح — كلى تتداول ليثيوم كصوديوم فنقص صوديوم يحتفظ ليثيوماً.' },
      { en: 'Vitamin C is water-soluble vitamin, not an ion competing renal handling.', ar: 'فيتامين سي ذائب ماء لا أيون ينافس تداولاً كلوياً أبداً.' },
    ],
  },
  'q-L12-022-02': {
    vignette: { en: 'A phlebotomist asks when to draw a routine lithium level today.', ar: 'فني سحب يسأل متى يسحب مستوى ليثيوم روتينياً اليوم في العيادة.' },
    optionRationales: [
      { en: 'One hour post-dose catches peak levels and misleads clinical interpretation badly.', ar: 'ساعة بعد جرعة تلتقط ذروة مستويات وتضلل تفسيراً سريرياً بشدة.' },
      { en: 'Random timing makes results incomparable between visits and dosing decisions unsafe.', ar: 'توقيت عشوائي يجعل نتائج غير قابلة مقارنة وقرارات جرعة غير آمنة.' },
      { en: 'Exercise does not standardise timing; interval since dose is what matters.', ar: 'تمرين لا يوحد توقيتاً فاصل منذ جرعة ما يهم سريرياً.' },
      { en: 'Correct — twelve hours after last dose gives standard comparable trough level.', ar: 'صحيح — اثنتا عشرة ساعة بعد آخر جرعة تعطي مستوى قاع قياسياً.' },
    ],
  },
  'q-L12-022-03': {
    vignette: { en: 'A patient on lithium develops coarse shaking and repeated vomiting today.', ar: 'مريض ليثيوم يطور ارتجافاً خشناً وتقيؤاً متكرراً اليوم في المنزل.' },
    optionRationales: [
      { en: 'Correct — coarse tremor with vomiting are early lithium toxicity warning signs.', ar: 'صحيح — ارتجاف خشن بتقيؤ علامتا تحذير سمية ليثيوم مبكرة خطيرة.' },
      { en: 'Hair growth is not a recognised sign of lithium toxicity developing.', ar: 'نمو شعر ليس علامة معروفة سمية ليثيوم متطورة لدى مريض.' },
      { en: 'Weight loss alone is nonspecific and not an early toxicity marker.', ar: 'فقدان وزن وحده غير نوعي وليس علامة سمية مبكرة محددة.' },
      { en: 'Improved sleep suggests mood stabilisation, not emerging lithium toxicity signs clinically.', ar: 'نوم متحسن يشير استقرار مزاج لا علامات سمية ليثيوم ناشئة.' },
    ],
  },
  'q-L12-022-04': {
    vignette: { en: 'A new blood pressure tablet precedes rising lithium levels and tremor.', ar: 'قرص ضغط دم جديد يسبق مستويات ليثيوم مرتفعة وارتجافاً لدى مريض.' },
    optionRationales: [
      { en: 'Beta blockers do not characteristically reduce lithium clearance like thiazide diuretics.', ar: 'حاصرات بيتا لا تقلل تصفية ليثيوم مميزاً كمدرات ثيازيد بولية.' },
      { en: 'Correct — thiazide diuretics reduce renal lithium clearance and raise levels dangerously.', ar: 'صحيح — مدرات ثيازيد تقلل تصفية ليثيوم كلوية وترفع مستويات خطيراً.' },
      { en: 'Antacids may affect absorption of some drugs, not lithium renal clearance.', ar: 'مضادات حموضة قد تؤثر امتصاص أدوية لا تصفية ليثيوم كلوية.' },
      { en: 'Paracetamol is generally safer here than anti-inflammatory drugs with lithium treatment.', ar: 'باراسيتامول عموماً أكثر أماناً هنا مضادات التهاب مع علاج ليثيوم.' },
    ],
  },
  'q-L12-022-05': {
    vignette: { en: 'A lithium patient staggers, slurs speech and cannot think clearly today.', ar: 'مريض ليثيوم يترنح ويثقل كلامه ولا يفكر بوضوح اليوم أبداً.' },
    optionRationales: [
      { en: 'Dry mouth is a common mild effect, not late dangerous toxicity.', ar: 'جفاف فم تأثير خفيف شائع لا سمية خطيرة متأخرة أبداً.' },
      { en: 'Mild nausea can occur early and alone does not signal severity.', ar: 'غثيان خفيف قد يحدث مبكراً وحده لا يشير شدة خطيرة.' },
      { en: 'Correct — ataxia with confusion indicates severe central nervous system lithium toxicity.', ar: 'صحيح — ترنح بتشوش يشير سمية ليثيوم جهاز عصبي مركزي شديدة.' },
      { en: 'Thirst reflects lithium urine-concentrating effects, not late toxicity by itself alone.', ar: 'عطش يعكس تأثيرات تركيز بول ليثيوم لا سمية متأخرة وحده.' },
    ],
  },
  'q-L12-022-06': {
    vignette: { en: 'A young woman taking valproate discusses contraception and future pregnancy plans.', ar: 'شابة تأخذ فالبروات تناقش منع حمل وخطط حمل مستقبلية مع طبيبها.' },
    optionRationales: [
      { en: 'Infertility is not the principal reproductive concern with valproate treatment here.', ar: 'عقم ليس قلقاً تناسلياً رئيسياً علاج فالبروات هنا في الحالة.' },
      { en: 'Valproate does not raise lithium levels as its pregnancy-related danger mechanism.', ar: 'فالبروات لا يرفع مستويات ليثيوم آلية خطره متعلق حمل أبداً.' },
      { en: 'It is effective for bipolar disorder and epilepsy, hence specialist balancing.', ar: 'هو فعال اضطراب ثنائي قطب وصرع لذا موازنة متخصصة لازمة.' },
      { en: 'Correct — valproate causes serious fetal malformations and developmental harm in pregnancy.', ar: 'صحيح — فالبروات يسبب تشوهات جنينية خطيرة وضرراً نمائياً أثناء حمل.' },
    ],
  },
  'q-L12-022-07': {
    vignette: { en: 'Lamotrigine titration is deliberately slow despite patient wanting faster mood improvement.', ar: 'معايرة لاموتريجين بطيئة عمداً رغم رغبة مريض تحسن مزاج أسرع.' },
    optionRationales: [
      { en: 'Correct — slow titration reduces serious rash including Stevens-Johnson syndrome risk substantially.', ar: 'صحيح — معايرة بطيئة تقلل خطر طفح خطير متلازمة ستيفنز جونسون كثيراً.' },
      { en: 'Weight gain is not the reason lamotrigine doses rise slowly initially.', ar: 'زيادة وزن ليست سبب جرعات لاموتريجين ترتفع ببطء أولياً سريرياً.' },
      { en: 'Hypertension is not prevented by slow lamotrigine titration in bipolar treatment.', ar: 'ارتفاع ضغط لا يمنع معايرة لاموتريجين بطيئة علاج ثنائي قطب.' },
      { en: 'Constipation is minor and unrelated to the slow titration safety rule.', ar: 'إمساك بسيط لا علاقة له قاعدة سلامة معايرة بطيئة أبداً.' },
    ],
  },
  'q-L12-022-08': {
    vignette: { en: 'Hot weather arrives and a lithium patient asks about drinking fluids.', ar: 'طقس حار يصل ومريض ليثيوم يسأل شرب سوائل يومياً بأمان.' },
    optionRationales: [
      { en: 'Fluid restriction concentrates lithium and precipitates toxicity, especially in hot weather.', ar: 'تقييد سوائل يركز ليثيوماً ويثير سمية خصوصاً طقساً حاراً صيفياً.' },
      { en: 'Correct — steady fluid and salt intake with avoiding dehydration protects levels.', ar: 'صحيح — مدخول سوائل وملح ثابت تجنب جفاف يحمي مستويات ليثيوم.' },
      { en: 'Night-only drinking guarantees daytime dehydration and unstable lithium levels between doses.', ar: 'شرب ليلي فقط يضمن جفافاً نهارياً ومستويات ليثيوم غير مستقرة.' },
      { en: 'Sudden doubling without advice can also destabilise levels; seek guidance first.', ar: 'مضاعفة مفاجئة دون نصيحة قد تزعزع مستويات اطلب إرشاداً أولاً.' },
    ],
  },
  'q-L12-022-09': {
    vignette: { en: 'Vomiting and diarrhoea strike a patient who takes lithium every day.', ar: 'تقيؤ وإسهال يصيبان مريضاً يأخذ ليثيوماً كل يوم بانتظام علاجي.' },
    optionRationales: [
      { en: 'Continuing through dehydration lets lithium accumulate rapidly toward toxic levels dangerously.', ar: 'استمرار عبر جفاف يسمح ليثيوم يتراكم سريعاً نحو مستويات سامة.' },
      { en: 'Anti-inflammatory drugs reduce lithium clearance and worsen toxicity risk during illness.', ar: 'مضادات التهاب تقلل تصفية ليثيوم وتفاقم خطر سمية أثناء مرض.' },
      { en: 'Correct — hold dose, check level and seek urgent medical review today.', ar: 'صحيح — أوقف جرعة وافحص مستوى واطلب مراجعة طبية عاجلة اليوم.' },
      { en: 'Restricting fluids deepens dehydration, the very driver of lithium accumulation here.', ar: 'تقييد سوائل يعمق جفافاً محرك تراكم ليثيوم نفسه هنا سريرياً.' },
    ],
  },
  'q-L12-022-10': {
    vignette: { en: 'Ataxia and confusion accompany a markedly high lithium level result today.', ar: 'ترنح وتشوش يرافقان نتيجة مستوى ليثيوم مرتفعاً ملحوظاً اليوم بالمستشفى.' },
    optionRationales: [
      { en: 'Next dose would deepen severe toxicity and risk seizures or coma.', ar: 'جرعة تالية تعمق سمية شديدة وتخاطر تشنجات أو غيبوبة خطيرة.' },
      { en: 'Discharge abandons a patient with severe toxicity needing monitored emergency treatment.', ar: 'خروج يهجر مريضاً سمية شديدة يحتاج علاج طوارئ مراقباً فوراً.' },
      { en: 'Increasing dose in toxicity is directly dangerous and never clinically indicated.', ar: 'زيادة جرعة بسمية خطيرة مباشرة ولا تستطب سريرياً أبداً إطلاقاً.' },
      { en: 'Correct — withhold lithium, escalate urgently, support fluids and close monitoring.', ar: 'صحيح — أوقف ليثيوماً وصعد عاجلاً وادعم سوائل ومراقبة قريبة.' },
    ],
  },
  'q-L12-022-11': {
    vignette: { en: 'A woman on valproate hopes to conceive within the next year.', ar: 'امرأة على فالبروات تأمل حملاً خلال سنة قادمة مع شريكها.' },
    optionRationales: [
      { en: 'Correct — explain fetal risk and arrange specialist review of safer alternatives.', ar: 'صحيح — اشرح خطراً جنينياً ورتب مراجعة متخصصة بدائل أكثر أماناً.' },
      { en: 'Reassurance of safety would be false given known major teratogenic risks.', ar: 'طمأنة سلامة تكون كاذبة نظراً مخاطر تشوه رئيسية معروفة علمياً.' },
      { en: 'Stopping abruptly risks relapse or seizures; switching needs specialist planned taper.', ar: 'إيقاف مفاجئ يخاطر انتكاساً أو تشنجات تبديل يحتاج تناقصاً متخصصاً مخططاً.' },
      { en: 'Silence leaves her conceiving on a highly teratogenic medicine without warning.', ar: 'صمت يتركها تحمل دواء مشوهاً بشدة دون تحذير طبي واضح.' },
    ],
  },
  'q-L12-022-12': {
    vignette: { en: 'A spreading rash with fever appears weeks after starting lamotrigine treatment.', ar: 'طفح منتشر بحمى يظهر أسابيع بعد بدء علاج لاموتريجين نفسي.' },
    optionRationales: [
      { en: 'Cream and continuation could let Stevens-Johnson syndrome progress to skin failure.', ar: 'كريم واستمرار قد يدعان متلازمة ستيفنز جونسون تتقدم فشل جلد.' },
      { en: 'Correct — stop lamotrigine and escalate immediately for possible severe cutaneous reaction.', ar: 'صحيح — أوقف لاموتريجين وصعد فوراً تفاعل جلدي شديد محتمل خطير.' },
      { en: 'Doubling dose intensifies immune reaction driving a potentially fatal rash syndrome.', ar: 'مضاعفة جرعة تكثف تفاعلاً مناعياً يدفع متلازمة طفح قد قاتلة.' },
      { en: 'Ignoring fever with spreading rash misses a dermatological emergency needing treatment.', ar: 'تجاهل حمى بطفح منتشر يفوت طارئة جلدية تحتاج علاجاً فورياً.' },
    ],
  },
  // quiz-NV-L12-023 — Anxiolytics and Sedative-Hypnotics: Safe Use and Risks
  'q-L12-023-01': {
    vignette: { en: 'A student revises how benzodiazepines calm an overactive anxious brain circuit.', ar: 'طالب يراجع كيف تهدئ بنزوديازيبينات دائرة دماغ قلقة مفرطة نشاط عصبي.' },
    optionRationales: [
      { en: 'Dopamine release is stimulant pharmacology, opposite of benzodiazepine calming inhibitory action.', ar: 'إطلاق دوبامين دوائية منشطات عكس فعل بنزوديازيبين مهدئ مثبط عصبي.' },
      { en: 'Serotonin reuptake blockade describes SSRIs, not benzodiazepine receptor action at all.', ar: 'حجب استرداد سيروتونين يصف مثبطات سيروتونين لا فعل مستقبل بنزوديازيبين.' },
      { en: 'Sodium channel blockade describes local anaesthetics and some anticonvulsants, not benzodiazepines.', ar: 'حجب قنوات صوديوم يصف مخدرات موضعية وبعض مضادات تشنج لا بنزوديازيبينات.' },
      { en: 'Correct — benzodiazepines enhance GABA inhibition at its receptor, reducing excitability.', ar: 'صحيح — بنزوديازيبينات تعزز تثبيط غابا مستقبله مقللة استثارة عصبية دماغية.' },
    ],
  },
  'q-L12-023-02': {
    vignette: { en: 'A long-term diazepam user stops suddenly after running out of tablets.', ar: 'مستخدم ديازيبام طويل يوقف فجأة بعد نفاد أقراصه في المنزل.' },
    optionRationales: [
      { en: 'Correct — abrupt benzodiazepine withdrawal can cause life-threatening seizures, hence gradual tapering.', ar: 'صحيح — انسحاب بنزوديازيبين مفاجئ قد يسبب تشنجات قاتلة لذا تناقص تدريجي.' },
      { en: 'Hair loss is not a recognised danger of benzodiazepine withdrawal syndrome.', ar: 'تساقط شعر ليس خطراً معروفاً متلازمة انسحاب بنزوديازيبين سريرياً أبداً.' },
      { en: 'Weight gain does not define withdrawal; anxiety, tremor and seizures do.', ar: 'زيادة وزن لا تعرف انسحاباً قلق وارتعاش وتشنجات تفعل ذلك.' },
      { en: 'Bradycardia is not characteristic; autonomic hyperactivity with tachycardia is typical instead.', ar: 'بطء قلب ليس مميزاً فرط نشاط ذاتي بتسرع قلب معتاد.' },
    ],
  },
  'q-L12-023-03': {
    vignette: { en: 'Two sedating prescriptions overlap in a patient with chronic pain problems.', ar: 'وصفتا تخدير تتداخلان لدى مريض مشكلات ألم مزمن مستمرة يومياً.' },
    optionRationales: [
      { en: 'Paracetamol does not depress breathing, so combination risk is comparatively low.', ar: 'باراسيتامول لا يثبط تنفساً فخطر تركيبة منخفض نسبياً بالمقارنة سريرياً.' },
      { en: 'Correct — benzodiazepine plus opioid multiplies respiratory depression and overdose death risk.', ar: 'صحيح — بنزوديازيبين وأفيوني يضاعفان تثبيط تنفس وخطر وفاة جرعة زائدة.' },
      { en: 'Statins lower cholesterol without sedative or respiratory depressant interaction effects clinically.', ar: 'ستاتينات تخفض كولسترول دون تأثيرات تخدير أو تثبيط تنفس سريرياً.' },
      { en: 'Vitamins do not compound benzodiazepine sedation or suppress respiratory drive dangerously.', ar: 'فيتامينات لا تضاعف تخدير بنزوديازيبين أو تكبح دافع تنفس خطيراً.' },
    ],
  },
  'q-L12-023-04': {
    vignette: { en: 'A patient needs ever more diazepam for the same calming effect.', ar: 'مريض يحتاج ديازيباماً أكثر دائماً تأثير تهدئة نفسه السابق المعتاد.' },
    optionRationales: [
      { en: 'Hours is too fast for anxiolytic tolerance, though sedation tolerance varies.', ar: 'ساعات سريعة جداً تحمل مضاد قلق رغم تحمل تخدير يختلف.' },
      { en: 'Years overstates it; benefit fades while dependence builds much sooner clinically.', ar: 'سنوات تبالغ فائدة تتلاشى بينما اعتماد يبنى أبكر سريرياً بكثير.' },
      { en: 'Correct — tolerance to anxiolytic effect develops within weeks of regular use.', ar: 'صحيح — تحمل تأثير مضاد قلق يتطور أسابيع استخدام منتظم يومي.' },
      { en: 'Never is false; tolerance and dependence are core benzodiazepine risks recognised.', ar: 'أبداً خطأ تحمل واعتماد مخاطر بنزوديازيبين جوهرية معروفة سريرياً جيداً.' },
    ],
  },
  'q-L12-023-05': {
    vignette: { en: 'Buspirone is offered to a patient expecting immediate calm like diazepam.', ar: 'بوسبيرون يعرض مريضاً يتوقع هدوءاً فورياً كديازيبام مهدئ سريع المفعول.' },
    optionRationales: [
      { en: 'Minutes onset describes benzodiazepines; buspirone needs regular weeks to work.', ar: 'بداية دقائق تصف بنزوديازيبينات بوسبيرون يحتاج أسابيع منتظمة ليعمل جيداً.' },
      { en: 'Buspirone is notably non-sedating compared with benzodiazepine anxiolytics used for anxiety.', ar: 'بوسبيرون غير مخدر ملحوظاً مقارنة مضادات قلق بنزوديازيبين مستخدمة قلقاً.' },
      { en: 'As-needed dosing fails because buspirone effect builds with regular daily use.', ar: 'جرعة عند حاجة تفشل لأن تأثير بوسبيرون يبنى استخداماً يومياً.' },
      { en: 'Correct — buspirone causes no dependence but takes weeks of regular use.', ar: 'صحيح — بوسبيرون لا يسبب اعتماداً لكنه يستغرق أسابيع استخدام منتظم.' },
    ],
  },
  'q-L12-023-06': {
    vignette: { en: 'Persistent generalised anxiety needs long-term treatment beyond short-term sedation alone today.', ar: 'قلق معمم مستمر يحتاج علاجاً طويلاً يتجاوز تخديراً قصيراً وحده اليوم.' },
    optionRationales: [
      { en: 'Correct — SSRIs with psychological therapy treat underlying generalised anxiety disorder effectively.', ar: 'صحيح — مثبطات سيروتونين بعلاج نفسي تعالج اضطراب قلق معمم فعالاً.' },
      { en: 'Long-term diazepam creates tolerance and dependence while anxiety rebounds between doses.', ar: 'ديازيبام طويل يخلق تحملاً واعتماداً بينما قلق يرتد بين جرعات.' },
      { en: 'Antihistamines sedate briefly without treating core generalised anxiety disorder mechanisms themselves.', ar: 'مضادات هيستامين تخدر قصيراً دون علاج آليات قلق معمم جوهرية.' },
      { en: 'Antipsychotics carry metabolic risks disproportionate for first-line generalised anxiety disorder treatment.', ar: 'مضادات ذهان تحمل مخاطر أيضية غير متناسبة علاج قلق معمم أولاً.' },
    ],
  },
  'q-L12-023-07': {
    vignette: { en: 'An older woman on a sleeping tablet falls fracturing her hip.', ar: 'امرأة مسنة على قرص نوم تسقط كاسرة وركها في المنزل.' },
    optionRationales: [
      { en: 'Hair loss is not the geriatric danger driving benzodiazepine prescribing caution.', ar: 'تساقط شعر ليس خطر شيخوخة يدفع حذر وصف بنزوديازيبين سريرياً.' },
      { en: 'Correct — sedation and ataxia cause falls and fractures in older adults.', ar: 'صحيح — تخدير وترنح يسببان سقوطاً وكسوراً لدى بالغين مسنين عادة.' },
      { en: 'Weight loss is not the principal benzodiazepine risk in older people.', ar: 'فقدان وزن ليس خطر بنزوديازيبين رئيسياً لدى أشخاص مسنين أبداً.' },
      { en: 'Hearing loss is not a characteristic benzodiazepine adverse effect in ageing.', ar: 'فقدان سمع ليس أثر بنزوديازيبين جانبياً مميزاً بشيخوخة بشرية عادة.' },
    ],
  },
  'q-L12-023-08': {
    vignette: { en: 'A patient prescribed lorazepam plans driving to a family party tonight.', ar: 'مريض موصوف لورازيبام يخطط قيادة حفلة أسرية الليلة مع أصدقاء.' },
    optionRationales: [
      { en: 'Even small alcohol amounts add sedation and respiratory depression with benzodiazepines.', ar: 'حتى كميات كحول صغيرة تضيف تخديراً وتثبيط تنفس بنزوديازيبينات معاً.' },
      { en: 'Stopping suddenly when better risks withdrawal seizures after regular benzodiazepine use.', ar: 'إيقاف مفاجئ عند تحسن يخاطر تشنجات انسحاب بعد استخدام منتظم.' },
      { en: 'Correct — avoid alcohol and driving; sedation impairs reaction and judgement.', ar: 'صحيح — تجنب كحولاً وقيادة تخدير يضعف رد فعل وحكماً.' },
      { en: 'Doubling dose deepens dependence and sedation without treating anxiety causes themselves.', ar: 'مضاعفة جرعة تعمق اعتماداً وتخديراً دون علاج أسباب قلق بذاتها.' },
    ],
  },
  'q-L12-023-09': {
    vignette: { en: 'A patient requests repeat sleeping tablets month after month without review.', ar: 'مريض يطلب أقراص نوم متكررة شهراً بعد شهر دون مراجعة طبية.' },
    optionRationales: [
      { en: 'Years of use entrench dependence, tolerance and cognitive impairment in patients.', ar: 'سنوات استخدام ترسخ اعتماداً وتحملاً وضعفاً معرفياً لدى مرضى نوم.' },
      { en: 'Children need sleep hygiene and specialist assessment first, not hypnotic tablets.', ar: 'أطفال يحتاجون نظافة نوم وتقييماً متخصصاً أولاً لا أقراصاً منومة.' },
      { en: 'Daytime anxiety is not treated with night-time hypnotics causing next-day sedation.', ar: 'قلق نهاري لا يعالج منومات ليلية تسبب تخدير يوم تالٍ.' },
      { en: 'Correct — Z-drugs suit short-term insomnia only, with dependence and fall risks.', ar: 'صحيح — أدوية نوم تناسب أرقاً قصيراً فقط مخاطر اعتماد وسقوط.' },
    ],
  },
  'q-L12-023-10': {
    vignette: { en: 'Pacing and sweating, a patient demands an injection for anxiety now.', ar: 'مخطياً ومتعرقاً مريض يطالب حقنة قلق الآن في قسم الطوارئ.' },
    optionRationales: [
      { en: 'Correct — assess pain, withdrawal and physical causes before any sedation decision.', ar: 'صحيح — قيم ألماً وانسحاباً وأسباباً جسدية قبل أي قرار تخدير.' },
      { en: 'Immediate injection may mask hypoxia, sepsis, pain or withdrawal needing treatment.', ar: 'حقنة فورية قد تخفي نقص أكسجة أو إنتاناً أو ألماً.' },
      { en: 'Refusing and walking away abandons assessment and escalates distress and risk.', ar: 'رفض ومغادرة يهجران تقييماً ويصعدان ضيقاً وخطراً لدى مريض هائج.' },
      { en: 'Restraint before assessment increases injury and misses reversible physical causes entirely.', ar: 'تقييد قبل تقييم يزيد إصابة ويفوت أسباباً جسدية قابلة عكس.' },
    ],
  },
  'q-L12-023-11': {
    vignette: { en: 'Stopping long-term diazepam suddenly triggers a seizure at home this morning.', ar: 'إيقاف ديازيبام طويل فجأة يثير تشنجاً منزلاً هذا الصباح الباكر جداً.' },
    optionRationales: [
      { en: 'Full dose forever perpetuates dependence without a plan to taper safely.', ar: 'جرعة كاملة أبداً تديم اعتماداً دون خطة تناقص آمن تدريجياً.' },
      { en: 'Correct — treat seizure, then restart benzodiazepine with supervised gradual taper plan.', ar: 'صحيح — عالج تشنجاً ثم أعد بنزوديازيبين خطة تناقص تدريجي مشرف.' },
      { en: 'Giving nothing risks further withdrawal seizures and status epilepticus developing dangerously.', ar: 'إعطاء لا شيء يخاطر تشنجات انسحاب أخرى وحالة صرعية خطيرة.' },
      { en: 'Discharge after withdrawal seizure without taper planning invites recurrence at home.', ar: 'خروج بعد تشنج انسحاب دون تخطيط تناقص يدعو تكراراً منزلاً.' },
    ],
  },
  'q-L12-023-12': {
    vignette: { en: 'After lorazepam a patient breathes slowly and is hard to rouse.', ar: 'بعد لورازيبام مريض يتنفس ببطء وصعب إيقاظه من نومه العميق.' },
    optionRationales: [
      { en: 'Next dose deepens respiratory depression toward apnoea and death without intervention.', ar: 'جرعة تالية تعمق تثبيط تنفس نحو انقطاع نفس ووفاة دون تدخل.' },
      { en: 'Walking a heavily sedated patient risks falls and does not treat hypoventilation.', ar: 'مشي مريض مخدر بشدة يخاطر سقوطاً ولا يعالج نقص تهوية.' },
      { en: 'Correct — stop further doses, support airway and breathing, escalate urgently now.', ar: 'صحيح — أوقف جرعات أخرى وادعم هواء وتنفساً وصعد عاجلاً الآن.' },
      { en: 'Documentation alone watches respiratory depression progress without lifesaving support being given.', ar: 'توثيق وحده يراقب تثبيط تنفس يتقدم دون دعم منقذ حياة.' },
    ],
  },
  // quiz-NV-L12-024 — Electroconvulsive Therapy: Principles, Procedure and Nursing Care
  'q-L12-024-01': {
    vignette: { en: 'EEG monitoring times the induced seizure during an ECT treatment session.', ar: 'مراقبة تخطيط دماغ توقت تشنجاً مستحثاً أثناء جلسة علاج كهربائي.' },
    optionRationales: [
      { en: 'Correct — therapeutic ECT seizures are brief, usually under a minute monitored.', ar: 'صحيح — تشنجات علاج كهربائي علاجية قصيرة عادة دون دقيقة مراقبة.' },
      { en: 'That duration is prolonged seizure needing urgent termination and airway support.', ar: 'تلك مدة تشنج مطول يحتاج إنهاء عاجلاً ودعم هواء فورياً.' },
      { en: 'One second is too brief to count as an adequate therapeutic seizure.', ar: 'ثانية واحدة قصيرة جداً عد تشنجاً علاجياً كافياً فعالاً سريرياً.' },
      { en: 'Several minutes is prolonged and dangerous, not the therapeutic target duration.', ar: 'دقائق عدة مطولة وخطيرة لا مدة هدف علاجي مقصودة أبداً.' },
    ],
  },
  'q-L12-024-02': {
    vignette: { en: 'An anaesthetist prepares a patient before electrical stimulus is delivered safely.', ar: 'طبيب تخدير يحضر مريضاً قبل توصيل منبه كهربائي بأمان تام.' },
    optionRationales: [
      { en: 'Without anaesthesia, convulsions cause fractures, pain and severe psychological distress historically.', ar: 'دون تخدير تشنجات تسبب كسوراً وألماً وضيقاً نفسياً شديداً تاريخياً.' },
      { en: 'Correct — general anaesthesia with muscle relaxation prevents injury and distress.', ar: 'صحيح — تخدير عام بإرخاء عضلات يمنع إصابة وضيقاً نفسياً للمريض.' },
      { en: 'Local anaesthetic cannot prevent whole-body convulsive muscle contractions during induced seizure.', ar: 'مخدر موضعي لا يمنع تقلصات عضلية تشنجية جسم كامل أثناء.' },
      { en: 'Heavy sedation alone still allows injurious convulsions and awareness during stimulus.', ar: 'تخدير ثقيل وحده يسمح تشنجات مؤذية ووعياً أثناء منبه كهربائي.' },
    ],
  },
  'q-L12-024-03': {
    vignette: { en: 'A family asks how many ECT sessions a course usually involves.', ar: 'أسرة تسأل كم جلسة علاج كهربائي تتضمن دورة عادة بالمستشفى.' },
    optionRationales: [
      { en: 'Single session rarely produces sustained response in severe depressive illness treated.', ar: 'جلسة واحدة نادراً تنتج استجابة مستدامة مرض اكتئاب شديد معالج.' },
      { en: 'That many sessions far exceeds usual courses and cumulative cognitive effects.', ar: 'جلسات كثيرة تتجاوز دورات معتادة وتأثيرات معرفية تراكمية جانبية كثيراً.' },
      { en: 'Correct — a typical acute course runs six to twelve sessions total.', ar: 'صحيح — دورة حادة معتادة تجري ستاً لاثنتي عشرة جلسة إجمالاً.' },
      { en: 'Daily treatment for a year is not standard ECT practice anywhere.', ar: 'علاج يومي سنة ليس ممارسة علاج كهربائي قياسية أي مكان.' },
    ],
  },
  'q-L12-024-04': {
    vignette: { en: 'Medication review precedes ECT because some drugs block seizure induction therapeutically.', ar: 'مراجعة أدوية تسبق علاجاً كهربائياً لأن أدوية تحجب استحثاث تشنج علاجياً.' },
    optionRationales: [
      { en: 'Paracetamol does not raise seizure threshold or block ECT seizure induction.', ar: 'باراسيتامول لا يرفع عتبة تشنج أو يحجب استحثاث علاج كهربائي.' },
      { en: 'Insulin management matters fasting, but it does not raise seizure threshold.', ar: 'تدبير إنسولين يهم صياماً لكنه لا يرفع عتبة تشنج دماغي.' },
      { en: 'Antibiotics generally continue; they are not withheld for seizure threshold reasons.', ar: 'مضادات حيوية تستمر عموماً لا تحجب أسباب عتبة تشنج دماغي.' },
      { en: 'Correct — benzodiazepines raise seizure threshold and may prevent therapeutic seizure occurring.', ar: 'صحيح — بنزوديازيبينات ترفع عتبة تشنج وقد تمنع تشنجاً علاجياً يحدث.' },
    ],
  },
  'q-L12-024-05': {
    vignette: { en: 'Recovery nurses position a drowsy patient after ECT anaesthesia ends safely.', ar: 'ممرضات إفاقة يضعن مريضاً نعساناً بعد انتهاء تخدير علاج كهربائي.' },
    optionRationales: [
      { en: 'Correct — side position with airway monitoring protects against aspiration during recovery.', ar: 'صحيح — وضع جانبي بمراقبة هواء يحمي استنشاقاً أثناء إفاقة مريض.' },
      { en: 'Flat unsupported supine risks airway obstruction and aspiration while still drowsy.', ar: 'استلقاء مسطح غير مدعوم يخاطر انسداد هواء واستنشاقاً نعساناً بعد.' },
      { en: 'Immediate upright sitting risks falls before anaesthesia effects have fully worn.', ar: 'جلوس منتصب فوري يخاطر سقوطاً قبل زوال تأثيرات تخدير كاملاً.' },
      { en: 'Prone positioning obstructs airway observation and breathing assessment during recovery period.', ar: 'وضع منبطح يعيق ملاحظة هواء وتقييم تنفس أثناء فترة إفاقة.' },
    ],
  },
  'q-L12-024-06': {
    vignette: { en: 'Mid-course a patient forgets recent conversations and worries about permanent damage.', ar: 'منتصف دورة مريض ينسى محادثات حديثة ويقلق ضرراً دائماً دماغياً.' },
    optionRationales: [
      { en: 'Permanent blindness is not a recognised effect of modern ECT treatment.', ar: 'عمى دائم ليس تأثيراً معروفاً علاج كهربائي حديث آمن سريرياً.' },
      { en: 'Correct — short-term memory difficulty is common and usually improves over weeks.', ar: 'صحيح — صعوبة ذاكرة قصيرة شائعة وتتحسن عادة عبر أسابيع لاحقة.' },
      { en: 'Hair loss does not result from brief electrical stimulus under anaesthesia.', ar: 'تساقط شعر لا ينتج منبهاً كهربائياً قصيراً تحت تخدير عام.' },
      { en: 'Kidney failure is not a typical ECT complication in monitored practice.', ar: 'فشل كلوي ليس مضاعفة علاج كهربائي معتادة ممارسة مراقبة آمنة.' },
    ],
  },
  'q-L12-024-07': {
    vignette: { en: 'A severely depressed patient refuses food and fluids despite medication trials.', ar: 'مريض اكتئاب شديد يرفض طعاماً وسوائل رغم محاولات أدوية متعددة.' },
    optionRationales: [
      { en: 'Mild anxiety responds to therapy and medication; ECT risks outweigh benefits.', ar: 'قلق خفيف يستجيب علاجاً نفسياً ودواء مخاطر كهربائي تفوق فوائد.' },
      { en: 'Personality disorder alone is not an ECT indication without severe comorbidity.', ar: 'اضطراب شخصية وحده ليس استطباب علاج كهربائي دون مراضة شديدة.' },
      { en: 'Correct — severe psychotic depression with refusal to eat is classic indication.', ar: 'صحيح — اكتئاب ذهاني شديد برفض أكل استطباب كلاسيكي علاج كهربائي.' },
      { en: 'Insomnia alone never justifies anaesthesia and induced seizure treatment risks involved.', ar: 'أرق وحده لا يبرر أبداً تخديراً ومخاطر علاج تشنج مستحث.' },
    ],
  },
  'q-L12-024-08': {
    vignette: { en: 'A capable patient clearly refuses ECT after discussing risks and benefits.', ar: 'مريض قادر يرفض بوضوح علاجاً كهربائياً بعد مناقشة مخاطر وفوائد.' },
    optionRationales: [
      { en: 'Proceeding despite capable refusal breaches consent law and destroys therapeutic trust.', ar: 'مضي رغم رفض قادر يخرق قانون موافقة ويدمر ثقة علاجية.' },
      { en: 'Family cannot consent instead of a capable adult patient themselves legally.', ar: 'أسرة لا تستطيع موافقة بدلاً مريض بالغ قادر نفسه قانونياً.' },
      { en: 'Sedating to override refusal is coercive and unlawful without specific authority.', ar: 'تخدير لتجاوز رفض قسري وغير قانوني دون سلطة محددة رسمية.' },
      { en: 'Correct — respect refusal, explore concerns and discuss alternative treatment options together.', ar: 'صحيح — احترم رفضاً واستكشف مخاوف وناقش خيارات علاج بديلة معاً.' },
    ],
  },
  'q-L12-024-09': {
    vignette: { en: 'Muscle relaxant hides body convulsions, so seizure activity needs another measure.', ar: 'مرخي عضلات يخفي تشنجات جسم فنشاط تشنج يحتاج قياساً آخر دقيقاً.' },
    optionRationales: [
      { en: 'Correct — EEG records brain seizure while cuffed limb shows motor activity.', ar: 'صحيح — تخطيط دماغ يسجل تشنج دماغ وطرف مكفف يظهر حركة.' },
      { en: 'Anaesthetised patients cannot report seizure activity during ECT treatment session itself.', ar: 'مرضى مخدرون لا يستطيعون تقرير نشاط تشنج أثناء جلسة علاج.' },
      { en: 'Pupil size does not time cerebral seizure duration reliably during ECT.', ar: 'حجم حدقة لا يوقت مدة تشنج دماغي موثوقاً أثناء علاج.' },
      { en: 'Unmonitored seizures risk prolonged activity going undetected and untreated in recovery.', ar: 'تشنجات غير مراقبة تخاطر نشاطاً مطولاً غير مكتشف وغير معالج إفاقة.' },
    ],
  },
  'q-L12-024-10': {
    vignette: { en: 'Confused after ECT, a patient tries climbing off the recovery trolley.', ar: 'مشوشاً بعد علاج كهربائي مريض يحاول تسلق عربة إفاقة وحده.' },
    optionRationales: [
      { en: 'Four-limb restraint increases agitation and injury during brief post-ECT confusion period.', ar: 'تقييد أطراف أربعة يزيد هياجاً وإصابة فترة تشوش قصيرة بعد.' },
      { en: 'Correct — stay, orient gently, lower bed and redirect him safely.', ar: 'صحيح — ابق ووجه بلطف واخفض سريراً وأعد توجيهه بأمان.' },
      { en: 'Leaving risks falls from trolley while anaesthesia confusion persists after treatment.', ar: 'مغادرة تخاطر سقوطاً عربة بينما تشوش تخدير يستمر بعد علاج.' },
      { en: 'More anaesthetic deepens confusion and airway risk without treating brief disorientation.', ar: 'مخدر أكثر يعمق تشوشاً وخطر هواء دون علاج توهان قصير.' },
    ],
  },
  'q-L12-024-11': {
    vignette: { en: 'Films have frightened a patient who believes ECT damages the brain.', ar: 'أفلام أخافت مريضاً يعتقد علاجاً كهربائياً يدمر دماغه نهائياً دائماً.' },
    optionRationales: [
      { en: 'Agreeing damage is inaccurate and reinforces stigma preventing informed treatment choice.', ar: 'موافقة ضرر غير دقيقة وتعزز وصمة تمنع خيار علاج مستنير.' },
      { en: 'Changing subject leaves fear unanswered and consent discussion incomplete for patient.', ar: 'تغيير موضوع يترك خوفاً دون إجابة ومناقشة موافقة ناقصة مريضاً.' },
      { en: 'Correct — explain modern ECT safety and effectiveness honestly, inviting questions.', ar: 'صحيح — اشرح سلامة وفعالية علاج كهربائي حديث بصدق داعياً أسئلة.' },
      { en: 'Calling it punishment is false, cruel and destroys trust in team.', ar: 'تسميته عقاباً كاذبة وقاسية وتدمر ثقة فريق رعاية صحية كاملاً.' },
    ],
  },
  'q-L12-024-12': {
    vignette: { en: 'Depression lifts after ECT and discharge planning discusses preventing relapse soon.', ar: 'اكتئاب يرتفع بعد علاج كهربائي وتخطيط خروج يناقش منع انتكاس.' },
    optionRationales: [
      { en: 'ECT remains effective; relapse reflects underlying illness course without continuation treatment.', ar: 'علاج كهربائي يبقى فعالاً انتكاس يعكس مسار مرض دون استمرار.' },
      { en: 'Memory recovery does not require maintenance medication after successful ECT course.', ar: 'تعافي ذاكرة لا يتطلب دواء صيانة بعد دورة كهربائية ناجحة.' },
      { en: 'No law mandates maintenance treatment; clinical relapse prevention drives recommendation instead.', ar: 'لا قانون يفرض علاج صيانة منع انتكاس سريري يدفع توصية.' },
      { en: 'Correct — relapse is likely without continuation medication and follow-up after ECT.', ar: 'صحيح — انتكاس مرجح دون دواء استمرار ومتابعة بعد علاج كهربائي.' },
    ],
  },
  // quiz-NV-L12-025 — Cognitive Behavioural Therapy: Principles for Nursing Practice
  'q-L12-025-01': {
    vignette: { en: 'Two people face redundancy; one copes, one spirals into hopeless withdrawal.', ar: 'شخصان يواجهان تسريحاً واحد يتكيف وآخر ينهار انسحاباً يائساً عميقاً.' },
    optionRationales: [
      { en: 'Genetics influence vulnerability but do not maintain distress moment to moment.', ar: 'وراثة تؤثر قابلية لكنها لا تديم ضيقاً لحظة بلحظة يومياً.' },
      { en: 'Correct — interpretations of events and resulting behaviour maintain distress cycles.', ar: 'صحيح — تفسيرات أحداث وسلوك ناتج يديمان دورات ضيق نفسي مستمرة.' },
      { en: 'Bad luck is untestable and offers no changeable target for therapy.', ar: 'حظ سيئ غير قابل اختبار ولا يقدم هدفاً قابلاً تغييراً علاجياً.' },
      { en: 'Others actions matter, but personal meaning and responses sustain suffering longer.', ar: 'أفعال آخرين تهم لكن معنى شخصياً واستجابات تديم معاناة أطول.' },
    ],
  },
  'q-L12-025-02': {
    vignette: { en: 'A patient asks how long CBT usually lasts before committing weekly.', ar: 'مريض يسأل كم يدوم علاج معرفي سلوكي عادة قبل التزام.' },
    optionRationales: [
      { en: 'Two sessions allow assessment only, not skills practice and relapse prevention.', ar: 'جلستان تسمحان تقييماً فقط لا ممارسة مهارات ومنع انتكاس نفسي.' },
      { en: 'Five years contradicts structured, time-limited CBT design for most common disorders.', ar: 'خمس سنوات تناقض تصميم علاج معرفي منظماً محدوداً زمنياً اضطرابات شائعة.' },
      { en: 'Correct — typical CBT courses run twelve to twenty structured sessions total.', ar: 'صحيح — دورات علاج معرفي معتادة اثنتا عشرة لعشرين جلسة منظمة.' },
      { en: 'Unlimited therapy removes goals, review points and measurable progress from treatment.', ar: 'علاج غير محدود يزيل أهدافاً ونقاط مراجعة وتقدماً قابلاً قياساً.' },
    ],
  },
  'q-L12-025-03': {
    vignette: { en: 'A patient expects CBT to make every thought cheerful and positive.', ar: 'مريض يتوقع علاجاً معرفياً يجعل كل فكرة مبهجة وإيجابية دائماً.' },
    optionRationales: [
      { en: 'Constant happiness is unrealistic; normal sadness and anxiety remain human experiences.', ar: 'سعادة دائمة غير واقعية حزن وقلق طبيعيان يبقيان تجارب إنسانية.' },
      { en: 'Removing emotion is neither possible nor desirable for healthy functioning daily.', ar: 'إزالة انفعال غير ممكنة ولا مرغوبة أداء صحي يومي متوازن.' },
      { en: 'Avoidance maintains anxiety; CBT approaches problems with tested coping skills instead.', ar: 'تجنب يديم قلقاً علاج معرفي يقارب مشكلات مهارات تكيف مختبرة.' },
      { en: 'Correct — CBT aims accurate, balanced thinking rather than forced positive thinking.', ar: 'صحيح — علاج معرفي يهدف تفكيراً دقيقاً متوازناً لا إيجابياً قسرياً.' },
    ],
  },
  'q-L12-025-04': {
    vignette: { en: 'A minor headache becomes certain brain tumour in a patient mind.', ar: 'صداع بسيط يصبح ورم دماغ مؤكداً عقل مريض قلق جداً.' },
    optionRationales: [
      { en: 'Correct — catastrophising magnifies worst outcome beyond evidence available to the person.', ar: 'صحيح — تهويل يضخم أسوأ نتيجة تجاوز أدلة متاحة شخصاً قلقاً.' },
      { en: 'Good sleep protects mental health and is not a thinking distortion.', ar: 'نوم جيد يحمي صحة نفسية وليس تشوه تفكير معرفياً أبداً.' },
      { en: 'Regular exercise improves mood and is a healthy behaviour, not distortion.', ar: 'تمرين منتظم يحسن مزاجاً وسلوك صحي لا تشوه تفكير.' },
      { en: 'Balanced diet supports wellbeing and involves no distorted interpretation of events.', ar: 'حماية متوازنة تدعم عافية ولا تتضمن تفسيراً مشوهاً أحداث يومية.' },
    ],
  },
  'q-L12-025-05': {
    vignette: { en: 'Depression keeps a woman in bed waiting to feel motivated again.', ar: 'اكتئاب يبقي امرأة سريراً منتظرة تشعر دافعية مجدداً يوماً ما.' },
    optionRationales: [
      { en: 'Waiting for motivation maintains withdrawal because depression suppresses motivation itself first.', ar: 'انتظار دافعية يديم انسحاباً لأن اكتئاباً يكبح دافعية نفسها أولاً.' },
      { en: 'Correct — scheduling small valued activities breaks withdrawal; action precedes motivation return.', ar: 'صحيح — جدولة أنشطة صغيرة قيمة تكسر انسحاباً فعل يسبق دافعية.' },
      { en: 'Avoiding activity deepens anhedonia, deconditioning and hopeless thinking over time further.', ar: 'تجنب نشاط يعمق فقدان متعة وضعفاً وتفكيراً يائساً عبر زمن.' },
      { en: 'Caffeine may worsen anxiety and sleep without rebuilding rewarding daily routine.', ar: 'كافيين قد يفاقم قلقاً ونوماً دون إعادة بناء روتين مجزٍ.' },
    ],
  },
  'q-L12-025-06': {
    vignette: { en: 'A man fearing shops practises standing inside briefly with therapist support.', ar: 'رجل يخاف متاجر يمارس وقوفاً داخلها قصيراً بدعم معالج نفسي.' },
    optionRationales: [
      { en: 'Leaving at first fear teaches escape works and strengthens avoidance long-term.', ar: 'مغادرة أول خوف تعلم هروباً ينجح وتقوي تجنباً طويل أمد.' },
      { en: 'Total avoidance prevents learning feared catastrophe does not actually happen usually.', ar: 'تجنب كامل يمنع تعلم كارثة مخوفة لا تحدث فعلاً عادة.' },
      { en: 'Correct — staying until anxiety falls allows habituation and fear extinction learning.', ar: 'صحيح — بقاء حتى قلق ينخفض يسمح تعوداً وتعلم انطفاء خوف.' },
      { en: 'Alcohol becomes safety behaviour blocking extinction and creating dependence risk additionally.', ar: 'كحول يصبح سلوك سلامة يحجب انطفاء ويخلق خطر اعتماد إضافياً.' },
    ],
  },
  'q-L12-025-07': {
    vignette: { en: 'A patient insists colleagues all think she is completely incompetent always.', ar: 'مريضة تصر زملاء جميعاً يعتقدونها غير كفؤة تماماً دائماً أبداً.' },
    optionRationales: [
      { en: 'Dismissing worry invalidates feelings and never tests the thought accuracy together.', ar: 'رفض قلق يبطل مشاعر ولا يختبر دقة فكرة معاً أبداً.' },
      { en: 'Forced positivity replaces one distortion with another untested unrealistic thought pattern.', ar: 'إيجابية قسرية تستبدل تشوهاً آخر نمط فكرة غير واقعي مختبر.' },
      { en: 'Silence avoids examining thoughts that maintain distress between therapy sessions daily.', ar: 'صمت يتجنب فحص أفكار تديم ضيقاً بين جلسات علاج يومياً.' },
      { en: 'Correct — examining evidence for and against tests thought accuracy collaboratively.', ar: 'صحيح — فحص أدلة مع وضد يختبر دقة فكرة تعاونياً علاجياً.' },
    ],
  },
  'q-L12-025-08': {
    vignette: { en: 'Handwashing rituals consume hours for a patient with obsessive compulsive disorder.', ar: 'طقوس غسل يدين تستهلك ساعات مريض وسواس قهري شديد يومياً.' },
    optionRationales: [
      { en: 'Correct — response prevention blocks rituals like checking and handwashing after exposure.', ar: 'صحيح — منع استجابة يحجب طقوس فحص وغسل يدين بعد تعرض.' },
      { en: 'Insomnia uses stimulus control and sleep restriction, not ritual response prevention.', ar: 'أرق يستخدم ضبط منبه وتقييد نوم لا منع استجابة طقوس.' },
      { en: 'Psychosis treatment centres medication and psychosocial care, not compulsive ritual prevention.', ar: 'علاج ذهان يركز دواء ورعاية نفسية اجتماعية لا منع طقوس.' },
      { en: 'Pain management uses pacing and acceptance approaches rather than response prevention.', ar: 'تدبير ألم يستخدم تدرجاً وقبولاً لا منع استجابة طقوس قهرية.' },
    ],
  },
  'q-L12-025-09': {
    vignette: { en: 'Severe memory impairment prevents a patient retaining between-session CBT homework tasks.', ar: 'ضعف ذاكرة شديد يمنع مريضاً احتفاظ مهام علاج معرفي منزلية.' },
    optionRationales: [
      { en: 'Mild anxiety is a core CBT indication with strong evidence base.', ar: 'قلق خفيف استطباب علاج معرفي جوهري قاعدة أدلة قوية علمياً.' },
      { en: 'Correct — severe cognitive impairment or inability engage limits CBT effectiveness substantially.', ar: 'صحيح — ضعف معرفي شديد أو عجز مشاركة يحد فعالية علاج.' },
      { en: 'Good motivation enhances homework completion and outcomes rather than limiting therapy.', ar: 'دافعية جيدة تعزز إكمال واجب ونتائج لا تحد علاجاً نفسياً.' },
      { en: 'Stable housing supports attendance and practice, improving rather than limiting effectiveness.', ar: 'سكن مستقر يدعم حضوراً وممارسة محسناً لا محدداً فعالية علاج.' },
    ],
  },
  'q-L12-025-10': {
    vignette: { en: 'A patient repeatedly asks nurses confirm normal results every few minutes.', ar: 'مريض يسأل ممرضات متكرراً تأكيد نتائج طبيعية كل دقائق قليلة.' },
    optionRationales: [
      { en: 'Repeated reassurance relieves briefly then strengthens anxiety and reassurance-seeking cycle further.', ar: 'طمأنة متكررة تريح قصيراً ثم تقوي قلقاً ودورة طلب طمأنة.' },
      { en: 'Refusing speech is punitive and damages trust without teaching anxiety management.', ar: 'رفض كلام عقابي ويضر ثقة دون تعليم تدبير قلق نفسي.' },
      { en: 'Correct — inform once, explain reassurance cycle and agree a consistent plan.', ar: 'صحيح — أخبر مرة واشرح دورة طمأنة واتفق خطة متسقة دائماً.' },
      { en: 'Telling him stop worrying dismisses distress and offers no alternative strategy.', ar: 'إخباره توقف قلق يرفض ضيقاً ولا يقدم استراتيجية بديلة عملية.' },
    ],
  },
  'q-L12-025-11': {
    vignette: { en: 'A depressed man postpones walking until he feels better someday soon.', ar: 'رجل مكتئب يؤجل مشياً حتى يشعر تحسناً يوماً ما قريباً.' },
    optionRationales: [
      { en: 'Agreeing to wait lets depressive inertia maintain low mood and withdrawal.', ar: 'موافقة انتظار تدع خمول اكتئاب يديم مزاجاً منخفضاً وانسحاباً اجتماعياً.' },
      { en: 'Full programme overwhelms and sets up failure confirming hopeless beliefs further.', ar: 'برنامج كامل يثقل ويعد فشلاً يؤكد معتقدات يائسة أكثر لاحقاً.' },
      { en: 'Calling him lazy shames a symptom and destroys therapeutic alliance completely.', ar: 'تسميته كسولاً تخجل عرضاً وتدمر تحالفاً علاجياً تماماً دون فائدة.' },
      { en: 'Correct — action comes first; agree one small activity right now.', ar: 'صحيح — فعل يأتي أولاً اتفق نشاطاً صغيراً واحداً الآن فوراً.' },
    ],
  },
  'q-L12-025-12': {
    vignette: { en: 'A ward nurse supports a patient between formal CBT therapy sessions.', ar: 'ممرضة جناح تدعم مريضاً بين جلسات علاج معرفي رسمية أسبوعية.' },
    optionRationales: [
      { en: 'Correct — reinforce skills and plan; refer for formal CBT therapy delivery.', ar: 'صحيح — عزز مهارات وخطة أحل علاجاً معرفياً رسمياً متخصصاً مؤهلاً.' },
      { en: 'Untrained full therapy risks harm and exceeds nursing scope of practice.', ar: 'علاج كامل غير مدرب يخاطر ضرراً ويتجاوز نطاق ممارسة تمريض.' },
      { en: 'Prescribing sits outside this nursing CBT support role on the ward.', ar: 'وصف أدوية خارج دور دعم تمريض علاج معرفي جناحاً عادة.' },
      { en: 'Ignoring plan wastes between-session practice where CBT change actually consolidates daily.', ar: 'تجاهل خطة يهدر ممارسة بين جلسات حيث تغير يترسخ يومياً.' },
    ],
  },
};
