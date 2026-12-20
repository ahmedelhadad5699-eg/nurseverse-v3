/**
 * Phase 107 question depth, batch 107 — quiz-NV-L13-028 (Mental Health in the Community: Recovery and Social Inclusion), quiz-NV-L13-029 (Nutrition and Food Security in Population Health), quiz-NV-L13-030 (Cultural Competence in Community Care), quiz-NV-L13-031 (Telehealth in Community Nursing: Remote Assessment and Follow-Up), quiz-NV-L13-032 (Community-Based Participatory Approaches and Partnerships), quiz-NV-L13-033 (Health Policy and Advocacy for Population Health).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH107_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L13-028 — Mental Health in the Community: Recovery and Social Inclusion
  'q-L13-028-01': {
    vignette: { en: 'A man with schizophrenia wants part-time work despite occasional voices.', ar: 'رجل مصاب بالفصام يريد عملاً جزئياً رغم سماعه أصواتاً أحياناً.' },
    optionRationales: [
      { en: 'Waiting for total remission would postpone his own goals indefinitely.', ar: 'انتظار الشفاء التام من الأعراض يؤجل أهدافه الشخصية إلى أجل غير مسمى.' },
      { en: 'Correct — recovery means a meaningful life he defines, symptoms or not.', ar: 'صحيح — التعافي يعني حياة ذات معنى يحددها هو، بأعراض أو دونها.' },
      { en: 'Stopping medication abruptly risks relapse and is not recovery itself.', ar: 'إيقاف الدواء فجأة يخاطر بالانتكاس وليس هو التعافي نفسه.' },
      { en: 'Discharge is an administrative event, not a life he values.', ar: 'الخروج من الخدمة حدث إداري، لا حياة يقدرها الشخص نفسه.' },
    ],
  },
  'q-L13-028-02': {
    vignette: { en: 'A community patient on antipsychotics gains weight and never sees primary care.', ar: 'مريض مجتمع يتناول مضادات ذهان يزداد وزنه ولا يراجع الرعاية الأولية أبداً.' },
    optionRationales: [
      { en: 'Correct — metabolic and cardiovascular risk is missed and shortens lives greatly.', ar: 'صحيح — خطر الأيض والقلب يُغفل ويقصر الأعمار كثيراً لدى هؤلاء المرضى.' },
      { en: 'Colour blindness is unrelated to antipsychotic effects or early mortality.', ar: 'عمى الألوان لا علاقة له بآثار مضادات الذهان أو الوفاة المبكرة.' },
      { en: 'Seasonal allergy is minor beside preventable heart and metabolic disease.', ar: 'حساسية موسمية بسيطة بجانب أمراض قلب وأيض يمكن الوقاية منها.' },
      { en: 'Short sightedness does not explain the large mortality gap observed.', ar: 'قصر النظر لا يفسر فجوة الوفيات الكبيرة الملاحظة لدى هؤلاء المرضى.' },
    ],
  },
  'q-L13-028-03': {
    vignette: { en: 'A withdrawn patient hints life is pointless during a home visit.', ar: 'مريض منسحب يلمح أن الحياة بلا معنى أثناء زيارة منزلية.' },
    optionRationales: [
      { en: 'Avoidance leaves risk unknown; asking does not plant the idea.', ar: 'التجنب يترك الخطر مجهولاً، والسؤال المباشر لا يزرع الفكرة أبداً.' },
      { en: 'Correct — calm direct questions reveal thoughts, plans, means and past attempts.', ar: 'صحيح — أسئلة مباشرة هادئة تكشف الأفكار والخطط والوسائل والمحاولات السابقة.' },
      { en: 'Family may not know private thoughts or hidden preparations at all.', ar: 'قد لا تعرف الأسرة الأفكار الخاصة أو التحضيرات الخفية إطلاقاً.' },
      { en: 'A vague stress question lets serious intent stay completely hidden.', ar: 'سؤال غامض عن الضغط يترك النية الخطيرة مخفية تماماً عن الفريق.' },
    ],
  },
  'q-L13-028-04': {
    vignette: { en: 'When well, a woman agrees a written plan for future crises.', ar: 'عندما تكون بخير، تتفق امرأة على خطة مكتوبة لأزمات مستقبلية.' },
    optionRationales: [
      { en: 'Listing failures shames her and gives no usable step forward.', ar: 'سرد الإخفاقات يخجلها ولا يعطي أي خطوة عملية مفيدة للأمام.' },
      { en: 'Correct — warning signs, coping steps, contacts and destinations guide action early.', ar: 'صحيح — علامات تحذير وخطوات تكيف وجهات اتصال ووجهات توجه التصرف مبكراً.' },
      { en: 'Medication alone ignores coping, support people and urgent help routes.', ar: 'الدواء وحده يتجاهل التكيف وأشخاص الدعم وطرق المساعدة العاجلة المتاحة.' },
      { en: 'Holiday schedules do not help her at the moment of crisis.', ar: 'جداول إجازات الأطباء لا تساعدها في لحظة الأزمة نفسها إطلاقاً.' },
    ],
  },
  'q-L13-028-05': {
    vignette: { en: 'A team debates compulsory admission for a man refusing all support.', ar: 'فريق يناقش دخولاً إلزامياً لرجل يرفض كل أشكال الدعم المقدم.' },
    optionRationales: [
      { en: 'Coercion first destroys trust and often worsens future engagement badly.', ar: 'الإكراه أولاً يدمر الثقة وغالباً يسيء المشاركة المستقبلية كثيراً جداً.' },
      { en: 'Correct — lawful, last-resort, time-limited and reviewed when risk is otherwise unmanageable.', ar: 'صحيح — قانوني وملاذ أخير ومحدد زمنياً ومراجع عندما يتعذر تدبير الخطر.' },
      { en: 'Family views matter, but legal criteria and professionals decide detention.', ar: 'آراء الأسرة مهمة، لكن المعايير القانونية والمهنيين يقررون الاحتجاز العلاجي.' },
      { en: 'Staff convenience never justifies removing liberty and forcing treatment legally.', ar: 'راحة الطاقم لا تبرر أبداً سلب الحرية وفرض العلاج قانونياً.' },
    ],
  },
  'q-L13-028-06': {
    vignette: { en: 'A woman with bipolar disorder wants a real paid job again.', ar: 'امرأة مصابة باضطراب ثنائي القطب تريد وظيفة مدفوعة حقيقية مجدداً.' },
    optionRationales: [
      { en: 'Indefinite sheltered work rarely leads into competitive open employment later.', ar: 'العمل المحمي غير المحدد نادراً يقود إلى توظيف تنافسي مفتوح لاحقاً.' },
      { en: 'Correct — rapid placement in real workplaces with coaching has strongest evidence.', ar: 'صحيح — التوظيف السريع بأماكن عمل حقيقية مع تدريب له أقوى دليل.' },
      { en: 'Waiting for zero symptoms excludes most people who could work.', ar: 'انتظار انعدام الأعراض يستبعد معظم من يستطيعون العمل فعلاً بنجاح.' },
      { en: 'Benefits advice alone does not build skills, income or inclusion.', ar: 'نصيحة الإعانات وحدها لا تبني مهارات أو دخلاً أو اندماجاً اجتماعياً.' },
    ],
  },
  'q-L13-028-07': {
    vignette: { en: 'Parents house their adult son and feel exhausted and uninformed.', ar: 'والدان يسكنان ابنهما البالغ ويشعران بالإرهاق ونقص المعلومات اللازمة للدعم.' },
    optionRationales: [
      { en: 'Excluding main carers removes vital support and early warning knowledge.', ar: 'استبعاد مقدمي الرعاية الرئيسيين يزيل دعماً حيوياً ومعرفة تحذير مبكر.' },
      { en: 'Correct — families give most care and need support, respecting his privacy.', ar: 'صحيح — الأسر تقدم معظم الرعاية وتحتاج دعماً مع احترام خصوصيته.' },
      { en: 'Blaming families is inaccurate, stigmatising and damages working relationships badly.', ar: 'لوم الأسر غير دقيق وموصم ويدمر علاقات العمل العلاجية بشدة.' },
      { en: 'Carer exhaustion is common; respite and information prevent breakdown.', ar: 'إرهاق مقدمي الرعاية شائع، والراحة المؤقتة والمعلومات تمنع الانهيار الأسري.' },
    ],
  },
  'q-L13-028-08': {
    vignette: { en: 'Assessing risk, the nurse asks about any earlier suicide attempt.', ar: 'عند تقييم الخطر، تسأل الممرضة عن أي محاولة انتحار سابقة.' },
    optionRationales: [
      { en: 'Correct — a previous attempt is the strongest single predictor known.', ar: 'صحيح — محاولة سابقة هي أقوى مؤشر منفرد معروف لخطر الانتحار.' },
      { en: 'Living alone raises concern but predicts far less strongly alone.', ar: 'العيش وحيداً يرفع القلق لكنه يتنبأ بضعف أكبر بكثير وحده.' },
      { en: 'Job change is a stressor, not the strongest predictor overall.', ar: 'تغيير الوظيفة ضاغط نفسي، لا أقوى مؤشر إجمالاً لخطر الانتحار.' },
      { en: 'Age alone does not outweigh a history of previous attempts.', ar: 'العمر وحده لا يفوق تاريخ محاولات انتحار سابقة في التنبؤ.' },
    ],
  },
  'q-L13-028-09': {
    vignette: { en: 'A patient skips tablets because sedation ruins his morning shifts.', ar: 'مريض يتخطى الأقراص لأن التهدئة تفسد نوبات عمله الصباحية اليومية.' },
    optionRationales: [
      { en: 'Threats coerce briefly and teach concealment rather than honest discussion.', ar: 'التهديدات تكره مؤقتاً وتعلم الإخفاء بدل النقاش الصادق المفتوح معه.' },
      { en: 'Correct — tackling side effects and fitting reminders to his routine helps.', ar: 'صحيح — معالجة الآثار الجانبية وملاءمة التذكير لروتينه يساعدان على الالتزام.' },
      { en: 'Covert medication breaches trust and consent except rare legal circumstances.', ar: 'الدواء الخفي ينتهك الثقة والموافقة إلا بظروف قانونية نادرة جداً.' },
      { en: 'Long-acting injections suit some, but forcing everyone ignores individual preference.', ar: 'الحقن طويلة المفعول تناسب بعضهم، لكن فرضها على الجميع يتجاهل التفضيل.' },
    ],
  },
  'q-L13-028-10': {
    vignette: { en: 'Two similar patients diverge: one housed and working, one homeless.', ar: 'مريضان متشابهان يختلفان: واحد مسكن ويعمل، وآخر بلا مأوى.' },
    optionRationales: [
      { en: 'Bed numbers matter in crises but shape daily life less.', ar: 'عدد الأسرة مهم بالأزمات لكنه يشكل الحياة اليومية بدرجة أقل.' },
      { en: 'Correct — stable housing, connection and work strongly shape mental health.', ar: 'صحيح — سكن مستقر وروابط اجتماعية وعمل تشكل الصحة النفسية بقوة.' },
      { en: 'Clinic colour is cosmetic beside housing, income and belonging needs.', ar: 'لون العيادة تجميلي بجانب احتياجات السكن والدخل والانتماء الاجتماعي الأساسية.' },
      { en: 'Waiting room size barely influences recovery, relapse or daily functioning.', ar: 'حجم غرفة الانتظار بالكاد يؤثر بالتعافي أو الانتكاس أو الأداء.' },
    ],
  },
  'q-L13-028-11': {
    vignette: { en: 'After a medication switch, a regular attender vanishes from clinic.', ar: 'بعد تبديل دواء، يختفي مراجع منتظم من العيادة تماماً فجأة.' },
    optionRationales: [
      { en: 'Closing the file abandons someone possibly suffering new side effects.', ar: 'إغلاق الملف يهجر شخصاً ربما يعاني آثاراً جانبية جديدة مؤلمة.' },
      { en: 'Correct — active outreach uncovers side effects and practical barriers early.', ar: 'صحيح — التواصل النشط يكشف الآثار الجانبية والعوائق العملية مبكراً جداً.' },
      { en: 'A warning letter sounds punitive and rarely explains the absence.', ar: 'خطاب تحذير يبدو عقابياً ونادراً يفسر سبب الغياب الحقيقي للمريض.' },
      { en: 'Forcing attendance through family damages autonomy and therapeutic trust badly.', ar: 'فرض الحضور عبر الأسرة يضر الاستقلالية والثقة العلاجية بشدة كبيرة.' },
    ],
  },
  'q-L13-028-12': {
    vignette: { en: 'An employee with depression needs later starts during bad weeks.', ar: 'موظف مصاب بالاكتئاب يحتاج بدء عمل متأخراً أثناء أسابيع صعبة.' },
    optionRationales: [
      { en: 'Secrecy may protect privacy but leaves barriers completely unchanged daily.', ar: 'السرية قد تحمي الخصوصية لكنها تترك العوائق دون تغيير يومياً.' },
      { en: 'Correct — reasonable adjustments keep him employed and challenge exclusion directly.', ar: 'صحيح — تعديلات معقولة تبقيه موظفاً وتتحدى الإقصاء مباشرة في العمل.' },
      { en: 'Avoiding work deepens isolation, poverty and loss of confidence further.', ar: 'تجنب العمل يعمق العزلة والفقر وفقدان الثقة بالنفس أكثر فأكثر.' },
      { en: 'Ignoring discrimination lets unfair practice continue unchallenged at his workplace.', ar: 'تجاهل التمييز يترك ممارسة ظالمة تستمر دون تحدٍ بمكان عمله.' },
    ],
  },
  // quiz-NV-L13-029 — Nutrition and Food Security in Population Health
  'q-L13-029-01': {
    vignette: { en: 'A mother sometimes cannot afford enough nutritious food for children.', ar: 'أم أحياناً لا تستطيع شراء غذاء مغذٍ كافٍ لأطفالها الصغار.' },
    optionRationales: [
      { en: 'Overeating is different; insecurity concerns uncertain access to adequate food.', ar: 'الإفراط بالأكل مختلف، فانعدام الأمن يتعلق بوصول غير مؤكد لغذاء كافٍ.' },
      { en: 'Correct — limited or uncertain access to safe nutritious food defines it.', ar: 'صحيح — وصول محدود أو غير مؤكد لغذاء آمن مغذٍ يعرفه.' },
      { en: 'Disliking vegetables is preference, not lack of access or money.', ar: 'كره الخضروات تفضيل شخصي، لا نقص وصول أو مال متاح.' },
      { en: 'Distance matters only when it limits obtaining adequate nutritious food.', ar: 'المسافة تهم فقط عندما تحد الحصول على غذاء مغذٍ كافٍ.' },
    ],
  },
  'q-L13-029-02': {
    vignette: { en: 'A clinic wants to find hungry families without embarrassing them.', ar: 'عيادة تريد اكتشاف أسر جائعة دون إحراجها أمام الآخرين أبداً.' },
    optionRationales: [
      { en: 'Shame keeps hunger hidden; waiting misses most affected families entirely.', ar: 'الخجل يخفي الجوع، والانتظار يفوت معظم الأسر المتأثرة تماماً دائماً.' },
      { en: 'Correct — a direct validated screening question detects it reliably and quickly.', ar: 'صحيح — سؤال فحص مباشر معتمد يكشفه بموثوقية وسرعة في العيادة.' },
      { en: 'Weight can be high, low or normal during food insecurity.', ar: 'الوزن قد يكون مرتفعاً أو منخفضاً أو طبيعياً أثناء انعدام الأمن.' },
      { en: 'Postcode guesses risk and misses hungry households in affluent areas.', ar: 'الرمز البريدي يخمن الخطر ويفوت أسراً جائعة بمناطق غنية أيضاً.' },
    ],
  },
  'q-L13-029-03': {
    vignette: { en: 'A low-income neighbourhood has both child obesity and empty cupboards.', ar: 'حي منخفض الدخل فيه سمنة أطفال وخزائن مطبخ فارغة معاً.' },
    optionRationales: [
      { en: 'Knowledge is rarely main issue when healthy food is unaffordable.', ar: 'المعرفة نادراً المشكلة الرئيسية عندما يتعذر شراء الغذاء الصحي أصلاً.' },
      { en: 'Correct — cheapest calories are energy-dense processed foods, driving weight gain.', ar: 'صحيح — أرخص السعرات أغذية مصنعة كثيفة الطاقة تدفع زيادة الوزن.' },
      { en: 'Blaming exercise choice ignores unsafe streets, time and exhaustion realities.', ar: 'لوم اختيار الرياضة يتجاهل شوارع غير آمنة ووقتاً وإرهاقاً واقعياً.' },
      { en: 'Irregular cheap calories can increase weight despite periods of hunger.', ar: 'سعرات رخيصة غير منتظمة قد تزيد الوزن رغم فترات جوع.' },
    ],
  },
  'q-L13-029-04': {
    vignette: { en: 'A family budget barely covers rent, transport and basic groceries.', ar: 'ميزانية أسرة بالكاد تغطي الإيجار والمواصلات والبقالة الأساسية الضرورية اليومية.' },
    optionRationales: [
      { en: 'Imported lean meat daily is unaffordable and therefore useless advice.', ar: 'لحم مستورد قليل الدهن يومياً غير ميسور وبالتالي نصيحة عديمة الجدوى.' },
      { en: 'Correct — lentils, beans and seasonal vegetables are affordable, local and nutritious.', ar: 'صحيح — عدس وفول وخضروات موسمية ميسورة ومحلية ومغذية للأسرة كلها.' },
      { en: 'Skipping meals worsens health and is not a nutrition plan.', ar: 'تخطي الوجبات يسيء الصحة وليس خطة تغذية سليمة لأي أسرة.' },
      { en: 'Supplements cannot replace energy, protein and fibre from real food.', ar: 'المكملات لا تستبدل الطاقة والبروتين والألياف من غذاء حقيقي كامل.' },
    ],
  },
  'q-L13-029-05': {
    vignette: { en: 'An antenatal clinic screens diets where meat is rarely affordable.', ar: 'عيادة حمل تفحص أنظمة غذائية حيث اللحم نادراً ما يُشترى.' },
    optionRationales: [
      { en: 'Correct — pregnancy and childhood growth sharply raise iron needs daily.', ar: 'صحيح — الحمل ونمو الطفولة يرفعان احتياج الحديد بشدة كل يوم.' },
      { en: 'Older men need investigation if anaemic, but risk is lower.', ar: 'رجال أكبر سناً يحتاجون فحصاً إن أصيبوا بفقر دم، لكن الخطر أقل.' },
      { en: 'Office work itself does not raise iron requirements like growth.', ar: 'عمل المكتب نفسه لا يرفع احتياج الحديد مثل النمو السريع.' },
      { en: 'Athletes may lose iron, yet pregnancy and growth dominate risk.', ar: 'رياضيون قد يفقدون حديداً، لكن الحمل والنمو يهيمنان على الخطر.' },
    ],
  },
  'q-L13-029-06': {
    vignette: { en: 'A mother has no fridge, no fuel and three hungry children.', ar: 'أم بلا ثلاجة ولا وقود ولديها ثلاثة أطفال جائعين اليوم.' },
    optionRationales: [
      { en: 'Fresh meat without cold storage spoils and risks food poisoning.', ar: 'لحم طازج دون تبريد يفسد ويخاطر بتسمم غذائي خطير للأطفال.' },
      { en: 'Correct — community kitchen plus shelf-stable affordable foods match her reality.', ar: 'صحيح — مطبخ مجتمعي وأغذية ثابتة ميسورة تناسب واقعها المعيشي تماماً.' },
      { en: 'Telling her to buy appliances ignores why she lacks them.', ar: 'إخبارها بشراء أجهزة يتجاهل سبب افتقارها إليها أصلاً في منزلها.' },
      { en: 'Raw vegetables alone lack energy and protein children need daily.', ar: 'خضروات نيئة وحدها تفتقر طاقة وبروتيناً يحتاجه الأطفال يومياً للنمو.' },
    ],
  },
  'q-L13-029-07': {
    vignette: { en: 'Most salt in a city comes from bread and processed food.', ar: 'معظم ملح مدينة يأتي من الخبز والأغذية المصنعة الجاهزة يومياً.' },
    optionRationales: [
      { en: 'Individual advice reaches few and cannot change manufactured food composition.', ar: 'نصيحة فردية تصل قلة ولا تستطيع تغيير تركيب غذاء مصنع.' },
      { en: 'Correct — reformulating staples shifts whole-population intake without individual effort daily.', ar: 'صحيح — إعادة تركيب الأساسيات تحرك استهلاك السكان دون جهد فردي.' },
      { en: 'Removing table salt misses hidden salt already inside processed foods.', ar: 'إزالة ملح المائدة تفوت ملحاً مخفياً داخل أغذية مصنعة أصلاً.' },
      { en: 'Labels help some shoppers but leave product recipes unchanged overall.', ar: 'ملصقات تساعد بعض متسوقين لكنها تترك وصفات منتجات دون تغيير.' },
    ],
  },
  'q-L13-029-08': {
    vignette: { en: 'A father admits going whole days without eating for money.', ar: 'أب يعترف بقضاء أيام كاملة دون أكل بسبب نقص المال.' },
    optionRationales: [
      { en: 'Repetitive meals suggest limited choice, not necessarily severe hunger yet.', ar: 'وجبات متكررة تشير خياراً محدوداً، لا جوعاً شديداً بالضرورة بعد.' },
      { en: 'Correct — skipping meals or whole-day hunger from money marks severity.', ar: 'صحيح — تخطي وجبات أو جوع يوم كامل للمال علامة شدة.' },
      { en: 'Weekly vegetable buying shows some access, not severe deprivation itself.', ar: 'شراء خضروات أسبوعياً يظهر وصولاً ما، لا حرماناً شديداً نفسه.' },
      { en: 'Cooking at home says nothing about adequacy or skipped meals.', ar: 'طبخ منزلي لا يقول شيئاً عن كفاية أو وجبات متخطاة.' },
    ],
  },
  'q-L13-029-09': {
    vignette: { en: 'One school has underweight and overweight children side by side.', ar: 'مدرسة واحدة فيها أطفال ناقصو وزن وزائدو وزن جنباً لجنب.' },
    optionRationales: [
      { en: 'Weight-loss only ignores undernutrition and stigmatises heavier children unfairly too.', ar: 'إنقاص وزن فقط يتجاهل نقص تغذية ويوصم أطفالاً أثقل ظلماً أيضاً.' },
      { en: 'Correct — fresh school meals, education and activity space help both.', ar: 'صحيح — وجبات مدرسية طازجة وتعليم ومساحة نشاط تساعد الطرفين معاً.' },
      { en: 'Sugary drinks add empty calories and worsen dental and metabolic health.', ar: 'مشروبات سكرية تضيف سعرات فارغة وتسيء صحة أسنان وأيض أطفال.' },
      { en: 'Vitamin pills cannot fix poor meals or inactivity at school.', ar: 'حبوب فيتامين لا تصلح وجبات رديئة أو خمولاً في المدرسة.' },
    ],
  },
  'q-L13-029-10': {
    vignette: { en: 'Iodised salt reaches villages where diets lack iodine naturally daily.', ar: 'ملح مدعم باليود يصل قرى تفتقر أنظمتها اليود طبيعياً يومياً.' },
    optionRationales: [
      { en: 'Preferences need not change; the staple people already use changes.', ar: 'لا حاجة لتغيير تفضيلات، فالغذاء الأساسي المستخدم أصلاً هو المتغير.' },
      { en: 'Correct — micronutrients in widely eaten staples reach people without behaviour change.', ar: 'صحيح — مغذيات دقيقة بأساسيات واسعة الأكل تصل الناس دون تغيير سلوك.' },
      { en: 'Fortification supplements diet quality; it never replaces balanced meals overall.', ar: 'التدعيم يكمل جودة نظام، ولا يستبدل أبداً وجبات متوازنة إجمالاً.' },
      { en: 'Cheapness helps, but passive population reach explains its effectiveness mainly.', ar: 'الرخص يساعد، لكن الوصول السلبي للسكان يفسر فعاليته أساساً هنا.' },
    ],
  },
  'q-L13-029-11': {
    vignette: { en: 'A man with diabetes cannot afford marketed diabetic food products.', ar: 'رجل مصاب بالسكري لا يستطيع شراء منتجات غذائية مسوقة للسكري.' },
    optionRationales: [
      { en: 'Special products are costly and usually unnecessary for good control.', ar: 'منتجات خاصة مكلفة وغالباً غير ضرورية لضبط جيد لسكر الدم.' },
      { en: 'Correct — affordable staples plus food-resource referral make management realistic daily.', ar: 'صحيح — أساسيات ميسورة وإحالة لموارد غذاء تجعلان التدبير واقعياً يومياً.' },
      { en: 'Eating less overall alone risks hunger and ignores food quality.', ar: 'أكل أقل إجمالاً وحده يخاطر بجوع ويتجاهل جودة الغذاء المتاح.' },
      { en: 'Discharge abandons him for poverty, not for a clinical reason.', ar: 'إنهاء الرعاية يهجره بسبب الفقر، لا لسبب سريري مقبول أبداً.' },
    ],
  },
  'q-L13-029-12': {
    vignette: { en: 'An estate has no fresh-food shop and buses rarely run there.', ar: 'حي سكني بلا متجر غذاء طازج وحافلات نادراً ما تصله.' },
    optionRationales: [
      { en: 'Opening a supermarket exceeds nursing role, capital and authority available.', ar: 'فتح متجر كبير يتجاوز دور التمريض ورأس مال وسلطة متاحة.' },
      { en: 'Correct — documenting the gap and advocating mobile markets uses nursing influence.', ar: 'صحيح — توثيق الفجوة ومناصرة أسواق متنقلة يستخدم تأثير التمريض المجتمعي.' },
      { en: 'Moving home is unrealistic and blames residents for planning failures.', ar: 'الانتقال من منزل غير واقعي ويلوم سكاناً على إخفاقات تخطيط.' },
      { en: 'Food access shapes health directly, so it is nursing business.', ar: 'وصول لغذاء يشكل الصحة مباشرة، فهو من شأن التمريض فعلاً.' },
    ],
  },
  // quiz-NV-L13-030 — Cultural Competence in Community Care
  'q-L13-030-01': {
    vignette: { en: 'A nurse meets a family whose customs she knows little about.', ar: 'ممرضة تقابل أسرة تعرف القليل عن عاداتها وتقاليدها الثقافية اليومية.' },
    optionRationales: [
      { en: 'Memorised group facts invite stereotyping the individual in front of you.', ar: 'حقائق مجموعات محفوظة تدعو لتنميط الفرد الموجود أمامك في الرعاية.' },
      { en: 'Correct — self-awareness, knowledge, adaptable skill and humility together form competence.', ar: 'صحيح — وعي ذاتي ومعرفة ومهارة قابلة للتكيف وتواضع تشكل الكفاءة.' },
      { en: 'Languages help, but competence also needs awareness, humility and adaptation.', ar: 'لغات تساعد، لكن الكفاءة تحتاج أيضاً وعياً وتواضعاً وتكيفاً عملياً.' },
      { en: 'Identical treatment ignores differing needs, beliefs and barriers to care.', ar: 'معاملة متماثلة تتجاهل احتياجات ومعتقدات وعوائق رعاية مختلفة بين الناس.' },
    ],
  },
  'q-L13-030-02': {
    vignette: { en: 'A patient explains illness through faith, family and past experience.', ar: 'مريض يفسر مرضه عبر الإيمان والأسرة وتجربة ماضية شخصية مؤلمة.' },
    optionRationales: [
      { en: 'Nationality cannot tell you this person individual explanatory model today.', ar: 'جنسية لا تستطيع إخبارك بنموذج تفسير هذا الشخص الفردي اليوم.' },
      { en: 'Correct — asking what he thinks and what helps reveals his model.', ar: 'صحيح — سؤال ما يعتقده وما يساعده يكشف نموذجه التفسيري الخاص.' },
      { en: 'Reading about religion gives background, never his personal interpretation itself.', ar: 'قراءة عن دين تعطي خلفية، لا تفسيره الشخصي نفسه أبداً.' },
      { en: 'Relatives may differ and speaking over him undermines his voice.', ar: 'أقارب قد يختلفون والتكلم فوقه يقوض صوته في قرارات رعايته.' },
    ],
  },
  'q-L13-030-03': {
    vignette: { en: 'A man attributes diabetes to evil eye and wants insulin stopped.', ar: 'رجل ينسب السكري لعين حاسدة ويريد إيقاف الإنسولين تماماً الآن.' },
    optionRationales: [
      { en: 'Stopping insulin risks dangerous hyperglycaemia and possible life-threatening emergency soon.', ar: 'إيقاف إنسولين يخاطر بارتفاع سكر خطير وطارئ مهدد للحياة قريباً.' },
      { en: 'Correct — explore and respect belief while negotiating safe insulin continuation.', ar: 'صحيح — استكشف واحترم معتقداً مع تفاوض استمرار إنسولين آمن معه.' },
      { en: 'Mocking belief humiliates him and drives him away from care.', ar: 'سخرية من معتقد تهينه وتدفعه بعيداً عن الرعاية الصحية كلها.' },
      { en: 'Discharge abandons a solvable conflict and leaves risk unmanaged entirely.', ar: 'إنهاء رعاية يهجر نزاعاً قابلاً للحل ويترك خطراً غير مدار.' },
    ],
  },
  'q-L13-030-04': {
    vignette: { en: 'A woman needs an interpreter for a sensitive gynaecology discussion today.', ar: 'امرأة تحتاج مترجماً لنقاش نسائي حساس اليوم في العيادة المجتمعية.' },
    optionRationales: [
      { en: 'Children lack vocabulary, neutrality and protection from distressing adult content.', ar: 'أطفال يفتقرون مفردات وحياداً وحماية من محتوى بالغين مؤلم نفسياً.' },
      { en: 'Correct — trained interpreter plus direct address protects accuracy and dignity.', ar: 'صحيح — مترجم مدرب ومخاطبة مباشرة يحميان الدقة والكرامة معاً دائماً.' },
      { en: 'Neighbours breach confidentiality and may filter embarrassing details inaccurately often.', ar: 'جيران ينتهكون سرية وقد يصفون تفاصيل محرجة بغير دقة غالباً.' },
      { en: 'Talking about her to interpreter excludes her from own consultation.', ar: 'تكلم عنها للمترجم يستبعدها من استشارتها الصحية الخاصة بها تماماً.' },
    ],
  },
  'q-L13-030-05': {
    vignette: { en: 'An intimate examination is planned during a community clinic visit.', ar: 'فحص حميم مخطط أثناء زيارة عيادة مجتمعية لمريضة جديدة اليوم.' },
    optionRationales: [
      { en: 'Water offers are routine comfort, not a culturally sensitive preference.', ar: 'عروض ماء راحة روتينية، لا تفضيل حساس ثقافياً يحتاج سؤالاً.' },
      { en: 'Correct — ask about same-gender clinician preference rather than assuming either way.', ar: 'صحيح — اسأل عن تفضيل طبيب نفس الجنس بدل افتراض أي اتجاه.' },
      { en: 'Pain assessment is universal clinical duty, not cultural preference enquiry.', ar: 'تقييم ألم واجب سريري شامل، لا استفسار تفضيل ثقافي خاص.' },
      { en: 'Language need is practical access, identified for interpreting, not preference.', ar: 'حاجة لغة وصول عملي يحدد للترجمة، لا تفضيل ثقافي شخصي.' },
    ],
  },
  'q-L13-030-06': {
    vignette: { en: 'Parents mention planned genital cutting for their young daughter soon.', ar: 'والدان يذكران ختاناً تناسلياً مخططاً لابنتهما الصغيرة قريباً في المنزل.' },
    optionRationales: [
      { en: 'Traditional food preference is harmless and deserves respectful accommodation daily.', ar: 'تفضيل غذاء تقليدي غير ضار ويستحق تكييفاً محترماً كل يوم.' },
      { en: 'Correct — genital cutting is child harm requiring safeguarding action regardless explanation.', ar: 'صحيح — قطع تناسلي أذى طفل يتطلب حماية بغض النظر عن تفسير.' },
      { en: 'Family prayer is protected practice, not a safeguarding concern itself.', ar: 'صلاة أسرة ممارسة محمية، لا قلق حماية بحد ذاتها أبداً.' },
      { en: 'Another language needs interpreting support, not child protection intervention alone.', ar: 'لغة أخرى تحتاج دعم ترجمة، لا تدخل حماية طفل وحده.' },
    ],
  },
  'q-L13-030-07': {
    vignette: { en: 'Missed appointments are blamed on culture before checking bus fares.', ar: 'مواعيد فائتة تُلام عليها الثقافة قبل فحص أجرة الحافلات أصلاً.' },
    optionRationales: [
      { en: 'Offence can occur, but practical misdiagnosis is the core harm.', ar: 'إساءة قد تحدث، لكن تشخيصاً عملياً خاطئاً هو الضرر الأساسي.' },
      { en: 'Correct — cultural labelling obscures poverty, language and access barriers driving problems.', ar: 'صحيح — وسم ثقافي يحجب فقراً ولغة وعوائق وصول تدفع مشكلات.' },
      { en: 'Culture can influence behaviour; error is over-attributing without checking causes.', ar: 'ثقافة قد تؤثر سلوكاً، والخطأ إفراط نسبة دون فحص أسباب.' },
      { en: 'Time cost is minor beside missing transport, cost or interpreting.', ar: 'كلفة وقت بسيطة بجانب فقدان مواصلات أو مال أو ترجمة.' },
    ],
  },
  'q-L13-030-08': {
    vignette: { en: 'A leaflet about wound care is prepared for migrant families locally.', ar: 'نشرة عناية جروح تُعد لأسر مهاجرة محلياً بلغتها الأم المفضلة.' },
    optionRationales: [
      { en: 'Word-for-word machine translation often garbles meaning and cultural appropriateness badly.', ar: 'ترجمة آلية حرفية غالباً تشوه معنى وملاءمة ثقافية بشدة كبيرة.' },
      { en: 'Correct — adapted translation, pictures and plain language make materials usable.', ar: 'صحيح — ترجمة مكيفة وصور ولغة بسيطة تجعل مواد قابلة للاستخدام.' },
      { en: 'Local-language only excludes precisely the families the leaflet should reach.', ar: 'لغة محلية فقط تستبعد تحديداً أسراً يجب أن تصلها النشرة.' },
      { en: 'Relative reading aloud risks errors, embarrassment and lost privacy repeatedly.', ar: 'قراءة قريب بصوت عالٍ تخاطر بأخطاء وإحراج وفقدان خصوصية متكرراً.' },
    ],
  },
  'q-L13-030-09': {
    vignette: { en: 'A nurse is unsure how fasting affects a patient medication routine.', ar: 'ممرضة غير متأكدة كيف يؤثر صيام بروتين دواء مريض يومياً.' },
    optionRationales: [
      { en: 'Claiming total cultural knowledge is arrogance and usually inaccurate too.', ar: 'ادعاء معرفة ثقافية كاملة غرور وغالباً غير دقيق أيضاً دائماً.' },
      { en: 'Correct — admitting limits and asking what matters demonstrates cultural humility.', ar: 'صحيح — اعتراف بحدود وسؤال ما يهم يظهر تواضعاً ثقافياً حقيقياً.' },
      { en: 'Avoidance leaves important preferences unknown and care poorly fitted daily.', ar: 'تجنب يترك تفضيلات مهمة مجهولة ورعاية غير ملائمة يومياً للمريض.' },
      { en: 'Handing over avoids learning and may feel like rejection personally.', ar: 'تسليم لزميل يتجنب تعلماً وقد يبدو رفضاً شخصياً للمريض نفسه.' },
    ],
  },
  'q-L13-030-10': {
    vignette: { en: 'A woman requests a female clinician and her sister present.', ar: 'امرأة تطلب طبيبة أنثى وحضور أختها أثناء الفحص السريري اليوم.' },
    optionRationales: [
      { en: 'Harmful practices remain unacceptable however strongly tradition is invoked locally.', ar: 'ممارسات ضارة تبقى غير مقبولة مهما استُدعي تقليد محلي بقوة.' },
      { en: 'Correct — female clinician and family presence respect preference without compromising safety.', ar: 'صحيح — طبيبة وحضور أسرة يحترمان تفضيلاً دون مساس بالسلامة أبداً.' },
      { en: 'Consent is a legal and ethical requirement, never culturally optional.', ar: 'موافقة متطلب قانوني وأخلاقي، لا خيار ثقافي أبداً في الرعاية.' },
      { en: 'Withholding information violates her right to know and decide herself.', ar: 'حجب معلومات ينتهك حقها بمعرفة واتخاذ قرار بنفسها شخصياً دائماً.' },
    ],
  },
  'q-L13-030-11': {
    vignette: { en: 'Sons beg staff not to tell their mother her cancer diagnosis.', ar: 'أبناء يتوسلون طاقماً ألا يخبر أمهم بتشخيص سرطانها الجديد المؤلم.' },
    optionRationales: [
      { en: 'Immediate agreement surrenders her right to information and treatment decisions.', ar: 'موافقة فورية تسلم حقها بمعلومات وقرارات علاج تخصها هي شخصياً.' },
      { en: 'Correct — explore concern, explain duty to her, negotiate acceptable sharing route.', ar: 'صحيح — استكشف قلقاً واشرح واجباً نحوها وتفاوض طريق مشاركة مقبولاً.' },
      { en: 'Blunt disclosure without discussion may traumatise her and family relationships.', ar: 'إفصاح فظ دون نقاش قد يصدمها وعلاقات أسرتها بشدة كبيرة.' },
      { en: 'Refusing family conversation loses allies who can support disclosure gently.', ar: 'رفض حديث أسرة يفقد حلفاء يستطيعون دعم إفصاح بلطف وهدوء.' },
    ],
  },
  'q-L13-030-12': {
    vignette: { en: 'After a tense interpreted visit, a nurse reflects with her supervisor.', ar: 'بعد زيارة مترجمة متوترة، تتأمل ممرضة مع مشرفتها المهنية بهدوء.' },
    optionRationales: [
      { en: 'Reflection is learning, not a formal complaint mechanism for patients.', ar: 'تأمل تعلم مهني، لا آلية شكوى رسمية للمرضى في الخدمة.' },
      { en: 'Correct — surfacing own assumptions improves the next cross-cultural interaction noticeably.', ar: 'صحيح — إظهار افتراضات ذاتية يحسن تفاعلاً ثقافياً تالياً بشكل ملحوظ.' },
      { en: 'Reflection complements supervision; it never replaces external professional oversight entirely.', ar: 'تأمل يكمل إشرافاً، ولا يستبدل أبداً رقابة مهنية خارجية كلياً.' },
      { en: 'Blaming patient defeats reflection purpose and hides nurse own assumptions.', ar: 'لوم مريض يهزم غرض تأمل ويخفي افتراضات ممرضة نفسها تماماً.' },
    ],
  },
  // quiz-NV-L13-031 — Telehealth in Community Nursing: Remote Assessment and Follow-Up
  'q-L13-031-01': {
    vignette: { en: 'A clinic triages video slots for stable reviews and emergencies.', ar: 'عيادة تفرز مواعيد فيديو لمراجعات مستقرة وحالات طارئة مختلفة اليوم.' },
    optionRationales: [
      { en: 'Undifferentiated chest pain needs urgent examination, monitoring and immediate treatment access.', ar: 'ألم صدر غير مشخص يحتاج فحصاً عاجلاً ومراقبة وعلاجاً فورياً.' },
      { en: 'Correct — stable chronic disease review and follow-up suit remote contact well.', ar: 'صحيح — مراجعة مرض مزمن مستقر ومتابعته تناسب تواصلاً عن بعد.' },
      { en: 'New neurological deficit needs hands-on examination and emergency pathway activation.', ar: 'عجز عصبي جديد يحتاج فحصاً مباشراً وتفعيل مسار طوارئ فوري.' },
      { en: 'Suspected fracture needs palpation, imaging and splinting in person promptly.', ar: 'كسر مشتبه يحتاج جساً وتصويراً وتجبيراً حضورياً بسرعة مناسبة دائماً.' },
    ],
  },
  'q-L13-031-02': {
    vignette: { en: 'By video, a nurse can see breathing but not feel abdomen.', ar: 'عبر فيديو، ممرضة ترى تنفساً لكن لا تستطيع جس بطن.' },
    optionRationales: [
      { en: 'History taking works well remotely when questions are structured carefully.', ar: 'أخذ تاريخ يعمل جيداً عن بعد عندما تُنظم أسئلة بعناية.' },
      { en: 'Correct — palpation and reliable auscultation are lost through ordinary video.', ar: 'صحيح — جس وتسمع موثوق يفقدان عبر فيديو عادي عن بعد.' },
      { en: 'Advice, education and safety-netting are core remote consultation strengths daily.', ar: 'نصيحة وتثقيف وشبكة أمان نقاط قوة أساسية باستشارة بعيدة يومياً.' },
      { en: 'Documentation duties apply equally to remote and in-person encounters always.', ar: 'واجبات توثيق تنطبق بالتساوي لقاءات بعيدة وحضورية دائماً دون استثناء.' },
    ],
  },
  'q-L13-031-03': {
    vignette: { en: 'A video call begins with a patient at an unknown address.', ar: 'مكالمة فيديو تبدأ بمريض في عنوان غير معروف للفريق المعالج.' },
    optionRationales: [
      { en: 'Insurance number alone does not enable emergency help or confidentiality.', ar: 'رقم تأمين وحده لا يمكن مساعدة طارئة أو سرية معلومات.' },
      { en: 'Correct — identity, location, callback number and privacy make consultation safe.', ar: 'صحيح — هوية وموقع ورقم معاودة وخصوصية تجعل استشارة آمنة فعلاً.' },
      { en: 'Weight may matter later but is not opening safety confirmation.', ar: 'وزن قد يهم لاحقاً لكنه ليس تأكيد سلامة افتتاحي أساسي.' },
      { en: 'Pharmacy address is administrative detail, not immediate consultation safety check.', ar: 'عنوان صيدلية تفصيل إداري، لا فحص سلامة استشارة فوري ضروري.' },
    ],
  },
  'q-L13-031-04': {
    vignette: { en: 'Voices of relatives are heard behind a patient on speakerphone.', ar: 'أصوات أقارب تُسمع خلف مريض عبر مكبر صوت هاتفه المحمول.' },
    optionRationales: [
      { en: 'Extra listeners are a confidentiality issue, not a billing opportunity.', ar: 'مستمعون إضافيون قضية سرية، لا فرصة فوترة مالية للخدمة الصحية.' },
      { en: 'Correct — shared-room speakerphone silently breaks confidentiality of sensitive discussion topics.', ar: 'صحيح — مكبر غرفة مشتركة ينتهك سرية مواضيع حساسة بصمت تام.' },
      { en: 'Speaking to relatives instead sidelines patient voice and consent rights.', ar: 'تكلم لأقارب بدلاً منه يهمش صوت مريض وحقوق موافقته الشخصية.' },
      { en: 'Naming listeners in file does not restore privacy already lost.', ar: 'تسمية مستمعين بملف لا تستعيد خصوصية فقدت أصلاً أثناء مكالمة.' },
    ],
  },
  'q-L13-031-05': {
    vignette: { en: 'Video shows a hot red patch spreading up a man leg.', ar: 'فيديو يظهر بقعة حمراء ساخنة تنتشر صعوداً بساق رجل مريض.' },
    optionRationales: [
      { en: 'Phone prescribing without examination misses severity, borders and systemic signs.', ar: 'وصف هاتفي دون فحص يفوت شدة وحدوداً وعلامات جهازية مهمة.' },
      { en: 'Correct — spreading leg redness needs same-day in-person assessment and marking.', ar: 'صحيح — احمرار ساق منتشر يحتاج تقييماً حضورياً بنفس اليوم وتحديد حدود.' },
      { en: 'Two-week reassurance risks advancing cellulitis and sepsis in meantime untreated.', ar: 'طمأنة أسبوعين تخاطر بتقدم التهاب خلوي وإنتان دون علاج في الأثناء.' },
      { en: 'A photo next month is far too late for spreading infection.', ar: 'صورة شهر قادم متأخرة جداً لعدوى منتشرة بساقه الآن فعلاً.' },
    ],
  },
  'q-L13-031-06': {
    vignette: { en: 'A service moves all follow-up to smartphone video appointments only.', ar: 'خدمة تنقل كل متابعة لمواعيد فيديو هاتف ذكي فقط حصراً.' },
    optionRationales: [
      { en: 'Young professionals usually have devices, data and digital confidence already.', ar: 'مهنيون شباب عادة لديهم أجهزة وبيانات وثقة رقمية أصلاً كافية.' },
      { en: 'Correct — no device, data or electricity, plus deafness, exclude many.', ar: 'صحيح — غياب جهاز أو بيانات أو كهرباء وصمم يستبعد كثيرين.' },
      { en: 'Car ownership is irrelevant when appointments require no travel anyway.', ar: 'ملكية سيارة غير ذات صلة عندما لا تتطلب مواعيد سفراً.' },
      { en: 'Home internet makes video easier, not a barrier to access.', ar: 'إنترنت منزلي يجعل فيديو أسهل، لا عائق وصول للخدمة أصلاً.' },
    ],
  },
  'q-L13-031-07': {
    vignette: { en: 'Home blood-pressure readings upload to a nurse dashboard every morning.', ar: 'قراءات ضغط منزلية تُرفع لوحة ممرضة كل صباح بانتظام يومي.' },
    optionRationales: [
      { en: 'Correct — validated device, reviewed readings and response plan change outcomes.', ar: 'صحيح — جهاز معتمد وقراءات مراجعة وخطة استجابة تغير نتائج مرضى.' },
      { en: 'Unreviewed readings create false reassurance while dangerous values sit unseen.', ar: 'قراءات غير مراجعة تخلق طمأنة زائفة بينما قيم خطيرة مخفية.' },
      { en: 'Unvalidated devices mislead decisions with inaccurate numbers in either direction.', ar: 'أجهزة غير معتمدة تضلل قرارات بأرقام غير دقيقة بأي اتجاه.' },
      { en: 'One reading cannot show pattern, variability or treatment response reliably.', ar: 'قراءة واحدة لا تظهر نمطاً أو تبايناً أو استجابة علاج بموثوقية.' },
    ],
  },
  'q-L13-031-08': {
    vignette: { en: 'After a video review, a nurse writes the clinical record.', ar: 'بعد مراجعة فيديو، تكتب ممرضة سجلاً سريرياً للمريض المعالج عن بعد.' },
    optionRationales: [
      { en: 'Advice alone hides reasoning, findings and escalation plan from colleagues.', ar: 'نصيحة وحدها تخفي منطقاً ونتائج وخطة تصعيد عن زملاء فريق.' },
      { en: 'Correct — record observed versus reported, decision made and safety plan.', ar: 'صحيح — سجل ملاحظاً مقابل مبلغاً وقراراً متخذاً وخطة سلامة واضحة.' },
      { en: 'Call duration is administrative trivia beside clinical content and decisions.', ar: 'مدة مكالمة تفصيل إداري بجانب محتوى سريري وقرارات علاجية مهمة.' },
      { en: 'Remote care is real care; undocumented decisions endanger continuity badly.', ar: 'رعاية بعيدة رعاية حقيقية، وقرارات غير موثقة تهدد استمرارية بشدة.' },
    ],
  },
  'q-L13-031-09': {
    vignette: { en: 'Connection drops as a patient describes new chest tightness today.', ar: 'اتصال ينقطع بينما يصف مريض ضيق صدر جديداً اليوم فجأة.' },
    optionRationales: [
      { en: 'Waiting passively wastes minutes if he is collapsing at home.', ar: 'انتظار سلبي يهدر دقائق إن كان ينهار بمنزله الآن فعلاً.' },
      { en: 'Correct — call back immediately; unreachable means emergency plan using known location.', ar: 'صحيح — عاود فوراً، وتعذر وصول يعني خطة طوارئ بموقع معروف.' },
      { en: 'Closing encounter abandons a red-flag symptom mid-sentence without follow-up.', ar: 'إغلاق لقاء يهجر عرضاً خطيراً منتصف جملة دون متابعة أبداً.' },
      { en: 'Email is far too slow for possible cardiac emergency symptoms.', ar: 'بريد إلكتروني بطيء جداً لأعراض طارئ قلبي محتمل الآن مباشرة.' },
    ],
  },
  'q-L13-031-10': {
    vignette: { en: 'A patient agrees to video review instead of clinic attendance.', ar: 'مريض يوافق مراجعة فيديو بدل حضور عيادة شخصياً هذا الأسبوع.' },
    optionRationales: [
      { en: 'Remote modality changes method, never removes consent requirement for care.', ar: 'وسيلة بعيدة تغير طريقة، ولا تزيل أبداً متطلب موافقة رعاية.' },
      { en: 'Correct — consent requires understanding limits of remote assessment before proceeding.', ar: 'صحيح — موافقة تتطلب فهم حدود تقييم بعيد قبل المضي قدماً.' },
      { en: 'Answering a call is not informed agreement to assessment limits.', ar: 'رد مكالمة ليس موافقة مستنيرة على حدود تقييم عن بعد.' },
      { en: 'Family cannot consent for a competent adult patient himself legally.', ar: 'أسرة لا تستطيع موافقة عن مريض بالغ كفء بنفسه قانونياً.' },
    ],
  },
  'q-L13-031-11': {
    vignette: { en: 'A nurse delegates phone tasks to a community health worker.', ar: 'ممرضة تفوض مهام هاتفية لعامل صحة مجتمع مدرب محلياً اليوم.' },
    optionRationales: [
      { en: 'ECG interpretation is registered clinical judgement, not delegated phone task.', ar: 'تفسير تخطيط قلب حكم سريري مسجل، لا مهمة هاتف مفوضة.' },
      { en: 'Correct — prescription collection checks and appointment reminders fit delegated scope.', ar: 'صحيح — فحص استلام وصفة وتذكير مواعيد يناسب نطاقاً مفوضاً آمناً.' },
      { en: 'Insulin decisions need registered assessment, prescribing authority and safety checks.', ar: 'قرارات إنسولين تحتاج تقييماً مسجلاً وسلطة وصف وفحوص سلامة دقيقة.' },
      { en: 'Diagnosing pneumonia requires clinical examination and accountable professional judgement overall.', ar: 'تشخيص التهاب رئة يتطلب فحصاً سريرياً وحكماً مهنياً مسؤولاً إجمالاً.' },
    ],
  },
  'q-L13-031-12': {
    vignette: { en: 'Managers review whether a new telehealth service actually helps patients.', ar: 'مديرون يراجعون إن كانت خدمة صحة بعيدة جديدة تساعد مرضى فعلاً.' },
    optionRationales: [
      { en: 'Call volume shows activity, not whether health or access improved.', ar: 'حجم مكالمات يظهر نشاطاً، لا إن تحسنت صحة أو وصول.' },
      { en: 'Correct — better blood-pressure control and fewer missed appointments show benefit.', ar: 'صحيح — ضبط ضغط أفضل ومواعيد فائتة أقل يظهران فائدة حقيقية.' },
      { en: 'Downloads measure curiosity, not completed care or clinical outcomes achieved.', ar: 'تنزيلات تقيس فضولاً، لا رعاية مكتملة أو نتائج سريرية محققة.' },
      { en: 'Longer calls may signal inefficiency rather than better patient outcomes.', ar: 'مكالمات أطول قد تشير عدم كفاءة لا نتائج مرضى أفضل.' },
    ],
  },
  // quiz-NV-L13-032 — Community-Based Participatory Approaches and Partnerships
  'q-L13-032-01': {
    vignette: { en: 'Residents and nurses jointly define why children miss vaccinations locally.', ar: 'سكان وممرضات يحددون معاً سبب فوات تطعيمات أطفال محلياً بانتظام.' },
    optionRationales: [
      { en: 'Participatory work may cost time; cheapness is not its defining feature.', ar: 'عمل تشاركي قد يكلف وقتاً، والرخص ليس سمته المعرفة الأساسية.' },
      { en: 'Correct — residents partner in defining problems, measuring and acting throughout.', ar: 'صحيح — سكان شركاء بتحديد مشكلات وقياس وتصرف طوال العملية كلها.' },
      { en: 'Data collection remains essential; residents help decide what to measure.', ar: 'جمع بيانات يبقى أساسياً، وسكان يساعدون قرار ما يجب قياسه.' },
      { en: 'Professionals contribute skills; partnership excludes neither residents nor staff expertise.', ar: 'مهنيون يساهمون مهارات، وشراكة لا تستبعد سكاناً ولا خبرة طاقم.' },
    ],
  },
  'q-L13-032-02': {
    vignette: { en: 'A neighbourhood project agrees how decisions and benefits will be shared.', ar: 'مشروع حي يتفق كيف ستتقاسم قرارات وفوائد بين جميع شركائه.' },
    optionRationales: [
      { en: 'Informing after professional decisions is consultation theatre, not shared power.', ar: 'إبلاغ بعد قرارات مهنية مسرح تشاور، لا تقاسم سلطة حقيقي.' },
      { en: 'Correct — shared decisions, co-learning and fair benefit are core principles.', ar: 'صحيح — قرارات مشتركة وتعلم متبادل وفائدة عادلة مبادئ أساسية جوهرية.' },
      { en: 'Hiding findings from community breaks trust and ownership of results.', ar: 'إخفاء نتائج عن مجتمع يكسر ثقة وملكية نتائج البحث المشترك.' },
      { en: 'Brief engagement rarely builds trust, capacity or lasting local change.', ar: 'مشاركة قصيرة نادراً تبني ثقة أو قدرة أو تغييراً محلياً دائماً.' },
    ],
  },
  'q-L13-032-03': {
    vignette: { en: 'Teenagers photograph unsafe crossings and discuss images with council officers.', ar: 'مراهقون يصورون معابر غير آمنة ويناقشون صوراً مع مسؤولي مجلس.' },
    optionRationales: [
      { en: 'Staff-taken report photos keep interpretation with professionals, not residents themselves.', ar: 'صور طاقم لتقارير تبقي تفسيراً لدى مهنيين، لا سكان أنفسهم.' },
      { en: 'Correct — residents photograph health helps and harms, then interpret images together.', ar: 'صحيح — سكان يصورون مساعدات ومضار صحة ثم يفسرون صوراً معاً.' },
      { en: 'Clinical record photographs serve identification, not community priority setting discussion.', ar: 'صور سجل سريري تخدم تعريفاً، لا نقاش تحديد أولويات مجتمع.' },
      { en: 'Images complement surveys; they do not automatically replace other evidence.', ar: 'صور تكمل مسوحاً، ولا تستبدل تلقائياً أدلة أخرى مطلوبة للقرار.' },
    ],
  },
  'q-L13-032-04': {
    vignette: { en: 'A participatory study finishes and residents await findings in plain language.', ar: 'دراسة تشاركية تنتهي وسكان ينتظرون نتائج بلغة بسيطة مفهومة لهم.' },
    optionRationales: [
      { en: 'Foreign publication first extracts value before community sees own results.', ar: 'نشر خارجي أولاً يستخرج قيمة قبل رؤية مجتمع نتائجه الخاصة.' },
      { en: 'Correct — return findings accessibly before or alongside any wider publication.', ar: 'صحيح — أعد نتائج بصورة ميسرة قبل أو مع أي نشر أوسع.' },
      { en: 'Privacy needs de-identification, not withholding community findings from community itself.', ar: 'خصوصية تحتاج إزالة هوية، لا حجب نتائج مجتمع عن مجتمعه.' },
      { en: 'Funders alone receiving findings betrays partnership and destroys future trust.', ar: 'تلقي ممولين وحدهم نتائج يخون شراكة ويدمر ثقة مستقبلية تماماً.' },
    ],
  },
  'q-L13-032-05': {
    vignette: { en: 'Evening meetings attract officials but few mothers or wheelchair users.', ar: 'اجتماعات مسائية تجذب مسؤولين لكن أمهات ومستخدمي كراسٍ متحركة قلة.' },
    optionRationales: [
      { en: 'Business owners often have voice, networks and meeting access already.', ar: 'أصحاب أعمال غالباً لديهم صوت وشبكات ووصول اجتماعات أصلاً كافٍ.' },
      { en: 'Correct — women, disabled and marginalised residents are most often excluded.', ar: 'صحيح — نساء ومعاقون وسكان مهمشون هم الأكثر استبعاداً غالباً دائماً.' },
      { en: 'Health staff usually control invitations, venues and professional language used.', ar: 'طاقم صحة عادة يتحكم دعوات وأماكن ولغة مهنية مستخدمة بالاجتماعات.' },
      { en: 'Elected officials hold formal power and ready platforms for speaking.', ar: 'مسؤولون منتخبون يملكون سلطة رسمية ومنصات جاهزة للكلام العام دائماً.' },
    ],
  },
  'q-L13-032-06': {
    vignette: { en: 'A cleaner loses paid hours whenever she attends project meetings.', ar: 'عاملة نظافة تخسر ساعات مدفوعة كلما حضرت اجتماعات مشروع مجتمعي.' },
    optionRationales: [
      { en: 'Payment rules vary; fairness and access are the central reasons.', ar: 'قواعد دفع تختلف، وعدالة ووصول هما سببان محوريان للدفع هنا.' },
      { en: 'Correct — payment respects contribution and enables people unable to volunteer unpaid.', ar: 'صحيح — دفع يحترم مساهمة ويمكن عاجزين عن تطوع غير مدفوع.' },
      { en: 'Payment improves representation; it cannot guarantee honest or better data.', ar: 'دفع يحسن تمثيلاً، ولا يستطيع ضمان بيانات صادقة أو أفضل.' },
      { en: 'Consent remains separate; money never substitutes informed voluntary agreement process.', ar: 'موافقة تبقى منفصلة، ومال لا يستبدل أبداً اتفاقاً طوعياً مستنيراً.' },
    ],
  },
  'q-L13-032-07': {
    vignette: { en: 'Grant funding ends next year for a successful walking group.', ar: 'تمويل منحة ينتهي عاماً قادماً لمجموعة مشي ناجحة في الحي.' },
    optionRationales: [
      { en: 'Original teams leave; depending on them invites sudden programme collapse.', ar: 'فرق أصلية تغادر، واعتماد عليها يدعو انهيار برنامج مفاجئاً كاملاً.' },
      { en: 'Correct — trained local group, written protocols and named successor sustain activity.', ar: 'صحيح — مجموعة محلية مدربة وبروتوكولات مكتوبة وخليفة مسمى يديمون نشاطاً.' },
      { en: 'Planned decline abandons benefits residents built and still need locally.', ar: 'تراجع مخطط يهجر فوائد بناها سكان وما زالوا يحتاجونها محلياً.' },
      { en: 'Moving district discards local trust, volunteers and knowledge accumulated here.', ar: 'نقل حي يتخلص ثقة محلية ومتطوعين ومعرفة متراكمة هنا أصلاً.' },
    ],
  },
  'q-L13-032-08': {
    vignette: { en: 'Residents share photos that may appear in reports years later.', ar: 'سكان يشاركون صوراً قد تظهر تقارير بعد سنوات من الآن.' },
    optionRationales: [
      { en: 'Survey consent alone does not cover identifiable images reused later.', ar: 'موافقة مسح وحدها لا تغطي صوراً معرفة يعاد استخدامها لاحقاً.' },
      { en: 'Correct — consent must cover photographs and future data and image use.', ar: 'صحيح — موافقة يجب تغطي صوراً واستخدام بيانات وصور مستقبلياً محدداً.' },
      { en: 'Budget transparency matters, but consent specifically protects people and images.', ar: 'شفافية ميزانية مهمة، لكن موافقة تحمي تحديداً أشخاصاً وصوراً شخصية.' },
      { en: 'Staff salaries are governance detail, not participant consent subject matter.', ar: 'رواتب طاقم تفصيل حوكمة، لا موضوع موافقة مشاركين في مشروع.' },
    ],
  },
  'q-L13-032-09': {
    vignette: { en: 'A resident-led survey changes wording halfway through data collection locally.', ar: 'مسح بقيادة سكان يغير صياغة منتصف جمع بيانات محلياً فجأة.' },
    optionRationales: [
      { en: 'Collaboration changes who decides, never lowers evidence standards required overall.', ar: 'تعاون يغير من يقرر، ولا يخفض أبداً معايير أدلة مطلوبة.' },
      { en: 'Correct — consistent questions, documented decisions and honest reporting remain required.', ar: 'صحيح — أسئلة متسقة وقرارات موثقة وإبلاغ صادق تبقى مطلوبة دائماً.' },
      { en: 'Counts and qualitative accounts can both strengthen participatory evidence greatly.', ar: 'أعداد وحسابات نوعية كلاهما قد يقوي أدلة تشاركية كثيراً جداً.' },
      { en: 'Numbers often persuade decision makers when residents help interpret them.', ar: 'أرقام غالباً تقنع صناع قرار عندما يساعد سكان تفسيرها معاً.' },
    ],
  },
  'q-L13-032-10': {
    vignette: { en: 'Clinic wants diabetes evenings; residents demand a safe road crossing.', ar: 'عيادة تريد أمسيات سكري، وسكان يطالبون معبر طريق آمناً أولاً.' },
    optionRationales: [
      { en: 'Proceeding regardless teaches residents participation changes nothing in practice here.', ar: 'مضي بغض نظر يعلم سكاناً مشاركة لا تغير شيئاً عملياً.' },
      { en: 'Correct — discuss both openly and agree combined or sequenced plan together.', ar: 'صحيح — ناقش كليهما علناً واتفق خطة مدمجة أو متسلسلة معاً.' },
      { en: 'Cancelling everything punishes both needs and wastes established community trust.', ar: 'إلغاء كل شيء يعاقب احتياجين ويهدر ثقة مجتمع راسخة أصلاً.' },
      { en: 'Dismissing resident knowledge is arrogant; crossings clearly affect health too.', ar: 'رفض معرفة سكان غرور، فمعابر تؤثر صحة بوضوح أيضاً يومياً.' },
    ],
  },
  'q-L13-032-11': {
    vignette: { en: 'An advisory group reviews budgets before decisions are finalised locally.', ar: 'مجموعة استشارية تراجع ميزانيات قبل حسم قرارات محلياً بصورة نهائية.' },
    optionRationales: [
      { en: 'Approving finished decisions is rubber-stamping that erodes community trust quickly.', ar: 'اعتماد قرارات منتهية ختم شكلي ينخر ثقة مجتمع بسرعة كبيرة.' },
      { en: 'Correct — real influence over decisions and resources makes advisory groups valuable.', ar: 'صحيح — تأثير حقيقي بقرارات وموارد يجعل مجموعات استشارية قيمة فعلاً.' },
      { en: 'Annual meetings cannot steer fast-moving decisions or budgets meaningfully alone.', ar: 'اجتماعات سنوية لا تستطيع توجيه قرارات أو ميزانيات سريعة بمعنى.' },
      { en: 'Officials-only membership reproduces power and excludes affected resident voices entirely.', ar: 'عضوية مسؤولين فقط تعيد إنتاج سلطة وتستبعد أصوات سكان متأثرين.' },
    ],
  },
  'q-L13-032-12': {
    vignette: { en: 'Professionals launch a service residents never asked for or use.', ar: 'مهنيون يطلقون خدمة لم يطلبها سكان ولا يستخدمونها أبداً محلياً.' },
    optionRationales: [
      { en: 'Cost matters, but unused services waste money whatever their price.', ar: 'كلفة مهمة، لكن خدمات غير مستخدمة تهدر مالاً مهما سعرها.' },
      { en: 'Correct — solving an unprioritised problem produces an unused, wasted programme locally.', ar: 'صحيح — حل مشكلة غير أولوية ينتج برنامجاً غير مستخدم مهدراً محلياً.' },
      { en: 'Detailed data helps when question itself matches community priority needs.', ar: 'بيانات مفصلة تساعد عندما يطابق سؤال نفسه أولويات مجتمع حقيقية.' },
      { en: 'Staff workload is real but secondary to building wrong service.', ar: 'عبء طاقم حقيقي لكنه ثانوي لبناء خدمة خاطئة أصلاً تماماً.' },
    ],
  },
  // quiz-NV-L13-033 — Health Policy and Advocacy for Population Health
  'q-L13-033-01': {
    vignette: { en: 'Bus cuts stop patients reaching dialysis and community clinic appointments.', ar: 'تخفيضات حافلات تمنع مرضى وصول غسيل كلى ومواعيد عيادة مجتمع.' },
    optionRationales: [
      { en: 'Guidelines are one output; housing, transport and tax decisions matter too.', ar: 'إرشادات ناتج واحد، وقرارات سكن ومواصلات وضرائب مهمة أيضاً كثيراً.' },
      { en: 'Correct — most health determinants are decided outside clinical care settings.', ar: 'صحيح — معظم محددات صحة تُقرر خارج بيئات رعاية سريرية مباشرة.' },
      { en: 'Pay matters, but policy also shapes access, staffing and environments.', ar: 'أجر مهم، لكن سياسة تشكل أيضاً وصولاً وتوظيفاً وبيئات معيشية.' },
      { en: 'Policy frames options; bedside judgement still guides individual patient care.', ar: 'سياسة تؤطر خيارات، وحكم سريري ما زال يوجه رعاية فردية.' },
    ],
  },
  'q-L13-033-02': {
    vignette: { en: 'A nurse prepares two minutes to persuade a council committee.', ar: 'ممرضة تعد دقيقتين لإقناع لجنة مجلس محلي بقضية صحية مهمة.' },
    optionRationales: [
      { en: 'General underfunding claims are familiar and easy for committees to ignore.', ar: 'ادعاءات نقص تمويل عامة مألوفة وسهلة تجاهل لجان لها دائماً.' },
      { en: 'Correct — local problem size plus one short human example persuades.', ar: 'صحيح — حجم مشكلة محلي ومثال إنساني قصير واحد يقنعان صناع قرار.' },
      { en: 'Long technical reports bury decision point before committee attention fades.', ar: 'تقارير فنية طويلة تدفن نقطة قرار قبل تلاشي انتباه لجنة.' },
      { en: 'Opinion without numbers cannot show scale, cost or urgency convincingly.', ar: 'رأي دون أرقام لا يستطيع إظهار حجم أو كلفة أو إلحاح.' },
    ],
  },
  'q-L13-033-03': {
    vignette: { en: 'Advocates decide exactly what to request from a named director.', ar: 'مناصرون يقررون بالضبط ما يطلبونه من مدير مسمى مسؤول مباشرة.' },
    optionRationales: [
      { en: 'Broad ambition gives decision makers nothing concrete to approve today.', ar: 'طموح واسع لا يعطي صناع قرار شيئاً ملموساً لاعتماده اليوم.' },
      { en: 'Correct — specific, feasible ask to person who can decide works.', ar: 'صحيح — طلب محدد ممكن لشخص يستطيع قراراً يعمل بفعالية حقيقية.' },
      { en: 'Anonymous asks lack accountable follow-up and credible local ownership entirely.', ar: 'طلبات مجهولة تفتقر متابعة مسؤولة وملكية محلية موثوقة تماماً دائماً هنا.' },
      { en: 'Public pressure helps, but a decision maker must receive ask.', ar: 'ضغط عام يساعد، لكن صانع قرار يجب يتلقى طلباً محدداً.' },
    ],
  },
  'q-L13-033-04': {
    vignette: { en: 'A new nurse wants unsafe discharge practice changed this month locally.', ar: 'ممرضة جديدة تريد تغيير ممارسة خروج غير آمنة هذا الشهر محلياً.' },
    optionRationales: [
      { en: 'National legislation is slow and far beyond one nurse immediate reach.', ar: 'تشريع وطني بطيء وبعيد جداً عن متناول ممرضة واحدة فورياً.' },
      { en: 'Correct — local protocol or unit practice change is fastest accessible channel.', ar: 'صحيح — بروتوكول محلي أو تغيير ممارسة وحدة أسرع قناة متاحة.' },
      { en: 'International treaties rarely alter ward discharge practice within weeks locally.', ar: 'معاهدات دولية نادراً تغير ممارسة خروج جناح خلال أسابيع محلياً.' },
      { en: 'Constitutional reform is slowest route for a unit-level safety problem.', ar: 'إصلاح دستوري أبطأ طريق لمشكلة سلامة على مستوى وحدة علاجية.' },
    ],
  },
  'q-L13-033-05': {
    vignette: { en: 'A compelling patient story could headline a staffing campaign poster.', ar: 'قصة مريض مؤثرة قد تتصدر ملصق حملة توظيف تمريضي محلي.' },
    optionRationales: [
      { en: 'Full names expose identity and breach confidentiality without explicit consent.', ar: 'أسماء كاملة تكشف هوية وتنتهك سرية دون موافقة صريحة واضحة.' },
      { en: 'Correct — obtain consent or use aggregated, de-identified information only publicly.', ar: 'صحيح — احصل موافقة أو استخدم معلومات مجمعة مجهولة الهوية علناً.' },
      { en: 'Changing hospital name still leaves patient recognisable from story details.', ar: 'تغيير اسم مستشفى يترك مريضاً معروفاً من تفاصيل قصته الشخصية.' },
      { en: 'Data strengthens advocacy when consent and de-identification protect patient fully.', ar: 'بيانات تقوي مناصرة عندما تحمي موافقة وإخفاء هوية مريضاً كلياً.' },
    ],
  },
  'q-L13-033-06': {
    vignette: { en: 'Managers ask why prevention deserves funding during budget cuts locally.', ar: 'مديرون يسألون لماذا تستحق وقاية تمويلاً أثناء تخفيضات ميزانية محلية.' },
    optionRationales: [
      { en: 'Unaffordability claim argues against change, not cost of doing nothing.', ar: 'ادعاء عدم قدرة يحاجج ضد تغيير، لا كلفة عدم فعل.' },
      { en: 'Correct — quantified avoidable admissions and cost reframe inaction as expensive.', ar: 'صحيح — دخولات قابلة لتجنب مقدرة وكلفتها تعيد تأطير تقاعس مكلفاً.' },
      { en: 'Complexity explains difficulty, not financial consequence of leaving problem unchanged.', ar: 'تعقيد يفسر صعوبة، لا نتيجة مالية لترك مشكلة دون تغيير.' },
      { en: 'Shared problems elsewhere do not price local inaction for managers.', ar: 'مشكلات مشتركة بمكان آخر لا تسعر تقاعساً محلياً لمديرين مسؤولين.' },
    ],
  },
  'q-L13-033-07': {
    vignette: { en: 'A campaign seeks voices decision makers cannot dismiss as professional interest.', ar: 'حملة تبحث أصواتاً لا يستطيع صناع قرار رفضها مصلحة مهنية.' },
    optionRationales: [
      { en: 'One senior clinician can be dismissed as defending professional territory.', ar: 'طبيب كبير واحد قد يُرفض دفاعاً عن مجال مهني خاص.' },
      { en: 'Correct — organised affected service users carry legitimacy professionals cannot substitute.', ar: 'صحيح — مستخدمو خدمة متأثرون منظمون يحملون شرعية لا يستبدلها مهنيون.' },
      { en: 'Public relations polish cannot replace lived experience of affected people.', ar: 'تلميع علاقات عامة لا يستبدل تجربة معيشة لأشخاص متأثرين فعلاً.' },
      { en: 'Anonymous money adds resources, not public legitimacy or lived testimony.', ar: 'مال مجهول يضيف موارد، لا شرعية عامة أو شهادة معيشة.' },
    ],
  },
  'q-L13-033-08': {
    vignette: { en: 'Unsafe staffing repeats nightly and incident forms show a pattern.', ar: 'توظيف غير آمن يتكرر ليلياً ونماذج حوادث تظهر نمطاً واضحاً.' },
    optionRationales: [
      { en: 'Anonymous social posts risk identification, discipline and no formal action.', ar: 'منشورات اجتماعية مجهولة تخاطر بتعريف وانضباط وغياب إجراء رسمي فعال.' },
      { en: 'Correct — documented evidence through professional channels protects nurse and drives change.', ar: 'صحيح — دليل موثق عبر قنوات مهنية يحمي ممرضة ويدفع تغييراً.' },
      { en: 'Waiting for crisis means preventable patient harm happens first unfortunately.', ar: 'انتظار أزمة يعني ضرر مريض قابلاً للوقاية يحدث أولاً للأسف.' },
      { en: 'Using patients as complainants shifts professional duty onto vulnerable people.', ar: 'استخدام مرضى مشتكين ينقل واجباً مهنياً لأشخاص ضعفاء في رعايتك.' },
    ],
  },
  'q-L13-033-09': {
    vignette: { en: 'A business case requests additional community nurses for one district.', ar: 'حالة عمل تطلب ممرضات مجتمع إضافيات لحي واحد محدد محلياً.' },
    optionRationales: [
      { en: 'Headcount alone says nothing about outcomes, workload or value delivered.', ar: 'عدد رؤوس وحده لا يقول شيئاً نتائج أو عبئاً أو قيمة.' },
      { en: 'Correct — avoidable admissions, missed appointments and averted costs show value.', ar: 'صحيح — دخولات قابلة لتجنب ومواعيد فائتة وكلف متجنبة تظهر قيمة.' },
      { en: 'Staff satisfaction matters but budget holders need patient outcome evidence.', ar: 'رضا طاقم مهم لكن حاملي ميزانية يحتاجون دليل نتائج مرضى.' },
      { en: 'Clinic floor area does not justify nursing posts or outcomes.', ar: 'مساحة أرضية عيادة لا تبرر وظائف تمريض أو نتائج رعاية.' },
    ],
  },
  'q-L13-033-10': {
    vignette: { en: 'A ward wants its own discharge checklist changed after incidents.', ar: 'جناح يريد تغيير قائمة فحص خروجه بعد حوادث متكررة موثقة.' },
    optionRationales: [
      { en: 'Correct — ward or unit advocacy changes local protocol through local governance.', ar: 'صحيح — مناصرة جناح أو وحدة تغير بروتوكولاً محلياً عبر حوكمة محلية.' },
      { en: 'National legislation is unnecessary and far slower for checklist change.', ar: 'تشريع وطني غير ضروري وأبطأ كثيراً لتغيير قائمة فحص محلية.' },
      { en: 'International guidance informs practice but does not rewrite unit protocol.', ar: 'إرشاد دولي يعلم ممارسة لكنه لا يعيد كتابة بروتوكول وحدة.' },
      { en: 'Constitutional change has no role in ward checklist governance decisions.', ar: 'تغيير دستوري لا دور له بقرارات حوكمة قائمة فحص جناح.' },
    ],
  },
  'q-L13-033-11': {
    vignette: { en: 'Campaign slides include a recognisable story from last week clinic.', ar: 'شرائح حملة تتضمن قصة معروفة من عيادة أسبوع ماضٍ قريب.' },
    optionRationales: [
      { en: 'Brevity is convenience; confidentiality is the actual ethical reason here.', ar: 'اختصار راحة، وسرية هي سبب أخلاقي فعلي هنا في المناصرة.' },
      { en: 'Correct — professional standing never authorises disclosing identifiable patient information publicly.', ar: 'صحيح — مكانة مهنية لا تأذن أبداً إفشاء معلومات مريض معرفة علناً.' },
      { en: 'Numbers alone may persuade, but identifiable stories still need protection.', ar: 'أرقام وحدها قد تقنع، لكن قصصاً معرفة ما زالت تحتاج حماية.' },
      { en: 'Duty protects patient confidentiality first, not merely organisation reputation interests.', ar: 'واجب يحمي سرية مريض أولاً، لا مصالح سمعة منظمة فقط.' },
    ],
  },
  'q-L13-033-12': {
    vignette: { en: 'Front-line nurses notice repeated harm managers never see in reports.', ar: 'ممرضات خط أمامي يلاحظن ضرراً متكرراً لا يراه مديرون بتقارير.' },
    optionRationales: [
      { en: 'Managers decide budgets, but front-line evidence should inform those decisions.', ar: 'مديرون يقررون ميزانيات، لكن دليل خط أمامي يجب يعلم قراراتهم.' },
      { en: 'Correct — front-line nurses hold unique evidence and influence several levels.', ar: 'صحيح — ممرضات خط أمامي يملكن دليلاً فريداً ويؤثرن مستويات عدة.' },
      { en: 'Policy influence needs evidence and channels, not a law degree.', ar: 'تأثير سياسة يحتاج دليلاً وقنوات، لا شهادة قانون جامعية متخصصة.' },
      { en: 'Avoiding policy abandons determinants harming patients outside clinic walls daily.', ar: 'تجنب سياسة يهجر محددات تضر مرضى خارج جدران عيادة يومياً.' },
    ],
  },
};
