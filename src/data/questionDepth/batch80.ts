/**
 * Phase 80 question depth, batch 80 — quiz-NV-L09-030 (Spinal Cord Injury: Assessment and Nursing Care), quiz-NV-L09-031 (Joint Replacement: Hip Replacement Nursing Care), quiz-NV-L09-032 (Joint Replacement: Knee Replacement Nursing Care), quiz-NV-L09-033 (Amputation: Assessment and Rehabilitation Nursing Care), quiz-NV-L09-034 (Skin Disorders: Eczema, Psoriasis and Dermatitis Care), quiz-NV-L09-035 (Pressure Injuries: Prevention, Staging and Management).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH80_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L09-030 — Spinal Cord Injury: Assessment and Nursing Care
  'q-L09-030-01': {
    vignette: { en: 'A rider lies unconscious after a motorcycle crash with suspected neck injury.', ar: 'راكب فاقد للوعي بعد حادث دراجة مع اشتباه إصابة رقبة.' },
    optionRationales: [
      { en: 'Tilting the head moves the cervical spine and can worsen cord damage.', ar: 'إمالة الرأس تحرك العمود الفقري العنقي وقد تفاقم تلف الحبل.' },
      { en: 'Flexing the neck forward compresses injured structures instead of protecting them.', ar: 'ثني الرقبة للأمام يضغط البنى المصابة بدل حمايتها جيداً.' },
      { en: 'Correct — jaw thrust lifts the tongue forward while keeping the neck still.', ar: 'صحيح — دفع الفك يرفع اللسان للأمام مع إبقاء الرقبة ثابتة.' },
      { en: 'Rotating the neck twists the injured spine and risks further cord injury.', ar: 'تدوير الرقبة يلوي العمود المصاب ويخاطر بمزيد من إصابة الحبل.' },
    ],
  },
  'q-L09-030-02': {
    vignette: { en: 'A young man cannot move arms or legs after a diving accident.', ar: 'شاب لا يستطيع تحريك ذراعيه أو ساقيه بعد حادث غوص.' },
    optionRationales: [
      { en: 'Legs only describes paraplegia from a lower spinal level injury.', ar: 'الساقان فقط تصف شللاً سفلياً من إصابة مستوى شوكي أدنى.' },
      { en: 'Arms alone would not explain trunk and leg weakness together here.', ar: 'الذراعان وحدهما لا تفسران ضعف الجذع والساقين معاً هنا.' },
      { en: 'Face movement comes from cranial nerves, not the spinal cord level.', ar: 'حركة الوجه تأتي من الأعصاب القحفية لا مستوى الحبل الشوكي.' },
      { en: 'Correct — cervical injury affects arms, trunk and legs, called tetraplegia.', ar: 'صحيح — إصابة عنقية تؤثر في الذراعين والجذع والساقين وتسمى شللاً رباعياً.' },
    ],
  },
  'q-L09-030-03': {
    vignette: { en: 'After spinal trauma the patient is warm, hypotensive and unusually slow-pulsed.', ar: 'بعد إصابة شوكية المريض دافئ ومنخفض الضغط وبطيء النبض بشكل غير معتاد.' },
    optionRationales: [
      { en: 'Correct — lost sympathetic tone dilates vessels and slows the heart rate.', ar: 'صحيح — فقدان النغمة الودية يوسع الأوعية ويبطئ معدل ضربات القلب.' },
      { en: 'Hypertension points away from neurogenic shock and toward dysreflexia instead.', ar: 'ارتفاع الضغط يبتعد عن الصدمة العصبية ويشير لخلل المنعكسات بدلاً.' },
      { en: 'Tachycardia fits bleeding shock, not unopposed vagal slowing here.', ar: 'تسارع القلب يناسب صدمة النزيف لا تباطؤ مبهمي غير معارض هنا.' },
      { en: 'Fever suggests infection, not acute loss of sympathetic vascular tone.', ar: 'الحمى تشير لعدوى لا فقدان حاد لنغمة الأوعية الودية.' },
    ],
  },
  'q-L09-030-04': {
    vignette: { en: 'Four nurses prepare to turn a patient with an unstable spine.', ar: 'أربع ممرضات يستعددن لقلب مريض عموده الفقري غير مستقر.' },
    optionRationales: [
      { en: 'Twisting the trunk shears the injured cord between vertebral levels.', ar: 'ليّ الجذع يقص الحبل المصاب بين مستويات الفقرات المختلفة.' },
      { en: 'Correct — log-rolling keeps head, trunk and legs aligned as one unit.', ar: 'صحيح — الدحرجة كجذع تبقي الرأس والجذع والساقين بمحاذاة وحدة واحدة.' },
      { en: 'Pulling on limbs drags the spine out of neutral alignment dangerously.', ar: 'سحب الأطراف يجر العمود خارج المحاذاة المحايدة بشكل خطير.' },
      { en: 'Sitting up flexes the spine before stability has been confirmed.', ar: 'الجلوس يثني العمود قبل تأكيد استقراره بشكل كافٍ وآمن.' },
    ],
  },
  'q-L09-030-05': {
    vignette: { en: 'A patient with thoracic injury suddenly develops pounding headache and flushing.', ar: 'مريض بإصابة صدرية يصاب فجأة بصداع نابض واحمرار وجه واضح.' },
    optionRationales: [
      { en: 'Hunger is not a noxious stimulus below the injury level.', ar: 'الجوع ليس منبهاً مؤذياً أسفل مستوى الإصابة الشوكية هنا.' },
      { en: 'Cold skin alone rarely triggers this exaggerated autonomic reflex response.', ar: 'برودة الجلد وحدها نادراً ما تثير استجابة المنعكس الذاتي المبالغ فيها.' },
      { en: 'Correct — a distended bladder is the commonest trigger of autonomic dysreflexia.', ar: 'صحيح — المثانة المتمددة هي المحفز الأشيع لخلل المنعكسات الذاتية.' },
      { en: 'Sleep does not generate the visceral stimulus driving this emergency.', ar: 'النوم لا يولد المنبه الحشوي الذي يقود هذه الحالة الطارئة.' },
    ],
  },
  'q-L09-030-06': {
    vignette: { en: 'Blood pressure surges with sweating above the level of injury.', ar: 'يرتفع ضغط الدم بشدة مع تعرق فوق مستوى الإصابة.' },
    optionRationales: [
      { en: 'Lying flat raises cerebral pressure further and worsens the crisis.', ar: 'الاستلقاء المسطح يرفع ضغط الدماغ أكثر ويفاقم الأزمة الحالية.' },
      { en: 'Fluids would add volume when pressure is already dangerously high.', ar: 'السوائل تضيف حجماً بينما الضغط مرتفع بشكل خطير أصلاً.' },
      { en: 'Sedation masks symptoms without removing the triggering visceral stimulus.', ar: 'التخدير يخفي الأعراض دون إزالة المنبه الحشوي المحفز للأزمة.' },
      { en: 'Correct — sit upright to lower pressure, then find and remove the trigger.', ar: 'صحيح — اجلسه منتصباً لخفض الضغط ثم ابحث عن المحفز وأزله.' },
    ],
  },
  'q-L09-030-07': {
    vignette: { en: 'Skin over the sacrum reddens in a patient who cannot feel pressure.', ar: 'جلد فوق العجز يحمر لدى مريض لا يشعر بالضغط إطلاقاً.' },
    optionRationales: [
      { en: 'Correct — regular turning relieves pressure before ischaemic skin injury develops.', ar: 'صحيح — القلب المنتظم يخفف الضغط قبل تطور إصابة جلد إقفارية.' },
      { en: 'Gout affects joints from urate crystals, not sustained skin pressure.', ar: 'النقرس يؤثر في المفاصل من بلورات اليورات لا ضغط جلد مستمر.' },
      { en: 'Asthma is airway inflammation unrelated to repositioning schedules on wards.', ar: 'الربو التهاب مجرى هواء لا علاقة له بجداول إعادة الوضع بالأجنحة.' },
      { en: 'Anaemia reflects haemoglobin loss, not pressure over bony prominences.', ar: 'فقر الدم يعكس فقدان الهيموغلوبين لا ضغطاً فوق نتوءات عظمية.' },
    ],
  },
  'q-L09-030-08': {
    vignette: { en: 'Bladder care is planned for long-term spinal rehabilitation at home.', ar: 'تُخطط رعاية المثانة لإعادة تأهيل شوكي طويل الأمد بالمنزل.' },
    optionRationales: [
      { en: 'A permanent catheter raises infection and stone risk over time.', ar: 'القسطرة الدائمة ترفع خطر العدوى والحصوات مع مرور الوقت.' },
      { en: 'Correct — intermittent catheterisation empties the bladder with lower infection risk.', ar: 'صحيح — القسطرة المتقطعة تفرغ المثانة بخطر عدوى أقل نسبياً.' },
      { en: 'No management invites retention, reflux and dangerous bladder distension episodes.', ar: 'غياب التدبير يدعو للاحتباس والارتجاع ونوبات تمدد مثانة خطيرة.' },
      { en: 'Tight clamping traps urine and can provoke autonomic dysreflexia attacks.', ar: 'المشبك الضيق يحبس البول وقد يثير نوبات خلل منعكسات ذاتية.' },
    ],
  },
  'q-L09-030-09': {
    vignette: { en: 'Breathing weakens after a fracture high in the neck region.', ar: 'يضعف التنفس بعد كسر عالٍ في منطقة الرقبة الأمامية.' },
    optionRationales: [
      { en: 'Hearing pathways run through cranial nerves above this injury level.', ar: 'مسارات السمع تمر عبر أعصاب قحفية فوق مستوى الإصابة هذا.' },
      { en: 'Taste fibres travel in cranial nerves, not cervical cord segments.', ar: 'ألياف التذوق تسير في أعصاب قحفية لا قطاعات حبل عنقية.' },
      { en: 'Correct — phrenic nerve involvement can paralyse the diaphragm and stop breathing.', ar: 'صحيح — إصابة العصب الحجابي قد تشل الحجاب الحاجز وتوقف التنفس.' },
      { en: 'Vision depends on optic pathways inside the skull, not neck cord.', ar: 'الرؤية تعتمد مسارات بصرية داخل الجمجمة لا حبل الرقبة.' },
    ],
  },
  'q-L09-030-10': {
    vignette: { en: 'Headache, sweating and very high pressure strike a thoracic injury patient.', ar: 'صداع وتعرق وضغط مرتفع جداً يصيب مريض إصابة صدرية.' },
    optionRationales: [
      { en: 'Lying flat would drive intracranial pressure even higher during dysreflexia.', ar: 'الاستلقاء المسطح يدفع ضغط داخل الجمجمة أعلى أثناء خلل المنعكسات.' },
      { en: 'A sedative hides warning signs while bladder or bowel stays distended.', ar: 'المهدئ يخفي علامات التحذير بينما المثانة أو الأمعاء متمددة.' },
      { en: 'Waiting risks stroke or seizure from uncontrolled severe hypertension here.', ar: 'الانتظار يخاطر بسكتة أو نوبة من ارتفاع ضغط شديد غير مضبوط.' },
      { en: 'Correct — sit up, check catheter and bowel, and escalate immediately.', ar: 'صحيح — اجلسه وافحص القسطرة والأمعاء وصعّد الحالة فوراً الآن.' },
    ],
  },
  'q-L09-030-11': {
    vignette: { en: 'Urine stops draining and the catheter tubing is visibly kinked.', ar: 'يتوقف تصريف البول وأنبوب القسطرة مثني بشكل واضح تماماً.' },
    optionRationales: [
      { en: 'Correct — unkinking the catheter drains the bladder and removes the trigger.', ar: 'صحيح — فك ثني القسطرة يصرف المثانة ويزيل المحفز الخطر.' },
      { en: 'A laxative treats bowel loading, not a mechanically blocked catheter.', ar: 'الملين يعالج تحميل الأمعاء لا قسطرة مسدودة ميكانيكياً بالثني.' },
      { en: 'Extra fluids fill a bladder that still cannot drain out.', ar: 'سوائل إضافية تملأ مثانة ما زالت عاجزة عن التصريف للخارج.' },
      { en: 'Ignoring retention invites dysreflexia, infection and kidney damage over time.', ar: 'تجاهل الاحتباس يدعو لخلل منعكسات وعدوى وتلف كلى مع الوقت.' },
    ],
  },
  'q-L09-030-12': {
    vignette: { en: 'A newly injured patient asks tearfully whether life can improve again.', ar: 'مريض مصاب حديثاً يسأل باكياً إن كانت الحياة ستتحسن مجدداً.' },
    optionRationales: [
      { en: 'Dismissing fear destroys trust needed for long rehabilitation work ahead.', ar: 'رفض الخوف يدمر الثقة اللازمة لعمل إعادة تأهيل طويل قادم.' },
      { en: 'Correct — honest support with early psychology input aids adjustment and coping.', ar: 'صحيح — دعم صادق مع تدخل نفسي مبكر يساعد التكيف والتعامل.' },
      { en: 'Avoiding the topic leaves grief unspoken and harder to process.', ar: 'تجنب الموضوع يترك الحزن غير منطوق وأصعب في المعالجة النفسية.' },
      { en: 'Promising full recovery is dishonest and undermines realistic goal setting.', ar: 'وعد الشفاء الكامل غير صادق ويقوض وضع أهداف واقعية مناسبة.' },
    ],
  },
  // quiz-NV-L09-031 — Joint Replacement: Hip Replacement Nursing Care
  'q-L09-031-01': {
    vignette: { en: 'An older woman cannot dress or walk despite months of conservative care.', ar: 'امرأة مسنة لا تستطيع اللبس أو المشي رغم أشهر علاج محافظ.' },
    optionRationales: [
      { en: 'Mild stiffness alone never justifies major prosthetic joint surgery risks.', ar: 'تيبس خفيف وحده لا يبرر مخاطر جراحة مفصل صناعي كبرى أبداً.' },
      { en: 'A common cold has no bearing on hip joint replacement decisions.', ar: 'نزلة برد شائعة لا علاقة لها بقرارات استبدال مفصل الورك.' },
      { en: 'Cough is a respiratory symptom, not an indication for hip surgery.', ar: 'السعال عرض تنفسي لا داعٍ لجراحة ورك صناعي إطلاقاً هنا.' },
      { en: 'Correct — severe pain with disability after failed conservative treatment indicates replacement.', ar: 'صحيح — ألم شديد مع إعاقة بعد فشل علاج محافظ يشير للاستبدال.' },
    ],
  },
  'q-L09-031-02': {
    vignette: { en: 'After posterior hip surgery the patient reaches toward her shoes.', ar: 'بعد جراحة ورك خلفية تصل المريضة نحو حذائها للبس.' },
    optionRationales: [
      { en: 'Correct — flexion beyond a right angle can lever the prosthesis out posteriorly.', ar: 'صحيح — ثني يتجاوز زاوية قائمة قد يخلع الطرف الصناعي خلفياً.' },
      { en: 'Walking with aids is encouraged early to prevent clots and stiffness.', ar: 'المشي بمساعدات مشجع مبكراً لمنع الجلطات والتيبس بعد الجراحة.' },
      { en: 'Lying on the back with abduction is a safe resting position.', ar: 'الاستلقاء على الظهر مع إبعاد وضع راحة آمن مناسب.' },
      { en: 'Deep breathing protects the lungs and never threatens the new hip.', ar: 'تنفس عميق يحمي الرئتين ولا يهدد الورك الجديد أبداً.' },
    ],
  },
  'q-L09-031-03': {
    vignette: { en: 'Toileting is planned before discharge after total hip replacement surgery.', ar: 'يُخطط لاستخدام المرحاض قبل الخروج بعد جراحة استبدال ورك كلي.' },
    optionRationales: [
      { en: 'A low chair forces deep hip flexion past the safe limit.', ar: 'كرسي منخفض يجبر ثني ورك عميقاً يتجاوز الحد الآمن المسموح.' },
      { en: 'Correct — a raised seat keeps the hip angle open and safer.', ar: 'صحيح — مقعد مرتفع يبقي زاوية الورك مفتوحة وأكثر أماناً.' },
      { en: 'A soft sofa sinks low and encourages dangerous hip flexion.', ar: 'أريكة لينة تغوص منخفضاً وتشجع ثني ورك خطيراً بعد العملية.' },
      { en: 'A floor cushion demands extreme flexion and difficult unsafe rising.', ar: 'وسادة أرضية تتطلب ثنياً شديداً ونهوضاً صعباً غير آمن إطلاقاً.' },
    ],
  },
  'q-L09-031-04': {
    vignette: { en: 'Leg exercises begin while anticoagulant prophylaxis is prescribed after surgery.', ar: 'تبدأ تمارين ساق بينما يوصف وقاية مضادة للتخثر بعد الجراحة.' },
    optionRationales: [
      { en: 'Bed rest pools venous blood and sharply raises thrombosis risk postoperatively.', ar: 'راحة سرير تجمع دماً وريدياً وترفع خطر تخثر بشدة بعد العملية.' },
      { en: 'Crossing legs compresses veins and also risks prosthesis dislocation here.', ar: 'تقاطع الساقين يضغط الأوردة ويخاطر أيضاً بخلع الطرف الصناعي هنا.' },
      { en: 'Correct — anticoagulation plus mobilisation attacks clot formation from two directions.', ar: 'صحيح — مضاد تخثر مع تحريك يهاجم تكون جلطة من اتجاهين.' },
      { en: 'Withholding fluids thickens blood and worsens venous stasis after surgery.', ar: 'حجب السوائل يثخن الدم ويفاقم ركوداً وريدياً بعد الجراحة الكبرى.' },
    ],
  },
  'q-L09-031-05': {
    vignette: { en: 'A sudden pop leaves the operated leg short and rotated inward.', ar: 'فرقعة مفاجئة تترك الساق المجراة قصيرة ومدورة للداخل بوضوح.' },
    optionRationales: [
      { en: 'Normal healing never suddenly shortens and rotates the operated leg.', ar: 'شفاء طبيعي لا يقصر ويدير الساق المجراة فجأة أبداً إطلاقاً.' },
      { en: 'Gout inflames a joint gradually, without this mechanical leg deformity.', ar: 'النقرس يلهب مفصلاً تدريجياً دون تشوه ساق ميكانيكي كهذا تماماً.' },
      { en: 'Muscle ache does not change leg length or rotation suddenly.', ar: 'ألم عضلي لا يغير طول ساق أو دورانها بشكل مفاجئ.' },
      { en: 'Correct — sudden pain, shortening and rotation signal prosthesis dislocation needing urgency.', ar: 'صحيح — ألم مفاجئ وقصر ودوران يشير لخلع طرف يحتاج عجلة.' },
    ],
  },
  'q-L09-031-06': {
    vignette: { en: 'An abduction pillow sits between the knees after hip replacement surgery.', ar: 'وسادة إبعاد تجلس بين الركبتين بعد جراحة استبدال الورك الصناعي.' },
    optionRationales: [
      { en: 'Correct — keeping legs apart prevents adduction that could dislocate the prosthesis.', ar: 'صحيح — إبقاء ساقين متباعدتين يمنع تقريباً قد يخلع الطرف الصناعي.' },
      { en: 'The pillow prevents rotation rather than deliberately causing harmful rotation.', ar: 'الوسادة تمنع الدوران بدل إحداث دوران ضار عمداً بالمفصل الجديد.' },
      { en: 'It limits flexion; it is never used to increase flexion.', ar: 'تحد من الثني ولا تستخدم أبداً لزيادة ثني الورك المجرى.' },
      { en: 'Warmth is incidental; alignment protection is the pillow\'s real purpose.', ar: 'الدفء عرضي وحماية المحاذاة هي غرض الوسادة الحقيقي الأساسي.' },
    ],
  },
  'q-L09-031-07': {
    vignette: { en: 'The hip wound grows hot with discharge while temperature rises.', ar: 'جرح الورك يصبح ساخناً مع إفراز بينما ترتفع حرارة الجسم.' },
    optionRationales: [
      { en: 'Mild bruising is expected after surgery and settles without treatment.', ar: 'كدمات خفيفة متوقعة بعد جراحة وتزول دون علاج خاص عادة.' },
      { en: 'Correct — spreading redness, discharge and fever together suggest wound infection.', ar: 'صحيح — احمرار منتشر وإفراز وحمى معاً تشير لعدوى جرح واضحة.' },
      { en: 'A dry scab shows surface healing, not active bacterial infection.', ar: 'قشرة جافة تظهر شفاء سطحياً لا عدوى بكتيرية نشطة حالياً.' },
      { en: 'Itch alone commonly reflects healing skin or dressing sensitivity here.', ar: 'حكة وحدها تعكس عادة جلداً يشفى أو حساسية ضمادة هنا.' },
    ],
  },
  'q-L09-031-08': {
    vignette: { en: 'One calf swells and aches several days after hip surgery.', ar: 'ساق واحدة تتورم وتؤلم بعد أيام من جراحة الورك الصناعي.' },
    optionRationales: [
      { en: 'Unilateral calf swelling after surgery is never dismissed as normal.', ar: 'تورم ساق أحادي بعد جراحة لا يرفض كطبيعي أبداً إطلاقاً.' },
      { en: 'Hunger does not explain a painful swollen calf after operation.', ar: 'الجوع لا يفسر ساقاً مؤلمة متورمة بعد عملية جراحية كبرى.' },
      { en: 'Correct — calf pain with swelling suggests deep vein thrombosis needing assessment.', ar: 'صحيح — ألم ساق مع تورم يشير لتخثر وريدي عميق يحتاج تقييماً.' },
      { en: 'Cold surroundings would affect both legs, not one painful calf.', ar: 'محيط بارد يؤثر في ساقين لا ساق مؤلمة واحدة فقط.' },
    ],
  },
  'q-L09-031-09': {
    vignette: { en: 'Physiotherapy arrives the morning after an uncomplicated hip replacement operation.', ar: 'علاج طبيعي يصل صباح ما بعد عملية استبدال ورك غير معقدة.' },
    optionRationales: [
      { en: 'Waiting weeks invites clots, stiffness, pneumonia and muscle wasting rapidly.', ar: 'انتظار أسابيع يدعو جلطات وتيبساً والتهاب رئة وهزال عضلات بسرعة.' },
      { en: 'A month immobile would undo much of the surgical benefit gained.', ar: 'شهر بلا حركة يلغي كثيراً من فائدة جراحية محققة أصلاً.' },
      { en: 'Never mobilising contradicts the entire purpose of replacing the joint.', ar: 'عدم التحريك أبداً يناقض غرض استبدال المفصل كله من الأساس.' },
      { en: 'Correct — mobilising the same or next day speeds recovery and prevents complications.', ar: 'صحيح — تحريك بنفس اليوم أو التالي يسرع تعافياً ويمنع مضاعفات.' },
    ],
  },
  'q-L09-031-10': {
    vignette: { en: 'Sudden chest pain and breathlessness strike two days after hip surgery.', ar: 'ألم صدر مفاجئ وضيق نفس يصيب بعد يومين من جراحة ورك.' },
    optionRationales: [
      { en: 'Correct — oxygen and urgent escalation treat possible pulmonary embolism without delay.', ar: 'صحيح — أكسجين وتصعيد عاجل يعالجان انصماماً رئوياً محتملاً دون تأخير.' },
      { en: 'Analgesia alone masks a potentially fatal embolism while waiting passively.', ar: 'مسكن وحده يخفي انصماماً قاتلاً محتملاً أثناء انتظار سلبي خطير.' },
      { en: 'Walking increases oxygen demand and could collapse an embolism patient.', ar: 'مشي يزيد طلب أكسجين وقد ينهار مريض انصمام رئوي فجأة.' },
      { en: 'Fluids do not dissolve a clot obstructing pulmonary arteries acutely.', ar: 'سوائل لا تذيب جلطة تسد شرايين رئوية بشكل حاد خطير.' },
    ],
  },
  'q-L09-031-11': {
    vignette: { en: 'Seated after hip replacement, the patient crosses her legs comfortably.', ar: 'جالسة بعد استبدال ورك، تقاطع المريضة ساقيها بارتياح واضح تماماً.' },
    optionRationales: [
      { en: 'Ignoring adduction risks dislocation of the still-healing prosthetic hip joint.', ar: 'تجاهل تقريب يخاطر بخلع مفصل ورك صناعي ما زال يشفى.' },
      { en: 'Correct — teach precautions and reposition legs into safe abducted alignment.', ar: 'صحيح — علّم احتياطات وأعد وضع ساقين بمحاذاة مبعدة آمنة.' },
      { en: 'Scolding shames without teaching the safe movement pattern needed daily.', ar: 'توبيخ يخجل دون تعليم نمط حركة آمن مطلوب يومياً بالمنزل.' },
      { en: 'Hurried moving could itself lever the prosthesis out of place.', ar: 'تحريك متعجل قد يخلع الطرف الصناعي من مكانه بنفسه.' },
    ],
  },
  'q-L09-031-12': {
    vignette: { en: 'Discharge teaching is checked before the hip patient goes home.', ar: 'يُفحص تعليم الخروج قبل عودة مريضة ورك للمنزل بأمان.' },
    optionRationales: [
      { en: 'Bed rest at home raises clot and stiffness risk unnecessarily.', ar: 'راحة سرير بالمنزل ترفع خطر جلطة وتيبس دون ضرورة طبية.' },
      { en: 'Skipping follow-up misses loosening, infection and recovery problems early on.', ar: 'تخطي متابعة يفوت ارتخاء وعدوى ومشكلات تعافٍ مبكراً جداً.' },
      { en: 'Correct — precautions, exercises, wound care and warning signs enable safe recovery.', ar: 'صحيح — احتياطات وتمارين وعناية جرح وعلامات تحذير تمكن تعافياً آمناً.' },
      { en: 'Heavy lifting overloads the new joint and risks dislocation early.', ar: 'رفع ثقيل يحمل مفصلاً جديداً فوق طاقته ويخاطر بخلع مبكر.' },
    ],
  },
  // quiz-NV-L09-032 — Joint Replacement: Knee Replacement Nursing Care
  'q-L09-032-01': {
    vignette: { en: 'Weeks before knee surgery, strength training and education sessions begin.', ar: 'أسابيع قبل جراحة ركبة تبدأ جلسات تقوية عضلات وتعليم للمريض.' },
    optionRationales: [
      { en: 'Correct — exercising and preparing before surgery improves strength and postoperative recovery.', ar: 'صحيح — تمرين وتحضير قبل جراحة يحسن قوة وتعافياً بعد العملية.' },
      { en: 'Resting beforehand weakens quadriceps needed for walking after knee replacement.', ar: 'راحة قبلها تضعف عضلات فخذ لازمة للمشي بعد استبدال ركبة.' },
      { en: 'Surgery alone ignores preparation that measurably improves functional outcomes afterwards.', ar: 'جراحة وحدها تتجاهل تحضيراً يحسن نتائج وظيفية بشكل قابل للقياس لاحقاً.' },
      { en: 'Medication alone cannot build muscle reserve or teach recovery expectations.', ar: 'دواء وحده لا يبني احتياطي عضلات أو يعلم توقعات تعافٍ.' },
    ],
  },
  'q-L09-032-02': {
    vignette: { en: 'The knee patient stands with a frame soon after surgery.', ar: 'مريضة ركبة تقف بإطار مشي بعد جراحة بوقت قصير.' },
    optionRationales: [
      { en: 'A month in bed guarantees stiffness, clots and profound muscle loss.', ar: 'شهر بالسرير يضمن تيبساً وجلطات وفقدان عضلات عميقاً جداً للمريضة.' },
      { en: 'Correct — walking the same or next day prevents clots and stiffness.', ar: 'صحيح — مشي بنفس اليوم أو التالي يمنع جلطات وتيبس مفصل.' },
      { en: 'Six weeks delay lets scar tissue lock the new knee stiff.', ar: 'تأخير ستة أسابيع يتيح نسيج ندبي يقفل ركبة جديدة متيبسة.' },
      { en: 'Never walking defeats the mobility goal of knee replacement entirely.', ar: 'عدم مشي أبداً يهزم هدف حركة استبدال ركبة كلياً تماماً.' },
    ],
  },
  'q-L09-032-03': {
    vignette: { en: 'Ice packs and pillows elevate the swollen knee after replacement.', ar: 'كمادات ثلج ووسائد ترفع ركبة متورمة بعد عملية استبدال مفصل.' },
    optionRationales: [
      { en: 'Fever needs infection assessment; ice on knee does not treat it.', ar: 'حمى تحتاج تقييم عدوى وثلج ركبة لا يعالجها أبداً إطلاقاً.' },
      { en: 'Cough arises from lungs, untouched by local knee cooling measures.', ar: 'سعال ينشأ من رئتين لا تمسه إجراءات تبريد ركبة موضعية.' },
      { en: 'Correct — cold and elevation reduce swelling and ease postoperative knee pain.', ar: 'صحيح — برودة ورفع يقللان تورماً ويخففان ألم ركبة بعد عملية.' },
      { en: 'Body weight does not fall from icing an operated knee.', ar: 'وزن جسم لا ينخفض من وضع ثلج على ركبة مجراة.' },
    ],
  },
  'q-L09-032-04': {
    vignette: { en: 'Flexion is measured daily as discharge from knee surgery approaches.', ar: 'يُقاس ثني يومياً مع اقتراب خروج من جراحة ركبة صناعية.' },
    optionRationales: [
      { en: 'Ten degrees barely bends enough for sitting or stair climbing.', ar: 'عشر درجات بالكاد تثني كفاية لجلوس أو صعود درج منزلي.' },
      { en: 'A straight leg cannot bend to that impossible anatomical extreme.', ar: 'ساق مستقيمة لا تثني لذلك الحد التشريحي المستحيل تماماً أبداً.' },
      { en: 'Zero degrees means a locked straight knee, not functional flexion.', ar: 'صفر درجة يعني ركبة مستقيمة مقفلة لا ثنياً وظيفياً مفيداً.' },
      { en: 'Correct — about a right angle of flexion enables sitting and stairs.', ar: 'صحيح — نحو زاوية قائمة من ثني تمكن جلوساً وصعود درج.' },
    ],
  },
  'q-L09-032-05': {
    vignette: { en: 'The foot drags and cannot lift after knee replacement surgery.', ar: 'قدم تجر ولا تستطيع رفعاً بعد جراحة استبدال ركبة صناعية.' },
    optionRationales: [
      { en: 'Correct — peroneal nerve injury near the fibular head causes foot drop.', ar: 'صحيح — إصابة عصب شظوي قرب رأس شظية تسبب سقوط قدم واضحاً.' },
      { en: 'New inability to dorsiflex is never normal after knee surgery.', ar: 'عجز جديد عن ثني ظهري ليس طبيعياً بعد جراحة ركبة أبداً.' },
      { en: 'Gout attacks joints with inflammation, not isolated dorsiflexion weakness pattern.', ar: 'نقرس يهاجم مفاصل بالتهاب لا نمط ضعف ثني ظهري معزول.' },
      { en: 'Infection would show wound heat and fever, not pure foot drop.', ar: 'عدوى تظهر حرارة جرح وحمى لا سقوط قدم نقياً وحده.' },
    ],
  },
  'q-L09-032-06': {
    vignette: { en: 'One calf becomes swollen and tender after knee replacement surgery.', ar: 'ساق واحدة تصبح متورمة وحساسة بعد جراحة استبدال ركبة صناعية.' },
    optionRationales: [
      { en: 'Gout usually strikes a joint, not the whole swollen calf.', ar: 'نقرس يصيب مفصلاً عادة لا ساقاً متورمة كاملة بعد عملية.' },
      { en: 'Correct — unilateral calf swelling suggests deep vein thrombosis needing urgent assessment.', ar: 'صحيح — تورم ساق أحادي يشير لتخثر وريدي عميق يحتاج تقييماً عاجلاً.' },
      { en: 'Asthma narrows airways and does not swell one postoperative calf.', ar: 'ربو يضيق مجاري هواء ولا يورم ساقاً واحدة بعد عملية.' },
      { en: 'Anaemia causes pallor and fatigue, not focal calf swelling tenderness.', ar: 'فقر دم يسبب شحوباً وتعباً لا تورم ساق موضعياً مؤلماً.' },
    ],
  },
  'q-L09-032-07': {
    vignette: { en: 'Pain relief is timed before the physiotherapy session begins today.', ar: 'يُوقت تخفيف ألم قبل بدء جلسة علاج طبيعي اليوم بالمستشفى.' },
    optionRationales: [
      { en: 'Sleepiness is a side effect, never the goal before exercises.', ar: 'نعاس أثر جانبي لا هدف أبداً قبل تمارين علاج طبيعي.' },
      { en: 'Blood pressure lowering is not why analgesia precedes knee physiotherapy.', ar: 'خفض ضغط دم ليس سبب سبق مسكن لعلاج ركبة طبيعي.' },
      { en: 'Correct — controlled pain lets the patient move and prevents stiffness developing.', ar: 'صحيح — ألم مضبوط يتيح مريضاً يتحرك ويمنع تطور تيبس مفصل.' },
      { en: 'Nausea treatment uses antiemetics, not pre-physiotherapy analgesic timing strategies here.', ar: 'علاج غثيان يستخدم مضادات قيء لا استراتيجيات توقيت مسكن قبل علاج.' },
    ],
  },
  'q-L09-032-08': {
    vignette: { en: 'Long-term activity choices are discussed at knee replacement follow-up clinic.', ar: 'تُناقش خيارات نشاط طويل أمد بعيادة متابعة استبدال ركبة صناعية.' },
    optionRationales: [
      { en: 'Walking is low impact and actively encouraged for prosthesis health.', ar: 'مشي منخفض تأثير ومشجع بنشاط لصحة طرف صناعي مزروع بالركبة.' },
      { en: 'Cycling strengthens muscles without pounding the prosthetic joint surfaces repeatedly.', ar: 'دراجة تقوي عضلات دون ضرب أسطح مفصل صناعي بشكل متكرر.' },
      { en: 'Swimming unloads the knee while maintaining fitness and muscle strength.', ar: 'سباحة تخفف حمل ركبة مع حفظ لياقة وقوة عضلات جيدة.' },
      { en: 'Correct — high-impact sports accelerate wear and loosening of knee prostheses.', ar: 'صحيح — رياضات عالية تأثير تسرع تآكل وارتخاء أطراف ركبة صناعية.' },
    ],
  },
  'q-L09-032-09': {
    vignette: { en: 'A patient asks how long the new knee should last.', ar: 'مريضة تسأل كم سيدوم ركبتها الجديدة الصناعية عادة بالسنوات.' },
    optionRationales: [
      { en: 'Correct — many knee prostheses function well for fifteen to twenty years.', ar: 'صحيح — أطراف ركبة كثيرة تعمل جيداً خمس عشرة لعشرين سنة.' },
      { en: 'One year would make major replacement surgery hardly worthwhile for most.', ar: 'سنة واحدة تجعل جراحة استبدال كبرى بالكاد جديرة لمعظم مرضى.' },
      { en: 'Three years understates modern prosthesis survival shown in registry data.', ar: 'ثلاث سنوات تقلل بقاء طرف حديث تظهره بيانات سجلات وطنية.' },
      { en: 'Sixty years far exceeds expected wear life of prosthetic components.', ar: 'ستون سنة تتجاوز بكثير عمر تآكل متوقع لمكونات طرف صناعي.' },
    ],
  },
  'q-L09-032-10': {
    vignette: { en: 'Fever with a hot red discharging knee wound appears postoperatively.', ar: 'حمى مع جرح ركبة ساخن أحمر مفرز تظهر بعد عملية جراحية.' },
    optionRationales: [
      { en: 'Ice may soothe surface pain but never treats prosthetic infection.', ar: 'ثلج قد يهدئ ألم سطح لكن لا يعالج عدوى طرف أبداً.' },
      { en: 'Correct — report suspected deep infection urgently before joint destruction progresses.', ar: 'صحيح — أبلغ عدوى عميقة مشتبهة عاجلاً قبل تقدم تدمير مفصل.' },
      { en: 'Delay lets bacteria colonise the prosthesis and destroy surrounding bone.', ar: 'تأخير يتيح بكتيريا تستعمر طرفاً وتدمر عظماً محيطاً به تدريجياً.' },
      { en: 'Fluids alone cannot sterilise an infected prosthetic knee joint space.', ar: 'سوائل وحدها لا تعقم مساحة مفصل ركبة صناعي مصاب بعدوى.' },
    ],
  },
  'q-L09-032-11': {
    vignette: { en: 'Pain makes the patient refuse knee exercises this morning entirely.', ar: 'ألم يجعل مريضة ترفض تمارين ركبة هذا صباح كلياً تماماً.' },
    optionRationales: [
      { en: 'Bed rest guarantees stiffness and clot risk after knee replacement.', ar: 'راحة سرير تضمن تيبساً وخطر جلطة بعد استبدال ركبة صناعية.' },
      { en: 'Forcing movement traumatises tissue and destroys trust in rehabilitation team.', ar: 'إجبار حركة يصدم نسيجاً ويدمر ثقة بفريق إعادة تأهيل كامل.' },
      { en: 'Correct — optimise analgesia first, then encourage gradual achievable activity steps.', ar: 'صحيح — حسّن مسكناً أولاً ثم شجع خطوات نشاط تدريجية قابلة تحقيق.' },
      { en: 'Ignoring refusal lets contracture form while pain remains untreated daily.', ar: 'تجاهل رفض يتيح تكون تقفع بينما ألم يبقى غير معالج يومياً.' },
    ],
  },
  'q-L09-032-12': {
    vignette: { en: 'Teach-back checks understanding before knee replacement discharge home today.', ar: 'إعادة شرح تفحص فهماً قبل خروج استبدال ركبة للمنزل اليوم.' },
    optionRationales: [
      { en: 'Kneeling stresses the prosthesis and wound, so it is discouraged.', ar: 'ركوع يجهد طرفاً وجرحاً لذا غير مشجع بعد عملية ركبة.' },
      { en: 'Skipping exercises invites permanent stiffness in the new knee joint.', ar: 'تخطي تمارين يدعو تيبساً دائماً بمفصل ركبة جديد صناعي مزروع.' },
      { en: 'Ignoring fever could miss prosthetic infection until joint damage advances.', ar: 'تجاهل حمى قد يفوت عدوى طرف حتى يتقدم تلف مفصل.' },
      { en: 'Correct — exercising and reporting calf swelling show safe recovery understanding.', ar: 'صحيح — تمرين وإبلاغ تورم ساق يظهران فهم تعافٍ آمن صحيح.' },
    ],
  },
  // quiz-NV-L09-033 — Amputation: Assessment and Rehabilitation Nursing Care
  'q-L09-033-01': {
    vignette: { en: 'A diabetic foot ulcer progresses despite revascularisation attempts and antibiotics.', ar: 'قرحة قدم سكري تتقدم رغم محاولات إعادة تروية ومضادات حيوية.' },
    optionRationales: [
      { en: 'Asthma affects airways and never starves a foot of blood.', ar: 'ربو يؤثر مجاري هواء ولا يجوع قدماً من دم أبداً.' },
      { en: 'Correct — arterial disease with diabetes destroys perfusion and tissue viability.', ar: 'صحيح — مرض شرياني مع سكري يدمر تروية وحيوية نسيج قدم.' },
      { en: 'Gout inflames joints but rarely forces lower limb amputation surgery.', ar: 'نقرس يلهب مفاصل لكن نادراً يجبر جراحة بتر طرف سفلي.' },
      { en: 'Migraine is a brain disorder unrelated to limb tissue death.', ar: 'صداع نصفي اضطراب دماغ لا علاقة له بموت نسيج طرف.' },
    ],
  },
  'q-L09-033-02': {
    vignette: { en: 'The patient feels toes wiggling where the foot was amputated.', ar: 'مريض يشعر أصابع تتحرك حيث بُترت قدمه قبل أيام قليلة.' },
    optionRationales: [
      { en: 'Calling it imaginary dismisses a genuine neurological phenomenon patients experience.', ar: 'وصفه خيالياً يرفض ظاهرة عصبية حقيقية يعيشها مرضى بتر كثيرون.' },
      { en: 'It affects most amputees, so rare badly understates its frequency.', ar: 'يؤثر معظم مبتورين لذا نادر يقلل تكراره بشدة غير دقيقة.' },
      { en: 'Correct — phantom sensation is common and real after limb amputation.', ar: 'صحيح — إحساس شبحي شائع وحقيقي بعد بتر طرف من الجسم.' },
      { en: 'Psychiatric illness is not required for phantom limb sensation occurring.', ar: 'مرض نفسي غير مطلوب لحدوث إحساس طرف شبحي بعد بتر.' },
    ],
  },
  'q-L09-033-03': {
    vignette: { en: 'Bandaging shapes the residual limb for future prosthesis fitting sessions.', ar: 'تضميد يشكل طرفاً متبقياً لجلسات تركيب طرف صناعي مستقبلية قادمة.' },
    optionRationales: [
      { en: 'A tight circular band at top strangles circulation and deforms stump.', ar: 'رباط دائري ضيق بالأعلى يخنق دورة ويشوه جذعة بتر متبقية.' },
      { en: 'No bandage lets oedema swell the stump and delays prosthesis fitting.', ar: 'غياب ضمادة يتيح وذمة تورم جذعة وتؤخر تركيب طرف صناعي.' },
      { en: 'A loose wrap provides no shaping pressure or oedema control.', ar: 'لف فضفاض لا يوفر ضغط تشكيل أو ضبط وذمة فعالاً.' },
      { en: 'Correct — figure-of-eight bandaging shapes the stump and controls swelling evenly.', ar: 'صحيح — تضميد رقم ثمانية يشكل جذعة ويضبط تورماً بالتساوي جيداً.' },
    ],
  },
  'q-L09-033-04': {
    vignette: { en: 'Rehabilitation potential is compared between two amputation levels before surgery.', ar: 'تُقارن إمكانية إعادة تأهيل بين مستويي بتر قبل جراحة مخططة.' },
    optionRationales: [
      { en: 'Correct — preserving the knee lowers energy cost and improves walking mobility.', ar: 'صحيح — حفظ ركبة يخفض كلفة طاقة ويحسن حركة مشي مستقبلية.' },
      { en: 'Above-knee loss removes the knee lever and demands more energy.', ar: 'فقدان فوق ركبة يزيل رافعة ركبة ويتطلب طاقة أكثر للمشي.' },
      { en: 'Hip disarticulation leaves the longest lever arm missing for prosthesis control.', ar: 'فصل ورك يترك أطول ذراع رافعة مفقودة لضبط طرف صناعي.' },
      { en: 'Levels differ greatly in energy expenditure, balance and prosthetic options.', ar: 'مستويات تختلف كثيراً بإنفاق طاقة وتوازن وخيارات أطراف صناعية متاحة.' },
    ],
  },
  'q-L09-033-05': {
    vignette: { en: 'Burning phantom pain persists despite simple analgesics after amputation surgery.', ar: 'ألم شبحي حارق يستمر رغم مسكنات بسيطة بعد جراحة بتر طرف.' },
    optionRationales: [
      { en: 'Amoxicillin treats bacterial infection, not neuropathic phantom limb pain signals.', ar: 'أموكسيسيلين يعالج عدوى بكتيرية لا إشارات ألم طرف شبحي عصبي.' },
      { en: 'Correct — gabapentin calms neuropathic pain pathways generating phantom limb pain.', ar: 'صحيح — غابابنتين يهدئ مسارات ألم عصبي تولد ألم طرف شبحي.' },
      { en: 'Insulin lowers glucose and has no action on nerve pain.', ar: 'إنسولين يخفض غلوكوز ولا فعل له على ألم عصب شبحي.' },
      { en: 'Warfarin prevents clots while increasing bleeding risk from stump wounds.', ar: 'وارفارين يمنع جلطات بينما يزيد خطر نزيف جروح جذعة بتر.' },
    ],
  },
  'q-L09-033-06': {
    vignette: { en: 'A mirror reflects the intact leg where the amputated leg was.', ar: 'مرآة تعكس ساقاً سليمة حيث كانت ساق مبتورة سابقاً بالمكان.' },
    optionRationales: [
      { en: 'Heat therapy warms tissue without giving visual feedback to brain.', ar: 'علاج حرارة يدفئ نسيجاً دون إعطاء تغذية بصرية راجعة لدماغ.' },
      { en: 'Radiotherapy treats tumours with radiation, not phantom pain perception retraining.', ar: 'علاج إشعاعي يعالج أوراماً بإشعاع لا إعادة تدريب إدراك ألم شبحي.' },
      { en: 'Correct — mirror visual feedback can reduce phantom pain and cramping sensations.', ar: 'صحيح — تغذية مرآة بصرية قد تقلل ألماً شبحياً وإحساسات تشنج مؤلمة.' },
      { en: 'Music may relax mood but lacks targeted visual feedback mechanism.', ar: 'موسيقى قد ترخي مزاجاً لكن تفتقد آلية تغذية بصرية مستهدفة.' },
    ],
  },
  'q-L09-033-07': {
    vignette: { en: 'A below-knee stump rests raised on pillows all day long.', ar: 'جذعة تحت ركبة ترتاح مرفوعة على وسائد طوال يوم كامل.' },
    optionRationales: [
      { en: 'Brief elevation reduces swelling, but prolonged positioning creates flexion contracture.', ar: 'رفع قصير يقلل تورماً لكن وضعاً مطولاً يخلق تقفع ثني خطير.' },
      { en: 'Healing is harmed when contracture later prevents prosthesis fitting properly.', ar: 'شفاء يتضرر عندما تقفع لاحقاً يمنع تركيب طرف صناعي سليماً.' },
      { en: 'Pain relief does not justify a permanently bent hip joint.', ar: 'تخفيف ألم لا يبرر مفصل ورك مثنياً بشكل دائم معيق للحركة.' },
      { en: 'Correct — prolonged elevation shortens hip flexors into a flexion contracture.', ar: 'صحيح — رفع مطول يقصر مثنيات ورك إلى تقفع ثني دائم.' },
    ],
  },
  'q-L09-033-08': {
    vignette: { en: 'Emergency equipment is checked beside a fresh amputation bed today.', ar: 'تُفحص معدات طوارئ بجانب سرير بتر حديث اليوم بالقسم الجراحي.' },
    optionRationales: [
      { en: 'Correct — a tourniquet controls catastrophic stump haemorrhage until surgical help arrives.', ar: 'صحيح — عاصبة تضبط نزيف جذعة كارثياً حتى وصول مساعدة جراحية.' },
      { en: 'A walking frame aids mobility later, not sudden arterial stump bleeding.', ar: 'إطار مشي يساعد حركة لاحقاً لا نزيف جذعة شريانياً مفاجئاً خطيراً.' },
      { en: 'A thermometer measures fever and cannot stop rapid blood loss.', ar: 'ميزان حرارة يقيس حمى ولا يستطيع إيقاف فقدان دم سريع.' },
      { en: 'Dressings alone may not control a spurting severed artery bleed.', ar: 'ضمادات وحدها قد لا تضبط نزيف شريان مقطوع نافثاً بقوة.' },
    ],
  },
  'q-L09-033-09': {
    vignette: { en: 'Tapping one tender stump spot sends electric tingling pains distally.', ar: 'نقر بقعة جذعة حساسة واحدة يرسل آلام وخز كهربائية بعيداً.' },
    optionRationales: [
      { en: 'Normal healing pain is diffuse, not one electric trigger point.', ar: 'ألم شفاء طبيعي منتشر لا نقطة زناد كهربائية واحدة محددة.' },
      { en: 'Correct — a tender neuroma forms where the cut nerve end regrows.', ar: 'صحيح — ورم عصبي حساس يتكون حيث نهاية عصب مقطوع تنمو مجدداً.' },
      { en: 'Gout needs a joint with urate crystals, absent in stump.', ar: 'نقرس يحتاج مفصلاً ببلورات يورات غائباً في جذعة بتر متبقية.' },
      { en: 'Hunger never produces focal tingling from a stump nerve ending.', ar: 'جوع لا ينتج وخزاً موضعياً من نهاية عصب جذعة أبداً.' },
    ],
  },
  'q-L09-033-10': {
    vignette: { en: 'Cramping in the missing foot frightens a recent amputee greatly.', ar: 'تشنج بقدم مفقودة يخيف مبتوراً حديثاً بشكل كبير جداً اليوم.' },
    optionRationales: [
      { en: 'Saying it is imagined invalidates real nerve signals he feels.', ar: 'قول إنه متخيل يبطل إشارات عصب حقيقية يشعر بها فعلاً.' },
      { en: 'Ignoring distress leaves fear and pain both untreated and growing.', ar: 'تجاهل ضيق يترك خوفاً وألماً غير معالجين وينموان معاً باستمرار.' },
      { en: 'Correct — explaining phantom sensations are common and treatable reassures him.', ar: 'صحيح — شرح إحساسات شبحية شائعة وقابلة علاج يطمئنه بشكل كبير.' },
      { en: 'Avoiding the topic confirms his fear that something is shameful.', ar: 'تجنب موضوع يؤكد خوفه أن شيئاً مخجل يحدث له سراً.' },
    ],
  },
  'q-L09-033-11': {
    vignette: { en: 'Stump edges turn dusky while pain steadily increases overnight now.', ar: 'حواف جذعة تصبح داكنة بينما ألم يزداد بثبات طوال ليل.' },
    optionRationales: [
      { en: 'Massage traumatises ischaemic tissue and spreads possible infection deeper inward.', ar: 'تدليك يصدم نسيجاً إقفارياً وينشر عدوى محتملة أعمق للداخل أكثر.' },
      { en: 'Heat burns poorly perfused skin and raises tissue oxygen demand.', ar: 'حرارة تحرق جلداً ضعيف تروية وترفع طلب نسيج أكسجين خطيراً.' },
      { en: 'Ignoring dusky edges risks stump necrosis and higher re-amputation surgery.', ar: 'تجاهل حواف داكنة يخاطر بنخر جذعة وجراحة إعادة بتر أعلى.' },
      { en: 'Correct — report suspected ischaemia or infection for urgent surgical review.', ar: 'صحيح — أبلغ إقفاراً أو عدوى مشتبهة لمراجعة جراحية عاجلة فورية.' },
    ],
  },
  'q-L09-033-12': {
    vignette: { en: 'Stump care teaching is checked before discharge to rehabilitation unit.', ar: 'يُفحص تعليم عناية جذعة قبل خروج لوحدة إعادة تأهيل متخصصة.' },
    optionRationales: [
      { en: 'Correct — daily inspection catches breakdown and straight knee prevents flexion contracture.', ar: 'صحيح — فحص يومي يكشف انهياراً وركبة مستقيمة تمنع تقفع ثني.' },
      { en: 'A pillow under the knee holds it bent into contracture.', ar: 'وسادة تحت ركبة تبقيها مثنية نحو تقفع دائم معيق لاحقاً.' },
      { en: 'Skipping the stump sock increases friction and skin breakdown risk.', ar: 'تخطي جورب جذعة يزيد احتكاكاً وخطر انهيار جلد حساس متبقٍ.' },
      { en: 'Ignoring redness misses early infection or pressure damage needing treatment.', ar: 'تجاهل احمرار يفوت عدوى مبكرة أو تلف ضغط يحتاج علاجاً.' },
    ],
  },
  // quiz-NV-L09-034 — Skin Disorders: Eczema, Psoriasis and Dermatitis Care
  'q-L09-034-01': {
    vignette: { en: 'Dry cracked eczema skin is assessed at a dermatology clinic visit.', ar: 'جلد إكزيما جاف متشقق يُقيّم بزيارة عيادة أمراض جلدية متخصصة.' },
    optionRationales: [
      { en: 'Antibiotics treat secondary infection, not the underlying broken skin barrier.', ar: 'مضادات حيوية تعالج عدوى ثانوية لا حاجز جلد مكسوراً أساسياً تحتياً.' },
      { en: 'Steroid tablets carry systemic risks and are not foundation therapy.', ar: 'أقراص ستيرويد تحمل مخاطر جهازية وليست علاجاً أساسياً للإكزيما اليومية.' },
      { en: 'Correct — emollients hydrate and restore the damaged skin barrier daily.', ar: 'صحيح — مرطبات ترطب وتعيد حاجز جلد تالف يومياً باستمرار فعال.' },
      { en: 'Heat dries and irritates eczematous skin, worsening itch and cracking.', ar: 'حرارة تجفف وتهيج جلد إكزيما وتفاقم حكة وتشققاً مؤلماً أكثر.' },
    ],
  },
  'q-L09-034-02': {
    vignette: { en: 'Well-defined red plaques with scale cover elbows and knees symmetrically.', ar: 'لويحات حمراء محددة بقشور تغطي مرفقين وركبتين بشكل متناظر واضح.' },
    optionRationales: [
      { en: 'Blisters point toward bullous disorders or herpes, not plaque psoriasis.', ar: 'بثور تشير لاضطرابات فقاعية أو هربس لا صدفية لويحية كلاسيكية.' },
      { en: 'Pus suggests bacterial infection rather than sterile psoriatic scale buildup.', ar: 'قيح يشير عدوى بكتيرية بدل تراكم قشور صدفية عقيمة جافة.' },
      { en: 'Hair growth is not the defining surface feature of plaques.', ar: 'نمو شعر ليس سمة سطح معرفة للويحات صدفية جلدية حمراء.' },
      { en: 'Correct — silvery scale from rapid epidermal turnover typifies psoriasis plaques.', ar: 'صحيح — قشور فضية من دوران بشرة سريع تميز لويحات صدفية.' },
    ],
  },
  'q-L09-034-03': {
    vignette: { en: 'A flare follows switching to a strongly fragranced shower gel.', ar: 'نوبة تتبع تبديلاً لجل استحمام معطر بقوة شديدة جداً مؤخراً.' },
    optionRationales: [
      { en: 'Correct — harsh soaps strip skin oils and trigger eczema flares.', ar: 'صحيح — صابون قاسٍ يجرد زيوت جلد ويثير نوبات إكزيما متكررة.' },
      { en: 'Emollients protect the barrier and usually calm rather than flare.', ar: 'مرطبات تحمي حاجزاً وتهدئ عادة بدل إثارة نوبة جلدية حادة.' },
      { en: 'Cotton clothing reduces friction compared with wool against inflamed skin.', ar: 'ملابس قطن تقلل احتكاكاً مقارنة صوفاً ضد جلد ملتهب حساس.' },
      { en: 'Lukewarm water is gentler than hot water for eczema bathing.', ar: 'ماء فاتر ألطف من ماء ساخن لاستحمام إكزيما يومي آمن.' },
    ],
  },
  'q-L09-034-04': {
    vignette: { en: 'Bathing advice is given to parents of a child with eczema.', ar: 'تُعطى نصيحة استحمام لوالدي طفل مصاب بإكزيما جلدية مزمنة مؤلمة.' },
    optionRationales: [
      { en: 'Hot long baths strip oils and intensify itch afterwards badly.', ar: 'حمامات ساخنة طويلة تجرد زيوتاً وتكثف حكة بعدها بشكل سيئ.' },
      { en: 'Correct — short lukewarm bathing with emollient protects the skin barrier.', ar: 'صحيح — استحمام قصير فاتر بمرطب يحمي حاجز جلد طفل حساس.' },
      { en: 'Strong soap dissolves protective lipids and worsens barrier damage further.', ar: 'صابون قوي يذيب دهوناً واقية ويفاقم تلف حاجز أكثر بكثير.' },
      { en: 'Daily scrubbing abrades inflamed skin and invites secondary bacterial infection.', ar: 'فرك يومي يكشط جلداً ملتهباً ويدعو عدوى بكتيرية ثانوية خطيرة.' },
    ],
  },
  'q-L09-034-05': {
    vignette: { en: 'Eczema patches begin weeping with yellow crusts and increasing pain.', ar: 'بقع إكزيما تبدأ نازة بقشور صفراء وألم متزايد واضح سريعاً.' },
    optionRationales: [
      { en: 'Dryness is baseline eczema, not a sign of bacterial superinfection.', ar: 'جفاف إكزيما أساسية لا علامة عدوى بكتيرية فوقية مضافة جديدة.' },
      { en: 'Mild redness alone occurs in uncomplicated eczema inflammation every flare.', ar: 'احمرار خفيف وحده يحدث بالتهاب إكزيما غير معقد كل نوبة.' },
      { en: 'Correct — weeping and crusting suggest infected eczema needing prompt treatment.', ar: 'صحيح — نز وقشور تشير إكزيما مصابة تحتاج علاجاً سريعاً مناسباً.' },
      { en: 'Scale reflects dry turnover, without the wet crusting of infection.', ar: 'قشور تعكس دوراناً جافاً دون تقشر رطب خاص بعدوى بكتيرية.' },
    ],
  },
  'q-L09-034-06': {
    vignette: { en: 'Painful punched-out blisters erupt with fever across eczematous skin suddenly.', ar: 'بثور مؤلمة مثقوبة تنفجر مع حمى عبر جلد إكزيما فجأة.' },
    optionRationales: [
      { en: 'Mild itch is ordinary eczema, not this painful blistering emergency.', ar: 'حكة خفيفة إكزيما عادية لا طارئ تقرح مؤلم كهذا إطلاقاً.' },
      { en: 'Dry skin lacks vesicles and systemic fever of herpetic superinfection.', ar: 'جلد جاف يفتقد حويصلات وحمى جهازية لعدوى هربسية فوقية خطيرة.' },
      { en: 'Scale belongs to psoriasis or dry eczema, not punched-out erosions.', ar: 'قشور تنتمي صدفية أو إكزيما جافة لا تآكلات مثقوبة مؤلمة.' },
      { en: 'Correct — painful punched-out blisters with fever signal eczema herpeticum urgently.', ar: 'صحيح — بثور مثقوبة مؤلمة مع حمى تشير إكزيما هربسية عاجلاً.' },
    ],
  },
  'q-L09-034-07': {
    vignette: { en: 'Psoriasis flares after a new psychiatric medicine is started recently.', ar: 'صدفية تتفاقم بعد بدء دواء نفسي جديد مؤخراً بأسابيع قليلة ماضية.' },
    optionRationales: [
      { en: 'Correct — lithium is a recognised trigger that can worsen psoriasis.', ar: 'صحيح — ليثيوم محفز معروف قد يفاقم صدفية جلدية لدى مرضى.' },
      { en: 'Paracetamol is not a classic drug trigger for plaque psoriasis.', ar: 'باراسيتامول ليس محفز دواء كلاسيكياً لصدفية لويحية جلدية مزمنة عادة.' },
      { en: 'Vitamin D analogues actually treat psoriasis when applied to plaques.', ar: 'نظائر فيتامين د تعالج صدفية فعلاً عند وضعها على لويحات.' },
      { en: 'Insulin controls glucose without known psoriatic flare triggering effect generally.', ar: 'إنسولين يضبط غلوكوز دون أثر إثارة نوبة صدفية معروف عموماً.' },
    ],
  },
  'q-L09-034-08': {
    vignette: { en: 'Topical steroid potency and duration are reviewed at clinic today.', ar: 'تُراجع قوة ستيرويد موضعي ومدته بعيادة جلدية اليوم مع مريضة.' },
    optionRationales: [
      { en: 'Strongest always thins skin, especially face and flexures, unnecessarily fast.', ar: 'الأقوى دائماً يرقق جلداً خاصة وجه وثنيات بسرعة دون ضرورة.' },
      { en: 'Correct — weakest effective potency for shortest time balances benefit and harm.', ar: 'صحيح — أضعف قوة فعالة لأقصر وقت توازن فائدة وضرراً جيداً.' },
      { en: 'Daily forever invites atrophy, striae and rebound flares on stopping.', ar: 'يومياً للأبد يدعو ضموراً وخطوطاً ونوبات ارتداد عند إيقاف مفاجئ.' },
      { en: 'Never using steroids abandons effective control of inflamed eczema patches.', ar: 'عدم استخدام ستيرويد أبداً يتخلى ضبطاً فعالاً لبقع إكزيما ملتهبة.' },
    ],
  },
  'q-L09-034-09': {
    vignette: { en: 'Screening questions cover joints and mood in psoriasis clinic reviews.', ar: 'أسئلة فحص تغطي مفاصل ومزاجاً بمراجعات عيادة صدفية جلدية دورية.' },
    optionRationales: [
      { en: 'Asthma association belongs more to eczema atopy than psoriasis inflammation.', ar: 'ارتباط ربو ينتمي تأتب إكزيما أكثر من التهاب صدفية جهازي.' },
      { en: 'Gout is urate crystal disease, not a psoriasis systemic association.', ar: 'نقرس مرض بلورات يورات لا ارتباط جهازي معروف بصدفية جلدية.' },
      { en: 'Correct — psoriatic arthritis and depression commonly accompany chronic psoriasis burden.', ar: 'صحيح — التهاب مفاصل صدفي واكتئاب يرافقان عبء صدفية مزمنة عادة.' },
      { en: 'Anaemia is not a characteristic systemic companion of plaque psoriasis.', ar: 'فقر دم ليس رفيقاً جهازياً مميزاً لصدفية لويحية جلدية مزمنة.' },
    ],
  },
  'q-L09-034-10': {
    vignette: { en: 'A child with weeping eczema becomes febrile and miserable overnight.', ar: 'طفل بإكزيما نازة يصبح محموماً وبائساً طوال ليل كامل تقريباً.' },
    optionRationales: [
      { en: 'More steroid suppresses local immunity while infection spreads underneath unchecked.', ar: 'ستيرويد أكثر يكبت مناعة موضعية بينما عدوى تنتشر تحته دون ضبط.' },
      { en: 'Ignoring fever in weeping eczema risks cellulitis and sepsis progression.', ar: 'تجاهل حمى بإكزيما نازة يخاطر بالتهاب خلوي وتقدم إنتان خطير.' },
      { en: 'Stopping emollient dries cracked skin further without treating bacterial infection.', ar: 'إيقاف مرطب يجفف جلداً متشققاً أكثر دون علاج عدوى بكتيرية.' },
      { en: 'Correct — report suspected infected eczema for assessment and antimicrobial treatment.', ar: 'صحيح — أبلغ إكزيما مصابة مشتبهة لتقييم وعلاج مضاد ميكروبات مناسب.' },
    ],
  },
  'q-L09-034-11': {
    vignette: { en: 'Potent steroid cream is applied thickly to the face for months.', ar: 'كريم ستيرويد قوي يوضع سميكاً على وجه لأشهر طويلة متصلة.' },
    optionRationales: [
      { en: 'Correct — teach prescribed use only, because facial skin thins quickly.', ar: 'صحيح — علّم استخداماً موصوفاً فقط لأن جلد وجه يرق بسرعة.' },
      { en: 'Using more accelerates atrophy, telangiectasia and steroid-induced rosacea-like eruptions facially.', ar: 'استخدام أكثر يسرع ضموراً وتوسع شعيرات وطفحاً شبيه وردية ستيرويدياً وجهياً.' },
      { en: 'No change leaves ongoing harm to delicate facial skin unaddressed.', ar: 'غياب تغيير يترك ضرراً مستمراً لجلد وجه حساس دون معالجة.' },
      { en: 'Steroid near eyes risks glaucoma and cataract with prolonged exposure.', ar: 'ستيرويد قرب عينين يخاطر بزرق وساد مع تعرض مطول خطير.' },
    ],
  },
  'q-L09-034-12': {
    vignette: { en: 'Painful swollen finger joints develop in a patient with psoriasis.', ar: 'مفاصل أصابع مؤلمة متورمة تتطور لدى مريض صدفية جلدية مزمنة.' },
    optionRationales: [
      { en: 'Ignoring joint swelling allows erosive psoriatic arthritis to destroy joints.', ar: 'تجاهل تورم مفاصل يتيح التهاب مفاصل صدفياً تآكلياً يدمر مفاصل.' },
      { en: 'Correct — refer for psoriatic arthritis assessment before irreversible joint damage.', ar: 'صحيح — أحل لتقييم التهاب مفاصل صدفي قبل تلف مفصل لا رجعة.' },
      { en: 'More skin cream cannot treat inflamed joints beneath the surface.', ar: 'كريم جلد أكثر لا يعالج مفاصل ملتهبة تحت سطح جلد.' },
      { en: 'Rest alone stiffens joints and delays disease-modifying treatment assessment badly.', ar: 'راحة وحدها تيبس مفاصل وتؤخر تقييم علاج معدل مرض بشدة.' },
    ],
  },
  // quiz-NV-L09-035 — Pressure Injuries: Prevention, Staging and Management
  'q-L09-035-01': {
    vignette: { en: 'Skin checks focus where bone lies close under thin skin.', ar: 'فحوص جلد تركز حيث عظم يقع قرباً تحت جلد رقيق حساس.' },
    optionRationales: [
      { en: 'Soft abdomen spreads pressure widely and rarely ulcerates from lying.', ar: 'بطن لين ينشر ضغطاً واسعاً ونادراً يتقرح من استلقاء مطول.' },
      { en: 'Scalp hair cushions and head position changes relieve pressure frequently.', ar: 'شعر فروة يوسد وتغيرات وضع رأس تخفف ضغطاً بشكل متكرر.' },
      { en: 'Eyelids bear almost no body weight during bed rest periods.', ar: 'جفون تحمل تقريباً لا وزن جسم أثناء فترات راحة سرير.' },
      { en: 'Correct — sacrum, heels and trochanters concentrate pressure over bony prominences.', ar: 'صحيح — عجز وكعبان ومدورات تركز ضغطاً فوق نتوءات عظمية بارزة.' },
    ],
  },
  'q-L09-035-02': {
    vignette: { en: 'Admission assessment scores mobility, moisture, nutrition and friction risks together.', ar: 'تقييم دخول يسجل حركة ورطوبة وتغذية ومخاطر احتكاك معاً شاملاً.' },
    optionRationales: [
      { en: 'Correct — the Braden scale stratifies pressure injury risk to guide prevention.', ar: 'صحيح — مقياس برادن يصنف خطر إصابة ضغط لتوجيه وقاية مناسبة.' },
      { en: 'Glasgow scale measures consciousness level, not skin breakdown risk factors.', ar: 'مقياس غلاسكو يقيس مستوى وعي لا عوامل خطر انهيار جلد.' },
      { en: 'APGAR scores newborn adaptation in the first minutes after birth.', ar: 'أبغار يسجل تكيف مولود جديد بدقائق أولى بعد ولادة مباشرة.' },
      { en: 'MUST screens malnutrition risk, only one contributor to pressure damage.', ar: 'ماست يفحص خطر سوء تغذية مساهماً واحداً فقط بتلف ضغط.' },
    ],
  },
  'q-L09-035-03': {
    vignette: { en: 'A red sacral patch stays red when pressed with fingertip.', ar: 'بقعة عجز حمراء تبقى حمراء عند ضغطها بطرف إصبع فاحص.' },
    optionRationales: [
      { en: 'An open ulcer means skin loss beyond this earliest stage.', ar: 'قرحة مفتوحة تعني فقدان جلد يتجاوز مرحلة مبكرة هذه بكثير.' },
      { en: 'Correct — non-blanchable erythema with intact skin defines stage one injury.', ar: 'صحيح — احمرار غير مبيض بجلد سليم يعرّف إصابة مرحلة أولى.' },
      { en: 'Exposed bone indicates full-thickness stage four destruction, not early redness.', ar: 'عظم مكشوف يشير تدمير سماكة كاملة مرحلة رابعة لا احمراراً مبكراً.' },
      { en: 'Black eschar hides depth and makes the injury unstageable instead.', ar: 'خشارة سوداء تخفي عمقاً وتجعل إصابة غير قابلة تصنيف بدلاً.' },
    ],
  },
  'q-L09-035-04': {
    vignette: { en: 'A repositioning chart hangs beside an immobile patient\'s bed today.', ar: 'مخطط إعادة وضع يعلق بجانب سرير مريض غير متحرك اليوم.' },
    optionRationales: [
      { en: 'Daily turning leaves tissue ischaemic for far too many hours.', ar: 'قلب يومي يترك نسيجاً إقفارياً لساعات كثيرة جداً بشكل خطير.' },
      { en: 'Weekly repositioning guarantees deep pressure necrosis in immobile patients quickly.', ar: 'إعادة وضع أسبوعية تضمن نخر ضغط عميقاً بمرضى غير متحركين بسرعة.' },
      { en: 'Correct — repositioning at least every two hours relieves sustained tissue pressure.', ar: 'صحيح — إعادة وضع كل ساعتين على الأقل تخفف ضغط نسيج مستمراً.' },
      { en: 'Never turning lets unrelieved pressure kill skin and deeper muscle.', ar: 'عدم قلب أبداً يتيح ضغطاً غير مخفف يقتل جلداً وعضلات أعمق.' },
    ],
  },
  'q-L09-035-05': {
    vignette: { en: 'Two nurses move a frail patient up the bed together.', ar: 'ممرضتان تحركان مريضة هشة لأعلى سرير معاً بتنسيق حذر مدروس.' },
    optionRationales: [
      { en: 'Dragging rubs skin across sheets and shears deeper tissue layers.', ar: 'جر يحك جلداً عبر ملاءات ويقص طبقات نسيج أعمق خطيراً.' },
      { en: 'Pulling arms risks shoulder injury and still drags the sacrum.', ar: 'سحب ذراعين يخاطر إصابة كتف وما زال يجر عجزاً مؤلماً.' },
      { en: 'Slouching slides the skeleton inside skin, creating damaging shear forces.', ar: 'ترهل ينزلق هيكلاً داخل جلد خالقاً قوى قص مدمرة للأنسجة.' },
      { en: 'Correct — lifting with a slide sheet avoids friction and shear damage.', ar: 'صحيح — رفع بملاءة منزلقة يتجنب احتكاكاً وتلف قص للجلد الحساس.' },
    ],
  },
  'q-L09-035-06': {
    vignette: { en: 'The wound base shows tendon after full-thickness tissue loss occurs.', ar: 'قاعدة جرح تظهر وتراً بعد حدوث فقدان نسيج سماكة كاملة.' },
    optionRationales: [
      { en: 'Correct — exposed bone, tendon or muscle defines stage four injury.', ar: 'صحيح — عظم أو وتر أو عضلة مكشوفة تعرّف إصابة مرحلة رابعة.' },
      { en: 'A blister is partial-thickness stage two damage, far shallower here.', ar: 'بثرة تلف سماكة جزئية مرحلة ثانية أضحل بكثير هنا تماماً.' },
      { en: 'Redness only with intact skin is stage one, not four.', ar: 'احمرار فقط بجلد سليم مرحلة أولى لا رابعة عميقة أبداً.' },
      { en: 'Dry skin alone shows no tissue loss or exposed structures.', ar: 'جلد جاف وحده لا يظهر فقدان نسيج أو بنى مكشوفة عميقة.' },
    ],
  },
  'q-L09-035-07': {
    vignette: { en: 'Pillows support a side-lying patient through the night shift hours.', ar: 'وسائد تدعم مريضاً مستلقياً جانباً عبر ساعات وردية ليل طويلة.' },
    optionRationales: [
      { en: 'Ninety degrees puts direct prolonged pressure on the greater trochanter.', ar: 'تسعون درجة تضع ضغطاً مباشراً مطولاً على مدور كبير بارز.' },
      { en: 'Correct — thirty-degree lateral tilt offloads the trochanter onto fleshy buttock.', ar: 'صحيح — ميل جانبي ثلاثين درجة يخفف مدوراً على ردف لحمي.' },
      { en: 'Flat supine loading concentrates pressure on sacrum and both heels.', ar: 'تحميل مستلقٍ مسطح يركز ضغطاً على عجز وكعبين معاً باستمرار.' },
      { en: 'Sitting loads ischial tuberosities and adds shear when sliding down.', ar: 'جلوس يحمل حدبات إسكية ويضيف قصاً عند انزلاق لأسفل سرير.' },
    ],
  },
  'q-L09-035-08': {
    vignette: { en: 'Dietitian review supports healing of a large sacral pressure ulcer.', ar: 'مراجعة اختصاصي تغذية تدعم شفاء قرحة ضغط عجزية كبيرة عميقة.' },
    optionRationales: [
      { en: 'Low protein starves collagen synthesis needed to rebuild wound tissue.', ar: 'بروتين منخفض يجوع تخليق كولاجين لازماً لإعادة بناء نسيج جرح.' },
      { en: 'Sugar alone lacks amino acids, vitamins and fluid for repair.', ar: 'سكر وحده يفتقد أحماضاً أمينية وفيتامينات وسائلاً لإصلاح نسيج تالف.' },
      { en: 'Correct — protein, calories and fluids supply building blocks for healing.', ar: 'صحيح — بروتين وسعرات وسوائل توفر لبنات بناء لشفاء جرح عميق.' },
      { en: 'Fasting depletes reserves and stalls granulation tissue formation badly afterwards.', ar: 'صيام يستنزف احتياطيات ويوقف تكون نسيج حبيبي بشكل سيئ لاحقاً.' },
    ],
  },
  'q-L09-035-09': {
    vignette: { en: 'A relative rubs the reddened heel to improve its circulation.', ar: 'قريب يفرك كعباً محمراً لتحسين دورته الدموية الضعيفة ظاهرياً بحسن نية.' },
    optionRationales: [
      { en: 'Advising massage damages fragile capillaries in already ischaemic reddened tissue.', ar: 'نصح تدليك يتلف شعيرات هشة بنسيج محمر إقفاري أصلاً حساس.' },
      { en: 'Massage is never required over a non-blanching pressure area anywhere.', ar: 'تدليك غير مطلوب أبداً فوق منطقة ضغط غير مبيضة بأي مكان.' },
      { en: 'Therapeutic rubbing deepens injury; offloading pressure is the treatment instead.', ar: 'فرك علاجي يعمق إصابة وتخفيف ضغط هو علاج بدلاً منه.' },
      { en: 'Correct — massaging reddened bony areas is not recommended and harms tissue.', ar: 'صحيح — تدليك مناطق عظمية محمرة غير موصى ويؤذي نسيجاً حساساً.' },
    ],
  },
  'q-L09-035-10': {
    vignette: { en: 'Dark purple intact sacral skin is painful after prolonged lying.', ar: 'جلد عجز أرجواني داكن سليم مؤلم بعد استلقاء مطول جداً.' },
    optionRationales: [
      { en: 'Correct — deep tissue injury shows persistent dark red-purple discoloration and pain.', ar: 'صحيح — إصابة نسيج عميق تظهر تلوناً أحمر أرجوانياً داكناً مستمراً وألماً.' },
      { en: 'Normal skin never turns dark purple and painful over sacrum.', ar: 'جلد طبيعي لا يصبح أرجوانياً داكناً مؤلماً فوق عجز أبداً.' },
      { en: 'A rash is usually widespread and itchy, not localised purple pain.', ar: 'طفح عادة منتشر وحاك لا ألم أرجواني موضعي فوق عظم.' },
      { en: 'Calling it bruise only underestimates deep pressure damage evolving underneath.', ar: 'وصفه كدمة فقط يقلل تلف ضغط عميقاً يتطور تحت سطح.' },
    ],
  },
  'q-L09-035-11': {
    vignette: { en: 'Black eschar completely covers the base of a sacral ulcer.', ar: 'خشارة سوداء تغطي قاعدة قرحة عجزية بالكامل دون أي فتحة.' },
    optionRationales: [
      { en: 'Stage one is intact reddened skin, never a black eschar.', ar: 'مرحلة أولى جلد محمر سليم لا خشارة سوداء أبداً إطلاقاً.' },
      { en: 'Correct — eschar obscures wound depth, so the injury is unstageable.', ar: 'صحيح — خشارة تحجب عمق جرح لذا إصابة غير قابلة تصنيف.' },
      { en: 'Stage two is shallow partial-thickness loss with a pink base.', ar: 'مرحلة ثانية فقدان سماكة جزئية ضحل بقاعدة وردية نظيفة ظاهرة.' },
      { en: 'Healed skin is closed; eschar-covered ulcer remains open underneath it.', ar: 'جلد مشفى مغلق وقرحة مغطاة خشارة تبقى مفتوحة تحتها فعلياً.' },
    ],
  },
  'q-L09-035-12': {
    vignette: { en: 'Pus, odour and fever develop around a pressure ulcer wound.', ar: 'قيح ورائحة وحمى تتطور حول جرح قرحة ضغط عميقة مؤلمة.' },
    optionRationales: [
      { en: 'Cream alone cannot treat spreading infection with systemic fever signs.', ar: 'كريم وحده لا يعالج عدوى منتشرة بعلامات حمى جهازية واضحة.' },
      { en: 'Ignoring infected ulcer risks cellulitis, osteomyelitis and sepsis progression rapidly.', ar: 'تجاهل قرحة مصابة يخاطر التهاباً خلوياً والتهاب عظم وإنتاناً سريعاً.' },
      { en: 'Correct — report suspected infection and swab the wound per protocol.', ar: 'صحيح — أبلغ عدوى مشتبهة وامسح جرحاً وفق بروتوكول محلي معتمد.' },
      { en: 'Plastic covering traps bacteria and moisture against infected wound tissue.', ar: 'غطاء بلاستيكي يحبس بكتيريا ورطوبة ضد نسيج جرح مصاب خطير.' },
    ],
  },
};
