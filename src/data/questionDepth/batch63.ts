/**
 * Phase 63 question depth, batch 63 — quiz-NV-L18-032 (Managing Exam
 * Anxiety and Test-Day Performance), quiz-NV-L18-033 (Transition to
 * Practice and the First Year as a Nurse), quiz-NV-L18-034
 * (Professional Portfolio, CPD and Career Pathways), quiz-NV-L18-035
 * (Clinical Integration and Case Synthesis in Advanced and Global
 * Nursing Practice), quiz-NV-L18-036 (Advanced Practice Review, Exam
 * Preparation and Safety Synthesis) and quiz-NV-L01-001 (History of
 * Nursing).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH63_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L18-032 — Managing Exam Anxiety and Test-Day Performance
  'q-L18-032-01': {
    vignette: { en: 'A candidate rereads one simple stem repeatedly without progress.', ar: 'مرشحة تعيد قراءة نص بسيط واحد مراراً دون تقدم.' },
    optionRationales: [
      { en: 'High arousal impairs recall; it never improves memory performance.', ar: 'استثارة عالية تضعف استدعاء؛ لا تحسن أداء ذاكرة أبداً.' },
      { en: 'Reading slows through rereading, not speeds up usefully.', ar: 'قراءة تبطأ عبر إعادة، لا تسرع بشكل مفيد.' },
      { en: 'Correct — narrowed working memory causes blanks and repeated rereading loops.', ar: 'صحيح — ذاكرة عاملة ضيقة تسبب فراغات وحلقات إعادة قراءة.' },
      { en: 'Blanking on known material proves anxiety is affecting her.', ar: 'فراغ في مادة معروفة يثبت قلقاً يؤثر فيها.' },
    ],
  },
  'q-L18-032-02': {
    vignette: { en: 'A student dreads the unknown format of her licensure exam.', ar: 'طالبة تخشى صيغة مجهولة لامتحان ترخيصها.' },
    optionRationales: [
      { en: 'Avoidance preserves novelty, which is what fuels her dread.', ar: 'تجنب يحفظ جدة، وهي ما يغذي خوفها.' },
      { en: 'Extra caffeine raises arousal and worsens anxious symptoms.', ar: 'كافيين إضافي يرفع استثارة ويفاقم أعراض قلق.' },
      { en: 'Last-night study adds exhaustion to unfamiliarity on exam day.', ar: 'مذاكرة ليلة أخيرة تضيف إنهاكاً لغربة يوم امتحان.' },
      { en: 'Correct — timed practice under exam conditions removes format novelty anxiety.', ar: 'صحيح — ممارسة موقوتة بظروف امتحان تزيل قلق جدة صيغة.' },
    ],
  },
  'q-L18-032-03': {
    vignette: { en: 'Her mind blanks on a topic she revised thoroughly yesterday.', ar: 'ذهنها يفرغ في موضوع راجعته بدقة أمس.' },
    optionRationales: [
      { en: 'Leaving converts a temporary blank into certain failure.', ar: 'مغادرة تحول فراغاً مؤقتاً إلى فشل مؤكد.' },
      { en: 'Instant guessing wastes a reset that could restore recall.', ar: 'تخمين فوري يهدر إعادة ضبط قد تستعيد استدعاء.' },
      { en: 'Correct — slow exhale, then reread stem for its task word.', ar: 'صحيح — زفير بطيء ثم إعادة قراءة نص لكلمة مهمته.' },
      { en: 'Other candidates cannot help inside a regulated examination.', ar: 'مرشحون آخرون لا يستطيعون مساعدة داخل امتحان منظم.' },
    ],
  },
  'q-L18-032-04': {
    vignette: { en: 'Several hard items arrive consecutively in her adaptive exam.', ar: 'أسئلة صعبة عدة تصل متتالية في امتحانها التكيفي.' },
    optionRationales: [
      { en: 'Correct — hard items appear by design in both exam formats.', ar: 'صحيح — أسئلة صعبة تظهر بتصميم في صيغتي امتحان.' },
      { en: 'Difficulty alone cannot tell her whether she is failing.', ar: 'صعوبة وحدها لا تخبرها إن كانت تفشل.' },
      { en: 'Designed difficulty is the exam working, not breaking down.', ar: 'صعوبة مصممة هي امتحان يعمل، لا يتعطل.' },
      { en: 'Restarting is impossible and would waste answered items anyway.', ar: 'إعادة بدء مستحيلة وستهدر أسئلة مجابة على أي حال.' },
    ],
  },
  'q-L18-032-05': {
    vignette: { en: 'Her heart races as the exam hall doors open.', ar: 'قلبها يتسارع بينما تفتح أبواب قاعة امتحان.' },
    optionRationales: [
      { en: 'Fast shallow breathing mimics panic and raises arousal further.', ar: 'تنفس سريع سطحي يحاكي ذعراً ويرفع استثارة أكثر.' },
      { en: 'Energy drinks add stimulants to an already racing system.', ar: 'مشروبات طاقة تضيف منبهات لجهاز متسارع أصلاً.' },
      { en: 'Breath-holding increases tension without calming vagal tone.', ar: 'حبس نفس يزيد توتراً دون تهدئة نغمة مبهمة.' },
      { en: 'Correct — longer out-breaths increase vagal tone and slow heart rate.', ar: 'صحيح — زفير أطول يزيد نغمة مبهمة ويبطئ معدل قلب.' },
    ],
  },
  'q-L18-032-06': {
    vignette: { en: 'A friend offers unprescribed beta blockers before the exam.', ar: 'صديقة تعرض حاصرات بيتا غير موصوفة قبل امتحان.' },
    optionRationales: [
      { en: 'Unprescribed medication is never a recommended exam strategy.', ar: 'دواء غير موصوف ليس استراتيجية امتحان موصى بها أبداً.' },
      { en: 'No regulator requires candidates to medicate themselves beforehand.', ar: 'لا منظم يتطلب مرشحين يداوون أنفسهم مسبقاً.' },
      { en: 'Unmonitored cardiac effects make harmless claims plainly false.', ar: 'آثار قلبية غير مراقبة تجعل ادعاءات براءة كاذبة بوضوح.' },
      { en: 'Correct — bradycardia, hypotension and masked hypoglycaemia make this risky.', ar: 'صحيح — بطء قلب وهبوط ضغط وهبوط سكر مقنع يجعل هذا خطراً.' },
    ],
  },
  'q-L18-032-07': {
    vignette: { en: 'A candidate with dyslexia needs extra examination time arranged.', ar: 'مرشحة مصابة بعسر قراءة تحتاج وقت امتحان إضافياً مرتباً.' },
    optionRationales: [
      { en: 'Exam-day requests miss administrative deadlines regulators set firmly.', ar: 'طلبات يوم امتحان تفوت مواعيد إدارية يضعها منظمون بحزم.' },
      { en: 'Correct — request adjustments early with evidence the regulator requires.', ar: 'صحيح — اطلب تكييفات مبكراً بدليل يتطلبه منظم.' },
      { en: 'Legitimate adjustments exist precisely so candidates use them.', ar: 'تكييفات مشروعة موجودة بالضبط ليستخدمها مرشحون.' },
      { en: 'Friends cannot authorise adjustments only regulators can grant.', ar: 'أصدقاء لا يستطيعون تفويض تكييفات يمنحها منظمون فقط.' },
    ],
  },
  'q-L18-032-08': {
    vignette: { en: 'She watches neighbours turning pages faster than her own.', ar: 'تراقب جيراناً يقلبون صفحات أسرع من صفحاتها.' },
    optionRationales: [
      { en: 'Grounded posture steadies breathing and reduces physical tension.', ar: 'وضعية ثابتة تثبت تنفساً وتقلل توتراً جسدياً.' },
      { en: 'Correct — pace comparison feeds falling-behind fears without useful information.', ar: 'صحيح — مقارنة إيقاع تغذي مخاوف تأخر دون معلومات مفيدة.' },
      { en: 'Flagging hard items protects time and lowers panic.', ar: 'تعليم أسئلة صعبة يحمي وقتاً ويخفض ذعراً.' },
      { en: 'Breathing pauses reset arousal rather than worsening anxiety.', ar: 'توقفات تنفس تعيد استثارة بدلاً من تفاقم قلق.' },
    ],
  },
  'q-L18-032-09': {
    vignette: { en: 'Exam dread has kept a student awake for weeks now.', ar: 'خوف امتحان أبقى طالبة مستيقظة لأسابيع الآن.' },
    optionRationales: [
      { en: 'Ordinary pre-exam nerves are normal, not clinical disorder.', ar: 'توتر قبل امتحان عادي طبيعي، لا اضطراب سريري.' },
      { en: 'Motivating study shows anxiety still serving her functioning.', ar: 'تحفيز مذاكرة يظهر قلقاً ما زال يخدم أداءها.' },
      { en: 'Correct — avoidance, panic or sleepless impairment crosses clinical threshold.', ar: 'صحيح — تجنب أو ذعر أو ضعف أرق يعبر عتبة سريرية.' },
      { en: 'Single episodes rarely signal a clinical anxiety problem.', ar: 'نوبات واحدة نادراً ما تشير لمشكلة قلق سريرية.' },
    ],
  },
  'q-L18-032-10': {
    vignette: { en: 'The final week before her exam begins on Monday.', ar: 'أسبوع أخير قبل امتحانها يبدأ يوم اثنين.' },
    optionRationales: [
      { en: 'Nightly all-night study destroys consolidation sleep provides nightly.', ar: 'مذاكرة طوال ليل كل ليلة تدمر ترسيخاً يوفره نوم ليلي.' },
      { en: 'Brand-new topics crowd out revision of examinable core material.', ar: 'مواضيع جديدة كلياً تزاحم مراجعة مادة أساسية قابلة لامتحان.' },
      { en: 'Stopping entirely wastes active revision that builds composure.', ar: 'توقف كلي يهدر مراجعة نشطة تبني رباطة جأش.' },
      { en: 'Correct — regular sleep, short active revision and timed practice combine.', ar: 'صحيح — نوم منتظم ومراجعة نشطة قصيرة وممارسة موقوتة تجتمع.' },
    ],
  },
  'q-L18-032-11': {
    vignette: { en: 'Sweating and a racing pulse greet her entering the hall.', ar: 'تعرق ونبض متسارع يستقبلانها عند دخول قاعة.' },
    optionRationales: [
      { en: 'Catastrophising normal arousal escalates the stress response itself.', ar: 'تهويل استثارة طبيعية يصعد استجابة ضغط نفسها.' },
      { en: 'Physiology before starting says nothing about eventual result.', ar: 'فسيولوجيا قبل بدء لا تقول شيئاً عن نتيجة نهائية.' },
      { en: 'Correct — adrenaline response is normal and slow breathing reduces it.', ar: 'صحيح — استجابة أدرينالين طبيعية وتنفس بطيء يقللها.' },
      { en: 'Leaving surrenders to a manageable physiological stress response.', ar: 'مغادرة تستسلم لاستجابة ضغط فسيولوجية قابلة لإدارة.' },
    ],
  },
  'q-L18-032-12': {
    vignette: { en: 'A tutor draws an inverted curve linking arousal and performance.', ar: 'معلمة ترسم منحنى مقلوباً يربط استثارة وأداء.' },
    optionRationales: [
      { en: 'Correct — moderate arousal sharpens attention; excessive anxiety impairs memory.', ar: 'صحيح — استثارة معتدلة تشحذ انتباهاً؛ قلق مفرط يضعف ذاكرة.' },
      { en: 'Some arousal demonstrably helps focus and response speed.', ar: 'بعض استثارة يساعد بوضوح تركيزاً وسرعة استجابة.' },
      { en: 'Very high anxiety reliably damages working memory performance.', ar: 'قلق عالٍ جداً يضر بموثوقية أداء ذاكرة عاملة.' },
      { en: 'Arousal and performance are clearly related, though nonlinearly.', ar: 'استثارة وأداء مرتبطان بوضوح، وإن بشكل غير خطي.' },
    ],
  },
  // quiz-NV-L18-033 — Transition to Practice and the First Year as a Nurse
  'q-L18-033-01': {
    vignette: { en: 'A new graduate finds ward pace overwhelming in month two.', ar: 'خريجة جديدة تجد إيقاع جناح مرهقاً في شهر ثانٍ.' },
    optionRationales: [
      { en: 'Transition shock is universal, not evidence of wrong career.', ar: 'صدمة انتقال عالمية، لا دليل مسيرة خاطئة.' },
      { en: 'Correct — asking, checking, escalating and reflecting close the gap gradually.', ar: 'صحيح — سؤال وفحص وتصعيد وتأمل يغلقون فجوة تدريجياً.' },
      { en: 'Schools cannot replicate every ward demand before registration.', ar: 'مدارس لا تستطيع محاكاة كل طلب جناح قبل تسجيل.' },
      { en: 'Strong students experience transition shock just as commonly.', ar: 'طالبات قويات يختبرن صدمة انتقال بنفس شيوع.' },
    ],
  },
  'q-L18-033-02': {
    vignette: { en: 'She is asked to perform an unfamiliar procedure alone.', ar: 'تُطلب منها أداء إجراء غير مألوف وحدها.' },
    optionRationales: [
      { en: 'Pride-driven practice endangers patients خارج her proven competence.', ar: 'ممارسة مدفوعة بكبرياء تعرض مرضى خارج كفاءتها المثبتة.' },
      { en: 'Refusing everything forever blocks competence she must build.', ar: 'رفض كل شيء للأبد يمنع كفاءة يجب بناؤها.' },
      { en: 'Correct — state supervision need clearly and arrange observed practice.', ar: 'صحيح — اذكر حاجة إشراف بوضوح ورتب ممارسة مراقبة.' },
      { en: 'Secret delegation hides her learning need from preceptors.', ar: 'تفويض سري يخفي حاجة تعلمها عن مشرفين.' },
    ],
  },
  'q-L18-033-03': {
    vignette: { en: 'Colleagues watch how the new nurse handles small commitments.', ar: 'زملاء يراقبون كيف تتعامل ممرضة جديدة مع التزامات صغيرة.' },
    optionRationales: [
      { en: 'False certainty collapses at the first visible mistake.', ar: 'يقين كاذب ينهار عند أول خطأ ظاهر.' },
      { en: 'Avoiding questions signals risk, not trustworthiness to colleagues.', ar: 'تجنب أسئلة يشير لخطر، لا جدارة ثقة لزملاء.' },
      { en: 'Correct — checking as promised and reporting back builds reliability fastest.', ar: 'صحيح — فحص كما وُعد وإبلاغ راجع يبنيان موثوقية أسرع.' },
      { en: 'Silent overtime hides workload problems teams should see.', ar: 'عمل إضافي صامت يخفي مشاكل عبء يجب أن تراها فرق.' },
    ],
  },
  'q-L18-033-04': {
    vignette: { en: 'A nurse starts dreading shifts she once looked forward to.', ar: 'ممرضة تبدأ خوف ورديات كانت تتطلع إليها.' },
    optionRationales: [
      { en: 'Correct — cynicism, detachment and shift dread signal early burnout.', ar: 'صحيح — سخرية وانفصال وخوف وردية يشيرون لاحتراق مبكر.' },
      { en: 'Enjoying teaching shows engagement, the opposite of detachment.', ar: 'استمتاع بتعليم يظهر انخراطاً، عكس انفصال.' },
      { en: 'Seeking feedback reflects growth rather than emotional exhaustion.', ar: 'طلب تغذية راجعة يعكس نمواً بدلاً من إنهاك عاطفي.' },
      { en: 'Annual leave restores nurses; taking it is healthy.', ar: 'إجازة سنوية تستعيد ممرضات؛ أخذها صحي.' },
    ],
  },
  'q-L18-033-05': {
    vignette: { en: 'The team debriefs after a distressing resuscitation attempt together.', ar: 'فريق يفرغ بعد محاولة إنعاش مؤلمة معاً.' },
    optionRationales: [
      { en: 'Correct — processing emotion and identifying learning and support needs help.', ar: 'صحيح — معالجة عاطفة وتحديد احتياجات تعلم ودعم يساعدان.' },
      { en: 'Blame assignment silences honesty debriefing depends upon entirely.', ar: 'تعيين لوم يسكت صدقاً يعتمد عليه تفريغ كلياً.' },
      { en: 'Paperwork completion is administration, not emotional processing purpose.', ar: 'إكمال أوراق إدارة، لا غرض معالجة عاطفية.' },
      { en: 'Formal incident reporting remains separately required after events.', ar: 'إبلاغ حوادث رسمي يبقى مطلوباً منفصلاً بعد أحداث.' },
    ],
  },
  'q-L18-033-06': {
    vignette: { en: 'Her first months bring unfamiliar medicines and deteriorating patients.', ar: 'أشهرها الأولى تجلب أدوية غير مألوفة ومرضى متدهورين.' },
    optionRationales: [
      { en: 'Premature independence removes safety nets new nurses need.', ar: 'استقلالية مبكرة تزيل شبكات أمان تحتاجها ممرضات جدد.' },
      { en: 'Avoiding complexity prevents supervised competence from ever developing.', ar: 'تجنب تعقيد يمنع كفاءة مشرفاً عليها من تطور أبداً.' },
      { en: 'Correct — competence limits, early escalation and double checks protect patients.', ar: 'صحيح — حدود كفاءة وتصعيد مبكر وفحوص مزدوجة تحمي مرضى.' },
      { en: 'Memory fails under pressure where guidelines stay reliable.', ar: 'ذاكرة تفشل تحت ضغط حيث تبقى إرشادات موثوقة.' },
    ],
  },
  'q-L18-033-07': {
    vignette: { en: 'Short staffing compromised care she believed patients deserved today.', ar: 'نقص طاقم أضعف رعاية اعتقدت مرضى يستحقونها اليوم.' },
    optionRationales: [
      { en: 'Silent acceptance lets unsafe staffing patterns repeat unchallenged.', ar: 'قبول صامت يتيح أنماط توظيف غير آمنة تتكرر دون تحدي.' },
      { en: 'Public blame damages team without fixing staffing causes.', ar: 'لوم علني يضر فريقاً دون إصلاح أسباب توظيف.' },
      { en: 'Correct — factual reporting, support-seeking and solution contribution channel distress usefully.', ar: 'صحيح — إبلاغ واقعي وطلب دعم ومساهمة حل توجه ضيقاً مفيداً.' },
      { en: 'Immediate resignation abandons influence she could use constructively.', ar: 'استقالة فورية تهجر تأثيراً تستطيع استخدامه بناءً.' },
    ],
  },
  'q-L18-033-08': {
    vignette: { en: 'She wants feedback she can actually act on tomorrow.', ar: 'تريد تغذية راجعة تستطيع فعلاً التصرف بناء عليها غداً.' },
    optionRationales: [
      { en: 'General questions harvest reassurance, not actionable behavioural detail.', ar: 'أسئلة عامة تحصد طمأنينة، لا تفاصيل سلوكية قابلة لتصرف.' },
      { en: 'Correct — named behaviour in named situation produces usable feedback.', ar: 'صحيح — سلوك مسمى في موقف مسمى ينتج تغذية قابلة لاستخدام.' },
      { en: 'Email-only requests lose conversation that clarifies examples given.', ar: 'طلبات بريد فقط تخسر محادثة توضح أمثلة معطاة.' },
      { en: 'Yearly feedback arrives far too late to correct habits.', ar: 'تغذية سنوية تصل متأخرة جداً لتصحيح عادات.' },
    ],
  },
  'q-L18-033-09': {
    vignette: { en: 'A deteriorating patient exceeds what she has managed before.', ar: 'مريض متدهور يتجاوز ما أدارته من قبل.' },
    optionRationales: [
      { en: 'Help-seeking protects patients; weakness lies in silent struggling.', ar: 'طلب مساعدة يحمي مرضى؛ ضعف يكمن في معاناة صامتة.' },
      { en: 'Experienced nurses also escalate خارج their competence limits.', ar: 'ممرضات خبيرات يصعدن أيضاً خارج حدود كفاءتهن.' },
      { en: 'Waiting for invitation delays help patients need now.', ar: 'انتظار دعوة يؤخر مساعدة يحتاجها مرضى الآن.' },
      { en: 'Correct — asking for help is professional skill protecting patients.', ar: 'صحيح — طلب مساعدة مهارة مهنية تحمي مرضى.' },
    ],
  },
  'q-L18-033-10': {
    vignette: { en: 'Her first anniversary of registration approaches next month soon.', ar: 'ذكرى تسجيلها الأولى تقترب الشهر القادم قريباً.' },
    optionRationales: [
      { en: 'Specialty mastery takes years خارج a single first year.', ar: 'إتقان تخصص يستغرق سنوات خارج سنة أولى واحدة.' },
      { en: 'Nursing knowledge evolves, so learning never truly ends.', ar: 'معرفة تمريض تتطور، لذا تعلم لا ينتهي حقاً.' },
      { en: 'Unit leadership demands experience she has not accumulated yet.', ar: 'قيادة وحدة تتطلب خبرة لم تراكمها بعد.' },
      { en: 'Correct — safe supervised independence in common situations, limits recognised.', ar: 'صحيح — استقلالية آمنة مشرفاً عليها في مواقف شائعة وحدود معروفة.' },
    ],
  },
  'q-L18-033-11': {
    vignette: { en: 'Her preceptor criticises omissions in yesterday handover report.', ar: 'مشرفتها تنتقد إغفالات في تقرير تسليم أمس.' },
    optionRationales: [
      { en: 'Defensiveness blocks the specific learning feedback offers her.', ar: 'دفاعية تمنع تعلماً محدداً تعرضه تغذية راجعة.' },
      { en: 'Swapping preceptors avoids growth every new nurse needs.', ar: 'تبديل مشرفين يتجنب نمواً تحتاجه كل ممرضة جديدة.' },
      { en: 'Ignored feedback guarantees the same omissions recur tomorrow.', ar: 'تغذية متجاهلة تضمن تكرار إغفالات نفسها غداً.' },
      { en: 'Correct — request an example, agree one change, practise it.', ar: 'صحيح — اطلب مثالاً واتفق على تغيير واحد ومارسه.' },
    ],
  },
  'q-L18-033-12': {
    vignette: { en: 'A hospital designs support for its newest nursing graduates.', ar: 'مستشفى يصمم دعماً لأحدث خريجات تمريضه.' },
    optionRationales: [
      { en: 'Isolation removes guidance precisely when errors threaten most.', ar: 'عزلة تزيل توجيهاً بالضبط حين تهدد أخطاء أكثر.' },
      { en: 'Correct — structured preceptorship with feedback and debriefing protects transition.', ar: 'صحيح — إشراف منظم بتغذية راجعة وتفريغ يحمي انتقالاً.' },
      { en: 'Avoiding difficulty stalls competence development new graduates need.', ar: 'تجنب صعوبة يعطل تطور كفاءة تحتاجه خريجات جدد.' },
      { en: 'Skipped breaks deepen fatigue and error risk substantially.', ar: 'استراحات متخطاة تعمق إجهاداً وخطر خطأ بشكل كبير.' },
    ],
  },
  // quiz-NV-L18-034 — Professional Portfolio, CPD and Career Pathways
  'q-L18-034-01': {
    vignette: { en: 'A portfolio folder bulges with certificates from attended study days.', ar: 'مجلد محفظة ينتفخ بشهادات من أيام دراسة محضورة.' },
    optionRationales: [
      { en: 'Attendance certificates prove presence, not changed clinical practice.', ar: 'شهادات حضور تثبت وجوداً، لا ممارسة سريرية متغيرة.' },
      { en: 'Job descriptions describe roles, not her personal development.', ar: 'أوصاف وظيفة تصف أدواراً، لا تطورها الشخصي.' },
      { en: 'Booked courses show intention before any learning happens.', ar: 'دورات محجوزة تظهر نية قبل حدوث أي تعلم.' },
      { en: 'Correct — situation, reasoning, feedback and resulting change evidence development.', ar: 'صحيح — موقف واستدلال وتغذية راجعة وتغيير ناتج يثبتون تطوراً.' },
    ],
  },
  'q-L18-034-02': {
    vignette: { en: 'She eyes a qualification promising a different nursing role.', ar: 'تنظر لمؤهل يعد بدور تمريض مختلف.' },
    optionRationales: [
      { en: 'Cheapest courses may not meet target role requirements.', ar: 'دورات أرخص قد لا تلبي متطلبات دور مستهدف.' },
      { en: 'Correct — person specification plus insider conversation reveal real requirements.', ar: 'صحيح — مواصفات شخص مع محادثة داخلية يكشفان متطلبات حقيقية.' },
      { en: 'Friends opinions cannot substitute for role specification evidence.', ar: 'آراء أصدقاء لا تستبدل دليل مواصفات دور.' },
      { en: 'Starting blind risks money on irrelevant qualification content.', ar: 'بدء أعمى يخاطر بمال على محتوى مؤهل غير ذي صلة.' },
    ],
  },
  'q-L18-034-03': {
    vignette: { en: 'An application form asks for evidence of clinical judgment.', ar: 'نموذج طلب يسأل عن دليل حكم سريري.' },
    optionRationales: [
      { en: 'Generic caring claims give panels nothing scorable to assess.', ar: 'ادعاءات اهتمام عامة لا تعطي لجاناً شيئاً قابلاً لتقييم.' },
      { en: 'Correct — specific deterioration example demonstrates recognition, escalation and outcome.', ar: 'صحيح — مثال تدهور محدد يظهر تعرفاً وتصعيداً ونتيجة.' },
      { en: 'Wanting the job says nothing about demonstrated competence.', ar: 'رغبة وظيفة لا تقول شيئاً عن كفاءة مظهرة.' },
      { en: 'Shift flexibility is logistics, not clinical judgment evidence.', ar: 'مرونة ورديات لوجستيات، لا دليل حكم سريري.' },
    ],
  },
  'q-L18-034-04': {
    vignette: { en: 'Revalidation review approaches and she gathers portfolio entries together.', ar: 'مراجعة إعادة تحقق تقترب وتجمع إدخالات محفظة معاً.' },
    optionRationales: [
      { en: 'Correct — reflected decision with feedback and practice change supports revalidation.', ar: 'صحيح — قرار متأمل بتغذية راجعة وتغيير ممارسة يدعم إعادة تحقق.' },
      { en: 'Shift lists prove attendance, not reflective professional development.', ar: 'قوائم ورديات تثبت حضوراً، لا تطوراً مهنياً تأملياً.' },
      { en: 'Team photographs evidence nothing about her continuing competence.', ar: 'صور فريق لا تثبت شيئاً عن كفاءتها المستمرة.' },
      { en: 'Ward budgets belong to management, not personal revalidation.', ar: 'ميزانيات جناح تخص إدارة، لا إعادة تحقق شخصية.' },
    ],
  },
  'q-L18-034-05': {
    vignette: { en: 'She wants to improve services across an entire hospital.', ar: 'تريد تحسين خدمات عبر مستشفى كامل.' },
    optionRationales: [
      { en: 'Correct — management or quality leadership builds hospital-wide organisational influence.', ar: 'صحيح — إدارة أو قيادة جودة تبني تأثيراً تنظيمياً على مستوى مستشفى.' },
      { en: 'Single-clinic specialism narrows influence below hospital-wide ambition.', ar: 'تخصص عيادة واحدة يضيق تأثيراً دون طموح مستوى مستشفى.' },
      { en: 'Laboratory work leaves nursing service improvement behind entirely.', ar: 'عمل مختبر يترك تحسين خدمة تمريض خلفه كلياً.' },
      { en: 'Radiography is another profession, not nursing improvement leadership.', ar: 'تصوير شعاعي مهنة أخرى، لا قيادة تحسين تمريض.' },
    ],
  },
  'q-L18-034-06': {
    vignette: { en: 'A decade in one unchanged role stretches ahead of her.', ar: 'عقد في دور واحد دون تغيير يمتد أمامها.' },
    optionRationales: [
      { en: 'Pension rights do not vanish from staying in post.', ar: 'حقوق معاش لا تختفي من بقاء في منصب.' },
      { en: 'Correct — stagnation without renewal breeds skill decay and burnout.', ar: 'صحيح — ركود دون تجديد يولد تدهور مهارة واحتراقاً.' },
      { en: 'Registration continues while practice and development requirements met.', ar: 'تسجيل يستمر بينما تلبى متطلبات ممارسة وتطور.' },
      { en: 'Unchanged roles rarely trigger unexpectedly fast promotion pathways.', ar: 'أدوار دون تغيير نادراً ما تثير مسارات ترقية سريعة مفاجئة.' },
    ],
  },
  'q-L18-034-07': {
    vignette: { en: 'An interview panel invites her final question before closing.', ar: 'لجنة مقابلة تدعو سؤالها الأخير قبل إغلاق.' },
    optionRationales: [
      { en: 'Correct — asking what good performance looks like shows work focus.', ar: 'صحيح — سؤال كيف يبدو أداء جيد يظهر تركيز عمل.' },
      { en: 'Promotion timing questions suggest impatience before starting work.', ar: 'أسئلة توقيت ترقية توحي بنفاد صبر قبل بدء عمل.' },
      { en: 'Holiday entitlement is contractual detail for later stages.', ar: 'استحقاق إجازة تفصيل تعاقدي لمراحل لاحقة.' },
      { en: 'Early Friday leaving signals convenience over commitment concerns.', ar: 'مغادرة جمعة مبكرة تشير لراحة فوق مخاوف التزام.' },
    ],
  },
  'q-L18-034-08': {
    vignette: { en: 'Teaching students has become the part she loves most.', ar: 'تعليم طالبات أصبح جزءاً تحبه أكثر.' },
    optionRationales: [
      { en: 'Head-of-school posts demand experience she has not built.', ar: 'مناصب رئيسة مدرسة تتطلب خبرة لم تبنها.' },
      { en: 'Textbooks follow teaching expertise, not precede building it.', ar: 'كتب دراسية تتبع خبرة تعليم، لا تسبق بناءها.' },
      { en: 'Abandoning clinical work removes credibility education roles value.', ar: 'هجر عمل سريري يزيل مصداقية تقدرها أدوار تعليم.' },
      { en: 'Correct — teaching qualification plus supervising students builds education pathway.', ar: 'صحيح — مؤهل تعليم مع إشراف طالبات يبني مسار تعليم.' },
    ],
  },
  'q-L18-034-09': {
    vignette: { en: 'Patient transfers fill every shift on her busy ward.', ar: 'نقل مرضى يملأ كل وردية في جناحها المزدحم.' },
    optionRationales: [
      { en: 'Manual lifting saves minutes and costs spinal health.', ar: 'رفع يدوي يوفر دقائق ويكلف صحة عمود فقري.' },
      { en: 'Correct — equipment and correct technique protect musculoskeletal career longevity.', ar: 'صحيح — معدات وتقنية صحيحة تحمي طول مسيرة عضلية هيكلية.' },
      { en: 'Skipped breaks accumulate fatigue that ends careers early.', ar: 'استراحات متخطاة تراكم إجهاداً ينهي مسيرات مبكراً.' },
      { en: 'Endless consecutive nights destroy sleep and physical resilience.', ar: 'ليالٍ متتالية لا نهائية تدمر نوماً ومرونة جسدية.' },
    ],
  },
  'q-L18-034-10': {
    vignette: { en: 'Her career plan was written three years ago unchanged.', ar: 'خطة مسيرتها كُتبت قبل ثلاث سنوات دون تغيير.' },
    optionRationales: [
      { en: 'Frozen plans ignore changing priorities, health and opportunities.', ar: 'خطط مجمدة تتجاهل أولويات وصحة وفرصاً متغيرة.' },
      { en: 'Correct — yearly review keeps plans aligned with current circumstances.', ar: 'صحيح — مراجعة سنوية تبقي خططاً متوائمة مع ظروف حالية.' },
      { en: 'Unplanned careers drift toward whatever vacancies appear first.', ar: 'مسيرات دون تخطيط تنجرف نحو أي شواغر تظهر أولاً.' },
      { en: 'Every nurse benefits from deliberate development direction planning.', ar: 'كل ممرضة تستفيد من تخطيط اتجاه تطور مقصود.' },
    ],
  },
  'q-L18-034-11': {
    vignette: { en: 'A mentor offers time to discuss her career direction.', ar: 'موجهة تعرض وقتاً لمناقشة اتجاه مسيرتها.' },
    optionRationales: [
      { en: 'Applications remain her responsibility; mentors advise, not apply.', ar: 'طلبات تبقى مسؤوليتها؛ موجهون ينصحون، لا يقدمون.' },
      { en: 'Correct — test plans against mentor experience with honest feedback.', ar: 'صحيح — اختبر خططاً ضد خبرة موجهة بتغذية صادقة.' },
      { en: 'Complaint sessions waste perspective mentors uniquely can offer.', ar: 'جلسات شكوى تهدر منظوراً يقدمه موجهون بشكل فريد.' },
      { en: 'Copied careers ignore her values, strengths and circumstances.', ar: 'مسيرات منسوخة تتجاهل قيمها ونقاط قوتها وظروفها.' },
    ],
  },
  'q-L18-034-12': {
    vignette: { en: 'Promotion offered would end all her direct patient contact.', ar: 'ترقية معروضة ستنهي كل اتصالها المباشر بمرضى.' },
    optionRationales: [
      { en: 'Salary alone cannot compensate daily work she dislikes.', ar: 'راتب وحده لا يعوض عملاً يومياً تكرهه.' },
      { en: 'Correct — check role reality against what she values most.', ar: 'صحيح — افحص واقع دور ضد ما تقدره أكثر.' },
      { en: 'Refusing every promotion discards roles she might love.', ar: 'رفض كل ترقية يهمل أدواراً قد تحبها.' },
      { en: 'Colleagues cannot decide her values or career satisfaction.', ar: 'زملاء لا يستطيعون تقرير قيمها أو رضا مسيرتها.' },
    ],
  },
  // quiz-NV-L18-035 — Clinical Integration and Case Synthesis in Advanced and Global Nursing Practice
  'q-L18-035-01': {
    vignette: { en: 'A complex case review opens with charts spread across table.', ar: 'مراجعة حالة معقدة تفتح بمخططات منتشرة عبر طاولة.' },
    optionRationales: [
      { en: 'Correct — function, home, family, understanding and goals define realistic options.', ar: 'صحيح — وظيفة وبيت وعائلة وفهم وأهداف تعرّف خيارات واقعية.' },
      { en: 'Diagnosis lists ignore whether treatments fit her life.', ar: 'قوائم تشخيص تتجاهل إن ناسبت علاجات حياتها.' },
      { en: 'Laboratory values mean little without the person context.', ar: 'قيم مختبر تعني قليلاً دون سياق شخص.' },
      { en: 'Discharge dates pressure planning before goals are understood.', ar: 'تواريخ خروج تضغط تخطيطاً قبل فهم أهداف.' },
    ],
  },
  'q-L18-035-02': {
    vignette: { en: 'A rural clinic lacks most laboratory testing she expects.', ar: 'عيادة ريفية تفتقر معظم فحوص مختبر تتوقعها.' },
    optionRationales: [
      { en: 'Guessing abandons structured reasoning patients still deserve fully.', ar: 'تخمين يهجر استدلالاً منظماً ما زال يستحقه مرضى كلياً.' },
      { en: 'Correct — history, examination and structured observation carry more weight.', ar: 'صحيح — تاريخ وفحص وملاحظة منظمة تحمل وزناً أكبر.' },
      { en: 'Waiting indefinitely leaves treatable conditions progressing without care.', ar: 'انتظار لا نهائي يترك حالات قابلة لعلاج تتقدم دون رعاية.' },
      { en: 'Relatives opinions supplement assessment, never replace clinical examination.', ar: 'آراء أقارب تكمل تقييماً، لا تستبدل فحصاً سريرياً أبداً.' },
    ],
  },
  'q-L18-035-03': {
    vignette: { en: 'She considers ordering another test for a stable patient.', ar: 'تفكر في طلب فحص آخر لمريضة مستقرة.' },
    optionRationales: [
      { en: 'Routine ordering adds cost without changing any decision.', ar: 'طلب روتيني يضيف كلفة دون تغيير أي قرار.' },
      { en: 'Availability alone never justifies testing a patient unnecessarily.', ar: 'توفر وحده لا يبرر فحص مريضة دون داعٍ أبداً.' },
      { en: 'Patient expectation deserves explanation, not automatic test ordering.', ar: 'توقع مريضة يستحق شرحاً، لا طلب فحص تلقائياً.' },
      { en: 'Correct — results that could change management justify ordering tests.', ar: 'صحيح — نتائج قد تغير إدارة تبرر طلب فحوص.' },
    ],
  },
  'q-L18-035-04': {
    vignette: { en: 'Guideline treatment costs more than her patient can afford.', ar: 'علاج إرشادي يكلف أكثر مما تستطيع مريضتها تحمله.' },
    optionRationales: [
      { en: 'Unaffordable prescriptions simply never get taken at home.', ar: 'وصفات غير ميسورة لا تؤخذ في بيت ببساطة.' },
      { en: 'Silence about cost guarantees silent non-adherence later on.', ar: 'صمت عن كلفة يضمن عدم التزام صامت لاحقاً.' },
      { en: 'Correct — best affordable alternative, explained trade-off, documented reasoning together.', ar: 'صحيح — أفضل بديل ميسور ومقايضة مشروحة واستدلال موثق معاً.' },
      { en: 'Borrowing advice burdens her finances for clinical convenience.', ar: 'نصيحة اقتراض تثقل مالياتها لراحة سريرية.' },
    ],
  },
  'q-L18-035-05': {
    vignette: { en: 'A complex discharge plan collapses within days of leaving.', ar: 'خطة خروج معقدة تنهار خلال أيام من مغادرة.' },
    optionRationales: [
      { en: 'Many staff help when responsibilities between them stay clear.', ar: 'طاقم كثير يساعد حين تبقى مسؤوليات بينهم واضحة.' },
      { en: 'Correct — unclear responsibility at service boundaries loses patients repeatedly.', ar: 'صحيح — مسؤولية غامضة عند حدود خدمات تفقد مرضى مراراً.' },
      { en: 'Documentation excess rarely breaks plans like boundary gaps.', ar: 'توثيق مفرط نادراً ما يكسر خططاً كفجوات حدود.' },
      { en: 'Early planning prevents boundary failures rather than causing them.', ar: 'تخطيط مبكر يمنع فشل حدود بدلاً من التسبب فيه.' },
    ],
  },
  'q-L18-035-06': {
    vignette: { en: 'Her patient needs care differing from guideline recommendations today.', ar: 'مريضتها تحتاج رعاية تختلف عن توصيات إرشادية اليوم.' },
    optionRationales: [
      { en: 'Silent deviation looks exactly like an unnoticed clinical error.', ar: 'انحراف صامت يبدو بالضبط خطأ سريرياً غير ملحوظ.' },
      { en: 'Missing documentation removes defensibility and continuity for colleagues.', ar: 'توثيق مفقود يزيل قابلية دفاع واستمرارية لزملاء.' },
      { en: 'Blaming guidelines avoids explaining her patient-specific reasoning.', ar: 'لوم إرشادات يتجنب شرح استدلالها الخاص بمريضة.' },
      { en: 'Correct — documented reasoning with review makes deviation professionally defensible.', ar: 'صحيح — استدلال موثق بمراجعة يجعل انحرافاً قابلاً لدفاع مهنياً.' },
    ],
  },
  'q-L18-035-07': {
    vignette: { en: 'A referral letter leaves her global health placement clinic.', ar: 'خطاب إحالة يغادر عيادة تنسيبها الصحي العالمي.' },
    optionRationales: [
      { en: 'Sent letters can vanish inside informal referral pathways.', ar: 'خطابات مرسلة قد تختفي داخل مسارات إحالة غير رسمية.' },
      { en: 'Telling family to go assumes transport, money and access.', ar: 'إخبار عائلة بالذهاب يفترض نقلاً ومالاً ووصولاً.' },
      { en: 'Correct — confirm who will see her and when exactly.', ar: 'صحيح — أكد من سيراها ومتى بالضبط.' },
      { en: 'Assumed systems lose patients precisely at referral boundaries.', ar: 'أنظمة مفترضة تفقد مرضى بالضبط عند حدود إحالة.' },
    ],
  },
  'q-L18-035-08': {
    vignette: { en: 'Guideline targets meet a patient whose priorities differ sharply.', ar: 'أهداف إرشادية تقابل مريضة أولوياتها تختلف بشدة.' },
    optionRationales: [
      { en: 'Eye colour never alters guideline applicability to anyone.', ar: 'لون عين لا يغير قابلية إرشاد لأحد أبداً.' },
      { en: 'City proximity affects logistics, not treatment goals themselves.', ar: 'قرب مدينة يؤثر لوجستيات، لا أهداف علاج نفسها.' },
      { en: 'Handedness is irrelevant to guideline-based treatment planning decisions.', ar: 'يد مهيمنة لا علاقة لها بقرارات تخطيط علاج إرشادي.' },
      { en: 'Correct — frailty, limited prognosis and comfort goals reshape plans.', ar: 'صحيح — وهن وتوقع محدود وأهداف راحة تعيد تشكيل خطط.' },
    ],
  },
  'q-L18-035-09': {
    vignette: { en: 'Advanced assessment begins with several competing diagnostic possibilities listed.', ar: 'تقييم متقدم يبدأ بإمكانيات تشخيصية متنافسة عدة مدرجة.' },
    optionRationales: [
      { en: 'Equipment quantity does not define advanced clinical reasoning.', ar: 'كمية معدات لا تعرّف استدلالاً سريرياً متقدماً.' },
      { en: 'Correct — differential first, then findings discriminating between diagnoses.', ar: 'صحيح — تفريقي أولاً ثم نتائج تميز بين تشخيصات.' },
      { en: 'Speed without discrimination produces confident wrong diagnoses quickly.', ar: 'سرعة دون تمييز تنتج تشخيصات خاطئة واثقة بسرعة.' },
      { en: 'Advanced nurses assess differentially within their own scope.', ar: 'ممرضات متقدمات يقيّمن تفريقياً داخل نطاقهن نفسه.' },
    ],
  },
  'q-L18-035-10': {
    vignette: { en: 'Five appointments across three sites fill her patient week.', ar: 'خمسة مواعيد عبر ثلاثة مواقع تملأ أسبوع مريضتها.' },
    optionRationales: [
      { en: 'Cancelling everything abandons essential care alongside burdensome visits.', ar: 'إلغاء كل شيء يهجر رعاية أساسية بجانب زيارات مرهقة.' },
      { en: 'Another appointment deepens burden causing missed attendance already.', ar: 'موعد آخر يعمق عبئاً يسبب حضوراً فائتاً أصلاً.' },
      { en: 'Correct — check essentials, consolidate visits, confirm transport and support.', ar: 'صحيح — افحص أساسيات وادمج زيارات وأكد نقلاً ودعماً.' },
      { en: 'Organising alone burdens the patient coordination should relieve.', ar: 'تنظيم وحده يثقل مريضة يجب أن يريحها تنسيق.' },
    ],
  },
  'q-L18-035-11': {
    vignette: { en: 'A patient quietly skips medicines she cannot afford monthly.', ar: 'مريضة تتخطى بهدوء أدوية لا تستطيع تحملها شهرياً.' },
    optionRationales: [
      { en: 'Feasibility assessment belongs squarely inside nursing care planning.', ar: 'تقييم جدوى ينتمي تماماً داخل تخطيط رعاية تمريض.' },
      { en: 'Avoiding embarrassment guarantees unaffordable plans fail silently.', ar: 'تجنب إحراج يضمن فشل خطط غير ميسورة بصمت.' },
      { en: 'Correct — unaffordable plans will not be followed, so cost matters.', ar: 'صحيح — خطط غير ميسورة لن تُتبع، لذا كلفة تهم.' },
      { en: 'Public care patients face transport and medicine costs too.', ar: 'مرضى رعاية عامة يواجهون كلف نقل ودواء أيضاً.' },
    ],
  },
  'q-L18-035-12': {
    vignette: { en: 'A detailed complex plan is ready for discharge tomorrow.', ar: 'خطة معقدة مفصلة جاهزة لخروج غداً.' },
    optionRationales: [
      { en: 'Clinically ideal plans fail when patients cannot enact them.', ar: 'خطط مثالية سريرياً تفشل حين لا يستطيع مرضى تنفيذها.' },
      { en: 'Detailed writing helps professionals, not necessarily patient adherence.', ar: 'كتابة مفصلة تساعد مهنيين، لا التزام مريضة بالضرورة.' },
      { en: 'Correct — explaining back plus practical means predicts plan follow-through.', ar: 'صحيح — شرح راجع مع وسائل عملية يتنبأ باتباع خطة.' },
      { en: 'Verbal family agreement hides transport, cost and understanding gaps.', ar: 'اتفاق عائلة لفظي يخفي فجوات نقل وكلفة وفهم.' },
    ],
  },
  // quiz-NV-L18-036 — Advanced Practice Review, Exam Preparation and Safety Synthesis
  'q-L18-036-01': {
    vignette: { en: 'An unfamiliar question topic appears in her practice paper.', ar: 'موضوع سؤال غير مألوف يظهر في ورقة ممارستها.' },
    optionRationales: [
      { en: 'Quick guessing wastes reasoning that domain recognition unlocks.', ar: 'تخمين سريع يهدر استدلالاً يفتحه تعرف مجال.' },
      { en: 'Longest options trap candidates who abandon clinical reasoning.', ar: 'خيارات أطول تصطاد مرشحين يهجرون استدلالاً سريرياً.' },
      { en: 'Correct — identifying the domain narrows options and reframes recall.', ar: 'صحيح — تحديد مجال يضيق خيارات ويعيد تأطير استدعاء.' },
      { en: 'Skipping entirely surrenders marks reasoning could still earn.', ar: 'تخطي كلي يستسلم لدرجات قد يكسبها استدلال.' },
    ],
  },
  'q-L18-036-02': {
    vignette: { en: 'Four needed actions compete in a prioritisation question today.', ar: 'أربعة إجراءات لازمة تتنافس في سؤال أولوية اليوم.' },
    optionRationales: [
      { en: 'Eventually needed actions wait behind immediate harm threats.', ar: 'إجراءات لازمة لاحقاً تنتظر خلف تهديدات ضرر فورية.' },
      { en: 'Ease of performance never outranks urgency of harm.', ar: 'سهولة أداء لا تتفوق على إلحاح ضرر أبداً.' },
      { en: 'Correct — most immediate threat to the patient ranks first.', ar: 'صحيح — تهديد أفوري لمريضة يرتب أولاً.' },
      { en: 'Equipment convenience is irrelevant beside deteriorating patient safety.', ar: 'راحة معدات لا علاقة لها بجانب سلامة مريضة متدهورة.' },
    ],
  },
  'q-L18-036-03': {
    vignette: { en: 'Two options both look clinically correct to her initially.', ar: 'خياران يبدوان صحيحين سريرياً لها أولاً.' },
    optionRationales: [
      { en: 'Length and detail are designed distractors as often.', ar: 'طول وتفصيل مشتتات مصممة بقدر ما يحدث.' },
      { en: 'Documentation avoidance is never a virtue in nursing.', ar: 'تجنب توثيق ليس فضيلة في تمريض أبداً.' },
      { en: 'Correct — role scope, safety and timeliness separate plausible answers.', ar: 'صحيح — نطاق دور وسلامة وتوقيت يفصلون إجابات معقولة.' },
      { en: 'Family preference cannot override safety or professional scope.', ar: 'تفضيل عائلة لا يتجاوز سلامة أو نطاقاً مهنياً.' },
    ],
  },
  'q-L18-036-04': {
    vignette: { en: 'A high-risk medicine calculation awaits checking before administration time.', ar: 'حساب دواء عالي خطورة ينتظر فحصاً قبل وقت إعطاء.' },
    optionRationales: [
      { en: 'Speed pressure is exactly when calculation errors slip through.', ar: 'ضغط سرعة هو بالضبط حين تنزلق أخطاء حساب.' },
      { en: 'Preparing several together invites mix-ups between similar medicines.', ar: 'تحضير عدة معاً يدعو خلطاً بين أدوية متشابهة.' },
      { en: 'Memory-based amounts fail under interruption and workload pressure.', ar: 'كميات قائمة على ذاكرة تفشل تحت مقاطعة وضغط عبء.' },
      { en: 'Correct — independent colleague double-check catches errors before administration.', ar: 'صحيح — فحص زميلة مزدوج مستقل يلتقط أخطاء قبل إعطاء.' },
    ],
  },
  'q-L18-036-05': {
    vignette: { en: 'A wrong medicine is caught moments before reaching her patient.', ar: 'دواء خاطئ يُلتقط لحظات قبل وصوله لمريضتها.' },
    optionRationales: [
      { en: 'Correct — caught before harm defines a near miss exactly.', ar: 'صحيح — ملتقط قبل ضرر يعرّف حادثاً قريباً بالضبط.' },
      { en: 'Harm occurring makes it an adverse event instead.', ar: 'حدوث ضرر يجعله حدثاً ضاراً بدلاً.' },
      { en: 'Family complaints may follow harm, not define near misses.', ar: 'شكاوى عائلة قد تتبع ضرراً، لا تعرّف حوادث قريبة.' },
      { en: 'Delays inconvenience care without necessarily involving caught errors.', ar: 'تأخيرات تزعج رعاية دون إشراك أخطاء ملتقطة بالضرورة.' },
    ],
  },
  'q-L18-036-06': {
    vignette: { en: 'Look-alike packaging contributed to a ward medication error recently.', ar: 'تغليف متشابه ساهم في خطأ دوائي جناحي حديثاً.' },
    optionRationales: [
      { en: 'Punishing individuals leaves packaging and workload traps intact.', ar: 'معاقبة أفراد تترك فخاخ تغليف وعبء سليمة.' },
      { en: 'Hiding events guarantees identical errors recur for others.', ar: 'إخفاء أحداث يضمن تكرار أخطاء مماثلة لآخرين.' },
      { en: 'Correct — examine packaging, workload and handover conditions enabling error.', ar: 'صحيح — افحص ظروف تغليف وعبء وتسليم مكنت خطأ.' },
      { en: 'Removing one nurse changes nothing about system conditions.', ar: 'إزالة ممرضة واحدة لا تغير شيئاً عن ظروف نظام.' },
    ],
  },
  'q-L18-036-07': {
    vignette: { en: 'She chooses between revision methods for an advanced exam.', ar: 'تختار بين طرق مراجعة لامتحان متقدم.' },
    optionRationales: [
      { en: 'Correct — spaced questions plus error-reasoning review build transferable reasoning.', ar: 'صحيح — أسئلة متباعدة مع مراجعة استدلال خطأ تبني استدلالاً قابلاً لنقل.' },
      { en: 'Single textbook reading fades without retrieval practice afterwards.', ar: 'قراءة كتاب واحدة تبهت دون ممارسة استرجاع بعدها.' },
      { en: 'Night-before study trades sleep for shallow familiarity only.', ar: 'مذاكرة ليلة قبل تقايض نوماً بألفة سطحية فقط.' },
      { en: 'Answer patterns collapse when question wording changes slightly.', ar: 'أنماط إجابة تنهار حين تتغير صياغة سؤال قليلاً.' },
    ],
  },
  'q-L18-036-08': {
    vignette: { en: 'Advanced practice results arrive below the pass mark required.', ar: 'نتائج ممارسة متقدمة تصل دون علامة نجاح مطلوبة.' },
    optionRationales: [
      { en: 'Unchanged revision repeats whatever produced this result already.', ar: 'مراجعة دون تغيير تكرر ما أنتج هذه نتيجة أصلاً.' },
      { en: 'One result cannot judge suitability for an entire profession.', ar: 'نتيجة واحدة لا تحكم ملاءمة لمهنة كاملة.' },
      { en: 'Correct — weakest domain from results deserves targeted rebuilding first.', ar: 'صحيح — مجال أضعف من نتائج يستحق إعادة بناء مستهدفة أولاً.' },
      { en: 'Appeals without review waste energy remediation needs more.', ar: 'طعون دون مراجعة تهدر طاقة تحتاجها معالجة أكثر.' },
    ],
  },
  'q-L18-036-09': {
    vignette: { en: 'Fatigued staff hesitate to challenge a senior decision publicly.', ar: 'طاقم مرهق يتردد في تحدي قرار كبير علناً.' },
    optionRationales: [
      { en: 'Correct — fatigue, unclear roles and hierarchy drive most harm.', ar: 'صحيح — إجهاد وأدوار غامضة وتسلسل هرمي يقودون معظم ضرر.' },
      { en: 'Every ward suffers human-factor harm, not intensive care alone.', ar: 'كل جناح يعاني ضرر عوامل بشرية، لا عناية مركزة وحدها.' },
      { en: 'Training helps, but system design must also change.', ar: 'تدريب يساعد، لكن تصميم نظام يجب أن يتغير أيضاً.' },
      { en: 'Experienced staff remain vulnerable to fatigue and hierarchy.', ar: 'طاقم خبير يبقى عرضة لإجهاد وتسلسل هرمي.' },
    ],
  },
  'q-L18-036-10': {
    vignette: { en: 'Observations worry her while the team discusses discharge plans.', ar: 'ملاحظات تقلقها بينما يناقش فريق خطط خروج.' },
    optionRationales: [
      { en: 'Correct — raise concern now with observations and reasoning stated.', ar: 'صحيح — أثر قلقاً الآن بملاحظات واستدلال مذكورين.' },
      { en: 'Staff-room discussion after shift helps nobody deteriorating now.', ar: 'نقاش غرفة طاقم بعد وردية لا يساعد متدهوراً الآن.' },
      { en: 'Audits review patterns later; patients need escalation today.', ar: 'تدقيقات تراجع أنماطاً لاحقاً؛ مرضى يحتاجون تصعيداً اليوم.' },
      { en: 'Anonymous notes months later abandon the patient entirely.', ar: 'ملاحظات مجهولة بعد أشهر تهجر مريضة كلياً.' },
    ],
  },
  'q-L18-036-11': {
    vignette: { en: 'Examination morning arrives after weeks of structured preparation work.', ar: 'صباح امتحان يصل بعد أسابيع تحضير منظم.' },
    optionRationales: [
      { en: 'Last-minute cramming raises anxiety more than usable knowledge.', ar: 'حشو لحظة أخيرة يرفع قلقاً أكثر من معرفة قابلة لاستخدام.' },
      { en: 'Peer answer comparisons spread doubt before she begins.', ar: 'مقارنات إجابات أقران تنشر شكاً قبل أن تبدأ.' },
      { en: 'Energy drinks jitter concentration and disturb steady reasoning.', ar: 'مشروبات طاقة تهز تركيزاً وتزعج استدلالاً ثابتاً.' },
      { en: 'Correct — adequate sleep, food and settled arrival protect performance.', ar: 'صحيح — نوم كافٍ وطعام ووصول مستقر يحمي أداء.' },
    ],
  },
  'q-L18-036-12': {
    vignette: { en: 'A final lecture summarises safety in advanced nursing practice.', ar: 'محاضرة أخيرة تلخص سلامة في ممارسة تمريض متقدمة.' },
    optionRationales: [
      { en: 'Memorised protocols fail when situations depart from textbook patterns.', ar: 'بروتوكولات محفوظة تفشل حين تبتعد مواقف عن أنماط كتب.' },
      { en: 'Error-free promises ignore human factors every clinician faces.', ar: 'وعود خالية من خطأ تتجاهل عوامل بشرية يواجهها كل سريري.' },
      { en: 'Correct — reasoning, escalation and system awareness together create safety.', ar: 'صحيح — استدلال وتصعيد ووعي نظام معاً يخلقون سلامة.' },
      { en: 'Unquestioning obedience lets unsafe instructions reach patients unchecked.', ar: 'طاعة دون سؤال تتيح تعليمات غير آمنة تصل مرضى دون فحص.' },
    ],
  },
  // quiz-NV-L01-001 — History of Nursing
  'q-001-01': {
    vignette: { en: 'A sick villager is tended at home centuries ago.', ar: 'قروي مريض يُعتنى به في بيت قبل قرون.' },
    optionRationales: [
      { en: 'Licensed professional nursing did not exist in that era.', ar: 'تمريض مهني مرخص لم يوجد في ذلك عصر.' },
      { en: 'Correct — families, religious orders and community healers provided care.', ar: 'صحيح — عائلات ورهبانيات ومعالجون مجتمعيون قدموا رعاية.' },
      { en: 'University physicians were rare and seldom bedside carers.', ar: 'أطباء جامعيون كانوا نادرين ونادراً مقدمي رعاية سريرية.' },
      { en: 'Government inspectorates came much later in health history.', ar: 'مفتشيات حكومية جاءت لاحقاً كثيراً في تاريخ صحة.' },
    ],
  },
  'q-001-02': {
    vignette: { en: 'Wounded soldiers die in filthy, overcrowded wartime hospital wards.', ar: 'جنود جرحى يموتون في أجنحة مستشفى حربية قذرة مزدحمة.' },
    optionRationales: [
      { en: 'Antibiotics arrived long after professional nursing had begun.', ar: 'مضادات حيوية وصلت بعد بدء تمريض مهني بزمن طويل.' },
      { en: 'Correct — Nightingale Crimean reforms proved hygiene and statistics save lives.', ar: 'صحيح — إصلاحات نايتنجيل في قرم أثبتت نظافة وإحصاء ينقذان حياة.' },
      { en: 'Stethoscopes improved diagnosis without creating nursing profession itself.', ar: 'سماعات حسنت تشخيصاً دون خلق مهنة تمريض نفسها.' },
      { en: 'Red Cross emblem followed later humanitarian developments elsewhere.', ar: 'شعار صليب أحمر تبع تطورات إنسانية لاحقة في أماكن أخرى.' },
    ],
  },
  'q-001-03': {
    vignette: { en: 'A training school separates nursing education from religious apprenticeship.', ar: 'مدرسة تدريب تفصل تعليم تمريض عن تلمذة دينية.' },
    optionRationales: [
      { en: 'Paris Hotel Dieu represents older religious hospital tradition.', ar: 'أوتيل ديو باريس يمثل تقليد مستشفى ديني أقدم.' },
      { en: 'Bellevue came later in American nursing school history.', ar: 'بلفيو جاءت لاحقاً في تاريخ مدارس تمريض أمريكية.' },
      { en: 'Correct — St Thomas Hospital in London hosted Nightingale school.', ar: 'صحيح — مستشفى سانت توماس في لندن استضاف مدرسة نايتنجيل.' },
      { en: 'Edinburgh university was not her school founding site.', ar: 'جامعة إدنبرة لم تكن موقع تأسيس مدرستها.' },
    ],
  },
  'q-001-04': {
    vignette: { en: 'Untrained practitioners advertise nursing care to vulnerable sick families.', ar: 'ممارسون غير مدربين يعلنون رعاية تمريض لعائلات مريضة ضعيفة.' },
    optionRationales: [
      { en: 'Workforce limits were never registration primary protective purpose.', ar: 'حدود قوى عاملة لم تكن غرض تسجيل وقائي رئيسي أبداً.' },
      { en: 'Correct — licensure protects public through minimum education and competence standards.', ar: 'صحيح — ترخيص يحمي جمهوراً عبر معايير تعليم وكفاءة دنيا.' },
      { en: 'Hospital profit motives did not drive practice acts.', ar: 'دوافع ربح مستشفى لم تقُد قوانين ممارسة.' },
      { en: 'Uniform standardisation is cosmetic beside public protection purpose.', ar: 'توحيد زي تجميلي بجانب غرض حماية جمهور.' },
    ],
  },
  'q-001-05': {
    vignette: { en: 'A global workforce report counts health occupations by size.', ar: 'تقرير قوى عاملة عالمي يعد مهن صحة بالحجم.' },
    optionRationales: [
      { en: 'Nursing numbers dwarf small specialised technical workforce descriptions.', ar: 'أعداد تمريض تقزم أوصاف قوى تقنية متخصصة صغيرة.' },
      { en: 'Correct — nurses form largest occupational group in global health workforce.', ar: 'صحيح — ممرضات يشكلن أكبر مجموعة مهنية في قوى صحة عالمية.' },
      { en: 'Most nurses deliver direct care, not administration primarily.', ar: 'معظم ممرضات يقدمن رعاية مباشرة، لا إدارة أساساً.' },
      { en: 'Nurses practise in every country, across all incomes.', ar: 'ممرضات يمارسن في كل بلد، عبر كل دخول.' },
    ],
  },
  'q-001-06': {
    vignette: { en: 'She charts trends carefully and questions an unsafe order.', ar: 'تسجل اتجاهات بحذر وتشكك في أمر غير آمن.' },
    optionRationales: [
      { en: 'Marketing departments never created observation or accountability standards.', ar: 'أقسام تسويق لم تخلق معايير ملاحظة أو مساءلة أبداً.' },
      { en: 'Correct — professional standards from generations of reform shaped both.', ar: 'صحيح — معايير مهنية من أجيال إصلاح شكلت الاثنين.' },
      { en: 'Insurance rules followed professional standards, not created them.', ar: 'قواعد تأمين تبعت معايير مهنية، لم تخلقها.' },
      { en: 'Personal preference cannot explain profession-wide accountable practice expectations.', ar: 'تفضيل شخصي لا يفسر توقعات ممارسة مساءلة على مستوى مهنة.' },
    ],
  },
  'q-001-07': {
    vignette: { en: 'A timeline of nursing development is pinned above desks.', ar: 'خط زمني لتطور تمريض مثبت فوق مكاتب.' },
    optionRationales: [
      { en: 'University education came last, not before informal caregiving.', ar: 'تعليم جامعي جاء أخيراً، لا قبل رعاية غير رسمية.' },
      { en: 'Correct — informal care, Nightingale reforms, then licensure and universities.', ar: 'صحيح — رعاية غير رسمية وإصلاحات نايتنجيل ثم ترخيص وجامعات.' },
      { en: 'Licensure followed reforms; informal care preceded both historically.', ar: 'ترخيص تبع إصلاحات؛ رعاية غير رسمية سبقت الاثنين تاريخياً.' },
      { en: 'Informal caregiving predates Nightingale by many centuries indeed.', ar: 'رعاية غير رسمية تسبق نايتنجيل بقرون كثيرة فعلاً.' },
    ],
  },
  'q-001-08': {
    vignette: { en: 'Nurse practitioners run clinics with advanced assessment skills today.', ar: 'ممارسات تمريض يديرن عيادات بمهارات تقييم متقدمة اليوم.' },
    optionRationales: [
      { en: 'Expanding specialist roles contradict single-task occupation descriptions completely.', ar: 'أدوار متخصصة متوسعة تناقض أوصاف مهنة مهمة واحدة كلياً.' },
      { en: 'Correct — expanding knowledge body and roles mark mature profession.', ar: 'صحيح — جسم معرفة وأدوار متوسعة تعلم مهنة ناضجة.' },
      { en: 'Advanced roles practise autonomously within defined professional scopes.', ar: 'أدوار متقدمة تمارس باستقلالية داخل نطاقات مهنية محددة.' },
      { en: 'Community, clinics and homes all host modern nursing.', ar: 'مجتمع وعيادات وبيوت كلها تستضيف تمريضاً حديثاً.' },
    ],
  },
  'q-001-09': {
    vignette: { en: 'A student dismisses history lectures as irrelevant exam material.', ar: 'طالبة ترفض محاضرات تاريخ كمادة امتحان غير ذات صلة.' },
    optionRationales: [
      { en: 'Agreeing ignores hygiene standards she uses every shift.', ar: 'موافقة تتجاهل معايير نظافة تستخدمها كل وردية.' },
      { en: 'Correct — hygiene, documentation and ethics standards grew from history.', ar: 'صحيح — معايير نظافة وتوثيق وأخلاق نمت من تاريخ.' },
      { en: 'Ignoring past practice repeats errors reformers already solved.', ar: 'تجاهل ممارسة ماضية يكرر أخطاء حلها مصلحون أصلاً.' },
      { en: 'Students apply historical standards during placements right now.', ar: 'طالبات يطبقن معايير تاريخية أثناء تنسيبات الآن.' },
    ],
  },
  'q-001-10': {
    vignette: { en: 'A pandemic suddenly expands what nurses are asked to do.', ar: 'جائحة توسع فجأة ما يُطلب من ممرضات فعله.' },
    optionRationales: [
      { en: 'Crises increase nursing demand dramatically, never reduce it.', ar: 'أزمات تزيد طلب تمريض بشكل درامي، لا تقلله أبداً.' },
      { en: 'Correct — crises prove centrality and expand nursing roles repeatedly.', ar: 'صحيح — أزمات تثبت مركزية وتوسع أدوار تمريض مراراً.' },
      { en: 'Education adapted during crises rather than ending altogether.', ar: 'تعليم تكيف أثناء أزمات بدلاً من انتهاء كلياً.' },
      { en: 'Machines support nurses; crises expose irreplaceable human care.', ar: 'آلات تدعم ممرضات؛ أزمات تكشف رعاية بشرية لا تعوض.' },
    ],
  },
  'q-001-11': {
    vignette: { en: 'Healing knowledge passes mother to daughter across generations informally.', ar: 'معرفة شفاء تنتقل أماً لابنة عبر أجيال بشكل غير رسمي.' },
    optionRationales: [
      { en: 'Written national standards arrived with professional regulation later.', ar: 'معايير وطنية مكتوبة وصلت مع تنظيم مهني لاحقاً.' },
      { en: 'Formal examinations belong to later training school eras.', ar: 'امتحانات رسمية تنتمي لعصور مدارس تدريب لاحقة.' },
      { en: 'Correct — tradition transmitted knowledge without professional recognition or standards.', ar: 'صحيح — تقليد نقل معرفة دون اعتراف مهني أو معايير.' },
      { en: 'University degrees came centuries after early informal caregiving.', ar: 'درجات جامعية جاءت قروناً بعد رعاية غير رسمية مبكرة.' },
    ],
  },
  'q-001-12': {
    vignette: { en: 'Mortality charts persuade officials to reform hospital sanitation urgently.', ar: 'مخططات وفيات تقنع مسؤولين بإصلاح صرف مستشفى عاجلاً.' },
    optionRationales: [
      { en: 'Random customs are what data-driven reform replaced historically.', ar: 'عادات عشوائية هي ما استبدله إصلاح قائم على بيانات تاريخياً.' },
      { en: 'Correct — Nightingale data and observation changed care measurably.', ar: 'صحيح — بيانات نايتنجيل وملاحظتها غيرت رعاية بشكل قابل لقياس.' },
      { en: 'Pharmaceutical advertising played no role in her reforms.', ar: 'إعلان دوائي لم يلعب دوراً في إصلاحاتها.' },
      { en: 'Religious rules guided earlier care, not evidence-based reform.', ar: 'قواعد دينية وجهت رعاية أبكر، لا إصلاحاً قائماً على دليل.' },
    ],
  },
};
