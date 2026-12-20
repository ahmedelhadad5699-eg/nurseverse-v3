/**
 * Phase 133 question depth, batch 133 — quiz-NV-L05-009 (Comfort Measures and Promoting Sleep), quiz-NV-L05-010 (Making an Occupied Bed), quiz-NV-L05-011 (Hair, Nail and Foot Care), quiz-NV-L05-012 (Feeding and Swallowing Assistance), quiz-NV-L05-013 (Elimination Care: Bedpan, Urinal and Bowel Care), quiz-NV-L05-014 (Medical Asepsis in Daily Care).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH133_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L05-009 — Comfort Measures and Promoting Sleep — Practice Questions
  'q-L05-009-01': {
    vignette: { en: 'Hospital sleep deprivation worsens delirium pain sensitivity healing delay.', ar: 'حرمان نوم مستشفى يفاقم هذياناً حساسية ألم تأخر التئام.' },
    optionRationales: [
      { en: 'Faster healing opposite sleep deprivation physiological effect hospital.', ar: 'التئام أسرع عكس أثر حرمان نوم فسيولوجي مستشفى.' },
      { en: 'Correct — more delirium slower healing poor hospital sleep consequence.', ar: 'صحيح — هذيان أكثر التئام أبطأ نتيجة نوم مستشفى ضعيف.' },
      { en: 'Pain sensitivity increases deprivation, not reduced pain experience.', ar: 'حساسية ألم تزيد حرماناً لا تجربة ألم منخفضة.' },
      { en: 'Immunity impaired poor sleep, not improved defence function.', ar: 'مناعة ضعيفة نوم ضعيف لا وظيفة دفاع محسنة.' },
    ],
  },
  'q-L05-009-02': {
    vignette: { en: 'Unrelieved pain prevents settling hospital night sleep most commonly.', ar: 'ألم غير مخفف يمنع استقرار نوم ليل مستشفى الأشيع.' },
    optionRationales: [
      { en: 'Food complaints disturb some, pain dominates inability sleep.', ar: 'شكاوى طعام تزعج بعضاً ألم يهيمن عجز نوم.' },
      { en: 'Ward colour scheme trivial beside unrelieved pain settling.', ar: 'مخطط لون عنبر تافه بجانب استقرار ألم غير مخفف.' },
      { en: 'Correct — pain commonest cause inability sleep hospital patients.', ar: 'صحيح — ألم سبب أشيع عجز نوم مرضى مستشفى.' },
      { en: 'Bed rails discomfort secondary unrelieved pain night waking.', ar: 'انزعاج حواجز سرير ثانوي يقظة ليل ألم غير مخفف.' },
    ],
  },
  'q-L05-009-03': {
    vignette: { en: 'Clustered night care gives uninterrupted sleep stretch ward patient.', ar: 'رعاية ليل مجمعة تعطي فترة نوم غير منقطعة مريض عنبر.' },
    optionRationales: [
      { en: 'Hourly checking fragments sleep repeated wakes all night.', ar: 'فحص ساعي يجزئ نوماً يقظات متكررة طوال ليل.' },
      { en: 'Lights safety brightness suppresses sleep settling ward environment.', ar: 'أضواء سلامة سطوع يكبت استقرار نوم بيئة عنبر.' },
      { en: 'Sedative every patient risks delirium falls oversedation harm.', ar: 'مهدئ كل مريض يخاطر بهذيان سقوط تهدئة زائدة ضرر.' },
      { en: 'Correct — cluster observations medicines turns uninterrupted sleep stretch.', ar: 'صحيح — اجمع قياسات أدوية تقليبات فترة نوم غير منقطعة.' },
    ],
  },
  'q-L05-009-04': {
    vignette: { en: 'Bedtime analgesia timing effect before sleep attempt protects night.', ar: 'توقيت مسكن وقت نوم أثر قبل محاولة نوم يحمي ليلاً.' },
    optionRationales: [
      { en: 'Correct — in time effect before patient tries sleep.', ar: 'صحيح — بوقت أثر قبل محاولة مريض نوماً.' },
      { en: 'Hour pain waiting loses sleep timed dose protected.', ar: 'انتظار ساعة ألم يفقد نوماً حمته جرعة مؤقتة.' },
      { en: 'Asking early hours pain already woke patient fully.', ar: 'طلب ساعات مبكرة ألم أيقظ مريضاً كلياً فعلاً.' },
      { en: 'Morning dose timing leaves night pain uncovered sleep.', ar: 'توقيت جرعة صباح يترك ألم ليل دون تغطية نوم.' },
    ],
  },
  'q-L05-009-05': {
    vignette: { en: 'Older patient sleeping tablet request cause assessment before sedation.', ar: 'طلب قرص نوم مريض مسن تقييم سبب قبل تهدئة.' },
    optionRationales: [
      { en: 'Giving requested tablet skips treatable cause sedation risks.', ar: 'إعطاء قرص مطلوب يتخطى سبباً قابل علاج مخاطر تهدئة.' },
      { en: 'Correct — assess pain breathlessness bladder anxiety first causes.', ar: 'صحيح — قيّم ألماً ضيق نفس مثانة قلقاً أسباباً أولاً.' },
      { en: 'Refusing silent leaves cause untreated patient distressed awake.', ar: 'رفض صامت يترك سبباً دون علاج مريضاً مضطرباً يقظاً.' },
      { en: 'Half dose still sedation without assessing underlying cause.', ar: 'نصف جرعة ما يزال تهدئة دون تقييم سبب كامن.' },
    ],
  },
  'q-L05-009-06': {
    vignette: { en: 'Cannot breathe lying flat sleep orthopnoea heart failure assessment.', ar: 'لا يستطيع تنفساً مستلقياً نوماً ضيق استلقاء تقييم فشل قلب.' },
    optionRationales: [
      { en: 'Normal night never includes breathlessness lying flat awake.', ar: 'ليل طبيعي لا يشمل أبداً ضيق نفس مستلقياً يقظاً.' },
      { en: 'Sleep habit label misses cardiac pulmonary clinical finding.', ar: 'وصف عادة نوم يفوّت نتيجة سريرية قلبية رئوية.' },
      { en: 'Correct — orthopnoea possibly heart failure needs assessment not sedative.', ar: 'صحيح — ضيق استلقاء فشل قلب محتمل يحتاج تقييماً لا مهدئاً.' },
      { en: 'More blankets warmth irrelevant positional breathlessness cause assessment.', ar: 'بطانيات أكثر دفء لا صلة له بتقييم سبب ضيق وضعي.' },
    ],
  },
  'q-L05-009-07': {
    vignette: { en: 'Age confusion recent fall multiply sedative risk older patient.', ar: 'عمر تشوش سقوط حديث يضاعف خطر مهدئ مريض مسن.' },
    optionRationales: [
      { en: 'Young minor surgery lower baseline sedative fall delirium.', ar: 'شاب جراحة صغيرة أساس أقل سقوط هذيان مهدئ.' },
      { en: 'Stable chronic illness alone less risk confusion fall.', ar: 'مرض مزمن مستقر وحده خطر أقل تشوش سقوط.' },
      { en: 'Independent walking mobility reserve lowers sedative fall consequence.', ar: 'مشي مستقل احتياطي حركة يخفض نتيجة سقوط مهدئ.' },
      { en: 'Correct — older confusion recent fall highest sedative risk.', ar: 'صحيح — مسن تشوش سقوط حديث أعلى خطر مهدئ.' },
    ],
  },
  'q-L05-009-08': {
    vignette: { en: 'Daytime activity limited naps preserve night sleep drive hospital.', ar: 'نشاط نهار قيلولات محدودة تحفظ دافع نوم ليل مستشفى.' },
    optionRationales: [
      { en: 'Correct — encourage activity limit long naps daytime measure.', ar: 'صحيح — شجع نشاطاً حد قيلولات طويلة إجراء نهاري.' },
      { en: 'Long afternoon naps dissipate night sleep drive evening.', ar: 'قيلولات عصر طويلة تبدد دافع نوم ليل مساء.' },
      { en: 'Evening coffee caffeine delays sleep onset night quality.', ar: 'قهوة مساء كافيين يؤخر بدء نوم جودة ليل.' },
      { en: 'Bed all day deconditioning circadian rhythm sleep fragmentation.', ar: 'سرير طوال يوم ضعف إيقاع يومي تجزئة نوم.' },
    ],
  },
  'q-L05-009-09': {
    vignette: { en: 'Dementia restless unfamiliar ward night disorientation reassurance familiar cues.', ar: 'خرف قلق عنبر غير مألوف ليل توهان طمأنة إشارات مألوفة.' },
    optionRationales: [
      { en: 'Restraint increases agitation injury delirium unfamiliar environment night.', ar: 'قيد يزيد هياجاً إصابة هذياناً بيئة غير مألوفة ليلاً.' },
      { en: 'Correct — familiar routine night light reassurance first step.', ar: 'صحيح — روتين مألوف ضوء ليل طمأنة خطوة أولى.' },
      { en: 'Early evening sedative delirium fall risk dementia patient.', ar: 'مهدئ مساء مبكر خطر هذيان سقوط مريض خرف.' },
      { en: 'Side room alone isolation worsens disorientation unwitnessed falls.', ar: 'غرفة جانبية وحدها عزل يفاقم توهاناً سقوطاً غير مشهود.' },
    ],
  },
  'q-L05-009-10': {
    vignette: { en: 'Four poor nights daytime confusion sleep deprivation delirium link.', ar: 'أربع ليال ضعيفة تشوش نهاري رابط حرمان نوم هذيان.' },
    optionRationales: [
      { en: 'Stronger sedative worsens delirium confusion fall risk daytime.', ar: 'مهدئ أقوى يفاقم هذياناً تشوشاً خطر سقوط نهاري.' },
      { en: 'Dementia assumption misses acute sleep deprivation delirium cause.', ar: 'افتراض خرف يفوّت سبب هذيان حرمان نوم حاد.' },
      { en: 'Correct — insomnia confusion linked escalate medical review pattern.', ar: 'صحيح — أرق تشوش مرتبطان صعّد مراجعة طبية نمط.' },
      { en: 'Waiting resolve lets delirium deprivation cycle deepen daily.', ar: 'انتظار حل يدع دورة هذيان حرمان تعمق يومياً.' },
    ],
  },
  'q-L05-009-11': {
    vignette: { en: 'Hypnotic patient night rising full bladder drug review team.', ar: 'مريض منوم نهوض ليل مثانة ممتلئة مراجعة دواء فريق.' },
    optionRationales: [
      { en: 'Restraining morning agitation injury sedative confusion worsens overnight.', ar: 'تقييد صباح هياج إصابة تشوش مهدئ يفاقم ليلاً.' },
      { en: 'Increasing dose deepens sedation fall delirium risk night.', ar: 'زيادة جرعة تعمق تهدئة خطر سقوط هذيان ليل.' },
      { en: 'Leaving settle alone unwitnessed fall hypnotic impaired balance.', ar: 'ترك استقرار وحده سقوط غير مشهود توازن منوم ضعيف.' },
      { en: 'Correct — assist check bladder cause review drug team.', ar: 'صحيح — ساعد افحص سبب مثانة راجع دواء فريق.' },
    ],
  },
  'q-L05-009-12': {
    vignette: { en: 'Major surgery sleep pain position clustered care actual causes.', ar: 'جراحة كبرى نوم ألم وضع رعاية مجمعة أسباب فعلية.' },
    optionRationales: [
      { en: 'Correct — timed analgesia optimal positioning clustered night care.', ar: 'صحيح — مسكن مؤقت وضع أمثل رعاية ليل مجمعة.' },
      { en: 'Nightly sedative separate observations fragments sleep delirium risk.', ar: 'مهدئ ليلي قياسات منفصلة تجزئ نوماً خطر هذيان.' },
      { en: 'Lights hourly checks wake postoperative patient repeatedly night.', ar: 'أضواء فحوص ساعية توقظ مريض ما بعد جراحة مراراً ليلاً.' },
      { en: 'No night analgesia pain prevents sleep healing recovery.', ar: 'لا مسكن ليل ألم يمنع نوماً التئاماً تعافياً.' },
    ],
  },
  // quiz-NV-L05-010 — Making an Occupied Bed — Practice Questions
  'q-L05-010-01': {
    vignette: { en: 'Occupied bed linen soiled wet wrinkled routine schedule triggers.', ar: 'بياضات سرير مشغول متسخة مبللة مجعدة محفزات جدول روتيني.' },
    optionRationales: [
      { en: 'Monthly change leaves soiled wet linen skin harm.', ar: 'تغيير شهري يترك بياضات متسخة مبللة ضرر جلد.' },
      { en: 'Newly bought linen cleanliness irrelevant occupied bed change.', ar: 'نظافة بياضات مشتراة حديثاً لا صلة لها بتغيير سرير مشغول.' },
      { en: 'Correct — soiled wet wrinkled linen changed occupied bed.', ar: 'صحيح — بياضات متسخة مبللة مجعدة تغير سرير مشغول.' },
      { en: 'Ironed only appearance ignores soiling moisture wrinkle pressure.', ar: 'مكوية فقط مظهر يتجاهل اتساخاً رطوبة ضغط تجعد.' },
    ],
  },
  'q-L05-010-02': {
    vignette: { en: 'Gather linen offer bedpan exposed patient interruption prevention preparation.', ar: 'اجمع بياضات اعرض مبولة منع انقطاع مريض مكشوف تحضير.' },
    optionRationales: [
      { en: 'Removing covers once exposes patient cold dignity loss.', ar: 'إزالة أغطية مرة تعرض مريضاً برداً فقد كرامة.' },
      { en: 'Maximum bed height fall risk nurse back strain.', ar: 'ارتفاع سرير أقصى خطر سقوط إجهاد ظهر ممرضة.' },
      { en: 'Standing request occupied bed patient may cannot stand.', ar: 'طلب وقوف مريض سرير مشغول قد لا يقف.' },
      { en: 'Correct — gather all linen offer bedpan before starting.', ar: 'صحيح — اجمع كل بياضات اعرض مبولة قبل بدء.' },
    ],
  },
  'q-L05-010-03': {
    vignette: { en: 'Crease ridge sacrum heels pressure injury hours dependent patient.', ar: 'حافة تجعد عجز كعبان إصابة ضغط ساعات مريض معتمد.' },
    optionRationales: [
      { en: 'Correct — wrinkled linen concentrates pressure small skin areas.', ar: 'صحيح — بياضات مجعدة تركز ضغطاً مناطق جلد صغيرة.' },
      { en: 'Untidy appearance trivial beside pressure injury skin risk.', ar: 'مظهر غير مرتب تافه بجانب خطر إصابة ضغط جلد.' },
      { en: 'Washing difficulty laundry issue, not patient skin danger.', ar: 'صعوبة غسل قضية غسيل لا خطر جلد مريض.' },
      { en: 'Bed sagging mattress issue, creases focus pressure skin.', ar: 'ترهل سرير قضية مرتبة تجعدات تركز ضغط جلد.' },
    ],
  },
  'q-L05-010-04': {
    vignette: { en: 'Draw sheet lifting patient linen fall staff injury risk.', ar: 'رفع مريض ملاءة سحب بياضات سقوط خطر إصابة عاملين.' },
    optionRationales: [
      { en: 'Rolling dirty linen toward patient contains soiling safely.', ar: 'لف بياضات متسخة نحو مريض يحتوي اتساخاً بأمان.' },
      { en: 'Correct — lifting patient draw sheet unsafe fall injury.', ar: 'صحيح — رفع مريض ملاءة سحب غير آمن سقوط إصابة.' },
      { en: 'Bath blanket covering preserves dignity warmth occupied change.', ar: 'بطانية حمام تغطية تحفظ كرامة دفئاً تغيير مشغول.' },
      { en: 'One side then other standard occupied bed technique.', ar: 'جانب ثم آخر تقنية سرير مشغول قياسية.' },
    ],
  },
  'q-L05-010-05': {
    vignette: { en: 'Heavy dependent linen change colleague rolling skin shear protection.', ar: 'تغيير بياضات معتمد ثقيل زميل تقليب حماية قص جلد.' },
    optionRationales: [
      { en: 'Alone saving time dropping back injury shear risk.', ar: 'وحدك توفير وقت إسقاط إصابة ظهر خطر قص.' },
      { en: 'Waiting stand dependent patient linen soiled skin meanwhile.', ar: 'انتظار وقوف مريض معتمد بياضات متسخة جلد بالأثناء.' },
      { en: 'Correct — ask colleague help heavy dependent linen change.', ar: 'صحيح — اطلب مساعدة زميل تغيير بياضات معتمد ثقيل.' },
      { en: 'Top sheet only leaves soiled bottom pressure wrinkles.', ar: 'ملاءة علوية فقط تترك أسفل متسخاً تجعدات ضغط.' },
    ],
  },
  'q-L05-010-06': {
    vignette: { en: 'After change creases sacrum heels elbows skin check smoothing.', ar: 'بعد تغيير تجعدات عجز كعبان مرفقان فحص جلد تنعيم.' },
    optionRationales: [
      { en: 'Hair check unrelated linen crease pressure points inspection.', ar: 'فحص شعر لا صلة له بفحص تجعد بياضات نقاط ضغط.' },
      { en: 'Cupboard stock inventory, not patient pressure area safety.', ar: 'مخزون خزانة جرد لا سلامة منطقة ضغط مريض.' },
      { en: 'Visitor chairs furniture check irrelevant occupied bed outcome.', ar: 'فحص كراسي زوار أثاث لا صلة له بنتيجة سرير مشغول.' },
      { en: 'Correct — no creases sacrum heels elbows after change.', ar: 'صحيح — لا تجعدات عجز كعبان مرفقان بعد تغيير.' },
    ],
  },
  'q-L05-010-07': {
    vignette: { en: 'Bedpan before change clean linen immediate soiling skin protection.', ar: 'مبولة قبل تغيير بياضات نظيفة اتساخ فوري حماية جلد.' },
    optionRationales: [
      { en: 'Correct — clean linen not immediately soiled repeat avoided.', ar: 'صحيح — بياضات نظيفة لا تتسخ فوراً تكرار متجنب.' },
      { en: 'Output measurement secondary preventing repeat linen change purpose.', ar: 'قياس نتاج ثانوي منع تكرار تغيير بياضات هدف.' },
      { en: 'Policy all patients blanket reason misses skin protection.', ar: 'سياسة كل مرضى سبب شامل يفوّت حماية جلد.' },
      { en: 'Saving trip convenience trivial beside soiling skin waste.', ar: 'توفير رحلة راحة تافه بجانب اتساخ جلد فضلات.' },
    ],
  },
  'q-L05-010-08': {
    vignette: { en: 'New sacral reddened area linen change pressure plan record.', ar: 'منطقة عجز محمرة جديدة تغيير بياضات خطة ضغط سجل.' },
    optionRationales: [
      { en: 'Linen brand inventory detail, not clinical skin finding.', ar: 'علامة بياضات تفصيل جرد لا نتيجة جلد سريرية.' },
      { en: 'Correct — new sacral redness document pressure plan changes.', ar: 'صحيح — احمرار عجز جديد وثق تغيرات خطة ضغط.' },
      { en: 'Laundry arrival time logistics, not patient skin assessment.', ar: 'وقت وصول غسيل لوجستيات لا تقييم جلد مريض.' },
      { en: 'Pillow number comfort count, not documented skin finding.', ar: 'عدد وسائد عد راحة لا نتيجة جلد موثقة.' },
    ],
  },
  'q-L05-010-09': {
    vignette: { en: 'Breathless turned linen change reposition breathing reassessment immediate stop.', ar: 'ضيق نفس تقليب تغيير بياضات إعادة وضع تنفس إعادة تقييم توقف فوري.' },
    optionRationales: [
      { en: 'Finishing regardless worsens breathlessness position intolerance patient harm.', ar: 'إنهاء رغم ذلك يفاقم ضيق نفس عدم تحمل وضع ضرر مريض.' },
      { en: 'Sitting continue turning may still provoke breathlessness unassessed.', ar: 'جلوس استمرار تقليب قد يستفز ضيق نفس دون تقييم.' },
      { en: 'Correct — stop reposition ease breathing reassess breathless patient.', ar: 'صحيح — توقف أعد وضعاً سهل تنفساً أعد تقييم مريض ضيق.' },
      { en: 'Shift-end documentation delays response breathlessness turning caused.', ar: 'توثيق نهاية وردية يؤخر استجابة ضيق نفس سببه تقليب.' },
    ],
  },
  'q-L05-010-10': {
    vignette: { en: 'Unstable pelvis linen coordinated log roll specialist surface avoidance.', ar: 'حوض غير مستقر بياضات دحرجة جذع منسقة سطح متخصص تجنب.' },
    optionRationales: [
      { en: 'Solo side rolling unstable pelvis displacement pain injury.', ar: 'تقليب جانبي وحيد حوض غير مستقر إزاحة ألم إصابة.' },
      { en: 'Draw sheet pelvis lifting shear displacement fracture harm.', ar: 'رفع حوض ملاءة سحب قص إزاحة ضرر كسر.' },
      { en: 'Top linen only bottom soiled pressure skin neglected.', ar: 'بياضات علوية فقط أسفل متسخ ضغط جلد مهمل.' },
      { en: 'Correct — coordinated log roll staff specialist surface avoids turning.', ar: 'صحيح — دحرجة جذع منسقة عاملون سطح متخصص يتجنب تقليباً.' },
    ],
  },
  'q-L05-010-11': {
    vignette: { en: 'Incontinence rash soiled linen moisture barrier frequent checks schedule.', ar: 'طفح سلس بياضات متسخة رطوبة حاجز فحوص متكررة جدول.' },
    optionRationales: [
      { en: 'Correct — frequent checks barrier product scheduled change plan.', ar: 'صحيح — فحوص متكررة منتج حاجز تغيير مجدول خطة.' },
      { en: 'Once shift change leaves moisture rash skin hours.', ar: 'تغيير مرة وردية يترك رطوبة طفح جلد ساعات.' },
      { en: 'Plastic skin sheets trap moisture macerate rash worse.', ar: 'ملاءات بلاستيك جلد تحبس رطوبة تنقع طفحاً أسوأ.' },
      { en: 'Fluid restriction dehydration harm, incontinence moisture remains skin.', ar: 'تقييد سوائل ضرر جفاف رطوبة سلس تبقى جلداً.' },
    ],
  },
  'q-L05-010-12': {
    vignette: { en: 'Solo linen change patient nearly slides bed near miss.', ar: 'تغيير بياضات وحيد مريض يكاد ينزلق سريراً حدث قريب.' },
    optionRationales: [
      { en: 'Silence no harm repeats solo method staffing failure.', ar: 'صمت لا ضرر يكرر طريقة وحيدة فشل عاملين.' },
      { en: 'Correct — check injury incident report two staff next.', ar: 'صحيح — افحص إصابة تقرير حادث عاملان تالياً.' },
      { en: 'Family asking condition reporting hides near miss learning.', ar: 'شرط سؤال عائلة إبلاغ يخفي تعلم حدث قريب.' },
      { en: 'Blaming patient movement ignores unsafe solo linen method.', ar: 'لوم حركة مريض يتجاهل طريقة بياضات وحيدة غير آمنة.' },
    ],
  },
  // quiz-NV-L05-011 — Hair, Nail and Foot Care — Practice Questions
  'q-L05-011-01': {
    vignette: { en: 'Hair hides scalp pressure damage lesions inspection nursing opportunity.', ar: 'شعر يخفي ضرر ضغط فروة آفات فحص فرصة تمريض.' },
    optionRationales: [
      { en: 'Ward appearance cosmetic, scalp inspection clinical importance reason.', ar: 'مظهر عنبر تجميلي فحص فروة أهمية سريرية سبب.' },
      { en: 'Hair care complements bathing, never replaces skin hygiene.', ar: 'رعاية شعر تكمل استحماماً لا تستبدل نظافة جلد أبداً.' },
      { en: 'Daily policy frequency misses scalp lesion detection purpose.', ar: 'تكرار سياسة يومي يفوّت هدف كشف آفة فروة.' },
      { en: 'Correct — inspect scalp damage lesions hidden by hair.', ar: 'صحيح — افحص ضرر آفات فروة مخفية بشعر.' },
    ],
  },
  'q-L05-011-02': {
    vignette: { en: 'Straight nail cutting filed smooth ingrowing prevention feet inspection.', ar: 'قص أظافر مستقيم مبرد ناعم منع انغراس فحص قدمين.' },
    optionRationales: [
      { en: 'Correct — straight across filed smooth prevents ingrowing nails.', ar: 'صحيح — مستقيم عبر مبرد ناعم يمنع أظافر منغرزة.' },
      { en: 'Short corners digging invites ingrowing nail infection pain.', ar: 'زوايا قصيرة حفر تدعو ظفراً منغرزاً عدوى ألماً.' },
      { en: 'Rounded deep corners encourage nail edge skin penetration.', ar: 'زوايا عميقة مستديرة تشجع اختراق حافة ظفر جلداً.' },
      { en: 'Doctor only routine nails; diabetes circulation policy exceptions.', ar: 'طبيب فقط أظافر روتينية سكري دورة استثناءات سياسة.' },
    ],
  },
  'q-L05-011-03': {
    vignette: { en: 'Nail clubbing chronic low oxygen spoon iron pitting psoriasis.', ar: 'تعجر أظافر أكسجين منخفض مزمن ملعقة حديد تنقر صدفية.' },
    optionRationales: [
      { en: 'Koilonychia spoon nails iron deficiency, not chronic hypoxia.', ar: 'تقعر أظافر ملعقية نقص حديد لا نقص أكسجة مزمن.' },
      { en: 'Correct — clubbing develops chronic low oxygen levels sign.', ar: 'صحيح — تعجر يتطور مستويات أكسجين منخفضة مزمنة علامة.' },
      { en: 'Pitting nail psoriasis association, not hypoxia clubbing sign.', ar: 'تنقر ظفر ارتباط صدفية لا علامة تعجر نقص أكسجة.' },
      { en: 'Dark streak needs assessment, not chronic hypoxia sign.', ar: 'خط داكن يحتاج تقييماً لا علامة نقص أكسجة مزمن.' },
    ],
  },
  'q-L05-011-04': {
    vignette: { en: 'Diabetes foot inspection sole toes problems before ulceration harm.', ar: 'فحص قدم سكري باطن أصابع مشاكل قبل تقرح ضرر.' },
    optionRationales: [
      { en: 'Hot soaks burn neuropathic feet macerate skin infection.', ar: 'نقع ساخن يحرق قدمين اعتلال عصبي ينقع جلداً عدوى.' },
      { en: 'Blade corn cutting wounds diabetic foot ulcer infection.', ar: 'قص مسمار شفرة يجرح قدم سكري قرحة عدوى.' },
      { en: 'Correct — daily sole between toes inspection diabetes foot.', ar: 'صحيح — فحص يومي باطن بين أصابع قدم سكري.' },
      { en: 'Medicated callus plasters chemical burn diabetic skin ulcer.', ar: 'لصقات مسمار طبية حرق كيميائي جلد سكري قرحة.' },
    ],
  },
  'q-L05-011-05': {
    vignette: { en: 'Peripheral neuropathy cold feet hot bottle burn unnoticed sensation.', ar: 'اعتلال عصبي محيطي قدمان باردتان قارورة ساخنة حرق إحساس غير ملاحظ.' },
    optionRationales: [
      { en: 'Covered bottle still burns insensate feet prolonged contact.', ar: 'قارورة مغطاة ما تزال تحرق قدمين فاقدتي حس اتصال مطول.' },
      { en: 'Very hot water guarantees burn neuropathy reduced sensation.', ar: 'ماء ساخن جداً يضمن حرقاً اعتلال عصبي إحساس منخفض.' },
      { en: 'Ignoring request leaves cold discomfort trust unaddressed patient.', ar: 'تجاهل طلب يترك انزعاج برد ثقة دون معالجة مريض.' },
      { en: 'Correct — explain burn risk warm socks safe alternative.', ar: 'صحيح — اشرح خطر حرق جوارب دافئة بديل آمن.' },
    ],
  },
  'q-L05-011-06': {
    vignette: { en: 'Diabetes ingrowing toenail ulceration specialist podiatry referral needed.', ar: 'سكري ظفر قدم منغرز تقرح إحالة علاج أقدام متخصص لازمة.' },
    optionRationales: [
      { en: 'Correct — diabetes ingrowing toenail podiatry referral ulcer risk.', ar: 'صحيح — سكري ظفر منغرز إحالة أقدام خطر قرحة.' },
      { en: 'Healthy long nails routine care safely nurse patient.', ar: 'أظافر طويلة صحية رعاية روتينية بأمان ممرضة مريض.' },
      { en: 'Daily walking healthy feet no specialist referral indication.', ar: 'مشي يومي قدمان صحيتان لا دلالة إحالة متخصص.' },
      { en: 'Healed ankle sprain unrelated nail specialist care need.', ar: 'التواء كاحل ملتئم لا صلة له بحاجة رعاية ظفر متخصص.' },
    ],
  },
  'q-L05-011-07': {
    vignette: { en: 'Black heel diabetes necrosis deep infection neuropathy circulation hidden.', ar: 'كعب أسود سكري نخر عدوى عميقة اعتلال عصبي دورة مخفية.' },
    optionRationales: [
      { en: 'Routine review waiting necrosis infection progresses diabetic heel.', ar: 'انتظار مراجعة روتينية نخر عدوى يتقدم كعب سكري.' },
      { en: 'Correct — report immediately possible tissue death black heel.', ar: 'صحيح — أبلغ فوراً موت نسيج محتمل كعب أسود.' },
      { en: 'Dry dressing only covers necrosis without urgent assessment.', ar: 'ضمادة جافة فقط تغطي نخراً دون تقييم عاجل.' },
      { en: 'Rubbing circulation damages necrotic tissue spreads infection deeper.', ar: 'فرك دورة يضر نسيجاً نخراً ينشر عدوى أعمق.' },
    ],
  },
  'q-L05-011-08': {
    vignette: { en: 'Toe clefts trapped moisture fungal infection maceration skin breakdown.', ar: 'شقوق أصابع رطوبة محبوسة عدوى فطرية نقع انهيار جلد.' },
    optionRationales: [
      { en: 'Powder saving trivial beside fungal maceration prevention purpose.', ar: 'توفير بودرة تافه بجانب هدف منع نقع فطري.' },
      { en: 'Nail growth unrelated drying toe cleft moisture control.', ar: 'نمو ظفر لا صلة له بتجفيف تحكم رطوبة شقوق.' },
      { en: 'Correct — trapped moisture fungal infection maceration toe clefts.', ar: 'صحيح — رطوبة محبوسة عدوى فطرية نقع شقوق أصابع.' },
      { en: 'Warming feet comfort, moisture infection prevention main reason.', ar: 'تدفئة قدمين راحة منع عدوى رطوبة سبب رئيسي.' },
    ],
  },
  'q-L05-011-09': {
    vignette: { en: 'Matted hair pain detangling sections dignity consent cutting preservation.', ar: 'شعر متشابك ألم فك تشابك أقسام كرامة موافقة قص حفظ.' },
    optionRationales: [
      { en: 'Cutting without asking violates consent dignity hair identity.', ar: 'قص دون سؤال ينتهك موافقة كرامة هوية شعر.' },
      { en: 'Quick comb pulling pain scalp damage hair breakage.', ar: 'سحب مشط سريع ألم ضرر فروة تكسر شعر.' },
      { en: 'Leaving uncombed scalp inspection hygiene dignity neglected patient.', ar: 'ترك دون تمشيط فحص فروة نظافة كرامة مهملة مريض.' },
      { en: 'Correct — detangling product gentle sections stop pain increases.', ar: 'صحيح — منتج فك تشابك أقسام لطيفة توقف ألم يزيد.' },
    ],
  },
  'q-L05-011-10': {
    vignette: { en: 'Patterned upper arm bruising fragile skin safeguarding objective description.', ar: 'كدمات ذراع علوية منمطة جلد هش حماية وصف موضوعي.' },
    optionRationales: [
      { en: 'Correct — describe pattern precisely document escalate safeguarding route.', ar: 'صحيح — صف نمطاً بدقة وثق صعّد مسار حماية.' },
      { en: 'Cuff assumption guesses patterned injury harm possible explanation.', ar: 'افتراض كفة يخمن إصابة منمطة أذى تفسير محتمل.' },
      { en: 'Fragile skin label dismisses patterned bruising safeguarding signal.', ar: 'وصف جلد هش يستبعد كدمات منمطة إشارة حماية.' },
      { en: 'Family explanation alone cannot replace safeguarding objective assessment.', ar: 'شرح عائلة وحده لا يستبدل تقييم حماية موضوعي.' },
    ],
  },
  'q-L05-011-11': {
    vignette: { en: 'Painless diabetic ulcer black rim foul smell deep infection.', ar: 'قرحة سكري غير مؤلمة حافة سوداء رائحة كريهة عدوى عميقة.' },
    optionRationales: [
      { en: 'Dry heel skin moisturise monitor, not most urgent.', ar: 'جلد كعب جاف رطب راقب لا أعجل.' },
      { en: 'Correct — painless ulcer necrosis odour deep infection urgent.', ar: 'صحيح — قرحة غير مؤلمة نخر رائحة عدوى عميقة عاجلة.' },
      { en: 'Long toenail routine care unless ingrowing diabetic complication.', ar: 'ظفر طويل رعاية روتينية ما لم انغراس مضاعفة سكري.' },
      { en: 'Pale nail bed assess circulation, less urgent necrosis.', ar: 'سرير ظفر شاحب قيّم دورة أقل إلحاحاً نخر.' },
    ],
  },
  'q-L05-011-12': {
    vignette: { en: 'Cannot reach feet no family dependent care planned daily.', ar: 'لا يستطيع وصول قدمين لا عائلة رعاية معتمدة مخططة يومياً.' },
    optionRationales: [
      { en: 'Waiting ask patient cannot see reach feet request.', ar: 'انتظار سؤال مريض لا يرى يصل قدمين طلباً.' },
      { en: 'Visiting patient help inappropriate privacy infection accountability care.', ar: 'مساعدة مريض زائر غير مناسبة خصوصية عدوى مساءلة رعاية.' },
      { en: 'Correct — foot inspection care daily plan planned proactively.', ar: 'صحيح — فحص قدم رعاية خطة يومية مخططة استباقياً.' },
      { en: 'Podiatry only referral delays daily inspection dependent feet.', ar: 'إحالة أقدام فقط تؤخر فحصاً يومياً قدمين معتمدتين.' },
    ],
  },
  // quiz-NV-L05-012 — Feeding and Swallowing Assistance — Practice Questions
  'q-L05-012-01': {
    vignette: { en: 'Feeding unprepared patient aspiration prescribed diet consistency swallow safety.', ar: 'إطعام مريض غير مستعد استنشاق حمية موصوفة قوام سلامة بلع.' },
    optionRationales: [
      { en: 'Correct — diet order fluid consistency swallow safety check first.', ar: 'صحيح — أمر حمية قوام سائل سلامة بلع افحص أولاً.' },
      { en: 'Preferences only ignores prescribed consistency aspiration risk plan.', ar: 'تفضيلات فقط تتجاهل قواماً موصوفاً خطة خطر استنشاق.' },
      { en: 'Ward menu choices irrelevant individual swallow safety prescription.', ar: 'خيارات قائمة عنبر لا صلة لها بوصفة سلامة بلع فردية.' },
      { en: 'Visitor schedule social timing, not feeding safety check.', ar: 'جدول زوار توقيت اجتماعي لا فحص سلامة إطعام.' },
    ],
  },
  'q-L05-012-02': {
    vignette: { en: 'Upright chin slightly down airway protection swallowing feeding position.', ar: 'منتصب ذقن أسفل قليلاً حماية مجرى بلع وضع إطعام.' },
    optionRationales: [
      { en: 'Flat back pooling food fluid airway aspiration risk.', ar: 'ظهر مسطح تجمع طعام سائل خطر استنشاق مجرى.' },
      { en: 'Correct — sitting upright ninety degrees chin slightly down.', ar: 'صحيح — جلوس منتصب تسعين درجة ذقن أسفل قليلاً.' },
      { en: 'Left side lying swallowing control airway protection poor.', ar: 'استلقاء جانب أيسر تحكم بلع حماية مجرى ضعيفة.' },
      { en: 'Head tilted back opens airway food fluid entry.', ar: 'رأس مائل خلفاً يفتح مجرى دخول طعام سائل.' },
    ],
  },
  'q-L05-012-03': {
    vignette: { en: 'Full mouth another spoonful commonest choking feeding cause hospital.', ar: 'فم ممتلئ ملعقة أخرى سبب اختناق إطعام أشيع مستشفى.' },
    optionRationales: [
      { en: 'Two spoons quick succession overfills mouth choking aspiration.', ar: 'ملعقتان تتابع سريع تفرطان ملء فم اختناق استنشاق.' },
      { en: 'Talking eating opens airway food fluid aspiration entry.', ar: 'كلام أكل يفتح مجرى دخول طعام سائل استنشاق.' },
      { en: 'Correct — wait mouth empty before next spoonful feeding.', ar: 'صحيح — انتظر فماً فارغاً قبل ملعقة إطعام تالية.' },
      { en: 'Lying back feeding gravity directs food airway aspiration.', ar: 'استلقاء خلفاً إطعام جاذبية توجه طعاماً مجرى استنشاق.' },
    ],
  },
  'q-L05-012-04': {
    vignette: { en: 'Swallow assessment pending small sips soft food silent aspiration.', ar: 'تقييم بلع معلق رشفات صغيرة طعام لين استنشاق صامت.' },
    optionRationales: [
      { en: 'Soft food before assessment still aspirates silently airway.', ar: 'طعام لين قبل تقييم ما يزال يستنشق صامتاً مجرى.' },
      { en: 'Thickened fluids unassessed consistency prescription unknown aspiration risk.', ar: 'سوائل مثخنة قوام غير مقيم وصفة مجهولة خطر استنشاق.' },
      { en: 'Small spoon volume still enters unassessed swallow airway.', ar: 'حجم ملعقة صغيرة ما يزال يدخل بلعاً غير مقيم مجرى.' },
      { en: 'Correct — nil by mouth until swallow assessment completed.', ar: 'صحيح — ممنوع فموياً حتى يكتمل تقييم بلع.' },
    ],
  },
  'q-L05-012-05': {
    vignette: { en: 'Wet gurgly voice fluid vocal cords coughing saturation falling.', ar: 'صوت مبلل غرغري سائل أحبال صوتية سعال تشبع هابط.' },
    optionRationales: [
      { en: 'Correct — wet gurgly voice swallowing suggests aspiration stop.', ar: 'صحيح — صوت مبلل غرغري بلع يوحي استنشاقاً توقف.' },
      { en: 'Smile enjoyment sign, not aspiration meal warning.', ar: 'ابتسامة علامة استمتاع لا تحذير استنشاق وجبة.' },
      { en: 'Increased appetite recovery sign, not fluid airway entry.', ar: 'شهية متزايدة علامة تعافٍ لا دخول سائل مجرى.' },
      { en: 'Dry mouth hydration issue, not wet voice aspiration.', ar: 'جفاف فم قضية ترطيب لا استنشاق صوت مبلل.' },
    ],
  },
  'q-L05-012-06': {
    vignette: { en: 'Right facial weakness food pocketed weak cheek choking aspiration.', ar: 'ضعف وجه أيمن طعام محبوس خد ضعيف اختناق استنشاق.' },
    optionRationales: [
      { en: 'Right weak side pocketing food chewing clearing difficulty.', ar: 'جانب أيمن ضعيف حبس طعام صعوبة مضغ إخلاء.' },
      { en: 'Correct — left stronger mouth side chew clear easier.', ar: 'صحيح — جانب فم أيسر أقوى مضغ إخلاء أسهل.' },
      { en: 'Front feeding approach irrelevant weak cheek pocketing risk.', ar: 'نهج إطعام أمامي لا صلة له بخطر حبس خد ضعيف.' },
      { en: 'Avoiding oral entirely unnecessary stronger side feeding works.', ar: 'تجنب فموي كلياً غير لازم إطعام جانب أقوى يعمل.' },
    ],
  },
  'q-L05-012-07': {
    vignette: { en: 'Half meals two days poor intake assessment dietitian escalation.', ar: 'نصف وجبات يومان تناول ضعيف تقييم تصعيد أخصائي تغذية.' },
    optionRationales: [
      { en: 'Recording silent poor intake malnutrition progresses unassessed team.', ar: 'تسجيل صامت تناول ضعيف سوء تغذية يتقدم دون تقييم فريق.' },
      { en: 'Supplement ordering secretly bypasses assessment dietitian team plan.', ar: 'طلب مكمل سراً يتجاوز تقييماً خطة فريق تغذية.' },
      { en: 'Correct — record intake escalate team dietitian poor eating.', ar: 'صحيح — سجل تناولاً صعّد فريقاً أخصائي تغذية أكل ضعيف.' },
      { en: 'Threat persuasion coercion dignity appetite cause unaddressed harm.', ar: 'إقناع تهديد إكراه كرامة سبب شهية غير معالج ضرر.' },
    ],
  },
  'q-L05-012-08': {
    vignette: { en: 'Dementia mealtime calm quiet prompts chew swallow attention overwhelm.', ar: 'وجبة خرف هدوء صمت تنبيهات مضغ بلع انتباه إرهاق.' },
    optionRationales: [
      { en: 'Busy television room overwhelms attention aspiration risk dementia.', ar: 'غرفة تلفاز مزدحمة ترهق انتباهاً خطر استنشاق خرف.' },
      { en: 'Several foods once choice overload unsafe swallow attention.', ar: 'أطعمة عدة مرة حمل اختيار انتباه بلع غير آمن.' },
      { en: 'Quick feeding tray deadline choking aspiration rushed swallow.', ar: 'إطعام سريع موعد صينية اختناق استنشاق بلع متعجل.' },
      { en: 'Correct — calm quiet one food prompts chew swallow.', ar: 'صحيح — هدوء صمت طعام واحد تنبيهات مضغ بلع.' },
    ],
  },
  'q-L05-012-09': {
    vignette: { en: 'Upright after meal gravity residual food reflux aspiration reduction.', ar: 'منتصب بعد وجبة جاذبية طعام متبقٍ ارتجاع تقليل استنشاق.' },
    optionRationales: [
      { en: 'Correct — reduces reflux aspiration residual food gravity down.', ar: 'صحيح — يقلل ارتجاعاً استنشاق طعام متبقٍ جاذبية أسفل.' },
      { en: 'Fat digestion only narrow, aspiration reflux main reason.', ar: 'هضم دهن فقط ضيق استنشاق ارتجاع سبب رئيسي.' },
      { en: 'Constipation prevention mobility fibre fluids, not postmeal upright.', ar: 'منع إمساك حركة ألياف سوائل لا انتصاب بعد وجبة.' },
      { en: 'Bed making saving convenience irrelevant aspiration safety positioning.', ar: 'توفير صنع سرير راحة لا صلة لها بوضع سلامة استنشاق.' },
    ],
  },
  'q-L05-012-10': {
    vignette: { en: 'Stroke cough thin fluids soft food managed aspiration highest.', ar: 'سكتة سعال سوائل رقيقة طعام لين مدار استنشاق أعلى.' },
    optionRationales: [
      { en: 'Continuing thin slowly coughing aspiration risk persists stroke.', ar: 'استمرار رقيق ببطء سعال خطر استنشاق يبقى سكتة.' },
      { en: 'Correct — stop thin report swallow assessment thickened fluids.', ar: 'صحيح — أوقف رقيقاً أبلغ تقييم بلع سوائل مثخنة.' },
      { en: 'Straw thin fluids faster uncontrolled bolus aspiration risk.', ar: 'قشة سوائل رقيقة أسرع لقمة غير متحكم خطر استنشاق.' },
      { en: 'Permanent oral stopping excessive soft food managed safely.', ar: 'إيقاف فموي دائم مفرط طعام لين مدار بأمان.' },
    ],
  },
  'q-L05-012-11': {
    vignette: { en: 'Silent pale unresponsive feeding airway obstruction possible emergency meal.', ar: 'صامت شاحب غير مستجيب إطعام انسداد مجرى طارئ محتمل وجبة.' },
    optionRationales: [
      { en: 'Water wash down obstructed airway aspiration worsens blockage.', ar: 'ماء غسل أسفل مجرى مسدود استنشاق يفاقم انسداداً.' },
      { en: 'Continuing slowly feeding obstructed unresponsive patient catastrophic aspiration.', ar: 'استمرار إطعام ببطء مريض مسدود غير مستجيب استنشاق كارثي.' },
      { en: 'Correct — stop feeding call help manage airway obstruction.', ar: 'صحيح — أوقف إطعاماً اطلب مساعدة أدر انسداد مجرى.' },
      { en: 'Document observe delays emergency airway obstruction response minutes.', ar: 'وثق راقب يؤخر استجابة طارئة انسداد مجرى دقائق.' },
    ],
  },
  'q-L05-012-12': {
    vignette: { en: 'Dysphagia whole day upright consistency oral care supervision meals.', ar: 'عسر بلع يوم كامل انتصاب قوام رعاية فم إشراف وجبات.' },
    optionRationales: [
      { en: 'Lunch supervision only breakfast dinner aspiration unprotected meals.', ar: 'إشراف غداء فقط فطور عشاء استنشاق وجبات غير محمية.' },
      { en: 'Breakfast thickened only later thin fluids aspiration risk.', ar: 'مثخن فطور فقط سوائل رقيقة لاحقة خطر استنشاق.' },
      { en: 'Different feeder each time consistency technique supervision variation.', ar: 'مطعم مختلف كل مرة تباين قوام تقنية إشراف.' },
      { en: 'Correct — upright prescribed consistency oral care supervision every meal.', ar: 'صحيح — منتصب قوام موصوف رعاية فم إشراف كل وجبة.' },
    ],
  },
  // quiz-NV-L05-013 — Elimination Care: Bedpan, Urinal and Bowel Care — Practice Questions
  'q-L05-013-01': {
    vignette: { en: 'Cold metal bedpan discomfort relaxation urine stool passing difficulty.', ar: 'مبولة معدن بارد انزعاج استرخاء صعوبة مرور بول براز.' },
    optionRationales: [
      { en: 'Warming comfort measure, sterilisation requires cleaning disinfection process.', ar: 'تدفئة إجراء راحة تعقيم يتطلب عملية تنظيف تطهير.' },
      { en: 'Correct — cold metal uncomfortable harder patient relax elimination.', ar: 'صحيح — معدن بارد مزعج أصعب استرخاء مريض إخراجاً.' },
      { en: 'Spillage prevention positioning handling, not pan temperature warming.', ar: 'منع انسكاب وضع مناولة لا تدفئة حرارة مبولة.' },
      { en: 'Odour reduction cleaning disposal, warming comfort relaxation purpose.', ar: 'تقليل رائحة تنظيف تخلص تدفئة راحة استرخاء هدف.' },
    ],
  },
  'q-L05-013-02': {
    vignette: { en: 'Perineal cleaning direction bowel organisms urethra contamination prevention women.', ar: 'اتجاه تنظيف عجان كائنات أمعاء إحليل منع تلوث نساء.' },
    optionRationales: [
      { en: 'Back front carries bowel organisms toward urethra infection.', ar: 'خلف أمام يحمل كائنات أمعاء نحو إحليل عدوى.' },
      { en: 'Circles redistribute organisms perineum urethra contamination risk cleaning.', ar: 'دوائر تعيد توزيع كائنات عجان إحليل خطر تلوث تنظيف.' },
      { en: 'Correct — front to back prevents bowel urethra contamination.', ar: 'صحيح — أمام خلف يمنع تلوث أمعاء إحليل.' },
      { en: 'Dry cloth only smears organisms skin breakdown moisture.', ar: 'قماش جاف فقط يلطخ كائنات انهيار جلد رطوبة.' },
    ],
  },
  'q-L05-013-03': {
    vignette: { en: 'Black tarry stool melaena digested blood upper gastrointestinal bleeding.', ar: 'براز أسود قطراني تغوط دموي دم مهضوم نزف هضمي علوي.' },
    optionRationales: [
      { en: 'Normal recording misses melaena bleeding urgent review need.', ar: 'تسجيل طبيعي يفوّت نزف تغوط دموي حاجة مراجعة عاجلة.' },
      { en: 'Feeling well bleeding large before pain appears sometimes.', ar: 'شعور جيد نزف كبير قبل ظهور ألم أحياناً.' },
      { en: 'Laxative treatment worsens bleeding assessment delay bowel stimulation.', ar: 'علاج ملين يفاقم تأخر تقييم نزف تحفيز أمعاء.' },
      { en: 'Correct — report possible upper gastrointestinal bleeding check observations.', ar: 'صحيح — أبلغ نزفاً هضمياً علوياً محتملاً افحص قياسات.' },
    ],
  },
  'q-L05-013-04': {
    vignette: { en: 'Hospital constipation fluids fibre mobility toileting privacy meals routine.', ar: 'إمساك مستشفى سوائل ألياف حركة تبول خصوصية وجبات روتين.' },
    optionRationales: [
      { en: 'Correct — fluids fibre mobility toileting routine prevent constipation.', ar: 'صحيح — سوائل ألياف حركة روتين تبول تمنع إمساكاً.' },
      { en: 'Long-term stimulant laxatives dependence cramping cause unaddressed basics.', ar: 'ملينات محفزة طويلة اعتماد مغص سبب أساسيات غير معالجة.' },
      { en: 'Bed rest inactivity slows bowel motility constipation worsening hospital.', ar: 'راحة سرير خمول يبطئ حركة أمعاء إمساك متفاقم مستشفى.' },
      { en: 'Fluid restriction hardens stool worsens hospital constipation risk.', ar: 'تقييد سوائل يصلب برازاً يفاقم خطر إمساك مستشفى.' },
    ],
  },
  'q-L05-013-05': {
    vignette: { en: 'Four days no bowels distended abdomen obstruction flatus assessment.', ar: 'أربعة أيام لا أمعاء بطن منتفخ انسداد تقييم غازات.' },
    optionRationales: [
      { en: 'Strong laxative obstruction perforation pain worsening before assessment.', ar: 'ملين قوي انسداد ثقب ألم متفاقم قبل تقييم.' },
      { en: 'Correct — assess bowel sounds flatus discomfort escalate distension.', ar: 'صحيح — قيّم أصوات أمعاء غازات انزعاجاً صعّد انتفاخاً.' },
      { en: 'Assuming constipation waiting obstruction missed distended abdomen danger.', ar: 'افتراض إمساك انتظار انسداد فائت خطر بطن منتفخ.' },
      { en: 'Restricting fluids dehydration hardens stool obstruction assessment delayed.', ar: 'تقييد سوائل جفاف يصلب برازاً تقييم انسداد مؤجل.' },
    ],
  },
  'q-L05-013-06': {
    vignette: { en: 'New confusion incontinence older infection constipation medicines delirium investigation.', ar: 'تشوش جديد سلس مسن عدوى إمساك أدوية تحقيق هذيان.' },
    optionRationales: [
      { en: 'Dementia assumption misses acute delirium infection medicine causes.', ar: 'افتراض خرف يفوّت أسباب هذيان حاد عدوى دواء.' },
      { en: 'Fluid restriction dehydration delirium worsens wetting cause untreated.', ar: 'تقييد سوائل جفاف هذيان يفاقم سبب تبليل غير معالج.' },
      { en: 'Correct — check urinary infection constipation medicines delirium contributors.', ar: 'صحيح — افحص عدوى بولية إمساكاً أدوية مساهمات هذيان.' },
      { en: 'Catheter infection delirium risks without investigating incontinence cause.', ar: 'قسطرة عدوى مخاطر هذيان دون تحقيق سبب سلس.' },
    ],
  },
  'q-L05-013-07': {
    vignette: { en: 'Burning urine dysuria cloudy offensive fever frequency confusion infection.', ar: 'حرقان بول عسر تبول غائم كريه حمى تكرار تشوش عدوى.' },
    optionRationales: [
      { en: 'Drinking less concentrates urine worsens infection dysuria symptoms.', ar: 'شرب أقل يركز بولاً يفاقم عدوى أعراض عسر تبول.' },
      { en: 'Normal ignoring dysuria urinary infection missed older confusion.', ar: 'طبيعي تجاهل عسر تبول عدوى بولية فائتة تشوش مسن.' },
      { en: 'Enema bowel procedure unrelated dysuria urinary infection assessment.', ar: 'حقنة إجراء أمعاء لا صلة لها بتقييم عسر تبول عدوى.' },
      { en: 'Correct — record check cloudy offensive urine report dysuria.', ar: 'صحيح — سجل افحص بولاً غائماً كريهاً أبلغ عسر تبول.' },
    ],
  },
  'q-L05-013-08': {
    vignette: { en: 'Bedpan hard rim sacrum skin pressure damage prolonged sitting.', ar: 'حافة مبولة صلبة عجز جلد ضرر ضغط جلوس مطول.' },
    optionRationales: [
      { en: 'Correct — hard rim sacrum skin pressure damage risk.', ar: 'صحيح — حافة صلبة عجز جلد خطر ضرر ضغط.' },
      { en: 'Uncomfortable only understates pressure injury vulnerable sacral skin.', ar: 'مزعج فقط يقلل إصابة ضغط جلد عجز هش.' },
      { en: 'Pan cold comfort issue, rim pressure tissue harm.', ar: 'مبولة باردة قضية راحة ضغط حافة ضرر نسيج.' },
      { en: 'Urine output increase unrelated prolonged bedpan rim pressure.', ar: 'زيادة نتاج بول لا صلة لها بضغط حافة مبولة مطول.' },
    ],
  },
  'q-L05-013-09': {
    vignette: { en: 'Incontinent skin gentle pH cleanser pat barrier moisture damage.', ar: 'جلد سلس منظف لطيف حموضة تربيت حاجز ضرر رطوبة.' },
    optionRationales: [
      { en: 'Strong soap rubbing strips skin barrier moisture damage.', ar: 'صابون قوي فرك يجرد حاجز جلد ضرر رطوبة.' },
      { en: 'Correct — pH-balanced cleanser pat dry barrier cream protection.', ar: 'صحيح — منظف متوازن حموضة تربيت جاف كريم حاجز حماية.' },
      { en: 'Plastic skin sheet traps urine moisture maceration breakdown.', ar: 'ملاءة بلاستيك جلد تحبس بولاً رطوبة نقع انهيار.' },
      { en: 'Pad once shift urine against skin hours damage.', ar: 'حفاض مرة وردية بول ضد جلد ساعات ضرر.' },
    ],
  },
  'q-L05-013-10': {
    vignette: { en: 'Overflow diarrhoea hard abdomen impaction antidiarrhoeal worsens obstruction treatment.', ar: 'إسهال فيض بطن صلب انحشار مضاد إسهال يفاقم انسداداً علاجاً.' },
    optionRationales: [
      { en: 'Giving ordered impaction diarrhoea treatment worsens obstruction underlying.', ar: 'إعطاء موصوف علاج إسهال انحشار يفاقم انسداداً كامناً.' },
      { en: 'Double dose intensifies impaction obstruction harm antidiarrhoeal effect.', ar: 'جرعة مضاعفة تكثف ضرر انسداد انحشار أثر مضاد إسهال.' },
      { en: 'Correct — question order impaction cause different treatment needed.', ar: 'صحيح — اسأل أمراً سبب انحشار علاج مختلف لازم.' },
      { en: 'Withholding fluids dehydration impaction harder stool obstruction worsening.', ar: 'حجب سوائل جفاف انحشار براز أصلب انسداد متفاقم.' },
    ],
  },
  'q-L05-013-11': {
    vignette: { en: 'Very low platelets suppository rectal trauma bleeding risk route.', ar: 'صفائح منخفضة جداً تحميلة صدمة مستقيم خطر نزف طريق.' },
    optionRationales: [
      { en: 'Gentle insertion still rectal trauma severe thrombocytopenia bleeding.', ar: 'إدخال لطيف ما يزال صدمة مستقيم نزف نقص صفائح شديد.' },
      { en: 'Two suppositories doubles rectal trauma bleeding risk exposure.', ar: 'تحميلتان تضاعفان صدمة مستقيم تعرض خطر نزف.' },
      { en: 'Enema rectal trauma larger bleeding risk thrombocytopenia patient.', ar: 'حقنة صدمة مستقيم خطر نزف أكبر مريض نقص صفائح.' },
      { en: 'Correct — check team before suppository bleeding risk high.', ar: 'صحيح — افحص فريقاً قبل تحميلة خطر نزف عالٍ.' },
    ],
  },
  'q-L05-013-12': {
    vignette: { en: 'Bowel record descriptive change detection treatment team consistency colour.', ar: 'سجل أمعاء وصفي كشف تغير علاج فريق قوام لون.' },
    optionRationales: [
      { en: 'Correct — date amount consistency colour pain straining record.', ar: 'صحيح — تاريخ كمية قوام لون ألم إجهاد سجل.' },
      { en: 'Bowels open vague amount consistency colour change hidden.', ar: 'أمعاء مفتوحة غامض كمية قوام لون تغير مخفي.' },
      { en: 'Used bedpan equipment fact, stool characteristics absent record.', ar: 'استخدم مبولة حقيقة معدات خصائص براز غائبة سجل.' },
      { en: 'No complaints subjective absence, bowel output undescribed team.', ar: 'لا شكاوى غياب ذاتي نتاج أمعاء غير موصوف فريق.' },
    ],
  },
  // quiz-NV-L05-014 — Medical Asepsis in Daily Care — Practice Questions
  'q-L05-014-01': {
    vignette: { en: 'Five moments hand hygiene patient contact clean procedures timing.', ar: 'خمس لحظات نظافة يدين اتصال مريض إجراءات نظيفة توقيت.' },
    optionRationales: [
      { en: 'Visible soiling only misses invisible organism transfer moments.', ar: 'اتساخ مرئي فقط يفوّت لحظات نقل كائنات غير مرئية.' },
      { en: 'Shift start once hands recontaminate every patient contact.', ar: 'بدء وردية مرة يدان تتلوثان مجدداً كل اتصال مريض.' },
      { en: 'Correct — before after contact before clean procedures hygiene.', ar: 'صحيح — قبل بعد اتصال قبل إجراءات نظيفة نظافة.' },
      { en: 'Gloves worn still hand hygiene removal contact moments.', ar: 'قفازات ملبوسة ما تزال نظافة يدين إزالة لحظات اتصال.' },
    ],
  },
  'q-L05-014-02': {
    vignette: { en: 'Visibly soiled hands spore infection soap water mechanical removal.', ar: 'يدان متسختان مرئياً عدوى أبواغ صابون ماء إزالة ميكانيكية.' },
    optionRationales: [
      { en: 'Viral infection type alone gel often sufficient hands clean.', ar: 'نوع عدوى فيروسية وحده جل كافٍ غالباً يدان نظيفتان.' },
      { en: 'Patient asleep contact still organism transfer hygiene moments.', ar: 'مريض نائم اتصال ما يزال نقل كائنات لحظات نظافة.' },
      { en: 'Busy shift workload never suspends soap water indications.', ar: 'عبء وردية مزدحمة لا يعلق أبداً دلالات صابون ماء.' },
      { en: 'Correct — visible soiling spore-forming infection gel insufficient hands.', ar: 'صحيح — اتساخ مرئي عدوى مكونة أبواغ جل غير كافٍ يدين.' },
    ],
  },
  'q-L05-014-03': {
    vignette: { en: 'Gloves contact protection removal hand cleaning immediately after use.', ar: 'قفازات حماية اتصال إزالة تنظيف يدين فوراً بعد استخدام.' },
    optionRationales: [
      { en: 'Correct — remove gloves clean hands immediately after contact.', ar: 'صحيح — أزل قفازات نظف يدين فوراً بعد اتصال.' },
      { en: 'Washing gloves next patient organisms glove integrity transfer.', ar: 'غسل قفازات مريض تالٍ كائنات سلامة قفاز نقل.' },
      { en: 'Whole shift gloves cross-contaminate surfaces patients environment continuously.', ar: 'قفازات وردية كاملة تلوث متقاطع أسطح مرضى بيئة باستمرار.' },
      { en: 'Gloves substitute hygiene hands contaminated removal microperforations organisms.', ar: 'قفازات بديل نظافة يدان ملوثتان إزالة ثقوب دقيقة كائنات.' },
    ],
  },
  'q-L05-014-04': {
    vignette: { en: 'Medical asepsis clean contaminated separation daily surgical sterile field.', ar: 'تعقيم طبي نظيف ملوث فصل يومي جراحي مجال معقم.' },
    optionRationales: [
      { en: 'Sterilising all equipment surgical asepsis sterile field standard.', ar: 'تعقيم كل معدات تعقيم جراحي معيار مجال معقم.' },
      { en: 'Correct — keep clean items away contaminated ones daily.', ar: 'صحيح — أبقِ عناصر نظيفة بعيداً ملوثة يومياً.' },
      { en: 'Gloves all care cross-contamination hand hygiene still required.', ar: 'قفازات كل رعاية تلوث متقاطع نظافة يدين ما تزال لازمة.' },
      { en: 'Weekly ward cleaning environment schedule, not asepsis separation.', ar: 'تنظيف عنبر أسبوعي جدول بيئة لا فصل تعقيم.' },
    ],
  },
  'q-L05-014-05': {
    vignette: { en: 'Care order less contaminated immunocompromised infected wound cross-infection reduction.', ar: 'ترتيب رعاية أقل تلوثاً ضعيف مناعة جرح مصاب تقليل عدوى متقاطعة.' },
    optionRationales: [
      { en: 'Infected wound first carries organisms immunocompromised patient next.', ar: 'جرح مصاب أولاً يحمل كائنات مريض ضعيف مناعة تالياً.' },
      { en: 'Same time both impossible hands equipment cross-contamination guaranteed.', ar: 'وقت نفسه كلاهما مستحيل يدان معدات تلوث متقاطع مضمون.' },
      { en: 'Correct — immunocompromised before infected wound less more contaminated.', ar: 'صحيح — ضعيف مناعة قبل جرح مصاب أقل أكثر تلوثاً.' },
      { en: 'Older wound first age irrelevant contamination order principle.', ar: 'جرح أكبر أولاً عمر لا صلة له بمبدأ ترتيب تلوث.' },
    ],
  },
  'q-L05-014-06': {
    vignette: { en: 'Shared stethoscope patients cleaned specified product between each use.', ar: 'سماعة مشتركة مرضى تنظف منتج محدد بين كل استخدام.' },
    optionRationales: [
      { en: 'Shift-end cleaning shared equipment organisms patient patient transfer.', ar: 'تنظيف نهاية وردية معدات مشتركة كائنات نقل مريض مريض.' },
      { en: 'One nurse only still multiple patients shared stethoscope.', ar: 'ممرضة واحدة فقط ما يزال مرضى عدة سماعة مشتركة.' },
      { en: 'Dry cloth wiping spreads organisms no disinfection product.', ar: 'مسح قماش جاف ينشر كائنات لا منتج تطهير.' },
      { en: 'Correct — clean between patients specified product stethoscope shared.', ar: 'صحيح — نظف بين مرضى منتج محدد سماعة مشتركة.' },
    ],
  },
  'q-L05-014-07': {
    vignette: { en: 'Wound irrigation splashing mucous membranes mask eye protection criterion.', ar: 'ري جرح رش أغشية مخاطية قناع حماية عين معيار.' },
    optionRationales: [
      { en: 'Correct — wound irrigation splash risk mask eye protection.', ar: 'صحيح — ري جرح خطر رش قناع حماية عين.' },
      { en: 'Temperature taking no splash mucous membrane risk routine.', ar: 'أخذ حرارة لا رش خطر غشاء مخاطي روتيني.' },
      { en: 'Bed making linen dust routine precautions no splash.', ar: 'صنع سرير غبار بياضات احتياطات روتينية لا رش.' },
      { en: 'Weight recording scales contact no splash eye risk.', ar: 'تسجيل وزن ميزان اتصال لا رش خطر عين.' },
    ],
  },
  'q-L05-014-08': {
    vignette: { en: 'Protective removal dirtiest gloves apron mask eye hygiene after.', ar: 'إزالة حماية أقذر قفازات مئزر قناع عين نظافة بعد.' },
    optionRationales: [
      { en: 'Mask first gloves contaminated hands face mucous membranes.', ar: 'قناع أولاً قفازات ملوثة يدان وجه أغشية مخاطية.' },
      { en: 'Correct — gloves apron mask eye protection hand hygiene after.', ar: 'صحيح — قفازات مئزر قناع حماية عين نظافة يدين بعد.' },
      { en: 'All once contaminated surfaces skin clothing face transfer.', ar: 'الكل مرة أسطح ملوثة جلد ملابس وجه نقل.' },
      { en: 'Apron mask gloves dirtiest gloves last contaminate everything.', ar: 'مئزر قناع قفازات أقذر قفازات أخيراً تلوث كل شيء.' },
    ],
  },
  'q-L05-014-09': {
    vignette: { en: 'Clostridioides spores alcohol resist soap water dedicated equipment removal.', ar: 'أبواغ كلوستريديويدس كحول يقاوم صابون ماء معدات مخصصة إزالة.' },
    optionRationales: [
      { en: 'Gel only shared equipment spores survive alcohol transfer.', ar: 'جل فقط معدات مشتركة أبواغ تبقى نقل كحول.' },
      { en: 'Gloves skip hygiene hands spores removal soap needed.', ar: 'قفازات تخطي نظافة يدان أبواغ إزالة صابون لازم.' },
      { en: 'Correct — soap water handwash dedicated equipment spore diarrhoea.', ar: 'صحيح — صابون ماء غسل يدين معدات مخصصة إسهال أبواغ.' },
      { en: 'Dry cloth cleaning spreads spores surfaces hands environment.', ar: 'تنظيف قماش جاف ينشر أبواغاً أسطحاً يدين بيئة.' },
    ],
  },
  'q-L05-014-10': {
    vignette: { en: 'Colleague patients without hand hygiene direct respectful feedback escalation.', ar: 'زميل مرضى دون نظافة يدين تغذية مباشرة محترمة تصعيد.' },
    optionRationales: [
      { en: 'Anonymous report without speaking misses immediate correction moment.', ar: 'بلاغ مجهول دون كلام يفوّت لحظة تصحيح فورية.' },
      { en: 'Silence conflict avoidance organisms transfer patients unsafe practice.', ar: 'صمت تجنب صراع كائنات نقل مرضى ممارسة غير آمنة.' },
      { en: 'Cleaning equipment ignore hands route transmission colleague behaviour.', ar: 'تنظيف معدات تجاهل طريق يدين نقل سلوك زميل.' },
      { en: 'Correct — speak directly respectfully time escalate if continues.', ar: 'صحيح — تكلم مباشرة احتراماً وقتاً صعّد إن استمر.' },
    ],
  },
  'q-L05-014-11': {
    vignette: { en: 'Multi-resistant organism bay contact precautions cohort isolate policy rooms.', ar: 'كائن متعدد مقاومة عنبر احتياطات اتصال تجميع عزل سياسة غرف.' },
    optionRationales: [
      { en: 'Correct — contact precautions cohort isolate policy allows priority.', ar: 'صحيح — احتياطات اتصال تجميع عزل سياسة تسمح أولوية.' },
      { en: 'Moving others secretly spreads organism communication policy breach.', ar: 'نقل آخرين سراً ينشر كائناً خرق سياسة تواصل.' },
      { en: 'Gloves procedures only contact surfaces bay transmission continues.', ar: 'قفازات إجراءات فقط أسطح اتصال نقل عنبر يستمر.' },
      { en: 'Weekly bay cleaning organism surfaces hands daily transmission.', ar: 'تنظيف عنبر أسبوعي كائن أسطح يدان نقل يومي.' },
    ],
  },
  'q-L05-014-12': {
    vignette: { en: 'Ward outbreak hands shared equipment moments transmission dominant route.', ar: 'تفشي عنبر يدان معدات مشتركة لحظات نقل طريق مهيمن.' },
    optionRationales: [
      { en: 'Night staffing contributes pressure, transmission route hands equipment.', ar: 'عاملو ليل يساهمون ضغطاً طريق نقل يدان معدات.' },
      { en: 'Correct — shared equipment hands not cleaned right moments.', ar: 'صحيح — معدات مشتركة يدان لا تنظفان لحظات صحيحة.' },
      { en: 'Poor documentation record failure, not organism transmission route.', ar: 'توثيق ضعيف فشل سجل لا طريق نقل كائنات.' },
      { en: 'Slow laundry linen logistics minor beside hands equipment.', ar: 'غسيل بطيء لوجستيات بياضات ثانوي بجانب يدين معدات.' },
    ],
  },
};
