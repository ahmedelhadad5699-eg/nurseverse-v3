/**
 * Batch 25B question depth — quiz-NV-L14-009, quiz-NV-L14-010,
 * quiz-NV-L14-011, quiz-NV-L14-013, quiz-NV-L14-014 and quiz-NV-L08-020.
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the local protocol and the prescriber.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH25B_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  "q-L14-009-01": {
    vignette: { en: "A collapsed patient has chaotic ventricular activity and no pulse, so the defibrillator is charged.", ar: "مريض منهار لديه نشاط بطيني فوضوي وبلا نبض، فيُشحن جهاز إزالة الرجفان." },
    optionRationales: [
      { en: "Pacing or stimulation to speed the heart is different; in VF there is no organised beat to speed up.", ar: "التحفيز لتسريع القلب مختلف؛ ففي الرجفان البطيني لا توجد نبضة منظمة لتسريعها." },
      { en: "Correct — the shock depolarises enough myocardium at once to stop chaotic activity and let natural pacemakers resume.", ar: "صحيح — الصدمة تزيل استقطاب عضلة كافية دفعة واحدة لوقف الفوضى وترك المنظمات الطبيعية تستأنف." },
      { en: "Blood pressure may return if an organised rhythm and output resume, but raising pressure is not how the shock works.", ar: "قد يعود ضغط الدم إن استؤنف نظم منظم وناتج، لكن رفع الضغط ليس آلية عمل الصدمة." },
      { en: "Airway opening and ventilation remain essential in arrest, but the shock itself does not open the airway.", ar: "فتح مجرى الهواء والتهوية أساسيان في التوقف، لكن الصدمة نفسها لا تفتح مجرى الهواء." },
    ],
  },
  "q-L14-009-02": {
    vignette: { en: "The team prepares a first biphasic shock for an adult in ventricular fibrillation.", ar: "الفريق يجهز أول صدمة ثنائية الطور لبالغ في رجفان بطيني." },
    optionRationales: [
      { en: "That low range is below the usual adult biphasic starting energy and risks an ineffective first shock.", ar: "هذا المدى المنخفض دون طاقة بدء البالغ ثنائية الطور المعتادة ويهدد بصدمة أولى غير فعالة." },
      { en: "Correct — this is the typical adult biphasic starting range, always checked against the specific device guidance.", ar: "صحيح — هذا مدى بدء البالغ ثنائي الطور النموذجي، ويُتحقق دائماً من إرشاد الجهاز المحدد." },
      { en: "That fixed high energy belongs to older monophasic practice, not every modern biphasic device.", ar: "تلك الطاقة العالية الثابتة تخص ممارسة أحادية الطور القديمة لا كل جهاز ثنائي الطور حديث." },
      { en: "Excessive energy is not a standard adult setting and adds myocardial injury without improving the plan.", ar: "طاقة مفرطة ليست إعداداً قياسياً للبالغ وتضيف إصابة عضلية دون تحسين الخطة." },
    ],
  },
  "q-L14-009-03": {
    vignette: { en: "The monitor shows one of several rhythms during arrest and the team decides whether to shock.", ar: "الشاشة تظهر أحد نظم عدة أثناء التوقف والفريق يقرر هل يصدم." },
    optionRationales: [
      { en: "Ventricular fibrillation is a shockable rhythm; prompt defibrillation is its definitive electrical treatment.", ar: "الرجفان البطيني نظم قابل للصدم؛ وإزالة الرجفان الفورية علاجه الكهربائي الحاسم." },
      { en: "Correct — asystole has no electrical activity to reset, so compressions, adrenaline and cause treatment are used instead.", ar: "صحيح — اللانظمية بلا نشاط كهربائي لإعادة ضبطه، فتُستخدم الضغطات والأدرينالين وعلاج السبب بدلاً." },
      { en: "Pulseless ventricular tachycardia is shockable because organised ventricular activity produces no output.", ar: "تسرع البطين بلا نبض قابل للصدم لأن نشاطاً بطينياً منظماً لا ينتج ناتجاً." },
      { en: "Coarse VF still represents chaotic ventricular activity and should be defibrillated without delay.", ar: "الرجفان البطيني الخشن ما زال نشاطاً بطينياً فوضوياً ويجب إزالة رجفانه بلا تأخير." },
    ],
  },
  "q-L14-009-04": {
    vignette: { en: "Pads are on, the defibrillator is charged, and several staff are around the bed.", ar: "الأقطاب موضوعة والجهاز مشحون وعدة عاملين حول السرير." },
    optionRationales: [
      { en: "Rescue breaths do not make the shock safe and must not delay a ready shock or replace the safety check.", ar: "أنفاس الإنقاذ لا تجعل الصدمة آمنة ويجب ألا تؤخر صدمة جاهزة أو تحل محل فحص الأمان." },
      { en: "Correct — a clear announcement and visual check that nobody touches patient or bed prevents shocking a rescuer.", ar: "صحيح — إعلان واضح وفحص بصري أن لا أحد يلمس المريض أو السرير يمنع صدم منقذ." },
      { en: "A prolonged pulse check delays shock and compressions; rhythm and safety are the immediate checks here.", ar: "فحص نبض مطول يؤخر الصدمة والضغطات؛ النظم والأمان هما الفحصان الفوريان هنا." },
      { en: "Oxygen flow does not protect staff and oxygen equipment should be moved clear of the chest.", ar: "تدفق الأكسجين لا يحمي العاملين ويجب إبعاد معدات الأكسجين عن الصدر." },
    ],
  },
  "q-L14-009-05": {
    vignette: { en: "An oxygen mask is lying close to the chest pads as the team prepares to shock.", ar: "قناع أكسجين قريب من أقطاب الصدر بينما يجهز الفريق للصدم." },
    optionRationales: [
      { en: "Oxygen held on the chest enriches the field around pads and increases fire risk during discharge.", ar: "أكسجين مثبت على الصدر يغني المجال حول الأقطاب ويزيد خطر الحريق أثناء التفريغ." },
      { en: "Correct — moving oxygen delivery away from the chest reduces the chance of sparks igniting material nearby.", ar: "صحيح — إبعاد توصيل الأكسجين عن الصدر يقلل فرصة إشعال الشرر لمواد قريبة." },
      { en: "Maximum flow worsens oxygen enrichment near the pads and does not improve shock safety.", ar: "تدفق أقصى يسوء إغناء الأكسجين قرب الأقطاب ولا يحسن أمان الصدمة." },
      { en: "Oxygen is still needed in arrest care; it is repositioned for the shock, not abandoned permanently.", ar: "الأكسجين ما زال مطلوباً في رعاية التوقف؛ يعاد وضعه للصدمة ولا يُترك نهائياً." },
    ],
  },
  "q-L14-009-06": {
    vignette: { en: "A shock has just been delivered and the compressor is ready at the bedside.", ar: "أُعطيت صدمة للتو والضاغط جاهز بجانب السرير." },
    optionRationales: [
      { en: "Immediate rhythm analysis creates a long hands-off pause before the stunned myocardium can generate output.", ar: "تحليل نظم فوري يخلق توقفاً طويلاً بلا يدين قبل أن تولد العضلة المذهولة ناتجاً." },
      { en: "Correct — compressions resume at once for a full cycle to perfuse heart and brain while rhythm recovers.", ar: "صحيح — تستأنف الضغطات فوراً لدورة كاملة لإرواء القلب والدماغ بينما يتعافى النظم." },
      { en: "Pupils do not guide the immediate post-shock action and checking them wastes perfusion time.", ar: "الحدقات لا توجه إجراء ما بعد الصدمة الفوري وفحصها يهدر وقت الإرواء." },
      { en: "Antiarrhythmic timing follows the arrest algorithm and shock count; it is not the immediate universal step.", ar: "توقيت مضاد اضطراب النظم يتبع خوارزمية التوقف وعدد الصدمات؛ ليس الخطوة الفورية العامة." },
    ],
  },
  "q-L14-009-07": {
    vignette: { en: "A pulse returns after defibrillation and the team titrates oxygen while monitoring closely.", ar: "يعود نبض بعد إزالة الرجفان والفريق يضبط الأكسجين مع مراقبة قريبة." },
    optionRationales: [
      { en: "Prolonged maximal oxygen risks hyperoxia, which can worsen brain injury after circulation returns.", ar: "أكسجين أقصى مطول يهدد بفرط أكسجة قد يسوء إصابة الدماغ بعد عودة الدوران." },
      { en: "Correct — a normal saturation target avoids both hypoxia and hyperoxia in the vulnerable post-arrest period.", ar: "صحيح — هدف تشبع طبيعي يتجنب نقص الأكسجين وفرطه في فترة ما بعد التوقف الحساسة." },
      { en: "That lower range risks hypoxia for most post-arrest patients unless a specific protocol says otherwise.", ar: "ذلك المدى الأدنى يهدد بنقص أكسجة لمعظم مرضى ما بعد التوقف ما لم يقل بروتوكول محدد غير ذلك." },
      { en: "Uncontrolled oxygen ignores evidence that both extremes harm recovery and need active titration.", ar: "أكسجين غير مضبوط يتجاهل أدلة أن الطرفين يضران التعافي ويحتاجان ضبطاً نشطاً." },
    ],
  },
  "q-L14-009-08": {
    vignette: { en: "A man pulled from water is in VF and his chest and the floor are wet.", ar: "رجل أُخرج من الماء في رجفان بطيني وصدره والأرض مبللان." },
    optionRationales: [
      { en: "Shocking through water can divert current, fail the patient and endanger everyone touching the wet area.", ar: "الصدم عبر الماء قد يصرف التيار ويفشل المريض ويعرض كل من يلمس المنطقة المبللة للخطر." },
      { en: "Correct — moving him clear and drying the chest makes pad contact and current delivery safer and effective.", ar: "صحيح — نقله بعيداً وتجفيف الصدر يجعل تلامس الأقطاب وتوصيل التيار أكثر أماناً وفعالية." },
      { en: "Waiting for natural drying wastes the minutes when defibrillation is most likely to succeed.", ar: "انتظار الجفاف الطبيعي يهدر الدقائق التي يرجح فيها نجاح إزالة الرجفان أكثر." },
      { en: "Compressions continue during preparation, but deliberately delaying a ready shock for many cycles harms outcome.", ar: "تستمر الضغطات أثناء التحضير، لكن تأخير صدمة جاهزة عمداً لدورات كثيرة يضر النتيجة." },
    ],
  },
  "q-L14-009-09": {
    vignette: { en: "A patient in VF has a visible implanted pacemaker generator under the clavicle.", ar: "مريض في رجفان بطيني لديه مولد ناظم مزروع ظاهر تحت الترقوة." },
    optionRationales: [
      { en: "An implanted device is not a reason to withhold lifesaving defibrillation from a shockable arrest.", ar: "جهاز مزروع ليس سبباً لحجب إزالة رجفان منقذة للحياة عن توقف قابل للصدم." },
      { en: "Correct — pads are placed clear of the generator where possible and device function is checked after the event.", ar: "صحيح — توضع الأقطاب بعيداً عن المولد حيث أمكن ويُفحص عمل الجهاز بعد الحدث." },
      { en: "Halving energy is not standard and may make the shock ineffective; pad position is the adjustment.", ar: "تنصيف الطاقة ليس قياسياً وقد يجعل الصدمة غير فعالة؛ وضع الأقطاب هو التعديل." },
      { en: "Removing an implanted device during arrest is impossible in the timeframe and would delay treatment.", ar: "إزالة جهاز مزروع أثناء التوقف مستحيلة في الإطار الزمني وستؤخر العلاج." },
    ],
  },
  "q-L14-009-10": {
    vignette: { en: "Circulation has returned after a shock and the team plans immediate investigations.", ar: "عاد الدوران بعد صدمة والفريق يخطط لفحوص فورية." },
    optionRationales: [
      { en: "Chest imaging may help later, but alone it misses ischaemia and the electrical cause of arrest.", ar: "تصوير الصدر قد يساعد لاحقاً، لكنه وحده يفوّت الإقفار والسبب الكهربائي للتوقف." },
      { en: "Correct — a full ECG plus cause investigation guides reperfusion, rhythm care and prevention of recurrence.", ar: "صحيح — تخطيط كامل مع تحقيق في السبب يوجه إعادة التروية ورعاية النظم ومنع التكرار." },
      { en: "Cultures matter only if infection is suspected and never replace cardiac assessment after arrest.", ar: "المزارع تهم فقط إن اشتبهت عدوى ولا تحل أبداً محل تقييم القلب بعد التوقف." },
      { en: "Abdominal imaging is not a routine essential post-shock test without a specific abdominal concern.", ar: "تصوير البطن ليس فحصاً أساسياً روتينياً بعد الصدمة بلا قلق بطني محدد." },
    ],
  },
  "q-L14-009-11": {
    vignette: { en: "A patient arrests in a cramped bathroom where the team can barely fit around him.", ar: "يتوقف قلب مريض في حمام ضيق بالكاد يتسع الفريق حوله." },
    optionRationales: [
      { en: "Ignoring space completely can make compressions, pad placement and rescuer safety impossible to do well.", ar: "تجاهل المساحة تماماً قد يجعل الضغطات ووضع الأقطاب وأمان المنقذين مستحيلة الأداء جيداً." },
      { en: "Correct — a quick move to a workable safe surface is ideal, but treatment must not wait if moving is slow.", ar: "صحيح — نقل سريع لسطح آمن قابل للعمل مثالي، لكن العلاج يجب ألا ينتظر إن كان النقل بطيئاً." },
      { en: "Waiting for equipment while doing nothing loses perfusion and the best window for defibrillation.", ar: "انتظار معدات مع عدم فعل شيء يفقد الإرواء وأفضل نافذة لإزالة الرجفان." },
      { en: "Drugs do not replace compressions and timely shock for a shockable rhythm in a confined space.", ar: "الأدوية لا تحل محل الضغطات وصدمة في وقتها لنظم قابل للصدم في مكان ضيق." },
    ],
  },
  "q-L14-009-12": {
    vignette: { en: "A ward nurse finds a collapsed patient and an AED is brought to the bedside.", ar: "ممرضة جناح تجد مريضاً منهاراً ويُحضر جهاز آلي لجانب السرير." },
    optionRationales: [
      { en: "AEDs are designed for trained responders broadly; restricting pad placement to doctors delays shock.", ar: "الأجهزة الآلية مصممة لمستجيبين مدربين عموماً؛ وحصر وضع الأقطاب بالأطباء يؤخر الصدمة." },
      { en: "Correct — a trained nurse applies pads in the shown positions and follows prompts while CPR continues.", ar: "صحيح — ممرضة مدربة تضع الأقطاب في المواضع المبينة وتتبع الإرشادات بينما يستمر الإنعاش." },
      { en: "The device stays on to analyse and prompt; switching it off removes guidance and delays treatment.", ar: "يبقى الجهاز يعمل للتحليل والإرشاد؛ وإيقافه يزيل التوجيه ويؤخر العلاج." },
      { en: "Pad position matters because current must cross the heart; random placement can make shocks ineffective.", ar: "موضع الأقطاب مهم لأن التيار يجب أن يعبر القلب؛ ووضع عشوائي قد يجعل الصدمات غير فعالة." },
    ],
  },
  "q-L14-010-01": {
    vignette: { en: "A monitor alarm shows an abnormal rhythm and the nurse looks at the patient first.", ar: "إنذار شاشة يظهر نظماً غير طبيعي والممرضة تنظر للمريض أولاً." },
    optionRationales: [
      { en: "Axis is a later interpretation detail and never decides whether the patient needs immediate treatment.", ar: "المحور تفصيل تفسير لاحق ولا يقرر أبداً هل يحتاج المريض علاجاً فورياً." },
      { en: "Correct — stability decides urgency: unstable rhythms need immediate treatment while stable ones allow interpretation.", ar: "صحيح — الاستقرار يقرر الإلحاح: نظم غير مستقر يحتاج علاجاً فورياً بينما المستقر يسمح بالتفسير." },
      { en: "QT measurement matters for drug and arrhythmia risk, but after checking perfusion and symptoms.", ar: "قياس QT يهم لخطر الدواء واضطراب النظم، لكن بعد فحص الإرواء والأعراض." },
      { en: "ST change is important, yet a collapsing patient is treated before detailed segment analysis.", ar: "تغير ST مهم، لكن مريضاً منهاراً يعالج قبل تحليل مقطع مفصل." },
    ],
  },
  "q-L14-010-02": {
    vignette: { en: "A regular ECG rhythm is measured between consecutive R waves on the tracing.", ar: "يُقاس نظم تخطيط منتظم بين موجتي R متتاليتين على الرسم." },
    optionRationales: [
      { en: "That rate would need a wider R-to-R gap than the one described on this regular tracing.", ar: "ذلك المعدل يحتاج فجوة أوسع بين موجتي R من الموصوفة على هذا الرسم المنتظم." },
      { en: "Correct — dividing the standard constant by the large-square count gives this rate for a regular rhythm.", ar: "صحيح — قسمة الثابت القياسي على عدد المربعات الكبيرة تعطي هذا المعدل لنظم منتظم." },
      { en: "That faster rate corresponds to a shorter interval between R waves than described here.", ar: "ذلك المعدل الأسرع يقابل فترة أقصر بين موجتي R من الموصوفة هنا." },
      { en: "That rate would require R waves much closer together, suggesting a tachycardia not shown here.", ar: "ذلك المعدل يتطلب موجات R أقرب بكثير، موحياً بتسرع غير مبين هنا." },
    ],
  },
  "q-L14-010-03": {
    vignette: { en: "An ECG shows narrow complexes at irregular intervals and no clear P waves.", ar: "تخطيط يظهر مركبات ضيقة بفترات غير منتظمة وبلا موجات P واضحة." },
    optionRationales: [
      { en: "Sinus tachycardia is regular with a P wave before each QRS, unlike this irregular tracing.", ar: "التسارع الجيبي منتظم بموجة P قبل كل QRS، خلافاً لهذا الرسم غير المنتظم." },
      { en: "Correct — absent clear P waves with an irregularly irregular ventricular response is classic atrial fibrillation.", ar: "صحيح — غياب موجات P واضحة مع استجابة بطينية غير منتظمة بلا انتظام رجفان أذيني كلاسيكي." },
      { en: "Ventricular tachycardia is usually broad-complex and often regular, not narrow and irregularly irregular.", ar: "تسرع البطين عادة واسع المركب وغالباً منتظم، لا ضيق وغير منتظم بلا انتظام." },
      { en: "First-degree block keeps a P before each QRS with a long PR, so P waves are present.", ar: "حصار الدرجة الأولى يبقي P قبل كل QRS مع PR طويل، فموجات P موجودة." },
    ],
  },
  "q-L14-010-04": {
    vignette: { en: "Two patients have slow sinus rhythms, but only one looks unwell and confused.", ar: "مريضان لديهما نظم جيبي بطيء، لكن واحداً فقط يبدو مريضاً ومتشوشاً." },
    optionRationales: [
      { en: "A trained athlete asleep can have a slow rate with normal perfusion and no emergency.", ar: "رياضي مدرب نائم قد يكون معدله بطيئاً مع إرواء طبيعي وبلا طارئة." },
      { en: "Correct — hypotension with confusion shows inadequate perfusion, making the bradycardia symptomatic and urgent.", ar: "صحيح — هبوط ضغط مع تشوش يظهر إرواء غير كافٍ، جاعلاً بطء القلب عرضياً وعاجلاً." },
      { en: "A mildly slow resting rate with no symptoms is commonly normal and needs observation only.", ar: "معدل راحة بطيء قليلاً بلا أعراض طبيعي عادة ويحتاج ملاحظة فقط." },
      { en: "Normal pressure suggests perfusion is maintained, so the slow rate alone is not an emergency.", ar: "ضغط طبيعي يوحي بأن الإرواء محفوظ، فالمعدل البطيء وحده ليس طارئة." },
    ],
  },
  "q-L14-010-05": {
    vignette: { en: "A fast broad-complex rhythm appears in a patient with chest discomfort.", ar: "نظم سريع واسع المركب يظهر في مريض بانزعاج صدري." },
    optionRationales: [
      { en: "Sinus tachycardia is narrow-complex unless aberrancy exists, and assuming it here is dangerous.", ar: "التسارع الجيبي ضيق المركب ما لم يوجد انحراف، وافتراضه هنا خطير." },
      { en: "Correct — broad-complex tachycardia is managed as ventricular tachycardia until evidence proves otherwise.", ar: "صحيح — تسرع واسع المركب يدار كتسرع بطيني حتى يثبت دليل غير ذلك." },
      { en: "Atrial flutter usually shows flutter waves and narrow complexes unless conduction is aberrant.", ar: "الرفرفة الأذينية تظهر عادة موجات رفرفة ومركبات ضيقة ما لم يكن التوصيل منحرفاً." },
      { en: "A fast broad rhythm with symptoms is never dismissed as a normal variant without expert review.", ar: "نظم واسع سريع بأعراض لا يُرفض أبداً كمتغير طبيعي بلا مراجعة خبير." },
    ],
  },
  "q-L14-010-06": {
    vignette: { en: "An ECG shows dropped QRS complexes without progressive PR lengthening beforehand.", ar: "تخطيط يظهر مركبات QRS ساقطة بلا إطالة PR تدريجية قبلها." },
    optionRationales: [
      { en: "Mobitz II reflects disease below the AV node and cannot be assumed to resolve safely.", ar: "موبيتز الثاني يعكس مرضاً تحت العقدة الأذينية البطينية ولا يفترض أن يزول بأمان." },
      { en: "Correct — sudden dropped beats can progress without warning to complete block, so pacing readiness matters.", ar: "صحيح — نبضات ساقطة مفاجئة قد تتقدم بلا تحذير لحصار كامل، فجاهزية النظم مهمة." },
      { en: "This conduction disease occurs in adults and older patients, not only in children.", ar: "مرض التوصيل هذا يحدث في بالغين ومرضى أكبر سناً لا في أطفال فقط." },
      { en: "Dropped beats slow the ventricular rate; they do not cause tachycardia by themselves.", ar: "نبضات ساقطة تبطئ معدل البطين؛ لا تسبب تسرعاً وحدها." },
    ],
  },
  "q-L14-010-07": {
    vignette: { en: "ST elevation is seen in the inferior-facing leads of a patient with chest pain.", ar: "ارتفاع ST يرى في أقطاب مواجهة للأسفل لمريض بألم صدر." },
    optionRationales: [
      { en: "Anterior injury is viewed by chest leads over the front wall, not the inferior limb leads.", ar: "إصابة أمامية ترى بأقطاب صدر فوق الجدار الأمامي لا أقطاب أطراف سفلية." },
      { en: "Correct — those leads view the inferior wall, so elevation there suggests inferior injury needing urgent assessment.", ar: "صحيح — تلك الأقطاب ترى الجدار السفلي، فارتفاع هناك يوحي بإصابة سفلية تحتاج تقييماً عاجلاً." },
      { en: "Lateral injury appears in leads viewing the side wall rather than this inferior group.", ar: "إصابة جانبية تظهر في أقطاب ترى الجدار الجانبي لا هذه المجموعة السفلية." },
      { en: "ST elevation with chest pain is never assumed normal; it needs urgent reperfusion assessment.", ar: "ارتفاع ST مع ألم صدر لا يفترض طبيعياً أبداً؛ يحتاج تقييم إعادة تروية عاجلاً." },
    ],
  },
  "q-L14-010-08": {
    vignette: { en: "A tracing looks chaotic while the patient is cold and shivering under the electrodes.", ar: "رسم يبدو فوضوياً بينما المريض بارد ويرتجف تحت الأقطاب." },
    optionRationales: [
      { en: "Regular QRS complexes with constant PR intervals indicate organised conduction, not artefact.", ar: "مركبات QRS منتظمة بفترات PR ثابتة تشير لتوصيل منظم لا لتشويش." },
      { en: "Correct — shivering and movement create wandering baseline artefact that mimics arrhythmia on the monitor.", ar: "صحيح — الارتجاف والحركة يخلقان تشويش خط أساس متجول يحاكي اضطراب نظم على الشاشة." },
      { en: "ST elevation in contiguous leads is a real ischaemia pattern until proven otherwise, not artefact.", ar: "ارتفاع ST في أقطاب متجاورة نمط إقفار حقيقي حتى يثبت غيره لا تشويش." },
      { en: "A fast narrow-complex rhythm can be genuine tachycardia and needs patient assessment first.", ar: "نظم ضيق المركب سريع قد يكون تسرعاً حقيقياً ويحتاج تقييم مريض أولاً." },
    ],
  },
  "q-L14-010-09": {
    vignette: { en: "P waves march through an ECG independently of slow regular QRS complexes.", ar: "موجات P تسير عبر تخطيط مستقلة عن مركبات QRS بطيئة منتظمة." },
    optionRationales: [
      { en: "A prolonged PR with every P conducted describes first-degree block, not complete dissociation.", ar: "PR مطول مع توصيل كل P يصف حصار درجة أولى لا انفصالاً كاملاً." },
      { en: "Correct — complete AV dissociation means atria and ventricles beat independently in third-degree block.", ar: "صحيح — انفصال أذيني بطيني كامل يعني أن الأذينين والبطينين ينبضان مستقلين في حصار درجة ثالثة." },
      { en: "Progressive PR lengthening before a dropped beat is Mobitz I, a second-degree pattern.", ar: "إطالة PR تدريجية قبل نبضة ساقطة موبيتز الأول، نمط درجة ثانية." },
      { en: "Dropped beats with constant PR describe Mobitz II, where some impulses still conduct.", ar: "نبضات ساقطة مع PR ثابت تصف موبيتز الثاني حيث ما زالت بعض النبضات توصل." },
    ],
  },
  "q-L14-010-10": {
    vignette: { en: "A conscious patient reports palpitations and has an irregular pulse with no P waves.", ar: "مريض واعٍ يبلغ عن خفقان ولديه نبض غير منتظم بلا موجات P." },
    optionRationales: [
      { en: "Sinus arrhythmia keeps P waves and varies mainly with breathing in a regular pattern.", ar: "اضطراب جيبي يبقي موجات P ويتغير أساساً مع التنفس بنمط منتظم." },
      { en: "Correct — irregular pulse, palpitations and absent P waves fit atrial fibrillation in a conscious patient.", ar: "صحيح — نبض غير منتظم وخفقان وغياب موجات P يناسب رجفاناً أذينياً في مريض واعٍ." },
      { en: "Ventricular fibrillation causes unconsciousness and no pulse, so a talking patient cannot be in VF.", ar: "الرجفان البطيني يسبب فقدان وعي وبلا نبض، فمريض يتكلم لا يمكن أن يكون فيه." },
      { en: "Junctional rhythm is usually regular, unlike this irregularly irregular pulse and tracing.", ar: "النظم الوصلي منتظم عادة، خلافاً لهذا النبض والرسم غير المنتظمين بلا انتظام." },
    ],
  },
  "q-L14-010-11": {
    vignette: { en: "Before showing an ECG to the doctor, the nurse checks the tracing quality and labels.", ar: "قبل عرض تخطيط على الطبيب، الممرضة تفحص جودة الرسم والملصقات." },
    optionRationales: [
      { en: "Meal times do not validate an ECG and cannot explain false patterns on the tracing.", ar: "أوقات الوجبات لا تتحقق من تخطيط ولا تفسر أنماطاً زائفة على الرسم." },
      { en: "Correct — correct leads, calibration and identity prevent false ischaemia patterns and wrong-patient decisions.", ar: "صحيح — أقطاب ومعايرة وهوية صحيحة تمنع أنماط إقفار زائفة وقرارات لمريض خاطئ." },
      { en: "Insurance status has no bearing on whether the ECG tracing is technically trustworthy.", ar: "حالة التأمين لا علاقة لها بهل رسم التخطيط موثوق تقنياً." },
      { en: "Staffing on a previous shift does not affect lead placement or calibration of this tracing.", ar: "توظيف وردية سابقة لا يؤثر في وضع أقطاب أو معايرة هذا الرسم." },
    ],
  },
  "q-L14-010-12": {
    vignette: { en: "An older patient is slow, confused and hypotensive, and the monitor confirms bradycardia.", ar: "مريض أكبر سناً بطيء ومتشوش ومنخفض الضغط والشاشة تؤكد بطء القلب." },
    optionRationales: [
      { en: "Documenting alone leaves hypoperfusion untreated while confusion and hypotension worsen.", ar: "التوثيق وحده يترك قصور الإرواء بلا علاج بينما يسوء التشوش وهبوط الضغط." },
      { en: "Correct — symptomatic bradycardia needs oxygen, access, atropine preparation and pacing readiness with urgent help.", ar: "صحيح — بطء قلب عرضي يحتاج أكسجيناً ووصولاً وتحضير أتروبين وجاهزية نظم بمساعدة عاجلة." },
      { en: "A beta blocker slows conduction further and can precipitate collapse in symptomatic bradycardia.", ar: "حاصر بيتا يبطئ التوصيل أكثر وقد يسرع انهياراً في بطء قلب عرضي." },
      { en: "Mobilising a hypotensive confused patient risks falls and worsens cerebral hypoperfusion.", ar: "تحريك مريض منخفض الضغط متشوش يهدد بسقوط ويسوء قصور إرواء الدماغ." },
    ],
  },
  "q-L14-011-01": {
    vignette: { en: "During arrest the team leader asks which rhythms should receive a shock.", ar: "أثناء التوقف يسأل قائد الفريق أي نظم يجب أن يتلقى صدمة." },
    optionRationales: [
      { en: "Asystole and PEA are non-shockable; shocking them only interrupts compressions and delays cause treatment.", ar: "اللانظمية ونشاط بلا نبض غير قابلين للصدم؛ وصدمهما يقطع الضغطات ويؤخر علاج السبب فقط." },
      { en: "Correct — VF and pulseless VT are the shockable arrest rhythms treated with prompt defibrillation.", ar: "صحيح — الرجفان البطيني وتسرع البطين بلا نبض نظما التوقف القابلان للصدم ويعالجان بإزالة رجفان فورية." },
      { en: "Bradycardia and heart block with a pulse follow pacing pathways, not arrest defibrillation.", ar: "بطء القلب وحصار القلب مع نبض يتبعان مسارات نظم لا إزالة رجفان توقف." },
      { en: "Atrial fibrillation and flutter are not arrest shock rhythms unless the patient is pulseless with VF or VT.", ar: "الرجفان والرفرفة الأذينيان ليسا نظمي صدم توقف ما لم يكن المريض بلا نبض مع رجفان أو تسرع بطيني." },
    ],
  },
  "q-L14-011-02": {
    vignette: { en: "The monitor shows organised complexes but the nurse cannot feel a pulse.", ar: "الشاشة تظهر مركبات منظمة لكن الممرضة لا تشعر بنبض." },
    optionRationales: [
      { en: "A flat line describes asystole, whereas PEA still shows organised electrical complexes.", ar: "خط مسطح يصف اللانظمية، بينما نشاط بلا نبض ما زال يظهر مركبات كهربائية منظمة." },
      { en: "Correct — PEA is organised electrical activity without effective mechanical output or a palpable pulse.", ar: "صحيح — نشاط بلا نبض نشاط كهربائي منظم بلا ناتج ميكانيكي فعال أو نبض محسوس." },
      { en: "Chaotic ventricular activity is VF, which looks disorganised rather than organised on screen.", ar: "نشاط بطيني فوضوي هو رجفان بطيني يبدو غير منظم لا منظماً على الشاشة." },
      { en: "A pulse with no monitor rhythm suggests lead failure, the reverse of this presentation.", ar: "نبض بلا نظم شاشة يوحي بفشل قطب، عكس هذا العرض." },
    ],
  },
  "q-L14-011-03": {
    vignette: { en: "A flat line appears and the team confirms it before deciding against a shock.", ar: "يظهر خط مسطح والفريق يؤكده قبل قرار عدم الصدم." },
    optionRationales: [
      { en: "One lead alone can hide fine VF or a disconnected electrode, so confirmation is incomplete.", ar: "قطب واحد وحده قد يخفي رجفاناً دقيقاً أو قطباً منفصلاً، فالتأكيد ناقص." },
      { en: "Correct — checking another lead, connections and pulse distinguishes true asystole from artefact or fine VF.", ar: "صحيح — فحص قطب آخر والتوصيلات والنبض يميز لانظمية حقيقية من تشويش أو رجفان دقيق." },
      { en: "Blood pressure cannot confirm the electrical rhythm and is usually unrecordable in arrest.", ar: "ضغط الدم لا يؤكد النظم الكهربائي وعادة غير قابل للقياس في التوقف." },
      { en: "Ultrasound can support assessment but does not replace lead, connection and pulse confirmation.", ar: "الموجات فوق الصوتية قد تدعم التقييم لكنها لا تحل محل تأكيد القطب والتوصيل والنبض." },
    ],
  },
  "q-L14-011-04": {
    vignette: { en: "VF persists despite repeated shocks and good compressions during resuscitation.", ar: "يستمر الرجفان البطيني رغم صدمات متكررة وضغطات جيدة أثناء الإنعاش." },
    optionRationales: [
      { en: "After one shock the priority is compressions and reassessment; antiarrhythmic timing comes later if VF persists.", ar: "بعد صدمة واحدة الأولوية ضغطات وإعادة تقييم؛ وتوقيت مضاد اضطراب النظم يأتي لاحقاً إن استمر الرجفان." },
      { en: "After two shocks the algorithm still emphasises CPR and the next shock before this drug point.", ar: "بعد صدمتين ما زالت الخوارزمية تؤكد الإنعاش والصدمة التالية قبل نقطة الدواء هذه." },
      { en: "Correct — amiodarone is added for refractory VF after the third shock, alongside continued CPR.", ar: "صحيح — يضاف الأميودارون لرجفان بطيني مقاوم بعد الصدمة الثالثة بجانب إنعاش مستمر." },
      { en: "After circulation returns, management shifts to post-arrest care rather than refractory VF treatment.", ar: "بعد عودة الدوران يتحول التدبير لرعاية ما بعد التوقف لا علاج رجفان مقاوم." },
    ],
  },
  "q-L14-011-05": {
    vignette: { en: "A witnessed collapse is recognised immediately and a defibrillator is already nearby.", ar: "انهيار مشهود يُعرف فوراً وجهاز إزالة رجفان قريب أصلاً." },
    optionRationales: [
      { en: "Asystole has no shockable activity and generally carries a much poorer prognosis than witnessed VF.", ar: "اللانظمية بلا نشاط قابل للصدم وتحمل عادة إنذاراً أسوأ بكثير من رجفان مشهود." },
      { en: "PEA outcome depends heavily on cause reversal and is usually worse than immediately treated VF.", ar: "نتيجة نشاط بلا نبض تعتمد كثيراً على عكس السبب وعادة أسوأ من رجفان معالج فوراً." },
      { en: "Correct — witnessed VF treated at once with CPR and shock has the best survival among arrest rhythms.", ar: "صحيح — رجفان بطيني مشهود يعالج فوراً بإنعاش وصدمة لديه أفضل بقاء بين نظم التوقف." },
      { en: "Prolonged PEA means prolonged hypoperfusion, which steadily reduces the chance of good recovery.", ar: "نشاط بلا نبض مطول يعني قصور إرواء مطولاً يقلل بثبات فرصة تعافٍ جيد." },
    ],
  },
  "q-L14-011-06": {
    vignette: { en: "The monitor looks almost flat, but small irregular undulations are suspected.", ar: "الشاشة تبدو مسطحة تقريباً، لكن يُشتبه بتموجات صغيرة غير منتظمة." },
    optionRationales: [
      { en: "Sinus rhythm shows organised P-QRS-T complexes, not a near-flat irregular baseline.", ar: "النظم الجيبي يظهر مركبات منظمة لا خط أساس شبه مسطح غير منتظم." },
      { en: "Correct — fine VF has low amplitude and can be mistaken for asystole without gain and lead checks.", ar: "صحيح — رجفان دقيق منخفض السعة وقد يخطأ كلانظمية بلا فحص كسب وأقطاب." },
      { en: "Atrial flutter shows sawtooth flutter waves, usually with recognisable QRS complexes.", ar: "الرفرفة الأذينية تظهر موجات منشارية عادة مع مركبات QRS معروفة." },
      { en: "First-degree block has conducted beats with long PR, not an almost flat tracing.", ar: "حصار درجة أولى لديه نبضات موصلة مع PR طويل لا رسم شبه مسطح." },
    ],
  },
  "q-L14-011-07": {
    vignette: { en: "One arrest is PEA and another is VF, and the team contrasts their treatment.", ar: "توقف واحد نشاط بلا نبض وآخر رجفان بطيني والفريق يقارن علاجهما." },
    optionRationales: [
      { en: "PEA still needs high-quality CPR; without compressions there is no perfusion at all.", ar: "نشاط بلا نبض ما زال يحتاج إنعاشاً عالي الجودة؛ بلا ضغطات لا إرواء إطلاقاً." },
      { en: "Correct — PEA is non-shockable, so early adrenaline, CPR and aggressive reversible-cause treatment dominate.", ar: "صحيح — نشاط بلا نبض غير قابل للصدم، فيهيمن أدرينالين مبكر وإنعاش وعلاج قوي لسبب قابل للعكس." },
      { en: "Higher-energy shocks do not help PEA because there is no chaotic ventricular activity to reset.", ar: "صدمات طاقة أعلى لا تساعد نشاطاً بلا نبض لأنه لا نشاط بطيني فوضوي لإعادة ضبطه." },
      { en: "Ventilation remains part of CPR in both rhythms; fewer breaths is not the defining difference.", ar: "التهوية تبقى جزءاً من الإنعاش في النظمين؛ أنفاس أقل ليست الفرق المحدد." },
    ],
  },
  "q-L14-011-08": {
    vignette: { en: "A young trauma patient arrests with PEA and obvious external bleeding.", ar: "مريض صدمة شاب يتوقف بنشاط بلا نبض ونزيف خارجي واضح." },
    optionRationales: [
      { en: "Infarction is possible but far less likely than bleeding as the first cause after major trauma.", ar: "الاحتشاء ممكن لكنه أقل احتمالاً بكثير من النزيف كسبب أول بعد صدمة كبرى." },
      { en: "Correct — haemorrhage causing hypovolaemia is the leading reversible cause and needs control plus blood.", ar: "صحيح — نزيف مسبب لنقص حجم هو السبب القابل للعكس الرئيسي ويحتاج سيطرة ودماً." },
      { en: "Hypothyroidism develops slowly and does not explain sudden traumatic PEA with bleeding.", ar: "قصور الغدة الدرقية يتطور ببطء ولا يفسر نشاطاً مفاجئاً بلا نبض بعد صدمة مع نزيف." },
      { en: "Beta blocker overdose needs a drug history and does not fit obvious traumatic haemorrhage first.", ar: "جرعة زائدة لحاصر بيتا تحتاج تاريخ دواء ولا تناسب نزيف صدمة واضحاً أولاً." },
    ],
  },
  "q-L14-011-09": {
    vignette: { en: "A PEA patient has distended neck veins and the trachea is pushed to one side.", ar: "مريض نشاط بلا نبض لديه أوردة رقبة منتفخة والقصبة مدفوعة لجانب." },
    optionRationales: [
      { en: "Hypoglycaemia can mimic neurological signs but does not shift the trachea or distend neck veins.", ar: "نقص سكر الدم قد يحاكي علامات عصبية لكنه لا يزيح القصبة أو ينفخ أوردة الرقبة." },
      { en: "Correct — tension pneumothorax obstructs venous return and shifts the trachea, needing immediate decompression.", ar: "صحيح — استرواح صدر توتري يعيق العودة الوريدية ويزيح القصبة ويحتاج تفريغاً فورياً." },
      { en: "Hypothermia causes slow rhythms and arrest, but not this obstructive neck and trachea picture.", ar: "انخفاض الحرارة يسبب نظماً بطيئاً وتوقفاً، لكن لا صورة الرقبة والقصبة الانسدادية هذه." },
      { en: "Toxins remain in the differential, yet focal chest signs point first to tension pneumothorax.", ar: "السموم تبقى في التفريق، لكن علامات صدر موضعية تشير أولاً لاسترواح توتري." },
    ],
  },
  "q-L14-011-10": {
    vignette: { en: "Resuscitation in asystole has continued for a long period with no reversible cause found.", ar: "استمر إنعاش في لانظمية لفترة طويلة بلا سبب قابل للعكس وُجد." },
    optionRationales: [
      { en: "Continuing indefinitely ignores futility, team welfare and the need for an explicit senior decision.", ar: "الاستمرار بلا نهاية يتجاهل عدم الجدوى ورفاه الفريق وحاجة قرار كبير صريح." },
      { en: "Correct — prolonged asystole without a reversible cause prompts a clear decision to stop and communicate it.", ar: "صحيح — لانظمية مطولة بلا سبب قابل للعكس تدفع لقرار واضح بالإيقاف وإبلاغه." },
      { en: "More adrenaline alone does not reverse prolonged asystole when no cause can be corrected.", ar: "أدرينالين أكثر وحده لا يعكس لانظمية مطولة عندما لا يمكن تصحيح سبب." },
      { en: "Transport during ongoing futile CPR endangers staff and rarely changes outcome in this situation.", ar: "نقل أثناء إنعاش جارٍ غير مجدٍ يعرض العاملين للخطر ونادراً يغير النتيجة هنا." },
    ],
  },
  "q-L14-011-11": {
    vignette: { en: "A monitor suddenly flatlines moments after the patient had a palpable pulse.", ar: "شاشة تسطح فجأة بعد لحظات من نبض محسوس للمريض." },
    optionRationales: [
      { en: "Adrenaline before checking the patient could treat artefact and miss a simple lead disconnection.", ar: "أدرينالين قبل فحص المريض قد يعالج تشويشاً ويفوّت انفصال قطب بسيطاً." },
      { en: "Correct — assess patient, pulse and lead connections at once because sudden flat lines are often technical.", ar: "صحيح — قيّم المريض والنبض وتوصيلات الأقطاب فوراً لأن خطوطاً مسطحة مفاجئة غالباً تقنية." },
      { en: "Documenting asystole without verification records a possibly false rhythm and delays real assessment.", ar: "توثيق لانظمية بلا تحقق يسجل نظماً قد يكون زائفاً ويؤخر تقييماً حقيقياً." },
      { en: "Calling family comes after establishing whether this is a true arrest or equipment failure.", ar: "الاتصال بالعائلة يأتي بعد تحديد هل هذا توقف حقيقي أم فشل معدات." },
    ],
  },
  "q-L14-011-12": {
    vignette: { en: "The team reviews drug timing for PEA and asystole during resuscitation training.", ar: "الفريق يراجع توقيت دواء لنشاط بلا نبض ولانظمية أثناء تدريب إنعاش." },
    optionRationales: [
      { en: "Waiting that long misses the period when adrenaline might support coronary perfusion during CPR.", ar: "انتظار كل هذا يفوّت فترة قد يدعم فيها الأدرينالين إرواء القلب أثناء الإنعاش." },
      { en: "Correct — in non-shockable rhythms adrenaline is given as early as possible with CPR and cause treatment.", ar: "صحيح — في نظم غير قابلة للصدم يعطى الأدرينالين أبكر ما يمكن مع إنعاش وعلاج سبب." },
      { en: "Adrenaline is a core drug in PEA and asystole, so saying never contradicts the algorithm.", ar: "الأدرينالين دواء أساسي في نشاط بلا نبض ولانظمية، فقول أبداً يناقض الخوارزمية." },
      { en: "No shock is given in these rhythms, so waiting for one would prevent timely drug treatment.", ar: "لا صدمة تعطى في هذه النظم، فانتظار واحدة يمنع علاج دواء في وقته." },
    ],
  },
  "q-L14-013-01": {
    vignette: { en: "Several shocked patients arrive, and only one has lost circulating volume.", ar: "عدة مرضى بصدمة يصلون، وواحد فقط فقد حجماً دورياً." },
    optionRationales: [
      { en: "Tension pneumothorax obstructs venous return, making it obstructive rather than hypovolaemic shock.", ar: "استرواح صدر توتري يعيق العودة الوريدية جاعلاً إياها صدمة انسدادية لا نقص حجم." },
      { en: "Correct — postpartum haemorrhage removes blood volume, directly causing hypovolaemic shock if uncontrolled.", ar: "صحيح — نزيف ما بعد الولادة يزيل حجم الدم مسبباً مباشرة صدمة نقص حجم إن لم يُسيطر عليه." },
      { en: "Anaphylaxis causes vasodilation and leak, a distributive shock rather than pure volume loss.", ar: "الحساسية المفرطة تسبب توسع أوعية وتسرباً، صدمة توزيعية لا فقد حجم صرفاً." },
      { en: "Cardiac tamponade prevents filling by compression, so it is obstructive, not hypovolaemic.", ar: "دكاك القلب يمنع الامتلاء بالضغط، فهو انسدادي لا نقص حجم." },
    ],
  },
  "q-L14-013-02": {
    vignette: { en: "A bleeding patient is anxious, breathing fast, with a thready pulse and cool hands.", ar: "مريض نازف قلق يتنفس بسرعة بنبض خيطي ويدين باردتين." },
    optionRationales: [
      { en: "Moderate blood loss already triggers sympathetic compensation, so signs are expected, not absent.", ar: "فقد دم متوسط يطلق أصلاً تعويضاً ودياً، فعلامات متوقعة لا غائبة." },
      { en: "Correct — tachycardia, fast breathing, narrowed pulse pressure and delayed refill fit moderate haemorrhage.", ar: "صحيح — تسرع قلب وتنفس سريع وضغط نبض ضيق وإعادة امتلاء متأخرة تناسب نزيفاً متوسطاً." },
      { en: "Slow pulse and high pressure are opposite to the sympathetic response to blood loss.", ar: "نبض بطيء وضغط عالٍ عكس الاستجابة الودية لفقد الدم." },
      { en: "Arrest is a late catastrophic endpoint, not the typical picture at this degree of loss.", ar: "التوقف نهاية كارثية متأخرة لا الصورة النموذجية عند درجة الفقد هذه." },
    ],
  },
  "q-L14-013-03": {
    vignette: { en: "A trauma patient keeps bleeding while blood products are brought to the bay.", ar: "مريض صدمة يستمر نزيفه بينما تُحضر منتجات دم لمقصورة الإنعاش." },
    optionRationales: [
      { en: "Large crystalloid volumes dilute clotting factors, cool the patient and can worsen bleeding.", ar: "أحجام بلورية كبيرة تخفف عوامل التجلط وتبرد المريض وقد تسوء النزيف." },
      { en: "Correct — balanced blood products replace what is lost while haemorrhage control stops further loss.", ar: "صحيح — منتجات دم متوازنة تعوض ما فُقد بينما سيطرة النزيف توقف فقداً إضافياً." },
      { en: "Hypertonic saline alone does not replace red cells, plasma or platelets lost in bleeding.", ar: "محلول ملحي عالي التوتر وحده لا يعوض كريات حمراء أو بلازما أو صفائح مفقودة في نزيف." },
      { en: "Diuretics remove more volume and have no role in resuscitating active haemorrhage.", ar: "مدرات البول تزيل حجماً أكثر ولا دور لها في إنعاش نزيف نشط." },
    ],
  },
  "q-L14-013-04": {
    vignette: { en: "A bleeding trauma patient is kept at a modest pressure before surgery controls the source.", ar: "مريض صدمة نازف يُبقى عند ضغط معتدل قبل أن تسيطر جراحة على المصدر." },
    optionRationales: [
      { en: "Any pressure is unsafe; too low starves organs and too high can disrupt forming clot.", ar: "أي ضغط غير آمن؛ منخفض جداً يجوع أعضاء وعالٍ جداً قد يمزق جلطة متكونة." },
      { en: "Correct — accepting lower-than-normal pressure until control balances perfusion against clot disruption.", ar: "صحيح — قبول ضغط أقل من الطبيعي حتى السيطرة يوازن الإرواء ضد تمزيق الجلطة." },
      { en: "Withholding all fluid permanently causes organ ischaemia; this strategy is temporary and monitored.", ar: "حجب كل سائل نهائياً يسبب إقفار أعضاء؛ هذه الاستراتيجية مؤقتة ومراقبة." },
      { en: "Aggressively raising pressure can pop clots and increase bleeding before source control.", ar: "رفع ضغط بقوة قد يفجر جلطات ويزيد نزيفاً قبل سيطرة المصدر." },
    ],
  },
  "q-L14-013-05": {
    vignette: { en: "A catheterised adult is being resuscitated and hourly urine is measured carefully.", ar: "بالغ بقسطرة يُنعش ويُقاس بول كل ساعة بعناية." },
    optionRationales: [
      { en: "That very low output signals oliguria and inadequate renal perfusion, not successful resuscitation.", ar: "ذلك الناتج المنخفض جداً يشير لقلة بول وإرواء كلوي غير كافٍ لا إنعاش ناجح." },
      { en: "Correct — at least this hourly urine target in adults indicates kidneys are receiving adequate perfusion.", ar: "صحيح — على الأقل هدف البول الساعي هذا في بالغين يشير أن كليتين تتلقيان إرواء كافياً." },
      { en: "Demanding a much higher output always can drive over-resuscitation and ignores clinical context.", ar: "طلب ناتج أعلى بكثير دائماً قد يدفع لإنعاش مفرط ويتجاهل سياقاً سريرياً." },
      { en: "No urine output is a danger sign of renal hypoperfusion, never an acceptable target.", ar: "لا ناتج بول علامة خطر لقصور إرواء كلوي لا هدف مقبول أبداً." },
    ],
  },
  "q-L14-013-06": {
    vignette: { en: "Pressure improves after fluids, but pulse remains fast and urine remains scant.", ar: "يتحسن الضغط بعد سوائل، لكن النبض يبقى سريعاً والبول شحيحاً." },
    optionRationales: [
      { en: "Pressure recovering first does not prove tissues are perfused while other markers lag.", ar: "تعافي الضغط أولاً لا يثبت إرواء أنسجة بينما مؤشرات أخرى متأخرة." },
      { en: "Correct — persistent tachycardia and low urine show compensation and renal hypoperfusion continue.", ar: "صحيح — تسرع مستمر وبول منخفض يظهران استمرار تعويض وقصور إرواء كلوي." },
      { en: "Overhydration would more likely cause breathlessness and oedema, not scant urine with tachycardia.", ar: "فرط ترطيب يرجح أكثر أن يسبب ضيق نفس ووذمة لا بولاً شحيحاً مع تسرع." },
      { en: "Blaming the monitor ignores a coherent pattern of incomplete resuscitation needing action.", ar: "لوم الشاشة يتجاهل نمطاً متماسكاً لإنعاش ناقص يحتاج إجراء." },
    ],
  },
  "q-L14-013-07": {
    vignette: { en: "A pregnant patient bleeds heavily yet her pulse and pressure change surprisingly late.", ar: "مريضة حامل تنزف بشدة ومع ذلك يتغير نبضها وضغطها متأخراً بشكل مفاجئ." },
    optionRationales: [
      { en: "Pregnancy does not simply make pressure always higher; volume expansion is the key buffer.", ar: "الحمل لا يجعل الضغط ببساطة أعلى دائماً؛ توسع الحجم هو العازل الأساسي." },
      { en: "Correct — expanded maternal blood volume can mask loss until a large fraction is gone.", ar: "صحيح — حجم دم أمومي موسع قد يخفي فقداً حتى يذهب جزء كبير منه." },
      { en: "The fetus does not compensate for maternal circulation and may show distress earlier.", ar: "الجنين لا يعوض دوران الأم وقد يظهر ضائقة أبكر." },
      { en: "Maternal pulse often rises with bleeding; it is not characteristically always slow.", ar: "نبض الأم يرتفع غالباً مع نزيف؛ ليس بطيئاً دائماً بصورة مميزة." },
    ],
  },
  "q-L14-013-08": {
    vignette: { en: "A burns patient arrives hours after the fire and fluid resuscitation is calculated.", ar: "مريض حروق يصل بعد ساعات من الحريق ويُحسب إنعاش سوائل." },
    optionRationales: [
      { en: "Using arrival time ignores fluid already lost since injury and under-resuscitates the patient.", ar: "استخدام وقت الوصول يتجاهل سائلاً فُقد أصلاً منذ الإصابة وينقص إنعاش المريض." },
      { en: "Correct — burn fluid loss starts at injury, so calculations are timed from then, not arrival.", ar: "صحيح — فقد سائل الحرق يبدأ عند الإصابة، فتحسب الحسابات من حينها لا الوصول." },
      { en: "Weight is part of formulae, but timing from injury and burn size also determine needs.", ar: "الوزن جزء من صيغ، لكن توقيت من الإصابة وحجم الحرق يحددان احتياجات أيضاً." },
      { en: "Urine output guides titration, yet the initial calculation still needs injury time and burn size.", ar: "ناتج البول يوجه الضبط، لكن حساباً أولياً ما زال يحتاج وقت إصابة وحجم حرق." },
    ],
  },
  "q-L14-013-09": {
    vignette: { en: "A shocked child who was tachycardic suddenly becomes slow and poorly responsive.", ar: "طفل بصدمة كان متسرع القلب يصبح فجأة بطيئاً وضعيف الاستجابة." },
    optionRationales: [
      { en: "Bradycardia in a shocked child is ominous, reflecting hypoxia and failing compensation.", ar: "بطء قلب في طفل بصدمة نذير يعكس نقص أكسجة وفشل تعويض." },
      { en: "Correct — children compensate then crash; bradycardia signals pre-arrest and needs immediate resuscitation.", ar: "صحيح — أطفال يعوضون ثم ينهارون؛ بطء قلب يشير لقبل توقف ويحتاج إنعاشاً فورياً." },
      { en: "Recovery would show improving perfusion and responsiveness, not a falling rate with poor response.", ar: "تعافٍ يظهر تحسن إرواء واستجابة لا معدلاً هابطاً باستجابة ضعيفة." },
      { en: "Withholding fluids worsens hypovolaemia; oxygenation, ventilation and volume support are urgent.", ar: "حجب سوائل يسوء نقص الحجم؛ أكسجة وتهوية ودعم حجم عاجلة." },
    ],
  },
  "q-L14-013-10": {
    vignette: { en: "A bleeding patient receives repeated fluid boluses while the source remains uncontrolled.", ar: "مريض نازف يتلقى دفعات سائل متكررة بينما المصدر غير مسيطر عليه." },
    optionRationales: [
      { en: "Two large-bore lines enable rapid blood and fluid delivery and are standard safe practice.", ar: "خطان واسعا التجويف يمكّنان توصيل دم وسائل سريعاً وهما ممارسة آمنة قياسية." },
      { en: "Correct — delaying source control while diluting clotting with crystalloid worsens bleeding and coagulopathy.", ar: "صحيح — تأخير سيطرة مصدر مع تخفيف تجلط ببلوري يسوء نزيفاً واعتلال تجلط." },
      { en: "Warming fluids helps prevent hypothermia, which itself impairs clotting during resuscitation.", ar: "تدفئة سوائل تساعد منع انخفاض حرارة يعيق نفسه تجلطاً أثناء إنعاش." },
      { en: "Hourly urine measurement tracks renal perfusion and resuscitation endpoints safely.", ar: "قياس بول ساعي يتابع إرواء كلوي ونهايات إنعاش بأمان." },
    ],
  },
  "q-L14-013-11": {
    vignette: { en: "An older patient on rate-slowing medication bleeds from an ulcer but pulse looks normal.", ar: "مريض أكبر سناً على دواء مبطئ معدل ينزف من قرحة لكن نبضه يبدو طبيعياً." },
    optionRationales: [
      { en: "Ulcer pain may still be present; medication does not reliably abolish pain perception.", ar: "ألم قرحة قد يبقى موجوداً؛ دواء لا يلغي إدراك ألم بموثوقية." },
      { en: "Correct — beta blockade blunts compensatory tachycardia, hiding shock severity behind a normal pulse.", ar: "صحيح — حصر بيتا يضعف تسرعاً تعويضياً مخفياً شدة صدمة خلف نبض طبيعي." },
      { en: "Anaemia develops from blood loss regardless of beta blocker therapy in this patient.", ar: "فقر دم يتطور من فقد دم بغض النظر عن علاج حاصر بيتا في هذا المريض." },
      { en: "Hypotension can still occur once compensation fails, despite the blunted pulse response.", ar: "هبوط ضغط قد يحدث ما زال عند فشل تعويض رغم استجابة نبض مضعفة." },
    ],
  },
  "q-L14-013-12": {
    vignette: { en: "A patient receives very large crystalloid volumes during haemorrhage resuscitation.", ar: "مريض يتلقى أحجاماً بلورية كبيرة جداً أثناء إنعاش نزيف." },
    optionRationales: [
      { en: "Correct — excess crystalloid dilutes clotting, causes oedema and can impair lungs and healing.", ar: "صحيح — بلوري مفرط يخفف تجلطاً ويسبب وذمة وقد يعيق رئتين وشفاء." },
      { en: "Dilution of clotting factors impairs rather than improves clot formation in bleeding.", ar: "تخفيف عوامل تجلط يعيق لا يحسن تكوين جلطة في نزيف." },
      { en: "Over-resuscitation is linked to complications, not a reliable reduction in mortality.", ar: "إنعاش مفرط مرتبط بمضاعفات لا خفض موثوق في وفيات." },
      { en: "Raised pressure and dilution can disrupt clot, slowing rather than speeding haemostasis.", ar: "ضغط مرتفع وتخفيف قد يمزقان جلطة مبطئين لا مسرعين وقف نزيف." },
    ],
  },
  "q-L14-014-01": {
    vignette: { en: "A patient becomes hypotensive and breathless after a large heart attack.", ar: "مريض يصبح منخفض الضغط وضيق النفس بعد نوبة قلبية كبيرة." },
    optionRationales: [
      { en: "Anaphylaxis is distributive shock from vasodilation and leak, not primary pump failure.", ar: "حساسية مفرطة صدمة توزيعية من توسع أوعية وتسرب لا فشل مضخة أولي." },
      { en: "Correct — a large myocardial infarction destroys contracting muscle, the commonest cardiogenic shock cause.", ar: "صحيح — احتشاء عضلة قلب كبير يدمر عضلة منقبضة، أشهر سبب صدمة قلبية المنشأ." },
      { en: "Haemorrhage causes hypovolaemic shock by volume loss, although the heart itself may be normal.", ar: "نزيف يسبب صدمة نقص حجم بفقد حجم رغم أن قلباً نفسه قد يكون طبيعياً." },
      { en: "Tension pneumothorax is obstructive shock from impaired filling, not myocardial pump loss.", ar: "استرواح توتري صدمة انسدادية من امتلاء معاق لا فقد مضخة عضلية." },
    ],
  },
  "q-L14-014-02": {
    vignette: { en: "A shocked patient after infarction has crackles and distended neck veins.", ar: "مريض بصدمة بعد احتشاء لديه خراخر وأوردة رقبة منتفخة." },
    optionRationales: [
      { en: "Warm dry skin fits distributive shock better than cold, congested cardiogenic shock.", ar: "جلد دافئ جاف يناسب صدمة توزيعية أكثر من صدمة قلبية باردة محتقنة." },
      { en: "Correct — raised jugular pressure with crackles shows backward failure and pulmonary congestion.", ar: "صحيح — ضغط وداجي مرتفع مع خراخر يظهر فشلاً خلفياً واحتقاناً رئوياً." },
      { en: "Flat neck veins suggest low filling volume, opposite to congestion in cardiogenic shock.", ar: "أوردة رقبة مسطحة توحي بحجم امتلاء منخفض عكس احتقان في صدمة قلبية." },
      { en: "Bounding pulse and wide pressure suggest vasodilation, not a failing low-output ventricle.", ar: "نبض قافز وضغط واسع يوحيان بتوسع أوعية لا بطين فاشل منخفض ناتج." },
    ],
  },
  "q-L14-014-03": {
    vignette: { en: "A breathless hypotensive patient with crackles is reviewed for shock treatment.", ar: "مريض ضيق نفس منخفض الضغط بخراخر يُراجع لعلاج صدمة." },
    optionRationales: [
      { en: "Oxygen supports hypoxaemia from pulmonary oedema and is appropriate with monitoring.", ar: "أكسجين يدعم نقص أكسجة من وذمة رئوية ومناسب مع مراقبة." },
      { en: "Correct — large rapid crystalloid overwhelms a failing ventricle and worsens pulmonary congestion.", ar: "صحيح — بلوري سريع كبير يرهق بطيناً فاشلاً ويسوء احتقاناً رئوياً." },
      { en: "Inotropes may support contractility and output when prescribed and closely monitored.", ar: "مقويات انقباض قد تدعم انقباضية وناتجاً عندما توصف وتراقب عن قرب." },
      { en: "An arterial line gives continuous pressure for safe titration in unstable cardiogenic shock.", ar: "خط شرياني يعطي ضغطاً مستمراً لضبط آمن في صدمة قلبية غير مستقرة." },
    ],
  },
  "q-L14-014-04": {
    vignette: { en: "An infusion is started to support a failing ventricle after infarction.", ar: "يبدأ تسريب لدعم بطين فاشل بعد احتشاء." },
    optionRationales: [
      { en: "Reducing heart rate is not the main inotrope action and output may need rate support.", ar: "خفض معدل قلب ليس فعل مقوي انقباض الرئيسي وقد يحتاج ناتج دعم معدل." },
      { en: "Correct — inotropes increase contractility, but extra oxygen demand risks arrhythmia and more ischaemia.", ar: "صحيح — مقويات انقباض تزيد انقباضية، لكن طلب أكسجين إضافي يهدد باضطراب نظم وإقفار أكثر." },
      { en: "Venodilation alone describes some vasodilators, not the defining action of inotropes.", ar: "توسع أوردة وحده يصف بعض موسعات أوعية لا فعل مقويات انقباض المحدد." },
      { en: "Beta blockade reduces contractility and can worsen acute cardiogenic shock.", ar: "حصر بيتا يقلل انقباضية وقد يسوء صدمة قلبية حادة." },
    ],
  },
  "q-L14-014-05": {
    vignette: { en: "The team needs to know whether valve failure or weak contraction caused shock.", ar: "الفريق يحتاج معرفة هل فشل صمام أو انقباض ضعيف سبب صدمة." },
    optionRationales: [
      { en: "Chest imaging shows congestion and heart size but not valve or contraction mechanism well.", ar: "تصوير صدر يظهر احتقاناً وحجم قلب لكن لا آلية صمام أو انقباض جيداً." },
      { en: "Correct — echocardiography directly shows contractility, valves and mechanical complications at bedside.", ar: "صحيح — تخطيط صدى قلب يظهر مباشرة انقباضية وصمامات ومضاعفات ميكانيكية بجانب سرير." },
      { en: "Blood count can show anaemia or infection clues but not the cardiac mechanism.", ar: "عد دم قد يظهر دلائل فقر دم أو عدوى لكن لا آلية قلبية." },
      { en: "Urinalysis reflects perfusion or kidney effects, not why the pump is failing.", ar: "تحليل بول يعكس إرواء أو آثار كلى لا لماذا تفشل مضخة." },
    ],
  },
  "q-L14-014-06": {
    vignette: { en: "A hypotensive patient with pulmonary oedema is considered for diuretic therapy.", ar: "مريض منخفض الضغط بوذمة رئوية يُدرس لعلاج مدر بول." },
    optionRationales: [
      { en: "Diuretics are not always safe here; removing volume can drop pressure and kidney perfusion.", ar: "مدرات بول ليست آمنة دائماً هنا؛ إزالة حجم قد تخفض ضغطاً وإرواء كلى." },
      { en: "Correct — diuretics relieve congestion, yet lower preload may worsen hypotension in cardiogenic shock.", ar: "صحيح — مدرات بول تخفف احتقاناً، لكن حملاً قبلياً أقل قد يسوء هبوط ضغط في صدمة قلبية." },
      { en: "Diuretics remove fluid; they do not directly strengthen myocardial contraction.", ar: "مدرات بول تزيل سائلاً؛ لا تقوي مباشرة انقباض عضلة قلب." },
      { en: "Inotropes support output, a different role that diuretics cannot replace in shock.", ar: "مقويات انقباض تدعم ناتجاً، دور مختلف لا تحل مدرات بول محله في صدمة." },
    ],
  },
  "q-L14-014-07": {
    vignette: { en: "After an anterior infarction a patient becomes cold, clammy and newly confused.", ar: "بعد احتشاء أمامي يصبح مريض بارداً ومتعرقاً ومتشوشاً حديثاً." },
    optionRationales: [
      { en: "Waiting for routine observations delays treatment of likely cardiogenic shock and organ hypoperfusion.", ar: "انتظار ملاحظات روتينية يؤخر علاج صدمة قلبية مرجحة وقصور إرواء أعضاء." },
      { en: "Correct — urgent help, oxygenation, monitoring and escalation fit suspected cardiogenic shock.", ar: "صحيح — مساعدة عاجلة وأكسجة ومراقبة وتصعيد تناسب صدمة قلبية مشتبهة." },
      { en: "A large fluid bolus can flood lungs when the ventricle cannot forward volume.", ar: "دفعة سائل كبيرة قد تغرق رئتين عندما لا يستطيع بطين دفع حجم." },
      { en: "Mobilisation increases oxygen demand and fall risk in a cold confused shocked patient.", ar: "تحريك يزيد طلب أكسجين وخطر سقوط في مريض صدمة بارد متشوش." },
    ],
  },
  "q-L14-014-08": {
    vignette: { en: "An inotrope infusion is titrated in a patient with unstable pressure and scant urine.", ar: "يُضبط تسريب مقوي انقباض في مريض بضغط غير مستقر وبول شحيح." },
    optionRationales: [
      { en: "Temperature does not show beat-to-beat pressure or whether organs are perfused.", ar: "حرارة لا تظهر ضغطاً نبضة بنبضة أو هل أعضاء مرواة." },
      { en: "Correct — continuous arterial pressure plus urine output guides titration against perfusion endpoints.", ar: "صحيح — ضغط شرياني مستمر مع ناتج بول يوجه ضبطاً ضد نهايات إرواء." },
      { en: "Daily weight tracks fluid trends slowly and cannot guide minute-to-minute inotrope changes.", ar: "وزن يومي يتابع اتجاهات سائل ببطء ولا يوجه تغيرات مقوي انقباض دقيقة بدقيقة." },
      { en: "Respiratory rate matters, but alone it cannot judge pressure response or renal perfusion.", ar: "معدل تنفس يهم، لكنه وحده لا يحكم استجابة ضغط أو إرواء كلوي." },
    ],
  },
  "q-L14-014-09": {
    vignette: { en: "A patient in ischaemic cardiogenic shock is rushed for coronary intervention.", ar: "مريض بصدمة قلبية إقفارية يُسرع لتدخل تاجي." },
    optionRationales: [
      { en: "Workload is irrelevant; the decision is about survival and restoring coronary flow.", ar: "عبء عمل غير ذي صلة؛ قرار عن بقاء واستعادة تدفق تاجي." },
      { en: "Correct — revascularisation treats the blocked artery causing pump failure, not just its effects.", ar: "صحيح — إعادة توعية تعالج شرياناً مسدوداً مسبباً فشل مضخة لا آثاره فقط." },
      { en: "Support drugs may still be needed after intervention while myocardium recovers.", ar: "أدوية دعم قد تبقى مطلوبة بعد تدخل بينما تتعافى عضلة قلب." },
      { en: "Reperfusion reduces risk but cannot guarantee no arrhythmias in injured myocardium.", ar: "إعادة إرواء تقلل خطراً لكن لا تضمن لا اضطرابات نظم في عضلة مصابة." },
    ],
  },
  "q-L14-014-10": {
    vignette: { en: "Despite treatment, a shocked patient becomes more confused and urine output falls.", ar: "رغم علاج، يصبح مريض صدمة أكثر تشوشاً ويهبط ناتج بول." },
    optionRationales: [
      { en: "Warm dry skin suggests improving peripheral perfusion, not deterioration in cardiogenic shock.", ar: "جلد دافئ جاف يوحي بتحسن إرواء طرفي لا تدهور في صدمة قلبية." },
      { en: "Correct — falling urine, rising lactate and confusion show tissue perfusion is still failing.", ar: "صحيح — بول هابط ولاكتات صاعدة وتشوش تظهر إرواء أنسجة ما زال فاشلاً." },
      { en: "Stable pressure is reassuring, although perfusion markers must still be checked alongside it.", ar: "ضغط مستقر مطمئن رغم وجوب فحص مؤشرات إرواء بجانبه ما زال." },
      { en: "Improved appetite is not a shock endpoint and would not signal deterioration anyway.", ar: "شهية محسنة ليست نهاية صدمة ولن تشير لتدهور على أي حال." },
    ],
  },
  "q-L14-014-11": {
    vignette: { en: "A nurse is asked to rapidly infuse a large crystalloid volume in cardiogenic shock.", ar: "يُطلب من ممرضة تسريب حجم بلوري كبير بسرعة في صدمة قلبية." },
    optionRationales: [
      { en: "Silent compliance risks acute pulmonary oedema in a patient whose ventricle cannot forward volume.", ar: "امتثال صامت يهدد بوذمة رئوية حادة في مريض لا يستطيع بطينه دفع حجم." },
      { en: "Correct — questioning with the congestion risk and escalating protects the patient professionally.", ar: "صحيح — مساءلة بخطر احتقان وتصعيد يحميان مريضاً مهنياً." },
      { en: "Giving part silently still exposes the patient to harm and hides the disagreement from prescriber.", ar: "إعطاء جزء بصمت ما زال يعرض مريضاً لضرر ويخفي خلافاً عن واصف." },
      { en: "Refusing and leaving abandons the patient; challenge, escalate and stay involved instead.", ar: "رفض ومغادرة يتركان مريضاً؛ تحدَّ وصعّد وابق مشاركاً بدلاً." },
    ],
  },
  "q-L14-014-12": {
    vignette: { en: "A family waits while their relative is prepared for mechanical circulatory support.", ar: "عائلة تنتظر بينما يجهز قريبها لدعم دوران ميكانيكي." },
    optionRationales: [
      { en: "Restricting monitoring misses deterioration in a patient dependent on infusions and devices.", ar: "تقييد مراقبة يفوّت تدهوراً في مريض معتمد على تسريبات وأجهزة." },
      { en: "Correct — maintaining access, monitoring perfusion and honest family preparation support safe transfer.", ar: "صحيح — حفظ وصول ومراقبة إرواء وتحضير عائلة صادق يدعم نقلاً آمناً." },
      { en: "Ambulation is unsafe in cardiogenic shock awaiting mechanical support and monitoring.", ar: "مشي غير آمن في صدمة قلبية بانتظار دعم ميكانيكي ومراقبة." },
      { en: "Stopping inotropes removes pump support and can precipitate collapse before device placement.", ar: "إيقاف مقويات انقباض يزيل دعم مضخة وقد يسرع انهياراً قبل وضع جهاز." },
    ],
  },
  "q-L08-020-01": {
    vignette: { en: "A drowsy patient hypoventilates and blood gas shows carbon dioxide retention.", ar: "مريض نعسان ناقص تهوية وغاز دم يظهر احتباس ثاني أكسيد كربون." },
    optionRationales: [
      { en: "Correct — type two failure is defined by high arterial carbon dioxide from inadequate ventilation.", ar: "صحيح — فشل نوع ثانٍ يعرف بثاني أكسيد كربون شرياني عالٍ من تهوية غير كافية." },
      { en: "Low carbon dioxide suggests hyperventilation, the opposite pattern to ventilatory failure.", ar: "ثاني أكسيد كربون منخفض يوحي بفرط تهوية، نمط عكس فشل تهوية." },
      { en: "Normal gases exclude respiratory failure by definition, whatever the underlying lung disease.", ar: "غازات طبيعية تنفي فشلاً تنفسياً بالتعريف مهما كان مرض رئة أساسي." },
      { en: "High pH means alkalosis, whereas carbon dioxide retention usually drives pH down.", ar: "pH عالٍ يعني قلاء بينما احتباس ثاني أكسيد كربون يدفع pH عادة لأسفل." },
    ],
  },
  "q-L08-020-02": {
    vignette: { en: "A breathless patient becomes exhausted, quiet and increasingly drowsy on the ward.", ar: "مريض ضيق نفس يصبح منهكاً وهادئاً ونعساناً متزايداً في جناح." },
    optionRationales: [
      { en: "Mild cough is common and non-specific, not a late sign of failing ventilation.", ar: "سعال خفيف شائع وغير محدد لا علامة متأخرة لتهوية فاشلة." },
      { en: "Correct — falling consciousness with slow breathing signals exhaustion and impending respiratory arrest.", ar: "صحيح — هبوط وعي مع تنفس بطيء يشير لإنهاك وتوقف تنفسي وشيك." },
      { en: "Normal speech suggests airway and ventilation are currently adequate, not late failure.", ar: "كلام طبيعي يوحي بأن مجرى هواء وتهوية كافيان حالياً لا فشلاً متأخراً." },
      { en: "Pink skin suggests oxygenation is maintained and is not a late danger sign.", ar: "جلد وردي يوحي بحفظ أكسجة وليس علامة خطر متأخرة." },
    ],
  },
  "q-L08-020-03": {
    vignette: { en: "The team needs oxygen, carbon dioxide and acid-base values for a breathless patient.", ar: "الفريق يحتاج قيم أكسجين وثاني أكسيد كربون وحمض قاعدة لمريض ضيق نفس." },
    optionRationales: [
      { en: "Urinalysis cannot measure arterial oxygen, carbon dioxide or blood pH for gas exchange.", ar: "تحليل بول لا يقيس أكسجيناً شريانياً أو ثاني أكسيد كربون أو pH دم لتبادل غاز." },
      { en: "ECG shows cardiac effects of hypoxia but does not quantify ventilation or acid-base status.", ar: "تخطيط قلب يظهر آثار نقص أكسجة قلبية لكن لا يكمّم تهوية أو حالة حمض قاعدة." },
      { en: "Correct — arterial blood gas directly evaluates oxygenation, ventilation and acid-base balance together.", ar: "صحيح — غاز دم شرياني يقيم مباشرة أكسجة وتهوية وتوازن حمض قاعدة معاً." },
      { en: "Imaging shows lung structure and fluid, not the actual arterial gas values.", ar: "تصوير يظهر بنية رئة وسائلاً لا قيم غاز شرياني فعلية." },
    ],
  },
  "q-L08-020-04": {
    vignette: { en: "A breathless patient is slumped flat and asks to sit up to breathe easier.", ar: "مريض ضيق نفس منحني مسطحاً ويطلب جلوساً لتنفس أسهل." },
    optionRationales: [
      { en: "Lying flat pushes abdominal contents against diaphragm and worsens breathlessness for many patients.", ar: "استلقاء مسطح يدفع محتويات بطن ضد حجاب حاجز ويسوء ضيق نفس لمرضى كثيرين." },
      { en: "Head-down positioning increases diaphragmatic pressure and aspiration risk, worsening breathing.", ar: "وضع رأس لأسفل يزيد ضغط حجاب حاجز وخطر استنشاق مسوءاً تنفساً." },
      { en: "Prone positioning helps selected ventilated patients, but is not the general ward answer here.", ar: "وضع انبطاح يساعد مرضى مهوين مختارين لكن ليس جواب جناح عاماً هنا." },
      { en: "Correct — upright positioning unloads the diaphragm and expands lung volume, easing ventilation.", ar: "صحيح — وضع مستقيم يخفف حجاباً حاجزاً ويوسع حجم رئة مسهلاً تهوية." },
    ],
  },
  "q-L08-020-05": {
    vignette: { en: "After opioid overdose a patient breathes very slowly and is hard to rouse.", ar: "بعد جرعة أفيونية زائدة يتنفس مريض ببطء شديد ويصعب إيقاظه." },
    optionRationales: [
      { en: "Correct — opioid respiratory depression causes hypoventilation and carbon dioxide retention, type two failure.", ar: "صحيح — تثبيط تنفس أفيوني يسبب نقص تهوية واحتباس ثاني أكسيد كربون، فشل نوع ثانٍ." },
      { en: "Hypoxaemia may coexist, but slow breathing with drowsiness points to ventilatory failure.", ar: "نقص أكسجة قد يتعايش، لكن تنفساً بطيئاً مع نعاس يشير لفشل تهوية." },
      { en: "Very slow breathing with reduced consciousness is respiratory failure until proven otherwise.", ar: "تنفس بطيء جداً مع وعي منخفض فشل تنفسي حتى يثبت غيره." },
      { en: "Circulation may later suffer, yet the primary failure here is ventilation and gas exchange.", ar: "دوران قد يعاني لاحقاً، لكن فشلاً أولياً هنا تهوية وتبادل غاز." },
    ],
  },
  "q-L08-020-06": {
    vignette: { en: "Blood gas results are compared for a patient with suspected ventilatory failure.", ar: "تقارن نتائج غاز دم لمريض باشتباه فشل تهوية." },
    optionRationales: [
      { en: "Those values are broadly normal and do not show acidosis or carbon dioxide retention.", ar: "تلك قيم طبيعية عموماً ولا تظهر حماضاً أو احتباس ثاني أكسيد كربون." },
      { en: "Correct — acidosis with high carbon dioxide and low oxygen fits acute type two failure.", ar: "صحيح — حماض مع ثاني أكسيد كربون عالٍ وأكسجين منخفض يناسب فشل نوع ثانٍ حاداً." },
      { en: "Alkalosis with low carbon dioxide indicates hyperventilation, opposite to type two failure.", ar: "قلاء مع ثاني أكسيد كربون منخفض يشير لفرط تهوية عكس فشل نوع ثانٍ." },
      { en: "Near-normal pH and carbon dioxide do not define hypercapnic respiratory failure.", ar: "pH وثاني أكسيد كربون شبه طبيعيين لا يعرفان فشلاً تنفسياً فرط كربونياً." },
    ],
  },
  "q-L08-020-07": {
    vignette: { en: "A hypoxic patient pulls at the oxygen mask and becomes increasingly agitated.", ar: "مريض ناقص أكسجة يشد قناع أكسجين ويصبح هائجاً متزايداً." },
    optionRationales: [
      { en: "Sedating before checking oxygenation can depress ventilation and mask worsening hypoxia.", ar: "تخدير قبل فحص أكسجة قد يثبط تهوية ويخفي نقص أكسجة متسوئاً." },
      { en: "Restraint increases oxygen demand and distress without treating the cause of agitation.", ar: "تقييد يزيد طلب أكسجين وضائقة بلا علاج سبب هياج." },
      { en: "Correct — agitation is an early hypoxia sign, so oxygenation and airway are checked first.", ar: "صحيح — هياج علامة نقص أكسجة مبكرة، فيفحص أكسجة ومجرى هواء أولاً." },
      { en: "Ignoring agitation misses a warning sign that may precede exhaustion and arrest.", ar: "تجاهل هياج يفوّت علامة تحذير قد تسبق إنهاكاً وتوقفاً." },
    ],
  },
  "q-L08-020-08": {
    vignette: { en: "A patient needs warmed humidified oxygen at high flow through nasal prongs.", ar: "مريض يحتاج أكسجيناً دافئاً مرطباً بتدفق عالٍ عبر شوكات أنفية." },
    optionRationales: [
      { en: "A simple mask gives variable oxygen without the heated humidified high-flow system described.", ar: "قناع بسيط يعطي أكسجيناً متغيراً بلا نظام تدفق عالٍ ساخن مرطب موصوف." },
      { en: "Venturi devices deliver controlled concentrations by mask, not humidified high-flow nasal therapy.", ar: "أجهزة فنتوري توصل تركيزات مضبوطة بقناع لا علاجاً أنفياً مرطباً عالي تدفق." },
      { en: "A nebuliser delivers inhaled medication mist, not sustained humidified high-flow oxygen support.", ar: "مرذاذ يوصل رذاذ دواء مستنشق لا دعم أكسجين مرطب عالي تدفق مستدام." },
      { en: "Correct — high-flow nasal oxygen provides warmed humidified flow through prongs with some positive pressure.", ar: "صحيح — أكسجين أنفي عالي تدفق يوفر تدفقاً دافئاً مرطباً عبر شوكات مع بعض ضغط إيجابي." },
    ],
  },
  "q-L08-020-09": {
    vignette: { en: "A patient in respiratory failure needs more oxygen and is tiring despite treatment.", ar: "مريض بفشل تنفسي يحتاج أكسجيناً أكثر ويتعب رغم علاج." },
    optionRationales: [
      { en: "Correct — early critical care escalation brings advanced airway and ventilation support before arrest.", ar: "صحيح — تصعيد رعاية حرجة مبكر يجلب دعم مجرى هواء وتهوية متقدماً قبل توقف." },
      { en: "Waiting allows exhaustion, acidosis and hypoxia to progress toward respiratory arrest.", ar: "انتظار يسمح لإنهاك وحماض ونقص أكسجة بالتقدم نحو توقف تنفسي." },
      { en: "More sedation depresses respiratory drive and can convert deterioration into arrest.", ar: "تخدير أكثر يثبط دافع تنفس وقد يحول تدهوراً لتوقف." },
      { en: "Discharge is unsafe in deteriorating respiratory failure needing escalating support.", ar: "خروج غير آمن في فشل تنفسي متدهور يحتاج دعماً متصاعداً." },
    ],
  },
  "q-L08-020-10": {
    vignette: { en: "A COPD patient becomes drowsy on uncontrolled oxygen with acidotic hypercapnic gas.", ar: "مريض انسداد رئوي مزمن يصبح نعساناً على أكسجين غير مضبوط بغاز حماضي فرط كربوني." },
    optionRationales: [
      { en: "More oxygen can worsen carbon dioxide retention and drowsiness in susceptible COPD patients.", ar: "أكسجين أكثر قد يسوء احتباس ثاني أكسيد كربون ونعاساً في مرضى انسداد حساسين." },
      { en: "Correct — controlled oxygen to target plus escalation for non-invasive ventilation treats worsening hypercapnia.", ar: "صحيح — أكسجين مضبوط لهدف مع تصعيد لتهوية غير باضعة يعالج فرط كربونية متسوئة." },
      { en: "Sedation further depresses ventilation and consciousness in already hypercapnic failure.", ar: "تخدير يثبط أكثر تهوية ووعياً في فشل فرط كربوني أصلاً." },
      { en: "Observation alone ignores acidosis and drowsiness that need active ventilatory support.", ar: "ملاحظة وحدها تتجاهل حماضاً ونعاساً يحتاجان دعم تهوية نشطاً." },
    ],
  },
  "q-L08-020-11": {
    vignette: { en: "A patient with respiratory failure is exhausted, drowsy and remains acidotic despite support.", ar: "مريض بفشل تنفسي منهك ونعسان ويبقى حماضياً رغم دعم." },
    optionRationales: [
      { en: "Mild breathlessness without exhaustion or acidosis does not justify invasive intubation risks.", ar: "ضيق نفس خفيف بلا إنهاك أو حماض لا يبرر مخاطر تنبيب باضع." },
      { en: "Normal gases show adequate gas exchange, so intubation is not indicated by them.", ar: "غازات طبيعية تظهر تبادل غاز كافياً، فتنبيب غير مستطب بها." },
      { en: "Correct — exhaustion, falling consciousness and persistent acidosis indicate failing ventilation needing intubation.", ar: "صحيح — إنهاك وهبوط وعي وحماض مستمر يشيرون لتهوية فاشلة تحتاج تنبيباً." },
      { en: "Cough alone is non-specific and never an intubation indication without failure signs.", ar: "سعال وحده غير محدد ولا استطباب تنبيب أبداً بلا علامات فشل." },
    ],
  },
  "q-L08-020-12": {
    vignette: { en: "Handover lists four patients and the nurse must choose who to assess first.", ar: "تسليم يسرد أربعة مرضى والممرضة يجب أن تختار من تقيم أولاً." },
    optionRationales: [
      { en: "That breathing rate and saturation are comparatively reassuring and can wait briefly.", ar: "معدل تنفس وتشبع ذانك مطمئنان نسبياً ويمكن أن ينتظرا قليلاً." },
      { en: "Anxiety needs assessment, but normal-range breathing is less urgent than bradypnoeic hypoxia.", ar: "قلق يحتاج تقييماً، لكن تنفساً بمدى طبيعي أقل إلحاحاً من نقص أكسجة بطيء تنفس." },
      { en: "Mild cough without distress or hypoxia is the lowest immediate priority here.", ar: "سعال خفيف بلا ضائقة أو نقص أكسجة أدنى أولوية فورية هنا." },
      { en: "Correct — slow breathing, low saturation and drowsiness suggest imminent respiratory arrest needing first assessment.", ar: "صحيح — تنفس بطيء وتشبع منخفض ونعاس توحي بتوقف تنفسي وشيك يحتاج تقييماً أولاً." },
    ],
  },
};
