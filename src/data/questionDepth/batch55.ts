/**
 * Phase 55 question depth, batch 55 — quiz-NV-L17-020 (Artificial
 * Intelligence Tools in Clinical Documentation), quiz-NV-L17-021
 * (Evaluating Digital Health Technologies), quiz-NV-L17-022 (Barcode
 * Medication Administration and Smart Pumps), quiz-NV-L17-023 (Using Data
 * Dashboards for Clinical Decisions), quiz-NV-L17-024 (Principles of
 * Teaching and Learning in Nursing) and quiz-NV-L17-025 (Bedside Teaching
 * and Clinical Preceptorship).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH55_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L17-020 — Artificial Intelligence Tools in Clinical Documentation
  'q-L17-020-01': {
    vignette: { en: 'An ambient tool drafts a note from a patient conversation.', ar: 'أداة محيطة تصوغ ملاحظة من محادثة مريض.' },
    optionRationales: [
      { en: 'Signing unverified drafts risks recording things never actually observed.', ar: 'توقيع مسودات غير موثقة يخاطر تسجيل أشياء لم تُلاحظ فعلياً.' },
      { en: 'Correct — treat output as draft verified against observation before signing.', ar: 'صحيح — عامل مخرجات كمسودة موثقة مقابل ملاحظة قبل توقيع.' },
      { en: 'Vendor ownership does not transfer clinical record responsibility away.', ar: 'ملكية مورد لا تنقل مسؤولية سجل سريري بعيداً عنك.' },
      { en: 'Next shift needs an accurate signed record, not optional reading.', ar: 'وردية تالية تحتاج سجلاً موقعاً دقيقاً، لا قراءة اختيارية.' },
    ],
  },
  'q-L17-020-02': {
    vignette: { en: 'An AI note reads smoothly but misses key clinical facts.', ar: 'ملاحظة ذكاء اصطناعي تقرأ بسلاسة لكن تفوت حقائق سريرية أساسية.' },
    optionRationales: [
      { en: 'Awkward phrasing is cosmetic if clinical facts remain accurate.', ar: 'صياغة محرجة تجميلية إن بقيت حقائق سريرية دقيقة.' },
      { en: 'Correct — omitting allergy or deterioration can cause serious patient harm.', ar: 'صحيح — حذف حساسية أو تدهور قد يسبب ضرر مريض خطيراً.' },
      { en: 'Long paragraphs inconvenience readers without hiding critical clinical facts.', ar: 'فقرات طويلة تزعج قراء دون إخفاء حقائق سريرية حرجة.' },
      { en: 'Formal vocabulary does not endanger patients by itself alone.', ar: 'مفردات رسمية لا تعرض مرضى لخطر بذاتها وحدها.' },
    ],
  },
  'q-L17-020-03': {
    vignette: { en: 'Fluent generated text sounds authoritative to a busy nurse.', ar: 'نص مولد سلس يبدو موثوقاً لممرضة مزدحمة.' },
    optionRationales: [
      { en: 'Copying another patient is possible but not why fluency misleads generally.', ar: 'نسخ مريض آخر محتمل لكن ليس سبب تضليل سلاسة عموماً.' },
      { en: 'Correct — fluency reflects language patterns, not verified facts about patients.', ar: 'صحيح — سلاسة تعكس أنماط لغة، لا حقائق موثقة عن مرضى.' },
      { en: 'Speed of writing does not determine whether content is true.', ar: 'سرعة كتابة لا تحدد ما إذا محتوى صحيح.' },
      { en: 'Generated notes are editable; uneditability is not the issue.', ar: 'ملاحظات مولدة قابلة تحرير؛ عدم قابلية ليست قضية.' },
    ],
  },
  'q-L17-020-04': {
    vignette: { en: 'Dictation repeatedly inserts the wrong drug name into notes.', ar: 'إملاء يدخل مراراً اسم دواء خاطئاً بملاحظات.' },
    optionRationales: [
      { en: 'Silent correction leaves a recurring hazard for every future note.', ar: 'تصحيح صامت يترك خطراً متكرراً لكل ملاحظة مستقبلية.' },
      { en: 'Correct — correct, report recurring error, use different entry for that drug.', ar: 'صحيح — صحح، أبلغ خطأ متكرراً، استخدم إدخالاً مختلفاً لذلك دواء.' },
      { en: 'Omitting medication details creates dangerous gaps in clinical records.', ar: 'حذف تفاصيل أدوية يخلق فجوات خطيرة بسجلات سريرية.' },
      { en: 'Patients spelling drugs shifts system responsibility onto them unfairly.', ar: 'تهجئة مرضى أدوية تنقل مسؤولية نظام إليهم بغير عدل.' },
    ],
  },
  'q-L17-020-05': {
    vignette: { en: 'An ambient recorder is ready before a patient encounter.', ar: 'مسجل محيط جاهز قبل لقاء مريض.' },
    optionRationales: [
      { en: 'Recording first violates consent and trust with the patient.', ar: 'تسجيل أولاً ينتهك موافقة وثقة مع مريض نفسه.' },
      { en: 'Correct — obtain permission, explain recording and who sees it beforehand.', ar: 'صحيح — احصل إذناً، اشرح تسجيلاً ومن يراه مسبقاً.' },
      { en: 'Deleting afterwards does not cure recording without prior permission.', ar: 'حذف لاحقاً لا يعالج تسجيلاً دون إذن مسبق.' },
      { en: 'Unnoticed recording is covert surveillance, not ethical clinical documentation.', ar: 'تسجيل غير ملحوظ مراقبة سرية، لا توثيق سريري أخلاقي.' },
    ],
  },
  'q-L17-020-06': {
    vignette: { en: 'A summariser compresses a long admission into handover text.', ar: 'ملخص يضغط دخولاً طويلاً لنص تسليم.' },
    optionRationales: [
      { en: 'Excess detail is unlikely from compression; omission is risk.', ar: 'تفصيل زائد غير مرجح من ضغط؛ حذف هو خطر.' },
      { en: 'Correct — dropped nuance or recent changes create false completeness.', ar: 'صحيح — فارق دقيق أو تغييرات حديثة محذوفة تخلق اكتمالاً زائفاً.' },
      { en: 'Unfamiliar words are minor beside missing recent clinical changes.', ar: 'كلمات غير مألوفة بسيطة بجانب تغييرات سريرية حديثة مفقودة.' },
      { en: 'Wrong language would be obvious, unlike silently dropped nuance.', ar: 'لغة خاطئة ستكون واضحة، بخلاف فارق محذوف بصمت.' },
    ],
  },
  'q-L17-020-07': {
    vignette: { en: 'An AI-drafted note contains an error after signing.', ar: 'ملاحظة مصاغة بذكاء اصطناعي تحتوي خطأ بعد توقيع.' },
    optionRationales: [
      { en: 'Vendors do not sign clinical records or carry bedside accountability.', ar: 'موردون لا يوقعون سجلات سريرية ولا يحملون مساءلة سرير.' },
      { en: 'Correct — reviewing and signing clinician is accountable for accuracy.', ar: 'صحيح — سريري مراجع وموقع مسؤول عن دقة ملاحظة.' },
      { en: 'IT maintains systems; clinicians own signed clinical content accuracy.', ar: 'تقنية تصون أنظمة؛ سريريون يملكون دقة محتوى سريري موقع.' },
      { en: 'Patients never carry accountability for notes clinicians sign themselves.', ar: 'مرضى لا يحملون أبداً مساءلة ملاحظات يوقعها سريريون أنفسهم.' },
    ],
  },
  'q-L17-020-08': {
    vignette: { en: 'A nurse checks an AI note before signing it off.', ar: 'تفحص ممرضة ملاحظة ذكاء اصطناعي قبل توقيعها.' },
    optionRationales: [
      { en: 'Quick signing is exactly how automation bias causes errors.', ar: 'توقيع سريع هو كيف يسبب تحيز أتمتة أخطاء تماماً.' },
      { en: 'Correct — line-by-line comparison with observations and flowsheet counters bias.', ar: 'صحيح — مقارنة سطر بسطر بملاحظات وجدول تدفق تقاوم تحيزاً.' },
      { en: 'Speed increases trust without increasing verified accuracy of content.', ar: 'سرعة تزيد ثقة دون زيادة دقة محتوى موثقة.' },
      { en: 'Colleague signing transfers accountability improperly and hides verification gaps.', ar: 'توقيع زميل ينقل مساءلة بشكل غير سليم ويخفي فجوات تحقق.' },
    ],
  },
  'q-L17-020-09': {
    vignette: { en: 'A suggested diagnosis code conflicts with documented assessment findings.', ar: 'رمز تشخيص مقترح يتعارض نتائج تقييم موثقة.' },
    optionRationales: [
      { en: 'Training data does not outrank this patient\'s documented assessment.', ar: 'بيانات تدريب لا تفوق تقييم هذا مريض موثقاً.' },
      { en: 'Correct — reject or query suggestion; record must reflect clinical assessment.', ar: 'صحيح — ارفض أو استفسر اقتراحاً؛ سجل يجب عكس تقييم سريري.' },
      { en: 'Altering assessment to fit code falsifies the clinical record.', ar: 'تغيير تقييم ليناسب رمزاً يزيف سجلاً سريرياً كلياً.' },
      { en: 'Ignoring everything leaves inaccurate coding and record problems unresolved.', ar: 'تجاهل كل شيء يترك ترميزاً غير دقيق ومشاكل سجل دون حل.' },
    ],
  },
  'q-L17-020-10': {
    vignette: { en: 'Leaders claim benefits for AI documentation on the ward.', ar: 'قادة يدعون فوائد توثيق ذكاء اصطناعي بجناح.' },
    optionRationales: [
      { en: 'Judgement remains essential to verify drafts and assess patients.', ar: 'حكم يبقى أساسياً لتوثيق مسودات وتقييم مرضى فعلياً.' },
      { en: 'Correct — less typing returns attention to patients, with verification.', ar: 'صحيح — كتابة أقل تعيد انتباهاً لمرضى، مع تحقق لازم.' },
      { en: 'No tool guarantees complete, accurate notes without clinician verification.', ar: 'لا أداة تضمن ملاحظات كاملة دقيقة دون تحقق سريري.' },
      { en: 'Safe use requires training in verification, consent and escalation.', ar: 'استخدام آمن يتطلب تدريباً بتحقق وموافقة وتصعيد مخاطر.' },
    ],
  },
  'q-L17-020-11': {
    vignette: { en: 'Generated text denies pain while the patient grimaces visibly.', ar: 'نص مولد ينفي ألماً بينما يتجهم مريض بوضوح.' },
    optionRationales: [
      { en: 'System-generated falsehood does not outrank direct patient observation.', ar: 'كذب مولد نظام لا يفوق ملاحظة مريض مباشرة.' },
      { en: 'Correct — correct note to observed pain, assess and address it.', ar: 'صحيح — صحح ملاحظة لألم ملاحظ، قيّم وعالجه.' },
      { en: 'Contradictory entries confuse next shift and delay pain relief.', ar: 'إدخالات متناقضة تربك وردية تالية وتؤخر تخفيف ألم.' },
      { en: 'Patient confirmation is unnecessary when observation clearly contradicts text.', ar: 'تأكيد مريض غير لازم عندما تناقض ملاحظة نصاً بوضوح.' },
    ],
  },
  'q-L17-020-12': {
    vignette: { en: 'A nurse uses summarisation to prepare for patient handover.', ar: 'تستخدم ممرضة تلخيصاً للاستعداد لتسليم مريض.' },
    optionRationales: [
      { en: 'Verbal handover allows questions summaries alone cannot answer interactively.', ar: 'تسليم شفهي يتيح أسئلة لا تجيبها ملخصات وحدها تفاعلياً.' },
      { en: 'Correct — checked, completed draft summaries appropriately support handover preparation.', ar: 'صحيح — ملخصات مسودة مفحوصة مكتملة تدعم استعداد تسليم بشكل مناسب.' },
      { en: 'Escalation decisions require clinical assessment, not summarisation tool output.', ar: 'قرارات تصعيد تتطلب تقييماً سريرياً، لا مخرجات أداة تلخيص.' },
      { en: 'Unreviewed discharge plans risk omitting medicines, follow-up and warnings.', ar: 'خطط خروج غير مراجعة تخاطر حذف أدوية ومتابعة وتحذيرات.' },
    ],
  },
  // quiz-NV-L17-021 — Evaluating Digital Health Technologies
  'q-L17-021-01': {
    vignette: { en: 'A new app runs without crashing during initial testing.', ar: 'تطبيق جديد يعمل دون تعطل أثناء اختبار أولي.' },
    optionRationales: [
      { en: 'Crash-free running does assess technical reliability, narrowly defined here.', ar: 'تشغيل دون تعطل يقيّم موثوقية تقنية، بتعريف ضيق هنا.' },
      { en: 'Correct — benefit, usability and organisational impact remain unevaluated entirely.', ar: 'صحيح — فائدة وقابلية استخدام وأثر مؤسسي تبقى غير مقيمة كلياً.' },
      { en: 'Server uptime is part of technical reliability already checked.', ar: 'زمن تشغيل خادم جزء موثوقية تقنية مفحوصة فعلاً.' },
      { en: 'Versioning is technical housekeeping, not the missed evaluation dimension.', ar: 'إصدارات تدبير تقني، لا بعد تقييم فائت مهم.' },
    ],
  },
  'q-L17-021-02': {
    vignette: { en: 'Sites adopt a digital system in sequence over months.', ar: 'مواقع تتبنى نظاماً رقمياً بتسلسل عبر أشهر.' },
    optionRationales: [
      { en: 'Stepped wedge explicitly provides comparison through staggered rollout timing.', ar: 'إسفين متدرج يوفر صراحة مقارنة عبر توقيت طرح متدرج.' },
      { en: 'Correct — each site contributes control and intervention periods through sequencing.', ar: 'صحيح — كل موقع يساهم فترات شاهد وتدخل عبر تسلسل.' },
      { en: 'Data collection remains essential to compare periods and sites.', ar: 'جمع بيانات يبقى أساسياً لمقارنة فترات ومواقع مختلفة.' },
      { en: 'Design improves inference; it never guarantees positive results beforehand.', ar: 'تصميم يحسن استنتاجاً؛ لا يضمن أبداً نتائج إيجابية مسبقاً.' },
    ],
  },
  'q-L17-021-03': {
    vignette: { en: 'Outcomes improve after a system launch amid other changes.', ar: 'نتائج تتحسن بعد إطلاق نظام وسط تغييرات أخرى.' },
    optionRationales: [
      { en: 'Duration is not the main inferential weakness described here.', ar: 'مدة ليست ضعف استنتاج رئيسياً موصوفاً هنا أبداً.' },
      { en: 'Correct — concurrent changes can explain before-after differences without system effect.', ar: 'صحيح — تغييرات متزامنة قد تفسر فروق قبل-بعد دون أثر نظام.' },
      { en: 'Before-after studies commonly use numerical outcome measures throughout evaluation.', ar: 'دراسات قبل-بعد تستخدم عادة مقاييس نتائج رقمية بالتقييم.' },
      { en: 'Ethics needs vary; confounding is the central weakness here.', ar: 'احتياجات أخلاقيات تختلف؛ إرباك ضعف مركزي هنا تحديداً.' },
    ],
  },
  'q-L17-021-04': {
    vignette: { en: 'Barcode scanning changes medication-round workflow on the ward.', ar: 'مسح باركود يغير سير عمل جولة أدوية بجناح.' },
    optionRationales: [
      { en: 'Scanner colour has no plausible effect on medication safety.', ar: 'لون ماسح لا أثر معقولاً له بسلامة أدوية.' },
      { en: 'Correct — measure round time and workarounds like copied barcodes.', ar: 'صحيح — قس وقت جولة وحلولاً التفافية كباركود منسوخ.' },
      { en: 'Technology liking does not capture unintended workflow consequences directly.', ar: 'إعجاب تقنية لا يلتقط عواقب سير عمل غير مقصودة مباشرة.' },
      { en: 'Ward size alone does not reveal scanning workarounds occurring.', ar: 'حجم جناح وحده لا يكشف حلول مسح التفافية حاصلة.' },
    ],
  },
  'q-L17-021-05': {
    vignette: { en: 'A contract for a digital tool is being negotiated.', ar: 'عقد أداة رقمية يُتفاوض عليه حالياً.' },
    optionRationales: [
      { en: 'Shift usage can only be measured after actual go-live.', ar: 'استخدام وردية لا يقاس إلا بعد تشغيل فعلي.' },
      { en: 'Correct — data ownership and contract-end fate belong in procurement.', ar: 'صحيح — ملكية بيانات ومصير نهاية عقد يخصان شراءً.' },
      { en: 'Later incident rates cannot be known during procurement negotiation.', ar: 'معدلات حوادث لاحقة لا تُعرف أثناء تفاوض شراء.' },
      { en: 'Ignored alerts emerge only after staff use the system.', ar: 'تنبيهات مهملة تظهر فقط بعد استخدام طاقم نظاماً.' },
    ],
  },
  'q-L17-021-06': {
    vignette: { en: 'Representative nurses test a device before ward launch.', ar: 'ممرضات ممثلات يختبرن جهازاً قبل إطلاق جناح.' },
    optionRationales: [
      { en: 'Usability testing complements, never replaces, clinical benefit evaluation studies.', ar: 'اختبار قابلية استخدام يكمل، لا يستبدل، دراسات تقييم فائدة سريرية.' },
      { en: 'Correct — representative users reveal interaction problems before practice errors.', ar: 'صحيح — مستخدمون ممثلون يكشفون مشاكل تفاعل قبل أخطاء ممارسة.' },
      { en: 'Easy interaction does not prove patients clinically benefit overall.', ar: 'تفاعل سهل لا يثبت استفادة مرضى سريرياً إجمالاً.' },
      { en: 'Software interfaces need usability testing as much as hardware.', ar: 'واجهات برامج تحتاج اختبار قابلية كأجهزة تماماً هنا.' },
    ],
  },
  'q-L17-021-07': {
    vignette: { en: 'Digital triage helps smartphone users but excludes others.', ar: 'فرز رقمي يساعد مستخدمي هواتف ذكية ويستبعد آخرين.' },
    optionRationales: [
      { en: 'Excluding non-smartphone patients prevents calling it complete success honestly.', ar: 'استبعاد مرضى بلا هواتف ذكية يمنع تسميته نجاحاً كاملاً بصدق.' },
      { en: 'Correct — benefit plus equity risk requires a non-digital pathway.', ar: 'صحيح — فائدة مع خطر مساواة تتطلب مساراً غير رقمي.' },
      { en: 'Waiting times matter, alongside who can access the service.', ar: 'أوقات انتظار تهم، بجانب من يستطيع وصول خدمة.' },
      { en: 'Providing phones is impractical and ignores skills, connectivity, confidence.', ar: 'توفير هواتف غير عملي ويتجاهل مهارات واتصالاً وثقة رقمية.' },
    ],
  },
  'q-L17-021-08': {
    vignette: { en: 'An electronic sepsis screen is evaluated after implementation.', ar: 'فحص إنتان إلكتروني يُقيَّم بعد تنفيذ.' },
    optionRationales: [
      { en: 'Mortality is a patient outcome, not screening process delivery.', ar: 'وفيات نتيجة مريض، لا تسليم عملية فحص نفسها.' },
      { en: 'Correct — proportion screened promptly measures process delivery directly here.', ar: 'صحيح — نسبة مفحوصين بسرعة تقيس تسليم عملية مباشرة هنا.' },
      { en: 'Length of stay is an outcome influenced by many factors.', ar: 'مدة إقامة نتيجة تتأثر بعوامل كثيرة مختلفة لاحقة.' },
      { en: 'Readmission is a later outcome, not screening process performance.', ar: 'إعادة دخول نتيجة لاحقة، لا أداء عملية فحص.' },
    ],
  },
  'q-L17-021-09': {
    vignette: { en: 'A tool spreads beyond its original controlled study setting.', ar: 'أداة تنتشر أبعد من بيئة دراستها المضبوطة الأصلية.' },
    optionRationales: [
      { en: 'Billing requirements do not explain clinical real-world monitoring need.', ar: 'متطلبات فوترة لا تفسر حاجة مراقبة سريرية واقعية.' },
      { en: 'Correct — controlled benefits may fade with different staff and patients.', ar: 'صحيح — فوائد مضبوطة قد تخبو مع طاقم ومرضى مختلفين.' },
      { en: 'Monitoring complements initial evaluation; skipping it invites undetected harm.', ar: 'مراقبة تكمل تقييماً أولياً؛ تخطيه يدعو ضرراً غير مكتشف.' },
      { en: 'Training needs persist and may grow as use spreads.', ar: 'احتياجات تدريب تصمد وقد تنمو مع انتشار استخدام.' },
    ],
  },
  'q-L17-021-10': {
    vignette: { en: 'A documentation device is tested on night-shift nurses.', ar: 'جهاز توثيق يُختبر على ممرضات وردية ليل.' },
    optionRationales: [
      { en: 'Device cost is procurement, not human-factors interaction performance.', ar: 'تكلفة جهاز شراء، لا أداء تفاعل عوامل بشرية.' },
      { en: 'Correct — tired night nurses completing tasks error-free is human factors.', ar: 'صحيح — ممرضات ليل متعبات يكملن مهام دون خطأ عوامل بشرية.' },
      { en: 'Warranty terms do not describe user-task-environment interaction safety.', ar: 'شروط ضمان لا تصف سلامة تفاعل مستخدم-مهمة-بيئة أبداً.' },
      { en: 'Device count is inventory, not usability under fatigue conditions.', ar: 'عدد أجهزة مخزون، لا قابلية استخدام تحت إجهاد.' },
    ],
  },
  'q-L17-021-11': {
    vignette: { en: 'Years pass with no demonstrable benefit from a tool.', ar: 'سنوات تمر دون فائدة قابلة إثبات من أداة.' },
    optionRationales: [
      { en: 'Contract existence never justifies indefinite ineffective clinical tool use.', ar: 'وجود عقد لا يبرر أبداً استخدام أداة سريرية غير فعالة لأجل غير مسمى.' },
      { en: 'Correct — review evidence, then modify, replace or decommission it.', ar: 'صحيح — راجع دليلاً، ثم عدّل أو استبدل أو أوقفها.' },
      { en: 'Blaming staff avoids examining tool value and workflow fit.', ar: 'لوم طاقم يتجنب فحص قيمة أداة وملاءمة سير عمل.' },
      { en: 'Newer versions may repeat the same unproven benefit problem.', ar: 'نسخ أحدث قد تكرر مشكلة فائدة غير مثبتة نفسها.' },
    ],
  },
  'q-L17-021-12': {
    vignette: { en: 'A smart infusion pump is evaluated after ward adoption.', ar: 'مضخة تسريب ذكية تُقيَّم بعد تبني جناح.' },
    optionRationales: [
      { en: 'Price alone ignores safety, workflow and usability outcomes entirely.', ar: 'سعر وحده يتجاهل نتائج سلامة وسير عمل وقابلية كلياً.' },
      { en: 'Correct — errors, overrides, programming time and usability evaluate pumps comprehensively.', ar: 'صحيح — أخطاء وتجاوزات ووقت برمجة وقابلية تقيم مضخات شاملاً.' },
      { en: 'Purchase counts measure procurement volume, not clinical pump performance.', ar: 'أعداد شراء تقيس حجم شراء، لا أداء مضخة سريرياً.' },
      { en: 'Colour and weight are trivial beside dosing safety performance.', ar: 'لون ووزن تافهان بجانب أداء سلامة جرعات.' },
    ],
  },
  // quiz-NV-L17-022 — Barcode Medication Administration and Smart Pumps
  'q-L17-022-01': {
    vignette: { en: 'Barcode scanning checks administration against the medication record.', ar: 'مسح باركود يفحص إعطاء مقابل سجل أدوية.' },
    optionRationales: [
      { en: 'Dose decisions belong to prescribers; scanning only verifies matching.', ar: 'قرارات جرعة تخص واصفين؛ مسح يتحقق مطابقة فقط.' },
      { en: 'Correct — scanning matches patient, drug, dose, route and time.', ar: 'صحيح — مسح يطابق مريضاً ودواء وجرعة وطريقاً ووقتاً.' },
      { en: 'Swallowing assessment requires clinical observation, not barcode matching technology.', ar: 'تقييم بلع يتطلب ملاحظة سريرية، لا تقنية مطابقة باركود.' },
      { en: 'Indication review is clinical judgement beyond barcode data matching.', ar: 'مراجعة استطباب حكم سريري أبعد من مطابقة بيانات باركود.' },
    ],
  },
  'q-L17-022-02': {
    vignette: { en: 'A copied patient barcode sits inside the medication drawer.', ar: 'باركود مريض منسوخ داخل درج أدوية.' },
    optionRationales: [
      { en: 'Paper waste is trivial beside defeated bedside identity checking.', ar: 'هدر ورق تافه بجانب هزيمة فحص هوية سرير.' },
      { en: 'Correct — copied barcodes defeat identity checks and falsely document correctness.', ar: 'صحيح — باركود منسوخ يهزم فحوص هوية ويوثق صحة زوراً.' },
      { en: 'Speed is not the safety problem; wrong-patient documentation is.', ar: 'سرعة ليست مشكلة سلامة؛ توثيق مريض خاطئ هو.' },
      { en: 'Scanner damage is unrelated to this dangerous workaround practice.', ar: 'ضرر ماسح لا علاقة له بممارسة التفافية خطيرة هذه.' },
    ],
  },
  'q-L17-022-03': {
    vignette: { en: 'A programmed value exceeds a pump hard dose limit.', ar: 'قيمة مبرمجة تتجاوز حد جرعة صارماً بمضخة.' },
    optionRationales: [
      { en: 'Logging with warning describes a soft limit, not hard.', ar: 'تسجيل مع تحذير يصف حداً ليناً، لا صارماً.' },
      { en: 'Correct — hard limits block programming beyond the set boundary.', ar: 'صحيح — حدود صارمة تحظر برمجة أبعد من حد موضوع.' },
      { en: 'Pumps block entry; they do not silently reduce prescribed doses.', ar: 'مضخات تحظر إدخالاً؛ لا تقلل بصمت جرعات موصوفة.' },
      { en: 'Pharmacy notification is not the hard-limit pump behaviour.', ar: 'إبلاغ صيدلية ليس سلوك مضخة حد صارم هنا.' },
    ],
  },
  'q-L17-022-04': {
    vignette: { en: 'Stock concentration changes but pump library limits stay old.', ar: 'تركيز مخزون يتغير لكن حدود مكتبة مضخة تبقى قديمة.' },
    optionRationales: [
      { en: 'Outdated libraries still power on; their limits mislead dangerously.', ar: 'مكتبات قديمة تشتغل؛ حدودها تضلل بخطر شديد هنا.' },
      { en: 'Correct — mismatched limits let dangerous doses pass as normal.', ar: 'صحيح — حدود غير مطابقة تتيح جرعات خطيرة تمر كطبيعية.' },
      { en: 'Infusion speed follows programming, not library age itself directly.', ar: 'سرعة تسريب تتبع برمجة، لا عمر مكتبة نفسه مباشرة.' },
      { en: 'Battery drain is unrelated to outdated drug-library limit risk.', ar: 'استنزاف بطارية لا علاقة له بخطر حدود مكتبة قديمة.' },
    ],
  },
  'q-L17-022-05': {
    vignette: { en: 'A pump alert fires and its reason is unclear.', ar: 'تنبيه مضخة ينطلق وسببه غير واضح.' },
    optionRationales: [
      { en: 'Immediate override bypasses a warning meant to prevent harm.', ar: 'تجاوز فوري يتجاوز تحذيراً مقصوداً لمنع ضرر سريري.' },
      { en: 'Correct — stop, read fully, resolve or escalate, document overrides.', ar: 'صحيح — توقف، اقرأ كلياً، حل أو صعّد، وثق تجاوزات.' },
      { en: 'Restarting hides the alert without resolving its underlying cause.', ar: 'إعادة تشغيل تخفي تنبيهاً دون حل سببه الأساسي.' },
      { en: 'Another nurse overriding transfers the same unresolved risk onward.', ar: 'تجاوز ممرضة أخرى ينقل خطراً غير محلول نفسه.' },
    ],
  },
  'q-L17-022-06': {
    vignette: { en: 'Pump programming transfers automatically from the electronic record.', ar: 'برمجة مضخة تنتقل تلقائياً من سجل إلكتروني.' },
    optionRationales: [
      { en: 'Wristband identity errors need barcode patient matching, not auto-programming.', ar: 'أخطاء هوية سوار تحتاج مطابقة باركود مريض، لا برمجة تلقائية.' },
      { en: 'Correct — auto-programming reduces manual rate and concentration keystroke errors.', ar: 'صحيح — برمجة تلقائية تقلل أخطاء إدخال يدوي لمعدل وتركيز.' },
      { en: 'Expiry checking remains a human medication preparation responsibility always.', ar: 'فحص انتهاء يبقى مسؤولية تحضير دواء بشرية دائماً.' },
      { en: 'Line-site selection is clinical assessment auto-programming cannot perform.', ar: 'اختيار موقع خط تقييم سريري لا تؤديه برمجة تلقائية.' },
    ],
  },
  'q-L17-022-07': {
    vignette: { en: 'A patient\'s wristband is missing during medication round.', ar: 'سوار معصم مريض مفقود أثناء جولة أدوية.' },
    optionRationales: [
      { en: 'Giving first removes the identity check scanning exists for.', ar: 'إعطاء أولاً يزيل فحص هوية وُجد مسح لأجله.' },
      { en: 'Correct — replace band correctly, verify identity, scan, then administer.', ar: 'صحيح — استبدل سواراً صحيحاً، تحقق هوية، امسح، ثم أعطِ.' },
      { en: 'Another patient\'s band guarantees wrong-patient documentation and possible harm.', ar: 'سوار مريض آخر يضمن توثيق مريض خاطئ وضرراً محتملاً.' },
      { en: 'Skipping all shift doses harms through omission without solving identity.', ar: 'تخطي جرعات وردية كلها يضر بحذف دون حل هوية.' },
    ],
  },
  'q-L17-022-08': {
    vignette: { en: 'Nurses frequently override one particular smart-pump alert.', ar: 'ممرضات يتجاوزن غالباً تنبيه مضخة ذكية معيناً.' },
    optionRationales: [
      { en: 'Carelessness assumption ignores alert design and clinical fit problems.', ar: 'افتراض إهمال يتجاهل مشاكل تصميم تنبيه وملاءمة سريرية.' },
      { en: 'Correct — threshold or library entry likely misfits practice; review it.', ar: 'صحيح — عتبة أو إدخال مكتبة غالباً لا يناسب ممارسة؛ راجعه.' },
      { en: 'Frequent overrides alone do not prove pump hardware failure.', ar: 'تجاوزات متكررة وحدها لا تثبت فشل عتاد مضخة.' },
      { en: 'Library size does not explain one alert\'s poor fit.', ar: 'حجم مكتبة لا يفسر ملاءمة تنبيه واحد ضعيفة.' },
    ],
  },
  'q-L17-022-09': {
    vignette: { en: 'Infusions are checked during bedside shift handover.', ar: 'تسريبات تُفحص أثناء تسليم وردية عند سرير.' },
    optionRationales: [
      { en: 'Line colour cannot confirm drug, rate, line or site.', ar: 'لون خط لا يؤكد دواء أو معدلاً أو خطاً أو موقعاً.' },
      { en: 'Correct — verify intended drug, rate, line and site together.', ar: 'صحيح — تحقق دواء مقصوداً ومعدلاً وخطاً وموقعاً معاً.' },
      { en: 'Serial numbers identify equipment, not safe infusion delivery currently.', ar: 'أرقام تسلسلية تعرف معدات، لا تسليم تسريب آمناً حالياً.' },
      { en: 'Pump counts say nothing about this patient\'s infusion safety.', ar: 'أعداد مضخات لا تقول شيئاً عن سلامة تسريب هذا مريض.' },
    ],
  },
  'q-L17-022-10': {
    vignette: { en: 'A common package barcode never scans during medication rounds.', ar: 'باركود عبوة شائعة لا يمسح أبداً أثناء جولات أدوية.' },
    optionRationales: [
      { en: 'Charging scanners is routine maintenance, not a systemic hazard.', ar: 'شحن ماسحات صيانة روتينية، لا خطر نظامي يستوجب إبلاغاً.' },
      { en: 'Correct — repeated forced bypasses signal a system problem to report.', ar: 'صحيح — تجاوزات قسرية متكررة تشير مشكلة نظام للإبلاغ.' },
      { en: 'Pump weight is ergonomic inconvenience, not repeated safety bypass.', ar: 'وزن مضخة إزعاج مريح، لا تجاوز سلامة متكرر.' },
      { en: 'Brief loading delays do not force unsafe workarounds routinely.', ar: 'تأخيرات تحميل قصيرة لا تفرض حلولاً التفافية غير آمنة روتينياً.' },
    ],
  },
  'q-L17-022-11': {
    vignette: { en: 'A medication scan succeeds at the patient\'s bedside.', ar: 'مسح دواء ينجح عند سرير مريض.' },
    optionRationales: [
      { en: 'Matching data does not guarantee appropriateness for current condition.', ar: 'مطابقة بيانات لا تضمن ملاءمة لحالة حالية أبداً.' },
      { en: 'Correct — scan confirms matching; nurse still judges appropriateness and timing.', ar: 'صحيح — مسح يؤكد مطابقة؛ ممرضة ما زالت تحكم ملاءمة وتوقيتاً.' },
      { en: 'Allergy checking remains essential clinical responsibility despite successful scanning.', ar: 'فحص حساسية يبقى مسؤولية سريرية أساسية رغم مسح ناجح.' },
      { en: 'Policy-required second checks are not removed by barcode scanning.', ar: 'فحوص ثانية لازمة بسياسة لا تزيلها مسح باركود.' },
    ],
  },
  'q-L17-022-12': {
    vignette: { en: 'A nurse overrides a soft pump limit for a patient.', ar: 'تتجاوز ممرضة حد مضخة ليناً لمريض.' },
    optionRationales: [
      { en: 'Passwords authenticate users; they are not why reasons matter.', ar: 'كلمات مرور توثق مستخدمين؛ ليست سبب أهمية أسباب.' },
      { en: 'Correct — exceeding standard limits needs visible reasoning for team review.', ar: 'صحيح — تجاوز حدود قياسية يحتاج منطقاً مرئياً لمراجعة فريق.' },
      { en: 'Documentation does not itself change the infusion rate programmed.', ar: 'توثيق لا يغير بنفسه معدل تسريب مبرمجاً أبداً.' },
      { en: 'Pharmacy alerts are separate from documenting override reasoning clearly.', ar: 'تنبيهات صيدلية منفصلة عن توثيق منطق تجاوز بوضوح.' },
    ],
  },
  // quiz-NV-L17-023 — Using Data Dashboards for Clinical Decisions
  'q-L17-023-01': {
    vignette: { en: 'Two units compare monthly fall counts on a dashboard.', ar: 'وحدتان تقارنان أعداد سقوط شهرية بلوحة بيانات.' },
    optionRationales: [
      { en: 'Colour schemes do not make fall counts comparable between units.', ar: 'أنظمة ألوان لا تجعل أعداد سقوط قابلة مقارنة بين وحدات.' },
      { en: 'Correct — denominators like patient-days make rates fairly comparable.', ar: 'صحيح — مقامات كأيام مرضى تجعل معدلات قابلة مقارنة بعدل.' },
      { en: 'Software age does not adjust for different patient volumes.', ar: 'عمر برنامج لا يعدل أحجام مرضى مختلفة بين وحدات.' },
      { en: 'Staff numbers alone are not the exposure denominator needed.', ar: 'أعداد طاقم وحدها ليست مقام تعرض لازماً هنا.' },
    ],
  },
  'q-L17-023-02': {
    vignette: { en: 'Leaders ask whether fall rates truly changed over time.', ar: 'قادة يسألون ما إذا تغيرت معدلات سقوط حقاً عبر زمن.' },
    optionRationales: [
      { en: 'One monthly percentage hides trend, variation and seasonal patterns.', ar: 'نسبة شهرية واحدة تخفي اتجاهاً وتبايناً وأنماطاً موسمية.' },
      { en: 'Correct — run or control charts over time reveal genuine change.', ar: 'صحيح — مخططات تشغيل أو تحكم عبر زمن تكشف تغييراً حقيقياً.' },
      { en: 'Pie charts show proportions, not change over time at all.', ar: 'مخططات دائرية تظهر نسباً، لا تغييراً عبر زمن إطلاقاً.' },
      { en: 'Highest yearly value is an extreme, not trend evidence.', ar: 'أعلى قيمة سنوية تطرف، لا دليل اتجاه عام.' },
    ],
  },
  'q-L17-023-03': {
    vignette: { en: 'Pressure injuries spike suddenly within a single week.', ar: 'إصابات ضغط ترتفع فجأة داخل أسبوع واحد.' },
    optionRationales: [
      { en: 'Blaming shifts assumes cause before checking data validity first.', ar: 'لوم ورديات يفترض سبباً قبل فحص صلاحية بيانات أولاً.' },
      { en: 'Correct — check reporting rules, assessors and interfaces for data changes.', ar: 'صحيح — افحص قواعد إبلاغ ومقيمين وواجهات لتغييرات بيانات.' },
      { en: 'Removing measures hides possible harm instead of investigating it.', ar: 'إزالة مقاييس تخفي ضرراً محتملاً بدلاً من تحقيقه.' },
      { en: 'Buying mattresses before verifying data wastes resources on artefacts.', ar: 'شراء مراتب قبل توثيق بيانات يهدر موارد على مصنوعات.' },
    ],
  },
  'q-L17-023-04': {
    vignette: { en: 'Dashboard design aims to improve rather than shame teams.', ar: 'تصميم لوحة يهدف تحسيناً بدلاً من إخجال فرق.' },
    optionRationales: [
      { en: 'Public individual ranking breeds defensiveness, gaming and concealment behaviours.', ar: 'ترتيب فردي علني يولد دفاعية وتلاعباً وسلوكيات إخفاء.' },
      { en: 'Correct — own-team data, clear target and trend support improvement.', ar: 'صحيح — بيانات فريق ذاتي وهدف واضح واتجاه تدعم تحسيناً.' },
      { en: 'Best-unit-only display hides variation teams need to learn from.', ar: 'عرض أفضل وحدة فقط يخفي تبايناً تحتاجه فرق للتعلم.' },
      { en: 'Hidden denominators make performance impossible to interpret fairly at all.', ar: 'مقامات مخفية تجعل أداء مستحيل تفسير بعدل إطلاقاً.' },
    ],
  },
  'q-L17-023-05': {
    vignette: { en: 'Pain-score documentation reaches perfection; analgesia use stays flat.', ar: 'توثيق درجات ألم يصل كمالاً؛ استخدام مسكنات يبقى ثابتاً.' },
    optionRationales: [
      { en: 'Perfect documentation does not mean pain itself was eliminated.', ar: 'توثيق كامل لا يعني ألماً نفسه أُزيل فعلاً.' },
      { en: 'Correct — scores may be documented without acting on pain.', ar: 'صحيح — درجات قد توثق دون تصرف على ألم.' },
      { en: 'Dashboard may accurately reveal gaming rather than being broken.', ar: 'لوحة قد تكشف تلاعباً بدقة بدلاً من كونها معطلة.' },
      { en: 'Unchanged analgesia beside recorded pain suggests unmet need, not unnecessity.', ar: 'مسكنات ثابتة بجانب ألم مسجل تقترح حاجة غير ملباة، لا عدم لزوم.' },
    ],
  },
  'q-L17-023-06': {
    vignette: { en: 'Quality rates appear beside a data-completeness indicator.', ar: 'معدلات جودة تظهر بجانب مؤشر اكتمال بيانات.' },
    optionRationales: [
      { en: 'Colourfulness is cosmetic; completeness guards against misleading performance rates.', ar: 'تلون تجميلي؛ اكتمال يحمي من معدلات أداء مضللة.' },
      { en: 'Correct — missing data shrink denominators and flatter apparent performance.', ar: 'صحيح — بيانات مفقودة تقلص مقامات وتجمل أداء ظاهرياً.' },
      { en: 'Legal requirement is not the measurement reason completeness matters.', ar: 'متطلب قانوني ليس سبب قياس أهمية اكتمال بيانات.' },
      { en: 'Indicator count does not improve interpretation of missing data.', ar: 'عدد مؤشرات لا يحسن تفسير بيانات مفقودة أبداً.' },
    ],
  },
  'q-L17-023-07': {
    vignette: { en: 'Thirty indicators crowd one dashboard screen for the huddle.', ar: 'ثلاثون مؤشراً يزدحم شاشة لوحة واحدة لاجتماع.' },
    optionRationales: [
      { en: 'Monitor count is not why crowded indicators fail decisions.', ar: 'عدد شاشات ليس سبب فشل مؤشرات مزدحمة بقرارات.' },
      { en: 'Correct — when everything stands out, nothing drives a decision.', ar: 'صحيح — عندما يبرز كل شيء، لا شيء يقود قراراً.' },
      { en: 'Network speed is technical, not attention and prioritisation failure.', ar: 'سرعة شبكة تقنية، لا فشل انتباه وتحديد أولويات.' },
      { en: 'Licence cost does not explain indicators being ignored clinically.', ar: 'تكلفة ترخيص لا تفسر تجاهل مؤشرات سريرياً أبداً.' },
    ],
  },
  'q-L17-023-08': {
    vignette: { en: 'Patient names and risk scores display in a public corridor.', ar: 'أسماء مرضى ودرجات خطر تعرض بممر عام.' },
    optionRationales: [
      { en: 'Staff convenience never justifies public disclosure of identifiable data.', ar: 'راحة طاقم لا تبرر أبداً كشفاً علنياً لبيانات معرفة.' },
      { en: 'Correct — remove public identifiers; restrict patient views to authorised access.', ar: 'صحيح — أزل معرفات علنية؛ قيد عروض مرضى لوصول مخول.' },
      { en: 'Dimming screens still leaves identifiable data publicly readable nearby.', ar: 'تعتيم شاشات يترك بيانات معرفة مقروءة علناً قريباً.' },
      { en: 'Slight relocation does not fix public identifiability or access control.', ar: 'نقل بسيط لا يصلح قابلية تعريف علنية أو تحكم وصول.' },
    ],
  },
  'q-L17-023-09': {
    vignette: { en: 'A daily huddle reviews dashboard measures with the team.', ar: 'اجتماع يومي يراجع مقاييس لوحة مع فريق.' },
    optionRationales: [
      { en: 'Reviewing everything daily overwhelms attention and produces no actions.', ar: 'مراجعة كل شيء يومياً تغمر انتباهاً ولا تنتج إجراءات.' },
      { en: 'Correct — short fixed measures, change discussion, one owned action works.', ar: 'صحيح — مقاييس قصيرة ثابتة ونقاش تغيير وإجراء مملوك واحد يعمل.' },
      { en: 'Hour-long huddles drain clinical time without improving focus proportionately.', ar: 'اجتماعات ساعة تستنزف وقتاً سريرياً دون تحسين تركيز متناسب.' },
      { en: 'Manager-only speaking silences frontline knowledge needed for improvement actions.', ar: 'كلام مديرين فقط يسكت معرفة خط أمامي لازمة لإجراءات تحسين.' },
    ],
  },
  'q-L17-023-10': {
    vignette: { en: 'A project shortens hospital stay for discharged patients.', ar: 'مشروع يقصر إقامة مستشفى لمرضى خارجين.' },
    optionRationales: [
      { en: 'Length of stay is the target measure, not balancing.', ar: 'مدة إقامة مقياس هدف، لا مقياس موازنة أبداً.' },
      { en: 'Correct — readmissions detect harm from discharging patients too early.', ar: 'صحيح — إعادة دخول تكشف ضرر إخراج مرضى مبكراً جداً.' },
      { en: 'Discharge counts track throughput, not unintended harm after leaving.', ar: 'أعداد خروج تتبع إنتاجية، لا ضرراً غير مقصود بعد مغادرة.' },
      { en: 'Bed occupancy reflects demand and flow, not discharge harm.', ar: 'إشغال أسرة يعكس طلباً وتدفقاً، لا ضرر خروج.' },
    ],
  },
  'q-L17-023-11': {
    vignette: { en: 'Catheter-day counts include patients whose catheters were removed.', ar: 'أعداد أيام قسطرة تشمل مرضى أزيلت قسطراتهم.' },
    optionRationales: [
      { en: 'Ignoring definition errors lets wrong data drive clinical decisions.', ar: 'تجاهل أخطاء تعريف يتيح بيانات خاطئة تقود قرارات سريرية.' },
      { en: 'Correct — report definition error so measure is corrected before decisions.', ar: 'صحيح — أبلغ خطأ تعريف ليصحح مقياس قبل قرارات.' },
      { en: 'Manual number changes falsify data without fixing source definition.', ar: 'تغييرات أرقام يدوية تزيف بيانات دون إصلاح تعريف مصدر.' },
      { en: 'Abandoning dashboard loses useful measures over one correctable definition.', ar: 'هجر لوحة يفقد مقاييس مفيدة بسبب تعريف قابل تصحيح.' },
    ],
  },
  'q-L17-023-12': {
    vignette: { en: 'A patient-level dashboard lists individuals against a safety rule.', ar: 'لوحة مستوى مريض تسرد أفراداً مقابل قاعدة سلامة.' },
    optionRationales: [
      { en: 'Aggregate rates describe populations, not patient-level dashboard lists.', ar: 'معدلات مجمعة تصف سكاناً، لا قوائم لوحة مستوى مريض.' },
      { en: 'Correct — individual lists prompt clinical review, never replace it.', ar: 'صحيح — قوائم فردية تحفز مراجعة سريرية، لا تستبدلها أبداً.' },
      { en: 'Finance-only framing ignores bedside safety and handover uses.', ar: 'تأطير مالي فقط يتجاهل استخدامات سلامة سرير وتسليم.' },
      { en: 'Handover is a prime use for patient-level safety lists.', ar: 'تسليم استخدام رئيسي لقوائم سلامة مستوى مريض هنا.' },
    ],
  },
  // quiz-NV-L17-024 — Principles of Teaching and Learning in Nursing
  'q-L17-024-01': {
    vignette: { en: 'Experienced ward nurses attend a clinical teaching session.', ar: 'ممرضات جناح خبيرات يحضرن جلسة تعليم سريري.' },
    optionRationales: [
      { en: 'Long syllabus lectures ignore adult experience and immediate practice needs.', ar: 'محاضرات منهج طويلة تتجاهل خبرة بالغين واحتياجات ممارسة فورية.' },
      { en: 'Correct — problem-centred teaching builds on adults\' existing clinical experience.', ar: 'صحيح — تعليم متمحور مشكلة يبني على خبرة سريرية موجودة لبالغين.' },
      { en: 'Definition memorisation without context rarely transfers to bedside decisions.', ar: 'حفظ تعريفات دون سياق نادراً ينتقل لقرارات سرير.' },
      { en: 'Testing without teaching measures gaps without helping close them.', ar: 'اختبار دون تعليم يقيس فجوات دون مساعدة إغلاقها.' },
    ],
  },
  'q-L17-024-02': {
    vignette: { en: 'A colleague practises urinary catheter insertion under supervision.', ar: 'زميلة تتدرب إدخال قسطرة بولية تحت إشراف.' },
    optionRationales: [
      { en: 'Knowledge matters, but hands-on insertion performance is primary domain.', ar: 'معرفة تهم، لكن أداء إدخال عملي مجال رئيسي.' },
      { en: 'Correct — catheter insertion is a psychomotor skill performance domain.', ar: 'صحيح — إدخال قسطرة مجال أداء مهارة حركية نفسية.' },
      { en: 'Attitudes support care but are not insertion skill itself.', ar: 'اتجاهات تدعم رعاية لكن ليست مهارة إدخال نفسها.' },
      { en: 'Financial domain has no place in learning-domain classification here.', ar: 'مجال مالي لا مكان له بتصنيف مجالات تعلم هنا.' },
    ],
  },
  'q-L17-024-03': {
    vignette: { en: 'Educators assess whether learners value compassionate professional behaviour.', ar: 'معلمون يقيّمون ما إذا قدر متعلمون سلوكاً مهنياً رحيماً.' },
    optionRationales: [
      { en: 'Values tests measure stated knowledge, not enacted professional attitudes.', ar: 'اختبارات قيم تقيس معرفة مصرحة، لا اتجاهات مهنية ممارسة.' },
      { en: 'Correct — observed behaviour and reflection over time assess affective learning.', ar: 'صحيح — سلوك ملاحظ وتأمل عبر زمن يقيّمان تعلماً وجدانياً.' },
      { en: 'Procedure checklists assess psychomotor skill, not professional values enacted.', ar: 'قوائم إجراءات تقيّم مهارة حركية، لا قيماً مهنية ممارسة.' },
      { en: 'Policies read count exposure, not attitudes or behaviour change.', ar: 'سياسات مقروءة تعد تعرضاً، لا اتجاهات أو تغيير سلوك.' },
    ],
  },
  'q-L17-024-04': {
    vignette: { en: 'Deliberate practice is planned for a struggling learner.', ar: 'ممارسة متعمدة مخططة لمتعلم يعاني.' },
    optionRationales: [
      { en: 'Specific session goals are a required deliberate-practice element indeed.', ar: 'أهداف جلسة محددة عنصر ممارسة متعمدة لازم فعلاً.' },
      { en: 'Immediate feedback is essential to correct performance during practice.', ar: 'تغذية راجعة فورية أساسية لتصحيح أداء أثناء ممارسة.' },
      { en: 'Edge-of-ability repetition stretches skill beyond current comfortable performance.', ar: 'تكرار حافة قدرة يمد مهارة أبعد من أداء مريح حالي.' },
      { en: 'Correct — practising only mastered tasks is not deliberate practice.', ar: 'صحيح — ممارسة مهام متقنة فقط ليست ممارسة متعمدة أبداً.' },
    ],
  },
  'q-L17-024-05': {
    vignette: { en: 'An educator writes objectives for hand-hygiene teaching.', ar: 'معلمة تكتب أهدافاً لتعليم نظافة يدين.' },
    optionRationales: [
      { en: 'Understand is unobservable and unmeasurable as a learning objective.', ar: 'فهم غير قابل ملاحظة وقياس كهدف تعلم واضح.' },
      { en: 'Appreciate is an internal state assessors cannot directly observe.', ar: 'تقدير حالة داخلية لا يلاحظها مقيمون مباشرة أبداً.' },
      { en: 'Correct — observable performance, conditions and occasions make objective measurable.', ar: 'صحيح — أداء قابل ملاحظة وشروط ومناسبات تجعل هدفاً قابل قياس.' },
      { en: 'Know about is vague and cannot be assessed reliably.', ar: 'معرفة عن غامضة ولا يمكن تقييمها بموثوقية كافية.' },
    ],
  },
  'q-L17-024-06': {
    vignette: { en: 'A learner copies a preceptor\'s demonstrated dressing technique.', ar: 'متعلم ينسخ تقنية ضماد عرضها مشرف.' },
    optionRationales: [
      { en: 'Correct — modelling a demonstration and copying it is social learning.', ar: 'صحيح — نمذجة عرض ونسخه تعلم اجتماعي بطبيعته الواضحة.' },
      { en: 'No punishment is involved in demonstration and imitation learning.', ar: 'لا عقاب مشاركاً بتعليم عرض وتقليد هنا أبداً.' },
      { en: 'Cognitive load may matter, but modelling is direct mechanism.', ar: 'حمل معرفي قد يهم، لكن نمذجة آلية مباشرة.' },
      { en: 'Solo copying a model is not constructivist group work.', ar: 'نسخ نموذج منفرداً ليس عمل مجموعة بنائياً أبداً.' },
    ],
  },
  'q-L17-024-07': {
    vignette: { en: 'Practice sessions spread across several days for learners.', ar: 'جلسات ممارسة تنتشر عبر أيام عدة لمتعلمين.' },
    optionRationales: [
      { en: 'Cost is not why spacing produces durable learning gains.', ar: 'تكلفة ليست سبب إنتاج تباعد مكاسب تعلم دائمة.' },
      { en: 'Correct — spaced retrieval and consolidation produce more durable learning.', ar: 'صحيح — استرجاع متباعد وتثبيت ينتجان تعلماً أكثر ديمومة.' },
      { en: 'Feedback remains important in spaced practice for correcting errors.', ar: 'تغذية راجعة تبقى مهمة بممارسة متباعدة لتصحيح أخطاء.' },
      { en: 'Assessment still verifies competence after spaced practice sessions end.', ar: 'تقييم ما زال يتحقق كفاءة بعد انتهاء جلسات متباعدة.' },
    ],
  },
  'q-L17-024-08': {
    vignette: { en: 'A learner recites sepsis criteria but hesitates to escalate.', ar: 'متعلم يردد معايير إنتان لكن يتردد تصعيداً.' },
    optionRationales: [
      { en: 'Escalation decisions are reasoning, not manual psychomotor skill performance.', ar: 'قرارات تصعيد منطق، لا أداء مهارة حركية يدوية.' },
      { en: 'Correct — applying criteria to decisions is clinical reasoning gap.', ar: 'صحيح — تطبيق معايير على قرارات فجوة منطق سريري.' },
      { en: 'Attitude problems are not shown by hesitation described here.', ar: 'مشاكل اتجاه لا تظهرها تردد موصوف هنا أصلاً.' },
      { en: 'Documentation speed does not explain inability to decide escalation.', ar: 'سرعة توثيق لا تفسر عجزاً عن قرار تصعيد.' },
    ],
  },
  'q-L17-024-09': {
    vignette: { en: 'A learner nods along but may misunderstand the concept.', ar: 'متعلم يومئ لكن قد يسيء فهم مفهوم.' },
    optionRationales: [
      { en: 'Asking understood invites polite yes without revealing reasoning gaps.', ar: 'سؤال فهمت يدعو نعم مهذبة دون كشف فجوات منطق.' },
      { en: 'Correct — explaining reasoning exposes hidden misunderstanding for targeted correction.', ar: 'صحيح — شرح منطق يكشف سوء فهم خفياً لتصحيح مستهدف.' },
      { en: 'Handouts provide information without checking learner\'s actual understanding.', ar: 'منشورات تقدم معلومات دون فحص فهم متعلم فعلي.' },
      { en: 'Videos present content without diagnosing individual misconceptions held currently.', ar: 'فيديوهات تعرض محتوى دون تشخيص مفاهيم خاطئة فردية حالية.' },
    ],
  },
  'q-L17-024-10': {
    vignette: { en: 'A learner completes demonstration of a practical skill.', ar: 'متعلم يكمل عرض مهارة عملية.' },
    optionRationales: [
      { en: 'Immediate unsupervised practice risks patients before competence is demonstrated.', ar: 'ممارسة غير مشرفة فورية تخاطر مرضى قبل إثبات كفاءة.' },
      { en: 'Correct — supervised real practice, support withdrawn as competence grows.', ar: 'صحيح — ممارسة حقيقية مشرفة، دعم يسحب مع نمو كفاءة.' },
      { en: 'Certificates after demonstration do not prove safe real-world performance.', ar: 'شهادات بعد عرض لا تثبت أداء عالم حقيقي آمناً.' },
      { en: 'Theory testing cannot verify hands-on skill with real patients.', ar: 'اختبار نظرية لا يتحقق مهارة عملية مع مرضى حقيقيين.' },
    ],
  },
  'q-L17-024-11': {
    vignette: { en: 'Adult learners bring varied reasons for studying nursing.', ar: 'متعلمون بالغون يجلبون أسباباً متنوعة لدراسة تمريض.' },
    optionRationales: [
      { en: 'External rewards matter for some, but internal motivation also operates.', ar: 'مكافآت خارجية تهم بعضاً، لكن دافعية داخلية تعمل أيضاً.' },
      { en: 'Correct — internal and external motivation both operate; teaching should recognise which.', ar: 'صحيح — دافعية داخلية وخارجية تعملان؛ تعليم يجب إدراك أيهما.' },
      { en: 'Adults are not uniformly self-motivated across topics and circumstances.', ar: 'بالغون ليسوا محفزين ذاتياً بانتظام عبر موضوعات وظروف.' },
      { en: 'Teaching design, relevance and feedback strongly influence learner motivation.', ar: 'تصميم تعليم وصلة وتغذية راجعة تؤثر بقوة دافعية متعلم.' },
    ],
  },
  'q-L17-024-12': {
    vignette: { en: 'A packed session leaves learners remembering very little afterwards.', ar: 'جلسة مزدحمة تترك متعلمين يتذكرون قليلاً جداً بعدها.' },
    optionRationales: [
      { en: 'Room temperature is trivial beside content volume overwhelming memory.', ar: 'حرارة غرفة تافهة بجانب حجم محتوى يغمر ذاكرة.' },
      { en: 'Correct — cognitive overload exceeds limited working memory capacity for learning.', ar: 'صحيح — حمل معرفي زائد يتجاوز سعة ذاكرة عاملة محدودة لتعلم.' },
      { en: 'Blaming motivation ignores a session design exceeding memory limits.', ar: 'لوم دافعية يتجاهل تصميم جلسة يتجاوز حدود ذاكرة.' },
      { en: 'Handouts cannot rescue learning when presentation overloads working memory.', ar: 'منشورات لا تنقذ تعلماً عندما يغمر عرض ذاكرة عاملة.' },
    ],
  },
  // quiz-NV-L17-025 — Bedside Teaching and Clinical Preceptorship
  'q-L17-025-01': {
    vignette: { en: 'Bedside teaching is planned with a patient and learner.', ar: 'تعليم سرير مخطط مع مريض ومتعلم.' },
    optionRationales: [
      { en: 'Examining first without permission treats patient as teaching material.', ar: 'فحص أولاً دون إذن يعامل مريضاً كمادة تعليم.' },
      { en: 'Correct — ask permission and explain learner presence before teaching.', ar: 'صحيح — اطلب إذناً واشرح حضور متعلم قبل تعليم.' },
      { en: 'Loud case presentation breaches privacy and patient dignity immediately.', ar: 'عرض حالة بصوت عالٍ ينتهك خصوصية وكرامة مريض فوراً.' },
      { en: 'Photographs need explicit consent and rarely serve bedside teaching.', ar: 'صور تحتاج موافقة صريحة ونادراً تخدم تعليم سرير.' },
    ],
  },
  'q-L17-025-02': {
    vignette: { en: 'A preceptor probes reasoning beside a breathless patient.', ar: 'مشرف يستكشف منطقاً بجانب مريض ضيق نفس.' },
    optionRationales: [
      { en: 'Normal ranges test recall, not reasoning about this patient.', ar: 'نطاقات طبيعية تختبر استدعاء، لا منطقاً حول هذا مريض.' },
      { en: 'Correct — contrasting diagnoses reveals how learner reasons clinically here.', ar: 'صحيح — مقارنة تشخيصات تكشف كيف يفكر متعلم سريرياً هنا.' },
      { en: 'Patient counts measure workload, not clinical reasoning quality shown.', ar: 'أعداد مرضى تقيس عبء عمل، لا جودة منطق سريري معروضة.' },
      { en: 'Textbook choice says nothing about reasoning applied at bedside.', ar: 'اختيار كتاب لا يقول شيئاً عن منطق مطبق بسرير.' },
    ],
  },
  'q-L17-025-03': {
    vignette: { en: 'A learner errs while the patient watches the interaction.', ar: 'متعلم يخطئ بينما يراقب مريض تفاعلاً.' },
    optionRationales: [
      { en: 'Firm public correction humiliates learner and alarms the patient.', ar: 'تصحيح علني حازم يهين متعلماً وينذر مريضاً بشدة.' },
      { en: 'Correct — protect patient first, feedback privately and specifically afterwards.', ar: 'صحيح — احمِ مريضاً أولاً، تغذية راجعة خاصة ومحددة بعدها.' },
      { en: 'Ignoring errors risks patient safety and teaches wrong practice.', ar: 'تجاهل أخطاء يخاطر سلامة مريض ويعلم ممارسة خاطئة.' },
      { en: 'Reporting without discussion denies learning and fair process entirely.', ar: 'إبلاغ دون نقاش يحرم تعلماً وعملية عادلة كلياً.' },
    ],
  },
  'q-L17-025-04': {
    vignette: { en: 'A learner gradually takes more responsibility under a preceptor.', ar: 'متعلم يأخذ تدريجياً مسؤولية أكثر تحت مشرف.' },
    optionRationales: [
      { en: 'Solo work from day one abandons supervision before competence.', ar: 'عمل منفرد من يوم أول يهجر إشرافاً قبل كفاءة.' },
      { en: 'Correct — supervision reduces as competence is demonstrated; preceptor remains accountable.', ar: 'صحيح — إشراف يقل مع إثبات كفاءة؛ مشرف يبقى مسؤولاً.' },
      { en: 'Stopping checks after a week ignores individual competence variation.', ar: 'إيقاف فحوص بعد أسبوع يتجاهل تباين كفاءة فردية.' },
      { en: 'Supervising other students is not progressive independence for learners.', ar: 'إشراف طلاب آخرين ليس استقلالاً تدريجياً لمتعلمين هنا.' },
    ],
  },
  'q-L17-025-05': {
    vignette: { en: 'Teaching opportunities arise during routine patient care today.', ar: 'فرص تعليم تنشأ أثناء رعاية مريض روتينية اليوم.' },
    optionRationales: [
      { en: 'Repeated painful examinations harm dignity and comfort for teaching convenience.', ar: 'فحوص مؤلمة متكررة تضر كرامة وراحة لراحة تعليم.' },
      { en: 'Correct — including patients in relevant findings discussion respects their care.', ar: 'صحيح — شمول مرضى بنقاش نتائج ذات صلة يحترم رعايتهم.' },
      { en: 'Unnecessary procedures expose patients to risk purely for practice.', ar: 'إجراءات غير لازمة تعرض مرضى لخطر لممارسة فقط.' },
      { en: 'Corridor prognosis discussions breach confidentiality and patient dignity badly.', ar: 'نقاشات تشخيص بممر تنتهك سرية وكرامة مريض بشدة.' },
    ],
  },
  'q-L17-025-06': {
    vignette: { en: 'A bedside teaching encounter is planned for this morning.', ar: 'لقاء تعليم سرير مخطط لصباح هذا.' },
    optionRationales: [
      { en: 'Long bedside lectures tire patients and crowd their space.', ar: 'محاضرات سرير طويلة تتعب مرضى وتزدحم مساحتهم الخاصة.' },
      { en: 'Correct — brief outside, teach briefly bedside, debrief outside afterwards.', ar: 'صحيح — إحاطة خارجاً، تعليم قصير بسرير، تفريغ خارجاً بعدها.' },
      { en: 'Bedside debrief criticises learners before patients and breaches privacy.', ar: 'تفريغ بسرير ينتقد متعلمين أمام مرضى وينتهك خصوصية.' },
      { en: 'Skipping briefing leaves learner, patient and goals unprepared entirely.', ar: 'تخطي إحاطة يترك متعلماً ومريضاً وأهدافاً غير مستعدة كلياً.' },
    ],
  },
  'q-L17-025-07': {
    vignette: { en: 'A learner freezes while being observed performing a skill.', ar: 'متعلم يتجمد أثناء ملاحظته يؤدي مهارة.' },
    optionRationales: [
      { en: 'Expulsion punishes anxiety instead of building competence through support.', ar: 'طرد يعاقب قلقاً بدلاً من بناء كفاءة عبر دعم.' },
      { en: 'Correct — observation, guided practice, smaller audience before assessed performance helps.', ar: 'صحيح — ملاحظة وممارسة موجهة وجمهور أصغر قبل أداء مقيم تساعد.' },
      { en: 'Silent takeover teaches nothing and deepens learner shame afterwards.', ar: 'استيلاء صامت لا يعلم شيئاً ويعمق خجل متعلم بعدها.' },
      { en: 'More pressure worsens freezing and risks patient safety during performance.', ar: 'ضغط أكثر يسوء تجمداً ويخاطر سلامة مريض أثناء أداء.' },
    ],
  },
  'q-L17-025-08': {
    vignette: { en: 'A learner performs care under preceptor supervision today.', ar: 'متعلم يؤدي رعاية تحت إشراف مشرف اليوم.' },
    optionRationales: [
      { en: 'Being shown tasks does not transfer full accountability to learners.', ar: 'عرض مهام لا ينقل مساءلة كاملة لمتعلمين أبداً.' },
      { en: 'Correct — preceptor remains accountable and must intervene for safety.', ar: 'صحيح — مشرف يبقى مسؤولاً ويجب تدخله لأجل سلامة.' },
      { en: 'Ward managers do not absorb bedside preceptor accountability automatically.', ar: 'مديرو جناح لا يمتصون مساءلة مشرف سرير تلقائياً أبداً.' },
      { en: 'Patients never share accountability for care delivered to them.', ar: 'مرضى لا يشاركون أبداً مساءلة رعاية مقدمة لهم.' },
    ],
  },
  'q-L17-025-09': {
    vignette: { en: 'Teaching continues as a patient\'s condition suddenly worsens.', ar: 'تعليم يستمر بينما تسوء حالة مريض فجأة.' },
    optionRationales: [
      { en: 'Stable consenting patients are appropriate for bedside teaching encounters.', ar: 'مرضى مستقرون موافقون مناسبون للقاءات تعليم سرير آمنة.' },
      { en: 'Correct — distress or instability ends teaching; care takes priority.', ar: 'صحيح — ضيق أو عدم استقرار ينهي تعليماً؛ رعاية تأخذ أولوية.' },
      { en: 'Learner enthusiasm never overrides patient distress or clinical instability.', ar: 'حماس متعلم لا يتجاوز أبداً ضيق مريض أو عدم استقرار سريري.' },
      { en: 'Relevant teaching points still yield to distress or instability.', ar: 'نقاط تعليم ذات صلة ما زالت تخضع لضيق أو عدم استقرار.' },
    ],
  },
  'q-L17-025-10': {
    vignette: { en: 'A stable consenting patient has a rare teaching finding.', ar: 'مريض مستقر موافق لديه نتيجة تعليم نادرة.' },
    optionRationales: [
      { en: 'Long bedside lectures burden patients beyond one focused point.', ar: 'محاضرات سرير طويلة تثقل مرضى أبعد من نقطة مركزة.' },
      { en: 'Correct — one focused point, include patient, then move on.', ar: 'صحيح — نقطة مركزة واحدة، اشمل مريضاً، ثم انتقل.' },
      { en: 'Serial examinations by many students exhaust and objectify patients.', ar: 'فحوص متسلسلة بطلاب كثر تستنزف مرضى وتشيئهم بشدة.' },
      { en: 'Agreeable appearance never substitutes explicit permission for teaching examination.', ar: 'مظهر موافق لا يستبدل أبداً إذناً صريحاً لفحص تعليمي.' },
    ],
  },
  'q-L17-025-11': {
    vignette: { en: 'A preceptor gives feedback after observing learner practice.', ar: 'مشرف يعطي تغذية راجعة بعد ملاحظة ممارسة متعلم.' },
    optionRationales: [
      { en: 'General praise gives no behaviour to repeat or change.', ar: 'مدح عام لا يعطي سلوكاً لتكراره أو تغييره.' },
      { en: 'Correct — specific timely feedback on observable behaviour with concrete next step.', ar: 'صحيح — تغذية محددة في وقتها على سلوك ملاحظ بخطوة تالية ملموسة.' },
      { en: 'Month-later feedback loses detail and chance to practise corrections.', ar: 'تغذية بعد شهر تفقد تفصيلاً وفرصة ممارسة تصحيحات.' },
      { en: 'Error-only feedback hides strengths and discourages learners from trying.', ar: 'تغذية خطأ فقط تخفي قوى وتثبط متعلمين عن محاولة.' },
    ],
  },
  'q-L17-025-12': {
    vignette: { en: 'A new learner starts orientation on the clinical unit.', ar: 'متعلم جديد يبدأ توجيهاً بوحدة سريرية.' },
    optionRationales: [
      { en: 'Coffee room alone leaves safety, escalation and objectives unknown.', ar: 'غرفة قهوة وحدها تترك سلامة وتصعيداً وأهدافاً مجهولة.' },
      { en: 'Correct — safety, escalation, documentation expectations and objectives orient learners properly.', ar: 'صحيح — سلامة وتصعيد وتوقعات توثيق وأهداف توجه متعلمين سليماً.' },
      { en: 'Birthdays are social trivia beside safety-critical orientation content needed.', ar: 'أعياد ميلاد تفاهة اجتماعية بجانب محتوى توجيه سلامة حرج لازم.' },
      { en: 'Hospital history does not prepare learners for safe practice.', ar: 'تاريخ مستشفى لا يعد متعلمين لممارسة آمنة أبداً.' },
    ],
  },
};
