/**
 * Phase 22 question depth — quiz-NV-L08-013 (Asthma Exacerbation Care).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts belong to the local asthma protocol and the prescriber. Draft
 * study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const ASTHMA_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  'q-L08-013-01': {
    vignette: {
      en: 'A patient with asthma becomes wheezy and tight-chested after exposure to cold air and reaches for an inhaler.',
      ar: 'مريض ربو يصبح صافرا وضيق الصدر بعد تعرض لهواء بارد ويمد يده لبخاخ.',
    },
    optionRationales: [
      { en: 'Beclometasone is an inhaled steroid controller; it prevents attacks over time and does not relieve one now.', ar: 'البيكلوميتازون ستيرويد مستنشق متحكم؛ يمنع النوبات مع الوقت ولا يخفف واحدة الآن.' },
      { en: 'Correct — salbutamol is the quick-relief bronchodilator that rapidly relaxes bronchial smooth muscle during symptoms.', ar: 'صحيح — السالبوتامول موسع الشعب سريع الإغاثة الذي يرخي عضلة الشعب الملساء بسرعة أثناء الأعراض.' },
      { en: 'Montelukast is a preventive tablet taken regularly, not a rescue treatment for acute wheeze.', ar: 'المونتيلوكاست قرص وقائي يؤخذ بانتظام لا علاج إنقاذ لصفير حاد.' },
      { en: 'Prednisolone treats airway inflammation over hours in an exacerbation; it is not the immediate reliever inhaler.', ar: 'البريدنيزولون يعالج التهاب مجرى الهواء عبر ساعات في نوبة؛ ليس بخاخ الإغاثة الفوري.' },
    ],
  },
  'q-L08-013-02': {
    vignette: {
      en: 'At review a patient asks why a daily inhaler is needed when the reliever already helps symptoms.',
      ar: 'في المراجعة يسأل مريض لماذا يلزم بخاخ يومي بينما المسعف يساعد الأعراض أصلاً.',
    },
    optionRationales: [
      { en: 'Salbutamol relieves bronchospasm briefly but does not control the underlying airway inflammation.', ar: 'السالبوتامول يخفف تشنج الشعب لفترة قصيرة لكنه لا يتحكم في التهاب مجرى الهواء الكامن.' },
      { en: 'Ipratropium is an added bronchodilator in acute severe attacks, not long-term inflammation control.', ar: 'الإبراتروبيوم موسع شعب مضاف في نوبات شديدة حادة لا تحكم طويل الأمد في الالتهاب.' },
      { en: 'Correct — inhaled corticosteroid suppresses airway inflammation over time, reducing attacks, reliever need and exacerbation risk.', ar: 'صحيح — ستيرويد مستنشق يكبح التهاب مجرى الهواء مع الوقت فيقلل النوبات وحاجة المسعف وخطر التفاقم.' },
      { en: 'Adrenaline is an emergency drug for life-threatening attacks or anaphylaxis, never daily asthma control.', ar: 'الأدرينالين دواء طوارئ لنوبات مهددة للحياة أو حساسية مفرطة لا تحكم ربو يومي أبداً.' },
    ],
  },
  'q-L08-013-03': {
    vignette: {
      en: 'A patient starting a steroid inhaler is taught technique and what to do immediately afterwards.',
      ar: 'مريض يبدأ بخاخ ستيرويد يُعلّم التقنية وما يفعل فوراً بعده.',
    },
    optionRationales: [
      { en: 'Eating straight away does not remove steroid deposited in the mouth and throat.', ar: 'الأكل فوراً لا يزيل ستيرويداً مترسباً في الفم والحلق.' },
      { en: 'Lying down has no effect on local steroid side effects in the mouth.', ar: 'الاستلقاء لا أثر له على آثار ستيرويد موضعية في الفم.' },
      { en: 'Exercise does not clear inhaler residue and may provoke symptoms if asthma is unstable.', ar: 'التمرين لا يزيل بقايا البخاخ وقد يثير أعراضاً إن الربو غير مستقر.' },
      { en: 'Correct — rinsing the mouth removes deposited steroid and prevents oral candidiasis and hoarseness.', ar: 'صحيح — شطف الفم يزيل ستيرويداً مترسباً ويمنع فطريات الفم وبحة الصوت.' },
    ],
  },
  'q-L08-013-04': {
    vignette: {
      en: 'In a severe attack the wheeze that was loud an hour ago can no longer be heard, and the patient is struggling.',
      ar: 'في نوبة شديدة الصفير الذي كان عالياً قبل ساعة لم يعد يسمع والمريض يعاني.',
    },
    optionRationales: [
      { en: 'Correct — a silent chest means airflow is too low to generate wheeze: life-threatening obstruction needing urgent escalation.', ar: 'صحيح — صدر صامت يعني تدفق هواء أقل من أن يولد صفيراً: انسداد مهدد للحياة يحتاج تصعيداً عاجلاً.' },
      { en: 'Mild asthma still moves air freely and speaks in sentences; silence here is deterioration, not mildness.', ar: 'ربو خفيف ما زال يحرك الهواء بحرية ويتكلم بجمل؛ الصمت هنا تدهور لا خفة.' },
      { en: 'Recovery shows easier breathing, better speech and improving peak flow, not a struggling silent chest.', ar: 'التعافي يظهر تنفساً أسهل وكلاماً أفضل وذروة تدفق متحسنة لا صدراً صامتاً معانياً.' },
      { en: 'A silent chest in acute asthma is never normal and must never reassure the nurse.', ar: 'صدر صامت في ربو حاد ليس طبيعياً أبداً ويجب ألا يطمئن الممرضة أبداً.' },
    ],
  },
  'q-L08-013-05': {
    vignette: {
      en: 'A patient with asthma is prescribed a new heart medicine and the nurse checks it against the asthma history.',
      ar: 'مريض ربو يوصف دواء قلب جديد والممرضة تتحقق منه مقابل تاريخ الربو.',
    },
    optionRationales: [
      { en: 'Paracetamol is generally the safer simple analgesic choice in asthma for most patients.', ar: 'الباراسيتامول عموماً خيار مسكن بسيط أكثر أماناً في الربو لمعظم المرضى.' },
      { en: 'Correct — propranolol is a non-selective beta blocker that can provoke bronchospasm by blocking airway beta receptors.', ar: 'صحيح — البروبرانولول حاصر بيتا غير انتقائي قد يثير تشنج شعب بحصر مستقبلات بيتا مجرى الهواء.' },
      { en: 'Vitamin C has no recognised bronchospasm-triggering effect in asthma.', ar: 'فيتامين ج لا أثر معروفاً له بإثارة تشنج شعب في الربو.' },
      { en: 'Omeprazole treats acid reflux and is not a recognised asthma trigger.', ar: 'الأوميبرازول يعالج ارتجاع الحمض وليس محرض ربو معروفاً.' },
    ],
  },
  'q-L08-013-06': {
    vignette: {
      en: 'Oxygen is started in an acute asthma attack and the nurse titrates it against the saturation target.',
      ar: 'يبدأ الأكسجين في نوبة ربو حادة والممرضة تضبطه مقابل هدف التشبع.',
    },
    optionRationales: [
      { en: 'This range leaves dangerous hypoxaemia untreated in acute asthma.', ar: 'هذا النطاق يترك نقص أكسجة خطيراً بلا علاج في ربو حاد.' },
      { en: 'This lower range is used in some chronic hypercapnia settings, not as the acute asthma target here.', ar: 'هذا النطاق الأدنى يستخدم في بعض أوضاع فرط ثاني أكسيد مزمن لا هدف ربو حاد هنا.' },
      { en: 'Correct — this target corrects hypoxaemia while avoiding over-oxygenation during an acute asthma attack.', ar: 'صحيح — هذا الهدف يصحح نقص الأكسجة مع تجنب فرط أكسجة أثناء نوبة ربو حادة.' },
      { en: 'Chasing a perfect reading with excess oxygen is unnecessary and can worsen carbon dioxide retention.', ar: 'مطاردة قراءة كاملة بأكسجين زائد غير لازمة وقد تسوء احتباس ثاني أكسيد الكربون.' },
    ],
  },
  'q-L08-013-07': {
    vignette: {
      en: 'Peak flow is measured during an attack and compared with the patient best known value.',
      ar: 'تقاس ذروة التدفق أثناء نوبة وتقارن بأفضل قيمة معروفة للمريض.',
    },
    optionRationales: [
      { en: 'This level is near the patient best and does not indicate a life-threatening attack.', ar: 'هذا المستوى قرب أفضل المريض ولا يشير لنوبة مهددة للحياة.' },
      { en: 'Speaking full sentences shows air movement is still adequate, the opposite of life-threatening.', ar: 'تكلم جمل كاملة يظهر حركة هواء كافية بعد، عكس مهدد للحياة.' },
      { en: 'This pulse is unremarkable and by itself says nothing about critical obstruction.', ar: 'هذا النبض عادي وحده لا يقول شيئاً عن انسداد حرج.' },
      { en: 'Correct — peak flow below this fraction of best means critical obstruction and a life-threatening attack.', ar: 'صحيح — ذروة تدفق تحت هذا الكسر من الأفضل تعني انسداداً حرجاً ونوبة مهددة للحياة.' },
    ],
  },
  'q-L08-013-08': {
    vignette: {
      en: 'At a medication review a patient reports needing the reliever inhaler several times every day.',
      ar: 'في مراجعة أدوية يبلغ مريض حاجته بخاخ المسعف مرات عدة كل يوم.',
    },
    optionRationales: [
      { en: 'Correct — frequent reliever use signals poor control and higher exacerbation risk, so controller therapy and technique need review.', ar: 'صحيح — استخدام مسعف متكرر يشير لتحكم ضعيف وخطر تفاقم أعلى، فتحتاج علاج التحكم والتقنية مراجعة.' },
      { en: 'Daily repeated reliever need is not normal controlled asthma and must not be dismissed.', ar: 'حاجة مسعف متكررة يومياً ليست ربواً متحكماً طبيعياً ويجب ألا تُرفض.' },
      { en: 'Changing doses alone without assessing control, adherence, triggers and technique misses the real problem.', ar: 'تغيير جرعات وحده دون تقييم تحكم والتزام ومحرضات وتقنية يفوّت المشكلة الحقيقية.' },
      { en: 'Stopping the reliever removes rescue treatment and leaves the patient unsafe during symptoms.', ar: 'إيقاف المسعف يزيل علاج الإنقاذ ويترك المريض غير آمن أثناء الأعراض.' },
    ],
  },
  'q-L08-013-09': {
    vignette: {
      en: 'A patient struggles to coordinate pressing the inhaler with breathing in, so a spacer is supplied.',
      ar: 'مريض يعاني تنسيق ضغط البخاخ مع الشهيق، فيزود بفاصل.',
    },
    optionRationales: [
      { en: 'A spacer does not increase the prescribed dose; it helps the same dose reach the lungs.', ar: 'الفاصل لا يزيد الجرعة الموصوفة؛ يساعد نفس الجرعة تصل الرئتين.' },
      { en: 'Correct — a spacer improves lung delivery, reduces mouth and throat deposition, and removes the coordination problem.', ar: 'صحيح — فاصل يحسن توصيل الرئة ويقلل ترسب الفم والحلق ويزيل مشكلة التنسيق.' },
      { en: 'No spacer prevents asthma entirely; controller therapy and trigger management still matter.', ar: 'لا فاصل يمنع الربو كلياً؛ علاج التحكم وإدارة المحرضات ما زالا مهمين.' },
      { en: 'A spacer is a delivery aid for inhalers, including steroid inhalers, not a replacement for them.', ar: 'الفاصل وسيلة توصيل لبخاخات منها الستيرويد لا بديل عنها.' },
    ],
  },
  'q-L08-013-10': {
    vignette: {
      en: 'A severe asthma patient is exhausted and drowsy, and the blood gas carbon dioxide is no longer low.',
      ar: 'مريض ربو شديد منهك ونعسان وثاني أكسيد غازات دمه لم يعد منخفضاً.',
    },
    optionRationales: [
      { en: 'Reassurance would miss respiratory muscle fatigue, the stage before respiratory arrest.', ar: 'الطمأنينة تفوّت إجهاد عضلات التنفس مرحلة ما قبل توقف التنفس.' },
      { en: 'Sedation depresses respiratory drive in a patient already failing to ventilate.', ar: 'التخدير يثبط دافع التنفس في مريض يفشل أصلاً في التهوية.' },
      { en: 'Correct — a normal carbon dioxide in severe asthma means tiring muscles can no longer compensate: treat as life-threatening and call critical care.', ar: 'صحيح — ثاني أكسيد طبيعي في ربو شديد يعني عضلات متعبة لم تعد تعوض: عامل كمهدد للحياة واستدع العناية الحرجة.' },
      { en: 'Discharge in exhaustion with drowsiness risks respiratory arrest outside monitored care.', ar: 'خروج في إنهاك مع نعاس يهدد بتوقف تنفس خارج رعاية مراقبة.' },
    ],
  },
  'q-L08-013-11': {
    vignette: {
      en: 'After treatment the nurse reassesses speech, work of breathing and peak flow before deciding next steps.',
      ar: 'بعد العلاج تعيد الممرضة تقييم الكلام وجهد التنفس وذروة التدفق قبل قرار الخطوات التالية.',
    },
    optionRationales: [
      { en: 'A louder wheeze alone can simply mean more air moving; without objective improvement it proves little.', ar: 'صفير أعلى وحده قد يعني ببساطة هواء أكثر يتحرك؛ بلا تحسن موضوعي يثبت القليل.' },
      { en: 'Drowsiness signals exhaustion and carbon dioxide retention, a danger sign not improvement.', ar: 'النعاس يشير لإنهاك واحتباس ثاني أكسيد، علامة خطر لا تحسن.' },
      { en: 'A rising pulse may reflect distress or bronchodilator effect and does not show obstruction easing.', ar: 'نبض صاعد قد يعكس ضائقة أو أثر موسع شعب ولا يظهر انسداداً يخف.' },
      { en: 'Correct — improving peak flow together with easier speech objectively shows obstruction is reducing.', ar: 'صحيح — ذروة تدفق متحسنة مع كلام أسهل تظهر موضوعياً انسداداً يقل.' },
    ],
  },
  'q-L08-013-12': {
    vignette: {
      en: 'A new antihypertensive is prescribed for a patient whose record clearly documents asthma.',
      ar: 'يوصف خافض ضغط جديد لمريض سجله يوثق الربو بوضوح.',
    },
    optionRationales: [
      { en: 'Correct — a non-selective beta blocker can precipitate severe bronchospasm in asthma and must be questioned with the prescriber.', ar: 'صحيح — حاصر بيتا غير انتقائي قد يسبب تشنج شعب شديداً في الربو ويجب سؤال الواصف عنه.' },
      { en: 'Calcium channel blockers do not block airway beta receptors and are not the asthma concern here.', ar: 'حاصرات قنوات الكالسيوم لا تحصر مستقبلات بيتا مجرى الهواء وليست قلق الربو هنا.' },
      { en: 'Thiazides lower pressure through the kidney and are not recognised bronchospasm triggers.', ar: 'الثيازيدات تخفض الضغط عبر الكلى وليست محرضات تشنج شعب معروفة.' },
      { en: 'An ARB acts on the renin system without blocking airway beta receptors.', ar: 'حاصر مستقبل أنجيوتنسين يعمل على نظام الرينين دون حصر مستقبلات بيتا مجرى الهواء.' },
    ],
  },
};
