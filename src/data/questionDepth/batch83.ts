/**
 * Phase 83 question depth, batch 83 — quiz-NV-L10-005 (Contraception: Methods, Counselling and Informed Choice), quiz-NV-L10-006 (Infertility: Causes, Investigations and Supportive Care), quiz-NV-L10-007 (Physiological Changes of Pregnancy by Trimester), quiz-NV-L10-008 (Antenatal Assessment: History, Examination and Screening), quiz-NV-L10-009 (Antenatal Screening Tests and Foetal Surveillance), quiz-NV-L10-010 (Nutrition, Supplements and Health Promotion in Pregnancy).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH83_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L10-005 — Contraception: Methods, Counselling and Informed Choice
  'q-L10-005-01': {
    vignette: { en: 'A young woman asks which contraception also guards against infections.', ar: 'تسأل شابة أي وسيلة منع حمل تحمي أيضاً من العدوى المنقولة جنسياً.' },
    optionRationales: [
      { en: 'The combined pill prevents pregnancy hormonally but offers no infection barrier protection.', ar: 'الحبوب المركبة تمنع الحمل هرمونياً لكنها لا توفر حماية حاجزة من العدوى.' },
      { en: 'Correct — the male condom is a barrier that also blocks sexually transmitted infections.', ar: 'صحيح — الواقي الذكري حاجز يمنع أيضاً العدوى المنقولة جنسياً بين الشريكين.' },
      { en: 'The implant releases progestogen under skin without any barrier against infections.', ar: 'الغرسة تطلق بروجستوجين تحت الجلد دون أي حاجز ضد العدوى المنقولة.' },
      { en: 'An intrauterine system acts inside the uterus, leaving infection transmission unblocked.', ar: 'النظام داخل الرحم يعمل داخل الرحم ويترك انتقال العدوى دون منع.' },
    ],
  },
  'q-L10-005-02': {
    vignette: { en: 'A woman choosing long-acting contraception asks how long implants work.', ar: 'امرأة تختار وسيلة طويلة المفعول تسأل كم تدوم الغرسة تحت الجلد.' },
    optionRationales: [
      { en: 'Three months describes the contraceptive injection interval, not implant duration at all.', ar: 'ثلاثة أشهر تصف فترة حقنة منع الحمل لا مدة الغرسة إطلاقاً.' },
      { en: 'Three weeks is far shorter than any long-acting reversible method provides.', ar: 'ثلاثة أسابيع أقصر بكثير مما توفره أي وسيلة عكسية طويلة المفعول.' },
      { en: 'Correct — the progestogen implant is licensed to prevent pregnancy for about three years.', ar: 'صحيح — غرسة البروجستوجين مرخصة لمنع الحمل نحو ثلاث سنوات كاملة.' },
      { en: 'Thirty years exceeds implant life many times over and would leave her unprotected.', ar: 'ثلاثون سنة تتجاوز عمر الغرسة مرات كثيرة وتتركها دون حماية فعلية.' },
    ],
  },
  'q-L10-005-03': {
    vignette: { en: 'After unprotected sex last night, a woman seeks emergency contraception advice.', ar: 'بعد علاقة دون حماية الليلة الماضية تطلب امرأة نصيحة منع حمل طارئ.' },
    optionRationales: [
      { en: 'Waiting two weeks lets ovulation and implantation happen, so treatment fails.', ar: 'انتظار أسبوعين يتيح الإباضة والانغراس فيفشل العلاج الطارئ تماماً بعدها.' },
      { en: 'Timing to one cycle day ignores that ovulation timing varies between women.', ar: 'توقيت يوم واحد من الدورة يتجاهل اختلاف موعد الإباضة بين النساء.' },
      { en: 'Waiting for a period delays treatment beyond its useful window entirely.', ar: 'انتظار الدورة يؤخر العلاج خارج نافذته المفيدة تماماً ودون فائدة.' },
      { en: 'Correct — emergency contraception works best taken as early as possible after unprotected sex.', ar: 'صحيح — منع الحمل الطارئ يعمل أفضل عند أخذه مبكراً قدر الإمكان.' },
    ],
  },
  'q-L10-005-04': {
    vignette: { en: 'A woman wants the most effective emergency option available to her.', ar: 'تريد امرأة الخيار الطارئ الأكثر فعالية المتاح لها في العيادة اليوم.' },
    optionRationales: [
      { en: 'Correct — a copper intrauterine device is the most effective emergency contraception method available.', ar: 'صحيح — اللولب النحاسي داخل الرحم هو وسيلة منع الحمل الطارئ الأكثر فعالية.' },
      { en: 'Oral levonorgestrel helps, but it is less effective than the copper device.', ar: 'ليفونورجستريل الفموي يساعد لكنه أقل فعالية من اللولب النحاسي الطارئ.' },
      { en: 'A condom prevents future exposure; it cannot act after unprotected sex.', ar: 'الواقي يمنع التعرض مستقبلاً ولا يعمل بعد علاقة دون حماية سابقة.' },
      { en: 'Withdrawal after the event offers no emergency protection whatsoever for her.', ar: 'العزل بعد الحدث لا يقدم أي حماية طارئة لها إطلاقاً الآن.' },
    ],
  },
  'q-L10-005-05': {
    vignette: { en: 'Contraceptive history is reviewed before prescribing the combined pill today.', ar: 'تُراجع سوابق منع الحمل قبل وصف الحبوب المركبة لها اليوم بالعيادة.' },
    optionRationales: [
      { en: 'Mild acne often improves on combined pills and is no contraindication.', ar: 'حب الشباب الخفيف يتحسن غالباً مع الحبوب المركبة وليس مانعاً لاستخدامها.' },
      { en: 'Correct — previous venous thromboembolism forbids oestrogen because clotting risk rises further still.', ar: 'صحيح — جلطة وريدية سابقة تمنع الإستروجين لأن خطر التخثر يرتفع أكثر.' },
      { en: 'Irregular cycles may actually settle with combined hormonal contraception used correctly.', ar: 'الدورات غير المنتظمة قد تستقر فعلاً مع منع الحمل الهرموني المركب الصحيح.' },
      { en: 'Painful periods are an indication to consider, not a contraindication here.', ar: 'آلام الدورة سبب للنظر في الوسيلة لا مانع لاستخدامها هنا أبداً.' },
    ],
  },
  'q-L10-005-06': {
    vignette: { en: 'A pill user realises yesterday evening dose was completely forgotten.', ar: 'مستخدمة حبوب تدرك أن جرعة مساء أمس نُسيت تماماً دون قصد.' },
    optionRationales: [
      { en: 'Stopping the pack removes protection and invites pregnancy during that cycle.', ar: 'إيقاف الشريط يزيل الحماية ويدعو الحمل خلال تلك الدورة الشهرية نفسها.' },
      { en: 'Doubling every remaining dose adds side effects without restoring contraceptive cover.', ar: 'مضاعفة كل الجرعات الباقية تضيف آثاراً جانبية دون استعادة الحماية من الحمل.' },
      { en: 'Correct — take the missed pill when remembered and use condoms if substantially late.', ar: 'صحيح — خذي الحبة المنسية عند تذكرها واستخدمي الواقي إن تأخرت كثيراً.' },
      { en: 'Waiting a month leaves a long unprotected gap in contraceptive cover.', ar: 'انتظار شهر يترك فجوة طويلة دون حماية من الحمل غير المخطط له.' },
    ],
  },
  'q-L10-005-07': {
    vignette: { en: 'A woman books her next contraceptive injection appointment at reception.', ar: 'تحجز امرأة موعد حقنة منع الحمل التالية عند مكتب الاستقبال بالعيادة.' },
    optionRationales: [
      { en: 'Weekly injections are unnecessary and would expose her to excess hormone.', ar: 'الحقن الأسبوعية غير ضرورية وتعرضها لهرمون زائد دون أي فائدة إضافية.' },
      { en: 'Six-month gaps let hormone levels fall below contraceptive protection thresholds badly.', ar: 'فجوات ستة أشهر تخفض الهرمون دون حدود الحماية من الحمل بشكل خطير.' },
      { en: 'Yearly dosing is far beyond the licensed interval for depot injections.', ar: 'الجرعة السنوية تتجاوز بكثير الفترة المرخصة لحقن منع الحمل طويلة المفعول.' },
      { en: 'Correct — depot contraceptive injections are repeated about every twelve weeks for efficacy.', ar: 'صحيح — حقن منع الحمل طويلة المفعول تُكرر كل اثني عشر أسبوعاً تقريباً.' },
    ],
  },
  'q-L10-005-08': {
    vignette: { en: 'A woman worries emergency contraception might end an established pregnancy.', ar: 'تقلق امرأة أن منع الحمل الطارئ قد ينهي حملاً قائماً بالفعل.' },
    optionRationales: [
      { en: 'Correct — it mainly prevents or delays ovulation, so fertilisation never gets started.', ar: 'صحيح — يعمل أساساً بمنع الإباضة أو تأخيرها فلا يبدأ الإخصاب أصلاً.' },
      { en: 'It does not cause abortion or end an already established pregnancy.', ar: 'لا يسبب الإجهاض ولا ينهي حملاً قائماً بالفعل داخل الرحم إطلاقاً.' },
      { en: 'Killing sperm is not its mechanism; ovulation timing is the target.', ar: 'قتل الحيوانات المنوية ليس آليته بل توقيت الإباضة هو الهدف الأساسي.' },
      { en: 'Effects are temporary and fertility returns, unlike permanent sterilisation procedures offered surgically.', ar: 'التأثير مؤقت والخصوبة تعود بخلاف التعقيم الدائم الجراحي المقدم بالمستشفيات عادة.' },
    ],
  },
  'q-L10-005-09': {
    vignette: { en: 'Combined hormonal methods are screened against cardiovascular risk factors today.', ar: 'تُفحص الوسائل الهرمونية المركبة مقابل عوامل خطر القلب والأوعية اليوم بالعيادة.' },
    optionRationales: [
      { en: 'Teenagers can usually use combined methods safely after routine eligibility screening.', ar: 'المراهقات يستطعن عادة استخدام الوسائل المركبة بأمان بعد فحص الأهلية الروتيني.' },
      { en: 'Correct — smokers over thirty-five face sharply higher stroke and clotting risks with oestrogen.', ar: 'صحيح — المدخنات فوق الخامسة والثلاثين يواجهن خطر سكتة وتخثر أعلى بكثير.' },
      { en: 'Athletic activity alone does not forbid combined hormonal contraception in healthy women.', ar: 'النشاط الرياضي وحده لا يمنع منع الحمل الهرموني المركب لدى النساء الأصحاء.' },
      { en: 'Vegetarian diet has no bearing on combined hormonal method eligibility whatsoever.', ar: 'الحمية النباتية لا علاقة لها بأهلية الوسيلة الهرمونية المركبة إطلاقاً أبداً.' },
    ],
  },
  'q-L10-005-10': {
    vignette: { en: 'Sudden one-sided calf pain and swelling develop in a pill user.', ar: 'ألم وتورم مفاجئان في ساق واحدة يظهران لدى مستخدمة حبوب مركبة.' },
    optionRationales: [
      { en: 'Reassurance risks missing a deep vein thrombosis that can embolise fatally.', ar: 'الطمأنة تخاطر بفوات جلطة وريدية عميقة قد تنتقل قاتلة إلى الرئة.' },
      { en: 'Exercise advice delays assessment and may worsen pain without excluding thrombosis.', ar: 'نصيحة التمرين تؤخر التقييم وقد تفاقم الألم دون استبعاد الجلطة الوريدية.' },
      { en: 'Correct — escalate urgently for suspected deep vein thrombosis assessment and imaging today.', ar: 'صحيح — صعّد عاجلاً لتقييم جلطة وريدية عميقة مشتبه بها وتصويرها اليوم.' },
      { en: 'Ignoring classic thrombosis symptoms in an oestrogen user is unsafe practice.', ar: 'تجاهل أعراض جلطة كلاسيكية لدى مستخدمة إستروجين ممارسة غير آمنة مهنياً.' },
    ],
  },
  'q-L10-005-11': {
    vignette: { en: 'A teenager quietly requests contraception without her parents knowing anything.', ar: 'مراهقة تطلب بهدوء وسيلة منع حمل دون علم والديها بأي شيء.' },
    optionRationales: [
      { en: 'Informing parents breaches confidentiality and deters her from seeking safe care.', ar: 'إخبار الوالدين ينتهك السرية ويردعها عن طلب رعاية آمنة مستقبلاً تماماً.' },
      { en: 'Refusal leaves her exposed to pregnancy and infection risks without support.', ar: 'الرفض يتركها معرضة لخطر الحمل والعدوى دون أي دعم مهني مناسب.' },
      { en: 'Delaying care simply prolongs unprotected exposure while trust erodes away quickly.', ar: 'تأخير الرعاية يطيل التعرض دون حماية بينما تتآكل الثقة بسرعة كبيرة.' },
      { en: 'Correct — respect confidentiality, assess competence and provide counselling with safeguarding awareness throughout.', ar: 'صحيح — احترم السرية وقيّم الكفاءة وقدم المشورة مع وعي بالحماية دائماً.' },
    ],
  },
  'q-L10-005-12': {
    vignette: { en: 'Condom teaching is checked by asking the client to explain usage.', ar: 'يُفحص تعليم الواقي بسؤال العميلة شرح طريقة الاستخدام الصحيحة بنفسها بوضوح.' },
    optionRationales: [
      { en: 'Correct — a new condom every time prevents breakage, leakage and infection transmission.', ar: 'صحيح — واقٍ جديد كل مرة يمنع التمزق والتسرب وانتقال العدوى بين الشريكين.' },
      { en: 'Reusing condoms greatly raises breakage and infection risk for both partners.', ar: 'إعادة استخدام الواقي ترفع كثيراً خطر التمزق والعدوى لكلا الشريكين معاً.' },
      { en: 'Oil-based lubricant weakens latex and makes condom breakage much more likely.', ar: 'المزلق الزيتي يضعف اللاتكس ويجعل تمزق الواقي أكثر احتمالاً بكثير جداً.' },
      { en: 'Heat storage degrades latex, so condoms should stay cool and dry.', ar: 'التخزين الحار يتلف اللاتكس لذا يحفظ الواقي بارداً وجافاً دائماً بأمان.' },
    ],
  },
  // quiz-NV-L10-006 — Infertility: Causes, Investigations and Supportive Care
  'q-L10-006-01': {
    vignette: { en: 'A couple asks when difficulty conceiving becomes formally called infertility.', ar: 'يسأل زوجان متى تسمى صعوبة الحمل رسمياً عقماً يحتاج تقييماً طبياً.' },
    optionRationales: [
      { en: 'One month is far too soon; most couples need longer than that.', ar: 'شهر واحد مبكر جداً فمعظم الأزواج يحتاجون وقتاً أطول من ذلك.' },
      { en: 'Waiting five years delays investigations that should start much earlier instead.', ar: 'انتظار خمس سنوات يؤخر فحوصات يجب أن تبدأ أبكر بكثير من ذلك.' },
      { en: 'Correct — twelve months of regular unprotected sex without conception defines infertility clinically.', ar: 'صحيح — اثنا عشر شهراً من علاقة منتظمة دون حمل تعرّف العقم سريرياً.' },
      { en: 'One week without conception is entirely normal for fertile couples trying.', ar: 'أسبوع واحد دون حمل طبيعي تماماً للأزواج الخصبين المحاولين الإنجاب معاً.' },
    ],
  },
  'q-L10-006-02': {
    vignette: { en: 'Ovulation needs confirming during initial fertility investigations for this couple.', ar: 'تحتاج الإباضة تأكيداً أثناء فحوصات الخصوبة الأولية لهذا الزوجين بالعيادة المتخصصة.' },
    optionRationales: [
      { en: 'Chest imaging shows lungs and heart, nothing about ovarian ovulation events.', ar: 'تصوير الصدر يظهر الرئتين والقلب ولا شيء عن إباضة المبيض أبداً.' },
      { en: 'An electrocardiogram records cardiac electrical activity, not progesterone rise after ovulation.', ar: 'تخطيط القلب يسجل نشاط القلب الكهربائي لا ارتفاع البروجسترون بعد الإباضة.' },
      { en: 'Spirometry measures airflow in airways and says nothing about ovulation occurring.', ar: 'قياس التنفس يقيس تدفق الهواء بالمجاري ولا يقول شيئاً عن الإباضة.' },
      { en: 'Correct — mid-luteal progesterone rises after ovulation, confirming an egg was released recently.', ar: 'صحيح — بروجسترون منتصف الطور الأصفري يرتفع بعد الإباضة مؤكداً إطلاق بويضة.' },
    ],
  },
  'q-L10-006-03': {
    vignette: { en: 'Semen analysis instructions are explained to the male partner today.', ar: 'تُشرح تعليمات تحليل السائل المنوي للشريك الذكر اليوم قبل جمع العينة.' },
    optionRationales: [
      { en: 'Correct — a few days of abstinence standardises sperm count and motility measurements reliably.', ar: 'صحيح — أيام قليلة من الامتناع توحّد قياسات عدد الحيوانات المنوية وحركتها.' },
      { en: 'No abstinence lowers sample volume and makes results hard to interpret.', ar: 'عدم الامتناع يخفض حجم العينة ويصعّب تفسير النتائج بدقة سريرية موثوقة.' },
      { en: 'Fasting is irrelevant; semen parameters do not require an empty stomach.', ar: 'الصيام غير ذي صلة فمعايير السائل المنوي لا تتطلب معدة فارغة.' },
      { en: 'Exercise beforehand does not standardise or improve the semen sample quality.', ar: 'التمرين قبلها لا يوحد جودة عينة السائل المنوي ولا يحسنها إطلاقاً.' },
    ],
  },
  'q-L10-006-04': {
    vignette: { en: 'Preconception supplements are discussed with a woman planning pregnancy soon.', ar: 'تُناقش مكملات ما قبل الحمل مع امرأة تخطط للحمل قريباً جداً.' },
    optionRationales: [
      { en: 'Folic acid does not prevent diabetes in mother or baby either.', ar: 'حمض الفوليك لا يمنع السكري لدى الأم أو الطفل إطلاقاً أبداً.' },
      { en: 'Correct — folic acid before conception prevents neural tube defects like spina bifida.', ar: 'صحيح — حمض الفوليك قبل الحمل يمنع عيوب الأنبوب العصبي كالصلب المشقوق.' },
      { en: 'Asthma prevention is not an established benefit of preconception folic acid.', ar: 'منع الربو ليس فائدة مثبتة لحمض الفوليك قبل الحمل لدى النساء.' },
      { en: 'Gout relates to urate crystals, unrelated to folate supplementation before pregnancy.', ar: 'النقرس يرتبط ببلورات اليورات ولا علاقة له بمكمل الفولات قبل الحمل.' },
    ],
  },
  'q-L10-006-05': {
    vignette: { en: 'Tubal patency must be checked after a previous pelvic infection history.', ar: 'يجب فحص سالكية الأنابيب بعد سوابق عدوى حوض سابقة لدى هذه المرأة.' },
    optionRationales: [
      { en: 'A bone scan images skeleton and cannot show fallopian tube openness.', ar: 'مسح العظام يصور الهيكل العظمي ولا يظهر انفتاح قناتي فالوب أبداً.' },
      { en: 'Head imaging examines brain structures, entirely unrelated to tubal patency assessment.', ar: 'تصوير الرأس يفحص بنى الدماغ ولا علاقة له بتقييم سالكية الأنابيب.' },
      { en: 'Correct — hysterosalpingography passes dye through cervix outlining uterus and tubes for patency.', ar: 'صحيح — تصوير الرحم والأنابيب يمرر صبغة عبر العنق مظهراً الرحم والأنابيب.' },
      { en: 'Urine culture detects urinary infection, not whether tubes are open.', ar: 'مزرعة البول تكشف عدوى بولية لا ما إذا كانت الأنابيب مفتوحة.' },
    ],
  },
  'q-L10-006-06': {
    vignette: { en: 'Letrozole is prescribed for a woman with anovulatory polycystic ovaries.', ar: 'يوصف ليتروزول لامرأة لديها تكيس مبايض دون إباضة منتظمة شهرية طبيعية.' },
    optionRationales: [
      { en: 'Letrozole has no antimicrobial action and treats no infection in women.', ar: 'ليتروزول بلا فعل مضاد للميكروبات ولا يعالج أي عدوى لدى النساء.' },
      { en: 'Blood pressure lowering is not its purpose in fertility treatment plans.', ar: 'خفض ضغط الدم ليس غرضه في خطط علاج الخصوبة لدى النساء.' },
      { en: 'Preventing miscarriage is not the established role of letrozole therapy here.', ar: 'منع الإجهاض ليس الدور المثبت لعلاج ليتروزول هنا في الخصوبة النسائية.' },
      { en: 'Correct — letrozole stimulates follicular growth and induces ovulation in anovulatory women effectively.', ar: 'صحيح — ليتروزول يحفز نمو الجريبات ويحدث الإباضة لدى النساء دون إباضة.' },
    ],
  },
  'q-L10-006-07': {
    vignette: { en: 'Male factor findings are reviewed for surgically correctable causes today.', ar: 'تُراجع نتائج عامل الذكر بحثاً عن أسباب قابلة للإصلاح الجراحي اليوم.' },
    optionRationales: [
      { en: 'Correct — varicocele repair can improve semen quality in selected men with infertility.', ar: 'صحيح — إصلاح دوالي الخصية قد يحسن جودة السائل المنوي لدى رجال مختارين.' },
      { en: 'Poor motility alone has no single surgical correction available to offer.', ar: 'ضعف الحركة وحده بلا إصلاح جراحي واحد متاح لتقديمه للمريض عادة.' },
      { en: 'Age cannot be reversed surgically, however much couples might wish otherwise.', ar: 'العمر لا يمكن عكسه جراحياً مهما تمنى الأزواج غير ذلك كثيراً.' },
      { en: 'Smoking needs cessation support, not an operation on the testes themselves.', ar: 'التدخين يحتاج دعم إقلاع لا عملية على الخصيتين نفسهما إطلاقاً أبداً.' },
    ],
  },
  'q-L10-006-08': {
    vignette: { en: 'Lifestyle advice is given to both partners at the fertility clinic.', ar: 'تُعطى نصائح نمط الحياة لكلا الشريكين في عيادة الخصوبة المتخصصة اليوم.' },
    optionRationales: [
      { en: 'More alcohol worsens sperm quality and ovulatory function in both partners.', ar: 'كحول أكثر يفاقم جودة الحيوانات المنوية ووظيفة الإباضة لدى كلا الشريكين.' },
      { en: 'Correct — stopping smoking and limiting alcohol improves fertility in both partners together.', ar: 'صحيح — إيقاف التدخين وتقليل الكحول يحسن الخصوبة لدى كلا الشريكين معاً.' },
      { en: 'Sleep deprivation harms hormones and general health without aiding conception chances.', ar: 'حرمان النوم يضر الهرمونات والصحة العامة دون مساعدة فرص الحمل إطلاقاً.' },
      { en: 'Heavy caffeine intake is discouraged rather than recommended during fertility treatment.', ar: 'تناول الكافيين الثقيل غير مشجع بل ينصح بتقليله أثناء علاج الخصوبة.' },
    ],
  },
  'q-L10-006-09': {
    vignette: { en: 'Severe male factor infertility leads to discussion of laboratory fertilisation options.', ar: 'عقم عامل ذكر شديد يقود لنقاش خيارات إخصاب مخبرية متقدمة متاحة.' },
    optionRationales: [
      { en: 'Removing the uterus would end any chance of carrying a pregnancy.', ar: 'إزالة الرحم تنهي أي فرصة لحمل جنين مستقبلاً لدى هذه المرأة.' },
      { en: 'Stopping ovulation defeats the purpose of assisted conception treatment entirely here.', ar: 'إيقاف الإباضة يهزم غرض علاج الإخصاب المساعد تماماً هنا دون فائدة.' },
      { en: 'Correct — intracytoplasmic sperm injection places one selected sperm directly inside the egg.', ar: 'صحيح — حقن الحيوان المنوي داخل السيتوبلازم يضع حيواناً مختاراً داخل البويضة.' },
      { en: 'Condoms prevent conception, the opposite of what this couple is seeking.', ar: 'الواقي يمنع الحمل وهو عكس ما يسعى إليه هذا الزوجان تماماً.' },
    ],
  },
  'q-L10-006-10': {
    vignette: { en: 'Investigations return normal, leaving this couple with unexplained infertility distress.', ar: 'الفحوصات تعود طبيعية تاركة هذا الزوجين بضيق عقم غير مفسر طبياً.' },
    optionRationales: [
      { en: 'Promising success is dishonest; no treatment can guarantee a baby ever.', ar: 'وعد النجاح غير صادق فلا علاج يضمن طفلاً أبداً لأي زوجين.' },
      { en: 'Stopping all discussion abandons them without options or emotional support offered.', ar: 'إيقاف كل نقاش يتركهما دون خيارات أو دعم عاطفي مقدم لهما.' },
      { en: 'Blaming the woman is unjust; unexplained infertility involves both partners equally.', ar: 'لوم المرأة ظالم فالعقم غير المفسر يخص كلا الشريكين بالتساوي تماماً.' },
      { en: 'Correct — explain options and emotional impact honestly, supporting shared decisions without false promises.', ar: 'صحيح — اشرح الخيارات والأثر العاطفي بصدق ودعم قرارات مشتركة دون وعود زائفة.' },
    ],
  },
  'q-L10-006-11': {
    vignette: { en: 'Bloating and pelvic pain develop during clomiphene ovulation induction treatment.', ar: 'انتفاخ وألم حوض يظهران أثناء علاج كلوميفين لتحفيز الإباضة لدى المرأة.' },
    optionRationales: [
      { en: 'Correct — assess for ovarian hyperstimulation and report promptly before fluid shifts worsen dangerously.', ar: 'صحيح — قيّم فرط تنبيه المبيض وأبلغ فوراً قبل تفاقم تحولات السوائل خطيراً.' },
      { en: 'Ignoring possible hyperstimulation risks ascites, clots and severe illness developing unnoticed.', ar: 'تجاهل فرط تنبيه محتمل يخاطر باستسقاء وجلطات ومرض شديد يتطور دون ملاحظة.' },
      { en: 'Doubling stimulation medicine would intensify hyperstimulation and endanger her further still.', ar: 'مضاعفة دواء التنبيه تكثف فرط التنبيه وتعرضها لخطر أكبر بكثير جداً.' },
      { en: 'Fasting does nothing for ovarian enlargement or capillary leak physiology here.', ar: 'الصيام لا يفعل شيئاً لتضخم المبيض أو فيزيولوجيا تسرب الشعيرات هنا.' },
    ],
  },
  'q-L10-006-12': {
    vignette: { en: 'Supportive infertility practice is demonstrated during a joint clinic consultation.', ar: 'تُظهر ممارسة داعمة للعقم أثناء استشارة عيادة مشتركة لكلا الشريكين معاً.' },
    optionRationales: [
      { en: 'Speaking only to the woman excludes her partner and implies blame.', ar: 'الكلام للمرأة فقط يقصي شريكها ويوحي باللوم عليها وحدها ظلماً كبيراً.' },
      { en: 'Correct — involving both partners recognises infertility affects the couple, not one person.', ar: 'صحيح — إشراك كلا الشريكين يعترف أن العقم يؤثر الزوجين لا شخصاً واحداً.' },
      { en: 'Promising a baby creates false hope no clinician can honestly guarantee.', ar: 'وعد طفل يخلق أملاً زائفاً لا يستطيع طبيب ضمانه بصدق أبداً.' },
      { en: 'Avoiding questions leaves fears unspoken and decisions poorly informed for both.', ar: 'تجنب الأسئلة يترك مخاوف غير منطوقة وقرارات ضعيفة المعلومات لكليهما معاً.' },
    ],
  },
  // quiz-NV-L10-007 — Physiological Changes of Pregnancy by Trimester
  'q-L10-007-01': {
    vignette: { en: 'Early pregnancy hormones are reviewed at the first antenatal teaching session.', ar: 'تُراجع هرمونات الحمل المبكر في جلسة تعليم ما قبل الولادة الأولى.' },
    optionRationales: [
      { en: 'Insulin regulates glucose and does not sustain the corpus luteum directly.', ar: 'الإنسولين ينظم الغلوكوز ولا يدعم الجسم الأصفر مباشرة في الحمل المبكر.' },
      { en: 'Prolactin prepares milk production later, not early corpus luteum maintenance either.', ar: 'البرولاكتين يجهز إنتاج الحليب لاحقاً لا صيانة الجسم الأصفر المبكرة إطلاقاً.' },
      { en: 'Oxytocin drives contractions and milk ejection, not early luteal support functions.', ar: 'الأوكسيتوسين يقود الانقباضات وقذف الحليب لا دعم الجسم الأصفر المبكر أبداً.' },
      { en: 'Correct — human chorionic gonadotropin maintains the corpus luteum and its progesterone output.', ar: 'صحيح — موجهة الغدد التناسلية المشيمائية تصون الجسم الأصفر وإنتاجه البروجسترون المبكر.' },
    ],
  },
  'q-L10-007-02': {
    vignette: { en: 'A first-time mother asks when she should feel the baby move.', ar: 'أم لأول مرة تسأل متى يجب أن تشعر بحركة طفلها داخلها.' },
    optionRationales: [
      { en: 'Correct — quickening is usually first felt around eighteen to twenty weeks in first pregnancies.', ar: 'صحيح — الحركة الأولى تُشعر عادة حول الأسبوعين الثامن عشر والعشرين بالحمل الأول.' },
      { en: 'Four weeks is far too early; the embryo is barely implanted then.', ar: 'أربعة أسابيع مبكر جداً فالجنين بالكاد منغرس حينها داخل الرحم الصغير.' },
      { en: 'Movements are felt long before term, not only at forty weeks.', ar: 'الحركات تُشعر قبل الأوان بكثير لا عند أربعين أسبوعاً فقط أبداً.' },
      { en: 'Two weeks precedes implantation completion, so no movement can be felt.', ar: 'أسبوعان يسبقان اكتمال الانغراس فلا حركة يمكن الشعور بها إطلاقاً حينها.' },
    ],
  },
  'q-L10-007-03': {
    vignette: { en: 'Cardiovascular adaptation of pregnancy is explained during midwifery teaching rounds today.', ar: 'يُشرح تكيف القلب والأوعية بالحمل أثناء جولات تعليم القبالة اليوم بالمستشفى.' },
    optionRationales: [
      { en: 'Five per cent greatly underestimates the circulatory expansion pregnancy demands physiologically.', ar: 'خمسة بالمئة تقلل كثيراً توسع الدورة الذي يتطلبه الحمل فيزيولوجياً طبيعياً.' },
      { en: 'Correct — blood volume rises roughly forty to fifty per cent to perfuse placenta.', ar: 'صحيح — حجم الدم يرتفع نحو أربعين إلى خمسين بالمئة لتروية المشيمة.' },
      { en: 'Doubling blood volume would overload the heart beyond normal adaptation limits.', ar: 'مضاعفة حجم الدم تثقل القلب فوق حدود التكيف الطبيعي للحمل بكثير.' },
      { en: 'Two per cent is negligible compared with real pregnancy plasma expansion.', ar: 'اثنان بالمئة ضئيل مقارنة بتوسع بلازما الحمل الحقيقي الكبير التدريجي المستمر.' },
    ],
  },
  'q-L10-007-04': {
    vignette: { en: 'A pregnant woman feels faint lying flat during an ultrasound scan.', ar: 'امرأة حامل تشعر بإغماء مستلقية مسطحة أثناء فحص الموجات فوق الصوتية.' },
    optionRationales: [
      { en: 'Staying flat keeps the uterus compressing the vena cava and worsens faintness.', ar: 'البقاء مسطحة يبقي الرحم ضاغطاً الوريد الأجوف ويفاقم الإغماء لديها أكثر.' },
      { en: 'Sitting bent forward does not reliably relieve caval compression by uterus.', ar: 'الجلوس منحنية للأمام لا يخفف بموثوقية ضغط الرحم على الوريد الأجوف.' },
      { en: 'Correct — left lateral positioning shifts uterus off vena cava, restoring venous return.', ar: 'صحيح — وضعية جانبية يسرى تزح الرحم عن الوريد الأجوف مستعيدة العود الوريدي.' },
      { en: 'Standing still pools blood in legs and may deepen hypotension further.', ar: 'الوقوف ساكنة يجمع الدم بالساقين وقد يعمق انخفاض الضغط أكثر لديها.' },
    ],
  },
  'q-L10-007-05': {
    vignette: { en: 'A mildly low haemoglobin in pregnancy is explained to the woman.', ar: 'يُشرح هيموغلوبين منخفض قليلاً بالحمل للمرأة أثناء زيارة متابعة الحمل الروتينية.' },
    optionRationales: [
      { en: 'Blood loss causes true anaemia, not the physiological dilution of pregnancy.', ar: 'فقدان الدم يسبب فقر دم حقيقياً لا التخفيف الفيزيولوجي الطبيعي للحمل.' },
      { en: 'Iron deficiency can coexist, but physiological anaemia is dilutional in origin.', ar: 'نقص الحديد قد يرافق لكن فقر الدم الفيزيولوجي تخفيفي المنشأ أساساً.' },
      { en: 'Marrow failure is pathological and unrelated to normal pregnancy blood changes.', ar: 'فشل النقي مرضي ولا علاقة له بتغيرات دم الحمل الطبيعية إطلاقاً.' },
      { en: 'Correct — plasma expands more than red cell mass, diluting haemoglobin concentration physiologically.', ar: 'صحيح — البلازما تتوسع أكثر من كتلة الكريات الحمر مخففة تركيز الهيموغلوبين فيزيولوجياً.' },
    ],
  },
  'q-L10-007-06': {
    vignette: { en: 'Irregular tightening sensations worry a woman in late pregnancy today.', ar: 'أحاسيس شد غير منتظمة تقلق امرأة في أواخر الحمل اليوم بالعيادة.' },
    optionRationales: [
      { en: 'Correct — Braxton Hicks are irregular practice contractions without cervical change or labour.', ar: 'صحيح — انقباضات براكستون هيكس تدريبية غير منتظمة دون تغير عنقي أو مخاض.' },
      { en: 'True labour contractions become regular, stronger and dilate the cervix progressively.', ar: 'انقباضات المخاض الحقيقي تصبح منتظمة أقوى وتوسع عنق الرحم تدريجياً باستمرار.' },
      { en: 'Abruption causes painful bleeding and a tense uterus, not painless tightening.', ar: 'انفصال المشيمة يسبب نزيفاً مؤلماً ورحماً متوتراً لا شداً غير مؤلم.' },
      { en: 'Infection presents with fever and tenderness rather than irregular painless tightenings.', ar: 'العدوى تظهر بحمى وإيلام بدل شد غير منتظم غير مؤلم عادة.' },
    ],
  },
  'q-L10-007-07': {
    vignette: { en: 'Early pregnancy symptoms are sorted into normal and warning categories.', ar: 'تُفرز أعراض الحمل المبكر إلى فئات طبيعية وتحذيرية أثناء التعليم الصحي.' },
    optionRationales: [
      { en: 'Blood in urine suggests infection or stones and needs assessment promptly.', ar: 'دم بالبول يشير عدوى أو حصوات ويحتاج تقييماً فورياً دون تأخير.' },
      { en: 'Correct — urinary frequency is normal as the enlarging uterus presses the bladder.', ar: 'صحيح — تكرار البول طبيعي إذ يضغط الرحم المتضخم على المثانة مباشرة.' },
      { en: 'Severe headache with visual change warns of pre-eclampsia needing urgent review.', ar: 'صداع شديد بتغير بصري يحذر من مقدمات الارتعاج محتاجاً مراجعة عاجلة.' },
      { en: 'Reduced fetal movement later in pregnancy always requires urgent fetal assessment.', ar: 'انخفاض حركة الجنين لاحقاً بالحمل يتطلب دائماً تقييماً جنينياً عاجلاً فورياً.' },
    ],
  },
  'q-L10-007-08': {
    vignette: { en: 'Cardiac output changes across trimesters are charted for student nurses.', ar: 'تُرسم تغيرات النتاج القلبي عبر أثلاث الحمل لطالبات التمريض بالمحاضرة اليوم.' },
    optionRationales: [
      { en: 'The first week shows minimal change; adaptation builds over months instead.', ar: 'الأسبوع الأول يظهر تغيراً ضئيلاً والتكيف يبنى عبر أشهر بدلاً من ذلك.' },
      { en: 'Labour raises output further, but the pregnancy peak precedes labour itself.', ar: 'المخاض يرفع النتاج أكثر لكن ذروة الحمل تسبق المخاض نفسه زمنياً.' },
      { en: 'Correct — cardiac output rises through pregnancy and peaks during the third trimester period.', ar: 'صحيح — النتاج القلبي يرتفع عبر الحمل ويبلغ ذروته بالثلث الثالث منه.' },
      { en: 'Postpartum output falls toward baseline rather than peaking after birth normally.', ar: 'نتاج ما بعد الولادة ينخفض نحو الأساس بدل بلوغ ذروة بعد الولادة.' },
    ],
  },
  'q-L10-007-09': {
    vignette: { en: 'Why pregnancy is prothrombotic is discussed on the antenatal ward round.', ar: 'يُناقش لماذا الحمل مؤهب للتخثر في جولة جناح ما قبل الولادة.' },
    optionRationales: [
      { en: 'Fibrinogen actually rises in pregnancy, favouring clot formation rather than preventing.', ar: 'الفيبرينوجين يرتفع فعلاً بالحمل مفضلاً تشكل الجلطة بدل منعها إطلاقاً أبداً.' },
      { en: 'Anaemia does not explain the hypercoagulable state of normal pregnancy physiology.', ar: 'فقر الدم لا يفسر حالة فرط التخثر بفيزيولوجيا الحمل الطبيعية إطلاقاً.' },
      { en: 'Platelet count changes little; clotting factors drive the thrombotic tendency mainly.', ar: 'عدد الصفائح يتغير قليلاً وعوامل التخثر تقود ميل التخثر أساساً بالحمل.' },
      { en: 'Correct — rising clotting factors with reduced fibrinolysis make pregnancy a prothrombotic state.', ar: 'صحيح — ارتفاع عوامل التخثر بانخفاض انحلال الفيبرين يجعل الحمل مؤهباً للتخثر.' },
    ],
  },
  'q-L10-007-10': {
    vignette: { en: 'Breathlessness at rest with chest pain strikes late in pregnancy.', ar: 'ضيق نفس بالراحة مع ألم صدر يضرب أواخر الحمل فجأة اليوم.' },
    optionRationales: [
      { en: 'Correct — escalate urgently; pulmonary embolism and cardiac causes must be excluded immediately.', ar: 'صحيح — صعّد عاجلاً فالانصمام الرئوي والأسباب القلبية يجب استبعادها فوراً الآن.' },
      { en: 'Reassurance could miss a life-threatening embolism in a prothrombotic pregnant woman.', ar: 'الطمأنة قد تفوت انصماماً مهدداً للحياة لدى حامل مؤهبة للتخثر كثيراً.' },
      { en: 'Rest alone does not diagnose or treat possible pulmonary embolism safely.', ar: 'الراحة وحدها لا تشخص أو تعالج انصماماً رئوياً محتملاً بأمان كافٍ.' },
      { en: 'Ignoring chest pain with breathlessness in pregnancy is dangerous negligent practice.', ar: 'تجاهل ألم صدر بضيق نفس بالحمل ممارسة إهمال خطيرة غير مقبولة.' },
    ],
  },
  'q-L10-007-11': {
    vignette: { en: 'Fetal movements have clearly reduced since yesterday evening at home.', ar: 'حركات الجنين انخفضت بوضوح منذ مساء أمس في المنزل لدى الأم.' },
    optionRationales: [
      { en: 'Reassurance without assessment risks missing fetal compromise that precedes stillbirth sometimes.', ar: 'طمأنة دون تقييم تخاطر بفوات ضائقة جنينية تسبق ولادة ميتة أحياناً للأسف.' },
      { en: 'Correct — arrange urgent assessment of fetal wellbeing the same day she reports.', ar: 'صحيح — رتب تقييماً عاجلاً لسلامة الجنين بنفس يوم إبلاغها عن الانخفاض.' },
      { en: 'Waiting a week could allow a compromised fetus to deteriorate fatally.', ar: 'انتظار أسبوع قد يتيح جنيناً مضطرباً يتدهور قاتلاً دون أي تدخل.' },
      { en: 'Exercise does not assess fetal wellbeing and delays proper monitoring dangerously.', ar: 'التمرين لا يقيم سلامة الجنين ويؤخر المراقبة الصحيحة بشكل خطير جداً.' },
    ],
  },
  'q-L10-007-12': {
    vignette: { en: 'Constipation from progesterone slowing the gut troubles this pregnant woman.', ar: 'إمساك من إبطاء البروجسترون للأمعاء يزعج هذه المرأة الحامل كثيراً يومياً.' },
    optionRationales: [
      { en: 'Daily laxatives are not first-line teaching for simple pregnancy constipation management.', ar: 'الملينات اليومية ليست تعليم خط أول لتدبير إمساك حمل بسيط عادة.' },
      { en: 'Restricting fluids hardens stool and worsens constipation in pregnancy further still.', ar: 'تقييد السوائل يصلب البراز ويفاقم إمساك الحمل أكثر بكثير جداً لديها.' },
      { en: 'Correct — fibre, fluids and gentle activity keep bowels moving safely in pregnancy.', ar: 'صحيح — ألياف وسوائل ونشاط لطيف تبقي الأمعاء متحركة بأمان بالحمل طبيعياً.' },
      { en: 'Bed rest slows gut motility further and raises thrombosis risk unnecessarily.', ar: 'راحة السرير تبطئ حركة الأمعاء أكثر وترفع خطر التخثر دون ضرورة.' },
    ],
  },
  // quiz-NV-L10-008 — Antenatal Assessment: History, Examination and Screening
  'q-L10-008-01': {
    vignette: { en: 'The estimated due date is calculated from the last menstrual period.', ar: 'يُحسب تاريخ الولادة المتوقع من آخر دورة شهرية لدى المرأة الحامل.' },
    optionRationales: [
      { en: 'Correct — Naegele rule adds nine months and seven days to last period start.', ar: 'صحيح — قاعدة نايجل تضيف تسعة أشهر وسبعة أيام لبداية آخر دورة.' },
      { en: 'Adding three months alone lands far short of a full-term date.', ar: 'إضافة ثلاثة أشهر وحدها تقع قبل تاريخ الأوان الكامل بكثير جداً.' },
      { en: 'A full year overshoots normal gestation length by about three months.', ar: 'سنة كاملة تتجاوز طول الحمل الطبيعي بنحو ثلاثة أشهر إضافية كاملة.' },
      { en: 'Forty days is only the early first trimester, not the due date.', ar: 'أربعون يوماً هي الثلث الأول المبكر فقط لا تاريخ الولادة المتوقع.' },
    ],
  },
  'q-L10-008-02': {
    vignette: { en: 'Folic acid duration is explained at the booking antenatal appointment.', ar: 'تُشرح مدة حمض الفوليك في موعد حجز متابعة الحمل الأول للمرأة.' },
    optionRationales: [
      { en: 'Continuing to twenty weeks is harmless but beyond the critical neural window.', ar: 'الاستمرار لعشرين أسبوعاً غير ضار لكنه بعد نافذة الأنبوب العصبي الحرجة.' },
      { en: 'Correct — folic acid matters most until about twelve weeks, when neural tube closes.', ar: 'صحيح — حمض الفوليك يهم أكثر حتى اثني عشر أسبوعاً حين يغلق الأنبوب العصبي.' },
      { en: 'Routine supplementation until birth is not the standard recommendation for everyone.', ar: 'المكمل الروتيني حتى الولادة ليس التوصية المعيارية لكل النساء الحوامل عادة.' },
      { en: 'Forty weeks extends well past the period of neural tube formation.', ar: 'أربعون أسبوعاً يمتد بعد فترة تشكل الأنبوب العصبي بكثير جداً زمنياً.' },
    ],
  },
  'q-L10-008-03': {
    vignette: { en: 'Abdominal examination timing is planned across routine antenatal visits schedule.', ar: 'يُخطط توقيت فحص البطن عبر جدول زيارات متابعة الحمل الروتينية للمرأة.' },
    optionRationales: [
      { en: 'At four weeks the uterus remains deep in the pelvis, impalpable abdominally.', ar: 'بأربعة أسابيع يبقى الرحم عميقاً بالحوض غير محسوس بطنياً إطلاقاً أبداً.' },
      { en: 'Waiting until term misses months of useful fetal growth surveillance opportunities.', ar: 'الانتظار حتى الأوان يفوت أشهراً من فرص مراقبة نمو الجنين المفيدة.' },
      { en: 'Correct — fundal height measurement begins around twenty weeks when uterus reaches umbilicus.', ar: 'صحيح — قياس ارتفاع القاع يبدأ حول عشرين أسبوعاً حين يبلغ الرحم السرة.' },
      { en: 'After birth fundal height tracks involution, not antenatal fetal growth assessment.', ar: 'بعد الولادة ارتفاع القاع يتتبع الانكماش لا تقييم نمو الجنين قبلها.' },
    ],
  },
  'q-L10-008-04': {
    vignette: { en: 'The booking visit record is completed for a newly pregnant woman.', ar: 'يُكمل سجل زيارة الحجز لامرأة حامل حديثاً في عيادة متابعة الحمل.' },
    optionRationales: [
      { en: 'Weight alone cannot stratify risk or plan her antenatal care pathway.', ar: 'الوزن وحده لا يصنف الخطر أو يخطط مسار رعاية حملها إطلاقاً.' },
      { en: 'Blood group matters, but booking assessment is far broader than that.', ar: 'فصيلة الدم تهم لكن تقييم الحجز أوسع بكثير من ذلك وحده.' },
      { en: 'Blood pressure is one item within a comprehensive booking history assessment.', ar: 'ضغط الدم بند واحد ضمن تقييم سوابق حجز شامل للمرأة الحامل.' },
      { en: 'Correct — obstetric and medical history together guide risk assessment and care planning.', ar: 'صحيح — السوابق التوليدية والطبية معاً توجه تقييم الخطر وتخطيط الرعاية المناسبة.' },
    ],
  },
  'q-L10-008-05': {
    vignette: { en: 'Risk stratification decides midwife-led versus consultant-led antenatal care pathways today.', ar: 'تصنيف الخطر يقرر مسارات رعاية حمل بقيادة قابلة مقابل استشاري اليوم.' },
    optionRationales: [
      { en: 'Correct — previous preterm birth strongly predicts recurrence, so consultant-led care is indicated.', ar: 'صحيح — ولادة مبكرة سابقة تتنبأ بقوة بالتكرار لذا رعاية استشاري مستطبة.' },
      { en: 'Mild nausea is a normal early symptom needing only supportive advice.', ar: 'غثيان خفيف عرض مبكر طبيعي يحتاج نصيحة داعمة فقط عادة بالحمل.' },
      { en: 'Normal body mass index supports low-risk midwife-led care pathways generally safely.', ar: 'مؤشر كتلة جسم طبيعي يدعم مسارات رعاية قابلة منخفضة الخطر عموماً بأمان.' },
      { en: 'First pregnancy alone, without other factors, does not mandate consultant care.', ar: 'الحمل الأول وحده دون عوامل أخرى لا يفرض رعاية استشاري إطلاقاً.' },
    ],
  },
  'q-L10-008-06': {
    vignette: { en: 'A woman hopes to hear her baby heartbeat with a Doppler.', ar: 'تأمل امرأة سماع نبض قلب طفلها بجهاز دوبلر في العيادة اليوم.' },
    optionRationales: [
      { en: 'Four weeks is far too early for Doppler detection of fetal heart.', ar: 'أربعة أسابيع مبكر جداً لكشف دوبلر قلب الجنين داخل الرحم الصغير.' },
      { en: 'Correct — Doppler usually detects the fetal heart from about twelve weeks onwards.', ar: 'صحيح — دوبلر يكشف عادة قلب الجنين من نحو اثني عشر أسبوعاً فصاعداً.' },
      { en: 'By thirty weeks the heartbeat has long been audible with Doppler.', ar: 'بثلاثين أسبوعاً يكون النبض مسموعاً منذ زمن طويل بجهاز دوبلر عادة.' },
      { en: 'Waiting until birth ignores months of reassuring antenatal heart auscultation opportunities.', ar: 'الانتظار حتى الولادة يتجاهل أشهراً من فرص تسمع قلب مطمئنة قبلها.' },
    ],
  },
  'q-L10-008-07': {
    vignette: { en: 'Vitamin D supplementation rationale is discussed during antenatal health promotion.', ar: 'يُناقش مبرر مكمل فيتامين دال أثناء تعزيز صحة ما قبل الولادة.' },
    optionRationales: [
      { en: 'Blood pressure control is not the purpose of vitamin D supplementation.', ar: 'ضبط ضغط الدم ليس غرض مكمل فيتامين دال بالحمل إطلاقاً أبداً.' },
      { en: 'Vision support belongs more to vitamin A, not vitamin D advice.', ar: 'دعم الرؤية يخص فيتامين ألف أكثر لا نصيحة فيتامين دال بالحمل.' },
      { en: 'Correct — vitamin D supports calcium handling and fetal bone development throughout pregnancy.', ar: 'صحيح — فيتامين دال يدعم تدبير الكالسيوم وتطور عظام الجنين عبر الحمل.' },
      { en: 'Hearing development is not the reason vitamin D is advised antenatally.', ar: 'تطور السمع ليس سبب نصح فيتامين دال قبل الولادة لدى الحوامل.' },
    ],
  },
  'q-L10-008-08': {
    vignette: { en: 'Booking blood tests include checking immunity against a teratogenic infection.', ar: 'فحوص دم الحجز تشمل فحص مناعة ضد عدوى مشوهة للجنين خطيرة.' },
    optionRationales: [
      { en: 'Chest imaging shows lungs, not antibody immunity status in pregnant women.', ar: 'تصوير الصدر يظهر الرئتين لا حالة مناعة الأجسام المضادة لدى الحوامل.' },
      { en: 'An electrocardiogram records heart rhythm and cannot measure rubella antibody levels.', ar: 'تخطيط القلب يسجل نظم القلب ولا يقيس مستويات أجسام الحصبة الألمانية المضادة.' },
      { en: 'Urine culture screens bacteriuria, a different booking test from immunity screening.', ar: 'مزرعة البول تفحص بكتيريا البول وهو فحص حجز مختلف عن المناعة.' },
      { en: 'Correct — rubella antibody screening shows immunity and guides postnatal vaccination if susceptible.', ar: 'صحيح — فحص أجسام الحصبة الألمانية المضادة يظهر المناعة ويوجه تطعيم ما بعد الولادة.' },
    ],
  },
  'q-L10-008-09': {
    vignette: { en: 'Antenatal visit scheduling is explained to a first-time pregnant woman.', ar: 'يُشرح جدول زيارات ما قبل الولادة لامرأة حامل لأول مرة اليوم.' },
    optionRationales: [
      { en: 'Correct — about eight to ten visits balance monitoring with burden in first pregnancies.', ar: 'صحيح — نحو ثماني إلى عشر زيارات توازن المراقبة بالعبء بالحمل الأول.' },
      { en: 'One visit cannot screen, monitor growth or detect complications over time.', ar: 'زيارة واحدة لا تفحص أو تراقب النمو أو تكشف مضاعفات عبر الزمن.' },
      { en: 'Thirty routine visits burden women without improving outcomes for low-risk pregnancies.', ar: 'ثلاثون زيارة روتينية تثقل النساء دون تحسين نتائج الحمل منخفض الخطر إطلاقاً.' },
      { en: 'No visits leaves hypertension, growth restriction and anaemia undetected until crisis.', ar: 'بلا زيارات يبقى ارتفاع الضغط وتقييد النمو وفقر الدم غير مكتشفة.' },
    ],
  },
  'q-L10-008-10': {
    vignette: { en: 'Bleeding at ten weeks frightens a woman attending her booking visit.', ar: 'نزيف بعشرة أسابيع يخيف امرأة تحضر زيارة حجز متابعة حملها الأولى.' },
    optionRationales: [
      { en: 'Reassurance alone could miss miscarriage or ectopic pregnancy needing urgent care.', ar: 'طمأنة وحدها قد تفوت إجهاضاً أو حملاً خارج الرحم محتاجاً رعاية عاجلة.' },
      { en: 'Correct — assess her promptly and arrange urgent review with scanning as indicated.', ar: 'صحيح — قيّمها فوراً ورتب مراجعة عاجلة بتصوير كما هو مستطب سريرياً.' },
      { en: 'Delaying booking leaves bleeding unevaluated while complications may be progressing silently.', ar: 'تأخير الحجز يترك النزيف غير مقيم بينما مضاعفات قد تتقدم صامتة.' },
      { en: 'Ignoring early pregnancy bleeding is unsafe and breaches basic antenatal standards.', ar: 'تجاهل نزيف حمل مبكر غير آمن وينتهك معايير رعاية الحمل الأساسية.' },
    ],
  },
  'q-L10-008-11': {
    vignette: { en: 'Domestic violence is disclosed quietly when the partner leaves the room.', ar: 'يُفصح عن عنف منزلي بهدوء عندما يغادر الشريك غرفة الفحص مؤقتاً.' },
    optionRationales: [
      { en: 'Telling her partner endangers her and destroys trust in services completely.', ar: 'إخبار شريكها يعرضها للخطر ويدمر ثقتها بالخدمات تماماً ودون رجعة أبداً.' },
      { en: 'Ignoring disclosure leaves her and the baby at continuing serious risk.', ar: 'تجاهل الإفصاح يتركها وطفلها بخطر جدي مستمر دون حماية مناسبة أبداً.' },
      { en: 'Correct — listen, ensure safety and offer specialist support confidentially with careful documentation.', ar: 'صحيح — استمع واضمن السلامة واعرض دعماً متخصصاً بسرية بتوثيق حذر مناسب.' },
      { en: 'Public recording breaches confidentiality and could provoke further violence against her.', ar: 'تسجيل علني ينتهك السرية وقد يستفز عنفاً إضافياً ضدها في المنزل.' },
    ],
  },
  'q-L10-008-12': {
    vignette: { en: 'A woman with high body mass index books for antenatal care.', ar: 'امرأة بمؤشر كتلة جسم مرتفع تحجز لرعاية ما قبل الولادة اليوم.' },
    optionRationales: [
      { en: 'Silence misses screening for diabetes, hypertension and anaesthetic planning needs ahead.', ar: 'الصمت يفوت فحص سكري وارتفاع ضغط واحتياجات تخطيط تخدير مقبلة مهمة.' },
      { en: 'Fasting advice is inappropriate and unsafe as weight management in pregnancy.', ar: 'نصيحة الصيام غير مناسبة وغير آمنة كتدبير وزن أثناء الحمل إطلاقاً.' },
      { en: 'Delaying care postpones risk assessment and screening that should start early.', ar: 'تأخير الرعاية يؤجل تقييم خطر وفحصاً يجب أن يبدأ مبكراً بالحمل.' },
      { en: 'Correct — discuss risks sensitively and refer for specialist input and tailored screening.', ar: 'صحيح — ناقش المخاطر بحساسية وأحل لمدخلات متخصصة وفحص مصمم لحالتها الفردية.' },
    ],
  },
  // quiz-NV-L10-009 — Antenatal Screening Tests and Foetal Surveillance
  'q-L10-009-01': {
    vignette: { en: 'The anomaly scan appointment window is explained to expectant parents today.', ar: 'تُشرح نافذة موعد فحص التشوهات للوالدين المنتظرين اليوم في عيادة الحمل.' },
    optionRationales: [
      { en: 'Four weeks is far too early to visualise fetal organs structurally.', ar: 'أربعة أسابيع مبكر جداً لرؤية أعضاء الجنين بنيوياً بالموجات فوق الصوتية.' },
      { en: 'Correct — organs are well visualised between eighteen and twenty-one weeks for anomaly scanning.', ar: 'صحيح — الأعضاء تُرى جيداً بين ثمانية عشر وواحد وعشرين أسبوعاً لفحص التشوهات.' },
      { en: 'Thirty-six weeks is late; findings then leave little time for decisions.', ar: 'ستة وثلاثون أسبوعاً متأخر فالنتائج حينها تترك وقتاً قليلاً للقرارات الصعبة.' },
      { en: 'At birth structural assessment is examination, not an anomaly ultrasound scan.', ar: 'عند الولادة التقييم البنيوي فحص سريري لا فحص تشوهات بالموجات الصوتية.' },
    ],
  },
  'q-L10-009-02': {
    vignette: { en: 'Parents ask whether a screening result gives a definite answer.', ar: 'يسأل والدان ما إذا كانت نتيجة الفحص تعطي جواباً نهائياً مؤكداً.' },
    optionRationales: [
      { en: 'Confirming diagnosis requires diagnostic testing such as amniocentesis, not screening alone.', ar: 'تأكيد التشخيص يتطلب فحصاً تشخيصياً كبزل السلى لا فحص غربلة وحده.' },
      { en: 'Screening detects risk; it treats nothing in mother or fetus directly.', ar: 'الغربلة تكشف الخطر ولا تعالج شيئاً بالأم أو الجنين مباشرة إطلاقاً.' },
      { en: 'Correct — screening tests estimate risk so parents can choose diagnostic testing informedly.', ar: 'صحيح — فحوص الغربلة تقدّر الخطر ليختار الوالدان فحصاً تشخيصياً بمعلومات كافية.' },
      { en: 'No screening test cures disease; treatment follows diagnosis and parental choices.', ar: 'لا فحص غربلة يشفي مرضاً فالعلاج يتبع التشخيص وخيارات الوالدين معاً.' },
    ],
  },
  'q-L10-009-03': {
    vignette: { en: 'Asymptomatic bacteriuria screening is part of routine booking investigations here.', ar: 'فحص بكتيريا البول دون أعراض جزء من فحوص حجز روتينية هنا.' },
    optionRationales: [
      { en: 'Chest imaging cannot detect bacteria colonising the urinary tract in pregnancy.', ar: 'تصوير الصدر لا يكشف بكتيريا مستعمرة المسالك البولية أثناء الحمل إطلاقاً.' },
      { en: 'An electrocardiogram records cardiac activity, unrelated to urinary bacterial colonisation detection.', ar: 'تخطيط القلب يسجل نشاط القلب ولا علاقة له بكشف استعمار بكتيري بولي.' },
      { en: 'A blood film examines blood cells, not urine bacteria or sensitivities.', ar: 'مسحة الدم تفحص خلايا الدم لا بكتيريا البول أو حساسياتها الدوائية.' },
      { en: 'Correct — urine culture detects asymptomatic bacteriuria so treatment prevents pyelonephritis and preterm birth.', ar: 'صحيح — مزرعة البول تكشف بكتيريا دون أعراض ليمنع العلاج التهاب الحويضة والولادة المبكرة.' },
    ],
  },
  'q-L10-009-04': {
    vignette: { en: 'Amniocentesis consent discussion covers benefits, limits and procedure risks carefully.', ar: 'نقاش موافقة بزل السلى يغطي فوائد وحدود ومخاطر الإجراء بحذر شديد.' },
    optionRationales: [
      { en: 'Correct — amniocentesis is invasive and carries a small procedure-related miscarriage risk.', ar: 'صحيح — بزل السلى غازٍ ويحمل خطر إجهاض صغيراً مرتبطاً بالإجراء نفسه.' },
      { en: 'Blindness is not a recognised complication of amniocentesis sampling procedures antenatally.', ar: 'العمى ليس مضاعفة معروفة لإجراءات أخذ عينة بزل السلى قبل الولادة.' },
      { en: 'Diabetes is not caused by needle sampling of amniotic fluid either.', ar: 'السكري لا يسببه أخذ عينة إبرية من السائل الأمنيوسي إطلاقاً أبداً.' },
      { en: 'Hypertension does not result from amniocentesis; infection and miscarriage are concerns.', ar: 'ارتفاع الضغط لا ينتج عن بزل السلى فالعدوى والإجهاض هما القلق.' },
    ],
  },
  'q-L10-009-05': {
    vignette: { en: 'Glucose tolerance testing is scheduled for a woman with risk factors.', ar: 'يُجدول فحص تحمل الغلوكوز لامرأة لديها عوامل خطر سكري الحمل.' },
    optionRationales: [
      { en: 'Four weeks precedes the insulin resistance rise that unmasks gestational diabetes.', ar: 'أربعة أسابيع تسبق ارتفاع مقاومة الإنسولين الذي يكشف سكري الحمل عادة.' },
      { en: 'Correct — testing around twenty-four to twenty-eight weeks catches peak insulin resistance period.', ar: 'صحيح — الفحص حول أربعة وعشرين لثمانية وعشرين أسبوعاً يلتقط ذروة مقاومة الإنسولين.' },
      { en: 'Forty weeks is too late to prevent macrosomia through glucose control.', ar: 'أربعون أسبوعاً متأخر جداً لمنع عملقة الجنين بضبط الغلوكوز أثناء الحمل.' },
      { en: 'After birth testing checks persistence, not gestational diabetes screening during pregnancy.', ar: 'فحص بعد الولادة يتحقق الاستمرار لا غربلة سكري الحمل أثناء الحمل.' },
    ],
  },
  'q-L10-009-06': {
    vignette: { en: 'Hepatitis screening rationale is explained at the booking blood test visit.', ar: 'يُشرح مبرر فحص التهاب الكبد في زيارة فحص دم الحجز الأولى.' },
    optionRationales: [
      { en: 'Maternal care matters, but newborn protection is the screening programme purpose.', ar: 'رعاية الأم تهم لكن حماية الوليد هي غرض برنامج الغربلة الأساسي.' },
      { en: 'Delivery planning is not the main reason hepatitis screening is offered.', ar: 'تخطيط الولادة ليس السبب الرئيسي لعرض فحص التهاب الكبد بالحمل عادة.' },
      { en: 'Correct — identifying infection lets newborn vaccination and immunoglobulin prevent vertical transmission effectively.', ar: 'صحيح — تحديد العدوى يتيح تطعيم الوليد والغلوبولين المناعي منع انتقال عمودي بفعالية.' },
      { en: 'Screening enables protective vaccination rather than avoiding vaccines for the baby.', ar: 'الغربلة تمكّن تطعيماً واقياً بدل تجنب اللقاحات للطفل الوليد إطلاقاً أبداً.' },
    ],
  },
  'q-L10-009-07': {
    vignette: { en: 'Symphysis-fundal height is plotted on a customised growth chart today.', ar: 'يُرسم ارتفاع الارتفاق للقاع على مخطط نمو مخصص اليوم بالعيادة الروتينية.' },
    optionRationales: [
      { en: 'Maternal height is measured once at booking, not plotted serially abdominally.', ar: 'طول الأم يقاس مرة بالحجز لا يرسم تسلسلياً على البطن أبداً.' },
      { en: 'Blood pressure uses a cuff and separate charting from fundal height.', ar: 'ضغط الدم يستخدم كفة ورسماً منفصلاً عن ارتفاع قاع الرحم تماماً.' },
      { en: 'Labour assessment uses contractions and dilatation, not fundal height plotting serially.', ar: 'تقييم المخاض يستخدم انقباضات واتساعاً لا رسم ارتفاع القاع تسلسلياً إطلاقاً.' },
      { en: 'Correct — serial fundal height plotting screens fetal growth for restriction or macrosomia.', ar: 'صحيح — رسم ارتفاع القاع التسلسلي يغربل نمو الجنين لتقييد أو عملقة محتملة.' },
    ],
  },
  'q-L10-009-08': {
    vignette: { en: 'Fetal compromise warning signs are taught at an antenatal class session.', ar: 'تُعلّم علامات تحذير ضائقة الجنين في جلسة صف ما قبل الولادة.' },
    optionRationales: [
      { en: 'Correct — reduced fetal movements can signal compromise and always need urgent assessment.', ar: 'صحيح — انخفاض حركات الجنين قد يشير ضائقة ويحتاج دائماً تقييماً عاجلاً فورياً.' },
      { en: 'Increased appetite reflects maternal physiology, not fetal wellbeing or compromise status.', ar: 'شهية متزايدة تعكس فيزيولوجيا الأم لا سلامة الجنين أو ضائقته إطلاقاً.' },
      { en: 'Mild backache is common in pregnancy and not a fetal warning.', ar: 'ألم ظهر خفيف شائع بالحمل وليس تحذيراً جنينياً بحد ذاته عادة.' },
      { en: 'Frequent urination comes from uterine pressure, unrelated to fetal compromise signs.', ar: 'تكرار البول يأتي ضغط الرحم ولا علاقة له بعلامات ضائقة الجنين.' },
    ],
  },
  'q-L10-009-09': {
    vignette: { en: 'Growth restriction surveillance includes Doppler studies of placental blood flow.', ar: 'مراقبة تقييد النمو تشمل دراسات دوبلر تدفق دم المشيمة للجنين النامي.' },
    optionRationales: [
      { en: 'Bone density needs densitometry, not umbilical Doppler ultrasound assessment in pregnancy.', ar: 'كثافة العظام تحتاج قياس كثافة لا تقييم دوبلر سري بالموجات بالحمل.' },
      { en: 'Correct — umbilical artery Doppler shows placental resistance guiding timing of delivery decisions.', ar: 'صحيح — دوبلر الشريان السري يظهر مقاومة المشيمة موجهاً توقيت قرارات الولادة.' },
      { en: 'Heart valves are assessed by echocardiography, not umbilical artery Doppler studies.', ar: 'صمامات القلب تقيم بتخطيط صدى القلب لا دراسات دوبلر الشريان السري.' },
      { en: 'Kidney size is anatomical imaging, separate from placental flow Doppler assessment.', ar: 'حجم الكلية تصوير تشريحي منفصل عن تقييم دوبلر تدفق المشيمة تماماً أبداً.' },
    ],
  },
  'q-L10-009-10': {
    vignette: { en: 'A high-risk combined screening result distresses parents awaiting further counselling.', ar: 'نتيجة غربلة مركبة عالية الخطر تضيق والدين ينتظران مشورة إضافية متخصصة.' },
    optionRationales: [
      { en: 'Screening cannot say the baby is affected; only diagnostic testing confirms.', ar: 'الغربلة لا تقول الطفل مصاب فالفحص التشخيصي وحده يؤكد الحالة فعلياً.' },
      { en: 'Advising termination from a screening result alone is inappropriate and coercive.', ar: 'نصح إنهاء من نتيجة غربلة وحدها غير مناسب وقسري للوالدين تماماً.' },
      { en: 'Correct — explain it is a risk estimate and discuss diagnostic options without pressure.', ar: 'صحيح — اشرح أنه تقدير خطر وناقش خيارات تشخيصية دون أي ضغط.' },
      { en: 'Ignoring a high-risk result abandons parents without information or choices offered.', ar: 'تجاهل نتيجة عالية الخطر يترك والدين دون معلومات أو خيارات مقدمة.' },
    ],
  },
  'q-L10-009-11': {
    vignette: { en: 'No fetal movements since morning are reported at thirty weeks gestation.', ar: 'لا حركات جنين منذ الصباح تُبلغ بثلاثين أسبوعاً من الحمل اليوم.' },
    optionRationales: [
      { en: 'Reassurance without monitoring could miss a fetus in serious compromise already.', ar: 'طمأنة دون مراقبة قد تفوت جنيناً بضائقة جدية بالفعل داخل الرحم.' },
      { en: 'Waiting until tomorrow risks stillbirth if compromise is already present today.', ar: 'انتظار الغد يخاطر بولادة ميتة إن كانت الضائقة حاضرة اليوم فعلاً.' },
      { en: 'Walking does not assess fetal wellbeing and delays cardiotocograph monitoring dangerously.', ar: 'المشي لا يقيم سلامة الجنين ويؤخر مراقبة تخطيط القلب بشكل خطير.' },
      { en: 'Correct — urgent fetal assessment with monitoring is the priority this same day.', ar: 'صحيح — تقييم جنيني عاجل بمراقبة هو الأولوية بنفس هذا اليوم فوراً.' },
    ],
  },
  'q-L10-009-12': {
    vignette: { en: 'Screening limitations understanding is checked before consent is signed today.', ar: 'يُفحص فهم حدود الغربلة قبل توقيع الموافقة اليوم في عيادة الحمل.' },
    optionRationales: [
      { en: 'Correct — a normal screen lowers risk but never guarantees a healthy baby.', ar: 'صحيح — غربلة طبيعية تخفض الخطر لكن لا تضمن طفلاً سليماً أبداً.' },
      { en: 'Screening estimates selected risks; it diagnoses neither everything nor anything definitively.', ar: 'الغربلة تقدّر مخاطر مختارة ولا تشخص كل شيء أو أي شيء نهائياً.' },
      { en: 'Screening is offered, never compulsory; informed choice includes declining it freely.', ar: 'الغربلة تُعرض لا تُفرض والاختيار المستنير يشمل رفضها بحرية كاملة دائماً.' },
      { en: 'Ultrasound and screening answer different questions and complement each other antenatally.', ar: 'الموجات والغربلة تجيبان أسئلة مختلفة وتكملان بعضهما قبل الولادة معاً بفعالية.' },
    ],
  },
  // quiz-NV-L10-010 — Nutrition, Supplements and Health Promotion in Pregnancy
  'q-L10-010-01': {
    vignette: { en: 'Eating for two is questioned at an early antenatal nutrition talk.', ar: 'يُساءل الأكل لشخصين في حديث تغذية مبكر قبل الولادة للنساء الحوامل.' },
    optionRationales: [
      { en: 'That large surplus would drive excessive weight gain without fetal benefit.', ar: 'ذلك الفائض الكبير يقود زيادة وزن مفرطة دون فائدة جنينية حقيقية.' },
      { en: 'A moderate surplus belongs to later pregnancy, not the first trimester.', ar: 'فائض معتدل يخص الحمل اللاحق لا الثلث الأول من الحمل إطلاقاً.' },
      { en: 'Correct — no extra energy is needed in the first trimester of pregnancy.', ar: 'صحيح — لا طاقة إضافية مطلوبة بالثلث الأول من الحمل إطلاقاً أبداً.' },
      { en: 'Doubling intake is a myth that harms maternal metabolic health significantly.', ar: 'مضاعفة التناول خرافة تضر صحة الأم الأيضية بشكل كبير جداً فعلاً.' },
    ],
  },
  'q-L10-010-02': {
    vignette: { en: 'Folic acid purpose is explained to a woman planning conception.', ar: 'يُشرح غرض حمض الفوليك لامرأة تخطط للحمل قريباً في العيادة اليوم.' },
    optionRationales: [
      { en: 'Diabetes prevention is not an established benefit of folic acid supplementation.', ar: 'منع السكري ليس فائدة مثبتة لمكمل حمض الفوليك لدى النساء الحوامل.' },
      { en: 'Asthma risk is not reduced by taking folic acid before conception.', ar: 'خطر الربو لا ينخفض بأخذ حمض الفوليك قبل الحمل لدى الأطفال.' },
      { en: 'Pre-eclampsia prevention uses other strategies; folate targets the neural tube specifically.', ar: 'منع مقدمات الارتعاج يستخدم استراتيجيات أخرى والفولات يستهدف الأنبوب العصبي تحديداً.' },
      { en: 'Correct — folic acid prevents neural tube defects when taken before and early pregnancy.', ar: 'صحيح — حمض الفوليك يمنع عيوب الأنبوب العصبي عند أخذه قبل الحمل ومبكراً.' },
    ],
  },
  'q-L10-010-03': {
    vignette: { en: 'Food safety in pregnancy is reviewed with a first-time mother.', ar: 'تُراجع سلامة الغذاء بالحمل مع أم لأول مرة في العيادة اليوم.' },
    optionRationales: [
      { en: 'Correct — unpasteurised cheese can carry listeria, which crosses placenta and harms fetus.', ar: 'صحيح — جبن غير مبستر قد يحمل ليستيريا تعبر المشيمة وتضر الجنين.' },
      { en: 'Properly cooked rice is safe and provides useful energy in pregnancy.', ar: 'أرز مطهو جيداً آمن ويوفر طاقة مفيدة أثناء الحمل للمرأة الحامل.' },
      { en: 'Washed fruit is encouraged for fibre, vitamins and healthy snacking choices.', ar: 'فاكهة مغسولة مشجعة للألياف والفيتامينات وخيارات وجبات خفيفة صحية بالحمل يومياً.' },
      { en: 'Pasteurised milk is safe and supplies calcium and protein in pregnancy.', ar: 'حليب مبستر آمن ويوفر كالسيوم وبروتيناً أثناء الحمل للمرأة والجنين معاً.' },
    ],
  },
  'q-L10-010-04': {
    vignette: { en: 'Coffee intake is discussed at a routine antenatal health promotion visit.', ar: 'يُناقش تناول القهوة بزيارة تعزيز صحة روتينية قبل الولادة للمرأة الحامل.' },
    optionRationales: [
      { en: 'That intake far exceeds recommended limits and associates with low birthweight.', ar: 'ذلك التناول يتجاوز بكثير حدوداً موصى بها ويرتبط بانخفاض وزن الولادة.' },
      { en: 'Correct — caffeine should stay below the recommended daily ceiling throughout pregnancy safely.', ar: 'صحيح — الكافيين يجب أن يبقى دون السقف اليومي الموصى به بالحمل بأمان.' },
      { en: 'Complete avoidance is not required; moderation within limits is acceptable guidance.', ar: 'تجنب كامل غير مطلوب فالاعتدال ضمن حدود إرشاد مقبول بالحمل عادة.' },
      { en: 'Hourly heavy caffeine would massively exceed safe intake in pregnancy dangerously.', ar: 'كافيين ثقيل كل ساعة يتجاوز هائلاً تناولاً آمناً بالحمل بشكل خطير.' },
    ],
  },
  'q-L10-010-05': {
    vignette: { en: 'Calcium absorption support is discussed alongside dietary intake in pregnancy.', ar: 'يُناقش دعم امتصاص الكالسيوم بجانب التناول الغذائي أثناء الحمل للمرأة الحامل.' },
    optionRationales: [
      { en: 'Vitamin A excess is teratogenic and does not aid calcium absorption.', ar: 'زيادة فيتامين ألف مشوهة ولا تساعد امتصاص الكالسيوم بالحمل إطلاقاً أبداً.' },
      { en: 'Vitamin K supports clotting factor production, not intestinal calcium absorption primarily.', ar: 'فيتامين كاف يدعم إنتاج عوامل تخثر لا امتصاص كالسيوم معوي أساساً.' },
      { en: 'Correct — vitamin D enables calcium absorption and supports fetal bone mineralisation.', ar: 'صحيح — فيتامين دال يمكّن امتصاص الكالسيوم ويدعم تمعدن عظام الجنين النامي.' },
      { en: 'Iron treats anaemia risk; it does not drive calcium absorption either.', ar: 'الحديد يعالج خطر فقر دم ولا يقود امتصاص الكالسيوم أيضاً إطلاقاً.' },
    ],
  },
  'q-L10-010-06': {
    vignette: { en: 'Supplement safety is checked because a woman takes multivitamins already.', ar: 'تُفحص سلامة المكملات لأن امرأة تأخذ فيتامينات متعددة بالفعل يومياً بانتظام.' },
    optionRationales: [
      { en: 'Vitamin C has a wide safety margin and is not teratogenic.', ar: 'فيتامين سي هامش سلامة واسع وليس مشوهاً للجنين بالجرعات المعتادة عادة.' },
      { en: 'Folate protects against neural tube defects rather than causing malformations.', ar: 'الفولات يحمي من عيوب الأنبوب العصبي بدل تسبب تشوهات جنينية إطلاقاً.' },
      { en: 'Vitamin D at recommended intakes supports bones without teratogenic risk concerns.', ar: 'فيتامين دال بتناول موصى به يدعم العظام دون قلق خطر تشوه.' },
      { en: 'Correct — high-dose vitamin A is teratogenic, so liver and retinol supplements are avoided.', ar: 'صحيح — فيتامين ألف بجرعة عالية مشوه لذا يُتجنب الكبد ومكملات الريتينول بالحمل.' },
    ],
  },
  'q-L10-010-07': {
    vignette: { en: 'Fish choices in pregnancy are reviewed for mercury exposure risk.', ar: 'تُراجع خيارات السمك بالحمل لخطر التعرض للزئبق لدى المرأة الحامل اليوم.' },
    optionRationales: [
      { en: 'Correct — shark accumulates high mercury levels that can harm fetal neurodevelopment significantly.', ar: 'صحيح — سمك القرش يراكم زئبقاً عالياً قد يضر نمو أعصاب الجنين كثيراً.' },
      { en: 'Salmon is an oily fish encouraged within recommended weekly portion guidance.', ar: 'السلمون سمك زيتي مشجع ضمن إرشاد حصص أسبوعية موصى بها بالحمل.' },
      { en: 'Sardines provide omega fats with low mercury and are considered safe.', ar: 'السردين يوفر دهون أوميغا بزئبق منخفض ويعتبر آمناً بالحمل عموماً للنساء.' },
      { en: 'Trout is a lower-mercury choice generally acceptable during pregnancy in moderation.', ar: 'التراوت خيار زئبق أقل مقبول عموماً أثناء الحمل باعتدال معقول منتظم.' },
    ],
  },
  'q-L10-010-08': {
    vignette: { en: 'Physical activity advice is tailored for an uncomplicated pregnancy today.', ar: 'تُصمم نصيحة نشاط بدني لحمل غير معقد اليوم في عيادة المتابعة.' },
    optionRationales: [
      { en: 'Avoiding all activity worsens fitness, glucose control and mood in pregnancy.', ar: 'تجنب كل نشاط يفاقم لياقة وضبط غلوكوز ومزاجاً أثناء الحمل كثيراً.' },
      { en: 'Correct — regular moderate weekly activity improves maternal fitness and pregnancy outcomes safely.', ar: 'صحيح — نشاط أسبوعي معتدل منتظم يحسن لياقة الأم ونتائج الحمل بأمان.' },
      { en: 'Marathon training is excessive and risks overheating, injury and exhaustion antenatally.', ar: 'تدريب ماراثون مفرط ويخاطر بسخونة زائدة وإصابة وإنهاك قبل الولادة كثيراً.' },
      { en: 'Bed rest without indication raises thrombosis and deconditioning risks in pregnancy.', ar: 'راحة سرير دون استطباب ترفع خطر تخثر وتدهور لياقة أثناء الحمل.' },
    ],
  },
  'q-L10-010-09': {
    vignette: { en: 'Iron tablet absorption tips are given to an anaemic pregnant woman.', ar: 'تُعطى نصائح امتصاص أقراص حديد لامرأة حامل مصابة بفقر دم خفيف.' },
    optionRationales: [
      { en: 'Tea tannins bind iron and reduce its absorption from tablets significantly.', ar: 'عفص الشاي يربط الحديد ويقلل امتصاصه من الأقراص بشكل كبير جداً.' },
      { en: 'Calcium competes with iron absorption when taken at the same time.', ar: 'الكالسيوم ينافس امتصاص الحديد عند أخذهما بنفس الوقت معاً بالوجبة الواحدة.' },
      { en: 'Correct — vitamin C enhances iron absorption when taken together with iron sources.', ar: 'صحيح — فيتامين سي يعزز امتصاص الحديد عند أخذه مع مصادر الحديد.' },
      { en: 'Coffee polyphenols inhibit iron uptake similarly to tea with meals daily.', ar: 'بوليفينولات القهوة تثبط امتصاص الحديد كالشاي مع الوجبات اليومية تماماً تقريباً.' },
    ],
  },
  'q-L10-010-10': {
    vignette: { en: 'A previous baby had spina bifida, so recurrence prevention is planned.', ar: 'طفل سابق لديه صلب مشقوق لذا يُخطط منع التكرار بحمل مقبل.' },
    optionRationales: [
      { en: 'Standard low-dose folate is insufficient after a previous neural tube defect.', ar: 'فولات جرعة منخفضة معيارية غير كافٍ بعد عيب أنبوب عصبي سابق.' },
      { en: 'No supplement leaves recurrence risk unaddressed despite proven preventive treatment existing.', ar: 'بلا مكمل يبقى خطر التكرار غير معالج رغم علاج وقائي مثبت موجود.' },
      { en: 'Starting late misses neural tube closure, which happens very early indeed.', ar: 'بدء متأخر يفوت إغلاق الأنبوب العصبي الذي يحدث مبكراً جداً فعلاً.' },
      { en: 'Correct — prescribed higher-dose folic acid before conception until early pregnancy prevents recurrence.', ar: 'صحيح — حمض فوليك جرعة أعلى موصوف قبل الحمل حتى مبكراً يمنع التكرار.' },
    ],
  },
  'q-L10-010-11': {
    vignette: { en: 'Severe vomiting prevents keeping any food or fluids down today.', ar: 'قيء شديد يمنع الاحتفاظ بأي طعام أو سوائل اليوم لدى الحامل.' },
    optionRationales: [
      { en: 'Correct — assess hydration and escalate for antiemetics, fluids and electrolyte correction promptly.', ar: 'صحيح — قيّم الترطيب وصعّد لمضادات قيء وسوائل وتصحيح شوارد فوراً الآن.' },
      { en: 'Large meals worsen vomiting and do not treat dehydration or ketosis.', ar: 'وجبات كبيرة تفاقم القيء ولا تعالج جفافاً أو كيتوزية لدى الحامل.' },
      { en: 'Ignoring hyperemesis risks dehydration, electrolyte disturbance and weight loss progressing dangerously.', ar: 'تجاهل قيء مفرط يخاطر بجفاف واضطراب شوارد وفقدان وزن يتقدم خطيراً.' },
      { en: 'Prolonged fasting deepens ketosis and nutritional deficiency in an already depleted woman.', ar: 'صيام مطول يعمق كيتوزية ونقص تغذية لدى امرأة مستنزفة بالفعل كثيراً.' },
    ],
  },
  'q-L10-010-12': {
    vignette: { en: 'Safe food practice understanding is checked by teach-back before discharge.', ar: 'يُفحص فهم ممارسة غذاء آمنة بإعادة الشرح قبل الخروج من العيادة.' },
    optionRationales: [
      { en: 'Raw eggs risk salmonella infection and should be avoided in pregnancy.', ar: 'بيض نيئ يخاطر بعدوى سالمونيلا ويجب تجنبه أثناء الحمل إطلاقاً دائماً.' },
      { en: 'Correct — cooking meat thoroughly and washing vegetables prevents listeria and toxoplasma infection.', ar: 'صحيح — طهو لحم جيداً وغسل خضار يمنع عدوى ليستيريا وتوكسوبلازما بالحمل.' },
      { en: 'Unpasteurised milk can carry listeria and other pathogens harmful in pregnancy.', ar: 'حليب غير مبستر قد يحمل ليستيريا وممرضات أخرى ضارة أثناء الحمل.' },
      { en: 'Pate is a recognised listeria risk food avoided throughout pregnancy entirely.', ar: 'الباتيه غذاء خطر ليستيريا معروف يُتجنب عبر الحمل تماماً دون استثناء.' },
    ],
  },
};
