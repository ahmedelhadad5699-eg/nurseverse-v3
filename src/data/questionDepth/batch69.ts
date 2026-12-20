/**
 * Question depth, batch 69 — quiz-NV-L07-027 (Overhydration and Fluid
 * Overload: Assessment and Care), quiz-NV-L07-028 (Hyponatremia: Causes,
 * Signs and Nursing Care), quiz-NV-L07-029 (Hypernatremia: Causes, Signs
 * and Nursing Care), quiz-NV-L07-030 (Hypokalemia: Causes, Signs and
 * Nursing Care), quiz-NV-L07-032 (Calcium Imbalances: Hypocalcemia and
 * Hypercalcemia) and quiz-NV-L07-033 (Magnesium and Phosphate
 * Imbalances).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH69_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L07-027 — Overhydration and Fluid Overload: Assessment and Care
  'q-L07-027-01': {
    vignette: { en: 'Lung sounds and the weight chart are compared on morning rounds.', ar: 'أصوات رئة ومخطط وزن يُقارنان بجولات صباحية على مرضى.' },
    optionRationales: [
      { en: 'Dry mouth points toward deficit, not excess body fluid.', ar: 'فم جاف يشير لعجز، لا فائض سوائل جسم مريض.' },
      { en: 'Sunken eyes appear with dehydration and lost tissue fluid.', ar: 'عيون غائرة تظهر مع جفاف وفقد سوائل أنسجة جسم.' },
      { en: 'Weight loss argues against retained fluid accumulating in tissues.', ar: 'فقد وزن يجادل ضد سوائل محتجزاً تتراكم بأنسجة جسم.' },
      { en: 'Correct — crackles with rapid gain mean fluid congesting the lungs.', ar: 'صحيح — خراخر مع زيادة سريعة تعني سوائل تحتقن بالرئتين.' },
    ],
  },
  'q-L07-027-02': {
    vignette: { en: 'A breathless overloaded patient keeps sliding down the bed pillows.', ar: 'مريض فرط سوائل ضيق نفس ينزلق أسفل وسائد سريره.' },
    optionRationales: [
      { en: 'Correct — sitting upright reduces venous return and eases congested breathing.', ar: 'صحيح — جلوس منتصب يخفض عودة وريدية ويخفف تنفساً محتقناً.' },
      { en: 'Lying flat floods the lungs with returning fluid and worsens dyspnoea.', ar: 'استلقاء مسطح يغمر رئتين بسوائل عائدة ويفاقم ضيق نفس.' },
      { en: 'Head-down positioning drives more fluid toward the chest dangerously.', ar: 'وضع رأس لأسفل يقود سوائل أكثر نحو صدر بخطر.' },
      { en: 'Prone positioning is not the response for acute pulmonary congestion.', ar: 'وضع انبطاح ليس استجابة لاحتقان رئوي حاد عند مريض.' },
    ],
  },
  'q-L07-027-03': {
    vignette: { en: 'The prescription chart is checked for a drug that removes excess fluid.', ar: 'مخطط وصفات يُفحص لدواء يزيل سوائل زائدة من جسم.' },
    optionRationales: [
      { en: 'Warfarin thins blood for clots; it does not diurese fluid.', ar: 'وارفارين يرقق دماً لجلطات؛ لا يدر سوائل جسم.' },
      { en: 'Correct — furosemide is a loop diuretic that increases urine fluid excretion.', ar: 'صحيح — فوروسيميد مدر عروي يزيد إخراج سوائل بالبول.' },
      { en: 'Insulin lowers glucose and can shift potassium, not remove volume.', ar: 'إنسولين يخفض جلوكوزاً وقد يغير بوتاسيوم، لا يزيل حجماً.' },
      { en: 'Paracetamol treats pain and fever without diuretic action whatsoever.', ar: 'باراسيتامول يعالج ألماً وحمى دون فعل مدر للبول.' },
    ],
  },
  'q-L07-027-04': {
    vignette: { en: 'A heart failure patient asks why the scales matter every morning.', ar: 'مريض فشل قلب يسأل لماذا ميزان يهم كل صباح.' },
    optionRationales: [
      { en: 'Muscle does not swell overnight to explain sudden scale changes.', ar: 'عضلات لا تنتفخ ليلاً لتفسير تغيرات ميزان مفاجئة سريعة.' },
      { en: 'Bone growth is far too slow for daily weight swings.', ar: 'نمو عظم بطيء جداً لتقلبات وزن يومية عند مريض.' },
      { en: 'Correct — retained fluid has weight, so gain reveals overload early.', ar: 'صحيح — سوائل محتجزة لها وزن، فزيادة تكشف فرطاً مبكراً.' },
      { en: 'Skin thickening does not account for rapid kilogram-scale changes.', ar: 'سماكة جلد لا تفسر تغيرات سريعة بمقياس كيلوغرامات يومية.' },
    ],
  },
  'q-L07-027-05': {
    vignette: { en: 'Frothy sputum, crackles and panic develop while intravenous fluids run.', ar: 'بلغم رغوي وخراخر وذعر تتطور بينما سوائل وريدية تعمل.' },
    optionRationales: [
      { en: 'Increasing rate adds volume to lungs already drowning in fluid.', ar: 'زيادة معدل تضيف حجماً لرئتين تغرقان بسوائل أصلاً.' },
      { en: 'Offering water adds intake and delays emergency treatment needed.', ar: 'تقديم ماء يضيف مدخولاً ويؤخر علاجاً طارئاً مطلوباً فوراً.' },
      { en: 'Reassurance alone leaves pulmonary oedema progressing without intervention.', ar: 'طمأنة وحدها تترك وذمة رئوية تتقدم دون تدخل علاجي.' },
      { en: 'Correct — stop infusion, sit upright and call for urgent help.', ar: 'صحيح — أوقف تسريباً، اجلسه منتصباً واطلب مساعدة عاجلة فوراً.' },
    ],
  },
  'q-L07-027-06': {
    vignette: { en: 'Bloods are reviewed after several days of loop diuretic therapy.', ar: 'تحاليل تُراجع بعد أيام عدة علاج مدر عروي للمريض.' },
    optionRationales: [
      { en: 'Correct — furosemide wastes potassium in urine, risking hypokalaemia and arrhythmia.', ar: 'صحيح — فوروسيميد يهدر بوتاسيوم بالبول، مخاطراً بنقصه واضطراب نظم.' },
      { en: 'Chloride shifts occur, but potassium loss is the monitored danger.', ar: 'تغيرات كلوريد تحدث، لكن فقد بوتاسيوم خطر يُراقب.' },
      { en: 'Iron relates to anaemia, not loop diuretic electrolyte losses.', ar: 'حديد يتعلق بفقر دم، لا فقد إلكتروليت مدر عروي.' },
      { en: 'Copper is a trace element untouched by routine diuretic monitoring.', ar: 'نحاس عنصر نزر لا تمسه مراقبة مدر روتينية عادة.' },
    ],
  },
  'q-L07-027-07': {
    vignette: { en: 'Swollen legs weep slightly and the stretched skin looks fragile.', ar: 'ساقان متورمتان تنضحان قليلاً وجلد مشدود يبدو هشاً جداً.' },
    optionRationales: [
      { en: 'Vigorous rubbing shears fragile oedematous skin and opens infection routes.', ar: 'فرك قوي يقص جلداً وذمياً هشاً ويفتح طرق عدوى.' },
      { en: 'Correct — elevate legs to reduce venous pressure and protect skin gently.', ar: 'صحيح — ارفع ساقين لخفض ضغط وريدي واحمِ جلداً بلطف.' },
      { en: 'Tight bandaging can impair circulation in already compromised limbs.', ar: 'رباط محكم قد يضعف دورة بأطراف متضررة أصلاً بشدة.' },
      { en: 'Leaving skin wet macerates it and invites breakdown and cellulitis.', ar: 'ترك جلد رطباً يعطنه ويدعو تكسراً والتهاب نسيج خلوي.' },
    ],
  },
  'q-L07-027-08': {
    vignette: { en: 'Neck veins are inspected with the patient reclined at an angle.', ar: 'أوردة رقبة تُفحص والمريض متكئ بزاوية على سريره.' },
    optionRationales: [
      { en: 'Dry mucosa suggests volume deficit, not right-sided congestion.', ar: 'مخاطية جافة توحي بعجز حجم، لا احتقان جانب أيمن.' },
      { en: 'A thready pulse fits low volume rather than raised venous pressure.', ar: 'نبض خيطي يناسب حجماً منخفضاً لا ضغطاً وريدياً مرتفعاً.' },
      { en: 'Correct — distended neck veins show raised central venous pressure from overload.', ar: 'صحيح — أوردة رقبة منتفخة تظهر ضغطاً وريدياً مركزياً مرتفعاً من فرط.' },
      { en: 'Flat neck veins argue against venous congestion being present.', ar: 'أوردة رقبة مسطحة تجادل ضد وجود احتقان وريدي حالياً.' },
    ],
  },
  'q-L07-027-09': {
    vignette: { en: 'A unit audits how intravenous fluids accidentally ran too fast overnight.', ar: 'وحدة تدقق كيف سوائل وريدية عملت بسرعة زائدة ليلاً.' },
    optionRationales: [
      { en: 'Gravity running quickly is exactly how accidental overload happens.', ar: 'جاذبية تعمل بسرعة هي بالضبط كيف يحدث فرط عرضي.' },
      { en: 'Fluids without records hide cumulative volume until lungs declare it.', ar: 'سوائل دون سجلات تخفي حجماً تراكمياً حتى تعلنه رئتان.' },
      { en: 'Ignoring weights removes the early warning of retained fluid.', ar: 'تجاهل أوزان يزيل تحذيراً مبكراً لسوائل محتجزة بالجسم.' },
      { en: 'Correct — pump control with checked rates and orders prevents accidental over-infusion.', ar: 'صحيح — ضبط مضخة مع فحص معدلات وأوامر يمنع فرط تسريب عرضياً.' },
    ],
  },
  'q-L07-027-10': {
    vignette: { en: 'A dialysis patient remains severely breathless despite diuretic treatment attempts.', ar: 'مريض غسيل يبقى ضيق نفس شديداً رغم محاولات علاج مدر.' },
    optionRationales: [
      { en: 'Correct — escalate for urgent dialysis or ultrafiltration to remove fluid directly.', ar: 'صحيح — صعّد لغسيل عاجل أو ترشيح فائق لإزالة سوائل مباشرة.' },
      { en: 'More oral fluids add volume kidneys cannot excrete at all.', ar: 'سوائل فموية أكثر تضيف حجماً لا تخرجه كليتان أبداً.' },
      { en: 'Saline infusion worsens overload in a patient already drowning.', ar: 'تسريب ملحي يفاقم فرطاً بمريض يغرق بسوائل أصلاً.' },
      { en: 'Waiting risks respiratory failure while refractory overload persists untreated.', ar: 'انتظار يخاطر بفشل تنفسي بينما فرط مقاوم يستمر دون علاج.' },
    ],
  },
  'q-L07-027-11': {
    vignette: { en: 'Discharge teaching ends and the patient repeats the plan back.', ar: 'تعليم خروج ينتهي والمريض يعيد خطة لطاقم تمريض.' },
    optionRationales: [
      { en: 'Skipping weights misses the earliest sign of fluid retention returning.', ar: 'تخطي أوزان يفوت علامة مبكرة لعودة احتجاز سوائل جسم.' },
      { en: 'Correct — daily morning weights with a clear call threshold enable early action.', ar: 'صحيح — أوزان صباح يومية مع حد اتصال واضح تمكن إجراء مبكراً.' },
      { en: 'Unlimited drinking can overwhelm a failing heart with volume.', ar: 'شرب بلا حد قد يرهق قلباً فاشلاً بحجم سوائل.' },
      { en: 'Added salt retains water and directly worsens heart failure congestion.', ar: 'ملح مضاف يحتجز ماء ويفاقم احتقان فشل قلب مباشرة.' },
    ],
  },
  'q-L07-027-12': {
    vignette: { en: 'Cramps, weakness and a new ECG wave appear on diuretic therapy.', ar: 'تشنجات وضعف وموجة تخطيط جديدة تظهر على علاج مدر.' },
    optionRationales: [
      { en: 'High potassium gives peaked T waves, not U waves with cramps.', ar: 'بوتاسيوم عالٍ يعطي موجات تي مدببة، لا موجات يو بتشنجات.' },
      { en: 'High calcium causes constipation and polyuria, not this ECG pattern.', ar: 'كالسيوم عالٍ يسبب إمساكاً وكثرة بول، لا نمط تخطيط هذا.' },
      { en: 'Correct — diuretic potassium loss causes cramps, weakness and U waves.', ar: 'صحيح — فقد بوتاسيوم مدر يسبب تشنجات وضعفاً وموجات يو.' },
      { en: 'High sodium causes thirst and confusion, not U wave changes.', ar: 'صوديوم عالٍ يسبب عطشاً وتشوشاً، لا تغيرات موجة يو.' },
    ],
  },
  // quiz-NV-L07-028 — Hyponatremia: Causes, Signs and Nursing Care
  'q-L07-028-01': {
    vignette: { en: 'A laboratory result is flagged and the nurse checks the reference range.', ar: 'نتيجة مختبر تُعلم والممرضة تفحص نطاقاً مرجعياً لصوديوم دم.' },
    optionRationales: [
      { en: 'Correct — below the normal range lower limit defines hyponatraemia in adults.', ar: 'صحيح — تحت حد أدنى نطاق طبيعي يعرف نقص صوديوم ببالغين.' },
      { en: 'That value is the top of normal, above which hypernatraemia begins.', ar: 'تلك قيمة قمة طبيعي، فوقها يبدأ فرط صوديوم دم.' },
      { en: 'Well above normal describes hypernatraemia, the opposite electrolyte disorder.', ar: 'فوق طبيعي كثيراً يصف فرط صوديوم، اضطراب إلكتروليت معاكس.' },
      { en: 'Only very low values would miss milder hyponatraemia needing attention.', ar: 'قيم منخفضة جداً فقط تفوت نقصاً أخف يحتاج انتباهاً.' },
    ],
  },
  'q-L07-028-02': {
    vignette: { en: 'Sodium falls and the patient complains of headache and muddled thinking.', ar: 'صوديوم يهبط والمريض يشكو صداعاً وتفكيراً مشوشاً غير واضح.' },
    optionRationales: [
      { en: 'Hunger is not a neurological effect of low serum sodium.', ar: 'جوع ليس تأثيراً عصبياً لصوديوم مصل منخفض بالدم.' },
      { en: 'Correct — water shifting into brain cells causes headache and confusion.', ar: 'صحيح — ماء ينتقل لخلايا دماغ يسبب صداعاً وتشوشاً ذهنياً.' },
      { en: 'Tinnitus alone points toward ear problems, not cerebral cell swelling.', ar: 'طنين وحده يشير لمشاكل أذن، لا تورم خلايا دماغ.' },
      { en: 'Hair loss develops over months from other causes entirely.', ar: 'فقد شعر يتطور عبر أشهر من أسباب أخرى تماماً.' },
    ],
  },
  'q-L07-028-03': {
    vignette: { en: 'Medication review searches for the culprit behind falling sodium levels.', ar: 'مراجعة أدوية تبحث عن مذنب خلف هبوط مستويات صوديوم دم.' },
    optionRationales: [
      { en: 'Vitamin D affects calcium balance, not renal sodium wasting.', ar: 'فيتامين دال يؤثر توازن كالسيوم، لا هدر صوديوم كلوياً.' },
      { en: 'Antacids act on gastric acid without driving hyponatraemia commonly.', ar: 'مضادات حموضة تعمل على حمض معدة دون قيادة نقص صوديوم.' },
      { en: 'Correct — thiazide diuretics promote sodium loss and water retention together.', ar: 'صحيح — مدرات ثيازيد تعزز فقد صوديوم واحتجاز ماء معاً.' },
      { en: 'Statins lower cholesterol and are not a typical sodium culprit.', ar: 'ستاتينات تخفض كوليسترولاً وليست مذنب صوديوم نموذجياً معروفاً.' },
    ],
  },
  'q-L07-028-04': {
    vignette: { en: 'Severe hyponatraemia worsens and neurological observations become more frequent.', ar: 'نقص صوديوم شديد يتفاقم وملاحظات عصبية تصبح أكثر تكراراً.' },
    optionRationales: [
      { en: 'Constipation alone understates the cerebral danger of severe hyponatraemia.', ar: 'إمساك وحده يقلل خطراً دماغياً لنقص صوديوم شديد كثيراً.' },
      { en: 'Hair growth has no connection to acute brain cell swelling.', ar: 'نمو شعر لا علاقة له بتورم خلايا دماغ حاد.' },
      { en: 'Sneezing is an airway reflex unrelated to sodium shifts.', ar: 'عطس منعكس مجرى هواء لا علاقة له بتغيرات صوديوم.' },
      { en: 'Correct — cerebral oedema from severe hyponatraemia can trigger seizures and coma.', ar: 'صحيح — وذمة دماغية من نقص شديد قد تثير نوبات وغيبوبة.' },
    ],
  },
  'q-L07-028-05': {
    vignette: { en: 'SIADH keeps urine concentrated while serum sodium drifts downward steadily.', ar: 'متلازمة إفراز هرمون مضاد إدرار تبقي بولاً مركزاً وصوديوماً هابطاً.' },
    optionRationales: [
      { en: 'Correct — restricting water counters retention and lets sodium rise gradually.', ar: 'صحيح — تقييد ماء يقاوم احتجازاً ويترك صوديوماً يرتفع تدريجياً.' },
      { en: 'Large water volumes dilute sodium further in water-retaining SIADH.', ar: 'أحجام ماء كبيرة تخفف صوديوماً أكثر بمتلازمة احتجاز ماء.' },
      { en: 'Loop diuretics alone do not address inappropriate antidiuretic hormone action.', ar: 'مدرات عروية وحدها لا تعالج فعل هرمون مضاد إدرار غير مناسب.' },
      { en: 'Dextrose infusion adds free water and lowers sodium further.', ar: 'تسريب دكستروز يضيف ماء حراً ويخفض صوديوماً أكثر فأكثر.' },
    ],
  },
  'q-L07-028-06': {
    vignette: { en: 'Correction targets are set deliberately slow despite a very low sodium.', ar: 'أهداف تصحيح توضع بطيئة عمداً رغم صوديوم منخفض جداً.' },
    optionRationales: [
      { en: 'Saving fluid is irrelevant beside protecting the adapted brain.', ar: 'توفير سوائل غير مهم بجانب حماية دماغ متكيف حالياً.' },
      { en: 'Correct — rapid rises shrink brain cells and cause osmotic demyelination.', ar: 'صحيح — ارتفاعات سريعة تنكمش خلايا دماغ وتسبب إزالة ميالين أسموزية.' },
      { en: 'Potassium shifts are monitored separately from sodium correction speed.', ar: 'تغيرات بوتاسيوم تُراقب منفصلة عن سرعة تصحيح صوديوم دم.' },
      { en: 'Oedema prevention is not why correction pace is limited.', ar: 'منع وذمة ليس سبب تحديد سرعة تصحيح صوديوم.' },
    ],
  },
  'q-L07-028-07': {
    vignette: { en: 'A marathon runner collapses confused after drinking water at every station.', ar: 'عداء ماراثون ينهار مشوشاً بعد شرب ماء بكل محطة.' },
    optionRationales: [
      { en: 'Dehydration would concentrate sodium upward, not dilute it downward.', ar: 'جفاف يركز صوديوماً لأعلى، لا يخففه لأسفل بالدم.' },
      { en: 'High potassium causes ECG changes, not this dilutional confusion picture.', ar: 'بوتاسيوم عالٍ يسبب تغيرات تخطيط، لا صورة تشوش تخفيفية هذه.' },
      { en: 'Correct — excess hypotonic intake during exercise dilutes serum sodium dangerously.', ar: 'صحيح — مدخول منخفض توتر زائد أثناء تمرين يخفف صوديوماً بخطر.' },
      { en: 'Low glucose can confuse, but low sodium after water loading fits.', ar: 'جلوكوز منخفض قد يشوش، لكن صوديوماً منخفضاً بعد ماء يناسب.' },
    ],
  },
  'q-L07-028-08': {
    vignette: { en: 'Drowsiness deepens with sodium well below the normal range today.', ar: 'نعاس يتعمق مع صوديوم تحت نطاق طبيعي كثيراً اليوم.' },
    optionRationales: [
      { en: 'Encouraging fluids adds free water and dilutes sodium further.', ar: 'تشجيع سوائل يضيف ماء حراً ويخفف صوديوماً أكثر.' },
      { en: 'Salt tablets without orders risk uncontrolled correction and harm.', ar: 'أقراص ملح دون أوامر تخاطر بتصحيح غير مضبوط وضرر.' },
      { en: 'Reducing monitoring misses seizures or falling consciousness developing silently.', ar: 'خفض مراقبة يفوت نوبات أو هبوط وعي يتطور صامتاً.' },
      { en: 'Correct — seizure precautions with frequent neuro checks protect this vulnerable patient.', ar: 'صحيح — احتياطات نوبات مع فحوصات عصبية متكررة تحمي مريضاً ضعيفاً هذا.' },
    ],
  },
  'q-L07-028-09': {
    vignette: { en: 'Hypertonic saline infuses and repeat blood sampling is being timed.', ar: 'محلول ملحي مفرط توتر يسرب وأخذ دم متكرر يُوقت.' },
    optionRationales: [
      { en: 'Correct — frequent sodium checks catch overcorrection before demyelination risk grows.', ar: 'صحيح — فحوصات صوديوم متكررة تلتقط فرط تصحيح قبل نمو خطر.' },
      { en: 'Weekly checks would miss rapid shifts during hypertonic infusion entirely.', ar: 'فحوصات أسبوعية تفوت تغيرات سريعة أثناء تسريب مفرط توتر.' },
      { en: 'Monthly monitoring is dangerously sparse for an active correction infusion.', ar: 'مراقبة شهرية متناثرة بخطر لتسريب تصحيح نشط حالياً بالمريض.' },
      { en: 'Never checking leaves correction speed completely uncontrolled and unsafe.', ar: 'عدم فحص أبداً يترك سرعة تصحيح غير مضبوطة وغير آمنة.' },
    ],
  },
  'q-L07-028-10': {
    vignette: { en: 'Overnight results show sodium jumped far more than the planned target.', ar: 'نتائج ليلية تظهر صوديوماً قفز أكثر بكثير من هدف مخطط.' },
    optionRationales: [
      { en: 'Calling it good progress ignores demyelination risk from rapid correction.', ar: 'تسميته تقدماً جيداً تتجاهل خطر إزالة ميالين من تصحيح سريع.' },
      { en: 'Correct — report urgently; that rise exceeds safe correction limits.', ar: 'صحيح — أبلغ عاجلاً؛ ذلك ارتفاع يتجاوز حدود تصحيح آمنة.' },
      { en: 'More saline pushes sodium higher and compounds overcorrection harm.', ar: 'محلول ملحي أكثر يدفع صوديوماً أعلى ويضاعف ضرر فرط تصحيح.' },
      { en: 'Stopping monitoring abandons the patient during highest-risk correction phase.', ar: 'إيقاف مراقبة يهجر مريضاً أثناء مرحلة تصحيح أعلى خطراً.' },
    ],
  },
  'q-L07-028-11': {
    vignette: { en: 'Oedematous heart failure coexists with a low serum sodium result.', ar: 'فشل قلب وذمي يتعايش مع نتيجة صوديوم مصل منخفضة.' },
    optionRationales: [
      { en: 'A saline bolus adds volume and worsens oedema and congestion.', ar: 'دفعة محلول ملحي تضيف حجماً وتفاقم وذمة واحتقاناً قلبياً.' },
      { en: 'Unlimited water dilutes sodium and expands overload further still.', ar: 'ماء بلا حد يخفف صوديوماً ويوسع فرط سوائل أكثر.' },
      { en: 'Correct — fluid restriction with diuretic review treats hypervolaemic hyponatraemia appropriately.', ar: 'صحيح — تقييد سوائل مع مراجعة مدر يعالج نقص صوديوم فرط حجم.' },
      { en: 'Salt tablets alone ignore the excess water driving dilution.', ar: 'أقراص ملح وحدها تتجاهل ماء زائداً يقود تخفيف صوديوم.' },
    ],
  },
  'q-L07-028-12': {
    vignette: { en: 'Discharge teaching is checked by asking the patient to explain fluid plans.', ar: 'تعليم خروج يُفحص بسؤال مريض شرح خطط سوائل يومية.' },
    optionRationales: [
      { en: 'Following a fluid limit shows the core teaching landed well.', ar: 'اتباع حد سوائل يظهر تعليماً أساسياً وصل جيداً للمريض.' },
      { en: 'Daily weighing helps detect fluid shifts early at home.', ar: 'وزن يومي يساعد كشف تغيرات سوائل مبكراً بالمنزل.' },
      { en: 'Reporting confusion seeks help for a key warning symptom.', ar: 'إبلاغ تشوش يطلب مساعدة لعرض تحذير رئيسي مهم.' },
      { en: 'Correct — drinking unlimited water worsens hyponatraemia and needs reteaching.', ar: 'صحيح — شرب ماء بلا حد يفاقم نقص صوديوم ويحتاج إعادة تعليم.' },
    ],
  },
  // quiz-NV-L07-029 — Hypernatremia: Causes, Signs and Nursing Care
  'q-L07-029-01': {
    vignette: { en: 'A flagged sodium result sits above the laboratory reference range.', ar: 'نتيجة صوديوم معلمة تقع فوق نطاق مرجعي مخبري طبيعي.' },
    optionRationales: [
      { en: 'That value is the lower limit of normal, not hypernatraemia.', ar: 'تلك قيمة حد أدنى طبيعي، لا فرط صوديوم دم.' },
      { en: 'Correct — above the normal upper limit defines hypernatraemia, usually water deficit.', ar: 'صحيح — فوق حد أعلى طبيعي يعرف فرط صوديوم، عادة عجز ماء.' },
      { en: 'Well below normal describes hyponatraemia, the opposite disorder entirely.', ar: 'تحت طبيعي كثيراً يصف نقص صوديوم، اضطراباً معاكساً تماماً.' },
      { en: 'A very low value cannot define a high sodium state.', ar: 'قيمة منخفضة جداً لا تعرف حالة صوديوم مرتفع بالدم.' },
    ],
  },
  'q-L07-029-02': {
    vignette: { en: 'Sodium climbs and the patient keeps asking desperately for water.', ar: 'صوديوم يرتفع والمريض يستمر طلب ماء بيأس شديد متكرر.' },
    optionRationales: [
      { en: 'Cold intolerance suggests thyroid problems, not hyperosmolality driving thirst.', ar: 'عدم تحمل برد يوحي بمشاكل درقية، لا فرط أسمولية يقود عطشاً.' },
      { en: 'Hair loss is unrelated to acute serum sodium elevation.', ar: 'فقد شعر لا علاقة له بارتفاع صوديوم مصل حاد.' },
      { en: 'Correct — hyperosmolality triggers intense thirst as the body seeks water.', ar: 'صحيح — فرط أسمولية يثير عطشاً شديداً بينما جسم يبحث ماء.' },
      { en: 'Itching fits cholestasis or allergy more than hypernatraemia itself.', ar: 'حكة تناسب ركوداً صفراوياً أو حساسية أكثر من فرط صوديوم.' },
    ],
  },
  'q-L07-029-03': {
    vignette: { en: 'Ward rounds identify who cannot respond to their own thirst.', ar: 'جولات جناح تحدد من لا يستطيع الاستجابة لعطشه بنفسه.' },
    optionRationales: [
      { en: 'Healthy young adults feel thirst and drink to correct deficits.', ar: 'بالغون شباب أصحاء يحسون عطشاً ويشربون لتصحيح عجز ماء.' },
      { en: 'A child drinking freely replaces water as thirst demands.', ar: 'طفل يشرب بحرية يستبدل ماء كما يطلب عطشه.' },
      { en: 'An athlete after rest can access fluids and recover.', ar: 'رياضي بعد راحة يستطيع وصول سوائل وتعافياً منها.' },
      { en: 'Correct — sedated older adults cannot ask for or reach water.', ar: 'صحيح — كبار سن مخدرون لا يستطيعون طلب أو وصول ماء.' },
    ],
  },
  'q-L07-029-04': {
    vignette: { en: 'Huge volumes of pale dilute urine accompany rising serum sodium.', ar: 'أحجام ضخمة بول شاحب مخفف تصاحب صوديوم مصل صاعداً.' },
    optionRationales: [
      { en: 'Correct — diabetes insipidus loses free water through ADH failure or resistance.', ar: 'صحيح — سكري كاذب يفقد ماء حراً عبر فشل أو مقاومة هرمون.' },
      { en: 'Heart failure retains fluid and tends toward dilutional hyponatraemia instead.', ar: 'فشل قلب يحتجز سوائل ويميل لنقص صوديوم تخفيفي بدلاً.' },
      { en: 'SIADH concentrates urine and lowers sodium, the mirror image picture.', ar: 'متلازمة هرمون تركز بولاً وتخفض صوديوماً، صورة مرآة معاكسة.' },
      { en: 'Hypothyroidism slows metabolism without massive dilute urine losses.', ar: 'قصور درقية يبطئ أيضاً دون فقد بول مخفف ضخم.' },
    ],
  },
  'q-L07-029-05': {
    vignette: { en: 'Free water deficit is calculated and an intravenous fluid chosen.', ar: 'عجز ماء حر يُحسب وسائل وريدي يُختار للمريض.' },
    optionRationales: [
      { en: 'Hypertonic saline adds sodium and worsens hypernatraemia dangerously further.', ar: 'محلول مفرط توتر يضيف صوديوماً ويفاقم فرط صوديوم بخطر.' },
      { en: 'Correct — hypotonic fluids replace free water and lower sodium gradually.', ar: 'صحيح — سوائل منخفضة توتر تستبدل ماء حراً وتخفض صوديوماً تدريجياً.' },
      { en: 'Blood treats anaemia or bleeding, not a water deficit.', ar: 'دم يعالج فقر دم أو نزيفاً، لا عجز ماء.' },
      { en: 'Potassium chloride replaces potassium; it does not provide free water.', ar: 'كلوريد بوتاسيوم يستبدل بوتاسيوم؛ لا يوفر ماء حراً للجسم.' },
    ],
  },
  'q-L07-029-06': {
    vignette: { en: 'Chronic hypernatraemia correction is paced slowly over several days.', ar: 'تصحيح فرط صوديوم مزمن يُسرع ببطء عبر أيام عدة.' },
    optionRationales: [
      { en: 'Potassium rise is not the cerebral risk of rapid correction.', ar: 'ارتفاع بوتاسيوم ليس خطراً دماغياً لتصحيح سريع لصوديوم.' },
      { en: 'Calcium fall does not explain brain swelling after fast correction.', ar: 'هبوط كالسيوم لا يفسر تورم دماغ بعد تصحيح سريع.' },
      { en: 'Correct — adapted brain cells swell as water rushes in, causing cerebral oedema.', ar: 'صحيح — خلايا دماغ متكيفة تنتفخ كاندفاع ماء، مسببة وذمة دماغية.' },
      { en: 'Anaemia is unrelated to osmotic shifts during sodium correction.', ar: 'فقر دم لا علاقة له بتغيرات أسموزية أثناء تصحيح صوديوم.' },
    ],
  },
  'q-L07-029-07': {
    vignette: { en: 'A tube-fed patient sodium rises while feed runs without enough flushes.', ar: 'صوديوم مريض مغذى بأنبوبة يرتفع بينما غذاء يعمل دون دفعات كافية.' },
    optionRationales: [
      { en: 'Concentrating feed adds solute load and worsens water deficit.', ar: 'تركيز غذاء يضيف حمل مذاب ويفاقم عجز ماء جسم.' },
      { en: 'Stopping fluids deepens the deficit driving sodium upward further.', ar: 'إيقاف سوائل يعمق عجزاً يقود صوديوماً لأعلى أكثر.' },
      { en: 'Giving salt directly aggravates hypernatraemia and thirst distress.', ar: 'إعطاء ملح مباشرة يفاقم فرط صوديوم وضيق عطش مريض.' },
      { en: 'Correct — report and review free water flushes with the provider.', ar: 'صحيح — أبلغ وراجع دفعات ماء حر مع مقدم رعاية.' },
    ],
  },
  'q-L07-029-08': {
    vignette: { en: 'Examination and urine concentration are matched to the sodium result.', ar: 'فحص وتركيز بول يُطابقان لنتيجة صوديوم دم المريض.' },
    optionRationales: [
      { en: 'Correct — concentrated urine and dry mucosa show kidneys conserving scarce water.', ar: 'صحيح — بول مركز ومخاطية جافة تظهران كليتين تحفظان ماء شحيحاً.' },
      { en: 'Pitting oedema indicates retained fluid, not a water deficit.', ar: 'وذمة انطباعية تشير لسوائل محتجزة، لا عجز ماء جسم.' },
      { en: 'A bounding pulse suggests volume excess rather than depletion.', ar: 'نبض قافز يوحي بفائض حجم لا استنزاف سوائل جسم.' },
      { en: 'Weight gain points to fluid retention, opposite of water loss.', ar: 'زيادة وزن تشير لاحتجاز سوائل، عكس فقد ماء جسم.' },
    ],
  },
  'q-L07-029-09': {
    vignette: { en: 'A care plan is written for a patient who forgets to drink.', ar: 'خطة رعاية تُكتب لمريض ينسى الشرب بانتظام يومياً.' },
    optionRationales: [
      { en: 'Restricting all fluids worsens the water deficit causing hypernatraemia.', ar: 'تقييد كل سوائل يفاقم عجز ماء يسبب فرط صوديوم.' },
      { en: 'Correct — scheduled fluids with intake and output recording correct deficit safely.', ar: 'صحيح — سوائل مجدولة مع تسجيل مدخول وإخراج تصحح عجزاً بأمان.' },
      { en: 'Salty snacks add sodium load and intensify thirst distress.', ar: 'وجبات مالحة تضيف حمل صوديوم وتكثف ضيق عطش مريض.' },
      { en: 'Less monitoring misses sodium trends and worsening confusion signs.', ar: 'مراقبة أقل تفوت اتجاهات صوديوم وعلامات تشوش متفاقم بالمريض.' },
    ],
  },
  'q-L07-029-10': {
    vignette: { en: 'Sodium developed over days and a daily correction ceiling is set.', ar: 'صوديوم تطور عبر أيام وسقف تصحيح يومي يُوضع للمريض.' },
    optionRationales: [
      { en: 'That fall in a day would flood adapted brain cells.', ar: 'ذلك هبوط بيوم يغمر خلايا دماغ متكيفة بالماء.' },
      { en: 'Still far too fast for chronic hypernatraemia correction safety.', ar: 'ما زال سريعاً جداً لسلامة تصحيح فرط صوديوم مزمن.' },
      { en: 'Correct — a modest daily drop protects the brain from cerebral oedema.', ar: 'صحيح — هبوط يومي متواضع يحمي دماغاً من وذمة دماغية.' },
      { en: 'No limit invites seizures from uncontrolled osmotic water shifts.', ar: 'لا حد يدعو نوبات من تغيرات ماء أسموزية غير مضبوطة.' },
    ],
  },
  'q-L07-029-11': {
    vignette: { en: 'Desmopressin controls diabetes insipidus, then headache and confusion appear.', ar: 'ديسموبريسين يضبط سكرياً كاذباً، ثم صداع وتشوش يظهران بالمريض.' },
    optionRationales: [
      { en: 'Thirst with polyuria suggests too little drug effect instead.', ar: 'عطش مع كثرة بول يوحي بتأثير دواء قليل بدلاً.' },
      { en: 'Rising sodium means water still escaping, not drug excess.', ar: 'صوديوم صاعد يعني ماء ما زال يهرب، لا فائض دواء.' },
      { en: 'Dry mouth fits ongoing water loss, not over-treatment.', ar: 'فم جاف يناسب فقد ماء مستمراً، لا فرط علاج.' },
      { en: 'Correct — excess desmopressin retains water, dropping sodium and causing confusion.', ar: 'صحيح — ديسموبريسين زائد يحتجز ماء، مخفضاً صوديوماً ومسبباً تشوشاً ذهنياً.' },
    ],
  },
  'q-L07-029-12': {
    vignette: { en: 'Sodium monitoring frequency is prioritised across four different patients.', ar: 'تكرار مراقبة صوديوم يُرتب أولوية عبر أربعة مرضى مختلفين.' },
    optionRationales: [
      { en: 'Correct — burns lose huge insensible water through damaged skin surfaces.', ar: 'صحيح — حروق تفقد ماء غير محسوس ضخماً عبر جلد متضرر.' },
      { en: 'A healthy resting adult maintains sodium without close monitoring.', ar: 'بالغ سليم مستريح يحافظ صوديوماً دون مراقبة قريبة مكثفة.' },
      { en: 'A child with a cold rarely shifts sodium dangerously.', ar: 'طفل بنزلة برد نادراً ما يغير صوديوماً بخطر كبير.' },
      { en: 'Salt-free diet alone does not create rapid water shifts.', ar: 'غذاء بلا ملح وحده لا يخلق تغيرات ماء سريعة.' },
    ],
  },
  // quiz-NV-L07-030 — Hypokalemia: Causes, Signs and Nursing Care
  'q-L07-030-01': {
    vignette: { en: 'A potassium result is flagged low on the laboratory report.', ar: 'نتيجة بوتاسيوم تُعلم منخفضة بتقرير مختبر دم المريض.' },
    optionRationales: [
      { en: 'That value is the top of normal, defining hyperkalaemia above it.', ar: 'تلك قيمة قمة طبيعي، تعرف فرط بوتاسيوم فوقها بالدم.' },
      { en: 'Mid-normal potassium is healthy, not a deficiency state at all.', ar: 'بوتاسيوم متوسط طبيعي صحي، لا حالة نقص إطلاقاً بالمريض.' },
      { en: 'Correct — below the normal lower limit defines hypokalaemia needing attention.', ar: 'صحيح — تحت حد أدنى طبيعي يعرف نقص بوتاسيوم يحتاج انتباهاً.' },
      { en: 'Only severe values would miss milder hypokalaemia that still matters.', ar: 'قيم شديدة فقط تفوت نقصاً أخف ما زال يهم.' },
    ],
  },
  'q-L07-030-02': {
    vignette: { en: 'An ECG is examined after potassium returns below normal range.', ar: 'تخطيط قلب يُفحص بعد عودة بوتاسيوم تحت نطاق طبيعي.' },
    optionRationales: [
      { en: 'Peaked T waves signal high potassium, the opposite electrolyte problem.', ar: 'موجات تي مدببة تشير لبوتاسيوم عالٍ، مشكلة إلكتروليت معاكسة.' },
      { en: 'Wide QRS fits hyperkalaemia or conduction disease, not hypokalaemia pattern.', ar: 'مركب واسع يناسب فرط بوتاسيوم أو مرض توصيل، لا نقصاً.' },
      { en: 'ST elevation suggests myocardial infarction needing its own emergency pathway.', ar: 'ارتفاع مقطع يشير لاحتشاء عضلة قلب يحتاج مسار طوارئ خاصاً.' },
      { en: 'Correct — U waves with flattened T waves typify low potassium.', ar: 'صحيح — موجات يو مع موجات تي مسطحة تميز بوتاسيوماً منخفضاً.' },
    ],
  },
  'q-L07-030-03': {
    vignette: { en: 'Medication review hunts the drug wasting potassium into the urine.', ar: 'مراجعة أدوية تصطاد دواء يهدر بوتاسيوماً في بول مريض.' },
    optionRationales: [
      { en: 'Correct — furosemide blocks loop reabsorption and drags potassium into urine.', ar: 'صحيح — فوروسيميد يمنع إعادة امتصاص عروة ويسحب بوتاسيوماً لبول.' },
      { en: 'Spironolactone spares potassium and can actually raise serum levels.', ar: 'سبيرونولاكتون يحفظ بوتاسيوماً وقد يرفع مستويات مصل فعلاً.' },
      { en: 'Potassium chloride replaces potassium rather than causing its loss.', ar: 'كلوريد بوتاسيوم يستبدل بوتاسيوماً لا يسبب فقده من جسم.' },
      { en: 'Lisinopril tends to retain potassium through reduced aldosterone effect.', ar: 'ليزينوبريل يميل لاحتجاز بوتاسيوم عبر خفض تأثير ألدوستيرون هرموني.' },
    ],
  },
  'q-L07-030-04': {
    vignette: { en: 'Legs feel heavy climbing stairs while potassium drifts downward.', ar: 'ساقان تشعران بثقل صعود درج بينما بوتاسيوم يهبط تدريجياً.' },
    optionRationales: [
      { en: 'Hypertension alone is not the classic muscle effect of hypokalaemia.', ar: 'ارتفاع ضغط وحده ليس تأثيراً عضلياً كلاسيكياً لنقص بوتاسيوم.' },
      { en: 'Correct — low potassium disturbs membrane potential and weakens muscle contraction.', ar: 'صحيح — بوتاسيوم منخفض يزعج جهد غشاء ويضعف انقباض عضلات.' },
      { en: 'Fever signals infection or inflammation, not potassium depletion itself.', ar: 'حمى تشير لعدوى أو التهاب، لا استنزاف بوتاسيوم نفسه.' },
      { en: 'Hair growth has no physiological link to serum potassium.', ar: 'نمو شعر لا رابط فسيولوجياً له ببوتاسيوم مصل دم.' },
    ],
  },
  'q-L07-030-05': {
    vignette: { en: 'Intravenous potassium is prescribed and administration safety is double-checked.', ar: 'بوتاسيوم وريدي يُوصف وسلامة إعطاء تُفحص مرتين بعناية.' },
    optionRationales: [
      { en: 'Dilution is required safety practice, not a forbidden method.', ar: 'تخفيف ممارسة سلامة مطلوبة، لا طريقة محظورة للإعطاء الوريدي.' },
      { en: 'A pump controls rate precisely and is the safe standard.', ar: 'مضخة تضبط معدلاً بدقة وهي معيار آمن للإعطاء.' },
      { en: 'Correct — an intravenous push can stop the heart; never give it.', ar: 'صحيح — دفعة وريدية قد توقف قلباً؛ لا تعطها أبداً.' },
      { en: 'Cardiac monitoring protects the patient during potassium replacement therapy.', ar: 'مراقبة قلبية تحمي مريضاً أثناء علاج استبدال بوتاسيوم وريدي.' },
    ],
  },
  'q-L07-030-06': {
    vignette: { en: 'Before replacement, the nurse checks whether kidneys can handle potassium.', ar: 'قبل استبدال، تفحص ممرضة هل كليتان تتحملان بوتاسيوماً معطى.' },
    optionRationales: [
      { en: 'Hair colour tells nothing about renal potassium excretion capacity.', ar: 'لون شعر لا يخبر شيئاً عن قدرة إخراج بوتاسيوم كلوياً.' },
      { en: 'Shoe size is irrelevant to safe potassium replacement decisions.', ar: 'مقاس حذاء غير مهم لقرارات استبدال بوتاسيوم آمنة سريرياً.' },
      { en: 'Skin tone does not reveal whether kidneys excrete potassium.', ar: 'لون جلد لا يكشف هل كليتان تخرجان بوتاسيوماً زائداً.' },
      { en: 'Correct — urine output and renal function show excretion capacity before supplementing.', ar: 'صحيح — إخراج بول ووظيفة كلوية تظهران قدرة إخراج قبل مكملات.' },
    ],
  },
  'q-L07-030-07': {
    vignette: { en: 'Potassium stays stubbornly low despite repeated replacement doses given.', ar: 'بوتاسيوم يبقى منخفضاً بعناد رغم جرعات استبدال متكررة معطاة.' },
    optionRationales: [
      { en: 'Correct — low magnesium causes renal potassium wasting until magnesium is corrected.', ar: 'صحيح — مغنيسيوم منخفض يسبب هدر بوتاسيوم كلوياً حتى يُصحح مغنيسيوم.' },
      { en: 'High sodium does not block potassium retention this way.', ar: 'صوديوم عالٍ لا يمنع احتجاز بوتاسيوم بهذه الطريقة.' },
      { en: 'High calcium is not the usual reason replacement fails.', ar: 'كالسيوم عالٍ ليس سبباً معتاداً لفشل استبدال بوتاسيوم.' },
      { en: 'Low glucose shifts potassium into cells only transiently with insulin.', ar: 'جلوكوز منخفض ينقل بوتاسيوماً لخلايا مؤقتاً فقط مع إنسولين.' },
    ],
  },
  'q-L07-030-08': {
    vignette: { en: 'Nausea and yellow-tinged vision appear on digoxin with low potassium.', ar: 'غثيان ورؤية مصفرة تظهران على ديجوكسين مع بوتاسيوم منخفض.' },
    optionRationales: [
      { en: 'Hyperglycaemia does not explain visual changes with this drug combination.', ar: 'ارتفاع جلوكوز لا يفسر تغيرات بصرية مع تركيبة أدوية هذه.' },
      { en: 'Correct — low potassium increases digoxin binding and precipitates toxicity symptoms.', ar: 'صحيح — بوتاسيوم منخفض يزيد ارتباط ديجوكسين ويثير أعراض سمية.' },
      { en: 'Dehydration alone misses the dangerous digoxin interaction present here.', ar: 'جفاف وحده يفوت تفاعل ديجوكسين خطيراً حاضراً هنا سريرياً.' },
      { en: 'Anaemia causes pallor and fatigue, not yellow vision on digoxin.', ar: 'فقر دم يسبب شحوباً وإرهاقاً، لا رؤية صفراء بديجوكسين.' },
    ],
  },
  'q-L07-030-09': {
    vignette: { en: 'Oral potassium tablets are dispensed with instructions for home use.', ar: 'أقراص بوتاسيوم فموية تُصرف مع تعليمات استخدام منزلي آمن.' },
    optionRationales: [
      { en: 'Dry on an empty stomach irritates the gut lining badly.', ar: 'جاف على معدة فارغة يهيج بطانة أمعاء بشدة مؤلمة.' },
      { en: 'Lying flat at bedtime lets tablets lodge against the oesophagus.', ar: 'استلقاء مسطح بوقت نوم يترك أقراصاً تستقر ضد مريء.' },
      { en: 'Correct — food and a full glass of water reduce gastrointestinal irritation.', ar: 'صحيح — طعام وكوب ماء كامل يخفضان تهيج جهاز هضمي.' },
      { en: 'Chewing destroys protective coating and burns mouth and gut.', ar: 'مضغ يدمر غلافاً واقياً ويحرق فماً وأمعاء مريض.' },
    ],
  },
  'q-L07-030-10': {
    vignette: { en: 'Peripheral potassium infusion rate is checked against the prescription chart.', ar: 'معدل تسريب بوتاسيوم طرفي يُفحص ضد مخطط وصفات مريض.' },
    optionRationales: [
      { en: 'That rate through a peripheral vein risks fatal arrhythmia quickly.', ar: 'ذلك معدل عبر وريد طرفي يخاطر باضطراب نظم قاتل.' },
      { en: 'Far beyond peripheral safety limits and vein tolerance altogether.', ar: 'أبعد بكثير من حدود سلامة طرفية وتحمل وريد أصلاً.' },
      { en: 'An extreme rate that would endanger the heart immediately.', ar: 'معدل متطرف يعرض قلباً للخطر فوراً دون أي مبرر.' },
      { en: 'Correct — the usual peripheral ceiling protects vein and cardiac rhythm.', ar: 'صحيح — سقف طرفي معتاد يحمي وريداً ونظم قلب مريض.' },
    ],
  },
  'q-L07-030-11': {
    vignette: { en: 'Ventricular ectopics pepper the monitor with severely low potassium.', ar: 'انقباضات بطينية منتبذة تنقط شاشة مع بوتاسيوم منخفض بشدة.' },
    optionRationales: [
      { en: 'Correct — urgent report, cardiac monitoring and intravenous replacement per order.', ar: 'صحيح — إبلاغ عاجل ومراقبة قلبية واستبدال وريدي حسب أمر.' },
      { en: 'A banana alone cannot correct severe hypokalaemia with arrhythmia.', ar: 'موزة وحدها لا تصحح نقص بوتاسيوم شديداً مع اضطراب نظم.' },
      { en: 'Waiting for repeat testing leaves a dangerous rhythm untreated.', ar: 'انتظار إعادة فحص يترك نظماً خطيراً دون علاج فوري.' },
      { en: 'Restricting fluids does nothing for membrane instability causing ectopics.', ar: 'تقييد سوائل لا يفعل شيئاً لعدم استقرار غشاء يسبب انقباضات.' },
    ],
  },
  'q-L07-030-12': {
    vignette: { en: 'Pain and redness track along the vein during potassium infusion.', ar: 'ألم واحمرار يتبعان وريداً أثناء تسريب بوتاسيوم وريدي للمريض.' },
    optionRationales: [
      { en: 'Increasing rate intensifies vein irritation and extravasation damage risk.', ar: 'زيادة معدل تكثف تهيج وريد وخطر تلف تسرب خارجي.' },
      { en: 'Correct — slow or stop, assess the site for phlebitis or extravasation.', ar: 'صحيح — أبطئ أو أوقف، قيّم موضعاً لالتهاب وريد أو تسرب.' },
      { en: 'Ignoring pain lets tissue injury progress beneath the dressing.', ar: 'تجاهل ألم يترك إصابة نسيج تتقدم تحت ضمادة مريض.' },
      { en: 'Rapid flushing pushes irritant potassium through an injured vein.', ar: 'دفع سريع يدفع بوتاسيوماً مهيجاً عبر وريد مصاب متضرر.' },
    ],
  },
  // quiz-NV-L07-032 — Calcium Imbalances: Hypocalcemia and Hypercalcemia
  'q-L07-032-01': {
    vignette: { en: 'Tapping over the facial nerve makes the cheek muscle twitch.', ar: 'نقر فوق عصب وجهي يجعل عضلة خد ترتعش بوضوح.' },
    optionRationales: [
      { en: 'Correct — positive Chvostek sign shows neuromuscular excitability from hypocalcaemia.', ar: 'صحيح — علامة شفوستيك موجبة تظهر استثارة عصبية عضلية من نقص كالسيوم.' },
      { en: 'Bradycardia alone is not the facial twitch sign described.', ar: 'بطء قلب وحده ليس علامة ارتعاش وجه موصوفة هنا.' },
      { en: 'Peaked T waves belong to hyperkalaemia, not low calcium.', ar: 'موجات تي مدببة تنتمي لفرط بوتاسيوم، لا كالسيوم منخفض.' },
      { en: 'Weight gain reflects fluid retention unrelated to calcium excitability.', ar: 'زيادة وزن تعكس احتجاز سوائل لا علاقة له باستثارة كالسيوم.' },
    ],
  },
  'q-L07-032-02': {
    vignette: { en: 'Constipation, thirst and frequent urination develop as calcium rises.', ar: 'إمساك وعطش وتبول متكرر تتطور بينما كالسيوم يرتفع بالدم.' },
    optionRationales: [
      { en: 'Tetany is hypocalcaemia excitability, opposite of high calcium effects.', ar: 'تكزز استثارة نقص كالسيوم، عكس تأثيرات كالسيوم مرتفع بالدم.' },
      { en: 'Correct — high calcium slows gut motility and impairs urine concentration.', ar: 'صحيح — كالسيوم عالٍ يبطئ حركة أمعاء ويضعف تركيز بول.' },
      { en: 'Perioral tingling signals low calcium neuromuscular irritability instead.', ar: 'وخز حول فم يشير لتهيج عصبي عضلي نقص كالسيوم.' },
      { en: 'Laryngospasm is a dangerous hypocalcaemia airway complication, not hypercalcaemia.', ar: 'تشنج حنجرة مضاعفة مجرى هواء نقص كالسيوم خطيرة، لا فرطاً.' },
    ],
  },
  'q-L07-032-03': {
    vignette: { en: 'After neck surgery, tingling and cramps suggest calcium has fallen.', ar: 'بعد جراحة رقبة، وخز وتشنجات توحي بهبوط كالسيوم دم.' },
    optionRationales: [
      { en: 'Hyperthyroidism raises metabolic rate without removing parathyroid hormone production.', ar: 'فرط درقية يرفع أيضاً دون إزالة إنتاج هرمون جار درقية.' },
      { en: 'Dehydration concentrates calcium rather than causing postoperative hypocalcaemia.', ar: 'جفاف يركز كالسيوماً لا يسبب نقص كالسيوم بعد جراحة.' },
      { en: 'Correct — parathyroid damage reduces PTH and serum calcium falls.', ar: 'صحيح — تلف جار درقية يخفض هرمونها ويهبط كالسيوم مصل.' },
      { en: 'Excess vitamin D raises calcium absorption toward hypercalcaemia instead.', ar: 'فيتامين دال زائد يرفع امتصاص كالسيوم نحو فرط كالسيوم.' },
    ],
  },
  'q-L07-032-04': {
    vignette: { en: 'The ECG interval is measured carefully in a hypocalcaemic patient.', ar: 'فاصل تخطيط قلب يُقاس بعناية بمريض نقص كالسيوم دم.' },
    optionRationales: [
      { en: 'Shortened QT belongs to hypercalcaemia, the opposite calcium state.', ar: 'فاصل قصير ينتمي لفرط كالسيوم، حالة كالسيوم معاكسة تماماً.' },
      { en: 'Peaked T waves indicate hyperkalaemia, not calcium disturbance here.', ar: 'موجات تي مدببة تشير لفرط بوتاسيوم، لا اضطراب كالسيوم.' },
      { en: 'U waves typify hypokalaemia rather than low serum calcium.', ar: 'موجات يو تميز نقص بوتاسيوم لا كالسيوم مصل منخفضاً.' },
      { en: 'Correct — low calcium prolongs repolarisation and lengthens the QT interval.', ar: 'صحيح — كالسيوم منخفض يطيل إعادة استقطاب ويمدد فاصل كيو تي.' },
    ],
  },
  'q-L07-032-05': {
    vignette: { en: 'A blood pressure cuff is inflated and the hand begins to spasm.', ar: 'كم ضغط دم يُنفخ ويد تبدأ بالتشنج بوضوح.' },
    optionRationales: [
      { en: 'Correct — carpal spasm under cuff ischaemia demonstrates Trousseau sign of hypocalcaemia.', ar: 'صحيح — تشنج رسغي تحت إقفار كم يظهر علامة تروسو لنقص كالسيوم.' },
      { en: 'Facial twitch on tapping is Chvostek sign, a different test.', ar: 'ارتعاش وجه عند نقر علامة شفوستيك، اختبار مختلف آخر.' },
      { en: 'Knee jerk tests reflex arcs, not latent tetany demonstration.', ar: 'نفضة ركبة تختبر أقواس منعكس، لا إظهار تكزز كامن.' },
      { en: 'Pupil dilation reflects autonomic or drug effects, not Trousseau.', ar: 'اتساع حدقة يعكس تأثيرات ذاتية أو دوائية، لا تروسو.' },
    ],
  },
  'q-L07-032-06': {
    vignette: { en: 'Intravenous calcium is prepared with cardiac monitoring already attached.', ar: 'كالسيوم وريدي يُحضر مع مراقبة قلبية موصلة أصلاً بالمريض.' },
    optionRationales: [
      { en: 'Hypoglycaemia is not the reason for slow calcium infusion.', ar: 'نقص جلوكوز ليس سبب تسريب كالسيوم بطيء وريدياً.' },
      { en: 'Correct — rapid infusion alters cardiac conduction and can cause arrhythmia.', ar: 'صحيح — تسريب سريع يغير توصيل قلب وقد يسبب اضطراب نظم.' },
      { en: 'Vomiting alone would not demand cardiac monitoring during infusion.', ar: 'قيء وحده لا يتطلب مراقبة قلبية أثناء تسريب كالسيوم.' },
      { en: 'Line blockage is a patency issue, not infusion speed rationale.', ar: 'انسداد خط مشكلة سالكية، لا مبرر سرعة تسريب كالسيوم.' },
    ],
  },
  'q-L07-032-07': {
    vignette: { en: 'Confusion and dehydration accompany a markedly raised serum calcium.', ar: 'تشوش وجفاف يصاحبان كالسيوم مصل مرتفعاً بشكل ملحوظ واضح.' },
    optionRationales: [
      { en: 'Calcium supplements would push an already high level higher.', ar: 'مكملات كالسيوم تدفع مستوى مرتفعاً أصلاً لأعلى أكثر.' },
      { en: 'Vitamin D increases calcium absorption and worsens hypercalcaemia further.', ar: 'فيتامين دال يزيد امتصاص كالسيوم ويفاقم فرط كالسيوم أكثر.' },
      { en: 'Correct — isotonic fluids rehydrate and promote renal calcium excretion.', ar: 'صحيح — سوائل متساوية توتر تماه وتعزز إخراج كالسيوم كلوياً.' },
      { en: 'Thiazides reduce calcium excretion and can aggravate hypercalcaemia.', ar: 'ثيازيدات تخفض إخراج كالسيوم وقد تفاقم فرط كالسيوم دم.' },
    ],
  },
  'q-L07-032-08': {
    vignette: { en: 'Tingling progresses toward carpopedal spasm in a hypocalcaemic patient.', ar: 'وخز يتقدم نحو تشنج رسغي قدمي بمريض نقص كالسيوم.' },
    optionRationales: [
      { en: 'Restricting fluids does not protect airway or prevent seizures.', ar: 'تقييد سوائل لا يحمي مجرى هواء أو يمنع نوبات.' },
      { en: 'A vitamin D-free diet deepens the underlying calcium deficiency.', ar: 'غذاء خالٍ فيتامين دال يعمق نقص كالسيوم أساسياً بالمريض.' },
      { en: 'Immobility raises bone resorption and does not treat hypocalcaemia.', ar: 'عدم حركة يرفع ارتشاف عظم ولا يعالج نقص كالسيوم.' },
      { en: 'Correct — seizure and airway precautions guard against tetany and laryngospasm.', ar: 'صحيح — احتياطات نوبات ومجرى هواء تحرس ضد تكزز وتشنج حنجرة.' },
    ],
  },
  'q-L07-032-09': {
    vignette: { en: 'Total calcium looks low but ionised calcium and albumin tell another story.', ar: 'كالسيوم كلي يبدو منخفضاً لكن متأيناً وألبوميناً يحكيان قصة أخرى.' },
    optionRationales: [
      { en: 'Correct — low albumin reduces bound calcium, lowering total while ionised stays normal.', ar: 'صحيح — ألبومين منخفض يخفض كالسيوماً مرتبطاً، مخفضاً كلياً ومتأين طبيعي.' },
      { en: 'Hyperparathyroidism raises calcium through excess PTH action instead.', ar: 'فرط جار درقية يرفع كالسيوماً عبر فعل هرمون زائد.' },
      { en: 'Vitamin D toxicity drives hypercalcaemia, not a low total reading.', ar: 'سمية فيتامين دال تقود فرط كالسيوم، لا قراءة كلية منخفضة.' },
      { en: 'Dehydration concentrates proteins and calcium, raising measured total levels.', ar: 'جفاف يركز بروتينات وكالسيوماً، رافعاً مستويات كلية مقاسة بالدم.' },
    ],
  },
  'q-L07-032-10': {
    vignette: { en: 'Kidney stones recur while thiazide therapy and hypercalcaemia persist together.', ar: 'حصوات كلى تتكرر بينما علاج ثيازيد وفرط كالسيوم يستمران معاً.' },
    optionRationales: [
      { en: 'Increasing thiazide further reduces calcium excretion and worsens stones.', ar: 'زيادة ثيازيد تخفض إخراج كالسيوم أكثر وتفاقم حصوات كلى.' },
      { en: 'Correct — review medicines and evaluate for hyperparathyroidism unmasked by thiazides.', ar: 'صحيح — راجع أدوية وقيّم فرط جار درقية كشفته ثيازيدات.' },
      { en: 'Giving calcium adds load to an already hypercalcaemic patient.', ar: 'إعطاء كالسيوم يضيف حملاً لمريض فرط كالسيوم أصلاً.' },
      { en: 'Restricting fluids concentrates urine and promotes stone formation further.', ar: 'تقييد سوائل يركز بولاً ويعزز تكون حصوات أكثر فأكثر.' },
    ],
  },
  'q-L07-032-11': {
    vignette: { en: 'After thyroidectomy, hand spasm and tingling alarm the recovery nurse.', ar: 'بعد استئصال درقية، تشنج يد ووخز ينذران ممرضة إفاقة.' },
    optionRationales: [
      { en: 'Oral fluids cannot reverse acute hypocalcaemic neuromuscular irritability quickly.', ar: 'سوائل فموية لا تعكس تهيجاً عصبياً عضلياً نقص كالسيوم حاداً.' },
      { en: 'Observing a day risks laryngospasm and seizures without treatment.', ar: 'مراقبة يوم تخاطر بتشنج حنجرة ونوبات دون علاج فوري.' },
      { en: 'Correct — report urgently and prepare intravenous calcium gluconate as prescribed.', ar: 'صحيح — أبلغ عاجلاً وحضر غلوكونات كالسيوم وريدية كما وُصفت.' },
      { en: 'Restricting calcium deepens the deficiency causing the spasm symptoms.', ar: 'تقييد كالسيوم يعمق نقصاً يسبب أعراض تشنج يد.' },
    ],
  },
  'q-L07-032-12': {
    vignette: { en: 'Calcium chloride is prescribed and vein selection is being planned.', ar: 'كلوريد كالسيوم يُوصف واختيار وريد يُخطط له بعناية.' },
    optionRationales: [
      { en: 'A small hand vein risks extravasation necrosis from this irritant.', ar: 'وريد يد صغير يخاطر بنخر تسرب من مهيج هذا.' },
      { en: 'Mixing with bicarbonate precipitates calcium carbonate in the line.', ar: 'خلط ببيكربونات يرسب كربونات كالسيوم في خط وريدي.' },
      { en: 'Quick administration risks arrhythmia and tissue injury if leaked.', ar: 'إعطاء سريع يخاطر باضطراب نظم وإصابة نسيج إن تسرب.' },
      { en: 'Correct — large or central vein, carefully avoiding extravasation of irritant solution.', ar: 'صحيح — وريد كبير أو مركزي، متجنباً بعناية تسرب محلول مهيج.' },
    ],
  },
  // quiz-NV-L07-033 — Magnesium and Phosphate Imbalances
  'q-L07-033-01': {
    vignette: { en: 'Reflexes are tested during magnesium infusion and responses fade.', ar: 'منعكسات تُختبر أثناء تسريب مغنيسيوم واستجابات تتلاشى تدريجياً بوضوح.' },
    optionRationales: [
      { en: 'Hyperreflexia signals low magnesium excitability, not magnesium excess toxicity.', ar: 'فرط منعكسات يشير لاستثارة مغنيسيوم منخفض، لا سمية فائض.' },
      { en: 'Correct — loss of deep tendon reflexes is an early magnesium toxicity sign.', ar: 'صحيح — فقد منعكسات وترية عميقة علامة مبكرة لسمية مغنيسيوم.' },
      { en: 'Tremor fits hypomagnesaemia irritability rather than toxic magnesium depression.', ar: 'رعاش يناسب تهيج نقص مغنيسيوم لا اكتئاب سمية مغنيسيوم.' },
      { en: 'Muscle cramps suggest deficiency states, not excess magnesium effect.', ar: 'تشنجات عضلات توحي بحالات نقص، لا تأثير مغنيسيوم زائد.' },
    ],
  },
  'q-L07-033-02': {
    vignette: { en: 'Magnesium toxicity is recognised and the antidote is requested urgently.', ar: 'سمية مغنيسيوم تُعرف وترياق يُطلب عاجلاً من صيدلية.' },
    optionRationales: [
      { en: 'Naloxone reverses opioids, not magnesium neuromuscular blockade effects.', ar: 'نالوكسون يعكس أفيونات، لا تأثيرات حصار عصبي عضلي مغنيسيوم.' },
      { en: 'Vitamin K restores clotting factors against warfarin, not magnesium.', ar: 'فيتامين كاف يستعيد عوامل تخثر ضد وارفارين، لا مغنيسيوم.' },
      { en: 'Correct — calcium gluconate antagonises magnesium effects on neuromuscular transmission.', ar: 'صحيح — غلوكونات كالسيوم تناهض تأثيرات مغنيسيوم على نقل عصبي عضلي.' },
      { en: 'Protamine reverses heparin anticoagulation, unrelated to magnesium toxicity.', ar: 'بروتامين يعكس منع تخثر هيبارين، لا علاقة له بسمية مغنيسيوم.' },
    ],
  },
  'q-L07-033-03': {
    vignette: { en: 'Phosphate climbs steadily as kidney function declines over months.', ar: 'فوسفات يرتفع بثبات بينما وظيفة كلى تنخفض عبر أشهر.' },
    optionRationales: [
      { en: 'Refeeding drives phosphate into cells, causing hypophosphataemia instead.', ar: 'إعادة تغذية تدفع فوسفاتاً لخلايا، مسببة نقص فوسفات بدلاً.' },
      { en: 'Alcoholism depletes phosphate through poor intake and losses.', ar: 'إدمان كحول يستنزف فوسفاتاً عبر مدخول ضعيف وفقد.' },
      { en: 'Diarrhoea loses electrolytes and tends to lower phosphate levels.', ar: 'إسهال يفقد إلكتروليتات ويميل لخفض مستويات فوسفات دم.' },
      { en: 'Correct — failing kidneys cannot excrete phosphate, so serum levels rise.', ar: 'صحيح — كليتان فاشلتان لا تخرجان فوسفاتاً، فترتفع مستويات مصل.' },
    ],
  },
  'q-L07-033-04': {
    vignette: { en: 'A dialysis patient asks when to take phosphate binder tablets.', ar: 'مريض غسيل يسأل متى يأخذ أقراص رابط فوسفات.' },
    optionRationales: [
      { en: 'Correct — with meals, binders trap dietary phosphate in the gut.', ar: 'صحيح — مع وجبات، روابط تحبس فوسفاتاً غذائياً في أمعاء.' },
      { en: 'Bedtime dosing misses phosphate arriving with daytime food entirely.', ar: 'جرعة وقت نوم تفوت فوسفاتاً يصل مع طعام نهاري.' },
      { en: 'An empty stomach gives binders no dietary phosphate to bind.', ar: 'معدة فارغة لا تعطي روابط فوسفاتاً غذائياً لربطه أصلاً.' },
      { en: 'After dialysis only ignores phosphate absorbed from every meal.', ar: 'بعد غسيل فقط يتجاهل فوسفاتاً يُمتص من كل وجبة.' },
    ],
  },
  'q-L07-033-05': {
    vignette: { en: 'Pre-eclampsia magnesium infusion runs while breathing slows and reflexes vanish.', ar: 'تسريب مغنيسيوم ما قبل إكلامبسيا يعمل وتنفس يبطئ ومنعكسات تختفي.' },
    optionRationales: [
      { en: 'Increasing rate deepens respiratory depression toward arrest dangerously fast.', ar: 'زيادة معدل تعمق اكتئاب تنفس نحو توقف بخطر سريع.' },
      { en: 'Correct — stop infusion, call for help and prepare calcium gluconate.', ar: 'صحيح — أوقف تسريباً، اطلب مساعدة وحضر غلوكونات كالسيوم فوراً.' },
      { en: 'Continuing infusion lets toxicity progress to respiratory failure.', ar: 'متابعة تسريب تترك سمية تتقدم لفشل تنفسي خطير.' },
      { en: 'Oral fluids cannot reverse magnesium toxicity or protect breathing.', ar: 'سوائل فموية لا تعكس سمية مغنيسيوم أو تحمي تنفساً.' },
    ],
  },
  'q-L07-033-06': {
    vignette: { en: 'Potassium replacement repeatedly fails to hold the serum level.', ar: 'استبدال بوتاسيوم يفشل متكرراً بالحفاظ على مستوى مصل دم.' },
    optionRationales: [
      { en: 'High sodium does not cause renal potassium wasting this way.', ar: 'صوديوم عالٍ لا يسبب هدر بوتاسيوم كلوياً بهذه الطريقة.' },
      { en: 'Low glucose is not the hidden driver of refractory hypokalaemia.', ar: 'جلوكوز منخفض ليس محركاً خفياً لنقص بوتاسيوم مقاوم علاج.' },
      { en: 'Correct — low magnesium impairs renal potassium retention until corrected.', ar: 'صحيح — مغنيسيوم منخفض يضعف احتجاز بوتاسيوم كلوياً حتى يُصحح.' },
      { en: 'High phosphate relates to kidney failure, not potassium retention failure.', ar: 'فوسفات عالٍ يتعلق بفشل كلى، لا فشل احتجاز بوتاسيوم.' },
    ],
  },
  'q-L07-033-07': {
    vignette: { en: 'Feeding restarts after prolonged starvation and electrolytes are watched closely.', ar: 'تغذية تستأنف بعد جوع مطول وإلكتروليتات تُراقب عن قرب.' },
    optionRationales: [
      { en: 'Kidney disease with binders risks high phosphate, not refeeding drops.', ar: 'مرض كلى مع روابط يخاطر بفوسفات عالٍ، لا هبوط إعادة تغذية.' },
      { en: 'A healthy adult has phosphate reserves and normal intake.', ar: 'بالغ سليم لديه احتياطيات فوسفات ومدخول طبيعي كافٍ.' },
      { en: 'High calcium does not drive phosphate into cells suddenly.', ar: 'كالسيوم عالٍ لا يدفع فوسفاتاً لخلايا فجأة بسرعة.' },
      { en: 'Correct — refeeding insulin drives phosphate intracellularly in malnourished patients.', ar: 'صحيح — إنسولين إعادة تغذية يدفع فوسفاتاً داخل خلايا مرضى سوء تغذية.' },
    ],
  },
  'q-L07-033-08': {
    vignette: { en: 'Twisting QRS complexes appear on the monitor with low magnesium.', ar: 'مركبات ملتوية تظهر على شاشة مع مغنيسيوم منخفض دم.' },
    optionRationales: [
      { en: 'Correct — prolonged QT with torsades de pointes follows hypomagnesaemia.', ar: 'صحيح — فاصل مطول مع تورساد يتبع نقص مغنيسيوم دم.' },
      { en: 'Peaked T waves signal hyperkalaemia, not low magnesium effect.', ar: 'موجات تي مدببة تشير لفرط بوتاسيوم، لا تأثير مغنيسيوم منخفض.' },
      { en: 'Delta waves indicate pre-excitation pathways, unrelated to magnesium levels.', ar: 'موجات دلتا تشير لمسارات إثارة مسبقة، لا علاقة بمغنيسيوم.' },
      { en: 'Shortened PR is not the hypomagnesaemia arrhythmia pattern described.', ar: 'فاصل قصير ليس نمط اضطراب نظم نقص مغنيسيوم موصوفاً.' },
    ],
  },
  'q-L07-033-09': {
    vignette: { en: 'Itching and bone pain develop as phosphate rises in kidney failure.', ar: 'حكة وألم عظم يتطوران بينما فوسفات يرتفع بفشل كلى.' },
    optionRationales: [
      { en: 'Phosphate binds calcium downward, not toward hypercalcaemia at all.', ar: 'فوسفات يربط كالسيوماً لأسفل، لا نحو فرط كالسيوم إطلاقاً.' },
      { en: 'Correct — hyperphosphataemia lowers calcium and commonly causes itching symptoms.', ar: 'صحيح — فرط فوسفات يخفض كالسيوماً ويسبب أعراض حكة شائعة.' },
      { en: 'Sodium is not directly driven upward by phosphate excess.', ar: 'صوديوم لا يُقاد مباشرة لأعلى بفائض فوسفات دم.' },
      { en: 'Glucose falls from insulin or starvation, not phosphate excess.', ar: 'جلوكوز يهبط من إنسولين أو جوع، لا فائض فوسفات.' },
    ],
  },
  'q-L07-033-10': {
    vignette: { en: 'Years of acid suppression precede cramps, tremor and low potassium.', ar: 'سنوات كبت حمض تسبق تشنجات ورعاشاً وبوتاسيوماً منخفضاً بالدم.' },
    optionRationales: [
      { en: 'Amylase investigates pancreatitis, not cramps from electrolyte depletion.', ar: 'أميلاز يحقق التهاب بنكرياس، لا تشنجات استنزاف إلكتروليت دم.' },
      { en: 'Urine ketones reflect starvation or diabetes, not this picture.', ar: 'كيتونات بول تعكس جوعاً أو سكرياً، لا صورة هذه.' },
      { en: 'Correct — long-term PPIs can cause hypomagnesaemia, dragging potassium down too.', ar: 'صحيح — مثبطات مضخة طويلة قد تسبب نقص مغنيسيوم، ساحبة بوتاسيوماً أيضاً.' },
      { en: 'Troponin alone checks heart injury, missing the electrolyte cause.', ar: 'تروبونين وحده يفحص إصابة قلب، مفوتاً سبب إلكتروليت أساسياً.' },
    ],
  },
  'q-L07-033-11': {
    vignette: { en: 'Before intravenous magnesium, baseline safety observations are recorded carefully.', ar: 'قبل مغنيسيوم وريدي، ملاحظات سلامة أساسية تُسجل بعناية.' },
    optionRationales: [
      { en: 'Hair colour gives no warning of magnesium toxicity risk.', ar: 'لون شعر لا يعطي تحذيراً لخطر سمية مغنيسيوم.' },
      { en: 'Weight alone misses reflex, breathing and excretion safety checks.', ar: 'وزن وحده يفوت فحوصات منعكس وتنفس وإخراج سلامة.' },
      { en: 'Temperature alone does not predict magnesium accumulation or toxicity.', ar: 'حرارة وحدها لا تتنبأ بتراكم مغنيسيوم أو سميته.' },
      { en: 'Correct — reflexes, respiratory rate, blood pressure and urine output guard toxicity.', ar: 'صحيح — منعكسات ومعدل تنفس وضغط وإخراج بول تحرس سمية.' },
    ],
  },
  'q-L07-033-12': {
    vignette: { en: 'Insulin-treated ketoacidosis improves, then weakness and breathlessness emerge.', ar: 'حماض كيتوني معالج بإنسولين يتحسن، ثم ضعف وضيق نفس يظهران.' },
    optionRationales: [
      { en: 'Correct — report urgently; severe hypophosphataemia can fail respiratory muscles.', ar: 'صحيح — أبلغ عاجلاً؛ نقص فوسفات شديد قد يفشل عضلات تنفس.' },
      { en: 'More insulin drives phosphate further into cells and worsens weakness.', ar: 'إنسولين أكثر يدفع فوسفاتاً أكثر لخلايا ويفاقم ضعف عضلات.' },
      { en: 'Restricting fluids does not replace phosphate needed for muscle energy.', ar: 'تقييد سوائل لا يستبدل فوسفاتاً مطلوباً لطاقة عضلات جسم.' },
      { en: 'Reassurance misses a reversible cause of respiratory muscle failure.', ar: 'طمأنة تفوت سبباً قابلاً لعكس فشل عضلات تنفس خطير.' },
    ],
  },
};
