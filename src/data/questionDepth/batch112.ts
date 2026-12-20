/**
 * Phase 112 question depth, batch 112 — quiz-NV-L01-023 (Justice, Fidelity and Veracity in Nursing Ethics), quiz-NV-L01-024 (Codes of Ethics and Ethical Decision Making in Practice), quiz-NV-L01-025 (Patient Rights), quiz-NV-L01-026 (Informed Consent and the Nurse’s Responsibilities), quiz-NV-L01-027 (Confidentiality, Privacy and Health Information Protection), quiz-NV-L01-028 (Legal Issues in Nursing).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH112_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L01-023 — Justice, Fidelity and Veracity in Nursing Ethics
  'q-L01-023-01': {
    vignette: { en: 'One monitored bed remains for two patients needing it.', ar: 'يبقى سرير مراقبة واحد لمريضين يحتاجانه.' },
    optionRationales: [
      { en: 'Punishing errors is accountability or retribution, not distributive justice.', ar: 'معاقبة أخطاء مساءلة أو قصاص، لا عدالة توزيعية.' },
      { en: 'Correct — sharing limited resources and care fairly is distributive justice.', ar: 'صحيح — مشاركة موارد ورعاية محدودة بإنصاف عدالة توزيعية.' },
      { en: 'Rule-following may support fairness but does not define distribution.', ar: 'اتباع قواعد قد يدعم إنصافاً لكن لا يعرف توزيعاً.' },
      { en: 'Secrecy is confidentiality, separate from allocating scarce resources fairly.', ar: 'سرية حفاظ معلومات، منفصلة عن تخصيص موارد نادرة بإنصاف.' },
    ],
  },
  'q-L01-023-02': {
    vignette: { en: 'Quiet patient waits while loud callers get every response.', ar: 'ينتظر مريض هادئ بينما يحصل منادون صاخبون على كل استجابة.' },
    optionRationales: [
      { en: 'Veracity concerns truthfulness, not who receives nursing attention first.', ar: 'صدق يخص قول حقيقة، لا من يتلقى انتباه تمريض أولاً.' },
      { en: 'Fidelity keeps promises; unfair attention distribution is justice failure.', ar: 'وفاء يحفظ وعوداً؛ توزيع انتباه غير عادل فشل عدالة.' },
      { en: 'Correct — attention is resource; allocating by loudness rather than need violates justice.', ar: 'صحيح — انتباه مورد؛ تخصيصه بصخب لا حاجة ينتهك عدالة.' },
      { en: 'Beneficence may motivate help, but specific unfairness is justice.', ar: 'إحسان قد يحفز مساعدة، لكن ظلماً محدداً عدالة.' },
    ],
  },
  'q-L01-023-03': {
    vignette: { en: 'Two patients need different amounts of nursing time today.', ar: 'يحتاج مريضان كميات مختلفة من وقت تمريض اليوم.' },
    optionRationales: [
      { en: 'Correct — equity gives each what they need, not identical treatment.', ar: 'صحيح — إنصاف يعطي كلاً ما يحتاجه، لا علاجاً متماثلاً.' },
      { en: 'Identical treatment ignores different needs and starting points unfairly.', ar: 'علاج متماثل يتجاهل احتياجات ونقاط بدء مختلفة بظلم.' },
      { en: 'Same regardless need repeats identical-treatment error in other words.', ar: 'نفسه بغض نظر حاجة يكرر خطأ علاج متماثل بكلمات أخرى.' },
      { en: 'Loudest receiving most allocates by noise, never by need.', ar: 'حصول أصخب على أكثر يخصص بضوضاء، لا بحاجة أبداً.' },
    ],
  },
  'q-L01-023-04': {
    vignette: { en: 'Nurse promises analgesia, then emergency calls her away suddenly.', ar: 'تعد ممرضة بمسكن، ثم تناديها طارئة بعيداً فجأة.' },
    optionRationales: [
      { en: 'Patient reminding shifts nurse commitment onto suffering patient unfairly.', ar: 'تذكير مريض ينقل التزام ممرضة لمريض متألم بظلم.' },
      { en: 'Forgetting because busy breaks promise and leaves pain untreated.', ar: 'نسيان بسبب انشغال يكسر وعداً ويترك ألماً غير معالج.' },
      { en: 'Documenting promise alone does not deliver promised pain relief.', ar: 'توثيق وعد وحده لا يقدم تخفيف ألم موعوداً.' },
      { en: 'Correct — return, or send someone and explain delay, keeping fidelity.', ar: 'صحيح — عد، أو أرسل شخصاً واشرح تأخيراً، حافظاً وفاءً.' },
    ],
  },
  'q-L01-023-05': {
    vignette: { en: 'Diagnosis is discussed loudly inside a public hospital lift.', ar: 'يُناقش تشخيص بصوت عالٍ داخل مصعد مستشفى عام.' },
    optionRationales: [
      { en: 'Explaining procedure to patient is honest appropriate nursing communication.', ar: 'شرح إجراء لمريض تواصل تمريض صادق مناسب.' },
      { en: 'Correct — lift discussion breaks confidentiality promise and patient privacy together.', ar: 'صحيح — مناقشة مصعد تكسر وعد سرية وخصوصية مريض معاً.' },
      { en: 'Documenting observations in record protects continuity, not breaches fidelity.', ar: 'توثيق مراقبات في سجل يحمي استمرارية، لا ينتهك وفاءً.' },
      { en: 'Escalating deterioration fulfils duty to patient, not fidelity breach.', ar: 'تصعيد تدهور يفي واجباً لمريض، لا انتهاك وفاء.' },
    ],
  },
  'q-L01-023-06': {
    vignette: { en: 'Patient asks directly whether treatment is working for her.', ar: 'تسأل مريضة مباشرة هل يعمل علاج لها.' },
    optionRationales: [
      { en: 'Keeping promises is fidelity, distinct from truthful information giving.', ar: 'حفظ وعود وفاء، مميز عن إعطاء معلومات صادقة.' },
      { en: 'Fair allocation is justice, not honesty with individual patient.', ar: 'تخصيص عادل عدالة، لا صدق مع مريضة فردية.' },
      { en: 'Correct — truthfulness with patient is veracity, enabling informed decisions daily.', ar: 'صحيح — صدق مع مريضة قول حقيقة، يمكن قرارات مستنيرة يومياً.' },
      { en: 'Respecting choices is autonomy, supported by truthful information provided.', ar: 'احترام خيارات استقلالية، يدعمها معلومات صادقة مقدمة.' },
    ],
  },
  'q-L01-023-07': {
    vignette: { en: 'Nurse promises painless procedure knowing it will hurt significantly.', ar: 'تعد ممرضة بإجراء غير مؤلم عارفة أنه سيؤلم كثيراً.' },
    optionRationales: [
      { en: 'False reassurance is not required; honest preparation reduces shock.', ar: 'طمأنينة كاذبة غير مطلوبة؛ تحضير صادق يقلل صدمة.' },
      { en: 'Kind intention does not excuse deception damaging trust later.', ar: 'نية لطيفة لا تعذر خداعاً يضر ثقة لاحقاً.' },
      { en: 'Correct — veracity failure damages trust and prevents informed preparation choice.', ar: 'صحيح — فشل صدق يضر ثقة ويمنع اختيار تحضير مستنير.' },
      { en: 'Documentation may record lie, but ethical failure is dishonesty.', ar: 'توثيق قد يسجل كذبة، لكن فشلاً أخلاقياً عدم صدق.' },
    ],
  },
  'q-L01-023-08': {
    vignette: { en: 'Family begs team hide diagnosis from competent patient today.', ar: 'تتوسل عائلة فريقاً إخفاء تشخيص عن مريض قادر اليوم.' },
    optionRationales: [
      { en: 'Correct — patient right to information prevails; discuss concerns with family.', ar: 'صحيح — حق مريض معلومات يسود؛ ناقش مخاوف مع عائلة.' },
      { en: 'Following family silently overrides competent patient own information rights.', ar: 'اتباع عائلة صامتاً يتجاوز حقوق معلومات مريض قادر نفسه.' },
      { en: 'False diagnosis is deception violating veracity and informed choice.', ar: 'تشخيص كاذب خداع ينتهك صدقاً واختياراً مستنيراً.' },
      { en: 'Family deciding for competent adult removes his autonomy entirely.', ar: 'قرار عائلة عن بالغ قادر يزيل استقلاليته كلياً.' },
    ],
  },
  'q-L01-023-09': {
    vignette: { en: 'Nurse faces ethical conflict she cannot resolve alone safely.', ar: 'تواجه ممرضة صراعاً أخلاقياً لا تستطيع حله وحدها بأمان.' },
    optionRationales: [
      { en: 'Deciding alone silently hides reasoning and leaves patient unprotected.', ar: 'قرار وحدها صامتاً يخفي تفكيراً ويترك مريضاً غير محمي.' },
      { en: 'Correct — name conflict, involve team or ethics, document reasoning clearly.', ar: 'صحيح — سم صراعاً، أشرك فريقاً أو أخلاقيات، وثق تفكيراً بوضوح.' },
      { en: 'Delay until complaint lets harm or coercion continue unchecked.', ar: 'تأخير حتى شكوى يترك ضرراً أو إكراهاً يستمر دون ضبط.' },
      { en: 'Seniority alone does not settle ethical reasoning or accountability.', ar: 'أقدمية وحدها لا تحسم تفكيراً أخلاقياً أو مساءلة.' },
    ],
  },
  'q-L01-023-10': {
    vignette: { en: 'Team avoids discussing conflict hoping problem disappears by itself.', ar: 'يتجنب فريق مناقشة صراع آملاً اختفاء مشكلة بنفسها.' },
    optionRationales: [
      { en: 'Avoidance exposes confidentiality risks rather than protecting patient information.', ar: 'تجنب يعرض مخاطر سرية بدلاً من حماية معلومات مريض.' },
      { en: 'Not every avoidance is illegal, but it remains ethically poor.', ar: 'ليس كل تجنب غير قانوني، لكنه يبقى سيئاً أخلاقياً.' },
      { en: 'Unresolved conflict drifts, usually against least powerful patient interests.', ar: 'صراع غير محلول ينجرف، عادة ضد مصالح مريض أقل قوة.' },
      { en: 'Correct — avoidance serves staff comfort rather than patient interests usually.', ar: 'صحيح — تجنب يخدم راحة طاقم بدلاً من مصالح مريض عادة.' },
    ],
  },
  'q-L01-023-11': {
    vignette: { en: 'Last intensive care bed must go to one patient.', ar: 'يجب أن يذهب آخر سرير عناية مركزة لمريض واحد.' },
    optionRationales: [
      { en: 'Documenting refusal protects autonomy, not scarce resource allocation fairness.', ar: 'توثيق رفض يحمي استقلالية، لا إنصاف تخصيص مورد نادر.' },
      { en: 'Explaining diagnosis is veracity and information, not allocation justice.', ar: 'شرح تشخيص صدق ومعلومات، لا عدالة تخصيص.' },
      { en: 'Returning analgesia keeps promise, fidelity rather than justice question.', ar: 'إعادة مسكن تحفظ وعداً، وفاء لا سؤال عدالة.' },
      { en: 'Correct — allocating last intensive bed is classic distributive justice problem.', ar: 'صحيح — تخصيص آخر سرير عناية مشكلة عدالة توزيعية كلاسيكية.' },
    ],
  },
  'q-L01-023-12': {
    vignette: { en: 'Nurse shares difficult news gently without hiding material facts.', ar: 'تشارك ممرضة خبراً صعباً بلطف دون إخفاء حقائق جوهرية.' },
    optionRationales: [
      { en: 'Correct — pacing, checking desired knowledge and admitting uncertainty combine honesty kindness.', ar: 'صحيح — إيقاع وفحص معرفة مرغوبة واعتراف عدم يقين يجمع صدقاً لطفاً.' },
      { en: 'Every detail at once can overwhelm and obscure key understanding.', ar: 'كل تفصيل دفعة قد يرهق ويحجب فهماً أساسياً.' },
      { en: 'Avoiding topic is evasion, not truthful compassionate communication practice.', ar: 'تجنب موضوع مراوغة، لا ممارسة تواصل صادق رحيم.' },
      { en: 'Family explaining substitutes others for nurse truthful professional responsibility.', ar: 'شرح عائلة يستبدل آخرين بمسؤولية ممرضة مهنية صادقة.' },
    ],
  },
  // quiz-NV-L01-024 — Codes of Ethics and Ethical Decision Making in Practice
  'q-L01-024-01': {
    vignette: { en: 'New nurse reads professional code before first clinical placement.', ar: 'تقرأ ممرضة جديدة ميثاقاً مهنياً قبل تدريب سريري أول.' },
    optionRationales: [
      { en: 'Legal penalties come from law and regulation, not code itself.', ar: 'عقوبات قانونية تأتي قانوناً وتنظيماً، لا ميثاقاً نفسه.' },
      { en: 'Correct — values statement and public promise define professional code purpose.', ar: 'صحيح — بيان قيم ووعد عام يعرفان غرض ميثاق مهني.' },
      { en: 'Salary scales are employment terms, unrelated to ethical commitments.', ar: 'سلالم رواتب شروط توظيف، لا علاقة لها بالتزامات أخلاقية.' },
      { en: 'Clinical protocols direct procedures; code directs professional conduct values.', ar: 'بروتوكولات سريرية توجه إجراءات؛ ميثاق يوجه قيم سلوك مهني.' },
    ],
  },
  'q-L01-024-02': {
    vignette: { en: 'Student lists areas covered by international nursing code today.', ar: 'تسرد طالبة مجالات يغطيها ميثاق تمريض دولي اليوم.' },
    optionRationales: [
      { en: 'Uniforms are workplace policy, not an ICN code area.', ar: 'زي سياسة مكان عمل، لا مجال ميثاق مجلس دولي.' },
      { en: 'Billing is finance administration, outside code four main areas.', ar: 'فوترة إدارة مالية، خارج مجالات ميثاق أربعة رئيسية.' },
      { en: 'Parking is facilities issue, never an ethical code domain.', ar: 'مواقف قضية مرافق، ليست مجال ميثاق أخلاقي أبداً.' },
      { en: 'Correct — nurses and people is one of four ICN areas.', ar: 'صحيح — ممرضون وناس واحد من أربعة مجالات مجلس دولي.' },
    ],
  },
  'q-L01-024-03': {
    vignette: { en: 'Family and patient disagree; nurse starts structured ethical process.', ar: 'تختلف عائلة ومريض؛ تبدأ ممرضة عملية أخلاقية منظمة.' },
    optionRationales: [
      { en: 'Waiting family decide surrenders patient wishes and factual clarity.', ar: 'انتظار قرار عائلة يستسلم رغبات مريض ووضوحاً واقعياً.' },
      { en: 'Quickest option may be coercive and ethically indefensible later.', ar: 'خيار أسرع قد يكون إكراهياً وغير قابل دفاع أخلاقياً لاحقاً.' },
      { en: 'Senior decision without facts addresses wrong question possibly entirely.', ar: 'قرار رفيع دون حقائق يعالج سؤالاً خاطئاً ربما كلياً.' },
      { en: 'Correct — clarify ethical question and gather facts, including patient wishes.', ar: 'صحيح — وضح سؤالاً أخلاقياً واجمع حقائق، شاملاً رغبات مريض.' },
    ],
  },
  'q-L01-024-04': {
    vignette: { en: 'Serious treatment conflict emerges during morning ward round discussion.', ar: 'يظهر صراع علاج خطير أثناء مناقشة جولة جناح صباحية.' },
    optionRationales: [
      { en: 'Waiting complaint turns preventable conflict into crisis and harm.', ar: 'انتظار شكوى يحول صراعاً قابل منع لأزمة وضرر.' },
      { en: 'Correct — early ethics consultation prevents crisis decisions and supports team.', ar: 'صحيح — استشارة أخلاقيات مبكرة تمنع قرارات أزمة وتدعم فريقاً.' },
      { en: 'Family insistence is not prerequisite for professional ethics help.', ar: 'إصرار عائلة ليس شرطاً لمساعدة أخلاقيات مهنية.' },
      { en: 'Nurses should seek support; deciding alone is not required.', ar: 'يجب أن يطلب ممرضون دعماً؛ قرار وحدهم غير مطلوب.' },
    ],
  },
  'q-L01-024-05': {
    vignette: { en: 'Colleague asks nurse sign dressing change she never performed.', ar: 'تطلب زميلة ممرضة توقيع تغيير ضمادة لم تؤده أبداً.' },
    optionRationales: [
      { en: 'Signing and noting later still falsifies record at signing.', ar: 'توقيع وملاحظة لاحقاً ما زال يزور سجلاً عند توقيع.' },
      { en: 'Colleague performance does not authorise false personal signature ever.', ar: 'أداء زميلة لا يأذن توقيعاً شخصياً كاذباً أبداً.' },
      { en: 'Correct — refuse signing and report request through appropriate professional route.', ar: 'صحيح — ارفض توقيعاً وأبلغ طلباً عبر طريق مهني مناسب.' },
      { en: 'Patient stability does not make false documentation acceptable ever.', ar: 'استقرار مريض لا يجعل توثيقاً كاذباً مقبولاً أبداً.' },
    ],
  },
  'q-L01-024-06': {
    vignette: { en: 'Nurse admits uncertainty instead of bluffing answer to patient.', ar: 'تعترف ممرضة عدم يقين بدلاً من ادعاء إجابة لمريض.' },
    optionRationales: [
      { en: 'Patients notice honesty, privacy and accountability in daily moments.', ar: 'يلاحظ مرضى صدقاً وخصوصية ومساءلة في لحظات يومية.' },
      { en: 'Ceremonies symbolise values; ordinary choices actually enact them daily.', ar: 'احتفالات ترمز قيماً؛ خيارات عادية تجسدها فعلاً يومياً.' },
      { en: 'Codes guide conduct and judgement, not merely symbolic decoration.', ar: 'مواثيق توجه سلوكاً وحكماً، لا زينة رمزية فقط.' },
      { en: 'Correct — small daily choices practise honesty, privacy and accountability concretely.', ar: 'صحيح — خيارات يومية صغيرة تمارس صدقاً وخصوصية ومساءلة عملياً.' },
    ],
  },
  'q-L01-024-07': {
    vignette: { en: 'Complaint reviewers compare nurse conduct against professional code standards.', ar: 'يقارن مراجعو شكوى سلوك ممرضة بمعايير ميثاق مهني.' },
    optionRationales: [
      { en: 'Code cannot guarantee outcome or immunity from regulatory penalty.', ar: 'ميثاق لا يستطيع ضمان نتيجة أو حصانة من عقوبة تنظيمية.' },
      { en: 'Legal process remains separate; code informs professional judgement standard.', ar: 'عملية قانونية تظل منفصلة؛ ميثاق يفيد معيار حكم مهني.' },
      { en: 'Correct — code provides standard against which practice is judged professionally.', ar: 'صحيح — ميثاق يقدم معياراً يُحكم به على ممارسة مهنياً.' },
      { en: 'Code binds all nurses, not managers alone in practice.', ar: 'ميثاق يلزم كل ممرضين، لا مديرين وحدهم ممارسة.' },
    ],
  },
  'q-L01-024-08': {
    vignette: { en: 'Patient wants treatment family strongly opposes on religious grounds.', ar: 'يريد مريض علاجاً تعارضه عائلة بشدة لأسباب دينية.' },
    optionRationales: [
      { en: 'Loudest voice is pressure, not ethical decision-making framework criterion.', ar: 'صوت أصخب ضغط، لا معيار إطار قرار أخلاقي.' },
      { en: 'Family view matters, but competent patient wish takes precedence.', ar: 'رأي عائلة يهم، لكن رغبة مريض قادر تتقدم.' },
      { en: 'Correct — delay lets disagreement harden while patient wish remains unheard.', ar: 'صحيح — تأخير يترك خلافاً يتصلب بينما رغبة مريض غير مسموعة.' },
      { en: 'Establish capacity and wishes, involve team or ethics if needed.', ar: 'حدد قدرة ورغبات، أشرك فريقاً أو أخلاقيات عند حاجة.' },
    ],
  },
  'q-L01-024-09': {
    vignette: { en: 'Student expects code answer every dilemma with exact instruction.', ar: 'تتوقع طالبة ميثاقاً يجيب كل معضلة بتعليم دقيق.' },
    optionRationales: [
      { en: 'Correct — codes give standard and shared language, not every answer.', ar: 'صحيح — مواثيق تعطي معياراً ولغة مشتركة، لا كل إجابة.' },
      { en: 'Dilemmas remain because principles conflict and facts differ always.', ar: 'معضلات تبقى لأن مبادئ تتعارض وحقائق تختلف دائماً.' },
      { en: 'Codes are professional standards, not legally binding statutes themselves.', ar: 'مواثيق معايير مهنية، لا قوانين ملزمة قانونياً نفسها.' },
      { en: 'Codes govern everyday practice, not research activity only ever.', ar: 'مواثيق تحكم ممارسة يومية، لا نشاط بحث فقط أبداً.' },
    ],
  },
  'q-L01-024-10': {
    vignette: { en: 'Busy nurse assumes family view without asking patient directly.', ar: 'تفترض ممرضة مشغولة رأي عائلة دون سؤال مريض مباشرة.' },
    optionRationales: [
      { en: 'Correct — skipped facts, unasked patients and time pressure cause failures.', ar: 'صحيح — حقائق متخطاة ومرضى غير مساءلين وضغط وقت تسبب فشلاً.' },
      { en: 'Deliberate malice is rare compared with ordinary process failures.', ar: 'خبث متعمد نادر مقارنة بفشل عمليات عادية.' },
      { en: 'Documentation supports accountability; excess is not main ethical cause.', ar: 'توثيق يدعم مساءلة؛ إفراط ليس سبباً أخلاقياً رئيسياً.' },
      { en: 'Excessive staffing would ease pressure, not create ethical failures.', ar: 'طاقم مفرط يخفف ضغطاً، لا يخلق فشلاً أخلاقياً.' },
    ],
  },
  'q-L01-024-11': {
    vignette: { en: 'Conflict escalates; nurse already knows ethics contact route clearly.', ar: 'يتصاعد صراع؛ تعرف ممرضة بالفعل طريق اتصال أخلاقيات بوضوح.' },
    optionRationales: [
      { en: 'Correct — knowing route prevents delay searching help during urgent conflict.', ar: 'صحيح — معرفة طريق تمنع تأخير بحث مساعدة أثناء صراع عاجل.' },
      { en: 'Routes manage conflict; they cannot avoid every disagreement arising.', ar: 'طرق تدبر صراعاً؛ لا تستطيع تجنب كل خلاف ناشئ.' },
      { en: 'Escalation supports decision; nurse retains professional accountability throughout process.', ar: 'تصعيد يدعم قراراً؛ تحتفظ ممرضة بمساءلة مهنية طوال عملية.' },
      { en: 'Documentation remains essential to show reasoning and actions taken.', ar: 'توثيق يبقى أساسياً لإظهار تفكير وأفعال متخذة.' },
    ],
  },
  'q-L01-024-12': {
    vignette: { en: 'Patient asks results; nurse honestly says doctor not reviewed.', ar: 'يسأل مريض نتائج؛ تقول ممرضة بصدق طبيب لم يراجع.' },
    optionRationales: [
      { en: 'False reassurance deceives patient to reduce immediate anxiety dishonestly.', ar: 'طمأنينة كاذبة تخدع مريضاً لتقليل قلق فوري بعدم صدق.' },
      { en: 'Correct — honest delay explanation chooses veracity over convenient false comfort.', ar: 'صحيح — شرح تأخير صادق يختار صدقاً على راحة كاذبة مريحة.' },
      { en: 'Lift discussion breaches confidentiality, an ethical failure not model.', ar: 'مناقشة مصعد تنتهك سرية، فشل أخلاقي لا نموذج.' },
      { en: 'Signing colleague documentation falsifies record and professional accountability badly.', ar: 'توقيع توثيق زميلة يزور سجلاً ومساءلة مهنية بشدة.' },
    ],
  },
  // quiz-NV-L01-025 — Patient Rights
  'q-L01-025-01': {
    vignette: { en: 'Rude patient shouts at staff during painful dressing change.', ar: 'يصيح مريض فظ بطاقم أثناء تغيير ضمادة مؤلم.' },
    optionRationales: [
      { en: 'Rudeness may need boundaries, but rights are not forfeited.', ar: 'فظاظة قد تحتاج حدوداً، لكن حقوقاً لا تُفقد.' },
      { en: 'Correct — rights apply regardless behaviour; they are entitlements, not rewards.', ar: 'صحيح — حقوق تنطبق بغض نظر سلوك؛ استحقاقات لا مكافآت.' },
      { en: 'Compliance does not purchase dignity, privacy or information rights.', ar: 'امتثال لا يشتري حقوق كرامة أو خصوصية أو معلومات.' },
      { en: 'Rights apply public and private settings alike for patients.', ar: 'حقوق تنطبق إعدادات عامة وخاصة معاً لمرضى.' },
    ],
  },
  'q-L01-025-02': {
    vignette: { en: 'Nurse knocks, closes curtain and covers patient before examination.', ar: 'تطرق ممرضة وتغلق ستارة وتغطي مريضاً قبل فحص.' },
    optionRationales: [
      { en: 'Open door for observation sacrifices privacy without patient consent.', ar: 'باب مفتوح لمراقبة يضحي خصوصية دون موافقة مريض.' },
      { en: 'Discussing case at bed foot exposes information to whole bay.', ar: 'مناقشة حالة عند قدم سرير تعرض معلومات لعنبر كامل.' },
      { en: 'Bed number replaces personhood with location label, eroding dignity.', ar: 'رقم سرير يستبدل شخصية بملصق موقع، نخراً كرامة.' },
      { en: 'Correct — knocking, curtain and covering protect dignity within nurse control.', ar: 'صحيح — طرق وستارة وتغطية تحمي كرامة ضمن سيطرة ممرضة.' },
    ],
  },
  'q-L01-025-03': {
    vignette: { en: 'Patient wants wife present during every clinical conversation today.', ar: 'يريد مريض زوجة حاضرة أثناء كل حديث سريري اليوم.' },
    optionRationales: [
      { en: 'Doctor agreement is not gatekeeper for patient chosen support.', ar: 'اتفاق طبيب ليس حارساً لدعم اختاره مريض.' },
      { en: 'Blanket family exclusion ignores patient participation and chosen support.', ar: 'استبعاد عائلة شامل يتجاهل مشاركة مريض ودعماً مختاراً.' },
      { en: 'Correct — capable patient preference respected if others privacy protected too.', ar: 'صحيح — تفضيل مريض قادر يحترم إن حميت خصوصية آخرين أيضاً.' },
      { en: 'Visiting hours do not limit chosen presence during conversations.', ar: 'ساعات زيارة لا تحد حضوراً مختاراً أثناء محادثات.' },
    ],
  },
  'q-L01-025-04': {
    vignette: { en: 'Nurse offers discharge choice she knows cannot happen tomorrow.', ar: 'تعرض ممرضة اختيار خروج تعرف أنه لن يحدث غداً.' },
    optionRationales: [
      { en: 'False choice undermines compliance once patient discovers deception later.', ar: 'اختيار كاذب يقوض امتثالاً عندما يكتشف مريض خداعاً لاحقاً.' },
      { en: 'Deception may save minutes now but costs trust later.', ar: 'خداع قد يوفر دقائق الآن لكن يكلف ثقة لاحقاً.' },
      { en: 'Policy never requires offering options that cannot be honoured.', ar: 'سياسة لا تتطلب أبداً عرض خيارات لا يمكن الوفاء بها.' },
      { en: 'Correct — false expectations undermine trust when promised choice disappears inevitably.', ar: 'صحيح — توقعات كاذبة تقوض ثقة عندما يختفي اختيار موعود حتماً.' },
    ],
  },
  'q-L01-025-05': {
    vignette: { en: 'Capable patient insists leaving against medical advice this evening.', ar: 'يصر مريض قادر مغادرة ضد نصيحة طبية هذا مساء.' },
    optionRationales: [
      { en: 'Correct — explain risks, document discussion and respect competent decision made.', ar: 'صحيح — اشرح مخاطر، وثق مناقشة، واحترم قراراً قادراً متخذاً.' },
      { en: 'Physically preventing competent adult leaving is unlawful detention risk.', ar: 'منع بالغ قادر جسدياً مغادرة خطر احتجاز غير قانوني.' },
      { en: 'Security restraint cannot override competent refusal of admission itself.', ar: 'تقييد أمن لا يستطيع تجاوز رفض قادر دخولاً نفسه.' },
      { en: 'Family consent is irrelevant to competent adult leaving decision.', ar: 'موافقة عائلة لا صلة لها بقرار مغادرة بالغ قادر.' },
    ],
  },
  'q-L01-025-06': {
    vignette: { en: 'Patient demands antibiotic for clearly viral common cold illness.', ar: 'يطالب مريض مضاداً حيوياً لنزلة برد فيروسية واضحة.' },
    optionRationales: [
      { en: 'Immediate discharge punishes request instead of explaining treatment rationale.', ar: 'خروج فوري يعاقب طلباً بدلاً من شرح منطق علاج.' },
      { en: 'Requested treatment is not owed when clinically not indicated.', ar: 'علاج مطلوب غير مستحق عندما لا يستطب سريرياً.' },
      { en: 'Rights remain: explanation, respectful care and review access persist.', ar: 'حقوق تبقى: شرح ورعاية محترمة ووصول مراجعة تستمر.' },
      { en: 'Correct — information and second opinion are owed, not any intervention.', ar: 'صحيح — معلومات ورأي ثانٍ مستحقان، لا أي تدخل.' },
    ],
  },
  'q-L01-025-07': {
    vignette: { en: 'Visitor refuses leave while patient undergoes intimate procedure today.', ar: 'يرفض زائر مغادرة بينما يخضع مريض لإجراء حميم اليوم.' },
    optionRationales: [
      { en: 'Nurse convenience never outranks patient privacy and consent rights.', ar: 'راحة ممرضة لا تتفوق أبداً خصوصية مريض وحقوق موافقة.' },
      { en: 'Visitor wishes subordinate to patient consent about who stays.', ar: 'رغبات زائر تابعة لموافقة مريض حول من يبقى.' },
      { en: 'Correct — patient dignity, privacy and consent take priority during procedure.', ar: 'صحيح — كرامة مريض وخصوصيته وموافقته أولوية أثناء إجراء.' },
      { en: 'Policy supports privacy, but patient rights are underlying reason.', ar: 'سياسة تدعم خصوصية، لكن حقوق مريض سبب أساسي.' },
    ],
  },
  'q-L01-025-08': {
    vignette: { en: 'Patient requests single room; ward has none available tonight.', ar: 'يطلب مريض غرفة مفردة؛ لا يملك جناح أياً متاحة الليلة.' },
    optionRationales: [
      { en: 'Correct — explain honestly, maximise privacy possible and record request made.', ar: 'صحيح — اشرح بصدق، عظم خصوصية ممكنة وسجل طلباً مقدماً.' },
      { en: 'Promising tomorrow room may create another false expectation harm.', ar: 'وعد غرفة غداً قد يخلق ضرر توقع كاذب آخر.' },
      { en: 'Calling request unreasonable dismisses legitimate privacy need without respect.', ar: 'وصف طلب غير معقول يرفض حاجة خصوصية مشروعة دون احترام.' },
      { en: 'Ignoring request leaves need unrecorded and trust damaged unnecessarily.', ar: 'تجاهل طلب يترك حاجة غير مسجلة وثقة متضررة دون داعٍ.' },
    ],
  },
  'q-L01-025-09': {
    vignette: { en: 'Nurse asks what matters most about admission to patient.', ar: 'تسأل ممرضة ما يهم أكثر حول دخول لمريض.' },
    optionRationales: [
      { en: 'Ward history does not reveal patient priorities for care.', ar: 'تاريخ جناح لا يكشف أولويات مريض رعاية.' },
      { en: 'Nurse preference is minor beside patient goals for admission.', ar: 'تفضيل ممرضة صغير بجانب أهداف مريض دخول.' },
      { en: 'Correct — what matters most lets plan serve patient life priorities.', ar: 'صحيح — ما يهم أكثر يتيح خطة خدمة أولويات حياة مريض.' },
      { en: 'Insurance status does not define participation in care decisions.', ar: 'حالة تأمين لا تعرف مشاركة قرارات رعاية.' },
    ],
  },
  'q-L01-025-10': {
    vignette: { en: 'Team discusses diagnosis over patient as if absent completely.', ar: 'يناقش فريق تشخيصاً فوق مريض كأنه غائب كلياً.' },
    optionRationales: [
      { en: 'Correct — talking as if absent erodes dignity and participation quietly.', ar: 'صحيح — كلام كأنه غائب ينخر كرامة ومشاركة بهدوء.' },
      { en: 'Documenting refusal protects patient choice and team awareness appropriately.', ar: 'توثيق رفض يحمي اختيار مريض ووعي فريق مناسباً.' },
      { en: 'Meal choice is everyday participation supporting dignity and autonomy.', ar: 'اختيار وجبة مشاركة يومية تدعم كرامة واستقلالية.' },
      { en: 'Explaining delay respects patient time and information rights clearly.', ar: 'شرح تأخير يحترم وقت مريض وحقوق معلومات بوضوح.' },
    ],
  },
  'q-L01-025-11': {
    vignette: { en: 'Single room unavailable despite patient strong privacy need tonight.', ar: 'غرفة مفردة غير متاحة رغم حاجة مريض خصوصية قوية الليلة.' },
    optionRationales: [
      { en: 'Pretending right met deceives patient and hides system gap.', ar: 'ادعاء حق مستوفى يخدع مريضاً ويخفي فجوة نظام.' },
      { en: 'Correct — explain limit honestly, protect what possible and document gap.', ar: 'صحيح — اشرح حداً بصدق، احم ما يمكن ووثق فجوة.' },
      { en: 'Blaming organisation deflects nurse responsibility to maximise practical protection.', ar: 'لوم منظمة يحرف مسؤولية ممرضة تعظيم حماية عملية.' },
      { en: 'Avoiding conversation leaves patient uninformed and right unaddressed entirely.', ar: 'تجنب محادثة يترك مريضاً غير مطلع وحقاً غير معالج كلياً.' },
    ],
  },
  'q-L01-025-12': {
    vignette: { en: 'Confused dying patient cannot ask curtain be closed herself.', ar: 'لا تستطيع مريضة محتضرة مرتبكة طلب إغلاق ستارة بنفسها.' },
    optionRationales: [
      { en: 'Dignity matters awake or asleep; dependence increases protection need.', ar: 'كرامة تهم يقظة أو نائمة؛ اعتماد يزيد حاجة حماية.' },
      { en: 'Correct — dignity matters most when patient cannot demand it herself.', ar: 'صحيح — كرامة تهم أكثر عندما لا تستطيع مريضة طلبها بنفسها.' },
      { en: 'Busy ward pressure never makes dignity optional luxury item.', ar: 'ضغط جناح مزدحم لا يجعل كرامة رفاهية اختيارية أبداً.' },
      { en: 'Family helps, but nurse duty protects dignity every shift.', ar: 'عائلة تساعد، لكن واجب ممرضة يحمي كرامة كل مناوبة.' },
    ],
  },
  // quiz-NV-L01-026 — Informed Consent and the Nurse’s Responsibilities
  'q-L01-026-01': {
    vignette: { en: 'Patient signs form after pressure from relatives in corridor.', ar: 'يوقع مريض نموذجاً بعد ضغط أقارب في ممر.' },
    optionRationales: [
      { en: 'Age, insurance and diagnosis do not make consent valid.', ar: 'عمر وتأمين وتشخيص لا تجعل موافقة صالحة.' },
      { en: 'Signature, witness and date record process, not validity itself.', ar: 'توقيع وشاهد وتاريخ يسجلون عملية، لا صلاحية نفسها.' },
      { en: 'Family agreement and form cannot replace patient voluntary informed choice.', ar: 'اتفاق عائلة ونموذج لا يستبدلان اختيار مريض طوعياً مستنيراً.' },
      { en: 'Correct — capacity, adequate information and voluntariness make consent valid together.', ar: 'صحيح — قدرة ومعلومات كافية وطوعية تجعل موافقة صالحة معاً.' },
    ],
  },
  'q-L01-026-02': {
    vignette: { en: 'Surgeon explains operation risks, benefits and alternatives to patient.', ar: 'يشرح جراح مخاطر عملية وفوائدها وبدائلها لمريض.' },
    optionRationales: [
      { en: 'Correct — person performing procedure obtains consent, knowing risks and alternatives.', ar: 'صحيح — شخص يؤدي إجراء يحصل موافقة، عارفاً مخاطر وبدائل.' },
      { en: 'Admitting nurse verifies and witnesses, not obtains operator consent.', ar: 'ممرضة دخول تتحقق وتشهد، لا تحصل موافقة مشغل.' },
      { en: 'Family cannot obtain consent for competent adult patient himself.', ar: 'عائلة لا تستطيع حصول موافقة عن مريض بالغ قادر نفسه.' },
      { en: 'Ward clerk handles administration, not clinical consent discussion responsibility.', ar: 'موظف جناح يدبر إدارة، لا مسؤولية مناقشة موافقة سريرية.' },
    ],
  },
  'q-L01-026-03': {
    vignette: { en: 'Nurse is asked witness signature on consent form today.', ar: 'تُطلب ممرضة شهادة توقيع نموذج موافقة اليوم.' },
    optionRationales: [
      { en: 'Correct — confirm understanding and opportunity questions before witnessing signature given.', ar: 'صحيح — أكد فهماً وفرصة أسئلة قبل شهادة توقيع معطى.' },
      { en: 'Ink colour is clerical detail, not consent validity substance.', ar: 'لون حبر تفصيل كتابي، لا جوهر صلاحية موافقة.' },
      { en: 'Family agreement does not prove patient understands procedure proposed.', ar: 'اتفاق عائلة لا يثبت فهم مريض إجراءً مقترحاً.' },
      { en: 'Operating list timing does not confirm informed voluntary consent.', ar: 'توقيت قائمة عمليات لا يؤكد موافقة طوعية مستنيرة.' },
    ],
  },
  'q-L01-026-04': {
    vignette: { en: 'Signed patient admits he does not understand operation planned.', ar: 'يعترف مريض موقع أنه لا يفهم عملية مخططة.' },
    optionRationales: [
      { en: 'Nurse may reinforce, but operator must explain risks again.', ar: 'قد تعزز ممرضة، لكن يجب أن يشرح مشغل مخاطر مجدداً.' },
      { en: 'Signed form does not cure lack of understanding present.', ar: 'نموذج موقع لا يعالج غياب فهم حاضراً.' },
      { en: 'Correct — stop and arrange clinician explain again before proceeding further.', ar: 'صحيح — توقف ورتب شرح طبيب مجدداً قبل مضي أبعد.' },
      { en: 'Family explanation cannot replace operator answering patient questions directly.', ar: 'شرح عائلة لا يستبدل إجابة مشغل أسئلة مريض مباشرة.' },
    ],
  },
  'q-L01-026-05': {
    vignette: { en: 'Patient understands, retains, weighs and communicates treatment decision clearly.', ar: 'يفهم مريض ويحتفظ ويزن ويبلغ قرار علاج بوضوح.' },
    optionRationales: [
      { en: 'Agreeing clinician is not capacity; disagreement can be capable.', ar: 'موافقة طبيب ليست قدرة؛ خلاف قد يكون قادراً.' },
      { en: 'Age thresholds vary; functional ability matters for this decision.', ar: 'حدود عمر تختلف؛ قدرة وظيفية تهم لهذا قرار.' },
      { en: 'Correct — understanding, retaining, weighing and communicating define capacity to consent.', ar: 'صحيح — فهم واحتفاظ ووزن وإبلاغ تعرف قدرة موافقة.' },
      { en: 'Family presence may support, but capacity is patient functional ability.', ar: 'حضور عائلة قد يدعم، لكن قدرة مريض وظيفية.' },
    ],
  },
  'q-L01-026-06': {
    vignette: { en: 'Unconscious bleeding patient needs immediate surgery to survive tonight.', ar: 'يحتاج مريض نازف فاقد وعي جراحة فورية للبقاء الليلة.' },
    optionRationales: [
      { en: 'Surgeon preference alone never justifies treating unconscious patient invasively.', ar: 'تفضيل جراح وحده لا يبرر أبداً علاج مريض فاقد وعي تدخلياً.' },
      { en: 'Relative signature alone is not substitute legal consent generally.', ar: 'توقيع قريب وحده ليس موافقة قانونية بديلة عموماً.' },
      { en: 'Correct — necessity justifies immediate treatment, limited to what cannot wait.', ar: 'صحيح — ضرورة تبرر علاجاً فورياً، محدوداً بما لا ينتظر.' },
      { en: 'Hospital policy cannot create necessity where treatment can wait.', ar: 'سياسة مستشفى لا تخلق ضرورة حيث يستطيع علاج انتظار.' },
    ],
  },
  'q-L01-026-07': {
    vignette: { en: 'Consent discussion covers benefits, risks, alternatives and recovery expectations.', ar: 'تغطي مناقشة موافقة فوائد ومخاطر وبدائل وتوقعات تعافٍ.' },
    optionRationales: [
      { en: 'Benefits only hide material risks patient needs weigh decision.', ar: 'فوائد فقط تخفي مخاطر جوهرية يحتاج مريض وزن قرار.' },
      { en: 'Correct — benefits, material risks, alternatives including none, and recovery required.', ar: 'صحيح — فوائد ومخاطر جوهرية وبدائل شاملة عدم علاج وتعافٍ مطلوبة.' },
      { en: 'Risks only omit benefits and alternatives needed weighing choice.', ar: 'مخاطر فقط تحذف فوائد وبدائل مطلوبة وزن اختيار.' },
      { en: 'Cost matters sometimes, but clinical risks alternatives remain essential.', ar: 'تكلفة تهم أحياناً، لكن مخاطر سريرية وبدائل تظل أساسية.' },
    ],
  },
  'q-L01-026-08': {
    vignette: { en: 'Morning after signing, patient withdraws consent for operation today.', ar: 'صباح بعد توقيع، يسحب مريض موافقة عملية اليوم.' },
    optionRationales: [
      { en: 'Signature is evidence, not irrevocable contract binding patient body.', ar: 'توقيع دليل، لا عقد غير قابل إلغاء يلزم جسم مريض.' },
      { en: 'Correct — consent can withdraw anytime; respect and document withdrawal immediately.', ar: 'صحيح — موافقة قد تسحب أي وقت؛ احترم ووثق سحباً فوراً.' },
      { en: 'Withdrawal remains possible after anaesthesia discussion before procedure starts.', ar: 'سحب يبقى ممكناً بعد مناقشة تخدير قبل بدء إجراء.' },
      { en: 'Family agreement is not required for competent withdrawal decision.', ar: 'اتفاق عائلة غير مطلوب لقرار سحب قادر.' },
    ],
  },
  'q-L01-026-09': {
    vignette: { en: 'Relative signs quickly for competent adult awaiting procedure today.', ar: 'يوقع قريب بسرعة عن بالغ قادر ينتظر إجراءً اليوم.' },
    optionRationales: [
      { en: 'Correct — competent adult must consent himself; relative substitution invalidates consent.', ar: 'صحيح — يجب أن يوافق بالغ قادر بنفسه؛ استبدال قريب يبطل موافقة.' },
      { en: 'Relatives signing routinely would erase competent adult autonomy rights.', ar: 'توقيع أقارب روتينياً يمحو حقوق استقلالية بالغ قادر.' },
      { en: 'Extra witnesses cannot cure wrong person signing consent form.', ar: 'شهود إضافيون لا يعالجون توقيع شخص خاطئ نموذج موافقة.' },
      { en: 'Typed form still lacks patient own informed voluntary agreement.', ar: 'نموذج مطبوع ما زال يفتقد اتفاق مريض طوعياً مستنيراً.' },
    ],
  },
  'q-L01-026-10': {
    vignette: { en: 'Uninformed patient goes home unsure which symptoms need help.', ar: 'يعود مريض غير مطلع منزلاً غير متأكد أي أعراض تحتاج مساعدة.' },
    optionRationales: [
      { en: 'Late filing is administrative; unprepared recovery harms patient directly.', ar: 'إيداع متأخر إداري؛ تعافٍ غير محضر يضر مريضاً مباشرة.' },
      { en: 'Correct — unprepared patient may miss complications and recovery actions needed.', ar: 'صحيح — مريض غير محضر قد يفوت مضاعفات وأفعال تعافٍ مطلوبة.' },
      { en: 'Procedure length is minor beside unsafe uninformed recovery participation.', ar: 'طول إجراء صغير بجانب مشاركة تعافٍ غير مطلعة غير آمنة.' },
      { en: 'Paperwork burden does not capture patient harm from ignorance.', ar: 'عبء أوراق لا يلتقط ضرر مريض من جهل.' },
    ],
  },
  'q-L01-026-11': {
    vignette: { en: 'Patient speaks another language and faces complex surgery consent.', ar: 'يتحدث مريض لغة أخرى ويواجه موافقة جراحة معقدة.' },
    optionRationales: [
      { en: 'Signature without explanation is not informed consent at all.', ar: 'توقيع دون شرح ليس موافقة مستنيرة إطلاقاً.' },
      { en: 'Bilingual relatives may filter, mistranslate or pressure patient decision.', ar: 'أقارب ثنائيو لغة قد يصفون أو يخطئون ترجمة أو يضغطون قرار مريض.' },
      { en: 'Louder explanation does not create understanding across language barrier.', ar: 'شرح أعلى صوتاً لا يخلق فهماً عبر حاجز لغة.' },
      { en: 'Correct — professional interpreter and understandable information make consent informed validly.', ar: 'صحيح — مترجم مهني ومعلومات مفهومة تجعلان موافقة مستنيرة صالحة.' },
    ],
  },
  'q-L01-026-12': {
    vignette: { en: 'Written form is filed after long consent conversation ends.', ar: 'يُحفظ نموذج مكتوب بعد انتهاء محادثة موافقة طويلة.' },
    optionRationales: [
      { en: 'Form does not remove assessing capacity for this decision.', ar: 'نموذج لا يزيل تقييم قدرة لهذا قرار.' },
      { en: 'Signed form alone is not always legally sufficient consent.', ar: 'نموذج موقع وحده ليس دائماً موافقة كافية قانونياً.' },
      { en: 'Written consent is not required for every routine care act.', ar: 'موافقة مكتوبة غير مطلوبة لكل فعل رعاية روتيني.' },
      { en: 'Correct — form records conversation; conversation itself is consent process substance.', ar: 'صحيح — نموذج يسجل محادثة؛ محادثة نفسها جوهر عملية موافقة.' },
    ],
  },
  // quiz-NV-L01-027 — Confidentiality, Privacy and Health Information Protection
  'q-L01-027-01': {
    vignette: { en: 'Patient controls who sees record; nurse must protect information.', ar: 'يتحكم مريض بمن يرى سجلاً؛ يجب أن تحمي ممرضة معلومات.' },
    optionRationales: [
      { en: 'Correct — privacy is patient control right; confidentiality is professional protection duty.', ar: 'صحيح — خصوصية حق تحكم مريض؛ سرية واجب حماية مهني.' },
      { en: 'They relate closely, but right and duty are distinct.', ar: 'يرتبطان وثيقاً، لكن حقاً وواجباً مميزان.' },
      { en: 'Privacy covers information access too, not bodies only ever.', ar: 'خصوصية تغطي وصول معلومات أيضاً، لا أجساداً فقط أبداً.' },
      { en: 'Confidentiality covers spoken information too, not written records only.', ar: 'سرية تغطي معلومات منطوقة أيضاً، لا سجلات مكتوبة فقط.' },
    ],
  },
  'q-L01-027-02': {
    vignette: { en: 'Shared bay patients overhear neighbouring bed conversations during rounds.', ar: 'يسمع مرضى عنبر مشترك محادثات سرير مجاور أثناء جولات.' },
    optionRationales: [
      { en: 'Being overheard risk does not abolish confidentiality duty owed.', ar: 'خطر سماع لا يلغي واجب سرية مستحقاً.' },
      { en: 'Correct — limited physical privacy leaves informational confidentiality fully intact still.', ar: 'صحيح — خصوصية جسدية محدودة تترك سرية معلومات سليمة كلياً.' },
      { en: 'Patient need not object before nurse protects confidential information.', ar: 'لا يحتاج مريض اعتراضاً قبل حماية ممرضة معلومات سرية.' },
      { en: 'Confidentiality lasts beyond stay; discharge does not end duty.', ar: 'سرية تدوم بعد إقامة؛ خروج لا ينهي واجباً.' },
    ],
  },
  'q-L01-027-03': {
    vignette: { en: 'Colleagues chat patient details in lift between ward floors.', ar: 'يتحدث زملاء تفاصيل مريض في مصعد بين طوابق جناح.' },
    optionRationales: [
      { en: 'Correct — casual lift, corridor and handover talk is commonest breach.', ar: 'صحيح — كلام مصعد وممر وتسليم عابر انتهاك أشيع.' },
      { en: 'Deliberate hacking is serious but far less common everyday.', ar: 'اختراق متعمد خطير لكن أقل شيوعاً يومياً بكثير.' },
      { en: 'Legitimate transfer to treating hospital is authorised care sharing.', ar: 'نقل شرعي لمستشفى معالج مشاركة رعاية مصرحة.' },
      { en: 'Properly anonymised research publication is not common confidentiality breach.', ar: 'نشر بحث مجهول مناسباً ليس انتهاك سرية شائعاً.' },
    ],
  },
  'q-L01-027-04': {
    vignette: { en: 'Relative phones asking patient test results this afternoon today.', ar: 'يتصل قريب سائلاً نتائج اختبار مريض بعد ظهر اليوم.' },
    optionRationales: [
      { en: 'Family status alone creates no entitlement to patient results.', ar: 'حالة عائلة وحدها لا تخلق استحقاق نتائج مريض.' },
      { en: 'Correct — check patient authorised sharing with that relative before disclosing.', ar: 'صحيح — افحص إذن مريض مشاركة مع ذلك قريب قبل كشف.' },
      { en: 'Refusing all speech is unhelpful; offer ask patient first.', ar: 'رفض كل كلام غير مفيد؛ اعرض سؤال مريض أولاً.' },
      { en: 'Relative reading chart directly is unauthorised record access breach.', ar: 'قراءة قريب سجلاً مباشرة انتهاك وصول سجل غير مصرح.' },
    ],
  },
  'q-L01-027-05': {
    vignette: { en: 'Patient threatens serious harm to identifiable person outside hospital.', ar: 'يهدد مريض ضرراً خطيراً لشخص محدد خارج مستشفى.' },
    optionRationales: [
      { en: 'Difficult behaviour does not justify disclosing confidential information punitively.', ar: 'سلوك صعب لا يبرر كشف معلومات سرية عقابياً.' },
      { en: 'Colleague request alone needs care-related need-to-know justification.', ar: 'طلب زميل وحده يحتاج تبرير حاجة معرفة رعاية.' },
      { en: 'Correct — law or serious risk others can justify limited disclosure.', ar: 'صحيح — قانون أو خطر خطير آخرين قد يبرر كشفاً محدوداً.' },
      { en: 'Relative request does not override patient confidentiality without authorisation.', ar: 'طلب قريب لا يتجاوز سرية مريض دون إذن.' },
    ],
  },
  'q-L01-027-06': {
    vignette: { en: 'Nurse posts identifiable rare case details after difficult shift.', ar: 'تنشر ممرضة تفاصيل حالة نادرة قابلة تحديد بعد مناوبة صعبة.' },
    optionRationales: [
      { en: 'Correct — identification by detail breaches confidentiality even without name used.', ar: 'صحيح — تحديد بتفصيل ينتهك سرية حتى دون اسم مستخدم.' },
      { en: 'No name does not prevent identification through rare details.', ar: 'غياب اسم لا يمنع تحديداً عبر تفاصيل نادرة.' },
      { en: 'Colleague complaint discovers breach; posting itself commits it already.', ar: 'شكوى زميل تكتشف انتهاكاً؛ نشر نفسه يرتكبه بالفعل.' },
      { en: 'Patient seeing post is not required for breach occurrence.', ar: 'رؤية مريض منشوراً غير مطلوبة لحدوث انتهاك.' },
    ],
  },
  'q-L01-027-07': {
    vignette: { en: 'Shared login remains open on ward computer all shift.', ar: 'يبقى دخول مشترك مفتوحاً حاسوب جناح كل مناوبة.' },
    optionRationales: [
      { en: 'Shared login destroys accountability for access and record entries.', ar: 'دخول مشترك يدمر مساءلة وصول وإدخالات سجل.' },
      { en: 'Leaving screen open exposes records to anyone passing by.', ar: 'ترك شاشة مفتوحة يعرض سجلات لأي مار.' },
      { en: 'Correct — logging out and never sharing passwords protects electronic records.', ar: 'صحيح — تسجيل خروج وعدم مشاركة كلمات مرور يحمي سجلات إلكترونية.' },
      { en: 'Written password invites unauthorised access under nurse identity falsely.', ar: 'كلمة مرور مكتوبة تدعو وصولاً غير مصرح بهوية ممرضة زوراً.' },
    ],
  },
  'q-L01-027-08': {
    vignette: { en: 'Nurse wants open celebrity record from pure curiosity today.', ar: 'تريد ممرضة فتح سجل مشهور من فضول محض اليوم.' },
    optionRationales: [
      { en: 'Out-of-hours curiosity is still unauthorised access and breach.', ar: 'فضول خارج ساعات ما زال وصولاً غير مصرح وانتهاكاً.' },
      { en: 'Discretion does not authorise access without care relationship need.', ar: 'كتمان لا يأذن وصولاً دون حاجة علاقة رعاية.' },
      { en: 'Celebrity status increases temptation, never creates access right legitimately.', ar: 'حالة مشهور تزيد إغراءً، لا تخلق حق وصول شرعياً أبداً.' },
      { en: 'Correct — access requires care relationship; curiosity is detectable breach always.', ar: 'صحيح — وصول يتطلب علاقة رعاية؛ فضول انتهاك قابل كشف دائماً.' },
    ],
  },
  'q-L01-027-09': {
    vignette: { en: 'Physiotherapist needs mobility information, not full psychiatric history details.', ar: 'يحتاج أخصائي علاج طبيعي معلومات حركة، لا تفاصيل تاريخ نفسي كاملة.' },
    optionRationales: [
      { en: 'Sharing everything exceeds need and breaches minimum necessary principle.', ar: 'مشاركة كل شيء تتجاوز حاجة وتنتهك مبدأ حد أدنى ضروري.' },
      { en: 'Correct — share only information needed for purpose, minimum necessary principle.', ar: 'صحيح — شارك فقط معلومات مطلوبة غرضاً، مبدأ حد أدنى ضروري.' },
      { en: 'Sharing nothing blocks legitimate care coordination within treating team.', ar: 'مشاركة لا شيء تعيق تنسيق رعاية شرعياً داخل فريق معالج.' },
      { en: 'Verbal sharing still needs minimum necessary limitation applied carefully.', ar: 'مشاركة شفوية ما زالت تحتاج حداً أدنى ضرورياً مطبقاً بعناية.' },
    ],
  },
  'q-L01-027-10': {
    vignette: { en: 'Family requests deceased patient information months after death occurred.', ar: 'تطلب عائلة معلومات مريض متوفى شهوراً بعد حدوث وفاة.' },
    optionRationales: [
      { en: 'Correct — confidentiality continues after death; disclosure remains legally limited carefully.', ar: 'صحيح — سرية تستمر بعد وفاة؛ كشف يبقى محدوداً قانونياً بعناية.' },
      { en: 'Death does not end confidentiality duty owed patient record.', ar: 'وفاة لا تنهي واجب سرية مستحقاً سجل مريض.' },
      { en: 'One-year limit is invented; duty persists beyond death indefinitely.', ar: 'حد سنة مخترع؛ واجب يستمر بعد وفاة لأجل غير مسمى.' },
      { en: 'Family asking does not itself authorise unrestricted disclosure access.', ar: 'سؤال عائلة لا يأذن نفسه وصول كشف غير مقيد.' },
    ],
  },
  'q-L01-027-11': {
    vignette: { en: 'Unknown caller asks nurse discuss patient case by phone.', ar: 'يسأل متصل مجهول ممرضة مناقشة حالة مريض هاتفياً.' },
    optionRationales: [
      { en: 'Personal phone corridor conversation risks overhearing and unverified identity.', ar: 'محادثة هاتف شخصي ممر تخاطر سماعاً وهوية غير متحقق.' },
      { en: 'Full details to unverified caller risks impersonation and breach.', ar: 'تفاصيل كاملة لمتصل غير متحقق تخاطر انتحالاً وانتهاكاً.' },
      { en: 'Avoiding all phone contact blocks legitimate care communication unnecessarily.', ar: 'تجنب كل اتصال هاتفي يعيق تواصل رعاية شرعياً دون داعٍ.' },
      { en: 'Correct — confirm caller identity and share only needed information safely.', ar: 'صحيح — أكد هوية متصل وشارك فقط معلومات مطلوبة بأمان.' },
    ],
  },
  'q-L01-027-12': {
    vignette: { en: 'Nurse shares information legitimately and records disclosure details afterwards.', ar: 'تشارك ممرضة معلومات شرعياً وتسجل تفاصيل كشف بعدها.' },
    optionRationales: [
      { en: 'Documentation cannot prevent every breach, only evidence legitimate sharing.', ar: 'توثيق لا يستطيع منع كل انتهاك، فقط إثبات مشاركة شرعية.' },
      { en: 'Documentation does not replace consent or lawful disclosure basis.', ar: 'توثيق لا يستبدل موافقة أو أساس كشف قانونياً.' },
      { en: 'Correct — record shows what shared, with whom and why exactly.', ar: 'صحيح — سجل يظهر ما شارك ومع من ولماذا بالضبط.' },
      { en: 'Billing record purpose is minor beside accountability for disclosure.', ar: 'غرض سجل فوترة صغير بجانب مساءلة كشف.' },
    ],
  },
  // quiz-NV-L01-028 — Legal Issues in Nursing
  'q-L01-028-01': {
    vignette: { en: 'Claim alleges nurse owed care, breached it, caused injury.', ar: 'تدعي دعوى ممرضة مدينة رعاية، أخلت بها، سببت إصابة.' },
    optionRationales: [
      { en: 'Consent and outcome do not prove negligence without breach causation.', ar: 'موافقة ونتيجة لا تثبتان إهمالاً دون إخلال وسببية.' },
      { en: 'Intent and apology are not negligence elements; breach causation matter.', ar: 'نية واعتذار ليسا عنصري إهمال؛ إخلال وسببية يهمان.' },
      { en: 'Complaint and cost do not replace duty breach causation harm.', ar: 'شكوى وتكلفة لا تستبدلان واجباً وإخلالاً وسببية وضرراً.' },
      { en: 'Correct — duty, breach, causation and harm all prove negligence together.', ar: 'صحيح — واجب وإخلال وسببية وضرر كلها تثبت إهمالاً معاً.' },
    ],
  },
  'q-L01-028-02': {
    vignette: { en: 'New nurse practice compared with peers in similar circumstances.', ar: 'تقارن ممارسة ممرضة جديدة بزملاء ظروف مشابهة.' },
    optionRationales: [
      { en: 'Most senior nurse sets aspiration, not legal reasonable standard.', ar: 'ممرضة أرفع تضع طموحاً، لا معياراً قانونياً معقولاً.' },
      { en: 'Perfection is not legal standard expected of human nurses.', ar: 'كمال ليس معياراً قانونياً متوقعاً ممرضين بشراً.' },
      { en: 'Correct — reasonably competent nurse similar circumstances is judging standard applied.', ar: 'صحيح — ممرضة كفؤة معقولاً ظروف مشابهة معيار حكم مطبق.' },
      { en: 'Textbook ideal ignores staffing, acuity and real circumstances context.', ar: 'مثال كتاب يتجاهل طاقماً وحدة وسياق ظروف حقيقية.' },
    ],
  },
  'q-L01-028-03': {
    vignette: { en: 'Patient dies despite timely correct assessment, escalation and treatment.', ar: 'يموت مريض رغم تقييم وتصعيد وعلاج صحيحين في وقتها.' },
    optionRationales: [
      { en: 'Doctor absence alone does not prove breach or causation.', ar: 'غياب طبيب وحده لا يثبت إخلالاً أو سببية.' },
      { en: 'Poor outcome alone does not prove fault or negligence.', ar: 'نتيجة سيئة وحدها لا تثبت خطأً أو إهمالاً.' },
      { en: 'Family complaint triggers review, not automatic negligence finding legally.', ar: 'شكوى عائلة تثير مراجعة، لا نتيجة إهمال تلقائية قانونياً.' },
      { en: 'Correct — bad outcome alone is not negligence without breach causation.', ar: 'صحيح — نتيجة سيئة وحدها ليست إهمالاً دون إخلال وسببية.' },
    ],
  },
  'q-L01-028-04': {
    vignette: { en: 'Care given overnight was never written in patient record.', ar: 'رعاية مقدمة ليلاً لم تُكتب أبداً سجل مريض.' },
    optionRationales: [
      { en: 'Signing entries supports accountability and identifies record author clearly.', ar: 'توقيع إدخالات يدعم مساءلة ويحدد مؤلف سجل بوضوح.' },
      { en: 'Detailed contemporaneous recording strengthens, not weakens, defence evidence later.', ar: 'تسجيل معاصر مفصل يقوي، لا يضعف، دليل دفاع لاحقاً.' },
      { en: 'Ink colour is trivial beside missing care record entirely.', ar: 'لون حبر تافه بجانب سجل رعاية مفقود كلياً.' },
      { en: 'Correct — unrecorded care is difficult demonstrate happened when reviewed later.', ar: 'صحيح — رعاية غير مسجلة يصعب إثبات حدوثها عند مراجعة لاحقاً.' },
    ],
  },
  'q-L01-028-05': {
    vignette: { en: 'Nurse remembers morning assessment while writing evening notes today.', ar: 'تتذكر ممرضة تقييم صباح أثناء كتابة ملاحظات مساء اليوم.' },
    optionRationales: [
      { en: 'Correct — mark late entry with actual writing time, honestly recorded.', ar: 'صحيح — علّم إدخالاً متأخراً بوقت كتابة فعلي، مسجلاً بصدق.' },
      { en: 'Backdating falsifies record timing and undermines credibility if discovered.', ar: 'تأريخ رجعي يزور توقيت سجل ويقوض مصداقية إن اكتشف.' },
      { en: 'Omitting assessment loses clinical information team may need later.', ar: 'حذف تقييم يفقد معلومات سريرية قد يحتاجها فريق لاحقاً.' },
      { en: 'Undated separate sheet cannot anchor entry in care timeline.', ar: 'ورقة منفصلة غير مؤرخة لا تستطيع تثبيت إدخال خط رعاية.' },
    ],
  },
  'q-L01-028-06': {
    vignette: { en: 'Wrong word appears in paper nursing record entry today.', ar: 'تظهر كلمة خاطئة إدخال سجل تمريض ورقي اليوم.' },
    optionRationales: [
      { en: 'Using correction fluid hides original and looks like concealment later.', ar: 'سائل تصحيح يخفي أصلاً ويبدو إخفاءً لاحقاً.' },
      { en: 'Correct — single line, correction, initials and date preserve original legibility.', ar: 'صحيح — خط واحد وتصحيح وأحرف وتاريخ تحفظ قراءة أصل.' },
      { en: 'Overwriting destroys original wording and looks like record falsification.', ar: 'كتابة فوق تدمر صياغة أصل وتبدو تزوير سجل.' },
      { en: 'Tearing page removes evidence and creates serious suspicion immediately.', ar: 'تمزيق صفحة يزيل دليلاً ويخلق شكاً خطيراً فوراً.' },
    ],
  },
  'q-L01-028-07': {
    vignette: { en: 'Patient refuses prescribed treatment after risks explained to him.', ar: 'يرفض مريض علاجاً موصوفاً بعد شرح مخاطر له.' },
    optionRationales: [
      { en: 'Recording nothing leaves team unaware and choice unprotected legally.', ar: 'تسجيل لا شيء يترك فريقاً غير واعٍ واختياراً غير محمي قانونياً.' },
      { en: 'Word refused alone omits explanation and informed team notification.', ar: 'كلمة رفض وحدها تحذف شرحاً وإشعار فريق مطلع.' },
      { en: 'Correct — refusal, explanation given and informed person must be documented.', ar: 'صحيح — رفض وشرح مقدم وشخص مطلع يجب توثيقهم.' },
      { en: 'Calling patient difficult is judgemental, not factual refusal record.', ar: 'وصف مريض صعباً حكمي، لا سجل رفض واقعي.' },
    ],
  },
  'q-L01-028-08': {
    vignette: { en: 'Severely understaffed shift leads missed observations and delayed medicines.', ar: 'تؤدي مناوبة ناقصة طاقم بشدة مراقبات فائتة وأدوية مؤخرة.' },
    optionRationales: [
      { en: 'Understaffing does not excuse every individual error automatically ever.', ar: 'نقص طاقم لا يعذر كل خطأ فردي تلقائياً أبداً.' },
      { en: 'Correct — recorded escalated understaffing shows circumstances and organisational responsibility clearly.', ar: 'صحيح — نقص طاقم مسجل مصعد يظهر ظروفاً ومسؤولية تنظيمية بوضوح.' },
      { en: 'Staffing context is legally relevant to reasonable care circumstances.', ar: 'سياق طاقم ذو صلة قانونية بظروف رعاية معقولة.' },
      { en: 'Managers need escalation, but nurse recording protects patient too.', ar: 'مديرون يحتاجون تصعيداً، لكن تسجيل ممرضة يحمي مريضاً أيضاً.' },
    ],
  },
  'q-L01-028-09': {
    vignette: { en: 'Record describes patient rude and demanding as usual today.', ar: 'يصف سجل مريضاً فظاً ومطالباً كالمعتاد اليوم.' },
    optionRationales: [
      { en: 'Correct — judgemental opinion entry is unacceptable in clinical record documentation.', ar: 'صحيح — إدخال رأي حكمي غير مقبول توثيق سجل سريري.' },
      { en: 'Objective declined analgesia entry records fact without judgemental opinion.', ar: 'إدخال رفض مسكن موضوعي يسجل حقيقة دون رأي حكمي.' },
      { en: 'Doctor informed awaiting review records escalation action and timing.', ar: 'طبيب مطلع ينتظر مراجعة يسجل فعل تصعيد وتوقيتاً.' },
      { en: 'Measured wound description is objective clinical observation, acceptable documentation.', ar: 'وصف جرح مقاس ملاحظة سريرية موضوعية، توثيق مقبول.' },
    ],
  },
  'q-L01-028-10': {
    vignette: { en: 'Nurse asked perform procedure she was never trained doing.', ar: 'تُطلب ممرضة أداء إجراء لم تُدرب فعله أبداً.' },
    optionRationales: [
      { en: 'Doing undocumented hides incompetence and endangers patient without accountability.', ar: 'فعل دون توثيق يخفي عدم كفاءة ويعرض مريضاً خطراً دون مساءلة.' },
      { en: 'Quietly helping beyond competence risks patient and registration alike.', ar: 'مساعدة هادئة بعد كفاءة تخاطر مريضاً وتسجيلاً معاً.' },
      { en: 'Correct — decline, explain, seek competent person or training instead safely.', ar: 'صحيح — ارفض، اشرح، اطلب شخصاً كفؤاً أو تدريباً بدلاً بأمان.' },
      { en: 'Passing task junior transfers risk to even less competent colleague.', ar: 'تمرير مهمة مبتدئ ينقل خطراً لزميل أقل كفاءة.' },
    ],
  },
  'q-L01-028-11': {
    vignette: { en: 'Nurse assesses, escalates early and documents both actions contemporaneously.', ar: 'تقيم ممرضة وتصعد مبكراً وتوثق فعلين معاصراً.' },
    optionRationales: [
      { en: 'Avoiding high-risk patients abandons duty and does not reduce risk.', ar: 'تجنب مرضى عاليي خطر يهجر واجباً ولا يقلل خطراً.' },
      { en: 'Correct — assessing, escalating early and documenting both reduces legal risk most.', ar: 'صحيح — تقييم وتصعيد مبكر وتوثيق كليهما يقلل خطراً قانونياً أكثر.' },
      { en: 'End-of-shift documentation relies fading memory and loses contemporaneous detail.', ar: 'توثيق نهاية مناوبة يعتمد ذاكرة باهتة ويفقد تفصيلاً معاصراً.' },
      { en: 'Memory handover cannot evidence reasonable practice months later reviewed.', ar: 'تسليم ذاكرة لا يستطيع إثبات ممارسة معقولة بعد شهور مراجعة.' },
    ],
  },
  'q-L01-028-12': {
    vignette: { en: 'Medicine error discovered; patient needs monitoring and honest disclosure.', ar: 'يُكتشف خطأ دواء؛ يحتاج مريض مراقبة وكشفاً صادقاً.' },
    optionRationales: [
      { en: 'Correct — report, document facts honestly and seek support protects everyone.', ar: 'صحيح — إبلاغ وتوثيق حقائق بصدق وطلب دعم يحمي الجميع.' },
      { en: 'Waiting for harm delays monitoring, treatment and honest disclosure.', ar: 'انتظار ضرر يؤخر مراقبة وعلاجاً وكشفاً صادقاً.' },
      { en: 'Altering record falsifies evidence and destroys professional credibility completely.', ar: 'تغيير سجل يزور دليلاً ويدمر مصداقية مهنية كلياً.' },
      { en: 'Close colleagues discussion cannot replace reporting and patient monitoring.', ar: 'مناقشة زملاء مقربين لا تستبدل إبلاغاً ومراقبة مريض.' },
    ],
  },
};
