/**
 * Phase 22 question depth — quiz-NV-L08-036 (Diabetic Ketoacidosis).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and rates belong to the local DKA protocol and the prescriber.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const DKA_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  'q-L08-036-01': {
    vignette: {
      en: 'A young patient with type 1 diabetes is vomiting, dehydrated, and breathing deeply and rapidly at rest.',
      ar: 'مريض شاب بسكري نوع أول يتقيأ وجاف ويتنفس بعمق وسرعة في الراحة.',
    },
    optionRationales: [
      { en: 'Correct — deep rapid Kussmaul breathing blows off carbon dioxide to compensate for the metabolic acidosis of DKA.', ar: 'صحيح — تنفس كوسماول العميق السريع يطرد ثاني أكسيد الكربون لتعويض الحماض الأيضي في الحماض الكيتوني.' },
      { en: 'Shallow slow breathing would retain carbon dioxide and worsen acidosis; it points to a different problem such as sedation.', ar: 'تنفس ضحل بطيء يحتفظ بثاني أكسيد الكربون ويسوء الحماض؛ يشير لمشكلة مختلفة كالتخدير.' },
      { en: 'Wheeze means narrowed airways, as in asthma; DKA breathing is deep and rapid without airway obstruction.', ar: 'الصفير يعني مجاري هواء ضيقة كالربو؛ تنفس الحماض الكيتوني عميق وسريع بلا انسداد مجرى هواء.' },
      { en: 'Stridor is upper-airway obstruction noise, not the compensatory breathing pattern of acidosis.', ar: 'الصرير ضوضاء انسداد مجرى هواء علوي لا نمط التنفس التعويضي للحماض.' },
    ],
  },
  'q-L08-036-02': {
    vignette: {
      en: 'DKA is confirmed, the patient is severely dehydrated, and IV access has just been secured.',
      ar: 'تأكد الحماض الكيتوني والمريض جاف بشدة والوصول الوريدي أُمن للتو.',
    },
    optionRationales: [
      { en: 'Glucose by mouth worsens hyperglycaemia and is unsafe in a vomiting, dehydrated patient.', ar: 'جلوكوز بالفم يسوء ارتفاع السكر وغير آمن في مريض متقيئ جاف.' },
      { en: 'Correct — IV fluids restore circulating volume and perfusion first, alongside protocol insulin and potassium management.', ar: 'صحيح — سوائل وريدية تعيد حجم الدورة والتروية أولاً بجانب أنسولين وبوتاسيوم البروتوكول.' },
      { en: 'Insulin is not given orally; it is digested in the gut, and DKA insulin is a monitored infusion.', ar: 'الأنسولين لا يعطى بالفم؛ يهضم في الأمعاء، وأنسولين الحماض الكيتوني تسريب مراقب.' },
      { en: 'Antibiotics treat a triggering infection when present, but alone they do not correct dehydration, acidosis or ketosis.', ar: 'المضادات تعالج عدوى محرضة إن وجدت، لكنها وحدها لا تصحح الجفاف أو الحماض أو الكيتونات.' },
    ],
  },
  'q-L08-036-03': {
    vignette: {
      en: 'Glucose is high and the patient is acidotic; the team needs to confirm ketosis directly.',
      ar: 'الجلوكوز مرتفع والمريض حماضي؛ الفريق يحتاج تأكيد الكيتونات مباشرة.',
    },
    optionRationales: [
      { en: 'Cholesterol is a long-term cardiovascular risk measure and says nothing about acute ketone production.', ar: 'الكوليسترول مقياس خطر قلبي طويل الأمد ولا يقول شيئاً عن إنتاج كيتونات حاد.' },
      { en: 'Haemoglobin reflects red cells and oxygen carriage, not whether ketones are driving acidosis.', ar: 'الهيموجلوبين يعكس خلايا حمراء وحمل أكسجين لا هل الكيتونات تقود الحماض.' },
      { en: 'Correct — blood ketones directly confirm ketosis and are then followed to judge whether treatment is clearing it.', ar: 'صحيح — كيتونات الدم تؤكد الكيتونات مباشرة ثم تتابع للحكم هل العلاج يزيلها.' },
      { en: 'Calcium is an electrolyte that may be checked in illness, but it does not confirm ketosis.', ar: 'الكالسيوم كهرل قد يفحص في المرض لكنه لا يؤكد الكيتونات.' },
    ],
  },
  'q-L08-036-04': {
    vignette: {
      en: 'A patient with type 1 diabetes develops DKA during a chest infection after missing insulin while unwell.',
      ar: 'مريض سكري نوع أول يصاب بحماض كيتوني أثناء عدوى صدر بعد تفويت أنسولين وهو مريض.',
    },
    optionRationales: [
      { en: 'Exercise usually lowers glucose; it is not a typical DKA trigger when insulin is taken as prescribed.', ar: 'التمرين يخفض الجلوكوز عادة؛ ليس محرض حماض كيتوني نموذجياً حين يؤخذ الأنسولين كما وصف.' },
      { en: 'A high-fibre diet slows glucose rise and does not precipitate ketosis.', ar: 'غذاء عالي الألياف يبطئ ارتفاع الجلوكوز ولا يسبب كيتونات.' },
      { en: 'Sleep is normal physiology and does not trigger DKA.', ar: 'النوم فسيولوجيا طبيعية ولا يحرض حماضاً كيتونياً.' },
      { en: 'Correct — infection raises stress hormones and insulin needs, and missed insulin removes the brake on ketone production.', ar: 'صحيح — العدوى ترفع هرمونات التوتر وحاجات الأنسولين، وأنسولين مفوت يزيل كابح إنتاج الكيتونات.' },
    ],
  },
  'q-L08-036-05': {
    vignette: {
      en: 'The first potassium result returns and the team checks the protocol threshold for adding potassium to fluids.',
      ar: 'عادت أول نتيجة بوتاسيوم والفريق يتحقق من عتبة البروتوكول لإضافة البوتاسيوم للسوائل.',
    },
    optionRationales: [
      { en: 'Correct — below this level potassium is replaced per protocol, because insulin and fluids will drive it lower still.', ar: 'صحيح — تحت هذا المستوى يعوض البوتاسيوم حسب البروتوكول، لأن الأنسولين والسوائل سيدفعانه أقل بعد.' },
      { en: 'Starting replacement at a frankly high potassium would worsen hyperkalaemia and its cardiac risks.', ar: 'بدء تعويض عند بوتاسيوم مرتفع صراحة يسوء ارتفاعه ومخاطره القلبية.' },
      { en: 'This is a life-threatening potassium level needing emergency treatment of hyperkalaemia, never added potassium.', ar: 'هذا مستوى بوتاسيوم مهدد للحياة يحتاج علاج طوارئ لارتفاعه لا بوتاسيوماً مضافاً أبداً.' },
      { en: 'Giving potassium unmeasured risks both missing dangerous lows and worsening dangerous highs.', ar: 'إعطاء بوتاسيوم بلا قياس يهدد بفوات انخفاضات خطيرة وتفاقم ارتفاعات خطيرة معاً.' },
    ],
  },
  'q-L08-036-06': {
    vignette: {
      en: 'Potassium comes back low before the insulin infusion starts and the prescriber is informed at once.',
      ar: 'عاد البوتاسيوم منخفضاً قبل بدء تسريب الأنسولين وأُبلغ الواصف فوراً.',
    },
    optionRationales: [
      { en: 'At this level insulin can proceed with protocol potassium replacement and close monitoring.', ar: 'عند هذا المستوى يمكن الأنسولين مع تعويض بوتاسيوم البروتوكول ومراقبة قريبة.' },
      { en: 'Correct — below this level insulin is held while potassium is replaced, because insulin drives potassium into cells and can cause fatal arrhythmia.', ar: 'صحيح — تحت هذا المستوى يحجز الأنسولين بينما يعوض البوتاسيوم، لأن الأنسولين يدفعه للخلايا وقد يسبب اضطراب إيقاع قاتلاً.' },
      { en: 'This is the replacement threshold, not the level at which insulin must be stopped.', ar: 'هذه عتبة التعويض لا المستوى الذي يجب عنده إيقاف الأنسولين.' },
      { en: 'A high potassium is not corrected by holding insulin; insulin is part of shifting potassium into cells under protocol.', ar: 'بوتاسيوم مرتفع لا يصحح بحجز الأنسولين؛ الأنسولين جزء من إدخال البوتاسيوم للخلايا حسب البروتوكول.' },
    ],
  },
  'q-L08-036-07': {
    vignette: {
      en: 'Glucose is falling on the infusion but ketones remain raised, so the fluid prescription is reviewed.',
      ar: 'الجلوكوز ينخفض على التسريب لكن الكيتونات ما زالت مرتفعة، فتراجع وصفة السوائل.',
    },
    optionRationales: [
      { en: 'Adding glucose while it is still this high is unnecessary and works against correcting hyperglycaemia.', ar: 'إضافة جلوكوز بينما ما زال مرتفعاً هكذا غير لازمة وتعمل ضد تصحيح ارتفاع السكر.' },
      { en: 'Still above the protocol point; glucose is added as it approaches the lower threshold, not this early.', ar: 'ما زال فوق نقطة البروتوكول؛ يضاف الجلوكوز حين يقترب من العتبة الأدنى لا مبكراً هكذا.' },
      { en: 'Correct — below this level glucose is added to fluids so insulin can continue clearing ketones without causing hypoglycaemia.', ar: 'صحيح — تحت هذا المستوى يضاف الجلوكوز للسوائل فيستمر الأنسولين بإزالة الكيتونات دون سبب انخفاض سكر.' },
      { en: 'This level is still marked hyperglycaemia; adding glucose now is premature.', ar: 'هذا المستوى ما زال ارتفاع سكر واضحاً؛ إضافة جلوكوز الآن سابقة لأوانها.' },
    ],
  },
  'q-L08-036-08': {
    vignette: {
      en: 'A child with DKA is being treated and the nurses watch consciousness and headache closely.',
      ar: 'طفل بحماض كيتوني يعالج والممرضات يراقبن الوعي والصداع عن قرب.',
    },
    optionRationales: [
      { en: 'Fracture is not a recognised complication of DKA treatment in children.', ar: 'الكسر ليس مضاعفة معروفة لعلاج الحماض الكيتوني في الأطفال.' },
      { en: 'Hearing loss is not the feared acute complication monitored for during childhood DKA.', ar: 'فقد السمع ليس المضاعفة الحادة المخوفة المراقبة أثناء حماض الأطفال الكيتوني.' },
      { en: 'Cataract is a longer-term eye problem, not the acute life-threatening risk during treatment.', ar: 'الساد مشكلة عين أطول أمداً لا الخطر الحاد المهدد للحياة أثناء العلاج.' },
      { en: 'Correct — cerebral oedema is the feared complication in children, so headache, drowsiness or slowing pulse need urgent escalation.', ar: 'صحيح — وذمة الدماغ المضاعفة المخوفة في الأطفال، فصداع أو نعاس أو نبض متباطئ يحتاج تصعيداً عاجلاً.' },
    ],
  },
  'q-L08-036-09': {
    vignette: {
      en: 'The insulin infusion is running and the nurse sets the observation chart for the next hours.',
      ar: 'تسريب الأنسولين يعمل والممرضة تضبط جدول الملاحظة للساعات التالية.',
    },
    optionRationales: [
      { en: 'Correct — hourly glucose, with ketones per protocol, shows the trend that insulin and fluid decisions depend on.', ar: 'صحيح — جلوكوز كل ساعة مع كيتونات حسب البروتوكول يظهر الاتجاه الذي تعتمد عليه قرارات الأنسولين والسوائل.' },
      { en: 'Cholesterol does not change hour to hour and guides nothing in acute DKA care.', ar: 'الكوليسترول لا يتغير ساعة لساعة ولا يوجه شيئاً في رعاية الحماض الحاد.' },
      { en: 'Weight is useful for fluid assessment over longer periods, not an hourly treatment guide.', ar: 'الوزن مفيد لتقييم السوائل عبر فترات أطول لا دليل علاج كل ساعة.' },
      { en: 'Height is fixed background information and is never monitored hourly.', ar: 'الطول معلومة خلفية ثابتة ولا يراقب كل ساعة أبداً.' },
    ],
  },
  'q-L08-036-10': {
    vignette: {
      en: 'During DKA treatment a patient becomes drowsy with a slow pulse and the nurse escalates immediately.',
      ar: 'أثناء علاج الحماض الكيتوني يصبح مريض نعساناً بنبض بطيء والممرضة تصعّد فوراً.',
    },
    optionRationales: [
      { en: 'Cholesterol cannot explain acute drowsiness or bradycardia and must not delay urgent checks.', ar: 'الكوليسترول لا يفسر نعاساً حاداً أو بطء نبض ويجب ألا يؤخر فحوصاً عاجلة.' },
      { en: 'Correct — potassium and glucose are checked urgently because treatment can cause hypokalaemia and hypoglycaemia, alongside urgent medical review.', ar: 'صحيح — يفحص البوتاسيوم والجلوكوز عاجلاً لأن العلاج قد يسبب انخفاضهما، بجانب مراجعة طبية عاجلة.' },
      { en: 'Weight gives no immediate answer about a deteriorating conscious level or slow pulse.', ar: 'الوزن لا يعطي جواباً فورياً عن وعي متدهور أو نبض بطيء.' },
      { en: 'Blood group matters for transfusion, not for this acute deterioration.', ar: 'فصيلة الدم تهم نقل الدم لا هذا التدهور الحاد.' },
    ],
  },
  'q-L08-036-11': {
    vignette: {
      en: 'Glucose has normalised but ketones are still present and the patient is not yet eating reliably.',
      ar: 'تطبع الجلوكوز لكن الكيتونات ما زالت موجودة والمريض لا يأكل بثبات بعد.',
    },
    optionRationales: [
      { en: 'Normal glucose with ketones still present means ketosis is not cleared; stopping now invites relapse.', ar: 'جلوكوز طبيعي مع كيتونات موجودة يعني الكيتونات لم تزل؛ الإيقاف الآن يدعو الانتكاس.' },
      { en: 'Fluids alone do not switch off ketone production; insulin must continue until ketosis resolves.', ar: 'السوائل وحدها لا توقف إنتاج الكيتونات؛ يجب استمرار الأنسولين حتى تزول الكيتونات.' },
      { en: 'Correct — the infusion continues until ketones clear and the patient eats, with long-acting insulin overlapping so there is no insulin gap.', ar: 'صحيح — يستمر التسريب حتى تزول الكيتونات ويأكل المريض، مع تداخل أنسولين طويل المفعول فلا فجوة أنسولين.' },
      { en: 'Night-time is not a clinical criterion; stopping for the clock risks overnight relapse unobserved.', ar: 'الليل ليس معياراً سريرياً؛ الإيقاف للساعة يهدد بانتكاس ليلي بلا ملاحظة.' },
    ],
  },
  'q-L08-036-12': {
    vignette: {
      en: 'Admission potassium is high in a dehydrated DKA patient, yet repeat measurements are scheduled closely.',
      ar: 'بوتاسيوم الدخول مرتفع في مريض حماض كيتوني جاف، ومع ذلك تجدول قياسات متكررة عن قرب.',
    },
    optionRationales: [
      { en: 'Potassium changes rapidly in treated DKA; assuming it stays put is how dangerous lows are missed.', ar: 'البوتاسيوم يتغير بسرعة في حماض معالج؛ افتراض ثباته هو كيف تفوت انخفاضات خطيرة.' },
      { en: 'The expected direction on treatment is down, not up, as acidosis corrects and insulin acts.', ar: 'الاتجاه المتوقع مع العلاج نزول لا صعود، حين يصحح الحماض ويعمل الأنسولين.' },
      { en: 'Potassium is central to DKA safety because both high and low levels cause life-threatening arrhythmia.', ar: 'البوتاسيوم مركزي لأمان الحماض لأن مستوييه المرتفع والمنخفض يسببان اضطراب إيقاع مهدداً للحياة.' },
      { en: 'Correct — total body potassium is depleted and the serum level falls quickly once insulin and fluids shift it into cells and dilute it.', ar: 'صحيح — بوتاسيوم الجسم الكلي مستنفد ومستوى المصل ينخفض بسرعة حين يدخله الأنسولين والسوائل للخلايا ويخففانه.' },
    ],
  },
};
