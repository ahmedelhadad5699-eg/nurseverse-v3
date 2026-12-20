/**
 * Phase 146 question depth, batch 146 — icu-quiz-01 (Critical Care Quiz), mh-quiz-01 (Mental Health Quiz), neph-quiz-01 (Dialysis & Nephrology Quiz), ob-quiz-01 (Obstetrics & Maternity Quiz), onc-quiz-01 (Oncology Nursing Quiz), peds-quiz-01 (Pediatrics Quiz).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH146_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // icu-quiz-01 — Critical Care Quiz
  'icu-q01': {
    vignette: { en: 'Patient noisy stridor, cannot speak full sentences, distressed breathing.', ar: 'مريض صرير صاخب لا يتكلم جملاً كاملة تنفسه مضطرب.' },
    optionRationales: [
      { en: 'Correct — noisy airway, broken speech mean threatened airway first', ar: 'صحيح — مجرى صاخب وكلام متقطع يعني مجرى مهدداً أولاً' },
      { en: 'breathing assessment follows securing threatened airway immediately first', ar: 'تقييم تنفس يلي تأمين مجرى مهدد فوراً أولاً' },
      { en: 'circulation matters after airway obstruction is addressed urgently', ar: 'دورة تهم بعد معالجة انسداد مجرى هواء عاجلاً' },
      { en: 'exposure examination waits until airway threat controlled safely', ar: 'فحص تعرض ينتظر ضبط تهديد مجرى هواء بأمان' },
    ],
  },
  'icu-q02': {
    vignette: { en: 'Ventilator high-pressure alarm sounds; nurse checks tube and patient.', ar: 'إنذار ضغط مرتفع منفسة يرن وممرضة تفحص أنبوباً ومريضاً.' },
    optionRationales: [
      { en: 'disconnection causes low-pressure, not high-pressure, ventilator alarm sounding', ar: 'انفصال يسبب إنذار ضغط منخفض لا مرتفعاً بالمنفسة' },
      { en: 'Correct — secretions obstruct tube, raising pressure needed deliver breath', ar: 'صحيح — إفرازات تسد أنبوباً رافعة ضغطاً لازماً توصيل نفس' },
      { en: 'spontaneous breathing alone does not explain high pressure', ar: 'تنفس تلقائي وحده لا يفسر ضغطاً مرتفعاً بالمنفسة' },
      { en: 'low oxygen supply triggers oxygen, not pressure, alarm', ar: 'إمداد أكسجين منخفض يطلق إنذار أكسجين لا ضغط' },
    ],
  },
  'icu-q03': {
    vignette: { en: 'Ventilated patient PEEP setting reviewed during intensive care round.', ar: 'إعداد PEEP مريض منفس يراجع أثناء جولة عناية مركزة.' },
    optionRationales: [
      { en: 'extra oxygen is FiO2 role, not PEEP purpose', ar: 'أكسجين إضافي دور FiO2 لا غرض PEEP أساساً' },
      { en: 'Correct — end-expiratory pressure keeps alveoli open between breaths continuously', ar: 'صحيح — ضغط نهاية زفير يبقي حويصلات مفتوحة بين أنفاس' },
      { en: 'PEEP does not stop spontaneous breathing efforts occurring', ar: 'PEEP لا يوقف جهود تنفس تلقائية تحدث بالمريض' },
      { en: 'blood pressure measured separately, not by PEEP setting', ar: 'ضغط دم يقاس منفصلاً لا بإعداد PEEP بالمنفسة' },
    ],
  },
  'icu-q04': {
    vignette: { en: 'Family says patient different despite low early warning score.', ar: 'أسرة تقول مريض مختلف رغم درجة إنذار مبكر منخفضة.' },
    optionRationales: [
      { en: 'routine round delay ignores change from baseline warning', ar: 'تأخير جولة روتينية يتجاهل تحذير تغير خط أساس' },
      { en: 'Correct — judgement and family concern override reassuring score alone', ar: 'صحيح — حكم وقلق أسرة يتجاوزان درجة مطمئنة وحدها سريرياً' },
      { en: 'discharge would abandon patient showing unexplained baseline change', ar: 'خروج يهجر مريضاً يظهر تغير خط أساس غير مفسر' },
      { en: 'repeating score alone does not assess underlying cause', ar: 'تكرار درجة وحدها لا يقيم سبباً كامناً بالمريض' },
    ],
  },
  'icu-q05': {
    vignette: { en: 'Collapsed patient assessed using structured ABCDE approach steps sequentially.', ar: 'مريض منهار يقيم نهج ABCDE منظم خطوات متتابعة سريرياً.' },
    optionRationales: [
      { en: 'breathing follows airway; blocked airway prevents ventilation entirely', ar: 'تنفس يلي مجرى ومجرى مسدود يمنع تهوية تماماً' },
      { en: 'Correct — airway first because obstruction kills fastest downstream everything', ar: 'صحيح — مجرى أولاً لأن انسداداً يقتل أسرع كل ما بعده' },
      { en: 'circulation assessment follows airway and breathing secured first', ar: 'تقييم دورة يلي تأمين مجرى وتنفس أولاً دائماً' },
      { en: 'disability glucose check comes after ABC stabilised first', ar: 'فحص عجز وغلوكوز يأتي بعد تثبيت ABC أولاً' },
    ],
  },
  'icu-q06': {
    vignette: { en: 'Severe COPD patient prescribed controlled oxygen target range today.', ar: 'مريض COPD شديد وصف نطاق هدف أكسجين مضبوط اليوم.' },
    optionRationales: [
      { en: 'full saturation risks worsening carbon dioxide retention dangerously', ar: 'تشبع كامل يعرض لتفاقم احتباس ثاني أكسيد كربون' },
      { en: 'higher range suits most patients without retention risk', ar: 'نطاق أعلى يناسب معظم مرضى دون خطر احتباس' },
      { en: 'Correct — lower controlled range balances oxygenation against retention risk', ar: 'صحيح — نطاق مضبوط أقل يوازن أكسجة ضد خطر احتباس' },
      { en: 'maximum mask oxygen is uncontrolled and potentially harmful', ar: 'أكسجين قناع أقصى غير مضبوط وضار محتملاً بالمريض' },
    ],
  },
  'icu-q07': {
    vignette: { en: 'Circulation assessment finds capillary refill four seconds, cool peripheries.', ar: 'تقييم دورة يجد إعادة امتلاء شعري أربع ثوانٍ وأطراف باردة.' },
    optionRationales: [
      { en: 'over two seconds is abnormal, not normal perfusion', ar: 'فوق ثانيتين غير طبيعي لا إرواء طبيعي بالمريض' },
      { en: 'Correct — prolonged refill suggests poor perfusion or shock state', ar: 'صحيح — إعادة مطولة تشير إرواءً ضعيفاً أو حالة صدمة' },
      { en: 'nail bed alone does not explain prolonged refill', ar: 'سرير ظفر وحده لا يفسر إعادة امتلاء مطولة' },
      { en: 'waiting hour delays recognising shock needing urgent treatment', ar: 'انتظار ساعة يؤخر تعرف صدمة محتاجة علاجاً عاجلاً' },
    ],
  },
  'icu-q08': {
    vignette: { en: 'Confused patient disability step includes bedside test always performed.', ar: 'خطوة عجز مريض مشوش تشمل اختبار سرير يؤدى دائماً.' },
    optionRationales: [
      { en: 'Correct — hypoglycaemia mimics stroke; glucose checked every confused patient', ar: 'صحيح — نقص سكر يحاكي سكتة وغلوكوز يفحص كل مشوش' },
      { en: 'chest X-ray is not disability step bedside test', ar: 'أشعة صدر ليست اختبار سرير خطوة عجز' },
      { en: 'blood count results arrive too late bedside decision', ar: 'نتائج عد دم تصل متأخرة قرار سرير فوري' },
      { en: 'urinalysis does not exclude immediate hypoglycaemia brain emergency', ar: 'تحليل بول لا يستبعد طارئ نقص سكر دماغي فوري' },
    ],
  },
  'icu-q09': {
    vignette: { en: 'Ward patient deteriorates gradually; observations trend over several hours.', ar: 'مريض جناح يتدهور تدريجياً وملاحظات تتجه عبر ساعات عديدة.' },
    optionRationales: [
      { en: 'blood pressure falls late, after compensation finally fails', ar: 'ضغط دم ينخفض متأخراً بعد فشل تعويض أخيراً' },
      { en: 'Correct — respiratory rate rises hours before pressure falls usually', ar: 'صحيح — معدل تنفس يرتفع ساعات قبل انخفاض ضغط عادة' },
      { en: 'low fever is less sensitive early deterioration marker', ar: 'حمى منخفضة علامة تدهور مبكر أقل حساسية سريرياً' },
      { en: 'appetite reduction is vague, slow, non-specific deterioration sign', ar: 'انخفاض شهية علامة تدهور غامضة بطيئة غير نوعية' },
    ],
  },
  'icu-q10': {
    vignette: { en: 'Ventilated patient suddenly develops high airway pressures and alarm.', ar: 'مريض منفس يصاب فجأة ضغوط مجرى مرتفعة وإنذار منفسة.' },
    optionRationales: [
      { en: 'silencing alarm ignores obstruction or patient problem developing', ar: 'إسكات إنذار يتجاهل انسداداً أو مشكلة مريض تتطور' },
      { en: 'raising pressure limit masks cause, risks lung injury', ar: 'رفع حد ضغط يخفي سبباً ويعرض لإصابة رئة' },
      { en: 'Correct — assess patient, tubing kinks secretions, treat cause first', ar: 'صحيح — قيم مريضاً وانثناءات أنابيب وإفرازات وعالج سبباً أولاً' },
      { en: 'reducing oxygen worsens hypoxia without fixing obstruction cause', ar: 'تقليل أكسجين يفاقم نقصه دون إصلاح سبب انسداد' },
    ],
  },
  // mh-quiz-01 — Mental Health Quiz
  'mh-q01': {
    vignette: { en: 'Nurse talks with distressed patient about recent bad news.', ar: 'ممرضة تتحدث مريضاً مضطرباً عن أخبار سيئة أخيرة تلقاها.' },
    optionRationales: [
      { en: 'false reassurance dismisses feelings and blocks honest conversation', ar: 'طمأنة زائفة تستبعد مشاعر وتحجب محادثة صادقة علاجية' },
      { en: 'Correct — reflecting back shows heard, checks understanding of meaning', ar: 'صحيح — عكس كلام يظهر سماعاً ويفحص فهم معنى مقصود' },
      { en: 'arguing until agreement destroys trust and therapeutic alliance', ar: 'جدال حتى اتفاق يدمر ثقة وتحالفاً علاجياً قائماً' },
      { en: 'quick advice before listening misses person actual concern', ar: 'نصيحة سريعة قبل سماع تفوت قلق شخص فعلي' },
    ],
  },
  'mh-q02': {
    vignette: { en: 'Patient pacing, shouting, becoming agitated and aggressive on ward.', ar: 'مريض يذرع يصرخ يصبح مضطرباً وعدوانياً بجناح نفسي.' },
    optionRationales: [
      { en: 'crowding and touching escalate agitation and assault risk', ar: 'ازدحام ولمس يصعدان اضطراباً وخطر اعتداء بالمريض' },
      { en: 'Correct — calm distance exit slow speech choice de-escalate safely', ar: 'صحيح — هدوء مسافة مخرج كلام بطيء خيار يهدئ بأمان' },
      { en: 'matching raised voice fuels confrontation and arousal further', ar: 'مطابقة صوت مرتفع تغذي مواجهة وإثارة أكثر بعد' },
      { en: 'leaving silently abandons risk without alerting team members', ar: 'مغادرة صامتة تهجر خطراً دون تنبيه أعضاء فريق' },
    ],
  },
  'mh-q03': {
    vignette: { en: 'Student hesitates asking depressed patient directly about suicide thoughts.', ar: 'طالب يتردد سؤال مريض مكتئب مباشرة أفكار انتحار لديه.' },
    optionRationales: [
      { en: 'asking does not plant idea; avoidance misses risk', ar: 'سؤال لا يزرع فكرة وتجنب يفوت خطراً قائماً' },
      { en: 'Correct — direct asking opens door help, enables honest assessment', ar: 'صحيح — سؤال مباشر يفتح باب مساعدة ويتيح تقييماً صادقاً' },
      { en: 'depression is exactly when asking matters most clinically', ar: 'اكتئاب بالضبط حين يهم سؤال أكثر سريرياً للمريض' },
      { en: 'yearly asking misses changing risk between those times', ar: 'سؤال سنوي يفوت خطراً متغيراً بين تلك أوقات' },
    ],
  },
  'mh-q04': {
    vignette: { en: 'Risk assessment compares several patients suicidal thoughts and plans.', ar: 'تقييم خطر يقارن مرضى عديدين أفكاراً وخطط انتحار مختلفة.' },
    optionRationales: [
      { en: 'vague thoughts, support, no plan lower relative risk', ar: 'أفكار غامضة ودعم دون خطة خطر نسبي أقل' },
      { en: 'Correct — specific plan, means access, previous attempt highest risk', ar: 'صحيح — خطة محددة ووصول وسائل ومحاولة سابقة أعلى خطر' },
      { en: 'sadness after bad day alone lower risk pattern', ar: 'حزن بعد يوم سيئ وحده نمط خطر أقل' },
      { en: 'future worry alone lacks plan means attempt history', ar: 'قلق مستقبل وحده يفتقد خطة ووسائل وتاريخ محاولة' },
    ],
  },
  'mh-q05': {
    vignette: { en: 'Nurse suspects suicide risk and asks patient directly today.', ar: 'ممرضة تشتبه خطر انتحار وتسأل مريضاً مباشرة اليوم بعيادة.' },
    optionRationales: [
      { en: 'evidence shows asking does not increase suicide risk', ar: 'دليل يظهر سؤالاً لا يرفع خطر انتحار مريض' },
      { en: 'Correct — calm direct question enables assessment and safety planning', ar: 'صحيح — سؤال مباشر هادئ يتيح تقييماً وتخطيط سلامة فعالاً' },
      { en: 'any trained clinician may ask, not psychiatrists only', ar: 'أي طبيب مدرب يسأل لا أطباء نفسيون فقط' },
      { en: 'documenting instead asking leaves risk completely unknown still', ar: 'توثيق بدل سؤال يترك خطراً مجهولاً تماماً بعد' },
    ],
  },
  'mh-q06': {
    vignette: { en: 'Patient voices active suicidal intent with specific plan ready.', ar: 'مريض يعبر نية انتحار نشطة بخطة محددة جاهزة تنفيذ.' },
    optionRationales: [
      { en: 'Correct — continuous observation, means removal, urgent team review first', ar: 'صحيح — ملاحظة مستمرة وإزالة وسائل ومراجعة فريق عاجلة أولاً' },
      { en: 'next month outpatient review leaves immediate danger unaddressed', ar: 'مراجعة عيادة شهراً تالياً تترك خطراً فورياً دون معالجة' },
      { en: 'family watching home cannot guarantee continuous safety observation', ar: 'مراقبة أسرة منزلاً لا تضمن ملاحظة سلامة مستمرة' },
      { en: 'distraction tomorrow ignores active intent plan present now', ar: 'إلهاء غداً يتجاهل نية نشطة وخطة حاضرة الآن' },
    ],
  },
  'mh-q07': {
    vignette: { en: 'Patient and nurse build practical suicide safety plan together.', ar: 'مريض وممرضة يبنيان خطة سلامة انتحار عملية معاً اليوم.' },
    optionRationales: [
      { en: 'promising never sad is unrealistic, not safety plan', ar: 'وعد عدم حزن أبداً غير واقعي لا خطة سلامة' },
      { en: 'Correct — warning signs coping contacts means restriction form plan', ar: 'صحيح — علامات تحذير وتكيف وجهات وتقييد وسائل تشكل خطة' },
      { en: 'blame list does not help coping during crisis', ar: 'قائمة لوم لا تساعد تكيفاً أثناء أزمة انتحار' },
      { en: 'cheerfulness contract is not evidence-based safety planning tool', ar: 'عقد بهجة ليس أداة تخطيط سلامة مبنية دليل' },
    ],
  },
  'mh-q08': {
    vignette: { en: 'Agitated patient needs de-escalation on busy mental health ward.', ar: 'مريض مضطرب يحتاج تهدئة بجناح صحة نفسية مزدحم اليوم.' },
    optionRationales: [
      { en: 'Correct — calm voice, distance, listening reduce arousal and risk', ar: 'صحيح — صوت هادئ ومسافة وسماع يقلل إثارة وخطراً معاً' },
      { en: 'arguing belief increases confrontation and patient arousal level', ar: 'جدال معتقد يرفع مواجهة ومستوى إثارة مريض أكثر' },
      { en: 'standing over patient signals dominance, escalates threat perception', ar: 'وقوف فوق مريض يشير هيمنة ويصعد إدراك تهديد' },
      { en: 'ignoring behaviour lets agitation build without intervention offered', ar: 'تجاهل سلوك يدع اضطراباً يبنى دون تدخل معروض' },
    ],
  },
  'mh-q09': {
    vignette: { en: 'Depressed patient suddenly calm after weeks deep despair observed.', ar: 'مريض مكتئب هادئ فجأة بعد أسابيع يأس عميق ملاحظ.' },
    optionRationales: [
      { en: 'gradual appetite return suggests genuine recovery, not warning', ar: 'عودة شهية تدريجية تشير تعافياً حقيقياً لا تحذيراً' },
      { en: 'Correct — sudden calm may mean decision made, plan relief', ar: 'صحيح — هدوء مفاجئ قد يعني قراراً اتخذ وارتياح خطة' },
      { en: 'sleeping longer alone is common depression symptom pattern', ar: 'نوم أطول وحده نمط عرض اكتئاب شائع معروف' },
      { en: 'medication questions show engagement, not paradoxical risk signal', ar: 'أسئلة أدوية تظهر مشاركة لا إشارة خطر متناقضة' },
    ],
  },
  'mh-q10': {
    vignette: { en: 'Patient asks nurse keep suicidal thoughts just between us.', ar: 'مريض يطلب ممرضة إبقاء أفكار انتحار بيننا فقط سراً.' },
    optionRationales: [
      { en: 'secrecy promise leaves team unable protect patient safety', ar: 'وعد سرية يترك فريقاً عاجزاً حماية سلامة مريض' },
      { en: 'Correct — honest limits: safety information shared with care team', ar: 'صحيح — حدود صادقة معلومة سلامة تشارك فريق رعاية كاملاً' },
      { en: 'changing subject avoids risk assessment patient just raised', ar: 'تغيير موضوع يتجنب تقييم خطر أثاره مريض تواً' },
      { en: 'writing down instead still needs team sharing urgently', ar: 'كتابة بدلاً ما تزال تحتاج مشاركة فريق عاجلاً' },
    ],
  },
  // neph-quiz-01 — Dialysis & Nephrology Quiz
  'neph-q01': {
    vignette: { en: 'Kidney patient peaked T waves, potassium critically high result.', ar: 'مريض كلى موجات T مدببة وبوتاسيوم مرتفع حرجاً بنتيجة.' },
    optionRationales: [
      { en: 'tomorrow recheck risks fatal arrhythmia tonight untreated meanwhile', ar: 'إعادة فحص غداً تعرض لاضطراب قاتل الليلة دون علاج' },
      { en: 'diet sheet far too slow for ECG changes', ar: 'ورقة غذاء بطيئة جداً لتغيرات تخطيط قلب حاضرة' },
      { en: 'Correct — urgent cardiac protection, shift potassium, protocol treatment immediately', ar: 'صحيح — حماية قلب عاجلة ونقل بوتاسيوم وعلاج بروتوكول فوراً' },
      { en: 'holding diuretic documenting ignores life-threatening hyperkalaemia emergency present', ar: 'حجب مدر وتوثيق يتجاهل طارئ فرط بوتاسيوم مهدد حياة' },
    ],
  },
  'neph-q02': {
    vignette: { en: 'Urine output very low several hours, nurse reviews chart.', ar: 'نتاج بول منخفض جداً ساعات عديدة وممرضة تراجع مخططاً.' },
    optionRationales: [
      { en: 'sustained low output is oliguria, not normal variation', ar: 'نتاج منخفض مستمر قلة بول لا تغير طبيعي' },
      { en: 'Correct — oliguria suggests acute kidney injury; assess report promptly', ar: 'صحيح — قلة بول تشير إصابة كلى حادة فقيم وأبلغ' },
      { en: 'oral fluids without reporting miss obstruction medicines causes', ar: 'سوائل فموية دون إبلاغ تفوت انسداداً وأسباب أدوية' },
      { en: 'flushing catheter silently misses kidney injury assessment entirely', ar: 'غسل قسطرة صامتاً يفوت تقييم إصابة كلى تماماً' },
    ],
  },
  'neph-q03': {
    vignette: { en: 'Dialysis patient fistula arm needs protection from routine procedures.', ar: 'ذراع ناسور مريض غسيل تحتاج حماية إجراءات روتينية يومية.' },
    optionRationales: [
      { en: 'gentle washing is safe, encouraged fistula arm care', ar: 'غسل لطيف آمن مشجع رعاية ذراع ناسور يومية' },
      { en: 'feeling thrill confirms fistula working, recommended check daily', ar: 'شعور اهتزاز يؤكد عمل ناسور فحص موصى يومياً' },
      { en: 'Correct — cuffs needles IV lines can clot damage fistula', ar: 'صحيح — أكمام وإبر وخطوط وريدية تخثر تتلف ناسوراً حيوياً' },
      { en: 'elevating arm pillow is harmless supportive positioning measure', ar: 'رفع ذراع وسادة وضع داعم غير ضار أبداً' },
    ],
  },
  'neph-q04': {
    vignette: { en: 'Peritoneal dialysis patient drained fluid cloudy, abdominal pain present.', ar: 'مريض غسيل بريتوني سائل مصروف عكر وألم بطن حاضر.' },
    optionRationales: [
      { en: 'normal protein loss does not cloud effluent painfully', ar: 'فقد بروتين طبيعي لا يعكر سائلاً مؤلماً بالبطن' },
      { en: 'Correct — cloudy effluent pain peritonitis; urgent unit contact culture', ar: 'صحيح — سائل عكر ألم التهاب بريتون واتصال وحدة عاجل وزرع' },
      { en: 'constipation does not cloud drained dialysis fluid appearance', ar: 'إمساك لا يعكر مظهر سائل غسيل مصروف أبداً' },
      { en: 'excess exchange fluid does not cause cloudy pain', ar: 'سائل تبادل زائد لا يسبب عكارة وألماً معاً' },
    ],
  },
  'neph-q05': {
    vignette: { en: 'Student recalls usual serum potassium reference range for adults.', ar: 'طالب يتذكر نطاق مرجع بوتاسيوم مصل معتاداً لبالغين أصحاء.' },
    optionRationales: [
      { en: 'that range far below survivable normal potassium values', ar: 'نطاق أقل بكثير قيم بوتاسيوم طبيعية قابلة بقاء' },
      { en: 'Correct — mid range is usual potassium reference, heart sensitive', ar: 'صحيح — نطاق متوسط مرجع بوتاسيوم معتاد وقلب حساس له' },
      { en: 'that range is dangerous hyperkalaemia, not normal reference', ar: 'نطاق فرط بوتاسيوم خطير لا مرجع طبيعي أبداً' },
      { en: 'that range belongs sodium, not serum potassium measurement', ar: 'نطاق يخص صوديوماً لا قياس بوتاسيوم مصل دم' },
    ],
  },
  'neph-q06': {
    vignette: { en: 'Potassium critically high; ECG checked for peaked T waves.', ar: 'بوتاسيوم مرتفع حرجاً وتخطيط يفحص موجات T مدببة.' },
    optionRationales: [
      { en: 'Correct — peaked T, urgent escalation, monitoring, prescribed treatment immediately', ar: 'صحيح — T مدببة وتصعيد عاجل ومراقبة وعلاج موصوف فوراً' },
      { en: 'flat trace documenting ignores arrhythmia risk from hyperkalaemia', ar: 'أثر مسطح وتوثيق يتجاهل خطر اضطراب فرط بوتاسيوم' },
      { en: 'slow pulse with hyperkalaemia needs action, not reassurance', ar: 'نبض بطيء مع فرط بوتاسيوم يحتاج تصرفاً لا طمأنة' },
      { en: 'widened P tomorrow recheck delays emergency treatment dangerously', ar: 'P واسعة وإعادة غداً تؤخر علاج طوارئ خطيراً' },
    ],
  },
  'neph-q07': {
    vignette: { en: 'Adult urine output threshold defines oliguria needing escalation today.', ar: 'عتبة نتاج بول بالغ تعرف قلة بول محتاجة تصعيداً اليوم.' },
    optionRationales: [
      { en: 'huge hourly volume is polyuria, opposite oliguria definition', ar: 'حجم ساعي ضخم بوال عكس تعريف قلة بول' },
      { en: 'Correct — below half unit weight hourly defines oliguria escalation', ar: 'صحيح — دون نصف وحدة وزن ساعياً يعرف قلة بول تصعيداً' },
      { en: 'that minute volume is enormous, not oliguria threshold', ar: 'حجم دقيقة ضخم لا عتبة قلة بول أبداً' },
      { en: 'any output wording ignores measured oliguria threshold definition', ar: 'صياغة أي نتاج تتجاهل تعريف عتبة قلة بول مقاسة' },
    ],
  },
  'neph-q08': {
    vignette: { en: 'Daily weight chart shows rapid one kilogram gain overnight.', ar: 'مخطط وزن يومي يظهر زيادة كيلوغرام سريعة طوال ليل.' },
    optionRationales: [
      { en: 'Correct — kilogram weight roughly litre retained fluid in body', ar: 'صحيح — كيلوغرام وزن تقريباً لتر سائل محتبس بجسم مريض' },
      { en: 'fat cannot accumulate that rapidly in one day', ar: 'دهن لا يتراكم بتلك سرعة بيوم واحد أبداً' },
      { en: 'same scale timing makes broken scale unlikely explanation', ar: 'ميزان وتوقيت نفسهما يجعلان كسر ميزان تفسيراً مستبعداً' },
      { en: 'rapid gain is fluid signal, not normal variation', ar: 'زيادة سريعة إشارة سائل لا تغير طبيعي أبداً' },
    ],
  },
  'neph-q09': {
    vignette: { en: 'Dialysis fistula checked each shift by ward nursing team.', ar: 'ناسور غسيل يفحص كل وردية فريق تمريض جناح مسؤول.' },
    optionRationales: [
      { en: 'blood pressure cuff can clot damage fistula arm', ar: 'كم ضغط دم قد يخثر يتلف ذراع ناسور' },
      { en: 'Correct — thrill bruit check, arm free cuffs needles tightness', ar: 'صحيح — فحص اهتزاز لغط وذراع حرة أكمام إبر ضيق' },
      { en: 'constant covering hides infection bleeding fistula changes signs', ar: 'تغطية مستمرة تخفي عدوى نزفاً تغيرات ناسور علامات' },
      { en: 'fistula IV fluids between sessions risks clotting damage', ar: 'سوائل وريدية ناسور بين جلسات تعرض لتخثر تلف' },
    ],
  },
  'neph-q10': {
    vignette: { en: 'Prescription review flags nephrotoxic drugs in kidney patient chart.', ar: 'مراجعة وصفة تنبه أدوية سامة كلى بمخطط مريض كلى.' },
    optionRationales: [
      { en: 'Correct — NSAIDs aminoglycosides contrast injure kidney, especially dehydrated patients', ar: 'صحيح — مضادات التهاب وأمينوغليكوزيدات وصبغة تؤذي كلى خاصة جافين' },
      { en: 'paracetamol antacids are not classic nephrotoxic drug group', ar: 'باراسيتامول ومضادات حموضة ليست مجموعة سامة كلى كلاسيكية' },
      { en: 'vitamins C D at usual doses not nephrotoxic', ar: 'فيتامينات C D بجرعات معتادة غير سامة كلى' },
      { en: 'antihistamines eye drops minimal systemic kidney injury risk', ar: 'مضادات هيستامين وقطرات عين خطر إصابة كلى ضئيل' },
    ],
  },
  // ob-quiz-01 — Obstetrics & Maternity Quiz
  'ob-q01': {
    vignette: { en: 'Labour stage one ends at full cervical dilatation point.', ar: 'مرحلة مخاض أولى تنتهي نقطة اتساع عنق رحم كامل.' },
    optionRationales: [
      { en: 'four centimetres is early active labour, not full', ar: 'أربعة سنتيمترات مخاض نشط مبكر لا اتساع كامل' },
      { en: 'six centimetres still stage one progressing toward full', ar: 'ستة سنتيمترات ما تزال مرحلة أولى تتقدم كاملاً' },
      { en: 'eight centimetres near full but stage one continues', ar: 'ثمانية سنتيمترات قرب كامل لكن مرحلة أولى تستمر' },
      { en: 'Correct — ten centimetres full dilatation ends stage one labour', ar: 'صحيح — عشرة سنتيمترات اتساع كامل ينهي مرحلة مخاض أولى' },
    ],
  },
  'ob-q02': {
    vignette: { en: 'Baby born; team awaits placenta delivery stage of labour.', ar: 'طفل ولد وفريق ينتظر مرحلة ولادة مشيمة مخاض تالية.' },
    optionRationales: [
      { en: 'stage one is dilatation before baby is born', ar: 'مرحلة أولى اتساع قبل ولادة طفل أصلاً' },
      { en: 'stage two ends with birth of baby itself', ar: 'مرحلة ثانية تنتهي ولادة طفل نفسه مباشرة بعدها' },
      { en: 'Correct — stage three baby birth to placenta delivery period', ar: 'صحيح — مرحلة ثالثة ولادة طفل لتسليم مشيمة فترة كاملة' },
      { en: 'stage four first hours after birth recovery monitoring', ar: 'مرحلة رابعة ساعات أولى بعد ولادة مراقبة تعافٍ' },
    ],
  },
  'ob-q03': {
    vignette: { en: 'Postpartum bleeding causes reviewed using four Ts framework together.', ar: 'أسباب نزف بعد ولادة تراجع إطار أربعة T معاً.' },
    optionRationales: [
      { en: 'thrombin clotting problems are less common cause overall', ar: 'مشاكل تخثر ثرومبين سبب أقل شيوعاً إجمالاً بالنزف' },
      { en: 'Correct — tone atony uterus not contracting commonest PPH cause', ar: 'صحيح — توتر ونى رحم لا ينقبض أشيع سبب نزف' },
      { en: 'retained tissue is one cause, not commonest', ar: 'نسيج محتبس سبب واحد لا أشيع أسباب نزف' },
      { en: 'cervical trauma tear less common than uterine atony', ar: 'تمزق رضح عنق أقل شيوعاً ونى رحم نفسه' },
    ],
  },
  'ob-q04': {
    vignette: { en: 'Thirty minutes post birth boggy uterus, tachycardia, ongoing bleeding.', ar: 'ثلاثون دقيقة بعد ولادة رحم رخو تسارع نزف مستمر.' },
    optionRationales: [
      { en: 'blood pressure falls late; waiting loses precious blood', ar: 'ضغط دم ينخفض متأخراً وانتظار يفقد دماً ثميناً' },
      { en: 'Correct — call help, massage uterus, atony bleeding needs action', ar: 'صحيح — نادِ مساعدة ودلك رحماً ونزف ونى يحتاج تصرفاً' },
      { en: 'discharge home with bleeding tachycardia is dangerously unsafe', ar: 'خروج منزل بنزف وتسارع غير آمن خطيراً تماماً' },
      { en: 'oral fluids alone cannot contract atonic bleeding uterus', ar: 'سوائل فموية وحدها لا تقبض رحماً وانياً نازفاً' },
    ],
  },
  'ob-q05': {
    vignette: { en: 'Vaginal birth blood loss measured against postpartum haemorrhage definition.', ar: 'فقد دم ولادة مهبلية يقاس ضد تعريف نزف بعد ولادة.' },
    optionRationales: [
      { en: 'that small loss is within normal birth loss', ar: 'فقد صغير ضمن فقد ولادة طبيعي معتاد تماماً' },
      { en: 'that loss still below vaginal PPH definition threshold', ar: 'فقد ما يزال دون عتبة تعريف نزف مهبلي' },
      { en: 'Correct — half litre or more defines vaginal postpartum haemorrhage', ar: 'صحيح — نصف لتر أو أكثر يعرف نزف بعد ولادة مهبلياً' },
      { en: 'that huge loss is severe, definition starts earlier', ar: 'فقد ضخم شديد وتعريف يبدأ أبكر بكثير منه' },
    ],
  },
  'ob-q06': {
    vignette: { en: 'Newly delivered woman bleeds heavily, uterus soft and boggy.', ar: 'امرأة ولدت حديثاً تنزف بشدة ورحمها رخو مترهل.' },
    optionRationales: [
      { en: 'Correct — fundal massage firms uterus, IV access, prescribed uterotonic', ar: 'صحيح — تدليك قاع يشد رحماً ووصول وريدي ومقبض موصوف' },
      { en: 'oral fluids reassurance cannot stop atonic uterine bleeding', ar: 'سوائل فموية وطمأنة لا توقف نزف رحم واني' },
      { en: 'sitting position does not contract boggy bleeding uterus', ar: 'وضع جلوس لا يقبض رحماً رخواً نازفاً أبداً' },
      { en: 'waiting doctor untouched loses blood every minute passing', ar: 'انتظار طبيب دون لمس يفقد دماً كل دقيقة' },
    ],
  },
  'ob-q07': {
    vignette: { en: 'Atonic postpartum haemorrhage needs first-line uterotonic medicine prescribed urgently.', ar: 'نزف ونى بعد ولادة يحتاج دواء مقبض خط أول موصوفاً عاجلاً.' },
    optionRationales: [
      { en: 'Correct — oxytocin contracts uterine muscle compressing bleeding vessels directly', ar: 'صحيح — أوكسيتوسين يقبض عضلة رحم ضاغطاً أوعية نازفة مباشرة' },
      { en: 'amoxicillin treats bacterial infection, not uterine atony bleeding', ar: 'أموكسيسيلين يعالج عدوى بكتيرية لا نزف ونى رحم' },
      { en: 'insulin lowers glucose, no uterotonic contraction effect whatsoever', ar: 'إنسولين يخفض سكراً بلا تأثير قبض رحم إطلاقاً' },
      { en: 'salbutamol relaxes smooth muscle, opposite needed uterine contraction', ar: 'سالبوتامول يرخي عضلة ملساء عكس قبض رحم لازم' },
    ],
  },
  'ob-q08': {
    vignette: { en: 'Student defines first stage labour process for examination revision.', ar: 'طالب يعرف عملية مرحلة مخاض أولى لمراجعة امتحان قادم.' },
    optionRationales: [
      { en: 'baby delivery is second stage, not first stage', ar: 'ولادة طفل مرحلة ثانية لا مرحلة أولى مخاض' },
      { en: 'Correct — cervical effacement dilation from contractions to full dilatation', ar: 'صحيح — امحاء واتساع عنق انقباضات لاتساع كامل مرحلة أولى' },
      { en: 'placenta delivery is third stage after baby born', ar: 'ولادة مشيمة مرحلة ثالثة بعد ولادة طفل مباشرة' },
      { en: 'first hour after birth is fourth stage recovery', ar: 'ساعة أولى بعد ولادة مرحلة رابعة تعافٍ ومراقبة' },
    ],
  },
  'ob-q09': {
    vignette: { en: 'Third stage placenta undelivered beyond expected time, bleeding continues.', ar: 'مشيمة مرحلة ثالثة غير مولودة بعد وقت متوقع ونزف يستمر.' },
    optionRationales: [
      { en: 'firm round uterus reassuring, not retained placenta warning', ar: 'رحم مشدود مستدير مطمئن لا تحذير مشيمة محتبسة' },
      { en: 'Correct — undelivered placenta continued bleeding suggests retention needing review', ar: 'صحيح — مشيمة غير مولودة ونزف مستمر يشير احتباساً محتاج مراجعة' },
      { en: 'baby temperature drop unrelated maternal retained placenta signs', ar: 'انخفاض حرارة طفل لا علاقة له علامات احتباس أم' },
      { en: 'mild cramping shrinking uterus is expected after birth', ar: 'تشنج خفيف ورحم ينكمش متوقع بعد ولادة طبيعياً' },
    ],
  },
  'ob-q10': {
    vignette: { en: 'Postpartum mother monitored routinely after delivery on ward today.', ar: 'أم بعد ولادة تراقب روتينياً بعد تسليم بجناح اليوم.' },
    optionRationales: [
      { en: 'Correct — fundal tone lochia vitals urine detect haemorrhage infection', ar: 'صحيح — توتر قاع وهلابة وعلامات وبول تكشف نزفاً عدوى' },
      { en: 'baby feeding alone misses maternal bleeding infection signs', ar: 'رضاعة طفل وحدها تفوت علامات نزف عدوى أم' },
      { en: 'blood type static, not routine postpartum monitoring focus', ar: 'فصيلة دم ثابتة لا تركيز مراقبة بعد ولادة' },
      { en: 'birth plan preferences do not detect postpartum complications', ar: 'تفضيلات خطة ولادة لا تكشف مضاعفات بعد ولادة' },
    ],
  },
  // onc-quiz-01 — Oncology Nursing Quiz
  'onc-q01': {
    vignette: { en: 'Vesicant chemotherapy infusion burning swelling at cannula site reported.', ar: 'تسريب كيميائي مهيج حرق تورم موقع قنية يبلغ فوراً.' },
    optionRationales: [
      { en: 'slowing continues extravasation into tissue thirty more minutes', ar: 'إبطاء يواصل تسرباً لنسيج ثلاثين دقيقة أخرى خطيرة' },
      { en: 'Correct — stop immediately, keep cannula, aspirate residual drug protocol', ar: 'صحيح — أوقف فوراً وأبقِ قنية واسحب دواء متبقياً بروتوكولاً' },
      { en: 'removing cannula first loses aspiration route for drug', ar: 'إزالة قنية أولاً تفقد طريق سحب دواء متسرب' },
      { en: 'flushing pushes more vesicant drug into surrounding tissue', ar: 'غسل يدفع دواءً مهيجاً أكثر لنسيج محيط مصاب' },
    ],
  },
  'onc-q02': {
    vignette: { en: 'Chemotherapy patient home fever day eight after treatment cycle.', ar: 'مريض كيميائي حمى منزل يوم ثمانية بعد دورة علاج.' },
    optionRationales: [
      { en: 'paracetamol masking fever delays febrile neutropenia emergency treatment', ar: 'باراسيتامول إخفاء حمى يؤخر علاج طارئ حمى نقص عدلات' },
      { en: 'rest fluids tomorrow far too slow neutropenic sepsis', ar: 'راحة سوائل غداً بطيئة جداً إنتان نقص عدلات' },
      { en: 'Correct — come now, cultures antibiotics within hour save lives', ar: 'صحيح — تعال الآن وزرع ومضادات خلال ساعة تنقذ حياة' },
      { en: 'routine next week appointment misses neutropenic sepsis window', ar: 'موعد روتيني أسبوعاً تالياً يفوت نافذة إنتان عدلات' },
    ],
  },
  'onc-q03': {
    vignette: { en: 'Patient starting opioids cancer pain prescribed bowel regimen routinely.', ar: 'مريض يبدأ أفيونات ألم سرطان وصف نظام أمعاء روتينياً.' },
    optionRationales: [
      { en: 'antiemetic lifelong not routine opioid co-prescription requirement generally', ar: 'مضاد قيء مدى حياة ليس متطلب وصفة أفيون روتينية' },
      { en: 'Correct — stimulant laxative starts opioid; constipation predictable, tolerance absent', ar: 'صحيح — ملين منبه يبدأ أفيوناً وإمساك متوقع وتحمل غائب' },
      { en: 'daily antibiotic no role preventing opioid bowel effects', ar: 'مضاد حيوي يومي بلا دور منع تأثيرات أفيون أمعاء' },
      { en: 'antacid infusion does not prevent opioid induced constipation', ar: 'تسريب مضاد حموضة لا يمنع إمساكاً مستحثاً أفيونياً' },
    ],
  },
  'onc-q04': {
    vignette: { en: 'Doctor prepares breaking scan result using SPIKES approach steps.', ar: 'طبيب يحضر إخبار نتيجة مسح نهج SPIKES خطوات مرتبة.' },
    optionRationales: [
      { en: 'knowledge first ignores setting perception invitation steps preceding', ar: 'معرفة أولاً تتجاهل إعداداً وإدراكاً ودعوة خطوات سابقة' },
      { en: 'Correct — private setting, assess perception begin SPIKES sequence correctly', ar: 'صحيح — إعداد خاص وتقييم إدراك يبدآن تسلسل SPIKES صحيحاً' },
      { en: 'emotion strategy come later after knowledge shared first', ar: 'عاطفة واستراتيجية تأتيان لاحقاً بعد مشاركة معرفة أولاً' },
      { en: 'invitation knowledge follow setting perception, not start', ar: 'دعوة ومعرفة تليان إعداداً وإدراكاً لا تبدآن تسلسلاً' },
    ],
  },
  'onc-q05': {
    vignette: { en: 'Chemotherapy patient single fever ten days after treatment given.', ar: 'مريض كيميائي حمى واحدة عشرة أيام بعد علاج معطى.' },
    optionRationales: [
      { en: 'fever neutropenia never dismissed normal treatment stage effect', ar: 'حمى نقص عدلات لا تستبعد طبيعية مرحلة علاج' },
      { en: 'Correct — few neutrophils hide infection signs; fever only warning', ar: 'صحيح — عدلات قليلة تخفي علامات عدوى وحمى تحذير وحيد' },
      { en: 'thermometer dismissal risks missing neutropenic sepsis emergency entirely', ar: 'رفض ميزان حرارة يعرض لفقد طارئ إنتان عدلات' },
      { en: 'fever indicates infection risk, not cancer spreading itself', ar: 'حمى تشير خطر عدوى لا انتشار سرطان نفسه' },
    ],
  },
  'onc-q06': {
    vignette: { en: 'Nurse handles chemotherapy patient urine vomit after recent dose.', ar: 'ممرضة تتعامل بول قيء مريض كيميائي بعد جرعة أخيرة.' },
    optionRationales: [
      { en: 'hazardous drug body fluids require protection, not none', ar: 'سوائل جسم دواء خطير تتطلب حماية لا غيابها' },
      { en: 'Correct — chemotherapy-tested gloves gown protect administration body fluid handling', ar: 'صحيح — قفازات ورداء مختبرا كيميائياً يحميان إعطاءً وتعامل سوائل' },
      { en: 'sterile theatre full shield exceeds required standard precautions', ar: 'رداء مسرح معقم ودرع كامل يتجاوز احتياطات معيارية' },
      { en: 'double masks alone leave skin clothing drug exposure', ar: 'أقنعة مزدوجة وحدها تترك تعرض جلد ملابس دواء' },
    ],
  },
  'onc-q07': {
    vignette: { en: 'Chemotherapy infusion burning pain swelling cannula site noticed immediately.', ar: 'تسريب كيميائي ألم حارق تورم موقع قنية يلاحظ فوراً.' },
    optionRationales: [
      { en: 'slowing watching lets extravasation destroy tissue further meanwhile', ar: 'إبطاء ومراقبة يدع تسرباً يدمر نسيجاً أكثر أثناءها' },
      { en: 'Correct — stop immediately possible extravasation, begin protocol assessment steps', ar: 'صحيح — أوقف فوراً تسرباً محتملاً وابدأ خطوات تقييم بروتوكول' },
      { en: 'extra saline flush pushes drug deeper surrounding tissue', ar: 'غسل ملحي إضافي يدفع دواءً أعمق نسيجاً محيطاً' },
      { en: 'pressure alone does not stop infusion leaking drug', ar: 'ضغط وحده لا يوقف تسريباً يسرب دواءً لنسيج' },
    ],
  },
  'onc-q08': {
    vignette: { en: 'Scheduled antiemetic timing planned before chemotherapy infusion begins today.', ar: 'توقيت مضاد قيء مجدول مخطط قبل بدء تسريب كيميائي اليوم.' },
    optionRationales: [
      { en: 'third vomit chasing established nausea works poorly preventively', ar: 'قيء ثالث مطاردة غثيان قائم يعمل ضعيفاً وقائياً' },
      { en: 'Correct — before nausea starts preventive control far better outcomes', ar: 'صحيح — قبل بدء غثيان ضبط وقائي نتائج أفضل بكثير' },
      { en: 'night only misses daytime chemotherapy nausea peak periods', ar: 'ليل فقط يفوت فترات ذروة غثيان كيميائي نهارية' },
      { en: 'after meals timing unrelated chemotherapy emesis prevention schedule', ar: 'توقيت بعد وجبات لا علاقة له جدول منع قيء' },
    ],
  },
  'onc-q09': {
    vignette: { en: 'Chemotherapy patient painful mouth ulcers needs gentle mouth care.', ar: 'مريض كيميائي قرح فم مؤلمة يحتاج رعاية فم لطيفة.' },
    optionRationales: [
      { en: 'no care worsens mucositis infection pain eating difficulty', ar: 'غياب رعاية يفاقم التهاب مخاطية عدوى ألم أكل' },
      { en: 'Correct — soft brush regular care soft food protects mucosa', ar: 'صحيح — فرشاة ناعمة رعاية منتظمة طعام لين يحمي مخاطية' },
      { en: 'strong alcohol wash burns ulcerated mucosa, worsens damage', ar: 'غسول كحول قوي يحرق مخاطية متقرحة ويفاقم ضرراً' },
      { en: 'stopping brushing completely increases plaque infection mucositis risk', ar: 'إيقاف فرش تماماً يرفع لويحة عدوى خطر التهاب مخاطية' },
    ],
  },
  'onc-q10': {
    vignette: { en: 'Palliative patient regular opioid analgesia scheduled around clock daily.', ar: 'مريض تلطيفي مسكن أفيوني منتظم مجدول حول ساعة يومياً.' },
    optionRationales: [
      { en: 'asking twice lets pain break through, larger rescue', ar: 'طلب مرتين يدع ألماً يخترق وإنقاذاً أكبر لاحقاً' },
      { en: 'Correct — by clock dosing, breakthrough doses cover escaping pain', ar: 'صحيح — جرعات ساعة وجرعات اختراق تغطي ألماً هارباً متبقياً' },
      { en: 'night only leaves daytime pain uncontrolled suffering patient', ar: 'ليل فقط يترك ألم نهار غير مسيطر معاناة' },
      { en: 'weekly dosing cannot control continuous cancer pain pattern', ar: 'جرعة أسبوعية لا تسيطر نمط ألم سرطان مستمر' },
    ],
  },
  // peds-quiz-01 — Pediatrics Quiz
  'peds-q01': {
    vignette: { en: 'Child medicine dose calculated before administration on paediatric ward.', ar: 'جرعة دواء طفل تحسب قبل إعطاء بجناح أطفال متخصص.' },
    optionRationales: [
      { en: 'adult halved ignores child weight maturation differences dangerously', ar: 'بالغ منصف يتجاهل وزن طفل ونضجه خطيراً جداً' },
      { en: 'Correct — weight kilograms basis almost every paediatric dose calculation', ar: 'صحيح — وزن كيلوغرامات أساس كل جرعة أطفال تقريباً حسابياً' },
      { en: 'height alone insufficient dosing most children medicines safely', ar: 'طول وحده غير كافٍ جرعات معظم أدوية أطفال' },
      { en: 'same dose every child ignores huge weight range', ar: 'جرعة نفسها كل طفل تتجاهل نطاق وزن ضخماً' },
    ],
  },
  'peds-q02': {
    vignette: { en: 'Two-month infant fever presented emergency department with parents today.', ar: 'رضيع شهرين حمى قدم قسم طوارئ مع والدين اليوم.' },
    optionRationales: [
      { en: 'fever young infant red flag, never always harmless', ar: 'حمى رضيع صغير علامة حمراء لا غير ضارة دائماً' },
      { en: 'Correct — under three months urgent assessment, rapid deterioration possible', ar: 'صحيح — دون ثلاثة أشهر تقييم عاجل وتدهور سريع محتمل' },
      { en: 'waiting week risks serious bacterial infection progressing untreated', ar: 'انتظار أسبوع يعرض لعدوى بكتيرية خطيرة تتقدم دون علاج' },
      { en: 'adult antipyretic dose dangerous overdose small infant body', ar: 'جرعة خافض بالغ جرعة زائدة خطيرة جسم رضيع' },
    ],
  },
  'peds-q03': {
    vignette: { en: 'Infant dehydration signs assessed during diarrhoea illness presentation today.', ar: 'علامات جفاف رضيع تقيم أثناء عرض مرض إسهال اليوم.' },
    optionRationales: [
      { en: 'Correct — sunken fontanelle eyes fewer tears moderate dehydration signs', ar: 'صحيح — يافوخ وعينان غائران ودموع أقل علامات جفاف متوسط' },
      { en: 'almost no urine lethargy indicates severe dehydration instead', ar: 'بول شبه غائب وخمول يشير جفافاً شديداً بدلاً' },
      { en: 'normal tears activity reassuring, not moderate dehydration picture', ar: 'دموع نشاط طبيعيان مطمئنان لا صورة جفاف متوسط' },
      { en: 'faster pulse alone insufficient grading dehydration severity reliably', ar: 'نبض أسرع وحده غير كافٍ تصنيف شدة جفاف' },
    ],
  },
  'peds-q04': {
    vignette: { en: 'Child mild moderate dehydration offered oral treatment first today.', ar: 'طفل جفاف خفيف متوسط عرض علاج فموي أولاً اليوم.' },
    optionRationales: [
      { en: 'sugary fizzy drinks worsen diarrhoea, wrong salt balance', ar: 'مشروبات غازية سكرية تفاقم إسهالاً وتوازن ملح خاطئ' },
      { en: 'plain water alone lacks salts lost in diarrhoea', ar: 'ماء عادي وحده يفتقد أملاحاً مفقودة بإسهال طفل' },
      { en: 'Correct — ORS small frequent sips replaces water salts balance', ar: 'صحيح — ORS رشفات صغيرة متكررة يعوض ماء أملاحاً توازناً' },
      { en: 'no fluids worsens dehydration toward shock organ injury', ar: 'غياب سوائل يفاقم جفافاً نحو صدمة إصابة عضو' },
    ],
  },
  'peds-q05': {
    vignette: { en: 'Nurse confirms essential measurement before giving child any medicine.', ar: 'ممرضة تؤكد قياساً أساسياً قبل إعطاء طفل أي دواء.' },
    optionRationales: [
      { en: 'favourite flavour irrelevant safety calculation dose child medicine', ar: 'نكهة مفضلة لا علاقة لها حساب سلامة جرعة' },
      { en: 'Correct — current weight kilograms essential per-kilogram dose calculation safety', ar: 'صحيح — وزن حالي كيلوغرامات أساسي سلامة حساب جرعة كيلوغرام' },
      { en: 'insurance status never determines safe paediatric dose amount', ar: 'حالة تأمين لا تحدد كمية جرعة أطفال آمنة' },
      { en: 'school year estimates age poorly, weight measured directly', ar: 'سنة مدرسة تقدر عمراً ضعيفاً ووزن يقاس مباشرة' },
    ],
  },
  'peds-q06': {
    vignette: { en: 'Young child dehydration findings assessed at clinic visit today.', ar: 'نتائج جفاف طفل صغير تقيم زيارة عيادة اليوم صباحاً.' },
    optionRationales: [
      { en: 'Correct — sunken eyes dry mouth few nappies lethargy dehydration', ar: 'صحيح — عيون غائرة فم جاف حفاضات قليلة خمول جفاف' },
      { en: 'energy moist mouth frequent urine reassuring hydration signs', ar: 'طاقة فم رطب بول متكرر علامات إماهة مطمئنة' },
      { en: 'weight gain oedema bounding pulse suggest fluid overload', ar: 'زيادة وزن وذمة نبض قافز تشير فرط سوائل' },
      { en: 'rash sneezing itchy eyes suggest allergy, not dehydration', ar: 'طفح عطس عيون حاكة تشير حساسية لا جفافاً' },
    ],
  },
  'peds-q07': {
    vignette: { en: 'Two-month baby temperature raised measured at home visit.', ar: 'حرارة طفل شهرين مرتفعة قيست زيارة منزل اليوم.' },
    optionRationales: [
      { en: 'fever under three months never dismissed normal age', ar: 'حمى دون ثلاثة أشهر لا تستبعد طبيعية عمر أبداً' },
      { en: 'Correct — immature immunity hides serious bacterial infection; urgent review', ar: 'صحيح — مناعة غير ناضجة تخفي عدوى بكتيرية خطيرة ومراجعة عاجلة' },
      { en: 'waiting higher threshold delays sepsis assessment young infant', ar: 'انتظار عتبة أعلى يؤخر تقييم إنتان رضيع صغير' },
      { en: 'teething does not explain fever this young age', ar: 'تسنين لا يفسر حمى بهذا عمر صغير أبداً' },
    ],
  },
  'peds-q08': {
    vignette: { en: 'Toddler resting heart rate compared adult normal range values.', ar: 'معدل قلب طفل دارج راحة يقارن قيم نطاق بالغ طبيعي.' },
    optionRationales: [
      { en: 'children hearts faster, not lower, than adults resting', ar: 'قلوب أطفال أسرع لا أبطأ بالغين راحة عادة' },
      { en: 'same range mislabels normal toddler tachycardia adult standards', ar: 'نطاق نفسه يسمي تسارع دارج طبيعياً معايير بالغ' },
      { en: 'Correct — higher rate normal; ranges narrow as children grow', ar: 'صحيح — معدل أعلى طبيعي ونطاقات تضيق نمو أطفال تدريجياً' },
      { en: 'toddler pulse measurable routinely, apex peripheral assessment methods', ar: 'نبض دارج يقاس روتينياً طرق تقييم قمة طرفية' },
    ],
  },
  'peds-q09': {
    vignette: { en: 'Sick child circulation capillary refill assessed at triage today.', ar: 'إعادة امتلاء شعري دورة طفل مريض تقيم فرزاً اليوم.' },
    optionRationales: [
      { en: 'one second within normal brisk refill range children', ar: 'ثانية واحدة ضمن نطاق إعادة سريعة طبيعية أطفال' },
      { en: 'Correct — over two seconds abnormal poor perfusion dehydration shock', ar: 'صحيح — فوق ثانيتين غير طبيعي إرواء ضعيف جفاف صدمة' },
      { en: 'five seconds severely prolonged, threshold crossed much earlier', ar: 'خمس ثوانٍ مطولة بشدة وعتبة تجاوزت أبكر بكثير' },
      { en: 'ten seconds extreme delay, abnormal long before that', ar: 'عشر ثوانٍ تأخير شديد وغير طبيعي قبلها بكثير' },
    ],
  },
  'peds-q10': {
    vignette: { en: 'Dehydrated child treatment response tracked objectively over hours today.', ar: 'استجابة علاج طفل جاف تتتبع موضوعياً عبر ساعات اليوم.' },
    optionRationales: [
      { en: 'temperature tracks infection, not hydration volume recovery directly', ar: 'حرارة تتتبع عدوى لا تعافي حجم إماهة مباشرة' },
      { en: 'Correct — urine output weight objective markers rehydration working well', ar: 'صحيح — نتاج بول وزن علامتان موضوعيتان إعادة إماهة تعمل' },
      { en: 'sweet appetite subjective, unrelated fluid balance recovery measurement', ar: 'شهية حلوى ذاتية لا علاقة لها قياس تعافي سوائل' },
      { en: 'screen time tells nothing hydration status child recovery', ar: 'زمن شاشة لا يخبر حالة إماهة تعافي طفل' },
    ],
  },
};
