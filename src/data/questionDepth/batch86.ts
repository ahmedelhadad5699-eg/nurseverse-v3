/**
 * Phase 86 question depth, batch 86 — quiz-NV-L10-024 (Postpartum Depression: Recognition and Supportive Care), quiz-NV-L10-025 (Transition to Extrauterine Life: The First Breath), quiz-NV-L10-026 (APGAR Scoring in the First Minutes), quiz-NV-L10-027 (Newborn Assessment: A Head-to-Toe Approach), quiz-NV-L10-028 (Thermoregulation in the Newborn: Preventing Heat Loss), quiz-NV-L10-029 (Neonatal Jaundice: Assessment and Phototherapy Care).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH86_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L10-024 — Postpartum Depression: Recognition and Supportive Care
  'q-L10-024-01': {
    vignette: { en: 'A new mother is tearful and overwhelmed shortly after delivery.', ar: 'أم جديدة باكية ومثقلة بعد وقت قصير من الولادة بالمستشفى اليوم.' },
    optionRationales: [
      { en: 'Correct — baby blues are transient and usually settle within days without treatment.', ar: 'صحيح — كآبة ما بعد الولادة عابرة وتزول عادة خلال أيام دون علاج.' },
      { en: 'Admission is for severe illness or risk, not uncomplicated transient blues.', ar: 'الدخول للمستشفى للمرض الشديد أو الخطر لا للكآبة العابرة غير المعقدة.' },
      { en: 'Symptoms lasting a year suggest depression needing assessment, not simple blues.', ar: 'أعراض تدوم سنة تشير اكتئاباً يحتاج تقييماً لا كآبة بسيطة عابرة مؤقتة.' },
      { en: 'Antipsychotics treat psychosis, which baby blues by definition do not include.', ar: 'مضادات الذهان تعالج الذهان الذي لا تشمله كآبة ما بعد الولادة أصلاً.' },
    ],
  },
  'q-L10-024-02': {
    vignette: { en: 'Low mood persists well beyond the first days after birth.', ar: 'مزاج منخفض يستمر طويلاً بعد الأيام الأولى من الولادة دون تحسن واضح.' },
    optionRationales: [
      { en: 'Two days of tearfulness fits baby blues rather than established depression.', ar: 'يومان من البكاء يناسبان كآبة عابرة لا اكتئاباً راسخاً بعد الولادة مباشرة.' },
      { en: 'Correct — persistence beyond two weeks distinguishes depression from transient postpartum blues.', ar: 'صحيح — الاستمرار أكثر من أسبوعين يميز الاكتئاب من الكآبة العابرة بعد الولادة.' },
      { en: 'Two hours is far too brief to define a depressive episode.', ar: 'ساعتان مدة أقصر بكثير من أن تعرف نوبة اكتئاب حقيقية بعد الولادة.' },
      { en: 'Waiting two years would abandon a mother who needs help now.', ar: 'انتظار سنتين يترك أماً تحتاج مساعدة الآن دون علاج أو دعم مناسب.' },
    ],
  },
  'q-L10-024-03': {
    vignette: { en: 'Routine postnatal mood screening is due at the clinic visit.', ar: 'فحص مزاج روتيني بعد الولادة مستحق في زيارة العيادة هذا الأسبوع.' },
    optionRationales: [
      { en: 'Glasgow scale grades consciousness after brain injury, not postnatal mood.', ar: 'مقياس غلاسكو يدرج الوعي بعد إصابة دماغ لا مزاج ما بعد الولادة.' },
      { en: 'Braden scale predicts pressure damage risk in immobile patients only.', ar: 'مقياس برادن يتنبأ بخطر تلف الضغط لدى مرضى غير متحركين فقط عادة.' },
      { en: 'Correct — Edinburgh scale is validated specifically for postnatal depression screening.', ar: 'صحيح — مقياس إدنبرة معتمد خصيصاً لفحص اكتئاب ما بعد الولادة لدى الأمهات.' },
      { en: 'APGAR scores newborn condition at birth, never maternal mood later.', ar: 'أبغار يقيم حالة مولود عند الولادة ولا يقيم مزاج الأم لاحقاً أبداً.' },
    ],
  },
  'q-L10-024-04': {
    vignette: { en: 'A breastfeeding mother needs an antidepressant chosen with specialist advice.', ar: 'أم مرضعة تحتاج مضاد اكتئاب يختار بمشورة اختصاصي نفسي وطبيب أطفال معاً.' },
    optionRationales: [
      { en: 'Lithium needs close monitoring and is not first choice while breastfeeding.', ar: 'الليثيوم يحتاج مراقبة دقيقة وليس خياراً أول أثناء الرضاعة الطبيعية عادة.' },
      { en: 'Diazepam sedates mother and baby and can accumulate during breastfeeding.', ar: 'الديازيبام يخدر الأم والطفل وقد يتراكم أثناء الرضاعة الطبيعية بشكل خطير.' },
      { en: 'Codeine converts unpredictably and has harmed breastfed babies through milk.', ar: 'الكودايين يتحول بشكل غير متوقع وأضر أطفالاً رضعاً عبر حليب الأم سابقاً.' },
      { en: 'Correct — sertraline transfers minimally into milk and is compatible with breastfeeding.', ar: 'صحيح — السيرترالين ينتقل بأدنى حد للحليب ومتوافق مع الرضاعة الطبيعية بأمان.' },
    ],
  },
  'q-L10-024-05': {
    vignette: { en: 'Weeks of guilt and emptiness replace early postnatal tearfulness now.', ar: 'أسابيع من الذنب والفراغ تحل محل بكاء مبكر بعد الولادة الآن.' },
    optionRationales: [
      { en: 'Correct — persistent guilt with lost interest for weeks indicates postpartum depression.', ar: 'صحيح — ذنب مستمر مع فقدان اهتمام لأسابيع يشير اكتئاب ما بعد الولادة.' },
      { en: 'Brief tearfulness in early days is typical of transient baby blues.', ar: 'بكاء قصير بالأيام المبكرة نموذجي للكآبة العابرة بعد الولادة عادة وليس اكتئاباً.' },
      { en: 'Mild worry about a newborn is common and not itself depression.', ar: 'قلق خفيف بشأن مولود شائع ولا يعني اكتئاباً بحد ذاته دون أعراض أخرى.' },
      { en: 'Tiredness alone follows broken sleep and does not diagnose depression.', ar: 'التعب وحده يتبع نوماً متقطعاً ولا يشخص اكتئاباً دون أعراض مزاجية مستمرة.' },
    ],
  },
  'q-L10-024-06': {
    vignette: { en: 'A mother believes her baby is possessed and hears commands.', ar: 'أم تعتقد طفلها ممسوس وتسمع أوامر غريبة بعد الولادة بأيام قليلة فقط.' },
    optionRationales: [
      { en: 'Reassurance alone leaves mother and baby exposed to serious harm.', ar: 'الطمأنة وحدها تترك الأم والطفل معرضين لضرر خطير محتمل دون تقييم عاجل.' },
      { en: 'Correct — postpartum psychosis is an emergency requiring urgent psychiatric assessment immediately.', ar: 'صحيح — ذهان ما بعد الولادة طارئ يتطلب تقييماً نفسياً عاجلاً فورياً دون تأخير.' },
      { en: 'Sleep advice cannot treat delusions, hallucinations or dangerous impulses safely.', ar: 'نصيحة النوم لا تعالج أوهاماً وهلوسات أو اندفاعات خطيرة بشكل آمن أبداً.' },
      { en: 'Doing nothing risks suicide, infanticide and rapid clinical deterioration overnight.', ar: 'عدم فعل شيء يخاطر انتحاراً وقتل رضيع وتدهوراً سريرياً سريعاً أثناء الليل.' },
    ],
  },
  'q-L10-024-07': {
    vignette: { en: 'Care planning targets factors the team can actually change.', ar: 'تخطيط الرعاية يستهدف عوامل يستطيع الفريق تغييرها فعلياً لدعم الأم الجديدة.' },
    optionRationales: [
      { en: 'Family history raises risk but cannot be altered by care planning.', ar: 'التاريخ العائلي يرفع الخطر لكن لا يمكن تغييره بتخطيط الرعاية التمريضية اليومية.' },
      { en: 'Age is fixed, so interventions cannot modify this background risk factor.', ar: 'العمر ثابت لذا لا تستطيع التدخلات تعديل عامل الخطر الخلفي هذا أبداً.' },
      { en: 'Correct — practical support and protected sleep are modifiable and aid recovery.', ar: 'صحيح — الدعم العملي والنوم المحمي قابلان للتعديل ويساعدان التعافي بعد الولادة.' },
      { en: 'Genetics predispose but offer no target for nursing intervention today.', ar: 'الوراثة تؤهب لكن لا تقدم هدفاً لتدخل تمريضي عملي اليوم لدى الأم.' },
    ],
  },
  'q-L10-024-08': {
    vignette: { en: 'A quiet mother hints that everyone would manage better without her.', ar: 'أم هادئة تلمح أن الجميع سيدبرون أمورهم أفضل بدونها بعد الولادة مؤخراً.' },
    optionRationales: [
      { en: 'Asking directly does not plant suicidal ideas in a vulnerable mother.', ar: 'السؤال المباشر لا يزرع أفكار انتحار لدى أم ضعيفة بعد الولادة أبداً.' },
      { en: 'Missing self-harm risk can be fatal, so asking is necessary.', ar: 'إغفال خطر إيذاء النفس قد يكون قاتلاً لذا السؤال ضروري دائماً بأمان.' },
      { en: 'Sensitive direct questioning shows care, not rudeness, toward suffering mothers.', ar: 'السؤال المباشر الحساس يظهر رعاية لا وقاحة تجاه أمهات يعانين بصمت مؤلم.' },
      { en: 'Correct — asking about self-harm is essential, safe and opens help.', ar: 'صحيح — السؤال عن إيذاء النفس أساسي وآمن ويفتح باب المساعدة الفورية.' },
    ],
  },
  'q-L10-024-09': {
    vignette: { en: 'First-line treatment options are discussed for moderate postnatal depression.', ar: 'خيارات علاج خط أول تناقش لاكتئاب متوسط بعد الولادة مع الأم وعائلتها.' },
    optionRationales: [
      { en: 'Correct — cognitive behavioural therapy effectively treats postnatal depression and negative thinking.', ar: 'صحيح — العلاج المعرفي السلوكي يعالج اكتئاب ما بعد الولادة والتفكير السلبي بفعالية.' },
      { en: 'Antibiotics treat bacterial infection, not mood disorder without infectious cause present.', ar: 'المضادات تعالج عدوى بكتيرية لا اضطراب مزاج دون سبب معدي حاضر أصلاً.' },
      { en: 'Physiotherapy restores movement and strength, not depressive thoughts or guilt directly.', ar: 'العلاج الطبيعي يستعيد حركة وقوة لا أفكار اكتئاب أو ذنباً مباشرة لدى الأم.' },
      { en: 'Diet alone is insufficient treatment for established postpartum depressive illness.', ar: 'الحمية وحدها علاج غير كافٍ لمرض اكتئاب راسخ بعد الولادة لدى الأم.' },
    ],
  },
  'q-L10-024-10': {
    vignette: { en: 'A mother says she cannot cope and wishes she were gone.', ar: 'أم تقول لا تستطيع التحمل وتتمنى لو اختفت من حياة عائلتها تماماً.' },
    optionRationales: [
      { en: 'Delaying after suicidal hints risks an impulsive act before next contact.', ar: 'التأخير بعد تلميحات انتحارية يخاطر فعلاً اندفاعياً قبل الاتصال التالي بالفريق الطبي.' },
      { en: 'Correct — assess risk directly and escalate the same day without delay.', ar: 'صحيح — قيّم الخطر مباشرة وصعّد في اليوم نفسه دون أي تأخير خطير.' },
      { en: 'Ignoring a wish to be gone abandons a mother at risk.', ar: 'تجاهل رغبة الاختفاء يتخلى عن أم معرضة لخطر حقيقي على حياتها.' },
      { en: 'A holiday does not assess intent, plans, means or baby safety.', ar: 'العطلة لا تقيم نية أو خططاً أو وسائل أو سلامة طفل رضيع أبداً.' },
    ],
  },
  'q-L10-024-11': {
    vignette: { en: 'Fear of harming her baby makes a mother refuse medication.', ar: 'خوف إيذاء طفلها يجعل أماً ترفض دواء مضاد اكتئاب موصوفاً لها حالياً.' },
    optionRationales: [
      { en: 'Insisting overrides autonomy and damages trust needed for ongoing care.', ar: 'الإصرار يتجاوز الاستقلالية ويدمر ثقة لازمة لرعاية مستمرة آمنة بعد الولادة.' },
      { en: 'Refusing care punishes reluctance instead of exploring her underlying fears.', ar: 'رفض الرعاية يعاقب التردد بدل استكشاف مخاوفها الكامنة بشأن الدواء والرضاعة.' },
      { en: 'Correct — discuss risks and benefits and involve specialists in shared decisions.', ar: 'صحيح — ناقش المخاطر والفوائد وأشرك اختصاصيين في قرارات مشتركة مستنيرة آمنة.' },
      { en: 'Stopping breastfeeding is usually unnecessary and adds loss and guilt.', ar: 'إيقاف الرضاعة غير ضروري عادة ويضيف فقداناً وذنباً للأم المكتئبة أصلاً حالياً.' },
    ],
  },
  'q-L10-024-12': {
    vignette: { en: 'Recovery planning combines rest, help and professional follow-up visits.', ar: 'تخطيط التعافي يجمع راحة ومساعدة وزيارات متابعة مهنية منتظمة للأم الجديدة.' },
    optionRationales: [
      { en: 'Isolation deepens depression and removes monitoring of mother and baby.', ar: 'العزلة تعمق الاكتئاب وتزيل مراقبة الأم والطفل معاً بشكل خطير غير آمن.' },
      { en: 'Minimising symptoms delays treatment and teaches mothers to hide suffering.', ar: 'تقليل الأعراض يؤخر العلاج ويعلم الأمهات إخفاء معاناتهن بصمت مؤلم طويلاً.' },
      { en: 'Avoiding questions misses deterioration, self-harm risk and unmet support needs.', ar: 'تجنب الأسئلة يفوت تدهوراً وخطر إيذاء نفس واحتياجات دعم غير ملباة مهمة.' },
      { en: 'Correct — practical help, protected sleep and follow-up support sustained recovery well.', ar: 'صحيح — مساعدة عملية ونوم محمي ومتابعة تدعم تعافياً مستمراً جيداً بعد الولادة.' },
    ],
  },
  // quiz-NV-L10-025 — Transition to Extrauterine Life: The First Breath
  'q-L10-025-01': {
    vignette: { en: 'Fetal lungs are fluid-filled while oxygen arrives through the cord.', ar: 'رئتا جنين ممتلئتان سائلاً بينما أكسجين يصل عبر الحبل السري من الأم.' },
    optionRationales: [
      { en: 'Fetal lungs contain fluid and perform no gas exchange before birth.', ar: 'رئتا جنين تحتويان سائلاً ولا تؤديان تبادل غازات قبل الولادة أصلاً نهائياً.' },
      { en: 'Correct — placenta performs all fetal gas exchange before the first breath.', ar: 'صحيح — المشيمة تؤدي كل تبادل غازات جنين قبل النفس الأول بعد الولادة.' },
      { en: 'Liver processes nutrients and bilirubin, not oxygen and carbon dioxide exchange.', ar: 'الكبد يعالج مغذيات وبيليروبين لا تبادل أكسجين وثاني أكسيد كربون جنينياً أبداً.' },
      { en: 'Kidneys make urine into amniotic fluid, not respiratory gas exchange prenatally.', ar: 'الكليتان تصنعان بولاً بسائل أمنيوسي لا تبادل غازات تنفسياً قبل الولادة أبداً.' },
    ],
  },
  'q-L10-025-02': {
    vignette: { en: 'Tiny air sacs must stay open between each newborn breath.', ar: 'أكياس هواء صغيرة يجب تبقى مفتوحة بين كل نفس مولود جديد متكرر.' },
    optionRationales: [
      { en: 'Mucus traps particles in airways and would worsen alveolar collapse.', ar: 'المخاط يحبس جسيمات بمجاري هواء ويفاقم انهيار حويصلات رئوية لدى مولود.' },
      { en: 'Bilirubin is a pigment from red cell breakdown, not alveolar coating.', ar: 'البيليروبين صبغة من تكسر خلايا حمراء لا طلاء حويصلات رئوية واقٍ أبداً.' },
      { en: 'Correct — surfactant lowers surface tension and prevents alveolar collapse at birth.', ar: 'صحيح — السورفاكتانت يخفض توتر سطح ويمنع انهيار حويصلات عند الولادة بنجاح.' },
      { en: 'Insulin regulates glucose and plays no role coating alveolar surfaces.', ar: 'الإنسولين ينظم غلوكوزاً ولا دور له بطلاء أسطح حويصلات رئوية أبداً إطلاقاً.' },
    ],
  },
  'q-L10-025-03': {
    vignette: { en: 'Pressure changes at birth redirect blood through newborn lungs.', ar: 'تغيرات ضغط عند ولادة تعيد توجيه دم عبر رئتي مولود جديد فوراً.' },
    optionRationales: [
      { en: 'Ductus venosus closes as umbilical flow stops, after atrial pressure changes.', ar: 'القناة الوريدية تنغلق بتوقف تدفق سري بعد تغيرات ضغط أذيني قلبي مبكر.' },
      { en: 'Umbilical arteries constrict with cord clamping but are vessels, not shunts.', ar: 'شرايين سرية تنقبض بمشبك حبل لكنها أوعية لا تحويلات قلبية داخلية أصلاً.' },
      { en: 'Aorta remains the main systemic artery throughout life after birth.', ar: 'الأبهر يبقى شرياناً جهازياً رئيسياً طوال الحياة بعد الولادة دون انغلاق أبداً.' },
      { en: 'Correct — rising left atrial pressure closes the foramen ovale functionally first.', ar: 'صحيح — ارتفاع ضغط أذين أيسر يغلق ثقبة بيضوية وظيفياً أولاً بعد الولادة.' },
    ],
  },
  'q-L10-025-04': {
    vignette: { en: 'A sleeping term newborn is assessed during routine postnatal observations.', ar: 'مولود ناضج نائم يقيم أثناء ملاحظات روتينية بعد الولادة بقسم الأمومة.' },
    optionRationales: [
      { en: 'Correct — resting newborn heart rate normally sits within this higher range.', ar: 'صحيح — معدل قلب مولود راحة يقع طبيعياً ضمن هذا النطاق الأعلى المعتاد.' },
      { en: 'That slower range suits older children and adults, not newborns.', ar: 'ذلك النطاق الأبطأ يناسب أطفالاً أكبر وبالغين لا مواليد جدداً راحة طبيعياً.' },
      { en: 'Such extreme tachycardia suggests arrhythmia or severe distress needing escalation.', ar: 'تسارع قلب شديد كهذا يشير اضطراب نظم أو ضائقة شديدة تحتاج تصعيداً.' },
      { en: 'That bradycardia range demands resuscitation assessment in a newborn immediately.', ar: 'نطاق بطء قلب ذاك يتطلب تقييم إنعاش لدى مولود فوراً دون انتظار.' },
    ],
  },
  'q-L10-025-05': {
    vignette: { en: 'Parents watch nappies for the first dark sticky stool.', ar: 'والدان يراقبان حفاضات لأول براز داكن لزج يخرجه مولودهما الجديد بالبيت.' },
    optionRationales: [
      { en: 'Waiting a week misses obstruction signs that need earlier surgical review.', ar: 'انتظار أسبوع يفوت علامات انسداد تحتاج مراجعة جراحية أبكر بكثير لدى مولود.' },
      { en: 'Correct — meconium normally passes within the first day or two.', ar: 'صحيح — العقي يمر طبيعياً خلال اليوم الأول أو الثاني بعد الولادة عادة.' },
      { en: 'Many healthy babies take longer than the first hour to stool.', ar: 'أطفال أصحاء كثيرون يحتاجون أطول من ساعة أولى لإخراج براز بعد ولادة.' },
      { en: 'Two weeks without meconium would indicate serious bowel obstruction untreated.', ar: 'أسبوعان دون عقي يشيران انسداد أمعاء خطيراً غير معالج لدى مولود جديد.' },
    ],
  },
  'q-L10-025-06': {
    vignette: { en: 'A small newborn feeds poorly and becomes jittery between feeds.', ar: 'مولود صغير يرضع ضعيفاً ويصبح مرتجفاً بين رضعات متكررة بقسم حديثي ولادة.' },
    optionRationales: [
      { en: 'Insulin resistance raises glucose, opposite of newborn hypoglycaemia risk described here.', ar: 'مقاومة إنسولين ترفع غلوكوزاً عكس خطر نقص سكر مولود موصوف هنا تماماً.' },
      { en: 'A large liver would store more glycogen, protecting against low glucose.', ar: 'كبد كبير يخزن غليكوجين أكثر حامياً ضد غلوكوز منخفض لدى مولود جديد.' },
      { en: 'Correct — limited glycogen stores with high metabolic rate deplete glucose quickly.', ar: 'صحيح — مخازن غليكوجين محدودة بمعدل أيض عالٍ تستنفد غلوكوزاً بسرعة لدى مولود.' },
      { en: 'Newborn metabolism is high, consuming glucose fast rather than slowly.', ar: 'أيض مولود عالٍ يستهلك غلوكوزاً بسرعة لا ببطء كما يقترح الخيار خطأ.' },
    ],
  },
  'q-L10-025-07': {
    vignette: { en: 'Mild yellowing appears in a well feeding term baby.', ar: 'اصفرار خفيف يظهر لدى طفل ناضج يرضع جيداً بعد أيام من ولادة.' },
    optionRationales: [
      { en: 'Liver failure causes illness and coagulopathy, not simple physiological jaundice pattern.', ar: 'فشل كبد يسبب مرضاً واعتلال تخثر لا نمط يرقان فيزيولوجي بسيط معتاد.' },
      { en: 'Biliary atresia gives pale stools and dark urine, needing surgery.', ar: 'رتق صفراوي يعطي برازاً شاحباً وبولاً داكناً محتاجاً جراحة عاجلة لدى رضيع.' },
      { en: 'Sepsis can worsen jaundice but is not the physiological mechanism itself.', ar: 'إنتان قد يفاقم يرقاناً لكنه ليس آلية فيزيولوجية نفسها لدى مولود سليم.' },
      { en: 'Correct — immature liver conjugation lets unconjugated bilirubin accumulate transiently after birth.', ar: 'صحيح — اقتران كبد غير ناضج يتيح بيليروبين غير مقترن يتراكم عابراً بعد ولادة.' },
    ],
  },
  'q-L10-025-08': {
    vignette: { en: 'Breathing effort is assessed in a newborn after caesarean birth.', ar: 'جهد تنفس يقيم لدى مولود بعد ولادة قيصرية بقسم حديثي الولادة اليوم.' },
    optionRationales: [
      { en: 'Correct — grunting with chest recession signals respiratory distress needing urgent assessment.', ar: 'صحيح — أنين مع انكماش صدر يشير ضائقة تنفس تحتاج تقييماً عاجلاً فورياً.' },
      { en: 'Pink skin suggests adequate oxygenation, reassuring rather than distressing clinically.', ar: 'جلد وردي يشير أكسجة كافية مطمئناً لا مقلقاً سريرياً لدى مولود جديد.' },
      { en: 'Quiet sleep without effort is normal transition, not respiratory distress.', ar: 'نوم هادئ دون جهد انتقال طبيعي لا ضائقة تنفس لدى مولود سليم.' },
      { en: 'Feeding well requires coordinated breathing and argues against significant distress.', ar: 'رضاعة جيدة تتطلب تنفساً منسقاً وتجادل ضد ضائقة مهمة لدى مولود جديد.' },
    ],
  },
  'q-L10-025-09': {
    vignette: { en: 'A fetal vessel between aorta and pulmonary artery narrows.', ar: 'وعاء جنيني بين أبهر وشريان رئوي يضيق بعد ولادة طفل ناضج سليم.' },
    optionRationales: [
      { en: 'Falling oxygen keeps the ductus open, as in fetal life.', ar: 'انخفاض أكسجين يبقي قناة شريانية مفتوحة كما بحياة جنينية قبل ولادة تماماً.' },
      { en: 'Correct — rising oxygen with falling prostaglandins stimulates ductus arteriosus closure after birth.', ar: 'صحيح — ارتفاع أكسجين بانخفاض بروستاغلاندين يحفز انغلاق قناة شريانية بعد ولادة طبيعية.' },
      { en: 'Hypothermia endangers newborns and is never used to close ductus.', ar: 'انخفاض حرارة يعرض مواليد خطراً ولا يستخدم أبداً لإغلاق قناة شريانية علاجياً.' },
      { en: 'Feeding supports glucose and growth, not ductal smooth muscle constriction directly.', ar: 'رضاعة تدعم غلوكوزاً ونمواً لا انقباض عضلة قناة ملساء مباشرة لدى مولود.' },
    ],
  },
  'q-L10-025-10': {
    vignette: { en: 'Central cyanosis persists minutes after birth despite drying stimulation.', ar: 'زرقة مركزية تستمر دقائق بعد ولادة رغم تجفيف وتحفيز مولود جديد فوراً.' },
    optionRationales: [
      { en: 'Wrapping and watching delays ventilation while heart rate stays dangerously low.', ar: 'لف ومراقبة يؤخران تهوية بينما معدل قلب يبقى منخفضاً خطيراً لدى مولود.' },
      { en: 'Vitamin K prevents bleeding later; breathing support cannot wait behind it.', ar: 'فيتامين كاف يمنع نزيفاً لاحقاً ودعم تنفس لا يمكن ينتظر خلفه أبداً.' },
      { en: 'Correct — start newborn resuscitation support and call for help immediately now.', ar: 'صحيح — ابدأ دعم إنعاش مولود واتصل مساعدة فوراً الآن دون أي تأخير.' },
      { en: 'Weighing is routine measurement that must never precede resuscitation support urgently.', ar: 'وزن قياس روتيني يجب لا يسبق دعم إنعاش عاجلاً أبداً لدى مولود متدهور.' },
    ],
  },
  'q-L10-025-11': {
    vignette: { en: 'No dark stool has appeared two days after birth yet.', ar: 'لم يظهر براز داكن بعد يومين من ولادة طفل بالمستشفى حتى الآن.' },
    optionRationales: [
      { en: 'Reassurance alone misses possible obstruction or Hirschsprung disease needing assessment.', ar: 'طمأنة وحدها تفوت انسداداً محتملاً أو مرض هيرشسبرونغ يحتاج تقييماً طبياً عاجلاً.' },
      { en: 'Water fills stomach without nutrition and does not relieve obstruction.', ar: 'ماء يملأ معدة دون تغذية ولا يخفف انسداد أمعاء لدى مولود جديد.' },
      { en: 'Ignoring delayed meconium risks vomiting, distension and perforation from obstruction.', ar: 'تجاهل عقي مؤجل يخاطر قيئاً وانتفاخاً وثقباً من انسداد أمعاء خطير محتمل.' },
      { en: 'Correct — report delayed meconium for assessment of possible bowel obstruction promptly.', ar: 'صحيح — أبلغ عقياً مؤجلاً لتقييم انسداد أمعاء محتمل بسرعة دون تأخير إضافي.' },
    ],
  },
  'q-L10-025-12': {
    vignette: { en: 'A wet newborn cools rapidly in the delivery room air.', ar: 'مولود مبلل يبرد بسرعة بهواء غرفة ولادة بارد نسبياً بعد خروج مباشرة.' },
    optionRationales: [
      { en: 'Correct — drying plus skin-to-skin under warm cover prevents major heat loss.', ar: 'صحيح — تجفيف مع جلد لجلد تحت غطاء دافئ يمنع فقدان حرارة كبيراً.' },
      { en: 'Immediate bathing wets skin again and accelerates evaporative cooling dangerously fast.', ar: 'استحمام فوري يبلل جلداً مجدداً ويسرع تبريداً تبخيرياً خطيراً بسرعة لدى مولود.' },
      { en: 'A cold room increases radiant and convective losses from newborn skin.', ar: 'غرفة باردة تزيد فقدان إشعاع وحمل من جلد مولود جديد بسرعة كبيرة.' },
      { en: 'An open cot exposes the baby to draughts and cold surroundings.', ar: 'سرير مفتوح يعرض طفلاً تيارات هواء ومحيط بارد يسرق حرارة جسمه الصغير.' },
    ],
  },
  // quiz-NV-L10-026 — APGAR Scoring in the First Minutes
  'q-L10-026-01': {
    vignette: { en: 'The birth team records newborn condition at standard early times.', ar: 'فريق ولادة يسجل حالة مولود بأوقات مبكرة قياسية بعد خروج طفل مباشرة.' },
    optionRationales: [
      { en: 'Later scores follow low early scores; routine timing starts much earlier.', ar: 'درجات لاحقة تتبع درجات مبكرة منخفضة وتوقيت روتيني يبدأ أبكر بكثير عادة.' },
      { en: 'Waiting an hour misses transition problems needing immediate resuscitation support now.', ar: 'انتظار ساعة يفوت مشكلات انتقال تحتاج دعم إنعاش فورياً الآن لدى مولود.' },
      { en: 'Correct — APGAR is scored at one and five minutes after birth.', ar: 'صحيح — أبغار يقيم عند دقيقة وخمس دقائق بعد ولادة طفل مباشرة عادة.' },
      { en: 'A single birth score cannot show response to resuscitation over time.', ar: 'درجة ولادة وحيدة لا تظهر استجابة إنعاش عبر وقت لدى مولود متدهور.' },
    ],
  },
  'q-L10-026-02': {
    vignette: { en: 'Five signs are each scored during newborn transition assessment routinely.', ar: 'خمس علامات تقيم كل منها أثناء تقييم انتقال مولود روتينياً بعد ولادة.' },
    optionRationales: [
      { en: 'Five is the number of signs, not their maximum combined score.', ar: 'خمسة عدد علامات لا درجتها القصوى مجمعة بتقييم أبغار مولود جديد قياسي.' },
      { en: 'Twelve exceeds the scale because no sign scores above two.', ar: 'اثنا عشر يتجاوز مقياساً لأن لا علامة تسجل فوق اثنين بتقييم أبغار.' },
      { en: 'Twenty would require four points per sign, which APGAR never awards.', ar: 'عشرون يتطلب أربع نقاط لكل علامة وهو ما لا يمنحه أبغار أبداً.' },
      { en: 'Correct — five signs scoring up to two each give maximum ten.', ar: 'صحيح — خمس علامات حتى اثنين لكل منها تعطي حداً أقصى عشرة كاملة.' },
    ],
  },
  'q-L10-026-03': {
    vignette: { en: 'Heart rate is counted while drying a vigorous newborn baby.', ar: 'معدل قلب يعد أثناء تجفيف مولود نشيط بعد ولادة طبيعية سريعة اليوم.' },
    optionRationales: [
      { en: 'Correct — heart rate above one hundred earns full pulse points here.', ar: 'صحيح — معدل قلب فوق مئة يكسب نقاط نبض كاملة هنا بتقييم أبغار.' },
      { en: 'Below one hundred scores one and may need ventilation support.', ar: 'تحت مئة يسجل واحداً وقد يحتاج دعم تهوية لدى مولود جديد متدهور.' },
      { en: 'Absent pulse scores zero and demands full resuscitation immediately without delay.', ar: 'نبض غائب يسجل صفراً ويتطلب إنعاشاً كاملاً فوراً دون تأخير لدى مولود.' },
      { en: 'Sixty is below one hundred, so it cannot score full points.', ar: 'ستون تحت مئة لذا لا يمكن يسجل نقاطاً كاملة بتقييم نبض أبغار.' },
    ],
  },
  'q-L10-026-04': {
    vignette: { en: 'Hands and feet look blue while the trunk is pink.', ar: 'يدان وقدمان تبدوان زرقاوين بينما جذع مولود وردي بعد ولادة مباشرة اليوم.' },
    optionRationales: [
      { en: 'Full appearance points require the whole baby pink, including extremities.', ar: 'نقاط مظهر كاملة تتطلب طفلاً كله وردياً شاملاً أطرافاً زرقاء حالياً بوضوح ظاهر.' },
      { en: 'Correct — acrocyanosis with pink body scores one for appearance component.', ar: 'صحيح — زرقة أطراف بجسم وردي تسجل واحداً لمكون مظهر بتقييم أبغار قياسي.' },
      { en: 'Zero appearance means blue or pale all over, not acrocyanosis.', ar: 'مظهر صفر يعني أزرق أو شاحباً كلياً لا زرقة أطراف فقط معتادة.' },
      { en: 'No APGAR component ever scores three; maximum per sign is two.', ar: 'لا مكون أبغار يسجل ثلاثة أبداً وحد أقصى لكل علامة اثنان فقط.' },
    ],
  },
  'q-L10-026-05': {
    vignette: { en: 'A limp pale baby barely breathes one minute after birth.', ar: 'طفل مرتخٍ شاحب يكاد يتنفس بعد دقيقة من ولادة صعبة بالمستشفى اليوم.' },
    optionRationales: [
      { en: 'Normal scores are high; three indicates a baby in serious trouble.', ar: 'درجات طبيعية مرتفعة وثلاثة تشير طفلاً بمشكلة خطيرة تحتاج إنعاشاً فورياً الآن.' },
      { en: 'Mild depression describes higher scores, not a score this low.', ar: 'اكتئاب خفيف يصف درجات أعلى لا درجة منخفضة كهذه لدى مولود متدهور.' },
      { en: 'Correct — score three means severe depression needing immediate resuscitation support now.', ar: 'صحيح — درجة ثلاثة تعني اكتئاباً شديداً يحتاج دعم إنعاش فورياً الآن دون انتظار.' },
      { en: 'Excellent condition would score near ten with vigorous crying and movement.', ar: 'حالة ممتازة تسجل قرب عشرة ببكاء وحركة نشيطة لدى مولود سليم تماماً.' },
    ],
  },
  'q-L10-026-06': {
    vignette: { en: 'Students list the five components from the APGAR mnemonic together.', ar: 'طلاب يدرجون مكونات خمسة من اختصار أبغار معاً بدرس تمريض حديثي ولادة.' },
    optionRationales: [
      { en: 'Pulse is a core APGAR component scored from newborn heart rate.', ar: 'نبض مكون أبغار أساسي يقيم من معدل قلب مولود جديد بعد ولادة.' },
      { en: 'Respiration is scored from cry and breathing effort at birth assessment.', ar: 'تنفس يقيم من بكاء وجهد تنفس بتقييم ولادة مولود جديد مباشرة عادة.' },
      { en: 'Tone reflects muscle activity and flexion in the newborn assessment.', ar: 'توتر يعكس نشاط عضلة وثنياً بتقييم مولود جديد بعد ولادة طبيعية مباشرة.' },
      { en: 'Correct — blood glucose is checked separately and never part of APGAR.', ar: 'صحيح — غلوكوز دم يفحص منفصلاً ولا جزء أبغار أبداً بتقييم مولود قياسي.' },
    ],
  },
  'q-L10-026-07': {
    vignette: { en: 'Stimulation produces no grimace, cough or cry from baby.', ar: 'تحفيز لا ينتج تجهماً أو سعالاً أو بكاء من طفل مولود متدهور.' },
    optionRationales: [
      { en: 'Correct — absent reflex irritability scores zero and signals severe depression.', ar: 'صحيح — غياب استثارة منعكس يسجل صفراً ويشير اكتئاباً شديداً لدى مولود متدهور.' },
      { en: 'One point requires some grimace or weak response to stimulation.', ar: 'نقطة واحدة تتطلب تجهماً ما أو استجابة ضعيفة لتحفيز مولود جديد مباشرة.' },
      { en: 'Two points require vigorous cry, cough or sneeze on stimulation.', ar: 'نقطتان تتطلبان بكاء نشيطاً أو سعالاً أو عطساً عند تحفيز مولود سليم.' },
      { en: 'Three points do not exist anywhere in APGAR component scoring.', ar: 'ثلاث نقاط لا توجد بأي مكان بتقييم مكونات أبغار مولود قياسي أبداً.' },
    ],
  },
  'q-L10-026-08': {
    vignette: { en: 'Limbs hang completely limp when the newborn is lifted gently.', ar: 'أطراف تتدلى مرتخية كلياً عندما يرفع مولود بلطف بعد ولادة صعبة اليوم.' },
    optionRationales: [
      { en: 'One tone point requires some flexion, which flaccid limbs lack entirely.', ar: 'نقطة توتر واحدة تتطلب ثنياً ما تفتقده أطراف مرتخية كلياً لدى مولود.' },
      { en: 'Correct — flaccid tone scores zero until active movement returns with resuscitation.', ar: 'صحيح — توتر مرتخٍ يسجل صفراً حتى تعود حركة نشطة مع إنعاش مولود.' },
      { en: 'Two tone points mean active motion, opposite of complete flaccidity here.', ar: 'نقطتا توتر تعنيان حركة نشطة عكس ارتخاء كامل هنا لدى مولود متدهور.' },
      { en: 'APGAR components cap at two, so three is an impossible score.', ar: 'مكونات أبغار حدها اثنان لذا ثلاثة درجة مستحيلة بتقييم مولود قياسي أبداً.' },
    ],
  },
  'q-L10-026-09': {
    vignette: { en: 'Scores rise across repeated assessments during newborn resuscitation efforts today.', ar: 'درجات ترتفع عبر تقييمات متكررة أثناء جهود إنعاش مولود اليوم بالمستشفى صباحاً.' },
    optionRationales: [
      { en: 'APGAR does not predict intelligence or later school performance for children.', ar: 'أبغار لا يتنبأ ذكاء أو أداء مدرسياً لاحقاً لأطفال بعد سنوات طويلة.' },
      { en: 'Sepsis diagnosis needs cultures and clinical signs, not APGAR trend alone.', ar: 'تشخيص إنتان يحتاج مزارع وعلامات سريرية لا اتجاه أبغار وحده لدى مولود.' },
      { en: 'Correct — rising trend shows whether resuscitation is working over time.', ar: 'صحيح — اتجاه صاعد يظهر ما إذا إنعاش يعمل عبر وقت لدى مولود.' },
      { en: 'Weight comes from scales, unrelated to APGAR components or their trend.', ar: 'وزن يأتي موازين لا علاقة له بمكونات أبغار أو اتجاهها عبر وقت.' },
    ],
  },
  'q-L10-026-10': {
    vignette: { en: 'Moderate depression is scored one minute after a difficult birth.', ar: 'اكتئاب متوسط يقيم بعد دقيقة من ولادة صعبة لطفل بالمستشفى اليوم صباحاً.' },
    optionRationales: [
      { en: 'Waiting wastes minutes when ventilation support could reverse depression quickly.', ar: 'انتظار يهدر دقائق عندما دعم تهوية قد يعكس اكتئاباً بسرعة لدى مولود.' },
      { en: 'Weighing delays drying, stimulation and breathing support this baby needs now.', ar: 'وزن يؤخر تجفيفاً وتحفيزاً ودعم تنفس يحتاجه طفل هذا الآن فوراً دون تأخير.' },
      { en: 'Bathing cools and stresses a depressed newborn needing resuscitation support first.', ar: 'استحمام يبرد ويجهد مولوداً مكتئباً يحتاج دعم إنعاش أولاً قبل أي روتين.' },
      { en: 'Correct — dry, stimulate, support breathing and rescore without delaying resuscitation.', ar: 'صحيح — جفف وحفز وادعم تنفساً وأعد تقييماً دون تأخير إنعاش مولود متدهور.' },
    ],
  },
  'q-L10-026-11': {
    vignette: { en: 'Parents fear a near-normal score means something went wrong.', ar: 'والدان يخافان درجة قرب طبيعية تعني شيئاً سار خطأ بولادة طفلهما اليوم.' },
    optionRationales: [
      { en: 'Correct — explain eight is reassuring and blue extremities are common initially.', ar: 'صحيح — اشرح ثمانية مطمئنة وزرقة أطراف شائعة مبدئياً بعد ولادة مولود سليم.' },
      { en: 'Calling eight dangerous misleads parents and creates needless panic and guilt.', ar: 'وصف ثمانية خطيرة يضلل والدين ويخلق ذعراً وذنباً غير لازمين بعد ولادة.' },
      { en: 'Avoiding explanation leaves parents imagining worse outcomes than reality shows.', ar: 'تجنب شرح يترك والدين يتخيلان نتائج أسوأ مما تظهره حقيقة سريرية مطمئنة.' },
      { en: 'Promising perfection is dishonest; scores describe transition, not future health.', ar: 'وعد كمال غير صادق ودرجات تصف انتقالاً لا صحة مستقبلية مضمونة للطفل.' },
    ],
  },
  'q-L10-026-12': {
    vignette: { en: 'A depressed newborn needs ventilation while scoring continues alongside resuscitation.', ar: 'مولود مكتئب يحتاج تهوية بينما تقييم يستمر بجانب إنعاش فريق ولادة فوراً.' },
    optionRationales: [
      { en: 'APGAR alone does not predict cerebral palsy or long-term disability reliably.', ar: 'أبغار وحده لا يتنبأ شللاً دماغياً أو إعاقة طويلة أمد بموثوقية كافية.' },
      { en: 'Correct — scoring must never delay resuscitation when a newborn needs support.', ar: 'صحيح — تقييم يجب لا يؤخر إنعاشاً أبداً عندما مولود يحتاج دعماً فورياً.' },
      { en: 'Full examination still follows; APGAR only summarises immediate transition condition.', ar: 'فحص كامل ما زال يتبع وأبغار يلخص حالة انتقال فورية فقط لدى مولود.' },
      { en: 'Pain assessment uses different tools and observations in newborn care practice.', ar: 'تقييم ألم يستخدم أدوات وملاحظات مختلفة بممارسة رعاية مولود حديث يومية عادة.' },
    ],
  },
  // quiz-NV-L10-027 — Newborn Assessment: A Head-to-Toe Approach
  'q-L10-027-01': {
    vignette: { en: 'Birth weight is plotted against gestation on the growth chart.', ar: 'وزن ولادة يرسم ضد حمل على مخطط نمو مولود جديد بالمستشفى اليوم.' },
    optionRationales: [
      { en: 'That weight suggests preterm or growth restriction needing specialist neonatal care.', ar: 'وزن ذاك يشير خداجاً أو تقييد نمو يحتاج رعاية حديثي ولادة متخصصة.' },
      { en: 'Such macrosomia risks shoulder dystocia, hypoglycaemia and birth injury complications significantly.', ar: 'عملقة كهذه تخاطر عسر كتف ونقص سكر ومضاعفات إصابة ولادة بشكل مهم.' },
      { en: 'Extremely low weight implies extreme prematurity with intensive care needs immediately.', ar: 'وزن منخفض للغاية يعني خداجاً شديداً باحتياجات عناية مركزة فورية لدى مولود.' },
      { en: 'Correct — most term babies fall within this usual birth weight range.', ar: 'صحيح — معظم أطفال ناضجين يقعون ضمن نطاق وزن ولادة معتاد هذا طبيعياً.' },
    ],
  },
  'q-L10-027-02': {
    vignette: { en: 'Palpation checks the soft spots on a newborn skull gently.', ar: 'جس يفحص بقعاً لينة على جمجمة مولود بلطف أثناء فحص روتيني شامل.' },
    optionRationales: [
      { en: 'Correct — fontanelles normally feel soft and flat in a well newborn.', ar: 'صحيح — يوافيخ تبدو لينة ومسطحة طبيعياً لدى مولود سليم بحالة جيدة عادة.' },
      { en: 'Hard bulging fontanelle suggests raised intracranial pressure needing urgent review.', ar: 'يافوخ صلب منتفخ يشير ضغطاً داخل جمجمة مرتفعاً يحتاج مراجعة عاجلة فورية.' },
      { en: 'Sunken fontanelle suggests dehydration, not a normal finding at assessment.', ar: 'يافوخ غائر يشير جفافاً لا موجوداً طبيعياً بتقييم مولود جديد روتيني شامل.' },
      { en: 'Fontanelles are present at birth and close gradually over months.', ar: 'يوافيخ حاضرة عند ولادة وتنغلق تدريجياً عبر أشهر نمو طفل رضيع طبيعي.' },
    ],
  },
  'q-L10-027-03': {
    vignette: { en: 'Ophthalmoscope light is shone toward each newborn eye briefly.', ar: 'ضوء منظار عين يسلط نحو كل عين مولود أثناء فحص روتيني شامل.' },
    optionRationales: [
      { en: 'Ears are assessed by hearing screening, not red reflex examination technique.', ar: 'آذان تقيم بفحص سمع لا تقنية فحص انعكاس أحمر عيني لدى مولود.' },
      { en: 'Correct — red reflex examination checks eyes for cataract or retinoblastoma signs.', ar: 'صحيح — فحص انعكاس أحمر يفحص عينين علامات ساد أو ورم أرومة شبكية.' },
      { en: 'Lungs are assessed by breathing effort, colour and auscultation findings instead.', ar: 'رئتان تقيمّان جهد تنفس ولوناً وموجودات تسمع بدلاً من انعكاس أحمر عيني.' },
      { en: 'Hips are examined with stability manoeuvres, unrelated to red reflex testing.', ar: 'وركان يفحصان مناورات ثبات لا علاقة لها بفحص انعكاس أحمر عيني أبداً.' },
    ],
  },
  'q-L10-027-04': {
    vignette: { en: 'Early findings are sorted into normal transition versus pathology.', ar: 'موجودات مبكرة تصنف انتقالاً طبيعياً مقابل مرض لدى مولود جديد بعد ولادة.' },
    optionRationales: [
      { en: 'Milia are tiny white spots that resolve without treatment over weeks.', ar: 'دخنيات بقع بيضاء صغيرة تزول دون علاج عبر أسابيع لدى مولود سليم.' },
      { en: 'Erythema toxicum is a harmless blotchy rash of well newborns.', ar: 'حمامى سمية طفح مبقع غير ضار لمواليد أصحاء بأيام أولى بعد ولادة.' },
      { en: 'Correct — jaundice within the first day is pathological until proven otherwise.', ar: 'صحيح — يرقان خلال يوم أول مرضي حتى يثبت عكس ذلك بتقييم عاجل.' },
      { en: 'Acrocyanosis is common while circulation transitions after birth in term babies.', ar: 'زرقة أطراف شائعة بينما دورة تنتقل بعد ولادة لدى أطفال ناضجين أصحاء.' },
    ],
  },
  'q-L10-027-05': {
    vignette: { en: 'A firm scalp swelling stops sharply at suture lines.', ar: 'تورم فروة رأس صلب يتوقف بحدة عند خطوط دروز جمجمة مولود جديد.' },
    optionRationales: [
      { en: 'Swelling crossing sutures describes caput succedaneum, a different birth swelling.', ar: 'تورم يعبر دروزاً يصف حدبة مصلية تورم ولادة مختلفاً عن ورم دموي رأسي.' },
      { en: 'A rash is surface skin change, not a contained blood collection.', ar: 'طفح تغير جلد سطحي لا تجمع دم محتوى تحت سمحاق جمجمة مولود.' },
      { en: 'Skull fracture is bone injury, sometimes underlying but not this definition.', ar: 'كسر جمجمة إصابة عظم قد تكمن تحت لكن ليست تعريفاً هذا سريرياً.' },
      { en: 'Correct — cephalohaematoma is subperiosteal bleeding limited by suture lines anatomically.', ar: 'صحيح — ورم دموي رأسي نزيف تحت سمحاق محدود بخطوط دروز تشريحياً لدى مولود.' },
    ],
  },
  'q-L10-027-06': {
    vignette: { en: 'Groin pulses cannot be felt during newborn cardiovascular examination today.', ar: 'نبضات أربية لا يمكن شعورها أثناء فحص قلب وعائي مولود اليوم صباحاً.' },
    optionRationales: [
      { en: 'Correct — absent femoral pulses suggest coarctation of the aorta needing assessment.', ar: 'صحيح — غياب نبضات فخذية يشير تضيق أبهر يحتاج تقييماً قلبياً عاجلاً متخصصاً.' },
      { en: 'Absent femoral pulses are never dismissed as normal in newborns.', ar: 'غياب نبضات فخذية لا يرفض طبيعياً أبداً لدى مواليد جدد بفحص قلبي.' },
      { en: 'Sepsis causes perfusion changes but not this specific pulse pattern.', ar: 'إنتان يسبب تغيرات تروية لكن لا نمط نبض محدداً هذا لدى مولود.' },
      { en: 'Jaundice reflects bilirubin levels, unrelated to femoral pulse absence finding.', ar: 'يرقان يعكس مستويات بيليروبين لا علاقة له بموجود غياب نبض فخذي أبداً.' },
    ],
  },
  'q-L10-027-07': {
    vignette: { en: 'Green vomit follows feeds in a distended newborn abdomen.', ar: 'قيء أخضر يتبع رضعات ببطن مولود منتفخ بقسم حديثي ولادة اليوم صباحاً.' },
    optionRationales: [
      { en: 'Overfeeding causes milky possets, not green bilious vomiting after feeds.', ar: 'إفراط رضاعة يسبب قلساً حليبياً لا قيئاً صفراوياً أخضر بعد رضعات متكررة أبداً.' },
      { en: 'Correct — bilious vomiting suggests intestinal obstruction needing urgent surgical review immediately.', ar: 'صحيح — قيء صفراوي يشير انسداد أمعاء يحتاج مراجعة جراحية عاجلة فوراً دون تأخير.' },
      { en: 'Reflux brings milk upward, not bile-stained green intestinal contents repeatedly.', ar: 'ارتجاع يجلب حليباً لأعلى لا محتويات أمعاء خضراء مصبوغة صفراء مراراً لدى مولود.' },
      { en: 'Green vomiting is never normal and must always be escalated.', ar: 'قيء أخضر ليس طبيعياً أبداً ويجب تصعيده دائماً لدى مولود جديد فوراً.' },
    ],
  },
  'q-L10-027-08': {
    vignette: { en: 'Legs are gently abducted during the routine newborn examination.', ar: 'ساقان تبعدان بلطف أثناء فحص مولود روتيني شامل بقسم أمومة اليوم صباحاً.' },
    optionRationales: [
      { en: 'Fracture is not the target of routine hip stability examination manoeuvres.', ar: 'كسر ليس هدف مناورات فحص ثبات ورك روتينية لدى مولود جديد سليم.' },
      { en: 'Hip infection presents with pain and fever, not screening manoeuvre findings.', ar: 'عدوى ورك تظهر ألماً وحمى لا موجودات مناورة فحص روتينية لدى مولود.' },
      { en: 'Correct — hip examination screens for developmental dysplasia enabling early harness treatment.', ar: 'صحيح — فحص ورك يفحص خلل تنسج تطورياً ممكناً علاج حزام مبكراً فعالاً.' },
      { en: 'Jaundice is assessed by skin colour and bilirubin measurement, not hips.', ar: 'يرقان يقيم لون جلد وقياس بيليروبين لا وركين بفحص مولود روتيني شامل.' },
    ],
  },
  'q-L10-027-09': {
    vignette: { en: 'Skin findings are inspected along the newborn spine carefully today.', ar: 'موجودات جلد تفحص على طول عمود مولود فقري بعناية اليوم بفحص شامل.' },
    optionRationales: [
      { en: 'Milia on the nose are harmless and need no reporting.', ar: 'دخنيات على أنف غير ضارة ولا تحتاج إبلاغاً لدى مولود سليم عادة.' },
      { en: 'Mild acrocyanosis is expected transition while peripheral circulation matures after birth.', ar: 'زرقة أطراف خفيفة انتقال متوقع بينما دورة محيطية تنضج بعد ولادة مولود.' },
      { en: 'Erythema toxicum resolves spontaneously in well babies without any treatment needed.', ar: 'حمامى سمية تزول عفوياً لدى أطفال أصحاء دون أي علاج لازم عادة.' },
      { en: 'Correct — dimple with hair tuft suggests occult spinal defect needing reporting.', ar: 'صحيح — غمازة بخصلة شعر تشير عيباً فقرياً خفياً يحتاج إبلاغاً وتقييماً متخصصاً.' },
    ],
  },
  'q-L10-027-10': {
    vignette: { en: 'Early jaundice with poor feeding alarms the postnatal ward nurse.', ar: 'يرقان مبكر برضاعة ضعيفة ينذر ممرضة جناح ما بعد ولادة اليوم صباحاً.' },
    optionRationales: [
      { en: 'Correct — report urgently for bilirubin measurement and sepsis assessment without delay.', ar: 'صحيح — أبلغ عاجلاً لقياس بيليروبين وتقييم إنتان دون تأخير لدى مولود مريض.' },
      { en: 'Reassurance misses haemolysis or sepsis causing early pathological jaundice here.', ar: 'طمأنة تفوت انحلال دم أو إنتاناً يسبب يرقاناً مرضياً مبكراً هنا خطيراً.' },
      { en: 'Sunlight alone is unmeasured, unsafe and delays proper phototherapy assessment.', ar: 'ضوء شمس وحده غير مقاس وغير آمن ويؤخر تقييم علاج ضوئي مناسب.' },
      { en: 'Ignoring early jaundice risks kernicterus and missed serious underlying infection.', ar: 'تجاهل يرقان مبكر يخاطر يرقاناً نووياً وعدوى كامنة خطيرة فائتة لدى مولود.' },
    ],
  },
  'q-L10-027-11': {
    vignette: { en: 'Fast breathing accompanies a murmur on newborn cardiac examination.', ar: 'تنفس سريع يرافق نفخة بفحص قلب مولود جديد بقسم أمومة اليوم صباحاً.' },
    optionRationales: [
      { en: 'Ignoring murmur with tachypnoea misses congenital heart disease until collapse occurs.', ar: 'تجاهل نفخة بتسرع تنفس يفوت مرض قلب خلقياً حتى يحدث انهيار مفاجئ.' },
      { en: 'Correct — escalate for cardiac assessment because combined signs suggest congenital heart disease.', ar: 'صحيح — صعّد لتقييم قلبي لأن علامات مجمعة تشير مرض قلب خلقياً محتملاً.' },
      { en: 'Bathing stresses and cools a baby needing cardiac assessment first urgently.', ar: 'استحمام يجهد ويبرد طفلاً يحتاج تقييماً قلبياً أولاً عاجلاً قبل أي روتين.' },
      { en: 'Extra feeds increase cardiac workload and aspiration risk during tachypnoea episodes.', ar: 'رضعات إضافية تزيد عبء قلب وخطر شفط أثناء نوبات تسرع تنفس مولود.' },
    ],
  },
  'q-L10-027-12': {
    vignette: { en: 'Examination is planned around warmth, sleep and feeding cues today.', ar: 'فحص يخطط حول دفء ونوم وإشارات رضاعة اليوم لدى مولود جديد حساس.' },
    optionRationales: [
      { en: 'Frequent handling fragments sleep and increases stress and heat loss.', ar: 'تعامل متكرر يجزئ نوماً ويزيد إجهاداً وفقدان حرارة لدى مولود جديد حساس.' },
      { en: 'Cold rooms cause cold stress, glucose consumption and crying during examination.', ar: 'غرف باردة تسبب إجهاد برد واستهلاك غلوكوز وبكاء أثناء فحص مولود جديد.' },
      { en: 'Correct — warm environment, gentle handling and clustered care reduce newborn stress.', ar: 'صحيح — بيئة دافئة وتعامل لطيف ورعاية مجمعة تقلل إجهاد مولود جديد بفحص.' },
      { en: 'Loud noise startles newborns and disrupts sleep, feeding and physiological stability.', ar: 'ضوضاء عالية تفزع مواليد وتعطل نوماً ورضاعة واستقراراً فيزيولوجياً لدى طفل صغير.' },
    ],
  },
  // quiz-NV-L10-028 — Thermoregulation in the Newborn: Preventing Heat Loss
  'q-L10-028-01': {
    vignette: { en: 'Amniotic fluid evaporates from wet newborn skin after delivery quickly.', ar: 'سائل أمنيوسي يتبخر من جلد مولود مبلل بعد ولادة بسرعة كبيرة جداً.' },
    optionRationales: [
      { en: 'Correct — drying prevents evaporative heat loss from wet skin after birth.', ar: 'صحيح — تجفيف يمنع فقدان حرارة تبخيرياً من جلد مبلل بعد ولادة مولود.' },
      { en: 'Conduction is direct transfer to cold surfaces, prevented by warming them.', ar: 'توصيل انتقال مباشر لأسطح باردة يمنع بتدفئتها قبل وضع مولود عليها مباشرة.' },
      { en: 'Radiation loses heat to cold walls without contact or wet skin.', ar: 'إشعاع يفقد حرارة لجدران باردة دون تماس أو جلد مبلل لدى مولود.' },
      { en: 'Convection is heat carried away by draughts moving across skin.', ar: 'حمل حرارة تحملها تيارات هواء تتحرك عبر جلد مولود جديد مكشوف بارد.' },
    ],
  },
  'q-L10-028-02': {
    vignette: { en: 'A newborn lies on an unwarmed mattress during examination procedures.', ar: 'مولود يستلقي على فراش غير مدفأ أثناء إجراءات فحص بقسم حديثي ولادة.' },
    optionRationales: [
      { en: 'Evaporation requires wet skin losing moisture into surrounding air currents.', ar: 'تبخر يتطلب جلداً مبللاً يفقد رطوبة بتيارات هواء محيطة حول مولود مكشوف.' },
      { en: 'Correct — direct transfer to a cold mattress is conduction heat loss.', ar: 'صحيح — انتقال مباشر لفراش بارد فقدان حرارة توصيلي لدى مولود جديد مكشوف.' },
      { en: 'Radiation needs no contact, unlike lying directly on cold bedding.', ar: 'إشعاع لا يحتاج تماساً بخلاف استلقاء مباشر على فراش بارد لدى مولود.' },
      { en: 'Convection involves moving air, not contact with a cold surface.', ar: 'حمل يشمل هواء متحركاً لا تماساً بسطح بارد تحت جسم مولود مباشرة.' },
    ],
  },
  'q-L10-028-03': {
    vignette: { en: 'Newborns cannot shiver effectively to generate body heat themselves.', ar: 'مواليد لا يستطيعون ارتعاشاً فعالاً لتوليد حرارة جسم بأنفسهم بعد ولادة مباشرة عادة.' },
    optionRationales: [
      { en: 'Shivering is an adult mechanism newborns cannot use effectively for warmth.', ar: 'ارتعاش آلية بالغين لا يستطيع مواليد استخدامها فعالاً لدفء جسم صغير مكشوف.' },
      { en: 'Sweating cools the body, opposite of heat production newborns need.', ar: 'تعرق يبرد جسماً عكس إنتاج حرارة يحتاجه مواليد جدد بعد ولادة مباشرة.' },
      { en: 'Correct — brown fat metabolism provides non-shivering thermogenesis in newborn babies.', ar: 'صحيح — أيض دهن بني يوفر توليد حرارة دون ارتعاش لدى أطفال مواليد.' },
      { en: 'Brown fat actively generates heat, not merely insulation like white fat.', ar: 'دهن بني يولد حرارة بنشاط لا مجرد عزل كدهن أبيض عادي بالجسم.' },
    ],
  },
  'q-L10-028-04': {
    vignette: { en: 'Delivery room temperature is checked before an expected preterm birth.', ar: 'حرارة غرفة ولادة تفحص قبل ولادة خداج متوقعة بقسم أمومة اليوم صباحاً.' },
    optionRationales: [
      { en: 'That cold room would rapidly chill a wet newborn after birth.', ar: 'غرفة باردة كهذه تبرد مولوداً مبللاً بسرعة بعد ولادة مباشرة بشكل خطير جداً.' },
      { en: 'Excessive heat overheats staff and baby and is not recommended.', ar: 'حرارة مفرطة تسخن طاقماً وطفلاً ولا يوصى بها بغرف ولادة آمنة عادة.' },
      { en: 'Near-freezing conditions would cause severe cold stress and hypoglycaemia quickly.', ar: 'ظروف قرب تجمد تسبب إجهاد برد شديداً ونقص سكر بسرعة لدى مولود.' },
      { en: 'Correct — warm delivery rooms around this range minimise newborn heat loss.', ar: 'صحيح — غرف ولادة دافئة حول نطاق هذا تقلل فقدان حرارة مولود جديد.' },
    ],
  },
  'q-L10-028-05': {
    vignette: { en: 'A cold baby burns fuel faster to maintain body temperature.', ar: 'طفل بارد يحرق وقوداً أسرع لحفاظ حرارة جسم بعد ولادة مباشرة اليوم.' },
    optionRationales: [
      { en: 'Correct — cold stress consumes glucose stores and precipitates neonatal hypoglycaemia quickly.', ar: 'صحيح — إجهاد برد يستهلك مخازن غلوكوز ويرسب نقص سكر مولود بسرعة كبيرة.' },
      { en: 'Glucose falls during cold stress, not rises into hyperglycaemia typically.', ar: 'غلوكوز ينخفض أثناء إجهاد برد لا يرتفع فرط سكر نموذجياً لدى مولود.' },
      { en: 'Polycythaemia has other causes and is not the main cold risk.', ar: 'كثرة حمر لها أسباب أخرى وليست خطر برد رئيسياً لدى مولود جديد.' },
      { en: 'Cold stress more often accompanies hypotension and apnoea in sick newborns.', ar: 'إجهاد برد يرافق غالباً انخفاض ضغط وانقطاع نفس لدى مواليد مرضى ضعفاء جداً.' },
    ],
  },
  'q-L10-028-06': {
    vignette: { en: 'Skin maturity and fat stores differ greatly between newborn groups.', ar: 'نضج جلد ومخازن دهن يختلفان كثيراً بين مجموعات مواليد جدد بالمستشفى اليوم.' },
    optionRationales: [
      { en: 'Term babies have more fat and mature temperature control than preterm.', ar: 'أطفال ناضجون لديهم دهن أكثر وضبط حرارة أنضج من خدج صغار ضعفاء.' },
      { en: 'Correct — preterm low birth weight babies lose heat fastest with least reserves.', ar: 'صحيح — خدج وزن ولادة منخفض يفقدون حرارة أسرع بأقل احتياطيات جسم متاحة.' },
      { en: 'Large babies retain heat better through greater mass and fat stores.', ar: 'أطفال كبار يحتفظون حرارة أفضل بكتلة ومخازن دهن أكبر من مواليد صغار.' },
      { en: 'Older children shiver, move and communicate cold far better than newborns.', ar: 'أطفال أكبر يرتعشون ويتحركون ويتواصلون برداً أفضل بكثير من مواليد جدد صغار.' },
    ],
  },
  'q-L10-028-07': {
    vignette: { en: 'Air currents move across an exposed baby during procedures today.', ar: 'تيارات هواء تتحرك عبر طفل مكشوف أثناء إجراءات اليوم بقسم حديثي ولادة.' },
    optionRationales: [
      { en: 'Warming the scale prevents conduction to a cold weighing surface directly.', ar: 'تدفئة ميزان تمنع توصيلاً لسطح وزن بارد مباشرة تحت جسم مولود مكشوف.' },
      { en: 'Drying skin prevents evaporation, not heat carried by moving air.', ar: 'تجفيف جلد يمنع تبخراً لا حرارة تحملها هواء متحرك عبر جلد مكشوف.' },
      { en: 'Correct — avoiding draughts prevents convection loss from exposed newborn skin surfaces.', ar: 'صحيح — تجنب تيارات يمنع فقدان حمل من أسطح جلد مولود مكشوفة للهواء.' },
      { en: 'Covering the head reduces overall loss but does not stop draughts.', ar: 'تغطية رأس تقلل فقداناً كلياً لكن لا توقف تيارات هواء حول مولود.' },
    ],
  },
  'q-L10-028-08': {
    vignette: { en: 'A cot stands beside a cold exterior wall overnight.', ar: 'سرير طفل يقف بجانب جدار خارجي بارد طوال ليل بجناح أمومة مزدحم.' },
    optionRationales: [
      { en: 'Drying prevents evaporation from wet skin, not radiant loss to walls.', ar: 'تجفيف يمنع تبخراً من جلد مبلل لا فقدان إشعاع لجدران باردة قريبة.' },
      { en: 'Warming the stethoscope prevents conduction during brief chest contact examination only.', ar: 'تدفئة سماعة تمنع توصيلاً أثناء تماس صدر قصير بفحص فقط لدى مولود.' },
      { en: 'Quick bathing still wets skin and increases evaporative cooling risk significantly.', ar: 'استحمام سريع ما زال يبلل جلداً ويزيد خطر تبريد تبخيري بشكل مهم.' },
      { en: 'Correct — keeping cot away from cold walls prevents radiant heat loss.', ar: 'صحيح — إبعاد سرير عن جدران باردة يمنع فقدان حرارة إشعاعياً لدى مولود.' },
    ],
  },
  'q-L10-028-09': {
    vignette: { en: 'A cold newborn becomes quiet and refuses feeds repeatedly today.', ar: 'مولود بارد يصبح هادئاً ويرفض رضعات مراراً اليوم بقسم حديثي ولادة مزدحم.' },
    optionRationales: [
      { en: 'Correct — lethargy with poor feeding signals severe hypothermia and slowed metabolism.', ar: 'صحيح — خمول برضاعة ضعيفة يشير انخفاض حرارة شديداً وأيضاً متباطئاً لدى مولود مريض.' },
      { en: 'Sweating indicates overheating or distress, not severe hypothermia in newborns.', ar: 'تعرق يشير فرط حرارة أو ضائقة لا انخفاض حرارة شديداً لدى مواليد.' },
      { en: 'Fever is raised temperature, opposite of hypothermia being assessed here.', ar: 'حمى حرارة مرتفعة عكس انخفاض حرارة يقيم هنا لدى مولود جديد مريض.' },
      { en: 'Hypertension is not a recognised sign of severe newborn hypothermia.', ar: 'ارتفاع ضغط ليس علامة معروفة انخفاض حرارة مولود شديد بفحص سريري روتيني.' },
    ],
  },
  'q-L10-028-10': {
    vignette: { en: 'A preterm baby is found cold during routine incubator observations.', ar: 'طفل خديج يوجد بارداً أثناء ملاحظات حاضنة روتينية بقسم حديثي ولادة اليوم.' },
    optionRationales: [
      { en: 'Bathing a cold preterm baby worsens heat loss and physiological stress.', ar: 'استحمام طفل خديج بارد يفاقم فقدان حرارة وإجهاداً فيزيولوجياً بشكل خطير جداً.' },
      { en: 'Correct — rewarm gradually, check glucose and escalate for assessment and monitoring.', ar: 'صحيح — أعد تدفئة تدريجياً وافحص غلوكوزاً وصعّد لتقييم ومراقبة مولود خديج بارد.' },
      { en: 'Rapid overheating causes vasodilation, apnoea and instability in preterm babies.', ar: 'فرط تدفئة سريع يسبب توسع أوعية وانقطاع نفس وعدم استقرار لدى خدج.' },
      { en: 'Ignoring hypothermia risks hypoglycaemia, apnoea, sepsis deterioration and death untreated.', ar: 'تجاهل انخفاض حرارة يخاطر نقص سكر وانقطاع نفس وتدهور إنتان وموتاً دون علاج.' },
    ],
  },
  'q-L10-028-11': {
    vignette: { en: 'Parents ask why bathing waits until baby is stable warm.', ar: 'والدان يسألان لماذا استحمام ينتظر حتى طفل مستقر دافئ بعد ولادة مباشرة.' },
    optionRationales: [
      { en: 'Infection prevention matters, but warmth and vernix protection drive delay mainly.', ar: 'منع عدوى يهم لكن دفء وحماية طلاء دهني يقودان تأخيراً أساساً عادة.' },
      { en: 'Feeding improves with skin contact, not specifically delayed bathing itself.', ar: 'رضاعة تتحسن بتماس جلد لا استحمام مؤجل نفسه خصيصاً لدى مولود جديد.' },
      { en: 'Correct — delaying first bath reduces heat loss and newborn stress significantly.', ar: 'صحيح — تأخير استحمام أول يقلل فقدان حرارة وإجهاد مولود بشكل مهم ملحوظ.' },
      { en: 'No law mandates bath timing; evidence and stability guide practice instead.', ar: 'لا قانون يفرض توقيت استحمام وأدلة واستقرار يوجهان ممارسة بدلاً من ذلك.' },
    ],
  },
  'q-L10-028-12': {
    vignette: { en: 'Procedures are grouped to limit uncovering a preterm baby repeatedly.', ar: 'إجراءات تجمع لحد كشف طفل خديج مراراً بقسم حديثي ولادة اليوم صباحاً.' },
    optionRationales: [
      { en: 'Frequent handling increases exposure, stress, desaturation and heat loss in preterm.', ar: 'تعامل متكرر يزيد كشفاً وإجهاداً وانخفاض أكسجة وفقدان حرارة لدى خديج صغير.' },
      { en: 'Open doors create draughts that strip heat by convection from skin.', ar: 'أبواب مفتوحة تخلق تيارات تجرد حرارة بحمل من جلد مولود مكشوف صغير.' },
      { en: 'Cold hands conduct heat away and startle a fragile preterm baby.', ar: 'أيدٍ باردة توصل حرارة بعيداً وتفزع طفلاً خديجاً هشاً أثناء رعاية روتينية.' },
      { en: 'Correct — clustering care on a warm surface minimises exposure and heat loss.', ar: 'صحيح — تجميع رعاية على سطح دافئ يقلل كشفاً وفقدان حرارة لدى مولود.' },
    ],
  },
  // quiz-NV-L10-029 — Neonatal Jaundice: Assessment and Phototherapy Care
  'q-L10-029-01': {
    vignette: { en: 'Yellowing timing helps separate physiological from pathological newborn jaundice causes.', ar: 'توقيت اصفرار يساعد فصل أسباب يرقان مولود فيزيولوجية من مرضية خطيرة مبكرة.' },
    optionRationales: [
      { en: 'Jaundice that early suggests haemolysis or sepsis needing urgent investigation.', ar: 'يرقان مبكر كهذا يشير انحلال دم أو إنتاناً يحتاج تحقيقاً عاجلاً فورياً.' },
      { en: 'Correct — physiological jaundice appears after the first day of life.', ar: 'صحيح — يرقان فيزيولوجي يظهر بعد يوم أول من حياة مولود جديد عادة.' },
      { en: 'Jaundice present at birth is pathological and needs immediate bilirubin testing.', ar: 'يرقان حاضر عند ولادة مرضي ويحتاج فحص بيليروبين فورياً لدى مولود جديد.' },
      { en: 'Prolonged jaundice beyond weeks needs review for biliary or thyroid causes.', ar: 'يرقان مطول بعد أسابيع يحتاج مراجعة أسباب صفراوية أو درقية لدى رضيع.' },
    ],
  },
  'q-L10-029-02': {
    vignette: { en: 'Bright phototherapy lights shine over a jaundiced newborn in cot.', ar: 'أضواء علاج ضوئي ساطعة تسطع فوق مولود مصفر بسرير بقسم حديثي ولادة.' },
    optionRationales: [
      { en: 'Sunglasses fit poorly, slip off and are not designed for newborns.', ar: 'نظارات شمس تناسب ضعيفاً وتنزلق ولا تصمم لمواليد جدد بعلاج ضوئي أبداً.' },
      { en: 'A blanket over the face risks airway obstruction and overheating dangerously.', ar: 'بطانية فوق وجه تخاطر انسداد مجرى وفرط حرارة خطيراً لدى مولود صغير.' },
      { en: 'Correct — fitted eye mask protects the retina during phototherapy treatment sessions.', ar: 'صحيح — قناع عين مناسب يحمي شبكية أثناء جلسات علاج ضوئي ليرقان مولود.' },
      { en: 'Unprotected eyes risk retinal damage from intense phototherapy light exposure prolonged.', ar: 'عيون غير محمية تخاطر تلف شبكية من تعرض ضوء علاج ضوئي شديد مطول.' },
    ],
  },
  'q-L10-029-03': {
    vignette: { en: 'Light therapy gradually fades yellowing in a jaundiced newborn.', ar: 'علاج ضوئي يبهت اصفراراً تدريجياً لدى مولود مصفر بقسم حديثي ولادة اليوم.' },
    optionRationales: [
      { en: 'Phototherapy may warm babies; cooling is not its therapeutic mechanism.', ar: 'علاج ضوئي قد يدفئ أطفالاً وتبريد ليس آليته علاجية ليرقان مولود جديد.' },
      { en: 'More red cells would increase bilirubin load, worsening jaundice not treating.', ar: 'خلايا حمراء أكثر تزيد حمل بيليروبين مفاقمة يرقاناً لا معالجة إياه أبداً.' },
      { en: 'Feeding continues during treatment and helps bilirubin leave through stool.', ar: 'رضاعة تستمر أثناء علاج وتساعد بيليروبين يغادر عبر براز مولود مصفر تدريجياً.' },
      { en: 'Correct — light converts bilirubin into water-soluble forms excreted without liver conjugation.', ar: 'صحيح — ضوء يحول بيليروبين أشكالاً ذوابة ماء تطرح دون اقتران كبد ناضج.' },
    ],
  },
  'q-L10-029-04': {
    vignette: { en: 'Stool and urine colours are checked in prolonged newborn jaundice.', ar: 'ألوان براز وبول تفحص بيرقان مولود مطول بقسم حديثي ولادة اليوم صباحاً.' },
    optionRationales: [
      { en: 'Correct — pale stools with dark urine suggest blocked bile flow urgently.', ar: 'صحيح — براز شاحب ببول داكن يشير تدفق صفراء مسدوداً عاجلاً لدى رضيع.' },
      { en: 'Acrocyanosis is circulation transition, unrelated to bile duct obstruction signs.', ar: 'زرقة أطراف انتقال دورة لا علاقة لها بعلامات انسداد قناة صفراوية أبداً.' },
      { en: 'Milia are harmless skin spots, not cholestasis or liver disease signs.', ar: 'دخنيات بقع جلد غير ضارة لا علامات ركود صفراوي أو مرض كبد.' },
      { en: 'Hiccups are common newborn behaviour without biliary significance in assessment.', ar: 'فواق سلوك مولود شائع دون أهمية صفراوية بتقييم يرقان مطول لدى رضيع.' },
    ],
  },
  'q-L10-029-05': {
    vignette: { en: 'Age at jaundice onset is compared between several newborn babies.', ar: 'عمر بدء يرقان يقارن بين أطفال مواليد عدة بقسم أمومة اليوم صباحاً.' },
    optionRationales: [
      { en: 'Jaundice then often fits physiological pattern if baby feeds well.', ar: 'يرقان عندها يناسب غالباً نمطاً فيزيولوجياً إذا طفل يرضع جيداً بحالة مستقرة.' },
      { en: 'Correct — jaundice within hours of birth suggests haemolysis or sepsis urgently.', ar: 'صحيح — يرقان خلال ساعات ولادة يشير انحلال دم أو إنتاناً عاجلاً خطيراً.' },
      { en: 'Mild later jaundice in a well baby usually needs monitoring only.', ar: 'يرقان لاحق خفيف لدى طفل سليم يحتاج مراقبة فقط عادة دون تصعيد.' },
      { en: 'Resolving jaundice in a thriving baby is reassuring, not urgent.', ar: 'يرقان يزول لدى طفل مزدهر مطمئن لا عاجل بتقييم ما بعد ولادة.' },
    ],
  },
  'q-L10-029-06': {
    vignette: { en: 'Neurological signs appear with severely raised bilirubin levels untreated prolonged.', ar: 'علامات عصبية تظهر بمستويات بيليروبين مرتفعة شديداً غير معالجة مطولاً لدى مولود.' },
    optionRationales: [
      { en: 'Normal cry reassures and does not suggest bilirubin brain injury.', ar: 'بكاء طبيعي يطمئن ولا يشير إصابة دماغ بيليروبين لدى مولود مصفر مريض.' },
      { en: 'Good feeding argues against encephalopathy from severe hyperbilirubinaemia in newborns.', ar: 'رضاعة جيدة تجادل ضد اعتلال دماغ من فرط بيليروبين شديد لدى مواليد.' },
      { en: 'Correct — high-pitched cry with hypotonia signals kernicterus brain injury developing urgently.', ar: 'صحيح — بكاء عالي نبرة بنقص توتر يشير إصابة دماغ يرقان نووي تتطور عاجلاً.' },
      { en: 'Pink skin describes oxygenation, not bilirubin deposition in basal ganglia.', ar: 'جلد وردي يصف أكسجة لا ترسب بيليروبين بعقد قاعدية دماغ مولود مريض.' },
    ],
  },
  'q-L10-029-07': {
    vignette: { en: 'Frequent feeds are encouraged for a sleepy jaundiced newborn baby.', ar: 'رضعات متكررة تشجع لطفل مولود مصفر نعسان بقسم حديثي ولادة اليوم صباحاً.' },
    optionRationales: [
      { en: 'Feeding does not primarily lower temperature; warmth is managed separately.', ar: 'رضاعة لا تخفض حرارة أساساً ودفء يدبر منفصلاً لدى مولود مصفر نعسان.' },
      { en: 'Comforting may settle crying, but excretion is the therapeutic reason.', ar: 'تهدئة قد تسكن بكاء لكن إطراح سبب علاجي لرضاعة متكررة بيرقان مولود.' },
      { en: 'Rash prevention is unrelated to feeding frequency in neonatal jaundice.', ar: 'منع طفح لا علاقة له بتكرار رضاعة بيرقان حديثي ولادة لدى طفل.' },
      { en: 'Correct — feeding promotes stooling, which excretes bilirubin and reduces enterohepatic circulation.', ar: 'صحيح — رضاعة تعزز تبرزاً يطرح بيليروبين ويقلل دورة معوية كبدية لدى مولود مصفر.' },
    ],
  },
  'q-L10-029-08': {
    vignette: { en: 'Fluid losses rise while a baby receives phototherapy treatment.', ar: 'فقدان سوائل يرتفع بينما طفل يتلقى علاجاً ضوئياً ليرقان بقسم حديثي ولادة.' },
    optionRationales: [
      { en: 'Correct — monitor temperature, weight and hydration during phototherapy for insensible losses.', ar: 'صحيح — راقب حرارة ووزناً وترطيباً أثناء علاج ضوئي لفقدان غير محسوس متزايد.' },
      { en: 'Hair growth is irrelevant to phototherapy safety or bilirubin response monitoring.', ar: 'نمو شعر غير ذي صلة بسلامة علاج ضوئي أو مراقبة استجابة بيليروبين.' },
      { en: 'Eyes are protected, but vision alone misses dehydration and temperature changes.', ar: 'عيون محمية لكن رؤية وحدها تفوت جفافاً وتغيرات حرارة أثناء علاج ضوئي.' },
      { en: 'Blood pressure alone misses fluid balance, feeding and bilirubin trend assessment.', ar: 'ضغط دم وحده يفوت توازن سوائل ورضاعة وتقييم اتجاه بيليروبين لدى مولود.' },
    ],
  },
  'q-L10-029-09': {
    vignette: { en: 'A quick skin measurement estimates bilirubin before blood sampling decisions.', ar: 'قياس جلد سريع يقدر بيليروبين قبل قرارات أخذ عينة دم مولود مصفر.' },
    optionRationales: [
      { en: 'Chest imaging shows lungs and heart, not bilirubin levels in skin.', ar: 'تصوير صدر يظهر رئتين وقلباً لا مستويات بيليروبين بجلد مولود مصفر أبداً.' },
      { en: 'Correct — transcutaneous bilirubinometer estimates bilirubin non-invasively through newborn skin quickly.', ar: 'صحيح — مقياس بيليروبين عبر جلد يقدر بيليروبين غير باضعاً عبر جلد مولود بسرعة.' },
      { en: 'ECG records cardiac electrical activity, unrelated to bilirubin estimation methods.', ar: 'تخطيط قلب يسجل نشاطاً كهربائياً قلبياً لا علاقة له بطرق تقدير بيليروبين.' },
      { en: 'Heart ultrasound assesses cardiac structure, not jaundice severity or bilirubin.', ar: 'موجات قلب فوق صوتية تقيم بنية قلبية لا شدة يرقان أو بيليروبين.' },
    ],
  },
  'q-L10-029-10': {
    vignette: { en: 'Bilirubin crosses treatment threshold while feeding remains poor today.', ar: 'بيليروبين يعبر عتبة علاج بينما رضاعة تبقى ضعيفة اليوم لدى مولود مصفر.' },
    optionRationales: [
      { en: 'Reassurance alone lets bilirubin climb toward brain injury risk untreated.', ar: 'طمأنة وحدها تتيح بيليروبين يصعد نحو خطر إصابة دماغ دون علاج مناسب.' },
      { en: 'Stopping feeding reduces stool bilirubin excretion and worsens dehydration risk further.', ar: 'إيقاف رضاعة يقلل إطراح بيليروبين براز ويفاقم خطر جفاف أكثر لدى مولود.' },
      { en: 'Correct — start prescribed phototherapy, support feeding and escalate poor intake promptly.', ar: 'صحيح — ابدأ علاجاً ضوئياً موصوفاً وادعم رضاعة وصعّد مدخولاً ضعيفاً بسرعة دون تأخير.' },
      { en: 'Discharge abandons a baby above treatment line needing monitored therapy.', ar: 'خروج يتخلى طفلاً فوق خط علاج يحتاج علاجاً مراقباً بقسم حديثي ولادة.' },
    ],
  },
  'q-L10-029-11': {
    vignette: { en: 'Parents long to cuddle their baby during phototherapy sessions.', ar: 'والدان يتوقان احتضان طفلهما أثناء جلسات علاج ضوئي ليرقان مولود جديد اليوم.' },
    optionRationales: [
      { en: 'Stopping completely lets bilirubin rebound and may prolong treatment overall.', ar: 'إيقاف كلي يتيح بيليروبين يرتد وقد يطيل علاجاً كلياً لدى مولود مصفر.' },
      { en: 'Refusing all contact harms bonding when brief breaks are safe.', ar: 'رفض كل تماس يضر ارتباطاً عندما فواصل قصيرة آمنة أثناء علاج ضوئي.' },
      { en: 'Ignoring parents undermines trust and cooperation with treatment plan agreed.', ar: 'تجاهل والدين يقوض ثقة وتعاوناً بخطة علاج متفق عليها لطفل مصفر مريض.' },
      { en: 'Correct — short monitored cuddle breaks support bonding while treatment continues overall.', ar: 'صحيح — فواصل احتضان قصيرة مراقبة تدعم ارتباطاً بينما علاج يستمر كلياً بأمان.' },
    ],
  },
  'q-L10-029-12': {
    vignette: { en: 'Discharge teaching checks parents understand jaundice follow-up at home.', ar: 'تعليم خروج يفحص فهم والدين متابعة يرقان بالبيت بعد خروج مولود مصفر.' },
    optionRationales: [
      { en: 'Correct — frequent feeding with follow-up attendance shows safe jaundice care understanding.', ar: 'صحيح — رضاعة متكررة بحضور متابعة تظهر فهم رعاية يرقان آمنة بالبيت جيداً.' },
      { en: 'Stopping feeding worsens bilirubin excretion and dehydration in jaundiced babies.', ar: 'إيقاف رضاعة يفاقم إطراح بيليروبين وجفافاً لدى أطفال مصفرين بالبيت بشكل خطير.' },
      { en: 'Avoiding checks misses rising bilirubin that may need phototherapy treatment.', ar: 'تجنب فحوص يفوت بيليروبين صاعداً قد يحتاج علاجاً ضوئياً عاجلاً لدى رضيع.' },
      { en: 'Pale stools suggest biliary atresia and must never be ignored.', ar: 'براز شاحب يشير رتقاً صفراوياً ويجب لا يتجاهل أبداً لدى رضيع مصفر.' },
    ],
  },
};
