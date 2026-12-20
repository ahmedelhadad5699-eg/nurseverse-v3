/**
 * Phase 66 question depth, batch 66 — quiz-NV-L07-009 (Renal Diet:
 * Potassium, Phosphate and Fluid Restriction), quiz-NV-L07-010 (Low-Fat
 * and Low-Cholesterol Diets), quiz-NV-L07-011 (High-Protein and
 * High-Energy Diets for Wound Healing), quiz-NV-L07-012 (Nutrition in
 * Pregnancy and Lactation), quiz-NV-L07-013 (Infant Feeding:
 * Breastfeeding Support and Formula Feeding) and quiz-NV-L07-014
 * (Nutrition in Childhood and Adolescence).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH66_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L07-009 — Renal Diet: Potassium, Phosphate and Fluid Restriction
  'q-L07-009-01': {
    vignette: { en: 'Fruit bowl choices matter for a patient with kidney failure.', ar: 'خيارات وعاء فاكهة مهمة لمريض يعاني فشلاً كلوياً مزمناً.' },
    optionRationales: [
      { en: 'Apple is comparatively lower potassium choice for renal patients.', ar: 'تفاح خيار بوتاسيوم أقل نسبياً لمرضى كلى مقيدي غذاء.' },
      { en: 'Correct — banana is classic high-potassium fruit requiring portion restriction.', ar: 'صحيح — موز فاكهة بوتاسيوم عالية كلاسيكية تتطلب تقييد حصص.' },
      { en: 'Cabbage contains modest potassium compared with banana serving size.', ar: 'ملفوف يحوي بوتاسيوماً معتدلاً مقارنة بحجم حصة موز واحدة.' },
      { en: 'Plain rice is relatively low potassium staple food choice.', ar: 'أرز عادي غذاء أساسي منخفض بوتاسيوم نسبياً في محتواه.' },
    ],
  },
  'q-L07-009-02': {
    vignette: { en: 'Meal tray arrives and binder tablets sit beside the plate.', ar: 'صينية وجبة تصل وأقراص رابطة تجلس بجانب طبق طعام.' },
    optionRationales: [
      { en: 'Bedtime dosing misses phosphate arriving with daytime meals entirely.', ar: 'جرعة نوم تفوت فوسفاتاً يصل مع وجبات نهار كلياً.' },
      { en: 'Empty stomach leaves binder nothing dietary to bind onto.', ar: 'معدة فارغة تترك رابطاً دون غذاء يرتبط به أصلاً.' },
      { en: 'Correct — binders must mix with food in gut lumen.', ar: 'صحيح — روابط يجب خلطها بطعام في تجويف أمعاء.' },
      { en: 'Dialysis timing alone ignores phosphate eaten between treatment sessions.', ar: 'توقيت غسيل وحده يتجاهل فوسفاتاً يؤكل بين جلسات علاج.' },
    ],
  },
  'q-L07-009-03': {
    vignette: { en: 'Dark fizzy drink is offered to a dialysis patient visitor.', ar: 'مشروب غازي داكن يقدم لزائر مريض غسيل كلى اليوم.' },
    optionRationales: [
      { en: 'Apple juice lacks phosphoric acid additive found in cola.', ar: 'عصير تفاح يفتقر مضاف حمض فوسفوريك موجود في كولا.' },
      { en: 'Rice contributes little readily absorbed phosphate to renal diet.', ar: 'أرز يساهم بفوسفات ممتص قليل في حمية كلى يومية.' },
      { en: 'Green beans are not concentrated phosphate additive source foods.', ar: 'فاصوليا خضراء ليست مصدر مضاف فوسفات مركز في غذاء.' },
      { en: 'Correct — cola phosphoric acid adds easily absorbed phosphate load.', ar: 'صحيح — حمض فوسفوريك كولا يضيف حمل فوسفات سهل امتصاص.' },
    ],
  },
  'q-L07-009-04': {
    vignette: { en: 'Ankles swell and weight climbs over just two days.', ar: 'كاحلان يتورمان ووزن يصعد خلال يومين فقط من مراقبة.' },
    optionRationales: [
      { en: 'Correct — rapid gain with oedema reflects retained fluid volume.', ar: 'صحيح — زيادة سريعة مع وذمة تعكس حجم سوائل محتجزاً.' },
      { en: 'Weight loss points opposite direction from fluid overload state.', ar: 'فقدان وزن يشير اتجاهاً معاكساً لحالة فرط سوائل جسم.' },
      { en: 'Dry mouth alone may reflect thirst, medicines or mouth-breathing.', ar: 'جفاف فم وحده قد يعكس عطشاً أو أدوية أو تنفس فم.' },
      { en: 'Low pressure alone does not define renal fluid overload.', ar: 'ضغط منخفض وحده لا يعرف فرط سوائل كلى مريض.' },
    ],
  },
  'q-L07-009-05': {
    vignette: { en: 'Menu choices are reviewed after a high potassium result.', ar: 'خيارات قائمة تراجع بعد نتيجة بوتاسيوم عالية في دم.' },
    optionRationales: [
      { en: 'Rice and green beans are safer lower-potassium meal components.', ar: 'أرز وفاصوليا خضراء مكونا وجبة بوتاسيوم أقل أماناً نسبياً.' },
      { en: 'Correct — potato, tomato and banana stack high-potassium foods together.', ar: 'صحيح — بطاطس وطماطم وموز يجمعون أطعمة بوتاسيوم عالية معاً.' },
      { en: 'White bread and butter add little potassium to meal.', ar: 'خبز أبيض وزبدة يضيفان بوتاسيوماً قليلاً إلى وجبة مريض.' },
      { en: 'Apple slices are modest potassium compared with banana portion.', ar: 'شرائح تفاح بوتاسيوم معتدل مقارنة بحصة موز كاملة واحدة.' },
    ],
  },
  'q-L07-009-06': {
    vignette: { en: 'Fluid chart must capture everything liquid patient consumes today.', ar: 'سجل سوائل يجب التقاط كل سائل يستهلكه مريض اليوم.' },
    optionRationales: [
      { en: 'Dry crackers contain negligible free fluid for allowance counting.', ar: 'مقرمشات جافة تحوي سائلاً حراً ضئيلاً لحساب بدل يومي.' },
      { en: 'Plain bread is solid food, not counted as fluid.', ar: 'خبز عادي طعام صلب، لا يحسب ضمن سوائل يومية.' },
      { en: 'Correct — soup and melted ice both count toward allowance.', ar: 'صحيح — حساء وثلج ذائب كلاهما يحسب ضمن بدل سوائل.' },
      { en: 'Boiled egg is solid protein, not a fluid portion.', ar: 'بيضة مسلوقة بروتين صلب، ليست حصة سوائل في سجل.' },
    ],
  },
  'q-L07-009-07': {
    vignette: { en: 'Home cook asks how to make potatoes safer renally.', ar: 'طاهية منزل تسأل كيف تجعل بطاطس أكثر أماناً كلوياً.' },
    optionRationales: [
      { en: 'Baking whole traps potassium inside potato flesh and skin.', ar: 'خبز كامل يحبس بوتاسيوماً داخل لب بطاطس وقشرتها معاً.' },
      { en: 'Skins concentrate potassium and fibre, raising total intake load.', ar: 'قشور تركز بوتاسيوماً وأليافاً، رافعة حمل تناول كلي يومي.' },
      { en: 'Milk adds potassium and phosphate to mashed potato serving.', ar: 'حليب يضيف بوتاسيوماً وفوسفاتاً إلى حصة بطاطس مهروسة واحدة.' },
      { en: 'Correct — peeling, soaking and boiling leaches potassium into water.', ar: 'صحيح — تقشير ونقع وغلي يرشح بوتاسيوماً إلى ماء طبخ.' },
    ],
  },
  'q-L07-009-08': {
    vignette: { en: 'ECG tracing shows unusually tall pointed T waves today.', ar: 'تخطيط قلب يظهر موجات تي طويلة مدببة بشكل غير عادي.' },
    optionRationales: [
      { en: 'Correct — peaked T waves are early hyperkalaemia ECG sign.', ar: 'صحيح — موجات تي مدببة علامة تخطيط مبكرة لفرط بوتاسيوم.' },
      { en: 'U waves suggest low potassium, opposite electrolyte disturbance direction.', ar: 'موجات يو توحي بوتاسيوماً منخفضاً، اضطراب أملاح معاكس اتجاهاً.' },
      { en: 'Delta waves indicate pre-excitation pathway, not potassium excess effect.', ar: 'موجات دلتا تشير مسار استثارة مبكرة، لا تأثير فرط بوتاسيوم.' },
      { en: 'Pathological Q waves reflect myocardial infarction scar, not hyperkalaemia.', ar: 'موجات كيو مرضية تعكس ندبة احتشاء عضلة، لا فرط بوتاسيوم.' },
    ],
  },
  'q-L07-009-09': {
    vignette: { en: 'Dialysis dietitian increases protein target after treatment losses reviewed.', ar: 'أخصائية غسيل ترفع هدف بروتين بعد مراجعة خسائر علاج.' },
    optionRationales: [
      { en: 'Less muscle is consequence risk, not reason needs rise.', ar: 'عضلات أقل خطر نتيجة، ليست سبب ارتفاع احتياجات بروتين.' },
      { en: 'Correct — dialysis removes amino acids, so dietary protein increases.', ar: 'صحيح — غسيل يزيل أحماضاً أمينية، فيزيد بروتين غذائي مطلوب.' },
      { en: 'Dialysis patients often make little urine, not more output.', ar: 'مرضى غسيل يصنعون بولاً قليلاً غالباً، لا إخراجاً أكثر.' },
      { en: 'Energy needs remain important; protein rise has specific cause.', ar: 'احتياجات طاقة تبقى مهمة؛ ارتفاع بروتين له سبب محدد.' },
    ],
  },
  'q-L07-009-10': {
    vignette: { en: 'Thirsty renal patient stares at empty water jug longingly.', ar: 'مريض كلى عطشان يحدق إبريق ماء فارغاً بشوق شديد.' },
    optionRationales: [
      { en: 'Free drinking plus extra diuretic risks overload and electrolyte chaos.', ar: 'شرب حر مع مدر إضافي يعرض فرط سوائل وفوضى أملاح.' },
      { en: 'Stopping all fluids causes dehydration and dangerous thirst distress.', ar: 'إيقاف كل سوائل يسبب جفافاً وضيق عطش خطيراً على مريض.' },
      { en: 'Correct — small cups, gum and less salt ease thirst.', ar: 'صحيح — أكواب صغيرة وعلكة وملح أقل تخفف عطشاً.' },
      { en: 'Salty snacks intensify thirst and fluid retention problem further.', ar: 'وجبات مالحة تكثف عطشاً ومشكلة احتباس سوائل أكثر فأكثر.' },
    ],
  },
  'q-L07-009-11': {
    vignette: { en: 'Monitor alarms with ECG changes and very high potassium result.', ar: 'جهاز مراقبة ينذر بتغيرات تخطيط ونتيجة بوتاسيوم عالية جداً.' },
    optionRationales: [
      { en: 'Banana teaching can wait; arrhythmia risk demands immediate escalation.', ar: 'تعليم موز ينتظر؛ خطر اضطراب نظم يتطلب تصعيداً فورياً.' },
      { en: 'Waiting a day could allow fatal cardiac arrest development.', ar: 'انتظار يوم قد يسمح بتطور توقف قلب قاتل مفاجئ.' },
      { en: 'Extra fluid does not treat dangerous hyperkalaemia with ECG changes.', ar: 'سائل إضافي لا يعالج فرط بوتاسيوم خطيراً مع تغيرات تخطيط.' },
      { en: 'Correct — report urgently and prepare emergency hyperkalaemia treatment now.', ar: 'صحيح — أبلغ عاجلاً وحضر علاج فرط بوتاسيوم طارئاً الآن.' },
    ],
  },
  'q-L07-009-12': {
    vignette: { en: 'Bland restricted meals lead dialysis patient to skip eating.', ar: 'وجبات مقيدة بلا نكهة تقود مريض غسيل لتخطي أكل.' },
    optionRationales: [
      { en: 'Correct — renal dietitian widens safe choices and restores flavour.', ar: 'صحيح — أخصائي كلى يوسع خيارات آمنة ويعيد نكهة طعام.' },
      { en: 'Strict scolding worsens malnutrition when intake already dangerously low.', ar: 'توبيخ صارم يفاقم سوء تغذية عندما تناول منخفض بخطورة.' },
      { en: 'Dropping all restrictions risks potassium, phosphate and fluid overload.', ar: 'إسقاط كل قيود يعرض فرط بوتاسيوم وفوسفات وسوائل جسم.' },
      { en: 'Potassium supplements could precipitate life-threatening hyperkalaemia in kidney failure.', ar: 'مكملات بوتاسيوم قد تعجل فرطاً مهدداً للحياة في فشل كلى.' },
    ],
  },
  // quiz-NV-L07-010 — Low-Fat and Low-Cholesterol Diets
  'q-L07-010-01': {
    vignette: { en: 'Label reading lesson compares fats hidden in processed snacks.', ar: 'درس قراءة ملصقات يقارن دهوناً مخفية في وجبات مصنعة.' },
    optionRationales: [
      { en: 'Omega-three fish fats generally benefit triglycerides, not raise LDL.', ar: 'دهون أوميغا سمك تفيد دهوناً ثلاثية عموماً، لا ترفع ضاراً.' },
      { en: 'Olive oil monounsaturated fat tends improve lipid profile overall.', ar: 'دهن زيت زيتون أحادي يميل تحسين ملف دهون عموماً.' },
      { en: 'Correct — trans fat raises LDL while lowering protective HDL.', ar: 'صحيح — دهن متحول يرفع ضاراً ويخفض كوليسترولاً واقياً نافعاً.' },
      { en: 'Nut oils are mainly unsaturated and not worst offender.', ar: 'زيوت مكسرات غير مشبعة غالباً وليست أسوأ مسبب ضرر.' },
    ],
  },
  'q-L07-010-02': {
    vignette: { en: 'Cook chooses method adding no extra fat to vegetables.', ar: 'طاهٍ يختار طريقة لا تضيف دهناً إضافياً إلى خضار.' },
    optionRationales: [
      { en: 'Deep frying submerges food in oil it then absorbs.', ar: 'قلي عميق يغمر طعاماً بزيت يمتصه بعد ذلك مباشرة.' },
      { en: 'Butter frying adds saturated fat directly to cooking surface.', ar: 'قلي بزبدة يضيف دهناً مشبعاً مباشرة لسطح طبخ طعام.' },
      { en: 'Lard roasting coats food in saturated animal fat generously.', ar: 'شوي بشحم يغطي طعاماً بدهن حيواني مشبع بسخاء كبير.' },
      { en: 'Correct — steaming cooks without adding fat or oil whatsoever.', ar: 'صحيح — تبخير يطبخ دون إضافة دهن أو زيت إطلاقاً.' },
    ],
  },
  'q-L07-010-03': {
    vignette: { en: 'Fish counter displays oily and lean choices for heart health.', ar: 'منضدة سمك تعرض خيارات دهنية وخفيفة لصحة قلب إنسان.' },
    optionRationales: [
      { en: 'Correct — salmon oily flesh provides long-chain omega-three fats naturally.', ar: 'صحيح — لحم سلمون دهني يوفر دهون أوميغا طويلة طبيعياً.' },
      { en: 'Bacon provides saturated fat and salt, not omega-three.', ar: 'لحم مقدد يوفر دهناً مشبعاً وملحاً، لا أوميغا نافعة.' },
      { en: 'Butter is saturated dairy fat with negligible omega-three.', ar: 'زبدة دهن ألبان مشبع بأوميغا ضئيلة جداً في محتواها.' },
      { en: 'Cream adds saturated fat, not meaningful omega-three source food.', ar: 'قشدة تضيف دهناً مشبعاً، ليست مصدر أوميغا ذا معنى.' },
    ],
  },
  'q-L07-010-04': {
    vignette: { en: 'Dietitian explains saturated fat ceiling as share of energy.', ar: 'أخصائية تغذية تشرح سقف دهن مشبع كحصة من طاقة.' },
    optionRationales: [
      { en: 'That share is triple recommended saturated fat energy ceiling.', ar: 'تلك حصة ثلاثة أضعاف سقف طاقة دهن مشبع موصى.' },
      { en: 'Correct — saturated fat should stay below this energy share.', ar: 'صحيح — دهن مشبع يجب بقاؤه تحت حصة طاقة هذه.' },
      { en: 'That share would crowd out balanced nutrients and raise LDL.', ar: 'تلك حصة تزاحم عناصر متوازنة وترفع كوليسترولاً ضاراً بدم.' },
      { en: 'That extreme share is incompatible with heart-healthy eating pattern.', ar: 'تلك حصة متطرفة لا تتوافق مع نمط أكل صحي قلب.' },
    ],
  },
  'q-L07-010-05': {
    vignette: { en: 'Right upper abdominal pain follows a fried evening meal.', ar: 'ألم أعلى بطن أيمن يتبع وجبة مسائية مقلية دسمة.' },
    optionRationales: [
      { en: 'Potassium rise does not explain post-fried-food biliary colic pain.', ar: 'ارتفاع بوتاسيوم لا يفسر ألم مغص مراري بعد مقلي.' },
      { en: 'Fat stimulates bile release; it does not lower production.', ar: 'دهن يحفز إطلاق صفراء؛ لا يخفض إنتاجها في كبد.' },
      { en: 'Correct — fat triggers gallbladder contraction against obstructing stone painfully.', ar: 'صحيح — دهن يطلق انقباض مرارة ضد حصاة مسدة مؤلماً.' },
      { en: 'Duct dilation is not primary mechanism of fatty-meal pain.', ar: 'توسع قناة ليس آلية أساسية لألم وجبة دسمة مقلية.' },
    ],
  },
  'q-L07-010-06': {
    vignette: { en: 'Statin patient reports severe muscle pain and cola-coloured urine.', ar: 'مريض ستاتين يبلغ ألم عضلات شديداً وبولاً بلون كولا.' },
    optionRationales: [
      { en: 'More exercise worsens muscle breakdown and delays urgent assessment.', ar: 'تمرين أكثر يفاقم تحلل عضلات ويؤخر تقييماً عاجلاً ضرورياً.' },
      { en: 'Increasing dose intensifies suspected serious adverse drug reaction further.', ar: 'زيادة جرعة تكثف تفاعل دواء ضاراً خطيراً مشتبهاً أكثر.' },
      { en: 'Ignoring symptoms risks kidney injury from muscle pigment release.', ar: 'تجاهل أعراض يعرض إصابة كلى من إطلاق صبغة عضلات.' },
      { en: 'Correct — report promptly; possible rhabdomyolysis needs urgent medical review.', ar: 'صحيح — أبلغ فوراً؛ انحلال عضلات محتمل يحتاج مراجعة عاجلة.' },
    ],
  },
  'q-L07-010-07': {
    vignette: { en: 'Breakfast tray choices are compared for saturated fat content.', ar: 'خيارات صينية إفطار تقارن لمحتوى دهن مشبع في كل.' },
    optionRationales: [
      { en: 'Correct — oatmeal and fruit give fibre, little saturated fat.', ar: 'صحيح — شوفان وفاكهة يعطيان أليافاً ودهناً مشبعاً قليلاً جداً.' },
      { en: 'Bacon and butter-fried eggs stack saturated fat and salt.', ar: 'لحم مقدد وبيض مقلي بزبدة يجمعان دهناً مشبعاً وملحاً.' },
      { en: 'Cheese croissant combines pastry butter with salty cheese fat.', ar: 'كرواسون جبن يجمع زبدة معجنات مع دهن جبن مالح.' },
      { en: 'Sausage roll wraps processed meat fat in buttery pastry.', ar: 'لفافة سجق تلف دهن لحم مصنع بمعجنات زبدة غنية.' },
    ],
  },
  'q-L07-010-08': {
    vignette: { en: 'Lipid results are reviewed after months of dietary change.', ar: 'نتائج دهون تراجع بعد شهور من تغيير غذائي مستمر.' },
    optionRationales: [
      { en: 'Sodium reflects salt and fluid, not dietary fat target.', ar: 'صوديوم يعكس ملحاً وسوائل، لا هدف دهن غذائي محدد.' },
      { en: 'Correct — LDL cholesterol is main target for cardiovascular risk.', ar: 'صحيح — كوليسترول ضار هدف رئيسي لخطر قلب وأوعية دموية.' },
      { en: 'Haemoglobin tracks anaemia, not fat modification success in diet.', ar: 'هيموجلوبين يتتبع أنيميا، لا نجاح تعديل دهن في حمية.' },
      { en: 'Platelet count relates clotting cells, not cholesterol diet goals.', ar: 'عدد صفائح يخص خلايا تجلط، لا أهداف حمية كوليسترول.' },
    ],
  },
  'q-L07-010-09': {
    vignette: { en: 'Pancreatitis recovery diet is discussed before discharge home today.', ar: 'حمية تعافي التهاب بنكرياس تناقش قبل خروج منزل اليوم.' },
    optionRationales: [
      { en: 'Large fatty meals strongly stimulate inflamed pancreas and pain.', ar: 'وجبات دسمة كبيرة تحفز بقوة بنكرياساً ملتهباً وألماً شديداً.' },
      { en: 'Alcohol can precipitate pancreatitis relapse and must be avoided.', ar: 'كحول قد يعجل انتكاس التهاب بنكرياس ويجب تجنبه تماماً.' },
      { en: 'Correct — small frequent low-fat meals reduce pancreatic stimulation gently.', ar: 'صحيح — وجبات صغيرة متكررة قليلة دهن تقلل تحفيز بنكرياس.' },
      { en: 'Fried snacks deliver concentrated fat provoking symptoms after pancreatitis.', ar: 'وجبات مقلية تقدم دهناً مركزاً يثير أعراضاً بعد التهاب.' },
    ],
  },
  'q-L07-010-10': {
    vignette: { en: 'Patient avoids eggs yet eats fried chicken every day.', ar: 'مريض يتجنب بيضاً لكن يأكل دجاجاً مقلياً كل يوم.' },
    optionRationales: [
      { en: 'Agreeing misses saturated and trans fat from frying oil.', ar: 'موافقة تفوت دهناً مشبعاً ومتحولاً من زيت قلي مستخدم.' },
      { en: 'More fried food worsens lipid profile and calorie excess.', ar: 'طعام مقلي أكثر يفاقم ملف دهون وفائض سعرات حرارية.' },
      { en: 'Eggs are not sole influence on blood cholesterol levels.', ar: 'بيض ليس تأثيراً وحيداً على مستويات كوليسترول دم إنسان.' },
      { en: 'Correct — frying fats matter more than dietary cholesterol alone.', ar: 'صحيح — دهون قلي أهم من كوليسترول غذائي وحده تأثيراً.' },
    ],
  },
  'q-L07-010-11': {
    vignette: { en: 'Post-heart-attack patient selects lunch and explains choices aloud confidently.', ar: 'مريض بعد نوبة قلب يختار غداء ويشرح خيارات بثقة.' },
    optionRationales: [
      { en: 'Correct — grilled fish, vegetables, oats with rationale shows understanding.', ar: 'صحيح — سمك مشوي وخضار وشوفان مع تعليل يظهر فهماً.' },
      { en: 'Avoiding all fat is unnecessary and nutritionally unbalanced long-term.', ar: 'تجنب كل دهن غير ضروري وغير متوازن غذائياً طويلاً.' },
      { en: 'Skipping meals undermines energy and sustainable healthy eating habits.', ar: 'تخطي وجبات يقوض طاقة وعادات أكل صحي مستدامة يومية.' },
      { en: 'Extra supplements without advice may interact or waste money.', ar: 'مكملات إضافية دون نصيحة قد تتفاعل أو تهدر مالاً.' },
    ],
  },
  'q-L07-010-12': {
    vignette: { en: 'Pale bulky stools accompany long-term very low fat intake.', ar: 'براز شاحب ضخم يصاحب تناول دهن منخفض جداً طويلاً.' },
    optionRationales: [
      { en: 'Vitamin C is water-soluble and absorbed without dietary fat.', ar: 'فيتامين سي ذائب ماء ويمتص دون دهن غذائي مصاحب.' },
      { en: 'Correct — fat malabsorption impairs vitamins A, D, E, K.', ar: 'صحيح — سوء امتصاص دهن يضعف فيتامينات أ د هـ ك.' },
      { en: 'Sodium deficiency is not hallmark of fat malabsorption syndrome.', ar: 'نقص صوديوم ليس سمة مميزة لمتلازمة سوء امتصاص دهن.' },
      { en: 'Iodine absorption does not depend on dietary fat presence.', ar: 'امتصاص يود لا يعتمد على وجود دهن غذائي مصاحب.' },
    ],
  },
  // quiz-NV-L07-011 — High-Protein and High-Energy Diets for Wound Healing
  'q-L07-011-01': {
    vignette: { en: 'Leg ulcer granulation is slow despite regular dressing changes.', ar: 'تحبب قرحة ساق بطيء رغم تغيير ضمادات منتظم مستمر.' },
    optionRationales: [
      { en: 'Vitamin K supports clotting, not collagen formation in wounds.', ar: 'فيتامين ك يدعم تجلطاً، لا تكوين كولاجين في جروح.' },
      { en: 'Calcium alone cannot build collagen matrix for wound closure.', ar: 'كالسيوم وحده لا يبني مصفوفة كولاجين لإغلاق جرح مفتوح.' },
      { en: 'Fibre aids bowel function, not direct collagen synthesis pathway.', ar: 'ألياف تساعد وظيفة أمعاء، لا مسار تصنيع كولاجين مباشر.' },
      { en: 'Correct — vitamin C is cofactor for collagen synthesis enzymes.', ar: 'صحيح — فيتامين سي عامل مساعد لإنزيمات تصنيع كولاجين جسم.' },
    ],
  },
  'q-L07-011-02': {
    vignette: { en: 'Breakfast options are checked for protein to support healing.', ar: 'خيارات إفطار تفحص لبروتين يدعم شفاء جرح مريض.' },
    optionRationales: [
      { en: 'Correct — eggs supply complete protein with essential amino acids.', ar: 'صحيح — بيض يوفر بروتيناً كاملاً بأحماض أمينية أساسية ضرورية.' },
      { en: 'Soda provides sugar water, essentially no protein for tissue.', ar: 'صودا توفر ماء سكر، أساساً بلا بروتين لأنسجة جسم.' },
      { en: 'Lettuce is mostly water with trace protein per serving.', ar: 'خس معظمه ماء مع بروتين أثري في حصة واحدة.' },
      { en: 'Sugar is pure carbohydrate, containing no amino acids whatsoever.', ar: 'سكر كربوهيدرات نقية، لا يحوي أحماضاً أمينية إطلاقاً أبداً.' },
    ],
  },
  'q-L07-011-03': {
    vignette: { en: 'Surgical wound drains while body rebuilds damaged tissue daily.', ar: 'جرح جراحي يصرف بينما جسم يعيد بناء أنسجة تالفة.' },
    optionRationales: [
      { en: 'Healing raises amino acid demand, it does not lower.', ar: 'شفاء يرفع طلب أحماض أمينية، لا يخفضه في جسم.' },
      { en: 'Correct — new tissue construction increases protein needs during healing.', ar: 'صحيح — بناء أنسجة جديدة يزيد احتياجات بروتين أثناء شفاء.' },
      { en: 'Unchanged intake may leave wound short of building blocks.', ar: 'تناول ثابت قد يترك جرحاً ناقص لبنات بناء أساسية.' },
      { en: 'Protein need never stops; deficiency impairs immunity and closure.', ar: 'حاجة بروتين لا تتوقف أبداً؛ نقص يضعف مناعة وإغلاقاً.' },
    ],
  },
  'q-L07-011-04': {
    vignette: { en: 'Small appetite means every spoonful must carry more nutrition.', ar: 'شهية صغيرة تعني كل ملعقة يجب حمل تغذية أكثر.' },
    optionRationales: [
      { en: 'Adding water dilutes energy density in each spoonful served.', ar: 'إضافة ماء تخفف كثافة طاقة في كل ملعقة مقدمة.' },
      { en: 'Removing butter strips calories patient with poor appetite needs.', ar: 'إزالة زبدة تنزع سعرات يحتاجها مريض ضعيف شهية بشدة.' },
      { en: 'Correct — milk powder fortifies soup without increasing volume much.', ar: 'صحيح — مسحوق حليب يدعم حساء دون زيادة حجم كثيراً.' },
      { en: 'Skipping snacks removes chances to add energy between meals.', ar: 'تخطي وجبات خفيفة يزيل فرص إضافة طاقة بين وجبات.' },
    ],
  },
  'q-L07-011-05': {
    vignette: { en: 'Pressure injury patient leaves most of every meal uneaten.', ar: 'مريض قرحة ضغط يترك معظم كل وجبة دون أكل.' },
    optionRationales: [
      { en: 'Waiting for weight loss delays intervention wound already demands.', ar: 'انتظار فقدان وزن يؤخر تدخلاً يطلبه جرح أصلاً الآن.' },
      { en: 'Restricting protein starves healing tissue of amino acid supply.', ar: 'تقييد بروتين يجوع أنسجة شافية من إمداد أحماض أمينية.' },
      { en: 'Withholding supplements removes useful energy when meals fall short.', ar: 'حجب مكملات يزيل طاقة مفيدة عندما تقصر وجبات غذائية.' },
      { en: 'Correct — document intake and refer dietitian for nutrition plan.', ar: 'صحيح — وثق تناولاً وأحل أخصائي تغذية لخطة غذائية.' },
    ],
  },
  'q-L07-011-06': {
    vignette: { en: 'High-protein order is questioned for one patient on ward.', ar: 'أمر بروتين عالٍ يُستفسر عنه لمريض واحد في جناح.' },
    optionRationales: [
      { en: 'Correct — advanced kidney failure without dialysis needs provider check.', ar: 'صحيح — فشل كلى متقدم دون غسيل يحتاج فحص طبيب.' },
      { en: 'Burns lose huge protein and usually need increased intake.', ar: 'حروق تفقد بروتيناً ضخماً وتحتاج تناولاً متزايداً عادة يومياً.' },
      { en: 'Hip surgery healing benefits from adequate increased protein supply.', ar: 'شفاء جراحة ورك يستفيد إمداد بروتين متزايد كافٍ غذائياً.' },
      { en: 'Leg ulcer tissue repair requires extra protein building blocks.', ar: 'إصلاح أنسجة قرحة ساق يتطلب لبنات بروتين إضافية أساسية.' },
    ],
  },
  'q-L07-011-07': {
    vignette: { en: 'Large plates overwhelm a patient with very poor appetite.', ar: 'أطباق كبيرة ترهق مريضاً ذا شهية ضعيفة جداً يومياً.' },
    optionRationales: [
      { en: 'Huge meals discourage eating and much food gets wasted.', ar: 'وجبات ضخمة تثبط أكلاً وكثير طعام يهدر دون فائدة.' },
      { en: 'Correct — small frequent nutrient-dense meals increase total daily intake.', ar: 'صحيح — وجبات صغيرة متكررة كثيفة عناصر تزيد تناولاً يومياً.' },
      { en: 'Water before meals fills stomach and reduces food capacity.', ar: 'ماء قبل وجبات يملأ معدة ويقلل سعة طعام متاحة.' },
      { en: 'Clear fluids alone lack protein and energy for healing.', ar: 'سوائل صافية وحدها تفتقر بروتيناً وطاقة لشفاء جرح مريض.' },
    ],
  },
  'q-L07-011-08': {
    vignette: { en: 'Trace mineral deficiency is suspected in a non-healing wound.', ar: 'نقص معدن أثري يشتبه في جرح لا يشفى أبداً.' },
    optionRationales: [
      { en: 'Iodine mainly supports thyroid hormone production, not wound immunity.', ar: 'يود يدعم إنتاج هرمون درقية غالباً، لا مناعة جرح.' },
      { en: 'Potassium governs nerve muscle excitability, not primary wound mineral.', ar: 'بوتاسيوم يحكم استثارة عصب عضلة، ليس معدن جرح أساسياً.' },
      { en: 'Correct — zinc supports cell growth, immunity and wound repair.', ar: 'صحيح — زنك يدعم نمو خلايا ومناعة وإصلاح جروح جسم.' },
      { en: 'Magnesium alone is not classic wound healing trace mineral.', ar: 'مغنيسيوم وحده ليس معدناً أثرياً كلاسيكياً لشفاء جروح إنسان.' },
    ],
  },
  'q-L07-011-09': {
    vignette: { en: 'Supplement bottles are scheduled around regular meal tray times.', ar: 'زجاجات مكملات تجدول حول أوقات صواني وجبات منتظمة يومية.' },
    optionRationales: [
      { en: 'Large pre-meal supplement fills stomach and replaces real food.', ar: 'مكمل كبير قبل وجبة يملأ معدة ويحل محل طعام.' },
      { en: 'Never giving supplements wastes tool when intake is inadequate.', ar: 'عدم إعطاء مكملات أبداً يهدر أداة عندما تناول غير كافٍ.' },
      { en: 'Night-only timing misses daytime opportunities to add nutrition easily.', ar: 'توقيت ليل فقط يفوت فرص نهار لإضافة تغذية بسهولة.' },
      { en: 'Correct — between meals supplements add without suppressing meal appetite.', ar: 'صحيح — مكملات بين وجبات تضيف دون كبح شهية وجبة.' },
    ],
  },
  'q-L07-011-10': {
    vignette: { en: 'Foot ulcer patient with diabetes starts sweet nutritional supplements.', ar: 'مريض قرحة قدم وسكري يبدأ مكملات غذائية حلوة المذاق.' },
    optionRationales: [
      { en: 'Correct — supplement carbohydrate can raise blood glucose, monitor it.', ar: 'صحيح — كربوهيدرات مكمل قد ترفع سكر دم، راقبه بانتظام.' },
      { en: 'Peak flow tracks asthma airways, unrelated to supplement sugar.', ar: 'ذروة تدفق تتتبع مجاري ربو، لا علاقة بسكر مكمل.' },
      { en: 'Ketones alone miss everyday glucose rise from supplement carbohydrate.', ar: 'كيتونات وحدها تفوت ارتفاع سكر يومي من كربوهيدرات مكمل.' },
      { en: 'Pupil size gives no information about glycaemic supplement effect.', ar: 'حجم حدقة لا يعطي معلومات عن تأثير مكمل سكري.' },
    ],
  },
  'q-L07-011-11': {
    vignette: { en: 'Wound stalls while patient sits in same chair all day.', ar: 'جرح يتوقف بينما مريض يجلس كرسياً نفسه طوال يوم.' },
    optionRationales: [
      { en: 'Protein alone cannot overcome unrelieved pressure damaging tissue continuously.', ar: 'بروتين وحده لا يتغلب ضغطاً غير مخفف يتلف أنسجة.' },
      { en: 'Correct — reassess pressure, infection, glucose alongside nutrition plan together.', ar: 'صحيح — أعد تقييم ضغط وعدوى وسكر بجانب خطة تغذية.' },
      { en: 'Stopping dressings exposes wound to contamination and drying damage.', ar: 'إيقاف ضمادات يعرض جرحاً لتلوث وضرر جفاف أنسجة مكشوفة.' },
      { en: 'Fluid restriction impairs perfusion unless specifically prescribed for overload.', ar: 'تقييد سوائل يضعف تروية ما لم يوصف لفرط سوائل.' },
    ],
  },
  'q-L07-011-12': {
    vignette: { en: 'Dietitian tries calculating intake from vague food chart entries.', ar: 'أخصائية تغذية تحاول حساب تناول من قيود سجل غامضة.' },
    optionRationales: [
      { en: 'Ate well gives no items, portions or percentage eaten.', ar: 'أكل جيداً لا يعطي عناصر أو حصصاً أو نسبة مأكولة.' },
      { en: 'Refused alone hides which meal and what was offered.', ar: 'رفض وحده يخفي أي وجبة وما قدم للمريض فعلاً.' },
      { en: 'Correct — day, meal, items and percentage allow accurate calculation.', ar: 'صحيح — يوم ووجبة وعناصر ونسبة تسمح حساباً دقيقاً للتناول.' },
      { en: 'Fine is meaningless for estimating energy and protein intake.', ar: 'جيد بلا معنى لتقدير تناول طاقة وبروتين مريض يومياً.' },
    ],
  },
  // quiz-NV-L07-012 — Nutrition in Pregnancy and Lactation
  'q-L07-012-01': {
    vignette: { en: 'Woman planning pregnancy asks which vitamin protects baby spine.', ar: 'امرأة تخطط حملاً تسأل أي فيتامين يحمي عمود طفل.' },
    optionRationales: [
      { en: 'Correct — folic acid before conception reduces neural tube defects.', ar: 'صحيح — حمض فوليك قبل حمل يقلل عيوب أنبوب عصبي.' },
      { en: 'Vitamin C supports collagen, not neural tube closure prevention.', ar: 'فيتامين سي يدعم كولاجيناً، لا منع إغلاق أنبوب عصبي.' },
      { en: 'Vitamin K aids clotting factors, unrelated to spinal development.', ar: 'فيتامين ك يساعد عوامل تجلط، لا علاقة بتطور عمود.' },
      { en: 'Vitamin E antioxidant role does not prevent neural tube defects.', ar: 'دور فيتامين هـ مضاد أكسدة لا يمنع عيوب أنبوب.' },
    ],
  },
  'q-L07-012-02': {
    vignette: { en: 'Pregnant shopper reads cheese labels in supermarket dairy aisle.', ar: 'متسوقة حامل تقرأ ملصقات جبن في ممر ألبان سوبرماركت.' },
    optionRationales: [
      { en: 'Thoroughly cooked chicken is safe protein choice in pregnancy.', ar: 'دجاج مطهو جيداً خيار بروتين آمن أثناء حمل المرأة.' },
      { en: 'Correct — unpasteurised soft cheese may carry Listeria endangering fetus.', ar: 'صحيح — جبن طري غير مبستر قد يحمل ليستيريا تعرض جنيناً.' },
      { en: 'Pasteurised yogurt has heat treatment killing harmful bacteria effectively.', ar: 'زبادي مبستر له معالجة حرارية تقتل بكتيريا ضارة بفعالية.' },
      { en: 'Well-cooked lentils provide safe fibre, protein and folate nutrients.', ar: 'عدس مطهو جيداً يوفر أليافاً وبروتيناً وفولات آمنة مغذية.' },
    ],
  },
  'q-L07-012-03': {
    vignette: { en: 'Antenatal class discusses alcohol exposure and fetal brain development.', ar: 'فصل ما قبل ولادة يناقش تعرض كحول وتطور دماغ جنين.' },
    optionRationales: [
      { en: 'Alcohol damages development; it never repairs neural tube formation.', ar: 'كحول يتلف تطوراً؛ لا يصلح تكوين أنبوب عصبي أبداً.' },
      { en: 'Placental enlargement only trivialises serious fetal alcohol harm spectrum.', ar: 'تضخم مشيمة فقط يبسط طيف ضرر كحول جنيني خطير.' },
      { en: 'Correct — prenatal alcohol can cause fetal alcohol spectrum disorder.', ar: 'صحيح — كحول قبل ولادة قد يسبب اضطراب طيف كحول.' },
      { en: 'Alcohol worsens nutrition and anaemia risk, never cures it.', ar: 'كحول يفاقم تغذية وخطر أنيميا، لا يشفيها أبداً إطلاقاً.' },
    ],
  },
  'q-L07-012-04': {
    vignette: { en: 'New mother asks how long exclusive breastfeeding is recommended.', ar: 'أم جديدة تسأل كم مدة رضاعة حصرية موصى بها.' },
    optionRationales: [
      { en: 'One month stops exclusive breastfeeding far earlier than recommended.', ar: 'شهر واحد يوقف رضاعة حصرية أبكر بكثير من موصى.' },
      { en: 'Three months still falls short of global exclusive recommendation.', ar: 'ثلاثة شهور ما زالت دون توصية حصرية عالمية معروفة.' },
      { en: 'Twelve months exclusive delays complementary foods baby needs nutritionally.', ar: 'اثنا عشر شهراً حصرياً يؤخر أطعمة تكميلية يحتاجها طفل.' },
      { en: 'Correct — exclusive breastfeeding recommended for first six months life.', ar: 'صحيح — رضاعة حصرية موصى بها لأول ستة شهور حياة.' },
    ],
  },
  'q-L07-012-05': {
    vignette: { en: 'Morning nausea strikes before pregnant woman leaves her bed.', ar: 'غثيان صباح يضرب قبل مغادرة امرأة حامل سريرها صباحاً.' },
    optionRationales: [
      { en: 'Correct — small dry snacks before rising often ease nausea.', ar: 'صحيح — وجبات جافة صغيرة قبل نهوض تخفف غثياناً غالباً.' },
      { en: 'Skipping breakfast leaves empty stomach worsening nausea for many.', ar: 'تخطي إفطار يترك معدة فارغة تفاقم غثياناً لدى كثيرات.' },
      { en: 'Large coffee intake irritates stomach and exceeds caffeine guidance.', ar: 'قهوة كبيرة تهيج معدة وتتجاوز إرشاد كافيين حمل آمن.' },
      { en: 'Large fatty meals slow gastric emptying and aggravate nausea.', ar: 'وجبات دسمة كبيرة تبطئ إفراغ معدة وتفاقم غثيان حمل.' },
    ],
  },
  'q-L07-012-06': {
    vignette: { en: 'Fish menu includes large predatory species and small oily fish.', ar: 'قائمة سمك تشمل أنواعاً مفترسة كبيرة وسمكاً دهنياً صغيراً.' },
    optionRationales: [
      { en: 'Sardines are small short-lived fish with low mercury accumulation.', ar: 'سردين سمك صغير قصير عمر بتراكم زئبق منخفض نسبياً.' },
      { en: 'Correct — swordfish predatory lifespan accumulates high mercury levels dangerously.', ar: 'صحيح — عمر أبو سيف مفترس يراكم زئبقاً عالياً بخطورة.' },
      { en: 'Trout generally carries lower mercury than large ocean predators.', ar: 'تراوت يحمل زئبقاً أقل عموماً من مفترسات محيط كبيرة.' },
      { en: 'Cod is lower mercury choice than swordfish in pregnancy.', ar: 'قد خيار زئبق أقل من أبو سيف أثناء حمل.' },
    ],
  },
  'q-L07-012-07': {
    vignette: { en: 'Pale tired vegetarian pregnant woman attends antenatal clinic visit.', ar: 'امرأة حامل نباتية شاحبة متعبة تحضر زيارة عيادة حمل.' },
    optionRationales: [
      { en: 'Urine ketones assess starvation or diabetes, not anaemia cause.', ar: 'كيتونات بول تقيم جوعاً أو سكرياً، لا سبب أنيميا.' },
      { en: 'Amylase investigates pancreatic inflammation, unrelated to pallor fatigue presentation.', ar: 'أميليز يحقق التهاب بنكرياس، لا علاقة بشحوب وتعب.' },
      { en: 'Correct — haemoglobin and ferritin assess iron deficiency anaemia risk.', ar: 'صحيح — هيموجلوبين وفيريتين يقيمان خطر أنيميا نقص حديد.' },
      { en: 'Blood gas measures oxygen acid-base, not iron stores status.', ar: 'غاز دم يقيس أكسجيناً وحمض قاعدة، لا مخزون حديد.' },
    ],
  },
  'q-L07-012-08': {
    vignette: { en: 'Coffee lover asks safe caffeine limit during her pregnancy.', ar: 'محبة قهوة تسأل حد كافيين آمن أثناء حملها الحالي.' },
    optionRationales: [
      { en: 'Unlimited caffeine is linked adverse outcomes, never considered safe.', ar: 'كافيين غير محدود مرتبط نتائج ضارة، لا يعد آمناً.' },
      { en: 'Complete avoidance is not required for every pregnant woman.', ar: 'تجنب كامل غير مطلوب لكل امرأة حامل في إرشادات.' },
      { en: 'Caffeine can impair iron absorption, not prevent anaemia developing.', ar: 'كافيين قد يضعف امتصاص حديد، لا يمنع تطور أنيميا.' },
      { en: 'Correct — limit caffeine to about that daily amount maximum.', ar: 'صحيح — حدد كافييناً حوالي كمية يومية قصوى تلك تقريباً.' },
    ],
  },
  'q-L07-012-09': {
    vignette: { en: 'Breastfeeding mother is offered wine at a family celebration.', ar: 'أم مرضعة يعرض عليها نبيذ في احتفال عائلي منزلي.' },
    optionRationales: [
      { en: 'Correct — avoid alcohol because it passes into breast milk.', ar: 'صحيح — تجنب كحولاً لأنه يمر إلى حليب أم مرضعة.' },
      { en: 'Alcohol inhibits milk ejection, it does not increase supply.', ar: 'كحول يثبط قذف حليب، لا يزيد إمداد رضاعة طبيعية.' },
      { en: 'Large amounts expose infant sedation and developmental harm risks.', ar: 'كميات كبيرة تعرض رضيعاً تهدئة ومخاطر ضرر تطور نمائي.' },
      { en: 'Infant sleep disruption and sedation make alcohol unsafe strategy.', ar: 'اضطراب نوم رضيع وتهدئته يجعلان كحولاً استراتيجية غير آمنة.' },
    ],
  },
  'q-L07-012-10': {
    vignette: { en: 'Early pregnancy vomiting causes weight loss and ketones present.', ar: 'قيء حمل مبكر يسبب فقدان وزن وكيتونات موجودة ببول.' },
    optionRationales: [
      { en: 'Severity, weight loss and ketonuria exceed normal morning sickness.', ar: 'شدة وفقدان وزن وكيتون بول تتجاوز غثيان صباح طبيعياً.' },
      { en: 'Correct — persistent vomiting with ketones indicates hyperemesis gravidarum needing care.', ar: 'صحيح — قيء مستمر مع كيتونات يشير قيء حمل مفرطاً.' },
      { en: 'Reflux causes heartburn regurgitation, not this dehydrating vomiting pattern.', ar: 'ارتجاع يسبب حرقة وقلساً، لا نمط قيء مجفف هذا.' },
      { en: 'Pre-eclampsia occurs later with hypertension, not early ketotic vomiting.', ar: 'تسمم حمل يحدث لاحقاً بارتفاع ضغط، لا قيء كيتوني مبكر.' },
    ],
  },
  'q-L07-012-11': {
    vignette: { en: 'Antenatal diet teaching is checked by asking patient summary.', ar: 'تعليم حمية حمل يفحص بسؤال مريضة تلخيص ما تعلمت.' },
    optionRationales: [
      { en: 'Eating double portions causes excess gain, not needed nutrition.', ar: 'أكل حصص مضاعفة يسبب زيادة مفرطة، لا تغذية لازمة.' },
      { en: 'High-dose vitamin A is teratogenic and must be avoided.', ar: 'فيتامين أ عالي جرعة مشوه أجنة ويجب تجنبه تماماً.' },
      { en: 'Correct — thorough cooking and avoiding unpasteurised cheese shows understanding.', ar: 'صحيح — طبخ جيد وتجنب جبن غير مبستر يظهر فهماً.' },
      { en: 'Stopping dairy removes calcium protein unless carefully substituted nutritionally.', ar: 'إيقاف ألبان يزيل كالسيوماً وبروتيناً ما لم يعوض بعناية.' },
    ],
  },
  'q-L07-012-12': {
    vignette: { en: 'Vegan breastfeeding mother declines every supplement offered to her.', ar: 'أم مرضعة نباتية صرفة ترفض كل مكمل يعرض عليها.' },
    optionRationales: [
      { en: 'Excess vitamin C is unlikely concern from vegan diet.', ar: 'فرط فيتامين سي قلق غير محتمل من حمية نباتية.' },
      { en: 'High sodium is not characteristic vegan breastfeeding deficiency risk.', ar: 'صوديوم عالٍ ليس خطر نقص مميز رضاعة نباتية صرفة.' },
      { en: 'Iodine overload is opposite concern unless seaweed supplements excessive.', ar: 'فرط يود قلق معاكس ما لم مكملات أعشاب بحر مفرطة.' },
      { en: 'Correct — B12 deficiency threatens mother and infant neurological development.', ar: 'صحيح — نقص ب12 يهدد تطور أم ورضيع عصبياً بشدة.' },
    ],
  },
  // quiz-NV-L07-013 — Infant Feeding: Breastfeeding Support and Formula Feeding
  'q-L07-013-01': {
    vignette: { en: 'Parents ask when spoon foods should join milk feeds.', ar: 'والدان يسألان متى تنضم أطعمة ملعقة لرضعات حليب طفل.' },
    optionRationales: [
      { en: 'One month gut and swallow are far too immature.', ar: 'شهر واحد أمعاء وبلع غير ناضجين جداً لأطعمة تكميلية.' },
      { en: 'Correct — complementary foods start around six months alongside milk.', ar: 'صحيح — أطعمة تكميلية تبدأ حوالي ستة شهور بجانب حليب.' },
      { en: 'Three months is earlier than recommended exclusive milk period.', ar: 'ثلاثة شهور أبكر من فترة حليب حصري موصى بها.' },
      { en: 'Waiting twelve months misses iron and texture learning window.', ar: 'انتظار اثني عشر شهراً يفوت نافذة حديد وتعلم قوام.' },
    ],
  },
  'q-L07-013-02': {
    vignette: { en: 'Grandmother suggests sweetening baby porridge for better taste acceptance.', ar: 'جدة تقترح تحلية عصيدة طفل لقبول مذاق أفضل لديه.' },
    optionRationales: [
      { en: 'Pureed lentils are safe iron-rich complementary food after six months.', ar: 'عدس مهروس طعام تكميلي آمن غني حديد بعد ستة.' },
      { en: 'Mashed banana is soft safe fruit for weaning infants.', ar: 'موز مهروس فاكهة لينة آمنة لفطام رضّع صغار تدريجياً.' },
      { en: 'Correct — honey spores can cause infant botulism before twelve months.', ar: 'صحيح — أبواغ عسل قد تسبب تسمم رضيع قبل اثني عشر.' },
      { en: 'Fortified cereal provides iron commonly recommended at weaning stage.', ar: 'حبوب مدعمة توفر حديداً موصى شائعاً مرحلة فطام رضيع.' },
    ],
  },
  'q-L07-013-03': {
    vignette: { en: 'Newborn cues hunger repeatedly throughout day and night hours.', ar: 'مولود جديد يظهر جوعاً مراراً طوال ساعات نهار وليل.' },
    optionRationales: [
      { en: 'Once daily would starve newborn and collapse milk supply.', ar: 'مرة يومياً تجوع مولوداً وتنهار إمداد حليب أم سريعاً.' },
      { en: 'Twice daily is grossly inadequate for newborn stomach capacity.', ar: 'مرتان يومياً غير كافيتين بشدة لسعة معدة مولود جديد.' },
      { en: 'Twelve-hour gaps risk hypoglycaemia, dehydration and poor weight gain.', ar: 'فجوات اثنتي عشرة ساعة تعرض هبوط سكر وجفافاً وضعف وزن.' },
      { en: 'Correct — frequent on-demand feeding supports intake and milk production.', ar: 'صحيح — رضاعة متكررة عند طلب تدعم تناولاً وإنتاج حليب.' },
    ],
  },
  'q-L07-013-04': {
    vignette: { en: 'Midwife observes a feed to assess attachment and swallowing.', ar: 'قابلة تراقب رضعة لتقييم التصاق وبلع رضيع صغير.' },
    optionRationales: [
      { en: 'Correct — wide mouth flanged lips indicate deep effective latch.', ar: 'صحيح — فم واسع وشفاه مقلوبة تشير التصاقاً عميقاً فعالاً.' },
      { en: 'Dimpling clicking suggests shallow latch and air intake problems.', ar: 'غمازات وطقطقة توحي التصاقاً سطحياً ومشاكل ابتلاع هواء رضيع.' },
      { en: 'Pinched nipple shows compression from shallow incorrect attachment position.', ar: 'حلمة مضغوطة تظهر ضغطاً من وضع التصاق سطحي خاطئ.' },
      { en: 'Tip-only sucking transfers little milk and damages nipple tissue.', ar: 'مص طرف فقط ينقل حليباً قليلاً ويلحق ضرر حلمة.' },
    ],
  },
  'q-L07-013-05': {
    vignette: { en: 'Five-day baby produces few dark wet diapers each day.', ar: 'طفل خمسة أيام ينتج حفاضات مبللة داكنة قليلة يومياً.' },
    optionRationales: [
      { en: 'Reassurance misses dehydration signs needing same-day feeding assessment urgently.', ar: 'طمأنة تفوت علامات جفاف تحتاج تقييم رضاعة عاجل اليوم.' },
      { en: 'Correct — assess feeding weight and escalate inadequate intake signs.', ar: 'صحيح — قيم رضاعة ووزناً وصعد علامات تناول غير كافٍ.' },
      { en: 'Water fills stomach, displaces milk and risks electrolyte dilution.', ar: 'ماء يملأ معدة ويزيح حليباً ويعرض تخفيف أملاح.' },
      { en: 'Waiting week risks severe dehydration in a newborn infant.', ar: 'انتظار أسبوع يعرض جفافاً شديداً في رضيع مولود جديد.' },
    ],
  },
  'q-L07-013-06': {
    vignette: { en: 'Tired parent measures formula scoops beside a crying baby.', ar: 'والد متعب يقيس مغارف حليب بجانب طفل يبكي.' },
    optionRationales: [
      { en: 'Too much water dilutes nutrition, also harmful but less acute.', ar: 'ماء كثير يخفف تغذية، ضار أيضاً لكن أقل حدة.' },
      { en: 'Slight warming is normal practice, not dangerous preparation error.', ar: 'تدفئة خفيفة ممارسة طبيعية، ليست خطأ تحضير خطيراً أبداً.' },
      { en: 'Correct — too little water concentrates formula causing hypernatraemia kidney strain.', ar: 'صحيح — ماء قليل يركز حليباً مسبباً فرط صوديوم وإجهاد كلى.' },
      { en: 'Hand washing prevents contamination and should always happen first.', ar: 'غسل يدين يمنع تلوثاً ويجب حدوثه دائماً أولاً قبل تحضير.' },
    ],
  },
  'q-L07-013-07': {
    vignette: { en: 'Painful red breast segment makes mother consider stopping feeds.', ar: 'جزء ثدي أحمر مؤلم يجعل أماً تفكر إيقاف رضعات.' },
    optionRationales: [
      { en: 'Stopping traps milk, worsening engorgement and mastitis inflammation severity.', ar: 'إيقاف يحبس حليباً، مفاقماً احتقاناً وشدة التهاب ثدي مؤلم.' },
      { en: 'Abrupt weaning intensifies stasis and abscess risk in breast.', ar: 'فطام مفاجئ يكثف ركوداً وخطر خراج في ثدي أم.' },
      { en: 'Heat only without milk removal leaves infected segment undrained.', ar: 'حرارة فقط دون إزالة حليب تترك جزءاً مصاباً دون تصريف.' },
      { en: 'Correct — continue feeding expressing, analgesia and seek medical review.', ar: 'صحيح — واصل رضاعة وعصراً ومسكناً واطلب مراجعة طبية فورية.' },
    ],
  },
  'q-L07-013-08': {
    vignette: { en: 'Six-month baby sits supported and reaches toward family food.', ar: 'طفل ستة شهور يجلس مدعوماً ويمد نحو طعام عائلة.' },
    optionRationales: [
      { en: 'Correct — iron-rich puree or fortified cereal meets falling stores.', ar: 'صحيح — مهروس غني حديد أو حبوب مدعمة تلبي مخزوناً.' },
      { en: 'Salted crackers add sodium and choking crumb texture risks.', ar: 'مقرمشات مالحة تضيف صوديوماً ومخاطر قوام فتات خانق لرضيع.' },
      { en: 'Whole peanuts are serious choking hazard for young children.', ar: 'فول سوداني كامل خطر اختناق خطير لأطفال صغار جداً.' },
      { en: 'Honey before twelve months risks infant botulism spore illness.', ar: 'عسل قبل اثني عشر شهراً يعرض مرض أبواغ تسمم رضيع.' },
    ],
  },
  'q-L07-013-09': {
    vignette: { en: 'Parent prepares bottle while baby waits in caregiver arms.', ar: 'والد يحضر زجاجة بينما طفل ينتظر ذراعي مقدم رعاية.' },
    optionRationales: [
      { en: 'Propped flat bottle risks aspiration, ear infection and overfeeding.', ar: 'زجاجة مسندة مسطحة تعرض شفطاً وعدوى أذن وإفراط رضاعة.' },
      { en: 'Correct — semi-upright held feeding controls flow and protects airway.', ar: 'صحيح — رضاعة شبه منتصبة محمولة تتحكم تدفقاً وتحمي مجرى.' },
      { en: 'Face-down feeding obstructs breathing and swallowing coordination dangerously badly.', ar: 'رضاعة وجه لأسفل تعيق تنفساً وتنسيق بلع بخطورة شديدة.' },
      { en: 'Standing infant cannot feed safely or control bottle flow.', ar: 'رضيع واقف لا يرضع بأمان أو يتحكم تدفق زجاجة.' },
    ],
  },
  'q-L07-013-10': {
    vignette: { en: 'Four-month baby wakes nights and parents hope solids help.', ar: 'طفل أربعة شهور يستيقظ ليلاً ووالدان يأملان أطعمة صلبة.' },
    optionRationales: [
      { en: 'Cereal in bottle risks choking and excess calorie intake.', ar: 'حبوب بزجاجة تعرض اختناقاً وتناول سعرات مفرطة لرضيع صغير.' },
      { en: 'Honey is forbidden before twelve months due botulism risk.', ar: 'عسل محظور قبل اثني عشر شهراً بسبب خطر تسمم.' },
      { en: 'Correct — waking normal; exclusive milk advised until six months.', ar: 'صحيح — استيقاظ طبيعي؛ حليب حصري موصى حتى ستة شهور.' },
      { en: 'Stopping milk removes main nutrition source baby still needs.', ar: 'إيقاف حليب يزيل مصدر تغذية رئيسياً يحتاجه طفل ما زال.' },
    ],
  },
  'q-L07-013-11': {
    vignette: { en: 'Sleepy jaundiced newborn has lost excessive weight by day four.', ar: 'مولود نعسان مصفر فقد وزناً مفرطاً بحلول يوم رابع.' },
    optionRationales: [
      { en: 'Waiting risks dehydration, hyperbilirubinaemia and poor feeding deterioration further.', ar: 'انتظار يعرض جفافاً وفرط بيليروبين وتدهور رضاعة ضعيفة أكثر.' },
      { en: 'Water alone provides no calories and worsens bilirubin clearance.', ar: 'ماء وحده لا يوفر سعرات ويفاقم تصفية بيليروبين جسم.' },
      { en: 'Home phototherapy without assessment misses feeding and bilirubin severity.', ar: 'علاج ضوئي منزل دون تقييم يفوت شدة رضاعة وبيليروبين.' },
      { en: 'Correct — urgent medical review for feeding and bilirubin needed.', ar: 'صحيح — مراجعة طبية عاجلة لرضاعة وبيليروبين مطلوبة فوراً الآن.' },
    ],
  },
  'q-L07-013-12': {
    vignette: { en: 'Formula teaching ends with parent explaining leftover milk handling.', ar: 'تعليم حليب صناعي ينتهي بوالد يشرح تعامل حليب متبقٍ.' },
    optionRationales: [
      { en: 'Correct — discard leftover formula because bacteria multiply in it.', ar: 'صحيح — تخلص حليباً متبقياً لأن بكتيريا تتكاثر فيه سريعاً.' },
      { en: 'Saving leftovers reuses contaminated milk from baby mouth contact.', ar: 'حفظ بقايا يعيد استخدام حليب ملوث من فم طفل.' },
      { en: 'Extra scoops over-concentrate feed and strain infant kidneys dangerously.', ar: 'مغارف إضافية تركز رضعة وتجهد كلى رضيع بخطورة شديدة.' },
      { en: 'Propping bottle risks aspiration and removes caregiver flow control.', ar: 'إسناد زجاجة يعرض شفطاً ويزيل تحكم مقدم رعاية تدفق.' },
    ],
  },
  // quiz-NV-L07-014 — Nutrition in Childhood and Adolescence
  'q-L07-014-01': {
    vignette: { en: 'Toddler snack plate is prepared for a nursery group.', ar: 'طبق وجبة طفل صغير يحضر لمجموعة حضانة أطفال صغار.' },
    optionRationales: [
      { en: 'Mashed potato soft texture is safe for toddler swallowing.', ar: 'قوام بطاطس مهروسة لين آمن لبلع طفل صغير.' },
      { en: 'Yogurt smooth consistency poses minimal choking risk for toddlers.', ar: 'قوام زبادي ناعم يشكل خطر اختناق ضئيلاً لأطفال صغار.' },
      { en: 'Correct — whole grapes can plug toddler airway completely shut.', ar: 'صحيح — عنب كامل قد يسد مجرى هواء طفل كلياً.' },
      { en: 'Soft cooked carrots squash easily and are safer texture.', ar: 'جزر مطهو لين ينضغط بسهولة وقوام أكثر أماناً لطفل.' },
    ],
  },
  'q-L07-014-02': {
    vignette: { en: 'School timetable is reviewed for daily movement opportunities children.', ar: 'جدول مدرسة يراجع لفرص حركة يومية لأطفال مدرسة ابتدائية.' },
    optionRationales: [
      { en: 'Ten minutes falls far below recommended daily activity amount.', ar: 'عشر دقائق تقع أقل بكثير من نشاط يومي موصى.' },
      { en: 'Twenty minutes still misses recommended moderate vigorous activity total.', ar: 'عشرون دقيقة ما زالت تفوت مجموع نشاط معتدل قوي.' },
      { en: 'No activity harms fitness, bone, mood and weight regulation.', ar: 'لا نشاط يضر لياقة وعظاماً ومزاجاً وتنظيم وزن طفل.' },
      { en: 'Correct — at least an hour moderate vigorous activity daily.', ar: 'صحيح — ساعة على الأقل نشاط معتدل قوي يومياً.' },
    ],
  },
  'q-L07-014-03': {
    vignette: { en: 'Child chooses drink after playing outside on warm afternoon.', ar: 'طفل يختار مشروباً بعد لعب خارجاً عصر يوم دافئ.' },
    optionRationales: [
      { en: 'Correct — water hydrates without sugar, acid or caffeine load.', ar: 'صحيح — ماء يرطب دون سكر أو حمض أو كافيين.' },
      { en: 'Soda adds free sugar and dental erosion risk daily.', ar: 'صودا تضيف سكراً حراً وخطر تآكل أسنان يومياً لطفل.' },
      { en: 'Fruit squash usually sweetened and encourages sugary drink preference.', ar: 'عصير فواكه مركز محلى عادة ويشجع تفضيل مشروب سكري.' },
      { en: 'Energy drinks caffeine and sugar are unsuitable for children.', ar: 'مشروبات طاقة كافيين وسكر غير مناسبة لأطفال صغار إطلاقاً.' },
    ],
  },
  'q-L07-014-04': {
    vignette: { en: 'Growth chart plotting shows child high on BMI percentile.', ar: 'رسم منحنى نمو يظهر طفلاً عالياً بمئوي مؤشر كتلة.' },
    optionRationales: [
      { en: 'Median percentile represents typical growth, not obesity classification threshold.', ar: 'مئوي وسيط يمثل نمواً نموذجياً، لا حد تصنيف سمنة.' },
      { en: 'Correct — above ninety-fifth percentile defines childhood obesity usually clinically.', ar: 'صحيح — فوق مئوي خامس وتسعين يعرف سمنة طفولة سريرياً.' },
      { en: 'That percentile is below average, opposite obesity range entirely.', ar: 'ذلك مئوي تحت متوسط، عكس نطاق سمنة كلياً تماماً.' },
      { en: 'That low percentile suggests underweight risk, not obesity classification.', ar: 'ذلك مئوي منخفض يوحي خطر نقص وزن، لا سمنة.' },
    ],
  },
  'q-L07-014-05': {
    vignette: { en: 'Preschooler picks at lunch after eating hearty breakfast earlier.', ar: 'طفل ما قبل مدرسة ينقر غداء بعد إفطار دسم.' },
    optionRationales: [
      { en: 'Forcing finish creates mealtime battles and ignores fullness cues.', ar: 'إجبار إنهاء يخلق معارك وجبات ويتجاهل إشارات شبع طفل.' },
      { en: 'Sweet rewards teach eating for treats, not hunger cues.', ar: 'مكافآت حلوة تعلم أكلاً لحلويات، لا إشارات جوع طبيعية.' },
      { en: 'Correct — appetite varies; offer healthy choices without pressure tactics.', ar: 'صحيح — شهية تتغير؛ قدم خيارات صحية دون أساليب ضغط.' },
      { en: 'Stopping all snacks may remove needed energy between meals.', ar: 'إيقاف كل وجبات خفيفة قد يزيل طاقة لازمة بين.' },
    ],
  },
  'q-L07-014-06': {
    vignette: { en: 'Teenager loses weight, periods stop, fear of gain intense.', ar: 'مراهقة تفقد وزناً، دورات تتوقف، خوف زيادة شديد جداً.' },
    optionRationales: [
      { en: 'Stricter diet reinforces disorder and endangers heart, bone health.', ar: 'حمية أشد تعزز اضطراباً وتعرض قلباً وصحة عظام خطراً.' },
      { en: 'Reassuring normality dismisses classic eating disorder red flag cluster.', ar: 'طمأنة طبيعية ترفض مجموعة علامات اضطراب أكل كلاسيكية خطيرة.' },
      { en: 'Amenorrhoea signals energy deficiency and bone loss risk developing.', ar: 'انقطاع طمث يشير نقص طاقة وخطر فقدان عظام يتطور.' },
      { en: 'Correct — refer multidisciplinary assessment for possible anorexia nervosa promptly.', ar: 'صحيح — أحل تقييماً متعدد تخصصات لفقدان شهية عصبي محتمل.' },
    ],
  },
  'q-L07-014-07': {
    vignette: { en: 'Family seeks help supporting child with overweight without stigma.', ar: 'عائلة تطلب مساعدة دعم طفل زيادة وزن دون وصمة.' },
    optionRationales: [
      { en: 'Correct — family-based meal activity changes work without isolating child.', ar: 'صحيح — تغييرات عائلية وجبات ونشاط تنجح دون عزل طفل.' },
      { en: 'Singling child strict restriction breeds shame and secret eating.', ar: 'تقييد صارم منفرد طفل يولد خجلاً وأكلاً سرياً خفياً.' },
      { en: 'Public weighing humiliates child and damages trust school health.', ar: 'وزن علني يهين طفلاً ويلحق ثقة صحة مدرسة ضرراً.' },
      { en: 'Skipping breakfast often increases later snacking and poor concentration.', ar: 'تخطي إفطار يزيد وجبات خفيفة لاحقة وضعف تركيز غالباً.' },
    ],
  },
  'q-L07-014-08': {
    vignette: { en: 'Adolescent girl feels tired during rapid growth and periods.', ar: 'فتاة مراهقة تشعر تعباً أثناء نمو سريع ودورات شهرية.' },
    optionRationales: [
      { en: 'Excess calcium is not main driver adolescent iron deficiency.', ar: 'فرط كالسيوم ليس محركاً رئيسياً نقص حديد مراهقات صغيرات.' },
      { en: 'Correct — menstrual losses plus growth increase iron requirements substantially.', ar: 'صحيح — خسائر طمث مع نمو تزيد احتياجات حديد كثيراً.' },
      { en: 'High protein intake usually supplies iron, not depletes it.', ar: 'تناول بروتين عالٍ يوفر حديداً عادة، لا ينضبه جسم.' },
      { en: 'Low fluid causes dehydration symptoms, not iron store depletion.', ar: 'سائل منخفض يسبب أعراض جفاف، لا نضوب مخزون حديد.' },
    ],
  },
  'q-L07-014-09': {
    vignette: { en: 'Toddler demands juice refills throughout the day at home.', ar: 'طفل صغير يطلب إعادة عصير طوال يوم في منزل.' },
    optionRationales: [
      { en: 'Juice lacks milk protein calcium and should not replace.', ar: 'عصير يفتقر بروتين حليب وكالسيومه ولا يجب استبداله به.' },
      { en: 'Unlimited juice loads free sugar and displaces nutritious foods.', ar: 'عصير غير محدود يحمل سكراً حراً ويزيح أطعمة مغذية.' },
      { en: 'Correct — limit juice due sugar, teeth and displacement risks.', ar: 'صحيح — حدد عصيراً بسبب مخاطر سكر وأسنان وإزاحة غذاء.' },
      { en: 'Juice calories contribute weight gain, not prevent obesity development.', ar: 'سعرات عصير تساهم زيادة وزن، لا تمنع تطور سمنة.' },
    ],
  },
  'q-L07-014-10': {
    vignette: { en: 'Teased schoolchild high percentile needs sensitive family-centred plan.', ar: 'طفل مدرسة يسخر منه مئوي عالٍ يحتاج خطة عائلية.' },
    optionRationales: [
      { en: 'Desk diet chart publicly shames child before classmates daily.', ar: 'مخطط حمية مكتب يخجل طفلاً علناً أمام زملاء يومياً.' },
      { en: 'Public daily weighing intensifies bullying and body image harm.', ar: 'وزن يومي علني يكثف تنمراً وضرر صورة جسم طفل.' },
      { en: 'Ignoring bullying and health risk abandons child needing support.', ar: 'تجاهل تنمر وخطر صحي يتخلى طفلاً يحتاج دعماً حقيقياً.' },
      { en: 'Correct — family goals, address bullying, refer complications if present.', ar: 'صحيح — أهداف عائلية وعالج تنمراً وأحل مضاعفات إن وجدت.' },
    ],
  },
  'q-L07-014-11': {
    vignette: { en: 'Young athlete trains daily, eats little, fractures keep recurring.', ar: 'رياضي شاب يتدرب يومياً، يأكل قليلاً، كسور تتكرر باستمرار.' },
    optionRationales: [
      { en: 'Correct — low energy availability impairs bone health and recovery.', ar: 'صحيح — توفر طاقة منخفض يضعف صحة عظام وتعافي رياضي.' },
      { en: 'Excess calcium does not explain stress fractures with underfueling.', ar: 'فرط كالسيوم لا يفسر كسور إجهاد مع نقص وقود.' },
      { en: 'Too much protein is not pattern described in vignette.', ar: 'بروتين كثير ليس نمطاً موصوفاً في قصة حالة رياضي.' },
      { en: 'Vitamin C overdose unrelated to recurrent stress fracture picture.', ar: 'جرعة فيتامين سي زائدة لا علاقة بصورة كسر متكرر.' },
    ],
  },
  'q-L07-014-12': {
    vignette: { en: 'Toddler fills up on milk and refuses family meals.', ar: 'طفل صغير يشبع حليباً ويرفض وجبات عائلة مقدمة له.' },
    optionRationales: [
      { en: 'Milk excess does not cause vitamin C overload toxicity.', ar: 'فرط حليب لا يسبب سمية فرط فيتامين سي جسم.' },
      { en: 'Correct — excess milk displaces iron foods and impairs absorption.', ar: 'صحيح — حليب مفرط يزيح أطعمة حديد ويضعف امتصاصه غذائياً.' },
      { en: 'Vitamin A excess is not main likely problem described.', ar: 'فرط فيتامين أ ليس مشكلة رئيسية محتملة موصوفة هنا.' },
      { en: 'Milk volume described does not typically cause hyperkalaemia toddler.', ar: 'حجم حليب موصوف لا يسبب فرط بوتاسيوم طفل عادة.' },
    ],
  },
};
