/**
 * Batch 25C question depth — quiz-NV-L08-001, quiz-NV-L08-003,
 * quiz-NV-L08-006, quiz-NV-L08-007, quiz-NV-L08-011, quiz-NV-L08-019
 * (CAD/stable angina, NSTEMI/unstable angina, hypertension, arrhythmias,
 * DVT, chest drains). Per-option rationales + a short fictional vignette
 * for every question. Additive overlay keyed by the existing question id:
 * the question text, options and correct answer are NOT changed here
 * (owner rule: no Q/A changes). English first, Arabic underneath. No drug
 * doses are stated — amounts belong to the local protocol and prescriber.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH25C_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  'q-L08-001-01': {
    vignette: {
      en: 'A man with exertional chest tightness is told his coronary arteries are narrowed and asks why.',
      ar: 'رجل بضيق صدر مع الجهد قيل له إن شرايينه التاجية ضيقة ويسأل عن السبب.',
    },
    optionRationales: [
      { en: 'Valve infection damages valves and can send emboli, but it is not the usual cause of narrowed coronary arteries.', ar: 'عدوى الصمامات تتلف الصمامات وقد ترسل صمات، لكنها ليست السبب المعتاد لضيق الشرايين التاجية.' },
      { en: 'Correct — fatty atherosclerotic plaque builds up in the arterial wall, narrowing the lumen and limiting blood flow to heart muscle.', ar: 'صحيح — تتراكم لويحة تصلب شرايين دهنية في جدار الشريان فتضيق التجويف وتحد تدفق الدم لعضلة القلب.' },
      { en: 'High potassium disturbs cardiac rhythm and conduction; it does not create chronic coronary narrowing.', ar: 'ارتفاع البوتاسيوم يضطرب نظم القلب وتوصيله؛ ولا يسبب ضيقاً تاجياً مزمناً.' },
      { en: 'Anaemia reduces oxygen carriage and can worsen angina, but it does not itself narrow the coronary arteries.', ar: 'فقر الدم يقلل حمل الأكسجين وقد يسوء الذبحة، لكنه لا يضيق الشرايين التاجية بنفسه.' },
    ],
  },
  'q-L08-001-02': {
    vignette: {
      en: 'A patient newly diagnosed with coronary disease asks which of his risk factors he can actually change.',
      ar: 'مريض شُخص حديثاً بمرض تاجي يسأل أي عوامل خطره يمكنه تغييرها فعلاً.',
    },
    optionRationales: [
      { en: 'Age raises risk over time but cannot be modified; care focuses on the risks that can be changed.', ar: 'العمر يرفع الخطر مع الوقت لكن لا يمكن تعديله؛ والرعاية تركز على المخاطر القابلة للتغيير.' },
      { en: 'Family history signals inherited risk and prompts earlier screening, but the history itself cannot be altered.', ar: 'التاريخ العائلي يشير لخطر موروث ويدفع لفحص أبكر، لكن التاريخ نفسه لا يمكن تغييره.' },
      { en: 'Correct — smoking is modifiable, and stopping it greatly reduces further plaque progression and cardiac events.', ar: 'صحيح — التدخين قابل للتعديل، وإيقافه يقلل كثيراً تقدم اللويحة والأحداث القلبية اللاحقة.' },
      { en: 'Male sex is associated with earlier disease on average, but it is not something a patient can change.', ar: 'الجنس الذكري يرتبط بمرض أبكر في المتوسط، لكنه ليس شيئاً يمكن للمريض تغييره.' },
    ],
  },
  'q-L08-001-03': {
    vignette: {
      en: 'Climbing stairs brings on a familiar central chest ache that settles soon after the patient stops.',
      ar: 'صعود الدرج يثير ألم صدر مركزي مألوف يهدأ سريعاً بعد توقف المريض.',
    },
    optionRationales: [
      { en: 'Antibiotics treat bacterial infection; stable angina is ischaemia from demand exceeding supply, not infection.', ar: 'المضادات الحيوية تعالج عدوى بكتيرية؛ والذبحة المستقرة نقص تروية من طلب يفوق الإمداد لا عدوى.' },
      { en: 'A fluid bolus raises cardiac workload and can worsen ischaemia; it does not relieve stable angina.', ar: 'دفعة سوائل ترفع عبء القلب وقد تسوء نقص التروية؛ ولا تخفف الذبحة المستقرة.' },
      { en: 'Oxygen helps only when saturation is low; alone it does not reliably end an angina episode.', ar: 'الأكسجين يساعد فقط عند انخفاض التشبع؛ ووحده لا ينهي نوبة الذبحة بموثوقية.' },
      { en: 'Correct — rest lowers myocardial oxygen demand and glyceryl trinitrate dilates vessels, so ischaemia eases within minutes.', ar: 'صحيح — الراحة تخفض طلب عضلة القلب للأكسجين والنيتروجليسرين يوسع الأوعية، فيخف نقص التروية خلال دقائق.' },
    ],
  },
  'q-L08-001-04': {
    vignette: {
      en: 'A patient arrives with new central chest pain and the nurse prepares the first investigation.',
      ar: 'مريض يصل بألم صدر مركزي جديد والممرضة تجهز أول فحص.',
    },
    optionRationales: [
      { en: 'Correct — a twelve-lead ECG is quick and shows ischaemia, infarction or arrhythmia that directs immediate treatment.', ar: 'صحيح — تخطيط قلب باثني عشر مسرى سريع ويظهر نقص التروية أو الاحتشاء أو اضطراب النظم الموجه للعلاج الفوري.' },
      { en: 'Chest MRI is slow, scarce and unsuitable as the first test in acute chest pain.', ar: 'رنين الصدر بطيء ونادر وغير مناسب كأول فحص في ألم صدر حاد.' },
      { en: 'Colonoscopy examines the bowel and gives no information about acute cardiac ischaemia.', ar: 'منظار القولون يفحص الأمعاء ولا يعطي معلومات عن نقص تروية قلب حاد.' },
      { en: 'Spirometry measures lung function later if needed; it cannot exclude a heart attack now.', ar: 'قياس التنفس يقيس وظيفة الرئة لاحقاً عند الحاجة؛ ولا ينفي نوبة قلبية الآن.' },
    ],
  },
  'q-L08-001-05': {
    vignette: {
      en: 'A man prescribed glyceryl trinitrate mentions he also uses sildenafil and asks if both are fine.',
      ar: 'رجل موصوف له نيتروجليسرين يذكر أنه يستخدم سيلدينافيل أيضاً ويسأل هل كلاهما آمن.',
    },
    optionRationales: [
      { en: 'Saying it is safe would be dangerous; this combination is a well-known harmful interaction.', ar: 'القول إنه آمن خطير؛ فهذا المزيج تفاعل ضار معروف جيداً.' },
      { en: 'Correct — both drugs vasodilate, and together they can cause severe, prolonged hypotension and collapse.', ar: 'صحيح — كلا الدواءين يوسع الأوعية، ومعاً قد يسببان انخفاض ضغط شديداً مطولاً وانهياراً.' },
      { en: 'Doubling any dose here increases vasodilation and hypotension risk without any benefit.', ar: 'مضاعفة أي جرعة هنا تزيد توسع الأوعية وخطر انخفاض الضغط دون أي فائدة.' },
      { en: 'Taking both together is exactly the unsafe combination that must be avoided and reported.', ar: 'أخذ كليهما معاً هو بالضبط المزيج غير الآمن الذي يجب تجنبه والإبلاغ عنه.' },
    ],
  },
  'q-L08-001-06': {
    vignette: {
      en: 'A woman with diabetes describes unusual fatigue and nausea whenever she exerts herself.',
      ar: 'امرأة مصابة بالسكري تصف إرهاقاً وغثياناً غير معتاد كلما بذلت جهداً.',
    },
    optionRationales: [
      { en: 'Gastritis is possible in anyone, but exertional symptoms in diabetes must not be dismissed as stomach only.', ar: 'التهاب المعدة محتمل عند أي شخص، لكن أعراض الجهد مع السكري يجب ألا تُرفض كمعدة فقط.' },
      { en: 'Anxiety can cause nausea, yet labelling exertional symptoms as anxiety risks missing cardiac ischaemia.', ar: 'القلق قد يسبب غثياناً، لكن وصف أعراض الجهد بالقلق يهدد بتفويت نقص تروية القلب.' },
      { en: 'Correct — women and people with diabetes often have atypical ischaemic symptoms such as fatigue and nausea on exertion.', ar: 'صحيح — النساء ومرضى السكري كثيراً ما لديهم أعراض نقص تروية غير نمطية كالإرهاق والغثيان مع الجهد.' },
      { en: 'Dehydration does not explain a reproducible exertional pattern; cardiac assessment is still needed.', ar: 'الجفاف لا يفسر نمطاً متكرراً مع الجهد؛ وتقييم القلب ما زال مطلوباً.' },
    ],
  },
  'q-L08-001-07': {
    vignette: {
      en: 'Soon after using glyceryl trinitrate a patient complains of a throbbing headache and flushing.',
      ar: 'بعد استخدام النيتروجليسرين بقليل يشكو مريض من صداع نابض واحمرار.',
    },
    optionRationales: [
      { en: 'Constipation is not a characteristic nitrate effect; it points to other drugs or causes.', ar: 'الإمساك ليس أثراً مميزاً للنترات؛ ويشير لأدوية أو أسباب أخرى.' },
      { en: 'Nitrates more often cause reflex faster pulse from vasodilation, not bradycardia as the common effect.', ar: 'النترات تسبب غالباً نبضاً أسرع انعكاسياً من توسع الأوعية، لا بطء قلب كأثر شائع.' },
      { en: 'Raised blood glucose is not a typical glyceryl trinitrate side effect to warn about.', ar: 'ارتفاع جلوكوز الدم ليس أثراً جانبياً نمطياً للنيتروجليسرين للتحذير منه.' },
      { en: 'Correct — vasodilation of cerebral vessels commonly causes headache and flushing after glyceryl trinitrate.', ar: 'صحيح — توسع أوعية الدماغ يسبب عادة صداعاً واحمراراً بعد النيتروجليسرين.' },
    ],
  },
  'q-L08-001-08': {
    vignette: {
      en: 'A patient shows the nurse glyceryl trinitrate tablets tipped into a weekly pill organiser.',
      ar: 'مريض يري الممرضة أقراص نيتروجليسرين مفرغة في منظم أقراص أسبوعي.',
    },
    optionRationales: [
      { en: 'Correct — the original dark container protects tablets from light, heat and moisture that destroy their potency.', ar: 'صحيح — العبوة الداكنة الأصلية تحمي الأقراص من الضوء والحرارة والرطوبة التي تتلف فعاليتها.' },
      { en: 'A pill box exposes tablets to air and light, so they may fail when angina strikes.', ar: 'علبة الأقراص تعرض الأقراص للهواء والضوء، فقد تفشل عند حدوث الذبحة.' },
      { en: 'Bathroom humidity and temperature swings degrade glyceryl trinitrate tablets quickly.', ar: 'رطوبة الحمام وتقلبات حرارته تتلف أقراص النيتروجليسرين بسرعة.' },
      { en: 'Refrigeration is not advised; moisture and cold do not preserve these tablets correctly.', ar: 'التبريد غير منصوح به؛ والرطوبة والبرودة لا تحفظان هذه الأقراص بشكل صحيح.' },
    ],
  },
  'q-L08-001-09': {
    vignette: {
      en: 'A patient with coronary disease asks why a statin was added when his chest pain is controlled.',
      ar: 'مريض بمرض تاجي يسأل لماذا أُضيف ستاتين بينما ألم صدره مسيطر عليه.',
    },
    optionRationales: [
      { en: 'Statins do not relieve angina pain; nitrates and rest treat the episode itself.', ar: 'الستاتينات لا تخفف ألم الذبحة؛ النترات والراحة تعالجان النوبة نفسها.' },
      { en: 'Correct — statins lower LDL cholesterol, stabilise plaque and reduce future heart attack and stroke risk.', ar: 'صحيح — الستاتينات تخفض كولسترول LDL وتثبت اللويحة وتقلل خطر نوبة قلبية وسكتة مستقبلاً.' },
      { en: 'Heart rate lowering is the role of drugs such as beta blockers, not statins.', ar: 'خفض معدل القلب دور أدوية كحاصرات بيتا لا الستاتينات.' },
      { en: 'Blood thinning is done by antiplatelet or anticoagulant drugs, a separate part of treatment.', ar: 'تسييل الدم تقوم به مضادات الصفائح أو مضادات التجلط، جزء منفصل من العلاج.' },
    ],
  },
  'q-L08-001-10': {
    vignette: {
      en: 'Chest pain continues several minutes after a first glyceryl trinitrate dose at home.',
      ar: 'ألم الصدر يستمر عدة دقائق بعد أول جرعة نيتروجليسرين في المنزل.',
    },
    optionRationales: [
      { en: 'Waiting an hour delays treatment of a possible heart attack, when minutes of ischaemia cost muscle.', ar: 'انتظار ساعة يؤخر علاج نوبة قلبية محتملة، حين تكلف دقائق نقص التروية عضلة.' },
      { en: 'Exercise raises oxygen demand and can extend ischaemia or trigger a dangerous rhythm.', ar: 'الجهد يرفع طلب الأكسجين وقد يمد نقص التروية أو يثير نظماً خطيراً.' },
      { en: 'Correct — pain unrelieved after glyceryl trinitrate may be acute coronary syndrome and needs emergency services now.', ar: 'صحيح — ألم لا يخف بعد النيتروجليسرين قد يكون متلازمة تاجية حادة ويحتاج خدمات طوارئ الآن.' },
      { en: 'Sleeping it off leaves a possible infarction untreated and unmonitored at home.', ar: 'النوم عليه يترك احتشاء محتملاً دون علاج أو مراقبة في المنزل.' },
    ],
  },
  'q-L08-001-11': {
    vignette: {
      en: 'A man whose angina came only on hills now gets pain more often, even resting in a chair.',
      ar: 'رجل كانت ذبحته تأتي على المرتفعات فقط صار ألمه أكثر تكراراً حتى وهو جالس مرتاحاً.',
    },
    optionRationales: [
      { en: 'More frequent pain at rest is deterioration, not improved control of angina.', ar: 'ألم أكثر تكراراً عند الراحة تدهور لا تحسن في السيطرة على الذبحة.' },
      { en: 'Musculoskeletal pain is possible generally, but a changing angina pattern must be treated as cardiac first.', ar: 'ألم العضلات والعظام محتمل عموماً، لكن نمط ذبحة متغير يجب أن يعامل كقلبي أولاً.' },
      { en: 'Reflux can mimic chest pain, yet rest pain in known angina cannot be assumed to be reflux only.', ar: 'الارتجاع قد يحاكي ألم الصدر، لكن ألم الراحة في ذبحة معروفة لا يفترض ارتجاعاً فقط.' },
      { en: 'Correct — pain that is more frequent and occurs at rest signals unstable angina and needs urgent review.', ar: 'صحيح — ألم أكثر تكراراً ويحدث عند الراحة يشير لذبحة غير مستقرة ويحتاج مراجعة عاجلة.' },
    ],
  },
  'q-L08-001-12': {
    vignette: {
      en: 'Before glyceryl trinitrate is given for chest pain, the nurse checks one measurement first.',
      ar: 'قبل إعطاء النيتروجليسرين لألم الصدر، تتحقق الممرضة من قياس واحد أولاً.',
    },
    optionRationales: [
      { en: 'Correct — blood pressure must be checked because hypotension is a contraindication and nitrates lower pressure further.', ar: 'صحيح — يجب فحص ضغط الدم لأن انخفاضه مانع استعمال والنترات تخفض الضغط أكثر.' },
      { en: 'Temperature matters for infection assessment, not for deciding whether a nitrate is safe now.', ar: 'الحرارة تهم لتقييم العدوى لا لقرار هل النترات آمن الآن.' },
      { en: 'Weight guides some long-term decisions but does not gate giving glyceryl trinitrate.', ar: 'الوزن يوجه بعض قرارات طويلة الأمد لكنه لا يحكم إعطاء النيتروجليسرين.' },
      { en: 'Urine colour gives no immediate safety information for nitrate administration.', ar: 'لون البول لا يعطي معلومات أمان فورية لإعطاء النترات.' },
    ],
  },
  'q-L08-003-01': {
    vignette: {
      en: 'Two patients have rest chest pain without ST elevation; blood results separate their diagnoses.',
      ar: 'مريضان بألم صدر عند الراحة دون ارتفاع ST؛ نتائج الدم تفصل تشخيصيهما.',
    },
    optionRationales: [
      { en: 'Chest pain occurs in both unstable angina and NSTEMI, so it cannot distinguish them.', ar: 'ألم الصدر يحدث في الذبحة غير المستقرة وNSTEMI معاً، فلا يميز بينهما.' },
      { en: 'Sweating is an autonomic symptom seen in both conditions and does not prove muscle death.', ar: 'التعرق عرض ذاتي يُرى في الحالتين ولا يثبت موت العضلة.' },
      { en: 'Nausea likewise accompanies either diagnosis and gives no evidence of necrosis.', ar: 'الغثيان كذلك يرافق أياً من التشخيصين ولا يعطي دليل نخر.' },
      { en: 'Correct — raised cardiac troponin shows myocardial cell death, which makes it NSTEMI rather than unstable angina.', ar: 'صحيح — ارتفاع التروبونين القلبي يظهر موت خلايا عضلة القلب، فيجعله NSTEMI لا ذبحة غير مستقرة.' },
    ],
  },
  'q-L08-003-02': {
    vignette: {
      en: 'A junior nurse asks whether clot-dissolving treatment should be prepared for an NSTEMI patient.',
      ar: 'ممرضة مبتدئة تسأل هل يجب تجهيز علاج مذيب للجلطة لمريض NSTEMI.',
    },
    optionRationales: [
      { en: 'Correct — fibrinolysis is not recommended in NSTEMI because it increases bleeding without improving outcomes.', ar: 'صحيح — إذابة الجلطة غير موصى بها في NSTEMI لأنها تزيد النزيف دون تحسين النتائج.' },
      { en: 'Always giving it would expose NSTEMI patients to bleeding harm with no proven benefit.', ar: 'إعطاؤها دائماً يعرض مرضى NSTEMI لضرر نزيف دون فائدة مثبتة.' },
      { en: 'Age above an arbitrary threshold does not create an indication that evidence does not support.', ar: 'العمر فوق حد اعتباطي لا يخلق استطباباً لا تدعمه الأدلة.' },
      { en: 'Time of day never determines fibrinolysis; the diagnosis and ECG pattern do.', ar: 'وقت اليوم لا يقرر إذابة الجلطة أبداً؛ التشخيص ونمط التخطيط يقرران.' },
    ],
  },
  'q-L08-003-03': {
    vignette: {
      en: 'Initial tests in suspected acute coronary syndrome are inconclusive and the team repeats key ones.',
      ar: 'فحوص أولية في متلازمة تاجية حادة مشتبهة غير حاسمة والفريق يكرر الأساسية منها.',
    },
    optionRationales: [
      { en: 'Urinalysis does not track evolving myocardial injury or ischaemic ECG change.', ar: 'تحليل البول لا يتابع إصابة عضلة قلب متطورة أو تغير تخطيط إقفاري.' },
      { en: 'Correct — serial troponin and repeated ECGs detect evolving injury even when first results were non-diagnostic.', ar: 'صحيح — تروبونين متسلسل وتخطيطات متكررة تكشف إصابة متطورة حتى لو كانت النتائج الأولى غير مشخصة.' },
      { en: 'A chest X-ray can exclude other causes but repeating it alone misses infarction evolution.', ar: 'أشعة الصدر قد تنفي أسباباً أخرى لكن تكرارها وحده يفوّت تطور الاحتشاء.' },
      { en: 'Blood cultures look for bloodstream infection over days, not acute coronary injury.', ar: 'مزارع الدم تبحث عن عدوى مجرى دم عبر أيام لا إصابة تاجية حادة.' },
    ],
  },
  'q-L08-003-04': {
    vignette: {
      en: 'A patient with ongoing ischaemic pain has a completely unremarkable first ECG tracing.',
      ar: 'مريض بألم إقفاري مستمر لديه تخطيط قلب أول طبيعي تماماً.',
    },
    optionRationales: [
      { en: 'ST elevation defines a different presentation; NSTEMI by definition lacks persistent ST elevation.', ar: 'ارتفاع ST يعرف عرضاً مختلفاً؛ وNSTEMI بالتعريف يفتقر ارتفاع ST مستمراً.' },
      { en: 'Asystole is a cardiac arrest rhythm, not a routine first tracing in NSTEMI.', ar: 'اللانظمية نظم توقف قلب لا تخطيط أول روتيني في NSTEMI.' },
      { en: 'Correct — a first ECG in NSTEMI may be normal, so one normal tracing never rules out acute coronary syndrome.', ar: 'صحيح — أول تخطيط في NSTEMI قد يكون طبيعياً، فتخطيط طبيعي واحد لا ينفي متلازمة تاجية حادة أبداً.' },
      { en: 'Atrial fibrillation may coexist in some patients but is not an invariable finding.', ar: 'الرجفان الأذيني قد يرافق بعض المرضى لكنه ليس نتيجة ثابتة دائماً.' },
    ],
  },
  'q-L08-003-05': {
    vignette: {
      en: 'The cardiology team prioritises one NSTEMI patient for urgent angiography over stable others.',
      ar: 'فريق القلب يعطي أولوية لمريض NSTEMI واحد لقسطرة عاجلة فوق آخرين مستقرين.',
    },
    optionRationales: [
      { en: 'Resolved pain suggests stabilisation and usually allows a less urgent, planned approach.', ar: 'ألم زال يوحي باستقرار ويسمح عادة بنهج مخطط أقل عجلة.' },
      { en: 'Normal vital signs are reassuring and do not by themselves demand immediate angiography.', ar: 'علامات حيوية طبيعية مطمئنة ولا تطلب بذاتها قسطرة فورية.' },
      { en: 'Mild anxiety is common and managed supportively; it is not a high-risk ischaemic feature.', ar: 'قلق خفيف شائع ويدار داعماً؛ وليس سمة إقفارية عالية الخطر.' },
      { en: 'Correct — ongoing pain with haemodynamic instability means refractory ischaemia needing immediate revascularisation assessment.', ar: 'صحيح — ألم مستمر مع عدم استقرار ديناميكي يعني نقص تروية مقاوماً يحتاج تقييم إعادة تروية فورياً.' },
    ],
  },
  'q-L08-003-06': {
    vignette: {
      en: 'Early drug therapy is prescribed for a newly diagnosed NSTEMI patient without bleeding risk.',
      ar: 'يُوصف علاج دوائي مبكر لمريض NSTEMI مشخص حديثاً دون خطر نزيف.',
    },
    optionRationales: [
      { en: 'Correct — aspirin plus a P2Y12 inhibitor and an anticoagulant limit thrombus growth on the ruptured plaque.', ar: 'صحيح — الأسبرين مع مثبط P2Y12 ومضاد تجلط يحدان نمو الخثرة على اللويحة المتمزقة.' },
      { en: 'Paracetamol and ibuprofen do not treat coronary thrombus, and NSAIDs can worsen cardiac risk.', ar: 'الباراسيتامول والإيبوبروفين لا يعالجان خثرة تاجية، ومضادات الالتهاب قد تسوء خطر القلب.' },
      { en: 'Diabetes drugs manage glucose; they are not early antithrombotic therapy for NSTEMI.', ar: 'أدوية السكري تدير الجلوكوز؛ وليست علاجاً مبكراً مضاداً للخثرة في NSTEMI.' },
      { en: 'Diuretics treat fluid overload in heart failure, not the acute coronary thrombus itself.', ar: 'مدرات البول تعالج حمل السوائل في فشل القلب لا الخثرة التاجية الحادة نفسها.' },
    ],
  },
  'q-L08-003-07': {
    vignette: {
      en: 'The team calculates a GRACE score before deciding how soon angiography should happen.',
      ar: 'الفريق يحسب درجة GRACE قبل قرار كم يجب أن تكون القسطرة قريبة.',
    },
    optionRationales: [
      { en: 'Pain is assessed clinically and with scales, but GRACE does not measure pain severity.', ar: 'الألم يقيم سريرياً وبمقاييس، لكن GRACE لا يقيس شدة الألم.' },
      { en: 'Correct — GRACE estimates mortality risk in acute coronary syndrome and helps guide timing of angiography.', ar: 'صحيح — GRACE يقدر خطر الوفاة في متلازمة تاجية حادة ويساعد توجيه توقيت القسطرة.' },
      { en: 'Consciousness is assessed with tools such as AVPU or GCS, not the GRACE score.', ar: 'الوعي يقيم بأدوات مثل AVPU أو GCS لا بدرجة GRACE.' },
      { en: 'Drip rates are calculated from prescription and volume, unrelated to GRACE risk.', ar: 'معدلات التنقيط تحسب من الوصفة والحجم، لا علاقة لها بخطر GRACE.' },
    ],
  },
  'q-L08-003-08': {
    vignette: {
      en: 'A patient receiving heparin has regular blood tests, including one watching for a rare reaction.',
      ar: 'مريض يتلقى هيبارين لديه تحاليل دم منتظمة، منها واحد يراقب تفاعلاً نادراً.',
    },
    optionRationales: [
      { en: 'Calcium alone does not detect the platelet fall that signals heparin-induced thrombocytopenia.', ar: 'الكالسيوم وحده لا يكشف هبوط الصفائح الذي يشير لنقص صفائح محدث بالهيبارين.' },
      { en: 'Uric acid relates to gout and cell turnover, not heparin safety monitoring.', ar: 'حمض اليوريك يتعلق بالنقرس ودوران الخلايا لا بمراقبة أمان الهيبارين.' },
      { en: 'Correct — platelet count is monitored on heparin to detect heparin-induced thrombocytopenia early.', ar: 'صحيح — عدد الصفائح يراقب مع الهيبارين لكشف نقص الصفائح المحدث بالهيبارين مبكراً.' },
      { en: 'Thyroid stimulating hormone assesses thyroid function and is irrelevant here.', ar: 'هرمون تحفيز الغدة الدرقية يقيم وظيفة الدرقية ولا صلة له هنا.' },
    ],
  },
  'q-L08-003-09': {
    vignette: {
      en: 'A patient taking ticagrelor after NSTEMI reports passing black, tarry stools.',
      ar: 'مريض يأخذ تيكاجريلور بعد NSTEMI يبلغ عن براز أسود قطراني.',
    },
    optionRationales: [
      { en: 'Reassurance would miss possible gastrointestinal bleeding in a patient on an antiplatelet drug.', ar: 'الطمأنة ستفوّت نزيفاً هضمياً محتملاً في مريض على دواء مضاد للصفائح.' },
      { en: 'Stopping fluids does not address bleeding and may worsen circulating volume.', ar: 'إيقاف السوائل لا يعالج النزيف وقد يسوء حجم الدوران.' },
      { en: 'Iron advice delays urgent assessment of melaena, which suggests digested blood.', ar: 'نصيحة الحديد تؤخر تقييماً عاجلاً لبراز أسود يوحي بدم مهضوم.' },
      { en: 'Correct — black stools on ticagrelor may be gastrointestinal bleeding and must be reported urgently.', ar: 'صحيح — براز أسود مع تيكاجريلور قد يكون نزيفاً هضمياً ويجب الإبلاغ عنه عاجلاً.' },
    ],
  },
  'q-L08-003-10': {
    vignette: {
      en: 'Despite treatment, an NSTEMI patient has recurrent pain and new ST depression on the ECG.',
      ar: 'رغم العلاج، مريض NSTEMI لديه ألم متكرر وانخفاض ST جديد في التخطيط.',
    },
    optionRationales: [
      { en: 'Correct — recurrent pain with new ST depression is refractory ischaemia, a very high-risk feature needing urgent escalation.', ar: 'صحيح — ألم متكرر مع انخفاض ST جديد نقص تروية مقاوم، سمة عالية الخطر جداً تحتاج تصعيداً عاجلاً.' },
      { en: 'Waiting until morning leaves ongoing myocardial ischaemia untreated for hours.', ar: 'الانتظار حتى الصباح يترك نقص تروية عضلة قلب مستمراً دون علاج لساعات.' },
      { en: 'An antacid treats reflux symptoms and cannot address ischaemic ECG change.', ar: 'مضاد حموضة يعالج أعراض ارتجاع ولا يعالج تغير تخطيط إقفارياً.' },
      { en: 'Discharge during refractory ischaemia would be unsafe and potentially fatal.', ar: 'الخروج أثناء نقص تروية مقاوم غير آمن وقد يكون قاتلاً.' },
    ],
  },
  'q-L08-003-11': {
    vignette: {
      en: 'Before discharge after a stent, a patient explains how he will manage his dual antiplatelets.',
      ar: 'قبل الخروج بعد دعامة، يشرح مريض كيف سيدير مضادي الصفائح لديه.',
    },
    optionRationales: [
      { en: 'Stopping when feeling well risks sudden stent thrombosis, which often causes a large heart attack.', ar: 'الإيقاف عند الشعور بتحسن يهدد بخثرة دعامة مفاجئة تسبب غالباً نوبة قلبية كبيرة.' },
      { en: 'Correct — antiplatelets must not be stopped unless the cardiologist advises, because early stopping risks stent thrombosis.', ar: 'صحيح — مضادات الصفائح يجب ألا توقف إلا بنصيحة طبيب القلب، لأن الإيقاف المبكر يهدد بخثرة دعامة.' },
      { en: 'Alternate-day dosing leaves platelets unprotected on off days and is not prescribed practice.', ar: 'جرعات يوماً بعد يوم تترك الصفائح دون حماية في أيام التوقف وليست ممارسة موصوفة.' },
      { en: 'Dental work needs a plan agreed with cardiology first, not unsupervised stopping.', ar: 'عمل الأسنان يحتاج خطة متفقاً عليها مع القلب أولاً لا إيقافاً دون إشراف.' },
    ],
  },
  'q-L08-003-12': {
    vignette: {
      en: 'Four patients need review and the nurse must decide who is seen first.',
      ar: 'أربعة مرضى يحتاجون مراجعة والممرضة يجب أن تقرر من يُرى أولاً.',
    },
    optionRationales: [
      { en: 'Stable exertional angina that has settled needs review, but not before a life-threatening rhythm.', ar: 'ذبحة جهد مستقرة هدأت تحتاج مراجعة لكن ليس قبل نظم مهدد للحياة.' },
      { en: 'Indigestion still needs cardiac causes excluded, yet it is less immediately dangerous here.', ar: 'عسر الهضم ما زال يحتاج نفي أسباب قلبية، لكنه أقل خطورة فورية هنا.' },
      { en: 'Correct — NSTEMI with new ventricular tachycardia and chest pain is immediately life threatening and comes first.', ar: 'صحيح — NSTEMI مع تسرع بطيني جديد وألم صدر مهدد للحياة فوراً ويأتي أولاً.' },
      { en: 'Discharge teaching is important but safely waits behind an unstable arrhythmia.', ar: 'تعليم الخروج مهم لكنه ينتظر بأمان خلف اضطراب نظم غير مستقر.' },
    ],
  },
  'q-L08-006-01': {
    vignette: {
      en: 'Repeated clinic readings are reviewed to decide whether a patient meets the hypertension definition.',
      ar: 'قراءات عيادة متكررة تُراجع لقرار هل يطابق مريض تعريف ارتفاع الضغط.',
    },
    optionRationales: [
      { en: 'This is a comfortably normal clinic pressure, well below any hypertension threshold.', ar: 'هذا ضغط عيادة طبيعي مريح، أدنى بكثير من أي حد لارتفاع الضغط.' },
      { en: 'This low-normal reading does not define hypertension and may even prompt hypotension review.', ar: 'هذه القراءة المنخفضة الطبيعية لا تعرف ارتفاع الضغط وقد تدفع لمراجعة انخفاضه.' },
      { en: 'Correct — hypertension is generally defined by persistently raised clinic pressure at or above this level.', ar: 'صحيح — ارتفاع الضغط يعرف عموماً بضغط عيادة مرتفع باستمرار عند هذا المستوى أو فوقه.' },
      { en: 'This reading is low, the opposite of the sustained elevation that defines hypertension.', ar: 'هذه القراءة منخفضة، عكس الارتفاع المستمر الذي يعرف ارتفاع الضغط.' },
    ],
  },
  'q-L08-006-02': {
    vignette: {
      en: 'A large arm is squeezed into a standard cuff and the reading looks surprisingly high.',
      ar: 'ذراع كبيرة تُحشر في كم قياسي والقراءة تبدو مرتفعة بشكل مفاجئ.',
    },
    optionRationales: [
      { en: 'A too-small cuff errs upward, not downward, because extra pressure is needed to occlude the artery.', ar: 'كم صغير جداً يخطئ لأعلى لا لأسفل، لأن ضغطاً إضافياً يلزم لإغلاق الشريان.' },
      { en: 'Cuff size mismatch makes the reading unreliable, so it cannot be called accurate.', ar: 'عدم تطابق حجم الكم يجعل القراءة غير موثوقة، فلا تسمى دقيقة.' },
      { en: 'A reading is still produced; the problem is that the number is wrong, not absent.', ar: 'قراءة ما زالت تنتج؛ المشكلة أن الرقم خاطئ لا غائب.' },
      { en: 'Correct — a cuff that is too small needs more pressure to occlude the artery, giving a falsely high reading.', ar: 'صحيح — كم صغير جداً يحتاج ضغطاً أكثر لإغلاق الشريان، فيعطي قراءة مرتفعة كاذبة.' },
    ],
  },
  'q-L08-006-03': {
    vignette: {
      en: 'A patient with hypertension asks which daily habit change will genuinely help his pressure.',
      ar: 'مريض بارتفاع ضغط يسأل أي تغيير عادة يومية سيساعد ضغطه فعلاً.',
    },
    optionRationales: [
      { en: 'Correct — reducing salt intake lowers sodium load, fluid retention and vascular tension, helping pressure fall.', ar: 'صحيح — تقليل الملح يخفض حمل الصوديوم واحتباس السوائل وتوتر الأوعية، فيساعد الضغط على الهبوط.' },
      { en: 'Adding salt increases sodium and fluid retention, pushing blood pressure higher.', ar: 'إضافة الملح تزيد الصوديوم واحتباس السوائل، فتدفع ضغط الدم أعلى.' },
      { en: 'Smoking damages vessels and raises cardiovascular risk; more smoking never lowers pressure usefully.', ar: 'التدخين يتلف الأوعية ويرفع خطر القلب؛ وتدخين أكثر لا يخفض الضغط بفائدة أبداً.' },
      { en: 'Sitting more reduces activity and fitness, worsening weight and blood pressure control.', ar: 'جلوس أكثر يقلل النشاط واللياقة، فيسوء الوزن والسيطرة على ضغط الدم.' },
    ],
  },
  'q-L08-006-04': {
    vignette: {
      en: 'A patient with years of uncontrolled hypertension is screened for target-organ damage.',
      ar: 'مريض بسنوات ارتفاع ضغط غير مسيطر يُفحص عن تلف أعضاء مستهدفة.',
    },
    optionRationales: [
      { en: 'Hair is not a target organ damaged by sustained high arterial pressure.', ar: 'الشعر ليس عضواً مستهدفاً يتلفه ضغط شرياني مرتفع مستمر.' },
      { en: 'Correct — small renal vessels are damaged by high pressure, causing progressive kidney injury over time.', ar: 'صحيح — أوعية كلوية صغيرة تتلف بالضغط المرتفع، فتسبب إصابة كلى متقدمة مع الوقت.' },
      { en: 'Nails may show other diseases, but they are not a hypertensive target organ.', ar: 'الأظافر قد تظهر أمراضاً أخرى، لكنها ليست عضواً مستهدفاً بارتفاع الضغط.' },
      { en: 'Teeth are affected by dental disease, not directly by uncontrolled hypertension.', ar: 'الأسنان تتأثر بمرض أسنان لا مباشرة بارتفاع ضغط غير مسيطر.' },
    ],
  },
  'q-L08-006-05': {
    vignette: {
      en: 'A patient starting an ACE inhibitor asks what effects she should expect and report.',
      ar: 'مريضة تبدأ مثبط ACE تسأل أي آثار تتوقعها وتبلغ عنها.',
    },
    optionRationales: [
      { en: 'Weight loss is not a characteristic ACE inhibitor effect to warn about.', ar: 'فقدان الوزن ليس أثراً مميزاً لمثبط ACE للتحذير منه.' },
      { en: 'Hair growth is associated with some other drugs, not ACE inhibition.', ar: 'نمو الشعر يرتبط ببعض أدوية أخرى لا بتثبيط ACE.' },
      { en: 'Correct — a dry cough from bradykinin and dizziness from first-dose hypotension are effects to warn about.', ar: 'صحيح — سعال جاف من البراديكينين ودوخة من انخفاض ضغط الجرعة الأولى آثار للتحذير منها.' },
      { en: 'Insomnia alone is not the classic counselling point when starting this drug class.', ar: 'الأرق وحده ليس نقطة المشورة الكلاسيكية عند بدء فئة الدواء هذه.' },
    ],
  },
  'q-L08-006-06': {
    vignette: {
      en: 'A nurse prepares to measure blood pressure accurately before a treatment decision.',
      ar: 'ممرضة تستعد لقياس ضغط الدم بدقة قبل قرار علاج.',
    },
    optionRationales: [
      { en: 'Standing immediately after moving raises variability and postural effects, distorting the reading.', ar: 'الوقوف فوراً بعد الحركة يرفع التقلب وآثار الوضعية، فيشوه القراءة.' },
      { en: 'A hanging, unsupported arm changes hydrostatic pressure and muscle tension, skewing results.', ar: 'ذراع متدلية غير مدعومة تغير الضغط الهيدروستاتيكي وتوتر العضلات، فتنحرف النتائج.' },
      { en: 'Talking during measurement raises pressure transiently and makes readings unreliable.', ar: 'الكلام أثناء القياس يرفع الضغط مؤقتاً ويجعل القراءات غير موثوقة.' },
      { en: 'Correct — seated rest with the arm supported at heart level standardises posture and gives a trustworthy reading.', ar: 'صحيح — راحة جالسة مع ذراع مدعومة عند مستوى القلب توحد الوضعية وتعطي قراءة موثوقة.' },
    ],
  },
  'q-L08-006-07': {
    vignette: {
      en: 'A prescription chart is reviewed for a combination that guidelines do not routinely recommend.',
      ar: 'مخطط وصفات يُراجع عن مزيج لا توصي به الإرشادات روتينياً.',
    },
    optionRationales: [
      { en: 'Correct — combining an ACE inhibitor with an ARB is dual blockade that raises hyperkalaemia and kidney injury risk.', ar: 'صحيح — جمع مثبط ACE مع ARB حصار مزدوج يرفع خطر ارتفاع البوتاسيوم وإصابة الكلى.' },
      { en: 'An ACE inhibitor with a calcium blocker is a standard, effective combination.', ar: 'مثبط ACE مع حاصر كالسيوم مزيج قياسي فعال.' },
      { en: 'An ARB with a thiazide-like diuretic is a commonly recommended pairing.', ar: 'ARB مع مدر شبيه بالثيازيد اقتران موصى به عادة.' },
      { en: 'A calcium blocker with a thiazide-like diuretic is also an accepted combination.', ar: 'حاصر كالسيوم مع مدر شبيه بالثيازيد مزيج مقبول أيضاً.' },
    ],
  },
  'q-L08-006-08': {
    vignette: {
      en: 'A man stopped his antihypertensive pills weeks ago because he feels completely fine.',
      ar: 'رجل أوقف أقراص ضغطه قبل أسابيع لأنه يشعر أنه بخير تماماً.',
    },
    optionRationales: [
      { en: 'These pills prevent silent organ damage; they are not taken only when symptoms appear.', ar: 'هذه الأقراص تمنع تلف أعضاء صامتاً؛ ولا تؤخذ فقط عند ظهور أعراض.' },
      { en: 'Correct — hypertension is usually silent, feeling well does not mean control, and treatment is long term.', ar: 'صحيح — ارتفاع الضغط صامت عادة، والشعور بتحسن لا يعني سيطرة، والعلاج طويل الأمد.' },
      { en: 'Stopping tablets does not cure hypertension; pressure typically rises again untreated.', ar: 'إيقاف الأقراص لا يشفي ارتفاع الضغط؛ والضغط يرتفع عادة مجدداً دون علاج.' },
      { en: 'Unsupervised stopping risks stroke, heart failure and kidney damage over time.', ar: 'إيقاف دون إشراف يهدد بسكتة وفشل قلب وتلف كلى مع الوقت.' },
    ],
  },
  'q-L08-006-09': {
    vignette: {
      en: 'Eye examination findings are reviewed for evidence of hypertensive end-organ damage.',
      ar: 'نتائج فحص عين تُراجع عن دليل تلف أعضاء نهائية بارتفاع الضغط.',
    },
    optionRationales: [
      { en: 'Normal creatinine suggests kidneys are coping; it does not demonstrate damage.', ar: 'كرياتينين طبيعي يوحي أن الكلى تتكيف؛ ولا يظهر تلفاً.' },
      { en: 'Normal urine without protein is reassuring, not evidence of end-organ injury.', ar: 'بول طبيعي دون بروتين مطمئن لا دليل إصابة أعضاء نهائية.' },
      { en: 'Correct — retinal haemorrhage shows microvascular target-organ damage from chronic hypertension.', ar: 'صحيح — نزيف الشبكية يظهر تلف أعضاء مستهدفة وعائية دقيقة من ارتفاع ضغط مزمن.' },
      { en: 'A clear fundus is a normal finding and argues against retinal damage.', ar: 'قاع عين صافٍ نتيجة طبيعية وينفي تلف الشبكية.' },
    ],
  },
  'q-L08-006-10': {
    vignette: {
      en: 'A patient has severely raised pressure with headache, confusion and papilloedema on examination.',
      ar: 'مريض بضغط مرتفع بشدة مع صداع وتشوش ووذمة حليمة في الفحص.',
    },
    optionRationales: [
      { en: 'A large oral dose and discharge risks an uncontrolled fall and missed organ injury.', ar: 'جرعة فموية كبيرة وخروج يهددان بهبوط غير مسيطر وتلف أعضاء مفوت.' },
      { en: 'Walking does not treat a hypertensive emergency and delays monitored care.', ar: 'المشي لا يعالج طارئة ارتفاع ضغط ويؤخر رعاية مراقبة.' },
      { en: 'A salty drink adds sodium and fluid, worsening severe hypertension.', ar: 'مشروب مالح يضيف صوديوماً وسوائل، فيسوء ارتفاع ضغط شديداً.' },
      { en: 'Correct — this is a hypertensive emergency needing urgent escalation and monitored, controlled pressure reduction.', ar: 'صحيح — هذه طارئة ارتفاع ضغط تحتاج تصعيداً عاجلاً وخفض ضغط مراقباً مسيطراً.' },
    ],
  },
  'q-L08-006-11': {
    vignette: {
      en: 'A patient on a thiazide diuretic complains of muscle cramps and generalised weakness.',
      ar: 'مريض على مدر ثيازيد يشكو من تشنجات عضلية وضعف عام.',
    },
    optionRationales: [
      { en: 'Correct — thiazides increase potassium loss, and hypokalaemia presents with cramps and weakness.', ar: 'صحيح — الثيازيدات تزيد فقد البوتاسيوم، ونقصه يظهر بتشنجات وضعف.' },
      { en: 'Thiazides tend to retain calcium slightly, but that does not explain cramps and weakness.', ar: 'الثيازيدات تميل لاحتباس كالسيوم قليلاً، لكن ذلك لا يفسر تشنجات وضعفاً.' },
      { en: 'Glucose may rise modestly on thiazides, yet it is not the likely cause here.', ar: 'الجلوكوز قد يرتفع قليلاً مع الثيازيدات، لكنه ليس السبب المرجح هنا.' },
      { en: 'Magnesium is more often lost than raised with diuretic therapy.', ar: 'المغنيسيوم يُفقد غالباً أكثر مما يرتفع مع علاج مدر.' },
    ],
  },
  'q-L08-006-12': {
    vignette: {
      en: 'An older patient starting antihypertensives feels light-headed whenever she gets up.',
      ar: 'مريضة مسنة تبدأ أدوية ضغط تشعر بدوخة كلما نهضت.',
    },
    optionRationales: [
      { en: 'Rising quickly worsens postural hypotension and the risk of a fall.', ar: 'النهوض سريعاً يسوء انخفاض ضغط وضعي وخطر سقوط.' },
      { en: 'Correct — rising slowly from lying or sitting lets circulation adjust and prevents postural falls.', ar: 'صحيح — النهوض ببطء من الاستلقاء أو الجلوس يدع الدوران يتكيف ويمنع سقوطاً وضعياً.' },
      { en: 'Standing for long periods pools blood in the legs and provokes dizziness.', ar: 'الوقوف لفترات طويلة يجمع دماً في الساقين ويثير دوخة.' },
      { en: 'Extra doses lower pressure further and increase, not prevent, falls.', ar: 'جرعات إضافية تخفض الضغط أكثر وتزيد السقوط لا تمنعه.' },
    ],
  },
  'q-L08-007-01': {
    vignette: {
      en: 'A patient with newly found atrial fibrillation asks why anticoagulation is being discussed.',
      ar: 'مريض برجفان أذيني مكتشف حديثاً يسأل لماذا يناقش مضاد التجلط.',
    },
    optionRationales: [
      { en: 'Atrial fibrillation does not cause low blood glucose; that relates to diabetes treatment.', ar: 'الرجفان الأذيني لا يسبب انخفاض جلوكوز الدم؛ ذلك يتعلق بعلاج السكري.' },
      { en: 'Anaemia is not a direct consequence of atrial fibrillation, though bleeding on treatment is watched.', ar: 'فقر الدم ليس نتيجة مباشرة للرجفان الأذيني، رغم مراقبة نزيف العلاج.' },
      { en: 'Asthma is an airway disease and is not caused by an atrial rhythm disorder.', ar: 'الربو مرض مجرى هواء ولا يسببه اضطراب نظم أذيني.' },
      { en: 'Correct — blood pools in fibrillating atria, forms clots, and can embolise to the brain causing stroke.', ar: 'صحيح — الدم يركد في أذينين مرتجفين ويكون جلطات وقد ينصم للدماغ مسبباً سكتة.' },
    ],
  },
  'q-L08-007-02': {
    vignette: {
      en: 'A resting adult pulse is counted slowly and the nurse applies the bradycardia definition.',
      ar: 'نبض بالغ مرتاح يعد ببطء والممرضة تطبق تعريف بطء القلب.',
    },
    optionRationales: [
      { en: 'Correct — sinus bradycardia in an adult is a resting heart rate below this threshold.', ar: 'صحيح — بطء قلب جيبي في بالغ معدل قلب مرتاح أدنى من هذا الحد.' },
      { en: 'This level marks tachycardia territory, the opposite of bradycardia.', ar: 'هذا المستوى يمثل منطقة تسرع قلب، عكس بطء القلب.' },
      { en: 'A rate this fast is clearly tachycardia and needs its own assessment.', ar: 'معدل بهذه السرعة تسرع قلب واضح ويحتاج تقييمه الخاص.' },
      { en: 'Rates between this and the threshold are still bradycardia, so only is wrong.', ar: 'معدلات بين هذا والحد ما زالت بطء قلب، فكلمة فقط خاطئة.' },
    ],
  },
  'q-L08-007-03': {
    vignette: {
      en: 'A patient collapses pulseless and the monitor shows chaotic ventricular fibrillation.',
      ar: 'مريض ينهار دون نبض والمراقب يظهر رجفاناً بطينياً فوضوياً.',
    },
    optionRationales: [
      { en: 'Adenosine treats some regular supraventricular tachycardias, not pulseless fibrillation.', ar: 'الأدينوزين يعالج بعض تسرعات فوق بطينية منتظمة لا رجفاناً دون نبض.' },
      { en: 'Correct — ventricular fibrillation is a shockable arrest rhythm needing immediate CPR and defibrillation.', ar: 'صحيح — الرجفان البطيني نظم توقف قابل للصدم يحتاج إنعاشاً وإزالة رجفان فوريين.' },
      { en: 'Atropine is for symptomatic bradycardia and has no role in fibrillation arrest.', ar: 'الأتروبين لبطء قلب عرضي ولا دور له في توقف رجفان.' },
      { en: 'Observation wastes the minutes in which defibrillation can restore a perfusing rhythm.', ar: 'الملاحظة تضيع الدقائق التي يمكن فيها لإزالة الرجفان استعادة نظم مروٍّ.' },
    ],
  },
  'q-L08-007-04': {
    vignette: {
      en: 'A monitor alarm sounds showing an abnormal rhythm while the patient lies in bed.',
      ar: 'إنذار مراقب يرن مظهراً نظماً غير طبيعي بينما المريض مستلقٍ في السرير.',
    },
    optionRationales: [
      { en: 'Silencing first may hide a real arrest rhythm and delays recognising deterioration.', ar: 'الإسكات أولاً قد يخفي نظم توقف حقيقياً ويؤخر التعرف على تدهور.' },
      { en: 'Documentation matters later; writing while the patient deteriorates is unsafe.', ar: 'التوثيق يهم لاحقاً؛ والكتابة بينما المريض يتدهور غير آمنة.' },
      { en: 'Correct — assess the patient first, because artefact is common and their condition decides the action.', ar: 'صحيح — قيّم المريض أولاً، لأن التشويش شائع وحالته تقرر الإجراء.' },
      { en: 'Calling family does not assess or treat the rhythm in front of you.', ar: 'الاتصال بالعائلة لا يقيم ولا يعالج النظم أمامك.' },
    ],
  },
  'q-L08-007-05': {
    vignette: {
      en: 'Adenosine is drawn up for a regular narrow-complex tachycardia that has not settled.',
      ar: 'الأدينوزين يُحضر لتسرع منتظم ضيق المركب لم يهدأ.',
    },
    optionRationales: [
      { en: 'Slow infusion lets the drug break down before reaching the heart, so it fails.', ar: 'تسريب بطيء يدع الدواء يتحلل قبل وصوله القلب، فيفشل.' },
      { en: 'Oral adenosine is not used for acute tachycardia termination.', ar: 'أدينوزين فموي لا يستخدم لإنهاء تسرع حاد.' },
      { en: 'Intramuscular absorption is far too slow for a drug lasting seconds.', ar: 'امتصاص عضلي بطيء جداً لدواء يدوم ثواني.' },
      { en: 'Correct — adenosine has a half-life of seconds, so a rapid intravenous bolus followed by flush is essential.', ar: 'صحيح — عمر نصف الأدينوزين ثوانٍ، فدفعة وريدية سريعة يتبعها غسل أساسية.' },
    ],
  },
  'q-L08-007-06': {
    vignette: {
      en: 'A patient with supraventricular tachycardia is hypotensive with chest pain and distress.',
      ar: 'مريض بتسرع فوق بطيني منخفض الضغط مع ألم صدر وضيق.',
    },
    optionRationales: [
      { en: 'Correct — adverse signs with SVT need synchronised cardioversion immediately, with sedation if feasible.', ar: 'صحيح — علامات سلبية مع تسرع فوق بطيني تحتاج تقويم نظم متزامناً فوراً، مع تهدئة إن أمكن.' },
      { en: 'Vagal manoeuvres alone are for stable patients; instability must not wait.', ar: 'مناورات مبهمة وحدها لمرضى مستقرين؛ وعدم الاستقرار يجب ألا ينتظر.' },
      { en: 'An oral beta blocker acts too slowly and may worsen hypotension here.', ar: 'حاصر بيتا فموي يعمل ببطء شديد وقد يسوء انخفاض الضغط هنا.' },
      { en: 'Observation allows shock and ischaemia to progress untreated.', ar: 'الملاحظة تدع الصدمة ونقص التروية يتقدمان دون علاج.' },
    ],
  },
  'q-L08-007-07': {
    vignette: {
      en: 'A bradycardic patient is dizzy and hypotensive and needs first-line drug treatment.',
      ar: 'مريض بطيء القلب دائخ ومنخفض الضغط ويحتاج علاجاً دوائياً أولياً.',
    },
    optionRationales: [
      { en: 'Adenosine slows atrioventricular conduction and would worsen bradycardia.', ar: 'الأدينوزين يبطئ توصيلاً أذينياً بطينياً وسيسوء بطء القلب.' },
      { en: 'Correct — atropine blocks vagal tone and raises heart rate in symptomatic bradycardia.', ar: 'صحيح — الأتروبين يحصر توتراً مبهمياً ويرفع معدل القلب في بطء قلب عرضي.' },
      { en: 'Amiodarone is an antiarrhythmic for tachyarrhythmias and can slow rate further.', ar: 'الأميودارون مضاد اضطراب نظم لتسرعات وقد يبطئ المعدل أكثر.' },
      { en: 'Furosemide removes fluid; it does not correct a slow symptomatic rhythm.', ar: 'الفوروسيميد يزيل سوائل؛ ولا يصحح نظماً بطيئاً عرضياً.' },
    ],
  },
  'q-L08-007-08': {
    vignette: {
      en: 'Blood results are checked in a patient with new ectopic beats and palpitations.',
      ar: 'نتائج دم تُفحص في مريض بضربات منتبذة جديدة وخفقان.',
    },
    optionRationales: [
      { en: 'Low iron causes anaemia symptoms, but is not the classic arrhythmia trigger here.', ar: 'انخفاض الحديد يسبب أعراض فقر دم، لكنه ليس محفز اضطراب نظم كلاسيكياً هنا.' },
      { en: 'High vitamin D affects calcium over time and is not the common trigger.', ar: 'ارتفاع فيتامين د يؤثر في الكالسيوم مع الوقت وليس المحفز الشائع.' },
      { en: 'Correct — low potassium disturbs myocardial repolarisation and commonly triggers arrhythmias.', ar: 'صحيح — انخفاض البوتاسيوم يضطرب إعادة استقطاب عضلة القلب ويثير اضطرابات نظم عادة.' },
      { en: 'Sodium disturbance causes mainly neurological effects; potassium is the key cardiac electrolyte.', ar: 'اضطراب الصوديوم يسبب آثاراً عصبية غالباً؛ والبوتاسيوم إلكتروليت القلب الأساسي.' },
    ],
  },
  'q-L08-007-09': {
    vignette: {
      en: 'Discharge teaching is given to a patient with a newly implanted pacemaker.',
      ar: 'تعليم خروج يعطى لمريض بمنظم ضربات مزروع حديثاً.',
    },
    optionRationales: [
      { en: 'Repeated overhead lifting early can dislodge a new lead before it fixes.', ar: 'رفع متكرر فوق الرأس مبكراً قد يزيح سلكاً جديداً قبل تثبيته.' },
      { en: 'MRI needs device checking first; some systems have specific conditions.', ar: 'الرنين يحتاج فحص جهاز أولاً؛ وبعض الأنظمة لها شروط محددة.' },
      { en: 'Early dressing removal risks wound infection over an implanted device.', ar: 'إزالة ضمادة مبكراً تهدد بعدوى جرح فوق جهاز مزروع.' },
      { en: 'Correct — avoiding strong magnets and carrying the device card protects the pacemaker and informs clinicians.', ar: 'صحيح — تجنب مغناطيسات قوية وحمل بطاقة الجهاز يحمي المنظم ويعلم الأطباء.' },
    ],
  },
  'q-L08-007-10': {
    vignette: {
      en: 'A patient in fast atrial fibrillation is dizzy with clearly low blood pressure.',
      ar: 'مريض برجفان أذيني سريع دائخ مع ضغط دم منخفض بوضوح.',
    },
    optionRationales: [
      { en: 'Correct — hypotension and dizziness are adverse signs, so treat as unstable and call urgent medical help.', ar: 'صحيح — انخفاض الضغط والدوخة علامتان سلبيتان، فعامل كغير مستقر واطلب مساعدة طبية عاجلة.' },
      { en: 'Reassurance alone ignores haemodynamic compromise from the fast rhythm.', ar: 'طمأنة وحدها تتجاهل اختلالاً ديناميكياً من النظم السريع.' },
      { en: 'Fluids do not control rate and may overload a struggling heart.', ar: 'السوائل لا تسيطر على المعدل وقد تحمل قلباً مكافحاً فوق طاقته.' },
      { en: 'Walking a hypotensive, dizzy patient risks collapse and injury.', ar: 'مشي مريض منخفض ضغط دائخ يهدد بانهيار وإصابة.' },
    ],
  },
  'q-L08-007-11': {
    vignette: {
      en: 'A patient on warfarin for atrial fibrillation has a nosebleed and a markedly raised INR.',
      ar: 'مريض على وارفارين لرجفان أذيني لديه رعاف وINR مرتفع بوضوح.',
    },
    optionRationales: [
      { en: 'The usual dose would push anticoagulation higher during active bleeding.', ar: 'الجرعة المعتادة ستدفع مضاد التجلط أعلى أثناء نزيف نشط.' },
      { en: 'Correct — report urgently and withhold the next dose because excess INR carries high bleeding risk.', ar: 'صحيح — أبلغ عاجلاً واحجب الجرعة التالية لأن INR زائداً يحمل خطر نزيف عالياً.' },
      { en: 'Increasing warfarin during bleeding with a high INR is dangerous.', ar: 'زيادة الوارفارين أثناء نزيف مع INR عالٍ خطيرة.' },
      { en: 'Aspirin adds antiplatelet bleeding risk on top of over-anticoagulation.', ar: 'الأسبرين يضيف خطر نزيف مضاد صفائح فوق مضاد تجلط زائد.' },
    ],
  },
  'q-L08-007-12': {
    vignette: {
      en: 'A pulseless patient shows a broad-complex tachycardia on the monitor during arrest.',
      ar: 'مريض دون نبض يظهر تسرعاً واسع المركب في المراقب أثناء توقف.',
    },
    optionRationales: [
      { en: 'Sinus tachycardia has a pulse and a cause to treat; it is never shocked.', ar: 'تسرع جيبي له نبض وسبب يعالج؛ ولا يصدم أبداً.' },
      { en: 'Atrial flutter with a pulse is managed by rate control or synchronised cardioversion if unstable.', ar: 'رفرفة أذينية بنبض تدار بسيطرة معدل أو تقويم متزامن إن غير مستقر.' },
      { en: 'Correct — pulseless ventricular tachycardia is a shockable arrest rhythm needing immediate defibrillation.', ar: 'صحيح — تسرع بطيني دون نبض نظم توقف قابل للصدم يحتاج إزالة رجفان فورية.' },
      { en: 'First-degree block is a conduction delay with a pulse, not a shockable rhythm.', ar: 'حصار درجة أولى تأخر توصيل بنبض لا نظم قابل للصدم.' },
    ],
  },
  'q-L08-011-01': {
    vignette: {
      en: 'A student revises why immobile postoperative patients form deep vein thrombosis.',
      ar: 'طالب يراجع لماذا مرضى ما بعد جراحة غير متحركين يكونون خثار وريد عميق.',
    },
    optionRationales: [
      { en: 'Fever, rash and cough suggest infection or allergy, not the thrombus-forming triad.', ar: 'حمى وطفح وسعال توحي بعدوى أو حساسية لا ثلاثي تكوين خثرة.' },
      { en: 'Pain, redness and heat are inflammatory signs, not Virchow components.', ar: 'ألم واحمرار وحرارة علامات التهاب لا مكونات فيرشو.' },
      { en: 'Obesity and smoking are risk factors, but they are not the named triad itself.', ar: 'السمنة والتدخين عوامل خطر لكنهما ليسا الثلاثي المسمى نفسه.' },
      { en: 'Correct — venous stasis, endothelial injury and hypercoagulability together promote thrombus formation.', ar: 'صحيح — ركود وريدي وإصابة بطانة وفرط تجلط معاً تعزز تكوين خثرة.' },
    ],
  },
  'q-L08-011-02': {
    vignette: {
      en: 'One calf is visibly swollen and tender compared with the other leg after a long journey.',
      ar: 'ساق واحدة متورمة ومؤلمة بوضوح مقارنة بالساق الأخرى بعد رحلة طويلة.',
    },
    optionRationales: [
      { en: 'Correct — unilateral calf swelling and tenderness reflect venous obstruction from a deep vein thrombus.', ar: 'صحيح — تورم وألم ساق أحاديان يعكسان انسداداً وريدياً من خثرة وريد عميق.' },
      { en: 'Bilateral hand tremor points to neurological or drug causes, not leg thrombosis.', ar: 'رعاش يد ثنائي يشير لأسباب عصبية أو دوائية لا خثار ساق.' },
      { en: 'A trunk rash is a skin finding unrelated to deep venous obstruction.', ar: 'طفح جذع نتيجة جلدية لا علاقة لها بانسداد وريدي عميق.' },
      { en: 'Headache alone does not signal a calf vein thrombus.', ar: 'صداع وحده لا يشير لخثرة وريد ساق.' },
    ],
  },
  'q-L08-011-03': {
    vignette: {
      en: 'A postoperative care plan is written to reduce venous thromboembolism risk.',
      ar: 'خطة رعاية ما بعد جراحة تكتب لتقليل خطر انصمام خثاري وريدي.',
    },
    optionRationales: [
      { en: 'Bed rest increases venous stasis, the very mechanism that promotes clotting.', ar: 'راحة سرير تزيد ركوداً وريدياً، الآلية نفسها المعززة للتجلط.' },
      { en: 'Correct — early mobilisation activates the calf muscle pump, improving venous return and preventing DVT.', ar: 'صحيح — تحريك مبكر ينشط مضخة عضلة الساق، فيحسن عودة وريدية ويمنع خثاراً عميقاً.' },
      { en: 'Dehydration thickens blood and slows flow, raising thrombosis risk.', ar: 'الجفاف يثخن الدم ويبطئ التدفق، فيرفع خطر الخثار.' },
      { en: 'Leg massage is not prevention and is dangerous if a clot already exists.', ar: 'تدليك ساق ليس وقاية وخطير إن وجدت جلطة أصلاً.' },
    ],
  },
  'q-L08-011-04': {
    vignette: {
      en: 'A relative offers to massage a painful swollen leg while DVT is suspected.',
      ar: 'قريب يعرض تدليك ساق مؤلمة متورمة بينما يشتبه خثار عميق.',
    },
    optionRationales: [
      { en: 'Elevating the leg aids venous drainage and eases swelling safely.', ar: 'رفع الساق يساعد تصريفاً وريدياً ويخفف تورماً بأمان.' },
      { en: 'Calling the doctor for assessment and treatment is exactly the right step.', ar: 'الاتصال بالطبيب لتقييم وعلاج خطوة صحيحة تماماً.' },
      { en: 'Correct — massaging a suspected DVT could dislodge clot and cause pulmonary embolism.', ar: 'صحيح — تدليك خثار عميق مشتبه قد يزيح جلطة ويسبب انصماماً رئوياً.' },
      { en: 'Resting the leg briefly pending assessment does not dislodge thrombus.', ar: 'إراحة الساق لفترة قصيرة بانتظار تقييم لا تزيح خثرة.' },
    ],
  },
  'q-L08-011-05': {
    vignette: {
      en: 'Imaging is requested to confirm a suspected deep vein thrombosis in the leg.',
      ar: 'تصوير يطلب لتأكيد خثار وريد عميق مشتبه في الساق.',
    },
    optionRationales: [
      { en: 'Chest X-ray images lungs and cannot confirm a leg vein thrombus.', ar: 'أشعة صدر تصور رئتين ولا تؤكد خثرة وريد ساق.' },
      { en: 'ECG records cardiac rhythm and may change in embolism, but not confirm DVT.', ar: 'تخطيط قلب يسجل نظماً وقد يتغير في انصمام لكن لا يؤكد خثاراً عميقاً.' },
      { en: 'Spirometry measures airflow in lungs, unrelated to venous thrombosis.', ar: 'قياس تنفس يقيس تدفق هواء رئتين، لا علاقة له بخثار وريدي.' },
      { en: 'Correct — compression ultrasound shows a non-compressible vein, confirming deep vein thrombosis.', ar: 'صحيح — موجات ضغط فوق صوتية تظهر وريداً غير قابل للضغط، فتؤكد خثار وريد عميق.' },
    ],
  },
  'q-L08-011-06': {
    vignette: {
      en: 'A patient starting rivaroxaban asks which bleeding signs should prompt urgent advice.',
      ar: 'مريض يبدأ ريفاروكسابان يسأل أي علامات نزيف تدفع لنصيحة عاجلة.',
    },
    optionRationales: [
      { en: 'Correct — black stools, blood in urine or unusual bruising may signal bleeding and must be reported.', ar: 'صحيح — براز أسود أو دم في بول أو كدمات غير معتادة قد تشير لنزيف ويجب الإبلاغ عنها.' },
      { en: 'Ignoring bruises on an anticoagulant can miss significant bleeding.', ar: 'تجاهل كدمات مع مضاد تجلط قد يفوّت نزيفاً مهماً.' },
      { en: 'Doubling a missed dose raises bleeding risk; follow the prescribed missed-dose advice.', ar: 'مضاعفة جرعة فائتة ترفع خطر نزيف؛ اتبع نصيحة جرعة فائتة موصوفة.' },
      { en: 'Adding aspirin without advice compounds bleeding risk substantially.', ar: 'إضافة أسبرين دون نصيحة تضاعف خطر نزيف كثيراً.' },
    ],
  },
  'q-L08-011-07': {
    vignette: {
      en: 'Compression stockings are considered for a patient with poor arterial circulation in the legs.',
      ar: 'جوارب ضغط تدرس لمريض بدورة شريانية ضعيفة في الساقين.',
    },
    optionRationales: [
      { en: 'Post-surgery patients are a group who often benefit from prophylaxis assessment.', ar: 'مرضى ما بعد جراحة مجموعة تستفيد غالباً من تقييم وقاية.' },
      { en: 'Correct — graduated compression in severe peripheral arterial disease worsens ischaemia and can damage tissue.', ar: 'صحيح — ضغط متدرج في مرض شرياني طرفي شديد يسوء نقص تروية وقد يتلف نسيجاً.' },
      { en: 'Immobile patients are precisely those assessed for mechanical prophylaxis.', ar: 'مرضى غير متحركين هم بالضبط من يقيمون لوقاية ميكانيكية.' },
      { en: 'Pregnancy raises VTE risk and stockings may be used when advised.', ar: 'الحمل يرفع خطر انصمام خثاري والجوارب قد تستخدم عند النصح بها.' },
    ],
  },
  'q-L08-011-08': {
    vignette: {
      en: 'A patient with known DVT suddenly develops sharp chest pain on breathing in.',
      ar: 'مريض بخثار عميق معروف يصاب فجأة بألم صدر حاد عند الشهيق.',
    },
    optionRationales: [
      { en: 'Mild leg itch is a local skin symptom, not a sign of embolism.', ar: 'حكة ساق خفيفة عرض جلدي موضعي لا علامة انصمام.' },
      { en: 'Constipation has many causes and does not suggest clot in the lungs.', ar: 'إمساك له أسباب كثيرة ولا يوحي بجلطة في الرئتين.' },
      { en: 'Correct — sudden breathlessness with pleuritic pain suggests clot has travelled to the pulmonary arteries.', ar: 'صحيح — ضيق نفس مفاجئ مع ألم جنبي يوحي أن جلطة سافرت للشرايين الرئوية.' },
      { en: 'Hair loss is unrelated to acute pulmonary embolism presentation.', ar: 'تساقط شعر لا علاقة له بعرض انصمام رئوي حاد.' },
    ],
  },
  'q-L08-011-09': {
    vignette: {
      en: 'A nurse prepares low molecular weight heparin for a patient needing anticoagulation.',
      ar: 'ممرضة تحضر هيبارين منخفض وزن جزيئي لمريض يحتاج مضاد تجلط.',
    },
    optionRationales: [
      { en: 'Oral heparin is destroyed and not absorbed usefully from the gut.', ar: 'هيبارين فموي يتلف ولا يمتص بفائدة من الأمعاء.' },
      { en: 'Intrathecal injection into spinal fluid is never the route for this drug.', ar: 'حقن داخل قراب في سائل شوكي ليس طريق هذا الدواء أبداً.' },
      { en: 'Rectal administration is not a recognised route for low molecular weight heparin.', ar: 'إعطاء شرجي ليس طريقاً معترفاً لهيبارين منخفض وزن جزيئي.' },
      { en: 'Correct — subcutaneous injection gives predictable absorption for low molecular weight heparin.', ar: 'صحيح — حقن تحت جلد يعطي امتصاصاً متوقعاً لهيبارين منخفض وزن جزيئي.' },
    ],
  },
  'q-L08-011-10': {
    vignette: {
      en: 'Several days into heparin treatment, a platelet count falls by more than half.',
      ar: 'بعد عدة أيام علاج هيبارين، عدد صفائح يهبط بأكثر من النصف.',
    },
    optionRationales: [
      { en: 'Correct — a large platelet fall days into heparin suggests heparin-induced thrombocytopenia, a prothrombotic emergency.', ar: 'صحيح — هبوط صفائح كبير بعد أيام هيبارين يوحي بنقص صفائح محدث بالهيبارين، طارئة مسببة خثار.' },
      { en: 'A fall of this size and timing is not normal variation and must be acted on.', ar: 'هبوط بهذا الحجم والتوقيت ليس تغيراً طبيعياً ويجب التصرف حياله.' },
      { en: 'Iron deficiency affects red cells over time, not an abrupt platelet halving.', ar: 'نقص حديد يؤثر في خلايا حمراء مع وقت لا هبوط صفائح مفاجئاً للنصف.' },
      { en: 'Dehydration concentrates blood counts rather than halving platelets.', ar: 'الجفاف يركز تعداد دم لا ينصف صفائح.' },
    ],
  },
  'q-L08-011-11': {
    vignette: {
      en: 'A patient with calf DVT becomes suddenly breathless with low oxygen saturation.',
      ar: 'مريض بخثار ساق عميق يصبح فجأة ضيق نفس مع تشبع أكسجين منخفض.',
    },
    optionRationales: [
      { en: 'Massaging the leg could dislodge more clot and worsen embolism.', ar: 'تدليك الساق قد يزيح جلطة أكثر ويسوء انصماماً.' },
      { en: 'Correct — sit up, give oxygen and call urgent help for suspected pulmonary embolism.', ar: 'صحيح — اجلسه منتصباً وأعط أكسجين واطلب مساعدة عاجلة لانصمام رئوي مشتبه.' },
      { en: 'Walking increases oxygen demand and collapse risk in acute breathlessness.', ar: 'المشي يزيد طلب أكسجين وخطر انهيار في ضيق نفس حاد.' },
      { en: 'Oral fluids do not treat embolism and delay emergency care.', ar: 'سوائل فموية لا تعالج انصماماً وتؤخر رعاية طوارئ.' },
    ],
  },
  'q-L08-011-12': {
    vignette: {
      en: 'VTE risk assessment compares four patients on a surgical ward round.',
      ar: 'تقييم خطر انصمام خثاري يقارن أربعة مرضى في جولة جناح جراحي.',
    },
    optionRationales: [
      { en: 'A young active patient has low stasis and few risk factors.', ar: 'مريض شاب نشط لديه ركود منخفض وعوامل خطر قليلة.' },
      { en: 'A patient walking short distances still mobilises, lowering risk compared with major surgery.', ar: 'مريض يمشي مسافات قصيرة ما زال يتحرك، فيخفض خطراً مقارنة بجراحة كبرى.' },
      { en: 'Correct — hip replacement plus obesity and cancer combine surgery, stasis and hypercoagulability risks.', ar: 'صحيح — استبدال ورك مع سمنة وسرطان يجمع مخاطر جراحة وركود وفرط تجلط.' },
      { en: 'A well hydrated runner has active calf pumps and minimal risk.', ar: 'عداء مرطب جيداً لديه مضخات ساق نشطة وخطر أدنى.' },
    ],
  },
  'q-L08-019-01': {
    vignette: {
      en: 'A visitor lifts the chest drain bottle onto the bed to tidy the floor beside the patient.',
      ar: 'زائر يرفع زجاجة أنبوب صدر على السرير لترتيب الأرض بجانب المريض.',
    },
    optionRationales: [
      { en: 'Above chest level lets fluid flow back toward the pleural space.', ar: 'فوق مستوى الصدر يدع سائلاً يتدفق عائداً نحو حيز جنبي.' },
      { en: 'On the bed risks tipping, backflow and loss of the water seal.', ar: 'على السرير يهدد بانقلاب وعودة وفقد ختم ماء.' },
      { en: 'Lying on its side spills the seal and stops the system working.', ar: 'استلقاء على جانبها يسكب الختم ويوقف عمل النظام.' },
      { en: 'Correct — below chest level and upright uses gravity for drainage and prevents backflow into the pleura.', ar: 'صحيح — تحت مستوى الصدر ومنتصبة تستخدم جاذبية لتصريف وتمنع عودة للجنب.' },
    ],
  },
  'q-L08-019-02': {
    vignette: {
      en: 'Continuous bubbling is seen in the water-seal chamber of a chest drain system.',
      ar: 'فقاعات مستمرة تُرى في حجرة ختم ماء نظام أنبوب صدر.',
    },
    optionRationales: [
      { en: 'Correct — bubbling in the water seal means air is leaking from pleura or the drainage system.', ar: 'صحيح — فقاعات في ختم ماء تعني هواء يتسرب من جنب أو نظام تصريف.' },
      { en: 'Normal fluid drainage does not produce continuous water-seal bubbling.', ar: 'تصريف سائل طبيعي لا ينتج فقاعات ختم ماء مستمرة.' },
      { en: 'A blocked tube typically stops swinging and bubbling rather than causing it.', ar: 'أنبوب مسدود يوقف عادة تأرجحاً وفقاعات لا يسببهما.' },
      { en: 'A full bottle needs changing per protocol but does not itself bubble.', ar: 'زجاجة ممتلئة تحتاج تغييراً بالبروتوكول لكنها لا تفور بنفسها.' },
    ],
  },
  'q-L08-019-03': {
    vignette: {
      en: 'A nurse is asked to clamp a chest drain routinely before a patient transfer.',
      ar: 'ممرضة تُطلب منها إغلاق أنبوب صدر روتينياً قبل نقل مريض.',
    },
    optionRationales: [
      { en: 'Routine clamping for transfers traps air and is not standard safe practice.', ar: 'إغلاق روتيني للنقل يحبس هواء وليس ممارسة آمنة قياسية.' },
      { en: 'Correct — clamping is avoided unless specifically instructed, because trapped air can cause tension pneumothorax.', ar: 'صحيح — الإغلاق يتجنب إلا بتعليم محدد، لأن هواء محبوساً قد يسبب استرواح صدر توترياً.' },
      { en: 'Hourly clamping repeatedly risks pressure build-up with no benefit.', ar: 'إغلاق كل ساعة يهدد مراراً ببناء ضغط دون فائدة.' },
      { en: 'Walking with a clamped drain risks tension if air is still leaking.', ar: 'مشي بأنبوب مغلق يهدد بتوتر إن كان هواء ما زال يتسرب.' },
    ],
  },
  'q-L08-019-04': {
    vignette: {
      en: 'Fluid in the chest drain tube rises and falls gently with each breath.',
      ar: 'سائل في أنبوب صدر يرتفع وينخفض بلطف مع كل نفس.',
    },
    optionRationales: [
      { en: 'Obstruction would abolish movement, not produce breathing-linked swinging.', ar: 'انسداد سيلغي حركة لا ينتج تأرجحاً مرتبطاً بتنفس.' },
      { en: 'Air leak shows as bubbling in the water seal, not simple swinging.', ar: 'تسرب هواء يظهر فقاعات في ختم ماء لا تأرجحاً بسيطاً.' },
      { en: 'Correct — swinging with breathing, or tidaling, shows the tube is patent and responding to pleural pressure.', ar: 'صحيح — تأرجح مع تنفس يظهر أنبوباً مفتوحاً يستجيب لضغط جنبي.' },
      { en: 'Infection is suggested by fever and purulent drainage, not tidaling.', ar: 'عدوى توحى بحمى وتصريف قيحي لا بتأرجح.' },
    ],
  },
  'q-L08-019-05': {
    vignette: {
      en: 'A chest drain is accidentally pulled completely out of the chest wall.',
      ar: 'أنبوب صدر يُسحب عرضاً بالكامل خارج جدار صدر.',
    },
    optionRationales: [
      { en: 'Pushing it back risks infection and injury; a sterile new drain is needed if required.', ar: 'دفعه عائداً يهدد بعدوى وإصابة؛ أنبوب جديد معقم يلزم إن احتيج.' },
      { en: 'A four-sided sealed tape can trap air and precipitate tension pneumothorax.', ar: 'شريط مختوم أربعة جوانب قد يحبس هواء ويرسب استرواح صدر توترياً.' },
      { en: 'Leaving it uncovered lets air enter the pleural space on inspiration.', ar: 'تركه مكشوفاً يدع هواء يدخل حيزاً جنبياً عند شهيق.' },
      { en: 'Correct — cover with an occlusive dressing taped on three sides, letting air escape, and call urgently.', ar: 'صحيح — غط بضمادة مغلقة ملصقة ثلاثة جوانب، تدع هواء يهرب، واطلب عاجلاً.' },
    ],
  },
  'q-L08-019-06': {
    vignette: {
      en: 'Chest drain tubing disconnects from the drainage bottle at the bedside.',
      ar: 'أنابيب أنبوب صدر تنفصل عن زجاجة تصريف بجانب سرير.',
    },
    optionRationales: [
      { en: 'Correct — reconnect aseptically or place the tube end in sterile water to restore the seal, and call for help.', ar: 'صحيح — أعد وصلاً معقماً أو ضع طرف أنبوب في ماء معقم لاستعادة ختم، واطلب مساعدة.' },
      { en: 'Ignoring disconnection lets atmospheric air enter the pleural space.', ar: 'تجاهل انفصال يدع هواء جوياً يدخل حيزاً جنبياً.' },
      { en: 'Permanent clamping traps leaking air and risks tension pneumothorax.', ar: 'إغلاق دائم يحبس هواء متسرباً ويهدد باسترواح صدر توتري.' },
      { en: 'Cutting the tube destroys the closed system and helps nothing.', ar: 'قطع أنبوب يدمر نظاماً مغلقاً ولا يساعد بشيء.' },
    ],
  },
  'q-L08-019-07': {
    vignette: {
      en: 'A patient is positioned to help safe chest drain insertion by the clinician.',
      ar: 'مريض يوضع لمساعدة إدخال أنبوب صدر آمن بواسطة طبيب.',
    },
    optionRationales: [
      { en: 'Arm by the side narrows access to the intercostal spaces.', ar: 'ذراع بجانب جسم تضيق وصولاً لمسافات بين ضلعية.' },
      { en: 'Correct — raising the arm above the head on the affected side opens intercostal spaces for insertion.', ar: 'صحيح — رفع ذراع فوق رأس في جانب مصاب يفتح مسافات بين ضلعية للإدخال.' },
      { en: 'Prone positioning makes the usual lateral insertion site inaccessible.', ar: 'وضع انبطاح يجعل موقع إدخال جانبي معتاد غير قابل وصول.' },
      { en: 'Head-down tilt impairs breathing and does not expose the site.', ar: 'إمالة رأس لأسفل تضعف تنفساً ولا تكشف موقعاً.' },
    ],
  },
  'q-L08-019-08': {
    vignette: {
      en: 'Hours after chest drain removal a patient becomes newly breathless with falling saturation.',
      ar: 'بعد ساعات إزالة أنبوب صدر مريض يصبح ضيق نفس جديداً مع تشبع هابط.',
    },
    optionRationales: [
      { en: 'Mild site tenderness is expected after removal and needs routine analgesia.', ar: 'ألم موقع خفيف متوقع بعد إزالة ويحتاج مسكناً روتينياً.' },
      { en: 'A dry dressing is a reassuring, normal post-removal finding.', ar: 'ضمادة جافة نتيجة مطمئنة طبيعية بعد إزالة.' },
      { en: 'Correct — new breathlessness and falling saturation suggest recurrent pneumothorax needing urgent action.', ar: 'صحيح — ضيق نفس جديد وتشبع هابط يوحيان باسترواح صدر متكرر يحتاج إجراء عاجلاً.' },
      { en: 'Normal sleep after a procedure is not a danger sign.', ar: 'نوم طبيعي بعد إجراء ليس علامة خطر.' },
    ],
  },
  'q-L08-019-09': {
    vignette: {
      en: 'The team reviews daily drainage and air leak before deciding on drain removal.',
      ar: 'فريق يراجع تصريفاً يومياً وتسرب هواء قبل قرار إزالة أنبوب.',
    },
    optionRationales: [
      { en: 'A large daily volume means fluid is still draining and removal is premature.', ar: 'حجم يومي كبير يعني سائلاً ما زال يصرف وإزالة مبكرة.' },
      { en: 'Any amount ignores volume, character and air leak criteria for safety.', ar: 'أي كمية تتجاهل معايير حجم وطبيعة وتسرب هواء للأمان.' },
      { en: 'Bright red blood suggests active bleeding and needs escalation, not removal.', ar: 'دم أحمر فاتح يوحي بنزيف نشط ويحتاج تصعيداً لا إزالة.' },
      { en: 'Correct — small daily drainage with no air leak and lung re-expansion supports safe removal.', ar: 'صحيح — تصريف يومي صغير دون تسرب هواء مع إعادة تمدد رئة يدعم إزالة آمنة.' },
    ],
  },
  'q-L08-019-10': {
    vignette: {
      en: 'Surgical emphysema is increasing around a chest drain and swinging has stopped.',
      ar: 'انتفاخ جراحي يزداد حول أنبوب صدر وتأرجح توقف.',
    },
    optionRationales: [
      { en: 'Correct — check for kink or blockage and escalate urgently, because trapped air can cause tension.', ar: 'صحيح — تحقق من انثناء أو انسداد وصعّد عاجلاً، لأن هواء محبوساً قد يسبب توتراً.' },
      { en: 'Reassurance misses a blocked drain with air dissecting into tissues.', ar: 'طمأنة تفوّت أنبوباً مسدوداً مع هواء يشرح لأنسجة.' },
      { en: 'Clamping a blocked, leaking system worsens air trapping.', ar: 'إغلاق نظام مسدود متسرب يسوء حبس هواء.' },
      { en: 'Removing the dressing does not clear a kink or blockage.', ar: 'إزالة ضمادة لا تزيل انثناء أو انسداداً.' },
    ],
  },
  'q-L08-019-11': {
    vignette: {
      en: 'After trauma, a chest drain is draining a large volume of blood every hour.',
      ar: 'بعد رضح، أنبوب صدر يصرف حجماً كبيراً دم كل ساعة.',
    },
    optionRationales: [
      { en: 'Documenting only delays treatment of likely ongoing haemorrhage.', ar: 'توثيق فقط يؤخر علاج نزيف مستمر مرجح.' },
      { en: 'Correct — heavy ongoing blood drainage needs immediate escalation as possible haemorrhage for surgical review.', ar: 'صحيح — تصريف دم غزير مستمر يحتاج تصعيداً فورياً كنزيف محتمل لمراجعة جراحية.' },
      { en: 'Lowering the bottle does not stop bleeding inside the chest.', ar: 'خفض زجاجة لا يوقف نزيفاً داخل صدر.' },
      { en: 'Clamping hides blood loss and risks clot retention and tension.', ar: 'إغلاق يخفي فقد دم ويهدد باحتباس جلطة وتوتر.' },
    ],
  },
  'q-L08-019-12': {
    vignette: {
      en: 'A patient with a chest drain walks to the bathroom with nursing support.',
      ar: 'مريض بأنبوب صدر يمشي للحمام بدعم تمريضي.',
    },
    optionRationales: [
      { en: 'Raising it above the patient allows backflow toward the pleura.', ar: 'رفعها فوق مريض يسمح بعودة نحو جنب.' },
      { en: 'Clamping during walking risks tension if air still leaks.', ar: 'إغلاق أثناء مشي يهدد بتوتر إن هواء ما زال يتسرب.' },
      { en: 'Correct — keeping the bottle below chest level and upright maintains gravity drainage and the seal.', ar: 'صحيح — إبقاء زجاجة تحت مستوى صدر ومنتصبة يحافظ على تصريف جاذبية وختم.' },
      { en: 'Laying it flat spills the water seal and breaks the closed system.', ar: 'وضعها مسطحة يسكب ختم ماء ويكسر نظاماً مغلقاً.' },
    ],
  },
};
