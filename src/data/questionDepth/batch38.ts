/**
 * Phase 38 question depth, batch 38 — quiz-NV-L14-046 (Major Incident
 * and Disaster Response), quiz-NV-L14-047 (Post-Resuscitation Care),
 * quiz-NV-L14-048 (Emergency and Critical Care Review), quiz-NV-L15-001
 * (Preoperative Assessment), quiz-NV-L15-002 (Informed Consent for
 * Surgery) and quiz-NV-L15-003 (Preoperative Preparation).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH38_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L14-046 — Major Incident and Disaster Response: Command, Surge and Hospital Preparedness
  'q-L14-046-01': {
    vignette: { en: 'Casualties keep arriving after a major incident and teams await a shared plan.', ar: 'تتواصل وصول الإصابات بعد حادث كبير وتنتظر الفرق خطة مشتركة.' },
    optionRationales: [
      { en: 'If every clinician sets objectives, teams pull in different directions without coordination.', ar: 'إن حدد كل طبيب الأهداف، ستنجذب الفرق لاتجاهات مختلفة دون تنسيق.' },
      { en: 'Correct — one commander sets objectives so every team works to a single coordinated plan.', ar: 'صحيح — قائد واحد يحدد الأهداف لتعمل كل الفرق وفق خطة منسقة واحدة.' },
      { en: 'Seniority alone does not confer command; the role is designated, not assumed.', ar: 'الأقدمية وحدها لا تمنح القيادة؛ فالدور يُعيّن ولا يُفترض.' },
      { en: 'The media report the incident; they never direct the clinical response.', ar: 'الإعلام ينقل الحادث؛ ولا يوجه الاستجابة السريرية أبداً.' },
    ],
  },
  'q-L14-046-02': {
    vignette: { en: 'Demand overwhelms beds and staff, and leaders discuss moving beyond contingency care.', ar: 'الطلب يغمر الأسرة والطاقم، ويناقش القادة تجاوز رعاية الطوارئ المعتادة.' },
    optionRationales: [
      { en: 'Normal resources describe conventional care, before any surge pressure begins.', ar: 'الموارد الطبيعية تصف الرعاية المعتادة، قبل بدء أي ضغط تصاعد.' },
      { en: 'Substituting equipment is contingency care, still aiming at usual standards.', ar: 'استبدال المعدات رعاية طارئة بديلة، ما زالت تستهدف المعايير المعتادة.' },
      { en: 'Correct — crisis capacity accepts standards that would be unacceptable in everyday practice.', ar: 'صحيح — قدرة الأزمة تقبل معايير لا تُقبل في الممارسة اليومية.' },
      { en: 'Closing the hospital abandons casualties rather than adapting care to demand.', ar: 'إغلاق المستشفى يتخلى عن المصابين بدل تكييف الرعاية مع الطلب.' },
    ],
  },
  'q-L14-046-03': {
    vignette: { en: 'An incident is declared and the hospital must free beds and staff quickly.', ar: 'يُعلن حادث ويجب على المستشفى تحرير أسرة وطاقم بسرعة.' },
    optionRationales: [
      { en: 'Abandoning standards is a last resort, never the first surge step.', ar: 'التخلي عن المعايير ملاذ أخير، أبداً ليس خطوة التصاعد الأولى.' },
      { en: 'Correct — discharging stable patients and cancelling elective work frees capacity first.', ar: 'صحيح — إخراج المرضى المستقرين وإلغاء العمل الاختياري يحرر القدرة أولاً.' },
      { en: 'Closing the emergency department blocks the very door casualties need.', ar: 'إغلاق قسم الطوارئ يسد الباب نفسه الذي يحتاجه المصابون.' },
      { en: 'Sending staff home reduces capacity exactly when demand is surging.', ar: 'إرسال الطاقم للبيت يقلل القدرة تماماً عند تصاعد الطلب.' },
    ],
  },
  'q-L14-046-04': {
    vignette: { en: 'Many casualties arrive together and the triage officer sorts them at the entrance.', ar: 'تصل إصابات كثيرة معاً ويفرزها مسؤول الفرز عند المدخل.' },
    optionRationales: [
      { en: 'First arrival would treat minor injuries while salvageable critical patients wait.', ar: 'الوصول أولاً سيعالج إصابات بسيطة بينما ينتظر حرجون قابلون للإنقاذ.' },
      { en: 'Correct — mass casualty triage weighs urgency against likelihood of benefit.', ar: 'صحيح — فرز الإصابات الجماعية يوازن الإلحاح مقابل احتمال الفائدة.' },
      { en: 'Age alone ignores injury severity and chance of survival.', ar: 'العمر وحده يتجاهل شدة الإصابة وفرصة البقاء.' },
      { en: 'Ability to pay has no place in emergency triage decisions.', ar: 'القدرة على الدفع لا مكان لها في قرارات فرز الطوارئ.' },
    ],
  },
  'q-L14-046-05': {
    vignette: { en: 'Under a scarce-resource framework, a patient is not selected for curative treatment.', ar: 'ضمن إطار موارد شحيحة، لا يُختار مريض للعلاج الشفائي.' },
    optionRationales: [
      { en: 'Sending them home abandons a dying patient without comfort or dignity.', ar: 'إرساله للبيت يتخلى عن مريض يحتضر دون راحة أو كرامة.' },
      { en: 'Correct — comfort care, dignity and presence continue even without curative treatment.', ar: 'صحيح — رعاية الراحة والكرامة والحضور تستمر حتى دون علاج شفائي.' },
      { en: 'Leaving them alone denies basic comfort, symptom relief and human presence.', ar: 'تركه وحده يحرم من راحة أساسية وتخفيف أعراض وحضور إنساني.' },
      { en: 'Repeated re-triage to reverse the decision undermines the fair framework.', ar: 'إعادة الفرز المتكررة لعكس القرار تقوض الإطار العادل.' },
    ],
  },
  'q-L14-046-06': {
    vignette: { en: 'Ventilators are scarce and a difficult allocation decision must be made fairly.', ar: 'أجهزة التنفس شحيحة ويجب اتخاذ قرار تخصيص صعب بعدالة.' },
    optionRationales: [
      { en: 'A lone bedside nurse carries an unfair burden and inconsistent decisions follow.', ar: 'ممرضة سرير وحيدة تحمل عبئاً غير عادل وتتبع قرارات غير متسقة.' },
      { en: 'Correct — a designated team applying a written framework keeps allocation fair.', ar: 'صحيح — فريق معين يطبق إطاراً مكتوباً يبقي التخصيص عادلاً.' },
      { en: 'Families cannot be asked to ration care between strangers.', ar: 'لا يمكن مطالبة العائلات بتقنين الرعاية بين غرباء.' },
      { en: 'Proximity is not a criterion; chance and bias would decide instead.', ar: 'القرب ليس معياراً؛ فستقرر الصدفة والتحيز بدلاً من ذلك.' },
    ],
  },
  'q-L14-046-07': {
    vignette: { en: 'A nurse is called in during an incident while family arrangements are uncertain.', ar: 'تُستدعى ممرضة أثناء حادث بينما ترتيبات العائلة غير مؤكدة.' },
    optionRationales: [
      { en: 'Appraisal paperwork does not get a nurse to work in a crisis.', ar: 'أوراق التقييم لا توصل ممرضة للعمل في أزمة.' },
      { en: 'Correct — knowing family and pets are safe lets staff report and stay.', ar: 'صحيح — معرفة سلامة العائلة والحيوانات تتيح للطاقم الحضور والبقاء.' },
      { en: 'Preparedness plans have nothing to do with reducing salaries.', ar: 'خطط الاستعداد لا علاقة لها بخفض الرواتب.' },
      { en: 'Treating it as optional paperwork leaves staffing fragile when incidents strike.', ar: 'اعتباره أوراقاً اختيارية يترك التوظيف هشاً عند وقوع الحوادث.' },
    ],
  },
  'q-L14-046-08': {
    vignette: { en: 'Ambulances queue at the entrance and someone must sort casualties on arrival.', ar: 'تصطف سيارات الإسعاف عند المدخل ويجب على أحدهم فرز المصابين عند الوصول.' },
    optionRationales: [
      { en: 'Documentation matters, but emergency nurses do far more than record.', ar: 'التوثيق مهم، لكن ممرضي الطوارئ يفعلون أكثر بكثير من التسجيل.' },
      { en: 'Correct — the emergency nurse commonly triages at the entrance, sorting by priority.', ar: 'صحيح — ممرض الطوارئ يفرز عادة عند المدخل، مرتباً حسب الأولوية.' },
      { en: 'Media liaison is a communications role, not the emergency nurse role.', ar: 'الاتصال بالإعلام دور اتصالات، لا دور ممرض الطوارئ.' },
      { en: 'Command is a designated leadership role, not automatically the nurse.', ar: 'القيادة دور قيادي معين، لا الممرض تلقائياً.' },
    ],
  },
  'q-L14-046-09': {
    vignette: { en: 'A casualty arrives from a scene where chemical contamination is suspected.', ar: 'يصل مصاب من موقع يُشتبه فيه بتلوث كيميائي.' },
    optionRationales: [
      { en: 'Entering directly contaminates the department and everyone inside it.', ar: 'الدخول مباشرة يلوث القسم وكل من بداخله.' },
      { en: 'Correct — decontamination in a designated area protects patients, staff and the department.', ar: 'صحيح — إزالة التلوث في منطقة مخصصة تحمي المرضى والطاقم والقسم.' },
      { en: 'Food before decontamination risks swallowing the contaminant.', ar: 'الطعام قبل إزالة التلوث يخاطر بابتلاع الملوث.' },
      { en: 'A media interview delays decontamination and spreads contamination further.', ar: 'مقابلة إعلامية تؤخر إزالة التلوث وتنشر التلوث أكثر.' },
    ],
  },
  'q-L14-046-10': {
    vignette: { en: 'Distressed families gather in a waiting area asking what happens next.', ar: 'تتجمع عائلات مضطربة في منطقة انتظار تسأل عما يحدث تالياً.' },
    optionRationales: [
      { en: 'Formal therapy for everyone is neither feasible nor what most people need.', ar: 'علاج رسمي للجميع غير ممكن ولا هو ما يحتاجه معظم الناس.' },
      { en: 'Correct — calm, safety, clear information and practical support are psychological first aid.', ar: 'صحيح — الهدوء والسلامة والمعلومات الواضحة والدعم العملي هي الإسعاف النفسي الأولي.' },
      { en: 'Sedating casualties masks distress and adds medical risk without benefit.', ar: 'تخدير المصابين يخفي الضيق ويضيف خطراً طبياً دون فائدة.' },
      { en: 'Keeping families uninformed fuels panic and rumour in the waiting area.', ar: 'إبقاء العائلات دون معلومات يغذي الذعر والشائعات في منطقة الانتظار.' },
    ],
  },
  'q-L14-046-11': {
    vignette: { en: 'Leaders review how the hospital expanded capacity during the surge.', ar: 'يراجع القادة كيف وسع المستشفى قدرته أثناء التصاعد.' },
    optionRationales: [
      { en: 'Crisis standards as default would normalise unacceptable care every day.', ar: 'معايير الأزمة كافتراضي ستطبع رعاية غير مقبولة كل يوم.' },
      { en: 'Correct — expand in steps, then return to conventional care as quickly as possible.', ar: 'صحيح — وسع بخطوات، ثم عد للرعاية المعتادة بأسرع ما يمكن.' },
      { en: 'Surge planning is multidisciplinary; nurses and managers plan alongside doctors.', ar: 'تخطيط التصاعد متعدد التخصصات؛ فالممرضون والمديرون يخططون بجانب الأطباء.' },
      { en: 'Surge means opening capacity, the opposite of closing beds.', ar: 'التصاعد يعني فتح القدرة، عكس إغلاق الأسرة.' },
    ],
  },
  'q-L14-046-12': {
    vignette: { en: 'A new nurse asks how to be ready before any major incident happens.', ar: 'ممرضة جديدة تسأل كيف تستعد قبل وقوع أي حادث كبير.' },
    optionRationales: [
      { en: 'Memorised doses do not tell her where to report or what role she holds.', ar: 'جرعات محفوظة لا تخبرها أين تبلغ أو ما دورها.' },
      { en: 'Correct — knowing the plan, her role and reporting point makes her deployable.', ar: 'صحيح — معرفة الخطة ودورها ونقطة الإبلاغ تجعلها قابلة للنشر.' },
      { en: 'Buying personal equipment does not replace the hospital incident plan.', ar: 'شراء معدات شخصية لا يحل محل خطة حوادث المستشفى.' },
      { en: 'News reports inform the public, not staff roles or reporting points.', ar: 'تقارير الأخبار تعلم الجمهور، لا أدوار الطاقم أو نقاط الإبلاغ.' },
    ],
  },
  // quiz-NV-L14-047 — Post-Resuscitation Care: Targeted Temperature Management, Prognostication and Family Communication
  'q-L14-047-01': {
    vignette: { en: 'Circulation returns after arrest and the team begins temperature management.', ar: 'تعود الدورة بعد التوقف ويبدأ الفريق تدبير الحرارة.' },
    optionRationales: [
      { en: 'Cooling usually delays waking; speed of waking is not its aim.', ar: 'التبريد يؤخر الاستيقاظ عادة؛ وسرعة الاستيقاظ ليست هدفه.' },
      { en: 'Correct — controlled temperature limits reperfusion injury to the recovering brain.', ar: 'صحيح — الحرارة المضبوطة تحد إصابة إعادة التروية للدماغ المتعافي.' },
      { en: 'Infection prevention comes from asepsis and bundles, not temperature control.', ar: 'الوقاية من العدوى من التعقيم والحزم، لا ضبط الحرارة.' },
      { en: 'Lowering blood pressure would worsen brain perfusion after arrest.', ar: 'خفض ضغط الدم سيسوء تروية الدماغ بعد التوقف.' },
    ],
  },
  'q-L14-047-02': {
    vignette: { en: 'A cooling device is set for a comatose survivor of cardiac arrest.', ar: 'يُضبط جهاز تبريد لناجٍ غائب الوعي من توقف قلب.' },
    optionRationales: [
      { en: 'That range is deep hypothermia, risking arrhythmia and coagulopathy without benefit.', ar: 'ذلك النطاق انخفاض حرارة عميق، يخاطر باضطراب نظم واعتلال تخثر دون فائدة.' },
      { en: 'Correct — this controlled range is the usual target after cardiac arrest.', ar: 'صحيح — هذا النطاق المضبوط هو الهدف المعتاد بعد توقف القلب.' },
      { en: 'That range is essentially normal temperature, not active temperature management.', ar: 'ذلك النطاق حرارة طبيعية أساساً، لا تدبير حرارة نشط.' },
      { en: 'That range is fever, which worsens brain injury after arrest.', ar: 'ذلك النطاق حمى، تسوء إصابة الدماغ بعد التوقف.' },
    ],
  },
  'q-L14-047-03': {
    vignette: { en: 'A cooled patient begins shivering visibly despite the cooling blanket.', ar: 'يبدأ مريض مبرد بالارتعاش بوضوح رغم بطانية التبريد.' },
    optionRationales: [
      { en: 'Bruising is not the harm; shivering is a metabolic problem.', ar: 'الكدمات ليست الضرر؛ فالارتعاش مشكلة استقلابية.' },
      { en: 'Correct — shivering raises oxygen demand and metabolic rate, fighting the cooling.', ar: 'صحيح — الارتعاش يرفع طلب الأكسجين والمعدل الاستقلابي، مقاوماً التبريد.' },
      { en: 'Raising temperature matters, but the metabolic cost is the deeper harm.', ar: 'رفع الحرارة مهم، لكن التكلفة الاستقلابية هي الضرر الأعمق.' },
      { en: 'Shivering does not stop the machine; it overwhelms its effect physiologically.', ar: 'الارتعاش لا يوقف الجهاز؛ بل يغلب أثره فسيولوجياً.' },
    ],
  },
  'q-L14-047-04': {
    vignette: { en: 'Ventilation is adjusted for a patient recovering from cardiac arrest.', ar: 'تُعدل التهوية لمريض يتعافى من توقف قلب.' },
    optionRationales: [
      { en: 'Sustained full saturation causes hyperoxia, which harms the post-arrest brain.', ar: 'تشبع كامل مستدام يسبب فرط أكسجة، يضر دماغ ما بعد التوقف.' },
      { en: 'Correct — normal oxygenation and carbon dioxide protect the injured brain.', ar: 'صحيح — أكسجة طبيعية وثاني أكسيد كربون طبيعي يحميان الدماغ المصاب.' },
      { en: 'Withholding oxygen starves a brain already injured by ischaemia.', ar: 'حجب الأكسجين يجوع دماغاً مصاباً أصلاً بنقص التروية.' },
      { en: 'High carbon dioxide dilates cerebral vessels and raises intracranial pressure.', ar: 'ثاني أكسيد كربون عالٍ يوسع أوعية الدماغ ويرفع الضغط داخل الجمجمة.' },
    ],
  },
  'q-L14-047-05': {
    vignette: { en: 'Soon after resuscitation the blood pressure drifts down despite fluids.', ar: 'بعد الإنعاش بقليل ينحرف ضغط الدم نزولاً رغم السوائل.' },
    optionRationales: [
      { en: 'Brisk reflexes are not a typical early post-resuscitation complication.', ar: 'منعكسات نشطة ليست مضاعفة مبكرة نموذجية بعد الإنعاش.' },
      { en: 'Correct — stunned myocardium pumps poorly, causing early post-arrest hypotension.', ar: 'صحيح — عضلة قلب مصدومة تضخ ضعيفاً، مسببة هبوط ضغط مبكراً بعد التوقف.' },
      { en: 'Excess urine is not characteristic; kidneys often suffer instead.', ar: 'بول زائد ليس مميزاً؛ فالكليتان تعانيان بدلاً من ذلك غالباً.' },
      { en: 'Rhythm problems vary; bradycardia alone is not the common picture.', ar: 'مشاكل النظم تتنوع؛ وبطء القلب وحده ليس الصورة الشائعة.' },
    ],
  },
  'q-L14-047-06': {
    vignette: { en: 'A post-arrest patient is transferred with monitoring still attached.', ar: 'يُنقل مريض بعد توقف مع بقاء المراقبة ملصقة.' },
    optionRationales: [
      { en: 'Removing pads immediately leaves rearrest without instant defibrillation.', ar: 'إزالة الوسادات فوراً تترك إعادة التوقف دون إزالة رجفان فورية.' },
      { en: 'Correct — pads stay on while rearrest risk remains and the patient stabilises.', ar: 'صحيح — تبقى الوسادات بينما يبقى خطر إعادة التوقف ويستقر المريض.' },
      { en: 'Placement follows standard positions, not the back alone.', ar: 'الوضع يتبع مواضع معيارية، لا الظهر وحده.' },
      { en: 'Pads are not single-use in that sense; readiness is what matters.', ar: 'الوسادات ليست أحادية الاستخدام بذلك المعنى؛ والجاهزية هي المهمة.' },
    ],
  },
  'q-L14-047-07': {
    vignette: { en: 'Family members ask on the first day whether their relative will recover.', ar: 'يسأل أفراد العائلة في اليوم الأول إن كان قريبهم سيتعافى.' },
    optionRationales: [
      { en: 'That early, sedation and cooling make neurological signs unreliable.', ar: 'مبكراً هكذا، يجعل التخدير والتبريد العلامات العصبية غير موثوقة.' },
      { en: 'Correct — prognostication waits, then combines multiple findings over time.', ar: 'صحيح — التنبؤ ينتظر، ثم يجمع موجودات متعددة عبر الزمن.' },
      { en: 'Signs during cooling alone are confounded and cannot settle prognosis.', ar: 'علامات أثناء التبريد وحده مشوشة ولا تحسم التنبؤ.' },
      { en: 'Family views matter for decisions, not as a prognostic test.', ar: 'آراء العائلة مهمة للقرارات، لا كفحص تنبؤي.' },
    ],
  },
  'q-L14-047-08': {
    vignette: { en: 'A junior doctor points to one absent reflex and asks about outcome.', ar: 'يشير طبيب مبتدئ لمنعكس غائب واحد ويسأل عن النتيجة.' },
    optionRationales: [
      { en: 'One absent reflex alone can mislead, especially with sedation aboard.', ar: 'منعكس غائب واحد وحده قد يضلل، خاصة مع وجود تخدير.' },
      { en: 'Correct — no single finding suffices; multiple findings and time are required.', ar: 'صحيح — لا يكفي موجود واحد؛ فموجودات متعددة وزمن مطلوبان.' },
      { en: 'An early low score reflects sedation and cooling, not final outcome.', ar: 'درجة منخفضة مبكرة تعكس تخديراً وتبريداً، لا نتيجة نهائية.' },
      { en: 'Family concern deserves support, but it does not predict neurology.', ar: 'قلق العائلة يستحق الدعم، لكنه لا يتنبأ بالعصبية.' },
    ],
  },
  'q-L14-047-09': {
    vignette: { en: 'The nurse updates relatives who are desperate for certainty about recovery.', ar: 'تحدث الممرضة أقارب متلهفين لليقين بشأن التعافي.' },
    optionRationales: [
      { en: 'Promising full recovery creates false hope that later feels like betrayal.', ar: 'وعد تعافٍ كامل يخلق أملاً كاذباً يشعر لاحقاً كخيانة.' },
      { en: 'Correct — honest knowns, unknowns and timing help families endure uncertainty.', ar: 'صحيح — معلوم ومجهول وتوقيت بصدق يساعد العائلات على تحمل عدم اليقين.' },
      { en: 'Avoiding detail leaves families imagining worse and trusting less.', ar: 'تجنب التفاصيل يترك العائلات تتخيل أسوأ وتثق أقل.' },
      { en: 'Silence for days abandons families during the hardest waiting.', ar: 'صمت لأيام يتخلى عن العائلات أثناء أصعب انتظار.' },
    ],
  },
  'q-L14-047-10': {
    vignette: { en: 'Relatives are about to see a cooled, ventilated patient for the first time.', ar: 'الأقارب على وشك رؤية مريض مبرد مهوّى لأول مرة.' },
    optionRationales: [
      { en: 'Unprepared relatives can be shocked by tubes, blankets and swelling.', ar: 'أقارب غير مهيئين قد يصدمون بالأنابيب والبطانيات والتورم.' },
      { en: 'Correct — describing what they will see softens shock and builds trust.', ar: 'صحيح — وصف ما سيرونه يخفف الصدمة ويبني الثقة.' },
      { en: 'Keeping them outside denies presence that comforts patient and family.', ar: 'إبقاؤهم خارجاً يحرم حضوراً يريح المريض والعائلة.' },
      { en: 'Removing monitoring for appearance endangers a fragile patient.', ar: 'إزالة المراقبة للمظهر تعرض مريضاً هشاً للخطر.' },
    ],
  },
  'q-L14-047-11': {
    vignette: { en: 'After rewarming, the temperature climbs again over the following days.', ar: 'بعد إعادة التدفئة، تصعد الحرارة مجدداً عبر الأيام التالية.' },
    optionRationales: [
      { en: 'Ignoring fever lets it worsen brain injury after arrest.', ar: 'تجاهل الحمى يتركها تسوء إصابة الدماغ بعد التوقف.' },
      { en: 'Correct — active fever treatment continues for days to protect the brain.', ar: 'صحيح — علاج حمى نشط يستمر لأيام لحماية الدماغ.' },
      { en: 'Encouraging fever raises metabolic demand in an injured brain.', ar: 'تشجيع الحمى يرفع الطلب الاستقلابي في دماغ مصاب.' },
      { en: 'Waiting for extreme fever allows harmful temperatures meanwhile.', ar: 'انتظار حمى قصوى يسمح بحرارات ضارة في الأثناء.' },
    ],
  },
  'q-L14-047-12': {
    vignette: { en: 'Blood pressure stays low after resuscitation despite initial measures.', ar: 'يبقى ضغط الدم منخفضاً بعد الإنعاش رغم تدابير أولية.' },
    optionRationales: [
      { en: 'Diuretics remove volume and deepen post-arrest hypotension further.', ar: 'المدرات تزيل الحجم وتعمق هبوط ضغط ما بعد التوقف أكثر.' },
      { en: 'Correct — fluids and vasopressors restore perfusion to brain and organs.', ar: 'صحيح — السوائل وقابضات الأوعية تستعيد التروية للدماغ والأعضاء.' },
      { en: 'Beta blockers depress an already stunned myocardium dangerously.', ar: 'حاصرات بيتا تثبط عضلة قلب مصدومة أصلاً بشكل خطير.' },
      { en: 'Restricting fluid starves perfusion when pressure is already low.', ar: 'تقييد السائل يجوع التروية عندما يكون الضغط منخفضاً أصلاً.' },
    ],
  },
  // quiz-NV-L14-048 — Emergency and Critical Care Review, Exam Preparation and Safety Synthesis
  'q-L14-048-01': {
    vignette: { en: 'A rescuer compresses the chest of an adult in cardiac arrest.', ar: 'منقذ يضغط صدر بالغ في توقف قلب.' },
    optionRationales: [
      { en: 'That rate is too slow to generate adequate coronary perfusion.', ar: 'ذلك المعدل بطيء جداً لتوليد تروية تاجية كافية.' },
      { en: 'Correct — this rate balances perfusion against full chest recoil.', ar: 'صحيح — هذا المعدل يوازن التروية مقابل ارتداد صدر كامل.' },
      { en: 'That rate is too fast; depth and recoil both suffer.', ar: 'ذلك المعدل سريع جداً؛ فيعاني العمق والارتداد معاً.' },
      { en: 'Maximum speed sacrifices depth, recoil and rescuer endurance.', ar: 'السرعة القصوى تضحي بالعمق والارتداد وتحمل المنقذ.' },
    ],
  },
  'q-L14-048-02': {
    vignette: { en: 'During adult arrest, the team leader calls for the next drug.', ar: 'أثناء توقف بالغ، ينادي قائد الفريق للدواء التالي.' },
    optionRationales: [
      { en: 'That route and schedule belong to anaphylaxis, not cardiac arrest.', ar: 'ذلك الطريق والجدول للحساسية المفرطة، لا توقف القلب.' },
      { en: 'Correct — this intravenous schedule is the arrest algorithm standard.', ar: 'صحيح — هذا الجدول الوريدي هو معيار خوارزمية التوقف.' },
      { en: 'A single large dose is not the arrest algorithm and adds harm.', ar: 'جرعة كبيرة واحدة ليست خوارزمية التوقف وتضيف ضرراً.' },
      { en: 'That frequent small schedule does not match arrest guidance.', ar: 'ذلك الجدول الصغير المتكرر لا يطابق إرشاد التوقف.' },
    ],
  },
  'q-L14-048-03': {
    vignette: { en: 'Minutes after an antibiotic, a patient wheezes with swelling lips and falling pressure.', ar: 'بعد دقائق من مضاد حيوي، يزيز مريض بشفاه متورمة وضغط متناقص.' },
    optionRationales: [
      { en: 'An antihistamine is an adjunct; it cannot reverse airway swelling or shock.', ar: 'مضاد الهيستامين مساعد؛ ولا يعكس تورم مجرى هواء أو صدمة.' },
      { en: 'Correct — intramuscular adrenaline into the thigh is first-line and lifesaving.', ar: 'صحيح — الأدرينالين العضلي في الفخذ خط أول ومنقذ للحياة.' },
      { en: 'Oral steroids act far too slowly for a closing airway.', ar: 'ستيرويدات فموية تعمل ببطء شديد لمجرى هواء ينغلق.' },
      { en: 'Nebulised saline does nothing for anaphylactic shock or oedema.', ar: 'محلول ملحي مبخر لا يفعل شيئاً لصدمة أو وذمة تحسسية.' },
    ],
  },
  'q-L14-048-04': {
    vignette: { en: 'A severe asthma patient who was wheezing loudly now has a silent chest.', ar: 'مريض ربو شديد كان يزيز بصوت عالٍ لديه الآن صدر صامت.' },
    optionRationales: [
      { en: 'Silence here means air barely moves, not that obstruction cleared.', ar: 'الصمت هنا يعني هواء يتحرك بالكاد، لا أن الانسداد زال.' },
      { en: 'Correct — a silent chest signals near-fatal obstruction needing immediate escalation.', ar: 'صحيح — صدر صامت يشير لانسداد شبه قاتل يحتاج تصعيداً فورياً.' },
      { en: 'A silent chest in severe asthma is never a normal finding.', ar: 'صدر صامت في ربو شديد أبداً ليس موجوداً طبيعياً.' },
      { en: 'A beta blocker would tighten already obstructed airways further.', ar: 'حاصر بيتا سيضيق مجاري هواء مسدودة أصلاً أكثر.' },
    ],
  },
  'q-L14-048-05': {
    vignette: { en: 'After chest trauma a patient deteriorates rapidly with distended neck veins.', ar: 'بعد رضح صدر يتدهور مريض بسرعة مع أوردة رقبة منتفخة.' },
    optionRationales: [
      { en: 'Abrasions are superficial and need no emergency decompression.', ar: 'السحجات سطحية ولا تحتاج تخفيف ضغط طارئاً.' },
      { en: 'Correct — absent breath sounds with shock and distended veins means tension pneumothorax.', ar: 'صحيح — غياب أصوات تنفس مع صدمة وأوردة منتفخة يعني استرواح صدر توترياً.' },
      { en: 'Mild pain alone does not demand immediate chest decompression.', ar: 'ألم خفيف وحده لا يطالب بتخفيف ضغط صدر فوري.' },
      { en: 'A bruise is a surface finding, not a decompression indication.', ar: 'كدمة موجود سطحي، لا داعي تخفيف ضغط.' },
    ],
  },
  'q-L14-048-06': {
    vignette: { en: 'Septic shock persists with low pressure despite fluid resuscitation.', ar: 'تستمر صدمة إنتانية بضغط منخفض رغم إنعاش بالسوائل.' },
    optionRationales: [
      { en: 'More fluid alone overloads lungs while vessels stay dilated.', ar: 'سائل إضافي وحده يحمل الرئتين زائداً بينما تبقى الأوعية متوسعة.' },
      { en: 'Correct — vasopressors and critical care restore perfusion when fluids fail.', ar: 'صحيح — قابضات الأوعية والعناية الحرجة تستعيد التروية عند فشل السوائل.' },
      { en: 'Diuretics remove volume from a patient already in shock.', ar: 'المدرات تزيل حجماً من مريض في صدمة أصلاً.' },
      { en: 'Observation alone lets refractory shock progress to organ failure.', ar: 'المراقبة وحدها تترك صدمة مقاومة تتقدم لفشل أعضاء.' },
    ],
  },
  'q-L14-048-07': {
    vignette: { en: 'A nurse prepares a high-alert infusion for a critically ill patient.', ar: 'تجهز ممرضة تسريباً عالي التنبيه لمريض حرج.' },
    optionRationales: [
      { en: 'Working faster increases slips in calculation and pump programming.', ar: 'العمل أسرع يزيد زلات الحساب وبرمجة المضخة.' },
      { en: 'Correct — an independent second checker catches errors before they reach the patient.', ar: 'صحيح — فاحص ثانٍ مستقل يلتقط الأخطاء قبل وصولها للمريض.' },
      { en: 'Verbal orders alone invite mishearing of drug, dose and route.', ar: 'أوامر شفهية وحدها تدعو سوء سماع الدواء والجرعة والطريق.' },
      { en: 'Skipping documentation hides what was given from the next clinician.', ar: 'تخطي التوثيق يخفي ما أُعطي عن الطبيب التالي.' },
    ],
  },
  'q-L14-048-08': {
    vignette: { en: 'An unstable patient needs an indicated drug while assessment continues.', ar: 'مريض غير مستقر يحتاج دواءً مستطباً بينما يستمر التقييم.' },
    optionRationales: [
      { en: 'Completing everything first delays treatment the instability demands now.', ar: 'إكمال كل شيء أولاً يؤخر علاجاً يطالبه عدم الاستقرار الآن.' },
      { en: 'Correct — treat the life threat while assessment continues in parallel.', ar: 'صحيح — عالج تهديد الحياة بينما يستمر التقييم بالتوازي.' },
      { en: 'Waiting for a round abandons an unstable patient to deteriorate.', ar: 'انتظار جولة يتخلى عن مريض غير مستقر ليتدهور.' },
      { en: 'Documentation follows treatment; it never precedes a lifesaving drug.', ar: 'التوثيق يتبع العلاج؛ ولا يسبق أبداً دواءً منقذاً للحياة.' },
    ],
  },
  'q-L14-048-09': {
    vignette: { en: 'A drowsy patient with pinpoint pupils breathes slowly after opioid use.', ar: 'مريض نعسان بحدقات دبوسية يتنفس ببطء بعد استخدام أفيون.' },
    optionRationales: [
      { en: 'That drug reverses benzodiazepines and can precipitate seizures here.', ar: 'ذلك الدواء يعكس البنزوديازيبينات وقد يثير نوبات هنا.' },
      { en: 'Correct — this antagonist reverses opioid respiratory depression directly.', ar: 'صحيح — هذا المضاد يعكس تثبيط تنفس الأفيون مباشرة.' },
      { en: 'That drug treats bradycardia, not opioid receptor effects.', ar: 'ذلك الدواء يعالج بطء القلب، لا آثار مستقبلات الأفيون.' },
      { en: 'That drug supports circulation but does not reverse opioids.', ar: 'ذلك الدواء يدعم الدورة لكنه لا يعكس الأفيونات.' },
    ],
  },
  'q-L14-048-10': {
    vignette: { en: 'The radial pulse feels weak and missing beats compared with the central pulse.', ar: 'النبض الكعبري ضعيف ويفقد ضربات مقارنة بالنبض المركزي.' },
    optionRationales: [
      { en: 'Anxiety quickens the pulse; it does not create a deficit.', ar: 'القلق يسرع النبض؛ ولا يخلق عجزاً.' },
      { en: 'Correct — a pulse deficit signals poor perfusion needing immediate escalation.', ar: 'صحيح — عجز نبض يشير لتروية ضعيفة تحتاج تصعيداً فورياً.' },
      { en: 'A new pulse deficit is never dismissed as a normal variant.', ar: 'عجز نبض جديد أبداً لا يُرفض كمتغير طبيعي.' },
      { en: 'Dehydration may contribute, but the deficit itself demands escalation.', ar: 'الجفاف قد يسهم، لكن العجز نفسه يطالب بالتصعيد.' },
    ],
  },
  'q-L14-048-11': {
    vignette: { en: 'Repeat lactate comes back higher despite ongoing resuscitation.', ar: 'تعود لاكتات مكررة أعلى رغم إنعاش جارٍ.' },
    optionRationales: [
      { en: 'Successful resuscitation clears lactate; a rise means the opposite.', ar: 'إنعاش ناجح يصفي اللاكتات؛ والصعود يعني العكس.' },
      { en: 'Correct — rising lactate shows ongoing hypoperfusion that needs escalation.', ar: 'صحيح — لاكتات صاعدة تظهر نقص تروية جارياً يحتاج تصعيداً.' },
      { en: 'Dismissing it as laboratory error risks missing worsening shock.', ar: 'رفضها كخطأ مختبر يخاطر بتفويت صدمة متفاقمة.' },
      { en: 'Lactate trend is a core resuscitation marker, never unimportant.', ar: 'اتجاه اللاكتات مؤشر إنعاش أساسي، أبداً ليس غير مهم.' },
    ],
  },
  'q-L14-048-12': {
    vignette: { en: 'An exam question lists several reasonable actions for an unstable patient.', ar: 'سؤال امتحان يسرد إجراءات معقولة عدة لمريض غير مستقر.' },
    optionRationales: [
      { en: 'The most complete care may bury the one action needed first.', ar: 'الرعاية الأكمل قد تدفن الإجراء الواحد اللازم أولاً.' },
      { en: 'Correct — priority questions ask what is most life-threatening and done first.', ar: 'صحيح — أسئلة الأولوية تسأل ما الأكثر تهديداً للحياة ويُفعل أولاً.' },
      { en: 'Doctor preference does not outrank a life-threatening problem.', ar: 'تفضيل الطبيب لا يتفوق على مشكلة مهددة للحياة.' },
      { en: 'Option length is a test-taking trap, not a clinical criterion.', ar: 'طول الخيار فخ امتحاني، لا معيار سريري.' },
    ],
  },
  // quiz-NV-L15-001 — Preoperative Assessment: History, Risk Stratification and Optimisation
  'q-L15-001-01': {
    vignette: { en: 'A patient attends clinic a week before planned major surgery.', ar: 'يحضر مريض عيادة قبل أسبوع من جراحة كبرى مخططة.' },
    optionRationales: [
      { en: 'Paperwork is a by-product; assessment exists to change outcomes.', ar: 'الأوراق منتج جانبي؛ والتقييم موجود لتغيير النتائج.' },
      { en: 'Correct — finding and reducing risks before anaesthesia prevents avoidable harm.', ar: 'صحيح — إيجاد المخاطر وتقليلها قبل التخدير يمنع ضرراً قابلاً للتجنب.' },
      { en: 'Surgeon choice is settled elsewhere, not by preoperative assessment.', ar: 'اختيار الجراح يُحسم في مكان آخر، لا بالتقييم قبل الجراحة.' },
      { en: 'Fees are administrative and never the purpose of assessment.', ar: 'الرسوم إدارية وأبداً ليست غرض التقييم.' },
    ],
  },
  'q-L15-001-02': {
    vignette: { en: 'The anaesthetist grades a patient whose severe disease threatens life daily.', ar: 'يصنف طبيب التخدير مريضاً يهدد مرضه الشديد حياته يومياً.' },
    optionRationales: [
      { en: 'A completely healthy patient sits at the lowest ASA grade.', ar: 'مريض سليم تماماً يجلس في أدنى درجة ASA.' },
      { en: 'Mild systemic disease is a lower grade than this description.', ar: 'مرض جهازي خفيف درجة أدنى من هذا الوصف.' },
      { en: 'Correct — severe systemic disease constantly threatening life defines this grade.', ar: 'صحيح — مرض جهازي شديد يهدد الحياة باستمرار يعرّف هذه الدرجة.' },
      { en: 'Brain death for organ donation is the highest separate grade.', ar: 'موت الدماغ للتبرع بالأعضاء هو الدرجة المنفصلة الأعلى.' },
    ],
  },
  'q-L15-001-03': {
    vignette: { en: 'Preoperative history reveals several conditions before elective surgery.', ar: 'يكشف تاريخ قبل الجراحة حالات عدة قبل جراحة اختيارية.' },
    optionRationales: [
      { en: 'Treated hypertension adds modest risk compared with recent infarction.', ar: 'ارتفاع ضغط معالج يضيف خطراً متواضعاً مقارنة باحتشاء حديث.' },
      { en: 'Correct — a recent infarction greatly raises perioperative cardiac events.', ar: 'صحيح — احتشاء حديث يرفع كثيراً أحداث القلب حول الجراحة.' },
      { en: 'Mild anaemia matters, but far less than recent infarction.', ar: 'فقر دم خفيف مهم، لكن أقل بكثير من احتشاء حديث.' },
      { en: 'Well-controlled asthma mainly affects lungs, not cardiac risk.', ar: 'ربو مضبوط جيداً يؤثر أساساً بالرئتين، لا خطر القلب.' },
    ],
  },
  'q-L15-001-04': {
    vignette: { en: 'The nurse asks what activity a patient manages without breathlessness.', ar: 'تسأل الممرضة عن نشاط يديره مريض دون ضيق نفس.' },
    optionRationales: [
      { en: 'Correct — metabolic equivalents estimate functional capacity and cardiac reserve.', ar: 'صحيح — المكافئات الاستقلابية تقدر القدرة الوظيفية واحتياطي القلب.' },
      { en: 'Fluid litres measure balance, not exercise capacity.', ar: 'لترات السوائل تقيس التوازن، لا قدرة التمرين.' },
      { en: 'That score grades consciousness, not functional capacity.', ar: 'تلك الدرجة تصنف الوعي، لا القدرة الوظيفية.' },
      { en: 'Body surface area guides some dosing, not capacity.', ar: 'مساحة سطح الجسم توجه بعض الجرعات، لا القدرة.' },
    ],
  },
  'q-L15-001-05': {
    vignette: { en: 'A smoker asks when to stop before elective surgery next month.', ar: 'مدخن يسأل متى يتوقف قبل جراحة اختيارية الشهر المقبل.' },
    optionRationales: [
      { en: 'That brief pause helps carbon monoxide only, not wound healing.', ar: 'تلك الوقفة القصيرة تساعد أول أكسيد الكربون فقط، لا التئام الجرح.' },
      { en: 'A day of abstinence leaves airway reactivity and healing unchanged.', ar: 'يوم امتناع يترك تفاعلية مجرى الهواء والالتئام دون تغيير.' },
      { en: 'Correct — stopping this far ahead improves lungs, wounds and complications.', ar: 'صحيح — التوقف قبل هذا الحد يحسن الرئتين والجروح والمضاعفات.' },
      { en: 'Longer is better, but benefit does not require waiting that long.', ar: 'الأطول أفضل، لكن الفائدة لا تتطلب انتظار كل هذا.' },
    ],
  },
  'q-L15-001-06': {
    vignette: { en: 'A patient on warfarin is listed for elective surgery next week.', ar: 'مريض على الوارفارين مدرج لجراحة اختيارية الأسبوع المقبل.' },
    optionRationales: [
      { en: 'Stopping secretly risks clotting and leaves the team uninformed.', ar: 'الإيقاف سراً يخاطر بالتخثر ويترك الفريق دون علم.' },
      { en: 'Correct — prescriber review with a documented plan balances bleeding and clotting.', ar: 'صحيح — مراجعة الواصف بخطة موثقة توازن النزف والتخثر.' },
      { en: 'Doubling the dose invites surgical bleeding catastrophically.', ar: 'مضاعفة الجرعة تدعو نزفاً جراحياً بشكل كارثي.' },
      { en: 'Routine reversal is not given without a prescriber plan.', ar: 'عكس روتيني لا يُعطى دون خطة واصف.' },
    ],
  },
  'q-L15-001-07': {
    vignette: { en: 'The theatre checklist is worked through before transfer to theatre.', ar: 'تُستعرض قائمة تحقق المسرح قبل النقل للمسرح.' },
    optionRationales: [
      { en: 'A hearing aid needed for communication stays until anaesthesia where possible.', ar: 'سماعة لازمة للتواصل تبقى حتى التخدير حيثما أمكن.' },
      { en: 'Correct — dentures risk airway obstruction and jewellery risks burns and loss.', ar: 'صحيح — أطقم الأسنان تخاطر بانسداد مجرى هواء والمجوهرات بحروق وفقدان.' },
      { en: 'Compression stockings are worn to prevent venous thrombosis.', ar: 'جوارب الضغط تُلبس لمنع خثار وريدي.' },
      { en: 'The identification band must stay for safe patient checks.', ar: 'سوار التعريف يجب أن يبقى لفحوص مريض آمنة.' },
    ],
  },
  'q-L15-001-08': {
    vignette: { en: 'The surgeon marks the operative site while the patient is awake.', ar: 'يعلّم الجراح موقع العملية بينما المريض مستيقظ.' },
    optionRationales: [
      { en: 'Preference alone cannot override consent and imaging evidence.', ar: 'التفضيل وحده لا يتجاوز دليل الموافقة والتصوير.' },
      { en: 'Correct — mark, consent form and imaging must all agree.', ar: 'صحيح — العلامة ونموذج الموافقة والتصوير يجب أن تتفق كلها.' },
      { en: 'List order says nothing about which side to operate.', ar: 'ترتيب القائمة لا يقول شيئاً عن أي جانب يُعمل.' },
      { en: 'Bed number identifies location, never the operative site.', ar: 'رقم السرير يحدد المكان، أبداً لا موقع العملية.' },
    ],
  },
  'q-L15-001-09': {
    vignette: { en: 'On the morning of surgery a patient coughs productively with new fever.', ar: 'في صباح الجراحة يسعل مريض ببلغم مع حمى جديدة.' },
    optionRationales: [
      { en: 'Proceeding silently risks pneumonia and anaesthetic complications.', ar: 'المضي بصمت يخاطر بالتهاب رئوي ومضاعفات تخدير.' },
      { en: 'Correct — the surgical and anaesthetic team must reassess before proceeding.', ar: 'صحيح — يجب على فريق الجراحة والتخدير إعادة التقييم قبل المضي.' },
      { en: 'Masking fever without telling anyone hides a changing risk.', ar: 'إخفاء الحمى دون إخبار أحد يخفي خطراً متغيراً.' },
      { en: 'Cancelling alone exceeds the nurse role; escalate instead.', ar: 'الإلغاء وحده يتجاوز دور الممرضة؛ صعّد بدلاً من ذلك.' },
    ],
  },
  'q-L15-001-10': {
    vignette: { en: 'The nurse weighs a patient during preoperative assessment.', ar: 'تزن الممرضة مريضاً أثناء تقييم قبل الجراحة.' },
    optionRationales: [
      { en: 'Billing never drives a clinical preoperative measurement.', ar: 'الفوترة أبداً لا تدفع قياساً سريرياً قبل الجراحة.' },
      { en: 'Correct — weight guides drug dosing and fluid planning safely.', ar: 'صحيح — الوزن يوجه جرعات الدواء وتخطيط السوائل بأمان.' },
      { en: 'The kitchen uses diet orders, not assessment weight alone.', ar: 'المطبخ يستخدم أوامر حمية، لا وزن تقييم وحده.' },
      { en: 'Without weight, weight-based dosing becomes guesswork and danger.', ar: 'دون وزن، تصبح جرعات حسب الوزن تخميناً وخطراً.' },
    ],
  },
  'q-L15-001-11': {
    vignette: { en: 'Weeks before surgery, exercise and nutrition support are offered.', ar: 'قبل أسابيع من الجراحة، يُعرض دعم تمرين وتغذية.' },
    optionRationales: [
      { en: 'Minor skin surgery gains little from weeks of prehabilitation.', ar: 'جراحة جلد بسيطة تكسب قليلاً من أسابيع تأهيل مسبق.' },
      { en: 'Correct — major abdominal and thoracic surgery benefits most from prehabilitation.', ar: 'صحيح — جراحة بطن وصدر كبرى تستفيد أكثر من التأهيل المسبق.' },
      { en: 'Dental extraction does not need cardiopulmonary conditioning beforehand.', ar: 'خلع أسنان لا يحتاج تكييفاً قلبياً رئوياً مسبقاً.' },
      { en: 'Eye surgery recovery rarely depends on fitness reserves.', ar: 'تعافي جراحة عين نادراً ما يعتمد على احتياطيات لياقة.' },
    ],
  },
  'q-L15-001-12': {
    vignette: { en: 'Baseline observations are recorded before the patient leaves for theatre.', ar: 'تُسجل ملاحظات أساسية قبل مغادرة المريض للمسرح.' },
    optionRationales: [
      { en: 'Temperature alone cannot show postoperative deterioration patterns.', ar: 'الحرارة وحدها لا تظهر أنماط تدهور بعد الجراحة.' },
      { en: 'Correct — vitals, saturation and weight allow meaningful later comparison.', ar: 'صحيح — علامات وتشبع ووزن تتيح مقارنة لاحقة ذات معنى.' },
      { en: 'Blood group matters for transfusion, not baseline comparison.', ar: 'فصيلة الدم مهمة لنقل الدم، لا مقارنة أساسية.' },
      { en: 'Mood is noted kindly, but it is not a physiological baseline.', ar: 'المزاج يُلاحظ بلطف، لكنه ليس أساساً فسيولوجياً.' },
    ],
  },
  // quiz-NV-L15-002 — Informed Consent for Surgery: Principles and Nursing Responsibilities
  'q-L15-002-01': {
    vignette: { en: 'A consent form is signed, but the discussion behind it was rushed.', ar: 'يُوقع نموذج موافقة، لكن النقاش خلفه كان متسرعاً.' },
    optionRationales: [
      { en: 'Capacity is essential; without it consent is not valid.', ar: 'الأهلية أساسية؛ وبدونها الموافقة غير صالحة.' },
      { en: 'Adequate information is essential for an informed decision.', ar: 'معلومات كافية أساسية لقرار مستنير.' },
      { en: 'Voluntariness is essential; pressure invalidates consent.', ar: 'الطوعية أساسية؛ والضغط يبطل الموافقة.' },
      { en: 'Correct — a signature from anyone is not consent without capacity, information and voluntariness.', ar: 'صحيح — توقيع من أي أحد ليس موافقة دون أهلية ومعلومات وطوعية.' },
    ],
  },
  'q-L15-002-02': {
    vignette: { en: 'A patient awaits surgery and nobody has discussed the operation yet.', ar: 'ينتظر مريض جراحة ولم يناقش أحد العملية بعد.' },
    optionRationales: [
      { en: 'A ward clerk cannot explain operative risks or alternatives.', ar: 'موظف جناح لا يستطيع شرح مخاطر عملية أو بدائل.' },
      { en: 'Correct — the person performing the procedure obtains consent for it.', ar: 'صحيح — من يجري الإجراء يحصل على الموافقة عليه.' },
      { en: 'The nurse supports and verifies consent, not obtains surgical consent.', ar: 'الممرضة تدعم الموافقة وتتحقق منها، لا تحصل على موافقة جراحية.' },
      { en: 'Family cannot consent for a capacitous adult patient.', ar: 'العائلة لا تستطيع الموافقة عن مريض بالغ ذي أهلية.' },
    ],
  },
  'q-L15-002-03': {
    vignette: { en: 'After the surgeon leaves, the nurse checks the signed consent form.', ar: 'بعد مغادرة الجراح، تفحص الممرضة نموذج الموافقة الموقع.' },
    optionRationales: [
      { en: 'Explaining surgical risks instead of the surgeon exceeds nursing scope.', ar: 'شرح مخاطر جراحية بدل الجراح يتجاوز نطاق التمريض.' },
      { en: 'Correct — verify understanding, voluntariness and that form matches plan.', ar: 'صحيح — تحقق من الفهم والطوعية وأن النموذج يطابق الخطة.' },
      { en: 'Witnessing a signature does not make consent informed.', ar: 'شهادة توقيع لا تجعل الموافقة مستنيرة.' },
      { en: 'Persuading a hesitant patient destroys voluntariness of consent.', ar: 'إقناع مريض متردد يدمر طوعية الموافقة.' },
    ],
  },
  'q-L15-002-04': {
    vignette: { en: 'A patient nods through the consent discussion without asking questions.', ar: 'يومئ مريض عبر نقاش الموافقة دون طرح أسئلة.' },
    optionRationales: [
      { en: 'Patients often say yes to please staff, hiding misunderstanding.', ar: 'المرضى يقولون نعم غالباً لإرضاء الطاقم، مخفين سوء فهم.' },
      { en: 'Correct — teach-back reveals real understanding in their own words.', ar: 'صحيح — إعادة الشرح تكشف فهماً حقيقياً بكلماتهم الخاصة.' },
      { en: 'Reading aloud proves hearing, not understanding the operation.', ar: 'القراءة بصوت عالٍ تثبت السمع، لا فهم العملية.' },
      { en: 'A leaflet supports discussion but cannot confirm understanding.', ar: 'نشرة تدعم النقاش لكنها لا تؤكد الفهم.' },
    ],
  },
  'q-L15-002-05': {
    vignette: { en: 'A patient speaks little of the local language before surgery.', ar: 'مريض يتكلم قليلاً من اللغة المحلية قبل الجراحة.' },
    optionRationales: [
      { en: 'A child interpreter filters, errs and carries an unfair burden.', ar: 'طفل مترجم يرشح ويخطئ ويحمل عبئاً غير عادل.' },
      { en: 'Correct — a professional interpreter gives accurate, confidential translation.', ar: 'صحيح — مترجم مهني يعطي ترجمة دقيقة وسرية.' },
      { en: 'Another patient breaches confidentiality and accuracy together.', ar: 'مريض آخر ينتهك السرية والدقة معاً.' },
      { en: 'Bilingual staff outside their role risk errors and coercion.', ar: 'طاقم ثنائي اللغة خارج دوره يخاطر بأخطاء وإكراه.' },
    ],
  },
  'q-L15-002-06': {
    vignette: { en: 'A patient with fluctuating confusion faces a surgical decision today.', ar: 'مريض بتشوش متقلب يواجه قراراً جراحياً اليوم.' },
    optionRationales: [
      { en: 'Capacity varies by decision complexity and over time.', ar: 'الأهلية تتنوع بتعقيد القرار وعبر الزمن.' },
      { en: 'Correct — capacity is decision-specific and can fluctuate, so reassess.', ar: 'صحيح — الأهلية خاصة بالقرار وقد تتقلب، لذا أعد التقييم.' },
      { en: 'Family views inform, but capacity assessment is clinical.', ar: 'آراء العائلة تعلم، لكن تقييم الأهلية سريري.' },
      { en: 'Age alone never determines an adult capacity.', ar: 'العمر وحده أبداً لا يحدد أهلية بالغ.' },
    ],
  },
  'q-L15-002-07': {
    vignette: { en: 'A patient waves away risk details and asks the team to proceed.', ar: 'يلوح مريض بعيداً تفاصيل مخاطر ويطلب من الفريق المضي.' },
    optionRationales: [
      { en: 'Refusing surgery punishes a capacitous patient for a lawful wish.', ar: 'رفض الجراحة يعاقب مريضاً ذا أهلية على رغبة مشروعة.' },
      { en: 'Correct — respect the wish, inform the surgeon and document the decision.', ar: 'صحيح — احترم الرغبة وأعلم الجراح ووثق القرار.' },
      { en: 'Telling family instead breaches the patient confidentiality.', ar: 'إخبار العائلة بدلاً ينتهك سرية المريض.' },
      { en: 'Forcing full details overrides autonomy the consent process protects.', ar: 'فرض تفاصيل كاملة يتجاوز استقلالية تحميها عملية الموافقة.' },
    ],
  },
  'q-L15-002-08': {
    vignette: { en: 'An unconscious patient needs lifesaving surgery with no representative available.', ar: 'مريض فاقد وعي يحتاج جراحة منقذة للحياة دون ممثل متاح.' },
    optionRationales: [
      { en: 'Waiting for a court lets a treatable emergency kill.', ar: 'انتظار محكمة يترك طارئة قابلة للعلاج تقتل.' },
      { en: 'Correct — necessity permits lifesaving treatment with careful documentation.', ar: 'صحيح — الضرورة تسمح بعلاج منقذ للحياة مع توثيق دقيق.' },
      { en: 'Forbidding treatment abandons a patient who cannot consent.', ar: 'حظر العلاج يتخلى عن مريض لا يستطيع الموافقة.' },
      { en: 'A nurse signature cannot substitute for legal necessity.', ar: 'توقيع ممرضة لا يحل محل ضرورة قانونية.' },
    ],
  },
  'q-L15-002-09': {
    vignette: { en: 'The consent form and the site mark name opposite knees.', ar: 'نموذج الموافقة وعلامة الموقع يسميان ركبتين متعاكستين.' },
    optionRationales: [
      { en: 'Proceeding with the mark risks wrong-site surgery.', ar: 'المضي بالعلامة يخاطر بجراحة موقع خاطئ.' },
      { en: 'Correct — stop and resolve the discrepancy with the surgeon first.', ar: 'صحيح — توقف وحل التباين مع الجراح أولاً.' },
      { en: 'Amending the form alone may falsify what was consented.', ar: 'تصحيح النموذج وحده قد يزيف ما تمت الموافقة عليه.' },
      { en: 'Family cannot choose the operative side for the patient.', ar: 'العائلة لا تستطيع اختيار جانب العملية للمريض.' },
    ],
  },
  'q-L15-002-10': {
    vignette: { en: 'Several patients are asked to consent before their operations.', ar: 'يُطلب من مرضى عدة الموافقة قبل عملياتهم.' },
    optionRationales: [
      { en: 'A calm adult asking questions shows capacity in action.', ar: 'بالغ هادئ يطرح أسئلة يظهر أهلية في العمل.' },
      { en: 'Correct — a confused patient who cannot explain the decision lacks capacity.', ar: 'صحيح — مريض مشوش لا يستطيع شرح القرار يفتقر للأهلية.' },
      { en: 'A hearing aid supports communication and preserves capacity.', ar: 'سماعة تدعم التواصل وتحفظ الأهلية.' },
      { en: 'An interpreter enables valid consent across language difference.', ar: 'مترجم يتيح موافقة صالحة عبر اختلاف لغة.' },
    ],
  },
  'q-L15-002-11': {
    vignette: { en: 'The nurse documents a consent discussion that included an interpreter.', ar: 'توثق الممرضة نقاش موافقة شمل مترجماً.' },
    optionRationales: [
      { en: 'A signature alone proves nothing about the discussion.', ar: 'توقيع وحده لا يثبت شيئاً عن النقاش.' },
      { en: 'Correct — who consented, discussion, interpreter use and deferred questions belong in notes.', ar: 'صحيح — من وافق والنقاش واستخدام المترجم وأسئلة مؤجلة تنتمي للملاحظات.' },
      { en: 'Surgeon opinion alone omits the patient voice entirely.', ar: 'رأي الجراح وحده يحذف صوت المريض تماماً.' },
      { en: 'A signed form still needs the discussion recorded.', ar: 'نموذج موقع ما زال يحتاج تسجيل النقاش.' },
    ],
  },
  'q-L15-002-12': {
    vignette: { en: 'A patient asks the nurse detailed questions about surgical risks.', ar: 'يسأل مريض الممرضة أسئلة مفصلة عن مخاطر جراحية.' },
    optionRationales: [
      { en: 'Personal opinion may misstate risks the surgeon must explain.', ar: 'رأي شخصي قد يخطئ مخاطر يجب على الجراح شرحها.' },
      { en: 'Correct — acknowledge the question and arrange the surgeon to answer.', ar: 'صحيح — أقر بالسؤال ورتب للجراح أن يجيب.' },
      { en: 'Calling risks minimal dismisses a legitimate concern falsely.', ar: 'وصف المخاطر بالضئيلة يرفض قلقاً مشروعاً زوراً.' },
      { en: 'Changing the subject leaves consent uninformed and trust damaged.', ar: 'تغيير الموضوع يترك موافقة غير مستنيرة وثقة متضررة.' },
    ],
  },
  // quiz-NV-L15-003 — Preoperative Preparation: Fasting, Medication Review and Skin Preparation
  'q-L15-003-01': {
    vignette: { en: 'A patient asks whether a small drink is allowed before anaesthesia.', ar: 'يسأل مريض إن كان شراب صغير مسموحاً قبل التخدير.' },
    optionRationales: [
      { en: 'Correct — clear fluids empty quickly and are allowed until this point.', ar: 'صحيح — سوائل صافية تفرغ بسرعة ومسموحة حتى هذه النقطة.' },
      { en: 'That interval applies to food, unnecessarily dehydrating fluid drinkers.', ar: 'ذلك الفاصل ينطبق على الطعام، مجففاً شاربي السوائل بلا داعٍ.' },
      { en: 'That long fluid fast causes thirst, headache and hypotension.', ar: 'صيام سوائل طويل هكذا يسبب عطشاً وصداعاً وهبوط ضغط.' },
      { en: 'A full day without fluids is harmful and never required.', ar: 'يوم كامل دون سوائل ضار وأبداً غير مطلوب.' },
    ],
  },
  'q-L15-003-02': {
    vignette: { en: 'A patient plans a light breakfast before afternoon surgery.', ar: 'يخطط مريض لفطور خفيف قبل جراحة بعد الظهر.' },
    optionRationales: [
      { en: 'That interval suits clear fluids; food empties far slower.', ar: 'ذلك الفاصل يناسب سوائل صافية؛ والطعام يفرغ أبطأ بكثير.' },
      { en: 'That interval still leaves food in the stomach at induction.', ar: 'ذلك الفاصل ما زال يترك طعاماً في المعدة عند التحريض.' },
      { en: 'Correct — a light meal needs this interval to empty safely.', ar: 'صحيح — وجبة خفيفة تحتاج هذا الفاصل لتفرغ بأمان.' },
      { en: 'Longer than needed adds discomfort without extra safety.', ar: 'أطول من اللازم يضيف انزعاجاً دون سلامة إضافية.' },
    ],
  },
  'q-L15-003-03': {
    vignette: { en: 'A patient has fasted since midnight for late-afternoon surgery.', ar: 'صام مريض منذ منتصف الليل لجراحة آخر بعد الظهر.' },
    optionRationales: [
      { en: 'Longer fasting does not lower aspiration beyond guideline intervals.', ar: 'صيام أطول لا يخفض الاستنشاق أكثر من فواصل الإرشاد.' },
      { en: 'Correct — prolonged fasting dehydrates and distresses without improving safety.', ar: 'صحيح — صيام مطول يجفف ويضيق دون تحسين سلامة.' },
      { en: 'Guideline fasting is timed, not imposed on everyone equally long.', ar: 'صيام الإرشاد موقوت، لا مفروض على الجميع بطول متساوٍ.' },
      { en: 'A full day of fasting is never a routine requirement.', ar: 'يوم كامل من الصيام أبداً ليس مطلباً روتينياً.' },
    ],
  },
  'q-L15-003-04': {
    vignette: { en: 'Morning medicines are reviewed on the day of surgery.', ar: 'تُراجع أدوية الصباح في يوم الجراحة.' },
    optionRationales: [
      { en: 'That drug is usually held around surgery per prescriber plan.', ar: 'ذلك الدواء يُوقف عادة حول الجراحة وفق خطة الواصف.' },
      { en: 'Correct — continuing it prevents rebound tachycardia and ischaemia.', ar: 'صحيح — استمراره يمنع تسارع قلب ارتدادياً ونقص تروية.' },
      { en: 'That anticoagulant follows a stopping plan to limit bleeding.', ar: 'مضاد التخثر ذاك يتبع خطة إيقاف للحد من النزف.' },
      { en: 'That preventive use is often paused to reduce bleeding.', ar: 'ذلك الاستخدام الوقائي يُوقف غالباً لتقليل النزف.' },
    ],
  },
  'q-L15-003-05': {
    vignette: { en: 'Hair at the incision site needs removal before theatre.', ar: 'شعر عند موقع الشق يحتاج إزالة قبل المسرح.' },
    optionRationales: [
      { en: 'A razor nicks skin, seeding bacteria and raising infection risk.', ar: 'شفرة تجرح الجلد، زارعة بكتيريا ورافعة خطر عدوى.' },
      { en: 'Correct — clippers only if necessary minimise skin trauma and infection.', ar: 'صحيح — ماكينة قص فقط عند الضرورة تقلل رضح جلد وعدوى.' },
      { en: 'Wax traumatises skin and is never a surgical preparation.', ar: 'الشمع يرضح الجلد وأبداً ليس تحضيراً جراحياً.' },
      { en: 'Chemical cream on an incision site irritates and contaminates.', ar: 'كريم كيميائي على موقع شق يهيج ويلوث.' },
    ],
  },
  'q-L15-003-06': {
    vignette: { en: 'Skin at the operative site is prepared before draping.', ar: 'يُحضر جلد موقع العملية قبل التغطية.' },
    optionRationales: [
      { en: 'Moisturising is cosmetic and irrelevant to surgical preparation.', ar: 'الترطيب تجميلي وغير مرتبط بتحضير جراحي.' },
      { en: 'Correct — reducing skin bacteria lowers surgical site infection risk.', ar: 'صحيح — تقليل بكتيريا الجلد يخفض خطر عدوى موقع الجراحة.' },
      { en: 'Skin preparation does not numb; anaesthesia does that.', ar: 'تحضير الجلد لا يخدر؛ فالتخدير يفعل ذلك.' },
      { en: 'Bleeding control comes from surgical technique, not antiseptic.', ar: 'ضبط النزف من تقنية جراحية، لا مطهر.' },
    ],
  },
  'q-L15-003-07': {
    vignette: { en: 'After bowel preparation a patient feels dizzy and weak.', ar: 'بعد تحضير أمعاء يشعر مريض بدوار وضعف.' },
    optionRationales: [
      { en: 'Bowel preparation loses potassium, so high potassium is unlikely.', ar: 'تحضير الأمعاء يفقد بوتاسيوم، لذا فرط بوتاسيوم غير محتمل.' },
      { en: 'Correct — fluid and potassium losses cause dehydration and hypokalaemia.', ar: 'صحيح — فقدان سوائل وبوتاسيوم يسبب جفافاً ونقص بوتاسيوم.' },
      { en: 'High glucose is not a typical bowel preparation effect.', ar: 'جلوكوز عالٍ ليس أثراً نموذجياً لتحضير أمعاء.' },
      { en: 'Excess red cells do not follow bowel preparation losses.', ar: 'كريات حمراء زائدة لا تتبع خسائر تحضير أمعاء.' },
    ],
  },
  'q-L15-003-08': {
    vignette: { en: 'Before abdominal surgery the nurse teaches breathing exercises.', ar: 'قبل جراحة بطن تعلم الممرضة تمارين تنفس.' },
    optionRationales: [
      { en: 'Bed rest collapses lung bases and invites pneumonia.', ar: 'راحة السرير تنهار بقواعد الرئة وتدعو التهاباً رئوياً.' },
      { en: 'Correct — deep breathing, coughing and spirometry keep lungs expanded.', ar: 'صحيح — تنفس عميق وسعال وقياس تنفس تحفيزي تبقي الرئتين متوسعتين.' },
      { en: 'Restricting fluid thickens secretions and hinders clearance.', ar: 'تقييد السائل يثخن الإفرازات ويعيق التصفية.' },
      { en: 'Avoiding movement worsens atelectasis and thrombosis risk.', ar: 'تجنب الحركة يسوء انخماص الرئة وخطر الخثار.' },
    ],
  },
  'q-L15-003-09': {
    vignette: { en: 'A patient lists herbal supplements during preoperative assessment.', ar: 'يسرد مريض مكملات عشبية أثناء تقييم قبل الجراحة.' },
    optionRationales: [
      { en: 'That vitamin is not a recognised surgical bleeding risk.', ar: 'ذلك الفيتامين ليس خطر نزف جراحي معترفاً به.' },
      { en: 'Correct — this herb impairs platelet function and raises bleeding risk.', ar: 'صحيح — هذه العشبة تضعف وظيفة الصفيحات وترفع خطر النزف.' },
      { en: 'That mineral does not impair clotting before surgery.', ar: 'ذلك المعدن لا يضعف التخثر قبل الجراحة.' },
      { en: 'That vitamin is not linked to perioperative bleeding.', ar: 'ذلك الفيتامين غير مرتبط بنزف حول الجراحة.' },
    ],
  },
  'q-L15-003-10': {
    vignette: { en: 'A fasting patient who uses insulin awaits morning surgery.', ar: 'مريض صائم يستخدم أنسولين ينتظر جراحة صباحية.' },
    optionRationales: [
      { en: 'Usual insulin while fasting invites dangerous hypoglycaemia.', ar: 'أنسولين معتاد أثناء الصيام يدعو نقص جلوكوز خطيراً.' },
      { en: 'Correct — follow the documented holding plan and monitor glucose closely.', ar: 'صحيح — اتبع خطة الإيقاف الموثقة وراقب الجلوكوز بدقة.' },
      { en: 'Omitting monitoring hides hypo- or hyperglycaemia until harm.', ar: 'حذف المراقبة يخفي نقص أو فرط جلوكوز حتى الضرر.' },
      { en: 'Extra insulin while fasting deepens hypoglycaemia risk further.', ar: 'أنسولين إضافي أثناء الصيام يعمق خطر نقص الجلوكوز أكثر.' },
    ],
  },
  'q-L15-003-11': {
    vignette: { en: 'An anxious patient asks repeated questions the night before surgery.', ar: 'مريض قلق يطرح أسئلة متكررة ليلة قبل الجراحة.' },
    optionRationales: [
      { en: 'Sedating everyone adds risk and ignores individual needs.', ar: 'تخدير الجميع يضيف خطراً ويتجاهل احتياجات فردية.' },
      { en: 'Correct — clear information and teaching reduce fear of the unknown.', ar: 'صحيح — معلومات واضحة وتعليم يقللان خوف المجهول.' },
      { en: 'Avoiding discussion leaves imagination to fill the gaps.', ar: 'تجنب النقاش يترك الخيال يملأ الفجوات.' },
      { en: 'Longer fasting adds thirst and distress, not calm.', ar: 'صيام أطول يضيف عطشاً وضيقاً، لا هدوءاً.' },
    ],
  },
  'q-L15-003-12': {
    vignette: { en: 'The nurse completes the fasting section of the preoperative checklist.', ar: 'تكمل الممرضة قسم الصيام من قائمة تحقق قبل الجراحة.' },
    optionRationales: [
      { en: 'A bare fasting label hides timing errors that matter.', ar: 'ملصق صيام مجرد يخفي أخطاء توقيت مهمة.' },
      { en: 'Correct — exact time and type of last intake guide safe anaesthesia.', ar: 'صحيح — وقت ونوع آخر تناول بدقة يوجهان تخديراً آمناً.' },
      { en: 'Weight alone says nothing about stomach contents.', ar: 'الوزن وحده لا يقول شيئاً عن محتويات معدة.' },
      { en: 'Undocumented fasting leaves the anaesthetist guessing dangerously.', ar: 'صيام غير موثق يترك طبيب التخدير يخمن بشكل خطير.' },
    ],
  },
};
