/**
 * Phase 62 question depth, batch 62 — quiz-NV-L18-026 (Integrated
 * Reasoning), quiz-NV-L18-027 (Preparing for Licensure Examinations),
 * quiz-NV-L18-028 (Comprehensive Exam Strategy and Question Technique),
 * quiz-NV-L18-029 (OSCE Station Types and Marking Schemes),
 * quiz-NV-L18-030 (OSCE Communication Stations) and quiz-NV-L18-031
 * (OSCE Skills Stations).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH62_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L18-026 — Integrated Reasoning
  'q-L18-026-01': {
    vignette: { en: 'A man with heart failure starts an anti-inflammatory for knee arthritis.', ar: 'رجل مصاب بفشل قلب يبدأ مضاد التهاب لالتهاب مفصل ركبته.' },
    optionRationales: [
      { en: 'These drugs reduce renal perfusion, so kidney function worsens rather than improves.', ar: 'هذه الأدوية تقلل تروية الكلى، فتسوء وظيفتها بدلاً من تحسنها.' },
      { en: 'Fluid retention usually raises blood pressure and weight, not lowers pressure alone.', ar: 'احتباس السوائل يرفع عادة ضغط الدم والوزن، لا يخفض الضغط وحده.' },
      { en: 'Retained sodium and water worsen congestion, undermining heart failure control badly.', ar: 'الصوديوم والماء المحتبسان يفاقمان الاحتقان ويقوضان ضبط فشل القلب بشدة.' },
      { en: 'Correct — monitor kidneys, fluid retention and stomach bleeding from this drug class.', ar: 'صحيح — راقب الكلى واحتباس السوائل ونزيف المعدة من هذه الفئة الدوائية.' },
    ],
  },
  'q-L18-026-02': {
    vignette: { en: 'A diabetic woman on a beta blocker feels sweaty but not shaky.', ar: 'امرأة مصابة بالسكري على حاصر بيتا تشعر بتعرق دون رعشة.' },
    optionRationales: [
      { en: 'Correct — blocked adrenergic responses mask tremor and racing pulse during hypoglycaemia.', ar: 'صحيح — استجابات أدرينالية محجوبة تخفي الرعشة وتسارع النبض أثناء هبوط السكر.' },
      { en: 'The danger is hidden low glucose, not high glucose as the sole effect.', ar: 'الخطر هو سكر منخفض مخفي، لا سكر مرتفع كأثر وحيد.' },
      { en: 'Beta blockade never prevents hypoglycaemia; it only hides its warning signs.', ar: 'حصر بيتا لا يمنع هبوط السكر أبداً؛ بل يخفي علاماته التحذيرية فقط.' },
      { en: 'Kidney protection is not the interaction this combination creates for her.', ar: 'حماية الكلى ليست التفاعل الذي يخلقه هذا المزيج لها.' },
    ],
  },
  'q-L18-026-03': {
    vignette: { en: 'An older inpatient carries five long-term conditions onto the ward.', ar: 'مريض مسن مقيم يحمل خمس حالات طويلة الأمد إلى الجناح.' },
    optionRationales: [
      { en: 'Chasing every target at once often harms frail patients through overtreatment.', ar: 'مطاردة كل هدف دفعة واحدة تضر غالباً مرضى وهنين عبر علاج مفرط.' },
      { en: 'Correct — sequence care by what threatens harm soonest, then address the rest.', ar: 'صحيح — رتّب الرعاية بما يهدد بضرر أقرب، ثم عالج الباقي.' },
      { en: 'Admission diagnosis alone misses interactions among his other active conditions.', ar: 'تشخيص الدخول وحده يفوت تفاعلات بين حالاته النشطة الأخرى.' },
      { en: 'Stopping everything risks withdrawal and uncontrolled disease without review.', ar: 'إيقاف كل شيء يخاطر بانسحاب ومرض غير مضبوط دون مراجعة.' },
    ],
  },
  'q-L18-026-04': {
    vignette: { en: 'Swollen ankles from one drug earn the patient another prescription.', ar: 'كاحلان متورمان من دواء يكسبان المريض وصفة أخرى.' },
    optionRationales: [
      { en: 'Several drugs together is polypharmacy, not specifically a prescribing cascade.', ar: 'أدوية عدة معاً تعدد أدوية، لا سلسلة وصف تحديداً.' },
      { en: 'Duplicate brands are a duplication error, different from a cascade.', ar: 'علامتان مكررتان خطأ تكرار، مختلف عن السلسلة.' },
      { en: 'Abrupt stopping describes withdrawal risk, not adding treatment for side effects.', ar: 'الإيقاف المفاجئ يصف خطر انسحاب، لا إضافة علاج لآثار جانبية.' },
      { en: 'Correct — a cascade treats one medicine side effect with yet another medicine.', ar: 'صحيح — السلسلة تعالج أثراً جانبياً لدواء بدواء آخر إضافي.' },
    ],
  },
  'q-L18-026-05': {
    vignette: { en: 'A clinic reviews blood pressure targets for four different patients.', ar: 'عيادة تراجع أهداف ضغط الدم لأربعة مرضى مختلفين.' },
    optionRationales: [
      { en: 'A fit middle-aged adult usually tolerates tighter targets without falling.', ar: 'بالغ لائق في منتصف العمر يتحمل عادة أهدافاً أضيق دون سقوط.' },
      { en: 'Correct — frailty with postural symptoms makes tight targets cause falls and fractures.', ar: 'صحيح — وهن مع أعراض وضعية يجعل أهدافاً ضيقة تسبب سقوطاً وكسوراً.' },
      { en: 'After minor stroke, controlled pressure protects against recurrence meaningfully.', ar: 'بعد سكتة بسيطة، ضغط مضبوط يحمي من التكرار بشكل مهم.' },
      { en: 'Diabetes raises cardiovascular risk, so control usually helps this patient.', ar: 'السكري يرفع خطر القلب والأوعية، لذا الضبط يساعد هذا المريض عادة.' },
    ],
  },
  'q-L18-026-06': {
    vignette: { en: 'A man with a short prognosis reviews his long medicine list.', ar: 'رجل ذو توقع قصير يراجع قائمة أدويته الطويلة.' },
    optionRationales: [
      { en: 'Correct — distant preventive benefit adds burden without near-term gain for him.', ar: 'صحيح — فائدة وقائية بعيدة تضيف عبئاً دون مكسب قريب له.' },
      { en: 'Pain relief serves comfort now, so deprescribing it would harm him.', ar: 'تسكين الألم يخدم الراحة الآن، فإيقافه سيضره.' },
      { en: 'Treating active infection still relieves symptoms and prevents deterioration.', ar: 'علاج عدوى نشطة ما زال يخفف أعراضاً ويمنع تدهوراً.' },
      { en: 'Insulin preventing thirst and dehydration remains symptom control worth keeping.', ar: 'إنسولين يمنع عطشاً وجفافاً يبقى ضبط أعراض يستحق الإبقاء.' },
    ],
  },
  'q-L18-026-07': {
    vignette: { en: 'A nurse assesses an older inpatient before planning discharge support.', ar: 'ممرضة تقيّم مريضاً مسناً مقيماً قبل تخطيط دعم الخروج.' },
    optionRationales: [
      { en: 'Temperature detects infection, not overall reserve or frailty level.', ar: 'الحرارة تكشف عدوى، لا احتياطياً كلياً أو مستوى وهن.' },
      { en: 'Height alone says nothing about function, cognition or support needs.', ar: 'الطول وحده لا يقول شيئاً عن وظيفة أو إدراك أو دعم.' },
      { en: 'Blood group matters for transfusion, never for judging frailty.', ar: 'فصيلة الدم تهم لنقل الدم، لا للحكم على الوهن أبداً.' },
      { en: 'Correct — function across mobility, cognition, continence, nutrition and support reveals frailty.', ar: 'صحيح — وظيفة عبر حركة وإدراك وتحكم وتغذية ودعم تكشف الوهن.' },
    ],
  },
  'q-L18-026-08': {
    vignette: { en: 'A frail woman spends her hospital days mostly in bed.', ar: 'امرأة وهنة تقضي أيام مستشفاها غالباً في السرير.' },
    optionRationales: [
      { en: 'Prolonged bed rest accelerates muscle loss and deconditioning despite fall fears.', ar: 'راحة سرير مطولة تسرع فقدان عضلات وتدهور لياقة رغم مخاوف سقوط.' },
      { en: 'Nightly sedation invites delirium, falls and daytime confusion in frailty.', ar: 'مهدئ ليلي يدعو هذياناً وسقوطاً وتشوشاً نهارياً في الوهن.' },
      { en: 'Routine catheters add infection and tether patients to bed unnecessarily.', ar: 'قساطر روتينية تضيف عدوى وتربط مرضى بالسرير دون داعٍ.' },
      { en: 'Correct — early mobilisation, fewer catheters and sedative review protect her function.', ar: 'صحيح — تحريك مبكر وقساطر أقل ومراجعة مهدئات تحمي وظيفتها.' },
    ],
  },
  'q-L18-026-09': {
    vignette: { en: 'A patient mentions a new herbal supplement bought last week.', ar: 'مريض يذكر مكملاً عشبياً جديداً اشتراه الأسبوع الماضي.' },
    optionRationales: [
      { en: 'Correct — herbals have real drug effects, so ask, document and report them.', ar: 'صحيح — الأعشاب لها آثار دوائية حقيقية، فاسأل ووثق وأبلغ عنها.' },
      { en: 'Natural products still interact with prescribed medicines and organs.', ar: 'منتجات طبيعية ما زالت تتفاعل مع أدوية موصوفة وأعضاء.' },
      { en: 'Stopping prescribed therapy trades known benefit for an unknown supplement.', ar: 'إيقاف علاج موصوف يقايض فائدة معروفة بمكمل مجهول.' },
      { en: 'Legal sale never guarantees safety beside kidney and heart disease.', ar: 'بيع قانوني لا يضمن سلامة بجانب مرض كلى وقلب أبداً.' },
    ],
  },
  'q-L18-026-10': {
    vignette: { en: 'A multimorbid older adult discusses what matters most to her.', ar: 'مسنة متعددة الأمراض تناقش ما يهمها أكثر.' },
    optionRationales: [
      { en: 'Every guideline target together may burden her more than help.', ar: 'كل هدف إرشادي معاً قد يثقلها أكثر مما يساعدها.' },
      { en: 'Medicine cost matters, but it should not define her whole plan.', ar: 'كلفة الدواء تهم، لكنها لا يجب أن تعرّف خطتها كاملة.' },
      { en: 'Fewer visits help convenience, yet they are not her central goal.', ar: 'زيارات أقل تساعد راحة، لكنها ليست هدفها المركزي.' },
      { en: 'Correct — independence and safe life at home should shape treatment choices.', ar: 'صحيح — استقلالية وحياة آمنة في البيت يجب تشكيل خيارات العلاج.' },
    ],
  },
  'q-L18-026-11': {
    vignette: { en: 'After a diuretic increase, a man feels dizzy standing up.', ar: 'بعد زيادة مدر بول، رجل يشعر بدوار عند الوقوف.' },
    optionRationales: [
      { en: 'More diuretic deepens volume loss and postural hypotension further.', ar: 'مدر أكثر يعمق فقدان حجم وهبوط ضغط وضعي أكثر.' },
      { en: 'Dizziness warns of falls, so ignoring it endangers him directly.', ar: 'الدوار يحذر من سقوط، فتجاهله يعرضه لخطر مباشر.' },
      { en: 'Restricting all fluids worsens dehydration driving his symptoms now.', ar: 'تقييد كل سوائل يفاقم جفافاً يقود أعراضه الآن.' },
      { en: 'Correct — check postural pressure and hydration, then report for dose review.', ar: 'صحيح — افحص ضغطاً وضعياً وترطيباً، ثم أبلغ لمراجعة جرعة.' },
    ],
  },
  'q-L18-026-12': {
    vignette: { en: 'A patient moves wards with medicines prescribed by three teams.', ar: 'مريض ينتقل بين أجنحة بأدوية وصفها ثلاثة فرق.' },
    optionRationales: [
      { en: 'Patients cannot be expected to spot professional interaction risks themselves.', ar: 'لا يُتوقع من مرضى رصد مخاطر تفاعل مهنية بأنفسهم.' },
      { en: 'Newest drugs may interact most; novelty gives no safety guarantee.', ar: 'أحدث أدوية قد تتفاعل أكثر؛ الجدة لا تعطي ضمان سلامة.' },
      { en: 'Yearly review misses changes made at every care transition.', ar: 'مراجعة سنوية تفوت تغييرات تحدث عند كل انتقال رعاية.' },
      { en: 'Correct — reconcile the full list at each transition with pharmacist review.', ar: 'صحيح — طابق القائمة كاملة عند كل انتقال بمراجعة صيدلي.' },
    ],
  },
  // quiz-NV-L18-027 — Preparing for Licensure Examinations
  'q-L18-027-01': {
    vignette: { en: 'A candidate finishes her adaptive exam surprisingly early today.', ar: 'مرشحة تنهي امتحانها التكيفي مبكراً بشكل مفاجئ اليوم.' },
    optionRationales: [
      { en: 'Early ending does not prove failure; strong candidates also finish early.', ar: 'انتهاء مبكر لا يثبت فشلاً؛ مرشحون أقوياء ينهون مبكراً أيضاً.' },
      { en: 'Correct — testing stops once ability is estimated confidently, pass or fail.', ar: 'صحيح — يتوقف اختبار بمجرد تقدير قدرة بثقة، نجاحاً أو فشلاً.' },
      { en: 'Pace is not the stopping rule in adaptive testing design.', ar: 'الإيقاع ليس قاعدة توقف في تصميم اختبار تكيفي.' },
      { en: 'A completed early exam was administered, not cancelled mid-way.', ar: 'امتحان مبكر مكتمل أُجري، لم يُلغَ في المنتصف.' },
    ],
  },
  'q-L18-027-02': {
    vignette: { en: 'A student plans eight weeks of licensure exam preparation.', ar: 'طالبة تخطط ثمانية أسابيع لتحضير امتحان ترخيص.' },
    optionRationales: [
      { en: 'Single passive reading fades quickly without retrieval practice afterwards.', ar: 'قراءة سلبية واحدة تبهت سريعاً دون ممارسة استرجاع بعدها.' },
      { en: 'All-night cramming trades reasoning ability for exhausted familiarity tomorrow.', ar: 'حشو طوال الليل يقايض قدرة استدلال بألفة مرهقة غداً.' },
      { en: 'Highlighting feels productive while testing nothing about actual recall.', ar: 'التظليل يبدو منتجاً بينما لا يختبر شيئاً عن استدعاء فعلي.' },
      { en: 'Correct — spaced active questions targeting weak domains build durable exam readiness.', ar: 'صحيح — أسئلة نشطة متباعدة تستهدف مجالات ضعيفة تبني جاهزية دائمة.' },
    ],
  },
  'q-L18-027-03': {
    vignette: { en: 'Practice scores look fine overall, yet pharmacology keeps lagging.', ar: 'درجات ممارسة تبدو جيدة إجمالاً، لكن علم أدوية يتأخر.' },
    optionRationales: [
      { en: 'Looking impressive helps nobody pass a domain-based licensure exam.', ar: 'مظهر مبهر لا يساعد أحداً على اجتياز امتحان ترخيص مجالي.' },
      { en: 'Tracking guides studying; it never replaces doing the studying.', ar: 'التتبع يوجه مذاكرة؛ ولا يستبدل فعل المذاكرة أبداً.' },
      { en: 'Question count is set by the exam, not your spreadsheet.', ar: 'عدد أسئلة يحدده الامتحان، لا جدولك.' },
      { en: 'Correct — averages hide a weak domain that alone could fail her.', ar: 'صحيح — متوسطات تخفي مجالاً ضعيفاً قد يفشلها وحده.' },
    ],
  },
  'q-L18-027-04': {
    vignette: { en: 'An exam item asks what the nurse should do first.', ar: 'سؤال امتحان يسأل ما يجب أن تفعله الممرضة أولاً.' },
    optionRationales: [
      { en: 'Comprehensive answers often delay the urgent safety action needed.', ar: 'إجابات شاملة تؤخر غالباً إجراء سلامة عاجلاً لازماً.' },
      { en: 'Saving money never outranks an immediate threat to patient safety.', ar: 'توفير مال لا يتفوق أبداً على تهديد فوري لسلامة مريض.' },
      { en: 'Waiting for orders wastes actions already inside nursing scope.', ar: 'انتظار أوامر يهدر إجراءات داخل نطاق تمريض أصلاً.' },
      { en: 'Correct — first actions tackle the nearest safety threat within nursing scope.', ar: 'صحيح — إجراءات أولى تعالج أقرب تهديد سلامة داخل نطاق تمريض.' },
    ],
  },
  'q-L18-027-05': {
    vignette: { en: 'Two students compare how they review practice test results.', ar: 'طالبتان تقارنان كيف تراجعان نتائج اختبارات ممارسة.' },
    optionRationales: [
      { en: 'Correct — revisiting errors and explaining aloud exposes real understanding gaps.', ar: 'صحيح — إعادة أخطاء وشرح بصوت عالٍ يكشفان فجوات فهم حقيقية.' },
      { en: 'Familiar topics comfort her while weak domains stay dangerously weak.', ar: 'مواضيع مألوفة تريحها بينما مجالات ضعيفة تبقى ضعيفة بخطر.' },
      { en: 'Avoiding practice tests leaves anxiety and weakness both unmeasured.', ar: 'تجنب اختبارات ممارسة يترك قلقاً وضعفاً دون قياس.' },
      { en: 'Unscheduled study drifts toward easy material and missed domains.', ar: 'مذاكرة بلا جدول تنجرف نحو مادة سهلة ومجالات فائتة.' },
    ],
  },
  'q-L18-027-06': {
    vignette: { en: 'A candidate reads the exam centre regulations before booking travel.', ar: 'مرشحة تقرأ لوائح مركز امتحان قبل حجز سفر.' },
    optionRationales: [
      { en: 'Correct — identity, permitted items and arrival rules prevent administrative failure.', ar: 'صحيح — هوية وأغراض مسموحة وقواعد وصول تمنع فشلاً إدارياً.' },
      { en: 'Regulations never disclose answers; that hope misunderstands their purpose.', ar: 'لوائح لا تكشف إجابات أبداً؛ ذلك الأمل يسيء فهم غرضها.' },
      { en: 'Other candidates identities are private and irrelevant to preparation.', ar: 'هويات مرشحين آخرين خاصة ولا علاقة لها بتحضير.' },
      { en: 'Extra time follows formal accommodation processes, not negotiation there.', ar: 'وقت إضافي يتبع عمليات تكييف رسمية، لا تفاوضاً هناك.' },
    ],
  },
  'q-L18-027-07': {
    vignette: { en: 'A graduate opens a disappointing first licensure result email.', ar: 'خريجة تفتح بريد نتيجة ترخيص أولى مخيبة.' },
    optionRationales: [
      { en: 'One failed attempt rarely ends a nursing career permanently.', ar: 'محاولة فاشلة واحدة نادراً ما تنهي مسيرة تمريض نهائياً.' },
      { en: 'Correct — domain feedback targets rebuilding, and retakes are usually available.', ar: 'صحيح — تغذية مجالية تستهدف إعادة بناء، وإعادات متاحة عادة.' },
      { en: 'Calling it unfair teaches nothing about which domains failed.', ar: 'وصفه بغير عادل لا يعلم شيئاً عن مجالات فشلت.' },
      { en: 'Without further study, the same weak domains fail again.', ar: 'دون مذاكرة إضافية، مجالات ضعيفة نفسها تفشل مجدداً.' },
    ],
  },
  'q-L18-027-08': {
    vignette: { en: 'A tutor explains modern clinical judgment exam items to students.', ar: 'معلمة تشرح أسئلة حكم سريري حديثة لطالبات.' },
    optionRationales: [
      { en: 'Memorised lists alone cannot answer unfolding clinical judgment items.', ar: 'قوائم محفوظة وحدها لا تجيب أسئلة حكم سريري متطورة.' },
      { en: 'Correct — items test cue recognition, hypotheses, prioritising and evaluating outcomes.', ar: 'صحيح — أسئلة تختبر تعرف إشارات وفرضيات وترتيب أولويات وتقييم نتائج.' },
      { en: 'Formats vary widely خارج simple two-option multiple choice questions.', ar: 'صيغ تتنوع واسعاً خارج أسئلة اختيار بسيطة بخيارين.' },
      { en: 'Length is a trap; reasoning, not word count, earns marks.', ar: 'الطول فخ؛ الاستدلال، لا عدد كلمات، يكسب درجات.' },
    ],
  },
  'q-L18-027-09': {
    vignette: { en: 'The evening before her exam, a candidate feels tempted to cram.', ar: 'مساء قبل امتحانها، مرشحة تشعر بإغراء الحشو.' },
    optionRationales: [
      { en: 'Correct — brief summary review plus adequate sleep protects reasoning tomorrow.', ar: 'صحيح — مراجعة ملخص قصيرة مع نوم كافٍ تحمي استدلال غداً.' },
      { en: 'New material until dawn costs more reasoning than it adds.', ar: 'مادة جديدة حتى فجر تكلف استدلالاً أكثر مما تضيف.' },
      { en: 'Energy drinks all night guarantee a fatigued, jittery candidate.', ar: 'مشروبات طاقة طوال ليل تضمن مرشحة مرهقة متوترة.' },
      { en: 'Avoiding all review wastes a calm chance to consolidate summaries.', ar: 'تجنب كل مراجعة يهدر فرصة هادئة لترسيخ ملخصات.' },
    ],
  },
  'q-L18-027-10': {
    vignette: { en: 'An option sounds clinically sensible yet crosses professional boundaries.', ar: 'خيار يبدو منطقياً سريرياً لكنه يعبر حدوداً مهنية.' },
    optionRationales: [
      { en: 'Assessment sits squarely inside everyday nursing scope of practice.', ar: 'التقييم يجلس تماماً داخل نطاق ممارسة تمريض يومية.' },
      { en: 'Correct — prescribing without authority is wrong however sensible it seems.', ar: 'صحيح — وصف دون صلاحية خطأ مهما بدا منطقياً.' },
      { en: 'Escalating concerns is expected nursing behaviour, never a scope error.', ar: 'تصعيد مخاوف سلوك تمريض متوقع، لا خطأ نطاق أبداً.' },
      { en: 'Documenting her own assessment is a core nursing responsibility.', ar: 'توثيق تقييمها مسؤولية تمريض أساسية.' },
    ],
  },
  'q-L18-027-11': {
    vignette: { en: 'A student finishes a practice set and opens the answer key.', ar: 'طالبة تنهي مجموعة ممارسة وتفتح مفتاح إجابات.' },
    optionRationales: [
      { en: 'Reading answers first removes retrieval practice that builds memory.', ar: 'قراءة إجابات أولاً تزيل ممارسة استرجاع تبني ذاكرة.' },
      { en: 'Correct — analyse each distractor and the cue she missed initially.', ar: 'صحيح — حلل كل مشتت والإشارة التي فاتتها أولاً.' },
      { en: 'Known questions flatter her while hiding untested weak areas.', ar: 'أسئلة معروفة تملقها بينما تخفي مجالات ضعيفة غير مختبرة.' },
      { en: 'Memorised keys collapse when wording changes on exam day.', ar: 'مفاتيح محفوظة تنهار حين تتغير صياغة يوم امتحان.' },
    ],
  },
  'q-L18-027-12': {
    vignette: { en: 'A capable candidate loses marks on questions she actually knew.', ar: 'مرشحة قادرة تخسر درجات في أسئلة عرفتها فعلاً.' },
    optionRationales: [
      { en: 'Knowledge helps; it does not cause avoidable mark losses.', ar: 'المعرفة تساعد؛ لا تسبب خسائر درجات يمكن تجنبها.' },
      { en: 'Correct — qualifier words like first or except change the answer completely.', ar: 'صحيح — كلمات مقيدة مثل أول أو باستثناء تغير إجابة كلياً.' },
      { en: 'Arriving early settles nerves and protects against travel delays.', ar: 'وصول مبكر يهدئ أعصاباً ويحمي من تأخير سفر.' },
      { en: 'Reading instructions prevents format errors, never causes them.', ar: 'قراءة تعليمات تمنع أخطاء صيغة، لا تسببها أبداً.' },
    ],
  },
  // quiz-NV-L18-028 — Comprehensive Exam Strategy and Question Technique
  'q-L18-028-01': {
    vignette: { en: 'A candidate meets a long exam stem with tempting options.', ar: 'مرشحة تقابل نص سؤال طويلاً بخيارات مغرية.' },
    optionRationales: [
      { en: 'Random guessing wastes knowledge she could apply by reading carefully.', ar: 'تخمين عشوائي يهدر معرفة تستطيع تطبيقها بقراءة حذرة.' },
      { en: 'Longest options are designed traps as often as correct answers.', ar: 'خيارات أطول فخاخ مصممة بقدر ما هي إجابات صحيحة.' },
      { en: 'Counting options tells her nothing about what is asked.', ar: 'عد خيارات لا يخبرها شيئاً عما يُسأل.' },
      { en: 'Correct — read the stem, identify the task and predict before options.', ar: 'صحيح — اقرأ النص وحدد المهمة وتوقع قبل الخيارات.' },
    ],
  },
  'q-L18-028-02': {
    vignette: { en: 'Four options compete, one clearly crossing safety boundaries today.', ar: 'أربعة خيارات تتنافس، واحد يعبر بوضوح حدود سلامة اليوم.' },
    optionRationales: [
      { en: 'Correct — unsafe or out-of-scope options are eliminated first, decisively.', ar: 'صحيح — خيارات غير آمنة أو خارج نطاق تُستبعد أولاً بحسم.' },
      { en: 'Assessment before action is usually sound, not an elimination candidate.', ar: 'تقييم قبل إجراء سليم عادة، لا مرشح استبعاد.' },
      { en: 'Specificity often signals a well-formed correct nursing action instead.', ar: 'تحديد يشير غالباً لإجراء تمريض صحيح مصاغ جيداً بدلاً.' },
      { en: 'Addressing a red flag is exactly what priority items reward.', ar: 'معالجة علامة خطر هي بالضبط ما تكافئه أسئلة أولوية.' },
    ],
  },
  'q-L18-028-03': {
    vignette: { en: 'A stem asks which finding is expected except one option.', ar: 'نص يسأل أي نتيجة متوقعة باستثناء خيار واحد.' },
    optionRationales: [
      { en: 'Correct — except inverts the task toward the option not belonging.', ar: 'صحيح — باستثناء تعكس مهمة نحو خيار لا ينتمي.' },
      { en: 'Importance ranking belongs to priority stems, not negative ones.', ar: 'ترتيب أهمية يخص نصوص أولوية، لا نصوصاً سلبية.' },
      { en: 'Safest action thinking misreads what except is asking her.', ar: 'تفكير إجراء أسلم يسيء قراءة ما تسأله باستثناء.' },
      { en: 'First-action logic ignores the inversion except creates deliberately.', ar: 'منطق إجراء أول يتجاهل انعكاساً تخلقه باستثناء عمداً.' },
    ],
  },
  'q-L18-028-04': {
    vignette: { en: 'Two call bells ring together on a busy surgical ward.', ar: 'جرسا نداء يرنان معاً في جناح جراحي مزدحم.' },
    optionRationales: [
      { en: 'Quick routine work must never outrank possible cardiac pain.', ar: 'عمل روتيني سريع لا يجب أن يتفوق على ألم قلبي محتمل.' },
      { en: 'Correct — new chest pain is a potential life threat assessed first.', ar: 'صحيح — ألم صدر جديد تهديد حياة محتمل يُقيّم أولاً.' },
      { en: 'Making both wait abandons the patient who may deteriorate.', ar: 'جعل الاثنين ينتظران يهجر مريضاً قد يتدهور.' },
      { en: 'Assistants cannot assess chest pain causes or urgency safely.', ar: 'مساعدون لا يستطيعون تقييم أسباب ألم صدر أو إلحاحه بأمان.' },
    ],
  },
  'q-L18-028-05': {
    vignette: { en: 'A priority item offers four differently ordered action sequences.', ar: 'سؤال أولوية يعرض أربعة تسلسلات إجراءات مرتبة بشكل مختلف.' },
    optionRationales: [
      { en: 'Teaching before assessing guesses at needs she has not identified.', ar: 'تعليم قبل تقييم يخمن احتياجات لم تحددها.' },
      { en: 'Intervening blindly, then teaching, skips assessment guiding safe action.', ar: 'تدخل أعمى ثم تعليم يتخطى تقييماً يوجه إجراء آمناً.' },
      { en: 'Correct — assess, intervene, evaluate the effect, then teach the patient.', ar: 'صحيح — قيّم وتدخل وقيّم أثراً ثم علّم مريضاً.' },
      { en: 'Evaluating before acting has nothing yet to evaluate meaningfully.', ar: 'تقييم قبل فعل لا يملك شيئاً بعد ليقيّمه بمعنى.' },
    ],
  },
  'q-L18-028-06': {
    vignette: { en: 'A long paper looms with far more items than comfort allows.', ar: 'ورقة طويلة تلوح بأسئلة أكثر بكثير مما تسمح راحة.' },
    optionRationales: [
      { en: 'Ten minutes each guarantees unanswered items at the end.', ar: 'عشر دقائق لكل سؤال تضمن أسئلة بلا إجابة في نهاية.' },
      { en: 'Answering only part of the paper surrenders achievable marks.', ar: 'إجابة جزء فقط من ورقة تستسلم لدرجات قابلة لتحقيق.' },
      { en: 'Correct — budget roughly a minute each and flag long items.', ar: 'صحيح — خصص دقيقة تقريباً لكل سؤال وعلّم أسئلة طويلة.' },
      { en: 'Calculation items carry marks like any other exam item.', ar: 'أسئلة حساب تحمل درجات كأي سؤال امتحان آخر.' },
    ],
  },
  'q-L18-028-07': {
    vignette: { en: 'Reviewing answers, a candidate doubts several earlier choices made.', ar: 'عند مراجعة إجابات، مرشحة تشك في خيارات سابقة عدة.' },
    optionRationales: [
      { en: 'Anxiety alone usually swaps right answers for wrong ones.', ar: 'قلق وحده يبدل عادة إجابات صحيحة بأخرى خاطئة.' },
      { en: 'Neighbours choices carry no evidence about her own question.', ar: 'خيارات جيران لا تحمل دليلاً عن سؤالها نفسه.' },
      { en: 'Spare time is no reason to disturb reasoned answers.', ar: 'وقت فائض ليس سبباً لإزعاج إجابات مدروسة.' },
      { en: 'Correct — change only for a specific misread word or missed finding.', ar: 'صحيح — غيّر فقط لكلمة مقروءة خطأ محددة أو نتيجة فائتة.' },
    ],
  },
  'q-L18-028-08': {
    vignette: { en: 'An alternative-format item demands several selections from her today.', ar: 'سؤال صيغة بديلة يتطلب اختيارات عدة منها اليوم.' },
    optionRationales: [
      { en: 'One selection ignores an instruction that defines the task.', ar: 'اختيار واحد يتجاهل تعليمة تعرّف المهمة.' },
      { en: 'Selecting everything plausible dilutes correct choices with wrong ones.', ar: 'اختيار كل معقول يخفف خيارات صحيحة بأخرى خاطئة.' },
      { en: 'Correct — reread the instruction and select exactly the required number.', ar: 'صحيح — أعد قراءة تعليمة واختر العدد المطلوب بالضبط.' },
      { en: 'Skipping forfeits marks her knowledge could have earned easily.', ar: 'تخطي يتنازل عن درجات كانت معرفتها تكسبها بسهولة.' },
    ],
  },
  'q-L18-028-09': {
    vignette: { en: 'An unstable patient anchors a priority question about first actions.', ar: 'مريض غير مستقر يرسو سؤال أولوية عن إجراءات أولى.' },
    optionRationales: [
      { en: 'Correct — documentation never precedes assessing an unstable patient directly.', ar: 'صحيح — توثيق لا يسبق تقييم مريض غير مستقر مباشرة أبداً.' },
      { en: 'Calling help while assessing is sound parallel safety behaviour.', ar: 'طلب مساعدة أثناء تقييم سلوك سلامة متوازٍ سليم.' },
      { en: 'Airway checks lead assessment whenever breathing may be threatened.', ar: 'فحوص مجرى هواء تقود تقييماً كلما هُدد تنفس.' },
      { en: 'Escalating abnormal observations is expected, not a wrong option.', ar: 'تصعيد ملاحظات غير طبيعية متوقع، لا خيار خاطئ.' },
    ],
  },
  'q-L18-028-10': {
    vignette: { en: 'One option promises something happens always without exception ever.', ar: 'خيار يعد أن شيئاً يحدث دائماً دون استثناء أبداً.' },
    optionRationales: [
      { en: 'Absolutes rarely survive real clinical exceptions and patient variation.', ar: 'مطلقات نادراً ما تنجو استثناءات سريرية حقيقية وتنوع مرضى.' },
      { en: 'Correct — always and never usually mark distractors ignoring clinical context.', ar: 'صحيح — دائماً وأبداً تعلمان عادة مشتتات تتجاهل سياقاً سريرياً.' },
      { en: 'Calculation items show numbers, not absolute wording clues.', ar: 'أسئلة حساب تظهر أرقاماً، لا أدلة صياغة مطلقة.' },
      { en: 'Teaching items are identified by content, not absolute words.', ar: 'أسئلة تعليم تُعرف بمحتوى، لا كلمات مطلقة.' },
    ],
  },
  'q-L18-028-11': {
    vignette: { en: 'A rough block of items shakes a candidate midway through.', ar: 'مجموعة أسئلة صعبة تهز مرشحة في منتصف الطريق.' },
    optionRationales: [
      { en: 'Correct — reset attention; later items score independently of earlier losses.', ar: 'صحيح — أعد ضبط انتباه؛ أسئلة لاحقة تُدرج مستقلاً عن خسائر سابقة.' },
      { en: 'Assuming failure turns one bad block into many more.', ar: 'افتراض فشل يحول مجموعة سيئة واحدة إلى كثير غيرها.' },
      { en: 'Leaving guarantees failure that continuing might still avoid.', ar: 'مغادرة تضمن فشلاً قد تتجنبه مواصلة.' },
      { en: 'Rushing multiplies misreading errors on items she knows well.', ar: 'إسراع يضاعف أخطاء قراءة في أسئلة تعرفها جيداً.' },
    ],
  },
  'q-L18-028-12': {
    vignette: { en: 'A tutor separates exam technique from clinical knowledge itself.', ar: 'معلمة تفصل تقنية امتحان عن معرفة سريرية نفسها.' },
    optionRationales: [
      { en: 'Technique without knowledge has nothing accurate to organise.', ar: 'تقنية دون معرفة لا تملك شيئاً دقيقاً لتنظمه.' },
      { en: 'Correct — knowledge must be applied through reading, elimination and prioritisation.', ar: 'صحيح — معرفة يجب تطبيقها عبر قراءة واستبعاد وترتيب أولويات.' },
      { en: 'Guessing well cannot substitute for competence patients require.', ar: 'تخمين جيد لا يستبدل كفاءة يتطلبها مرضى.' },
      { en: 'Memorisation alone fails when items demand applied judgment.', ar: 'حفظ وحده يفشل حين تتطلب أسئلة حكماً تطبيقياً.' },
    ],
  },
  // quiz-NV-L18-029 — OSCE Station Types and Marking Schemes
  'q-L18-029-01': {
    vignette: { en: 'An examiner watches a candidate work through a station silently.', ar: 'ممتحنة تراقب مرشحة تعمل عبر محطة بصمت.' },
    optionRationales: [
      { en: 'Unshown knowledge earns nothing on an observable-behaviour marking scheme.', ar: 'معرفة غير مظهرة لا تكسب شيئاً في مخطط سلوك قابل للملاحظة.' },
      { en: 'Correct — marks follow what she visibly demonstrates and says aloud.', ar: 'صحيح — درجات تتبع ما تظهره بوضوح وتقوله بصوت عالٍ.' },
      { en: 'Long answers waste station time without adding scored behaviours.', ar: 'إجابات طويلة تهدر وقت محطة دون إضافة سلوكيات مدرجة.' },
      { en: 'Confidence without safe demonstrated steps scores very little.', ar: 'ثقة دون خطوات آمنة مظهرة تدرج قليلاً جداً.' },
    ],
  },
  'q-L18-029-02': {
    vignette: { en: 'A station brief asks her to share difficult news sensitively.', ar: 'موجز محطة يطلب مشاركة خبر صعب بحساسية.' },
    optionRationales: [
      { en: 'Procedure stations mark technique, not news-breaking conversation skills.', ar: 'محطات إجراءات تدرج تقنية، لا مهارات محادثة كسر خبر.' },
      { en: 'Correct — communication stations assess structure, empathy and checking understanding.', ar: 'صحيح — محطات تواصل تقيّم بنية وتعاطفاً وفحص فهم.' },
      { en: 'Documentation stations mark records, not live difficult conversations.', ar: 'محطات توثيق تدرج سجلات، لا محادثات صعبة حية.' },
      { en: 'Prioritisation stations rank patients, not break bad news.', ar: 'محطات أولوية ترتب مرضى، لا تكسر خبراً سيئاً.' },
    ],
  },
  'q-L18-029-03': {
    vignette: { en: 'Flawless technique follows skipped hand hygiene and consent steps.', ar: 'تقنية بلا عيب تتبع خطوات نظافة يد وموافقة متخطاة.' },
    optionRationales: [
      { en: 'Technique alone cannot erase weighted safety and consent criteria.', ar: 'تقنية وحدها لا تمحو معايير سلامة وموافقة موزونة.' },
      { en: 'Correct — safety and professional behaviour criteria lose significant marks here.', ar: 'صحيح — معايير سلامة وسلوك مهني تخسر درجات مهمة هنا.' },
      { en: 'Examiners mark these omissions explicitly on the scheme provided.', ar: 'ممتحنون يدرجون هذه إغفالات صراحة في مخطط مقدم.' },
      { en: 'Speed never earns extra marks for skipping consent.', ar: 'سرعة لا تكسب درجات إضافية لتخطي موافقة أبداً.' },
    ],
  },
  'q-L18-029-04': {
    vignette: { en: 'A candidate enters a station and sees unfamiliar equipment laid out.', ar: 'مرشحة تدخل محطة وترى معدات غير مألوفة معروضة.' },
    optionRationales: [
      { en: 'Starting blindly risks performing entirely the wrong task.', ar: 'بدء أعمى يخاطر بأداء مهمة خاطئة كلياً.' },
      { en: 'Notes before understanding the task record nothing useful yet.', ar: 'ملاحظات قبل فهم مهمة لا تسجل شيئاً مفيداً بعد.' },
      { en: 'Examiners cannot supply answers inside an assessed station.', ar: 'ممتحنون لا يستطيعون تقديم إجابات داخل محطة مقيّمة.' },
      { en: 'Correct — instructions confirm task, timing and equipment before she begins.', ar: 'صحيح — تعليمات تؤكد مهمة وتوقيتاً ومعدات قبل أن تبدأ.' },
    ],
  },
  'q-L18-029-05': {
    vignette: { en: 'Beyond checklists, examiners form an overall impression each station.', ar: 'بعد قوائم فحص، ممتحنون يكونون انطباعاً كلياً كل محطة.' },
    optionRationales: [
      { en: 'Correct — organisation, empathy and safety awareness form global ratings.', ar: 'صحيح — تنظيم وتعاطف ووعي سلامة يشكلون تقييمات كلية.' },
      { en: 'Handwriting speed is not a professional behaviour being rated.', ar: 'سرعة خط يد ليست سلوكاً مهنياً يُقيّم.' },
      { en: 'Accent must never influence a fair professional rating.', ar: 'لكنة لا يجب أن تؤثر في تقييم مهني عادل أبداً.' },
      { en: 'Height has no bearing on clinical station performance.', ar: 'طول لا علاقة له بأداء محطة سريرية.' },
    ],
  },
  'q-L18-029-06': {
    vignette: { en: 'A candidate quietly checks expiry dates during a procedure station.', ar: 'مرشحة تفحص بهدوء تواريخ انتهاء أثناء محطة إجراء.' },
    optionRationales: [
      { en: 'Narration purpose is visibility, not merely filling awkward silence.', ar: 'غرض سرد رؤية، لا مجرد ملء صمت محرج.' },
      { en: 'Talking through steps does not shorten the station itself.', ar: 'كلام عبر خطوات لا يقصر محطة نفسها.' },
      { en: 'Correct — naming steps lets the examiner credit otherwise missed actions.', ar: 'صحيح — تسمية خطوات تتيح لممتحنة احتساب أفعال فائتة لولا ذلك.' },
      { en: 'Spoken narration never replaces the written clinical record.', ar: 'سرد منطوق لا يستبدل سجلاً سريرياً مكتوباً أبداً.' },
    ],
  },
  'q-L18-029-07': {
    vignette: { en: 'Four simulated patients wait in a prioritisation station today.', ar: 'أربعة مرضى محاكاة ينتظرون في محطة أولوية اليوم.' },
    optionRationales: [
      { en: 'Arrival order ignores who may deteriorate fastest clinically.', ar: 'ترتيب وصول يتجاهل من قد يتدهور أسرع سريرياً.' },
      { en: 'Choosing is the assessed skill; examiners will not choose.', ar: 'اختيار مهارة مقيّمة؛ ممتحنون لن يختاروا.' },
      { en: 'Age alone never outranks an immediate life threat.', ar: 'عمر وحده لا يتفوق على تهديد حياة فوري أبداً.' },
      { en: 'Correct — the most immediate life threat is seen first always.', ar: 'صحيح — تهديد حياة أفوري يُرى أولاً دائماً.' },
    ],
  },
  'q-L18-029-08': {
    vignette: { en: 'Mid-station, she realises allergy checking was missed entirely earlier.', ar: 'منتصف محطة، تدرك فحص حساسية فات كلياً سابقاً.' },
    optionRationales: [
      { en: 'Silence leaves an unsafe omission uncorrected and unscored positively.', ar: 'صمت يترك إغفالاً غير آمن دون تصحيح ودون درجة إيجابية.' },
      { en: 'Restarting wastes time and repeats steps already credited.', ar: 'إعادة بدء تهدر وقتاً وتكرر خطوات محسوبة أصلاً.' },
      { en: 'Correct — naming and completing the missed step shows safety awareness.', ar: 'صحيح — تسمية وإكمال خطوة فائتة يظهران وعي سلامة.' },
      { en: 'Blaming equipment avoids responsibility examiners are assessing directly.', ar: 'لوم معدات يتجنب مسؤولية يقيّمها ممتحنون مباشرة.' },
    ],
  },
  'q-L18-029-09': {
    vignette: { en: 'A history station nears its final minute with findings gathered.', ar: 'محطة تاريخ تقترب دقيقتها الأخيرة بنتائج مجموعة.' },
    optionRationales: [
      { en: 'Correct — summarise findings, thank her and invite remaining questions.', ar: 'صحيح — لخص نتائج واشكرها وادعُ أسئلة متبقية.' },
      { en: 'Walking away abandons organisation and courtesy marks available.', ar: 'مشي بعيداً يهجر درجات تنظيم ولطف متاحة.' },
      { en: 'Examiners cannot reveal results inside the station itself.', ar: 'ممتحنون لا يستطيعون كشف نتائج داخل محطة نفسها.' },
      { en: 'Repeating everything wastes closing time and confuses summary.', ar: 'تكرار كل شيء يهدر وقت إغلاق ويشوش ملخصاً.' },
    ],
  },
  'q-L18-029-10': {
    vignette: { en: 'A student asks how to prepare for performance-based stations.', ar: 'طالبة تسأل كيف تستعد لمحطات قائمة على أداء.' },
    optionRationales: [
      { en: 'Reading builds knowledge but not timed demonstrated behaviour.', ar: 'قراءة تبني معرفة لا سلوكاً مظهراً موقوتاً.' },
      { en: 'Watching passively never rehearses her own hands or words.', ar: 'مشاهدة سلبية لا تتدرب يديها أو كلماتها أبداً.' },
      { en: 'Correct — repeated timed practice with checklist and feedback builds performance.', ar: 'صحيح — ممارسة موقوتة متكررة بقائمة وتغذية راجعة تبني أداء.' },
      { en: 'One memorised script collapses when simulated patients improvise.', ar: 'نص محفوظ واحد ينهار حين يرتجل مرضى محاكاة.' },
    ],
  },
  'q-L18-029-11': {
    vignette: { en: 'A simulated patient begins crying during the station unexpectedly.', ar: 'مريضة محاكاة تبدأ بكاء أثناء محطة بشكل غير متوقع.' },
    optionRationales: [
      { en: 'Checklist rigidity ignores distress that empathy criteria score.', ar: 'جمود قائمة يتجاهل ضيقاً تدرجه معايير تعاطف.' },
      { en: 'Ordering calm dismisses feelings and escalates her distress.', ar: 'أمر هدوء يرفض مشاعر ويصعد ضيقها.' },
      { en: 'Leaving abandons patient and station marks together completely.', ar: 'مغادرة تهجر مريضة ودرجات محطة معاً كلياً.' },
      { en: 'Correct — pause, acknowledge distress, offer support, then continue appropriately.', ar: 'صحيح — توقف واعترف بضيق واعرض دعماً ثم واصل مناسباً.' },
    ],
  },
  'q-L18-029-12': {
    vignette: { en: 'Candidates rush toward technique the moment stations begin today.', ar: 'مرشحون يندفعون نحو تقنية لحظة بدء محطات اليوم.' },
    optionRationales: [
      { en: 'Final steps are remembered because technique focus dominates.', ar: 'خطوات أخيرة تُذكر لأن تركيز تقنية يهيمن.' },
      { en: 'Standing up is automatic and never a marked omission.', ar: 'وقوف تلقائي وليس إغفالاً مدرجاً أبداً.' },
      { en: 'Using both hands happens naturally during most procedures.', ar: 'استخدام يدين يحدث طبيعياً أثناء معظم إجراءات.' },
      { en: 'Correct — introduction, consent and hand hygiene are most often omitted.', ar: 'صحيح — مقدمة وموافقة ونظافة يد تُغفل غالباً أكثر.' },
    ],
  },
  // quiz-NV-L18-030 — OSCE Communication Stations
  'q-L18-030-01': {
    vignette: { en: 'A communication station opens with a worried simulated patient waiting.', ar: 'محطة تواصل تفتح بمريضة محاكاة قلقة تنتظر.' },
    optionRationales: [
      { en: 'Correct — introduce herself, confirm identity and ask existing understanding first.', ar: 'صحيح — عرّف بنفسها وأكد هوية واسأل فهماً موجوداً أولاً.' },
      { en: 'Dumping information first ignores what she already knows.', ar: 'إلقاء معلومات أولاً يتجاهل ما تعرفه أصلاً.' },
      { en: 'Full history-taking derails a focused communication task entirely.', ar: 'أخذ تاريخ كامل يخرج مهمة تواصل مركزة كلياً.' },
      { en: 'Task details come from instructions, not examiner prompting.', ar: 'تفاصيل مهمة تأتي من تعليمات، لا تلقين ممتحنة.' },
    ],
  },
  'q-L18-030-02': {
    vignette: { en: 'A patient trembles while awaiting results in the station.', ar: 'مريضة ترتجف بينما تنتظر نتائج في محطة.' },
    optionRationales: [
      { en: 'False reassurance promises outcomes nobody can guarantee her.', ar: 'طمأنينة كاذبة تعد بنتائج لا يستطيع أحد ضمانها.' },
      { en: 'Repeating explanation addresses information, not her visible fear.', ar: 'تكرار شرح يعالج معلومات، لا خوفها الظاهر.' },
      { en: 'Invalidating feelings shuts down disclosure examiners want encouraged.', ar: 'إبطال مشاعر يغلق إفصاحاً يريد ممتحنون تشجيعه.' },
      { en: 'Correct — naming fear and inviting her biggest worry demonstrates empathy.', ar: 'صحيح — تسمية خوف ودعوة أكبر قلقها يظهران تعاطفاً.' },
    ],
  },
  'q-L18-030-03': {
    vignette: { en: 'Discharge instructions have just been explained to a patient.', ar: 'تعليمات خروج شُرحت تواً لمريضة.' },
    optionRationales: [
      { en: 'Polite yes answers hide misunderstanding teach-back is designed to catch.', ar: 'إجابات نعم مهذبة تخفي سوء فهم صُمم تعليم راجع ليلتقطه.' },
      { en: 'Volume never fixes comprehension; wording and checking do.', ar: 'علو صوت لا يصلح فهماً أبداً؛ صياغة وفحص يفعلان.' },
      { en: 'Correct — she explains in her own words what she will do.', ar: 'صحيح — تشرح بكلماتها ما ستفعله.' },
      { en: 'Leaflets support discussion but cannot confirm her understanding.', ar: 'منشورات تدعم نقاشاً لكنها لا تؤكد فهمها.' },
    ],
  },
  'q-L18-030-04': {
    vignette: { en: 'A consent station presents a procedure with meaningful risks attached.', ar: 'محطة موافقة تعرض إجراء بمخاطر مهمة مرتبطة.' },
    optionRationales: [
      { en: 'Benefits alone make consent uninformed and therefore invalid.', ar: 'فوائد وحدها تجعل موافقة غير مستنيرة وبالتالي باطلة.' },
      { en: 'Risks alone hide why anyone would choose it.', ar: 'مخاطر وحدها تخفي لماذا يختاره أحد.' },
      { en: 'Correct — purpose, benefits, risks, alternatives and declining consequences all belong.', ar: 'صحيح — غرض وفوائد ومخاطر وبدائل وعواقب رفض كلها تنتمي.' },
      { en: 'Hospital policy cannot substitute for her individual informed choice.', ar: 'سياسة مستشفى لا تستبدل اختيارها المستنير الفردي.' },
    ],
  },
  'q-L18-030-05': {
    vignette: { en: 'An angry patient confronts her about hours spent waiting.', ar: 'مريض غاضب يواجهها بشأن ساعات قضاها منتظراً.' },
    optionRationales: [
      { en: 'Explaining staffing first sounds defensive and fuels anger.', ar: 'شرح توظيف أولاً يبدو دفاعياً ويغذي غضباً.' },
      { en: 'Correct — acknowledge frustration and ask what proved hardest first.', ar: 'صحيح — اعترف بإحباط واسأل ما كان أصعب أولاً.' },
      { en: 'Ordering calm invalidates him and escalates the confrontation.', ar: 'أمر هدوء يبطله ويصعد مواجهة.' },
      { en: 'Forms before listening feel like dismissal, not help.', ar: 'نماذج قبل إصغاء تبدو رفضاً، لا مساعدة.' },
    ],
  },
  'q-L18-030-06': {
    vignette: { en: 'Bad news must be shared inside a timed communication station.', ar: 'خبر سيئ يجب مشاركته داخل محطة تواصل موقوتة.' },
    optionRationales: [
      { en: 'Information flooding overwhelms absorption and invites missed meaning.', ar: 'فيض معلومات يغمر استيعاباً ويدعو معنى فائتاً.' },
      { en: 'Positive-only framing misleads her about seriousness involved here.', ar: 'تأطير إيجابي فقط يضللها عن خطورة معنية هنا.' },
      { en: 'Correct — warning shot, paced information, then silence and support follow.', ar: 'صحيح — طلقة تحذير ومعلومات بإيقاع ثم صمت ودعم يتبعان.' },
      { en: 'Delegating to family abandons professional responsibility for disclosure.', ar: 'تفويض لعائلة يهجر مسؤولية مهنية عن إفصاح.' },
    ],
  },
  'q-L18-030-07': {
    vignette: { en: 'A candidate hands over a leaflet instead of discussing treatment.', ar: 'مرشحة تسلم منشوراً بدلاً من مناقشة علاج.' },
    optionRationales: [
      { en: 'Leaflets are allowed supports; replacing dialogue is the problem.', ar: 'منشورات دعائم مسموحة؛ استبدال حوار هو مشكلة.' },
      { en: 'Handing paper is quick, yet quickness earns no marks.', ar: 'تسليم ورق سريع، لكن سرعة لا تكسب درجات.' },
      { en: 'Correct — one-way handouts replace discussion and comprehension checking entirely.', ar: 'صحيح — منشورات أحادية تستبدل نقاشاً وفحص فهم كلياً.' },
      { en: 'Documentation matters elsewhere; dialogue absence loses these marks.', ar: 'توثيق يهم في مكان آخر؛ غياب حوار يخسر هذه درجات.' },
    ],
  },
  'q-L18-030-08': {
    vignette: { en: 'A colleague repeatedly arrives late for shared medication rounds.', ar: 'زميلة تصل متأخرة مراراً لجولات أدوية مشتركة.' },
    optionRationales: [
      { en: 'Character labels trigger defence before facts are heard.', ar: 'أوصاف شخصية تثير دفاعاً قبل سماع حقائق.' },
      { en: 'Immediate reporting skips direct conversation expected first here.', ar: 'إبلاغ فوري يتخطى محادثة مباشرة متوقعة أولاً هنا.' },
      { en: 'Correct — describe behaviour, its effect, and invite her view.', ar: 'صحيح — صف سلوكاً وأثره وادعُ وجهة نظرها.' },
      { en: 'Ignoring lateness leaves rounds and patients repeatedly affected.', ar: 'تجاهل تأخر يترك جولات ومرضى متأثرين مراراً.' },
    ],
  },
  'q-L18-030-09': {
    vignette: { en: 'She must tell a patient about her own medication error.', ar: 'يجب أن تخبر مريضة عن خطأ دوائي ارتكبته.' },
    optionRationales: [
      { en: 'Minimising error breaches honesty patients are owed after harm.', ar: 'تقليل خطأ يخرق صدقاً يستحقه مرضى بعد ضرر.' },
      { en: 'Blaming pharmacy evades accountability examiners explicitly assess here.', ar: 'لوم صيدلية يتهرب من مساءلة يقيّمها ممتحنون صراحة هنا.' },
      { en: 'Correct — honest disclosure, apology and clear next-step plan are expected.', ar: 'صحيح — إفصاح صادق واعتذار وخطة خطوة تالية واضحة متوقعة.' },
      { en: 'Silence until asked hides harm and destroys trust.', ar: 'صمت حتى تُسأل يخفي ضرراً ويدمر ثقة.' },
    ],
  },
  'q-L18-030-10': {
    vignette: { en: 'A patient describes fears while the candidate studies notes.', ar: 'مريضة تصف مخاوف بينما تدرس مرشحة ملاحظات.' },
    optionRationales: [
      { en: 'Asking priorities centres her agenda in the conversation.', ar: 'سؤال أولويات يركز أجندتها في محادثة.' },
      { en: 'Checking understanding respects her as partner in care.', ar: 'فحص فهم يحترمها شريكة في رعاية.' },
      { en: 'Pausing gives her space to absorb and respond.', ar: 'توقف يعطيها مساحة لاستيعاب ورد.' },
      { en: 'Correct — reading notes while ignoring concern breaks patient-centred communication.', ar: 'صحيح — قراءة ملاحظات مع تجاهل قلق تكسر تواصلاً متمحوراً حول مريضة.' },
    ],
  },
  'q-L18-030-11': {
    vignette: { en: 'A patient declines hearing details about proposed treatment today.', ar: 'مريضة ترفض سماع تفاصيل عن علاج مقترح اليوم.' },
    optionRationales: [
      { en: 'Correct — respect refusal, explore preferences gently and document them.', ar: 'صحيح — احترم رفضاً واستكشف تفضيلات بلطف ووثقها.' },
      { en: 'Forcing explanation overrides autonomy she just clearly expressed.', ar: 'فرض شرح يتجاوز استقلالية عبرت عنها بوضوح تواً.' },
      { en: 'Cancelling all care punishes a narrow information preference.', ar: 'إلغاء كل رعاية يعاقب تفضيل معلومات ضيقاً.' },
      { en: 'Family cannot decide information preferences for competent adults.', ar: 'عائلة لا تستطيع تقرير تفضيلات معلومات لبالغين أكفاء.' },
    ],
  },
  'q-L18-030-12': {
    vignette: { en: 'A communication station reaches its final moments after discussion.', ar: 'محطة تواصل تصل لحظاتها الأخيرة بعد نقاش.' },
    optionRationales: [
      { en: 'Correct — summarise, agree plan, invite questions and explain help routes.', ar: 'صحيح — لخص واتفق على خطة وادعُ أسئلة واشرح طرق مساعدة.' },
      { en: 'Abrupt leaving wastes structured-close and safety-net marks.', ar: 'مغادرة مفاجئة تهدر درجات إغلاق منظم وشبكة أمان.' },
      { en: 'Feedback belongs after assessment, not inside station time.', ar: 'تغذية راجعة تنتمي بعد تقييم، لا داخل وقت محطة.' },
      { en: 'Repeating everything confuses rather than confirms agreed plan.', ar: 'تكرار كل شيء يشوش بدلاً من تأكيد خطة متفق عليها.' },
    ],
  },
  // quiz-NV-L18-031 — OSCE Skills Stations
  'q-L18-031-01': {
    vignette: { en: 'A skills station begins and hands move straight toward equipment.', ar: 'محطة مهارات تبدأ وأيدٍ تتحرك مباشرة نحو معدات.' },
    optionRationales: [
      { en: 'Correct — introduction, consent and hand hygiene are skipped most often.', ar: 'صحيح — مقدمة وموافقة ونظافة يد تُتخطى غالباً أكثر.' },
      { en: 'Equipment gathering is visible and usually remembered under pressure.', ar: 'جمع معدات ظاهر ويُذكر عادة تحت ضغط.' },
      { en: 'Positioning follows naturally once procedure steps begin unfolding.', ar: 'وضع يتبع طبيعياً بمجرد بدء خطوات إجراء بالتكشف.' },
      { en: 'Documentation comes last, so omission pattern differs here.', ar: 'توثيق يأتي أخيراً، لذا نمط إغفال يختلف هنا.' },
    ],
  },
  'q-L18-031-02': {
    vignette: { en: 'Her sterile glove brushes the bed during an aseptic procedure.', ar: 'قفازها المعقم يلامس سريراً أثناء إجراء معقم.' },
    optionRationales: [
      { en: 'Continuing carries contamination straight into a sterile field.', ar: 'مواصلة تحمل تلوثاً مباشرة إلى مجال معقم.' },
      { en: 'Correct — declare contamination and change gloves or restart field.', ar: 'صحيح — أعلن تلوثاً وغيّر قفازات أو أعد مجالاً.' },
      { en: 'Wiping on gown spreads contamination rather than removing it.', ar: 'مسح على رداء ينشر تلوثاً بدلاً من إزالته.' },
      { en: 'Hiding a break is unsafe and examiners watch closely.', ar: 'إخفاء كسر غير آمن وممتحنون يراقبون عن قرب.' },
    ],
  },
  'q-L18-031-03': {
    vignette: { en: 'A respiratory examination station checklist waits on the examiner desk.', ar: 'قائمة فحص محطة فحص تنفس تنتظر على مكتب ممتحنة.' },
    optionRationales: [
      { en: 'Auscultation alone misses effort, expansion and saturation findings.', ar: 'تسمع وحده يفوت نتائج جهد وتوسع وتشبع.' },
      { en: 'History supports examination but cannot replace performing it.', ar: 'تاريخ يدعم فحصاً لكنه لا يستبدل أداءه.' },
      { en: 'Percussion alone gives only one slice of assessment.', ar: 'قرع وحده يعطي شريحة واحدة من تقييم.' },
      { en: 'Correct — rate, effort, expansion, percussion, sounds and saturation are marked.', ar: 'صحيح — معدل وجهد وتوسع وقرع وأصوات وتشبع تُدرج.' },
    ],
  },
  'q-L18-031-04': {
    vignette: { en: 'An injection station ends with a used needle in hand.', ar: 'محطة حقن تنتهي بإبرة مستعملة في يد.' },
    optionRationales: [
      { en: 'Correct — check rights, clean port, dispose sharp immediately without recapping.', ar: 'صحيح — افحص حقوقاً ونظف منفذاً وتخلص من حاد فوراً دون إعادة غطاء.' },
      { en: 'Recapping causes needlestick injuries and fails safety criteria.', ar: 'إعادة غطاء تسبب إصابات وخز وتفشل معايير سلامة.' },
      { en: 'Hand-passing sharps endangers colleagues and breaches safe practice.', ar: 'تمرير حادات باليد يعرض زملاء ويخرق ممارسة آمنة.' },
      { en: 'Loose needles on trolleys injure whoever reaches next.', ar: 'إبر سائبة على عربات تجرح من يمد يده تالياً.' },
    ],
  },
  'q-L18-031-05': {
    vignette: { en: 'A catheterisation station trolley holds lubricant and sterile gloves.', ar: 'عربة محطة قسطرة تحمل مزلقاً وقفازات معقمة.' },
    optionRationales: [
      { en: 'Correct — aseptic field, single-use lubricant and untouched catheter tip protect her.', ar: 'صحيح — مجال معقم ومزلق أحادي وطرف قسطرة غير ملموس يحميها.' },
      { en: 'Reusable lubricant carries organisms between patients into bladders.', ar: 'مزلق قابل لإعادة يحمل كائنات بين مرضى إلى مثانات.' },
      { en: 'Touching the tip contaminates what enters sterile space.', ar: 'لمس طرف يلوث ما يدخل مساحة معقمة.' },
      { en: 'Tap water is neither sterile nor suitable lubricant.', ar: 'ماء صنبور ليس معقماً ولا مزلقاً مناسباً.' },
    ],
  },
  'q-L18-031-06': {
    vignette: { en: 'The technical steps finish with time still remaining available.', ar: 'خطوات تقنية تنتهي مع بقاء وقت متاح.' },
    optionRationales: [
      { en: 'Stopping early abandons closing marks examiners explicitly award.', ar: 'توقف مبكر يهجر درجات إغلاق يمنحها ممتحنون صراحة.' },
      { en: 'Correct — comfort her, dispose waste, remove gloves, clean hands, document.', ar: 'صحيح — أرحها وتخلص من نفايات وانزع قفازات ونظف يديك ووثق.' },
      { en: 'Next station requests show disorganisation, not professional closure.', ar: 'طلبات محطة تالية تظهر فوضى، لا إغلاقاً مهنياً.' },
      { en: 'Leftover equipment burdens others and breaches infection control.', ar: 'معدات متبقية تثقل آخرين وتخرق مكافحة عدوى.' },
    ],
  },
  'q-L18-031-07': {
    vignette: { en: 'She notices reduced expansion while examining a simulated chest.', ar: 'تلاحظ توسعاً منخفضاً بينما تفحص صدر محاكاة.' },
    optionRationales: [
      { en: 'Filling time adds nothing; stating findings earns credit.', ar: 'ملء وقت لا يضيف شيئاً؛ ذكر نتائج يكسب احتساباً.' },
      { en: 'Impressing patients is not the marking purpose here.', ar: 'إبهار مرضى ليس غرض تدريج هنا.' },
      { en: 'Correct — narrated findings let examiners credit what she identifies.', ar: 'صحيح — نتائج مسرودة تتيح لممتحنين احتساب ما تحدده.' },
      { en: 'Narration supplements records; it never avoids documentation duties.', ar: 'سرد يكمل سجلات؛ لا يتجنب واجبات توثيق أبداً.' },
    ],
  },
  'q-L18-031-08': {
    vignette: { en: 'An invasive step approaches in a skills station scenario.', ar: 'خطوة غازية تقترب في سيناريو محطة مهارات.' },
    optionRationales: [
      { en: 'Asking comfort demonstrates patient-centred professional behaviour throughout.', ar: 'سؤال راحة يظهر سلوكاً مهنياً متمحوراً حول مريضة طوالاً.' },
      { en: 'Summarising findings shows organisation examiners reward with marks.', ar: 'تلخيص نتائج يظهر تنظيماً يكافئه ممتحنون بدرجات.' },
      { en: 'Extra handwashing is harmless, never a critical failure.', ar: 'غسل يد إضافي غير ضار، لا فشل حرج أبداً.' },
      { en: 'Correct — invasive action without consent breaches law and professionalism.', ar: 'صحيح — فعل غازٍ دون موافقة يخرق قانوناً ومهنية.' },
    ],
  },
  'q-L18-031-09': {
    vignette: { en: 'A patient guards the right side of her abdomen.', ar: 'مريضة تحمي الجانب الأيمن من بطنها.' },
    optionRationales: [
      { en: 'Starting at maximum pain provokes guarding hiding findings.', ar: 'بدء عند ألم أقصى يثير حماية تخفي نتائج.' },
      { en: 'Deep palpation immediately hurts and distorts examination reliability.', ar: 'جس عميق فوراً يؤلم ويشوه موثوقية فحص.' },
      { en: 'Correct — examine away from pain first and compare sides.', ar: 'صحيح — افحص بعيداً عن ألم أولاً وقارن جانبين.' },
      { en: 'Skipping palpation abandons findings the station exists to test.', ar: 'تخطي جس يهجر نتائج وُجدت محطة لاختبارها.' },
    ],
  },
  'q-L18-031-10': {
    vignette: { en: 'Equipment sits unchecked before an aseptic procedure station begins.', ar: 'معدات تجلس دون فحص قبل بدء محطة إجراء معقم.' },
    optionRationales: [
      { en: 'Checking prevents mid-procedure crises, not merely fills time.', ar: 'فحص يمنع أزمات منتصف إجراء، لا يملأ وقتاً فقط.' },
      { en: 'Examiner preference is secondary to patient safety here.', ar: 'تفضيل ممتحنة ثانوي أمام سلامة مريضة هنا.' },
      { en: 'Correct — missing or faulty kit breaks asepsis and endangers patients.', ar: 'صحيح — عدة مفقودة أو معيبة تكسر تعقيماً وتعرض مرضى.' },
      { en: 'Safety reasoning, not legality alone, demands equipment checks.', ar: 'استدلال سلامة، لا قانونية وحدها، يتطلب فحوص معدات.' },
    ],
  },
  'q-L18-031-11': {
    vignette: { en: 'Documentation time arrives after a completed skills procedure station.', ar: 'وقت توثيق يصل بعد محطة إجراء مهارات مكتملة.' },
    optionRationales: [
      { en: 'Names are routine identifiers candidates rarely forget entirely.', ar: 'أسماء معرفات روتينية نادراً ما ينساها مرشحون كلياً.' },
      { en: 'Correct — procedure time and deviations from expected findings vanish often.', ar: 'صحيح — وقت إجراء وانحرافات عن نتائج متوقعة تختفي غالباً.' },
      { en: 'Dates are usually printed or remembered without difficulty.', ar: 'تواريخ تُطبع أو تُذكر عادة دون صعوبة.' },
      { en: 'Signatures are habitual closing steps for most candidates.', ar: 'توقيعات خطوات إغلاق معتادة لمعظم مرشحين.' },
    ],
  },
  'q-L18-031-12': {
    vignette: { en: 'A medicine is prepared before allergy status gets checked.', ar: 'دواء يُحضر قبل فحص حالة حساسية.' },
    optionRationales: [
      { en: 'Healthy appearance never excludes a dangerous drug allergy.', ar: 'مظهر سليم لا يستبعد حساسية دواء خطيرة أبداً.' },
      { en: 'Unchecked allergies risk reactions, not merely paperwork gaps.', ar: 'حساسيات غير مفحوصة تخاطر بتفاعلات، لا فجوات ورق فقط.' },
      { en: 'Simulation assesses real safety habits she must demonstrate.', ar: 'محاكاة تقيّم عادات سلامة حقيقية يجب إظهارها.' },
      { en: 'Correct — allergy omission is a significant safety failure losing marks.', ar: 'صحيح — إغفال حساسية فشل سلامة مهم يخسر درجات.' },
    ],
  },
};
