/**
 * Phase 53 question depth, batch 53 — quiz-NV-L17-008 (Implementing
 * Evidence into Clinical Practice), quiz-NV-L17-009 (Clinical Guidelines
 * and Evidence-Based Protocols), quiz-NV-L17-010 (Quantitative Versus
 * Qualitative Research Methods), quiz-NV-L17-011 (Basic Statistics for
 * Nurses), quiz-NV-L17-012 (Nursing Research Ethics and Informed Consent)
 * and quiz-NV-L17-013 (Electronic Health Records in Nursing Practice).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH53_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L17-008 — Implementing Evidence into Clinical Practice
  'q-L17-008-01': {
    vignette: { en: 'A small ward cannot staff a full rapid response team tonight.', ar: 'جناح صغير لا يستطيع توفير فريق استجابة سريعة كامل الليلة.' },
    optionRationales: [
      { en: 'Abandoning the change loses the safety benefit patients could gain.', ar: 'ترك التغيير يفقد المرضى فائدة السلامة الممكنة تماماً.' },
      { en: 'Correct — keep structured observation and escalation, adapted to real staffing.', ar: 'صحيح — احتفظ بالملاحظة المنظمة والتصعيد، مكيفاً مع الطاقم الفعلي.' },
      { en: 'An unchanged copied protocol ignores local staffing and workflow limits.', ar: 'بروتوكول منسوخ دون تغيير يتجاهل حدود الطاقم وسير العمل المحلي.' },
      { en: 'Waiting indefinitely leaves deteriorating patients without a safer system.', ar: 'الانتظار لأجل غير مسمى يترك المتدهورين دون نظام أكثر أماناً.' },
    ],
  },
  'q-L17-008-02': {
    vignette: { en: 'A quality lead sorts measures for a new sepsis screening project.', ar: 'قائدة جودة تصنف مقاييس مشروع فحص إنتان جديد.' },
    optionRationales: [
      { en: 'Mortality is a final patient outcome, not a care process step.', ar: 'الوفيات نتيجة نهائية للمريض، لا خطوة في عملية الرعاية.' },
      { en: 'Correct — completed screening measures whether the process was delivered.', ar: 'صحيح — إتمام الفحص يقيس ما إذا نُفذت العملية فعلاً.' },
      { en: 'Length of stay is an outcome influenced by many later factors.', ar: 'مدة الإقامة نتيجة تتأثر بعوامل لاحقة كثيرة مختلفة.' },
      { en: 'Readmission is an outcome after discharge, not the screening process.', ar: 'إعادة الدخول نتيجة بعد الخروج، لا عملية الفحص نفسها.' },
    ],
  },
  'q-L17-008-03': {
    vignette: { en: 'A nurse tests a new observation chart on one bay first.', ar: 'ممرضة تختبر جدول ملاحظة جديداً في قسم واحد أولاً.' },
    optionRationales: [
      { en: 'Hospital-wide launch spreads untested flaws to every ward at once.', ar: 'الإطلاق على المستشفى كله ينشر عيوباً غير مختبرة لكل جناح.' },
      { en: 'Correct — a small test limits risk and allows quick learning.', ar: 'صحيح — اختبار صغير يحد من الخطر ويسمح بتعلم سريع.' },
      { en: 'Small service tests do not need national ethics board approval.', ar: 'اختبارات الخدمة الصغيرة لا تحتاج موافقة مجلس أخلاقيات وطني.' },
      { en: 'PDSA starts with a prediction so results can be interpreted.', ar: 'تبدأ دورة التحسين بتنبؤ حتى يمكن تفسير النتائج بوضوح.' },
    ],
  },
  'q-L17-008-04': {
    vignette: { en: 'Hand hygiene improves while catheter infections unexpectedly rise.', ar: 'تتحسن نظافة اليدين بينما ترتفع عدوى القسطرة بشكل غير متوقع.' },
    optionRationales: [
      { en: 'A larger sample would not reveal this unintended side effect.', ar: 'عينة أكبر لن تكشف هذا الأثر الجانبي غير المقصود.' },
      { en: 'Correct — a balancing measure watches for harm elsewhere in the system.', ar: 'صحيح — مقياس موازنة يراقب الضرر في مكان آخر بالنظام.' },
      { en: 'More literature review does not monitor live unintended consequences.', ar: 'مراجعة أدبيات أطول لا تراقب عواقب حية غير مقصودة.' },
      { en: 'A different test cannot detect an outcome nobody measured.', ar: 'اختبار مختلف لا يكشف نتيجة لم يقسها أحد أصلاً.' },
    ],
  },
  'q-L17-008-05': {
    vignette: { en: 'Ward audit results arrive months after the care happened.', ar: 'تصل نتائج تدقيق الجناح بعد أشهر من حدوث الرعاية.' },
    optionRationales: [
      { en: 'Yearly delayed reports are too stale to change daily practice.', ar: 'تقارير سنوية متأخرة قديمة جداً لتغيير الممارسة اليومية.' },
      { en: 'Correct — timely specific feedback against a target drives improvement.', ar: 'صحيح — تغذية راجعة محددة وفي وقتها مقابل هدف تقود التحسين.' },
      { en: 'Managers alone cannot change bedside behaviour they do not perform.', ar: 'المديرون وحدهم لا يغيرون سلوكاً سريرياً لا يؤدونه بأنفسهم.' },
      { en: 'No comparison leaves staff unable to judge how far off they are.', ar: 'غياب المقارنة يترك الطاقم عاجزاً عن تقدير حجم الفجوة.' },
    ],
  },
  'q-L17-008-06': {
    vignette: { en: 'Staff pass the quiz yet still miss the new assessment.', ar: 'ينجح الطاقم في الاختبار ومع ذلك يفوتهم التقييم الجديد.' },
    optionRationales: [
      { en: 'Missing a lecture is a knowledge gap, not this misdiagnosed barrier.', ar: 'غياب محاضرة فجوة معرفة، لا هذا الحاجز المشخص خطأ.' },
      { en: 'Correct — impractical workflow, not ignorance, blocks the known action.', ar: 'صحيح — سير عمل غير عملي، لا الجهل، يعيق الفعل المعروف.' },
      { en: 'Language ability is a different barrier from workflow impracticality here.', ar: 'القدرة اللغوية حاجز مختلف عن عدم عملية سير العمل هنا.' },
      { en: 'Never hearing of it truly is a knowledge problem, unlike this.', ar: 'عدم السماع به أصلاً مشكلة معرفة حقيقية، بخلاف هذا.' },
    ],
  },
  'q-L17-008-07': {
    vignette: { en: 'Catheter days fall steadily for months after a change.', ar: 'تنخفض أيام القسطرة بثبات لأشهر بعد تغيير ما.' },
    optionRationales: [
      { en: 'A run chart suggests change but cannot prove causation beyond doubt.', ar: 'مخطط التشغيل يقترح تغييراً لكنه لا يثبت سببية بلا شك.' },
      { en: 'Correct — a sustained shift suggests improvement; check other concurrent changes.', ar: 'صحيح — تحول مستمر يقترح تحسناً؛ تحقق من تغييرات متزامنة أخرى.' },
      { en: 'Trials are not the only valid way to observe service change.', ar: 'التجارب ليست الطريقة الصالحة الوحيدة لملاحظة تغيير الخدمة.' },
      { en: 'Two points cannot support a meaningful significance test like that.', ar: 'نقطتان لا تدعمان اختبار دلالة ذا معنى بهذه الطريقة.' },
    ],
  },
  'q-L17-008-08': {
    vignette: { en: 'The project team disbands and the new practice must survive.', ar: 'ينحل فريق المشروع ويجب أن تصمد الممارسة الجديدة بعده.' },
    optionRationales: [
      { en: 'Champion enthusiasm fades and leaves when those individuals move on.', ar: 'حماس الأبطال يخبو ويزول عندما يغادر هؤلاء الأفراد.' },
      { en: 'Correct — embedding in records, orientation and competency makes it routine.', ar: 'صحيح — التضمين في السجلات والتوجيه والكفاءة يجعله روتيناً.' },
      { en: 'A yearly reminder is far too weak to sustain daily behaviour.', ar: 'تذكير سنوي أضعف بكثير من أن يصمد سلوكاً يومياً.' },
      { en: 'A poster alone does not build the practice into workflow.', ar: 'ملصق وحده لا يبني الممارسة داخل سير العمل اليومي.' },
    ],
  },
  'q-L17-008-09': {
    vignette: { en: 'A respected staff nurse answers questions about the new bundle.', ar: 'ممرضة طاقم محترمة تجيب عن أسئلة الحزمة الجديدة.' },
    optionRationales: [
      { en: 'Disciplinary authority creates fear, not trusted bedside modelling.', ar: 'سلطة التأديب تخلق خوفاً، لا نمذجة موثوقة عند السرير.' },
      { en: 'Correct — trusted peers modelling practice help colleagues adopt it.', ar: 'صحيح — أقران موثوقون ينمذجون الممارسة يساعدون الزملاء على تبنيها.' },
      { en: 'Budget approval is a management function, not the champion role.', ar: 'اعتماد الميزانية وظيفة إدارية، لا دور البطل السريري.' },
      { en: 'Writing the guideline is authorship, not bedside peer influence.', ar: 'كتابة الدليل تأليف، لا تأثير أقران عند سرير المريض.' },
    ],
  },
  'q-L17-008-10': {
    vignette: { en: 'A unit stops routine daily blood tests that rarely help.', ar: 'توقف وحدة فحوص دم يومية روتينية نادراً ما تفيد.' },
    optionRationales: [
      { en: 'Correct — de-implementation removes low-value or harmful habitual practices deliberately.', ar: 'صحيح — إلغاء التنفيذ يزيل ممارسات معتادة قليلة القيمة أو ضارة عمداً.' },
      { en: 'Deleting records destroys information and is not de-implementation at all.', ar: 'حذف السجلات يدمر المعلومات وليس إلغاء تنفيذ إطلاقاً.' },
      { en: 'Cutting staff numbers is a staffing decision, not removing low-value care.', ar: 'تقليص الطاقم قرار توظيف، لا إزالة رعاية قليلة القيمة.' },
      { en: 'Postponing a project delays change rather than removing harmful practice.', ar: 'تأجيل مشروع يؤخر التغيير بدلاً من إزالة ممارسة ضارة.' },
    ],
  },
  'q-L17-008-11': {
    vignette: { en: 'Missed vital-sign observations keep appearing on the night shift.', ar: 'تستمر ملاحظات العلامات الحيوية الفائتة في الوردية الليلية.' },
    optionRationales: [
      { en: 'A policy written first ignores why observations are actually missed.', ar: 'سياسة تُكتب أولاً تتجاهل سبب فوات الملاحظات فعلياً.' },
      { en: 'Correct — measure the current gap and ask staff about barriers first.', ar: 'صحيح — قس الفجوة الحالية واسأل الطاقم عن الحواجز أولاً.' },
      { en: 'A memo scolding staff does not fix the underlying workflow barriers.', ar: 'مذكرة توبيخ لا تصلح حواجز سير العمل الأساسية الكامنة.' },
      { en: 'New monitors help only if equipment, not workflow, is the cause.', ar: 'أجهزة جديدة تفيد فقط إن كان السبب معدات لا سير عمل.' },
    ],
  },
  'q-L17-008-12': {
    vignette: { en: 'A local protocol differs from the version studied in trials.', ar: 'يختلف بروتوكول محلي عن النسخة المدروسة في التجارب.' },
    optionRationales: [
      { en: 'Legal protection alone is not why adaptations must be documented.', ar: 'الحماية القانونية وحدها ليست سبب توثيق التكييفات المطلوبة.' },
      { en: 'Correct — undocumented changes mean effects may differ from studied evidence.', ar: 'صحيح — تغييرات غير موثقة تعني أن الآثار قد تختلف عن الدليل.' },
      { en: 'An auditor signature does not explain the clinical reason for documenting.', ar: 'توقيع مدقق لا يفسر السبب السريري لتوثيق التكييف.' },
      { en: 'Informing original authors is not the purpose of local documentation.', ar: 'إبلاغ المؤلفين الأصليين ليس غرض التوثيق المحلي هنا أبداً.' },
    ],
  },
  // quiz-NV-L17-009 — Clinical Guidelines and Evidence-Based Protocols
  'q-L17-009-01': {
    vignette: { en: 'A nurse compares a national guideline with the unit protocol.', ar: 'تقارن ممرضة دليلاً وطنياً ببروتوكول الوحدة المحلي.' },
    optionRationales: [
      { en: 'National authorship describes guidelines more than local protocols usually.', ar: 'التأليف الوطني يصف الأدلة أكثر من البروتوكولات المحلية عادة.' },
      { en: 'Correct — protocols specify exact steps and triggers for one setting.', ar: 'صحيح — البروتوكولات تحدد خطوات ومحفزات دقيقة لبيئة واحدة.' },
      { en: 'Protocols must be reviewed and updated as evidence changes over time.', ar: 'يجب مراجعة البروتوكولات وتحديثها مع تغير الأدلة عبر الزمن.' },
      { en: 'Protocols still need an evidence base behind their specified steps.', ar: 'البروتوكولات ما زالت تحتاج قاعدة أدلة خلف خطواتها المحددة.' },
    ],
  },
  'q-L17-009-02': {
    vignette: { en: 'A guideline panel labels one recommendation as strong.', ar: 'يصنف فريق دليل توصية واحدة بأنها قوية.' },
    optionRationales: [
      { en: 'Strong recommendations can occasionally rest on lower certainty evidence too.', ar: 'توصيات قوية قد تستند أحياناً لأدلة يقين أقل أيضاً.' },
      { en: 'Correct — strong means benefits clearly outweigh harms for most patients.', ar: 'صحيح — قوية تعني الفوائد تفوق الأضرار بوضوح لمعظم المرضى.' },
      { en: 'Even strong recommendations allow judgement for unusual individual circumstances.', ar: 'حتى التوصيات القوية تسمح بالحكم لظروف فردية غير معتادة.' },
      { en: 'Cost alone does not determine whether a recommendation is strong.', ar: 'التكلفة وحدها لا تحدد ما إذا كانت التوصية قوية.' },
    ],
  },
  'q-L17-009-03': {
    vignette: { en: 'A conditional recommendation fits some patients better than others.', ar: 'توصية مشروطة تناسب بعض المرضى أكثر من غيرهم.' },
    optionRationales: [
      { en: 'Applying it to everyone ignores the values behind conditional wording.', ar: 'تطبيقها على الجميع يتجاهل القيم خلف الصياغة المشروطة.' },
      { en: 'Correct — discuss options because values and context decide the choice.', ar: 'صحيح — ناقش الخيارات لأن القيم والسياق يقرران الاختيار.' },
      { en: 'Conditional still guides care; ignoring it wastes useful evidence entirely.', ar: 'المشروطة ما زالت توجه الرعاية؛ تجاهلها يهدر دليلاً مفيداً.' },
      { en: 'Non-use of a conditional option is not automatically reportable misconduct.', ar: 'عدم استخدام خيار مشروط ليس سوء سلوك يستوجب الإبلاغ تلقائياً.' },
    ],
  },
  'q-L17-009-04': {
    vignette: { en: 'A nurse appraises who funded a new device guideline.', ar: 'تقيّم ممرضة من موّل دليل جهاز جديد.' },
    optionRationales: [
      { en: 'Age alone matters less than whether evidence has actually changed.', ar: 'العمر وحده أقل أهمية من تغير الأدلة فعلياً.' },
      { en: 'Correct — manufacturer funding creates a serious conflict of interest concern.', ar: 'صحيح — تمويل المصنّع يخلق قلقاً جدياً بشأن تضارب المصالح.' },
      { en: 'Patient representatives strengthen, rather than weaken, guideline credibility overall.', ar: 'ممثلو المرضى يقوون مصداقية الدليل بدلاً من إضعافها عموماً.' },
      { en: 'A long methods section usually signals transparency, not bias itself.', ar: 'قسم منهجية طويل يشير عادة لشفافية، لا تحيز بذاته.' },
    ],
  },
  'q-L17-009-05': {
    vignette: { en: 'Only part of a sepsis bundle is reliably delivered.', ar: 'يُسلَّم جزء فقط من حزمة الإنتان بموثوقية.' },
    optionRationales: [
      { en: 'Partial bundles do not reliably capture the full trial benefit.', ar: 'حزم جزئية لا تلتقط بموثوقية فائدة التجربة الكاملة.' },
      { en: 'Correct — bundle benefit depends on delivering all elements together consistently.', ar: 'صحيح — فائدة الحزمة تعتمد على تسليم كل العناصر معاً باستمرار.' },
      { en: 'Two correct elements alone are not shown to increase harm.', ar: 'عنصران صحيحان وحدهما غير مثبت أنهما يزيدان الضرر.' },
      { en: 'Trial benefit came from the complete bundle, not fragments.', ar: 'فائدة التجربة جاءت من الحزمة الكاملة، لا أجزاء منها.' },
    ],
  },
  'q-L17-009-06': {
    vignette: { en: 'A nurse suspects the unit protocol is outdated and harmful.', ar: 'تشك ممرضة أن بروتوكول الوحدة قديم وضار.' },
    optionRationales: [
      { en: 'Quietly ignoring it creates inconsistent, unaccountable variation in care.', ar: 'تجاهله بهدوء يخلق تبايناً غير متسق وغير خاضع للمساءلة.' },
      { en: 'Correct — follow it while escalating concern and requesting formal review.', ar: 'صحيح — اتبعه مع تصعيد القلق وطلب مراجعة رسمية.' },
      { en: 'Telling patients it is wrong undermines trust without fixing it.', ar: 'إخبار المرضى أنه خطأ يقوض الثقة دون إصلاحه.' },
      { en: 'Refusing all care abandons patients instead of fixing the protocol.', ar: 'رفض كل الرعاية يهجر المرضى بدلاً من إصلاح البروتوكول.' },
    ],
  },
  'q-L17-009-07': {
    vignette: { en: 'A patient\'s condition makes the standard protocol unsafe today.', ar: 'حالة مريض تجعل البروتوكول القياسي غير آمن اليوم.' },
    optionRationales: [
      { en: 'Correct — document reasoning and inform the team about the deviation.', ar: 'صحيح — وثق المنطق وأبلغ الفريق عن الانحراف الحاصل.' },
      { en: 'Silence hides a clinically important decision from the whole team.', ar: 'الصمت يخفي قراراً سريرياً مهماً عن الفريق كله.' },
      { en: 'One patient exception does not rewrite the whole unit protocol.', ar: 'استثناء مريض واحد لا يعيد كتابة بروتوكول الوحدة كله.' },
      { en: 'A waiver does not replace clinical reasoning or team communication.', ar: 'تنازل لا يستبدل المنطق السريري أو تواصل الفريق.' },
    ],
  },
  'q-L17-009-08': {
    vignette: { en: 'Evidence behind a recommendation is rated low certainty.', ar: 'يُصنف الدليل خلف توصية بأنه منخفض اليقين.' },
    optionRationales: [
      { en: 'Low certainty can still support a carefully worded recommendation.', ar: 'يقين منخفض قد يدعم توصية مصاغة بعناية رغم ذلك.' },
      { en: 'Correct — low certainty often supports conditional, judgement-based recommendations.', ar: 'صحيح — يقين منخفض يدعم غالباً توصيات مشروطة قائمة على الحكم.' },
      { en: 'Uncertain evidence is not proof the intervention does not work.', ar: 'دليل غير مؤكد ليس إثباتاً أن التدخل لا يعمل.' },
      { en: 'Removing it hides uncertainty clinicians need to see clearly.', ar: 'إزالته تخفي عدم يقين يحتاج السريريون لرؤيته بوضوح.' },
    ],
  },
  'q-L17-009-09': {
    vignette: { en: 'A guideline from another country is proposed for adoption.', ar: 'يُقترح تبني دليل من بلد آخر محلياً.' },
    optionRationales: [
      { en: 'Translation matters, but comparability of setting matters even more first.', ar: 'الترجمة مهمة، لكن قابلية مقارنة البيئة أهم أولاً.' },
      { en: 'Correct — resources, population and setting must be comparable to transfer.', ar: 'صحيح — يجب مقارنة الموارد والسكان والبيئة لنقل التوصيات.' },
      { en: 'Page length says nothing about whether recommendations fit locally.', ar: 'طول الصفحات لا يقول شيئاً عن ملاءمة التوصيات محلياً.' },
      { en: 'Union endorsement does not establish clinical transferability to this setting.', ar: 'تأييد نقابة لا يثبت قابلية النقل السريري لهذه البيئة.' },
    ],
  },
  'q-L17-009-10': {
    vignette: { en: 'A student asks what clinical guidelines are built upon.', ar: 'يسأل طالب عما تُبنى عليه الأدلة السريرية.' },
    optionRationales: [
      { en: 'Expert opinion alone is the weakest basis, not the primary one.', ar: 'رأي الخبراء وحده أضعف أساس، لا الأساس الرئيسي.' },
      { en: 'Correct — guidelines rest primarily on systematic review of available evidence.', ar: 'صحيح — الأدلة تستند أساساً لمراجعة منهجية للأدلة المتاحة.' },
      { en: 'Financial targets must not drive clinical guideline recommendations themselves.', ar: 'أهداف مالية يجب ألا تقود توصيات الأدلة السريرية نفسها.' },
      { en: 'Manufacturer instructions describe products, not independent evidence synthesis.', ar: 'تعليمات المصنّع تصف منتجات، لا توليف أدلة مستقلاً.' },
    ],
  },
  'q-L17-009-11': {
    vignette: { en: 'A large ongoing trial might overturn a current recommendation.', ar: 'تجربة كبيرة جارية قد تقلب توصية حالية.' },
    optionRationales: [
      { en: 'Current guidance still applies until better evidence actually arrives.', ar: 'الإرشاد الحالي ما زال يطبق حتى يصل دليل أفضل فعلياً.' },
      { en: 'Correct — the recommendation stands, monitored for revision when results report.', ar: 'صحيح — التوصية قائمة، مراقبة للمراجعة عند صدور النتائج.' },
      { en: 'Stating revision triggers shows sound, transparent guideline methods instead.', ar: 'ذكر محفزات المراجعة يظهر منهجية دليل سليمة وشفافة.' },
      { en: 'An ongoing trial means results are not yet known.', ar: 'تجربة جارية تعني النتائج غير معروفة بعد أصلاً.' },
    ],
  },
  'q-L17-009-12': {
    vignette: { en: 'Night staff rarely see the evidence-based protocol in practice.', ar: 'طاقم الليل نادراً ما يرى البروتوكول القائم على الدليل عملياً.' },
    optionRationales: [
      { en: 'Induction alone fades without prompts, feedback or later reinforcement.', ar: 'التوجيه وحده يخبو دون محفزات أو تغذية راجعة لاحقة.' },
      { en: 'Correct — record prompts plus compliance audit sustain use across shifts.', ar: 'صحيح — محفزات السجل مع تدقيق الامتثال يصمدان الاستخدام عبر الورديات.' },
      { en: 'A staff-room poster is easily missed during busy clinical work.', ar: 'ملصق غرفة الطاقم يُفوَّت بسهولة أثناء العمل السريري المزدحم.' },
      { en: 'A manager-office copy is inaccessible at the point of care.', ar: 'نسخة مكتب المدير غير متاحة عند نقطة الرعاية.' },
    ],
  },
  // quiz-NV-L17-010 — Quantitative Versus Qualitative Research Methods
  'q-L17-010-01': {
    vignette: { en: 'A team wants fewer omissions after a new handover format.', ar: 'يريد فريق إغفالات أقل بعد صيغة تسليم جديدة.' },
    optionRationales: [
      { en: 'Two interviews explore experience but cannot measure omission rates.', ar: 'مقابلتان تستكشفان التجربة لكن لا تقيسان معدلات الإغفال.' },
      { en: 'Correct — compare omission rates quantitatively before and after the change.', ar: 'صحيح — قارن معدلات الإغفال كمياً قبل التغيير وبعده.' },
      { en: 'One case report cannot show whether omissions generally fell.', ar: 'تقرير حالة واحد لا يظهر ما إذا انخفضت الإغفالات عموماً.' },
      { en: 'Patient focus groups do not count handover information omissions.', ar: 'مجموعات تركيز المرضى لا تعد إغفالات معلومات التسليم.' },
    ],
  },
  'q-L17-010-02': {
    vignette: { en: 'A tiny effect reaches statistical significance in a huge sample.', ar: 'أثر ضئيل يصل لدلالة إحصائية في عينة ضخمة.' },
    optionRationales: [
      { en: 'Significance does not remove bias from study design or measurement.', ar: 'الدلالة لا تزيل التحيز من تصميم الدراسة أو قياسها.' },
      { en: 'Correct — significance addresses chance under the null, not patient importance.', ar: 'صحيح — الدلالة تعالج الصدفة تحت الفرضية الصفرية، لا أهمية المريض.' },
      { en: 'Cost-effectiveness needs economic analysis, not a significance test alone.', ar: 'فعالية التكلفة تحتاج تحليلاً اقتصادياً، لا اختبار دلالة وحده.' },
      { en: 'Effect size is the magnitude; significance is a different concept.', ar: 'حجم الأثر هو المقدار؛ الدلالة مفهوم مختلف تماماً.' },
    ],
  },
  'q-L17-010-03': {
    vignette: { en: 'Survey results puzzle the team, so they interview respondents.', ar: 'نتائج مسح تحير الفريق، فيقابلون المستجيبين.' },
    optionRationales: [
      { en: 'Building a questionnaire first describes sequential exploratory design instead.', ar: 'بناء استبيان أولاً يصف تصميماً استكشافياً متسلسلاً بدلاً من ذلك.' },
      { en: 'Correct — qualitative follow-up explains the earlier quantitative survey results.', ar: 'صحيح — متابعة نوعية تفسر نتائج المسح الكمي السابق.' },
      { en: 'Explanation complements findings; it does not replace quantitative results.', ar: 'التفسير يكمل النتائج؛ لا يستبدل النتائج الكمية الأصلية.' },
      { en: 'Interviews do not increase the survey statistical power at all.', ar: 'المقابلات لا تزيد القوة الإحصائية للمسح إطلاقاً هنا.' },
    ],
  },
  'q-L17-010-04': {
    vignette: { en: 'A researcher explores how new nurses experience transition.', ar: 'باحثة تستكشف كيف تختبر الممرضات الجدد الانتقال.' },
    optionRationales: [
      { en: 'A proportion completing competency is a countable quantitative question.', ar: 'نسبة إتمام الكفاءة سؤال كمي قابل للعد والقياس.' },
      { en: 'Correct — describing lived transition experience is inherently qualitative inquiry.', ar: 'صحيح — وصف تجربة انتقال معاشة بحث نوعي بطبيعته.' },
      { en: 'Whether mentoring reduces turnover asks for measured outcome comparison.', ar: 'ما إذا قلل الإرشاد الدوران يطلب مقارنة نتائج مقاسة.' },
      { en: 'A mean scale score is a numerical quantitative summary measure.', ar: 'متوسط درجة مقياس ملخص رقمي كمي بطبيعته الواضحة.' },
    ],
  },
  'q-L17-010-05': {
    vignette: { en: 'Staff interviews sit inside a randomised protocol trial.', ar: 'مقابلات طاقم داخل تجربة بروتوكول عشوائية.' },
    optionRationales: [
      { en: 'Convergent parallel runs both strands side by side equally.', ar: 'المتقارب المتوازي يشغل الخيطين جنباً إلى جنب بالتساوي.' },
      { en: 'Sequential exploratory starts qualitative, then builds quantitative work afterwards.', ar: 'الاستكشافي المتسلسل يبدأ نوعياً ثم يبني عملاً كمياً بعده.' },
      { en: 'Correct — a qualitative strand embedded within a trial is embedded design.', ar: 'صحيح — خيط نوعي مضمن داخل تجربة هو تصميم مضمن.' },
      { en: 'Case-control compares cases with controls, not embedded interview strands.', ar: 'حالة-شاهد تقارن حالات بشواهد، لا خيوط مقابلات مضمنة.' },
    ],
  },
  'q-L17-010-06': {
    vignette: { en: 'Interview findings feel rich but cannot show frequency.', ar: 'نتائج مقابلات غنية لكنها لا تظهر التكرار.' },
    optionRationales: [
      { en: 'Correct — qualitative work cannot estimate how common a phenomenon is.', ar: 'صحيح — العمل النوعي لا يقدر مدى شيوع ظاهرة ما.' },
      { en: 'Exploring meaning is precisely what qualitative research does best.', ar: 'استكشاف المعنى هو ما يجيده البحث النوعي تحديداً.' },
      { en: 'Randomisation belongs to trials, not qualitative interview studies generally.', ar: 'العشوائية تخص التجارب، لا دراسات المقابلات النوعية عموماً.' },
      { en: 'Qualitative methods are well established within nursing research practice.', ar: 'طرق نوعية راسخة جيداً داخل ممارسة بحث التمريض.' },
    ],
  },
  'q-L17-010-07': {
    vignette: { en: 'A rare clinic has only a handful of eligible patients.', ar: 'عيادة نادرة لديها حفنة فقط من المرضى المؤهلين.' },
    optionRationales: [
      { en: 'A tiny trial would be underpowered and likely inconclusive overall.', ar: 'تجربة ضئيلة ستكون ضعيفة القوة وغير حاسمة غالباً.' },
      { en: 'Correct — qualitative study of experiences and unmet needs is feasible.', ar: 'صحيح — دراسة نوعية للتجارب والاحتياجات غير الملباة ممكنة.' },
      { en: 'Nationwide prevalence needs a large representative sample, unavailable here.', ar: 'انتشار وطني يحتاج عينة ممثلة كبيرة، غير متاحة هنا.' },
      { en: 'Meta-analysis synthesises existing studies, not this small clinic alone.', ar: 'تحليل تلوي يولف دراسات موجودة، لا هذه العيادة الصغيرة وحدها.' },
    ],
  },
  'q-L17-010-08': {
    vignette: { en: 'A survey aims to generalise prevalence to a whole population.', ar: 'مسح يهدف لتعميم انتشار على سكان كاملين.' },
    optionRationales: [
      { en: 'Interview studies seek depth and meaning, not population representativeness.', ar: 'دراسات مقابلات تبحث عمقاً ومعنى، لا تمثيل سكان.' },
      { en: 'Correct — representative sampling is essential for generalisable prevalence estimates.', ar: 'صحيح — عينة ممثلة أساسية لتقديرات انتشار قابلة للتعميم.' },
      { en: 'A single case report cannot represent a wider population.', ar: 'تقرير حالة واحد لا يمثل سكاناً أوسع أبداً.' },
      { en: 'Reflexive journals analyse researcher position, not population prevalence.', ar: 'يوميات تأملية تحلل موقع الباحث، لا انتشار السكان.' },
    ],
  },
  'q-L17-010-09': {
    vignette: { en: 'Surveys and interviews run together, then findings merge.', ar: 'مسوح ومقابلات تجري معاً، ثم تندمج النتائج.' },
    optionRationales: [
      { en: 'Correct — convergent parallel collects both concurrently and integrates findings.', ar: 'صحيح — متقارب متوازٍ يجمع كليهما متزامناً ويدمج النتائج.' },
      { en: 'Finishing a trial before interviews describes a sequential design.', ar: 'إنهاء تجربة قبل مقابلات يصف تصميماً متسلسلاً مختلفاً.' },
      { en: 'Using one data type discards the mixed-methods integration purpose.', ar: 'استخدام نوع بيانات واحد يهدر غرض دمج الطرق المختلطة.' },
      { en: 'Randomising people to data types is not convergent design.', ar: 'عشوائية الناس لأنواع بيانات ليست تصميماً متقارباً أبداً.' },
    ],
  },
  'q-L17-010-10': {
    vignette: { en: 'A fall programme works in trials but fails locally.', ar: 'برنامج سقوط ينجح في تجارب ويفشل محلياً.' },
    optionRationales: [
      { en: 'Sample size alone does not explain local delivery failure.', ar: 'حجم العينة وحده لا يفسر فشل التسليم المحلي.' },
      { en: 'Correct — measure fall rates and explore why delivery fails locally.', ar: 'صحيح — قس معدلات السقوط واستكشف سبب فشل التسليم محلياً.' },
      { en: 'Avoiding statistics would lose the fall-rate outcome entirely.', ar: 'تجنب الإحصاء سيفقد نتيجة معدل السقوط تماماً هنا.' },
      { en: 'Local exploration complements trial evidence rather than replacing it.', ar: 'استكشاف محلي يكمل دليل التجربة بدلاً من استبداله.' },
    ],
  },
  'q-L17-010-11': {
    vignette: { en: 'Patients in interviews felt rushed during discharge teaching.', ar: 'مرضى في مقابلات شعروا بعجلة أثناء تعليم الخروج.' },
    optionRationales: [
      { en: 'More interviews deepen understanding but still cannot estimate frequency.', ar: 'مقابلات أكثر تعمق الفهم لكن لا تقدر التكرار.' },
      { en: 'Correct — a representative quantitative survey estimates how many feel rushed.', ar: 'صحيح — مسح كمي ممثل يقدر كم يشعرون بالعجلة.' },
      { en: 'One clinic patient cannot represent all discharged patients generally.', ar: 'مريض عيادة واحد لا يمثل كل الخارجين عموماً.' },
      { en: 'Assuming universality overgeneralises from a small qualitative sample badly.', ar: 'افتراض الشمول يعمم بإفراط من عينة نوعية صغيرة.' },
    ],
  },
  'q-L17-010-12': {
    vignette: { en: 'Students debate whether numbers always beat interviews.', ar: 'طلاب يناقشون ما إذا غلبت الأرقام المقابلات دائماً.' },
    optionRationales: [
      { en: 'Rigour depends on fit and conduct, not paradigm alone.', ar: 'الصرامة تعتمد على الملاءمة والتنفيذ، لا النموذج وحده.' },
      { en: 'Qualitative work answers meaning questions in its own right.', ar: 'عمل نوعي يجيب أسئلة معنى بذاته المستقلة تماماً.' },
      { en: 'Correct — each paradigm answers different questions to high standards.', ar: 'صحيح — كل نموذج يجيب أسئلة مختلفة بمعايير عالية.' },
      { en: 'Nursing journals publish rigorous qualitative research as standard practice.', ar: 'مجلات تمريض تنشر بحثاً نوعياً صارماً كممارسة قياسية.' },
    ],
  },
  // quiz-NV-L17-011 — Basic Statistics for Nurses
  'q-L17-011-01': {
    vignette: { en: 'A journal club argues over what a p value means.', ar: 'نادي مجلة يتجادل حول معنى قيمة الاحتمال.' },
    optionRationales: [
      { en: 'It is not the probability that the null hypothesis is true.', ar: 'ليست احتمال أن الفرضية الصفرية صحيحة أبداً هنا.' },
      { en: 'Correct — such extremes would occur that often if no effect existed.', ar: 'صحيح — تطرف كهذا يحدث بتلك الوتيرة لو غاب الأثر.' },
      { en: 'It says nothing about the share of patients who benefit.', ar: 'لا تقول شيئاً عن نسبة المرضى المستفيدين فعلياً.' },
      { en: 'Clinical importance depends on effect size, not significance alone.', ar: 'أهمية سريرية تعتمد على حجم الأثر، لا الدلالة وحدها.' },
    ],
  },
  'q-L17-011-02': {
    vignette: { en: 'A risk-ratio interval crosses the line of no effect.', ar: 'فاصل نسبة خطر يعبر خط غياب الأثر.' },
    optionRationales: [
      { en: 'Crossing no effect means clear effectiveness is not established.', ar: 'عبور غياب الأثر يعني فعالية واضحة غير مثبتة.' },
      { en: 'The interval also includes benefit, so clear harm is unproven.', ar: 'الفاصل يشمل فائدة أيضاً، فضرر واضح غير مثبت.' },
      { en: 'Correct — values span benefit, no effect and harm together.', ar: 'صحيح — القيم تمتد عبر فائدة وغياب أثر وضرر معاً.' },
      { en: 'Imprecision warrants caution, not discarding the study entirely outright.', ar: 'عدم الدقة يستوجب حذراً، لا رمي الدراسة كلياً.' },
    ],
  },
  'q-L17-011-03': {
    vignette: { en: 'Event rates halve, yet the absolute difference stays small.', ar: 'تنخفض معدلات الأحداث للنصف، لكن الفرق المطلق يبقى صغيراً.' },
    optionRationales: [
      { en: 'Correct — the absolute fall is one percentage point overall.', ar: 'صحيح — الانخفاض المطلق نقطة مئوية واحدة إجمالاً.' },
      { en: 'Halving describes relative reduction, not the absolute risk difference.', ar: 'التنصيف يصف انخفاضاً نسبياً، لا فرق خطر مطلقاً.' },
      { en: 'That overstates the absolute difference tenfold from the data.', ar: 'هذا يبالغ في الفرق المطلق عشرة أضعاف البيانات.' },
      { en: 'That understates the absolute difference shown by the rates.', ar: 'هذا يقلل الفرق المطلق الذي تظهره المعدلات المعروضة.' },
    ],
  },
  'q-L17-011-04': {
    vignette: { en: 'A nurse converts absolute benefit into patients needing treatment.', ar: 'تحول ممرضة فائدة مطلقة لمرضى يحتاجون علاجاً.' },
    optionRationales: [
      { en: 'That would imply almost every treated patient benefits personally.', ar: 'هذا يعني تقريباً كل معالج يستفيد شخصياً، وهو خطأ.' },
      { en: 'That corresponds to a larger absolute benefit than stated.', ar: 'هذا يقابل فائدة مطلقة أكبر من المذكورة هنا.' },
      { en: 'Correct — reciprocal of the absolute reduction gives that treatment number.', ar: 'صحيح — مقلوب الانخفاض المطلق يعطي رقم العلاج ذاك.' },
      { en: 'That corresponds to a much smaller absolute benefit overall.', ar: 'هذا يقابل فائدة مطلقة أصغر بكثير إجمالاً هنا.' },
    ],
  },
  'q-L17-011-05': {
    vignette: { en: 'Two intervals around similar estimates differ in width.', ar: 'فاصلان حول تقديرين متشابهين يختلفان في العرض.' },
    optionRationales: [
      { en: 'Narrower intervals indicate greater precision, not less precision overall.', ar: 'فواصل أضيق تشير لدقة أكبر، لا دقة أقل إجمالاً.' },
      { en: 'Correct — interval width reflects how precise the estimate is.', ar: 'صحيح — عرض الفاصل يعكس مدى دقة التقدير.' },
      { en: 'Intervals do not replace planning an adequate sample size beforehand.', ar: 'فواصل لا تستبدل تخطيط حجم عينة كافٍ مسبقاً.' },
      { en: 'Higher confidence levels produce wider, not narrower, intervals generally.', ar: 'مستويات ثقة أعلى تنتج فواصل أوسع، لا أضيق عموماً.' },
    ],
  },
  'q-L17-011-06': {
    vignette: { en: 'One secondary outcome among many reaches significance.', ar: 'نتيجة ثانوية واحدة بين كثيرة تصل للدلالة.' },
    optionRationales: [
      { en: 'Changing practice on one secondary signal risks acting on chance.', ar: 'تغيير ممارسة على إشارة ثانوية يخاطر بالعمل على صدفة.' },
      { en: 'Correct — multiple testing inflates false positives; treat as hypothesis-generating.', ar: 'صحيح — اختبار متعدد يضخم إيجابيات كاذبة؛ عاملها كمولدة فرضية.' },
      { en: 'Non-significant outcomes are not thereby measured incorrectly at all.', ar: 'نتائج غير دالة ليست بذلك مقاسة خطأ إطلاقاً.' },
      { en: 'A secondary signal does not make the primary outcome positive.', ar: 'إشارة ثانوية لا تجعل النتيجة الأولية إيجابية تلقائياً.' },
    ],
  },
  'q-L17-011-07': {
    vignette: { en: 'An odds ratio looks dramatic for a very common outcome.', ar: 'نسبة أرجحية تبدو درامية لنتيجة شائعة جداً.' },
    optionRationales: [
      { en: 'With common outcomes it exaggerates rather than understates relative risk.', ar: 'مع نتائج شائعة تبالغ بدلاً من تقليل خطر نسبي.' },
      { en: 'Correct — odds ratios overstate risk ratios when outcomes are common.', ar: 'صحيح — نسب أرجحية تبالغ في نسب خطر عند شيوع النتائج.' },
      { en: 'Equality holds only approximately when outcomes are rare instead.', ar: 'تساوٍ يصح تقريبياً فقط عند ندرة النتائج بدلاً من ذلك.' },
      { en: 'It remains interpretable, provided the exaggeration is recognised clearly.', ar: 'تبقى قابلة للتفسير، بشرط إدراك المبالغة بوضوح كافٍ.' },
    ],
  },
  'q-L17-011-08': {
    vignette: { en: 'Better-staffed hospitals show lower mortality in observational data.', ar: 'مستشفيات أفضل طاقماً تظهر وفيات أقل في بيانات رصدية.' },
    optionRationales: [
      { en: 'Observational association alone cannot guarantee staffing changes reduce mortality.', ar: 'ارتباط رصدي وحده لا يضمن خفض تغييرات الطاقم للوفيات.' },
      { en: 'Correct — confounding by case mix and resources may explain association.', ar: 'صحيح — إرباك بمزيج حالات وموارد قد يفسر الارتباط.' },
      { en: 'Reverse causation is implausible and unsupported by this design.', ar: 'سببية عكسية غير معقولة وغير مدعومة بهذا التصميم.' },
      { en: 'Objective outcomes do not remove confounding from observational studies.', ar: 'نتائج موضوعية لا تزيل إرباكاً من دراسات رصدية.' },
    ],
  },
  'q-L17-011-09': {
    vignette: { en: 'A statistically significant score difference looks clinically tiny.', ar: 'فرق درجات دال إحصائياً يبدو ضئيلاً سريرياً.' },
    optionRationales: [
      { en: 'Author count says nothing about whether patients notice benefit.', ar: 'عدد مؤلفين لا يقول شيئاً عن ملاحظة مرضى فائدة.' },
      { en: 'Correct — compare the difference with the minimal important difference.', ar: 'صحيح — قارن الفرق بالفرق الأدنى المهم سريرياً.' },
      { en: 'Open access status does not determine clinical importance itself.', ar: 'حالة وصول مفتوح لا تحدد أهمية سريرية بذاتها.' },
      { en: 'Study country alone does not judge importance for patients.', ar: 'بلد دراسة وحده لا يحكم أهمية للمرضى أبداً.' },
    ],
  },
  'q-L17-011-10': {
    vignette: { en: 'Primary outcome is negative; later analyses look positive.', ar: 'نتيجة أولية سلبية؛ تحليلات لاحقة تبدو إيجابية.' },
    optionRationales: [
      { en: 'Post hoc positives are exploratory, not strong confirmatory evidence.', ar: 'إيجابيات لاحقة استكشافية، لا دليل تأكيدي قوي أبداً.' },
      { en: 'Complete failure overstates it; signals may merit further study.', ar: 'فشل كامل مبالغة؛ إشارات قد تستحق دراسة إضافية.' },
      { en: 'Correct — a negative trial with exploratory signals needing confirmation.', ar: 'صحيح — تجربة سلبية بإشارات استكشافية تحتاج تأكيداً لاحقاً.' },
      { en: 'Ignoring everything wastes potentially useful hypothesis-generating information entirely.', ar: 'تجاهل كل شيء يهدر معلومات مولدة فرضيات مفيدة محتملة.' },
    ],
  },
  'q-L17-011-11': {
    vignette: { en: 'A patient asks what preventive benefit means for them.', ar: 'يسأل مريض ما تعنيه فائدة وقائية له شخصياً.' },
    optionRationales: [
      { en: 'A p value communicates statistical surprise, not practical personal impact.', ar: 'قيمة احتمال تنقل دهشة إحصائية، لا أثراً عملياً شخصياً.' },
      { en: 'Relative reduction alone exaggerates benefit when baseline risk is low.', ar: 'انخفاض نسبي وحده يبالغ فائدة عند انخفاض خطر أساسي.' },
      { en: 'Correct — absolute reduction and treatment number show practical impact clearly.', ar: 'صحيح — انخفاض مطلق ورقم علاج يظهران أثراً عملياً بوضوح.' },
      { en: 'Standard deviation describes spread, not benefit a patient receives.', ar: 'انحراف معياري يصف انتشاراً، لا فائدة يتلقاها مريض.' },
    ],
  },
  'q-L17-011-12': {
    vignette: { en: 'A huge sample makes a trivial effect highly significant.', ar: 'عينة ضخمة تجعل أثراً تافهاً دالاً جداً.' },
    optionRationales: [
      { en: 'Very small p values are not automatically computational errors.', ar: 'قيم احتمال صغيرة جداً ليست أخطاء حسابية تلقائياً.' },
      { en: 'Correct — large samples can make trivial effects statistically significant.', ar: 'صحيح — عينات كبيرة قد تجعل آثاراً تافهة دالة إحصائياً.' },
      { en: 'Large samples generally improve precision and trustworthiness of estimates.', ar: 'عينات كبيرة تحسن عموماً دقة التقديرات وموثوقيتها كثيراً.' },
      { en: 'Significance alone does not imply the wrong test was used.', ar: 'دلالة وحدها لا تعني استخدام اختبار خاطئ أبداً.' },
    ],
  },
  // quiz-NV-L17-012 — Nursing Research Ethics and Informed Consent
  'q-L17-012-01': {
    vignette: { en: 'A bedside nurse invites her own patient into a study.', ar: 'ممرضة سرير تدعو مريضها نفسه لدراسة.' },
    optionRationales: [
      { en: 'Cost concerns do not capture this consent voluntariness problem.', ar: 'قلق تكلفة لا يلتقط مشكلة طوعية موافقة هذه.' },
      { en: 'Correct — dependence on the nurse may pressure agreement to participate.', ar: 'صحيح — اعتماد على ممرضة قد يضغط موافقة على مشاركة.' },
      { en: 'Statistics comprehension is separate from pressure within dependent relationships.', ar: 'فهم إحصاء منفصل عن ضغط داخل علاقات اعتماد.' },
      { en: 'Professional title is not the ethical issue in recruitment.', ar: 'لقب مهني ليس القضية الأخلاقية في الاستقطاب هنا.' },
    ],
  },
  'q-L17-012-02': {
    vignette: { en: 'A consent form is checked before study recruitment begins.', ar: 'يُفحص نموذج موافقة قبل بدء استقطاب دراسة.' },
    optionRationales: [
      { en: 'Full analysis plans belong in protocols, not essential consent content.', ar: 'خطط تحليل كاملة تخص بروتوكولات، لا محتوى موافقة أساسياً.' },
      { en: 'Correct — withdrawal rights without care penalty must be stated clearly.', ar: 'صحيح — حق انسحاب دون عقوبة رعاية يجب ذكره بوضوح.' },
      { en: 'Naming all participants would breach their confidentiality and privacy.', ar: 'تسمية كل مشاركين تنتهك سريتهم وخصوصيتهم بشكل خطير.' },
      { en: 'Guaranteeing benefit is misleading and ethically impermissible in research.', ar: 'ضمان فائدة مضلل وغير مسموح أخلاقياً في بحث.' },
    ],
  },
  'q-L17-012-03': {
    vignette: { en: 'Recruitment targets only one convenient patient group repeatedly.', ar: 'استقطاب يستهدف مجموعة مرضى مريحة واحدة مراراً.' },
    optionRationales: [
      { en: 'Enrolling everyone is impractical and not what justice requires.', ar: 'تسجيل الجميع غير عملي وليس ما تتطلبه عدالة.' },
      { en: 'Correct — justice shares research burdens and benefits fairly across groups.', ar: 'صحيح — عدالة تشارك أعباء بحث وفوائده بعدل عبر مجموعات.' },
      { en: 'Healthy volunteers only would exclude patients who might benefit.', ar: 'متطوعون أصحاء فقط يستبعدون مرضى قد يستفيدون فعلاً.' },
      { en: 'Equal payment does not ensure fair selection across groups.', ar: 'دفع متساوٍ لا يضمن اختياراً عادلاً عبر مجموعات.' },
    ],
  },
  'q-L17-012-04': {
    vignette: { en: 'A researcher wants to approach ward patients tomorrow morning.', ar: 'باحث يريد مقاربة مرضى جناح صباح غد.' },
    optionRationales: [
      { en: 'Ward manager permission cannot substitute independent ethical review approval.', ar: 'إذن مدير جناح لا يستبدل موافقة مراجعة أخلاقية مستقلة.' },
      { en: 'Correct — independent ethics committee approval must precede participant approach.', ar: 'صحيح — موافقة لجنة أخلاقيات مستقلة يجب أن تسبق مقاربة مشاركين.' },
      { en: 'Publicity has no role in authorising participant recruitment ethically.', ar: 'دعاية لا دور لها في إجازة استقطاب مشاركين أخلاقياً.' },
      { en: 'Family permission does not replace committee approval for recruitment.', ar: 'إذن عائلة لا يستبدل موافقة لجنة على استقطاب.' },
    ],
  },
  'q-L17-012-05': {
    vignette: { en: 'A scheduled study measurement was missed during a busy shift.', ar: 'قياس دراسة مجدول فات أثناء وردية مزدحمة.' },
    optionRationales: [
      { en: 'Inventing a plausible value is data fabrication, however tidy.', ar: 'اختراع قيمة معقولة تلفيق بيانات، مهما بدا مرتباً.' },
      { en: 'Correct — record it missing and report the reason transparently.', ar: 'صحيح — سجله مفقوداً وأبلغ السبب بشفافية كاملة دائماً.' },
      { en: 'Estimating from yesterday still fabricates an unmeasured study value.', ar: 'تقدير من أمس ما زال يلفق قيمة دراسة غير مقاسة.' },
      { en: 'A colleague guess is still fabricated research data entirely.', ar: 'تخمين زميل ما زال بيانات بحث ملفقة كلياً.' },
    ],
  },
  'q-L17-012-06': {
    vignette: { en: 'A participant becomes acutely unwell during a research procedure.', ar: 'يصبح مشارك مريضاً بشدة أثناء إجراء بحثي.' },
    optionRationales: [
      { en: 'Completing for data subordinates patient safety to research completeness.', ar: 'إكمال لأجل بيانات يخضع سلامة مريض لاكتمال بحث.' },
      { en: 'Correct — stop, provide clinical care and report the event promptly.', ar: 'صحيح — أوقف، قدم رعاية سريرية وأبلغ حدثاً بسرعة.' },
      { en: 'New consent paperwork must never delay urgent clinical care.', ar: 'أوراق موافقة جديدة يجب ألا تؤخر رعاية عاجلة أبداً.' },
      { en: 'Waiting for investigator direction delays needed immediate clinical response.', ar: 'انتظار توجيه باحث يؤخر استجابة سريرية فورية لازمة.' },
    ],
  },
  'q-L17-012-07': {
    vignette: { en: 'A team reviews which reporting choices cross into misconduct.', ar: 'فريق يراجع أي خيارات إبلاغ تعبر لسوء سلوك.' },
    optionRationales: [
      { en: 'Honestly reporting contrary results is proper scientific conduct entirely.', ar: 'إبلاغ صادق نتائج مخالفة سلوك علمي سليم كلياً.' },
      { en: 'Stated limitations make small-sample publication ethically acceptable practice.', ar: 'قيود مذكورة تجعل نشر عينة صغيرة ممارسة مقبولة أخلاقياً.' },
      { en: 'Correct — silently removing inconvenient participants is research misconduct clearly.', ar: 'صحيح — إزالة مشاركين مزعجين بصمت سوء سلوك بحثي واضح.' },
      { en: 'Validated translation supports inclusion, not misconduct in any way.', ar: 'ترجمة موثقة تدعم شمولاً، لا سوء سلوك بأي شكل.' },
    ],
  },
  'q-L17-012-08': {
    vignette: { en: 'Patients with cognitive impairment could benefit from a study.', ar: 'مرضى ضعف إدراكي قد يستفيدون من دراسة.' },
    optionRationales: [
      { en: 'Permanent exclusion denies this group research benefits and representation.', ar: 'استبعاد دائم يحرم هذه مجموعة فوائد بحث وتمثيلاً.' },
      { en: 'Enrolling without consent violates autonomy despite possible personal benefit.', ar: 'تسجيل دون موافقة ينتهك استقلالية رغم فائدة شخصية محتملة.' },
      { en: 'Correct — authorised representative, assent and extra safeguards protect participants.', ar: 'صحيح — ممثل مخول وموافقة ضمنية وضمانات إضافية تحمي مشاركين.' },
      { en: 'Another patient has no authority to consent for someone else.', ar: 'مريض آخر لا سلطة له للموافقة عن شخص آخر.' },
    ],
  },
  'q-L17-012-09': {
    vignette: { en: 'A flawed design cannot answer its own research question.', ar: 'تصميم معيب لا يستطيع إجابة سؤال بحثه.' },
    optionRationales: [
      { en: 'Expense is not the core ethical objection to invalidity.', ar: 'نفقة ليست اعتراضاً أخلاقياً أساسياً على عدم صلاحية.' },
      { en: 'Correct — burden without trustworthy answers wastes participant contribution unethically.', ar: 'صحيح — عبء دون إجابات موثوقة يهدر مساهمة مشاركين بلا أخلاق.' },
      { en: 'Journal refusal is a consequence, not the ethical harm itself.', ar: 'رفض مجلة نتيجة، لا ضرر أخلاقي بذاته هنا.' },
      { en: 'Committee dislike is irrelevant; wasted burden is the issue.', ar: 'كره لجنة غير ذي صلة؛ عبء مهدر هو قضية.' },
    ],
  },
  'q-L17-012-10': {
    vignette: { en: 'A new blood test is proposed mid-recruitment for participants.', ar: 'فحص دم جديد يقترح أثناء استقطاب مشاركين.' },
    optionRationales: [
      { en: 'Informing afterwards bypasses required prior ethical approval entirely here.', ar: 'إبلاغ لاحق يتجاوز موافقة أخلاقية مسبقة لازمة كلياً.' },
      { en: 'Correct — submit an amendment and gain approval before implementing changes.', ar: 'صحيح — قدم تعديلاً واحصل موافقة قبل تنفيذ تغييرات.' },
      { en: 'Verbal participant agreement cannot replace committee amendment approval.', ar: 'موافقة مشارك شفهية لا تستبدل موافقة لجنة على تعديل.' },
      { en: 'Selective addition breaks protocol consistency and approved study design.', ar: 'إضافة انتقائية تكسر اتساق بروتوكول وتصميم دراسة معتمد.' },
    ],
  },
  'q-L17-012-11': {
    vignette: { en: 'Identifiable study files sit on a shared ward computer.', ar: 'ملفات دراسة قابلة لتعريف على حاسوب جناح مشترك.' },
    optionRationales: [
      { en: 'Open sharing exposes identifiable data far beyond legitimate need.', ar: 'مشاركة مفتوحة تعرض بيانات معرفة أبعد من حاجة مشروعة.' },
      { en: 'Correct — secure storage, limited access and stated retention protect participants.', ar: 'صحيح — تخزين آمن ووصول محدود واحتفاظ مذكور يحمي مشاركين.' },
      { en: 'Immediate deletion may destroy data needed for audit integrity.', ar: 'حذف فوري قد يدمر بيانات لازمة لسلامة تدقيق.' },
      { en: 'Phone numbers in every file maximise unnecessary identification risk.', ar: 'أرقام هاتف في كل ملف تعظم خطر تعريف غير لازم.' },
    ],
  },
  'q-L17-012-12': {
    vignette: { en: 'Ineligible patients are being enrolled into a study.', ar: 'مرضى غير مؤهلين يُسجلون في دراسة.' },
    optionRationales: [
      { en: 'Silence allows protocol violations and participant risk to continue.', ar: 'صمت يسمح بانتهاكات بروتوكول وخطر مشاركين بالاستمرار دون توقف.' },
      { en: 'Correct — raise with investigator first, then ethics committee if unresolved.', ar: 'صحيح — أثر مع باحث أولاً، ثم لجنة أخلاقيات إن لم يحل.' },
      { en: 'Social media exposes concerns publicly without protecting participants properly.', ar: 'وسائل تواصل تعرض مخاوف علناً دون حماية مشاركين سليماً.' },
      { en: 'Secret discharge hides the violation and may harm participants.', ar: 'إخراج سري يخفي انتهاكاً وقد يضر مشاركين أنفسهم.' },
    ],
  },
  // quiz-NV-L17-013 — Electronic Health Records in Nursing Practice
  'q-L17-013-01': {
    vignette: { en: 'A prescriber order travels electronically to the pharmacy system.', ar: 'أمر واصف ينتقل إلكترونياً لنظام صيدلية.' },
    optionRationales: [
      { en: 'Flowsheets record nursing observations, not transmit prescriber orders.', ar: 'جداول تدفق تسجل ملاحظات تمريض، لا تنقل أوامر واصف.' },
      { en: 'Correct — computerised provider order entry sends orders to pharmacy directly.', ar: 'صحيح — إدخال أوامر مقدم محوسب يرسل أوامر لصيدلية مباشرة.' },
      { en: 'Discharge summaries communicate plans after care, not pharmacy orders.', ar: 'ملخصات خروج تنقل خططاً بعد رعاية، لا أوامر صيدلية.' },
      { en: 'Laboratory interfaces move results, not prescriber medication orders.', ar: 'واجهات مختبر تنقل نتائج، لا أوامر أدوية واصف.' },
    ],
  },
  'q-L17-013-02': {
    vignette: { en: 'Yesterday\'s assessment is copied unchanged into today\'s note.', ar: 'تقييم أمس يُنسخ دون تغيير لملاحظة اليوم.' },
    optionRationales: [
      { en: 'Length is not the danger; inaccurate currency is the issue.', ar: 'طول ليس خطراً؛ حداثة غير دقيقة هي قضية.' },
      { en: 'Correct — stale findings presented as current can hide deterioration.', ar: 'صحيح — نتائج قديمة مقدمة كحالية قد تخفي تدهوراً.' },
      { en: 'Systems often accept copied text without rejecting it automatically.', ar: 'أنظمة تقبل غالباً نصاً منسوخاً دون رفضه تلقائياً.' },
      { en: 'Patient reading is transparency, not the main safety risk.', ar: 'قراءة مريض شفافية، لا خطر سلامة رئيسي هنا.' },
    ],
  },
  'q-L17-013-03': {
    vignette: { en: 'Clinicians dismiss record alerts without reading them anymore.', ar: 'سريريون يرفضون تنبيهات سجل دون قراءتها بعد الآن.' },
    optionRationales: [
      { en: 'Alert fatigue slows and endangers care, not speeds documentation safely.', ar: 'إجهاد تنبيه يبطئ ويعرض رعاية لخطر، لا يسرع توثيقاً بأمان.' },
      { en: 'Correct — overriding becomes habitual, including for important safety alerts.', ar: 'صحيح — تجاوز يصبح معتاداً، بما فيه تنبيهات سلامة مهمة.' },
      { en: 'Order volume is not the direct consequence described here.', ar: 'حجم أوامر ليس نتيجة مباشرة موصوفة هنا أبداً.' },
      { en: 'Ignored alerts worsen, rather than improve, allergy documentation safety.', ar: 'تنبيهات مهملة تسوء سلامة توثيق حساسية بدلاً من تحسينها.' },
    ],
  },
  'q-L17-013-04': {
    vignette: { en: 'A nurse scans wristband and medication before administration.', ar: 'تمسح ممرضة سوار معصم ودواء قبل إعطاء.' },
    optionRationales: [
      { en: 'Barcode scanning matches orders; it does not calculate doses itself.', ar: 'مسح باركود يطابق أوامر؛ لا يحسب جرعات بنفسه.' },
      { en: 'Correct — scanning matches patient, drug and ordered dose at administration.', ar: 'صحيح — مسح يطابق مريضاً ودواء وجرعة مأمورة عند إعطاء.' },
      { en: 'Required independent checks remain necessary despite barcode scanning technology.', ar: 'فحوص مستقلة لازمة تبقى ضرورية رغم تقنية مسح باركود.' },
      { en: 'Cloud storage location is unrelated to bedside error prevention.', ar: 'موقع تخزين سحابي لا علاقة له بمنع خطأ سرير.' },
    ],
  },
  'q-L17-013-05': {
    vignette: { en: 'The electronic record goes down for planned maintenance.', ar: 'يتوقف سجل إلكتروني لصيانة مخططة مجدولة.' },
    optionRationales: [
      { en: 'Stopping documentation creates dangerous gaps in the clinical record.', ar: 'إيقاف توثيق يخلق فجوات خطيرة في سجل سريري.' },
      { en: 'Correct — paper fallback with original times marked late preserves continuity.', ar: 'صحيح — بديل ورقي بأوقات أصلية موسومة متأخرة يحفظ استمرارية.' },
      { en: 'Memory next day loses accuracy, timing and important clinical detail.', ar: 'ذاكرة غد تفقد دقة وتوقيتاً وتفاصيل سريرية مهمة.' },
      { en: 'Patients cannot serve as the accountable clinical documentation system.', ar: 'مرضى لا يستطيعون خدمة كنظام توثيق سريري مسؤول.' },
    ],
  },
  'q-L17-013-06': {
    vignette: { en: 'Every admission weight defaults to the same preset value.', ar: 'وزن كل دخول يفترض نفس قيمة مسبقة.' },
    optionRationales: [
      { en: 'Accepting a false default corrupts dosing and nutrition decisions.', ar: 'قبول افتراضي كاذب يفسد قرارات جرعات وتغذية سريرية.' },
      { en: 'Correct — enter measured weight and report the hazardous default.', ar: 'صحيح — أدخل وزناً مقاساً وأبلغ افتراضياً خطيراً فوراً.' },
      { en: 'Fixing only own patients leaves the system hazard for others.', ar: 'إصلاح مرضاك فقط يترك خطر نظام للآخرين جميعاً.' },
      { en: 'Pharmacy checks cannot reliably catch every wrong default weight.', ar: 'فحوص صيدلية لا تلتقط بموثوقية كل وزن افتراضي خاطئ.' },
    ],
  },
  'q-L17-013-07': {
    vignette: { en: 'An electronic order is ready for a nurse to action.', ar: 'أمر إلكتروني جاهز لممرضة لتنفيذه.' },
    optionRationales: [
      { en: 'Screen colours never verify that an order is safe.', ar: 'ألوان شاشة لا تتحقق أبداً أن أمراً آمن.' },
      { en: 'Correct — verify identity, allergies and full order details first.', ar: 'صحيح — تحقق هوية وحساسيات وتفاصيل أمر كاملة أولاً.' },
      { en: 'Entry shift does not confirm order accuracy or appropriateness.', ar: 'وردية إدخال لا تؤكد دقة أمر أو ملاءمته.' },
      { en: 'Previous order count does not validate this particular order.', ar: 'عدد أوامر سابقة لا يصادق هذا أمراً بعينه.' },
    ],
  },
  'q-L17-013-08': {
    vignette: { en: 'Required template fields prompt a structured nursing assessment.', ar: 'حقول قالب لازمة تحفز تقييم تمريض منظماً.' },
    optionRationales: [
      { en: 'Longer notes alone do not mean better clinical documentation.', ar: 'ملاحظات أطول وحدها لا تعني توثيقاً سريرياً أفضل.' },
      { en: 'Correct — structured prompts collect consistent data and reduce omissions.', ar: 'صحيح — محفزات منظمة تجمع بيانات متسقة وتقلل إغفالات.' },
      { en: 'Templates support judgement; they cannot replace clinical judgement itself.', ar: 'قوالب تدعم حكماً؛ لا تستطيع استبدال حكم سريري نفسه.' },
      { en: 'No template prevents legal action over poor actual care.', ar: 'لا قالب يمنع إجراء قانونياً عن رعاية فعلية سيئة.' },
    ],
  },
  'q-L17-013-09': {
    vignette: { en: 'Similar patient names appear on a shared workstation list.', ar: 'أسماء مرضى متشابهة تظهر على قائمة محطة مشتركة.' },
    optionRationales: [
      { en: 'Barcode wristband scanning actively reduces wrong-patient selection risk.', ar: 'مسح سوار باركود يقلل فعلياً خطر اختيار مريض خاطئ.' },
      { en: 'Correct — selecting from similar names invites wrong-patient record errors.', ar: 'صحيح — اختيار من أسماء متشابهة يدعو أخطاء سجل مريض خاطئ.' },
      { en: 'Medication scanning checks identity rather than creating this risk.', ar: 'مسح دواء يفحص هوية بدلاً من خلق هذا خطر.' },
      { en: 'Opening from the correct chart keeps patient context attached.', ar: 'فتح من ملف صحيح يبقي سياق مريض مرتبطاً به.' },
    ],
  },
  'q-L17-013-10': {
    vignette: { en: 'Decision support interrupts constantly for minor possible interactions.', ar: 'دعم قرار يقاطع باستمرار لتفاعلات محتملة بسيطة.' },
    optionRationales: [
      { en: 'Firing for everything creates fatigue and important alerts get ignored.', ar: 'إطلاق لكل شيء يخلق إجهاداً وتُهمل تنبيهات مهمة.' },
      { en: 'Correct — timely support targeting highest risks works most effectively.', ar: 'صحيح — دعم في وقته يستهدف أعلى مخاطر يعمل بفعالية قصوى.' },
      { en: 'Support clinicians must hunt for rarely influences the decision.', ar: 'دعم يجب البحث عنه نادراً ما يؤثر قراراً.' },
      { en: 'Post-shift email arrives far too late for bedside decisions.', ar: 'بريد بعد وردية يصل متأخراً جداً لقرارات سرير.' },
    ],
  },
  'q-L17-013-11': {
    vignette: { en: 'Specimen tubes wait unlabelled at the nurses\' station.', ar: 'أنابيب عينات تنتظر بلا ملصقات عند محطة ممرضات.' },
    optionRationales: [
      { en: 'Labelling away from bedside breaks the patient-result matching chain.', ar: 'وضع ملصقات بعيداً عن سرير يكسر سلسلة مطابقة مريض-نتيجة.' },
      { en: 'Correct — bedside labelling after two identifiers protects result matching.', ar: 'صحيح — ملصقات عند سرير بعد معرفين تحمي مطابقة نتائج.' },
      { en: 'Ward-wide pre-printed labels invite mix-ups between different patients.', ar: 'ملصقات مطبوعة مسبقاً لجناح تدعو خلطاً بين مرضى مختلفين.' },
      { en: 'Unlabelled tubes cannot be safely matched to any patient.', ar: 'أنابيب بلا ملصقات لا تطابق بأمان أي مريض.' },
    ],
  },
  'q-L17-013-12': {
    vignette: { en: 'Observations are entered into the record an hour later.', ar: 'ملاحظات تُدخل سجلاً بعد ساعة.' },
    optionRationales: [
      { en: 'System requirement alone misses the clinical timeline safety reason.', ar: 'متطلب نظام وحده يفوت سبب سلامة خط زمني سريري.' },
      { en: 'Correct — actual times show when deterioration or improvement happened.', ar: 'صحيح — أوقات فعلية تظهر متى حدث تدهور أو تحسن.' },
      { en: 'Tidiness does not justify distorting the clinical timeline recorded.', ar: 'ترتيب لا يبرر تشويه خط زمني سريري مسجل.' },
      { en: 'Entry count is irrelevant to accurate observation timing here.', ar: 'عدد إدخالات غير ذي صلة بتوقيت ملاحظة دقيق هنا.' },
    ],
  },
};
