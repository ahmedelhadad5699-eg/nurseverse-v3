/**
 * Phase 77 question depth, batch 77 — quiz-NV-L09-012 (Hernia: Assessment
 * and Postoperative Care), quiz-NV-L09-013 (Malabsorption and Celiac
 * Disease), quiz-NV-L09-014 (Liver Cirrhosis: Assessment and Nursing
 * Care), quiz-NV-L09-015 (Hepatic Encephalopathy: Recognition and Nursing
 * Care), quiz-NV-L09-016 (Portal Hypertension and Esophageal Varices) and
 * quiz-NV-L09-017 (Hepatitis: Types, Transmission and Nursing Care).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH77_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L09-012 — Hernia: Assessment and Postoperative Care
  'q-L09-012-01': {
    vignette: { en: 'A groin lump appears when a man stands and coughs.', ar: 'كتلة أربية تظهر عندما يقف رجل ويسعل.' },
    optionRationales: [
      { en: 'Correct — reducible contents slide back into the abdomen when lying flat.', ar: 'صحيح — المحتويات القابلة للرد تنزلق عائدة للبطن عند الاستلقاء.' },
      { en: 'A fixed lump suggests incarceration, not a freely reducible hernia.', ar: 'الكتلة الثابتة توحي بانحباس، لا بفتق قابل للرد بحرية.' },
      { en: 'Heat over a lump points to inflammation or strangulation instead.', ar: 'السخونة فوق الكتلة تشير لالتهاب أو اختناق بدلاً من ذلك.' },
      { en: 'Black discoloration would imply necrotic tissue, an emergency finding.', ar: 'الاسوداد يعني نسيجاً متنخراً، وهو موجودة طارئة خطيرة.' },
    ],
  },
  'q-L09-012-02': {
    vignette: { en: 'A surgical clinic reviews its hernia caseload for the year.', ar: 'عيادة جراحية تراجع حالات الفتق لديها خلال العام.' },
    optionRationales: [
      { en: 'Femoral hernias are less frequent, though riskier when they occur.', ar: 'الفتق الفخذي أقل تكراراً، رغم أنه أخطر عند حدوثه.' },
      { en: 'Correct — inguinal hernias make up the great majority of groin hernias.', ar: 'صحيح — الفتق الأربي يشكل الغالبية العظمى من فتوق الأربية.' },
      { en: 'Umbilical hernias are common in infants but not commonest overall.', ar: 'الفتق السري شائع لدى الرضع لكنه ليس الأشيع عموماً.' },
      { en: 'Incisional hernias need a previous scar, limiting how often they arise.', ar: 'الفتق الجراحي يحتاج ندبة سابقة، مما يحد من حدوثه.' },
    ],
  },
  'q-L09-012-03': {
    vignette: { en: 'A warehouse worker strains moving crates on a busy shift.', ar: 'عامل مخزن يجهد نفسه بنقل صناديق في وردية مزدحمة.' },
    optionRationales: [
      { en: 'Ordinary walking does not raise abdominal pressure enough to matter.', ar: 'المشي العادي لا يرفع ضغط البطن بما يكفي ليهم.' },
      { en: 'Sleeping lowers abdominal pressure rather than raising it.', ar: 'النوم يخفض ضغط البطن بدلاً من رفعه أبداً.' },
      { en: 'Correct — heavy lifting and straining spike intra-abdominal pressure sharply.', ar: 'صحيح — رفع الأثقال والجهد يرفعان ضغط داخل البطن بشدة.' },
      { en: 'Reading is sedentary and places no strain on the abdominal wall.', ar: 'القراءة نشاط خامل ولا تضع جهداً على جدار البطن.' },
    ],
  },
  'q-L09-012-04': {
    vignette: { en: 'A man plans his first week home after hernia repair.', ar: 'رجل يخطط لأسبوعه الأول بالمنزل بعد إصلاح الفتق.' },
    optionRationales: [
      { en: 'Early walking aids circulation and recovery after hernia surgery.', ar: 'المشي المبكر يساعد الدورة الدموية والتعافي بعد جراحة الفتق.' },
      { en: 'Adequate fluids prevent constipation, which would strain the repair.', ar: 'السوائل الكافية تمنع الإمساك الذي يجهد مكان الإصلاح.' },
      { en: 'Rest between activities supports healing of the repaired tissues.', ar: 'الراحة بين الأنشطة تدعم التئام الأنسجة التي أُصلحت.' },
      { en: 'Correct — heavy lifting raises abdominal pressure and can disrupt the repair.', ar: 'صحيح — رفع الأثقال يرفع ضغط البطن وقد يفسد الإصلاح.' },
    ],
  },
  'q-L09-012-05': {
    vignette: { en: 'A woman has a small painful lump below the inguinal ligament.', ar: 'امرأة لديها كتلة صغيرة مؤلمة أسفل الرباط الأربي.' },
    optionRationales: [
      { en: 'Correct — the narrow rigid femoral canal traps contents and strangles easily.', ar: 'صحيح — القناة الفخذية الضيقة الصلبة تحبس المحتويات وتخنقها بسهولة.' },
      { en: 'Hiatus hernias rarely strangulate compared with femoral hernias.', ar: 'الفتق الحجابي نادراً ما يختنق مقارنة بالفتق الفخذي.' },
      { en: 'Infant umbilical hernias usually close and seldom strangulate.', ar: 'فتق الرضع السري يغلق عادة ونادراً ما يختنق.' },
      { en: 'Small incisional hernias carry lower strangulation risk than femoral ones.', ar: 'الفتق الجراحي الصغير أقل خطر اختناق من الفخذي.' },
    ],
  },
  'q-L09-012-06': {
    vignette: { en: 'An older man arrives clutching a tender groin lump, vomiting.', ar: 'رجل مسن يصل ممسكاً كتلة أربية مؤلمة وهو يتقيأ.' },
    optionRationales: [
      { en: 'A painless lump argues against ischaemic strangulated bowel.', ar: 'الكتلة غير المؤلمة تناقض وجود أمعاء مخنوقة ناقصة التروية.' },
      { en: 'Correct — severe pain, tender irreducible lump and vomiting signal strangulation.', ar: 'صحيح — الألم الشديد والكتلة المؤلمة غير القابلة للرد والقيء علامات اختناق.' },
      { en: 'A reducible lump means contents still return freely to the abdomen.', ar: 'الكتلة القابلة للرد تعني أن المحتويات تعود بحرية للبطن.' },
      { en: 'Normal bowel function is unlikely once bowel is strangulated.', ar: 'وظيفة الأمعاء الطبيعية غير مرجحة بعد اختناق الأمعاء.' },
    ],
  },
  'q-L09-012-07': {
    vignette: { en: 'A patient hugs a pillow before coughing after abdominal repair.', ar: 'مريض يحتضن وسادة قبل السعال بعد إصلاح بطني.' },
    optionRationales: [
      { en: 'Splinting aims to ease pain, never to increase it deliberately.', ar: 'الدعم يهدف لتخفيف الألم، لا لزيادته عمداً أبداً.' },
      { en: 'Coughing clears secretions; stopping breathing would harm the lungs.', ar: 'السعال ينظف الإفرازات؛ وإيقاف التنفس يضر الرئتين كثيراً.' },
      { en: 'Correct — pillow splinting supports the wound and reduces strain on repair.', ar: 'صحيح — دعم الوسادة يسند الجرح ويقلل الجهد على الإصلاح.' },
      { en: 'Nausea is a side effect to avoid, not a purpose of splinting.', ar: 'الغثيان أثر جانبي يجب تجنبه، لا غرض من الدعم.' },
    ],
  },
  'q-L09-012-08': {
    vignette: { en: 'Hours after groin repair, a man cannot pass any urine.', ar: 'بعد ساعات من إصلاح الأربية، رجل لا يستطيع التبول.' },
    optionRationales: [
      { en: 'Mild bruising around a groin wound is expected and settles.', ar: 'الكدمات الخفيفة حول جرح الأربية متوقعة وتزول تدريجياً.' },
      { en: 'Tiredness after anaesthesia and surgery is common and transient.', ar: 'التعب بعد التخدير والجراحة شائع ومؤقت عادة.' },
      { en: 'Returning appetite is a reassuring recovery sign, not a complication.', ar: 'عودة الشهية علامة تعافٍ مطمئنة، لا مضاعفة مقلقة.' },
      { en: 'Correct — urinary retention after groin repair needs prompt reporting and relief.', ar: 'صحيح — احتباس البول بعد إصلاح الأربية يحتاج إبلاغاً وتفريغاً سريعاً.' },
    ],
  },
  'q-L09-012-09': {
    vignette: { en: 'Heartburn worsens when a woman lies flat after meals.', ar: 'حرقة المعدة تسوء عندما تستلقي امرأة بعد الوجبات.' },
    optionRationales: [
      { en: 'Correct — stomach sliding through the diaphragm promotes acid reflux symptoms.', ar: 'صحيح — انزلاق المعدة عبر الحجاب الحاجز يعزز أعراض الارتجاع الحمضي.' },
      { en: 'Breathlessness can occur, but reflux dominates hiatus hernia symptoms.', ar: 'ضيق النفس قد يحدث، لكن الارتجاع يهيمن على أعراض الفتق الحجابي.' },
      { en: 'Gout affects joints through urate crystals, unrelated to the diaphragm.', ar: 'النقرس يصيب المفاصل ببلورات اليورات، دون علاقة بالحجاب الحاجز.' },
      { en: 'A rash has no connection with stomach herniation through the diaphragm.', ar: 'الطفح لا علاقة له بانفتاق المعدة عبر الحجاب الحاجز.' },
    ],
  },
  'q-L09-012-10': {
    vignette: { en: 'A painful groin lump will not reduce and vomiting continues.', ar: 'كتلة أربية مؤلمة لا تُرد والقيء مستمر.' },
    optionRationales: [
      { en: 'Massaging strangulated bowel can perforate ischaemic tissue dangerously.', ar: 'تدليك الأمعاء المخنوقة قد يثقب النسيج ناقص التروية بخطورة.' },
      { en: 'Correct — urgent escalation and nil by mouth prepare for emergency surgery.', ar: 'صحيح — التصعيد العاجل والصيام يجهزان لجراحة طارئة ضرورية.' },
      { en: 'A laxative worsens obstruction and risks perforation of trapped bowel.', ar: 'الملين يفاقم الانسداد ويخاطر بثقب الأمعاء المحبوسة.' },
      { en: 'Watching and waiting lets strangulated bowel die from ischaemia.', ar: 'المراقبة والانتظار يتركان الأمعاء المخنوقة تموت من نقص التروية.' },
    ],
  },
  'q-L09-012-11': {
    vignette: { en: 'Scrotal swelling grows painful the day after inguinal repair.', ar: 'تورم الصفن يصبح مؤلماً في اليوم التالي للإصلاح الأربي.' },
    optionRationales: [
      { en: 'Painful progressive swelling is not a normal expected finding.', ar: 'التورم المؤلم المتزايد ليس موجودة طبيعية متوقعة أبداً.' },
      { en: 'Constipation causes straining, not isolated painful scrotal swelling.', ar: 'الإمساك يسبب جهداً، لا تورماً مؤلماً معزولاً بالصفن.' },
      { en: 'Correct — bleeding into tissue spaces forms a painful scrotal haematoma.', ar: 'صحيح — النزيف داخل مساحات الأنسجة يكون ورماً دموياً مؤلماً بالصفن.' },
      { en: 'Allergy would itch and redden skin rather than swell the scrotum.', ar: 'الحساسية تسبب حكة واحمرار جلد لا تورم الصفن.' },
    ],
  },
  'q-L09-012-12': {
    vignette: { en: 'Discharge teaching covers activity, bowels and smoking after repair.', ar: 'تعليم الخروج يغطي النشاط والأمعاء والتدخين بعد الإصلاح.' },
    optionRationales: [
      { en: 'Immediate heavy lifting strains the fresh repair and risks recurrence.', ar: 'رفع الأثقال فوراً يجهد الإصلاح الجديد ويخاطر بالانتكاس.' },
      { en: 'Weeks lying flat cause clots, chest infection and deconditioning.', ar: 'أسابيع الاستلقاء تسبب جلطات وعدوى صدر وضعف لياقة.' },
      { en: 'Fluid restriction invites constipation and straining against the repair.', ar: 'تقييد السوائل يدعو للإمساك والجهد ضد مكان الإصلاح.' },
      { en: 'Correct — avoiding constipation, stopping smoking and gradual activity protect repair.', ar: 'صحيح — تجنب الإمساك وترك التدخين والنشاط التدريجي يحمي الإصلاح.' },
    ],
  },
  // quiz-NV-L09-013 — Malabsorption and Celiac Disease
  'q-L09-013-01': {
    vignette: { en: 'A coeliac patient reads bread labels carefully in a supermarket.', ar: 'مريضة سيلياك تقرأ ملصقات الخبز بعناية في سوبرماركت.' },
    optionRationales: [
      { en: 'Rice is naturally gluten-free and safe in coeliac disease.', ar: 'الأرز خالٍ طبيعياً من الغلوتين وآمن في السيلياك.' },
      { en: 'Correct — wheat contains gluten, triggering the coeliac immune reaction.', ar: 'صحيح — القمح يحتوي الغلوتين، محفزاً تفاعل السيلياك المناعي.' },
      { en: 'Maize contains no gluten and need not be avoided.', ar: 'الذرة لا تحتوي غلوتيناً ولا تحتاج تجنباً أبداً.' },
      { en: 'Potato is gluten-free unless coated or processed with wheat.', ar: 'البطاطس خالية من الغلوتين ما لم تُغط أو تُصنع بقمح.' },
    ],
  },
  'q-L09-013-02': {
    vignette: { en: 'A stool chart entry describes pale floating offensive stool.', ar: 'سجل براز يصف برازاً شاحباً طافياً كريه الرائحة.' },
    optionRationales: [
      { en: 'Black stool suggests digested blood, not fat malabsorption.', ar: 'البراز الأسود يوحي بدم مهضوم، لا بسوء امتصاص دهون.' },
      { en: 'Clear watery stool lacks the fat that defines steatorrhoea.', ar: 'البراز المائي الصافي يفتقد الدهون التي تعرف الإسهال الدهني.' },
      { en: 'Correct — unabsorbed fat makes stool pale, offensive and floating.', ar: 'صحيح — الدهون غير الممتصة تجعل البراز شاحباً كريهاً طافياً.' },
      { en: 'Hard stool reflects constipation, the opposite pattern to steatorrhoea.', ar: 'البراز الصلب يعكس إمساكاً، النمط المعاكس للإسهال الدهني.' },
    ],
  },
  'q-L09-013-03': {
    vignette: { en: 'A newly diagnosed woman asks whether coeliac disease can be cured.', ar: 'امرأة مشخصة حديثاً تسأل إن كان السيلياك يُشفى.' },
    optionRationales: [
      { en: 'Steroids are reserved for refractory disease, not routine treatment.', ar: 'الستيرويدات محفوظة للمرض المقاوم، لا علاجاً روتينياً أبداً.' },
      { en: 'Surgery cannot remove an immune reaction to dietary gluten.', ar: 'الجراحة لا تزيل تفاعلاً مناعياً ضد غلوتين الطعام.' },
      { en: 'Antibiotics do not treat gluten-triggered villous atrophy.', ar: 'المضادات الحيوية لا تعالج ضمور الزغابات المحفز بالغلوتين.' },
      { en: 'Correct — lifelong gluten-free diet lets intestinal villi heal and recover.', ar: 'صحيح — حمية خالية من الغلوتين مدى الحياة تتيح شفاء الزغابات.' },
    ],
  },
  'q-L09-013-04': {
    vignette: { en: 'Blood tests are requested before endoscopy for suspected coeliac disease.', ar: 'تحاليل دم تُطلب قبل المنظار للاشتباه بالسيلياك.' },
    optionRationales: [
      { en: 'Correct — tissue transglutaminase antibodies are the sensitive first screening test.', ar: 'صحيح — أضداد ترانسغلوتاميناز النسيج هي فحص المسح الأول الحساس.' },
      { en: 'Chest imaging shows lungs, not coeliac autoantibodies.', ar: 'تصوير الصدر يظهر الرئتين، لا أضداد السيلياك الذاتية.' },
      { en: 'An ECG traces cardiac rhythm and cannot screen for coeliac disease.', ar: 'تخطيط القلب يتتبع نظم القلب ولا يمسح للسيلياك.' },
      { en: 'Spirometry measures airflow, unrelated to gluten autoimmunity.', ar: 'قياس التنفس يقيس تدفق الهواء، دون علاقة بمناعة الغلوتين.' },
    ],
  },
  'q-L09-013-05': {
    vignette: { en: 'A patient stopped bread weeks before her coeliac blood test.', ar: 'مريضة أوقفت الخبز قبل أسابيع من تحليل السيلياك.' },
    optionRationales: [
      { en: 'Gluten before testing is about accuracy, not pain relief.', ar: 'الغلوتين قبل الفحص لدقة النتيجة، لا لتخفيف الألم.' },
      { en: 'Correct — without gluten, antibodies and biopsy may be falsely normal.', ar: 'صحيح — دون غلوتين، قد تكون الأضداد والخزعة طبيعية كذباً.' },
      { en: 'Weight change is irrelevant to why gluten challenge precedes testing.', ar: 'تغير الوزن لا علاقة له بسبب تحدي الغلوتين قبل الفحص.' },
      { en: 'Diet checking happens later; exposure is needed for valid results.', ar: 'فحص الحمية لاحقاً؛ التعرض لازم لنتائج صحيحة موثوقة.' },
    ],
  },
  'q-L09-013-06': {
    vignette: { en: 'Clinic review notes another autoimmune condition alongside coeliac disease.', ar: 'مراجعة عيادة تلاحظ حالة مناعية أخرى بجانب السيلياك.' },
    optionRationales: [
      { en: 'Asthma is atopic airway disease, not clustered with coeliac disease.', ar: 'الربو مرض مجرى هواء تأتبي، لا يتجمع مع السيلياك.' },
      { en: 'Gout is urate crystal disease, not an autoimmune association.', ar: 'النقرس مرض بلورات يورات، لا ارتباط مناعي ذاتي.' },
      { en: 'Correct — autoimmune disorders cluster, linking coeliac disease with type 1 diabetes.', ar: 'صحيح — الاضطرابات المناعية تتجمع، رابطة السيلياك بسكري النوع الأول.' },
      { en: 'Hypertension is not a recognised autoimmune companion of coeliac disease.', ar: 'ارتفاع الضغط ليس رفيقاً مناعياً معروفاً لمرض السيلياك.' },
    ],
  },
  'q-L09-013-07': {
    vignette: { en: 'An intensely itchy blistering rash covers elbows and knees.', ar: 'طفح فقاعي شديد الحكة يغطي المرفقين والركبتين.' },
    optionRationales: [
      { en: 'Psoriasis gives silvery plaques, not the blistering coeliac-linked rash.', ar: 'الصدفية تعطي لويحات فضية، لا الطفح الفقاعي المرتبط بالسيلياك.' },
      { en: 'Eczema is common but not the specific cutaneous coeliac manifestation.', ar: 'الإكزيما شائعة لكنها ليست المظهر الجلدي النوعي للسيلياك.' },
      { en: 'Acne involves sebaceous glands, unrelated to gluten sensitivity.', ar: 'حب الشباب يصيب الغدد الدهنية، دون علاقة بحساسية الغلوتين.' },
      { en: 'Correct — dermatitis herpetiformis is the itchy blistering rash of coeliac disease.', ar: 'صحيح — التهاب الجلد الحلئي الشكل هو طفح السيلياك الفقاعي الحاك.' },
    ],
  },
  'q-L09-013-08': {
    vignette: { en: 'Easy bruising appears in a patient with fat malabsorption.', ar: 'كدمات سهلة تظهر لدى مريض بسوء امتصاص دهون.' },
    optionRationales: [
      { en: 'Correct — fat malabsorption lowers vitamin K needed for clotting factors.', ar: 'صحيح — سوء امتصاص الدهون يخفض فيتامين ك اللازم لعوامل التخثر.' },
      { en: 'Vitamin C deficiency causes scurvy gums, not clotting factor failure.', ar: 'نقص فيتامين ج يسبب لثة الإسقربوط، لا فشل عوامل تخثر.' },
      { en: 'Vitamin B6 deficiency affects nerves and anaemia, not bruising mainly.', ar: 'نقص فيتامين ب6 يؤثر بالأعصاب وفقر الدم، لا الكدمات أساساً.' },
      { en: 'Vitamin E deficiency affects nerves and vision more than clotting.', ar: 'نقص فيتامين هـ يؤثر بالأعصاب والبصر أكثر من التخثر.' },
    ],
  },
  'q-L09-013-09': {
    vignette: { en: 'Label reading reveals unexpected gluten in processed food products.', ar: 'قراءة الملصقات تكشف غلوتيناً غير متوقع بأطعمة مصنعة.' },
    optionRationales: [
      { en: 'Fresh fruit is naturally gluten-free without hidden additives.', ar: 'الفاكهة الطازجة خالية طبيعياً من الغلوتين دون إضافات خفية.' },
      { en: 'Correct — sauces and some medicine fillers may hide gluten ingredients.', ar: 'صحيح — الصلصات وبعض حشوات الأدوية قد تخفي مكونات غلوتين.' },
      { en: 'Plain rice contains no gluten unless cross-contaminated during processing.', ar: 'الأرز السادة لا يحتوي غلوتيناً ما لم يتلوث أثناء التصنيع.' },
      { en: 'Fresh unprocessed meat is gluten-free; coatings are the risk.', ar: 'اللحم الطازج غير المصنع خالٍ من الغلوتين؛ التغطيات هي الخطر.' },
    ],
  },
  'q-L09-013-10': {
    vignette: { en: 'Symptoms persist despite a patient believing her diet is strict.', ar: 'الأعراض تستمر رغم اعتقاد مريضة أن حميتها صارمة.' },
    optionRationales: [
      { en: 'Stopping the diet re-exposes villi to gluten damage.', ar: 'إيقاف الحمية يعيد تعريض الزغابات لضرر الغلوتين.' },
      { en: 'More gluten worsens villous atrophy and malabsorption further.', ar: 'المزيد من الغلوتين يفاقم ضمور الزغابات وسوء الامتصاص.' },
      { en: 'Correct — explore hidden gluten and cross-contamination, refer to a dietitian.', ar: 'صحيح — استكشف الغلوتين الخفي والتلوث المتبادل، وأحل لأخصائية تغذية.' },
      { en: 'Ignoring persistent symptoms misses ongoing intestinal damage.', ar: 'تجاهل الأعراض المستمرة يفوت ضرراً معوياً جارياً خطيراً.' },
    ],
  },
  'q-L09-013-11': {
    vignette: { en: 'Bone pain and a fragility fracture complicate untreated coeliac disease.', ar: 'ألم عظام وكسر هشاشة يعقدان سيلياك غير معالج.' },
    optionRationales: [
      { en: 'Gout inflames joints acutely, not through calcium malabsorption.', ar: 'النقرس يلهب المفاصل حاداً، لا عبر سوء امتصاص كالسيوم.' },
      { en: 'Tendinitis is local tendon inflammation, not systemic bone softening.', ar: 'التهاب الوتر التهاب موضعي، لا تليين عظام جهازي.' },
      { en: 'Anxiety does not fracture bones or cause mineralisation failure.', ar: 'القلق لا يكسر العظام ولا يسبب فشل التمعدن.' },
      { en: 'Correct — calcium and vitamin D malabsorption causes osteoporosis or osteomalacia.', ar: 'صحيح — سوء امتصاص الكالسيوم وفيتامين د يسبب هشاشة أو تلين عظام.' },
    ],
  },
  'q-L09-013-12': {
    vignette: { en: 'Vaccination review includes pneumococcal protection for a coeliac patient.', ar: 'مراجعة تطعيم تشمل حماية مكورات رئوية لمريض سيلياك.' },
    optionRationales: [
      { en: 'Correct — hyposplenism in coeliac disease raises pneumococcal infection risk.', ar: 'صحيح — نقص وظيفة الطحال بالسيلياك يرفع خطر عدوى المكورات الرئوية.' },
      { en: 'Vaccines do not cause weight loss as a therapeutic aim.', ar: 'اللقاحات لا تسبب فقدان وزن كهدف علاجي أبداً.' },
      { en: 'Pneumococcal vaccine does not treat dermatitis herpetiformis rash.', ar: 'لقاح المكورات الرئوية لا يعالج طفح التهاب الجلد الحلئي.' },
      { en: 'Stool reduction is unrelated to pneumococcal immunisation purpose.', ar: 'تقليل البراز لا علاقة له بغرض تطعيم المكورات الرئوية.' },
    ],
  },
  // quiz-NV-L09-014 — Liver Cirrhosis: Assessment and Nursing Care
  'q-L09-014-01': {
    vignette: { en: 'A hepatology clinic audits causes behind its cirrhosis caseload.', ar: 'عيادة كبد تدقق أسباب حالات التليف لديها.' },
    optionRationales: [
      { en: 'Asthma injures airways, not hepatocytes through chronic fibrosis.', ar: 'الربو يصيب مجاري الهواء، لا خلايا الكبد بتليف مزمن.' },
      { en: 'Gout deposits urate in joints, not scar tissue in liver.', ar: 'النقرس يرسب يورات بالمفاصل، لا نسيج ندبي بالكبد.' },
      { en: 'Correct — alcohol and viral hepatitis drive most cirrhosis in many countries.', ar: 'صحيح — الكحول والتهاب الكبد الفيروسي يقودان معظم التليف ببلدان كثيرة.' },
      { en: 'Anaemia can result from cirrhosis rather than commonly causing it.', ar: 'فقر الدم قد ينتج عن التليف لا يسببه عادة.' },
    ],
  },
  'q-L09-014-02': {
    vignette: { en: 'Small red vascular lesions radiate across a patient chest.', ar: 'آفات وعائية حمراء صغيرة تشع عبر صدر مريض.' },
    optionRationales: [
      { en: 'Wheeze reflects narrowed airways, not chronic liver disease signs.', ar: 'الصفير يعكس مجاري هواء ضيقة، لا علامات كبد مزمن.' },
      { en: 'Tremor has many causes; asterixis is the liver flap instead.', ar: 'الرعاش له أسباب كثيرة؛ الخفقان الكبدي هو العلامة بدلاً.' },
      { en: 'Barrel chest belongs to emphysema, not hepatic examination findings.', ar: 'الصدر البرميلي للنفاخ الرئوي، لا لموجودات فحص الكبد.' },
      { en: 'Correct — spider naevi reflect impaired oestrogen metabolism in liver disease.', ar: 'صحيح — الوحمات العنكبوتية تعكس ضعف استقلاب الإستروجين بمرض الكبد.' },
    ],
  },
  'q-L09-014-03': {
    vignette: { en: 'Ascites charts track fluid shifts on a hepatology ward.', ar: 'سجلات الاستسقاء تتتبع تحولات السوائل بجناح كبد.' },
    optionRationales: [
      { en: 'Correct — daily weight and girth reveal fluid accumulation or loss.', ar: 'صحيح — الوزن والمحيط اليوميان يكشفان تراكم السوائل أو فقدها.' },
      { en: 'Height does not change with ascitic fluid shifts.', ar: 'الطول لا يتغير مع تحولات سائل الاستسقاء أبداً.' },
      { en: 'Vision testing does not monitor abdominal fluid volume.', ar: 'فحص البصر لا يراقب حجم سائل البطن.' },
      { en: 'Hearing checks give no information about ascites progress.', ar: 'فحوص السمع لا تعطي معلومات عن تقدم الاستسقاء.' },
    ],
  },
  'q-L09-014-04': {
    vignette: { en: 'A diuretic prescription targets sodium retention driving ascites.', ar: 'وصفة مدر بول تستهدف احتباس صوديوم يقود الاستسقاء.' },
    optionRationales: [
      { en: 'Insulin controls glucose, not aldosterone-driven ascites fluid.', ar: 'الأنسولين يضبط الغلوكوز، لا سائل استسقاء يقوده الألدوستيرون.' },
      { en: 'Correct — spironolactone blocks aldosterone-driven sodium retention in ascites.', ar: 'صحيح — سبيرونولاكتون يحجب احتباس الصوديوم بالألدوستيرون في الاستسقاء.' },
      { en: 'Warfarin anticoagulates and would worsen bleeding risk in cirrhosis.', ar: 'الوارفارين يمنع التخثر ويفاقم خطر النزيف بالتليف.' },
      { en: 'Digoxin treats heart failure rate, not portal hypertensive ascites.', ar: 'الديغوكسين يعالج معدل قلب، لا استسقاء فرط ضغط بابي.' },
    ],
  },
  'q-L09-014-05': {
    vignette: { en: 'A bedtime snack is added to a cirrhosis nutrition plan.', ar: 'وجبة خفيفة قبل النوم تضاف لخطة تغذية تليف.' },
    optionRationales: [
      { en: 'Raising blood pressure is not the snack purpose in cirrhosis.', ar: 'رفع ضغط الدم ليس غرض الوجبة الخفيفة بالتليف.' },
      { en: 'Weight loss would worsen sarcopenia already threatening cirrhosis patients.', ar: 'فقدان الوزن يفاقم ضمور العضلات المهدد مرضى التليف.' },
      { en: 'Correct — late snack reduces overnight catabolism when glycogen stores are depleted.', ar: 'صحيح — وجبة متأخرة تقلل هدم الليل عند نضوب مخازن الغليكوجين.' },
      { en: 'Snacks do not prevent variceal bleeding from portal hypertension.', ar: 'الوجبات الخفيفة لا تمنع نزيف دوالي فرط الضغط البابي.' },
    ],
  },
  'q-L09-014-06': {
    vignette: { en: 'Fever and diffuse abdominal pain develop in a patient with ascites.', ar: 'حمى وألم بطن منتشر يتطوران لدى مريض استسقاء.' },
    optionRationales: [
      { en: 'Appendicitis pain localises right iliac fossa, unlike infected ascites.', ar: 'ألم الزائدة يتموضع بالحفرة الحرقفية اليمنى، خلاف استسقاء مصاب.' },
      { en: 'A hernia lump would be visible; fever points to infection.', ar: 'كتلة الفتق ستظهر؛ الحمى تشير لعدوى خطيرة.' },
      { en: 'Gastritis causes upper pain without infected ascitic fluid.', ar: 'التهاب المعدة يسبب ألماً علوياً دون سائل استسقاء مصاب.' },
      { en: 'Correct — spontaneous bacterial peritonitis infects ascitic fluid, needing diagnostic tap.', ar: 'صحيح — التهاب الصفاق البكتيري العفوي يصيب سائل الاستسقاء ويحتاج بزلاً تشخيصياً.' },
    ],
  },
  'q-L09-014-07': {
    vignette: { en: 'Surveillance appointments are booked for a patient with cirrhosis.', ar: 'مواعيد مراقبة تُحجز لمريض مصاب بتليف الكبد.' },
    optionRationales: [
      { en: 'Correct — regular ultrasound surveillance screens for hepatocellular carcinoma in cirrhosis.', ar: 'صحيح — مراقبة الموجات فوق الصوتية المنتظمة تمسح لسرطان خلايا الكبد بالتليف.' },
      { en: 'Chest imaging cannot screen the liver for hepatocellular carcinoma.', ar: 'تصوير الصدر لا يمسح الكبد لسرطان خلايا الكبد.' },
      { en: 'An ECG records cardiac rhythm, not liver tumour surveillance.', ar: 'تخطيط القلب يسجل نظم القلب، لا مراقبة ورم كبد.' },
      { en: 'Spirometry measures lungs and misses hepatic malignancy entirely.', ar: 'قياس التنفس يقيس الرئتين ويفوت خباثة الكبد كلياً.' },
    ],
  },
  'q-L09-014-08': {
    vignette: { en: 'A medicines review flags risky analgesia in decompensated cirrhosis.', ar: 'مراجعة أدوية تنبه لمسكنات خطيرة بتليف لا معاوض.' },
    optionRationales: [
      { en: 'Vitamins are often supplemented, not avoided, in cirrhosis care.', ar: 'الفيتامينات تُكمل غالباً، لا تُتجنب، برعاية التليف.' },
      { en: 'Correct — NSAIDs and sedatives risk renal failure, bleeding and encephalopathy.', ar: 'صحيح — مضادات الالتهاب والمهدئات تخاطر بفشل كلوي ونزيف واعتلال دماغي.' },
      { en: 'Lactulose treats encephalopathy and should not be avoided.', ar: 'اللاكتولوز يعالج الاعتلال الدماغي ولا يجب تجنبه.' },
      { en: 'Spironolactone is first-line ascites therapy, not a drug to avoid.', ar: 'سبيرونولاكتون علاج استسقاء أول، لا دواء يُتجنب.' },
    ],
  },
  'q-L09-014-09': {
    vignette: { en: 'Blood results are reviewed for failing liver synthetic function.', ar: 'نتائج دم تُراجع لفشل وظيفة الكبد التركيبية.' },
    optionRationales: [
      { en: 'High haemoglobin does not reflect proteins the liver synthesises.', ar: 'الهيموغلوبين العالي لا يعكس بروتينات يصنعها الكبد.' },
      { en: 'Low CRP marks less inflammation, not synthetic failure.', ar: 'انخفاض البروتين التفاعلي يعني التهاباً أقل، لا فشلاً تركيبياً.' },
      { en: 'Correct — prolonged INR and low albumin show reduced liver synthesis.', ar: 'صحيح — إطالة زمن البروثرومبين وانخفاض الألبومين يظهران نقص تركيب الكبد.' },
      { en: 'High calcium is unrelated to clotting factor or albumin production.', ar: 'الكالسيوم العالي لا علاقة له بإنتاج عوامل تخثر أو ألبومين.' },
    ],
  },
  'q-L09-014-10': {
    vignette: { en: 'A cirrhotic man becomes confused, sleepy and disoriented overnight.', ar: 'رجل متليف يصبح مشوشاً ونعساناً وتائهاً خلال الليل.' },
    optionRationales: [
      { en: 'Anxiety does not explain new sleepiness and disorientation in cirrhosis.', ar: 'القلق لا يفسر نعاساً وتوهاناً جديدين في التليف.' },
      { en: 'Hunger alone rarely causes this encephalopathy picture in cirrhosis.', ar: 'الجوع وحده نادراً ما يسبب صورة الاعتلال هذه بالتليف.' },
      { en: 'Boredom never explains acute confusion in decompensated liver disease.', ar: 'الملل لا يفسر تشوشاً حاداً بمرض كبد لا معاوض.' },
      { en: 'Correct — hepatic encephalopathy is likely; check infection, bleeding and constipation triggers.', ar: 'صحيح — الاعتلال الدماغي الكبدي مرجح؛ افحص محفزات عدوى ونزيف وإمساك.' },
    ],
  },
  'q-L09-014-11': {
    vignette: { en: 'Urine output falls sharply while creatinine climbs in ascites.', ar: 'إخراج البول ينخفض بشدة بينما يرتفع الكرياتينين بالاستسقاء.' },
    optionRationales: [
      { en: 'Correct — hepatorenal syndrome or dehydration threatens kidneys and needs urgent review.', ar: 'صحيح — المتلازمة الكبدية الكلوية أو الجفاف يهددان الكليتين ويحتاجان مراجعة عاجلة.' },
      { en: 'Oliguria with rising creatinine is never normal in cirrhosis.', ar: 'قلة البول مع ارتفاع كرياتينين ليست طبيعية بالتليف أبداً.' },
      { en: 'Asthma affects airways and does not explain renal deterioration.', ar: 'الربو يؤثر بمجاري الهواء ولا يفسر تدهور الكلى.' },
      { en: 'Gout does not cause oliguria with rising creatinine here.', ar: 'النقرس لا يسبب قلة بول مع ارتفاع كرياتينين هنا.' },
    ],
  },
  'q-L09-014-12': {
    vignette: { en: 'Teach-back checks what a cirrhosis patient will avoid at home.', ar: 'إعادة التعليم تفحص ما سيتجنبه مريض تليف بالمنزل.' },
    optionRationales: [
      { en: 'Moderate wine still injures a cirrhotic liver and risks decompensation.', ar: 'النبيذ المعتدل ما زال يصيب كبداً متليفاً ويخاطر بلا معاوضة.' },
      { en: 'Correct — avoiding alcohol and ibuprofen protects liver, kidneys and bleeding risk.', ar: 'صحيح — تجنب الكحول والإيبوبروفين يحمي الكبد والكلى وخطر النزيف.' },
      { en: 'Ibuprofen risks renal failure and gastrointestinal bleeding in cirrhosis.', ar: 'الإيبوبروفين يخاطر بفشل كلوي ونزيف معدي معوي بالتليف.' },
      { en: 'Skipping lactulose invites ammonia rise and encephalopathy recurrence.', ar: 'تخطي اللاكتولوز يدعو لارتفاع أمونيا وانتكاس اعتلال دماغي.' },
    ],
  },
  // quiz-NV-L09-015 — Hepatic Encephalopathy: Recognition and Nursing Care
  'q-L09-015-01': {
    vignette: { en: 'Confusion deepens as a failing liver stops detoxifying gut toxins.', ar: 'التشوش يعمق بينما كبد فاشل يتوقف عن إزالة سموم الأمعاء.' },
    optionRationales: [
      { en: 'Calcium disturbance causes different neurology, not hepatic encephalopathy mainly.', ar: 'اضطراب الكالسيوم يسبب عصبية مختلفة، لا اعتلالاً كبدياً أساساً.' },
      { en: 'Insulin excess causes hypoglycaemia, a separate confusion mechanism.', ar: 'فرط الأنسولين يسبب نقص سكر، آلية تشوش منفصلة تماماً.' },
      { en: 'Iron overload injures organs slowly, not acute encephalopathy toxin.', ar: 'فرط الحديد يصيب الأعضاء ببطء، لا سم اعتلال حاد.' },
      { en: 'Correct — ammonia from the gut accumulates when liver detoxification fails.', ar: 'صحيح — الأمونيا من الأمعاء تتراكم عند فشل إزالة سموم الكبد.' },
    ],
  },
  'q-L09-015-02': {
    vignette: { en: 'Outstretched hands flap when wrists are dorsiflexed during examination.', ar: 'يدان ممدودتان تخفقان عند ثني المعصمين ظهرياً بالفحص.' },
    optionRationales: [
      { en: 'Correct — asterixis is the flapping tremor of outstretched hands in encephalopathy.', ar: 'صحيح — الخفقان هو رعاش يدان ممدودتان الخافق بالاعتلال الدماغي.' },
      { en: 'A rash is skin change, not a movement sign of encephalopathy.', ar: 'الطفح تغير جلدي، لا علامة حركة للاعتلال الدماغي.' },
      { en: 'Cough belongs to airways, not hepatic neurological examination.', ar: 'السعال لمجاري الهواء، لا لفحص عصبي كبدي أبداً.' },
      { en: 'A murmur is a heart sound, unrelated to asterixis.', ar: 'النفخة صوت قلب، دون علاقة بالخفقان الكبدي.' },
    ],
  },
  'q-L09-015-03': {
    vignette: { en: 'Stool chart targets are set for lactulose titration on the ward.', ar: 'أهداف سجل براز توضع لمعايرة اللاكتولوز بالجناح.' },
    optionRationales: [
      { en: 'Hard stool means lactulose effect is inadequate and ammonia rises.', ar: 'البراز الصلب يعني أثر لاكتولوز غير كافٍ وأمونيا ترتفع.' },
      { en: 'Correct — a few soft stools daily trap and clear ammonia effectively.', ar: 'صحيح — براز لين قليل يومياً يحبس الأمونيا ويزيلها بفعالية.' },
      { en: 'No stool worsens constipation, a classic encephalopathy precipitant.', ar: 'غياب البراز يفاقم إمساكاً، محفزاً كلاسيكياً للاعتلال الدماغي.' },
      { en: 'Profuse watery stool dehydrates and disturbs electrolytes dangerously.', ar: 'براز مائي غزير يجفف ويضطرب الشوارد بخطورة كبيرة.' },
    ],
  },
  'q-L09-015-04': {
    vignette: { en: 'A prescription review removes medicines that cloud consciousness further.', ar: 'مراجعة وصفة تزيل أدوية تغيم الوعي أكثر.' },
    optionRationales: [
      { en: 'Lactulose is treatment for encephalopathy, not a drug to avoid.', ar: 'اللاكتولوز علاج للاعتلال الدماغي، لا دواء يُتجنب.' },
      { en: 'Rifaximin prevents recurrence by reducing gut ammonia production.', ar: 'ريفاكسيمين يمنع الانتكاس بتقليل إنتاج أمونيا الأمعاء.' },
      { en: 'Correct — sedatives are poorly metabolised and precipitate or mask encephalopathy.', ar: 'صحيح — المهدئات تُستقلب ضعيفاً وتحفز الاعتلال الدماغي أو تخفيه.' },
      { en: 'Vitamins do not sedate or worsen hepatic encephalopathy.', ar: 'الفيتامينات لا تهدئ ولا تفاقم الاعتلال الدماغي الكبدي.' },
    ],
  },
  'q-L09-015-05': {
    vignette: { en: 'Encephalopathy follows a new illness in a previously stable patient.', ar: 'اعتلال دماغي يتبع مرضاً جديداً لدى مريض مستقر سابقاً.' },
    optionRationales: [
      { en: 'Walking maintains muscle and does not precipitate encephalopathy.', ar: 'المشي يحافظ على العضلات ولا يحفز اعتلالاً دماغياً.' },
      { en: 'Good sleep is protective, not a precipitant of encephalopathy.', ar: 'النوم الجيد واقٍ، لا محفز للاعتلال الدماغي أبداً.' },
      { en: 'Hydration prevents the dehydration that can trigger encephalopathy.', ar: 'الترطيب يمنع الجفاف الذي قد يحفز اعتلالاً دماغياً.' },
      { en: 'Correct — gastrointestinal bleeding or infection commonly precipitates hepatic encephalopathy.', ar: 'صحيح — نزيف معدي معوي أو عدوى يحفزان الاعتلال الكبدي عادة.' },
    ],
  },
  'q-L09-015-06': {
    vignette: { en: 'Electrolytes return abnormal while encephalopathy worsens despite lactulose.', ar: 'الشوارد تعود شاذة بينما الاعتلال يسوء رغم اللاكتولوز.' },
    optionRationales: [
      { en: 'Correct — hypokalaemia increases renal ammonia production and worsens encephalopathy.', ar: 'صحيح — نقص البوتاسيوم يزيد إنتاج أمونيا الكلى ويفاقم الاعتلال.' },
      { en: 'High calcium causes confusion differently, not via renal ammonia.', ar: 'الكالسيوم العالي يسبب تشوشاً مختلفاً، لا عبر أمونيا كلوية.' },
      { en: 'High magnesium sedates, but is not the classic electrolyte trigger.', ar: 'المغنيسيوم العالي يهدئ، لكنه ليس المحفز الشاردي الكلاسيكي.' },
      { en: 'Low phosphate alone is not the recognised encephalopathy worsener.', ar: 'انخفاض الفوسفات وحده ليس مفاقم الاعتلال المعروف أبداً.' },
    ],
  },
  'q-L09-015-07': {
    vignette: { en: 'A gut-targeted antibiotic is added after an encephalopathy episode.', ar: 'مضاد حيوي موجه للأمعاء يضاف بعد نوبة اعتلال دماغي.' },
    optionRationales: [
      { en: 'Diarrhoea is lactulose territory, not rifaximin therapeutic purpose.', ar: 'الإسهال مجال اللاكتولوز، لا غرض ريفاكسيمين العلاجي أبداً.' },
      { en: 'Correct — rifaximin reduces gut ammonia production and prevents encephalopathy recurrence.', ar: 'صحيح — ريفاكسيمين يقلل إنتاج أمونيا الأمعاء ويمنع انتكاس الاعتلال.' },
      { en: 'Rifaximin has no analgesic action for pain treatment.', ar: 'ريفاكسيمين بلا فعل مسكن لعلاج الألم أبداً.' },
      { en: 'Gout needs urate therapy, not a gut antibiotic.', ar: 'النقرس يحتاج علاج يورات، لا مضاداً حيوياً معوياً.' },
    ],
  },
  'q-L09-015-08': {
    vignette: { en: 'Family notice a patient now sleeps days and wakes nights.', ar: 'عائلة تلاحظ مريضاً ينام نهاراً ويستيقظ ليلاً الآن.' },
    optionRationales: [
      { en: 'Insomnia alone is nonspecific; reversal pattern is the clue.', ar: 'الأرق وحده غير نوعي؛ نمط الانعكاس هو الدليل.' },
      { en: 'Normal sleep argues against early encephalopathy sleep disturbance.', ar: 'النوم الطبيعي يناقض اضطراب نوم اعتلال مبكر أبداً.' },
      { en: 'Correct — day-night sleep reversal is a classic early encephalopathy sign.', ar: 'صحيح — انعكاس نوم الليل والنهار علامة اعتلال مبكرة كلاسيكية.' },
      { en: 'Sleepwalking is a parasomnia, not hepatic encephalopathy presentation.', ar: 'المشي نوماً اضطراب نوم، لا عرض اعتلال كبدي.' },
    ],
  },
  'q-L09-015-09': {
    vignette: { en: 'Dietitian advice replaces old protein restriction myths in cirrhosis.', ar: 'نصيحة أخصائية تغذية تستبدل خرافات تقييد بروتين قديمة بالتليف.' },
    optionRationales: [
      { en: 'Strict protein restriction worsens sarcopenia without helping encephalopathy.', ar: 'تقييد البروتين الصارم يفاقم ضمور عضلات دون مساعدة اعتلال.' },
      { en: 'Starvation accelerates muscle breakdown and ammonia generation.', ar: 'التجويع يسرع هدم العضلات وتوليد الأمونيا بالجسم.' },
      { en: 'High salt worsens ascites and oedema in cirrhosis.', ar: 'الملح العالي يفاقم الاستسقاء والوذمة في التليف.' },
      { en: 'Correct — adequate protein with a late snack prevents malnutrition and wasting.', ar: 'صحيح — بروتين كافٍ مع وجبة متأخرة يمنع سوء تغذية وهزالاً.' },
    ],
  },
  'q-L09-015-10': {
    vignette: { en: 'New confusion arrives with black tarry stool in cirrhosis.', ar: 'تشوش جديد يصل مع براز أسود قطراني بالتليف.' },
    optionRationales: [
      { en: 'Correct — assess airway breathing circulation, vitals, escalate for gastrointestinal bleed.', ar: 'صحيح — قيم مجرى هواء وتنفس ودورة وعلامات، وصعد لنزيف معدي معوي.' },
      { en: 'A sedative masks deterioration and deepens encephalopathy dangerously.', ar: 'المهدئ يخفي التدهور ويعمق الاعتلال الدماغي بخطورة.' },
      { en: 'Discharge abandons a life-threatening bleed with encephalopathy.', ar: 'الخروج يتخلى عن نزيف مهدد حياة مع اعتلال.' },
      { en: 'A protein shake delays resuscitation and adds gut protein load.', ar: 'مشروب بروتين يؤخر إنعاشاً ويضيف حمل بروتين معوياً.' },
    ],
  },
  'q-L09-015-11': {
    vignette: { en: 'Frequent watery stools and dizziness follow lactulose titration upward.', ar: 'براز مائي متكرر ودوخة يتبعان رفع معايرة اللاكتولوز.' },
    optionRationales: [
      { en: 'Increasing further worsens dehydration and electrolyte losses.', ar: 'الزيادة أكثر تفاقم الجفاف وفقدان الشوارد بالجسم.' },
      { en: 'Correct — report for dose review, check electrolytes and volume status.', ar: 'صحيح — أبلغ لمراجعة جرعة، وافحص شوارد وحالة حجم.' },
      { en: 'Stopping fluids deepens dehydration from profuse watery stool.', ar: 'إيقاف السوائل يعمق جفافاً من براز مائي غزير.' },
      { en: 'Ignoring overdose risks kidney injury and electrolyte collapse.', ar: 'تجاهل جرعة زائدة يخاطر بإصابة كلى وانهيار شوارد.' },
    ],
  },
  'q-L09-015-12': {
    vignette: { en: 'A drowsy patient drifts toward coma on a hepatology ward.', ar: 'مريض نعسان ينجرف نحو غيبوبة بجناح كبد.' },
    optionRationales: [
      { en: 'Free walking risks falls when consciousness is reduced.', ar: 'المشي الحر يخاطر بسقوط عند انخفاض الوعي.' },
      { en: 'Sedatives deepen coma and mask neurological deterioration.', ar: 'المهدئات تعمق الغيبوبة وتخفي تدهوراً عصبياً خطيراً.' },
      { en: 'Correct — airway monitoring and close nursing supervision guard against aspiration.', ar: 'صحيح — مراقبة مجرى هواء وإشراف تمريضي قريب يحرسان ضد استنشاق.' },
      { en: 'A large meal risks aspiration with reduced consciousness.', ar: 'وجبة كبيرة تخاطر باستنشاق مع انخفاض مستوى الوعي.' },
    ],
  },
  // quiz-NV-L09-016 — Portal Hypertension and Esophageal Varices
  'q-L09-016-01': {
    vignette: { en: 'Scarred liver tissue resists blood flowing from the gut.', ar: 'نسيج كبد متندب يقاوم دماً متدفقاً من الأمعاء.' },
    optionRationales: [
      { en: 'Correct — resistance in the liver raises pressure in the portal vein.', ar: 'صحيح — المقاومة بالكبد ترفع الضغط في الوريد البابي.' },
      { en: 'Femoral vein pressure reflects leg drainage, not portal circulation.', ar: 'ضغط الوريد الفخذي يعكس تصريف ساق، لا دورة بابية.' },
      { en: 'Jugular distension reflects right heart pressure, not portal hypertension.', ar: 'انتفاخ الوداجي يعكس ضغط قلب أيمن، لا فرط بابي.' },
      { en: 'Radial vein pressure has no role in portal hypertension.', ar: 'ضغط الوريد الكعبري بلا دور بفرط الضغط البابي.' },
    ],
  },
  'q-L09-016-02': {
    vignette: { en: 'Dilated veins radiate outward from a patient umbilicus.', ar: 'أوردة متوسعة تشع للخارج من سرة مريض.' },
    optionRationales: [
      { en: 'Wheeze is airway narrowing, not a portal collateral sign.', ar: 'الصفير ضيق مجرى هواء، لا علامة جانبية بابية.' },
      { en: 'Correct — caput medusae shows dilated periumbilical collaterals from portal hypertension.', ar: 'صحيح — رأس الميدوسا يظهر جانبيات حول سرة متوسعة من فرط بابي.' },
      { en: 'Clubbing alone suggests lung or heart disease more than portal pressure.', ar: 'تعجر الأصابع وحده يوحي بمرض رئة أو قلب أكثر من بابي.' },
      { en: 'A rash does not demonstrate portosystemic collateral circulation.', ar: 'الطفح لا يظهر دورة جانبية بابية جهازية أبداً.' },
    ],
  },
  'q-L09-016-03': {
    vignette: { en: 'Blood vomits forcefully from known oesophageal varices in resus.', ar: 'دم يتقيأ بقوة من دوالي مريء معروفة بالإنعاش.' },
    optionRationales: [
      { en: 'Oral fluids risk aspiration and delay resuscitation in bleeding.', ar: 'سوائل فموية تخاطر باستنشاق وتؤخر إنعاشاً أثناء نزيف.' },
      { en: 'Food before endoscopy endangers airway and obscures the view.', ar: 'طعام قبل منظار يعرض مجرى هواء ويحجب الرؤية.' },
      { en: 'Correct — airway breathing circulation and large-bore access start variceal resuscitation.', ar: 'صحيح — مجرى هواء وتنفس ودورة ووصول واسع يبدآن إنعاش دوالي.' },
      { en: 'Discharge during variceal bleeding would be fatal neglect.', ar: 'الخروج أثناء نزيف دوالي إهمال قاتل للمريض.' },
    ],
  },
  'q-L09-016-04': {
    vignette: { en: 'Prophylaxis is prescribed after varices are found on endoscopy.', ar: 'وقاية توصف بعد إيجاد دوالي بالمنظار الداخلي.' },
    optionRationales: [
      { en: 'Insulin lowers glucose, not portal venous pressure.', ar: 'الأنسولين يخفض غلوكوزاً، لا ضغطاً وريدياً بابياً أبداً.' },
      { en: 'Furosemide treats fluid overload, not variceal bleeding prophylaxis.', ar: 'فوروسيميد يعالج فرط سوائل، لا وقاية نزيف دوالي.' },
      { en: 'Digoxin controls heart rate, without lowering portal pressure.', ar: 'ديغوكسين يضبط معدل قلب، دون خفض ضغط بابي.' },
      { en: 'Correct — propranolol lowers portal pressure and first variceal bleeding risk.', ar: 'صحيح — بروبرانولول يخفض ضغطاً بابياً وخطر أول نزيف دوالي.' },
    ],
  },
  'q-L09-016-05': {
    vignette: { en: 'An endoscopist treats bleeding oesophageal varices during emergency scope.', ar: 'طبيب منظار يعالج دوالي مريء نازفة بمنظار طارئ.' },
    optionRationales: [
      { en: 'Correct — band ligation mechanically obliterates varices to control and prevent bleeding.', ar: 'صحيح — ربط الشريط يطمس دوالي ميكانيكياً لضبط ومنع نزيف.' },
      { en: 'Skin grafting repairs surface wounds, not oesophageal varices.', ar: 'ترقيع جلد يصلح جروح سطح، لا دوالي مريء.' },
      { en: 'Dialysis replaces kidney function, unrelated to variceal treatment.', ar: 'غسيل كلى يستبدل وظيفة كلى، دون علاقة بعلاج دوالي.' },
      { en: 'Biopsy samples tissue; it does not stop variceal bleeding.', ar: 'خزعة تأخذ نسيجاً؛ لا توقف نزيف دوالي أبداً.' },
    ],
  },
  'q-L09-016-06': {
    vignette: { en: 'A vasoactive drug is started while endoscopy is arranged urgently.', ar: 'دواء فعال وعائياً يبدأ بينما يُرتب منظار عاجلاً.' },
    optionRationales: [
      { en: 'Adrenaline supports arrest and anaphylaxis, not portal inflow reduction.', ar: 'أدرينالين يدعم توقف قلب وحساسية، لا تقليل تدفق بابي.' },
      { en: 'Correct — terlipressin constricts splanchnic vessels and lowers portal inflow.', ar: 'صحيح — تيرليبريسين يقبض أوعية حشوية ويخفض تدفقاً بابياً وارداً.' },
      { en: 'Dopamine is an inotrope without selective splanchnic vasoconstriction benefit.', ar: 'دوبامين مقوٍ قلبي دون فائدة قبض حشوي انتقائي.' },
      { en: 'Atropine treats bradycardia, not variceal portal pressure.', ar: 'أتروبين يعالج بطء قلب، لا ضغط دوالي بابياً.' },
    ],
  },
  'q-L09-016-07': {
    vignette: { en: 'Transfusion targets are kept conservative during variceal bleeding resuscitation.', ar: 'أهداف نقل دم تبقى محافظة أثناء إنعاش نزيف دوالي.' },
    optionRationales: [
      { en: 'Transfusion raises circulating volume and pressure, not lowers it.', ar: 'نقل الدم يرفع حجم دورة وضغطاً، لا يخفضهما.' },
      { en: 'Fever can be a transfusion reaction, not the over-transfusion rationale.', ar: 'الحمى قد تكون تفاعل نقل، لا مبرر فرط نقل.' },
      { en: 'Correct — over-transfusion raises portal pressure, dislodging clots and triggering rebleeding.', ar: 'صحيح — فرط النقل يرفع ضغطاً بابياً، مزيلاً جلطات ومحفزاً إعادة نزيف.' },
      { en: 'Blood products support clotting rather than stopping it.', ar: 'منتجات الدم تدعم التخثر بدلاً من إيقافه أبداً.' },
    ],
  },
  'q-L09-016-08': {
    vignette: { en: 'New chest pain and swallowing difficulty follow variceal banding.', ar: 'ألم صدر جديد وصعوبة بلع يتبعان ربط دوالي.' },
    optionRationales: [
      { en: 'Mild thirst after fasting is expected and harmless.', ar: 'عطش خفيف بعد صيام متوقع وغير ضار عادة.' },
      { en: 'Better appetite signals recovery, not a banding complication.', ar: 'شهية أفضل تشير لتعافٍ، لا لمضاعفة ربط.' },
      { en: 'Walking again is encouraged recovery, not a complication.', ar: 'المشي مجدداً تعافٍ مشجع، لا مضاعفة مقلقة أبداً.' },
      { en: 'Correct — chest pain and dysphagia may signal ulceration, injury or perforation.', ar: 'صحيح — ألم صدر وعسر بلع قد يشيران لتقرح أو إصابة أو ثقب.' },
    ],
  },
  'q-L09-016-09': {
    vignette: { en: 'An enlarged spleen sequesters blood cells in portal hypertension.', ar: 'طحال متضخم يحجز خلايا دم بفرط ضغط بابي.' },
    optionRationales: [
      { en: 'Correct — hypersplenism sequesters and destroys platelets, causing thrombocytopenia.', ar: 'صحيح — فرط طحال يحجز ويدمر صفائح، مسبباً نقص صفائح.' },
      { en: 'High platelets contradict splenic sequestration in portal hypertension.', ar: 'صفائح عالية تناقض حجزاً طحالياً بفرط ضغط بابي.' },
      { en: 'Glycated haemoglobin reflects glucose control, not hypersplenism.', ar: 'الهيموغلوبين السكري يعكس ضبط غلوكوز، لا فرط طحال.' },
      { en: 'High calcium is unrelated to splenic platelet sequestration.', ar: 'كالسيوم عالٍ لا علاقة له بحجز صفائح طحالي.' },
    ],
  },
  'q-L09-016-10': {
    vignette: { en: 'Massive haematemesis with racing pulse arrives from varices.', ar: 'قيء دموي ضخم مع نبض متسارع يصل من دوالي.' },
    optionRationales: [
      { en: 'Oral fluids endanger airway and delay blood resuscitation.', ar: 'سوائل فموية تعرض مجرى هواء وتؤخر إنعاش دم.' },
      { en: 'Correct — start resuscitation and call for urgent endoscopy immediately.', ar: 'صحيح — ابدأ إنعاشاً واطلب منظاراً عاجلاً فوراً الآن.' },
      { en: 'Aspirin impairs platelets and worsens variceal bleeding.', ar: 'أسبرين يضعف صفائح ويفاقم نزيف دوالي خطيراً.' },
      { en: 'Observation alone lets hypovolaemic shock progress to death.', ar: 'مراقبة وحدها تترك صدمة نقص حجم تتقدم للموت.' },
    ],
  },
  'q-L09-016-11': {
    vignette: { en: 'Teach-back explores daily propranolol use for variceal prophylaxis.', ar: 'إعادة تعليم تستكشف استخدام بروبرانولول يومياً لوقاية دوالي.' },
    optionRationales: [
      { en: 'Stopping when well removes portal pressure protection abruptly.', ar: 'إيقاف عند تحسن يزيل حماية ضغط بابي فجأة.' },
      { en: 'Extra doses risk bradycardia and hypotension without benefit.', ar: 'جرعات إضافية تخاطر ببطء قلب وانخفاض ضغط دون فائدة.' },
      { en: 'Correct — do not stop suddenly; report dizziness from pulse and pressure lowering.', ar: 'صحيح — لا توقف فجأة؛ أبلغ دوخة من خفض نبض وضغط.' },
      { en: 'Pulse checks detect excessive beta blockade effects early.', ar: 'فحوص نبض تكشف آثار حجب بيتا مفرط مبكراً.' },
    ],
  },
  'q-L09-016-12': {
    vignette: { en: 'Confusion develops days after a major variceal bleed settles.', ar: 'تشوش يتطور بعد أيام من استقرار نزيف دوالي كبير.' },
    optionRationales: [
      { en: 'Anxiety alone does not explain confusion after gut blood load.', ar: 'قلق وحده لا يفسر تشوشاً بعد حمل دم معوي.' },
      { en: 'Hunger is minor beside ammonia from digested blood.', ar: 'جوع بسيط بجانب أمونيا من دم مهضوم.' },
      { en: 'Boredom never causes acute confusion after variceal bleeding.', ar: 'ملل لا يسبب تشوشاً حاداً بعد نزيف دوالي أبداً.' },
      { en: 'Correct — blood protein in gut triggers hepatic encephalopathy after bleeding.', ar: 'صحيح — بروتين دم بالأمعاء يحفز اعتلالاً كبدياً بعد نزيف.' },
    ],
  },
  // quiz-NV-L09-017 — Hepatitis: Types, Transmission and Nursing Care
  'q-L09-017-01': {
    vignette: { en: 'An outbreak follows contaminated food at a community gathering.', ar: 'تفشٍ يتبع طعاماً ملوثاً في تجمع مجتمعي كبير.' },
    optionRationales: [
      { en: 'Needles transmit blood-borne hepatitis B and C mainly.', ar: 'إبر تنقل التهاب كبد ب وج دموياً أساساً.' },
      { en: 'Correct — hepatitis A spreads faecal-orally through contaminated food or water.', ar: 'صحيح — التهاب كبد أ ينتشر برازياً فموياً بطعام أو ماء ملوث.' },
      { en: 'Mosquitoes transmit malaria and dengue, not hepatitis A.', ar: 'بعوض ينقل ملاريا وحمى ضنك، لا التهاب كبد أ.' },
      { en: 'Cough droplets do not carry hepatitis A virus.', ar: 'قطرات سعال لا تحمل فيروس التهاب كبد أ.' },
    ],
  },
  'q-L09-017-02': {
    vignette: { en: 'Healthcare workers are offered protection before clinical placements begin.', ar: 'عاملون صحيون يُعرض عليهم حماية قبل بدء تدريب سريري.' },
    optionRationales: [
      { en: 'Antibiotics treat bacteria, not hepatitis B virus infection.', ar: 'مضادات حيوية تعالج بكتيريا، لا عدوى فيروس كبد ب.' },
      { en: 'Fluids support illness but give no immunity against hepatitis B.', ar: 'سوائل تدعم مرضاً لكن بلا مناعة ضد كبد ب.' },
      { en: 'Correct — vaccination induces active immunity and long-term hepatitis B protection.', ar: 'صحيح — تطعيم يحفز مناعة فعالة وحماية طويلة من كبد ب.' },
      { en: 'Rest aids recovery, not prevention of hepatitis B.', ar: 'راحة تساعد تعافياً، لا وقاية من التهاب كبد ب.' },
    ],
  },
  'q-L09-017-03': {
    vignette: { en: 'Jaundice deepens and bathroom changes are reported by family.', ar: 'يرقان يعمق وتغيرات حمام تبلغها العائلة للممرضة.' },
    optionRationales: [
      { en: 'Clear urine contradicts bilirubin spilling into urine in jaundice.', ar: 'بول صافٍ يناقض انسكاب بيليروبين بالبول في يرقان.' },
      { en: 'Black stool means digested blood, not absent stool pigment.', ar: 'براز أسود يعني دماً مهضوماً، لا غياب صبغة براز.' },
      { en: 'Green urine is not the classic cholestatic jaundice change.', ar: 'بول أخضر ليس تغير يرقان ركودي كلاسيكياً أبداً.' },
      { en: 'Correct — dark urine and pale stool reflect conjugated bilirubin handling.', ar: 'صحيح — بول داكن وبراز شاحب يعكسان معالجة بيليروبين مقترن.' },
    ],
  },
  'q-L09-017-04': {
    vignette: { en: 'A patient asks whether hepatitis C can finally be cured.', ar: 'مريض يسأل إن كان التهاب كبد ج يُشفى أخيراً.' },
    optionRationales: [
      { en: 'Correct — direct-acting antivirals cure most hepatitis C patients nowadays.', ar: 'صحيح — مضادات فيروسات مباشرة تشفي معظم مرضى كبد ج حالياً.' },
      { en: 'Incurable described the old interferon era, not current therapy.', ar: 'غير قابل شفاء وصف عصر إنترفيرون قديم، لا علاجاً حالياً.' },
      { en: 'Steroids suppress immunity and can worsen viral hepatitis.', ar: 'ستيرويدات تكبت مناعة وقد تفاقم التهاب كبد فيروسي.' },
      { en: 'No vaccine exists yet against hepatitis C virus.', ar: 'لا لقاح موجود بعد ضد فيروس التهاب كبد ج.' },
    ],
  },
  'q-L09-017-05': {
    vignette: { en: 'A defective hepatitis virus appears only alongside another type.', ar: 'فيروس كبد معيب يظهر فقط بجانب نوع آخر.' },
    optionRationales: [
      { en: 'Hepatitis A replicates independently without hepatitis B help.', ar: 'التهاب كبد أ يتكاثر مستقلاً دون مساعدة كبد ب.' },
      { en: 'Correct — hepatitis D needs hepatitis B surface antigen to replicate.', ar: 'صحيح — التهاب كبد د يحتاج مستضد سطح كبد ب ليتكاثر.' },
      { en: 'Hepatitis E spreads faecal-orally and replicates alone.', ar: 'التهاب كبد هـ ينتشر برازياً فموياً ويتكاثر وحده.' },
      { en: 'Hepatitis C is blood-borne and independent of hepatitis B.', ar: 'التهاب كبد ج دموي ومستقل عن التهاب كبد ب.' },
    ],
  },
  'q-L09-017-06': {
    vignette: { en: 'A used needle pricks a nurse during sharps disposal.', ar: 'إبرة مستعملة توخز ممرضة أثناء التخلص من أدوات حادة.' },
    optionRationales: [
      { en: 'Ignoring exposure misses time-critical post-exposure prophylaxis decisions.', ar: 'تجاهل تعرض يفوت قرارات وقاية بعد تعرض حساسة زمنياً.' },
      { en: 'Hard squeezing traumatises tissue without reducing viral risk.', ar: 'عصر قوي يصدم نسيجاً دون تقليل خطر فيروسي.' },
      { en: 'Correct — wash, report and seek post-exposure advice immediately after needlestick.', ar: 'صحيح — اغسل وأبلغ واطلب نصيحة بعد تعرض فوراً بعد وخزة.' },
      { en: 'Continuing work delays assessment and prophylaxis window.', ar: 'مواصلة عمل تؤخر تقييماً ونافذة وقاية مهمة جداً.' },
    ],
  },
  'q-L09-017-07': {
    vignette: { en: 'Infection control advises precautions for hepatitis A diarrhoea.', ar: 'مكافحة عدوى تنصح باحتياطات لإسهال التهاب كبد أ.' },
    optionRationales: [
      { en: 'Airborne precautions suit tuberculosis and measles, not faecal-oral spread.', ar: 'احتياطات هوائية تناسب سلاً وحصبة، لا انتشاراً برازياً فموياً.' },
      { en: 'Droplet precautions alone miss enteric transmission route entirely.', ar: 'احتياطات قطرات وحدها تفوت طريق انتقال معوي كلياً.' },
      { en: 'No precautions invite ward outbreaks through contaminated hands.', ar: 'غياب احتياطات يدعو تفشي جناح عبر أيدٍ ملوثة.' },
      { en: 'Correct — standard and enteric precautions with hand hygiene block faecal-oral spread.', ar: 'صحيح — احتياطات قياسية ومعوية مع نظافة يد تحجب انتشاراً برازياً فموياً.' },
    ],
  },
  'q-L09-017-08': {
    vignette: { en: 'A baby is born to a mother with hepatitis B.', ar: 'طفل يولد لأم مصابة بالتهاب كبد ب.' },
    optionRationales: [
      { en: 'Correct — newborns of infected mothers receive vaccine plus immunoglobulin against vertical transmission.', ar: 'صحيح — مواليد أمهات مصابات يتلقون لقاحاً وغلوبولين مناعي ضد انتقال عمودي.' },
      { en: 'Healthy adults need vaccine, not routine immunoglobulin too.', ar: 'بالغون أصحاء يحتاجون لقاحاً، لا غلوبولين مناعي روتينياً أيضاً.' },
      { en: 'Older adults alone are not the combined prophylaxis group.', ar: 'مسنون وحدهم ليسوا مجموعة وقاية مركبة مستهدفة أبداً.' },
      { en: 'Children with colds gain nothing from hepatitis B immunoglobulin.', ar: 'أطفال بنزلات لا يستفيدون من غلوبولين كبد ب.' },
    ],
  },
  'q-L09-017-09': {
    vignette: { en: 'Medicine review warns about liver-toxic painkillers in hepatitis.', ar: 'مراجعة أدوية تحذر مسكنات سامة كبد بالتهاب كبد.' },
    optionRationales: [
      { en: 'Vitamin C at normal intake does not damage liver.', ar: 'فيتامين ج بتناول طبيعي لا يضر الكبد أبداً.' },
      { en: 'Correct — excess paracetamol causes severe hepatotoxicity, so amounts need monitoring.', ar: 'صحيح — باراسيتامول زائد يسبب سمية كبد شديدة، فالكميات تحتاج مراقبة.' },
      { en: 'Water supports hydration without hepatic toxicity risk.', ar: 'ماء يدعم ترطيباً دون خطر سمية كبدية أبداً.' },
      { en: 'Fibre aids bowels and does not injure hepatocytes.', ar: 'ألياف تساعد أمعاء ولا تصيب خلايا كبد.' },
    ],
  },
  'q-L09-017-10': {
    vignette: { en: 'Confusion and bruising emerge during acute hepatitis illness.', ar: 'تشوش وكدمات يظهران أثناء مرض التهاب كبد حاد.' },
    optionRationales: [
      { en: 'Reassurance misses failing synthetic and detoxifying liver function.', ar: 'طمأنينة تفوت فشل وظيفة كبد تركيبية وإزالة سموم.' },
      { en: 'Sedatives mask encephalopathy and worsen liver failure course.', ar: 'مهدئات تخفي اعتلالاً وتفاقم مسار فشل كبد.' },
      { en: 'Correct — report urgently for suspected acute liver failure assessment.', ar: 'صحيح — أبلغ عاجلاً لتقييم فشل كبد حاد مشتبه.' },
      { en: 'Fluids alone cannot reverse failing liver synthesis.', ar: 'سوائل وحدها لا تعكس فشل تركيب كبد أبداً.' },
    ],
  },
  'q-L09-017-11': {
    vignette: { en: 'Household contacts ask how to stay safe from hepatitis B.', ar: 'مخالطو منزل يسألون كيف يبقون آمنين من كبد ب.' },
    optionRationales: [
      { en: 'Isolation is unnecessary; blood precautions and vaccination protect contacts.', ar: 'عزل غير ضروري؛ احتياطات دم وتطعيم يحميان مخالطين.' },
      { en: 'No action leaves susceptible family unprotected against infection.', ar: 'غياب إجراء يترك عائلة حساسة دون حماية عدوى.' },
      { en: 'Sharing razors spreads blood-borne hepatitis B between household members.', ar: 'مشاركة شفرات تنشر كبد ب دموي بين أفراد منزل.' },
      { en: 'Correct — family should be screened and vaccinated against hepatitis B.', ar: 'صحيح — عائلة يجب فحصها وتطعيمها ضد التهاب كبد ب.' },
    ],
  },
  'q-L09-017-12': {
    vignette: { en: 'Teach-back checks hepatitis A prevention after discharge home.', ar: 'إعادة تعليم تفحص وقاية كبد أ بعد خروج منزل.' },
    optionRationales: [
      { en: 'Correct — handwashing and safe water eliminate faecal-oral hepatitis A transmission.', ar: 'صحيح — غسل يد وماء آمن يزيلان انتقال كبد أ برازياً فموياً.' },
      { en: 'Sharing cups risks saliva and faecal-oral contamination spread.', ar: 'مشاركة أكواب تخاطر بتلوث لعاب وبرازي فموي منتشر.' },
      { en: 'Skipping vaccines removes protection where hepatitis A vaccine offered.', ar: 'تخطي لقاحات يزيل حماية حيث يُعرض لقاح كبد أ.' },
      { en: 'Street food only increases contaminated food exposure risk.', ar: 'طعام شارع فقط يزيد خطر تعرض طعام ملوث.' },
    ],
  },
};
