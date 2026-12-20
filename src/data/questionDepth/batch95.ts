/**
 * Phase 95 question depth, batch 95 — quiz-NV-L11-036 (Epilepsy in Children: Seizure Care and Safety), quiz-NV-L11-037 (Allergic Reactions and Anaphylaxis in Children), quiz-NV-L11-038 (Discharge Planning and Health Promotion for Children and Families), quiz-NV-L11-039 (Clinical Integration and Case Synthesis in Pediatric and Adolescent Nursing), quiz-NV-L11-040 (Pediatric Review, Exam Preparation and Safety Synthesis), quiz-NV-L12-001 (The Therapeutic Relationship in Mental Health Nursing).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH95_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L11-036 — Epilepsy in Children: Seizure Care and Safety
  'q-L11-036-01': {
    vignette: { en: 'A teacher notices a girl pausing mid-sentence and staring blankly.', ar: 'تلاحظ معلمة فتاة تتوقف منتصف الجملة وتحدق بفراغ واضح تماماً.' },
    optionRationales: [
      { en: 'Correct — absence seizures cause brief staring with sudden loss of awareness.', ar: 'صحيح — نوبات الغياب تسبب تحديقاً قصيراً مع فقدان مفاجئ للوعي.' },
      { en: 'Tonic stiffening of all limbs describes a generalised tonic phase instead.', ar: 'تصلب توتري لكل الأطراف يصف طوراً توترياً معمماً بدلاً من ذلك.' },
      { en: 'Sudden collapse suggests atonic or syncopal events, not typical absence seizures.', ar: 'انهيار مفاجئ يشير لأحداث ونية أو إغمائية لا نوبات غياب نموذجية.' },
      { en: 'Jerking of one arm indicates a focal motor seizure pattern.', ar: 'ارتعاش ذراع واحدة يشير لنمط نوبة حركية بؤرية موضعية محددة.' },
    ],
  },
  'q-L11-036-02': {
    vignette: { en: 'A boy falls and convulses beside a classroom desk.', ar: 'يسقط صبي ويتشنج بجوار مكتب داخل فصل دراسي مزدحم اليوم.' },
    optionRationales: [
      { en: 'Inserting a spoon risks broken teeth, choking and airway obstruction injuries.', ar: 'إدخال ملعقة يخاطر بأسنان مكسورة واختناق وإصابات انسداد مجرى الهواء.' },
      { en: 'Correct — protect from injury, cushion the head and time the seizure.', ar: 'صحيح — احمِ من الإصابة وبطّن الرأس واحسب مدة النوبة بدقة.' },
      { en: 'Restraining limbs can fracture bones and does not stop seizure activity.', ar: 'تقييد الأطراف قد يكسر عظاماً ولا يوقف نشاط النوبة أبداً.' },
      { en: 'Oral medicine during convulsions risks aspiration and cannot be swallowed safely.', ar: 'دواء فموي أثناء التشنجات يخاطر بالشفط ولا يبتلع بأمان أبداً.' },
    ],
  },
  'q-L11-036-03': {
    vignette: { en: 'Parents ask when their rescue medicine plan should be started.', ar: 'يسأل والدان متى ينبغي بدء خطة دواء الإنقاذ الخاصة بطفلهما.' },
    optionRationales: [
      { en: 'Thirty seconds is too early; most seizures stop spontaneously before then.', ar: 'ثلاثون ثانية مبكرة جداً فمعظم النوبات تتوقف تلقائياً قبل ذلك الوقت.' },
      { en: 'Waiting twenty minutes allows prolonged seizure harm to brain and airway.', ar: 'انتظار عشرين دقيقة يسمح بضرر نوبة مطولة للدماغ ومجرى الهواء.' },
      { en: 'Correct — rescue medicine is indicated once a seizure reaches five minutes.', ar: 'صحيح — دواء الإنقاذ مستطب بمجرد بلوغ النوبة خمس دقائق كاملة.' },
      { en: 'An hour of convulsing is a life-threatening emergency long before treatment.', ar: 'ساعة من التشنج طارئ مهدد للحياة قبل العلاج بوقت طويل جداً.' },
    ],
  },
  'q-L11-036-04': {
    vignette: { en: 'A teenager seizure-free for months suddenly has another convulsion.', ar: 'مراهق بلا نوبات منذ شهور يصاب فجأة بتشنج آخر مفاجئ.' },
    optionRationales: [
      { en: 'Weather changes are not the commonest driver of breakthrough seizure activity.', ar: 'تغيرات الطقس ليست المحرك الأشيع لنشاط نوبات اختراقية مفاجئة متكررة.' },
      { en: 'Diet alone rarely explains breakthrough seizures in most treated children.', ar: 'الحمية وحدها نادراً تفسر نوبات اختراقية لدى معظم الأطفال المعالجين.' },
      { en: 'Ordinary exercise is encouraged and seldom triggers breakthrough seizures by itself.', ar: 'تمرين عادي مشجع ونادراً يحفز نوبات اختراقية بمفرده لدى الأطفال.' },
      { en: 'Correct — missed doses lower drug levels and commonly precipitate breakthrough seizures.', ar: 'صحيح — جرعات فائتة تخفض مستويات الدواء وترسب نوبات اختراقية شائعاً.' },
    ],
  },
  'q-L11-036-05': {
    vignette: { en: 'A family plans weekend activities for a child with epilepsy.', ar: 'تخطط أسرة أنشطة نهاية أسبوع لطفل مصاب بالصرع المزمن.' },
    optionRationales: [
      { en: 'Correct — unsupervised swimming risks silent drowning if a seizure occurs.', ar: 'صحيح — سباحة دون إشراف تخاطر بغرق صامت عند حدوث نوبة.' },
      { en: 'Reading is a seated safe activity with negligible seizure-related danger.', ar: 'قراءة نشاط آمن جالساً بخطر ضئيل مرتبط بالنوبات عادة أبداً.' },
      { en: 'Walking on flat ground carries low risk with ordinary supervision.', ar: 'مشي على أرض مستوية يحمل خطراً منخفضاً بإشراف عادي معتاد.' },
      { en: 'Television watching is generally safe unless photosensitivity is specifically proven.', ar: 'مشاهدة تلفاز آمنة عموماً ما لم تثبت حساسية ضوئية تحديداً طبياً.' },
    ],
  },
  'q-L11-036-06': {
    vignette: { en: 'School nurses draft an individual healthcare plan for epilepsy.', ar: 'تصوغ ممرضات مدرسة خطة رعاية صحية فردية لحالة صرع طفل.' },
    optionRationales: [
      { en: 'Diagnosis alone gives staff no practical emergency actions to follow.', ar: 'تشخيص وحده لا يعطي الطاقم إجراءات طارئة عملية ليتبعها فوراً.' },
      { en: 'Correct — plan states rescue medicine, trained giver and ambulance criteria clearly.', ar: 'صحيح — خطة تذكر دواء إنقاذ ومعطياً مدرباً ومعايير إسعاف بوضوح.' },
      { en: 'Banning all sport excludes unnecessarily and harms fitness and inclusion.', ar: 'حظر كل رياضة يستبعد بلا ضرورة ويضر لياقة واندماجاً اجتماعياً.' },
      { en: 'Banning school trips is disproportionate when a rescue plan exists.', ar: 'حظر رحلات مدرسية غير متناسب عند وجود خطة إنقاذ جاهزة.' },
    ],
  },
  'q-L11-036-07': {
    vignette: { en: 'A trained carer prepares buccal midazolam during a prolonged seizure.', ar: 'يجهز مقدم رعاية مدرب ميدازولام شدقياً أثناء نوبة مطولة خطيرة.' },
    optionRationales: [
      { en: 'Nasal route describes intranasal preparations, not buccal administration between gum.', ar: 'طريق أنفي يصف مستحضرات أنفية لا إعطاء شدقياً بين اللثة والخد.' },
      { en: 'Intravenous injection needs venous access and is a different route.', ar: 'حقن وريدي يحتاج وصولاً وريدياً وهو طريق إعطاء مختلف تماماً.' },
      { en: 'Correct — buccal medicine sits between gum and cheek for mucosal absorption.', ar: 'صحيح — دواء شدقي يوضع بين لثة وخد لامتصاص عبر الغشاء المخاطي.' },
      { en: 'Swallowing with water is unsafe and slow during prolonged convulsions.', ar: 'ابتلاع مع ماء غير آمن وبطيء أثناء تشنجات مطولة خطيرة.' },
    ],
  },
  'q-L11-036-08': {
    vignette: { en: 'A neurologist reviews seizure descriptions from parents and teachers.', ar: 'يراجع طبيب أعصاب أوصاف نوبات من والدين ومعلمين بالمدرسة معاً.' },
    optionRationales: [
      { en: 'Blood pressure does not characterise seizure type or epileptic brain activity.', ar: 'ضغط دم لا يميز نوع نوبة أو نشاط دماغ صرعياً أبداً.' },
      { en: 'Weight guides prescribing but does not support epilepsy diagnosis directly.', ar: 'وزن يوجه وصفاً لكن لا يدعم تشخيص صرع مباشرة سريرياً.' },
      { en: 'Urine dipstick screens renal or infection issues, not seizure classification.', ar: 'شريط بول يفحص كلى أو عدوى لا تصنيف نوبات صرعية.' },
      { en: 'Correct — EEG supports diagnosis while history remains the diagnostic cornerstone.', ar: 'صحيح — تخطيط دماغ يدعم تشخيصاً بينما تاريخ يبقى حجر أساسه.' },
    ],
  },
  'q-L11-036-09': {
    vignette: { en: 'A boy with controlled epilepsy wants to join school football.', ar: 'يريد صبي صرعه مضبوط انضماماً لكرة قدم مدرسية مع زملائه.' },
    optionRationales: [
      { en: 'Correct — most children can join sport with sensible individual precautions.', ar: 'صحيح — معظم أطفال يمكنهم رياضة باحتياطات فردية معقولة مناسبة آمنة.' },
      { en: 'Forbidding all sport is outdated, exclusionary and harms cardiovascular health.', ar: 'حظر كل رياضة قديم واستبعادي ويضر صحة قلب وعائية للطفل.' },
      { en: 'Swimming alone is actually higher risk, not the only option.', ar: 'سباحة وحدها أعلى خطراً فعلياً وليست الخيار الوحيد المتاح أبداً.' },
      { en: 'Team sports are usually possible; individual-only restriction is unjustified generally.', ar: 'رياضات جماعية ممكنة عادة وقيد فردي فقط غير مبرر عموماً.' },
    ],
  },
  'q-L11-036-10': {
    vignette: { en: 'A school seizure continues well beyond the rescue threshold today.', ar: 'تستمر نوبة مدرسية جيداً بعد عتبة إنقاذ محددة اليوم بالمدرسة.' },
    optionRationales: [
      { en: 'Waiting risks status epilepticus, hypoxia and brain injury from prolongation.', ar: 'انتظار يخاطر بحالة صرعية ونقص أكسجة وإصابة دماغ من إطالة.' },
      { en: 'Correct — give prescribed rescue medicine and call emergency services immediately.', ar: 'صحيح — أعطِ دواء إنقاذ موصوفاً واتصل بخدمات طوارئ فوراً الآن.' },
      { en: 'Water cannot be swallowed safely and risks aspiration during convulsions.', ar: 'ماء لا يبتلع بأمان ويخاطر بالشفط أثناء تشنجات مستمرة خطيرة.' },
      { en: 'Restraint causes injury and never terminates epileptic seizure activity itself.', ar: 'تقييد يسبب إصابة ولا ينهي نشاط نوبة صرعية بذاته أبداً.' },
    ],
  },
  'q-L11-036-11': {
    vignette: { en: 'An older teenager asks about future driving eligibility with epilepsy.', ar: 'يسأل مراهق أكبر عن أهلية قيادة مستقبلية مع صرع مزمن.' },
    optionRationales: [
      { en: 'Driving may become possible after required seizure-free periods are met.', ar: 'قيادة قد تصبح ممكنة بعد استيفاء فترات خلو نوبات مطلوبة قانوناً.' },
      { en: 'Ignoring the question misses safety counselling and legal duty discussion.', ar: 'تجاهل سؤال يفوت إرشاد سلامة ونقاش واجب قانوني مهماً جداً.' },
      { en: 'Correct — explain legal seizure-free period and review current seizure control.', ar: 'صحيح — اشرح فترة خلو نوبات قانونية وراجع ضبط نوبات حالياً.' },
      { en: 'Lying to authorities endangers others and breaches legal licensing requirements.', ar: 'كذب على سلطات يعرض آخرين خطراً ويخرق متطلبات ترخيص قانونية.' },
    ],
  },
  'q-L11-036-12': {
    vignette: { en: 'Video review shows an unusual event with closed eyes throughout.', ar: 'تظهر مراجعة فيديو حدثاً غير معتاد بعينين مغلقتين طوال الوقت.' },
    optionRationales: [
      { en: 'Tongue biting with confusion favours a true epileptic tonic-clonic seizure.', ar: 'عض لسان مع تشوش يفضل نوبة توترية رمعية صرعية حقيقية.' },
      { en: 'Incontinence and post-event drowsiness support epileptic seizure rather than non-epileptic.', ar: 'سلس ونعاس بعد حدث يدعمان نوبة صرعية لا غير صرعية.' },
      { en: 'Clear focal onset points toward epileptic origin needing neurological assessment.', ar: 'بداية بؤرية واضحة تشير لأصل صرعي يحتاج تقييماً عصبياً متخصصاً.' },
      { en: 'Correct — closed eyes, asynchronous movements and no post-ictal confusion suggest non-epileptic.', ar: 'صحيح — عيون مغلقة وحركات غير متزامنة وغياب تشوش بعدي يشير لغير صرعي.' },
    ],
  },
  // quiz-NV-L11-037 — Allergic Reactions and Anaphylaxis in Children
  'q-L11-037-01': {
    vignette: { en: 'A toddler develops lip swelling minutes after eating peanut butter.', ar: 'يصاب طفل صغير بتورم شفاه بعد دقائق من أكل زبدة فول.' },
    optionRationales: [
      { en: 'Insect stings trigger anaphylaxis more typically in adults than children.', ar: 'لسعات حشرات تحفز تأقاً نموذجياً أكثر بالبالغين من الأطفال عادة.' },
      { en: 'Correct — food is the commonest anaphylaxis trigger in childhood overall.', ar: 'صحيح — طعام أشيع محفز تأق في طفولة إجمالاً سريرياً معروفاً.' },
      { en: 'Latex allergy occurs but is not the commonest childhood trigger.', ar: 'حساسية لاتكس تحدث لكن ليست أشيع محفز طفولة إطلاقاً أبداً.' },
      { en: 'Blood products rarely cause anaphylaxis compared with food exposure children.', ar: 'منتجات دم نادراً تسبب تأقاً مقارنة بتعرض طعام لدى أطفال.' },
    ],
  },
  'q-L11-037-02': {
    vignette: { en: 'A child wheezes with widespread urticaria and falling blood pressure.', ar: 'يزيز طفل بشرى واسعة وضغط دم منخفض متسارع خطير جداً.' },
    optionRationales: [
      { en: 'Oral antihistamine acts slowly and cannot reverse airway or shock.', ar: 'مضاد هيستامين فموي بطيء ولا يعكس مجرى هواء أو صدمة.' },
      { en: 'Nebulised salbutamol may help wheeze later but never replaces adrenaline.', ar: 'سالبوتامول رذاذي قد يساعد أزيزاً لاحقاً لكن لا يستبدل أدرينالين.' },
      { en: 'Correct — intramuscular adrenaline is first-line and reverses anaphylaxis physiology rapidly.', ar: 'صحيح — أدرينالين عضلي خط أول ويعكس فيزيولوجيا تأق بسرعة فعالة.' },
      { en: 'Intravenous steroid is slow adjunct therapy, not immediate lifesaving treatment.', ar: 'ستيرويد وريدي علاج مساعد بطيء لا علاج منقذ فوري للحياة.' },
    ],
  },
  'q-L11-037-03': {
    vignette: { en: 'A nurse prepares adrenaline injection for a collapsing allergic child.', ar: 'تجهز ممرضة حقن أدرينالين لطفل تحسسي منهار بحالة خطيرة.' },
    optionRationales: [
      { en: 'Deltoid muscle is smaller and absorption less reliable than thigh.', ar: 'عضلة دالية أصغر وامتصاصها أقل موثوقية من فخذ كبير عضلي.' },
      { en: 'Buttock injection risks sciatic nerve and variable fat absorption depth.', ar: 'حقن ألية يخاطر بعصب وركي وعمق امتصاص دهني متغير غير موثوق.' },
      { en: 'Abdomen is subcutaneous tissue, unsuitable for rapid intramuscular adrenaline delivery.', ar: 'بطن نسيج تحت جلد غير مناسب توصيل أدرينالين عضلي سريع.' },
      { en: 'Correct — anterolateral thigh offers large muscle and rapid reliable absorption.', ar: 'صحيح — فخذ أمامي جانبي يوفر عضلة كبيرة وامتصاصاً سريعاً موثوقاً.' },
    ],
  },
  'q-L11-037-04': {
    vignette: { en: 'Weight-based adrenaline prescribing is checked before an allergy clinic session.', ar: 'يفحص وصف أدرينالين حسب وزن قبل جلسة عيادة حساسية أطفال.' },
    optionRationales: [
      { en: 'Correct — paediatric adrenaline is weight-based using the standard concentrated preparation.', ar: 'صحيح — أدرينالين أطفال حسب وزن باستخدام مستحضر قياسي مركز معروف.' },
      { en: 'That option is tenfold too high and risks dangerous cardiovascular effects.', ar: 'ذلك خيار أعلى بعشرة أضعاف ويخاطر بتأثيرات قلب وعائية خطيرة.' },
      { en: 'A single adult amount for every child ignores weight differences.', ar: 'كمية بالغ واحدة لكل طفل تتجاهل فروق وزن مهمة سريرياً.' },
      { en: 'That option is far above the recommended weight-based paediatric amount.', ar: 'ذلك خيار أعلى كثيراً من كمية أطفال موصى بها وزناً.' },
    ],
  },
  'q-L11-037-05': {
    vignette: { en: 'A pale allergic child feels faint after eating a biscuit.', ar: 'يشعر طفل تحسسي شاحب بإغماء بعد أكل بسكويت ملوث بمسبب.' },
    optionRationales: [
      { en: 'Standing pools blood in legs and can precipitate cardiac arrest.', ar: 'وقوف يجمع دماً بساقين وقد يرسب توقف قلب مفاجئاً خطيراً.' },
      { en: 'Correct — lie flat with legs raised, sitting up only if breathless.', ar: 'صحيح — استلقِ مسطحاً بساقين مرفوعتين واجلس فقط عند ضيق نفس.' },
      { en: 'Walking to an ambulance worsens hypotension and risks sudden collapse.', ar: 'مشي لإسعاف يفاقم انخفاض ضغط ويخاطر بانهيار مفاجئ خطير جداً.' },
      { en: 'Head down over a chair impairs breathing and airway protection.', ar: 'رأس لأسفل فوق كرسي يضعف تنفساً وحماية مجرى هواء أساسية.' },
    ],
  },
  'q-L11-037-06': {
    vignette: { en: 'Symptoms settle after adrenaline and parents ask about going home.', ar: 'تستقر أعراض بعد أدرينالين ويسأل والدان عن عودة لمنزل آمناً.' },
    optionRationales: [
      { en: 'Thirty minutes is too short to exclude a biphasic reaction.', ar: 'ثلاثون دقيقة قصيرة جداً لاستبعاد تفاعل ثنائي الطور متأخر خطير.' },
      { en: 'One hour still misses later biphasic reactions after apparent recovery.', ar: 'ساعة واحدة ما تزال تفوت تفاعلات ثنائية طور لاحقة بعد تعافٍ.' },
      { en: 'Correct — observe at least six hours because biphasic reactions occur.', ar: 'صحيح — راقب ست ساعات على الأقل لأن تفاعلات ثنائية تحدث.' },
      { en: 'Observation applies even when the child now looks completely well.', ar: 'ملاحظة تنطبق حتى عندما يبدو طفل الآن بخير تماماً ظاهرياً.' },
    ],
  },
  'q-L11-037-07': {
    vignette: { en: 'A hoarse child makes a harsh inspiratory noise after nuts.', ar: 'يصدر طفل مبحوح صوتاً شهيقياً قاسياً بعد أكل مكسرات ملوثة.' },
    optionRationales: [
      { en: 'Itchy skin reflects cutaneous involvement, not dangerous airway swelling itself.', ar: 'جلد حاك يعكس إصابة جلدية لا تورم مجرى هواء خطيراً.' },
      { en: 'Mild abdominal pain is gastrointestinal, without signalling laryngeal oedema directly.', ar: 'ألم بطن خفيف معدي معوي دون إشارة وذمة حنجرة مباشرة.' },
      { en: 'Sneezing indicates nasal irritation rather than upper airway obstruction developing.', ar: 'عطس يشير تهيجاً أنفياً بدل انسداد مجرى هواء علوي متطور.' },
      { en: 'Correct — hoarse voice and stridor signal laryngeal oedema threatening airway.', ar: 'صحيح — صوت مبحوح وصرير يشيران وذمة حنجرة تهدد مجرى هواء.' },
    ],
  },
  'q-L11-037-08': {
    vignette: { en: 'A collapsed allergic child has pale skin without any rash.', ar: 'طفل تحسسي منهار جلده شاحب دون أي طفح جلدي ظاهر.' },
    optionRationales: [
      { en: 'Correct — anaphylaxis can occur without rash, so absence never excludes.', ar: 'صحيح — تأق قد يحدث دون طفح فغيابه لا يستبعده أبداً.' },
      { en: 'Rash is common but absent in a significant minority cases.', ar: 'طفح شائع لكن غائب بأقلية معتبرة من حالات تأق سريرياً.' },
      { en: 'Presence of rash supports allergy and never excludes anaphylaxis diagnosis.', ar: 'وجود طفح يدعم حساسية ولا يستبعد تشخيص تأق أبداً إطلاقاً.' },
      { en: 'Rash extent does not reliably grade anaphylaxis severity or risk.', ar: 'امتداد طفح لا يدرج شدة تأق أو خطره بموثوقية سريرية.' },
    ],
  },
  'q-L11-037-09': {
    vignette: { en: 'A new school receives a child with severe food allergy.', ar: 'تستقبل مدرسة جديدة طفلاً بحساسية طعام شديدة مهددة للحياة أحياناً.' },
    optionRationales: [
      { en: 'Verbal instructions are forgotten and unavailable during a stressful emergency.', ar: 'تعليمات لفظية تنسى وغير متاحة أثناء طارئ مجهد مفاجئ خطير.' },
      { en: 'Correct — written plan shared with school and rehearsed ensures readiness.', ar: 'صحيح — خطة مكتوبة مشاركة بمدرسة ومتدرب عليها تضمن جاهزية طارئة.' },
      { en: 'A plan kept at home cannot guide teachers during reactions.', ar: 'خطة محفوظة بمنزل لا توجه معلمين أثناء تفاعلات تحسسية مدرسية.' },
      { en: 'Doctor-only knowledge leaves carers unable to act when minutes matter.', ar: 'معرفة طبيب فقط تترك مقدمي رعاية عاجزين عندما دقائق تهم.' },
    ],
  },
  'q-L11-037-10': {
    vignette: { en: 'A peanut-allergic child collapses after a biscuit, without rash.', ar: 'ينهار طفل حساس فول سوداني بعد بسكويت دون طفح جلدي.' },
    optionRationales: [
      { en: 'Antihistamine and observation delay lifesaving adrenaline in cardiovascular collapse presentation.', ar: 'مضاد هيستامين وملاحظة يؤخران أدرينالين منقذاً بعرض انهيار قلب وعائي.' },
      { en: 'Waiting for rash is dangerous because anaphylaxis may lack rash.', ar: 'انتظار طفح خطير لأن تأقاً قد يفتقد طفحاً جلدياً تماماً.' },
      { en: 'Correct — collapse after known exposure means immediate intramuscular adrenaline now.', ar: 'صحيح — انهيار بعد تعرض معروف يعني أدرينالين عضلياً فورياً الآن.' },
      { en: 'Oral fluids risk aspiration and do not treat anaphylactic shock.', ar: 'سوائل فموية تخاطر بالشفط ولا تعالج صدمة تأقية خطيرة أبداً.' },
    ],
  },
  'q-L11-037-11': {
    vignette: { en: 'A parent checks an adrenaline auto-injector kept in a schoolbag.', ar: 'يفحص والد حاقن أدرينالين ذاتياً محفوظاً بحقيبة مدرسة طفله اليومية.' },
    optionRationales: [
      { en: 'Devices expire and expired adrenaline may be less potent clinically.', ar: 'أجهزة تنتهي صلاحيتها وأدرينالين منتهٍ قد يكون أقل فعالية سريرياً.' },
      { en: 'Delaying until severe worsens outcomes; early use is taught instead.', ar: 'تأخير حتى شدة يفاقم نتائج واستخدام مبكر يعلم بدلاً منه.' },
      { en: 'One device may be insufficient if symptoms persist or recur.', ar: 'جهاز واحد قد لا يكفي عند استمرار أعراض أو تكرارها.' },
      { en: 'Correct — check expiry regularly and carry two devices at all times.', ar: 'صحيح — افحص انتهاء بانتظام واحمل جهازين في كل الأوقات دائماً.' },
    ],
  },
  'q-L11-037-12': {
    vignette: { en: 'A family eats out with a child allergic to nuts.', ar: 'تأكل أسرة خارجاً مع طفل حساس لمكسرات شديدة الخطورة أحياناً.' },
    optionRationales: [
      { en: 'Correct — ask ingredients and cross-contamination every time before ordering food.', ar: 'صحيح — اسأل مكونات وتلوثاً متقاطعاً كل مرة قبل طلب طعام.' },
      { en: 'Menus omit hidden ingredients and shared preparation surfaces cause reactions.', ar: 'قوائم تحذف مكونات خفية وأسطح تحضير مشتركة تسبب تفاعلات تحسسية.' },
      { en: 'Fried food often shares oil with allergens and remains risky.', ar: 'طعام مقلي غالباً يشارك زيتاً بمسببات ويبقى محفوفاً بخطر تحسسي.' },
      { en: 'Avoiding all restaurants is unnecessary with careful questioning and planning.', ar: 'تجنب كل مطاعم غير ضروري مع سؤال دقيق وتخطيط مسبق.' },
    ],
  },
  // quiz-NV-L11-038 — Discharge Planning and Health Promotion for Children and Families
  'q-L11-038-01': {
    vignette: { en: 'A child is admitted with pneumonia expected to stay days.', ar: 'يدخل طفل بالتهاب رئة متوقعاً بقاؤه أياماً بالمستشفى للعلاج والملاحظة.' },
    optionRationales: [
      { en: 'Last ward round leaves no time arranging equipment or teaching.', ar: 'جولة أخيرة لا تترك وقتاً ترتيب معدات أو تعليم أسرة.' },
      { en: 'After discharge is too late to prepare home care safely.', ar: 'بعد خروج متأخر جداً لتحضير رعاية منزلية بأمان كافٍ للطفل.' },
      { en: 'Correct — discharge planning begins on admission so home needs shape care.', ar: 'صحيح — تخطيط خروج يبدأ عند دخول لتشكل احتياجات منزل رعاية.' },
      { en: 'Waiting for family request misses barriers families may not voice.', ar: 'انتظار طلب أسرة يفوت عوائق قد لا تعبر عنها أسر.' },
    ],
  },
  'q-L11-038-02': {
    vignette: { en: 'Parents receive discharge papers for a recovering asthmatic child today.', ar: 'يستلم والدان أوراق خروج لطفل ربو متعافٍ اليوم من جناح.' },
    optionRationales: [
      { en: 'Visiting hours are irrelevant once the child goes home safely.', ar: 'ساعات زيارة غير ذات صلة بمجرد عودة طفل منزلاً بأمان.' },
      { en: 'Hospital history does not help parents manage tonight at home.', ar: 'تاريخ مستشفى لا يساعد والدين إدارة الليلة بمنزل بأمان كافٍ.' },
      { en: 'Parking rules have no bearing on safe home recovery care.', ar: 'قواعد موقف لا علاقة لها برعاية تعافٍ منزلي آمنة إطلاقاً.' },
      { en: 'Correct — medicines, warning signs and contact details prevent harm at home.', ar: 'صحيح — أدوية وعلامات تحذير وتفاصيل اتصال تمنع ضرراً بمنزل أسرة.' },
    ],
  },
  'q-L11-038-03': {
    vignette: { en: 'A nurse teaches inhaler technique before a child leaves hospital.', ar: 'تعلم ممرضة تقنية منشقة قبل مغادرة طفل مستشفى لمنزله اليوم.' },
    optionRationales: [
      { en: 'Correct — teach-back confirms understanding when family explains instructions in own words.', ar: 'صحيح — إعادة شرح تؤكد فهماً عندما تشرح أسرة تعليمات بكلماتها.' },
      { en: 'Teach-back checks teaching quality, never family intelligence or worthiness judgement.', ar: 'إعادة شرح تفحص جودة تعليم لا ذكاء أسرة أو جدارتها.' },
      { en: 'It takes moments but prevents dangerous misunderstandings after discharge home.', ar: 'تستغرق لحظات لكن تمنع سوء فهم خطيراً بعد خروج لمنزل.' },
      { en: 'Written information complements teach-back rather than being replaced by it.', ar: 'معلومات مكتوبة تكمل إعادة شرح بدل استبدالها بها تماماً أبداً.' },
    ],
  },
  'q-L11-038-04': {
    vignette: { en: 'Discharge leaflets are selected for a family with limited literacy.', ar: 'تختار منشورات خروج لأسرة بمحو أمية محدودة ولغة مختلفة منزلياً.' },
    optionRationales: [
      { en: 'Technical English excludes families and invites dangerous medicine errors home.', ar: 'إنجليزية تقنية تستبعد أسراً وتدعو أخطاء دواء خطيرة بمنزل طفل.' },
      { en: 'Correct — plain language in family language maximises comprehension and safety.', ar: 'صحيح — لغة بسيطة بلغة أسرة تعظم فهماً وسلامة رعاية منزلية.' },
      { en: 'Verbal-only advice is forgotten under stress after leaving hospital.', ar: 'نصيحة لفظية فقط تنسى تحت ضغط بعد مغادرة مستشفى لمنزل.' },
      { en: 'Very long documents overwhelm and bury the critical safety messages.', ar: 'وثائق طويلة جداً ترهق وتدفن رسائل سلامة حرجة مهمة للأسرة.' },
    ],
  },
  'q-L11-038-05': {
    vignette: { en: 'A mother quietly says follow-up travel costs too much money.', ar: 'تقول أم بهدوء إن سفر متابعة يكلف مالاً كثيراً عليها.' },
    optionRationales: [
      { en: 'Telling them to walk dismisses distance, illness and safety realities.', ar: 'قول امشوا يتجاهل مسافة ومرضاً وواقع سلامة أسرة فقيرة منزلياً.' },
      { en: 'Cancelling follow-up abandons monitoring a child who still needs review.', ar: 'إلغاء متابعة يهجر مراقبة طفل ما يزال يحتاج مراجعة طبية.' },
      { en: 'Correct — explore barriers and involve social work for practical support.', ar: 'صحيح — استكشف عوائق وأشرك خدمة اجتماعية لدعم عملي مناسب للأسرة.' },
      { en: 'Discharging anyway without addressing transport sets follow-up up to fail.', ar: 'خروج رغم ذلك دون معالجة نقل يهيئ متابعة لفشل محتوم.' },
    ],
  },
  'q-L11-038-06': {
    vignette: { en: 'Health promotion covers diet, activity, sleep and screen time.', ar: 'يغطي تعزيز صحة حمية ونشاطاً ونوماً ووقت شاشة يومياً للطفل.' },
    optionRationales: [
      { en: 'Long change lists overwhelm families and dilute every priority action.', ar: 'قوائم تغيير طويلة ترهق أسراً وتخفف كل إجراء أولوية مهماً.' },
      { en: 'Lectures are passive and rarely change daily family behaviour sustainably.', ar: 'محاضرات سلبية ونادراً تغير سلوك أسرة يومياً بصورة مستدامة فعالة.' },
      { en: 'Written warnings alone lack agreement, support and practical problem solving.', ar: 'تحذيرات مكتوبة وحدها تفتقد اتفاقاً ودعماً وحل مشكلات عملياً للأسرة.' },
      { en: 'Correct — one or two agreed priority actions are achievable and sustained.', ar: 'صحيح — إجراء أو إجراءا أولوية متفق عليهما قابلان إنجازاً واستدامة.' },
    ],
  },
  'q-L11-038-07': {
    vignette: { en: 'Home circumstances are assessed before a winter discharge date.', ar: 'تقيم ظروف منزل قبل تاريخ خروج شتوي لطفل متعافٍ بالمستشفى.' },
    optionRationales: [
      { en: 'Correct — no heating or food directly endangers recovery and health.', ar: 'صحيح — غياب تدفئة أو طعام يعرض تعافياً وصحة خطراً مباشراً.' },
      { en: 'Busy parents usually manage with planning and community support arranged.', ar: 'والدان مشغولان عادة يدبران بتخطيط ودعم مجتمعي مرتب مسبقاً مناسباً.' },
      { en: 'Small flat size alone rarely makes discharge unsafe by itself.', ar: 'حجم شقة صغير وحده نادراً يجعل خروجاً غير آمن بذاته.' },
      { en: 'A pet is manageable with hygiene advice for most children.', ar: 'حيوان أليف قابل تدبير بنصيحة نظافة لمعظم أطفال بمنزلهم عادة.' },
    ],
  },
  'q-L11-038-08': {
    vignette: { en: 'Nurses prioritise post-discharge telephone calls for the coming week list.', ar: 'ترتب ممرضات أولوية مكالمات هاتف بعد خروج لقائمة أسبوع قادم.' },
    optionRationales: [
      { en: 'Minor fall recovery usually needs only routine safety-net advice given.', ar: 'تعافي سقوط بسيط عادة يحتاج نصيحة شبكة أمان روتينية فقط.' },
      { en: 'Correct — repeated asthma admissions signal ongoing risk needing follow-up call.', ar: 'صحيح — دخولات ربو متكررة تشير خطراً مستمراً يحتاج مكالمة متابعة.' },
      { en: 'New plaster care is taught at discharge with return advice.', ar: 'رعاية جبس جديد تعلم عند خروج مع نصيحة عودة واضحة.' },
      { en: 'Common cold is self-limiting and low priority for follow-up calls.', ar: 'نزلة برد شائعة محدودة ذاتياً وأولوية منخفضة لمكالمات متابعة هاتفية.' },
    ],
  },
  'q-L11-038-09': {
    vignette: { en: 'An older child attends clinic and records look incomplete today.', ar: 'يحضر طفل أكبر عيادة وسجلاته تبدو غير مكتملة اليوم طبياً.' },
    optionRationales: [
      { en: 'School entry only misses years of catch-up vaccination opportunities earlier.', ar: 'دخول مدرسة فقط يفوت سنوات فرص لقاح تعويضي مبكرة مهمة.' },
      { en: 'Infancy only ignores later scheduled and missed vaccine doses completely.', ar: 'طفولة مبكرة فقط تتجاهل جرعات لقاح مجدولة وفائتة لاحقة تماماً.' },
      { en: 'Correct — check immunisation at every contact so missed doses catch up.', ar: 'صحيح — افحص تحصيناً بكل تواصل لتعوض جرعات فائتة في وقتها.' },
      { en: 'Hospital contacts are valuable catch-up opportunities, never to be wasted.', ar: 'تواصلات مستشفى فرص تعويض قيمة لا تهدر أبداً بأي حال.' },
    ],
  },
  'q-L11-038-10': {
    vignette: { en: 'Complex medicines must be taught across a language barrier safely.', ar: 'يجب تعليم أدوية معقدة عبر حاجز لغة بأمان كامل للأسرة.' },
    optionRationales: [
      { en: 'Child translators risk errors, embarrassment and inappropriate responsibility burden placed.', ar: 'مترجمو أطفال يخاطرون بأخطاء وإحراج وعبء مسؤولية غير مناسب عليهم.' },
      { en: 'Verbal-only instructions across language barrier invite serious dosing mistakes home.', ar: 'تعليمات لفظية فقط عبر حاجز لغة تدعو أخطاء جرعات خطيرة.' },
      { en: 'Indefinite delay harms family and bed capacity without solving communication.', ar: 'تأخير غير محدد يضر أسرة وسعة أسرّة دون حل تواصل.' },
      { en: 'Correct — professional interpreter, translated writing and teach-back together ensure safety.', ar: 'صحيح — مترجم مهني وكتابة مترجمة وإعادة شرح معاً تضمن سلامة.' },
    ],
  },
  'q-L11-038-11': {
    vignette: { en: 'Discharge day arrives and no infant car seat is available.', ar: 'يصل يوم خروج ولا مقعد سيارة رضيع متاحاً للأسرة اليوم.' },
    optionRationales: [
      { en: 'Correct — arrange seat or safe alternative transport before discharge proceeds.', ar: 'صحيح — رتب مقعداً أو نقلاً بديلاً آمناً قبل تقدم خروج.' },
      { en: 'Travelling unrestrained risks fatal injury in even minor road collisions.', ar: 'سفر دون تقييد يخاطر بإصابة قاتلة حتى بتصادمات طريق بسيطة.' },
      { en: 'Holding baby in arms cannot restrain crash forces at all.', ar: 'حمل رضيع بذراعين لا يقيد قوى تصادم إطلاقاً بأي سرعة.' },
      { en: 'Ignoring transport safety breaches discharge duty of care to infant.', ar: 'تجاهل سلامة نقل يخرق واجب رعاية خروج تجاه رضيع صغير.' },
    ],
  },
  'q-L11-038-12': {
    vignette: { en: 'Community nurses and school need the same care plan details.', ar: 'تحتاج ممرضات مجتمع ومدرسة تفاصيل خطة رعاية نفسها للطفل.' },
    optionRationales: [
      { en: 'Verbal messages distort, get forgotten and leave no shared record.', ar: 'رسائل لفظية تتشوه وتنسى ولا تترك سجلاً مشتركاً موثقاً للفريق.' },
      { en: 'Correct — written plan shared with community team and school ensures continuity.', ar: 'صحيح — خطة مكتوبة مشاركة فريق مجتمع ومدرسة تضمن استمرارية رعاية.' },
      { en: 'No documentation guarantees inconsistent care and repeated family storytelling burden.', ar: 'غياب توثيق يضمن رعاية غير متسقة وعبء سرد أسرة متكرراً.' },
      { en: 'Single late call cannot coordinate medicines, school and community support.', ar: 'مكالمة متأخرة واحدة لا تنسق أدوية ومدرسة ودعم مجتمع معاً.' },
    ],
  },
  // quiz-NV-L11-039 — Clinical Integration and Case Synthesis in Pediatric and Adolescent Nursing
  'q-L11-039-01': {
    vignette: { en: 'A child has dehydration, pain, anxiety and safeguarding concerns together.', ar: 'لدى طفل جفاف وألم وقلق ومخاوف حماية معاً بحالة واحدة.' },
    optionRationales: [
      { en: 'One diagnosis at a time misses interacting problems harming child.', ar: 'تشخيص واحد كل مرة يفوت مشكلات متفاعلة تؤذي طفلاً مريضاً.' },
      { en: 'Social factors shape safety, adherence and discharge success every time.', ar: 'عوامل اجتماعية تشكل سلامة والتزاماً ونجاح خروج في كل مرة.' },
      { en: 'Single test reliance ignores examination, trend and family reported change.', ar: 'اعتماد فحص واحد يتجاهل فحصاً سريرياً واتجاهاً وتغيراً مبلغاً أسرياً.' },
      { en: 'Correct — integration holds several problems together, prioritising what harms first.', ar: 'صحيح — تكامل يمسك مشكلات عدة معاً مرتباً ما يؤذي أولاً.' },
    ],
  },
  'q-L11-039-02': {
    vignette: { en: 'A toddler arrives pale, tachypnoeic and poorly responsive to voice.', ar: 'يصل طفل صغير شاحباً سريع تنفس ضعيف استجابة لصوت مناديه.' },
    optionRationales: [
      { en: 'Correct — ABCDE finds and treats immediate airway, breathing, circulation threats.', ar: 'صحيح — إطار أولويات يجد ويعالج تهديدات مجرى وتنفس ودورة فورية.' },
      { en: 'Growth chart informs nutrition later, not immediate life threat management.', ar: 'مخطط نمو يفيد تغذية لاحقاً لا تدبير تهديد حياة فوري.' },
      { en: 'SBAR communicates findings after assessment, not the assessment framework itself.', ar: 'إطار تواصل ينقل نتائج بعد تقييم لا إطار تقييم بذاته.' },
      { en: 'Pain score matters after stabilising airway, breathing and circulation first.', ar: 'درجة ألم تهم بعد تثبيت مجرى وتنفس ودورة أولاً عاجلاً.' },
    ],
  },
  'q-L11-039-03': {
    vignette: { en: 'A nurse escalates a deteriorating infant to the registrar urgently.', ar: 'تصعد ممرضة رضيعاً متدهوراً لمسجل مناوب بصورة عاجلة واضحة منظمة.' },
    optionRationales: [
      { en: 'Those words invent components and omit assessment and recommendation structure.', ar: 'تلك كلمات تخترع مكونات وتحذف بنية تقييم وتوصية تواصل سريري.' },
      { en: 'Correct — situation, background, assessment, recommendation structures clear clinical escalation communication.', ar: 'صحيح — موقف وخلفية وتقييم وتوصية يهيكل تواصل تصعيد سريرياً واضحاً.' },
      { en: 'Sugar and airway belong assessment content, not communication framework letters.', ar: 'سكر ومجرى ينتميان محتوى تقييم لا حروف إطار تواصل منظم.' },
      { en: 'Safety and rest are goals, not the escalation communication structure.', ar: 'سلامة وراحة هدفان لا بنية تواصل تصعيد سريري منظم معتمد.' },
    ],
  },
  'q-L11-039-04': {
    vignette: { en: 'Night handover covers a febrile infant receiving intravenous antibiotics today.', ar: 'يغطي تسليم ليلي رضيعاً محموماً يتلقى مضادات وريدية اليوم بالمستشفى.' },
    optionRationales: [
      { en: 'Favourite food comforts later but never drives urgent safe prescribing.', ar: 'طعام مفضل يريح لاحقاً لكن لا يقود وصفاً آمناً عاجلاً.' },
      { en: 'School name alone adds nothing to immediate clinical safety decisions.', ar: 'اسم مدرسة وحده لا يضيف شيئاً لقرارات سلامة سريرية فورية.' },
      { en: 'Correct — weight, allergies and access determine safe dosing and treatment delivery.', ar: 'صحيح — وزن وحساسية ووصول تحدد جرعات آمنة وتوصيل علاج فعال.' },
      { en: 'Parent occupation rarely changes immediate paediatric prescribing or resuscitation choices.', ar: 'مهنة والد نادراً تغير وصف أطفال فورياً أو خيارات إنعاش.' },
    ],
  },
  'q-L11-039-05': {
    vignette: { en: 'Capillary refill and pulse improve after intravenous fluid resuscitation given.', ar: 'يتحسن امتلاء شعري ونبض بعد إعطاء إنعاش سوائل وريدي مناسب.' },
    optionRationales: [
      { en: 'Improvement is not cure; underlying cause still needs definitive treatment.', ar: 'تحسن ليس شفاء فسبب كامن ما يزال يحتاج علاجاً نهائياً.' },
      { en: 'Reassessment is essential because shock can recur after initial response.', ar: 'إعادة تقييم أساسية لأن صدمة قد تتكرر بعد استجابة أولية.' },
      { en: 'Response supports the shock diagnosis rather than refuting it clinically.', ar: 'استجابة تدعم تشخيص صدمة بدل دحضه سريرياً لدى طفل مريض.' },
      { en: 'Correct — fluid responsiveness confirms shock was present and needs reassessment.', ar: 'صحيح — استجابة سوائل تؤكد صدمة كانت موجودة وتحتاج إعادة تقييم.' },
    ],
  },
  'q-L11-039-06': {
    vignette: { en: 'A monitor shows new tachycardia in a previously stable child.', ar: 'يظهر مراقب تسارع قلب جديداً بطفل مستقر سابقاً على جناح.' },
    optionRationales: [
      { en: 'Correct — locate finding within airway, breathing, circulation and check trend.', ar: 'صحيح — حدد نتيجة ضمن مجرى وتنفس ودورة وافحص اتجاهها الزمني.' },
      { en: 'Parent identity does not explain or prioritise an abnormal finding.', ar: 'هوية والد لا تفسر أو ترتب أولوية نتيجة غير طبيعية.' },
      { en: 'Room number is logistics, irrelevant to physiological deterioration assessment urgency.', ar: 'رقم غرفة لوجستيات لا صلة له بإلحاح تقييم تدهور فيزيولوجي.' },
      { en: 'Recent eating rarely explains acute abnormal observations needing immediate interpretation.', ar: 'أكل حديث نادراً يفسر ملاحظات غير طبيعية حادة تحتاج تفسيراً.' },
    ],
  },
  'q-L11-039-07': {
    vignette: { en: 'A nurse senses an infant is deteriorating despite subtle signs.', ar: 'تشعر ممرضة رضيعاً يتدهور رغم علامات خفية غير واضحة تماماً.' },
    optionRationales: [
      { en: 'File note alone may sit unread while the child deteriorates.', ar: 'ملاحظة ملف وحدها قد تبقى غير مقروءة بينما طفل يتدهور.' },
      { en: 'Correct — specific request like review now prompts timely senior action.', ar: 'صحيح — طلب محدد كراجع الآن يحث إجراء كبيراً في وقته.' },
      { en: 'End-of-shift message delays help beyond the safe escalation window.', ar: 'رسالة نهاية مناوبة تؤخر مساعدة بعد نافذة تصعيد آمنة سريرياً.' },
      { en: 'Casual colleague comment creates no accountable review or response timeframe.', ar: 'تعليق زميل عابر لا يخلق مراجعة مساءلة أو إطار استجابة.' },
    ],
  },
  'q-L11-039-08': {
    vignette: { en: 'A registrar asks for a concise summary before attending urgently.', ar: 'يطلب مسجل ملخصاً موجزاً قبل حضور عاجل لطفل متدهور بالمستشفى.' },
    optionRationales: [
      { en: 'Sick child gives no age, diagnosis, severity or treatment response.', ar: 'طفل مريض لا يعطي عمراً أو تشخيصاً أو شدة أو استجابة.' },
      { en: 'Needs review states request without clinical reason or urgency detail.', ar: 'يحتاج مراجعة يذكر طلباً دون سبب سريري أو تفصيل إلحاح.' },
      { en: 'Correct — age, condition, shock and fluid response summarise actionably.', ar: 'صحيح — عمر وحالة وصدمة واستجابة سوائل تلخص بصورة قابلة إجراء.' },
      { en: 'Unwell since yesterday lacks diagnosis, severity and current physiological status.', ar: 'متوعك منذ أمس يفتقد تشخيصاً وشدة وحالة فيزيولوجية حالية دقيقة.' },
    ],
  },
  'q-L11-039-09': {
    vignette: { en: 'Treatment plan changes after senior review of a complex child.', ar: 'تتغير خطة علاج بعد مراجعة كبيرة لطفل معقد الحالة سريرياً.' },
    optionRationales: [
      { en: 'Reasoning documentation guides care continuity, far beyond filling record space.', ar: 'توثيق منطق يوجه استمرارية رعاية بعيداً عن ملء مساحة سجل.' },
      { en: 'Legal value exists, but clinical handover value is equally important.', ar: 'قيمة قانونية موجودة لكن قيمة تسليم سريري مهمة بالقدر نفسه.' },
      { en: 'Documentation supports observation and never replaces direct patient reassessment itself.', ar: 'توثيق يدعم ملاحظة ولا يستبدل إعادة تقييم مريض مباشرة أبداً.' },
      { en: 'Correct — recorded reasoning lets next nurse understand why plan changed.', ar: 'صحيح — منطق مسجل يدع ممرضة تالية تفهم لماذا تغيرت خطة.' },
    ],
  },
  'q-L11-039-10': {
    vignette: { en: 'A teenager recovers medically after overdose but home remains unsafe.', ar: 'يتعافى مراهق طبياً بعد جرعة زائدة لكن منزل يبقى غير آمن.' },
    optionRationales: [
      { en: 'Correct — medical, mental health and safeguarding needs require joint planning.', ar: 'صحيح — احتياجات طبية وصحة نفسية وحماية تتطلب تخطيطاً مشتركاً منسقاً.' },
      { en: 'Medical stability alone ignores suicide risk and unsafe home environment.', ar: 'استقرار طبي وحده يتجاهل خطر انتحار وبيئة منزل غير آمنة.' },
      { en: 'Overdose-only focus misses drivers of recurrence and protection needs entirely.', ar: 'تركيز جرعة فقط يفوت محركات تكرار واحتياجات حماية كلياً تماماً.' },
      { en: 'Ignoring home situation risks repeat harm immediately after discharge home.', ar: 'تجاهل وضع منزل يخاطر بضرر متكرر فوراً بعد خروج لمنزل.' },
    ],
  },
  'q-L11-039-11': {
    vignette: { en: 'A child looks mottled and quiet though monitor numbers reassure.', ar: 'يبدو طفل مرقشاً وهادئاً رغم أرقام مراقب مطمئنة ظاهرياً للفريق.' },
    optionRationales: [
      { en: 'Waiting for abnormal numbers misses compensated shock and clinical deterioration.', ar: 'انتظار أرقام غير طبيعية يفوت صدمة معاوضة وتدهوراً سريرياً مبكراً.' },
      { en: 'Correct — escalate on clinical concern and reassess despite normal observations.', ar: 'صحيح — صعّد بقلق سريري وأعد تقييماً رغم ملاحظات طبيعية ظاهرة.' },
      { en: 'Documenting and moving on abandons a child showing concerning change.', ar: 'توثيق ومضي يهجر طفلاً يظهر تغيراً مقلقاً يحتاج تدخلاً فورياً.' },
      { en: 'Reassuring parent without reassessment risks false confidence and delayed escalation.', ar: 'طمأنة والد دون إعادة تقييم تخاطر بثقة زائفة وتصعيد متأخر.' },
    ],
  },
  'q-L11-039-12': {
    vignette: { en: 'An escalation request is sent during a busy night shift.', ar: 'يرسل طلب تصعيد أثناء مناوبة ليلية مزدحمة بقسم طوارئ أطفال.' },
    optionRationales: [
      { en: 'Sending and leaving assumes receipt that may never happen safely.', ar: 'إرسال ومغادرة يفترض استلاماً قد لا يحدث أبداً بأمان كافٍ.' },
      { en: 'Informal telling lacks accountability, timeframe and documented response trail entirely.', ar: 'إخبار غير رسمي يفتقد مساءلة وإطاراً زمنياً وأثر استجابة موثقاً.' },
      { en: 'Correct — confirm receipt and document response to close escalation loop.', ar: 'صحيح — أكد استلاماً ووثق استجابة لإغلاق حلقة تصعيد سريري كاملة.' },
      { en: 'Notes alone do not ensure the requested clinician actually responds.', ar: 'ملاحظات وحدها لا تضمن استجابة سريري مطلوب فعلياً في وقتها.' },
    ],
  },
  // quiz-NV-L11-040 — Pediatric Review, Exam Preparation and Safety Synthesis
  'q-L11-040-01': {
    vignette: { en: 'A nursing student plans revision for a paediatrics examination soon.', ar: 'تخطط طالبة تمريض مراجعة لامتحان طب أطفال قريب بالمستشفى الجامعي.' },
    optionRationales: [
      { en: 'Correct — active recall with spaced testing strengthens durable memory retrieval.', ar: 'صحيح — استدعاء نشط باختبار متباعد يقوي استرجاع ذاكرة دائمة فعالاً.' },
      { en: 'Rereading feels familiar but produces weak recall under examination pressure.', ar: 'إعادة قراءة تبدو مألوفة لكن تنتج استدعاء ضعيفاً تحت ضغط.' },
      { en: 'Highlighting alone is passive and rarely builds usable clinical knowledge.', ar: 'تظليل وحده سلبي ونادراً يبني معرفة سريرية قابلة استخدام عملياً.' },
      { en: 'Cramming gives fragile short-term retention and poor sleep before examination.', ar: 'حشو يعطي احتفاظاً قصيراً هشاً ونوماً سيئاً قبل امتحان مهم.' },
    ],
  },
  'q-L11-040-02': {
    vignette: { en: 'Blood pressure interpretation is practised for a school-age child case.', ar: 'يمارس تفسير ضغط دم لحالة طفل بعمر مدرسة ابتدائية سريرياً.' },
    optionRationales: [
      { en: 'That value is far below expected lower limit for age.', ar: 'تلك قيمة أدنى كثيراً من حد أدنى متوقع لعمر طفل.' },
      { en: 'Correct — age-based formula gives that approximate lower systolic limit.', ar: 'صحيح — صيغة حسب عمر تعطي حد انقباضي أدنى تقريبياً ذلك.' },
      { en: 'That value sits well above the minimum acceptable systolic threshold.', ar: 'تلك قيمة أعلى جيداً من عتبة انقباضية دنيا مقبولة لعمره.' },
      { en: 'That value would suggest hypertension rather than a lower limit.', ar: 'تلك قيمة تشير ارتفاع ضغط بدل حد أدنى طبيعي لعمر.' },
    ],
  },
  'q-L11-040-03': {
    vignette: { en: 'A shocked child needs initial intravenous fluid resuscitation prescribed urgently.', ar: 'يحتاج طفل مصدوم إنعاش سوائل وريدياً أولياً موصوفاً عاجلاً بالمستشفى.' },
    optionRationales: [
      { en: 'Glucose solution is wrong fluid and volume for shock resuscitation.', ar: 'محلول غلوكوز سائل وحجم خاطئان لإنعاش صدمة أطفال خطيرة سريرياً.' },
      { en: 'That volume is excessive initially and risks fluid overload complications.', ar: 'ذلك حجم مفرط أولياً ويخاطر بمضاعفات حمل سوائل زائد خطيرة.' },
      { en: 'Correct — standard initial bolus is weight-based isotonic fluid with reassessment.', ar: 'صحيح — دفعة أولية قياسية سائل متساوي توتر حسب وزن وتقييم.' },
      { en: 'Rapid huge volume risks pulmonary oedema and cardiac overload harm.', ar: 'حجم ضخم سريع يخاطر بوذمة رئوية وحمل قلب زائد مؤذٍ.' },
    ],
  },
  'q-L11-040-04': {
    vignette: { en: 'High-alert medicines are reviewed on a paediatric ward safety round.', ar: 'تراجع أدوية عالية تنبيه بجولة سلامة جناح أطفال بالمستشفى اليوم.' },
    optionRationales: [
      { en: 'Oral rehydration solution has wide safety margin in correct use.', ar: 'محلول إماهة فموي هامش سلامة واسع عند استخدام صحيح مناسب.' },
      { en: 'Paracetamol syrup needs care but is not classed high-alert here.', ar: 'شراب باراسيتامول يحتاج حذراً لكن لا يصنف عالي تنبيه هنا.' },
      { en: 'Saline nasal drops act locally with minimal systemic risk profile.', ar: 'قطرات أنف ملحية تعمل موضعياً بخطر جهازي ضئيل جداً عادة.' },
      { en: 'Correct — opioids risk respiratory depression and demand close monitoring always.', ar: 'صحيح — أفيونات تخاطر بتثبيط تنفس وتتطلب مراقبة وثيقة دائماً بعدها.' },
    ],
  },
  'q-L11-040-05': {
    vignette: { en: 'Urine output charting is reviewed for a dehydrated infant today.', ar: 'تراجع مخططات إخراج بول لرضيع مصاب بجفاف اليوم على جناح.' },
    optionRationales: [
      { en: 'Correct — that weight-based hourly output is the accepted minimum threshold.', ar: 'صحيح — إخراج ساعي حسب وزن ذلك عتبة دنيا مقبولة سريرياً.' },
      { en: 'That output is oliguria suggesting poor renal perfusion needing escalation.', ar: 'ذلك إخراج قلة بول تشير تروية كلوية سيئة تحتاج تصعيداً.' },
      { en: 'That output is far above minimum and suggests polyuria instead.', ar: 'ذلك إخراج أعلى كثيراً من أدنى ويشير كثرة بول بدلاً.' },
      { en: 'That output is extreme polyuria, never a minimum acceptable target.', ar: 'ذلك إخراج كثرة بول شديدة لا هدف أدنى مقبولاً أبداً.' },
    ],
  },
  'q-L11-040-06': {
    vignette: { en: 'Parents ask about drinking before a morning general anaesthetic list.', ar: 'يسأل والدان عن شرب قبل قائمة تخدير عام صباحية لطفل.' },
    optionRationales: [
      { en: 'That fasting period applies to solid food, not clear fluids.', ar: 'فترة صيام تلك تنطبق طعاماً صلباً لا سوائل صافية خفيفة.' },
      { en: 'Correct — clear fluids are allowed until shortly before anaesthesia induction.', ar: 'صحيح — سوائل صافية مسموحة حتى قبل تحريض تخدير بقليل آمناً.' },
      { en: 'That long fast dehydrates children without added aspiration safety benefit.', ar: 'صيام طويل ذلك يجفف أطفالاً دون فائدة سلامة شفط إضافية.' },
      { en: 'A full day without fluids is harmful and never required.', ar: 'يوم كامل دون سوائل مؤذٍ ولا يطلب أبداً قبل تخدير.' },
    ],
  },
  'q-L11-040-07': {
    vignette: { en: 'A weight-based medicine is prepared for a small infant dose.', ar: 'يجهز دواء حسب وزن لجرعة رضيع صغير على جناح أطفال.' },
    optionRationales: [
      { en: 'Estimated weight is a leading source of paediatric dosing error.', ar: 'وزن مقدر مصدر رائد خطأ جرعات أطفال بالمستشفيات عادة سريرياً.' },
      { en: 'Household spoons vary wildly and deliver inaccurate medicine volumes home.', ar: 'ملاعق منزلية تتفاوت بشدة وتوصل أحجام دواء غير دقيقة منزلياً.' },
      { en: 'Correct — kilogram weight with independent double check prevents dosing errors.', ar: 'صحيح — وزن كيلوغرام بفحص مزدوج مستقل يمنع أخطاء جرعات أطفال.' },
      { en: 'Memory fails under pressure; written checks catch slips before harm.', ar: 'ذاكرة تفشل تحت ضغط وفحوص مكتوبة تلتقط زلات قبل ضرر.' },
    ],
  },
  'q-L11-040-08': {
    vignette: { en: 'An examination stem describes a breathless child with poor perfusion.', ar: 'يصف جذع امتحان طفلاً ضيق نفس بتروية سيئة واضحة سريرياً.' },
    optionRationales: [
      { en: 'Diagnosis follows stabilisation; naming disease does not treat immediate threat.', ar: 'تشخيص يتبع تثبيتاً وتسمية مرض لا تعالج تهديداً فورياً خطيراً.' },
      { en: 'Calling family matters later, after life threats are addressed first.', ar: 'اتصال أسرة يهم لاحقاً بعد معالجة تهديدات حياة أولاً عاجلاً.' },
      { en: 'Documentation records actions but never substitutes for resuscitation itself clinically.', ar: 'توثيق يسجل إجراءات ولا يستبدل إنعاشاً بذاته سريرياً أبداً إطلاقاً.' },
      { en: 'Correct — first action addresses airway, breathing or circulation threat directly.', ar: 'صحيح — إجراء أول يعالج تهديد مجرى أو تنفس أو دورة.' },
    ],
  },
  'q-L11-040-09': {
    vignette: { en: 'A ward reviews incident patterns from the previous year together.', ar: 'يراجع جناح أنماط حوادث من سنة سابقة معاً لتحسين سلامة.' },
    optionRationales: [
      { en: 'Correct — recurring error patterns cause most harm and are preventable systematically.', ar: 'صحيح — أنماط خطأ متكررة تسبب معظم ضرر وقابلة منع منهجياً.' },
      { en: 'Calling errors random blocks system redesign that prevents their recurrence.', ar: 'وصف أخطاء عشوائية يمنع إعادة تصميم نظام يمنع تكرارها مستقبلاً.' },
      { en: 'Harm arises across professions and systems, not one group alone.', ar: 'ضرر ينشأ عبر مهن وأنظمة لا مجموعة واحدة وحدها أبداً.' },
      { en: 'Documentation helps but cannot prevent all harm without system safeguards.', ar: 'توثيق يساعد لكن لا يمنع كل ضرر دون ضمانات نظام.' },
    ],
  },
  'q-L11-040-10': {
    vignette: { en: 'A prescription matches a drug class on the allergy band.', ar: 'تطابق وصفة فئة دواء على سوار حساسية طفل بمعصمه الأيمن.' },
    optionRationales: [
      { en: 'Giving and observing risks anaphylaxis that withholding would have prevented.', ar: 'إعطاء وملاحظة يخاطر بتأق كان حجب دواء سيمنعه تماماً بأمان.' },
      { en: 'Correct — withhold the drug and query prescriber before any administration.', ar: 'صحيح — احجب دواء واستفسر واصفاً قبل أي إعطاء لطفل حساس.' },
      { en: 'Half amount can still trigger severe allergic reaction in sensitised child.', ar: 'نصف كمية قد يحفز تفاعلاً تحسسياً شديداً بطفل محسس سابقاً.' },
      { en: 'Parents inform history but prescribing safety remains professional team responsibility.', ar: 'والدان يفيدان تاريخاً لكن سلامة وصف تبقى مسؤولية فريق مهني.' },
    ],
  },
  'q-L11-040-11': {
    vignette: { en: 'A distressed mother demands discharge while observations are being completed.', ar: 'تطالب أم منزعجة بخروج بينما ملاحظات تكتمل على طفلها المريض.' },
    optionRationales: [
      { en: 'Demands cannot override clinical safety assessment of the child first.', ar: 'مطالب لا تتجاوز تقييم سلامة سريرية لطفل أولاً بأي حال.' },
      { en: 'Quick discharge to end conflict risks missing deterioration or safeguarding.', ar: 'خروج سريع إنهاء نزاع يخاطر بتفويت تدهور أو حماية طفل.' },
      { en: 'Correct — secure child clinical safety first, then address mother concerns empathetically.', ar: 'صحيح — أمّن سلامة طفل سريرية أولاً ثم عالج مخاوف أم بتعاطف.' },
      { en: 'Ignoring both escalates distress and leaves safety questions unanswered completely.', ar: 'تجاهل كليهما يصعد انزعاجاً ويترك أسئلة سلامة دون إجابة كلياً.' },
    ],
  },
  'q-L11-040-12': {
    vignette: { en: 'Early warning charts are audited after a missed deterioration case.', ar: 'تدقق مخططات تحذير مبكر بعد حالة تدهور فائتة بجناح أطفال.' },
    optionRationales: [
      { en: 'Single observations cannot reveal trend or rate of clinical change.', ar: 'ملاحظات واحدة لا تكشف اتجاهاً أو معدل تغير سريري متطور.' },
      { en: 'Parent concern matters but cannot replace structured observation and escalation.', ar: 'قلق والد يهم لكن لا يستبدل ملاحظة منظمة وتصعيداً سريرياً.' },
      { en: 'Blood results lag behind bedside physiology and delay rescue action.', ar: 'نتائج دم تتأخر عن فيزيولوجيا سرير وتؤخر إجراء إنقاذ عاجلاً.' },
      { en: 'Correct — trending scores and escalating on concern catch deterioration early.', ar: 'صحيح — اتجاه درجات وتصعيد بقلق يلتقطان تدهوراً مبكراً قبل أزمة.' },
    ],
  },
  // quiz-NV-L12-001 — The Therapeutic Relationship in Mental Health Nursing
  'q-L12-001-01': {
    vignette: { en: 'A mental health nurse meets a new patient for assessment.', ar: 'تقابل ممرضة صحة نفسية مريضاً جديداً لتقييم أولي شامل اليوم.' },
    optionRationales: [
      { en: 'Friendship is reciprocal; therapeutic relationship exists solely for patient benefit.', ar: 'صداقة متبادلة وعلاقة علاجية توجد فقط لمنفعة مريض وحده سريرياً.' },
      { en: 'Correct — purposeful, accountable relationship directed entirely toward patient benefit and recovery.', ar: 'صحيح — علاقة هادفة مساءلة موجهة كلياً نحو منفعة مريض وتعافيه.' },
      { en: 'Meeting nurse needs reverses professional purpose and breaches ethical boundaries.', ar: 'تلبية احتياجات ممرضة يعكس غرضاً مهنياً ويخرق حدوداً أخلاقية مهنية.' },
      { en: 'Social chat lacks goals, structure, accountability and therapeutic intent altogether.', ar: 'دردشة اجتماعية تفتقد أهدافاً وبنية ومساءلة وقصداً علاجياً كلياً تماماً.' },
    ],
  },
  'q-L12-001-02': {
    vignette: { en: 'A patient who shouted at staff expects rejection from nurse.', ar: 'يتوقع مريض صرخ بطاقم رفضاً من ممرضة بجلسة تالية هادئة.' },
    optionRationales: [
      { en: 'Agreeing with everything abandons honesty, safety limits and therapeutic challenge.', ar: 'موافقة على كل شيء تهجر صدقاً وحدود سلامة وتحدياً علاجياً.' },
      { en: 'Ignoring behaviour leaves risk and learning opportunities completely unaddressed clinically.', ar: 'تجاهل سلوك يترك خطراً وفرص تعلم دون معالجة سريرية كلياً.' },
      { en: 'Correct — accept the person fully without approving every harmful behaviour shown.', ar: 'صحيح — اقبل شخصاً كلياً دون موافقة على كل سلوك مؤذٍ.' },
      { en: 'Personal liking is irrelevant; regard is professional, consistent and unconditional.', ar: 'إعجاب شخصي غير ذي صلة فتقدير مهني متسق غير مشروط.' },
    ],
  },
  'q-L12-001-03': {
    vignette: { en: 'A nurse feels sad hearing a patient story of loss.', ar: 'تشعر ممرضة حزناً سماع قصة فقد مريض بجلسة علاجية هادئة.' },
    optionRationales: [
      { en: 'Silence alone may feel distant and withholds genuine human response.', ar: 'صمت وحده قد يبدو بعيداً ويحجب استجابة إنسانية صادقة مناسبة.' },
      { en: 'Neutral distance contradicts authenticity and weakens therapeutic alliance building trust.', ar: 'بعد محايد يناقض أصالة ويضعف بناء ثقة تحالف علاجي متين.' },
      { en: 'Forced cheerfulness is incongruent and invalidates patient painful experience shared.', ar: 'بهجة قسرية غير متسقة وتبطل تجربة مريض مؤلمة مشاركة بجلسة.' },
      { en: 'Correct — congruence means genuine, consistent words, feelings and actions together.', ar: 'صحيح — تطابق يعني كلمات ومشاعر وأفعالاً صادقة متسقة معاً دائماً.' },
    ],
  },
  'q-L12-001-04': {
    vignette: { en: 'First meeting establishes expectations, roles and agreed goals together collaboratively.', ar: 'يؤسس لقاء أول توقعات وأدواراً وأهدافاً متفقاً عليها معاً تعاونياً.' },
    optionRationales: [
      { en: 'Correct — orientation phase builds trust, contract, roles and initial goals.', ar: 'صحيح — طور توجيه يبني ثقة وعقداً وأدواراً وأهدافاً أولية مشتركة.' },
      { en: 'Termination reviews ending and progress, not initial trust and contracting.', ar: 'إنهاء يراجع ختاماً وتقدماً لا ثقة أولية وتعاقداً علاجياً مبكراً.' },
      { en: 'Working phase pursues goals already agreed during orientation phase earlier.', ar: 'طور عمل يتابع أهدافاً متفقاً عليها بطور توجيه سابقاً معاً.' },
      { en: 'Follow-up occurs after ending, beyond the core relationship phases described.', ar: 'متابعة تحدث بعد إنهاء وراء أطوار علاقة أساسية موصوفة نظرياً.' },
    ],
  },
  'q-L12-001-05': {
    vignette: { en: 'A grateful patient presents an expensive watch at discharge day.', ar: 'يقدم مريض ممتن ساعة غالية بيوم خروج من جناح نفسي.' },
    optionRationales: [
      { en: 'Quiet acceptance breaches policy and creates obligation compromising professional objectivity.', ar: 'قبول هادئ يخرق سياسة ويخلق التزاماً يضعف موضوعية مهنية لازمة.' },
      { en: 'Correct — decline kindly under policy and explore meaning behind gift.', ar: 'صحيح — ارفض بلطف وفق سياسة واستكشف معنى وراء هدية مقدمة.' },
      { en: 'Sharing gift still breaches boundary and policy on valuable gifts.', ar: 'مشاركة هدية ما تزال تخرق حداً وسياسة هدايا قيمة مهنية.' },
      { en: 'Angry refusal shames patient and damages therapeutic trust unnecessarily badly.', ar: 'رفض غاضب يخجل مريضاً ويضر ثقة علاجية بلا ضرورة شديداً.' },
    ],
  },
  'q-L12-001-06': {
    vignette: { en: 'A nurse considers sharing a brief personal recovery experience example.', ar: 'تنظر ممرضة مشاركة مثال تجربة تعافٍ شخصية قصيرة مع مريض.' },
    optionRationales: [
      { en: 'Frequent personal disclosure shifts focus from patient to nurse inappropriately.', ar: 'إفصاح شخصي متكرر ينقل تركيزاً من مريض لممرضة بصورة غير مناسبة.' },
      { en: 'Seeking to be liked serves nurse needs, not patient recovery.', ar: 'سعي للإعجاب يخدم احتياجات ممرضة لا تعافي مريض علاجياً أبداً.' },
      { en: 'Correct — disclosure should be brief, purposeful and for patient benefit.', ar: 'صحيح — إفصاح ينبغي قصيراً هادفاً ولمنفعة مريض وحده دائماً مهنياً.' },
      { en: 'Absolute avoidance misses occasional purposeful disclosure that normalises patient experience.', ar: 'تجنب مطلق يفوت إفصاحاً هادفاً أحياناً يطبع تجربة مريض إنسانياً.' },
    ],
  },
  'q-L12-001-07': {
    vignette: { en: 'A nurse is allocated a patient she knows socially well.', ar: 'تخصص ممرضة مريضاً تعرفه اجتماعياً جيداً خارج عملها بالمستشفى عادة.' },
    optionRationales: [
      { en: 'Caring for stranger is ordinary single-role professional relationship without conflict.', ar: 'رعاية غريب علاقة مهنية أحادية دور عادية دون تعارض مصالح.' },
      { en: 'Night shift working creates no second personal role with patient.', ar: 'عمل مناوبة ليلية لا يخلق دوراً شخصياً ثانياً مع مريض.' },
      { en: 'Teaching a student is professional role, not dual patient relationship.', ar: 'تعليم طالب دور مهني لا علاقة مريض مزدوجة متعارضة أبداً.' },
      { en: 'Correct — caring for close friend creates conflicting dual roles impairing objectivity.', ar: 'صحيح — رعاية صديق مقرب تخلق أدواراً مزدوجة متعارضة تضعف موضوعية.' },
    ],
  },
  'q-L12-001-08': {
    vignette: { en: 'A patient returns after missing two scheduled therapy appointments recently.', ar: 'يعود مريض بعد تفويت موعدي علاج مجدولين مؤخراً بعيادة نفسية.' },
    optionRationales: [
      { en: 'Correct — explore rupture openly at next contact to repair alliance.', ar: 'صحيح — استكشف شرخاً علناً بتواصل تالٍ لإصلاح تحالف علاجي متضرر.' },
      { en: 'Ignoring rupture leaves mistrust and avoidance patterns unexamined and recurring.', ar: 'تجاهل شرخ يترك عدم ثقة وأنماط تجنب دون فحص وتكرار.' },
      { en: 'Discharge for missed appointments punishes difficulty rather than understanding it.', ar: 'خروج لتفويت مواعيد يعاقب صعوبة بدل فهمها علاجياً مع مريض.' },
      { en: 'Punishing silence models rejection and destroys fragile therapeutic trust completely.', ar: 'صمت معاقب يجسد رفضاً ويدمر ثقة علاجية هشة كلياً تماماً.' },
    ],
  },
  'q-L12-001-09': {
    vignette: { en: 'Therapy ending is planned after months of regular weekly sessions.', ar: 'يخطط إنهاء علاج بعد شهور جلسات أسبوعية منتظمة مع مريض.' },
    optionRationales: [
      { en: 'Abrupt goodbye evokes abandonment and prevents processing loss feelings safely.', ar: 'وداع مفاجئ يثير هجراً ويمنع معالجة مشاعر فقد بأمان علاجي.' },
      { en: 'Correct — review progress and feelings about ending in planned termination.', ar: 'صحيح — راجع تقدماً ومشاعر حول إنهاء بإنهاء مخطط متدرج آمن.' },
      { en: 'No discussion leaves grief and anxiety about ending completely unspoken.', ar: 'غياب نقاش يترك حزناً وقلقاً حول إنهاء دون كلام كلياً.' },
      { en: 'Unannounced new nurse ruptures continuity and trust without preparation time.', ar: 'ممرضة جديدة دون إشعار تمزق استمرارية وثقة دون وقت تحضير.' },
    ],
  },
  'q-L12-001-10': {
    vignette: { en: 'A patient sends a social media friend request after discharge.', ar: 'يرسل مريض طلب صداقة وسائط اجتماعية بعد خروج من مستشفى.' },
    optionRationales: [
      { en: 'Accepting to be kind breaches boundary and exposes personal information.', ar: 'قبول لطفاً يخرق حداً ويعرض معلومات شخصية خاصة بممرضة معالجة.' },
      { en: 'Accepting without replying still creates dual relationship and boundary breach.', ar: 'قبول دون رد ما يزال يخلق علاقة مزدوجة وخرق حد.' },
      { en: 'Correct — refuse kindly and explain professional boundary and policy clearly.', ar: 'صحيح — ارفض بلطف واشرح حداً مهنياً وسياسة بوضوح كامل للمريض.' },
      { en: 'Colleague acceptance still breaches boundaries and confidentiality around patient care.', ar: 'قبول زميل ما يزال يخرق حدوداً وسرية حول رعاية مريض.' },
    ],
  },
  'q-L12-001-11': {
    vignette: { en: 'A nurse notices strong anger after hearing abuse history disclosed.', ar: 'تلاحظ ممرضة غضباً قوياً بعد سماع تاريخ إساءة مكشوف بجلسة.' },
    optionRationales: [
      { en: 'Sharing raw anger burdens patient and may frighten or silence.', ar: 'مشاركة غضب خام تثقل مريضاً وقد تخيفه أو تسكته علاجياً.' },
      { en: 'Avoidance abandons patient and leaves countertransference unexamined and potentially harmful.', ar: 'تجنب يهجر مريضاً ويترك نقلاً مضاداً دون فحص ومؤذياً محتملاً.' },
      { en: 'Changing subject invalidates disclosure and blocks therapeutic exploration of trauma.', ar: 'تغيير موضوع يبطل كشفاً ويمنع استكشافاً علاجياً لصدمة مريض مؤلمة.' },
      { en: 'Correct — recognise countertransference and use supervision to respond safely therapeutically.', ar: 'صحيح — تعرف نقلاً مضاداً واستخدم إشرافاً للاستجابة بأمان علاجي مهني.' },
    ],
  },
  'q-L12-001-12': {
    vignette: { en: 'Weekly meetings continue with a wary patient slowly engaging more.', ar: 'تستمر لقاءات أسبوعية مع مريض حذر يشارك ببطء أكثر تدريجياً.' },
    optionRationales: [
      { en: 'Correct — consistent reliable contact with clear expectations builds trust over time.', ar: 'صحيح — تواصل متسق موثوق بتوقعات واضحة يبني ثقة عبر وقت.' },
      { en: 'Frequent nurse changes prevent attachment, continuity and trust developing safely.', ar: 'تغييرات ممرضة متكررة تمنع تعلقاً واستمرارية وثقة تتطور بأمان علاجي.' },
      { en: 'Special treatment promises breach boundaries and create unsustainable expectations eventually.', ar: 'وعود معاملة خاصة تخرق حدوداً وتخلق توقعات غير مستدامة نهائياً للمريض.' },
      { en: 'Long personal stories shift focus away from patient needs repeatedly.', ar: 'قصص شخصية طويلة تنقل تركيزاً بعيداً عن احتياجات مريض مراراً.' },
    ],
  },
};
