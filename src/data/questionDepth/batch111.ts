/**
 * Phase 111 question depth, batch 111 — quiz-NV-L01-017 (Tanner’s Clinical Judgment Model), quiz-NV-L01-018 (Introducing the NCSBN Clinical Judgment Measurement Model), quiz-NV-L01-019 (Applying Theory and Clinical Judgment to Practice), quiz-NV-L01-020 (Healthcare Systems), quiz-NV-L01-021 (Levels of Care and the Continuum of Health Services), quiz-NV-L01-022 (Ethical Principles).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH111_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L01-017 — Tanner’s Clinical Judgment Model
  'q-L01-017-01': {
    vignette: { en: 'A nurse spots pallor, interprets bleeding, acts, then reviews later.', ar: 'تلاحظ ممرضة شحوباً، تفسر نزيفاً، تتصرف، ثم تراجع لاحقاً.' },
    optionRationales: [
      { en: 'Recording and reporting are tasks, not Tanner judgement aspects sequence.', ar: 'التسجيل والإبلاغ مهام، لا تسلسل جوانب حكم تانر.' },
      { en: 'Diagnosing and prescribing describe medical process, not Tanner nursing model.', ar: 'التشخيص والوصف يصفان عملية طبية، لا نموذج تانر التمريضي.' },
      { en: 'Correct — noticing, interpreting, responding and reflecting form Tanner clinical judgement cycle.', ar: 'صحيح — الملاحظة والتفسير والاستجابة والتأمل تشكل دورة حكم تانر السريري.' },
      { en: 'Planning and delegating are management actions outside Tanner four aspects.', ar: 'التخطيط والتفويض أفعال إدارة خارج جوانب تانر الأربعة.' },
    ],
  },
  'q-L01-017-02': {
    vignette: { en: 'Two nurses see same patient; only one notices subtle confusion.', ar: 'ترى ممرضتان المريض نفسه؛ واحدة فقط تلاحظ ارتباكاً خفياً.' },
    optionRationales: [
      { en: 'Age informs risk but alone does not determine what is noticed.', ar: 'العمر يفيد الخطر لكنه وحده لا يحدد ما يُلاحظ.' },
      { en: 'Alarms help, yet noticing begins before monitors announce change.', ar: 'الإنذارات تساعد، لكن الملاحظة تبدأ قبل إعلان الأجهزة التغيير.' },
      { en: 'Orders direct tasks; they do not create perceptual readiness.', ar: 'الأوامر توجه مهام؛ لا تخلق استعداداً إدراكياً.' },
      { en: 'Correct — knowledge, expectations and context shape what nurse is prepared to see.', ar: 'صحيح — المعرفة والتوقعات والسياق تشكل ما تستعد الممرضة لرؤيته.' },
    ],
  },
  'q-L01-017-03': {
    vignette: { en: 'Handover calls patient anxious; breathing rate keeps rising steadily.', ar: 'يسمي التسليم مريضاً قلقاً؛ ومعدل تنفسه يرتفع بثبات.' },
    optionRationales: [
      { en: 'Correct — expectation bias may misread deterioration as anxiety and delay escalation.', ar: 'صحيح — انحياز التوقع قد يسيء قراءة التدهور كقلق ويؤخر التصعيد.' },
      { en: 'Rising respiratory rate always deserves reassessment, never dismissal as safe.', ar: 'معدل تنفس مرتفع يستحق إعادة تقييم دائماً، لا رفضاً كآمن.' },
      { en: 'Assuming anxiety will not calm a patient who is deteriorating.', ar: 'افتراض القلق لن يهدئ مريضاً يتدهور.' },
      { en: 'Labels close alternative explanations and therefore worsen, not improve, care.', ar: 'التسميات تغلق تفسيرات بديلة فتسوئ الرعاية لا تحسنها.' },
    ],
  },
  'q-L01-017-04': {
    vignette: { en: 'A new rash appears after a medicine is started.', ar: 'يظهر طفح جديد بعد بدء دواء.' },
    optionRationales: [
      { en: 'Shift timing does not interpret whether rash signals dangerous reaction.', ar: 'توقيت المناوبة لا يفسر هل يشير الطفح لتفاعل خطير.' },
      { en: 'Other patients findings cannot explain this patient new rash.', ar: 'نتائج مرضى آخرين لا تفسر طفح هذا المريض الجديد.' },
      { en: 'Correct — ask whether it fits, alternatives exist, and worst likely cause.', ar: 'صحيح — اسأل هل يناسب، توجد بدائل، وما أسوأ سبب محتمل.' },
      { en: 'Policy guides response after interpretation; it does not replace reasoning.', ar: 'السياسة توجه الاستجابة بعد التفسير؛ لا تحل محل التفكير.' },
    ],
  },
  'q-L01-017-05': {
    vignette: { en: 'Mid-procedure, nurse changes approach because patient pain escalates.', ar: 'أثناء إجراء، تغير ممرضة نهجها لأن ألم المريض يتصاعد.' },
    optionRationales: [
      { en: 'Reading policy at home afterwards is reflection on action territory.', ar: 'قراءة سياسة في المنزل بعدها مجال تأمل بعد الفعل.' },
      { en: 'A report after shift reviews past, not adjusts present care.', ar: 'تقرير بعد مناوبة يراجع ماضياً، لا يعدل رعاية حاضرة.' },
      { en: 'A lecture builds knowledge but is not in-action adjustment.', ar: 'محاضرة تبني معرفة لكنها ليست تعديلاً أثناء الفعل.' },
      { en: 'Correct — adjusting while working when plan fails is reflection in action.', ar: 'صحيح — التعديل أثناء العمل عندما تفشل خطة هو تأمل أثناء الفعل.' },
    ],
  },
  'q-L01-017-06': {
    vignette: { en: 'Same triage mistake repeats across years of busy shifts.', ar: 'يتكرر خطأ فرز نفسه عبر سنوات مناوبات مزدحمة.' },
    optionRationales: [
      { en: 'More rules without reviewing reasoning only harden existing habits.', ar: 'قواعد أكثر دون مراجعة تفكير تصلب عادات موجودة فقط.' },
      { en: 'Correct — missing reflection on action lets experience consolidate error, not skill.', ar: 'صحيح — غياب تأمل بعد الفعل يجعل الخبرة ترسخ خطأً، لا مهارة.' },
      { en: 'A larger team may help workload but not individual learning.', ar: 'فريق أكبر قد يساعد عبء عمل لا تعلماً فردياً.' },
      { en: 'Longer shifts increase fatigue and make repeated misjudgement likelier.', ar: 'مناوبات أطول تزيد تعباً وتجعل سوء حكم متكرراً أرجح.' },
    ],
  },
  'q-L01-017-07': {
    vignette: { en: 'One observation is mildly abnormal; patient بخلاف ذلك looks stable.', ar: 'مراقبة واحدة غير طبيعية قليلاً؛ المريض يبدو مستقراً بخلاف ذلك.' },
    optionRationales: [
      { en: 'Correct — recheck and monitor within defined timeframe is proportionate response here.', ar: 'صحيح — إعادة فحص ومراقبة ضمن إطار زمني محدد استجابة متناسبة هنا.' },
      { en: 'Ignoring abnormality risks missing early deterioration trend entirely today.', ar: 'تجاهل شذوذ يخاطر بفوات اتجاه تدهور مبكر كلياً اليوم.' },
      { en: 'Cardiac arrest call is grossly disproportionate for stable mild abnormality.', ar: 'نداء توقف قلب غير متناسب بشدة لشذوذ خفيف مستقر.' },
      { en: 'Discharge abandons monitoring a finding not yet explained safely.', ar: 'الخروج يهجر مراقبة نتيجة لم تُفسر بأمان بعد.' },
    ],
  },
  'q-L01-017-08': {
    vignette: { en: 'An expert acts quickly; junior cannot follow her reasoning.', ar: 'تتصرف خبيرة بسرعة؛ لا تستطيع مبتدئة تتبع تفكيرها.' },
    optionRationales: [
      { en: 'Excluding novices prevents learning and safe team challenge entirely.', ar: 'استبعاد مبتدئات يمنع تعلماً وتحدي فريق آمناً كلياً.' },
      { en: 'Recoverable reasoning increases accountable documentation, not avoidance of it.', ar: 'تفكير قابل للاسترجاع يزيد توثيقاً مسؤولاً، لا تجنبه.' },
      { en: 'Correct — shared reasoning lets team follow, check and act together.', ar: 'صحيح — تفكير مشترك يتيح لفريق تتبعاً وفحصاً وفعلاً معاً.' },
      { en: 'Patients retain right to question decisions affecting their care.', ar: 'يحتفظ مرضى بحق مساءلة قرارات تؤثر في رعايتهم.' },
    ],
  },
  'q-L01-017-09': {
    vignette: { en: 'Interruptions pull a nurse away during busy medication round.', ar: 'مقاطعات تبعد ممرضة أثناء جولة أدوية مزدحمة.' },
    optionRationales: [
      { en: 'Skipping breaks worsens fatigue and noticing across whole shift.', ar: 'تخطي استراحات يفاقم تعباً وملاحظة عبر مناوبة كاملة.' },
      { en: 'Handover may be confidently wrong and needs fresh verification.', ar: 'قد يكون تسليم خاطئاً بثقة ويحتاج تحققاً جديداً.' },
      { en: 'Skipping observations removes data noticing depends upon for safety.', ar: 'تخطي مراقبات يزيل بيانات تعتمد عليها ملاحظة للسلامة.' },
      { en: 'Correct — deliberate measurement resists bias and interruption better than impression.', ar: 'صحيح — قياس متعمد يقاوم انحيازاً ومقاطعة أفضل من انطباع.' },
    ],
  },
  'q-L01-017-10': {
    vignette: { en: 'Review shows data were right but meaning was wrong.', ar: 'تظهر مراجعة بيانات صحيحة لكن معنى خاطئاً.' },
    optionRationales: [
      { en: 'Discharge speed is unrelated to locating where judgement failed.', ar: 'سرعة خروج لا علاقة لها بتحديد أين فشل حكم.' },
      { en: 'Correct — separating steps exposes whether error began in data or meaning.', ar: 'صحيح — فصل خطوات يكشف هل بدأ خطأ في بيانات أو معنى.' },
      { en: 'Escalation may still be needed once interpretation is corrected.', ar: 'قد يظل تصعيد مطلوباً بعد تصحيح تفسير.' },
      { en: 'Assessment tools supply data; separation clarifies reasoning about it.', ar: 'أدوات تقييم تعطي بيانات؛ فصل يوضح تفكيراً حولها.' },
    ],
  },
  'q-L01-017-11': {
    vignette: { en: 'During shift, deterioration forces nurse to change plan immediately.', ar: 'أثناء مناوبة، يجبر تدهور ممرضة على تغيير خطة فوراً.' },
    optionRationales: [
      { en: 'Correct — changing course while working is reflection in action itself.', ar: 'صحيح — تغيير مسار أثناء عمل هو تأمل أثناء فعل نفسه.' },
      { en: 'Reflection on action happens after event, reviewing what occurred.', ar: 'تأمل بعد فعل يحدث بعد حدث، مراجعاً ما وقع.' },
      { en: 'Noticing started process, but changing plan goes beyond noticing.', ar: 'ملاحظة بدأت عملية، لكن تغيير خطة يتجاوز ملاحظة.' },
      { en: 'Interpretation informed change, yet adjustment itself is reflective response.', ar: 'تفسير أفاد تغييراً، لكن تعديل نفسه استجابة تأملية.' },
    ],
  },
  'q-L01-017-12': {
    vignette: { en: 'After difficult event, team debriefs without assigning blame.', ar: 'بعد حدث صعب، يناقش فريق دون إسناد لوم.' },
    optionRationales: [
      { en: 'Blame produces avoidance and hides reasoning needing examination openly.', ar: 'لوم ينتج تجنباً ويخفي تفكيراً يحتاج فحصاً علنياً.' },
      { en: 'Correct — asking what was noticed, interpreted, and done differently supports reflection.', ar: 'صحيح — سؤال ما لوحظ وفُسر ويُفعل مختلفاً يدعم تأملاً.' },
      { en: 'Avoiding patient prevents learning and may compromise future care.', ar: 'تجنب مريض يمنع تعلماً وقد يضر رعاية مستقبلية.' },
      { en: 'Ward busyness may contribute, but alone teaches no specific change.', ar: 'انشغال جناح قد يساهم، لكنه وحده لا يعلم تغييراً محدداً.' },
    ],
  },
  // quiz-NV-L01-018 — Introducing the NCSBN Clinical Judgment Measurement Model
  'q-L01-018-01': {
    vignette: { en: 'Exam questions present unfolding cases rather than recall lists.', ar: 'تقدم أسئلة امتحان حالات متطورة بدلاً من قوائم استرجاع.' },
    optionRationales: [
      { en: 'Years served do not show judgement quality in a case.', ar: 'سنوات خدمة لا تظهر جودة حكم في حالة.' },
      { en: 'Memorised facts alone cannot capture decisions under uncertainty.', ar: 'حقائق محفوظة وحدها لا تلتقط قرارات تحت عدم يقين.' },
      { en: 'Manual dexterity is psychomotor skill, not cognitive judgement measurement.', ar: 'مهارة يدوية مهارة حركية، لا قياس حكم معرفي.' },
      { en: 'Correct — clinical judgement through cognitive skills is what model measures.', ar: 'صحيح — حكم سريري عبر مهارات معرفية هو ما يقيسه نموذج.' },
    ],
  },
  'q-L01-018-02': {
    vignette: { en: 'A case opens with several findings needing sorting first.', ar: 'تفتح حالة بعدة نتائج تحتاج فرزاً أولاً.' },
    optionRationales: [
      { en: 'Evaluating outcomes comes last, after action and patient response.', ar: 'تقييم نتائج يأتي أخيراً، بعد فعل واستجابة مريض.' },
      { en: 'Taking action before recognising cues reverses model sequence dangerously.', ar: 'فعل قبل تعرف إشارات يعكس تسلسل نموذج بخطر.' },
      { en: 'Correct — recognising cues is first skill, selecting significant findings from data.', ar: 'صحيح — تعرف إشارات مهارة أولى، اختيار نتائج مهمة من بيانات.' },
      { en: 'Generating solutions follows analysis and prioritising hypotheses, not opening.', ar: 'توليد حلول يتبع تحليلاً وترتيب فرضيات، لا افتتاحاً.' },
    ],
  },
  'q-L01-018-03': {
    vignette: { en: 'Nurse wonders whether breathlessness means fluid or infection.', ar: 'تتساءل ممرضة هل ضيق تنفس يعني سائلاً أو عدوى.' },
    optionRationales: [
      { en: 'Correct — a hypothesis is possible explanation nurse then tests against cues.', ar: 'صحيح — فرضية تفسير محتمل تختبره ممرضة مقابل إشارات.' },
      { en: 'Confirmed diagnosis ends testing; hypothesis remains provisional explanation.', ar: 'تشخيص مؤكد ينهي اختباراً؛ فرضية تظل تفسيراً مؤقتاً.' },
      { en: 'A task is action, not an explanation being tested.', ar: 'مهمة فعل، لا تفسير يُختبر.' },
      { en: 'Policy guides practice; it does not explain patient findings.', ar: 'سياسة توجه ممارسة؛ لا تفسر نتائج مريض.' },
    ],
  },
  'q-L01-018-04': {
    vignette: { en: 'Postoperative patient suddenly becomes breathless and tachycardic today.', ar: 'يصبح مريض بعد عملية فجأة ضيق تنفس وسريع نبض اليوم.' },
    optionRationales: [
      { en: 'Correct — pulmonary embolism is dangerous plausible cause to assess first.', ar: 'صحيح — انصمام رئوي سبب خطير محتمل يُقيّم أولاً.' },
      { en: 'Anxiety is possible, but assuming it could miss embolism fatally.', ar: 'قلق محتمل، لكن افتراضه قد يفوت انصماماً قاتلاً.' },
      { en: 'Mild atelectasis is less urgent than excluding pulmonary embolism.', ar: 'انخماص خفيف أقل إلحاحاً من استبعاد انصمام رئوي.' },
      { en: 'Dressing discomfort does not explain sudden breathlessness pattern adequately.', ar: 'انزعاج ضمادة لا يفسر نمط ضيق تنفس مفاجئ كفاية.' },
    ],
  },
  'q-L01-018-05': {
    vignette: { en: 'Question stem asks what nurse should do first now.', ar: 'يسأل نص سؤال ما يجب أن تفعله ممرضة أولاً الآن.' },
    optionRationales: [
      { en: 'Analysing cues links findings, earlier than choosing first action.', ar: 'تحليل إشارات يربط نتائج، أبكر من اختيار فعل أول.' },
      { en: 'Recognising cues selects findings before deciding what to do.', ar: 'تعرف إشارات يختار نتائج قبل قرار ما يُفعل.' },
      { en: 'Correct — first-action wording tests take action skill in model sequence.', ar: 'صحيح — صياغة فعل أول تختبر مهارة اتخاذ فعل في تسلسل نموذج.' },
      { en: 'Evaluating outcomes checks response after intervention already happened.', ar: 'تقييم نتائج يفحص استجابة بعد حدوث تدخل.' },
    ],
  },
  'q-L01-018-06': {
    vignette: { en: 'Students sort findings into urgent and background information piles.', ar: 'يفرز طلاب نتائج لأكوام معلومات عاجلة وخلفية.' },
    optionRationales: [
      { en: 'Correct — which finding needs immediate follow-up tests cue recognition directly.', ar: 'صحيح — أي نتيجة تحتاج متابعة فورية تختبر تعرف إشارات مباشرة.' },
      { en: 'Pathophysiology asks mechanism knowledge, not selecting significant cue.', ar: 'فيزيولوجيا مرض تسأل معرفة آلية، لا اختيار إشارة مهمة.' },
      { en: 'Action question belongs later, after cues analysed and prioritised.', ar: 'سؤال فعل ينتمي لاحقاً، بعد تحليل إشارات وترتيبها.' },
      { en: 'Evaluation question asks response comparison after plan implemented.', ar: 'سؤال تقييم يسأل مقارنة استجابة بعد تنفيذ خطة.' },
    ],
  },
  'q-L01-018-07': {
    vignette: { en: 'Missed cue leads team treating wrong problem all shift.', ar: 'إشارة فائتة تقود فريقاً لعلاج مشكلة خاطئة كل مناوبة.' },
    optionRationales: [
      { en: 'Early failure is hardest because every later step inherits it.', ar: 'فشل مبكر أصعب لأن كل خطوة لاحقة ترثه.' },
      { en: 'Correct — later steps build on early cue, so all become unreliable.', ar: 'صحيح — خطوات لاحقة تبنى على إشارة مبكرة، فتصبح كلها غير موثوقة.' },
      { en: 'Documentation suffers too, but patient problem itself is missed.', ar: 'توثيق يعاني أيضاً، لكن مشكلة مريض نفسها تفوت.' },
      { en: 'Wrong problem treated can cause serious delay and harm.', ar: 'علاج مشكلة خاطئة قد يسبب تأخيراً وضرراً خطيرين.' },
    ],
  },
  'q-L01-018-08': {
    vignette: { en: 'Three explanations compete; one is likely, another lethal.', ar: 'تتنافس ثلاثة تفسيرات؛ واحد مرجح وآخر قاتل.' },
    optionRationales: [
      { en: 'Ignoring unlikely causes is unsafe when one could kill.', ar: 'تجاهل أسباب غير مرجحة غير آمن عندما قد يقتل واحد.' },
      { en: 'Listing causes is generating hypotheses, not yet prioritising them.', ar: 'سرد أسباب توليد فرضيات، لا ترتيبها بعد.' },
      { en: 'First idea may be anchoring bias rather than reasoned priority.', ar: 'فكرة أولى قد تكون انحياز تثبيت لا أولوية مبررة.' },
      { en: 'Correct — prioritising weighs likelihood and urgency, danger setting order.', ar: 'صحيح — ترتيب يزن احتمالاً وإلحاحاً، وخطر يحدد نظاماً.' },
    ],
  },
  'q-L01-018-09': {
    vignette: { en: 'Nurse reaches for intervention before understanding abnormal finding meaning.', ar: 'تصل ممرضة لتدخل قبل فهم معنى نتيجة غير طبيعية.' },
    optionRationales: [
      { en: 'Calling help when unsure supports safe judgement, not reversal.', ar: 'طلب مساعدة عند عدم يقين يدعم حكماً آمناً، لا عكساً.' },
      { en: 'Reassessment after intervention is evaluating outcomes, correct sequence end.', ar: 'إعادة تقييم بعد تدخل تقييم نتائج، نهاية تسلسل صحيحة.' },
      { en: 'Documenting findings records cues without reversing thinking order.', ar: 'توثيق نتائج يسجل إشارات دون عكس نظام تفكير.' },
      { en: 'Correct — choosing intervention before analysing cue reverses model sequence.', ar: 'صحيح — اختيار تدخل قبل تحليل إشارة يعكس تسلسل نموذج.' },
    ],
  },
  'q-L01-018-10': {
    vignette: { en: 'After intervention, breathing eases less than nurse expected.', ar: 'بعد تدخل، يخف تنفس أقل مما توقعت ممرضة.' },
    optionRationales: [
      { en: 'New care plan may follow evaluation, but is not evaluation.', ar: 'خطة رعاية جديدة قد تتبع تقييماً، لكنها ليست تقييماً.' },
      { en: 'Correct — comparing response with expected result is evaluating outcomes.', ar: 'صحيح — مقارنة استجابة بنتيجة متوقعة هي تقييم نتائج.' },
      { en: 'Repeating same action without comparison ignores inadequate response.', ar: 'تكرار فعل نفسه دون مقارنة يتجاهل استجابة غير كافية.' },
      { en: 'Waiting next shift delays recognising plan is not working.', ar: 'انتظار مناوبة تالية يؤخر إدراك خطة لا تعمل.' },
    ],
  },
  'q-L01-018-11': {
    vignette: { en: 'Teacher distinguishes measurement framework from nursing theory itself.', ar: 'تميز معلمة إطار قياس من نظرية تمريض نفسها.' },
    optionRationales: [
      { en: 'Model describes judgement steps; theory still structures nursing knowledge.', ar: 'نموذج يصف خطوات حكم؛ نظرية ما زالت تنظم معرفة تمريض.' },
      { en: 'Correct — it is measurement framework describing observable thinking steps clearly.', ar: 'صحيح — إنه إطار قياس يصف خطوات تفكير قابلة للملاحظة بوضوح.' },
      { en: 'Same thinking steps operate at bedside, not exams only.', ar: 'خطوات تفكير نفسها تعمل بجانب سرير، لا امتحانات فقط.' },
      { en: 'Experience is included in model context, not ignored by it.', ar: 'خبرة مشمولة في سياق نموذج، لا يتجاهلها.' },
    ],
  },
  'q-L01-018-12': {
    vignette: { en: 'Nurse checks reassuring explanation before dangerous one today.', ar: 'تفحص ممرضة تفسيراً مطمئناً قبل خطير اليوم.' },
    optionRationales: [
      { en: 'Checking explanations is right; order chosen was wrong.', ar: 'فحص تفسيرات صواب؛ نظام مختار كان خاطئاً.' },
      { en: 'Several hypotheses protect against premature closure on one idea.', ar: 'فرضيات عدة تحمي من إغلاق مبكر على فكرة واحدة.' },
      { en: 'Correct — comfortable hypothesis was prioritised over dangerous one needing exclusion.', ar: 'صحيح — فُضلت فرضية مريحة على خطيرة تحتاج استبعاداً.' },
      { en: 'Immediate action without prioritising could still miss lethal cause.', ar: 'فعل فوري دون ترتيب قد يفوت سبباً قاتلاً.' },
    ],
  },
  // quiz-NV-L01-019 — Applying Theory and Clinical Judgment to Practice
  'q-L01-019-01': {
    vignette: { en: 'Discharge planning asks what patient can manage at home.', ar: 'يسأل تخطيط خروج ما يستطيع مريض تدبره في منزل.' },
    optionRationales: [
      { en: 'Correct — Orem self-care deficit compares capacity, demand and support needed.', ar: 'صحيح — عجز رعاية ذاتية عند أوريم يقارن قدرة وطلباً ودعماً مطلوباً.' },
      { en: 'Nightingale environment matters, but home self-care gap is central.', ar: 'بيئة نايتنجيل مهمة، لكن فجوة رعاية ذاتية منزلية محورية.' },
      { en: 'Benner describes nurse development, not patient discharge capability planning.', ar: 'بينر تصف تطور ممرضة، لا تخطيط قدرة خروج مريض.' },
      { en: 'NCSBN model measures judgement steps, not structures discharge support plan.', ar: 'نموذج مجلس يقيس خطوات حكم، لا ينظم خطة دعم خروج.' },
    ],
  },
  'q-L01-019-02': {
    vignette: { en: 'Postoperative patient stops asking for pain relief suddenly today.', ar: 'يتوقف مريض بعد عملية عن طلب مسكن ألم فجأة اليوم.' },
    optionRationales: [
      { en: 'Correct — silence is cue to assess pain, fear, depression or stoicism.', ar: 'صحيح — صمت إشارة لتقييم ألم أو خوف أو اكتئاب أو تحمل.' },
      { en: 'Stopped requests do not prove pain resolved; ask directly.', ar: 'توقف طلبات لا يثبت زوال ألم؛ اسأل مباشرة.' },
      { en: 'Good coping is possible, but assuming it risks untreated pain.', ar: 'تكيف جيد محتمل، لكن افتراضه يخاطر بألم غير معالج.' },
      { en: 'Discharge decision needs mobility and safety, not silence alone.', ar: 'قرار خروج يحتاج حركة وسلامة، لا صمتاً وحده.' },
    ],
  },
  'q-L01-019-03': {
    vignette: { en: 'After hip replacement, patient must mobilise safely with physiotherapy.', ar: 'بعد استبدال ورك، يجب أن يتحرك مريض بأمان مع علاج طبيعي.' },
    optionRationales: [
      { en: 'Home decoration can wait; mobility prevents serious postoperative complications.', ar: 'زينة منزل تنتظر؛ حركة تمنع مضاعفات خطيرة بعد عملية.' },
      { en: 'Correct — pain control allowing safe mobility comes first after hip replacement.', ar: 'صحيح — ضبط ألم يتيح حركة آمنة يأتي أولاً بعد استبدال ورك.' },
      { en: 'Financial planning matters later, not before safe early mobilisation.', ar: 'تخطيط مالي يهم لاحقاً، لا قبل تحريك مبكر آمن.' },
      { en: 'Career goals are distant beside thromboembolism and pressure injury prevention.', ar: 'أهداف مهنية بعيدة بجانب منع انصمام وإصابة ضغط.' },
    ],
  },
  'q-L01-019-04': {
    vignette: { en: 'Fear of falling keeps patient in bed despite healing.', ar: 'خوف سقوط يبقي مريضاً في سرير رغم شفاء.' },
    optionRationales: [
      { en: 'Psychosocial needs affect mobilisation now, not only at discharge.', ar: 'احتياجات نفسية اجتماعية تؤثر تحريكاً الآن، لا عند خروج فقط.' },
      { en: 'Physical and psychosocial needs interact; neither simply outranks always.', ar: 'احتياجات جسدية ونفسية اجتماعية تتفاعل؛ لا تتفوق واحدة دائماً.' },
      { en: 'Correct — fear prevents mobilisation, delaying physical recovery, so address parallel.', ar: 'صحيح — خوف يمنع تحريكاً مؤخراً تعافياً جسدياً، فعالجه بالتوازي.' },
      { en: 'Fear often persists and strengthens avoidance without planned support.', ar: 'خوف غالباً يستمر ويقوي تجنباً دون دعم مخطط.' },
    ],
  },
  'q-L01-019-05': {
    vignette: { en: 'Pain eases, yet patient still will not walk today.', ar: 'يخف ألم، لكن مريضاً ما زال لن يمشي اليوم.' },
    optionRationales: [
      { en: 'Correct — goal remains mobility; plan needs revision for another barrier.', ar: 'صحيح — هدف يبقى حركة؛ خطة تحتاج مراجعة لحاجز آخر.' },
      { en: 'Mobility goal was right; fear or weakness now blocks it.', ar: 'هدف حركة كان صواباً؛ خوف أو ضعف يعيقه الآن.' },
      { en: 'Labelling non-compliance blames patient instead of finding barrier.', ar: 'وصم عدم امتثال يلوم مريضاً بدلاً من إيجاد حاجز.' },
      { en: 'Unchanged mobility means plan is failing despite better pain.', ar: 'حركة دون تغيير تعني خطة تفشل رغم ألم أفضل.' },
    ],
  },
  'q-L01-019-06': {
    vignette: { en: 'Team celebrates targets; patient remains terrified about going home.', ar: 'يحتفل فريق بأهداف؛ يبقى مريض مرعوباً من عودة منزل.' },
    optionRationales: [
      { en: 'Correct — plan satisfying team but frightening patient has not succeeded.', ar: 'صحيح — خطة ترضي فريقاً لكن تخيف مريضاً لم تنجح.' },
      { en: 'Patient view complements clinical judgement, not replaces it entirely.', ar: 'رأي مريض يكمل حكماً سريرياً، لا يحل محله كلياً.' },
      { en: 'Outcome measures still matter alongside patient experience of care.', ar: 'مقاييس نتائج ما زالت مهمة بجانب تجربة مريض رعاية.' },
      { en: 'Patient view prevents failure at home, not only complaints handling.', ar: 'رأي مريض يمنع فشلاً منزلياً، لا معالجة شكاوى فقط.' },
    ],
  },
  'q-L01-019-07': {
    vignette: { en: 'Discharge tasks are listed, but nobody owns follow-up calls.', ar: 'مهام خروج مسردة، لكن لا أحد يملك مكالمات متابعة.' },
    optionRationales: [
      { en: 'Early writing helps planning; ownership failure breaks execution later.', ar: 'كتابة مبكرة تساعد تخطيطاً؛ فشل ملكية يكسر تنفيذاً لاحقاً.' },
      { en: 'Correct — no named owner means actions drift and plan fails.', ar: 'صحيح — غياب مالك مسمى يعني مهام تنجرف وخطة تفشل.' },
      { en: 'Family inclusion usually supports discharge when patient consents appropriately.', ar: 'إشراك عائلة يدعم خروجاً عادة عندما يوافق مريض مناسباً.' },
      { en: 'Many goals can overwhelm, but unowned actions fail most often.', ar: 'أهداف كثيرة قد ترهق، لكن مهام بلا مالك تفشل غالباً.' },
    ],
  },
  'q-L01-019-08': {
    vignette: { en: 'Framework, judgement and evaluation are combined in one episode.', ar: 'يجمع إطار وحكم وتقييم في حلقة واحدة.' },
    optionRationales: [
      { en: 'Documentation records integration; alone it does not create it.', ar: 'توثيق يسجل تكاملاً؛ وحده لا يخلقه.' },
      { en: 'Theory alone structures view but cannot interpret changing cues.', ar: 'نظرية وحدها تنظم رؤية لكن لا تفسر إشارات متغيرة.' },
      { en: 'Judgement alone lacks framework structure and evaluation learning loop.', ar: 'حكم وحده يفتقد بنية إطار وحلقة تعلم تقييم.' },
      { en: 'Correct — framework structures, judgement interprets, evaluation closes learning loop together.', ar: 'صحيح — إطار ينظم، حكم يفسر، تقييم يغلق حلقة تعلم معاً.' },
    ],
  },
  'q-L01-019-09': {
    vignette: { en: 'Patient says fine, yet grips bedrail and refuses standing.', ar: 'يقول مريض إنه بخير، لكن يمسك حاجز سرير ويرفض وقوفاً.' },
    optionRationales: [
      { en: 'Ignoring both words and behaviour misses clear distress cue.', ar: 'تجاهل كلمات وسلوك يفوت إشارة ضيق واضحة.' },
      { en: 'Words alone contradict behaviour and may hide fear or pain.', ar: 'كلمات وحدها تناقض سلوكاً وقد تخفي خوفاً أو ألماً.' },
      { en: 'Correct — behaviour is data; act on refusal and explore its reason.', ar: 'صحيح — سلوك بيانات؛ تصرف بناءً على رفض واستكشف سببه.' },
      { en: 'Family opinion supplements, but patient behaviour is primary cue.', ar: 'رأي عائلة يكمل، لكن سلوك مريض إشارة أولية.' },
    ],
  },
  'q-L01-019-10': {
    vignette: { en: 'Episode ends; next team needs continuity beyond task list.', ar: 'تنتهي حلقة؛ يحتاج فريق تالٍ استمرارية بعد قائمة مهام.' },
    optionRationales: [
      { en: 'Correct — outcomes, changes and remaining needs guide next team continuation.', ar: 'صحيح — نتائج وتغيرات واحتياجات متبقية توجه استمرار فريق تالٍ.' },
      { en: 'Tasks completed do not show whether goals were achieved.', ar: 'مهام مكتملة لا تظهر هل تحققت أهداف.' },
      { en: 'Discharge date alone tells next team almost nothing clinically.', ar: 'تاريخ خروج وحده لا يخبر فريقاً تالياً شيئاً سريرياً تقريباً.' },
      { en: 'Good outcomes still need recording for continuity and learning.', ar: 'نتائج جيدة ما زالت تحتاج تسجيلاً لاستمرارية وتعلم.' },
    ],
  },
  'q-L01-019-11': {
    vignette: { en: 'Referrals, equipment and visits must align before discharge day.', ar: 'يجب أن تتوافق إحالات ومعدات وزيارات قبل يوم خروج.' },
    optionRationales: [
      { en: 'Coordination is clinical because unarranged care never reaches patient.', ar: 'تنسيق سريري لأن رعاية غير مرتبة لا تصل مريضاً أبداً.' },
      { en: 'Correct — coordination determines whether clinical plan actually happens for patient.', ar: 'صحيح — تنسيق يحدد هل تحدث خطة سريرية فعلاً لمريض.' },
      { en: 'It complements assessment by turning findings into arranged actions.', ar: 'يكمل تقييماً بتحويل نتائج لأفعال مرتبة.' },
      { en: 'Managers help, but bedside nurse coordination remains clinical responsibility.', ar: 'مديرون يساعدون، لكن تنسيق ممرضة سرير يبقى مسؤولية سريرية.' },
    ],
  },
  'q-L01-019-12': {
    vignette: { en: 'Nurse states framework before presenting assessment to team.', ar: 'تذكر ممرضة إطاراً قبل عرض تقييم على فريق.' },
    optionRationales: [
      { en: 'Explicit framework may lengthen explanation while improving reasoning clarity.', ar: 'إطار صريح قد يطيل شرحاً بينما يحسن وضوح تفكير.' },
      { en: 'Law does not generally mandate choosing one nursing framework.', ar: 'قانون لا يفرض عموماً اختيار إطار تمريض واحد.' },
      { en: 'Framework organises clinical knowledge; it never replaces it.', ar: 'إطار ينظم معرفة سريرية؛ لا يحل محلها أبداً.' },
      { en: 'Correct — reviewable assessment and reasoning let others challenge and continue.', ar: 'صحيح — تقييم وتفكير قابلان لمراجعة يتيحان لآخرين تحدياً واستمراراً.' },
    ],
  },
  // quiz-NV-L01-020 — Healthcare Systems
  'q-L01-020-01': {
    vignette: { en: 'A person with new cough first visits local clinic.', ar: 'يزور شخص بسعال جديد عيادة محلية أولاً.' },
    optionRationales: [
      { en: 'Correct — primary care is first contact, prevention and common problem management.', ar: 'صحيح — رعاية أولية اتصال أول ووقاية وتدبير مشكلات شائعة.' },
      { en: 'Tertiary care is specialised referral care, not first contact.', ar: 'رعاية ثالثية رعاية إحالة متخصصة، لا اتصال أول.' },
      { en: 'Quaternary care is ultra-specialised, beyond tertiary referral services.', ar: 'رعاية رابعية فائقة تخصص، بعد خدمات إحالة ثالثية.' },
      { en: 'Intensive care treats critical illness after referral, not first contact.', ar: 'عناية مركزة تعالج مرضاً حرجاً بعد إحالة، لا اتصالاً أول.' },
    ],
  },
  'q-L01-020-02': {
    vignette: { en: 'Patient travels regionally for complex cardiac surgery team care.', ar: 'يسافر مريض إقليمياً لرعاية فريق جراحة قلب معقدة.' },
    optionRationales: [
      { en: 'Primary care manages common problems and refers complex surgery.', ar: 'رعاية أولية تدبر مشكلات شائعة وتحيل جراحة معقدة.' },
      { en: 'Correct — cardiac surgery is tertiary, highly specialised regional team care.', ar: 'صحيح — جراحة قلب ثالثية، رعاية فريق إقليمي عالي تخصص.' },
      { en: 'Public health works population level, not individual cardiac operations.', ar: 'صحة عامة تعمل مستوى سكان، لا عمليات قلب فردية.' },
      { en: 'Community care supports home needs, not specialised cardiac surgery.', ar: 'رعاية مجتمع تدعم احتياجات منزل، لا جراحة قلب متخصصة.' },
    ],
  },
  'q-L01-020-03': {
    vignette: { en: 'Officials track outbreaks and immunisation coverage across a city.', ar: 'يتتبع مسؤولون تفشيات وتغطية تطعيم عبر مدينة.' },
    optionRationales: [
      { en: 'Individual surgery is clinical care, not population public health.', ar: 'جراحة فردية رعاية سريرية، لا صحة عامة سكانية.' },
      { en: 'Correct — surveillance, prevention and promotion at population level define public health.', ar: 'صحيح — مراقبة ووقاية وتعزيز مستوى سكان تعرف صحة عامة.' },
      { en: 'Billing finances services; it does not protect population health.', ar: 'فوترة تمول خدمات؛ لا تحمي صحة سكان.' },
      { en: 'Rostering organises staff shifts, not population health protection work.', ar: 'جدولة تنظم مناوبات طاقم، لا عمل حماية صحة سكان.' },
    ],
  },
  'q-L01-020-04': {
    vignette: { en: 'Patient delays prescribed medicine because price is paid personally.', ar: 'يؤخر مريض دواءً موصوفاً لأن سعراً يدفع شخصياً.' },
    optionRationales: [
      { en: 'Capitation pays per registered patient, not patient at counter.', ar: 'دفع فردي يدفع لكل مريض مسجل، لا مريضاً عند منضدة.' },
      { en: 'Tax funding pools public money before care is delivered.', ar: 'تمويل ضريبي يجمع مالاً عاماً قبل تقديم رعاية.' },
      { en: 'Social insurance pools contributions, reducing direct payment at care.', ar: 'تأمين اجتماعي يجمع اشتراكات مخفضاً دفعاً مباشراً عند رعاية.' },
      { en: 'Correct — out-of-pocket payment means patient pays directly at point of care.', ar: 'صحيح — دفع من جيب يعني مريضاً يدفع مباشرة عند رعاية.' },
    ],
  },
  'q-L01-020-05': {
    vignette: { en: 'Clinic receives payment for each registered person annually.', ar: 'تتلقى عيادة دفعاً لكل شخص مسجل سنوياً.' },
    optionRationales: [
      { en: 'Capitation does not reward prescribing larger drug volumes directly.', ar: 'دفع فردي لا يكافئ وصف أحجام أدوية أكبر مباشرة.' },
      { en: 'Procedure volume is fee-for-service incentive, opposite capitation logic.', ar: 'حجم إجراءات حافز أجر مقابل خدمة، عكس منطق دفع فردي.' },
      { en: 'Longer stays cost system; capitation rewards managing population health.', ar: 'إقامات أطول تكلف نظاماً؛ دفع فردي يكافئ تدبير صحة سكان.' },
      { en: 'Correct — registering and managing defined population is what capitation rewards.', ar: 'صحيح — تسجيل وتدبير سكان محددين هو ما يكافئه دفع فردي.' },
    ],
  },
  'q-L01-020-06': {
    vignette: { en: 'External reviewers inspect hospital against published quality standards.', ar: 'يفحص مراجعون خارجيون مستشفى مقابل معايير جودة منشورة.' },
    optionRationales: [
      { en: 'Insurance pays for care; accreditation reviews organisational quality standards.', ar: 'تأمين يدفع رعاية؛ اعتماد يراجع معايير جودة تنظيمية.' },
      { en: 'Licence belongs individual nurse, accreditation belongs organisation reviewed.', ar: 'ترخيص يخص ممرضة فردية، اعتماد يخص منظمة مراجعة.' },
      { en: 'Correct — external review against standards is accreditation of organisation.', ar: 'صحيح — مراجعة خارجية مقابل معايير اعتماد منظمة.' },
      { en: 'Discharge summary transfers patient information, not organisational quality judgement.', ar: 'ملخص خروج ينقل معلومات مريض، لا حكم جودة تنظيمية.' },
    ],
  },
  'q-L01-020-07': {
    vignette: { en: 'Staff fear blame, so near misses stay unreported locally.', ar: 'يخاف طاقم لوماً، فتبقى حوادث وشيكة غير مبلغة محلياً.' },
    optionRationales: [
      { en: 'Managers need reports, but frontline culture determines reporting happens.', ar: 'مديرون يحتاجون تقارير، لكن ثقافة خط أمامي تحدد حدوث إبلاغ.' },
      { en: 'Form design matters less than fear suppressing every report.', ar: 'تصميم نموذج يهم أقل من خوف يقمع كل تقرير.' },
      { en: 'Correct — safe culture lets incidents surface so patterns can be corrected.', ar: 'صحيح — ثقافة آمنة تتيح ظهور حوادث لتصحيح أنماط.' },
      { en: 'Reporting duties exist; culture determines whether staff actually use them.', ar: 'واجبات إبلاغ موجودة؛ ثقافة تحدد هل يستخدمها طاقم فعلاً.' },
    ],
  },
  'q-L01-020-08': {
    vignette: { en: 'Prescribed medicine stays uncollected because patient cannot afford it.', ar: 'يبقى دواء موصوف دون استلام لأن مريضاً لا يستطيع تحمله.' },
    optionRationales: [
      { en: 'Borrowing money shifts hardship and may still interrupt treatment.', ar: 'اقتراض مال ينقل ضائقة وقد يقاطع علاجاً.' },
      { en: 'Skipping doses risks relapse and is unsafe nursing advice.', ar: 'تخطي جرعات يخاطر بانتكاس ونصيحة تمريض غير آمنة.' },
      { en: 'Cost is clinical barrier because untreated illness returns worse.', ar: 'تكلفة حاجز سريري لأن مرضاً غير معالج يعود أسوأ.' },
      { en: 'Correct — finding assistance, generic alternatives or social work protects treatment access.', ar: 'صحيح — إيجاد مساعدة أو بدائل عامة أو خدمة اجتماعية يحمي وصول علاج.' },
    ],
  },
  'q-L01-020-09': {
    vignette: { en: 'Ward staffing ratio is set centrally despite rising acuity.', ar: 'تُحدد نسبة طاقم جناح مركزياً رغم حدة مرتفعة.' },
    optionRationales: [
      { en: 'Specialty choice is personal career decision, not system constraint.', ar: 'اختيار تخصص قرار مهني شخصي، لا قيد نظام.' },
      { en: 'Knowledge gap is individual development need, not organisational constraint.', ar: 'فجوة معرفة حاجة تطوير فردية، لا قيد تنظيمي.' },
      { en: 'Correct — organisation-set staffing ratio is system constraint nurse did not create.', ar: 'صحيح — نسبة طاقم منظمة قيد نظام لم تخلقه ممرضة.' },
      { en: 'Punctuality is personal professional behaviour within nurse own control.', ar: 'انضباط وقت سلوك مهني شخصي ضمن سيطرة ممرضة.' },
    ],
  },
  'q-L01-020-10': {
    vignette: { en: 'Leaders review harm data and answer for service quality.', ar: 'يراجع قادة بيانات ضرر ويجيبون عن جودة خدمة.' },
    optionRationales: [
      { en: 'Correct — leaders accountable for quality and safety defines clinical governance.', ar: 'صحيح — قادة مسؤولون عن جودة وسلامة يعرف حوكمة سريرية.' },
      { en: 'Government tax funds systems; governance assigns quality accountability.', ar: 'ضريبة حكومية تمول أنظمة؛ حوكمة تسند مسؤولية جودة.' },
      { en: 'Consent form records patient agreement, not leadership quality accountability.', ar: 'نموذج موافقة يسجل اتفاق مريض، لا مسؤولية قيادة جودة.' },
      { en: 'Union represents staff interests, separate from governance accountability structure.', ar: 'نقابة تمثل مصالح طاقم، منفصلة عن بنية مسؤولية حوكمة.' },
    ],
  },
  'q-L01-020-11': {
    vignette: { en: 'Nurse presents missed observations and delayed discharges numerically.', ar: 'تعرض ممرضة مراقبات فائتة وخروجات مؤخرة عددياً.' },
    optionRationales: [
      { en: 'Data supports care decisions; it does not replace bedside care.', ar: 'بيانات تدعم قرارات رعاية؛ لا تحل محل رعاية سرير.' },
      { en: 'Correct — specific data makes capacity risk visible and actionable to leaders.', ar: 'صحيح — بيانات محددة تجعل خطر سعة مرئياً وقابلاً لفعل قادة.' },
      { en: 'Data strengthens conversation with colleagues, not avoids it.', ar: 'بيانات تقوي حديثاً مع زملاء، لا تتجنبه.' },
      { en: 'Capacity data describes system limits, not patient fault blame.', ar: 'بيانات سعة تصف حدود نظام، لا لوم خطأ مريض.' },
    ],
  },
  'q-L01-020-12': {
    vignette: { en: 'Fee-for-service unit schedules many profitable procedures each week.', ar: 'تجدول وحدة أجر مقابل خدمة إجراءات مربحة كثيرة أسبوعياً.' },
    optionRationales: [
      { en: 'Correct — payment incentives can conflict with patient needs and priorities.', ar: 'صحيح — حوافز دفع قد تتعارض مع احتياجات مريض وأولوياته.' },
      { en: 'Payment clearly shapes volume, discharge timing and service choices.', ar: 'دفع يشكل بوضوح حجماً وتوقيت خروج وخيارات خدمة.' },
      { en: 'Nurses feel incentive effects in workload, access and discharge pressure.', ar: 'يشعر ممرضون آثار حوافز في عبء ووصول وضغط خروج.' },
      { en: 'Models differ worldwide, creating different incentives in each system.', ar: 'نماذج تختلف عالمياً خالقة حوافز مختلفة في كل نظام.' },
    ],
  },
  // quiz-NV-L01-021 — Levels of Care and the Continuum of Health Services
  'q-L01-021-01': {
    vignette: { en: 'Patient moves prevention, surgery, rehab, home and palliative services.', ar: 'ينتقل مريض وقاية وجراحة وتأهيلاً ومنزلاً وخدمات تلطيفية.' },
    optionRationales: [
      { en: 'Insurance may fund services; continuum describes services themselves across life.', ar: 'تأمين قد يمول خدمات؛ استمرارية تصف خدمات نفسها عبر حياة.' },
      { en: 'Hospital is one segment, not whole continuum of care.', ar: 'مستشفى جزء واحد، لا استمرارية رعاية كاملة.' },
      { en: 'Single discharge plan covers one transition, not lifelong services.', ar: 'خطة خروج واحدة تغطي انتقالاً واحداً، لا خدمات عمر كامل.' },
      { en: 'Correct — all services needed across illness and life form continuum.', ar: 'صحيح — كل خدمات مطلوبة عبر مرض وحياة تشكل استمرارية.' },
    ],
  },
  'q-L01-021-02': {
    vignette: { en: 'Discharge handover omits changed medicine and follow-up responsibility.', ar: 'تسليم خروج يحذف دواءً متغيراً ومسؤولية متابعة.' },
    optionRationales: [
      { en: 'Families suffer, but information loss endangers patient directly too.', ar: 'عائلات تعاني، لكن فقد معلومات يعرض مريضاً لخطر مباشرة أيضاً.' },
      { en: 'Preference for hospital does not explain transition error risk.', ar: 'تفضيل مستشفى لا يفسر خطر خطأ انتقال.' },
      { en: 'Correct — information, medication and responsibility lost at handover create risk.', ar: 'صحيح — معلومات ودواء ومسؤولية مفقودة عند تسليم تخلق خطراً.' },
      { en: 'Setting, team and routines all change during transitions dangerously.', ar: 'مكان وفريق وروتين كلها تتغير أثناء انتقالات بخطر.' },
    ],
  },
  'q-L01-021-03': {
    vignette: { en: 'Stroke patient relearns dressing and walking with therapy team.', ar: 'يعيد مريض سكتة تعلم لبس ومشي مع فريق علاج.' },
    optionRationales: [
      { en: 'Correct — functional gain measures rehabilitation success, what person can do.', ar: 'صحيح — كسب وظيفي يقيس نجاح تأهيل، ما يستطيع شخص فعله.' },
      { en: 'Fast discharge without function may simply shift burden home.', ar: 'خروج سريع دون وظيفة قد ينقل عبئاً منزلاً فقط.' },
      { en: 'Symptoms may persist while function improves meaningfully through rehabilitation.', ar: 'أعراض قد تستمر بينما تتحسن وظيفة بمعنى عبر تأهيل.' },
      { en: 'Medicine count does not show regained independence or participation.', ar: 'عدد أدوية لا يظهر استقلالاً أو مشاركة مستعادة.' },
    ],
  },
  'q-L01-021-04': {
    vignette: { en: 'Rehab nurse watches patient struggle buttoning shirt himself today.', ar: 'تراقب ممرضة تأهيل مريضاً يكافح زر قميصه بنفسه اليوم.' },
    optionRationales: [
      { en: 'Pain can occur, but frustration mainly comes from required effort.', ar: 'ألم قد يحدث، لكن إحباطاً يأتي أساساً من جهد مطلوب.' },
      { en: 'Correct — encouraging effort rather than doing tasks is rehabilitation treatment.', ar: 'صحيح — تشجيع جهد بدلاً من فعل مهام علاج تأهيل.' },
      { en: 'Goals exist functionally; progress may simply feel slow daily.', ar: 'أهداف موجودة وظيفياً؛ تقدم قد يبدو بطيئاً يومياً.' },
      { en: 'Withholding doing-for is enabling, provided support and explanation given.', ar: 'حجب فعل عنه تمكين، بشرط دعم وشرح مقدمين.' },
    ],
  },
  'q-L01-021-05': {
    vignette: { en: 'Long-term resident enjoys meals, garden and stable daily routine.', ar: 'يستمتع مقيم طويل أجل بوجبات وحديقة وروتين يومي مستقر.' },
    optionRationales: [
      { en: 'Experimental treatment belongs research settings, not long-term care focus.', ar: 'علاج تجريبي ينتمي إعدادات بحث، لا تركيز رعاية طويلة.' },
      { en: 'Chronic disease often cannot be cured in long-term care.', ar: 'مرض مزمن غالباً لا يُشفى في رعاية طويلة أجل.' },
      { en: 'Correct — quality of life, dignity and preventing decline define focus.', ar: 'صحيح — جودة حياة وكرامة ومنع تراجع تعرف تركيزاً.' },
      { en: 'Emergency stabilisation is acute care, not everyday long-term aim.', ar: 'تثبيت طارئ رعاية حادة، لا هدف يومي طويل أجل.' },
    ],
  },
  'q-L01-021-06': {
    vignette: { en: 'Community nurse visits alone and finds new leg ulcer.', ar: 'تزور ممرضة مجتمع وحدها وتجد قرحة ساق جديدة.' },
    optionRationales: [
      { en: 'Team management matters sometimes, but lone assessment is defining skill.', ar: 'إدارة فريق تهم أحياناً، لكن تقييماً منفرداً مهارة معرفة.' },
      { en: 'Ward equipment expertise does not help autonomous home decisions.', ar: 'خبرة معدات جناح لا تساعد قرارات منزل مستقلة.' },
      { en: 'Correct — autonomous assessment and decision making suit lone community practice.', ar: 'صحيح — تقييم وقرار مستقلان يناسبان ممارسة مجتمع منفردة.' },
      { en: 'Research proposals do not assess ulcer or escalate today.', ar: 'مقترحات بحث لا تقيم قرحة أو تصعد اليوم.' },
    ],
  },
  'q-L01-021-07': {
    vignette: { en: 'Daughter gives medicines, dressings and night care for father.', ar: 'تعطي ابنة أدوية وضمادات ورعاية ليل لأبيها.' },
    optionRationales: [
      { en: 'Correct — training, recognition and planned respite sustain family carers best.', ar: 'صحيح — تدريب واعتراف وراحة مخططة تدعم مقدمي رعاية عائلة أفضل.' },
      { en: 'Written instructions alone cannot teach skills or relieve exhaustion.', ar: 'تعليمات مكتوبة وحدها لا تعلم مهارات أو تخفف إنهاكاً.' },
      { en: 'Telling carers do more accelerates burnout and unsafe care.', ar: 'قول مقدمين افعلوا أكثر يسرع احتراقاً ورعاية غير آمنة.' },
      { en: 'Excluding carers wastes knowledge and undermines home care continuity.', ar: 'استبعاد مقدمين يهدر معرفة ويقوض استمرارية رعاية منزل.' },
    ],
  },
  'q-L01-021-08': {
    vignette: { en: 'Newly diagnosed serious illness patient receives symptom and planning support.', ar: 'يتلقى مريض مرض خطير مشخص حديثاً دعم أعراض وتخطيط.' },
    optionRationales: [
      { en: 'Waiting final week misses months of symptom and planning benefit.', ar: 'انتظار أسبوع أخير يفوت شهور فائدة أعراض وتخطيط.' },
      { en: 'Correct — palliative care can begin after serious diagnosis, alongside treatment.', ar: 'صحيح — رعاية تلطيفية قد تبدأ بعد تشخيص خطير، بجانب علاج.' },
      { en: 'It need not wait treatment stopping; parallel care helps earlier.', ar: 'لا تحتاج انتظار توقف علاج؛ رعاية متوازية تساعد أبكر.' },
      { en: 'Home, hospice and clinic all provide palliative care settings.', ar: 'منزل ودار رعاية وعيادة كلها إعدادات رعاية تلطيفية.' },
    ],
  },
  'q-L01-021-09': {
    vignette: { en: 'Dying patient receives mouth care, positioning and family support.', ar: 'يتلقى مريض يحتضر رعاية فم ووضعية ودعم عائلة.' },
    optionRationales: [
      { en: 'Intensive monitoring usually burdens dying without improving comfort goals.', ar: 'مراقبة مكثفة ترهق احتضاراً عادة دون تحسين أهداف راحة.' },
      { en: 'Stopping curative treatment never means stopping attention or care.', ar: 'وقف علاج شافٍ لا يعني أبداً وقف انتباه أو رعاية.' },
      { en: 'Family involvement is welcomed and supported in end-of-life care.', ar: 'مشاركة عائلة مرحب بها ومدعومة في رعاية نهاية حياة.' },
      { en: 'Correct — active comfort care is skilled work, not withdrawal of care.', ar: 'صحيح — رعاية راحة نشطة عمل ماهر، لا سحب رعاية.' },
    ],
  },
  'q-L01-021-10': {
    vignette: { en: 'Team confirms resuscitation wishes and preferred place of care.', ar: 'يؤكد فريق رغبات إنعاش ومكان رعاية مفضلاً.' },
    optionRationales: [
      { en: 'Cleaning schedule is operational detail, not end-of-life plan core.', ar: 'جدول تنظيف تفصيل تشغيلي، لا قلب خطة نهاية حياة.' },
      { en: 'Correct — resuscitation, preferred place and decision maker must be confirmed.', ar: 'صحيح — إنعاش ومكان مفضل وصانع قرار يجب تأكيدهم.' },
      { en: 'Audit date does not protect patient from unwanted treatment.', ar: 'تاريخ تدقيق لا يحمي مريضاً من علاج غير مرغوب.' },
      { en: 'Pharmacy timing matters logistically, not goals of dying care.', ar: 'توقيت صيدلية يهم لوجستياً، لا أهداف رعاية احتضار.' },
    ],
  },
  'q-L01-021-11': {
    vignette: { en: 'Patient goes home with new dressing and uncertain technique.', ar: 'يعود مريض منزلاً بضمادة جديدة وتقنية غير مؤكدة.' },
    optionRationales: [
      { en: 'Correct — teaching, instructions, supplies and confirmed contact reduce readmission risk.', ar: 'صحيح — تعليم وتعليمات ومستلزمات واتصال مؤكد تقلل خطر عودة.' },
      { en: 'Summary alone does not teach hands or supply missing dressings.', ar: 'ملخص وحده لا يعلم أيدياً أو يوفر ضمادات ناقصة.' },
      { en: 'Call if worried is vague without named contact route.', ar: 'اتصل إن قلقت غامض دون طريق اتصال مسمى.' },
      { en: 'New dressing at home clearly needs follow-up and supplies.', ar: 'ضمادة جديدة منزلياً تحتاج بوضوح متابعة ومستلزمات.' },
    ],
  },
  'q-L01-021-12': {
    vignette: { en: 'Acute unit monitors, infuses and intervenes rapidly around clock.', ar: 'تراقب وحدة حادة وتضخ وتتدخل بسرعة حول ساعة.' },
    optionRationales: [
      { en: 'Prevention is primary and public health emphasis, not acute.', ar: 'وقاية تركيز أولي وصحة عامة، لا حاد.' },
      { en: 'Acute care depends heavily on equipment, opposite avoiding it.', ar: 'رعاية حادة تعتمد بشدة معدات، عكس تجنبها.' },
      { en: 'Acute episodes are short intense, unlike long-term care.', ar: 'نوبات حادة قصيرة مكثفة، بخلاف رعاية طويلة أجل.' },
      { en: 'Correct — monitoring, devices and rapid intervention make acute care technology-heavy.', ar: 'صحيح — مراقبة وأجهزة وتدخل سريع تجعل رعاية حادة ثقيلة تقنية.' },
    ],
  },
  // quiz-NV-L01-022 — Ethical Principles
  'q-L01-022-01': {
    vignette: { en: 'Patient chooses treatment after understanding options without family pressure.', ar: 'يختار مريض علاجاً بعد فهم خيارات دون ضغط عائلة.' },
    optionRationales: [
      { en: 'Doctor approval is not what makes patient choice autonomous.', ar: 'موافقة طبيب ليست ما يجعل اختيار مريض مستقلاً.' },
      { en: 'Autonomy can mean disagreeing with team after informed consideration.', ar: 'استقلالية قد تعني مخالفة فريق بعد اعتبار مستنير.' },
      { en: 'Family written request cannot substitute patient own capable choice.', ar: 'طلب عائلة مكتوب لا يستبدل اختيار مريض قادر نفسه.' },
      { en: 'Correct — capacity, information and freedom from coercion autonomy requires.', ar: 'صحيح — قدرة ومعلومات وحرية من إكراه تتطلبها استقلالية.' },
    ],
  },
  'q-L01-022-02': {
    vignette: { en: 'Competent adult refuses life-saving surgery after clear discussion.', ar: 'يرفض بالغ قادر جراحة منقذة حياة بعد مناقشة واضحة.' },
    optionRationales: [
      { en: 'Proceeding against competent refusal violates autonomy and law seriously.', ar: 'مضي ضد رفض قادر ينتهك استقلالية وقانوناً بشدة.' },
      { en: 'Correct — respect refusal, document discussion, keep offering support and review.', ar: 'صحيح — احترم رفضاً، وثق مناقشة، واستمر عرض دعم ومراجعة.' },
      { en: 'Family cannot consent over competent adult own clear refusal.', ar: 'عائلة لا تستطيع موافقة فوق رفض بالغ قادر واضح.' },
      { en: 'Waiting for confusion to override refusal is coercive and unlawful.', ar: 'انتظار ارتباك لتجاوز رفض إكراهي وغير قانوني.' },
    ],
  },
  'q-L01-022-03': {
    vignette: { en: 'Before painful dressing change, nurse gives prescribed pain relief.', ar: 'قبل تغيير ضمادة مؤلم، تعطي ممرضة مسكناً موصوفاً.' },
    optionRationales: [
      { en: 'Veracity is truthfulness, not relieving predictable procedural pain beforehand.', ar: 'صدق قول حقيقة، لا تخفيف ألم إجراء متوقع مسبقاً.' },
      { en: 'Justice concerns fairness, while pain relief acts for good.', ar: 'عدالة تخص إنصافاً، بينما تخفيف ألم يفعل خيراً.' },
      { en: 'Correct — beneficence supports preventing suffering before painful procedure begins.', ar: 'صحيح — إحسان يدعم منع معاناة قبل بدء إجراء مؤلم.' },
      { en: 'Fidelity keeps promises; beneficence is acting for patient good.', ar: 'وفاء يحفظ وعوداً؛ إحسان فعل لخير مريض.' },
    ],
  },
  'q-L01-022-04': {
    vignette: { en: 'Nurse checks allergy band before giving prescribed medicine safely.', ar: 'تفحص ممرضة سوار حساسية قبل إعطاء دواء موصوف بأمان.' },
    optionRationales: [
      { en: 'Correct — duty not to cause harm is non-maleficence in ethics.', ar: 'صحيح — واجب عدم إحداث ضرر عدم إضرار في أخلاق.' },
      { en: 'Truth-telling duty is veracity, distinct from avoiding harm.', ar: 'واجب قول حقيقة صدق، مميز عن تجنب ضرر.' },
      { en: 'Fairness duty is justice in sharing resources and attention.', ar: 'واجب إنصاف عدالة في مشاركة موارد وانتباه.' },
      { en: 'Promise-keeping duty is fidelity to commitments made to patient.', ar: 'واجب حفظ وعد وفاء بالتزامات قطعت لمريض.' },
    ],
  },
  'q-L01-022-05': {
    vignette: { en: 'Stable patient is woken repeatedly for clusterable routine observations.', ar: 'يُوقظ مريض مستقر مراراً لمراقبات روتينية قابلة تجميع.' },
    optionRationales: [
      { en: 'Explaining procedure informs patient and usually reduces anxiety harm.', ar: 'شرح إجراء يعلم مريضاً ويقلل ضرر قلق عادة.' },
      { en: 'Offering drink choice supports autonomy and comfort, not harm.', ar: 'عرض اختيار شراب يدعم استقلالية وراحة، لا ضرراً.' },
      { en: 'Correct — repeated waking harms sleep, healing and delirium risk unnecessarily.', ar: 'صحيح — إيقاظ متكرر يضر نوماً وشفاء وخطر هذيان دون داعٍ.' },
      { en: 'Documenting refusal protects autonomy and continuity of care decisions.', ar: 'توثيق رفض يحمي استقلالية واستمرارية قرارات رعاية.' },
    ],
  },
  'q-L01-022-06': {
    vignette: { en: 'Patient chooses meals confidently but cannot weigh surgery risks.', ar: 'يختار مريض وجبات بثقة لكن لا يستطيع وزن مخاطر جراحة.' },
    optionRationales: [
      { en: 'Correct — capacity is decision-specific; meal choice differs from complex surgery.', ar: 'صحيح — قدرة خاصة بقرار؛ اختيار وجبة يختلف عن جراحة معقدة.' },
      { en: 'Global judgement would wrongly remove choices he can make.', ar: 'حكم شامل يزيل خطأً خيارات يستطيع اتخاذها.' },
      { en: 'Age alone never determines capacity for a particular decision.', ar: 'عمر وحده لا يحدد أبداً قدرة قرار معين.' },
      { en: 'Family views inform, but capacity assessment is professional judgement.', ar: 'آراء عائلة تفيد، لكن تقييم قدرة حكم مهني.' },
    ],
  },
  'q-L01-022-07': {
    vignette: { en: 'Confused patient repeatedly tries leaving ward toward busy road.', ar: 'يحاول مريض مرتبك مراراً مغادرة جناح نحو طريق مزدحم.' },
    optionRationales: [
      { en: 'Correct — least restrictive protection with reassessment balances safety and freedom.', ar: 'صحيح — حماية أقل تقييداً مع إعادة تقييم توازن سلامة وحرية.' },
      { en: 'Routine locked doors restrict everyone without individual justification assessed.', ar: 'أبواب مقفلة روتينية تقيد الجميع دون تبرير فردي مقيم.' },
      { en: 'Restraint without discussion is disproportionate first response to confusion.', ar: 'تقييد دون مناقشة استجابة أولى غير متناسبة لارتباك.' },
      { en: 'Letting him reach road abandons duty to protect him.', ar: 'تركه يبلغ طريقاً يهجر واجب حمايته.' },
    ],
  },
  'q-L01-022-08': {
    vignette: { en: 'Nurse decides diet for patient because she knows best.', ar: 'تقرر ممرضة غذاء مريض لأنها تعرف الأفضل.' },
    optionRationales: [
      { en: 'Asking preference respects autonomy, opposite of paternalistic deciding.', ar: 'سؤال تفضيل يحترم استقلالية، عكس قرار أبوي.' },
      { en: 'Correct — deciding for patient believing nurse knows best is paternalism.', ar: 'صحيح — قرار عن مريض باعتقاد ممرضة تعرف الأفضل أبوية.' },
      { en: 'Honest risk explanation enables choice rather than overriding it.', ar: 'شرح مخاطر صادق يمكن اختياراً بدلاً من تجاوزه.' },
      { en: 'Documenting patient choice records autonomy, not paternalistic control.', ar: 'توثيق اختيار مريض يسجل استقلالية، لا سيطرة أبوية.' },
    ],
  },
  'q-L01-022-09': {
    vignette: { en: 'Patient wants risky discharge; team fears serious harm home.', ar: 'يريد مريض خروجاً خطيراً؛ يخشى فريق ضرراً خطيراً منزلياً.' },
    optionRationales: [
      { en: 'Committee delay abandons immediate capacity and safety assessment needed.', ar: 'تأخير لجنة يهجر تقييم قدرة وسلامة فورياً مطلوباً.' },
      { en: 'Always following recommendation erases competent patient autonomy rights.', ar: 'اتباع توصية دائماً يمحو حقوق استقلالية مريض قادر.' },
      { en: 'Family preference cannot automatically override patient own assessed wish.', ar: 'تفضيل عائلة لا يستطيع تلقائياً تجاوز رغبة مريض مقيمة.' },
      { en: 'Correct — assess capacity, clarify wish, choose least restrictive safe option.', ar: 'صحيح — قيّم قدرة، وضح رغبة، اختر خياراً آمناً أقل تقييداً.' },
    ],
  },
  'q-L01-022-10': {
    vignette: { en: 'Locked door has become routine on a rehabilitation ward.', ar: 'أصبح باب مقفل روتيناً في جناح تأهيل.' },
    optionRationales: [
      { en: 'Restriction can be lawful when justified, proportionate and reviewed regularly.', ar: 'تقييد قد يكون قانونياً عندما يبرر ويتناسب ويراجع بانتظام.' },
      { en: 'Cost is minor beside liberty, distress and deconditioning harms.', ar: 'تكلفة صغيرة بجانب أضرار حرية وضيق وضعف.' },
      { en: 'Correct — restriction itself harms and normalises without challenge or review.', ar: 'صحيح — تقييد نفسه يضر ويصبح طبيعياً دون تحدي أو مراجعة.' },
      { en: 'Family dislike matters, but liberty harm is deeper reason.', ar: 'كره عائلة يهم، لكن ضرر حرية سبب أعمق.' },
    ],
  },
  'q-L01-022-11': {
    vignette: { en: 'Before procedure, nurse explains and checks patient understanding carefully.', ar: 'قبل إجراء، تشرح ممرضة وتفحص فهم مريض بعناية.' },
    optionRationales: [
      { en: 'Rushing to reduce anxiety may bypass informed autonomous choice.', ar: 'إسراع لتقليل قلق قد يتجاوز اختياراً مستقلاً مستنيراً.' },
      { en: 'Leaflet alone does not check understanding or answer questions.', ar: 'نشرة وحدها لا تفحص فهماً أو تجيب أسئلة.' },
      { en: 'Family explanation cannot replace nurse checking patient own understanding.', ar: 'شرح عائلة لا يستبدل فحص ممرضة فهم مريض نفسه.' },
      { en: 'Correct — explaining and asking understanding best supports autonomous informed choice.', ar: 'صحيح — شرح وسؤال فهم يدعمان أفضل اختياراً مستقلاً مستنيراً.' },
    ],
  },
  'q-L01-022-12': {
    vignette: { en: 'Treatment offers benefit but also significant side-effect risk.', ar: 'يقدم علاج فائدة لكن أيضاً خطر آثار جانبية مهماً.' },
    optionRationales: [
      { en: 'Neither principle automatically overrides; context and patient values matter.', ar: 'لا مبدأ يتجاوز تلقائياً؛ سياق وقيم مريض يهمان.' },
      { en: 'Correct — beneficence and non-maleficence weighed together because benefit accompanies risk.', ar: 'صحيح — إحسان وعدم إضرار يوزنان معاً لأن فائدة ترافق خطراً.' },
      { en: 'Principles bind nurses too in everyday treatment decisions made.', ar: 'مبادئ تلزم ممرضين أيضاً في قرارات علاج يومية متخذة.' },
      { en: 'Benefit-seeking and harm-avoiding are related but distinct principles.', ar: 'سعي فائدة وتجنب ضرر مبدآن مرتبطان لكن مميزان.' },
    ],
  },
};
