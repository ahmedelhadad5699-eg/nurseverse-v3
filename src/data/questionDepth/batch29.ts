/**
 * Phase 29 question depth, batch 29 — quiz-NV-L08-021 (Oxygen Therapy),
 * quiz-NV-L08-025 (Seizures and Epilepsy), quiz-NV-L08-026 (Status
 * Epilepticus), quiz-NV-L08-027 (Meningitis), quiz-NV-L08-029 (Raised
 * Intracranial Pressure) and quiz-NV-L08-042 (Endocrine Emergencies).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH29_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L08-021 — Oxygen Therapy: Delivery Devices and Safe Administration
  'q-L08-021-01': {
    vignette: { en: 'A patient with COPD needs a tightly controlled oxygen concentration and the nurse chooses a device.', ar: 'مريض بانسداد رئوي مزمن يحتاج تركيز أكسجين مضبوطاً بدقة والممرضة تختار جهازاً.' },
    optionRationales: [
      { en: 'A simple mask varies with breathing pattern and flow, so its delivered concentration is not precise.', ar: 'القناع البسيط يتغير مع نمط التنفس والتدفق، لذا تركيزه المُسلّم غير دقيق.' },
      { en: 'Correct — a Venturi mask entrains air in a fixed ratio, delivering a precise, predictable oxygen concentration.', ar: 'صحيح — قناع فنتوري يسحب الهواء بنسبة ثابتة، فيسلّم تركيز أكسجين دقيقاً ومتوقعاً.' },
      { en: 'A nasal cannula concentration shifts with mouth breathing and respiratory rate, so it cannot be precise.', ar: 'تركيز قنية الأنف يتغير مع التنفس من الفم ومعدل التنفس، لذا لا يمكن أن يكون دقيقاً.' },
      { en: 'A non-rebreather gives a high concentration for emergencies, not a finely controlled one.', ar: 'قناع عدم إعادة التنفس يعطي تركيزاً عالياً للطوارئ، لا تركيزاً مضبوطاً بدقة.' },
    ],
  },
  'q-L08-021-02': {
    vignette: { en: 'A new nurse asks whether oxygen can simply be started whenever saturation looks a little low.', ar: 'ممرضة جديدة تسأل هل يمكن بدء الأكسجين ببساطة كلما بدا التشبع منخفضاً قليلاً.' },
    optionRationales: [
      { en: 'Without a target, oxygen is easily over- or under-given, and both extremes harm vulnerable patients.', ar: 'دون هدف، يُعطى الأكسجين بسهولة بزيادة أو نقص، وكلا الطرفين يضر المرضى الضعفاء.' },
      { en: 'Oxygen must be documented like any drug, including device, flow and saturation response.', ar: 'يجب توثيق الأكسجين كأي دواء، شاملاً الجهاز والتدفق واستجابة التشبع.' },
      { en: 'Correct — oxygen is a prescribed drug with a target saturation range, titrated to that range and reviewed.', ar: 'صحيح — الأكسجين دواء موصوف بهدف تشبع محدد، يُعاير لذلك المدى ويُراجع.' },
      { en: 'Timing follows need and target, not the clock; hypoxaemia at any hour needs treatment.', ar: 'التوقيت يتبع الحاجة والهدف لا الساعة؛ نقص الأكسجة في أي وقت يحتاج علاجاً.' },
    ],
  },
  'q-L08-021-03': {
    vignette: { en: 'Before applying a non-rebreather, the nurse checks the reservoir bag hanging below the mask.', ar: 'قبل وضع قناع عدم إعادة التنفس، تفحص الممرضة كيس الخزان المتدلي أسفل القناع.' },
    optionRationales: [
      { en: 'A closed or collapsed bag holds no oxygen reserve, so the patient draws in room air instead.', ar: 'كيس مغلق أو منهارة لا يحمل احتياطي أكسجين، فيسحب المريض هواء الغرفة بدلاً منه.' },
      { en: 'Low flow cannot keep the reservoir filled, so the high concentration this mask exists for is lost.', ar: 'التدفق المنخفض لا يستطيع إبقاء الخزان ممتلئاً، فيضيع التركيز العالي الذي وُجد القناع لأجله.' },
      { en: 'A nasal clip plays no part in this mask; the seal and reservoir do the work.', ar: 'مشبك الأنف لا دور له في هذا القناع؛ الإحكام والخزان يقومان بالعمل.' },
      { en: 'Correct — the reservoir bag must stay inflated so each breath draws high-concentration oxygen, not room air.', ar: 'صحيح — يجب أن يبقى كيس الخزان منتفخاً ليسحب كل نَفَس أكسجين عالي التركيز لا هواء الغرفة.' },
    ],
  },
  'q-L08-021-04': {
    vignette: { en: 'A visitor reaches for a lighter beside a patient receiving oxygen by mask.', ar: 'زائر يمد يده لولاعة بجانب مريض يتلقى الأكسجين بقناع.' },
    optionRationales: [
      { en: 'Correct — oxygen enrichment makes materials ignite far more easily, so smoking and flames are banned nearby.', ar: 'صحيح — إغناء الأكسجين يجعل المواد تشتعل بسهولة أكبر بكثير، لذا يُحظر التدخين واللهب بالقرب.' },
      { en: 'Oil and grease near oxygen are a fire hazard and must never be used on the equipment.', ar: 'الزيت والشحم قرب الأكسجين خطر حريق ولا يجب استخدامهما أبداً على المعدات.' },
      { en: 'Heat sources near oxygen cylinders and tubing raise ignition risk; storage stays cool and secure.', ar: 'مصادر الحرارة قرب أسطوانات الأكسجين والأنابيب ترفع خطر الاشتعال؛ التخزين يبقى بارداً وآمناً.' },
      { en: 'Candles are an open flame, exactly what oxygen fire safety rules prohibit.', ar: 'الشموع لهب مكشوف، وهي بالضبط ما تحظره قواعد سلامة حريق الأكسجين.' },
    ],
  },
  'q-L08-021-05': {
    vignette: { en: 'A patient with pneumonia and no chronic lung disease is titrated on oxygen in the emergency department.', ar: 'مريض بالتهاب رئوي دون مرض رئوي مزمن يُعاير على الأكسجين في قسم الطوارئ.' },
    optionRationales: [
      { en: 'That range leaves most acutely ill adults hypoxaemic and at risk of organ injury.', ar: 'ذلك المدى يترك معظم البالغين المصابين بمرض حاد ناقصي الأكسجة ومعرضين لإصابة الأعضاء.' },
      { en: 'Correct — most acutely ill adults are targeted to this range, correcting hypoxaemia without hyperoxia.', ar: 'صحيح — يُستهدف معظم البالغين المصابين بمرض حاد لهذا المدى، مصححاً نقص الأكسجة دون فرطها.' },
      { en: 'The lower range is reserved for patients at risk of hypercapnia, not applied to everyone.', ar: 'المدى الأدنى محفوظ للمرضى المعرضين لفرط ثاني أكسيد الكربون، لا يُطبق على الجميع.' },
      { en: 'Chasing full saturation causes hyperoxia, which carries its own harms and hides deterioration.', ar: 'مطاردة التشبع الكامل تسبب فرط الأكسجة، الذي يحمل أضراره الخاصة ويخفي التدهور.' },
    ],
  },
  'q-L08-021-06': {
    vignette: { en: 'A patient rescued from a house fire looks pink and the oximeter reads reassuringly normal.', ar: 'مريض أُنقذ من حريق منزل يبدو وردياً ومقياس التأكسج يقرأ طبيعياً مطمئناً.' },
    optionRationales: [
      { en: 'Mild fever does not fool the oximeter into reading a falsely normal saturation.', ar: 'الحمى الخفيفة لا تخدع مقياس التأكسج ليقرأ تشبعاً طبيعياً زائفاً.' },
      { en: 'Anaemia lowers oxygen content, but the percentage saturation reading itself is not falsely normal.', ar: 'فقر الدم يخفض محتوى الأكسجين، لكن قراءة نسبة التشبع نفسها ليست طبيعية زائفة.' },
      { en: 'Correct — carboxyhaemoglobin is read as oxyhaemoglobin, so poisoning can hide behind a normal-looking reading.', ar: 'صحيح — يُقرأ كربوكسي الهيموجلوبين كأوكسي هيموجلوبين، فيمكن أن يختبئ التسمم خلف قراءة تبدو طبيعية.' },
      { en: 'Anxiety may disturb the signal through movement, but it does not create a falsely normal value.', ar: 'القلق قد يزعج الإشارة بالحركة، لكنه لا يخلق قيمة طبيعية زائفة.' },
    ],
  },
  'q-L08-021-07': {
    vignette: { en: 'A student sets a simple face mask to a very low flow and the nurse intervenes.', ar: 'طالب يضبط قناع وجه بسيطاً على تدفق منخفض جداً والممرضة تتدخل.' },
    optionRationales: [
      { en: 'Too low a flow lets exhaled carbon dioxide collect in the mask and be rebreathed.', ar: 'التدفق المنخفض جداً يدع ثاني أكسيد الكربون المزفور يتجمع في القناع ويُعاد تنفسه.' },
      { en: 'That flow is far beyond what a simple mask is used at and wastes oxygen without benefit.', ar: 'ذلك التدفق يتجاوز بكثير ما يُستخدم عنده القناع البسيط ويهدر الأكسجين دون فائدة.' },
      { en: 'A trickle flow cannot flush the mask, so rebreathing of carbon dioxide becomes dangerous.', ar: 'تدفق ضئيل لا يستطيع غسل القناع، فتصبح إعادة تنفس ثاني أكسيد الكربون خطيرة.' },
      { en: 'Correct — simple masks need enough flow in this range to flush out exhaled carbon dioxide safely.', ar: 'صحيح — الأقنعة البسيطة تحتاج تدفقاً كافياً في هذا المدى لغسل ثاني أكسيد الكربون المزفور بأمان.' },
    ],
  },
  'q-L08-021-08': {
    vignette: { en: 'After a long shift on oxygen, a patient complains of soreness where the tubing rests.', ar: 'بعد وردية طويلة على الأكسجين، يشكو مريض من ألم حيث تستقر الأنابيب.' },
    optionRationales: [
      { en: 'Correct — straps and tubing press on ears and cheeks, so these sites need padding and regular checks.', ar: 'صحيح — الأحزمة والأنابيب تضغط على الأذنين والخدين، لذا تحتاج هذه المواضع حشواً وفحوصاً منتظمة.' },
      { en: 'Heels are a pressure risk from bed rest, not from oxygen masks or tubing.', ar: 'الكعبان خطر ضغط من الراحة في السرير، لا من أقنعة الأكسجين أو أنابيبه.' },
      { en: 'The sacrum matters for bed-bound patients generally, but it is not where mask tubing presses.', ar: 'العجز يهم المرضى الملازمين للسرير عموماً، لكنه ليس حيث تضغط أنابيب القناع.' },
      { en: 'Palms are not in contact with the mask or tubing and need no such protection.', ar: 'راحتا اليد ليستا على تماس مع القناع أو الأنابيب ولا تحتاجان حماية كهذه.' },
    ],
  },
  'q-L08-021-09': {
    vignette: { en: 'Four patients are prescribed oxygen and the nurse checks who needs the lower target range.', ar: 'وُصف الأكسجين لأربعة مرضى والممرضة تتحقق من يحتاج مدى الهدف الأدنى.' },
    optionRationales: [
      { en: 'Pneumonia without chronic lung disease uses the standard higher target range.', ar: 'الالتهاب الرئوي دون مرض رئوي مزمن يستخدم مدى الهدف الأعلى القياسي.' },
      { en: 'Correct — prior hypercapnia in COPD means excess oxygen can worsen carbon dioxide retention, so the target is lower.', ar: 'صحيح — فرط ثاني أكسيد الكربون السابق في الانسداد الرئوي يعني أن الأكسجين الزائد قد يسوء احتباسه، فالهدف أدنى.' },
      { en: 'Sepsis needs oxygen titrated to the standard range unless hypercapnia risk coexists.', ar: 'الإنتان يحتاج أكسجيناً معايراً للمدى القياسي ما لم يتعايش خطر فرط ثاني أكسيد الكربون.' },
      { en: 'Anaemia reduces oxygen carriage, but it does not by itself set the lower saturation target.', ar: 'فقر الدم يقلل حمل الأكسجين، لكنه وحده لا يحدد هدف التشبع الأدنى.' },
    ],
  },
  'q-L08-021-10': {
    vignette: { en: 'The reservoir bag on a non-rebreather collapses with each breath and saturation starts to fall.', ar: 'كيس الخزان على قناع عدم إعادة التنفس ينهار مع كل نَفَس والتشبع يبدأ بالانخفاض.' },
    optionRationales: [
      { en: 'Removing oxygen from a desaturating patient worsens hypoxaemia at the worst moment.', ar: 'إزالة الأكسجين من مريض ينخفض تشبعه تسوء نقص الأكسجة في أسوأ لحظة.' },
      { en: 'Reducing flow collapses the bag further and cuts the delivered concentration even more.', ar: 'تقليل التدفق ينهار الكيس أكثر ويقطع التركيز المُسلّم أكثر.' },
      { en: 'Correct — increase flow and check connections so the bag stays inflated and high-concentration oxygen is delivered.', ar: 'صحيح — زد التدفق وافحص الوصلات ليبقى الكيس منتفخاً ويُسلّم أكسجين عالي التركيز.' },
      { en: 'Position may help breathing generally, but it cannot refill a collapsed reservoir bag.', ar: 'الوضع قد يساعد التنفس عموماً، لكنه لا يستطيع إعادة ملء كيس خزان منهارة.' },
    ],
  },
  'q-L08-021-11': {
    vignette: { en: 'A COPD patient on a Venturi mask now saturates well above the prescribed lower target.', ar: 'مريض انسداد رئوي على قناع فنتوري يتشبع الآن فوق هدف الأدنى الموصوف بكثير.' },
    optionRationales: [
      { en: 'More oxygen pushes saturation higher still and raises the risk of carbon dioxide retention.', ar: 'مزيد من الأكسجين يدفع التشبع أعلى ويرفع خطر احتباس ثاني أكسيد الكربون.' },
      { en: 'A second mask adds uncontrolled oxygen on top of a controlled device, defeating its purpose.', ar: 'قناع ثانٍ يضيف أكسجيناً غير مضبوط فوق جهاز مضبوط، مهزماً غرضه.' },
      { en: 'Ignoring over-oxygenation in hypercapnia-prone COPD risks drowsiness and respiratory failure.', ar: 'تجاهل فرط الأكسجة في انسداد رئوي عرضة لفرط ثاني أكسيد الكربون يخاطر بالنعاس والفشل التنفسي.' },
      { en: 'Correct — reduce the inspired concentration toward the target range, because over-oxygenation worsens hypercapnia.', ar: 'صحيح — قلّل التركيز المستنشق نحو مدى الهدف، لأن فرط الأكسجة يسوء فرط ثاني أكسيد الكربون.' },
    ],
  },
  'q-L08-021-12': {
    vignette: { en: 'The oximeter number jumps around and the nurse examines the patient’s hands before trusting it.', ar: 'رقم مقياس التأكسج يقفز والممرضة تفحص يدي المريض قبل الوثوق به.' },
    optionRationales: [
      { en: 'Correct — cold, poorly perfused peripheries give a weak waveform, so the reading cannot be trusted.', ar: 'صحيح — الأطراف الباردة ضعيفة التروية تعطي موجة ضعيفة، لذا لا يمكن الوثوق بالقراءة.' },
      { en: 'A good waveform is exactly what makes a reading credible, not unreliable.', ar: 'الموجة الجيدة هي بالضبط ما يجعل القراءة موثوقة، لا غير موثوقة.' },
      { en: 'Warm fingers perfuse well and support an accurate oximetry signal.', ar: 'الأصابع الدافئة تُروى جيداً وتدعم إشارة تأكسج دقيقة.' },
      { en: 'A regular pulse matching the monitor supports, rather than undermines, the reading.', ar: 'نبض منتظم يطابق الشاشة يدعم القراءة بدل تقويضها.' },
    ],
  },
  // quiz-NV-L08-025 — Seizures and Epilepsy: Assessment and Nursing Care
  'q-L08-025-01': {
    vignette: { en: 'A patient on the ward suddenly stiffens and begins jerking all four limbs.', ar: 'مريض في الجناح يتصلب فجأة ويبدأ اهتزاز أطرافه الأربعة.' },
    optionRationales: [
      { en: 'Restraining jerking limbs causes fractures and muscle injury and does not stop the seizure.', ar: 'تقييد الأطراف المهتزة يسبب كسوراً وإصابة عضلية ولا يوقف النوبة.' },
      { en: 'Correct — protect the head from injury, move hazards away and time the seizure for escalation decisions.', ar: 'صحيح — احمِ الرأس من الإصابة وأبعد المخاطر ووقّت النوبة لقرارات التصعيد.' },
      { en: 'Anything placed in the mouth breaks teeth and obstructs the airway; it never protects the tongue.', ar: 'أي شيء يوضع في الفم يكسر الأسنان ويسد مجرى الهواء؛ لا يحمي اللسان أبداً.' },
      { en: 'Oral fluids during convulsions are aspirated because swallowing and airway reflexes are lost.', ar: 'السوائل الفموية أثناء التشنجات تُستنشق لأن البلع ومنعكسات مجرى الهواء مفقودة.' },
    ],
  },
  'q-L08-025-02': {
    vignette: { en: 'The jerking stops and the patient lies unresponsive, breathing noisily with secretions in the mouth.', ar: 'يتوقف الاهتزاز والمريض مستلقٍ غير مستجيب، يتنفس بصوت مع إفرازات في الفم.' },
    optionRationales: [
      { en: 'Flat on the back lets the tongue and secretions obstruct the airway and be aspirated.', ar: 'الاستلقاء على الظهر يدع اللسان والإفرازات تسد مجرى الهواء وتُستنشق.' },
      { en: 'Sitting up an unresponsive post-seizure patient risks falls and does not drain secretions.', ar: 'إجلاس مريض غير مستجيب بعد النوبة يخاطر بالسقوط ولا يصرّف الإفرازات.' },
      { en: 'Correct — the recovery position keeps the airway open and lets secretions drain while consciousness returns.', ar: 'صحيح — وضع الإفاقة يبقي مجرى الهواء مفتوحاً ويدع الإفرازات تتصرف بينما يعود الوعي.' },
      { en: 'Face down impairs breathing and observation and risks airway obstruction.', ar: 'الوجه لأسفل يعيق التنفس والملاحظة ويخاطر بسد مجرى الهواء.' },
    ],
  },
  'q-L08-025-03': {
    vignette: { en: 'Immediately after a seizure ends, the nurse reaches for a bedside test before anything else.', ar: 'مباشرة بعد انتهاء نوبة، تصل الممرضة لفحص بجانب السرير قبل أي شيء آخر.' },
    optionRationales: [
      { en: 'Cholesterol is a long-term risk marker and explains nothing about this seizure now.', ar: 'الكوليسترول علامة خطر طويلة الأمد ولا يفسر شيئاً عن هذه النوبة الآن.' },
      { en: 'This reflects average glucose over months, not the level that may have triggered the seizure.', ar: 'هذا يعكس متوسط الجلوكوز عبر أشهر، لا المستوى الذي قد أثار النوبة.' },
      { en: 'Bone density is irrelevant to the immediate reversible causes of a seizure.', ar: 'كثافة العظام لا صلة لها بالأسباب القابلة للعكس الفورية للنوبة.' },
      { en: 'Correct — hypoglycaemia is a common, rapidly reversible seizure trigger that must be excluded at once.', ar: 'صحيح — نقص سكر الدم محفز نوبات شائع وقابل للعكس بسرعة يجب نفيه فوراً.' },
    ],
  },
  'q-L08-025-04': {
    vignette: { en: 'A patient seizure-free for months asks whether the tablets can now be stopped suddenly.', ar: 'مريض خالٍ من النوبات لأشهر يسأل هل يمكن إيقاف الأقراص الآن فجأة.' },
    optionRationales: [
      { en: 'Correct — regular dosing keeps protective levels, and abrupt stopping can provoke rebound seizures or status.', ar: 'صحيح — الجرعات المنتظمة تبقي مستويات واقية، والإيقاف المفاجئ قد يثير نوبات ارتدادية أو حالة صرعية.' },
      { en: 'Taking doses only after seizures leaves the brain unprotected when the next seizure starts.', ar: 'أخذ الجرعات بعد النوبات فقط يترك الدماغ دون حماية عند بدء النوبة التالية.' },
      { en: 'Doubling doses without prescription risks toxicity and does not safely answer stress.', ar: 'مضاعفة الجرعات دون وصفة تخاطر بالسمية ولا تجيب التوتر بأمان.' },
      { en: 'Feeling well is the drug working, not proof it is no longer needed.', ar: 'الشعور بالتحسن هو عمل الدواء، لا دليل أنه لم يعد لازماً.' },
    ],
  },
  'q-L08-025-05': {
    vignette: { en: 'At a dental review, a patient on long-term phenytoin has swollen gums growing over the teeth.', ar: 'في مراجعة أسنان، مريض على فينيتوين طويل الأمد لديه لثة متورمة تنمو فوق الأسنان.' },
    optionRationales: [
      { en: 'Hair gain is not the recognised oral effect; the gums are the classic site here.', ar: 'نمو الشعر ليس التأثير الفموي المعروف؛ اللثة هي الموضع الكلاسيكي هنا.' },
      { en: 'Correct — gingival overgrowth is a well-known phenytoin effect needing meticulous dental hygiene and review.', ar: 'صحيح — فرط نمو اللثة تأثير معروف للفينيتوين يحتاج نظافة أسنان دقيقة ومراجعة.' },
      { en: 'Weight change is not the characteristic long-term phenytoin effect asked about here.', ar: 'تغير الوزن ليس تأثير الفينيتوين طويل الأمد المميز المسؤول عنه هنا.' },
      { en: 'Ringing in the ears points to other drugs, not to this classic phenytoin effect.', ar: 'طنين الأذنين يشير لأدوية أخرى، لا لهذا التأثير الكلاسيكي للفينيتوين.' },
    ],
  },
  'q-L08-025-06': {
    vignette: { en: 'A young woman on valproate is counselled before any pregnancy is planned.', ar: 'شابة على الفالبروات تُنصح قبل تخطيط أي حمل.' },
    optionRationales: [
      { en: 'Appetite and weight can change, but that is not the serious concern in childbearing age.', ar: 'الشهية والوزن قد يتغيران، لكن ذلك ليس الهم الخطير في سن الإنجاب.' },
      { en: 'Deafness is not the defining reproductive risk that drives this counselling.', ar: 'الصمم ليس خطر الإنجاب المحدد الذي يقود هذه المشورة.' },
      { en: 'Correct — valproate can cause neural tube and developmental harm, so specialist review and prevention planning are essential.', ar: 'صحيح — الفالبروات قد يسبب ضرراً للأنبوب العصبي والنمو، لذا مراجعة الاختصاصي وتخطيط الوقاية أساسيان.' },
      { en: 'Blood pressure lowering is not why valproate is restricted in this group.', ar: 'خفض ضغط الدم ليس سبب تقييد الفالبروات في هذه الفئة.' },
    ],
  },
  'q-L08-025-07': {
    vignette: { en: 'A teenager with epilepsy asks how to bathe safely at home.', ar: 'مراهق مصاب بالصرع يسأل كيف يستحم بأمان في المنزل.' },
    optionRationales: [
      { en: 'Swimming alone risks silent drowning if a seizure occurs in the water.', ar: 'السباحة وحيداً تخاطر بالغرق الصامت إذا حدثت نوبة في الماء.' },
      { en: 'Working at height risks a fatal fall during an unpredictable seizure.', ar: 'العمل على ارتفاع يخاطر بسقوط قاتل أثناء نوبة غير متوقعة.' },
      { en: 'A locked bathroom delays rescue if a seizure happens inside.', ar: 'حمام مقفل يؤخر الإنقاذ إذا حدثت نوبة بالداخل.' },
      { en: 'Correct — showering avoids immersion, greatly reducing drowning risk if a seizure occurs.', ar: 'صحيح — الاستحمام بالدش يتجنب الغمر، مقللاً بشدة خطر الغرق إذا حدثت نوبة.' },
    ],
  },
  'q-L08-025-08': {
    vignette: { en: 'A teacher reports a child who briefly stops, stares blankly, then resumes as if nothing happened.', ar: 'معلم يذكر طفلاً يتوقف لحظات ويحدق بفراغ ثم يستأنف كأن شيئاً لم يحدث.' },
    optionRationales: [
      { en: 'Correct — brief staring with unresponsiveness and immediate recovery is the classic absence seizure.', ar: 'صحيح — التحديق القصير مع عدم الاستجابة والإفاقة الفورية هو نوبة الغياب الكلاسيكية.' },
      { en: 'Violent jerking describes a tonic-clonic seizure, not a brief absence episode.', ar: 'الاهتزاز العنيف يصف نوبة توترية رمعية، لا نوبة غياب قصيرة.' },
      { en: 'Sudden collapse from lost tone describes an atonic seizure, a different type.', ar: 'الانهيار المفاجئ من فقد التوتر يصف نوبة واهنة، نوعاً مختلفاً.' },
      { en: 'Hallucination suggests a focal or psychiatric phenomenon, not an absence seizure.', ar: 'الهلوسة توحي بظاهرة بؤرية أو نفسية، لا بنوبة غياب.' },
    ],
  },
  'q-L08-025-09': {
    vignette: { en: 'A patient admitted for alcohol withdrawal is monitored most closely in the first days after the last drink.', ar: 'مريض أُدخل لانسحاب الكحول يُراقب عن قرب في الأيام الأولى بعد آخر شراب.' },
    optionRationales: [
      { en: 'Before drinking stops there is no withdrawal rebound to trigger these seizures.', ar: 'قبل توقف الشرب لا يوجد ارتداد انسحاب يثير هذه النوبات.' },
      { en: 'Correct — as alcohol suppression lifts, central nervous system rebound makes seizures most likely in this window.', ar: 'صحيح — مع زوال كبح الكحول، ارتداد الجهاز العصبي المركزي يجعل النوبات أرجح في هذه النافذة.' },
      { en: 'Waiting a week misses the early high-risk period when withdrawal seizures actually occur.', ar: 'انتظار أسبوع يفوّت فترة الخطر العالي المبكرة حين تحدث نوبات الانسحاب فعلاً.' },
      { en: 'Intoxication sedates rather than rebounds; seizures follow the fall in alcohol level.', ar: 'التسمم يهدئ بدل الارتداد؛ النوبات تتبع انخفاض مستوى الكحول.' },
    ],
  },
  'q-L08-025-10': {
    vignette: { en: 'The ward clock shows a convulsion passing the five-minute mark without slowing.', ar: 'ساعة الجناح تظهر تشنجاً يتجاوز علامة الدقائق الخمس دون تباطؤ.' },
    optionRationales: [
      { en: 'Waiting beyond this point risks brain injury, as prolonged seizures rarely stop alone.', ar: 'الانتظار بعد هذه النقطة يخاطر بإصابة الدماغ، إذ نادراً ما تتوقف النوبات المطولة وحدها.' },
      { en: 'Oral fluids cannot be swallowed safely during convulsions and will be aspirated.', ar: 'السوائل الفموية لا تُبلع بأمان أثناء التشنجات وستُستنشق.' },
      { en: 'Correct — this is status epilepticus until proven otherwise, needing emergency help and prepared medication.', ar: 'صحيح — هذه حالة صرعية حتى يثبت العكس، تحتاج مساعدة طارئة ودواءً محضراً.' },
      { en: 'Restraint injures the patient and does nothing to end prolonged seizure activity.', ar: 'التقييد يصيب المريض ولا يفعل شيئاً لإنهاء نشاط النوبة المطول.' },
    ],
  },
  'q-L08-025-11': {
    vignette: { en: 'A second convulsion begins before the patient has woken from the first.', ar: 'تبدأ تشنجة ثانية قبل أن يستيقظ المريض من الأولى.' },
    optionRationales: [
      { en: 'Normal recovery means gradually waking between seizures, not convulsing again while unconscious.', ar: 'الإفاقة الطبيعية تعني الاستيقاظ تدريجياً بين النوبات، لا التشنج مجدداً أثناء اللاوعي.' },
      { en: 'Syncope is a brief faint from low cerebral perfusion, not repeated convulsions without recovery.', ar: 'الإغماء غشية قصيرة من نقص تروية الدماغ، لا تشنجات متكررة دون إفاقة.' },
      { en: 'Migraine does not cause repeated convulsions with failure to regain consciousness.', ar: 'الصداع النصفي لا يسبب تشنجات متكررة مع فشل استعادة الوعي.' },
      { en: 'Correct — repeated seizures without regaining consciousness define status epilepticus, an emergency.', ar: 'صحيح — النوبات المتكررة دون استعادة الوعي تعرّف الحالة الصرعية، وهي طارئة.' },
    ],
  },
  'q-L08-025-12': {
    vignette: { en: 'After a seizure, one patient remains confused with a scalp wound while others recover normally.', ar: 'بعد نوبة، يبقى مريض مشوشاً مع جرح فروة رأس بينما يتعافى آخرون طبيعياً.' },
    optionRationales: [
      { en: 'Correct — head injury with persistent confusion suggests structural injury needing urgent imaging.', ar: 'صحيح — إصابة الرأس مع تشوش مستمر توحي بإصابة بنيوية تحتاج تصويراً عاجلاً.' },
      { en: 'Brief post-seizure drowsiness is expected and alone does not demand a scan.', ar: 'النعاس القصير بعد النوبة متوقع ووحده لا يطلب أشعة.' },
      { en: 'Normal speech is a reassuring recovery sign, not an indication for imaging.', ar: 'الكلام الطبيعي علامة إفاقة مطمئنة، لا مؤشر للتصوير.' },
      { en: 'Mild tiredness after convulsions is common and resolves without imaging.', ar: 'التعب الخفيف بعد التشنجات شائع ويزول دون تصوير.' },
    ],
  },
  // quiz-NV-L08-026 — Status Epilepticus: Emergency Recognition and Care
  'q-L08-026-01': {
    vignette: { en: 'The team times a convulsion and discusses the point at which it becomes an emergency.', ar: 'الفريق يوقّت تشنجاً ويناقش النقطة التي يصبح عندها طارئاً.' },
    optionRationales: [
      { en: 'Most seizures stop within this span; it is too early to define status epilepticus.', ar: 'معظم النوبات تتوقف ضمن هذه المدة؛ مبكر جداً لتعريف الحالة الصرعية.' },
      { en: 'A seizure of this length still usually self-terminates and is not yet status.', ar: 'نوبة بهذا الطول عادة ما تنتهي ذاتياً وليست حالة صرعية بعد.' },
      { en: 'Correct — at five minutes a seizure is unlikely to stop alone and is treated as status epilepticus.', ar: 'صحيح — عند خمس دقائق نوبة غير مرجح أن تتوقف وحدها وتُعامل كحالة صرعية.' },
      { en: 'This threshold is shorter than the accepted definition and would overcall status.', ar: 'هذه العتبة أقصر من التعريف المقبول وستفرط في تشخيص الحالة.' },
    ],
  },
  'q-L08-026-02': {
    vignette: { en: 'Emergency medication is drawn up for a patient still convulsing past five minutes.', ar: 'دواء طارئ يُحضّر لمريض ما زال يتشنج بعد خمس دقائق.' },
    optionRationales: [
      { en: 'Antibiotics treat infection, a possible cause, but do not stop ongoing convulsions.', ar: 'المضادات الحيوية تعالج العدوى، سبباً محتملاً، لكنها لا توقف التشنجات الجارية.' },
      { en: 'Antihistamines have no role in terminating status epilepticus.', ar: 'مضادات الهيستامين لا دور لها في إنهاء الحالة الصرعية.' },
      { en: 'Opioids depress breathing without controlling seizure activity and may worsen the picture.', ar: 'الأفيونات تثبط التنفس دون ضبط نشاط النوبة وقد تسوء الصورة.' },
      { en: 'Correct — benzodiazepines rapidly enhance GABA inhibition and are first-line to stop convulsions.', ar: 'صحيح — البنزوديازيبينات تعزز بسرعة تثبيط غابا وهي الخط الأول لإيقاف التشنجات.' },
    ],
  },
  'q-L08-026-03': {
    vignette: { en: 'While emergency drugs are prepared, a bedside test is done on the convulsing patient.', ar: 'بينما تُحضّر أدوية الطوارئ، يُجرى فحص بجانب السرير على المريض المتشنج.' },
    optionRationales: [
      { en: 'Correct — glucose is checked at once because hypoglycaemia is a reversible cause needing immediate correction.', ar: 'صحيح — يُفحص الجلوكوز فوراً لأن نقص سكر الدم سبب قابل للعكس يحتاج تصحيحاً فورياً.' },
      { en: 'Cholesterol never explains or reverses an ongoing convulsion.', ar: 'الكوليسترول لا يفسر أبداً تشنجاً جارياً ولا يعكسه.' },
      { en: 'This test investigates stomach infection and has no place in the seizure emergency.', ar: 'هذا الفحص يحقق في عدوى المعدة ولا مكان له في طارئة النوبة.' },
      { en: 'Breathing tests cannot be performed during convulsions and do not find the cause.', ar: 'فحوص التنفس لا تُجرى أثناء التشنجات ولا تجد السبب.' },
    ],
  },
  'q-L08-026-04': {
    vignette: { en: 'No intravenous access can be obtained in a child with a prolonged seizure.', ar: 'لا يمكن الحصول على وصول وريدي في طفل بنوبة مطولة.' },
    optionRationales: [
      { en: 'Eye drops are not a route for emergency seizure medication.', ar: 'قطرات العين ليست طريقاً لدواء النوبة الطارئ.' },
      { en: 'Correct — buccal midazolam absorbs rapidly through the cheek mucosa when intravenous access is unavailable.', ar: 'صحيح — الميدازولام الشدقي يُمتص بسرعة عبر مخاط الخد عند عدم توفر الوصول الوريدي.' },
      { en: 'Skin application absorbs too slowly and unreliably for a seizure emergency.', ar: 'التطبيق على الجلد يُمتص ببطء شديد ودون موثوقية لطارئة نوبة.' },
      { en: 'Nebulised delivery is not an established route for this emergency drug.', ar: 'التسليم بالرذاذ ليس طريقاً معتمداً لهذا الدواء الطارئ.' },
    ],
  },
  'q-L08-026-05': {
    vignette: { en: 'After emergency benzodiazepine treatment, the nurse stays at the head of the bed watching breathing.', ar: 'بعد علاج البنزوديازيبين الطارئ، تبقى الممرضة عند رأس السرير تراقب التنفس.' },
    optionRationales: [
      { en: 'Raised blood pressure is not the major sedative risk being watched for here.', ar: 'ارتفاع ضغط الدم ليس خطر التهدئة الرئيسي المراقب هنا.' },
      { en: 'Fever may reflect the seizure cause, but it is not the key drug risk.', ar: 'الحمى قد تعكس سبب النوبة، لكنها ليست خطر الدواء الأساسي.' },
      { en: 'Correct — benzodiazepines depress respiratory drive, so airway and breathing need close monitoring.', ar: 'صحيح — البنزوديازيبينات تثبط دافع التنفس، لذا يحتاج مجرى الهواء والتنفس مراقبة قريبة.' },
      { en: 'Rash is not the principal danger after emergency benzodiazepine doses.', ar: 'الطفح ليس الخطر الرئيسي بعد جرعات البنزوديازيبين الطارئة.' },
    ],
  },
  'q-L08-026-06': {
    vignette: { en: 'A second-line infusion is started and cardiac monitoring is attached before it runs.', ar: 'يبدأ تسريب خط ثانٍ وتُوصل مراقبة القلب قبل أن يجري.' },
    optionRationales: [
      { en: 'Levetiracetam does not carry the same infusion-related cardiac risk requiring this monitoring.', ar: 'الليفيتيراسيتام لا يحمل نفس خطر القلب المرتبط بالتسريب الذي يتطلب هذه المراقبة.' },
      { en: 'Paracetamol infusion is not a status treatment and needs no such cardiac monitoring.', ar: 'تسريب الباراسيتامول ليس علاج حالة ولا يحتاج مراقبة قلب كهذه.' },
      { en: 'Lorazepam chiefly threatens breathing, not infusion arrhythmia and hypotension.', ar: 'اللورازيبام يهدد التنفس أساساً، لا اضطراب نظم التسريب وانخفاض الضغط.' },
      { en: 'Correct — intravenous phenytoin can cause arrhythmias and hypotension, so cardiac monitoring is required.', ar: 'صحيح — الفينيتوين الوريدي قد يسبب اضطرابات نظم وانخفاض ضغط، لذا مراقبة القلب لازمة.' },
    ],
  },
  'q-L08-026-07': {
    vignette: { en: 'A malnourished patient with alcohol dependence seizes and low glucose is found.', ar: 'مريض سوء تغذية مع اعتماد كحول يتشنج ويُوجد جلوكوز منخفض.' },
    optionRationales: [
      { en: 'Correct — thiamine first prevents glucose from precipitating Wernicke encephalopathy in deficiency.', ar: 'صحيح — الثيامين أولاً يمنع الجلوكوز من إثارة اعتلال دماغ فيرنيكه في النقص.' },
      { en: 'Insulin would drive glucose lower still in an already hypoglycaemic patient.', ar: 'الأنسولين سيدفع الجلوكوز أدنى في مريض ناقص سكر الدم أصلاً.' },
      { en: 'Atropine treats slow heart rhythms, not the vitamin deficiency risk here.', ar: 'الأتروبين يعالج إيقاعات القلب البطيئة، لا خطر نقص الفيتامين هنا.' },
      { en: 'A diuretic has no role before glucose in this alcohol-related emergency.', ar: 'مدر البول لا دور له قبل الجلوكوز في هذه الطارئة المرتبطة بالكحول.' },
    ],
  },
  'q-L08-026-08': {
    vignette: { en: 'After prolonged convulsions, the urine turns dark and kidney function is checked.', ar: 'بعد تشنجات مطولة، يصبح البول داكناً وتُفحص وظيفة الكلى.' },
    optionRationales: [
      { en: 'Lens clouding is not a consequence of prolonged muscle convulsions.', ar: 'عتامة العدسة ليست نتيجة تشنجات عضلية مطولة.' },
      { en: 'Correct — sustained contractions break down muscle, releasing myoglobin that can injure the kidneys.', ar: 'صحيح — الانقباضات المستمرة تكسر العضلات، مطلقة ميوغلوبين قد يصيب الكليتين.' },
      { en: 'Thyroid enlargement does not result from prolonged seizure activity.', ar: 'تضخم الغدة الدرقية لا ينتج عن نشاط نوبة مطول.' },
      { en: 'Hair loss is unrelated to the muscle breakdown of prolonged convulsions.', ar: 'تساقط الشعر لا صلة له بتكسر عضلات التشنجات المطولة.' },
    ],
  },
  'q-L08-026-09': {
    vignette: { en: 'The first emergency dose has not stopped the seizure and the team reviews the protocol.', ar: 'الجرعة الطارئة الأولى لم توقف النوبة والفريق يراجع البروتوكول.' },
    optionRationales: [
      { en: 'Repeating every minute stacks sedation and respiratory depression without time to work.', ar: 'التكرار كل دقيقة يكدس التهدئة وتثبيط التنفس دون وقت للعمل.' },
      { en: 'A single repeat is permitted; never repeating abandons a useful second chance.', ar: 'تكرار واحد مسموح؛ عدم التكرار أبداً يتخلى عن فرصة ثانية مفيدة.' },
      { en: 'Correct — the first-line dose may be repeated once after the stated interval, then second-line treatment follows.', ar: 'صحيح — جرعة الخط الأول قد تُكرر مرة بعد الفترة المذكورة، ثم يتبع علاج الخط الثاني.' },
      { en: 'Many repeats delay effective second-line therapy and deepen respiratory depression.', ar: 'تكرارات كثيرة تؤخر علاج خط ثانٍ فعال وتعمق تثبيط التنفس.' },
    ],
  },
  'q-L08-026-10': {
    vignette: { en: 'Convulsions continue despite two benzodiazepine doses and the call goes out for help.', ar: 'تستمر التشنجات رغم جرعتي بنزوديازيبين ويخرج نداء المساعدة.' },
    optionRationales: [
      { en: 'Endless benzodiazepine repeats add respiratory depression while delaying effective therapy.', ar: 'تكرارات بنزوديازيبين لا نهائية تضيف تثبيط تنفس بينما تؤخر علاجاً فعالاً.' },
      { en: 'Oral drugs cannot be given safely or act fast enough during convulsions.', ar: 'الأدوية الفموية لا تُعطى بأمان ولا تعمل بسرعة كافية أثناء التشنجات.' },
      { en: 'Discharging a patient in established status epilepticus would be life-threatening neglect.', ar: 'إخراج مريض في حالة صرعية مستقرة سيكون إهمالاً مهدداً للحياة.' },
      { en: 'Correct — established status needs a second-line intravenous antiseizure drug and critical care involvement.', ar: 'صحيح — الحالة المستقرة تحتاج دواء مضاد نوبات وريدياً خطاً ثانياً ومشاركة رعاية حرجة.' },
    ],
  },
  'q-L08-026-11': {
    vignette: { en: 'During status epilepticus the saturation falls and the patient’s airway sounds obstructed.', ar: 'أثناء الحالة الصرعية ينخفض التشبع ويبدو مجرى هواء المريض مسدوداً.' },
    optionRationales: [
      { en: 'Correct — opening the airway and giving high-flow oxygen reverses hypoxia that worsens brain injury.', ar: 'صحيح — فتح مجرى الهواء وإعطاء أكسجين عالي التدفق يعكس نقص الأكسجة الذي يسوء إصابة الدماغ.' },
      { en: 'Waiting lets hypoxia deepen while the seizing brain needs oxygen most.', ar: 'الانتظار يدع نقص الأكسجة يتعمق بينما الدماغ المتشنج يحتاج الأكسجين أكثر.' },
      { en: 'An oral drink during convulsions is aspirated and obstructs the airway further.', ar: 'شراب فموي أثناء التشنجات يُستنشق ويسد مجرى الهواء أكثر.' },
      { en: 'Restraint does not open the airway and injures the convulsing patient.', ar: 'التقييد لا يفتح مجرى الهواء ويصيب المريض المتشنج.' },
    ],
  },
  'q-L08-026-12': {
    vignette: { en: 'Hours after status epilepticus ends, the patient remains unusually drowsy and unresponsive.', ar: 'بعد ساعات من انتهاء الحالة الصرعية، يبقى المريض نعساناً بشكل غير عادي وغير مستجيب.' },
    optionRationales: [
      { en: 'Prolonged drowsiness may hide ongoing seizures, so ignoring it is unsafe.', ar: 'النعاس المطول قد يخفي نوبات جارية، لذا تجاهله غير آمن.' },
      { en: 'Correct — monitor and assess for nonconvulsive seizures or other causes rather than assuming simple recovery.', ar: 'صحيح — راقب وقيّم نوبات غير تشنجية أو أسباباً أخرى بدل افتراض إفاقة بسيطة.' },
      { en: 'Sedatives mask assessment and depress breathing in an already drowsy patient.', ar: 'المهدئات تخفي التقييم وتثبط التنفس في مريض نعسان أصلاً.' },
      { en: 'Discharge before consciousness recovers risks missing ongoing seizure activity.', ar: 'الإخراج قبل عودة الوعي يخاطر بتفويت نشاط نوبة جارٍ.' },
    ],
  },
  // quiz-NV-L08-027 — Meningitis: Recognition, Isolation and Nursing Care
  'q-L08-027-01': {
    vignette: { en: 'A febrile patient shields their eyes from light and cannot flex the neck forward.', ar: 'مريض محموم يحجب عينيه عن الضوء ولا يستطيع ثني الرقبة للأمام.' },
    optionRationales: [
      { en: 'Cough and wheeze point to the airways, not inflamed meninges.', ar: 'السعال والصفير يشيران لمجاري الهواء، لا لسحايا ملتهبة.' },
      { en: 'Chest pain with sweating suggests a cardiac cause rather than meningitis.', ar: 'ألم الصدر مع التعرق يوحي بسبب قلبي بدل التهاب السحايا.' },
      { en: 'Itch and fatigue are nonspecific and do not form the meningitis triad.', ar: 'الحكة والتعب غير محددين ولا يشكلان ثلاثي التهاب السحايا.' },
      { en: 'Correct — fever, headache and neck stiffness are the classic triad of meningeal inflammation.', ar: 'صحيح — الحمى والصداع وتصلب الرقبة هي الثلاثي الكلاسيكي لالتهاب السحايا.' },
    ],
  },
  'q-L08-027-02': {
    vignette: { en: 'A febrile teenager develops a purple rash that does not fade under a pressed glass.', ar: 'مراهق محموم يصاب بطفح بنفسجي لا يبهت تحت كوب مضغوط.' },
    optionRationales: [
      { en: 'Correct — a non-blanching rash with fever signals meningococcal septicaemia, an emergency needing immediate antibiotics.', ar: 'صحيح — طفح غير مبيض مع حمى يشير لتسمم دم مكورات سحائية، طارئة تحتاج مضادات فورية.' },
      { en: 'Eczema is itchy and chronic, not an acute non-blanching rash with fever.', ar: 'الإكزيما حاكة ومزمنة، لا طفحاً حاداً غير مبيض مع حمى.' },
      { en: 'Heat rash blanches and follows overheating, without this septic picture.', ar: 'طفح الحرارة يبيض ويتبع فرط الحرارة، دون هذه الصورة الإنتانية.' },
      { en: 'Allergic rashes typically blanch and itch; this presentation must never be dismissed as allergy.', ar: 'طفح الحساسية عادة يبيض ويحك؛ هذه الصورة لا يجب أبداً استبعادها كحساسية.' },
    ],
  },
  'q-L08-027-03': {
    vignette: { en: 'A side room is prepared for a patient with suspected meningococcal meningitis.', ar: 'تُحضّر غرفة جانبية لمريض باشتباه التهاب سحايا مكورات سحائية.' },
    optionRationales: [
      { en: 'Airborne precautions are for fine aerosols such as tuberculosis, not this droplet spread.', ar: 'احتياطات الهواء للهباء الدقيق كالسل، لا لهذا الانتشار بالرذاذ.' },
      { en: 'Correct — meningococcus spreads in respiratory droplets, so droplet precautions and a mask protect contacts.', ar: 'صحيح — المكورات السحائية تنتشر في رذاذ التنفس، لذا احتياطات الرذاذ وقناع يحميان المخالطين.' },
      { en: 'Contact precautions alone miss the respiratory droplet route of transmission.', ar: 'احتياطات التماس وحدها تفوّت طريق انتقال رذاذ التنفس.' },
      { en: 'No precautions expose staff and nearby patients to a transmissible, dangerous infection.', ar: 'لا احتياطات تعرّض الطاقم والمرضى القريبين لعدوى خطيرة قابلة للانتقال.' },
    ],
  },
  'q-L08-027-04': {
    vignette: { en: 'On examination, flexing the patient’s hip and knee provokes pain and resistance.', ar: 'عند الفحص، ثني ورك المريض وركبته يثير ألماً ومقاومة.' },
    optionRationales: [
      { en: 'Babinski describes the plantar reflex response, not meningeal irritation on leg flexion.', ar: 'بابنسكي يصف استجابة منعكس أخمص القدم، لا تهيج السحايا عند ثني الساق.' },
      { en: 'Romberg tests balance with eyes closed, unrelated to neck stiffness signs.', ar: 'رومبيرغ يفحص التوازن بعيون مغلقة، لا صلة له بعلامات تصلب الرقبة.' },
      { en: 'Correct — Kernig’s sign reflects meningeal irritation when hip and knee flexion is resisted.', ar: 'صحيح — علامة كيرنيغ تعكس تهيج السحايا عند مقاومة ثني الورك والركبة.' },
      { en: 'Chvostek is a facial sign of low calcium, not a meningitis sign.', ar: 'شفوستيك علامة وجهية لنقص الكالسيوم، لا علامة التهاب سحايا.' },
    ],
  },
  'q-L08-027-05': {
    vignette: { en: 'Bacterial meningitis is suspected and imaging and lumbar puncture are being arranged.', ar: 'يُشتبه بالتهاب سحايا بكتيري ويُرتب تصوير وبزل قطني.' },
    optionRationales: [
      { en: 'Waiting for spinal fluid results lets bacteria multiply while brain injury progresses.', ar: 'انتظار نتائج سائل النخاع يدع البكتيريا تتكاثر بينما تتقدم إصابة الدماغ.' },
      { en: 'Delaying until tomorrow in bacterial meningitis is frequently fatal.', ar: 'التأخير حتى الغد في التهاب السحايا البكتيري قاتل غالباً.' },
      { en: 'Oral antibiotics absorb too slowly and unreliably for this emergency.', ar: 'المضادات الفموية تُمتص ببطء شديد ودون موثوقية لهذه الطارئة.' },
      { en: 'Correct — antibiotics are given within the first hour, never delayed for scans or lumbar puncture.', ar: 'صحيح — تُعطى المضادات ضمن الساعة الأولى، لا تُؤخر أبداً للأشعة أو البزل القطني.' },
    ],
  },
  'q-L08-027-06': {
    vignette: { en: 'Spinal fluid results return for a patient treated for suspected bacterial meningitis.', ar: 'تعود نتائج سائل النخاع لمريض عولج باشتباه التهاب سحايا بكتيري.' },
    optionRationales: [
      { en: 'Correct — bacteria consume glucose and inflammation raises protein, giving this bacterial pattern.', ar: 'صحيح — البكتيريا تستهلك الجلوكوز والالتهاب يرفع البروتين، معطياً هذا النمط البكتيري.' },
      { en: 'That reversed pattern argues against bacterial meningitis rather than for it.', ar: 'ذلك النمط المعكوس يحاجج ضد التهاب السحايا البكتيري بدل لصالحه.' },
      { en: 'Normal fluid would not fit an active bacterial infection of the meninges.', ar: 'سائل طبيعي لن يناسب عدوى بكتيرية نشطة للسحايا.' },
      { en: 'Blood alone suggests a traumatic tap or bleeding, not the bacterial pattern.', ar: 'الدم وحده يوحي ببزل رضحي أو نزيف، لا بالنمط البكتيري.' },
    ],
  },
  'q-L08-027-07': {
    vignette: { en: 'After a meningococcal case is confirmed, the team lists who needs preventive antibiotics.', ar: 'بعد تأكيد حالة مكورات سحائية، يدرج الفريق من يحتاج مضادات وقائية.' },
    optionRationales: [
      { en: 'A casual passer-by has no prolonged close exposure and needs no prophylaxis.', ar: 'عابر سبيل عادي لا تعرض قريب مطول لديه ولا يحتاج وقاية.' },
      { en: 'Correct — household members have prolonged close contact and are offered urgent prophylaxis.', ar: 'صحيح — أفراد المنزل لديهم تماس قريب مطول ويُعرض عليهم وقاية عاجلة.' },
      { en: 'A visitor elsewhere in the hospital lacks the close contact that defines risk.', ar: 'زائر في مكان آخر بالمستشفى يفتقر التماس القريب الذي يعرّف الخطر.' },
      { en: 'Distance without contact carries no meningococcal transmission risk.', ar: 'المسافة دون تماس لا تحمل خطر انتقال مكورات سحائية.' },
    ],
  },
  'q-L08-027-08': {
    vignette: { en: 'A febrile infant is irritable, with a bulging soft spot and an unusual cry.', ar: 'رضيع محموم سريع التهيج، مع يافوخ منتفخ وبكاء غير عادي.' },
    optionRationales: [
      { en: 'Sleeping well is reassuring and does not suggest meningitis in an infant.', ar: 'النوم جيداً مطمئن ولا يوحي بالتهاب سحايا في رضيع.' },
      { en: 'A hungry cry is normal infant behaviour, not a meningitis sign.', ar: 'بكاء الجوع سلوك رضيع طبيعي، لا علامة التهاب سحايا.' },
      { en: 'Correct — a bulging fontanelle with a high-pitched cry reflects raised pressure and meningeal infection.', ar: 'صحيح — يافوخ منتفخ مع بكاء عالي النبرة يعكس ضغطاً مرتفعاً وعدوى سحائية.' },
      { en: 'Smiling indicates a well, responsive infant rather than meningitis.', ar: 'الابتسام يشير لرضيع سليم مستجيب بدل التهاب سحايا.' },
    ],
  },
  'q-L08-027-09': {
    vignette: { en: 'A patient with meningitis winces at the ward lights and covers their ears.', ar: 'مريض بالتهاب سحايا يتألم من أضواء الجناح ويغطي أذنيه.' },
    optionRationales: [
      { en: 'Bright light and noise worsen photophobia and headache in meningitis.', ar: 'الضوء الساطع والضوضاء يسوءان رهاب الضوء والصداع في التهاب السحايا.' },
      { en: 'Crowding adds stimulation and infection exposure without helping recovery.', ar: 'الازدحام يضيف تنبيهاً وتعرض عدوى دون مساعدة الإفاقة.' },
      { en: 'Cold does not relieve meningeal pain and adds discomfort and shivering.', ar: 'البرد لا يخفف ألم السحايا ويضيف انزعاجاً ورعشة.' },
      { en: 'Correct — a dim, quiet environment eases photophobia and headache from meningeal inflammation.', ar: 'صحيح — بيئة خافتة هادئة تخفف رهاب الضوء والصداع من التهاب السحايا.' },
    ],
  },
  'q-L08-027-10': {
    vignette: { en: 'A drowsy patient with suspected meningitis is booked for lumbar puncture.', ar: 'مريض نعسان باشتباه التهاب سحايا محجوز لبزل قطني.' },
    optionRationales: [
      { en: 'Correct — reduced consciousness raises herniation risk, so imaging may precede the tap and antibiotics must not wait.', ar: 'صحيح — نقص الوعي يرفع خطر الانفتاق، فقد يسبق التصوير البزل ويجب ألا تنتظر المضادات.' },
      { en: 'Proceeding at once with depressed consciousness risks fatal brain herniation.', ar: 'المضي فوراً مع وعي منخفض يخاطر بانفتاق دماغ قاتل.' },
      { en: 'Withholding antibiotics while arranging procedures lets the infection advance unchecked.', ar: 'حجب المضادات أثناء ترتيب الإجراءات يدع العدوى تتقدم دون كبح.' },
      { en: 'Sedation further depresses consciousness and airway protection without solving the risk.', ar: 'التهدئة تخفض الوعي وحماية مجرى الهواء أكثر دون حل الخطر.' },
    ],
  },
  'q-L08-027-11': {
    vignette: { en: 'A patient with meningococcal sepsis becomes pale, cold and hypotensive.', ar: 'مريض بتسمم دم مكورات سحائية يصبح شاحباً بارداً منخفض الضغط.' },
    optionRationales: [
      { en: 'A lumbar puncture in shocked patients delays resuscitation and adds herniation risk.', ar: 'بزل قطني في مرضى مصدومين يؤخر الإنعاش ويضيف خطر انفتاق.' },
      { en: 'Correct — septic shock needs fluid resuscitation, antibiotics and escalation before any diagnostic tap.', ar: 'صحيح — الصدمة الإنتانية تحتاج إنعاش سوائل ومضادات وتصعيداً قبل أي بزل تشخيصي.' },
      { en: 'Observation alone watches shock deepen toward organ failure and death.', ar: 'الملاحظة وحدها تشاهد الصدمة تتعمق نحو فشل أعضاء وموت.' },
      { en: 'Oral fluids cannot resuscitate shock and risk aspiration in a deteriorating patient.', ar: 'السوائل الفموية لا تنعش الصدمة وتخاطر بالاستنشاق في مريض متدهور.' },
    ],
  },
  'q-L08-027-12': {
    vignette: { en: 'A parent asks how to protect their child after a meningococcal scare at school.', ar: 'والد يسأل كيف يحمي طفله بعد ذعر مكورات سحائية في المدرسة.' },
    optionRationales: [
      { en: 'Vaccines prevent meningococcal disease, so dismissing them removes real protection.', ar: 'اللقاحات تمنع مرض المكورات السحائية، فاستبعادها يزيل حماية حقيقية.' },
      { en: 'Antibiotics treat specific infections; they do not prevent all infections.', ar: 'المضادات تعالج عدوى محددة؛ لا تمنع كل العدوى.' },
      { en: 'Correct — keeping meningococcal vaccinations up to date is effective, evidence-based prevention.', ar: 'صحيح — إبقاء لقاحات المكورات السحائية محدثة وقاية فعالة قائمة على الدليل.' },
      { en: 'Avoiding doctors delays care and vaccination, increasing rather than reducing risk.', ar: 'تجنب الأطباء يؤخر الرعاية والتلقيح، مزوداً الخطر بدل تقليله.' },
    ],
  },
  // quiz-NV-L08-029 — Increased Intracranial Pressure: Recognition and Care
  'q-L08-029-01': {
    vignette: { en: 'A head-injured patient who was chatting now answers slowly and drifts off.', ar: 'مريض إصابة رأس كان يتحدث الآن يجيب ببطء ويغفو.' },
    optionRationales: [
      { en: 'Fever may accompany infection, but it is not the earliest sign of rising pressure.', ar: 'الحمى قد ترافق العدوى، لكنها ليست أبكر علامة ضغط صاعد.' },
      { en: 'Correct — falling consciousness is the most sensitive early sign as cortical function declines with pressure.', ar: 'صحيح — انخفاض الوعي أبكر علامة حساسة مع تدهور وظيفة القشرة بالضغط.' },
      { en: 'Rash does not reflect intracranial pressure change.', ar: 'الطفح لا يعكس تغير ضغط داخل الجمجمة.' },
      { en: 'Coughing can raise pressure, but it is not its early warning sign.', ar: 'السعال قد يرفع الضغط، لكنه ليس علامة تحذيره المبكرة.' },
    ],
  },
  'q-L08-029-02': {
    vignette: { en: 'The monitor shows arterial and intracranial pressures and the nurse calculates brain perfusion.', ar: 'الشاشة تظهر ضغطي الشريان وداخل الجمجمة والممرضة تحسب تروية الدماغ.' },
    optionRationales: [
      { en: 'Adding the pressures overstates perfusion; intracranial pressure opposes blood inflow.', ar: 'جمع الضغطين يبالغ في التروية؛ ضغط داخل الجمجمة يعارض تدفق الدم الداخل.' },
      { en: 'Intracranial pressure alone ignores the arterial pressure driving blood into the skull.', ar: 'ضغط داخل الجمجمة وحده يتجاهل ضغط الشريان الدافع للدم داخل الجمجمة.' },
      { en: 'Correct — cerebral perfusion pressure is mean arterial pressure minus intracranial pressure.', ar: 'صحيح — ضغط تروية الدماغ هو متوسط ضغط الشريان ناقص ضغط داخل الجمجمة.' },
      { en: 'Heart rate influences output but is not the perfusion pressure calculation.', ar: 'معدل القلب يؤثر في النتاج لكنه ليس حساب ضغط التروية.' },
    ],
  },
  'q-L08-029-03': {
    vignette: { en: 'A patient with raised intracranial pressure is positioned before the next observations.', ar: 'مريض بضغط داخل جمجمة مرتفع يُوضع قبل الملاحظات التالية.' },
    optionRationales: [
      { en: 'Lying flat impedes venous drainage from the head and can raise pressure further.', ar: 'الاستلقاء مسطحاً يعيق التصريف الوريدي من الرأس وقد يرفع الضغط أكثر.' },
      { en: 'Head-down positioning drives blood toward the skull and worsens pressure.', ar: 'وضع الرأس لأسفل يدفع الدم نحو الجمجمة ويسوء الضغط.' },
      { en: 'Sitting bolt upright with a flexed neck obstructs jugular drainage despite elevation.', ar: 'الجلوس منتصباً تماماً برقبة مثنية يسد التصريف الوداجي رغم الرفع.' },
      { en: 'Correct — raising the head of the bed to this angle promotes venous drainage and lowers pressure.', ar: 'صحيح — رفع رأس السرير لهذه الزاوية يعزز التصريف الوريدي ويخفض الضغط.' },
    ],
  },
  'q-L08-029-04': {
    vignette: { en: 'A prescribed infusion is prepared to draw water out of swollen brain tissue.', ar: 'تسريب موصوف يُحضّر لسحب الماء من نسيج دماغ متورم.' },
    optionRationales: [
      { en: 'Correct — mannitol is an osmotic agent that pulls water from brain tissue into the circulation.', ar: 'صحيح — المانيتول عامل أسموزي يسحب الماء من نسيج الدماغ إلى الدورة الدموية.' },
      { en: 'Aspirin affects platelets and pain, and bleeding risk makes it harmful here.', ar: 'الأسبرين يؤثر في الصفائح والألم، وخطر النزيف يجعله ضاراً هنا.' },
      { en: 'Insulin lowers glucose; it does not osmotically shrink brain tissue.', ar: 'الأنسولين يخفض الجلوكوز؛ لا يقلص نسيج الدماغ أسموزياً.' },
      { en: 'Heparin prevents clotting and could worsen intracranial bleeding.', ar: 'الهيبارين يمنع التجلط وقد يسوء نزيفاً داخل الجمجمة.' },
    ],
  },
  'q-L08-029-05': {
    vignette: { en: 'On pupil checks, one pupil is now wide and does not react to light.', ar: 'عند فحص الحدقتين، حدقة واحدة الآن واسعة ولا تتفاعل مع الضوء.' },
    optionRationales: [
      { en: 'Mild headache can occur early and does not signal imminent herniation.', ar: 'صداع خفيف قد يحدث مبكراً ولا يشير لانفتاق وشيك.' },
      { en: 'Correct — a unilateral dilated fixed pupil is late, signalling oculomotor compression and herniation risk.', ar: 'صحيح — حدقة متسعة ثابتة أحادية علامة متأخرة، تشير لانضغاط محرك العين وخطر انفتاق.' },
      { en: 'Nausea is an earlier, nonspecific symptom, not this late danger sign.', ar: 'الغثيان عرض أبكر غير محدد، لا علامة الخطر المتأخرة هذه.' },
      { en: 'Tiredness alone does not indicate brainstem compression.', ar: 'التعب وحده لا يشير لانضغاط جذع الدماغ.' },
    ],
  },
  'q-L08-029-06': {
    vignette: { en: 'Observations show rising blood pressure, a slowing pulse and irregular breathing.', ar: 'الملاحظات تظهر ضغط دم صاعداً ونبضاً متباطئاً وتنفساً غير منتظم.' },
    optionRationales: [
      { en: 'Low pressure with fast pulse suggests shock, the opposite pattern to Cushing’s response.', ar: 'ضغط منخفض مع نبض سريع يوحي بصدمة، النمط المعاكس لاستجابة كوشينغ.' },
      { en: 'Fever and rash point toward infection, not the brainstem pressure response.', ar: 'الحمى والطفح يشيران لعدوى، لا لاستجابة ضغط جذع الدماغ.' },
      { en: 'Correct — hypertension, bradycardia and irregular respiration form Cushing’s triad of critically raised pressure.', ar: 'صحيح — ارتفاع الضغط وبطء القلب والتنفس غير المنتظم يشكلون ثلاثي كوشينغ لضغط مرتفع حرج.' },
      { en: 'Fast breathing alone is not the triad and may have many other causes.', ar: 'التنفس السريع وحده ليس الثلاثي وقد له أسباب كثيرة أخرى.' },
    ],
  },
  'q-L08-029-07': {
    vignette: { en: 'A patient with raised pressure strains and coughs during personal care.', ar: 'مريض بضغط مرتفع يجهد ويسعل أثناء الرعاية الشخصية.' },
    optionRationales: [
      { en: 'Resting quietly reduces stimulation and helps keep pressure down.', ar: 'الراحة بهدوء تقلل التنبيه وتساعد إبقاء الضغط منخفضاً.' },
      { en: 'A quiet environment limits pressure spikes from agitation and stimulation.', ar: 'بيئة هادئة تحد قمم الضغط من الهياج والتنبيه.' },
      { en: 'Treating pain prevents agitation-driven rises in intracranial pressure.', ar: 'علاج الألم يمنع ارتفاعات ضغط داخل الجمجمة المدفوعة بالهياج.' },
      { en: 'Correct — coughing and straining raise intrathoracic pressure, which transmits to the skull.', ar: 'صحيح — السعال والإجهاد يرفعان ضغط داخل الصدر، الذي ينتقل للجمجمة.' },
    ],
  },
  'q-L08-029-08': {
    vignette: { en: 'Hypertonic saline is infusing for raised pressure and bloods are sent regularly.', ar: 'محلول ملحي مفرط التوتر يتسرب لضغط مرتفع ودم يُرسل بانتظام.' },
    optionRationales: [
      { en: 'Correct — serum sodium must be tracked closely because rapid shifts themselves injure the brain.', ar: 'صحيح — صوديوم المصل يجب تتبعه عن قرب لأن التحولات السريعة نفسها تصيب الدماغ.' },
      { en: 'Calcium is not the electrolyte this therapy directly loads or shifts.', ar: 'الكالسيوم ليس الشاردة التي يحمّلها هذا العلاج أو يحولها مباشرة.' },
      { en: 'Cholesterol has no role in monitoring hypertonic saline safety.', ar: 'الكوليسترول لا دور له في مراقبة سلامة المحلول مفرط التوتر.' },
      { en: 'Thyroid testing does not monitor the immediate risks of this infusion.', ar: 'فحص الغدة الدرقية لا يراقب المخاطر الفورية لهذا التسريب.' },
    ],
  },
  'q-L08-029-09': {
    vignette: { en: 'The nurse checks the neck position and tube ties of a ventilated head-injured patient.', ar: 'الممرضة تفحص وضع الرقبة وربطات الأنبوب لمريض إصابة رأس مهوّى.' },
    optionRationales: [
      { en: 'Tight ties compress jugular veins and obstruct drainage from the head.', ar: 'الربطات الضيقة تضغط الأوردة الوداجية وتسد التصريف من الرأس.' },
      { en: 'Correct — a neutral neck with loose ties keeps jugular drainage unobstructed and pressure lower.', ar: 'صحيح — رقبة محايدة بربطات مرتخية تبقي التصريف الوداجي غير مسدود والضغط أدنى.' },
      { en: 'Flexing the neck kinks venous drainage and raises intracranial pressure.', ar: 'ثني الرقبة يلوي التصريف الوريدي ويرفع ضغط داخل الجمجمة.' },
      { en: 'Lying flat removes the gravity assistance that head elevation provides.', ar: 'الاستلقاء مسطحاً يزيل مساعدة الجاذبية التي يوفرها رفع الرأس.' },
    ],
  },
  'q-L08-029-10': {
    vignette: { en: 'Repeat pupil checks show one pupil suddenly much larger and sluggish.', ar: 'فحوص حدقة متكررة تظهر حدقة واحدة فجأة أكبر بكثير وبطيئة.' },
    optionRationales: [
      { en: 'Recording without acting wastes the warning window before herniation.', ar: 'التسجيل دون تصرف يهدر نافذة التحذير قبل الانفتاق.' },
      { en: 'Waiting an hour allows compression to progress to irreversible injury.', ar: 'انتظار ساعة يدع الانضغاط يتقدم لإصابة لا رجعة فيها.' },
      { en: 'Correct — rapid pupil change signals impending herniation and needs immediate escalation.', ar: 'صحيح — تغير حدقة سريع يشير لانفتاق وشيك ويحتاج تصعيداً فورياً.' },
      { en: 'Oral fluids risk aspiration and do nothing for rising pressure.', ar: 'السوائل الفموية تخاطر بالاستنشاق ولا تفعل شيئاً لضغط صاعد.' },
    ],
  },
  'q-L08-029-11': {
    vignette: { en: 'A patient receiving mannitol makes very little urine and osmolality keeps climbing.', ar: 'مريض يتلقى مانيتول ينتج بولاً قليلاً جداً والأسمولية تستمر بالصعود.' },
    optionRationales: [
      { en: 'More mannitol deepens renal injury when the kidneys are already failing to clear it.', ar: 'مزيد من المانيتول يعمق إصابة الكلى عندما تفشل الكليتان أصلاً في تصفيته.' },
      { en: 'Ignoring oliguria with rising osmolality misses evolving kidney injury.', ar: 'تجاهل قلة البول مع أسمولية صاعدة يفوّت إصابة كلى متطورة.' },
      { en: 'A fluid bolus is a prescriber decision here, not a substitute for reporting these results.', ar: 'دفعة سوائل قرار واصف هنا، لا بديل عن إبلاغ هذه النتائج.' },
      { en: 'Correct — report promptly and expect the dose held, because mannitol can injure kidneys at high osmolality.', ar: 'صحيح — أبلغ بسرعة وتوقع إيقاف الجرعة، لأن المانيتول قد يصيب الكليتين عند أسمولية عالية.' },
    ],
  },
  'q-L08-029-12': {
    vignette: { en: 'In a pressure crisis, the ventilator is briefly adjusted under critical care direction.', ar: 'في أزمة ضغط، يُعدّل جهاز التنفس لفترة قصيرة بتوجيه رعاية حرجة.' },
    optionRationales: [
      { en: 'Correct — mild hypocapnia constricts cerebral vessels and briefly lowers pressure, though prolonged use risks ischaemia.', ar: 'صحيح — نقص ثاني أكسيد الكربون الخفيف يقبض أوعية الدماغ ويخفض الضغط لفترة قصيرة، رغم أن الاستخدام المطول يخاطر بالإقفار.' },
      { en: 'Severe hypercapnia dilates cerebral vessels and raises intracranial pressure further.', ar: 'فرط ثاني أكسيد الكربون الشديد يوسع أوعية الدماغ ويرفع ضغط داخل الجمجمة أكثر.' },
      { en: 'Hypoxia injures the brain and also vasodilates, worsening pressure.', ar: 'نقص الأكسجة يصيب الدماغ ويوسع الأوعية أيضاً، مسوءاً الضغط.' },
      { en: 'Stopping ventilation causes hypoxia and hypercapnia, both dangerous here.', ar: 'إيقاف التهوية يسبب نقص أكسجة وفرط ثاني أكسيد كربون، كلاهما خطير هنا.' },
    ],
  },
  // quiz-NV-L08-042 — Endocrine Emergencies: Thyroid Storm and Myxedema Coma
  'q-L08-042-01': {
    vignette: { en: 'A patient with uncontrolled hyperthyroidism becomes febrile, racing-hearted and agitated after infection.', ar: 'مريض بفرط درقية غير مضبوط يصبح محموماً متسارع القلب ومهتاجاً بعد عدوى.' },
    optionRationales: [
      { en: 'Low temperature belongs to severe hypothyroidism, the opposite emergency.', ar: 'حرارة منخفضة تنتمي لقصور درقية شديد، الطارئة المعاكسة.' },
      { en: 'A slow pulse reflects slowed metabolism, not thyroid storm hypermetabolism.', ar: 'نبض بطيء يعكس أيضاً متباطئاً، لا فرط أيض عاصفة درقية.' },
      { en: 'Correct — extreme hypermetabolism drives high fever and tachycardia in thyroid storm.', ar: 'صحيح — فرط أيض شديد يقود حمى عالية وتسارع قلب في العاصفة الدرقية.' },
      { en: 'Drowsiness alone fits myxoedema coma better than storm, where agitation predominates.', ar: 'النعاس وحده يناسب غيبوبة الوذمة المخاطية أفضل من العاصفة، حيث يسود الهياج.' },
    ],
  },
  'q-L08-042-02': {
    vignette: { en: 'An older patient with untreated hypothyroidism is found cold, slow-pulsed and barely rousable.', ar: 'مريض مسن بقصور درقية غير معالج يُوجد بارداً بطيء النبض وبالكاد يستيقظ.' },
    optionRationales: [
      { en: 'Fever suggests infection or storm; myxoedema coma characteristically cools the body.', ar: 'الحمى توحي بعدوى أو عاصفة؛ غيبوبة الوذمة المخاطية تبرد الجسم مميزاً.' },
      { en: 'A fast pulse is a hyperthyroid feature, opposite to this slowed state.', ar: 'نبض سريع سمة فرط درقية، معاكس لهذه الحالة المتباطئة.' },
      { en: 'Agitation fits thyroid storm, while myxoedema coma depresses consciousness.', ar: 'الهياج يناسب العاصفة الدرقية، بينما غيبوبة الوذمة المخاطية تخفض الوعي.' },
      { en: 'Correct — severe hypothyroidism slows metabolism, producing hypothermia and bradycardia.', ar: 'صحيح — قصور درقية شديد يبطئ الأيض، منتجاً انخفاض حرارة وبطء قلب.' },
    ],
  },
  'q-L08-042-03': {
    vignette: { en: 'Fever treatment is chosen for a patient in thyroid storm.', ar: 'يُختار علاج حمى لمريض في عاصفة درقية.' },
    optionRationales: [
      { en: 'Correct — aspirin displaces thyroid hormone from binding proteins, raising free hormone and worsening storm.', ar: 'صحيح — الأسبرين يزيح هرمون الدرقية من بروتينات الربط، رافعاً الهرمون الحر ومسوءاً العاصفة.' },
      { en: 'Paracetamol lowers fever without displacing thyroid hormone and is the safer choice.', ar: 'الباراسيتامول يخفض الحمى دون إزاحة هرمون الدرقية وهو الخيار الأكثر أماناً.' },
      { en: 'External cooling supports temperature control alongside drug therapy.', ar: 'التبريد الخارجي يدعم ضبط الحرارة بجانب العلاج الدوائي.' },
      { en: 'Intravenous fluids replace losses from fever and hypermetabolism.', ar: 'السوائل الوريدية تعوض خسائر الحمى وفرط الأيض.' },
    ],
  },
  'q-L08-042-04': {
    vignette: { en: 'A storm patient’s heart races with tremor and sweating despite cooling and fluids.', ar: 'قلب مريض عاصفة يتسارع مع رعشة وتعرق رغم التبريد والسوائل.' },
    optionRationales: [
      { en: 'A diuretic removes fluid but does not block adrenergic drive or slow the heart this way.', ar: 'مدر بول يزيل سائلاً لكنه لا يحجب الدافع الأدريناليني أو يبطئ القلب بهذه الطريقة.' },
      { en: 'Correct — propranolol blocks adrenergic symptoms, slows heart rate and reduces hormone conversion.', ar: 'صحيح — البروبرانولول يحجب الأعراض الأدرينالينية ويبطئ معدل القلب ويقلل تحويل الهرمون.' },
      { en: 'Insulin treats glucose, not the adrenergic storm driving tachycardia.', ar: 'الأنسولين يعالج الجلوكوز، لا العاصفة الأدرينالينية القائدة لتسارع القلب.' },
      { en: 'Atropine speeds the heart further, the opposite of what storm needs.', ar: 'الأتروبين يسرع القلب أكثر، عكس ما تحتاجه العاصفة.' },
    ],
  },
  'q-L08-042-05': {
    vignette: { en: 'Blankets are applied to a hypothermic myxoedema patient rather than rapid active heating.', ar: 'تُطبق بطانيات على مريض وذمة مخاطية منخفض الحرارة بدل تسخين نشط سريع.' },
    optionRationales: [
      { en: 'Gradual warming aims to restore temperature, not overshoot into fever.', ar: 'التدفئة التدريجية تهدف استعادة الحرارة، لا تجاوزها لحمى.' },
      { en: 'Cough is not the haemodynamic danger that slow rewarming avoids.', ar: 'السعال ليس الخطر الدموي الذي تتجنبه إعادة التدفئة البطيئة.' },
      { en: 'Correct — rapid warming vasodilates a hypotensive circulation and can collapse blood pressure.', ar: 'صحيح — التدفئة السريعة توسع أوعية دورة منخفضة الضغط وقد تنهار ضغط الدم.' },
      { en: 'Rash is not the reason rewarming must be gradual in this emergency.', ar: 'الطفح ليس سبب وجوب تدريج إعادة التدفئة في هذه الطارئة.' },
    ],
  },
  'q-L08-042-06': {
    vignette: { en: 'A drowsy myxoedema patient is reviewed for medicines that could worsen breathing.', ar: 'مريض وذمة مخاطية نعسان يُراجع لأدوية قد تسوء التنفس.' },
    optionRationales: [
      { en: 'Hydrocortisone covers possible adrenal insufficiency and is part of treatment.', ar: 'الهيدروكورتيزون يغطي قصور كظر محتملاً وهو جزء من العلاج.' },
      { en: 'Levothyroxine replaces the missing hormone at the root of the emergency.', ar: 'الليفوثيروكسين يعوض الهرمون المفقود في جذر الطارئة.' },
      { en: 'Oxygen supports hypoventilation and is not a medicine to avoid here.', ar: 'الأكسجين يدعم نقص التهوية وليس دواءً يُتجنب هنا.' },
      { en: 'Correct — sedatives and opioids further depress breathing and consciousness in myxoedema coma.', ar: 'صحيح — المهدئات والأفيونات تخفض التنفس والوعي أكثر في غيبوبة الوذمة المخاطية.' },
    ],
  },
  'q-L08-042-07': {
    vignette: { en: 'A patient with untreated hyperthyroidism deteriorates sharply during a chest infection.', ar: 'مريض بفرط درقية غير معالج يتدهور بشدة أثناء عدوى صدر.' },
    optionRationales: [
      { en: 'Correct — infection or surgery stresses uncontrolled hyperthyroidism into thyroid storm.', ar: 'صحيح — العدوى أو الجراحة تجهد فرط درقية غير مضبوط إلى عاصفة درقية.' },
      { en: 'Ordinary exercise does not precipitate storm in this characteristic way.', ar: 'تمرين عادي لا يثير عاصفة بهذه الطريقة المميزة.' },
      { en: 'Sleep is restorative and not a recognised storm trigger.', ar: 'النوم مرمم وليس محفز عاصفة معروفاً.' },
      { en: 'A light meal does not supply the physiological stress that triggers storm.', ar: 'وجبة خفيفة لا توفر الإجهاد الفسيولوجي الذي يثير العاصفة.' },
    ],
  },
  'q-L08-042-08': {
    vignette: { en: 'Blood results return for a cold, bradycardic, barely rousable patient.', ar: 'تعود نتائج دم لمريض بارد بطيء القلب بالكاد يستيقظ.' },
    optionRationales: [
      { en: 'That pattern is hyperthyroidism, the opposite gland state to myxoedema coma.', ar: 'ذلك النمط فرط درقية، حالة الغدة المعاكسة لغيبوبة الوذمة المخاطية.' },
      { en: 'Correct — primary hypothyroidism shows low free thyroxine, high stimulating hormone and dilutional low sodium.', ar: 'صحيح — قصور درقية أولي يظهر ثيروكسيناً حراً منخفضاً وهرموناً منبهاً عالياً وصوديوماً منخفضاً تخفيفياً.' },
      { en: 'High sodium is not the electrolyte pattern of myxoedema coma.', ar: 'صوديوم عالٍ ليس نمط شاردة غيبوبة الوذمة المخاطية.' },
      { en: 'High calcium points to parathyroid problems, not this thyroid emergency.', ar: 'كالسيوم عالٍ يشير لمشاكل جار درقية، لا لهذه الطارئة الدرقية.' },
    ],
  },
  'q-L08-042-09': {
    vignette: { en: 'Steroids are prescribed in both thyroid storm and myxoedema coma care.', ar: 'تُوصف الستيرويدات في رعاية العاصفة الدرقية وغيبوبة الوذمة المخاطية معاً.' },
    optionRationales: [
      { en: 'Steroids are not given as fever treatment in either emergency.', ar: 'الستيرويدات لا تُعطى علاج حمى في أي من الطارئتين.' },
      { en: 'Lowering sodium is not their purpose; sodium is already low in myxoedema.', ar: 'خفض الصوديوم ليس غرضها؛ الصوديوم منخفض أصلاً في الوذمة المخاطية.' },
      { en: 'Correct — adrenal reserve may be inadequate under this stress, so cortisol cover protects against crisis.', ar: 'صحيح — احتياطي الكظر قد يكون غير كافٍ تحت هذا الإجهاد، فتغطية الكورتيزول تحمي من أزمة.' },
      { en: 'Diuresis is not the reason steroids are included in either protocol.', ar: 'إدرار البول ليس سبب إدراج الستيرويدات في أي بروتوكول.' },
    ],
  },
  'q-L08-042-10': {
    vignette: { en: 'A myxoedema patient is profoundly cold with low glucose and shallow breathing.', ar: 'مريض وذمة مخاطية بارد بشدة مع جلوكوز منخفض وتنفس ضحل.' },
    optionRationales: [
      { en: 'Active rapid heating vasodilates and can collapse the blood pressure.', ar: 'التسخين النشط السريع يوسع الأوعية وقد ينهار ضغط الدم.' },
      { en: 'An oral snack risks aspiration in a patient with depressed consciousness.', ar: 'وجبة خفيفة فموية تخاطر بالاستنشاق في مريض بوعي منخفض.' },
      { en: 'Sedation further depresses breathing and consciousness in this emergency.', ar: 'التهدئة تخفض التنفس والوعي أكثر في هذه الطارئة.' },
      { en: 'Correct — support the airway, correct glucose intravenously and rewarm passively and gradually.', ar: 'صحيح — ادعم مجرى الهواء وصحح الجلوكوز وريدياً وأعد التدفئة سلبياً وتدريجياً.' },
    ],
  },
  'q-L08-042-11': {
    vignette: { en: 'After thyroid surgery, a patient becomes febrile, agitated and markedly tachycardic.', ar: 'بعد جراحة درقية، يصبح مريض محموماً مهتاجاً ومتسارع القلب بوضوح.' },
    optionRationales: [
      { en: 'Correct — fever, tachycardia and agitation after thyroid surgery signal suspected thyroid storm needing urgent escalation.', ar: 'صحيح — حمى وتسارع قلب وهياج بعد جراحة درقية يشيران لاشتباه عاصفة درقية تحتاج تصعيداً عاجلاً.' },
      { en: 'Aspirin frees more thyroid hormone and worsens the storm.', ar: 'الأسبرين يحرر مزيداً من هرمون الدرقية ويسوء العاصفة.' },
      { en: 'A sedative alone masks agitation without treating the hypermetabolic emergency.', ar: 'مهدئ وحده يخفي الهياج دون علاج الطارئة فرط الأيض.' },
      { en: 'Reassurance delays life-saving treatment in a deteriorating patient.', ar: 'الطمأنة تؤخر علاجاً منقذاً للحياة في مريض متدهور.' },
    ],
  },
  'q-L08-042-12': {
    vignette: { en: 'The storm protocol sequences antithyroid drug first and iodine afterwards.', ar: 'بروتوكول العاصفة يرتب دواء مضاد الدرقية أولاً واليود بعده.' },
    optionRationales: [
      { en: 'Iodine is not given to produce diuresis in thyroid storm.', ar: 'اليود لا يُعطى لإنتاج إدرار بول في العاصفة الدرقية.' },
      { en: 'Correct — blocking synthesis first stops iodine becoming substrate for yet more hormone.', ar: 'صحيح — حجب التصنيع أولاً يوقف اليود عن أن يصبح ركيزة لهرمون أكثر.' },
      { en: 'Iodine blocks hormone release; fever is treated by other measures.', ar: 'اليود يحجب إطلاق الهرمون؛ الحمى تُعالج بتدابير أخرى.' },
      { en: 'Raising stimulating hormone is not the aim and would not help storm.', ar: 'رفع الهرمون المنبه ليس الهدف ولن يساعد العاصفة.' },
    ],
  },
};
