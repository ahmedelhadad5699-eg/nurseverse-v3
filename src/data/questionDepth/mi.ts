/**
 * Phase 22 question depth — quiz-NV-L08-002 (ACS: STEMI Care).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts belong to the local ACS protocol and the prescriber. Draft
 * study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const MI_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  'q-L08-002-01': {
    vignette: {
      en: 'A man arrives clutching his chest, pale and sweating, with pain radiating to his left arm.',
      ar: 'رجل يصل ممسكاً صدره شاحباً ومتعرقاً بألم ينتشر لذراعه اليسرى.',
    },
    optionRationales: [
      { en: 'An hour of delay lets more heart muscle die before reperfusion is even decided.', ar: 'ساعة تأخير تترك عضلة قلب أكثر تموت قبل حتى قرار إعادة التروية.' },
      { en: 'Six hours is far beyond any chest-pain pathway; this presentation is assessed immediately.', ar: 'ست ساعات أبعد بكثير من أي مسار ألم صدر؛ هذا العرض يقيم فوراً.' },
      { en: 'Correct — the ECG is recorded within this target of arrival so STEMI is identified and reperfusion activated without delay.', ar: 'صحيح — يسجل تخطيط القلب خلال هذا الهدف من الوصول فيعرف احتشاء ST ويفعل إعادة التروية دون تأخير.' },
      { en: 'Waiting until tomorrow risks death, arrhythmia and a completed infarct that early treatment could have limited.', ar: 'الانتظار للغد يهدد بالموت واضطراب الإيقاع واحتشاء مكتمل كان العلاج المبكر سيحده.' },
    ],
  },
  'q-L08-002-02': {
    vignette: {
      en: 'The ECG shows STEMI, the catheter lab is being activated, and there is no allergy or active bleeding.',
      ar: 'التخطيط يظهر احتشاء ST، ومختبر القسطرة يفعّل، ولا حساسية أو نزيف نشط.',
    },
    optionRationales: [
      { en: 'Paracetamol may ease pain but does nothing to stop the coronary clot growing.', ar: 'الباراسيتامول قد يخفف الألم لكنه لا يفعل شيئاً لوقف نمو جلطة الشريان التاجي.' },
      { en: 'Metformin treats blood glucose in diabetes; it has no antiplatelet role in acute STEMI.', ar: 'الميتفورمين يعالج جلوكوز الدم في السكري؛ لا دور مضاد للصفائح له في احتشاء ST الحاد.' },
      { en: 'Furosemide alone treats fluid overload, not platelet clot, and can drop pressure in a patient who is not overloaded.', ar: 'الفوروسيميد وحده يعالج حمل السوائل لا جلطة الصفائح، وقد يخفض الضغط في غير المحمل بالسوائل.' },
      { en: 'Correct — chewed aspirin is absorbed quickly, blocks platelet aggregation and limits clot growth while reperfusion is arranged.', ar: 'صحيح — الأسبرين الممضوغ يمتص بسرعة ويمنع تجمع الصفائح ويحد نمو الجلطة أثناء ترتيب إعادة التروية.' },
    ],
  },
  'q-L08-002-03': {
    vignette: {
      en: 'A patient with STEMI is in a centre with a catheter lab ready and the team plans reperfusion.',
      ar: 'مريض احتشاء ST في مركز مختبر قسطرته جاهز والفريق يخطط إعادة التروية.',
    },
    optionRationales: [
      { en: 'Correct — primary PCI mechanically opens the occluded artery and restores flow most reliably when it can be done promptly.', ar: 'صحيح — القسطرة الأولية تفتح الشريان المسدود ميكانيكياً وتعيد التدفق بأوثق شكل حين تتم بسرعة.' },
      { en: 'Antibiotics treat bacterial infection; a STEMI is a blocked artery, not an infection.', ar: 'المضادات تعالج عدوى بكتيرية؛ احتشاء ST شريان مسدود لا عدوى.' },
      { en: 'Bed rest alone lets ischaemia continue; rest supports care but never reopens the artery.', ar: 'راحة السرير وحدها تترك نقص التروية يستمر؛ الراحة تدعم الرعاية ولا تفتح الشريان أبداً.' },
      { en: 'Diuretics help only if there is fluid overload; they do not reperfuse heart muscle.', ar: 'المدرات تساعد فقط إن وجد حمل سوائل؛ لا تعيد تروية عضلة القلب.' },
    ],
  },
  'q-L08-002-04': {
    vignette: {
      en: 'A patient with suspected MI is comfortable, breathing easily, and the saturation probe is reading well.',
      ar: 'مريض يشتبه باحتشائه مرتاح ويتنفس بسهولة ومسبار التشبع يقرأ جيداً.',
    },
    optionRationales: [
      { en: 'Routine oxygen for everyone can cause coronary vasoconstriction and harm when saturation is already normal.', ar: 'أكسجين روتيني للجميع قد يسبب انقباضاً تاجياً وضرراً حين التشبع طبيعي أصلاً.' },
      { en: 'Correct — oxygen is given when saturation is low, titrated to target, rather than automatically to every chest-pain patient.', ar: 'صحيح — يعطى الأكسجين حين التشبع منخفض مضبوطاً لهدف، لا تلقائياً لكل مريض ألم صدر.' },
      { en: 'Mild pain does not by itself mean hypoxaemia; the saturation and breathing assessment decide.', ar: 'ألم خفيف وحده لا يعني نقص أكسجة؛ التشبع وتقييم التنفس يقرران.' },
      { en: 'A normal heart rate says nothing about oxygen need; saturation is the deciding measure.', ar: 'نبض طبيعي لا يقول شيئاً عن حاجة الأكسجين؛ التشبع هو المقياس الحاسم.' },
    ],
  },
  'q-L08-002-05': {
    vignette: {
      en: 'PCI will be delayed and the team screens a STEMI patient for fibrinolysis contraindications.',
      ar: 'القسطرة ستتأخر والفريق يفحص مريض احتشاء ST عن موانع إذابة الجلطة.',
    },
    optionRationales: [
      { en: 'Chest pain is the presenting symptom of the STEMI being treated, not a reason to withhold fibrinolysis.', ar: 'ألم الصدر عرض احتشاء ST المعالج لا سبب لحجب إذابة الجلطة.' },
      { en: 'Sweating is a common autonomic feature of MI and is not a contraindication.', ar: 'التعرق ملمح ذاتي شائع للاحتشاء وليس مانعاً.' },
      { en: 'Correct — active internal bleeding is an absolute contraindication because a clot-dissolving drug can make it catastrophic.', ar: 'صحيح — نزيف داخلي نشط مانع مطلق لأن دواء مذيباً للجلطة قد يجعله كارثياً.' },
      { en: 'Nausea commonly accompanies MI, especially inferior MI, and does not bar fibrinolysis by itself.', ar: 'الغثيان يرافق الاحتشاء عادة خاصة السفلي، ولا يمنع إذابة الجلطة وحده.' },
    ],
  },
  'q-L08-002-06': {
    vignette: {
      en: 'First medical contact is made and the clock starts for transfer to the catheter lab.',
      ar: 'يحدث أول اتصال طبي وتبدأ الساعة للنقل لمختبر القسطرة.',
    },
    optionRationales: [
      { en: 'Half a day of occlusion completes much of the infarct that prompt PCI exists to prevent.', ar: 'نصف يوم انسداد يكمل كثيراً من الاحتشاء الذي وجدت القسطرة السريعة لمنعه.' },
      { en: 'A full day is a late presentation, not a reperfusion target for a patient seen early.', ar: 'يوم كامل عرض متأخر لا هدف إعادة تروية لمريض شوهد مبكراً.' },
      { en: 'Three days abandons salvageable myocardium; time is muscle from the first contact.', ar: 'ثلاثة أيام تتخلى عن عضلة قابلة للإنقاذ؛ الوقت عضلة من أول اتصال.' },
      { en: 'Correct — this is the first-contact-to-balloon target, because shorter ischaemic time preserves more myocardium.', ar: 'صحيح — هذا هدف أول اتصال للبالون، لأن وقت نقص تروية أقصر يحفظ عضلة أكثر.' },
    ],
  },
  'q-L08-002-07': {
    vignette: {
      en: 'An inferior STEMI patient is hypotensive with clear lungs and distended neck veins.',
      ar: 'مريض احتشاء ST سفلي منخفض الضغط برئتين صافيتين وأوردة رقبة منتفخة.',
    },
    optionRationales: [
      { en: 'Correct — the infarcted right ventricle depends on preload, so nitrates can cause profound hypotension by reducing venous return.', ar: 'صحيح — البطين الأيمن المحتشي يعتمد على الحمل القبلي، فالنترات قد تسبب انخفاض ضغط شديداً بتقليل العود الوريدي.' },
      { en: 'Severe ischaemic pain is often a reason nitrates are considered, provided pressure and right-ventricular status allow.', ar: 'ألم إقفاري شديد غالباً سبب لدراسة النترات بشرط سماح الضغط وحالة البطين الأيمن.' },
      { en: 'Hypertension with ischaemic pain or pulmonary congestion is a setting where nitrates may help, not a blanket ban.', ar: 'ارتفاع ضغط مع ألم إقفاري أو احتقان رئوي وضع قد تساعد فيه النترات لا حظر شامل.' },
      { en: 'Anxiety alone does not contraindicate nitrates; the haemodynamic picture decides.', ar: 'قلق وحده لا يمنع النترات؛ الصورة الدموية تقرر.' },
    ],
  },
  'q-L08-002-08': {
    vignette: {
      en: 'PCI through the wrist is finished and the patient returns to the ward with a compression band in place.',
      ar: 'انتهت قسطرة عبر الرسغ وعاد المريض للعنبر برباط ضغط في مكانه.',
    },
    optionRationales: [
      { en: 'Bowel sounds give no information about the arterial access site or hand perfusion.', ar: 'أصوات الأمعاء لا تعطي معلومة عن موضع الوصول الشرياني أو تروية اليد.' },
      { en: 'Correct — bleeding, haematoma, pulse and hand circulation are the access-site complications to catch early after radial PCI.', ar: 'صحيح — النزيف والورم الدموي والنبض ودورة اليد مضاعفات موضع الوصول الواجب التقاطها مبكراً بعد قسطرة الرسغ.' },
      { en: 'Gait matters for mobilisation planning, not for detecting access-site bleeding or ischaemia.', ar: 'المشي مهم لتخطيط الحركة لا لكشف نزيف موضع الوصول أو نقص ترويته.' },
      { en: 'Skin turgor reflects hydration, not whether the wrist artery is bleeding or the hand is perfused.', ar: 'مرونة الجلد تعكس الترطيب لا هل شريان الرسغ ينزف أو اليد مروية.' },
    ],
  },
  'q-L08-002-09': {
    vignette: {
      en: 'Shortly after MI a monitored patient collapses and the monitor shows a chaotic rhythm with no pulse.',
      ar: 'بعد الاحتشاء بقليل ينهار مريض مراقب والشاشة تظهر إيقاعاً فوضوياً بلا نبض.',
    },
    optionRationales: [
      { en: 'Sinus rhythm is the normal organised rhythm the team wants to see after MI.', ar: 'إيقاع جيبي هو الإيقاع المنظم الطبيعي الذي يريد الفريق رؤيته بعد الاحتشاء.' },
      { en: 'Sinus tachycardia needs a cause sought, but it still produces a pulse and is not the arrest rhythm here.', ar: 'تسارع جيبي يحتاج بحث سبب، لكنه ما زال ينتج نبضاً وليس إيقاع التوقف هنا.' },
      { en: 'Correct — ventricular fibrillation produces no cardiac output and needs immediate defibrillation and resuscitation.', ar: 'صحيح — رجفان بطيني لا ينتج ناتجاً قلبياً ويحتاج إزالة رجفان وإنعاشاً فوريين.' },
      { en: 'First-degree block is a conduction delay that usually needs monitoring, not immediate defibrillation.', ar: 'حصار درجة أولى تأخر توصيل يحتاج مراقبة عادة لا إزالة رجفان فورية.' },
    ],
  },
  'q-L08-002-10': {
    vignette: {
      en: 'Inferior STEMI, low blood pressure and clear lungs make the team suspect right-ventricular involvement.',
      ar: 'احتشاء ST سفلي وضغط منخفض ورئتان صافيتان تجعل الفريق يشتبه بإصابة البطين الأيمن.',
    },
    optionRationales: [
      { en: 'Nitrate reduces preload further and can collapse the pressure of a preload-dependent right ventricle.', ar: 'النترات تقلل الحمل القبلي أكثر وقد تنهار بضغط بطين أيمن معتمد عليه.' },
      { en: 'A diuretic removes volume this circulation needs and worsens hypotension when lungs are clear.', ar: 'مدر يزيل حجماً تحتاجه هذه الدورة ويسوء انخفاض الضغط حين الرئتان صافيتان.' },
      { en: 'A large opioid dose can drop pressure and depress breathing without treating the preload problem.', ar: 'جرعة أفيونية كبيرة قد تخفض الضغط وتثبط التنفس دون علاج مشكلة الحمل القبلي.' },
      { en: 'Correct — cautious fluid supports right-ventricular preload while a right-sided ECG confirms involvement, with close reassessment.', ar: 'صحيح — سائل حذر يدعم حمل البطين الأيمن القبلي بينما تخطيط أيمن يؤكد الإصابة، مع إعادة تقييم قريبة.' },
    ],
  },
  'q-L08-002-11': {
    vignette: {
      en: 'A STEMI patient is far from a PCI centre and transfer cannot achieve timely balloon inflation.',
      ar: 'مريض احتشاء ST بعيد عن مركز قسطرة والنقل لا يحقق نفخ بالون في وقته.',
    },
    optionRationales: [
      { en: 'Correct — when PCI is too delayed, prompt fibrinolysis within this target restores flow if no contraindication exists.', ar: 'صحيح — حين تتأخر القسطرة كثيراً، إذابة جلطة سريعة خلال هذا الهدف تعيد التدفق إن لم يوجد مانع.' },
      { en: 'Waiting untreated while muscle dies wastes the reperfusion window fibrinolysis exists to use.', ar: 'الانتظار بلا علاج بينما العضلة تموت يهدر نافذة إعادة التروية التي وجدت الإذابة لاستخدامها.' },
      { en: 'Analgesia eases pain but leaves the artery blocked and the infarct extending.', ar: 'المسكن يخفف الألم لكنه يترك الشريان مسدوداً والاحتشاء يمتد.' },
      { en: 'Discharging an acute STEMI risks death and completed infarction; it is never the plan.', ar: 'خروج احتشاء ST حاد يهدد بالموت واحتشاء مكتمل؛ ليس الخطة أبداً.' },
    ],
  },
  'q-L08-002-12': {
    vignette: {
      en: 'After MI a patient becomes hypotensive and cool, with crackles, breathlessness and falling urine output.',
      ar: 'بعد احتشاء يصبح مريض منخفض الضغط وبارداً بخرخرة وضيق نفس وبول متناقص.',
    },
    optionRationales: [
      { en: 'Anxiety does not explain hypotension with pulmonary congestion and oliguria together.', ar: 'القلق لا يفسر انخفاض ضغط مع احتقان رئوي وقلة بول معاً.' },
      { en: 'Correct — pump failure causing hypoperfusion plus pulmonary congestion is cardiogenic shock, an emergency needing urgent escalation.', ar: 'صحيح — فشل مضخة يسبب نقص تروية مع احتقان رئوي هو صدمة قلبية، طارئ يحتاج تصعيداً عاجلاً.' },
      { en: 'Pneumonia alone does not account for this combined low-output and congestion picture after MI.', ar: 'التهاب رئة وحده لا يفسر صورة الناتج المنخفض والاحتقان المشتركة هذه بعد احتشاء.' },
      { en: 'Cool skin, crackles and oliguria are deterioration, the opposite of normal recovery.', ar: 'جلد بارد وخرخرة وقلة بول تدهور، عكس التعافي الطبيعي.' },
    ],
  },
};
