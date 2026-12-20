/**
 * Phase 33 question depth, batch 33 — quiz-NV-L14-032 (Acute Coronary
 * Syndromes in the Emergency Department), quiz-NV-L14-034 (Diabetic
 * Emergencies), quiz-NV-L14-035 (Status Epilepticus), quiz-NV-L14-036
 * (Acute Kidney Injury in Critical Care), quiz-NV-L14-037 (ICU
 * Delirium) and quiz-NV-L14-038 (Sedation and Analgesia in Critical
 * Care). Quiz-NV-L14-033 was already covered in an earlier phase.
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH33_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L14-032 — Acute Coronary Syndromes in the Emergency Department
  'q-L14-032-01': {
    vignette: { en: 'A patient arrives clutching the chest, sweaty and pale, and triage flags possible cardiac pain.', ar: 'يصل مريض ممسكاً بصدره متعرقاً وشاحباً، ويشير الفرز لألم قلبي محتمل.' },
    optionRationales: [
      { en: 'Correct — a rapid ECG decides whether immediate reperfusion is needed, so it cannot wait.', ar: 'صحيح — تخطيط قلب سريع يقرر الحاجة لإعادة تروية فورية، لذا لا يمكنه الانتظار.' },
      { en: 'Waiting that long delays reperfusion while heart muscle continues to die.', ar: 'الانتظار كل هذا يؤخر إعادة التروية بينما تستمر عضلة القلب في الموت.' },
      { en: 'That delay misses the window where opening the artery saves the most myocardium.', ar: 'ذلك التأخير يفوّت النافذة التي ينقذ فيها فتح الشريان أكبر قدر من العضلة.' },
      { en: 'A next-day ECG is useless for a decision that must be made on arrival.', ar: 'تخطيط قلب في اليوم التالي عديم الفائدة لقرار يجب اتخاذه عند الوصول.' },
    ],
  },
  'q-L14-032-02': {
    vignette: { en: 'An older woman reports new breathlessness and indigestion but denies any chest pain.', ar: 'امرأة مسنة تبلغ عن ضيق نفس وعسر هضم جديدين لكنها تنفي أي ألم صدر.' },
    optionRationales: [
      { en: 'Classic pain occurs, but requiring it misses many infarctions in older women.', ar: 'الألم الكلاسيكي يحدث، لكن اشتراطه يفوّت احتشاءات كثيرة عند المسنات.' },
      { en: 'Correct — breathlessness, fatigue or indigestion may be the whole presentation, so test early.', ar: 'صحيح — ضيق النفس أو التعب أو عسر الهضم قد يكون العرض كله، لذا افحص مبكراً.' },
      { en: 'A rash points away from coronary ischaemia toward skin or allergic causes.', ar: 'الطفح يشير بعيداً عن نقص تروية تاجي نحو أسباب جلدية أو تحسسية.' },
      { en: 'One swollen leg suggests venous thrombosis rather than a coronary event.', ar: 'ساق واحدة متورمة توحي بخثار وريدي لا بحدث تاجي.' },
    ],
  },
  'q-L14-032-03': {
    vignette: { en: 'A monitored patient with suspected infarction is comfortable and saturating well on air.', ar: 'مريض مراقب يُشتبه باحتشائه مرتاح وتشبعه جيد على الهواء.' },
    optionRationales: [
      { en: 'Routine high-flow oxygen for everyone causes hyperoxia and can enlarge the infarct.', ar: 'الأكسجين عالي التدفق روتينياً للجميع يسبب فرط أكسجة وقد يكبر الاحتشاء.' },
      { en: 'Correct — oxygen treats hypoxia only, titrated to the prescribed saturation target range.', ar: 'صحيح — الأكسجين يعالج نقص الأكسجة فقط، ويُعاير لنطاق هدف التشبع الموصوف.' },
      { en: 'Oxygen is a drug given by clinical need, not by patient request alone.', ar: 'الأكسجين دواء يُعطى بالحاجة السريرية، لا بطلب المريض وحده.' },
      { en: 'A fixed low flow for all still exposes normoxic patients to unnecessary oxygen.', ar: 'تدفق منخفض ثابت للجميع ما زال يعرض طبيعيي الأكسجة لأكسجين غير لازم.' },
    ],
  },
  'q-L14-032-04': {
    vignette: { en: 'The ECG shows ST elevation and the catheter laboratory is being activated now.', ar: 'يظهر التخطيط ارتفاع ST ويُفعّل مختبر القسطرة الآن.' },
    optionRationales: [
      { en: 'Correct — fast reperfusion from first contact preserves myocardium and saves lives.', ar: 'صحيح — إعادة التروية السريعة من أول تماس تحفظ العضلة وتنقذ الأرواح.' },
      { en: 'That long window allows most of the at-risk muscle to infarct completely.', ar: 'تلك النافذة الطويلة تسمح لمعظم العضلة المعرضة بالاحتشاء الكامل.' },
      { en: 'Waiting a full day abandons reperfusion as a muscle-saving treatment entirely.', ar: 'انتظار يوم كامل يتخلى عن إعادة التروية كعلاج منقذ للعضلة تماماً.' },
      { en: 'Office hours do not govern a time-critical coronary occlusion needing urgent opening.', ar: 'ساعات العمل لا تحكم انسداداً تاجياً حرجاً زمنياً يحتاج فتحاً عاجلاً.' },
    ],
  },
  'q-L14-032-05': {
    vignette: { en: 'A patient with acute coronary syndrome has no allergy or active bleeding history.', ar: 'مريض بمتلازمة تاجية حادة بلا حساسية أو تاريخ نزف نشط.' },
    optionRationales: [
      { en: 'Correct — early antiplatelet treatment reduces mortality unless a contraindication exists.', ar: 'صحيح — العلاج المضاد للصفيحات مبكراً يقلل الوفيات ما لم يوجد مانع.' },
      { en: 'A diuretic helps congestion, but giving it to everyone risks hypotension and kidney injury.', ar: 'المدر يساعد الاحتقان، لكن إعطاءه للجميع يخاطر بهبوط ضغط وإصابة كلى.' },
      { en: 'Steroids have no early role in coronary occlusion and add metabolic harm.', ar: 'الستيرويدات بلا دور مبكر في الانسداد التاجي وتضيف ضرراً استقلابياً.' },
      { en: 'Beta blockade in shock further depresses an already failing pump dangerously.', ar: 'حصار بيتا في الصدمة يثبط أكثر مضخة فاشلة أصلاً بشكل خطير.' },
    ],
  },
  'q-L14-032-06': {
    vignette: { en: 'Soon after infarction a monitored patient is kept near a defibrillator with pads ready.', ar: 'بعد الاحتشاء بقليل يُبقى مريض مراقب قرب مزيل رجفان مع وسادات جاهزة.' },
    optionRationales: [
      { en: 'Correct — electrical instability peaks early, making ventricular fibrillation the feared complication.', ar: 'صحيح — عدم الاستقرار الكهربائي يبلغ ذروته مبكراً، فيكون الرجفان البطيني المضاعفة المخوفة.' },
      { en: 'Chronic kidney disease develops over months to years, not in the first hours.', ar: 'مرض الكلى المزمن يتطور عبر أشهر لسنوات، لا في الساعات الأولى.' },
      { en: 'Anaemia is not a typical immediate complication of an uncomplicated infarction.', ar: 'فقر الدم ليس مضاعفة فورية نموذجية لاحتشاء غير معقد.' },
      { en: 'Pneumonia may complicate a long stay but is not the early electrical threat.', ar: 'الالتهاب الرئوي قد يعقد إقامة طويلة لكنه ليس التهديد الكهربائي المبكر.' },
    ],
  },
  'q-L14-032-07': {
    vignette: { en: 'A patient with a large infarction becomes cold, hypotensive and breathless with crackles.', ar: 'مريض باحتشاء كبير يصبح بارداً منخفض الضغط ضيق النفس مع خراخر.' },
    optionRationales: [
      { en: 'Anxiety does not explain hypotension with pulmonary crackles after infarction.', ar: 'القلق لا يفسر هبوط الضغط مع خراخر رئوية بعد الاحتشاء.' },
      { en: 'Correct — pump failure gives low output and pulmonary congestion together: cardiogenic shock.', ar: 'صحيح — فشل المضخة يعطي نتاجاً منخفضاً واحتقاناً رئوياً معاً: صدمة قلبية المنشأ.' },
      { en: 'Dehydration would not produce crackles from fluid flooding the lungs.', ar: 'الجفاف لن ينتج خراخر من سائل يغمر الرئتين.' },
      { en: 'A pneumothorax gives absent breath sounds, not widespread crackles with shock.', ar: 'استرواح الصدر يعطي غياب أصوات تنفس، لا خراخر منتشرة مع صدمة.' },
    ],
  },
  'q-L14-032-08': {
    vignette: { en: 'Days after infarction a patient suddenly floods with pulmonary oedema and a new murmur.', ar: 'بعد أيام من الاحتشاء يغمر مريض فجأة بوذمة رئوية ونفخة جديدة.' },
    optionRationales: [
      { en: 'Correct — papillary muscle rupture causes acute mitral regurgitation and sudden oedema.', ar: 'صحيح — تمزق العضلة الحليمية يسبب قلساً تاجياً حاداً ووذمة مفاجئة.' },
      { en: 'Hypertension is a risk factor and finding, not a structural mechanical complication.', ar: 'ارتفاع الضغط عامل خطر وموجود، لا مضاعفة ميكانيكية بنيوية.' },
      { en: 'Hyperkalaemia is an electrical and metabolic problem, not a mechanical rupture.', ar: 'فرط البوتاسيوم مشكلة كهربائية واستقلابية، لا تمزق ميكانيكي.' },
      { en: 'Constipation is common in hospital but is not a mechanical cardiac complication.', ar: 'الإمساك شائع بالمستشفى لكنه ليس مضاعفة قلبية ميكانيكية.' },
    ],
  },
  'q-L14-032-09': {
    vignette: { en: 'Chest pain settles before transfer and the patient insists on leaving the department.', ar: 'يهدأ ألم الصدر قبل النقل ويصر المريض على مغادرة القسم.' },
    optionRationales: [
      { en: 'Pain settling does not prove the artery reopened; silent occlusion can persist.', ar: 'هدوء الألم لا يثبت إعادة فتح الشريان؛ فقد يستمر انسداد صامت.' },
      { en: 'Correct — explain the risk, involve the team, and record an informed refusal properly.', ar: 'صحيح — اشرح الخطر وأشرك الفريق وسجل رفضاً مستنيراً بشكل صحيح.' },
      { en: 'Undocumented discharge leaves the decision undefended and the patient without safety advice.', ar: 'الخروج بلا توثيق يترك القرار بلا دفاع والمريض بلا نصيحة سلامة.' },
      { en: 'Restraining a capacitous patient for leaving is unlawful and escalates conflict.', ar: 'تقييد مريض ذي أهلية لمغادرته غير قانوني ويصعد النزاع.' },
    ],
  },
  'q-L14-032-10': {
    vignette: { en: 'A recovering patient asks what actually lowers the chance of another infarction.', ar: 'مريض يتعافى يسأل عما يقلل فعلاً فرصة احتشاء آخر.' },
    optionRationales: [
      { en: 'Supplements are no substitute for rehabilitation, proven medicines and warning-sign education.', ar: 'المكملات ليست بديلاً عن التأهيل والأدوية المثبتة وتعليم علامات التحذير.' },
      { en: 'Correct — rehabilitation, medicines and warning signs cut recurrence in the highest-risk period.', ar: 'صحيح — التأهيل والأدوية وعلامات التحذير تقطع التكرار في فترة الخطر الأعلى.' },
      { en: 'Prolonged total inactivity deconditions the heart and raises further risk instead.', ar: 'الخمول الكامل المطول يضعف القلب ويرفع الخطر الإضافي بدلاً من ذلك.' },
      { en: 'Stopping statins when cholesterol falls removes protection against plaque events.', ar: 'إيقاف الستاتين عند انخفاض الكوليسترول يزيل الحماية من أحداث اللويحة.' },
    ],
  },
  'q-L14-032-11': {
    vignette: { en: 'Defibrillator pads stay attached to a high-risk patient during monitoring and transfer.', ar: 'تبقى وسادات مزيل الرجفان ملصقة بمريض عالي الخطر أثناء المراقبة والنقل.' },
    optionRationales: [
      { en: 'Temperature is measured with a thermometer, never with defibrillator pads.', ar: 'الحرارة تُقاس بميزان حرارة، أبداً لا بوسادات مزيل الرجفان.' },
      { en: 'Correct — attached pads allow an immediate shock if ventricular fibrillation occurs.', ar: 'صحيح — الوسادات الملصقة تسمح بصدمة فورية إن حدث رجفان بطيني.' },
      { en: 'Pads deliver shocks; pain relief comes from analgesia and reperfusion.', ar: 'الوسادات توصل الصدمات؛ وتسكين الألم من المسكنات وإعادة التروية.' },
      { en: 'Blood pressure needs a cuff or arterial line, not defibrillator pads.', ar: 'ضغط الدم يحتاج كفة أو خطاً شريانياً، لا وسادات مزيل رجفان.' },
    ],
  },
  'q-L14-032-12': {
    vignette: { en: 'Chest pain with inferior ST elevation is shown to the nurse in the emergency bay.', ar: 'ألم صدر مع ارتفاع ST سفلي يُعرض على الممرضة في حجرة الطوارئ.' },
    optionRationales: [
      { en: 'Sending a STEMI home risks death from arrhythmia or completed infarction.', ar: 'إرسال احتشاء بارتفاع ST للبيت يخاطر بالموت من اضطراب نظم أو احتشاء مكتمل.' },
      { en: 'Correct — inferior STEMI needs the reperfusion pathway activated and close rhythm monitoring.', ar: 'صحيح — الاحتشاء السفلي يحتاج تفعيل مسار إعادة التروية ومراقبة نظم دقيقة.' },
      { en: 'A diuretic does not open the occluded artery causing the ST elevation.', ar: 'المدر لا يفتح الشريان المسدود المسبب لارتفاع ST.' },
      { en: 'Outpatient testing delays reperfusion past the point where muscle can be saved.', ar: 'فحص العيادات يؤخر إعادة التروية بعد نقطة إمكان إنقاذ العضلة.' },
    ],
  },
  // quiz-NV-L14-034 — Diabetic Emergencies
  'q-L14-034-01': {
    vignette: { en: 'A vomiting patient with type 1 diabetes has high glucose, ketones and a low blood pH.', ar: 'مريض سكري نوع أول يتقيأ ولديه جلوكوز عالٍ وكيتونات ودرجة حموضة دم منخفضة.' },
    optionRationales: [
      { en: 'Correct — the triad of hyperglycaemia, ketosis and metabolic acidosis defines DKA.', ar: 'صحيح — ثلاثية فرط الجلوكوز والكيتوزية والحماض الاستقلابي تعرّف الحماض الكيتوني.' },
      { en: 'High glucose alone may be stress hyperglycaemia without ketones or acidosis.', ar: 'الجلوكوز العالي وحده قد يكون فرط جلوكوز إجهاد بلا كيتونات أو حماض.' },
      { en: 'Low glucose with ketones is a different problem and excludes classic DKA.', ar: 'جلوكوز منخفض مع كيتونات مشكلة مختلفة ويستبعد الحماض الكيتوني الكلاسيكي.' },
      { en: 'Cholesterol plays no part in defining this acute metabolic emergency.', ar: 'الكوليسترول لا دور له في تعريف هذه الطارئة الاستقلابية الحادة.' },
    ],
  },
  'q-L14-034-02': {
    vignette: { en: 'A patient in DKA breathes deeply and sighingly despite clear lungs on auscultation.', ar: 'مريض بحماض كيتوني يتنفس بعمق وتنهد رغم رئتين صافيتين بالإصغاء.' },
    optionRationales: [
      { en: 'Shallow breathing retains carbon dioxide and would worsen the acidosis.', ar: 'التنفس السطحي يحتفظ بثاني أكسيد الكربون وسيسوء الحماض.' },
      { en: 'Correct — deep sighing respirations blow off carbon dioxide to compensate for acidosis.', ar: 'صحيح — تنفسات عميقة متنهدة تطرد ثاني أكسيد الكربون للتعويض عن الحماض.' },
      { en: 'Periodic waxing and waning breathing is a different pattern with other causes.', ar: 'التنفس الدوري المتزايد والمتناقص نمط مختلف بأسباب أخرى.' },
      { en: 'Slow irregular breathing suggests depression of the respiratory centre, not compensation.', ar: 'تنفس بطيء غير منتظم يوحي بتثبيط مركز التنفس، لا بالتعويض.' },
    ],
  },
  'q-L14-034-03': {
    vignette: { en: 'A dehydrated, tachycardic patient in DKA arrives and the team starts treatment.', ar: 'يصل مريض جاف متسارع القلب بحماض كيتوني ويبدأ الفريق العلاج.' },
    optionRationales: [
      { en: 'An insulin bolus before fluids can collapse the circulation and drop potassium.', ar: 'جرعة أنسولين دفعة قبل السوائل قد تنهار بالدورة وتخفض البوتاسيوم.' },
      { en: 'Correct — restoring perfusion with isotonic fluid comes first in profound volume depletion.', ar: 'صحيح — استعادة التروية بسائل متساوي التوتر تأتي أولاً في نقص الحجم الشديد.' },
      { en: 'Oral agents cannot work in a vomiting, acidotic patient needing urgent correction.', ar: 'الأدوية الفموية لا تعمل لدى مريض يتقيأ وحمضي يحتاج تصحيحاً عاجلاً.' },
      { en: 'A diuretic deepens dehydration and worsens perfusion to kidneys and tissues.', ar: 'المدر يعمق الجفاف ويسوء التروية للكليتين والأنسجة.' },
    ],
  },
  'q-L14-034-04': {
    vignette: { en: 'During DKA treatment the potassium result is checked again and again by the team.', ar: 'أثناء علاج الحماض الكيتوني تُفحص نتيجة البوتاسيوم مراراً من الفريق.' },
    optionRationales: [
      { en: 'Correct — insulin drives potassium into cells, unmasking total-body depletion and arrhythmia risk.', ar: 'صحيح — الأنسولين يدفع البوتاسيوم داخل الخلايا كاشفاً نقص الجسم الكلي وخطر اضطراب النظم.' },
      { en: 'Potassium shifts are central to safe DKA treatment, never irrelevant.', ar: 'تحولات البوتاسيوم محورية لعلاج آمن للحماض الكيتوني، أبداً ليست غير مهمة.' },
      { en: 'Potassium governs cardiac excitability, far beyond any effect on glucose.', ar: 'البوتاسيوم يحكم استثارة القلب، بما يتجاوز بكثير أي أثر على الجلوكوز.' },
      { en: 'Infection prevention is unrelated; the danger here is fatal arrhythmia.', ar: 'الوقاية من العدوى غير مرتبطة؛ فالخطر هنا اضطراب نظم قاتل.' },
    ],
  },
  'q-L14-034-05': {
    vignette: { en: 'Glucose is falling during DKA treatment but ketones remain clearly present.', ar: 'الجلوكوز ينخفض أثناء علاج الحماض الكيتوني لكن الكيتونات ما زالت حاضرة بوضوح.' },
    optionRationales: [
      { en: 'Adding dextrose that early slows glucose correction while ketones still need clearing.', ar: 'إضافة الدكستروز مبكراً هكذا تبطئ تصحيح الجلوكوز بينما الكيتونات تحتاج تصفية.' },
      { en: 'Correct — dextrose at this stage lets insulin keep clearing ketones without hypoglycaemia.', ar: 'صحيح — الدكستروز في هذه المرحلة يتيح للأنسولين مواصلة تصفية الكيتونات دون نقص جلوكوز.' },
      { en: 'Waiting until glucose is that low invites hypoglycaemia before dextrose starts.', ar: 'الانتظار حتى ينخفض الجلوكوز هكذا يدعو نقص الجلوكوز قبل بدء الدكستروز.' },
      { en: 'That level is already dangerous hypoglycaemia, far too late to add dextrose.', ar: 'ذلك المستوى نقص جلوكوز خطير أصلاً، متأخر جداً لإضافة الدكستروز.' },
    ],
  },
  'q-L14-034-06': {
    vignette: { en: 'A shaky, sweaty patient on insulin has a bedside glucose reading taken at once.', ar: 'مريض مرتجف متعرق على الأنسولين يُؤخذ له قياس جلوكوز بجانب السرير فوراً.' },
    optionRationales: [
      { en: 'Correct — below this threshold is hypoglycaemia needing immediate treatment, symptoms or not.', ar: 'صحيح — دون هذه العتبة نقص جلوكوز يحتاج علاجاً فورياً، بأعراض أو دونها.' },
      { en: 'That value sits within the normal range and does not define hypoglycaemia.', ar: 'تلك القيمة ضمن النطاق الطبيعي ولا تعرّف نقص الجلوكوز.' },
      { en: 'That reading is above target for many patients, certainly not low.', ar: 'تلك القراءة فوق الهدف لمرضى كثيرين، وبالتأكيد ليست منخفضة.' },
      { en: 'That is hyperglycaemia territory, the opposite end of the glucose problem.', ar: 'ذلك مجال فرط الجلوكوز، الطرف المعاكس لمشكلة الجلوكوز.' },
    ],
  },
  'q-L14-034-07': {
    vignette: { en: 'A conscious patient with low glucose can swallow safely and asks for help.', ar: 'مريض واعٍ بجلوكوز منخفض يستطيع البلع بأمان ويطلب المساعدة.' },
    optionRationales: [
      { en: 'Correct — fast-acting carbohydrate raises glucose quickly, followed by longer-acting food.', ar: 'صحيح — كربوهيدرات سريعة المفعول ترفع الجلوكوز بسرعة، يتبعها طعام أطول مفعولاً.' },
      { en: 'More insulin drives glucose lower and can cause seizures or coma.', ar: 'أنسولين إضافي يدفع الجلوكوز أدنى وقد يسبب نوبات أو غيبوبة.' },
      { en: 'Withholding oral treatment from a patient who can swallow delays recovery needlessly.', ar: 'حجب العلاج الفموي عن مريض يستطيع البلع يؤخر التعافي بلا داعٍ.' },
      { en: 'A diuretic does nothing for low glucose and worsens volume status.', ar: 'المدر لا يفعل شيئاً للجلوكوز المنخفض ويسوء حالة الحجم.' },
    ],
  },
  'q-L14-034-08': {
    vignette: { en: 'An unconscious hypoglycaemic patient has no venous access yet despite attempts.', ar: 'مريض فاقد الوعي بنقص جلوكوز بلا وصول وريدي بعد رغم المحاولات.' },
    optionRationales: [
      { en: 'Anything oral in an unconscious patient risks aspiration into the airway.', ar: 'أي شيء فموي لدى فاقد وعي يخاطر بالاستنشاق داخل مجرى الهواء.' },
      { en: 'Correct — intramuscular glucagon raises glucose without venous access while access is obtained.', ar: 'صحيح — الجلوكاجون العضلي يرفع الجلوكوز دون وصول وريدي بينما يُحصل على الوصول.' },
      { en: 'Insulin would deepen hypoglycaemia in a patient already unconscious from it.', ar: 'الأنسولين سيعمق نقص الجلوكوز لدى مريض فاقد الوعي منه أصلاً.' },
      { en: 'Oral fluids cannot be swallowed safely and threaten the airway directly.', ar: 'السوائل الفموية لا يمكن بلعها بأمان وتهدد مجرى الهواء مباشرة.' },
    ],
  },
  'q-L14-034-09': {
    vignette: { en: 'A young patient improving in DKA develops headache and becomes less responsive.', ar: 'مريض شاب يتحسن في الحماض الكيتوني يصاب بصداع ويصبح أقل استجابة.' },
    optionRationales: [
      { en: 'Improving consciousness is reassuring and points away from cerebral oedema.', ar: 'تحسن الوعي مطمئن ويشير بعيداً عن الوذمة الدماغية.' },
      { en: 'Correct — headache, falling consciousness and bradycardia signal cerebral oedema needing urgent action.', ar: 'صحيح — صداع ووعي متناقص وبطء قلب تشير لوذمة دماغية تحتاج إجراءً عاجلاً.' },
      { en: 'Rising urine output usually reflects restored perfusion, not brain swelling.', ar: 'ارتفاع إخراج البول يعكس عادة تروية مستعادة، لا تورم دماغ.' },
      { en: 'Hunger is a normal recovery sign, not a marker of cerebral oedema.', ar: 'الجوع علامة تعافٍ طبيعية، لا مؤشر وذمة دماغية.' },
    ],
  },
  'q-L14-034-10': {
    vignette: { en: 'A breathless patient has severe ketosis and acidosis but a near-normal glucose.', ar: 'مريض ضيق النفس لديه كيتوزية وحماض شديدان لكن جلوكوزه شبه طبيعي.' },
    optionRationales: [
      { en: 'Correct — these settings produce ketoacidosis at near-normal glucose, so check ketones.', ar: 'صحيح — هذه الحالات تنتج حماضاً كيتونياً بجلوكوز شبه طبيعي، لذا افحص الكيتونات.' },
      { en: 'A carbohydrate load raises glucose and suppresses ketone production instead.', ar: 'حمل كربوهيدرات يرفع الجلوكوز ويكبح إنتاج الكيتونات بدلاً من ذلك.' },
      { en: 'Mild exercise does not drive severe ketoacidosis with acidosis by itself.', ar: 'تمرين خفيف لا يدفع حماضاً كيتونياً شديداً مع حماض وحده.' },
      { en: 'Caffeine withdrawal causes headache and fatigue, not ketoacidosis.', ar: 'انسحاب الكافيين يسبب صداعاً وتعباً، لا حماضاً كيتونياً.' },
    ],
  },
  'q-L14-034-11': {
    vignette: { en: 'Before discharge after DKA the nurse sits down to ask how the episode began.', ar: 'قبل الخروج بعد الحماض الكيتوني تجلس الممرضة لتسأل كيف بدأت النوبة.' },
    optionRationales: [
      { en: 'Discharge without review leaves the trigger in place for the next episode.', ar: 'الخروج دون مراجعة يترك المحفز قائماً للنوبة التالية.' },
      { en: 'Correct — missed insulin, cost, illness and device problems are preventable causes to explore.', ar: 'صحيح — أنسولين فائت وتكلفة ومرض ومشاكل جهاز أسباب قابلة للوقاية تُستكشف.' },
      { en: 'Blind dose increases risk hypoglycaemia without fixing the real cause.', ar: 'زيادات جرعة عمياء تخاطر بنقص الجلوكوز دون إصلاح السبب الحقيقي.' },
      { en: 'Stopping insulin in type 1 diabetes guarantees recurrent ketoacidosis.', ar: 'إيقاف الأنسولين في سكري النوع الأول يضمن حماضاً كيتونياً متكرراً.' },
    ],
  },
  'q-L14-034-12': {
    vignette: { en: 'An acute DKA patient is charted closely while fluids and insulin run.', ar: 'مريض حماض كيتوني حاد يُسجل بدقة بينما تجري السوائل والأنسولين.' },
    optionRationales: [
      { en: 'Daily glucose misses the rapid shifts that make DKA treatment dangerous.', ar: 'جلوكوز يومي يفوّت التحولات السريعة التي تجعل علاج الحماض خطيراً.' },
      { en: 'Correct — hourly glucose, ketones and potassium with fluid balance track rapid change.', ar: 'صحيح — جلوكوز وكيتونات وبوتاسيوم كل ساعة مع توازن سوائل تتتبع التغير السريع.' },
      { en: 'Weekly review is an outpatient interval, useless in acute ketoacidosis.', ar: 'مراجعة أسبوعية فاصل عيادات، عديم الفائدة في حماض كيتوني حاد.' },
      { en: 'Admission values alone cannot guide hours of shifting electrolytes and glucose.', ar: 'قيم الدخول وحدها لا توجه ساعات من كهارل وجلوكوز متغيرين.' },
    ],
  },
  // quiz-NV-L14-035 — Status Epilepticus
  'q-L14-035-01': {
    vignette: { en: 'A seizure continues while the nurse times it and the team prepares treatment.', ar: 'تستمر نوبة بينما توقّتها الممرضة ويجهز الفريق العلاج.' },
    optionRationales: [
      { en: 'That brief duration is within a self-limiting seizure, not status epilepticus.', ar: 'تلك المدة القصيرة ضمن نوبة محدودة ذاتياً، لا حالة صرعية.' },
      { en: 'Correct — at this duration spontaneous stopping is unlikely and treatment must start.', ar: 'صحيح — عند هذه المدة التوقف التلقائي غير محتمل ويجب بدء العلاج.' },
      { en: 'Waiting that long allows brain injury from prolonged seizure activity.', ar: 'الانتظار كل هذا يسمح بإصابة دماغ من نشاط نوبة مطول.' },
      { en: 'Brief seizures are common and do not all meet the status definition.', ar: 'النوبات القصيرة شائعة ولا تستوفي كلها تعريف الحالة الصرعية.' },
    ],
  },
  'q-L14-035-02': {
    vignette: { en: 'A prolonged seizure continues and the first drug is drawn up urgently.', ar: 'تستمر نوبة مطولة ويُسحب الدواء الأول عاجلاً.' },
    optionRationales: [
      { en: 'Correct — a benzodiazepine acts within minutes and is the first-line treatment.', ar: 'صحيح — البنزوديازيبين يعمل خلال دقائق وهو علاج الخط الأول.' },
      { en: 'That agent is a second-line load, slower and not given first.', ar: 'ذلك العامل حمل خط ثانٍ، أبطأ ولا يُعطى أولاً.' },
      { en: 'That agent is also second-line, used when benzodiazepines have failed.', ar: 'ذلك العامل أيضاً خط ثانٍ، يُستخدم عند فشل البنزوديازيبينات.' },
      { en: 'That anaesthetic is for refractory status with airway control in intensive care.', ar: 'ذلك المخدر للحالة المقاومة مع ضبط مجرى هواء في العناية المركزة.' },
    ],
  },
  'q-L14-035-03': {
    vignette: { en: 'A patient convulses on the ward floor and bystanders reach to hold the limbs.', ar: 'مريض يتشنج على أرض الجناح والمارة يمدون أيديهم لمسك الأطراف.' },
    optionRationales: [
      { en: 'Restraining convulsing limbs causes fractures, dislocations and muscle injury.', ar: 'تقييد أطراف متشنجة يسبب كسوراً وخلعاً وإصابة عضلات.' },
      { en: 'Correct — protect the head, time the seizure and keep the airway safe.', ar: 'صحيح — احمِ الرأس ووقّت النوبة وحافظ على سلامة مجرى الهواء.' },
      { en: 'Objects in the mouth break teeth and obstruct the airway dangerously.', ar: 'أجسام في الفم تكسر الأسنان وتسد مجرى الهواء بشكل خطير.' },
      { en: 'Oral fluids during convulsions are aspirated, not swallowed safely.', ar: 'السوائل الفموية أثناء التشنجات تُستنشق، لا تُبلع بأمان.' },
    ],
  },
  'q-L14-035-04': {
    vignette: { en: 'While a seizure continues, a bedside test is done before imaging is considered.', ar: 'بينما تستمر نوبة، يُجرى فحص بجانب السرير قبل التفكير بالتصوير.' },
    optionRationales: [
      { en: 'Correct — hypoglycaemia is a rapidly reversible seizure cause corrected immediately.', ar: 'صحيح — نقص الجلوكوز سبب نوبة قابل للعكس سريعاً ويُصحح فوراً.' },
      { en: 'Chest imaging can wait until the seizure and its cause are addressed.', ar: 'تصوير الصدر يمكنه الانتظار حتى تُعالج النوبة وسببها.' },
      { en: 'Urine culture results take days and do not guide immediate seizure care.', ar: 'نتائج زرع البول تأخذ أياماً ولا توجه رعاية نوبة فورية.' },
      { en: 'Lipids are a long-term risk marker, irrelevant to stopping this seizure.', ar: 'الدهون مؤشر خطر طويل الأمد، غير مرتبطة بإيقاف هذه النوبة.' },
    ],
  },
  'q-L14-035-05': {
    vignette: { en: 'Continuous convulsions leave a patient hot, acidotic and struggling to breathe.', ar: 'تشنجات متواصلة تترك مريضاً ساخناً حمضياً يكافح للتنفس.' },
    optionRationales: [
      { en: 'Correct — prolonged activity causes hypoxia, hyperthermia, acidosis and muscle breakdown.', ar: 'صحيح — النشاط المطول يسبب نقص أكسجة وفرط حرارة وحماضاً وتكسر عضلات.' },
      { en: 'Cerebral perfusion and oxygen delivery fall, not improve, during prolonged seizures.', ar: 'تروية الدماغ وتوصيل الأكسجين ينخفضان، لا يتحسنان، أثناء نوبات مطولة.' },
      { en: 'Heart rate usually rises with metabolic demand; bradycardia is not the picture.', ar: 'نبض القلب يرتفع عادة مع الطلب الاستقلابي؛ وبطء القلب ليس الصورة.' },
      { en: 'Systemic effects are severe and are why status epilepticus is an emergency.', ar: 'الآثار الجهازية شديدة وهي سبب كون الحالة الصرعية طارئة.' },
    ],
  },
  'q-L14-035-06': {
    vignette: { en: 'Seizures persist after benzodiazepine treatment and the next step is prepared.', ar: 'تستمر النوبات بعد علاج البنزوديازيبين وتُجهز الخطوة التالية.' },
    optionRationales: [
      { en: 'Repeating benzodiazepines alone delays definitive second-line loading treatment.', ar: 'تكرار البنزوديازيبينات وحدها يؤخر علاج الحمل الحاسم للخط الثاني.' },
      { en: 'Correct — an antiepileptic loading dose follows when benzodiazepines fail to stop seizures.', ar: 'صحيح — جرعة تحميل مضادة للصرع تتبع عند فشل البنزوديازيبينات في إيقاف النوبات.' },
      { en: 'An antibiotic treats infection but does not stop ongoing seizure activity.', ar: 'المضاد الحيوي يعالج العدوى لكنه لا يوقف نشاط نوبة جارياً.' },
      { en: 'A diuretic has no antiseizure action and risks electrolyte disturbance.', ar: 'المدر بلا فعل مضاد للنوبات ويخاطر باضطراب كهارل.' },
    ],
  },
  'q-L14-035-07': {
    vignette: { en: 'A seizing patient received a benzodiazepine and someone suggests reversing it.', ar: 'مريض متشنج تلقى بنزوديازيبيناً ويقترح أحدهم عكسه.' },
    optionRationales: [
      { en: 'That benzodiazepine is first-line treatment for status epilepticus, not forbidden.', ar: 'ذلك البنزوديازيبين علاج خط أول للحالة الصرعية، لا محظور.' },
      { en: 'Correct — reversing benzodiazepines can precipitate refractory seizures in this patient.', ar: 'صحيح — عكس البنزوديازيبينات قد يثير نوبات مقاومة لدى هذا المريض.' },
      { en: 'That antiepileptic is a standard second-line load, safe to give here.', ar: 'ذلك المضاد للصرع حمل خط ثانٍ معياري، آمن إعطاؤه هنا.' },
      { en: 'Oxygen supports the hypoxic seizing patient and must never be withheld.', ar: 'الأكسجين يدعم المريض المتشنج ناقص الأكسجة ويجب ألا يُحجب أبداً.' },
    ],
  },
  'q-L14-035-08': {
    vignette: { en: 'A pregnant patient with hypertension and headache begins to convulse on the ward.', ar: 'مريضة حامل بارتفاع ضغط وصداع تبدأ بالتشنج في الجناح.' },
    optionRationales: [
      { en: 'Low sodium can seize anyone and is not specific to pregnancy.', ar: 'الصوديوم المنخفض قد يشنج أي شخص وليس خاصاً بالحمل.' },
      { en: 'Correct — eclampsia is the pregnancy-specific seizure cause, treated with magnesium sulphate.', ar: 'صحيح — الارتعاج سبب النوبة الخاص بالحمل، ويُعالج بكبريتات المغنيسيوم.' },
      { en: 'Alcohol withdrawal seizures follow dependence, unrelated to pregnancy itself.', ar: 'نوبات انسحاب الكحول تتبع الاعتماد، غير مرتبطة بالحمل نفسه.' },
      { en: 'Head injury can seize any patient and is not pregnancy-specific.', ar: 'إصابة الرأس قد تشنج أي مريض وليست خاصة بالحمل.' },
    ],
  },
  'q-L14-035-09': {
    vignette: { en: 'After a seizure the nurse hands over what was actually observed at the bedside.', ar: 'بعد نوبة تسلم الممرضة ما لوحظ فعلاً بجانب السرير.' },
    optionRationales: [
      { en: 'Mood beforehand rarely localises a focus or changes immediate management.', ar: 'المزاج قبلها نادراً ما يحدد بؤرة أو يغير تدبيراً فورياً.' },
      { en: 'Correct — duration, movement pattern and starting side help localise the focus.', ar: 'صحيح — المدة ونمط الحركة وجانب البدء تساعد في تحديد البؤرة.' },
      { en: 'Occupation matters for safety advice later, not for seizure localisation.', ar: 'المهنة مهمة لنصيحة سلامة لاحقاً، لا لتحديد موضع النوبة.' },
      { en: 'Room number helps find the patient, not understand the seizure.', ar: 'رقم الغرفة يساعد في إيجاد المريض، لا فهم النوبة.' },
    ],
  },
  'q-L14-035-10': {
    vignette: { en: 'Convulsions stop and the patient lies drowsy, snoring softly, post-ictal.', ar: 'تتوقف التشنجات ويستلقي المريض نعساناً يشخر بهدوء بعد النوبة.' },
    optionRationales: [
      { en: 'Immediate discharge risks aspiration, injury and an unassessed cause.', ar: 'الخروج الفوري يخاطر بالاستنشاق والإصابة وسبب غير مقيّم.' },
      { en: 'Correct — recovery position protects the airway while vital signs are reassessed.', ar: 'صحيح — وضع الإفاقة يحمي مجرى الهواء بينما تُعاد تقييم العلامات الحيوية.' },
      { en: 'Oral fluids in a drowsy post-ictal patient invite aspiration.', ar: 'السوائل الفموية لدى مريض نعسان بعد نوبة تدعو الاستنشاق.' },
      { en: 'Mobilising a post-ictal patient risks falls before consciousness clears.', ar: 'تحريك مريض بعد نوبة يخاطر بسقوط قبل صفاء الوعي.' },
    ],
  },
  'q-L14-035-11': {
    vignette: { en: 'A patient with epilepsy seizes after missing doses and later explains why.', ar: 'مريض صرع يتشنج بعد تفويت جرعات ويشرح لاحقاً السبب.' },
    optionRationales: [
      { en: 'Silence about adherence leaves the preventable trigger untouched for next time.', ar: 'الصمت عن الالتزام يترك المحفز القابل للوقاية دون مساس للمرة التالية.' },
      { en: 'Correct — exploring cost, side effects or routine barriers prevents the next episode.', ar: 'صحيح — استكشاف عوائق التكلفة أو الآثار الجانبية أو الروتين يمنع النوبة التالية.' },
      { en: 'Stopping all medication guarantees further seizures in established epilepsy.', ar: 'إيقاف كل الدواء يضمن نوبات إضافية في صرع قائم.' },
      { en: 'Discharge without review misses both cause-finding and safety planning.', ar: 'الخروج دون مراجعة يفوّت إيجاد السبب وتخطيط السلامة معاً.' },
    ],
  },
  'q-L14-035-12': {
    vignette: { en: 'During status epilepticus treatment monitors stay attached and observations continue.', ar: 'أثناء علاج الحالة الصرعية تبقى المراقبات ملصقة وتستمر الملاحظات.' },
    optionRationales: [
      { en: 'Daily weight is a fluid-balance tool, not seizure-treatment monitoring.', ar: 'الوزن اليومي أداة توازن سوائل، لا مراقبة علاج نوبات.' },
      { en: 'Correct — saturation, ECG, consciousness, glucose and temperature catch outcome-worsening problems.', ar: 'صحيح — التشبع والتخطيط والوعي والجلوكوز والحرارة تلتقط مشاكل تسوء النتيجة.' },
      { en: 'Weekly bloods cannot detect hypoxia or arrhythmia happening now.', ar: 'تحاليل أسبوعية لا تكشف نقص أكسجة أو اضطراب نظم يحدث الآن.' },
      { en: 'Monthly review is follow-up timing, not monitoring during an emergency.', ar: 'مراجعة شهرية توقيت متابعة، لا مراقبة أثناء طارئة.' },
    ],
  },
  // quiz-NV-L14-036 — Acute Kidney Injury in Critical Care
  'q-L14-036-01': {
    vignette: { en: 'A critically ill patient produces less urine and blood tests are repeated daily.', ar: 'مريض حرج ينتج بولاً أقل وتُكرر تحاليل الدم يومياً.' },
    optionRationales: [
      { en: 'One normal value cannot exclude injury; trend over time is what matters.', ar: 'قيمة طبيعية واحدة لا تستبعد الإصابة؛ والاتجاه عبر الزمن هو المهم.' },
      { en: 'Correct — rising creatinine or falling urine output over hours to days defines AKI.', ar: 'صحيح — كرياتينين صاعد أو إخراج بول متناقص عبر ساعات لأيام يعرّف إصابة الكلى الحادة.' },
      { en: 'White cells signal infection or inflammation, not kidney injury itself.', ar: 'الكريات البيضاء تشير لعدوى أو التهاب، لا لإصابة كلى نفسها.' },
      { en: 'Low platelets suggest consumption or marrow problems, not AKI detection.', ar: 'الصفائح المنخفضة توحي باستهلاك أو مشاكل نخاع، لا بكشف إصابة الكلى.' },
    ],
  },
  'q-L14-036-02': {
    vignette: { en: 'The urine bag stays empty for hours in a catheterised patient who was draining well.', ar: 'يبقى كيس البول فارغاً لساعات لدى مريض مقسطر كان يصرف جيداً.' },
    optionRationales: [
      { en: 'A diuretic before checking drainage treats a blocked tube as kidney failure.', ar: 'مدر قبل فحص التصريف يعالج أنبوباً مسدوداً كفشل كلوي.' },
      { en: 'Correct — a blocked or kinked catheter is a common, immediately reversible cause.', ar: 'صحيح — قسطرة مسدودة أو ملتوية سبب شائع قابل للعكس فوراً.' },
      { en: 'Restricting fluids worsens perfusion if the real problem is simple blockage.', ar: 'تقييد السوائل يسوء التروية إن كانت المشكلة الحقيقية انسداداً بسيطاً.' },
      { en: 'Extra potassium in possible AKI risks fatal hyperkalaemia and arrhythmia.', ar: 'بوتاسيوم إضافي في إصابة كلى محتملة يخاطر بفرط بوتاسيوم قاتل واضطراب نظم.' },
    ],
  },
  'q-L14-036-03': {
    vignette: { en: 'A vulnerable patient with borderline perfusion is prescribed regular pain relief.', ar: 'مريض معرض بتروية حدية يُوصف له مسكن ألم منتظم.' },
    optionRationales: [
      { en: 'Crystalloid fluids support perfusion and generally protect the kidney here.', ar: 'السوائل البلورية تدعم التروية وتحمي الكلى عموماً هنا.' },
      { en: 'Correct — these drugs alter glomerular tone and can precipitate injury when perfusion is poor.', ar: 'صحيح — هذه الأدوية تغير توتر الكبيبة وقد تثير إصابة عند ضعف التروية.' },
      { en: 'Oxygen supports tissue delivery and does not reduce renal perfusion.', ar: 'الأكسجين يدعم توصيل الأنسجة ولا يقلل تروية الكلى.' },
      { en: 'That analgesic is the safer choice for kidneys at prescribed amounts.', ar: 'ذلك المسكن الخيار الأكثر أماناً للكليتين بالمقادير الموصوفة.' },
    ],
  },
  'q-L14-036-04': {
    vignette: { en: 'An older man cannot pass urine, with a palpable bladder and rising creatinine.', ar: 'رجل مسن لا يستطيع التبول، مع مثانة محسوسة وكرياتينين صاعد.' },
    optionRationales: [
      { en: 'Sepsis injures the kidney through perfusion and inflammation: a renal cause.', ar: 'الإنتان يصيب الكلى عبر التروية والالتهاب: سبب كلوي.' },
      { en: 'Correct — obstruction below the kidney is postrenal and relieved by drainage.', ar: 'صحيح — انسداد أسفل الكلى بعد كلوي ويُخفف بالتصريف.' },
      { en: 'Contrast injury is intrinsic tubular damage within the kidney itself.', ar: 'إصابة الصبغة ضرر أنبوبي داخلي داخل الكلى نفسها.' },
      { en: 'Heart failure reduces perfusion to the kidney: a prerenal cause.', ar: 'فشل القلب يقلل التروية للكلى: سبب قبل كلوي.' },
    ],
  },
  'q-L14-036-05': {
    vignette: { en: 'An AKI patient with high potassium has an ECG recorded urgently at the bedside.', ar: 'مريض إصابة كلى ببوتاسيوم عالٍ يُسجل له تخطيط قلب عاجلاً بجانب السرير.' },
    optionRationales: [
      { en: 'Correct — peaked T waves with a broad QRS warn of imminent ventricular arrhythmia.', ar: 'صحيح — موجات T مدببة مع QRS عريض تحذر من اضطراب نظم بطيني وشيك.' },
      { en: 'ST elevation signals coronary occlusion, not a potassium effect.', ar: 'ارتفاع ST يشير لانسداد تاجي، لا لأثر بوتاسيوم.' },
      { en: 'That interval change alone is not the classic hyperkalaemia pattern.', ar: 'تغير ذلك الفاصل وحده ليس نمط فرط البوتاسيوم الكلاسيكي.' },
      { en: 'A short QT points to high calcium, the opposite electrolyte story.', ar: 'QT قصير يشير لكالسيوم عالٍ، قصة الكهارل المعاكسة.' },
    ],
  },
  'q-L14-036-06': {
    vignette: { en: 'An oliguric AKI patient needs intravenous fluid and the bag is checked first.', ar: 'مريض إصابة كلى قليل البول يحتاج سائلاً وريدياً ويُفحص الكيس أولاً.' },
    optionRationales: [
      { en: 'That fluid contains no potassium and is a standard resuscitation choice.', ar: 'ذلك السائل لا يحتوي بوتاسيوم وهو خيار إنعاش معياري.' },
      { en: 'Correct — kidneys that cannot excrete potassium make added potassium potentially fatal.', ar: 'صحيح — كليتان لا تستطيعان إخراج البوتاسيوم تجعلان البوتاسيوم المضاف قاتلاً محتملاً.' },
      { en: 'That glucose fluid adds no potassium load to the patient.', ar: 'سائل الجلوكوز ذاك لا يضيف حمل بوتاسيوم للمريض.' },
      { en: 'Balanced crystalloid is a routine choice; the danger is potassium content.', ar: 'البلوري المتوازن خيار روتيني؛ والخطر هو محتوى البوتاسيوم.' },
    ],
  },
  'q-L14-036-07': {
    vignette: { en: 'An AKI patient remains overloaded and hyperkalaemic despite full medical treatment.', ar: 'مريض إصابة كلى يبقى محملاً زائداً وعالي البوتاسيوم رغم علاج طبي كامل.' },
    optionRationales: [
      { en: 'A modest creatinine alone, without complications, is not a dialysis indication.', ar: 'كرياتينين متواضع وحده، دون مضاعفات، ليس داعي غسيل.' },
      { en: 'Correct — refractory hyperkalaemia or pulmonary oedema needs dialysis when medicine fails.', ar: 'صحيح — فرط بوتاسيوم أو وذمة رئوية مقاومة تحتاج غسيلاً عند فشل الدواء.' },
      { en: 'Mild ankle swelling responds to conservative measures, not dialysis.', ar: 'تورم كاحل خفيف يستجيب لتدابير محافظة، لا للغسيل.' },
      { en: 'One high urea value without complications does not mandate dialysis.', ar: 'قيمة يوريا عالية واحدة دون مضاعفات لا تفرض الغسيل.' },
    ],
  },
  'q-L14-036-08': {
    vignette: { en: 'Fluid charts and weights are reviewed for an AKI patient gaining weight daily.', ar: 'تُراجع مخططات السوائل والأوزان لمريض إصابة كلى يزداد وزنه يومياً.' },
    optionRationales: [
      { en: 'Correct — weight, balance and lung sounds reveal accumulation before overt breathlessness.', ar: 'صحيح — الوزن والتوازن وأصوات الرئة تكشف التراكم قبل ضيق نفس صريح.' },
      { en: 'Weekly bloods cannot show day-to-day fluid accumulation at the bedside.', ar: 'تحاليل أسبوعية لا تظهر تراكم سوائل يوماً بيوم بجانب السرير.' },
      { en: 'Pupil size reflects neurology and drugs, not fluid overload.', ar: 'حجم الحدقة يعكس الأعصاب والأدوية، لا حمل السوائل الزائد.' },
      { en: 'Girth alone is crude and misses pulmonary fluid where danger lies.', ar: 'المحيط وحده فظ ويفوّت سائل الرئة حيث يكمن الخطر.' },
    ],
  },
  'q-L14-036-09': {
    vignette: { en: 'A patient with severe AKI becomes confused with a flapping tremor of the hands.', ar: 'مريض بإصابة كلى شديدة يصبح مشوشاً مع رعشة رفرفة باليدين.' },
    optionRationales: [
      { en: 'Correct — confusion, drowsiness and asterixis are uraemic encephalopathy from accumulated toxins.', ar: 'صحيح — تشوش ونعاس ورفرفة اعتلال دماغ يوريمي من سموم متراكمة.' },
      { en: 'Brisk reflexes alone do not describe toxin-depressed consciousness.', ar: 'منعكسات نشطة وحدها لا تصف وعياً مثبطاً بالسموم.' },
      { en: 'Chest pain suggests cardiac causes, not uraemic brain dysfunction.', ar: 'ألم الصدر يوحي بأسباب قلبية، لا بخلل دماغ يوريمي.' },
      { en: 'Excess urine is the recovery phase pattern, not encephalopathy.', ar: 'البول الزائد نمط مرحلة التعافي، لا الاعتلال الدماغي.' },
    ],
  },
  'q-L14-036-10': {
    vignette: { en: 'The drug chart of an AKI patient is reviewed as kidney function worsens.', ar: 'تُراجع ورقة أدوية مريض إصابة كلى بينما تسوء وظيفة الكلى.' },
    optionRationales: [
      { en: 'Unchanged amounts accumulate as clearance falls, causing drug toxicity.', ar: 'مقادير ثابتة تتراكم مع انخفاض التصفية مسببة سمية دواء.' },
      { en: 'Correct — amounts are adjusted to renal function and revisited as it changes.', ar: 'صحيح — المقادير تُعدل لوظيفة الكلى وتُراجع مع تغيرها.' },
      { en: 'Doubling amounts in failing kidneys is a direct route to poisoning.', ar: 'مضاعفة المقادير في كليتين فاشلتين طريق مباشر للتسمم.' },
      { en: 'Route changes do not fix accumulation from reduced renal clearance.', ar: 'تغيير الطريق لا يصلح التراكم من تصفية كلوية منخفضة.' },
    ],
  },
  'q-L14-036-11': {
    vignette: { en: 'Hourly urine measurements fall steadily in a critically ill patient overnight.', ar: 'قياسات بول كل ساعة تنخفض بثبات لدى مريض حرج ليلاً.' },
    optionRationales: [
      { en: 'That output is comfortably normal and needs only routine monitoring.', ar: 'ذلك الإخراج طبيعي براحة ويحتاج مراقبة روتينية فقط.' },
      { en: 'Correct — sustained oliguria with rising creatinine meets AKI criteria needing escalation.', ar: 'صحيح — قلة بول مستمرة مع كرياتينين صاعد تستوفي معايير إصابة كلى تحتاج تصعيداً.' },
      { en: 'Normal electrolytes are reassuring and do not demand immediate escalation.', ar: 'كهارل طبيعية مطمئنة ولا تتطلب تصعيداً فورياً.' },
      { en: 'Requesting fluids is a comfort need, not a kidney emergency sign.', ar: 'طلب السوائل حاجة راحة، لا علامة طارئة كلوية.' },
    ],
  },
  'q-L14-036-12': {
    vignette: { en: 'Nursing care for a critically ill patient aims to stop kidney injury extending.', ar: 'رعاية تمريضية لمريض حرج تهدف لوقف امتداد إصابة الكلى.' },
    optionRationales: [
      { en: 'Routine NSAIDs reduce glomerular perfusion and extend the injury.', ar: 'مضادات التهاب روتينية تقلل تروية الكبيبة وتمدد الإصابة.' },
      { en: 'Correct — perfusion pressure plus avoiding nephrotoxins protects the injured kidney.', ar: 'صحيح — ضغط التروية مع تجنب سموم الكلى يحمي الكلى المصابة.' },
      { en: 'Restricting oxygen starves renal tissue that already lacks perfusion.', ar: 'تقييد الأكسجين يجوع نسيج كلى يفتقر التروية أصلاً.' },
      { en: 'Withholding all fluids collapses perfusion and deepens kidney injury.', ar: 'حجب كل السوائل ينهار بالتروية ويعمق إصابة الكلى.' },
    ],
  },
  // quiz-NV-L14-037 — ICU Delirium
  'q-L14-037-01': {
    vignette: { en: 'An ICU patient is lucid in the morning and inattentive and confused by evening.', ar: 'مريض عناية مركزة صافٍ صباحاً وغير منتبه ومشوش بحلول المساء.' },
    optionRationales: [
      { en: 'Permanent decline describes dementia, which develops slowly over years.', ar: 'تدهور دائم يصف الخرف، الذي يتطور ببطء عبر سنوات.' },
      { en: 'Correct — acute onset with fluctuating attention and awareness is delirium.', ar: 'صحيح — بدء حاد مع انتباه ووعي متقلبين هو الهذيان.' },
      { en: 'Delirium is an acute brain failure from physical causes, not purely psychiatric.', ar: 'الهذيان فشل دماغ حاد من أسباب جسدية، لا نفسي بحت.' },
      { en: 'Age raises risk but delirium is never just a side effect of ageing.', ar: 'العمر يرفع الخطر لكن الهذيان أبداً ليس مجرد أثر جانبي للشيخوخة.' },
    ],
  },
  'q-L14-037-02': {
    vignette: { en: 'A quiet ICU patient lies withdrawn, barely interacting, and is praised as settled.', ar: 'مريض عناية مركزة هادئ يستلقي منطوياً بالكاد يتفاعل ويُمدح كمستقر.' },
    optionRationales: [
      { en: 'Hypoactive delirium carries outcomes as poor as the hyperactive form.', ar: 'الهذيان ناقص النشاط يحمل نتائج سيئة كالشكل مفرط النشاط.' },
      { en: 'Correct — quiet withdrawal is mistaken for good behaviour, so treatment is delayed.', ar: 'صحيح — الانطواء الهادئ يُظن سلوكاً جيداً، فيتأخر العلاج.' },
      { en: 'Hypoactive delirium is common in adults, especially older ICU patients.', ar: 'الهذيان ناقص النشاط شائع عند البالغين، خاصة مسني العناية المركزة.' },
      { en: 'It is the hardest form to recognise precisely because patients are quiet.', ar: 'هو أصعب شكل للتعرف تحديداً لأن المرضى هادئون.' },
    ],
  },
  'q-L14-037-03': {
    vignette: { en: 'On the delirium round the nurse checks bladder, bowels, pain and oxygen first.', ar: 'في جولة الهذيان تفحص الممرضة المثانة والأمعاء والألم والأكسجين أولاً.' },
    optionRationales: [
      { en: 'Correct — retention and constipation are common, correctable delirium triggers.', ar: 'صحيح — الاحتباس والإمساك محفزا هذيان شائعان قابلان للتصحيح.' },
      { en: 'Age predisposes but cannot be reversed on a ward round.', ar: 'العمر يهيئ لكن لا يمكن عكسه في جولة جناح.' },
      { en: 'Sex is a background risk factor, not a reversible trigger.', ar: 'الجنس عامل خطر خلفي، لا محفز قابل للعكس.' },
      { en: 'Family history raises vulnerability but is not itself correctable.', ar: 'تاريخ العائلة يرفع القابلية لكنه ليس قابلاً للتصحيح نفسه.' },
    ],
  },
  'q-L14-037-04': {
    vignette: { en: 'A ventilated patient who cannot speak is screened for delirium each shift.', ar: 'مريض مهوى لا يستطيع الكلام يُفحص للهذيان كل وردية.' },
    optionRationales: [
      { en: 'That scale measures consciousness depth, not delirium features.', ar: 'ذلك المقياس يقيس عمق الوعي، لا سمات الهذيان.' },
      { en: 'Correct — this tool is validated for non-verbal and ventilated ICU patients.', ar: 'صحيح — هذه الأداة موثقة لمرضى عناية مركزة غير ناطقين ومهوين.' },
      { en: 'A pain score measures pain intensity, although pain can trigger delirium.', ar: 'درجة الألم تقيس شدة الألم، وإن كان الألم قد يحفز الهذيان.' },
      { en: 'That scale predicts falls risk, not the presence of delirium.', ar: 'ذلك المقياس يتنبأ بخطر السقوط، لا بوجود الهذيان.' },
    ],
  },
  'q-L14-037-05': {
    vignette: { en: 'Screening a patient who cannot sustain attention during simple bedside tasks.', ar: 'فحص مريض لا يستطيع الحفاظ على الانتباه أثناء مهام بسيطة بجانب السرير.' },
    optionRationales: [
      { en: 'Agitation alone is neither necessary nor sufficient for delirium.', ar: 'الهياج وحده ليس ضرورياً ولا كافياً للهذيان.' },
      { en: 'Correct — inattention with acute fluctuation plus disorganised thinking or altered consciousness.', ar: 'صحيح — عدم انتباه مع تقلب حاد زائد تفكير غير منظم أو وعي متغير.' },
      { en: 'Fever may cause delirium but is not part of the screen definition.', ar: 'الحمى قد تسبب هذياناً لكنها ليست جزءاً من تعريف الفحص.' },
      { en: 'Family history is background risk, never a screening criterion.', ar: 'تاريخ العائلة خطر خلفي، أبداً ليس معيار فحص.' },
    ],
  },
  'q-L14-037-06': {
    vignette: { en: 'The ICU bundle for today includes daylight, mobilisation and family orientation.', ar: 'حزمة العناية المركزة لليوم تشمل ضوء النهار والتحريك وتوجيه العائلة.' },
    optionRationales: [
      { en: 'Sedation and immobility are leading causes of delirium, not prevention.', ar: 'التخدير والخمول سببان رئيسيان للهذيان، لا وقاية.' },
      { en: 'Correct — daylight, sleep hygiene, mobilisation and orientation prevent delirium.', ar: 'صحيح — ضوء النهار ونظافة النوم والتحريك والتوجيه تمنع الهذيان.' },
      { en: 'Family presence orients and calms; restricting it worsens delirium risk.', ar: 'حضور العائلة يوجه ويهدئ؛ وتقييده يسوء خطر الهذيان.' },
      { en: 'Removing sensory aids isolates the patient and precipitates confusion.', ar: 'إزالة معينات الحس تعزل المريض وتثير التشوش.' },
    ],
  },
  'q-L14-037-07': {
    vignette: { en: 'A newly delirious patient drug chart is reviewed line by line for culprits.', ar: 'تُراجع ورقة أدوية مريض هذياني جديد سطراً سطراً بحثاً عن مسببات.' },
    optionRationales: [
      { en: 'Correct — anticholinergic and sedative drugs commonly cause or worsen delirium.', ar: 'صحيح — أدوية مضادة للكولين ومخدرة تسبب الهذيان أو تسوؤه شائعاً.' },
      { en: 'Oxygen treats hypoxia, itself a delirium trigger when lacking.', ar: 'الأكسجين يعالج نقص الأكسجة، وهو نفسه محفز هذيان عند نقصه.' },
      { en: 'Isotonic fluids correct dehydration, another reversible delirium cause.', ar: 'سوائل متساوية التوتر تصحح الجفاف، سبب هذيان آخر قابل للعكس.' },
      { en: 'Stockings prevent clots and have no delirium-causing effect.', ar: 'الجوارب تمنع الجلطات وبلا أثر مسبب للهذيان.' },
    ],
  },
  'q-L14-037-08': {
    vignette: { en: 'A severely distressed delirious patient is pulling at lines despite cause treatment.', ar: 'مريض هذياني شديد الضيق يشد الخطوط رغم علاج السبب.' },
    optionRationales: [
      { en: 'Routine use for everyone exposes frail patients to harm without benefit.', ar: 'الاستخدام الروتيني للجميع يعرض الضعفاء لضرر دون فائدة.' },
      { en: 'Correct — reserved cautiously for severe distress or danger, never as routine.', ar: 'صحيح — محفوظة بحذر لضيق شديد أو خطر، أبداً لا كروتين.' },
      { en: 'They are not absolutely banned; severe danger can justify cautious use.', ar: 'ليست محظورة مطلقاً؛ فخطر شديد قد يبرر استخداماً حذراً.' },
      { en: 'Calming symptoms never substitutes for finding and treating the cause.', ar: 'تهدئة الأعراض أبداً لا تحل محل إيجاد السبب وعلاجه.' },
    ],
  },
  'q-L14-037-09': {
    vignette: { en: 'A hyperactive delirious patient climbs over the bed rails toward the floor.', ar: 'مريض هذياني مفرط النشاط يتسلق قضبان السرير نحو الأرض.' },
    optionRationales: [
      { en: 'Restraint first increases agitation, injury and delirium duration.', ar: 'التقييد أولاً يزيد الهياج والإصابة ومدة الهذيان.' },
      { en: 'Correct — close observation, low bed, padded rails and family are least restrictive.', ar: 'صحيح — مراقبة دقيقة وسرير منخفض وقضبان مبطنة وعائلة الأقل تقييداً.' },
      { en: 'Leaving the patient alone invites falls and line removal.', ar: 'ترك المريض وحده يدعو سقوطاً وإزالة خطوط.' },
      { en: 'Removing monitoring hides deterioration in a high-risk patient.', ar: 'إزالة المراقبة تخفي تدهوراً لدى مريض عالي الخطر.' },
    ],
  },
  'q-L14-037-10': {
    vignette: { en: 'A patient delirious for days remains ventilated far longer than expected.', ar: 'مريض هذياني لأيام يبقى مهوى أطول بكثير من المتوقع.' },
    optionRationales: [
      { en: 'Delirium is strongly linked to worse outcomes across intensive care.', ar: 'الهذيان مرتبط بقوة بنتائج أسوأ عبر العناية المركزة.' },
      { en: 'Correct — it prolongs ventilation and stay and increases mortality and cognitive decline.', ar: 'صحيح — يطيل التهوية والإقامة ويزيد الوفيات والتدهور المعرفي.' },
      { en: 'Effects extend far beyond mood to brain recovery and survival.', ar: 'الآثار تمتد أبعد بكثير من المزاج لتعافي الدماغ والبقاء.' },
      { en: 'Many patients have lasting cognitive problems after ICU delirium.', ar: 'مرضى كثيرون لديهم مشاكل معرفية دائمة بعد هذيان العناية المركزة.' },
    ],
  },
  'q-L14-037-11': {
    vignette: { en: 'A ventilated patient stares blankly and does not follow simple commands.', ar: 'مريض مهوى يحدق بفراغ ولا يتبع أوامر بسيطة.' },
    optionRationales: [
      { en: 'Calm appearance may be hypoactive delirium, not comfort at all.', ar: 'مظهر هادئ قد يكون هذياناً ناقص النشاط، لا راحة أبداً.' },
      { en: 'Correct — screen for hypoactive delirium and seek pain, retention or hypoxia.', ar: 'صحيح — افحص للهذيان ناقص النشاط وابحث عن ألم أو احتباس أو نقص أكسجة.' },
      { en: 'More sedation deepens delirium and delays recognition of its cause.', ar: 'تخدير إضافي يعمق الهذيان ويؤخر التعرف على سببه.' },
      { en: 'Documenting this as normal buries a treatable acute brain failure.', ar: 'توثيق هذا كطبيعي يدفن فشل دماغ حاداً قابلاً للعلاج.' },
    ],
  },
  'q-L14-037-12': {
    vignette: { en: 'Family members ask how they can help their delirious relative in ICU.', ar: 'أفراد عائلة يسألون كيف يساعدون قريبهم الهذياني في العناية المركزة.' },
    optionRationales: [
      { en: 'Arguing with delusional fears increases distress and agitation.', ar: 'الجدال مع مخاوف وهامية يزيد الضيق والهياج.' },
      { en: 'Correct — gentle reorientation and familiar objects reduce fear without confrontation.', ar: 'صحيح — إعادة توجيه لطيفة وأشياء مألوفة تقلل الخوف دون مواجهة.' },
      { en: 'Silence wastes the orienting power of a familiar voice.', ar: 'الصمت يهدر قوة توجيه صوت مألوف.' },
      { en: 'Darkness removes orientation cues and worsens confusion, especially at night.', ar: 'الظلام يزيل إشارات التوجيه ويسوء التشوش، خاصة ليلاً.' },
    ],
  },
  // quiz-NV-L14-038 — Sedation and Analgesia in Critical Care
  'q-L14-038-01': {
    vignette: { en: 'A ventilated patient kept deeply sedated for days is weak and slow to wean.', ar: 'مريض مهوى أُبقي مخدراً بعمق لأيام ضعيف وبطيء الفطام.' },
    optionRationales: [
      { en: 'Cost is real but is not the clinical reason deep sedation is avoided.', ar: 'التكلفة حقيقية لكنها ليست السبب السريري لتجنب التخدير العميق.' },
      { en: 'Correct — deep sedation prolongs ventilation, delirium, weakness and hospital stay.', ar: 'صحيح — التخدير العميق يطيل التهوية والهذيان والضعف وإقامة المستشفى.' },
      { en: 'Outcomes worsen with deep sedation; lighter levels recover faster.', ar: 'النتائج تسوء مع التخدير العميق؛ والمستويات الأخف تتعافى أسرع.' },
      { en: 'Sedation is not analgesia and does not reliably prevent pain.', ar: 'التخدير ليس تسكيناً ولا يمنع الألم بموثوقية.' },
    ],
  },
  'q-L14-038-02': {
    vignette: { en: 'The sedation target on the chart is reviewed during the morning ward round.', ar: 'يُراجع هدف التخدير على المخطط أثناء جولة الجناح الصباحية.' },
    optionRationales: [
      { en: 'Unresponsiveness is deep sedation with its delirium and weakness harms.', ar: 'عدم الاستجابة تخدير عميق بأضراره من هذيان وضعف.' },
      { en: 'Correct — calm, comfortable, rousable and interactive allows assessment and earlier weaning.', ar: 'صحيح — هادئ مرتاح قابل للإيقاظ ومتفاعل يسمح بالتقييم وفطام أبكر.' },
      { en: 'Full wakefulness with distress means pain or anxiety is untreated.', ar: 'يقظة كاملة مع ضيق تعني ألماً أو قلقاً غير معالج.' },
      { en: 'Absent reflexes indicate anaesthetic depth far beyond ICU sedation targets.', ar: 'غياب المنعكسات يشير لعمق تخدير أبعد بكثير من أهداف تخدير العناية المركزة.' },
    ],
  },
  'q-L14-038-03': {
    vignette: { en: 'An ICU patient pulls at tubes, grimacing whenever moved in the bed.', ar: 'مريض عناية مركزة يشد الأنابيب عابساً كلما حُرك في السرير.' },
    optionRationales: [
      { en: 'Correct — pain is the commonest agitation cause; treat it before sedating.', ar: 'صحيح — الألم أشيع سبب هياج؛ عالجه قبل التخدير.' },
      { en: 'Boredom exists in ICU but rarely drives acute agitation like this.', ar: 'الملل موجود بالعناية المركزة لكنه نادراً ما يدفع هياجاً حاداً كهذا.' },
      { en: 'Hunger is uncomfortable but is not the leading agitation cause.', ar: 'الجوع غير مريح لكنه ليس سبب الهياج الرئيسي.' },
      { en: 'Noise disturbs sleep, yet unrelieved pain drives most agitation.', ar: 'الضوضاء تزعج النوم، لكن ألماً غير مسكن يدفع معظم الهياج.' },
    ],
  },
  'q-L14-038-04': {
    vignette: { en: 'Sedation level is scored and charted against the prescribed target each shift.', ar: 'يُسجل مستوى التخدير ويُخطط مقابل الهدف الموصوف كل وردية.' },
    optionRationales: [
      { en: 'Correct — this validated scale links agitation and sedation to an actionable target.', ar: 'صحيح — هذا المقياس الموثق يربط الهياج والتخدير بهدف قابل للتنفيذ.' },
      { en: 'That scale predicts falls, not depth of sedation or agitation.', ar: 'ذلك المقياس يتنبأ بالسقوط، لا بعمق التخدير أو الهياج.' },
      { en: 'That scale grades pressure injury risk from immobility and moisture.', ar: 'ذلك المقياس يدرج خطر إصابة ضغط من خمول ورطوبة.' },
      { en: 'That outcome scale grades recovery after brain injury, not sedation.', ar: 'مقياس النتيجة ذاك يدرج التعافي بعد إصابة دماغ، لا التخدير.' },
    ],
  },
  'q-L14-038-05': {
    vignette: { en: 'A prolonged high-rate propofol infusion is reviewed with gases and triglycerides.', ar: 'تسريب بروبوفول مطول عالي المعدل يُراجع مع غازات ودهون ثلاثية.' },
    optionRationales: [
      { en: 'Correct — propofol infusion syndrome brings acidosis, rhabdomyolysis and cardiac failure.', ar: 'صحيح — متلازمة تسريب البروبوفول تجلب حماضاً وتكسر عضلات وفشل قلب.' },
      { en: 'High calcium is not the recognised danger of prolonged propofol.', ar: 'الكالسيوم العالي ليس خطر البروبوفول المطول المعروف.' },
      { en: 'Prolonged deep sedation causes weakness, never improved muscle strength.', ar: 'تخدير عميق مطول يسبب ضعفاً، أبداً لا قوة عضلات محسنة.' },
      { en: 'Propofol more often lowers blood pressure than raises it.', ar: 'البروبوفول يخفض ضغط الدم غالباً أكثر مما يرفعه.' },
    ],
  },
  'q-L14-038-06': {
    vignette: { en: 'Days after stopping midazolam a patient with renal impairment still will not wake.', ar: 'بعد أيام من إيقاف الميدازولام مريض بقصور كلوي ما زال لا يستيقظ.' },
    optionRationales: [
      { en: 'Correct — accumulation, especially in renal impairment, prolongs delirium and delays waking.', ar: 'صحيح — التراكم، خاصة في قصور الكلى، يطيل الهذيان ويؤخر الاستيقاظ.' },
      { en: 'It is a potent sedative; lack of effect is not its problem.', ar: 'هو مخدر قوي؛ وغياب المفعول ليس مشكلته.' },
      { en: 'Blood pressure effects are not why prolonged use is avoided.', ar: 'آثار ضغط الدم ليست سبب تجنب الاستخدام المطول.' },
      { en: 'It is routinely given intravenously in intensive care practice.', ar: 'يُعطى روتينياً وريدياً في ممارسة العناية المركزة.' },
    ],
  },
  'q-L14-038-07': {
    vignette: { en: 'A patient on this infusion opens eyes, cooperates, then drifts back to sleep.', ar: 'مريض على هذا التسريب يفتح عينيه ويتعاون ثم يعود للنوم.' },
    optionRationales: [
      { en: 'Deep anaesthesia is not achievable or intended with this agent.', ar: 'تخدير عميق غير قابل للتحقيق أو مقصود بهذا العامل.' },
      { en: 'Correct — cooperative, rousable sedation with less respiratory depression is its value.', ar: 'صحيح — تخدير متعاون قابل للإيقاظ مع تثبيط تنفس أقل هو قيمته.' },
      { en: 'Paralysis requires neuromuscular blockers, a different drug class entirely.', ar: 'الشلل يحتاج حاصرات عصبية عضلية، فئة دواء مختلفة تماماً.' },
      { en: 'Analgesia is modest; pain still needs its own treatment plan.', ar: 'التسكين متواضع؛ والألم ما زال يحتاج خطة علاجه الخاصة.' },
    ],
  },
  'q-L14-038-08': {
    vignette: { en: 'Sedation is paused each morning and the patient is assessed while waking.', ar: 'يُوقف التخدير كل صباح ويُقيّم المريض أثناء الاستيقاظ.' },
    optionRationales: [
      { en: 'Documentation usually increases around awakening assessments, not decreases.', ar: 'التوثيق يزيد عادة حول تقييمات الاستيقاظ، لا ينقص.' },
      { en: 'Correct — waking reveals neurological status and readiness to wean from ventilation.', ar: 'صحيح — الاستيقاظ يكشف الحالة العصبية والجاهزية للفطام من التهوية.' },
      { en: 'Awake patients participate in physiotherapy rather than avoiding it.', ar: 'مرضى مستيقظون يشاركون في العلاج الطبيعي بدل تجنبه.' },
      { en: 'Analgesia continues during interruption; pain control is not stopped.', ar: 'التسكين يستمر أثناء الإيقاف؛ وضبط الألم لا يتوقف.' },
    ],
  },
  'q-L14-038-09': {
    vignette: { en: 'Sedation interruption is considered for several ventilated patients on the round.', ar: 'يُنظر في إيقاف التخدير لعدة مرضى مهوين في الجولة.' },
    optionRationales: [
      { en: 'Correct — waking can raise intracranial pressure dangerously when compliance is poor.', ar: 'صحيح — الاستيقاظ قد يرفع الضغط داخل الجمجمة بخطر عند ضعف المطاوعة.' },
      { en: 'A calm patient is exactly who tolerates interruption well.', ar: 'مريض هادئ هو تحديداً من يتحمل الإيقاف جيداً.' },
      { en: 'Patients being weaned benefit most from daily awakening trials.', ar: 'مرضى يُفطمون يستفيدون أكثر من تجارب استيقاظ يومية.' },
      { en: 'A peripheral line has no bearing on sedation interruption safety.', ar: 'خط طرفي بلا علاقة بسلامة إيقاف التخدير.' },
    ],
  },
  'q-L14-038-10': {
    vignette: { en: 'An opioid infusion runs while the nurse charts breathing and rousability hourly.', ar: 'تسريب أفيوني يجري بينما تخطط الممرضة التنفس والقابلية للإيقاظ كل ساعة.' },
    optionRationales: [
      { en: 'Correct — falling respiratory rate with rising sedation signals opioid respiratory depression.', ar: 'صحيح — معدل تنفس متناقص مع تخدير صاعد يشير لتثبيط تنفس أفيوني.' },
      { en: 'Urine colour does not detect opioid-induced hypoventilation.', ar: 'لون البول لا يكشف نقص تهوية محدثاً بالأفيون.' },
      { en: 'Pupil colour is not a physiological observation in opioid monitoring.', ar: 'لون الحدقة ليس ملاحظة فسيولوجية في مراقبة الأفيون.' },
      { en: 'Skin turgor assesses hydration, not opioid effect on breathing.', ar: 'مرونة الجلد تقيّم الإماهة، لا أثر الأفيون على التنفس.' },
    ],
  },
  'q-L14-038-11': {
    vignette: { en: 'An agitated patient scores severe pain and cannot settle in the bed.', ar: 'مريض هائج يسجل ألماً شديداً ولا يستطيع الاستقرار في السرير.' },
    optionRationales: [
      { en: 'Sedating untreated pain is chemical restraint and masks the cause.', ar: 'تخدير ألم غير معالج تقييد كيميائي ويخفي السبب.' },
      { en: 'Correct — treat pain first, reassess, then look for other agitation causes.', ar: 'صحيح — عالج الألم أولاً وأعد التقييم ثم ابحث عن أسباب هياج أخرى.' },
      { en: 'Restraints on a patient in severe pain increase injury and distress.', ar: 'قيود على مريض بألم شديد تزيد الإصابة والضيق.' },
      { en: 'Ignoring a severe pain score abandons both comfort and safety.', ar: 'تجاهل درجة ألم شديدة يتخلى عن الراحة والسلامة معاً.' },
    ],
  },
  'q-L14-038-12': {
    vignette: { en: 'The weaning plan pairs lighter sedation with daily breathing trials on the unit.', ar: 'خطة الفطام تقرن تخديراً أخف بتجارب تنفس يومية في الوحدة.' },
    optionRationales: [
      { en: 'Continuous deep sedation is the practice that prolongs ventilation most.', ar: 'تخدير عميق متواصل هو الممارسة التي تطيل التهوية أكثر.' },
      { en: 'Correct — light sedation with awakening and breathing trials shortens ventilation.', ar: 'صحيح — تخدير خفيف مع استيقاظ وتجارب تنفس يقصر التهوية.' },
      { en: 'Paralysis prevents breathing effort and delays weaning assessment.', ar: 'الشلل يمنع جهد التنفس ويؤخر تقييم الفطام.' },
      { en: 'Bed rest deconditions respiratory muscles needed for weaning.', ar: 'راحة السرير تضعف عضلات تنفس لازمة للفطام.' },
    ],
  },
};
