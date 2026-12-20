/**
 * Phase 23 question depth — quiz-NV-L14-040 (Blood Transfusion).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts belong to the local protocol and the prescriber. Draft study
 * material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BLOOD_TRANSFUSION_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  'q-L14-040-01': {
    vignette: { en: 'A stable ward patient has a low haemoglobin result but no breathlessness, chest pain or active bleeding.', ar: 'مريض جناح مستقر لديه نتيجة هيموغلوبين منخفضة لكن بلا ضيق نفس أو ألم صدر أو نزيف نشط.' },
    optionRationales: [
      { en: 'Urgency comes from symptoms, bleeding and physiology, not a single number in a stable patient.', ar: 'العجلة تأتي من أعراض ونزيف وفسيولوجيا، لا رقم واحد في مريض مستقر.' },
      { en: 'Correct — restrictive thresholds are safe: a stable asymptomatic patient is not transfused on the number alone, avoiding transfusion risks.', ar: 'صحيح — عتبات مقيدة آمنة: مريض مستقر بلا أعراض لا يُنقل له بناء على الرقم وحده، تجنباً لمخاطر النقل.' },
      { en: 'Platelets treat low platelets or platelet dysfunction with bleeding, not a low haemoglobin.', ar: 'الصفائح تعالج صفائح منخفضة أو خلل صفائح مع نزيف، لا هيموغلوبين منخفضاً.' },
      { en: 'Plasma replaces clotting factors; it does not carry oxygen or treat anaemia.', ar: 'البلازما تعوض عوامل تجلط؛ لا تحمل أكسجين ولا تعالج فقر دم.' },
    ],
  },
  'q-L14-040-02': {
    vignette: { en: 'A bleeding patient has abnormal clotting tests, and the team requests the component that replaces clotting factors.', ar: 'مريض نازف لديه فحوص تجلط شاذة، ويطلب الفريق المكون الذي يعوض عوامل التجلط.' },
    optionRationales: [
      { en: 'Anaemia needs red cells when transfusion is indicated; plasma contains almost no red cells.', ar: 'فقر الدم يحتاج كريات حمراء عند استطباب النقل؛ البلازما تحتوي كريات حمراء شبه معدومة.' },
      { en: 'Correct — plasma replaces multiple clotting factors and is given mainly for coagulopathy with bleeding.', ar: 'صحيح — البلازما تعوض عوامل تجلط متعددة وتعطى أساساً لاعتلال تجلط مع نزيف.' },
      { en: 'Low platelets need platelet concentrate; plasma does not meaningfully raise the platelet count.', ar: 'صفائح منخفضة تحتاج مركز صفائح؛ البلازما لا ترفع عدد الصفائح بمعنى.' },
      { en: 'Isolated low fibrinogen is treated with cryoprecipitate or fibrinogen concentrate, not plasma as first choice.', ar: 'فيبرينوجين منخفض معزول يعالج براسب قري أو مركز فيبرينوجين، لا بلازما كخيار أول.' },
    ],
  },
  'q-L14-040-03': {
    vignette: { en: 'A unit of blood arrives at the bedside, and two nurses prepare to start it for the patient in the bed.', ar: 'تصل وحدة دم لجانب السرير، وتستعد ممرضتان لبدئها للمريض في السرير.' },
    optionRationales: [
      { en: 'One person reading alone misses their own errors; independent checking exists precisely because single checks fail.', ar: 'شخص واحد يقرأ وحده يفوت أخطاءه؛ فحص مستقل موجود بالضبط لأن فحوصاً فردية تفشل.' },
      { en: 'Correct — two staff independently check patient identity and unit details against the wristband and compatibility label, and both sign.', ar: 'صحيح — موظفان يفحصان مستقلين هوية المريض وتفاصيل الوحدة مقابل سوار المعصم وملصق التوافق، وكلاهما يوقع.' },
      { en: 'Checking after starting is too late: a wrong unit can cause a fatal reaction within minutes.', ar: 'فحص بعد البدء متأخر جداً: وحدة خاطئة قد تسبب تفاعلاً قاتلاً خلال دقائق.' },
      { en: 'Expiry matters, but identity and compatibility are the checks that prevent a lethal wrong-unit transfusion.', ar: 'الانتهاء يهم، لكن الهوية والتوافق هما الفحصان اللذان يمنعان نقل وحدة خاطئة قاتلاً.' },
    ],
  },
  'q-L14-040-04': {
    vignette: { en: 'A transfusion has just started slowly, and the nurse plans where to be during the opening minutes.', ar: 'بدأ نقل للتو ببطء، وتخطط الممرضة أين تكون خلال الدقائق الافتتاحية.' },
    optionRationales: [
      { en: 'Leaving the patient alone risks missing the earliest signs of a serious reaction.', ar: 'ترك المريض وحده يخاطر بفوات أبكر علامات تفاعل خطير.' },
      { en: 'Correct — stay with the patient and observe closely at the start, when most acute reactions declare themselves.', ar: 'صحيح — ابق مع المريض ولاحظ عن قرب في البداية، عندما تعلن معظم التفاعلات الحادة نفسها.' },
      { en: 'Running fast floods the patient with incompatible blood before a reaction can be recognised and stopped.', ar: 'تشغيل سريع يغمر المريض بدم غير متوافق قبل التعرف على تفاعل وإيقافه.' },
      { en: 'Adding drugs to the bag can haemolyse blood or precipitate; medicines use a separate line.', ar: 'إضافة أدوية للكيس قد تحلل الدم أو ترسب؛ الأدوية تستخدم خطاً منفصلاً.' },
    ],
  },
  'q-L14-040-05': {
    vignette: { en: 'Ten minutes into a transfusion the patient shivers violently and the temperature has risen.', ar: 'بعد عشر دقائق من نقل يرتجف المريض بعنف وارتفعت الحرارة.' },
    optionRationales: [
      { en: 'Slowing and continuing keeps infusing the possible cause of a haemolytic reaction.', ar: 'إبطاء واستمرار يبقي تسريب السبب المحتمل لتفاعل انحلالي.' },
      { en: 'Correct — stop the transfusion, keep the vein open with saline through new tubing, reassess and escalate; never restart that unit.', ar: 'صحيح — أوقف النقل وأبق الوريد مفتوحاً بمحلول ملحي عبر أنبوب جديد وأعد التقييم وصعّد؛ لا تعد بدء تلك الوحدة أبداً.' },
      { en: 'Paracetamol masks fever while a potentially fatal reaction continues untreated.', ar: 'الباراسيتامول يخفي حمى بينما يستمر تفاعل قاتل محتمل بلا علاج.' },
      { en: 'Increasing the rate delivers more incompatible blood faster — the most dangerous response.', ar: 'زيادة المعدل توصل دماً غير متوافق أكثر بسرعة — أخطر استجابة.' },
    ],
  },
  'q-L14-040-06': {
    vignette: { en: 'A patient collapses with flank pain and dark urine shortly after a transfusion starts, and the unit label is rechecked.', ar: 'ينهار مريض بألم خاصرة وبول داكن بعد بدء نقل بقليل، ويعاد فحص ملصق الوحدة.' },
    optionRationales: [
      { en: 'Febrile non-haemolytic reactions cause fever and rigors but are not usually the lethal clerical-error reaction.', ar: 'تفاعلات حمى غير انحلالية تسبب حمى ورعشة لكنها ليست عادة تفاعل خطأ كتابي قاتلاً.' },
      { en: 'Correct — acute haemolytic reaction from a wrong unit destroys red cells, causing shock, kidney failure and death; clerical error is the usual cause.', ar: 'صحيح — تفاعل انحلالي حاد من وحدة خاطئة يدمر كريات حمراء مسبباً صدمة وفشل كلية وموتاً؛ خطأ كتابي هو السبب المعتاد.' },
      { en: 'Mild urticaria is an allergic skin reaction, uncomfortable but rarely life-threatening.', ar: 'شرى خفيف تفاعل جلدي تحسسي، مزعج لكن نادراً مهدد للحياة.' },
      { en: 'A delayed rash days later does not match the immediate collapse of acute haemolysis.', ar: 'طفح متأخر بعد أيام لا يناسب انهيار انحلال حاد الفوري.' },
    ],
  },
  'q-L14-040-07': {
    vignette: { en: 'Hours after transfusion a patient becomes suddenly breathless and hypoxic, with white-out changes on both lungs.', ar: 'بعد ساعات من نقل يصبح مريض ضيق النفس فجأة وناقص الأكسجين، مع تغيرات بيضاء على الرئتين.' },
    optionRationales: [
      { en: 'Correct — transfusion-related acute lung injury is non-cardiac pulmonary oedema: sudden breathlessness, hypoxia and bilateral infiltrates needing oxygen and escalation.', ar: 'صحيح — إصابة رئة حادة مرتبطة بالنقل وذمة رئوية غير قلبية: ضيق نفس مفاجئ ونقص أكسجين وارتشاحات ثنائية تحتاج أكسجين وتصعيداً.' },
      { en: 'A mild rash is an allergic reaction, not lung injury with hypoxia.', ar: 'طفح خفيف تفاعل تحسسي، لا إصابة رئة مع نقص أكسجين.' },
      { en: 'Bradycardia alone does not describe this pulmonary emergency picture.', ar: 'بطء قلب وحده لا يصف صورة طوارئ رئوية هذه.' },
      { en: 'Constipation has no connection with post-transfusion breathlessness.', ar: 'الإمساك لا صلة له بضيق نفس بعد نقل.' },
    ],
  },
  'q-L14-040-08': {
    vignette: { en: 'A nurse prepares equipment and medicines around a transfusion in progress.', ar: 'تجهز ممرضة معدات وأدوية حول نقل جارٍ.' },
    optionRationales: [
      { en: 'A filtered administration set is required practice to trap clots and debris.', ar: 'طقم إعطاء مرشح ممارسة مطلوبة لحبس جلطات وحطام.' },
      { en: 'Correct — adding medication to the blood bag is unsafe: drugs can haemolyse cells or precipitate, so a separate line is used.', ar: 'صحيح — إضافة دواء لكيس الدم غير آمنة: أدوية قد تحلل خلايا أو ترسب، فيستخدم خط منفصل.' },
      { en: 'Checking observations at set intervals is essential safety monitoring during transfusion.', ar: 'فحص ملاحظات بفواصل محددة مراقبة سلامة أساسية أثناء النقل.' },
      { en: 'Warming blood with an approved warmer protects against hypothermia in massive transfusion.', ar: 'تدفئة دم بمدفئ معتمد تحمي من انخفاض حرارة في نقل ضخم.' },
    ],
  },
  'q-L14-040-09': {
    vignette: { en: 'Four patients need blood, and the nurse decides whose transfusion must run slowly with the closest watching.', ar: 'أربعة مرضى يحتاجون دماً، وتقرر الممرضة نقل من يجب أن يجري ببطء مع مراقبة أقرب.' },
    optionRationales: [
      { en: 'A young actively bleeding trauma patient needs rapid resuscitation, not a slow cautious transfusion.', ar: 'مريض إصابة شاب نازف نشطاً يحتاج إنعاشاً سريعاً، لا نقلاً بطيئاً حذراً.' },
      { en: 'Correct — heart failure means reduced cardiac reserve: even small volumes can precipitate pulmonary oedema, so transfuse slowly and observe closely.', ar: 'صحيح — فشل قلب يعني احتياطي قلب منخفضاً: حتى أحجام صغيرة قد تعجل وذمة رئوية، فانقل ببطء ولاحظ عن قرب.' },
      { en: 'A fracture alone does not reduce cardiac reserve or demand special transfusion speed.', ar: 'كسر وحده لا يقلل احتياطي قلب ولا يطالب بسرعة نقل خاصة.' },
      { en: 'A mild headache does not indicate circulatory overload risk during transfusion.', ar: 'صداع خفيف لا يدل على خطر حمل دورة زائد أثناء نقل.' },
    ],
  },
  'q-L14-040-10': {
    vignette: { en: 'During massive transfusion for bleeding, repeated blood tests include ionised calcium alongside clotting.', ar: 'أثناء نقل ضخم لنزيف، تحاليل دم متكررة تشمل كالسيوم متأيناً بجانب التجلط.' },
    optionRationales: [
      { en: 'Correct — citrate anticoagulant in stored blood binds calcium, causing hypocalcaemia that impairs clotting and heart contraction.', ar: 'صحيح — مضاد تجلط سترات في دم مخزن يربط كالسيوم مسبباً نقص كالسيوم يضعف تجلطاً وانقباض قلب.' },
      { en: 'Stored blood does not contain excess calcium; the problem is calcium being bound and falling.', ar: 'دم مخزن لا يحتوي كالسيوم زائداً؛ المشكلة كالسيوم يُربط ويهبط.' },
      { en: 'Calcium falls during massive transfusion, which is exactly why it is monitored and replaced.', ar: 'الكالسيوم يهبط أثناء نقل ضخم، وهذا بالضبط سبب مراقبته وتعويضه.' },
      { en: 'Blood group is determined by red cell antigens, not by calcium level.', ar: 'فصيلة الدم تحددها مستضدات كريات حمراء، لا مستوى كالسيوم.' },
    ],
  },
  'q-L14-040-11': {
    vignette: { en: 'After a transfusion finishes uneventfully, the nurse completes the record before the next task.', ar: 'بعد انتهاء نقل بلا حدث، تكمل الممرضة السجل قبل المهمة التالية.' },
    optionRationales: [
      { en: 'A bare note that it was given destroys traceability if a delayed reaction appears later.', ar: 'ملاحظة مجردة أنه أعطي تدمر التتبع إن ظهر تفاعل متأخر لاحقاً.' },
      { en: 'Correct — consent, indication, unit numbers, start and finish times, observations and outcome make the transfusion traceable and auditable.', ar: 'صحيح — موافقة واستطباب وأرقام وحدات وأوقات بدء وانتهاء وملاحظات ونتيجة تجعل النقل قابلاً للتتبع والتدقيق.' },
      { en: 'Patient preference matters for consent, but alone it is not a transfusion record.', ar: 'تفضيل المريض يهم للموافقة، لكن وحده ليس سجل نقل.' },
      { en: 'Stock levels are pharmacy and blood bank business, not the patient transfusion documentation.', ar: 'مستويات مخزون شأن صيدلية وبنك دم، لا توثيق نقل المريض.' },
    ],
  },
  'q-L14-040-12': {
    vignette: { en: 'Mid-transfusion a surgical patient becomes hypotensive and breathless, though the temperature is normal.', ar: 'في منتصف نقل يصبح مريض جراحي هابط الضغط وضيق النفس، رغم حرارة طبيعية.' },
    optionRationales: [
      { en: 'Assuming anxiety dismisses possible haemolysis, sepsis or lung injury until it is too late.', ar: 'افتراض قلق يتجاهل انحلالاً أو إنتاناً أو إصابة رئة محتملة حتى يفوت الأوان.' },
      { en: 'Correct — stop the transfusion, resuscitate and escalate: hypotension with breathlessness may be haemolysis, bacterial sepsis or lung injury.', ar: 'صحيح — أوقف النقل وأنعش وصعّد: هبوط ضغط مع ضيق نفس قد يكون انحلالاً أو إنتاناً بكتيرياً أو إصابة رئة.' },
      { en: 'Increasing the rate infuses more of the suspected cause into a deteriorating patient.', ar: 'زيادة المعدل تسرب المزيد من السبب المشتبه في مريض متدهور.' },
      { en: 'An antihistamine treats mild allergy only and continuing the unit risks a fatal reaction.', ar: 'مضاد هيستامين يعالج حساسية خفيفة فقط واستمرار الوحدة يخاطر بتفاعل قاتل.' },
    ],
  },
};
