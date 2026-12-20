/**
 * Phase 20 sample depth — quiz-NV-L08-037 (Hypoglycaemia).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: question text,
 * options and correct answers are NOT changed (owner rule: no Q/A
 * changes). Thresholds/amounts already present in the existing questions
 * are explained, not newly invented; treatment amounts belong to the
 * local protocol. English first, Arabic underneath. Draft study
 * material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const HYPOGLYCEMIA_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  'q-L08-037-01': {
    vignette: { en: 'A patient on insulin missed lunch and now feels shaky and sweaty; you check capillary glucose.', ar: 'مريض على الإنسولين فاته الغداء والآن يشعر بارتجاف وتعرق؛ تقيس سكر الدم الشعري.' },
    optionRationales: [
      { en: '7 mmol/L is above the treatment threshold — a normal-ish reading, not hypoglycaemia.', ar: '7 مليمول/لتر فوق عتبة العلاج — قراءة شبه طبيعية، لا هبوط سكر.' },
      { en: 'Correct — below 4 mmol/L is the widely taught “four is the floor” treatment threshold: treat, recheck, find the cause.', ar: 'صحيح — أقل من 4 مليمول/لتر هي عتبة العلاج الشائعة «الأربعة هي الحد»: عالج، أعد القياس، ابحث عن السبب.' },
      { en: '10 mmol/L is high, the opposite problem (hyperglycaemia).', ar: '10 مليمول/لتر مرتفعة، المشكلة المعاكسة (ارتفاع السكر).' },
      { en: '12 mmol/L is clearly hyperglycaemia, not a low.', ar: '12 مليمول/لتر ارتفاع سكر واضح، لا هبوط.' },
    ],
  },
  'q-L08-037-02': {
    vignette: { en: 'Early warning signs appear before the brain is starved of glucose — the body sounds an adrenaline alarm.', ar: 'علامات الإنذار المبكر تظهر قبل حرمان الدماغ من الغلوكوز — الجسم يطلق إنذار الأدرينالين.' },
    optionRationales: [
      { en: 'Coma is a late neuroglycopenic sign — the brain without glucose — not an early adrenergic warning.', ar: 'الغيبوبة علامة متأخرة لنقص غلوكوز الدماغ، لا إنذار أدرينالين مبكر.' },
      { en: 'Seizure is also a severe neuroglycopenic event, not an early warning sign.', ar: 'النوبة أيضاً حدث شديد لنقص غلوكوز الدماغ، لا علامة إنذار مبكر.' },
      { en: 'Correct — sweating and tremor (with palpitations, hunger, anxiety) are adrenergic/autonomic warnings: act on them early.', ar: 'صحيح — التعرق والارتجاف (مع خفقان وجوع وقلق) إنذارات أدرينالية/ذاتية: تصرف عندها مبكراً.' },
      { en: 'Slurred speech is neuroglycopenic — the brain already short of glucose — and can mimic stroke.', ar: 'تلعثم الكلام نقص غلوكوز دماغ — الدماغ محروم أصلاً — وقد يشبه السكتة.' },
    ],
  },
  'q-L08-037-03': {
    vignette: { en: 'The patient is awake, talking and swallowing safely, with a low capillary glucose.', ar: 'المريض مستيقظ ويتحدث ويبلع بأمان، وسكر الدم الشعري منخفض.' },
    optionRationales: [
      { en: 'Insulin lowers glucose further — it would deepen the emergency.', ar: 'الإنسولين يخفض السكر أكثر — سيعمّق الطارئ.' },
      { en: 'Chocolate’s fat slows glucose absorption, so it is too slow as first treatment.', ar: 'دهن الشوكولاتة يبطئ امتصاص الغلوكوز، فهي بطيئة جداً كعلاج أول.' },
      { en: 'Water contains no glucose and treats nothing.', ar: 'الماء بلا غلوكوز ولا يعالج شيئاً.' },
      { en: 'Correct — fast-acting carbohydrate as the local protocol directs, only while awake and swallowing safely, then recheck.', ar: 'صحيح — كربوهيدرات سريعة كما يوجه البروتوكول المحلي، فقط وهو مستيقظ ويبلع بأمان، ثم أعد القياس.' },
    ],
  },
  'q-L08-037-04': {
    vignette: { en: 'Treatment is given; the patient still feels shaky and you must decide when to remeasure.', ar: 'أُعطي العلاج؛ المريض ما زال مرتجفاً ويجب أن تقرر متى تعيد القياس.' },
    optionRationales: [
      { en: 'Correct — recheck after about 15 minutes (per protocol): recovering or not decides repeat treatment and escalation.', ar: 'صحيح — أعد القياس بعد نحو 15 دقيقة (حسب البروتوكول): التحسن أو عدمه يقرر تكرار العلاج والتصعيد.' },
      { en: 'Five hours leaves a possibly still-low patient unmonitored through the danger window.', ar: 'خمس ساعات تترك مريضاً قد يبقى منخفضاً دون مراقبة في فترة الخطر.' },
      { en: 'A day later is follow-up, not reassessment of an emergency treatment.', ar: 'بعد يوم متابعة، لا إعادة تقييم لعلاج طارئ.' },
      { en: 'A week later has no place in acute hypoglycaemia care.', ar: 'بعد أسبوع لا مكان له في رعاية هبوط السكر الحاد.' },
    ],
  },
  'q-L08-037-05': {
    vignette: { en: 'A patient is unconscious from hypoglycaemia and IV access cannot be obtained quickly.', ar: 'مريض فاقد الوعي من هبوط السكر ولا يمكن الحصول على وصول وريدي بسرعة.' },
    optionRationales: [
      { en: 'Oral juice in an unconscious patient risks aspiration — nothing by mouth.', ar: 'عصير بالفم لفاقد وعي خطر استنشاق — لا شيء بالفم.' },
      { en: 'Correct — intramuscular glucagon per protocol/prescription when there is no IV access and the patient cannot swallow, with urgent escalation and recovery position.', ar: 'صحيح — غلوكاغون عضلي حسب البروتوكول/الوصفة عند غياب الوصول الوريدي وعجز البلع، مع تصعيد عاجل ووضعية الإفاقة.' },
      { en: 'Oral chocolate has the same aspiration risk, and is slow even when swallowing is safe.', ar: 'الشوكولاتة بالفم نفس خطر الاستنشاق، وبطيئة حتى مع بلع آمن.' },
      { en: 'Doing nothing lets neuroglycopenia deepen toward seizure and brain injury.', ar: 'عدم فعل شيء يدع نقص غلوكوز الدماغ يتعمق نحو النوبة وإصابة الدماغ.' },
    ],
  },
  'q-L08-037-06': {
    vignette: { en: 'A patient on insulin and a cardiac medicine has lows without the usual shaky, sweaty warning.', ar: 'مريض على الإنسولين ودواء قلبي لديه هبوط دون إنذار الارتجاف والتعرق المعتاد.' },
    optionRationales: [
      { en: 'ACE inhibitors do not mask the adrenergic warning signs.', ar: 'مثبطات ACE لا تخفي علامات الإنذار الأدرينالية.' },
      { en: 'Statins have no effect on hypoglycaemia warning signs.', ar: 'الستاتينات بلا تأثير على علامات إنذار هبوط السكر.' },
      { en: 'Correct — beta blockers blunt tremor and palpitations, so lows can arrive “silently”; teach glucose checking instead of relying on symptoms.', ar: 'صحيح — حاصرات بيتا تخفف الارتجاف والخفقان، فقد يأتي الهبوط «صامتاً»؛ علّم قياس السكر بدل الاعتماد على الأعراض.' },
      { en: 'Antibiotics do not mask adrenergic warnings (illness itself can change glucose needs).', ar: 'المضادات الحيوية لا تخفي الإنذارات الأدرينالية (المرض نفسه قد يغير احتياج السكر).' },
    ],
  },
  'q-L08-037-07': {
    vignette: { en: 'Glucagon works by releasing stored liver glycogen — think about whose stores are empty.', ar: 'الغلوكاغون يعمل بإطلاق غليكوجين الكبد المخزن — فكّر مخزون من فارغ.' },
    optionRationales: [
      { en: 'A healthy adult has full glycogen stores, so glucagon should work.', ar: 'بالغ سليم مخزون غليكوجينه ممتلئ، فيجب أن يعمل الغلوكاغون.' },
      { en: 'After exercise stores may be lower, but this is not the classic non-responder.', ar: 'بعد المجهود قد ينخفض المخزون، لكن هذه ليست حالة عدم الاستجابة الكلاسيكية.' },
      { en: 'A child who just ate has glycogen available to release.', ar: 'طفل أكل للتو لديه غليكوجين متاح للإطلاق.' },
      { en: 'Correct — chronic alcohol misuse depletes glycogen and blocks glucose production, so glucagon may fail; IV glucose and escalation are needed.', ar: 'صحيح — إساءة الكحول المزمنة تستنزف الغليكوجين وتمنع إنتاج الغلوكوز، فقد يفشل الغلوكاغون؛ يلزم غلوكوز وريدي وتصعيد.' },
    ],
  },
  'q-L08-037-08': {
    vignette: { en: 'Glucose is back above the threshold and symptoms have settled; lunch is still two hours away.', ar: 'عاد السكر فوق العتبة وهدأت الأعراض؛ والغداء ما زال بعد ساعتين.' },
    optionRationales: [
      { en: 'Correct — a longer-acting carbohydrate/meal prevents recurrence while insulin or glucose-lowering medicines are still acting.', ar: 'صحيح — كربوهيدرات أطول مفعولاً/وجبة تمنع التكرار بينما الإنسولين أو أدوية خفض السكر ما زالت تعمل.' },
      { en: 'The snack is about glucose stability, not blood-pressure control.', ar: 'الوجبة الخفيفة لاستقرار السكر، لا لضبط ضغط الدم.' },
      { en: 'Weight gain is not the purpose; preventing another low is.', ar: 'زيادة الوزن ليست الغرض؛ منع هبوط آخر هو الغرض.' },
      { en: 'Thirst is a hyperglycaemia symptom, unrelated here.', ar: 'العطش عرض ارتفاع سكر، لا علاقة له هنا.' },
    ],
  },
  'q-L08-037-09': {
    vignette: { en: 'A driver who uses insulin asks what to check before a long journey.', ar: 'سائق يستخدم الإنسولين يسأل ما يفحص قبل رحلة طويلة.' },
    optionRationales: [
      { en: 'Feeling fine is unreliable — awareness of lows can be impaired, and driving while low endangers everyone.', ar: 'الشعور بالتحسن غير موثوق — إدراك الهبوط قد يكون ضعيفاً، والقيادة أثناء الهبوط خطر على الجميع.' },
      { en: 'Correct — check glucose before driving and treat / do not drive if below the locally advised threshold (taught here as 5 mmol/L); follow local licensing guidance and keep treatment in the car.', ar: 'صحيح — قِس السكر قبل القيادة وعالج / لا تقد إن كان أقل من العتبة المنصوح بها محلياً (تُدرّس هنا 5 مليمول/لتر)؛ واتبع إرشادات الترخيص المحلية واحمل العلاج في السيارة.' },
      { en: 'Skipping checks removes the only reliable warning before driving.', ar: 'تخطي القياس يزيل الإنذار الموثوق الوحيد قبل القيادة.' },
      { en: 'Alcohol increases hypoglycaemia risk and impairs driving — doubly dangerous.', ar: 'الكحول يزيد خطر هبوط السكر ويضعف القيادة — خطر مضاعف.' },
    ],
  },
  'q-L08-037-10': {
    vignette: { en: 'A confused patient with alcohol misuse is hypoglycaemic and cannot swallow safely.', ar: 'مريض مرتبك مع إساءة كحول سكره منخفض ولا يستطيع البلع بأمان.' },
    optionRationales: [
      { en: 'Insulin would deepen the low and prolong the emergency.', ar: 'الإنسولين سيعمّق الهبوط.' },
      { en: 'Oral chocolate risks aspiration in a confused patient and acts too slowly.', ar: 'الشوكولاتة بالفم خطر استنشاق في مريض مرتبك وتعمل ببطء شديد.' },
      { en: 'Correct — IV glucose to treat the low, with thiamine per protocol because alcohol misuse risks Wernicke encephalopathy, plus urgent escalation and monitoring.', ar: 'صحيح — غلوكوز وريدي لعلاج الهبوط، مع ثيامين حسب البروتوكول لأن إساءة الكحول تهدد باعتلال فيرنيكه، مع تصعيد عاجل ومراقبة.' },
      { en: 'No treatment allows brain glucose starvation to progress.', ar: 'بلا علاج يتقدم حرمان الدماغ من الغلوكوز.' },
    ],
  },
  'q-L08-037-11': {
    vignette: { en: 'Fifteen minutes after fast-acting carbohydrate, the recheck is still below the threshold.', ar: 'بعد خمس عشرة دقيقة من الكربوهيدرات السريعة، إعادة القياس ما زالت دون العتبة.' },
    optionRationales: [
      { en: 'Insulin is the opposite of what a still-low patient needs.', ar: 'الإنسولين عكس ما يحتاجه مريض ما زال منخفضاً.' },
      { en: 'Stopping treatment while still low abandons the patient in the danger zone.', ar: 'إيقاف العلاج وهو ما زال منخفضاً يترك المريض في منطقة الخطر.' },
      { en: 'Discharge while still hypoglycaemic is unsafe.', ar: 'الخروج وسكره ما زال منخفضاً غير آمن.' },
      { en: 'Correct — repeat fast-acting treatment per protocol and recheck again; escalate if it stays low or swallowing/consciousness worsens.', ar: 'صحيح — كرر العلاج السريع حسب البروتوكول وأعد القياس مجدداً؛ وصعّد إن بقي منخفضاً أو ساء البلع/الوعي.' },
    ],
  },
  'q-L08-037-12': {
    vignette: { en: 'An older adult on insulin has had three unexplained lows this month, eating normally.', ar: 'مسن على الإنسولين لديه ثلاثة هبوطات غير مفسرة هذا الشهر، ويأكل طبيعياً.' },
    optionRationales: [
      { en: 'Correct — recurrent unexplained lows need prescriber dose review and kidney-function check, because reduced clearance prolongs insulin action; also review meals, other medicines and awareness.', ar: 'صحيح — هبوطات متكررة غير مفسرة تحتاج مراجعة الواصف للجرعة وفحص وظائف الكلى، لأن انخفاض التصفية يطيل مفعول الإنسولين؛ وراجع أيضاً الوجبات والأدوية الأخرى والإدراك.' },
      { en: 'No action invites a severe episode, fall or injury.', ar: 'بلا إجراء يدعو نوبة شديدة أو سقوطاً أو إصابة.' },
      { en: 'More insulin would worsen the pattern.', ar: 'إنسولين أكثر سيزيد النمط سوءاً.' },
      { en: 'Weight gain does not explain or fix recurrent lows.', ar: 'زيادة الوزن لا تفسر الهبوطات المتكررة ولا تصلحها.' },
    ],
  },
};
