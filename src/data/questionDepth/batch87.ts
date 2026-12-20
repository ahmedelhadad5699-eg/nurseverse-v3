/**
 * Phase 87 question depth, batch 87 — quiz-NV-L10-030 (Neonatal Resuscitation: Basic Principles and Steps), quiz-NV-L10-031 (Preterm Birth: Care of the Premature Infant), quiz-NV-L10-032 (Hypoglycaemia in the Newborn), quiz-NV-L10-033 (Neonatal Sepsis: Early Signs and Nursing Care), quiz-NV-L10-034 (Formula Feeding and Safe Preparation), quiz-NV-L10-035 (Newborn Screening Tests and Immunisations at Birth).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH87_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L10-030 — Neonatal Resuscitation: Basic Principles and Steps
  'q-L10-030-01': {
    vignette: { en: 'A limp newborn arrives on the resuscitaire after difficult delivery.', ar: 'مولود مرتخٍ يصل جهاز إنعاش بعد ولادة صعبة بقسم أمومة اليوم صباحاً.' },
    optionRationales: [
      { en: 'Adrenaline comes much later, after effective ventilation and compressions have failed.', ar: 'أدرينالين يأتي لاحقاً كثيراً بعد فشل تهوية وضغطات فعالة لدى مولود متدهور.' },
      { en: 'Intubation is advanced support, not the universal first resuscitation step.', ar: 'تنبيب دعم متقدم لا خطوة إنعاش أولى عالمية لكل مولود جديد متدهور.' },
      { en: 'Correct — dry, warm and stimulate first; many babies then breathe spontaneously.', ar: 'صحيح — جفف ودفئ وحفز أولاً وأطفال كثيرون يتنفسون عفوياً بعدها بنجاح عادة.' },
      { en: 'Compressions without prior ventilation circulate unoxygenated blood in newborn arrest physiology.', ar: 'ضغطات دون تهوية سابقة تدور دماً غير مؤكسج بفيزيولوجيا توقف مولود جديد.' },
    ],
  },
  'q-L10-030-02': {
    vignette: { en: 'Heart rate stays low despite drying and tactile stimulation efforts.', ar: 'معدل قلب يبقى منخفضاً رغم تجفيف وجهود تحفيز لمسي لدى مولود متدهور.' },
    optionRationales: [
      { en: 'Waiting until that threshold delays ventilation, the key newborn resuscitation intervention.', ar: 'انتظار حتى عتبة تلك يؤخر تهوية تدخل إنعاش مولود رئيسياً منقذاً حياة طفل.' },
      { en: 'That rate is normal for newborns and needs no ventilation.', ar: 'معدل ذاك طبيعي لمواليد ولا يحتاج تهوية بضغط إيجابي أثناء إنعاش روتيني.' },
      { en: 'Extreme tachycardia needs assessment, not routine positive pressure ventilation starting threshold.', ar: 'تسارع قلب شديد يحتاج تقييماً لا عتبة بدء تهوية ضغط إيجابي روتينية.' },
      { en: 'Correct — start ventilation when heart rate falls below one hundred.', ar: 'صحيح — ابدأ تهوية عندما معدل قلب ينخفض تحت مئة لدى مولود متدهور.' },
    ],
  },
  'q-L10-030-03': {
    vignette: { en: 'Effective ventilation moves the chest but heart rate stays low.', ar: 'تهوية فعالة تحرك صدراً لكن معدل قلب يبقى منخفضاً لدى مولود متدهور.' },
    optionRationales: [
      { en: 'Correct — compressions begin when rate stays below sixty despite effective ventilation.', ar: 'صحيح — ضغطات تبدأ عندما معدل يبقى تحت ستين رغم تهوية فعالة جيدة.' },
      { en: 'At that rate ventilation alone usually recovers heart rate without compressions.', ar: 'بمعدل ذاك تهوية وحدها تستعيد معدل قلب عادة دون ضغطات صدر خارجية.' },
      { en: 'That is a reassuring newborn rate needing observation, not chest compressions.', ar: 'ذاك معدل مولود مطمئن يحتاج ملاحظة لا ضغطات صدر أثناء إنعاش روتيني.' },
      { en: 'Compressions at a normal rate would harm and interrupt spontaneous breathing.', ar: 'ضغطات بمعدل طبيعي تؤذي وتعطل تنفساً عفوياً لدى مولود سليم مستقر تماماً.' },
    ],
  },
  'q-L10-030-04': {
    vignette: { en: 'Team coordinates compressions with breaths during newborn resuscitation efforts today.', ar: 'فريق ينسق ضغطات بأنفاس أثناء جهود إنعاش مولود اليوم بقسم أمومة مزدحم.' },
    optionRationales: [
      { en: 'That ratio belongs to older child resuscitation, not newborn coordinated ventilation.', ar: 'نسبة تلك تنتمي إنعاش طفل أكبر لا تهوية مولود منسقة بضغطات صدر.' },
      { en: 'Correct — three compressions to one breath prioritises ventilation in newborn resuscitation.', ar: 'صحيح — ثلاث ضغطات لنفس واحد تعطي أولوية تهوية بإنعاش مولود جديد فعال.' },
      { en: 'Adult ratio delays breaths newborns desperately need for oxygenation recovery.', ar: 'نسبة بالغين تؤخر أنفاساً يحتاجها مواليد بشدة لاستعادة أكسجة جسم صغير متدهور.' },
      { en: 'Equal ratio gives too few compressions to circulate blood effectively.', ar: 'نسبة متساوية تعطي ضغطات قليلة جداً لتدوير دم فعالاً لدى مولود متدهور.' },
    ],
  },
  'q-L10-030-05': {
    vignette: { en: 'Bag-mask breaths are counted while watching chest movement carefully.', ar: 'أنفاس كيس قناع تعد بينما حركة صدر تراقب بعناية أثناء إنعاش مولود.' },
    optionRationales: [
      { en: 'Too few breaths fail to oxygenate or clear carbon dioxide adequately.', ar: 'أنفاس قليلة جداً تفشل أكسجة أو إزالة ثاني أكسيد كربون بشكل كافٍ.' },
      { en: 'Excessive rate prevents exhalation and risks lung injury from overinflation.', ar: 'معدل مفرط يمنع زفيراً ويخاطر إصابة رئة من فرط نفخ لدى مولود.' },
      { en: 'Correct — ventilate at this moderate rate with visible chest movement each breath.', ar: 'صحيح — هوِّ بمعدل معتدل هذا بحركة صدر مرئية كل نفس لدى مولود.' },
      { en: 'Such slow ventilation cannot support heart rate recovery after birth.', ar: 'تهوية بطيئة كهذه لا تدعم استعادة معدل قلب بعد ولادة مولود متدهور.' },
    ],
  },
  'q-L10-030-06': {
    vignette: { en: 'Several staff converge as a newborn needs resuscitation support urgently.', ar: 'طاقم عدة يتجمع بينما مولود يحتاج دعم إنعاش عاجلاً بقسم أمومة اليوم.' },
    optionRationales: [
      { en: 'Silence hides errors, duplicated tasks and missed steps during resuscitation.', ar: 'صمت يخفي أخطاء ومهام مكررة وخطوات فائتة أثناء إنعاش مولود متدهور خطير.' },
      { en: 'Competing orders confuse roles and delay ventilation and compressions badly.', ar: 'أوامر متنافسة تربك أدواراً وتؤخر تهوية وضغطات بشكل سيئ لدى مولود متدهور.' },
      { en: 'Missing records prevent review, handover accuracy and legal accountability afterwards.', ar: 'سجلات مفقودة تمنع مراجعة ودقة تسليم ومساءلة قانونية بعدها بإنعاش مولود صعب.' },
      { en: 'Correct — team leader with closed-loop communication keeps resuscitation coordinated and safe.', ar: 'صحيح — قائد فريق بتواصل مغلق حلقة يبقي إنعاشاً منسقاً وآمناً لدى مولود.' },
    ],
  },
  'q-L10-030-07': {
    vignette: { en: 'Equipment checks happen before a high-risk delivery begins shortly today.', ar: 'فحوص معدات تحدث قبل بدء ولادة عالية خطر قريباً اليوم بقسم أمومة.' },
    optionRationales: [
      { en: 'Correct — warm resuscitaire, bag-mask and suction must be ready before birth.', ar: 'صحيح — جهاز إنعاش دافئ وكيس قناع وشفط يجب جاهزة قبل ولادة مولود.' },
      { en: 'A stethoscope assesses heart rate but cannot ventilate an apnoeic baby.', ar: 'سماعة تقيم معدل قلب لكن لا تهوي طفلاً منقطع نفس أثناء إنعاش.' },
      { en: 'Scales weigh later; they provide no warmth, suction or ventilation.', ar: 'موازين تزن لاحقاً ولا توفر دفئاً أو شفطاً أو تهوية لمولود متدهور.' },
      { en: 'Feeding equipment is irrelevant during first minutes of newborn resuscitation.', ar: 'معدات رضاعة غير ذات صلة بدقائق أولى إنعاش مولود جديد متدهور خطيراً.' },
    ],
  },
  'q-L10-030-08': {
    vignette: { en: 'A clock starts as the baby is born onto resuscitaire.', ar: 'ساعة تبدأ بينما طفل يولد على جهاز إنعاش بقسم أمومة اليوم صباحاً.' },
    optionRationales: [
      { en: 'Weight uses scales after stabilisation, not a birth timer running.', ar: 'وزن يستخدم موازين بعد استقرار لا مؤقت ولادة يعمل أثناء إنعاش مولود.' },
      { en: 'Correct — timer records exact times of interventions for review and handover.', ar: 'صحيح — مؤقت يسجل أوقاتاً دقيقة تدخلات لمراجعة وتسليم بعد إنعاش مولود صعب.' },
      { en: 'Feeding times matter later, once breathing and circulation are stable.', ar: 'أوقات رضاعة تهم لاحقاً بعد استقرار تنفس ودورة لدى مولود جديد سليم.' },
      { en: 'Cry duration does not guide resuscitation steps or their timing.', ar: 'مدة بكاء لا توجه خطوات إنعاش أو توقيتها لدى مولود متدهور خطيراً.' },
    ],
  },
  'q-L10-030-09': {
    vignette: { en: 'First look decides whether a newborn needs resuscitation support now.', ar: 'نظرة أولى تقرر ما إذا مولود يحتاج دعم إنعاش الآن فوراً دون تأخير.' },
    optionRationales: [
      { en: 'Weight is measured after breathing and circulation are assessed stable.', ar: 'وزن يقاس بعد تقييم تنفس ودورة مستقرة لدى مولود جديد سليم تماماً.' },
      { en: 'Length is routine growth measurement, never an immediate resuscitation assessment.', ar: 'طول قياس نمو روتيني لا تقييم إنعاش فوري أبداً لدى مولود متدهور.' },
      { en: 'Correct — breathing, heart rate and tone guide immediate resuscitation decisions.', ar: 'صحيح — تنفس ومعدل قلب وتوتر توجه قرارات إنعاش فورية لدى مولود متدهور.' },
      { en: 'Head circumference is recorded later during full newborn examination routinely.', ar: 'محيط رأس يسجل لاحقاً أثناء فحص مولود كامل روتينياً بعد استقرار حالته.' },
    ],
  },
  'q-L10-030-10': {
    vignette: { en: 'An apnoeic newborn has a slow heart rate after birth.', ar: 'مولود منقطع نفس لديه معدل قلب بطيء بعد ولادة صعبة بالمستشفى اليوم.' },
    optionRationales: [
      { en: 'Compressions come after effective ventilation fails to lift rate enough.', ar: 'ضغطات تأتي بعد فشل تهوية فعالة رفع معدل كفاية لدى مولود متدهور.' },
      { en: 'Glucose does not treat apnoea or bradycardia in first resuscitation minutes.', ar: 'غلوكوز لا يعالج انقطاع نفس أو بطء قلب بدقائق إنعاش أولى عاجلة.' },
      { en: 'Weighing delays ventilation while heart rate falls further toward arrest.', ar: 'وزن يؤخر تهوية بينما معدل قلب ينخفض أكثر نحو توقف لدى مولود.' },
      { en: 'Correct — start positive pressure ventilation with a good mask seal immediately.', ar: 'صحيح — ابدأ تهوية ضغط إيجابي بختم قناع جيد فوراً لدى مولود منقطع نفس.' },
    ],
  },
  'q-L10-030-11': {
    vignette: { en: 'Ventilation continues but heart rate remains very low afterwards still.', ar: 'تهوية تستمر لكن معدل قلب يبقى منخفضاً جداً بعدها ما زال خطيراً.' },
    optionRationales: [
      { en: 'Correct — ensure effective ventilation and start compressions at this threshold.', ar: 'صحيح — اضمن تهوية فعالة وابدأ ضغطات عند عتبة هذه لدى مولود متدهور.' },
      { en: 'Ventilation alone has failed; circulation now needs compression support too.', ar: 'تهوية وحدها فشلت ودورة تحتاج الآن دعم ضغطات أيضاً لدى مولود متدهور.' },
      { en: 'Stopping abandons a baby whose heart rate may still recover.', ar: 'إيقاف يتخلى طفلاً قد يستعيد معدل قلبه ما زال بإنعاش فعال مستمر.' },
      { en: 'Bathing cools and delays compressions a bradycardic newborn needs immediately now.', ar: 'استحمام يبرد ويؤخر ضغطات يحتاجها مولود بطيء قلب فوراً الآن دون تأخير.' },
    ],
  },
  'q-L10-030-12': {
    vignette: { en: 'Parents watch anxiously while the team resuscitates their newborn baby.', ar: 'والدان يراقبان بقلق بينما فريق ينعش طفلهما مولوداً بقسم أمومة اليوم صباحاً.' },
    optionRationales: [
      { en: 'Unexplained exclusion increases trauma and destroys trust in the team.', ar: 'استبعاد غير مفسر يزيد صدمة ويدمر ثقة بفريق إنعاش مولود جديد متدهور.' },
      { en: 'Correct — explain simply and update honestly throughout newborn resuscitation efforts.', ar: 'صحيح — اشرح ببساطة وحدث بصدق طوال جهود إنعاش مولود جديد متدهور.' },
      { en: 'Ignoring parents leaves them imagining catastrophe without support or information.', ar: 'تجاهل والدين يتركهما يتخيلان كارثة دون دعم أو معلومات أثناء إنعاش طفلهما.' },
      { en: 'Promising normality is dishonest before outcome is known after resuscitation.', ar: 'وعد طبيعية غير صادق قبل معرفة نتيجة بعد إنعاش مولود صعب متدهور.' },
    ],
  },
  // quiz-NV-L10-031 — Preterm Birth: Care of the Premature Infant
  'q-L10-031-01': {
    vignette: { en: 'Gestational age is confirmed from early pregnancy dating scan results.', ar: 'عمر حمل يؤكد من نتائج مسح تأريخ حمل مبكر لدى أم حامل.' },
    optionRationales: [
      { en: 'That is average term gestation, well beyond the preterm boundary.', ar: 'ذاك حمل ناضج متوسط بعيداً جداً بعد حد خداج لدى طفل مولود.' },
      { en: 'That gestation is post-term, opposite end from preterm birth definition.', ar: 'حمل ذاك بعد ناضج طرف مقابل تعريف ولادة خداج لدى طفل مولود.' },
      { en: 'Very preterm birth is a subcategory, not the overall preterm definition.', ar: 'ولادة خداج جداً فئة فرعية لا تعريف خداج كلي لدى أطفال مواليد.' },
      { en: 'Correct — preterm birth occurs before thirty-seven completed weeks of gestation.', ar: 'صحيح — ولادة خداج تحدث قبل سبعة وثلاثين أسبوعاً مكتملاً من حمل أم.' },
    ],
  },
  'q-L10-031-02': {
    vignette: { en: 'A preterm baby grunts with recession despite oxygen support given.', ar: 'طفل خديج يئن بانكماش رغم دعم أكسجين معطى بقسم حديثي ولادة اليوم.' },
    optionRationales: [
      { en: 'Correct — surfactant deficiency collapses alveoli causing respiratory distress syndrome in preterm.', ar: 'صحيح — نقص سورفاكتانت ينهار حويصلات مسبباً متلازمة ضائقة تنفس لدى خديج صغير.' },
      { en: 'Excess surfactant would keep alveoli open, opposite of this syndrome.', ar: 'سورفاكتانت زائد يبقي حويصلات مفتوحة عكس متلازمة هذه لدى طفل خديج مريض.' },
      { en: 'Infection can worsen breathing but deficiency is the primary mechanism.', ar: 'عدوى قد تفاقم تنفساً لكن نقص آلية أساسية بمتلازمة ضائقة تنفس خديج.' },
      { en: 'Anaemia reduces oxygen carriage, not alveolar surface tension or collapse.', ar: 'فقر دم يقلل حمل أكسجين لا توتر سطح حويصلي أو انهياره رئوياً.' },
    ],
  },
  'q-L10-031-03': {
    vignette: { en: 'Breathing pauses with desaturation recur in a preterm infant overnight.', ar: 'توقفات تنفس بانخفاض أكسجة تتكرر لدى رضيع خديج طوال ليل بقسم حديثي ولادة.' },
    optionRationales: [
      { en: 'Insulin lowers glucose and would endanger a preterm baby unnecessarily.', ar: 'إنسولين يخفض غلوكوزاً ويعرض طفلاً خديجاً خطراً غير لازم بشكل خطير جداً.' },
      { en: 'Correct — caffeine stimulates respiratory centre and reduces apnoea of prematurity episodes.', ar: 'صحيح — كافيين يحفز مركز تنفس ويقلل نوبات انقطاع نفس خداج لدى رضيع.' },
      { en: 'Antibiotics treat infection, not immature respiratory control causing apnoea episodes.', ar: 'مضادات تعالج عدوى لا ضبط تنفس غير ناضج يسبب نوبات انقطاع نفس.' },
      { en: 'Diuretics remove fluid and do not stimulate preterm breathing drive.', ar: 'مدرات تزيل سائلاً ولا تحفز دافع تنفس خديج منقطع نفس متكرراً ليلاً أبداً.' },
    ],
  },
  'q-L10-031-04': {
    vignette: { en: 'A stable preterm baby rests against a parent bare chest.', ar: 'طفل خديج مستقر يستريح ضد صدر والد عارٍ بقسم حديثي ولادة اليوم.' },
    optionRationales: [
      { en: 'Incubator care alone excludes the parental contact defining this practice.', ar: 'رعاية حاضنة وحدها تستبعد تماس والدين يعرف ممارسة هذه لدى خديج مستقر.' },
      { en: 'Tube feeding delivers milk, not warmth through parental skin contact.', ar: 'رضاعة أنبوب توصل حليباً لا دفئاً عبر تماس جلد والدين لطفل خديج.' },
      { en: 'Correct — skin-to-skin contact warms preterm babies and supports bonding and breastfeeding.', ar: 'صحيح — تماس جلد لجلد يدفئ خدجاً ويدعم ارتباطاً ورضاعة طبيعية بنجاح كبير.' },
      { en: 'Isolation separates baby from parents, opposite of kangaroo care principles.', ar: 'عزل يفصل طفلاً عن والدين عكس مبادئ رعاية كنغر لخديج مستقر تماماً.' },
    ],
  },
  'q-L10-031-05': {
    vignette: { en: 'Oral feeding skills are assessed as a preterm baby matures.', ar: 'مهارات رضاعة فموية تقيم بينما طفل خديج ينضج بقسم حديثي ولادة اليوم.' },
    optionRationales: [
      { en: 'Weight alone does not prove safe coordinated oral feeding ability.', ar: 'وزن وحده لا يثبت قدرة رضاعة فموية منسقة آمنة لدى طفل خديج.' },
      { en: 'Many babies feed orally well before discharge from neonatal unit.', ar: 'أطفال كثيرون يرضعون فموياً جيداً قبل خروج من وحدة حديثي ولادة متخصصة.' },
      { en: 'A fixed month ignores individual maturation and feeding readiness cues.', ar: 'شهر ثابت يتجاهل نضجاً فردياً وإشارات جاهزية رضاعة لدى طفل خديج صغير.' },
      { en: 'Correct — tube feeding continues until suck-swallow-breathe coordination develops safely enough.', ar: 'صحيح — رضاعة أنبوب تستمر حتى تنسيق مص بلع تنفس يتطور بأمان كافٍ.' },
    ],
  },
  'q-L10-031-06': {
    vignette: { en: 'Fragile brain vessels are protected during preterm nursing care routines.', ar: 'أوعية دماغ هشة تحمى أثناء روتين رعاية تمريض خديج بقسم حديثي ولادة.' },
    optionRationales: [
      { en: 'Correct — gentle handling with clustered care avoids blood pressure swings harming brain.', ar: 'صحيح — تعامل لطيف برعاية مجمعة يتجنب تقلبات ضغط تؤذي دماغ خديج هشاً.' },
      { en: 'Loud frequent handling raises stress and intracranial pressure fluctuation risk.', ar: 'تعامل صاخب متكرر يرفع إجهاداً وخطر تقلب ضغط داخل جمجمة خديج صغير.' },
      { en: 'Rapid position changes swing cerebral blood flow in fragile preterm vessels.', ar: 'تغيرات وضع سريعة تتأرجح تدفق دم دماغي بأوعية خديج هشة صغيرة جداً.' },
      { en: 'Cold stress destabilises physiology and increases haemorrhage and apnoea risk.', ar: 'إجهاد برد يزعزع فيزيولوجيا ويزيد خطر نزيف وانقطاع نفس لدى خديج صغير.' },
    ],
  },
  'q-L10-031-07': {
    vignette: { en: 'Immature skin loses water rapidly inside a preterm incubator environment.', ar: 'جلد غير ناضج يفقد ماء بسرعة داخل بيئة حاضنة خديج بقسم حديثي ولادة.' },
    optionRationales: [
      { en: 'Humidity does not feed the baby or replace milk nutrition.', ar: 'رطوبة لا تطعم طفلاً أو تستبدل تغذية حليب لدى خديج صغير نامٍ أبداً.' },
      { en: 'Correct — high incubator humidity reduces insensible water loss through immature skin.', ar: 'صحيح — رطوبة حاضنة عالية تقلل فقدان ماء غير محسوس عبر جلد غير ناضج.' },
      { en: 'Sleep quality depends on care clustering and noise, not humidity primarily.', ar: 'جودة نوم تعتمد تجميع رعاية وضوضاء لا رطوبة أساساً لدى طفل خديج.' },
      { en: 'Growth needs nutrition and stability; humidity protects fluid balance indirectly.', ar: 'نمو يحتاج تغذية واستقراراً ورطوبة تحمي توازن سوائل غير مباشرة لدى خديج.' },
    ],
  },
  'q-L10-031-08': {
    vignette: { en: 'Handling triggers colour change and facial grimacing in preterm baby.', ar: 'تعامل يثير تغير لون وتجهم وجه لدى طفل خديج بقسم حديثي ولادة.' },
    optionRationales: [
      { en: 'Pink colour suggests adequate oxygenation and comfort during care handling.', ar: 'لون وردي يشير أكسجة وراحة كافيتين أثناء تعامل رعاية طفل خديج صغير.' },
      { en: 'Quiet sleep indicates stability and recovery, not stress in preterm.', ar: 'نوم هادئ يشير استقراراً وتعافياً لا إجهاداً لدى خديج صغير بحاضنة دافئة.' },
      { en: 'Correct — desaturation with grimacing signals stress; pause care and allow recovery.', ar: 'صحيح — انخفاض أكسجة بتجهم يشير إجهاداً أوقف رعاية واسمح تعافياً لطفل خديج.' },
      { en: 'Good weight gain reflects nutrition over days, not immediate stress.', ar: 'زيادة وزن جيدة تعكس تغذية عبر أيام لا إجهاداً فورياً أثناء تعامل.' },
    ],
  },
  'q-L10-031-09': {
    vignette: { en: 'Oxygen is titrated carefully for a preterm baby receiving support.', ar: 'أكسجين يعاير بعناية لطفل خديج يتلقى دعماً بقسم حديثي ولادة اليوم صباحاً.' },
    optionRationales: [
      { en: 'Jaundice relates bilirubin metabolism, not oxygen saturation targeting in preterm.', ar: 'يرقان يتعلق أيض بيليروبين لا استهداف تشبع أكسجين لدى خديج صغير مريض.' },
      { en: 'Temperature is controlled by incubator and skin contact, not oxygen.', ar: 'حرارة تضبط بحاضنة وتماس جلد لا أكسجين معطى لطفل خديج صغير أبداً.' },
      { en: 'Infection prevention relies hand hygiene and line care, not oxygen targets.', ar: 'منع عدوى يعتمد نظافة يد ورعاية خط لا أهداف أكسجين لدى خديج.' },
      { en: 'Correct — careful oxygen targeting prevents retinopathy of prematurity from hyperoxia damage.', ar: 'صحيح — استهداف أكسجين دقيق يمنع اعتلال شبكية خداج من تلف فرط أكسجة.' },
    ],
  },
  'q-L10-031-10': {
    vignette: { en: 'Saturation falls while a preterm baby is being handled.', ar: 'تشبع ينخفض بينما طفل خديج يتعامل معه بقسم حديثي ولادة اليوم صباحاً.' },
    optionRationales: [
      { en: 'Correct — stop, comfort the baby and allow recovery before continuing care.', ar: 'صحيح — توقف وريح طفلاً واسمح تعافياً قبل متابعة رعاية خديج متدهور أكسجة.' },
      { en: 'Continuing quickly deepens desaturation and stress in a fragile preterm baby.', ar: 'متابعة بسرعة تعمق انخفاض أكسجة وإجهاداً لدى طفل خديج هش صغير جداً.' },
      { en: 'More handling intensifies the stimulus causing desaturation and instability episodes.', ar: 'تعامل أكثر يكثف محفزاً يسبب انخفاض أكسجة ونوبات عدم استقرار لدى خديج.' },
      { en: 'Ignoring desaturation risks bradycardia, apnoea and hypoxic injury if prolonged.', ar: 'تجاهل انخفاض أكسجة يخاطر بطء قلب وانقطاع نفس وإصابة نقص أكسجة مطولة.' },
    ],
  },
  'q-L10-031-11': {
    vignette: { en: 'A parent hovers afraid to touch fragile preterm baby skin.', ar: 'والد يحوم خائفاً لمس جلد طفل خديج هش بقسم حديثي ولادة اليوم.' },
    optionRationales: [
      { en: 'Discouraging contact harms bonding and parental confidence without safety benefit.', ar: 'تثبيط تماس يضر ارتباطاً وثقة والدين دون فائدة سلامة لطفل خديج مستقر.' },
      { en: 'Correct — support gradual involvement and kangaroo care with staff guidance nearby.', ar: 'صحيح — ادعم مشاركة تدريجية ورعاية كنغر بإرشاد طاقم قريب من والدين خائفين.' },
      { en: 'Limiting visits isolates parents and baby during critical bonding period.', ar: 'حد زيارات يعزل والدين وطفلاً أثناء فترة ارتباط حرجة بعد ولادة خداج.' },
      { en: 'Gentle touch benefits preterm babies; claiming harm is simply untrue.', ar: 'لمس لطيف يفيد خدجاً وادعاء ضرر غير صحيح ببساطة لدى طفل مستقر.' },
    ],
  },
  'q-L10-031-12': {
    vignette: { en: 'New breathing pauses appear in a previously stable preterm baby.', ar: 'توقفات تنفس جديدة تظهر لدى طفل خديج مستقر سابقاً بقسم حديثي ولادة اليوم.' },
    optionRationales: [
      { en: 'Mild early weight loss is expected and monitored, not emergency alone.', ar: 'فقدان وزن مبكر خفيف متوقع ويراقب لا طارئ وحده لدى خديج مستقر.' },
      { en: 'Single loose stool needs observation, not immediate emergency escalation usually.', ar: 'براز رخو واحد يحتاج ملاحظة لا تصعيد طارئ فورياً عادة لدى خديج.' },
      { en: 'Correct — new apnoea with bradycardia may signal sepsis or deterioration urgently.', ar: 'صحيح — انقطاع نفس جديد ببطء قلب قد يشير إنتاناً أو تدهوراً عاجلاً.' },
      { en: 'Hiccups are benign and common after feeds in preterm babies.', ar: 'فواق حميد وشائع بعد رضعات لدى أطفال خدج صغار بقسم حديثي ولادة.' },
    ],
  },
  // quiz-NV-L10-032 — Hypoglycaemia in the Newborn
  'q-L10-032-01': {
    vignette: { en: 'A heel-prick glucose result is compared with newborn treatment thresholds.', ar: 'نتيجة غلوكوز وخز كعب تقارن عتبات علاج مولود بقسم حديثي ولادة اليوم.' },
    optionRationales: [
      { en: 'Correct — neonatal hypoglycaemia is roughly below this commonly used threshold value.', ar: 'صحيح — نقص سكر مولود تقريباً تحت قيمة عتبة شائعة الاستخدام هذه سريرياً.' },
      { en: 'That value is comfortably normal and needs no hypoglycaemia treatment.', ar: 'قيمة تلك طبيعية براحة ولا تحتاج علاج نقص سكر لدى مولود سليم.' },
      { en: 'That is marked hyperglycaemia, opposite problem from low newborn glucose.', ar: 'ذاك فرط سكر واضح مشكلة معاكسة غلوكوز مولود منخفض خطير بعد ولادة.' },
      { en: 'Waiting until that extreme risks seizures and brain injury untreated.', ar: 'انتظار حتى تطرف ذاك يخاطر نوبات وإصابة دماغ دون علاج لدى مولود.' },
    ],
  },
  'q-L10-032-02': {
    vignette: { en: 'Risk screening identifies babies needing glucose checks after birth routinely.', ar: 'فحص خطر يحدد أطفالاً يحتاجون فحوص غلوكوز بعد ولادة روتينياً بقسم أمومة.' },
    optionRationales: [
      { en: 'Healthy term babies feeding well rarely need routine glucose screening.', ar: 'أطفال ناضجون أصحاء يرضعون جيداً نادراً يحتاجون فحص غلوكوز روتينياً بعد ولادة.' },
      { en: 'Correct — infants of diabetic mothers have hyperinsulinaemia causing postnatal hypoglycaemia risk.', ar: 'صحيح — أطفال أمهات سكري لديهم فرط إنسولين يسبب خطر نقص سكر بعد ولادة.' },
      { en: 'Toddlers eat independently and are outside newborn hypoglycaemia screening groups.', ar: 'أطفال دارجون يأكلون مستقلين وخارج مجموعات فحص نقص سكر مولود جديد أصلاً.' },
      { en: 'Normal pregnancy without risk factors does not mandate glucose screening.', ar: 'حمل طبيعي دون عوامل خطر لا يفرض فحص غلوكوز مولود روتينياً عادة.' },
    ],
  },
  'q-L10-032-03': {
    vignette: { en: 'A jittery newborn refuses feeds hours after birth today.', ar: 'مولود مرتجف يرفض رضعات بعد ساعات ولادة اليوم بقسم حديثي ولادة مزدحم.' },
    optionRationales: [
      { en: 'Pink skin reflects oxygenation, not glucose level or hypoglycaemia symptoms.', ar: 'جلد وردي يعكس أكسجة لا مستوى غلوكوز أو أعراض نقص سكر مولود.' },
      { en: 'Good feeding reassures and argues against symptomatic hypoglycaemia in newborns.', ar: 'رضاعة جيدة تطمئن وتجادل ضد نقص سكر عرضي لدى مواليد جدد أصحاء.' },
      { en: 'Correct — jitteriness with poor feeding are classic neonatal hypoglycaemia signs needing testing.', ar: 'صحيح — ارتجاف برضاعة ضعيفة علامات نقص سكر مولود كلاسيكية تحتاج فحصاً فورياً.' },
      { en: 'Loud cry after feeding suggests vigour, not low glucose neuroglycopenia.', ar: 'بكاء عالٍ بعد رضاعة يشير نشاطاً لا نقص غلوكوز عصبي لدى مولود.' },
    ],
  },
  'q-L10-032-04': {
    vignette: { en: 'A stable feeding baby has a low glucose reading recorded.', ar: 'طفل مستقر يرضع لديه قراءة غلوكوز منخفضة مسجلة بقسم حديثي ولادة اليوم.' },
    optionRationales: [
      { en: 'Water provides no glucose and displaces milk feeds baby needs.', ar: 'ماء لا يوفر غلوكوزاً ويزيح رضعات حليب يحتاجها طفل منخفض سكر صغير.' },
      { en: 'Insulin would lower glucose further and could cause catastrophic harm.', ar: 'إنسولين يخفض غلوكوزاً أكثر وقد يسبب ضرراً كارثياً لدى مولود منخفض سكر.' },
      { en: 'Waiting hours risks seizures and brain injury from persistent hypoglycaemia.', ar: 'انتظار ساعات يخاطر نوبات وإصابة دماغ من نقص سكر مستمر لدى مولود.' },
      { en: 'Correct — feed the stable baby promptly and recheck glucose afterwards.', ar: 'صحيح — أطعم طفلاً مستقراً بسرعة وأعد فحص غلوكوز بعدها لدى مولود منخفض سكر.' },
    ],
  },
  'q-L10-032-05': {
    vignette: { en: 'Glucose screening schedule is planned for an at-risk newborn baby.', ar: 'جدول فحص غلوكوز يخطط لطفل مولود معرض خطر بقسم حديثي ولادة اليوم.' },
    optionRationales: [
      { en: 'Correct — screen early after birth and before feeds in at-risk babies.', ar: 'صحيح — افحص مبكراً بعد ولادة وقبل رضعات لدى أطفال معرضين خطراً معروفاً.' },
      { en: 'Waiting a full day misses early asymptomatic hypoglycaemia needing feeding support.', ar: 'انتظار يوم كامل يفوت نقص سكر مبكراً دون أعراض يحتاج دعم رضاعة.' },
      { en: 'A week later is far beyond the newborn hypoglycaemia risk window.', ar: 'بعد أسبوع بعيد جداً نافذة خطر نقص سكر مولود جديد مبكرة خطيرة.' },
      { en: 'Many hypoglycaemic babies show no symptoms, so screening cannot wait.', ar: 'أطفال نقص سكر كثيرون لا يظهرون أعراضاً لذا فحص لا يمكن ينتظر.' },
    ],
  },
  'q-L10-032-06': {
    vignette: { en: 'Glucose remains low despite repeated effective milk feeds given today.', ar: 'غلوكوز يبقى منخفضاً رغم رضعات حليب فعالة متكررة معطاة اليوم لطفل مولود.' },
    optionRationales: [
      { en: 'Oral water contains no glucose and cannot correct persistent hypoglycaemia.', ar: 'ماء فموي لا يحتوي غلوكوزاً ولا يصحح نقص سكر مستمراً لدى مولود.' },
      { en: 'Correct — intravenous glucose corrects persistent hypoglycaemia when feeding alone fails.', ar: 'صحيح — غلوكوز وريدي يصحح نقص سكر مستمراً عندما رضاعة وحدها تفشل.' },
      { en: 'No treatment risks seizures, apnoea and permanent brain injury untreated.', ar: 'غياب علاج يخاطر نوبات وانقطاع نفس وإصابة دماغ دائمة دون علاج مولود.' },
      { en: 'Discharge abandons a baby needing monitored glucose correction and investigation.', ar: 'خروج يتخلى طفلاً يحتاج تصحيح غلوكوز مراقباً وتحقيقاً بقسم حديثي ولادة متخصص.' },
    ],
  },
  'q-L10-032-07': {
    vignette: { en: 'Parents ask about giving sweetened water between milk feeds regularly.', ar: 'والدان يسألان إعطاء ماء محلى بين رضعات حليب بانتظام لطفل مولود صغير.' },
    optionRationales: [
      { en: 'Fever is not the mechanism; brief glucose rise is the problem.', ar: 'حمى ليست آلية وارتفاع غلوكوز قصير مشكلة بماء سكر وحده لطفل.' },
      { en: 'Rash does not explain why sugar water fails hypoglycaemia prevention.', ar: 'طفح لا يفسر لماذا ماء سكر يفشل منع نقص سكر لدى مولود.' },
      { en: 'Correct — sugar water gives brief rise without sustained nutrition or stability.', ar: 'صحيح — ماء سكر يعطي ارتفاعاً قصيراً دون تغذية أو استقرار مستمرين لطفل.' },
      { en: 'Sugar raises glucose briefly; it does not directly lower it.', ar: 'سكر يرفع غلوكوزاً ولا يخفضه مباشرة لدى مولود منخفض سكر صغير.' },
    ],
  },
  'q-L10-032-08': {
    vignette: { en: 'Preventive care bundle protects glucose in an at-risk newborn baby.', ar: 'حزمة رعاية وقائية تحمي غلوكوزاً لدى طفل مولود معرض خطر معروف اليوم.' },
    optionRationales: [
      { en: 'Fasting depletes tiny glycogen stores and precipitates hypoglycaemia in newborns.', ar: 'صيام يستنفد مخازن غليكوجين صغيرة ويرسب نقص سكر لدى مواليد جدد ضعفاء.' },
      { en: 'Cold environment burns glucose for heat and worsens hypoglycaemia risk.', ar: 'بيئة باردة تحرق غلوكوزاً لحرارة وتفاقم خطر نقص سكر لدى مولود صغير.' },
      { en: 'Delayed feeding misses the window when glucose falls after birth.', ar: 'رضاعة مؤجلة تفوت نافذة عندما غلوكوز ينخفض بعد ولادة مولود معرض خطر.' },
      { en: 'Correct — early frequent feeding with warmth prevents glucose depletion effectively.', ar: 'صحيح — رضاعة مبكرة متكررة بدفء تمنع استنفاد غلوكوز فعالاً لدى مولود معرض.' },
    ],
  },
  'q-L10-032-09': {
    vignette: { en: 'Low glucose keeps recurring despite feeding and intravenous support given.', ar: 'غلوكوز منخفض يتكرر رغم رضاعة ودعم وريدي معطى بقسم حديثي ولادة اليوم.' },
    optionRationales: [
      { en: 'Correct — recurrent hypoglycaemia requires investigation for metabolic or endocrine causes specialist-led.', ar: 'صحيح — نقص سكر متكرر يتطلب تحقيق أسباب أيضية أو صماء بقيادة اختصاصي.' },
      { en: 'Doing nothing risks repeated brain injury from each hypoglycaemic episode.', ar: 'عدم فعل شيء يخاطر إصابة دماغ متكررة من كل نوبة نقص سكر.' },
      { en: 'More fasting provokes further hypoglycaemia and endangers the baby seriously.', ar: 'صيام أكثر يثير نقص سكر إضافياً ويعرض طفلاً خطراً خطيراً دون داعٍ.' },
      { en: 'Formula choice alone does not diagnose hyperinsulinism or metabolic disease.', ar: 'اختيار تركيبة وحده لا يشخص فرط إنسولين أو مرضاً أيضياً لدى رضيع.' },
    ],
  },
  'q-L10-032-10': {
    vignette: { en: 'A newborn seizes with a very low glucose reading recorded.', ar: 'مولود ينوب بقراءة غلوكوز منخفضة جداً مسجلة بقسم حديثي ولادة اليوم صباحاً.' },
    optionRationales: [
      { en: 'Oral feeding during seizure risks aspiration and delays intravenous correction.', ar: 'رضاعة فموية أثناء نوبة تخاطر شفطاً وتؤخر تصحيحاً وريدياً عاجلاً لغلوكوز منخفض.' },
      { en: 'Correct — give prescribed intravenous glucose and escalate urgently for seizure care.', ar: 'صحيح — أعط غلوكوزاً وريدياً موصوفاً وصعّد عاجلاً لرعاية نوبة لدى مولود مريض.' },
      { en: 'Observation alone prolongs neuroglycopenia and seizure brain injury risk untreated.', ar: 'ملاحظة وحدها تطيل نقص غلوكوز عصبي وخطر إصابة دماغ نوبة دون علاج.' },
      { en: 'Water has no glucose and is unsafe during a seizure.', ar: 'ماء لا غلوكوز فيه وغير آمن أثناء نوبة لدى مولود منخفض سكر.' },
    ],
  },
  'q-L10-032-11': {
    vignette: { en: 'Parents wonder why heel pricks continue for a well baby.', ar: 'والدان يتساءلان لماذا وخزات كعب تستمر لطفل سليم بقسم حديثي ولادة اليوم.' },
    optionRationales: [
      { en: 'Testing at-risk babies is evidence-based prevention, not unnecessary routine cruelty.', ar: 'فحص أطفال معرضين وقاية مبنية أدلة لا قسوة روتينية غير لازمة أبداً.' },
      { en: 'Clinical screening protects this baby; it is not research experimentation.', ar: 'فحص سريري يحمي طفلاً هذا وليس تجربة بحثية على مولود جديد صغير.' },
      { en: 'Correct — many babies show no symptoms, so screening detects lows early.', ar: 'صحيح — أطفال كثيرون لا يظهرون أعراضاً لذا فحص يكشف انخفاضات مبكراً بأمان.' },
      { en: 'Screening guides feeding support; it never replaces milk feeds themselves.', ar: 'فحص يوجه دعم رضاعة ولا يستبدل رضعات حليب نفسها أبداً لدى مولود.' },
    ],
  },
  'q-L10-032-12': {
    vignette: { en: 'Glucose chart review guides feeding and escalation decisions overnight safely.', ar: 'مراجعة مخطط غلوكوز توجه قرارات رضاعة وتصعيد طوال ليل بأمان لطفل مولود.' },
    optionRationales: [
      { en: 'Lowest value alone hides trend, timing, feeding response and symptoms.', ar: 'قيمة أدنى وحدها تخفي اتجاهاً وتوقيتاً واستجابة رضاعة وأعراضاً لدى مولود مريض.' },
      { en: 'Treatment alone without values cannot show whether correction actually worked.', ar: 'علاج وحده دون قيم لا يظهر ما إذا تصحيح عمل فعلياً بنجاح.' },
      { en: 'Weight informs risk but not glucose trend or treatment response.', ar: 'وزن يعلم خطراً لكن لا اتجاه غلوكوز أو استجابة علاج لدى مولود.' },
      { en: 'Correct — record value, time, feeding and symptoms so trends guide care.', ar: 'صحيح — سجل قيمة ووقتاً ورضاعة وأعراضاً لتوجه اتجاهات رعاية مولود بأمان.' },
    ],
  },
  // quiz-NV-L10-033 — Neonatal Sepsis: Early Signs and Nursing Care
  'q-L10-033-01': {
    vignette: { en: 'Timing of infection onset guides likely source and organisms considered.', ar: 'توقيت بدء عدوى يوجه مصدراً وكائنات محتملة تعتبر لدى مولود مريض صغير.' },
    optionRationales: [
      { en: 'That window extends beyond early onset into late-onset sepsis territory.', ar: 'نافذة تلك تمتد بعد بدء مبكراً أرض إنتان متأخر بدء لدى مولود.' },
      { en: 'Correct — early-onset sepsis presents within seventy-two hours of birth usually.', ar: 'صحيح — إنتان مبكر بدء يظهر خلال اثنتين وسبعين ساعة ولادة عادة لدى مولود.' },
      { en: 'That is the whole neonatal period, not early-onset definition specifically.', ar: 'تلك فترة حديثي ولادة كلها لا تعريف بدء مبكر خصيصاً لدى مولود.' },
      { en: 'Too narrow; early-onset infections often declare over first days.', ar: 'ضيق جداً وعدوى مبكرة بدء تعلن غالباً عبر أيام أولى بعد ولادة.' },
    ],
  },
  'q-L10-033-02': {
    vignette: { en: 'Maternal colonisation history informs early-onset sepsis risk assessment today.', ar: 'تاريخ استعمار أم يعلم تقييم خطر إنتان مبكر بدء اليوم لدى مولود.' },
    optionRationales: [
      { en: 'Candida causes late fungal sepsis in preterm line infections mainly.', ar: 'مبيضات تسبب إنتاناً فطرياً متأخراً بعدوى خط خدج أساساً لا بدء مبكر.' },
      { en: 'Varicella is a viral infection, not typical early bacterial sepsis.', ar: 'حماق عدوى فيروسية لا إنتان بكتيري مبكر نموذجي لدى مولود جديد مريض.' },
      { en: 'Correct — group B streptococcus colonises birth canal causing early-onset neonatal sepsis.', ar: 'صحيح — عقدية مجموعة باء تستعمر قناة ولادة مسببة إنتان مولود مبكر بدء.' },
      { en: 'Mumps affects salivary glands in older children, not newborn sepsis.', ar: 'نكاف يؤثر غدداً لعابية لدى أطفال أكبر لا إنتان مولود جديد مبكر.' },
    ],
  },
  'q-L10-033-03': {
    vignette: { en: 'Non-specific changes worry parents of a previously feeding newborn baby.', ar: 'تغيرات غير محددة تقلق والدين طفل مولود كان يرضع سابقاً جيداً اليوم.' },
    optionRationales: [
      { en: 'Good feeding reassures against sepsis, though continued observation remains sensible.', ar: 'رضاعة جيدة تطمئن ضد إنتان رغم بقاء ملاحظة مستمرة معقولة لدى مولود صغير.' },
      { en: 'Weight gain over time argues against acute septic deterioration currently.', ar: 'زيادة وزن عبر وقت تجادل ضد تدهور إنتاني حاد حالياً لدى مولود.' },
      { en: 'Loud cry shows vigour, unlike lethargic septic newborn presentation typically.', ar: 'بكاء عالٍ يظهر نشاطاً بخلاف عرض مولود إنتاني خامل نموذجياً بعد ولادة.' },
      { en: 'Correct — temperature instability with poor feeding are typical early sepsis signs.', ar: 'صحيح — عدم استقرار حرارة برضاعة ضعيفة علامات إنتان مبكرة نموذجية لدى مولود.' },
    ],
  },
  'q-L10-033-04': {
    vignette: { en: 'Suspected sepsis triggers a time-critical antibiotic pathway in neonatal unit.', ar: 'إنتان مشتبه يثير مسار مضاد حرج وقت بوحدة حديثي ولادة اليوم صباحاً.' },
    optionRationales: [
      { en: 'Correct — antibiotics within one hour improve survival in suspected neonatal sepsis.', ar: 'صحيح — مضادات خلال ساعة تحسن بقاء بإنتان مولود مشتبه خطير محتمل عاجلاً.' },
      { en: 'Waiting a day lets sepsis progress to shock and meningitis.', ar: 'انتظار يوم يتيح إنتاناً يتقدم صدمة والتهاب سحايا لدى مولود مريض صغير.' },
      { en: 'Three days delay would be lethal negligence in neonatal sepsis.', ar: 'تأخير ثلاثة أيام إهمال قاتل بإنتان حديثي ولادة خطير لدى طفل مريض.' },
      { en: 'A week without antibiotics abandons a septic newborn to death.', ar: 'أسبوع دون مضادات يتخلى مولوداً إنتانياً موتاً محققاً دون علاج مناسب عاجل.' },
    ],
  },
  'q-L10-033-05': {
    vignette: { en: 'Sepsis screen samples are taken before first antibiotic dose given.', ar: 'عينات فحص إنتان تؤخذ قبل جرعة مضاد أولى معطاة لطفل مولود مريض.' },
    optionRationales: [
      { en: 'A week later cultures cannot guide initial sepsis treatment decisions.', ar: 'بعد أسبوع مزارع لا توجه قرارات علاج إنتان مبدئية لدى مولود مريض.' },
      { en: 'Correct — cultures before antibiotics preserve organism yield without delaying treatment materially.', ar: 'صحيح — مزارع قبل مضادات تحفظ عائد كائن دون تأخير علاج جوهرياً أبداً.' },
      { en: 'Without cultures organism and sensitivities remain unknown for targeted therapy.', ar: 'دون مزارع كائن وحساسيات تبقى مجهولة لعلاج مستهدف لدى مولود إنتاني مريض.' },
      { en: 'Newborn sepsis often presents cold, not febrile, so cultures still needed.', ar: 'إنتان مولود يظهر بارداً غالباً لا محموماً لذا مزارع ما زالت لازمة.' },
    ],
  },
  'q-L10-033-06': {
    vignette: { en: 'Labour history is reviewed for ascending infection risk factors today.', ar: 'تاريخ مخاض يراجع عوامل خطر عدوى صاعدة اليوم لدى أم وطفل مولود.' },
    optionRationales: [
      { en: 'Normal delivery without complications does not itself raise sepsis risk.', ar: 'ولادة طبيعية دون مضاعفات لا ترفع خطر إنتان بحد ذاتها لدى مولود.' },
      { en: 'Short labour limits exposure time to ascending vaginal organisms generally.', ar: 'مخاض قصير يحد وقت تعرض كائنات مهبلية صاعدة عموماً لدى طفل مولود.' },
      { en: 'Correct — prolonged membrane rupture lets organisms ascend and infect the newborn.', ar: 'صحيح — تمزق أغشية مطول يتيح كائنات تصعد وتصيب مولوداً جديداً بعدوى خطيرة.' },
      { en: 'Breastfeeding protects against infection through antibodies and healthy gut colonisation.', ar: 'رضاعة طبيعية تحمي ضد عدوى عبر أجسام مضادة واستعمار أمعاء صحي مفيد.' },
    ],
  },
  'q-L10-033-07': {
    vignette: { en: 'A preterm baby with a central line deteriorates suddenly overnight.', ar: 'طفل خديج بخط مركزي يتدهور فجأة طوال ليل بقسم حديثي ولادة مزدحم.' },
    optionRationales: [
      { en: 'Birth canal organisms dominate early onset, not later line sepsis.', ar: 'كائنات قناة ولادة تهيمن بدء مبكراً لا إنتان خط لاحق لدى خديج.' },
      { en: 'Genetics do not explain line-associated late-onset sepsis in neonatal units.', ar: 'وراثة لا تفسر إنتاناً متأخر بدء مرتبط خط بوحدات حديثي ولادة متخصصة.' },
      { en: 'Feeding intolerance may signal sepsis but is not its source.', ar: 'عدم تحمل رضاعة قد يشير إنتاناً لكنه ليس مصدره لدى طفل خديج.' },
      { en: 'Correct — central lines and skin are portals for late-onset sepsis organisms.', ar: 'صحيح — خطوط مركزية وجلد بوابات كائنات إنتان متأخر بدء لدى خديج مريض.' },
    ],
  },
  'q-L10-033-08': {
    vignette: { en: 'Observations track early deterioration in a septic newborn baby today.', ar: 'ملاحظات تتبع تدهوراً مبكراً لدى طفل مولود إنتاني اليوم بقسم حديثي ولادة.' },
    optionRationales: [
      { en: 'Correct — perfusion, glucose and temperature deteriorate early in neonatal sepsis.', ar: 'صحيح — تروية وغلوكوز وحرارة تتدهور مبكراً بإنتان حديثي ولادة خطير لدى رضيع.' },
      { en: 'Hair growth is irrelevant to sepsis monitoring or escalation decisions.', ar: 'نمو شعر غير ذي صلة بمراقبة إنتان أو قرارات تصعيد سريرية عاجلة.' },
      { en: 'Vision screening is routine later, not acute sepsis deterioration monitoring.', ar: 'فحص رؤية روتيني لاحقاً لا مراقبة تدهور إنتان حاد لدى مولود مريض.' },
      { en: 'Hearing screening does not track perfusion or metabolic sepsis changes.', ar: 'فحص سمع لا يتبع تروية أو تغيرات إنتان أيضية لدى مولود مريض.' },
    ],
  },
  'q-L10-033-09': {
    vignette: { en: 'Infection control audit focuses on the commonest transmission route identified.', ar: 'تدقيق ضبط عدوى يركز طريق انتقال أشيع محدد بوحدة حديثي ولادة اليوم.' },
    optionRationales: [
      { en: 'Crowding increases cross-infection risk between vulnerable preterm babies in units.', ar: 'ازدحام يزيد خطر عدوى متقاطعة بين خدج ضعفاء بوحدات حديثي ولادة مزدحمة.' },
      { en: 'Correct — hand hygiene breaks contact transmission, the key sepsis prevention measure.', ar: 'صحيح — نظافة يد تكسر انتقال تماس إجراء منع إنتان رئيسياً بوحدات حديثي ولادة.' },
      { en: 'Sharing equipment spreads organisms between babies unless cleaned between uses.', ar: 'مشاركة معدات تنشر كائنات بين أطفال ما لم تنظف بين استخدامات متكررة.' },
      { en: 'Delayed cleaning leaves reservoirs of organisms on surfaces and equipment.', ar: 'تنظيف مؤجل يترك خزانات كائنات على أسطح ومعدات بوحدة حديثي ولادة مزدحمة.' },
    ],
  },
  'q-L10-033-10': {
    vignette: { en: 'A cold lethargic baby feeds poorly days after birth today.', ar: 'طفل بارد خامل يرضع ضعيفاً بعد أيام ولادة اليوم بقسم حديثي ولادة.' },
    optionRationales: [
      { en: 'Reassurance misses sepsis presenting cold and lethargic in newborn babies.', ar: 'طمأنة تفوت إنتاناً يظهر بارداً وخاملاً لدى أطفال مواليد جدد مرضى خطيراً.' },
      { en: 'Bathing cools further and delays sepsis screening and antibiotic treatment.', ar: 'استحمام يبرد أكثر ويؤخر فحص إنتان وعلاج مضاد لدى مولود مريض.' },
      { en: 'Correct — screen for sepsis and escalate urgently; delay increases mortality risk.', ar: 'صحيح — افحص إنتاناً وصعّد عاجلاً فتأخير يزيد خطر وفيات لدى مولود مريض.' },
      { en: 'Delayed review lets sepsis progress to shock, meningitis or death.', ar: 'مراجعة مؤجلة تتيح إنتاناً يتقدم صدمة أو التهاب سحايا أو موتاً محققاً.' },
    ],
  },
  'q-L10-033-11': {
    vignette: { en: 'Parents consent discussion covers why spinal fluid sampling is needed.', ar: 'نقاش موافقة والدين يغطي لماذا أخذ عينة سائل فقري لازم لطفل مريض.' },
    optionRationales: [
      { en: 'Lumbar puncture is selective, not routine for every newborn baby.', ar: 'بزل قطني انتقائي لا روتيني لكل طفل مولود جديد سليم بالمستشفى عادة.' },
      { en: 'Sampling diagnoses meningitis; antibiotics provide the actual sepsis treatment itself.', ar: 'أخذ عينة يشخص التهاب سحايا ومضادات توفر علاج إنتان فعلياً نفسه مباشرة.' },
      { en: 'Clinical investigation guides this baby treatment, not research experimentation purposes.', ar: 'تحقيق سريري يوجه علاج طفل هذا لا أغراض تجربة بحثية أبداً إطلاقاً.' },
      { en: 'Correct — fluid around brain is tested to identify meningitis guiding treatment.', ar: 'صحيح — سائل حول دماغ يفحص تحديد التهاب سحايا موجهاً علاجاً مناسباً عاجلاً.' },
    ],
  },
  'q-L10-033-12': {
    vignette: { en: 'Care is organised to protect a septic preterm baby stability.', ar: 'رعاية تنظم لحماية استقرار طفل خديج إنتاني بقسم حديثي ولادة اليوم صباحاً.' },
    optionRationales: [
      { en: 'Correct — clustering procedures with minimal handling reduces physiological stress in sick newborns.', ar: 'صحيح — تجميع إجراءات بتعامل أدنى يقلل إجهاداً فيزيولوجياً لدى مواليد مرضى ضعفاء.' },
      { en: 'Frequent handling destabilises temperature, oxygenation and sleep in septic preterm babies.', ar: 'تعامل متكرر يزعزع حرارة وأكسجة ونوماً لدى خدج إنتانيين مرضى صغار جداً.' },
      { en: 'Loud environments raise stress hormones and cardiorespiratory instability in preterm infants.', ar: 'بيئات صاخبة ترفع هرمونات إجهاد وعدم استقرار قلبي تنفسي لدى رضّع خدج.' },
      { en: 'Cold rooms add cold stress, glucose consumption and apnoea risk.', ar: 'غرف باردة تضيف إجهاد برد واستهلاك غلوكوز وخطر انقطاع نفس لدى خديج.' },
    ],
  },
  // quiz-NV-L10-034 — Formula Feeding and Safe Preparation
  'q-L10-034-01': {
    vignette: { en: 'Powdered formula preparation teaching emphasises water temperature for bacterial safety.', ar: 'تعليم تحضير تركيبة مسحوق يؤكد حرارة ماء لسلامة بكتيرية لدى رضيع صغير.' },
    optionRationales: [
      { en: 'Lukewarm water cannot kill Cronobacter that may contaminate powdered formula.', ar: 'ماء فاتر لا يقتل كرونوباكتر قد يلوث تركيبة مسحوق رضيع صغير خطيراً أبداً.' },
      { en: 'Warm water below threshold leaves bacteria surviving in prepared feed.', ar: 'ماء دافئ تحت عتبة يترك بكتيريا تنجو برضعة محضرة لطفل رضيع صغير.' },
      { en: 'Correct — water at least seventy degrees kills harmful bacteria in powder.', ar: 'صحيح — ماء سبعين درجة على الأقل يقتل بكتيريا ضارة بمسحوق تركيبة رضيع.' },
      { en: 'Boiling water at mixing scalds and may damage nutrients; cool slightly.', ar: 'ماء مغلي عند خلط يحرق وقد يتلف مغذيات برّده قليلاً قبل تحضير.' },
    ],
  },
  'q-L10-034-02': {
    vignette: { en: 'Extra water dilutes feeds given to a young formula-fed baby.', ar: 'ماء إضافي يخفف رضعات معطاة لطفل صغير يرضع تركيبة بالبيت اليوم صباحاً.' },
    optionRationales: [
      { en: 'Dehydration follows over-concentration, opposite dilution error described in this question.', ar: 'جفاف يتبع فرط تركيز عكس خطأ تخفيف موصوف بسؤال هذا لدى رضيع.' },
      { en: 'Sodium falls with dilution, not rises into hypernatraemia from excess water.', ar: 'صوديوم ينخفض بتخفيف لا يرتفع فرط صوديوم من ماء زائد برضعة رضيع.' },
      { en: 'Constipation is not the dangerous dilution effect tested in this question.', ar: 'إمساك ليس أثر تخفيف خطيراً مختبراً بسؤال هذا لدى طفل رضيع صغير.' },
      { en: 'Correct — over-dilution causes water intoxication and hyponatraemia, risking seizures in infants.', ar: 'صحيح — فرط تخفيف يسبب تسمم ماء ونقص صوديوم مخاطراً نوبات لدى رضّع.' },
    ],
  },
  'q-L10-034-03': {
    vignette: { en: 'A prepared bottle sits at room temperature during an outing.', ar: 'زجاجة محضرة تجلس حرارة غرفة أثناء نزهة عائلية مع طفل رضيع صغير.' },
    optionRationales: [
      { en: 'Correct — use prepared formula within two hours; bacteria multiply rapidly afterwards.', ar: 'صحيح — استخدم تركيبة محضرة خلال ساعتين فبكتيريا تتكاثر بسرعة بعدها برضعة رضيع.' },
      { en: 'Room temperature storage for a day invites dangerous bacterial growth.', ar: 'تخزين حرارة غرفة ليوم يدعو نمو بكتيريا خطيراً برضعة طفل رضيع صغير.' },
      { en: 'A week old feed would be heavily contaminated and unsafe completely.', ar: 'رضعة عمر أسبوع ملوثة بشدة وغير آمنة كلياً لطفل رضيع صغير أبداً.' },
      { en: 'Twelve hours at room temperature far exceeds safe formula storage guidance.', ar: 'اثنتا عشرة ساعة حرارة غرفة تتجاوز إرشاد تخزين تركيبة آمن بكثير خطيراً.' },
    ],
  },
  'q-L10-034-04': {
    vignette: { en: 'Feeding practices are reviewed during a home visit with parents.', ar: 'ممارسات رضاعة تراجع أثناء زيارة بيت مع والدين طفل رضيع صغير اليوم.' },
    optionRationales: [
      { en: 'Holding baby supports bonding, pacing and airway safety during feeds.', ar: 'حمل طفل يدعم ارتباطاً وإيقاعاً وسلامة مجرى أثناء رضعات تركيبة رضيع صغير.' },
      { en: 'Correct — propping the bottle risks choking and middle ear infection unsupervised.', ar: 'صحيح — سند زجاجة يخاطر اختناقاً وعدوى أذن وسطى دون إشراف على رضيع.' },
      { en: 'Burping releases swallowed air and reduces discomfort after formula feeds.', ar: 'تجشؤ يطلق هواء مبتلعاً ويقلل انزعاجاً بعد رضعات تركيبة طفل رضيع صغير.' },
      { en: 'Discarding leftovers prevents bacterial growth in unfinished milk feeds safely.', ar: 'رمي بقايا يمنع نمو بكتيريا برضعات حليب غير منتهية بأمان لدى رضيع.' },
    ],
  },
  'q-L10-034-05': {
    vignette: { en: 'Too little water concentrates feeds for a young formula-fed infant.', ar: 'ماء قليل جداً يركز رضعات لرضيع صغير يرضع تركيبة بالبيت اليوم صباحاً.' },
    optionRationales: [
      { en: 'Water intoxication follows over-dilution, opposite concentration error in this question.', ar: 'تسمم ماء يتبع فرط تخفيف عكس خطأ تركيز بسؤال هذا لدى رضيع.' },
      { en: 'Sodium rises with concentration, not falls into hyponatraemia from dilution.', ar: 'صوديوم يرتفع بتركيز لا ينخفض نقص صوديوم من تخفيف رضعة رضيع صغير.' },
      { en: 'Correct — under-diluted formula causes dehydration and renal solute overload in infants.', ar: 'صحيح — تركيبة ناقصة تخفيف تسبب جفافاً وعبء مذاب كلوياً لدى رضّع صغار.' },
      { en: 'Overhydration describes excess water intake, not concentrated formula feeds given.', ar: 'فرط ترطيب يصف مدخول ماء زائداً لا رضعات تركيبة مركزة معطاة لرضيع.' },
    ],
  },
  'q-L10-034-06': {
    vignette: { en: 'Parents ask about switching a young baby to cows milk.', ar: 'والدان يسألان تبديل طفل صغير حليب بقري قبل عمر سنة كاملة تقريباً.' },
    optionRationales: [
      { en: 'Obesity is not the principal early cows milk risk tested.', ar: 'سمنة ليست خطر حليب بقري مبكر رئيسياً مختبراً بسؤال هذا لدى رضيع.' },
      { en: 'Allergy matters for some babies but deficiency risk applies broadly.', ar: 'حساسية تهم أطفالاً بعضاً لكن خطر نقص ينطبق واسعاً لدى رضّع صغار.' },
      { en: 'Cows milk is low in several nutrients, not vitamin excess.', ar: 'حليب بقري منخفض مغذيات عدة لا فرط فيتامين لدى طفل رضيع صغير.' },
      { en: 'Correct — early cows milk risks iron deficiency and electrolyte imbalance from solute load.', ar: 'صحيح — حليب بقري مبكر يخاطر نقص حديد واختلال شوارد من عبء مذاب.' },
    ],
  },
  'q-L10-034-07': {
    vignette: { en: 'Blood-streaked stools suggest cows milk allergy in a formula-fed baby.', ar: 'براز مخطط دماً يشير حساسية حليب بقري لدى طفل يرضع تركيبة اليوم.' },
    optionRationales: [
      { en: 'Correct — extensively hydrolysed formula breaks protein down for cows milk allergy.', ar: 'صحيح — تركيبة محللة واسعاً تكسر بروتيناً لحساسية حليب بقري لدى رضيع صغير.' },
      { en: 'Standard formula contains intact cows milk protein triggering allergic symptoms.', ar: 'تركيبة قياسية تحتوي بروتين حليب بقري سليماً يثير أعراض حساسية لدى رضيع.' },
      { en: 'Soy is not always suitable and needs specialist allergy advice.', ar: 'صويا ليست مناسبة دائماً وتحتاج مشورة حساسية اختصاصي لطفل رضيع صغير مريض.' },
      { en: 'Cows milk itself is the allergen source causing symptoms described.', ar: 'حليب بقري نفسه مصدر مسبب حساسية يسبب أعراضاً موصوفة لدى رضيع صغير.' },
    ],
  },
  'q-L10-034-08': {
    vignette: { en: 'Bottle hygiene teaching follows a gastroenteritis admission for formula-fed baby.', ar: 'تعليم نظافة زجاجة يتبع دخول التهاب معدة لطفل يرضع تركيبة بالمستشفى اليوم.' },
    optionRationales: [
      { en: 'Rinsing alone leaves milk residue where bacteria multiply between feeds.', ar: 'شطف وحده يترك بقايا حليب حيث بكتيريا تتكاثر بين رضعات رضيع صغير.' },
      { en: 'Correct — sterilise or clean bottles thoroughly because milk residue fosters bacteria.', ar: 'صحيح — عقم أو نظف زجاجات شاملاً لأن بقايا حليب تعزز بكتيريا خطيرة.' },
      { en: 'Wiping with cloth spreads contamination rather than removing milk residue.', ar: 'مسح بقطعة قماش ينشر تلوثاً بدل إزالة بقايا حليب من زجاجة رضيع.' },
      { en: 'No cleaning guarantees bacterial growth and repeated gastroenteritis in infants.', ar: 'غياب تنظيف يضمن نمو بكتيريا والتهاب معدة متكرراً لدى رضّع صغار ضعفاء.' },
    ],
  },
  'q-L10-034-09': {
    vignette: { en: 'Half a bottle remains after a sleepy baby finishes feeding.', ar: 'نصف زجاجة يبقى بعد انتهاء طفل نعسان رضاعة تركيبة بالبيت اليوم مساءً.' },
    optionRationales: [
      { en: 'Cost never justifies risking bacterial gastroenteritis in a young infant.', ar: 'كلفة لا تبرر أبداً مخاطرة التهاب معدة بكتيري لدى رضيع صغير ضعيف.' },
      { en: 'Colour change is not the safety reason for discarding leftovers.', ar: 'تغير لون ليس سبب سلامة رمي بقايا رضعة طفل رضيع صغير أبداً.' },
      { en: 'Correct — bacteria multiply in leftover milk, especially after baby saliva contact.', ar: 'صحيح — بكتيريا تتكاثر بحليب متبقٍ خاصة بعد تماس لعاب طفل رضيع صغير.' },
      { en: 'Cold milk can be warmed safely when fresh; contamination drives discard.', ar: 'حليب بارد يمكن تدفئته بأمان عندما طازج وتلوث يقود رمي بقايا رضعة.' },
    ],
  },
  'q-L10-034-10': {
    vignette: { en: 'Extra scoops are added hoping a baby grows faster quickly.', ar: 'مغارف إضافية تضاف آملة طفلاً ينمو أسرع بسرعة برضعات تركيبة مركزة بالبيت.' },
    optionRationales: [
      { en: 'Agreeing endorses over-concentration risking dehydration and renal overload in infant.', ar: 'موافقة تؤيد فرط تركيز يخاطر جفافاً وعبئاً كلوياً لدى رضيع صغير ضعيف.' },
      { en: 'Ignoring wrong technique leaves dangerous feed concentration continuing at home.', ar: 'تجاهل تقنية خاطئة يترك تركيز رضعة خطيراً مستمراً بالبيت لدى طفل رضيع.' },
      { en: 'Water only starves the baby and risks hyponatraemia if excessive.', ar: 'ماء فقط يجوع طفلاً ويخاطر نقص صوديوم إذا مفرطاً لدى رضيع صغير.' },
      { en: 'Correct — explain over-concentration risks and correct scoop technique with parents together.', ar: 'صحيح — اشرح مخاطر فرط تركيز وصحح تقنية مغرفة مع والدين معاً بلطف.' },
    ],
  },
  'q-L10-034-11': {
    vignette: { en: 'Diarrhoea with dehydration develops in a young formula-fed baby today.', ar: 'إسهال بجفاف يتطور لدى طفل صغير يرضع تركيبة اليوم بالبيت مساءً فجأة.' },
    optionRationales: [
      { en: 'Correct — assess hydration and review preparation and hygiene for contamination causes.', ar: 'صحيح — قيّم ترطيباً وراجع تحضيراً ونظافة أسباب تلوث لدى رضيع مريض جاف.' },
      { en: 'Increasing concentration worsens dehydration and renal solute load dangerously further.', ar: 'زيادة تركيز تفاقم جفافاً وعبء مذاب كلوياً خطيراً أكثر لدى رضيع مريض.' },
      { en: 'Stopping all fluids deepens dehydration and risks hypovolaemic shock rapidly.', ar: 'إيقاف كل سوائل يعمق جفافاً ويخاطر صدمة نقص حجم بسرعة لدى رضيع.' },
      { en: 'Ignoring dehydration in infants risks rapid deterioration and hospital admission.', ar: 'تجاهل جفاف لدى رضّع يخاطر تدهوراً سريعاً ودخول مستشفى عاجلاً لعلاج سوائل.' },
    ],
  },
  'q-L10-034-12': {
    vignette: { en: 'Feeding choice discussion respects family circumstances and informed parental decision.', ar: 'نقاش اختيار رضاعة يحترم ظروف عائلة وقرار والدين مستنيراً بشأن طفل رضيع.' },
    optionRationales: [
      { en: 'Pressure undermines autonomy and trust, whatever feeding method parents choose.', ar: 'ضغط يقوض استقلالية وثقة مهما طريقة رضاعة يختارها والدان لطفل رضيع صغير.' },
      { en: 'Correct — provide unbiased information and support the parents feeding decision respectfully.', ar: 'صحيح — قدم معلومات غير منحازة وادعم قرار رضاعة والدين باحترام كامل دائماً.' },
      { en: 'Refusing help abandons formula-feeding families who need safe preparation teaching.', ar: 'رفض مساعدة يتخلى عائلات تركيبة تحتاج تعليم تحضير آمن لطفل رضيع صغير.' },
      { en: 'Judgement shames parents and discourages seeking help when problems arise.', ar: 'حكم يخزي والدين ويثبط طلب مساعدة عندما مشكلات تنشأ برضاعة رضيع.' },
    ],
  },
  // quiz-NV-L10-035 — Newborn Screening Tests and Immunisations at Birth
  'q-L10-035-01': {
    vignette: { en: 'Heel-prick screening is booked once feeding is established well.', ar: 'فحص وخز كعب يحجز بعد استقرار رضاعة جيداً لدى مولود جديد سليم.' },
    optionRationales: [
      { en: 'Too early; feeding and metabolism have not established screening reliability.', ar: 'مبكر جداً ورضاعة وأيض لم يستقرا موثوقية فحص مولود جديد بعد ولادة.' },
      { en: 'Waiting months misses treatment windows for hypothyroidism and metabolic disease.', ar: 'انتظار أشهر يفوت نوافذ علاج قصور درقية ومرض أيضي لدى رضيع صغير.' },
      { en: 'A year delay allows preventable brain injury from untreated conditions.', ar: 'تأخير سنة يتيح إصابة دماغ قابلة منع من حالات غير معالجة خطيرة.' },
      { en: 'Correct — blood spot screening at five to eight days once feeding established.', ar: 'صحيح — فحص بقعة دم خمسة ثمانية أيام بعد استقرار رضاعة مولود جديد.' },
    ],
  },
  'q-L10-035-02': {
    vignette: { en: 'Parents consent discussion covers a routine injection after birth today.', ar: 'نقاش موافقة والدين يغطي حقنة روتينية بعد ولادة اليوم بقسم أمومة مزدحم.' },
    optionRationales: [
      { en: 'Correct — vitamin K prevents haemorrhagic disease from newborn vitamin K deficiency.', ar: 'صحيح — فيتامين كاف يمنع مرضاً نزفياً من نقص فيتامين كاف مولود جديد.' },
      { en: 'Jaundice is bilirubin related and managed by feeding or phototherapy.', ar: 'يرقان متعلق بيليروبين ويدبر رضاعة أو علاجاً ضوئياً لدى مولود مصفر صغير.' },
      { en: 'Sepsis needs antibiotics and supportive care, not vitamin K prevention.', ar: 'إنتان يحتاج مضادات ورعاية داعمة لا منع فيتامين كاف لدى مولود مريض.' },
      { en: 'Hypoglycaemia is prevented by feeding and warmth, not vitamin K.', ar: 'نقص سكر يمنع رضاعة ودفئاً لا فيتامين كاف لدى مولود معرض خطر.' },
    ],
  },
  'q-L10-035-03': {
    vignette: { en: 'Hearing checks are arranged before a newborn leaves hospital ward.', ar: 'فحوص سمع ترتب قبل مغادرة مولود جناح مستشفى مع والدين اليوم صباحاً.' },
    optionRationales: [
      { en: 'Waiting a year delays language development support for deaf babies.', ar: 'انتظار سنة يؤخر دعم تطور لغة لأطفال صم رضّع صغار بشكل مهم.' },
      { en: 'Correct — hearing screening before discharge enables early detection and language support.', ar: 'صحيح — فحص سمع قبل خروج يمكن كشفاً مبكراً ودعم لغة رضيع أصم.' },
      { en: 'School age is far too late for optimal speech intervention.', ar: 'عمر مدرسة متأخر جداً تدخل كلام أمثل لدى طفل أصم صغير.' },
      { en: 'Universal screening finds babies whose parents suspect nothing wrong yet.', ar: 'فحص شامل يجد أطفالاً والداهم لا يشتبهان شيئاً خطأ بعد بولادة مبكرة.' },
    ],
  },
  'q-L10-035-04': {
    vignette: { en: 'Saturation screening checks for critical congenital heart disease silently present.', ar: 'فحص تشبع يفحص مرض قلب خلقياً حرجاً حاضراً بصمت لدى مولود جديد.' },
    optionRationales: [
      { en: 'Too early; transitional circulation causes false positives in first hours.', ar: 'مبكر جداً ودورة انتقالية تسبب إيجابيات كاذبة بساعات أولى بعد ولادة مولود.' },
      { en: 'Waiting a week risks duct-dependent collapse before screening detects disease.', ar: 'انتظار أسبوع يخاطر انهياراً معتمد قناة قبل فحص يكشف مرضاً قلبياً خلقياً.' },
      { en: 'Correct — pulse oximetry after twenty-four hours reliably detects critical heart defects.', ar: 'صحيح — قياس تأكسج نبض بعد أربع وعشرين ساعة يكشف عيوب قلب حرجة بموثوقية.' },
      { en: 'A month delay misses the window before ductus closure collapse.', ar: 'تأخير شهر يفوت نافذة قبل انهيار انغلاق قناة لدى مولود قلب خلقي.' },
    ],
  },
  'q-L10-035-05': {
    vignette: { en: 'Blood spot conditions list is explained to new parents today.', ar: 'قائمة حالات بقعة دم تشرح لوالدين جدد اليوم بقسم أمومة مستشفى مزدحم.' },
    optionRationales: [
      { en: 'Asthma is diagnosed clinically later, not by newborn blood spot.', ar: 'ربو يشخص سريرياً لاحقاً لا ببقعة دم مولود جديد بعد ولادة مباشرة.' },
      { en: 'Gout is adult crystal arthritis, absent from newborn screening panels.', ar: 'نقرس التهاب مفصل بلوري بالغين غائب لوحات فحص مولود جديد روتينية أصلاً.' },
      { en: 'Eczema is visible skin inflammation, not a blood spot condition.', ar: 'إكزيما التهاب جلد مرئي لا حالة بقعة دم مولود جديد مختبرية أبداً.' },
      { en: 'Correct — congenital hypothyroidism detection allows thyroxine preventing brain injury early.', ar: 'صحيح — كشف قصور درقية خلقي يتيح ثيروكسين يمنع إصابة دماغ مبكراً فعالاً.' },
    ],
  },
  'q-L10-035-06': {
    vignette: { en: 'Vaccine policy varies with disease prevalence in each country setting.', ar: 'سياسة لقاح تختلف انتشار مرض بكل بيئة بلد حول عالم اليوم حالياً.' },
    optionRationales: [
      { en: 'Correct — BCG is given where tuberculosis is common, preventing severe forms.', ar: 'صحيح — لقاح سل يعطى حيث سل شائع مانعاً أشكالاً شديدة لدى رضّع.' },
      { en: 'Diabetes prevalence does not determine BCG vaccination policy for newborns.', ar: 'انتشار سكري لا يحدد سياسة لقاح سل لمواليد جدد ببرامج تحصين وطنية.' },
      { en: 'Asthma rates are unrelated to BCG indication or tuberculosis protection.', ar: 'معدلات ربو غير متعلقة بداعٍ لقاح سل أو حماية سل لدى رضيع.' },
      { en: 'Anaemia prevalence does not drive BCG use in newborn programmes.', ar: 'انتشار فقر دم لا يقود استخدام لقاح سل ببرامج مولود جديد وطنية.' },
    ],
  },
  'q-L10-035-07': {
    vignette: { en: 'Parents are warned what to expect after newborn vaccination today.', ar: 'والدان يحذران ما يتوقعان بعد تطعيم مولود اليوم بقسم أمومة مستشفى مزدحم.' },
    optionRationales: [
      { en: 'Seizures are rare adverse events, never an expected routine reaction.', ar: 'نوبات أحداث ضارة نادرة لا رد فعل روتيني متوقع أبداً بعد لقاح.' },
      { en: 'Correct — redness with mild fever are common minor vaccine reactions afterwards.', ar: 'صحيح — احمرار بحمى خفيفة ردود لقاح بسيطة شائعة بعدها لدى رضيع صغير.' },
      { en: 'Anaphylaxis is rare and treatable, not expected after every vaccination.', ar: 'تأق نادر وقابل علاج لا متوقع بعد كل تطعيم رضيع صغير أبداً.' },
      { en: 'Many babies show some local reaction; none ever is inaccurate.', ar: 'أطفال كثيرون يظهرون رداً موضعياً ما ولا شيء أبداً غير دقيق.' },
    ],
  },
  'q-L10-035-08': {
    vignette: { en: 'Vaccine documentation is completed immediately after newborn immunisation given today.', ar: 'توثيق لقاح يكمل فوراً بعد تحصين مولود معطى اليوم بقسم أمومة مزدحم.' },
    optionRationales: [
      { en: 'Billing never justifies batch recording in clinical vaccine safety practice.', ar: 'فوترة لا تبرر أبداً تسجيل دفعة بممارسة سلامة لقاح سريرية لدى رضيع.' },
      { en: 'Research is secondary; safety traceability drives batch number documentation requirements.', ar: 'بحث ثانوي وتتبع سلامة يقود متطلبات توثيق رقم دفعة لقاح رضيع صغير.' },
      { en: 'Correct — batch numbers ensure traceability and safety if recalls become necessary.', ar: 'صحيح — أرقام دفعات تضمن تتبعاً وسلامة إذا استدعاءات تصبح لازمة لاحقاً بسرعة.' },
      { en: 'Statistics alone would not require individual batch recording per baby.', ar: 'إحصاءات وحدها لا تتطلب تسجيل دفعة فردياً لكل طفل رضيع مطعم صغير.' },
    ],
  },
  'q-L10-035-09': {
    vignette: { en: 'Examination findings are triaged for urgent specialist referral pathways today.', ar: 'موجودات فحص تفرز مسارات إحالة اختصاصي عاجلة اليوم لدى مولود جديد مريض.' },
    optionRationales: [
      { en: 'Milia resolve spontaneously and need no specialist referral or treatment.', ar: 'دخنيات تزول عفوياً ولا تحتاج إحالة اختصاصي أو علاجاً لدى مولود سليم.' },
      { en: 'Acrocyanosis is normal transition while peripheral circulation matures after birth.', ar: 'زرقة أطراف انتقال طبيعي بينما دورة محيطية تنضج بعد ولادة مولود سليم.' },
      { en: 'Erythema toxicum is harmless and self-limiting in well newborn babies.', ar: 'حمامى سمية غير ضارة ومحدودة ذاتياً لدى أطفال مواليد أصحاء بعد ولادة.' },
      { en: 'Correct — absent red reflex needs prompt ophthalmology referral for cataract exclusion.', ar: 'صحيح — غياب انعكاس أحمر يحتاج إحالة عيون سريعة لاستبعاد ساد خلقي خطير.' },
    ],
  },
  'q-L10-035-10': {
    vignette: { en: 'Parents decline heel-prick screening after reading information leaflet together today.', ar: 'والدان يرفضان فحص وخز كعب بعد قراءة نشرة معلومات معاً اليوم صباحاً.' },
    optionRationales: [
      { en: 'Correct — explore concerns, give information and document the informed decision carefully.', ar: 'صحيح — استكشف مخاوف وقدم معلومات ووثق قراراً مستنيراً بعناية لدى والدين رافضين.' },
      { en: 'Forcing screening violates consent and destroys trust with new parents.', ar: 'فرض فحص ينتهك موافقة ويدمر ثقة بوالدين جدد بعد ولادة طفل صغير.' },
      { en: 'Ignoring refusal misses chance to address fears or misconceptions respectfully.', ar: 'تجاهل رفض يفوت فرصة معالجة مخاوف أو مفاهيم خاطئة باحترام لدى والدين.' },
      { en: 'Discharge without discussion abandons informed choice and safety-netting for baby.', ar: 'خروج دون نقاش يتخلى اختياراً مستنيراً وشبكة سلامة لطفل مولود جديد صغير.' },
    ],
  },
  'q-L10-035-11': {
    vignette: { en: 'Screening laboratory phones a positive hypothyroidism result for newborn baby.', ar: 'مختبر فحص يتصل نتيجة قصور درقية إيجابية لطفل مولود جديد اليوم صباحاً.' },
    optionRationales: [
      { en: 'Waiting a year allows irreversible brain injury from untreated hypothyroidism.', ar: 'انتظار سنة يتيح إصابة دماغ لا عكوسة من قصور درقية غير معالج.' },
      { en: 'Correct — ensure urgent specialist review and treatment start without delay today.', ar: 'صحيح — اضمن مراجعة اختصاصي عاجلة وبدء علاج دون تأخير اليوم لطفل رضيع.' },
      { en: 'School repeat is far too late to protect brain development.', ar: 'إعادة مدرسة متأخرة جداً حماية تطور دماغ رضيع قصور درقية خلقي خطير.' },
      { en: 'Ignoring positive screening abandons preventable intellectual disability to develop unchecked.', ar: 'تجاهل فحص إيجابي يتخلى إعاقة ذهنية قابلة منع تتطور دون ضبط علاجي.' },
    ],
  },
  'q-L10-035-12': {
    vignette: { en: 'Comfort measures are planned before heel-prick blood sampling begins today.', ar: 'إجراءات راحة تخطط قبل بدء أخذ عينة دم وخز كعب اليوم صباحاً.' },
    optionRationales: [
      { en: 'No comfort maximises pain, crying and parental distress during sampling.', ar: 'غياب راحة يعظم ألماً وبكاء وضيق والدين أثناء أخذ عينة رضيع.' },
      { en: 'Cold hands startle and cool the baby, worsening procedural distress.', ar: 'أيدٍ باردة تفزع وتبرد طفلاً مفاقمة ضيق إجراء وخز كعب رضيع صغير.' },
      { en: 'Correct — feeding or skin-to-skin during procedure provides effective non-drug pain relief.', ar: 'صحيح — رضاعة أو جلد لجلد أثناء إجراء يوفر تسكين ألم غير دوائي فعالاً.' },
      { en: 'Loud noise adds stress and startle without any analgesic benefit.', ar: 'ضوضاء عالية تضيف إجهاداً وفزعاً دون أي فائدة مسكنة لطفل رضيع صغير.' },
    ],
  },
};
