/**
 * Phase 114 question depth, batch 114 — quiz-NV-L02-005 (Positive Feedback and Homeostatic Imbalance), quiz-NV-L02-006 (The Integumentary System: Skin Structure and Function), quiz-NV-L02-007 (The Skeletal System: Bones, Joints and Movement), quiz-NV-L02-008 (The Muscular System: Muscle Types and Contraction), quiz-NV-L02-009 (The Nervous System: Organisation and Divisions), quiz-NV-L02-010 (Neurons, Synapses and Nerve Impulse Transmission).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH114_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L02-005 — Positive Feedback and Homeostatic Imbalance
  'q-L02-005-01': {
    vignette: { en: 'A physiology class compares loops that amplify and loops that correct.', ar: 'يقارن صف فسيولوجيا حلقات تضخم وحلقات تصحح.' },
    optionRationales: [
      { en: 'Correct — positive feedback strengthens the original change in the same direction.', ar: 'صحيح — التغذية الراجعة الإيجابية تقوي التغير الأصلي في الاتجاه نفسه.' },
      { en: 'Reversing the change defines negative feedback, not positive.', ar: 'عكس التغير يعرف التغذية الراجعة السلبية لا الإيجابية.' },
      { en: 'A response with no effect is not feedback at all.', ar: 'استجابة بلا تأثير ليست تغذية راجعة إطلاقاً.' },
      { en: 'Positive means amplifying; it can be harmful, as in shock spirals.', ar: 'إيجابية تعني مضخمة؛ قد تكون ضارة كما في دوامات الصدمة.' },
    ],
  },
  'q-L02-005-02': {
    vignette: { en: 'Contractions strengthen as the cervix stretches during labour.', ar: 'تقوى الانقباضات مع تمدد عنق الرحم أثناء المخاض.' },
    optionRationales: [
      { en: 'Insulin regulates glucose and plays no role driving contractions.', ar: 'الأنسولين ينظم السكر ولا دور له في دفع الانقباضات.' },
      { en: 'Cortisol is a stress hormone, not the labour contraction driver.', ar: 'الكورتيزول هرمون إجهاد لا محرك انقباضات المخاض.' },
      { en: 'Correct — oxytocin released by cervical stretch strengthens contractions further.', ar: 'صحيح — الأوكسيتوسين المطلق بتمدد العنق يقوي الانقباضات أكثر.' },
      { en: 'Thyroxine sets metabolic rate over long periods, not labour.', ar: 'الثيروكسين يضبط معدل الأيض على فترات طويلة لا المخاض.' },
    ],
  },
  'q-L02-005-03': {
    vignette: { en: 'A small cut triggers platelets and factors recruiting more of themselves.', ar: 'جرح صغير يثير الصفائح والعوامل لتجنيد المزيد منها.' },
    optionRationales: [
      { en: 'Negative feedback would dampen clotting, not amplify it rapidly.', ar: 'التغذية السلبية ستخفف التخثر لا تضخمه بسرعة.' },
      { en: 'Clotting is tightly regulated, not an absence of regulation.', ar: 'التخثر منظم بإحكام لا غياب تنظيم.' },
      { en: 'Correct — each activated factor recruits more, amplifying clot formation.', ar: 'صحيح — كل عامل منشط يجند المزيد فيضخم تكوين الجلطة.' },
      { en: 'Reflex inhibition does not describe this chemical cascade.', ar: 'الكبح الانعكاسي لا يصف هذه السلسلة الكيميائية.' },
    ],
  },
  'q-L02-005-04': {
    vignette: { en: 'An older adult with infection has no fever but seems newly muddled.', ar: 'مسن مصاب بعدوى بلا حمى لكنه يبدو مشوشاً حديثاً.' },
    optionRationales: [
      { en: 'Normal appetite is reassuring and signals no imbalance.', ar: 'شهية طبيعية مطمئنة ولا تشير لاختلال.' },
      { en: 'Correct — new confusion often appears first when reserves are overwhelmed.', ar: 'صحيح — التشوش الجديد يظهر غالباً أولاً عندما تُنهك الاحتياطيات.' },
      { en: 'Stable mood suggests no acute cerebral disturbance.', ar: 'مزاج مستقر يشير لعدم اضطراب دماغي حاد.' },
      { en: 'Warm dry skin alone does not flag early imbalance here.', ar: 'جلد دافئ جاف وحده لا ينبه لاختلال مبكر هنا.' },
    ],
  },
  'q-L02-005-05': {
    vignette: { en: 'A warfarin patient small cut keeps oozing longer than expected.', ar: 'جرح صغير لمريض وارفارين يستمر بالنزف أطول من المتوقع.' },
    optionRationales: [
      { en: 'Warfarin reduces clotting factors; it never enhances platelet plugs.', ar: 'الوارفارين يقلل عوامل التخثر؛ لا يعزز سدادات الصفائح أبداً.' },
      { en: 'Correct — dampening the amplifying cascade slows clot formation and prolongs bleeding.', ar: 'صحيح — تخفيف السلسلة المضخمة يبطئ تكوين الجلطة ويطيل النزيف.' },
      { en: 'Oxytocin release is unrelated to warfarin action.', ar: 'إطلاق الأوكسيتوسين لا علاقة له بفعل الوارفارين.' },
      { en: 'Glucose raising is not an effect of warfarin therapy.', ar: 'رفع السكر ليس تأثيراً لعلاج الوارفارين.' },
    ],
  },
  'q-L02-005-06': {
    vignette: { en: 'After delivery the uterus feels boggy and bleeding is heavy.', ar: 'بعد الولادة يبدو الرحم رخواً والنزيف غزيراً.' },
    optionRationales: [
      { en: 'Correct — massage and ordered uterotonics restore tone so vessels are compressed.', ar: 'صحيح — التدليك ومقويات الرحم الموصوفة تعيد التوتر فتنضغط الأوعية.' },
      { en: 'A warm bath delays treatment and may worsen bleeding.', ar: 'حمام دافئ يؤخر العلاج وقد يزيد النزيف سوءاً.' },
      { en: 'A forehead cold pack does nothing for uterine atony.', ar: 'كمادة باردة للجبهة لا تفعل شيئاً لوهن الرحم.' },
      { en: 'Cutting fluids worsens perfusion during haemorrhage.', ar: 'تقليل السوائل يزيد سوء التروية أثناء النزيف.' },
    ],
  },
  'q-L02-005-07': {
    vignette: { en: 'A heart failure patient weight jumps quickly over two days.', ar: 'يقفز وزن مريض فشل قلب بسرعة خلال يومين.' },
    optionRationales: [
      { en: 'Rapid gain like this is fluid, not newly formed fat.', ar: 'زيادة سريعة كهذه سوائل لا دهون متكونة حديثاً.' },
      { en: 'Output is low in failure, so sodium is retained, not washed out.', ar: 'النتاج منخفض في الفشل فيُحتجَز الصوديوم لا يُغسل.' },
      { en: 'Kidneys retain water here; excretion would relieve, not worsen, overload.', ar: 'الكلى تحتجز الماء هنا؛ الإخراج سيخفف الحمل لا يزيده.' },
      { en: 'Correct — low output triggers fluid retention that overloads the heart further.', ar: 'صحيح — النتاج المنخفض يثير احتجاز سوائل يحمل القلب أكثر.' },
    ],
  },
  'q-L02-005-08': {
    vignette: { en: 'A patient temperature climbs dangerously and consciousness becomes altered.', ar: 'ترتفع حرارة مريض بشكل خطير ويتغير وعيه.' },
    optionRationales: [
      { en: 'A modest fever with comfortable sleep is still protective regulation.', ar: 'حمى معتدلة مع نوم مريح ما زالت تنظيماً واقياً.' },
      { en: 'Slight rise after exercise is normal heat production.', ar: 'ارتفاع طفيف بعد التمرين إنتاج حرارة طبيعي.' },
      { en: 'Mild sweating after a hot drink is normal cooling.', ar: 'تعرق خفيف بعد مشروب ساخن تبريد طبيعي.' },
      { en: 'Correct — extreme temperature with altered consciousness signals failed control and danger.', ar: 'صحيح — حرارة قصوى مع تغير وعي تشير لفشل التحكم وخطر.' },
    ],
  },
  'q-L02-005-09': {
    vignette: { en: 'Breathing rate climbs steadily while saturation remains stable so far.', ar: 'يرتفع معدل التنفس بثبات بينما التشبع مستقر حتى الآن.' },
    optionRationales: [
      { en: 'Stable saturation does not cancel a rising respiratory rate warning.', ar: 'تشبع مستقر لا يلغي تحذير ارتفاع معدل التنفس.' },
      { en: 'Assuming anxiety risks missing sepsis, acidosis or embolism.', ar: 'افتراض القلق يخاطر بتفويت إنتان أو حماض أو انصمام.' },
      { en: 'Correct — rising rate may compensate for an underlying problem, so escalate.', ar: 'صحيح — ارتفاع المعدل قد يعوض مشكلة كامنة فصعّد الحالة.' },
      { en: 'A counted rising trend is clinical data, not assumed monitor fault.', ar: 'اتجاه مرتفع محسوب بيانات سريرية لا عطل مراقب مفترض.' },
    ],
  },
  'q-L02-005-10': {
    vignette: { en: 'During a heatwave an older adult arrives hot, dry and confused.', ar: 'أثناء موجة حر يصل مسن حاراً جافاً ومشوشاً.' },
    optionRationales: [
      { en: 'Oral fluids and observation are far too slow for heat stroke.', ar: 'سوائل فموية وملاحظة بطيئة جداً لضربة الحر.' },
      { en: 'Correct — rapid active cooling and urgent medical help are the priority.', ar: 'صحيح — تبريد نشط سريع ومساعدة طبية عاجلة هما الأولوية.' },
      { en: 'Heavy blankets trap heat and worsen hyperthermia dangerously.', ar: 'بطانيات ثقيلة تحبس الحرارة وتزيد فرط الحرارة خطورة.' },
      { en: 'Antipyretics act on fever set point and fail in heat stroke.', ar: 'خافضات الحرارة تعمل على نقطة ضبط الحمى وتفشل في ضربة الحر.' },
    ],
  },
  'q-L02-005-11': {
    vignette: { en: 'Labour amplification ends at delivery, unlike a haemorrhage spiral.', ar: 'تضخيم المخاض ينتهي بالولادة بخلاف دوامة النزيف.' },
    optionRationales: [
      { en: 'Normal loops often involve nerves, as in oxytocin release.', ar: 'الحلقات الطبيعية تتضمن أعصاباً غالباً كما في إطلاق الأوكسيتوسين.' },
      { en: 'Harmful loops also involve hormones, such as stress responses.', ar: 'الحلقات الضارة تتضمن هرمونات أيضاً كاستجابات الإجهاد.' },
      { en: 'Harmful spirals can be very fast, not always slower.', ar: 'الدوامات الضارة قد تكون سريعة جداً لا أبطأ دائماً.' },
      { en: 'Correct — normal loops have an endpoint; harmful ones continue without intervention.', ar: 'صحيح — الحلقات الطبيعية لها نهاية؛ الضارة تستمر دون تدخل.' },
    ],
  },
  'q-L02-005-12': {
    vignette: { en: 'Blood pressure falls and the pulse speeds up in response.', ar: 'ينخفض ضغط الدم ويتسارع النبض استجابة لذلك.' },
    optionRationales: [
      { en: 'Correct — faster pulse opposes the pressure fall, so feedback is negative.', ar: 'صحيح — نبض أسرع يعاكس انخفاض الضغط فالتغذية سلبية.' },
      { en: 'A rising number alone does not make feedback positive.', ar: 'رقم مرتفع وحده لا يجعل التغذية إيجابية.' },
      { en: 'Continued falling would mean compensation failing, not positive design.', ar: 'استمرار الانخفاض يعني فشل تعويض لا تصميماً إيجابياً.' },
      { en: 'Baroreceptor reflexes are automatic, never voluntary control.', ar: 'منعكسات مستقبلات الضغط تلقائية لا تحكم إرادي أبداً.' },
    ],
  },
  // quiz-NV-L02-006 — The Integumentary System: Skin Structure and Function
  'q-L02-006-01': {
    vignette: { en: 'A skin cross-section shows glands, nerves and vessels in one layer.', ar: 'مقطع جلد يظهر غدداً وأعصاباً وأوعية في طبقة واحدة.' },
    optionRationales: [
      { en: 'Epidermis has no blood supply of its own.', ar: 'البشرة ليس لها إمداد دم خاص بها.' },
      { en: 'Stratum corneum is dead surface cells forming a barrier.', ar: 'الطبقة القرنية خلايا سطح ميتة تشكل حاجزاً.' },
      { en: 'Hypodermis is mainly fat below the dermis.', ar: 'تحت الجلد دهون أساساً أسفل الأدمة.' },
      { en: 'Correct — the dermis contains vessels, nerves, glands and hair follicles.', ar: 'صحيح — الأدمة تحوي أوعية وأعصاباً وغدداً وبصيلات شعر.' },
    ],
  },
  'q-L02-006-02': {
    vignette: { en: 'Sunlight darkens skin as protective pigment production increases.', ar: 'يغمق ضوء الشمس الجلد مع زيادة إنتاج صبغة واقية.' },
    optionRationales: [
      { en: 'Keratinocytes produce keratin, the tough surface protein.', ar: 'الخلايا الكيراتينية تنتج الكيراتين بروتين السطح القوي.' },
      { en: 'Mast cells release histamine in allergic responses.', ar: 'الخلايا البدينة تطلق الهيستامين في الاستجابات التحسسية.' },
      { en: 'Fibroblasts make collagen within the dermis.', ar: 'الأرومات الليفية تصنع الكولاجين داخل الأدمة.' },
      { en: 'Correct — melanocytes make melanin absorbing ultraviolet light and shielding DNA.', ar: 'صحيح — الخلايا الميلانينية تصنع الميلانين الماص للأشعة فوق البنفسجية والحامي DNA.' },
    ],
  },
  'q-L02-006-03': {
    vignette: { en: 'Sun exposure helps the body maintain strong healthy bones.', ar: 'التعرض للشمس يساعد الجسم على عظام قوية صحية.' },
    optionRationales: [
      { en: 'Vitamin C comes from diet and is not made in skin.', ar: 'فيتامين C يأتي من الغذاء ولا يُصنع في الجلد.' },
      { en: 'Correct — ultraviolet light converts a skin cholesterol derivative to vitamin D.', ar: 'صحيح — الأشعة فوق البنفسجية تحول مشتق كولسترول جلدي لفيتامين D.' },
      { en: 'Vitamin K depends on diet and gut bacteria mainly.', ar: 'فيتامين K يعتمد على الغذاء وبكتيريا الأمعاء أساساً.' },
      { en: 'Vitamin B12 is absorbed from animal foods in the gut.', ar: 'فيتامين B12 يُمتص من أطعمة حيوانية في الأمعاء.' },
    ],
  },
  'q-L02-006-04': {
    vignette: { en: 'A nurse pinches skin to give a subcutaneous injection.', ar: 'تقرص ممرضة الجلد لإعطاء حقنة تحت الجلد.' },
    optionRationales: [
      { en: 'Epidermis is surface only and never an injection target.', ar: 'البشرة سطح فقط وليست هدف حقن أبداً.' },
      { en: 'Correct — fatty hypodermis below the dermis gives slow steady absorption.', ar: 'صحيح — تحت الجلد الدهني أسفل الأدمة يعطي امتصاصاً بطيئاً ثابتاً.' },
      { en: 'Upper dermis is the intradermal route, used for some tests.', ar: 'الأدمة العلوية طريق داخل الجلد المستخدم لبعض الفحوص.' },
      { en: 'Muscle layer defines intramuscular, not subcutaneous, injection.', ar: 'طبقة العضلات تعرف الحقن العضلي لا تحت الجلد.' },
    ],
  },
  'q-L02-006-05': {
    vignette: { en: 'A new patient skin and sclerae look distinctly yellow.', ar: 'جلد وصلبة عين مريض جديد يبدوان أصفرين بوضوح.' },
    optionRationales: [
      { en: 'Creatinine rises in kidney failure without yellow discolouration.', ar: 'الكرياتينين يرتفع في فشل الكلى دون اصفرار.' },
      { en: 'Haemoglobin carries oxygen; its breakdown product causes yellowing.', ar: 'الهيموغلوبين يحمل الأكسجين؛ ناتج تفككه يسبب الاصفرار.' },
      { en: 'Correct — raised bilirubin from haemolysis, liver disease or obstruction causes jaundice.', ar: 'صحيح — ارتفاع البيليروبين من انحلال الدم أو مرض الكبد أو الانسداد يسبب اليرقان.' },
      { en: 'Low albumin causes oedema rather than yellow skin.', ar: 'انخفاض الألبومين يسبب وذمة بدلاً من جلد أصفر.' },
    ],
  },
  'q-L02-006-06': {
    vignette: { en: 'A breathless patient lips and nail beds look bluish.', ar: 'شفاه وأسرّة أظافر مريض ضيق النفس تبدو مزرقة.' },
    optionRationales: [
      { en: 'Pink warm nail beds with brisk refill suggest good oxygenation.', ar: 'أسرّة أظافر وردية دافئة بامتلاء سريع تشير لأكسجة جيدة.' },
      { en: 'Correct — bluish lips and nail beds reflect deoxygenated haemoglobin and hypoxia.', ar: 'صحيح — شفاه وأسرّة أظافر مزرقة تعكس هيموغلوبيناً غير مؤكسج ونقص أكسجة.' },
      { en: 'Moist membranes speak to hydration, not tissue oxygenation.', ar: 'أغشية رطبة تتكلم عن الترطيب لا أكسجة الأنسجة.' },
      { en: 'Elastic skin returning promptly indicates adequate hydration.', ar: 'جلد مرن يعود فوراً يشير لترطيب كاف.' },
    ],
  },
  'q-L02-006-07': {
    vignette: { en: 'A bedridden patient pressure injury risk score is high.', ar: 'درجة خطر إصابة ضغط مريض طريح فراش مرتفعة.' },
    optionRationales: [
      { en: 'Correct — regular repositioning, redistributing surface and nutrition review address the risk.', ar: 'صحيح — إعادة وضع منتظمة وسطح موزع للضغط ومراجعة تغذية تعالج الخطر.' },
      { en: 'Waiting a week invites pressure damage in high-risk skin.', ar: 'انتظار أسبوع يدعو ضرر ضغط في جلد عالي الخطر.' },
      { en: 'Firm massage over reddened bone can worsen tissue damage.', ar: 'تدليك قوي فوق عظم محمر قد يزيد ضرر النسيج.' },
      { en: 'Limiting fluids harms hydration and skin resilience.', ar: 'تقليل السوائل يضر الترطيب ومرونة الجلد.' },
    ],
  },
  'q-L02-006-08': {
    vignette: { en: 'A superficial partial-thickness burn re-covers itself without grafting.', ar: 'حرق سطحي جزئي السماكة يعيد تغطية نفسه دون ترقيع.' },
    optionRationales: [
      { en: 'Surviving vessels support healing; destroying them would prevent it.', ar: 'أوعية باقية تدعم الشفاء؛ تدميرها سيمنعه.' },
      { en: 'Dermis survives in this burn depth and is not replaced by fat.', ar: 'الأدمة تبقى في عمق الحرق هذا ولا تُستبدل بدهون.' },
      { en: 'Correct — epidermal cells regrow from surviving follicles and gland ducts.', ar: 'صحيح — خلايا البشرة تنمو مجدداً من بصيلات وقنوات غدد باقية.' },
      { en: 'Nerves sense injury; they do not resurface burned skin.', ar: 'الأعصاب تستشعر الإصابة؛ لا تعيد تغطية جلد محروق.' },
    ],
  },
  'q-L02-006-09': {
    vignette: { en: 'Pinched forearm skin stays tented in an older adult.', ar: 'جلد ساعد مقروص يبقى خيمياً في مسن.' },
    optionRationales: [
      { en: 'Correct — ageing skin loses elasticity, so tenting may not mean dehydration.', ar: 'صحيح — جلد الشيخوخة يفقد المرونة فقد لا يعني التخيم جفافاً.' },
      { en: 'Older adults dehydrate readily and often present atypically.', ar: 'المسنون يجفون بسهولة ويظهرون غالباً بشكل غير نمطي.' },
      { en: 'Skin turgor reflects fluid and elasticity, not potassium alone.', ar: 'مرونة الجلد تعكس السوائل والمرونة لا البوتاسيوم وحده.' },
      { en: 'Turgor is assessed in adults too, just interpreted cautiously.', ar: 'المرونة تُقيم في البالغين أيضاً لكن تُفسر بحذر.' },
    ],
  },
  'q-L02-006-10': {
    vignette: { en: 'A chronic lung disease patient fingertips look enlarged and clubbed.', ar: 'أطراف أصابع مريض مرض رئة مزمن تبدو متضخمة ومتعجرة.' },
    optionRationales: [
      { en: 'Vitamin D deficiency affects bone, not fingertip clubbing.', ar: 'نقص فيتامين D يؤثر على العظم لا تعجر الأصابع.' },
      { en: 'Acute skin infection causes redness and pain, not clubbing.', ar: 'عدوى جلد حادة تسبب احمراراً وألماً لا تعجراً.' },
      { en: 'Correct — clubbing develops over time with long-standing hypoxia.', ar: 'صحيح — التعجر يتطور مع الوقت بنقص أكسجة طويل الأمد.' },
      { en: 'Melanin changes pigmentation and never enlarges fingertips.', ar: 'الميلانين يغير التصبغ ولا يضخم أطراف الأصابع أبداً.' },
    ],
  },
  'q-L02-006-11': {
    vignette: { en: 'A sacral pressure injury stays wet from incontinence episodes.', ar: 'إصابة ضغط عجزية تبقى رطبة من نوبات سلس.' },
    optionRationales: [
      { en: 'Correct — offloading, moisture control, cleaning and nutrition together support healing.', ar: 'صحيح — تخفيف الحمل وضبط الرطوبة والتنظيف والتغذية معاً تدعم الشفاء.' },
      { en: 'Sealing and neglecting a wet wound invites maceration and infection.', ar: 'إغلاق جرح رطب وإهماله يدعو التعطن والعدوى.' },
      { en: 'Vigorous rubbing adds friction damage to fragile tissue.', ar: 'الفرك القوي يضيف ضرر احتكاك لنسيج هش.' },
      { en: 'Lying on the sacrum continues the pressure causing injury.', ar: 'الاستلقاء على العجز يستمر بالضغط المسبب للإصابة.' },
    ],
  },
  'q-L02-006-12': {
    vignette: { en: 'A surgical wound is red, warm, swollen and draining pus, with fever.', ar: 'جرح جراحي أحمر دافئ متورم يصرف قيحاً مع حمى.' },
    optionRationales: [
      { en: 'Waiting until tomorrow risks spreading surgical site infection.', ar: 'الانتظار حتى الغد يخاطر بانتشار عدوى موقع جراحي.' },
      { en: 'Warm compress and discharge abandon a likely infected wound.', ar: 'كمادة دافئة وخروج يتخليان عن جرح مصاب محتمل.' },
      { en: 'Removing all sutures at bedside is not the nurse first response.', ar: 'إزالة كل الغرز عند السرير ليست استجابة الممرضة الأولى.' },
      { en: 'Correct — vital signs, marked erythema margin and prompt reporting establish severity.', ar: 'صحيح — علامات حيوية وحد احمرار معلّم وإبلاغ فوري يحدد الشدة.' },
    ],
  },
  // quiz-NV-L02-007 — The Skeletal System: Bones, Joints and Movement
  'q-L02-007-01': {
    vignette: { en: 'Bone is constantly remodelled by cells building and removing matrix.', ar: 'العظم يعاد تشكيله باستمرار بخلايا تبني وتزيل المصفوفة.' },
    optionRationales: [
      { en: 'Correct — osteoclasts resorb bone matrix and release calcium.', ar: 'صحيح — ناقضات العظم تمتص مصفوفة العظم وتطلق الكالسيوم.' },
      { en: 'Osteoblasts lay down new bone matrix instead.', ar: 'بانيات العظم تضع مصفوفة عظم جديدة بدلاً من ذلك.' },
      { en: 'Chondrocytes maintain cartilage, not bone resorption.', ar: 'الخلايا الغضروفية تحافظ على الغضروف لا امتصاص العظم.' },
      { en: 'Fibroblasts produce collagen in connective tissues generally.', ar: 'الأرومات الليفية تنتج كولاجين في الأنسجة الضامة عموماً.' },
    ],
  },
  'q-L02-007-02': {
    vignette: { en: 'A marrow sample is taken from the sternum or pelvis.', ar: 'تؤخذ عينة نخاع من القص أو الحوض.' },
    optionRationales: [
      { en: 'Correct — adult red marrow persists in spongy flat bones like sternum.', ar: 'صحيح — نخاع أحمر بالغ يبقى في عظام مسطحة إسفنجية كالقص.' },
      { en: 'Long bone shafts contain yellow fatty marrow in adults.', ar: 'أعمدة العظام الطويلة تحوي نخاعاً أصفر دهنياً في البالغين.' },
      { en: 'Skull sutures are fibrous joints without marrow cavities.', ar: 'دروز الجمجمة مفاصل ليفية دون تجاويف نخاع.' },
      { en: 'Articular cartilage covers joint ends and makes no blood cells.', ar: 'الغضروف المفصلي يغطي نهايات المفاصل ولا يصنع خلايا دم.' },
    ],
  },
  'q-L02-007-03': {
    vignette: { en: 'A physiotherapist bends and straightens a patient knee joint.', ar: 'يثني معالج طبيعي مفصل ركبة مريض ويفرده.' },
    optionRationales: [
      { en: 'Ball-and-socket joints like hip allow movement in many planes.', ar: 'مفاصل كروية كالورك تسمح بحركة في مستويات كثيرة.' },
      { en: 'Pivot joints rotate, as at the neck and forearm.', ar: 'مفاصل محورية تدور كما في الرقبة والساعد.' },
      { en: 'Correct — the knee works mainly as a hinge for flexion and extension.', ar: 'صحيح — الركبة تعمل أساساً كمفصل رزي للثني والمد.' },
      { en: 'Fibrous sutures barely move, unlike the knee.', ar: 'الدروز الليفية بالكاد تتحرك بخلاف الركبة.' },
    ],
  },
  'q-L02-007-04': {
    vignette: { en: 'A spinal chart labels vertebrae from neck to lower back.', ar: 'مخطط عمود فقري يسمي الفقرات من الرقبة لأسفل الظهر.' },
    optionRationales: [
      { en: 'Twelve is the thoracic count, attached to ribs.', ar: 'اثنتا عشرة عدد الصدرية المرتبطة بالأضلاع.' },
      { en: 'Correct — seven cervical vertebrae form the neck region.', ar: 'صحيح — سبع فقرات عنقية تشكل منطقة الرقبة.' },
      { en: 'Five is the lumbar count in the lower back.', ar: 'خمس عدد القطنية في أسفل الظهر.' },
      { en: 'Four does not match any main spinal region count.', ar: 'أربع لا تطابق عدد أي منطقة عمود رئيسية.' },
    ],
  },
  'q-L02-007-05': {
    vignette: { en: 'A nurse asks a patient to raise the arm out sideways.', ar: 'تطلب ممرضة من مريض رفع ذراعه جانباً للخارج.' },
    optionRationales: [
      { en: 'Adduction brings the limb toward the body midline.', ar: 'التقريب يجلب الطرف نحو خط منتصف الجسم.' },
      { en: 'Flexion bends a joint, decreasing its angle.', ar: 'الثني يثني مفصلاً منقصاً زاويته.' },
      { en: 'Correct — abduction moves the arm away from the midline.', ar: 'صحيح — التبعيد يحرك الذراع بعيداً عن خط المنتصف.' },
      { en: 'Extension straightens a joint, increasing its angle.', ar: 'المد يفرد مفصلاً زائداً زاويته.' },
    ],
  },
  'q-L02-007-06': {
    vignette: { en: 'A postmenopausal woman asks how to protect thinning bones.', ar: 'تسأل امرأة بعد انقطاع الطمث كيف تحمي عظاماً رقيقة.' },
    optionRationales: [
      { en: 'Avoiding sunlight reduces vitamin D and weakens bone further.', ar: 'تجنب الشمس يقلل فيتامين D ويضعف العظم أكثر.' },
      { en: 'Avoiding exercise removes the loading that stimulates bone building.', ar: 'تجنب التمرين يزيل التحميل المحفز لبناء العظم.' },
      { en: 'Cutting protein deprives bone matrix of building material.', ar: 'تقليل البروتين يحرم مصفوفة العظم من مادة البناء.' },
      { en: 'Correct — calcium, vitamin D and weight-bearing exercise support bone density.', ar: 'صحيح — كالسيوم وفيتامين D وتمرين تحمل وزن تدعم كثافة العظم.' },
    ],
  },
  'q-L02-007-07': {
    vignette: { en: 'A casted fractured leg pain escalates despite analgesia, with tense swelling.', ar: 'ألم ساق مكسورة مجبسة يتصاعد رغم المسكن مع تورم متوتر.' },
    optionRationales: [
      { en: 'Pain out of proportion is not normal healing pain.', ar: 'ألم غير متناسب ليس ألم شفاء طبيعياً.' },
      { en: 'Correct — tense swelling with escalating pain suggests compartment syndrome emergency.', ar: 'صحيح — تورم متوتر مع ألم متصاعد يشير لطارئ متلازمة الحيز.' },
      { en: 'Osteoporosis weakens bone over years, not this acute picture.', ar: 'هشاشة العظم تضعف العظم عبر سنوات لا هذه الصورة الحادة.' },
      { en: 'Dehydration does not cause tense compartment swelling.', ar: 'الجفاف لا يسبب تورم حيز متوتراً.' },
    ],
  },
  'q-L02-007-08': {
    vignette: { en: 'A knee joint capsule contains lubricating fluid between bone ends.', ar: 'كبسولة مفصل ركبة تحوي سائلاً مزلقاً بين نهايتي عظم.' },
    optionRationales: [
      { en: 'Fused fibrous bones describe sutures with no movement.', ar: 'عظام ليفية ملتحمة تصف دروزاً بلا حركة.' },
      { en: 'Correct — cartilage-covered bone ends sit within a fluid-filled capsule.', ar: 'صحيح — نهايتا عظم مغطاتان بغضروف داخل كبسولة مليئة سائلاً.' },
      { en: 'Hyaline cartilage alone joining bones is a cartilaginous joint.', ar: 'غضروف زجاجي وحده يربط عظاماً مفصل غضروفي.' },
      { en: 'Synovial joints are reinforced by ligaments, not lacking them.', ar: 'مفاصل زليلية معززة بأربطة لا تفتقر لها.' },
    ],
  },
  'q-L02-007-09': {
    vignette: { en: 'After a fall an older adult leg looks shortened and turned outward.', ar: 'بعد سقوط تبدو ساق مسن قصيرة ومدارة للخارج.' },
    optionRationales: [
      { en: 'Shoulder dislocation affects the arm, not leg length.', ar: 'خلع كتف يؤثر على الذراع لا طول الساق.' },
      { en: 'An ankle sprain still usually allows some weight bearing.', ar: 'التواء كاحل يسمح عادة ببعض تحمل الوزن.' },
      { en: 'Correct — shortening with external rotation classically signals fractured neck of femur.', ar: 'صحيح — قصر مع دوران خارجي يشير كلاسيكياً لكسر عنق الفخذ.' },
      { en: 'Carpal tunnel syndrome affects wrist nerve sensation and grip.', ar: 'متلازمة النفق الرسغي تؤثر على إحساس عصب الرسغ والقبضة.' },
    ],
  },
  'q-L02-007-10': {
    vignette: { en: 'A smoker fracture callus forms slowly and frustrates recovery.', ar: 'دشبذ كسر مدخن يتكون ببطء ويحبط التعافي.' },
    optionRationales: [
      { en: 'Correct — nicotine vasoconstriction reduces blood supply and oxygen to fracture site.', ar: 'صحيح — تضيق أوعية النيكوتين يقلل إمداد الدم والأكسجين لموقع الكسر.' },
      { en: 'Vitamin D supports mineralisation rather than impairing callus.', ar: 'فيتامين D يدعم التمعدن بدلاً من إضعاف الدشبذ.' },
      { en: 'Advised gentle loading generally stimulates fracture healing.', ar: 'تحميل لطيف منصوح به يحفز شفاء الكسر عموماً.' },
      { en: 'Adequate protein supplies material for new tissue formation.', ar: 'بروتين كاف يوفر مادة لتكوين نسيج جديد.' },
    ],
  },
  'q-L02-007-11': {
    vignette: { en: 'After femoral surgery one foot turns cool, pale and numb.', ar: 'بعد جراحة فخذ تصبح قدم باردة شاحبة وخدرة.' },
    optionRationales: [
      { en: 'Mild incision bruising is expected after femoral surgery.', ar: 'كدمة شق خفيفة متوقعة بعد جراحة فخذ.' },
      { en: 'Mild thigh swelling commonly follows fracture and surgery.', ar: 'تورم فخذ خفيف يتبع الكسر والجراحة عادة.' },
      { en: 'Soreness on movement is expected during early recovery.', ar: 'ألم عند الحركة متوقع أثناء التعافي المبكر.' },
      { en: 'Correct — cool pale foot, weak pulse and numbness threaten limb viability.', ar: 'صحيح — قدم باردة شاحبة ونبض ضعيف وخدر تهدد حيوية الطرف.' },
    ],
  },
  'q-L02-007-12': {
    vignette: { en: 'Skull sutures barely move, while spinal discs absorb shock.', ar: 'دروز جمجمة بالكاد تتحرك بينما أقراص عمود تمتص الصدمات.' },
    optionRationales: [
      { en: 'Sutures are not freely movable synovial joints.', ar: 'الدروز ليست مفاصل زليلية حرة الحركة.' },
      { en: 'Hinge and pivot are synovial types, neither fits here.', ar: 'رزي ومحوري نوعان زليليان لا يناسب أيهما هنا.' },
      { en: 'This reverses both joint types in the question.', ar: 'هذا يعكس نوعي المفصل في السؤال.' },
      { en: 'Correct — sutures are fibrous and intervertebral discs are cartilaginous joints.', ar: 'صحيح — الدروز ليفية والأقراص بين الفقرات مفاصل غضروفية.' },
    ],
  },
  // quiz-NV-L02-008 — The Muscular System: Muscle Types and Contraction
  'q-L02-008-01': {
    vignette: { en: 'A patient deliberately contracts arm muscles to lift a weight.', ar: 'يقبض مريض عضلات ذراعه عمداً لرفع وزن.' },
    optionRationales: [
      { en: 'Smooth muscle is neither striated nor voluntary.', ar: 'العضلات الملساء ليست مخططة ولا إرادية.' },
      { en: 'Correct — skeletal muscle is striated and answers conscious motor commands.', ar: 'صحيح — العضلات الهيكلية مخططة وتستجيب لأوامر حركية واعية.' },
      { en: 'Cardiac muscle is striated but beats involuntarily.', ar: 'عضلة القلب مخططة لكنها تنبض لا إرادياً.' },
      { en: 'Visceral muscle is smooth muscle in organ walls, involuntary.', ar: 'العضلات الحشوية ملساء في جدران الأعضاء لا إرادية.' },
    ],
  },
  'q-L02-008-02': {
    vignette: { en: 'A muscle fibre receives a signal and begins to shorten.', ar: 'ليف عضلي يتلقى إشارة ويبدأ التقصير.' },
    optionRationales: [
      { en: 'Chloride movement helps stabilise membrane potential, not trigger contraction.', ar: 'حركة الكلوريد تساعد استقرار جهد الغشاء لا إثارة الانقباض.' },
      { en: 'Potassium leaving repolarises membranes after excitation.', ar: 'خروج البوتاسيوم يعيد استقطاب الأغشية بعد الإثارة.' },
      { en: 'Iron carries oxygen in haemoglobin, unrelated to fibre triggering.', ar: 'الحديد يحمل الأكسجين في الهيموغلوبين لا علاقة له بإثارة الليف.' },
      { en: 'Correct — calcium released inside the fibre uncovers actin binding sites.', ar: 'صحيح — كالسيوم مطلق داخل الليف يكشف مواقع ارتباط الأكتين.' },
    ],
  },
  'q-L02-008-03': {
    vignette: { en: 'A motor neuron terminal meets a skeletal muscle fibre.', ar: 'نهاية عصبون حركي تلتقي ليف عضلة هيكلية.' },
    optionRationales: [
      { en: 'Insulin is a pancreatic hormone, not a junction transmitter.', ar: 'الأنسولين هرمون بنكرياسي لا ناقل وصلة عصبية عضلية.' },
      { en: 'Dopamine acts mainly within brain pathways.', ar: 'الدوبامين يعمل أساساً داخل مسارات الدماغ.' },
      { en: 'Serotonin modulates mood and gut function mainly.', ar: 'السيروتونين يعدل المزاج ووظيفة الأمعاء أساساً.' },
      { en: 'Correct — acetylcholine binds muscle receptors and starts depolarisation there.', ar: 'صحيح — الأسيتيل كولين يرتبط بمستقبلات العضلات ويبدأ إزالة الاستقطاب هناك.' },
    ],
  },
  'q-L02-008-04': {
    vignette: { en: 'Sprinting muscles burn as oxygen supply falls behind demand.', ar: 'عضلات عدْو تحترق مع تأخر إمداد الأكسجين عن الطلب.' },
    optionRationales: [
      { en: 'Correct — anaerobic work produces lactic acid contributing to fatigue and burning.', ar: 'صحيح — عمل لا هوائي ينتج حمض لاكتيك يساهم في الإرهاق والاحتراق.' },
      { en: 'Urea is liver-processed protein waste excreted by kidneys.', ar: 'اليوريا فضلات بروتين معالجة كبدياً تفرزها الكلى.' },
      { en: 'Bilirubin comes from haemoglobin breakdown in the liver.', ar: 'البيليروبين يأتي من تفكك الهيموغلوبين في الكبد.' },
      { en: 'Glycogen is stored fuel consumed during exercise, not a byproduct.', ar: 'الغليكوجين وقود مخزن يُستهلك أثناء التمرين لا ناتج جانبي.' },
    ],
  },
  'q-L02-008-05': {
    vignette: { en: 'A nurse landmarks an intramuscular injection for an adult patient.', ar: 'تحدد ممرضة معالم حقنة عضلية لمريض بالغ.' },
    optionRationales: [
      { en: 'Dorsogluteal site risks sciatic nerve and major vessels.', ar: 'موقع الألوية الظهري يخاطر بالعصب الوركي وأوعية كبرى.' },
      { en: 'Correct — ventrogluteal muscle is thick and away from major nerves.', ar: 'صحيح — عضلة الألوية البطنية سميكة وبعيدة عن أعصاب كبرى.' },
      { en: 'Medial thigh contains important vessels and nerves nearby.', ar: 'الفخذ الإنسي يحوي أوعية وأعصاباً مهمة قريبة.' },
      { en: 'Posterior upper arm is not the preferred large-volume site.', ar: 'الذراع العلوية الخلفية ليست موقع الحجم الكبير المفضل.' },
    ],
  },
  'q-L02-008-06': {
    vignette: { en: 'A statin patient reports severe aches and dark brown urine.', ar: 'مريض ستاتين يبلغ آلاماً شديدة وبولاً بنياً داكناً.' },
    optionRationales: [
      { en: 'Reassurance risks missing muscle breakdown injuring kidneys.', ar: 'الطمأنة تخاطر بتفويت تفكك عضلات يؤذي الكلى.' },
      { en: 'Correct — severe aches with dark urine suggest rhabdomyolysis needing prompt report.', ar: 'صحيح — آلام شديدة مع بول داكن تشير لانحلال عضلات يحتاج إبلاغاً فورياً.' },
      { en: 'Increasing the drug would worsen suspected muscle injury.', ar: 'زيادة الدواء ستزيد إصابة عضلات مشتبهة سوءاً.' },
      { en: 'Hot baths alone ignore a potentially serious adverse effect.', ar: 'حمامات ساخنة وحدها تتجاهل أثراً ضاراً خطيراً محتملاً.' },
    ],
  },
  'q-L02-008-07': {
    vignette: { en: 'Hours after death, limbs stiffen and resist movement.', ar: 'بعد ساعات من الموت تتصلب الأطراف وتقاوم الحركة.' },
    optionRationales: [
      { en: 'Transmitter release stops after death rather than excess.', ar: 'إطلاق الناقل يتوقف بعد الموت بدلاً من الإفراط.' },
      { en: 'Calcium pumping fails without ATP, so calcium stays available.', ar: 'ضخ الكالسيوم يفشل دون ATP فيبقى الكالسيوم متاحاً.' },
      { en: 'Correct — ATP depletion locks myosin heads onto actin filaments.', ar: 'صحيح — استنفاد ATP يقفل رؤوس الميوسين على خيوط الأكتين.' },
      { en: 'Lactic acid does not dissolve filaments to cause stiffness.', ar: 'حمض اللاكتيك لا يذيب الخيوط ليسبب التصلب.' },
    ],
  },
  'q-L02-008-08': {
    vignette: { en: 'Eyelids droop and weakness grows with repeated effort, easing with rest.', ar: 'تتدلى الجفون ويزداد الضعف مع جهد متكرر ويخف بالراحة.' },
    optionRationales: [
      { en: 'Correct — fatigable weakness with ptosis fits myasthenia gravis receptor loss.', ar: 'صحيح — ضعف قابل للإرهاق مع تدلي جفن يناسب فقد مستقبلات الوهن العضلي.' },
      { en: 'Osteoporosis thins bone and never causes drooping eyelids.', ar: 'هشاشة العظم ترقق العظم ولا تسبب تدلي جفون أبداً.' },
      { en: 'Hypothyroidism causes slowness and weight gain, not fatigable ptosis.', ar: 'قصور الدرقية يسبب بطئاً وزيادة وزن لا تدلياً قابلاً للإرهاق.' },
      { en: 'Plantar fasciitis causes heel pain on walking.', ar: 'التهاب اللفافة الأخمصية يسبب ألم كعب عند المشي.' },
    ],
  },
  'q-L02-008-09': {
    vignette: { en: 'A bed-rest patient practises limb exercises with the nurse.', ar: 'مريض راحة سرير يمارس تمارين أطراف مع الممرضة.' },
    optionRationales: [
      { en: 'Movement clears lactate; it does not raise it permanently.', ar: 'الحركة تزيل اللاكتات؛ لا ترفعه دائماً.' },
      { en: 'Unused muscles weaken and waste rather than gaining strength.', ar: 'عضلات غير مستخدمة تضعف وتضمر بدلاً من اكتساب قوة.' },
      { en: 'Exercise restores capacity; ATP stores are replenished, not permanently lowered.', ar: 'التمرين يستعيد القدرة؛ مخازن ATP تُعوض لا تنخفض دائماً.' },
      { en: 'Correct — movement prevents atrophy, contractures and venous stasis from disuse.', ar: 'صحيح — الحركة تمنع الضمور والتقلصات وركود الوريد من عدم الاستخدام.' },
    ],
  },
  'q-L02-008-10': {
    vignette: { en: 'A diuretic patient has leg cramps and low potassium result.', ar: 'مريض مدر بول لديه تشنجات ساق ونتيجة بوتاسيوم منخفضة.' },
    optionRationales: [
      { en: 'Correct — prescribed replacement with ECG and level monitoring treats hypokalaemia safely.', ar: 'صحيح — تعويض موصوف مع مراقبة تخطيط قلب ومستوى يعالج نقص البوتاسيوم بأمان.' },
      { en: 'Removing dietary potassium would deepen the deficit further.', ar: 'إزالة بوتاسيوم الغذاء ستعمق النقص أكثر.' },
      { en: 'Withholding fluids does not correct potassium or cramps.', ar: 'حجب السوائل لا يصحح البوتاسيوم أو التشنجات.' },
      { en: 'Ice on legs ignores cardiac arrhythmia risk from hypokalaemia.', ar: 'ثلج على الساقين يتجاهل خطر اضطراب قلب من نقص البوتاسيوم.' },
    ],
  },
  'q-L02-008-11': {
    vignette: { en: 'A surgical patient receives a neuromuscular blocking drug.', ar: 'مريض جراحي يتلقى دواء حاصراً عصبياً عضلياً.' },
    optionRationales: [
      { en: 'Urine output alone misses paralysed breathing muscles.', ar: 'إخراج بول وحده يفوت عضلات تنفس مشلولة.' },
      { en: 'Skin colour alone cannot confirm ventilation is adequate.', ar: 'لون جلد وحده لا يؤكد كفاية التهوية.' },
      { en: 'Correct — airway and ventilation need support until muscle function recovers.', ar: 'صحيح — مجرى الهواء والتهوية يحتاجان دعماً حتى تعود وظيفة العضلات.' },
      { en: 'Glucose monitoring does not address respiratory paralysis.', ar: 'مراقبة السكر لا تعالج شلل التنفس.' },
    ],
  },
  'q-L02-008-12': {
    vignette: { en: 'Blood vessel walls narrow and relax without conscious effort.', ar: 'جدران أوعية دموية تضيق وترتخي دون جهد واع.' },
    optionRationales: [
      { en: 'Striated bone-attached muscle describes skeletal muscle instead.', ar: 'عضلات مخططة مرتبطة بعظم تصف الهيكلية بدلاً من ذلك.' },
      { en: 'Intercalated discs belong uniquely to cardiac muscle.', ar: 'الأقراص البينية تخص عضلة القلب فريداً.' },
      { en: 'Correct — smooth muscle lines vessels and hollow organs, working involuntarily.', ar: 'صحيح — العضلات الملساء تبطن الأوعية والأعضاء المجوفة وتعمل لا إرادياً.' },
      { en: 'Conscious motor neurons command skeletal, not smooth, muscle.', ar: 'عصبونات حركية واعية تأمر الهيكلية لا الملساء.' },
    ],
  },
  // quiz-NV-L02-009 — The Nervous System: Organisation and Divisions
  'q-L02-009-01': {
    vignette: { en: 'A diagram separates central from peripheral nervous structures.', ar: 'رسم يفصل بنى عصبية مركزية عن محيطية.' },
    optionRationales: [
      { en: 'Cranial and spinal nerves belong to the peripheral system.', ar: 'أعصاب قحفية وشوكية تنتمي للجهاز المحيطي.' },
      { en: 'Correct — brain and spinal cord together form the central nervous system.', ar: 'صحيح — الدماغ والحبل الشوكي معاً يشكلان الجهاز العصبي المركزي.' },
      { en: 'Autonomic ganglia sit outside the central nervous system.', ar: 'عقد ذاتية تقع خارج الجهاز العصبي المركزي.' },
      { en: 'Receptors and muscles are peripheral input and effector structures.', ar: 'مستقبلات وعضلات بنى إدخال ومؤثر محيطية.' },
    ],
  },
  'q-L02-009-02': {
    vignette: { en: 'A patient voluntarily flexes an elbow on request.', ar: 'يثني مريض كوعه إرادياً عند الطلب.' },
    optionRationales: [
      { en: 'Autonomic division controls glands and smooth muscle automatically.', ar: 'القسم الذاتي يتحكم بالغدد والعضلات الملساء تلقائياً.' },
      { en: 'Enteric division governs gut activity largely independently.', ar: 'القسم المعوي يحكم نشاط الأمعاء مستقلاً إلى حد كبير.' },
      { en: 'Correct — somatic motor pathways carry conscious commands to skeletal muscle.', ar: 'صحيح — مسارات حركية جسدية تحمل أوامر واعية لعضلات هيكلية.' },
      { en: 'Sympathetic division is autonomic fight-or-flight control.', ar: 'القسم الودي تحكم ذاتي للكر أو الفر.' },
    ],
  },
  'q-L02-009-03': {
    vignette: { en: 'A comatose patient scores lowest on every coma scale component.', ar: 'مريض غيبوبة يسجل أدنى درجة في كل مكون مقياس غيبوبة.' },
    optionRationales: [
      { en: 'Zero is impossible because each component scores at least one.', ar: 'صفر مستحيل لأن كل مكون يسجل واحداً على الأقل.' },
      { en: 'Correct — three components scoring one each give a minimum total of three.', ar: 'صحيح — ثلاثة مكونات تسجل واحداً لكل تعطي حداً أدنى مجموعاً ثلاثة.' },
      { en: 'One would require components scoring below their minimum.', ar: 'واحد سيتطلب مكونات تسجل دون حدها الأدنى.' },
      { en: 'Five is above the true minimum total score.', ar: 'خمسة فوق الحد الأدنى الحقيقي للمجموع.' },
    ],
  },
  'q-L02-009-04': {
    vignette: { en: 'Fluid cushions the brain inside the skull and spinal canal.', ar: 'سائل يوسد الدماغ داخل الجمجمة والقناة الشوكية.' },
    optionRationales: [
      { en: 'Lymph drains tissues and does not surround the cord.', ar: 'اللمف يصرف الأنسجة ولا يحيط بالحبل.' },
      { en: 'Synovial fluid lubricates joints, not the nervous system.', ar: 'سائل زليلي يزلق المفاصل لا الجهاز العصبي.' },
      { en: 'Plasma is the liquid part of blood within vessels.', ar: 'البلازما الجزء السائل من الدم داخل الأوعية.' },
      { en: 'Correct — cerebrospinal fluid circulates around brain and cord as cushioning.', ar: 'صحيح — سائل دماغي شوكي يدور حول الدماغ والحبل كتوسيد.' },
    ],
  },
  'q-L02-009-05': {
    vignette: { en: 'A head-injured patient becomes restless and less responsive.', ar: 'مريض إصابة رأس يصبح قلقاً وأقل استجابة.' },
    optionRationales: [
      { en: 'Correct — declining consciousness is earliest sensitive sign of rising intracranial pressure.', ar: 'صحيح — انخفاض الوعي أبكر علامة حساسة لارتفاع ضغط داخل الجمجمة.' },
      { en: 'Irregular breathing is a late brainstem compression sign.', ar: 'تنفس غير منتظم علامة متأخرة لانضغاط جذع الدماغ.' },
      { en: 'Bradycardia belongs to late Cushing response, not earliest warning.', ar: 'بطء القلب ينتمي لاستجابة كوشينغ المتأخرة لا أبكر تحذير.' },
      { en: 'Widening pulse pressure is also a late pressure sign.', ar: 'اتساع ضغط النبض علامة ضغط متأخرة أيضاً.' },
    ],
  },
  'q-L02-009-06': {
    vignette: { en: 'Fever, severe headache, stiff neck and light avoidance appear together.', ar: 'حمى وصداع شديد وتيبس رقبة وتجنب ضوء تظهر معاً.' },
    optionRationales: [
      { en: 'Analgesia and waiting risk delayed meningitis treatment.', ar: 'مسكن وانتظار يخاطران بتأخير علاج التهاب سحايا.' },
      { en: 'Fluids and rest alone cannot treat suspected bacterial meningitis.', ar: 'سوائل وراحة وحدها لا تعالج التهاب سحايا بكتيرياً مشتبهاً.' },
      { en: 'Correct — droplet precautions and urgent notification address suspected meningitis safely.', ar: 'صحيح — احتياطات رذاذ وإبلاغ عاجل يعالجان التهاب سحايا مشتبهاً بأمان.' },
      { en: 'Bright light worsens photophobia and adds no diagnostic value.', ar: 'ضوء ساطع يزيد رهاب الضوء ولا يضيف قيمة تشخيصية.' },
    ],
  },
  'q-L02-009-07': {
    vignette: { en: 'A prescribed antibiotic cannot cross into cerebrospinal fluid.', ar: 'مضاد حيوي موصوف لا يستطيع العبور لسائل دماغي شوكي.' },
    optionRationales: [
      { en: 'The barrier restricts drug entry rather than increasing absorption.', ar: 'الحاجز يقيد دخول الدواء بدلاً من زيادة الامتصاص.' },
      { en: 'Slow excretion would help levels, not explain treatment failure.', ar: 'إخراج بطيء سيساعد المستويات لا يفسر فشل علاج.' },
      { en: 'Meninges do not destroy all antibiotics reaching them.', ar: 'السحايا لا تدمر كل مضادات حيوية تصلها.' },
      { en: 'Correct — without crossing, drug cannot reach therapeutic levels in CSF.', ar: 'صحيح — دون عبور لا يصل الدواء لمستويات علاجية في السائل الدماغي الشوكي.' },
    ],
  },
  'q-L02-009-08': {
    vignette: { en: 'A reflex withdraws a hand instantly, while hormones act over hours.', ar: 'منعكس يسحب يداً فوراً بينما هرمونات تعمل عبر ساعات.' },
    optionRationales: [
      { en: 'This reverses both speeds and durations of control systems.', ar: 'هذا يعكس سرعتي ومدتي نظامي التحكم.' },
      { en: 'Correct — nervous control is fast and brief; hormonal slower and longer.', ar: 'صحيح — تحكم عصبي سريع وقصير؛ هرموني أبطأ وأطول.' },
      { en: 'Hormones travel in blood, never along axons.', ar: 'هرمونات تسافر في الدم لا على محاور أبداً.' },
      { en: 'Millisecond neural signals and hour-long hormones differ greatly.', ar: 'إشارات عصبية بميلي ثانية وهرمونات بساعات تختلف كثيراً.' },
    ],
  },
  'q-L02-009-09': {
    vignette: { en: 'After head injury one pupil is dilated and does not react.', ar: 'بعد إصابة رأس حدقة واحدة متسعة ولا تتفاعل.' },
    optionRationales: [
      { en: 'Correct — third nerve compression from rising pressure or herniation is likely.', ar: 'صحيح — انضغاط عصب ثالث من ضغط مرتفع أو انفتاق محتمل.' },
      { en: 'A fixed dilated pupil after trauma is never a normal variant.', ar: 'حدقة ثابتة متسعة بعد صدمة ليست متغيراً طبيعياً أبداً.' },
      { en: 'Oxygen does not cause unilateral fixed pupil dilation.', ar: 'الأكسجين لا يسبب اتساع حدقة ثابتاً أحادي الجانب.' },
      { en: 'Dehydration does not compress one oculomotor nerve.', ar: 'الجفاف لا يضغط عصباً محركاً للعين واحداً.' },
    ],
  },
  'q-L02-009-10': {
    vignette: { en: 'Coma score drops several points within an hour after a fall.', ar: 'تنخفض درجة غيبوبة نقاطاً عدة خلال ساعة بعد سقوط.' },
    optionRationales: [
      { en: 'Sedation masks deterioration and may depress breathing further.', ar: 'تخدير يخفي التدهور وقد يكبت التنفس أكثر.' },
      { en: 'Waiting for routine round delays emergency brain injury care.', ar: 'انتظار جولة روتينية يؤخر رعاية إصابة دماغ طارئة.' },
      { en: 'Correct — protect airway, check glucose and vitals, and escalate urgently.', ar: 'صحيح — احم مجرى الهواء وافحص السكر والعلامات وصعّد عاجلاً.' },
      { en: 'Lying flat may raise intracranial pressure further.', ar: 'استلقاء مسطح قد يرفع ضغط داخل الجمجمة أكثر.' },
    ],
  },
  'q-L02-009-11': {
    vignette: { en: 'Pressure rises, pulse slows and breathing turns irregular after head injury.', ar: 'يرتفع الضغط ويبطأ النبض ويصبح التنفس غير منتظم بعد إصابة رأس.' },
    optionRationales: [
      { en: 'Correct — this Cushing triad signals critically raised pressure needing emergency intervention.', ar: 'صحيح — ثلاثي كوشينغ هذا يشير لضغط مرتفع حرجاً يحتاج تدخلاً طارئاً.' },
      { en: 'Pain does not produce this combined brainstem pattern.', ar: 'ألم لا ينتج هذا النمط الجذعي المشترك.' },
      { en: 'Sedating expected findings would hide imminent herniation.', ar: 'تخدير نتائج متوقعة سيخفي انفتاقاً وشيكاً.' },
      { en: 'These are deterioration signs, never recovery signs.', ar: 'هذه علامات تدهور لا علامات تعاف أبداً.' },
    ],
  },
  'q-L02-009-12': {
    vignette: { en: 'A nurse asks day, place and reason for admission.', ar: 'تسأل ممرضة عن اليوم والمكان وسبب الدخول.' },
    optionRationales: [
      { en: 'Muscle strength is tested by movement against resistance.', ar: 'قوة عضلات تُفحص بحركة ضد مقاومة.' },
      { en: 'Cranial nerves need specific eye, face and tongue tests.', ar: 'أعصاب قحفية تحتاج فحوص عين ووجه ولسان محددة.' },
      { en: 'Reflex arcs are tested with tendon taps.', ar: 'أقواس منعكس تُفحص بطرق أوتار.' },
      { en: 'Correct — orientation questions assess cognition within level of consciousness.', ar: 'صحيح — أسئلة توجه تقيم إدراكاً ضمن مستوى الوعي.' },
    ],
  },
  // quiz-NV-L02-010 — Neurons, Synapses and Nerve Impulse Transmission
  'q-L02-010-01': {
    vignette: { en: 'Signals arrive at a neuron from neighbouring cells.', ar: 'تصل إشارات لعصبون من خلايا مجاورة.' },
    optionRationales: [
      { en: 'Correct — branched dendrites receive incoming signals from other cells.', ar: 'صحيح — تغصنات متفرعة تتلقى إشارات واردة من خلايا أخرى.' },
      { en: 'Axon terminals send output onward to next cells.', ar: 'نهايات محور ترسل مخرجات للخلايا التالية.' },
      { en: 'Myelin insulates axons and receives no signals.', ar: 'الميالين يعزل محاور ولا يتلقى إشارات.' },
      { en: 'Nodes of Ranvier are gaps where impulses regenerate.', ar: 'عقد رانفييه فجوات تتجدد عندها الإشارات.' },
    ],
  },
  'q-L02-010-02': {
    vignette: { en: 'A neuron membrane suddenly becomes less negative inside.', ar: 'غشاء عصبون يصبح فجأة أقل سلبية بالداخل.' },
    optionRationales: [
      { en: 'Potassium leaves during repolarisation, restoring negative interior.', ar: 'بوتاسيوم يخرج أثناء إعادة الاستقطاب مستعيداً داخلاً سلبياً.' },
      { en: 'Chloride movement generally stabilises or inhibits excitation.', ar: 'حركة كلوريد تستقر أو تثبط الإثارة عموماً.' },
      { en: 'Calcium entry matters at terminals, not main depolarising rush.', ar: 'دخول كالسيوم يهم عند النهايات لا اندفاع إزالة الاستقطاب الرئيسي.' },
      { en: 'Correct — sodium rushes in through voltage-gated channels during depolarisation.', ar: 'صحيح — صوديوم يندفع داخلاً عبر قنوات مبوبة بالجهد أثناء إزالة الاستقطاب.' },
    ],
  },
  'q-L02-010-03': {
    vignette: { en: 'Impulses jump quickly along a myelinated nerve fibre.', ar: 'تقفز إشارات بسرعة على ليف عصبي مميالين.' },
    optionRationales: [
      { en: 'Neurotransmitter is stored in synaptic vesicles, not myelin.', ar: 'ناقل عصبي مخزن في حويصلات مشبكية لا ميالين.' },
      { en: 'Correct — myelin insulation speeds conduction between nodes of Ranvier.', ar: 'صحيح — عزل ميالين يسرع توصيلاً بين عقد رانفييه.' },
      { en: 'ATP production belongs to mitochondria within cells.', ar: 'إنتاج ATP يخص ميتوكوندريا داخل خلايا.' },
      { en: 'Pain detection occurs at free nerve endings, not sheaths.', ar: 'اكتشاف ألم يحدث عند نهايات عصبية حرة لا أغماد.' },
    ],
  },
  'q-L02-010-04': {
    vignette: { en: 'Brain circuits need braking as well as excitation to stay balanced.', ar: 'دوائر دماغ تحتاج كبحاً كما إثارة لتبقى متوازنة.' },
    optionRationales: [
      { en: 'Glutamate is the main excitatory transmitter of the brain.', ar: 'غلوتامات الناقل المثير الرئيسي للدماغ.' },
      { en: 'Acetylcholine excites muscle and modulates brain arousal.', ar: 'أسيتيل كولين يثير عضلات ويعدل يقظة دماغ.' },
      { en: 'Correct — GABA is the principal inhibitory transmitter reducing neuronal excitability.', ar: 'صحيح — GABA الناقل المثبط الرئيسي مقللاً إثارة عصبونات.' },
      { en: 'Noradrenaline mainly arouses and prepares fight-or-flight responses.', ar: 'نورأدرينالين يوقظ أساساً ويحضر استجابات كر أو فر.' },
    ],
  },
  'q-L02-010-05': {
    vignette: { en: 'Diabetic feet have been numb for years without pain warning.', ar: 'أقدام سكري خدرة لسنوات دون تحذير ألم.' },
    optionRationales: [
      { en: 'Hot soaking risks burns that numb feet cannot feel.', ar: 'نقع ساخن يخاطر بحروق لا تشعر بها أقدام خدرة.' },
      { en: 'Barefoot walking invites unnoticed cuts and ulceration.', ar: 'مشي حافياً يدعو جروحاً غير ملحوظة وتقرحاً.' },
      { en: 'Correct — daily inspection and protective footwear catch injury early.', ar: 'صحيح — فحص يومي وأحذية واقية تلتقط إصابة مبكراً.' },
      { en: 'Razor corn cutting risks wounds that heal poorly.', ar: 'قطع مسامير بموس يخاطر بجروح تلتئم بضعف.' },
    ],
  },
  'q-L02-010-06': {
    vignette: { en: 'A dentist numbs a tooth before starting a filling.', ar: 'طبيب أسنان يخدر سناً قبل بدء حشو.' },
    optionRationales: [
      { en: 'Dendrites remain intact; anaesthesia is temporary and reversible.', ar: 'تغصنات تبقى سليمة؛ تخدير مؤقت وقابل للعكس.' },
      { en: 'Correct — blocking sodium channels prevents pain impulses being generated.', ar: 'صحيح — منع قنوات صوديوم يمنع توليد إشارات ألم.' },
      { en: 'Blood potassium is unchanged by local dental anaesthetic.', ar: 'بوتاسيوم دم لا يتغير بمخدر أسنان موضعي.' },
      { en: 'Myelin thickness does not increase after lidocaine injection.', ar: 'سماكة ميالين لا تزيد بعد حقن ليدوكائين.' },
    ],
  },
  'q-L02-010-07': {
    vignette: { en: 'A depression patient takes a selective serotonin reuptake inhibitor.', ar: 'مريض اكتئاب يأخذ مثبط استرداد سيروتونين انتقائياً.' },
    optionRationales: [
      { en: 'Receptors remain; signalling through them is enhanced over time.', ar: 'مستقبلات تبقى؛ إشارة عبرها تتعزز مع الوقت.' },
      { en: 'Correct — blocking reuptake leaves more serotonin in the synaptic cleft.', ar: 'صحيح — منع استرداد يترك سيروتونين أكثر في شق مشبكي.' },
      { en: 'Acetylcholine release is not this drug mechanism.', ar: 'إطلاق أسيتيل كولين ليس آلية هذا الدواء.' },
      { en: 'Muscle calcium channels are unrelated to antidepressant action.', ar: 'قنوات كالسيوم عضلات لا علاقة لها بفعل مضاد اكتئاب.' },
    ],
  },
  'q-L02-010-08': {
    vignette: { en: 'Severe hyperkalaemia threatens heart rhythm and nerve excitability.', ar: 'فرط بوتاسيوم شديد يهدد إيقاع قلب وإثارة أعصاب.' },
    optionRationales: [
      { en: 'Correct — high extracellular potassium alters resting potential and membrane excitability.', ar: 'صحيح — بوتاسيوم خارج خلوي مرتفع يغير جهد راحة وإثارة غشاء.' },
      { en: 'Myelin production is not increased by potassium excess.', ar: 'إنتاج ميالين لا يزيد بفرط بوتاسيوم.' },
      { en: 'Bone calcium absorption is not the acute danger here.', ar: 'امتصاص كالسيوم عظم ليس خطراً حاداً هنا.' },
      { en: 'Golgi apparatus function is unrelated to potassium effects.', ar: 'وظيفة جهاز غولجي لا علاقة لها بتأثيرات بوتاسيوم.' },
    ],
  },
  'q-L02-010-09': {
    vignette: { en: 'Weakness climbs from feet upward in Guillain-Barre syndrome.', ar: 'ضعف يصعد من قدمين لأعلى في متلازمة غيلان باريه.' },
    optionRationales: [
      { en: 'Skin turgor says nothing about respiratory muscle failure.', ar: 'مرونة جلد لا تقول شيئاً عن فشل عضلات تنفس.' },
      { en: 'Glucose alone misses ascending paralysis reaching diaphragm.', ar: 'سكر وحده يفوت شللاً صاعداً يصل حجاباً حاجزاً.' },
      { en: 'Correct — respiratory function and vital capacity warn of ventilatory failure.', ar: 'صحيح — وظيفة تنفس وسعة حيوية تحذران من فشل تهوية.' },
      { en: 'Urine concentration does not track breathing muscle strength.', ar: 'تركيز بول لا يتتبع قوة عضلات تنفس.' },
    ],
  },
  'q-L02-010-10': {
    vignette: { en: 'Neostigmine is given to reverse surgical muscle relaxation.', ar: 'يُعطى نيوستيغمين لعكس ارتخاء عضلات جراحي.' },
    optionRationales: [
      { en: 'Myelin remains intact during reversal of blockade.', ar: 'ميالين يبقى سليماً أثناء عكس حصر.' },
      { en: 'Blocking receptors would deepen paralysis, not reverse it.', ar: 'منع مستقبلات سيعمق شللاً لا يعكسه.' },
      { en: 'Sodium channel closure is local anaesthetic action, not reversal.', ar: 'إغلاق قنوات صوديوم فعل مخدر موضعي لا عكس.' },
      { en: 'Correct — inhibiting acetylcholine breakdown leaves more transmitter at the junction.', ar: 'صحيح — تثبيط تفكك أسيتيل كولين يترك ناقلاً أكثر عند وصلة.' },
    ],
  },
  'q-L02-010-11': {
    vignette: { en: 'Multiple sclerosis symptoms worsen temporarily in a hot bath.', ar: 'أعراض تصلب متعدد تسوء مؤقتاً في حمام ساخن.' },
    optionRationales: [
      { en: 'Heat impairs demyelinated conduction rather than strengthening synapses.', ar: 'حرارة تضعف توصيلاً منزوع ميالين بدلاً من تقوية مشابك.' },
      { en: 'Heat does not rebuild myelin sheaths.', ar: 'حرارة لا تعيد بناء أغماد ميالين.' },
      { en: 'GABA changes do not explain heat-related worsening.', ar: 'تغيرات GABA لا تفسر سوءاً مرتبطاً بحرارة.' },
      { en: 'Correct — raised temperature further blocks conduction through demyelinated axons.', ar: 'صحيح — حرارة مرتفعة تمنع أكثر توصيلاً عبر محاور منزوعة ميالين.' },
    ],
  },
  'q-L02-010-12': {
    vignette: { en: 'On lidocaine infusion a patient grows drowsy with mouth numbness.', ar: 'على تسريب ليدوكائين يصبح مريض نعساناً بخدر فم.' },
    optionRationales: [
      { en: 'Correct — pausing infusion and notifying provider addresses possible systemic toxicity.', ar: 'صحيح — إيقاف تسريب وإبلاغ مقدم يعالج سمية جهازية محتملة.' },
      { en: 'Increasing rate would raise levels toward seizures and arrhythmias.', ar: 'زيادة معدل سترفع مستويات نحو نوبات واضطرابات إيقاع.' },
      { en: 'Caffeine does not treat local anaesthetic toxicity.', ar: 'كافيين لا يعالج سمية مخدر موضعي.' },
      { en: 'Documenting and continuing lets toxicity progress unchecked.', ar: 'توثيق واستمرار يترك سمية تتقدم دون ضبط.' },
    ],
  },
};
