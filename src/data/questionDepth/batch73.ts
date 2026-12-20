/**
 * Handwritten question depth, batch 73 — quiz-NV-L08-024 (Transient Ischemic Attack and Stroke Prevention),
 * quiz-NV-L08-028 (Traumatic Brain Injury: Assessment and Nursing Care),
 * quiz-NV-L08-031 (Chronic Kidney Disease: Assessment and Long-Term Care),
 * quiz-NV-L08-032 (Hemodialysis: Principles and Nursing Care),
 * quiz-NV-L08-033 (Peritoneal Dialysis: Principles and Nursing Care),
 * quiz-NV-L08-034 (Diabetes Mellitus Type 1: Assessment and Management).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH73_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L08-024 — Transient Ischemic Attack and Stroke Prevention
  'q-L08-024-01': {
    vignette: { en: 'Mrs Lane\'s speech garbles for twenty minutes then clears completely.', ar: 'يتلعثم كلام السيدة لين عشرين دقيقة ثم يصفو كلياً.' },
    optionRationales: [
      { en: 'Correct — TIA symptoms resolve without infarction on brain tissue imaging.', ar: 'صحيح — أعراض TIA تزول دون احتشاء في تصوير نسيج دماغ.' },
      { en: 'Permanent damage defines completed stroke, not transient ischaemic attack.', ar: 'ضرر دائم يعرف سكتة مكتملة، لا نوبة إقفارية عابرة.' },
      { en: 'Weeks of symptoms exceed transient episode definition substantially.', ar: 'أسابيع أعراض تتجاوز تعريف نوبة عابرة كثيراً.' },
      { en: 'Psychological label dismisses focal neurology requiring vascular investigation.', ar: 'وسم نفسي يرفض عصبية بؤرية تتطلب تحقيقاً وعائياً.' },
    ],
  },
  'q-L08-024-02': {
    vignette: { en: 'After TIA, Mr Price asks when another stroke most likely.', ar: 'بعد TIA، يسأل السيد برايس متى سكتة أخرى محتملة أكثر.' },
    optionRationales: [
      { en: 'After a year risk persists but early peak passed.', ar: 'بعد سنة خطر يبقى لكن ذروة مبكرة مرت.' },
      { en: 'Correct — stroke risk highest first forty-eight hours after TIA.', ar: 'صحيح — خطر سكتة أعلى أول ثمانٍ وأربعين ساعة بعد TIA.' },
      { en: 'Five years later is not period of maximum danger.', ar: 'بعد خمس سنوات ليس فترة خطر أقصى.' },
      { en: 'Never is false; TIA warns unstable plaque or embolism.', ar: 'أبداً خاطئ؛ TIA يحذر لويحة غير مستقرة أو صمة.' },
    ],
  },
  'q-L08-024-03': {
    vignette: { en: 'Aspirin is discussed after Mrs Cole transient ischaemic attack assessment.', ar: 'يناقش أسبرين بعد تقييم نوبة السيدة كول الإقفارية العابرة.' },
    optionRationales: [
      { en: 'Insulin treats hyperglycaemia, not platelet thrombus after TIA.', ar: 'إنسولين يعالج فرط سكر، لا خثار صفائح بعد TIA.' },
      { en: 'Antibiotics treat bacterial infection, not arterial platelet aggregation.', ar: 'مضادات تعالج عدوى بكتيرية، لا تجمع صفائح شريانياً.' },
      { en: 'Correct — aspirin antiplatelet therapy reduces early recurrent ischaemic stroke risk.', ar: 'صحيح — علاج أسبرين مضاد صفائح يقلل خطر سكتة إقفارية متكررة مبكرة.' },
      { en: 'Steroids suppress inflammation without preventing platelet-mediated recurrence reliably.', ar: 'ستيرويدات تكبت التهاباً دون منع تكرار بصفائح بموثوقية.' },
    ],
  },
  'q-L08-024-04': {
    vignette: { en: 'Symptoms resolved, Mr Doyle wants leave emergency department without tests.', ar: 'زالت أعراض، يريد السيد دويل مغادرة طوارئ دون فحوص.' },
    optionRationales: [
      { en: 'Going home ignoring risks imminent stroke from unstable source.', ar: 'ذهاب منزل متجاهلاً يخاطر بسكتة وشيكة من مصدر غير مستقر.' },
      { en: 'Waiting month misses highest-risk window for preventive treatment.', ar: 'انتظار شهر يفوت نافذة أعلى خطر لعلاج وقائي.' },
      { en: 'Skipping tests leaves atrial fibrillation carotid stenosis undiscovered.', ar: 'تخطي فحوص يترك رجفاناً أذينياً وتضيق سباتي غير مكتشفين.' },
      { en: 'Correct — resolved TIA still needs urgent assessment because vascular risk remains.', ar: 'صحيح — TIA زائل ما يزال يحتاج تقييماً عاجلاً لأن خطر وعائي يبقى.' },
    ],
  },
  'q-L08-024-05': {
    vignette: { en: 'ECG after TIA shows atrial fibrillation with irregular ventricular response.', ar: 'تخطيط بعد TIA يظهر رجفاناً أذينياً باستجابة بطينية غير منتظمة.' },
    optionRationales: [
      { en: 'Correct — atrial fibrillation forms cardioembolic clots requiring anticoagulation after TIA.', ar: 'صحيح — رجفان أذيني يشكل جلطات قلبية صمية تتطلب مضاد تخثر بعد TIA.' },
      { en: 'Sinus bradycardia alone does not generate atrial thrombus typically.', ar: 'بطء جيبي وحده لا يولد خثاراً أذينياً عادة.' },
      { en: 'Sinus tachycardia reflects triggers, not stasis clot source.', ar: 'تسرع جيبي يعكس محفزات، لا مصدر جلطة ركود.' },
      { en: 'First-degree block delays conduction without atrial clot formation.', ar: 'حصار درجة أولى يؤخر توصيلاً دون تشكل جلطة أذينية.' },
    ],
  },
  'q-L08-024-06': {
    vignette: { en: 'Carotid bruit prompts imaging after Mrs Hart transient weakness episode.', ar: 'لغط سباتي يحث تصويراً بعد نوبة ضعف عابرة للسيدة هارت.' },
    optionRationales: [
      { en: 'Spirometry measures lungs, cannot image carotid arterial narrowing.', ar: 'قياس تنفس يقيس رئتين، لا يصور تضيقاً شريانياً سباتياً.' },
      { en: 'Correct — carotid imaging identifies stenosis amenable to surgical or stent treatment.', ar: 'صحيح — تصوير سباتي يحدد تضيقاً قابلاً لعلاج جراحي أو دعامة.' },
      { en: 'Chest X-ray does not visualise carotid lumen narrowing.', ar: 'أشعة صدر لا تصور تضيق تجويف سباتي.' },
      { en: 'EEG records brain waves, not carotid artery anatomy.', ar: 'تخطيط دماغ يسجل موجات دماغ، لا تشريح شريان سباتي.' },
    ],
  },
  'q-L08-024-07': {
    vignette: { en: 'A clinician calculates ABCD2 after Mr Grant transient speech loss.', ar: 'يحسب سريري ABCD2 بعد فقد كلام عابر للسيد غرانت.' },
    optionRationales: [
      { en: 'Weight height form BMI, not ABCD2 stroke risk score.', ar: 'وزن وطول يشكلان BMI، لا درجة خطر سكتة ABCD2.' },
      { en: 'Hair colour has no place in validated risk stratification.', ar: 'لون شعر لا مكان له في تصنيف خطر معتمد.' },
      { en: 'Correct — age, blood pressure, clinical features, duration and diabetes compose ABCD2.', ar: 'صحيح — عمر وضغط دم وملامح سريرية ومدة وسكري تكون ABCD2.' },
      { en: 'Occupation does not predict early post-TIA stroke risk.', ar: 'مهنة لا تتنبأ بخطر سكتة مبكر بعد TIA.' },
    ],
  },
  'q-L08-024-08': {
    vignette: { en: 'Mrs Shah asks lifestyle changes after TIA frightened her family.', ar: 'تسأل السيدة شاه تغيرات نمط حياة بعد TIA أخافت عائلتها.' },
    optionRationales: [
      { en: 'More alcohol raises blood pressure and atrial fibrillation risk.', ar: 'كحول أكثر يرفع ضغط دم وخطر رجفان أذيني.' },
      { en: 'Added salt worsens hypertension driving stroke recurrence risk.', ar: 'ملح مضاف يفاقم ارتفاع ضغط يقود خطر تكرار سكتة.' },
      { en: 'Inactivity worsens insulin resistance, lipids and blood pressure.', ar: 'خمول يفاقم مقاومة إنسولين ودهوناً وضغط دم.' },
      { en: 'Correct — stopping smoking and activity modify vascular risk factors preventing stroke.', ar: 'صحيح — إيقاف تدخين ونشاط يعدلان عوامل خطر وعائية مانعين سكتة.' },
    ],
  },
  'q-L08-024-09': {
    vignette: { en: 'Mr Nash asks whether he can drive home after TIA.', ar: 'يسأل السيد ناش هل يقود منزلاً بعد TIA.' },
    optionRationales: [
      { en: 'Correct — follow local rules, commonly one month break after TIA.', ar: 'صحيح — اتبع قواعد محلية، عادة استراحة شهر بعد TIA.' },
      { en: 'Immediate driving risks recurrence while controlling vehicle suddenly.', ar: 'قيادة فورية تخاطر بتكرار أثناء تحكم مركبة فجأة.' },
      { en: 'Night-only driving does not remove recurrence crash risk.', ar: 'قيادة ليل فقط لا تزيل خطر حادث تكرار.' },
      { en: 'Advice is essential legally and for road safety.', ar: 'نصيحة أساسية قانونياً ولسلامة طريق.' },
    ],
  },
  'q-L08-024-10': {
    vignette: { en: 'Severe carotid stenosis is found after Mrs Iqbal TIA symptoms.', ar: 'يوجد تضيق سباتي شديد بعد أعراض TIA السيدة إقبال.' },
    optionRationales: [
      { en: 'Observation alone leaves unstable severe plaque threatening stroke.', ar: 'مراقبة وحدها تترك لويحة شديدة غير مستقرة تهدد سكتة.' },
      { en: 'Correct — carotid endarterectomy or stenting considered for severe symptomatic stenosis.', ar: 'صحيح — استئصال باطنة سباتي أو دعامة يعتبر لتضيق شديد عرضي.' },
      { en: 'Antibiotics do not remove atherosclerotic carotid plaque narrowing.', ar: 'مضادات لا تزيل تضيق لويحة سباتية تصلبية.' },
      { en: 'Steroids do not revascularise critically narrowed carotid artery.', ar: 'ستيرويدات لا تعيد تروية شريان سباتي ضيق حرجاً.' },
    ],
  },
  'q-L08-024-11': {
    vignette: { en: 'In waiting room, TIA symptoms recur with facial droop suddenly.', ar: 'في غرفة انتظار، تعاود أعراض TIA بتدلي وجه فجأة.' },
    optionRationales: [
      { en: 'Reassurance delays reperfusion assessment for evolving acute stroke.', ar: 'طمأنة تؤخر تقييم إعادة تروية لسكتة حادة متطورة.' },
      { en: 'Sending home abandons patient during possible stroke progression.', ar: 'إرسال منزل يهجر مريضاً أثناء تقدم سكتة محتمل.' },
      { en: 'Correct — treat recurrence as acute stroke and call emergency team immediately.', ar: 'صحيح — عالج تكراراً كسكتة حادة واتصل فريق طوارئ فوراً.' },
      { en: 'Food risks aspiration if swallow deteriorates with stroke.', ar: 'طعام يخاطر بشفط إذا تدهور بلع مع سكتة.' },
    ],
  },
  'q-L08-024-12': {
    vignette: { en: 'Referral list includes crescendo TIAs with weakness speech loss today.', ar: 'قائمة إحالة تشمل TIAs متصاعدة بضعف وفقد كلام اليوم.' },
    optionRationales: [
      { en: 'Old TIA years ago lacks today\'s imminent stroke urgency.', ar: 'TIA قديم منذ سنوات يفتقر إلحاح سكتة وشيكة اليوم.' },
      { en: 'Normal blood pressure check can follow routine scheduling safely.', ar: 'فحص ضغط طبيعي يتبع جدولة روتينية بأمان.' },
      { en: 'Routine statin review does not outrank crescendo focal neurology.', ar: 'مراجعة ستاتين روتينية لا تتفوق عصبية بؤرية متصاعدة.' },
      { en: 'Correct — crescendo TIAs signal unstable lesion and impending major stroke today.', ar: 'صحيح — TIAs متصاعدة تشير لآفة غير مستقرة وسكتة كبرى وشيكة اليوم.' },
    ],
  },
  // quiz-NV-L08-028 — Traumatic Brain Injury: Assessment and Nursing Care
  'q-L08-028-01': {
    vignette: { en: 'After head injury, nurse scores eye verbal motor responses serially.', ar: 'بعد إصابة رأس، يقيم ممرض استجابات عين وكلام وحركة متسلسلاً.' },
    optionRationales: [
      { en: 'Correct — Glasgow Coma Scale quantifies consciousness through eye verbal motor responses.', ar: 'صحيح — مقياس غلاسكو للغيبوبة يقيس وعياً عبر استجابات عين وكلام وحركة.' },
      { en: 'Braden predicts pressure ulcer risk, not consciousness level.', ar: 'برادن يتنبأ بخطر قرحة ضغط، لا مستوى وعي.' },
      { en: 'Waterlow assesses pressure damage vulnerability in hospital patients.', ar: 'واترلو يقيم قابلية ضرر ضغط في مرضى مستشفى.' },
      { en: 'Wells estimates thromboembolism probability, not head injury consciousness.', ar: 'ويلز يقدر احتمال خثار صمي، لا وعي إصابة رأس.' },
    ],
  },
  'q-L08-028-02': {
    vignette: { en: 'Trauma patient wears collar while cervical spine imaging is pending.', ar: 'مريض رضح يرتدي طوقاً بينما تصوير عمود رقبي معلق.' },
    optionRationales: [
      { en: 'Patient request alone cannot clear potentially unstable cervical injury.', ar: 'طلب مريض وحده لا يصفي إصابة رقبية غير مستقرة محتملة.' },
      { en: 'Correct — protect cervical spine until injury excluded clinically or radiologically.', ar: 'صحيح — احم عموداً رقبياً حتى استبعاد إصابة سريرياً أو شعاعياً.' },
      { en: 'Next day timing arbitrary without assessment clearance documentation.', ar: 'توقيت يوم تالٍ اعتباطي دون توثيق تصفية تقييم.' },
      { en: 'Discharge timing does not determine spinal precaution safety.', ar: 'توقيت خروج لا يحدد سلامة احتياط عمودي.' },
    ],
  },
  'q-L08-028-03': {
    vignette: { en: 'Clear fluid trickles from Mr Webb nose after skull trauma.', ar: 'يتسرب سائل صافٍ من أنف السيد ويب بعد رضح جمجمة.' },
    optionRationales: [
      { en: 'Mild headache is common concussion without skull base fracture.', ar: 'صداع خفيف ارتجاج شائع دون كسر قاعدة جمجمة.' },
      { en: 'Normal speech does not indicate basal skull fracture sign.', ar: 'كلام طبيعي لا يشير لعلامة كسر قاعدة جمجمة.' },
      { en: 'Correct — clear nasal or ear fluid suggests cerebrospinal leak dural tear.', ar: 'صحيح — سائل أنفي أو أذني صافٍ يوحي بتسرب سائل دماغي وتمزق جافية.' },
      { en: 'Warm skin reflects perfusion, not skull base injury.', ar: 'جلد دافئ يعكس تروية، لا إصابة قاعدة جمجمة.' },
    ],
  },
  'q-L08-028-04': {
    vignette: { en: 'Head-injured Mrs Cole bed head is raised with neck straight.', ar: 'يرفع رأس سرير السيدة كول مصابة رأس برقبة مستقيمة.' },
    optionRationales: [
      { en: 'Flat positioning impedes cerebral venous drainage raising intracranial pressure.', ar: 'وضع مسطح يعيق تصريفاً وريدياً دماغياً رافعاً ضغطاً قحفياً.' },
      { en: 'Ninety degrees may reduce cerebral perfusion pressure excessively.', ar: 'تسعون درجة قد تقلل ضغط تروية دماغية مفرطاً.' },
      { en: 'Head-down dangerously congests cerebral veins increasing intracranial pressure.', ar: 'رأس لأسفل يحتقن أوردة دماغية خطيراً مزوداً ضغطاً قحفياً.' },
      { en: 'Correct — thirty degrees uses gravity draining venous blood lowering intracranial pressure.', ar: 'صحيح — ثلاثون درجة تستخدم جاذبية تصرف دماً وريدياً خافضة ضغطاً قحفياً.' },
    ],
  },
  'q-L08-028-05': {
    vignette: { en: 'Hypertension, slow pulse and irregular breathing appear after head injury.', ar: 'يظهر ارتفاع ضغط ونبض بطيء وتنفس غير منتظم بعد إصابة رأس.' },
    optionRationales: [
      { en: 'Correct — Cushing triad hypertension bradycardia irregular breathing signals raised intracranial pressure.', ar: 'صحيح — ثلاثي كوشينغ ارتفاع ضغط وبطء قلب وتنفس غير منتظم يشير لضغط قحفي مرتفع.' },
      { en: 'Hypotension tachycardia fever suggests sepsis or haemorrhagic shock instead.', ar: 'انخفاض ضغط وتسرع وحمى توحي بإنتان أو صدمة نزفية بدلاً.' },
      { en: 'Fever rash cough points infection, not herniation physiology.', ar: 'حمى وطفح وسعال يشير لعدوى، لا فيزيولوجيا انفتاق.' },
      { en: 'Pain redness swelling are local inflammation signs generally.', ar: 'ألم واحمرار وتورم علامات التهاب موضعي عموماً.' },
    ],
  },
  'q-L08-028-06': {
    vignette: { en: 'Nurses guard oxygenation and blood pressure after traumatic brain injury.', ar: 'يحرس ممرضون أكسجة وضغط دم بعد إصابة دماغ رضحية.' },
    optionRationales: [
      { en: 'Initial impact already occurred and cannot be prevented afterwards.', ar: 'صدمة أولية حدثت ولا يمكن منعها بعدها.' },
      { en: 'Correct — preventing hypoxia hypotension limits secondary brain injury expansion.', ar: 'صحيح — منع نقص أكسجين وانخفاض ضغط يحد توسع إصابة دماغ ثانوية.' },
      { en: 'Age is non-modifiable background risk, not preventable insult.', ar: 'عمر خطر خلفية غير قابل تعديل، لا إهانة قابلة منع.' },
      { en: 'Genetics cannot be altered by bedside nursing prevention.', ar: 'وراثة لا تغير بمنع تمريض بجانب سرير.' },
    ],
  },
  'q-L08-028-07': {
    vignette: { en: 'Vomiting repeatedly, Mr Grant GCS is reduced after fall.', ar: 'يتقيأ مراراً، GCS السيد غرانت منخفض بعد سقوط.' },
    optionRationales: [
      { en: 'Alert mild headache without risks may not need urgent scan.', ar: 'صداع خفيف يقظ دون مخاطر قد لا يحتاج مسحاً عاجلاً.' },
      { en: 'Normal check-up presents no head injury red flags.', ar: 'فحص طبيعي لا يعرض أعلام إصابة رأس حمراء.' },
      { en: 'Correct — reduced GCS with repeated vomiting mandates urgent CT head.', ar: 'صحيح — GCS منخفض مع قيء متكرر يفرض تصوير رأس مقطعي عاجل.' },
      { en: 'Neck sprain alone does not indicate intracranial injury scanning.', ar: 'التواء رقبة وحده لا يشير لمسح إصابة قحفية.' },
    ],
  },
  'q-L08-028-08': {
    vignette: { en: 'Minor head bump worries Mrs Ford who takes warfarin daily.', ar: 'خبطة رأس بسيطة تقلق السيدة فورد تأخذ وارفارين يومياً.' },
    optionRationales: [
      { en: 'Discharge without scan risks delayed anticoagulant intracranial haemorrhage missed.', ar: 'خروج دون مسح يخاطر بنزف قحفي مضاد تخثر متأخر فائت.' },
      { en: 'Aspirin adds platelet inhibition increasing bleeding risk further.', ar: 'أسبرين يضيف تثبيط صفائح مزوداً خطر نزف أكثر.' },
      { en: 'Ignoring anticoagulation misses expanding haematoma before neurological collapse.', ar: 'تجاهل مضاد تخثر يفوت ورماً دموياً متوسعاً قبل انهيار عصبي.' },
      { en: 'Correct — warfarin bleeding risk prompts urgent CT even after minor injury.', ar: 'صحيح — خطر نزف وارفارين يحث تصويراً مقطعياً عاجلاً حتى بعد إصابة بسيطة.' },
    ],
  },
  'q-L08-028-09': {
    vignette: { en: 'Minor head injury discharge advice is given to Mr Nash family.', ar: 'تعطى نصيحة خروج إصابة رأس بسيطة لعائلة السيد ناش.' },
    optionRationales: [
      { en: 'Correct — adult observation, avoid alcohol, return if deterioration symptoms develop.', ar: 'صحيح — مراقبة بالغ وتجنب كحول وعودة إذا تطورت أعراض تدهور.' },
      { en: 'Immediate driving risks delayed dizziness or seizure crash.', ar: 'قيادة فورية تخاطر بدوار متأخر أو حادث نوبة.' },
      { en: 'Alcohol masks deterioration and increases fall bleeding risks.', ar: 'كحول يخفي تدهوراً ويزيد مخاطر سقوط ونزف.' },
      { en: 'Contact sport risks repeat head injury during vulnerable recovery.', ar: 'رياضة احتكاك تخاطر بإصابة رأس متكررة أثناء تعافٍ ضعيف.' },
    ],
  },
  'q-L08-028-10': {
    vignette: { en: 'GCS drops with dilated pupil after traumatic brain injury deterioration.', ar: 'ينخفض GCS بحدقة متسعة بعد تدهور إصابة دماغ رضحية.' },
    optionRationales: [
      { en: 'Observation alone delays herniation treatment and neurosurgical escalation fatally.', ar: 'مراقبة وحدها تؤخر علاج انفتاق وتصعيد جراحة أعصاب قاتلاً.' },
      { en: 'Correct — escalate immediately; blown pupil falling GCS suggests cerebral herniation.', ar: 'صحيح — صعد فوراً؛ حدقة منفوخة وGCS هابط يوحيان بانفتاق دماغي.' },
      { en: 'Oral fluids risk aspiration with depressed consciousness airway reflexes.', ar: 'سوائل فموية تخاطر بشفط مع وعي منخفض ومنعكسات مجرى.' },
      { en: 'Lying flat raises intracranial pressure worsening herniation compression.', ar: 'استلقاء مسطح يرفع ضغطاً قحفياً مفاقماً ضغط انفتاق.' },
    ],
  },
  'q-L08-028-11': {
    vignette: { en: 'Severe brain injury team guards blood pressure against hypotensive episodes.', ar: 'يحرس فريق إصابة دماغ شديدة ضغط دم ضد نوبات انخفاض.' },
    optionRationales: [
      { en: 'Very low pressure starves injured brain of cerebral perfusion.', ar: 'ضغط منخفض جداً يجوع دماغاً مصاباً من تروية دماغية.' },
      { en: 'No monitoring misses hypotension silently extending secondary injury.', ar: 'لا مراقبة تفوت انخفاض ضغط يوسع إصابة ثانوية صامتاً.' },
      { en: 'Correct — avoid hypotension maintaining cerebral perfusion pressure to injured brain.', ar: 'صحيح — تجنب انخفاض ضغط حافظاً ضغط تروية دماغية لدماغ مصاب.' },
      { en: 'Allowing shock devastates oxygen delivery to vulnerable penumbra tissue.', ar: 'سماح صدمة يدمر توصيل أكسجين لنسيج شبه ظل ضعيف.' },
    ],
  },
  'q-L08-028-12': {
    vignette: { en: 'Lucid interval follows head injury, then rapid neurological deterioration begins.', ar: 'فاصل صافٍ يتبع إصابة رأس ثم يبدأ تدهور عصبي سريع.' },
    optionRationales: [
      { en: 'Normal recovery does not reverse into abrupt coma pattern.', ar: 'تعافٍ طبيعي لا ينعكس لنمط غيبوبة مفاجئة.' },
      { en: 'Infection develops slower, not classic lucid interval deterioration.', ar: 'عدوى تتطور أبطأ، لا تدهور فاصل صافٍ كلاسيكي.' },
      { en: 'Dehydration causes gradual global symptoms, not expanding focal compression.', ar: 'جفاف يسبب أعراضاً شاملة تدريجية، لا ضغطاً بؤرياً متوسعاً.' },
      { en: 'Correct — arterial extradural bleeding expands haematoma compressing brain after lucid interval.', ar: 'صحيح — نزف شرياني خارج جافية يوسع ورماً دموياً ضاغطاً دماغاً بعد فاصل صافٍ.' },
    ],
  },
  // quiz-NV-L08-031 — Chronic Kidney Disease: Assessment and Long-Term Care
  'q-L08-031-01': {
    vignette: { en: 'Kidney abnormalities persist across seasons in Mrs Reed clinic records.', ar: 'تستمر شذوذات كلى عبر فصول في سجلات عيادة السيدة ريد.' },
    optionRationales: [
      { en: 'Three days describes acute injury timeframe, not chronic disease.', ar: 'ثلاثة أيام تصف إطار إصابة حادة، لا مرضاً مزمناً.' },
      { en: 'One week remains acute kidney injury recovery window generally.', ar: 'أسبوع يبقى نافذة تعافٍ إصابة كلى حادة عموماً.' },
      { en: 'One month still falls short chronicity definition threshold.', ar: 'شهر ما يزال دون عتبة تعريف إزمان.' },
      { en: 'Correct — CKD requires kidney abnormalities lasting more than three months.', ar: 'صحيح — CKD يتطلب شذوذات كلى تدوم أكثر من ثلاثة أشهر.' },
    ],
  },
  'q-L08-031-02': {
    vignette: { en: 'Diabetes clinic and hypertension reviews dominate chronic kidney disease caseload.', ar: 'عيادة سكري ومراجعات ارتفاع ضغط تهيمن على حالات مرض كلى مزمن.' },
    optionRationales: [
      { en: 'Correct — diabetes hypertension damage renal microvasculature causing most CKD cases.', ar: 'صحيح — سكري وارتفاع ضغط يضران أوعية كلى دقيقة مسببين معظم حالات CKD.' },
      { en: 'Asthma eczema are atopic diseases, not leading CKD causes.', ar: 'ربو وإكزيما أمراض تأتبية، لا أسباب CKD رائدة.' },
      { en: 'Anaemia fever are consequences or symptoms, not primary causes.', ar: 'فقر دم وحمى نتائج أو أعراض، لا أسباب أولية.' },
      { en: 'Gout migraine do not account most chronic kidney failure.', ar: 'نقرس وشقيقة لا يفسران معظم فشل كلى مزمن.' },
    ],
  },
  'q-L08-031-03': {
    vignette: { en: 'Albumin leaks into urine; ACE inhibitor is started for protection.', ar: 'يتسرب ألبومين لبول؛ يبدأ مثبط ACE للحماية.' },
    optionRationales: [
      { en: 'Opioids relieve pain without reducing intraglomerular pressure albuminuria.', ar: 'أفيونات تخفف ألماً دون تقليل ضغط داخل كبيبة وبيلة ألبومين.' },
      { en: 'Correct — ACE inhibitor or ARB lowers intraglomerular pressure slowing albuminuric CKD.', ar: 'صحيح — مثبط ACE أو ARB يخفض ضغطاً داخل كبيبة مبطئاً CKD ألبومينياً.' },
      { en: 'Antibiotics treat infection, not chronic glomerular pressure injury.', ar: 'مضادات تعالج عدوى، لا إصابة ضغط كبيبي مزمنة.' },
      { en: 'Antihistamines block allergy mediators, not renal progression pathways.', ar: 'مضادات هيستامين تحجب وسطاء حساسية، لا مسارات تقدم كلوي.' },
    ],
  },
  'q-L08-031-04': {
    vignette: { en: 'Pale tired CKD patient has normocytic anaemia on blood tests.', ar: 'مريض CKD شاحب متعب لديه فقر دم سوي كريات بفحوص.' },
    optionRationales: [
      { en: 'Low vitamin C causes scurvy bleeding, not CKD anaemia mainly.', ar: 'فيتامين C منخفض يسبب نزف إسقربوط، لا فقر CKD أساساً.' },
      { en: 'High iron would not explain reduced red cell production.', ar: 'حديد مرتفع لا يفسر إنتاج كريات حمر منخفضاً.' },
      { en: 'Correct — damaged kidneys produce insufficient erythropoietin stimulating red cell production.', ar: 'صحيح — كلى متضررة تنتج إريثروبويتين غير كافٍ يحفز إنتاج كريات حمر.' },
      { en: 'Dehydration concentrates haemoglobin falsely raising measured concentration values.', ar: 'جفاف يركز هيموغلوبين رافعاً قيم تركيز مقاسة زيفاً.' },
    ],
  },
  'q-L08-031-05': {
    vignette: { en: 'CKD patient reaches for NSAID tablets at pharmacy counter today.', ar: 'يمد مريض CKD يده لأقراص NSAID عند منضدة صيدلية اليوم.' },
    optionRationales: [
      { en: 'Paracetamol is generally preferred analgesic within prescribed safe limits.', ar: 'باراسيتامول مسكن مفضل عموماً ضمن حدود آمنة موصوفة.' },
      { en: 'Statins protect cardiovascular risk without directly injuring kidneys typically.', ar: 'ستاتينات تحمي خطر قلبي وعائي دون إصابة كلى مباشرة عادة.' },
      { en: 'Vitamin D supports mineral bone disorder management in CKD.', ar: 'فيتامين D يدعم إدارة اضطراب عظم معدني في CKD.' },
      { en: 'Correct — NSAIDs reduce renal prostaglandins perfusion worsening kidney function precipitously.', ar: 'صحيح — NSAIDs تقلل بروستاغلاندينات كلى وتروية مفاقمة وظيفة كلى فجأة.' },
    ],
  },
  'q-L08-031-06': {
    vignette: { en: 'Bone pain and abnormal mineral labs accompany advanced kidney disease.', ar: 'ألم عظم وفحوص معدن شاذة ترافق مرض كلى متقدماً.' },
    optionRationales: [
      { en: 'Correct — phosphate retention with low calcium typifies CKD mineral bone disorder.', ar: 'صحيح — احتباس فوسفات مع كالسيوم منخفض يميز اضطراب عظم معدني CKD.' },
      { en: 'High calcium alone suggests hyperparathyroidism or malignancy mechanisms instead.', ar: 'كالسيوم مرتفع وحده يوحي بفرط جار درقية أو آليات خباثة بدلاً.' },
      { en: 'Low phosphate contradicts failing phosphate excretion in advanced CKD.', ar: 'فوسفات منخفض يناقض فشل إفراز فوسفات في CKD متقدم.' },
      { en: 'Normal minerals would not demonstrate mineral bone disorder pattern.', ar: 'معادن طبيعية لا تظهر نمط اضطراب عظم معدني.' },
    ],
  },
  'q-L08-031-07': {
    vignette: { en: 'Advanced CKD diet sheet limits bananas oranges tomatoes salt substitutes.', ar: 'ورقة حمية CKD متقدم تحد موزاً وبرتقالاً وطماطم وبدائل ملح.' },
    optionRationales: [
      { en: 'Anaemia risk relates erythropoietin iron, not dietary potassium restriction.', ar: 'خطر فقر دم يتعلق بإريثروبويتين وحديد، لا تقييد بوتاسيوم غذائي.' },
      { en: 'Correct — impaired potassium excretion risks hyperkalaemia arrhythmia from high-potassium foods.', ar: 'صحيح — إفراز بوتاسيوم ضعيف يخاطر بفرط بوتاسيوم واضطراب نظم من أطعمة عالية بوتاسيوم.' },
      { en: 'Fever is infection response, not potassium food consequence.', ar: 'حمى استجابة عدوى، لا نتيجة طعام بوتاسيوم.' },
      { en: 'Cough does not result from potassium-rich diet in CKD.', ar: 'سعال لا ينتج من حمية غنية بوتاسيوم في CKD.' },
    ],
  },
  'q-L08-031-08': {
    vignette: { en: 'Itching nausea fatigue worsen as uraemic toxins accumulate gradually.', ar: 'حكة وغثيان وإرهاق تتفاقم بينما تتراكم سموم يوريمية تدريجياً.' },
    optionRationales: [
      { en: 'Sneezing suggests allergy viral irritation, not uraemic toxin accumulation.', ar: 'عطس يوحي بحساسية تهيج فيروسي، لا تراكم سم يوريمي.' },
      { en: 'Hair growth is not uraemia clinical manifestation pattern.', ar: 'نمو شعر ليس نمط مظهر يوريميا سريرياً.' },
      { en: 'Correct — uraemia causes pruritus nausea fatigue from retained waste toxins.', ar: 'صحيح — يوريميا تسبب حكة وغثياناً وإرهاقاً من سموم نفايات محتبسة.' },
      { en: 'Tinnitus points ear vascular causes, not uraemic syndrome.', ar: 'طنين يشير لأسباب أذن وعائية، لا متلازمة يوريمية.' },
    ],
  },
  'q-L08-031-09': {
    vignette: { en: 'Clinic stages kidney function using creatinine-based estimate each visit.', ar: 'تصنف عيادة وظيفة كلى باستخدام تقدير كرياتينين كل زيارة.' },
    optionRationales: [
      { en: 'Cholesterol measures lipid cardiovascular risk, not filtration staging.', ar: 'كولسترول يقيس خطر دهون قلبي وعائي، لا تصنيف ترشيح.' },
      { en: 'HbA1c tracks glycaemic control, not glomerular filtration rate.', ar: 'HbA1c يتتبع تحكم سكر، لا معدل ترشيح كبيبي.' },
      { en: 'Haemoglobin detects anaemia consequence, not CKD functional stage.', ar: 'هيموغلوبين يكشف نتيجة فقر دم، لا مرحلة CKD وظيفية.' },
      { en: 'Correct — eGFR estimates filtration rate staging CKD severity by function.', ar: 'صحيح — eGFR يقدر معدل ترشيح مصنفاً شدة CKD بوظيفة.' },
    ],
  },
  'q-L08-031-10': {
    vignette: { en: 'Back pain tempts CKD patient toward ibuprofen tablets at home.', ar: 'ألم ظهر يغري مريض CKD نحو أقراص إيبوبروفين في منزل.' },
    optionRationales: [
      { en: 'Correct — advise against NSAID, seek safer analgesia prescriber input protecting kidneys.', ar: 'صحيح — انصح ضد NSAID واطلب مسكناً أكثر أماناً بمدخل واصف حامياً كلى.' },
      { en: 'Saying fine ignores acute-on-chronic kidney injury risk NSAIDs.', ar: 'قول جيد يتجاهل خطر إصابة كلى حادة على مزمنة NSAIDs.' },
      { en: 'Increasing dose magnifies renal hypoperfusion gastrointestinal bleeding risks.', ar: 'زيادة جرعة تضخم نقص تروية كلى ومخاطر نزف هضمي.' },
      { en: 'Two NSAIDs compound nephrotoxicity without extra safe benefit.', ar: 'NSAIDان يركبان سمية كلى دون فائدة آمنة إضافية.' },
    ],
  },
  'q-L08-031-11': {
    vignette: { en: 'Potassium rises in CKD patient taking ACE inhibitor potassium supplements.', ar: 'يرتفع بوتاسيوم في مريض CKD يأخذ مثبط ACE ومكملات بوتاسيوم.' },
    optionRationales: [
      { en: 'Continuing unchanged risks hyperkalaemic cardiac arrhythmia progression silently.', ar: 'استمرار دون تغيير يخاطر بتقدم اضطراب نظم فرط بوتاسيوم صامتاً.' },
      { en: 'Correct — report and review medicines diet contributing hyperkalaemia urgently.', ar: 'صحيح — أبلغ وراجع أدوية وحمية تساهم فرط بوتاسيوم عاجلاً.' },
      { en: 'More supplements directly raise potassium toward dangerous arrhythmia threshold.', ar: 'مكملات أكثر ترفع بوتاسيوم مباشرة نحو عتبة اضطراب خطيرة.' },
      { en: 'Stopping fluids worsens kidney perfusion potassium excretion further.', ar: 'إيقاف سوائل يفاقم تروية كلى وإفراز بوتاسيوم أكثر.' },
    ],
  },
  'q-L08-031-12': {
    vignette: { en: 'Kidney function falls rapidly within a month alarming clinic team.', ar: 'تنخفض وظيفة كلى سريعاً خلال شهر منبهة فريق عيادة.' },
    optionRationales: [
      { en: 'Stable eGFR needs routine monitoring, not urgent nephrology escalation.', ar: 'eGFR مستقر يحتاج مراقبة روتينية، لا تصعيد كلى عاجلاً.' },
      { en: 'Normal urine without decline lacks rapid progression warning signs.', ar: 'بول طبيعي دون انخفاض يفتقر علامات تحذير تقدم سريع.' },
      { en: 'Correct — rapid eGFR fall suggests active treatable process needing urgent nephrology.', ar: 'صحيح — هبوط eGFR سريع يوحي بعملية نشطة قابلة علاج تحتاج كلى عاجلاً.' },
      { en: 'No symptoms stable function is reassuring chronic disease pattern.', ar: 'لا أعراض ووظيفة مستقرة نمط مرض مزمن مطمئن.' },
    ],
  },
  // quiz-NV-L08-032 — Hemodialysis: Principles and Nursing Care
  'q-L08-032-01': {
    vignette: { en: 'Long-term dialysis access planning discusses fistula creation in forearm vessels.', ar: 'تخطيط وصول غسيل طويل يناقش إنشاء ناسور في أوعية ساعد.' },
    optionRationales: [
      { en: 'Correct — arteriovenous fistula lowest infection clotting risk preferred long-term access.', ar: 'صحيح — ناسور شرياني وريدي أقل خطر عدوى وتجلط وصول مفضل طويلاً.' },
      { en: 'Peripheral cannula cannot sustain dialysis blood flow rates safely.', ar: 'قنية محيطية لا تدعم معدلات تدفق دم غسيل بأمان.' },
      { en: 'Central line only carries higher infection stenosis thrombosis risks.', ar: 'خط مركزي فقط يحمل مخاطر عدوى وتضيق وخثار أعلى.' },
      { en: 'Nasogastric tube feeds stomach, never accesses bloodstream for dialysis.', ar: 'أنبوب أنفي معدي يغذي معدة، لا يصل مجرى دم لغسيل أبداً.' },
    ],
  },
  'q-L08-032-02': {
    vignette: { en: 'Fistula arm is labelled; nurse avoids cuff on that side.', ar: 'يوسم ذراع ناسور؛ يتجنب ممرض كفة على ذلك جانب.' },
    optionRationales: [
      { en: 'Gentle exercise helps fistula maturation and arm circulation safely.', ar: 'تمرين لطيف يساعد نضج ناسور ودورة ذراع بأمان.' },
      { en: 'Correct — blood pressure cuff compression may thrombose or damage fistula access.', ar: 'صحيح — ضغط كفة ضغط دم قد يخثر أو يضر وصول ناسور.' },
      { en: 'Washing arm prevents infection and is encouraged daily hygiene.', ar: 'غسل ذراع يمنع عدوى ويشجع نظافة يومية.' },
      { en: 'Elevation reduces swelling without compressing fistula flow dangerously.', ar: 'رفع يقلل تورماً دون ضغط تدفق ناسور خطيراً.' },
    ],
  },
  'q-L08-032-03': {
    vignette: { en: 'Fingers feel buzzing thrill over Mrs Shah mature fistula vein.', ar: 'تشعر أصابع باهتزاز طنين فوق وريد ناسور ناضج للسيدة شاه.' },
    optionRationales: [
      { en: 'No pulse suggests thrombosed access, not functioning fistula sign.', ar: 'لا نبض يوحي بوصول مخثر، لا علامة ناسور عامل.' },
      { en: 'Cold skin may signal steal ischaemia, not healthy function.', ar: 'جلد بارد قد يشير لإقفار سرقة، لا وظيفة صحية.' },
      { en: 'Correct — palpable thrill audible bruit confirm high-flow functioning arteriovenous fistula.', ar: 'صحيح — اهتزاز محسوس ولغط مسموع يؤكدان ناسوراً شريانياً وريدياً عالي تدفق عاملاً.' },
      { en: 'Pain only could indicate infection stenosis or steal syndrome.', ar: 'ألم فقط قد يشير لعدوى أو تضيق أو متلازمة سرقة.' },
    ],
  },
  'q-L08-032-04': {
    vignette: { en: 'Blood passes dialyser membrane while waste moves into dialysate fluid.', ar: 'يمر دم غشاء محلل بينما تنتقل نفايات لسائل غسيل.' },
    optionRationales: [
      { en: 'Digestion breaks food nutrients, not extracorporeal blood waste clearance.', ar: 'هضم يكسر مغذيات طعام، لا تصفية نفايات دم خارج جسم.' },
      { en: 'Lungs exchange gases, not uraemic solutes across dialyser membrane.', ar: 'رئتان تبادلان غازات، لا مذابات يوريمية عبر غشاء محلل.' },
      { en: 'Sweating loses trivial solute compared dialysis clearance requirements.', ar: 'تعرق يفقد مذاباً تافهاً مقارنة متطلبات تصفية غسيل.' },
      { en: 'Correct — diffusion clears solutes ultrafiltration removes fluid under pressure gradient.', ar: 'صحيح — انتشار يصفي مذابات وترشيح فائق يزيل سائلاً تحت تدرج ضغط.' },
    ],
  },
  'q-L08-032-05': {
    vignette: { en: 'During dialysis ultrafiltration, Mrs Cole blood pressure falls with cramps.', ar: 'أثناء ترشيح غسيل فائق، ينخفض ضغط السيدة كول بمغص.' },
    optionRationales: [
      { en: 'Correct — rapid fluid removal reduces circulating volume causing intradialytic hypotension cramps.', ar: 'صحيح — إزالة سائل سريعة تقلل حجماً دورانياً مسببة انخفاض ضغط ومغصاً أثناء غسيل.' },
      { en: 'High salt intake expands volume between sessions, not acute removal.', ar: 'تناول ملح عالٍ يوسع حجماً بين جلسات، لا إزالة حادة.' },
      { en: 'Home dehydration may contribute but mechanism remains fluid removal.', ar: 'جفاف منزل قد يساهم لكن آلية تبقى إزالة سائل.' },
      { en: 'Fever suggests infection, not ultrafiltration volume shift hypotension.', ar: 'حمى توحي بعدوى، لا انخفاض تحول حجم ترشيح فائق.' },
    ],
  },
  'q-L08-032-06': {
    vignette: { en: 'Headache nausea confusion follow first rapid dialysis urea clearance session.', ar: 'صداع وغثيان وتشوش يتبعان جلسة تصفية يوريا غسيل سريعة أولى.' },
    optionRationales: [
      { en: 'Pneumonia infects lungs, not osmotic brain swelling after dialysis.', ar: 'التهاب رئة يصيب رئتين، لا تورم دماغ أسموزياً بعد غسيل.' },
      { en: 'Correct — disequilibrium syndrome brain swelling as osmotic shifts lag urea removal.', ar: 'صحيح — متلازمة عدم توازن تورم دماغ بينما تحولات أسموزية تتأخر إزالة يوريا.' },
      { en: 'Gout inflames joints from urate crystals, not dialysis disequilibrium.', ar: 'نقرس يلهب مفاصل من بلورات يورات، لا عدم توازن غسيل.' },
      { en: 'Scurvy is vitamin C deficiency bleeding gum disease.', ar: 'إسقربوط مرض نزف لثة نقص فيتامين C.' },
    ],
  },
  'q-L08-032-07': {
    vignette: { en: 'Drug chart times certain medicines after dialysis session ends today.', ar: 'يوقت مخطط أدوية أدوية معينة بعد انتهاء جلسة غسيل اليوم.' },
    optionRationales: [
      { en: 'Appetite timing does not explain post-dialysis medicine scheduling principle.', ar: 'توقيت شهية لا يفسر مبدأ جدولة دواء بعد غسيل.' },
      { en: 'Blood pressure effects vary, not universal post-dialysis timing reason.', ar: 'آثار ضغط دم تتغير، لا سبب توقيت بعد غسيل شامل.' },
      { en: 'Correct — dialysis may clear drug, so dose afterwards maintains therapeutic effect.', ar: 'صحيح — غسيل قد يصفي دواء فجرعة بعده تحافظ أثراً علاجياً.' },
      { en: 'Nausea reduction is not main reason timing dialysable medicines.', ar: 'تقليل غثيان ليس سبباً رئيسياً لتوقيت أدوية قابلة غسيل.' },
    ],
  },
  'q-L08-032-08': {
    vignette: { en: 'Dialysis catheter exit site reddens and patient spikes fever overnight.', ar: 'يحمر موقع خروج قسطرة غسيل وترتفع حمى مريض ليلاً.' },
    optionRationales: [
      { en: 'Dry skin is common uraemia, not catheter infection sign.', ar: 'جلد جاف يوريميا شائعة، لا علامة عدوى قسطرة.' },
      { en: 'Thirst reflects fluid restriction sodium intake, not exit infection.', ar: 'عطش يعكس تقييد سائل وتناول صوديوم، لا عدوى خروج.' },
      { en: 'Hunger has no relation catheter-related bloodstream infection warning.', ar: 'جوع لا علاقة له بتحذير عدوى مجرى دم مرتبطة بقسطرة.' },
      { en: 'Correct — fever redness exit site indicate catheter infection risking bacteraemia sepsis.', ar: 'صحيح — حمى واحمرار موقع خروج يشيران لعدوى قسطرة تخاطر بتجرثم وإنتان.' },
    ],
  },
  'q-L08-032-09': {
    vignette: { en: 'Between dialysis sessions, weight climbs despite little food eaten.', ar: 'بين جلسات غسيل، يصعد وزن رغم طعام قليل مأكول.' },
    optionRationales: [
      { en: 'Correct — interdialytic weight gain mainly fluid intake retained without urine output.', ar: 'صحيح — اكتساب وزن بين غسيل سائل متناول محتبس أساساً دون ناتج بول.' },
      { en: 'Fat gain requires sustained calorie surplus over longer periods.', ar: 'اكتساب دهن يتطلب فائض سعرات مستداماً عبر فترات أطول.' },
      { en: 'Muscle gain is slow training adaptation, not weekend kilograms.', ar: 'اكتساب عضلات تكيف تدريب بطيء، لا كيلوغرامات عطلة.' },
      { en: 'Bone growth does not explain rapid interdialytic weight changes.', ar: 'نمو عظم لا يفسر تغيرات وزن سريعة بين غسيل.' },
    ],
  },
  'q-L08-032-10': {
    vignette: { en: 'Fistula thrill disappears and hand feels cold pale today.', ar: 'يختفي اهتزاز ناسور ويشعر يد ببرودة وشحوب اليوم.' },
    optionRationales: [
      { en: 'Reassurance risks losing access window for salvage intervention procedures.', ar: 'طمأنة تخاطر بفقد نافذة وصول لإجراءات إنقاذ تدخلية.' },
      { en: 'Correct — report urgently suspected thrombosis steal threatening access hand perfusion.', ar: 'صحيح — أبلغ عاجلاً خثاراً أو سرقة مشتبهة تهدد وصولاً وتروية يد.' },
      { en: 'Blood pressure cuff compression worsens thrombosis ischaemia fistula arm.', ar: 'ضغط كفة ضغط يفاقم خثاراً وإقفار ذراع ناسور.' },
      { en: 'Waiting day allows clot organise access permanently lost.', ar: 'انتظار يوم يترك جلطة تنظم وصولاً مفقوداً دائماً.' },
    ],
  },
  'q-L08-032-11': {
    vignette: { en: 'Hissing line and sudden breathlessness interrupt haemodialysis session abruptly today.', ar: 'خط هاسس وضيق مفاجئ يقاطعان جلسة غسيل دم فجأة اليوم.' },
    optionRationales: [
      { en: 'Hypoglycaemia causes sweating confusion, not hissing line breathlessness.', ar: 'نقص سكر يسبب تعرقاً وتشوشاً، لا خطاً هاسساً وضيقاً.' },
      { en: 'Fever points infection, not air entering venous return.', ar: 'حمى تشير لعدوى، لا هواء يدخل عودة وريدية.' },
      { en: 'Correct — air embolism suspected; stop pump clamp line emergency actions follow protocol.', ar: 'صحيح — صمة هواء مشتبهة؛ أوقف مضخة واكبس خطاً إجراءات طارئة تتبع بروتوكولاً.' },
      { en: 'Allergy causes itch wheeze, not mechanical hissing dialysis line.', ar: 'حساسية تسبب حكة وأزيزاً، لا خط غسيل هاسساً ميكانيكياً.' },
    ],
  },
  'q-L08-032-12': {
    vignette: { en: 'Missed dialysis sessions leave potassium dangerously high with ECG changes.', ar: 'جلسات غسيل فائتة تترك بوتاسيوماً عالياً خطيراً بتغيرات تخطيط.' },
    optionRationales: [
      { en: 'Diet advice alone cannot correct life-threatening hyperkalaemia today.', ar: 'نصيحة حمية وحدها لا تصحح فرط بوتاسيوم مهدد حياة اليوم.' },
      { en: 'Giving potassium would precipitate fatal cardiac arrhythmia arrest.', ar: 'إعطاء بوتاسيوم يثير اضطراب نظم قلبي قاتلاً وتوقفاً.' },
      { en: 'Discharge sends unstable hyperkalaemia home without monitoring treatment.', ar: 'خروج يرسل فرط بوتاسيوم غير مستقر منزلاً دون مراقبة علاج.' },
      { en: 'Correct — cardiac monitoring urgent treatment dialysis plan for severe hyperkalaemia arrhythmia risk.', ar: 'صحيح — مراقبة قلب وعلاج عاجل وخطة غسيل لخطر اضطراب فرط بوتاسيوم شديد.' },
    ],
  },
  // quiz-NV-L08-033 — Peritoneal Dialysis: Principles and Nursing Care
  'q-L08-033-01': {
    vignette: { en: 'Peritoneal dialysis effluent bag looks cloudy against printed text.', ar: 'كيس ناتج غسيل بريتوني يبدو عكراً مقابل نص مطبوع.' },
    optionRationales: [
      { en: 'Clear fluid is expected healthy peritoneal dialysis effluent appearance.', ar: 'سائل صافٍ مظهر ناتج غسيل بريتوني صحي متوقع.' },
      { en: 'Correct — cloudy effluent first sign peritonitis raised white cells dialysate.', ar: 'صحيح — ناتج عكر علامة أولى التهاب بريتون خلايا بيضاء مرتفعة غسيل.' },
      { en: 'Weight loss is chronic nutrition issue, not peritonitis herald.', ar: 'فقد وزن قضية تغذية مزمنة، لا نذير التهاب بريتون.' },
      { en: 'Itching reflects uraemia phosphate, not cloudy infected effluent.', ar: 'حكة تعكس يوريميا وفوسفات، لا ناتجاً مصاباً عكراً.' },
    ],
  },
  'q-L08-033-02': {
    vignette: { en: 'Home exchange training emphasises hand washing before connecting bags sterilely.', ar: 'تدريب تبادل منزلي يؤكد غسل يدين قبل توصيل أكياس معقماً.' },
    optionRationales: [
      { en: 'Rapid connection without cleaning contaminates peritoneal catheter system directly.', ar: 'توصيل سريع دون تنظيف يلوث نظام قسطرة بريتونية مباشرة.' },
      { en: 'Reusing bags introduces bacteria and incorrect dialysate concentrations risks.', ar: 'إعادة استخدام أكياس تدخل بكتيريا ومخاطر تركيزات غسيل خاطئة.' },
      { en: 'Correct — strict aseptic technique hand washing prevent touch contamination peritonitis.', ar: 'صحيح — تقنية تعقيم صارمة وغسل يدين يمنعان تلوث لمس التهاب بريتون.' },
      { en: 'Skipping checks misses cloudy effluent leaks expiry bag problems.', ar: 'تخطي فحوص يفوت ناتجاً عكراً وتسربات ومشاكل انتهاء أكياس.' },
    ],
  },
  'q-L08-033-03': {
    vignette: { en: 'Dialysate remains abdomen while patient goes about morning activities normally.', ar: 'يبقى غسيل بطناً بينما يمارس مريض أنشطة صباح طبيعياً.' },
    optionRationales: [
      { en: 'Drain time is outflow phase, not dialysate dwelling abdomen.', ar: 'وقت تصريف مرحلة خروج، لا بقاء غسيل بطناً.' },
      { en: 'Cleaning time prepares connections before exchange procedure begins sterilely.', ar: 'وقت تنظيف يحضر وصلات قبل بدء إجراء تبادل معقماً.' },
      { en: 'Warming time prepares bag temperature before infusion into abdomen.', ar: 'وقت تدفئة يحضر حرارة كيس قبل تسريب لبطن.' },
      { en: 'Correct — dwell time duration dialysate stays abdomen exchanging waste fluid.', ar: 'صحيح — وقت بقاء مدة يبقى غسيل بطناً مبادلاً نفايات وسائلاً.' },
    ],
  },
  'q-L08-033-04': {
    vignette: { en: 'Stronger glucose dialysate removes more fluid during peritoneal exchange today.', ar: 'غسيل جلوكوز أقوى يزيل سائلاً أكثر أثناء تبادل بريتوني اليوم.' },
    optionRationales: [
      { en: 'Correct — glucose osmotic gradient draws water across peritoneal membrane ultrafiltration.', ar: 'صحيح — تدرج جلوكوز أسموزي يسحب ماء عبر غشاء بريتوني ترشيحاً فائقاً.' },
      { en: 'Glucose absorbed calories incidental, not prescribed patient feeding purpose.', ar: 'سعرات جلوكوز ممتصة عرضية، لا غرض تغذية مريض موصوف.' },
      { en: 'Antibiotics prevent infection; glucose itself has no antimicrobial role.', ar: 'مضادات تمنع عدوى؛ جلوكوز نفسه لا دور مضاد ميكروبات له.' },
      { en: 'Pain reduction comes warming technique, not glucose osmotic strength.', ar: 'تقليل ألم من تدفئة وتقنية، لا قوة جلوكوز أسموزية.' },
    ],
  },
  'q-L08-033-05': {
    vignette: { en: 'Peritoneal fluid drains poorly; abdomen feels full uncomfortable after exchange.', ar: 'يتصرف سائل بريتوني ضعيفاً؛ يشعر بطن بامتلاء وانزعاج بعد تبادل.' },
    optionRationales: [
      { en: 'Fluid excess is consequence poor drainage, not usual cause.', ar: 'فائض سائل نتيجة تصريف ضعيف، لا سبب معتاد.' },
      { en: 'Correct — constipation catheter malposition obstruct outflow peritoneal dialysis fluid drainage.', ar: 'صحيح — إمساك وسوء وضع قسطرة يعيقان خروج تصريف سائل غسيل بريتوني.' },
      { en: 'Diarrhoea empties bowel, unlikely obstruct catheter drainage mechanically.', ar: 'إسهال يفرغ أمعاء، غير محتمل يعيق تصريف قسطرة ميكانيكياً.' },
      { en: 'Exercise generally aids bowel motility drainage, not obstructs it.', ar: 'تمرين يساعد حركة أمعاء وتصريفاً عموماً، لا يعيقه.' },
    ],
  },
  'q-L08-033-06': {
    vignette: { en: 'Cold dialysate bag is placed warmer before peritoneal infusion begins.', ar: 'يوضع كيس غسيل بارد مدفئاً قبل بدء تسريب بريتوني.' },
    optionRationales: [
      { en: 'No warming causes cramping discomfort from cold fluid abdomen.', ar: 'لا تدفئة تسبب مغصاً وانزعاجاً من سائل بارد بطناً.' },
      { en: 'Expired bags must discarded, never warmed infused patient abdomen.', ar: 'أكياس منتهية يجب ترمى، لا تدفأ وتسرب بطن مريض أبداً.' },
      { en: 'Correct — warm all peritoneal bags body temperature preventing cramps discomfort infusion.', ar: 'صحيح — دفئ كل أكياس بريتونية حرارة جسم مانعاً مغصاً وانزعاج تسريب.' },
      { en: 'Children adults both deserve warmed dialysate comfort safety standards.', ar: 'أطفال وبالغون يستحقون غسيلاً مدفأً معايير راحة وسلامة.' },
    ],
  },
  'q-L08-033-07': {
    vignette: { en: 'Cloudy effluent sample is bottled labelled sent laboratory urgently today.', ar: 'تعلب عينة ناتج عكر وتوسم وترسل مختبراً عاجلاً اليوم.' },
    optionRationales: [
      { en: 'Urine only cannot diagnose peritoneal cavity infection cell count.', ar: 'بول فقط لا يشخص عدوى تجويف بريتوني وعد خلايا.' },
      { en: 'Stool only investigates bowel pathogens, not dialysate peritonitis organisms.', ar: 'براز فقط يحقق ممرضات أمعاء، لا كائنات التهاب بريتون غسيل.' },
      { en: 'Sputum samples respiratory infection, unrelated peritoneal effluent diagnosis here.', ar: 'بلغم يعين عدوى تنفسية، لا علاقة له بتشخيص ناتج بريتوني هنا.' },
      { en: 'Correct — effluent cell count culture identifies peritonitis organism guiding antibiotic therapy.', ar: 'صحيح — عد خلايا ومزرعة ناتج يحددان كائن التهاب بريتون موجهين علاج مضاد.' },
    ],
  },
  'q-L08-033-08': {
    vignette: { en: 'Peritoneal catheter patient asks swimming public pool on holiday abroad.', ar: 'يسأل مريض قسطرة بريتونية سباحة مسبح عام في عطلة خارجاً.' },
    optionRationales: [
      { en: 'Correct — public pools baths submerge exit site increasing infection peritonitis risk.', ar: 'صحيح — مسابح عامة وحمامات تغمر موقع خروج مزودة خطر عدوى التهاب بريتون.' },
      { en: 'Showering with protected exit site usually permitted per protocol.', ar: 'استحمام دش بموقع خروج محمي مسموح عادة حسب بروتوكول.' },
      { en: 'Walking maintains fitness without submerging catheter exit site water.', ar: 'مشي يحافظ لياقة دون غمر موقع خروج قسطرة ماءً.' },
      { en: 'Light exercise benefits cardiovascular health avoiding heavy abdominal strain.', ar: 'تمرين خفيف يفيد صحة قلبية وعائية متجنباً إجهاد بطن ثقيلاً.' },
    ],
  },
  'q-L08-033-09': {
    vignette: { en: 'Bulge enlarges near peritoneal catheter when patient coughs stands.', ar: 'يكبر انتفاخ قرب قسطرة بريتونية عندما يسعل مريض ويقف.' },
    optionRationales: [
      { en: 'Peritonitis causes cloudy pain fever, not localised cough bulge.', ar: 'التهاب بريتون يسبب عكراً وألماً وحمى، لا انتفاخ سعال موضعياً.' },
      { en: 'Correct — raised intra-abdominal pressure dialysate opens weak area causing hernia bulge.', ar: 'صحيح — ضغط داخل بطن مرتفع وغسيل يفتحان منطقة ضعيفة مسببين انتفاخ فتق.' },
      { en: 'Hypoglycaemia causes sweating tremor, not abdominal wall bulging.', ar: 'نقص سكر يسبب تعرقاً ورعاشاً، لا انتفاخ جدار بطن.' },
      { en: 'Nausea is symptom many causes, not bulge diagnosis.', ar: 'غثيان عرض أسباب كثيرة، لا تشخيص انتفاخ.' },
    ],
  },
  'q-L08-033-10': {
    vignette: { en: 'Cloudy fluid fever abdominal pain develop during peritoneal dialysis exchange.', ar: 'سائل عكر وحمى وألم بطن تتطور أثناء تبادل غسيل بريتوني.' },
    optionRationales: [
      { en: 'Reassurance delays antibiotics risking membrane damage sepsis progression rapidly.', ar: 'طمأنة تؤخر مضادات مخاطراً بضرر غشاء وتقدم إنتان سريعاً.' },
      { en: 'Longer dwell leaves infected fluid abdomen worsening peritonitis inflammation.', ar: 'بقاء أطول يترك سائلاً مصاباً بطناً مفاقماً التهاب بريتون.' },
      { en: 'Correct — report urgently send effluent expect antibiotics protecting peritoneal membrane function.', ar: 'صحيح — أبلغ عاجلاً أرسل ناتجاً توقع مضادات حامية وظيفة غشاء بريتوني.' },
      { en: 'Stopping reporting conceals emergency from dialysis team responsible treatment.', ar: 'إيقاف إبلاغ يخفي طارئاً عن فريق غسيل مسؤول علاج.' },
    ],
  },
  'q-L08-033-11': {
    vignette: { en: 'Outflow far less inflow; abdomen distends after peritoneal exchange today.', ar: 'خروج أقل بكثير دخول؛ ينتفخ بطن بعد تبادل بريتوني اليوم.' },
    optionRationales: [
      { en: 'Infusing more worsens distension breathlessness fluid overload retained dialysate.', ar: 'تسريب أكثر يفاقم انتفاخاً وضيقاً وحمل سائل غسيل محتبس.' },
      { en: 'Ignoring retained fluid risks pulmonary oedema abdominal compartment discomfort.', ar: 'تجاهل سائل محتبس يخاطر بوذمة رئوية وانزعاج حجرة بطن.' },
      { en: 'Removing catheter herself risks infection bleeding losing dialysis access.', ar: 'إزالة قسطرة بنفسها تخاطر بعدوى ونزف وفقد وصول غسيل.' },
      { en: 'Correct — check kinks constipation position report retained outflow problem promptly.', ar: 'صحيح — افحص التواءات وإمساكاً ووضعاً وأبلغ مشكلة خروج محتبس سريعاً.' },
    ],
  },
  'q-L08-033-12': {
    vignette: { en: 'Blood glucose climbs after starting glucose-based peritoneal dialysis exchanges daily.', ar: 'يصعد سكر دم بعد بدء تبادلات غسيل بريتوني جلوكوزي يومياً.' },
    optionRationales: [
      { en: 'Correct — glucose absorbed dialysate across peritoneum raises blood sugar levels.', ar: 'صحيح — جلوكوز ممتص غسيل عبر بريتون يرفع مستويات سكر دم.' },
      { en: 'Drinking water contains no glucose raising glycaemia this way.', ar: 'شرب ماء لا يحتوي جلوكوزاً يرفع سكراً بهذه طريقة.' },
      { en: 'Low protein affects nutrition albumin, not dialysate glucose absorption.', ar: 'بروتين منخفض يؤثر تغذية وألبومين، لا امتصاص جلوكوز غسيل.' },
      { en: 'Dehydration concentrates glucose somewhat but dialysate absorption main mechanism.', ar: 'جفاف يركز جلوكوزاً بعضاً لكن امتصاص غسيل آلية رئيسية.' },
    ],
  },
  // quiz-NV-L08-034 — Diabetes Mellitus Type 1: Assessment and Management
  'q-L08-034-01': {
    vignette: { en: 'Young lean patient loses weight despite eating, glucose soaring high.', ar: 'مريض شاب نحيف يفقد وزناً رغم أكل، سكر يحلق عالياً.' },
    optionRationales: [
      { en: 'Insulin resistance only typifies type two metabolic syndrome physiology.', ar: 'مقاومة إنسولين فقط تميز فيزيولوجيا متلازمة استقلابية نوع ثانٍ.' },
      { en: 'Obesity alone does not destroy pancreatic beta cells autoimmune.', ar: 'سمنة وحدها لا تدمر خلايا بيتا بنكرياس مناعياً ذاتياً.' },
      { en: 'Correct — autoimmune beta cell destruction abolishes endogenous insulin production type one.', ar: 'صحيح — تدمير مناعي ذاتي خلايا بيتا يلغي إنتاج إنسولين داخلي نوع أول.' },
      { en: 'Infection may trigger presentation but autoimmune destruction underlying cause.', ar: 'عدوى قد تثير عرضاً لكن تدمير مناعي ذاتي سبب كامن.' },
    ],
  },
  'q-L08-034-02': {
    vignette: { en: 'Thirst, frequent urination and weight loss bring teenager clinic urgently.', ar: 'عطش وتبول متكرر وفقد وزن يجلب مراهقاً عيادة عاجلاً.' },
    optionRationales: [
      { en: 'Cough fever suggests respiratory infection, not hyperglycaemia classic triad.', ar: 'سعال وحمى يوحيان بعدوى تنفسية، لا ثلاثي فرط سكر كلاسيكياً.' },
      { en: 'Rash itch points allergy skin disease, not osmotic diuresis.', ar: 'طفح وحكة يشيران لحساسية مرض جلد، لا إدرار أسموزي.' },
      { en: 'Hair loss only lacks polyuria polydipsia catabolic weight pattern.', ar: 'فقد شعر فقط يفتقر نمط بوال وعطش وفقد هدمي.' },
      { en: 'Correct — hyperglycaemia osmotic diuresis polyuria polydipsia catabolism weight loss classic.', ar: 'صحيح — فرط سكر وإدرار أسموزي وبوال وعطش وهدم وفقد وزن كلاسيكي.' },
    ],
  },
  'q-L08-034-03': {
    vignette: { en: 'Insulin injection sites are mapped across abdomen thighs arms rotation.', ar: 'ترسم مواقع حقن إنسولين عبر بطن وفخذين وذراعين تناوباً.' },
    optionRationales: [
      { en: 'Correct — rotating sites prevents lipohypertrophy erratic insulin absorption injection lumps.', ar: 'صحيح — تناوب مواقع يمنع تضخماً دهنياً وامتصاص إنسولين متقلباً وكتل حقن.' },
      { en: 'Same site repeatedly causes lipohypertrophy unpredictable glucose control swings.', ar: 'موقع نفسه مراراً يسبب تضخماً دهنياً وتقلبات تحكم سكر غير متوقعة.' },
      { en: 'Arms only restricts area increasing repeated trauma lipohypertrophy risk.', ar: 'ذراعان فقط تحد مساحة مزودة خطر رضح متكرر وتضخم دهني.' },
      { en: 'Near navel absorption erratic bruising; rotate wider abdominal areas.', ar: 'قرب سرة امتصاص متقلب وكدمات؛ ناوب مناطق بطن أوسع.' },
    ],
  },
  'q-L08-034-04': {
    vignette: { en: 'Unopened insulin pens arrive pharmacy bag needing storage advice home.', ar: 'تصل أقلام إنسولين غير مفتوحة كيس صيدلية تحتاج نصيحة تخزين منزل.' },
    optionRationales: [
      { en: 'Freezer damages insulin protein crystals destroying potency glucose control.', ar: 'مجمد يضر بروتين إنسولين وبلورات مدمراً فعالية تحكم سكر.' },
      { en: 'Correct — refrigerate unopened insulin protecting potency until expiry manufacturer instructions.', ar: 'صحيح — برد إنسولين غير مفتوح حامياً فعالية حتى انتهاء تعليمات مصنع.' },
      { en: 'Direct sunlight heats degrades insulin reducing glucose lowering effect.', ar: 'شمس مباشرة تسخن وتحلل إنسولين مقللة أثر خفض سكر.' },
      { en: 'Hot car temperatures rapidly denature insulin making doses unreliable.', ar: 'حرارة سيارة ساخنة تمسخ إنسولين سريعاً جاعلة جرعات غير موثوقة.' },
    ],
  },
  'q-L08-034-05': {
    vignette: { en: 'Glucose reading high during illness; ketone strips are fetched urgently.', ar: 'قراءة سكر عالية أثناء مرض؛ تجلب شرائط كيتون عاجلاً.' },
    optionRationales: [
      { en: 'Low-normal glucose rarely needs ketone checking absent illness symptoms.', ar: 'سكر طبيعي منخفض نادراً يحتاج فحص كيتون غائب أعراض مرض.' },
      { en: 'Modest elevation alone below threshold specified question stem here.', ar: 'ارتفاع متواضع وحده دون عتبة محددة نص سؤال هنا.' },
      { en: 'Correct — check ketones when glucose exceeds fourteen; DKA risk rises.', ar: 'صحيح — افحص كيتونات عندما يتجاوز سكر أربعة عشر؛ خطر DKA يرتفع.' },
      { en: 'Very low glucose needs hypoglycaemia treatment, not ketone threshold.', ar: 'سكر منخفض جداً يحتاج علاج نقص سكر، لا عتبة كيتون.' },
    ],
  },
  'q-L08-034-06': {
    vignette: { en: 'Flu reduces appetite; type one patient wonders stopping insulin doses.', ar: 'إنفلونزا تقلل شهية؛ يتساءل مريض نوع أول إيقاف جرعات إنسولين.' },
    optionRationales: [
      { en: 'Stopping insulin during illness precipitates ketoacidosis despite eating less.', ar: 'إيقاف إنسولين أثناء مرض يثير حماضاً كيتونياً رغم أكل أقل.' },
      { en: 'Fasting worsens catabolism ketogenesis without basal insulin cover.', ar: 'صيام يفاقم هدماً وتوليد كيتون دون غطاء إنسولين قاعدي.' },
      { en: 'Avoiding fluids accelerates dehydration hyperglycaemia acute kidney injury.', ar: 'تجنب سوائل يسرع جفافاً وفرط سكر وإصابة كلى حادة.' },
      { en: 'Correct — continue insulin monitor glucose ketones; illness raises insulin needs.', ar: 'صحيح — استمر إنسولين راقب سكراً وكيتونات؛ مرض يرفع احتياجات إنسولين.' },
    ],
  },
  'q-L08-034-07': {
    vignette: { en: 'Mealtime bolus pen is prepared as lunch tray arrives ward.', ar: 'يحضر قلم جرعة وجبة بينما تصل صينية غداء جناحاً.' },
    optionRationales: [
      { en: 'Correct — rapid-acting insulin covers meal glucose rise timing carbohydrate intake.', ar: 'صحيح — إنسولين سريع فعل يغطي ارتفاع سكر وجبة موقتاً تناول كربوهيدرات.' },
      { en: 'Long-acting basal provides background cover, not meal peak matching.', ar: 'قاعدي طويل فعل يقدم غطاء خلفية، لا مطابقة ذروة وجبة.' },
      { en: 'Premixed only inflexible regimen, not standard basal-bolus meal answer.', ar: 'مخلوط مسبقاً فقط نظام جامد، لا إجابة وجبة قاعدي جرعة قياسية.' },
      { en: 'Oral insulin digested destroyed gut, no effective preparation routine.', ar: 'إنسولين فموي يهضم ويدمر أمعاء، لا مستحضر فعال روتيني.' },
    ],
  },
  'q-L08-034-08': {
    vignette: { en: 'Pre-meal glucose target discussed balancing complications hypoglycaemia safety daily.', ar: 'يناقش هدف سكر قبل وجبة موازناً مضاعفات وسلامة نقص سكر يومياً.' },
    optionRationales: [
      { en: 'Ten to fifteen leaves chronic hyperglycaemia complication risk high.', ar: 'عشرة لخمسة عشر يترك خطر مضاعفات فرط سكر مزمن عالياً.' },
      { en: 'Correct — four to seven pre-meal target reduces complications limiting hypoglycaemia risk.', ar: 'صحيح — هدف أربعة لسبعة قبل وجبة يقلل مضاعفات محدداً خطر نقص سكر.' },
      { en: 'One to three is hypoglycaemia dangerous seizure coma territory.', ar: 'واحد لثلاثة نقص سكر خطير مجال نوبة وغيبوبة.' },
      { en: 'Twenty to twenty-five severe hyperglycaemia risks ketosis dehydration symptoms.', ar: 'عشرون لخمسة وعشرين فرط سكر شديد يخاطر بكيتوز وجفاف وأعراض.' },
    ],
  },
  'q-L08-034-09': {
    vignette: { en: 'Annual diabetes review appointments eyes kidneys feet are booked together.', ar: 'تحجز مواعيد مراجعة سكري سنوية عيون وكلى وأقدام معاً.' },
    optionRationales: [
      { en: 'Hearing only misses silent microvascular complications threatening sight kidneys feet.', ar: 'سمع فقط يفوت مضاعفات أوعية دقيقة صامتة تهدد بصراً وكلى وأقدام.' },
      { en: 'Teeth only important generally, not annual diabetes complication screening trio.', ar: 'أسنان فقط مهمة عموماً، لا ثلاثي فحص مضاعفات سكري سنوي.' },
      { en: 'Correct — annual eyes kidneys feet screening catches silent microvascular complications early.', ar: 'صحيح — فحص سنوي عيون وكلى وأقدام يكتشف مضاعفات أوعية دقيقة صامتة مبكراً.' },
      { en: 'Skin only cannot detect retinopathy nephropathy neuropathy foot risk.', ar: 'جلد فقط لا يكشف اعتلال شبكية وكلى وأعصاب وخطر قدم.' },
    ],
  },
  'q-L08-034-10': {
    vignette: { en: 'Vomiting, high glucose and strong ketones frighten type one patient.', ar: 'قيء وسكر عالٍ وكيتونات قوية تخيف مريض نوع أول.' },
    optionRationales: [
      { en: 'Stopping insulin accelerates ketoacidosis dehydration electrolyte collapse life-threatening progression.', ar: 'إيقاف إنسولين يسرع حماضاً كيتونياً وجفافاً وانهيار إلكتروليت مهدد حياة.' },
      { en: 'Extra food worsens hyperglycaemia vomiting aspiration risk DKA state.', ar: 'طعام إضافي يفاقم فرط سكر وقيئاً وخطر شفط حالة DKA.' },
      { en: 'Observing home delays fluids insulin electrolyte monitoring hospital treatment.', ar: 'مراقبة منزل تؤخر سوائل وإنسولين ومراقبة إلكتروليت وعلاج مستشفى.' },
      { en: 'Correct — urgent DKA assessment vomiting hyperglycaemia ketones indicate metabolic emergency developing.', ar: 'صحيح — تقييم DKA عاجل قيء وفرط سكر وكيتونات تشير لطارئ استقلابي يتطور.' },
    ],
  },
  'q-L08-034-11': {
    vignette: { en: 'Not eating today, patient omits basal insulin fearing hypoglycaemia episode.', ar: 'لا يأكل اليوم، يحذف مريض إنسولين قاعدياً خائفاً نوبة نقص سكر.' },
    optionRationales: [
      { en: 'Correct — basal insulin still suppresses hepatic glucose ketone production preventing ketoacidosis.', ar: 'صحيح — إنسولين قاعدي ما يزال يكبت إنتاج كبد سكر وكيتون مانعاً حماضاً كيتونياً.' },
      { en: 'Omitting basal unsafe even fasting; ketogenesis proceeds without insulin.', ar: 'حذف قاعدي غير آمن حتى صائماً؛ توليد كيتون يتقدم دون إنسولين.' },
      { en: 'Doubling meal dose later risks hypoglycaemia without replacing basal cover.', ar: 'مضاعفة جرعة وجبة لاحقاً تخاطر بنقص سكر دون تعويض غطاء قاعدي.' },
      { en: 'Stopping all insulin guarantees hyperglycaemia ketosis metabolic decompensation eventually.', ar: 'إيقاف كل إنسولين يضمن فرط سكر وكيتوز وتدهوراً استقلابياً أخيراً.' },
    ],
  },
  'q-L08-034-12': {
    vignette: { en: 'Lumpy abdomen areas make insulin glucose readings swing unpredictably daily.', ar: 'مناطق بطن متكتلة تجعل قراءات سكر إنسولين تتأرجح بلا توقع يومياً.' },
    optionRationales: [
      { en: 'Better absorption false; lipohypertrophy delays insulin release erratically instead.', ar: 'امتصاص أفضل خاطئ؛ تضخم دهني يؤخر إطلاق إنسولين متقلباً بدلاً.' },
      { en: 'Correct — lipohypertrophy lumps cause erratic delayed insulin absorption glucose variability.', ar: 'صحيح — كتل تضخم دهني تسبب امتصاص إنسولين متقلباً متأخراً وتغير سكر.' },
      { en: 'No effect ignores altered subcutaneous tissue pharmacokinetics injection sites.', ar: 'لا أثر يتجاهل حركية دواء نسيج تحت جلد متغيرة مواقع حقن.' },
      { en: 'Infection only misses noninfective fat hypertrophy absorption problem mechanism.', ar: 'عدوى فقط تفوت آلية مشكلة امتصاص تضخم دهن غير عدوي.' },
    ],
  },
};
