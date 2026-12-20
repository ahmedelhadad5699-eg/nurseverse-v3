/**
 * Phase 45 question depth, batch 45 — quiz-NV-L15-040 (Perioperative and
 * Palliative Review, Exam Preparation and Safety Synthesis), quiz-NV-L16-001
 * (Leadership Styles in Nursing Practice), quiz-NV-L16-002 (Management
 * Versus Leadership in Nursing), quiz-NV-L16-003 (The Five Rights of
 * Delegation), quiz-NV-L16-004 (Delegation to Unlicensed Assistive
 * Personnel) and quiz-NV-L16-005 (Supervision and Accountability in
 * Delegated Care).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH45_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L15-040 — Perioperative and Palliative Review, Exam Preparation and Safety Synthesis
  'q-L15-040-01': {
    vignette: { en: 'The theatre list is running and the first incision is minutes away.', ar: 'قائمة العمليات جارية والشق الأول بعد دقائق قليلة.' },
    optionRationales: [
      { en: 'Correct — Giving prophylaxis within the hour before incision puts tissue levels up when contamination occurs.', ar: 'صحيح — إعطاء الوقاية خلال الساعة قبل الشق يرفع مستويات الأنسجة عند حدوث التلوث.' },
      { en: 'Six hours ahead is too early; levels fall before the wound is opened.', ar: 'ست ساعات مبكراً جداً؛ تنخفض المستويات قبل فتح الجرح.' },
      { en: 'Twelve hours ahead leaves the operative period effectively unprotected.', ar: 'اثنتا عشرة ساعة تترك فترة العملية بلا حماية فعلياً.' },
      { en: 'A full day ahead has no useful prophylactic effect at incision.', ar: 'يوم كامل مبكراً بلا تأثير وقائي مفيد عند الشق.' },
    ],
  },
  'q-L15-040-02': {
    vignette: { en: 'A sweaty, shaky patient with diabetes asks what the rule of fifteen involves.', ar: 'مريض سكري متعرق ومرتجف يسأل عمّا تتضمنه قاعدة الخمسة عشر.' },
    optionRationales: [
      { en: 'Correct — Fast carbohydrate is taken, then glucose is rechecked after a short wait and repeated if still low.', ar: 'صحيح — يؤخذ كربوهيدرات سريعة، ثم يعاد قياس الجلوكوز بعد انتظار قصير ويكرر إن بقي منخفضاً.' },
      { en: 'Exercise lowers glucose further and delays the needed treatment.', ar: 'التمرين يخفض الجلوكوز أكثر ويؤخر العلاج اللازم.' },
      { en: 'Insulin would deepen hypoglycaemia and is the opposite of treatment.', ar: 'الأنسولين يعمّق نقص السكر وهو عكس العلاج المطلوب.' },
      { en: 'Fasting prolongs the low and risks seizures or unconsciousness.', ar: 'الصيام يطيل الانخفاض ويخاطر بالتشنجات أو فقدان الوعي.' },
    ],
  },
  'q-L15-040-03': {
    vignette: { en: 'Bloods return after chemotherapy for a bulky lymphoma and the team reviews them.', ar: 'تعود التحاليل بعد علاج كيميائي لليمفوما كبيرة ويراجعها الفريق.' },
    optionRationales: [
      { en: 'Correct — Dying tumour cells release potassium and phosphate while calcium falls, the classic pattern.', ar: 'صحيح — الخلايا الورمية الميتة تطلق البوتاسيوم والفوسفات بينما ينخفض الكالسيوم، وهو النمط الكلاسيكي.' },
      { en: 'Low potassium with high calcium points away from tumour lysis.', ar: 'بوتاسيوم منخفض مع كالسيوم مرتفع يشير بعيداً عن تحلل الورم.' },
      { en: 'High calcium with low phosphate is roughly the reverse pattern.', ar: 'كالسيوم مرتفع مع فوسفات منخفض هو تقريباً النمط المعكوس.' },
      { en: 'Fever with normal electrolytes suggests infection, not lysis.', ar: 'حمى مع إلكتروليتات طبيعية توحي بعدوى، لا بتحلل ورم.' },
    ],
  },
  'q-L15-040-04': {
    vignette: { en: 'A postoperative patient is pale, tachycardic and increasingly drowsy.', ar: 'مريض بعد عملية شاحب ومتسارع النبض ويزداد نعاسه.' },
    optionRationales: [
      { en: 'Completing a full assessment first delays treatment in a deteriorating patient.', ar: 'إكمال تقييم كامل أولاً يؤخر العلاج عند مريض يتدهور.' },
      { en: 'Correct — In instability, treatment and assessment proceed together, reassessing as you act.', ar: 'صحيح — عند عدم الاستقرار يسير العلاج والتقييم معاً، مع إعادة التقييم أثناء العمل.' },
      { en: 'Waiting passively wastes the window where intervention changes outcome.', ar: 'الانتظار السلبي يضيّع النافذة التي يغيّر فيها التدخل النتيجة.' },
      { en: 'Documentation matters, but only after the patient is being treated.', ar: 'التوثيق مهم، لكن بعد بدء علاج المريض فقط.' },
    ],
  },
  'q-L15-040-05': {
    vignette: { en: 'Two hours after surgery the drain bottle is filling quickly with blood.', ar: 'بعد ساعتين من الجراحة تمتلئ زجاجة التصريف سريعاً بالدم.' },
    optionRationales: [
      { en: 'Decreasing serous drainage is the expected, reassuring course.', ar: 'تصريف مصلي متناقص هو المسار المتوقع والمطمئن.' },
      { en: 'Correct — Rapid bloody output with tachycardia signals bleeding needing urgent review.', ar: 'صحيح — ناتج دموي سريع مع تسارع نبض يدل على نزيف يحتاج مراجعة عاجلة.' },
      { en: 'Mild wound pain is common after surgery and not a bleeding sign alone.', ar: 'ألم جرح خفيف شائع بعد الجراحة وليس علامة نزيف وحده.' },
      { en: 'A dry dressing suggests the wound itself is not bleeding externally.', ar: 'ضمادة جافة توحي بأن الجرح نفسه لا ينزف خارجياً.' },
    ],
  },
  'q-L15-040-06': {
    vignette: { en: 'A chemotherapy patient spikes a fever and neutrophils are known to be very low.', ar: 'مريض علاج كيميائي ترتفع حرارته ويُعرف أن عدلاته منخفضة جداً.' },
    optionRationales: [
      { en: 'Correct — Febrile neutropenia is an emergency; antibiotics start within the first hour.', ar: 'صحيح — حمى نقص العدلات طارئة؛ تبدأ المضادات خلال الساعة الأولى.' },
      { en: 'Waiting four hours allows sepsis to advance in an undefended patient.', ar: 'انتظار أربع ساعات يسمح للإنتان بالتقدم عند مريض بلا دفاع.' },
      { en: 'Twelve hours of delay risks septic shock and death.', ar: 'تأخير اثنتي عشرة ساعة يخاطر بصدمة إنتانية وموت.' },
      { en: 'A full day without antibiotics is indefensible in this emergency.', ar: 'يوم كامل بلا مضادات لا يمكن تبريره في هذه الطارئة.' },
    ],
  },
  'q-L15-040-07': {
    vignette: { en: 'A patient with a spinal cord injury develops a pounding headache and flushing.', ar: 'مريض إصابة حبل شوكي يصاب بصداع نابض واحمرار.' },
    optionRationales: [
      { en: 'Lying flat raises intracranial pressure and worsens the hypertension.', ar: 'الاستلقاء يرفع الضغط داخل الجمجمة ويفاقم ارتفاع الضغط.' },
      { en: 'Correct — Sitting up lowers pressure while removing the trigger, often a blocked catheter, treats the cause.', ar: 'صحيح — الجلوس يخفض الضغط بينما إزالة المحفز، غالباً قسطرة مسدودة، تعالج السبب.' },
      { en: 'Drugs before removing the stimulus miss the trigger driving the crisis.', ar: 'الأدوية قبل إزالة المحفز تفوّت السبب الذي يقود الأزمة.' },
      { en: 'Catheterising blindly without checking ignores kinks or a full bladder first.', ar: 'القسطرة عمياء دون فحص تتجاهل الانثناءات أو مثانة ممتلئة أولاً.' },
    ],
  },
  'q-L15-040-08': {
    vignette: { en: 'A nurse prepares a high-alert infusion while the ward is busy and noisy.', ar: 'ممرضة تحضّر تسريباً عالي الخطورة بينما الجناح مشغول وصاخب.' },
    optionRationales: [
      { en: 'Working alone removes the safety net that catches calculation slips.', ar: 'العمل وحيداً يزيل شبكة الأمان التي تلتقط أخطاء الحساب.' },
      { en: 'Correct — Independent double checks catch the commonest serious errors before they reach patients.', ar: 'صحيح — الفحص المزدوج المستقل يلتقط أخطر الأخطاء الشائعة قبل وصولها للمرضى.' },
      { en: 'Verbal orders alone invite mishearing, especially with similar drug names.', ar: 'الأوامر الشفوية وحدها تدعو لسوء السماع، خاصة مع أسماء أدوية متشابهة.' },
      { en: 'Skipping documentation hides errors and breaks continuity of care.', ar: 'تخطي التوثيق يخفي الأخطاء ويكسر استمرارية الرعاية.' },
    ],
  },
  'q-L15-040-09': {
    vignette: { en: 'A stable patient reports new nausea and the exam asks the first nursing action.', ar: 'مريض مستقر يبلغ عن غثيان جديد ويسأل الامتحان عن أول إجراء تمريضي.' },
    optionRationales: [
      { en: 'Treating immediately without assessing may mask the underlying cause.', ar: 'العلاج فوراً دون تقييم قد يحجب السبب الكامن وراء العرض.' },
      { en: 'Correct — With a stable patient, assess the symptom and its meaning before acting.', ar: 'صحيح — مع مريض مستقر، قيّم العرض ومعناه قبل التصرف.' },
      { en: 'Calling family does not establish what the symptom signifies clinically.', ar: 'الاتصال بالعائلة لا يحدد ما يعنيه العرض سريرياً.' },
      { en: 'Documenting first records a symptom nobody has yet evaluated.', ar: 'التوثيق أولاً يسجل عرضاً لم يقيّمه أحد بعد.' },
    ],
  },
  'q-L15-040-10': {
    vignette: { en: 'Infection rates on the ward are reviewed at the monthly governance meeting.', ar: 'تُراجع معدلات العدوى في الجناح باجتماع الحوكمة الشهري.' },
    optionRationales: [
      { en: 'Longer antibiotic courses drive resistance without preventing transmission.', ar: 'دورات مضادات أطول تقود المقاومة دون منع انتقال العدوى.' },
      { en: 'Correct — Hand hygiene at the right moments interrupts the main route of spread.', ar: 'صحيح — نظافة اليدين في اللحظات الصحيحة تقطع الطريق الرئيسي للانتشار.' },
      { en: 'More gloves without hand hygiene give false reassurance and spread organisms.', ar: 'قفازات أكثر دون نظافة يدين تعطي طمأنينة زائفة وتنشر الميكروبات.' },
      { en: 'Fewer observations miss deterioration and do nothing for infection.', ar: 'ملاحظات أقل تفوّت التدهور ولا تفعل شيئاً للعدوى.' },
    ],
  },
  'q-L15-040-11': {
    vignette: { en: 'A dose was given late, the patient is unharmed, and the nurse wonders about reporting.', ar: 'أُعطيت جرعة متأخرة، والمريض لم يتضرر، وتتساءل الممرضة عن الإبلاغ.' },
    optionRationales: [
      { en: 'Silence guarantees the same system flaw will harm someone later.', ar: 'الصمت يضمن أن عيب النظام نفسه سيؤذي شخصاً لاحقاً.' },
      { en: 'Correct — Reporting a no-harm error lets the system be fixed before harm occurs.', ar: 'صحيح — الإبلاغ عن خطأ بلا ضرر يسمح بإصلاح النظام قبل حدوث ضرر.' },
      { en: 'Blaming a colleague poisons culture and fixes nothing in the process.', ar: 'لوم زميل يسمم الثقافة ولا يصلح شيئاً في العملية.' },
      { en: 'Altering the record is falsification and a serious professional offence.', ar: 'تغيير السجل تزوير ومخالفة مهنية خطيرة جداً.' },
    ],
  },
  'q-L15-040-12': {
    vignette: { en: 'On rounds, several small observations about one patient are mentioned in passing.', ar: 'في الجولة، تُذكر عدة ملاحظات صغيرة عن مريض واحد عرضاً.' },
    optionRationales: [
      { en: 'Correct — Stopping eating and giving up signals decline that early support can still reverse.', ar: 'صحيح — التوقف عن الأكل والاستسلام يدل على تدهور ما زال الدعم المبكر يعكسه.' },
      { en: 'A bed number change is administrative and carries no clinical meaning.', ar: 'تغيّر رقم السرير إداري ولا يحمل معنى سريرياً.' },
      { en: 'Curtain colour has no plausible effect on patient outcome.', ar: 'لون الستارة بلا تأثير معقول على نتيجة المريض.' },
      { en: 'Visitor count alone says little without knowing the support provided.', ar: 'عدد الزوار وحده يقول القليل دون معرفة الدعم المقدم.' },
    ],
  },
  // quiz-NV-L16-001 — Leadership Styles in Nursing Practice
  'q-L16-001-01': {
    vignette: { en: 'A junior nurse quietly reorganises a chaotic shift so deteriorating patients are seen first.', ar: 'ممرضة صغيرة تعيد تنظيم وردية فوضوية بهدوء ليرى المتدهورون أولاً.' },
    optionRationales: [
      { en: 'A title alone does not influence care; many title holders never lead.', ar: 'اللقب وحده لا يؤثر في الرعاية؛ كثير من أصحاب الألقاب لا يقودون أبداً.' },
      { en: 'Correct — Leadership is influence over care and the people delivering it, title or not.', ar: 'صحيح — القيادة تأثير في الرعاية ومن يقدمونها، بلقب أو بدونه.' },
      { en: 'Finishing tasks is diligence, not necessarily influence on others.', ar: 'إنهاء المهام اجتهاد، وليس بالضرورة تأثيراً في الآخرين.' },
      { en: 'Following policy exactly is compliance, which may involve no leadership.', ar: 'اتباع السياسة حرفياً امتثال، وقد لا يتضمن قيادة.' },
    ],
  },
  'q-L16-001-02': {
    vignette: { en: 'A patient arrests and the team looks to the nurse coordinating the response.', ar: 'يتوقف قلب مريض وينظر الفريق للممرضة المنسقة للاستجابة.' },
    optionRationales: [
      { en: 'Democratic discussion is far too slow when seconds decide survival.', ar: 'النقاش الديمقراطي بطيء جداً حين تقرر الثواني النجاة.' },
      { en: 'Correct — Direct, autocratic commands coordinate the arrest team fastest and safest.', ar: 'صحيح — أوامر مباشرة سلطوية تنسق فريق التوقف بأسرع وأسلم شكل.' },
      { en: 'Hands-off leadership in an arrest leaves roles unassigned and chaotic.', ar: 'قيادة بلا تدخل في التوقف تترك الأدوار غير مسندة وفوضوية.' },
      { en: 'Seeking consensus delays compressions and defibrillation dangerously.', ar: 'طلب الإجماع يؤخر الضغطات وإزالة الرجفان بشكل خطير.' },
    ],
  },
  'q-L16-001-03': {
    vignette: { en: 'The ward wants to redesign its falls-prevention process over the coming month.', ar: 'يريد الجناح إعادة تصميم عملية الوقاية من السقوط خلال الشهر القادم.' },
    optionRationales: [
      { en: 'Emergencies need immediate direction, not group deliberation.', ar: 'الطوارئ تحتاج توجيهاً فورياً، لا مداولة جماعية.' },
      { en: 'Correct — Quality improvement benefits from shared ideas, ownership and planning together.', ar: 'صحيح — تحسين الجودة يستفيد من أفكار مشتركة وملكية وتخطيط جماعي.' },
      { en: 'A single urgent decision cannot wait for democratic process.', ar: 'قرار عاجل واحد لا يستطيع انتظار عملية ديمقراطية.' },
      { en: 'Discipline is a management process, not a democratic vote.', ar: 'الانضباط عملية إدارية، وليس تصويتاً ديمقراطياً.' },
    ],
  },
  'q-L16-001-04': {
    vignette: { en: 'A specialist team of senior nurses runs its own clinic with minimal oversight.', ar: 'فريق متخصص من ممرضات كبيرات يدير عيادته بإشراف أدنى.' },
    optionRationales: [
      { en: 'New graduates need direction and support, not abandonment to chance.', ar: 'الخريجون الجدد يحتاجون توجيهاً ودعماً، لا تركاً للصدفة.' },
      { en: 'Correct — Experienced, motivated experts thrive with autonomy and light-touch leadership.', ar: 'صحيح — خبراء ذوو خبرة ودافعية يزدهرون بالاستقلالية وقيادة خفيفة.' },
      { en: 'Unstable patients demand active direction, never a hands-off style.', ar: 'مرضى غير مستقرين يتطلبون توجيهاً نشطاً، لا أسلوباً بلا تدخل.' },
      { en: 'A new team lacks shared norms and needs structure first.', ar: 'فريق جديد يفتقر لمعايير مشتركة ويحتاج بنية أولاً.' },
    ],
  },
  'q-L16-001-05': {
    vignette: { en: 'A new matron talks about the ward the team could become, not just today\'s rota.', ar: 'رئيسة جديدة تتحدث عن الجناح الذي يمكن أن يصبحه الفريق، لا جدول اليوم فقط.' },
    optionRationales: [
      { en: 'Rewards for tasks describe transactional, not transformational, leadership.', ar: 'مكافآت المهام تصف قيادة تبادلية، لا تحويلية.' },
      { en: 'Correct — Shared vision and developing people are the heart of transformational leadership.', ar: 'صحيح — رؤية مشتركة وتطوير الناس قلب القيادة التحويلية.' },
      { en: 'Strict rules are control, the opposite of inspiring transformation.', ar: 'قواعد صارمة سيطرة، وهي عكس إلهام التحول.' },
      { en: 'Avoiding decisions is abdication, not transformation of anything.', ar: 'تجنب القرارات تنازل، وليس تحويلاً لأي شيء.' },
    ],
  },
  'q-L16-001-06': {
    vignette: { en: 'One nurse needs close guidance while her experienced colleague needs only a goal.', ar: 'ممرضة تحتاج إرشاداً قريباً بينما زميلتها الخبيرة تحتاج هدفاً فقط.' },
    optionRationales: [
      { en: 'One fixed style fails people at different competence and confidence levels.', ar: 'أسلوب ثابت واحد يفشل مع أشخاص بمستويات كفاءة وثقة مختلفة.' },
      { en: 'Correct — Situational leadership matches direction and support to person and situation.', ar: 'صحيح — القيادة الموقفية تطابق التوجيه والدعم مع الشخص والموقف.' },
      { en: 'Letting the team decide everything ignores differing readiness levels.', ar: 'ترك الفريق يقرر كل شيء يتجاهل اختلاف مستويات الجاهزية.' },
      { en: 'Following the loudest voice is surrender, not situational judgement.', ar: 'اتباع الصوت الأعلى استسلام، وليس حكماً موقفياً.' },
    ],
  },
  'q-L16-001-07': {
    vignette: { en: 'A new graduate knows the theory but freezes when prioritising her patients.', ar: 'خريجة جديدة تعرف النظرية لكنها تتجمد عند ترتيب أولويات مرضاها.' },
    optionRationales: [
      { en: 'Leaving her alone risks patients and crushes fragile confidence.', ar: 'تركها وحدها يخاطر بالمرضى ويسحق ثقة هشة.' },
      { en: 'Correct — Clear direction with support and close supervision builds competence safely.', ar: 'صحيح — توجيه واضح مع دعم وإشراف قريب يبني الكفاءة بأمان.' },
      { en: 'Instructing the whole team misses her individual development need.', ar: 'تعليم الفريق كله يفوّت حاجتها التطويرية الفردية.' },
      { en: 'The most complex patients would overwhelm a hesitant beginner.', ar: 'أعقد المرضى سيغمرون مبتدئة مترددة تماماً.' },
    ],
  },
  'q-L16-001-08': {
    vignette: { en: 'Staff watch whether the new charge nurse keeps her word about breaks.', ar: 'يراقب الطاقم هل تفي الممرضة المسؤولة الجديدة بكلمتها عن الاستراحات.' },
    optionRationales: [
      { en: 'Overpromising destroys trust the first time reality intervenes.', ar: 'الوعد الزائد يدمر الثقة أول مرة يتدخل الواقع.' },
      { en: 'Correct — Doing what you said and admitting mistakes builds trust fastest.', ar: 'صحيح — فعل ما قلته والاعتراف بالأخطاء يبني الثقة أسرع.' },
      { en: 'Hiding problems teaches staff to hide theirs from you.', ar: 'إخفاء المشكلات يعلّم الطاقم إخفاء مشكلاتهم عنك.' },
      { en: 'Blaming the previous shift models evasion, not accountability.', ar: 'لوم الوردية السابقة نموذج للتهرب، لا للمساءلة.' },
    ],
  },
  'q-L16-001-09': {
    vignette: { en: 'After a difficult death, the leader notices her own irritation rising at handover.', ar: 'بعد وفاة صعبة، تلاحظ القائدة تهيجها يتصاعد عند التسليم.' },
    optionRationales: [
      { en: 'Suppressing all emotion prevents the awareness leadership requires.', ar: 'كبت كل المشاعر يمنع الوعي الذي تتطلبه القيادة.' },
      { en: 'Correct — Recognising your own reactions and reading the team is emotional intelligence.', ar: 'صحيح — التعرف على ردود فعلك وقراءة الفريق ذكاء عاطفي.' },
      { en: 'Ignoring staff distress erodes morale and retention over time.', ar: 'تجاهل ضيق الطاقم ينخر المعنويات والاحتفاظ مع الوقت.' },
      { en: 'Deciding without listening misses information and alienates people.', ar: 'القرار دون إصغاء يفوّت معلومات وينفّر الناس.' },
    ],
  },
  'q-L16-001-10': {
    vignette: { en: 'A staff nurse sees a senior colleague skip hand hygiene before a dressing.', ar: 'ممرضة ترى زميلاً كبيراً يتخطى نظافة اليدين قبل ضمادة.' },
    optionRationales: [
      { en: 'Silence out of respect leaves patients exposed to preventable harm.', ar: 'الصمت احتراماً يترك المرضى معرضين لضرر يمكن منعه.' },
      { en: 'Correct — Speaking up through the right channel protects patients regardless of seniority.', ar: 'صحيح — التحدث عبر القناة الصحيحة يحمي المرضى بغض النظر عن الأقدمية.' },
      { en: 'Telling other staff only spreads gossip without stopping the practice.', ar: 'إخبار الطاقم فقط ينشر نميمة دون إيقاف الممارسة.' },
      { en: 'Waiting for someone else usually means nobody acts at all.', ar: 'انتظار شخص آخر يعني عادة ألا يتصرف أحد إطلاقاً.' },
    ],
  },
  'q-L16-001-11': {
    vignette: { en: 'A manager offers a bonus for hitting documentation targets and warns those who miss.', ar: 'مديرة تعرض مكافأة لبلوغ أهداف التوثيق وتحذر من يفوّتها.' },
    optionRationales: [
      { en: 'Inspiring a shared vision is transformational, not transactional.', ar: 'إلهام رؤية مشتركة تحويلي، وليس تبادلياً.' },
      { en: 'Correct — Rewarding performance and correcting deviation is the transactional exchange.', ar: 'صحيح — مكافأة الأداء وتصحيح الانحراف هو التبادل التبادلي.' },
      { en: 'Leaving the team to decide describes laissez-faire leadership.', ar: 'ترك الفريق يقرر يصف قيادة عدم التدخل.' },
      { en: 'Consulting on every decision is democratic, not transactional.', ar: 'التشاور في كل قرار ديمقراطي، وليس تبادلياً.' },
    ],
  },
  'q-L16-001-12': {
    vignette: { en: 'An expert nurse is told exactly how to do a routine dressing she has done for years.', ar: 'ممرضة خبيرة تُقال لها بالضبط كيفية ضمادة روتينية تفعلها منذ سنوات.' },
    optionRationales: [
      { en: 'Micromanaging an expert rarely raises motivation; it insults competence.', ar: 'إدارة خبيرة بالتفصيل نادراً ترفع الدافعية؛ إنها تهين الكفاءة.' },
      { en: 'Correct — Unneeded step-by-step direction frustrates experts and reduces autonomy.', ar: 'صحيح — توجيه خطوة بخطوة غير لازم يحبط الخبراء ويقلل الاستقلالية.' },
      { en: 'She has nothing new to learn from instructions she could teach.', ar: 'لا شيء جديد تتعلمه من تعليمات تستطيع تدريسها.' },
      { en: 'Resentment at being patronised damages rather than builds teamwork.', ar: 'الاستياء من الاستعلاء يضر العمل الجماعي بدل بنائه.' },
    ],
  },
  // quiz-NV-L16-002 — Management Versus Leadership in Nursing
  'q-L16-002-01': {
    vignette: { en: 'The rota, staffing numbers and stock levels all land on one person\'s desk.', ar: 'الجدول وأعداد الطاقم ومستويات المخزون تقع كلها على مكتب شخص واحد.' },
    optionRationales: [
      { en: 'Vision and inspiration belong mainly to leadership, not management.', ar: 'الرؤية والإلهام ينتميان أساساً للقيادة، لا للإدارة.' },
      { en: 'Correct — Planning, organising, staffing and controlling are core management functions.', ar: 'صحيح — التخطيط والتنظيم والتوظيف والرقابة وظائف إدارية أساسية.' },
      { en: 'Personal charisma is neither required nor central to management.', ar: 'الكاريزما الشخصية ليست مطلوبة ولا مركزية للإدارة.' },
      { en: 'Clinical procedures are practice, not the management function itself.', ar: 'الإجراءات السريرية ممارسة، وليست وظيفة الإدارة ذاتها.' },
    ],
  },
  'q-L16-002-02': {
    vignette: { en: 'A nurse persuades a sceptical team to trial a new handover approach.', ar: 'ممرضة تقنع فريقاً متشككاً بتجربة أسلوب تسليم جديد.' },
    optionRationales: [
      { en: 'Budgets are a management resource task, not leadership\'s core.', ar: 'الميزانيات مهمة موارد إدارية، وليست جوهر القيادة.' },
      { en: 'Correct — Direction, alignment and motivating change define leadership work.', ar: 'صحيح — الاتجاه والمواءمة وتحفيز التغيير تعرّف عمل القيادة.' },
      { en: 'Completing the rota is scheduling, a management activity.', ar: 'إكمال الجدول جدولة، وهي نشاط إداري.' },
      { en: 'Ordering equipment keeps supplies flowing but leads nobody.', ar: 'طلب المعدات يبقي الإمدادات جارية لكنه لا يقود أحداً.' },
    ],
  },
  'q-L16-002-03': {
    vignette: { en: 'Every form is filed perfectly, yet practice has not changed in five years.', ar: 'كل نموذج يُحفظ بإتقان، ومع ذلك لم تتغير الممارسة منذ خمس سنوات.' },
    optionRationales: [
      { en: 'Strong management prevents chaos; order is exactly what it produces.', ar: 'إدارة قوية تمنع الفوضى؛ النظام بالضبط ما تنتجه.' },
      { en: 'Correct — Without leadership, a well-managed unit stays orderly but stagnant.', ar: 'صحيح — بدون قيادة، تبقى وحدة مدارة جيداً منظمة لكن راكدة.' },
      { en: 'Innovation needs leadership to challenge comfortable routines.', ar: 'الابتكار يحتاج قيادة تتحدى الروتين المريح.' },
      { en: 'Staffing levels vary for many reasons beyond this contrast.', ar: 'مستويات التوظيف تتغير لأسباب كثيرة خارج هذا التباين.' },
    ],
  },
  'q-L16-002-04': {
    vignette: { en: 'A nurse is made responsible for falls but cannot change staffing or buy equipment.', ar: 'ممرضة تُجعل مسؤولة عن السقوط لكنها لا تستطيع تغيير التوظيف أو شراء معدات.' },
    optionRationales: [
      { en: 'A warning adds pressure without giving means to succeed.', ar: 'تحذير يضيف ضغطاً دون منح وسائل النجاح.' },
      { en: 'Correct — Responsibility must come with matching authority and resources to act.', ar: 'صحيح — المسؤولية يجب أن تأتي مع سلطة وموارد مطابقة للتصرف.' },
      { en: 'A longer shift gives time, not power over causes.', ar: 'وردية أطول تعطي وقتاً، لا سلطة على الأسباب.' },
      { en: 'An apology does nothing to make the responsibility achievable.', ar: 'اعتذار لا يفعل شيئاً لجعل المسؤولية قابلة للتحقيق.' },
    ],
  },
  'q-L16-002-05': {
    vignette: { en: 'A governance review lists what the framework covers and what it never should.', ar: 'مراجعة حوكمة تسرد ما يغطيه الإطار وما لا ينبغي أبداً.' },
    optionRationales: [
      { en: 'Audit and risk management are pillars of clinical governance.', ar: 'التدقيق وإدارة المخاطر ركائز للحوكمة السريرية.' },
      { en: 'Incident reporting feeds learning, a core governance activity.', ar: 'الإبلاغ عن الحوادث يغذي التعلم، نشاط حوكمة أساسي.' },
      { en: 'Education and standards keep practice current and safe.', ar: 'التعليم والمعايير يبقيان الممارسة حديثة وآمنة.' },
      { en: 'Correct — Ignoring near misses throws away free lessons before harm happens.', ar: 'صحيح — تجاهل الحوادث القريبة يرمي دروساً مجانية قبل حدوث ضرر.' },
    ],
  },
  'q-L16-002-06': {
    vignette: { en: 'The new manager is always at a bedside, while appraisals and audits pile up.', ar: 'المديرة الجديدة دائماً عند سرير، بينما تتراكم التقييمات والتدقيقات.' },
    optionRationales: [
      { en: 'Bedside work maintains, rather than loses, clinical skill.', ar: 'عمل السرير يحافظ على المهارة السريرية بدل فقدانها.' },
      { en: 'Correct — Doing clinical tasks all shift neglects planning, quality and staff support.', ar: 'صحيح — فعل مهام سريرية طوال الوردية يهمل التخطيط والجودة ودعم الطاقم.' },
      { en: 'Being liked is not the principal risk of this pattern.', ar: 'أن تكون محبوبة ليس الخطر الرئيسي لهذا النمط.' },
      { en: 'Overstaffing is unrelated to how the manager spends time.', ar: 'فائض التوظيف لا علاقة له بكيفية قضاء المديرة وقتها.' },
    ],
  },
  'q-L16-002-07': {
    vignette: { en: 'A staff nurse with no title convinces the ward to change its pressure-area rounds.', ar: 'ممرضة بلا لقب تقنع الجناح بتغيير جولات مناطق الضغط.' },
    optionRationales: [
      { en: 'Formal authority helps some leaders but is not required to lead.', ar: 'سلطة رسمية تساعد بعض القادة لكنها ليست مطلوبة للقيادة.' },
      { en: 'Correct — Influence without formal authority is exactly how she led change.', ar: 'صحيح — تأثير دون سلطة رسمية بالضبط كيف قادت التغيير.' },
      { en: 'Authority is the right to act; responsibility is the obligation.', ar: 'السلطة حق التصرف؛ والمسؤولية هي الالتزام.' },
      { en: 'Authority can be delegated, which is how deputies function.', ar: 'يمكن تفويض السلطة، وهكذا يعمل النواب.' },
    ],
  },
  'q-L16-002-08': {
    vignette: { en: 'Staff ask what their nurse manager can actually change on the unit.', ar: 'يسأل الطاقم عما تستطيع مديرتهم تغييره فعلياً في الوحدة.' },
    optionRationales: [
      { en: 'National policy is set far above unit management level.', ar: 'سياسة وطنية توضع بعيداً فوق مستوى إدارة الوحدة.' },
      { en: 'Correct — Staffing, skill mix and escalation culture are shaped by the manager.', ar: 'صحيح — التوظيف ومزيج المهارات وثقافة التصعيد تشكلها المديرة.' },
      { en: 'Drug licensing belongs to regulators, not ward managers.', ar: 'ترخيص الأدوية للمنظمين، لا لمديري الأجنحة.' },
      { en: 'Medical curricula are set by universities and professional bodies.', ar: 'مناهج الطب تضعها الجامعات والهيئات المهنية.' },
    ],
  },
  'q-L16-002-09': {
    vignette: { en: 'A new manager arrives keen to fix everything she dislikes immediately.', ar: 'مديرة جديدة تصل متحمسة لإصلاح كل ما لا يعجبها فوراً.' },
    optionRationales: [
      { en: 'Changing everything at once alienates staff and breaks what works.', ar: 'تغيير كل شيء دفعة واحدة ينفّر الطاقم ويكسر ما يعمل.' },
      { en: 'Correct — Understanding the unit, building relationships and seeking feedback comes first.', ar: 'صحيح — فهم الوحدة وبناء العلاقات وطلب التغذية الراجعة يأتي أولاً.' },
      { en: 'Reducing staff before understanding needs endangers safety.', ar: 'تقليل الطاقم قبل فهم الاحتياجات يخاطر بالسلامة.' },
      { en: 'Rewriting all policies ignores why they exist and who owns them.', ar: 'إعادة كتابة كل السياسات تتجاهل سبب وجودها ومالكها.' },
    ],
  },
  'q-L16-002-10': {
    vignette: { en: 'Two activities fill the charge nurse\'s afternoon; only one is leadership.', ar: 'نشاطان يملآن عصر الممرضة المسؤولة؛ واحد فقط قيادة.' },
    optionRationales: [
      { en: 'Completing the roster is a classic management task.', ar: 'إكمال الجدول مهمة إدارية كلاسيكية.' },
      { en: 'Correct — Inspiring adoption of a safety improvement is leadership behaviour.', ar: 'صحيح — إلهام تبني تحسين سلامة سلوك قيادي.' },
      { en: 'Ordering stock maintains supplies; it influences nobody\'s direction.', ar: 'طلب المخزون يحافظ على الإمدادات؛ لا يؤثر في اتجاه أحد.' },
      { en: 'Auditing documentation is control, a management function.', ar: 'تدقيق التوثيق رقابة، وهي وظيفة إدارية.' },
    ],
  },
  'q-L16-002-11': {
    vignette: { en: 'Visitors ask how they can tell governance here is real, not paperwork.', ar: 'زوار يسألون كيف يعرفون أن الحوكمة هنا حقيقية، لا ورق.' },
    optionRationales: [
      { en: 'Policies in a folder prove existence, not use or effect.', ar: 'سياسات في ملف تثبت الوجود، لا الاستخدام أو الأثر.' },
      { en: 'Correct — Open safety discussion with improvements acted on shows governance working.', ar: 'صحيح — نقاش سلامة مفتوح مع تنفيذ تحسينات يظهر الحوكمة تعمل.' },
      { en: 'Monthly meetings can occur while nothing ever changes.', ar: 'اجتماعات شهرية قد تحدث بينما لا يتغير شيء أبداً.' },
      { en: 'Zero incident reports usually signals fear, not safety.', ar: 'صفر تقارير حوادث يدل عادة على خوف، لا سلامة.' },
    ],
  },
  'q-L16-002-12': {
    vignette: { en: 'Handover must improve, but shift times are controlled by another department.', ar: 'يجب تحسين التسليم، لكن أوقات الورديات تتحكم بها إدارة أخرى.' },
    optionRationales: [
      { en: 'Refusing abandons an improvement patients need for handover safety.', ar: 'الرفض يتخلى عن تحسين يحتاجه المرضى لسلامة التسليم.' },
      { en: 'Correct — Negotiating authority or escalating the constraint matches responsibility with power.', ar: 'صحيح — التفاوض على السلطة أو تصعيد القيد يطابق المسؤولية مع القوة.' },
      { en: 'Blaming staff punishes people for a structural barrier.', ar: 'لوم الطاقم يعاقب أشخاصاً على حاجز بنيوي.' },
      { en: 'Ignoring the task leaves handover risk exactly as it was.', ar: 'تجاهل المهمة يترك خطر التسليم كما كان بالضبط.' },
    ],
  },
  // quiz-NV-L16-003 — The Five Rights of Delegation
  'q-L16-003-01': {
    vignette: { en: 'A nursing assistant gives a bed bath the nurse delegated, and skin damage is found.', ar: 'مساعدة تمريض تعطي حمام سرير فوّضته الممرضة، ويوجد تلف جلد.' },
    optionRationales: [
      { en: 'Performing a task makes the assistant responsible for their actions, not overall outcome.', ar: 'أداء مهمة يجعل المساعدة مسؤولة عن أفعالها، لا النتيجة الكلية.' },
      { en: 'Correct — The delegating nurse remains accountable for the patient outcome.', ar: 'صحيح — الممرضة المفوّضة تبقى مساءلة عن نتيجة المريض.' },
      { en: 'The manager owns systems, not this individual delegated outcome.', ar: 'المديرة تملك الأنظمة، لا نتيجة هذا التفويض الفردي.' },
      { en: 'Accountability is not split equally; it stays with the nurse.', ar: 'المساءلة لا تُقسم بالتساوي؛ تبقى مع الممرضة.' },
    ],
  },
  'q-L16-003-02': {
    vignette: { en: 'The nurse scans her patients deciding whose care can safely be delegated.', ar: 'تمسح الممرضة مرضاها مقررة من يمكن تفويض رعايته بأمان.' },
    optionRationales: [
      { en: 'Unstable vital signs in a new admission demand nurse assessment.', ar: 'علامات حيوية غير مستقرة في دخول جديد تتطلب تقييم ممرضة.' },
      { en: 'Correct — Stable, predictable condition is the right circumstance for delegation.', ar: 'صحيح — حالة مستقرة ومتوقعة هي الظرف الصحيح للتفويض.' },
      { en: 'The first postoperative hour is unpredictable and needs the nurse.', ar: 'الساعة الأولى بعد الجراحة غير متوقعة وتحتاج الممرضة.' },
      { en: 'Just returned from recovery, the patient still needs close assessment.', ar: 'عائد للتو من الإفاقة، ما زال المريض يحتاج تقييماً قريباً.' },
    ],
  },
  'q-L16-003-03': {
    vignette: { en: 'A patient reports pain and the assistant is nearby with the observation chart.', ar: 'مريض يبلغ عن ألم والمساعدة قريبة مع جدول الملاحظات.' },
    optionRationales: [
      { en: 'Correct — Collecting and reporting the stated score is data gathering, delegable.', ar: 'صحيح — جمع الدرجة المذكورة والإبلاغ عنها جمع بيانات، قابل للتفويض.' },
      { en: 'Choosing an analgesic is a nursing judgement that cannot be delegated.', ar: 'اختيار مسكن حكم تمريضي لا يمكن تفويضه.' },
      { en: 'Interpreting the score clinically requires registered nurse judgement.', ar: 'تفسير الدرجة سريرياً يتطلب حكم ممرضة مسجلة.' },
      { en: 'Planning pain management is nursing process work, not delegable.', ar: 'تخطيط إدارة الألم عمل عملية تمريضية، غير قابل للتفويض.' },
    ],
  },
  'q-L16-003-04': {
    vignette: { en: 'A student lists the five rights from memory and adds one extra item.', ar: 'طالبة تسرد الحقوق الخمسة من الذاكرة وتضيف عنصراً إضافياً.' },
    optionRationales: [
      { en: 'Right task is genuinely one of the five rights.', ar: 'المهمة الصحيحة فعلاً أحد الحقوق الخمسة.' },
      { en: 'Right person is genuinely one of the five rights.', ar: 'الشخص الصحيح فعلاً أحد الحقوق الخمسة.' },
      { en: 'Correct — Pay grade never appears in the five rights of delegation.', ar: 'صحيح — درجة الأجر لا تظهر أبداً في حقوق التفويض الخمسة.' },
      { en: 'Right supervision and evaluation completes the five rights.', ar: 'الإشراف والتقييم الصحيحان يكملان الحقوق الخمسة.' },
    ],
  },
  'q-L16-003-05': {
    vignette: { en: 'Tasks are handed over clearly each morning, yet nobody ever checks results.', ar: 'تُسلّم المهام بوضوح كل صباح، ومع ذلك لا أحد يفحص النتائج أبداً.' },
    optionRationales: [
      { en: 'The tasks themselves were appropriate, so right task held.', ar: 'المهام ذاتها كانت مناسبة، فالمهمة الصحيحة تحققت.' },
      { en: 'Clear lists show direction and communication were given.', ar: 'قوائم واضحة تظهر أن التوجيه والتواصل أُعطيا.' },
      { en: 'Correct — Never checking work fails right supervision and evaluation.', ar: 'صحيح — عدم فحص العمل أبداً يفشل الإشراف والتقييم الصحيحين.' },
      { en: 'Nothing suggests the wrong people received the tasks.', ar: 'لا شيء يوحي بأن أشخاصاً خطأ تلقوا المهام.' },
    ],
  },
  'q-L16-003-06': {
    vignette: { en: 'A busy nurse considers what she can hand to the assistant this shift.', ar: 'ممرضة مشغولة تفكر فيما تستطيع تسليمه للمساعدة هذه الوردية.' },
    optionRationales: [
      { en: 'Recording blood pressure on a stable patient is routinely delegable.', ar: 'تسجيل ضغط دم لمريض مستقر قابل للتفويض روتينياً.' },
      { en: 'Correct — The initial admission assessment requires nursing judgement and is never delegated.', ar: 'صحيح — تقييم الدخول الأولي يتطلب حكماً تمريضياً ولا يُفوّض أبداً.' },
      { en: 'Assisting ambulation is basic care within assistant scope.', ar: 'مساعدة المشي رعاية أساسية ضمن نطاق المساعدة.' },
      { en: 'Measuring intake and output is data collection, delegable with reporting.', ar: 'قياس المدخول والمخرج جمع بيانات، قابل للتفويض مع إبلاغ.' },
    ],
  },
  'q-L16-003-07': {
    vignette: { en: 'Two nurses discuss why handing work to each other differs from using assistants.', ar: 'ممرضتان تناقشان لماذا يختلف تسليم العمل لبعضهما عن استخدام المساعدات.' },
    optionRationales: [
      { en: 'Physician orders are not what distinguishes assignment from delegation.', ar: 'أوامر الطبيب ليست ما يميز التكليف عن التفويض.' },
      { en: 'Correct — Delegation transfers a task beyond the delegatee\'s own role; assignment distributes owned work.', ar: 'صحيح — التفويض ينقل مهمة خارج دور المفوّض إليه؛ والتكليف يوزع عملاً مملوكاً.' },
      { en: 'Written patient consent is not required for ordinary assignment.', ar: 'موافقة مريض مكتوبة غير مطلوبة للتكليف العادي.' },
      { en: 'The difference matters legally for accountability and scope.', ar: 'الفرق مهم قانونياً للمساءلة والنطاق.' },
    ],
  },
  'q-L16-003-08': {
    vignette: { en: 'A new assistant volunteers eagerly for a task she has never been trained to do.', ar: 'مساعدة جديدة تتطوع بحماس لمهمة لم تُدرب عليها أبداً.' },
    optionRationales: [
      { en: 'Years of service do not prove competence for a specific task.', ar: 'سنوات الخدمة لا تثبت كفاءة لمهمة محددة.' },
      { en: 'Correct — Right person means verified training, competence and legal authority.', ar: 'صحيح — الشخص الصحيح يعني تدريباً وكفاءة وسلطة قانونية موثقة.' },
      { en: 'Willingness without competence endangers the patient.', ar: 'استعداد دون كفاءة يعرّض المريض للخطر.' },
      { en: 'Staffing ratios describe numbers, not individual capability.', ar: 'نسب التوظيف تصف أعداداً، لا قدرة فردية.' },
    ],
  },
  'q-L16-003-09': {
    vignette: { en: 'Delegating vital signs, the nurse adds exact values that must be reported at once.', ar: 'عند تفويض العلامات الحيوية، تضيف الممرضة قيماً دقيقة يجب إبلاغها فوراً.' },
    optionRationales: [
      { en: 'Supervision is checking afterwards, not the instruction itself.', ar: 'الإشراف فحص لاحقاً، وليس التعليمات ذاتها.' },
      { en: 'Correct — Clear reporting thresholds strengthen direction and communication.', ar: 'صحيح — عتبات إبلاغ واضحة تقوّي التوجيه والتواصل.' },
      { en: 'The task was already appropriate before the sentence.', ar: 'المهمة كانت مناسبة أصلاً قبل الجملة.' },
      { en: 'The sentence says nothing about who performs the task.', ar: 'الجملة لا تقول شيئاً عن من يؤدي المهمة.' },
    ],
  },
  'q-L16-003-10': {
    vignette: { en: 'Morning care must be delegated for one of four patients on the bay.', ar: 'يجب تفويض رعاية صباحية لأحد أربعة مرضى في الجناح.' },
    optionRationales: [
      { en: 'A stable patient awaiting teaching is a suitable delegation candidate.', ar: 'مريض مستقر ينتظر تعليماً مرشح مناسب للتفويض.' },
      { en: 'Correct — New chest pain needs nurse assessment, not delegated routine care.', ar: 'صحيح — ألم صدر جديد يحتاج تقييم ممرضة، لا رعاية روتينية مفوّضة.' },
      { en: 'Walking with a cane is predictable and commonly delegated.', ar: 'المشي بعصا متوقع ويُفوّض عادة.' },
      { en: 'Requesting a shower is routine care for a stable patient.', ar: 'طلب دش رعاية روتينية لمريض مستقر.' },
    ],
  },
  'q-L16-003-11': {
    vignette: { en: 'A delegated task was done wrongly, though fortunately the patient is unharmed.', ar: 'مهمة مفوّضة نُفذت خطأ، وإن كان المريض لحسن الحظ لم يتضرر.' },
    optionRationales: [
      { en: 'Correct — Correct the care, give constructive feedback and document as required.', ar: 'صحيح — صحح الرعاية، وأعط تغذية راجعة بناءة ووثّق كما يلزم.' },
      { en: 'Ignoring it invites repetition until someone is harmed.', ar: 'تجاهله يدعو التكرار حتى يتضرر شخص.' },
      { en: 'Licensing reports are for serious misconduct, not a correctable error.', ar: 'تقارير الترخيص لسوء سلوك خطير، لا خطأ قابل للتصحيح.' },
      { en: 'Silent reassignment teaches nothing and hides the learning need.', ar: 'إعادة تكليف صامتة لا تعلّم شيئاً وتخفي حاجة التعلم.' },
    ],
  },
  'q-L16-003-12': {
    vignette: { en: 'Charge nurses describe their delegation practice during a teaching round.', ar: 'ممرضات مسؤولات يصفن ممارسة التفويض أثناء جولة تعليمية.' },
    optionRationales: [
      { en: 'Discharge teaching needs nursing judgement and evaluation of understanding.', ar: 'تعليم الخروج يحتاج حكماً تمريضياً وتقييم فهم.' },
      { en: 'Initial assessment is core nursing work that stays with the nurse.', ar: 'التقييم الأولي عمل تمريضي أساسي يبقى مع الممرضة.' },
      { en: 'Correct — Delegating measurement while retaining interpretation shows correct understanding.', ar: 'صحيح — تفويض القياس مع الاحتفاظ بالتفسير يظهر فهماً صحيحاً.' },
      { en: 'Delegated tasks remain the nurse\'s concern and accountability.', ar: 'المهام المفوّضة تبقى شأن الممرضة ومساءلتها.' },
    ],
  },
  // quiz-NV-L16-004 — Delegation to Unlicensed Assistive Personnel
  'q-L16-004-01': {
    vignette: { en: 'The nurse reviews the task list deciding what the assistant can take.', ar: 'تراجع الممرضة قائمة المهام مقررة ما تستطيع المساعدة أخذه.' },
    optionRationales: [
      { en: 'Giving medication, even oral, is outside unlicensed scope.', ar: 'إعطاء دواء، حتى فموياً، خارج نطاق غير المرخصين.' },
      { en: 'Correct — Measuring vital signs on a stable patient is classic delegable work.', ar: 'صحيح — قياس علامات حيوية لمريض مستقر عمل كلاسيكي قابل للتفويض.' },
      { en: 'Initial postoperative assessment needs registered nurse judgement.', ar: 'تقييم أولي بعد الجراحة يحتاج حكم ممرضة مسجلة.' },
      { en: 'Inhaler teaching requires assessment of understanding and technique.', ar: 'تعليم البخاخ يتطلب تقييم فهم وتقنية.' },
    ],
  },
  'q-L16-004-02': {
    vignette: { en: 'An assistant hurries over saying a patient looks bad and is sweating.', ar: 'مساعدة تسرع قائلة إن مريضاً يبدو سيئاً ويتعرق.' },
    optionRationales: [
      { en: 'Waiting for a full set of observations delays assessment of possible deterioration.', ar: 'انتظار مجموعة ملاحظات كاملة يؤخر تقييم تدهور محتمل.' },
      { en: 'Correct — A worried report like this needs personal, immediate nurse assessment.', ar: 'صحيح — بلاغ قلق كهذا يحتاج تقييم ممرضة شخصياً وفورياً.' },
      { en: 'Documenting and waiting risks missing a rapidly worsening patient.', ar: 'التوثيق والانتظار يخاطر بتفويت مريض يتدهور سريعاً.' },
      { en: 'Discouraging such reports silences an early warning source.', ar: 'تثبيط بلاغات كهذه يُسكت مصدر إنذار مبكر.' },
    ],
  },
  'q-L16-004-03': {
    vignette: { en: 'An assistant refuses to reposition a spinal injury patient, citing no training.', ar: 'مساعدة ترفض إعادة وضع مريض إصابة شوكية، مستشهدة بغياب تدريب.' },
    optionRationales: [
      { en: 'Insisting risks spinal harm from an untrained technique.', ar: 'الإصرار يخاطر بضرر شوكي من تقنية غير مدربة.' },
      { en: 'Correct — Accept the refusal, use a trained person and address the training gap.', ar: 'صحيح — اقبل الرفض، واستخدم شخصاً مدرباً وعالج فجوة التدريب.' },
      { en: 'Refusing untrained work is professional, not insubordination.', ar: 'رفض عمل غير مدرب مهني، وليس عصياناً.' },
      { en: 'Sending another assistant uninformed repeats the same danger.', ar: 'إرسال مساعدة أخرى دون إعلام يكرر الخطر نفسه.' },
    ],
  },
  'q-L16-004-04': {
    vignette: { en: 'Four instructions are given to assistants before the nurse\'s lunch break.', ar: 'أربع تعليمات تُعطى للمساعدات قبل استراحة غداء الممرضة.' },
    optionRationales: [
      { en: 'Recording fluid intake is data collection within assistant scope.', ar: 'تسجيل مدخول السوائل جمع بيانات ضمن نطاق المساعدة.' },
      { en: 'Ambulating a stable patient in the corridor is delegable care.', ar: 'تمشية مريض مستقر في الممر رعاية قابلة للتفويض.' },
      { en: 'Correct — Insulin administration by an unlicensed assistant is unsafe and unlawful.', ar: 'صحيح — إعطاء أنسولين بمساعدة غير مرخصة غير آمن وغير قانوني.' },
      { en: 'Reporting falling urine output gives clear escalation guidance.', ar: 'الإبلاغ عن انخفاض مخرج البول يعطي إرشاد تصعيد واضحاً.' },
    ],
  },
  'q-L16-004-05': {
    vignette: { en: 'A dressing change is due and the assistant offers to do it alone.', ar: 'تغيير ضمادة مستحق والمساعدة تعرض فعله وحدها.' },
    optionRationales: [
      { en: 'Time taken is a workload issue, not the safety reason.', ar: 'الوقت المستغرق قضية عبء، وليس سبب السلامة.' },
      { en: 'Correct — Sterile technique plus wound assessment keeps it with the nurse.', ar: 'صحيح — تقنية معقمة مع تقييم جرح يبقيانه مع الممرضة.' },
      { en: 'Needing two staff does not itself make a task non-delegable.', ar: 'الحاجة لموظفين لا تجعل مهمة غير قابلة للتفويض بذاتها.' },
      { en: 'Unpleasantness is never a scope-of-practice criterion.', ar: 'عدم الاستساغة ليس أبداً معيار نطاق ممارسة.' },
    ],
  },
  'q-L16-004-06': {
    vignette: { en: 'A floated assistant arrives on a unit with equipment she has never seen.', ar: 'مساعدة منقولة تصل وحدة بمعدات لم ترها أبداً.' },
    optionRationales: [
      { en: 'Identical assignment ignores unknown competence on this unit.', ar: 'تكليف متماثل يتجاهل كفاءة مجهولة في هذه الوحدة.' },
      { en: 'Correct — Clarifying orientation, competence and role limits keeps delegation safe.', ar: 'صحيح — توضيح التوجيه والكفاءة وحدود الدور يبقي التفويض آمناً.' },
      { en: 'Night shifts have less support, worsening the unfamiliarity problem.', ar: 'ورديات ليلية دعمها أقل، مفاقمة مشكلة عدم الألفة.' },
      { en: 'Refusing help entirely wastes staff during shortage.', ar: 'رفض المساعدة كلياً يهدر طاقماً أثناء النقص.' },
    ],
  },
  'q-L16-004-07': {
    vignette: { en: 'A manager audits whether delegated care is actually supervised on the ward.', ar: 'مديرة تدقق هل الرعاية المفوّضة مشرف عليها فعلياً في الجناح.' },
    optionRationales: [
      { en: 'Assuming completion without checking is absence of supervision.', ar: 'افتراض الإكمال دون فحص غياب للإشراف.' },
      { en: 'Correct — Reviewing delegated care with same-shift feedback shows supervision working.', ar: 'صحيح — مراجعة رعاية مفوّضة مع تغذية بنفس الوردية تظهر الإشراف يعمل.' },
      { en: 'Signing for another\'s tasks falsifies the record dangerously.', ar: 'التوقيع عن مهام آخر يزور السجل بشكل خطير.' },
      { en: 'Unreviewed repetition lets errors become embedded habit.', ar: 'تكرار دون مراجعة يدع الأخطاء تصبح عادة راسخة.' },
    ],
  },
  'q-L16-004-08': {
    vignette: { en: 'Short-staffed, a nurse asks the assistant to just check a drowsy patient.', ar: 'بنقص طاقم، تطلب ممرضة من المساعدة مجرد فحص مريض نعسان.' },
    optionRationales: [
      { en: 'Time use is trivial beside the judgement being requested.', ar: 'استخدام الوقت تافه بجانب الحكم المطلوب.' },
      { en: 'Correct — Checking drowsiness asks for assessment and judgement outside assistant role.', ar: 'صحيح — فحص النعاس يطلب تقييماً وحكماً خارج دور المساعدة.' },
      { en: 'Confidentiality is not the issue with this request.', ar: 'السرية ليست القضية في هذا الطلب.' },
      { en: 'Writing it down would not make an out-of-scope task safe.', ar: 'كتابته لن تجعل مهمة خارج النطاق آمنة.' },
    ],
  },
  'q-L16-004-09': {
    vignette: { en: 'An assistant trained abroad assumes her previous scope applies here unchanged.', ar: 'مساعدة تدربت بالخارج تفترض أن نطاقها السابق ينطبق هنا دون تغيير.' },
    optionRationales: [
      { en: 'Scope varies considerably between countries and employers.', ar: 'النطاق يختلف كثيراً بين البلدان وأصحاب العمل.' },
      { en: 'Correct — Law, regulation and employer policy set scope, differing by setting.', ar: 'صحيح — القانون والتنظيم وسياسة صاحب العمل تحدد النطاق، مختلفاً بالمكان.' },
      { en: 'Experience alone never legally expands unlicensed scope.', ar: 'خبرة وحدها لا توسع قانونياً نطاق غير المرخصين أبداً.' },
      { en: 'Families cannot authorise work beyond legal scope.', ar: 'العائلات لا تستطيع تفويض عمل يتجاوز النطاق القانوني.' },
    ],
  },
  'q-L16-004-10': {
    vignette: { en: 'Feeding is delegated for a patient recovering from a recent stroke.', ar: 'يُفوّض إطعام مريض يتعافى من سكتة حديثة.' },
    optionRationales: [
      { en: 'Speed increases aspiration risk in a stroke patient.', ar: 'السرعة تزيد خطر الشفط عند مريض سكتة.' },
      { en: 'Correct — Stopping for cough, choking or voice change protects the airway.', ar: 'صحيح — التوقف عند سعال أو اختناق أو تغير صوت يحمي المجرى.' },
      { en: 'Large mouthfuls overwhelm an impaired swallow dangerously.', ar: 'لقم كبيرة تغمر بلعاً ضعيفاً بشكل خطير.' },
      { en: 'Positioning upright is essential, not a comfort choice.', ar: 'وضع مستقيم أساسي، وليس اختيار راحة.' },
    ],
  },
  'q-L16-004-11': {
    vignette: { en: 'A delegated task was missed and the charge nurse reviews what happened.', ar: 'مهمة مفوّضة فُوتت وتراجع الممرضة المسؤولة ما حدث.' },
    optionRationales: [
      { en: 'Blaming the assistant ignores the nurse\'s accountability for delegation.', ar: 'لوم المساعدة يتجاهل مساءلة الممرضة عن التفويض.' },
      { en: 'Correct — Reviewing work and addressing system causes reflects correct accountability.', ar: 'صحيح — مراجعة العمل ومعالجة أسباب النظام تعكس مساءلة صحيحة.' },
      { en: 'Removing documentation is falsification, however protective it feels.', ar: 'إزالة التوثيق تزوير، مهما بدا حامياً.' },
      { en: 'Nobody is mistake-proof; supervision exists for that reason.', ar: 'لا أحد معصوم من الخطأ؛ الإشراف موجود لهذا السبب.' },
    ],
  },
  'q-L16-004-12': {
    vignette: { en: 'A nurse weighs whether a borderline task can go to the assistant.', ar: 'ممرضة توازن هل مهمة حدودية يمكن أن تذهب للمساعدة.' },
    optionRationales: [
      { en: 'Duration alone never determines delegability of a task.', ar: 'المدة وحدها لا تحدد أبداً قابلية مهمة للتفويض.' },
      { en: 'Correct — Needing interpretation and decisions is the clearest non-delegation sign.', ar: 'صحيح — الحاجة لتفسير وقرارات أوضح علامة عدم تفويض.' },
      { en: 'Patient contact fills most delegable basic care tasks.', ar: 'اتصال بالمريض يملأ معظم مهام رعاية أساسية قابلة للتفويض.' },
      { en: 'Documentation accompanies delegable and non-delegable work alike.', ar: 'التوثيق يرافق عملاً قابلاً وغير قابل للتفويض سواء.' },
    ],
  },
  // quiz-NV-L16-005 — Supervision and Accountability in Delegated Care
  'q-L16-005-01': {
    vignette: { en: 'A manager observes how nurses follow up work they have delegated.', ar: 'مديرة تلاحظ كيف تتابع الممرضات عملاً فوّضنه.' },
    optionRationales: [
      { en: 'Disappearing until shift end is abandonment, not supervision.', ar: 'الاختفاء حتى نهاية الوردية هجر، لا إشراف.' },
      { en: 'Correct — Observing delegated care and checking documentation is active supervision.', ar: 'صحيح — ملاحظة رعاية مفوّضة وفحص التوثيق إشراف نشط.' },
      { en: 'Signing another\'s notes falsifies who provided the care.', ar: 'توقيع ملاحظات آخر يزور من قدم الرعاية.' },
      { en: 'Waiting for complaints detects failure only after harm.', ar: 'انتظار الشكاوى يكشف الفشل بعد الضرر فقط.' },
    ],
  },
  'q-L16-005-02': {
    vignette: { en: 'A telephone order conflicts with safe practice and the nurse hesitates.', ar: 'أمر هاتفي يتعارض مع ممارسة آمنة والممرضة تتردد.' },
    optionRationales: [
      { en: 'The prescriber is accountable for prescribing, not nursing execution.', ar: 'الواصف مساءل عن الوصف، لا تنفيذ التمريض.' },
      { en: 'Correct — The nurse carrying out an action is accountable for that action.', ar: 'صحيح — الممرضة المنفذة إجراء مساءلة عن ذلك الإجراء.' },
      { en: 'Pharmacy dispensing does not absorb nursing accountability.', ar: 'صرف الصيدلية لا يمتص مساءلة التمريض.' },
      { en: 'Taking a call does not transfer professional accountability.', ar: 'تلقي مكالمة لا ينقل مساءلة مهنية.' },
    ],
  },
  'q-L16-005-03': {
    vignette: { en: 'A safety concern raised informally yesterday remains unresolved today.', ar: 'قلق سلامة أثير غير رسمي أمس يبقى دون حل اليوم.' },
    optionRationales: [
      { en: 'Newspapers come after internal routes, if ever, not first.', ar: 'الصحف تأتي بعد الطرق الداخلية، إن أتت، لا أولاً.' },
      { en: 'Correct — Going to the charge nurse or supervisor with facts is step one.', ar: 'صحيح — الذهاب للممرضة المسؤولة أو المشرفة بالحقائق خطوة أولى.' },
      { en: 'Waiting weeks for a meeting leaves patients at risk meanwhile.', ar: 'انتظار أسابيع لاجتماع يترك المرضى بخطر في الأثناء.' },
      { en: 'Using family complaints outsources a professional duty.', ar: 'استخدام شكاوى العائلة يخرج واجباً مهنياً للغير.' },
    ],
  },
  'q-L16-005-04': {
    vignette: { en: 'Students debate whether accountability travels with a delegated task.', ar: 'طالبات يناقشن هل تسافر المساءلة مع مهمة مفوّضة.' },
    optionRationales: [
      { en: 'Tasks move; accountability for delegated care stays with the nurse.', ar: 'المهام تنتقل؛ مساءلة الرعاية المفوّضة تبقى مع الممرضة.' },
      { en: 'Correct — The nurse remains accountable for care she delegates to others.', ar: 'صحيح — الممرضة تبقى مساءلة عن رعاية تفوّضها لآخرين.' },
      { en: 'Employer liability exists alongside, not instead of, nurse accountability.', ar: 'مسؤولية صاحب العمل توجد بجانب مساءلة الممرضة، لا بدلها.' },
      { en: 'Accountability for decisions outlasts the shift in records and review.', ar: 'مساءلة القرارات تتجاوز الوردية في السجلات والمراجعة.' },
    ],
  },
  'q-L16-005-05': {
    vignette: { en: 'Supervision shows an assistant repeatedly performing a task incorrectly.', ar: 'الإشراف يظهر مساعدة تؤدي مهمة خطأ مراراً.' },
    optionRationales: [
      { en: 'Hoping for improvement leaves patients exposed to known error.', ar: 'الأمل بالتحسن يترك المرضى معرضين لخطأ معروف.' },
      { en: 'Correct — Stop the unsafe practice, make the patient safe and arrange retraining.', ar: 'صحيح — أوقف الممارسة غير الآمنة، واجعل المريض آمناً ورتب إعادة تدريب.' },
      { en: 'Police involvement is disproportionate for a training problem.', ar: 'تدخل الشرطة غير متناسب لمشكلة تدريب.' },
      { en: 'Silent correction by others hides a competence gap needing action.', ar: 'تصحيح صامت من آخرين يخفي فجوة كفاءة تحتاج إجراء.' },
    ],
  },
  'q-L16-005-06': {
    vignette: { en: 'Seven acutely ill patients are assigned to one nurse on a short-staffed shift.', ar: 'سبعة مرضى حادين يُسندون لممرضة واحدة في وردية ناقصة الطاقم.' },
    optionRationales: [
      { en: 'Silent acceptance with skipped assessments endangers every patient.', ar: 'قبول صامت مع تخطي تقييمات يعرّض كل مريض للخطر.' },
      { en: 'Correct — Accept, document the concern and escalate for help professionally.', ar: 'صحيح — اقبل، ووثّق القلق وصعّد لطلب مساعدة مهنياً.' },
      { en: 'Walking out abandons patients and breaches professional duty.', ar: 'المغادرة تهجر المرضى وتنتهك الواجب المهني.' },
      { en: 'Room sharing does not reduce acuity or nursing workload.', ar: 'مشاركة الغرف لا تقلل الحدة أو عبء التمريض.' },
    ],
  },
  'q-L16-005-07': {
    vignette: { en: 'A nurse drafts an escalation message about unsafe staffing tonight.', ar: 'ممرضة تصوغ رسالة تصعيد عن توظيف غير آمن الليلة.' },
    optionRationales: [
      { en: 'Naming someone to blame escalates conflict, not solutions.', ar: 'تسمية شخص للوم تصعّد النزاع، لا الحلول.' },
      { en: 'Correct — Concern, facts, action taken and help needed make escalation effective.', ar: 'صحيح — قلق وحقائق وإجراء متخذ ومساعدة لازمة تجعل التصعيد فعالاً.' },
      { en: 'Long unit history buries tonight\'s actionable problem.', ar: 'تاريخ وحدة طويل يدفن مشكلة الليلة القابلة للإجراء.' },
      { en: 'Guarantees nobody can give undermine message credibility.', ar: 'ضمانات لا يستطيع أحد إعطاءها تقوض مصداقية الرسالة.' },
    ],
  },
  'q-L16-005-08': {
    vignette: { en: 'After delegation, a patient is found left in an unsafe position.', ar: 'بعد التفويض، يوجد مريض متروكاً في وضع غير آمن.' },
    optionRationales: [
      { en: 'Correct — Making the patient safe and assessing injury always comes first.', ar: 'صحيح — جعل المريض آمناً وتقييم الإصابة يأتي دائماً أولاً.' },
      { en: 'Forms wait until the patient is safe and assessed.', ar: 'النماذج تنتظر حتى يصبح المريض آمناً ومقيّماً.' },
      { en: 'Family explanation follows, never precedes, making safe.', ar: 'شرح العائلة يتبع جعل المريض آمناً، لا يسبقه أبداً.' },
      { en: 'Delaying reporting loses facts and repeats the risk.', ar: 'تأخير الإبلاغ يفقد حقائق ويكرر الخطر.' },
    ],
  },
  'q-L16-005-09': {
    vignette: { en: 'An incident review separates system causes from individual failings.', ar: 'مراجعة حادثة تفصل أسباب النظام عن إخفاقات فردية.' },
    optionRationales: [
      { en: 'Correct — Never being trained is a system failure, not personal fault.', ar: 'صحيح — عدم التدريب أبداً فشل نظام، لا خطأ شخصي.' },
      { en: 'Carelessness is an individual performance issue, not system design.', ar: 'الإهمال قضية أداء فردي، لا تصميم نظام.' },
      { en: 'Ignoring instructions is personal non-compliance with direction.', ar: 'تجاهل تعليمات عدم امتثال شخصي للتوجيه.' },
      { en: 'Lateness is individual conduct, unrelated to system factors.', ar: 'التأخر سلوك فردي، لا علاقة له بعوامل النظام.' },
    ],
  },
  'q-L16-005-10': {
    vignette: { en: 'The charge nurse plans how closely to supervise four delegated tasks.', ar: 'الممرضة المسؤولة تخطط مدى قرب إشراف أربع مهام مفوّضة.' },
    optionRationales: [
      { en: 'Routine tasks with experienced staff need only light supervision.', ar: 'مهام روتينية مع طاقم خبير تحتاج إشرافاً خفيفاً فقط.' },
      { en: 'Correct — Complex tasks with a new delegatee demand the closest supervision.', ar: 'صحيح — مهام معقدة مع مفوّض إليه جديد تتطلب أقرب إشراف.' },
      { en: 'A quiet unit changes workload, not supervision need per task.', ar: 'وحدة هادئة تغير العبء، لا حاجة إشراف لكل مهمة.' },
      { en: 'Sleeping patients still need correctly performed delegated care.', ar: 'مرضى نائمون ما زالوا يحتاجون رعاية مفوّضة منفذة صحيحاً.' },
    ],
  },
  'q-L16-005-11': {
    vignette: { en: 'A colleague delegates an unfamiliar task during a busy medication round.', ar: 'زميلة تفوّض مهمة غير مألوفة أثناء جولة أدوية مشغولة.' },
    optionRationales: [
      { en: 'Accepting everything risks unsafe practice beyond competence.', ar: 'قبول كل شيء يخاطر بممارسة غير آمنة خارج الكفاءة.' },
      { en: 'Correct — Clarifying the task, confirming competence and stating limits protects everyone.', ar: 'صحيح — توضيح المهمة وتأكيد الكفاءة وذكر الحدود يحمي الجميع.' },
      { en: 'Refusing all delegation breaks teamwork and patient flow.', ar: 'رفض كل تفويض يكسر العمل الجماعي وتدفق المرضى.' },
      { en: 'Patients cannot judge staff competence or scope boundaries.', ar: 'المرضى لا يستطيعون الحكم على كفاءة الطاقم أو حدود النطاق.' },
    ],
  },
  'q-L16-005-12': {
    vignette: { en: 'Governance reviews whether supervision is failing across the whole unit.', ar: 'الحوكمة تراجع هل الإشراف يفشل عبر الوحدة كلها.' },
    optionRationales: [
      { en: 'Documented, countersigned delegation suggests supervision is functioning.', ar: 'تفويض موثق وموقع مقابلاً يوحي بأن الإشراف يعمل.' },
      { en: 'Correct — Repeated incidents with unchanged practice show supervision failing systemically.', ar: 'صحيح — حوادث متكررة مع ممارسة ثابتة تظهر إشرافاً يفشل نظامياً.' },
      { en: 'Monthly meetings alone prove neither success nor failure.', ar: 'اجتماعات شهرية وحدها لا تثبت نجاحاً ولا فشلاً.' },
      { en: 'Reviewing assignments at shift start is good supervision practice.', ar: 'مراجعة التكليفات ببدء الوردية ممارسة إشراف جيدة.' },
    ],
  },
};
