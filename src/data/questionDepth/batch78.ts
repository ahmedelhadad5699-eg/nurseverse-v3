/**
 * Phase 78 question depth, batch 78 — quiz-NV-L09-018 (Acute Liver
 * Failure: Recognition and Nursing Care), quiz-NV-L09-019 (Gallbladder
 * Disease: Cholecystitis and Cholelithiasis), quiz-NV-L09-020
 * (Pancreatitis: Acute Pancreatitis Assessment and Care), quiz-NV-L09-021
 * (Chronic Pancreatitis and Pancreatic Cancer Basics), quiz-NV-L09-022
 * (Fractures: Types, Assessment and Emergency Care) and quiz-NV-L09-023
 * (Fracture Care: Casts, Traction and External Fixation).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH78_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L09-018 — Acute Liver Failure: Recognition and Nursing Care
  'q-L09-018-01': {
    vignette: { en: 'An overdose history emerges as liver enzymes climb steeply.', ar: 'تاريخ جرعة زائدة يظهر بينما إنزيمات كبد ترتفع بشدة.' },
    optionRationales: [
      { en: 'Vitamin C overdose rarely injures hepatocytes to failure.', ar: 'جرعة فيتامين ج زائدة نادراً تصيب خلايا كبد لفشل.' },
      { en: 'Iron overdose harms gut and organs, not classic liver failure cause.', ar: 'جرعة حديد زائدة تضر أمعاء وأعضاء، لا سبب فشل كبد كلاسيكي.' },
      { en: 'Correct — paracetamol overdose metabolites directly injure hepatocytes causing acute failure.', ar: 'صحيح — مستقلبات باراسيتامول زائد تصيب خلايا كبد مباشرة مسببة فشلاً حاداً.' },
      { en: 'Insulin overdose causes hypoglycaemia, not hepatocellular necrosis.', ar: 'جرعة أنسولين زائدة تسبب نقص سكر، لا تنخر خلايا كبد.' },
    ],
  },
  'q-L09-018-02': {
    vignette: { en: 'An antidote infusion is prepared after paracetamol overdose presentation.', ar: 'تسريب ترياق يُجهز بعد عرض جرعة باراسيتامول زائدة.' },
    optionRationales: [
      { en: 'Naloxone reverses opioids, not paracetamol toxic metabolites.', ar: 'نالوكسون يعكس أفيونات، لا مستقلبات باراسيتامول سامة أبداً.' },
      { en: 'Flumazenil reverses benzodiazepines, with seizure risk in overdose.', ar: 'فلومازينيل يعكس بنزوديازيبينات، مع خطر نوبات بجرعة زائدة.' },
      { en: 'Atropine treats bradycardia and organophosphate poisoning instead.', ar: 'أتروبين يعالج بطء قلب وتسمم فوسفات عضوي بدلاً.' },
      { en: 'Correct — N-acetylcysteine replenishes glutathione, neutralising toxic paracetamol metabolites.', ar: 'صحيح — أسيتيل سيستئين يجدد غلوتاثيون، محيداً مستقلبات باراسيتامول سامة.' },
    ],
  },
  'q-L09-018-03': {
    vignette: { en: 'Coagulation results worsen in a patient without prior cirrhosis.', ar: 'نتائج تخثر تسوء لدى مريض دون تليف سابق.' },
    optionRationales: [
      { en: 'Correct — raised INR shows clotting factors falling as liver synthesis fails.', ar: 'صحيح — ارتفاع زمن بروثرومبين يظهر عوامل تخثر تنخفض بفشل تركيب كبد.' },
      { en: 'Low CRP means less inflammation, not synthetic liver failure.', ar: 'انخفاض بروتين تفاعلي يعني التهاباً أقل، لا فشل تركيب كبد.' },
      { en: 'Glycated haemoglobin tracks glucose, not clotting factor production.', ar: 'هيموغلوبين سكري يتتبع غلوكوزاً، لا إنتاج عوامل تخثر.' },
      { en: 'High sodium reflects water balance, not liver synthetic function.', ar: 'صوديوم عالٍ يعكس توازن ماء، لا وظيفة تركيب كبد.' },
    ],
  },
  'q-L09-018-04': {
    vignette: { en: 'Bed positioning is adjusted for suspected raised intracranial pressure.', ar: 'وضع سرير يُعدل لاشتباه ارتفاع ضغط داخل جمجمة.' },
    optionRationales: [
      { en: 'Lying flat impedes cerebral venous drainage and raises pressure.', ar: 'استلقاء مسطح يعيق تصريفاً وريدياً دماغياً ويرفع ضغطاً.' },
      { en: 'Correct — modest head elevation promotes cerebral venous drainage, lowering intracranial pressure.', ar: 'صحيح — رفع رأس معتدل يعزز تصريفاً وريدياً دماغياً، خافضاً ضغط جمجمة.' },
      { en: 'Sitting fully upright risks hypotension and reduced cerebral perfusion.', ar: 'جلوس منتصب كلياً يخاطر بانخفاض ضغط ونقص تروية دماغية.' },
      { en: 'Head-down tilt worsens cerebral oedema and intracranial pressure.', ar: 'إمالة رأس لأسفل تفاقم وذمة دماغية وضغط جمجمة.' },
    ],
  },
  'q-L09-018-05': {
    vignette: { en: 'Hourly observations include a metabolic check in acute liver failure.', ar: 'ملاحظات ساعية تشمل فحصاً استقلابياً بفشل كبد حاد.' },
    optionRationales: [
      { en: 'Weight changes slowly and misses hourly metabolic danger.', ar: 'وزن يتغير ببطء ويفوت خطراً استقلابياً ساعياً خطيراً.' },
      { en: 'Height is static and irrelevant to liver failure monitoring.', ar: 'طول ثابت ولا علاقة له بمراقبة فشل كبد.' },
      { en: 'Correct — failing liver cannot produce glucose, so hypoglycaemia needs hourly checks.', ar: 'صحيح — كبد فاشل لا ينتج غلوكوزاً، فنقص سكر يحتاج فحوصاً ساعية.' },
      { en: 'Room temperature comforts staff, not patient metabolic safety.', ar: 'حرارة غرفة تريح طاقماً، لا سلامة استقلاب مريض.' },
    ],
  },
  'q-L09-018-06': {
    vignette: { en: 'Vital signs shift ominously as cerebral oedema is suspected.', ar: 'علامات حيوية تتحول منذرة باشتباه وذمة دماغية خطيرة.' },
    optionRationales: [
      { en: 'Hypotension with tachycardia suggests shock, not Cushing response.', ar: 'انخفاض ضغط مع تسارع قلب يوحي بصدمة، لا استجابة كوشينغ.' },
      { en: 'Fever alone points to infection rather than raised pressure.', ar: 'حمى وحدها تشير لعدوى لا لارتفاع ضغط جمجمة.' },
      { en: 'A rash gives no information about intracranial pressure.', ar: 'طفح لا يعطي معلومات عن ضغط داخل جمجمة.' },
      { en: 'Correct — hypertension with bradycardia is Cushing response to raised intracranial pressure.', ar: 'صحيح — ارتفاع ضغط مع بطء قلب استجابة كوشينغ لضغط جمجمة مرتفع.' },
    ],
  },
  'q-L09-018-07': {
    vignette: { en: 'Prescribing review protects neurological monitoring in acute liver failure.', ar: 'مراجعة وصف تحمي مراقبة عصبية بفشل كبد حاد.' },
    optionRationales: [
      { en: 'Correct — sedatives mask neurological decline and worsen hepatic encephalopathy.', ar: 'صحيح — مهدئات تخفي تدهوراً عصبياً وتفاقم اعتلالاً دماغياً كبدياً.' },
      { en: 'Dextrose treats hypoglycaemia that failing liver cannot prevent.', ar: 'دكستروز يعالج نقص سكر لا يمنعه كبد فاشل.' },
      { en: 'N-acetylcysteine is antidote therapy, not a medicine to avoid.', ar: 'أسيتيل سيستئين علاج ترياق، لا دواء يُتجنب أبداً.' },
      { en: 'Indicated antibiotics treat infection precipitating further deterioration.', ar: 'مضادات حيوية مستطبة تعالج عدوى تحفز تدهوراً إضافياً.' },
    ],
  },
  'q-L09-018-08': {
    vignette: { en: 'Urine output vanishes as acute liver failure progresses rapidly.', ar: 'إخراج بول يختفي بينما فشل كبد حاد يتقدم بسرعة.' },
    optionRationales: [
      { en: 'Gout inflames joints and never needs renal replacement therapy.', ar: 'نقرس يلهب مفاصل ولا يحتاج علاج استبدال كلوي أبداً.' },
      { en: 'Correct — acute kidney injury in liver failure may require renal support.', ar: 'صحيح — إصابة كلى حادة بفشل كبد قد تتطلب دعماً كلوياً.' },
      { en: 'Asthma needs bronchodilators, not renal replacement therapy.', ar: 'ربو يحتاج موسعات قصبات، لا علاج استبدال كلوي.' },
      { en: 'Eczema is skin inflammation unrelated to renal support.', ar: 'إكزيما التهاب جلد دون علاقة بدعم كلوي أبداً.' },
    ],
  },
  'q-L09-018-09': {
    vignette: { en: 'Serial lactate results guide prognosis discussions with a transplant centre.', ar: 'نتائج لاكتات متسلسلة توجه مناقشات إنذار مع مركز زرع.' },
    optionRationales: [
      { en: 'Glucose is measured directly, not inferred from lactate.', ar: 'غلوكوز يُقاس مباشرة، لا يُستنتج من لاكتات أبداً.' },
      { en: 'Sodium comes from electrolytes, not lactate monitoring.', ar: 'صوديوم من شوارد، لا من مراقبة لاكتات أبداً.' },
      { en: 'Correct — raised lactate marks tissue hypoperfusion, severity and worse prognosis.', ar: 'صحيح — لاكتات مرتفعة علامة نقص تروية نسيج وشدة وإنذار أسوأ.' },
      { en: 'Weight is weighed on scales, unrelated to lactate.', ar: 'وزن يُوزن بميزان، دون علاقة بلاكتات أبداً.' },
    ],
  },
  'q-L09-018-10': {
    vignette: { en: 'Drowsiness deepens and pupils become unequal in liver failure.', ar: 'نعاس يعمق وحدقتان تصبحان غير متساويتين بفشل كبد.' },
    optionRationales: [
      { en: 'A sedative masks cerebral oedema signs and depresses airway.', ar: 'مهدئ يخفي علامات وذمة دماغية ويكبت مجرى هواء.' },
      { en: 'Observation alone allows herniation from raised pressure to progress.', ar: 'مراقبة وحدها تتيح انفتاقاً من ضغط مرتفع يتقدم.' },
      { en: 'Oral fluid risks aspiration with falling consciousness level.', ar: 'سائل فموي يخاطر باستنشاق مع انخفاض مستوى وعي.' },
      { en: 'Correct — escalate urgently for raised intracranial pressure and cerebral oedema.', ar: 'صحيح — صعد عاجلاً لضغط جمجمة مرتفع ووذمة دماغية.' },
    ],
  },
  'q-L09-018-11': {
    vignette: { en: 'A glucose reading returns dangerously low in acute liver failure.', ar: 'قراءة غلوكوز تعود منخفضة بخطورة بفشل كبد حاد.' },
    optionRationales: [
      { en: 'Correct — give intravenous glucose per protocol and recheck promptly afterwards.', ar: 'صحيح — أعط غلوكوزاً وريدياً حسب بروتوكول وأعد فحصاً سريعاً بعده.' },
      { en: 'Insulin would drive glucose lower and risk coma.', ar: 'أنسولين يقود غلوكوزاً أخفض ويخاطر بغيبوبة خطيرة.' },
      { en: 'Oral tea is unreliable and unsafe with encephalopathy risk.', ar: 'شاي فموي غير موثوق وغير آمن مع خطر اعتلال.' },
      { en: 'Ignoring hypoglycaemia risks seizures and brain injury.', ar: 'تجاهل نقص سكر يخاطر بنوبات وإصابة دماغ.' },
    ],
  },
  'q-L09-018-12': {
    vignette: { en: 'Referral timing is debated as acute liver failure is suspected.', ar: 'توقيت إحالة يُناقش باشتباه فشل كبد حاد.' },
    optionRationales: [
      { en: 'After discharge is far too late for transplant assessment.', ar: 'بعد خروج متأخر جداً لتقييم زرع كبد.' },
      { en: 'Correct — contact transplant centre early because deterioration can be rapid.', ar: 'صحيح — اتصل بمركز زرع مبكراً لأن تدهوراً قد يكون سريعاً.' },
      { en: 'Never contacting centre denies potentially life-saving transplantation.', ar: 'عدم اتصال أبداً يحرم زرعاً منقذاً حياة محتملاً.' },
      { en: 'Waiting a month misses the window for listing decisions.', ar: 'انتظار شهر يفوت نافذة قرارات إدراج زرع.' },
    ],
  },
  // quiz-NV-L09-019 — Gallbladder Disease: Cholecystitis and Cholelithiasis
  'q-L09-019-01': {
    vignette: { en: 'Right upper abdominal pain strikes after a fried evening meal.', ar: 'ألم بطن علوي أيمن يضرب بعد وجبة مسائية مقلية.' },
    optionRationales: [
      { en: 'Exercise does not contract gallbladder against an obstructing stone.', ar: 'تمرين لا يقبض مرارة ضد حصاة مسدة أبداً.' },
      { en: 'Sleep usually eases biliary colic rather than triggering it.', ar: 'نوم يخفف مغصاً صفراوياً عادة لا يحفزه أبداً.' },
      { en: 'Cold drinks lack fat stimulus for gallbladder contraction.', ar: 'مشروبات باردة تفتقد محفز دهون لقبض مرارة.' },
      { en: 'Correct — fatty meals trigger gallbladder contraction against a stone, causing colic.', ar: 'صحيح — وجبات دهنية تحفز قبض مرارة ضد حصاة، مسببة مغصاً.' },
    ],
  },
  'q-L09-019-02': {
    vignette: { en: 'Imaging is requested for suspected gallstones in clinic.', ar: 'تصوير يُطلب لاشتباه حصوات مرارة في عيادة.' },
    optionRationales: [
      { en: 'Correct — ultrasound is sensitive, safe and first-line for gallstones.', ar: 'صحيح — موجات فوق صوتية حساسة وآمنة وخط أول لحصوات مرارة.' },
      { en: 'Chest imaging cannot visualise gallbladder stones usefully.', ar: 'تصوير صدر لا يظهر حصوات مرارة بفائدة أبداً.' },
      { en: 'An ECG traces heart rhythm, not gallbladder contents.', ar: 'تخطيط قلب يتتبع نظم قلب، لا محتويات مرارة.' },
      { en: 'Bone scan images skeleton, missing gallstones entirely.', ar: 'مسح عظام يصور هيكلاً، مفوتاً حصوات مرارة كلياً.' },
    ],
  },
  'q-L09-019-03': {
    vignette: { en: 'Inspiration stops abruptly during right upper quadrant palpation.', ar: 'شهيق يتوقف فجأة أثناء جس ربع بطن علوي أيمن.' },
    optionRationales: [
      { en: 'Appendicitis tenderness sits in right iliac fossa instead.', ar: 'إيلام زائدة بالحفرة الحرقفية اليمنى بدلاً من ذلك.' },
      { en: 'Correct — positive Murphy sign with inspiratory arrest indicates cholecystitis.', ar: 'صحيح — علامة مورفي إيجابية بتوقف شهيق تشير لالتهاب مرارة.' },
      { en: 'Gastritis causes epigastric burning without Murphy sign.', ar: 'التهاب معدة يسبب حرقة شرسوفية دون علامة مورفي.' },
      { en: 'A hernia presents as lump, not inspiratory arrest.', ar: 'فتق يظهر ككتلة، لا كتوقف شهيق أبداً.' },
    ],
  },
  'q-L09-019-04': {
    vignette: { en: 'Recurrent biliary colic prompts discussion of definitive treatment.', ar: 'مغص صفراوي متكرر يحفز مناقشة علاج نهائي حاسم.' },
    optionRationales: [
      { en: 'Antacids neutralise acid but leave stones and gallbladder behind.', ar: 'مضادات حموضة تحيد حمضاً لكن تترك حصوات ومرارة.' },
      { en: 'Diet alone cannot remove stones already causing symptoms.', ar: 'حمية وحدها لا تزيل حصوات تسبب أعراضاً أصلاً.' },
      { en: 'Correct — cholecystectomy removes gallbladder source and prevents stone recurrence.', ar: 'صحيح — استئصال مرارة يزيل مصدرها ويمنع انتكاس حصوات.' },
      { en: 'Steroids do not dissolve gallstones or prevent colic.', ar: 'ستيرويدات لا تذيب حصوات مرارة ولا تمنع مغصاً.' },
    ],
  },
  'q-L09-019-05': {
    vignette: { en: 'Pain, fever and yellowing eyes arrive together in emergency.', ar: 'ألم وحمى واصفرار عينين يصلان معاً بطوارئ.' },
    optionRationales: [
      { en: 'Cough fever rash suggests viral illness, not cholangitis triad.', ar: 'سعال حمى طفح يوحي بمرض فيروسي، لا ثلاثية التهاب قناة.' },
      { en: 'Chest pain dyspnoea sweating points toward cardiac ischaemia instead.', ar: 'ألم صدر ضيق نفس تعرق يشير لإقفار قلبي بدلاً.' },
      { en: 'Headache vomiting rash raises meningitis concern, not biliary sepsis.', ar: 'صداع قيء طفح يثير قلق سحايا، لا إنتاناً صفراوياً.' },
      { en: 'Correct — pain fever jaundice is Charcot triad of ascending cholangitis.', ar: 'صحيح — ألم حمى يرقان ثلاثية شاركو لالتهاب قناة صاعد.' },
    ],
  },
  'q-L09-019-06': {
    vignette: { en: 'A common bile duct stone needs endoscopic removal planned.', ar: 'حصاة قناة صفراء مشتركة تحتاج إزالة منظارية مخططة.' },
    optionRationales: [
      { en: 'Correct — ERCP reaches bile duct endoscopically and extracts obstructing stones.', ar: 'صحيح — منظار قنوات يصل قناة صفراء ويستخرج حصوات مسدة.' },
      { en: 'Chest imaging cannot extract bile duct stones.', ar: 'تصوير صدر لا يستخرج حصوات قناة صفراء أبداً.' },
      { en: 'An ECG only records cardiac electrical activity.', ar: 'تخطيط قلب يسجل نشاطاً كهربائياً قلبياً فقط أبداً.' },
      { en: 'Head imaging examines brain, not bile duct obstruction.', ar: 'تصوير رأس يفحص دماغاً، لا انسداد قناة صفراء.' },
    ],
  },
  'q-L09-019-07': {
    vignette: { en: 'Bathroom changes follow gallstone pain with deepening jaundice.', ar: 'تغيرات حمام تتبع ألم حصوات مع يرقان يعمق.' },
    optionRationales: [
      { en: 'Gastritis does not block bilirubin reaching the gut.', ar: 'التهاب معدة لا يحجب بيليروبين يصل أمعاء.' },
      { en: 'Correct — bile duct obstruction prevents pigment excretion, paling stool darkening urine.', ar: 'صحيح — انسداد قناة صفراء يمنع إخراج صبغة، مشحباً برازاً ومغمقاً بولاً.' },
      { en: 'Dehydration darkens urine but stool keeps normal pigment.', ar: 'جفاف يغمق بولاً لكن براز يحتفظ بصبغة طبيعية.' },
      { en: 'Anaemia pales skin, not stool through lost bile pigment.', ar: 'فقر دم يشحب جلداً، لا برازاً بفقد صبغة صفراء.' },
    ],
  },
  'q-L09-019-08': {
    vignette: { en: 'Shoulder-tip ache follows laparoscopic gallbladder surgery next morning.', ar: 'وجع طرف كتف يتبع جراحة مرارة منظارية صباحاً تالياً.' },
    optionRationales: [
      { en: 'Myocardial infarction pain differs and needs exclusion if suspicious.', ar: 'ألم احتشاء عضلة قلب يختلف ويحتاج استبعاداً إن اشتبه.' },
      { en: 'Infection brings fever and wound signs, not isolated shoulder ache.', ar: 'عدوى تجلب حمى وعلامات جرح، لا وجع كتف معزولاً.' },
      { en: 'Correct — retained gas irritates diaphragm, referring pain to shoulder tip.', ar: 'صحيح — غاز محتبس يهيج حجاباً حاجزاً، محيلاً ألماً لطرف كتف.' },
      { en: 'A retained stone causes jaundice or colic, not shoulder pain.', ar: 'حصاة محتبسة تسبب يرقاناً أو مغصاً، لا ألم كتف.' },
    ],
  },
  'q-L09-019-09': {
    vignette: { en: 'Risk counselling separates fixed traits from changeable gallstone factors.', ar: 'مشورة خطر تفصل صفات ثابتة عن عوامل حصوات قابلة تغيير.' },
    optionRationales: [
      { en: 'Age cannot be modified despite raising gallstone risk.', ar: 'عمر لا يُعدل رغم رفعه خطر حصوات مرارة.' },
      { en: 'Sex influences risk but is not modifiable factor.', ar: 'جنس يؤثر بخطر لكنه ليس عاملاً قابلاً تعديلاً.' },
      { en: 'Family history is inherited and cannot be changed.', ar: 'تاريخ عائلي موروث ولا يمكن تغييره أبداً.' },
      { en: 'Correct — obesity is modifiable; weight loss decreases gallstone formation risk.', ar: 'صحيح — سمنة قابلة تعديل؛ فقدان وزن يقلل خطر تكون حصوات.' },
    ],
  },
  'q-L09-019-10': {
    vignette: { en: 'Fever jaundice and falling blood pressure complicate cholecystitis.', ar: 'حمى يرقان وضغط دم هابط يعقدان التهاب مرارة.' },
    optionRationales: [
      { en: 'Correct — escalate for cholangitis and sepsis needing urgent biliary drainage.', ar: 'صحيح — صعد لالتهاب قناة وإنتان يحتاجان تصريفاً صفراوياً عاجلاً.' },
      { en: 'Oral diet delays resuscitation and endangers septic patient.', ar: 'حمية فموية تؤخر إنعاشاً وتعرض مريض إنتان لخطر.' },
      { en: 'Observation lets biliary sepsis progress to shock.', ar: 'مراقبة تترك إنتاناً صفراوياً يتقدم لصدمة خطيرة.' },
      { en: 'Discharge abandons a biliary emergency needing drainage.', ar: 'خروج يتخلى عن طارئ صفراوي يحتاج تصريفاً عاجلاً.' },
    ],
  },
  'q-L09-019-11': {
    vignette: { en: 'Bile appears in a drain with rising abdominal pain postoperatively.', ar: 'صفراء تظهر بمصرف مع ألم بطن صاعد بعد جراحة.' },
    optionRationales: [
      { en: 'Increasing pain with bile drainage is never simply normal.', ar: 'ألم متزايد مع تصريف صفراء ليس طبيعياً ببساطة أبداً.' },
      { en: 'Correct — bile leak needs urgent imaging and surgical review.', ar: 'صحيح — تسرب صفراء يحتاج تصويراً عاجلاً ومراجعة جراحية.' },
      { en: 'Retained gas causes shoulder ache, not bile-filled drain.', ar: 'غاز محتبس يسبب وجع كتف، لا مصرفاً مملوء صفراء.' },
      { en: 'Constipation does not put bile into surgical drain.', ar: 'إمساك لا يضع صفراء بمصرف جراحي أبداً.' },
    ],
  },
  'q-L09-019-12': {
    vignette: { en: 'Rapid dieting raises gallstone worries during weight-loss counselling.', ar: 'حمية سريعة تثير قلق حصوات أثناء مشورة فقدان وزن.' },
    optionRationales: [
      { en: 'Crash dieting saturates bile cholesterol and promotes stones.', ar: 'حمية قاسية تشبع كوليسترول صفراء وتعزز حصوات مرارة.' },
      { en: 'Avoiding all food causes malnutrition and gallbladder stasis.', ar: 'تجنب كل طعام يسبب سوء تغذية وركود مرارة.' },
      { en: 'Correct — gradual weight loss lowers gallstone risk compared with rapid loss.', ar: 'صحيح — فقدان وزن تدريجي يخفض خطر حصوات مقارنة بفقد سريع.' },
      { en: 'Fat-only eating provokes colic and worsens metabolic health.', ar: 'أكل دهون فقط يحفز مغصاً ويفاقم صحة استقلابية.' },
    ],
  },
  // quiz-NV-L09-020 — Pancreatitis: Acute Pancreatitis Assessment and Care
  'q-L09-020-01': {
    vignette: { en: 'Severe epigastric pain radiates through to a patient back.', ar: 'ألم شرسوفي شديد يشع عبر ظهر مريض.' },
    optionRationales: [
      { en: 'Correct — gallstones and alcohol cause most acute pancreatitis cases worldwide.', ar: 'صحيح — حصوات مرارة وكحول يسببان معظم حالات التهاب بنكرياس حاد عالمياً.' },
      { en: 'Asthma and eczema are atopic diseases, not pancreatic triggers.', ar: 'ربو وإكزيما مرضا تأتب، لا محفزا بنكرياس أبداً.' },
      { en: 'Gout and anaemia do not inflame pancreas acutely.', ar: 'نقرس وفقر دم لا يلهبان بنكرياس حاداً أبداً.' },
      { en: 'Cold and cough belong to respiratory infections instead.', ar: 'برد وسعال لعدوى تنفسية بدلاً من ذلك.' },
    ],
  },
  'q-L09-020-02': {
    vignette: { en: 'A patient finds one posture eases deep pancreatic pain.', ar: 'مريض يجد وضعية واحدة تخفف ألم بنكرياس عميقاً.' },
    optionRationales: [
      { en: 'Lying flat stretches retroperitoneum and typically worsens pancreatic pain.', ar: 'استلقاء مسطح يمد خلف صفاق ويفاقم ألم بنكرياس عادة.' },
      { en: 'Correct — leaning forward reduces retroperitoneal stretch on inflamed pancreas.', ar: 'صحيح — انحناء أماماً يقلل مد خلف صفاق على بنكرياس ملتهب.' },
      { en: 'Exercise during acute pancreatitis worsens pain and instability.', ar: 'تمرين أثناء التهاب بنكرياس حاد يفاقم ألماً وعدم استقرار.' },
      { en: 'Eating stimulates pancreatic secretion and aggravates pain.', ar: 'أكل يحفز إفراز بنكرياس ويفاقم ألماً شديداً.' },
    ],
  },
  'q-L09-020-03': {
    vignette: { en: 'Blood enzymes are checked for suspected acute pancreatic inflammation.', ar: 'إنزيمات دم تُفحص لاشتباه التهاب بنكرياس حاد.' },
    optionRationales: [
      { en: 'Troponin marks myocardial injury, not pancreatic inflammation.', ar: 'تروبونين علامة إصابة عضلة قلب، لا التهاب بنكرياس.' },
      { en: 'Thyroid stimulating hormone assesses thyroid, not pancreas.', ar: 'هرمون محفز درقية يقيم درقية، لا بنكرياس أبداً.' },
      { en: 'Correct — serum lipase rises specifically during acute pancreatic inflammation.', ar: 'صحيح — ليباز مصل يرتفع نوعياً أثناء التهاب بنكرياس حاد.' },
      { en: 'INR measures clotting, not pancreatic enzyme release.', ar: 'زمن بروثرومبين يقيس تخثراً، لا إطلاق إنزيم بنكرياس.' },
    ],
  },
  'q-L09-020-04': {
    vignette: { en: 'Bruising appears around the umbilicus in severe pancreatitis.', ar: 'كدمات تظهر حول سرة بالتهاب بنكرياس شديد.' },
    optionRationales: [
      { en: 'Facial rash belongs to dermatology, not retroperitoneal haemorrhage sign.', ar: 'طفح وجه لجلدية، لا علامة نزيف خلف صفاق.' },
      { en: 'Joint swelling suggests arthritis, not Cullen sign.', ar: 'تورم مفصل يوحي بالتهاب مفصل، لا علامة كولين.' },
      { en: 'Pupil change signals neurology, not pancreatic haemorrhage tracking.', ar: 'تغير حدقة يشير لعصبية، لا تتبع نزيف بنكرياس.' },
      { en: 'Correct — Cullen sign is periumbilical bruising from retroperitoneal haemorrhage.', ar: 'صحيح — علامة كولين كدمات حول سرة من نزيف خلف صفاق.' },
    ],
  },
  'q-L09-020-05': {
    vignette: { en: 'Third-spacing losses threaten circulation in severe acute pancreatitis.', ar: 'فقدان حيز ثالث يهدد دورة بالتهاب بنكرياس حاد شديد.' },
    optionRationales: [
      { en: 'Correct — intravenous fluids and oxygen prevent shock and organ failure.', ar: 'صحيح — سوائل وريدية وأكسجين يمنعان صدمة وفشل أعضاء.' },
      { en: 'Heavy meal stimulates pancreas and risks vomiting aspiration.', ar: 'وجبة ثقيلة تحفز بنكرياس وتخاطر بقيء واستنشاق.' },
      { en: 'Walking an unstable patient delays resuscitation dangerously.', ar: 'مشي مريض غير مستقر يؤخر إنعاشاً بخطورة كبيرة.' },
      { en: 'Laxatives worsen fluid losses in third-spacing illness.', ar: 'ملينات تفاقم فقدان سوائل بمرض حيز ثالث.' },
    ],
  },
  'q-L09-020-06': {
    vignette: { en: 'Electrolytes shift as fat necrosis develops around pancreas.', ar: 'شوارد تتحول بينما تنخر دهون يتطور حول بنكرياس.' },
    optionRationales: [
      { en: 'Chloride alone is not the classic falling electrolyte here.', ar: 'كلوريد وحده ليس شاردة هابطة كلاسيكية هنا أبداً.' },
      { en: 'Correct — saponification in fat necrosis binds calcium, causing hypocalcaemia.', ar: 'صحيح — تصبن بتنخر دهون يربط كالسيوم، مسبباً نقص كالسيوم.' },
      { en: 'Zinc deficiency is nutritional, not acute pancreatitis electrolyte hallmark.', ar: 'نقص زنك غذائي، لا سمة شاردة التهاب بنكرياس حاد.' },
      { en: 'Iron falls with bleeding or deficiency, not saponification.', ar: 'حديد ينخفض بنزيف أو نقص، لا بتصبن دهون.' },
    ],
  },
  'q-L09-020-07': {
    vignette: { en: 'Antibiotic policy is reviewed for mild uncomplicated pancreatitis.', ar: 'سياسة مضادات حيوية تُراجع لالتهاب بنكرياس خفيف غير معقد.' },
    optionRationales: [
      { en: 'Always giving antibiotics breeds resistance without improving mild outcomes.', ar: 'إعطاء مضادات دائماً يربي مقاومة دون تحسين نتائج خفيفة.' },
      { en: 'Weekly prophylaxis has no evidence base in mild pancreatitis.', ar: 'وقاية أسبوعية بلا قاعدة دليل بالتهاب بنكرياس خفيف.' },
      { en: 'Correct — prophylactic antibiotics are not routinely recommended in mild pancreatitis.', ar: 'صحيح — مضادات حيوية وقائية لا تُوصى روتينياً بالتهاب بنكرياس خفيف.' },
      { en: 'Required antibiotics apply to infected necrosis, not mild disease.', ar: 'مضادات مطلوبة لتنخر مصاب، لا لمرض خفيف أبداً.' },
    ],
  },
  'q-L09-020-08': {
    vignette: { en: 'Nutrition planning starts once nausea settles in pancreatitis.', ar: 'تخطيط تغذية يبدأ عند استقرار غثيان بالتهاب بنكرياس.' },
    optionRationales: [
      { en: 'Waiting weeks starves gut mucosa and invites infection.', ar: 'انتظار أسابيع يجوع مخاطية أمعاء ويدعو عدوى خطيرة.' },
      { en: 'Never feeding guarantees malnutrition and worse recovery.', ar: 'عدم إطعام أبداً يضمن سوء تغذية وتعافياً أسوأ.' },
      { en: 'Intravenous-only nutrition bypasses gut benefits when enteral possible.', ar: 'تغذية وريدية فقط تتجاوز فوائد أمعاء عند إمكان معوية.' },
      { en: 'Correct — early oral or enteral nutrition as tolerated maintains gut integrity.', ar: 'صحيح — تغذية فموية أو معوية مبكرة حسب تحمل تحافظ سلامة أمعاء.' },
    ],
  },
  'q-L09-020-09': {
    vignette: { en: 'Breathlessness worsens despite fluids in severe acute pancreatitis.', ar: 'ضيق نفس يسوء رغم سوائل بالتهاب بنكرياس حاد شديد.' },
    optionRationales: [
      { en: 'Correct — systemic inflammation triggers ARDS causing severe breathlessness.', ar: 'صحيح — التهاب جهازي يحفز متلازمة ضيق تنفس مسببة ضيقاً شديداً.' },
      { en: 'Gout attacks joints, not alveolar capillary membranes.', ar: 'نقرس يهاجم مفاصل، لا أغشية شعيرات سنخية أبداً.' },
      { en: 'Eczema affects skin barrier, not gas exchange.', ar: 'إكزيما تؤثر بحاجز جلد، لا تبادل غاز أبداً.' },
      { en: 'Constipation causes discomfort, not hypoxic respiratory failure.', ar: 'إمساك يسبب انزعاجاً، لا فشلاً تنفسياً ناقص أكسجين.' },
    ],
  },
  'q-L09-020-10': {
    vignette: { en: 'Rapid breathing, low oxygen and falling urine output converge.', ar: 'تنفس سريع وأكسجين منخفض وإخراج بول هابط تتقارب.' },
    optionRationales: [
      { en: 'Oral fluids cannot correct hypoxia or organ failure.', ar: 'سوائل فموية لا تصحح نقص أكسجين أو فشل أعضاء.' },
      { en: 'Correct — escalate urgently for organ failure and give oxygen immediately.', ar: 'صحيح — صعد عاجلاً لفشل أعضاء وأعط أكسجيناً فوراً.' },
      { en: 'Observation lets multi-organ failure progress unchecked.', ar: 'مراقبة تترك فشل أعضاء متعدد يتقدم دون ضبط.' },
      { en: 'Walking a hypoxic oliguric patient risks collapse.', ar: 'مشي مريض ناقص أكسجين قليل بول يخاطر بانهيار.' },
    ],
  },
  'q-L09-020-11': {
    vignette: { en: 'Discharge counselling revisits alcohol after pancreatitis recovery begins.', ar: 'مشورة خروج تراجع كحولاً بعد بدء تعافي بنكرياس.' },
    optionRationales: [
      { en: 'Stopping alcohol removes a major recurrence trigger correctly.', ar: 'إيقاف كحول يزيل محفز انتكاس رئيسياً بشكل صحيح.' },
      { en: 'Low-fat advice reduces pancreatic stimulation and gallstone risk.', ar: 'نصيحة قليلة دهون تقلل تحفيز بنكرياس وخطر حصوات.' },
      { en: 'Correct — a few drinks remain dangerous; alcohol risks pancreatitis recurrence.', ar: 'صحيح — مشروبات قليلة تبقى خطيرة؛ كحول يخاطر بانتكاس بنكرياس.' },
      { en: 'Attending follow-up catches complications and supports abstinence.', ar: 'حضور متابعة يلتقط مضاعفات ويدعم امتناعاً عن كحول.' },
    ],
  },
  'q-L09-020-12': {
    vignette: { en: 'Gallstone pancreatitis settles and surgical timing is planned.', ar: 'التهاب بنكرياس حصوات يستقر وتوقيت جراحي يُخطط.' },
    optionRationales: [
      { en: 'Waiting years invites recurrent pancreatitis from retained gallbladder.', ar: 'انتظار سنوات يدعو التهاب بنكرياس متكرراً من مرارة محتبسة.' },
      { en: 'Never removing gallbladder leaves recurrence source untouched.', ar: 'عدم إزالة مرارة أبداً يترك مصدر انتكاس دون مساس.' },
      { en: 'Alcohol timing is irrelevant when gallstones caused pancreatitis.', ar: 'توقيت كحول لا علاقة له عندما سببت حصوات التهاباً.' },
      { en: 'Correct — same-admission cholecystectomy for mild disease reduces recurrence risk.', ar: 'صحيح — استئصال مرارة بنفس دخول لمرض خفيف يقلل خطر انتكاس.' },
    ],
  },
  // quiz-NV-L09-021 — Chronic Pancreatitis and Pancreatic Cancer Basics
  'q-L09-021-01': {
    vignette: { en: 'Years of pancreatic injury leave fibrosis and chronic pain.', ar: 'سنوات إصابة بنكرياس تترك تليفاً وألماً مزمناً.' },
    optionRationales: [
      { en: 'Vitamin C deficiency causes scurvy, not pancreatic fibrosis.', ar: 'نقص فيتامين ج يسبب إسقربوطاً، لا تليف بنكرياس.' },
      { en: 'Correct — long-term alcohol use repeatedly injures pancreas causing chronic pancreatitis.', ar: 'صحيح — كحول طويل أمد يصيب بنكرياس مراراً مسبباً التهاباً مزمناً.' },
      { en: 'Exercise protects metabolic health, not fibroses pancreas.', ar: 'تمرين يحمي صحة استقلابية، لا يليف بنكرياس أبداً.' },
      { en: 'Hunger causes malnutrition, not chronic pancreatic inflammation mainly.', ar: 'جوع يسبب سوء تغذية، لا التهاب بنكرياس مزمناً أساساً.' },
    ],
  },
  'q-L09-021-02': {
    vignette: { en: 'Enzyme capsules are timed around meals and snacks daily.', ar: 'كبسولات إنزيم تُوقت حول وجبات ووجبات خفيفة يومياً.' },
    optionRationales: [
      { en: 'After meals enzymes miss mixing with food chyme.', ar: 'بعد وجبات إنزيمات تفوت اختلاطاً بكيموس طعام.' },
      { en: 'Bedtime dosing leaves daytime meals without enzyme cover.', ar: 'جرعة نوم تترك وجبات نهار دون غطاء إنزيم.' },
      { en: 'Correct — enzymes with first mouthfuls mix properly with food.', ar: 'صحيح — إنزيمات مع أول لقمات تختلط جيداً بطعام.' },
      { en: 'Weekly dosing cannot digest daily meals and snacks.', ar: 'جرعة أسبوعية لا تهضم وجبات ووجبات خفيفة يومية.' },
    ],
  },
  'q-L09-021-03': {
    vignette: { en: 'Painless progressive jaundice prompts urgent pancreatic imaging referral.', ar: 'يرقان تقدمي غير مؤلم يحفز إحالة تصوير بنكرياس عاجلة.' },
    optionRationales: [
      { en: 'Gastritis burns epigastrium without obstructing bile duct.', ar: 'التهاب معدة يحرق شرسوفاً دون سد قناة صفراء.' },
      { en: 'Reflux causes heartburn, not painless obstructive jaundice.', ar: 'ارتجاع يسبب حرقة، لا يرقاناً انسدادياً غير مؤلم.' },
      { en: 'Constipation does not compress common bile duct.', ar: 'إمساك لا يضغط قناة صفراء مشتركة أبداً.' },
      { en: 'Correct — pancreatic head tumour obstructs bile duct causing painless jaundice.', ar: 'صحيح — ورم رأس بنكرياس يسد قناة صفراء مسبباً يرقاناً غير مؤلم.' },
    ],
  },
  'q-L09-021-04': {
    vignette: { en: 'Blood glucose rises as chronic pancreatitis destroys islets.', ar: 'غلوكوز دم يرتفع بينما التهاب بنكرياس مزمن يدمر جزراً.' },
    optionRationales: [
      { en: 'Correct — islet destruction in chronic pancreatitis causes secondary diabetes.', ar: 'صحيح — تدمير جزر بالتهاب بنكرياس مزمن يسبب سكرياً ثانوياً.' },
      { en: 'Hypothyroidism is thyroid failure, unrelated to pancreatic islets.', ar: 'قصور درقية فشل درقية، دون علاقة بجزر بنكرياس.' },
      { en: 'Addison disease is adrenal failure, not pancreatic endocrine loss.', ar: 'مرض أديسون فشل كظر، لا فقد غدد بنكرياس صماء.' },
      { en: 'Acromegaly is growth hormone excess from pituitary adenoma.', ar: 'ضخامة أطراف فرط هرمون نمو من ورم نخامية.' },
    ],
  },
  'q-L09-021-05': {
    vignette: { en: 'Pale fatty stool persists despite eating normally each day.', ar: 'براز شاحب دهني يستمر رغم أكل طبيعي يومياً.' },
    optionRationales: [
      { en: 'Excess bile would darken stool, not pale fatty steatorrhoea.', ar: 'صفراء زائدة تغمق برازاً، لا إسهالاً دهنياً شاحباً.' },
      { en: 'Correct — lipase deficiency prevents fat breakdown causing steatorrhoea.', ar: 'صحيح — نقص ليباز يمنع تكسير دهون مسبباً إسهالاً دهنياً.' },
      { en: 'Infection causes watery diarrhoea, not chronic fat maldigestion.', ar: 'عدوى تسبب إسهالاً مائياً، لا سوء هضم دهون مزمناً.' },
      { en: 'Low fibre hardens stool rather than making it fatty.', ar: 'ألياف منخفضة تصلب برازاً بدل جعله دهنياً أبداً.' },
    ],
  },
  'q-L09-021-06': {
    vignette: { en: 'A palpable gallbladder accompanies painless jaundice on examination.', ar: 'مرارة محسوسة ترافق يرقاناً غير مؤلم عند فحص.' },
    optionRationales: [
      { en: 'Painful lump suggests inflammation, opposite Courvoisier non-tender gallbladder.', ar: 'كتلة مؤلمة توحي بالتهاب، عكس مرارة كورفوازييه غير مؤلمة.' },
      { en: 'Rash is skin finding, not gallbladder palpation sign.', ar: 'طفح موجودة جلد، لا علامة جس مرارة.' },
      { en: 'Correct — palpable non-tender gallbladder with jaundice suggests malignant obstruction.', ar: 'صحيح — مرارة محسوسة غير مؤلمة مع يرقان توحي بانسداد خبيث.' },
      { en: 'Cough belongs to chest examination, not Courvoisier sign.', ar: 'سعال لفحص صدر، لا علامة كورفوازييه أبداً.' },
    ],
  },
  'q-L09-021-07': {
    vignette: { en: 'Major resection is planned for pancreatic head cancer.', ar: 'استئصال كبير يُخطط لسرطان رأس بنكرياس.' },
    optionRationales: [
      { en: 'Appendectomy removes appendix, not pancreatic head tumour.', ar: 'استئصال زائدة يزيل زائدة، لا ورم رأس بنكرياس.' },
      { en: 'Hernia repair fixes abdominal wall defect, not pancreas.', ar: 'إصلاح فتق يصلح عيب جدار بطن، لا بنكرياساً.' },
      { en: 'Colectomy removes colon for colonic disease instead.', ar: 'استئصال قولون يزيل قولوناً لمرض قولوني بدلاً.' },
      { en: 'Correct — Whipple resects pancreatic head, duodenum and bile duct.', ar: 'صحيح — ويبل يستأصل رأس بنكرياس واثني عشر وقناة صفراء.' },
    ],
  },
  'q-L09-021-08': {
    vignette: { en: 'Tumour marker trends are reviewed during pancreatic cancer follow-up.', ar: 'اتجاهات علامة ورم تُراجع أثناء متابعة سرطان بنكرياس.' },
    optionRationales: [
      { en: 'Correct — CA 19-9 rises with tumour burden and monitors response.', ar: 'صحيح — علامة ورم ترتفع مع عبء ورم وتراقب استجابة.' },
      { en: 'PSA monitors prostate disease, not pancreatic cancer.', ar: 'مستضد بروستات يراقب مرض بروستات، لا سرطان بنكرياس.' },
      { en: 'AFP mainly monitors hepatocellular carcinoma and germ cell tumours.', ar: 'ألفا فيتوبروتين يراقب سرطان كبد وأورام خلايا جنسية أساساً.' },
      { en: 'TSH assesses thyroid function, unrelated to pancreatic tumour.', ar: 'هرمون درقية يقيم وظيفة درقية، دون علاقة بورم بنكرياس.' },
    ],
  },
  'q-L09-021-09': {
    vignette: { en: 'Fat malabsorption prompts vitamin supplementation review in clinic.', ar: 'سوء امتصاص دهون يحفز مراجعة مكملات فيتامين بعيادة.' },
    optionRationales: [
      { en: 'Vitamin C alone misses fat-soluble vitamins lost in malabsorption.', ar: 'فيتامين ج وحده يفوت فيتامينات ذوابة دهون مفقودة بسوء امتصاص.' },
      { en: 'Correct — fat-soluble A D E K need supplementation in malabsorption.', ar: 'صحيح — فيتامينات ذوابة دهون أ د هـ ك تحتاج مكملات بسوء امتصاص.' },
      { en: 'Vitamin B6 alone does not replace fat-soluble losses.', ar: 'فيتامين ب6 وحده لا يستبدل فقدان ذوابة دهون.' },
      { en: 'No supplements invite night blindness, bone and bleeding problems.', ar: 'غياب مكملات يدعو عمى ليلياً ومشاكل عظام ونزيف.' },
    ],
  },
  'q-L09-021-10': {
    vignette: { en: 'Continued drinking worsens pain in chronic pancreatitis follow-up.', ar: 'شرب مستمر يفاقم ألماً بمتابعة التهاب بنكرياس مزمن.' },
    optionRationales: [
      { en: 'Scolding shames patient and undermines addiction treatment engagement.', ar: 'توبيخ يخجل مريضاً ويقوض انخراط علاج إدمان.' },
      { en: 'Opioids alone ignore alcohol driving ongoing pancreatic injury.', ar: 'أفيونات وحدها تتجاهل كحولاً يقود إصابة بنكرياس جارية.' },
      { en: 'Correct — non-judgemental support and addiction referral address root cause.', ar: 'صحيح — دعم غير حكمي وإحالة إدمان يعالجان سبباً جذرياً.' },
      { en: 'Ignoring drinking lets fibrosis and pain progress.', ar: 'تجاهل شرب يترك تليفاً وألماً يتقدمان باستمرار.' },
    ],
  },
  'q-L09-021-11': {
    vignette: { en: 'Repeated vomiting and early fullness follow Whipple surgery recovery.', ar: 'قيء متكرر وشبع مبكر يتبعان تعافي جراحة ويبل.' },
    optionRationales: [
      { en: 'Hunger contradicts vomiting with early satiety after surgery.', ar: 'جوع يناقض قيئاً مع شبع مبكر بعد جراحة.' },
      { en: 'Persistent vomiting after Whipple is not simply normal.', ar: 'قيء مستمر بعد ويبل ليس طبيعياً ببساطة أبداً.' },
      { en: 'Anxiety does not explain mechanical early fullness pattern.', ar: 'قلق لا يفسر نمط شبع مبكر ميكانيكياً أبداً.' },
      { en: 'Correct — delayed gastric emptying is recognised Whipple complication needing decompression.', ar: 'صحيح — تأخر إفراغ معدة مضاعفة ويبل معروفة تحتاج تخفيف ضغط.' },
    ],
  },
  'q-L09-021-12': {
    vignette: { en: 'Intractable cancer pain dominates a pancreatic cancer review.', ar: 'ألم سرطان مستعصٍ يهيمن على مراجعة سرطان بنكرياس.' },
    optionRationales: [
      { en: 'Correct — request palliative care and analgesic review for intractable pain.', ar: 'صحيح — اطلب رعاية تلطيفية ومراجعة مسكنات لألم مستعصٍ.' },
      { en: 'Withholding opioids abandons severe cancer pain untreated.', ar: 'حجب أفيونات يتخلى عن ألم سرطان شديد دون علاج.' },
      { en: 'Delay prolongs suffering without any clinical benefit.', ar: 'تأخير يطيل معاناة دون أي فائدة سريرية.' },
      { en: 'Paracetamol alone cannot control intractable pancreatic cancer pain.', ar: 'باراسيتامول وحده لا يضبط ألم سرطان بنكرياس مستعصياً.' },
    ],
  },
  // quiz-NV-L09-022 — Fractures: Types, Assessment and Emergency Care
  'q-L09-022-01': {
    vignette: { en: 'Bone ends are visible through a wound after road collision.', ar: 'نهايات عظم ظاهرة عبر جرح بعد تصادم طريق.' },
    optionRationales: [
      { en: 'Intact skin defines closed fracture, not open fracture.', ar: 'جلد سليم يعرف كسراً مغلقاً، لا كسراً مفتوحاً.' },
      { en: 'Fractures almost always hurt; painless break is implausible.', ar: 'كسور تؤلم دائماً تقريباً؛ كسر غير مؤلم غير معقول.' },
      { en: 'Correct — wound communicating with break defines open fracture, high infection risk.', ar: 'صحيح — جرح يتصل بكسر يعرف كسراً مفتوحاً، خطر عدوى عالٍ.' },
      { en: 'Swelling accompanies fracture bleeding and inflammation routinely.', ar: 'تورم يرافق نزيف كسر والتهابه روتينياً عادة.' },
    ],
  },
  'q-L09-022-02': {
    vignette: { en: 'Five Ps are checked on an injured limb hourly.', ar: 'خمس علامات تُفحص بطرف مصاب كل ساعة.' },
    optionRationales: [
      { en: 'Pain alone misses pallor, pulse, sensation and movement.', ar: 'ألم وحده يفوت شحوباً ونبضاً وإحساساً وحركة.' },
      { en: 'Nutrition assessment does not detect limb ischaemia.', ar: 'تقييم تغذية لا يكشف إقفار طرف مصاب.' },
      { en: 'Infection signs differ from neurovascular compromise checks.', ar: 'علامات عدوى تختلف عن فحوص مساس عصبي وعائي.' },
      { en: 'Correct — five Ps assess neurovascular status and detect compromise early.', ar: 'صحيح — خمس علامات تقيم حالة عصبية وعائية وتكشف مساساً مبكراً.' },
    ],
  },
  'q-L09-022-03': {
    vignette: { en: 'A bystander splints a deformed leg at roadside.', ar: 'شاهد يجبّر ساقاً مشوهة على جانب طريق.' },
    optionRationales: [
      { en: 'Correct — immobilising limb reduces pain and prevents further tissue damage.', ar: 'صحيح — تثبيت طرف يقلل ألماً ويمنع ضرر نسيج إضافياً.' },
      { en: 'Massaging fracture displaces bone and injures vessels.', ar: 'تدليك كسر يزيح عظماً ويصيب أوعية دموية.' },
      { en: 'Weight bearing on fractured leg worsens displacement.', ar: 'تحميل وزن على ساق مكسورة يفاقم إزاحة عظم.' },
      { en: 'Forceful straightening risks nerve and vessel injury.', ar: 'تقويم قسري يخاطر بإصابة عصب ووعاء دموي.' },
    ],
  },
  'q-L09-022-04': {
    vignette: { en: 'Radiographer positions an injured ankle for fracture views.', ar: 'مصور أشعة يضع كاحلاً مصاباً لمناظر كسر.' },
    optionRationales: [
      { en: 'One plane can hide displacement and missed fractures.', ar: 'مستوى واحد قد يخفي إزاحة وكسوراً مفوتة.' },
      { en: 'Correct — two planes ensure fractures and displacement are not missed.', ar: 'صحيح — مستويان يضمنان عدم فوات كسور وإزاحة عظم.' },
      { en: 'No imaging leaves fracture type and alignment unknown.', ar: 'غياب تصوير يترك نوع كسر ومحاذاته مجهولين.' },
      { en: 'Three planes are not routine standard fracture imaging.', ar: 'ثلاثة مستويات ليست تصوير كسر قياسياً روتينياً.' },
    ],
  },
  'q-L09-022-05': {
    vignette: { en: 'Pain escalates past analgesia and passive stretch hurts severely.', ar: 'ألم يتصاعد beyond مسكن ومد سلبي يؤلم بشدة.' },
    optionRationales: [
      { en: 'Normal healing pain eases, not escalates out of proportion.', ar: 'ألم شفاء طبيعي يخف، لا يتصاعد بلا تناسب.' },
      { en: 'Muscle strain lacks tense compartments and stretch pain severity.', ar: 'إجهاد عضلة يفتقد حجرات متوترة وشدة ألم مد.' },
      { en: 'Correct — pain out of proportion on passive stretch signals compartment syndrome.', ar: 'صحيح — ألم بلا تناسب عند مد سلبي يشير لمتلازمة حجرة.' },
      { en: 'Anxiety does not cause tense limb with stretch pain.', ar: 'قلق لا يسبب طرفاً متوتراً مع ألم مد.' },
    ],
  },
  'q-L09-022-06': {
    vignette: { en: 'Marrow fat enters circulation after a major long-bone injury.', ar: 'دهون نخاع تدخل دورة بعد إصابة عظم طويل كبيرة.' },
    optionRationales: [
      { en: 'Finger fracture marrow volume is too small for syndrome.', ar: 'حجم نخاع كسر إصبع صغير جداً لمتلازمة.' },
      { en: 'Rib fracture alone rarely releases enough marrow fat.', ar: 'كسر ضلع وحده نادراً يطلق دهون نخاع كافية.' },
      { en: 'Skull fracture risks brain injury, not fat embolism mainly.', ar: 'كسر جمجمة يخاطر بإصابة دماغ، لا انسداد دهني أساساً.' },
      { en: 'Correct — long bones such as femur release marrow fat causing embolism.', ar: 'صحيح — عظام طويلة كفخذ تطلق دهون نخاع مسببة انسداداً.' },
    ],
  },
  'q-L09-022-07': {
    vignette: { en: 'Emergency care bundles wound protection for an open fracture.', ar: 'رعاية طارئة تجمع حماية جرح لكسر مفتوح.' },
    optionRationales: [
      { en: 'Correct — antibiotics, tetanus cover and sterile dressing reduce infection risk.', ar: 'صحيح — مضادات حيوية وغطاء كزاز وضماد معقم تقلل خطر عدوى.' },
      { en: 'Soap washing alone contaminates exposed bone further.', ar: 'غسل صابون وحده يلوث عظماً مكشوفاً أكثر.' },
      { en: 'Leaving wound open invites bacterial contamination of bone.', ar: 'ترك جرح مفتوحاً يدعو تلوثاً بكتيرياً للعظم.' },
      { en: 'Weight bearing displaces open fracture and worsens contamination.', ar: 'تحميل وزن يزيح كسراً مفتوحاً ويفاقم تلوثاً.' },
    ],
  },
  'q-L09-022-08': {
    vignette: { en: 'An injured limb turns pale and cold without pulse.', ar: 'طرف مصاب يصبح شاحباً وبارداً دون نبض.' },
    optionRationales: [
      { en: 'Warm pink limb shows perfusion intact, not arterial injury.', ar: 'طرف دافئ وردي يظهر تروية سليمة، لا إصابة شريان.' },
      { en: 'Correct — pale cold pulseless limb means arterial perfusion compromised.', ar: 'صحيح — طرف شاحب بارد بلا نبض يعني تروية شريانية ممسوسة.' },
      { en: 'Bruising alone occurs without major arterial disruption.', ar: 'كدمات وحدها تحدث دون تمزق شرياني كبير.' },
      { en: 'Itching suggests allergy or healing, not arterial injury.', ar: 'حكة توحي بحساسية أو شفاء، لا إصابة شريان.' },
    ],
  },
  'q-L09-022-09': {
    vignette: { en: 'Petechiae and confusion appear days after femur fracture.', ar: 'نمشات وتشوش يظهران بعد أيام من كسر فخذ.' },
    optionRationales: [
      { en: 'Gout flares joints, not petechiae with respiratory distress.', ar: 'نقرس يهيج مفاصل، لا نمشات مع ضيق تنفس.' },
      { en: 'Cellulitis reddens skin locally with fever, not petechial syndrome.', ar: 'التهاب خلوي يحمر جلداً موضعياً بحمى، لا متلازمة نمشية.' },
      { en: 'Correct — delayed petechiae, breathlessness and confusion indicate fat embolism.', ar: 'صحيح — نمشات متأخرة وضيق نفس وتشوش تشير لانسداد دهني.' },
      { en: 'Dehydration causes thirst and oliguria, not petechiae triad.', ar: 'جفاف يسبب عطشاً وقلة بول، لا ثلاثية نمشات.' },
    ],
  },
  'q-L09-022-10': {
    vignette: { en: 'Casted forearm pain worsens with tense swelling and tingling.', ar: 'ألم ساعد مجبس يسوء مع تورم متوتر ووخز.' },
    optionRationales: [
      { en: 'More analgesia and waiting masks compartment syndrome progression.', ar: 'مسكن أكثر وانتظار يخفي تقدم متلازمة حجرة.' },
      { en: 'Tightening cast raises compartment pressure further dangerously.', ar: 'شد جبس يرفع ضغط حجرة أكثر بخطورة.' },
      { en: 'Heat increases swelling inside rigid cast compartment.', ar: 'حرارة تزيد تورماً داخل حجرة جبس صلبة.' },
      { en: 'Correct — report urgently as possible compartment syndrome threatening limb.', ar: 'صحيح — أبلغ عاجلاً كمتلازمة حجرة محتملة تهدد طرفاً.' },
    ],
  },
  'q-L09-022-11': {
    vignette: { en: 'Breathlessness confusion petechiae follow femur fracture recovery ward.', ar: 'ضيق نفس تشوش نمشات تتبع جناح تعافي كسر فخذ.' },
    optionRationales: [
      { en: 'Correct — breathlessness confusion petechiae after femur fracture strongly suggest fat embolism.', ar: 'صحيح — ضيق نفس تشوش نمشات بعد كسر فخذ توحي بقوة بانسداد دهني.' },
      { en: 'Asthma wheezes without petechiae or confusion triad.', ar: 'ربو يصفر دون نمشات أو ثلاثية تشوش.' },
      { en: 'Gout cannot explain hypoxia confusion and petechiae.', ar: 'نقرس لا يفسر نقص أكسجين تشوشاً ونمشات.' },
      { en: 'Anxiety never causes petechiae after long-bone fracture.', ar: 'قلق لا يسبب نمشات بعد كسر عظم طويل أبداً.' },
    ],
  },
  'q-L09-022-12': {
    vignette: { en: 'Hypotension follows suspected pelvic fracture after high-energy trauma.', ar: 'انخفاض ضغط يتبع كسر حوض مشتبه بعد رضح عالي طاقة.' },
    optionRationales: [
      { en: 'Walking a hypotensive pelvic fracture risks catastrophic haemorrhage.', ar: 'مشي كسر حوض منخفض ضغط يخاطر بنزيف كارثي.' },
      { en: 'Correct — resuscitate, avoid pelvic rocking, apply binder per protocol.', ar: 'صحيح — أنعش، تجنب هز حوض، ضع رابطاً حسب بروتوكول.' },
      { en: 'Repeated rolling disrupts clots and worsens pelvic bleeding.', ar: 'دحرجة متكررة تفسد جلطات وتفاقم نزيف حوض.' },
      { en: 'Oral fluids delay blood resuscitation and risk aspiration.', ar: 'سوائل فموية تؤخر إنعاش دم وتخاطر باستنشاق.' },
    ],
  },
  // quiz-NV-L09-023 — Fracture Care: Casts, Traction and External Fixation
  'q-L09-023-01': {
    vignette: { en: 'A freshly applied plaster cast is still wet and soft.', ar: 'جبس مطبق حديثاً ما زال رطباً وليناً.' },
    optionRationales: [
      { en: 'Fingertips dent wet plaster creating pressure sore points.', ar: 'أطراف أصابع تثلم جبساً رطباً خالقة نقاط قرح ضغط.' },
      { en: 'Hard objects crack and indent setting plaster cast.', ar: 'أجسام صلبة تشقق وتثلم جبساً يتصلب تدريجياً.' },
      { en: 'Pressure deforms cast shape and compresses underlying skin.', ar: 'ضغط يشوه شكل جبس ويضغط جلداً تحته.' },
      { en: 'Correct — palms support wet cast evenly without fingertip indentations.', ar: 'صحيح — راحتان تدعمان جبساً رطباً بالتساوي دون تثلمات أصابع.' },
    ],
  },
  'q-L09-023-02': {
    vignette: { en: 'Pillows are arranged under a newly casted injured leg.', ar: 'وسائد تُرتب تحت ساق مصابة مجبسة حديثاً.' },
    optionRationales: [
      { en: 'Correct — elevation above heart level reduces swelling inside cast.', ar: 'صحيح — رفع فوق مستوى قلب يقلل تورماً داخل جبس.' },
      { en: 'Hanging down pools blood and worsens cast swelling.', ar: 'تدلي لأسفل يجمع دماً ويفاقم تورم جبس.' },
      { en: 'Tight covering traps heat and hides neurovascular checks.', ar: 'تغطية مشدودة تحبس حرارة وتخفي فحوصاً عصبية وعائية.' },
      { en: 'Heating cast increases swelling and burn risk.', ar: 'تسخين جبس يزيد تورماً وخطر حرق جلد.' },
    ],
  },
  'q-L09-023-03': {
    vignette: { en: 'Itching tempts a patient to poke inside a cast.', ar: 'حكة تغري مريضاً بوخز داخل جبس.' },
    optionRationales: [
      { en: 'Moving fingers maintains circulation and prevents stiffness safely.', ar: 'تحريك أصابع يحافظ دورة ويمنع تيبساً بأمان.' },
      { en: 'Correct — sharp objects scratch skin inside cast causing infection.', ar: 'صحيح — أجسام حادة تخدش جلداً داخل جبس مسببة عدوى.' },
      { en: 'Elevation reduces swelling and is encouraged cast care.', ar: 'رفع يقلل تورماً وهو رعاية جبس مشجعة.' },
      { en: 'Pillows outside cast support elevation without harming skin.', ar: 'وسائد خارج جبس تدعم رفعاً دون إيذاء جلد.' },
    ],
  },
  'q-L09-023-04': {
    vignette: { en: 'Traction weights are checked during a ward safety round.', ar: 'أوزان شد تُفحص أثناء جولة سلامة جناح.' },
    optionRationales: [
      { en: 'Resting on floor removes traction force aligning fracture.', ar: 'استناد أرض يزيل قوة شد تحاذي كسراً.' },
      { en: 'Removing weights for comfort loses fracture alignment.', ar: 'إزالة أوزان لراحة تفقد محاذاة كسر عظم.' },
      { en: 'Correct — weights hang freely maintaining continuous correct skeletal alignment.', ar: 'صحيح — أوزان تتدلى بحرية محافظة محاذاة هيكلية صحيحة مستمرة.' },
      { en: 'Touching bed reduces effective traction pull unpredictably.', ar: 'لمس سرير يقلل سحب شد فعال بلا توقع.' },
    ],
  },
  'q-L09-023-05': {
    vignette: { en: 'Fingers past a cast change colour and temperature.', ar: 'أصابع beyond جبس تغير لوناً وحرارة.' },
    optionRationales: [
      { en: 'Pink warm fingers show circulation reaching hand well.', ar: 'أصابع وردية دافئة تظهر دورة تصل يداً جيداً.' },
      { en: 'Mild itch under cast is common without compromise.', ar: 'حكة خفيفة تحت جبس شائعة دون مساس.' },
      { en: 'Dry cast is expected after plaster setting completes.', ar: 'جبس جاف متوقع بعد اكتمال تصلب جبس.' },
      { en: 'Correct — cold pale or blue fingers mean arterial flow compromised.', ar: 'صحيح — أصابع باردة شاحبة أو زرقاء تعني تدفق شريان ممسوساً.' },
    ],
  },
  'q-L09-023-06': {
    vignette: { en: 'Pin sites are cleaned during skeletal traction care.', ar: 'مواقع دبابيس تُنظف أثناء رعاية شد هيكلي.' },
    optionRationales: [
      { en: 'Correct — pin site care prevents bacteria tracking to bone infection.', ar: 'صحيح — رعاية موقع دبوس تمنع بكتيريا تتتبع لعدوى عظم.' },
      { en: 'Fever is symptom monitored, not direct pin care aim.', ar: 'حمى عرض يُراقب، لا هدف رعاية دبوس مباشر.' },
      { en: 'Diarrhoea is gastrointestinal, unrelated to pin site hygiene.', ar: 'إسهال معدي معوي، دون علاقة بنظافة موقع دبوس.' },
      { en: 'Weight loss reflects nutrition, not pin site care.', ar: 'فقدان وزن يعكس تغذية، لا رعاية موقع دبوس.' },
    ],
  },
  'q-L09-023-07': {
    vignette: { en: 'Immobility in traction raises venous thrombosis risk daily.', ar: 'عدم حركة بشد يرفع خطر خثار وريدي يومياً.' },
    optionRationales: [
      { en: 'Bed rest alone promotes stasis and clot formation.', ar: 'راحة سرير وحدها تعزز ركوداً وتكون جلطات.' },
      { en: 'Correct — leg exercises and thromboprophylaxis reduce DVT from traction immobility.', ar: 'صحيح — تمارين ساق ووقاية خثار تقلل خثاراً وريدياً من عدم حركة شد.' },
      { en: 'Crossing legs compresses veins and worsens stasis.', ar: 'تقاطع ساقين يضغط أوردة ويفاقم ركوداً وريدياً.' },
      { en: 'Avoiding fluids thickens blood and promotes thrombosis.', ar: 'تجنب سوائل يثخن دماً ويعزز خثاراً وريدياً.' },
    ],
  },
  'q-L09-023-08': {
    vignette: { en: 'Meal planning supports callus formation after long-bone fracture.', ar: 'تخطيط وجبات يدعم تكون دشبذ بعد كسر عظم طويل.' },
    optionRationales: [
      { en: 'Sugar alone lacks protein and minerals for bone matrix.', ar: 'سكر وحده يفتقد بروتيناً ومعادن لمصفوفة عظم.' },
      { en: 'Low protein starves collagen formation needed for healing.', ar: 'بروتين منخفض يجوع تكون كولاجين لازم لشفاء.' },
      { en: 'Correct — protein calcium vitamin D supply matrix and mineralisation for healing.', ar: 'صحيح — بروتين كالسيوم فيتامين د يوفر مصفوفة وتمعدناً لشفاء.' },
      { en: 'Fat alone provides calories without bone-building nutrients.', ar: 'دهون وحدها توفر سعرات دون مغذيات بناء عظم.' },
    ],
  },
  'q-L09-023-09': {
    vignette: { en: 'A foul smell escapes from under an ageing cast.', ar: 'رائحة كريهة تهرب من تحت جبس قديم.' },
    optionRationales: [
      { en: 'Normal drying smells plaster-like, not foul putrid odour.', ar: 'تجفيف طبيعي رائحته جبسية، لا رائحة كريهة متعفنة.' },
      { en: 'Allergy itches and reddens skin without foul smell.', ar: 'حساسية تحك وتحمر جلداً دون رائحة كريهة.' },
      { en: 'Cold exposure does not create foul cast odour.', ar: 'تعرض برد لا يخلق رائحة جبس كريهة.' },
      { en: 'Correct — foul odour suggests infection or pressure sore under cast.', ar: 'صحيح — رائحة كريهة توحي بعدوى أو قرحة ضغط تحت جبس.' },
    ],
  },
  'q-L09-023-10': {
    vignette: { en: 'Numb toes and unrelieved pain follow new leg cast.', ar: 'أصابع قدم خدرة وألم غير مخفف يتبعان جبس ساق جديداً.' },
    optionRationales: [
      { en: 'Correct — elevate, check neurovascular status and report urgently for compromise.', ar: 'صحيح — ارفع، افحص حالة عصبية وعائية وأبلغ عاجلاً لمساس.' },
      { en: 'Waiting risks compartment syndrome and permanent nerve damage.', ar: 'انتظار يخاطر بمتلازمة حجرة وضرر عصب دائم.' },
      { en: 'Extra fluids do not relieve cast compartment pressure.', ar: 'سوائل إضافية لا تخفف ضغط حجرة جبس.' },
      { en: 'Ice alone cannot treat neurovascular compromise under cast.', ar: 'ثلج وحده لا يعالج مساساً عصبياً وعائياً تحت جبس.' },
    ],
  },
  'q-L09-023-11': {
    vignette: { en: 'Red drainage and fever appear at a traction pin site.', ar: 'تصريف أحمر وحمى يظهران بموقع دبوس شد.' },
    optionRationales: [
      { en: 'Removing pin destroys traction and needs surgical decision.', ar: 'إزالة دبوس تدمر شداً وتحتاج قراراً جراحياً.' },
      { en: 'Correct — report suspected pin site infection for swab and antibiotics.', ar: 'صحيح — أبلغ عدوى موقع دبوس مشتبهة لمسحة ومضادات حيوية.' },
      { en: 'Cream alone cannot treat deep pin track infection.', ar: 'كريم وحده لا يعالج عدوى مسار دبوس عميقة.' },
      { en: 'Ignoring infection risks osteomyelitis along pin track.', ar: 'تجاهل عدوى يخاطر بالتهاب عظم على مسار دبوس.' },
    ],
  },
  'q-L09-023-12': {
    vignette: { en: 'Teach-back checks cast care understanding before discharge home.', ar: 'إعادة تعليم تفحص فهم رعاية جبس قبل خروج منزل.' },
    optionRationales: [
      { en: 'Knitting needle scratching wounds skin and seeds infection.', ar: 'خدش إبرة حياكة يجرح جلداً ويزرع عدوى.' },
      { en: 'Wetting plaster weakens cast and macerates skin.', ar: 'تبليل جبس يضعف جبساً ويعطن جلداً تحته.' },
      { en: 'Correct — moving toes and calling if numb prevents complications.', ar: 'صحيح — تحريك أصابع قدم واتصال إن خدرت يمنع مضاعفات.' },
      { en: 'Trimming cast removes support and creates sharp edges.', ar: 'تقليم جبس يزيل دعماً ويخلق حواف حادة.' },
    ],
  },
};
