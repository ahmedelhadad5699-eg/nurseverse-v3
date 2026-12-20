/**
 * Phase 130 question depth, batch 130 — quiz-NV-L04-033 (Distinguishing Objective and Subjective Data), quiz-NV-L04-034 (Clustering Data to Identify Patient Problems), quiz-NV-L04-035 (Evaluating Outcomes and Revising the Care Plan), quiz-NV-L04-036 (Critical Thinking in Everyday Nursing Decisions), quiz-NV-L04-037 (Delegation and Prioritisation in a Busy Shift), quiz-NV-L04-038 (Recognising and Responding to Sepsis Warning Signs).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH130_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L04-033 — Distinguishing Objective and Subjective Data — Practice Questions
  'q-L04-033-01': {
    vignette: { en: 'Assessment notes mix measured values with what patient reports feeling.', ar: 'تخلط ملاحظات تقييم قيماً مقاسة بما يبلغه مريض شعوراً.' },
    optionRationales: [
      { en: 'Temperature is measured by nurse, so it is objective data.', ar: 'الحرارة تقاس بالممرضة فهي بيانات موضوعية قابلة تحقق.' },
      { en: 'Correct — nausea is known only from the patient report.', ar: 'صحيح — الغثيان يُعرف فقط من بلاغ المريض.' },
      { en: 'Pulse is counted and verifiable, making it objective data.', ar: 'النبض يُعد ويُتحقق منه فيجعله بيانات موضوعية.' },
      { en: 'Crackles are heard on auscultation, an objective examination finding.', ar: 'الخراخر تُسمع بالإصغاء وهي نتيجة فحص موضوعية.' },
    ],
  },
  'q-L04-033-02': {
    vignette: { en: 'A catheter bag volume is checked against patient reported symptoms.', ar: 'يُفحص حجم كيس قسطرة مقابل أعراض مبلغة من مريض.' },
    optionRationales: [
      { en: 'Dizziness description comes from patient, so it is subjective.', ar: 'وصف دوخة يأتي من مريض فهو ذاتي.' },
      { en: 'Fear of surgery is felt experience reported by patient.', ar: 'خوف جراحة تجربة شعورية يبلغها المريض بنفسه.' },
      { en: 'Correct — measured urine output can be verified by another nurse.', ar: 'صحيح — نتاج بول مقاس يمكن لممرضة أخرى التحقق منه.' },
      { en: 'Itch exists as patient report, not nurse measured finding.', ar: 'حكة توجد كبلاغ مريض لا نتيجة مقاسة بممرضة.' },
    ],
  },
  'q-L04-033-03': {
    vignette: { en: 'Two patients with similar injuries give very different pain scores.', ar: 'مريضان بإصابات متشابهة يعطيان درجات ألم مختلفة جداً.' },
    optionRationales: [
      { en: 'A number format does not turn reported pain into measurement.', ar: 'صيغة رقمية لا تحول ألماً مبلغاً لقياس موضوعي.' },
      { en: 'Objective signs are observed; pain intensity is experienced internally.', ar: 'علامات موضوعية تُلاحظ وشدة ألم تُعاش داخلياً.' },
      { en: 'Score originates with patient, not nurse opinion about pain.', ar: 'الدرجة تنشأ من مريض لا رأي ممرضة بألم.' },
      { en: 'Correct — record it as patient reported pain score, believed.', ar: 'صحيح — سجلها درجة ألم مبلغة من مريض وتُصدق.' },
    ],
  },
  'q-L04-033-04': {
    vignette: { en: 'A daughter reports her father ate little at home yesterday.', ar: 'تبلغ ابنة أن أباها أكل قليلاً بالمنزل أمس.' },
    optionRationales: [
      { en: 'Correct — naming source preserves accuracy and lets others weigh it.', ar: 'صحيح — تسمية مصدر تحفظ دقة وتدع آخرين يزنونها.' },
      { en: 'Brevity without attribution disguises second-hand data as direct finding.', ar: 'إيجاز دون نسبة يخفي بيانات غير مباشرة كنتيجة مباشرة.' },
      { en: 'Relative report is not objective merely because written down.', ar: 'بلاغ قريب ليس موضوعياً لمجرد كتابته بالملاحظات.' },
      { en: 'Signature authenticates entry but does not identify information source.', ar: 'توقيع يوثق قيداً ولا يحدد مصدر معلومة.' },
    ],
  },
  'q-L04-033-05': {
    vignette: { en: 'Notes call a patient anxious without describing observed behaviour.', ar: 'تسمي ملاحظات مريضاً قلقاً دون وصف سلوك ملاحظ.' },
    optionRationales: [
      { en: 'Reported palpitations is subjective data stated as patient report.', ar: 'خفقان مبلغ بيانات ذاتية مذكورة كبلاغ مريض.' },
      { en: 'Correct — seems anxious is judgement without behaviour behind it.', ar: 'صحيح — يبدو قلقاً حكم دون سلوك يدعمه.' },
      { en: 'Trembling hands are observable behaviour another nurse can verify.', ar: 'يدان مرتجفتان سلوك ملاحظ يمكن لممرضة أخرى التحقق منه.' },
      { en: 'Counted pulse is measured objective finding, not interpretation.', ar: 'نبض معدود نتيجة موضوعية مقاسة لا تفسير.' },
    ],
  },
  'q-L04-033-06': {
    vignette: { en: 'Dizziness on standing pairs with a measured postural pressure drop.', ar: 'دوخة عند وقوف تقترن بهبوط ضغط وضعي مقاس.' },
    optionRationales: [
      { en: 'Both dizziness and nausea are reported, so both subjective.', ar: 'دوخة وغثيان كلاهما مبلغ فكلاهما ذاتي.' },
      { en: 'Crackles and fever are both found by nurse examination.', ar: 'خراخر وحمى كلاهما يُوجدان بفحص ممرضة.' },
      { en: 'Correct — reported dizziness plus measured pressure drop mixes types.', ar: 'صحيح — دوخة مبلغة مع هبوط ضغط مقاس يخلط نوعين.' },
      { en: 'Rash seen and pulse counted are both objective findings.', ar: 'طفح مرئي ونبض معدود كلاهما نتائج موضوعية.' },
    ],
  },
  'q-L04-033-07': {
    vignette: { en: 'Numbers look acceptable while patient main suffering goes unasked.', ar: 'تبدو أرقام مقبولة بينما معاناة مريض رئيسية لا تُسأل.' },
    optionRationales: [
      { en: 'Detail is not danger; missing experience is the risk.', ar: 'التفصيل ليس خطراً وفقدان تجربة هو المخاطرة.' },
      { en: 'Objective-only view still needs assessment of patient experience.', ar: 'نظرة موضوعية فقط ما تزال تحتاج تقييم تجربة مريض.' },
      { en: 'Diagnosis may be incomplete without being legally invalid automatically.', ar: 'قد يكون تشخيص ناقصاً دون بطلان قانوني تلقائي.' },
      { en: 'Correct — it can miss problem patient actually experiences daily.', ar: 'صحيح — قد يفوّت مشكلة يعيشها مريض فعلياً يومياً.' },
    ],
  },
  'q-L04-033-08': {
    vignette: { en: 'A sleeping patient lies relaxed with undisturbed breathing overnight.', ar: 'مريض نائم يرقد مسترخياً بتنفس غير مضطرب ليلاً.' },
    optionRationales: [
      { en: 'Correct — describe observed behaviour: relaxed posture, undisturbed sleep.', ar: 'صحيح — صف سلوكاً ملاحظاً: وضع مسترخٍ ونوم هادئ.' },
      { en: 'Appears comfortable is judgement, not objective measured finding.', ar: 'يبدو مرتاحاً حكم لا نتيجة موضوعية مقاسة.' },
      { en: 'Patient said nothing, so words cannot be quoted.', ar: 'لم يقل مريض شيئاً فلا يمكن اقتباس كلماته.' },
      { en: 'Omitting comfort behaviour loses useful verifiable assessment information.', ar: 'حذف سلوك راحة يفقد معلومة تقييم مفيدة قابلة تحقق.' },
    ],
  },
  'q-L04-033-09': {
    vignette: { en: 'A complaint review asks what nurse measured versus heard.', ar: 'تسأل مراجعة شكوى ما قاسته ممرضة مقابل سمعته.' },
    optionRationales: [
      { en: 'Shorter notes are side effect, not legal reason distinction matters.', ar: 'ملاحظات أقصر أثر جانبي لا سبب قانوني لأهمية تمييز.' },
      { en: 'Correct — record must show measured versus reported information clearly.', ar: 'صحيح — يجب أن يظهر سجل مقاساً مقابل مبلغ بوضوح.' },
      { en: 'Clear records help, but protection from complaints is not purpose.', ar: 'سجلات واضحة تساعد لكن حماية من شكاوى ليست هدفاً.' },
      { en: 'Data distinction never replaces consent for care or treatment.', ar: 'تمييز بيانات لا يستبدل أبداً موافقة على رعاية.' },
    ],
  },
  'q-L04-033-10': {
    vignette: { en: 'A woman with dementia grimaces and guards hip when repositioned.', ar: 'امرأة بخرف تتجهم وتحمي وركاً عند إعادة وضعها.' },
    optionRationales: [
      { en: 'Severe pain states conclusion without observed behaviour supporting it.', ar: 'ألم شديد يذكر استنتاجاً دون سلوك ملاحظ يدعمه.' },
      { en: 'She cannot report reliably, so denial was never given.', ar: 'لا تستطيع بلاغاً بثقة فلم يُعطَ نفي أبداً.' },
      { en: 'Correct — record grimacing, guarding and behavioural pain score used.', ar: 'صحيح — سجل تجهماً وحماية ودرجة ألم سلوكية مستخدمة.' },
      { en: 'No report ignores clear behavioural cues of pain present.', ar: 'لا بلاغ يتجاهل إشارات سلوكية واضحة لألم حاضر.' },
    ],
  },
  'q-L04-033-11': {
    vignette: { en: 'One nurse hears clear chest, another hears basal crackles.', ar: 'تسمع ممرضة صدراً صافياً وأخرى خراخر قاعدية.' },
    optionRationales: [
      { en: 'Contradictory entries left standing confuse care and accountability later.', ar: 'قيود متناقضة باقية تربك رعاية ومساءلة لاحقاً.' },
      { en: 'Deleting earlier entry destroys record integrity and audit trail.', ar: 'حذف قيد سابق يدمر سلامة سجل ومسار تدقيق.' },
      { en: 'Reassuring finding chosen for comfort may hide real crackles.', ar: 'نتيجة مطمئنة مختارة لراحة قد تخفي خراخر حقيقية.' },
      { en: 'Correct — reassess together bedside and document agreed finding.', ar: 'صحيح — أعد تقييماً معاً بجانب سرير ووثق نتيجة متفقاً عليها.' },
    ],
  },
  'q-L04-033-12': {
    vignette: { en: 'Family says father has been off two days, measurements normal.', ar: 'تقول عائلة إن أباً ليس طبيعياً يومين والقياسات طبيعية.' },
    optionRationales: [
      { en: 'Correct — treat report as valid data; compare baseline, assess further.', ar: 'صحيح — عامل بلاغاً كبيانات صالحة وقارن أساساً وقيّم أكثر.' },
      { en: 'Normal measurements do not erase behavioural change family knows.', ar: 'قياسات طبيعية لا تمحو تغيراً سلوكياً تعرفه عائلة.' },
      { en: 'Family report is subjective second-hand data, not objective measurement.', ar: 'بلاغ عائلة بيانات ذاتية غير مباشرة لا قياس موضوعي.' },
      { en: 'Waiting round delays assessment of meaningful reported change.', ar: 'انتظار جولة يؤخر تقييم تغير مبلغ ذي معنى.' },
    ],
  },
  // quiz-NV-L04-034 — Clustering Data to Identify Patient Problems — Practice Questions
  'q-L04-034-01': {
    vignette: { en: 'Scattered findings begin pointing toward one underlying clinical process.', ar: 'تبدأ نتائج متناثرة بالإشارة لعملية سريرية كامنة واحدة.' },
    optionRationales: [
      { en: 'Ordered listing keeps findings isolated without showing shared process.', ar: 'سرد مرتب يبقي نتائج معزولة دون إظهار عملية مشتركة.' },
      { en: 'Abnormal-only recording drops context and conflicting normal cues.', ar: 'تسجيل شاذ فقط يحذف سياقاً وإشارات طبيعية متعارضة.' },
      { en: 'Correct — grouping findings that point to one underlying process.', ar: 'صحيح — تجميع نتائج تشير لعملية كامنة واحدة.' },
      { en: 'Averaging observations destroys individual values and their meaning.', ar: 'متوسط قياسات يدمر قيماً فردية ومعناها السريري.' },
    ],
  },
  'q-L04-034-02': {
    vignette: { en: 'Fever arrives with tachycardia and sudden new confusion overnight.', ar: 'تأتي حمى مع تسارع نبض وتشوش جديد مفاجئ ليلاً.' },
    optionRationales: [
      { en: 'Dry mouth and healed scar share no single process.', ar: 'جفاف فم وندبة ملتئمة لا يتشاركان عملية واحدة.' },
      { en: 'Normal pulse and water request form no meaningful cluster.', ar: 'نبض طبيعي وطلب ماء لا يشكلان تجمعاً ذا معنى.' },
      { en: 'Stable weight and family visit point nowhere clinically together.', ar: 'وزن مستقر وزيارة عائلة لا يشيران سريرياً معاً.' },
      { en: 'Correct — fever, tachycardia, confusion suggest infection process demanding action.', ar: 'صحيح — حمى وتسارع نبض وتشوش توحي عدوى تتطلب فعلاً.' },
    ],
  },
  'q-L04-034-03': {
    vignette: { en: 'One finding refuses to fit an otherwise tidy infection cluster.', ar: 'نتيجة واحدة ترفض ملاءمة تجمع عدوى مرتب ظاهرياً.' },
    optionRationales: [
      { en: 'Correct — record and consider it; it may change conclusion.', ar: 'صحيح — سجلها واعتبرها فقد تغير الاستنتاج كاملاً.' },
      { en: 'Ignoring conflict protects tidy cluster while losing early warning.', ar: 'تجاهل تعارض يحمي تجمعاً مرتباً ويضيع تحذيراً مبكراً.' },
      { en: 'Deleting data falsifies record and hides contradictory evidence.', ar: 'حذف بيانات يزور سجلاً ويخفي دليلاً متعارضاً.' },
      { en: 'Calling it error assumes conclusion before checking finding.', ar: 'تسميتها خطأ تفترض استنتاجاً قبل فحص نتيجة.' },
    ],
  },
  'q-L04-034-04': {
    vignette: { en: 'First explanation accepted, alternatives never tested against the data.', ar: 'يُقبل تفسير أول ولا تُختبر بدائل مقابل بيانات.' },
    optionRationales: [
      { en: 'Record timing is documentation issue, not reasoning error described.', ar: 'توقيت سجل قضية توثيق لا خطأ تفكير موصوف.' },
      { en: 'Correct — premature closure accepts first explanation as only one.', ar: 'صحيح — إغلاق مبكر يقبل تفسيراً أول كوحيد.' },
      { en: 'Ending assessment late is opposite of closing thinking early.', ar: 'إنهاء تقييم متأخر عكس إغلاق تفكير مبكراً.' },
      { en: 'Quick discharge may follow closure but does not define it.', ar: 'خروج سريع قد يتبع إغلاقاً ولا يعرفه.' },
    ],
  },
  'q-L04-034-05': {
    vignette: { en: 'Fever, tachycardia, confusion could be infection, dehydration or drug toxicity.', ar: 'حمى وتسارع نبض وتشوش قد تكون عدوى أو جفافاً أو سمية دواء.' },
    optionRationales: [
      { en: 'Antibiotics without assessment may miss dehydration or drug cause.', ar: 'مضادات دون تقييم قد تفوّت جفافاً أو سبب دواء.' },
      { en: 'Waiting observations delays separating dangerous reversible causes quickly.', ar: 'انتظار قياسات يؤخر فصل أسباب خطيرة قابلة عكس بسرعة.' },
      { en: 'Correct — check urine output, glucose and new medicine timing.', ar: 'صحيح — افحص نتاج بول وسكراً وتوقيت أدوية جديدة.' },
      { en: 'Recording and continuing leaves competing hypotheses untested and untreated.', ar: 'تسجيل واستمرار يترك فرضيات متنافسة دون اختبار أو علاج.' },
    ],
  },
  'q-L04-034-06': {
    vignette: { en: 'Hypovolaemia is suspected after vomiting, but perfusion markers look good.', ar: 'يُشتبه نقص حجم بعد قيء لكن علامات تروية تبدو جيدة.' },
    optionRationales: [
      { en: 'Fast pulse supports volume loss through compensatory tachycardia response.', ar: 'نبض سريع يدعم فقد حجم عبر تسارع تعويضي.' },
      { en: 'Dry membranes fit dehydration and strengthen hypovolaemia hypothesis.', ar: 'أغشية جافة تناسب جفافاً وتقوي فرضية نقص حجم.' },
      { en: 'Vomiting history explains fluid loss supporting the hypothesis.', ar: 'تاريخ قيء يفسر فقد سوائل ويدعم الفرضية.' },
      { en: 'Correct — good urine output, normal postural pressure argue against hypovolaemia.', ar: 'صحيح — نتاج بول جيد وضغط وضعي طبيعي ينفيان نقص حجم.' },
    ],
  },
  'q-L04-034-07': {
    vignette: { en: 'Several co-occurring findings narrow possible explanations for deterioration.', ar: 'نتائج متزامنة عدة تضيق تفسيرات ممكنة للتدهور.' },
    optionRationales: [
      { en: 'Correct — cluster reduces number of plausible explanations remaining.', ar: 'صحيح — تجمع يقلل عدد تفسيرات معقولة متبقية.' },
      { en: 'Documentation ease is not why clusters strengthen reasoning.', ar: 'سهولة توثيق ليست سبب تقوية تجمعات للتفكير.' },
      { en: 'Clusters still need verification against conflicting cues present.', ar: 'تجمعات ما تزال تحتاج تحققاً مقابل إشارات متعارضة.' },
      { en: 'Diagnosis or problem identification remains goal of clustering.', ar: 'تشخيص أو تحديد مشكلة يبقى هدف التجميع.' },
    ],
  },
  'q-L04-034-08': {
    vignette: { en: 'Agitation, tremor and sweating appear twelve hours after admission.', ar: 'يظهر هياج ورعاش وتعرق بعد اثنتي عشرة ساعة دخول.' },
    optionRationales: [
      { en: 'Dietary preferences cannot explain this acute autonomic cluster.', ar: 'تفضيلات غذائية لا تفسر تجمعاً ذاتياً حاداً هذا.' },
      { en: 'Correct — check glucose, alcohol withdrawal history, recent medicines first.', ar: 'صحيح — افحص سكراً وتاريخ انسحاب كحول وأدوية حديثة أولاً.' },
      { en: 'Visiting hours are administrative, unrelated to reversible causes.', ar: 'ساعات زيارة إدارية لا صلة لها بأسباب قابلة عكس.' },
      { en: 'Dressing check misses hypoglycaemia, withdrawal and drug effects.', ar: 'فحص ضمادة يفوّت نقص سكر وانسحاباً وآثار أدوية.' },
    ],
  },
  'q-L04-034-09': {
    vignette: { en: 'New results contradict yesterday cluster explanation for patient deterioration.', ar: 'تناقض نتائج جديدة تفسير تجمع أمس لتدهور مريض.' },
    optionRationales: [
      { en: 'Separate recording keeps wrong reasoning driving the care plan.', ar: 'تسجيل منفصل يبقي تفكيراً خاطئاً يقود خطة رعاية.' },
      { en: 'Removing contradictory data falsifies record and protects error.', ar: 'إزالة بيانات متعارضة تزور سجلاً وتحمي خطأ.' },
      { en: 'Correct — reassess and revise cluster to match patient reality.', ar: 'صحيح — أعد تقييماً وراجع تجمعاً ليوافق واقع مريض.' },
      { en: 'Waiting doctor abdicates nursing reasoning revision responsibility meanwhile.', ar: 'انتظار طبيب يتخلى عن مسؤولية مراجعة تفكير تمريضي.' },
    ],
  },
  'q-L04-034-10': {
    vignette: { en: 'Two days post-surgery: tachycardia, tachypnoea, confusion, temperature normal.', ar: 'بعد جراحة بيومين: تسارع نبض وتنفس وتشوش وحرارة طبيعية.' },
    optionRationales: [
      { en: 'Anxiety does not explain tachypnoea with new confusion postoperatively.', ar: 'قلق لا يفسر تسارع تنفس مع تشوش جديد بعد جراحة.' },
      { en: 'Expected fatigue should improve, not produce confusion cluster.', ar: 'إرهاق متوقع يجب أن يتحسن لا ينتج تجمع تشوش.' },
      { en: 'Anaesthetic reaction two days later fits poorly with cluster.', ar: 'تفاعل تخدير بعد يومين يناسب تجمعاً بشكل ضعيف.' },
      { en: 'Correct — possible sepsis despite normal temperature; other cues outweigh it.', ar: 'صحيح — إنتان محتمل رغم حرارة طبيعية وإشارات أخرى تفوقها.' },
    ],
  },
  'q-L04-034-11': {
    vignette: { en: 'Breathlessness and ankle swelling treated as heart failure, chest clear.', ar: 'ضيق نفس وتورم كاحل يعالجان كفشل قلب وصدر صافٍ.' },
    optionRationales: [
      { en: 'Correct — recognise conflicting cues; consider anaemia or other explanation.', ar: 'صحيح — تعرف إشارات متعارضة وفكر بفقر دم أو تفسير آخر.' },
      { en: 'Continuing wrong plan delays treating actual cause like anaemia.', ar: 'استمرار خطة خاطئة يؤخر علاج سبب فعلي كفقر دم.' },
      { en: 'Ignoring normal jugular pressure and clear chest protects error.', ar: 'تجاهل ضغط وريدي طبيعي وصدر صافٍ يحمي خطأ.' },
      { en: 'Stopping all treatment without review risks harming patient abruptly.', ar: 'إيقاف كل علاج دون مراجعة يخاطر بإيذاء مريض فجأة.' },
    ],
  },
  'q-L04-034-12': {
    vignette: { en: 'Two explanations fit equally; one is dangerous but treatable.', ar: 'تفسيران يناسبان بالتساوي وأحدهما خطير لكن قابل علاج.' },
    optionRationales: [
      { en: 'Commonness bias may miss dangerous treatable cause needing action.', ar: 'تحيز شيوع قد يفوّت سبباً خطيراً قابل علاج يحتاج فعلاً.' },
      { en: 'Correct — address dangerous treatable cause while investigating both possibilities.', ar: 'صحيح — عالج سبباً خطيراً قابل علاج بينما تحقق بالاحتمالين.' },
      { en: 'Waiting for obviousness lets dangerous cause progress untreated meanwhile.', ar: 'انتظار وضوح يدع سبباً خطيراً يتقدم دون علاج.' },
      { en: 'Recording both without acting leaves patient exposed to risk.', ar: 'تسجيل كليهما دون فعل يترك مريضاً معرضاً لخطر.' },
    ],
  },
  // quiz-NV-L04-035 — Evaluating Outcomes and Revising the Care Plan — Practice Questions
  'q-L04-035-01': {
    vignette: { en: 'A mobility outcome is judged at the end of the week.', ar: 'تُحكم نتيجة حركة عند نهاية الأسبوع.' },
    optionRationales: [
      { en: 'Ward average ignores this patient individual goal and baseline.', ar: 'متوسط عنبر يتجاهل هدف مريض فردي وأساسه.' },
      { en: 'Previous patient outcome is irrelevant comparison for this plan.', ar: 'نتيجة مريض سابق مقارنة غير ذات صلة بخطة.' },
      { en: 'Textbook range may inform goal but is not comparator.', ar: 'مجال كتاب قد يفيد هدفاً وليس مقارناً.' },
      { en: 'Correct — evaluation compares outcome with goal set for this patient.', ar: 'صحيح — تقييم يقارن نتيجة بهدف محدد لهذا المريض.' },
    ],
  },
  'q-L04-035-02': {
    vignette: { en: 'Pain improved partly, yet patient still cannot sleep at night.', ar: 'تحسن ألم جزئياً لكن مريضاً ما يزال لا ينام ليلاً.' },
    optionRationales: [
      { en: 'Correct — partially met states criterion and evidence together clearly.', ar: 'صحيح — محقق جزئياً يذكر معياراً ودليلاً معاً بوضوح.' },
      { en: 'Seems better gives next nurse nothing measurable to continue.', ar: 'يبدو أفضل لا يعطي ممرضة تالية شيئاً قابل قياس.' },
      { en: 'Nurse busyness explains workload, not patient outcome against goal.', ar: 'انشغال ممرضة يفسر عبئاً لا نتيجة مريض مقابل هدف.' },
      { en: 'Family satisfaction does not prove patient goal was met.', ar: 'رضا عائلة لا يثبت تحقيق هدف مريض.' },
    ],
  },
  'q-L04-035-03': {
    vignette: { en: 'A goal honestly marked unmet is handed to night shift.', ar: 'هدف موسوم بصدق غير محقق يُسلم لوردية ليل.' },
    optionRationales: [
      { en: 'Honesty may invite scrutiny; avoiding criticism is not benefit.', ar: 'صدق قد يجلب تدقيقاً وتجنب نقد ليس فائدة.' },
      { en: 'Correct — next shift can act on the real problem.', ar: 'صحيح — وردية تالية تستطيع التصرف بالمشكلة الحقيقية.' },
      { en: 'Complete-looking record hiding failure defeats evaluation purpose entirely.', ar: 'سجل يبدو كاملاً يخفي فشلاً يهزم هدف تقييم.' },
      { en: 'Unmet goals usually delay discharge until plan changes work.', ar: 'أهداف غير محققة تؤخر خروجاً عادة حتى تنجح خطة.' },
    ],
  },
  'q-L04-035-04': {
    vignette: { en: 'Most care goals progress partly before review date arrives.', ar: 'معظم أهداف رعاية تتقدم جزئياً قبل وصول تاريخ مراجعة.' },
    optionRationales: [
      { en: 'Full achievement happens, but less often than partial progress.', ar: 'تحقيق كامل يحدث لكن أقل من تقدم جزئي.' },
      { en: 'Complete failure is also less common than partial achievement.', ar: 'فشل كامل أيضاً أقل شيوعاً من تحقيق جزئي.' },
      { en: 'Correct — partially met is commonest outcome in practice.', ar: 'صحيح — محقق جزئياً النتيجة الأكثر شيوعاً بالممارسة.' },
      { en: 'Not evaluated is omission, not a genuine outcome category.', ar: 'غير مقيم إغفال لا فئة نتيجة حقيقية.' },
    ],
  },
  'q-L04-035-05': {
    vignette: { en: 'Walking goal missed because new fever changes clinical picture.', ar: 'فات هدف مشي لأن حمى جديدة تغير صورة سريرية.' },
    optionRationales: [
      { en: 'Extending unchanged ignores fever needing assessment and treatment.', ar: 'تمديد دون تغيير يتجاهل حمى تحتاج تقييماً وعلاجاً.' },
      { en: 'Marking met falsifies evaluation and hides new problem.', ar: 'وسم محقق يزور تقييماً ويخفي مشكلة جديدة.' },
      { en: 'Removing mobility abandons recovery goal instead of revising timing.', ar: 'إزالة حركة تتخلى عن هدف تعافٍ بدل مراجعة توقيت.' },
      { en: 'Correct — treat new problem; revise goal and its date.', ar: 'صحيح — عالج مشكلة جديدة وراجع هدفاً وتاريخه.' },
    ],
  },
  'q-L04-035-06': {
    vignette: { en: 'Ordered intervention never happened, yet outcome is judged failed.', ar: 'تدخل موصوف لم يحدث أبداً لكن نتيجة تُحكم فاشلة.' },
    optionRationales: [
      { en: 'Correct — first check whether intervention was actually given.', ar: 'صحيح — افحص أولاً هل قُدم تدخل فعلياً.' },
      { en: 'Diagnosis review matters later; implementation failure checked first.', ar: 'مراجعة تشخيص تهم لاحقاً وفشل تنفيذ يُفحص أولاً.' },
      { en: 'Staffing ratio may contribute but is not only check.', ar: 'نسبة عاملين قد تساهم وليست فحصاً وحيداً.' },
      { en: 'Policy review follows finding why ordered care missed.', ar: 'مراجعة سياسة تتبع معرفة سبب فوات رعاية موصوفة.' },
    ],
  },
  'q-L04-035-07': {
    vignette: { en: 'Fluid goal judged against urine output sustained over six hours.', ar: 'يُحكم هدف سوائل مقابل نتاج بول مستمر ست ساعات.' },
    optionRationales: [
      { en: 'Single output value is assessment data, not goal judgement.', ar: 'قيمة نتاج مفردة بيانات تقييم لا حكم هدف.' },
      { en: 'Correct — compares outcome with fluid goal and time frame.', ar: 'صحيح — يقارن نتيجة بهدف سوائل وإطار زمني.' },
      { en: 'Receiving fluids describes intervention, not whether goal met.', ar: 'تلقي سوائل يصف تدخلاً لا هل تحقق هدف.' },
      { en: 'Having catheter is equipment fact, not outcome evaluation.', ar: 'وجود قسطرة حقيقة معدات لا تقييم نتيجة.' },
    ],
  },
  'q-L04-035-08': {
    vignette: { en: 'Deadline extended repeatedly while patient physiology keeps deteriorating daily.', ar: 'يُمدد موعد نهائي مراراً بينما فسيولوجيا مريض تتدهور يومياً.' },
    optionRationales: [
      { en: 'Longer record is trivial beside delayed recognition of failure.', ar: 'سجل أطول تافه بجانب تأخر تعرف فشل.' },
      { en: 'Deadline change does not itself alter underlying diagnosis.', ar: 'تغيير موعد لا يغير بذاته تشخيصاً كامناً.' },
      { en: 'Correct — extension delays recognising plan is not working.', ar: 'صحيح — تمديد يؤخر تعرف أن خطة لا تعمل.' },
      { en: 'Family confusion matters less than missed reassessment moment.', ar: 'ارتباك عائلة يهم أقل من لحظة إعادة تقييم فائتة.' },
    ],
  },
  'q-L04-035-09': {
    vignette: { en: 'Discharge day arrives with several care goals still open.', ar: 'يأتي يوم خروج مع أهداف رعاية عدة ما تزال مفتوحة.' },
    optionRationales: [
      { en: 'Deleting open goals erases problems most likely causing readmission.', ar: 'حذف أهداف مفتوحة يمحو مشاكل أرجح لسبب إعادة دخول.' },
      { en: 'Marking met falsely closes unresolved problems without evidence.', ar: 'وسم محقق زوراً يغلق مشاكل غير محلولة دون دليل.' },
      { en: 'Community nurse discovering gaps risks delayed follow-up care.', ar: 'اكتشاف ممرضة مجتمع فجوات يخاطر بتأخر رعاية متابعة.' },
      { en: 'Correct — summarise open goals and hand on with plan.', ar: 'صحيح — لخص أهدافاً مفتوحة وسلمها مع خطة.' },
    ],
  },
  'q-L04-035-10': {
    vignette: { en: 'Pain goal unmet after two different prescribed analgesics tried.', ar: 'هدف ألم غير محقق بعد تجربة مسكنين موصوفين مختلفين.' },
    optionRationales: [
      { en: 'Correct — reassess pain, diagnosis and analgesic plan with prescriber.', ar: 'صحيح — أعد تقييم ألم وتشخيص وخطة مسكن مع واصف.' },
      { en: 'Repeating failing medicine records failure without solving pain.', ar: 'تكرار دواء فاشل يسجل فشلاً دون حل ألم.' },
      { en: 'Zero goal manipulation makes evaluation meaningless and unrealistic.', ar: 'تلاعب هدف صفر يجعل تقييماً بلا معنى وغير واقعي.' },
      { en: 'Exaggeration assumption dismisses report and misses wrong diagnosis.', ar: 'افتراض مبالغة يستبعد بلاغاً ويفوّت تشخيصاً خاطئاً.' },
    ],
  },
  'q-L04-035-11': {
    vignette: { en: 'Ward-wide mobility goals fail after a staffing pattern change.', ar: 'تفشل أهداف حركة عنبر كامل بعد تغير نمط عاملين.' },
    optionRationales: [
      { en: 'Easy goals would be met, not fail across ward.', ar: 'أهداف سهلة ستتحقق لا تفشل عبر عنبر.' },
      { en: 'Correct — pattern across patients indicates system problem, not individuals.', ar: 'صحيح — نمط عبر مرضى يدل مشكلة نظام لا أفراد.' },
      { en: 'Blaming motivation ignores simultaneous failure after staffing change.', ar: 'لوم دافعية يتجاهل فشلاً متزامناً بعد تغير عاملين.' },
      { en: 'Stopping evaluation hides system pattern needing management action.', ar: 'إيقاف تقييم يخفي نمط نظام يحتاج فعل إدارة.' },
    ],
  },
  'q-L04-035-12': {
    vignette: { en: 'Chart says goal met; patient insists nothing has changed.', ar: 'يقول مخطط هدف محقق ويصر مريض لا شيء تغير.' },
    optionRationales: [
      { en: 'Numbers meeting criterion cannot override patient experienced outcome.', ar: 'أرقام محققة معياراً لا تتجاوز نتيجة عاشها مريض.' },
      { en: 'Family confirmation cannot substitute reassessing patient own experience.', ar: 'تأكيد عائلة لا يستبدل إعادة تقييم تجربة مريض.' },
      { en: 'Correct — reassess with patient and correct the record honestly.', ar: 'صحيح — أعد تقييماً مع مريض وصحح سجلاً بصدق.' },
      { en: 'Waiting review leaves false evaluation guiding ongoing care.', ar: 'انتظار مراجعة يترك تقييماً زائفاً يوجه رعاية مستمرة.' },
    ],
  },
  // quiz-NV-L04-036 — Critical Thinking in Everyday Nursing Decisions — Practice Questions
  'q-L04-036-01': {
    vignette: { en: 'A student verifies an unusual value instead of accepting it.', ar: 'يتحقق طالب من قيمة غير معتادة بدل قبولها.' },
    optionRationales: [
      { en: 'Correct — practised habits of questioning and verifying, learned over time.', ar: 'صحيح — عادات ممارسة تساؤل وتحقق تُتعلم عبر وقت.' },
      { en: 'Personality framing denies it can be taught and improved.', ar: 'صياغة شخصية تنفي إمكان تعليمه وتحسينه بالممارسة.' },
      { en: 'Memorised protocols without questioning can misfit individual patients.', ar: 'بروتوكولات محفوظة دون تساؤل قد لا تناسب مرضى أفراداً.' },
      { en: 'Unquestioning order following abandons verification that protects patients.', ar: 'اتباع أوامر دون سؤال يتخلى عن تحقق يحمي مرضى.' },
    ],
  },
  'q-L04-036-02': {
    vignette: { en: 'An old ward habit is defended only by long tradition.', ar: 'عادة عنبر قديمة تُدافع عنها بالتقاليد الطويلة فقط.' },
    optionRationales: [
      { en: 'Tradition alone does not establish effectiveness or safety evidence.', ar: 'تقليد وحده لا يثبت فعالية أو دليل سلامة.' },
      { en: 'Correct — always done this way is not evidence for practice.', ar: 'صحيح — دائماً فعلنا هكذا ليست دليلاً للممارسة.' },
      { en: 'Guidelines rest on appraised evidence, not inherited ward habit.', ar: 'إرشادات تستند دليلاً مقيماً لا عادة عنبر موروثة.' },
      { en: 'Quality indicators measure outcomes; tradition measures only duration.', ar: 'مؤشرات جودة تقيس نتائج وتقليد يقيس مدة فقط.' },
    ],
  },
  'q-L04-036-03': {
    vignette: { en: 'Saturation above usual baseline surprises nurse caring chronic lung patient.', ar: 'تشبع فوق أساس معتاد يفاجئ ممرضة تعتني بمريض رئة مزمن.' },
    optionRationales: [
      { en: 'Near-normal temperature needs routine context, not baseline verification focus.', ar: 'حرارة شبه طبيعية تحتاج سياقاً روتينياً لا تركيز تحقق أساس.' },
      { en: 'Resting pulse in usual range is unremarkable without change.', ar: 'نبض راحة بمجال معتاد غير ملفت دون تغير.' },
      { en: 'Correct — value above documented baseline is meaningful change worth verifying.', ar: 'صحيح — قيمة فوق أساس موثق تغير ذو معنى يستحق تحققاً.' },
      { en: 'Normal respiratory rate fits expected range for most adults.', ar: 'معدل تنفس طبيعي يناسب مجالاً متوقعاً لمعظم بالغين.' },
    ],
  },
  'q-L04-036-04': {
    vignette: { en: 'Wrong medicine nearly given, caught at final bedside check.', ar: 'دواء خاطئ كاد يعطى وأُمسك بفحص سريري أخير.' },
    optionRationales: [
      { en: 'Blaming carelessness misses conditions that allowed near miss.', ar: 'لوم إهمال يفوّت ظروفاً سمحت بحدث كاد يقع.' },
      { en: 'Undiscussed near misses repeat when system weakness stays hidden.', ar: 'أحداث قريبة غير مناقشة تتكرر وبقاء ضعف نظام مخفياً.' },
      { en: 'Removing record destroys learning and accountability for improvement.', ar: 'إزالة سجل تدمر تعلماً ومساءلة لتحسين ممارسة.' },
      { en: 'Correct — near miss shows system weakness before harm occurred.', ar: 'صحيح — حدث كاد يقع يظهر ضعف نظام قبل ضرر.' },
    ],
  },
  'q-L04-036-05': {
    vignette: { en: 'Adult guideline meets frail ninety-two-year-old with comfort-focused goals.', ar: 'إرشاد بالغين يقابل مسنة واهنة بأهداف تركز راحة.' },
    optionRationales: [
      { en: 'Correct — apply with judgement, considering frailty and goals of care.', ar: 'صحيح — طبق بحكم مع اعتبار وهن وأهداف رعاية.' },
      { en: 'Exact application ignores frailty, values and individual risk balance.', ar: 'تطبيق دقيق يتجاهل وهناً وقيماً وتوازن خطر فردي.' },
      { en: 'Ignoring guideline discards evidence that judgement should weigh.', ar: 'تجاهل إرشاد يهدر دليلاً يجب أن يزنه حكم.' },
      { en: 'Family views inform goals; treatment choice remains clinical shared decision.', ar: 'آراء عائلة تفيد أهدافاً واختيار علاج قرار سريري مشترك.' },
    ],
  },
  'q-L04-036-06': {
    vignette: { en: 'Only confirming findings noticed; disconfirming cues quietly ignored daily.', ar: 'تُلاحظ نتائج مؤكدة فقط وتُتجاهل إشارات نافية بهدوء.' },
    optionRationales: [
      { en: 'Overgeneralisation extends one case too far, different reasoning error.', ar: 'تعميم مفرط يمد حالة واحدة بعيداً وهو خطأ مختلف.' },
      { en: 'Correct — selective attention to confirming data keeps wrong hypothesis alive.', ar: 'صحيح — انتباه انتقائي لبيانات مؤكدة يبقي فرضية خاطئة حية.' },
      { en: 'Sequence-cause confusion mistakes timing order for causal proof.', ar: 'خلط تسلسل بسبب يخطئ ترتيب وقت كإثبات سببي.' },
      { en: 'Reflection on action is learning habit, not reasoning error.', ar: 'تأمل بعد فعل عادة تعلم لا خطأ تفكير.' },
    ],
  },
  'q-L04-036-07': {
    vignette: { en: 'Unusual medicine order does not fit patient condition today.', ar: 'أمر دواء غير معتاد لا يناسب حالة مريض اليوم.' },
    optionRationales: [
      { en: 'Brief verification prevents harm; unsafe haste is real delay risk.', ar: 'تحقق قصير يمنع ضرراً وعجلة غير آمنة خطر تأخير حقيقي.' },
      { en: 'Checking order is routine safety, not personal distrust.', ar: 'فحص أمر سلامة روتينية لا عدم ثقة شخصي.' },
      { en: 'Correct — verifying a risky assumption before acting on it.', ar: 'صحيح — تحقق من افتراض محفوف خطر قبل تصرف بناءه.' },
      { en: 'Five rights matter, but questioning fit goes beyond them.', ar: 'حقوق خمسة تهم لكن تساؤل ملاءمة يتجاوزها.' },
    ],
  },
  'q-L04-036-08': {
    vignette: { en: 'After incident, team examines conditions that allowed it happen.', ar: 'بعد حادث يفحص فريق ظروفاً سمحت بحدوثه.' },
    optionRationales: [
      { en: 'Private warning individualises system problem and blocks shared learning.', ar: 'تحذير خاص يفرد مشكلة نظام ويمنع تعلماً مشتركاً.' },
      { en: 'Removing incident from notes destroys evidence for improvement.', ar: 'إزالة حادث من ملاحظات تدمر دليلاً للتحسين.' },
      { en: 'Annual audit waiting lets same conditions harm meanwhile.', ar: 'انتظار تدقيق سنوي يدع ظروفاً نفسها تؤذي في الأثناء.' },
      { en: 'Correct — team debrief identifies changeable system factors together.', ar: 'صحيح — نقاش فريق يحدد عوامل نظام قابلة تغيير معاً.' },
    ],
  },
  'q-L04-036-09': {
    vignette: { en: 'Research finding must fit clinician expertise and patient values.', ar: 'يجب أن تناسب نتيجة بحث خبرة طبيب وقيم مريض.' },
    optionRationales: [
      { en: 'Correct — research plus clinical expertise and patient values together.', ar: 'صحيح — بحث مع خبرة سريرية وقيم مريض معاً.' },
      { en: 'Policy alone cannot replace evidence, expertise or values.', ar: 'سياسة وحدها لا تستبدل دليلاً أو خبرة أو قيماً.' },
      { en: 'Seniority is experience claim, not evidence-based practice component.', ar: 'أقدمية ادعاء خبرة لا مكون ممارسة قائمة دليل.' },
      { en: 'Family preference alone overrides patient values and research.', ar: 'تفضيل عائلة وحده يتجاوز قيم مريض وبحثاً.' },
    ],
  },
  'q-L04-036-10': {
    vignette: { en: 'Colleague says looks fine while warning score has risen.', ar: 'يقول زميل يبدو بخير بينما درجة إنذار ارتفعت.' },
    optionRationales: [
      { en: 'Seniority cannot override objective rising score without reassessment.', ar: 'أقدمية لا تتجاوز درجة صاعدة موضوعية دون إعادة تقييم.' },
      { en: 'Correct — reassess together and discuss objective findings without blame.', ar: 'صحيح — أعد تقييماً معاً وناقش نتائج موضوعية دون لوم.' },
      { en: 'Recording both and waiting leaves disagreement unresolved, patient unreviewed.', ar: 'تسجيل كليهما وانتظار يترك خلافاً دون حل ومريضاً دون مراجعة.' },
      { en: 'Negligence report escalates blame before shared reassessment settles facts.', ar: 'بلاغ إهمال يصعد لوماً قبل أن يحسم تقييم مشترك حقائق.' },
    ],
  },
  'q-L04-036-11': {
    vignette: { en: 'New practice promoted from one single small supporting study.', ar: 'ممارسة جديدة تُروج من دراسة صغيرة داعمة واحدة.' },
    optionRationales: [
      { en: 'Novelty is fashion risk, not strength of evidence.', ar: 'جدة خطر موضة لا قوة دليل علمي.' },
      { en: 'Rejecting all new practices blocks genuine evidence-based improvement.', ar: 'رفض كل ممارسات جديدة يمنع تحسيناً حقيقياً قائم دليل.' },
      { en: 'Correct — ask evidence strength and applicability to this setting.', ar: 'صحيح — اسأل قوة دليل وقابليته تطبيق هنا.' },
      { en: 'Colleague first use substitutes imitation for evidence appraisal.', ar: 'استخدام زميل أول يستبدل تقليداً بتقييم دليل.' },
    ],
  },
  'q-L04-036-12': {
    vignette: { en: 'After shift, nurse realises a decision yesterday was wrong.', ar: 'بعد وردية تدرك ممرضة أن قرار أمس كان خاطئاً.' },
    optionRationales: [
      { en: 'Privacy protects pride while same missed cue repeats.', ar: 'خصوصية تحمي كبرياء بينما تتكرر إشارة فائتة نفسها.' },
      { en: 'Changing documentation falsifies record and destroys learning trail.', ar: 'تغيير توثيق يزور سجلاً ويدمر مسار تعلم.' },
      { en: 'Avoiding similar patients prevents skill growth and continuity.', ar: 'تجنب مرضى مشابهين يمنع نمو مهارة واستمرارية رعاية.' },
      { en: 'Correct — reflect missed cue and share learning with team.', ar: 'صحيح — تأمل إشارة فائتة وشارك تعلماً مع فريق.' },
    ],
  },
  // quiz-NV-L04-037 — Delegation and Prioritisation in a Busy Shift — Practice Questions
  'q-L04-037-01': {
    vignette: { en: 'Busy shift list includes rising score, dressing, paperwork, restocking.', ar: 'قائمة وردية مزدحمة تشمل درجة صاعدة وضمادة وأوراقاً وإعادة تخزين.' },
    optionRationales: [
      { en: 'Routine dressing is scheduled care, deferrable behind possible deterioration.', ar: 'ضمادة روتينية رعاية مجدولة قابلة تأجيل خلف تدهور محتمل.' },
      { en: 'Correct — review rising early warning score before routine tasks.', ar: 'صحيح — راجع درجة إنذار مبكر صاعدة قبل مهام روتينية.' },
      { en: 'Discharge paperwork is administrative and cannot outrank deterioration review.', ar: 'أوراق خروج إدارية لا تتقدم مراجعة تدهور.' },
      { en: 'Restocking trolley supports care but threatens nobody if delayed.', ar: 'إعادة تخزين عربة تدعم رعاية ولا تهدد أحداً إن تأخرت.' },
    ],
  },
  'q-L04-037-02': {
    vignette: { en: 'Delegation rights listed: task, circumstance, person, direction, plus one.', ar: 'حقوق تفويض مذكورة: مهمة وظرف وشخص وتوجيه وواحد إضافي.' },
    optionRationales: [
      { en: 'Documentation records delegation but follow-up right is broader.', ar: 'توثيق يسجل تفويضاً لكن حق متابعة أوسع.' },
      { en: 'Verbal consent is not fifth delegation right described.', ar: 'موافقة شفهية ليست حق تفويض خامساً موصوفاً.' },
      { en: 'Correct — supervision and evaluation complete safe delegation rights.', ar: 'صحيح — إشراف وتقييم يكملان حقوق تفويض آمن.' },
      { en: 'Written policy guides delegation, not the fifth right.', ar: 'سياسة مكتوبة توجه تفويضاً لا الحق الخامس.' },
    ],
  },
  'q-L04-037-03': {
    vignette: { en: 'Trained assistant available while nurse handles unstable patient nearby.', ar: 'مساعد مدرب متاح بينما تعالج ممرضة مريضاً غير مستقر قريباً.' },
    optionRationales: [
      { en: 'Escalation decision needs nursing judgement, never delegated to assistant.', ar: 'قرار تصعيد يحتاج حكم تمريضي لا يفوض لمساعد أبداً.' },
      { en: 'Medicine teaching requires registered nurse knowledge and assessment.', ar: 'تعليم دواء يتطلب معرفة ممرضة مسجلة وتقييمها.' },
      { en: 'Evaluating goal achievement is nursing judgement, not assistant task.', ar: 'تقييم تحقيق هدف حكم تمريضي لا مهمة مساعد.' },
      { en: 'Correct — recording pressure on stable patient is delegable measuring.', ar: 'صحيح — تسجيل ضغط مريض مستقر قياس قابل تفويض.' },
    ],
  },
  'q-L04-037-04': {
    vignette: { en: 'Delegated observations missed deterioration; accountability question arises at review.', ar: 'قياسات مفوضة فوتت تدهوراً ويثار سؤال مساءلة بمراجعة.' },
    optionRationales: [
      { en: 'Correct — delegating nurse remains accountable for delegated care outcome.', ar: 'صحيح — ممرضة مفوضة تبقى مساءلة عن نتيجة رعاية مفوضة.' },
      { en: 'Assistant answers for performance, not overall nursing accountability.', ar: 'مساعد يجيب عن أداء لا مساءلة تمريضية شاملة.' },
      { en: 'Manager oversees systems; bedside accountability stays delegating nurse.', ar: 'مدير يشرف أنظمة ومساءلة سريرية تبقى ممرضة مفوضة.' },
      { en: 'Patient never carries accountability for professional delegation decisions.', ar: 'مريض لا يحمل أبداً مساءلة قرارات تفويض مهنية.' },
    ],
  },
  'q-L04-037-05': {
    vignette: { en: 'Assistant asked check observations; nurse never follows up result.', ar: 'طُلب مساعد فحص قياسات ولم تتابع ممرضة نتيجة.' },
    optionRationales: [
      { en: 'Checking observations can be appropriate delegated task itself.', ar: 'فحص قياسات قد يكون مهمة مفوضة مناسبة بذاته.' },
      { en: 'Correct — delegation without supervision or evaluation breaks fifth right.', ar: 'صحيح — تفويض دون إشراف أو تقييم يكسر حقاً خامساً.' },
      { en: 'Person may be trained; missing follow-up is error.', ar: 'قد يكون شخص مدرباً وغياب متابعة هو خطأ.' },
      { en: 'Direction clarity unknown; absent follow-up is stated failure.', ar: 'وضوح توجيه مجهول وغياب متابعة فشل مذكور.' },
    ],
  },
  'q-L04-037-06': {
    vignette: { en: 'Shift plan must protect critical observations amid many competing tasks.', ar: 'يجب أن تحمي خطة وردية قياسات حرجة وسط مهام متنافسة.' },
    optionRationales: [
      { en: 'Request order lets loud tasks bury critical observation times.', ar: 'ترتيب طلب يدع مهام صاخبة تدفن أوقات قياس حرجة.' },
      { en: 'Easiest first feels productive while urgent risks wait unprotected.', ar: 'أسهل أولاً يبدو منتجاً بينما مخاطر عاجلة تنتظر دون حماية.' },
      { en: 'Correct — group by patient and time; protect critical observations.', ar: 'صحيح — اجمع بمريض ووقت واحمِ قياسات حرجة.' },
      { en: 'Waiting round wastes planning window and delays priority setting.', ar: 'انتظار جولة يهدر نافذة تخطيط ويؤخر تحديد أولويات.' },
    ],
  },
  'q-L04-037-07': {
    vignette: { en: 'Deterioration appears exactly when scheduled dressing change falls due.', ar: 'يظهر تدهور تماماً عندما يحين تغيير ضمادة مجدول.' },
    optionRationales: [
      { en: 'Schedule cannot outrank threat; dressing can be rescheduled safely.', ar: 'جدول لا يتقدم تهديداً وضمادة يمكن إعادة جدولتها بأمان.' },
      { en: 'Deterioration assessment requires nurse judgement, not assistant delegation.', ar: 'تقييم تدهور يتطلب حكم ممرضة لا تفويض مساعد.' },
      { en: 'Doing both alone splits attention during critical assessment.', ar: 'فعل كليهما وحدك يقسم انتباهاً أثناء تقييم حرج.' },
      { en: 'Correct — assess, escalate deterioration; reschedule dressing change later.', ar: 'صحيح — قيّم وصعّد تدهوراً وأعد جدولة ضمادة لاحقاً.' },
    ],
  },
  'q-L04-037-08': {
    vignette: { en: 'Assistant needs task, time and report-back details clearly specified.', ar: 'يحتاج مساعد مهمة ووقتاً وتفاصيل إبلاغ محددة بوضوح.' },
    optionRationales: [
      { en: 'Correct — states task, exact time and readings to report back.', ar: 'صحيح — يذكر مهمة ووقتاً دقيقاً وقراءات للإبلاغ بها.' },
      { en: 'Keep an eye is vague, untimed and unchecked instruction.', ar: 'راقبه تعليم غامض غير مؤقت وغير قابل فحص.' },
      { en: 'When you can gives no time or report requirement.', ar: 'عندما تستطيع لا يعطي وقتاً أو متطلب إبلاغ.' },
      { en: 'Do observations omits patient, timing and reporting specifics.', ar: 'افعل قياسات يحذف مريضاً وتوقيتاً وتفاصيل إبلاغ.' },
    ],
  },
  'q-L04-037-09': {
    vignette: { en: 'Understaffed shift cannot complete all scheduled patient observations safely.', ar: 'وردية ناقصة عاملين لا تستطيع إكمال كل قياسات مجدولة بأمان.' },
    optionRationales: [
      { en: 'Silent skipping hides unsafe workload until harm occurs.', ar: 'تخطي صامت يخفي عبئاً غير آمن حتى ضرر.' },
      { en: 'Correct — report unsafe workload early and ask for help.', ar: 'صحيح — أبلغ عبئاً غير آمن مبكراً واطلب مساعدة.' },
      { en: 'Memory documentation later invents data never actually measured.', ar: 'توثيق ذاكرة لاحقاً يخترع بيانات لم تقس فعلياً.' },
      { en: 'Unannounced handover of tasks leaves next shift blindsided.', ar: 'تسليم مهام غير معلن يترك وردية تالية دون إنذار.' },
    ],
  },
  'q-L04-037-10': {
    vignette: { en: 'Assistant reports seems fine, but no observations were recorded.', ar: 'يبلغ مساعد يبدو بخير لكن لم تسجل قياسات.' },
    optionRationales: [
      { en: 'Accepting impression replaces measured data with unverified judgement.', ar: 'قبول انطباع يستبدل بيانات مقاسة بحكم غير متحقق.' },
      { en: 'Recording normal invents values nobody actually measured today.', ar: 'تسجيل طبيعي يخترع قيماً لم يقسها أحد اليوم.' },
      { en: 'Correct — take observations personally and assess patient yourself.', ar: 'صحيح — خذ قياسات شخصياً وقيّم مريضاً بنفسك.' },
      { en: 'Memory value from assistant is fabrication, not observation data.', ar: 'قيمة ذاكرة من مساعد اختلاق لا بيانات قياس.' },
    ],
  },
  'q-L04-037-11': {
    vignette: { en: 'One patient unstable, another stable but very distressed nearby.', ar: 'مريض غير مستقر وآخر مستقر لكن مضطرب جداً قريباً.' },
    optionRationales: [
      { en: 'Distress matters, but physical instability threatens life sooner.', ar: 'اضطراب يهم لكن عدم استقرار جسدي يهدد حياة أسرع.' },
      { en: 'Alternating splits attention and delays stabilising unstable patient.', ar: 'تناوب يقسم انتباهاً ويؤخر تثبيت مريض غير مستقر.' },
      { en: 'Unstable patient assessment cannot be delegated to assistant.', ar: 'تقييم مريض غير مستقر لا يفوض لمساعد.' },
      { en: 'Correct — treat unstable first; arrange support for distressed patient.', ar: 'صحيح — عالج غير مستقر أولاً ورتب دعماً لمضطرب.' },
    ],
  },
  'q-L04-037-12': {
    vignette: { en: 'Family wants diagnosis explained while medicines wait three patients.', ar: 'تريد عائلة شرح تشخيص بينما أدوية تنتظر ثلاثة مرضى.' },
    optionRationales: [
      { en: 'Correct — arrange specific time soon; address immediate concern now.', ar: 'صحيح — رتب وقتاً محدداً قريباً وعالج قلقاً فورياً الآن.' },
      { en: 'Detailed explanation now delays time-critical medicines for others.', ar: 'شرح مفصل الآن يؤخر أدوية حرجة وقت لآخرين.' },
      { en: 'No time at all dismisses family need without alternative.', ar: 'لا وقت أبداً يستبعد حاجة عائلة دون بديل.' },
      { en: 'Diagnosis explanation exceeds assistant role and knowledge scope.', ar: 'شرح تشخيص يتجاوز دور مساعد ونطاق معرفته.' },
    ],
  },
  // quiz-NV-L04-038 — Recognising and Responding to Sepsis Warning Signs — Practice Questions
  'q-L04-038-01': {
    vignette: { en: 'Infection triggers body response damaging kidneys, lungs and circulation.', ar: 'عدوى تطلق استجابة جسم تضر كلى ورئتين ودورة دموية.' },
    optionRationales: [
      { en: 'Fever with infection alone lacks organ dysfunction defining sepsis.', ar: 'حمى مع عدوى وحدها تفتقد خلل أعضاء يعرف إنتاناً.' },
      { en: 'Bloodstream bacteria may occur, but sepsis is broader response.', ar: 'بكتيريا مجرى دم قد تحدث لكن إنتان استجابة أوسع.' },
      { en: 'Correct — life-threatening organ dysfunction from dysregulated infection response.', ar: 'صحيح — خلل أعضاء مهدد حياة من استجابة عدوى مختلة تنظيم.' },
      { en: 'Antibiotic allergy is hypersensitivity, not infection response dysfunction.', ar: 'حساسية مضاد فرط حساسية لا خلل استجابة عدوى.' },
    ],
  },
  'q-L04-038-02': {
    vignette: { en: 'Sepsis screening checks breathing rate, mental state and blood pressure.', ar: 'فحص إنتان يتحقق معدل تنفس وحالة عقلية وضغط دم.' },
    optionRationales: [
      { en: 'Normal temperature is not a positive sepsis screening sign.', ar: 'حرارة طبيعية ليست علامة فحص إنتان إيجابية.' },
      { en: 'Resting normal pulse does not flag sepsis screening concern.', ar: 'نبض راحة طبيعي لا ينبه قلق فحص إنتان.' },
      { en: 'Excellent saturation reassures rather than screening positive here.', ar: 'تشبع ممتاز يطمئن بدل فحص إيجابي هنا.' },
      { en: 'Correct — raised respiratory rate is key sepsis screening sign.', ar: 'صحيح — معدل تنفس مرتفع علامة فحص إنتان رئيسية.' },
    ],
  },
  'q-L04-038-03': {
    vignette: { en: 'Older immunocompromised patient becomes confused without mounting any fever.', ar: 'مريض مسن ضعيف مناعة يتشوش دون إظهار أي حمى.' },
    optionRationales: [
      { en: 'Correct — older weakened immune response often produces no fever.', ar: 'صحيح — استجابة مناعة مسن ضعيفة غالباً لا تنتج حمى.' },
      { en: 'Sprained ankle teenager has injury, not hidden sepsis picture.', ar: 'مراهق التواء كاحل لديه إصابة لا صورة إنتان خفية.' },
      { en: 'Chickenpox rash child shows infection signs including likely fever.', ar: 'طفل جدري ماء يظهر علامات عدوى تشمل حمى مرجحة.' },
      { en: 'Fresh laceration alone does not imply afebrile sepsis presentation.', ar: 'جرح حديث وحده لا يعني عرض إنتان دون حمى.' },
    ],
  },
  'q-L04-038-04': {
    vignette: { en: 'Pressure stays low after fluids until vasopressor infusion starts.', ar: 'يبقى ضغط منخفضاً بعد سوائل حتى يبدأ تسريب رافع ضغط.' },
    optionRationales: [
      { en: 'Oral antibiotics treat infection, not define shock state.', ar: 'مضادات فموية تعالج عدوى لا تعرف حالة صدمة.' },
      { en: 'Correct — vasopressors needed maintaining pressure after fluids defines septic shock.', ar: 'صحيح — حاجة رافعات ضغط بعد سوائل تعرف صدمة إنتانية.' },
      { en: 'Wound dressing is source care, unrelated shock definition.', ar: 'ضمادة جرح رعاية مصدر لا علاقة لها بتعريف صدمة.' },
      { en: 'Oxygen alone supports breathing without defining septic shock.', ar: 'أكسجين وحده يدعم تنفساً دون تعريف صدمة إنتانية.' },
    ],
  },
  'q-L04-038-05': {
    vignette: { en: 'Cultures ordered and antibiotics due for suspected sepsis patient.', ar: 'مزارع مطلوبة ومضادات مستحقة لمريض إنتان مشتبه.' },
    optionRationales: [
      { en: 'Waiting culture results delays antibiotics while sepsis progresses dangerously.', ar: 'انتظار نتائج مزارع يؤخر مضادات بينما يتقدم إنتان خطيراً.' },
      { en: 'Skipping cultures loses organism identification guiding later therapy.', ar: 'تخطي مزارع يفقد تحديد كائن يوجه علاجاً لاحقاً.' },
      { en: 'Correct — cultures promptly, antibiotics within protocol time frame.', ar: 'صحيح — مزارع بسرعة ومضادات ضمن إطار بروتوكول زمني.' },
      { en: 'Next shift delay contradicts time-critical sepsis treatment principle.', ar: 'تأخير وردية تالية يناقض مبدأ علاج إنتان حرج وقت.' },
    ],
  },
  'q-L04-038-06': {
    vignette: { en: 'Catheter bag stays scant despite fluids in septic patient.', ar: 'يبقى كيس قسطرة ضئيلاً رغم سوائل بمريض إنتان.' },
    optionRationales: [
      { en: 'Fever shows infection response, not organ dysfunction itself.', ar: 'حمى تظهر استجابة عدوى لا خلل أعضاء بذاته.' },
      { en: 'Mild tachycardia is compensation sign, not proven organ failure.', ar: 'تسارع نبض خفيف علامة تعويض لا فشل أعضاء مثبت.' },
      { en: 'Borderline breathing rate alone does not prove organ dysfunction.', ar: 'معدل تنفس حدودي وحده لا يثبت خلل أعضاء.' },
      { en: 'Correct — oliguria reflects reduced renal perfusion, organ dysfunction.', ar: 'صحيح — قلة بول تعكس نقص تروية كلوية وخلل أعضاء.' },
    ],
  },
  'q-L04-038-07': {
    vignette: { en: 'Urinary catheter likely infected source seeding ongoing sepsis daily.', ar: 'قسطرة بولية مصدر مصاب مرجح يبذر إنتاناً مستمراً يومياً.' },
    optionRationales: [
      { en: 'Correct — removing or changing infected device achieves source control.', ar: 'صحيح — إزالة جهاز مصاب أو تغييره يحقق سيطرة مصدر.' },
      { en: 'More antibiotic cannot sterilise device continuously seeding infection.', ar: 'مضاد أكثر لا يعقم جهازاً يبذر عدوى باستمرار.' },
      { en: 'Fluids support perfusion but leave infected source untouched.', ar: 'سوائل تدعم تروية وتترك مصدراً مصاباً دون مساس.' },
      { en: 'Temperature monitoring observes problem without controlling its source.', ar: 'مراقبة حرارة تلاحظ مشكلة دون سيطرة مصدرها.' },
    ],
  },
  'q-L04-038-08': {
    vignette: { en: 'After fluids, perfusion markers trend in reassuring direction together.', ar: 'بعد سوائل تتجه علامات تروية باتجاه مطمئن معاً.' },
    optionRationales: [
      { en: 'Falling urine, rising lactate show worsening perfusion, not improvement.', ar: 'هبوط بول وصعود لاكتات يظهران تروية متدهورة لا تحسناً.' },
      { en: 'Correct — rising urine output, falling lactate indicate better perfusion.', ar: 'صحيح — صعود نتاج بول وهبوط لاكتات يدلان تروية أفضل.' },
      { en: 'Mottled skin signals poor perfusion despite stable pulse reading.', ar: 'جلد مرقش يدل تروية ضعيفة رغم قراءة نبض مستقرة.' },
      { en: 'Rising breathing with confusion signals deterioration, not recovery.', ar: 'صعود تنفس مع تشوش يدل تدهوراً لا تعافياً.' },
    ],
  },
  'q-L04-038-09': {
    vignette: { en: 'Recognition and antibiotic times charted precisely during sepsis response.', ar: 'تُسجل أوقات تعرف ومضادات بدقة أثناء استجابة إنتان.' },
    optionRationales: [
      { en: 'Billing never justifies timing urgency in sepsis care.', ar: 'فوترة لا تبرر أبداً إلحاح توقيت برعاية إنتان.' },
      { en: 'Times complement observations; they never replace measuring physiology.', ar: 'أوقات تكمل قياسات ولا تستبدل قياس فسيولوجيا أبداً.' },
      { en: 'Correct — delay affects survival; times document response timeliness.', ar: 'صحيح — تأخير يؤثر بقاء وأوقات توثق سرعة استجابة.' },
      { en: 'Antibiotic choice depends source and protocol, not clock alone.', ar: 'اختيار مضاد يعتمد مصدراً وبروتوكولاً لا ساعة وحدها.' },
    ],
  },
  'q-L04-038-10': {
    vignette: { en: 'Young adult flu-like, mottled skin, raised lactate, low pressure.', ar: 'شاب كإنفلونزا جلد مرقش لاكتات مرتفع ضغط منخفض.' },
    optionRationales: [
      { en: 'Antipyretic and four-hour wait dangerously delays shock recognition.', ar: 'خافض حرارة وانتظار أربع ساعات يؤخر تعرف صدمة خطيراً.' },
      { en: 'Viral assumption ignores mottling, lactate and hypotension cluster.', ar: 'افتراض فيروسي يتجاهل تجمع ترقيش ولاكتات وانخفاض ضغط.' },
      { en: 'Repeat lactate waiting postpones escalation obvious shock picture demands.', ar: 'انتظار إعادة لاكتات يؤجل تصعيداً تتطلبه صورة صدمة واضحة.' },
      { en: 'Correct — treat possible septic shock; escalate immediately for help.', ar: 'صحيح — عامل صدمة إنتانية محتملة وصعّد فوراً لمساعدة.' },
    ],
  },
  'q-L04-038-11': {
    vignette: { en: 'Day three new fever after initial improvement on antibiotics.', ar: 'حمى جديدة يوم ثالث بعد تحسن أولي بمضادات.' },
    optionRationales: [
      { en: 'Correct — seek uncontrolled source: abscess or new line infection.', ar: 'صحيح — ابحث مصدراً غير مسيطر: خراج أو عدوى خط جديد.' },
      { en: 'Stopping antibiotic assumes failure before source reassessment happens.', ar: 'إيقاف مضاد يفترض فشلاً قبل إعادة تقييم مصدر.' },
      { en: 'Same plan without reassessment misses new source developing.', ar: 'خطة نفسها دون إعادة تقييم تفوّت مصدراً جديداً يتطور.' },
      { en: 'Recording relapse and waiting lets uncontrolled source progress.', ar: 'تسجيل انتكاس وانتظار يدع مصدراً غير مسيطر يتقدم.' },
    ],
  },
  'q-L04-038-12': {
    vignette: { en: 'Older pneumonia patient afebrile, tachycardic and newly confused today.', ar: 'مريض التهاب رئة مسن دون حمى متسارع نبض ومشوش جديداً.' },
    optionRationales: [
      { en: 'Age-related label dismisses acute confusion needing sepsis screening.', ar: 'وصف مرتبط عمر يستبعد تشوشاً حاداً يحتاج فحص إنتان.' },
      { en: 'Correct — screen sepsis and escalate urgent assessment now.', ar: 'صحيح — افحص إنتاناً وصعّد تقييماً عاجلاً الآن.' },
      { en: 'Older adults may never mount fever despite sepsis.', ar: 'مسنون قد لا يظهرون حمى أبداً رغم إنتان.' },
      { en: 'Reducing observations hides recognised afebrile sepsis presentation progression.', ar: 'تقليل قياسات يخفي تقدم عرض إنتان دون حمى معروف.' },
    ],
  },
};
