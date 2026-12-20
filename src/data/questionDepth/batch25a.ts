/**
 * Batch 25A question depth — quiz-NV-L14-001 (Triage), -004 (Primary Survey),
 * -005 (Airway), -007 (BLS), -008 (ALS), -012 (Shock).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: question text, options
 * and correct answers are NOT changed. English first, Arabic underneath.
 * No drug doses are stated. Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH25A_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // ---- Triage (quiz-NV-L14-001) ----
  'q-L14-001-01': {
    vignette: { en: 'Two patients arrive together; one is chatting with a sprained ankle, the other is pale and breathless.', ar: 'مريضان يصلان معاً؛ أحدهما يتحدث مع التواء كاحل، والآخر شاحب وضيق النفس.' },
    optionRationales: [
      { en: 'Arrival order is a queue, not triage; the breathless patient cannot safely wait behind a minor injury.', ar: 'ترتيب الوصول طابور لا فرز؛ المريض ضيق النفس لا يستطيع الانتظار بأمان خلف إصابة بسيطة.' },
      { en: 'A firm diagnosis often comes later; triage acts on presenting urgency before the cause is proven.', ar: 'التشخيص المؤكد يأتي غالباً لاحقاً؛ الفرز يعمل على إلحاح العرض قبل إثبات السبب.' },
      { en: 'Correct — priority follows clinical urgency and the maximum safe wait, so the sickest are seen first.', ar: 'صحيح — الأولوية تتبع الإلحاح السريري وأقصى انتظار آمن، فيُرى الأشد مرضاً أولاً.' },
      { en: 'Insurance or payment status must never decide who is assessed first in an emergency.', ar: 'حالة التأمين أو الدفع يجب ألا تقرر أبداً من يُقيّم أولاً في الطوارئ.' },
    ],
  },
  'q-L14-001-02': {
    vignette: { en: 'A triage nurse assigns orange to a patient with severe pain and abnormal observations.', ar: 'ممرضة فرز تعطي البرتقالي لمريض بألم شديد وملاحظات غير طبيعية.' },
    optionRationales: [
      { en: 'Immediate assessment is the red category; orange is very urgent but allows a short target time.', ar: 'التقييم الفوري فئة الأحمر؛ البرتقالي عاجل جداً لكنه يسمح بوقت هدف قصير.' },
      { en: 'That long wait belongs to the lowest priorities and would be unsafe for a very urgent patient.', ar: 'هذا الانتظار الطويل يخص أدنى الأولويات وسيكون غير آمن لمريض عاجل جداً.' },
      { en: 'That is the yellow, urgent target; using it for orange would under-triage this patient.', ar: 'هذا هدف الأصفر العاجل؛ واستخدامه للبرتقالي سيقلل فرز هذا المريض.' },
      { en: 'Correct — orange means very urgent and should be seen within this short target time.', ar: 'صحيح — البرتقالي يعني عاجلاً جداً ويجب أن يُرى خلال هذا الوقت الهدف القصير.' },
    ],
  },
  'q-L14-001-03': {
    vignette: { en: 'Two nurses triage similar patients and must reach the same priority for consistency.', ar: 'ممرضتان تفرزان مريضين متشابهين ويجب أن تصلا لنفس الأولوية للاتساق.' },
    optionRationales: [
      { en: 'Correct — discriminators are defined findings, such as observation thresholds and pain severity, that set priority consistently.', ar: 'صحيح — المميزات نتائج محددة كعتبات الملاحظات وشدة الألم تحدد الأولوية باتساق.' },
      { en: 'Personal opinion varies between nurses; discriminators exist precisely to replace guesswork with defined findings.', ar: 'الرأي الشخصي يختلف بين الممرضات؛ المميزات موجودة تحديداً لاستبدال التخمين بنتائج محددة.' },
      { en: 'Diagnosis may be unknown at triage; discriminators work from presenting signs and symptoms.', ar: 'قد يكون التشخيص مجهولاً عند الفرز؛ المميزات تعمل من العلامات والأعراض المقدمة.' },
      { en: 'Crowding affects flow, not an individual patient clinical discriminator or priority category.', ar: 'الازدحام يؤثر في التدفق لا في مميز سريري أو فئة أولوية لمريض بعينه.' },
    ],
  },
  'q-L14-001-04': {
    vignette: { en: 'A man triaged green returns to the desk saying his pain is worse and the room is spinning.', ar: 'رجل فُرز أخضر يعود للمكتب قائلاً إن ألمه أسوأ والغرفة تدور به.' },
    optionRationales: [
      { en: 'Keeping the old priority ignores new symptoms that may signal bleeding, sepsis or another deterioration.', ar: 'إبقاء الأولوية القديمة يتجاهل أعراضاً جديدة قد تشير لنزيف أو إنتان أو تدهور آخر.' },
      { en: 'Correct — re-triage with fresh vital signs, because condition change demands a new priority decision.', ar: 'صحيح — أعد الفرز بعلامات حيوية جديدة، لأن تغير الحالة يتطلب قرار أولوية جديداً.' },
      { en: 'Sending home a dizzy patient with worsening pain risks missing a serious evolving problem.', ar: 'إرسال مريض دائخ بألم متفاقم للبيت يهدد بتفويت مشكلة خطيرة متطورة.' },
      { en: 'Waiting his turn assumes the first assessment still holds, which his new symptoms contradict.', ar: 'انتظار دوره يفترض أن التقييم الأول ما زال صالحاً، وهو ما تناقضه أعراضه الجديدة.' },
    ],
  },
  'q-L14-001-05': {
    vignette: { en: 'An older woman says she just feels weak and looks comfortable sitting in the waiting area.', ar: 'امرأة مسنة تقول إنها تشعر فقط بضعف وتبدو مرتاحة جالسة في منطقة الانتظار.' },
    optionRationales: [
      { en: 'An obvious deformity is visible and usually triggers an appropriately high priority and analgesia.', ar: 'تشوه واضح مرئي ويطلق عادة أولوية عالية مناسبة وتسكيناً للألم.' },
      { en: 'A visible burn is assessed by size and depth, so its severity is less easily underestimated.', ar: 'حرق مرئي يُقيّم بالحجم والعمق، فشدته أقل سهولة في التقليل منها.' },
      { en: 'Correct — vague weakness in an older person can hide sepsis or a cardiac event and is easily under-triaged.', ar: 'صحيح — ضعف غامض في مسنة قد يخفي إنتاناً أو حدثاً قلبياً ويُقلل فرزه بسهولة.' },
      { en: 'Severe bleeding is dramatic and immediately recognised, so it is rarely given too low a priority.', ar: 'نزيف شديد درامي ويُتعرف فوراً، فنادراً ما يعطى أولوية منخفضة جداً.' },
    ],
  },
  'q-L14-001-06': {
    vignette: { en: 'A patient with vague malaise is triaged, but one observation is skipped in the rush.', ar: 'مريض بتوعك غامض يُفرز، لكن ملاحظة واحدة تُتخطى في العجلة.' },
    optionRationales: [
      { en: 'Pulse is important and usually recorded; it is not the observation most often omitted.', ar: 'النبض مهم ويُسجل عادة؛ ليس الملاحظة الأكثر تخطياً.' },
      { en: 'Saturation is routinely measured with a probe and rarely the forgotten observation here.', ar: 'التشبع يُقاس روتينياً بمسبار ونادراً ما يكون الملاحظة المنسية هنا.' },
      { en: 'Blood pressure is a standard triage measurement and is seldom the one left out.', ar: 'ضغط الدم قياس فرز قياسي ونادراً ما يكون المتروك.' },
      { en: 'Correct — temperature is often skipped, yet fever or hypothermia can reveal sepsis needing urgent priority.', ar: 'صحيح — الحرارة تُتخطى غالباً، لكن الحمى أو انخفاضها قد يكشف إنتاناً يحتاج أولوية عاجلة.' },
    ],
  },
  'q-L14-001-07': {
    vignette: { en: 'Several stable patients are sent to resuscitation bays while a genuinely critical patient arrives.', ar: 'عدة مرضى مستقرين يُرسلون لأسرّة الإنعاش بينما يصل مريض حرج فعلاً.' },
    optionRationales: [
      { en: 'Correct — over-triage fills resuscitation capacity with stable patients and delays care for true emergencies.', ar: 'صحيح — الإفراط في الفرز يملأ قدرة الإنعاش بمرضى مستقرين ويؤخر رعاية الطوارئ الحقيقية.' },
      { en: 'It has real consequences: staff, monitors and bays are finite and get diverted from sicker patients.', ar: 'له عواقب حقيقية: الطاقم والمراقبات والأسرّة محدودة وتُحوّل عن مرضى أشد مرضاً.' },
      { en: 'Flow worsens, because high-acuity areas clog with patients who could safely wait elsewhere.', ar: 'التدفق يسوء لأن مناطق الحدة العالية تنسد بمرضى يمكنهم الانتظار بأمان elsewhere.' },
      { en: 'Documentation is unchanged; the harm is misallocated capacity, not paperwork.', ar: 'التوثيق لا يتغير؛ الضرر قدرة موزعة خطأ لا أوراق.' },
    ],
  },
  'q-L14-001-08': {
    vignette: { en: 'A sweaty man clutching his chest says the pain spreads into his jaw.', ar: 'رجل متعرق يمسك صدره يقول إن الألم ينتشر إلى فكه.' },
    optionRationales: [
      { en: 'Blue is the lowest priority for non-urgent problems and would dangerously delay a possible heart attack.', ar: 'الأزرق أدنى أولوية لمشاكل غير عاجلة وسيؤخر بخطر نوبة قلبية محتملة.' },
      { en: 'Green allows a long wait, which is unsafe when acute coronary syndrome is possible.', ar: 'الأخضر يسمح بانتظار طويل غير آمن عند احتمال متلازمة تاجية حادة.' },
      { en: 'Correct — this presentation suggests acute coronary syndrome and needs immediate assessment and ECG.', ar: 'صحيح — هذا العرض يوحي بمتلازمة تاجية حادة ويحتاج تقييماً وتخطيط قلب فوريين.' },
      { en: 'Waiting an hour risks arrhythmia or infarction progressing without monitoring or treatment.', ar: 'انتظار ساعة يهدد بتقدم اضطراب نظم أو احتشاء دون مراقبة أو علاج.' },
    ],
  },
  'q-L14-001-09': {
    vignette: { en: 'A patient has mild pain but one observation is severely abnormal at triage.', ar: 'مريض بألم خفيف لكن ملاحظة واحدة غير طبيعية بشدة عند الفرز.' },
    optionRationales: [
      { en: 'Preference matters for experience, but it cannot override a dangerous clinical finding.', ar: 'التفضيل مهم للتجربة لكنه لا يستطيع تجاوز نتيجة سريرية خطيرة.' },
      { en: 'Averaging findings dilutes the one life-threatening abnormality among reassuring ones.', ar: 'متوسط النتائج يخفف الشذوذ الواحد المهدد للحياة بين نتائج مطمئنة.' },
      { en: 'Correct — the worst discriminator sets priority, so the most dangerous finding is acted on first.', ar: 'صحيح — أسوأ مميز يحدد الأولوية، فيُتصرف على أخطر نتيجة أولاً.' },
      { en: 'The first finding may be trivial; later, worse discriminators must still raise the priority.', ar: 'النتيجة الأولى قد تكون تافهة؛ المميزات الأسوأ اللاحقة يجب أن ترفع الأولوية.' },
    ],
  },
  'q-L14-001-10': {
    vignette: { en: 'A triaged patient deteriorates later and the team reviews how priority was decided.', ar: 'مريض مفروز يتدهور لاحقاً والفريق يراجع كيف قُررت الأولوية.' },
    optionRationales: [
      { en: 'Colour alone shows no reasoning and cannot defend or explain the decision afterwards.', ar: 'اللون وحده لا يظهر منطقاً ولا يستطيع الدفاع عن القرار أو شرحه لاحقاً.' },
      { en: 'Expected stay is a flow estimate, not part of the clinical triage record.', ar: 'الإقامة المتوقعة تقدير تدفق لا جزء من سجل الفرز السريري.' },
      { en: 'Diagnosis is often unproven at triage and is not what the triage record must contain.', ar: 'التشخيص غالباً غير مثبت عند الفرز وليس ما يجب أن يحتويه سجل الفرز.' },
      { en: 'Correct — chart, discriminators, vital signs, priority and time show a systematic, defensible decision.', ar: 'صحيح — المخطط والمميزات والعلامات الحيوية والأولوية والوقت تظهر قراراً منهجياً قابلاً للدفاع.' },
    ],
  },
  'q-L14-001-11': {
    vignette: { en: 'A previously restless waiting patient is now quiet, slumped and hard to rouse.', ar: 'مريض منتظر كان قلقاً أصبح الآن هادئاً منحنياً وصعب الإيقاظ.' },
    optionRationales: [
      { en: 'Correct — new drowsiness may mean hypoxia, hypoglycaemia, sepsis or head injury and needs immediate reassessment.', ar: 'صحيح — نعاس جديد قد يعني نقص أكسجة أو سكر أو إنتاناً أو إصابة رأس ويحتاج إعادة تقييم فورية.' },
      { en: 'Assuming rest misses deterioration; quietness after agitation is a classic warning sign.', ar: 'افتراض الراحة يفوّت التدهور؛ الهدوء بعد هياج علامة تحذير كلاسيكية.' },
      { en: 'Calling later leaves an unmonitored patient whose consciousness is already falling.', ar: 'النداء لاحقاً يترك مريضاً غير مراقب وعيه يهبط أصلاً.' },
      { en: 'Family can alert staff, but clinical reassessment is the nurse responsibility, not theirs.', ar: 'العائلة تستطيع تنبيه الطاقم، لكن إعادة التقييم السريري مسؤولية الممرضة لا مسؤوليتهم.' },
    ],
  },
  'q-L14-001-12': {
    vignette: { en: 'A department reviews why waiting patients are checked again at intervals.', ar: 'قسم يراجع لماذا يُفحص المرضى المنتظرون مرة أخرى على فترات.' },
    optionRationales: [
      { en: 'Triage does not diagnose; it sorts urgency while diagnosis is still being established.', ar: 'الفرز لا يشخص؛ يرتب الإلحاح بينما التشخيص ما زال يُثبت.' },
      { en: 'Correct — triage is dynamic prioritisation, repeated whenever the patient condition changes.', ar: 'صحيح — الفرز ترتيب أولويات ديناميكي يتكرر كلما تغيرت حالة المريض.' },
      { en: 'It is clinical and repeated, not a single clerical entry made at the door.', ar: 'هو سريري ومتكرر لا إدخال كتابي واحد عند الباب.' },
      { en: 'Treatment follows assessment; triage decides order and speed, not the therapy itself.', ar: 'العلاج يتبع التقييم؛ الفرز يقرر الترتيب والسرعة لا العلاج نفسه.' },
    ],
  },
  // ---- Primary Survey (quiz-NV-L14-004) ----
  'q-L14-004-01': {
    vignette: { en: 'A deteriorating patient arrives and the nurse works through a fixed sequence of checks.', ar: 'مريض متدهور يصل والممرضة تعمل عبر تسلسل ثابت من الفحوص.' },
    optionRationales: [
      { en: 'Correct — Airway, Breathing, Circulation, Disability, Exposure follows the order in which threats kill.', ar: 'صحيح — مجرى الهواء والتنفس والدورة والعجز والكشف يتبع ترتيب قتل التهديدات.' },
      { en: 'Those are general care-process words, not the life-threat sequence used in emergencies.', ar: 'تلك كلمات عملية رعاية عامة لا تسلسل تهديد الحياة المستخدم في الطوارئ.' },
      { en: 'Bleeding and drugs matter in context, but they are not what these letters stand for.', ar: 'النزيف والأدوية مهمان في السياق لكنهما ليسا ما تعنيه هذه الحروف.' },
      { en: 'This mixes fragments of assessment without the recognised airway-to-exposure order.', ar: 'هذا يخلط أجزاء تقييم دون ترتيب مجرى الهواء إلى الكشف المعروف.' },
    ],
  },
  'q-L14-004-02': {
    vignette: { en: 'During assessment the nurse finds an obstructed airway with gurgling sounds.', ar: 'أثناء التقييم تجد الممرضة مجرى هواء مسدوداً بأصوات غرغرة.' },
    optionRationales: [
      { en: 'Finishing first lets hypoxia progress while a treatable obstruction is already known.', ar: 'الإنهاء أولاً يترك نقص الأكسجة يتقدم بينما انسداد قابل للعلاج معروف أصلاً.' },
      { en: 'Senior help is valuable, but calling must not delay immediate airway action by the nurse present.', ar: 'مساعدة الأقدم قيمة، لكن النداء يجب ألا يؤخر إجراء مجرى هواء فورياً من الممرضة الحاضرة.' },
      { en: 'Documentation follows action; writing while the airway blocks helps nobody.', ar: 'التوثيق يتبع الإجراء؛ الكتابة بينما مجرى الهواء مسدود لا تساعد أحداً.' },
      { en: 'Correct — treat each life threat as it is found, then reassess before moving on.', ar: 'صحيح — عالج كل تهديد حياة عند إيجاده ثم أعد التقييم قبل المتابعة.' },
    ],
  },
  'q-L14-004-03': {
    vignette: { en: 'A trauma patient arrives with blood spurting from a leg wound and a noisy airway.', ar: 'مريض رض يصل بدم يندفع من جرح ساق ومجرى هواء صاخب.' },
    optionRationales: [
      { en: 'Correct — catastrophic haemorrhage is controlled first in trauma because exsanguination kills fastest.', ar: 'صحيح — النزيف الكارثي يُسيطر عليه أولاً في الرض لأن النزف حتى الموت يقتل أسرع.' },
      { en: 'Standard order would delay bleeding control while the patient exsanguinates in front of you.', ar: 'الترتيب القياسي سيؤخر السيطرة على النزيف بينما المريض ينزف أمامك.' },
      { en: 'Reversing the whole sequence has no basis and would delay both bleeding and airway care.', ar: 'عكس التسلسل كله بلا أساس وسيؤخر رعاية النزيف ومجرى الهواء معاً.' },
      { en: 'Breathing before catastrophic bleeding still leaves the fastest killer untreated.', ar: 'التنفس قبل نزيف كارثي يترك أسرع قاتل دون علاج.' },
    ],
  },
  'q-L14-004-04': {
    vignette: { en: 'A patient with a swollen face after an allergic reaction is assessed at A.', ar: 'مريض بوجه متورم بعد تفاعل تحسسي يُقيّم عند مجرى الهواء.' },
    optionRationales: [
      { en: 'Full sentences show a currently patent airway and are reassuring, not concerning.', ar: 'جمل كاملة تظهر مجرى هواء مفتوحاً حالياً وهي مطمئنة لا مقلقة.' },
      { en: 'Correct — stridor at rest means significant upper airway narrowing and imminent obstruction.', ar: 'صحيح — صرير عند الراحة يعني تضيقاً مهماً في مجرى الهواء العلوي وانسداداً وشيكاً.' },
      { en: 'Dry lips suggest dehydration, not an airway about to obstruct.', ar: 'شفاه جافة توحي بجفاف لا بمجرى هواء على وشك الانسداد.' },
      { en: 'Mild hoarseness after shouting is expected and far less ominous than stridor at rest.', ar: 'بحة خفيفة بعد صراخ متوقعة وأقل خطورة بكثير من صرير عند الراحة.' },
    ],
  },
  'q-L14-004-05': {
    vignette: { en: 'A ward patient looks slightly worse each hour, though the monitor still looks acceptable.', ar: 'مريض جناح يبدو أسوأ قليلاً كل ساعة رغم أن المراقب ما زال مقبولاً.' },
    optionRationales: [
      { en: 'Saturation is defended by compensation and often falls late, especially with supplemental oxygen.', ar: 'التشبع يُدافع عنه بالتعويض وغالباً يهبط متأخراً خاصة مع أكسجين إضافي.' },
      { en: 'Blood pressure is maintained until late shock, so it is a poor earliest warning.', ar: 'ضغط الدم يُحافظ عليه حتى صدمة متأخرة، فهو تحذير مبكر ضعيف.' },
      { en: 'Correct — respiratory rate rises earliest as the body compensates, before saturation or pressure fall.', ar: 'صحيح — معدل التنفس يرتفع أبكر مع تعويض الجسم قبل هبوط التشبع أو الضغط.' },
      { en: 'Temperature changes reflect infection or environment, not the earliest breathing deterioration.', ar: 'تغيرات الحرارة تعكس عدوى أو بيئة لا أبكر تدهور تنفس.' },
    ],
  },
  'q-L14-004-06': {
    vignette: { en: 'A patient after surgery is pale and clammy with a thready pulse.', ar: 'مريض بعد جراحة شاحب ورطب بنبض خيطي.' },
    optionRationales: [
      { en: 'Airway concerns voice, stridor and obstruction, not skin perfusion and pulse quality.', ar: 'مجرى الهواء يخص الصوت والصرير والانسداد لا تروية الجلد وجودة النبض.' },
      { en: 'Breathing concerns rate, effort and saturation; these are perfusion signs instead.', ar: 'التنفس يخص المعدل والجهد والتشبع؛ هذه علامات تروية بدلاً من ذلك.' },
      { en: 'Correct — pale clammy skin, delayed refill and weak pulse are circulation findings of poor perfusion.', ar: 'صحيح — جلد شاحب رطب وامتلاء متأخر ونبض ضعيف نتائج دورة لتروية ضعيفة.' },
      { en: 'Exposure looks for hidden injury; it does not classify these perfusion signs.', ar: 'الكشف يبحث عن إصابة مخفية؛ لا يصنف علامات التروية هذه.' },
    ],
  },
  'q-L14-004-07': {
    vignette: { en: 'A patient is found drowsy and the nurse reaches D in the assessment.', ar: 'مريض يُوجد نعساناً والممرضة تصل للعجز في التقييم.' },
    optionRationales: [
      { en: 'Correct — pupils and glucose find rapidly reversible or surgically urgent causes of reduced consciousness.', ar: 'صحيح — الحدقتان والجلوكوز يجدان أسباباً قابلة للعكس سريعاً أو جراحية عاجلة لانخفاض الوعي.' },
      { en: 'Pressure and temperature belong to circulation and exposure, not the core disability checks.', ar: 'الضغط والحرارة يخصان الدورة والكشف لا فحوص العجز الأساسية.' },
      { en: 'Urine and weight track trends over hours; they do not explain drowsiness now.', ar: 'البول والوزن يتابعان اتجاهات عبر ساعات؛ لا يفسران النعاس الآن.' },
      { en: 'Pain and mobility matter later, but neither identifies a reversible cause of coma.', ar: 'الألم والحركة مهمان لاحقاً لكن لا يحدد أيهما سبباً قابلاً للعكس للغيبوبة.' },
    ],
  },
  'q-L14-004-08': {
    vignette: { en: 'A trauma patient is fully exposed for examination on a cold trolley.', ar: 'مريض رض يُكشف بالكامل للفحص على نقالة باردة.' },
    optionRationales: [
      { en: 'Clothing left on hides bleeding and injury; dignity is protected with screens and prompt covering.', ar: 'ترك الملابس يخفي نزيفاً وإصابة؛ الكرامة تُحمى بستائر وتغطية سريعة.' },
      { en: 'Correct — expose to find hidden injury, then cover and warm because hypothermia worsens clotting.', ar: 'صحيح — اكشف لإيجاد إصابة مخفية ثم غطِّ ودفئ لأن انخفاض الحرارة يسوء التجلط.' },
      { en: 'Examination requires touch; avoiding it misses tenderness, deformity and concealed bleeding.', ar: 'الفحص يتطلب لمساً؛ تجنبه يفوّت إيلاماً وتشوهاً ونزيفاً مخفياً.' },
      { en: 'Delaying exposure to the ward leaves life-threatening hidden injury undiscovered.', ar: 'تأخير الكشف للجناح يترك إصابة مخفية مهددة للحياة غير مكتشفة.' },
    ],
  },
  'q-L14-004-09': {
    vignette: { en: 'A patient has just been intubated after a deteriorating airway.', ar: 'مريض أُنبّب للتو بعد مجرى هواء متدهور.' },
    optionRationales: [
      { en: 'Moving on assumes the tube works; misplacement or obstruction can kill silently meanwhile.', ar: 'المتابعة تفترض أن الأنبوب يعمل؛ سوء وضع أو انسداد قد يقتل بصمت في الأثناء.' },
      { en: 'Documentation records care but does not confirm the airway is actually ventilating.', ar: 'التوثيق يسجل الرعاية لكنه لا يؤكد أن مجرى الهواء يهوّي فعلاً.' },
      { en: 'Correct — reassess airway and breathing to confirm tube position and that ventilation improved.', ar: 'صحيح — أعد تقييم مجرى الهواء والتنفس لتأكيد وضع الأنبوب وتحسن التهوية.' },
      { en: 'Waiting hours abandons a patient whose new airway needs immediate confirmation.', ar: 'انتظار ساعات يهجر مريضاً مجرى هوائه الجديد يحتاج تأكيداً فورياً.' },
    ],
  },
  'q-L14-004-10': {
    vignette: { en: 'A nurse hands a resuscitated patient to the critical care team.', ar: 'ممرضة تسلم مريضاً مُنعشاً لفريق العناية الحرجة.' },
    optionRationales: [
      { en: 'Address is administrative and tells the team nothing about the clinical problem.', ar: 'العنوان إداري ولا يخبر الفريق شيئاً عن المشكلة السريرية.' },
      { en: 'Arrival time alone gives no problem, intervention or trend to guide decisions.', ar: 'وقت الوصول وحده لا يعطي مشكلة أو تدخلاً أو اتجاهاً لتوجيه القرارات.' },
      { en: 'Staff numbers do not describe the patient condition or response to treatment.', ar: 'أعداد الطاقم لا تصف حالة المريض أو استجابته للعلاج.' },
      { en: 'Correct — problem, actions taken and whether the patient is improving drive the next decisions.', ar: 'صحيح — المشكلة والإجراءات المتخذة وهل المريض يتحسن تقود القرارات التالية.' },
    ],
  },
  'q-L14-004-11': {
    vignette: { en: 'Mid-assessment a talking patient stops responding and begins gurgling.', ar: 'وسط التقييم يتوقف مريض متحدث عن الاستجابة ويبدأ بالغرغرة.' },
    optionRationales: [
      { en: 'Correct — return to A, suction or reposition the airway, and reassess before anything else.', ar: 'صحيح — عد لمجرى الهواء واشفط أو أعد وضعه وأعد التقييم قبل أي شيء آخر.' },
      { en: 'Circulation checks cannot help while secretions obstruct the airway above them.', ar: 'فحوص الدورة لا تساعد بينما إفرازات تسد مجرى الهواء فوقها.' },
      { en: 'History can wait; an obstructing airway needs hands-on action now.', ar: 'التاريخ يستطيع الانتظار؛ مجرى هواء مسدود يحتاج إجراء عملياً الآن.' },
      { en: 'Recording and waiting lets hypoxia deepen from a reversible obstruction.', ar: 'التسجيل والانتظار يتركان نقص الأكسجة يعمق من انسداد قابل للعكس.' },
    ],
  },
  'q-L14-004-12': {
    vignette: { en: 'A patient has a dramatic open leg wound but is also quietly hypoxic.', ar: 'مريض بجرح ساق مفتوح درامي لكنه أيضاً ناقص أكسجة بهدوء.' },
    optionRationales: [
      { en: 'Recording respiratory rate is good practice and catches early deterioration.', ar: 'تسجيل معدل التنفس ممارسة جيدة ويلتقط التدهور المبكر.' },
      { en: 'Correct — fixation on a dramatic injury is a recognised cause of missed airway and breathing threats.', ar: 'صحيح — التثبيت على إصابة درامية سبب معروف لتفويت تهديدات مجرى الهواء والتنفس.' },
      { en: 'Controlling catastrophic bleeding first in trauma is correct, not an error.', ar: 'السيطرة على نزيف كارثي أولاً في الرض صحيحة لا خطأ.' },
      { en: 'Reassessing after interventions confirms they worked and is essential practice.', ar: 'إعادة التقييم بعد التدخلات تؤكد أنها نجحت وهي ممارسة أساسية.' },
    ],
  },
  // ---- Airway Management (quiz-NV-L14-005) ----
  'q-L14-005-01': {
    vignette: { en: 'A patient with facial swelling develops a harsh noise on breathing in.', ar: 'مريض بتورم وجه يطور صوتاً خشناً عند الشهيق.' },
    optionRationales: [
      { en: 'A near-normal saturation can persist until obstruction is advanced; it is a late reassurance.', ar: 'تشبع شبه طبيعي قد يستمر حتى يتقدم الانسداد؛ هو طمأنينة متأخرة.' },
      { en: 'Correct — stridor with voice change signals upper airway narrowing before saturation falls.', ar: 'صحيح — صرير مع تغير صوت يشير لتضيق مجرى هواء علوي قبل هبوط التشبع.' },
      { en: 'A mild cough is non-specific and does not indicate impending obstruction by itself.', ar: 'سعال خفيف غير محدد ولا يشير لانسداد وشيك وحده.' },
      { en: 'Clear full sentences show air is moving well through the upper airway now.', ar: 'جمل كاملة واضحة تظهر أن الهواء يتحرك جيداً عبر مجرى الهواء العلوي الآن.' },
    ],
  },
  'q-L14-005-02': {
    vignette: { en: 'An unconscious patient after a fall may have injured his neck.', ar: 'مريض فاقد وعي بعد سقوط قد يكون أصاب رقبته.' },
    optionRationales: [
      { en: 'Age alone does not dictate the manoeuvre; suspected neck injury is the deciding factor.', ar: 'العمر وحده لا يملي المناورة؛ اشتباه إصابة رقبة هو العامل الحاسم.' },
      { en: 'Correct — jaw thrust opens the airway without extending the neck, protecting a possibly unstable spine.', ar: 'صحيح — دفع الفك يفتح مجرى الهواء دون مد الرقبة فيحمي عموداً فقرياً ربما غير مستقر.' },
      { en: 'An awake patient usually maintains their own airway and needs neither manoeuvre.', ar: 'مريض مستيقظ يحافظ عادة على مجرى هوائه ولا يحتاج أي مناورة.' },
      { en: 'Vomiting needs suction and positioning; it is not the reason to choose jaw thrust.', ar: 'القيء يحتاج شفطاً ووضعاً؛ ليس سبب اختيار دفع الفك.' },
    ],
  },
  'q-L14-005-03': {
    vignette: { en: 'A man chokes on food but is coughing loudly and forcefully.', ar: 'رجل يختنق بطعام لكنه يسعل بصوت عالٍ وبقوة.' },
    optionRationales: [
      { en: 'Thrusts are for ineffective cough; interrupting an effective cough can worsen obstruction.', ar: 'الدفعات لسعال غير فعال؛ مقاطعة سعال فعال قد تسوء الانسداد.' },
      { en: 'Correct — encourage coughing and monitor, because an effective cough moves more air than thrusts.', ar: 'صحيح — شجع السعال وراقب لأن سعالاً فعالاً يحرك هواء أكثر من الدفعات.' },
      { en: 'A blind sweep can push the object deeper and injure the pharynx.', ar: 'مسح أعمى قد يدفع الجسم أعمق ويصيب البلعوم.' },
      { en: 'CPR starts when the patient becomes unresponsive, not while coughing effectively.', ar: 'الإنعاش يبدأ عندما يصبح المريض غير مستجيب لا أثناء سعال فعال.' },
    ],
  },
  'q-L14-005-04': {
    vignette: { en: 'A drowsy patient gags when an oral airway is attempted.', ar: 'مريض نعسان يتقيأ انعكاسياً عند محاولة مجرى هواء فموي.' },
    optionRationales: [
      { en: 'Deep unconsciousness without gag is exactly when an oropharyngeal airway is used.', ar: 'فقد وعي عميق دون منعكس تقيؤ هو تحديداً وقت استخدام مجرى هواء فموي بلعومي.' },
      { en: 'Correct — an intact gag reflex means the device triggers gagging, vomiting and aspiration risk.', ar: 'صحيح — منعكس تقيؤ سليم يعني أن الجهاز يطلق تقيؤاً وقيئاً وخطر استنشاق.' },
      { en: 'Absence of neck injury is irrelevant to whether this oral device is tolerated.', ar: 'غياب إصابة رقبة لا علاقة له بتحمل هذا الجهاز الفموي.' },
      { en: 'Apnoea with unconsciousness is an indication for airway adjuncts and ventilation.', ar: 'انقطاع نفس مع فقد وعي مؤشر لملحقات مجرى هواء وتهوية.' },
    ],
  },
  'q-L14-005-05': {
    vignette: { en: 'A head-injured patient has clear fluid leaking from one nostril.', ar: 'مريض إصابة رأس بسائل صافٍ يتسرب من منخر واحد.' },
    optionRationales: [
      { en: 'Trismus is actually a reason to choose the nasal route, since the mouth cannot open.', ar: 'الضزز سبب فعلي لاختيار الطريق الأنفي لأن الفم لا يستطيع الفتح.' },
      { en: 'Correct — with a suspected skull base fracture a nasal tube risks intracranial placement.', ar: 'صحيح — مع اشتباه كسر قاعدة جمجمة أنبوب أنفي يهدد بوضع داخل الجمجمة.' },
      { en: 'Spontaneous breathing does not contraindicate a nasopharyngeal airway.', ar: 'تنفس تلقائي لا يمنع مجرى هواء أنفياً بلعومياً.' },
      { en: 'Confusion alone, with gag present, is often why the nasal airway is preferred.', ar: 'ارتباك وحده مع وجود منعكس تقيؤ غالباً سبب تفضيل مجرى الهواء الأنفي.' },
    ],
  },
  'q-L14-005-06': {
    vignette: { en: 'A patient with adjuncts in place is tiring and retaining carbon dioxide.', ar: 'مريض بملحقات في مكانها يتعب ويحتفظ بثاني أكسيد الكربون.' },
    optionRationales: [
      { en: 'Occasional suction is routine care and does not by itself need a definitive airway.', ar: 'شفط أحياناً رعاية روتينية ولا يحتاج وحده مجرى هواء نهائياً.' },
      { en: 'Correct — fatigue with rising carbon dioxide despite adjuncts means ventilation cannot be sustained.', ar: 'صحيح — تعب مع ارتفاع ثاني أكسيد الكربون رغم الملحقات يعني أن التهوية لا تُستدام.' },
      { en: 'A dry mouth needs oral care and fluids assessment, not intubation.', ar: 'فم جاف يحتاج عناية فموية وتقييم سوائل لا تنبيباً.' },
      { en: 'Speaking shows a patent airway and adequate ventilation at present.', ar: 'الكلام يظهر مجرى هواء مفتوحاً وتهوية كافية حالياً.' },
    ],
  },
  'q-L14-005-07': {
    vignette: { en: 'The tube has just passed the cords and the team connects the circuit.', ar: 'الأنبوب مر للتو بالحبال الصوتية والفريق يوصل الدائرة.' },
    optionRationales: [
      { en: 'Oral care matters later; an unconfirmed tube position can be fatal within minutes.', ar: 'العناية الفموية مهمة لاحقاً؛ وضع أنبوب غير مؤكد قد يكون قاتلاً خلال دقائق.' },
      { en: 'Correct — confirm position, secure the tube and record depth before anything else.', ar: 'صحيح — أكد الوضع وثبت الأنبوب وسجل العمق قبل أي شيء آخر.' },
      { en: 'Turning before securing risks dislodging a tube whose position is unverified.', ar: 'التقليب قبل التثبيت يهدد بخلع أنبوب وضعه غير متحقق.' },
      { en: 'Feed through a tube near an unconfirmed airway invites aspiration and delay.', ar: 'تغذية عبر أنبوب قرب مجرى هواء غير مؤكد تدعو لاستنشاق وتأخير.' },
    ],
  },
  'q-L14-005-08': {
    vignette: { en: 'An intubated patient needs turning and a bed change.', ar: 'مريض منبّب يحتاج تقليباً وتغيير سرير.' },
    optionRationales: [
      { en: 'Loosening fixation makes accidental extubation more likely, not less.', ar: 'إرخاء التثبيت يجعل الخلع العرضي أرجح لا أقل.' },
      { en: 'Correct — planned movement with a second person dedicated to holding the tube prevents extubation.', ar: 'صحيح — حركة مخططة مع شخص ثانٍ مخصص لإمساك الأنبوب تمنع الخلع.' },
      { en: 'Deep sedation to coma carries its own harms and is not an extubation strategy.', ar: 'تخدير عميق لغيبوبة له أضراره وليس استراتيجية منع خلع.' },
      { en: 'Frequent suction irritates the airway and does not secure the tube.', ar: 'شفط متكرر يهيج مجرى الهواء ولا يثبت الأنبوب.' },
    ],
  },
  'q-L14-005-09': {
    vignette: { en: 'A nurse checks cuff pressure on a long-term ventilated patient.', ar: 'ممرضة تفحص ضغط الكفة في مريض مهوّى طويل الأمد.' },
    optionRationales: [
      { en: 'Blockage relates to secretions in the lumen, not pressure in the cuff.', ar: 'الانسداد يتعلق بإفرازات في التجويف لا بضغط في الكفة.' },
      { en: 'Correct — too high causes tracheal mucosal ischaemia; too low allows microaspiration past the cuff.', ar: 'صحيح — مرتفع جداً يسبب إقفار مخاطية رغامى؛ منخفض جداً يسمح باستنشاق دقيق حول الكفة.' },
      { en: 'Oral thrush is prevented by oral care, not cuff pressure checks.', ar: 'سلاق فموي يُمنع بعناية فموية لا بفحوص ضغط كفة.' },
      { en: 'Sinusitis relates to nasal tubes; cuff pressure has broader tracheal purposes.', ar: 'التهاب جيوب يتعلق بأنابيب أنفية؛ ضغط الكفة له أغراض رغامية أوسع.' },
    ],
  },
  'q-L14-005-10': {
    vignette: { en: 'A ventilator alarms with high pressure and one side of the chest is still.', ar: 'جهاز تنفس ينذر بضغط مرتفع وجانب واحد من الصدر ساكن.' },
    optionRationales: [
      { en: 'Sedation cannot fix a blocked or displaced tube or a pneumothorax.', ar: 'التخدير لا يستطيع إصلاح أنبوب مسدود أو مزاح أو استرواح صدر.' },
      { en: 'Correct — assess urgently for obstruction, displacement or pneumothorax and call for urgent help.', ar: 'صحيح — قيّم عاجلاً لانسداد أو إزاحة أو استرواح صدر واطلب مساعدة عاجلة.' },
      { en: 'Waiting half an hour leaves a possibly unventilated lung untreated.', ar: 'انتظار نصف ساعة يترك رئة ربما غير مهواة دون علاج.' },
      { en: 'Documenting a life-threatening ventilator problem without action is unsafe.', ar: 'توثيق مشكلة جهاز تنفس مهددة للحياة دون إجراء غير آمن.' },
    ],
  },
  'q-L14-005-11': {
    vignette: { en: 'A breathless patient leans forward on the bed table, refusing to lie back.', ar: 'مريض ضيق نفس ينحني للأمام على طاولة السرير رافضاً الاستلقاء.' },
    optionRationales: [
      { en: 'Forcing him flat worsens breathlessness and ventilation and distresses the patient.', ar: 'إجباره مسطحاً يسوء ضيق النفس والتهوية ويضايق المريض.' },
      { en: 'Correct — allow the upright position he chooses and assess breathing there.', ar: 'صحيح — اسمح بالوضع المستقيم الذي يختاره وقيّم التنفس هناك.' },
      { en: 'Sedation depresses respiratory drive and masks deterioration in breathlessness.', ar: 'التخدير يثبط دافع التنفس ويخفي التدهور في ضيق النفس.' },
      { en: 'Fluid restriction may feature later in some causes, but it is not the immediate response.', ar: 'تقييد السوائل قد يظهر لاحقاً في بعض الأسباب لكنه ليس الاستجابة الفورية.' },
    ],
  },
  'q-L14-005-12': {
    vignette: { en: 'During a choking episode a bystander reaches blindly into the mouth.', ar: 'أثناء نوبة اختناق يمد متفرج يده عمياء داخل الفم.' },
    optionRationales: [
      { en: 'Suction under direct vision is safe and controlled airway practice.', ar: 'شفط تحت رؤية مباشرة ممارسة مجرى هواء آمنة ومسيطر عليها.' },
      { en: 'Correct — a blind finger sweep can push the object deeper and injure the pharynx.', ar: 'صحيح — مسح إصبع أعمى قد يدفع الجسم أعمق ويصيب البلعوم.' },
      { en: 'Jaw thrust is a recognised safe manoeuvre, especially with neck injury.', ar: 'دفع الفك مناورة آمنة معروفة خاصة مع إصابة رقبة.' },
      { en: 'Monitoring respiratory rate detects deterioration and is always appropriate.', ar: 'مراقبة معدل التنفس تكشف التدهور ومناسبة دائماً.' },
    ],
  },
  // ---- Basic Life Support (quiz-NV-L14-007) ----
  'q-L14-007-01': {
    vignette: { en: 'A rescuer starts compressions on an adult who collapsed in the corridor.', ar: 'منقذ يبدأ ضغطات على بالغ انهار في الممر.' },
    optionRationales: [
      { en: 'Too shallow to generate adequate coronary and cerebral perfusion during arrest.', ar: 'ضحل جداً لتوليد تروية تاجية ودماغية كافية أثناء التوقف.' },
      { en: 'Correct — this depth produces adequate cardiac output without excessive injury in adults.', ar: 'صحيح — هذا العمق ينتج نتاجاً قلبياً كافياً دون إصابة مفرطة في البالغين.' },
      { en: 'Too deep, increasing rib and internal injury without improving outcome.', ar: 'عميق جداً يزيد إصابة أضلاع وداخلية دون تحسين نتيجة.' },
      { en: 'Maximum force ignores injury risk and rescuer fatigue; depth has a defined range.', ar: 'قوة قصوى تتجاهل خطر إصابة وإرهاق منقذ؛ للعمق نطاق محدد.' },
    ],
  },
  'q-L14-007-02': {
    vignette: { en: 'A metronome app is set to pace compressions during training.', ar: 'تطبيق إيقاع يُضبط لضبط ضغطات أثناء تدريب.' },
    optionRationales: [
      { en: 'Too slow; cardiac output and coronary perfusion fall below what the brain needs.', ar: 'بطيء جداً؛ النتاج القلبي والتروية التاجية يهبطان دون حاجة الدماغ.' },
      { en: 'Correct — this rate balances output with full recoil and coronary filling time.', ar: 'صحيح — هذا المعدل يوازن النتاج مع ارتداد كامل ووقت امتلاء تاجي.' },
      { en: 'Too fast; depth and recoil suffer and coronary filling time shrinks.', ar: 'سريع جداً؛ العمق والارتداد يعانيان ووقت الامتلاء التاجي ينكمش.' },
      { en: 'Below the recommended range, so perfusion pressure is harder to maintain.', ar: 'دون النطاق الموصى به، فصعب الحفاظ على ضغط التروية.' },
    ],
  },
  'q-L14-007-03': {
    vignette: { en: 'One nurse performs CPR on an adult while help is on the way.', ar: 'ممرضة واحدة تنعش بالغاً بينما المساعدة في الطريق.' },
    optionRationales: [
      { en: 'That ratio applies to two-rescuer infant and child CPR, not a single adult rescuer.', ar: 'تلك النسبة تخص إنعاش رضيع وطفل بمنقذين لا منقذ بالغ وحيداً.' },
      { en: 'Correct — thirty compressions to two breaths is the adult ratio without an advanced airway.', ar: 'صحيح — ثلاثون ضغطة لنفسين نسبة البالغ دون مجرى هواء متقدم.' },
      { en: 'Far too few compressions; interruptions would destroy coronary perfusion pressure.', ar: 'ضغطات قليلة جداً؛ المقاطعات ستدمر ضغط التروية التاجية.' },
      { en: 'Continuous compressions alone fit some lay-rescuer guidance, not this trained scenario.', ar: 'ضغطات مستمرة وحدها تناسب بعض إرشاد منقذ عام لا هذا السيناريو المدرب.' },
    ],
  },
  'q-L14-007-04': {
    vignette: { en: 'An advanced airway is placed and compressions continue without pauses.', ar: 'مجرى هواء متقدم يُوضع والضغطات تستمر دون توقفات.' },
    optionRationales: [
      { en: 'Pausing for breaths is no longer needed once an advanced airway seals the airway.', ar: 'التوقف لأنفاس لم يعد لازماً بمجرد إغلاق مجرى هواء متقدم لمجرى الهواء.' },
      { en: 'Correct — continuous compressions with a breath at this interval maximises coronary perfusion.', ar: 'صحيح — ضغطات مستمرة مع نفس بهذا الفاصل تعظم التروية التاجية.' },
      { en: 'Breaths that frequent raise intrathoracic pressure and reduce venous return.', ar: 'أنفاس بهذا التكرار ترفع ضغط الصدر وتقلل العود الوريدي.' },
      { en: 'Waiting that long between breaths leaves oxygenation neglected during arrest.', ar: 'انتظار كل هذا بين أنفاس يترك الأكسجة مهملة أثناء التوقف.' },
    ],
  },
  'q-L14-007-05': {
    vignette: { en: 'The compressor insists he can continue, but his depth is fading.', ar: 'الضاغط يصر أنه يستطيع الاستمرار لكن عمقه يتلاشى.' },
    optionRationales: [
      { en: 'Changing that often creates unnecessary pauses and disrupts rhythm.', ar: 'تغيير بهذا التكرار يخلق توقفات غير لازمة ويعطل الإيقاع.' },
      { en: 'Correct — quality degrades within this time, often before the rescuer feels tired.', ar: 'صحيح — الجودة تتدهور خلال هذا الوقت غالباً قبل شعور المنقذ بالتعب.' },
      { en: 'By then compressions have usually been shallow for minutes, harming perfusion.', ar: 'بحلول ذلك تكون الضغطات ضحلة عادة منذ دقائق مضرة بالتروية.' },
      { en: 'Far too long; fatigue silently destroys depth and recoil well before then.', ar: 'طويل جداً؛ الإرهاق يدمر العمق والارتداد بصمت قبل ذلك بكثير.' },
    ],
  },
  'q-L14-007-06': {
    vignette: { en: 'The monitor shows a chaotic trace with no pulse during arrest.', ar: 'المراقب يظهر أثراً فوضوياً دون نبض أثناء التوقف.' },
    optionRationales: [
      { en: 'Neither responds to a shock; both need compressions and reversible-cause treatment.', ar: 'لا يستجيب أيهما لصدمة؛ كلاهما يحتاج ضغطات وعلاج سبب قابل للعكس.' },
      { en: 'Correct — only disorganised ventricular activity without output responds to defibrillation.', ar: 'صحيح — فقط نشاط بطيني غير منظم دون نتاج يستجيب لإزالة الرجفان.' },
      { en: 'A slow rhythm with a pulse is managed differently and never shocked as arrest.', ar: 'نظم بطيء مع نبض يدار مختلفاً ولا يُصدم أبداً كتوقف.' },
      { en: 'Atrial fibrillation with a pulse is not a cardiac arrest rhythm to defibrillate.', ar: 'رجفان أذيني مع نبض ليس نظم توقف قلب لإزالة رجفانه.' },
    ],
  },
  'q-L14-007-07': {
    vignette: { en: 'A shock is delivered for ventricular fibrillation in the bay.', ar: 'صدمة تُعطى لرجفان بطيني في منطقة الإنعاش.' },
    optionRationales: [
      { en: 'Pulse checks right after a shock waste perfusion time; a perfusing rhythm rarely returns instantly.', ar: 'فحوص نبض بعد صدمة مباشرة تضيع وقت تروية؛ نظم مروٍّ نادراً ما يعود فوراً.' },
      { en: 'Correct — resume compressions at once to rebuild coronary perfusion pressure.', ar: 'صحيح — استأنف الضغطات فوراً لإعادة بناء ضغط التروية التاجية.' },
      { en: 'Printing the trace delays compressions for information that changes nothing now.', ar: 'طباعة الأثر تؤخر الضغطات لمعلومة لا تغير شيئاً الآن.' },
      { en: 'Drugs follow the algorithm timing and never replace immediate compressions after a shock.', ar: 'الأدوية تتبع توقيت الخوارزمية ولا تحل أبداً محل ضغطات فورية بعد صدمة.' },
    ],
  },
  'q-L14-007-08': {
    vignette: { en: 'A collapsed patient has a medication patch on his wet chest.', ar: 'مريض منهار بلصقة دواء على صدره المبلل.' },
    optionRationales: [
      { en: 'Hair is shaved only if it prevents pad contact, not routinely regardless.', ar: 'الشعر يُحلق فقط إن منع تلامس اللصقات لا روتينياً بغض النظر.' },
      { en: 'Correct — a dry chest and removed patches prevent arcing and poor current delivery.', ar: 'صحيح — صدر جاف ولصقات مزالة تمنع تقوساً وتوصيل تيار ضعيفاً.' },
      { en: 'Breaths do not prepare the chest for pads and delay defibrillation.', ar: 'الأنفاس لا تجهز الصدر للصقات وتؤخر إزالة الرجفان.' },
      { en: 'Glucose matters in assessment, not in making pad contact safe.', ar: 'الجلوكوز مهم في التقييم لا في جعل تلامس اللصقات آمناً.' },
    ],
  },
  'q-L14-007-09': {
    vignette: { en: 'In a noisy arrest the leader assigns a drug task to the team.', ar: 'في توقف صاخب يكلف القائد الفريق بمهمة دواء.' },
    optionRationales: [
      { en: 'An unnamed request lets everyone assume someone else is doing it.', ar: 'طلب غير مسمى يترك الجميع يفترض أن شخصاً آخر يفعله.' },
      { en: 'Correct — naming the person, the task and requiring confirmation prevents omission and duplication.', ar: 'صحيح — تسمية الشخص والمهمة وطلب تأكيد يمنع الإغفال والتكرار.' },
      { en: 'A vague statement assigns nobody and confirms nothing was given.', ar: 'عبارة غامضة لا تكلف أحداً ولا تؤكد إعطاء شيء.' },
      { en: 'No person, timing or confirmation means the drug may never be given.', ar: 'لا شخص أو توقيت أو تأكيد يعني أن الدواء قد لا يعطى أبداً.' },
    ],
  },
  'q-L14-007-10': {
    vignette: { en: 'A visitor collapses, unresponsive and gasping occasionally.', ar: 'زائر ينهار غير مستجيب ويلهث أحياناً.' },
    optionRationales: [
      { en: 'Blood pressure measurement delays the compressions and defibrillation that save life.', ar: 'قياس ضغط الدم يؤخر الضغطات وإزالة الرجفان اللذين ينقذان الحياة.' },
      { en: 'Correct — call for help, start compressions and get the defibrillator immediately.', ar: 'صحيح — اطلب مساعدة وابدأ ضغطات واجلب مزيل الرجفان فوراً.' },
      { en: 'Oxygen by mask cannot circulate without compressions generating flow.', ar: 'أكسجين بقناع لا يستطيع الدوران دون ضغطات تولد تدفقاً.' },
      { en: 'Access matters later; recognition, compressions and defibrillation come first.', ar: 'المنفذ مهم لاحقاً؛ التعرف والضغطات وإزالة الرجفان تأتي أولاً.' },
    ],
  },
  'q-L14-007-11': {
    vignette: { en: 'Compressions keep stopping while the team discusses the rhythm.', ar: 'الضغطات تستمر بالتوقف بينما الفريق يناقش النظم.' },
    optionRationales: [
      { en: 'That depth is within the recommended range and supports survival.', ar: 'ذلك العمق داخل النطاق الموصى به ويدعم البقاء.' },
      { en: 'Correct — coronary perfusion pressure collapses within seconds of stopping compressions.', ar: 'صحيح — ضغط التروية التاجية ينهار خلال ثوانٍ من إيقاف الضغطات.' },
      { en: 'A bag-valve mask is standard ventilation equipment during resuscitation.', ar: 'قناع صمام كيس معدات تهوية قياسية أثناء الإنعاش.' },
      { en: 'Planned compressor changes protect quality and barely interrupt flow.', ar: 'تغييرات ضاغط مخططة تحمي الجودة وبالكاد تقاطع التدفق.' },
    ],
  },
  'q-L14-007-12': {
    vignette: { en: 'Two rescuers resuscitate a child who arrested after breathing failure.', ar: 'منقذان ينعشان طفلاً توقف بعد فشل تنفس.' },
    optionRationales: [
      { en: 'That is the adult and single-rescuer ratio; children need more frequent breaths.', ar: 'تلك نسبة البالغ والمنقذ الوحيد؛ الأطفال يحتاجون أنفاساً أكثر تكراراً.' },
      { en: 'Correct — children often arrest from hypoxia, so two rescuers give breaths more often.', ar: 'صحيح — الأطفال يتوقفون غالباً من نقص أكسجة، فيعطي منقذان أنفاساً أكثر تكراراً.' },
      { en: 'Far too few compressions to maintain coronary perfusion in a child.', ar: 'ضغطات قليلة جداً للحفاظ على تروية تاجية في طفل.' },
      { en: 'Compressions alone ignore the hypoxic cause typical in childhood arrest.', ar: 'ضغطات وحدها تتجاهل سبب نقص الأكسجة النموذجي في توقف طفولة.' },
    ],
  },
  // ---- Advanced Life Support (quiz-NV-L14-008) ----
  'q-L14-008-01': {
    vignette: { en: 'A team leader times cycles during an adult cardiac arrest.', ar: 'قائد فريق يوقت دورات أثناء توقف قلب بالغ.' },
    optionRationales: [
      { en: 'Checking that often creates repeated hands-off pauses that destroy perfusion.', ar: 'فحص بهذا التكرار يخلق توقفات يد متكررة تدمر التروية.' },
      { en: 'Correct — this cycle balances detecting a shockable rhythm with minimal hands-off time.', ar: 'صحيح — هذه الدورة توازن كشف نظم قابل للصدم مع أقل وقت دون يد.' },
      { en: 'Waiting that long could leave a shockable rhythm untreated for minutes.', ar: 'انتظار كل هذا قد يترك نظماً قابلاً للصدم دون علاج لدقائق.' },
      { en: 'Far too long between rhythm decisions in a time-critical arrest.', ar: 'طويل جداً بين قرارات نظم في توقف حساس للوقت.' },
    ],
  },
  'q-L14-008-02': {
    vignette: { en: 'The drug nurse prepares adrenaline during ongoing compressions.', ar: 'ممرضة الأدوية تجهز الأدرينالين أثناء ضغطات مستمرة.' },
    optionRationales: [
      { en: 'Too small and too infrequent to maintain vasoconstriction during resuscitation.', ar: 'صغير جداً وغير متكرر كفاية للحفاظ على انقباض أوعية أثناء الإنعاش.' },
      { en: 'Correct — this is the standard adult arrest dose and interval in the algorithm.', ar: 'صحيح — هذه جرعة وفاصل توقف البالغ القياسيان في الخوارزمية.' },
      { en: 'A single large amount is not the algorithm and risks harm without repeat dosing.', ar: 'كمية كبيرة واحدة ليست الخوارزمية وتهدد بضرر دون جرعات متكررة.' },
      { en: 'Too frequent; excess adrenaline raises myocardial oxygen demand and arrhythmia risk.', ar: 'متكرر جداً؛ أدرينالين زائد يرفع طلب أكسجين عضلة القلب وخطر اضطراب نظم.' },
    ],
  },
  'q-L14-008-03': {
    vignette: { en: 'Ventricular fibrillation persists despite repeated shocks.', ar: 'رجفان بطيني يستمر رغم صدمات متكررة.' },
    optionRationales: [
      { en: 'Antiarrhythmics are not given that early; shocks and compressions come first.', ar: 'مضادات اضطراب النظم لا تعطى مبكراً هكذا؛ الصدمات والضغطات تأتي أولاً.' },
      { en: 'Correct — amiodarone is considered once this many shocks have failed in refractory VF.', ar: 'صحيح — الأميودارون يُدرس بمجرد فشل هذا العدد من الصدمات في رجفان مقاوم.' },
      { en: 'Timing is tied to failed shocks, not to a clock interval alone.', ar: 'التوقيت مرتبط بصدمات فاشلة لا بفاصل ساعة وحده.' },
      { en: 'After circulation returns the question becomes post-arrest care, not refractory VF treatment.', ar: 'بعد عودة الدورة يصبح السؤال رعاية ما بعد التوقف لا علاج رجفان مقاوم.' },
    ],
  },
  'q-L14-008-04': {
    vignette: { en: 'During a refractory arrest the leader runs through reversible causes.', ar: 'أثناء توقف مقاوم يمر القائد بالأسباب القابلة للعكس.' },
    optionRationales: [
      { en: 'High blood pressure is not one of the four Hs causing arrest.', ar: 'ضغط دم مرتفع ليس أحد الأسباب الأربعة المسببة للتوقف.' },
      { en: 'Correct — hypovolaemia is one of the four Hs, alongside hypoxia, potassium and metabolic causes, and hypothermia.', ar: 'صحيح — نقص الحجم أحد الأسباب الأربعة بجانب نقص أكسجة وبوتاسيوم وأسباب أيضية وانخفاض حرارة.' },
      { en: 'The temperature H is hypothermia, not hyperthermia, in the arrest algorithm.', ar: 'سبب الحرارة هو انخفاضها لا ارتفاعها في خوارزمية التوقف.' },
      { en: 'Hyperactivity is not a reversible arrest cause in the four Hs.', ar: 'فرط نشاط ليس سبب توقف قابلاً للعكس في الأسباب الأربعة.' },
    ],
  },
  'q-L14-008-05': {
    vignette: { en: 'A patient arrests after chest trauma and the team considers the Ts.', ar: 'مريض يتوقف بعد رض صدر والفريق يدرس الأسباب الأربعة الأخرى.' },
    optionRationales: [
      { en: 'Trauma causes arrest through the Ts and Hs, but is not itself one of the four Ts.', ar: 'الرض يسبب توقفاً عبر الأسباب لكنه ليس نفسه أحد الأربعة.' },
      { en: 'Correct — tamponade is one of the four Ts, with thrombosis, tension pneumothorax and toxins.', ar: 'صحيح — الاندحاس أحد الأربعة مع خثار واسترواح صدر توتري وسموم.' },
      { en: 'A fast rate may precede arrest but is not listed among the four Ts.', ar: 'معدل سريع قد يسبق التوقف لكنه غير مدرج بين الأربعة.' },
      { en: 'Thirst reflects fluid state, not a reversible cause in the four Ts.', ar: 'العطش يعكس حالة سوائل لا سبباً قابلاً للعكس في الأربعة.' },
    ],
  },
  'q-L14-008-06': {
    vignette: { en: 'An advanced airway is secured and compressions run continuously.', ar: 'مجرى هواء متقدم يُثبت والضغطات تعمل باستمرار.' },
    optionRationales: [
      { en: 'Pausing for paired breaths is unnecessary with a sealed advanced airway.', ar: 'التوقف لأنفاس مزدوجة غير لازم مع مجرى هواء متقدم مغلق.' },
      { en: 'Correct — this ventilation rate matches metabolic need without raising intrathoracic pressure.', ar: 'صحيح — معدل التهوية هذا يناسب الحاجة الأيضية دون رفع ضغط الصدر.' },
      { en: 'Double the needed rate; hyperventilation reduces venous return and coronary flow.', ar: 'ضعف المعدل اللازم؛ فرط التهوية يقلل العود الوريدي والتدفق التاجي.' },
      { en: 'Saturation is unreliable in arrest and cannot be the trigger for breaths.', ar: 'التشبع غير موثوق في التوقف ولا يستطيع أن يكون محفز أنفاس.' },
    ],
  },
  'q-L14-008-07': {
    vignette: { en: 'An enthusiastic rescuer squeezes the bag rapidly during CPR.', ar: 'منقذ متحمس يعصر الكيس بسرعة أثناء الإنعاش.' },
    optionRationales: [
      { en: 'Oxygen excess is a concern after return of circulation, not the main harm here.', ar: 'زيادة أكسجين قلق بعد عودة الدورة لا الضرر الرئيسي هنا.' },
      { en: 'Correct — excess breaths raise intrathoracic pressure, cutting venous return and coronary perfusion.', ar: 'صحيح — أنفاس زائدة ترفع ضغط الصدر فتقطع العود الوريدي والتروية التاجية.' },
      { en: 'More breaths do not improve oxygenation when they strangle the circulation delivering it.', ar: 'أنفاس أكثر لا تحسن أكسجة عندما تخنق الدورة الموصل لها.' },
      { en: 'Blowing off carbon dioxide does not prevent the metabolic acidosis of arrest.', ar: 'نفخ ثاني أكسيد الكربون لا يمنع حماض التوقف الأيضي.' },
    ],
  },
  'q-L14-008-08': {
    vignette: { en: 'Veins are collapsed and intravenous attempts keep failing in arrest.', ar: 'الأوردة منهارة ومحاولات وريدية تستمر بالفشل في التوقف.' },
    optionRationales: [
      { en: 'Working intravenous lines already give drug access; bone access adds nothing.', ar: 'خطوط وريدية عاملة تعطي أصلاً منفذ دواء؛ منفذ عظم لا يضيف شيئاً.' },
      { en: 'Correct — intraosseous access is fast and reliable when intravenous access cannot be obtained quickly.', ar: 'صحيح — منفذ داخل العظم سريع وموثوق عندما لا يُحصل على منفذ وريدي بسرعة.' },
      { en: 'An awake patient does not need emergency bone access for arrest drugs.', ar: 'مريض مستيقظ لا يحتاج منفذ عظم طارئاً لأدوية توقف.' },
      { en: 'A patent peripheral line already serves; intraosseous access is for failed access.', ar: 'خط طرفي مفتوح يخدم أصلاً؛ منفذ العظم لفشل المنفذ.' },
    ],
  },
  'q-L14-008-09': {
    vignette: { en: 'Several cycles pass with no response to shocks or drugs.', ar: 'دورات عدة تمر دون استجابة لصدمات أو أدوية.' },
    optionRationales: [
      { en: 'Leadership clarity matters, but it does not explain a refractory arrest.', ar: 'وضوح قيادة مهم لكنه لا يفسر توقفاً مقاوماً.' },
      { en: 'Correct — refractory arrest is usually driven by a reversible cause that must be found and treated.', ar: 'صحيح — توقف مقاوم يقوده عادة سبب قابل للعكس يجب إيجاده وعلاجه.' },
      { en: 'Time informs decisions, but the pressing question is the untreated cause.', ar: 'الوقت يفيد قرارات لكن السؤال الملّح هو السبب غير المعالج.' },
      { en: 'Family communication matters, yet it will not restart the heart.', ar: 'تواصل عائلة مهم لكنه لن يعيد تشغيل القلب.' },
    ],
  },
  'q-L14-008-10': {
    vignette: { en: 'The leader calls for a rhythm check and hands hover over the patient.', ar: 'القائد يطلب فحص نظم وأيادٍ تحوم فوق المريض.' },
    optionRationales: [
      { en: 'Others touching the patient still create artefact and safety risk.', ar: 'آخرون يلمسون المريض ما زالوا يخلقون أثراً مصطنعاً وخطر أمان.' },
      { en: 'Correct — everyone clear avoids artefact mimicking a rhythm and allows safe defibrillation.', ar: 'صحيح — ابتعاد الجميع يتجنب أثراً يحاكي نظماً ويسمح بإزالة رجفان آمنة.' },
      { en: 'The airway person alone clearing leaves other hands causing artefact.', ar: 'ابتعاد شخص مجرى الهواء وحده يترك أيادي أخرى تسبب أثراً مصطنعاً.' },
      { en: 'Compressions during analysis hide the true rhythm and risk shock injury.', ar: 'ضغطات أثناء تحليل تخفي النظم الحقيقي وتهدد بإصابة صدمة.' },
    ],
  },
  'q-L14-008-11': {
    vignette: { en: 'The leader sees compressions becoming shallow mid-cycle.', ar: 'القائد يرى ضغطات تصبح ضحلة وسط الدورة.' },
    optionRationales: [
      { en: 'Silence protects feelings while perfusion quietly fails the patient.', ar: 'الصمت يحمي مشاعر بينما التروية تفشل المريض بهدوء.' },
      { en: 'Correct — call a compressor change with specific feedback on depth and rate.', ar: 'صحيح — اطلب تغيير ضاغط مع تغذية محددة عن العمق والمعدل.' },
      { en: 'Faster ventilation cannot compensate for shallow compressions and may harm return.', ar: 'تهوية أسرع لا تستطيع تعويض ضغطات ضحلة وقد تضر العود.' },
      { en: 'More drug cannot fix poor mechanics; quality compressions come first.', ar: 'دواء أكثر لا يستطيع إصلاح ميكانيكا ضعيفة؛ ضغطات جودة تأتي أولاً.' },
    ],
  },
  'q-L14-008-12': {
    vignette: { en: 'After a difficult resuscitation the team is shaken and quiet.', ar: 'بعد إنعاش صعب الفريق مهتز وهادئ.' },
    optionRationales: [
      { en: 'The record is a legal and clinical document and must be kept.', ar: 'السجل وثيقة قانونية وسريرية ويجب حفظه.' },
      { en: 'Correct — debriefing improves future performance and supports staff and family involved.', ar: 'صحيح — استخلاص المعلومات يحسن أداء مستقبلياً ويدعم طاقماً وعائلة معنيين.' },
      { en: 'Corridor announcements breach confidentiality and distress bystanders.', ar: 'إعلانات ممر تنتهك سرية وتضايق متفرجين.' },
      { en: 'Rushing on ignores learning and the psychological impact on the team.', ar: 'الإسراع يتجاهل تعلماً وأثراً نفسياً على الفريق.' },
    ],
  },
  // ---- Shock (quiz-NV-L14-012) ----
  'q-L14-012-01': {
    vignette: { en: 'A patient looks shocked, yet the blood pressure reading seems acceptable.', ar: 'مريض يبدو مصدوماً رغم أن قراءة ضغط الدم تبدو مقبولة.' },
    optionRationales: [
      { en: 'A pressure threshold alone misses compensated shock where perfusion is already failing.', ar: 'عتبة ضغط وحدها تفوّت صدمة معوضة التروية فيها فاشلة أصلاً.' },
      { en: 'Correct — shock is inadequate tissue perfusion forcing anaerobic metabolism, whatever the pressure.', ar: 'صحيح — الصدمة تروية نسيج غير كافية تفرض أيضاً لا هوائياً مهما كان الضغط.' },
      { en: 'Fast heart rate is a compensatory sign, not the definition of shock.', ar: 'معدل قلب سريع علامة تعويضية لا تعريف الصدمة.' },
      { en: 'Unconsciousness is a late, severe feature, not required for shock to exist.', ar: 'فقد وعي سمة متأخرة شديدة غير مطلوبة لوجود صدمة.' },
    ],
  },
  'q-L14-012-02': {
    vignette: { en: 'A bleeding patient is restless with cool hands but a maintained pressure.', ar: 'مريض نازف قلق بأيدٍ باردة لكن ضغطاً محافظاً عليه.' },
    optionRationales: [
      { en: 'Pressure falls late, after compensation fails; it is not an early sign.', ar: 'الضغط يهبط متأخراً بعد فشل التعويض؛ ليس علامة مبكرة.' },
      { en: 'Correct — tachycardia, cool peripheries and delayed refill show compensation long before pressure falls.', ar: 'صحيح — تسارع قلب وأطراف باردة وامتلاء متأخر تظهر تعويضاً قبل هبوط الضغط بكثير.' },
      { en: 'No urine for many hours is a late organ-failure sign, not an early warning.', ar: 'لا بول لساعات كثيرة علامة فشل عضو متأخرة لا تحذير مبكر.' },
      { en: 'Slow heart rate is not the usual early compensation, except in specific causes.', ar: 'معدل قلب بطيء ليس التعويض المبكر المعتاد إلا في أسباب محددة.' },
    ],
  },
  'q-L14-012-03': {
    vignette: { en: 'A febrile patient is hypotensive with warm hands and a bounding pulse.', ar: 'مريض محموم منخفض ضغط بأيدٍ دافئة ونبض قافز.' },
    optionRationales: [
      { en: 'Volume loss causes vasoconstriction and cold, clammy peripheries instead.', ar: 'فقد حجم يسبب انقباض أوعية وأطرافاً باردة رطبة بدلاً من ذلك.' },
      { en: 'Correct — vasodilation in distributive shock gives warm skin despite poor tissue perfusion.', ar: 'صحيح — توسع أوعية في صدمة توزيعية يعطي جلداً دافئاً رغم تروية نسيج ضعيفة.' },
      { en: 'A failing pump produces cold clammy skin and raised filling pressures.', ar: 'مضخة فاشلة تنتج جلداً بارداً رطباً وضغوط امتلاء مرتفعة.' },
      { en: 'Obstruction to flow typically gives cold peripheries and distended neck veins.', ar: 'انسداد تدفق يعطي نموذجياً أطرافاً باردة وأوردة رقبة منتفخة.' },
    ],
  },
  'q-L14-012-04': {
    vignette: { en: 'After a heart attack a patient is breathless with crackles and cold skin.', ar: 'بعد نوبة قلبية مريض ضيق نفس بفرقعات وجلد بارد.' },
    optionRationales: [
      { en: 'Volume loss empties neck veins and keeps lungs clear, unlike this picture.', ar: 'فقد حجم يفرغ أوردة رقبة ويبقي رئتين صافيتين بخلاف هذه الصورة.' },
      { en: 'Correct — the failing heart backs blood into lungs and neck veins while peripheries stay cold.', ar: 'صحيح — قلب فاشل يرجع دماً لرئتين وأوردة رقبة بينما الأطراف تبقى باردة.' },
      { en: 'Anaphylaxis is distributive, with warm vasodilated skin and airway features.', ar: 'التأق توزيعي بجلد دافئ متوسع أوعية وسمات مجرى هواء.' },
      { en: 'Neurogenic shock loses vasomotor tone, giving warm skin and often slow pulse.', ar: 'صدمة عصبية تفقد توتر أوعية فتعطي جلداً دافئاً وغالباً نبضاً بطيئاً.' },
    ],
  },
  'q-L14-012-05': {
    vignette: { en: 'Post-operatively a patient collapses breathless with clear chest sounds.', ar: 'بعد عملية ينهار مريض ضيق نفس بأصوات صدر صافية.' },
    optionRationales: [
      { en: 'Pneumonia develops over time with fever and focal chest signs, not sudden collapse.', ar: 'التهاب رئة يتطور مع وقت بحمى وعلامات صدر موضعية لا انهيار مفاجئ.' },
      { en: 'Correct — clear lungs with distended neck veins point to obstructed filling needing urgent treatment.', ar: 'صحيح — رئتان صافيتان مع أوردة رقبة منتفخة تشيران لامتلاء مسدود يحتاج علاجاً عاجلاً.' },
      { en: 'Volume loss collapses neck veins rather than distending them.', ar: 'فقد حجم ينهار أوردة رقبة بدلاً من انتفاخها.' },
      { en: 'Anaphylaxis brings airway swelling, wheeze or rash with warm vasodilation.', ar: 'التأق يجلب تورم مجرى هواء أو أزيزاً أو طفحاً مع توسع أوعية دافئ.' },
    ],
  },
  'q-L14-012-06': {
    vignette: { en: 'Minutes after a new drug a patient flushes, wheezes and becomes hypotensive.', ar: 'دقائق بعد دواء جديد يحمر مريض ويأزز وينخفض ضغطه.' },
    optionRationales: [
      { en: 'Haemorrhage is hypovolaemic shock from lost volume, not vasodilation.', ar: 'النزف صدمة نقص حجم من حجم مفقود لا توسع أوعية.' },
      { en: 'Correct — anaphylaxis causes widespread vasodilation and capillary leak, the distributive pattern.', ar: 'صحيح — التأق يسبب توسع أوعية واسعاً وتسرب شعيرات وهو النمط التوزيعي.' },
      { en: 'Tamponade obstructs cardiac filling, making it obstructive shock.', ar: 'الاندحاس يسد امتلاء القلب فيجعله صدمة انسدادية.' },
      { en: 'Infarction weakens the pump, making it cardiogenic shock.', ar: 'الاحتشاء يضعف المضخة فيجعله صدمة قلبية المنشأ.' },
    ],
  },
  'q-L14-012-07': {
    vignette: { en: 'A shocked patient arrives and the cause is not yet clear.', ar: 'مريض مصدوم يصل والسبب غير واضح بعد.' },
    optionRationales: [
      { en: 'Rapid fluids help some categories and harm others, such as a failing heart.', ar: 'سوائل سريعة تساعد بعض فئات وتضر أخرى كقلب فاشل.' },
      { en: 'Correct — oxygen, access, monitoring and early senior help are universal first steps.', ar: 'صحيح — أكسجين ومنفذ ومراقبة ومساعدة أقدم مبكرة خطوات أولى عالمية.' },
      { en: 'Surgery treats specific causes only and is not common to every shock.', ar: 'الجراحة تعالج أسباباً محددة فقط وليست مشتركة لكل صدمة.' },
      { en: 'Beta blockers blunt compensation and can worsen shock dangerously.', ar: 'حاصرات بيتا تضعف تعويضاً وقد تسوء صدمة بخطر.' },
    ],
  },
  'q-L14-012-08': {
    vignette: { en: 'The team reviews whether resuscitation is restoring perfusion.', ar: 'الفريق يراجع هل الإنعاش يعيد التروية.' },
    optionRationales: [
      { en: 'Temperature reflects infection or environment, not tissue perfusion recovery.', ar: 'الحرارة تعكس عدوى أو بيئة لا استعادة تروية نسيج.' },
      { en: 'Correct — urine output shows renal perfusion and lactate trend shows cellular recovery.', ar: 'صحيح — إخراج بول يظهر تروية كلى واتجاه لاكتات يظهر استعادة خلوية.' },
      { en: 'Respiratory rate alone is non-specific and easily altered by pain or anxiety.', ar: 'معدل تنفس وحده غير محدد ويتغير بسهولة بألم أو قلق.' },
      { en: 'Weight tracks fluid over days, not perfusion response over hours.', ar: 'الوزن يتابع سوائل عبر أيام لا استجابة تروية عبر ساعات.' },
    ],
  },
  'q-L14-012-09': {
    vignette: { en: 'A young trauma patient has a fast pulse and cool skin but normal pressure.', ar: 'مريض رض شاب بنبض سريع وجلد بارد لكن ضغط طبيعي.' },
    optionRationales: [
      { en: 'Normal pressure in a fit young patient can hide major blood loss until sudden collapse.', ar: 'ضغط طبيعي في شاب لائق قد يخفي فقد دم كبيراً حتى انهيار مفاجئ.' },
      { en: 'Correct — tachycardia with vasoconstriction is compensated shock; escalate immediately.', ar: 'صحيح — تسارع قلب مع انقباض أوعية صدمة معوضة؛ صعّد فوراً.' },
      { en: 'Sedation removes compensation and masks deterioration in a shocked patient.', ar: 'التخدير يزيل تعويضاً ويخفي تدهوراً في مريض مصدوم.' },
      { en: 'Discharge risks unobserved decompensation from ongoing bleeding.', ar: 'الخروج يهدد بلا تعويض غير مراقب من نزيف مستمر.' },
    ],
  },
  'q-L14-012-10': {
    vignette: { en: 'A patient in cardiogenic shock has crackles and poor perfusion.', ar: 'مريض بصدمة قلبية المنشأ بفرقعات وتروية ضعيفة.' },
    optionRationales: [
      { en: 'Large fluid volumes overload a failing pump and worsen pulmonary oedema.', ar: 'أحجام سوائل كبيرة تحمل مضخة فاشلة زيادة وتسوء وذمة رئوية.' },
      { en: 'Correct — inotropes support contractility with careful fluids while the cause is treated.', ar: 'صحيح — مقويات قلب تدعم انقباضاً مع سوائل حذرة بينما السبب يُعالج.' },
      { en: 'Intramuscular adrenaline is anaphylaxis treatment, not cardiogenic shock care.', ar: 'أدرينالين عضلي علاج تأق لا رعاية صدمة قلبية المنشأ.' },
      { en: 'Transfusion treats blood loss, not a failing pump without haemorrhage.', ar: 'نقل دم يعالج فقد دم لا مضخة فاشلة دون نزف.' },
    ],
  },
  'q-L14-012-11': {
    vignette: { en: 'A shocked trauma patient has absent breath sounds and distended neck veins.', ar: 'مريض رض مصدوم بأصوات تنفس غائبة وأوردة رقبة منتفخة.' },
    optionRationales: [
      { en: 'Fluids cannot fix blocked venous return from a tension pneumothorax.', ar: 'السوائل لا تستطيع إصلاح عود وريدي مسدود من استرواح صدر توتري.' },
      { en: 'Correct — immediate decompression relieves the obstruction strangling venous return.', ar: 'صحيح — تخفيف ضغط فوري يزيل انسداداً يخنق العود الوريدي.' },
      { en: 'Diuretics remove volume and would worsen obstructive shock further.', ar: 'مدرات تزيل حجماً وستسوء صدمة انسدادية أكثر.' },
      { en: 'Bronchodilators treat airway narrowing, not pleural pressure obstruction.', ar: 'موسعات قصبات تعالج تضيق مجرى هواء لا انسداد ضغط جنبي.' },
    ],
  },
  'q-L14-012-12': {
    vignette: { en: 'A hypertensive older patient in shock still shows a near-normal pressure.', ar: 'مريض مسن مرتفع ضغط في صدمة ما زال يظهر ضغطاً شبه طبيعي.' },
    optionRationales: [
      { en: 'Compensation and high baseline pressure both mask shock behind a normal reading.', ar: 'تعويض وضغط أساسي مرتفع كلاهما يخفي صدمة خلف قراءة طبيعية.' },
      { en: 'Correct — normal pressure can coexist with severe shock, especially in young or hypertensive patients.', ar: 'صحيح — ضغط طبيعي قد يتعايش مع صدمة شديدة خاصة في شباب أو مرتفعي ضغط.' },
      { en: 'Perfusion signs, pulse pressure and trends matter alongside systolic value.', ar: 'علامات تروية وضغط نبض واتجاهات مهمة بجانب قيمة انقباضية.' },
      { en: 'Tachycardia and vasoconstriction come first; pressure falls late in shock.', ar: 'تسارع قلب وانقباض أوعية يأتيان أولاً؛ الضغط يهبط متأخراً في صدمة.' },
    ],
  },
};
