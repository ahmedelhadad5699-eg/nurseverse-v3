/**
 * Phase 101 question depth, batch 101 — quiz-NV-L12-032 (Somatic Symptom and Dissociative Disorders: An Overview), quiz-NV-L12-033 (Legal and Ethical Issues in Mental Health Nursing), quiz-NV-L12-034 (Involuntary Admission and Restraint: Law, Ethics and Safety), quiz-NV-L12-035 (The Therapeutic Milieu: Creating a Safe Ward Environment), quiz-NV-L12-036 (Caring for the Older Adult with Mental Illness), quiz-NV-L12-037 (Dual Diagnosis: Mental Illness and Substance Use Together).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH101_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L12-032 — Somatic Symptom and Dissociative Disorders: An Overview
  'q-L12-032-01': {
    vignette: { en: 'A woman with real back pain checks her body hourly, fearing serious disease.', ar: 'امرأة تعاني ألم ظهر حقيقياً وتفحص جسدها كل ساعة خوفاً من مرض خطير.' },
    optionRationales: [
      { en: 'Correct — the symptoms are real, but worry and attention to them are excessive.', ar: 'صحيح — الأعراض حقيقية، لكن القلق والانتباه المفرط لها هو المشكلة.' },
      { en: 'Deliberate faking for gain is malingering, which is a different presentation entirely.', ar: 'الادعاء المتعمد من أجل مكسب هو التمارض، وهو عرض مختلف تماماً.' },
      { en: 'Psychosis is not required; anxiety about bodily symptoms is the core feature.', ar: 'الذهان غير مطلوب؛ فالقلق بشأن الأعراض الجسدية هو السمة الأساسية.' },
      { en: 'Distress and disruption to daily life are usually prominent, not absent.', ar: 'الضيق وتعطل الحياة اليومية يكونان بارزين عادة، لا غائبين.' },
    ],
  },
  'q-L12-032-02': {
    vignette: { en: 'A young man develops leg weakness after bad news, yet reflexes remain normal.', ar: 'شاب يصاب بضعف في الساق بعد خبر سيئ، ومع ذلك تبقى منعكساته طبيعية.' },
    optionRationales: [
      { en: 'Nerve damage would follow anatomical patterns, which conversion symptoms typically do not.', ar: 'تلف الأعصاب يتبع أنماطاً تشريحية، بينما أعراض التحويل لا تفعل ذلك عادة.' },
      { en: 'Correct — findings do not fit recognised neurological disease, pointing to a functional cause.', ar: 'صحيح — النتائج لا تناسب مرضاً عصبياً معروفاً، مما يشير إلى سبب وظيفي.' },
      { en: 'Conversion symptoms are disabling but not in themselves fatal conditions.', ar: 'أعراض التحويل معيقة لكنها ليست في حد ذاتها حالات مميتة.' },
      { en: 'The weakness is involuntary, not an injury the patient deliberately inflicted.', ar: 'الضعف لا إرادي، وليس إصابة أحدثها المريض عمداً بنفسه.' },
    ],
  },
  'q-L12-032-03': {
    vignette: { en: 'After a traumatic event, a patient cannot recall her own wedding day.', ar: 'بعد حدث صادم، لا تستطيع مريضة تذكر يوم زفافها نفسه.' },
    optionRationales: [
      { en: 'Vision loss describes a conversion symptom, not a memory disturbance.', ar: 'فقدان البصر يصف عرض تحويل، لا اضطراباً في الذاكرة.' },
      { en: 'Leg weakness is a motor conversion symptom, unrelated to recall of personal events.', ar: 'ضعف الساق عرض تحويل حركي، لا علاقة له بتذكر الأحداث الشخصية.' },
      { en: 'Correct — gaps in recalling important personal information, often around trauma, define it.', ar: 'صحيح — فجوات تذكر المعلومات الشخصية المهمة، غالباً حول الصدمة، هي تعريفه.' },
      { en: 'Chronic pain belongs to somatic presentations, not to dissociative amnesia.', ar: 'الألم المزمن ينتمي للعروض الجسدية، لا لفقدان الذاكرة الانفصالي.' },
    ],
  },
  'q-L12-032-04': {
    vignette: { en: 'A patient with unexplained dizziness has had many normal scans already.', ar: 'مريض يعاني دوخة غير مفسرة أجرى بالفعل فحوصات تصوير طبيعية كثيرة.' },
    optionRationales: [
      { en: 'Repeated testing feeds anxiety and rarely reassures for long, reinforcing symptom focus.', ar: 'تكرار الفحوصات يغذي القلق ونادراً ما يطمئن طويلاً، فيعزز التركيز على الأعراض.' },
      { en: 'Dismissing symptoms as nothing invalidates real suffering and breaks therapeutic trust.', ar: 'رفض الأعراض باعتبارها لا شيء ينكر معاناة حقيقية ويكسر الثقة العلاجية.' },
      { en: 'Refusing contact abandons the patient and pushes them toward emergency services instead.', ar: 'رفض التواصل يتخلى عن المريض ويدفعه نحو خدمات الطوارئ بدلاً من ذلك.' },
      { en: 'Correct — one thorough workup, then a clear plan, avoids harmful repeated investigation.', ar: 'صحيح — تقييم شامل واحد ثم خطة واضحة يتجنب التحقيقات المتكررة الضارة.' },
    ],
  },
  'q-L12-032-05': {
    vignette: { en: 'A man labelled anxious has new chest pain attributed to panic without assessment.', ar: 'رجل موصوف بالقلق يعاني ألم صدر جديداً نُسب للذعر دون تقييم.' },
    optionRationales: [
      { en: 'Correct — blaming everything on the mental health label can hide genuine physical disease.', ar: 'صحيح — إلقاء كل شيء على وسم الصحة النفسية قد يخفي مرضاً جسدياً حقيقياً.' },
      { en: 'Overhydration is a fluid problem, not a consequence of diagnostic overshadowing.', ar: 'فرط الترطيب مشكلة سوائل، لا نتيجة لحجب التشخيص.' },
      { en: 'Hair loss has many causes but is not the recognised risk here.', ar: 'تساقط الشعر له أسباب كثيرة لكنه ليس الخطر المعروف هنا.' },
      { en: 'Hearing loss is not what overshadowing typically causes clinicians to miss.', ar: 'فقدان السمع ليس ما يجعل حجب التشخيص الأطباء يفوتونه عادة.' },
    ],
  },
  'q-L12-032-06': {
    vignette: { en: 'A frequent attender is offered short planned reviews with her usual doctor.', ar: 'مريضة كثيرة الحضور تُعرض عليها مراجعات قصيرة مخططة مع طبيبها المعتاد.' },
    optionRationales: [
      { en: 'Planned continuity usually reduces test-seeking rather than increasing dependence on investigations.', ar: 'الاستمرارية المخططة تقلل عادة طلب الفحوصات بدلاً من زيادة الاعتماد عليها.' },
      { en: 'Correct — predictable contact contains anxiety, so crises and emergency visits fall.', ar: 'صحيح — التواصل المتوقع يحتوي القلق، فتقل الأزمات وزيارات الطوارئ.' },
      { en: 'Regular review actually helps spot new problems earlier, not delay diagnosis.', ar: 'المراجعة المنتظمة تساعد فعلاً على اكتشاف المشكلات الجديدة مبكراً، لا تأخير التشخيص.' },
      { en: 'Scheduled brief appointments are a recommended core strategy for somatic symptoms.', ar: 'المواعيد القصيرة المجدولة استراتيجية أساسية موصى بها للأعراض الجسدية.' },
    ],
  },
  'q-L12-032-07': {
    vignette: { en: 'A teenager has prolonged shaking episodes with eyes tightly closed, normal afterwards.', ar: 'مراهقة تعاني نوبات اهتزاز مطولة وعيناها مغلقتان بإحكام، وطبيعية بعدها.' },
    optionRationales: [
      { en: 'Routine intubation exposes her to serious risk for episodes that resolve safely.', ar: 'التنبيب الروتيني يعرضها لخطر جسيم مقابل نوبات تنتهي بأمان.' },
      { en: 'Anticonvulsants do not treat non-epileptic seizures and carry significant adverse effects.', ar: 'مضادات التشنج لا تعالج النوبات غير الصرعية وتحمل آثاراً جانبية مهمة.' },
      { en: 'Correct — protect, observe and support calmly; avoid unnecessary emergency procedures and sedation.', ar: 'صحيح — احمِ وراقب وادعم بهدوء؛ وتجنب إجراءات الطوارئ والتخدير غير الضروريين.' },
      { en: 'Restraint during an episode risks injury and deepens fear and trauma.', ar: 'التقييد أثناء النوبة يعرض للإصابة ويعمق الخوف والصدمة.' },
    ],
  },
  'q-L12-032-08': {
    vignette: { en: 'During a stressful meeting, a patient feels unreal, watching herself from outside.', ar: 'أثناء اجتماع مجهد، تشعر مريضة بعدم الواقعية وتراقب نفسها من الخارج.' },
    optionRationales: [
      { en: 'Hunger is a normal bodily sensation, not a detachment from self.', ar: 'الجوع إحساس جسدي طبيعي، لا انفصال عن الذات.' },
      { en: 'Feeling cold is ordinary temperature perception, not dissociation.', ar: 'الشعور بالبرد إدراك طبيعي للحرارة، لا انفصال.' },
      { en: 'Sleepiness is fatigue, whereas dissociation is altered awareness of self or surroundings.', ar: 'النعاس إرهاق، بينما الانفصال تغير في وعي الذات أو المحيط.' },
      { en: 'Correct — depersonalisation and derealisation are classic dissociative experiences.', ar: 'صحيح — تبدد الشخصية وتبدد الواقع تجربتان انفصاليتان كلاسيكيتان.' },
    ],
  },
  'q-L12-032-09': {
    vignette: { en: 'A man with persistent pain avoids activity, convinced movement will damage him.', ar: 'رجل بألم مستمر يتجنب النشاط مقتنعاً أن الحركة ستؤذيه.' },
    optionRationales: [
      { en: 'Correct — CBT rebuilds function and coping rather than chasing complete symptom removal.', ar: 'صحيح — العلاج المعرفي السلوكي يعيد بناء الوظيفة والتكيف بدل مطاردة زوال الأعراض كاملاً.' },
      { en: 'Repeated imaging reinforces fear and rarely changes management after adequate assessment.', ar: 'تكرار التصوير يعزز الخوف ونادراً ما يغير التدبير بعد تقييم كافٍ.' },
      { en: 'Long-term opioids risk dependence and worsen pain sensitivity without functional gain.', ar: 'الأفيونات طويلة الأمد تخاطر بالاعتماد وتزيد حساسية الألم دون مكسب وظيفي.' },
      { en: 'Isolation shrinks life around symptoms and worsens mood and disability.', ar: 'العزلة تضيق الحياة حول الأعراض وتسوء المزاج والإعاقة.' },
    ],
  },
  'q-L12-032-10': {
    vignette: { en: 'A frightened patient demands another scan for unchanged abdominal pain tonight.', ar: 'مريض خائف يطالب بتصوير آخر لألم بطن لم يتغير الليلة.' },
    optionRationales: [
      { en: 'Arranging it against the plan rewards escalation and restarts the anxiety cycle.', ar: 'ترتيبه ضد الخطة يكافئ التصعيد ويعيد بدء دورة القلق.' },
      { en: 'Correct — validate fear, restate the agreed plan and keep the team consistent.', ar: 'صحيح — اعترف بالخوف وأعد شرح الخطة المتفق عليها وحافظ على اتساق الفريق.' },
      { en: 'Saying he imagines it dismisses real pain and destroys trust in staff.', ar: 'القول إنه يتخيله ينكر ألماً حقيقياً ويدمر الثقة بالطاقم.' },
      { en: 'Refusing to talk escalates distress and leaves his fear completely unaddressed.', ar: 'رفض الحديث يصعد الضيق ويترك خوفه دون أي معالجة.' },
    ],
  },
  'q-L12-032-11': {
    vignette: { en: 'On the ward, a patient with known non-epileptic seizures begins shaking on her bed.', ar: 'في الجناح، مريضة معروفة بالنوبات غير الصرعية تبدأ بالاهتزاز على سريرها.' },
    optionRationales: [
      { en: 'Intubation is an invasive emergency step these episodes do not require.', ar: 'التنبيب خطوة طارئة غازية لا تتطلبها هذه النوبات.' },
      { en: 'Holding limbs down risks fractures and increases panic during the episode.', ar: 'تثبيت الأطراف يخاطر بالكسور ويزيد الذعر أثناء النوبة.' },
      { en: 'Correct — keep her safe from injury, stay calm and allow natural resolution.', ar: 'صحيح — حافظ على سلامتها من الإصابة وابق هادئاً ودعها تنتهي طبيعياً.' },
      { en: 'Oxygen alone ignores safety, observation and calm reassurance she actually needs.', ar: 'الأكسجين وحده يتجاهل السلامة والمراقبة والطمأنينة الهادئة التي تحتاجها فعلاً.' },
    ],
  },
  'q-L12-032-12': {
    vignette: { en: 'Relatives keep booking private scans whenever the agreed plan says wait.', ar: 'الأقارب يواصلون حجز تصوير خاص كلما قالت الخطة المتفق عليها انتظر.' },
    optionRationales: [
      { en: 'Blaming family damages alliance and does not change their anxious behaviour.', ar: 'لوم الأسرة يضر التحالف ولا يغير سلوكها القلق.' },
      { en: 'Hiding the diagnosis prevents shared understanding and consistent responses at home.', ar: 'إخفاء التشخيص يمنع الفهم المشترك والاستجابات المتسقة في المنزل.' },
      { en: 'Family involvement is therapeutic, not a way to cut staffing costs.', ar: 'إشراك الأسرة علاجي، لا وسيلة لخفض تكاليف التوظيف.' },
      { en: 'Correct — shared understanding stops well-meaning relatives undermining the plan with extra tests.', ar: 'صحيح — الفهم المشترك يوقف الأقارب حسني النية عن تقويض الخطة بفحوصات إضافية.' },
    ],
  },
  // quiz-NV-L12-033 — Legal and Ethical Issues in Mental Health Nursing
  'q-L12-033-01': {
    vignette: { en: 'A patient signs a form quickly without anyone explaining the procedure.', ar: 'مريض يوقع نموذجاً بسرعة دون أن يشرح له أحد الإجراء.' },
    optionRationales: [
      { en: 'A signature alone proves nothing if understanding and freedom were absent.', ar: 'التوقيع وحده لا يثبت شيئاً إن غاب الفهم والحرية.' },
      { en: 'Correct — consent needs information, decision-making capacity and freedom from coercion.', ar: 'صحيح — الموافقة تحتاج معلومات وقدرة على اتخاذ القرار وحرية من الإكراه.' },
      { en: 'Relatives cannot consent for a capable adult patient themselves.', ar: 'الأقارب لا يستطيعون الموافقة نيابة عن مريض بالغ قادر بنفسه.' },
      { en: 'A doctor recommending treatment does not replace the patient own agreement.', ar: 'توصية الطبيب بالعلاج لا تحل محل موافقة المريض نفسه.' },
    ],
  },
  'q-L12-033-02': {
    vignette: { en: 'A woman can choose meals but cannot weigh risks of major surgery today.', ar: 'امرأة تستطيع اختيار الوجبات لكنها لا تستطيع موازنة مخاطر جراحة كبرى اليوم.' },
    optionRationales: [
      { en: 'Capacity varies by decision complexity; simple choices may remain intact.', ar: 'القدرة تختلف حسب تعقيد القرار؛ فالخيارات البسيطة قد تبقى سليمة.' },
      { en: 'A diagnosis alone never removes capacity; function for that decision matters.', ar: 'التشخيص وحده لا يزيل القدرة أبداً؛ فالأداء لذلك القرار هو المهم.' },
      { en: 'Correct — capacity is specific to each decision and may change over time.', ar: 'صحيح — القدرة خاصة بكل قرار وقد تتغير مع الوقت.' },
      { en: 'Capacity can return as illness, delirium or intoxication resolves.', ar: 'القدرة قد تعود مع زوال المرض أو الهذيان أو التسمم.' },
    ],
  },
  'q-L12-033-03': {
    vignette: { en: 'A patient reveals plans to seriously harm a named neighbour tonight.', ar: 'مريض يكشف خططاً لإيذاء جار محدد بالاسم إيذاءً جسيماً الليلة.' },
    optionRationales: [
      { en: 'A relative asking does not override the patient right to confidentiality.', ar: 'سؤال قريب لا يتجاوز حق المريض في السرية.' },
      { en: 'Colleague curiosity is never a lawful reason to share patient information.', ar: 'فضول زميل ليس أبداً سبباً قانونياً لمشاركة معلومات المريض.' },
      { en: 'Being quiet creates no risk justifying disclosure without consent.', ar: 'الهدوء لا يخلق خطراً يبرر الإفصاح دون موافقة.' },
      { en: 'Correct — serious risk to life or legal duties can justify limited disclosure.', ar: 'صحيح — الخطر الجسيم على الحياة أو الواجبات القانونية قد تبرر إفصاحاً محدوداً.' },
    ],
  },
  'q-L12-033-04': {
    vignette: { en: 'A man with schizophrenia calmly refuses routine bloods, understanding the consequences.', ar: 'رجل مصاب بالفصام يرفض بهدوء تحاليل روتينية وهو يفهم العواقب.' },
    optionRationales: [
      { en: 'Correct — assess capacity first; a capable refusal must be respected.', ar: 'صحيح — قيّم القدرة أولاً؛ فالرفض من شخص قادر يجب احترامه.' },
      { en: 'Taking blood anyway would be assault without lawful authority to proceed.', ar: 'أخذ الدم رغم ذلك اعتداء دون سلطة قانونية للمضي قدماً.' },
      { en: 'Family pressure cannot override a capable adult refusal of treatment.', ar: 'ضغط الأسرة لا يستطيع تجاوز رفض بالغ قادر للعلاج.' },
      { en: 'Threats coerce consent and destroy trust in the care team.', ar: 'التهديدات تُكره على الموافقة وتدمر الثقة بفريق الرعاية.' },
    ],
  },
  'q-L12-033-05': {
    vignette: { en: 'A capable patient declines medication the team believes would help her.', ar: 'مريضة قادرة ترفض دواء يعتقد الفريق أنه سيساعدها.' },
    optionRationales: [
      { en: 'Beneficence means acting for benefit, which might argue for persuading her instead.', ar: 'الإحسان يعني العمل للمنفعة، وقد يدعو لإقناعها بدلاً من ذلك.' },
      { en: 'Correct — autonomy protects self-determination, including refusing beneficial treatment.', ar: 'صحيح — الاستقلالية تحمي تقرير المصير، بما فيه رفض علاج مفيد.' },
      { en: 'Justice concerns fair distribution of resources, not individual refusal rights.', ar: 'العدالة تخص التوزيع العادل للموارد، لا حقوق الرفض الفردية.' },
      { en: 'Non-maleficence is about avoiding harm, not the basis for honouring refusal.', ar: 'عدم الإيذاء يتعلق بتجنب الضرر، لا أساس احترام الرفض.' },
    ],
  },
  'q-L12-033-06': {
    vignette: { en: 'After a busy shift, a nurse sits down to write up incidents.', ar: 'بعد مناوبة مزدحمة، تجلس ممرضة لتوثيق الحوادث.' },
    optionRationales: [
      { en: 'Delayed notes rely on fading memory and lose accuracy and credibility.', ar: 'الملاحظات المتأخرة تعتمد على ذاكرة تتلاشى وتفقد الدقة والمصداقية.' },
      { en: 'Opinions and labels bias readers; records should state observed facts.', ar: 'الآراء والوسوم تحيّز القراء؛ فيجب أن تذكر السجلات حقائق ملاحظة.' },
      { en: 'Correct — prompt, factual documentation protects patient, staff and continuity of care.', ar: 'صحيح — التوثيق الفوري الواقعي يحمي المريض والطاقم واستمرارية الرعاية.' },
      { en: 'Corridor writing risks confidentiality breaches and hurried, incomplete entries.', ar: 'الكتابة في الممر تخاطر بانتهاك السرية وقيود متسرعة ناقصة.' },
    ],
  },
  'q-L12-033-07': {
    vignette: { en: 'A nurse notices yesterday entry recorded the wrong observation time.', ar: 'ممرضة تلاحظ أن قيد الأمس سجل وقت ملاحظة خاطئاً.' },
    optionRationales: [
      { en: 'Rewriting the original falsifies the record and looks like a cover-up.', ar: 'إعادة كتابة الأصل تزور السجل وتبدو كتستر.' },
      { en: 'Deleting a page destroys evidence and breaches professional record standards.', ar: 'حذف صفحة يدمر الأدلة وينتهك معايير السجلات المهنية.' },
      { en: 'Another signature does not correct content and misattributes the entry.', ar: 'توقيع آخر لا يصحح المحتوى وينسب القيد خطأً.' },
      { en: 'Correct — a dated late entry preserves the original and shows transparency.', ar: 'صحيح — قيد متأخر مؤرخ يحفظ الأصل ويظهر الشفافية.' },
    ],
  },
  'q-L12-033-08': {
    vignette: { en: 'A patient with limited English nods silently during a treatment discussion.', ar: 'مريض محدود الإنجليزية يومئ بصمت أثناء نقاش العلاج.' },
    optionRationales: [
      { en: 'Correct — an interpreter lets him understand options and speak for himself.', ar: 'صحيح — المترجم يتيح له فهم الخيارات والتحدث عن نفسه.' },
      { en: 'Deciding for him replaces his voice rather than amplifying it.', ar: 'القرار عنه يستبدل صوته بدلاً من تضخيمه.' },
      { en: 'Avoiding family contact may isolate him without supporting his choices.', ar: 'تجنب تواصل الأسرة قد يعزله دون دعم خياراته.' },
      { en: 'Ignoring complaints silences concerns advocacy should bring forward.', ar: 'تجاهل الشكاوى يسكت مخاوف ينبغي للمناصرة إبرازها.' },
    ],
  },
  'q-L12-033-09': {
    vignette: { en: 'A prescribed medicine clashes with a documented allergy on the chart.', ar: 'دواء موصوف يتعارض مع حساسية موثقة في الملف.' },
    optionRationales: [
      { en: 'Blind obedience makes the nurse accountable for harm she foresaw.', ar: 'الطاعة العمياء تجعل الممرضة مسؤولة عن ضرر توقعته.' },
      { en: 'Correct — challenge respectfully through proper channels before giving anything unsafe.', ar: 'صحيح — اعترض باحترام عبر القنوات الصحيحة قبل إعطاء أي شيء غير آمن.' },
      { en: 'Silent ignoring leaves the dangerous order active for someone else.', ar: 'التجاهل الصامت يترك الأمر الخطير فعالاً لشخص آخر.' },
      { en: 'Shifting responsibility to the patient avoids the nurse professional duty.', ar: 'نقل المسؤولية للمريض يتجنب واجب الممرضة المهني.' },
    ],
  },
  'q-L12-033-10': {
    vignette: { en: 'An anxious family phones asking if their adult son is admitted here.', ar: 'أسرة قلقة تتصل تسأل إن كان ابنها البالغ منوماً هنا.' },
    optionRationales: [
      { en: 'Confirming admission discloses confidential information without his consent.', ar: 'تأكيد التنويم يفصح عن معلومات سرية دون موافقته.' },
      { en: 'A room number reveals even more and could endanger his safety.', ar: 'رقم الغرفة يكشف أكثر وقد يعرض سلامته للخطر.' },
      { en: 'Correct — explain the consent rule kindly and offer to pass a message.', ar: 'صحيح — اشرح قاعدة الموافقة بلطف واعرض تمرير رسالة.' },
      { en: 'Lying that he is absent is dishonest and may cause serious distress.', ar: 'الكذب بأنه غائب غير صادق وقد يسبب ضيقاً شديداً.' },
    ],
  },
  'q-L12-033-11': {
    vignette: { en: 'A confused febrile patient insists on leaving the ward immediately tonight.', ar: 'مريض مشوش ومحموم يصر على مغادرة الجناح فوراً الليلة.' },
    optionRationales: [
      { en: 'Blocking the door physically may be unlawful restraint without assessment first.', ar: 'سد الباب جسدياً قد يكون تقييداً غير قانوني دون تقييم أولاً.' },
      { en: 'Letting him walk out unassessed risks collapse, traffic or exposure outside.', ar: 'تركه يخرج دون تقييم يخاطر بالانهيار أو المرور أو التعرض بالخارج.' },
      { en: 'Immediate sedation without assessment is restrictive and potentially dangerous in delirium.', ar: 'التخدير الفوري دون تقييم مقيد وخطير محتمل في الهذيان.' },
      { en: 'Correct — assess capacity and risk, then act within law and policy.', ar: 'صحيح — قيّم القدرة والخطر، ثم تصرف ضمن القانون والسياسة.' },
    ],
  },
  'q-L12-033-12': {
    vignette: { en: 'A nurse witnesses repeated unsafe practice by a senior colleague.', ar: 'ممرضة تشهد ممارسة غير آمنة متكررة من زميل أقدم.' },
    optionRationales: [
      { en: 'Correct — designated channels with factual records give formal protection and traceability.', ar: 'صحيح — القنوات المخصصة مع سجلات واقعية تمنح حماية رسمية وقابلية تتبع.' },
      { en: 'Social media breaches confidentiality and offers no whistleblowing protection.', ar: 'وسائل التواصل تنتهك السرية ولا توفر حماية للمبلغين.' },
      { en: 'Telling patients spreads alarm without fixing the unsafe system.', ar: 'إخبار المرضى ينشر الذعر دون إصلاح النظام غير الآمن.' },
      { en: 'Waiting for harm abandons patients and weakens any later report.', ar: 'انتظار الضرر يتخلى عن المرضى ويضعف أي بلاغ لاحق.' },
    ],
  },
  // quiz-NV-L12-034 — Involuntary Admission and Restraint: Law, Ethics and Safety
  'q-L12-034-01': {
    vignette: { en: 'A family asks staff to keep their relative locked in against his will.', ar: 'أسرة تطلب من الطاقم إبقاء قريبها محتجزاً ضد إرادته.' },
    optionRationales: [
      { en: 'One doctor opinion alone lacks the safeguards detention law requires.', ar: 'رأي طبيب واحد وحده يفتقر ضمانات قانون الاحتجاز المطلوبة.' },
      { en: 'Family wishes, however worried, confer no legal power to detain.', ar: 'رغبات الأسرة، مهما قلقت، لا تمنح سلطة قانونية للاحتجاز.' },
      { en: 'Correct — statutory criteria, formal process and review rights make detention lawful.', ar: 'صحيح — المعايير القانونية والإجراء الرسمي وحقوق المراجعة تجعل الاحتجاز قانونياً.' },
      { en: 'Nursing judgement informs assessment but cannot itself authorise detention.', ar: 'حكم التمريض يفيد التقييم لكنه لا يستطيع وحده إجازة الاحتجاز.' },
    ],
  },
  'q-L12-034-02': {
    vignette: { en: 'A patient is shouting and pacing but has not threatened anyone.', ar: 'مريض يصرخ ويذرع المكان لكنه لم يهدد أحداً.' },
    optionRationales: [
      { en: 'Short staffing never justifies restricting a patient liberty or body.', ar: 'نقص الطاقم لا يبرر أبداً تقييد حرية مريض أو جسده.' },
      { en: 'Punishment through restraint is abuse, not therapeutic care.', ar: 'العقاب بالتقييد إساءة، لا رعاية علاجية.' },
      { en: 'Routine use normalises coercion and causes trauma and physical harm.', ar: 'الاستخدام الروتيني يطبع الإكراه ويسبب صدمة وضرراً جسدياً.' },
      { en: 'Correct — only immediate danger, as last resort, can justify restraint.', ar: 'صحيح — الخطر الفوري فقط، كملاذ أخير، يستطيع تبرير التقييد.' },
    ],
  },
  'q-L12-034-03': {
    vignette: { en: 'Staff are holding a struggling patient during a violent incident.', ar: 'الطاقم يمسك مريضاً يقاوم أثناء حادث عنيف.' },
    optionRationales: [
      { en: 'Correct — prone restraint with chest pressure can suffocate and has killed patients.', ar: 'صحيح — التقييد الانبطاحي مع ضغط الصدر قد يخنق وقد قتل مرضى.' },
      { en: 'Supported sitting keeps airway and breathing easier to observe.', ar: 'الجلوس المدعوم يجعل مجرى الهواء والتنفس أسهل ملاحظة.' },
      { en: 'Side-lying reduces aspiration and chest compression risks considerably.', ar: 'الاستلقاء الجانبي يقلل مخاطر الشفط وضغط الصدر كثيراً.' },
      { en: 'Supported standing avoids floor holds and chest pressure entirely.', ar: 'الوقوف المدعوم يتجنب الإمساك الأرضي وضغط الصدر تماماً.' },
    ],
  },
  'q-L12-034-04': {
    vignette: { en: 'A newly detained patient asks what rights he still has here.', ar: 'مريض محتجز حديثاً يسأل ما الحقوق التي ما زالت لديه هنا.' },
    optionRationales: [
      { en: 'Detention removes liberty to leave, not basic human and legal rights.', ar: 'الاحتجاز يزيل حرية المغادرة، لا الحقوق الإنسانية والقانونية الأساسية.' },
      { en: 'Correct — information, legal advice, advocacy and complaint routes remain available.', ar: 'صحيح — المعلومات والمشورة القانونية والمناصرة وطرق الشكوى تبقى متاحة.' },
      { en: 'Care is broader than medication, and rights extend beyond treatment.', ar: 'الرعاية أوسع من الدواء، والحقوق تمتد إلى ما بعد العلاج.' },
      { en: 'He may speak, question decisions and seek independent review.', ar: 'يستطيع التحدث ومساءلة القرارات وطلب مراجعة مستقلة.' },
    ],
  },
  'q-L12-034-05': {
    vignette: { en: 'A patient is in seclusion after assaulting another patient earlier.', ar: 'مريض في عزل بعد الاعتداء على مريض آخر سابقاً.' },
    optionRationales: [
      { en: 'Once per shift leaves long unobserved periods where harm can occur.', ar: 'مرة كل مناوبة تترك فترات طويلة دون ملاحظة قد يحدث فيها ضرر.' },
      { en: 'Twice daily is far too infrequent for someone forcibly confined.', ar: 'مرتان يومياً قليل جداً لشخص محبوس قسراً.' },
      { en: 'Correct — continuous observation with regular review protects safety and ends restriction promptly.', ar: 'صحيح — الملاحظة المستمرة مع مراجعة منتظمة تحمي السلامة وتنهي التقييد سريعاً.' },
      { en: 'Weekly checks would be neglect of a highly vulnerable patient.', ar: 'الفحوصات الأسبوعية إهمال لمريض شديد الهشاشة.' },
    ],
  },
  'q-L12-034-06': {
    vignette: { en: 'A patient is escalating, clenching fists and swearing at staff.', ar: 'مريض يتصاعد، يقبض يديه ويشتم الطاقم.' },
    optionRationales: [
      { en: 'Threats escalate fear and anger, making violence more likely.', ar: 'التهديدات تصعد الخوف والغضب، فتجعل العنف أكثر احتمالاً.' },
      { en: 'Ignoring early signs wastes the best chance to prevent crisis.', ar: 'تجاهل العلامات المبكرة يهدر أفضل فرصة لمنع الأزمة.' },
      { en: 'Security first can feel confrontational before calmer options are tried.', ar: 'الأمن أولاً قد يبدو تصادمياً قبل تجربة خيارات أهدأ.' },
      { en: 'Correct — de-escalation and voluntary medication preserve dignity and often avert restraint.', ar: 'صحيح — خفض التصعيد والدواء الطوعي يحفظان الكرامة وغالباً يتجنبان التقييد.' },
    ],
  },
  'q-L12-034-07': {
    vignette: { en: 'Staff consider stopping a detained patient phoning her sister tonight.', ar: 'الطاقم يفكر في منع مريضة محتجزة من الاتصال بأختها الليلة.' },
    optionRationales: [
      { en: 'Correct — restricting communication needs lawful authority, justification and review.', ar: 'صحيح — تقييد التواصل يحتاج سلطة قانونية وتبريراً ومراجعة.' },
      { en: 'Nurse preference is arbitrary and infringes her remaining rights.', ar: 'تفضيل الممرضة تعسفي وينتهك حقوقها المتبقية.' },
      { en: 'Family request cannot authorise restricting an adult patient contact.', ar: 'طلب الأسرة لا يستطيع إجازة تقييد تواصل مريضة بالغة.' },
      { en: 'Unexplained restriction is punitive in effect and legally indefensible.', ar: 'التقييد غير المفسر عقابي في أثره وغير قابل للدفاع قانونياً.' },
    ],
  },
  'q-L12-034-08': {
    vignette: { en: 'After a restraint, a nurse opens the incident record to complete it.', ar: 'بعد تقييد، تفتح ممرضة سجل الحادث لإكماله.' },
    optionRationales: [
      { en: 'Time alone cannot show whether restraint was necessary or proportionate.', ar: 'الوقت وحده لا يستطيع إظهار إن كان التقييد ضرورياً أو متناسباً.' },
      { en: 'Correct — reason, alternatives, duration and condition allow scrutiny and learning.', ar: 'صحيح — السبب والبدائل والمدة والحالة تتيح التدقيق والتعلم.' },
      { en: 'Opinions about character bias review; factual detail is required instead.', ar: 'الآراء عن الشخصية تحيّز المراجعة؛ فالتفصيل الواقعي مطلوب بدلاً منها.' },
      { en: 'Even brief restraint restricts liberty and must always be recorded.', ar: 'حتى التقييد القصير يقيد الحرية ويجب تسجيله دائماً.' },
    ],
  },
  'q-L12-034-09': {
    vignette: { en: 'A ward with frequent restraints reviews how to reduce them sustainably.', ar: 'جناح كثير التقييد يراجع كيفية تقليله بشكل مستدام.' },
    optionRationales: [
      { en: 'More restraint rooms entrench coercion rather than preventing crises.', ar: 'غرف تقييد أكثر ترسخ الإكراه بدلاً من منع الأزمات.' },
      { en: 'Fewer staff means less observation, engagement and early de-escalation.', ar: 'طاقم أقل يعني ملاحظة ومشاركة وخفض تصعيد مبكراً أقل.' },
      { en: 'Correct — prevention training and trigger awareness stop incidents before force.', ar: 'صحيح — تدريب الوقاية والوعي بالمثيرات يوقف الحوادث قبل القوة.' },
      { en: 'Longer detention increases frustration and institutional conflict, not safety.', ar: 'الاحتجاز الأطول يزيد الإحباط والصراع المؤسسي، لا السلامة.' },
    ],
  },
  'q-L12-034-10': {
    vignette: { en: 'A detained man rattles the locked door, demanding to know why.', ar: 'رجل محتجز يهز الباب المقفل مطالباً بمعرفة السبب.' },
    optionRationales: [
      { en: 'Hospital policy is vague and does not explain his legal position.', ar: 'سياسة المستشفى غامضة ولا تشرح موقفه القانوني.' },
      { en: 'Refusing answers increases anger and undermines trust and rights.', ar: 'رفض الإجابات يزيد الغضب ويقوض الثقة والحقوق.' },
      { en: 'Police are not responsible for explaining his detention and review rights.', ar: 'الشرطة ليست مسؤولة عن شرح احتجازه وحقوق مراجعته.' },
      { en: 'Correct — plain explanation plus written information respects rights and reduces conflict.', ar: 'صحيح — شرح بسيط مع معلومات مكتوبة يحترم الحقوق ويقلل الصراع.' },
    ],
  },
  'q-L12-034-11': {
    vignette: { en: 'On a short-staffed night, a colleague suggests tying down a wandering patient.', ar: 'في ليلة نقص طاقم، زميل يقترح ربط مريض يتجول.' },
    optionRationales: [
      { en: 'Correct — refuse and escalate; staffing problems never justify restraint.', ar: 'صحيح — ارفض وصعّد؛ فمشكلات التوظيف لا تبرر التقييد أبداً.' },
      { en: 'Agreeing makes you party to unlawful, abusive restrictive practice.', ar: 'الموافقة تجعلك طرفاً في ممارسة مقيدة غير قانونية ومسيئة.' },
      { en: 'Brief restraint for convenience is still restraint without justification.', ar: 'التقييد القصير للراحة ما زال تقييداً دون تبرير.' },
      { en: 'Labelling it safety falsifies the record and hides abuse.', ar: 'تسميته سلامة تزور السجل وتخفي الإساءة.' },
    ],
  },
  'q-L12-034-12': {
    vignette: { en: 'A seclusion episode has just ended and the patient is calm again.', ar: 'نوبة عزل انتهت للتو والمريض هادئ مجدداً.' },
    optionRationales: [
      { en: 'Silence leaves trauma unprocessed and lessons unlearned for next time.', ar: 'الصمت يترك الصدمة غير معالجة والدروس غير متعلمة للمرة القادمة.' },
      { en: 'Correct — debriefing patient and staff identifies triggers and prevention strategies.', ar: 'صحيح — مناقشة المريض والطاقم تحدد المثيرات واستراتيجيات الوقاية.' },
      { en: 'Blame damages trust and ignores system factors behind escalation.', ar: 'اللوم يضر الثقة ويتجاهل عوامل النظام خلف التصعيد.' },
      { en: 'Deleting records destroys accountability and legal evidence of restriction.', ar: 'حذف السجلات يدمر المساءلة والأدلة القانونية على التقييد.' },
    ],
  },
  // quiz-NV-L12-035 — The Therapeutic Milieu: Creating a Safe Ward Environment
  'q-L12-035-01': {
    vignette: { en: 'A new ward manager reviews how daily ward life affects recovery.', ar: 'مديرة جناح جديدة تراجع كيف تؤثر حياة الجناح اليومية على التعافي.' },
    optionRationales: [
      { en: 'Buildings matter, but relationships, routines and culture are equally therapeutic.', ar: 'المباني مهمة، لكن العلاقات والروتين والثقافة علاجية بالقدر نفسه.' },
      { en: 'Medication is one tool; the environment itself also heals or harms.', ar: 'الدواء أداة واحدة؛ فالبيئة نفسها تشفي أو تؤذي أيضاً.' },
      { en: 'Groups help, but meals, rules and staff behaviour also shape recovery.', ar: 'المجموعات تساعد، لكن الوجبات والقواعد وسلوك الطاقم تشكل التعافي أيضاً.' },
      { en: 'Correct — the whole ward environment is deliberately used as part of treatment.', ar: 'صحيح — بيئة الجناح كلها تُستخدم عمداً كجزء من العلاج.' },
    ],
  },
  'q-L12-035-02': {
    vignette: { en: 'Patients ask each morning whether activities will happen as announced yesterday.', ar: 'المرضى يسألون كل صباح إن كانت الأنشطة ستحدث كما أُعلنت أمس.' },
    optionRationales: [
      { en: 'Correct — kept routines build predictability, safety and trust in staff.', ar: 'صحيح — الروتين المحفوظ يبني القابلية للتنبؤ والسلامة والثقة بالطاقم.' },
      { en: 'Constantly changing rules feels arbitrary and fuels anxiety and conflict.', ar: 'تغيير القواعد باستمرار يبدو تعسفياً ويغذي القلق والصراع.' },
      { en: 'Unplanned activity leaves patients uncertain and under-occupied for long stretches.', ar: 'النشاط غير المخطط يترك المرضى غير متأكدين وبلا شغل لفترات طويلة.' },
      { en: 'Inconsistent staff responses invite splitting and undermine ward safety.', ar: 'استجابات الطاقم غير المتسقة تدعو للانقسام وتقوض سلامة الجناح.' },
    ],
  },
  'q-L12-035-03': {
    vignette: { en: 'Two nurses walk the ward checking bathrooms, ligature points and exits.', ar: 'ممرضتان تتجولان في الجناح تفحصان الحمامات ونقاط الربط والمخارج.' },
    optionRationales: [
      { en: 'Treating rounds as paperwork misses hazards they exist to find.', ar: 'معاملة الجولات كأوراق تفوت المخاطر التي وجدت لاكتشافها.' },
      { en: 'Correct — systematic checks identify environmental risk before someone is harmed.', ar: 'صحيح — الفحوصات المنهجية تحدد مخاطر البيئة قبل أن يتأذى أحد.' },
      { en: 'Yearly checks cannot keep pace with daily changing ward risks.', ar: 'الفحوصات السنوية لا تستطيع مواكبة مخاطر الجناح المتغيرة يومياً.' },
      { en: 'Safety rounds are a core duty, never an optional extra.', ar: 'جولات السلامة واجب أساسي، لا إضافة اختيارية أبداً.' },
    ],
  },
  'q-L12-035-04': {
    vignette: { en: 'A patient returns from leave carrying several items in his pockets.', ar: 'مريض يعود من إجازة حاملاً عدة أشياء في جيوبه.' },
    optionRationales: [
      { en: 'Books are generally safe and support occupation and calm.', ar: 'الكتب آمنة عموماً وتدعم الشغل والهدوء.' },
      { en: 'Socks pose minimal risk and need no special restriction policy.', ar: 'الجوارب تشكل خطراً ضئيلاً ولا تحتاج سياسة تقييد خاصة.' },
      { en: 'Correct — lighters, sharps and glass can be used for self-harm or assault.', ar: 'صحيح — الولاعات والأدوات الحادة والزجاج قد تُستخدم لإيذاء النفس أو الاعتداء.' },
      { en: 'Pillows are ordinary bedding, managed through routine ward safety.', ar: 'الوسائد فراش عادي يُدار عبر سلامة الجناح الروتينية.' },
    ],
  },
  'q-L12-035-05': {
    vignette: { en: 'A ward plans its weekly programme of therapeutic groups for patients.', ar: 'جناح يخطط برنامجه الأسبوعي للمجموعات العلاجية للمرضى.' },
    optionRationales: [
      { en: 'Large compulsory groups silence anxious patients and feel coercive.', ar: 'المجموعات الكبيرة الإلزامية تسكت المرضى القلقين وتبدو قسرية.' },
      { en: 'Without structure, groups drift and dominant voices take over.', ar: 'دون بنية، تنحرف المجموعات وتسيطر الأصوات المهيمنة.' },
      { en: 'No confidentiality stops honest sharing and breaches patient trust.', ar: 'غياب السرية يوقف المشاركة الصادقة وينتهك ثقة المرضى.' },
      { en: 'Correct — small, predictable, voluntary groups feel safe enough to participate.', ar: 'صحيح — مجموعات صغيرة متوقعة طوعية تبدو آمنة بما يكفي للمشاركة.' },
    ],
  },
  'q-L12-035-06': {
    vignette: { en: 'A grateful patient offers her nurse an expensive watch at discharge.', ar: 'مريضة ممتنة تعرض على ممرضتها ساعة باهظة عند الخروج.' },
    optionRationales: [
      { en: 'Correct — valuable gifts blur professional boundaries and create obligation or favouritism.', ar: 'صحيح — الهدايا القيمة تطمس الحدود المهنية وتخلق التزاماً أو محاباة.' },
      { en: 'Explaining rules is normal professional communication within boundaries.', ar: 'شرح القواعد تواصل مهني طبيعي ضمن الحدود.' },
      { en: 'Handover is essential teamwork, not a boundary problem.', ar: 'التسليم عمل جماعي أساسي، لا مشكلة حدود.' },
      { en: 'Keeping appointments models reliability patients can trust.', ar: 'الوفاء بالمواعيد يقدم نموذج موثوقية يثق به المرضى.' },
    ],
  },
  'q-L12-035-07': {
    vignette: { en: 'Patients help set tables and plan the weekend activity board together.', ar: 'المرضى يساعدون في تجهيز الطاولات وتخطيط لوحة نشاط عطلة نهاية الأسبوع معاً.' },
    optionRationales: [
      { en: 'Saving staff time is incidental; the purpose is therapeutic participation.', ar: 'توفير وقت الطاقم عرضي؛ فالغرض مشاركة علاجية.' },
      { en: 'Correct — contributing restores self-worth and counters helpless patient passivity.', ar: 'صحيح — المساهمة تستعيد تقدير الذات وتواجه سلبية المريض العاجزة.' },
      { en: 'Chores as punishment would be coercive and destroy therapeutic trust.', ar: 'الأعمال كعقاب قسرية وتدمر الثقة العلاجية.' },
      { en: 'Filling time alone misses the recovery value of meaningful contribution.', ar: 'ملء الوقت وحده يفوت قيمة التعافي في المساهمة ذات المعنى.' },
    ],
  },
  'q-L12-035-08': {
    vignette: { en: 'One nurse allows phone use at night while another confiscates phones.', ar: 'ممرضة تسمح باستخدام الهاتف ليلاً بينما أخرى تصادر الهواتف.' },
    optionRationales: [
      { en: 'Individual brilliance cannot compensate for contradictory team messages.', ar: 'التألق الفردي لا يستطيع تعويض رسائل فريق متناقضة.' },
      { en: 'Strictness without consistency feels punitive and provokes testing behaviour.', ar: 'الصرامة دون اتساق تبدو عقابية وتثير سلوك الاختبار.' },
      { en: 'Correct — consistent responses from all staff create safety and predictability.', ar: 'صحيح — استجابات متسقة من كل الطاقم تخلق سلامة وقابلية تنبؤ.' },
      { en: 'Distance prevents engagement and misses early warning signs.', ar: 'البعد يمنع المشاركة ويفوت علامات الإنذار المبكر.' },
    ],
  },
  'q-L12-035-09': {
    vignette: { en: 'Patients sit in the day room for hours with nothing scheduled.', ar: 'المرضى يجلسون في غرفة النهار لساعات دون شيء مجدول.' },
    optionRationales: [
      { en: 'Boredom and rumination during empty hours usually worsen symptoms.', ar: 'الملل والاجترار أثناء الساعات الفارغة يسوءان الأعراض عادة.' },
      { en: 'Idle, crowded spaces are where incidents most often ignite.', ar: 'الأماكن الخاملة المزدحمة هي حيث تشتعل الحوادث غالباً.' },
      { en: 'Empty time provides no skills, structure or therapeutic contact.', ar: 'الوقت الفارغ لا يوفر مهارات أو بنية أو تواصلاً علاجياً.' },
      { en: 'Correct — unstructured time breeds anxiety, conflict and symptom escalation.', ar: 'صحيح — الوقت غير المنظم يولد القلق والصراع وتصعيد الأعراض.' },
    ],
  },
  'q-L12-035-10': {
    vignette: { en: 'A patient whispers asking the nurse to hide his phone from colleagues.', ar: 'مريض يهمس طالباً من الممرضة إخفاء هاتفه عن الزملاء.' },
    optionRationales: [
      { en: 'Correct — honesty about policy and team involvement keeps boundaries and safety intact.', ar: 'صحيح — الصدق بشأن السياسة وإشراك الفريق يحفظان الحدود والسلامة.' },
      { en: 'Hiding it colludes against the team and breaks ward rules secretly.', ar: 'إخفاؤه تواطؤ ضد الفريق وكسر لقواعد الجناح سراً.' },
      { en: 'Confiscation without explanation feels punitive and escalates conflict unnecessarily.', ar: 'المصادرة دون شرح تبدو عقابية وتصعد الصراع بلا ضرورة.' },
      { en: 'Ignoring leaves the request unresolved and trust damaged.', ar: 'التجاهل يترك الطلب دون حل والثقة متضررة.' },
    ],
  },
  'q-L12-035-11': {
    vignette: { en: 'A colleague spends long private time with one patient and shares personal details.', ar: 'زميلة تقضي وقتاً خاصاً طويلاً مع مريض واحد وتشارك تفاصيل شخصية.' },
    optionRationales: [
      { en: 'Ignoring boundary drift lets exploitation or dependency develop unchecked.', ar: 'تجاهل انحراف الحدود يترك الاستغلال أو الاعتماد يتطور دون رقابة.' },
      { en: 'Correct — raising it early protects patient, colleague and professional standards.', ar: 'صحيح — إثارته مبكراً يحمي المريض والزميلة والمعايير المهنية.' },
      { en: 'Telling patients spreads gossip and breaches colleague confidentiality.', ar: 'إخبار المرضى ينشر النميمة وينتهك سرية الزميلة.' },
      { en: 'Joining in compounds the boundary violation instead of correcting it.', ar: 'الانضمام يفاقم انتهاك الحدود بدلاً من تصحيحه.' },
    ],
  },
  'q-L12-035-12': {
    vignette: { en: 'During safety rounds, nurses inspect a bathroom recently repaired by maintenance.', ar: 'أثناء جولات السلامة، ممرضات يفحصن حماماً أصلحته الصيانة حديثاً.' },
    optionRationales: [
      { en: 'A crooked picture is cosmetic and can wait for routine fixing.', ar: 'صورة مائلة تجميلية ويمكنها انتظار إصلاح روتيني.' },
      { en: 'A dull noticeboard affects information quality, not immediate safety.', ar: 'لوحة إعلانات باهتة تؤثر جودة المعلومات، لا السلامة الفورية.' },
      { en: 'Correct — an exposed ligature point is an immediate self-harm hazard.', ar: 'صحيح — نقطة ربط مكشوفة خطر إيذاء نفس فوري.' },
      { en: 'Cold tea is a comfort issue, not an urgent safety threat.', ar: 'الشاي البارد قضية راحة، لا تهديد سلامة عاجل.' },
    ],
  },
  // quiz-NV-L12-036 — Caring for the Older Adult with Mental Illness
  'q-L12-036-01': {
    vignette: { en: 'An older widow visits repeatedly with aches, poor appetite and weight loss.', ar: 'أرملة مسنة تزور مراراً بآلام وضعف شهية وفقدان وزن.' },
    optionRationales: [
      { en: 'Correct — late-life depression often shows physically before low mood is voiced.', ar: 'صحيح — اكتئاب أواخر العمر يظهر جسدياً غالباً قبل التعبير عن المزاج المنخفض.' },
      { en: 'Euphoria suggests mania, the opposite pole from depression.', ar: 'النشوة تشير للهوس، القطب المعاكس للاكتئاب.' },
      { en: 'Hyperactivity is not characteristic; slowing and withdrawal are typical.', ar: 'فرط النشاط ليس مميزاً؛ فالتباطؤ والانسحاب نموذجيان.' },
      { en: 'Grandiosity belongs to mania or psychosis, not typical depression.', ar: 'العظمة تنتمي للهوس أو الذهان، لا الاكتئاب النموذجي.' },
    ],
  },
  'q-L12-036-02': {
    vignette: { en: 'A family says their father sudden confusion is just old age.', ar: 'أسرة تقول إن تشوش والدها المفاجئ مجرد شيخوخة.' },
    optionRationales: [
      { en: 'Ageing alone does not cause confusion; dismissing it misses treatable illness.', ar: 'الشيخوخة وحدها لا تسبب التشوش؛ فرفضه يفوت مرضاً قابلاً للعلاج.' },
      { en: 'Correct — new confusion signals delirium, infection or another cause needing investigation.', ar: 'صحيح — التشوش الجديد يشير لهذيان أو عدوى أو سبب آخر يحتاج تحقيقاً.' },
      { en: 'Dementia develops gradually; sudden confusion is usually delirium instead.', ar: 'الخرف يتطور تدريجياً؛ فالتشوش المفاجئ هذيان عادة بدلاً من ذلك.' },
      { en: 'Many causes, like infection or dehydration, are reversible with treatment.', ar: 'أسباب كثيرة، كالعدوى أو الجفاف، قابلة للعكس بالعلاج.' },
    ],
  },
  'q-L12-036-03': {
    vignette: { en: 'A frail older patient starts a new medicine for agitation today.', ar: 'مريض مسن هش يبدأ دواءً جديداً للهياج اليوم.' },
    optionRationales: [
      { en: 'High starting amounts overwhelm slower metabolism and cause harm quickly.', ar: 'الكميات البدئية العالية ترهق استقلاباً أبطأ وتسبب ضرراً سريعاً.' },
      { en: 'Older bodies usually need less, never automatically double adult amounts.', ar: 'الأجسام المسنة تحتاج عادة أقل، لا ضعف كميات البالغين تلقائياً أبداً.' },
      { en: 'Correct — cautious titration balances benefit against sensitivity and interactions.', ar: 'صحيح — المعايرة الحذرة توازن المنفعة مقابل الحساسية والتفاعلات.' },
      { en: 'Avoiding all medicines denies effective treatment for serious illness.', ar: 'تجنب كل الأدوية ينكر علاجاً فعالاً لمرض خطير.' },
    ],
  },
  'q-L12-036-04': {
    vignette: { en: 'An older man on several sedating medicines becomes unsteady and forgetful.', ar: 'رجل مسن على أدوية مهدئة عدة يصبح غير ثابت وكثير النسيان.' },
    optionRationales: [
      { en: 'Hair loss is not the characteristic danger of these drug classes.', ar: 'تساقط الشعر ليس الخطر المميز لهذه الفئات الدوائية.' },
      { en: 'Weight change may occur, but injury from falls matters far more.', ar: 'تغير الوزن قد يحدث، لكن إصابة السقوط تهم أكثر بكثير.' },
      { en: 'Hearing does not improve; cognition and balance typically worsen instead.', ar: 'السمع لا يتحسن؛ فالإدراك والتوازن يسوءان عادة بدلاً من ذلك.' },
      { en: 'Correct — sedation and anticholinergic effects cause falls, fractures and delirium.', ar: 'صحيح — التخدير والآثار المضادة للكولين تسبب سقوطاً وكسوراً وهذياناً.' },
    ],
  },
  'q-L12-036-05': {
    vignette: { en: 'During pneumonia, an older patient scores poorly on memory testing.', ar: 'أثناء الالتهاب الرئوي، مريض مسن يسجل ضعيفاً في اختبار الذاكرة.' },
    optionRationales: [
      { en: 'Correct — delirium mimics dementia; retest after recovery before labelling.', ar: 'صحيح — الهذيان يحاكي الخرف؛ فأعد الاختبار بعد التعافي قبل الوسم.' },
      { en: 'Diagnosing dementia during acute illness risks a wrong lifelong label.', ar: 'تشخيص الخرف أثناء مرض حاد يخاطر بوسم خاطئ مدى الحياة.' },
      { en: 'Avoiding testing forever misses genuine dementia needing support planning.', ar: 'تجنب الاختبار للأبد يفوت خرفاً حقيقياً يحتاج تخطيط دعم.' },
      { en: 'One score during illness cannot separate delirium from dementia reliably.', ar: 'نتيجة واحدة أثناء المرض لا تستطيع فصل الهذيان عن الخرف بموثوقية.' },
    ],
  },
  'q-L12-036-06': {
    vignette: { en: 'A widowed older man quietly gives away his treasured tools.', ar: 'رجل مسن أرمل يعطي بهدوء أدواته العزيزة.' },
    optionRationales: [
      { en: 'Teenage girls self-harm often, but completed suicide rates are lower.', ar: 'المراهقات يؤذين أنفسهن غالباً، لكن معدلات الانتحار المكتمل أقل.' },
      { en: 'Correct — older men die by suicide at the highest rate, often lethally.', ar: 'صحيح — الرجال المسنون يموتون بالانتحار بأعلى معدل، غالباً بوسائل مميتة.' },
      { en: 'Young children very rarely complete suicide compared with older adults.', ar: 'الأطفال الصغار نادراً جداً ما يكملون الانتحار مقارنة بالمسنين.' },
      { en: 'Middle-aged women have lower completed rates than older men.', ar: 'النساء في منتصف العمر لديهن معدلات مكتملة أقل من الرجال المسنين.' },
    ],
  },
  'q-L12-036-07': {
    vignette: { en: 'A distressed patient with dementia is shouting through the night repeatedly.', ar: 'مريض خرف مضطرب يصرخ طوال الليل مراراً.' },
    optionRationales: [
      { en: 'Long-term first-line use exposes her to serious harm without lasting benefit.', ar: 'الاستخدام طويل الأمد كخط أول يعرضها لضرر جسيم دون منفعة دائمة.' },
      { en: 'These medicines carry well-documented risks in dementia, including stroke.', ar: 'هذه الأدوية تحمل مخاطر موثقة جيداً في الخرف، بما فيها السكتة.' },
      { en: 'Correct — increased mortality means brief use only for severe distress or risk.', ar: 'صحيح — زيادة الوفيات تعني استخداماً قصيراً فقط للضيق الشديد أو الخطر.' },
      { en: 'Antipsychotics do not restore memory and may worsen cognition.', ar: 'مضادات الذهان لا تستعيد الذاكرة وقد تسوء الإدراك.' },
    ],
  },
  'q-L12-036-08': {
    vignette: { en: 'Staff discuss an older patient care plan while she sits beside them.', ar: 'الطاقم يناقش خطة رعاية مريضة مسنة بينما تجلس بجانبهم.' },
    optionRationales: [
      { en: 'Deciding everything strips autonomy she may still exercise well.', ar: 'القرار عن كل شيء يجرد استقلالية قد ما زالت تمارسها جيداً.' },
      { en: 'Ignored pain causes suffering and behaviour wrongly blamed on dementia.', ar: 'الألم المتجاهل يسبب معاناة وسلوكاً يُلام خطأً على الخرف.' },
      { en: 'Talking over her treats her as absent and erodes dignity.', ar: 'الحديث فوقها يعاملها كغائبة ويقوض الكرامة.' },
      { en: 'Correct — support remaining abilities and choices rather than replacing them.', ar: 'صحيح — ادعم القدرات والخيارات المتبقية بدلاً من استبدالها.' },
    ],
  },
  'q-L12-036-09': {
    vignette: { en: 'A woman with dementia grimaces and resists care during hip movement.', ar: 'امرأة مصابة بالخرف تتجهم وتقاوم الرعاية أثناء حركة الورك.' },
    optionRationales: [
      { en: 'Correct — people unable to report pain often show it through agitation.', ar: 'صحيح — من لا يستطيع الإبلاغ عن الألم يظهره غالباً عبر الهياج.' },
      { en: 'Untreated pain fragments sleep rather than improving it.', ar: 'الألم غير المعالج يجزئ النوم بدلاً من تحسينه.' },
      { en: 'Pain suppresses appetite, making weight gain unlikely.', ar: 'الألم يثبط الشهية، فيجعل زيادة الوزن غير مرجحة.' },
      { en: 'Appetite usually falls when pain goes unrecognised and untreated.', ar: 'الشهية تنخفض عادة عندما يبقى الألم غير معترف به وغير معالج.' },
    ],
  },
  'q-L12-036-10': {
    vignette: { en: 'An older depressed man tells the nurse life is not worth living.', ar: 'رجل مسن مكتئب يخبر الممرضة أن الحياة لا تستحق العيش.' },
    optionRationales: [
      { en: 'Assuming normality misses the highest-risk suicide group entirely.', ar: 'افتراض الطبيعية يفوت مجموعة خطر الانتحار الأعلى تماماً.' },
      { en: 'Correct — ask directly about thoughts, plan and means, then escalate.', ar: 'صحيح — اسأل مباشرة عن الأفكار والخطة والوسائل، ثم صعّد.' },
      { en: 'Changing subject signals discomfort and closes down disclosure.', ar: 'تغيير الموضوع يشير لعدم ارتياح ويغلق الإفصاح.' },
      { en: 'Brief reassurance without assessment leaves lethal risk unexplored.', ar: 'الطمأنينة القصيرة دون تقييم تترك خطراً مميتاً غير مستكشف.' },
    ],
  },
  'q-L12-036-11': {
    vignette: { en: 'A drowsy patient on multiple sedating medicines has fallen twice this week.', ar: 'مريض نعسان على أدوية مهدئة متعددة سقط مرتين هذا الأسبوع.' },
    optionRationales: [
      { en: 'More sedation deepens drowsiness and makes further falls likelier.', ar: 'مزيد من التخدير يعمق النعاس ويجعل مزيداً من السقوط أرجح.' },
      { en: 'Restraint increases injury, delirium and loss of mobility.', ar: 'التقييد يزيد الإصابة والهذيان وفقدان الحركة.' },
      { en: 'Correct — prescriber review of sedating burden plus falls measures addresses cause.', ar: 'صحيح — مراجعة الواصف لعبء التخدير مع تدابير السقوط تعالج السبب.' },
      { en: 'Ignoring falls invites fracture, head injury and loss of independence.', ar: 'تجاهل السقوط يدعو كسراً وإصابة رأس وفقدان استقلال.' },
    ],
  },
  'q-L12-036-12': {
    vignette: { en: 'An exhausted wife says she cannot continue caring for her husband alone.', ar: 'زوجة منهكة تقول إنها لا تستطيع مواصلة رعاية زوجها وحدها.' },
    optionRationales: [
      { en: 'Telling her to continue ignores carer breakdown and safety risks.', ar: 'إخبارها بالمواصلة يتجاهل انهيار مقدمة الرعاية ومخاطر السلامة.' },
      { en: 'Admission without discussion overrides both their wishes and alternatives.', ar: 'التنويم دون نقاش يتجاوز رغباتهما والبدائل معاً.' },
      { en: 'Ignoring her plea risks crisis admission or harm at home.', ar: 'تجاهل توسلها يخاطر بتنويم أزمة أو ضرر في المنزل.' },
      { en: 'Correct — respite, services and plan review can sustain caring safely.', ar: 'صحيح — الراحة المؤقتة والخدمات ومراجعة الخطة تستطيع إدامة الرعاية بأمان.' },
    ],
  },
  // quiz-NV-L12-037 — Dual Diagnosis: Mental Illness and Substance Use Together
  'q-L12-037-01': {
    vignette: { en: 'A man with bipolar disorder drinks heavily every day as well.', ar: 'رجل مصاب باضطراب ثنائي القطب يشرب بكثافة كل يوم أيضاً.' },
    optionRationales: [
      { en: 'Two mental illnesses alone does not capture the substance component.', ar: 'مرضان نفسيان وحدهما لا يلتقطان مكوّن المادة.' },
      { en: 'Correct — mental illness plus substance use disorder occurring together defines it.', ar: 'صحيح — مرض نفسي مع اضطراب تعاطي مواد معاً يعرفه.' },
      { en: 'Physical illnesses are not what dual diagnosis refers to.', ar: 'الأمراض الجسدية ليست ما يشير إليه التشخيص المزدوج.' },
      { en: 'By definition two interacting conditions are present, not one.', ar: 'بالتعريف حالتان متفاعلتان موجودتان، لا واحدة.' },
    ],
  },
  'q-L12-037-02': {
    vignette: { en: 'A young man hears voices more after weekends smoking with friends.', ar: 'شاب يسمع أصواتاً أكثر بعد عطلات التدخين مع الأصدقاء.' },
    optionRationales: [
      { en: 'Water has no psychosis-worsening effect in ordinary consumption.', ar: 'الماء لا أثر له في تفاقم الذهان بالاستهلاك العادي.' },
      { en: 'Paracetamol at therapeutic use does not worsen psychotic symptoms.', ar: 'الباراسيتامول بالاستخدام العلاجي لا يفاقم الأعراض الذهانية.' },
      { en: 'Correct — cannabis can trigger and worsen psychosis, especially with vulnerability.', ar: 'صحيح — القنب يستطيع إثارة الذهان وتفاقمه، خاصة مع القابلية.' },
      { en: 'Calcium is a nutrient, not a psychosis-provoking substance.', ar: 'الكالسيوم عنصر غذائي، لا مادة مثيرة للذهان.' },
    ],
  },
  'q-L12-037-03': {
    vignette: { en: 'Services keep telling a patient to fix addiction before mental health help.', ar: 'الخدمات تواصل إخبار مريض بإصلاح الإدمان قبل مساعدة الصحة النفسية.' },
    optionRationales: [
      { en: 'Treating mental illness alone leaves substance use driving relapse.', ar: 'علاج المرض النفسي وحده يترك تعاطي المواد يقود الانتكاس.' },
      { en: 'Treating addiction alone ignores symptoms fuelling self-medication.', ar: 'علاج الإدمان وحده يتجاهل أعراضاً تغذي التداوي الذاتي.' },
      { en: 'Referring elsewhere fragments care and loses people between services.', ar: 'الإحالة لمكان آخر تجزئ الرعاية وتفقد الناس بين الخدمات.' },
      { en: 'Correct — one team addressing both together improves engagement and outcomes.', ar: 'صحيح — فريق واحد يعالج الاثنين معاً يحسن المشاركة والنتائج.' },
    ],
  },
  'q-L12-037-04': {
    vignette: { en: 'A patient ambivalent about drinking attends clinic reluctantly today.', ar: 'مريض متردد بشأن الشرب يحضر العيادة على مضض اليوم.' },
    optionRationales: [
      { en: 'Correct — motivational interviewing explores ambivalence without shaming or arguing.', ar: 'صحيح — المقابلة التحفيزية تستكشف التردد دون إخجال أو جدال.' },
      { en: 'Confrontation provokes defensiveness and dropout from treatment.', ar: 'المواجهة تثير الدفاعية والانسحاب من العلاج.' },
      { en: 'Threats coerce briefly but destroy therapeutic alliance.', ar: 'التهديدات تُكره قصيراً لكنها تدمر التحالف العلاجي.' },
      { en: 'Discharge abandons someone at highest risk of harm.', ar: 'الخروج يتخلى عن شخص بأعلى خطر ضرر.' },
    ],
  },
  'q-L12-037-05': {
    vignette: { en: 'After months abstinent in prison, a man plans using his usual amount.', ar: 'بعد أشهر امتناع في السجن، رجل يخطط لاستخدام كميته المعتادة.' },
    optionRationales: [
      { en: 'The substance itself is unchanged; his body response has changed.', ar: 'المادة نفسها لم تتغير؛ فاستجابة جسده تغيرت.' },
      { en: 'Correct — lost tolerance means a previously tolerated amount can now kill.', ar: 'صحيح — فقدان التحمل يعني كمية محتملة سابقاً قد تقتل الآن.' },
      { en: 'Liver failure is not the immediate mechanism of post-abstinence overdose.', ar: 'فشل الكبد ليس آلية جرعة ما بعد الامتناع الزائدة الفورية.' },
      { en: 'Tolerance falls during abstinence, so risk definitely changes.', ar: 'التحمل ينخفض أثناء الامتناع، فالخطر يتغير حتماً.' },
    ],
  },
  'q-L12-037-06': {
    vignette: { en: 'A patient starting relapse-prevention medicine asks about drinking at a wedding.', ar: 'مريض يبدأ دواء منع انتكاس يسأل عن الشرب في زفاف.' },
    optionRationales: [
      { en: 'Paracetamol does not produce a dangerous reaction with alcohol this way.', ar: 'الباراسيتامول لا ينتج تفاعلاً خطيراً مع الكحول بهذه الطريقة.' },
      { en: 'Vitamin C has no alcohol reaction requiring supervision.', ar: 'فيتامين ج لا تفاعل كحولي له يتطلب إشرافاً.' },
      { en: 'Correct — disulfiram causes a severe reaction if alcohol is consumed.', ar: 'صحيح — الديسلفيرام يسبب تفاعلاً شديداً إن استُهلك الكحول.' },
      { en: 'Antacids neutralise stomach acid without alcohol reaction risk.', ar: 'مضادات الحموضة تعادل حمض المعدة دون خطر تفاعل كحولي.' },
    ],
  },
  'q-L12-037-07': {
    vignette: { en: 'An intoxicated man is paranoid and hearing voices in the emergency department.', ar: 'رجل مخمور مصاب بجنون ارتياب ويسمع أصواتاً في قسم الطوارئ.' },
    optionRationales: [
      { en: 'Intoxication commonly mimics psychosis, so immediate diagnosis is often wrong.', ar: 'التسمم يحاكي الذهان عادة، فالتشخيص الفوري خاطئ غالباً.' },
      { en: 'Saving time now risks lifelong wrong label and treatment.', ar: 'توفير الوقت الآن يخاطر بوسم وعلاج خاطئين مدى الحياة.' },
      { en: 'Follow-up after abstinence is essential to clarify diagnosis.', ar: 'المتابعة بعد الامتناع أساسية لتوضيح التشخيص.' },
      { en: 'Correct — reassess when sober because substances themselves can cause psychotic symptoms.', ar: 'صحيح — أعد التقييم عند الصحو لأن المواد نفسها تستطيع سبب أعراض ذهانية.' },
    ],
  },
  'q-L12-037-08': {
    vignette: { en: 'A homeless woman with depression uses opioids and misses every appointment.', ar: 'امرأة مشردة مكتئبة تتعاطى أفيونات وتفوت كل موعد.' },
    optionRationales: [
      { en: 'Correct — interacting conditions multiply suicide, overdose and homelessness risks.', ar: 'صحيح — الحالات المتفاعلة تضاعف مخاطر الانتحار والجرعة الزائدة والتشرد.' },
      { en: 'Hair loss is not a defining multiplied risk here.', ar: 'تساقط الشعر ليس خطراً مضاعفاً معرفاً هنا.' },
      { en: 'Myopia is unrelated to dual diagnosis risk multiplication.', ar: 'قصر النظر لا علاقة له بمضاعفة خطر التشخيص المزدوج.' },
      { en: 'Eczema is not among the serious multiplied risks described.', ar: 'الأكزيما ليست بين المخاطر المضاعفة الخطيرة الموصوفة.' },
    ],
  },
  'q-L12-037-09': {
    vignette: { en: 'A patient using heroin asks how his partner could help in overdose.', ar: 'مريض يتعاطى الهيروين يسأل كيف تستطيع شريكته المساعدة في جرعة زائدة.' },
    optionRationales: [
      { en: 'Naloxone reverses opioids, not alcohol intoxication effects.', ar: 'النالوكسون يعكس الأفيونات، لا آثار تسمم الكحول.' },
      { en: 'Correct — take-home naloxone saves lives where opioid overdose is possible.', ar: 'صحيح — النالوكسون المنزلي ينقذ أرواحاً حيث جرعة أفيون زائدة محتملة.' },
      { en: 'Indication depends on opioid exposure, not being a child.', ar: 'الداعي يعتمد على التعرض للأفيون، لا كون الشخص طفلاً.' },
      { en: 'Withholding it removes a proven overdose rescue treatment.', ar: 'حجبه يزيل علاج إنقاذ جرعة زائدة مثبتاً.' },
    ],
  },
  'q-L12-037-10': {
    vignette: { en: 'A patient returns intoxicated after missing two clinic appointments recently.', ar: 'مريض يعود مخموراً بعد تفويت موعدي عيادة حديثاً.' },
    optionRationales: [
      { en: 'Discharge punishes relapse, a feature of the disorder itself.', ar: 'الخروج يعاقب الانتكاس، وهو سمة الاضطراب نفسه.' },
      { en: 'Lecturing shames him and makes future attendance less likely.', ar: 'المحاضرة تخجله وتجعل الحضور المستقبلي أقل احتمالاً.' },
      { en: 'Correct — non-blaming re-engagement and barrier review keep treatment possible.', ar: 'صحيح — إعادة مشاركة دون لوم ومراجعة عوائق تبقي العلاج ممكناً.' },
      { en: 'Refusal abandons him when risk and need are highest.', ar: 'الرفض يتخلى عنه عندما الخطر والحاجة أعلى.' },
    ],
  },
  'q-L12-037-11': {
    vignette: { en: 'A man with schizophrenia smoking cannabis heavily has stopped his antipsychotic.', ar: 'رجل مصاب بالفصام يدخن القنب بكثافة أوقف مضاد الذهان.' },
    optionRationales: [
      { en: 'Waiting passively allows relapse and risk to escalate unseen.', ar: 'الانتظار السلبي يتيح الانتكاس والخطر التصعيد دون رؤية.' },
      { en: 'Discharge removes support precisely when relapse risk peaks.', ar: 'الخروج يزيل الدعم تحديداً عندما يبلغ خطر الانتكاس ذروته.' },
      { en: 'Ignoring stopped treatment misses early relapse warning signs.', ar: 'تجاهل العلاج الموقوف يفوت علامات إنذار انتكاس مبكر.' },
      { en: 'Correct — assess relapse and risk, then restart treatment collaboratively with him.', ar: 'صحيح — قيّم الانتكاس والخطر، ثم أعد بدء العلاج تعاونياً معه.' },
    ],
  },
  'q-L12-037-12': {
    vignette: { en: 'Mental health and addiction teams each say the other should lead care.', ar: 'فريقا الصحة النفسية والإدمان كل يقول إن الآخر يجب أن يقود الرعاية.' },
    optionRationales: [
      { en: 'Correct — one key worker and shared plan stop people falling between services.', ar: 'صحيح — عامل رئيسي واحد وخطة مشتركة يوقفان سقوط الناس بين الخدمات.' },
      { en: 'Separate silent referrals recreate the gap causing disengagement.', ar: 'الإحالات المنفصلة الصامتة تعيد خلق الفجوة المسببة للانفصال.' },
      { en: 'Repeated assessments burden patients without coordinating actual treatment.', ar: 'التقييمات المتكررة تثقل المرضى دون تنسيق علاج فعلي.' },
      { en: 'Waiting lists delay help while risks continue escalating.', ar: 'قوائم الانتظار تؤخر المساعدة بينما المخاطر تواصل التصعيد.' },
    ],
  },
};
