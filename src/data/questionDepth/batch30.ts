/**
 * Phase 30 question depth, batch 30 — quiz-NV-L14-002 (Triage),
 * quiz-NV-L14-003 (Mass Casualty Triage), quiz-NV-L14-006 (Suctioning),
 * quiz-NV-L14-015 (Septic Shock), quiz-NV-L14-017 (Sepsis Bundles and
 * Early Goal-Directed Care) and quiz-NV-L14-018 (Major Trauma).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH30_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L14-002 — Triage
  'q-L14-002-01': {
    vignette: { en: 'An ambulance patient arrives unable to protect the airway and the team prepares to intubate at once.', ar: 'مريض إسعاف يصل عاجزاً عن حماية مجرى الهواء والفريق يستعد للتنبيب فوراً.' },
    optionRationales: [
      { en: 'Correct — needing an immediate life-saving intervention on arrival defines the highest ESI level.', ar: 'صحيح — الحاجة لتدخل منقذ للحياة فوراً عند الوصول تعرّف أعلى مستوى في مؤشر خطورة الطوارئ.' },
      { en: 'Level 2 is for patients who should not wait, but this patient needs intervention now, not soon.', ar: 'المستوى الثاني لمن لا يجب أن ينتظر، لكن هذا المريض يحتاج تدخلاً الآن لا قريباً.' },
      { en: 'Level 3 is decided by resource counting in stable patients, which never applies here.', ar: 'المستوى الثالث يُحسم بعدّ الموارد في المرضى المستقرين، وهو لا ينطبق هنا أبداً.' },
      { en: 'Level 5 means no resources are needed, the opposite of an emergency airway intervention.', ar: 'المستوى الخامس يعني عدم الحاجة لموارد، وهو عكس تدخل طارئ لمجرى الهواء.' },
    ],
  },
  'q-L14-002-02': {
    vignette: { en: 'A triage nurse sorts a patient with new confusion whose vital signs still look reassuring.', ar: 'ممرضة فرز تصنّف مريضاً بارتباك جديد بينما علاماته الحيوية تبدو مطمئنة بعد.' },
    optionRationales: [
      { en: 'Needing two resources describes level 3, and only after danger criteria are excluded.', ar: 'الحاجة لموردين تصف المستوى الثالث، وبعد نفي معايير الخطر فقط.' },
      { en: 'A minor complaint belongs at the low-acuity end, not in the danger category.', ar: 'الشكوى البسيطة تنتمي لطرف الحدة المنخفضة، لا لفئة الخطر.' },
      { en: 'Needing no resources is level 5, reserved for the least urgent presentations.', ar: 'عدم الحاجة لموارد هو المستوى الخامس، المحفوظ لأقل الحالات إلحاحاً.' },
      { en: 'Correct — high risk, new confusion or severe pain means the patient should not wait, which is level 2.', ar: 'صحيح — الخطر العالي أو الارتباك الجديد أو الألم الشديد يعني أن المريض لا يجب أن ينتظر، وهو المستوى الثاني.' },
    ],
  },
  'q-L14-002-03': {
    vignette: { en: 'A stable patient with abdominal discomfort is expected to need cardiac tracing and laboratory work.', ar: 'مريض مستقر بانزعاج بطني يُتوقع أن يحتاج تخطيط قلب وفحوصاً مخبرية.' },
    optionRationales: [
      { en: 'Correct — two or more expected resources place a stable patient without danger criteria at level 3.', ar: 'صحيح — موردان متوقعان أو أكثر يضعان المريض المستقر دون معايير خطر في المستوى الثالث.' },
      { en: 'Level 2 requires a should-not-wait danger criterion, which this stable patient does not have.', ar: 'المستوى الثاني يتطلب معيار خطر يمنع الانتظار، وهو غير موجود لدى هذا المريض المستقر.' },
      { en: 'Level 4 is for exactly one expected resource, but two are predicted here.', ar: 'المستوى الرابع لمورد متوقع واحد بالضبط، لكن المتوقع هنا موردان.' },
      { en: 'Level 5 means no resources at all, yet investigations are clearly expected.', ar: 'المستوى الخامس يعني لا موارد إطلاقاً، بينما الفحوص متوقعة بوضوح.' },
    ],
  },
  'q-L14-002-04': {
    vignette: { en: 'A student counts what the department will use for a patient and asks which item is a resource.', ar: 'طالب يعدّ ما سيستخدمه القسم لمريض ويسأل أي عنصر يُعد مورداً.' },
    optionRationales: [
      { en: 'The physical examination happens for everyone and is never counted as a resource.', ar: 'الفحص البدني يحدث للجميع ولا يُحسب مورداً أبداً.' },
      { en: 'Correct — intravenous fluids are on the ESI resource list, unlike examination or oral medication.', ar: 'صحيح — السوائل الوريدية على قائمة موارد مؤشر الخطورة، بخلاف الفحص أو الدواء الفموي.' },
      { en: 'Oral analgesia is explicitly not counted, because it needs no department resource.', ar: 'المسكن الفموي لا يُحسب صراحة، لأنه لا يحتاج مورداً من القسم.' },
      { en: 'Tetanus prophylaxis is excluded from resource counting in the ESI rules.', ar: 'الوقاية من الكزاز مستثناة من عدّ الموارد في قواعد مؤشر الخطورة.' },
    ],
  },
  'q-L14-002-05': {
    vignette: { en: 'An older man who takes an anticoagulant fell, struck his head, and now insists he feels fine.', ar: 'رجل مسن يتناول مضاد تخثر سقط واصطدم رأسه، ويصر الآن أنه يشعر بخير.' },
    optionRationales: [
      { en: 'Level 4 would leave a possible intracranial bleed waiting behind minor cases.', ar: 'المستوى الرابع سيترك نزيفاً محتملاً داخل الجمجمة ينتظر خلف حالات بسيطة.' },
      { en: 'Level 5 assumes no resources and no risk, neither of which fits this presentation.', ar: 'المستوى الخامس يفترض لا موارد ولا خطر، ولا يناسب أيٌّ منهما هذه الحالة.' },
      { en: 'Correct — anticoagulation with a head strike is high risk even when the patient looks well, so level 2.', ar: 'صحيح — مضاد التخثر مع اصطدام الرأس خطر عالٍ حتى لو بدا المريض بخير، لذا المستوى الثاني.' },
      { en: 'Level 3 by resources ignores the danger criterion that must be decided first.', ar: 'المستوى الثالث بعدّ الموارد يتجاهل معيار الخطر الذي يجب حسمه أولاً.' },
    ],
  },
  'q-L14-002-06': {
    vignette: { en: 'A patient rates abdominal pain as severe while every measured vital sign remains normal.', ar: 'مريض يقيّم ألم البطن بأنه شديد بينما كل علامة حيوية مقاسة تبقى طبيعية.' },
    optionRationales: [
      { en: 'Level 5 is for no-resource minor presentations, never for severe pain.', ar: 'المستوى الخامس لحالات بسيطة بلا موارد، وليس للألم الشديد أبداً.' },
      { en: 'Level 3 by resources alone misses that severe pain is itself a danger criterion.', ar: 'المستوى الثالث بالموارد وحدها يفوّت أن الألم الشديد نفسه معيار خطر.' },
      { en: 'Level 4 assumes one resource and low urgency, which severe pain contradicts.', ar: 'المستوى الرابع يفترض مورداً واحداً وإلحاحاً منخفضاً، وهو ما يناقضه الألم الشديد.' },
      { en: 'Correct — severe pain meets the should-not-wait criterion for level 2 regardless of vital signs.', ar: 'صحيح — الألم الشديد يحقق معيار عدم الانتظار للمستوى الثاني بغض النظر عن العلامات الحيوية.' },
    ],
  },
  'q-L14-002-07': {
    vignette: { en: 'A department reviews triage errors and asks which harm misuse of the scale mainly causes.', ar: 'قسم يراجع أخطاء الفرز ويسأل ما الضرر الرئيسي الذي يسببه سوء استخدام المقياس.' },
    optionRationales: [
      { en: 'Correct — under-triaging sepsis and cardiac events delays time-critical treatment for patients who look stable.', ar: 'صحيح — خفض فرز الإنتان وأحداث القلب يؤخر علاجاً حساساً للوقت لمرضى يبدون مستقرين.' },
      { en: 'Staffing numbers are a management issue, not the clinical harm of wrong triage levels.', ar: 'أعداد الطاقم مسألة إدارية، لا الضرر السريري لمستويات فرز خاطئة.' },
      { en: 'Shorter waits would be a benefit, and misuse usually lengthens waits for the sickest.', ar: 'قصر الانتظار سيكون فائدة، وسوء الاستخدام عادة يطيل الانتظار للأشد مرضاً.' },
      { en: 'Documentation volume is trivial beside delayed treatment of life-threatening illness.', ar: 'حجم التوثيق تافه بجانب تأخر علاج مرض مهدد للحياة.' },
    ],
  },
  'q-L14-002-08': {
    vignette: { en: 'A patient with a twisted ankle needs one imaging study and nothing else from the department.', ar: 'مريض بالتواء كاحل يحتاج دراسة تصوير واحدة ولا شيء آخر من القسم.' },
    optionRationales: [
      { en: 'Level 2 needs a danger criterion, and a simple ankle injury has none.', ar: 'المستوى الثاني يحتاج معيار خطر، وإصابة كاحل بسيطة ليس فيها أيٌّ منه.' },
      { en: 'Level 3 requires two or more resources, but only one is expected here.', ar: 'المستوى الثالث يتطلب موردين أو أكثر، لكن المتوقع هنا واحد فقط.' },
      { en: 'Correct — exactly one expected resource with no danger criteria is level 4.', ar: 'صحيح — مورد متوقع واحد بالضبط دون معايير خطر هو المستوى الرابع.' },
      { en: 'Level 1 is reserved for immediate life-saving intervention, not ankle imaging.', ar: 'المستوى الأول محفوظ لتدخل منقذ للحياة فوراً، لا لتصوير كاحل.' },
    ],
  },
  'q-L14-002-09': {
    vignette: { en: 'A new triage nurse asks when counting expected resources is allowed to decide the level.', ar: 'ممرضة فرز جديدة تسأل متى يُسمح بعدّ الموارد المتوقعة لحسم المستوى.' },
    optionRationales: [
      { en: 'Resource counting never overrides danger; danger questions are answered first.', ar: 'عدّ الموارد لا يتجاوز الخطر أبداً؛ أسئلة الخطر تُجاب أولاً.' },
      { en: 'Level 1 is decided by immediate life-saving need, before any counting begins.', ar: 'المستوى الأول يُحسم بالحاجة المنقذة للحياة فوراً، قبل بدء أي عدّ.' },
      { en: 'Correct — counting applies only when there is no life-saving need and no should-not-wait criterion.', ar: 'صحيح — العدّ ينطبق فقط عند غياب الحاجة المنقذة للحياة ومعيار عدم الانتظار.' },
      { en: 'Only listed resources count; counting every task inflates the level wrongly.', ar: 'الموارد المدرجة فقط تُحسب؛ عدّ كل مهمة يضخّم المستوى خطأً.' },
    ],
  },
  'q-L14-002-10': {
    vignette: { en: 'While waiting, a level 3 patient turns pale and clammy and no longer answers clearly.', ar: 'أثناء الانتظار، يصبح مريض المستوى الثالث شاحباً ومتعرقاً بارداً ولم يعد يجيب بوضوح.' },
    optionRationales: [
      { en: 'Keeping the old level ignores new signs of shock or hypoxia that change everything.', ar: 'إبقاء المستوى القديم يتجاهل علامات جديدة للصدمة أو نقص الأكسجة تغيّر كل شيء.' },
      { en: 'Sending a deteriorating patient home risks collapse without any assessment.', ar: 'إرسال مريض متدهور إلى المنزل يخاطر بانهياره دون أي تقييم.' },
      { en: 'Water and delay treat nothing and risk aspiration in a confused patient.', ar: 'الماء والتأخير لا يعالجان شيئاً ويخاطران بالاستنشاق لدى مريض مرتبك.' },
      { en: 'Correct — new pallor, clamminess and confusion mean possible deterioration needing immediate reassessment.', ar: 'صحيح — الشحوب الجديد والتعرق البارد والارتباك تعني تدهوراً محتملاً يحتاج إعادة تقييم فورية.' },
    ],
  },
  'q-L14-002-11': {
    vignette: { en: 'A non-verbal child arrives distressed and the nurse cannot assess the presentation reliably.', ar: 'طفل غير ناطق يصل مضطرباً والممرضة لا تستطيع تقييم حالته بموثوقية.' },
    optionRationales: [
      { en: 'Correct — when danger cannot be excluded because assessment is unreliable, the child should not wait.', ar: 'صحيح — عندما لا يمكن نفي الخطر لأن التقييم غير موثوق، لا يجب أن ينتظر الطفل.' },
      { en: 'Level 5 assumes a minor no-resource problem, which cannot be assumed here.', ar: 'المستوى الخامس يفترض مشكلة بسيطة بلا موارد، وهو ما لا يمكن افتراضه هنا.' },
      { en: 'Leaving an unassessable child waiting risks missing a time-critical illness.', ar: 'ترك طفل لا يمكن تقييمه منتظراً يخاطر بتفويت مرض حساس للوقت.' },
      { en: 'A default level 3 still makes the child wait despite unexcluded danger.', ar: 'مستوى ثالث افتراضي ما زال يجعل الطفل ينتظر رغم خطر غير منفي.' },
    ],
  },
  'q-L14-002-12': {
    vignette: { en: 'Two nurses trained in different triage systems compare how each tool reaches a priority.', ar: 'ممرضتان مدربتان على نظامي فرز مختلفين تقارنان كيف يصل كل أداة إلى أولوية.' },
    optionRationales: [
      { en: 'Both systems use clinical signs; neither ignores the patient’s physiology.', ar: 'كلا النظامين يستخدم العلامات السريرية؛ ولا أيٌّ منهما يتجاهل فسيولوجيا المريض.' },
      { en: 'Correct — ESI uses intervention need, danger and resources; Manchester uses flow charts and discriminators.', ar: 'صحيح — مؤشر الخطورة يستخدم حاجة التدخل والخطر والموارد؛ ومانشستر يستخدم مخططات تدفق ومميّزات.' },
      { en: 'ESI is an all-age emergency scale, not a children-only tool.', ar: 'مؤشر الخطورة مقياس طوارئ لكل الأعمار، لا أداة للأطفال فقط.' },
      { en: 'Manchester triage assigns priority categories with target waiting times.', ar: 'فرز مانشستر يعيّن فئات أولوية بأزمنة انتظار مستهدفة.' },
    ],
  },
  // quiz-NV-L14-003 — Mass Casualty Triage
  'q-L14-003-01': {
    vignette: { en: 'Casualties far outnumber the rescuers and the incident commander states the sorting principle.', ar: 'المصابون يفوقون المنقذين بكثير وقائد الحادث يعلن مبدأ الفرز.' },
    optionRationales: [
      { en: 'Treating the most seriously injured first regardless of outcome can consume resources others need to live.', ar: 'علاج الأشد إصابة أولاً بغض النظر عن النتيجة قد يستهلك موارد يحتاجها آخرون للعيش.' },
      { en: 'Full documentation matters later; it cannot be the goal while casualties wait untreated.', ar: 'التوثيق الكامل يهم لاحقاً؛ لا يمكن أن يكون الهدف بينما المصابون ينتظرون دون علاج.' },
      { en: 'Correct — when resources are overwhelmed, the goal is the most good for the most patients.', ar: 'صحيح — عندما تُغمر الموارد، الهدف هو أكبر خير لأكبر عدد من المرضى.' },
      { en: 'Sending everyone to the nearest hospital overwhelms it and abandons sorting altogether.', ar: 'إرسال الجميع لأقرب مستشفى يغرقه ويتخلى عن الفرز تماماً.' },
    ],
  },
  'q-L14-003-02': {
    vignette: { en: 'A nurse begins START sorting among adult casualties scattered across a crash scene.', ar: 'ممرضة تبدأ فرز ستارت بين مصابين بالغين منتشرين في موقع حادث.' },
    optionRationales: [
      { en: 'Names are recorded later; identity does not sort urgency in the first seconds.', ar: 'الأسماء تُسجل لاحقاً؛ الهوية لا تفرز الإلحاح في الثواني الأولى.' },
      { en: 'Allergies matter for treatment, but not before the walking wounded are cleared.', ar: 'الحساسيات تهم للعلاج، لكن ليس قبل إخلاء الجرحى القادرين على المشي.' },
      { en: 'Pain location is assessed after sorting, not as the opening question.', ar: 'موضع الألم يُقيّم بعد الفرز، لا كسؤال افتتاحي.' },
      { en: 'Correct — asking who can walk moves the walking wounded out first and clears the scene.', ar: 'صحيح — سؤال من يستطيع المشي يُخرج الجرحى القادرين على المشي أولاً ويخلي الموقع.' },
    ],
  },
  'q-L14-003-03': {
    vignette: { en: 'A non-walking adult casualty still does not breathe after the airway is repositioned.', ar: 'مصاب بالغ لا يمشي ما زال لا يتنفس بعد إعادة وضع مجرى الهواء.' },
    optionRationales: [
      { en: 'Red is for salvageable immediate casualties; apnoea after repositioning is not sorted red in adults.', ar: 'الأحمر للمصابين الفوريين القابلين للإنقاذ؛ توقف التنفس بعد إعادة الوضع لا يُفرز أحمر في البالغين.' },
      { en: 'Yellow means delayed but breathing; this casualty is not breathing at all.', ar: 'الأصفر يعني مؤجلاً لكنه يتنفس؛ هذا المصاب لا يتنفس إطلاقاً.' },
      { en: 'Correct — in adult START, apnoea persisting after airway repositioning is categorised black.', ar: 'صحيح — في ستارت للبالغين، توقف التنفس المستمر بعد إعادة وضع مجرى الهواء يُصنف أسود.' },
      { en: 'Green is the walking wounded, the opposite of an apnoeic casualty.', ar: 'الأخضر هو الجرحى القادرون على المشي، وهو عكس مصاب متوقف التنفس.' },
    ],
  },
  'q-L14-003-04': {
    vignette: { en: 'A casualty who cannot walk is breathing very fast while the nurse counts the rate.', ar: 'مصاب لا يستطيع المشي يتنفس بسرعة كبيرة بينما الممرضة تعدّ المعدل.' },
    optionRationales: [
      { en: 'Green requires walking with minor injury, which rapid breathing contradicts.', ar: 'الأخضر يتطلب المشي مع إصابة بسيطة، وهو ما يناقضه التنفس السريع.' },
      { en: 'Yellow is for serious injury without immediate criteria; this rate is an immediate criterion.', ar: 'الأصفر لإصابة خطيرة دون معايير فورية؛ هذا المعدل معيار فوري.' },
      { en: 'Correct — a respiratory rate above the START threshold is an immediate, red criterion.', ar: 'صحيح — معدل تنفس فوق عتبة ستارت معيار فوري أحمر.' },
      { en: 'Black is for apnoea after repositioning, not for fast breathing.', ar: 'الأسود لتوقف التنفس بعد إعادة الوضع، لا للتنفس السريع.' },
    ],
  },
  'q-L14-003-05': {
    vignette: { en: 'A breathing casualty has noticeably delayed capillary refill when the nail bed is pressed.', ar: 'مصاب يتنفس لديه امتلاء شعري متأخر بوضوح عند ضغط فراش الظفر.' },
    optionRationales: [
      { en: 'Green walking wounded do not show signs of poor perfusion like this.', ar: 'الجرحى الخضر القادرون على المشي لا يظهرون علامات ضعف تروية كهذه.' },
      { en: 'Yellow assumes adequate perfusion; delayed refill removes that assumption.', ar: 'الأصفر يفترض تروية كافية؛ الامتلاء المتأخر يزيل ذلك الافتراض.' },
      { en: 'Correct — delayed capillary refill signals poor perfusion and places the casualty in red.', ar: 'صحيح — الامتلاء الشعري المتأخر يشير لضعف التروية ويضع المصاب في الأحمر.' },
      { en: 'Black requires apnoea after airway repositioning, absent in this casualty.', ar: 'الأسود يتطلب توقف تنفس بعد إعادة وضع مجرى الهواء، وهو غائب لدى هذا المصاب.' },
    ],
  },
  'q-L14-003-06': {
    vignette: { en: 'Four casualties are described to the sorting nurse, who must pick the delayed category.', ar: 'تُوصف أربعة مصابين لممرضة الفرز، التي يجب أن تختار فئة المؤجل.' },
    optionRationales: [
      { en: 'Walking with a fractured wrist is minor and mobile, which sorts green.', ar: 'المشي مع كسر معصم بسيط ومتحرك، وهو ما يُفرز أخضر.' },
      { en: 'An apnoeic adult after repositioning sorts black, not delayed.', ar: 'بالغ متوقف التنفس بعد إعادة الوضع يُفرز أسود، لا مؤجلاً.' },
      { en: 'No radial pulse means failed perfusion, an immediate red criterion.', ar: 'غياب النبض الكعبري يعني فشل التروية، وهو معيار أحمر فوري.' },
      { en: 'Correct — serious injury with normal breathing, pulse and commands is yellow: delayed, not immediate.', ar: 'صحيح — إصابة خطيرة مع تنفس ونبض وأوامر طبيعية هي أصفر: مؤجل لا فوري.' },
    ],
  },
  'q-L14-003-07': {
    vignette: { en: 'An hour into the incident, tagged casualties are sorted again before transport.', ar: 'بعد ساعة من الحادث، يُفرز المصابون الموسومون مجدداً قبل النقل.' },
    optionRationales: [
      { en: 'Correct — a delayed casualty can deteriorate to immediate, so categories must be rechecked.', ar: 'صحيح — المصاب المؤجل قد يتدهور إلى فوري، لذا يجب إعادة فحص الفئات.' },
      { en: 'Paperwork is corrected in passing; deterioration is the reason for re-sorting.', ar: 'الأوراق تُصحح عابراً؛ التدهور هو سبب إعادة الفرز.' },
      { en: 'Hospital beds are allocated by receiving hospitals, not by scene re-sorting.', ar: 'أسرة المستشفيات تخصصها المستشفيات المستقبلة، لا إعادة فرز الموقع.' },
      { en: 'Colours follow physiology and change with it; they are never random.', ar: 'الألوان تتبع الفسيولوجيا وتتغير معها؛ ليست عشوائية أبداً.' },
    ],
  },
  'q-L14-003-08': {
    vignette: { en: 'While sorting, the nurse passes a casualty needing only seconds of intervention to survive.', ar: 'أثناء الفرز، تمر الممرضة بمصاب يحتاج ثواني تدخل فقط للبقاء.' },
    optionRationales: [
      { en: 'Full advanced life support per casualty stops sorting and costs other lives.', ar: 'الدعم المتقدم الكامل للحياة لكل مصاب يوقف الفرز ويكلّف حيوات أخرى.' },
      { en: 'Correct — only airway opening, haemorrhage control and positioning are done during sorting.', ar: 'صحيح — فتح مجرى الهواء وضبط النزيف والوضع فقط تُفعل أثناء الفرز.' },
      { en: 'Splinting every fracture takes minutes each and delays finding the dying.', ar: 'تجبير كل كسر يستغرق دقائق لكلٍّ ويؤخر العثور على المحتضرين.' },
      { en: 'Documenting all injuries during sorting abandons casualties still unsorted.', ar: 'توثيق كل الإصابات أثناء الفرز يتخلى عن مصابين لم يُفرزوا بعد.' },
    ],
  },
  'q-L14-003-09': {
    vignette: { en: 'In a paediatric mass casualty, a child is apnoeic when the sorting nurse reaches her.', ar: 'في حادث جماعي للأطفال، طفلة متوقفة التنفس عندما تصلها ممرضة الفرز.' },
    optionRationales: [
      { en: 'Doing nothing wastes the chance that ventilation alone restarts breathing in a child.', ar: 'عدم فعل شيء يهدر فرصة أن التهوية وحدها تعيد التنفس لدى طفل.' },
      { en: 'Prolonged compressions during sorting consume the team and are not the JumpSTART step.', ar: 'الضغطات المطولة أثناء الفرز تستهلك الفريق وليست خطوة جمب ستارت.' },
      { en: 'Correct — JumpSTART gives a brief trial of rescue breaths before categorising an apnoeic child.', ar: 'صحيح — جمب ستارت يعطي تجربة قصيرة لأنفاس إنقاذ قبل تصنيف طفل متوقف التنفس.' },
      { en: 'A drug alone does not ventilate the child, which is what apnoea needs first.', ar: 'دواء وحده لا يهوّي الطفل، وهو ما يحتاجه توقف التنفس أولاً.' },
    ],
  },
  'q-L14-003-10': {
    vignette: { en: 'Rescuers keep gathering around one dramatic casualty while others lie unattended nearby.', ar: 'المنقذون يواصلون التجمع حول مصاب درامي واحد بينما آخرون مستلقون دون رعاية بالقرب.' },
    optionRationales: [
      { en: 'Tags label categories; they do not distribute rescuers across the scene.', ar: 'البطاقات تسمّي الفئات؛ لا توزع المنقذين عبر الموقع.' },
      { en: 'Family liaison supports relatives, not deployment of clinical rescuers.', ar: 'اتصال العائلة يدعم الأقارب، لا نشر المنقذين السريريين.' },
      { en: 'Ambulance radio coordinates transport, not who works where at the scene.', ar: 'راديو الإسعاف ينسق النقل، لا من يعمل أين في الموقع.' },
      { en: 'Correct — sector assignment and access control by one commander keep resources distributed.', ar: 'صحيح — تعيين القطاعات وضبط الدخول من قائد واحد يبقيان الموارد موزعة.' },
    ],
  },
  'q-L14-003-11': {
    vignette: { en: 'A casualty with a green tag is directed toward the collection area by a volunteer.', ar: 'مصاب ببطاقة خضراء يُوجّه نحو منطقة التجميع من متطوع.' },
    optionRationales: [
      { en: 'Correct — green means minor injury in a walking casualty who can move to safety.', ar: 'صحيح — الأخضر يعني إصابة بسيطة لدى مصاب يمشي يستطيع التحرك للأمان.' },
      { en: 'Deceased casualties are categorised black, never green.', ar: 'المصابون المتوفون يُصنفون أسود، وليس أخضر أبداً.' },
      { en: 'Immediate transport is the red category, reserved for salvageable critical casualties.', ar: 'النقل الفوري هو فئة الأحمر، المحفوظة للمصابين الحرجين القابلين للإنقاذ.' },
      { en: 'Expectant care belongs to the black category in overwhelming incidents.', ar: 'الرعاية الانتظارية تنتمي لفئة الأسود في الحوادث الغامرة.' },
    ],
  },
  'q-L14-003-12': {
    vignette: { en: 'A nurse arrives first to find many casualties and only two colleagues beside her.', ar: 'ممرضة تصل أولاً لتجد مصابين كثيرين وزميلين فقط بجانبها.' },
    optionRationales: [
      { en: 'Starting CPR on one casualty abandons the rest who might be saved quickly.', ar: 'بدء الإنعاش القلبي لمصاب واحد يتخلى عن الباقين الذين قد يُنقذون بسرعة.' },
      { en: 'Correct — declare command, call resources and start rapid sorting before individual treatment.', ar: 'صحيح — أعلن القيادة واطلب الموارد وابدأ فرزاً سريعاً قبل العلاج الفردي.' },
      { en: 'Splinting fractures is delayed care while unsorted casualties may be dying.', ar: 'تجبير الكسور رعاية مؤجلة بينما مصابون غير مفروزين قد يحتضرون.' },
      { en: 'Witness interviews help investigators later, not casualties needing sorting now.', ar: 'مقابلات الشهود تساعد المحققين لاحقاً، لا مصابين يحتاجون فرزاً الآن.' },
    ],
  },
  // quiz-NV-L14-006 — Suctioning
  'q-L14-006-01': {
    vignette: { en: 'A ventilated patient has audible secretions and a weak cough that clears nothing.', ar: 'مريض على جهاز تنفس لديه إفرازات مسموعة وسعال ضعيف لا يزيل شيئاً.' },
    optionRationales: [
      { en: 'Routine timed suctioning injures mucosa and causes hypoxia without indication.', ar: 'الشفط الروتيني الموقوت يصيب الغشاء المخاطي ويسبب نقص أكسجة دون داعٍ.' },
      { en: 'Correct — suction when assessment shows retained secretions the patient cannot clear.', ar: 'صحيح — اشفط عندما يظهر التقييم إفرازات محتبسة لا يستطيع المريض إزالتها.' },
      { en: 'Once per shift is a schedule, not an assessment, and misses real need.', ar: 'مرة كل وردية جدول، لا تقييم، ويفوّت الحاجة الحقيقية.' },
      { en: 'Waiting for a request fails patients who cannot speak or signal need.', ar: 'انتظار طلب يخذل مرضى لا يستطيعون الكلام أو الإشارة للحاجة.' },
    ],
  },
  'q-L14-006-02': {
    vignette: { en: 'A hypoxic patient needs suctioning and the nurse prepares before the first pass.', ar: 'مريض ناقص الأكسجة يحتاج شفطاً والممرضة تستعد قبل المرور الأول.' },
    optionRationales: [
      { en: 'Higher pressure increases mucosal injury and atelectasis, not oxygen reserve.', ar: 'الضغط الأعلى يزيد إصابة الغشاء المخاطي والانخماص، لا احتياطي الأكسجين.' },
      { en: 'Correct — pre-oxygenating builds a reserve that covers the apnoeic period of suctioning.', ar: 'صحيح — الأكسجة المسبقة تبني احتياطياً يغطي فترة توقف التنفس أثناء الشفط.' },
      { en: 'Sedation depresses breathing and does not protect against suction hypoxia.', ar: 'التخدير يثبط التنفس ولا يحمي من نقص أكسجة الشفط.' },
      { en: 'Lying flat worsens ventilation and aspiration risk during the procedure.', ar: 'الاستلقاء المسطح يسوء التهوية وخطر الاستنشاق أثناء الإجراء.' },
    ],
  },
  'q-L14-006-03': {
    vignette: { en: 'A student keeps the catheter in while saturation begins to drift downward.', ar: 'طالب يبقي القسطرة داخلاً بينما التشبع يبدأ بالانخفاض.' },
    optionRationales: [
      { en: 'That is shorter than needed to clear secretions effectively in one pass.', ar: 'ذلك أقصر مما يلزم لإزالة الإفرازات بفعالية في مرور واحد.' },
      { en: 'Correct — each pass is limited to this maximum to prevent hypoxia and mucosal damage.', ar: 'صحيح — كل مرور محدود بهذا الحد الأقصى لمنع نقص الأكسجة وتلف الغشاء المخاطي.' },
      { en: 'That duration doubles the safe limit and invites desaturation and injury.', ar: 'تلك المدة تضاعف الحد الآمن وتدعو لانخفاض التشبع والإصابة.' },
      { en: 'A full minute of suction would severely desaturate most patients.', ar: 'دقيقة كاملة من الشفط ستخفض تشبع معظم المرضى بشدة.' },
    ],
  },
  'q-L14-006-04': {
    vignette: { en: 'The nurse advances the catheter through the artificial airway toward the secretions.', ar: 'الممرضة تقدّم القسطرة عبر مجرى الهواء الاصطناعي نحو الإفرازات.' },
    optionRationales: [
      { en: 'Suction on insertion traumatises mucosa and removes oxygen before secretions are reached.', ar: 'الشفط عند الإدخال يصيب الغشاء المخاطي ويزيل الأكسجين قبل بلوغ الإفرازات.' },
      { en: 'Correct — apply suction only during withdrawal, when the catheter is clearing secretions out.', ar: 'صحيح — طبّق الشفط أثناء السحب فقط، عندما تزيل القسطرة الإفرازات للخارج.' },
      { en: 'Continuous suction combines insertion trauma with prolonged oxygen removal.', ar: 'الشفط المستمر يجمع إصابة الإدخال مع إزالة مطولة للأكسجين.' },
      { en: 'Suction after removal clears nothing, because the catheter is already out.', ar: 'الشفط بعد الإزالة لا يزيل شيئاً، لأن القسطرة خارجة أصلاً.' },
    ],
  },
  'q-L14-006-05': {
    vignette: { en: 'During suctioning of an infant, the monitor shows the pulse slowing abruptly.', ar: 'أثناء شفط رضيع، تظهر الشاشة النبض يتباطأ فجأة.' },
    optionRationales: [
      { en: 'Vagal stimulation slows the heart rather than raising blood pressure.', ar: 'التحفيز المبهمي يبطئ القلب بدل رفع ضغط الدم.' },
      { en: 'Correct — vagal stimulation during suctioning causes bradycardia, dangerous in infants.', ar: 'صحيح — التحفيز المبهمي أثناء الشفط يسبب بطء القلب، وهو خطير في الرضع.' },
      { en: 'Temperature rise is not a vagal effect of airway suctioning.', ar: 'ارتفاع الحرارة ليس أثراً مبهمياً لشفط مجرى الهواء.' },
      { en: 'Blood glucose does not rise from vagal stimulation during suctioning.', ar: 'جلوكوز الدم لا يرتفع من التحفيز المبهمي أثناء الشفط.' },
    ],
  },
  'q-L14-006-06': {
    vignette: { en: 'An adult with a tracheostomy needs suctioning and equipment is laid out at the bedside.', ar: 'بالغ بثقب رغامي يحتاج شفطاً والمعدات مرتبة بجانب السرير.' },
    optionRationales: [
      { en: 'Reused catheters carry organisms straight past the natural airway defences.', ar: 'القساطر المعاد استخدامها تحمل الكائنات مباشرة متجاوزة دفاعات مجرى الهواء الطبيعية.' },
      { en: 'Correct — an artificial airway bypasses defences, so sterile technique and single-use catheters are used.', ar: 'صحيح — مجرى الهواء الاصطناعي يتجاوز الدفاعات، لذا تُستخدم تقنية معقمة وقساطر أحادية الاستخدام.' },
      { en: 'One catheter all shift becomes a reservoir for ventilator-associated infection.', ar: 'قسطرة واحدة طوال الوردية تصبح خزاناً لعدوى مرتبطة بجهاز التنفس.' },
      { en: 'A nasal speculum examines the nose; it plays no part in airway suctioning.', ar: 'منظار الأنف يفحص الأنف؛ لا دور له في شفط مجرى الهواء.' },
    ],
  },
  'q-L14-006-07': {
    vignette: { en: 'The nurse checks the suction regulator setting before suctioning an adult patient.', ar: 'الممرضة تفحص ضبط منظم الشفط قبل شفط مريض بالغ.' },
    optionRationales: [
      { en: 'That pressure is too weak to move secretions through the catheter.', ar: 'ذلك الضغط أضعف من أن يحرّك الإفرازات عبر القسطرة.' },
      { en: 'Correct — this moderate negative pressure clears secretions without excessive mucosal injury.', ar: 'صحيح — هذا الضغط السلبي المعتدل يزيل الإفرازات دون إصابة مفرطة للغشاء المخاطي.' },
      { en: 'That pressure causes atelectasis and mucosal injury without better clearance.', ar: 'ذلك الضغط يسبب انخماصاً وإصابة غشاء مخاطي دون إزالة أفضل.' },
      { en: 'Extreme pressure severely traumatises the airway and collapses lung units.', ar: 'الضغط الشديد يصيب مجرى الهواء بشدة وينهار وحدات الرئة.' },
    ],
  },
  'q-L14-006-08': {
    vignette: { en: 'Secretions have become thick and tenacious and suctioning is needed ever more often.', ar: 'أصبحت الإفرازات سميكة ولزجة والشفط مطلوب بوتيرة متزايدة.' },
    optionRationales: [
      { en: 'More frequent suctioning traumatises the airway and stimulates more secretion.', ar: 'الشفط الأكثر تكراراً يصيب مجرى الهواء ويحفّز مزيداً من الإفراز.' },
      { en: 'Correct — hydration and humidification thin secretions so they clear with less suctioning.', ar: 'صحيح — الترطيب والرطوبة يرقّقان الإفرازات فتُزال بشفط أقل.' },
      { en: 'Higher pressure injures mucosa and does not change secretion thickness.', ar: 'الضغط الأعلى يصيب الغشاء المخاطي ولا يغيّر سماكة الإفرازات.' },
      { en: 'Deep sedation weakens cough and makes retained secretions worse.', ar: 'التخدير العميق يضعف السعال ويجعل الإفرازات المحتبسة أسوأ.' },
    ],
  },
  'q-L14-006-09': {
    vignette: { en: 'Mid-pass, the heart rate falls sharply and the monitor alarm sounds.', ar: 'في منتصف المرور، ينخفض معدل القلب بشدة وينطلق إنذار الشاشة.' },
    optionRationales: [
      { en: 'Continuing prolongs the hypoxia or vagal stimulus causing the fall.', ar: 'الاستمرار يطيل نقص الأكسجة أو التحفيز المبهمي المسبب للانخفاض.' },
      { en: 'Correct — stop suctioning, oxygenate the patient and reassess before any further pass.', ar: 'صحيح — أوقف الشفط وأكسج المريض وأعد التقييم قبل أي مرور آخر.' },
      { en: 'Increasing suction intensifies the very stimulus slowing the heart.', ar: 'زيادة الشفط تشدّد المحفز نفسه الذي يبطئ القلب.' },
      { en: 'Documentation waits; a falling heart rate needs action first.', ar: 'التوثيق ينتظر؛ معدل قلب منخفض يحتاج فعلاً أولاً.' },
    ],
  },
  'q-L14-006-10': {
    vignette: { en: 'After suctioning, the nurse writes the entry the next shift will rely on.', ar: 'بعد الشفط، تكتب الممرضة القيد الذي ستعتمد عليه الوردية التالية.' },
    optionRationales: [
      { en: 'That entry records neither findings nor response, so it guides nothing.', ar: 'ذلك القيد لا يسجل نتائج ولا استجابة، لذا لا يوجّه شيئاً.' },
      { en: 'Correct — character, volume, passes, tolerance and saturation response guide later decisions.', ar: 'صحيح — الطابع والحجم والمرورات والتحمل واستجابة التشبع توجّه القرارات اللاحقة.' },
      { en: 'A bare statement that suction happened carries no clinical information.', ar: 'عبارة مجردة بأن الشفط حدث لا تحمل معلومة سريرية.' },
      { en: 'Dislike alone says nothing about secretions, infection or tolerance.', ar: 'عدم الإعجاب وحده لا يقول شيئاً عن الإفرازات أو العدوى أو التحمل.' },
    ],
  },
  'q-L14-006-11': {
    vignette: { en: 'A patient with neuromuscular weakness cannot cough secretions up to the airway opening.', ar: 'مريض بضعف عصبي عضلي لا يستطيع سعال الإفرازات حتى فتحة مجرى الهواء.' },
    optionRationales: [
      { en: 'Deeper sedation further weakens the cough that is already failing.', ar: 'التخدير الأعمق يضعف أكثر السعال الفاشل أصلاً.' },
      { en: 'Correct — cough assistance and positioning move secretions proximally for clearance.', ar: 'صحيح — مساعدة السعال والوضع يحرّكان الإفرازات قريباً للإزالة.' },
      { en: 'Fluid restriction thickens secretions and makes them harder to clear.', ar: 'تقييد السوائل يسمّك الإفرازات ويجعل إزالتها أصعب.' },
      { en: 'Continuous suction injures mucosa and removes oxygen without rest.', ar: 'الشفط المستمر يصيب الغشاء المخاطي ويزيل الأكسجين دون راحة.' },
    ],
  },
  'q-L14-006-12': {
    vignette: { en: 'A conscious patient needs oropharyngeal suctioning for pooled secretions.', ar: 'مريض واعٍ يحتاج شفطاً فموياً بلعومياً لإفرازات متجمعة.' },
    optionRationales: [
      { en: 'Supine and uncooperative positioning raises aspiration and trauma risk.', ar: 'الوضع المستلقي وغير المتعاون يرفع خطر الاستنشاق والإصابة.' },
      { en: 'Correct — sitting up if able, under direct vision, improves ventilation and reduces trauma.', ar: 'صحيح — الجلوس إن أمكن، تحت رؤية مباشرة، يحسّن التهوية ويقلل الإصابة.' },
      { en: 'Skipping explanation frightens the patient and loses cooperation.', ar: 'تخطي الشرح يخيف المريض ويفقد التعاون.' },
      { en: 'Sedating a conscious patient for oral suctioning endangers the airway.', ar: 'تخدير مريض واعٍ لشفط فموي يعرّض مجرى الهواء للخطر.' },
    ],
  },
  // quiz-NV-L14-015 — Septic Shock
  'q-L14-015-01': {
    vignette: { en: 'A student asks what separates sepsis from an ordinary infection with fever.', ar: 'طالب يسأل ما يفصل الإنتان عن عدوى عادية مع حمى.' },
    optionRationales: [
      { en: 'Fever with infection is common and usually causes no organ dysfunction.', ar: 'الحمى مع العدوى شائعة وعادة لا تسبب خللاً في الأعضاء.' },
      { en: 'Correct — sepsis is life-threatening organ dysfunction from a dysregulated response to infection.', ar: 'صحيح — الإنتان خلل أعضاء مهدد للحياة من استجابة غير منظمة للعدوى.' },
      { en: 'Cultures are often negative in sepsis and positivity alone is not the definition.', ar: 'المزارع غالباً سلبية في الإنتان والإيجابية وحدها ليست التعريف.' },
      { en: 'White cells rise in many infections without any organ dysfunction.', ar: 'الكريات البيضاء ترتفع في عدوى كثيرة دون أي خلل أعضاء.' },
    ],
  },
  'q-L14-015-02': {
    vignette: { en: 'An older patient with a urinary infection has no fever but is not herself today.', ar: 'مريضة مسنة بعدوى بولية بلا حمى لكنها ليست على طبيعتها اليوم.' },
    optionRationales: [
      { en: 'Older patients often mount no fever, so waiting for one misses sepsis.', ar: 'المسنون غالباً لا يصابون بحمى، لذا انتظارها يفوّت الإنتان.' },
      { en: 'Correct — new confusion with tachypnoea and falling urine output signals sepsis in older patients.', ar: 'صحيح — ارتباك جديد مع سرعة تنفس وانخفاض إخراج البول يشير للإنتان في المسنين.' },
      { en: 'A cough alone is a symptom, not evidence of organ dysfunction.', ar: 'السعال وحده عرض، لا دليل على خلل أعضاء.' },
      { en: 'A normal white count does not exclude sepsis, especially in older patients.', ar: 'عدد كريات بيضاء طبيعي لا ينفي الإنتان، خاصة في المسنين.' },
    ],
  },
  'q-L14-015-03': {
    vignette: { en: 'Sepsis is recognised and the nurse prepares cultures and the first antibiotic together.', ar: 'يُتعرّف على الإنتان والممرضة تجهّز المزارع والمضاد الحيوي الأول معاً.' },
    optionRationales: [
      { en: 'Waiting a day loses the organism and leaves treatment unguided.', ar: 'انتظار يوم يفقد الكائن ويترك العلاج دون توجيه.' },
      { en: 'Correct — take cultures before antibiotics only if doing so does not delay them.', ar: 'صحيح — خذ المزارع قبل المضادات فقط إذا لم يؤخر ذلك إعطاءها.' },
      { en: 'Fever is absent in many septic patients, so it cannot gate cultures.', ar: 'الحمى غائبة في مرضى إنتان كثيرين، لذا لا يمكن أن تحكم المزارع.' },
      { en: 'Emergency departments are exactly where early cultures and antibiotics belong.', ar: 'أقسام الطوارئ هي بالضبط حيث تنتمي المزارع والمضادات المبكرة.' },
    ],
  },
  'q-L14-015-04': {
    vignette: { en: 'The sepsis clock starts at recognition and the antibiotic is being prepared.', ar: 'ساعة الإنتان تبدأ عند التعرّف والمضاد الحيوي يُجهّز.' },
    optionRationales: [
      { en: 'Correct — broad-spectrum antibiotics belong within the first hour of recognising sepsis.', ar: 'صحيح — المضادات واسعة الطيف تنتمي للساعة الأولى من التعرّف على الإنتان.' },
      { en: 'That delay multiplies mortality risk while the infection advances untreated.', ar: 'ذلك التأخير يضاعف خطر الوفاة بينما العدوى تتقدم دون علاج.' },
      { en: 'A day without antibiotics in sepsis is incompatible with survival-focused care.', ar: 'يوم دون مضادات في الإنتان لا يتوافق مع رعاية تركز على البقاء.' },
      { en: 'Two days of delay would abandon the patient to progressive organ failure.', ar: 'يوما تأخير سيتخليان عن المريض لفشل أعضاء متقدم.' },
    ],
  },
  'q-L14-015-05': {
    vignette: { en: 'Two septic patients are reviewed and only one shows signs of hypoperfusion.', ar: 'يُراجع مريضا إنتان وواحد فقط يظهر علامات ضعف تروية.' },
    optionRationales: [
      { en: 'Fluids for everyone regardless of findings causes overload without benefit.', ar: 'سوائل للجميع بغض النظر عن النتائج تسبب حملاً زائداً دون فائدة.' },
      { en: 'Correct — fluids target hypoperfusion shown by hypotension or a high lactate.', ar: 'صحيح — السوائل تستهدف ضعف التروية الظاهر بانخفاض الضغط أو لاكتات عالٍ.' },
      { en: 'Fever alone does not indicate the circulation needs volume resuscitation.', ar: 'الحمى وحدها لا تشير أن الدورة الدموية تحتاج إنعاشاً بالحجم.' },
      { en: 'A raised white count reflects infection, not perfusion failure.', ar: 'عدد كريات بيضاء مرتفع يعكس العدوى، لا فشل التروية.' },
    ],
  },
  'q-L14-015-06': {
    vignette: { en: 'After adequate fluids, the septic patient’s blood pressure remains dangerously low.', ar: 'بعد سوائل كافية، يبقى ضغط دم مريض الإنتان منخفضاً بشكل خطير.' },
    optionRationales: [
      { en: 'Endless fluid causes pulmonary oedema while pressure stays low.', ar: 'سوائل لا نهائية تسبب وذمة رئوية بينما الضغط يبقى منخفضاً.' },
      { en: 'Correct — a vasopressor restores perfusion pressure when volume alone is insufficient.', ar: 'صحيح — قابض الأوعية يعيد ضغط التروية عندما لا يكفي الحجم وحده.' },
      { en: 'A diuretic removes volume and worsens the hypotension further.', ar: 'مدر البول يزيل الحجم ويسوء انخفاض الضغط أكثر.' },
      { en: 'Stopping antibiotics abandons treatment of the underlying infection.', ar: 'إيقاف المضادات يتخلى عن علاج العدوى الكامنة.' },
    ],
  },
  'q-L14-015-07': {
    vignette: { en: 'The team hunts for the focus driving sepsis in a patient with a long-standing line.', ar: 'الفريق يبحث عن البؤرة المحركة للإنتان لدى مريض بخط وريدي قديم.' },
    optionRationales: [
      { en: 'Changing antibiotics treats organisms but leaves the infected focus in place.', ar: 'تغيير المضادات يعالج الكائنات لكن يترك البؤرة المصابة مكانها.' },
      { en: 'Correct — removing an infected central line is source control, letting antibiotics work.', ar: 'صحيح — إزالة خط مركزي مصاب هي ضبط المصدر، مدعة المضادات تعمل.' },
      { en: 'Oxygen supports organs but does not remove the source of infection.', ar: 'الأكسجين يدعم الأعضاء لكن لا يزيل مصدر العدوى.' },
      { en: 'Measuring lactate monitors perfusion; it controls no source.', ar: 'قياس اللاكتات يراقب التروية؛ لا يضبط أي مصدر.' },
    ],
  },
  'q-L14-015-08': {
    vignette: { en: 'Serial lactate results return during resuscitation of a septic patient.', ar: 'نتائج لاكتات متسلسلة تعود أثناء إنعاش مريض إنتان.' },
    optionRationales: [
      { en: 'Rising lactate means perfusion is worsening despite treatment.', ar: 'لاكتات صاعد يعني التروية تسوء رغم العلاج.' },
      { en: 'Correct — falling lactate over time shows recovering perfusion and aerobic metabolism.', ar: 'صحيح — لاكتات هابط عبر الوقت يظهر تروية متعافية واستقلاباً هوائياً.' },
      { en: 'Unchanged lactate with worsening confusion signals failing resuscitation.', ar: 'لاكتات ثابت مع ارتباك متفاقم يشير لإنعاش فاشل.' },
      { en: 'A single measurement shows no direction and cannot judge response.', ar: 'قياس واحد لا يظهر اتجاهاً ولا يستطيع الحكم على الاستجابة.' },
    ],
  },
  'q-L14-015-09': {
    vignette: { en: 'A patient in septic shock is monitored for the organ failures that typically follow.', ar: 'مريض في صدمة إنتانية يُراقب لفشل الأعضاء الذي يتبع عادة.' },
    optionRationales: [
      { en: 'Correct — hypoperfusion and inflammation damage kidneys and lungs, causing injury and respiratory failure.', ar: 'صحيح — ضعف التروية والالتهاب يصيبان الكليتين والرئتين، مسببين إصابة وفشلاً تنفسياً.' },
      { en: 'Reflex changes alone are not the feared organ complications of shock.', ar: 'تغيرات المنعكسات وحدها ليست مضاعفات الأعضاء المخشية في الصدمة.' },
      { en: 'Coagulation worsens in septic shock, sometimes to disseminated clotting and bleeding.', ar: 'التخثر يسوء في الصدمة الإنتانية، أحياناً لتجلط منتشر ونزيف.' },
      { en: 'Urine output falls as kidneys fail; excess urine is not expected.', ar: 'إخراج البول ينخفض مع فشل الكليتين؛ البول الزائد غير متوقع.' },
    ],
  },
  'q-L14-015-10': {
    vignette: { en: 'A pneumonia patient becomes newly confused and breathes much faster than before.', ar: 'مريض التهاب رئوي يصبح مرتبكاً حديثاً ويتنفس أسرع بكثير من قبل.' },
    optionRationales: [
      { en: 'Recording and continuing the round delays time-critical sepsis treatment.', ar: 'التسجيل ومواصلة الجولة يؤخران علاج إنتان حساساً للوقت.' },
      { en: 'Correct — escalate at once as possible sepsis and start the bundle pathway.', ar: 'صحيح — صعّد فوراً كإنتان محتمل وابدأ مسار الحزمة.' },
      { en: 'Sedation masks confusion and depresses breathing without treating sepsis.', ar: 'التخدير يخفي الارتباك ويثبط التنفس دون علاج الإنتان.' },
      { en: 'Waiting for rounds wastes the first hour when treatment matters most.', ar: 'انتظار الجولات يهدر الساعة الأولى عندما يهم العلاج أكثر.' },
    ],
  },
  'q-L14-015-11': {
    vignette: { en: 'The nurse records the exact minute sepsis was recognised in the notes.', ar: 'الممرضة تسجل الدقيقة الدقيقة التي تُعرّف فيها على الإنتان في الملاحظات.' },
    optionRationales: [
      { en: 'Billing never drives clinical timing records in sepsis care.', ar: 'الفوترة لا تقود أبداً سجلات التوقيت السريري في رعاية الإنتان.' },
      { en: 'Correct — bundle delivery is measured from recognition, and delays worsen outcomes.', ar: 'صحيح — تسليم الحزمة يُقاس من التعرّف، والتأخيرات تسوء النتائج.' },
      { en: 'The timestamp exists to expose system delays, not to blame individuals.', ar: 'الطابع الزمني موجود لكشف تأخيرات النظام، لا للوم الأفراد.' },
      { en: 'Without the time, bundle compliance cannot be audited or improved.', ar: 'دون الوقت، لا يمكن تدقيق الامتثال للحزمة أو تحسينه.' },
    ],
  },
  'q-L14-015-12': {
    vignette: { en: 'Four infected patients are compared for who may deteriorate fastest.', ar: 'يُقارن أربعة مرضى مصابين بمن قد يتدهور أسرع.' },
    optionRationales: [
      { en: 'A healthy adult with a cold has intact defences and minimal risk.', ar: 'بالغ سليم بزكام لديه دفاعات سليمة وخطر أدنى.' },
      { en: 'Correct — immunosuppression blunts warning signs, so hypotension without fever is ominous.', ar: 'صحيح — كبت المناعة يخفت علامات التحذير، لذا انخفاض الضغط دون حمى نذير سوء.' },
      { en: 'Childhood ear infection rarely causes rapid systemic deterioration.', ar: 'عدوى أذن الطفولة نادراً ما تسبب تدهوراً جهازياً سريعاً.' },
      { en: 'A rash alone, without organ signs, carries far lower immediate risk.', ar: 'طفح وحده، دون علامات أعضاء، يحمل خطراً فورياً أقل بكثير.' },
    ],
  },
  // quiz-NV-L14-017 — Sepsis Bundles and Early Goal-Directed Care
  'q-L14-017-01': {
    vignette: { en: 'A nurse explains to a student why sepsis care is organised as a bundle.', ar: 'ممرضة تشرح لطالب لماذا تُنظم رعاية الإنتان كحزمة.' },
    optionRationales: [
      { en: 'Bundle elements are expected care, not optional extras to pick from.', ar: 'عناصر الحزمة رعاية متوقعة، لا إضافات اختيارية للانتقاء منها.' },
      { en: 'Correct — a bundle groups actions that must all happen within a defined time.', ar: 'صحيح — الحزمة تجمّع أفعالاً يجب أن تحدث كلها ضمن وقت محدد.' },
      { en: 'Bundles start wherever sepsis is recognised, long before intensive care.', ar: 'الحزم تبدأ حيثما يُتعرّف على الإنتان، قبل العناية المركزة بكثير.' },
      { en: 'Clinical judgement still adapts the bundle to the individual patient.', ar: 'الحكم السريري ما زال يكيّف الحزمة للمريض الفرد.' },
    ],
  },
  'q-L14-017-02': {
    vignette: { en: 'A vasopressor is titrated against the mean arterial pressure target in septic shock.', ar: 'قابض أوعية يُعاير مقابل هدف متوسط الضغط الشرياني في الصدمة الإنتانية.' },
    optionRationales: [
      { en: 'That pressure is too low to perfuse kidneys, brain and gut reliably.', ar: 'ذلك الضغط أخفض من أن يروي الكليتين والدماغ والأمعاء بموثوقية.' },
      { en: 'Correct — this mean pressure maintains vital organ perfusion in most adults.', ar: 'صحيح — هذا المتوسط من الضغط يبقي تروية الأعضاء الحيوية في معظم البالغين.' },
      { en: 'Chasing that pressure needs excessive vasopressor and risks ischaemia.', ar: 'مطاردة ذلك الضغط تحتاج قابض أوعية مفرطاً وتخاطر بنقص التروية.' },
      { en: 'That target far exceeds need and harms through over-constriction.', ar: 'ذلك الهدف يتجاوز الحاجة بكثير ويضر عبر الانقباض المفرط.' },
    ],
  },
  'q-L14-017-03': {
    vignette: { en: 'Hour by hour, the nurse checks the simplest bedside sign that organs are perfused.', ar: 'ساعة بعد ساعة، تفحص الممرضة أبسط علامة بجانب السرير أن الأعضاء مروية.' },
    optionRationales: [
      { en: 'Sodium reflects water balance, not whether organs are perfused now.', ar: 'الصوديوم يعكس توازن الماء، لا هل الأعضاء مروية الآن.' },
      { en: 'Correct — hourly urine output reflects renal blood flow and responds quickly to resuscitation.', ar: 'صحيح — إخراج البول بالساعة يعكس تدفق دم الكلية ويستجيب بسرعة للإنعاش.' },
      { en: 'Temperature tracks infection and inflammation, not tissue perfusion.', ar: 'الحرارة تتبع العدوى والالتهاب، لا تروية الأنسجة.' },
      { en: 'Haemoglobin shows oxygen carriage, not current organ perfusion.', ar: 'الهيموجلوبين يظهر حمل الأكسجين، لا تروية الأعضاء الحالية.' },
    ],
  },
  'q-L14-017-04': {
    vignette: { en: 'Blood pressure looks adequate, yet urine output falls and lactate keeps rising.', ar: 'ضغط الدم يبدو كافياً، لكن إخراج البول ينخفض واللاكتات يواصل الصعود.' },
    optionRationales: [
      { en: 'Fluid alone ignores that pressure is adequate while tissues still fail.', ar: 'السوائل وحدها تتجاهل أن الضغط كافٍ بينما الأنسجة ما زالت تفشل.' },
      { en: 'Correct — report the mismatch and search for an uncontrolled source or another cause.', ar: 'صحيح — أبلغ عدم التطابق وابحث عن مصدر غير مضبوط أو سبب آخر.' },
      { en: 'Reducing monitoring hides exactly the deterioration already visible.', ar: 'تقليل المراقبة يخفي بالضبط التدهور الظاهر أصلاً.' },
      { en: 'Stopping antibiotics removes treatment from a patient still septic.', ar: 'إيقاف المضادات يزيل العلاج من مريض ما زال إنتانياً.' },
    ],
  },
  'q-L14-017-05': {
    vignette: { en: 'A vasopressor infusion needs frequent small adjustments to hold the pressure target.', ar: 'تسريب قابض أوعية يحتاج تعديلات صغيرة متكررة لإبقاء هدف الضغط.' },
    optionRationales: [
      { en: 'Infrequent cuff readings miss swings and invite over- and under-treatment.', ar: 'قراءات كفة غير متكررة تفوّت التأرجحات وتدعو لفرط العلاج ونقصه.' },
      { en: 'Correct — an arterial line gives continuous beat-to-beat pressure for accurate titration.', ar: 'صحيح — خط شرياني يعطي ضغطاً مستمراً نبضة بنبضة لمعايرة دقيقة.' },
      { en: 'Daily weight tracks fluid balance over days, not minute-to-minute pressure.', ar: 'الوزن اليومي يتبع توازن السوائل عبر أيام، لا ضغط دقيقة بدقيقة.' },
      { en: 'Capillary glucose monitors sugar, not arterial pressure at all.', ar: 'جلوكوز الشعيرات يراقب السكر، لا الضغط الشرياني إطلاقاً.' },
    ],
  },
  'q-L14-017-06': {
    vignette: { en: 'Lactate is sampled again a few hours after the first result in septic shock.', ar: 'اللاكتات يُعاين مجدداً بعد ساعات قليلة من النتيجة الأولى في الصدمة الإنتانية.' },
    optionRationales: [
      { en: 'A single value is meaningful; the repeat adds the direction of change.', ar: 'قيمة واحدة ذات معنى؛ التكرار يضيف اتجاه التغير.' },
      { en: 'Correct — a falling lactate over time suggests perfusion is improving with resuscitation.', ar: 'صحيح — لاكتات هابط عبر الوقت يشير أن التروية تتحسن مع الإنعاش.' },
      { en: 'Lactate complements pressure monitoring; it never replaces it.', ar: 'اللاكتات يكمّل مراقبة الضغط؛ لا يحل محلها أبداً.' },
      { en: 'Lactate identifies hypoperfusion, not which organism caused it.', ar: 'اللاكتات يحدد ضعف التروية، لا أي كائن سبّبه.' },
    ],
  },
  'q-L14-017-07': {
    vignette: { en: 'Filling looks adequate on assessment, but arterial pressure remains low.', ar: 'الامتلاء يبدو كافياً في التقييم، لكن الضغط الشرياني يبقى منخفضاً.' },
    optionRationales: [
      { en: 'More crystalloid adds volume the patient may not need and risks oedema.', ar: 'مزيد من البلوراني يضيف حجماً قد لا يحتاجه المريض ويخاطر بالوذمة.' },
      { en: 'Correct — start or increase a vasopressor to restore pressure without excess volume.', ar: 'صحيح — ابدأ أو زد قابض أوعية لاستعادة الضغط دون حجم زائد.' },
      { en: 'A diuretic removes volume and drops pressure further still.', ar: 'مدر البول يزيل الحجم ويخفض الضغط أكثر بعد.' },
      { en: 'Reducing oxygen harms tissues already short of perfusion.', ar: 'تقليل الأكسجين يضر أنسجة قصيرة التروية أصلاً.' },
    ],
  },
  'q-L14-017-08': {
    vignette: { en: 'The sepsis team ticks each bundle element against the recognition time.', ar: 'فريق الإنتان يعلّم كل عنصر حزمة مقابل وقت التعرّف.' },
    optionRationales: [
      { en: 'The checklist supports documentation; it does not replace the record.', ar: 'قائمة الفحص تدعم التوثيق؛ لا تحل محل السجل.' },
      { en: 'Correct — timed checklists show whether each element was delivered on time for audit.', ar: 'صحيح — قوائم موقوتة تظهر هل سُلّم كل عنصر في وقته للتدقيق.' },
      { en: 'Its purpose is exposing system delays for improvement, not blame.', ar: 'غرضها كشف تأخيرات النظام للتحسين، لا اللوم.' },
      { en: 'Staffing levels are unchanged by using a checklist.', ar: 'مستويات التوظيف لا تتغير باستخدام قائمة فحص.' },
    ],
  },
  'q-L14-017-09': {
    vignette: { en: 'During a sepsis response, several people are present and antibiotics are due now.', ar: 'أثناء استجابة إنتان، أشخاص عدة حاضرون والمضادات مستحقة الآن.' },
    optionRationales: [
      { en: 'An unnamed request lets everyone assume someone else is acting.', ar: 'طلب غير مسمّى يدع الجميع يفترض أن شخصاً آخر يتصرف.' },
      { en: 'Correct — naming the person and requiring confirmation closes the communication loop.', ar: 'صحيح — تسمية الشخص وطلب التأكيد يغلقان حلقة التواصل.' },
      { en: 'Vague urgency assigns no owner and no completion check.', ar: 'إلحاح غامض لا يعيّن مالكاً ولا فحص إتمام.' },
      { en: 'Stating the need generally still leaves the task unowned.', ar: 'ذكر الحاجة عموماً ما زال يترك المهمة بلا مالك.' },
    ],
  },
  'q-L14-017-10': {
    vignette: { en: 'After large-volume resuscitation, the septic patient’s breathing becomes harder.', ar: 'بعد إنعاش بحجم كبير، يصبح تنفس مريض الإنتان أصعب.' },
    optionRationales: [
      { en: 'Excess fluid floods the lungs and worsens, not improves, oxygenation.', ar: 'سائل زائد يغمر الرئتين ويسوء الأكسجة لا يحسّنها.' },
      { en: 'Correct — overload causes pulmonary and tissue oedema and prolongs ventilation.', ar: 'صحيح — الحمل الزائد يسبب وذمة رئوية ونسيجية ويطيل التهوية.' },
      { en: 'Overload does not reliably clear lactate and may impair perfusion.', ar: 'الحمل الزائد لا يزيل اللاكتات بموثوقية وقد يعيق التروية.' },
      { en: 'Fluid overload increases complications and mortality rather than reducing them.', ar: 'حمل السوائل الزائد يزيد المضاعفات والوفاة بدل تقليلهما.' },
    ],
  },
  'q-L14-017-11': {
    vignette: { en: 'Forty minutes after recognition, the prescribed antibiotic still has not been given.', ar: 'بعد أربعين دقيقة من التعرّف، المضاد الموصوف ما زال لم يُعطَ.' },
    optionRationales: [
      { en: 'Waiting for the next round pushes treatment past the first hour.', ar: 'انتظار الجولة التالية يدفع العلاج متجاوزاً الساعة الأولى.' },
      { en: 'Correct — escalate immediately and prepare the antibiotic, removing the barrier.', ar: 'صحيح — صعّد فوراً وجهّز المضاد، مزيلاً العائق.' },
      { en: 'Documenting alone accepts a delay that raises mortality.', ar: 'التوثيق وحده يقبل تأخيراً يرفع الوفاة.' },
      { en: 'Swapping antibiotics without discussion risks wrong cover and allergy.', ar: 'تبديل المضادات دون نقاش يخاطر بتغطية خاطئة وحساسية.' },
    ],
  },
  'q-L14-017-12': {
    vignette: { en: 'The team reviews whether resuscitation is truly succeeding, not just looking better.', ar: 'الفريق يراجع هل الإنعاش ينجح حقاً، لا يبدو أفضل فقط.' },
    optionRationales: [
      { en: 'One normal pressure reading can hide failing tissue perfusion.', ar: 'قراءة ضغط طبيعية واحدة قد تخفي تروية أنسجة فاشلة.' },
      { en: 'Correct — pressure, urine output and falling lactate together show real recovery.', ar: 'صحيح — الضغط وإخراج البول ولاكتات هابط معاً تظهر تعافياً حقيقياً.' },
      { en: 'Normal temperature says nothing about organ perfusion.', ar: 'حرارة طبيعية لا تقول شيئاً عن تروية الأعضاء.' },
      { en: 'White count normalises slowly and does not measure perfusion.', ar: 'عدد الكريات البيضاء يعود طبيعياً ببطء ولا يقيس التروية.' },
    ],
  },
  // quiz-NV-L14-018 — Major Trauma
  'q-L14-018-01': {
    vignette: { en: 'A trauma patient arrives with catastrophic external bleeding from a leg wound.', ar: 'مريض إصابة يصل بنزيف خارجي كارثي من جرح ساق.' },
    optionRationales: [
      { en: 'Waiting for the secondary survey lets the patient bleed to death first.', ar: 'انتظار المسح الثانوي يدع المريض ينزف حتى الموت أولاً.' },
      { en: 'Correct — catastrophic haemorrhage is controlled before airway in the C-ABC sequence.', ar: 'صحيح — النزيف الكارثي يُضبط قبل مجرى الهواء في تسلسل النزيف ثم مجرى الهواء والتنفس والدورة.' },
      { en: 'Bleeding control starts at the bedside, not only in theatre.', ar: 'ضبط النزيف يبدأ بجانب السرير، لا في غرفة العمليات فقط.' },
      { en: 'Imaging waits until exsanguination is stopped and the patient stabilised.', ar: 'التصوير ينتظر حتى يتوقف النزيف الشديد ويستقر المريض.' },
    ],
  },
  'q-L14-018-02': {
    vignette: { en: 'The ambulance crew reports a high-speed rollover with ejection from the vehicle.', ar: 'طاقم الإسعاف يبلغ عن انقلاب عالي السرعة مع قذف من المركبة.' },
    optionRationales: [
      { en: 'Mechanism guides examination; it never replaces examining the patient.', ar: 'الآلية توجّه الفحص؛ لا تحل محل فحص المريض أبداً.' },
      { en: 'Correct — mechanism predicts the likely injury pattern so the team knows where to look.', ar: 'صحيح — الآلية تتنبأ بنمط الإصابة المرجح ليعرف الفريق أين ينظر.' },
      { en: 'Triage category follows physiology and injuries, not mechanism alone.', ar: 'فئة الفرز تتبع الفسيولوجيا والإصابات، لا الآلية وحدها.' },
      { en: 'Surgical decisions need examination and imaging, not mechanism alone.', ar: 'قرارات الجراحة تحتاج فحصاً وتصويراً، لا الآلية وحدها.' },
    ],
  },
  'q-L14-018-03': {
    vignette: { en: 'The primary survey is complete and life threats have been treated and stabilised.', ar: 'المسح الأولي اكتمل والتهديدات للحياة عُولجت واستقرت.' },
    optionRationales: [
      { en: 'Starting detailed examination first delays treating immediate life threats.', ar: 'بدء فحص مفصل أولاً يؤخر علاج تهديدات فورية للحياة.' },
      { en: 'Correct — the secondary survey follows a complete primary survey in a stable patient.', ar: 'صحيح — المسح الثانوي يتبع مسحاً أولياً كاملاً في مريض مستقر.' },
      { en: 'Secondary survey happens in the resuscitation area, not only theatre.', ar: 'المسح الثانوي يحدث في منطقة الإنعاش، لا غرفة العمليات فقط.' },
      { en: 'Waiting a day misses injuries that need treatment within hours.', ar: 'انتظار يوم يفوّت إصابات تحتاج علاجاً ضمن ساعات.' },
    ],
  },
  'q-L14-018-04': {
    vignette: { en: 'A bleeding trauma patient is cold, acidotic and oozing from every puncture site.', ar: 'مريض إصابة نازف بارد وحمضي ويرشح من كل موضع وخز.' },
    optionRationales: [
      { en: 'Correct — hypothermia, acidosis and coagulopathy reinforce each other in the lethal triad.', ar: 'صحيح — انخفاض الحرارة والحماض واعتلال التخثر يعزز كلٌّ منها الآخر في الثالوث القاتل.' },
      { en: 'Those are respiratory and circulatory problems, not the named triad.', ar: 'تلك مشاكل تنفسية ودورانية، لا الثالوث المسمى.' },
      { en: 'Sepsis and organ failure come later; the triad drives early bleeding death.', ar: 'الإنتان وفشل الأعضاء يأتيان لاحقاً؛ الثالوث يقود موت النزيف المبكر.' },
      { en: 'Pain and anxiety matter but do not form the lethal triad.', ar: 'الألم والقلق يهمان لكن لا يشكلان الثالوث القاتل.' },
    ],
  },
  'q-L14-018-05': {
    vignette: { en: 'Exposure for examination is chilling a trauma patient who is already bleeding.', ar: 'التعريض للفحص يبرّد مريض إصابة ينزف أصلاً.' },
    optionRationales: [
      { en: 'Prolonged undressing accelerates heat loss and worsens coagulopathy.', ar: 'خلع الملابس المطول يسرّع فقد الحرارة ويسوء اعتلال التخثر.' },
      { en: 'Correct — warmed fluids, blankets and limited exposure prevent trauma hypothermia.', ar: 'صحيح — سوائل دافئة وبطانيات وتعريض محدود تمنع انخفاض حرارة الإصابة.' },
      { en: 'Cold fluids deepen hypothermia and impair clotting further.', ar: 'سوائل باردة تعمّق انخفاض الحرارة وتعوق التجلط أكثر.' },
      { en: 'Open windows cool the room and the patient with it.', ar: 'نوافذ مفتوحة تبرّد الغرفة والمريض معها.' },
    ],
  },
  'q-L14-018-06': {
    vignette: { en: 'The trauma team places wide cannulas in both arms of a shocked patient.', ar: 'فريق الإصابة يضع قنيات واسعة في ذراعي مريض مصدوم.' },
    optionRationales: [
      { en: 'Antibiotics need no large bore; flow rate is the reason.', ar: 'المضادات لا تحتاج قطراً كبيراً؛ معدل التدفق هو السبب.' },
      { en: 'Correct — large-bore access allows rapid blood products and fluids that small lines cannot.', ar: 'صحيح — وصول واسع القطر يسمح بمنتجات دم وسوائل سريعة لا تستطيعها خطوط صغيرة.' },
      { en: 'Central pressure needs a central line, not peripheral cannulas.', ar: 'الضغط المركزي يحتاج خطاً مركزياً، لا قنيات طرفية.' },
      { en: 'Pain relief does not require two large-bore lines.', ar: 'تسكين الألم لا يتطلب خطين واسعي القطر.' },
    ],
  },
  'q-L14-018-07': {
    vignette: { en: 'During the secondary survey, the patient’s breathing and pressure suddenly worsen.', ar: 'أثناء المسح الثانوي، يسوء تنفس المريض وضغطه فجأة.' },
    optionRationales: [
      { en: 'Completing the survey first ignores a new immediate life threat.', ar: 'إكمال المسح أولاً يتجاهل تهديداً فورياً جديداً للحياة.' },
      { en: 'Correct — deterioration means returning to the primary survey immediately.', ar: 'صحيح — التدهور يعني العودة للمسح الأولي فوراً.' },
      { en: 'History taking waits while airway, breathing and circulation fail.', ar: 'أخذ التاريخ ينتظر بينما مجرى الهواء والتنفس والدورة تفشل.' },
      { en: 'Documenting and waiting abandons a deteriorating trauma patient.', ar: 'التوثيق والانتظار يتخليان عن مريض إصابة متدهور.' },
    ],
  },
  'q-L14-018-08': {
    vignette: { en: 'A log-roll is planned because some areas are never seen lying supine.', ar: 'يُخطط لتدوير كجذع لأن مناطق معينة لا تُرى أبداً مستلقياً على الظهر.' },
    optionRationales: [
      { en: 'The chest is examined early and repeatedly in the primary survey.', ar: 'الصدر يُفحص مبكراً ومراراً في المسح الأولي.' },
      { en: 'Correct — back, perineum and axillae need deliberate exposure or injuries are missed.', ar: 'صحيح — الظهر والعجان والإبطان تحتاج تعريضاً مقصوداً أو تُفوّت الإصابات.' },
      { en: 'The head is visible and assessed from the first minute.', ar: 'الرأس ظاهر ويُقيّم من الدقيقة الأولى.' },
      { en: 'The abdomen is exposed and examined in routine trauma assessment.', ar: 'البطن يُعرّض ويُفحص في تقييم الإصابة الروتيني.' },
    ],
  },
  'q-L14-018-09': {
    vignette: { en: 'One side of the chest is silent and the trachea has shifted away from it.', ar: 'جانب من الصدر صامت والرغامي انزاح بعيداً عنه.' },
    optionRationales: [
      { en: 'A forearm bruise is minor and never an immediate primary-survey threat.', ar: 'كدمة ساعد بسيطة وليست تهديد مسح أولي فورياً أبداً.' },
      { en: 'Correct — absent breath sounds with tracheal deviation mean tension pneumothorax needing decompression.', ar: 'صحيح — غياب أصوات التنفس مع انحراف رغامي يعني استرواح صدر توتري يحتاج تفريغاً.' },
      { en: 'Mild ankle swelling is a secondary-survey finding, not a life threat.', ar: 'تورم كاحل خفيف نتيجة مسح ثانوي، لا تهديد للحياة.' },
      { en: 'A small scalp cut bleeds but does not threaten airway or breathing.', ar: 'جرح فروة رأس صغير ينزف لكن لا يهدد مجرى الهواء أو التنفس.' },
    ],
  },
  'q-L14-018-10': {
    vignette: { en: 'The ambulance service radios ahead with mechanism, injuries and vital signs.', ar: 'خدمة الإسعاف تتصل مسبقاً بالآلية والإصابات والعلامات الحيوية.' },
    optionRationales: [
      { en: 'A pre-alert supplements handover; the crew still hands over on arrival.', ar: 'تنبيه مسبق يكمّل التسليم؛ الطاقم ما زال يسلّم عند الوصول.' },
      { en: 'Correct — pre-alert lets the team prepare staff, equipment and blood before arrival.', ar: 'صحيح — تنبيه مسبق يدع الفريق يجهّز الطاقم والمعدات والدم قبل الوصول.' },
      { en: 'Preparation speeds primary care; it does not shorten the secondary survey.', ar: 'الاستعداد يسرّع الرعاية الأولية؛ لا يقصّر المسح الثانوي.' },
      { en: 'Triage still decides priority when several casualties arrive together.', ar: 'الفرز ما زال يحسم الأولوية عندما يصل مصابون عدة معاً.' },
    ],
  },
  'q-L14-018-11': {
    vignette: { en: 'A brief history is taken from the crew while resuscitation continues around them.', ar: 'تاريخ قصير يُؤخذ من الطاقم بينما الإنعاش يستمر حولهم.' },
    optionRationales: [
      { en: 'Occupation may matter later but changes no immediate trauma decision.', ar: 'المهنة قد تهم لاحقاً لكن لا تغيّر قرار إصابة فورياً.' },
      { en: 'Correct — anticoagulant use changes bleeding management and allergies affect drugs and contrast.', ar: 'صحيح — استخدام مضاد التخثر يغيّر تدبير النزيف والحساسيات تؤثر في الأدوية والصبغة.' },
      { en: 'Food preference is irrelevant to emergency trauma resuscitation.', ar: 'تفضيل الطعام لا صلة له بإنعاش إصابة طارئ.' },
      { en: 'Family income never guides clinical trauma priorities.', ar: 'دخل العائلة لا يوجّه أولويات إصابة سريرية أبداً.' },
    ],
  },
  'q-L14-018-12': {
    vignette: { en: 'Around the trauma bed, several team members work on different tasks at once.', ar: 'حول سرير الإصابة، أعضاء فريق عدة يعملون على مهام مختلفة معاً.' },
    optionRationales: [
      { en: 'One person doing everything is serial working, the opposite of parallel.', ar: 'شخص واحد يفعل كل شيء عمل متسلسل، وهو عكس المتوازي.' },
      { en: 'Correct — airway, monitoring, history and access happening together is parallel working.', ar: 'صحيح — مجرى هواء ومراقبة وتاريخ ووصول تحدث معاً هو عمل متوازٍ.' },
      { en: 'Waiting for each specialty in turn delays definitive care.', ar: 'انتظار كل تخصص بدوره يؤخر الرعاية الحاسمة.' },
      { en: 'Documentation timing does not define how the team works.', ar: 'توقيت التوثيق لا يعرّف كيف يعمل الفريق.' },
    ],
  },
};
