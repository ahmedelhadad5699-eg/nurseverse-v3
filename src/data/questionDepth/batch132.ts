/**
 * Phase 132 question depth, batch 132 — quiz-NV-L05-003 (Pressure Injury Prevention), quiz-NV-L05-004 (Repositioning and Turning Patients Safely), quiz-NV-L05-005 (Safe Patient Handling and Mobility), quiz-NV-L05-006 (Assisting with Ambulation), quiz-NV-L05-007 (Bed-to-Chair Transfers), quiz-NV-L05-008 (Range-of-Motion Exercises).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH132_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L05-003 — Pressure Injury Prevention — Practice Questions
  'q-L05-003-01': {
    vignette: { en: 'Immobile patient body weight loads bony prominences against mattress surface.', ar: 'وزن مريض غير متحرك يحمل نتوءات عظمية ضد سطح مرتبة.' },
    optionRationales: [
      { en: 'Palms soles rarely bear sustained body weight in bed.', ar: 'راحتا يدين وقدمين نادراً تحملان وزن جسم مستمراً بسرير.' },
      { en: 'Scalp eyebrows are not typical weight-bearing pressure sites.', ar: 'فروة رأس حواجب ليست مواقع ضغط حاملة وزن نموذجية.' },
      { en: 'Abdomen chest soft tissue spreads load, lower injury risk.', ar: 'بطن صدر نسيج رخو يوزع حملاً خطر إصابة أقل.' },
      { en: 'Correct — sacrum heels commonest; seated ischial tuberosities load instead.', ar: 'صحيح — عجز وكعبان الأشيع وجالساً تحمل حدبتا إسك.' },
    ],
  },
  'q-L05-003-02': {
    vignette: { en: 'Intact sacral skin redness does not fade under pressure.', ar: 'احمرار جلد عجز سليم لا يبهت تحت ضغط.' },
    optionRationales: [
      { en: 'Correct — stage one intact skin non-blanching redness present.', ar: 'صحيح — مرحلة أولى جلد سليم احمرار غير مبيض حاضر.' },
      { en: 'Shallow open wound is stage two partial thickness loss.', ar: 'جرح مفتوح ضحل مرحلة ثانية فقد سمك جزئي.' },
      { en: 'Exposed bone is stage four full thickness injury.', ar: 'عظم مكشوف مرحلة رابعة إصابة سمك كامل.' },
      { en: 'Blister full-thickness description mixes stages inaccurately together clinically.', ar: 'وصف فقاعة سمك كامل يخلط مراحل بدقة سريرية.' },
    ],
  },
  'q-L05-003-03': {
    vignette: { en: 'Heels pressed mattress all night in immobile elderly patient.', ar: 'كعبان مضغوطان مرتبة طوال ليل بمريض مسن غير متحرك.' },
    optionRationales: [
      { en: 'Massaging heels damages fragile tissue over bony prominence.', ar: 'تدليك كعبين يضر نسيجاً هشاً فوق نتوء عظمي.' },
      { en: 'Correct — pillow under calves floats heels removing pressure completely.', ar: 'صحيح — وسادة تحت ساقين تعوم كعبين مزيلة ضغطاً كلياً.' },
      { en: 'Heat lamp burns insensate skin, increases metabolic demand.', ar: 'مصباح حرارة يحرق جلداً فاقد حس ويزيد طلباً أيضياً.' },
      { en: 'Doughnut cushion concentrates pressure ring around heel edge.', ar: 'وسادة حلقية تركز ضغطاً حلقة حول حافة كعب.' },
    ],
  },
  'q-L05-003-04': {
    vignette: { en: 'Dependent patient skin tolerance guides turning schedule through night.', ar: 'تحمل جلد مريض معتمد يوجه جدول تقليب عبر ليل.' },
    optionRationales: [
      { en: 'Eight hours sustained pressure far exceeds tissue tolerance safely.', ar: 'ثماني ساعات ضغط مستمر تتجاوز تحمل نسيج بأمان بكثير.' },
      { en: 'Once daily leaves pressure unrelieved almost entire day.', ar: 'مرة يومياً تترك ضغطاً دون تخفيف يوماً كاملاً تقريباً.' },
      { en: 'Correct — every two to four hours, more often if needed.', ar: 'صحيح — كل ساعتين لأربع وأكثر تكراراً إن لزم.' },
      { en: 'Patient request alone misses insensate patients feeling nothing.', ar: 'طلب مريض وحده يفوّت مرضى فاقدي حس لا يشعرون.' },
    ],
  },
  'q-L05-003-05': {
    vignette: { en: 'Patient dragged up bed, skeleton moves skin stays stationary.', ar: 'مريض يُسحب أعلى سرير هيكل يتحرك جلد ثابت.' },
    optionRationales: [
      { en: 'Compression alone is vertical load, not dragging distortion.', ar: 'ضغط وحده حمل عمودي لا تشويه سحب.' },
      { en: 'Friction abrades surface; deep vessel tearing is shear.', ar: 'احتكاك يكشط سطحاً وتمزق أوعية عميق قص.' },
      { en: 'Vibration is not force generated dragging up bed.', ar: 'اهتزاز ليس قوة مولدة سحب أعلى سرير.' },
      { en: 'Correct — shear tears vessels skeleton moving under stationary skin.', ar: 'صحيح — قص يمزق أوعية هيكل متحرك تحت جلد ثابت.' },
    ],
  },
  'q-L05-003-06': {
    vignette: { en: 'Braden reassuring yet incontinence immobility strongly threaten skin integrity.', ar: 'برادن مطمئن لكن سلس وعدم حركة يهددان سلامة جلد بقوة.' },
    optionRationales: [
      { en: 'Correct — clinical judgment prevention despite score; moisture immobility strong risks.', ar: 'صحيح — وقاية حكم سريري رغم درجة ورطوبة عدم حركة مخاطر قوية.' },
      { en: 'Accepting score no action ignores obvious moisture immobility.', ar: 'قبول درجة دون فعل يتجاهل رطوبة عدم حركة واضحة.' },
      { en: 'Repeating score delays prevention patient needs starting now.', ar: 'تكرار درجة يؤخر وقاية يحتاجها مريض بدءاً الآن.' },
      { en: 'Documenting only records risk without reducing it practically.', ar: 'توثيق فقط يسجل خطراً دون تقليله عملياً.' },
    ],
  },
  'q-L05-003-07': {
    vignette: { en: 'Oxygen tubing presses thin skin cartilage behind ears constantly.', ar: 'أنابيب أكسجين تضغط جلداً رقيقاً غضروفاً خلف أذنين باستمرار.' },
    optionRationales: [
      { en: 'Mid-abdomen no device presses sustained thin skin there.', ar: 'وسط بطن لا جهاز يضغط جلداً رقيقاً مستمراً هناك.' },
      { en: 'Correct — behind ears nasal cannula tubing needs specific protection.', ar: 'صحيح — خلف أذنين أنابيب قنية أنفية تحتاج حماية محددة.' },
      { en: 'Palms rarely device pressure site needing specific protection.', ar: 'راحتا يدين نادراً موقع ضغط جهاز يحتاج حماية محددة.' },
      { en: 'Hairline not typical tubing mask pressure injury site.', ar: 'خط شعر ليس موقع إصابة ضغط أنابيب قناع نموذجياً.' },
    ],
  },
  'q-L05-003-08': {
    vignette: { en: 'Purple intact sacral skin appears after prolonged trolley wait.', ar: 'جلد عجز بنفسجي سليم يظهر بعد انتظار عربة مطول.' },
    optionRationales: [
      { en: 'Stage one is red non-blanching, not purple intact.', ar: 'مرحلة أولى حمراء غير مبيضة لا بنفسجية سليمة.' },
      { en: 'Stage two shallow open wound, skin here intact.', ar: 'مرحلة ثانية جرح مفتوح ضحل وجلد هنا سليم.' },
      { en: 'Correct — deep tissue pressure injury; offload escalate, evolves rapidly.', ar: 'صحيح — إصابة ضغط نسيج عميق خفف وصعّد تتطور بسرعة.' },
      { en: 'Dismissing bruise misses deep damage evolving full thickness.', ar: 'استبعاد كدمة يفوّت ضرراً عميقاً يتطور سمكاً كاملاً.' },
    ],
  },
  'q-L05-003-09': {
    vignette: { en: 'Malnourished immobile patient tissue repair needs protein fluid support.', ar: 'مريض سوء تغذية غير متحرك إصلاح نسيج يحتاج بروتين سوائل.' },
    optionRationales: [
      { en: 'Low protein starves tissue repair pressure injury prevention.', ar: 'بروتين منخفض يجوع إصلاح نسيج منع إصابة ضغط.' },
      { en: 'Blanket fluid restriction dehydrates skin reducing perfusion tolerance.', ar: 'تقييد سوائل شامل يجفف جلداً مقللاً تحمل تروية.' },
      { en: 'Vitamin alone cannot substitute adequate protein fluid intake.', ar: 'فيتامين وحده لا يستبدل بروتيناً سوائل كافية متناولة.' },
      { en: 'Correct — adequate protein fluid dietitian review supports tissue perfusion.', ar: 'صحيح — بروتين سوائل كافية مراجعة أخصائي تغذية يدعم تروية نسيج.' },
    ],
  },
  'q-L05-003-10': {
    vignette: { en: 'Fractured hip trolley wait six hours hard emergency surface.', ar: 'كسر ورك انتظار عربة ست ساعات سطح طوارئ صلب.' },
    optionRationales: [
      { en: 'Correct — offload sacrum heels reposition injury allows early.', ar: 'صحيح — خفف عجزاً كعبين وأعد وضعاً تسمح إصابة مبكراً.' },
      { en: 'Flat still immobility hard surface creates injury fast.', ar: 'مسطح ساكن عدم حركة سطح صلب يخلق إصابة بسرعة.' },
      { en: 'Massaging pressure areas damages fragile loaded tissue further.', ar: 'تدليك مناطق ضغط يضر نسيجاً محملاً هشاً أكثر.' },
      { en: 'Admission waiting assessment loses early offloading prevention window.', ar: 'انتظار تقييم دخول يفقد نافذة منع تخفيف مبكر.' },
    ],
  },
  'q-L05-003-11': {
    vignette: { en: 'Stage three pressure injury discovered during admission skin inspection.', ar: 'إصابة ضغط مرحلة ثالثة اكتشفت أثناء فحص جلد دخول.' },
    optionRationales: [
      { en: 'Hospital-acquired label falsely attributes pre-existing injury admission findings.', ar: 'وصف مكتسب مستشفى ينسب زوراً إصابة موجودة نتائج دخول.' },
      { en: 'Correct — present admission document, pressure plan, escalate now.', ar: 'صحيح — وثق حاضراً دخولاً خطة ضغط وصعّد الآن.' },
      { en: 'Covering week reassess abandons stage three wound care.', ar: 'تغطية أسبوع إعادة تقييم تتخلى عن رعاية جرح مرحلة ثالثة.' },
      { en: 'Alcohol cleaning damages wound tissue delays healing painfully.', ar: 'تنظيف كحول يضر نسيج جرح يؤخر التئاماً مؤلماً.' },
    ],
  },
  'q-L05-003-12': {
    vignette: { en: 'Very frail patient turning plan must work reliably overnight.', ar: 'خطة تقليب مريض واهن جداً يجب أن تعمل بثقة ليلاً.' },
    optionRationales: [
      { en: 'Whenever free turning is unreliable, gaps stretch dangerously.', ar: 'تقليب متى توفر غير موثوق وفجوات تتمدد خطيراً.' },
      { en: 'One position all night sacrifices skin for sleep.', ar: 'وضع واحد طوال ليل يضحي جلداً لنوم.' },
      { en: 'Correct — written schedule slide sheet recorded positions skin checks.', ar: 'صحيح — جدول مكتوب ملاءة انزلاق أوضاع مسجلة فحوص جلد.' },
      { en: 'Family visit turning leaves long unrelieved pressure intervals.', ar: 'تقليب زيارة عائلة يترك فترات ضغط طويلة دون تخفيف.' },
    ],
  },
  // quiz-NV-L05-004 — Repositioning and Turning Patients Safely — Practice Questions
  'q-L05-004-01': {
    vignette: { en: 'Dependent patient turning interval adjusted skin tolerance response observed.', ar: 'فترة تقليب مريض معتمد تعدل استجابة تحمل جلد ملاحظة.' },
    optionRationales: [
      { en: 'Correct — every two to four hours standard minimum interval.', ar: 'صحيح — كل ساعتين لأربع فترة دنيا قياسية.' },
      { en: 'Eight hours pressure exceeds dependent tissue tolerance safely.', ar: 'ثماني ساعات ضغط تتجاوز تحمل نسيج معتمد بأمان.' },
      { en: 'Once shift leaves pressure unrelieved many hours continuously.', ar: 'مرة وردية تترك ضغطاً دون تخفيف ساعات كثيرة باستمرار.' },
      { en: 'Complaint-only turning misses insensate dependent patients silently damaging.', ar: 'تقليب شكوى فقط يفوّت معتمدين فاقدي حس يضرون صامتاً.' },
    ],
  },
  'q-L05-004-02': {
    vignette: { en: 'Unstable spinal injury turning needs coordinated log roll team.', ar: 'تقليب إصابة عمود غير مستقرة يحتاج فريق دحرجة جذع منسقاً.' },
    optionRationales: [
      { en: 'Healed fracture patient turns routine assistance safely usually.', ar: 'مريض كسر ملتئم يتقلب مساعدة روتينية بأمان عادة.' },
      { en: 'Correct — unstable spine never turn without additional staff.', ar: 'صحيح — عمود غير مستقر لا يتقلب دون عاملين إضافيين.' },
      { en: 'Common cold imposes no extra turning staff requirement.', ar: 'نزلة برد لا تفرض متطلب عاملين تقليب إضافي.' },
      { en: 'Requesting change alone does not mandate extra staff.', ar: 'طلب تغيير وحده لا يفرض عاملين إضافيين.' },
    ],
  },
  'q-L05-004-03': {
    vignette: { en: 'Dependent patient hip pressure concentrated trochanter side-lying fully.', ar: 'ضغط ورك مريض معتمد مركز مدور استلقاء جانبي كاملاً.' },
    optionRationales: [
      { en: 'Ninety-degree side-lying concentrates load directly trochanter bone.', ar: 'استلقاء جانبي تسعين درجة يركز حملاً مباشرة عظم مدور.' },
      { en: 'Flat back no pillow loads sacrum heels instead.', ar: 'ظهر مسطح دون وسادة يحمل عجزاً كعبين بدلاً.' },
      { en: 'Correct — thirty-degree tilt pillow behind back spreads load.', ar: 'صحيح — ميل ثلاثين درجة وسادة خلف ظهر يوزع حملاً.' },
      { en: 'Upright sitting loads ischial tuberosities sacrum shear risk.', ar: 'جلوس منتصب يحمل حدبتي إسك خطر قص عجز.' },
    ],
  },
  'q-L05-004-04': {
    vignette: { en: 'Nurse back strain risk moving dependent patient bed daily.', ar: 'خطر إجهاد ظهر ممرضة تحريك مريض معتمد سرير يومياً.' },
    optionRationales: [
      { en: 'Arms lifting bent back injures nurse patient shoulders.', ar: 'رفع ذراعين ظهر منحني يؤذي ممرضة كتفي مريض.' },
      { en: 'Solo draw sheet pulling loads spine friction force.', ar: 'سحب ملاءة وحيداً يحمل عموداً قوة احتكاك.' },
      { en: 'Twisting lifting multiplies spinal disc injury risk greatly.', ar: 'التواء رفع يضاعف خطر إصابة قرص عمودي بشدة.' },
      { en: 'Correct — slide sheet hoist raised bed height protects back.', ar: 'صحيح — ملاءة انزلاق رافعة ارتفاع سرير مرتفع يحمي ظهراً.' },
    ],
  },
  'q-L05-004-05': {
    vignette: { en: 'Pneumonia turn saturation drops sharply new side position adopted.', ar: 'تقليب التهاب رئة تشبع يسقط بشدة وضع جانبي جديد.' },
    optionRationales: [
      { en: 'Correct — reposition better oxygenation reassess escalate if unimproved.', ar: 'صحيح — أعد وضعاً أكسجة أفضل أعد تقييماً صعّد إن لم يتحسن.' },
      { en: 'Leaving position tolerates hypoxia position caused ventilation mismatch.', ar: 'ترك وضع يتحمل نقص أكسجة سببه عدم تطابق تهوية.' },
      { en: 'Documenting continuing records desaturation without correcting its cause.', ar: 'توثيق استمرار يسجل هبوط تشبع دون تصحيح سببه.' },
      { en: 'Oxygen increase without reassessment masks position intolerance cause.', ar: 'زيادة أكسجين دون إعادة تقييم تحجب سبب عدم تحمل وضع.' },
    ],
  },
  'q-L05-004-06': {
    vignette: { en: 'Side-lying alignment supported pillows limbs back after turning completed.', ar: 'محاذاة استلقاء جانبي مدعومة وسائد أطراف ظهر بعد تقليب.' },
    optionRationales: [
      { en: 'Head pillow alone leaves knees arm back unsupported.', ar: 'وسادة رأس وحدها تترك ركبتين ذراعاً ظهراً دون دعم.' },
      { en: 'Correct — between knees, under upper arm, behind back.', ar: 'صحيح — بين ركبتين تحت ذراع علوية خلف ظهر.' },
      { en: 'Heel pillows float heels, not side-lying alignment support.', ar: 'وسائد كعب تعوم كعبين لا دعم محاذاة جانبية.' },
      { en: 'Chest pillow restricts breathing arm movement uncomfortably sideways.', ar: 'وسادة صدر تقيد تنفساً حركة ذراع مزعجاً جانبياً.' },
    ],
  },
  'q-L05-004-07': {
    vignette: { en: 'Femoral arterial line kinks when hip flexes during turn.', ar: 'خط شرياني فخذي ينثني عندما يثنى ورك أثناء تقليب.' },
    optionRationales: [
      { en: 'Ninety-degree hip flexion kinks dislodges femoral arterial line.', ar: 'ثني ورك تسعين درجة يثني يزيح خطاً شريانياً فخذياً.' },
      { en: 'Avoiding turning admission causes pressure injury lung complications.', ar: 'تجنب تقليب دخولاً يسبب إصابة ضغط مضاعفات رئة.' },
      { en: 'Correct — hip relatively straight, line secured avoiding kinking.', ar: 'صحيح — ورك مستقيم نسبياً خط مؤمن تجنب انثناء.' },
      { en: 'Removing arterial line for turning loses monitoring access.', ar: 'إزالة خط شرياني لتقليب تفقد مراقبة وصولاً.' },
    ],
  },
  'q-L05-004-08': {
    vignette: { en: 'Raised backrest slides patient down increasing sacral shear forces.', ar: 'مسند ظهر مرتفع يزلق مريضاً أسفل زيادة قوى قص عجز.' },
    optionRationales: [
      { en: 'View improvement incidental, not pressure shear prevention reason.', ar: 'تحسين رؤية عرضي لا سبب منع ضغط قص.' },
      { en: 'Bed making ease irrelevant patient tissue protection goal.', ar: 'سهولة صنع سرير لا صلة لها بهدف حماية نسيج.' },
      { en: 'Constipation prevention unrelated head bed height shear mechanics.', ar: 'منع إمساك لا صلة له بميكانيكا قص ارتفاع رأس.' },
      { en: 'Correct — low head reduces shear pressure sacrum buttocks.', ar: 'صحيح — رأس منخفض يقلل قصاً ضغطاً عجز أرداف.' },
    ],
  },
  'q-L05-004-09': {
    vignette: { en: 'Two nurses turn patient toward themselves coordinated count tubes.', ar: 'ممرضتان تقلبان مريضاً نحوهما عد منسق أنابيب.' },
    optionRationales: [
      { en: 'Correct — explain, slide sheet, coordinate count, turn, support, check tubes.', ar: 'صحيح — اشرح ملاءة انزلاق نسق عداً قلب ادعم افحص أنابيب.' },
      { en: 'Turning before explaining frightens patient loses cooperation consent.', ar: 'تقليب قبل شرح يفزع مريضاً يفقد تعاون موافقة.' },
      { en: 'Pulling arms legs injures joints skin shear tissue.', ar: 'سحب ذراعين ساقين يؤذي مفاصل جلداً قص نسيج.' },
      { en: 'Unchecked tubes dislodge kink during turn causing harm.', ar: 'أنابيب غير مفحوصة تنزاح تنثني أثناء تقليب مسببة أذى.' },
    ],
  },
  'q-L05-004-10': {
    vignette: { en: 'Ventilated patient borderline saturation high oxygen requirement turning planned.', ar: 'مريض منفس تشبع حدودي متطلب أكسجين عالٍ تقليب مخطط.' },
    optionRationales: [
      { en: 'Solo quick turn risks tube displacement desaturation unnoticed.', ar: 'تقليب سريع وحيد يخاطر بإزاحة أنبوب هبوط تشبع دون ملاحظة.' },
      { en: 'Correct — two staff pre-oxygenate secure tube abandon if drops.', ar: 'صحيح — عاملان أكسجة مسبقة تأمين أنبوب توقف إن سقط.' },
      { en: 'Unsecured tube may extubate during ventilated patient turn.', ar: 'أنبوب غير مؤمن قد ينزع أثناء تقليب مريض منفس.' },
      { en: 'Disconnecting circuit loses oxygenation PEEP endangers unstable patient.', ar: 'فصل دائرة يفقد أكسجة ضغطاً إيجابياً يعرض غير مستقر لخطر.' },
    ],
  },
  'q-L05-004-11': {
    vignette: { en: 'Chest drain tube kinks turning toward drain side bed.', ar: 'أنبوب تصريف صدر ينثني تقليباً نحو جانب تصريف سرير.' },
    optionRationales: [
      { en: 'Kinked drain cannot compensate; air fluid trapped chest.', ar: 'تصريف منثنٍ لا يعوض هواء سائل محبوس صدر.' },
      { en: 'Permanent clamping risks tension pneumothorax air accumulating unchecked.', ar: 'إغلاق دائم يخاطر باسترواح صدر توتري هواء متراكم دون فحص.' },
      { en: 'Correct — reposition relieve kink check bubbling drainage resume.', ar: 'صحيح — أعد وضعاً خفف انثناء افحص فقاعات تصريف استئنافاً.' },
      { en: 'Raising drain above chest refluxes fluid toward pleura.', ar: 'رفع تصريف فوق صدر يرجع سائلاً نحو جنبة.' },
    ],
  },
  'q-L05-004-12': {
    vignette: { en: 'Turning repeatedly causes severe shoulder pain every scheduled turn.', ar: 'تقليب مراراً يسبب ألم كتف شديداً كل تقليب مجدول.' },
    optionRationales: [
      { en: 'Same turn schedule ignores unmanaged pain cause assessment.', ar: 'جدول تقليب نفسه يتجاهل تقييم سبب ألم غير مدار.' },
      { en: 'Stopping all turning guarantees pressure injury lung complications.', ar: 'إيقاف كل تقليب يضمن إصابة ضغط مضاعفات رئة.' },
      { en: 'Sedative instead analgesia masks pain adds delirium risk.', ar: 'مهدئ بدل مسكن يحجب ألماً يضيف خطر هذيان.' },
      { en: 'Correct — assess shoulder premedicate modify avoid painful side.', ar: 'صحيح — قيّم كتفاً أعطِ مسبقاً عدل تجنب جانب مؤلم.' },
    ],
  },
  // quiz-NV-L05-005 — Safe Patient Handling and Mobility — Practice Questions
  'q-L05-005-01': {
    vignette: { en: 'Habitual manual lifting injures nurses despite equipment available ward.', ar: 'رفع يدوي معتاد يؤذي ممرضات رغم معدات متاحة عنبر.' },
    optionRationales: [
      { en: 'Hoists remove load back, preventing handling injuries mainly.', ar: 'رافعات تزيل حمل ظهر مانعة إصابات مناولة أساساً.' },
      { en: 'Correct — manual lifting habit main avoidable handling injury cause.', ar: 'صحيح — عادة رفع يدوي سبب إصابة مناولة قابل تجنب رئيسي.' },
      { en: 'Slide sheets distribute force reducing friction spinal load.', ar: 'ملاءات انزلاق توزع قوة مقللة احتكاك حمل عمودي.' },
      { en: 'Transfer boards bridge gaps without lifting patient weight.', ar: 'ألواح نقل تجسر فجوات دون رفع وزن مريض.' },
    ],
  },
  'q-L05-005-02': {
    vignette: { en: 'Patient cannot bear weight through legs during transfer attempt.', ar: 'مريض لا يستطيع تحمل وزن عبر ساقين أثناء محاولة نقل.' },
    optionRationales: [
      { en: 'Standing frame patient bears weight, gait belt suitable.', ar: 'مريض وقوف إطار يتحمل وزناً حزام مشي مناسب.' },
      { en: 'Walking bathroom patient needs supervision, not hoist transfer.', ar: 'مريض مشي حمام يحتاج إشرافاً لا نقل رافعة.' },
      { en: 'Correct — cannot bear weight needs hoist, manual unsafe.', ar: 'صحيح — لا يتحمل وزناً يحتاج رافعة يدوي غير آمن.' },
      { en: 'Stepping assistance patient retains weight-bearing gait belt use.', ar: 'مريض خطو مساعدة يحتفظ تحمل وزن استخدام حزام مشي.' },
    ],
  },
  'q-L05-005-03': {
    vignette: { en: 'Hoist transfer begins sling battery load limit checks first.', ar: 'نقل رافعة يبدأ فحوص حمالة بطارية حد حمل أولاً.' },
    optionRationales: [
      { en: 'Hair irrelevant hoist safety mechanical load checks required.', ar: 'شعر لا صلة له بسلامة رافعة فحوص حمل ميكانيكي لازمة.' },
      { en: 'Ward rota staffing context, not equipment safety check.', ar: 'جدول عنبر سياق عاملين لا فحص سلامة معدات.' },
      { en: 'Visiting hours scheduling unrelated sling battery load safety.', ar: 'ساعات زيارة جدولة لا صلة لها بسلامة حمالة بطارية.' },
      { en: 'Correct — check sling battery safe working load before hoisting.', ar: 'صحيح — افحص حمالة بطارية حمل عمل آمن قبل رفع.' },
    ],
  },
  'q-L05-005-04': {
    vignette: { en: 'Gait belt gives secure hold near centre gravity walking.', ar: 'حزام مشي يعطي مسكة آمنة قرب مركز ثقل مشياً.' },
    optionRationales: [
      { en: 'Correct — secure hold centre gravity guides weight-bearing patient.', ar: 'صحيح — مسكة آمنة مركز ثقل توجه مريضاً متحمل وزن.' },
      { en: 'Belt never lifts patient floor like hoist device.', ar: 'حزام لا يرفع أبداً مريضاً أرضاً كجهاز رافعة.' },
      { en: 'Restraining agitated patient misuse belt endangers breathing skin.', ar: 'تقييد مريض هائج سوء استخدام حزام يعرض تنفساً جلداً لخطر.' },
      { en: 'Walking frame support separate; belt guides, not replaces.', ar: 'دعم إطار مشي منفصل وحزام يوجه لا يستبدل.' },
    ],
  },
  'q-L05-005-05': {
    vignette: { en: 'Patient knees buckle falling during bed chair transfer midway.', ar: 'ركبتا مريض تنهاران سقوطاً أثناء نقل سرير كرسي منتصفاً.' },
    optionRationales: [
      { en: 'Holding upright back injures nurse patient both falling.', ar: 'إمساك منتصباً ظهراً يؤذي ممرضة مريضاً كلاهما سقوطاً.' },
      { en: 'Correct — lower controlled protect head prevent injury both.', ar: 'صحيح — أنزل متحكماً احمِ رأساً امنع إصابة كليهما.' },
      { en: 'Grabbing arms pulling upward dislocates shoulders worsens fall.', ar: 'إمساك ذراعين سحباً أعلى يخلع كتفين يفاقم سقوطاً.' },
      { en: 'Stepping away abandons head protection controlled descent opportunity.', ar: 'ابتعاد يتخلى عن حماية رأس فرصة نزول متحكم.' },
    ],
  },
  'q-L05-005-06': {
    vignette: { en: 'Patient some weight-bearing sits upright trunk control preserved partially.', ar: 'مريض بعض تحمل وزن يجلس منتصباً تحكم جذع محفوظ جزئياً.' },
    optionRationales: [
      { en: 'Full hoist sling bypasses remaining strength unnecessarily dependent.', ar: 'رافعة كاملة حمالة تتجاوز قوة متبقية اعتماداً غير لازم.' },
      { en: 'Slide sheet alone repositions bed, not sit stand.', ar: 'ملاءة انزلاق وحدها تعيد وضع سرير لا جلوس وقوف.' },
      { en: 'Correct — sit-to-stand hoist uses remaining strength safely.', ar: 'صحيح — رافعة جلوس وقوف تستخدم قوة متبقية بأمان.' },
      { en: 'Transfer board seated sliding, not standing strength use.', ar: 'لوح نقل انزلاق جالس لا استخدام قوة وقوف.' },
    ],
  },
  'q-L05-005-07': {
    vignette: { en: 'Hoist battery fails patient suspended sling mid-transfer air.', ar: 'بطارية رافعة تفشل مريض معلق حمالة منتصف نقل هواء.' },
    optionRationales: [
      { en: 'Manual pulling suspended sling risks catastrophic drop injury.', ar: 'سحب يدوي حمالة معلقة يخاطر بسقوط إصابة كارثية.' },
      { en: 'Leaving suspended fetch colleague abandons frightened patient unsupported.', ar: 'ترك معلقاً جلب زميل يتخلى مريضاً خائفاً دون دعم.' },
      { en: 'Repeated restart attempts waste time patient suspended distressed.', ar: 'محاولات إعادة تشغيل متكررة تهدر وقتاً مريض معلق مضطرب.' },
      { en: 'Correct — calm still lower safely get help before moving.', ar: 'صحيح — هدوء سكون أنزل بأمان اطلب مساعدة قبل تحريك.' },
    ],
  },
  'q-L05-005-08': {
    vignette: { en: 'Transfer near miss sling slipped nobody hurt this time.', ar: 'حدث نقل كاد يقع حمالة انزلقت لا أحد تأذى.' },
    optionRationales: [
      { en: 'Correct — exposes equipment training failures before someone hurt.', ar: 'صحيح — يكشف فشل معدات تدريب قبل تأذي أحد.' },
      { en: 'Blame assignment defeats learning purpose near miss reporting.', ar: 'توزيع لوم يهزم هدف تعلم إبلاغ حدث قريب.' },
      { en: 'Injury-only reporting waits harm system weakness could prevent.', ar: 'إبلاغ إصابة فقط ينتظر ضرراً ضعف نظام يستطيع منعه.' },
      { en: 'Near miss reporting complements, never replaces incident reporting.', ar: 'إبلاغ حدث قريب يكمل ولا يستبدل إبلاغ حادث أبداً.' },
    ],
  },
  'q-L05-005-09': {
    vignette: { en: 'Flat-lying patient reposition friction shear threatens skin integrity daily.', ar: 'مريض مستلقٍ مسطحاً احتكاك قص إعادة وضع يهدد سلامة جلد.' },
    optionRationales: [
      { en: 'Solo draw sheet pulling maximises friction spinal load.', ar: 'سحب ملاءة وحيداً يعظم احتكاكاً حملاً عمودياً.' },
      { en: 'Correct — slide sheet distributes force removes shear skin.', ar: 'صحيح — ملاءة انزلاق توزع قوة تزيل قص جلد.' },
      { en: 'Lifting arms injures shoulders creates friction drag elsewhere.', ar: 'رفع ذراعين يؤذي كتفين يخلق سحب احتكاك آخر.' },
      { en: 'Gripping rails patient pulls unevenly, friction remains high.', ar: 'إمساك حواجز مريض يسحب بغير تساوٍ واحتكاك يبقى عالياً.' },
    ],
  },
  'q-L05-005-10': {
    vignette: { en: 'Bariatric patient weight exceeds ward hoist rated safe load.', ar: 'وزن مريض بدين يتجاوز حمل رافعة عنبر آمن مصنف.' },
    optionRationales: [
      { en: 'Extra staff cannot raise equipment rated load limit.', ar: 'عاملون إضافيون لا يرفعون حد حمل معدات مصنف.' },
      { en: 'Four-person manual lift risks catastrophic patient nurse injury.', ar: 'رفع يدوي أربعة أشخاص يخاطر بإصابة مريض ممرضة كارثية.' },
      { en: 'Correct — stop arrange equipment rated weight before moving.', ar: 'صحيح — توقف رتب معدات مصنفة وزناً قبل تحريك.' },
      { en: 'Two slide sheets cannot substitute rated hoist transfer.', ar: 'ملاءتا انزلاق لا تستبدلان نقل رافعة مصنفة.' },
    ],
  },
  'q-L05-005-11': {
    vignette: { en: 'Recent stroke patient unreliable following transfer instructions sequence safely.', ar: 'مريض سكتة حديثة غير موثوق اتباع تعليمات نقل تسلسل بأمان.' },
    optionRationales: [
      { en: 'Gait belt solo nurse requires reliable patient cooperation.', ar: 'حزام مشي ممرضة وحيدة يتطلب تعاون مريض موثوق.' },
      { en: 'Frame verbal prompting fails unreliable instruction following patient.', ar: 'إطار تنبيه لفظي يفشل مريض اتباع تعليمات غير موثوق.' },
      { en: 'Slide board patient pulling needs coordination strength reliability.', ar: 'لوح انزلاق سحب مريض يحتاج تنسيقاً قوة موثوقية.' },
      { en: 'Correct — hoist sling two staff, explain what happens.', ar: 'صحيح — رافعة حمالة عاملان واشرح ما سيحدث.' },
    ],
  },
  'q-L05-005-12': {
    vignette: { en: 'Unit-wide handling injuries prevention needs assessment equipment every ability.', ar: 'منع إصابات مناولة وحدة كاملة يحتاج تقييم معدات كل قدرة.' },
    optionRationales: [
      { en: 'Correct — admission handling assessment equipment every ability level available.', ar: 'صحيح — تقييم مناولة دخول معدات كل مستوى قدرة متاحة.' },
      { en: 'Strongest staff reliance concentrates injury risk few backs.', ar: 'اعتماد أقوى عاملين يركز خطر إصابة ظهور قليلة.' },
      { en: 'One technique everyone ignores ability equipment matching needs.', ar: 'تقنية واحدة الجميع تتجاهل مطابقة قدرة معدات حاجات.' },
      { en: 'Manual lifting busy equipment normalises main injury cause.', ar: 'رفع يدوي معدات مشغولة يطبع سبب إصابة رئيسي.' },
    ],
  },
  // quiz-NV-L05-006 — Assisting with Ambulation — Practice Questions
  'q-L05-006-01': {
    vignette: { en: 'First assisted walk after bed rest, postural drop risk high.', ar: 'مشي مساعد أول بعد راحة سرير خطر هبوط وضعي عالٍ.' },
    optionRationales: [
      { en: 'Weight alone misses dizziness pressure pain footwear failure causes.', ar: 'وزن وحده يفوّت أسباب فشل دوخة ضغط ألم حذاء.' },
      { en: 'Visiting schedule irrelevant physiological readiness first walk safety.', ar: 'جدول زيارة لا صلة له باستعداد فسيولوجي سلامة مشي أول.' },
      { en: 'Correct — check dizziness blood pressure pain footwear before walking.', ar: 'صحيح — افحص دوخة ضغط دم ألماً حذاء قبل مشي.' },
      { en: 'Cleaning rota ward administration, not patient walk readiness.', ar: 'جدول تنظيف إدارة عنبر لا استعداد مشي مريض.' },
    ],
  },
  'q-L05-006-02': {
    vignette: { en: 'Weak leg side needs control centre gravity during walking.', ar: 'جانب ساق ضعيفة يحتاج تحكم مركز ثقل أثناء مشي.' },
    optionRationales: [
      { en: 'Front pulling destabilises patient forward beyond weak leg.', ar: 'سحب أمامي يزعزع مريضاً أماماً متجاوزاً ساق ضعيفة.' },
      { en: 'Far away cannot catch fall control gait belt.', ar: 'بعيداً لا يستطيع إمساك سقوط تحكم حزام مشي.' },
      { en: 'Strong side holding arm leaves weak leg uncontrolled.', ar: 'جانب قوي إمساك ذراع يترك ساقاً ضعيفة دون تحكم.' },
      { en: 'Correct — weaker side slightly behind hand gait belt.', ar: 'صحيح — جانب أضعف خلف قليلاً يد حزام مشي.' },
    ],
  },
  'q-L05-006-03': {
    vignette: { en: 'First walk bed rest response determines safe distance increase.', ar: 'استجابة مشي أول راحة سرير تحدد زيادة مسافة آمنة.' },
    optionRationales: [
      { en: 'Correct — few steps chair short repeated safer progression.', ar: 'صحيح — خطوات قليلة كرسي قصير متكرر تقدم آمن.' },
      { en: 'Corridor length first walk exhausts postural compensation reserves.', ar: 'طول ممر مشي أول يستنفد احتياطيات تعويض وضعي.' },
      { en: 'Bathroom return distance too ambitious first attempt assessment.', ar: 'مسافة حمام عودة طموحة جداً محاولة تقييم أولى.' },
      { en: 'Until tired pushes past warning signs collapse point.', ar: 'حتى تعب يدفع متجاوزاً علامات تحذير نقطة انهيار.' },
    ],
  },
  'q-L05-006-04': {
    vignette: { en: 'Toes drag floor weak dorsiflexion tripping patient each step.', ar: 'أصابع قدم تسحب أرضاً ثني ظهري ضعيف تعثر مريضاً.' },
    optionRationales: [
      { en: 'Wide-based gait suggests balance cerebellar problem, not foot drop.', ar: 'مشية قاعدة واسعة توحي مشكلة توازن مخيخ لا سقوط قدم.' },
      { en: 'Correct — foot drags weak dorsiflexion; report same shift.', ar: 'صحيح — قدم تسحب ثني ظهري ضعيف أبلغ وردية نفسها.' },
      { en: 'Shuffling gait Parkinsonian pattern, toes not specifically dragging.', ar: 'مشية جر نمط باركنسوني أصابع لا تسحب تحديداً.' },
      { en: 'Shortened stance pain avoidance one leg weight bearing.', ar: 'وقفة مقصرة تجنب ألم تحمل وزن ساق واحدة.' },
    ],
  },
  'q-L05-006-05': {
    vignette: { en: 'Ten steps pallor sweating exertion warning signs appear suddenly.', ar: 'عشر خطوات شحوب تعرق علامات تحذير جهد تظهر فجأة.' },
    optionRationales: [
      { en: 'More steps pushes warning physiology toward collapse syncope.', ar: 'خطوات أكثر تدفع فسيولوجيا تحذير نحو انهيار إغماء.' },
      { en: 'Standing rest leaves fainting patient unsupported fall risk.', ar: 'راحة واقفاً تترك مريض إغماء دون دعم خطر سقوط.' },
      { en: 'Correct — sit down reassess stop walk warning signs.', ar: 'صحيح — اجلس أعد تقييماً أوقف مشياً علامات تحذير.' },
      { en: 'Recording distance delays sitting reassessing pale sweaty patient.', ar: 'تسجيل مسافة يؤخر جلوساً إعادة تقييم مريض شاحب متعرق.' },
    ],
  },
  'q-L05-006-06': {
    vignette: { en: 'Diuretic previous faint makes postural hypotension likely walking.', ar: 'مدر بول إغماء سابق يجعل انخفاض ضغط وضعي مرجحاً مشياً.' },
    optionRationales: [
      { en: 'Healed ankle sprain no postural pressure check indication.', ar: 'التواء كاحل ملتئم لا دلالة فحص ضغط وضعي.' },
      { en: 'Awaiting blood test alone no syncope diuresis risk.', ar: 'انتظار فحص دم وحده لا خطر إغماء إدرار.' },
      { en: 'Rash skin finding unrelated lying standing pressure need.', ar: 'نتيجة طفح جلد لا صلة لها بحاجة ضغط استلقاء وقوف.' },
      { en: 'Correct — diuretic previous faint check lying standing pressure.', ar: 'صحيح — مدر إغماء سابق افحص ضغط استلقاء وقوف.' },
    ],
  },
  'q-L05-006-07': {
    vignette: { en: 'New below-knee cast weight-bearing instruction governs walking safety.', ar: 'تعليم تحمل وزن جبيرة أسفل ركبة جديدة يحكم سلامة مشي.' },
    optionRationales: [
      { en: 'Correct — confirm weight-bearing check cast footwear before walking.', ar: 'صحيح — أكد تحمل وزن افحص جبيرة حذاء قبل مشي.' },
      { en: 'Full weight assumption may damage healing fracture cast.', ar: 'افتراض وزن كامل قد يضر كسراً ملتئماً جبيرة.' },
      { en: 'Six-week refusal ignores prescribed mobilisation weight-bearing plan.', ar: 'رفض ستة أسابيع يتجاهل خطة تحريك تحمل وزن موصوفة.' },
      { en: 'Removing cast bedside destroys fracture immobilisation protection needed.', ar: 'إزالة جبيرة سريرياً تدمر حماية تثبيت كسر لازمة.' },
    ],
  },
  'q-L05-006-08': {
    vignette: { en: 'Assistance level recorded next clinician progresses mobility plan safely.', ar: 'مستوى مساعدة مسجل طبيب تالٍ يقدم خطة حركة بأمان.' },
    optionRationales: [
      { en: 'Filling notes purpose trivial beside safe progression continuity.', ar: 'ملء ملاحظات هدف تافه بجانب استمرارية تقدم آمن.' },
      { en: 'Correct — next clinician progress plan safely accurate assistance.', ar: 'صحيح — طبيب تالٍ يقدم خطة بأمان مساعدة دقيقة.' },
      { en: 'After fall only documentation loses baseline progression evidence.', ar: 'بعد سقوط فقط توثيق يفقد دليل تقدم أساس.' },
      { en: 'Physiotherapy assessment separate; nursing assistance record complements it.', ar: 'تقييم علاج طبيعي منفصل وسجل مساعدة تمريض يكمله.' },
    ],
  },
  'q-L05-006-09': {
    vignette: { en: 'First walk path hazards removed chair waiting end route.', ar: 'مخاطر مسار مشي أول أزيلت كرسي ينتظر نهاية طريق.' },
    optionRationales: [
      { en: 'Drawn curtains privacy bed, not walking path safety.', ar: 'ستائر مسحوبة خصوصية سرير لا سلامة مسار مشي.' },
      { en: 'Quiet ward pleasant, hazards remain path floor lighting.', ar: 'عنبر هادئ لطيف مخاطر تبقى مسار أرض إضاءة.' },
      { en: 'Correct — clear dry well-lit path chair end rest.', ar: 'صحيح — مسار واضح جاف مضاء كرسي نهاية راحة.' },
      { en: 'Highest bed makes standing start fall height worse.', ar: 'سرير أعلى يجعل بدء وقوف ارتفاع سقوط أسوأ.' },
    ],
  },
  'q-L05-006-10': {
    vignette: { en: 'Walked yesterday, cannot stand today new clinical change.', ar: 'مشى أمس لا يستطيع وقوفاً اليوم تغير سريري جديد.' },
    optionRationales: [
      { en: 'Motivation assumption misses infection neurological metabolic new cause.', ar: 'افتراض دافعية يفوّت عدوى عصبياً أيضياً سبباً جديداً.' },
      { en: 'Tomorrow waiting delays diagnosing acute inability stand cause.', ar: 'انتظار غد يؤخر تشخيص سبب عجز وقوف حاد.' },
      { en: 'Refusal label falsifies inability as choice without assessment.', ar: 'وصف رفض يزور عجزاً كاختيار دون تقييم.' },
      { en: 'Correct — new finding reassess escalate infection neurology metabolism.', ar: 'صحيح — نتيجة جديدة أعد تقييماً صعّد عدوى أعصاب أيض.' },
    ],
  },
  'q-L05-006-11': {
    vignette: { en: 'Parkinson freezing doorway feet stuck despite wanting walk forward.', ar: 'تجمد باركنسون مدخل قدمان عالقتان رغم رغبة مشي أماماً.' },
    optionRationales: [
      { en: 'Correct — stop shift weight visual cue line step over.', ar: 'صحيح — توقف انقل وزناً إشارة بصرية خط اخطُ فوقه.' },
      { en: 'Pushing behind topples frozen patient forward fall risk.', ar: 'دفع خلف يقلب مريضاً متجمداً أماماً خطر سقوط.' },
      { en: 'Pulling through quickly destabilises freezing gait balance control.', ar: 'سحب عبر بسرعة يزعزع تحكم توازن مشية متجمدة.' },
      { en: 'Faster walking worsens freezing festination fall risk doorway.', ar: 'مشي أسرع يفاقم تجمداً تسارعاً خطر سقوط مدخل.' },
    ],
  },
  'q-L05-006-12': {
    vignette: { en: 'Nurses disagree walking permission fracture wound healing plan documented.', ar: 'ممرضتان تختلفان إذن مشي خطة التئام كسر جرح موثقة.' },
    optionRationales: [
      { en: 'Seniority opinion cannot override prescribed weight-bearing mobility plan.', ar: 'رأي أقدمية لا يتجاوز خطة تحمل وزن حركة موصوفة.' },
      { en: 'Correct — check documented weight-bearing mobility plan before attempt.', ar: 'صحيح — افحص خطة تحمل وزن حركة موثقة قبل محاولة.' },
      { en: 'Patient choice cannot authorise unsafe fracture loading walking.', ar: 'اختيار مريض لا يأذن تحميل كسر غير آمن مشياً.' },
      { en: 'Trial walk risks fall healing fracture wound damage.', ar: 'مشي تجريبي يخاطر بسقوط ضرر كسر جرح ملتئم.' },
    ],
  },
  // quiz-NV-L05-007 — Bed-to-Chair Transfers — Practice Questions
  'q-L05-007-01': {
    vignette: { en: 'Assisted transfer conditions weight-bearing upright sitting instruction following present.', ar: 'شروط نقل مساعد تحمل وزن جلوس منتصب اتباع تعليمات حاضرة.' },
    optionRationales: [
      { en: 'Cannot bear weight needs hoist full assistance instead.', ar: 'لا يتحمل وزناً يحتاج رافعة مساعدة كاملة بدلاً.' },
      { en: 'Unconscious patient cannot sit follow instructions transfer safely.', ar: 'مريض فاقد وعي لا يجلس يتبع تعليمات نقل بأمان.' },
      { en: 'Unstable spine log roll team, not assisted pivot.', ar: 'عمود غير مستقر فريق دحرجة لا محور مساعد.' },
      { en: 'Correct — bears weight sits upright follows instructions suitable.', ar: 'صحيح — يتحمل وزناً يجلس منتصباً يتبع تعليمات مناسب.' },
    ],
  },
  'q-L05-007-02': {
    vignette: { en: 'Chair placement shortens pivot stronger leg brakes prevent sliding.', ar: 'وضع كرسي يقصر محوراً ساق أقوى فرامل تمنع انزلاقاً.' },
    optionRationales: [
      { en: 'Correct — head end stronger side brakes bed chair on.', ar: 'صحيح — طرف رأس جانب أقوى فرامل سرير كرسي مشغلة.' },
      { en: 'Foot weaker side lengthens pivot loads weak leg.', ar: 'قدم جانب أضعف يطيل محوراً يحمل ساقاً ضعيفة.' },
      { en: 'Facing away forces longer turn back toward seat.', ar: 'مواجهة بعيداً تفرض دوراناً أطول عودة نحو مقعد.' },
      { en: 'Sloping floor chair rolls pivot becomes uncontrolled slide.', ar: 'أرض منحدر كرسي يتدحرج محور يصبح انزلاقاً غير متحكم.' },
    ],
  },
  'q-L05-007-03': {
    vignette: { en: 'Seat height relationship bed standing sitting ease safety transfer.', ar: 'علاقة ارتفاع مقعد سرير سهولة وقوف جلوس سلامة نقل.' },
    optionRationales: [
      { en: 'Much higher seat standing climb sitting drop uncontrolled.', ar: 'مقعد أعلى بكثير وقوف تسلق جلوس سقوط غير متحكم.' },
      { en: 'Correct — slightly lower bed seat easier safer standing sitting.', ar: 'صحيح — مقعد أخفض قليلاً سرير أسهل آمن وقوفاً جلوساً.' },
      { en: 'Knee level seat too low rising effort excessive.', ar: 'مقعد مستوى ركبة منخفض جداً جهد نهوض مفرط.' },
      { en: 'Bed rail height seat dangerously high pivot transfer.', ar: 'ارتفاع حاجز سرير مقعد عالٍ خطير نقل محور.' },
    ],
  },
  'q-L05-007-04': {
    vignette: { en: 'Gait belt handle centre gravity frail skin shoulder protection.', ar: 'مقبض حزام مشي مركز ثقل حماية جلد هش كتف.' },
    optionRationales: [
      { en: 'Belt guides weight-bearing patient, never lifts floor hoist.', ar: 'حزام يوجه مريضاً متحمل وزن لا يرفع أرضاً رافعة.' },
      { en: 'Tying chair restraint misuse endangers breathing skin dignity.', ar: 'ربط كرسي سوء قيد يعرض تنفساً جلداً كرامة لخطر.' },
      { en: 'Correct — guide control without pulling arms neck shoulders.', ar: 'صحيح — وجه تحكم دون سحب ذراعين رقبة كتفين.' },
      { en: 'Chair brakes separate safety; belt cannot stop rolling.', ar: 'فرامل كرسي سلامة منفصلة حزام لا يوقف تدحرجاً.' },
    ],
  },
  'q-L05-007-05': {
    vignette: { en: 'Weak knee buckles pivot transfer bed chair midway standing.', ar: 'ركبة ضعيفة تنهار نقل محور سرير كرسي منتصف وقوف.' },
    optionRationales: [
      { en: 'Pulling arms upright injures shoulders worsens knee collapse.', ar: 'سحب ذراعين منتصباً يؤذي كتفين يفاقم انهيار ركبة.' },
      { en: 'Letting go stepping back abandons falling patient head.', ar: 'ترك ابتعاد يتخلى عن رأس مريض ساقط.' },
      { en: 'Continuing pivot quickly accelerates fall weak knee unsupported.', ar: 'استمرار محور بسرعة يسرع سقوط ركبة ضعيفة دون دعم.' },
      { en: 'Correct — block knee yours lower bed chair controlled.', ar: 'صحيح — اسند ركبة بركبتك أنزل سريراً كرسياً متحكماً.' },
    ],
  },
  'q-L05-007-06': {
    vignette: { en: 'Dizziness after transfer standing suggests postural hypotension measurement needed.', ar: 'دوخة بعد نقل وقوف توحي انخفاض ضغط وضعي قياس لازم.' },
    optionRationales: [
      { en: 'Correct — check pressure pulse return bed if needed.', ar: 'صحيح — افحص ضغطاً نبضاً أعد سريراً إن لزم.' },
      { en: 'Standing test repeats faint risk without measuring cause.', ar: 'اختبار وقوف يكرر خطر إغماء دون قياس سبب.' },
      { en: 'Leaving sitting documenting ignores hypotension fall risk chair.', ar: 'ترك جالساً توثيق يتجاهل انخفاض ضغط خطر سقوط كرسي.' },
      { en: 'Water continuing transfer masks postural hypotension unsafe position.', ar: 'ماء استمرار نقل يحجب انخفاض ضغط وضعي وضعاً غير آمن.' },
    ],
  },
  'q-L05-007-07': {
    vignette: { en: 'Prolonged chair sitting loads ischial tuberosities pressure hypotension risks.', ar: 'جلوس كرسي مطول يحمل حدبتي إسك مخاطر ضغط انخفاض.' },
    optionRationales: [
      { en: 'Comfort minor beside pressure injury hypotension sitting risks.', ar: 'راحة ثانوية بجانب مخاطر إصابة ضغط انخفاض جلوس.' },
      { en: 'Correct — sitting risks pressure hypotension need return time.', ar: 'صحيح — جلوس مخاطر ضغط انخفاض يحتاج وقت عودة.' },
      { en: 'Chair demand scheduling, not patient safety return reason.', ar: 'طلب كرسي جدولة لا سبب عودة سلامة مريض.' },
      { en: 'Documentation records plan; physiology dictates return timing need.', ar: 'توثيق يسجل خطة فسيولوجيا تملي حاجة توقيت عودة.' },
    ],
  },
  'q-L05-007-08': {
    vignette: { en: 'Transfer footwear grip enclosed fit prevents slipping pivot standing.', ar: 'حذاء نقل قبضة مغلق ملائم يمنع انزلاق محور وقوف.' },
    optionRationales: [
      { en: 'Loose slippers slide off trip pivot transfer standing.', ar: 'شباشب فضفاضة تنزلق تعثر محور نقل وقوف.' },
      { en: 'Bare feet slip smooth floor injure toes skin.', ar: 'قدمان حافيتان تنزلقان أرضاً ناعمة تؤذيان أصابع جلداً.' },
      { en: 'Correct — non-slip enclosed well-fitting shoes transfer footwear safe.', ar: 'صحيح — أحذية غير منزلقة مغلقة ملائمة حذاء نقل آمن.' },
      { en: 'Socks only minimal friction slipping polished ward floor.', ar: 'جوارب فقط احتكاك ضئيل انزلاق أرض عنبر مصقولة.' },
    ],
  },
  'q-L05-007-09': {
    vignette: { en: 'Slight hip lift cannot stand seated transfer gap bridging.', ar: 'رفع ورك طفيف لا يستطيع وقوفاً نقل جالس تجسير فجوة.' },
    optionRationales: [
      { en: 'Sit-to-stand hoist requires standing ability patient lacks.', ar: 'رافعة جلوس وقوف تتطلب قدرة وقوف يفتقدها مريض.' },
      { en: 'Gait belt alone guides standing, cannot bridge seated.', ar: 'حزام مشي وحده يوجه وقوفاً لا يجسر جالساً.' },
      { en: 'Walking frame standing aid useless cannot stand patient.', ar: 'إطار مشي مساعد وقوف عديم لمريض لا يقف.' },
      { en: 'Correct — transfer board bridges gap small hip lift.', ar: 'صحيح — لوح نقل يجسر فجوة رفع ورك صغير.' },
    ],
  },
  'q-L05-007-10': {
    vignette: { en: 'New above-knee amputation balance weight-bearing stump protection unestablished yet.', ar: 'بتر فوق ركبة جديد توازن تحمل وزن حماية جذع غير ثابت.' },
    optionRationales: [
      { en: 'Correct — hoist suitable sling two staff stump checked.', ar: 'صحيح — رافعة حمالة مناسبة عاملان جذع مفحوص.' },
      { en: 'Gait belt solo nurse balance unestablished fall risk.', ar: 'حزام مشي ممرضة وحيدة توازن غير ثابت خطر سقوط.' },
      { en: 'Slide board pulling risks stump trauma balance loss.', ar: 'لوح انزلاق سحب يخاطر بصدمة جذع فقد توازن.' },
      { en: 'Standing frame transfer assumes weight-bearing balance not established.', ar: 'نقل إطار وقوف يفترض تحمل وزن توازناً غير ثابت.' },
    ],
  },
  'q-L05-007-11': {
    vignette: { en: 'Patient grabs nurse neck transfer grip endangering both falling.', ar: 'مريض يمسك رقبة ممرضة قبضة نقل تعرض كليهما سقوطاً.' },
    optionRationales: [
      { en: 'Carrying chair neck grip injures nurse patient fall.', ar: 'حمل كرسي قبضة رقبة يؤذي ممرضة مريضاً سقوطاً.' },
      { en: 'Correct — lower safe surface restart corrected grip method.', ar: 'صحيح — أنزل سطحاً آمناً أعد بدء قبضة طريقة مصححة.' },
      { en: 'Twisting away releases grip dropping patient injuring nurse.', ar: 'التواء بعيداً يحرر قبضة مسقطاً مريضاً مؤذياً ممرضة.' },
      { en: 'Continuing correct later sustains neck load fall risk.', ar: 'استمرار تصحيح لاحقاً يبقي حمل رقبة خطر سقوط.' },
    ],
  },
  'q-L05-007-12': {
    vignette: { en: 'Transfer record next nurse repeat escalate plan tolerance evidence.', ar: 'سجل نقل ممرضة تالية تكرار تصعيد خطة دليل تحمل.' },
    optionRationales: [
      { en: 'Completed alone omits method assistance tolerance symptoms next.', ar: 'مكتمل وحده يحذف طريقة مساعدة تحمل أعراضاً تالية.' },
      { en: 'Patient moved vague record cannot guide repeat transfer.', ar: 'نُقل مريض سجل غامض لا يوجه تكرار نقل.' },
      { en: 'Correct — method assistance tolerance dizziness pain recorded fully.', ar: 'صحيح — طريقة مساعدة تحمل دوخة ألم مسجلة كاملة.' },
      { en: 'Two nurses staffing detail omits method tolerance outcome.', ar: 'ممرضتان تفصيل عاملين يحذف طريقة تحمل نتيجة.' },
    ],
  },
  // quiz-NV-L05-008 — Range-of-Motion Exercises — Practice Questions
  'q-L05-008-01': {
    vignette: { en: 'Immobile joints stiffen muscle length shortens without regular movement.', ar: 'مفاصل غير متحركة تتيبس طول عضلة يقصر دون حركة منتظمة.' },
    optionRationales: [
      { en: 'Correct — maintain existing joint range muscle length preservation.', ar: 'صحيح — حافظ مدى مفصل موجود طول عضلة حفظاً.' },
      { en: 'Rapid strength building needs resistance training, not passive range.', ar: 'بناء قوة سريع يحتاج تدريب مقاومة لا مدى سلبياً.' },
      { en: 'Complete function restoration exceeds range exercises alone promise.', ar: 'استعادة وظيفة كاملة تتجاوز وعد تمارين مدى وحدها.' },
      { en: 'Physiotherapy assessment programme separate; range exercises complement it.', ar: 'برنامج تقييم علاج طبيعي منفصل تمارين مدى تكمله.' },
    ],
  },
  'q-L05-008-02': {
    vignette: { en: 'Patient cannot move limb nurse moves joint patient relaxed.', ar: 'مريض لا يحرك طرفاً ممرضة تحرك مفصلاً مريض مسترخٍ.' },
    optionRationales: [
      { en: 'Patient alone movement active range, not passive definition.', ar: 'حركة مريض وحده مدى نشط لا تعريف سلبي.' },
      { en: 'Correct — nurse moves joint patient relaxes no effort.', ar: 'صحيح — ممرضة تحرك مفصلاً مريض يسترخي دون جهد.' },
      { en: 'Resisting movement strength exercise, opposite passive relaxation requirement.', ar: 'مقاومة حركة تمرين قوة عكس متطلب استرخاء سلبي.' },
      { en: 'Moving against pain forcing injury, never passive technique.', ar: 'تحريك ضد ألم فرض إصابة لا تقنية سلبية أبداً.' },
    ],
  },
  'q-L05-008-03': {
    vignette: { en: 'Passive movement resistance point record range pain change days.', ar: 'نقطة مقاومة حركة سلبية سجل مدى ألماً تغير أيام.' },
    optionRationales: [
      { en: 'Textbook range regardless pain forces injured stiff joint.', ar: 'مدى كتاب رغم ألم يفرض مفصلاً مصاباً متيبساً.' },
      { en: 'Pressure far joint goes tears tissue provokes inflammation.', ar: 'ضغط بعيد مفصل يمزق نسيجاً يستفز التهاباً.' },
      { en: 'Correct — point resistance without forcing pain end point.', ar: 'صحيح — نقطة مقاومة دون فرض ألم نقطة نهاية.' },
      { en: 'Strong complaint endpoint overshoots resistance injury pain threshold.', ar: 'نقطة شكوى قوية تتجاوز مقاومة إصابة عتبة ألم.' },
    ],
  },
  'q-L05-008-04': {
    vignette: { en: 'Limb weight levers joint unsupported hand foot holding only.', ar: 'وزن طرف يرافِع مفصلاً دون دعم إمساك يد قدم فقط.' },
    optionRationales: [
      { en: 'Hand foot only holding levers limb weight joint.', ar: 'إمساك يد قدم فقط يرافِع وزن طرف مفصلاً.' },
      { en: 'Joint itself holding twists unsupported limb segments movement.', ar: 'إمساك مفصل نفسه يلوي أجزاء طرف غير مدعومة حركة.' },
      { en: 'No support gravity strains joint capsule ligaments painfully.', ar: 'لا دعم جاذبية تجهد محفظة مفصل أربطة مؤلماً.' },
      { en: 'Correct — support above below joint prevents twisting injury.', ar: 'صحيح — ادعم فوق أسفل مفصل يمنع إصابة التواء.' },
    ],
  },
  'q-L05-008-05': {
    vignette: { en: 'New total hip prosthesis excessive flexion rotation dislocation risk.', ar: 'بدلة ورك كاملة جديدة ثني دوران مفرط خطر خلع.' },
    optionRationales: [
      { en: 'Correct — prescribed movement limits avoid excessive hip flexion.', ar: 'صحيح — حدود حركة موصوفة تجنب ثني ورك مفرط.' },
      { en: 'Full range all joints dislocates new hip prosthesis.', ar: 'مدى كامل كل مفاصل يخلع بدلة ورك جديدة.' },
      { en: 'Six weeks no hip movement stiffness contracture complications.', ar: 'ستة أسابيع لا حركة ورك تيبس تقفع مضاعفات.' },
      { en: 'Rotating test stability may itself dislocate prosthesis joint.', ar: 'دوران اختبار ثبات قد يخلع بذاته مفصل بدلة.' },
    ],
  },
  'q-L05-008-06': {
    vignette: { en: 'Sharp pain passive movement suggests injury new joint problem.', ar: 'ألم حاد حركة سلبية يوحي إصابة مشكلة مفصل جديدة.' },
    optionRationales: [
      { en: 'Continuing overcome sharp pain worsens fracture dislocation inflammation.', ar: 'استمرار تجاوز ألم حاد يفاقم كسراً خلعاً التهاباً.' },
      { en: 'Correct — stop assess joint report new sharp pain.', ar: 'صحيح — توقف قيّم مفصلاً أبلغ ألماً حاداً جديداً.' },
      { en: 'Increasing range next time repeats injurious forcing movement.', ar: 'زيادة مدى مرة تالية تكرر حركة فرض مؤذية.' },
      { en: 'Expected ignoring misses injury signal sharp pain gives.', ar: 'تجاهل متوقع يفوّت إشارة إصابة يعطيها ألم حاد.' },
    ],
  },
  'q-L05-008-07': {
    vignette: { en: 'Ankle movements calf pumping venous return clot prevention support.', ar: 'حركات كاحل ضخ سمانة عودة وريدية دعم منع جلطة.' },
    optionRationales: [
      { en: 'Knee flexion extension movements, not dorsiflexion plantar flexion.', ar: 'حركات ثني بسط ركبة لا ثني ظهري أخمصي.' },
      { en: 'Elbow flexion extension pronation supination arm movements checked.', ar: 'ثني بسط كب استلقاء مرفق حركات ذراع مفحوصة.' },
      { en: 'Correct — ankle dorsiflexion plantar flexion calf pump movements.', ar: 'صحيح — ثني كاحل ظهري أخمصي حركات ضخ سمانة.' },
      { en: 'Wrist flexion extension radial ulnar deviation hand movements.', ar: 'ثني بسط معصم انحراف كعبري زندي حركات يد.' },
    ],
  },
  'q-L05-008-08': {
    vignette: { en: 'Exercises gain minutes positioning protects range hours between sessions.', ar: 'تمارين تكسب دقائق وضع يحمي مدى ساعات بين جلسات.' },
    optionRationales: [
      { en: 'Positioning complements exercises, sustained poor position reverses benefit.', ar: 'وضع يكمل تمارين وضع سيئ مستمر يعكس فائدة.' },
      { en: 'Warming incidental comfort, not range maintenance positioning purpose.', ar: 'تدفئة راحة عرضية لا هدف وضع حفظ مدى.' },
      { en: 'Documentation reduction irrelevant joint range protection between sessions.', ar: 'تقليل توثيق لا صلة له بحماية مدى مفصل جلسات.' },
      { en: 'Correct — good position maintains range gained exercise sessions.', ar: 'صحيح — وضع جيد يحافظ مدى مكتسب جلسات تمرين.' },
    ],
  },
  'q-L05-008-09': {
    vignette: { en: 'Suspected deep vein thrombosis leg rested elevated medical review.', ar: 'جلطة وريد عميق مشتبهة ساق مرتاحة مرتفعة مراجعة طبية.' },
    optionRationales: [
      { en: 'Correct — avoid vigorous movement massage leg escalate urgently.', ar: 'صحيح — تجنب حركة قوية تدليك ساق صعّد عاجلاً.' },
      { en: 'Full passive range vigorous movement may dislodge clot.', ar: 'مدى سلبي كامل حركة قوية قد يزيح جلطة.' },
      { en: 'Calf massage flow improvement risks embolising suspected thrombus.', ar: 'تدليك سمانة تحسين تدفق يخاطر بانصمام خثرة مشتبهة.' },
      { en: 'Heat exercise leg increases dislodgement bleeding inflammation risks.', ar: 'حرارة تمرين ساق يزيد مخاطر إزاحة نزف التهاب.' },
    ],
  },
  'q-L05-008-10': {
    vignette: { en: 'Plaster forearm swollen fingers cannot extend compartment compromise possible.', ar: 'جبس ساعد أصابع متورمة لا تبسط اختراق حيز محتمل.' },
    optionRationales: [
      { en: 'Forcing fingers straight injures swollen compromised tissues further.', ar: 'فرض أصابع مستقيمة يؤذي أنسجة متورمة مخترقة أكثر.' },
      { en: 'Correct — elevate check circulation report possible tight cast.', ar: 'صحيح — ارفع افحص دورة أبلغ جبساً ضيقاً محتملاً.' },
      { en: 'Ice week wait delays compartment compromise urgent review.', ar: 'ثلج انتظار أسبوع يؤخر مراجعة اختراق حيز عاجلة.' },
      { en: 'Bedside cast removal unauthorised loses fracture support assessment.', ar: 'إزالة جبس سريرياً غير مأذونة تفقد دعم كسر تقييماً.' },
    ],
  },
  'q-L05-008-11': {
    vignette: { en: 'Sedated immobile three days contracture risk grows every day.', ar: 'مهدأ غير متحرك ثلاثة أيام خطر تقفع ينمو يومياً.' },
    optionRationales: [
      { en: 'Walking bathroom patient moves joints actively regular ambulation.', ar: 'مريض مشي حمام يحرك مفاصل نشطاً مشياً منتظماً.' },
      { en: 'Active exercises patient maintains range muscle length independently.', ar: 'تمارين نشطة مريض يحافظ مدى طول عضلة مستقلاً.' },
      { en: 'Correct — sedated not moved three days urgent range.', ar: 'صحيح — مهدأ لم يتحرك ثلاثة أيام مدى عاجل.' },
      { en: 'Awaiting discharge mobility usually established range less urgent.', ar: 'انتظار خروج حركة ثابتة عادة مدى أقل إلحاحاً.' },
    ],
  },
  'q-L05-008-12': {
    vignette: { en: 'Grimacing guarding shoulder movement despite denying pain verbally today.', ar: 'تجهم حماية حركة كتف رغم نفي ألم لفظياً اليوم.' },
    optionRationales: [
      { en: 'Assuming no pain ignores guarding behavioural pain sign.', ar: 'افتراض لا ألم يتجاهل حماية علامة ألم سلوكية.' },
      { en: 'Permanent stopping movement stiffness contracture shoulder function loss.', ar: 'إيقاف حركة دائم تيبس تقفع فقد وظيفة كتف.' },
      { en: 'Non-compliance label blames patient under-reporting pain unable describe.', ar: 'وصف عدم امتثال يلوم مريضاً يقلل بلاغ ألم عاجز وصف.' },
      { en: 'Correct — suitable pain tool check cause before continuing.', ar: 'صحيح — أداة ألم مناسبة افحص سبباً قبل استمرار.' },
    ],
  },
};
