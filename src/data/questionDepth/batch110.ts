/**
 * Phase 110 question depth, batch 110 — quiz-NV-L01-011 (Introduction to Nursing Theory and Conceptual Models), quiz-NV-L01-012 (Nightingale’s Environmental Theory), quiz-NV-L01-013 (Orem’s Self-Care Deficit Theory), quiz-NV-L01-014 (Roy’s Adaptation Model), quiz-NV-L01-015 (Watson’s Theory of Human Caring), quiz-NV-L01-016 (Benner’s Novice to Expert Model).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH110_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L01-011 — Introduction to Nursing Theory and Conceptual Models
  'q-L01-011-01': {
    vignette: { en: 'A student asks why nurses study theory when wards run on routines.', ar: 'تسأل طالبة لماذا يدرس الممرضون النظرية بينما تعمل الأجنحة بالروتين.' },
    optionRationales: [
      { en: 'Correct — theory explains what nursing is and gives reasons behind choices at the bedside.', ar: 'صحيح — النظرية تفسر ماهية التمريض وتعطي أسباباً وراء الاختيارات بجانب السرير.' },
      { en: 'Guidelines still direct specific care; theory sits above them, not instead of them.', ar: 'تظل الإرشادات توجه رعاية محددة؛ النظرية فوقها لا بدلاً منها.' },
      { en: 'Paperwork may follow a model badly used, but it is never the purpose.', ar: 'قد تتبع الأوراق نموذجاً سيئ الاستخدام، لكنها ليست الغرض أبداً.' },
      { en: 'Theory connects nurse and patient through a shared view of the person.', ar: 'النظرية تصل الممرض بالمريض عبر رؤية مشتركة للشخص.' },
    ],
  },
  'q-L01-011-02': {
    vignette: { en: 'Two models describe the same ward patient in very different language.', ar: 'يصف نموذجان مريض الجناح نفسه بلغة مختلفة جداً.' },
    optionRationales: [
      { en: 'Budgets and rotas manage services; they are not concepts defining nursing itself.', ar: 'الميزانيات والجداول تدير الخدمات؛ ليست مفاهيم تعرف التمريض نفسه.' },
      { en: 'Diagnosis and medication belong mainly to medical framing, not the nursing metaparadigm.', ar: 'التشخيص والدواء ينتميان أساساً للإطار الطبي، لا لنموذج التمريض العام.' },
      { en: 'Correct — person, health, environment and nursing are the four shared central concepts.', ar: 'صحيح — الشخص والصحة والبيئة والتمريض هي المفاهيم المركزية الأربعة المشتركة.' },
      { en: 'These sciences inform nursing but do not define its particular viewpoint.', ar: 'هذه العلوم تفيد التمريض لكنها لا تعرف وجهة نظره الخاصة.' },
    ],
  },
  'q-L01-011-03': {
    vignette: { en: 'One nurse asks about washing ability; another asks about stressors.', ar: 'تسأل ممرضة عن القدرة على الغسل؛ وأخرى تسأل عن الضغوط.' },
    optionRationales: [
      { en: 'Documentation style changes too, but the deeper effect is what gets noticed.', ar: 'يتغير أسلوب التوثيق أيضاً، لكن الأثر الأعمق هو ما يُلاحظ.' },
      { en: 'Assessment clearly shifts when the framework changes what counts as relevant.', ar: 'يتغير التقييم بوضوح عندما يغير الإطار ما يُعد مهماً.' },
      { en: 'Correct — the model selects which data matter, so it shapes every assessment question.', ar: 'صحيح — النموذج يختار البيانات المهمة، فيشكل كل سؤال في التقييم.' },
      { en: 'A model guides assessment; it never removes the need to assess.', ar: 'النموذج يوجه التقييم؛ ولا يلغي الحاجة إليه أبداً.' },
    ],
  },
  'q-L01-011-04': {
    vignette: { en: 'Colleagues plan care for one patient using different frameworks.', ar: 'يخطط زملاء رعاية مريض واحد باستخدام أطر مختلفة.' },
    optionRationales: [
      { en: 'Different goals can both be legitimate; difference alone does not prove error.', ar: 'قد تكون الأهداف المختلفة مشروعة معاً؛ الاختلاف وحده لا يثبت الخطأ.' },
      { en: 'Correct — each plan can be valid if it follows its model consistently and is evaluated.', ar: 'صحيح — يمكن أن تكون كل خطة صالحة إن اتبعت نموذجها باتساق وقُيمت.' },
      { en: 'Identical plans would ignore that models set different priorities and goals.', ar: 'الخطط المتماثلة تتجاهل أن النماذج تضع أولويات وأهدافاً مختلفة.' },
      { en: 'Both plans can be evaluated against their own stated goals and outcomes.', ar: 'يمكن تقييم الخطتين مقابل أهدافهما ونتائجهما المعلنة.' },
    ],
  },
  'q-L01-011-05': {
    vignette: { en: 'A ward form is fully ticked, yet care looks unchanged.', ar: 'نموذج جناح مكتمل العلامات، لكن الرعاية تبدو دون تغيير.' },
    optionRationales: [
      { en: 'Evaluating with the patient shows the model is alive in practice.', ar: 'التقييم مع المريض يظهر أن النموذج حي في الممارسة.' },
      { en: 'Explaining a decision with the model is exactly its intended use.', ar: 'تفسير قرار بالنموذج هو بالضبط استخدامه المقصود.' },
      { en: 'Deliberate choice means the nurse is thinking, not merely form-filling.', ar: 'الاختيار المتعمد يعني أن الممرض يفكر، لا يملأ نموذجاً فقط.' },
      { en: 'Correct — completed fields that change neither noticing nor action mean lost purpose.', ar: 'صحيح — حقول مكتملة لا تغير الملاحظة ولا الفعل تعني فقدان الغرض.' },
    ],
  },
  'q-L01-011-06': {
    vignette: { en: 'A nurse cites strong trial evidence while using a caring model.', ar: 'تستشهد ممرضة بدليل تجريبي قوي أثناء استخدام نموذج رعاية.' },
    optionRationales: [
      { en: 'Theory cannot tell us what works; that question belongs to evidence.', ar: 'لا تخبرنا النظرية بما ينجح؛ هذا السؤال للدليل.' },
      { en: 'Correct — theory organises where evidence is applied; evidence still tests effectiveness.', ar: 'صحيح — تنظم النظرية أين يُطبق الدليل؛ ويظل الدليل يختبر الفعالية.' },
      { en: 'Evidence needs a framework to decide what to look at first.', ar: 'يحتاج الدليل إطاراً ليقرر ما ننظر إليه أولاً.' },
      { en: 'The two work together daily: framework directs attention, evidence directs action.', ar: 'يعمل الاثنان معاً يومياً: الإطار يوجه الانتباه والدليل يوجه الفعل.' },
    ],
  },
  'q-L01-011-07': {
    vignette: { en: 'A mentor asks a student why she chose that framework.', ar: 'تسأل مرشدة طالبة لماذا اختارت ذلك الإطار.' },
    optionRationales: [
      { en: 'Frameworks never remove reassessment; patients change and plans must follow.', ar: 'الأطر لا تلغي إعادة التقييم أبداً؛ المرضى يتغيرون والخطط تتبعهم.' },
      { en: 'Explaining reasoning increases accountable documentation rather than avoiding it.', ar: 'تفسير التفكير يزيد التوثيق المسؤول بدلاً من تجنبه.' },
      { en: 'Correct — shared reasoning lets the team review, challenge and teach the care.', ar: 'صحيح — التفكير المشترك يتيح للفريق مراجعة الرعاية ومناقشتها وتعليمها.' },
      { en: 'Knowing one framework well does not justify refusing all others.', ar: 'معرفة إطار واحد جيداً لا تبرر رفض كل الأطر الأخرى.' },
    ],
  },
  'q-L01-011-08': {
    vignette: { en: 'A framework focuses on independence while a patient needs comfort.', ar: 'يركز إطار على الاستقلال بينما يحتاج مريض إلى الراحة.' },
    optionRationales: [
      { en: 'Correct — rigid use can blind the nurse to needs outside the model.', ar: 'صحيح — الاستخدام الجامد قد يعمي الممرض عن احتياجات خارج النموذج.' },
      { en: 'No single model improves every aspect of every patient care.', ar: 'لا يحسن نموذج واحد كل جانب من رعاية كل مريض.' },
      { en: 'A model structures assessment; it never replaces assessing the person.', ar: 'النموذج ينظم التقييم؛ ولا يحل محل تقييم الشخص أبداً.' },
      { en: 'Independence may fall if unaddressed comfort needs block participation.', ar: 'قد ينخفض الاستقلال إذا منعت احتياجات راحة مهملة المشاركة.' },
    ],
  },
  'q-L01-011-09': {
    vignette: { en: 'Students debate whether nursing is skills alone or a discipline.', ar: 'يتناقش طلاب هل التمريض مهارات فقط أم تخصص علمي.' },
    optionRationales: [
      { en: 'Policy tells staff what to do locally; theory explains the discipline.', ar: 'السياسة تخبر الطاقم بما يفعله محلياً؛ النظرية تفسر التخصص.' },
      { en: 'Theory is used at the bedside whenever reasoning guides a decision.', ar: 'تُستخدم النظرية بجانب السرير كلما وجه التفكير قراراً.' },
      { en: 'Good theory enables clinical work by making noticing more deliberate.', ar: 'النظرية الجيدة تمكن العمل السريري بجعل الملاحظة أكثر تعمداً.' },
      { en: 'Correct — shared knowledge and language make nursing teachable, testable and distinct.', ar: 'صحيح — المعرفة واللغة المشتركة تجعلان التمريض قابلاً للتعليم والاختبار ومميزاً.' },
    ],
  },
  'q-L01-011-10': {
    vignette: { en: 'A man with chronic illness lives well despite ongoing disease.', ar: 'يعيش رجل بمرض مزمن جيداً رغم استمرار المرض.' },
    optionRationales: [
      { en: 'Correct — if health means adapting, success is adaptation, not disease absence.', ar: 'صحيح — إذا كانت الصحة تعني التكيف، فالنجاح هو التكيف لا غياب المرض.' },
      { en: 'Cure is not required under this definition; adaptation can still succeed.', ar: 'الشفاء غير مطلوب في هذا التعريف؛ يمكن للتكيف أن ينجح.' },
      { en: 'Environment remains central because adaptation happens within surroundings and supports.', ar: 'تبقى البيئة محورية لأن التكيف يحدث داخل المحيط والدعم.' },
      { en: 'Nursing helps the person adapt, so its role becomes clearer.', ar: 'يساعد التمريض الشخص على التكيف، فيصبح دوره أوضح.' },
    ],
  },
  'q-L01-011-11': {
    vignette: { en: 'Old model language sounds patronising to a young patient today.', ar: 'تبدو لغة نموذج قديم متعالية لمريض شاب اليوم.' },
    optionRationales: [
      { en: 'Literal following can distort care when language no longer fits.', ar: 'الاتباع الحرفي قد يشوه الرعاية عندما لا تناسب اللغة بعد.' },
      { en: 'Correct — keep useful ideas, depart openly where needed, and explain why.', ar: 'صحيح — احتفظ بالأفكار المفيدة، وخالف علناً عند الحاجة، واشرح السبب.' },
      { en: 'Abandoning all theory loses structure because of dated wording alone.', ar: 'ترك كل النظرية يفقد البنية بسبب صياغة قديمة فقط.' },
      { en: 'Rewriting the patient words to fit a model disrespects his voice.', ar: 'إعادة كتابة كلمات المريض لتناسب نموذجاً لا تحترم صوته.' },
    ],
  },
  'q-L01-011-12': {
    vignette: { en: 'A unit reviews whether its chosen model earns its place.', ar: 'تراجع وحدة هل يستحق نموذجها المختار مكانه.' },
    optionRationales: [
      { en: 'Many concepts may only add complexity without improving bedside decisions.', ar: 'مفاهيم كثيرة قد تضيف تعقيداً فقط دون تحسين قرارات السرير.' },
      { en: 'Difficulty is a cost, not evidence that a model is valuable.', ar: 'الصعوبة تكلفة، لا دليل على قيمة النموذج.' },
      { en: 'Popularity shows fashion or history, not usefulness for this patient.', ar: 'الشعبية تظهر الموضة أو التاريخ، لا الفائدة لهذا المريض.' },
      { en: 'Correct — usefulness means noticing important things sooner and acting better.', ar: 'صحيح — الفائدة تعني ملاحظة أمور مهمة أبكر والتصرف بشكل أفضل.' },
    ],
  },
  // quiz-NV-L01-012 — Nightingale’s Environmental Theory
  'q-L01-012-01': {
    vignette: { en: 'A recovering patient improves after air, light and quiet improve.', ar: 'يتحسن مريض متعافٍ بعد تحسن الهواء والضوء والهدوء.' },
    optionRationales: [
      { en: 'Doctors matter, but Nightingale centred nursing action on surrounding conditions.', ar: 'الأطباء مهمون، لكن نايتنجيل ركزت فعل التمريض على الظروف المحيطة.' },
      { en: 'She denied nurses cure directly; they remove obstacles to healing.', ar: 'أنكرت أن الممرضين يشفون مباشرة؛ هم يزيلون عوائق الشفاء.' },
      { en: 'Environment was the heart of her theory, never irrelevant to recovery.', ar: 'كانت البيئة قلب نظريتها، وليست غير مهمة للتعافي أبداً.' },
      { en: 'Correct — creating healing conditions lets the body repair itself naturally.', ar: 'صحيح — خلق ظروف شفاء يتيح للجسم إصلاح نفسه طبيعياً.' },
    ],
  },
  'q-L01-012-02': {
    vignette: { en: 'Clean linen arrives and drainage is repaired on the ward.', ar: 'تصل ملاءات نظيفة ويُصلح الصرف في الجناح.' },
    optionRationales: [
      { en: 'Correct — clean water, bedding and drainage directly precede modern infection control.', ar: 'صحيح — الماء النظيف والفراش والصرف تسبق مباشرة مكافحة العدوى الحديثة.' },
      { en: 'Quiet helps sleep and healing, but it is not sanitation.', ar: 'الهدوء يساعد النوم والشفاء، لكنه ليس صرفاً صحياً.' },
      { en: 'Warmth protects the patient, yet it does not control contamination.', ar: 'الدفء يحمي المريض، لكنه لا يضبط التلوث.' },
      { en: 'Food supports recovery but cannot replace hygiene and waste removal.', ar: 'الطعام يدعم التعافي لكنه لا يحل محل النظافة وإزالة النفايات.' },
    ],
  },
  'q-L01-012-03': {
    vignette: { en: 'In dim light a nurse nearly misses new skin discolouration.', ar: 'في ضوء خافت تكاد ممرضة تفوت تغير لون جلد جديداً.' },
    optionRationales: [
      { en: 'Preference matters, but the clinical issue is safe observation.', ar: 'التفضيل مهم، لكن القضية السريرية هي الملاحظة الآمنة.' },
      { en: 'Room appearance is trivial beside missing cyanosis or jaundice.', ar: 'مظهر الغرفة تافه بجانب فوات الزرقة أو اليرقان.' },
      { en: 'Light supports assessment; it never replaces monitoring equipment.', ar: 'الضوء يدعم التقييم؛ ولا يحل محل أجهزة المراقبة أبداً.' },
      { en: 'Correct — darkness hides cyanosis, jaundice and skin damage from assessment.', ar: 'صحيح — الظلام يخفي الزرقة واليرقان وتلف الجلد عن التقييم.' },
    ],
  },
  'q-L01-012-04': {
    vignette: { en: 'Night staff group observations, medicines and repositioning together.', ar: 'يجمع طاقم الليل المراقبات والأدوية وتغيير الوضع معاً.' },
    optionRationales: [
      { en: 'Correct — clustering care protects sleep while essential observations still happen.', ar: 'صحيح — تجميع الرعاية يحمي النوم بينما تحدث المراقبات الأساسية.' },
      { en: 'Hourly waking fragments sleep and undermines healing and orientation.', ar: 'الإيقاظ كل ساعة يفتت النوم ويقوض الشفاء والتوجيه.' },
      { en: 'Bright lights all night destroy sleep architecture and rest.', ar: 'الأضواء الساطعة طوال الليل تدمر بنية النوم والراحة.' },
      { en: 'Essential observations remain necessary; the aim is fewer interruptions.', ar: 'تظل المراقبات الأساسية ضرورية؛ الهدف مقاطعات أقل.' },
    ],
  },
  'q-L01-012-05': {
    vignette: { en: 'A student reads Nightingale charts of preventable soldier deaths.', ar: 'تقرأ طالبة رسوم نايتنجيل عن وفيات جنود يمكن الوقاية منها.' },
    optionRationales: [
      { en: 'She championed records and measurement, the opposite of opposing documentation.', ar: 'دافعت عن السجلات والقياس، عكس معارضة التوثيق.' },
      { en: 'Antibiotics came long after her Crimean work and statistics.', ar: 'جاءت المضادات بعد عملها في القرم وإحصاءاتها بزمن طويل.' },
      { en: 'Correct — her statistics showed preventable disease, not wounds, killed most soldiers.', ar: 'صحيح — أظهرت إحصاءاتها أن مرضاً يمكن الوقاية منه، لا الجروح، قتل معظم الجنود.' },
      { en: 'Her famous work was wartime, alongside later hospital reform.', ar: 'كان عملها الشهير زمن الحرب، مع إصلاح مستشفيات لاحق.' },
    ],
  },
  'q-L01-012-06': {
    vignette: { en: 'Some Nightingale views reflect her era and sound dated.', ar: 'تعكس بعض آراء نايتنجيل عصرها وتبدو قديمة.' },
    optionRationales: [
      { en: 'Complete following repeats era-bound errors alongside sound principles.', ar: 'الاتباع الكامل يكرر أخطاء عصرها مع المبادئ السليمة.' },
      { en: 'Correct — take transferable principles and explain departures from dated views.', ar: 'صحيح — خذ المبادئ القابلة للنقل واشرح مخالفة الآراء القديمة.' },
      { en: 'Total rejection discards air, light and sanitation principles still valid.', ar: 'الرفض الكلي يتخلص من مبادئ هواء وضوء وصرف ما زالت صالحة.' },
      { en: 'Silence avoids judgement; selective explained use is professional practice.', ar: 'الصمت يتجنب الحكم؛ الاستخدام الانتقائي المفسر ممارسة مهنية.' },
    ],
  },
  'q-L01-012-07': {
    vignette: { en: 'After a wash, a shivering patient sits in a draught.', ar: 'بعد تحميم، يجلس مريض مرتجف في تيار هواء.' },
    optionRationales: [
      { en: 'Shivering here signals heat loss directly linked to surroundings.', ar: 'الرجفة هنا تشير لفقد حرارة مرتبط مباشرة بالمحيط.' },
      { en: 'Cold exposure stresses physiology; it is not an infection strategy.', ar: 'التعرض للبرد يجهد الجسم؛ ليس استراتيجية ضد العدوى.' },
      { en: 'Correct — preserving warmth during care prevents heat loss and distress.', ar: 'صحيح — حفظ الدفء أثناء الرعاية يمنع فقد الحرارة والضيق.' },
      { en: 'Leaving him uncovered prolongs exposure, discomfort and physiological stress.', ar: 'تركه مكشوفاً يطيل التعرض وعدم الراحة والإجهاد الفسيولوجي.' },
    ],
  },
  'q-L01-012-08': {
    vignette: { en: 'Alarms and corridor talk keep waking a postoperative patient.', ar: 'الإنذارات وكلام الممر يوقظان مريضاً بعد عملية باستمرار.' },
    optionRationales: [
      { en: 'Noise measurably fragments sleep and worsens delirium risk.', ar: 'الضوضاء تفتت النوم بشكل قابل للقياس وتزيد خطر الهذيان.' },
      { en: 'Correct — broken sleep impairs healing and increases delirium, making noise clinical.', ar: 'صحيح — النوم المتقطع يعيق الشفاء ويزيد الهذيان، فيجعل الضوضاء سريرية.' },
      { en: 'Patients bear the sleep loss; staff inconvenience is secondary.', ar: 'يتحمل المرضى فقد النوم؛ إزعاج الطاقم ثانوي.' },
      { en: 'Noise may alert staff لوقت قصير but harms resting patients overall.', ar: 'قد تنبه الضوضاء الطاقم لوقت قصير لكنها تضر المرضى المستريحين عموماً.' },
    ],
  },
  'q-L01-012-09': {
    vignette: { en: 'Equipment blocks a vent and curtains keep a bay dark.', ar: 'معدات تسد فتحة تهوية وستائر تجعل العنبر مظلماً.' },
    optionRationales: [
      { en: 'Maximum heating can dehydrate patients and does not fix air.', ar: 'التدفئة القصوى قد تجفف المرضى ولا تصلح الهواء.' },
      { en: 'Correct — clearing the vent and opening curtains restores air and light.', ar: 'صحيح — إخلاء الفتحة وفتح الستائر يعيدان الهواء والضوء.' },
      { en: 'A closed door may cut noise but leaves stale dark air.', ar: 'باب مغلق قد يقلل الضوضاء لكنه يترك هواءً راكداً مظلماً.' },
      { en: 'Weekly temperature notes do not correct today blocked ventilation.', ar: 'ملاحظات حرارة أسبوعية لا تصحح تهوية مسدودة اليوم.' },
    ],
  },
  'q-L01-012-10': {
    vignette: { en: 'Linen runs short and ventilation fails during a heatwave.', ar: 'ينقص الفراش وتتعطل التهوية أثناء موجة حر.' },
    optionRationales: [
      { en: 'Correct — reporting shortages as clinical risk is advocacy grounded in theory.', ar: 'صحيح — الإبلاغ عن النقص كخطر سريري مناصرة مبنية على النظرية.' },
      { en: 'Comfort conditions affect physiology, so they are nursing concern.', ar: 'ظروف الراحة تؤثر في الجسم، فهي شأن تمريضي.' },
      { en: 'Managers share duty, but nurses must still escalate patient risk.', ar: 'يشارك المديرون الواجب، لكن يجب على الممرضين تصعيد خطر المريض.' },
      { en: 'Documentation evidences the risk and supports escalation for change.', ar: 'التوثيق يثبت الخطر ويدعم التصعيد من أجل التغيير.' },
    ],
  },
  'q-L01-012-11': {
    vignette: { en: 'A modern ward uses monitors, antibiotics and complex devices.', ar: 'يستخدم جناح حديث أجهزة مراقبة ومضادات وأجهزة معقدة.' },
    optionRationales: [
      { en: 'She centred the patient surroundings, so ignoring him is inaccurate.', ar: 'ركزت على محيط المريض، فتجاهله غير دقيق.' },
      { en: 'Her approach needs little equipment; that is not its limitation.', ar: 'نهجها يحتاج معدات قليلة؛ ليست هذه حدوده.' },
      { en: 'Correct — microbiology, pharmacology and technology lie beyond her environmental theory.', ar: 'صحيح — علم الأحياء الدقيقة والأدوية والتقنية خارج نظريتها البيئية.' },
      { en: 'Environmental care remains lawful and expected in modern hospitals.', ar: 'الرعاية البيئية تظل قانونية ومتوقعة في المستشفيات الحديثة.' },
    ],
  },
  'q-L01-012-12': {
    vignette: { en: 'Patients in an overheated ward look dry and thirsty.', ar: 'يبدو مرضى جناح شديد الحرارة جافين وعطشى.' },
    optionRationales: [
      { en: 'Restricting fluids worsens dehydration caused by heat and sweating.', ar: 'تقييد السوائل يفاقم الجفاف الناتج عن الحرارة والتعرق.' },
      { en: 'Opening a window helps slightly but abandons assessment and escalation.', ar: 'فتح نافذة يساعد قليلاً لكنه يهجر التقييم والتصعيد.' },
      { en: 'Recording temperature alone leaves dehydrated patients untreated and risk unreported.', ar: 'تسجيل الحرارة وحده يترك مرضى جافين بلا علاج وخطراً بلا إبلاغ.' },
      { en: 'Correct — assess hydration, give fluids and report heat as risk.', ar: 'صحيح — قيّم الترطيب، أعط سوائل، وأبلغ عن الحرارة كخطر.' },
    ],
  },
  // quiz-NV-L01-013 — Orem’s Self-Care Deficit Theory
  'q-L01-013-01': {
    vignette: { en: 'A capable patient at home manages medicines, meals and washing.', ar: 'مريض قادر في المنزل يدبر الأدوية والوجبات والغسل.' },
    optionRationales: [
      { en: 'Family request alone does not create a self-care deficit.', ar: 'طلب الأسرة وحده لا يخلق عجزاً في الرعاية الذاتية.' },
      { en: 'Admission is a setting, not proof capacity falls short.', ar: 'الدخول مكان، لا دليل على قصور القدرة.' },
      { en: 'Correct — nursing is needed when capacity cannot meet self-care demand.', ar: 'صحيح — يحتاج التمريض عندما لا تستطيع القدرة تلبية طلب الرعاية الذاتية.' },
      { en: 'A doctor order may follow need, but deficit defines it.', ar: 'قد يتبع أمر الطبيب الحاجة، لكن العجز يعرفها.' },
    ],
  },
  'q-L01-013-02': {
    vignette: { en: 'An anaesthetised patient cannot protect airway or move himself.', ar: 'مريض مخدر لا يستطيع حماية مجرى الهواء أو الحركة.' },
    optionRationales: [
      { en: 'Total inability clearly requires a nursing system, not none.', ar: 'العجز الكلي يتطلب بوضوح نظام تمريض، لا غيابه.' },
      { en: 'Partly compensatory assumes he can perform some self-care tasks.', ar: 'التعويض الجزئي يفترض قدرته على بعض مهام الرعاية الذاتية.' },
      { en: 'Teaching is impossible while he is unconscious under anaesthesia.', ar: 'التعليم مستحيل وهو فاقد الوعي تحت التخدير.' },
      { en: 'Correct — wholly compensatory fits: the nurse acts for him completely.', ar: 'صحيح — التعويض الكلي يناسب: الممرض يتصرف عنه بالكامل.' },
    ],
  },
  'q-L01-013-03': {
    vignette: { en: 'A man injects insulin confidently but rotates sites poorly.', ar: 'رجل يحقن الأنسولين بثقة لكنه يدور المواضع بشكل سيئ.' },
    optionRationales: [
      { en: 'Correct — supportive educative fits: ability exists, knowledge and skill need support.', ar: 'صحيح — الدعم التعليمي يناسب: القدرة موجودة والمعرفة والمهارة تحتاجان دعماً.' },
      { en: 'Doing everything would waste his existing injection ability unnecessarily.', ar: 'فعل كل شيء يهدر قدرته الحالية على الحقن دون داعٍ.' },
      { en: 'Shared task performance is not needed; teaching closes the gap.', ar: 'أداء مهمة مشترك غير مطلوب؛ التعليم يسد الفجوة.' },
      { en: 'Poor rotation still needs correction, so some system is required.', ar: 'التدوير السيئ يحتاج تصحيحاً، فيلزم نظام ما.' },
    ],
  },
  'q-L01-013-04': {
    vignette: { en: 'A care plan lists air, food, elimination and safety needs.', ar: 'تسرد خطة رعاية احتياجات الهواء والطعام والإخراج والسلامة.' },
    optionRationales: [
      { en: 'Correct — a requisite is a need self-care must meet, like elimination.', ar: 'صحيح — المطلب حاجة يجب أن تلبيها الرعاية الذاتية، كالإخراج.' },
      { en: 'A nursing diagnosis names a problem, not the underlying requisite.', ar: 'تشخيص التمريض يسمي مشكلة، لا المطلب الأساسي.' },
      { en: 'Hospital policy may support requisites but does not define them.', ar: 'قد تدعم سياسة المستشفى المطالب لكنها لا تعرفها.' },
      { en: 'A dressing is an intervention, not a self-care requisite.', ar: 'الضمادة تدخل، لا مطلب رعاية ذاتية.' },
    ],
  },
  'q-L01-013-05': {
    vignette: { en: 'Staff dress a patient who can manage buttons slowly himself.', ar: 'يلبس الطاقم مريضاً يستطيع تدبر الأزرار ببطء بنفسه.' },
    optionRationales: [
      { en: 'Doing everything does not prevent all falls; weakness may increase.', ar: 'فعل كل شيء لا يمنع كل السقوط؛ قد يزيد الضعف.' },
      { en: 'Time saved now costs function, confidence and later independence.', ar: 'الوقت الموفر الآن يكلف وظيفة وثقة واستقلالاً لاحقاً.' },
      { en: 'Correct — unused ability declines and dependence grows when staff take over.', ar: 'صحيح — تتراجع القدرة غير المستخدمة ويزيد الاعتماد عندما يتولى الطاقم.' },
      { en: 'Confidence usually falls when capable efforts are replaced by staff.', ar: 'تنخفض الثقة عادة عندما يستبدل الطاقم جهوداً قادراً عليها.' },
    ],
  },
  'q-L01-013-06': {
    vignette: { en: 'After spinal injury, a woman relearns daily routines with aids.', ar: 'بعد إصابة حبل شوكي، تعيد امرأة تعلم روتينها اليومي بمساعدات.' },
    optionRationales: [
      { en: 'Goals remain possible even when some deficit is permanent.', ar: 'تظل الأهداف ممكنة حتى لو كان بعض العجز دائماً.' },
      { en: 'Promising full previous independence may be unrealistic and harmful.', ar: 'الوعد باستقلال سابق كامل قد يكون غير واقعي وضاراً.' },
      { en: 'Complete dependence wastes abilities she can rebuild with support.', ar: 'الاعتماد الكلي يهدر قدرات تستطيع إعادة بناءها بالدعم.' },
      { en: 'Correct — a new stable self-care pattern with support maximises possibility.', ar: 'صحيح — نمط رعاية ذاتية مستقر جديد بالدعم يعظم الإمكانات.' },
    ],
  },
  'q-L01-013-07': {
    vignette: { en: 'A patient manages mornings well but is exhausted by evening.', ar: 'يدبر مريض الصباح جيداً لكنه منهك بحلول المساء.' },
    optionRationales: [
      { en: 'Policy may require review, but changing capacity is the reason.', ar: 'قد تتطلب السياسة مراجعة، لكن تغير القدرة هو السبب.' },
      { en: 'Correct — fatigue, treatment and recovery shift capacity and demand daily.', ar: 'صحيح — التعب والعلاج والتعافي يغيران القدرة والطلب يومياً.' },
      { en: 'Forgetting instructions is only one small part of change.', ar: 'نسيان التعليمات جزء صغير فقط من التغير.' },
      { en: 'The theory expects reassessment because deficit is not static.', ar: 'تتوقع النظرية إعادة التقييم لأن العجز ليس ثابتاً.' },
    ],
  },
  'q-L01-013-08': {
    vignette: { en: 'Notes record staff tasks but not what patient did himself.', ar: 'تسجل الملاحظات مهام الطاقم لا ما فعله المريض بنفسه.' },
    optionRationales: [
      { en: 'Doctor orders alone hide patient progress toward independence.', ar: 'أوامر الطبيب وحدها تخفي تقدم المريض نحو الاستقلال.' },
      { en: 'Nurse tasks alone cannot show whether self-care is growing.', ar: 'مهام الممرض وحدها لا تظهر هل تنمو الرعاية الذاتية.' },
      { en: 'The plan states intention; records must show actual performance.', ar: 'الخطة تذكر النية؛ يجب أن تظهر السجلات الأداء الفعلي.' },
      { en: 'Correct — recording patient activity alongside help shows progress and balance.', ar: 'صحيح — تسجيل نشاط المريض بجانب المساعدة يظهر التقدم والتوازن.' },
    ],
  },
  'q-L01-013-09': {
    vignette: { en: 'A patient expects family-style feeding despite being able himself.', ar: 'يتوقع مريض إطعاماً عائلياً رغم قدرته بنفسه.' },
    optionRationales: [
      { en: 'Correct — respect preference, discuss it, and reassess safe ability together.', ar: 'صحيح — احترم التفضيل، ناقشه، وأعد تقييم القدرة الآمنة معاً.' },
      { en: 'Forcing solitary eating ignores culture and damages trust badly.', ar: 'إجبار الأكل منفرداً يتجاهل الثقافة ويدمر الثقة بشدة.' },
      { en: 'Labelling non-compliance punishes a culturally shaped preference unfairly.', ar: 'وصم عدم الامتثال يعاقب تفضيلاً ثقافياً بشكل غير عادل.' },
      { en: 'Ignoring wishes removes negotiation that could preserve safety respectfully.', ar: 'تجاهل الرغبات يزيل تفاوضاً قد يحفظ السلامة باحترام.' },
    ],
  },
  'q-L01-013-10': {
    vignette: { en: 'A new stoma patient learns appliance care before discharge.', ar: 'يتعلم مريض فغر جديد رعاية الجهاز قبل الخروج.' },
    optionRationales: [
      { en: 'Eating and drinking are universal requisites for everyone daily.', ar: 'الأكل والشرب مطالب شاملة للجميع يومياً.' },
      { en: 'Correct — learning stoma care arises from illness, a health-deviation requisite.', ar: 'صحيح — تعلم رعاية الفغر ينشأ من المرض، مطلب انحراف صحي.' },
      { en: 'Sleep is universal, not created by a health deviation.', ar: 'النوم شامل، لا يخلقه انحراف صحي.' },
      { en: 'Avoiding danger is universal across health and illness alike.', ar: 'تجنب الخطر شامل في الصحة والمرض معاً.' },
    ],
  },
  'q-L01-013-11': {
    vignette: { en: 'A patient washes his face while nurse changes back dressing.', ar: 'يغسل مريض وجهه بينما يغير الممرض ضمادة ظهره.' },
    optionRationales: [
      { en: 'Doing everything alone leaves the unreachable dressing unmanaged safely.', ar: 'فعل كل شيء وحده يترك ضمادة لا تُبلغ دون تدبير آمن.' },
      { en: 'Nurse doing everything ignores washing he can perform himself.', ar: 'فعل الممرض كل شيء يتجاهل غسلاً يستطيع أداءه بنفسه.' },
      { en: 'Correct — shared tasks fit partly compensatory: each does what they can.', ar: 'صحيح — المهام المشتركة تناسب التعويض الجزئي: كل يفعل ما يستطيع.' },
      { en: 'Discharge is an outcome setting, not a nursing system type.', ar: 'الخروج مكان نتيجة، لا نوع نظام تمريض.' },
    ],
  },
  'q-L01-013-12': {
    vignette: { en: 'Weeks later, a patient showers and dresses with minimal help.', ar: 'بعد أسابيع، يستحم مريض ويلبس بمساعدة قليلة.' },
    optionRationales: [
      { en: 'Total dependence shows help was mismatched to developing capacity.', ar: 'الاعتماد الكلي يظهر مساعدة غير مناسبة لقدرة نامية.' },
      { en: 'Correct — doing more safely over time is exactly Orem intended outcome.', ar: 'صحيح — فعل المزيد بأمان عبر الوقت هو بالضبط نتيجة أوريم المقصودة.' },
      { en: 'A longer plan may only mean more paperwork, not progress.', ar: 'خطة أطول قد تعني أوراقاً أكثر فقط، لا تقدماً.' },
      { en: 'Never asking help can signal unsafe pride, not successful self-care.', ar: 'عدم طلب مساعدة أبداً قد يشير لكبرياء غير آمن، لا رعاية ناجحة.' },
    ],
  },
  // quiz-NV-L01-014 — Roy’s Adaptation Model
  'q-L01-014-01': {
    vignette: { en: 'A woman with arthritis adapts work and home life successfully.', ar: 'تكيف امرأة بالتهاب مفاصل عملها وحياتها المنزلية بنجاح.' },
    optionRationales: [
      { en: 'Disease absence alone would call her unhealthy despite good adaptation.', ar: 'غياب المرض وحده يسميها غير صحية رغم تكيف جيد.' },
      { en: 'Correct — Roy defines health as ability to adapt to change.', ar: 'صحيح — تعرف روي الصحة بأنها القدرة على التكيف مع التغيير.' },
      { en: 'Laboratory values inform physiology but do not define overall health.', ar: 'قيم المختبر تفيد الجسم لكنها لا تعرف الصحة العامة.' },
      { en: 'Pain absence is desirable, yet adaptation can include managed pain.', ar: 'غياب الألم مرغوب، لكن التكيف قد يشمل ألماً مدبراً.' },
    ],
  },
  'q-L01-014-02': {
    vignette: { en: 'A fresh surgical wound makes a patient guard his abdomen.', ar: 'جرح جراحي جديد يجعل مريضاً يحمي بطنه.' },
    optionRationales: [
      { en: 'Visiting policy may influence context, not provoke guarding directly.', ar: 'قد تؤثر سياسة الزيارة في السياق، لا تثير الحماية مباشرة.' },
      { en: 'Childhood memory could be residual, shaping fear from the past.', ar: 'ذكرى طفولة قد تكون متبقية، تشكل خوفاً من الماضي.' },
      { en: 'Correct — the wound is the immediate focal stimulus causing the response.', ar: 'صحيح — الجرح هو المثير المحوري الفوري المسبب للاستجابة.' },
      { en: 'Family belief may surround response, but wound triggers guarding.', ar: 'قد يحيط معتقد عائلي بالاستجابة، لكن الجرح يثير الحماية.' },
    ],
  },
  'q-L01-014-03': {
    vignette: { en: 'Recovery goes well, yet return-to-work worries dominate conversation.', ar: 'يسير التعافي جيداً، لكن قلق العودة للعمل يهيمن على الحديث.' },
    optionRationales: [
      { en: 'Job concern is not a body function in physiological mode.', ar: 'قلق العمل ليس وظيفة جسم في النمط الفسيولوجي.' },
      { en: 'The surgery and wound are focal; job surrounds that response.', ar: 'الجراحة والجرح محوريان؛ العمل يحيط بتلك الاستجابة.' },
      { en: 'Residual stimuli are past beliefs, not a current job concern.', ar: 'المثيرات المتبقية معتقدات ماضية، لا قلق عمل حالي.' },
      { en: 'Correct — work worry is contextual, shaping how he responds to recovery.', ar: 'صحيح — قلق العمل سياقي، يشكل استجابته للتعافي.' },
    ],
  },
  'q-L01-014-04': {
    vignette: { en: 'After mastectomy, a woman avoids mirrors and feels less worthy.', ar: 'بعد استئصال ثدي، تتجنب امرأة المرايا وتشعر بقيمة أقل.' },
    optionRationales: [
      { en: 'Correct — body image and self-esteem belong to self-concept mode.', ar: 'صحيح — صورة الجسم وتقدير الذات ينتميان لنمط مفهوم الذات.' },
      { en: 'Role function concerns positions like worker, parent or partner.', ar: 'وظيفة الدور تخص مواقع كعامل أو والد أو شريك.' },
      { en: 'Interdependence concerns relationships, love, respect and support exchange.', ar: 'الاعتماد المتبادل يخص العلاقات والحب والاحترام وتبادل الدعم.' },
      { en: 'Physiological mode covers oxygenation, nutrition, elimination and skin.', ar: 'النمط الفسيولوجي يغطي الأكسجة والتغذية والإخراج والجلد.' },
    ],
  },
  'q-L01-014-05': {
    vignette: { en: 'A patient leans on his sister and offers her reassurance too.', ar: 'يعتمد مريض على أخته ويقدم لها طمأنينة أيضاً.' },
    optionRationales: [
      { en: 'Correct — giving and receiving support is interdependence mode in Roy model.', ar: 'صحيح — إعطاء الدعم وتلقيه هو نمط الاعتماد المتبادل عند روي.' },
      { en: 'Body functions are physiological, not the relationship pattern described.', ar: 'وظائف الجسم فسيولوجية، لا نمط العلاقة الموصوف.' },
      { en: 'Self-concept is inner perception, not exchange of support itself.', ar: 'مفهوم الذات إدراك داخلي، لا تبادل الدعم نفسه.' },
      { en: 'Role function names positions held, rather than closeness and support.', ar: 'وظيفة الدور تسمي المواقع، لا القرب والدعم.' },
    ],
  },
  'q-L01-014-06': {
    vignette: { en: 'Illness makes a father fear he cannot care for children.', ar: 'يجعل المرض أباً يخشى عجزه عن رعاية أطفاله.' },
    optionRationales: [
      { en: 'Relationships matter, but the threatened position is parental role.', ar: 'العلاقات مهمة، لكن الموقع المهدد هو دور الأبوة.' },
      { en: 'Body changes may contribute, yet fear centres on fatherhood role.', ar: 'قد تساهم تغيرات الجسم، لكن الخوف يركز على دور الأبوة.' },
      { en: 'Correct — role function is affected because being a father feels threatened.', ar: 'صحيح — تتأثر وظيفة الدور لأن كونه أباً يبدو مهدداً.' },
      { en: 'Regulator is automatic physiology, not a mode for parental identity.', ar: 'المنظم فسيولوجيا تلقائية، لا نمط لهوية الأبوة.' },
    ],
  },
  'q-L01-014-07': {
    vignette: { en: 'A patient interprets diagnosis, learns options and feels grief.', ar: 'يفسر مريض تشخيصاً، يتعلم خيارات ويشعر بحزن.' },
    optionRationales: [
      { en: 'Hormones belong mainly to regulator subsystem automatic control.', ar: 'الهرمونات تنتمي أساساً لضبط المنظم التلقائي.' },
      { en: 'Heart rate and temperature are regulator physiological responses.', ar: 'نبض القلب والحرارة استجابات منظم فسيولوجية.' },
      { en: 'Movement alone does not capture perception, judgement and emotion.', ar: 'الحركة وحدها لا تلتقط الإدراك والحكم والانفعال.' },
      { en: 'Correct — cognator handles perception, learning, judgement and emotional processing.', ar: 'صحيح — المعرف يعالج الإدراك والتعلم والحكم والمعالجة الانفعالية.' },
    ],
  },
  'q-L01-014-08': {
    vignette: { en: 'Disease continues, but patient manages roles and relationships better.', ar: 'يستمر المرض، لكن المريض يدبر أدواره وعلاقاته أفضل.' },
    optionRationales: [
      { en: 'Silence may mean withdrawal, not successful adaptation to illness.', ar: 'الصمت قد يعني انسحاباً، لا تكيفاً ناجحاً مع المرض.' },
      { en: 'Disease disappearance is cure, not Roy measure of success.', ar: 'اختفاء المرض شفاء، لا مقياس روي للنجاح.' },
      { en: 'Correct — more adaptive behaviour across affected modes shows model success.', ar: 'صحيح — سلوك أكثر تكيفاً عبر الأنماط المتأثرة يظهر نجاح النموذج.' },
      { en: 'A complete chart documents care; it does not prove adaptation.', ar: 'سجل مكتمل يوثق الرعاية؛ لا يثبت التكيف.' },
    ],
  },
  'q-L01-014-09': {
    vignette: { en: 'Assessment covers breathing, meals, bowels, mobility and skin integrity.', ar: 'يغطي التقييم التنفس والوجبات والأمعاء والحركة وسلامة الجلد.' },
    optionRationales: [
      { en: 'Diagnosis alone misses basic functions needing systematic physiological assessment.', ar: 'التشخيص وحده يفوت وظائف أساسية تحتاج تقييماً فسيولوجياً منهجياً.' },
      { en: 'Correct — oxygenation, nutrition, elimination, activity and skin define physiological assessment.', ar: 'صحيح — الأكسجة والتغذية والإخراج والنشاط والجلد تعرف التقييم الفسيولوجي.' },
      { en: 'Family history may inform context but not current body function.', ar: 'تاريخ العائلة قد يفيد السياق لا وظيفة الجسم الحالية.' },
      { en: 'Discharge planning follows assessment; it is not physiological mode content.', ar: 'تخطيط الخروج يتبع التقييم؛ ليس محتوى نمط فسيولوجي.' },
    ],
  },
  'q-L01-014-10': {
    vignette: { en: 'Discharge planning considers beliefs, work and family support together.', ar: 'يعتبر تخطيط الخروج المعتقدات والعمل ودعم العائلة معاً.' },
    optionRationales: [
      { en: 'Correct — requiring self-concept, role and interdependence prevents physical-only care.', ar: 'صحيح — طلب مفهوم الذات والدور والاعتماد المتبادل يمنع رعاية جسدية فقط.' },
      { en: 'Physical care remains one full mode, never ignored by Roy.', ar: 'تظل الرعاية الجسدية نمطاً كاملاً، لا تتجاهلها روي أبداً.' },
      { en: 'The model complements medical planning; it does not replace it.', ar: 'النموذج يكمل التخطيط الطبي؛ لا يحل محله.' },
      { en: 'Family matters within interdependence, but model is broader than family.', ar: 'العائلة مهمة ضمن الاعتماد المتبادل، لكن النموذج أوسع من العائلة.' },
    ],
  },
  'q-L01-014-11': {
    vignette: { en: 'A past traumatic admission makes current cannulation terrifying.', ar: 'دخول صادم ماضٍ يجعل تركيب كانيولا حالياً مرعباً.' },
    optionRationales: [
      { en: 'Ward temperature is a present contextual factor, not residual.', ar: 'حرارة الجناح عامل سياقي حاضر، لا متبقٍ.' },
      { en: 'The current wound or procedure would be focal stimulus.', ar: 'الجرح أو الإجراء الحالي يكون مثيراً محورياً.' },
      { en: 'Age may be contextual background, not a past belief.', ar: 'العمر قد يكون خلفية سياقية، لا معتقداً ماضياً.' },
      { en: 'Correct — past belief shaping current fear is exactly a residual stimulus.', ar: 'صحيح — معتقد ماضٍ يشكل خوفاً حالياً هو بالضبط مثير متبقٍ.' },
    ],
  },
  'q-L01-014-12': {
    vignette: { en: 'After stroke, a man turns away whenever his wife visits.', ar: 'بعد سكتة، يدير رجل وجهه كلما زارته زوجته.' },
    optionRationales: [
      { en: 'Physiology matters after stroke, but withdrawal is relational behaviour.', ar: 'الفسيولوجيا مهمة بعد السكتة، لكن الانسحاب سلوك علائقي.' },
      { en: 'Correct — interdependence assessment fits withdrawal from a close relationship first.', ar: 'صحيح — تقييم الاعتماد المتبادل يناسب الانسحاب من علاقة قريبة أولاً.' },
      { en: 'Role loss may contribute later, but relationship withdrawal comes first.', ar: 'قد يساهم فقد الدور لاحقاً، لكن انسحاب العلاقة يأتي أولاً.' },
      { en: 'This is nursing concern because relationships affect recovery and mood.', ar: 'هذا شأن تمريضي لأن العلاقات تؤثر في التعافي والمزاج.' },
    ],
  },
  // quiz-NV-L01-015 — Watson’s Theory of Human Caring
  'q-L01-015-01': {
    vignette: { en: 'A nurse sits with a frightened patient before theatre transfer.', ar: 'تجلس ممرضة مع مريض خائف قبل النقل لغرفة العمليات.' },
    optionRationales: [
      { en: 'Correct — caring as moral ideal sits at Watson centre of nursing.', ar: 'صحيح — الرعاية كمثال أخلاقي في مركز التمريض عند واتسون.' },
      { en: 'Technical efficiency matters, but alone it does not define nursing.', ar: 'الكفاءة التقنية مهمة، لكنها وحدها لا تعرف التمريض.' },
      { en: 'Documentation supports care; it is not Watson moral core.', ar: 'التوثيق يدعم الرعاية؛ ليس قلب واتسون الأخلاقي.' },
      { en: 'Cost control is organisational, not the centre of caring theory.', ar: 'ضبط التكلفة تنظيمي، لا مركز نظرية الرعاية.' },
    ],
  },
  'q-L01-015-02': {
    vignette: { en: 'Two attentive minutes calm a patient before a scan.', ar: 'دقيقتان منتبهتان تهدئان مريضاً قبل فحص تصويري.' },
    optionRationales: [
      { en: 'Duration alone does not create presence or caring intention.', ar: 'المدة وحدها لا تخلق حضوراً أو نية رعاية.' },
      { en: 'Correct — presence and intention toward patient experience create caring moment.', ar: 'صحيح — الحضور والنية نحو تجربة المريض يخلقان لحظة رعاية.' },
      { en: 'A private room helps privacy but is not required.', ar: 'غرفة خاصة تساعد الخصوصية لكنها غير مطلوبة.' },
      { en: 'Family presence may comfort, but nurse presence creates caring moment.', ar: 'حضور العائلة قد يريح، لكن حضور الممرضة يخلق لحظة رعاية.' },
    ],
  },
  'q-L01-015-03': {
    vignette: { en: 'Trust grows as a patient shares fears over several shifts.', ar: 'تنمو الثقة بينما يشارك مريض مخاوفه عبر مناوبات عدة.' },
    optionRationales: [
      { en: 'Cutting staff undermines relationships rather than expressing a carative factor.', ar: 'تقليل الطاقم يقوض العلاقات بدلاً من التعبير عن عامل رعاية.' },
      { en: 'Correct — developing helping trusting relationship is a central carative factor.', ar: 'صحيح — تطوير علاقة مساعدة واثقة عامل رعاية محوري.' },
      { en: 'Faster discharge is throughput, not Watson caring relationship building.', ar: 'الخروج الأسرع إنتاجية، لا بناء علاقة رعاية عند واتسون.' },
      { en: 'Watson values expressing feelings, not avoiding emotional expression.', ar: 'تقدر واتسون التعبير عن المشاعر، لا تجنب التعبير الانفعالي.' },
    ],
  },
  'q-L01-015-04': {
    vignette: { en: 'Warm chat accompanies a poorly performed painful dressing change.', ar: 'يرافق حديث دافئ تغيير ضمادة مؤلماً سيئ الأداء.' },
    optionRationales: [
      { en: 'Age does not excuse technical failure causing avoidable pain.', ar: 'العمر لا يعذر فشلاً تقنياً يسبب ألماً يمكن تجنبه.' },
      { en: 'Warmth cannot offset harm from incompetent painful technique.', ar: 'الدفء لا يعوض ضرر تقنية مؤلمة غير كفؤة.' },
      { en: 'A smile does not make poor procedure performance caring.', ar: 'ابتسامة لا تجعل أداء إجراء سيئاً رعاية.' },
      { en: 'Correct — competence is part of caring; technique must also be good.', ar: 'صحيح — الكفاءة جزء من الرعاية؛ يجب أن تكون التقنية جيدة أيضاً.' },
    ],
  },
  'q-L01-015-05': {
    vignette: { en: 'During hand-holding, patient and nurse share quiet human connection.', ar: 'أثناء إمساك يد، يتشارك مريض وممرضة صلة إنسانية هادئة.' },
    optionRationales: [
      { en: 'Family care can be loving, but transpersonal caring is nurse-patient connection.', ar: 'رعاية العائلة قد تكون محبة، لكن الرعاية عبر الشخصية صلة ممرض بمريض.' },
      { en: 'Transport between units is logistics, unrelated to transpersonal caring.', ar: 'النقل بين الوحدات لوجستيات، لا علاقة له بالرعاية عبر الشخصية.' },
      { en: 'Correct — connection beyond physical task touching inner experience defines transpersonal caring.', ar: 'صحيح — صلة تتجاوز مهمة جسدية وتمس تجربة داخلية تعرف الرعاية عبر الشخصية.' },
      { en: 'Documentation records care; it is not the connection itself.', ar: 'التوثيق يسجل الرعاية؛ ليس الصلة نفسها.' },
    ],
  },
  'q-L01-015-06': {
    vignette: { en: 'A fearful punitive ward leaves nurses emotionally drained daily.', ar: 'جناح عقابي مخيف يترك الممرضين مستنزفين انفعالياً يومياً.' },
    optionRationales: [
      { en: 'Correct — caring needs emotional resources a fearful workplace drains away.', ar: 'صحيح — الرعاية تحتاج موارد انفعالية يستنزفها مكان عمل مخيف.' },
      { en: 'Managers shape climate, but they need not personally provide care.', ar: 'يشكل المديرون المناخ، لكن لا يجب أن يقدموا الرعاية شخصياً.' },
      { en: 'Climate affects morale, retention, safety and patient experience too.', ar: 'يؤثر المناخ في الروح والاحتفاظ والسلامة وتجربة المريض أيضاً.' },
      { en: 'Exhausted frightened staff cannot sustain caring, so patients feel it.', ar: 'طاقم منهك خائف لا يستطيع استدامة الرعاية، فيشعر المرضى بذلك.' },
    ],
  },
  'q-L01-015-07': {
    vignette: { en: 'Before touching, a nurse knocks, introduces herself, asks permission.', ar: 'قبل اللمس، تطرق ممرضة وتعرف بنفسها وتطلب إذناً.' },
    optionRationales: [
      { en: 'A room number erases personhood rather than expressing caring.', ar: 'رقم غرفة يمحو الشخصية بدلاً من التعبير عن الرعاية.' },
      { en: 'Silent task completion treats patient as object, not person.', ar: 'إكمال مهام صامتاً يعامل المريض كشيء، لا شخصاً.' },
      { en: 'Correct — knocking, naming herself and asking permission recognise dignity and control.', ar: 'صحيح — الطرق وتسمية نفسها وطلب الإذن يعترف بالكرامة والسيطرة.' },
      { en: 'Waiting until discharge withholds explanation needed throughout care.', ar: 'الانتظار حتى الخروج يحجب شرحاً مطلوباً طوال الرعاية.' },
    ],
  },
  'q-L01-015-08': {
    vignette: { en: 'Skilled wound care is delivered with presence and gentleness.', ar: 'تُقدم رعاية جرح ماهرة بحضور ولطف.' },
    optionRationales: [
      { en: 'Caring and curing occur together in competent compassionate practice.', ar: 'تحدث الرعاية والشفاء معاً في ممارسة كفؤة رحيمة.' },
      { en: 'Caring does not replace curing; both belong in nursing.', ar: 'الرعاية لا تحل محل الشفاء؛ كلاهما في التمريض.' },
      { en: 'Ranking curing above caring repeats the split Watson rejected.', ar: 'ترتيب الشفاء فوق الرعاية يكرر الانقسام الذي رفضته واتسون.' },
      { en: 'Correct — they are not opposites, and competence itself expresses caring.', ar: 'صحيح — ليسا ضدين، والكفاءة نفسها تعبر عن الرعاية.' },
    ],
  },
  'q-L01-015-09': {
    vignette: { en: 'A nurse protects rest and supervision to keep caring well.', ar: 'تحمي ممرضة الراحة والإشراف لتستمر بالرعاية جيداً.' },
    optionRationales: [
      { en: 'Sustainability makes breaks necessary, not less needed over time.', ar: 'الاستدامة تجعل الاستراحات ضرورية، لا أقل حاجة عبر الوقت.' },
      { en: 'Correct — unsustainable caring becomes resentment or detachment patients notice.', ar: 'صحيح — رعاية غير مستدامة تصبح استياءً أو انفصالاً يلاحظه المرضى.' },
      { en: 'Paperwork burden is not why sustainability belongs in theory.', ar: 'عبء الأوراق ليس سبب انتماء الاستدامة للنظرية.' },
      { en: 'Supervision supports sustainability; self-care does not replace it.', ar: 'الإشراف يدعم الاستدامة؛ الرعاية الذاتية لا تحل محله.' },
    ],
  },
  'q-L01-015-10': {
    vignette: { en: 'A dying man asks whether his life had meaning.', ar: 'يسأل رجل يحتضر هل كان لحياته معنى.' },
    optionRationales: [
      { en: 'Creative problem solving alone avoids the existential question asked.', ar: 'حل مشكلات إبداعي وحده يتجنب السؤال الوجودي المطروح.' },
      { en: 'Teaching a skill misses his need for meaning and presence.', ar: 'تعليم مهارة يفوت حاجته للمعنى والحضور.' },
      { en: 'Protective environment helps, but question needs spiritual existential space.', ar: 'بيئة حامية تساعد، لكن السؤال يحتاج مساحة روحية وجودية.' },
      { en: 'Correct — allowing spiritual existential questions is the applying carative factor.', ar: 'صحيح — السماح بأسئلة روحية وجودية هو عامل الرعاية المنطبق.' },
    ],
  },
  'q-L01-015-11': {
    vignette: { en: 'Years later, a nurse still remembers one brief patient encounter.', ar: 'بعد سنوات، ما زالت ممرضة تتذكر لقاء مريض قصيراً واحداً.' },
    optionRationales: [
      { en: 'Privacy can help, but caring moments happen in shared bays too.', ar: 'الخصوصية قد تساعد، لكن لحظات الرعاية تحدث في عنابر مشتركة أيضاً.' },
      { en: 'The nurse is changed too; benefit is not patient only.', ar: 'تتغير الممرضة أيضاً؛ الفائدة ليست للمريض فقط.' },
      { en: 'Correct — a caring moment changes both patient and nurse involved.', ar: 'صحيح — لحظة رعاية تغير المريض والممرضة المشاركين معاً.' },
      { en: 'Many caring moments arise unplanned during ordinary bedside care.', ar: 'تنشأ لحظات رعاية كثيرة دون تخطيط أثناء رعاية سرير عادية.' },
    ],
  },
  'q-L01-015-12': {
    vignette: { en: 'Tasks finish on time, yet patient feels unseen and rushed.', ar: 'تنتهي المهام في وقتها، لكن المريض يشعر بأنه غير مرئي ومستعجل.' },
    optionRationales: [
      { en: 'Correct — how patient experienced care best tests whether it was caring.', ar: 'صحيح — كيف عاش المريض الرعاية أفضل اختبار هل كانت رعاية حانية.' },
      { en: 'Task counts measure completion, not feeling seen or respected.', ar: 'عدد المهام يقيس الإكمال، لا الشعور بالرؤية أو الاحترام.' },
      { en: 'Shift length says nothing about quality of caring presence.', ar: 'طول المناوبة لا يقول شيئاً عن جودة حضور الرعاية.' },
      { en: 'A complete chart can coexist with cold impersonal care.', ar: 'سجل مكتمل قد يتعايش مع رعاية باردة غير شخصية.' },
    ],
  },
  // quiz-NV-L01-016 — Benner’s Novice to Expert Model
  'q-L01-016-01': {
    vignette: { en: 'An experienced nurse recognises subtle deterioration patterns quickly.', ar: 'تتعرف ممرضة خبيرة على أنماط تدهور خفية بسرعة.' },
    optionRationales: [
      { en: 'Textbooks give knowledge, but expertise needs varied real situations.', ar: 'الكتب تعطي معرفة، لكن الخبرة تحتاج مواقف حقيقية متنوعة.' },
      { en: 'Years alone can repeat narrow experience without building expertise.', ar: 'سنوات وحدها قد تكرر خبرة ضيقة دون بناء خبرة حقيقية.' },
      { en: 'Correct — experience with many real situations builds pattern recognition expertise.', ar: 'صحيح — الخبرة بمواقف حقيقية كثيرة تبني خبرة التعرف على الأنماط.' },
      { en: 'A senior title may reflect management, not clinical expertise.', ar: 'لقب رفيع قد يعكس إدارة، لا خبرة سريرية.' },
    ],
  },
  'q-L01-016-02': {
    vignette: { en: 'A new graduate follows every rule literally and seeks checks.', ar: 'خريجة جديدة تتبع كل قاعدة حرفياً وتطلب مراجعة.' },
    optionRationales: [
      { en: 'Correct — rule-following without context and frequent checking describes a novice.', ar: 'صحيح — اتباع قواعد دون سياق ومراجعة متكررة يصف مبتدئة.' },
      { en: 'Intuition from pattern recognition belongs to expert practice stage.', ar: 'الحدس من التعرف على الأنماط ينتمي لمرحلة الخبيرة.' },
      { en: 'Seeing wholes is proficient practice, beyond novice rule dependence.', ar: 'رؤية الكل ممارسة بارعة، تتجاوز اعتماد المبتدئة على القواعد.' },
      { en: 'Teaching others requires judgement novices have not yet developed.', ar: 'تعليم الآخرين يتطلب حكماً لم تطوره المبتدئات بعد.' },
    ],
  },
  'q-L01-016-03': {
    vignette: { en: 'A nurse plans deliberately and owns outcomes of her caseload.', ar: 'تخطط ممرضة بتعمد وتتحمل نتائج حالاتها.' },
    optionRationales: [
      { en: 'Experts grasp wholes intuitively, beyond deliberate planning stage described.', ar: 'الخبيرات يدركن الكل حدسياً، بعد مرحلة التخطيط المتعمد الموصوفة.' },
      { en: 'Novices follow rules and need guidance, not owned planning.', ar: 'المبتدئات يتبعن قواعد ويحتجن توجيهاً، لا تخطيطاً مملوكاً.' },
      { en: 'Correct — competent stage shows deliberate planning and responsibility for outcomes.', ar: 'صحيح — مرحلة الكفؤة تظهر تخطيطاً متعمداً ومسؤولية عن النتائج.' },
      { en: 'Advanced beginners notice aspects but still need support prioritising.', ar: 'المبتدئات المتقدمات يلاحظن جوانب لكن يحتجن دعم ترتيب أولويات.' },
    ],
  },
  'q-L01-016-04': {
    vignette: { en: 'A nurse senses whole situation shifting before numbers change.', ar: 'تشعر ممرضة بالموقف كله يتحول قبل تغير الأرقام.' },
    optionRationales: [
      { en: 'Avoiding responsibility contradicts growing ownership in later stages.', ar: 'تجنب المسؤولية يناقض ملكية نامية في مراحل لاحقة.' },
      { en: 'Needing rules for everything is novice, not proficient practice.', ar: 'الحاجة لقواعد لكل شيء مبتدئة، لا ممارسة بارعة.' },
      { en: 'Correct — seeing wholes and noticing change distinguishes proficient nurse practice.', ar: 'صحيح — رؤية الكل وملاحظة التغيير تميز ممارسة الممرضة البارعة.' },
      { en: 'Protocol-only work lacks holistic grasp proficient nurses show.', ar: 'عمل بروتوكول فقط يفتقد إدراكاً شمولياً تظهره البارعات.' },
    ],
  },
  'q-L01-016-05': {
    vignette: { en: 'An expert feels uneasy before observations confirm deterioration clearly.', ar: 'تشعر خبيرة بعدم ارتياح قبل تأكيد المراقبات التدهور بوضوح.' },
    optionRationales: [
      { en: 'Correct — pattern recognition from many previous cases underlies expert intuition.', ar: 'صحيح — التعرف على أنماط من حالات سابقة كثيرة أساس حدس الخبيرة.' },
      { en: 'Benner demystifies intuition; it is learned, not mystical gift.', ar: 'تفكك بينر غموض الحدس؛ إنه متعلم، لا موهبة غامضة.' },
      { en: 'Random guessing lacks the case experience behind expert unease.', ar: 'تخمين عشوائي يفتقد خبرة حالات وراء عدم ارتياح الخبيرة.' },
      { en: 'Blind policy following is rule dependence, opposite expert grasp.', ar: 'اتباع سياسة أعمى اعتماد قواعد، عكس إدراك الخبيرة.' },
    ],
  },
  'q-L01-016-06': {
    vignette: { en: 'An expert says a patient looks unwell without clear numbers.', ar: 'تقول خبيرة إن مريضاً يبدو غير بخير دون أرقام واضحة.' },
    optionRationales: [
      { en: 'Delay until tomorrow risks deterioration she has already sensed.', ar: 'التأخير لغد يخاطر بتدهور شعرت به بالفعل.' },
      { en: 'Waiting for routine round ignores early warning pattern recognition.', ar: 'انتظار جولة روتينية يتجاهل تعرفاً مبكراً على نمط تحذير.' },
      { en: 'Unexplained intuition is hard for team to act upon.', ar: 'حدس غير مفسر يصعب على الفريق التصرف بناءً عليه.' },
      { en: 'Correct — name observable signs, measure them, and escalate accordingly promptly.', ar: 'صحيح — سم العلامات القابلة للملاحظة، قسها، وصعد وفقاً لذلك فوراً.' },
    ],
  },
  'q-L01-016-07': {
    vignette: { en: 'An intensive care expert starts work in mental health nursing.', ar: 'تبدأ خبيرة عناية مركزة عملاً في تمريض صحة نفسية.' },
    optionRationales: [
      { en: 'Expertise does not transfer whole into unfamiliar specialty domains.', ar: 'الخبرة لا تنتقل كاملة لتخصصات غير مألوفة.' },
      { en: 'Correct — stages are domain specific; expert here can be novice there.', ar: 'صحيح — المراحل خاصة بالمجال؛ خبيرة هنا قد تكون مبتدئة هناك.' },
      { en: 'Time threshold does not erase domain specificity of expertise.', ar: 'حد زمني لا يمحو خصوصية مجال الخبرة.' },
      { en: 'Domain specificity applies in clinical roles, not teaching only.', ar: 'خصوصية المجال تنطبق أدواراً سريرية، لا تعليماً فقط.' },
    ],
  },
  'q-L01-016-08': {
    vignette: { en: 'A competent nurse manages caseload but still misses subtle cues.', ar: 'تدبر ممرضة كفؤة حالات لكنها تفوت إشارات خفية.' },
    optionRationales: [
      { en: 'Step-by-step instructions suit novices and would hold her back.', ar: 'تعليمات خطوة بخطوة تناسب مبتدئات وستعيقها.' },
      { en: 'Correct — responsibility with safety net and reasoning feedback grows competence.', ar: 'صحيح — مسؤولية بشبكة أمان وتغذية تفكير تنمي الكفاءة.' },
      { en: 'No supervision removes safety net while judgement still develops.', ar: 'غياب إشراف يزيل شبكة أمان بينما يتطور الحكم.' },
      { en: 'Removing decisions prevents ownership competent stage needs to grow.', ar: 'إزالة قرارات تمنع ملكية تحتاجها مرحلة الكفؤة للنمو.' },
    ],
  },
  'q-L01-016-09': {
    vignette: { en: 'A junior questions an expert assessment during ward round.', ar: 'تسائل مبتدئة تقييم خبيرة أثناء جولة جناح.' },
    optionRationales: [
      { en: 'Every stage needs review; expertise does not end questioning.', ar: 'كل مرحلة تحتاج مراجعة؛ الخبرة لا تنهي المساءلة.' },
      { en: 'Experts are often right, but not immune from error.', ar: 'الخبيرات غالباً مصيبات، لكن لسن محصنات من خطأ.' },
      { en: 'Respectful challenge protects patients and sharpens expert judgement.', ar: 'تحد محترم يحمي المرضى ويشحذ حكم الخبيرة.' },
      { en: 'Correct — overconfidence and pattern mismatch make expert questioning necessary.', ar: 'صحيح — ثقة زائدة وعدم تطابق نمط يجعلان مساءلة الخبيرة ضرورية.' },
    ],
  },
  'q-L01-016-10': {
    vignette: { en: 'A novice is left alone with an unfamiliar deteriorating patient.', ar: 'تُترك مبتدئة وحدها مع مريض متدهور غير مألوف.' },
    optionRationales: [
      { en: 'Correct — novices cannot yet judge which rule fits new situations.', ar: 'صحيح — لا تستطيع المبتدئات بعد الحكم أي قاعدة تناسب مواقف جديدة.' },
      { en: 'Laziness is not Benner explanation; inexperience with context is.', ar: 'الكسل ليس تفسير بينر؛ قلة خبرة بالسياق هي التفسير.' },
      { en: 'Novices usually need help and checking, not refuse it.', ar: 'تحتاج المبتدئات عادة مساعدة ومراجعة، لا يرفضنها.' },
      { en: 'Hidden knowledge is not issue; interpreting unexpected findings is.', ar: 'معرفة مخفية ليست القضية؛ تفسير نتائج غير متوقعة هو القضية.' },
    ],
  },
  'q-L01-016-11': {
    vignette: { en: 'A proficient nurse debriefs a complex family meeting afterwards.', ar: 'تناقش ممرضة بارعة اجتماع عائلة معقداً بعده.' },
    optionRationales: [
      { en: 'Feedback still refines judgement even at proficient stage practice.', ar: 'التغذية ما زالت تصقل الحكم حتى في ممارسة بارعة.' },
      { en: 'Rule checklists suit novices who cannot yet prioritise context.', ar: 'قوائم قواعد تناسب مبتدئات لا يستطعن ترتيب سياق بعد.' },
      { en: 'Protocol reminders ignore her holistic reading needing comparison.', ar: 'تذكيرات بروتوكول تتجاهل قراءتها الشمولية المحتاجة مقارنة.' },
      { en: 'Correct — comparing interpretations with others refines proficient clinical judgement best.', ar: 'صحيح — مقارنة تفسيرات مع آخرين تصقل حكماً سريرياً بارعاً أفضل.' },
    ],
  },
  'q-L01-016-12': {
    vignette: { en: 'A manager assigns patients according to each nurse stage.', ar: 'يوزع مدير مرضى وفق مرحلة كل ممرضة.' },
    optionRationales: [
      { en: 'Promotion ranking alone wastes model value for daily safety.', ar: 'ترتيب ترقية وحده يهدر قيمة نموذج لسلامة يومية.' },
      { en: 'Correct — matching support, assignment and feedback to skill is practical value.', ar: 'صحيح — مطابقة دعم وتوزيع وتغذية للمهارة هي القيمة العملية.' },
      { en: 'Supervision needs vary by stage; model never removes it.', ar: 'احتياجات إشراف تختلف بالمرحلة؛ النموذج لا يزيله أبداً.' },
      { en: 'Stages describe situated skill development, not general intelligence ranking.', ar: 'المراحل تصف تطور مهارة موقفية، لا ترتيب ذكاء عام.' },
    ],
  },
};
