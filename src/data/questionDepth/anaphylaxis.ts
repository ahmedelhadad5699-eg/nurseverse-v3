/**
 * Phase 21 question depth — quiz-NV-L14-016 (Anaphylaxis).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated
 * in the rationales — the dose question itself is existing catalog
 * content; amounts and repeats follow the local anaphylaxis protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const ANAPHYLAXIS_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  'q-L14-016-01': {
    vignette: {
      en: 'Minutes after a new antibiotic infusion starts, a patient develops lip swelling, wheeze and dizziness.',
      ar: 'بعد دقائق من بدء مضاد جديد، أصيب مريض بتورم شفاه وصفير ودوخة.',
    },
    optionRationales: [
      { en: 'A mild rash alone is a skin reaction; anaphylaxis is defined by airway or circulation threat, with or without rash.', ar: 'طفح خفيف وحده تفاعل جلدي؛ والحساسية المفرطة تعرّف بتهديد مجرى الهواء أو الدورة، مع طفح أو دونه.' },
      { en: 'Correct — rapid onset with airway swelling, bronchospasm and hypotension is the systemic, life-threatening reaction that defines anaphylaxis.', ar: 'صحيح — بدء سريع مع تورم مجرى هواء وتشنج قصبي وانخفاض ضغط هو التفاعل الجهازي المهدد للحياة الذي يعرّف الحساسية المفرطة.' },
      { en: 'Serum sickness is delayed by days and is a different immune mechanism, not an immediate airway emergency.', ar: 'داء المصل يتأخر أياماً وآليته المناعية مختلفة، لا طارئ مجرى هواء فوري.' },
      { en: 'A local injection-site reaction stays local; it does not threaten airway or circulation.', ar: 'تفاعل موضع حقن يبقى موضعياً؛ لا يهدد مجرى الهواء أو الدورة.' },
    ],
  },
  'q-L14-016-02': {
    vignette: {
      en: 'The patient is wheezing, hypotensive and deteriorating while colleagues bring the emergency trolley.',
      ar: 'المريض يصفّر ومنخفض الضغط ويتدهور بينما يجلب الزملاء عربة الطوارئ.',
    },
    optionRationales: [
      { en: 'An antihistamine treats skin symptoms only and works too slowly — giving it first delays the drug that saves life.', ar: 'مضاد الهيستامين يعالج أعراض الجلد فقط ويعمل ببطء — إعطاؤه أولاً يؤخر الدواء المنقذ للحياة.' },
      { en: 'Correct — intramuscular adrenaline reverses vasodilation, airway oedema and bronchospasm within minutes; it is the only first-line treatment.', ar: 'صحيح — الأدرينالين العضلي يعاكس توسع الأوعية وتورم مجرى الهواء والتشنج القصبي خلال دقائق؛ وهو العلاج الأول الوحيد.' },
      { en: 'A steroid takes hours to act and has no role as first-line rescue treatment.', ar: 'الستيرويد يحتاج ساعات ليعمل ولا دور له كعلاج إنقاذ أول.' },
      { en: 'A bronchodilator may help wheeze later, but it does not treat airway swelling or shock.', ar: 'موسع قصبي قد يساعد الصفير لاحقاً، لكنه لا يعالج تورم مجرى الهواء أو الصدمة.' },
    ],
  },
  'q-L14-016-03': {
    vignette: {
      en: 'You draw up adrenaline for an adult in anaphylaxis while a colleague confirms the protocol dose aloud.',
      ar: 'تسحب الأدرينالين لبالغ في حساسية مفرطة بينما يؤكد زميل جرعة البروتوكول بصوت عالٍ.',
    },
    optionRationales: [
      { en: 'Far below the standard adult intramuscular amount — underdosing is a common reason anaphylaxis treatment fails.', ar: 'أقل بكثير من كمية البالغ العضلية القياسية — نقص الجرعة سبب شائع لفشل علاج الحساسية المفرطة.' },
      { en: 'Correct — this is the standard adult intramuscular amount per protocol, repeated after reassessment if there is no improvement.', ar: 'صحيح — هذه كمية البالغ العضلية القياسية حسب البروتوكول، وتكرر بعد إعادة التقييم إن لم يحدث تحسن.' },
      { en: 'Many times the intramuscular amount — a dangerous overdose risking arrhythmia and severe hypertension.', ar: 'أضعاف الكمية العضلية — جرعة زائدة خطيرة تهدد باضطراب نظم وارتفاع ضغط شديد.' },
      { en: 'The intravenous route at this scale is for cardiac arrest or expert titrated infusion, not the standard first dose.', ar: 'الطريق الوريدي بهذا الحجم لتوقف القلب أو تسريب معاير بخبرة، لا الجرعة الأولى القياسية.' },
    ],
  },
  'q-L14-016-04': {
    vignette: {
      en: 'The patient is fully clothed on a trolley and adrenaline must go in now.',
      ar: 'المريض بكامل ملابسه على نقالة والأدرينالين يجب أن يعطى الآن.',
    },
    optionRationales: [
      { en: 'The deltoid absorbs more slowly and is a smaller muscle — not the preferred site when minutes matter.', ar: 'العضلة الدالية تمتص أبطأ وأصغر — ليست الموضع المفضل حين تهم الدقائق.' },
      { en: 'Correct — the anterolateral thigh is a large muscle with rapid absorption and is reachable even through clothing.', ar: 'صحيح — الفخذ الأمامي الجانبي عضلة كبيرة سريعة الامتصاص ويمكن الوصول إليه حتى عبر الملابس.' },
      { en: 'Gluteal injection risks slower absorption and nearby structures; it is not recommended here.', ar: 'الحقن الألوي يهدد بامتصاص أبطأ وبنى مجاورة؛ لا ينصح به هنا.' },
      { en: 'The calf is not a recommended intramuscular site for adrenaline in anaphylaxis.', ar: 'الساق ليست موضعاً عضلياً موصى به للأدرينالين في الحساسية المفرطة.' },
    ],
  },
  'q-L14-016-05': {
    vignette: {
      en: 'After adrenaline the rash is itchy and a colleague suggests an adjunct for the skin symptoms.',
      ar: 'بعد الأدرينالين الطفح مثير للحكة وزميل يقترح مساعداً لأعراض الجلد.',
    },
    optionRationales: [
      { en: 'Adrenaline is the first-line treatment itself, never an adjunct.', ar: 'الأدرينالين هو العلاج الأول نفسه، لا مساعد أبداً.' },
      { en: 'Correct — antihistamines ease itch and urticaria only; they do not reverse airway oedema or shock and must never delay adrenaline.', ar: 'صحيح — مضادات الهيستامين تخفف الحكة والشرى فقط؛ لا تعاكس تورم مجرى الهواء أو الصدمة ويجب ألا تؤخر الأدرينالين أبداً.' },
      { en: 'Oxygen supports hypoxia as part of resuscitation, but the classic adjunct-never-substitute drug is the antihistamine.', ar: 'الأكسجين يدعم نقص الأكسجة ضمن الإنعاش، لكن الدواء المساعد الذي لا يبدل أبداً هو مضاد الهيستامين.' },
      { en: 'Fluids treat the vasodilated circulation in shock; they are resuscitation, not a skin-symptom adjunct.', ar: 'السوائل تعالج الدورة متوسعة الأوعية في الصدمة؛ هي إنعاش لا مساعد لأعراض الجلد.' },
    ],
  },
  'q-L14-016-06': {
    vignette: {
      en: 'A hypotensive, breathless patient tries to get up and walk to the toilet.',
      ar: 'مريض منخفض الضغط ضيق النفس يحاول النهوض والمشي للحمام.',
    },
    optionRationales: [
      { en: 'Standing suddenly can empty the ventricles and cause fatal collapse — patients have died standing up during anaphylaxis.', ar: 'الوقوف المفاجئ قد يفرغ البطينين ويسبب انهياراً قاتلاً — مرضى ماتوا بالوقوف أثناء الحساسية المفرطة.' },
      { en: 'Correct — lying flat with legs raised supports venous return; sitting up is allowed only if breathing is clearly easier that way, without standing.', ar: 'صحيح — الاستلقاء مع رفع الساقين يدعم العائد الوريدي؛ والجلوس مسموح فقط إن كان التنفس أسهل بوضوح، دون وقوف.' },
      { en: 'Walking combines upright posture with exertion — exactly the combination that precipitates collapse.', ar: 'المشي يجمع وضعاً قائماً مع جهد — بالضبط التركيبة التي تطلق الانهيار.' },
      { en: 'Prone positioning compromises airway monitoring and resuscitation access.', ar: 'وضع الانبطاح يعيق مراقبة مجرى الهواء والوصول للإنعاش.' },
    ],
  },
  'q-L14-016-07': {
    vignette: {
      en: 'The first adrenaline dose is in; you watch the airway, breathing and blood pressure closely.',
      ar: 'أعطيت جرعة الأدرينالين الأولى؛ وتراقب مجرى الهواء والتنفس والضغط عن قرب.',
    },
    optionRationales: [
      { en: 'Correct — reassess within minutes: no improvement means repeat adrenaline per protocol and escalate to expert help.', ar: 'صحيح — أعد التقييم خلال دقائق: لا تحسن يعني تكرار الأدرينالين حسب البروتوكول والتصعيد لمساعدة خبيرة.' },
      { en: 'Half an hour without reassessment leaves a non-responder untreated through the highest-risk window.', ar: 'نصف ساعة دون إعادة تقييم تترك غير المستجيب بلا علاج في فترة الخطر الأعلى.' },
      { en: 'An hour is far too long — anaphylaxis evolves in minutes, not hours.', ar: 'ساعة طويلة جداً — الحساسية المفرطة تتطور في دقائق لا ساعات.' },
      { en: 'Four hours of waiting would miss both treatment failure and biphasic recurrence.', ar: 'أربع ساعات انتظار ستفوّت فشل العلاج والعودة ثنائية الطور معاً.' },
    ],
  },
  'q-L14-016-08': {
    vignette: {
      en: 'After two adrenaline doses the patient looks fully recovered and asks to go home.',
      ar: 'بعد جرعتي أدرينالين يبدو المريض متعافياً تماماً ويطلب الذهاب للبيت.',
    },
    optionRationales: [
      { en: 'Half an hour misses the window in which symptoms commonly recur without new exposure.', ar: 'نصف ساعة تفوّت الفترة التي تعود فيها الأعراض عادة دون تعرض جديد.' },
      { en: 'Correct — severe reactions need hours of observation because biphasic recurrence can strike after apparent recovery; exact duration follows local protocol and severity.', ar: 'صحيح — التفاعلات الشديدة تحتاج ساعات مراقبة لأن العودة ثنائية الطور قد تضرب بعد تعافٍ ظاهري؛ والمدة الدقيقة حسب البروتوكول المحلي والشدة.' },
      { en: 'Intensive care for a full day is not automatically required for every case — observation level is matched to severity and response.', ar: 'عناية مركزة ليوم كامل ليست مطلوبة تلقائياً لكل حالة — مستوى المراقبة يناسب الشدة والاستجابة.' },
      { en: 'No observation risks an unmonitored biphasic reaction at home.', ar: 'بلا مراقبة خطر تفاعل ثنائي الطور غير مراقب في البيت.' },
    ],
  },
  'q-L14-016-09': {
    vignette: {
      en: 'A patient collapses with stridor after a drug dose but the skin looks completely normal.',
      ar: 'انهار مريض بصرير بعد جرعة دواء لكن جلده يبدو طبيعياً تماماً.',
    },
    optionRationales: [
      { en: 'Hypotension is a defining circulation feature in severe reactions, though airway features may come first.', ar: 'انخفاض الضغط ملمح دورة معرّف في التفاعلات الشديدة، وإن جاءت ملامح مجرى الهواء أولاً.' },
      { en: 'Correct — a significant minority of severe cases have no rash or urticaria; waiting for skin signs delays adrenaline and costs lives.', ar: 'صحيح — أقلية معتبرة من الحالات الشديدة بلا طفح أو شرى؛ وانتظار علامات الجلد يؤخر الأدرينالين ويكلف أرواحاً.' },
      { en: 'Stridor is upper-airway oedema announcing itself — a danger sign, not an absent one.', ar: 'الصرير تورم مجرى هواء علوي يعلن نفسه — علامة خطر لا علامة غائبة.' },
      { en: 'Wheeze reflects bronchospasm and is a recognised breathing feature of the reaction.', ar: 'الصفير يعكس تشنجاً قصبياً وهو ملمح تنفسي معروف للتفاعل.' },
    ],
  },
  'q-L14-016-10': {
    vignette: {
      en: 'Reviewing the drug chart after an inpatient reaction, you look for what was given minutes before.',
      ar: 'بمراجعة جدول الأدوية بعد تفاعل داخل المستشفى، تبحث عما أعطي قبل دقائق.',
    },
    optionRationales: [
      { en: 'Sunlight triggers photosensitivity rashes, not inpatient anaphylaxis.', ar: 'ضوء الشمس يطلق طفح حساسية ضوئية لا حساسية مفرطة داخل المستشفى.' },
      { en: 'Correct — drugs given in hospital, especially antibiotics and imaging contrast, are the leading inpatient triggers; timing on the chart is the clue.', ar: 'صحيح — أدوية المستشفى خاصة المضادات وصبغة التصوير هي المحفزات الأولى داخلياً؛ والتوقيت في الجدول هو الدليل.' },
      { en: 'Cold can trigger urticaria in sensitive people but is not a leading hospital cause.', ar: 'البرد قد يطلق شرى عند الحساسين لكنه ليس سبباً مستشفى أول.' },
      { en: 'Noise has no role as an anaphylaxis trigger.', ar: 'الضوضاء بلا دور كمحفز حساسية مفرطة.' },
    ],
  },
  'q-L14-016-11': {
    vignette: {
      en: 'Discharge planning after anaphylaxis: the patient has never used an autoinjector.',
      ar: 'تخطيط الخروج بعد حساسية مفرطة: المريض لم يستخدم قلم أدرينالين ذاتي أبداً.',
    },
    optionRationales: [
      { en: 'Avoiding all drugs is impossible and dangerous advice — the trigger must be identified and documented specifically.', ar: 'تجنب كل الأدوية مستحيل ونصيحة خطيرة — المحفز يجب تحديده وتوثيقه بدقة.' },
      { en: 'Correct — an adrenaline autoinjector with hands-on training, a written emergency plan and allergy referral are what protect the patient next time.', ar: 'صحيح — قلم أدرينالين ذاتي مع تدريب عملي وخطة طوارئ مكتوبة وإحالة حساسية هي ما يحمي المريض في المرة التالية.' },
      { en: 'Steroids do not prevent or treat the next reaction; sending only a steroid course leaves the patient unprotected.', ar: 'الستيرويدات لا تمنع ولا تعالج التفاعل التالي؛ وإرسال كورس ستيرويد فقط يترك المريض بلا حماية.' },
      { en: 'Without follow-up the trigger stays unidentified and the next exposure can be fatal.', ar: 'دون متابعة يبقى المحفز مجهولاً والتعرض التالي قد يكون قاتلاً.' },
    ],
  },
  'q-L14-016-12': {
    vignette: {
      en: 'A bee sting minutes ago, now stridor, lip swelling and a falling blood pressure.',
      ar: 'لسعة نحلة قبل دقائق، والآن صرير وتورم شفاه وضغط ينخفض.',
    },
    optionRationales: [
      { en: 'Antihistamine and observation waste the minutes in which the airway is closing.', ar: 'مضاد هيستامين ومراقبة يضيعان الدقائق التي يغلق فيها مجرى الهواء.' },
      { en: 'Correct — stridor with hypotension is life-threatening anaphylaxis: intramuscular adrenaline immediately, oxygen, call for emergency help, lie flat with legs raised.', ar: 'صحيح — صرير مع انخفاض ضغط حساسية مفرطة مهددة للحياة: أدرينالين عضلي فوراً وأكسجين وطلب مساعدة طارئة واستلقاء مع رفع الساقين.' },
      { en: 'Removing the sting does not stop the systemic reaction already under way, and discharge would be unsafe.', ar: 'إزالة اللسعة لا توقف التفاعل الجهازي الجاري، والخروج غير آمن.' },
      { en: 'Oral steroids act over hours and a week-later review ignores an airway emergency happening now.', ar: 'ستيرويدات الفم تعمل عبر ساعات ومراجعة بعد أسبوع تتجاهل طارئ مجرى هواء يحدث الآن.' },
    ],
  },
};
