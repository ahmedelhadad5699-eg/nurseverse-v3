/**
 * Phase 139 question depth, batch 139 — quiz-NV-L06-001 (Introduction to Pharmacology and Drug Names), quiz-NV-L06-002 (Drug Absorption and Routes into the Body), quiz-NV-L06-003 (Drug Distribution and Protein Binding), quiz-NV-L06-004 (Drug Metabolism in the Liver), quiz-NV-L06-005 (Drug Excretion and Half-Life), quiz-NV-L06-006 (Pharmacodynamics: Agonists and Antagonists).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH139_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L06-001 — Introduction to Pharmacology and Drug Names
  'q-L06-001-01': {
    vignette: { en: 'Handover lists a tablet by a brand unfamiliar to the night nurse.', ar: 'تسليم يذكر قرصاً باسم تجاري غير مألوف لممرضة الليل.' },
    optionRationales: [
      { en: 'brand names vary by maker and country, inviting confusion', ar: 'أسماء تجارية تختلف حسب صانع وبلد وتدعو للالتباس' },
      { en: 'Correct — generic name stays stable across brands and handovers', ar: 'صحيح — اسم عام ثابت عبر علامات تجارية وتسليمات' },
      { en: 'chemical name is long, impractical and rarely used clinically', ar: 'اسم كيميائي طويل غير عملي ونادراً يستخدم سريرياً' },
      { en: 'manufacturer code means nothing to other teams or patients', ar: 'كود صانع لا يعني شيئاً لفرق أخرى أو مرضى' },
    ],
  },
  'q-L06-001-02': {
    vignette: { en: 'Two similar drug names sit side by side on the shelf.', ar: 'اسما دواء متشابهان جنباً إلى جنب على رف.' },
    optionRationales: [
      { en: 'dose is shown by amount and units, not lettering', ar: 'جرعة تظهر بكمية ووحدات لا بحروف كبيرة وصغيرة' },
      { en: 'high-alert status uses warnings, not mixed-case name parts', ar: 'تنبيه عالٍ يستخدم تحذيرات لا أجزاء اسم مختلطة حروف' },
      { en: 'Correct — mixed case highlights differing parts of look-alike names', ar: 'صحيح — حروف مختلطة تبرز أجزاء مختلفة بأسماء متشابهة' },
      { en: 'route is stated separately, never encoded in name lettering', ar: 'طريق إعطاء يذكر منفصلاً ولا يرمز بحروف اسم' },
    ],
  },
  'q-L06-001-03': {
    vignette: { en: 'Student asks how a tablet changes heart rate without surgery.', ar: 'طالب يسأل كيف يغير قرص نبض قلب دون جراحة.' },
    optionRationales: [
      { en: 'diet change is lifestyle advice, not drug action itself', ar: 'تغيير غذاء نصيحة نمط حياة لا فعل دواء نفسه' },
      { en: 'temperature change alone does not explain most drug effects', ar: 'تغير حرارة وحده لا يفسر معظم تأثيرات أدوية' },
      { en: 'replacing blood is transfusion, not pharmacological drug action', ar: 'استبدال دم نقل دم لا فعل دوائي علاجي' },
      { en: 'Correct — binding a receptor, enzyme, transporter or channel alters physiology', ar: 'صحيح — ارتباط بمستقبل أو إنزيم أو ناقل أو قناة يغير وظائف' },
    ],
  },
  'q-L06-001-04': {
    vignette: { en: 'Patient on opioid analgesia has not opened bowels for days.', ar: 'مريض مسكن أفيوني لم يتبرز منذ أيام عدة.' },
    optionRationales: [
      { en: 'Correct — slowed gut motility is predictable, so laxatives are planned', ar: 'صحيح — بطء حركة أمعاء متوقع لذا تخطط ملينات' },
      { en: 'allergy would show immune signs, not simple gut slowing', ar: 'حساسية تظهر علامات مناعية لا بطء أمعاء بسيط' },
      { en: 'expected effect is managed routinely, not an unpredictable emergency', ar: 'تأثير متوقع يدار روتينياً لا طارئ غير متوقع' },
      { en: 'prescribing is correct; bowel care is part of plan', ar: 'وصف صحيح ورعاية أمعاء جزء من خطة علاج' },
    ],
  },
  'q-L06-001-05': {
    vignette: { en: 'Prescribed amount looks tenfold larger than the usual chart entry.', ar: 'كمية موصوفة تبدو عشرة أضعاف مدخل مخطط معتاد.' },
    optionRationales: [
      { en: 'blind compliance could give a harmful overdose to patient', ar: 'امتثال أعمى قد يعطي جرعة زائدة ضارة لمريض' },
      { en: 'Correct — stop and clarify unusual dose before giving anything', ar: 'صحيح — توقف واستوضح جرعة غير معتادة قبل إعطاء شيء' },
      { en: 'halving alone still guesses and may remain unsafe', ar: 'تنصيف وحده تخمين وقد يبقى غير آمن' },
      { en: 'passing to colleague transfers risk, not resolves it', ar: 'تمرير لزميل ينقل خطراً ولا يحل مشكلة أبداً' },
    ],
  },
  'q-L06-001-06': {
    vignette: { en: 'Asthmatic patient wheezes soon after starting a beta-blocker tablet.', ar: 'مريض ربو يصفّر بعد بدء قرص حاصر بيتا بقليل.' },
    optionRationales: [
      { en: 'wheeze here follows receptor blockade, not tablet allergy', ar: 'صفير هنا يتبع حصر مستقبلات لا حساسية قرص' },
      { en: 'correct dose can still block airway receptors harmfully', ar: 'جرعة صحيحة قد تحصر مستقبلات مجرى هواء ضاراً' },
      { en: 'Correct — same beta receptors in airways mediate bronchospasm when blocked', ar: 'صحيح — مستقبلات بيتا نفسها بمجرى هواء تسبب تشنجاً عند حصرها' },
      { en: 'no second drug is needed to explain this effect', ar: 'لا دواء ثانياً لازم لتفسير هذا التأثير وحده' },
    ],
  },
  'q-L06-001-07': {
    vignette: { en: 'Nurse is about to give a drug she has never used.', ar: 'ممرضة على وشك إعطاء دواء لم تستخدمه قط.' },
    optionRationales: [
      { en: 'tablet colour identifies nothing and changes between makers', ar: 'لون قرص لا يعرف شيئاً ويتغير بين صانعين' },
      { en: 'other patients tell nothing about this indication or monitoring', ar: 'مرضى آخرون لا يخبرون عن استطباب أو مراقبة هنا' },
      { en: 'cost does not guide safe administration or observation', ar: 'تكلفة لا توجه إعطاء آمناً أو ملاحظة مريض' },
      { en: 'Correct — indication and monitoring define safe nursing preparation', ar: 'صحيح — استطباب ومراقبة يحددان تحضير تمريض آمن' },
    ],
  },
  'q-L06-001-08': {
    vignette: { en: 'Rash appears after a normal dose taken many times before.', ar: 'طفح يظهر بعد جرعة عادية أخذت مرات كثيرة قبلاً.' },
    optionRationales: [
      { en: 'Correct — adverse reactions can occur at any dose, often unpredictably', ar: 'صحيح — تفاعلات ضارة قد تحدث بأي جرعة وغالباً بلا توقع' },
      { en: 'overdose toxicity is only one kind of drug harm', ar: 'سمية جرعة زائدة نوع واحد فقط من ضرر دواء' },
      { en: 'adverse reactions range from mild to life-threatening severity', ar: 'تفاعلات ضارة تتراوح خفيفة إلى مهددة للحياة شدة' },
      { en: 'oral and topical drugs also cause adverse reactions', ar: 'أدوية فموية وموضعية أيضاً تسبب تفاعلات ضارة للمريض' },
    ],
  },
  'q-L06-001-09': {
    vignette: { en: 'Knowing a drug slows heart rate, nurse checks pulse first.', ar: 'معرفة دواء يبطئ نبضاً تجعل ممرضة تفحص نبض أولاً.' },
    optionRationales: [
      { en: 'mechanism never replaces checking dose, route and patient', ar: 'آلية لا تستبدل أبداً فحص جرعة وطريق ومريض' },
      { en: 'Correct — mechanism predicts benefit, harm and monitoring needed', ar: 'صحيح — آلية تتنبأ بفائدة وضرر ومراقبة لازمة' },
      { en: 'manufacturer identity adds nothing to clinical monitoring decisions', ar: 'هوية صانع لا تضيف شيئاً لقرارات مراقبة سريرية' },
      { en: 'consent and explanation remain required whatever mechanism is', ar: 'موافقة وشرح يبقيان مطلوبين مهما كانت آلية دواء' },
    ],
  },
  'q-L06-001-10': {
    vignette: { en: 'Patient recalls swelling from an unnamed white tablet years ago.', ar: 'مريض يتذكر تورماً من قرص أبيض مجهول قبل سنوات.' },
    optionRationales: [
      { en: 'dismissing history risks re-exposing patient to culprit drug', ar: 'تجاهل تاريخ يخاطر بإعادة تعريض مريض لدواء مسبب' },
      { en: 'giving and watching gambles with a possible serious reaction', ar: 'إعطاء ومراقبة مقامرة بتفاعل خطير محتمل للمريض' },
      { en: 'Correct — record unverified, investigate history, avoid similar agents meanwhile', ar: 'صحيح — سجل غير مؤكد وحقق تاريخ وتجنب مشابهات مؤقتاً' },
      { en: 'inventing a named allergy may block needed future treatment', ar: 'اختراع حساسية مسماة قد يحجب علاجاً مستقبلياً لازماً' },
    ],
  },
  'q-L06-001-11': {
    vignette: { en: 'Patient wonders why two blood pressure drugs are both prescribed.', ar: 'مريض يتساءل لماذا وصف دواءا ضغط دم معاً.' },
    optionRationales: [
      { en: 'dismissive answer undermines trust and adherence to treatment', ar: 'جواب مستخف يقوض ثقة والتزاماً بخطة علاج' },
      { en: 'advising one only contradicts prescription and endangers control', ar: 'نصح بواحد فقط يناقض وصفة ويهدد ضبط حالة' },
      { en: 'changing subject leaves concern unanswered and adherence weaker', ar: 'تغيير موضوع يترك قلقاً بلا جواب والتزاماً أضعف' },
      { en: 'Correct — explain differing mechanisms, check team if unsure', ar: 'صحيح — اشرح آليات مختلفة واسأل فريقاً إن شككت' },
    ],
  },
  'q-L06-001-12': {
    vignette: { en: 'Ward stocks two drugs whose names differ by one letter.', ar: 'جناح يخزن دواءين يختلف اسماهما بحرف واحد فقط.' },
    optionRationales: [
      { en: 'Correct — generic names, tall-man lettering and indication checks catch confusion', ar: 'صحيح — أسماء عامة وحروف مميزة وفحص استطباب يلتقط التباساً' },
      { en: 'label colours change and similar packaging misleads staff', ar: 'ألوان ملصقات تتغير وتغليف مشابه يضلل طاقماً' },
      { en: 'brand names multiply confusion across makers and countries', ar: 'أسماء تجارية تضاعف التباساً عبر صانعين وبلدان' },
      { en: 'patient confirmation cannot replace professional label checks', ar: 'تأكيد مريض لا يستبدل فحص ملصق مهني دقيق' },
    ],
  },
  // quiz-NV-L06-002 — Drug Absorption and Routes into the Body
  'q-L06-002-01': {
    vignette: { en: 'Tablet dissolves in gut, then drug appears in blood samples.', ar: 'قرص يذوب بأمعاء ثم يظهر دواء بعينات دم.' },
    optionRationales: [
      { en: 'blood to tissues is distribution, the step after absorption', ar: 'دم لأنسجة توزيع وهو خطوة بعد امتصاص' },
      { en: 'liver to bile is excretion route, not absorption', ar: 'كبد لصفراء طريق إفراز لا امتصاص دواء' },
      { en: 'Correct — absorption moves drug from administration site into bloodstream', ar: 'صحيح — امتصاص ينقل دواء من موقع إعطاء لمجرى دم' },
      { en: 'kidney to urine is excretion, removing drug from body', ar: 'كلية لبول إفراز يزيل دواء من جسم' },
    ],
  },
  'q-L06-002-02': {
    vignette: { en: 'Collapsed patient needs drug effect within moments, not minutes.', ar: 'مريض منهار يحتاج تأثير دواء بلحظات لا دقائق.' },
    optionRationales: [
      { en: 'oral route needs gut absorption and first-pass metabolism', ar: 'طريق فموي يحتاج امتصاص أمعاء واستقلاب مرور أول' },
      { en: 'subcutaneous depot absorbs slowly through tissue blood flow', ar: 'مستودع تحت جلد يمتص ببطء عبر تدفق نسيج' },
      { en: 'topical route acts locally with slow systemic entry', ar: 'طريق موضعي يعمل محلياً بدخول جهازي بطيء جداً' },
      { en: 'Correct — intravenous dose enters circulation directly, fully and fastest', ar: 'صحيح — جرعة وريدية تدخل دورة مباشرة كاملة وأسرع' },
    ],
  },
  'q-L06-002-03': {
    vignette: { en: 'Oral tablet passes stomach before blood levels start rising.', ar: 'قرص فموي يجتاز معدة قبل بدء ارتفاع مستويات دم.' },
    optionRationales: [
      { en: 'Correct — villi give small intestine vast absorptive surface area', ar: 'صحيح — زغابات تعطي أمعاء دقيقة مساحة امتصاص واسعة' },
      { en: 'stomach surface is small; mainly dissolution happens there', ar: 'سطح معدة صغير ويحدث ذوبان أساساً هناك' },
      { en: 'colon absorbs water well but few oral drugs', ar: 'قولون يمتص ماء جيداً لكن أدوية فموية قليلة' },
      { en: 'mouth contact is brief unless drug is sublingual', ar: 'تماس فم قصير إلا إن كان دواء تحت لسان' },
    ],
  },
  'q-L06-002-04': {
    vignette: { en: 'Chest pain eases quickly after tablet dissolves under tongue.', ar: 'ألم صدر يخف سريعاً بعد ذوبان قرص تحت لسان.' },
    optionRationales: [
      { en: 'taste is incidental; speed and bypass are purpose', ar: 'طعم عرضي وسرعة وتجاوز هما غرض أساسي' },
      { en: 'Correct — mucosal veins bypass gut and first-pass liver metabolism', ar: 'صحيح — أوردة مخاطية تتجاوز أمعاء واستقلاب كبد مرور أول' },
      { en: 'smaller dose is consequence, not main reason chosen', ar: 'جرعة أصغر نتيجة لا سبب رئيسي لاختيار طريق' },
      { en: 'sublingual route has no addiction-prevention property at all', ar: 'طريق تحت لسان لا خاصية منع إدمان له' },
    ],
  },
  'q-L06-002-05': {
    vignette: { en: 'Vomiting patient cannot keep any oral tablets down today.', ar: 'مريض يتقيأ لا يستطيع إبقاء أي أقراص فموية اليوم.' },
    optionRationales: [
      { en: 'crushing may destroy modified-release coating and still vomits', ar: 'سحق قد يدمر غلاف إطلاق معدل ويتقيأ أيضاً' },
      { en: 'giving anyway wastes dose and distresses vomiting patient', ar: 'إعطاء رغم ذلك يهدر جرعة ويزعج مريضاً يتقيأ' },
      { en: 'Correct — request alternative route; route doses differ and need order', ar: 'صحيح — اطلب طريقاً بديلاً فجرعات طرق تختلف وتحتاج أمراً' },
      { en: 'stopping everything may omit essential treatment without review', ar: 'إيقاف كل شيء قد يحذف علاجاً أساسياً دون مراجعة' },
    ],
  },
  'q-L06-002-06': {
    vignette: { en: 'Shocked patient has cold peripheries and weak subcutaneous drug effect.', ar: 'مريض صدمة أطرافه باردة وتأثير دواء تحت جلد ضعيف.' },
    optionRationales: [
      { en: 'acid destruction applies to gut, not subcutaneous tissue', ar: 'تدمير حمض يخص أمعاء لا نسيج تحت جلد' },
      { en: 'correct site still absorbs poorly without tissue perfusion', ar: 'موقع صحيح يمتص ضعيفاً أيضاً دون تروية نسيج' },
      { en: 'dose size is not issue; delivery to blood is', ar: 'حجم جرعة ليس مشكلة بل وصولها لدم' },
      { en: 'Correct — shock shunts blood away, reducing injection-site perfusion', ar: 'صحيح — صدمة تحول دم بعيداً فتقلل تروية موقع حقن' },
    ],
  },
  'q-L06-002-07': {
    vignette: { en: 'After a heavy meal, oral analgesia takes unusually long working.', ar: 'بعد وجبة ثقيلة يستغرق مسكن فموي طويلاً غير معتاد.' },
    optionRationales: [
      { en: 'Correct — delayed gastric emptying postpones arrival at absorptive intestine', ar: 'صحيح — تأخر إفراغ معدة يؤجل وصولاً لأمعاء ماصة' },
      { en: 'large surface area speeds absorption, not slows it', ar: 'مساحة سطح كبيرة تسرع امتصاصاً لا تبطئه أبداً' },
      { en: 'good blood supply carries drug away faster, aiding absorption', ar: 'إمداد دم جيد يحمل دواء أسرع فيساعد امتصاصاً' },
      { en: 'water helps dissolution and swallowing of oral tablets', ar: 'ماء يساعد ذوباناً وبلع أقراص فموية عادة' },
    ],
  },
  'q-L06-002-08': {
    vignette: { en: 'Tube-fed patient is prescribed a medicine normally taken orally.', ar: 'مريض تغذية أنبوبية وصف دواء يؤخذ فموياً عادة.' },
    optionRationales: [
      { en: 'mixing into feed risks binding, blockage and lost dose', ar: 'خلط بتغذية يخاطر بارتباط وانسداد وجرعة مفقودة' },
      { en: 'Correct — check formulation, give separately, flush tube before and after', ar: 'صحيح — افحص تركيبة وأعط منفصلاً واغسل أنبوباً قبل وبعد' },
      { en: 'intravenous form by tube is unlicensed and may harm', ar: 'شكل وريدي بأنبوب غير مرخص وقد يضر مريضاً' },
      { en: 'skipping dose omits treatment without prescriber review first', ar: 'تخطي جرعة يحذف علاجاً دون مراجعة واصف أولاً' },
    ],
  },
  'q-L06-002-09': {
    vignette: { en: 'Same drug is prescribed differently by mouth and by vein.', ar: 'دواء نفسه يوصف مختلفاً بالفم وبالوريد للمريض.' },
    optionRationales: [
      { en: 'colour change has no bearing on route dose', ar: 'تغير لون لا علاقة له بجرعة طريق إعطاء' },
      { en: 'packaging differences do not change amount reaching blood', ar: 'اختلافات تغليف لا تغير كمية واصلة لدم' },
      { en: 'Correct — bioavailability differs, so dose compensates for losses', ar: 'صحيح — توافر حيوي يختلف فتعوض جرعة عن فقد' },
      { en: 'preference may guide route, never dose amount itself', ar: 'تفضيل قد يوجه طريقاً لا كمية جرعة نفسها' },
    ],
  },
  'q-L06-002-10': {
    vignette: { en: 'Enteral feed binds a prescribed drug and lowers its absorption.', ar: 'تغذية معوية ترتبط دواء موصوفاً وتخفض امتصاصه بالمريض.' },
    optionRationales: [
      { en: 'mixing in feed maximises binding and dose loss', ar: 'خلط بتغذية يعظم ارتباطاً وفقد جرعة معاً' },
      { en: 'doubling dose guesses absorption and risks toxicity later', ar: 'مضاعفة جرعة تخمن امتصاصاً وتخاطر بسمية لاحقاً' },
      { en: 'permanent feed stop harms nutrition without solving timing', ar: 'إيقاف تغذية دائم يضر تغذية دون حل توقيت' },
      { en: 'Correct — pause feed and flush around dose as advised', ar: 'صحيح — أوقف تغذية واغسل حول جرعة حسب إرشاد' },
    ],
  },
  'q-L06-002-11': {
    vignette: { en: 'Ward round reviews whose oral medicines may not be absorbed.', ar: 'جولة جناح تراجع من قد لا تمتص أدويته فموياً.' },
    optionRationales: [
      { en: 'Correct — vomiting and diarrhoea shorten transit and lose dose', ar: 'صحيح — قيء وإسهال يقصران عبوراً ويفقدان جرعة' },
      { en: 'healed ulcer leaves gut absorption essentially normal again', ar: 'قرحة ملتئمة تترك امتصاص أمعاء طبيعياً أساساً مجدداً' },
      { en: 'normal diet supports predictable oral drug absorption usually', ar: 'غذاء عادي يدعم امتصاص دواء فموي متوقع عادة' },
      { en: 'mild reflux rarely prevents tablet absorption in gut', ar: 'ارتجاع خفيف نادراً يمنع امتصاص قرص بأمعاء' },
    ],
  },
  'q-L06-002-12': {
    vignette: { en: 'Patient struggles swallowing, so route choice needs careful thought.', ar: 'مريض يعاني بلعاً فيحتاج اختيار طريق تفكيراً حذراً.' },
    optionRationales: [
      { en: 'easiest route may be unsafe or ineffective here', ar: 'طريق أسهل قد يكون غير آمن أو فعال هنا' },
      { en: 'Correct — follow written order and patient tolerance, never substitute alone', ar: 'صحيح — اتبع أمراً مكتوباً وتحمل مريض ولا تستبدل وحدك' },
      { en: 'oral route regardless risks aspiration in unsafe swallow', ar: 'طريق فموي رغم كل شيء يخاطر بشفط بلع غير آمن' },
      { en: 'family views inform care but cannot authorise route', ar: 'آراء عائلة تفيد رعاية لكن لا تأذن بطريق' },
    ],
  },
  // quiz-NV-L06-003 — Drug Distribution and Protein Binding
  'q-L06-003-01': {
    vignette: { en: 'Injected drug reaches heart quickly but fat tissue much later.', ar: 'دواء محقون يصل قلباً سريعاً ونسيج دهن لاحقاً بكثير.' },
    optionRationales: [
      { en: 'tablet colour cannot influence where drug travels in body', ar: 'لون قرص لا يؤثر أين يسافر دواء بجسم' },
      { en: 'height alone ignores perfusion, membranes and protein binding', ar: 'طول وحده يتجاهل تروية وأغشية وارتباط بروتين' },
      { en: 'time of day is minor beside blood flow factors', ar: 'وقت يوم ثانوي بجانب عوامل تدفق دم' },
      { en: 'Correct — blood flow, tissue access and protein binding shape distribution', ar: 'صحيح — تدفق دم ووصول نسيج وارتباط بروتين تشكل توزيعاً' },
    ],
  },
  'q-L06-003-02': {
    vignette: { en: 'Intravenous sedative affects brain before muscle stores equilibrate fully.', ar: 'مهدئ وريدي يؤثر دماغاً قبل توازن مخازن عضلات كاملاً.' },
    optionRationales: [
      { en: 'Correct — brain, heart, liver and kidneys are best perfused', ar: 'صحيح — دماغ وقلب وكبد وكليتان أفضل تروية' },
      { en: 'fat and skin receive drug later, then release slowly', ar: 'دهن وجلد يستقبلان دواء لاحقاً ثم يطلقانه ببطء' },
      { en: 'bone and cartilage have poor blood supply comparatively', ar: 'عظم وغضروف إمداد دم ضعيف مقارنة بأعضاء' },
      { en: 'nails and hair are essentially outside distribution circulation', ar: 'أظافر وشعر خارج دورة توزيع أساساً تماماً' },
    ],
  },
  'q-L06-003-03': {
    vignette: { en: 'Blood levels are adequate yet brain infection is not improving.', ar: 'مستويات دم كافية لكن عدوى دماغ لا تتحسن.' },
    optionRationales: [
      { en: 'tight junctions exclude many drugs from brain tissue', ar: 'وصلات محكمة تستبعد أدوية كثيرة من نسيج دماغ' },
      { en: 'Correct — barrier limits entry, so some drugs cannot reach CNS', ar: 'صحيح — حاجز يحد دخولاً فبعض أدوية لا تصل جهازاً عصبياً' },
      { en: 'lipid-soluble drugs cross barrier and act centrally readily', ar: 'أدوية ذوابة دهن تعبر حاجزاً وتعمل مركزياً بسهولة' },
      { en: 'route does not override barrier properties of molecule', ar: 'طريق لا يتجاوز خصائص حاجز لجزيء دواء' },
    ],
  },
  'q-L06-003-04': {
    vignette: { en: 'Total level looks normal but patient shows strong drug effect.', ar: 'مستوى كلي يبدو طبيعياً لكن مريض يظهر تأثيراً قوياً.' },
    optionRationales: [
      { en: 'bound drug is trapped on albumin, inactive meanwhile', ar: 'دواء مرتبط محبوس ألبومين وغير فعال مؤقتاً' },
      { en: 'metabolised fraction is being broken down, not acting', ar: 'جزء مستقلب يكسر ولا يعمل على هدف' },
      { en: 'Correct — only unbound free drug leaves blood and acts', ar: 'صحيح — دواء حر غير مرتبط فقط يغادر دماً ويعمل' },
      { en: 'excreted fraction has left body and cannot act', ar: 'جزء مفرز غادر جسماً ولا يستطيع عملاً' },
    ],
  },
  'q-L06-003-05': {
    vignette: { en: 'Low albumin liver patient becomes unusually drowsy on standard therapy.', ar: 'مريض كبد ألبومين منخفض ينعس غير معتاد بعلاج قياسي.' },
    optionRationales: [
      { en: 'more free drug already; increasing dose worsens toxicity', ar: 'دواء حر أكثر أصلاً وزيادة جرعة تفاقم سمية' },
      { en: 'faster giving raises peak free drug and harm', ar: 'إعطاء أسرع يرفع ذروة دواء حر وضرراً' },
      { en: 'effect is stronger, not weaker, when binding falls', ar: 'تأثير أقوى لا أضعف عندما ينخفض ارتباط' },
      { en: 'Correct — monitor for toxicity at standard dose, report unusual effects', ar: 'صحيح — راقب سمية بجرعة قياسية وأبلغ تأثيرات غير معتادة' },
    ],
  },
  'q-L06-003-06': {
    vignette: { en: 'Team wants therapeutic level today, not after many maintenance doses.', ar: 'فريق يريد مستوى علاجياً اليوم لا بعد جرعات صيانة كثيرة.' },
    optionRationales: [
      { en: 'Correct — loading dose fills large distribution volume quickly', ar: 'صحيح — جرعة تحميل تملأ حجم توزيع كبير سريعاً' },
      { en: 'cost saving is not purpose of loading dose', ar: 'توفير تكلفة ليس غرض جرعة تحميل علاجية' },
      { en: 'loading increases, not removes, need for careful monitoring', ar: 'تحميل يزيد لا يزيل حاجة مراقبة حذرة' },
      { en: 'maintenance doses still follow to keep level steady', ar: 'جرعات صيانة تتبع أيضاً لإبقاء مستوى ثابتاً' },
    ],
  },
  'q-L06-003-07': {
    vignette: { en: 'Fat-soluble drug level stays low in patient with large adipose mass.', ar: 'مستوى دواء ذواب دهن منخفض بمريض كتلة دهنية كبيرة.' },
    optionRationales: [
      { en: 'low albumin raises free fraction, opposite problem here', ar: 'ألبومين منخفض يرفع جزءاً حراً عكس مشكلة هنا' },
      { en: 'Correct — larger fat compartment enlarges volume of distribution', ar: 'صحيح — حيز دهن أكبر يوسع حجم توزيع دواء' },
      { en: 'frail thin patient has smaller distribution volume instead', ar: 'مريض نحيف واهن حجم توزيعه أصغر بدلاً' },
      { en: 'oedema affects water-soluble drugs more than fat-soluble ones', ar: 'وذمة تؤثر أدوية ذوابة ماء أكثر من دهن' },
    ],
  },
  'q-L06-003-08': {
    vignette: { en: 'Patient sleeps seconds after intravenous sedative reaches cerebral circulation.', ar: 'مريض ينام ثوانٍ بعد وصول مهدئ وريدي لدورة دماغية.' },
    optionRationales: [
      { en: 'fat binding happens later and ends effect by redistribution', ar: 'ارتباط دهن يحدث لاحقاً وينهي تأثيراً بإعادة توزيع' },
      { en: 'excretion is far too slow to explain onset', ar: 'إفراز أبطأ بكثير لتفسير بدء تأثير سريع' },
      { en: 'Correct — high cerebral blood flow delivers drug almost immediately', ar: 'صحيح — تدفق دم دماغي عالٍ يوصل دواء فوراً تقريباً' },
      { en: 'protein binding still exists; perfusion explains speed here', ar: 'ارتباط بروتين موجود وتروية تفسر سرعة هنا' },
    ],
  },
  'q-L06-003-09': {
    vignette: { en: 'Frail older patient is oversedated by a dose others tolerate.', ar: 'مريض مسن واهن مفرط تهدئة بجرعة يتحملها آخرون.' },
    optionRationales: [
      { en: 'metabolism usually slows with age, prolonging drug effect', ar: 'استقلاب يبطأ عادة مع عمر فيطيل تأثير دواء' },
      { en: 'albumin often falls, reducing binding not increasing it', ar: 'ألبومين ينخفض غالباً فيقلل ارتباطاً لا يزيده' },
      { en: 'blood volume is not larger in frail ageing', ar: 'حجم دم ليس أكبر بشيخوخة واهنة عادة' },
      { en: 'Correct — less muscle and water means higher drug concentration', ar: 'صحيح — عضل وماء أقل يعني تركيز دواء أعلى' },
    ],
  },
  'q-L06-003-10': {
    vignette: { en: 'Adding second bound drug makes patient toxic without dose change.', ar: 'إضافة دواء مرتبط ثانٍ تجعل مريضاً ساماً دون تغيير جرعة.' },
    optionRationales: [
      { en: 'Correct — displacement from albumin raises free active fraction', ar: 'صحيح — إزاحة من ألبومين ترفع جزءاً حراً فعالاً' },
      { en: 'reduced absorption would lower levels, not cause toxicity', ar: 'امتصاص منخفض يخفض مستويات لا يسبب سمية' },
      { en: 'faster excretion would clear drug, opposing toxic rise', ar: 'إفراز أسرع يزيل دواء ويعارض ارتفاعاً ساماً' },
      { en: 'toxicity pattern fits displacement, not immune allergy signs', ar: 'نمط سمية يناسب إزاحة لا علامات حساسية مناعية' },
    ],
  },
  'q-L06-003-11': {
    vignette: { en: 'Meningitis antibiotic must reach cerebrospinal fluid to kill bacteria.', ar: 'مضاد التهاب سحايا يجب يصل سائلاً دماغياً لقتل بكتيريا.' },
    optionRationales: [
      { en: 'antibiotics differ greatly in barrier penetration ability overall', ar: 'مضادات تختلف كثيراً بقدرة اختراق حاجز عموماً' },
      { en: 'Correct — only crossing drugs reach infection site behind barrier', ar: 'صحيح — أدوية عابرة فقط تصل موقع عدوى خلف حاجز' },
      { en: 'inflammation loosens barrier somewhat, not blocks all drugs', ar: 'التهاب يرخي حاجزاً بعض الشيء لا يحجب كل أدوية' },
      { en: 'dose cannot compensate fully for non-penetrating drug choice', ar: 'جرعة لا تعوض كاملاً اختيار دواء غير مخترق' },
    ],
  },
  'q-L06-003-12': {
    vignette: { en: 'Same prescription sedates one patient and barely affects another.', ar: 'وصفة نفسها تهدئ مريضاً وتؤثر آخر بالكاد.' },
    optionRationales: [
      { en: 'distribution volume directly influences dose needed for level', ar: 'حجم توزيع يؤثر مباشرة جرعة لازمة لمستوى' },
      { en: 'perfusion, fat, water and binding all matter too', ar: 'تروية ودهن وماء وارتباط كلها مهمة أيضاً' },
      { en: 'Correct — same dose yields different concentrations in different patients', ar: 'صحيح — جرعة نفسها تعطي تراكيز مختلفة بمرضى مختلفين' },
      { en: 'binding changes free fraction and clinical effect clearly', ar: 'ارتباط يغير جزءاً حراً وتأثيراً سريرياً بوضوح' },
    ],
  },
  // quiz-NV-L06-004 — Drug Metabolism in the Liver
  'q-L06-004-01': {
    vignette: { en: 'Fat-soluble drug is converted before kidneys can excrete it.', ar: 'دواء ذواب دهن يحول قبل تستطيع كليتان إفرازه.' },
    optionRationales: [
      { en: 'Correct — metabolism usually inactivates and makes drug water-soluble', ar: 'صحيح — استقلاب يعطل عادة ويجعل دواء ذواب ماء' },
      { en: 'more fat-soluble product would be reabsorbed, not excreted', ar: 'منتج أكثر ذوبان دهن يعاد امتصاصه لا يفرز' },
      { en: 'molecular size change is not main metabolic purpose', ar: 'تغير حجم جزيئي ليس غرض استقلاب رئيسياً' },
      { en: 'metabolites leave liver in blood toward kidney excretion', ar: 'مستقلبات تغادر كبداً بدم نحو إفراز كلوي' },
    ],
  },
  'q-L06-004-02': {
    vignette: { en: 'Oral dose is far larger than intravenous dose of same drug.', ar: 'جرعة فموية أكبر بكثير من وريدية لدواء نفسه.' },
    optionRationales: [
      { en: 'first-pass delays and reduces oral effect, not speeds', ar: 'مرور أول يؤخر ويقلل تأثيراً فموياً لا يسرعه' },
      { en: 'Correct — liver removes part before systemic circulation is reached', ar: 'صحيح — كبد يزيل جزءاً قبل بلوغ دورة جهازية' },
      { en: 'liver disease reduces first-pass and raises oral levels', ar: 'مرض كبد يقلل مروراً أول ويرفع مستويات فموية' },
      { en: 'prodrugs are special cases, not explanation for all', ar: 'أدوية أولية حالات خاصة لا تفسير لكل أدوية' },
    ],
  },
  'q-L06-004-03': {
    vignette: { en: 'Starting rifampicin makes another long-term drug stop working well.', ar: 'بدء ريفامبيسين يجعل دواء طويل أمد آخر يتوقف عملاً جيداً.' },
    optionRationales: [
      { en: 'erythromycin inhibits enzymes, raising other drug levels instead', ar: 'إريثروميسين يثبط إنزيمات فيرفع مستويات أدوية أخرى بدلاً' },
      { en: 'ketoconazole is inhibitor, not classic enzyme inducer drug', ar: 'كيتوكونازول مثبط لا محفز إنزيم كلاسيكي معروف' },
      { en: 'Correct — rifampicin induces hepatic enzymes, speeding other drugs metabolism', ar: 'صحيح — ريفامبيسين يحفز إنزيمات كبد فيسرع استقلاب أدوية أخرى' },
      { en: 'grapefruit inhibits enzymes and raises levels, opposite effect', ar: 'جريب فروت يثبط إنزيمات ويرفع مستويات عكس تأثير' },
    ],
  },
  'q-L06-004-04': {
    vignette: { en: 'Inactive tablet becomes effective only after liver conversion occurs.', ar: 'قرص غير فعال يصبح فعالاً بعد تحول كبد فقط.' },
    optionRationales: [
      { en: 'prodrug depends on metabolism, so never-metabolised is wrong', ar: 'دواء أولي يعتمد استقلاباً فغير مستقلب أبداً خطأ' },
      { en: 'unchanged excretion would mean it never became active', ar: 'إفراز دون تغيير يعني لم يصبح فعالاً أبداً' },
      { en: 'active metabolite can still cause side effects normally', ar: 'مستقلب فعال قد يسبب آثاراً جانبية عادة أيضاً' },
      { en: 'Correct — prodrug becomes active after metabolic conversion in body', ar: 'صحيح — دواء أولي يصبح فعالاً بعد تحول استقلابي بجسم' },
    ],
  },
  'q-L06-004-05': {
    vignette: { en: 'Cirrhosis patient stays deeply asleep after standard sedative dose.', ar: 'مريض تشمع يبقى نائماً عميقاً بعد جرعة مهدئ قياسية.' },
    optionRationales: [
      { en: 'Correct — monitor excessive sedation from accumulation, report it promptly', ar: 'صحيح — راقب تهدئة مفرطة من تراكم وأبلغها سريعاً' },
      { en: 'increasing dose deepens accumulation and respiratory depression risk', ar: 'زيادة جرعة تعمق تراكماً وخطر تثبيط تنفس' },
      { en: 'route change does not fix impaired hepatic metabolism', ar: 'تغيير طريق لا يصلح استقلاب كبد معتلاً' },
      { en: 'effect is stronger and longer, not ineffective here', ar: 'تأثير أقوى وأطول لا غير فعال هنا' },
    ],
  },
  'q-L06-004-06': {
    vignette: { en: 'Daily grapefruit juice coincides with rising levels of prescribed drug.', ar: 'عصير جريب فروت يومي يوافق ارتفاع مستويات دواء موصوف.' },
    optionRationales: [
      { en: 'induction would lower levels; grapefruit does opposite here', ar: 'تحفيز يخفض مستويات وجريب فروت يفعل عكساً هنا' },
      { en: 'Correct — enzyme inhibition raises drug levels toward toxicity', ar: 'صحيح — تثبيط إنزيم يرفع مستويات دواء نحو سمية' },
      { en: 'interaction is well recognised and clinically important sometimes', ar: 'تفاعل معروف جيداً ومهم سريرياً أحياناً للمريض' },
      { en: 'taste change is irrelevant beside enzyme inhibition effect', ar: 'تغير طعم غير مهم بجانب تأثير تثبيط إنزيم' },
    ],
  },
  'q-L06-004-07': {
    vignette: { en: 'Cold remedy label lists paracetamol alongside prescribed paracetamol tablets.', ar: 'ملصق دواء برد يذكر باراسيتامول بجانب أقراص باراسيتامول موصوفة.' },
    optionRationales: [
      { en: 'ignoring duplicate ingredient risks liver-toxic total overdose', ar: 'تجاهل مكون مكرر يخاطر بجرعة زائدة سامة كبد' },
      { en: 'extra dose adds to hidden paracetamol already taken', ar: 'جرعة إضافية تضاف لباراسيتامول خفي مأخوذ أصلاً' },
      { en: 'Correct — total daily paracetamol from all sources must be counted', ar: 'صحيح — باراسيتامول يومي كلي من كل مصادر يجب حسابه' },
      { en: 'stopping all analgesia is unnecessary if total controlled', ar: 'إيقاف كل مسكنات غير لازم إن ضبط مجموع' },
    ],
  },
  'q-L06-004-08': {
    vignette: { en: 'Liver patient bruises easily and albumin keeps falling steadily.', ar: 'مريض كبد يكدم بسهولة وألبومين يستمر انخفاضاً بثبات.' },
    optionRationales: [
      { en: 'high platelets do not signal failing liver synthesis', ar: 'صفائح عالية لا تشير فشل تصنيع كبد' },
      { en: 'low white cells point elsewhere, not liver synthesis', ar: 'كريات بيضاء منخفضة تشير مكاناً آخر لا تصنيع كبد' },
      { en: 'raised potassium reflects kidney or drug issues mainly', ar: 'بوتاسيوم مرتفع يعكس كلية أو أدوية أساساً' },
      { en: 'Correct — rising INR and low albumin show failing liver synthesis', ar: 'صحيح — ارتفاع INR وألبومين منخفض يظهران فشل تصنيع كبد' },
    ],
  },
  'q-L06-004-09': {
    vignette: { en: 'Interaction emerges days after new enzyme-affecting medicine was started.', ar: 'تفاعل يظهر أياماً بعد بدء دواء مؤثر إنزيمات جديد.' },
    optionRationales: [
      { en: 'Correct — enzyme induction and inhibition develop gradually over days', ar: 'صحيح — تحفيز وتثبيط إنزيم يتطوران تدريجياً عبر أيام' },
      { en: 'absorption failure would act from first dose onward', ar: 'فشل امتصاص يعمل من أول جرعة فصاعداً' },
      { en: 'missed doses are possible but delay pattern fits enzymes', ar: 'جرعات فائتة ممكنة لكن نمط تأخر يناسب إنزيمات' },
      { en: 'many interactions build slowly as enzyme amounts change', ar: 'تفاعلات كثيرة تبنى ببطء مع تغير كميات إنزيم' },
    ],
  },
  'q-L06-004-10': {
    vignette: { en: 'Congested liver heart-failure patient becomes confused on usual opioid.', ar: 'مريض فشل قلب كبد محتقن يرتبك على أفيوني معتاد.' },
    optionRationales: [
      { en: 'more opioid worsens confusion and respiratory depression risk', ar: 'أفيوني أكثر يفاقم ارتباكاً وخطر تثبيط تنفس' },
      { en: 'Correct — consider accumulation from reduced metabolism and escalate', ar: 'صحيح — اعتبر تراكماً من استقلاب منخفض وصعّد' },
      { en: 'new confusion needs cause sought, not dementia assumed', ar: 'ارتباك جديد يحتاج سبباً لا افتراض خرف' },
      { en: 'stimulant masks problem without treating opioid accumulation', ar: 'منبه يخفي مشكلة دون علاج تراكم أفيوني' },
    ],
  },
  'q-L06-004-11': {
    vignette: { en: 'Clinic prioritises level monitoring for highest-risk drug patient.', ar: 'عيادة تعطي أولوية مراقبة مستويات لمريض دواء أعلى خطر.' },
    optionRationales: [
      { en: 'healed fracture alone creates no drug-level monitoring need', ar: 'كسر ملتئم وحده لا يخلق حاجة مراقبة مستويات' },
      { en: 'vitamin therapy rarely needs close level monitoring routinely', ar: 'علاج فيتامين نادراً يحتاج مراقبة مستويات وثيقة روتينياً' },
      { en: 'Correct — cirrhosis plus narrow therapeutic index is highest risk', ar: 'صحيح — تشمع مع مؤشر علاجي ضيق أعلى خطر' },
      { en: 'mild eczema does not impair drug metabolism meaningfully', ar: 'إكزيما خفيفة لا تعتل استقلاب دواء بشكل مهم' },
    ],
  },
  'q-L06-004-12': {
    vignette: { en: 'Prescriber reviews medicines for patient with advanced liver disease.', ar: 'واصف يراجع أدوية لمريض مرض كبد متقدم.' },
    optionRationales: [
      { en: 'standard doses may accumulate when hepatic clearance falls', ar: 'جرعات قياسية قد تتراكم عندما تنخفض تصفية كبد' },
      { en: 'avoiding all drugs denies needed treatment unnecessarily often', ar: 'تجنب كل أدوية يحرم علاجاً لازماً دون ضرورة غالباً' },
      { en: 'doubling dose invites toxicity in impaired liver metabolism', ar: 'مضاعفة جرعة تدعو سمية باستقلاب كبد معتل' },
      { en: 'Correct — start low, go slow, review effect, avoid duplicate paracetamol', ar: 'صحيح — ابدأ منخفضاً وتقدم ببطء وراجع تأثيراً وتجنب باراسيتامول مكرراً' },
    ],
  },
  // quiz-NV-L06-005 — Drug Excretion and Half-Life
  'q-L06-005-01': {
    vignette: { en: 'Chart notes half-life to predict how long sedation persists.', ar: 'مخطط يذكر عمر نصف للتنبؤ كم يستمر تهدئة.' },
    optionRationales: [
      { en: 'peak timing is absorption phase, not half-life definition', ar: 'توقيت ذروة طور امتصاص لا تعريف عمر نصف' },
      { en: 'Correct — half-life is time for amount to fall by half', ar: 'صحيح — عمر نصف وقت انخفاض كمية للنصف' },
      { en: 'absorption time describes entry, not elimination speed overall', ar: 'وقت امتصاص يصف دخولاً لا سرعة إطراح عموماً' },
      { en: 'prescription duration is administrative, unrelated to elimination kinetics', ar: 'مدة وصفة إدارية لا علاقة لها بحركية إطراح' },
    ],
  },
  'q-L06-005-02': {
    vignette: { en: 'Water-soluble metabolite appears mainly in urine collection bag.', ar: 'مستقلب ذواب ماء يظهر أساساً بكيس جمع بول.' },
    optionRationales: [
      { en: 'skin loss is minor route for most drugs', ar: 'فقد جلد طريق ثانوي لمعظم أدوية علاجية' },
      { en: 'lung excretes volatile agents, not most drug metabolites', ar: 'رئة تفرز عوامل متطايرة لا معظم مستقلبات أدوية' },
      { en: 'Correct — kidney filters water-soluble drugs and metabolites into urine', ar: 'صحيح — كلية ترشح أدوية ومستقلبات ذوابة ماء لبول' },
      { en: 'breast milk is minor route, though infant exposure matters', ar: 'حليب ثدي طريق ثانوي رغم أهمية تعرض رضيع' },
    ],
  },
  'q-L06-005-03': {
    vignette: { en: 'Daily dosing levels stop climbing after several half-lives pass.', ar: 'مستويات جرعات يومية تتوقف صعوداً بعد مرور أعمار نصف عدة.' },
    optionRationales: [
      { en: 'one half-life leaves levels still rising with repeats', ar: 'عمر نصف واحد يترك مستويات صاعدة مع تكرار' },
      { en: 'ten half-lives is elimination, far beyond steady state', ar: 'عشرة أعمار نصف إطراح أبعد بكثير من ثبات' },
      { en: 'one hour ignores half-life length of drug concerned', ar: 'ساعة واحدة تتجاهل طول عمر نصف دواء معني' },
      { en: 'Correct — four to five half-lives brings input equal to output', ar: 'صحيح — أربعة لخمسة أعمار نصف تجعل دخولاً يساوي خروجاً' },
    ],
  },
  'q-L06-005-04': {
    vignette: { en: 'Short half-life drug is stopped and team estimates washout.', ar: 'دواء عمر نصف قصير أوقف وفريق يقدر زوالاً.' },
    optionRationales: [
      { en: 'Correct — four to five short half-lives is about a day', ar: 'صحيح — أربعة لخمسة أعمار نصف قصيرة حوالي يوم' },
      { en: 'a week greatly overestimates washout for this drug', ar: 'أسبوع يبالغ كثيراً بتقدير زوال هذا دواء' },
      { en: 'a month would suit very long half-life drugs', ar: 'شهر يناسب أدوية عمر نصف طويل جداً' },
      { en: 'two hours is less than one half-life here', ar: 'ساعتان أقل من عمر نصف واحد هنا' },
    ],
  },
  'q-L06-005-05': {
    vignette: { en: 'Renal impairment patient is prescribed renally cleared antibiotic therapy.', ar: 'مريض قصور كلوي وصف علاج مضاد يصفى كلوياً.' },
    optionRationales: [
      { en: 'standard dose may accumulate to toxic levels quickly', ar: 'جرعة قياسية قد تتراكم لمستويات سامة سريعاً' },
      { en: 'Correct — check creatinine and eGFR, confirm dose adjustment first', ar: 'صحيح — افحص كرياتينين وeGFR وأكد تعديل جرعة أولاً' },
      { en: 'more frequent dosing worsens accumulation in renal impairment', ar: 'جرعات أكثر تكراراً تفاقم تراكماً بقصور كلوي' },
      { en: 'stopping all drugs omits needed treatment without review', ar: 'إيقاف كل أدوية يحذف علاجاً لازماً دون مراجعة' },
    ],
  },
  'q-L06-005-06': {
    vignette: { en: 'Missed dose matters more for one patient than another.', ar: 'جرعة فائتة تهم مريضاً أكثر من آخر.' },
    optionRationales: [
      { en: 'long half-life buffers a single missed dose well', ar: 'عمر نصف طويل يخفف جرعة فائتة واحدة جيداً' },
      { en: 'vitamin omission rarely causes rapid clinical deterioration alone', ar: 'حذف فيتامين نادراً يسبب تدهوراً سريرياً سريعاً وحده' },
      { en: 'Correct — short half-life level falls quickly below therapeutic range', ar: 'صحيح — مستوى عمر نصف قصير ينخفض سريعاً دون علاجي' },
      { en: 'weekly drug is designed around long half-life persistence', ar: 'دواء أسبوعي مصمم حول بقاء عمر نصف طويل' },
    ],
  },
  'q-L06-005-07': {
    vignette: { en: 'After dialysis session, drug level is lower than before.', ar: 'بعد جلسة غسيل مستوى دواء أقل مما قبل.' },
    optionRationales: [
      { en: 'dialysis removes from blood; absorption is gut process', ar: 'غسيل يزيل من دم وامتصاص عملية أمعاء' },
      { en: 'side-effect reduction is not reason for post-dialysis dose', ar: 'تقليل آثار جانبية ليس سبب جرعة بعد غسيل' },
      { en: 'timing follows measured removal, not mere ward habit', ar: 'توقيت يتبع إزالة مقاسة لا عادة جناح مجردة' },
      { en: 'Correct — dialysis filters drug out, so replacement may be needed', ar: 'صحيح — غسيل يرشح دواء خارجاً فقد يلزم تعويض' },
    ],
  },
  'q-L06-005-08': {
    vignette: { en: 'Urine output falls while creatinine climbs over two days.', ar: 'نتاج بول ينخفض بينما كرياتينين يصعد عبر يومين.' },
    optionRationales: [
      { en: 'Correct — falling output with rising creatinine signals reduced clearance', ar: 'صحيح — نتاج منخفض مع كرياتينين صاعد يشير تصفية منخفضة' },
      { en: 'normal output suggests clearance is preserved, not reduced', ar: 'نتاج طبيعي يقترح تصفية محفوظة لا منخفضة' },
      { en: 'stable weight alone says little about drug clearance', ar: 'وزن ثابت وحده يقول قليلاً عن تصفية دواء' },
      { en: 'mild headache is nonspecific and not clearance evidence', ar: 'صداع خفيف غير نوعي وليس دليل تصفية' },
    ],
  },
  'q-L06-005-09': {
    vignette: { en: 'Long half-life drug stopped recently before planned surgery date.', ar: 'دواء عمر نصف طويل أوقف حديثاً قبل جراحة مخططة.' },
    optionRationales: [
      { en: 'residual drug may still act during anaesthesia period', ar: 'دواء متبق قد يعمل أثناء فترة تخدير' },
      { en: 'Correct — count elapsed half-lives and confirm plan with team', ar: 'صحيح — احسب أعمار نصف منقضية وأكد خطة مع فريق' },
      { en: 'extra dose defeats washout purpose before surgery entirely', ar: 'جرعة إضافية تهزم غرض زوال قبل جراحة كلياً' },
      { en: 'restarting immediately reintroduces effect team wanted removed', ar: 'إعادة بدء فوراً تعيد تأثيراً أراد فريق إزالته' },
    ],
  },
  'q-L06-005-10': {
    vignette: { en: 'Creatinine doubles during renally cleared antibiotic course on ward.', ar: 'كرياتينين يتضاعف أثناء كورس مضاد يصفى كلوياً بجناح.' },
    optionRationales: [
      { en: 'same dose now risks toxic accumulation in kidney injury', ar: 'جرعة نفسها تخاطر تراكماً ساماً بإصابة كلية' },
      { en: 'increasing dose compounds accumulation as clearance falls further', ar: 'زيادة جرعة تضاعف تراكماً مع انخفاض تصفية أكثر' },
      { en: 'Correct — report worsening function, request dose review before next dose', ar: 'صحيح — أبلغ تدهور وظيفة واطلب مراجعة جرعة قبل تالية' },
      { en: 'early next dose raises peak before review happens', ar: 'جرعة تالية مبكرة ترفع ذروة قبل حدوث مراجعة' },
    ],
  },
  'q-L06-005-11': {
    vignette: { en: 'Two similar patients need quite different doses of same drug.', ar: 'مريضان متشابهان يحتاجان جرعات مختلفة جداً لدواء نفسه.' },
    optionRationales: [
      { en: 'brand alone does not explain pharmacokinetic differences between patients', ar: 'علامة وحدها لا تفسر اختلافات حركية بين مرضى' },
      { en: 'weight matters, but organs and binding matter too', ar: 'وزن مهم لكن أعضاء وارتباط مهمان أيضاً' },
      { en: 'route matters, yet patient physiology still varies greatly', ar: 'طريق مهم لكن وظائف مريض تختلف كثيراً أيضاً' },
      { en: 'Correct — absorption, distribution, metabolism and excretion all vary individually', ar: 'صحيح — امتصاص وتوزيع واستقلاب وإفراز كلها تختلف فردياً' },
    ],
  },
  'q-L06-005-12': {
    vignette: { en: 'Patient asks why daily dose stays same despite build-up.', ar: 'مريض يسأل لماذا جرعة يومية ثابتة رغم تراكم.' },
    optionRationales: [
      { en: 'Correct — at steady state daily input equals daily elimination', ar: 'صحيح — بحالة ثبات دخول يومي يساوي إطراحاً يومياً' },
      { en: 'some build-up occurs until steady state is reached', ar: 'بعض تراكم يحدث حتى بلوغ حالة ثبات' },
      { en: 'weekly increase is not how steady state works', ar: 'زيادة أسبوعية ليست كيفية عمل حالة ثبات' },
      { en: 'absorbed drug is exactly what reaches steady state', ar: 'دواء ممتص هو ما يبلغ حالة ثبات' },
    ],
  },
  // quiz-NV-L06-006 — Pharmacodynamics: Agonists and Antagonists
  'q-L06-006-01': {
    vignette: { en: 'Drug mimics natural messenger and switches receptor response on.', ar: 'دواء يحاكي رسولاً طبيعياً ويشغل استجابة مستقبل.' },
    optionRationales: [
      { en: 'blocking without response describes antagonist, not agonist action', ar: 'حصر دون استجابة يصف مضاداً لا فعل ناهض' },
      { en: 'receptors are occupied, not destroyed, by agonist drugs', ar: 'مستقبلات تشغل لا تدمر بأدوية ناهضة عادة' },
      { en: 'Correct — agonist binds receptor and produces a response', ar: 'صحيح — ناهض يرتبط مستقبلاً وينتج استجابة خلوية' },
      { en: 'agonist needs specific receptor target to act upon', ar: 'ناهض يحتاج هدف مستقبل نوعياً ليعمل عليه' },
    ],
  },
  'q-L06-006-02': {
    vignette: { en: 'Drug occupies receptor silently and messenger cannot act there.', ar: 'دواء يشغل مستقبلاً بصمت ورسول لا يستطيع عملاً هناك.' },
    optionRationales: [
      { en: 'stronger response is agonism, opposite of antagonist blockade', ar: 'استجابة أقوى ناهضية عكس حصر مضاد مستقبل' },
      { en: 'receptor numbers may adapt, but definition is blockade', ar: 'أعداد مستقبلات قد تتكيف لكن تعريف حصر' },
      { en: 'antagonists act at receptors, not only on enzymes', ar: 'مضادات تعمل بمستقبلات لا إنزيمات فقط أبداً' },
      { en: 'Correct — binds without response and prevents messenger binding', ar: 'صحيح — يرتبط دون استجابة ويمنع ارتباط رسول' },
    ],
  },
  'q-L06-006-03': {
    vignette: { en: 'Reliever inhaler opens tight airways during asthma attack quickly.', ar: 'بخاخ مسعف يفتح مجاري ضيقة أثناء نوبة ربو سريعاً.' },
    optionRationales: [
      { en: 'Correct — salbutamol activates beta-2 receptors, relaxing airway muscle', ar: 'صحيح — سالبوتامول ينشط مستقبلات بيتا-2 فيرخي عضل مجرى' },
      { en: 'antagonist there would worsen bronchospasm, not relieve it', ar: 'مضاد هناك يفاقم تشنجاً قصبياً لا يخففه' },
      { en: 'enzyme inhibition is not salbutamol mechanism of action', ar: 'تثبيط إنزيم ليس آلية عمل سالبوتامول' },
      { en: 'histamine blockade describes antihistamines, not reliever inhaler drug', ar: 'حصر هيستامين يصف مضادات هيستامين لا بخاخاً مسعفاً' },
    ],
  },
  'q-L06-006-04': {
    vignette: { en: 'Extra doses add tremor but breathing improves no further.', ar: 'جرعات إضافية تضيف رعاشاً لكن تنفس لا يتحسن أكثر.' },
    optionRationales: [
      { en: 'drug remains agonist; receptors are simply saturated already', ar: 'دواء يبقى ناهضاً ومستقبلات مشبعة أصلاً ببساطة' },
      { en: 'Correct — beyond ceiling, more drug adds harm without benefit', ar: 'صحيح — بعد سقف دواء أكثر يضيف ضرراً دون فائدة' },
      { en: 'absorption continues; response plateau is receptor saturation', ar: 'امتصاص يستمر وهضبة استجابة إشباع مستقبلات' },
      { en: 'doubling effect contradicts ceiling definition given in question', ar: 'مضاعفة تأثير تناقض تعريف سقف معطى بسؤال' },
    ],
  },
  'q-L06-006-05': {
    vignette: { en: 'Patient requests repeated extra reliever puffs beyond prescribed amount.', ar: 'مريض يطلب بخات مسعف إضافية متكررة فوق كمية موصوفة.' },
    optionRationales: [
      { en: 'unlimited puffs risk tremor, tachycardia and masked deterioration', ar: 'بخات غير محدودة تخاطر رعاشاً وتسارعاً وتدهوراً مقنعاً' },
      { en: 'silent refusal leaves uncontrolled symptoms unassessed and unsafe', ar: 'رفض صامت يترك أعراضاً غير مضبوطة بلا تقييم' },
      { en: 'Correct — explain ceiling effect, escalate poor symptom control', ar: 'صحيح — اشرح تأثير سقف وصعّد ضبط أعراض ضعيفاً' },
      { en: 'permanent doubling is prescriber decision after proper review', ar: 'مضاعفة دائمة قرار واصف بعد مراجعة مناسبة' },
    ],
  },
  'q-L06-006-06': {
    vignette: { en: 'Breathing restarts after antidote given for opioid respiratory depression.', ar: 'تنفس يستأنف بعد ترياق أعطي لتثبيط تنفس أفيوني.' },
    optionRationales: [
      { en: 'activating opioid receptors would deepen respiratory depression further', ar: 'تنشيط مستقبلات أفيونية يعمق تثبيط تنفس أكثر' },
      { en: 'metabolism speed is not naloxone reversal mechanism', ar: 'سرعة استقلاب ليست آلية عكس نالوكسون' },
      { en: 'naloxone is pure antagonist, not partial agonist drug', ar: 'نالوكسون مضاد نقي لا ناهض جزئي' },
      { en: 'Correct — blocks opioid receptors, displacing opioid and restoring breathing', ar: 'صحيح — يحصر مستقبلات أفيونية ويزيح أفيونياً ويعيد تنفساً' },
    ],
  },
  'q-L06-006-07': {
    vignette: { en: 'Shocked beta-blocked patient has surprisingly normal heart rate.', ar: 'مريض صدمة محصور بيتا نبض قلبه طبيعي مفاجئاً.' },
    optionRationales: [
      { en: 'Correct — beta-blockade blunts adrenaline driven compensatory tachycardia response', ar: 'صحيح — حصر بيتا يخفف تسارعاً تعويضياً مدفوعاً أدرينالين' },
      { en: 'beta-blockers lower, not raise, blood pressure generally overall', ar: 'حاصرات بيتا تخفض لا ترفع ضغط دم عموماً' },
      { en: 'cardiac blockade operates day and night, not nightly', ar: 'حصر قلبي يعمل ليلاً ونهاراً لا ليلياً فقط' },
      { en: 'heart rate control is central beta-blocker cardiac effect', ar: 'ضبط نبض تأثير قلبي مركزي لحاصر بيتا' },
    ],
  },
  'q-L06-006-08': {
    vignette: { en: 'Raising agonist concentration overcomes blockade at same receptor site.', ar: 'رفع تركيز ناهض يتغلب حصراً بموقع مستقبل نفسه.' },
    optionRationales: [
      { en: 'competitive antagonist binds reversibly at agonist receptor site', ar: 'مضاد تنافسي يرتبط عكسياً بموقع مستقبل ناهض' },
      { en: 'Correct — more agonist out-competes reversible competitive blockade eventually', ar: 'صحيح — ناهض أكثر ينافس حصراً تنافسياً عكسياً أخيراً' },
      { en: 'producing response would make it agonist, not antagonist', ar: 'إنتاج استجابة يجعله ناهضاً لا مضاد مستقبل' },
      { en: 'competition occurs wherever receptors exist, not kidney only', ar: 'منافسة تحدث أينما مستقبلات لا كلية فقط' },
    ],
  },
  'q-L06-006-09': {
    vignette: { en: 'Partial agonist added, total response falls despite more drug.', ar: 'ناهض جزئي أضيف فانخفضت استجابة كلية رغم دواء أكثر.' },
    optionRationales: [
      { en: 'lower intrinsic activity caps response below full agonist', ar: 'نشاط داخلي أقل يحد استجابة دون ناهض كامل' },
      { en: 'receptor occupation by partial agonist definitely changes response', ar: 'شغل مستقبل بناهض جزئي يغير استجابة حتماً' },
      { en: 'Correct — occupying receptors with weaker effect reduces total response', ar: 'صحيح — شغل مستقبلات بتأثير أضعف يقلل استجابة كلية' },
      { en: 'antidote action is drug-specific, not universal for all', ar: 'فعل ترياق نوعي لدواء لا شامل لكل' },
    ],
  },
  'q-L06-006-10': {
    vignette: { en: 'Bronchospasm follows starting non-selective beta-blocker for heart condition.', ar: 'تشنج قصبي يتبع بدء حاصر بيتا غير انتقائي لقلب.' },
    optionRationales: [
      { en: 'pattern fits receptor blockade rather than immune allergy', ar: 'نمط يناسب حصر مستقبلات لا حساسية مناعية' },
      { en: 'standard dose can block airway receptors in susceptible patients', ar: 'جرعة قياسية قد تحصر مستقبلات مجرى بمرضى حساسين' },
      { en: 'food interaction does not explain airway receptor blockade', ar: 'تفاعل طعام لا يفسر حصر مستقبلات مجرى هواء' },
      { en: 'Correct — beta-2 blockade in airways causes bronchospasm too', ar: 'صحيح — حصر بيتا-2 بمجاري هواء يسبب تشنجاً أيضاً' },
    ],
  },
  'q-L06-006-11': {
    vignette: { en: 'Nurse checks peak flow after reliever to judge effect.', ar: 'ممرضة تفحص ذروة تدفق بعد مسعف للحكم تأثير.' },
    optionRationales: [
      { en: 'Correct — target effect change evidences drug working as intended', ar: 'صحيح — تغير تأثير هدف يثبت عمل دواء مقصوداً' },
      { en: 'taking drug shows adherence, not physiological effect achieved', ar: 'أخذ دواء يظهر التزاماً لا تأثيراً وظيفياً محققاً' },
      { en: 'empty box proves supply used, not patient response', ar: 'علبة فارغة تثبت إمداداً مستخدماً لا استجابة مريض' },
      { en: 'charting records administration, never measures therapeutic outcome itself', ar: 'تسجيل يوثق إعطاء ولا يقيس نتيجة علاجية نفسه' },
    ],
  },
  'q-L06-006-12': {
    vignette: { en: 'Prescribed drug seems ineffective after several days of therapy.', ar: 'دواء موصوف يبدو غير فعال بعد أيام علاج عدة.' },
    optionRationales: [
      { en: 'doubling alone risks toxicity without finding cause first', ar: 'مضاعفة وحدها تخاطر سمية دون إيجاد سبب أولاً' },
      { en: 'Correct — assess adherence, absorption, interactions and dose before concluding', ar: 'صحيح — قيم التزاماً وامتصاصاً وتفاعلات وجرعة قبل استنتاج' },
      { en: 'changing drug yourself exceeds nursing prescribing authority limits', ar: 'تغيير دواء بنفسك يتجاوز حدود سلطة وصف تمريض' },
      { en: 'assuming non-compliance blames patient without evidence gathered first', ar: 'افتراض عدم التزام يلوم مريضاً دون دليل مجمع' },
    ],
  },
};
