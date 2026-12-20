/**
 * Phase 60 question depth, batch 60 — quiz-NV-L18-014, quiz-NV-L18-015,
 * quiz-NV-L18-016, quiz-NV-L18-017 and quiz-NV-L18-018 (Skills Mastery)
 * and quiz-NV-L18-019 (Integrated Reasoning).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH60_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L18-014 — Skills Mastery
  'q-L18-014-01': {
    vignette: { en: 'Night staff request catheters for several incontinent older patients.', ar: 'طاقم ليل يطلب قسطرات لمرضى مسنين سلسين عدة.' },
    optionRationales: [
      { en: 'Incontinence alone exposes patients to infection without treating cause.', ar: 'سلس وحده يعرض مرضى لعدوى دون علاج سبب.' },
      { en: 'Immobility needs toileting aids before invasive devices considered.', ar: 'عدم حركة يحتاج وسائل مرحاض قبل أجهزة غازية.' },
      { en: 'Staff convenience never justifies catheter infection and trauma risks.', ar: 'راحة طاقم لا تبرر أبداً مخاطر عدوى وصدمة قسطرة.' },
      { en: 'Correct — acute urinary retention is a clear catheter indication.', ar: 'صحيح — احتباس بول حاد مؤشر قسطرة واضح.' },
    ],
  },
  'q-L18-014-02': {
    vignette: { en: 'A patient struggles to reach the toilet after surgery.', ar: 'مريض يعاني الوصول إلى مرحاض بعد عملية جراحية.' },
    optionRationales: [
      { en: 'Brand choice comes after deciding a catheter is needed.', ar: 'اختيار علامة يأتي بعد قرار حاجة قسطرة.' },
      { en: 'Staffing levels must not drive invasive device decisions.', ar: 'مستويات طاقم لا تقود قرارات أجهزة غازية أبداً.' },
      { en: 'Age alone does not indicate indwelling catheter insertion.', ar: 'عمر وحده لا يشير إدخال قسطرة مقيمة.' },
      { en: 'Correct — less invasive alternatives avoid catheter infection entirely when workable.', ar: 'صحيح — بدائل أقل غزواً تتجنب عدوى قسطرة تماماً عند إمكانها.' },
    ],
  },
  'q-L18-014-03': {
    vignette: { en: 'A catheter stops advancing and the patient winces sharply.', ar: 'قسطرة تتوقف عن تقدم ومريض يجفل بشدة.' },
    optionRationales: [
      { en: 'Forcing creates urethral trauma and false passage injuries.', ar: 'فرض يخلق صدمة إحليل وإصابات ممر كاذب خطيرة.' },
      { en: 'Correct — stop, never force, reassess and seek senior help.', ar: 'صحيح — توقف ولا تفرض أبداً وأعد تقييماً واطلب مساعدة أكبر.' },
      { en: 'Inflating against resistance injures urethra or bladder neck.', ar: 'نفخ مقابل مقاومة يصيب إحليلاً أو عنق مثانة.' },
      { en: 'Repeated immediate attempts multiply trauma and swelling further.', ar: 'محاولات فورية متكررة تضاعف صدمة وتورماً أكثر بكثير.' },
    ],
  },
  'q-L18-014-04': {
    vignette: { en: 'A student reaches for the balloon syringe before urine appears.', ar: 'طالبة تصل محقنة بالون قبل ظهور بول.' },
    optionRationales: [
      { en: 'Immediate inflation risks inflating inside the urethra itself.', ar: 'نفخ فوري يخاطر نفخاً داخل إحليل نفسه.' },
      { en: 'Extra fluid damages bladder neck and worsens spasm.', ar: 'سائل إضافي يضر عنق مثانة ويزيد تشنجاً.' },
      { en: 'Air leaks, floats and fails to retain reliably.', ar: 'هواء يتسرب ويطفو ويفشل احتفاظاً بموثوقية كافية.' },
      { en: 'Correct — urine flow first, then the stated device volume only.', ar: 'صحيح — تدفق بول أولاً، ثم حجم جهاز مذكور فقط.' },
    ],
  },
  'q-L18-014-05': {
    vignette: { en: 'A drainage bag hangs above mattress level during transfer.', ar: 'كيس تصريف يتدلى فوق مستوى فراش أثناء نقل.' },
    optionRationales: [
      { en: 'Raised bags cause contaminated urine to flow backwards.', ar: 'أكياس مرفوعة تسبب تدفق بول ملوث عودة.' },
      { en: 'Correct — below bladder and off floor enables gravity drainage safely.', ar: 'صحيح — أسفل مثانة وبعيد أرضية يتيح تصريف جاذبية بأمان.' },
      { en: 'Daily disconnection breaks the closed sterile drainage system.', ar: 'فصل يومي يكسر نظام تصريف معقماً مغلقاً.' },
      { en: 'Overfull bags reflux, leak and obstruct drainage flow.', ar: 'أكياس ممتلئة تفيض عكسياً وتسرب وتسد تدفق تصريف.' },
    ],
  },
  'q-L18-014-06': {
    vignette: { en: 'A urine culture is requested for a catheterised febrile patient.', ar: 'زرع بول يُطلب لمريض مقسطر محموم اليوم.' },
    optionRationales: [
      { en: 'Disconnecting breaks closed drainage and introduces organisms directly.', ar: 'فصل يكسر تصريفاً مغلقاً ويدخل كائنات مباشرة.' },
      { en: 'Bag urine is old, contaminated and unsuitable for culture.', ar: 'بول كيس قديم ملوث وغير مناسب لزرع.' },
      { en: 'Correct — the sampling port with aseptic technique protects the closed system.', ar: 'صحيح — منفذ عينة بتقنية معقمة يحمي نظاماً مغلقاً.' },
      { en: 'Removing the catheter solely for sampling is unnecessary.', ar: 'إزالة قسطرة فقط لعينة غير ضرورية إطلاقاً.' },
    ],
  },
  'q-L18-014-07': {
    vignette: { en: 'A catheter remains days after its original indication resolved.', ar: 'قسطرة تبقى أياماً بعد زوال مؤشرها الأصلي تماماً.' },
    optionRationales: [
      { en: 'Routine prophylaxis breeds resistance without preventing catheter infection reliably.', ar: 'وقاية روتينية تولد مقاومة دون منع عدوى قسطرة بموثوقية.' },
      { en: 'Correct — early removal eliminates the daily infection risk entirely.', ar: 'صحيح — إزالة مبكرة تزيل خطر عدوى يومياً تماماً.' },
      { en: 'Antiseptic meatal cleaning does not outperform routine hygiene.', ar: 'تنظيف فوهة مطهر لا يتفوق نظافة روتينية عادية.' },
      { en: 'Routine irrigation breaks closed drainage and introduces organisms.', ar: 'إرواء روتيني يكسر تصريفاً مغلقاً ويدخل كائنات ضارة.' },
    ],
  },
  'q-L18-014-08': {
    vignette: { en: 'No urine drains for hours and the bladder feels distended.', ar: 'لا بول يصرف لساعات ومثانة تبدو منتفخة.' },
    optionRationales: [
      { en: 'Diuretics worsen retention if drainage is mechanically blocked.', ar: 'مدرات تزيد احتباساً إذا كان تصريف مسدوداً ميكانيكياً.' },
      { en: 'Immediate removal skips simple reversible mechanical causes first.', ar: 'إزالة فورية تتخطى أسباباً ميكانيكية بسيطة قابلة عكس أولاً.' },
      { en: 'More balloon fluid worsens obstruction and bladder injury.', ar: 'سائل بالون أكثر يزيد انسداداً وإصابة مثانة خطورة.' },
      { en: 'Correct — check kinks, bag and position first, then escalate unresolved retention.', ar: 'صحيح — افحص التواءات وكيساً ووضعاً أولاً، ثم صعّد احتباساً غير محلول.' },
    ],
  },
  'q-L18-014-09': {
    vignette: { en: 'After catheterisation, clots block drainage and pain escalates severely.', ar: 'بعد قسطرة، جلطات تسد تصريفاً وألم يتصاعد بشدة.' },
    optionRationales: [
      { en: 'Clear yellow urine is an expected reassuring finding.', ar: 'بول أصفر صاف نتيجة مطمئنة متوقعة عادة.' },
      { en: 'Correct — clot retention distends the bladder and needs urgent escalation.', ar: 'صحيح — احتباس جلطات ينتفخ مثانة ويحتاج تصعيداً عاجلاً.' },
      { en: 'Mild awareness commonly settles after catheter insertion procedures.', ar: 'وعي خفيف يستقر عادة بعد إجراءات إدخال قسطرة.' },
      { en: 'Reasonable early output suggests drainage is working adequately.', ar: 'إخراج مبكر معقول يوحي تصريفاً يعمل بكفاية.' },
    ],
  },
  'q-L18-014-10': {
    vignette: { en: 'A patient asks whether antiseptic is needed around the catheter.', ar: 'مريض يسأل هل مطهر لازم حول قسطرة.' },
    optionRationales: [
      { en: 'Correct — routine daily hygiene with water and usual products suffices.', ar: 'صحيح — نظافة يومية روتينية بماء ومنتجات معتادة تكفي.' },
      { en: 'Frequent antiseptics irritate without reducing infection rates further.', ar: 'مطهرات متكررة تهيج دون تقليل معدلات عدوى أكثر.' },
      { en: 'Antibiotic ointment adds resistance and irritation without benefit.', ar: 'مرهم مضاد يضيف مقاومة وتهيجاً دون فائدة.' },
      { en: 'Neglecting hygiene allows soiling and skin breakdown around site.', ar: 'إهمال نظافة يسمح اتساخاً وانهيار جلد حول موقع.' },
    ],
  },
  'q-L18-014-11': {
    vignette: { en: 'Intensive care titrates fluids against hourly urine output measurements.', ar: 'عناية مركزة تعاير سوائل مقابل قياسات بول ساعية.' },
    optionRationales: [
      { en: 'Discharge-ready hernia patients rarely need hourly urine measurement.', ar: 'مرضى فتق جاهزون خروجاً نادراً يحتاجون قياس بول ساعياً.' },
      { en: 'Mild constipation does not justify an indwelling catheter.', ar: 'إمساك خفيف لا يبرر قسطرة مقيمة غازية.' },
      { en: 'Correct — critical illness on vasopressors needs precise hourly output guidance.', ar: 'صحيح — مرض حرج على قابضات أوعية يحتاج إرشاد إخراج ساعي دقيق.' },
      { en: 'A sprained ankle needs mobility aids, not catheterisation.', ar: 'كاحل ملتوي يحتاج وسائل حركة، لا قسطرة بولية.' },
    ],
  },
  'q-L18-014-12': {
    vignette: { en: 'A recovering patient now walks independently to the toilet.', ar: 'مريض متعاف يمشي الآن مستقلاً إلى مرحاض.' },
    optionRationales: [
      { en: 'Leaving it prolongs infection risk without any indication.', ar: 'تركها يطيل خطر عدوى دون أي مؤشر.' },
      { en: 'Correct — review indication, remove it and monitor for retention afterwards.', ar: 'صحيح — راجع مؤشراً وأزلها وراقب احتباساً بعدها.' },
      { en: 'Deflating and reinflating adds trauma without clinical purpose.', ar: 'تفريغ وإعادة نفخ يضيفان صدمة دون غرض سريري.' },
      { en: 'A new catheter repeats risk when none is needed.', ar: 'قسطرة جديدة تكرر خطراً عندما لا حاجة.' },
    ],
  },
  // quiz-NV-L18-015 — Skills Mastery
  'q-L18-015-01': {
    vignette: { en: 'A vesicant chemotherapy infusion is scheduled for this afternoon.', ar: 'تسريب علاج كيميائي منفط مجدول بعد ظهر اليوم.' },
    optionRationales: [
      { en: 'Hand veins extravasate easily causing severe tissue destruction.', ar: 'أوردة يد تتسرب بسهولة مسببة تدمير نسيج شديداً.' },
      { en: 'Correct — confirmed central access protects tissues from vesicant extravasation.', ar: 'صحيح — وصول مركزي مؤكد يحمي أنسجة من تسرب منفط.' },
      { en: 'Intramuscular vesicants destroy muscle and absorb unpredictably badly.', ar: 'منفطات عضلية تدمر عضلة وتمتص بلا توقع سيئاً.' },
      { en: 'Peripheral antecubital access still risks damaging extravasation injury.', ar: 'وصول طرفي مرفقي ما زال يخاطر إصابة تسرب مدمرة.' },
    ],
  },
  'q-L18-015-02': {
    vignette: { en: 'An infusion bag arrives with additives already mixed inside.', ar: 'كيس تسريب يصل بإضافات مخلوطة داخله بالفعل.' },
    optionRationales: [
      { en: 'Correct — prescription, fluid, rate, additives and compatibility all need confirming.', ar: 'صحيح — وصفة وسائل ومعدل وإضافات وتوافق كلها تحتاج تأكيداً.' },
      { en: 'Name alone misses rate and additive errors completely.', ar: 'اسم وحده يفقد أخطاء معدل وإضافات تماماً.' },
      { en: 'Bag colour identifies nothing about contents or safety.', ar: 'لون كيس لا يعرف شيئاً عن محتوى أو سلامة.' },
      { en: 'Arm preference never replaces prescription safety checks first.', ar: 'تفضيل ذراع لا يستبدل فحوص سلامة وصفة أولاً.' },
    ],
  },
  'q-L18-015-03': {
    vignette: { en: 'A nurse surveys arm veins before first cannulation attempt.', ar: 'ممرضة تفحص أوردة ذراع قبل محاولة قنية أولى.' },
    optionRationales: [
      { en: 'Correct — distal first preserves proximal and emergency access sites.', ar: 'صحيح — بعيد أولاً يحفظ مواقع قريبة وطوارئ وصولاً.' },
      { en: 'Routine antecubital use wastes the best emergency site.', ar: 'استخدام مرفقي روتيني يهدر أفضل موقع طوارئ.' },
      { en: 'Smallest veins fail early and limit infusion options.', ar: 'أصغر أوردة تفشل مبكراً وتحد خيارات تسريب.' },
      { en: 'Leg veins raise thrombosis and infection risks adults.', ar: 'أوردة ساق ترفع مخاطر خثار وعدوى بالغين.' },
    ],
  },
  'q-L18-015-04': {
    vignette: { en: 'A second cannulation attempt fails on a distressed patient.', ar: 'محاولة قنية ثانية تفشل على مريض منزعج.' },
    optionRationales: [
      { en: 'One attempt is stricter than generally accepted practice.', ar: 'محاولة واحدة أشد من ممارسة مقبولة عموماً.' },
      { en: 'Five attempts cause excessive pain, trauma and delay.', ar: 'خمس محاولات تسبب ألماً وصدمة وتأخيراً مفرطاً.' },
      { en: 'Correct — two attempts then seek help is standard practice.', ar: 'صحيح — محاولتان ثم طلب مساعدة ممارسة قياسية.' },
      { en: 'Unlimited attempts harm patients and destroy remaining veins.', ar: 'محاولات غير محدودة تضر مرضى وتدمر أوردة متبقية.' },
    ],
  },
  'q-L18-015-05': {
    vignette: { en: 'Burning pain starts at a cannula site mid-infusion.', ar: 'ألم حارق يبدأ موقع قنية أثناء تسريب.' },
    optionRationales: [
      { en: 'Flushing forces more drug into surrounding tissue spaces.', ar: 'غسل يدفع دواء أكثر إلى مساحات نسيج محيط.' },
      { en: 'Slowing still infuses drug outside the vein meanwhile.', ar: 'إبطاء ما زال يسرب دواء خارج وريد في هذه الأثناء.' },
      { en: 'Correct — stop infusion, assess extravasation and never flush first.', ar: 'صحيح — أوقف تسريباً وقيّم تسرباً ولا تغسل أولاً أبداً.' },
      { en: 'Reassurance while continuing enlarges tissue injury silently further.', ar: 'طمأنة أثناء استمرار تكبر إصابة نسيج بصمت أكثر.' },
    ],
  },
  'q-L18-015-06': {
    vignette: { en: 'A red tender line tracks upward along a cannulated vein.', ar: 'خط أحمر مؤلم يتتبع صعوداً على وريد مقنى.' },
    optionRationales: [
      { en: 'Cool pale swelling describes infiltration into tissue instead.', ar: 'تورم بارد شاحب يصف ارتشاحاً إلى نسيج بدلاً.' },
      { en: 'Correct — pain, linear erythema and a palpable cord mean phlebitis.', ar: 'صحيح — ألم واحمرار خطي وحبل محسوس يعني التهاب وريد.' },
      { en: 'Site bleeding suggests dislodgement rather than vein inflammation.', ar: 'نزيف موقع يوحي انزياحاً بدلاً من التهاب وريد.' },
      { en: 'Blood in tubing alone does not diagnose phlebitis.', ar: 'دم بأنبوب وحده لا يشخص التهاب وريد.' },
    ],
  },
  'q-L18-015-07': {
    vignette: { en: 'An older heart-failure patient becomes breathless during rapid fluids.', ar: 'مريض فشل قلب مسن يصبح ضيق نفس أثناء سوائل سريعة.' },
    optionRationales: [
      { en: 'Rising urine output suggests kidneys handling fluid adequately.', ar: 'إخراج بول متزايد يوحي كلى تتعامل سائلاً بكفاية.' },
      { en: 'Mild thirst is nonspecific and less immediately dangerous.', ar: 'عطش خفيف غير محدد وأقل خطورة فورية.' },
      { en: 'Correct — breathlessness, crackles and raised jugular pressure signal fluid overload.', ar: 'صحيح — ضيق نفس وخراخر وضغط وداجي مرتفع تنذر حمل سائل زائد.' },
      { en: 'Warm peripheries suggest improved perfusion, not pulmonary oedema.', ar: 'أطراف دافئة توحي تروية محسنة، لا وذمة رئوية.' },
    ],
  },
  'q-L18-015-08': {
    vignette: { en: 'Opaque tape completely hides a cannula insertion site today.', ar: 'شريط معتم يخفي موقع إدخال قنية تماماً اليوم.' },
    optionRationales: [
      { en: 'Visibility is a safety requirement, not cosmetic preference.', ar: 'رؤية متطلب سلامة، لا تفضيل تجميلي أبداً.' },
      { en: 'Correct — visible sites reveal infiltration, phlebitis or infection early.', ar: 'صحيح — مواقع ظاهرة تكشف ارتشاحاً والتهاب وريد أو عدوى مبكراً.' },
      { en: 'Removal speed is minor beside missed complication signs.', ar: 'سرعة إزالة بسيطة بجانب علامات مضاعفات مفقودة.' },
      { en: 'Cost saving never justifies hiding early warning signs.', ar: 'توفير تكلفة لا يبرر إخفاء علامات إنذار مبكر.' },
    ],
  },
  'q-L18-015-09': {
    vignette: { en: 'A patient drinks well and no infusions remain prescribed.', ar: 'مريض يشرب جيداً ولا تسريبات موصوفة متبقية.' },
    optionRationales: [
      { en: 'Correct — remove unused cannulae and document removal to cut infection risk.', ar: 'صحيح — أزل قنيات غير مستخدمة ووثق إزالة لخفض خطر عدوى.' },
      { en: 'Keeping it just in case retains infection risk.', ar: 'إبقاؤها احتياطاً يحتفظ خطر عدوى بلا فائدة.' },
      { en: 'Daily flushing maintains a needless bloodstream infection portal.', ar: 'غسل يومي يحافظ بوابة عدوى مجرى دم بلا حاجة.' },
      { en: 'A week of neglect invites phlebitis and bacteraemia.', ar: 'أسبوع إهمال يدعو التهاب وريد وتجرثم دم.' },
    ],
  },
  'q-L18-015-10': {
    vignette: { en: 'A titrated infusion needs minute-by-minute rate precision overnight.', ar: 'تسريب معاير يحتاج دقة معدل دقيقة بدقيقة ليلاً.' },
    optionRationales: [
      { en: 'Slow keep-open fluids tolerate gravity delivery reasonably safely.', ar: 'سوائل بطيئة لإبقاء وريد تتحمل توصيل جاذبية بأمان معقول.' },
      { en: 'Correct — insulin and vasopressor infusions need precise pump-controlled delivery.', ar: 'صحيح — تسريبات إنسولين وقابض أوعية تحتاج توصيل مضخة دقيقاً.' },
      { en: 'Single antibiotics usually tolerate standard gravity infusion timing.', ar: 'مضادات مفردة تتحمل عادة توقيت تسريب جاذبية قياسياً.' },
      { en: 'Resuscitation boluses prioritise speed over pump precision initially.', ar: 'دفعات إنعاش تفضل سرعة على دقة مضخة أولياً.' },
    ],
  },
  'q-L18-015-11': {
    vignette: { en: 'A central line dressing lifts while fever spikes upward.', ar: 'ضمادة خط مركزي ترتفع بينما حمى ترتفع صعوداً.' },
    optionRationales: [
      { en: 'Correct — assess line infection, culture as ordered and escalate promptly.', ar: 'صحيح — قيّم عدوى خط وازرع كما أمر وصعّد فوراً.' },
      { en: 'Redressing alone buries a possible bloodstream infection source.', ar: 'إعادة ضماد وحدها تدفن مصدر عدوى مجرى دم محتملاً.' },
      { en: 'Vigorous flushing may shower organisms into the bloodstream.', ar: 'غسل قوي قد يرش كائنات إلى مجرى دم.' },
      { en: 'Another fever cause never excludes concurrent line infection.', ar: 'سبب حمى آخر لا يستبعد عدوى خط متزامنة.' },
    ],
  },
  'q-L18-015-12': {
    vignette: { en: 'A giving set remains after blood and lipid infusions.', ar: 'طقم إعطاء يبقى بعد تسريبات دم ودهون.' },
    optionRationales: [
      { en: 'Indefinite use lets microbial contamination grow inside tubing.', ar: 'استخدام غير محدد يسمح تلوثاً ميكروبياً بالنمو داخل أنابيب.' },
      { en: 'Correct — policy intervals apply, with immediate change after blood or lipids.', ar: 'صحيح — فترات سياسة تنطبق، مع تغيير فوري بعد دم أو دهون.' },
      { en: 'Reusing between patients transmits infection despite any rinsing.', ar: 'إعادة استخدام بين مرضى تنقل عدوى رغم شطف.' },
      { en: 'Contamination is invisible long before sets look dirty.', ar: 'تلوث غير مرئي قبل أن تبدو أطقم متسخة.' },
    ],
  },
  // quiz-NV-L18-016 — Skills Mastery
  'q-L18-016-01': {
    vignette: { en: 'A noisy inspiratory sound accompanies fading speech and drowsiness.', ar: 'صوت شهيق صاخب يرافق كلاماً يتلاشى ونعاساً متزايداً.' },
    optionRationales: [
      { en: 'Full sentences indicate a currently patent, protected airway.', ar: 'جمل كاملة تدل مجرى هواء مفتوحاً محمياً حالياً.' },
      { en: 'Correct — stridor, lost speech and falling consciousness signal critical obstruction.', ar: 'صحيح — صرير وفقد كلام ووعي هابط تنذر انسداداً حرجاً.' },
      { en: 'Mild nasal congestion rarely threatens the whole airway.', ar: 'احتقان أنف خفيف نادراً يهدد مجرى هواء كاملاً.' },
      { en: 'A dry cough alone does not indicate obstruction.', ar: 'سعال جاف وحده لا يدل انسداد مجرى.' },
    ],
  },
  'q-L18-016-02': {
    vignette: { en: 'A trauma patient with neck pain cannot maintain an airway.', ar: 'مريض صدمة بألم رقبة لا يحافظ مجرى هواء.' },
    optionRationales: [
      { en: 'Head tilt moves a potentially unstable cervical spine.', ar: 'إمالة رأس تحرك عموداً عنقياً غير مستقر محتملاً.' },
      { en: 'Correct — jaw thrust with in-line immobilisation opens airway without neck movement.', ar: 'صحيح — دفع فك مع تثبيت خطي يفتح مجرى دون حركة رقبة.' },
      { en: 'Hyperextension risks spinal cord injury in unstable fractures.', ar: 'فرط تمديد يخاطر إصابة حبل شوكي بكسور غير مستقرة.' },
      { en: 'Turning the head twists an injured cervical spine.', ar: 'تدوير رأس يلوي عموداً عنقياً مصاباً خطيراً.' },
    ],
  },
  'q-L18-016-03': {
    vignette: { en: 'An unconscious patient has no gag reflex after collapse.', ar: 'مريض فاقد وعي بلا منعكس بلعومي بعد انهيار.' },
    optionRationales: [
      { en: 'Intact gag reflex triggers vomiting and aspiration around device.', ar: 'منعكس بلعومي سليم يحفز قيئاً وشفطاً حول جهاز.' },
      { en: 'Coughing patients protect airways and reject oral devices.', ar: 'مرضى سعال يحمون مجاري ويرفضون أجهزة فموية.' },
      { en: 'Correct — unconscious patients without gag reflex tolerate oropharyngeal airways appropriately.', ar: 'صحيح — فاقدو وعي بلا منعكس بلعومي يتحملون مجاري فموية بلعومية مناسباً.' },
      { en: 'Talking proves airway patency without an oral adjunct.', ar: 'كلام يثبت انفتاح مجرى دون مساعد فموي.' },
    ],
  },
  'q-L18-016-04': {
    vignette: { en: 'Secretions tempt a nurse toward prolonged blind suction passes.', ar: 'إفرازات تغري ممرضة بمرور شفط أعمى مطول.' },
    optionRationales: [
      { en: 'Correct — suction causes hypoxia, mucosal trauma and vagal bradycardia.', ar: 'صحيح — شفط يسبب نقص أكسجين وصدمة مخاطية وبطء قلب مبهمي.' },
      { en: 'Discomfort is minor beside oxygen and cardiac effects.', ar: 'انزعاج بسيط بجانب تأثيرات أكسجين وقلب خطيرة.' },
      { en: 'Machine damage is not the patient safety concern.', ar: 'ضرر آلة ليس قلق سلامة مريض رئيسياً.' },
      { en: 'Time matters less than physiological harm caused meanwhile.', ar: 'وقت يهم أقل من ضرر فسيولوجي مسبب في هذه الأثناء.' },
    ],
  },
  'q-L18-016-05': {
    vignette: { en: 'Controlled oxygen is prescribed for a hypercapnia-risk patient.', ar: 'أكسجين متحكم يوصف لمريض خطر فرط كربون.' },
    optionRationales: [
      { en: 'Walking patients usually prefer lighter nasal cannula devices.', ar: 'مرضى مشي يفضلون عادة قنيات أنف أخف.' },
      { en: 'Highest concentration needs reservoir masks, not Venturi precision.', ar: 'أعلى تركيز يحتاج أقنعة خزان، لا دقة فنتوري.' },
      { en: 'Correct — Venturi entrainment delivers a precise fixed inspired oxygen fraction.', ar: 'صحيح — سحب فنتوري يوصل كسر أكسجين مستنشق ثابتاً دقيقاً.' },
      { en: 'Mask dislike does not determine device physiological suitability.', ar: 'كره قناع لا يحدد ملاءمة جهاز فسيولوجية.' },
    ],
  },
  'q-L18-016-06': {
    vignette: { en: 'A nurse titrates oxygen for an acutely unwell adult.', ar: 'ممرضة تعاير أكسجيناً لبالغ مريض حاداً.' },
    optionRationales: [
      { en: 'Chasing perfect saturation causes unnecessary hyperoxia and harm.', ar: 'مطاردة تشبع كامل تسبب فرط أكسجين وضرراً غير لازم.' },
      { en: 'Maximum device output ignores prescribed target range safety.', ar: 'أقصى إخراج جهاز يتجاهل سلامة نطاق هدف موصوف.' },
      { en: 'That low range leaves most adults dangerously hypoxaemic.', ar: 'ذلك نطاق منخفض يترك معظم بالغين ناقصي أكسجين بخطر.' },
      { en: 'Correct — the standard adult target avoids hypoxaemia and hyperoxia both.', ar: 'صحيح — هدف بالغ قياسي يتجنب نقص وفرط أكسجين معاً.' },
    ],
  },
  'q-L18-016-07': {
    vignette: { en: 'A COPD patient grows confused and drowsy on high-flow oxygen.', ar: 'مريض انسداد رئوي يزداد ارتباكاً ونعاساً على أكسجين عالي تدفق.' },
    optionRationales: [
      { en: 'More oxygen worsens carbon dioxide retention and narcosis.', ar: 'أكسجين أكثر يزيد احتباس ثاني أكسيد كربون وتخديراً.' },
      { en: 'Abrupt cessation causes dangerous rebound hypoxaemia without monitoring.', ar: 'إيقاف مفاجئ يسبب نقص أكسجين ارتدادياً خطيراً دون مراقبة.' },
      { en: 'New drowsiness is a warning, never expected background.', ar: 'نعاس جديد تحذير، لا خلفية متوقعة أبداً.' },
      { en: 'Correct — reduce to prescribed target range and escalate possible hypercapnia.', ar: 'صحيح — خفض لنطاق هدف موصوف وصعّد فرط كربون محتملاً.' },
    ],
  },
  'q-L18-016-08': {
    vignette: { en: 'Thick secretions accumulate during prolonged high-flow oxygen therapy.', ar: 'إفرازات سميكة تتراكم أثناء علاج أكسجين عالي تدفق مطول.' },
    optionRationales: [
      { en: 'Humidification adds water vapour, not oxygen concentration itself.', ar: 'ترطيب يضيف بخار ماء، لا تركيز أكسجين نفسه.' },
      { en: 'Cost is irrelevant to airway mucosal protection needs.', ar: 'تكلفة لا علاقة لها باحتياجات حماية مخاطية مجرى.' },
      { en: 'Cooling gas is not the therapeutic purpose here.', ar: 'تبريد غاز ليس غرضاً علاجياً هنا إطلاقاً.' },
      { en: 'Correct — moisture prevents mucosal drying, damage and retained thick secretions.', ar: 'صحيح — رطوبة تمنع جفاف مخاطية وضرراً وإفرازات سميكة محتبسة.' },
    ],
  },
  'q-L18-016-09': {
    vignette: { en: 'Severe obstruction persists despite maximum mask oxygen delivery.', ar: 'انسداد شديد يستمر رغم أقصى توصيل أكسجين قناع.' },
    optionRationales: [
      { en: 'More flow cannot pass a mechanically obstructed airway.', ar: 'تدفق أكثر لا يعبر مجرى مسدوداً ميكانيكياً.' },
      { en: 'Nasal cannula delivers less oxygen through same obstruction.', ar: 'قنية أنف توصل أكسجين أقل عبر انسداد نفسه.' },
      { en: 'Correct — escalate for definitive airway because delivery, not supply, fails.', ar: 'صحيح — صعّد لمجرى نهائي لأن توصيلاً، لا إمداداً، يفشل.' },
      { en: 'Waiting for gases delays relieving a lethal obstruction.', ar: 'انتظار غازات يؤخر تخفيف انسداد قاتل خطير.' },
    ],
  },
  'q-L18-016-10': {
    vignette: { en: 'A patient applies petroleum jelly around oxygen mask nostrils.', ar: 'مريض يضع فازلين حول فتحات قناع أكسجين.' },
    optionRationales: [
      { en: 'Upright secured cylinders prevent falling and valve damage.', ar: 'أسطوانات قائمة مؤمنة تمنع سقوطاً وضرر صمام.' },
      { en: 'Documenting device and flow supports safe oxygen titration.', ar: 'توثيق جهاز وتدفق يدعم معايرة أكسجين آمنة.' },
      { en: 'Correct — petroleum products near oxygen create serious fire risk.', ar: 'صحيح — منتجات نفطية قرب أكسجين تخلق خطر حريق خطيراً.' },
      { en: 'Flame-free areas are essential oxygen safety practice always.', ar: 'مناطق بلا لهب ممارسة سلامة أكسجين أساسية دائماً.' },
    ],
  },
  'q-L18-016-11': {
    vignette: { en: 'A patient with wired jaw still has gag reflex.', ar: 'مريض بفك مربوط ما زال لديه منعكس بلعومي.' },
    optionRationales: [
      { en: 'Correct — nasal route is tolerated with gag reflex and avoids wired jaw.', ar: 'صحيح — طريق أنف يُتحمل مع منعكس بلعومي ويتجنب فكاً مربوطاً.' },
      { en: 'Absent gag reflex suits an oropharyngeal airway instead.', ar: 'منعكس غائب يناسب مجرى فموياً بلعومياً بدلاً.' },
      { en: 'Deep unconsciousness usually removes gag protection for oral devices.', ar: 'فقد وعي عميق يزيل عادة حماية بلعومية لأجهزة فموية.' },
      { en: 'Facial fractures may contraindicate nasal airway insertion entirely.', ar: 'كسور وجه قد تمنع إدخال مجرى أنفي تماماً.' },
    ],
  },
  'q-L18-016-12': {
    vignette: { en: 'Breathing sounds worse immediately after airway adjunct insertion.', ar: 'أصوات تنفس تسوء فوراً بعد إدخال مساعد مجرى.' },
    optionRationales: [
      { en: 'Documentation without reassessment misses malpositioned device obstruction.', ar: 'توثيق دون إعادة تقييم يفقد انسداد جهاز منحرف.' },
      { en: 'Routine timed removal ignores ongoing airway need assessment.', ar: 'إزالة موقوتة روتينية تتجاهل تقييم حاجة مجرى مستمرة.' },
      { en: 'Leaving alone risks unnoticed obstruction and hypoxia deterioration.', ar: 'ترك وحيداً يخاطر انسداداً غير ملحوظ وتدهور نقص أكسجين.' },
      { en: 'Correct — reassess breathing, saturation, consciousness and device position immediately.', ar: 'صحيح — أعد تقييم تنفس وتشبع ووعي ووضع جهاز فوراً.' },
    ],
  },
  // quiz-NV-L18-017 — Skills Mastery
  'q-L18-017-01': {
    vignette: { en: 'A well-looking patient arrives with no infection history recorded.', ar: 'مريض يبدو بخير يصل بلا تاريخ عدوى مسجل.' },
    optionRationales: [
      { en: 'Unknown carriers transmit before any infection is known.', ar: 'حاملون مجهولون ينقلون قبل معرفة أي عدوى.' },
      { en: 'Fever absence does not exclude infectious carriage states.', ar: 'غياب حمى لا يستبعد حالات حمل معدية.' },
      { en: 'Isolation status does not define universal precaution scope.', ar: 'وضع عزل لا يحدد نطاق احتياطات عالمية.' },
      { en: 'Correct — every patient may carry agents, so precautions are universal.', ar: 'صحيح — كل مريض قد يحمل عوامل، لذا احتياطات عالمية.' },
    ],
  },
  'q-L18-017-02': {
    vignette: { en: 'A coughing patient awaits sputum results for possible tuberculosis.', ar: 'مريض سعال ينتظر نتائج بلغم لسل محتمل.' },
    optionRationales: [
      { en: 'Influenza spreads mainly by droplets, requiring droplet precautions.', ar: 'إنفلونزا تنتشر قطرات أساساً، تتطلب احتياطات قطرات.' },
      { en: 'MRSA wound infection spreads by contact, not airborne nuclei.', ar: 'عدوى جرح مقاومة تنتشر تلامساً، لا نوى هوائية.' },
      { en: 'Correct — pulmonary tuberculosis spreads through airborne droplet nuclei requiring respirators.', ar: 'صحيح — سل رئوي ينتشر نوى قطرات هوائية تتطلب كمامات تنفس.' },
      { en: 'Clostridioides diarrhoea spreads by contact with persistent spores.', ar: 'إسهال مطثية ينتشر تلامساً بأبواغ مستمرة مقاومة.' },
    ],
  },
  'q-L18-017-03': {
    vignette: { en: 'Hands are visibly soiled after caring for infectious diarrhoea.', ar: 'أيد متسخة ظاهراً بعد رعاية إسهال معد.' },
    optionRationales: [
      { en: 'Clean-looking hands before procedures suit alcohol rub well.', ar: 'أيد نظيفة مظهراً قبل إجراءات تناسب فرك كحول جيداً.' },
      { en: 'Correct — soap and water removes soil and alcohol-resistant spores physically.', ar: 'صحيح — صابون وماء يزيلان وسخاً وأبواغاً مقاومة كحول فيزيائياً.' },
      { en: 'Room entry alone does not mandate soap washing.', ar: 'دخول غرفة وحده لا يفرض غسل صابون.' },
      { en: 'Clean hands after gloves usually suit alcohol rub.', ar: 'أيد نظيفة بعد قفازات تناسب عادة فرك كحول.' },
    ],
  },
  'q-L18-017-04': {
    vignette: { en: 'A nurse finishes care wearing gloves, gown, mask and eyewear.', ar: 'ممرضة تنهي رعاية مرتدية قفازات ورداء وقناعاً ونظارة.' },
    optionRationales: [
      { en: 'Removing mask first exposes face to contaminated gloves.', ar: 'إزالة قناع أولاً تعرض وجهاً لقفازات ملوثة.' },
      { en: 'Eyewear removal early risks splashes from contaminated hands.', ar: 'إزالة نظارة مبكراً تخاطر رذاذاً من أيد ملوثة.' },
      { en: 'Correct — most contaminated gloves and gown come off first.', ar: 'صحيح — قفازات ورداء أكثر تلوثاً يخلعان أولاً.' },
      { en: 'Hand hygiene follows removal; gloves block effective washing.', ar: 'نظافة يد تتبع خلعاً؛ قفازات تمنع غسلاً فعالاً.' },
    ],
  },
  'q-L18-017-05': {
    vignette: { en: 'A tired nurse adjusts glasses with a used glove.', ar: 'ممرضة متعبة تعدل نظارة بقفاز مستخدم.' },
    optionRationales: [
      { en: 'Hygiene before gloving protects patients and staff both.', ar: 'نظافة قبل قفازات تحمي مرضى وطاقماً معاً.' },
      { en: 'Wearing a gown correctly is protective equipment practice.', ar: 'ارتداء رداء صحيحاً ممارسة معدات حماية سليمة.' },
      { en: 'Correct — doffing errors and face touching cause self-contamination most often.', ar: 'صحيح — أخطاء خلع ولمس وجه تسبب تلوثاً ذاتياً غالباً.' },
      { en: 'Sharps containers prevent needlestick injuries when used properly.', ar: 'حاويات حادة تمنع إصابات وخز عند استخدام صحيح.' },
    ],
  },
  'q-L18-017-06': {
    vignette: { en: 'A used needle pricks a nurse during disposal moments ago.', ar: 'إبرة مستخدمة توخز ممرضة أثناء تخلص قبل لحظات.' },
    optionRationales: [
      { en: 'Paperwork before washing delays time-critical exposure assessment badly.', ar: 'أوراق قبل غسل تؤخر تقييم تعرض حساس وقتاً بشدة.' },
      { en: 'Correct — wash, report immediately and follow exposure protocol for prophylaxis assessment.', ar: 'صحيح — اغسل وأبلغ فوراً واتبع بروتوكول تعرض لتقييم وقاية.' },
      { en: 'Bleach and squeezing damage tissue without reducing risk.', ar: 'مبيض وعصر يضران نسيجاً دون تقليل خطر.' },
      { en: 'Waiting for symptoms misses prophylaxis window entirely meanwhile.', ar: 'انتظار أعراض يفقد نافذة وقاية تماماً في هذه الأثناء.' },
    ],
  },
  'q-L18-017-07': {
    vignette: { en: 'Sharps are approaching the marked line on a container.', ar: 'حادة تقترب خطاً معلماً على حاوية تخلص.' },
    optionRationales: [
      { en: 'Correct — replace at the fill line before overfilling causes injuries.', ar: 'صحيح — استبدل عند خط امتلاء قبل إصابات فرط امتلاء.' },
      { en: 'Overflowing containers force hands toward exposed sharp points.', ar: 'حاويات فائضة تجبر أيدياً نحو نقاط حادة مكشوفة.' },
      { en: 'Monthly timing ignores actual fill rate and risk.', ar: 'توقيت شهري يتجاهل معدل امتلاء وخطراً فعليين.' },
      { en: 'Protruding needles mean injury risk already became unacceptable.', ar: 'إبر بارزة تعني خطر إصابة أصبح غير مقبول.' },
    ],
  },
  'q-L18-017-08': {
    vignette: { en: 'Shared equipment is wiped, but personal devices remain untouched.', ar: 'معدات مشتركة تُمسح، لكن أجهزة شخصية تبقى دون لمس.' },
    optionRationales: [
      { en: 'Bed frames are routinely included in cleaning checklists.', ar: 'إطارات أسرّة مشمولة روتينياً قوائم تنظيف معتمدة.' },
      { en: 'Floors belong to scheduled environmental cleaning programmes generally.', ar: 'أرضيات تنتمي برامج تنظيف بيئي مجدولة عموماً.' },
      { en: 'Correct — phones, keyboards and stethoscopes are touched constantly and skipped often.', ar: 'صحيح — هواتف ولوحات وسماعات تُلمس باستمرار وتُتخطى غالباً.' },
      { en: 'Curtains follow laundry schedules rather than between-patient wiping.', ar: 'ستائر تتبع جداول غسيل بدل مسح بين مرضى.' },
    ],
  },
  'q-L18-017-09': {
    vignette: { en: 'A suspected tuberculosis patient must transfer through busy corridors.', ar: 'مريض سل مشتبه يجب نقله عبر ممرات مزدحمة.' },
    optionRationales: [
      { en: 'Correct — mask the patient, respirator for staff, negative-pressure destination room.', ar: 'صحيح — قناع لمريض وكمامة تنفس لطاقم وغرفة ضغط سلبي وجهة.' },
      { en: 'Staff surgical mask alone lacks airborne source control.', ar: 'قناع جراحي طاقم وحده يفتقد تحكم مصدر هوائي.' },
      { en: 'Open windows do not replace respiratory protection measures.', ar: 'نوافذ مفتوحة لا تستبدل إجراءات حماية تنفسية لازمة.' },
      { en: 'Delaying all care harms patient without improving safety.', ar: 'تأجيل كل رعاية يضر مريضاً دون تحسين سلامة.' },
    ],
  },
  'q-L18-017-10': {
    vignette: { en: 'Gloves stay on between two consecutive patient contacts.', ar: 'قفازات تبقى بين ملامستي مرضى متتاليتين مباشرة.' },
    optionRationales: [
      { en: 'Cost never justifies cross-infection between vulnerable patients anyway.', ar: 'تكلفة لا تبرر عدوى متقاطعة بين مرضى ضعفاء.' },
      { en: 'Correct — gloves carry organisms between patients and never replace hand hygiene.', ar: 'صحيح — قفازات تحمل كائنات بين مرضى ولا تستبدل نظافة يد.' },
      { en: 'Changing gloves is quicker than treating hospital infection.', ar: 'تغيير قفازات أسرع من علاج عدوى مستشفى.' },
      { en: 'Colour change is irrelevant to microbial transfer risk.', ar: 'تغير لون لا علاقة له بخطر انتقال ميكروبي.' },
    ],
  },
  'q-L18-017-11': {
    vignette: { en: 'Explosive diarrhoea tests positive for Clostridioides difficile infection.', ar: 'إسهال متفجر يختبر إيجابياً لعدوى مطثية صعبة.' },
    optionRationales: [
      { en: 'Airborne precautions miss spore contact transmission route entirely.', ar: 'احتياطات هوائية تفقد طريق انتقال أبواغ تلامسياً تماماً.' },
      { en: 'Standard precautions alone are insufficient for spore diarrhoea.', ar: 'احتياطات قياسية وحدها غير كافية لإسهال أبواغ.' },
      { en: 'Droplet precautions target respiratory spread, not environmental spores.', ar: 'احتياطات قطرات تستهدف انتشاراً تنفسياً، لا أبواغاً بيئية.' },
      { en: 'Correct — contact precautions, soap-and-water hygiene and dedicated equipment control spores.', ar: 'صحيح — احتياطات تلامس ونظافة صابون وماء ومعدات مخصصة تتحكم أبواغاً.' },
    ],
  },
  'q-L18-017-12': {
    vignette: { en: 'Infectious dressings are mixed into general ward waste bags.', ar: 'ضمادات معدية تختلط أكياس نفايات جناح عامة.' },
    optionRationales: [
      { en: 'Segregation protects people downstream, not paperwork alone ever.', ar: 'فصل يحمي أناساً لاحقين، لا أوراقاً وحدها أبداً.' },
      { en: 'Correct — mixed waste endangers handlers, environment and increases disposal cost.', ar: 'صحيح — نفايات مختلطة تعرض معالجين وبيئة وتزيد تكلفة تخلص.' },
      { en: 'Protective equipment remains necessary regardless of waste segregation.', ar: 'معدات حماية تبقى لازمة بغض نظر عن فصل نفايات.' },
      { en: 'Cleaning still removes environmental contamination from surfaces separately.', ar: 'تنظيف ما زال يزيل تلوثاً بيئياً من أسطح منفصلاً.' },
    ],
  },
  // quiz-NV-L18-018 — Skills Mastery
  'q-L18-018-01': {
    vignette: { en: 'A postoperative patient needs moving from bed to chair.', ar: 'مريض بعد عملية يحتاج نقلاً من سرير لكرسي.' },
    optionRationales: [
      { en: 'Weight alone ignores cooperation, lines and environment hazards.', ar: 'وزن وحده يتجاهل تعاوناً وخطوطاً ومخاطر بيئة.' },
      { en: 'Staff preference never overrides safe moving assessment findings.', ar: 'تفضيل طاقم لا يتجاوز نتائج تقييم نقل آمن.' },
      { en: 'Correct — weight bearing, cooperation, attachments, weight and environment determine assistance level.', ar: 'صحيح — تحمل وزن وتعاون وملحقات ووزن وبيئة تحدد مستوى مساعدة.' },
      { en: 'Visiting hours have no bearing on transfer safety.', ar: 'ساعات زيارة لا علاقة لها بسلامة نقل.' },
    ],
  },
  'q-L18-018-02': {
    vignette: { en: 'A nurse prepares to assist a heavy patient standing.', ar: 'ممرضة تستعد مساعدة مريض ثقيل على وقوف.' },
    optionRationales: [
      { en: 'Correct — load close, hips and knees bent, no twisting protects spine.', ar: 'صحيح — حمل قريب ووركان وركب منحنية وبلا التواء يحمي عموداً.' },
      { en: 'Twisting under load is a major lumbar injury mechanism.', ar: 'التواء تحت حمل آلية إصابة قطنية رئيسية خطيرة.' },
      { en: 'Arm-length loads multiply force through the lower back.', ar: 'أحمال طول ذراع تضاعف قوة عبر أسفل ظهر.' },
      { en: 'Speed adds momentum and uncontrolled spinal loading forces.', ar: 'سرعة تضيف زخماً وقوى تحميل عمود غير متحكمة.' },
    ],
  },
  'q-L18-018-03': {
    vignette: { en: 'A dependent adult cannot bear weight through either leg.', ar: 'بالغ معتمد لا يتحمل وزناً عبر أي ساق.' },
    optionRationales: [
      { en: 'Manual lifting dependent adults risks staff and patient injury.', ar: 'رفع يدوي لبالغين معتمدين يخاطر إصابة طاقم ومريض.' },
      { en: 'Strength does not make an unsafe lift safe.', ar: 'قوة لا تجعل رفعاً غير آمن آمناً.' },
      { en: 'Correct — hoist, correct sling and adequate staff make transfer safe.', ar: 'صحيح — رافعة وحمالة صحيحة وطاقم كاف يجعل نقلاً آمناً.' },
      { en: 'Floor sliding causes friction injury, indignity and contamination.', ar: 'انزلاق أرضية يسبب إصابة احتكاك وإهانة وتلوثاً.' },
    ],
  },
  'q-L18-018-04': {
    vignette: { en: 'An unsteady patient stands with a belt around the waist.', ar: 'مريض غير ثابت يقف بحزام حول خصر.' },
    optionRationales: [
      { en: 'Gait belts are assistance aids, never patient restraints.', ar: 'أحزمة مشي وسائل مساعدة، لا قيود مرضى أبداً.' },
      { en: 'Correct — the belt gives a safe hold without pulling arms or clothing.', ar: 'صحيح — حزام يعطي مسكة آمنة دون سحب أذرع أو ملابس.' },
      { en: 'Lifting by belt injures ribs, skin and staff backs.', ar: 'رفع بحزام يصيب أضلاعاً وجلداً وظهور طاقم.' },
      { en: 'Securing to chairs is restraint requiring separate justification.', ar: 'تثبيت لكراس قيد يتطلب تبريراً منفصلاً قانونياً.' },
    ],
  },
  'q-L18-018-05': {
    vignette: { en: 'A stroke patient walks with one noticeably weaker leg.', ar: 'مريض سكتة يمشي بساق أضعف ملحوظاً واحدة.' },
    optionRationales: [
      { en: 'Standing in front blocks progress and invites pulling.', ar: 'وقوف أمام يمنع تقدماً ويدعو سحباً خطيراً.' },
      { en: 'Holding gowns gives no control if knees buckle.', ar: 'مسك أردية لا يعطي تحكماً إذا انثنت ركب.' },
      { en: 'Strong side support misses where falls actually happen.', ar: 'دعم جانب قوي يفقد حيث تحدث سقوطات فعلاً.' },
      { en: 'Correct — weaker side and slightly behind with gait belt guards falls.', ar: 'صحيح — جانب أضعف وخلف قليلاً بحزام مشي يحرس سقوطاً.' },
    ],
  },
  'q-L18-018-06': {
    vignette: { en: 'Ward falls cluster around unanswered night call bells repeatedly.', ar: 'سقوطات جناح تتجمع حول أجراس نداء ليلية غير مجابة مراراً.' },
    optionRationales: [
      { en: 'Sleeping patients rarely fall without attempting to rise.', ar: 'مرضى نائمون نادراً يسقطون دون محاولة نهوض.' },
      { en: 'Correct — toileting journeys, often unassisted, drive most inpatient falls.', ar: 'صحيح — رحلات مرحاض، غالباً بلا مساعدة، تقود معظم سقوطات داخليين.' },
      { en: 'Supervised physiotherapy is comparatively controlled and planned activity.', ar: 'علاج طبيعي مشرف نشاط متحكم مخطط نسبياً.' },
      { en: 'Visitors often assist rather than cause most falls.', ar: 'زوار يساعدون غالباً بدلاً من تسبب معظم سقوطات.' },
    ],
  },
  'q-L18-018-07': {
    vignette: { en: 'Drains and lines cross the bed before a turn.', ar: 'مصارف وخطوط تعبر سريراً قبل تقليب مريض.' },
    optionRationales: [
      { en: 'Taut lines dislodge, bleed and interrupt therapy suddenly.', ar: 'خطوط مشدودة تنزاح وتنزف وتقطع علاجاً فجأة.' },
      { en: 'Correct — untangle and support lines before and during every turn.', ar: 'صحيح — فك تشابك وادعم خطوطاً قبل وأثناء كل تقليب.' },
      { en: 'Disconnecting everything breaks sterility and stops essential treatment.', ar: 'فصل كل شيء يكسر تعقيماً ويوقف علاجاً أساسياً.' },
      { en: 'Clamping all drains causes retention, pain and leakage.', ar: 'مشبك كل مصارف يسبب احتباساً وألماً وتسرباً.' },
    ],
  },
  'q-L18-018-08': {
    vignette: { en: 'An immobile malnourished older patient cannot shift position independently.', ar: 'مريض مسن ساكن سيئ تغذية لا يغير وضعاً مستقلاً.' },
    optionRationales: [
      { en: 'Young mobile wrist fractures carry comparatively low pressure risk.', ar: 'كسور معصم شابة متحركة تحمل خطر ضغط منخفضاً نسبياً.' },
      { en: 'Correct — immobility, age, malnutrition and poor perfusion combine dangerously.', ar: 'صحيح — سكون وعمر وسوء تغذية وضعف تروية تجتمع بخطر.' },
      { en: 'Sprained ankles rarely prevent regular position changes overall.', ar: 'كواحل ملتوية نادراً تمنع تغييرات وضع منتظمة عموماً.' },
      { en: 'Day surgery patients mobilise quickly after brief immobility.', ar: 'مرضى جراحة يوم يتحركون بسرعة بعد سكون قصير.' },
    ],
  },
  'q-L18-018-09': {
    vignette: { en: 'A hoist sling hangs loosely around a small patient.', ar: 'حمالة رافعة تتدلى مرتخية حول مريض صغير.' },
    optionRationales: [
      { en: 'Extra care cannot compensate for a slipping sling.', ar: 'عناية إضافية لا تعوض حمالة منزلقة خطيرة.' },
      { en: 'Speed increases swinging and fall-from-height injury risk.', ar: 'سرعة تزيد تأرجحاً وخطر إصابة سقوط ارتفاع.' },
      { en: 'Bedsheets are untested, slippery and tear under load.', ar: 'ملاءات غير مختبرة زلقة وتمزق تحت حمل.' },
      { en: 'Correct — stop and obtain correct sling size before any lifting.', ar: 'صحيح — توقف واحصل مقاس حمالة صحيحاً قبل أي رفع.' },
    ],
  },
  'q-L18-018-10': {
    vignette: { en: 'A hoist transfer exposes a patient before watching strangers.', ar: 'نقل رافعة يكشف مريضاً أمام غرباء مراقبين.' },
    optionRationales: [
      { en: 'Unexplained speed frightens patients and strips control away.', ar: 'سرعة بلا شرح تخيف مرضى وتنزع تحكماً.' },
      { en: 'Correct — explain steps, keep covered and ask permission before touching.', ar: 'صحيح — اشرح خطوات وأبق مغطى واطلب إذناً قبل لمس.' },
      { en: 'Discussing across rooms breaches privacy and dignity badly.', ar: 'نقاش عبر غرف ينتهك خصوصية وكرامة بشدة.' },
      { en: 'Open doors expose transfers to corridor audiences unnecessarily.', ar: 'أبواب مفتوحة تعرض نقلات لجمهور ممر بلا ضرورة.' },
    ],
  },
  'q-L18-018-11': {
    vignette: { en: 'A mobilising patient stays in bed because staffing feels easier.', ar: 'مريض متحرك يبقى سريراً لأن طاقماً يبدو أسهل.' },
    optionRationales: [
      { en: 'Laundry is trivial beside preventable clinical complications developing.', ar: 'غسيل تافه بجانب مضاعفات سريرية قابلة منع متطورة.' },
      { en: 'Visiting hours do not change with bed rest.', ar: 'ساعات زيارة لا تتغير مع راحة سرير.' },
      { en: 'Food costs are not the clinical harm here.', ar: 'تكاليف طعام ليست ضرراً سريرياً هنا.' },
      { en: 'Correct — deconditioning, pressure injury, constipation and thrombosis follow unnecessary bed rest.', ar: 'صحيح — ضعف تكييف وإصابة ضغط وإمساك وخثار تتبع راحة سرير غير لازمة.' },
    ],
  },
  'q-L18-018-12': {
    vignette: { en: 'Two staff attach a hoist sling beside a bed.', ar: 'موظفان يصلان حمالة رافعة بجانب سرير.' },
    optionRationales: [
      { en: 'Correct — agree plan, count aloud and confirm attachments and brakes first.', ar: 'صحيح — اتفق خطة وعد بصوت وأكد ملحقات ومكابح أولاً.' },
      { en: 'Immediate lifting risks unsecured sling loops detaching suddenly.', ar: 'رفع فوري يخاطر حلقات حمالة غير مؤمنة تنفصل فجأة.' },
      { en: 'Holding frames pulls patients into unsafe postures suddenly.', ar: 'مسك إطارات يسحب مرضى أوضاعاً غير آمنة فجأة.' },
      { en: 'Released brakes let beds roll during hoist transfer.', ar: 'مكابح محررة تسمح أسرّة بالتدحرج أثناء نقل رافعة.' },
    ],
  },
  // quiz-NV-L18-019 — Integrated Reasoning
  'q-L18-019-01': {
    vignette: { en: 'Observation charts show estimated breathing rates copied forward repeatedly.', ar: 'مخططات ملاحظة تظهر معدلات تنفس مقدرة منسوخة مراراً.' },
    optionRationales: [
      { en: 'Temperature changes later and less sensitively in deterioration.', ar: 'حرارة تتغير لاحقاً وبحساسية أقل في تدهور.' },
      { en: 'Saturation can stay normal while breathing work rises.', ar: 'تشبع قد يبقى طبيعياً بينما عمل تنفس يرتفع.' },
      { en: 'Correct — respiratory rate rises early yet is most often estimated or omitted.', ar: 'صحيح — معدل تنفس يرتفع مبكراً لكنه يقدر أو يهمل غالباً.' },
      { en: 'Pain scores do not track physiological deterioration sensitively.', ar: 'درجات ألم لا تتبع تدهوراً فسيولوجياً بحساسية.' },
    ],
  },
  'q-L18-019-02': {
    vignette: { en: 'A daughter insists her father is simply not himself.', ar: 'ابنة تصر والدها ليس نفسه ببساطة.' },
    optionRationales: [
      { en: 'Dismissive reassurance misses deterioration families notice first often.', ar: 'طمأنة رافضة تفقد تدهوراً تلاحظه أسر أولاً غالباً.' },
      { en: 'Removing family silences valuable baseline change information entirely.', ar: 'إبعاد أسرة يسكت معلومات تغيير أساس قيمة تماماً.' },
      { en: 'Waiting for rounds wastes early warning family provided.', ar: 'انتظار جولات يهدر إنذاراً مبكراً قدمته أسرة.' },
      { en: 'Correct — take concern seriously with full assessment including observations.', ar: 'صحيح — خذ قلقاً بجدية بتقييم كامل شامل ملاحظات.' },
    ],
  },
  'q-L18-019-03': {
    vignette: { en: 'A collapsed patient arrives with noisy obstructed breathing sounds.', ar: 'مريض منهار يصل بأصوات تنفس مسدودة صاخبة.' },
    optionRationales: [
      { en: 'Exposure comes after airway, breathing and circulation threats.', ar: 'كشف يأتي بعد تهديدات مجرى وتنفس ودورة.' },
      { en: 'Pain relief follows life-threatening airway problems being addressed.', ar: 'تسكين ألم يتبع معالجة مشاكل مجرى مهددة حياة.' },
      { en: 'Blood pressure belongs to circulation, after airway assessment.', ar: 'ضغط دم ينتمي دورة، بعد تقييم مجرى.' },
      { en: 'Correct — airway first, protecting cervical spine when indicated.', ar: 'صحيح — مجرى هواء أولاً، حماية عمود عنقي عند مؤشر.' },
    ],
  },
  'q-L18-019-04': {
    vignette: { en: 'Cold mottled knees accompany delayed capillary refill findings today.', ar: 'ركب باردة مرقطة ترافق نتائج امتلاء شعيري متأخر اليوم.' },
    optionRationales: [
      { en: 'Warm hands with brisk refill indicate good perfusion.', ar: 'أيد دافئة وامتلاء سريع تدل تروية جيدة.' },
      { en: 'Correct — cool mottling with delayed refill signals poor peripheral perfusion.', ar: 'صحيح — برودة وترقط وامتلاء متأخر تنذر ضعف تروية طرفية.' },
      { en: 'Bounding pulses suggest strong, not failing, peripheral flow.', ar: 'نبضات قافزة توحي تدفقاً طرفياً قوياً لا فاشلاً.' },
      { en: 'Flushed cheeks argue against peripheral vasoconstriction shock signs.', ar: 'خدود متوردة تجادل ضد علامات صدمة تضيق أوعية طرفية.' },
    ],
  },
  'q-L18-019-05': {
    vignette: { en: 'A nurse prepares to phone about a deteriorating patient.', ar: 'ممرضة تستعد اتصالاً عن مريض متدهور.' },
    optionRationales: [
      { en: 'Mood description gives responders nothing actionable for decisions.', ar: 'وصف مزاج لا يعطي مستجيبين شيئاً قابلاً عمل لقرارات.' },
      { en: 'Correct — identify, state concern, observations, trend, actions and need clearly.', ar: 'صحيح — عرّف واعرض قلقاً وملاحظات واتجاهاً وإجراءات وحاجة بوضوح.' },
      { en: 'Casual timing requests understate urgency and delay review.', ar: 'طلبات توقيت عابرة تقلل إلحاحاً وتؤخر مراجعة.' },
      { en: 'Numbers alone lack trend, context and clear request.', ar: 'أرقام وحدها تفتقد اتجاهاً وسياقاً وطلباً واضحاً.' },
    ],
  },
  'q-L18-019-06': {
    vignette: { en: 'A dismissive reply arrives while deterioration clearly continues worsening.', ar: 'رد رافض يصل بينما تدهور يستمر سوءاً بوضوح.' },
    optionRationales: [
      { en: 'Correct — escalate again to next level with updated findings.', ar: 'صحيح — صعّد مجدداً لمستوى تال بنتائج محدثة.' },
      { en: 'Accepting dismissal abandons a deteriorating patient without review.', ar: 'قبول رفض يهجر مريضاً متدهوراً دون مراجعة.' },
      { en: 'An hour delay may lose the treatment window.', ar: 'تأخير ساعة قد يفقد نافذة علاج حاسمة.' },
      { en: 'Stopping observations blinds everyone to further deterioration trends.', ar: 'إيقاف ملاحظات يعمي الجميع عن اتجاهات تدهور أخرى.' },
    ],
  },
  'q-L18-019-07': {
    vignette: { en: 'A comfort-focused cancer patient becomes hypotensive and sleepy.', ar: 'مريض سرطان تركيز راحة يصبح منخفض ضغط ونعسان.' },
    optionRationales: [
      { en: 'Intensive transfer contradicts the documented comfort-focused agreed plan.', ar: 'نقل عناية يناقض خطة راحة موثقة متفقاً عليها.' },
      { en: 'Correct — follow agreed plan, relieve symptoms and escalate within it.', ar: 'صحيح — اتبع خطة متفقاً وخفف أعراضاً وصعّد داخلها.' },
      { en: 'Aggressive fluids may burden dying patients without benefit.', ar: 'سوائل عدوانية قد تثقل مرضى يحتضرون دون فائدة.' },
      { en: 'Comfort care is active and still requires documentation.', ar: 'رعاية راحة نشطة وما زالت تتطلب توثيقاً.' },
    ],
  },
  'q-L18-019-08': {
    vignette: { en: 'Medical review is delayed for a severely breathless patient.', ar: 'مراجعة طبية تتأخر لمريض ضيق نفس شديداً.' },
    optionRationales: [
      { en: 'Lying flat worsens breathlessness and reduces lung expansion.', ar: 'استلقاء مسطحاً يزيد ضيق نفس ويقلل توسع رئة.' },
      { en: 'Leaving alone risks unnoticed respiratory arrest meanwhile unattended.', ar: 'ترك وحيداً يخاطر توقف تنفس غير ملحوظ بلا مراقبة.' },
      { en: 'Withholding oxygen prolongs hypoxia while awaiting review unnecessarily.', ar: 'حجب أكسجين يطيل نقصاً أثناء انتظار مراجعة بلا ضرورة.' },
      { en: 'Correct — sit upright, oxygen to target and monitor continuously meanwhile.', ar: 'صحيح — اجلس منتصباً وأكسجين لهدف وراقب باستمرار في هذه الأثناء.' },
    ],
  },
  'q-L18-019-09': {
    vignette: { en: 'A previously alert patient becomes newly confused this evening.', ar: 'مريض يقظ سابقاً يصبح مرتبكاً جديداً هذا مساء.' },
    optionRationales: [
      { en: 'Normal night sleep between observations is expected rest.', ar: 'نوم ليل طبيعي بين ملاحظات راحة متوقعة.' },
      { en: 'Correct — new confusion from baseline flags hypoxia, sepsis or neurological events.', ar: 'صحيح — ارتباك جديد عن أساس ينذر نقص أكسجين أو إنتاناً أو أحداثاً عصبية.' },
      { en: 'Post-physiotherapy tiredness alone rarely signals acute deterioration.', ar: 'تعب بعد علاج طبيعي وحده نادراً ينذر تدهوراً حاداً.' },
      { en: 'Requesting analgesia shows communication, not reduced consciousness.', ar: 'طلب تسكين يظهر تواصلاً، لا وعياً منخفضاً.' },
    ],
  },
  'q-L18-019-10': {
    vignette: { en: 'Urgent intravenous access is needed beyond nurse trained competence.', ar: 'وصول وريدي عاجل لازم يتجاوز كفاءة ممرضة مدربة.' },
    optionRationales: [
      { en: 'Untrained attempts harm patients and breach professional competence limits.', ar: 'محاولات غير مدربة تضر مرضى وتخرق حدود كفاءة مهنية.' },
      { en: 'Correct — summon trained colleague immediately while continuing other care.', ar: 'صحيح — استدع زميلاً مدرباً فوراً بينما تستمر رعاية أخرى.' },
      { en: 'Delaying all care abandons other urgent interventions meanwhile.', ar: 'تأجيل كل رعاية يهجر تدخلات عاجلة أخرى في هذه الأثناء.' },
      { en: 'Oral fluids cannot substitute urgent intravenous therapy access.', ar: 'سوائل فموية لا تستبدل وصول علاج وريدي عاجل.' },
    ],
  },
  'q-L18-019-11': {
    vignette: { en: 'Night team reconstructs deterioration from sparse scattered notes.', ar: 'فريق ليل يعيد بناء تدهور من ملاحظات متناثرة قليلة.' },
    optionRationales: [
      { en: 'Correct — serial timed observations, actions, informed people and responses show trajectory.', ar: 'صحيح — ملاحظات متسلسلة موقوتة وإجراءات ومبلغون واستجابات تظهر مساراً.' },
      { en: 'Vague summaries hide values, trend and response timing.', ar: 'ملخصات غامضة تخفي قيماً واتجاهاً وتوقيت استجابة.' },
      { en: 'End-of-shift summaries lose sequence and delay recognition.', ar: 'ملخصات نهاية وردية تفقد تسلسلاً وتؤخر تعرفاً.' },
      { en: 'Verbal reports vanish and cannot be audited later.', ar: 'تقارير شفوية تختفي ولا يمكن تدقيقها لاحقاً.' },
    ],
  },
  'q-L18-019-12': {
    vignette: { en: 'Oxygen and fluids were given an hour ago.', ar: 'أكسجين وسوائل أعطيا قبل ساعة مضت.' },
    optionRationales: [
      { en: 'Paperwork follows patient response, never drives reassessment purpose.', ar: 'أوراق تتبع استجابة مريض، لا تقود غرض إعادة تقييم.' },
      { en: 'Justifying past actions does not guide next decisions.', ar: 'تبرير إجراءات ماضية لا يوجه قرارات تالية.' },
      { en: 'Correct — response determines improvement or need for different escalation.', ar: 'صحيح — استجابة تحدد تحسناً أو حاجة تصعيد مختلف.' },
      { en: 'Reassessment often increases, not reduces, observation frequency needed.', ar: 'إعادة تقييم تزيد غالباً، لا تقلل، تكرار ملاحظة لازماً.' },
    ],
  },
};
