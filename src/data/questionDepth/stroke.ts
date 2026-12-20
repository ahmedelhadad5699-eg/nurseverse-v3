/**
 * Phase 22 question depth — quiz-NV-L14-033 (Acute Stroke).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the local stroke protocol and the
 * prescriber. Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const STROKE_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  'q-L14-033-01': {
    vignette: {
      en: 'A man suddenly cannot lift his right arm and his speech is slurred; his wife calls for help at once.',
      ar: 'رجل فجأة لا يستطيع رفع ذراعه اليمنى وكلامه متلعثم؛ زوجته تطلب المساعدة فوراً.',
    },
    optionRationales: [
      { en: 'Correct — face, arm and speech changes identify most strokes in seconds, and time starts the emergency pathway because treatment is time-critical.', ar: 'صحيح — تغيرات الوجه والذراع والكلام تعرّف معظم السكتات في ثوانٍ، والوقت يبدأ مسار الطوارئ لأن العلاج حساس للوقت.' },
      { en: 'Pulse, pressure and temperature matter for general assessment, but they do not screen for stroke and must not delay the stroke screen.', ar: 'النبض والضغط والحرارة مهمة للتقييم العام، لكنها لا تفحص السكتة ويجب ألا تؤخر فحص السكتة.' },
      { en: 'Weight and height help later with weight-based treatment decisions, not with recognising a stroke now.', ar: 'الوزن والطول يساعدان لاحقاً في قرارات علاج بالوزن، لا في التعرف على سكتة الآن.' },
      { en: 'Glucose is an essential early check for a stroke mimic, but urine output is not part of the rapid stroke screen.', ar: 'الجلوكوز فحص مبكر أساسي لمحاكاة السكتة، لكن إخراج البول ليس جزءاً من فحص السكتة السريع.' },
    ],
  },
  'q-L14-033-02': {
    vignette: {
      en: 'A woman is found with weakness on waking; her family last saw her normal the previous evening.',
      ar: 'امرأة وُجدت بضعف عند الاستيقاظ؛ عائلتها رأتها طبيعية آخر مرة مساء أمس.',
    },
    optionRationales: [
      { en: 'Arrival time only says when she reached hospital; the stroke may have started long before, so it cannot decide eligibility.', ar: 'وقت الوصول يقول فقط متى وصلت المستشفى؛ قد تكون السكتة بدأت قبلها بكثير، فلا يقرر الأهلية.' },
      { en: 'Correct — last known well is the latest time she was definitely normal, so the treatment window is counted safely from there.', ar: 'صحيح — آخر وقت معروف سليماً هو آخر وقت كانت فيه طبيعية يقيناً، فتُحسب نافذة العلاج بأمان منه.' },
      { en: 'Scan time shows when imaging happened, not when brain ischaemia began.', ar: 'وقت الأشعة يظهر متى حدث التصوير لا متى بدأ نقص تروية الدماغ.' },
      { en: 'Admission is an administrative time after assessment; using it would understate how long the brain has been ischaemic.', ar: 'الدخول وقت إداري بعد التقييم؛ واستخدامه يقلل تقدير مدة نقص تروية الدماغ.' },
    ],
  },
  'q-L14-033-03': {
    vignette: {
      en: 'A patient with diabetes arrives with one-sided weakness and slurred speech, and the stroke pathway is activated.',
      ar: 'مريض سكري يصل بضعف في جانب واحد وكلام متلعثم، ويُفعّل مسار السكتة.',
    },
    optionRationales: [
      { en: 'Correct — low blood glucose can cause focal weakness and speech change that mimic stroke, and correcting it can reverse the signs.', ar: 'صحيح — انخفاض جلوكوز الدم قد يسبب ضعفاً موضعياً وتغير كلام يحاكيان السكتة، وتصحيحه قد يعكس العلامات.' },
      { en: 'A chest X-ray may be needed later for other reasons, but it does not exclude the commonest stroke mimic.', ar: 'أشعة صدر قد تلزم لاحقاً لأسباب أخرى، لكنها لا تنفي أشهر محاكاة للسكتة.' },
      { en: 'Urine culture looks for infection over hours to days; it gives no immediate answer about these neurological signs.', ar: 'مزرعة البول تبحث عن عدوى خلال ساعات لأيام؛ لا تعطي جواباً فورياً عن هذه العلامات العصبية.' },
      { en: 'Lipids inform long-term prevention, not the emergency decision in front of you.', ar: 'الدهون تفيد الوقاية طويلة الأمد لا قرار الطوارئ أمامك.' },
    ],
  },
  'q-L14-033-04': {
    vignette: {
      en: 'Imaging excludes bleeding and the team checks whether this patient is still inside the thrombolysis window.',
      ar: 'التصوير ينفي النزيف والفريق يتحقق هل ما زال المريض داخل نافذة الإذابة.',
    },
    optionRationales: [
      { en: 'Correct — this is the usual window from onset for selected patients; beyond it benefit falls while bleeding risk rises.', ar: 'صحيح — هذه النافذة المعتادة من البداية لمرضى مختارين؛ وبعدها تنخفض الفائدة بينما يرتفع خطر النزيف.' },
      { en: 'Waiting this long misses thrombolysis for most patients, although selected large-vessel cases may still be considered for thrombectomy.', ar: 'الانتظار كل هذا يفوّت الإذابة لمعظم المرضى، رغم أن حالات مختارة لوعاء كبير قد تُدرس لاستئصال الجلطة.' },
      { en: 'A full day for everyone ignores how quickly brain tissue dies and how bleeding risk changes with time.', ar: 'يوم كامل للجميع يتجاهل سرعة موت نسيج الدماغ وتغير خطر النزيف مع الوقت.' },
      { en: 'Two days is far outside thrombolysis; by then the question is complications, rehabilitation and prevention.', ar: 'يومان خارج الإذابة بكثير؛ وحينها السؤال عن المضاعفات والتأهيل والوقاية.' },
    ],
  },
  'q-L14-033-05': {
    vignette: {
      en: 'A patient with sudden weakness is rushed to the scanner before any clot-dissolving treatment is considered.',
      ar: 'مريض بضعف مفاجئ يُسرع به للماسح قبل التفكير في أي علاج مذيب للجلطة.',
    },
    optionRationales: [
      { en: 'Early imaging may show little of the infarct; sizing it is not the emergency reason for the scan.', ar: 'التصوير المبكر قد يظهر القليل من الاحتشاء؛ وقياس حجمه ليس سبب الطوارئ للأشعة.' },
      { en: 'Correct — imaging must exclude haemorrhage first, because thrombolysis given into a bleed can be fatal.', ar: 'صحيح — يجب أن ينفي التصوير النزيف أولاً، لأن الإذابة المعطاة في نزيف قد تكون قاتلة.' },
      { en: 'The neurological examination still guides severity and change over time; imaging complements it, never replaces it.', ar: 'الفحص العصبي ما زال يوجه الشدة والتغير مع الوقت؛ التصوير يكمله ولا يحل محله أبداً.' },
      { en: 'Cardiac assessment matters for cause and rhythm, but it is not what this emergency brain scan is for.', ar: 'تقييم القلب مهم للسبب والإيقاع، لكنه ليس غرض أشعة الدماغ الطارئة هذه.' },
    ],
  },
  'q-L14-033-06': {
    vignette: {
      en: 'Blood pressure is high in a patient with acute ischaemic stroke and the team reviews the protocol target.',
      ar: 'ضغط الدم مرتفع في مريض سكتة إقفارية حادة والفريق يراجع هدف البروتوكول.',
    },
    optionRationales: [
      { en: 'Rapid normalisation can starve the ischaemic penumbra, the threatened tissue around the infarct that still depends on pressure.', ar: 'التطبيع السريع قد يجوع المنطقة المهددة حول الاحتشاء التي ما زالت تعتمد على الضغط.' },
      { en: 'Correct — pressure is lowered only to protocol targets, especially around thrombolysis, avoiding sudden drops that worsen perfusion.', ar: 'صحيح — يخفض الضغط فقط لأهداف البروتوكول خاصة حول الإذابة، مع تجنب هبوط مفاجئ يسوء التروية.' },
      { en: 'Raising pressure with fluids in everyone risks overload and bleeding; it is not a routine stroke treatment.', ar: 'رفع الضغط بالسوائل في الجميع يهدد بحمل زائد ونزيف؛ ليس علاج سكتة روتينياً.' },
      { en: 'Very high pressure increases bleeding risk, particularly with thrombolysis, so it cannot simply be ignored.', ar: 'ضغط مرتفع جداً يزيد خطر النزيف خاصة مع الإذابة، فلا يمكن تجاهله ببساطة.' },
    ],
  },
  'q-L14-033-07': {
    vignette: {
      en: 'After a stroke a patient coughs on a sip of water and is kept nil by mouth pending assessment.',
      ar: 'بعد سكتة يسعل مريض مع رشفة ماء ويُبقى صائماً عن الفم بانتظار التقييم.',
    },
    optionRationales: [
      { en: 'Cost has nothing to do with it; this is a safety decision about the airway and lungs.', ar: 'التكلفة لا علاقة لها؛ هذا قرار أمان عن مجرى الهواء والرئتين.' },
      { en: 'Correct — stroke commonly impairs swallowing, so food or fluid can enter the airway and cause aspiration pneumonia.', ar: 'صحيح — السكتة تضعف البلع عادة، فقد يدخل الطعام أو السائل مجرى الهواء ويسبب التهاب رئة استنشاقي.' },
      { en: 'Nil by mouth does not treat blood pressure; pressure is managed by protocol and monitoring.', ar: 'الصيام عن الفم لا يعالج الضغط؛ الضغط يدار بالبروتوكول والمراقبة.' },
      { en: 'It can actually risk dehydration if prolonged, which is why assessment and alternative hydration must follow promptly.', ar: 'قد يهدد فعلاً بالجفاف إن طال، لذا يجب أن يتبعه تقييم وترطيب بديل بسرعة.' },
    ],
  },
  'q-L14-033-08': {
    vignette: {
      en: 'Half an hour into thrombolysis a patient develops a sudden severe headache and vomits.',
      ar: 'بعد نصف ساعة من الإذابة يصاب مريض بصداع شديد مفاجئ ويتقيأ.',
    },
    optionRationales: [
      { en: 'Treating only the vomiting while continuing misses possible intracranial haemorrhage, the most feared complication here.', ar: 'علاج القيء فقط مع الاستمرار يفوّت نزيفاً محتملاً داخل الجمجمة، أخوف مضاعفة هنا.' },
      { en: 'Correct — stop the infusion, escalate urgently and arrange urgent imaging because these signs suggest bleeding in the brain.', ar: 'صحيح — أوقف التسريب وصعّد عاجلاً ورتب تصويراً عاجلاً لأن هذه العلامات توحي بنزيف في الدماغ.' },
      { en: 'Increasing a clot-dissolving infusion during possible bleeding would make the haemorrhage worse.', ar: 'زيادة تسريب مذيب للجلطة أثناء نزيف محتمل ستجعل النزيف أسوأ.' },
      { en: 'Aspirin impairs clotting further and must not be given when post-thrombolysis bleeding is suspected.', ar: 'الأسبرين يضعف التجلط أكثر ويجب ألا يعطى عند اشتباه نزيف بعد الإذابة.' },
    ],
  },
  'q-L14-033-09': {
    vignette: {
      en: 'Thrombolysis is complete and the patient is moved to a monitored stroke bed for close observation.',
      ar: 'اكتملت الإذابة ونُقل المريض لسرير سكتة مراقب لملاحظة قريبة.',
    },
    optionRationales: [
      { en: 'Daily weight tracks fluid balance over days; it will not catch early bleeding or deterioration.', ar: 'الوزن اليومي يتابع توازن السوائل عبر أيام؛ لن يلتقط نزيفاً مبكراً أو تدهوراً.' },
      { en: 'Correct — frequent pressure and neurological observations catch bleeding, pressure surges and neurological deterioration earliest.', ar: 'صحيح — ملاحظات متكررة للضغط والأعصاب تلتقط النزيف وارتفاعات الضغط والتدهور العصبي أبكر ما يمكن.' },
      { en: 'Weekly bloods are far too slow for complications that evolve over minutes to hours.', ar: 'تحاليل أسبوعية بطيئة جداً لمضاعفات تتطور خلال دقائق لساعات.' },
      { en: 'Monthly imaging is follow-up, not monitoring; new signs need immediate imaging, not a calendar date.', ar: 'تصوير شهري متابعة لا مراقبة؛ العلامات الجديدة تحتاج تصويراً فورياً لا موعد تقويم.' },
    ],
  },
  'q-L14-033-10': {
    vignette: {
      en: 'On the stroke unit a patient develops a fever and the nurse looks for a source while informing the team.',
      ar: 'في وحدة السكتة يصاب مريض بحمى والممرضة تبحث عن مصدر مع إبلاغ الفريق.',
    },
    optionRationales: [
      { en: 'Correct — fever raises metabolic demand in already threatened brain tissue and is linked to worse neurological outcome, so source and treatment matter.', ar: 'صحيح — الحمى ترفع الطلب الأيضي في نسيج دماغ مهدد أصلاً وترتبط بنتيجة عصبية أسوأ، فالمصدر والعلاج مهمان.' },
      { en: 'Fever after stroke is never assumed harmless; it may signal aspiration, urinary infection or another complication.', ar: 'حمى بعد السكتة لا تُفترض بريئة أبداً؛ قد تشير لاستنشاق أو عدوى بولية أو مضاعفة أخرى.' },
      { en: 'Fever does not improve brain perfusion; it increases demand without improving supply.', ar: 'الحمى لا تحسن تروية الدماغ؛ تزيد الطلب دون تحسين الإمداد.' },
      { en: 'Raised temperature increases, not reduces, oxygen and metabolic demand in injured brain.', ar: 'الحرارة المرتفعة تزيد لا تقلل طلب الأكسجين والأيض في دماغ مصاب.' },
    ],
  },
  'q-L14-033-11': {
    vignette: {
      en: 'A patient recovering from stroke is hungry and the family asks whether he can start eating lunch.',
      ar: 'مريض يتعافى من سكتة جائع والعائلة تسأل هل يمكنه بدء تناول الغداء.',
    },
    optionRationales: [
      { en: 'Feeding before swallowing is checked risks silent aspiration, however good the intention about strength.', ar: 'الإطعام قبل فحص البلع يهدد باستنشاق صامت مهما حسنت نية القوة.' },
      { en: 'Correct — swallow assessment first, then upright positioning and the assessed texture reduce aspiration pneumonia.', ar: 'صحيح — تقييم البلع أولاً ثم وضع مستقيم والقوام المقيم يقللان التهاب الرئة الاستنشاقي.' },
      { en: 'Lying flat makes swallowing harder and aspiration more likely, the opposite of safe positioning.', ar: 'الاستلقاء مسطحاً يجعل البلع أصعب والاستنشاق أرجح، عكس الوضع الآمن.' },
      { en: 'Thin fluids through a straw are often the hardest to control and can worsen aspiration in unsafe swallowing.', ar: 'سوائل رقيقة بشفاطة غالباً الأصعب تحكماً وقد تسوء الاستنشاق في بلع غير آمن.' },
    ],
  },
  'q-L14-033-12': {
    vignette: {
      en: 'Two patients arrive with sudden neurological signs; one clutches his head, vomits and is becoming drowsy.',
      ar: 'مريضان يصلان بعلامات عصبية مفاجئة؛ أحدهما يمسك رأسه ويتقيأ ويصبح نعساناً.',
    },
    optionRationales: [
      { en: 'Facial droop is a classic focal stroke sign and fits ischaemia as readily as bleeding.', ar: 'تدلي الوجه علامة سكتة موضعية كلاسيكية ويناسب الإقفار بقدر النزيف.' },
      { en: 'Correct — sudden severe headache with vomiting and falling consciousness suggests raised pressure from bleeding, which imaging must confirm.', ar: 'صحيح — صداع شديد مفاجئ مع قيء وهبوط وعي يوحي بضغط مرتفع من نزيف يجب أن يؤكده التصوير.' },
      { en: 'Weakness found on waking is a typical ischaemic presentation and says nothing specific about bleeding.', ar: 'ضعف يُكتشف عند الاستيقاظ عرض إقفاري نموذجي ولا يقول شيئاً محدداً عن نزيف.' },
      { en: 'Slurred speech is a focal deficit seen in ischaemic stroke and does not point to haemorrhage by itself.', ar: 'كلام متلعثم عجز موضعي يرى في السكتة الإقفارية ولا يشير للنزيف وحده.' },
    ],
  },
};
