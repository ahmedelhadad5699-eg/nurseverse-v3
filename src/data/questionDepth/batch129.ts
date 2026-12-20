/**
 * Phase 129 question depth, batch 129 — quiz-NV-L04-027 (Tanner Model of Clinical Judgment), quiz-NV-L04-028 (The NCSBN Clinical Judgment Measurement Model), quiz-NV-L04-029 (Recognising Clinical Deterioration), quiz-NV-L04-030 (Early Warning Scores and Escalation), quiz-NV-L04-031 (SBAR Handover Communication), quiz-NV-L04-032 (Documenting Assessment Findings Accurately).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH129_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L04-027 — Tanner Model of Clinical Judgment — Practice Questions
  'q-L04-027-01': {
    vignette: { en: 'A nurse enters a bay and senses one patient looks different today.', ar: 'تدخل ممرضة عنبراً وتشعر أن مريضاً يبدو مختلفاً اليوم.' },
    optionRationales: [
      { en: 'Interpreting comes after a cue is first perceived by the nurse.', ar: 'التفسير يأتي بعد أن تدرك الممرضة العلامة أولاً.' },
      { en: 'Responding is the action phase, later than first perception.', ar: 'الاستجابة مرحلة التنفيذ وتأتي بعد الإدراك الأول.' },
      { en: 'Reflecting reviews the episode during or after the response.', ar: 'التأمل يراجع الحدث أثناء الاستجابة أو بعدها.' },
      { en: 'Correct — noticing is perceiving something in the situation first.', ar: 'صحيح — الملاحظة هي إدراك شيء في الموقف أولاً.' },
    ],
  },
  'q-L04-027-02': {
    vignette: { en: 'After a busy night shift, a nurse replays a delayed escalation.', ar: 'بعد وردية ليل مزدحمة تعيد ممرضة التفكير في تصعيد متأخر.' },
    optionRationales: [
      { en: 'Correct — reflection on action reviews afterwards what to change.', ar: 'صحيح — التأمل بعد الفعل يراجع لاحقاً ما يجب تغييره.' },
      { en: 'Adjusting mid-action is reflection in action, not afterwards.', ar: 'التعديل أثناء الفعل تأمل أثناء العمل لا بعده.' },
      { en: 'Charting records the event but is not reflective review.', ar: 'التوثيق يسجل الحدث لكنه ليس مراجعة تأملية.' },
      { en: 'Requesting an order is escalation, not reflection on practice.', ar: 'طلب أمر طبي تصعيد وليس تأملاً في الممارسة.' },
    ],
  },
  'q-L04-027-03': {
    vignette: { en: 'An older farmer explains what breathlessness means for his daily work.', ar: 'يشرح مزارع مسن ما يعنيه ضيق النفس لعمله اليومي.' },
    optionRationales: [
      { en: 'Applying a rule to a value is analytic, not narrative, reasoning.', ar: 'تطبيق قاعدة على قيمة تفكير تحليلي لا سردي.' },
      { en: 'Correct — narrative reasoning makes sense of the whole patient story.', ar: 'صحيح — التفكير السردي يفهم قصة المريض كاملة.' },
      { en: 'Intuition alone ignores the patient account and its context.', ar: 'الحدس وحده يتجاهل رواية المريض وسياقها.' },
      { en: 'Blind protocol use skips meaning in this person life.', ar: 'اتباع البروتوكول أعمى يتخطى المعنى في حياة الشخص.' },
    ],
  },
  'q-L04-027-04': {
    vignette: { en: 'Admission notes record a patient usual pulse, appetite and alertness.', ar: 'تسجل ملاحظات الدخول نبض المريض وشهيته ويقظته المعتادة.' },
    optionRationales: [
      { en: 'A baseline may lengthen notes; brevity is not its purpose.', ar: 'قد يطيل خط الأساس الملاحظات وليس هدفه الاختصار.' },
      { en: 'Baselines support reassessment rather than replacing it entirely.', ar: 'خطوط الأساس تدعم إعادة التقييم لا تلغيها تماماً.' },
      { en: 'Correct — change is visible only against a known starting point.', ar: 'صحيح — التغير يظهر فقط مقارنة بنقطة بداية معروفة.' },
      { en: 'Dose choice belongs to prescriber, not baseline documentation.', ar: 'اختيار الجرعة للطبيب الواصف لا لتوثيق الأساس.' },
    ],
  },
  'q-L04-027-05': {
    vignette: { en: 'Fast breathing is seen but dismissed because saturation looks reassuring.', ar: 'يُلاحظ تنفس سريع لكنه يُستبعد لأن التشبع يبدو مطمئناً.' },
    optionRationales: [
      { en: 'Noticing worked; the raised rate was actually seen clearly.', ar: 'الملاحظة نجحت فقد رُئي المعدل المرتفع بوضوح.' },
      { en: 'No response was chosen yet, so responding is not weakest.', ar: 'لم تُختر استجابة بعد فليست هي الأضعف هنا.' },
      { en: 'Reflection comes later and was not the failure described.', ar: 'التأمل يأتي لاحقاً ولم يكن الفشل الموصوف.' },
      { en: 'Correct — the cue was noticed but wrongly weighed in interpreting.', ar: 'صحيح — لوحظت العلامة لكن قُدّرت خطأ أثناء التفسير.' },
    ],
  },
  'q-L04-027-06': {
    vignette: { en: 'On a short-staffed ward, subtle changes keep being missed between tasks.', ar: 'في عنبر ناقص العمالة تُفوّت تغيرات خفيفة بين المهام.' },
    optionRationales: [
      { en: 'Correct — deliberate structured rounds make observation intentional, not incidental.', ar: 'صحيح — الجولات المنظمة المقصودة تجعل الملاحظة متعمدة.' },
      { en: 'Task order lets urgent-looking jobs crowd out quiet deterioration.', ar: 'ترتيب المهام يدع الأعمال الظاهرة تزاحم التدهور الهادئ.' },
      { en: 'Alarms miss trends and patients without continuous monitoring.', ar: 'الإنذارات تفوّت الاتجاهات والمرضى دون مراقبة مستمرة.' },
      { en: 'One handover reading cannot catch changes during the shift.', ar: 'قراءة واحدة عند التسليم لا تلتقط تغيرات الوردية.' },
    ],
  },
  'q-L04-027-07': {
    vignette: { en: 'Atypical chest discomfort is quickly labelled as simple indigestion again.', ar: 'يُصنف انزعاج صدري غير نمطي بسرعة كعسر هضم بسيط.' },
    optionRationales: [
      { en: 'Too many hypotheses would delay, not force, one familiar label.', ar: 'كثرة الفرضيات تؤخر لا تفرض تصنيفاً مألوفاً واحداً.' },
      { en: 'Correct — forcing data into a familiar pattern is premature closure.', ar: 'صحيح — حشر البيانات في نمط مألوف إغلاق مبكر.' },
      { en: 'Excess reflection is not shown; thinking stopped too soon.', ar: 'لا يظهر تأمل زائد بل توقف التفكير مبكراً.' },
      { en: 'Early noticing helps; the error is discarding misfit cues.', ar: 'الملاحظة المبكرة تساعد والخطأ تجاهل العلامات المخالفة.' },
    ],
  },
  'q-L04-027-08': {
    vignette: { en: 'A team debriefs after a fall to learn without blaming individuals.', ar: 'يناقش فريق بعد سقوط للتعلم دون لوم الأفراد.' },
    optionRationales: [
      { en: 'Asking whose fault it was assigns blame, blocking learning.', ar: 'سؤال من المخطئ يوزع اللوم ويمنع التعلم.' },
      { en: 'Checklist completion checks tasks, not reasoning or decisions.', ar: 'إنهاء قائمة الفحص يراجع مهام لا تفكيراً وقرارات.' },
      { en: 'Correct — asking what to do differently targets specific learning.', ar: 'صحيح — سؤال ما نفعله بشكل مختلف يستهدف تعلماً محدداً.' },
      { en: 'Deleting the plan discards learning instead of revising care.', ar: 'حذف الخطة يهدر التعلم بدل مراجعة الرعاية.' },
    ],
  },
  'q-L04-027-09': {
    vignette: { en: 'A veteran nurse feels uneasy about a patient before numbers shift.', ar: 'تشعر ممرضة خبيرة بقلق تجاه مريض قبل تغير الأرقام.' },
    optionRationales: [
      { en: 'It is pattern recognition from experience, not evidence-free guessing.', ar: 'هو تمييز أنماط من الخبرة لا تخمين بلا دليل.' },
      { en: 'She is reading subtle data, not ignoring available information.', ar: 'هي تقرأ بيانات خفيفة لا تتجاهل المعلومات المتاحة.' },
      { en: 'Protocol alone cannot explain sensing change before observations move.', ar: 'البروتوكول وحده لا يفسر الإحساس قبل تغير القياسات.' },
      { en: 'Correct — intuitive reasoning grows from similar past patients, then needs confirmation.', ar: 'صحيح — الحدس ينمو من مرضى سابقين مشابهين ويحتاج تأكيداً.' },
    ],
  },
  'q-L04-027-10': {
    vignette: { en: 'Sepsis is recognised correctly, but escalation waits behind routine tasks.', ar: 'يُتعرف على الإنتان صحيحاً لكن التصعيد ينتظر خلف مهام روتينية.' },
    optionRationales: [
      { en: 'Correct — responding failed through delay, escalation and workload management.', ar: 'صحيح — فشلت الاستجابة بالتأخير والتصعيد وإدارة العبء.' },
      { en: 'Noticing succeeded because the change was spotted in time.', ar: 'نجحت الملاحظة لأن التغير رُصد في وقته.' },
      { en: 'Interpreting was sound; the meaning was judged correctly.', ar: 'كان التفسير سليماً فقد قُدّر المعنى صحيحاً.' },
      { en: 'Reflection alone cannot fix a delayed action system.', ar: 'التأمل وحده لا يصلح نظام تنفيذ متأخراً.' },
    ],
  },
  'q-L04-027-11': {
    vignette: { en: 'A student walks past new restlessness, not knowing it can signal hypoxia.', ar: 'يمر طالب بقلق حركي جديد دون معرفة أنه قد يدل على نقص أكسجة.' },
    optionRationales: [
      { en: 'Seeing is not enough; meaning depends on knowing abnormality.', ar: 'الرؤية لا تكفي فالمعنى يعتمد على معرفة الشذوذ.' },
      { en: 'Correct — noticing depends on prior knowledge and formed expectations.', ar: 'صحيح — الملاحظة تعتمد على معرفة سابقة وتوقعات متكونة.' },
      { en: 'Reflection helps build the knowledge that future noticing needs.', ar: 'التأمل يبني المعرفة التي تحتاجها ملاحظة مستقبلية.' },
      { en: 'Interpretation follows noticing in Tanner sequence, not before it.', ar: 'التفسير يتبع الملاحظة في تسلسل تانر لا يسبقها.' },
    ],
  },
  'q-L04-027-12': {
    vignette: { en: 'Two nurses disagree whether a quiet patient is improving or fading.', ar: 'تختلف ممرضتان هل مريض هادئ يتحسن أم يتراجع.' },
    optionRationales: [
      { en: 'Seniority without assessment replaces evidence with hierarchy alone.', ar: 'الأقدمية دون تقييم تستبدل الدليل بالتسلسل الهرمي.' },
      { en: 'Waiting a shift risks deterioration while disagreement stays unresolved.', ar: 'انتظار وردية يخاطر بالتدهور وبقاء الخلاف دون حل.' },
      { en: 'Correct — joint reassessment with shared reasoning resolves disagreement by evidence.', ar: 'صحيح — إعادة التقييم المشتركة تحل الخلاف بالدليل.' },
      { en: 'Recording opinions without acting leaves the patient unassessed.', ar: 'تسجيل الآراء دون فعل يترك المريض دون تقييم.' },
    ],
  },
  // quiz-NV-L04-028 — The NCSBN Clinical Judgment Measurement Model — Practice Questions
  'q-L04-028-01': {
    vignette: { en: 'A student maps an exam case onto the NCSBN cognitive skills.', ar: 'يربط طالب حالة امتحان بمهارات NCSBN المعرفية.' },
    optionRationales: [
      { en: 'Correct — recognise, analyse, prioritise, generate, act, evaluate: six skills.', ar: 'صحيح — التعرف والتحليل والأولوية والتوليد والفعل والتقييم ست.' },
      { en: 'Four omits steps such as generating solutions and evaluating.', ar: 'أربع تحذف خطوات كتوليد الحلول والتقييم اللاحق.' },
      { en: 'Five merges distinct skills the model keeps separate.', ar: 'خمس تدمج مهارات متميزة يبقيها النموذج منفصلة.' },
      { en: 'Eight adds skills the NCSBN model does not name.', ar: 'ثماني تضيف مهارات لا يسميها نموذج NCSBN.' },
    ],
  },
  'q-L04-028-02': {
    vignette: { en: 'Observations show fast breathing while the patient also reports dry mouth.', ar: 'تظهر القياسات تنفساً سريعاً ويشكو المريض جفاف فم أيضاً.' },
    optionRationales: [
      { en: 'Taking action implements a chosen response after cue selection.', ar: 'اتخاذ الفعل ينفذ استجابة مختارة بعد اختيار العلامات.' },
      { en: 'Correct — recognising cues judges which findings are relevant here.', ar: 'صحيح — التعرف على العلامات يحكم أي النتائج مهمة.' },
      { en: 'Evaluating outcomes compares results after an intervention happens.', ar: 'تقييم النتائج يقارن الحصيلة بعد حدوث تدخل.' },
      { en: 'Generating solutions creates options once cues are understood.', ar: 'توليد الحلول يبتكر خيارات بعد فهم العلامات.' },
    ],
  },
  'q-L04-028-03': {
    vignette: { en: 'Fever with low pressure could be sepsis, bleeding or dehydration.', ar: 'حمى مع ضغط منخفض قد تكون إنتاناً أو نزفاً أو جفافاً.' },
    optionRationales: [
      { en: 'Equal listing ignores urgency and delays dangerous treatable causes.', ar: 'السرد المتساوي يتجاهل الإلحاح ويؤخر أسباباً خطيرة قابلة علاج.' },
      { en: 'Familiarity is bias; dangerous causes outrank comfortable diagnoses.', ar: 'الألفة تحيز والأسباب الخطيرة تتقدم التشخيصات المريحة.' },
      { en: 'Correct — prioritising ranks causes by urgency and likelihood together.', ar: 'صحيح — ترتيب الأولوية يصنف الأسباب بالإلحاح والاحتمال معاً.' },
      { en: 'Waiting passively abandons nursing judgment within the model.', ar: 'الانتظار السلبي يتخلى عن الحكم التمريضي داخل النموذج.' },
    ],
  },
  'q-L04-028-04': {
    vignette: { en: 'After prescribed fluids, the nurse rechecks pressure and urine output.', ar: 'بعد سوائل موصوفة تعيد الممرضة فحص الضغط ونتاج البول.' },
    optionRationales: [
      { en: 'Old notes give baseline, not the expected treatment effect.', ar: 'الملاحظات القديمة تعطي أساساً لا أثر علاج متوقعاً.' },
      { en: 'Patient opinion matters but cannot alone judge physiological response.', ar: 'رأي المريض مهم لكنه لا يحكم وحده استجابة فسيولوجية.' },
      { en: 'A protocol number is administration, not an outcome standard.', ar: 'رقم البروتوكول إدارة وليس معياراً لنتيجة العلاج.' },
      { en: 'Correct — evaluation compares actual effect against expected result.', ar: 'صحيح — التقييم يقارن الأثر الفعلي بالنتيجة المتوقعة.' },
    ],
  },
  'q-L04-028-05': {
    vignette: { en: 'A nurse rushes to the first idea for a breathless patient.', ar: 'تندفع ممرضة لأول فكرة لمريض ضيق النفس.' },
    optionRationales: [
      { en: 'Correct — generating solutions requires several plausible options before choosing.', ar: 'صحيح — توليد الحلول يتطلب خيارات معقولة عدة قبل الاختيار.' },
      { en: 'Cues were recognised enough to trigger the rushed idea.', ar: 'عُرفت العلامات بما يكفي لإطلاق الفكرة المتعجلة.' },
      { en: 'Analysing may be brief, but skipped step is option generation.', ar: 'قد يختصر التحليل لكن الخطوة المحذوفة توليد الخيارات.' },
      { en: 'Evaluation happens after action, so it was not skipped yet.', ar: 'التقييم يحدث بعد الفعل فلم يُحذف بعد.' },
    ],
  },
  'q-L04-028-06': {
    vignette: { en: 'A postoperative patient becomes febrile, tachycardic, tachypnoeic and newly confused.', ar: 'مريض بعد جراحة يصبح محموماً متسارع نبض وتنفس ومشوشاً جديداً.' },
    optionRationales: [
      { en: 'Dry mouth and cold tea do not form one dangerous process.', ar: 'جفاف فم وشاي بارد لا يشكلان عملية خطيرة واحدة.' },
      { en: 'Correct — fever, tachycardia, tachypnoea and confusion cluster toward sepsis.', ar: 'صحيح — حمى وتسارع نبض وتنفس وتشوش تتجمع نحو إنتان.' },
      { en: 'Healed scar with normal findings signals recovery, not deterioration.', ar: 'ندبة ملتئمة ونتائج طبيعية تدل تعافياً لا تدهوراً.' },
      { en: 'Newspaper request and stable mood carry no clinical cluster.', ar: 'طلب صحيفة ومزاج مستقر لا يحملان تجمعاً سريرياً.' },
    ],
  },
  'q-L04-028-07': {
    vignette: { en: 'A dressing change is due while fever and tachycardia appear.', ar: 'يحين تغيير ضمادة بينما تظهر حمى وتسارع نبض.' },
    optionRationales: [
      { en: 'Scheduled routine must yield to possible systemic infection assessment.', ar: 'الروتين المجدول يجب أن يفسح لتقييم عدوى جهازية محتملة.' },
      { en: 'Documenting and continuing delays escalation of a dangerous cluster.', ar: 'التوثيق والاستمرار يؤخر تصعيد تجمع علامات خطير.' },
      { en: 'Correct — assess and escalate possible infection before routine dressing.', ar: 'صحيح — قيّم وصعّد عدوى محتملة قبل ضمادة روتينية.' },
      { en: 'Waiting for next round lets sepsis progress unobserved meanwhile.', ar: 'انتظار الجولة التالية يدع الإنتان يتقدم دون ملاحظة.' },
    ],
  },
  'q-L04-028-08': {
    vignette: { en: 'A septic patient needs oxygen, cultures and prescribed antibiotics promptly.', ar: 'مريض إنتان يحتاج أكسجين ومزارع ومضادات موصوفة بسرعة.' },
    optionRationales: [
      { en: 'Antibiotics before assessment or cultures can obscure the source.', ar: 'المضادات قبل التقييم أو المزارع قد تحجب المصدر.' },
      { en: 'Assessment of deterioration is registered nurse responsibility, not delegated.', ar: 'تقييم التدهور مسؤولية ممرضة مسجلة لا يُفوّض.' },
      { en: 'Documenting first delays physiological support the patient needs now.', ar: 'التوثيق أولاً يؤخر دعماً فسيولوجياً يحتاجه المريض الآن.' },
      { en: 'Correct — oxygen, cultures, then prescribed antibiotics follows reasoned order.', ar: 'صحيح — أكسجين ثم مزارع ثم مضادات موصوفة ترتيب منطقي.' },
    ],
  },
  'q-L04-028-09': {
    vignette: { en: 'A student separates spotting cues from linking them to conditions.', ar: 'يفصل طالب رصد العلامات عن ربطها بالحالات المرضية.' },
    optionRationales: [
      { en: 'Correct — recognising selects data; analysing links it to conditions.', ar: 'صحيح — التعرف يختار البيانات والتحليل يربطها بالحالات.' },
      { en: 'They differ; selection and interpretation can fail independently.', ar: 'يختلفان فالاختيار والتفسير قد يفشلان مستقلين.' },
      { en: 'Analysis needs collected cues first, so order is reversed.', ar: 'التحليل يحتاج علامات مجموعة أولاً فالترتيب معكوس.' },
      { en: 'Recognising cues precedes diagnosis rather than requiring one.', ar: 'التعرف على العلامات يسبق التشخيص لا يتطلبه.' },
    ],
  },
  'q-L04-028-10': {
    vignette: { en: 'Sepsis is identified correctly, yet escalation waits because ward is busy.', ar: 'يُحدد الإنتان صحيحاً لكن التصعيد ينتظر لازدحام العنبر.' },
    optionRationales: [
      { en: 'Cue recognition succeeded; sepsis was identified correctly already.', ar: 'نجح التعرف على العلامات فقد حُدد الإنتان صحيحاً.' },
      { en: 'Correct — taking action failed when escalation was delayed.', ar: 'صحيح — فشل اتخاذ الفعل عندما تأخر التصعيد.' },
      { en: 'Analysis linked cues to sepsis, so that skill worked.', ar: 'ربط التحليل العلامات بالإنتان فعملت تلك المهارة.' },
      { en: 'Solutions existed; carrying them out was the failure.', ar: 'وجدت الحلول وكان الفشل في تنفيذها فعلياً.' },
    ],
  },
  'q-L04-028-11': {
    vignette: { en: 'After fluids, pressure stays low and urine output remains scant.', ar: 'بعد السوائل يبقى الضغط منخفضاً ونتاج البول قليلاً.' },
    optionRationales: [
      { en: 'Persistent hypotension with oliguria shows the plan has not worked.', ar: 'استمرار انخفاض الضغط وقلة البول يظهران فشل الخطة.' },
      { en: 'Repeating without review ignores an inadequate response signal.', ar: 'التكرار دون مراجعة يتجاهل إشارة استجابة غير كافية.' },
      { en: 'Correct — inadequate response is a new cue; escalate again.', ar: 'صحيح — الاستجابة غير الكافية علامة جديدة فصعّد مجدداً.' },
      { en: 'Waiting a shift risks organ injury from ongoing hypoperfusion.', ar: 'انتظار وردية يخاطر بإصابة أعضاء من نقص تروية مستمر.' },
    ],
  },
  'q-L04-028-12': {
    vignette: { en: 'Saturation looks acceptable while breathing rate climbs steeply over two hours.', ar: 'يبدو التشبع مقبولاً بينما يرتفع معدل التنفس بشدة خلال ساعتين.' },
    optionRationales: [
      { en: 'One acceptable saturation cannot cancel a doubling respiratory trend.', ar: 'تشبع مقبول واحد لا يلغي اتجاه تنفس متضاعفاً.' },
      { en: 'Waiting for desaturation waits for compensation to fail first.', ar: 'انتظار هبوط التشبع يعني انتظار فشل التعويض أولاً.' },
      { en: 'Recording without assessing leaves a significant cue unactioned.', ar: 'التسجيل دون تقييم يترك علامة مهمة دون فعل.' },
      { en: 'Correct — treat the trend as significant; assess and escalate.', ar: 'صحيح — عامل الاتجاه كمهم وقيّم وصعّد الحالة.' },
    ],
  },
  // quiz-NV-L04-029 — Recognising Clinical Deterioration — Practice Questions
  'q-L04-029-01': {
    vignette: { en: 'A pneumonia patient quietly breathes faster before other values move.', ar: 'مريض التهاب رئة يتنفس أسرع بهدوء قبل تحرك قيم أخرى.' },
    optionRationales: [
      { en: 'Blood pressure is defended late and falls near collapse.', ar: 'يُدافع عن ضغط الدم متأخراً ويسقط قرب الانهيار.' },
      { en: 'Correct — respiratory rate rises first, compensating hypoxia and acidosis.', ar: 'صحيح — معدل التنفس يرتفع أولاً معوضاً نقص أكسجة وحماضاً.' },
      { en: 'Temperature changes slowly and may stay normal in sepsis.', ar: 'الحرارة تتغير ببطء وقد تبقى طبيعية في الإنتان.' },
      { en: 'Saturation can hold while work of breathing compensates.', ar: 'قد يثبت التشبع بينما يعوض جهد التنفس المتزايد.' },
    ],
  },
  'q-L04-029-02': {
    vignette: { en: 'An adult catheter bag stays nearly empty hour after hour.', ar: 'يبقى كيس قسطرة بالغ شبه فارغ ساعة بعد ساعة.' },
    optionRationales: [
      { en: 'That hourly output suggests adequate renal perfusion in adults.', ar: 'ذلك النتاج الساعي يوحي بتروية كلوية كافية للبالغين.' },
      { en: 'Generous hourly output argues against inadequate renal perfusion here.', ar: 'نتاج ساعي وفير ينفي نقص التروية الكلوية هنا.' },
      { en: 'Correct — scant hourly output in an adult signals oliguria.', ar: 'صحيح — نتاج ساعي ضئيل عند بالغ يدل قلة بول.' },
      { en: 'Very high output is polyuria, not poor renal perfusion.', ar: 'نتاج عالٍ جداً كثرة بول لا نقص تروية كلوية.' },
    ],
  },
  'q-L04-029-03': {
    vignette: { en: 'A previously alert woman suddenly cannot say where she is.', ar: 'امرأة يقظة سابقاً فجأة لا تستطيع قول أين هي.' },
    optionRationales: [
      { en: 'Acute confusion is never normal hospitalisation; it signals pathology.', ar: 'التشوش الحاد ليس طبيعياً بالمستشفى بل يدل مرضاً.' },
      { en: 'Sedation masks the cause and may worsen hypoxia or delirium.', ar: 'التهدئة تحجب السبب وقد تفاقم نقص أكسجة أو هذياناً.' },
      { en: 'Deferring to next shift delays finding hypoxia, infection or drugs.', ar: 'التأجيل للوردية التالية يؤخر كشف نقص أكسجة أو عدوى.' },
      { en: 'Correct — new confusion is deterioration needing prompt assessment.', ar: 'صحيح — التشوش الجديد تدهور يحتاج تقييماً سريعاً.' },
    ],
  },
  'q-L04-029-04': {
    vignette: { en: 'A value inside the reference range is far from patient baseline.', ar: 'قيمة داخل المجال المرجعي بعيدة عن أساس المريض.' },
    optionRationales: [
      { en: 'Correct — population range can hide clear abnormality for this patient.', ar: 'صحيح — مجال السكان قد يخفي شذوذاً واضحاً لهذا المريض.' },
      { en: 'Baseline comparison is exactly how subtle deterioration gets caught.', ar: 'مقارنة الأساس هي بالضبط كيفية كشف تدهور خفيف.' },
      { en: 'Reassessing on intuition catches change before numbers declare it.', ar: 'إعادة التقييم بالحدس تلتقط تغيراً قبل إعلان الأرقام.' },
      { en: 'Trend review reveals direction single values cannot show alone.', ar: 'مراجعة الاتجاه تكشف اتجاهاً لا تظهره قيم مفردة.' },
    ],
  },
  'q-L04-029-05': {
    vignette: { en: 'Neck muscles work hard while saturation still reads reassuringly high.', ar: 'تعمل عضلات الرقبة بقوة بينما يقرأ التشبع مطمئناً عالياً.' },
    optionRationales: [
      { en: 'Saturation reassurance ignores visible increased work of breathing.', ar: 'اطمئنان التشبع يتجاهل جهد تنفس متزايداً ظاهراً.' },
      { en: 'Correct — increased work of breathing is deterioration; escalate now.', ar: 'صحيح — جهد التنفس المتزايد تدهور فصعّد الآن.' },
      { en: 'Desaturation follows failed compensation, so waiting is unsafe.', ar: 'هبوط التشبع يتبع فشل التعويض فالانتظار غير آمن.' },
      { en: 'Recording alone leaves compensating patient without help arriving.', ar: 'التسجيل وحده يترك مريضاً معوضاً دون وصول مساعدة.' },
    ],
  },
  'q-L04-029-06': {
    vignette: { en: 'A man who cried with pain all night lies quiet and drowsy.', ar: 'رجل بكى ألماً طوال الليل يرقد هادئاً ونعسان.' },
    optionRationales: [
      { en: 'Sudden quiet may mean exhaustion, sedation or deterioration instead.', ar: 'الهدوء المفاجئ قد يعني إرهاقاً أو تهدئة أو تدهوراً.' },
      { en: 'Charting comfort without assessment assumes what must be checked.', ar: 'توثيق راحة دون تقييم يفترض ما يجب فحصه.' },
      { en: 'Correct — assess consciousness, breathing and pain before assuming comfort.', ar: 'صحيح — قيّم الوعي والتنفس والألم قبل افتراض الراحة.' },
      { en: 'More analgesia on schedule could deepen sedation or respiratory depression.', ar: 'مسكن إضافي مجدول قد يعمق تهدئة أو تثبيط تنفس.' },
    ],
  },
  'q-L04-029-07': {
    vignette: { en: 'Copied observation entries look identical across a deteriorating afternoon.', ar: 'تبدو قياسات منسوخة متطابقة عبر عصر متدهور.' },
    optionRationales: [
      { en: 'Timed entries preserve sequence and make trends visible clearly.', ar: 'قياسات مؤقتة تحفظ التسلسل وتجعل الاتجاهات واضحة.' },
      { en: 'Noting baseline change highlights drift others might miss.', ar: 'ذكر تغير الأساس يبرز انحرافاً قد يفوته آخرون.' },
      { en: 'Handover trend writing alerts the next nurse to direction.', ar: 'كتابة الاتجاه بالتسليم تنبه الممرضة التالية للاتجاه.' },
      { en: 'Correct — copying entries erases direction and timing of change.', ar: 'صحيح — نسخ القياسات يمحو اتجاه التغير وتوقيته.' },
    ],
  },
  'q-L04-029-08': {
    vignette: { en: 'A junior nurse hesitates, unsure whether findings justify calling help.', ar: 'تتردد ممرضة مبتدئة غير متأكدة هل تبرر النتائج طلب مساعدة.' },
    optionRationales: [
      { en: 'Correct — call early and describe findings; team decides together.', ar: 'صحيح — اتصل مبكراً واصف النتائج ليقرر الفريق معاً.' },
      { en: 'Another round delays help while deterioration may accelerate meanwhile.', ar: 'جولة أخرى تؤخر مساعدة بينما قد يتسارع التدهور.' },
      { en: 'Patient feeling adds data but cannot replace escalation decision.', ar: 'شعور المريض يضيف بيانات ولا يستبدل قرار التصعيد.' },
      { en: 'Documenting concern without calling leaves risk unshared overnight.', ar: 'توثيق قلق دون اتصال يترك خطراً غير مشارك ليلاً.' },
    ],
  },
  'q-L04-029-09': {
    vignette: { en: 'A withdrawn diabetic patient has normal temperature and asks nothing.', ar: 'مريض سكري منطوٍ حرارته طبيعية ولا يطلب شيئاً.' },
    optionRationales: [
      { en: 'Visible wound infection announces itself and prompts assessment readily.', ar: 'عدوى جرح ظاهرة تعلن نفسها وتدفع للتقييم بسهولة.' },
      { en: 'Correct — withdrawal with normal temperature hides usual warning signals.', ar: 'صحيح — الانطواء مع حرارة طبيعية يخفي إشارات تحذير معتادة.' },
      { en: 'High fever with rigors is obvious and triggers escalation.', ar: 'حمى عالية مع رعشة واضحة وتطلق التصعيد.' },
      { en: 'Repeated calls for help draw attention, reducing missed deterioration.', ar: 'طلبات مساعدة متكررة تجذب انتباهاً وتقلل تدهوراً فائتاً.' },
    ],
  },
  'q-L04-029-10': {
    vignette: { en: 'Monitor looks stable, yet the patient insists something feels wrong.', ar: 'يبدو المراقب مستقراً لكن المريض يصر أن شيئاً خاطئ.' },
    optionRationales: [
      { en: 'Reassurance without assessment dismisses a recognised early warning.', ar: 'الطمأنة دون تقييم تستبعد تحذيراً مبكراً معروفاً.' },
      { en: 'Labelling anxiety unassessed risks missing hypoglycaemia or hypoxia.', ar: 'وصف قلق دون تقييم يخاطر بفوّت نقص سكر أو أكسجة.' },
      { en: 'Correct — full reassessment including glucose and urine output is needed.', ar: 'صحيح — يلزم إعادة تقييم كاملة تشمل سكراً ونتاج بول.' },
      { en: 'Alarms lag behind patient sense and subtle physiological change.', ar: 'الإنذارات تتأخر عن إحساس مريض وتغير فسيولوجي خفيف.' },
    ],
  },
  'q-L04-029-11': {
    vignette: { en: 'Early warning score climbs steadily while diagnosis label stays unchanged.', ar: 'ترتفع درجة إنذار مبكر بثبات بينما يبقى التشخيص دون تغيير.' },
    optionRationales: [
      { en: 'Assuming error without rechecking dismisses a consistent physiological trend.', ar: 'افتراض خطأ دون إعادة فحص يستبعد اتجاهاً فسيولوجياً متسقاً.' },
      { en: 'Daily variation does not explain a sustained four-hour climb.', ar: 'تغير يومي لا يفسر صعوداً مستمراً أربع ساعات.' },
      { en: 'Anxiety alone rarely drives a steadily rising composite score.', ar: 'القلق وحده نادراً يقود درجة مركبة صاعدة بثبات.' },
      { en: 'Correct — rising score tracks progressive deterioration before diagnosis updates.', ar: 'صحيح — درجة صاعدة تتبع تدهوراً متقدماً قبل تحديث تشخيص.' },
    ],
  },
  'q-L04-029-12': {
    vignette: { en: 'Pneumonia fever settles, but pulse rises and drowsiness deepens noticeably.', ar: 'تهدأ حمى التهاب رئة لكن النبض يرتفع والنعاس يعمق.' },
    optionRationales: [
      { en: 'Correct — settling fever with tachycardia and drowsiness is deterioration; escalate.', ar: 'صحيح — هدوء حمى مع تسارع نبض ونعاس تدهور فصعّد.' },
      { en: 'Fever alone improving cannot outweigh rising pulse and drowsiness.', ar: 'تحسن حمى وحده لا يفوق نبضاً صاعداً ونعاساً.' },
      { en: 'Reducing observations hides a patient losing response capacity.', ar: 'تقليل الملاحظات يخفي مريضاً يفقد قدرة استجابة.' },
      { en: 'Waiting for rounds delays help for failing physiological response.', ar: 'انتظار الجولات يؤخر مساعدة لاستجابة فسيولوجية فاشلة.' },
    ],
  },
  // quiz-NV-L04-030 — Early Warning Scores and Escalation — Practice Questions
  'q-L04-030-01': {
    vignette: { en: 'A nurse totals bedside observations to calculate an early warning score.', ar: 'تجمع ممرضة قياسات سريرية لحساب درجة إنذار مبكر.' },
    optionRationales: [
      { en: 'Laboratory results inform care but do not build the score.', ar: 'نتائج المختبر تفيد الرعاية لكنها لا تبني الدرجة.' },
      { en: 'Diagnosis labels disease; the score aggregates measured physiology instead.', ar: 'التشخيص يسمي المرض والدرجة تجمع فسيولوجيا مقاسة.' },
      { en: 'Correct — routine observations such as respiratory rate, pulse and pressure.', ar: 'صحيح — قياسات روتينية كمعدل تنفس ونبض وضغط دم.' },
      { en: 'Care plans guide actions, not the numerical warning score.', ar: 'خطط الرعاية توجه أفعالاً لا درجة إنذار رقمية.' },
    ],
  },
  'q-L04-030-02': {
    vignette: { en: 'A score climbs from low to medium band during the evening.', ar: 'تصعد درجة من نطاق منخفض لمتوسط أثناء المساء.' },
    optionRationales: [
      { en: 'Waiting a shift ignores bands designed to trigger earlier review.', ar: 'انتظار وردية يتجاهل نطاقات مصممة لإطلاق مراجعة أبكر.' },
      { en: 'Rising physiology argues against discharge, not toward planning it.', ar: 'فسيولوجيا صاعدة تنفي الخروج لا تدفع لتخطيطه.' },
      { en: 'Stopping observations removes the very monitoring deterioration requires.', ar: 'إيقاف القياسات يزيل المراقبة التي يتطلبها التدهور.' },
      { en: 'Correct — observe more often and review at protocol level.', ar: 'صحيح — راقب بتكرار أكبر وراجع بمستوى البروتوكول.' },
    ],
  },
  'q-L04-030-03': {
    vignette: { en: 'One observation is extremely abnormal although total score looks modest.', ar: 'قياس واحد شاذ بشدة رغم أن الدرجة الكلية متواضعة.' },
    optionRationales: [
      { en: 'Correct — very fast breathing alone triggers urgent review regardless total.', ar: 'صحيح — تنفس سريع جداً وحده يطلق مراجعة عاجلة.' },
      { en: 'Near-normal temperature does not trigger urgent single-parameter review.', ar: 'حرارة شبه طبيعية لا تطلق مراجعة عاجلة منفردة.' },
      { en: 'A resting pulse in normal range needs no urgent trigger.', ar: 'نبض راحة بمجال طبيعي لا يحتاج إطلاقاً عاجلاً.' },
      { en: 'Excellent saturation is reassuring, not an urgent review trigger.', ar: 'تشبع ممتاز مطمئن وليس محفز مراجعة عاجلة.' },
    ],
  },
  'q-L04-030-04': {
    vignette: { en: 'Night and day teams respond differently to identical rising scores.', ar: 'تستجيب فرق ليل ونهار بشكل مختلف لدرجات صاعدة متماثلة.' },
    optionRationales: [
      { en: 'Scores support assessment; they never replace clinical judgment entirely.', ar: 'الدرجات تدعم التقييم ولا تستبدل الحكم السريري أبداً.' },
      { en: 'Correct — standardisation makes response consistent whoever is on duty.', ar: 'صحيح — التوحيد يجعل الاستجابة متسقة أياً كان المناوب.' },
      { en: 'Documentation may increase; reducing it is not the purpose.', ar: 'قد يزيد التوثيق وتقليله ليس هدف الدرجة.' },
      { en: 'Shorter rounds are incidental, not why scores were standardised.', ar: 'جولات أقصر عرضية ليست سبب توحيد الدرجات.' },
    ],
  },
  'q-L04-030-05': {
    vignette: { en: 'A young bleeding patient compensates well, keeping total score low.', ar: 'مريض شاب ينزف يعوض جيداً فيبقي الدرجة الكلية منخفضة.' },
    optionRationales: [
      { en: 'Low total can coexist with serious bleeding in young compensators.', ar: 'درجة منخفضة قد تصاحب نزفاً خطيراً عند شباب معوضين.' },
      { en: 'Four hours unchecked risks decompensation from ongoing internal bleeding.', ar: 'أربع ساعات دون فحص تخاطر بانهيار تعويض نزف داخلي.' },
      { en: 'Correct — escalate on clinical picture and trend despite low score.', ar: 'صحيح — صعّد بناء صورة سريرية واتجاه رغم درجة منخفضة.' },
      { en: 'Documenting and continuing leaves tachycardia and bleeding unactioned.', ar: 'التوثيق والاستمرار يترك تسارع نبض ونزفاً دون فعل.' },
    ],
  },
  'q-L04-030-06': {
    vignette: { en: 'Pressure is low, yet pulse stays normal on beta blocker therapy.', ar: 'الضغط منخفض لكن النبض طبيعي مع علاج حاصر بيتا.' },
    optionRationales: [
      { en: 'Beta blockade blunts tachycardia, so normal pulse cannot exclude shock.', ar: 'حصر بيتا يضعف تسارع نبض فالنبض الطبيعي لا ينفي صدمة.' },
      { en: 'Dismissing pressure as error ignores a plausible shock picture.', ar: 'استبعاد الضغط كخطأ يتجاهل صورة صدمة معقولة.' },
      { en: 'Score underestimates risk when expected tachycardia is pharmacologically blocked.', ar: 'الدرجة تقلل خطراً عندما يُحجب تسارع نبض دوائياً.' },
      { en: 'Correct — pulse cannot show deterioration reliably under beta blockade.', ar: 'صحيح — النبض لا يظهر تدهوراً بثقة تحت حصر بيتا.' },
    ],
  },
  'q-L04-030-07': {
    vignette: { en: 'A review call is made, but nobody arrives at the bedside.', ar: 'يُجرى اتصال مراجعة لكن لا يصل أحد للسرير.' },
    optionRationales: [
      { en: 'Correct — call again, escalate up chain, stay with patient.', ar: 'صحيح — اتصل مجدداً وصعّد بالسلسلة وابقَ مع المريض.' },
      { en: 'Waiting for rounds abandons a patient already flagged deteriorating.', ar: 'انتظار الجولات يتخلى عن مريض أُبلغ تدهوره.' },
      { en: 'Recording the call does not bring help to bedside.', ar: 'تسجيل الاتصال لا يجلب مساعدة إلى السرير.' },
      { en: 'Reducing observations hides deterioration while help is still missing.', ar: 'تقليل القياسات يخفي تدهوراً بينما المساعدة غائبة.' },
    ],
  },
  'q-L04-030-08': {
    vignette: { en: 'A reviewer asks what changed before deciding how urgently to attend.', ar: 'يسأل مراجع ما تغير قبل قرار سرعة الحضور.' },
    optionRationales: [
      { en: 'Total alone hides which system fails and how fast.', ar: 'الدرجة وحدها تخفي أي جهاز يفشل وسرعته.' },
      { en: 'Correct — trend over time with individual values matters most.', ar: 'صحيح — الاتجاه عبر وقت مع قيم فردية الأهم.' },
      { en: 'Occupation does not guide urgency of physiological deterioration review.', ar: 'المهنة لا توجه إلحاح مراجعة تدهور فسيولوجي.' },
      { en: 'Round timing is scheduling, not clinical escalation information.', ar: 'توقيت جولة جدولة وليس معلومة تصعيد سريرية.' },
    ],
  },
  'q-L04-030-09': {
    vignette: { en: 'Chronic lung disease keeps baseline saturation lower than healthy range.', ar: 'مرض رئة مزمن يبقي تشبع أساس أقل من مجال صحي.' },
    optionRationales: [
      { en: 'Stable baseline value is chronic, not acute hypoxia episode.', ar: 'قيمة أساس مستقرة مزمنة لا نوبة نقص أكسجة حادة.' },
      { en: 'Chasing full saturation can harm chronic carbon dioxide retainers.', ar: 'مطاردة تشبع كامل قد تضر محتبسي ثاني أكسيد كربون مزمناً.' },
      { en: 'Correct — judge against documented baseline, not healthy range alone.', ar: 'صحيح — احكم مقابل أساس موثق لا مجال صحي وحده.' },
      { en: 'Ignoring future saturations would miss real change from baseline.', ar: 'تجاهل تشبعات مستقبلية يفوّت تغيراً حقيقياً عن أساس.' },
    ],
  },
  'q-L04-030-10': {
    vignette: { en: 'High score meets advice to simply observe for two hours.', ar: 'درجة عالية تقابل نصيحة بملاحظة ساعتين فقط.' },
    optionRationales: [
      { en: 'Silent acceptance leaves protocol mismatch and patient risk unchallenged.', ar: 'قبول صامت يترك تعارض بروتوكول وخطر مريض دون اعتراض.' },
      { en: 'Stopping score recording hides trend reviewers need to see.', ar: 'إيقاف تسجيل درجة يخفي اتجاهاً يحتاجه المراجعون.' },
      { en: 'Waiting two hours delays senior review high score demands.', ar: 'انتظار ساعتين يؤخر مراجعة عليا تتطلبها درجة عالية.' },
      { en: 'Correct — state concern clearly and escalate to senior clinician.', ar: 'صحيح — اعرض القلق بوضوح وصعّد لطبيب أقدم.' },
    ],
  },
  'q-L04-030-11': {
    vignette: { en: 'Sepsis score improves after fluids but remains above normal range.', ar: 'تتحسن درجة إنتان بعد سوائل لكن تبقى فوق طبيعي.' },
    optionRationales: [
      { en: 'Correct — response monitored, yet review still required for risk.', ar: 'صحيح — تُراقب الاستجابة لكن المراجعة ما تزال لازمة.' },
      { en: 'Falling score shows response, not cure of underlying sepsis.', ar: 'درجة هابطة تظهر استجابة لا شفاء إنتان كامن.' },
      { en: 'Stopping observations loses detection if improvement reverses quickly.', ar: 'إيقاف قياسات يفقد كشفاً إن انعكس تحسن بسرعة.' },
      { en: 'Initial score captured real physiology before fluids helped.', ar: 'الدرجة الأولى التقطت فسيولوجيا حقيقية قبل مساعدة سوائل.' },
    ],
  },
  'q-L04-030-12': {
    vignette: { en: 'Sudden agitation and pallor appear despite a normal warning score.', ar: 'يظهر هياج وشحوب مفاجئان رغم درجة إنذار طبيعية.' },
    optionRationales: [
      { en: 'Waiting for score confirmation delays response to visible change.', ar: 'انتظار تأكيد درجة يؤخر استجابة لتغير ظاهر.' },
      { en: 'Correct — assess immediately and escalate on clinical change itself.', ar: 'صحيح — قيّم فوراً وصعّد بناء تغير سريري نفسه.' },
      { en: 'Anxiety label unassessed may miss bleeding, hypoxia or hypoglycaemia.', ar: 'وصف قلق دون تقييم قد يفوّت نزفاً أو نقص أكسجة.' },
      { en: 'Next-shift documentation abandons a sudden change needing action.', ar: 'توثيق للوردية تالية يتخلى عن تغير مفاجئ يحتاج فعلاً.' },
    ],
  },
  // quiz-NV-L04-031 — SBAR Handover Communication — Practice Questions
  'q-L04-031-01': {
    vignette: { en: 'A nurse begins an escalation call using the SBAR structure.', ar: 'تبدأ ممرضة اتصال تصعيد باستخدام هيكل SBAR.' },
    optionRationales: [
      { en: 'Summary is generic; SBAR opening has a specific named part.', ar: 'ملخص عام وافتتاح SBAR له جزء محدد مسمى.' },
      { en: 'Symptoms belong inside assessment, not the opening letter meaning.', ar: 'الأعراض داخل التقييم لا معنى حرف الافتتاح.' },
      { en: 'Safety is the aim overall, not what S stands for.', ar: 'السلامة هدف عام لا ما يعنيه حرف S.' },
      { en: 'Correct — S is Situation: caller, patient and immediate problem.', ar: 'صحيح — S تعني الموقف: المتصل والمريض والمشكلة الفورية.' },
    ],
  },
  'q-L04-031-02': {
    vignette: { en: 'Findings and trend are presented with the nurse interpretation attached.', ar: 'تُعرض نتائج واتجاه مع تفسير الممرضة المرفق.' },
    optionRationales: [
      { en: 'Correct — Assessment states findings, trend and nurse interpretation.', ar: 'صحيح — التقييم يذكر نتائج واتجاهاً وتفسير ممرضة.' },
      { en: 'Background gives admission context, not current interpretation of change.', ar: 'الخلفية تعطي سياق دخول لا تفسير تغير حالي.' },
      { en: 'Situation names immediate problem without detailed clinical interpretation.', ar: 'الموقف يسمي مشكلة فورية دون تفسير سريري مفصل.' },
      { en: 'Recommendation requests action rather than explaining what is happening.', ar: 'التوصية تطلب فعلاً لا تشرح ما يحدث.' },
    ],
  },
  'q-L04-031-03': {
    vignette: { en: 'An SBAR call ends without asking for anything specific or timed.', ar: 'ينتهي اتصال SBAR دون طلب شيء محدد أو مؤقت.' },
    optionRationales: [
      { en: 'Full history belongs in background, briefly and relevantly selected.', ar: 'تاريخ كامل ينتمي خلفية مختصرة مختارة بصلتها.' },
      { en: 'Correct — Recommendation contains specific request and a time frame.', ar: 'صحيح — التوصية تحوي طلباً محدداً وإطاراً زمنياً.' },
      { en: 'Family details rarely drive urgent action from the call.', ar: 'تفاصيل عائلة نادراً تقود فعلاً عاجلاً من اتصال.' },
      { en: 'Discharge planning is separate from urgent recommendation content.', ar: 'تخطيط خروج منفصل عن محتوى توصية عاجلة.' },
    ],
  },
  'q-L04-031-04': {
    vignette: { en: 'Same four headings structure a night call and shift handover.', ar: 'نفس عناوين أربعة تنظم اتصال ليل وتسليم وردية.' },
    optionRationales: [
      { en: 'Discharge summaries are one document, not SBAR main use.', ar: 'ملخصات خروج وثيقة واحدة لا استخدام SBAR الرئيسي.' },
      { en: 'Prescribing is prescriber task; SBAR communicates clinical concern.', ar: 'الوصف مهمة واصف وSBAR يوصل قلقاً سريرياً.' },
      { en: 'Correct — SBAR structures escalation calls and handovers alike.', ar: 'صحيح — SBAR ينظم اتصالات تصعيد وتسليمات على حد سواء.' },
      { en: 'Rostering staff needs scheduling tools, not clinical communication structure.', ar: 'جدولة عاملين تحتاج أدوات جدولة لا هيكل تواصل سريري.' },
    ],
  },
  'q-L04-031-05': {
    vignette: { en: 'A breathless patient needs a clear opening sentence for escalation.', ar: 'مريض ضيق نفس يحتاج جملة افتتاح واضحة للتصعيد.' },
    optionRationales: [
      { en: 'Busy-morning preamble buries patient identity and immediate problem.', ar: 'مقدمة صباح مزدحم تدفن هوية مريض ومشكلة فورية.' },
      { en: 'Urgent plea lacks caller, patient and problem specifics.', ar: 'نداء عاجل يفتقد متصلاً ومريضاً وتفاصيل مشكلة.' },
      { en: 'Long-standing issue framing hides acute breathlessness needing action.', ar: 'صياغة قضية قديمة تخفي ضيق نفس حاداً يحتاج فعلاً.' },
      { en: 'Correct — names caller, ward, patient and new breathlessness clearly.', ar: 'صحيح — يسمي متصلة وعنبراً ومريضاً وضيق نفس جديداً بوضوح.' },
    ],
  },
  'q-L04-031-06': {
    vignette: { en: 'Background must help listener interpret a deteriorating patient quickly.', ar: 'يجب أن تساعد خلفية مستمعاً بتفسير مريض متدهور بسرعة.' },
    optionRationales: [
      { en: 'Correct — diagnosis, current treatment and baseline observations belong there.', ar: 'صحيح — تشخيص وعلاج حالي وقياسات أساس تنتمي هناك.' },
      { en: 'Childhood illnesses rarely explain tonight acute deterioration picture.', ar: 'أمراض طفولة نادراً تفسر صورة تدهور حاد الليلة.' },
      { en: 'Family numbers are contact data, not clinical background.', ar: 'أرقام عائلة بيانات اتصال لا خلفية سريرية.' },
      { en: 'Staffing levels describe ward, not this patient problem.', ar: 'مستويات عاملين تصف عنبراً لا مشكلة هذا المريض.' },
    ],
  },
  'q-L04-031-07': {
    vignette: { en: 'Telephone advice is given for a deteriorating patient at night.', ar: 'تُعطى نصيحة هاتفية لمريض متدهور ليلاً.' },
    optionRationales: [
      { en: 'Ending quickly risks acting on misheard advice without checking.', ar: 'إنهاء سريع يخاطر بتنفيذ نصيحة مسموعة خطأ دون تحقق.' },
      { en: 'Correct — repeat advice back and record it with time.', ar: 'صحيح — كرر النصيحة وسجلها مع وقت إعطائها.' },
      { en: 'Waiting written confirmation delays agreed urgent care unnecessarily.', ar: 'انتظار تأكيد مكتوب يؤخر رعاية عاجلة متفقاً عليها.' },
      { en: 'Telling patient of refusal misrepresents advice actually received.', ar: 'إخبار مريض برفض يحرف نصيحة تلقيت فعلياً.' },
    ],
  },
  'q-L04-031-08': {
    vignette: { en: 'A vague call says he is not right, can you come.', ar: 'اتصال غامض يقول إنه ليس بخير هل تأتي.' },
    optionRationales: [
      { en: 'A rough situation exists, though poorly specified for listener.', ar: 'يوجد موقف تقريبي رغم تحديده الضعيف للمستمع.' },
      { en: 'Asking clinician to come is a basic recommendation present.', ar: 'طلب حضور طبيب توصية أساسية موجودة فعلاً.' },
      { en: 'Correct — assessment with values and trend is missing entirely.', ar: 'صحيح — التقييم بقيم واتجاه غائب تماماً هنا.' },
      { en: 'Caller name helps, but urgency cannot be judged without data.', ar: 'اسم متصل يساعد لكن إلحاحاً لا يُحكم دون بيانات.' },
    ],
  },
  'q-L04-031-09': {
    vignette: { en: 'Preparing SBAR reveals the nurse never checked urine output.', ar: 'يكشف تحضير SBAR أن ممرضة لم تفحص نتاج بول.' },
    optionRationales: [
      { en: 'SBAR preparation demands observations, not replaces collecting them.', ar: 'تحضير SBAR يتطلب قياسات لا يستبدل جمعها.' },
      { en: 'Escalation remains necessary when findings show deterioration risk.', ar: 'التصعيد يبقى لازماً عندما تظهر نتائج خطر تدهور.' },
      { en: 'Structure improves communication; it cannot guarantee correct diagnosis.', ar: 'الهيكل يحسن تواصلاً ولا يضمن تشخيصاً صحيحاً.' },
      { en: 'Correct — organising findings before speaking exposes data gaps.', ar: 'صحيح — تنظيم نتائج قبل كلام يكشف فجوات بيانات.' },
    ],
  },
  'q-L04-031-10': {
    vignette: { en: 'Clear SBAR receives only a vague promise to come later.', ar: 'يتلقى SBAR واضح وعداً غامضاً بالمجيء لاحقاً فقط.' },
    optionRationales: [
      { en: 'Correct — state concern, ask time, escalate if unmet.', ar: 'صحيح — اعرض قلقاً واطلب وقتاً وصعّد إن لم يتحقق.' },
      { en: 'Routine care acceptance leaves deteriorating patient without review time.', ar: 'قبول رعاية روتينية يترك مريضاً متدهوراً دون وقت مراجعة.' },
      { en: 'Family pressure is inappropriate substitute for clinical escalation chain.', ar: 'ضغط عائلة بديل غير مناسب لسلسلة تصعيد سريرية.' },
      { en: 'End-of-shift waiting risks deterioration progressing without senior review.', ar: 'انتظار نهاية وردية يخاطر بتقدم تدهور دون مراجعة عليا.' },
    ],
  },
  'q-L04-031-11': {
    vignette: { en: 'Handover reads care plan aloud while next shift needs actions.', ar: 'يقرأ تسليم خطة رعاية بينما تحتاج وردية تالية أفعالاً.' },
    optionRationales: [
      { en: 'Complete notes do not transfer priorities like structured handover.', ar: 'ملاحظات كاملة لا تنقل أولويات كتسليم منظم.' },
      { en: 'Correct — summarise situation, background, assessment and recommended actions.', ar: 'صحيح — لخص موقفاً وخلفية وتقييماً وأفعالاً موصى بها.' },
      { en: 'Completed tasks alone omit current risks and next actions.', ar: 'مهام منجزة وحدها تحذف مخاطر حالية وأفعالاً تالية.' },
      { en: 'Full history buries what next shift must act on.', ar: 'تاريخ كامل يدفن ما يجب أن تفعله وردية تالية.' },
    ],
  },
  'q-L04-031-12': {
    vignette: { en: 'A junior nurse fears waking the doctor during night shift.', ar: 'تخشى ممرضة مبتدئة إيقاظ طبيب أثناء وردية ليل.' },
    optionRationales: [
      { en: 'Waiting until morning endangers patient needing timely escalation tonight.', ar: 'انتظار صباح يعرض مريضاً يحتاج تصعيداً الليلة لخطر.' },
      { en: 'Taking over prevents learning and may delay familiar nurse call.', ar: 'الاستيلاء يمنع تعلماً وقد يؤخر اتصال ممرضة عارفة.' },
      { en: 'Correct — rehearse SBAR content and confirm escalation policy together.', ar: 'صحيح — تدرب على محتوى SBAR وأكد سياسة تصعيد معاً.' },
      { en: 'Documenting only leaves concern unacted on through the night.', ar: 'توثيق فقط يترك قلقاً دون فعل طوال ليل.' },
    ],
  },
  // quiz-NV-L04-032 — Documenting Assessment Findings Accurately — Practice Questions
  'q-L04-032-01': {
    vignette: { en: 'Notes describe a patient who refused turning due severe pain.', ar: 'تصف ملاحظات مريضاً رفض تقليباً بسبب ألم شديد.' },
    optionRationales: [
      { en: 'Correct — records behaviour and reported pain without judgement labels.', ar: 'صحيح — يسجل سلوكاً وألماً مبلغاً دون أحكام وصفية.' },
      { en: 'Difficult records nurse feeling, not verifiable patient behaviour.', ar: 'صعب يسجل شعور ممرضة لا سلوك مريض قابل تحقق.' },
      { en: 'Lazy is judgement that cannot be verified or acted on.', ar: 'كسول حكم لا يمكن التحقق منه أو التصرف بناءه.' },
      { en: 'Behaved badly is vague moral label, not objective finding.', ar: 'تصرف سيئاً وصف أخلاقي غامض لا نتيجة موضوعية.' },
    ],
  },
  'q-L04-032-02': {
    vignette: { en: 'A night clinician must continue care from notes alone.', ar: 'يجب أن يواصل طبيب ليل رعاية من ملاحظات وحدها.' },
    optionRationales: [
      { en: 'Memory aids fail colleagues who were absent during events.', ar: 'مساعدات ذاكرة تخذل زملاء غابوا أثناء أحداث.' },
      { en: 'Correct — write for a reader who was not present.', ar: 'صحيح — اكتب لقارئ لم يكن حاضراً وقتها.' },
      { en: 'Finance may audit records, but care continuity is purpose.', ar: 'قد تدقق مالية سجلات لكن استمرارية رعاية هي الهدف.' },
      { en: 'Family may read notes; primary audience is care team.', ar: 'قد تقرأ عائلة ملاحظات لكن جمهوراً رئيسياً فريق رعاية.' },
    ],
  },
  'q-L04-032-03': {
    vignette: { en: 'A dressing change happens during a very busy medication round.', ar: 'يحدث تغيير ضمادة أثناء جولة أدوية مزدحمة جداً.' },
    optionRationales: [
      { en: 'End-of-shift recall blurs times, values and sequence of care.', ar: 'تذكر نهاية وردية يطمس أوقاتاً وقيماً وتسلسل رعاية.' },
      { en: 'Next-morning writing is neither contemporaneous nor defensible record.', ar: 'كتابة صباح تالٍ ليست معاصرة ولا سجلاً قابل دفاع.' },
      { en: 'Correct — record care at the time it is given.', ar: 'صحيح — سجل رعاية في وقت تقديمها فعلياً.' },
      { en: 'Routine care also needs recording to show continuity delivered.', ar: 'رعاية روتينية تحتاج تسجيلاً أيضاً لإظهار استمرارية مقدمة.' },
    ],
  },
  'q-L04-032-04': {
    vignette: { en: 'A wrong observation value is written in the paper chart.', ar: 'تُكتب قيمة قياس خاطئة في مخطط ورقي.' },
    optionRationales: [
      { en: 'Erasing destroys audit trail showing what changed and when.', ar: 'المحو يدمر مسار تدقيق يظهر ما تغير ومتى.' },
      { en: 'Fluid cover-up hides the original entry like erasure does.', ar: 'سائل تصحيح يخفي قيداً أصلياً كالمحو تماماً.' },
      { en: 'Rewriting page removes contemporaneous record and invites suspicion.', ar: 'إعادة كتابة صفحة تزيل سجلاً معاصراً وتثير شكاً.' },
      { en: 'Correct — single line, correction, date, time and signature.', ar: 'صحيح — خط واحد وتصحيح وتاريخ ووقت وتوقيع.' },
    ],
  },
  'q-L04-032-05': {
    vignette: { en: 'Yesterday entry is copied forward before seeing patient today.', ar: 'يُنسخ قيد أمس قبل رؤية مريض اليوم.' },
    optionRationales: [
      { en: 'Correct — copying without reassessment records care possibly never given.', ar: 'صحيح — نسخ دون إعادة تقييم يسجل رعاية ربما لم تقدم.' },
      { en: 'Timed observations strengthen record and reveal trend direction clearly.', ar: 'قياسات مؤقتة تقوي سجلاً وتكشف اتجاهاً بوضوح.' },
      { en: 'Patient own words preserve subjective data accurately for team.', ar: 'كلمات مريض نفسه تحفظ بيانات ذاتية بدقة لفريق.' },
      { en: 'Naming information source supports credibility of recorded finding.', ar: 'تسمية مصدر معلومة تدعم مصداقية نتيجة مسجلة.' },
    ],
  },
  'q-L04-032-06': {
    vignette: { en: 'A patient refuses prescribed medicine after risks are explained.', ar: 'يرفض مريض دواء موصوفاً بعد شرح مخاطر.' },
    optionRationales: [
      { en: 'Refused alone hides understanding, explanation and team notification.', ar: 'رفض وحده يخفي فهماً وشرحاً وإبلاغ فريق.' },
      { en: 'Correct — record refusal, information given and who was informed.', ar: 'صحيح — سجل رفضاً ومعلومة مقدمة ومن أُبلغ.' },
      { en: 'Attitude judgement adds bias without showing informed refusal process.', ar: 'حكم موقف يضيف تحيزاً دون إظهار رفض مستنير.' },
      { en: 'Silence leaves team unaware and patient risk unmanaged.', ar: 'صمت يترك فريقاً غير عالم وخطر مريض دون إدارة.' },
    ],
  },
  'q-L04-032-07': {
    vignette: { en: 'A handwritten abbreviation could be misread as a number.', ar: 'قد يُقرأ اختصار مكتوب يدوياً كرقم خطأ.' },
    optionRationales: [
      { en: 'Standard pressure unit abbreviation is widely recognised and clear.', ar: 'اختصار وحدة ضغط قياسي معروف على نطاق واسع وواضح.' },
      { en: 'Millilitre abbreviation is standard, though doses need prescriber clarity.', ar: 'اختصار مليلتر قياسي رغم حاجة جرعات لوضوح واصف.' },
      { en: 'Correct — U for units can be misread, causing dosing errors.', ar: 'صحيح — U للوحدات قد تُقرأ خطأ وتسبب أخطاء جرعة.' },
      { en: 'Celsius abbreviation is standard temperature notation in charts.', ar: 'اختصار مئوية ترميز حرارة قياسي في مخططات.' },
    ],
  },
  'q-L04-032-08': {
    vignette: { en: 'Rising pulse is mentioned verbally but never entered in notes.', ar: 'يُذكر نبض صاعد شفهياً لكن لا يدخل ملاحظات أبداً.' },
    optionRationales: [
      { en: 'Unwritten findings remain clinically important despite missing documentation.', ar: 'نتائج غير مكتوبة تبقى مهمة سريرياً رغم غياب توثيق.' },
      { en: 'Missing record weakens legal protection rather than strengthening it.', ar: 'سجل غائب يضعف حماية قانونية لا يقويها أبداً.' },
      { en: 'Conciseness gained by omission sacrifices safety-critical information continuity.', ar: 'إيجاز مكتسب بحذف يضحي باستمرارية معلومة سلامة حرجة.' },
      { en: 'Correct — next clinician cannot see change was identified.', ar: 'صحيح — طبيب تالٍ لا يرى أن تغيراً حُدد.' },
    ],
  },
  'q-L04-032-09': {
    vignette: { en: 'Notes must show a change was noticed and acted upon.', ar: 'يجب أن تظهر ملاحظات أن تغيراً لوحظ وتُصرف بناءه.' },
    optionRationales: [
      { en: 'Correct — findings, escalation call with time, response received.', ar: 'صحيح — نتائج واتصال تصعيد بوقت واستجابة متلقاة.' },
      { en: 'Care plan shows intent, not action taken for change.', ar: 'خطة رعاية تظهر نية لا فعلاً متخذاً لتغير.' },
      { en: 'Medicine chart records administration, not escalation reasoning sequence.', ar: 'مخطط أدوية يسجل إعطاء لا تسلسل منطق تصعيد.' },
      { en: 'Doctor informed alone lacks finding, timing and response details.', ar: 'أُبلغ طبيب وحدها تفتقد نتيجة وتوقيتاً وتفاصيل استجابة.' },
    ],
  },
  'q-L04-032-10': {
    vignette: { en: 'At shift end, a scheduled observation was never actually taken.', ar: 'عند نهاية وردية قياس مجدول لم يؤخذ فعلياً.' },
    optionRationales: [
      { en: 'Plausible invented value is falsification and endangers later decisions.', ar: 'قيمة مخترعة معقولة تزوير ويعرض قرارات لاحقة لخطر.' },
      { en: 'Correct — record omission honestly and inform nurse in charge.', ar: 'صحيح — سجل إغفالاً بصدق وأبلغ ممرضة مسؤولة.' },
      { en: 'Blank chart hides gap instead of allowing it management.', ar: 'مخطط فارغ يخفي فجوة بدل السماح بإدارتها.' },
      { en: 'Colleague recording untaken value spreads falsification to another clinician.', ar: 'تسجيل زميل قيمة غير مأخوذة ينشر تزويراً لطبيب آخر.' },
    ],
  },
  'q-L04-032-11': {
    vignette: { en: 'Escalation is charted, but nobody recorded advice that followed.', ar: 'يُسجل تصعيد لكن لا أحد سجل نصيحة تلته.' },
    optionRationales: [
      { en: 'Address is administrative detail unrelated to escalation outcome record.', ar: 'عنوان تفصيل إداري لا علاقة له بسجل نتيجة تصعيد.' },
      { en: 'Break times do not show whether escalation produced care.', ar: 'أوقات راحة لا تظهر هل أنتج تصعيد رعاية.' },
      { en: 'Correct — advice received and its timing are missing elements.', ar: 'صحيح — نصيحة متلقاة وتوقيتها عنصران مفقودان هنا.' },
      { en: 'Ward temperature is irrelevant to response after escalation.', ar: 'حرارة عنبر لا صلة لها باستجابة بعد تصعيد.' },
    ],
  },
  'q-L04-032-12': {
    vignette: { en: 'After an incident, a manager wants notes altered to match form.', ar: 'بعد حادث يريد مدير تعديل ملاحظات لتوافق نموذجاً.' },
    optionRationales: [
      { en: 'Rewriting contemporaneous notes destroys record integrity after incident.', ar: 'إعادة كتابة ملاحظات معاصرة تدمر سلامة سجل بعد حادث.' },
      { en: 'Deleting original entry is falsification, however manager requests it.', ar: 'حذف قيد أصلي تزوير مهما طلب مدير ذلك.' },
      { en: 'Asking another nurse spreads falsification and accountability problems.', ar: 'طلب ممرضة أخرى ينشر تزويراً ومشاكل مساءلة.' },
      { en: 'Correct — refuse; add factual addendum if detail was missed.', ar: 'صحيح — ارفض وأضف ملحقاً واقعياً إن فات تفصيل.' },
    ],
  },
};
