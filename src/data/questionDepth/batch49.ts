/**
 * Phase 49 question depth, batch 49 — quiz-NV-L16-024 (Medication Error
 * Prevention Systems), quiz-NV-L16-025 (Falls Prevention Programmes in
 * Hospital Care), quiz-NV-L16-026 (Pressure Injury Prevention
 * Programmes), quiz-NV-L16-027 (Hand Hygiene Compliance Programmes),
 * quiz-NV-L16-028 (Quality Improvement Methods) and quiz-NV-L16-029
 * (Lean Thinking in Healthcare).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH49_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L16-024 — Medication Error Prevention Systems
  'q-L16-024-01': {
    vignette: { en: 'A prescribing error travels through dispensing to the bedside.', ar: 'خطأ وصف يسافر عبر صرف إلى جانب سرير.' },
    optionRationales: [
      { en: 'Administration is last step, not only error origin point.', ar: 'إعطاء خطوة أخيرة، لا نقطة أصل خطأ وحيدة.' },
      { en: 'Correct — errors originate at any stage, including prescribing and transcribing.', ar: 'صحيح — أخطاء تنشأ بأي مرحلة، شاملة وصفاً ونسخاً.' },
      { en: 'Dispensing errors matter, but upstream prescribing errors also reach patients.', ar: 'أخطاء صرف تهم، لكن أخطاء وصف سابقة تصل مرضى أيضاً.' },
      { en: 'Monitoring failures miss effects; earlier stages create errors too.', ar: 'فشل مراقبة يفوت آثاراً؛ مراحل مبكرة تخلق أخطاء أيضاً.' },
    ],
  },
  'q-L16-024-02': {
    vignette: { en: 'A scanner checks medicine against the patient record electronically.', ar: 'ماسح يفحص دواء ضد سجل مريض إلكترونياً.' },
    optionRationales: [
      { en: 'Memory fails under interruption and workload predictably every shift.', ar: 'ذاكرة تفشل تحت مقاطعة وعبء بتوقع كل وردية.' },
      { en: 'Correct — barcode scanning adds independent technological check at administration.', ar: 'صحيح — مسح باركود يضيف فحصاً تقنياً مستقلاً عند إعطاء.' },
      { en: 'Longer shifts increase fatigue errors despite continuity gains claimed.', ar: 'ورديات أطول تزيد أخطاء إجهاد رغم مكاسب استمرارية مدعاة.' },
      { en: 'Verbal orders remove written verification and invite mishearing.', ar: 'أوامر شفهية تزيل تحققاً مكتوباً وتدعو سوء سماع.' },
    ],
  },
  'q-L16-024-03': {
    vignette: { en: 'A concentrated electrolyte is stored under restricted access rules.', ar: 'إلكتروليت مركز يُخزن تحت قواعد وصول مقيد.' },
    optionRationales: [
      { en: 'Paracetamol needs care, but is not classified high-alert concentrated electrolyte.', ar: 'باراسيتامول يحتاج عناية، لكنه ليس إلكتروليتاً مركزاً عالي تنبيه مصنفاً.' },
      { en: 'Correct — concentrated potassium chloride can cause fatal arrhythmia undiluted.', ar: 'صحيح — كلوريد بوتاسيوم مركز قد يسبب اضطراب نظم قاتلاً غير مخفف.' },
      { en: 'Oral rehydration salts carry far lower acute lethality risk.', ar: 'أملاح إماهة فموية تحمل خطر فتك حاد أقل بكثير.' },
      { en: 'Multivitamins do not threaten immediate fatal cardiac rhythm disturbance.', ar: 'فيتامينات متعددة لا تهدد اضطراب نظم قلب قاتلاً فورياً.' },
    ],
  },
  'q-L16-024-04': {
    vignette: { en: 'Two nurses verify a high-alert preparation before administration today.', ar: 'ممرضتان تتحققان تحضيراً عالي تنبيه قبل إعطاء اليوم.' },
    optionRationales: [
      { en: 'Shared calculation discussion anchors second nurse to first answer.', ar: 'نقاش حساب مشترك يرسخ ممرضة ثانية لإجابة أولى.' },
      { en: 'Correct — second person verifies separately without being told answer.', ar: 'صحيح — شخص ثانٍ يتحقق منفصلاً دون إخباره إجابة.' },
      { en: 'Same nurse twice repeats same blind spot both times.', ar: 'ممرضة نفسها مرتين تكرر نقطة عمى نفسها مرتين.' },
      { en: 'Patients cannot verify calculations or preparation competence professionally.', ar: 'مرضى لا يستطيعون تحقق حسابات أو كفاءة تحضير مهنياً.' },
    ],
  },
  'q-L16-024-05': {
    vignette: { en: 'Identity bands are scanned before every medicine round begins.', ar: 'أساور هوية تُمسح قبل بدء كل جولة دواء.' },
    optionRationales: [
      { en: 'Carefulness exhortation changes no system that permits wrong patient.', ar: 'حث حرص لا يغير نظاماً يسمح مريضاً خاطئاً.' },
      { en: 'Correct — barcode identity scanning makes wrong-patient administration hard.', ar: 'صحيح — مسح هوية باركود يجعل إعطاء مريض خاطئ صعباً.' },
      { en: 'Name-sorted storage invites selection slips between similar names.', ar: 'تخزين مرتب اسماً يدعو زلّات اختيار بين أسماء متشابهة.' },
      { en: 'Fewer nurses raise workload and wrong-patient risk further.', ar: 'ممرضات أقل يرفعن عبئاً وخطر مريض خاطئ أكثر.' },
    ],
  },
  'q-L16-024-06': {
    vignette: { en: 'Two similarly named medicines sit side by side currently.', ar: 'دواءان متشابها اسم يجلسان جنباً لجنب حالياً.' },
    optionRationales: [
      { en: 'Memorised differences fail under fatigue, interruption and pressure.', ar: 'فروق محفوظة تفشل تحت إجهاد ومقاطعة وضغط.' },
      { en: 'Correct — tall-man lettering, separation and electronic alerts reduce confusion.', ar: 'صحيح — أحرف مميزة وفصل وتنبيهات إلكترونية تقلل التباساً.' },
      { en: 'Together storage maximises selection confusion at the shelf.', ar: 'تخزين معاً يعظم التباس اختيار عند رف.' },
      { en: 'Formulary removal may deny patients a needed medicine.', ar: 'إزالة قائمة أدوية قد تحرم مرضى دواء لازماً.' },
    ],
  },
  'q-L16-024-07': {
    vignette: { en: 'A nurse realises double the ordered amount was given.', ar: 'ممرضة تدرك ضعف كمية موصوفة أُعطي.' },
    optionRationales: [
      { en: 'Incident forms wait while patient needs assessment immediately.', ar: 'نماذج حوادث تنتظر بينما مريض يحتاج تقييماً فوراً.' },
      { en: 'Correct — assess patient and inform prescriber immediately first.', ar: 'صحيح — قيم مريضاً وأبلغ واصفاً فوراً أولاً.' },
      { en: 'Family disclosure follows clinical assessment and prescriber notification.', ar: 'إفصاح عائلة يتبع تقييماً سريرياً وإشعار واصف.' },
      { en: 'Waiting passively misses window for monitoring or reversal.', ar: 'انتظار سلبي يفوت نافذة مراقبة أو عكس.' },
    ],
  },
  'q-L16-024-08': {
    vignette: { en: 'Preparation is interrupted repeatedly by bells and questions.', ar: 'تحضير يُقاطع مراراً بأجراس وأسئلة.' },
    optionRationales: [
      { en: 'Excess staffing is rare; overload is usual contributor.', ar: 'توظيف زائد نادر؛ حمل زائد مساهم معتاد.' },
      { en: 'Correct — interruptions and workload during preparation strongly contribute errors.', ar: 'صحيح — مقاطعات وعبء أثناء تحضير يساهمان أخطاء بقوة.' },
      { en: 'Patient education improves adherence, not administration error rates.', ar: 'تعليم مريض يحسن التزاماً، لا معدلات خطأ إعطاء.' },
      { en: 'Administration records are a defence, not error cause.', ar: 'سجلات إعطاء دفاع، لا سبب خطأ.' },
    ],
  },
  'q-L16-024-09': {
    vignette: { en: 'Concentrated potassium leaves general ward stock cupboards permanently today.', ar: 'بوتاسيوم مركز يغادر خزائن مخزون جناح عام دائماً اليوم.' },
    optionRationales: [
      { en: 'Education reminds; removal physically prevents the fatal selection.', ar: 'تعليم يذكّر؛ إزالة تمنع اختياراً قاتلاً فيزيائياً.' },
      { en: 'Correct — removing dangerous product is system-level forcing function design.', ar: 'صحيح — إزالة منتج خطر تصميم وظيفة إجبار نظام.' },
      { en: 'Documentation change records risk without removing product access.', ar: 'تغيير توثيق يسجل خطراً دون إزالة وصول منتج.' },
      { en: 'Staffing numbers do not change product availability danger.', ar: 'أعداد توظيف لا تغير خطر توفر منتج.' },
    ],
  },
  'q-L16-024-10': {
    vignette: { en: 'A year of medication safety data is reviewed together.', ar: 'سنة بيانات سلامة دواء تُراجع معاً.' },
    optionRationales: [
      { en: 'Lecture attendance proves presence, not fewer harmful errors.', ar: 'حضور محاضرة يثبت وجوداً، لا أخطاء مؤذية أقل.' },
      { en: 'Correct — harmful errors fall while near-miss reporting stays stable.', ar: 'صحيح — أخطاء مؤذية تنخفض بينما إبلاغ حادث قريب مستقر.' },
      { en: 'Fewer reports may signal suppressed reporting, not safety.', ar: 'تقارير أقل قد تشير إبلاغاً مقموعاً، لا سلامة.' },
      { en: 'Updated policy alone changes no bedside practice automatically.', ar: 'سياسة محدثة وحدها لا تغير ممارسة سرير تلقائياً.' },
    ],
  },
  'q-L16-024-11': {
    vignette: { en: 'Medicine lists are compared at admission and discharge transitions.', ar: 'قوائم دواء تُقارن عند انتقالات دخول وخروج.' },
    optionRationales: [
      { en: 'New-drug allergy needs history checking, not list reconciliation mainly.', ar: 'حساسية دواء جديد تحتاج فحص تاريخ، لا مصالحة قائمة أساساً.' },
      { en: 'Correct — reconciliation prevents omissions, duplications and interactions across transitions.', ar: 'صحيح — مصالحة تمنع إغفالات وتكرارات وتفاعلات عبر انتقالات.' },
      { en: 'Needle-stick prevention uses sharps systems, not medicine lists.', ar: 'منع وخز إبر يستخدم أنظمة حادة، لا قوائم دواء.' },
      { en: 'Falls prevention is multifactorial beyond medicine list accuracy.', ar: 'منع سقوط متعدد عوامل خارج دقة قائمة دواء.' },
    ],
  },
  'q-L16-024-12': {
    vignette: { en: 'An unclear order and look-alike packaging preceded an error.', ar: 'أمر غامض وتغليف متشابه سبقا خطأ.' },
    optionRationales: [
      { en: 'Nurses do err; systems determine whether errors reach patients.', ar: 'ممرضات يخطئن؛ أنظمة تحدد هل أخطاء تصل مرضى.' },
      { en: 'Correct — blame ignores upstream orders, packaging and workload causes.', ar: 'صحيح — لوم يتجاهل أسباب أوامر وتغليف وعبء سابقة.' },
      { en: 'Last person touched error, not necessarily caused it.', ar: 'شخص أخير لمس خطأ، لا سببه بالضرورة.' },
      { en: 'Reporting reveals upstream causes blame would bury completely.', ar: 'إبلاغ يكشف أسباباً سابقة يدفنها لوم تماماً.' },
    ],
  },
  // quiz-NV-L16-025 — Falls Prevention Programmes in Hospital Care
  'q-L16-025-01': {
    vignette: { en: 'Confusion, sedatives and a dark corridor combine tonight.', ar: 'تشوش ومهدئات وممر مظلم تجتمع الليلة.' },
    optionRationales: [
      { en: 'Single-factor thinking misses interacting risks bundles must address.', ar: 'تفكير عامل واحد يفوت مخاطر متفاعلة يجب حزم معالجتها.' },
      { en: 'Correct — several interacting risk factors produce most inpatient falls.', ar: 'صحيح — عوامل خطر متفاعلة عدة تنتج معظم سقوط داخلي.' },
      { en: 'Multifactorial risk is predictable enough for effective prevention bundles.', ar: 'خطر متعدد عوامل قابل للتنبؤ بما يكفي لحزم منع فعالة.' },
      { en: 'Negligence framing ignores medicines, delirium, mobility and environment.', ar: 'تأطير إهمال يتجاهل أدوية وهذياناً وحركة وبيئة.' },
    ],
  },
  'q-L16-025-02': {
    vignette: { en: 'A confused patient keeps trying to climb from bed.', ar: 'مريض مشوش يستمر محاولة تسلق من سرير.' },
    optionRationales: [
      { en: 'Scheduled toileting removes the commonest reason patients mobilise alone.', ar: 'حمام مجدول يزيل سبباً أشيع تحرك مرضى وحدهم.' },
      { en: 'Correct — physical restraint increases injury, agitation and deconditioning risks.', ar: 'صحيح — تقييد فيزيائي يزيد مخاطر إصابة وهياج وتدهور لياقة.' },
      { en: 'Lowest bed with brakes reduces fall height and rolling.', ar: 'سرير أخفض بفرامل يقلل ارتفاع سقوط وتدحرجاً.' },
      { en: 'Non-slip footwear improves grip during supervised mobilisation safely.', ar: 'أحذية مانعة انزلاق تحسن قبضة أثناء تحريك مشرف بأمان.' },
    ],
  },
  'q-L16-025-03': {
    vignette: { en: 'A low risk score contradicts obvious new confusion today.', ar: 'درجة خطر منخفضة تناقض تشوشاً جديداً واضحاً اليوم.' },
    optionRationales: [
      { en: 'Scores never override clinical judgement about new delirium signs.', ar: 'درجات لا تتجاوز حكماً سريرياً عن علامات هذيان جديد أبداً.' },
      { en: 'Correct — reassess, investigate confusion, implement prevention regardless of score.', ar: 'صحيح — أعد تقييماً وحقق تشوشاً ونفذ منعاً بغض نظر عن درجة.' },
      { en: 'Tomorrow repeat leaves tonight fall risk completely unaddressed.', ar: 'تكرار غداً يترك خطر سقوط الليلة دون معالجة تماماً.' },
      { en: 'Restraint worsens delirium agitation and injury risk substantially.', ar: 'تقييد يفاقم هياج هذيان وخطر إصابة كثيراً.' },
    ],
  },
  'q-L16-025-04': {
    vignette: { en: 'A new sedative starts for overnight agitation this evening.', ar: 'مهدئ جديد يبدأ لهياج ليلي هذا المساء.' },
    optionRationales: [
      { en: 'Correct — new sedatives impair alertness, gait and balance strongly.', ar: 'صحيح — مهدئات جديدة تضعف يقظة ومشية وتوازناً بقوة.' },
      { en: 'Vitamin supplements rarely impair balance or alertness acutely.', ar: 'مكملات فيتامين نادراً ما تضعف توازناً أو يقظة حاداً.' },
      { en: 'Inhaled bronchodilators do not sedate or destabilise gait meaningfully.', ar: 'موسعات قصبات مستنشقة لا تهدئ أو تزعزع مشية بمعنى.' },
      { en: 'Topical emollients act on skin, not balance systems.', ar: 'مطريات موضعية تعمل جلداً، لا أنظمة توازن.' },
    ],
  },
  'q-L16-025-05': {
    vignette: { en: 'A patient is found on the floor beside bed.', ar: 'مريض يُوجد على أرضية بجانب سرير.' },
    optionRationales: [
      { en: 'Quick standing can worsen fracture or head injury harm.', ar: 'وقوف سريع قد يفاقم ضرر كسر أو إصابة رأس.' },
      { en: 'Correct — assess injury before moving the fallen patient anywhere.', ar: 'صحيح — قيم إصابة قبل تحريك مريض ساقط لأي مكان.' },
      { en: 'Incident form follows assessment and patient stabilisation first.', ar: 'نموذج حادث يتبع تقييماً وتثبيت مريض أولاً.' },
      { en: 'Room move before assessment risks moving an injured patient.', ar: 'نقل غرفة قبل تقييم يخاطر تحريك مريض مصاب.' },
    ],
  },
  'q-L16-025-06': {
    vignette: { en: 'A head strike occurs in a patient taking anticoagulant.', ar: 'ضربة رأس تحدث لمريض يأخذ مضاد تخثر.' },
    optionRationales: [
      { en: 'Mild thirst is comfort issue, not serious injury signal.', ar: 'عطش بسيط قضية راحة، لا إشارة إصابة خطيرة.' },
      { en: 'Correct — anticoagulated head strike risks intracranial bleeding needing urgent assessment.', ar: 'صحيح — ضربة رأس مضاد تخثر تخاطر نزيفاً داخل جمجمة يحتاج تقييماً عاجلاً.' },
      { en: 'Sleep desire alone is nonspecific after any fall.', ar: 'رغبة نوم وحدها غير محددة بعد أي سقوط.' },
      { en: 'Blanket request signals comfort need, not bleeding risk.', ar: 'طلب بطانية يشير حاجة راحة، لا خطر نزيف.' },
    ],
  },
  'q-L16-025-07': {
    vignette: { en: 'Night falls cluster around unsupervised toileting trips repeatedly.', ar: 'سقوط ليل يتجمع حول رحلات حمام غير مشرفة مراراً.' },
    optionRationales: [
      { en: 'Dark corridors hide obstacles patients must navigate alone.', ar: 'ممرات مظلمة تخفي عوائق يجب مرضى اجتيازها وحدهم.' },
      { en: 'Correct — proactive toileting, lighting and reachable bell address causes.', ar: 'صحيح — حمام استباقي وإضاءة وجرس قابل للوصول يعالجون أسباباً.' },
      { en: 'Four rails invite climbing and higher falls from bed.', ar: 'أربع حواجز تدعو تسلقاً وسقوطاً أعلى من سرير.' },
      { en: 'Unaided night walking builds risk faster than confidence.', ar: 'مشي ليل دون مساعدة يبني خطراً أسرع من ثقة.' },
    ],
  },
  'q-L16-025-08': {
    vignette: { en: 'Team gathers briefly after a patient fall this morning.', ar: 'فريق يجتمع قصيراً بعد سقوط مريض هذا الصباح.' },
    optionRationales: [
      { en: 'Blame decisions silence learning huddle exists to create.', ar: 'قرارات لوم تسكت تعلماً وُجد اجتماع لخلقه.' },
      { en: 'Correct — review missed factors and change patient and unit plan.', ar: 'صحيح — راجع عوامل فائتة وغير خطة مريض ووحدة.' },
      { en: 'Faster paperwork does not prevent the next fall.', ar: 'أوراق أسرع لا تمنع سقوطاً تالياً.' },
      { en: 'Family reassurance matters, but plan change prevents recurrence.', ar: 'طمأنينة عائلة تهم، لكن تغيير خطة يمنع تكراراً.' },
    ],
  },
  'q-L16-025-09': {
    vignette: { en: 'Rails are raised around a confused mobile patient routinely.', ar: 'حواجز تُرفع حول مريض مشوش متحرك روتينياً.' },
    optionRationales: [
      { en: 'Rails are climbed, converting falls into higher falls.', ar: 'حواجز تُتسلق، محولة سقوطاً لسقوط أعلى.' },
      { en: 'Correct — climbing over rails increases fall height and injury.', ar: 'صحيح — تسلق فوق حواجز يزيد ارتفاع سقوط وإصابة.' },
      { en: 'No blanket law mandates rails for all older patients.', ar: 'لا قانون شامل يفرض حواجز لكل مرضى كبار.' },
      { en: 'Legal equivalence to restraint varies by jurisdiction and use.', ar: 'تكافؤ قانوني لتقييد يختلف باختصاص واستخدام.' },
    ],
  },
  'q-L16-025-10': {
    vignette: { en: 'A falls programme reports a year of outcome data.', ar: 'برنامج سقوط يبلغ سنة بيانات نتائج.' },
    optionRationales: [
      { en: 'Completed assessments show activity, not whether patients fell less.', ar: 'تقييمات مكتملة تظهر نشاطاً، لا هل سقط مرضى أقل.' },
      { en: 'Correct — fall and injurious-fall rates with sustained reduction evaluate programme.', ar: 'صحيح — معدلات سقوط وسقوط مؤذٍ بانخفاض مستدام تقيم برنامجاً.' },
      { en: 'Rail counts may rise while injurious falls worsen.', ar: 'أعداد حواجز قد ترتفع بينما سقوط مؤذٍ يتفاقم.' },
      { en: 'Training attendance proves presence, not safer patient mobility.', ar: 'حضور تدريب يثبت وجوداً، لا حركة مريض آمنة.' },
    ],
  },
  'q-L16-025-11': {
    vignette: { en: 'Fear after falling keeps a patient in bed constantly.', ar: 'خوف بعد سقوط يبقي مريضاً في سرير باستمرار.' },
    optionRationales: [
      { en: 'Accepted immobility deconditions muscle and raises future fall risk.', ar: 'جمود مقبول يدهور عضلة ويرفع خطر سقوط مستقبلي.' },
      { en: 'Correct — address fear, supervised mobility and toileting plan restore confidence.', ar: 'صحيح — عالج خوفاً وحركة مشرفة وخطة حمام تعيد ثقة.' },
      { en: 'Catheter insertion adds infection risk to avoid supervised walking.', ar: 'إدخال قسطرة يضيف خطر عدوى لتجنب مشي مشرف.' },
      { en: 'Night restraint deepens fear, delirium and deconditioning together.', ar: 'تقييد ليل يعمق خوفاً وهذياناً وتدهور لياقة معاً.' },
    ],
  },
  'q-L16-025-12': {
    vignette: { en: 'Clutter blocks the path between bed and bathroom door.', ar: 'فوضى تسد طريقاً بين سرير وباب حمام.' },
    optionRationales: [
      { en: 'Age cannot be corrected by ward environmental changes.', ar: 'عمر لا يمكن تصحيحه بتغييرات بيئة جناح.' },
      { en: 'Correct — clutter, lighting and bell position correct within minutes.', ar: 'صحيح — فوضى وإضاءة وموقع جرس تصحح خلال دقائق.' },
      { en: 'Diagnosis guides care but is not environmental correction.', ar: 'تشخيص يوجه رعاية لكنه ليس تصحيحاً بيئياً.' },
      { en: 'Hospital location is fixed and irrelevant to bedside hazards.', ar: 'موقع مستشفى ثابت وغير ذي صلة بمخاطر سرير.' },
    ],
  },
  // quiz-NV-L16-026 — Pressure Injury Prevention Programmes
  'q-L16-026-01': {
    vignette: { en: 'A heel rests unrelieved on mattress for many hours.', ar: 'كعب يستريح دون تخفيف على مرتبة ساعات كثيرة.' },
    optionRationales: [
      { en: 'Infection follows skin breakdown; pressure initiates tissue ischaemia first.', ar: 'عدوى تتبع انكسار جلد؛ ضغط يبدأ نقص تروية نسيج أولاً.' },
      { en: 'Correct — sustained pressure and shear over bony prominence cause injury.', ar: 'صحيح — ضغط وقص مستدامان فوق بروز عظمي يسببان إصابة.' },
      { en: 'Hydration supports tissue; excess is not primary cause.', ar: 'ترطيب يدعم نسيجاً؛ زيادة ليست سبباً رئيسياً.' },
      { en: 'Linen allergy causes rash, not deep pressure tissue death.', ar: 'حساسية كتان تسبب طفحاً، لا موت نسيج ضغط عميق.' },
    ],
  },
  'q-L16-026-02': {
    vignette: { en: 'Sacral redness stays after finger pressure is released.', ar: 'احمرار عجزي يبقى بعد إطلاق ضغط إصبع.' },
    optionRationales: [
      { en: 'Exposed bone is deepest stage, not stage one.', ar: 'عظم مكشوف مرحلة أعمق، لا مرحلة واحد.' },
      { en: 'Correct — non-blanchable erythema of intact skin defines stage one.', ar: 'صحيح — احمرار غير قابل للابيضاض لجلد سليم يعرف مرحلة واحد.' },
      { en: 'Full-thickness slough loss is advanced stage injury already.', ar: 'فقد سمك كامل بانسلاخ إصابة مرحلة متقدمة بالفعل.' },
      { en: 'Visible fat means full-thickness loss beyond stage one.', ar: 'دهن ظاهر يعني فقد سمك كامل خارج مرحلة واحد.' },
    ],
  },
  'q-L16-026-03': {
    vignette: { en: 'Four patients are compared for pressure injury risk today.', ar: 'أربعة مرضى يُقارنون لخطر إصابة ضغط اليوم.' },
    optionRationales: [
      { en: 'Mobility and appetite protect tissue from sustained pressure.', ar: 'حركة وشهية تحميان نسيجاً من ضغط مستدام.' },
      { en: 'Correct — immobility, malnutrition, incontinence and poor perfusion combine highest risk.', ar: 'صحيح — جمود وسوء تغذية وسلس وتروية ضعيفة تجمع خطراً أعلى.' },
      { en: 'Sprained ankle patient usually repositions independently without difficulty.', ar: 'مريض كاحل ملتوي يعيد وضعاً مستقلاً دون صعوبة عادة.' },
      { en: 'Routine blood test waiting involves brief immobility only.', ar: 'انتظار فحص دم روتيني يشمل جموداً قصيراً فقط.' },
    ],
  },
  'q-L16-026-04': {
    vignette: { en: 'Turning schedules are set for patients on different surfaces.', ar: 'جداول تقليب تُضبط لمرضى على أسطح مختلفة.' },
    optionRationales: [
      { en: 'Fixed interval ignores surface, tissue tolerance and condition.', ar: 'فاصل ثابت يتجاهل سطحاً وتحمل نسيج وحالة.' },
      { en: 'Correct — individualise repositioning by tolerance, surface and patient condition.', ar: 'صحيح — خصص إعادة وضع بتحمل وسطح وحالة مريض.' },
      { en: 'Sedated patients cannot request turns they desperately need.', ar: 'مرضى مهدئون لا يستطيعون طلب تقليبات يحتاجونها بشدة.' },
      { en: 'Once per shift leaves tissue ischaemic for hours.', ar: 'مرة بوردية تترك نسيجاً ناقص تروية ساعات.' },
    ],
  },
  'q-L16-026-05': {
    vignette: { en: 'Non-blanching sacral redness is found during skin inspection.', ar: 'احمرار عجزي غير مبيض يُوجد أثناء فحص جلد.' },
    optionRationales: [
      { en: 'Massage damages already ischaemic tissue and deepens injury.', ar: 'تدليك يضر نسيجاً ناقص تروية بالفعل ويعمق إصابة.' },
      { en: 'Correct — relieve pressure, inspect, keep clean dry, document findings.', ar: 'صحيح — خفف ضغطاً وافحص وأبق نظيفاً جافاً ووثق نتائج.' },
      { en: 'Heat increases metabolic demand in poorly perfused tissue.', ar: 'حرارة تزيد طلباً أيضياً في نسيج ضعيف تروية.' },
      { en: 'Waiting for breakdown converts warning into open wound.', ar: 'انتظار انكسار يحول تحذيراً لجرح مفتوح.' },
    ],
  },
  'q-L16-026-06': {
    vignette: { en: 'Oxygen tubing presses a groove into a patient ear.', ar: 'أنبوب أكسجين يضغط أخدوداً في أذن مريض.' },
    optionRationales: [
      { en: 'Device injuries are common and frequently missed under equipment.', ar: 'إصابات أجهزة شائعة وتُفوت غالباً تحت معدات.' },
      { en: 'Correct — common, missed, preventable with device checks and padding.', ar: 'صحيح — شائعة ومفوتة وقابلة للمنع بفحوص أجهزة وحشو.' },
      { en: 'Device injuries span stages; deepest stage is not automatic.', ar: 'إصابات أجهزة تمتد مراحل؛ مرحلة أعمق ليست تلقائية.' },
      { en: 'Masks, splints and catheters also create focal pressure.', ar: 'أقنعة وجبائر وقسطرات تخلق ضغطاً موضعياً أيضاً.' },
    ],
  },
  'q-L16-026-07': {
    vignette: { en: 'A malnourished patient needs a skin protection nutrition plan.', ar: 'مريض سوء تغذية يحتاج خطة تغذية حماية جلد.' },
    optionRationales: [
      { en: 'Fluid restriction dehydrates tissue and impairs perfusion further.', ar: 'تقييد سوائل يجفف نسيجاً ويضعف تروية أكثر.' },
      { en: 'Correct — adequate protein, energy, hydration and dietitian input support tissue.', ar: 'صحيح — بروتين وطاقة وترطيب كافٍ ومدخل أخصائي تغذية يدعمون نسيجاً.' },
      { en: 'Vitamins alone cannot replace protein and energy deficits.', ar: 'فيتامينات وحدها لا تستبدل عجز بروتين وطاقة.' },
      { en: 'Fasting starves healing tissue before dressing changes unnecessarily.', ar: 'صيام يجوع نسيجاً ملتئماً قبل تغييرات ضماد دون ضرورة.' },
    ],
  },
  'q-L16-026-08': {
    vignette: { en: 'Leaders review whether pressure injuries are actually falling.', ar: 'قادة يراجعون هل إصابات ضغط تنخفض فعلاً.' },
    optionRationales: [
      { en: 'Recorded risk scores show activity, not injuries prevented.', ar: 'درجات خطر مسجلة تظهر نشاطاً، لا إصابات ممنوعة.' },
      { en: 'Correct — new injury incidence including device-related evaluates programme outcome.', ar: 'صحيح — حدوث إصابة جديدة شاملة جهاز يقيم نتيجة برنامج.' },
      { en: 'Dressing counts rise when prevention has already failed.', ar: 'أعداد ضمادات ترتفع حين فشل منع بالفعل.' },
      { en: 'Training hours prove attendance, not intact patient skin.', ar: 'ساعات تدريب تثبت حضوراً، لا جلد مريض سليماً.' },
    ],
  },
  'q-L16-026-09': {
    vignette: { en: 'A protector floats a heel clear of the mattress.', ar: 'حامٍ يطفو كعباً بعيداً عن مرتبة.' },
    optionRationales: [
      { en: 'Warmth is incidental; pressure offloading is the purpose.', ar: 'دفء عرضي؛ تخفيف ضغط هو غرض.' },
      { en: 'Correct — heel protectors offload pressure from common injury site.', ar: 'صحيح — حماة كعب يخففون ضغطاً من موقع إصابة شائع.' },
      { en: 'Ankle sprain prevention needs support, not heel floating.', ar: 'منع التواء كاحل يحتاج دعماً، لا إطفاء كعب.' },
      { en: 'Toe circulation improves indirectly, but offloading is mechanism.', ar: 'دورة أصابع تتحسن غير مباشرة، لكن تخفيف آلية.' },
    ],
  },
  'q-L16-026-10': {
    vignette: { en: 'A deep pressure injury is discovered during ward rounds.', ar: 'إصابة ضغط عميقة تُكتشف أثناء جولات جناح.' },
    optionRationales: [
      { en: 'Age alone rarely makes advanced injury truly unavoidable.', ar: 'عمر وحده نادراً ما يجعل إصابة متقدمة لا مفر منها فعلاً.' },
      { en: 'Correct — serious care event requiring investigation of contributing factors.', ar: 'صحيح — حدث رعاية خطير يتطلب تحقيق عوامل مساهمة.' },
      { en: 'Wound care treats result; prevention system also failed.', ar: 'رعاية جرح تعالج نتيجة؛ نظام منع فشل أيضاً.' },
      { en: 'Discharge exports harm without investigating prevention failure causes.', ar: 'خروج يصدر ضرراً دون تحقيق أسباب فشل منع.' },
    ],
  },
  'q-L16-026-11': {
    vignette: { en: 'Incontinence episodes leave skin wet several times daily.', ar: 'حلقات سلس تترك جلداً مبللاً مرات عدة يومياً.' },
    optionRationales: [
      { en: 'Vigorous scrubbing strips fragile skin and worsens damage.', ar: 'فرك قوي يجرد جلداً هشاً ويفاقم ضرراً.' },
      { en: 'Correct — gentle cleanse, pat dry, barrier product protects skin.', ar: 'صحيح — تنظيف لطيف وتجفيف ربت ومنتج حاجز يحمي جلداً.' },
      { en: 'Wet uncovered skin macerates under moisture and friction.', ar: 'جلد مبلل مكشوف يتعطن تحت رطوبة واحتكاك.' },
      { en: 'Thick powder cakes in folds and irritates damaged skin.', ar: 'مسحوق سميك يتكتل طيات ويهيج جلداً متضرراً.' },
    ],
  },
  'q-L16-026-12': {
    vignette: { en: 'A sedated patient cannot shift weight independently at all.', ar: 'مريض مهدئ لا يستطيع نقل وزن مستقلاً إطلاقاً.' },
    optionRationales: [
      { en: 'Deeper sedation removes protective movement and worsens pressure duration.', ar: 'تخدير أعمق يزيل حركة حماية ويفاقم مدة ضغط.' },
      { en: 'Correct — regular repositioning, skin inspection and suitable surface prevent injury.', ar: 'صحيح — إعادة وضع منتظمة وفحص جلد وسطح مناسب تمنع إصابة.' },
      { en: 'Fluid restriction impairs perfusion tissue tolerance depends upon.', ar: 'تقييد سوائل يضعف تروية يعتمد عليها تحمل نسيج.' },
      { en: 'Upright sitting concentrates sacral pressure and shear forces badly.', ar: 'جلوس منتصب يركز ضغطاً عجزياً وقوى قص بشدة.' },
    ],
  },
  // quiz-NV-L16-027 — Hand Hygiene Compliance Programmes
  'q-L16-027-01': {
    vignette: { en: 'Infection prevention leaders choose one highest-impact practice today.', ar: 'قادة منع عدوى يختارون ممارسة أثر أعلى واحدة اليوم.' },
    optionRationales: [
      { en: 'Universal prophylactic antibiotics breed resistance and cause harm.', ar: 'مضادات وقائية شاملة تولد مقاومة وتسبب ضرراً.' },
      { en: 'Correct — hand hygiene at right moments prevents healthcare-associated infection best.', ar: 'صحيح — نظافة يد بلحظات صحيحة تمنع عدوى مرتبطة رعاية أفضل.' },
      { en: 'Gloves contaminate and never replace hand hygiene between patients.', ar: 'قفازات تتلوث ولا تستبدل نظافة يد بين مرضى أبداً.' },
      { en: 'Universal antiseptic bathing is selective, not single best measure.', ar: 'استحمام مطهر شامل انتقائي، لا إجراء أفضل وحيد.' },
    ],
  },
  'q-L16-027-02': {
    vignette: { en: 'A nurse prepares for an aseptic dressing procedure now.', ar: 'ممرضة تستعد لإجراء ضمادة معقم الآن.' },
    optionRationales: [
      { en: 'Shift end is too late for patient-contact moments.', ar: 'نهاية وردية متأخرة جداً للحظات اتصال مريض.' },
      { en: 'Correct — before aseptic procedure is a WHO five moment.', ar: 'صحيح — قبل إجراء معقم لحظة منظمة صحة عالمية خمس.' },
      { en: 'Hospital entry is not a defined clinical moment.', ar: 'دخول مستشفى ليس لحظة سريرية معرفة.' },
      { en: 'Note writing follows care; moments surround patient contact.', ar: 'كتابة ملاحظات تتبع رعاية؛ لحظات تحيط اتصال مريض.' },
    ],
  },
  'q-L16-027-03': {
    vignette: { en: 'Gloved hands finish care and move to next patient.', ar: 'أيدٍ مقفزة تنهي رعاية وتنتقل لمريض تالٍ.' },
    optionRationales: [
      { en: 'Clean-looking gloves carry invisible organisms between patients readily.', ar: 'قفازات تبدو نظيفة تحمل كائنات غير مرئية بين مرضى بسهولة.' },
      { en: 'Correct — remove gloves and perform hand hygiene between patients.', ar: 'صحيح — أزل قفازات وأد نظافة يد بين مرضى.' },
      { en: 'Fresh gloves over uncleaned hands trap contamination underneath.', ar: 'قفازات جديدة فوق أيدٍ غير منظفة تحبس تلوثاً تحتها.' },
      { en: 'Washing gloves degrades material and never decontaminates reliably.', ar: 'غسل قفازات يدهور مادة ولا يطهر بموثوقية أبداً.' },
    ],
  },
  'q-L16-027-04': {
    vignette: { en: 'Compliance stalls despite an induction lecture last year.', ar: 'التزام يتعثر رغم محاضرة تعريف سنة ماضية.' },
    optionRationales: [
      { en: 'Single lectures fade without access, feedback or modelling.', ar: 'محاضرات وحيدة تبهت دون وصول أو تغذية أو نمذجة.' },
      { en: 'Correct — multimodal access, observation, feedback and leadership modelling improve compliance.', ar: 'صحيح — وصول متعدد وملاحظة وتغذية ونمذجة قيادة تحسن التزاماً.' },
      { en: 'Punishment drives concealment and resentment, not habitual hygiene.', ar: 'عقاب يقود إخفاء واستياء، لا نظافة معتادة.' },
      { en: 'Corridor posters become invisible wallpaper within weeks quickly.', ar: 'ملصقات ممر تصبح ورق حائط غير مرئي خلال أسابيع سريعاً.' },
    ],
  },
  'q-L16-027-05': {
    vignette: { en: 'Observed compliance looks far better than product use suggests.', ar: 'التزام ملاحظ يبدو أفضل بكثير مما يقترحه استخدام منتج.' },
    optionRationales: [
      { en: 'Observation needs trained observers, not laboratory testing processes.', ar: 'ملاحظة تحتاج مراقبين مدربين، لا عمليات فحص مختبر.' },
      { en: 'Correct — Hawthorne effect and sampling limit direct observation accuracy.', ar: 'صحيح — أثر هوثورن وعينة يحدان دقة ملاحظة مباشرة.' },
      { en: 'Hand hygiene observation is standard quality practice worldwide.', ar: 'ملاحظة نظافة يد ممارسة جودة قياسية عالمياً.' },
      { en: 'Opportunities and actions are routinely recorded on audit tools.', ar: 'فرص وإجراءات تُسجل روتينياً على أدوات تدقيق.' },
    ],
  },
  'q-L16-027-06': {
    vignette: { en: 'Rub consumption trends are tracked month by month.', ar: 'اتجاهات استهلاك فرك تُتابع شهراً بعد شهر.' },
    optionRationales: [
      { en: 'Consumption cannot attribute behaviour to individual staff members.', ar: 'استهلاك لا يستطيع نسبة سلوك لأعضاء طاقم أفراد.' },
      { en: 'Correct — continuous low-cost proxy complements observation trend data usefully.', ar: 'صحيح — وكيل مستمر منخفض تكلفة يكمل بيانات اتجاه ملاحظة بفائدة.' },
      { en: 'Observation still shows which moments are being missed.', ar: 'ملاحظة ما زالت تظهر لحظات تُفوت.' },
      { en: 'Infection rates need surveillance, not product volume alone.', ar: 'معدلات عدوى تحتاج ترصداً، لا حجم منتج وحده.' },
    ],
  },
  'q-L16-027-07': {
    vignette: { en: 'Juniors watch whether seniors clean hands before contact.', ar: 'صغار يراقبون هل كبار ينظفون أيدياً قبل اتصال.' },
    optionRationales: [
      { en: 'Words without modelling teach juniors rules are performative.', ar: 'كلمات دون نمذجة تعلّم صغاراً قواعد استعراضية.' },
      { en: 'Correct — visible modelling and respectful reminders influence juniors most.', ar: 'صحيح — نمذجة ظاهرة وتذكيرات محترمة تؤثر صغاراً أكثر.' },
      { en: 'Anonymous reporting lacks immediate modelling juniors actually copy.', ar: 'إبلاغ مجهول يفتقر نمذجة فورية ينسخها صغار فعلاً.' },
      { en: 'Avoiding contact abandons care and teaches nothing useful.', ar: 'تجنب اتصال يهجر رعاية ولا يعلّم شيئاً مفيداً.' },
    ],
  },
  'q-L16-027-08': {
    vignette: { en: 'Hands move from wound care to an intravenous hub.', ar: 'أيدٍ تنتقل من رعاية جرح لمحور وريدي.' },
    optionRationales: [
      { en: 'Same-patient site changes also transfer organisms to clean sites.', ar: 'تغييرات موقع مريض نفسه تنقل كائنات لمواقع نظيفة أيضاً.' },
      { en: 'Correct — contaminated to clean site movement requires hand hygiene.', ar: 'صحيح — انتقال ملوث لنظيف يتطلب نظافة يد.' },
      { en: 'Waiting until all care ends seeds the clean site.', ar: 'انتظار انتهاء كل رعاية يبذر موقعاً نظيفاً.' },
      { en: 'Gloves contaminate during wound care like bare hands.', ar: 'قفازات تتلوث أثناء رعاية جرح كأيدٍ عارية.' },
    ],
  },
  'q-L16-027-09': {
    vignette: { en: 'Ward team receives its monthly hand hygiene audit results.', ar: 'فريق جناح يستلم نتائج تدقيق نظافة يد شهرية.' },
    optionRationales: [
      { en: 'Annual hospital percentage hides ward and moment weaknesses.', ar: 'نسبة مستشفى سنوية تخفي ضعف جناح ولحظة.' },
      { en: 'Correct — monthly unit results by moment and trend guide action.', ar: 'صحيح — نتائج وحدة شهرية بلحظة واتجاه توجه إجراء.' },
      { en: 'Naming failures shames individuals and suppresses honest observation.', ar: 'تسمية فشل تخجل أفراداً وتقمع ملاحظة صادقة.' },
      { en: 'Good-compliance statements give team nothing specific to improve.', ar: 'عبارات التزام جيد تعطي فريقاً لا شيء محدداً لتحسينه.' },
    ],
  },
  'q-L16-027-10': {
    vignette: { en: 'Hands are not visibly soiled between patient contacts today.', ar: 'أيدٍ ليست متسخة ظاهراً بين اتصالات مرضى اليوم.' },
    optionRationales: [
      { en: 'Visible dirt needs soap and water washing instead.', ar: 'اتساخ ظاهر يحتاج غسل صابون وماء بدلاً.' },
      { en: 'Correct — alcohol rub faster, gentler, effective on unsoiled hands.', ar: 'صحيح — فرك كحول أسرع وألطف وفعال على أيدٍ غير متسخة.' },
      { en: 'Spore-forming organisms resist alcohol; soap washing is required.', ar: 'كائنات مكونة أبواغ تقاوم كحولاً؛ غسل صابون مطلوب.' },
      { en: 'Surgical gloving still follows full surgical hand preparation.', ar: 'تقفيز جراحي ما زال يتبع تحضير يد جراحي كامل.' },
    ],
  },
  'q-L16-027-11': {
    vignette: { en: 'A unit launches a hand hygiene improvement effort now.', ar: 'وحدة تطلق جهد تحسين نظافة يد الآن.' },
    optionRationales: [
      { en: 'Warnings without access punish staff for system design.', ar: 'تحذيرات دون وصول تعاقب طاقماً على تصميم نظام.' },
      { en: 'Correct — rub at every care point plus baseline measurement first.', ar: 'صحيح — فرك بكل نقطة رعاية مع قياس أساس أولاً.' },
      { en: 'Staffing law is beyond unit control and slow.', ar: 'قانون توظيف خارج تحكم وحدة وبطيء.' },
      { en: 'Annual appraisal alone gives no timely feedback loop.', ar: 'تقييم سنوي وحده لا يعطي حلقة تغذية في وقتها.' },
    ],
  },
  'q-L16-027-12': {
    vignette: { en: 'A year of programme results is presented to leaders.', ar: 'سنة نتائج برنامج تُعرض لقادة.' },
    optionRationales: [
      { en: 'Reciting moments proves knowledge, not changed bedside behaviour.', ar: 'تلاوة لحظات تثبت معرفة، لا سلوك سرير متغيراً.' },
      { en: 'Correct — sustained compliance rise with falling infection rates proves effectiveness.', ar: 'صحيح — ارتفاع التزام مستدام مع انخفاض معدلات عدوى يثبت فعالية.' },
      { en: 'Poster counts measure printing, not hands cleaned actually.', ar: 'أعداد ملصقات تقيس طباعة، لا أيدياً منظفة فعلاً.' },
      { en: 'Soap consumption alone ignores alcohol rub and infections.', ar: 'استهلاك صابون وحده يتجاهل فرك كحول وعدوى.' },
    ],
  },
  // quiz-NV-L16-028 — Quality Improvement Methods
  'q-L16-028-01': {
    vignette: { en: 'A student recites the improvement cycle letters from memory.', ar: 'طالبة تتلو حروف دورة تحسين من ذاكرة.' },
    optionRationales: [
      { en: 'Correct — PDSA is Plan, Do, Study, Act learning cycle.', ar: 'صحيح — PDSA دورة تعلم خطط وافعل وادرس وتصرف.' },
      { en: 'Prepare-deliver wording is invented, not the PDSA sequence.', ar: 'صياغة حضر وسلم مخترعة، لا تسلسل PDSA.' },
      { en: 'Policy-document sequence describes governance, not small-scale testing cycles.', ar: 'تسلسل سياسة ووثيقة يصف حوكمة، لا دورات اختبار صغيرة.' },
      { en: 'Predict-decide wording misses study and act decision steps.', ar: 'صياغة توقع وقرر تفوت خطوات دراسة وتصرف قرار.' },
    ],
  },
  'q-L16-028-02': {
    vignette: { en: 'A team designs its first test of a new checklist.', ar: 'فريق يصمم اختباره الأول لقائمة فحص جديدة.' },
    optionRationales: [
      { en: 'Hospital-wide rollout fails expensively before practical problems surface.', ar: 'إطلاق مستشفى واسع يفشل بكلفة قبل ظهور مشاكل عملية.' },
      { en: 'Correct — state prediction and test small scale first cheaply.', ar: 'صحيح — اعرض توقعاً واختبر مقياساً صغيراً أولاً برخص.' },
      { en: 'Final policy before testing locks untested process in.', ar: 'سياسة نهائية قبل اختبار تقفل عملية غير مختبرة.' },
      { en: 'Equipment purchase precedes learning whether change works practically.', ar: 'شراء معدات يسبق تعلم هل تغيير يعمل عملياً.' },
    ],
  },
  'q-L16-028-03': {
    vignette: { en: 'Teams plan and do, then rush to next project.', ar: 'فرق تخطط وتفعل، ثم تندفع لمشروع تالٍ.' },
    optionRationales: [
      { en: 'Planning happens enthusiastically; studying results is what vanishes.', ar: 'تخطيط يحدث بحماس؛ دراسة نتائج هي ما يختفي.' },
      { en: 'Doing the test occurs; learning from it gets skipped.', ar: 'فعل اختبار يحدث؛ تعلم منه يُتخطى.' },
      { en: 'Correct — Study step is most often skipped in improvement.', ar: 'صحيح — خطوة دراسة تُتخطى غالباً أكثر في تحسين.' },
      { en: 'Announce is not a PDSA step at all.', ar: 'أعلن ليست خطوة PDSA إطلاقاً.' },
    ],
  },
  'q-L16-028-04': {
    vignette: { en: 'Test results return and team must decide next move.', ar: 'نتائج اختبار تعود وفريق يجب قرار حركة تالية.' },
    optionRationales: [
      { en: 'Exact repetition without decision wastes what study revealed.', ar: 'تكرار دقيق دون قرار يهدر ما كشفته دراسة.' },
      { en: 'Correct — Act decides adopt, adapt or abandon change.', ar: 'صحيح — تصرف يقرر تبني أو تكييف أو ترك تغيير.' },
      { en: 'Business cases fund scale-up after act decision made.', ar: 'حالات عمل تمول توسعاً بعد قرار تصرف متخذ.' },
      { en: 'Performance reporting is management, not PDSA act step.', ar: 'إبلاغ أداء إدارة، لا خطوة تصرف PDSA.' },
    ],
  },
  'q-L16-028-05': {
    vignette: { en: 'Two nurses trial a handover tool for one shift.', ar: 'ممرضتان تجربان أداة تسليم لوردية واحدة.' },
    optionRationales: [
      { en: 'Tiny scale is exactly how cheap learning starts safely.', ar: 'مقياس ضئيل هو كيف يبدأ تعلم رخيص بأمان تماماً.' },
      { en: 'Correct — one-shift two-nurse trial is appropriate first PDSA cycle.', ar: 'صحيح — تجربة وردية واحدة ممرضتين دورة PDSA أولى مناسبة.' },
      { en: 'Improvement testing is not research requiring ethics approval generally.', ar: 'اختبار تحسين ليس بحثاً يتطلب موافقة أخلاق عموماً.' },
      { en: 'Trial status means policy remains unchanged until results studied.', ar: 'حالة تجربة تعني سياسة تبقى دون تغيير حتى دراسة نتائج.' },
    ],
  },
  'q-L16-028-06': {
    vignette: { en: 'Compliance looks excellent during the first week only so far.', ar: 'التزام يبدو ممتازاً أثناء أسبوع أول فقط حتى الآن.' },
    optionRationales: [
      { en: 'One good week may be noise, not sustained improvement.', ar: 'أسبوع جيد واحد قد يكون ضجيجاً، لا تحسناً مستداماً.' },
      { en: 'Correct — continue measuring over time to confirm sustained improvement.', ar: 'صحيح — استمر قياساً عبر وقت لتأكيد تحسن مستدام.' },
      { en: 'Immediate expansion scales an unconfirmed possibly temporary effect.', ar: 'توسع فوري يكبر أثراً غير مؤكد ربما مؤقتاً.' },
      { en: 'Switching interventions destroys learning about current change effect.', ar: 'تبديل تدخلات يدمر تعلماً عن أثر تغيير حالي.' },
    ],
  },
  'q-L16-028-07': {
    vignette: { en: 'A checklist test needs a daily measure of completion.', ar: 'اختبار قائمة يحتاج مقياس إكمال يومياً.' },
    optionRationales: [
      { en: 'Food satisfaction does not measure checklist completion behaviour.', ar: 'رضا طعام لا يقيس سلوك إكمال قائمة.' },
      { en: 'Correct — daily percentage eligible patients completed measures change happening.', ar: 'صحيح — نسبة يومية مرضى مؤهلين مكتملين تقيس تغييراً حادثاً.' },
      { en: 'Meeting counts measure activity, not checklist use itself.', ar: 'أعداد اجتماعات تقيس نشاطاً، لا استخدام قائمة نفسه.' },
      { en: 'Poster printing never proves checklists completed at bedside.', ar: 'طباعة ملصقات لا تثبت قوائم مكتملة عند سرير أبداً.' },
    ],
  },
  'q-L16-028-08': {
    vignette: { en: 'Documentation time shifts from nurses onto assistants entirely now.', ar: 'وقت توثيق ينتقل من ممرضات لمساعدين كاملاً الآن.' },
    optionRationales: [
      { en: 'Nurse time saved by burden shifting is not improvement.', ar: 'وقت ممرضة محفوظ بنقل عبء ليس تحسناً.' },
      { en: 'Correct — adapt change so burden and scope breaches disappear.', ar: 'صحيح — كيّف تغييراً لتختفي انتهاكات عبء ونطاق.' },
      { en: 'Unlicensed status makes scope protection more important, not less.', ar: 'حالة غير مرخصة تجعل حماية نطاق أهم، لا أقل.' },
      { en: 'Abandoning improvement wastes learning adaptation could salvage easily.', ar: 'ترك تحسين يهدر تعلماً يستطيع تكييف إنقاذه بسهولة.' },
    ],
  },
  'q-L16-028-09': {
    vignette: { en: 'Daily data points are plotted in time order together.', ar: 'نقاط بيانات يومية تُرسم بترتيب وقت معاً.' },
    optionRationales: [
      { en: 'Run charts display data; they never replace collecting it.', ar: 'رسوم تشغيل تعرض بيانات؛ لا تستبدل جمعها أبداً.' },
      { en: 'Correct — time-ordered trend distinguishes real change from normal variation.', ar: 'صحيح — اتجاه مرتب وقتاً يميز تغييراً حقيقياً من تنوع طبيعي.' },
      { en: 'Charts suggest association; causation needs stronger study design.', ar: 'رسوم تقترح ارتباطاً؛ سببية تحتاج تصميم دراسة أقوى.' },
      { en: 'Regulation does not mandate run charts for improvement.', ar: 'تنظيم لا يفرض رسوم تشغيل لتحسين.' },
    ],
  },
  'q-L16-028-10': {
    vignette: { en: 'A tested change fails to work as predicted today.', ar: 'تغيير مختبر يفشل عملاً كما تُوقع اليوم.' },
    optionRationales: [
      { en: 'Blaming testers ensures nobody volunteers for next cycle.', ar: 'لوم مختبرين يضمن لا أحد يتطوع لدورة تالية.' },
      { en: 'Correct — study why it failed, adapt change or plan.', ar: 'صحيح — ادرس لماذا فشل وكيّف تغييراً أو خطة.' },
      { en: 'Hidden failures repeat elsewhere at greater cost later.', ar: 'فشل مخفي يتكرر مكاناً آخر بكلفة أكبر لاحقاً.' },
      { en: 'Identical repetition without adaptation learns nothing new whatsoever.', ar: 'تكرار متطابق دون تكييف لا يتعلم شيئاً جديداً إطلاقاً.' },
    ],
  },
  'q-L16-028-11': {
    vignette: { en: 'Several cycles pass since a change was first tested.', ar: 'دورات عدة تمر منذ اختبار تغيير أولاً.' },
    optionRationales: [
      { en: 'Positive meeting feelings fade; measured outcomes prove improvement.', ar: 'مشاعر اجتماع إيجابية تبهت؛ نتائج مقاسة تثبت تحسناً.' },
      { en: 'Correct — measure improved and stayed improved across subsequent cycles.', ar: 'صحيح — مقياس تحسن وبقي متحسناً عبر دورات لاحقة.' },
      { en: 'Documentation records change, not whether patients benefited actually.', ar: 'توثيق يسجل تغييراً، لا هل استفاد مرضى فعلاً.' },
      { en: 'Weekly meetings are activity without outcome evidence attached.', ar: 'اجتماعات أسبوعية نشاط دون دليل نتيجة مرفق.' },
    ],
  },
  'q-L16-028-12': {
    vignette: { en: 'A single-nurse test is considered for whole-unit rollout.', ar: 'اختبار ممرضة واحدة يُنظر لإطلاق وحدة كاملة.' },
    optionRationales: [
      { en: 'Convincing sound is persuasion, not practical process evidence.', ar: 'صوت مقنع إقناع، لا دليل عملية عملي.' },
      { en: 'Correct — small tests showing workable acceptable process trigger scale-up.', ar: 'صحيح — اختبارات صغيرة تظهر عملية قابلة للعمل مقبولة تحفز توسعاً.' },
      { en: 'Budget approval funds scaling; evidence should precede spending.', ar: 'موافقة ميزانية تمول توسعاً؛ دليل يجب سبق إنفاق.' },
      { en: 'Rewritten policy before evidence locks unproven process in.', ar: 'سياسة معاد كتابتها قبل دليل تقفل عملية غير مثبتة.' },
    ],
  },
  // quiz-NV-L16-029 — Lean Thinking in Healthcare
  'q-L16-029-01': {
    vignette: { en: 'A pathway step is questioned for patient benefit value.', ar: 'خطوة مسار تُساءل لقيمة منفعة مريض.' },
    optionRationales: [
      { en: 'Finance defines cost; patients define value in lean.', ar: 'مالية تعرف تكلفة؛ مرضى يعرفون قيمة في لين.' },
      { en: 'Correct — value is what improves patient experience or outcome.', ar: 'صحيح — قيمة ما يحسن تجربة مريض أو نتيجة.' },
      { en: 'More protocol steps often mean more waste, not value.', ar: 'خطوات بروتوكول أكثر تعني هدراً أكثر غالباً، لا قيمة.' },
      { en: 'Senior preference can preserve waste patients never benefit from.', ar: 'تفضيل كبير قد يحفظ هدراً لا يستفيد منه مرضى أبداً.' },
    ],
  },
  'q-L16-029-02': {
    vignette: { en: 'Same information is copied onto three separate forms daily.', ar: 'معلومات نفسها تُنسخ على ثلاثة نماذج منفصلة يومياً.' },
    optionRationales: [
      { en: 'Assessing deterioration is direct value-adding clinical care work.', ar: 'تقييم تدهور عمل رعاية سريرية مضيف قيمة مباشر.' },
      { en: 'Correct — repeating information across forms is over-processing waste.', ar: 'صحيح — تكرار معلومات عبر نماذج هدر معالجة زائدة.' },
      { en: 'Ordered analgesia relieves patient pain, clearly adding value.', ar: 'مسكن موصوف يخفف ألم مريض، مضيفاً قيمة بوضوح.' },
      { en: 'Documenting new allergy protects patient from future harm.', ar: 'توثيق حساسية جديدة يحمي مريضاً من ضرر مستقبلي.' },
    ],
  },
  'q-L16-029-03': {
    vignette: { en: 'A value stream map traces a patient pathway timeline.', ar: 'خريطة تدفق قيمة تتتبع خطاً زمنياً لمسار مريض.' },
    optionRationales: [
      { en: 'Direct care is usually small fraction of elapsed pathway.', ar: 'رعاية مباشرة كسر صغير عادة من مسار منقضٍ.' },
      { en: 'Correct — waiting and non-value steps dominate pathway elapsed time.', ar: 'صحيح — انتظار وخطوات غير قيمة تهيمن وقت مسار منقضياً.' },
      { en: 'Documentation is one waste among waits and handoffs.', ar: 'توثيق هدر واحد بين انتظار وتسليمات.' },
      { en: 'Staff breaks are necessary recovery, not pathway waste focus.', ar: 'استراحات طاقم تعافٍ ضروري، لا تركيز هدر مسار.' },
    ],
  },
  'q-L16-029-04': {
    vignette: { en: 'Best known sequence is documented on the ward wall.', ar: 'تسلسل أفضل معروف موثق على حائط جناح.' },
    optionRationales: [
      { en: 'Standard work invites tested improvements, never bans suggestions.', ar: 'عمل قياسي يدعو تحسينات مختبرة، لا يحظر اقتراحات أبداً.' },
      { en: 'Correct — documented best sequence is baseline for testing improvements.', ar: 'صحيح — تسلسل أفضل موثق أساس لاختبار تحسينات.' },
      { en: 'Identical care ignores individual patient needs and conditions.', ar: 'رعاية متطابقة تتجاهل احتياجات وحالات مريض فردية.' },
      { en: 'Speed without value creates defects and rework waste.', ar: 'سرعة دون قيمة تخلق عيوباً وهدر إعادة عمل.' },
    ],
  },
  'q-L16-029-05': {
    vignette: { en: 'Managers propose lean as simple headcount reduction exercise.', ar: 'مديرون يقترحون لين كتمرين خفض عدد بسيط.' },
    optionRationales: [
      { en: 'Supply layout redesign removes walking waste safely for nurses.', ar: 'إعادة تصميم تخطيط إمداد تزيل هدر مشي بأمان لممرضات.' },
      { en: 'Correct — cutting staff without removing waste makes lean fail.', ar: 'صحيح — قطع طاقم دون إزالة هدر يجعل لين يفشل.' },
      { en: 'Standardised booking reduces variation and waiting waste effectively.', ar: 'حجز قياسي يقلل تنوعاً وهدر انتظار بفعالية.' },
      { en: 'Faster specimen turnaround returns results sooner for treatment decisions.', ar: 'دوران عينة أسرع يعيد نتائج أبكر لقرارات علاج.' },
    ],
  },
  'q-L16-029-06': {
    vignette: { en: 'Nurses list tasks stealing time from patient care daily.', ar: 'ممرضات يدرجن مهام تسرق وقتاً من رعاية مريض يومياً.' },
    optionRationales: [
      { en: 'Fewer staff is cost cutting, not lean clinical goal.', ar: 'طاقم أقل قطع تكلفة، لا هدف لين سريري.' },
      { en: 'Correct — removing non-value work returns time to patient care.', ar: 'صحيح — إزالة عمل غير قيمة تعيد وقتاً لرعاية مريض.' },
      { en: 'Zero documentation removes safety record care depends upon.', ar: 'توثيق صفر يزيل سجل سلامة تعتمد عليه رعاية.' },
      { en: 'More tasks per nurse is overload, not improvement.', ar: 'مهام أكثر لكل ممرضة حمل زائد، لا تحسن.' },
    ],
  },
  'q-L16-029-07': {
    vignette: { en: 'A process map is drawn for medicine administration workflow.', ar: 'خريطة عملية تُرسم لسير عمل إعطاء دواء.' },
    optionRationales: [
      { en: 'Senior management sees documented process, not real workarounds.', ar: 'إدارة عليا ترى عملية موثقة، لا حلولاً التفافية حقيقية.' },
      { en: 'Correct — staff doing work know waits and workarounds accurately.', ar: 'صحيح — طاقم يفعل عملاً يعرف انتظاراً وحلولاً بدقة.' },
      { en: 'Consultants alone miss frontline adaptations creating hidden waste.', ar: 'مستشارون وحدهم يفوتون تكيفات أمامية تخلق هدراً مخفياً.' },
      { en: 'Patient experience matters, but staff process knowledge essential too.', ar: 'تجربة مريض تهم، لكن معرفة عملية طاقم أساسية أيضاً.' },
    ],
  },
  'q-L16-029-08': {
    vignette: { en: 'An efficiency change shifts work onto night staff silently.', ar: 'تغيير كفاءة ينقل عملاً لطاقم ليل بصمت.' },
    optionRationales: [
      { en: 'Money saved by shifting burden is false economy.', ar: 'مال محفوظ بنقل عبء اقتصاد كاذب.' },
      { en: 'Correct — check safety compromise and burden shifting before adopting.', ar: 'صحيح — افحص مساس سلامة ونقل عبء قبل تبني.' },
      { en: 'Staff reduction without waste removal endangers care capacity.', ar: 'خفض طاقم دون إزالة هدر يعرض قدرة رعاية للخطر.' },
      { en: 'Eliminating documentation destroys record safety and continuity depend on.', ar: 'إلغاء توثيق يدمر سجلاً تعتمد عليه سلامة واستمرارية.' },
    ],
  },
  'q-L16-029-09': {
    vignette: { en: 'Supply shelves overflow while expired items hide behind new stock.', ar: 'رفوف إمداد تفيض بينما عناصر منتهية تختبئ خلف مخزون جديد.' },
    optionRationales: [
      { en: 'Correct — excess inventory wastes space, money and hides expiry.', ar: 'صحيح — مخزون زائد يهدر مساحة ومالاً ويخفي انتهاء.' },
      { en: 'Availability improves with right stock, not uncontrolled excess.', ar: 'توفر يتحسن بمخزون صحيح، لا زيادة غير متحكمة.' },
      { en: 'Overfilled shelves slow searching and increase nurse walking.', ar: 'رفوف ممتلئة تبطئ بحثاً وتزيد مشي ممرضة.' },
      { en: 'Excess hides stockouts of needed items behind wrong stock.', ar: 'زيادة تخفي نفاد عناصر لازمة خلف مخزون خاطئ.' },
    ],
  },
  'q-L16-029-10': {
    vignette: { en: 'Supplies replenish as actual use consumes them daily.', ar: 'إمدادات تتجدد حين يستهلكها استخدام فعلي يومياً.' },
    optionRationales: [
      { en: 'Annual bulk ordering creates excess and expiry waste.', ar: 'طلب جملة سنوي يخلق زيادة وهدر انتهاء.' },
      { en: 'Correct — pull replenishment responds to use, matching stock to demand.', ar: 'صحيح — تجديد سحب يستجيب استخداماً، مطابقاً مخزوناً لطلب.' },
      { en: 'Maximum levels always recreate excess inventory waste problem.', ar: 'مستويات قصوى دائماً تعيد خلق مشكلة هدر مخزون زائد.' },
      { en: 'Finance-only management misses clinical use patterns frontline knows.', ar: 'إدارة مالية فقط تفوت أنماط استخدام سريري يعرفها أمامي.' },
    ],
  },
  'q-L16-029-11': {
    vignette: { en: 'Clinic waiting times are tracked after a lean redesign.', ar: 'أوقات انتظار عيادة تُتابع بعد إعادة تصميم لين.' },
    optionRationales: [
      { en: 'Meeting counts show activity, not patient waiting improvement.', ar: 'أعداد اجتماعات تظهر نشاطاً، لا تحسن انتظار مريض.' },
      { en: 'Correct — waiting falls, outcomes unchanged, staff stress not added.', ar: 'صحيح — انتظار ينخفض ونتائج دون تغيير وضغط طاقم غير مضاف.' },
      { en: 'Throughput alone may hide harm and staff burnout.', ar: 'إنتاجية وحدها قد تخفي ضرراً وإنهاك طاقم.' },
      { en: 'Fewer staff on duty is input cut, not improvement.', ar: 'طاقم أقل بواجب قطع مدخل، لا تحسن.' },
    ],
  },
  'q-L16-029-12': {
    vignette: { en: 'Nurses walk far for supplies every single shift repeatedly.', ar: 'ممرضات يمشين بعيداً لإمدادات كل وردية مراراً.' },
    optionRationales: [
      { en: 'Planning exhortation leaves distant supply layout unchanged completely.', ar: 'حث تخطيط يترك تخطيط إمداد بعيداً دون تغيير تماماً.' },
      { en: 'Correct — map movement, redesign supply location or replenishment system.', ar: 'صحيح — ارسم حركة وأعد تصميم موقع إمداد أو نظام تجديد.' },
      { en: 'Normalising walking waste in job descriptions entrenches inefficiency permanently.', ar: 'تطبيع هدر مشي بوصف وظيفة يرسخ عدم كفاءة دائماً.' },
      { en: 'Larger rarer orders increase excess inventory and expiry.', ar: 'طلبات أكبر أندر تزيد مخزوناً زائداً وانتهاء.' },
    ],
  },
};
