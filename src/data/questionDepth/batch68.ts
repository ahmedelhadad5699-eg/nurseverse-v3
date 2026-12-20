/**
 * Question depth, batch 68 — quiz-NV-L07-021 (Enteral Feeding:
 * Gastrostomy Tube Care and Feeding), quiz-NV-L07-022 (Enteral Feeding:
 * Complications, Monitoring and Troubleshooting), quiz-NV-L07-023
 * (Parenteral Nutrition: Indications and Basic Principles),
 * quiz-NV-L07-024 (Parenteral Nutrition: Nursing Care and Complication
 * Prevention), quiz-NV-L07-025 (Fluid Balance: Intake, Output and Daily
 * Weights) and quiz-NV-L07-026 (Dehydration: Causes, Assessment and
 * Nursing Management).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH68_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L07-021 — Enteral Feeding: Gastrostomy Tube Care and Feeding
  'q-L07-021-01': {
    vignette: { en: 'A family asks what the letters on the feeding plan actually mean.', ar: 'عائلة تسأل عما تعنيه الحروف المكتوبة في خطة التغذية فعلاً.' },
    optionRationales: [
      { en: 'Peripheral suggests a limb vein, yet this tube enters the stomach directly.', ar: 'طرفي يوحي بوريد طرف، لكن هذه الأنبوبة تدخل المعدة مباشرة.' },
      { en: 'Correct — through the skin into the stomach, guided by an endoscope inside.', ar: 'صحيح — عبر الجلد إلى المعدة، بتوجيه منظار داخلي أثناء الإدخال.' },
      { en: 'No pressure gauge is involved; feeding pressure is never measured this way.', ar: 'لا يوجد مقياس ضغط؛ ضغط التغذية لا يُقاس بهذه الطريقة أبداً.' },
      { en: 'A guidewire may assist placement, but it is not what the name describes.', ar: 'سلك توجيه قد يساعد الإدخال، لكنه ليس ما يصفه الاسم.' },
    ],
  },
  'q-L07-021-02': {
    vignette: { en: 'During morning care the skin around a gastrostomy looks angry and wet.', ar: 'أثناء رعاية الصباح يبدو الجلد حول فغر المعدة ملتهباً ورطباً.' },
    optionRationales: [
      { en: 'Dry intact skin is reassuring and points away from active infection.', ar: 'جلد جاف سليم مطمئن ويشير بعيداً عن عدوى نشطة حالياً.' },
      { en: 'A clean dressing suggests the site is settling, not deteriorating.', ar: 'ضمادة نظيفة توحي بأن الموضع يستقر، لا أنه يتدهور.' },
      { en: 'Correct — spreading redness with pus signals bacterial invasion needing prompt review.', ar: 'صحيح — احمرار منتشر مع صديد يشير لغزو بكتيري يحتاج مراجعة عاجلة.' },
      { en: 'A slight tan is skin colour change, not an inflammatory warning sign.', ar: 'اسمرار بسيط تغير لون جلد، لا علامة تحذير التهابية مقلقة.' },
    ],
  },
  'q-L07-021-03': {
    vignette: { en: 'A bolus feed finishes and the patient asks to lie flat for a nap.', ar: 'تنتهي تغذية بالدفعات ويطلب المريض الاستلقاء مسطحاً لقيلولة قصيرة.' },
    optionRationales: [
      { en: 'Lying flat straight after feeding invites reflux toward the airway.', ar: 'الاستلقاء المسطح مباشرة بعد التغذية يدعو الارتجاع نحو مجرى الهواء.' },
      { en: 'Head-down positioning worsens reflux and raises aspiration danger further.', ar: 'وضع الرأس لأسفل يفاقم الارتجاع ويرفع خطر الشفط أكثر.' },
      { en: 'Side-lying alone does not use gravity to keep feed in the stomach.', ar: 'الاستلقاء الجانبي وحده لا يستخدم الجاذبية لإبقاء الغذاء بالمعدة.' },
      { en: 'Correct — staying upright lets gravity hold feed down and protect the airway.', ar: 'صحيح — البقاء منتصباً يترك الجاذبية تبقي الغذاء أسفل وتحمي الهواء.' },
    ],
  },
  'q-L07-021-04': {
    vignette: { en: 'The syringe is empty and the nurse reaches to disconnect it from the tube.', ar: 'المحقنة فارغة وتمتد يد الممرضة لفصلها عن أنبوبة التغذية الآن.' },
    optionRationales: [
      { en: 'Correct — clamping first stops feed leaking back and air entering the tube.', ar: 'صحيح — الإغلاق أولاً يوقف تسرب الغذاء للخلف ودخول الهواء للأنبوبة.' },
      { en: 'Pulling firmly can dislodge the tube and traumatise the stoma tract.', ar: 'السحب بقوة قد يخلع الأنبوبة ويصدم مسار الفغر الجلدي.' },
      { en: 'Air flushing adds gas to the stomach and causes bloating discomfort.', ar: 'الدفع بالهواء يضيف غازاً للمعدة ويسبب انتفاخاً وعدم راحة.' },
      { en: 'An open tube leaks gastric contents onto skin and bedding quickly.', ar: 'أنبوبة مفتوحة تسرب محتويات المعدة على الجلد والفراش بسرعة.' },
    ],
  },
  'q-L07-021-05': {
    vignette: { en: 'At home a long-standing gastrostomy tube slips out onto the bedsheet.', ar: 'في المنزل تنزلق أنبوبة فغر معدة قديمة على ملاءة السرير فجأة.' },
    optionRationales: [
      { en: 'Waiting until morning lets the mature tract narrow and close off.', ar: 'الانتظار حتى الصباح يترك المسار الناضج يضيق وينغلق تماماً.' },
      { en: 'Correct — cover the opening and seek urgent help before the tract closes.', ar: 'صحيح — غطِّ الفتحة واطلب مساعدة عاجلة قبل أن ينغلق المسار.' },
      { en: 'Taping it shut traps leakage and delays the replacement that is needed.', ar: 'إغلاقه بشريط يحبس التسرب ويؤخر الاستبدال المطلوب للمريض.' },
      { en: 'Any tube pushed in blindly may sit in the wrong place entirely.', ar: 'أي أنبوبة تُدفع عشوائياً قد تستقر في مكان خاطئ تماماً.' },
    ],
  },
  'q-L07-021-06': {
    vignette: { en: 'Three days after insertion, a new gastrostomy tube is found on the floor.', ar: 'بعد ثلاثة أيام من الإدخال، تُوجد أنبوبة فغر جديدة على الأرض.' },
    optionRationales: [
      { en: 'Blind reinsertion through an immature tract can enter the peritoneal cavity.', ar: 'إعادة إدخال عمياء عبر مسار غير ناضج قد تدخل تجويف البريتون.' },
      { en: 'Oral feeding ignores why the tube was needed and risks aspiration.', ar: 'التغذية بالفم تتجاهل سبب الحاجة للأنبوبة وتخاطر بالشفط الرئوي.' },
      { en: 'Correct — urgent medical or surgical review, because leakage into the abdomen threatens peritonitis.', ar: 'صحيح — مراجعة طبية أو جراحية عاجلة، لأن التسرب للبطن يهدد بالتهاب بريتوني.' },
      { en: 'Observing for a day misses the window where peritoneal contamination declares itself.', ar: 'المراقبة ليوم تفوت النافذة التي يظهر فيها تلوث البريتون.' },
    ],
  },
  'q-L07-021-07': {
    vignette: { en: 'A student packs gauze tightly under the external bumper to stop movement.', ar: 'طالب يحشو شاشاً بإحكام تحت المصد الخارجي لإيقاف حركة الأنبوبة.' },
    optionRationales: [
      { en: 'Tight packing presses on skin and invites pressure damage underneath.', ar: 'الحشو المحكم يضغط على الجلد ويدعو لتلف ضغطي تحته.' },
      { en: 'Tight tape restricts the tube and macerates the skin it covers.', ar: 'شريط محكم يقيد الأنبوبة ويعطن الجلد الذي يغطيه تحته.' },
      { en: 'Wet dressings left on keep skin soggy and break it down.', ar: 'ضمادات مبللة متروكة تبقي الجلد رطباً وتكسر سلامته تدريجياً.' },
      { en: 'Correct — loose, dry dressings protect skin without compressing the stoma site.', ar: 'صحيح — ضمادات فضفاضة جافة تحمي الجلد دون ضغط موضع الفغر.' },
    ],
  },
  'q-L07-021-08': {
    vignette: { en: 'A carer crushes every morning tablet together into one cup for the tube.', ar: 'مقدم رعاية يسحق كل أقراص الصباح معاً في كوب واحد للأنبوبة.' },
    optionRationales: [
      { en: 'Correct — pharmacist checks crushability; separate drugs with flushes prevent blockage and interactions.', ar: 'صحيح — الصيدلي يفحص قابلية السحق؛ أدوية منفصلة مع دفعات تمنع انسداداً وتفاعلات.' },
      { en: 'Some coatings must never be crushed, so blanket approval is unsafe.', ar: 'بعض الأغلفة يجب ألا تُسحق أبداً، فالموافقة العامة غير آمنة.' },
      { en: 'Mixing drugs into formula risks curdling, blockage and altered absorption.', ar: 'خلط الأدوية بالتركيبة يخاطر بالتخثر والانسداد وتغير الامتصاص.' },
      { en: 'Skipping flushes leaves residue that narrows and blocks the tube.', ar: 'تخطي الدفعات يترك بقايا تضيق الأنبوبة وتسدها مع الوقت.' },
    ],
  },
  'q-L07-021-09': {
    vignette: { en: 'A busy carer wants to push the whole bolus feed in quickly before visitors arrive.', ar: 'مقدم رعاية مشغول يريد دفع كل تغذية الدفعة بسرعة قبل وصول الزوار.' },
    optionRationales: [
      { en: 'Fast delivery overwhelms the stomach and provokes nausea and vomiting.', ar: 'التوصيل السريع يرهق المعدة ويثير الغثيان والقيء عند المريض.' },
      { en: 'Correct — slow delivery lets the stomach adapt and lowers reflux risk.', ar: 'صحيح — التوصيل البطيء يترك المعدة تتكيف ويخفض خطر الارتجاع.' },
      { en: 'Two minutes is far too rapid for a full bolus volume.', ar: 'دقيقتان سريعتان جداً لحجم دفعة تغذية كاملة للمريض.' },
      { en: 'Pressure forcing feed in raises vomiting and aspiration danger sharply.', ar: 'إجبار الغذاء بالضغط يرفع خطر القيء والشفط بشكل حاد.' },
    ],
  },
  'q-L07-021-10': {
    vignette: { en: 'Feed leaks around the tube and the surrounding skin is red and raw.', ar: 'غذاء يتسرب حول الأنبوبة والجلد المحيط أحمر ومتقرح ومؤلم.' },
    optionRationales: [
      { en: 'More volume increases leakage and further burns the excoriated skin.', ar: 'حجم أكثر يزيد التسرب ويحرق الجلد المتقرح أكثر فأكثر.' },
      { en: 'Tightening the bumper can bury it into the stomach wall painfully.', ar: 'شد المصد قد يدفنه في جدار المعدة بشكل مؤلم.' },
      { en: 'Correct — clean and protect skin, check position, and report for review of the cause.', ar: 'صحيح — نظف واحمِ الجلد، افحص الموضع، وأبلغ لمراجعة السبب.' },
      { en: 'Plastic cover traps acid leakage against skin and worsens excoriation.', ar: 'غطاء بلاستيكي يحبس تسرب الحمض ضد الجلد ويفاقم التقرح.' },
    ],
  },
  'q-L07-021-11': {
    vignette: { en: 'An exhausted spouse admits feeding her husband flat because lifting him felt impossible.', ar: 'زوجة منهكة تعترف بإطعام زوجها مسطحاً لأن رفعه بدا مستحيلاً عليها.' },
    optionRationales: [
      { en: 'Blame destroys trust and makes the carer hide unsafe practice.', ar: 'اللوم يدمر الثقة ويجعل مقدم الرعاية يخفي ممارسة غير آمنة.' },
      { en: 'Saying position makes no difference teaches a dangerous falsehood about aspiration.', ar: 'القول إن الوضع لا يفرق يعلم كذبة خطيرة عن الشفط.' },
      { en: 'Stopping home feeding removes nutrition without solving the support problem.', ar: 'إيقاف التغذية المنزلية يزيل التغذية دون حل مشكلة الدعم.' },
      { en: 'Correct — explain aspiration risk kindly and build a practical, supported routine together.', ar: 'صحيح — اشرح خطر الشفط بلطف وابنِ روتيناً عملياً مدعوماً معاً.' },
    ],
  },
  'q-L07-021-12': {
    vignette: { en: 'Overnight a gastrostomy patient becomes febrile and guards a rigid abdomen.', ar: 'خلال الليل يصبح مريض فغر المعدة محموماً ويحمي بطناً صلباً مؤلماً.' },
    optionRationales: [
      { en: 'Correct — fever with rigidity and tenderness suggests peritonitis needing emergency escalation.', ar: 'صحيح — حمى مع صلابة وإيلام توحي بالتهاب بريتوني يحتاج تصعيداً طارئاً.' },
      { en: 'Mild crusting at the edge is common healing, not an emergency.', ar: 'قشرة بسيطة عند الحافة شفاء شائع، لا حالة طارئة.' },
      { en: 'Clean dry skin is the desired appearance of a healthy stoma.', ar: 'جلد نظيف جاف هو المظهر المرغوب لفغر صحي سليم.' },
      { en: 'A slight pink margin alone is expected early healing tissue.', ar: 'هامش وردي بسيط وحده نسيج شفاء مبكر متوقع طبيعياً.' },
    ],
  },
  // quiz-NV-L07-022 — Enteral Feeding: Complications, Monitoring and Troubleshooting
  'q-L07-022-01': {
    vignette: { en: 'A student lists tube-feeding problems and must rank which can kill fastest.', ar: 'طالب يعدد مشاكل التغذية بالأنبوبة ويجب ترتيب أيها يقتل أسرع.' },
    optionRationales: [
      { en: 'Mild bloating discomforts the patient but rarely threatens life directly.', ar: 'انتفاخ بسيط يزعج المريض لكنه نادراً ما يهدد الحياة مباشرة.' },
      { en: 'Dry mouth needs mouth care, yet it is not the lethal risk.', ar: 'جفاف الفم يحتاج رعاية فم، لكنه ليس الخطر القاتل.' },
      { en: 'Correct — feed entering the airway can cause pneumonia, hypoxia and death.', ar: 'صحيح — دخول الغذاء مجرى الهواء قد يسبب التهاباً رئوياً ونقص أكسجة وموتاً.' },
      { en: 'Nasal crusting irritates the nostril without endangering the lungs.', ar: 'تقشر الأنف يهيج فتحة الأنف دون تعريض الرئتين للخطر.' },
    ],
  },
  'q-L07-022-02': {
    vignette: { en: 'Before starting a feed, the nurse adjusts the bed for a drowsy patient.', ar: 'قبل بدء التغذية، تعدل الممرضة السرير لمريض نعسان وضعيف.' },
    optionRationales: [
      { en: 'Lying flat lets gastric contents flow back toward the pharynx.', ar: 'الاستلقاء المسطح يترك محتويات المعدة تتدفق عائدة نحو البلعوم.' },
      { en: 'A faster rate fills the stomach quicker and promotes reflux.', ar: 'معدل أسرع يملأ المعدة بسرعة أكبر ويعزز الارتجاع للأعلى.' },
      { en: 'Sedation blunts cough and swallow reflexes that guard the airway.', ar: 'التخدير يضعف منعكسات السعال والبلع التي تحرس مجرى الهواء.' },
      { en: 'Correct — raising the head of the bed uses gravity against reflux and aspiration.', ar: 'صحيح — رفع رأس السرير يستخدم الجاذبية ضد الارتجاع والشفط.' },
    ],
  },
  'q-L07-022-03': {
    vignette: { en: 'Watery stool begins days after several liquid medicines were started.', ar: 'يبدأ براز مائي بعد أيام من بدء عدة أدوية سائلة جديدة.' },
    optionRationales: [
      { en: 'Correct — sorbitol in liquid medicines draws water into bowel osmotically.', ar: 'صحيح — سوربيتول في الأدوية السائلة يسحب الماء للأمعاء أسموزياً.' },
      { en: 'Adequate fluids support hydration; they do not loosen stool this way.', ar: 'سوائل كافية تدعم الترطيب؛ لا تلين البراز بهذه الطريقة.' },
      { en: 'Fibre usually firms stool and helps regulate bowel habit.', ar: 'الألياف عادة تماسك البراز وتساعد تنظيم عادة الأمعاء.' },
      { en: 'Sitting upright protects the airway, not the stool consistency.', ar: 'الجلوس منتصباً يحمي مجرى الهواء، لا قوام البراز المائي.' },
    ],
  },
  'q-L07-022-04': {
    vignette: { en: 'A nurse flushes the tube before and after every feed and medicine.', ar: 'ممرضة تدفع الماء بالأنبوبة قبل وبعد كل تغذية ودواء يعطى.' },
    optionRationales: [
      { en: 'Hunger is eased by feed itself, not by water flushes.', ar: 'الجوع يخففه الغذاء نفسه، لا دفعات الماء بالأنبوبة.' },
      { en: 'Correct — water clears residue so feed and medicines cannot crust and block.', ar: 'صحيح — الماء ينظف البقايا فلا يتقشر الغذاء والأدوية ويسد الأنبوبة.' },
      { en: 'Fever signals infection elsewhere; flushing does not prevent temperature rises.', ar: 'الحمى تشير لعدوى أخرى؛ الدفع لا يمنع ارتفاع الحرارة.' },
      { en: 'Bruising relates to tissue trauma, unrelated to tube flushing practice.', ar: 'الكدمات تتعلق بصدمة نسيج، لا علاقة لها بدفع الأنبوبة.' },
    ],
  },
  'q-L07-022-05': {
    vignette: { en: 'On antibiotics, a tube-fed patient suddenly passes frequent watery stool.', ar: 'على مضادات حيوية، مريض مغذى بالأنبوبة يمرر برازاً مائياً متكرراً فجأة.' },
    optionRationales: [
      { en: 'Stopping all fluids worsens dehydration while the cause stays unknown.', ar: 'إيقاف كل السوائل يفاقم الجفاف بينما السبب يبقى مجهولاً.' },
      { en: 'Doubling feed adds osmotic load and likely worsens the diarrhoea.', ar: 'مضاعفة الغذاء تضيف حملاً أسموزياً وترجح تفاقم الإسهال أكثر.' },
      { en: 'Correct — report, review causes, sample stool if indicated, and start infection control.', ar: 'صحيح — أبلغ، راجع الأسباب، خذ عينة براز إن لزم، وابدأ مكافحة عدوى.' },
      { en: 'Antidiarrhoeals without advice can trap toxin if infection is present.', ar: 'مضادات إسهال دون نصيحة قد تحبس سماً إن وجدت عدوى.' },
    ],
  },
  'q-L07-022-06': {
    vignette: { en: 'Mid-feed the patient coughs, desaturates and feed is suspected in the airway.', ar: 'أثناء التغذية يسعل المريض وينخفض تشبعه ويُشتبه غذاء بمجرى الهواء.' },
    optionRationales: [
      { en: 'Oxygen alone leaves feed still flowing into the compromised airway.', ar: 'أكسجين وحده يترك الغذاء يتدفق لمجرى الهواء المتضرر.' },
      { en: 'Continuing the feed while observing lets more material aspirate.', ar: 'متابعة التغذية أثناء المراقبة تترك مواد أكثر تُشفط للرئة.' },
      { en: 'A flush pushes more volume toward the stomach and airway.', ar: 'دفعة ماء تدفع حجماً أكثر نحو المعدة ومجرى الهواء.' },
      { en: 'Correct — stop the feed, sit upright, suction if needed, and escalate.', ar: 'صحيح — أوقف التغذية، اجلسه منتصباً، اشفط إن لزم، وصعّد.' },
    ],
  },
  'q-L07-022-07': {
    vignette: { en: 'Rounds ask whether the new feeding rate is actually being tolerated.', ar: 'الجولة تسأل هل معدل التغذية الجديد يُتحمل فعلاً من المريض.' },
    optionRationales: [
      { en: 'Correct — vomiting with distension shows the stomach is not coping with feed.', ar: 'صحيح — قيء مع انتفاخ يظهر أن المعدة لا تتحمل الغذاء.' },
      { en: 'Normal stool suggests the gut is handling feed reasonably well.', ar: 'براز طبيعي يوحي بأن الأمعاء تتعامل مع الغذاء جيداً.' },
      { en: 'Stable weight is a nutrition trend, not an intolerance sign.', ar: 'وزن مستقر اتجاه تغذية، لا علامة عدم تحمل حادة.' },
      { en: 'A comfortable abdomen argues against intolerance at this moment.', ar: 'بطن مريح يجادل ضد عدم التحمل في هذه اللحظة.' },
    ],
  },
  'q-L07-022-08': {
    vignette: { en: 'Glucose readings climb steadily while continuous feed runs day and night.', ar: 'قراءات الجلوكوز ترتفع بثبات بينما التغذية المستمرة تعمل ليلاً ونهاراً.' },
    optionRationales: [
      { en: 'Stopping all fluids creates dehydration without managing the glucose rise.', ar: 'إيقاف كل السوائل يخلق جفافاً دون إدارة ارتفاع الجلوكوز.' },
      { en: 'Correct — monitor glucose closely and follow provider-directed treatment for hyperglycaemia.', ar: 'صحيح — راقب الجلوكوز عن قرب واتبع علاجاً موجهاً من مقدم الرعاية.' },
      { en: 'Raising the rate delivers more carbohydrate and pushes glucose higher.', ar: 'رفع المعدل يوصل كربوهيدرات أكثر ويدفع الجلوكوز أعلى.' },
      { en: 'Ignoring hyperglycaemia risks osmotic diuresis, dehydration and infection complications.', ar: 'تجاهل ارتفاع الجلوكوز يخاطر بإدرار أسموزي وجفاف ومضاعفات عدوى.' },
    ],
  },
  'q-L07-022-09': {
    vignette: { en: 'A new nurse asks whether gastric residuals must be checked every hour.', ar: 'ممرضة جديدة تسأل هل يجب فحص بقايا المعدة كل ساعة.' },
    optionRationales: [
      { en: 'Hourly checks for everyone interrupt feeding without proven benefit.', ar: 'فحوصات كل ساعة للجميع تقطع التغذية دون فائدة مثبتة.' },
      { en: 'Residual volume never confirms where the tube tip lies.', ar: 'حجم البقايا لا يؤكد أبداً أين يقع طرف الأنبوبة.' },
      { en: 'Correct — follow local policy; routine residual checking is not universally required now.', ar: 'صحيح — اتبع سياسة محلية؛ فحص البقايا الروتيني ليس مطلوباً عالمياً الآن.' },
      { en: 'Residuals can still inform selected assessments, so never is too absolute.', ar: 'البقايا قد تفيد تقييمات مختارة، فأبداً مطلق أكثر من اللازم.' },
    ],
  },
  'q-L07-022-10': {
    vignette: { en: 'A blocked nasogastric tube prompts a suggestion to force a guidewire through.', ar: 'أنبوبة أنفية معدية مسدودة تثير اقتراح إجبار سلك توجيه عبرها.' },
    optionRationales: [
      { en: 'Forcing a wire can perforate the tube or the patient tissue.', ar: 'إجبار سلك قد يثقب الأنبوبة أو نسيج المريض نفسه.' },
      { en: 'Abandoning feeding forever punishes the patient for a solvable blockage.', ar: 'هجر التغذية للأبد يعاقب المريض على انسداد قابل للحل.' },
      { en: 'Pumping air adds gastric distension and does not clear residue.', ar: 'ضخ الهواء يضيف انتفاخ معدة ولا ينظف البقايا المسدودة.' },
      { en: 'Correct — warm water and policy first; never force a guidewire through resistance.', ar: 'صحيح — ماء دافئ وسياسة أولاً؛ لا تجبر سلكاً عبر مقاومة أبداً.' },
    ],
  },
  'q-L07-022-11': {
    vignette: { en: 'Distension grows, bowel sounds vanish and the continuously fed patient vomits.', ar: 'الانتفاخ يكبر، أصوات الأمعاء تختفي والمريض المغذى باستمرار يتقيأ.' },
    optionRationales: [
      { en: 'Correct — stop the feed and report urgently for possible ileus or obstruction.', ar: 'صحيح — أوقف التغذية وأبلغ عاجلاً لاحتمال علوص أو انسداد.' },
      { en: 'Increasing rate pours feed into a gut that is not moving.', ar: 'زيادة المعدل تصب غذاء في أمعاء لا تتحرك أصلاً.' },
      { en: 'Laxatives alone miss a possible obstruction needing medical review.', ar: 'ملينات وحدها تفوت انسداداً محتملاً يحتاج مراجعة طبية عاجلة.' },
      { en: 'Lying flat raises aspiration risk while vomiting continues unchecked.', ar: 'الاستلقاء المسطح يرفع خطر الشفط بينما القيء يستمر دون ضبط.' },
    ],
  },
  'q-L07-022-12': {
    vignette: { en: 'The dietitian reviews the chart to judge whether feeding goals are met.', ar: 'أخصائية التغذية تراجع الملف للحكم هل أهداف التغذية تحققت.' },
    optionRationales: [
      { en: 'Fed alone gives no volume, tolerance or trend to act on.', ar: 'غُذّي وحده لا يعطي حجماً أو تحملاً أو اتجاهاً للعمل.' },
      { en: 'Correct — delivered volume, tolerance, stool, weight and flushes guide real adjustments.', ar: 'صحيح — حجم موصل وتحمل وبراز ووزن ودفعات توجه تعديلات حقيقية.' },
      { en: 'OK is an opinion, not measurable monitoring evidence for review.', ar: 'حسناً رأي، لا دليل مراقبة قابل للقياس للمراجعة.' },
      { en: 'No problems hides the specifics a dietitian needs to decide.', ar: 'لا مشاكل يخفي التفاصيل التي تحتاجها أخصائية التغذية للقرار.' },
    ],
  },
  // quiz-NV-L07-023 — Parenteral Nutrition: Indications and Basic Principles
  'q-L07-023-01': {
    vignette: { en: 'A patient whose gut cannot absorb asks where this nutrition actually goes.', ar: 'مريض لا تستطيع أمعاؤه الامتصاص يسأل أين تذهب هذه التغذية فعلاً.' },
    optionRationales: [
      { en: 'Into the stomach would be enteral feeding, not parenteral nutrition.', ar: 'إلى المعدة ستكون تغذية معوية، لا تغذية وريدية كاملة.' },
      { en: 'Under the tongue suits some medicines, never a nutrition infusion.', ar: 'تحت اللسان يناسب بعض الأدوية، لا تسريب تغذية أبداً.' },
      { en: 'On the skin delivers nothing to the circulation or tissues.', ar: 'على الجلد لا يوصل شيئاً للدورة الدموية أو الأنسجة.' },
      { en: 'Correct — directly into a vein, bypassing the digestive tract entirely.', ar: 'صحيح — مباشرة في وريد، متجاوزة الجهاز الهضمي بالكامل تماماً.' },
    ],
  },
  'q-L07-023-02': {
    vignette: { en: 'The nutrition team weighs who truly cannot meet needs through the gut.', ar: 'فريق التغذية يوازن من لا يستطيع حقاً تلبية احتياجاته بالأمعاء.' },
    optionRationales: [
      { en: 'Correct — short bowel leaves too little absorptive surface for enteral sufficiency.', ar: 'صحيح — أمعاء قصيرة تترك سطح امتصاص قليلاً جداً لكفاية معوية.' },
      { en: 'Mild dysphagia usually responds to texture change and swallowing therapy.', ar: 'عسر بلع بسيط يستجيب عادة لتغيير قوام وعلاج بلع.' },
      { en: 'Dry mouth needs mouth care and sips, not intravenous nutrition.', ar: 'جفاف فم يحتاج رعاية فم ورشفات، لا تغذية وريدية.' },
      { en: 'A common cold reduces appetite without intestinal failure.', ar: 'نزلة برد شائعة تخفض الشهية briefly دون فشل معوي حقيقي.' },
    ],
  },
  'q-L07-023-03': {
    vignette: { en: 'A student wonders why a small hand vein cannot carry this infusion long term.', ar: 'طالب يتساءل لماذا لا يحمل وريد يد صغير هذا التسريب طويلاً.' },
    optionRationales: [
      { en: 'Speed is set by pump prescription, not by vein size chosen.', ar: 'السرعة تحددها وصفة مضخة، لا حجم الوريد المختار للمريض.' },
      { en: 'Correct — hypertonic solutions irritate and damage small peripheral veins quickly.', ar: 'صحيح — محاليل مفرطة التوتر تهيج وتتلف أوردة طرفية صغيرة بسرعة.' },
      { en: 'Central access costs more, so cheapness never justifies choosing it.', ar: 'وصول مركزي يكلف أكثر، فالرخص لا يبرر اختياره أبداً.' },
      { en: 'Central insertion carries discomfort and risks, not painless convenience.', ar: 'إدخال مركزي يحمل انزعاجاً ومخاطر، لا راحة بلا ألم.' },
    ],
  },
  'q-L07-023-04': {
    vignette: { en: 'The gut works after surgery and two feeding routes are debated.', ar: 'الأمعاء تعمل بعد الجراحة وطريقا تغذية يُناقشان للفريق المعالج.' },
    optionRationales: [
      { en: 'Parenteral feeding adds line infection risk when the gut already works.', ar: 'تغذية وريدية تضيف خطر عدوى خط عندما تعمل الأمعاء أصلاً.' },
      { en: 'Rectal feeding is not a reliable nutrition route in modern practice.', ar: 'تغذية شرجية ليست طريق تغذية موثوقاً في ممارسة حديثة.' },
      { en: 'Correct — enteral feeding is safer and preserves gut mucosal function.', ar: 'صحيح — تغذية معوية أكثر أماناً وتحفظ وظيفة مخاطية الأمعاء.' },
      { en: 'Topical application cannot deliver calories or protein to tissues.', ar: 'تطبيق موضعي لا يستطيع توصيل سعرات أو بروتين للأنسجة.' },
    ],
  },
  'q-L07-023-05': {
    vignette: { en: 'The white lipid bag hangs beside the clear amino acid and glucose bag.', ar: 'كيس دهون أبيض يتدلى بجانب كيس أحماض أمينية وجلوكوز شفاف.' },
    optionRationales: [
      { en: 'Electrolytes are prescribed separately; lipid emulsion does not replace them.', ar: 'إلكتروليتات توصف منفصلة؛ مستحلب دهون لا يستبدلها للمريض أبداً.' },
      { en: 'Lipid does not directly lower glucose; monitoring still remains essential.', ar: 'دهون لا تخفض جلوكوزاً مباشرة؛ مراقبة تبقى أساسية دائماً.' },
      { en: 'Vitamin content comes from added preparations, not the lipid itself.', ar: 'محتوى فيتامين يأتي من مستحضرات مضافة، لا دهون نفسها.' },
      { en: 'Correct — lipid supplies essential fatty acids and concentrated energy efficiently.', ar: 'صحيح — دهون توفر أحماضاً دهنية أساسية وطاقة مركزة بكفاءة.' },
    ],
  },
  'q-L07-023-06': {
    vignette: { en: 'Checking the bag, the nurse sees oily droplets floating on the surface.', ar: 'عند فحص الكيس، ترى الممرضة قطرات زيتية تطفو على السطح.' },
    optionRationales: [
      { en: 'Correct — do not use a separated bag; report it as unstable and unsafe.', ar: 'صحيح — لا تستخدم كيساً منفصلاً؛ أبلغ عنه كغير مستقر وغير آمن.' },
      { en: 'Shaking cannot restore a cracked emulsion to safe stability.', ar: 'الرج لا يستطيع استعادة مستحلب متشقق لاستقرار آمن للمريض.' },
      { en: 'Running it slowly still infuses separated fat droplets into vessels.', ar: 'تشغيله ببطء ما زال يسرب قطرات دهون منفصلة للأوعية.' },
      { en: 'Manual filtering cannot make an unstable emulsion safe to give.', ar: 'ترشيح يدوي لا يجعل مستحلباً غير مستقر آمناً للإعطاء.' },
    ],
  },
  'q-L07-023-07': {
    vignette: { en: 'Several lumens are free and the nurse chooses where parenteral nutrition runs.', ar: 'عدة تجاويف حرة والممرضة تختار أين تعمل التغذية الوريدية.' },
    optionRationales: [
      { en: 'Sharing with blood products raises contamination and incompatibility risks considerably.', ar: 'مشاركة مع منتجات دم ترفع مخاطر تلوث وعدم توافق كثيراً.' },
      { en: 'Correct — a dedicated lumen limits handling, contamination and drug incompatibilities.', ar: 'صحيح — تجويف مخصص يحد التعامل والتلوث وعدم توافق أدوية.' },
      { en: 'Using any lumen for medicines multiplies line entries and infection chances.', ar: 'استخدام أي تجويف للأدوية يضاعف دخول خط وفرص عدوى.' },
      { en: 'Long-term peripheral access cannot tolerate hypertonic nutrition safely over time.', ar: 'وصول طرفي طويل لا يتحمل تغذية مفرطة التوتر بأمان.' },
    ],
  },
  'q-L07-023-08': {
    vignette: { en: 'Daily bloods and charts are reviewed for a patient on parenteral nutrition.', ar: 'تحاليل يومية وملفات تُراجع لمريض على تغذية وريدية كاملة.' },
    optionRationales: [
      { en: 'Peak flow tracks airways, not metabolic effects of intravenous feeding.', ar: 'ذروة تدفق تتتبع مجاري هواء، لا تأثيرات أيضية لتغذية وريدية.' },
      { en: 'Hearing tests have no role in routine parenteral nutrition monitoring.', ar: 'اختبارات سمع لا دور لها بمراقبة تغذية وريدية روتينية.' },
      { en: 'Correct — glucose, electrolytes and fluid balance shift quickly and need tracking.', ar: 'صحيح — جلوكوز وإلكتروليتات وتوازن سوائل تتغير بسرعة وتحتاج تتبعاً.' },
      { en: 'Skin tone alone misses dangerous internal metabolic changes entirely.', ar: 'لون جلد وحده يفوت تغيرات أيضية داخلية خطيرة بالكامل.' },
    ],
  },
  'q-L07-023-09': {
    vignette: { en: 'Enteral feeding is established and the team plans to stop parenteral nutrition.', ar: 'تغذية معوية تأسست والفريق يخطط إيقاف تغذية وريدية كاملة.' },
    optionRationales: [
      { en: 'Abrupt stopping leaves high insulin acting without incoming glucose.', ar: 'إيقاف مفاجئ يترك إنسوليناً عالياً يعمل دون جلوكوز وارد.' },
      { en: 'Clamping alone is an abrupt stop, not a safe taper.', ar: 'إغلاق وحده إيقاف مفاجئ، لا تخفيض تدريجي آمن للمريض.' },
      { en: 'Rapid saline flushing does not replace the glucose being withdrawn.', ar: 'دفع محلول ملحي سريع لا يستبدل جلوكوزاً يُسحب تدريجياً.' },
      { en: 'Correct — taper gradually with glucose monitoring to prevent rebound hypoglycaemia.', ar: 'صحيح — خفض تدريجياً مع مراقبة جلوكوز لمنع نقص سكر ارتدادي.' },
    ],
  },
  'q-L07-023-10': {
    vignette: { en: 'Rigors shake the bed as temperature climbs during parenteral nutrition infusion.', ar: 'رعشات تهز السرير بينما حرارة ترتفع أثناء تسريب تغذية وريدية.' },
    optionRationales: [
      { en: 'Correct — fever with rigors on a central line suggests catheter bloodstream infection.', ar: 'صحيح — حمى مع رعشات على خط مركزي توحي بعدوى دم قسطرة.' },
      { en: 'Hyperglycaemia alone does not explain rigors and spiking fever pattern.', ar: 'ارتفاع جلوكوز وحده لا يفسر رعشات ونمط حمى مرتفعة.' },
      { en: 'Refeeding shifts electrolytes; rigors point more strongly toward bloodstream infection.', ar: 'إعادة تغذية تغير إلكتروليتات؛ رعشات تشير أقوى لعدوى دم.' },
      { en: 'Dehydration causes thirst and tachycardia, not rigors with high fever.', ar: 'جفاف يسبب عطشاً وتسارع قلب، لا رعشات مع حمى عالية.' },
    ],
  },
  'q-L07-023-11': {
    vignette: { en: 'A family asks why intravenous feeding is not simply used for everyone.', ar: 'عائلة تسأل لماذا لا تُستخدم تغذية وريدية ببساطة للجميع.' },
    optionRationales: [
      { en: 'Always better ignores line infection, liver and metabolic complication risks.', ar: 'أفضل دائماً يتجاهل مخاطر عدوى خط وكبد ومضاعفات أيضية.' },
      { en: 'Correct — reserved for when enteral feeding is impossible or insufficient.', ar: 'صحيح — محفوظة عندما تغذية معوية مستحيلة أو غير كافية.' },
      { en: 'Mild nausea usually settles without bypassing a working gut.', ar: 'غثيان بسيط يستقر عادة دون تجاوز أمعاء عاملة سليمة.' },
      { en: 'Replacing oral diet for all adds risk without added benefit.', ar: 'استبدال غذاء فموي للجميع يضيف خطراً دون فائدة إضافية.' },
    ],
  },
  'q-L07-023-12': {
    vignette: { en: 'A severely malnourished patient is about to start parenteral nutrition today.', ar: 'مريض سوء تغذية شديد على وشك بدء تغذية وريدية اليوم.' },
    optionRationales: [
      { en: 'Full rate immediately can trigger dangerous refeeding electrolyte shifts.', ar: 'معدل كامل فوراً قد يثير تغيرات إلكتروليت إعادة تغذية خطيرة.' },
      { en: 'Dextrose alone drives insulin and worsens phosphate and potassium falls.', ar: 'دكستروز وحده يقود إنسولين ويفاقم هبوط فوسفات وبوتاسيوم الدم.' },
      { en: 'Correct — correct electrolytes, give thiamine, then introduce feeding slowly.', ar: 'صحيح — صحح إلكتروليتات، أعطِ ثيامين، ثم أدخل تغذية ببطء.' },
      { en: 'Skipping bloods blinds the team to refeeding shifts developing silently.', ar: 'تخطي تحاليل يعمي فريقاً عن تغيرات إعادة تغذية صامتة.' },
    ],
  },
  // quiz-NV-L07-024 — Parenteral Nutrition: Nursing Care and Complication Prevention
  'q-L07-024-01': {
    vignette: { en: 'Teaching a new nurse, the mentor ranks parenteral nutrition dangers by severity.', ar: 'عند تعليم ممرضة جديدة، المرشدة ترتب أخطار تغذية وريدية بالشدة.' },
    optionRationales: [
      { en: 'Correct — bloodstream infection from the central line can progress to sepsis.', ar: 'صحيح — عدوى دم من خط مركزي قد تتقدم لإنتان خطير.' },
      { en: 'Mild constipation troubles comfort without threatening life in this context.', ar: 'إمساك بسيط يزعج راحة دون تهديد حياة بهذا السياق.' },
      { en: 'Dry mouth responds to mouth care and is comparatively minor.', ar: 'جفاف فم يستجيب لرعاية فم وهو بسيط نسبياً بالمقارنة.' },
      { en: 'Bruising at insertion is local, not the gravest systemic complication.', ar: 'كدمة عند إدخال موضعية، لا أخطر مضاعفة جهازية للمريض.' },
    ],
  },
  'q-L07-024-02': {
    vignette: { en: 'Before accessing the hub, the nurse scrubs it and lets it dry.', ar: 'قبل الوصول للمحور، تفركه الممرضة وتتركه يجف تماماً أولاً.' },
    optionRationales: [
      { en: 'Plain water does not disinfect a hub before central line access.', ar: 'ماء عادي لا يطهر محوراً قبل وصول لخط مركزي.' },
      { en: 'Correct — chlorhexidine in alcohol disinfects the hub and reduces line infection.', ar: 'صحيح — كلورهيكسيدين بكحول يطهر محوراً ويخفض عدوى خط مركزي.' },
      { en: 'Saline flushes the line but has no antiseptic hub action.', ar: 'محلول ملحي يدفع خطاً لكن لا فعل مطهر له بمحور.' },
      { en: 'Tap water introduces environmental organisms onto a sterile access point.', ar: 'ماء صنبور يدخل كائنات بيئية على نقطة وصول معقمة.' },
    ],
  },
  'q-L07-024-03': {
    vignette: { en: 'Parenteral nutrition has just started and glucose monitoring is being scheduled.', ar: 'تغذية وريدية بدأت للتو ومراقبة جلوكوز تُجدول للمريض الآن.' },
    optionRationales: [
      { en: 'Weekly checks would miss hyperglycaemia developing in the first days.', ar: 'فحوصات أسبوعية تفوت ارتفاع جلوكوز يتطور بأيام أولى للتغذية.' },
      { en: 'Monthly monitoring is far too sparse for a concentrated glucose infusion.', ar: 'مراقبة شهرية متناثرة جداً لتسريب جلوكوز مركز وريدياً.' },
      { en: 'Correct — frequent checks early catch rising glucose before complications develop.', ar: 'صحيح — فحوصات متكررة مبكرة تلتقط جلوكوزاً صاعداً قبل مضاعفات.' },
      { en: 'Never checking leaves hyperglycaemia invisible until symptoms force attention.', ar: 'عدم فحص أبداً يترك ارتفاع جلوكوز غير مرئي حتى أعراض.' },
    ],
  },
  'q-L07-024-04': {
    vignette: { en: 'A prescriber wonders whether a drug can simply be added to the bag.', ar: 'واصف يتساءل هل يمكن إضافة دواء ببساطة لكيس التغذية.' },
    optionRationales: [
      { en: 'Always adding drugs invites precipitation, incompatibility and contamination risks.', ar: 'إضافة أدوية دائماً تدعو ترسباً وعدم توافق ومخاطر تلوث.' },
      { en: 'Dilution does not guarantee compatibility inside a complex nutrition emulsion.', ar: 'تخفيف لا يضمن توافقاً داخل مستحلب تغذية معقد التركيب.' },
      { en: 'Antibiotics are not an exception; they belong in separate infusions.', ar: 'مضادات حيوية ليست استثناء؛ تنتمي لتسريبات منفصلة عن التغذية.' },
      { en: 'Correct — never add drugs to the bag; pharmacy prepares nutrition aseptically.', ar: 'صحيح — لا تضف أدوية للكيس أبداً؛ صيدلية تحضر تغذية بتعقيم.' },
    ],
  },
  'q-L07-024-05': {
    vignette: { en: 'The bag ran out unexpectedly and now the patient sweats, trembles and seems confused.', ar: 'الكيس نفد فجأة والآن المريض يتعرق ويرتجف ويبدو مشوشاً.' },
    optionRationales: [
      { en: 'Correct — insulin outlasting the stopped glucose load causes rebound hypoglycaemia.', ar: 'صحيح — إنسولين يبقى بعد توقف جلوكوز يسبب نقص سكر ارتدادياً.' },
      { en: 'Hyperglycaemia would follow excess glucose, not its sudden withdrawal.', ar: 'ارتفاع جلوكوز يتبع فائض جلوكوز، لا سحبه المفاجئ من المريض.' },
      { en: 'High sodium causes thirst and confusion, not this sweaty tremor pattern.', ar: 'صوديوم عالٍ يسبب عطشاً وتشوشاً، لا نمط ارتجاف متعرق هذا.' },
      { en: 'High calcium causes constipation and polyuria, not acute tremulous sweating.', ar: 'كالسيوم عالٍ يسبب إمساكاً وكثرة بول، لا تعرقاً مرتجفاً حاداً.' },
    ],
  },
  'q-L07-024-06': {
    vignette: { en: 'A central line disconnects and the patient suddenly gasps with chest pain.', ar: 'خط مركزي ينفصل والمريض يلهث فجأة مع ألم صدر.' },
    optionRationales: [
      { en: 'Hyperglycaemia develops gradually and does not cause sudden dyspnoea like this.', ar: 'ارتفاع جلوكوز يتطور تدريجياً ولا يسبب ضيق نفس مفاجئاً هكذا.' },
      { en: 'Correct — air entering the open central line can embolise to the lungs.', ar: 'صحيح — هواء يدخل خطاً مركزياً مفتوحاً قد ينصم للرئتين.' },
      { en: 'Dehydration causes thirst and tachycardia, not abrupt chest pain after disconnection.', ar: 'جفاف يسبب عطشاً وتسارعاً، لا ألم صدر مفاجئاً بعد انفصال.' },
      { en: 'Anxiety alone must never be assumed when air embolism fits.', ar: 'قلق وحده يجب ألا يُفترض عندما يناسب انصمام هوائي.' },
    ],
  },
  'q-L07-024-07': {
    vignette: { en: 'Air embolism is suspected and the team moves in the first seconds.', ar: 'انصمام هوائي مشتبه والفريق يتحرك في الثواني الأولى الحاسمة.' },
    optionRationales: [
      { en: 'Removing the line loses access and may allow more air entry.', ar: 'إزالة خط تفقد وصولاً وقد تسمح بدخول هواء أكثر.' },
      { en: 'Oral fluids do nothing for air trapped in the circulation.', ar: 'سوائل فموية لا تفعل شيئاً لهواء محبوس بالدورة الدموية.' },
      { en: 'Correct — clamp, left side head down, and call for emergency help immediately.', ar: 'صحيح — أغلق، جانب أيسر رأس لأسفل، واطلب مساعدة طارئة فوراً.' },
      { en: 'Continuing infusion can push more air toward the heart.', ar: 'متابعة تسريب قد تدفع هواء أكثر نحو قلب المريض.' },
    ],
  },
  'q-L07-024-08': {
    vignette: { en: 'Weights, ankles and lung sounds are checked on parenteral nutrition rounds.', ar: 'أوزان وكواحل وأصوات رئة تُفحص بجولات تغذية وريدية يومية.' },
    optionRationales: [
      { en: 'Weight loss points toward deficit, not excess circulating volume.', ar: 'فقد وزن يشير لعجز، لا حجم دورة زائد بالمريض.' },
      { en: 'Dry mucosa suggests dehydration rather than fluid overload developing.', ar: 'مخاطية جافة توحي بجفاف لا فرط سوائل يتطور حالياً.' },
      { en: 'Low blood pressure fits volume depletion more than overload.', ar: 'ضغط منخفض يناسب استنزاف حجم أكثر من فرط سوائل.' },
      { en: 'Correct — rapid gain with oedema and crackles signals pulmonary congestion from overload.', ar: 'صحيح — زيادة سريعة مع وذمة وخراخر تشير لاحتقان رئوي من فرط.' },
    ],
  },
  'q-L07-024-09': {
    vignette: { en: 'A transparent central line dressing is intact, clean and still adherent.', ar: 'ضمادة خط مركزي شفافة سليمة ونظيفة وما زالت ملتصقة جيداً.' },
    optionRationales: [
      { en: 'Correct — routine weekly change, sooner if soiled, loose or damp.', ar: 'صحيح — تغيير أسبوعي روتيني، أبكر إن اتسخت أو ارتخت أو رطبت.' },
      { en: 'Hourly changes disturb the site and multiply contamination opportunities needlessly.', ar: 'تغييرات كل ساعة تزعج موضعاً وتضاعف فرص تلوث بلا داعٍ.' },
      { en: 'Never changing lets organisms colonise beneath an ageing dressing.', ar: 'عدم تغيير أبداً يترك كائنات تستعمر تحت ضمادة متقادمة.' },
      { en: 'Monthly intervals leave a central line site uninspected far too long.', ar: 'فواصل شهرية تترك موضع خط مركزي دون فحص طويلاً جداً.' },
    ],
  },
  'q-L07-024-10': {
    vignette: { en: 'Bloods are due and the parenteral nutrition lumen looks temptingly convenient.', ar: 'تحاليل مستحقة وتجويف تغذية وريدية يبدو مغرياً ومريحاً للسحب.' },
    optionRationales: [
      { en: 'Speed does not justify breaking into the dedicated nutrition lumen.', ar: 'سرعة لا تبرر اقتحام تجويف تغذية مخصص للمريض أبداً.' },
      { en: 'Correct — use another lumen or venepuncture; protect the nutrition line from contamination.', ar: 'صحيح — استخدم تجويفاً آخر أو بزل وريد؛ احمِ خط تغذية من تلوث.' },
      { en: 'Flushing with air risks embolism and never makes sampling safe.', ar: 'دفع بهواء يخاطر بانصمام ولا يجعل أخذ عينة آمناً.' },
      { en: 'A different syringe still opens the same protected nutrition lumen.', ar: 'محقنة مختلفة ما زالت تفتح نفس تجويف تغذية محمي.' },
    ],
  },
  'q-L07-024-11': {
    vignette: { en: 'Months into home parenteral nutrition, jaundice and right-sided abdominal pain appear.', ar: 'بعد أشهر تغذية وريدية منزلية، يرقان وألم بطن أيمن يظهران.' },
    optionRationales: [
      { en: 'Dehydration does not explain jaundice with raised liver enzymes together.', ar: 'جفاف لا يفسر يرقاناً مع إنزيمات كبد مرتفعة معاً.' },
      { en: 'Hypoglycaemia causes sweating and confusion, not cholestatic liver changes.', ar: 'نقص سكر يسبب تعرقاً وتشوشاً، لا تغيرات كبد ركودية.' },
      { en: 'Correct — long-term parenteral nutrition is linked to liver disease and gallstones.', ar: 'صحيح — تغذية وريدية طويلة مرتبطة بمرض كبد وحصوات مرارة.' },
      { en: 'Peptic ulcer pain is epigastric and does not cause jaundice.', ar: 'ألم قرحة هضمية شرسوفي ولا يسبب يرقاناً عند المريض.' },
    ],
  },
  'q-L07-024-12': {
    vignette: { en: 'Before discharge, a home parenteral nutrition patient rehearses line care steps.', ar: 'قبل خروج، مريض تغذية وريدية منزلية يتدرب خطوات رعاية خط.' },
    optionRationales: [
      { en: 'Hands washed only afterwards leave organisms free to enter during connection.', ar: 'أيدٍ تُغسل بعد فقط تترك كائنات تدخل أثناء توصيل خط.' },
      { en: 'Tap water is not sterile and must not touch line connections.', ar: 'ماء صنبور ليس معقماً ويجب ألا يلمس توصيلات خط.' },
      { en: 'Ignoring pump alarms risks under-infusion, occlusion or air going unnoticed.', ar: 'تجاهل إنذارات مضخة يخاطر بنقص تسريب أو انسداد أو هواء.' },
      { en: 'Correct — strict aseptic technique plus knowing when fever means call immediately.', ar: 'صحيح — تقنية تعقيم صارمة مع معرفة متى حمى تعني اتصالاً فوراً.' },
    ],
  },
  // quiz-NV-L07-025 — Fluid Balance: Intake, Output and Daily Weights
  'q-L07-025-01': {
    vignette: { en: 'A physiology class asks why small fluid shifts matter so much.', ar: 'حصة فسيولوجيا تسأل لماذا تغيرات سوائل صغيرة تهم كثيراً جداً.' },
    optionRationales: [
      { en: 'A tenth of body weight understates water content in adults greatly.', ar: 'عشر وزن جسم يقلل محتوى ماء عند بالغين كثيراً.' },
      { en: 'Correct — about three-fifths of adult body weight is water.', ar: 'صحيح — حوالي ثلاثة أخماس وزن جسم بالغ ماء تقريباً.' },
      { en: 'Nine-tenths water would leave almost no room for tissues.', ar: 'تسعة أعشار ماء تترك تقريباً لا مكان لأنسجة جسم.' },
      { en: 'Three-tenths is closer to a dehydrated extreme than normal adults.', ar: 'ثلاثة أعشار أقرب لطرف جفاف من بالغين طبيعيين أصحاء.' },
    ],
  },
  'q-L07-025-02': {
    vignette: { en: 'At shift end the nurse totals the fluid balance chart columns.', ar: 'بنهاية وردية تجمع الممرضة أعمدة مخطط توازن سوائل المريض.' },
    optionRationales: [
      { en: 'Oral water enters the body, so it belongs in intake.', ar: 'ماء فموي يدخل جسماً، لذا ينتمي لعمود مدخول سوائل.' },
      { en: 'Intravenous saline is fluid given, counted as intake volume.', ar: 'محلول ملحي وريدي سائل معطى، يُحسب حجم مدخول.' },
      { en: 'Correct — vomit leaves the body and is measured as output.', ar: 'صحيح — قيء يغادر جسماً ويُقاس كإخراج سوائل للمريض.' },
      { en: 'Tube feed is delivered into the patient, so intake.', ar: 'غذاء أنبوبة يوصل للمريض، لذا هو مدخول سوائل.' },
    ],
  },
  'q-L07-025-03': {
    vignette: { en: 'Heart failure rounds compare several clues about overnight fluid change.', ar: 'جولات فشل قلب تقارن أدلة عدة عن تغير سوائل ليلي.' },
    optionRationales: [
      { en: 'Pulse changes with pain, fever and anxiety, not fluid alone.', ar: 'نبض يتغير مع ألم وحمى وقلق، لا سوائل وحدها.' },
      { en: 'Skin colour reflects perfusion and pigment, not volume precisely.', ar: 'لون جلد يعكس تروية وصبغة، لا حجماً بدقة كافية.' },
      { en: 'Appetite varies with mood and illness, not daily fluid shifts.', ar: 'شهية تتغير مع مزاج ومرض، لا تغيرات سوائل يومية.' },
      { en: 'Correct — daily body weight tracks fluid gain or loss most accurately.', ar: 'صحيح — وزن جسم يومي يتتبع كسب أو فقد سوائل بدقة.' },
    ],
  },
  'q-L07-025-04': {
    vignette: { en: 'Hourly urine volumes are charted for a critically ill adult patient.', ar: 'أحجام بول كل ساعة تُسجل لمريض بالغ بحالة حرجة.' },
    optionRationales: [
      { en: 'Correct — at least half a millilitre per kilogram hourly signals adequate perfusion.', ar: 'صحيح — نصف مليلتر على الأقل لكل كيلوغرام كل ساعة يشير لتروية كافية.' },
      { en: 'A few millilitres hourly would mean severe oliguria in adults.', ar: 'مليلترات قليلة كل ساعة تعني قلة بول شديدة ببالغين.' },
      { en: 'That volume hourly far exceeds the minimum expected renal output.', ar: 'ذلك الحجم كل ساعة يتجاوز كثيراً حد إخراج كلوي متوقع.' },
      { en: 'Tenfold the minimum would be polyuria, not a normal floor.', ar: 'عشرة أضعاف حد أدنى كثرة بول، لا أرضية طبيعية.' },
    ],
  },
  'q-L07-025-05': {
    vignette: { en: 'Intake from drinks, infusion and flush is set against urine and vomit.', ar: 'مدخول من مشروبات وتسريب ودفعة يقارن ببول وقيء المريض.' },
    optionRationales: [
      { en: 'A negative figure reverses the subtraction; intake actually exceeded output.', ar: 'رقم سالب يعكس طرحاً؛ مدخول تجاوز إخراجاً فعلاً هنا.' },
      { en: 'Correct — total intake minus total output leaves a positive retained balance.', ar: 'صحيح — مدخول كلي ناقص إخراج كلي يترك توازناً موجباً محتجزاً.' },
      { en: 'Zero would require intake and output to match exactly.', ar: 'صفر يتطلب تطابق مدخول وإخراج تماماً، وهو غير حاصل.' },
      { en: 'That figure is intake alone, forgetting to subtract output.', ar: 'ذلك الرقم مدخول وحده، ناسياً طرح إخراج سوائل المريض.' },
    ],
  },
  'q-L07-025-06': {
    vignette: { en: 'Weights jump around because each nurse weighs the patient differently.', ar: 'أوزان تقفز لأن كل ممرضة تزن المريض بطريقة مختلفة.' },
    optionRationales: [
      { en: 'Different scales introduce calibration differences that mimic fluid change.', ar: 'موازين مختلفة تدخل فروق معايرة تحاكي تغير سوائل حقيقياً.' },
      { en: 'After meals, food weight confuses the fluid trend being tracked.', ar: 'بعد وجبات، وزن طعام يربك اتجاه سوائل يُتتبع يومياً.' },
      { en: 'Correct — same time, scale and clothing isolate true fluid change.', ar: 'صحيح — نفس وقت وميزان وملابس يعزل تغير سوائل حقيقياً.' },
      { en: 'Shoes add variable weight that has nothing to do with fluid.', ar: 'أحذية تضيف وزناً متغيراً لا علاقة له بسوائل جسم.' },
    ],
  },
  'q-L07-025-07': {
    vignette: { en: 'Overnight weight rises sharply and both ankles look newly swollen.', ar: 'وزن ليلي يرتفع بحدة وكلا كاحلين يبدوان متورمين جديداً.' },
    optionRationales: [
      { en: 'Dehydration loses weight and dries tissues, opposite to this picture.', ar: 'جفاف يفقد وزناً ويجفف أنسجة، عكس هذه الصورة تماماً.' },
      { en: 'The chart shows gain, so weight loss contradicts the evidence.', ar: 'مخطط يظهر زيادة، ففقد وزن يناقض دليلاً مسجلاً هنا.' },
      { en: 'Low glucose causes sweating and confusion, not oedematous weight gain.', ar: 'جلوكوز منخفض يسبب تعرقاً وتشوشاً، لا زيادة وزن وذمية.' },
      { en: 'Correct — rapid gain with leg oedema means retained fluid accumulating.', ar: 'صحيح — زيادة سريعة مع وذمة ساق تعني سوائل محتجزاً تتراكم.' },
    ],
  },
  'q-L07-025-08': {
    vignette: { en: 'Hourly urine stays scanty for three hours in an average-sized adult.', ar: 'بول كل ساعة يبقى شحيحاً لثلاث ساعات ببالغ متوسط الحجم.' },
    optionRationales: [
      { en: 'Correct — report promptly; output this low signals inadequate renal perfusion.', ar: 'صحيح — أبلغ فوراً؛ إخراج بهذا الانخفاض يشير لتروية كلوية غير كافية.' },
      { en: 'Ignoring oliguria lets acute kidney injury develop unnoticed and untreated.', ar: 'تجاهل قلة بول يترك إصابة كلوية حادة تتطور دون ملاحظة.' },
      { en: 'Restricting fluids could worsen perfusion if hypovolaemia is the cause.', ar: 'تقييد سوائل قد يفاقم تروية إن نقص حجم هو سبب.' },
      { en: 'Documenting tomorrow delays treatment of a time-sensitive perfusion problem.', ar: 'توثيق غداً يؤخر علاج مشكلة تروية حساسة للوقت كثيراً.' },
    ],
  },
  'q-L07-025-09': {
    vignette: { en: 'A student sorts chart items into intake and output columns.', ar: 'طالب يفرز بنود مخطط لأعمدة مدخول وإخراج سوائل المريض.' },
    optionRationales: [
      { en: 'Oral sips enter the body and clearly count as intake.', ar: 'رشفات فموية تدخل جسماً وتُحسب مدخولاً بوضوح تام.' },
      { en: 'Correct — collected urine has left the body, so it is output.', ar: 'صحيح — بول مجمع غادر جسماً، لذا هو إخراج سوائل.' },
      { en: 'Antibiotic infusion volume is fluid given, therefore intake.', ar: 'حجم تسريب مضاد حيوي سائل معطى، لذا مدخول.' },
      { en: 'Enteral flush water enters the patient and counts as intake.', ar: 'ماء دفعة معوية يدخل مريضاً ويُحسب مدخول سوائل.' },
    ],
  },
  'q-L07-025-10': {
    vignette: { en: 'A heart failure patient shows positive balance and rising daily weight.', ar: 'مريض فشل قلب يظهر توازناً موجباً ووزناً يومياً صاعداً باستمرار.' },
    optionRationales: [
      { en: 'More fluids would add volume to an already overloaded circulation.', ar: 'سوائل أكثر تضيف حجماً لدورة محملة بالسوائل أصلاً.' },
      { en: 'Stopping weights removes the earliest warning of further retention.', ar: 'إيقاف أوزان يزيل تحذيراً مبكراً لاحتجاز سوائل إضافي.' },
      { en: 'Correct — report, assess breathing, and check fluid restriction orders promptly.', ar: 'صحيح — أبلغ، قيّم تنفساً، وافحص أوامر تقييد سوائل فوراً.' },
      { en: 'Reducing oxygen harms a patient whose lungs may be congesting.', ar: 'خفض أكسجين يؤذي مريضاً قد تحتقن رئتاه بالسوائل.' },
    ],
  },
  'q-L07-025-11': {
    vignette: { en: 'A febrile, sweating patient has a balance chart that looks reassuring.', ar: 'مريض محموم متعرق لديه مخطط توازن يبدو مطمئناً ظاهرياً.' },
    optionRationales: [
      { en: 'Insensible losses continue and actually rise with fever and sweating.', ar: 'فقد غير محسوس يستمر ويرتفع فعلاً مع حمى وتعرق.' },
      { en: 'They are estimated, never captured exactly by routine output measurement.', ar: 'تُقدر، لا تُلتقط بدقة أبداً بقياس إخراج روتيني.' },
      { en: 'Their danger is hidden loss, not a direct urine reduction.', ar: 'خطرها فقد خفي، لا خفض مباشر لبول المريض.' },
      { en: 'Correct — unmeasured fever losses mean the chart underestimates true fluid loss.', ar: 'صحيح — فقد حمى غير مقاس يعني مخططاً يقلل فقد سوائل حقيقياً.' },
    ],
  },
  'q-L07-025-12': {
    vignette: { en: 'A confused patient drinks from visitors cups and forgets every amount.', ar: 'مريض مشوش يشرب من أكواب زوار وينسى كل كمية شربها.' },
    optionRationales: [
      { en: 'Correct — nurse-measured volumes, bedside chart and family help prevent omissions.', ar: 'صحيح — أحجام تقيسها ممرضة ومخطط سرير ومساعدة عائلة تمنع إغفالاً.' },
      { en: 'Estimates from a confused patient are unreliable for balance decisions.', ar: 'تقديرات مريض مشوش غير موثوقة لقرارات توازن سوائل مهمة.' },
      { en: 'Skipping charting abandons monitoring exactly when accuracy matters most.', ar: 'تخطي تسجيل يهجر مراقبة بالضبط عندما دقة تهم أكثر.' },
      { en: 'Guessing at shift end fabricates numbers nobody actually measured.', ar: 'تخمين بنهاية وردية يختلق أرقاماً لم يقسها أحد فعلاً.' },
    ],
  },
  // quiz-NV-L07-026 — Dehydration: Causes, Assessment and Nursing Management
  'q-L07-026-01': {
    vignette: { en: 'After days of poor intake, mouth, skin and pulse are examined.', ar: 'بعد أيام مدخول ضعيف، فم وجلد ونبض تُفحص بعناية.' },
    optionRationales: [
      { en: 'A bounding pulse suggests volume excess, not a depleted circulation.', ar: 'نبض قافز يوحي بفائض حجم، لا دورة مستنزفة السوائل.' },
      { en: 'Pitting oedema is retained fluid in tissues, opposite of dehydration.', ar: 'وذمة انطباعية سوائل محتجزة بأنسجة، عكس جفاف جسم.' },
      { en: 'Correct — dry mucous membranes reflect reduced body water and saliva.', ar: 'صحيح — أغشية مخاطية جافة تعكس ماء جسم ولعاباً منخفضين.' },
      { en: 'Weight gain points to fluid retention rather than fluid loss.', ar: 'زيادة وزن تشير لاحتجاز سوائل لا فقد سوائل جسم.' },
    ],
  },
  'q-L07-026-02': {
    vignette: { en: 'A heatwave plan targets the group least able to compensate.', ar: 'خطة موجة حر تستهدف مجموعة أقل قدرة على تعويض.' },
    optionRationales: [
      { en: 'Healthy adults sense thirst and can fetch drinks independently.', ar: 'بالغون أصحاء يحسون عطشاً ويستطيعون جلب مشروبات مستقلين.' },
      { en: 'Athletes at rest have reserves and intact thirst responses.', ar: 'رياضيون براحة لديهم احتياطيات واستجابات عطش سليمة فعالة.' },
      { en: 'Teenagers drinking water are actively replacing their fluid losses.', ar: 'مراهقون يشربون ماء يستبدلون فقد سوائلهم بنشاط كافٍ.' },
      { en: 'Correct — older adults have blunted thirst, smaller reserves and renal limits.', ar: 'صحيح — كبار سن لديهم عطش بليد واحتياطيات أصغر وحدود كلوية.' },
    ],
  },
  'q-L07-026-03': {
    vignette: { en: 'A patient with mild dehydration can still swallow safely and steadily.', ar: 'مريض جفاف بسيط ما زال يبلع بأمان وبثبات جيد.' },
    optionRationales: [
      { en: 'Correct — oral rehydration solution replaces water and electrolytes through the gut.', ar: 'صحيح — محلول إماهة فموي يستبدل ماء وإلكتروليتات عبر أمعاء.' },
      { en: 'Insulin treats hyperglycaemia and would endanger a dehydrated normoglycaemic patient.', ar: 'إنسولين يعالج ارتفاع جلوكوز ويعرض مريضاً طبيعي سكر للخطر.' },
      { en: 'Antibiotics treat bacterial infection, not uncomplicated fluid volume deficit.', ar: 'مضادات حيوية تعالج عدوى بكتيرية، لا عجز حجم سوائل بسيطاً.' },
      { en: 'Vitamin K supports clotting and does not restore circulating volume.', ar: 'فيتامين كاف يدعم تخثراً ولا يستعيد حجم دورة دموية.' },
    ],
  },
  'q-L07-026-04': {
    vignette: { en: 'An infant with diarrhoea is examined and the soft spot assessed.', ar: 'رضيع بإسهال يُفحص ويُقيّم يافوخه الأمامي بعناية سريرية.' },
    optionRationales: [
      { en: 'A bulging fontanelle suggests raised intracranial pressure, not dehydration.', ar: 'يافوخ منتفخ يوحي بضغط داخل جمجمة مرتفع، لا جفافاً.' },
      { en: 'Correct — a sunken fontanelle shows significant fluid volume has been lost.', ar: 'صحيح — يافوخ غائر يظهر فقد حجم سوائل كبيراً بالجسم.' },
      { en: 'Warm flushed skin fits fever or environment, not volume depletion.', ar: 'جلد دافئ محمر يناسب حمى أو بيئة، لا استنزاف حجم.' },
      { en: 'Excess tears argue against dehydration; dry eyes are expected instead.', ar: 'دموع زائدة تجادل ضد جفاف؛ عيون جافة متوقعة بدلاً.' },
    ],
  },
  'q-L07-026-05': {
    vignette: { en: 'Three days of diarrhoea leave low pressure, racing pulse and scanty dark urine.', ar: 'ثلاثة أيام إسهال تترك ضغطاً منخفضاً ونبضاً متسارعاً وبولاً داكناً شحيحاً.' },
    optionRationales: [
      { en: 'Tea cannot resuscitate a hypovolaemic circulation quickly or safely.', ar: 'شاي لا يستطيع إنعاش دورة ناقصة حجم بسرعة أو أمان.' },
      { en: 'Antidiarrhoeals mask losses while perfusion keeps deteriorating underneath.', ar: 'مضادات إسهال تخفي فقداً بينما تروية تتدهور تحتها باستمرار.' },
      { en: 'Correct — report urgently and anticipate intravenous fluid replacement for hypovolaemia.', ar: 'صحيح — أبلغ عاجلاً وتوقع استبدال سوائل وريدياً لنقص حجم دم.' },
      { en: 'Recording only watches shock develop without treating its cause.', ar: 'تسجيل فقط يراقب صدمة تتطور دون علاج سببها الأساسي.' },
    ],
  },
  'q-L07-026-06': {
    vignette: { en: 'Blood results return for a patient who has barely drunk for days.', ar: 'نتائج دم تعود لمريض بالكاد شرب منذ أيام عدة.' },
    optionRationales: [
      { en: 'Low urine concentration suggests dilute urine, opposite of water conservation.', ar: 'تركيز بول منخفض يوحي ببول مخفف، عكس حفظ ماء.' },
      { en: 'Sodium alone can move either way depending on loss type.', ar: 'صوديوم وحده قد يتحرك أي اتجاه حسب نوع فقد.' },
      { en: 'Low urea does not show the prerenal pattern of dehydration.', ar: 'يوريا منخفضة لا تظهر نمط قبل كلوي لجفاف جسم.' },
      { en: 'Correct — raised urea and haematocrit reflect haemoconcentration from fluid loss.', ar: 'صحيح — يوريا وهيماتوكريت مرتفعان يعكسان تركز دم من فقد سوائل.' },
    ],
  },
  'q-L07-026-07': {
    vignette: { en: 'During rehydration an older adult becomes breathless with new crackles.', ar: 'أثناء إماهة يصبح كبير سن ضيق نفس مع خراخر جديدة.' },
    optionRationales: [
      { en: 'Correct — slow the infusion, sit upright, give oxygen to target and report.', ar: 'صحيح — أبطئ تسريباً، اجلسه منتصباً، أعطِ أكسجيناً لهدف وأبلغ.' },
      { en: 'Increasing rate pours more fluid into congesting lungs dangerously.', ar: 'زيادة معدل تصب سوائل أكثر لرئتين محتقنتين بخطر كبير.' },
      { en: 'Lying flat worsens pulmonary congestion and breathlessness in overload.', ar: 'استلقاء مسطح يفاقم احتقاناً رئوياً وضيق نفس بفرط سوائل.' },
      { en: 'More fluid is the problem here, not the treatment needed.', ar: 'سوائل أكثر هي مشكلة هنا، لا علاج مطلوب للمريض.' },
    ],
  },
  'q-L07-026-08': {
    vignette: { en: 'Parents take home a child recovering from diarrhoea and vomiting.', ar: 'والدان يأخذان منزلاً طفلاً يتعافى من إسهال وقيء متكرر.' },
    optionRationales: [
      { en: 'Stopping fluids guarantees dehydration will deepen at home unnoticed.', ar: 'إيقاف سوائل يضمن تعمق جفاف بالمنزل دون ملاحظة.' },
      { en: 'Correct — oral rehydration solution, plus seek help if urine stops for hours.', ar: 'صحيح — محلول إماهة فموي، مع طلب مساعدة إن توقف بول ساعات.' },
      { en: 'Juice alone is sugary, low in salts and can worsen diarrhoea.', ar: 'عصير وحده سكري، قليل أملاح وقد يفاقم إسهال طفل.' },
      { en: 'Waiting without monitoring misses dehydration until it becomes severe.', ar: 'انتظار دون مراقبة يفوت جفافاً حتى يصبح شديداً خطيراً.' },
    ],
  },
  'q-L07-026-09': {
    vignette: { en: 'Blood pressure is measured lying, then again after standing up.', ar: 'ضغط دم يُقاس مستلقياً، ثم مجدداً بعد وقوف المريض.' },
    optionRationales: [
      { en: 'A rise on standing is compensation, not a postural drop.', ar: 'ارتفاع عند وقوف تعويض، لا هبوط وضعي بضغط دم.' },
      { en: 'No change shows circulation coping with position change adequately.', ar: 'لا تغير يظهر دورة تتحمل تغير وضع بشكل كافٍ.' },
      { en: 'Correct — a systolic fall of that size on standing suggests hypovolaemia.', ar: 'صحيح — هبوط انقباضي بهذا الحجم عند وقوف يوحي بنقص حجم.' },
      { en: 'A tiny fall sits within normal variation and measurement error.', ar: 'هبوط ضئيل ضمن تغير طبيعي وخطأ قياس محتمل.' },
    ],
  },
  'q-L07-026-10': {
    vignette: { en: 'A patient with dementia arrives confused, dry-tongued and with high sodium.', ar: 'مريض خرف يصل مشوشاً، جاف لسان وبصوديوم مرتفع بالدم.' },
    optionRationales: [
      { en: 'Rapid free water can swell adapted brain cells and cause seizures.', ar: 'ماء حر سريع قد يورم خلايا دماغ متكيفة ويسبب نوبات.' },
      { en: 'Restricting fluids deepens the water deficit driving high sodium.', ar: 'تقييد سوائل يعمق عجز ماء يقود صوديوماً مرتفعاً بالدم.' },
      { en: 'Antipsychotics sedate confusion without correcting its dehydration cause.', ar: 'مضادات ذهان تخدر تشوشاً دون تصحيح سبب جفافه الأساسي.' },
      { en: 'Correct — gradual rehydration as ordered with frequent sodium checks protects the brain.', ar: 'صحيح — إماهة تدريجية كما وُصفت مع فحوصات صوديوم متكررة تحمي دماغاً.' },
    ],
  },
  'q-L07-026-11': {
    vignette: { en: 'Four patients start rehydration and monitoring resources must be prioritised.', ar: 'أربعة مرضى يبدؤون إماهة وموارد مراقبة يجب ترتيب أولوياتها.' },
    optionRationales: [
      { en: 'Correct — elderly heart failure tolerates fluid poorly and overloads easily.', ar: 'صحيح — فشل قلب كبير سن يتحمل سوائل ضعيفاً ويفرط بسهولة.' },
      { en: 'A healthy young adult compensates for fluid shifts robustly.', ar: 'بالغ شاب سليم يعوض تغيرات سوائل بقوة ومرونة.' },
      { en: 'Mild thirst in a child needs fluids and routine observation.', ar: 'عطش بسيط بطفل يحتاج سوائل ومراقبة روتينية فقط.' },
      { en: 'An athlete after training usually rehydrates safely by mouth.', ar: 'رياضي بعد تدريب يماه عادة بأمان عبر فمه.' },
    ],
  },
  'q-L07-026-12': {
    vignette: { en: 'Vomiting, dark urine and a dry mouth are clustered into a nursing diagnosis.', ar: 'قيء وبول داكن وفم جاف تُجمع بتشخيص تمريضي واحد.' },
    optionRationales: [
      { en: 'Excess fluid volume would show oedema, crackles and weight gain.', ar: 'حجم سوائل زائد يظهر وذمة وخراخر وزيادة وزن.' },
      { en: 'Correct — these findings match deficient fluid volume needing replacement and reassessment.', ar: 'صحيح — هذه نتائج تطابق حجم سوائل ناقصاً يحتاج استبدالاً وإعادة تقييم.' },
      { en: 'Mobility may suffer secondarily, but it is not the core problem.', ar: 'حركة قد تعاني ثانوياً، لكنها ليست مشكلة أساسية هنا.' },
      { en: 'Coping concerns do not explain dark urine and dry mucosa.', ar: 'مخاوف تكيف لا تفسر بولاً داكناً ومخاطية جافة للمريض.' },
    ],
  },
};
