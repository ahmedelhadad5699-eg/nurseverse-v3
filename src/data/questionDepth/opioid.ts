/**
 * Phase 20 sample depth — quiz-NV-L14-025 (Opioid Overdose).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No doses are stated —
 * amounts, routes and repeat intervals belong to the local protocol and
 * the prescriber. Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const OPIOID_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  'q-L14-025-01': {
    vignette: {
      en: 'Night shift: a post-operative patient on opioid analgesia is hard to rouse, breathing slowly and shallowly.',
      ar: 'وردية ليلية: مريض بعد عملية على مسكن أفيوني يصعب إيقاظه ويتنفس ببطء وسطحية.',
    },
    optionRationales: [
      { en: 'Fever, rash and joint pain point to infection or an inflammatory process, not opioid effect.', ar: 'الحمى والطفح وألم المفاصل تشير لعدوى أو عملية التهابية، لا لتأثير الأفيون.' },
      { en: 'Correct — pinpoint pupils, slow/shallow breathing and reduced consciousness together are the classic opioid-toxicity picture; support the airway and breathing first.', ar: 'صحيح — حدقات دبوسية وتنفس بطيء/سطحي وانخفاض وعي معاً هي صورة سمية الأفيون الكلاسيكية؛ ادعم مجرى الهواء والتنفس أولاً.' },
      { en: 'Dilated pupils, agitation and sweating fit withdrawal or a stimulant/sympathomimetic picture — the opposite direction.', ar: 'حدقات متسعة وهياج وتعرق تناسب الانسحاب أو صورة منبهات — الاتجاه المعاكس.' },
      { en: 'Hypertension with bradycardia suggests raised intracranial pressure (Cushing response), not opioid toxicity.', ar: 'ارتفاع الضغط مع بطء القلب يشير لارتفاع الضغط داخل الجمجمة، لا لسمية الأفيون.' },
    ],
  },
  'q-L14-025-02': {
    vignette: {
      en: 'You find a patient apnoeic after an opioid dose; a colleague runs for the emergency trolley.',
      ar: 'تجد مريضاً متوقف التنفس بعد جرعة أفيونية؛ وزميل يجري لإحضار عربة الطوارئ.',
    },
    optionRationales: [
      { en: 'Naloxone matters, but it takes time to prepare and act — the brain needs oxygen now, so ventilation comes first and naloxone follows per protocol.', ar: 'النالوكسون مهم، لكنه يحتاج وقتاً للتحضير والمفعول — الدماغ يحتاج الأكسجين الآن، فالتهوية أولاً والنالوكسون بعدها حسب البروتوكول.' },
      { en: 'Correct — open the airway and ventilate with a bag-valve mask (with oxygen) restores oxygenation immediately while help and naloxone are coming.', ar: 'صحيح — فتح مجرى الهواء والتهوية بقناع وكيس (مع الأكسجين) يعيد الأكسجة فوراً بينما تأتي المساعدة والنالوكسون.' },
      { en: 'Compressions are for cardiac arrest with no pulse; with a pulse present, the problem is breathing, so ventilate.', ar: 'الضغطات لتوقف القلب بلا نبض؛ ومع وجود نبض فالمشكلة تنفسية، فهوِّ.' },
      { en: 'Flumazenil reverses benzodiazepines, not opioids, and can precipitate seizures — it is not the answer here.', ar: 'الفلومازينيل يعاكس البنزوديازيبينات لا الأفيونات، وقد يسبب نوبات — ليس الحل هنا.' },
    ],
  },
  'q-L14-025-03': {
    vignette: {
      en: 'A patient who uses opioids daily is breathing slowly after an overdose; the prescriber orders naloxone per protocol.',
      ar: 'مريض يستخدم الأفيونات يومياً يتنفس ببطء بعد جرعة زائدة؛ والواصف يطلب النالوكسون حسب البروتوكول.',
    },
    optionRationales: [
      { en: 'Chasing full wakefulness overshoots: abrupt complete reversal in a dependent patient precipitates severe withdrawal, agitation and self-discharge.', ar: 'السعي لليقظة الكاملة تجاوز: المعاكسة الكاملة المفاجئة في المعتمد تسبب انسحاباً شديداً وهياجاً وخروجاً ذاتياً.' },
      { en: 'Correct — titrate to adequate spontaneous breathing and oxygenation; that is the life-saving endpoint, not full alertness.', ar: 'صحيح — عايِر حتى تنفس تلقائي وأكسجة كافيين؛ هذه هي نقطة النهاية المنقذة للحياة، لا اليقظة الكاملة.' },
      { en: 'Blood pressure is monitored, but it is not the titration target for naloxone.', ar: 'ضغط الدم يُراقب، لكنه ليس هدف معايرة النالوكسون.' },
      { en: 'Pupil size is a sign, not a target — pupils may stay small while breathing recovers safely.', ar: 'حجم الحدقة علامة لا هدف — قد تبقى صغيرة بينما يتعافى التنفس بأمان.' },
    ],
  },
  'q-L14-025-04': {
    vignette: {
      en: 'Twenty minutes after naloxone the patient is drowsy again and the respiratory rate is falling.',
      ar: 'بعد عشرين دقيقة من النالوكسون عاد المريض نعساناً ومعدل تنفسه ينخفض.',
    },
    optionRationales: [
      { en: 'Light stability is a storage issue, not why the clinical effect wears off.', ar: 'الثبات للضوء مسألة تخزين، لا سبب زوال المفعول السريري.' },
      { en: 'Correct — naloxone is cleared faster than most opioids, so as it wears off the opioid effect returns: observe closely and repeat per protocol.', ar: 'صحيح — النالوكسون يُطرح أسرع من معظم الأفيونات، فمع زواله يعود تأثير الأفيون: راقب عن قرب وكرر حسب البروتوكول.' },
      { en: 'Tachyphylaxis (rapid tolerance) is not the mechanism; the drug simply wears off first.', ar: 'التحمل السريع ليس الآلية؛ الدواء ببساطة يزول أولاً.' },
      { en: 'Absorption is not the issue — the issue is duration of action versus the opioid.', ar: 'الامتصاص ليس المشكلة — المشكلة مدة المفعول مقابل الأفيون.' },
    ],
  },
  'q-L14-025-05': {
    vignette: {
      en: 'The patient is now awake, breathing well and asking to leave the department.',
      ar: 'المريض الآن مستيقظ ويتنفس جيداً ويطلب مغادرة القسم.',
    },
    optionRationales: [
      { en: 'Fifteen minutes is far too short — naloxone can wear off well after that and breathing can slow again.', ar: 'خمس عشرة دقيقة قصيرة جداً — قد يزول النالوكسون بعدها بكثير ويبطؤ التنفس مجدداً.' },
      { en: 'Correct — observe for hours after reversal, longer for long-acting opioids, because recurrent respiratory depression is common as naloxone wears off. Exact duration follows local protocol.', ar: 'صحيح — راقب لساعات بعد المعاكسة، وأطول للأفيونات طويلة المفعول، لأن عودة تثبيط التنفس شائعة مع زوال النالوكسون. المدة الدقيقة حسب البروتوكول المحلي.' },
      { en: 'Thirty minutes still misses the window in which naloxone wears off and the opioid reasserts itself.', ar: 'ثلاثون دقيقة ما زالت تفوّت الفترة التي يزول فيها النالوكسون ويعود الأفيون.' },
      { en: 'No observation is unsafe: a patient who looks recovered can deteriorate again without warning.', ar: 'بلا مراقبة غير آمن: مريض يبدو متعافياً قد يتدهور مجدداً دون إنذار.' },
    ],
  },
  'q-L14-025-06': {
    vignette: {
      en: 'Minutes after naloxone, a dependent patient is restless, sweating and vomiting, with a fast pulse.',
      ar: 'بعد دقائق من النالوكسون، مريض معتمد قلق ومتعرق ويتقيأ ونبضه سريع.',
    },
    optionRationales: [
      { en: 'Pinpoint pupils and slow breathing are opioid effect returning, not withdrawal.', ar: 'حدقات دبوسية وتنفس بطيء عودة لتأثير الأفيون، لا انسحاب.' },
      { en: 'Correct — agitation, vomiting, sweating and tachycardia are the noradrenergic surge of acute withdrawal after abrupt reversal.', ar: 'صحيح — الهياج والتقيؤ والتعرق وتسارع القلب هي اندفاع النورأدرينالين في الانسحاب الحاد بعد معاكسة مفاجئة.' },
      { en: 'Deep sleep suggests ongoing sedation, the opposite of withdrawal.', ar: 'النوم العميق يشير لتخدير مستمر، عكس الانسحاب.' },
      { en: 'Bradycardia and hypotension do not fit withdrawal, which is a hyperadrenergic state.', ar: 'بطء القلب وانخفاض الضغط لا يناسبان الانسحاب، وهو حالة فرط أدرينالين.' },
    ],
  },
  'q-L14-025-07': {
    vignette: {
      en: 'A patient arrives drowsy after taking opioid tablets at a party where alcohol was also consumed.',
      ar: 'مريض يصل نعساناً بعد تناول أقراص أفيونية في حفلة شُرب فيها الكحول أيضاً.',
    },
    optionRationales: [
      { en: 'A diuretic does not add respiratory depression.', ar: 'المدر لا يضيف تثبيطاً للتنفس.' },
      { en: 'Correct — alcohol and benzodiazepines are sedatives that add to opioid respiratory depression, making mixed overdose far more lethal; naloxone does not reverse them.', ar: 'صحيح — الكحول والبنزوديازيبينات مهدئات تضيف لتثبيط الأفيون للتنفس، فتجعل الجرعة المختلطة أفتك بكثير؛ والنالوكسون لا يعاكسها.' },
      { en: 'Paracetamol risks liver injury in overdose, but does not depress breathing.', ar: 'الباراسيتامول يهدد الكبد في الجرعة الزائدة، لكنه لا يثبط التنفس.' },
      { en: 'A statin has no sedative or respiratory effect.', ar: 'الستاتين بلا تأثير مهدئ أو تنفسي.' },
    ],
  },
  'q-L14-025-08': {
    vignette: {
      en: 'Before discharge after a reversed overdose, you have five minutes for health education.',
      ar: 'قبل الخروج بعد جرعة زائدة عُوكست، لديك خمس دقائق للتثقيف الصحي.',
    },
    optionRationales: [
      { en: 'Refusing repeat attenders is discriminatory and increases risk; every presentation is a chance to help.', ar: 'رفض المترددين تمييزي ويزيد الخطر؛ كل حضور فرصة للمساعدة.' },
      { en: 'Correct — take-home naloxone with training for the patient and family/friends, plus a treatment referral, saves lives in the next overdose and treats the underlying disorder.', ar: 'صحيح — نالوكسون منزلي مع تدريب للمريض والعائلة/الأصدقاء، مع إحالة للعلاج، ينقذ الحياة في الجرعة التالية ويعالج الاضطراب الأساسي.' },
      { en: 'Discharge without advice wastes the teachable moment and leaves the same risk unchanged.', ar: 'الخروج دون نصيحة يضيع لحظة التعليم ويترك الخطر نفسه دون تغيير.' },
      { en: 'Withholding service information blocks access to help the patient may want.', ar: 'حجب معلومات الخدمات يمنع الوصول لمساعدة قد يريدها المريض.' },
    ],
  },
  'q-L14-025-09': {
    vignette: {
      en: 'On the ward you hear snoring and gurgling from a bed; the respiratory rate is 4 per minute.',
      ar: 'في العنبر تسمع شخيراً وغرغرة من سرير؛ ومعدل التنفس 4 في الدقيقة.',
    },
    optionRationales: [
      { en: 'Oral fluids in a patient who cannot protect their airway risk aspiration — nothing by mouth.', ar: 'سوائل بالفم لمريض لا يحمي مجرى هوائه خطر استنشاق — لا شيء بالفم.' },
      { en: 'Correct — reposition/open the airway, suction secretions if needed, ventilate with oxygen and give naloxone per protocol: obstruction plus hypoventilation is the emergency.', ar: 'صحيح — أعد وضع/افتح مجرى الهواء، اشفط الإفرازات عند الحاجة، هوِّ بالأكسجين وأعطِ النالوكسون حسب البروتوكول: الانسداد مع نقص التهوية هو الطارئ.' },
      { en: 'Waiting while a patient hypoventilates allows hypoxia and brain injury to progress.', ar: 'الانتظار بينما المريض ناقص التهوية يسمح بتقدم نقص الأكسجين وإصابة الدماغ.' },
      { en: 'A stimulant does not reverse opioid respiratory depression and adds cardiac risk.', ar: 'المنبه لا يعاكس تثبيط الأفيون للتنفس ويضيف خطراً قلبياً.' },
    ],
  },
  'q-L14-025-10': {
    vignette: {
      en: 'You are handing over a patient who received naloxone an hour ago to the night team.',
      ar: 'تسلّم مريضاً تلقى النالوكسون قبل ساعة لفريق الليل.',
    },
    optionRationales: [
      { en: '“Given” alone tells the next team nothing about effect, timing or what to watch for.', ar: '«أُعطي» وحدها لا تخبر الفريق التالي شيئاً عن المفعول أو التوقيت أو ما يُراقب.' },
      { en: 'Correct — dose, route, time, response and subsequent observations guide repeat dosing and safe observation time. (Recording a dose given is documentation, not a dose recommendation.)', ar: 'صحيح — الجرعة والطريق والوقت والاستجابة والملاحظات اللاحقة توجه تكرار الجرعة ومدة المراقبة الآمنة. (تسجيل جرعة أُعطيت توثيق، لا توصية بجرعة.)' },
      { en: 'The patient’s view matters for care planning, but it does not replace the clinical record of the drug and response.', ar: 'رأي المريض مهم لخطة الرعاية، لكنه لا يحل محل السجل السريري للدواء والاستجابة.' },
      { en: 'Stock counts are pharmacy administration, not patient documentation.', ar: 'عدّ المخزون إدارة صيدلية، لا توثيق مريض.' },
    ],
  },
  'q-L14-025-11': {
    vignette: {
      en: 'A patient who uses opioids daily wakes in withdrawal after naloxone, shouting and pulling at lines.',
      ar: 'مريض يستخدم الأفيونات يومياً يستيقظ في انسحاب بعد النالوكسون، يصرخ ويشد الأنابيب.',
    },
    optionRationales: [
      { en: 'Immediate restraint and sedation escalate distress and risk; de-escalation and treating withdrawal come first, with safety measures only as needed.', ar: 'التقييد والتخدير الفوري يصعّدان الضيق والخطر؛ التهدئة وعلاج الانسحاب أولاً، وإجراءات السلامة عند الحاجة فقط.' },
      { en: 'Correct — calm explanation of what happened, treating withdrawal symptoms and keeping them for observation is safer than restraint or discharge, because breathing can slow again.', ar: 'صحيح — شرح هادئ لما حدث وعلاج أعراض الانسحاب وإبقاؤه للمراقبة أكثر أماناً من التقييد أو الخروج، لأن التنفس قد يبطؤ مجدداً.' },
      { en: 'Immediate discharge sends a patient in withdrawal away while naloxone may still wear off and breathing slow again.', ar: 'الخروج الفوري يرسل مريضاً في انسحاب بينما قد يزول النالوكسون ويبطؤ التنفس مجدداً.' },
      { en: 'More naloxone deepens withdrawal without helping breathing that is already adequate.', ar: 'نالوكسون إضافي يعمّق الانسحاب دون مساعدة تنفس كافٍ أصلاً.' },
    ],
  },
  'q-L14-025-12': {
    vignette: {
      en: 'Two reversed patients: one took immediate-release tablets, the other wears a long-acting patch.',
      ar: 'مريضان عُوكسا: أحدهما تناول أقراصاً فورية الإطلاق، والآخر يضع لاصقة طويلة المفعول.',
    },
    optionRationales: [
      { en: 'Immediate-release tablets are absorbed and cleared comparatively quickly, so toxicity is shorter.', ar: 'الأقراص فورية الإطلاق تُمتص وتُطرح بسرعة نسبياً، فالسمية أقصر.' },
      { en: 'Correct — long-acting/sustained-release preparations and patches keep absorbing for hours, so observation must be extended and repeat treatment may be needed per protocol; remove a patch if present and protocol directs.', ar: 'صحيح — المستحضرات طويلة/ممتدة الإطلاق واللاصقات تواصل الامتصاص لساعات، فيجب تمديد المراقبة وقد يلزم تكرار العلاج حسب البروتوكول؛ وأزل اللاصقة إن وجدت ووجه البروتوكول.' },
      { en: 'An intranasal spray acts and clears quickly; it is not the prolonged-toxicity form.', ar: 'البخاخ الأنفي يعمل ويزول بسرعة؛ ليس شكل السمية المطولة.' },
      { en: 'A single small dose is the least likely to cause prolonged toxicity.', ar: 'جرعة صغيرة واحدة الأقل احتمالاً لسمية مطولة.' },
    ],
  },
};
