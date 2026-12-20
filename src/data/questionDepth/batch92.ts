/**
 * Phase 92 question depth, batch 92 — quiz-NV-L11-018 (Pain Management in Children: Pharmacological and Non-Pharmacological Approaches — Practice Questions), quiz-NV-L11-019 (Caring for the Hospitalised Child: Family-Centred Care — Practice Questions), quiz-NV-L11-020 (Child Safeguarding: Recognising Abuse and Neglect — Practice Questions), quiz-NV-L11-021 (Adolescent Mental Health: Anxiety, Depression and Self-Harm — Practice Questions), quiz-NV-L11-022 (Risk Behaviours in Adolescence: Substance Use and Sexual Health — Practice Questions), quiz-NV-L11-023 (Paediatric Emergencies: The Acutely Unwell Child — Practice Questions).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH92_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L11-018 — Pain Management in Children: Pharmacological and Non-Pharmacological Approaches — Practice Questions
  'q-L11-018-01': {
    vignette: { en: 'A child after surgery needs pain control with the fewest side effects.', ar: 'طفل بعد عملية يحتاج ضبط ألم بأقل آثار جانبية ممكنة بأمان تام.' },
    optionRationales: [
      { en: 'Pushing one drug to its ceiling raises toxicity without covering every pathway.', ar: 'دفع دواء واحد لسقفه يرفع سمية دون تغطية كل مسارات الألم المختلفة.' },
      { en: 'Opioids alone bring sedation, constipation and breathing depression in children.', ar: 'أفيونات وحدها تجلب تهدئة وإمساكاً وكبت تنفس خطيراً عند الأطفال المرضى.' },
      { en: 'Correct — combining drug classes with comfort measures targets pain through several pathways.', ar: 'صحيح — جمع فئات دوائية بإجراءات راحة يستهدف ألماً عبر مسارات عدة معاً.' },
      { en: 'Avoiding all medicines leaves moderate or severe pain untreated and harmful.', ar: 'تجنب كل أدوية يترك ألماً متوسطاً أو شديداً دون علاج مؤذٍ للطفل.' },
    ],
  },
  'q-L11-018-02': {
    vignette: { en: 'A febrile child with influenza is offered a household painkiller by relatives.', ar: 'طفل محموم بإنفلونزا يعرض عليه أقارب مسكناً منزلياً شائعاً بالبيت دون استشارة.' },
    optionRationales: [
      { en: 'Kidney injury is a concern with some drugs, not the classic aspirin warning.', ar: 'إصابة كلى قلق ببعض أدوية لا تحذير أسبرين الكلاسيكي المعروف بالأطفال.' },
      { en: 'Hearing effects belong to other drug groups, not this viral illness warning.', ar: 'آثار سمع تنتمي فئات دوائية أخرى لا تحذير مرض فيروسي هذا تحديداً.' },
      { en: 'Anaemia is not the reason aspirin is withheld during viral illness.', ar: 'فقر دم ليس سبب حجب أسبرين أثناء مرض فيروسي عند الأطفال الصغار.' },
      { en: 'Correct — aspirin during viral illness is linked to Reye syndrome in children.', ar: 'صحيح — أسبرين أثناء مرض فيروسي مرتبط متلازمة راي عند الأطفال المصابين.' },
    ],
  },
  'q-L11-018-03': {
    vignette: { en: 'A child becomes drowsy with slow breathing after an opioid dose.', ar: 'طفل يصبح نعساناً بتنفس بطيء بعد جرعة أفيونية أعطيت له بالمستشفى.' },
    optionRationales: [
      { en: 'Correct — naloxone antagonises opioids and reverses their respiratory depression promptly.', ar: 'صحيح — نالوكسون يناهض أفيونات ويعكس كبت تنفسها بسرعة عند الطفل المصاب.' },
      { en: 'Flumazenil reverses benzodiazepines, not opioid effects on breathing and consciousness.', ar: 'فلومازينيل يعكس بنزوديازيبينات لا آثار أفيون على تنفس ووعي الطفل المريض.' },
      { en: 'Atropine treats slow heart rhythms, not opioid receptor mediated depression.', ar: 'أتروبين يعالج نظم قلب بطيئاً لا كبتاً بوساطة مستقبلات أفيون بالجسم.' },
      { en: 'Glucagon raises blood glucose and does not reverse opioid toxicity.', ar: 'غلوكاغون يرفع غلوكوز دم ولا يعكس سمية أفيون عند الطفل أبداً.' },
    ],
  },
  'q-L11-018-04': {
    vignette: { en: 'A nurse checks a weight based paracetamol prescription for a small child.', ar: 'ممرضة تفحص وصفة باراسيتامول معتمدة وزناً لطفل صغير قبل إعطائها له.' },
    optionRationales: [
      { en: 'That amount given that often would far exceed safe daily limits.', ar: 'تلك كمية بذلك تكرار تتجاوز بكثير حدوداً يومية آمنة للطفل الصغير.' },
      { en: 'Correct — this weight based range with spaced doses matches standard paediatric prescribing.', ar: 'صحيح — هذا نطاق معتمد وزناً بجرعات متباعدة يطابق وصف أطفال قياسياً.' },
      { en: 'Such a tiny daily amount would leave pain and fever untreated.', ar: 'كمية يومية ضئيلة كهذه تترك ألماً وحمى دون علاج فعال للطفل.' },
      { en: 'A single huge amount risks severe liver injury in a child.', ar: 'كمية ضخمة وحيدة تخاطر إصابة كبد شديدة عند طفل صغير الحجم.' },
    ],
  },
  'q-L11-018-05': {
    vignette: { en: 'A vomiting child with poor urine output is prescribed an anti-inflammatory.', ar: 'طفل يتقيأ بإخراج بول ضعيف يوصف له مضاد التهاب غير ستيرويدي.' },
    optionRationales: [
      { en: 'Mild fever alone is a usual reason to consider this medicine.', ar: 'حمى بسيطة وحدها سبب معتاد اعتبار هذا دواء عند طفل سليم.' },
      { en: 'A healthy hydrated toddler can generally receive it when indicated.', ar: 'طفل صغير سليم مرطب يمكن عموماً تلقيه عند وجود استطباب واضح.' },
      { en: 'Correct — dehydration and renal impairment make ibuprofen risky for kidney perfusion.', ar: 'صحيح — جفاف وضعف كلى يجعلان إيبوبروفين خطراً تروية كلوية عند الطفل.' },
      { en: 'Post operative pain is a common indication when hydration is adequate.', ar: 'ألم بعد عملية استطباب شائع عندما ترطيب كافٍ عند الطفل المريض.' },
    ],
  },
  'q-L11-018-06': {
    vignette: { en: 'A heel prick is planned for a newborn on the postnatal ward.', ar: 'وخز كعب مخطط لمولود جديد بجناح ما بعد ولادة بالمستشفى اليوم.' },
    optionRationales: [
      { en: 'Aspirin is a drug, and an unsafe choice for infants anyway.', ar: 'أسبرين دواء وخيار غير آمن للرضع على أي حال سريرياً أبداً.' },
      { en: 'Naloxone is a reversal drug, not a comfort measure for procedures.', ar: 'نالوكسون دواء عكس لا إجراء راحة لإجراءات مؤلمة عند الرضع الصغار.' },
      { en: 'An opioid infusion is pharmacological and disproportionate for a heel prick.', ar: 'تسريب أفيوني دوائي وغير متناسب وخز كعب بسيط عند مولود جديد.' },
      { en: 'Correct — swaddling with oral sucrose soothes infants during brief painful procedures.', ar: 'صحيح — لف مع سكروز فموي يهدئ رضعاً أثناء إجراءات مؤلمة قصيرة.' },
    ],
  },
  'q-L11-018-07': {
    vignette: { en: 'Observations are due shortly after a child receives morphine for pain.', ar: 'ملاحظات مستحقة بعد وقت قصير تلقي طفل مورفيناً لألم شديد عنده.' },
    optionRationales: [
      { en: 'Correct — sedation level and respiratory rate detect opioid induced breathing depression early.', ar: 'صحيح — مستوى تهدئة ومعدل تنفس يكشفان كبت تنفس أفيونياً مبكراً بأمان.' },
      { en: 'Glucose alone would miss the main danger of opioid administration.', ar: 'غلوكوز وحده يفوت خطراً رئيساً إعطاء أفيون لطفل مريض بالمستشفى اليوم.' },
      { en: 'Urine colour gives no warning of hypoventilation or oversedation risk.', ar: 'لون بول لا يعطي تحذير نقص تهوية أو خطر تهدئة زائدة.' },
      { en: 'Weight guides dosing but does not monitor acute opioid effects.', ar: 'وزن يوجه جرعات لكن لا يراقب آثار أفيون حادة عند الطفل.' },
    ],
  },
  'q-L11-018-08': {
    vignette: { en: 'A child starting regular opioids needs a bowel plan from day one.', ar: 'طفل يبدأ أفيونات منتظمة يحتاج خطة أمعاء منذ يوم أول للعلاج.' },
    optionRationales: [
      { en: 'Hair loss is associated with chemotherapy, not opioid receptor effects.', ar: 'تساقط شعر مرتبط علاجاً كيميائياً لا آثار مستقبلات أفيون بالجسم البشري.' },
      { en: 'Correct — opioids slow gut motility, so constipation needs proactive prevention and treatment.', ar: 'صحيح — أفيونات تبطئ حركة أمعاء لذا إمساك يحتاج وقاية وعلاجاً استباقياً.' },
      { en: 'Tooth decay reflects dental hygiene and sugar, not opioid therapy.', ar: 'تسوس أسنان يعكس نظافة فم وسكراً لا علاجاً أفيونياً عند الأطفال.' },
      { en: 'Weight loss is not the predictable effect needing routine prevention.', ar: 'فقد وزن ليس أثراً متوقعاً يحتاج وقاية روتينية عند طفل يعالج.' },
    ],
  },
  'q-L11-018-09': {
    vignette: { en: 'Blood tests are booked and the child fears the needle most.', ar: 'فحوص دم محجوزة وطفل يخاف إبرة أكثر من أي شيء آخر.' },
    optionRationales: [
      { en: 'Applying it afterwards cannot numb skin before the needle enters.', ar: 'وضعها بعداً لا يمكن تخدير جلد قبل دخول إبرة بطفل خائف.' },
      { en: 'Children benefit from topical anaesthesia just as adults do clinically.', ar: 'أطفال يستفيدون تخديراً موضعياً تماماً كبالغين سريرياً عند إجراءات إبر مؤلمة.' },
      { en: 'Correct — applied beforehand, the cream numbs skin and reduces needle pain.', ar: 'صحيح — توضع مسبقاً فتخدر كريمة جلداً وتقلل ألم إبرة عند الطفل.' },
      { en: 'Surface numbing cannot replace anaesthesia and analgesia for surgical pain.', ar: 'تخدير سطحي لا يستبدل تخديراً وتسكيناً لألم جراحي عميق عند الأطفال.' },
    ],
  },
  'q-L11-018-10': {
    vignette: { en: 'A child on morphine is barely rousable with very slow breathing.', ar: 'طفل على مورفين بالكاد يستيقظ بتنفس بطيء جداً وخطير عليه الآن.' },
    optionRationales: [
      { en: 'Another dose would deepen respiratory depression and could stop breathing.', ar: 'جرعة أخرى تعمق كبت تنفس وقد توقف تنفس طفل تماماً بخطر.' },
      { en: 'Waiting an hour risks hypoxia and arrest in opioid toxicity.', ar: 'انتظار ساعة يخاطر نقص أكسجة وتوقفاً بسمية أفيون عند طفل مريض.' },
      { en: 'Paracetamol does not reverse opioid effects on the breathing centre.', ar: 'باراسيتامول لا يعكس آثار أفيون مركز تنفس بدماغ طفل مصاب الآن.' },
      { en: 'Correct — stop the opioid, support airway and breathing, and give naloxone.', ar: 'صحيح — أوقف أفيوناً وادعم مجرى هواء وتنفساً وأعط نالوكسون للطفل فوراً.' },
    ],
  },
  'q-L11-018-11': {
    vignette: { en: 'The team plans analgesia for the first day after major surgery.', ar: 'فريق يخطط تسكيناً ليوم أول بعد عملية كبرى لطفل بالمستشفى اليوم.' },
    optionRationales: [
      { en: 'Correct — scheduled simple analgesics with opioid rescue give steady multimodal control.', ar: 'صحيح — مسكنات بسيطة مجدولة بإنقاذ أفيوني تعطي ضبطاً متعدد وسائط ثابتاً.' },
      { en: 'Waiting for screaming means pain is already severe and harder to settle.', ar: 'انتظار صراخ يعني ألماً شديداً أصلاً وأصعب تهدئة عند طفل متألم.' },
      { en: 'Letting pain become severe harms recovery, sleep and mobilisation afterwards.', ar: 'ترك ألم يصبح شديداً يؤذي تعافياً ونوماً وحركة بعد عملية الطفل.' },
      { en: 'Comfort measures help but cannot cover major surgical pain alone.', ar: 'إجراءات راحة تساعد لكن لا تغطي ألماً جراحياً كبيراً وحدها أبداً.' },
    ],
  },
  'q-L11-018-12': {
    vignette: { en: 'A child has needed opioids for weeks and pain is now easing.', ar: 'طفل احتاج أفيونات أسابيع وألم يخف الآن تدريجياً مع تعافيه بالمستشفى.' },
    optionRationales: [
      { en: 'Abrupt stopping after prolonged use triggers withdrawal symptoms in children.', ar: 'إيقاف مفاجئ بعد استعمال مطول يثير أعراض انسحاب عند أطفال مرضى.' },
      { en: 'Correct — gradual weaning lets the body readjust and prevents withdrawal symptoms.', ar: 'صحيح — فطام تدريجي يتيح جسماً إعادة تكيف ويمنع أعراض انسحاب مؤلمة.' },
      { en: 'Doubling the dose increases sedation and dependence without clinical need.', ar: 'مضاعفة جرعة تزيد تهدئة واعتماداً دون حاجة سريرية عند طفل يتعافى.' },
      { en: 'Weaning still needs monitoring for pain rebound and withdrawal signs.', ar: 'فطام ما زال يحتاج مراقبة ارتداد ألم وعلامات انسحاب عند الطفل.' },
    ],
  },
  // quiz-NV-L11-019 — Caring for the Hospitalised Child: Family-Centred Care — Practice Questions
  'q-L11-019-01': {
    vignette: { en: 'Parents ask how involved they can be during their child admission.', ar: 'والدان يسألان مدى مشاركتهما ممكنة أثناء قبول طفلهما بالمستشفى للعلاج اليوم.' },
    optionRationales: [
      { en: 'Families are more than visitors; they know the child best.', ar: 'عائلات أكثر زوار فهم يعرفون طفلاً أفضل من أي شخص آخر.' },
      { en: 'Viewing parents as infection risks undermines trust and child comfort.', ar: 'رؤية والدين مخاطر عدوى تقوض ثقة وراحة طفل مريض بالمستشفى كثيراً.' },
      { en: 'Routine should flex around families, not treat them as obstacles.', ar: 'روتين يجب مرونة حول عائلات لا معاملتها عوائق أمام رعاية طفل.' },
      { en: 'Correct — family-centred care makes families partners in care and in decisions.', ar: 'صحيح — رعاية مركزة عائلة تجعل عائلات شركاء رعاية وقرارات علاجية معاً.' },
    ],
  },
  'q-L11-019-02': {
    vignette: { en: 'A toddler screams whenever a parent leaves the bedside briefly.', ar: 'طفل صغير يصرخ كلما غادر والد سريره وقتاً قصيراً بالجناح المزدحم.' },
    optionRationales: [
      { en: 'Correct — separation anxiety peaks in toddlers who recognise carers but not time.', ar: 'صحيح — قلق انفصال يبلغ ذروته صغاراً يعرفون مقدمي رعاية لا وقتاً.' },
      { en: 'Newborns do not yet show this focused separation protest behaviour.', ar: 'مواليد جدد لا يظهرون بعد سلوك احتجاج انفصال مركزاً هذا بوضوح.' },
      { en: 'Older children understand absence and return far better than toddlers.', ar: 'أطفال أكبر يفهمون غياباً وعودة أفضل بكثير أطفال صغار جداً بالمستشفى.' },
      { en: 'Adolescents usually seek independence rather than clinging to parental presence.', ar: 'مراهقون عادة يطلبون استقلالاً بدل تعلق بحضور والدين دائماً بجانبهم بالمستشفى.' },
    ],
  },
  'q-L11-019-03': {
    vignette: { en: 'A ward reviews how procedures feel from the child point of view.', ar: 'جناح يراجع كيف تبدو إجراءات من وجهة نظر طفل مريض خائف.' },
    optionRationales: [
      { en: 'Faster discharge is not the purpose of atraumatic care principles.', ar: 'خروج أسرع ليس غرض مبادئ رعاية لا صادمة عند أطفال مرضى.' },
      { en: 'Correct — atraumatic care minimises both physical pain and psychological distress together.', ar: 'صحيح — رعاية لا صادمة تقلل ألماً جسدياً وضيقاً نفسياً معاً للطفل.' },
      { en: 'Cost reduction does not define care designed around child experience.', ar: 'خفض كلفة لا يعرف رعاية مصممة حول تجربة طفل مريض بالمستشفى.' },
      { en: 'Necessary procedures still happen, but with distress deliberately reduced.', ar: 'إجراءات ضرورية تحدث ما زالت لكن بضيق مخفض عمداً عند الطفل.' },
    ],
  },
  'q-L11-019-04': {
    vignette: { en: 'A young child is distressed every evening when parents go home.', ar: 'طفل صغير منزعج كل مساء عندما يذهب والدان بيتاً ويتركانه وحده.' },
    optionRationales: [
      { en: 'Restricting visiting increases separation distress rather than relieving it effectively.', ar: 'تقييد زيارة يزيد ضيق انفصال بدل تخفيفه بفعالية عند طفل صغير.' },
      { en: 'Sending parents away removes the child main source of security.', ar: 'إبعاد والدين يزيل مصدر أمان طفل رئيساً أثناء إقامة مستشفى صعبة.' },
      { en: 'Correct — rooming in keeps a familiar carer present and eases separation.', ar: 'صحيح — إقامة مرافقة تبقي مقدم رعاية مألوفاً حاضراً وتخفف انفصال طفل.' },
      { en: 'Ward moves add unfamiliar faces and places to existing distress.', ar: 'تنقلات جناح تضيف وجوهاً وأماكن غريبة ضيقاً موجوداً عند طفل مريض.' },
    ],
  },
  'q-L11-019-05': {
    vignette: { en: 'A child needing a cannula wants some say in what happens.', ar: 'طفل يحتاج قنية وريدية يريد بعض رأي بما يحدث له بالمستشفى.' },
    optionRationales: [
      { en: 'Dosing decisions need professional calculation, not child choice or preference.', ar: 'قرارات جرعة تحتاج حساباً مهنياً لا اختيار طفل أو تفضيله الشخصي.' },
      { en: 'Refusing needed treatment is not a safe form of control.', ar: 'رفض علاج ضروري ليس شكل ضبط آمناً لطفل مريض يحتاج رعاية.' },
      { en: 'Going home early may be unsafe and is not offered.', ar: 'ذهاب بيتاً مبكراً قد يكون غير آمن ولا يعرض خياراً للطفل.' },
      { en: 'Correct — small real choices, like which arm, restore some control.', ar: 'صحيح — خيارات حقيقية صغيرة كأي ذراع تعيد بعض ضبط لطفل خائف.' },
    ],
  },
  'q-L11-019-06': {
    vignette: { en: 'A family with limited English needs a consent discussion today.', ar: 'عائلة بإنجليزية محدودة تحتاج مناقشة موافقة اليوم قبل إجراء طفلها الطبي.' },
    optionRationales: [
      { en: 'Correct — trained interpreters protect accuracy, confidentiality and the child from burden.', ar: 'صحيح — مترجمون مدربون يحمون دقة وسرية وطفلاً من عبء ترجمة.' },
      { en: 'Siblings should not carry adult medical information or family pressure.', ar: 'أشقاء لا يحملون معلومات طبية بالغة أو ضغط عائلة صعباً عليهم.' },
      { en: 'Another patient cannot guarantee accuracy or confidentiality of interpretation.', ar: 'مريض آخر لا يضمن دقة أو سرية ترجمة طبية حساسة للعائلة.' },
      { en: 'Untrained staff interpreting risks errors in complex clinical discussions daily.', ar: 'موظفون غير مدربين يترجمون يخاطرون أخطاء مناقشات سريرية معقدة يومياً بالمستشفى.' },
    ],
  },
  'q-L11-019-07': {
    vignette: { en: 'A sibling at home has become clingy and jealous since admission.', ar: 'شقيق بالبيت أصبح متعلقاً وغيوراً منذ قبول أخيه بالمستشفى للعلاج.' },
    optionRationales: [
      { en: 'Excluding siblings deepens fear, guilt and feelings of being forgotten.', ar: 'استبعاد أشقاء يعمق خوفاً وذنباً وشعور نسيان عند طفل بالبيت وحده.' },
      { en: 'Correct — age appropriate explanation and a role help siblings cope well.', ar: 'صحيح — شرح مناسب عمراً ودور يساعدان أشقاء تكيفاً جيداً مع قبول.' },
      { en: 'Silence lets siblings imagine worse explanations than the truth itself.', ar: 'صمت يتيح أشقاء تخيل تفسيرات أسوأ حقيقة نفسها عن مرض أخيهم.' },
      { en: 'Regression signals stress and needs reassurance, never punishment from adults.', ar: 'تراجع يشير إجهاداً ويحتاج طمأنة لا عقاباً أبداً من بالغين حوله.' },
    ],
  },
  'q-L11-019-08': {
    vignette: { en: 'A child with new equipment will need family training before home.', ar: 'طفل بمعدات جديدة سيحتاج تدريب عائلة قبل ذهاب بيتاً بأمان تام.' },
    optionRationales: [
      { en: 'Last day planning leaves no time to teach or arrange support.', ar: 'تخطيط يوم أخير لا يترك وقت تعليم أو ترتيب دعم عائلة.' },
      { en: 'Planning after discharge is too late to prevent avoidable readmission.', ar: 'تخطيط بعد خروج متأخر جداً منع إعادة قبول يمكن تجنبها أصلاً.' },
      { en: 'Correct — discharge planning starts on admission so needs are identified early.', ar: 'صحيح — تخطيط خروج يبدأ قبولاً لتعرف احتياجات مبكراً عند عائلة طفل.' },
      { en: 'Waiting to be asked misses families who do not know options.', ar: 'انتظار سؤال يفوت عائلات لا تعرف خيارات متاحة لدعم طفلها بالبيت.' },
    ],
  },
  'q-L11-019-09': {
    vignette: { en: 'A parent nods through inhaler teaching but looks unsure afterwards.', ar: 'والد يومئ أثناء تعليم منشقة لكن يبدو غير متأكد بعدها تماماً.' },
    optionRationales: [
      { en: 'Signing a form proves paperwork, not understanding of the technique.', ar: 'توقيع نموذج يثبت ورقاً لا فهم تقنية علاج طفل بالبيت بأمان.' },
      { en: 'Repeating ward rules says nothing about home care competence today.', ar: 'تكرار قواعد جناح لا يقول شيئاً كفاءة رعاية بيتية اليوم للعائلة.' },
      { en: 'Payment has no connection to checking learning or understanding gained.', ar: 'دفع لا علاقة له بفحص تعلم أو فهم اكتسبته عائلة طفل.' },
      { en: 'Correct — explaining or showing care back confirms genuine understanding exists.', ar: 'صحيح — شرح أو عرض رعاية عائداً يؤكد فهماً حقيقياً موجوداً عند عائلة.' },
    ],
  },
  'q-L11-019-10': {
    vignette: { en: 'Follow up travel costs more than the family can manage.', ar: 'كلفة سفر متابعة أكثر مما تستطيع عائلة تحمله بظروفها الصعبة الحالية.' },
    optionRationales: [
      { en: 'Correct — exploring barriers and involving support services keeps follow up possible.', ar: 'صحيح — استكشاف عوائق وإشراك خدمات دعم يبقي متابعة ممكنة لعائلة طفل.' },
      { en: 'Dismissing cost concerns risks missed appointments and lost trust entirely.', ar: 'رفض قلق كلفة يخاطر مواعيد فائتة وثقة مفقودة تماماً عند عائلة.' },
      { en: 'Cancelling follow up abandons monitoring the child still clinically needs.', ar: 'إلغاء متابعة يهجر مراقبة ما زال طفل يحتاجها سريرياً بعد خروج.' },
      { en: 'Ignoring the barrier does not make transport suddenly affordable tomorrow.', ar: 'تجاهل عائق لا يجعل نقلاً فجأة ميسوراً غداً لعائلة محدودة دخل.' },
    ],
  },
  'q-L11-019-11': {
    vignette: { en: 'A preschool child faces a week on the ward for treatment.', ar: 'طفل ما قبل مدرسة يواجه أسبوعاً جناحاً لعلاج يحتاجه بالمستشفى الآن.' },
    optionRationales: [
      { en: 'All day bed rest harms development, mood and physical recovery.', ar: 'راحة سرير طوال يوم تؤذي تطوراً ومزاجاً وتعافياً جسدياً لطفل صغير.' },
      { en: 'Correct — routines, familiar toys and play protect development during admission.', ar: 'صحيح — روتين وألعاب مألوفة ولعب تحمي تطوراً أثناء قبول طفل مستشفى.' },
      { en: 'Avoiding visitors isolates the child from comforting familiar people daily.', ar: 'تجنب زوار يعزل طفلاً أشخاصاً مألوفين مريحين يومياً أثناء علاج طويل.' },
      { en: 'Stopping naps disrupts sleep patterns young children still developmentally need.', ar: 'إيقاف قيلولات يعطل أنماط نوم ما زال صغار يحتاجونها تطورياً كل يوم.' },
    ],
  },
  'q-L11-019-12': {
    vignette: { en: 'A family practice around food clashes with set ward mealtimes.', ar: 'ممارسة عائلة حول طعام تتعارض مواعيد وجبات جناح محددة بالمستشفى اليوم.' },
    optionRationales: [
      { en: 'Blanket refusal damages trust and may breach equality duties owed.', ar: 'رفض شامل يدمر ثقة وقد يخرق واجبات مساواة مستحقة لعائلة طفل.' },
      { en: 'Reporting a cultural difference treats difference itself as wrongdoing unfairly.', ar: 'إبلاغ اختلاف ثقافي يعامل اختلافاً نفسه خطأً بغير عدل عند عائلة.' },
      { en: 'Correct — asking about the need allows a safe negotiated plan.', ar: 'صحيح — سؤال حاجة يتيح خطة متفاوضاً عليها آمنة لعائلة وطفل معاً.' },
      { en: 'Ignoring the family leaves conflict unresolved and care less personalised.', ar: 'تجاهل عائلة يترك نزاعاً دون حل ورعاية أقل تخصيصاً لطفل مريض.' },
    ],
  },
  // quiz-NV-L11-020 — Child Safeguarding: Recognising Abuse and Neglect — Practice Questions
  'q-L11-020-01': {
    vignette: { en: 'A toddler is persistently hungry, dirty and missing health appointments repeatedly.', ar: 'طفل صغير جائع باستمرار ومتسخ ويفوت مواعيد صحية مراراً دون تفسير مقنع.' },
    optionRationales: [
      { en: 'Correct — neglect, unmet basic needs, is the commonest form of maltreatment.', ar: 'صحيح — إهمال احتياجات أساسية غير ملباة أشيع شكل إساءة معاملة أطفال.' },
      { en: 'Sexual abuse is serious but less common than chronic neglect overall.', ar: 'إساءة جنسية خطيرة لكن أقل شيوعاً إهمال مزمن عموماً بين أطفال.' },
      { en: 'Fabricated illness is rare compared with everyday unmet basic needs.', ar: 'مرض مختلق نادر مقارنة احتياجات أساسية يومية غير ملباة عند أطفال.' },
      { en: 'Poisoning is an uncommon presentation next to persistent neglect patterns.', ar: 'تسميم عرض غير شائع بجانب أنماط إهمال مستمرة عند أطفال صغار.' },
    ],
  },
  'q-L11-020-02': {
    vignette: { en: 'A young baby who cannot roll yet has a cheek bruise.', ar: 'رضيع صغير لا يستطيع تدحرجاً بعد عنده كدمة خد واضحة اليوم.' },
    optionRationales: [
      { en: 'Ignoring bruising in a non-mobile baby misses a sentinel warning.', ar: 'تجاهل كدمة رضيع غير متحرك يفوت تحذيراً حرسياً مهماً لحماية طفل.' },
      { en: 'Correct — non-mobile infants cannot bruise themselves, so referral is required.', ar: 'صحيح — رضع غير متحركين لا يكدمون أنفسهم لذا إحالة مطلوبة فوراً.' },
      { en: 'Play cannot explain bruising before independent movement is developmentally possible.', ar: 'لعب لا يفسر كدمة قبل حركة مستقلة ممكنة تطورياً عند رضيع صغير.' },
      { en: 'Covering the bruise hides evidence and leaves the baby unprotected.', ar: 'تغطية كدمة تخفي دليلاً وتترك رضيعاً دون حماية من أذى لاحق.' },
    ],
  },
  'q-L11-020-03': {
    vignette: { en: 'A nurse worries about a child but cannot prove anything yet.', ar: 'ممرضة قلقة طفلاً لكن لا تستطيع إثبات أي شيء بعد الآن.' },
    optionRationales: [
      { en: 'Waiting for proof delays protection while harm may continue daily.', ar: 'انتظار إثبات يؤخر حماية بينما أذى قد يستمر يومياً عند طفل.' },
      { en: 'Parental consent is not required when a child may be harmed.', ar: 'موافقة والدين غير مطلوبة عندما طفل قد يؤذى ببيته أو خارجه.' },
      { en: 'Correct — reasonable concern triggers referral; investigation belongs to safeguarding agencies.', ar: 'صحيح — قلق معقول يثير إحالة وتحقيق ينتمي وكالات حماية أطفال مختصة.' },
      { en: 'Safeguarding referral comes first; police involvement follows agency assessment processes.', ar: 'إحالة حماية تأتي أولاً ومشاركة شرطة تتبع عمليات تقييم وكالة مختصة.' },
    ],
  },
  'q-L11-020-04': {
    vignette: { en: 'Minor injuries are reviewed for which one warns of abuse.', ar: 'إصابات بسيطة تراجع أيها يحذر إساءة معاملة طفل صغير بالبيت أو خارجه.' },
    optionRationales: [
      { en: 'A grazed knee fits normal running and falling in childhood.', ar: 'ركبة مخدوشة تناسب جرياً وسقوطاً طبيعياً بطفولة نشيطة عادية جداً يومياً.' },
      { en: 'Shoe blisters are explained by friction, not inflicted injury patterns.', ar: 'بثور حذاء تفسر احتكاكاً لا أنماط إصابة مفتعلة عند طفل صغير.' },
      { en: 'Shin bruises are typical over bony prominences in mobile children.', ar: 'كدمات ساق نموذجية فوق نتوءات عظمية عند أطفال متحركين نشيطين عادة.' },
      { en: 'Correct — even a small bruise in a young infant is sentinel.', ar: 'صحيح — حتى كدمة صغيرة رضيعاً صغيراً علامة حارسة تستوجب إحالة فورية.' },
    ],
  },
  'q-L11-020-05': {
    vignette: { en: 'A child quietly begins telling the nurse about being hurt.', ar: 'طفل يبدأ بهدوء إخبار ممرضة تعرضه أذى ببيته من شخص يعرفه.' },
    optionRationales: [
      { en: 'Correct — calm listening without leading questions preserves trust and evidence integrity.', ar: 'صحيح — إصغاء هادئ دون أسئلة موجهة يحفظ ثقة وسلامة دليل طفل.' },
      { en: 'Probing questions can distort the account and distress the child further.', ar: 'أسئلة سابرة قد تشوه رواية وتزعج طفلاً أكثر أثناء إفصاح حساس.' },
      { en: 'Promising secrecy may prevent protective action the child urgently needs.', ar: 'وعد سرية قد يمنع إجراء حماية يحتاجه طفل عاجلاً من أذى.' },
      { en: 'Confronting parents risks escalation and may silence the child completely.', ar: 'مواجهة والدين تخاطر تصعيداً وقد تسكت طفلاً تماماً عن إفصاح لاحق.' },
    ],
  },
  'q-L11-020-06': {
    vignette: { en: 'A child begs the nurse to promise never to tell anyone.', ar: 'طفل يتوسل ممرضة وعداً ألا تخبر أحداً أبداً بما قاله لها.' },
    optionRationales: [
      { en: 'A secrecy promise traps the nurse and leaves abuse unaddressed.', ar: 'وعد سرية يحبس ممرضة ويترك إساءة دون معالجة حماية طفل مصاب.' },
      { en: 'Correct — gently explaining you must tell someone who can help protects.', ar: 'صحيح — شرح لطيف وجوب إخبار من يستطيع مساعدة يحمي طفلاً مصاباً.' },
      { en: 'Saying nothing abandons the child to continuing harm at home.', ar: 'قول لا شيء يهجر طفلاً أذى مستمراً ببيته دون حماية فعالة.' },
      { en: 'Passing disclosure to a friend gives no safeguarding response whatsoever.', ar: 'تمرير إفصاح صديقاً لا يعطي استجابة حماية إطلاقاً لطفل يتعرض أذى.' },
    ],
  },
  'q-L11-020-07': {
    vignette: { en: 'Linear bruises across a child back match a belt shape.', ar: 'كدمات خطية عبر ظهر طفل تطابق شكل حزام جلدي بوضوح تام.' },
    optionRationales: [
      { en: 'Patterned marks matching an object are never a normal finding.', ar: 'علامات منقوشة تطابق شيئاً ليست أبداً موجودة طبيعية عند طفل صغير.' },
      { en: 'Birthmarks do not appear as fresh linear bruising after injury.', ar: 'وحمة لا تظهر كدمات خطية جديدة بعد إصابة طفل ببيته مؤخراً.' },
      { en: 'Correct — bruising patterned by an object strongly suggests inflicted injury.', ar: 'صحيح — كدمات منقوشة بشيء تشير بقوة إصابة مفتعلة عند طفل مصاب.' },
      { en: 'Infection does not imprint the outline of an implement used.', ar: 'عدوى لا تطبع محيط أداة مستعملة جلد طفل مصاب بأذى متعمد.' },
    ],
  },
  'q-L11-020-08': {
    vignette: { en: 'Records show faltering growth alongside repeatedly missed clinic appointments over months.', ar: 'سجلات تظهر نمواً متعثراً بجانب مواعيد عيادة فائتة مراراً عبر أشهر طويلة.' },
    optionRationales: [
      { en: 'A healed graze is ordinary childhood wear and tear only.', ar: 'خدش ملتئم اهتراء طفولة عادي فقط لا علامة إهمال مستمر خطير.' },
      { en: 'One missed injection alone does not establish a neglect pattern.', ar: 'حقنة فائتة واحدة وحدها لا تثبت نمط إهمال عند طفل صغير.' },
      { en: 'A common cold is an everyday illness, not neglect evidence.', ar: 'زكام شائع مرض يومي لا دليل إهمال عند طفل يعيش ببيته.' },
      { en: 'Correct — repeated missed appointments with poor growth signal unmet health needs.', ar: 'صحيح — مواعيد فائتة مراراً بنمو ضعيف تشير احتياجات صحية غير ملباة.' },
    ],
  },
  'q-L11-020-09': {
    vignette: { en: 'A disclosure must be recorded before the safeguarding referral is sent.', ar: 'إفصاح يجب تسجيله قبل إرسال إحالة حماية طفل لوكالة مختصة اليوم.' },
    optionRationales: [
      { en: 'Correct — factual timed records in the child words preserve accurate evidence.', ar: 'صحيح — سجلات واقعية مؤقتة بكلمات طفل تحفظ دليلاً دقيقاً لحمايته لاحقاً.' },
      { en: 'Interpretation and diagnosis go beyond recording what was observed directly.', ar: 'تفسير وتشخيص يتجاوزان تسجيل ما لوحظ مباشرة عند طفل مصاب بأذى.' },
      { en: 'Vague brief notes lose details investigators later need to act.', ar: 'ملاحظات موجزة غامضة تفقد تفاصيل يحتاجها محققون لاحقاً تصرفاً لحماية طفل.' },
      { en: 'Delayed writing fades memory and weakens the record considerably afterwards.', ar: 'كتابة مؤخرة تبهت ذاكرة وتضعف سجلاً كثيراً بعداً عند مراجعة حماية.' },
    ],
  },
  'q-L11-020-10': {
    vignette: { en: 'Parents give conflicting stories for a baby spiral fracture today.', ar: 'والدان يعطيان قصصاً متضاربة كسراً حلزونياً رضيعاً صغيراً اليوم بقسم طوارئ.' },
    optionRationales: [
      { en: 'Sending home risks further injury without any safeguarding assessment done.', ar: 'إرسال بيتاً يخاطر إصابة أخرى دون أي تقييم حماية منجز لرضيع.' },
      { en: 'Correct — treat the fracture and refer to safeguarding immediately for protection.', ar: 'صحيح — عالج كسراً وأحل حماية فوراً لحماية رضيع من أذى آخر.' },
      { en: 'Questioning parents alone is investigation, not the nurse immediate role.', ar: 'استجواب والدين وحده تحقيق لا دور ممرضة فوري عند رضيع مصاب.' },
      { en: 'Waiting leaves a non-mobile baby exposed to possible repeated harm.', ar: 'انتظار يترك رضيعاً غير متحرك معرضاً أذى متكرراً محتملاً ببيته دون حماية.' },
    ],
  },
  'q-L11-020-11': {
    vignette: { en: 'A nurse wonders how far her safeguarding role should extend.', ar: 'ممرضة تتساءل مدى امتداد دور حمايتها طفلاً مصاباً بإساءة محتملة ببيته.' },
    optionRationales: [
      { en: 'Recording observations is central nursing safeguarding work every single day.', ar: 'تسجيل ملاحظات عمل حماية تمريضي مركزي كل يوم عند أطفال مرضى.' },
      { en: 'Referring to the safeguarding lead is exactly the expected action.', ar: 'إحالة قائد حماية إجراء متوقع تماماً عند قلق إساءة طفل صغير.' },
      { en: 'Correct — interviewing to test allegations is investigative work beyond nursing scope.', ar: 'صحيح — مقابلة اختبار ادعاءات عمل تحقيقي يتجاوز نطاق تمريض مهني معتاد.' },
      { en: 'Treating injuries remains essential alongside referral and careful documentation today.', ar: 'علاج إصابات يبقى أساسياً بجانب إحالة وتوثيق دقيق اليوم لطفل مصاب.' },
    ],
  },
  'q-L11-020-12': {
    vignette: { en: 'Repeated genital soreness accompanies sexualised behaviour in a young child.', ar: 'ألم تناسلي متكرر يرافق سلوكاً جنسياً عند طفل صغير يراجع عيادة.' },
    optionRationales: [
      { en: 'Punishing behaviour misses possible abuse behind the presentation seen today.', ar: 'معاقبة سلوك تفوت إساءة محتملة خلف عرض مرئي اليوم عند طفل.' },
      { en: 'Antibiotics alone ignore the safeguarding concern needing formal assessment now.', ar: 'مضادات حيوية وحدها تتجاهل قلق حماية يحتاج تقييماً رسمياً الآن فوراً.' },
      { en: 'Ignoring these signs leaves possible sexual abuse completely unaddressed today.', ar: 'تجاهل علامات يترك إساءة جنسية محتملة دون معالجة تماماً اليوم لطفل.' },
      { en: 'Correct — assessment and safeguarding referral are required for possible sexual abuse.', ar: 'صحيح — تقييم وإحالة حماية مطلوبان إساءة جنسية محتملة عند طفل صغير.' },
    ],
  },
  // quiz-NV-L11-021 — Adolescent Mental Health: Anxiety, Depression and Self-Harm — Practice Questions
  'q-L11-021-01': {
    vignette: { en: 'A school nurse reviews which problems most affect teenagers locally.', ar: 'ممرضة مدرسة تراجع أي مشكلات تؤثر مراهقين محلياً أكثر من غيرها اليوم.' },
    optionRationales: [
      { en: 'Schizophrenia usually emerges later and is far less common overall.', ar: 'فصام عادة يظهر لاحقاً وأقل شيوعاً بكثير عموماً عند مراهقين صغار.' },
      { en: 'Correct — anxiety disorders are the commonest mental health problem in adolescence.', ar: 'صحيح — اضطرابات قلق أشيع مشكلة صحة نفسية بمراهقة عند شباب صغار.' },
      { en: 'Dementia is a disorder of older age, not adolescent development.', ar: 'خرف اضطراب عمر أكبر لا تطور مراهقة عند شباب بالمدرسة اليوم.' },
      { en: 'Bipolar disorder is less common and typically presents later on.', ar: 'اضطراب ثنائي قطب أقل شيوعاً وعادة يظهر لاحقاً عند بالغين شباب.' },
    ],
  },
  'q-L11-021-02': {
    vignette: { en: 'A teenager has become irritable, withdrawn and stopped seeing friends.', ar: 'مراهق أصبح سريع انفعال ومنسحباً وتوقف رؤية أصدقاء منذ أسابيع طويلة.' },
    optionRationales: [
      { en: 'Euphoria points away from depression toward elevated mood states instead.', ar: 'نشوة تشير بعيداً اكتئاباً نحو حالات مزاج مرتفع بدلاً منه سريرياً.' },
      { en: 'Hyperactivity alone does not describe the depressive picture in adolescents.', ar: 'فرط نشاط وحده لا يصف صورة اكتئابية عند مراهقين مرضى نفسياً اليوم.' },
      { en: 'Correct — irritability and withdrawal are typical adolescent depression presentations clinically.', ar: 'صحيح — انفعال وانسحاب عروض اكتئاب مراهقة نموذجية سريرياً عند شباب صغار.' },
      { en: 'Depression impairs function at school, home and with friends noticeably.', ar: 'اكتئاب يضعف وظيفة مدرسة وبيتاً وأصدقاء بوضوح عند مراهق مريض نفسياً.' },
    ],
  },
  'q-L11-021-03': {
    vignette: { en: 'A nurse hesitates before asking a teenager about suicidal thoughts.', ar: 'ممرضة تتردد قبل سؤال مراهق أفكاراً انتحارية تراوده منذ فترة صعبة.' },
    optionRationales: [
      { en: 'Evidence shows asking directly does not increase suicidal risk afterwards.', ar: 'دليل يظهر سؤالاً مباشراً لا يزيد خطر انتحار بعداً عند مراهق.' },
      { en: 'No rule forbids asking; assessment requires exploring risk openly together.', ar: 'لا قاعدة تمنع سؤالاً فتقييم يتطلب استكشاف خطر بصراحة مع مراهق.' },
      { en: 'Avoidance misses risk and signals the topic is unspeakable here.', ar: 'تجنب يفوت خطراً ويشير موضوعاً لا يقال هنا أمام مراهق متألم.' },
      { en: 'Correct — direct asking does not plant ideas and opens honest discussion.', ar: 'صحيح — سؤال مباشر لا يزرع أفكاراً ويفتح مناقشة صادقة مع مراهق.' },
    ],
  },
  'q-L11-021-04': {
    vignette: { en: 'A teenager describes cutting to cope, denying any wish to die.', ar: 'مراهق يصف قطعاً تكيفاً منكراً أي رغبة موت عنده حالياً أبداً.' },
    optionRationales: [
      { en: 'Correct — non-suicidal self-injury is deliberate harm without intent to die.', ar: 'صحيح — إيذاء ذات غير انتحاري أذى متعمد دون نية موت عند مراهق.' },
      { en: 'Intent distinguishes self-injury from a suicide attempt in clinical assessment.', ar: 'نية تميز إيذاء ذات محاولة انتحار بتقييم سريري عند مراهق متألم.' },
      { en: 'Dismissing it as attention seeking misses distress and future risk.', ar: 'رفضه طلب انتباه يفوت ضيقاً وخطراً مستقبلياً عند مراهق يؤذي نفسه.' },
      { en: 'Self-injury always warrants assessment, support and a safety plan together.', ar: 'إيذاء ذات دائماً يستوجب تقييماً ودعماً وخطة سلامة معاً لمراهق متألم.' },
    ],
  },
  'q-L11-021-05': {
    vignette: { en: 'A teenager with anxiety asks what treatment works best first.', ar: 'مراهق بقلق يسأل أي علاج يعمل أفضل أولاً لحالته النفسية الحالية.' },
    optionRationales: [
      { en: 'Years of psychoanalysis are not first line for adolescent anxiety.', ar: 'سنوات تحليل نفسي ليست خطاً أول قلق مراهقة عند شباب صغار.' },
      { en: 'Correct — cognitive behavioural therapy has the strongest evidence for adolescent anxiety.', ar: 'صحيح — علاج سلوكي معرفي أقوى دليل قلق مراهقة عند شباب مرضى.' },
      { en: 'Sedatives mask symptoms and carry dependence risk without treating anxiety.', ar: 'مهدئات تخفي أعراضاً وتحمل خطر اعتماد دون علاج قلق مراهق أصلاً.' },
      { en: 'Admission is reserved for severe risk, not routine anxiety treatment.', ar: 'قبول محفوظ خطراً شديداً لا علاج قلق روتينياً عند مراهق بالمجتمع.' },
    ],
  },
  'q-L11-021-06': {
    vignette: { en: 'Medication is considered alongside therapy for a depressed teenager today.', ar: 'دواء يعتبر بجانب علاج نفسي لمراهق مكتئب اليوم بعيادة صحة نفسية.' },
    optionRationales: [
      { en: 'Diazepam sedates and risks dependence without treating adolescent depression itself.', ar: 'ديازيبام يهدئ ويخاطر اعتماداً دون علاج اكتئاب مراهقة نفسه أصلاً سريرياً.' },
      { en: 'Haloperidol is an antipsychotic, not a treatment for adolescent depression.', ar: 'هالوبيريدول مضاد ذهان لا علاج اكتئاب مراهقة عند شباب صغار مرضى.' },
      { en: 'Correct — fluoxetine is the best evidenced antidepressant for adolescent depression.', ar: 'صحيح — فلوكسيتين مضاد اكتئاب أفضل دليلاً اكتئاب مراهقة عند شباب مرضى.' },
      { en: 'Lithium stabilises bipolar disorder, not first line adolescent depression care.', ar: 'ليثيوم يثبت اضطراباً ثنائي قطب لا رعاية اكتئاب مراهقة خطاً أول.' },
    ],
  },
  'q-L11-021-07': {
    vignette: { en: 'A teenager has just started an antidepressant prescribed by specialists.', ar: 'مراهق بدأ للتو مضاد اكتئاب وصفه اختصاصيون بعيادة صحة نفسية للأطفال.' },
    optionRationales: [
      { en: 'Waiting a year misses the early period of heightened risk.', ar: 'انتظار سنة يفوت فترة مبكرة خطر مرتفع عند مراهق يبدأ علاجاً.' },
      { en: 'Monitoring matters from the start, not only after stopping treatment.', ar: 'مراقبة تهم منذ بداية لا فقط بعد إيقاف علاج مراهق مكتئب.' },
      { en: 'Unmonitored starts risk missing activation or emerging suicidal thinking early.', ar: 'بدايات دون مراقبة تخاطر تفويت تنشيط أو تفكير انتحاري ناشئ مبكراً.' },
      { en: 'Correct — the first few weeks need closest monitoring after starting treatment.', ar: 'صحيح — أسابيع أولى قليلة تحتاج مراقبة أقرب بعد بدء علاج مراهق.' },
    ],
  },
  'q-L11-021-08': {
    vignette: { en: 'A safety plan is written with a teenager before discharge home.', ar: 'خطة سلامة تكتب مع مراهق قبل خروج بيتاً من وحدة نفسية.' },
    optionRationales: [
      { en: 'Correct — warning signs, coping steps, contacts and means restriction belong together.', ar: 'صحيح — علامات تحذير وخطوات تكيف وجهات وتقييد وسائل تنتمي معاً بخطة.' },
      { en: 'A lone phone number gives no steps for a crisis moment.', ar: 'رقم هاتف وحيد لا يعطي خطوات لحظة أزمة عند مراهق متألم.' },
      { en: 'Promising happiness is not a plan and may increase shame.', ar: 'وعد سعادة ليس خطة وقد يزيد خجل مراهق يعاني اكتئاباً شديداً.' },
      { en: 'Family involvement usually strengthens safety when relationships allow it safely.', ar: 'مشاركة عائلة عادة تقوي سلامة عندما علاقات تسمح بأمان لمراهق متألم.' },
    ],
  },
  'q-L11-021-09': {
    vignette: { en: 'Protective factors are explored with a struggling teenager at clinic.', ar: 'عوامل حماية تستكشف مع مراهق يكافح بعيادة صحة نفسية اليوم صباحاً.' },
    optionRationales: [
      { en: 'Income alone does not buffer a teenager against psychological distress.', ar: 'دخل وحده لا يحمي مراهقاً ضيقاً نفسياً شديداً ببيته أو مدرسته.' },
      { en: 'Correct — one trusted adult relationship powerfully buffers stress in adolescence.', ar: 'صحيح — علاقة بالغ موثوق واحد تحمي بقوة إجهاداً بمراهقة صعبة جداً.' },
      { en: 'Prizes measure achievement, not emotional support during hard times daily.', ar: 'جوائز تقيس إنجازاً لا دعماً عاطفياً أوقاتاً صعبة يومياً عند مراهق.' },
      { en: 'Online following offers comparison more often than genuine protective support.', ar: 'متابعة إلكترونية تقدم مقارنة غالباً أكثر دعم حماية حقيقياً لمراهق متألم.' },
    ],
  },
  'q-L11-021-10': {
    vignette: { en: 'A teenager discloses cutting and demands complete secrecy from everyone.', ar: 'مراهق يفصح قطعاً ويطالب سرية كاملة من الجميع دون استثناء أبداً.' },
    optionRationales: [
      { en: 'Promising secrecy blocks help when risk of harm is present.', ar: 'وعد سرية يمنع مساعدة عندما خطر أذى حاضر عند مراهق متألم.' },
      { en: 'Ignoring disclosure abandons a teenager signalling serious underlying distress today.', ar: 'تجاهل إفصاح يهجر مراهقاً يشير ضيقاً كامناً خطيراً اليوم دون دعم.' },
      { en: 'Correct — explain confidentiality limits and involve the mental health team promptly.', ar: 'صحيح — اشرح حدود سرية وأشرك فريق صحة نفسية بسرعة لحماية مراهق.' },
      { en: 'Broadcasting to school breaches privacy far beyond safeguarding need today.', ar: 'إذاعة مدرسة تخرق خصوصية بعيداً حاجة حماية اليوم عند مراهق متألم.' },
    ],
  },
  'q-L11-021-11': {
    vignette: { en: 'Depression has stopped school attendance and sleep fills most days.', ar: 'اكتئاب أوقف حضور مدرسة ونوم يملأ معظم أيام مراهق مريض نفسياً.' },
    optionRationales: [
      { en: 'Exhortation blames the teenager for symptoms of a real illness.', ar: 'حث يلوم مراهقاً أعراض مرض حقيقي يعانيه منذ أسابيع صعبة طويلة.' },
      { en: 'More sleep deepens withdrawal and does not treat depression itself.', ar: 'نوم أكثر يعمق انسحاباً ولا يعالج اكتئاباً نفسه عند مراهق مريض.' },
      { en: 'Vitamins cannot address functional collapse from adolescent depression needing assessment.', ar: 'فيتامينات لا تعالج انهياراً وظيفياً اكتئاب مراهقة يحتاج تقييماً عاجلاً متخصصاً الآن.' },
      { en: 'Correct — functional collapse with depression needs urgent mental health assessment.', ar: 'صحيح — انهيار وظيفي باكتئاب يحتاج تقييم صحة نفسية عاجلاً لمراهق مريض.' },
    ],
  },
  'q-L11-021-12': {
    vignette: { en: 'A family asks whether self-harm matters if intent was absent.', ar: 'عائلة تسأل هل إيذاء ذات يهم إن نية موت غائبة تماماً.' },
    optionRationales: [
      { en: 'Correct — self-harm is a strong marker of later suicide attempt risk.', ar: 'صحيح — إيذاء ذات علامة قوية خطر محاولة انتحار لاحقة عند مراهق.' },
      { en: 'Self-harm does not protect; it signals escalating underlying distress instead.', ar: 'إيذاء ذات لا يحمي بل يشير ضيقاً كامناً متصاعداً بدلاً منه.' },
      { en: 'The two are linked, sharing distress and risk factors together.', ar: 'اثنان مرتبطان يتشاركان ضيقاً وعوامل خطر معاً عند مراهق يؤذي نفسه.' },
      { en: 'Every self-harm presentation deserves assessment, whatever the stated intent was.', ar: 'كل عرض إيذاء ذات يستحق تقييماً مهما نية مذكورة كانت عندها.' },
    ],
  },
  // quiz-NV-L11-022 — Risk Behaviours in Adolescence: Substance Use and Sexual Health — Practice Questions
  'q-L11-022-01': {
    vignette: { en: 'A teenager experiments with substances despite knowing the risks involved.', ar: 'مراهق يجرب مواد رغم معرفة مخاطر متضمنة بتعاطيها مع أصدقاء أكبر.' },
    optionRationales: [
      { en: 'The adolescent brain is still maturing, especially impulse control systems.', ar: 'دماغ مراهق ما زال ينضج خاصة أنظمة ضبط اندفاع عنده يومياً.' },
      { en: 'Dopamine reward signalling is very active during adolescent brain development.', ar: 'إشارة مكافأة دوبامين نشيطة جداً أثناء تطور دماغ مراهق صغير السن.' },
      { en: 'Correct — reward systems mature before control systems, raising addiction vulnerability.', ar: 'صحيح — أنظمة مكافأة تنضج قبل أنظمة ضبط رافعة قابلية إدمان مراهق.' },
      { en: 'Memory weakness does not explain heightened adolescent addiction risk observed.', ar: 'ضعف ذاكرة لا يفسر خطر إدمان مراهقة مرتفعاً ملحوظاً عند شباب.' },
    ],
  },
  'q-L11-022-02': {
    vignette: { en: 'A clinic chooses a screening tool for teenage substance use.', ar: 'عيادة تختار أداة فحص تعاطي مواد مراهقين يراجعونها بانتظام كل أسبوع.' },
    optionRationales: [
      { en: 'That scale scores pain behaviour in young children, not substances.', ar: 'ذلك مقياس يسجل سلوك ألم أطفالاً صغاراً لا مواد مخدرة أبداً.' },
      { en: 'Consciousness scoring does not screen patterns of adolescent substance use.', ar: 'تسجيل وعي لا يفحص أنماط تعاطي مواد مراهقة عند شباب صغار.' },
      { en: 'That score assesses newborn condition immediately after birth only today.', ar: 'تلك نتيجة تقيم حالة مولود فوراً بعد ولادة فقط اليوم بالمستشفى.' },
      { en: 'Correct — this tool is specifically validated for adolescent substance use screening.', ar: 'صحيح — هذه أداة معتمدة تحديداً فحص تعاطي مواد مراهقة عند شباب.' },
    ],
  },
  'q-L11-022-03': {
    vignette: { en: 'A teenager insists vaping is a harmless stress reliever daily.', ar: 'مراهق يصر تدخيناً إلكترونياً مخفف إجهاد غير مؤذٍ يومياً عنده بالمدرسة.' },
    optionRationales: [
      { en: 'Correct — nicotine vaping is not harmless and predicts later smoking uptake.', ar: 'صحيح — تدخين نيكوتين إلكتروني ليس غير مؤذٍ ويتنبأ تدخيناً لاحقاً عند مراهق.' },
      { en: 'Airway irritation and addiction contradict claims of complete safety here.', ar: 'تهيج مجرى هواء وإدمان يناقضان ادعاءات سلامة كاملة هنا عند مراهق.' },
      { en: 'Most vaping products deliver substantial nicotine to the developing brain.', ar: 'معظم منتجات تدخين إلكتروني توصل نيكوتيناً كبيراً دماغاً نامياً عند مراهق صغير.' },
      { en: 'Recommending nicotine for stress would entrench dependence in a teenager.', ar: 'توصية نيكوتين إجهاداً ترسخ اعتماداً عند مراهق صغير السن بالمدرسة اليوم.' },
    ],
  },
  'q-L11-022-04': {
    vignette: { en: 'A teenager drinks heavily at weekends and resists adult lectures.', ar: 'مراهق يشرب بكثافة عطلات نهاية أسبوع ويقاوم محاضرات بالغين حوله دائماً.' },
    optionRationales: [
      { en: 'Shaming lectures provoke defensiveness and rarely change adolescent drinking behaviour.', ar: 'محاضرات مخجلة تثير دفاعية ونادراً تغير سلوك شرب مراهقة عند شباب.' },
      { en: 'Correct — brief motivational interviewing engages teenagers and reduces drinking harm effectively.', ar: 'صحيح — مقابلة تحفيزية قصيرة تشرك مراهقين وتقلل أذى شرب بفعالية كبيرة.' },
      { en: 'Ignoring heavy drinking misses a window for early harm reduction.', ar: 'تجاهل شرب كثيف يفوت نافذة تقليل أذى مبكر عند مراهق صغير.' },
      { en: 'Discharge without conversation abandons the chance to influence behaviour change.', ar: 'خروج دون محادثة يهجر فرصة تأثير تغيير سلوك عند مراهق يشرب.' },
    ],
  },
  'q-L11-022-05': {
    vignette: { en: 'Harm reduction advice is given to a teenager using substances.', ar: 'نصيحة تقليل أذى تعطى مراهقاً يتعاطى مواد مع أصدقاء خارج مدرسة.' },
    optionRationales: [
      { en: 'Using alone means nobody can help if overdose happens suddenly.', ar: 'تعاطي وحيداً يعني لا أحد يساعد إن جرعة زائدة حدثت فجأة.' },
      { en: 'Mixing substances unpredictably multiplies sedation and overdose risk for teenagers.', ar: 'خلط مواد بغير توقع يضاعف تهدئة وخطر جرعة زائدة عند مراهقين.' },
      { en: 'Correct — never driving after use and never sharing needles reduces harm.', ar: 'صحيح — عدم قيادة بعد تعاطي وعدم مشاركة إبر يقلل أذى مراهق.' },
      { en: 'Using faster raises peak effects and overdose risk without benefit.', ar: 'تعاطي أسرع يرفع آثار ذروة وخطر جرعة زائدة دون فائدة لمراهق.' },
    ],
  },
  'q-L11-022-06': {
    vignette: { en: 'A heavy drinker stops alcohol suddenly without medical support arranged.', ar: 'شارب كثيف يوقف كحولاً فجأة دون دعم طبي مرتب له مسبقاً.' },
    optionRationales: [
      { en: 'Dependence means abrupt stopping commonly produces significant withdrawal symptoms instead.', ar: 'اعتماد يعني إيقافاً مفاجئاً عادة ينتج أعراض انسحاب كبيرة بدلاً منه.' },
      { en: 'Sleep usually worsens during withdrawal rather than simply improving alone.', ar: 'نوم عادة يسوء أثناء انسحاب بدل تحسن ببساطة وحده عند شارب.' },
      { en: 'Weight change is not the dangerous feature of alcohol withdrawal.', ar: 'تغير وزن ليس سمة خطيرة انسحاب كحول عند شخص معتمد عليه.' },
      { en: 'Correct — abrupt cessation after heavy use can cause seizures and delirium.', ar: 'صحيح — إيقاف مفاجئ بعد تعاطي كثيف قد يسبب نوبات وهذياناً خطيراً.' },
    ],
  },
  'q-L11-022-07': {
    vignette: { en: 'Consent is discussed during a sexual health education session today.', ar: 'موافقة تناقش أثناء جلسة تعليم صحة جنسية اليوم بمدرسة ثانوية محلية.' },
    optionRationales: [
      { en: 'Correct — consent needs freedom, information and capacity to understand choices.', ar: 'صحيح — موافقة تحتاج حرية ومعلومات وقدرة فهم خيارات عند شخص معني.' },
      { en: 'Age alone does not guarantee freedom from coercion or understanding.', ar: 'عمر وحده لا يضمن حرية إكراه أو فهماً عند مراهق صغير.' },
      { en: 'Parental permission does not substitute for the person own consent.', ar: 'إذن والدين لا يستبدل موافقة شخص نفسه على نشاط جنسي معين.' },
      { en: 'Silence may hide fear or coercion and is never consent.', ar: 'صمت قد يخفي خوفاً أو إكراهاً وليس أبداً موافقة صحيحة واضحة.' },
    ],
  },
  'q-L11-022-08': {
    vignette: { en: 'A teenager asks which method covers pregnancy and infections together.', ar: 'مراهق يسأل أي طريقة تغطي حملاً وعدوى معاً بعلاقة جنسية نشيطة.' },
    optionRationales: [
      { en: 'Withdrawal fails often and gives no barrier against sexually transmitted infections.', ar: 'سحب يفشل غالباً ولا يعطي حاجزاً عدوى منقولة جنسياً عند شركاء.' },
      { en: 'Correct — condoms protect against both pregnancy and sexually transmitted infections together.', ar: 'صحيح — واقيات تحمي حملاً وعدوى منقولة جنسياً معاً عند شركاء نشيطين.' },
      { en: 'Calendar methods offer no infection protection and unreliable pregnancy prevention.', ar: 'طرق تقويم لا تقدم حماية عدوى ومنع حمل غير موثوق أبداً.' },
      { en: 'Sterilisation prevents pregnancy permanently but not sexually transmitted infections afterwards.', ar: 'تعقيم يمنع حملاً دائماً لكن لا عدوى منقولة جنسياً بعداً عند شركاء.' },
    ],
  },
  'q-L11-022-09': {
    vignette: { en: 'A teenager asks whether everything said will stay completely private.', ar: 'مراهق يسأل هل كل ما يقال سيبقى خاصاً تماماً دون إخبار أحد.' },
    optionRationales: [
      { en: 'Absolute confidentiality cannot hold where serious harm risk emerges later.', ar: 'سرية مطلقة لا تصمد حيث خطر أذى خطير يظهر لاحقاً عند مراهق.' },
      { en: 'Denying confidentiality entirely deters teenagers from seeking help at all.', ar: 'إنكار سرية تماماً يردع مراهقين طلب مساعدة إطلاقاً عند حاجة صحية.' },
      { en: 'Correct — explaining confidentiality and its limits at the start builds trust.', ar: 'صحيح — شرح سرية وحدودها بداية يبني ثقة عند مراهق يطلب مساعدة.' },
      { en: 'Sharing everything with family breaches trust and may endanger teenagers.', ar: 'مشاركة كل شيء عائلة تخرق ثقة وقد تعرض مراهقين خطراً ببيوتهم.' },
    ],
  },
  'q-L11-022-10': {
    vignette: { en: 'A teenager seeks confidential help after unprotected sex last night.', ar: 'مراهق يطلب مساعدة سرية بعد جنس غير محمي ليلة ماضية قلقة.' },
    optionRationales: [
      { en: 'Immediate parental notification may deter care and breach lawful confidentiality.', ar: 'إشعار والدين فوري قد يردع رعاية ويخرق سرية قانونية عند مراهق.' },
      { en: 'Refusing discussion leaves pregnancy and infection risks completely unaddressed today.', ar: 'رفض مناقشة يترك مخاطر حمل وعدوى دون معالجة تماماً اليوم لمراهق.' },
      { en: 'Moralising shames the teenager and closes down honest health discussion.', ar: 'وعظ أخلاقي يخجل مراهقاً ويغلق مناقشة صحية صادقة معه بالعيادة اليوم.' },
      { en: 'Correct — confidential advice, testing and contraception within local law support health.', ar: 'صحيح — نصيحة سرية وفحص ومنع حمل ضمن قانون محلي يدعم صحة.' },
    ],
  },
  'q-L11-022-11': {
    vignette: { en: 'Pinpoint pupils accompany weight loss and withdrawal from family life.', ar: 'حدقتان نقطيتان ترافقان فقد وزن وانسحاباً حياة عائلة عند مراهق صغير.' },
    optionRationales: [
      { en: 'Correct — pinpoint pupils with withdrawal and weight loss suggest opioid use.', ar: 'صحيح — حدقتان نقطيتان بانسحاب وفقد وزن تشيران تعاطي أفيون عند مراهق.' },
      { en: 'Anxiety does not constrict pupils to pinpoint size like opioids.', ar: 'قلق لا يضيق حدقتين حجماً نقطياً كأفيونات عند مراهق يتعاطى مواد.' },
      { en: 'Asthma affects airways, not pupil size or this behaviour pattern.', ar: 'ربو يؤثر مجاري هواء لا حجم حدقة أو نمط سلوك هذا.' },
      { en: 'Diabetes causes weight loss but not pinpoint pupils with withdrawal.', ar: 'سكري يسبب فقد وزن لكن لا حدقتين نقطيتين بانسحاب اجتماعي مراهق.' },
    ],
  },
  'q-L11-022-12': {
    vignette: { en: 'An older boyfriend controls a teenager phone, money and movements.', ar: 'صديق أكبر يسيطر هاتف مراهقة ومالها وتحركاتها اليومية خارج بيت عائلتها.' },
    optionRationales: [
      { en: 'Single experimentation lacks the coercive control pattern seen in exploitation.', ar: 'تجريب وحيد يفتقد نمط سيطرة قسرية مرئياً استغلالاً عند مراهقة صغيرة السن.' },
      { en: 'Correct — control plus unexplained gifts are classic exploitation warning signs.', ar: 'صحيح — سيطرة بهدايا غير مفسرة علامات تحذير استغلال كلاسيكية عند مراهقة.' },
      { en: 'Curiosity alone does not show another person exploiting the teenager.', ar: 'فضول وحده لا يظهر شخصاً آخر يستغل مراهقاً لصالحه الشخصي الأناني.' },
      { en: 'Occasional use is risky behaviour, not necessarily exploitation by another.', ar: 'تعاطي عرضي سلوك خطر لا بالضرورة استغلالاً بشخص آخر عند مراهق.' },
    ],
  },
  // quiz-NV-L11-023 — Paediatric Emergencies: The Acutely Unwell Child — Practice Questions
  'q-L11-023-01': {
    vignette: { en: 'A sick child arrives and rapid first impressions guide triage.', ar: 'طفل مريض يصل وانطباعات أولى سريعة توجه فرزاً بقسم طوارئ مزدحم.' },
    optionRationales: [
      { en: 'Growth measures matter later, not in the first rapid assessment.', ar: 'قياسات نمو تهم لاحقاً لا تقييماً سريعاً أولاً لطفل مريض حاد.' },
      { en: 'Blood tests take time and follow the initial clinical assessment.', ar: 'فحوص دم تأخذ وقتاً وتتبع تقييماً سريرياً أولياً عند طفل مريض.' },
      { en: 'Urine output alone misses breathing and appearance warning signs entirely.', ar: 'إخراج بول وحده يفوت علامات تحذير تنفس ومظهر تماماً عند طفل.' },
      { en: 'Correct — appearance, work of breathing and circulation form the assessment triangle.', ar: 'صحيح — مظهر وجهد تنفس ودورة دموية تشكل مثلث تقييم طفل مريض.' },
    ],
  },
  'q-L11-023-02': {
    vignette: { en: 'A quiet floppy child worries the nurse more than fever.', ar: 'طفل هادئ رخو يقلق ممرضة أكثر حمى عنده بقسم طوارئ أطفال.' },
    optionRationales: [
      { en: 'Correct — abnormal appearance sensitively reflects serious illness and early deterioration.', ar: 'صحيح — مظهر غير طبيعي يعكس بحساسية مرضاً خطيراً وتدهوراً مبكراً طفلاً.' },
      { en: 'A loud cry usually shows vigour and a patent airway.', ar: 'بكاء عالٍ عادة يظهر قوة ومجرى هواء سالكاً عند طفل مريض.' },
      { en: 'Mild fever alone is common and poorly specific for severity.', ar: 'حمى بسيطة وحدها شائعة وضعيفة تحديد شدة مرض طفل صغير مريض.' },
      { en: 'Missing one feed happens in minor illness very often indeed.', ar: 'تفويت رضعة واحدة يحدث مرضاً بسيطاً غالباً جداً عند أطفال صغار.' },
    ],
  },
  'q-L11-023-03': {
    vignette: { en: 'A seizure continues while the team prepares rescue treatment urgently.', ar: 'نوبة تستمر بينما فريق يجهز علاج إنقاذ عاجلاً لطفل بقسم طوارئ.' },
    optionRationales: [
      { en: 'Brief seizures under this length usually stop without rescue medicines.', ar: 'نوبات قصيرة تحت طول هذا عادة تتوقف دون أدوية إنقاذ عاجلة.' },
      { en: 'Correct — a seizure beyond five minutes defines status epilepticus needing treatment.', ar: 'صحيح — نوبة تتجاوز خمس دقائق تعرف حالة صرعية تحتاج علاجاً عاجلاً.' },
      { en: 'Waiting an hour would risk brain injury from prolonged seizure.', ar: 'انتظار ساعة يخاطر إصابة دماغ نوبة مطولة عند طفل مريض حاد.' },
      { en: 'A day of seizing is incompatible with survival without treatment.', ar: 'يوم نوبات لا يتوافق بقاءً دون علاج عاجل عند طفل مصاب.' },
    ],
  },
  'q-L11-023-04': {
    vignette: { en: 'Anaphylaxis treatment is drawn up for a child by weight.', ar: 'علاج تأق يسحب لطفل حسب وزنه بقسم طوارئ أطفال مزدحم اليوم.' },
    optionRationales: [
      { en: 'That strength and amount belong to intravenous arrest practice instead.', ar: 'تلك قوة وكمية تنتميان ممارسة توقف وريدية بدلاً حقن عضلي تأق.' },
      { en: 'One fixed amount for all ignores huge paediatric weight differences.', ar: 'كمية ثابتة واحدة للجميع تتجاهل فروق وزن أطفال ضخمة سريرياً مهمة.' },
      { en: 'Correct — this weight based intramuscular amount matches standard anaphylaxis guidance.', ar: 'صحيح — كمية عضلية معتمدة وزناً هذه تطابق إرشاد تأق قياسياً أطفالاً.' },
      { en: 'That tiny amount would under-treat life threatening anaphylaxis in children.', ar: 'كمية ضئيلة تلك تعالج ناقصاً تأقاً مهدداً حياة عند أطفال مرضى.' },
    ],
  },
  'q-L11-023-05': {
    vignette: { en: 'Suspected sepsis triggers the first hour bundle for a child.', ar: 'إنتان مشتبه يثير حزمة ساعة أولى لطفل مريض بقسم طوارئ أطفال.' },
    optionRationales: [
      { en: 'Waiting for results delays antibiotics while sepsis progresses in children.', ar: 'انتظار نتائج يؤخر مضادات حيوية بينما إنتان يتقدم عند أطفال مرضى.' },
      { en: 'Delaying fluids worsens perfusion in septic shock in a child.', ar: 'تأخير سوائل يسوء تروية صدمة إنتانية عند طفل مريض حاد جداً.' },
      { en: 'Steroids are not the first hour priority in paediatric sepsis.', ar: 'ستيرويدات ليست أولوية ساعة أولى إنتان أطفال بقسم طوارئ مزدحم اليوم.' },
      { en: 'Correct — cultures then prompt antibiotics within the hour reduce mortality.', ar: 'صحيح — مزارع ثم مضادات حيوية سريعة خلال ساعة تقلل وفيات أطفال.' },
    ],
  },
  'q-L11-023-06': {
    vignette: { en: 'A conscious infant is choking on a small object at home.', ar: 'رضيع واعٍ يختنق بشيء صغير بالبيت أمام والدين مذعورين جداً الآن.' },
    optionRationales: [
      { en: 'Correct — back blows and chest thrusts are the safe infant technique.', ar: 'صحيح — ضربات ظهر ودفعات صدر تقنية رضيع آمنة عند اختناق حاد.' },
      { en: 'Abdominal thrusts risk injuring infant liver and internal organs seriously.', ar: 'دفعات بطن تخاطر إصابة كبد رضيع وأعضاء داخلية بخطورة كبيرة جداً.' },
      { en: 'Water may be aspirated and does not clear an obstruction.', ar: 'ماء قد يستنشق ولا يزيل انسداداً مجرى هواء رضيع مختنق أبداً.' },
      { en: 'Blind finger sweeps push objects deeper into the infant airway.', ar: 'مسحات إصبع عمياء تدفع أشياء أعمق مجرى هواء رضيع مختنق صغير.' },
    ],
  },
  'q-L11-023-07': {
    vignette: { en: 'Two rescuers perform resuscitation on a child in cardiac arrest.', ar: 'منقذان يؤديان إنعاشاً طفلاً بتوقف قلب بقسم طوارئ أطفال مزدحم اليوم.' },
    optionRationales: [
      { en: 'That ratio is used by a lone rescuer in children.', ar: 'تلك نسبة يستعملها منقذ وحيد عند أطفال بتوقف قلب مفاجئ خطير.' },
      { en: 'Correct — two rescuers use fifteen compressions to two breaths in children.', ar: 'صحيح — منقذان يستعملان خمس عشرة ضغطة نفسين عند أطفال بتوقف قلب.' },
      { en: 'Too few compressions would compromise circulation during paediatric cardiac arrest.', ar: 'ضغطات قليلة جداً تضعف دورة دموية أثناء توقف قلب أطفال خطير.' },
      { en: 'That ratio does not match paediatric resuscitation guidance for children.', ar: 'تلك نسبة لا تطابق إرشاد إنعاش أطفال عند توقف قلب مفاجئ.' },
    ],
  },
  'q-L11-023-08': {
    vignette: { en: 'A drowsy child needs reversible causes checked immediately at triage.', ar: 'طفل نعسان يحتاج أسباباً عكوسة تفحص فوراً فرزاً بقسم طوارئ أطفال.' },
    optionRationales: [
      { en: 'A sprained ankle gives no reason to check blood glucose.', ar: 'كاحل ملتوي لا يعطي سبب فحص غلوكوز دم عند طفل مصاب.' },
      { en: 'Mild rash alone does not suggest hypoglycaemia needing urgent checking.', ar: 'طفح بسيط وحده لا يشير نقص سكر يحتاج فحصاً عاجلاً فورياً.' },
      { en: 'Correct — altered consciousness may be hypoglycaemia, so glucose is checked urgently.', ar: 'صحيح — وعي متغير قد يكون نقص سكر لذا غلوكوز يفحص عاجلاً.' },
      { en: 'Constipation does not explain or require urgent glucose measurement today.', ar: 'إمساك لا يفسر أو يتطلب قياس غلوكوز عاجلاً اليوم عند طفل.' },
    ],
  },
  'q-L11-023-09': {
    vignette: { en: 'Venous access fails repeatedly in a shocked child needing treatment.', ar: 'وصول وريدي يفشل مراراً طفلاً مصدوماً يحتاج علاجاً عاجلاً بقسم طوارئ.' },
    optionRationales: [
      { en: 'Rectal access cannot reliably deliver resuscitation fluids and medicines quickly.', ar: 'وصول مستقيمي لا يوصل بموثوقية سوائل إنعاش وأدوية بسرعة لطفل مصدوم.' },
      { en: 'Subcutaneous absorption is far too slow in shock with vasoconstriction.', ar: 'امتصاص تحت جلد بطيء جداً صدمة بتضيق أوعية عند طفل مريض.' },
      { en: 'Intramuscular routes cannot give fluid boluses a shocked child needs.', ar: 'طرق عضلية لا تعطي دفعات سوائل يحتاجها طفل مصدوم بقسم طوارئ.' },
      { en: 'Correct — intraosseous access is fast and reliable when intravenous access fails.', ar: 'صحيح — وصول داخل عظم سريع وموثوق عندما وصول وريدي يفشل طفلاً.' },
    ],
  },
  'q-L11-023-10': {
    vignette: { en: 'Stridor, urticaria and hypotension follow a snack in allergic child.', ar: 'صرير وشرى وانخفاض ضغط تتبع وجبة خفيفة طفلاً تحسسياً معروفاً بالمدرسة.' },
    optionRationales: [
      { en: 'Correct — intramuscular adrenaline is first line treatment for anaphylaxis with hypotension.', ar: 'صحيح — أدرينالين عضلي علاج خط أول تأقاً بانخفاض ضغط عند طفل.' },
      { en: 'Oral antihistamine acts too slowly and does not treat airway obstruction.', ar: 'مضاد هيستامين فموي يعمل ببطء شديد ولا يعالج انسداد مجرى هواء.' },
      { en: 'Nebulised saline does nothing for anaphylactic airway swelling or shock.', ar: 'محلول ملحي مبخر لا يفعل شيئاً تورم مجرى هواء تأقي أو صدمة.' },
      { en: 'Observation alone lets anaphylaxis progress to arrest in a child.', ar: 'ملاحظة وحدها تتيح تأقاً تقدماً توقفاً عند طفل تحسسي مصاب بشدة.' },
    ],
  },
  'q-L11-023-11': {
    vignette: { en: 'A floppy mottled baby has very delayed capillary refill time.', ar: 'رضيع رخو مرقش عنده زمن إعادة امتلاء شعري مؤخر جداً وخطير.' },
    optionRationales: [
      { en: 'Oral fluids cannot resuscitate shock and risk aspiration in floppiness.', ar: 'سوائل فموية لا تنعش صدمة وتخاطر استنشاقاً رخاوة عند رضيع مريض.' },
      { en: 'Correct — shock needs help called, oxygen and a fluid bolus urgently.', ar: 'صحيح — صدمة تحتاج مساعدة تستدعى وأكسجيناً ودفعة سوائل عاجلاً لرضيع مصدوم.' },
      { en: 'Waiting for results delays resuscitation while perfusion keeps worsening steadily.', ar: 'انتظار نتائج يؤخر إنعاشاً بينما تروية تستمر سوءاً بثبات عند رضيع.' },
      { en: 'Routine review is dangerously slow for a baby in shock.', ar: 'مراجعة روتينية بطيئة بخطورة رضيعاً بصدمة يحتاج إنعاشاً فورياً عاجلاً الآن.' },
    ],
  },
  'q-L11-023-12': {
    vignette: { en: 'A resuscitation team allocates tasks during a paediatric emergency call.', ar: 'فريق إنعاش يوزع مهام أثناء نداء طوارئ أطفال بقسم مزدحم جداً.' },
    optionRationales: [
      { en: 'Independent action duplicates tasks and leaves other jobs undone entirely.', ar: 'عمل مستقل يكرر مهام ويترك وظائف أخرى دون إنجاز تماماً بالطوارئ.' },
      { en: 'Silence hides errors and prevents shared understanding of the situation.', ar: 'صمت يخفي أخطاء ويمنع فهماً مشتركاً وضعاً سريرياً متغيراً بسرعة كبيرة.' },
      { en: 'Correct — closed loop communication with named roles reduces errors under pressure.', ar: 'صحيح — تواصل حلقة مغلقة بأدوار مسماة يقلل أخطاء تحت ضغط طوارئ.' },
      { en: 'One person doing everything creates delays and dangerous overload quickly.', ar: 'شخص واحد يفعل كل شيء يخلق تأخيرات وحملاً خطيراً بسرعة بالطوارئ.' },
    ],
  },
};
