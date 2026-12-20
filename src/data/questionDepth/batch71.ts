/**
 * Handwritten question depth, batch 71 — quiz-NV-L07-040 (Stoma Care Basics: Colostomy and Ileostomy Care),
 * quiz-NV-L07-041 (Clinical Integration and Case Synthesis in Nutrition, Hydration and Elimination),
 * quiz-NV-L07-042 (Nutrition and Elimination Review, Exam Preparation and Safety Synthesis),
 * quiz-NV-L08-004 (Heart Failure: Pathophysiology and Assessment),
 * quiz-NV-L08-008 (ECG Basics: Rhythm Interpretation for Nurses),
 * quiz-NV-L08-009 (Valvular Heart Disease and Valve Replacement Care).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH71_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L07-040 — Stoma Care Basics: Colostomy and Ileostomy Care
  'q-L07-040-01': {
    vignette: { en: 'Mrs Hale lifts her pouch so the nurse can inspect her new stoma closely.', ar: 'ترفع السيدة هيل كيسها ليفحص الممرض فغرتها الجديدة عن قرب.' },
    optionRationales: [
      { en: 'Correct — pink-red, moist mucosa shows capillary blood reaching the bowel wall.', ar: 'صحيح — مخاطية وردية حمراء رطبة تدل على وصول دم الشعيرات لجدار الأمعاء.' },
      { en: 'Black tissue suggests dead bowel, never a healthy stoma appearance.', ar: 'نسيج أسود يوحي بأمعاء ميتة، وليس مظهر فغرة سليمة أبداً.' },
      { en: 'Pale dry mucosa hints poor perfusion and needs prompt review.', ar: 'مخاطية شاحبة جافة توحي بضعف تروية وتحتاج مراجعة سريعة.' },
      { en: 'Purple discolouration signals congested, oxygen-starved tissue needing escalation.', ar: 'تلون بنفسجي يشير لنسيج محتقن محروم من الأكسجين يحتاج تصعيداً.' },
    ],
  },
  'q-L07-040-02': {
    vignette: { en: 'Mr Osei asks why his output stays watery while his neighbour\'s is formed.', ar: 'يسأل السيد أوسي لماذا يبقى ناتجه مائياً بينما ناتج جاره متماسك.' },
    optionRationales: [
      { en: 'Sigmoid output is usually formed because colon absorbed most water.', ar: 'ناتج القولون السيني متماسك عادة لأن القولون امتص معظم الماء.' },
      { en: 'Correct — ileostomy effluent bypasses colonic water absorption, so it remains liquid.', ar: 'صحيح — ناتج فغرة اللفائفي يتجاوز امتصاص القولون للماء فيبقى سائلاً.' },
      { en: 'Descending colostomy stool is semi-formed after partial water absorption.', ar: 'براز فغرة القولون النازل شبه متماسك بعد امتصاص جزئي للماء.' },
      { en: 'A urostomy drains urine, so it does not explain liquid stool.', ar: 'فغرة البول تصرف بولاً، فلا تفسر برازاً سائلاً.' },
    ],
  },
  'q-L07-040-03': {
    vignette: { en: 'During a busy shift, a pouch hangs heavy against Mrs Lane\'s abdomen.', ar: 'خلال وردية مزدحمة، يتدلى كيس ثقيل على بطن السيدة لين.' },
    optionRationales: [
      { en: 'Waiting until completely full invites leakage and skin injury.', ar: 'الانتظار حتى الامتلاء الكامل يدعو للتسرب وإصابة الجلد.' },
      { en: 'Once-daily emptying ignores how quickly output can accumulate.', ar: 'التفريغ مرة يومياً يتجاهل سرعة تراكم الناتج المحتملة.' },
      { en: 'Correct — emptying at one-third to one-half full protects the seal from weight.', ar: 'صحيح — التفريغ عند امتلاء الثلث إلى النصف يحمي الختم من الوزن.' },
      { en: 'Weekly emptying would guarantee overflow, odour and appliance failure.', ar: 'التفريغ أسبوعياً يضمن فيضاً ورائحة وفشل الجهاز.' },
    ],
  },
  'q-L07-040-04': {
    vignette: { en: 'At midnight review, Mr Bell\'s stoma looks dusky purple-black.', ar: 'في مراجعة منتصف الليل، تبدو فغرة السيد بيل بنفسجية سوداء داكنة.' },
    optionRationales: [
      { en: 'Normal healing stomas stay pink, not purple or black.', ar: 'الفغرات الملتئمة طبيعياً تبقى وردية، لا بنفسجية أو سوداء.' },
      { en: 'Infection alone does not explain this dusky ischaemic colour.', ar: 'عدوى وحدها لا تفسر هذا اللون الداكن الإقفاري.' },
      { en: 'Dehydration dries mucosa but rarely turns it black.', ar: 'الجفاف يجفف المخاطية لكنه نادراً ما يحولها لأسود.' },
      { en: 'Correct — ischaemia starves tissue of oxygen, darkening it and demanding surgical review.', ar: 'صحيح — نقص التروية يحرم النسيج الأكسجين فيظلمه ويتطلب مراجعة جراحية.' },
    ],
  },
  'q-L07-040-05': {
    vignette: { en: 'Mrs Iqbal watches the nurse measure before cutting her new flange.', ar: 'تشاهد السيدة إقبال الممرض يقيس قبل قص قاعدتها الجديدة.' },
    optionRationales: [
      { en: 'Correct — a slightly larger opening clears the stoma without exposing much skin.', ar: 'صحيح — فتحة أكبر قليلاً تتجاوز الفغرة دون كشف جلد كثير.' },
      { en: 'A smaller opening can constrict, traumatise and obstruct the stoma.', ar: 'فتحة أصغر قد تضغط الفغرة وتصيبها وتسدها.' },
      { en: 'Much larger openings leave peristomal skin bathed in effluent.', ar: 'فتحات أكبر بكثير تترك جلد حول الفغرة مغموراً بالناتج.' },
      { en: 'Cutting without measuring almost guarantees a poor, leaking fit.', ar: 'القص دون قياس يضمن تقريباً مقاساً سيئاً مسرباً.' },
    ],
  },
  'q-L07-040-06': {
    vignette: { en: 'Four patients discuss fluids; one keeps refilling his water jug hourly.', ar: 'يناقش أربعة مرضى السوائل؛ أحدهم يعيد ملء إبريق مائه كل ساعة.' },
    optionRationales: [
      { en: 'Sigmoid colostomy losses are modest because stool is formed.', ar: 'خسائر فغرة القولون السيني متواضعة لأن البراز متماسك.' },
      { en: 'Correct — a new ileostomy loses abundant fluid and sodium before adaptation.', ar: 'صحيح — فغرة لفائفي جديدة تفقد سوائل وصوديوماً وفيرين قبل التكيف.' },
      { en: 'A healed colostomy usually has predictable, lower-volume output.', ar: 'فغرة قولون ملتئمة ناتجها متوقع وأقل حجماً عادة.' },
      { en: 'An intact bowel reabsorbs water along its whole length.', ar: 'أمعاء سليمة تعيد امتصاص الماء على طولها كله.' },
    ],
  },
  'q-L07-040-07': {
    vignette: { en: 'Mrs Ford winces as effluent stings the reddened skin around her stoma.', ar: 'تجفل السيدة فورد بينما يلدغ الناتج الجلد المحمر حول فغرتها.' },
    optionRationales: [
      { en: 'A tighter flange can worsen pressure and still leak underneath.', ar: 'قاعدة أضيق قد تفاقم الضغط وتسرب تحتها رغم ذلك.' },
      { en: 'Oil undermines adhesion and traps irritant effluent against skin.', ar: 'زيت يقوض الالتصاق ويحبس ناتجاً مهيجاً على الجلد.' },
      { en: 'Correct — checking fit and involving the stoma nurse tackles the leakage source.', ar: 'صحيح — فحص المقاس وإشراك ممرضة الفغرة يعالجان مصدر التسرب.' },
      { en: 'Daily changes without checking repeat the same harmful fit.', ar: 'تغيير يومي دون فحص يكرر المقاس الضار نفسه.' },
    ],
  },
  'q-L07-040-08': {
    vignette: { en: 'After eating sweetcorn, Mr Doyle vomits and his ileostomy stops working.', ar: 'بعد أكل ذرة حلوة، يتقيأ السيد دويل وتتوقف فغرة اللفائفي عن العمل.' },
    optionRationales: [
      { en: 'Cramps, vomiting and absent output are never normal ileostomy function.', ar: 'مغص وقيء وغياب ناتج ليست وظيفة طبيعية لفغرة اللفائفي أبداً.' },
      { en: 'Constipation language fits colon, not this obstructed small-bowel picture.', ar: 'لغة إمساك تناسب القولون، لا صورة انسداد الأمعاء الدقيقة هذه.' },
      { en: 'Allergy would not halt output with obstructive cramping pain.', ar: 'حساسية لن توقف الناتج مع ألم مغصي انسدادي.' },
      { en: 'Correct — fibrous food can bolus and block the narrow ileostomy lumen.', ar: 'صحيح — طعام ليفي قد يتكتل ويسد تجويف فغرة اللفائفي الضيق.' },
    ],
  },
  'q-L07-040-09': {
    vignette: { en: 'Mr Grant avoids mirrors since surgery and refuses to look at his pouch.', ar: 'يتجنب السيد غرانت المرايا منذ الجراحة ويرفض النظر لكيسه.' },
    optionRationales: [
      { en: 'Correct — early involvement, privacy and peer support rebuild control and confidence.', ar: 'صحيح — إشراك مبكر وخصوصية ودعم أقران يعيد بناء تحكم وثقة.' },
      { en: 'Avoiding discussion leaves fears unspoken and adjustment stalled.', ar: 'تجنب نقاش يترك مخاوف صامتة وتكيفاً متعثراً.' },
      { en: 'Doing everything for him deepens dependence and helplessness.', ar: 'فعل كل شيء عنه يعمق اعتماداً وعجزاً.' },
      { en: 'Delaying teaching until discharge overwhelms him at home alone.', ar: 'تأجيل تعليم حتى خروج يربكه وحيداً في المنزل.' },
    ],
  },
  'q-L07-040-10': {
    vignette: { en: 'On day one, Mrs Cole\'s colostomy is bright red, moist and swollen.', ar: 'في اليوم الأول، فغرة قولون السيدة كول حمراء زاهية ورطبة ومتورمة.' },
    optionRationales: [
      { en: 'Emergency surgery is for dusky ischaemia, not expected postoperative swelling.', ar: 'جراحة طارئة لنقص تروية داكن، لا لتورم متوقع بعد عملية.' },
      { en: 'Correct — early oedema with healthy colour is expected; document and monitor.', ar: 'صحيح — وذمة مبكرة بلون سليم متوقعة؛ وثق وراقب.' },
      { en: 'Removing the appliance exposes skin and loses output measurement.', ar: 'إزالة الجهاز تكشف جلداً وتفقد قياس ناتج.' },
      { en: 'Pressure could injure swollen mucosa and impair its perfusion.', ar: 'ضغط قد يصيب مخاطية متورمة ويضعف ترويتها.' },
    ],
  },
  'q-L07-040-11': {
    vignette: { en: 'Mr Webb\'s retracted stoma sits in a dip and every pouch leaks.', ar: 'فغرة السيد ويب المنكمشة في تجويف وكل كيس يسرب.' },
    optionRationales: [
      { en: 'Tape patches edges لوقت قصير but cannot seal a retracted stoma.', ar: 'شريط يرقع حواف briefly لكنه لا يختم فغرة منكمشة.' },
      { en: 'A very large opening exposes more skin to corrosive effluent.', ar: 'فتحة كبيرة جداً تكشف جلداً أكثر لناتج أكال.' },
      { en: 'Correct — stoma-nurse review can select convexity to press skin and improve seal.', ar: 'صحيح — مراجعة ممرضة فغرة تختار تحدباً يضغط جلداً ويحسن ختماً.' },
      { en: 'Stopping pouching guarantees skin breakdown and loss of dignity.', ar: 'إيقاف أكياس يضمن تدهور جلد وفقد كرامة.' },
    ],
  },
  'q-L07-040-12': {
    vignette: { en: 'Mrs Shah feels dizzy and thirsty with very high ileostomy output today.', ar: 'تشعر السيدة شاه بدوار وعطش مع ناتج فغرة لفائفي مرتفع جداً اليوم.' },
    optionRationales: [
      { en: 'Restricting fluids would deepen dehydration from these large losses.', ar: 'تقييد سوائل يعمق جفافاً من هذه الخسائر الكبيرة.' },
      { en: 'Laxatives would increase losses and worsen electrolyte depletion further.', ar: 'ملينات تزيد خسائر وتفاقم استنزاف إلكتروليتات أكثر.' },
      { en: 'Reassurance alone misses hypovolaemia developing behind her symptoms.', ar: 'طمأنة وحدها تفوت نقص حجم يتطور خلف أعراضها.' },
      { en: 'Correct — assess hydration and report high output for fluid and electrolyte action.', ar: 'صحيح — قيم ترطيباً وأبلغ عن ناتج مرتفع لإجراء سوائل وإلكتروليتات.' },
    ],
  },
  // quiz-NV-L07-041 — Clinical Integration and Case Synthesis in Nutrition, Hydration and Elimination
  'q-L07-041-01': {
    vignette: { en: 'Mr Price\'s chart shows scanty dark urine; he keeps asking for water.', ar: 'يظهر مخطط السيد برايس بولاً داكناً قليلاً؛ يواصل طلب ماء.' },
    optionRationales: [
      { en: 'High urine output argues against a significant fluid deficit.', ar: 'ناتج بول مرتفع يعارض عجز سوائل مهماً.' },
      { en: 'Correct — oliguria, thirst and dry mucosa together signal circulating volume loss.', ar: 'صحيح — قلة بول وعطش ومخاطية جافة معاً تشير لفقد حجم دوراني.' },
      { en: 'Weight gain suggests fluid retention rather than dehydration here.', ar: 'زيادة وزن توحي باحتباس سوائل لا جفاف هنا.' },
      { en: 'A moist mouth is reassuring, not a dehydration pattern.', ar: 'فم رطب مطمئن، لا نمط جفاف.' },
    ],
  },
  'q-L07-041-02': {
    vignette: { en: 'Before phoning the doctor, Nurse Ana rehearses a structured handover aloud.', ar: 'قبل اتصال بطبيب، تتدرب الممرضة آنا على تسليم منظم بصوت عالٍ.' },
    optionRationales: [
      { en: 'BMI screening uses height and weight, not SBAR communication.', ar: 'فحص مؤشر كتلة يستخدم طولاً ووزناً، لا تواصل SBAR.' },
      { en: 'Fluid calculation belongs on balance charts, not handover structure.', ar: 'حساب سوائل مكانه مخططات توازن، لا هيكل تسليم.' },
      { en: 'Correct — SBAR organises situation, background, assessment and recommendation clearly.', ar: 'صحيح — SBAR ينظم موقفاً وخلفية وتقييماً وتوصية بوضوح.' },
      { en: 'Pain assessment uses scales and descriptors, not SBAR headings.', ar: 'تقييم ألم يستخدم مقاييس ووصفاً، لا عناوين SBAR.' },
    ],
  },
  'q-L07-041-03': {
    vignette: { en: 'Mrs Reed, recovering on codeine, has not opened her bowels for days.', ar: 'السيدة ريد، تتعافى على كوديين، لم تفتح أمعاءها منذ أيام.' },
    optionRationales: [
      { en: 'Furosemide mainly increases urine; constipation is not its hallmark.', ar: 'فوروسيميد يزيد بولاً أساساً؛ إمساك ليس علامته المميزة.' },
      { en: 'Lactulose is prescribed precisely to soften stool and relieve constipation.', ar: 'لاكتولوز يوصف تحديداً لتليين براز وتخفيف إمساك.' },
      { en: 'Senna stimulates bowel movement rather than causing constipation.', ar: 'سينا يحفز حركة أمعاء بدلاً من سبب إمساك.' },
      { en: 'Correct — codeine slows gut motility and dries stool, commonly constipating inpatients.', ar: 'صحيح — كوديين يبطئ حركة أمعاء ويجفف برازاً، فيسبب إمساك مرضى غالباً.' },
    ],
  },
  'q-L07-041-04': {
    vignette: { en: 'Mr Hale coughs on sips of tea after his stroke yesterday.', ar: 'يسعل السيد هيل على رشفات شاي بعد سكتته أمس.' },
    optionRationales: [
      { en: 'Correct — speech and language therapists assess swallow safety and texture needs.', ar: 'صحيح — معالجو نطق ولغة يقيمون سلامة بلع واحتياجات قوام.' },
      { en: 'Physiotherapy helps mobility and chest clearance, not swallow assessment.', ar: 'علاج طبيعي يساعد حركة وتصفية صدر، لا تقييم بلع.' },
      { en: 'Pharmacists advise medicines, but do not lead swallow assessment.', ar: 'صيادلة ينصحون أدوية، لكن لا يقودون تقييم بلع.' },
      { en: 'Porters move patients safely; swallowing expertise lies elsewhere.', ar: 'حمالون ينقلون مرضى بأمان؛ خبرة بلع في مكان آخر.' },
    ],
  },
  'q-L07-041-05': {
    vignette: { en: 'Mrs Dunn is hypotensive, tachycardic and barely passing urine with diarrhoea.', ar: 'السيدة دان منخفضة ضغط وسريعة نبض وبالكاد تمرر بولاً مع إسهال.' },
    optionRationales: [
      { en: 'A snack cannot restore perfusion in hypovolaemic shock physiology.', ar: 'وجبة خفيفة لا تعيد تروية في فيزيولوجيا صدمة نقص حجم.' },
      { en: 'Correct — escalate and resuscitate fluids to restore circulating volume and perfusion.', ar: 'صحيح — صعد وأنعش سوائل لاستعادة حجم دوراني وتروية.' },
      { en: 'Loperamide may mask losses while organs remain underperfused.', ar: 'لوبيراميد قد يخفي خسائر بينما أعضاء ناقصة تروية.' },
      { en: 'Daily weighing tracks trends later; it is not resuscitation.', ar: 'وزن يومي يتتبع اتجاهات لاحقاً؛ ليس إنعاشاً.' },
    ],
  },
  'q-L07-041-06': {
    vignette: { en: 'Mr Fox vomits through the night while taking metformin and an ACE inhibitor.', ar: 'يتقيأ السيد فوكس طوال ليل بينما يأخذ ميتفورمين ومثبط ACE.' },
    optionRationales: [
      { en: 'Doubling doses during dehydration magnifies kidney and acidosis risks.', ar: 'مضاعفة جرعات أثناء جفاف تضخم مخاطر كلى وحماض.' },
      { en: 'Continuing unchanged ignores acute kidney injury risk from volume loss.', ar: 'استمرار دون تغيير يتجاهل خطر إصابة كلى حادة من فقد حجم.' },
      { en: 'Correct — request medication review; these drugs may need temporary withholding.', ar: 'صحيح — اطلب مراجعة أدوية؛ قد تحتاج إيقافاً مؤقتاً.' },
      { en: 'Stopping fluids worsens the dehydration driving his drug risks.', ar: 'إيقاف سوائل يفاقم جفافاً يقود مخاطر أدويته.' },
    ],
  },
  'q-L07-041-07': {
    vignette: { en: 'Night staff compare charts to catch Mrs Gray deteriorating before dawn.', ar: 'يقارن طاقم ليل مخططات لاكتشاف تدهور السيدة غراي قبل فجر.' },
    optionRationales: [
      { en: 'A diet sheet alone cannot reveal circulation or hydration trends.', ar: 'ورقة حمية وحدها لا تكشف اتجاهات دورة أو ترطيب.' },
      { en: 'Visitor logs record people, not physiological deterioration signals.', ar: 'سجلات زوار تسجل أشخاصاً، لا إشارات تدهور فيزيولوجي.' },
      { en: 'Bed plans show location, never early warning physiology.', ar: 'خطط أسرة تظهر موقعاً، لا فيزيولوجيا إنذار مبكر أبداً.' },
      { en: 'Correct — early warning scores plus fluid balance expose vital and volume trends.', ar: 'صحيح — درجات إنذار مبكر مع توازن سوائل تكشف اتجاهات حيوية وحجم.' },
    ],
  },
  'q-L07-041-08': {
    vignette: { en: 'Dehydrated Mr Cole asks for an NSAID for his aching back.', ar: 'يطلب السيد كول المجفف مضاد التهاب غير ستيرويدي لظهره المؤلم.' },
    optionRationales: [
      { en: 'Correct — NSAIDs blunt prostaglandins protecting renal perfusion during volume depletion.', ar: 'صحيح — مضادات التهاب تضعف بروستاغلاندينات تحمي تروية كلى أثناء نقص حجم.' },
      { en: 'Potassium changes can occur, but renal hypoperfusion is central danger.', ar: 'تغيرات بوتاسيوم قد تحدث، لكن نقص تروية كلى خطر مركزي.' },
      { en: 'Constipation is not the principal NSAID risk in dehydration.', ar: 'إمساك ليس خطر مضاد التهاب رئيسي في جفاف.' },
      { en: 'NSAIDs do not characteristically lower blood glucose levels.', ar: 'مضادات التهاب لا تخفض سكر دم بشكل مميز.' },
    ],
  },
  'q-L07-041-09': {
    vignette: { en: 'Mrs Hart packs to leave after gastroenteritis, still feeling washed out.', ar: 'تحزم السيدة هارت للمغادرة بعد التهاب معدة وأمعاء، ما تزال منهكة.' },
    optionRationales: [
      { en: 'Fasting a week delays recovery and risks further dehydration.', ar: 'صيام أسبوع يؤخر تعافياً ويخاطر بجفاف إضافي.' },
      { en: 'Correct — hand hygiene, steady fluids and warning signs prevent spread and relapse.', ar: 'صحيح — نظافة يدين وسوائل ثابتة وعلامات تحذير تمنع انتشاراً وانتكاساً.' },
      { en: 'Avoiding fluids directly invites recurrent hypovolaemia at home.', ar: 'تجنب سوائل يدعو مباشرة لنقص حجم متكرر في منزل.' },
      { en: 'Sharing towels spreads enteric pathogens around the household.', ar: 'مشاركة مناشف تنشر ممرضات معوية حول منزل.' },
    ],
  },
  'q-L07-041-10': {
    vignette: { en: 'An older woman on furosemide develops diarrhoea, cramps and weakness.', ar: 'امرأة أكبر على فوروسيميد تصاب بإسهال ومغص وضعف.' },
    optionRationales: [
      { en: 'High sodium alone does not explain cramps from diuretic plus stool losses.', ar: 'صوديوم مرتفع وحده لا يفسر مغصاً من مدر وخسائر براز.' },
      { en: 'High calcium causes different features, not this loss pattern.', ar: 'كالسيوم مرتفع يسبب ملامح مختلفة، لا نمط فقد هذا.' },
      { en: 'Correct — urinary and stool potassium losses combine to cause hypokalaemia.', ar: 'صحيح — خسائر بوتاسيوم بول وبراز تجتمع لتسبب نقص بوتاسيوم.' },
      { en: 'High magnesium is unlikely when gut and diuretic losses dominate.', ar: 'مغنيسيوم مرتفع غير محتمل عندما تهيمن خسائر أمعاء ومدر.' },
    ],
  },
  'q-L07-041-11': {
    vignette: { en: 'Mr Nash has a pressure ulcer, poor intake and ongoing diarrhoea.', ar: 'لدى السيد ناش قرحة ضغط وتناول ضعيف وإسهال مستمر.' },
    optionRationales: [
      { en: 'Bed rest alone worsens pressure damage and muscle loss.', ar: 'راحة سرير وحدها تفاقم ضرر ضغط وفقد عضلات.' },
      { en: 'Fasting starves wound healing of protein and energy.', ar: 'صيام يحرم التئام جرح بروتيناً وطاقة.' },
      { en: 'Dressing alone ignores nutrition and continuing nutrient losses.', ar: 'ضماد وحده يتجاهل تغذية وخسائر مغذيات مستمرة.' },
      { en: 'Correct — dietitian review, skin protection and treating diarrhoea address interacting causes.', ar: 'صحيح — مراجعة أخصائي تغذية وحماية جلد وعلاج إسهال تعالج أسباباً متفاعلة.' },
    ],
  },
  'q-L07-041-12': {
    vignette: { en: 'Nurse Priya hands over a dehydrated patient to the night team.', ar: 'تسلم الممرضة بريا مريضاً مجففاً لفريق ليل.' },
    optionRationales: [
      { en: 'Correct — intake, output, trends and a clear request make handover actionable.', ar: 'صحيح — تناول وناتج واتجاهات وطلب واضح تجعل تسليماً قابلاً لتنفيذ.' },
      { en: 'Diagnosis alone omits trajectory, balance and what is needed.', ar: 'تشخيص وحده يحذف مساراً وتوازناً وما يلزم.' },
      { en: 'A home address adds nothing to clinical decision-making tonight.', ar: 'عنوان منزل لا يضيف شيئاً لقرار سريري الليلة.' },
      { en: 'Admission vitals are stale beside current trends and response.', ar: 'حيويات دخول قديمة بجانب اتجاهات حالية واستجابة.' },
    ],
  },
  // quiz-NV-L07-042 — Nutrition and Elimination Review, Exam Preparation and Safety Synthesis
  'q-L07-042-01': {
    vignette: { en: 'Mrs Lane has lost weight and eaten poorly since her infection.', ar: 'فقدت السيدة لين وزناً وأكلت قليلاً منذ عدوتها.' },
    optionRationales: [
      { en: 'Braden predicts pressure damage risk, not malnutrition screening.', ar: 'برادن يتنبأ بخطر ضرر ضغط، لا فحص سوء تغذية.' },
      { en: 'Glasgow scores consciousness after brain injury or illness.', ar: 'غلاسكو يقيم وعياً بعد إصابة دماغ أو مرض.' },
      { en: 'Correct — MUST combines body mass, weight loss and acute disease effect.', ar: 'صحيح — MUST يجمع كتلة جسم وفقد وزن وأثر مرض حاد.' },
      { en: 'Waterlow concerns pressure ulcers, not falls or nutrition screening.', ar: 'واترلو يخص قرح ضغط، لا سقوط أو فحص تغذية.' },
    ],
  },
  'q-L07-042-02': {
    vignette: { en: 'After cleaning a patient with C. difficile, Nurse Tom reaches for gel.', ar: 'بعد تنظيف مريض بكلوستريديوم ديفيسيل، يمد الممرض توم يده لجل.' },
    optionRationales: [
      { en: 'Alcohol gel cannot kill resilient C. difficile spores reliably.', ar: 'جل كحول لا يقتل أبواغ كلوستريديوم ديفيسيل الصامدة بموثوقية.' },
      { en: 'Water alone without soap leaves spores clinging to hands.', ar: 'ماء وحده دون صابون يترك أبواغاً ملتصقة بيدين.' },
      { en: 'Wipes alone may spread spores rather than remove them thoroughly.', ar: 'مناديل وحدها قد تنشر أبواغاً بدل إزالتها جيداً.' },
      { en: 'Correct — soap and water mechanically wash spores from the hands.', ar: 'صحيح — صابون وماء يغسلان أبواغاً ميكانيكياً من يدين.' },
    ],
  },
  'q-L07-042-03': {
    vignette: { en: 'Mr Reid passes black, tarry, offensive stool on the ward.', ar: 'يمرر السيد ريد برازاً أسود قطرانياً كريهاً في جناح.' },
    optionRationales: [
      { en: 'Correct — melaena is digested blood from an upper gastrointestinal source.', ar: 'صحيح — ميلينا دم مهضوم من مصدر هضمي علوي.' },
      { en: 'Steatorrhoea is pale, fatty, bulky stool from malabsorption.', ar: 'إسهال دهني براز شاحب دهني ضخم من سوء امتصاص.' },
      { en: 'Haematuria means blood in urine, not black stool.', ar: 'بيلة دموية تعني دماً في بول، لا برازاً أسود.' },
      { en: 'Dysuria is painful urination, unrelated to tarry stool.', ar: 'عسر بول تبول مؤلم، لا علاقة له ببراز قطراني.' },
    ],
  },
  'q-L07-042-04': {
    vignette: { en: 'A priority question presents four patients needing attention at once.', ar: 'سؤال أولوية يعرض أربعة مرضى يحتاجون انتباهاً دفعة واحدة.' },
    optionRationales: [
      { en: 'Longest options are not safer; length is a test-taking trap.', ar: 'خيارات أطول ليست أكثر أماناً؛ طول فخ اختبار.' },
      { en: 'Correct — ABC instability identifies who may die first without intervention.', ar: 'صحيح — عدم استقرار ABC يحدد من قد يموت أولاً دون تدخل.' },
      { en: 'First-listed options carry no clinical priority by position alone.', ar: 'خيارات أولى لا تحمل أولوية سريرية بموقعها وحده.' },
      { en: 'Familiar drugs can still be wrong for unstable physiology.', ar: 'أدوية مألوفة قد تكون خاطئة لفيزيولوجيا غير مستقرة.' },
    ],
  },
  'q-L07-042-05': {
    vignette: { en: 'During tube feeding, Mrs Fox coughs, breathes fast and spikes fever.', ar: 'أثناء تغذية أنبوبية، تسعل السيدة فوكس وتتنفس بسرعة وترتفع حرارتها.' },
    optionRationales: [
      { en: 'Mild hunger suggests tolerance, not an emergency after feeding.', ar: 'جوع خفيف يوحي بتحمل، لا طارئ بعد تغذية.' },
      { en: 'Normal bowel sounds are reassuring and need no immediate action.', ar: 'أصوات أمعاء طبيعية مطمئنة ولا تحتاج إجراء فورياً.' },
      { en: 'Correct — cough, breathlessness and fever suggest aspiration; stop feed and escalate.', ar: 'صحيح — سعال وضيق نفس وحمى توحي بشفط؛ أوقف تغذية وصعد.' },
      { en: 'Mild thirst alone does not signal feed entering lungs.', ar: 'عطش خفيف وحده لا يشير لدخول تغذية رئتين.' },
    ],
  },
  'q-L07-042-06': {
    vignette: { en: 'Mr Gray\'s catheter remains in place although he now walks to toilet.', ar: 'تبقى قسطرة السيد غراي رغم أنه يمشي الآن لمرحاض.' },
    optionRationales: [
      { en: 'Routine irrigation breaks closed drainage and raises infection risk.', ar: 'غسل روتيني يكسر تصريفاً مغلقاً ويرفع خطر عدوى.' },
      { en: 'Daily bag changes open the system and invite bacterial entry.', ar: 'تغيير أكياس يومياً يفتح نظاماً ويدعو دخول بكتيريا.' },
      { en: 'Prophylactic antibiotics breed resistance without preventing catheter infection reliably.', ar: 'مضادات وقائية تولد مقاومة دون منع عدوى قسطرة بموثوقية.' },
      { en: 'Correct — daily necessity review and early removal shorten catheter-associated infection risk.', ar: 'صحيح — مراجعة ضرورة يومية وإزالة مبكرة تقصران خطر عدوى مرتبطة بقسطرة.' },
    ],
  },
  'q-L07-042-07': {
    vignette: { en: 'Mrs Cole gains weight rapidly and crackles are heard at both bases.', ar: 'تكتسب السيدة كول وزناً سريعاً وتسمع خراخر في قاعدتين.' },
    optionRationales: [
      { en: 'Correct — crackles, oedema and rapid gain show pulmonary and systemic congestion.', ar: 'صحيح — خراخر ووذمة واكتساب سريع تظهر احتقاناً رئوياً وجهازياً.' },
      { en: 'Dry mucosa points toward deficit, not fluid overload.', ar: 'مخاطية جافة تشير لعجز، لا حمل سوائل زائد.' },
      { en: 'Poor skin turgor accompanies dehydration rather than congestion.', ar: 'ضعف مرونة جلد يرافق جفافاً لا احتقاناً.' },
      { en: 'Thirst with narrow pulse pressure fits hypovolaemia better.', ar: 'عطش مع ضغط نبض ضيق يناسب نقص حجم أكثر.' },
    ],
  },
  'q-L07-042-08': {
    vignette: { en: 'Mr Nash mentions months of rectal bleeding and shrinking waistline.', ar: 'يذكر السيد ناش شهور نزف مستقيمي وخصراً يتقلص.' },
    optionRationales: [
      { en: 'Brown formed stool is normal and not a red flag.', ar: 'براز بني متماسك طبيعي وليس علامة حمراء.' },
      { en: 'Correct — bleeding with weight loss demands investigation for serious bowel disease.', ar: 'صحيح — نزف مع فقد وزن يتطلب تحقيق مرض أمعاء خطير.' },
      { en: 'Daily soft stool alone can be a healthy pattern.', ar: 'براز لين يومي وحده قد يكون نمطاً صحياً.' },
      { en: 'Occasional bloating is common and usually benign without alarms.', ar: 'انتفاخ عرضي شائع وحميد عادة دون إنذارات.' },
    ],
  },
  'q-L07-042-09': {
    vignette: { en: 'A dusky stoma is noticed during Mrs Shah\'s evening pouch change.', ar: 'تلاحظ فغرة داكنة أثناء تغيير كيس السيدة شاه مساءً.' },
    optionRationales: [
      { en: 'Ignoring dusky colour risks missing bowel ischaemia progressing silently.', ar: 'تجاهل لون داكن يخاطر بفوات نقص تروية أمعاء يتقدم صامتاً.' },
      { en: 'Covering and leaving delays surgical assessment of threatened tissue.', ar: 'تغطية وترك يؤخران تقييماً جراحياً لنسيج مهدد.' },
      { en: 'Correct — report urgently; dusky stoma suggests ischaemia needing surgical review.', ar: 'صحيح — أبلغ عاجلاً؛ فغرة داكنة توحي بنقص تروية يحتاج مراجعة جراحية.' },
      { en: 'Cleaning alone cannot restore perfusion to compromised bowel.', ar: 'تنظيف وحده لا يعيد تروية لأمعاء مهددة.' },
    ],
  },
  'q-L07-042-10': {
    vignette: { en: 'Four call bells ring; one patient is hypotensive with falling urine.', ar: 'ترن أربعة أجراس؛ مريض منخفض ضغط مع بول متناقص.' },
    optionRationales: [
      { en: 'Two days of constipation is uncomfortable but rarely immediately lethal.', ar: 'يوما إمساك مزعجان لكن نادراً قاتلان فوراً.' },
      { en: 'Stable stoma teaching can wait behind unstable circulation.', ar: 'تعليم فغرة مستقرة ينتظر خلف دورة غير مستقرة.' },
      { en: 'A snack request never outranks hypovolaemic deterioration nearby.', ar: 'طلب وجبة لا يتفوق أبداً على تدهور نقص حجم قريب.' },
      { en: 'Correct — diarrhoea with hypotension and oliguria threatens organ perfusion first.', ar: 'صحيح — إسهال مع انخفاض ضغط وقلة بول يهدد تروية أعضاء أولاً.' },
    ],
  },
  'q-L07-042-11': {
    vignette: { en: 'After prolonged starvation, refeeding triggers weakness and an irregular pulse.', ar: 'بعد جوع مطول، إعادة تغذية تثير ضعفاً ونبضاً غير منتظم.' },
    optionRationales: [
      { en: 'Correct — insulin surge shifts phosphate into cells, dropping serum phosphate dangerously.', ar: 'صحيح — اندفاع إنسولين ينقل فوسفات لخلايا فيخفض فوسفات مصل خطيراً.' },
      { en: 'Chloride is not the classic refeeding electrolyte collapse.', ar: 'كلوريد ليس انهيار إلكتروليت إعادة تغذية كلاسيكياً.' },
      { en: 'High calcium does not explain weakness with arrhythmia here.', ar: 'كالسيوم مرتفع لا يفسر ضعفاً مع اضطراب نظم هنا.' },
      { en: 'High sodium alone misses intracellular shifts driving refeeding syndrome.', ar: 'صوديوم مرتفع وحده يفوت انتقالات داخل خلايا تقود متلازمة إعادة تغذية.' },
    ],
  },
  'q-L07-042-12': {
    vignette: { en: 'A student stares at four plausible exam options under time pressure.', ar: 'يحدق طالب في أربعة خيارات اختبار محتملة تحت ضغط وقت.' },
    optionRationales: [
      { en: 'Always choosing first surrenders judgement to option ordering.', ar: 'اختيار أول دائماً يسلم حكماً لترتيب خيارات.' },
      { en: 'Correct — eliminate unsafe choices, then rank remaining by clinical priority.', ar: 'صحيح — استبعد خيارات غير آمنة، ثم رتب باقياً بأولوية سريرية.' },
      { en: 'Avoiding thought guarantees missing subtle instability cues embedded.', ar: 'تجنب تفكير يضمن فوات إشارات عدم استقرار دقيقة مضمنة.' },
      { en: 'Absolute words often flag incorrect, overly rigid statements.', ar: 'كلمات مطلقة غالباً تشير لعبارات خاطئة صارمة جداً.' },
    ],
  },
  // quiz-NV-L08-004 — Heart Failure: Pathophysiology and Assessment
  'q-L08-004-01': {
    vignette: { en: 'Mrs Dunn cannot lie flat and crackles bubble through her chest.', ar: 'لا تستطيع السيدة دان الاستلقاء مسطحة وخراخر تفقع في صدرها.' },
    optionRationales: [
      { en: 'Correct — left-sided failure backs blood into lungs, causing crackles and breathlessness.', ar: 'صحيح — فشل أيسر يرجع دماً لرئتين فيسبب خراخر وضيق نفس.' },
      { en: 'Peripheral oedema alone points more to right-sided congestion.', ar: 'وذمة محيطية وحدها تشير أكثر لاحتقان أيمن.' },
      { en: 'Ascites reflects systemic venous congestion, not left-sided signs.', ar: 'استسقاء يعكس احتقاناً وريدياً جهازياً، لا علامات يسارية.' },
      { en: 'Jaundice suggests liver or biliary disease, not pulmonary congestion.', ar: 'يرقان يوحي بمرض كبد أو صفراء، لا احتقان رئوي.' },
    ],
  },
  'q-L08-004-02': {
    vignette: { en: 'Mr Price\'s ankles swell and neck veins stand out sitting up.', ar: 'تتورم كاحلا السيد برايس وتبرز أوردة رقبته جالساً.' },
    optionRationales: [
      { en: 'Pink frothy sputum belongs to acute left-sided pulmonary oedema.', ar: 'بلغم وردي رغوي يخص وذمة رئوية يسارية حادة.' },
      { en: 'Correct — right-sided failure congests systemic veins, raising JVP and oedema.', ar: 'صحيح — فشل أيمن يحتقن أوردة جهازية فيرفع ضغط وريدي وداجي ووذمة.' },
      { en: 'Crackles alone indicate fluid within lung tissue spaces.', ar: 'خراخر وحدها تشير لسائل داخل مساحات نسيج رئة.' },
      { en: 'Wheeze alone can arise from airways disease instead.', ar: 'أزيز وحده قد ينشأ من مرض مجاري هواء بدلاً.' },
    ],
  },
  'q-L08-004-03': {
    vignette: { en: 'At home, Mrs Hale weighs herself each morning before breakfast.', ar: 'في المنزل، تزن السيدة هيل نفسها كل صباح قبل فطور.' },
    optionRationales: [
      { en: 'Appetite fluctuates with mood and medicines, masking fluid shifts.', ar: 'شهية تتقلب مع مزاج وأدوية فتحجب تحولات سوائل.' },
      { en: 'Skin colour changes slowly and cannot quantify retention.', ar: 'لون جلد يتغير ببطء ولا يقيس احتباساً.' },
      { en: 'Correct — rapid daily weight change tracks retained fluid before symptoms worsen.', ar: 'صحيح — تغير وزن يومي سريع يتتبع سائلاً محتبساً قبل تفاقم أعراض.' },
      { en: 'Sleep length reflects many influences besides fluid status.', ar: 'طول نوم يعكس مؤثرات كثيرة بجانب حالة سوائل.' },
    ],
  },
  'q-L08-004-04': {
    vignette: { en: 'A breathless man\'s blood test is sent to support heart failure diagnosis.', ar: 'يرسل فحص دم رجل ضيق نفس لدعم تشخيص فشل قلب.' },
    optionRationales: [
      { en: 'HbA1c tracks glucose control, not ventricular wall stretch.', ar: 'HbA1c يتتبع تحكم سكر، لا تمدد جدار بطين.' },
      { en: 'Uric acid relates to gout and turnover, not diagnosis here.', ar: 'حمض يوريك يتعلق بنقرس ودوران، لا تشخيص هنا.' },
      { en: 'Vitamin D reflects bone and sunlight status primarily.', ar: 'فيتامين د يعكس حالة عظم وشمس أساساً.' },
      { en: 'Correct — BNP or NT-proBNP rises when ventricles stretch under pressure.', ar: 'صحيح — BNP أو NT-proBNP يرتفع عندما تتمدد بطينات تحت ضغط.' },
    ],
  },
  'q-L08-004-05': {
    vignette: { en: 'Mr Osei gains noticeable weight over three days and feels tighter shoes.', ar: 'يكتسب السيد أوسي وزناً ملحوظاً خلال ثلاثة أيام ويشعر بحذاء أضيق.' },
    optionRationales: [
      { en: 'Correct — contact the heart failure team promptly for early diuretic adjustment.', ar: 'صحيح — اتصل بفريق فشل قلب سريعاً لتعديل مدر مبكر.' },
      { en: 'Waiting a week lets congestion progress toward hospital admission.', ar: 'انتظار أسبوع يترك احتقاناً يتقدم نحو دخول مستشفى.' },
      { en: 'Reducing fluids to zero risks dehydration and kidney injury.', ar: 'تقليل سوائل لصفر يخاطر بجفاف وإصابة كلى.' },
      { en: 'Heavy exercise strains a decompensating heart dangerously.', ar: 'تمرين ثقيل يجهد قلباً متدهوراً خطيراً.' },
    ],
  },
  'q-L08-004-06': {
    vignette: { en: 'Mrs Lane sleeps propped on three pillows to breathe comfortably.', ar: 'تنام السيدة لين مسنودة بثلاث وسائد لتتنفس براحة.' },
    optionRationales: [
      { en: 'Exertional breathlessness is dyspnoea on effort, a different term.', ar: 'ضيق نفس جهدي ضيق عند جهد، مصطلح مختلف.' },
      { en: 'Correct — orthopnoea is breathlessness provoked by lying flat.', ar: 'صحيح — ضيق نفس اضطجاعي ضيق يثيره استلقاء مسطح.' },
      { en: 'Chest pain may accompany failure but does not define orthopnoea.', ar: 'ألم صدر قد يرافق فشلاً لكن لا يعرف ضيق اضطجاع.' },
      { en: 'Night cough alone describes paroxysmal nocturnal symptoms more closely.', ar: 'سعال ليل وحده يصف أعراضاً ليلية انتيابية أقرب.' },
    ],
  },
  'q-L08-004-07': {
    vignette: { en: 'An echo report describes preserved ejection fraction with heart failure symptoms.', ar: 'يصف تقرير صدى كسر قذف محفوظاً مع أعراض فشل قلب.' },
    optionRationales: [
      { en: 'Below thirty per cent describes severely reduced ejection fraction.', ar: 'أقل من ثلاثين بالمئة يصف كسر قذف منخفضاً بشدة.' },
      { en: 'Zero ejection fraction is incompatible with sustained circulation.', ar: 'كسر قذف صفر لا يتوافق مع دورة مستدامة.' },
      { en: 'Correct — HFpEF keeps ejection fraction at fifty per cent or above.', ar: 'صحيح — HFpEF يبقي كسر قذف عند خمسين بالمئة أو أكثر.' },
      { en: 'Exactly forty per cent sits in mildly reduced range.', ar: 'أربعون بالمئة بالضبط في نطاق منخفض قليلاً.' },
    ],
  },
  'q-L08-004-08': {
    vignette: { en: 'After salty takeaways and missed tablets, Mr Bell breathes worse overnight.', ar: 'بعد وجبات مالحة وأقراص فائتة، يتنفس السيد بيل أسوأ ليلاً.' },
    optionRationales: [
      { en: 'Adequate rest unloads the heart rather than precipitating decompensation.', ar: 'راحة كافية تخفف قلباً بدل إثارة تدهور.' },
      { en: 'Low-salt eating reduces fluid retention and protects compensation.', ar: 'أكل قليل ملح يقلل احتباس سوائل ويحمي تعويضاً.' },
      { en: 'Regular weights catch retention early, preventing crises.', ar: 'أوزان منتظمة تكتشف احتباساً مبكراً فتمنع أزمات.' },
      { en: 'Correct — excess salt plus missed diuretics retain fluid and decompensate failure.', ar: 'صحيح — ملح زائد مع مدرات فائتة يحتبس سائلاً ويفك تعويض فشل.' },
    ],
  },
  'q-L08-004-09': {
    vignette: { en: 'Nurse Ana examines neck veins and pitting oedema in a congested patient.', ar: 'تفخص الممرضة آنا أوردة رقبة ووذمة انطباعية في مريض محتقن.' },
    optionRationales: [
      { en: 'Correct — jugular distension with oedema displays systemic venous congestion directly.', ar: 'صحيح — انتفاخ وداجي مع وذمة يعرض احتقاناً وريدياً جهازياً مباشرة.' },
      { en: 'Wheezing reflects narrowed airways or pulmonary congestion instead.', ar: 'أزيز يعكس مجاري ضيقة أو احتقاناً رئوياً بدلاً.' },
      { en: 'Clubbing develops over chronic hypoxic or other diseases.', ar: 'تعجر يتطور عبر أمراض نقص أكسجين مزمنة أو أخرى.' },
      { en: 'Rash does not measure right-sided venous pressure.', ar: 'طفح لا يقيس ضغطاً وريدياً أيمن.' },
    ],
  },
  'q-L08-004-10': {
    vignette: { en: 'Pink froth bubbles at Mrs Ford\'s lips as she gasps upright.', ar: 'تفقع رغوة وردية على شفتي السيدة فورد وهي تلهث منتصبة.' },
    optionRationales: [
      { en: 'Laying flat floods lungs further and worsens pulmonary oedema.', ar: 'استلقاء مسطح يغمر رئتين أكثر ويفاقم وذمة رئوية.' },
      { en: 'Correct — sit upright, give oxygen and summon help for pulmonary oedema.', ar: 'صحيح — أجلِس منتصبة وأعط أكسجيناً واستدع مساعدة لوذمة رئوية.' },
      { en: 'Oral fluids add volume to an already flooded circulation.', ar: 'سوائل فموية تضيف حجماً لدورة مغرقة أصلاً.' },
      { en: 'Urine sampling delays emergency breathing support unforgivably.', ar: 'أخذ عينة بول يؤخر دعم تنفس طارئاً بلا مبرر.' },
    ],
  },
  'q-L08-004-11': {
    vignette: { en: 'Mr Grant is cool, muddled and passing little urine despite congestion history.', ar: 'السيد غرانت بارد ومشوش ويمرر بولاً قليلاً رغم تاريخ احتقان.' },
    optionRationales: [
      { en: 'Warm skin suggests adequate peripheral perfusion, not low output.', ar: 'جلد دافئ يوحي بتروية محيطية كافية، لا ناتج منخفض.' },
      { en: 'High urine output shows kidneys receiving generous perfusion.', ar: 'ناتج بول مرتفع يظهر كلى تتلقى تروية سخية.' },
      { en: 'Correct — cool skin, confusion and oliguria reveal poor forward perfusion.', ar: 'صحيح — جلد بارد وتشوش وقلة بول تكشف تروية أمامية ضعيفة.' },
      { en: 'Pink mucosa is reassuring rather than a low-output sign.', ar: 'مخاطية وردية مطمئنة لا علامة ناتج منخفض.' },
    ],
  },
  'q-L08-004-12': {
    vignette: { en: 'Mrs Iqbal voids, then steps on scales before eating breakfast.', ar: 'تتبول السيدة إقبال ثم تصعد ميزاناً قبل أكل فطور.' },
    optionRationales: [
      { en: 'Weighing conditions do not themselves cause weight loss.', ar: 'ظروف وزن لا تسبب فقد وزن بحد ذاتها.' },
      { en: 'Morning weighing does not directly lower blood pressure.', ar: 'وزن صباحي لا يخفض ضغط دم مباشرة.' },
      { en: 'Scales are essential; avoiding them defeats fluid monitoring.', ar: 'موازين أساسية؛ تجنبها يهزم مراقبة سوائل.' },
      { en: 'Correct — consistent timing makes day-to-day changes reflect fluid, not meals.', ar: 'صحيح — توقيت ثابت يجعل تغيرات يومية تعكس سائلاً لا وجبات.' },
    ],
  },
  // quiz-NV-L08-008 — ECG Basics: Rhythm Interpretation for Nurses
  'q-L08-008-01': {
    vignette: { en: 'A student traces the small bump before each narrow QRS complex.', ar: 'يتتبع طالب النتوء الصغير قبل كل مركب QRS ضيق.' },
    optionRationales: [
      { en: 'Correct — the P wave records impulse spreading through both atria.', ar: 'صحيح — موجة P تسجل انتشار نبضة عبر أذينين.' },
      { en: 'Ventricular depolarisation produces the tall QRS complex instead.', ar: 'إزالة استقطاب بطين تنتج مركب QRS الطويل بدلاً.' },
      { en: 'Ventricular repolarisation forms the later T wave.', ar: 'إعادة استقطاب بطين تشكل موجة T لاحقة.' },
      { en: 'Atrial rest would produce no deflection on tracing.', ar: 'راحة أذين لا تنتج انحرافاً على تخطيط.' },
    ],
  },
  'q-L08-008-02': {
    vignette: { en: 'The monitor shows a sharp spike as ventricles contract powerfully.', ar: 'يظهر جهاز مراقبة قمة حادة بينما تنقبض بطينات بقوة.' },
    optionRationales: [
      { en: 'Atrial depolarisation is the preceding smaller P wave.', ar: 'إزالة استقطاب أذين موجة P الأصغر السابقة.' },
      { en: 'Correct — QRS marks ventricular depolarisation triggering ventricular contraction.', ar: 'صحيح — QRS يميز إزالة استقطاب بطين تثير انقباض بطين.' },
      { en: 'Atrial repolarisation is usually buried within QRS complex.', ar: 'إعادة استقطاب أذين مدفونة عادة داخل مركب QRS.' },
      { en: 'Electrical rest would show a flat baseline segment.', ar: 'راحة كهربائية تظهر قطعة خط أساس مسطحة.' },
    ],
  },
  'q-L08-008-03': {
    vignette: { en: 'Nurse Tom counts large squares across a standard-speed ECG strip.', ar: 'يعد الممرض توم مربعات كبيرة عبر شريط تخطيط سرعة قياسية.' },
    optionRationales: [
      { en: 'One second spans five large squares at standard speed.', ar: 'ثانية واحدة تمتد خمسة مربعات كبيرة بسرعة قياسية.' },
      { en: 'That tiny interval belongs to one small square instead.', ar: 'ذلك فاصل صغير يخص مربعاً صغيراً واحداً بدلاً.' },
      { en: 'Correct — each large square represents a fifth of a second horizontally.', ar: 'صحيح — كل مربع كبير يمثل خمس ثانية أفقياً.' },
      { en: 'Two seconds would span ten large squares across paper.', ar: 'ثانيتان تمتدان عشرة مربعات كبيرة عبر ورق.' },
    ],
  },
  'q-L08-008-04': {
    vignette: { en: 'A PR interval is measured from P onset to QRS start.', ar: 'يقاس فاصل PR من بدء P لبدء QRS.' },
    optionRationales: [
      { en: 'That prolonged range would indicate marked AV block.', ar: 'ذلك نطاق مطول يشير لحصار أذيني بطيني ملحوظ.' },
      { en: 'Under that value is implausibly short for nodal conduction.', ar: 'أقل من تلك قيمة قصير غير معقول لتوصيل عقدي.' },
      { en: 'Over half a second signals severe conduction delay.', ar: 'أكثر من نصف ثانية يشير لتأخر توصيل شديد.' },
      { en: 'Correct — normal PR spans roughly twelve to twenty hundredths of a second.', ar: 'صحيح — PR طبيعي يمتد تقريباً اثني عشر لعشرين جزء مئة ثانية.' },
    ],
  },
  'q-L08-008-05': {
    vignette: { en: 'Four large squares separate consecutive R waves on Mrs Reed\'s strip.', ar: 'أربعة مربعات كبيرة تفصل موجات R متتالية على شريط السيدة ريد.' },
    optionRationales: [
      { en: 'Correct — three hundred divided by four gives about seventy-five beats each minute.', ar: 'صحيح — ثلاثمئة مقسومة على أربعة تعطي نحو خمسة وسبعين نبضة دقيقة.' },
      { en: 'Forty would need far wider spacing between R waves.', ar: 'أربعون تحتاج تباعداً أوسع بكثير بين موجات R.' },
      { en: 'One hundred fifty would place R waves two squares apart.', ar: 'مئة وخمسون تضع موجات R على بعد مربعين.' },
      { en: 'Three hundred would require R waves every large square.', ar: 'ثلاثمئة تتطلب موجات R كل مربع كبير.' },
    ],
  },
  'q-L08-008-06': {
    vignette: { en: 'The trace suddenly flattens while Mr Doyle chats comfortably in bed.', ar: 'يتسطح تخطيط فجأة بينما يتحدث السيد دويل براحة في سرير.' },
    optionRationales: [
      { en: 'Compressions without checking could injure a conscious perfusing patient.', ar: 'ضغطات دون فحص قد تصيب مريضاً واعياً مروى.' },
      { en: 'Correct — check patient responsiveness, pulse and lead connections first.', ar: 'صحيح — افحص استجابة مريض ونبضاً ووصلات أقطاب أولاً.' },
      { en: 'Switching monitor off abandons assessment and alarms entirely.', ar: 'إطفاء جهاز يهجر تقييماً وإنذارات كلياً.' },
      { en: 'Documenting asystole from artefact alone falsifies clinical record.', ar: 'توثيق توقف قلب من تشويش وحده يزيف سجلاً سريرياً.' },
    ],
  },
  'q-L08-008-07': {
    vignette: { en: 'Mrs Hart\'s pulse feels chaotic, with no pattern the nurse can predict.', ar: 'نبض السيدة هارت فوضوي، بلا نمط يتوقعه ممرض.' },
    optionRationales: [
      { en: 'Regular rhythm with P before QRS describes sinus rhythm.', ar: 'نظم منتظم مع P قبل QRS يصف نظماً جيبياً.' },
      { en: 'Wide regular tachycardia suggests ventricular tachycardia, not fibrillation.', ar: 'تسرع واسع منتظم يوحي بتسرع بطيني، لا رجفان.' },
      { en: 'Correct — irregularly irregular QRS without clear P waves typifies atrial fibrillation.', ar: 'صحيح — QRS غير منتظم بلا موجات P واضحة يميز رجفاناً أذينياً.' },
      { en: 'Flat line suggests asystole or disconnected leads instead.', ar: 'خط مسطح يوحي بتوقف قلب أو أقطاب منفصلة بدلاً.' },
    ],
  },
  'q-L08-008-08': {
    vignette: { en: 'A student palpates ribs to place the first chest electrode correctly.', ar: 'يجس طالب أضلاعاً لوضع قطب صدر أول صحيحاً.' },
    optionRationales: [
      { en: 'That lateral position belongs to a later precordial lead.', ar: 'ذلك موقع جانبي يخص قطباً صدرياً لاحقاً.' },
      { en: 'Second space placement sits too high for V1.', ar: 'وضع مسافة ثانية عالٍ جداً لـ V1.' },
      { en: 'Abdominal placement cannot record precordial cardiac vectors accurately.', ar: 'وضع بطني لا يسجل متجهات قلب صدرية بدقة.' },
      { en: 'Correct — V1 sits fourth intercostal space at right sternal border.', ar: 'صحيح — V1 في مسافة بين ضلعية رابعة عند حد قص أيمن.' },
    ],
  },
  'q-L08-008-09': {
    vignette: { en: 'An awake man brushes teeth while his monitor erupts chaotically.', ar: 'رجل مستيقظ يفرش أسنان بينما ينفجر جهازه فوضوياً.' },
    optionRationales: [
      { en: 'Correct — brushing or shivering movement creates artefact mimicking ventricular fibrillation.', ar: 'صحيح — حركة فرش أو ارتجاف تخلق تشويشاً يحاكي رجفاناً بطينياً.' },
      { en: 'Sleeping still usually produces a clean baseline trace.', ar: 'نوم ساكن ينتج عادة تخطيط خط أساس نظيفاً.' },
      { en: 'Deep breathing causes gentle wander, not chaotic artefact.', ar: 'تنفس عميق يسبب انحرافاً لطيفاً، لا تشويشاً فوضوياً.' },
      { en: 'Resting quietly minimises muscle artefact on monitor.', ar: 'راحة هادئة تقلل تشويش عضلات على جهاز.' },
    ],
  },
  'q-L08-008-10': {
    vignette: { en: 'Mrs Cole talks comfortably despite a chaotic baseline on screen.', ar: 'تتحدث السيدة كول براحة رغم خط أساس فوضوي على شاشة.' },
    optionRationales: [
      { en: 'Defibrillating a conscious perfusing patient would be dangerous and wrong.', ar: 'إزالة رجفان مريضة واعية مرواة خطيرة وخاطئة.' },
      { en: 'Correct — check electrodes; talking with pulse excludes ventricular fibrillation.', ar: 'صحيح — افحص أقطاباً؛ كلام مع نبض يستبعد رجفاناً بطينياً.' },
      { en: 'CPR is for unresponsive pulseless patients, not chatting ones.', ar: 'إنعاش لمرضى غير مستجيبين بلا نبض، لا متحدثين.' },
      { en: 'Amiodarone treats real arrhythmias, not loose electrode artefact.', ar: 'أميودارون يعالج اضطرابات حقيقية، لا تشويش قطب مرتخٍ.' },
    ],
  },
  'q-L08-008-11': {
    vignette: { en: 'A pulseless patient shows wide regular tachycardia and profound hypotension.', ar: 'مريض بلا نبض يظهر تسرعاً واسعاً منتظماً وانخفاض ضغط عميقاً.' },
    optionRationales: [
      { en: 'Sinus tachycardia keeps narrow complexes and usually a pulse.', ar: 'تسرع جيبي يبقي مركبات ضيقة ونبضاً عادة.' },
      { en: 'Atrial fibrillation is irregular, not wide and regular here.', ar: 'رجفان أذيني غير منتظم، لا واسع ومنتظم هنا.' },
      { en: 'Correct — pulseless wide-complex tachycardia is ventricular tachycardia arrest needing defibrillation.', ar: 'صحيح — تسرع واسع بلا نبض توقف تسرع بطيني يحتاج إزالة رجفان.' },
      { en: 'Sinus bradycardia is slow, opposite this rapid rhythm.', ar: 'بطء جيبي بطيء، عكس هذا نظم سريع.' },
    ],
  },
  'q-L08-008-12': {
    vignette: { en: 'Twelve QRS complexes appear within a six-second rhythm strip.', ar: 'تظهر اثنتا عشرة مركبات QRS داخل شريط نظم ست ثوانٍ.' },
    optionRationales: [
      { en: 'Seventy-two would require fewer complexes in that strip.', ar: 'اثنان وسبعون يتطلب مركبات أقل في ذلك شريط.' },
      { en: 'Sixty would mean six complexes across six seconds.', ar: 'ستون تعني ست مركبات عبر ست ثوانٍ.' },
      { en: 'Two hundred far exceeds counting twelve then multiplying ten.', ar: 'مئتان تتجاوز بكثير عد اثنتي عشرة ثم ضرب عشرة.' },
      { en: 'Correct — twelve complexes in six seconds extrapolates to one hundred twenty each minute.', ar: 'صحيح — اثنتا عشرة مركبة في ست ثوانٍ تستقرئ لمئة وعشرين دقيقة.' },
    ],
  },
  // quiz-NV-L08-009 — Valvular Heart Disease and Valve Replacement Care
  'q-L08-009-01': {
    vignette: { en: 'A narrowed aortic valve makes Mr Webb breathless climbing stairs.', ar: 'صمام أورطي ضيق يجعل السيد ويب ضيق نفس بصعود درج.' },
    optionRationales: [
      { en: 'Leaking describes regurgitation, where valve fails to close.', ar: 'تسرب يصف قلساً، حيث يفشل صمام في إغلاق.' },
      { en: 'Correct — stenosis narrows the orifice and obstructs forward flow.', ar: 'صحيح — تضيق يضيق فتحة ويعيق تدفقاً أمامياً.' },
      { en: 'Absent valve is not what stenosis terminology means.', ar: 'صمام غائب ليس معنى مصطلح تضيق.' },
      { en: 'Infected valve describes endocarditis, a separate complication.', ar: 'صمام مصاب يصف التهاب شغاف، مضاعفة منفصلة.' },
    ],
  },
  'q-L08-009-02': {
    vignette: { en: 'Mrs Shah\'s murmur needs imaging to show valve structure and gradients.', ar: 'نفخة السيدة شاه تحتاج تصويراً لإظهار بنية صمام وتدرجات.' },
    optionRationales: [
      { en: 'Spirometry measures airflow, never valve anatomy or gradients.', ar: 'قياس تنفس يقيس تدفق هواء، لا تشريح صمام أو تدرجات أبداً.' },
      { en: 'Urinalysis cannot visualise cardiac valves or their function.', ar: 'تحليل بول لا يصور صمامات قلب أو وظيفتها.' },
      { en: 'Correct — echocardiography displays valve structure, movement, gradients and regurgitation.', ar: 'صحيح — صدى قلب يعرض بنية صمام وحركة وتدرجات وقلساً.' },
      { en: 'Colonoscopy examines colon lining, far from cardiac valves.', ar: 'تنظير قولون يفحص بطانة قولون، بعيد عن صمامات قلب.' },
    ],
  },
  'q-L08-009-03': {
    vignette: { en: 'Mr Grant receives a mechanical mitral valve during surgery today.', ar: 'يتلقى السيد غرانت صماماً تاجياً ميكانيكياً أثناء جراحة اليوم.' },
    optionRationales: [
      { en: 'No medication invites clot forming on mechanical leaflets.', ar: 'لا دواء يدعو جلطة تتشكل على وريقات ميكانيكية.' },
      { en: 'Monthly antibiotics do not prevent valve thrombosis reliably.', ar: 'مضادات شهرية لا تمنع خثار صمام بموثوقية.' },
      { en: 'Insulin controls glucose, unrelated to mechanical valve clotting.', ar: 'إنسولين يتحكم سكراً، لا علاقة له بتجلط صمام ميكانيكي.' },
      { en: 'Correct — mechanical valves are highly thrombogenic, requiring lifelong warfarin anticoagulation.', ar: 'صحيح — صمامات ميكانيكية شديدة تخثر تتطلب وارفارين مدى حياة.' },
    ],
  },
  'q-L08-009-04': {
    vignette: { en: 'Mrs Ford fainted carrying shopping uphill with severe aortic stenosis.', ar: 'أغمي على السيدة فورد تحمل تسوقاً صعوداً مع تضيق أورطي شديد.' },
    optionRationales: [
      { en: 'Correct — fixed outflow obstruction prevents output rising during exertion, causing syncope.', ar: 'صحيح — انسداد تدفق ثابت يمنع ناتجاً يرتفع أثناء جهد فيسبب إغماءً.' },
      { en: 'Rash is not a classic aortic stenosis presentation.', ar: 'طفح ليس عرض تضيق أورطي كلاسيكياً.' },
      { en: 'Diarrhoea points gastrointestinal, not fixed cardiac outflow.', ar: 'إسهال يشير هضمياً، لا تدفق قلب ثابتاً.' },
      { en: 'Deafness does not arise from narrowed aortic valve.', ar: 'صمم لا ينشأ من صمام أورطي ضيق.' },
    ],
  },
  'q-L08-009-05': {
    vignette: { en: 'On warfarin, Mr Nash plans suddenly eating huge spinach portions daily.', ar: 'على وارفارين، يخطط السيد ناش فجأة لأكل حصص سبانخ ضخمة يومياً.' },
    optionRationales: [
      { en: 'Avoiding all vegetables harms nutrition and destabilises vitamin intake.', ar: 'تجنب كل خضار يضر تغذية ويزعزع تناول فيتامين.' },
      { en: 'Correct — keep vitamin K intake consistent so INR stays predictable.', ar: 'صحيح — أبق تناول فيتامين K ثابتاً ليبقى INR متوقعاً.' },
      { en: 'Sudden increase antagonises warfarin and lowers INR unpredictably.', ar: 'زيادة مفاجئة تعارض وارفارين وتخفض INR بلا توقع.' },
      { en: 'Stopping warfarin risks mechanical valve thrombosis and stroke.', ar: 'إيقاف وارفارين يخاطر بخثار صمام ميكانيكي وسكتة.' },
    ],
  },
  'q-L08-009-06': {
    vignette: { en: 'Mrs Iqbal with prosthetic valve books overdue dental cleaning finally.', ar: 'تحجز السيدة إقبال بصمام صناعي تنظيف أسنان متأخراً أخيراً.' },
    optionRationales: [
      { en: 'Teeth do not directly determine INR values themselves.', ar: 'أسنان لا تحدد قيم INR مباشرة بحد ذاتها.' },
      { en: 'Bleeding prevention matters, but infection seeding is key reason.', ar: 'منع نزف مهم، لكن بذر عدوى سبب رئيسي.' },
      { en: 'Correct — oral bacteria entering bloodstream can colonise prosthesis causing endocarditis.', ar: 'صحيح — بكتيريا فم تدخل مجرى دم قد تستعمر صناعياً مسببة التهاب شغاف.' },
      { en: 'Dental hygiene is not prescribed to reduce blood pressure.', ar: 'نظافة أسنان لا توصف لخفض ضغط دم.' },
    ],
  },
  'q-L08-009-07': {
    vignette: { en: 'Hours after valve surgery, Mr Doyle\'s blood pressure falls with distended neck veins.', ar: 'بعد ساعات جراحة صمام، ينخفض ضغط السيد دويل مع أوردة رقبة منتفخة.' },
    optionRationales: [
      { en: 'Cataract is an eye lens problem, not postoperative emergency.', ar: 'ساد مشكلة عدسة عين، لا طارئ بعد عملية.' },
      { en: 'Eczema affects skin and does not compress heart chambers.', ar: 'إكزيما تؤثر جلداً ولا تضغط حجرات قلب.' },
      { en: 'Gout inflames joints, unrelated to pericardial bleeding complications.', ar: 'نقرس يلهب مفاصل، لا علاقة له بمضاعفات نزف تامور.' },
      { en: 'Correct — pericardial blood can tamponade heart, collapsing filling and output.', ar: 'صحيح — دم تاموري قد يضغط قلباً فينهار امتلاء وناتج.' },
    ],
  },
  'q-L08-009-08': {
    vignette: { en: 'Mrs Lane\'s mitral stenosis leaves her breathless with irregular pulse.', ar: 'تضيق تاجي السيدة لين يتركها ضيقة نفس بنبض غير منتظم.' },
    optionRationales: [
      { en: 'Correct — raised left atrial pressure enlarges atrium, promoting fibrillation and pulmonary congestion.', ar: 'صحيح — ضغط أذين أيسر مرتفع يكبر أذيناً فيعزز رجفاناً واحتقاناً رئوياً.' },
      { en: 'Stroke can complicate fibrillation but is not sole consequence.', ar: 'سكتة قد تعقد رجفاناً لكن ليست نتيجة وحيدة.' },
      { en: 'Hypoglycaemia reflects glucose-insulin imbalance, not mitral obstruction.', ar: 'نقص سكر يعكس اختلال سكر وإنسولين، لا انسداداً تاجياً.' },
      { en: 'Anaemia is not characteristic result of mitral stenosis.', ar: 'فقر دم ليس نتيجة مميزة لتضيق تاجي.' },
    ],
  },
  'q-L08-009-09': {
    vignette: { en: 'A patient chooses tissue valve hoping to avoid lifelong anticoagulation.', ar: 'يختار مريض صماماً نسيجياً أملاً بتجنب مضاد تخثر مدى حياة.' },
    optionRationales: [
      { en: 'Tissue valves degenerate over years; they do not last forever.', ar: 'صمامات نسيجية تتنكس عبر سنوات؛ لا تدوم للأبد.' },
      { en: 'Correct — tissue valves may need later replacement but usually less anticoagulation.', ar: 'صحيح — صمامات نسيجية قد تحتاج استبدالاً لاحقاً لكن مضاد تخثر أقل عادة.' },
      { en: 'Lifelong warfarin is mechanical valve requirement, not tissue default.', ar: 'وارفارين مدى حياة متطلب صمام ميكانيكي، لا افتراضي نسيجي.' },
      { en: 'Any prosthetic material can become infected with endocarditis.', ar: 'أي مادة صناعية قد تصاب بالتهاب شغاف.' },
    ],
  },
  'q-L08-009-10': {
    vignette: { en: 'Mr Price\'s INR returns well below his mechanical valve target range.', ar: 'يعود INR السيد برايس أقل بكثير من نطاق هدف صمامه الميكانيكي.' },
    optionRationales: [
      { en: 'Reassurance ignores clot risk on under-anticoagulated mechanical leaflets.', ar: 'طمأنة تتجاهل خطر جلطة على وريقات ميكانيكية ناقصة مضاد تخثر.' },
      { en: 'Reducing warfarin drives INR even lower, worsening thrombosis risk.', ar: 'تقليل وارفارين يدفع INR أقل، مفاقماً خطر خثار.' },
      { en: 'Correct — subtherapeutic INR raises valve thrombosis and embolic stroke risk; report.', ar: 'صحيح — INR دون علاجي يرفع خثار صمام وسكتة صمية؛ أبلغ.' },
      { en: 'Stopping checks removes surveillance needed to correct anticoagulation safely.', ar: 'إيقاف فحوص يزيل مراقبة لازمة لتصحيح مضاد تخثر بأمان.' },
    ],
  },
  'q-L08-009-11': {
    vignette: { en: 'Mrs Gray becomes syncopal exerting herself with known aortic stenosis.', ar: 'تصاب السيدة غراي بإغماء تجهد نفسها مع تضيق أورطي معروف.' },
    optionRationales: [
      { en: 'Exercising more could provoke collapse or sudden death.', ar: 'تمرين أكثر قد يثير انهياراً أو موتاً مفاجئاً.' },
      { en: 'Fasting does not relieve fixed outflow obstruction danger.', ar: 'صيام لا يخفف خطر انسداد تدفق ثابت.' },
      { en: 'Ignoring syncope misses severe disease declaring itself dramatically.', ar: 'تجاهل إغماء يفوت مرضاً شديداً يعلن نفسه درامياً.' },
      { en: 'Correct — avoid strenuous exertion and seek urgent review after exertional syncope.', ar: 'صحيح — تجنب جهداً شاقاً واطلب مراجعة عاجلة بعد إغماء جهدي.' },
    ],
  },
  'q-L08-009-12': {
    vignette: { en: 'Fever and a new murmur appear weeks after Mrs Cole\'s valve replacement.', ar: 'تظهر حمى ونفخة جديدة بعد أسابيع استبدال صمام السيدة كول.' },
    optionRationales: [
      { en: 'Correct — fever with new murmur after prosthesis suggests prosthetic valve endocarditis.', ar: 'صحيح — حمى مع نفخة جديدة بعد صناعي توحي بالتهاب شغاف صمام صناعي.' },
      { en: 'Anxiety cannot produce fever plus new cardiac murmur.', ar: 'قلق لا ينتج حمى مع نفخة قلب جديدة.' },
      { en: 'Dehydration does not explain new murmur with fever.', ar: 'جفاف لا يفسر نفخة جديدة مع حمى.' },
      { en: 'Reflux causes heartburn, not prosthetic infection signs.', ar: 'ارتجاع يسبب حرقة، لا علامات عدوى صناعي.' },
    ],
  },
};
