/**
 * Phase 25 question depth, batch D — quiz-NV-L06-007, quiz-NV-L06-008,
 * quiz-NV-L06-010, quiz-NV-L06-012, quiz-NV-L06-013 and quiz-NV-L06-014.
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH25D_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L06-007 — Therapeutic Index and Drug Safety Margins
  'q-L06-007-01': {
    vignette: { en: 'A nurse prepares a high-alert drug and a colleague asks why such a small measuring error matters so much.', ar: 'ممرضة تحضّر دواءً عالي الخطورة وزميل يسأل لماذا يهم خطأ قياس صغير إلى هذا الحد.' },
    optionRationales: [
      { en: 'Narrow-index drugs certainly can cause side effects; indeed their toxic effects are the central safety concern.', ar: 'الأدوية ضيقة المؤشر قد تسبب آثاراً جانبية بالتأكيد؛ بل آثارها السامة هي همّ الأمان الأساسي.' },
      { en: 'Absorption still occurs; the issue is the narrow gap between benefit and harm once the drug is in the body.', ar: 'الامتصاص يحدث مع ذلك؛ المشكلة ضيق الفجوة بين الفائدة والضرر بعد دخول الدواء الجسم.' },
      { en: 'Doubling is exactly what must never be assumed safe, because a modest excess can reach toxic levels.', ar: 'المضاعفة هي بالضبط ما لا يجب افتراض أمانه أبداً، لأن زيادة بسيطة قد تصل لمستويات سامة.' },
      { en: 'Correct — when the effective and toxic doses are close, a small error or reduced clearance can push the patient into toxicity.', ar: 'صحيح — عندما تقترب الجرعة الفعالة من السامة، قد يدفع خطأ صغير أو نقص التصفية المريض إلى السمية.' },
    ],
  },
  'q-L06-007-02': {
    vignette: { en: 'On a medication round, a student is asked which drug on the chart needs level monitoring and extra checks.', ar: 'في جولة أدوية، يُسأل طالب أي دواء في المخطط يحتاج مراقبة مستوى وفحوصاً إضافية.' },
    optionRationales: [
      { en: 'Correct — digoxin has a narrow safety margin, so levels, pulse, rhythm and kidney function all need watching.', ar: 'صحيح — للديجوكسين هامش أمان ضيق، لذا تحتاج المستويات والنبض والإيقاع ووظيفة الكلى للمراقبة.' },
      { en: 'Paracetamol still harms in overdose, but at normal doses its margin is wider and routine levels are not used.', ar: 'الباراسيتامول يضر في الجرعة الزائدة، لكن عند الجرعات الطبيعية هامشه أوسع ولا تُستخدم مستويات روتينية.' },
      { en: 'Vitamin C has a wide safety margin and is not managed with drug-level monitoring.', ar: 'لفيتامين ج هامش أمان واسع ولا يُدار بمراقبة مستوى الدواء.' },
      { en: 'Saline is a fluid, not a narrow-index drug, although fluid overload remains a separate risk.', ar: 'المحلول الملحي سائل لا دواء ضيق المؤشر، رغم أن الحمل الزائد للسوائل خطر منفصل.' },
    ],
  },
  'q-L06-007-03': {
    vignette: { en: 'A patient on warfarin attends clinic and the nurse checks which blood result guides the next prescription.', ar: 'مريض على الوارفارين يحضر العيادة والممرضة تتحقق أي نتيجة دم توجه الوصفة التالية.' },
    optionRationales: [
      { en: 'Glucose monitors diabetes control; it says nothing about how anticoagulated this patient is.', ar: 'الجلوكوز يراقب ضبط السكري؛ لا يقول شيئاً عن مدى منع التجلط لدى هذا المريض.' },
      { en: 'Correct — the INR standardises prothrombin time and shows the anticoagulant effect, guiding safe dose adjustment.', ar: 'صحيح — النسبة المعيارية توحّد زمن البروثرومبين وتظهر تأثير منع التجلط، موجهة تعديل الجرعة بأمان.' },
      { en: 'A lithium level monitors lithium therapy, a different narrow-index drug entirely.', ar: 'مستوى الليثيوم يراقب علاج الليثيوم، وهو دواء ضيق المؤشر مختلف تماماً.' },
      { en: 'Peak flow measures airflow in asthma and has no role in anticoagulation monitoring.', ar: 'ذروة التدفق تقيس تدفق الهواء في الربو ولا دور لها في مراقبة منع التجلط.' },
    ],
  },
  'q-L06-007-04': {
    vignette: { en: 'An older patient reports coloured halos around lights and the pulse is found to be slow.', ar: 'مريض مسن يذكر هالات ملونة حول الأضواء ويُوجد النبض بطيئاً.' },
    optionRationales: [
      { en: 'Paracetamol toxicity mainly threatens the liver; it does not produce this visual and cardiac picture.', ar: 'سمية الباراسيتامول تهدد الكبد أساساً؛ لا تنتج هذه الصورة البصرية والقلبية.' },
      { en: 'Salbutamol tends to cause tremor and a fast pulse, the opposite of the slow pulse described.', ar: 'السالبيوتامول يميل لسبب رعشة ونبض سريع، عكس النبض البطيء الموصوف.' },
      { en: 'Correct — visual halos with bradycardia are a classic digoxin toxicity signature needing the drug held and a level checked.', ar: 'صحيح — الهالات البصرية مع بطء القلب بصمة كلاسيكية لسمية الديجوكسين تحتاج إيقاف الدواء وفحص المستوى.' },
      { en: 'Omeprazole reduces stomach acid and does not explain halos with a slow pulse.', ar: 'الأوميبرازول يقلل حمض المعدة ولا يفسر الهالات مع نبض بطيء.' },
    ],
  },
  'q-L06-007-05': {
    vignette: { en: 'A patient who takes lithium develops a coarse tremor and starts vomiting during the shift.', ar: 'مريض يأخذ الليثيوم يصاب برعشة خشنة ويبدأ القيء أثناء الوردية.' },
    optionRationales: [
      { en: 'Giving more lithium to a possibly toxic patient would raise the level further and worsen harm.', ar: 'إعطاء مزيد من الليثيوم لمريض محتمل السمية سيرفع المستوى أكثر ويسوء الضرر.' },
      { en: 'Fluids may form part of care, but alone they neither exclude toxicity nor replace reporting and a level.', ar: 'السوائل قد تكون جزءاً من الرعاية، لكنها وحدها لا تنفي السمية ولا تحل محل الإبلاغ والمستوى.' },
      { en: 'Tremor with vomiting on lithium is a recognised toxicity warning, never something to dismiss as mild.', ar: 'الرعشة مع القيء على الليثيوم تحذير سمية معروف، لا شيء يُستبعد أبداً بوصفه خفيفاً.' },
      { en: 'Correct — hold the next dose, report promptly and arrange a level as ordered, because these are early toxicity signs.', ar: 'صحيح — أوقف الجرعة التالية وأبلغ بسرعة ورتب مستوى كما أُمر، لأن هذه علامات سمية مبكرة.' },
    ],
  },
  'q-L06-007-06': {
    vignette: { en: 'A drug level comes back unexpected and the team first asks exactly when the sample was taken.', ar: 'يعود مستوى دواء غير متوقع والفريق يسأل أولاً متى أُخذت العينة بالضبط.' },
    optionRationales: [
      { en: 'Correct — peak and trough values mean different things, so a mistimed sample cannot be interpreted against either range.', ar: 'صحيح — قيم الذروة والقاع تعني أشياء مختلفة، فعينة في وقت خاطئ لا تُفسر مقابل أي مدى.' },
      { en: 'Cost is irrelevant here; timing decides whether the result can guide any clinical decision at all.', ar: 'التكلفة لا صلة لها هنا؛ التوقيت يقرر هل تستطيع النتيجة توجيه أي قرار سريري أصلاً.' },
      { en: 'Tube colour matters for the laboratory, but it is not why timing within the dosing interval matters.', ar: 'لون الأنبوب يهم المختبر، لكنه ليس سبب أهمية التوقيت داخل فترة الجرعة.' },
      { en: 'Timing matters for intravenous drugs too, because levels rise and fall across every dosing interval.', ar: 'التوقيت يهم للأدوية الوريدية أيضاً، لأن المستويات ترتفع وتنخفض عبر كل فترة جرعة.' },
    ],
  },
  'q-L06-007-07': {
    vignette: { en: 'Two nurses check a high-alert calculation before a drug is prepared for a child.', ar: 'ممرضتان تفحصان حساباً عالي الخطورة قبل تحضير دواء لطفل.' },
    optionRationales: [
      { en: 'Signing afterwards without recalculating adds paperwork, not safety, and catches nothing.', ar: 'التوقيع بعدها دون إعادة حساب يضيف أوراقاً لا أماناً، ولا يلتقط شيئاً.' },
      { en: 'Correct — calculating separately, without seeing the first answer, is what makes the check truly independent.', ar: 'صحيح — الحساب منفصلاً دون رؤية الجواب الأول هو ما يجعل الفحص مستقلاً حقاً.' },
      { en: 'Checking the label alone misses calculation errors, which are a leading cause of dosing harm.', ar: 'فحص الملصق وحده يفوّت أخطاء الحساب، وهي سبب رئيسي لضرر الجرعات.' },
      { en: 'Watching invites the second nurse to follow the same mistaken steps instead of testing them.', ar: 'المشاهدة تدعو الممرضة الثانية لاتباع نفس الخطوات الخاطئة بدل اختبارها.' },
    ],
  },
  'q-L06-007-08': {
    vignette: { en: 'The ward reviews four patients and asks whose narrow-index drug needs the closest surveillance.', ar: 'الجناح يراجع أربعة مرضى ويسأل دواء من ضيق المؤشر يحتاج أقرب مراقبة.' },
    optionRationales: [
      { en: 'A vitamin in a healthy adult has a wide margin and needs no level monitoring.', ar: 'فيتامين في بالغ سليم له هامش واسع ولا يحتاج مراقبة مستوى.' },
      { en: 'Saline carries fluid risks, but it is not a narrow-index drug accumulating to toxicity.', ar: 'المحلول الملحي يحمل مخاطر سوائل، لكنه ليس دواء ضيق المؤشر يتراكم للسمية.' },
      { en: 'Correct — older age plus renal impairment slows digoxin clearance, so levels climb towards toxicity more easily.', ar: 'صحيح — تقدم العمر مع ضعف الكلى يبطئ تصفية الديجوكسين، فتصعد المستويات نحو السمية بسهولة أكبر.' },
      { en: 'A sprained ankle alone does not create drug accumulation or toxicity risk.', ar: 'التواء الكاحل وحده لا يخلق تراكم دواء أو خطر سمية.' },
    ],
  },
  'q-L06-007-09': {
    vignette: { en: 'A patient taking phenytoin becomes unsteady on walking and their speech turns slurred.', ar: 'مريض يأخذ الفينيتوين يصبح غير ثابت في المشي ويصبح كلامه متلعثماً.' },
    optionRationales: [
      { en: 'Increasing the dose would deepen likely toxicity and raise the risk of falls and injury.', ar: 'زيادة الجرعة ستعمق سمية محتملة وترفع خطر السقوط والإصابة.' },
      { en: 'Assuming alcohol delays recognition of drug toxicity and stigmatises the patient without evidence.', ar: 'افتراض الكحول يؤخر التعرف على سمية الدواء ويوصم المريض دون دليل.' },
      { en: 'Documenting and continuing leaves a possibly toxic level unaddressed while signs progress.', ar: 'التوثيق والاستمرار يترك مستوى محتمل السمية دون معالجة بينما تتقدم العلامات.' },
      { en: 'Correct — slurred speech and unsteady gait are classic phenytoin toxicity signs needing report and a level check.', ar: 'صحيح — تلعثم الكلام والمشية غير الثابتة علامات كلاسيكية لسمية الفينيتوين تحتاج إبلاغاً وفحص مستوى.' },
    ],
  },
  'q-L06-007-10': {
    vignette: { en: 'A patient on warfarin has a nosebleed and fresh bruises appear without any injury.', ar: 'مريض على الوارفارين لديه نزيف أنف وتظهر كدمات جديدة دون أي إصابة.' },
    optionRationales: [
      { en: 'Correct — assess the bleeding, check the INR and escalate before the next dose, as anticoagulation may be excessive.', ar: 'صحيح — قيّم النزيف وافحص النسبة المعيارية وصعّد قبل الجرعة التالية، فقد يكون منع التجلط مفرطاً.' },
      { en: 'Another dose could worsen bleeding if the INR is already too high.', ar: 'جرعة أخرى قد تسوء النزيف إذا كانت النسبة المعيارية مرتفعة جداً أصلاً.' },
      { en: 'Pressure helps the nosebleed locally but does not assess overall anticoagulation or hidden bleeding.', ar: 'الضغط يساعد نزيف الأنف موضعياً لكنه لا يقيم منع التجلط العام أو نزيفاً خفياً.' },
      { en: 'New bruising with bleeding on warfarin is a warning sign, not a minor detail to ignore.', ar: 'كدمات جديدة مع نزيف على الوارفارين علامة تحذير، لا تفصيل بسيط يُتجاهل.' },
    ],
  },
  'q-L06-007-11': {
    vignette: { en: 'A unit reviews how high-alert infusions are prepared after a near-miss calculation error.', ar: 'وحدة تراجع كيف تُحضّر التسريبات عالية الخطورة بعد خطأ حساب كاد يحدث.' },
    optionRationales: [
      { en: 'Speed increases error risk; high-alert drugs need deliberate, verified preparation instead.', ar: 'السرعة تزيد خطر الخطأ؛ الأدوية عالية الخطورة تحتاج تحضيراً متأنياً ومتحققاً بدلاً من ذلك.' },
      { en: 'Correct — standard concentrations plus independent double checks and pump checks attack the main failure modes together.', ar: 'صحيح — التركيزات القياسية مع فحوص مزدوجة مستقلة وفحوص مضخة تهاجم أنماط الفشل الرئيسية معاً.' },
      { en: 'Verbal orders alone remove written verification and invite mishearing of drug and dose.', ar: 'الأوامر الشفهية وحدها تزيل التحقق المكتوب وتدعو لسوء سماع الدواء والجرعة.' },
      { en: 'Experience does not make one person immune to slips; a single check has no safety net.', ar: 'الخبرة لا تجعل شخصاً واحداً محصناً ضد الزلات؛ فحص واحد بلا شبكة أمان.' },
    ],
  },
  'q-L06-007-12': {
    vignette: { en: 'A laboratory phones a high drug level for a patient who currently feels completely well.', ar: 'مختبر يتصل بمستوى دواء مرتفع لمريض يشعر حالياً بأنه بخير تماماً.' },
    optionRationales: [
      { en: 'Absence of symptoms does not make a high level safe; toxicity can follow as the drug acts.', ar: 'غياب الأعراض لا يجعل المستوى المرتفع آمناً؛ السمية قد تتبع مع عمل الدواء.' },
      { en: 'Giving the next dose as usual could push an already high level into clear toxicity.', ar: 'إعطاء الجرعة التالية كالمعتاد قد يدفع مستوى مرتفعاً أصلاً إلى سمية واضحة.' },
      { en: 'Correct — report it, follow the prescriber order and keep observing, because action is needed before symptoms appear.', ar: 'صحيح — أبلغ عنه واتبع أمر الواصف واستمر في الملاحظة، لأن الإجراء لازم قبل ظهور الأعراض.' },
      { en: 'Waiting a week leaves the patient exposed to a high level with no review or protection.', ar: 'الانتظار أسبوعاً يترك المريض معرضاً لمستوى مرتفع دون مراجعة أو حماية.' },
    ],
  },
  // quiz-NV-L06-008 — Drug Interactions and Polypharmacy
  'q-L06-008-01': {
    vignette: { en: 'A new drug slows the liver breakdown of a second drug, and its blood level begins to climb.', ar: 'دواء جديد يبطئ تحلل الكبد لدواء ثانٍ، ويبدأ مستواه في الدم بالصعود.' },
    optionRationales: [
      { en: 'Correct — a pharmacokinetic interaction changes what the body does to a drug: absorption, distribution, metabolism or excretion.', ar: 'صحيح — التفاعل الحركي يغير ما يفعله الجسم بالدواء: الامتصاص أو التوزيع أو الأيض أو الإخراج.' },
      { en: 'The diagnosis is unchanged; it is the handling and level of the drug that have changed.', ar: 'التشخيص لم يتغير؛ ما تغير هو تعامل الجسم مع الدواء ومستواه.' },
      { en: 'Tablet shape is a formulation detail, not the mechanism of this interaction.', ar: 'شكل القرص تفصيل تركيبي، لا آلية هذا التفاعل.' },
      { en: 'The prescription form is paperwork; the interaction happens inside the patient, not on the chart.', ar: 'نموذج الوصفة أوراق؛ التفاعل يحدث داخل المريض لا في المخطط.' },
    ],
  },
  'q-L06-008-02': {
    vignette: { en: 'Two intravenous drugs meet in one line and a cloudy precipitate forms in the tubing.', ar: 'دواءان وريديان يلتقيان في خط واحد ويتكون راسب غائم في الأنبوب.' },
    optionRationales: [
      { en: 'A pharmacodynamic interaction alters drug effects at receptors, not physical compatibility in a line.', ar: 'التفاعل الديناميكي يغير تأثيرات الدواء عند المستقبلات، لا التوافق الفيزيائي في خط.' },
      { en: 'Correct — incompatibility between drugs mixed in solution is a pharmaceutical interaction, so the line must not be used.', ar: 'صحيح — عدم التوافق بين أدوية مخلوطة في محلول تفاعل صيدلاني، فلا يجب استخدام الخط.' },
      { en: 'Allergy is an immune response in the patient; this precipitate formed before reaching the patient.', ar: 'الحساسية استجابة مناعية في المريض؛ هذا الراسب تكون قبل الوصول للمريض.' },
      { en: 'The amounts may be exactly as prescribed; the problem is mixing incompatible drugs together.', ar: 'الكميات قد تكون كما وُصفت تماماً؛ المشكلة خلط أدوية غير متوافقة معاً.' },
    ],
  },
  'q-L06-008-03': {
    vignette: { en: 'A chart review finds several combinations and the nurse must flag the one needing urgent clarification.', ar: 'مراجعة مخطط تجد تركيبات عدة والممرضة يجب أن تنبه للتي تحتاج توضيحاً عاجلاً.' },
    optionRationales: [
      { en: 'A vitamin with a mineral is usually low risk, though absorption timing can sometimes matter.', ar: 'فيتامين مع معدن عادة منخفض الخطر، رغم أن توقيت الامتصاص قد يهم أحياناً.' },
      { en: 'A statin with a diuretic is a common, generally manageable combination with routine monitoring.', ar: 'ستاتين مع مدر للبول تركيبة شائعة قابلة للإدارة عموماً مع مراقبة روتينية.' },
      { en: 'Correct — two anticoagulants without a documented plan multiply bleeding risk and need immediate prescriber clarification.', ar: 'صحيح — مضادا تجلط دون خطة موثقة يضاعفان خطر النزيف ويحتاجان توضيح واصف فورياً.' },
      { en: 'An antacid with a laxative may affect absorption timing but is not the dangerous combination here.', ar: 'مضاد حموضة مع ملين قد يؤثر في توقيت الامتصاص لكنه ليس التركيبة الخطيرة هنا.' },
    ],
  },
  'q-L06-008-04': {
    vignette: { en: 'A drug causes ankle swelling, a second drug is added for the swelling, and the list keeps growing.', ar: 'دواء يسبب تورم الكاحل، ويُضاف دواء ثانٍ للتورم، والقائمة تستمر في النمو.' },
    optionRationales: [
      { en: 'Order of administration is routine scheduling, not a cascade of treating side effects.', ar: 'ترتيب الإعطاء جدولة روتينية، لا سلسلة لعلاج آثار جانبية.' },
      { en: 'Gradual dose reduction is tapering, which is often the safe way to stop a drug.', ar: 'خفض الجرعة تدريجياً تنقيص، وهو غالباً الطريقة الآمنة لإيقاف دواء.' },
      { en: 'Stopping medicines one by one is deprescribing, the opposite direction from a cascade.', ar: 'إيقاف الأدوية واحداً تلو الآخر إلغاء وصف، الاتجاه المعاكس للسلسلة.' },
      { en: 'Correct — a prescribing cascade treats a side effect with another drug instead of recognising and reviewing the cause.', ar: 'صحيح — سلسلة الوصف تعالج أثراً جانبياً بدواء آخر بدل التعرف على السبب ومراجعته.' },
    ],
  },
  'q-L06-008-05': {
    vignette: { en: 'A patient stabilised on warfarin is prescribed an antibiotic for a new infection.', ar: 'مريض مستقر على الوارفارين يُوصف له مضاد حيوي لعدوى جديدة.' },
    optionRationales: [
      { en: 'Correct — many antibiotics raise the INR and bleeding risk, so watch for bleeding and check the INR as ordered.', ar: 'صحيح — مضادات حيوية كثيرة ترفع النسبة المعيارية وخطر النزيف، فراقب النزيف وافحص النسبة كما أُمر.' },
      { en: 'Stopping warfarin without an order exposes the patient to the clot the drug was preventing.', ar: 'إيقاف الوارفارين دون أمر يعرض المريض للجلطة التي كان الدواء يمنعها.' },
      { en: 'Doubling the antibiotic adds toxicity without addressing the interaction at all.', ar: 'مضاعفة المضاد الحيوي تضيف سمية دون معالجة التفاعل إطلاقاً.' },
      { en: 'Ignoring a known interaction risks unnoticed over-anticoagulation and serious bleeding.', ar: 'تجاهل تفاعل معروف يهدد بمنع تجلط مفرط غير ملاحظ ونزيف خطير.' },
    ],
  },
  'q-L06-008-06': {
    vignette: { en: 'A patient taking digoxin starts a diuretic and the team reviews which blood result to watch closest.', ar: 'مريض يأخذ الديجوكسين يبدأ مدراً للبول والفريق يراجع أي نتيجة دم تُراقب عن قرب.' },
    optionRationales: [
      { en: 'Sodium changes matter for fluid balance, but sodium alone is not the key digoxin danger here.', ar: 'تغيرات الصوديوم تهم لتوازن السوائل، لكن الصوديوم وحده ليس خطر الديجوكسين الأساسي هنا.' },
      { en: 'Correct — diuretic-driven potassium loss increases digoxin binding and toxicity, even at an unchanged digoxin dose.', ar: 'صحيح — فقد البوتاسيوم بسبب المدر يزيد ارتباط الديجوكسين وسميته، حتى عند جرعة ديجوكسين ثابتة.' },
      { en: 'Falling calcium is not the classic potentiator of digoxin toxicity in this pairing.', ar: 'انخفاض الكالسيوم ليس المعزز الكلاسيكي لسمية الديجوكسين في هذا الاقتران.' },
      { en: 'Urine colour does not measure the electrolyte change that makes digoxin more toxic.', ar: 'لون البول لا يقيس تغير الكهارل الذي يجعل الديجوكسين أكثر سمية.' },
    ],
  },
  'q-L06-008-07': {
    vignette: { en: 'During medicines reconciliation a patient mentions a herbal remedy only when asked directly.', ar: 'أثناء مطابقة الأدوية يذكر مريض علاجاً عشبياً فقط عندما يُسأل مباشرة.' },
    optionRationales: [
      { en: 'Herbal products contain active compounds and are not automatically safe with prescribed drugs.', ar: 'المنتجات العشبية تحتوي مركبات فعالة وليست آمنة تلقائياً مع الأدوية الموصوفة.' },
      { en: 'Many herbal compounds are absorbed and can change drug metabolism or add drug-like effects.', ar: 'مركبات عشبية كثيرة تُمتص وقد تغير أيض الدواء أو تضيف تأثيرات شبيهة بالدواء.' },
      { en: 'Correct — patients often do not count herbals as drugs, yet they can interact, so ask about them specifically.', ar: 'صحيح — المرضى غالباً لا يحسبون الأعشاب أدوية، ومع ذلك قد تتفاعل، فاسأل عنها تحديداً.' },
      { en: 'Taste is trivial beside real risks such as altered anticoagulation or drug levels.', ar: 'الطعم تافه بجانب مخاطر حقيقية مثل تغير منع التجلط أو مستويات الدواء.' },
    ],
  },
  'q-L06-008-08': {
    vignette: { en: 'A clinic triages medication reviews and must decide which patient should be seen first.', ar: 'عيادة تصنف مراجعات الأدوية ويجب أن تقرر أي مريض يُرى أولاً.' },
    optionRationales: [
      { en: 'One drug in a young adult gives few interaction opportunities and good clearance reserve.', ar: 'دواء واحد في بالغ شاب يعطي فرص تفاعل قليلة واحتياطي تصفية جيداً.' },
      { en: 'A single vitamin carries minimal polypharmacy risk compared with a long drug list.', ar: 'فيتامين واحد يحمل خطر تعدد أدوية ضئيلاً مقارنة بقائمة أدوية طويلة.' },
      { en: 'A sprain alone does not imply many medicines, prescribers or impaired clearance.', ar: 'التواء وحده لا يعني أدوية كثيرة أو واصفين أو تصفية ضعيفة.' },
      { en: 'Correct — age, several prescribers and falls together multiply interaction, duplication and injury risks.', ar: 'صحيح — العمر وواصفون عدة وسقوط معاً يضاعفون مخاطر التفاعل والتكرار والإصابة.' },
    ],
  },
  'q-L06-008-09': {
    vignette: { en: 'Before giving a dose, a nurse spots a likely serious interaction on the prescription chart.', ar: 'قبل إعطاء جرعة، تلاحظ ممرضة تفاعلاً خطيراً محتملاً في مخطط الوصفة.' },
    optionRationales: [
      { en: 'Correct — hold the dose, inform the prescriber and document, preventing harm while the plan is reviewed.', ar: 'صحيح — أوقف الجرعة وأبلغ الواصف ووثّق، مانعاً الضرر بينما تُراجع الخطة.' },
      { en: 'Giving it and observing accepts a foreseeable serious harm that could have been prevented.', ar: 'إعطاؤها والملاحظة يقبل ضرراً خطيراً متوقعاً كان يمكن منعه.' },
      { en: 'Halving the dose is an unauthorised prescription change and may still allow the interaction.', ar: 'تنصيف الجرعة تغيير وصفة غير مصرح وقد يسمح بالتفاعل مع ذلك.' },
      { en: 'The patient cannot be asked to judge a technical interaction risk that professionals must resolve.', ar: 'لا يمكن مطالبة المريض بالحكم على خطر تفاعل تقني يجب أن يحله المهنيون.' },
    ],
  },
  'q-L06-008-10': {
    vignette: { en: 'An older patient on a sedative, an anticholinergic and a diuretic becomes newly confused.', ar: 'مريض مسن على مهدئ ومضاد كولين ومدر للبول يصبح مشوشاً حديثاً.' },
    optionRationales: [
      { en: 'Adding another drug deepens the cascade and may worsen delirium rather than treat its cause.', ar: 'إضافة دواء آخر تعمق السلسلة وقد تسوء الهذيان بدل علاج سببه.' },
      { en: 'Correct — this combination is a classic delirium cause, so request a medication review before adding anything.', ar: 'صحيح — هذه التركيبة سبب كلاسيكي للهذيان، فاطلب مراجعة أدوية قبل إضافة أي شيء.' },
      { en: 'New confusion is delirium until proven otherwise; assuming dementia misses reversible drug causes.', ar: 'التشوش الجديد هذيان حتى يثبت العكس؛ افتراض الخرف يفوّت أسباب دواء قابلة للعكس.' },
      { en: 'More diuretic can worsen dehydration and electrolyte disturbance, aggravating confusion.', ar: 'مزيد من المدر قد يسوء الجفاف واضطراب الكهارل، مفاقماً التشوش.' },
    ],
  },
  'q-L06-008-11': {
    vignette: { en: 'A ward wants a routine that catches interactions before patients are harmed by them.', ar: 'جناح يريد روتيناً يلتقط التفاعلات قبل أن يتضرر المرضى منها.' },
    optionRationales: [
      { en: 'A pharmacy label helps, but relying on it alone misses history, herbals and new prescriptions.', ar: 'ملصق الصيدلية يساعد، لكن الاعتماد عليه وحده يفوّت التاريخ والأعشاب والوصفات الجديدة.' },
      { en: 'Avoiding all new drugs would deny needed treatment; the aim is safe, checked prescribing.', ar: 'تجنب كل الأدوية الجديدة سيحرم علاجاً لازماً؛ الهدف وصف آمن ومتحقق.' },
      { en: 'Correct — a full history, interaction checking and monitoring for the expected effect catch problems at each stage.', ar: 'صحيح — تاريخ كامل وفحص تفاعلات ومراقبة التأثير المتوقع تلتقط المشاكل في كل مرحلة.' },
      { en: 'Annual review is far too infrequent when prescriptions change during a single admission.', ar: 'مراجعة سنوية نادرة جداً عندما تتغير الوصفات أثناء دخول واحد.' },
    ],
  },
  'q-L06-008-12': {
    vignette: { en: 'Soon after starting a diuretic, a patient on lithium develops vomiting and a tremor.', ar: 'بعد بدء مدر للبول بوقت قصير، يصاب مريض على الليثيوم بقيء ورعشة.' },
    optionRationales: [
      { en: 'A low lithium dose would not explain new toxicity signs after the diuretic started.', ar: 'جرعة ليثيوم منخفضة لن تفسر علامات سمية جديدة بعد بدء المدر.' },
      { en: 'The interaction is renal, not blocked absorption; lithium handling by the kidney changes.', ar: 'التفاعل كلوي لا امتصاص محجوب؛ تعامل الكلى مع الليثيوم يتغير.' },
      { en: 'The timing and symptoms fit a known interaction, so dismissing it would be unsafe.', ar: 'التوقيت والأعراض يناسبان تفاعلاً معروفاً، فاستبعاده غير آمن.' },
      { en: 'Correct — sodium and water loss make the kidney reabsorb more lithium, reducing excretion and raising the level.', ar: 'صحيح — فقد الصوديوم والماء يجعل الكلى تعيد امتصاص مزيد من الليثيوم، مقللاً الإخراج ورافعاً المستوى.' },
    ],
  },
  // quiz-NV-L06-010 — Antibiotic Resistance and Stewardship
  'q-L06-010-01': {
    vignette: { en: 'A culture returns resistant to the first antibiotic and the team discusses how the organism survived.', ar: 'مزرعة تعود مقاومة للمضاد الحيوي الأول والفريق يناقش كيف نجا الكائن.' },
    optionRationales: [
      { en: 'Colour change is not a resistance mechanism and does not protect bacteria from antibiotics.', ar: 'تغير اللون ليس آلية مقاومة ولا يحمي البكتيريا من المضادات الحيوية.' },
      { en: 'Size alone does not stop an antibiotic reaching or binding its target.', ar: 'الحجم وحده لا يوقف مضاداً حيوياً عن الوصول لهدفه أو الارتباط به.' },
      { en: 'Correct — enzymes destroy the drug, changed targets evade binding, efflux pumps expel it and reduced permeability keeps it out.', ar: 'صحيح — إنزيمات تدمر الدواء وأهداف متغيرة تتفادى الارتباط ومضخات طرد تخرجه ونفاذية منخفضة تبقيه خارجاً.' },
      { en: 'Antibodies are made by the patient immune system, not produced by bacteria for resistance.', ar: 'الأجسام المضادة يصنعها جهاز مناعة المريض، لا تنتجها البكتيريا للمقاومة.' },
    ],
  },
  'q-L06-010-02': {
    vignette: { en: 'A stewardship round reviews prescribing habits that quietly select for resistant organisms.', ar: 'جولة إشراف تراجع عادات وصف تنتقي بهدوء كائنات مقاومة.' },
    optionRationales: [
      { en: 'Cultures first target therapy properly and support stewardship rather than resistance.', ar: 'المزارع أولاً توجه العلاج بشكل صحيح وتدعم الإشراف لا المقاومة.' },
      { en: 'On-time dosing keeps levels effective and helps clear organisms before they adapt.', ar: 'الجرعات في وقتها تبقي المستويات فعالة وتساعد على تصفية الكائنات قبل تكيفها.' },
      { en: 'Switching to oral therapy when suitable maintains treatment with less line risk.', ar: 'التحويل للعلاج الفموي عند الملاءمة يحافظ على العلاج بخطر خط أقل.' },
      { en: 'Correct — sub-therapeutic exposure and incomplete courses let less susceptible organisms survive and multiply.', ar: 'صحيح — التعرض دون العلاجي والكورسات غير المكتملة تترك كائنات أقل حساسية تنجو وتتكاثر.' },
    ],
  },
  'q-L06-010-03': {
    vignette: { en: 'A catheterised patient has cloudy urine but no fever, pain or new urinary symptoms.', ar: 'مريض بقسطرة لديه بول غائم لكن بلا حمى أو ألم أو أعراض بولية جديدة.' },
    optionRationales: [
      { en: 'Correct — asymptomatic bacteriuria is usually colonisation; treating it adds resistance and side effects without benefit.', ar: 'صحيح — وجود بكتيريا بلا أعراض عادة استعمار؛ علاجه يضيف مقاومة وآثاراً جانبية دون فائدة.' },
      { en: 'A long course for colonisation exposes the patient to harm while selecting resistant organisms.', ar: 'كورس طويل للاستعمار يعرض المريض لضرر بينما ينتقي كائنات مقاومة.' },
      { en: 'Intravenous therapy is even less justified when there is no symptomatic infection to treat.', ar: 'العلاج الوريدي أقل تبريراً حتى عندما لا توجد عدوى عرضية لعلاجها.' },
      { en: 'Cloudiness alone does not prove dehydration either; assessment looks for actual symptoms and signs.', ar: 'الغيوم وحدها لا تثبت الجفاف أيضاً؛ التقييم يبحث عن أعراض وعلامات فعلية.' },
    ],
  },
  'q-L06-010-04': {
    vignette: { en: 'Culture results are back and the team holds the scheduled antibiotic review for a patient.', ar: 'نتائج المزرعة عادت والفريق يعقد مراجعة المضاد الحيوي المجدولة لمريض.' },
    optionRationales: [
      { en: 'Preference matters for adherence, but this review is a clinical decision about the therapy itself.', ar: 'التفضيل يهم للالتزام، لكن هذه المراجعة قرار سريري عن العلاج نفسه.' },
      { en: 'Correct — the review asks whether to continue, narrow, switch or stop now that cultures and progress are known.', ar: 'صحيح — المراجعة تسأل هل نستمر أو نضيّق أو نحوّل أو نوقف الآن بعد معرفة المزارع والتقدم.' },
      { en: 'Doubling a course without indication increases toxicity and resistance pressure.', ar: 'مضاعفة كورس دون مؤشر تزيد السمية وضغط المقاومة.' },
      { en: 'Intramuscular route is rarely the question; indication, spectrum, route and duration are.', ar: 'الطريق العضلي نادراً هو السؤال؛ المؤشر والطيف والطريق والمدة هي الأسئلة.' },
    ],
  },
  'q-L06-010-05': {
    vignette: { en: 'A patient returns from investigations having missed scheduled antibiotic doses on the ward.', ar: 'مريض يعود من فحوص وقد فاتته جرعات مضاد حيوي مجدولة في الجناح.' },
    optionRationales: [
      { en: 'Doubling does not safely restore the level and risks toxicity without prescriber advice.', ar: 'المضاعفة لا تستعيد المستوى بأمان وتهدد بسمية دون نصيحة الواصف.' },
      { en: 'Abandoning the course leaves infection undertreated and encourages resistance.', ar: 'ترك الكورس يترك العدوى ناقصة العلاج ويشجع المقاومة.' },
      { en: 'Correct — report the missed doses and give the next dose as advised, rather than improvising a double dose.', ar: 'صحيح — أبلغ عن الجرعات الفائتة وأعط الجرعة التالية كما نُصح، بدل ارتجال جرعة مضاعفة.' },
      { en: 'Several doses at once would spike levels dangerously and still not fix the gap safely.', ar: 'جرعات عدة دفعة واحدة سترفع المستويات بخطر ولن تصلح الفجوة بأمان مع ذلك.' },
    ],
  },
  'q-L06-010-06': {
    vignette: { en: 'A patient on intravenous antibiotics is now eating, drinking and absorbing medicines well.', ar: 'مريض على مضادات وريدية يأكل ويشرب ويمتص الأدوية جيداً الآن.' },
    optionRationales: [
      { en: 'Staying intravenous by default prolongs line infection risk without better effect.', ar: 'البقاء وريدياً افتراضياً يطيل خطر عدوى الخط دون تأثير أفضل.' },
      { en: 'Increasing the intravenous dose answers a question nobody asked and adds toxicity.', ar: 'زيادة الجرعة الوريدية تجيب سؤالاً لم يسأله أحد وتضيف سمية.' },
      { en: 'Stopping entirely may undertreat an infection that still needs its planned course.', ar: 'الإيقاف تماماً قد ينقص علاج عدوى ما زالت تحتاج كورسها المخطط.' },
      { en: 'Correct — ask about oral switch, which usually keeps efficacy while reducing line risk, cost and stay.', ar: 'صحيح — اسأل عن التحويل الفموي، الذي يحافظ عادة على الفعالية مقللاً خطر الخط والتكلفة والإقامة.' },
    ],
  },
  'q-L06-010-07': {
    vignette: { en: 'Before the first antibiotic dose, the nurse prepares culture bottles and swabs for a febrile patient.', ar: 'قبل جرعة المضاد الأولى، تحضر الممرضة زجاجات مزرعة ومسحات لمريض محموم.' },
    optionRationales: [
      { en: 'Correct — antibiotics can sterilise the sample, losing the organism and its sensitivities needed to target therapy.', ar: 'صحيح — المضادات قد تعقم العينة، فتفقد الكائن وحساسياته اللازمة لتوجيه العلاج.' },
      { en: 'Cost saving is not the reason; diagnostic accuracy is what cultures protect.', ar: 'توفير التكلفة ليس السبب؛ الدقة التشخيصية هي ما تحميه المزارع.' },
      { en: 'Labelling matters, but it does not explain taking cultures before treatment starts.', ar: 'الوسم يهم، لكنه لا يفسر أخذ المزارع قبل بدء العلاج.' },
      { en: 'Cultures do not speed the drug action; they identify what the drug must act against.', ar: 'المزارع لا تسرع عمل الدواء؛ تحدد ما يجب أن يعمل الدواء ضده.' },
    ],
  },
  'q-L06-010-08': {
    vignette: { en: 'A patient with a common cold asks for an antibiotic to clear it faster.', ar: 'مريض بنزلة برد شائعة يطلب مضاداً حيوياً لتصفيتها أسرع.' },
    optionRationales: [
      { en: 'A needless course buys satisfaction at the price of resistance and side effects.', ar: 'كورس بلا حاجة يشتري الرضا بثمن مقاومة وآثار جانبية.' },
      { en: 'Correct — explain colds are viral, give symptom advice and safety-netting on what should prompt return.', ar: 'صحيح — اشرح أن نزلات البرد فيروسية وأعط نصيحة أعراض وشبكة أمان عما يجب أن يدفع للعودة.' },
      { en: 'Refusing without explanation leaves the patient uninformed and likely to seek antibiotics elsewhere.', ar: 'الرفض دون شرح يترك المريض غير مطلع ومرجحاً لطلب مضادات في مكان آخر.' },
      { en: 'Passing the question on avoids the education that changes future antibiotic expectations.', ar: 'تمرير السؤال يتفادى التعليم الذي يغير توقعات المضادات مستقبلاً.' },
    ],
  },
  'q-L06-010-09': {
    vignette: { en: 'A nurse asks where nursing practice most directly influences antibiotic effectiveness on the ward.', ar: 'ممرضة تسأل أين تؤثر ممارسة التمريض مباشرة أكثر في فعالية المضاد في الجناح.' },
    optionRationales: [
      { en: 'Choosing the agent is a prescriber decision, though nurses contribute allergy and culture information.', ar: 'اختيار العامل قرار واصف، رغم أن الممرضات يساهمن بمعلومات الحساسية والمزرعة.' },
      { en: 'Writing the prescription is likewise outside the usual nursing role in this setting.', ar: 'كتابة الوصفة كذلك خارج دور التمريض المعتاد في هذا السياق.' },
      { en: 'Correct — on-time doses keep levels therapeutic, and reporting missed doses prevents silent under-treatment.', ar: 'صحيح — الجرعات في وقتها تبقي المستويات علاجية، والإبلاغ عن الفائتة يمنع نقص علاج صامتاً.' },
      { en: 'Cultures matter greatly, but ordering them alone is not the strongest daily nursing lever.', ar: 'المزارع تهم كثيراً، لكن طلبها وحده ليس أقوى رافعة تمريض يومية.' },
    ],
  },
  'q-L06-010-10': {
    vignette: { en: 'An antibiotic course has run well beyond its review date and the patient is not improving.', ar: 'كورس مضاد استمر بعد تاريخ مراجعته بكثير والمريض لا يتحسن.' },
    optionRationales: [
      { en: 'Continuing an unreviewed, ineffective course accumulates harm and misses the real problem.', ar: 'الاستمرار في كورس غير مراجع وغير فعال يراكم الضرر ويفوّت المشكلة الحقيقية.' },
      { en: 'Stopping silently without telling the team breaks communication and may abandon needed therapy.', ar: 'الإيقاف صامتاً دون إخبار الفريق يكسر التواصل وقد يترك علاجاً لازماً.' },
      { en: 'Adding a second antibiotic without review broadens exposure without finding the source.', ar: 'إضافة مضاد ثانٍ دون مراجعة توسع التعرض دون إيجاد المصدر.' },
      { en: 'Correct — ask for review of indication, source and duration, because failure to improve demands reassessment.', ar: 'صحيح — اطلب مراجعة المؤشر والمصدر والمدة، لأن عدم التحسن يتطلب إعادة تقييم.' },
    ],
  },
  'q-L06-010-11': {
    vignette: { en: 'Four patients are assessed and the team identifies who most likely carries resistant organisms.', ar: 'أربعة مرضى يُقيّمون والفريق يحدد من الأرجح أن يحمل كائنات مقاومة.' },
    optionRationales: [
      { en: 'Correct — repeated admissions and recent broad-spectrum antibiotics select and expose patients to resistant organisms.', ar: 'صحيح — دخول متكرر ومضادات واسعة الطيف حديثة تنتقي وتعرض المرضى لكائنات مقاومة.' },
      { en: 'A first narrow-spectrum course carries far less selection pressure and hospital exposure.', ar: 'كورس أول ضيق الطيف يحمل ضغط انتقاء وتعرض مستشفى أقل بكثير.' },
      { en: 'A healed wound offers no ongoing portal or antibiotic pressure selecting resistance.', ar: 'جرح ملتئم لا يقدم مدخلاً مستمراً أو ضغط مضاد ينتقي المقاومة.' },
      { en: 'A cold is viral and, without antibiotics or admissions, adds little resistance risk.', ar: 'نزلة البرد فيروسية، ودون مضادات أو دخول تضيف خطر مقاومة قليلاً.' },
    ],
  },
  'q-L06-010-12': {
    vignette: { en: 'A ward designs its stewardship bundle covering starting, continuing and stopping antibiotics.', ar: 'جناح يصمم حزمة إشرافه تغطي بدء المضادات واستمرارها وإيقافها.' },
    optionRationales: [
      { en: 'Broad cover for every fever treats colonisation and viruses, driving resistance.', ar: 'تغطية واسعة لكل حمى تعالج الاستعمار والفيروسات، دافعة المقاومة.' },
      { en: 'Correct — cultures first, on-time doses, scheduled review, early oral switch and stopping when excluded cover the whole course.', ar: 'صحيح — مزارع أولاً وجرعات في وقتها ومراجعة مجدولة وتحويل فموي مبكر وإيقاف عند الاستبعاد تغطي الكورس كله.' },
      { en: 'Longer courses for safety usually add harm once the needed duration is complete.', ar: 'كورسات أطول للأمان تضيف ضرراً عادة بعد اكتمال المدة اللازمة.' },
      { en: 'Treating every positive culture medicalises colonisation and selects resistance.', ar: 'علاج كل مزرعة إيجابية يطبّب الاستعمار وينتقي المقاومة.' },
    ],
  },
  // quiz-NV-L06-012 — Opioid Analgesics and Safe Pain Management
  'q-L06-012-01': {
    vignette: { en: 'After an opioid dose a patient becomes increasingly hard to rouse while breathing still looks adequate.', ar: 'بعد جرعة أفيوني يصبح مريض أصعب إيقاظاً تدريجياً بينما التنفس ما زال يبدو كافياً.' },
    optionRationales: [
      { en: 'Correct — deepening sedation appears before the respiratory rate falls, making it the earliest warning of respiratory depression.', ar: 'صحيح — تعمق التخدير يظهر قبل انخفاض معدل التنفس، جاعلاً إياه أبكر تحذير من تثبيط التنفس.' },
      { en: 'A cough suggests airway irritation or infection, not opioid-induced hypoventilation.', ar: 'السعال يوحي بتهيج مجرى هواء أو عدوى، لا نقص تهوية بسبب الأفيوني.' },
      { en: 'Hypertension is not the early sign; opioids more typically lower alertness and ventilation.', ar: 'ارتفاع الضغط ليس العلامة المبكرة؛ الأفيونيات تخفض اليقظة والتهوية عادة أكثر.' },
      { en: 'Diarrhoea is the opposite gut effect; opioids characteristically constipate.', ar: 'الإسهال تأثير الأمعاء المعاكس؛ الأفيونيات تسبب الإمساك مميزاً.' },
    ],
  },
  'q-L06-012-02': {
    vignette: { en: 'A patient on regular opioids asks which side effect still needs prevention weeks into treatment.', ar: 'مريض على أفيونيات منتظمة يسأل أي أثر جانبي ما زال يحتاج وقاية بعد أسابيع علاج.' },
    optionRationales: [
      { en: 'Nausea usually settles as tolerance develops over the first days of therapy.', ar: 'الغثيان يستقر عادة مع تطور التحمل خلال أيام العلاج الأولى.' },
      { en: 'Correct — tolerance does not develop to constipation, so bowel prophylaxis is needed from the first dose onwards.', ar: 'صحيح — التحمل لا يتطور للإمساك، لذا وقاية الأمعاء لازمة من الجرعة الأولى فصاعداً.' },
      { en: 'Itching commonly eases with continued use and is not the persistent effect asked about.', ar: 'الحكة تخف عادة مع الاستمرار وليست التأثير المستمر المسؤول عنه.' },
      { en: 'Drowsiness generally lessens as tolerance develops, unlike the bowel effect.', ar: 'النعاس يقل عموماً مع تطور التحمل، على عكس تأثير الأمعاء.' },
    ],
  },
  'q-L06-012-03': {
    vignette: { en: 'After surgery a patient needs pain controlled well enough to breathe deeply and mobilise.', ar: 'بعد جراحة يحتاج مريض ضبط ألم جيداً بما يكفي للتنفس العميق والتحرك.' },
    optionRationales: [
      { en: 'Silencing complaints is not the goal and can hide under-treatment or oversedation.', ar: 'إسكات الشكاوى ليس الهدف وقد يخفي نقص علاج أو تخديراً مفرطاً.' },
      { en: 'The highest tolerated dose maximises sedation and respiratory risk without added function.', ar: 'أعلى جرعة محتملة تعظم التخدير وخطر التنفس دون وظيفة إضافية.' },
      { en: 'Correct — the lowest dose restoring breathing, movement and sleep balances relief against oversedation.', ar: 'صحيح — أدنى جرعة تستعيد التنفس والحركة والنوم توازن الراحة مقابل التخدير المفرط.' },
      { en: 'A fixed dose ignores age, tolerance, kidney function and differing pain severity.', ar: 'جرعة ثابتة تتجاهل العمر والتحمل ووظيفة الكلى واختلاف شدة الألم.' },
    ],
  },
  'q-L06-012-04': {
    vignette: { en: 'Naloxone is kept available wherever opioids are given and a student asks what it actually does.', ar: 'النالوكسون يُبقى متاحاً حيثما تعطى الأفيونيات وطالب يسأل ما يفعله فعلاً.' },
    optionRationales: [
      { en: 'Naloxone blocks opioid receptors, so it reduces rather than increases opioid effect.', ar: 'النالوكسون يحجب مستقبلات الأفيوني، فيقلل تأثير الأفيوني بدل زيادته.' },
      { en: 'Constipation is managed with bowel regimens, not with an opioid antagonist rescue drug.', ar: 'الإمساك يدار بأنظمة أمعاء، لا بدواء إنقاذ مضاد للأفيوني.' },
      { en: 'Tolerance still develops with use; naloxone does not prevent that adaptation.', ar: 'التحمل يتطور مع الاستخدام مع ذلك؛ النالوكسون لا يمنع ذلك التكيف.' },
      { en: 'Correct — naloxone is an opioid antagonist that reverses effects such as respiratory depression and oversedation.', ar: 'صحيح — النالوكسون مضاد أفيوني يعكس تأثيرات مثل تثبيط التنفس والتخدير المفرط.' },
    ],
  },
  'q-L06-012-05': {
    vignette: { en: 'A scheduled opioid dose is due but the patient is already drowsy and slow to respond.', ar: 'جرعة أفيوني مجدولة مستحقة لكن المريض نعسان أصلاً وبطيء الاستجابة.' },
    optionRationales: [
      { en: 'Correct — reassess sedation, respiratory rate and saturation and report before giving, as opioid may be accumulating.', ar: 'صحيح — أعد تقييم التخدير ومعدل التنفس والتشبع وأبلغ قبل الإعطاء، فقد يتراكم الأفيوني.' },
      { en: 'Giving on schedule into existing drowsiness can precipitate respiratory depression.', ar: 'الإعطاء في الموعد داخل نعاس موجود قد يرسب تثبيط التنفس.' },
      { en: 'A double dose in a drowsy patient is a direct route to life-threatening oversedation.', ar: 'جرعة مضاعفة في مريض نعسان طريق مباشر لتخدير مفرط مهدد للحياة.' },
      { en: 'Waking the patient briefly does not remove the accumulated opioid or its risk.', ar: 'إيقاظ المريض لحظياً لا يزيل الأفيوني المتراكم أو خطره.' },
    ],
  },
  'q-L06-012-06': {
    vignette: { en: 'A patient with a history of substance use reports severe pain after an injury.', ar: 'مريض بتاريخ تعاطي مواد يذكر ألماً شديداً بعد إصابة.' },
    optionRationales: [
      { en: 'Withholding opioids entirely undertreats real pain and is a recognised source of harm.', ar: 'حجب الأفيونيات تماماً ينقص علاج ألم حقيقي وهو مصدر ضرر معروف.' },
      { en: 'Correct — treat the pain with a clear plan and monitor as for any patient, without stigma or undertreatment.', ar: 'صحيح — عالج الألم بخطة واضحة وراقب كما لأي مريض، دون وصمة أو نقص علاج.' },
      { en: 'A placebo deceives the patient, breaches trust and leaves severe pain untreated.', ar: 'دواء وهمي يخدع المريض ويكسر الثقة ويترك ألماً شديداً دون علاج.' },
      { en: 'A token small dose with silence is covert undertreatment, not a pain plan.', ar: 'جرعة رمزية صغيرة مع صمت نقص علاج خفي، لا خطة ألم.' },
    ],
  },
  'q-L06-012-07': {
    vignette: { en: 'Prescribers compare four patients and decide whose starting opioid dose should be smallest.', ar: 'الواصفون يقارنون أربعة مرضى ويقررون جرعة أفيوني من البدئية يجب أن تكون الأصغر.' },
    optionRationales: [
      { en: 'Long-term opioid use builds tolerance, so such patients often need larger, not smaller, doses.', ar: 'استخدام الأفيوني طويل الأمد يبني تحملاً، فهؤلاء يحتاجون جرعات أكبر لا أصغر غالباً.' },
      { en: 'A young adult with a fracture usually has good clearance and no special sensitivity.', ar: 'بالغ شاب بكسر لديه تصفية جيدة عادة ولا حساسية خاصة.' },
      { en: 'Correct — no tolerance plus older age and renal impairment means accumulation and high sensitivity to opioids.', ar: 'صحيح — لا تحمل مع تقدم عمر وضعف كلى يعني تراكماً وحساسية عالية للأفيونيات.' },
      { en: 'A stable cancer-pain dose reflects established tolerance and should not be cut by assumption.', ar: 'جرعة ألم سرطان مستقرة تعكس تحملاً قائماً ولا يجب خفضها بالافتراض.' },
    ],
  },
  'q-L06-012-08': {
    vignette: { en: 'A nurse monitors both breathing rate and oxygen saturation after opioid doses and explains why.', ar: 'ممرضة تراقب معدل التنفس وتشبع الأكسجين معاً بعد جرعات أفيوني وتشرح لماذا.' },
    optionRationales: [
      { en: 'Saturation measures oxygenation, not pain intensity, which is assessed by patient report.', ar: 'التشبع يقيس الأكسجة لا شدة الألم، التي تُقيّم بتقرير المريض.' },
      { en: 'Saturation complements the sedation score; sedation remains the earliest warning sign.', ar: 'التشبع يكمل درجة التخدير؛ التخدير يبقى أبكر علامة تحذير.' },
      { en: 'Bowel function is assessed separately and is not shown by a saturation probe.', ar: 'وظيفة الأمعاء تُقيّم منفصلاً ولا يظهرها مسبار التشبع.' },
      { en: 'Correct — falling saturation shows hypoventilation is now impairing oxygenation, confirming the clinical effect.', ar: 'صحيح — انخفاض التشبع يظهر أن نقص التهوية يضعف الأكسجة الآن، مؤكداً التأثير السريري.' },
    ],
  },
  'q-L06-012-09': {
    vignette: { en: 'A patient on regular opioids has not opened their bowels for several days and feels bloated.', ar: 'مريض على أفيونيات منتظمة لم يفتح أمعاءه منذ أيام عدة ويشعر بانتفاخ.' },
    optionRationales: [
      { en: 'Correct — start the prescribed bowel regimen and encourage fluids and mobility, as opioid constipation needs active treatment.', ar: 'صحيح — ابدأ نظام الأمعاء الموصوف وشجع السوائل والحركة، فإمساك الأفيوني يحتاج علاجاً فعالاً.' },
      { en: 'Waiting longer risks impaction, pain and vomiting from established constipation.', ar: 'الانتظار أطول يهدد بانحشار وألم وقيء من إمساك قائم.' },
      { en: 'Stopping the opioid sacrifices pain control instead of treating the predictable side effect.', ar: 'إيقاف الأفيوني يضحي بضبط الألم بدل علاج الأثر الجانبي المتوقع.' },
      { en: 'Daily enemas are invasive and are not the routine answer to opioid constipation.', ar: 'حقن شرجية يومية غازية وليست الجواب الروتيني لإمساك الأفيوني.' },
    ],
  },
  'q-L06-012-10': {
    vignette: { en: 'A patient on opioids is found unresponsive with very slow, shallow breathing.', ar: 'مريض على أفيونيات يُوجد غير مستجيب بتنفس بطيء جداً وسطحي.' },
    optionRationales: [
      { en: 'More opioid would deepen respiratory depression in a patient already unresponsive.', ar: 'مزيد من الأفيوني سيعمق تثبيط التنفس في مريض غير مستجيب أصلاً.' },
      { en: 'Correct — support the airway, give oxygen, call for help and give naloxone as ordered to reverse the opioid.', ar: 'صحيح — ادعم مجرى الهواء وأعط أكسجيناً واطلب مساعدة وأعط النالوكسون كما أُمر لعكس الأفيوني.' },
      { en: 'Documenting and observing wastes the minutes in which breathing can be restored.', ar: 'التوثيق والملاحظة يضيعان الدقائق التي يمكن فيها استعادة التنفس.' },
      { en: 'Sitting them up and leaving abandons an unresponsive patient with a threatened airway.', ar: 'إجلاسهم وتركهم يهجر مريضاً غير مستجيب بمجرى هواء مهدد.' },
    ],
  },
  'q-L06-012-11': {
    vignette: { en: 'A unit builds its opioid safety bundle so relief is achieved without preventable harm.', ar: 'وحدة تبني حزمة أمان الأفيوني لتحقيق الراحة دون ضرر يمكن منعه.' },
    optionRationales: [
      { en: 'Fixed doses ignore tolerance, age and kidney function, harming patients at both extremes.', ar: 'جرعات ثابتة تتجاهل التحمل والعمر ووظيفة الكلى، مؤذية مرضى عند الطرفين.' },
      { en: 'Avoiding opioids entirely leaves severe pain untreated and function unrecovered.', ar: 'تجنب الأفيونيات تماماً يترك ألماً شديداً دون علاج ووظيفة دون استعادة.' },
      { en: 'Correct — sedation scoring, respiratory monitoring, bowel prophylaxis and naloxone availability cover warning, prevention and rescue.', ar: 'صحيح — درجة التخدير ومراقبة التنفس ووقاية الأمعاء وتوفر النالوكسون تغطي التحذير والوقاية والإنقاذ.' },
      { en: 'Waiting for requests under-treats patients who cannot ask and misses scheduled reassessment.', ar: 'انتظار الطلبات ينقص علاج من لا يستطيع الطلب ويفوّت إعادة تقييم مجدولة.' },
    ],
  },
  'q-L06-012-12': {
    vignette: { en: 'After two weeks of regular opioids, a patient has the drug stopped suddenly and feels unwell.', ar: 'بعد أسبوعين من أفيونيات منتظمة، يُوقف الدواء فجأة لمريض ويشعر بتوعك.' },
    optionRationales: [
      { en: 'Withdrawal reflects physical dependence, which is expected adaptation, not addiction by itself.', ar: 'الانسحاب يعكس اعتماداً جسدياً، وهو تكيف متوقع، لا إدمان بذاته.' },
      { en: 'Abrupt stopping after regular use commonly produces symptoms, so no effect is unlikely.', ar: 'الإيقاف المفاجئ بعد استخدام منتظم ينتج أعراضاً عادة، فلا تأثير غير مرجح.' },
      { en: 'Tolerance develops during use; stopping does not create it instantly.', ar: 'التحمل يتطور أثناء الاستخدام؛ الإيقاف لا يخلقه فوراً.' },
      { en: 'Correct — physical dependence means abrupt cessation triggers withdrawal, so opioids should be tapered when stopping.', ar: 'صحيح — الاعتماد الجسدي يعني أن الإيقاف المفاجئ يرسب انسحاباً، لذا يجب تنقيص الأفيونيات عند الإيقاف.' },
    ],
  },
  // quiz-NV-L06-013 — Antihypertensive Drugs
  'q-L06-013-01': {
    vignette: { en: 'Weeks after starting an ACE inhibitor, a patient reports a persistent dry, tickly cough.', ar: 'بعد أسابيع من بدء مثبط إنزيم محول، يذكر مريض سعالاً جافاً مستمراً ومزعجاً.' },
    optionRationales: [
      { en: 'The cough occurs at ordinary doses and does not by itself signal an overdose.', ar: 'السعال يحدث عند جرعات عادية ولا يدل بذاته على جرعة زائدة.' },
      { en: 'Correct — bradykinin accumulation causes this recognised cough, which may need a switch to another drug class.', ar: 'صحيح — تراكم البراديكينين يسبب هذا السعال المعروف، الذي قد يحتاج تحويلاً لفئة دواء أخرى.' },
      { en: 'A dry cough without swelling or breathing difficulty is not an allergic emergency.', ar: 'سعال جاف دون تورم أو صعوبة تنفس ليس طارئ حساسية.' },
      { en: 'Resistance is an antibiotic concept; this cough is a pharmacological side effect.', ar: 'المقاومة مفهوم مضاد حيوي؛ هذا السعال أثر جانبي دوائي.' },
    ],
  },
  'q-L06-013-02': {
    vignette: { en: 'Blood tests are booked shortly after a patient starts an ACE inhibitor for hypertension.', ar: 'تحاليل دم تُحجز بعد بدء مريض مثبط إنزيم محول لارتفاع الضغط بوقت قصير.' },
    optionRationales: [
      { en: 'ACE inhibitors tend to raise, not lower, potassium through reduced aldosterone.', ar: 'مثبطات الإنزيم المحول تميل لرفع البوتاسيوم لا خفضه عبر ألدوستيرون منخفض.' },
      { en: 'Platelets are not the monitored concern when starting this drug class.', ar: 'الصفائح ليست الهم المراقب عند بدء فئة الدواء هذه.' },
      { en: 'Correct — reduced aldosterone and renal effects can raise potassium and creatinine, so both need checking.', ar: 'صحيح — ألدوستيرون منخفض وتأثيرات كلوية قد ترفع البوتاسيوم والكرياتينين، فكلاهما يحتاج فحصاً.' },
      { en: 'Falling calcium is not the characteristic laboratory risk of ACE inhibitors.', ar: 'انخفاض الكالسيوم ليس خطر المختبر المميز لمثبطات الإنزيم المحول.' },
    ],
  },
  'q-L06-013-03': {
    vignette: { en: 'A patient on a calcium channel blocker notices swollen ankles by the end of the day.', ar: 'مريض على حاصر قناة كالسيوم يلاحظ كاحلين متورمين بحلول نهاية اليوم.' },
    optionRationales: [
      { en: 'Heart failure is one cause of oedema, but this pattern on this drug is a known side effect.', ar: 'فشل القلب سبب للوذمة، لكن هذا النمط على هذا الدواء أثر جانبي معروف.' },
      { en: 'Isolated ankle swelling without rash or airway signs is not an allergic reaction.', ar: 'تورم كاحل معزول دون طفح أو علامات مجرى هواء ليس تفاعل حساسية.' },
      { en: 'The swelling occurs at correct doses because of how the drug dilates vessels.', ar: 'التورم يحدث عند جرعات صحيحة بسبب كيفية توسيع الدواء للأوعية.' },
      { en: 'Correct — precapillary dilation shifts fluid into dependent tissues, causing ankle oedema as a known side effect.', ar: 'صحيح — توسع ما قبل الشعيرات ينقل السائل لأنسجة معتمدة، مسبباً وذمة كاحل كأثر جانبي معروف.' },
    ],
  },
  'q-L06-013-04': {
    vignette: { en: 'A patient with diabetes starts a beta-blocker and is taught which warning signs may change.', ar: 'مريض سكري يبدأ حاصر بيتا ويُعلّم أي علامات تحذير قد تتغير.' },
    optionRationales: [
      { en: 'Correct — beta-blockade blunts sympathetic warning signs, so the racing pulse of hypoglycaemia may not appear.', ar: 'صحيح — حصر بيتا يضعف علامات تحذير ودي، فقد لا يظهر نبض نقص السكر المتسارع.' },
      { en: 'Glucose effects are more complex; the key teaching point is masked warning signs.', ar: 'تأثيرات الجلوكوز أعقد؛ نقطة التعليم الأساسية علامات تحذير مقنعة.' },
      { en: 'Beta-blockers treat some thyroid symptoms; they do not cause hyperthyroidism.', ar: 'حاصرات بيتا تعالج بعض أعراض الغدة؛ لا تسبب فرط نشاطها.' },
      { en: 'Hypoglycaemia can still occur, and it may be harder for the patient to notice.', ar: 'نقص السكر قد يحدث مع ذلك، وقد يكون أصعب على المريض ملاحظته.' },
    ],
  },
  'q-L06-013-05': {
    vignette: { en: 'After a first alpha-blocker dose, a patient feels dizzy and unsteady on standing up.', ar: 'بعد جرعة حاصر ألفا أولى، يشعر مريض بدوار وعدم ثبات عند الوقوف.' },
    optionRationales: [
      { en: 'Walking while dizzy invites a fall and injury instead of assessment and safety.', ar: 'المشي أثناء الدوار يدعو لسقوط وإصابة بدل التقييم والأمان.' },
      { en: 'Correct — check lying and standing pressure, lay them down and report this first-dose postural hypotension.', ar: 'صحيح — افحص ضغط الاستلقاء والوقوف وأضجعهم وأبلغ عن انخفاض ضغط الوضعية هذا بعد الجرعة الأولى.' },
      { en: 'Increasing the dose would deepen the postural drop and fall risk.', ar: 'زيادة الجرعة ستعمق هبوط الوضعية وخطر السقوط.' },
      { en: 'An early next dose adds vasodilation while pressure is already falling on standing.', ar: 'جرعة تالية مبكرة تضيف توسع أوعية بينما الضغط يهبط أصلاً عند الوقوف.' },
    ],
  },
  'q-L06-013-06': {
    vignette: { en: 'A patient on an ACE inhibitor develops swelling of the lips and tongue.', ar: 'مريض على مثبط إنزيم محول يصاب بتورم الشفتين واللسان.' },
    optionRationales: [
      { en: 'Documenting and continuing leaves a threatened airway untreated and the drug still given.', ar: 'التوثيق والاستمرار يترك مجرى هواء مهدداً دون علاج والدواء ما زال يعطى.' },
      { en: 'Another dose could worsen angio-oedema and obstruct the airway completely.', ar: 'جرعة أخرى قد تسوء الوذمة الوعائية وتسد مجرى الهواء تماماً.' },
      { en: 'Correct — treat this as angio-oedema and escalate immediately, stopping the drug and protecting the airway.', ar: 'صحيح — عالج هذا كوذمة وعائية وصعّد فوراً، موقفاً الدواء وحامياً مجرى الهواء.' },
      { en: 'A cold compress does nothing for swelling that can close the airway.', ar: 'كمادة باردة لا تفعل شيئاً لتورم قد يغلق مجرى الهواء.' },
    ],
  },
  'q-L06-013-07': {
    vignette: { en: 'A first antihypertensive dose is prescribed for bedtime and the patient asks why.', ar: 'جرعة خافض ضغط أولى توصف لوقت النوم والمريض يسأل لماذا.' },
    optionRationales: [
      { en: 'Absorption is not the reason; posture during the first-dose effect is.', ar: 'الامتصاص ليس السبب؛ الوضعية أثناء تأثير الجرعة الأولى هي السبب.' },
      { en: 'Nausea avoidance is not the purpose of night-time first dosing here.', ar: 'تجنب الغثيان ليس غرض جرعة أولى ليلية هنا.' },
      { en: 'Cost does not change with the hour the first dose is taken.', ar: 'التكلفة لا تتغير بساعة أخذ الجرعة الأولى.' },
      { en: 'Correct — lying down overnight blunts the impact of first-dose postural hypotension and fall risk.', ar: 'صحيح — الاستلقاء طوال الليل يضعف تأثير انخفاض ضغط الوضعية بعد الجرعة الأولى وخطر السقوط.' },
    ],
  },
  'q-L06-013-08': {
    vignette: { en: 'A patient stops their blood pressure tablets because they feel perfectly well without them.', ar: 'مريض يوقف أقراص ضغطه لأنه يشعر بأنه بخير تماماً دونها.' },
    optionRationales: [
      { en: 'Correct — hypertension is usually silent, and treatment prevents stroke, heart and kidney damage rather than relieving symptoms.', ar: 'صحيح — ارتفاع الضغط صامت عادة، والعلاج يمنع السكتة وضرر القلب والكلى بدل تخفيف أعراض.' },
      { en: 'Agreeing to stop abandons prevention while pressure silently rises again.', ar: 'الموافقة على الإيقاف تهجر الوقاية بينما الضغط يرتفع صامتاً مجدداً.' },
      { en: 'Increasing a dose the patient is not taking solves neither adherence nor understanding.', ar: 'زيادة جرعة لا يأخذها المريض لا تحل الالتزام ولا الفهم.' },
      { en: 'Stopping monitoring removes the evidence that would show pressure creeping back up.', ar: 'إيقاف المراقبة يزيل الدليل الذي سيظهر الضغط يزحف صاعداً مجدداً.' },
    ],
  },
  'q-L06-013-09': {
    vignette: { en: 'A patient with hypertension buys a cold remedy and asks whether it can affect blood pressure.', ar: 'مريض بارتفاع ضغط يشتري علاج برد ويسأل هل يمكن أن يؤثر في ضغط الدم.' },
    optionRationales: [
      { en: 'Vitamin C does not constrict vessels or raise blood pressure in this way.', ar: 'فيتامين ج لا يقبض الأوعية أو يرفع ضغط الدم بهذه الطريقة.' },
      { en: 'Correct — decongestants stimulate alpha receptors, constricting vessels and raising blood pressure.', ar: 'صحيح — مزيلات الاحتقان تحفز مستقبلات ألفا، قابضة الأوعية ورافعة ضغط الدم.' },
      { en: 'A calcium supplement is not a recognised pressor in ordinary use.', ar: 'مكمل كالسيوم ليس رافع ضغط معروفاً في الاستخدام العادي.' },
      { en: 'Antacids neutralise stomach acid and do not raise pressure through vasoconstriction.', ar: 'مضادات الحموضة تعادل حمض المعدة ولا ترفع الضغط عبر قبض الأوعية.' },
    ],
  },
  'q-L06-013-10': {
    vignette: { en: 'A patient with asthma on a beta-blocker develops new wheeze and tighter breathing.', ar: 'مريض ربو على حاصر بيتا يصاب بصفير جديد وتنفس أضيق.' },
    optionRationales: [
      { en: 'More beta-blockade can worsen bronchospasm in a patient already wheezing.', ar: 'مزيد من حصر بيتا قد يسوء تشنج القصبات في مريض يصفر أصلاً.' },
      { en: 'New wheeze after this drug is plausibly related and must not be dismissed.', ar: 'صفير جديد بعد هذا الدواء مرتبط معقولاً ويجب ألا يُستبعد.' },
      { en: 'Correct — report it for review of the drug choice, because beta-blockers can provoke bronchospasm in asthma.', ar: 'صحيح — أبلغ عنه لمراجعة اختيار الدواء، لأن حاصرات بيتا قد ترسب تشنج قصبات في الربو.' },
      { en: 'A second beta-blocker doubles the very effect threatening the airways.', ar: 'حاصر بيتا ثانٍ يضاعف التأثير نفسه المهدد لمجاري الهواء.' },
    ],
  },
  'q-L06-013-11': {
    vignette: { en: 'A clinic designs follow-up checks that catch the common harms of antihypertensive therapy.', ar: 'عيادة تصمم فحوص متابعة تلتقط أضرار علاج خافض الضغط الشائعة.' },
    optionRationales: [
      { en: 'One clinic reading misses postural drops, electrolyte shifts and renal effects entirely.', ar: 'قراءة عيادة واحدة تفوّت هبوط الوضعية وتحولات الكهارل والتأثيرات الكلوية تماماً.' },
      { en: 'Patient report matters, but silent potassium and creatinine changes need blood tests.', ar: 'تقرير المريض يهم، لكن تغيرات بوتاسيوم وكرياتينين صامتة تحتاج تحاليل دم.' },
      { en: 'Annual bloods are too infrequent after starting or changing these drugs.', ar: 'تحاليل سنوية نادرة جداً بعد بدء هذه الأدوية أو تغييرها.' },
      { en: 'Correct — postural pressures, electrolytes, renal function and symptom review together catch the common harms.', ar: 'صحيح — ضغوط الوضعية والكهارل ووظيفة الكلى ومراجعة الأعراض معاً تلتقط الأضرار الشائعة.' },
    ],
  },
  'q-L06-013-12': {
    vignette: { en: 'A patient on a beta-blocker has a low pressure reading but feels completely well.', ar: 'مريض على حاصر بيتا لديه قراءة ضغط منخفضة لكنه يشعر بأنه بخير تماماً.' },
    optionRationales: [
      { en: 'Correct — recheck the reading, review the dose with the team and watch for symptoms before any change.', ar: 'صحيح — أعد فحص القراءة وراجع الجرعة مع الفريق وراقب الأعراض قبل أي تغيير.' },
      { en: 'An extra dose would lower pressure further in a patient already reading low.', ar: 'جرعة إضافية ستخفض الضغط أكثر في مريض قراءته منخفضة أصلاً.' },
      { en: 'Ignoring a low reading misses a possible trend towards symptomatic hypotension.', ar: 'تجاهل قراءة منخفضة يفوّت اتجاهاً محتملاً نحو انخفاض ضغط عرضي.' },
      { en: 'Stopping permanently on one reading is a unilateral change that may lose needed control.', ar: 'الإيقاف نهائياً على قراءة واحدة تغيير أحادي قد يفقد ضبطاً لازماً.' },
    ],
  },
  // quiz-NV-L06-014 — Diuretics and Fluid Balance
  'q-L06-014-01': {
    vignette: { en: 'A patient with acute fluid overload needs the diuretic class that removes fluid most powerfully.', ar: 'مريض بحمل سوائل حاد يحتاج فئة المدر التي تزيل السائل بقوة أكبر.' },
    optionRationales: [
      { en: 'Thiazides are useful for hypertension but produce a gentler diuresis than loop agents.', ar: 'الثيازيدات مفيدة لارتفاع الضغط لكنها تنتج إدراراً ألطف من عوامل الحلقة.' },
      { en: 'Spironolactone is a weaker, potassium-sparing diuretic used for different indications.', ar: 'السبيرونولاكتون مدر أضعف حافظ للبوتاسيوم يستخدم لمؤشرات مختلفة.' },
      { en: 'Correct — loop diuretics such as furosemide act on the ascending loop and produce the strongest diuresis.', ar: 'صحيح — مدرات الحلقة مثل الفوروسيميد تعمل على الحلقة الصاعدة وتنتج أقوى إدرار.' },
      { en: 'Acetazolamide is a weak diuretic mainly used for other purposes such as glaucoma.', ar: 'الأسيتازولاميد مدر ضعيف يستخدم أساساً لأغراض أخرى مثل الجلوكوما.' },
    ],
  },
  'q-L06-014-02': {
    vignette: { en: 'A patient starting spironolactone is booked for blood tests and asked what is being watched.', ar: 'مريض يبدأ السبيرونولاكتون تُحجز له تحاليل دم ويُسأل ما يُراقب.' },
    optionRationales: [
      { en: 'Spironolactone spares potassium rather than wasting it like loop diuretics do.', ar: 'السبيرونولاكتون يحفظ البوتاسيوم بدل إهداره كما تفعل مدرات الحلقة.' },
      { en: 'It has a clear electrolyte effect, which is exactly why monitoring is booked.', ar: 'له تأثير كهارل واضح، وهو بالضبط سبب حجز المراقبة.' },
      { en: 'Calcium is not its defining electrolyte effect; potassium retention is.', ar: 'الكالسيوم ليس تأثير كهارله المعرّف؛ احتباس البوتاسيوم هو.' },
      { en: 'Correct — blocking aldosterone reduces potassium excretion, so hyperkalaemia is the risk to monitor.', ar: 'صحيح — حجب الألدوستيرون يقلل إخراج البوتاسيوم، ففرط البوتاسيوم هو الخطر المراقب.' },
    ],
  },
  'q-L06-014-03': {
    vignette: { en: 'A patient on digoxin and a diuretic has bloods checked for the change that raises toxicity.', ar: 'مريض على الديجوكسين ومدر تُفحص تحاليله للتغير الذي يرفع السمية.' },
    optionRationales: [
      { en: 'Correct — hypokalaemia increases digoxin binding and toxicity, so potassium losses must be corrected as ordered.', ar: 'صحيح — نقص البوتاسيوم يزيد ارتباط الديجوكسين وسميته، لذا يجب تصحيح فقد البوتاسيوم كما أُمر.' },
      { en: 'High sodium affects fluid balance but is not the classic digoxin potentiator.', ar: 'الصوديوم المرتفع يؤثر في توازن السوائل لكنه ليس معزز الديجوكسين الكلاسيكي.' },
      { en: 'Low calcium does not potentiate digoxin the way low potassium does.', ar: 'الكالسيوم المنخفض لا يعزز الديجوكسين كما يفعل البوتاسيوم المنخفض.' },
      { en: 'Chloride change is not the electrolyte shift that makes digoxin more toxic.', ar: 'تغير الكلوريد ليس تحول الكهارل الذي يجعل الديجوكسين أكثر سمية.' },
    ],
  },
  'q-L06-014-04': {
    vignette: { en: 'A patient asks when to take a daily diuretic so nights are not disturbed by toilet trips.', ar: 'مريض يسأل متى يأخذ مدراً يومياً حتى لا تُزعج الليالي برحلات حمام.' },
    optionRationales: [
      { en: 'Evening dosing pushes urine production into the night, disturbing sleep and risking falls.', ar: 'جرعة مسائية تدفع إنتاج البول إلى الليل، مزعجة النوم ومهددة بسقوط.' },
      { en: 'Correct — morning dosing lets the diuresis happen during the day, protecting sleep and reducing night falls.', ar: 'صحيح — جرعة صباحية تترك الإدرار يحدث أثناء النهار، حامية النوم ومقللة سقوط الليل.' },
      { en: 'Midnight dosing guarantees nocturia at the least safe, darkest hour.', ar: 'جرعة منتصف الليل تضمن تبولاً ليلياً في أقل ساعة أماناً وظلاماً.' },
      { en: 'Waiting until asked breaks the regular schedule fluid control depends on.', ar: 'الانتظار حتى يُطلب يكسر الجدول المنتظم الذي يعتمد عليه ضبط السوائل.' },
    ],
  },
  'q-L06-014-05': {
    vignette: { en: 'Blood results show a low potassium in a patient taking furosemide for fluid overload.', ar: 'نتائج دم تظهر بوتاسيوم منخفضاً في مريض يأخذ الفوروسيميد لحمل سوائل.' },
    optionRationales: [
      { en: 'Low potassium risks arrhythmia and must never simply be ignored.', ar: 'البوتاسيوم المنخفض يهدد باضطراب إيقاع ويجب ألا يُتجاهل ببساطة أبداً.' },
      { en: 'More diuretic would waste further potassium and deepen the deficit.', ar: 'مزيد من المدر سيهدر بوتاسيوم إضافياً ويعمق النقص.' },
      { en: 'Correct — report it, follow the replacement plan and watch for arrhythmia while potassium is corrected.', ar: 'صحيح — أبلغ عنه واتبع خطة التعويض وراقب اضطراب الإيقاع بينما يُصحح البوتاسيوم.' },
      { en: 'Restricting fluids does not replace potassium or protect the heart rhythm.', ar: 'تقييد السوائل لا يعوض البوتاسيوم أو يحمي إيقاع القلب.' },
    ],
  },
  'q-L06-014-06': {
    vignette: { en: 'A patient on diuretics loses weight rapidly over two days and feels dizzy on standing.', ar: 'مريض على مدرات يفقد وزناً بسرعة خلال يومين ويشعر بدوار عند الوقوف.' },
    optionRationales: [
      { en: 'Stable weight suggests balanced fluid status, not excessive loss.', ar: 'وزن مستقر يوحي بحالة سوائل متوازنة، لا فقد مفرط.' },
      { en: 'Improved breathlessness is the intended effect of removing overload fluid.', ar: 'تحسن ضيق النفس التأثير المقصود لإزالة سائل الحمل الزائد.' },
      { en: 'A normal pressure is reassuring and does not suggest over-diuresis.', ar: 'ضغط طبيعي مطمئن ولا يوحي بإدرار مفرط.' },
      { en: 'Correct — rapid weight loss with dizziness signals excessive fluid removal and possible hypovolaemia needing review.', ar: 'صحيح — فقد وزن سريع مع دوار يدل على إزالة سوائل مفرطة ونقص حجم محتمل يحتاج مراجعة.' },
    ],
  },
  'q-L06-014-07': {
    vignette: { en: 'A patient taking a diuretic develops vomiting and diarrhoea on top of the drug losses.', ar: 'مريض يأخذ مدراً يصاب بقيء وإسهال فوق فقد الدواء.' },
    optionRationales: [
      { en: 'Correct — report it for review of electrolytes and dose, as combined losses risk hypokalaemia and hypovolaemia.', ar: 'صحيح — أبلغ عنه لمراجعة الكهارل والجرعة، فالفقد المشترك يهدد بنقص بوتاسيوم ونقص حجم.' },
      { en: 'The usual dose now adds drug losses to gut losses without any reassessment.', ar: 'الجرعة المعتادة تضيف الآن فقد دواء لفقد أمعاء دون أي إعادة تقييم.' },
      { en: 'Increasing the dose would accelerate fluid and potassium loss further.', ar: 'زيادة الجرعة ستسرع فقد السوائل والبوتاسيوم أكثر.' },
      { en: 'Stopping all fluids worsens dehydration while losses continue from every route.', ar: 'إيقاف كل السوائل يسوء الجفاف بينما الفقد يستمر من كل طريق.' },
    ],
  },
  'q-L06-014-08': {
    vignette: { en: 'A nurse keeps a strict fluid balance chart for a patient receiving diuretic therapy.', ar: 'ممرضة تبقي مخطط توازن سوائل صارماً لمريض يتلقى علاج مدر.' },
    optionRationales: [
      { en: 'Balance charts complement daily weights; neither replaces the other.', ar: 'مخططات التوازن تكمل الأوزان اليومية؛ لا يحل أحدهما محل الآخر.' },
      { en: 'Correct — intake against output is the direct evidence whether the diuretic is removing excess fluid.', ar: 'صحيح — الدخل مقابل الخرج الدليل المباشر هل المدر يزيل سائلاً زائداً.' },
      { en: 'The whole team uses the chart to judge response and adjust the plan.', ar: 'الفريق كله يستخدم المخطط للحكم على الاستجابة وتعديل الخطة.' },
      { en: 'Accurate recording is the point of the chart, not reduced documentation.', ar: 'التسجيل الدقيق هو غرض المخطط، لا توثيق منخفض.' },
    ],
  },
  'q-L06-014-09': {
    vignette: { en: 'Soon after a diuretic dose, a patient with limited mobility urgently needs the toilet.', ar: 'بعد جرعة مدر بوقت قصير، مريض محدود الحركة يحتاج الحمام عاجلاً.' },
    optionRationales: [
      { en: 'Asking them to wait risks incontinence, distress and a rushed, unsafe attempt alone.', ar: 'مطالبتهم بالانتظار تهدد بسلس وضيق ومحاولة متسرعة غير آمنة وحدهم.' },
      { en: 'Restricting fluids does not remove urine already formed or the urgent need.', ar: 'تقييد السوائل لا يزيل بولاً تكون أصلاً أو الحاجة العاجلة.' },
      { en: 'Correct — help promptly, keep the route safe and offer a commode if mobility is limited, preventing falls.', ar: 'صحيح — ساعد بسرعة وأبق الطريق آمناً واعرض كرسي حمام إن كانت الحركة محدودة، مانعاً السقوط.' },
      { en: 'A pad and abandonment sacrifice dignity and invite skin breakdown.', ar: 'حفاض وهجر يضحيان بالكرامة ويدعوان لتكسر الجلد.' },
    ],
  },
  'q-L06-014-10': {
    vignette: { en: 'A patient on a diuretic becomes confused and bloods show a markedly low sodium.', ar: 'مريض على مدر يصبح مشوشاً والتحاليل تظهر صوديوم منخفضاً بشكل ملحوظ.' },
    optionRationales: [
      { en: 'More diuretic can worsen sodium loss and deepen the confusion.', ar: 'مزيد من المدر قد يسوء فقد الصوديوم ويعمق التشوش.' },
      { en: 'Fluid restriction without an order is an unauthorised change in a confused patient.', ar: 'تقييد سوائل دون أمر تغيير غير مصرح في مريض مشوش.' },
      { en: 'Confusion with significant hyponatraemia is never a mild finding to ignore.', ar: 'تشوش مع نقص صوديوم مهم ليس أبداً نتيجة خفيفة تُتجاهل.' },
      { en: 'Correct — escalate immediately, because significant hyponatraemia with confusion can progress to seizures.', ar: 'صحيح — صعّد فوراً، لأن نقص صوديوم مهماً مع تشوش قد يتقدم لنوبات.' },
    ],
  },
  'q-L06-014-11': {
    vignette: { en: 'A ward agrees the observation set that shows both diuretic effect and diuretic harm.', ar: 'جناح يتفق على مجموعة ملاحظة تظهر تأثير المدر وضرر المدر معاً.' },
    optionRationales: [
      { en: 'Correct — daily weight, fluid balance, electrolytes, pressure and renal function track effect and harm together.', ar: 'صحيح — وزن يومي وتوازن سوائل وكهارل وضغط ووظيفة كلى تتابع التأثير والضرر معاً.' },
      { en: 'Weekly weight misses fluid shifts that happen over a single day.', ar: 'وزن أسبوعي يفوّت تحولات سوائل تحدث خلال يوم واحد.' },
      { en: 'Urine colour alone measures neither volume removed nor electrolyte loss.', ar: 'لون البول وحده لا يقيس حجماً مزالاً ولا فقد كهارل.' },
      { en: 'Thirst is subjective and cannot replace measured weight, balance and bloods.', ar: 'العطش ذاتي ولا يمكن أن يحل محل وزن وتوازن وتحاليل مقاسة.' },
    ],
  },
  'q-L06-014-12': {
    vignette: { en: 'A patient with heart failure on a diuretic gains no weight loss and breathlessness worsens.', ar: 'مريض فشل قلب على مدر لا يحقق فقد وزن وضيق النفس يسوء.' },
    optionRationales: [
      { en: 'Doubling the dose alone is an unauthorised change that may still miss the cause.', ar: 'مضاعفة الجرعة وحدها تغيير غير مصرح قد يفوّت السبب مع ذلك.' },
      { en: 'Correct — report possible inadequate diuresis for review of cause and plan rather than increasing the dose alone.', ar: 'صحيح — أبلغ عن إدرار غير كاف محتمل لمراجعة السبب والخطة بدل زيادة الجرعة وحدها.' },
      { en: 'Fluid restriction alone does not explain or fix failure to respond.', ar: 'تقييد السوائل وحده لا يفسر أو يصلح عدم الاستجابة.' },
      { en: 'Stopping the diuretic abandons treatment while congestion is worsening.', ar: 'إيقاف المدر يهجر العلاج بينما الاحتقان يسوء.' },
    ],
  },
};
