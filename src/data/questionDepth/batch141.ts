/**
 * Phase 141 question depth, batch 141 — quiz-NV-L06-019 (Drugs Affecting the Gastrointestinal System), quiz-NV-L06-020 (High-Alert Medications: Recognition and Safeguards), quiz-NV-L06-021 (The Rights of Medication Administration), quiz-NV-L06-022 (Reading and Interpreting Medication Orders), quiz-NV-L06-023 (Medication Calculations: Dosage and Tablets), quiz-NV-L06-024 (Medication Calculations: IV Drip Rates).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH141_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L06-019 — Drugs Affecting the Gastrointestinal System
  'q-L06-019-01': {
    vignette: { en: 'Reflux patient takes acid suppression before breakfast each morning.', ar: 'مريض ارتجاع يأخذ كبت حمض قبل فطور كل صباح.' },
    optionRationales: [
      { en: 'bedtime only misses meal-activated pumps drug must bind', ar: 'وقت نوم فقط يفوت مضخات منشطة وجبة يجب ربطها' },
      { en: 'antacids are separate symptom relief, not required companion', ar: 'مضادات حموضة تخفيف أعراض منفصل لا رفيق لازم' },
      { en: 'alternate days under-treats unless prescriber specifically directs otherwise', ar: 'أيام متناوبة تعالج ناقصاً إلا وجه واصف خلافاً' },
      { en: 'Correct — before meal, usually morning, when pumps activate', ar: 'صحيح — قبل وجبة عادة صباحاً عندما تنشط مضخات' },
    ],
  },
  'q-L06-019-02': {
    vignette: { en: 'Antacid taken with other tablets reduces their expected effect.', ar: 'مضاد حموضة مع أقراص أخرى يقلل تأثيرها متوقعاً.' },
    optionRationales: [
      { en: 'Correct — antacids bind other drugs and raise gastric pH', ar: 'صحيح — مضادات حموضة ترتبط أدوية أخرى وترفع pH معدة' },
      { en: 'kidney clearance change is not antacid interaction mechanism', ar: 'تغير تصفية كلية ليس آلية تفاعل مضاد حموضة' },
      { en: 'metabolism speed is liver enzyme issue, not antacid binding', ar: 'سرعة استقلاب مسألة إنزيم كبد لا ارتباط مضاد حموضة' },
      { en: 'receptor blockade describes other classes, not antacid neutralisation', ar: 'حصر مستقبل يصف فئات أخرى لا معادلة مضاد حموضة' },
    ],
  },
  'q-L06-019-03': {
    vignette: { en: 'Chemotherapy patient needs prophylaxis against severe vomiting episodes.', ar: 'مريض علاج كيميائي يحتاج وقاية نوبات قيء شديدة.' },
    optionRationales: [
      { en: 'bulk laxatives treat constipation, not chemotherapy vomiting pathways', ar: 'ملينات كتلية تعالج إمساكاً لا مسارات قيء كيميائي' },
      { en: 'Correct — serotonin receptor antagonists block chemotherapy vomiting pathway', ar: 'صحيح — مضادات مستقبل سيروتونين تحصر مسار قيء كيميائي' },
      { en: 'acid suppression does not prevent chemotherapy induced emesis', ar: 'كبت حمض لا يمنع قيئاً مستحثاً علاجاً كيميائياً' },
      { en: 'antacids neutralise acid, not central vomiting signals', ar: 'مضادات حموضة تعادل حمضاً لا إشارات قيء مركزية' },
    ],
  },
  'q-L06-019-04': {
    vignette: { en: 'Facial twitching appears after metoclopramide antiemetic therapy started.', ar: 'ارتعاش وجه يظهر بعد بدء علاج ميتوكلوبراميد مضاد قيء.' },
    optionRationales: [
      { en: 'deafness points aminoglycosides, not metoclopramide dopamine blockade', ar: 'صمم يشير أمينوغليكوزيدات لا حصر دوبامين ميتوكلوبراميد' },
      { en: 'bradycardia is beta-blocker effect, not characteristic metoclopramide harm', ar: 'بطء قلب تأثير حاصر بيتا لا ضرر ميتوكلوبراميد مميز' },
      { en: 'Correct — dopamine blockade causes abnormal movements; drug is stopped', ar: 'صحيح — حصر دوبامين يسبب حركات غير طبيعية ويوقف دواء' },
      { en: 'hair loss belongs chemotherapy agents, not metoclopramide therapy', ar: 'تساقط شعر يخص عوامل كيميائية لا علاج ميتوكلوبراميد' },
    ],
  },
  'q-L06-019-05': {
    vignette: { en: 'Years of acid suppression, now fatigue and tingling feet.', ar: 'سنوات كبت حمض والآن تعب ووخز قدمين.' },
    optionRationales: [
      { en: 'iron overload is opposite; absorption falls with low acid', ar: 'حمل حديد زائد عكس وامتصاص ينخفض بحمض منخفض' },
      { en: 'calcium issues differ; deficiency monitoring is key here', ar: 'مسائل كالسيوم تختلف ومراقبة نقص مفتاح هنا' },
      { en: 'deafness is not consequence of long-term acid suppression', ar: 'صمم ليس نتيجة كبت حمض طويل أمد' },
      { en: 'Correct — reduced acid impairs vitamin B12 and magnesium absorption', ar: 'صحيح — حمض منخفض يعتل امتصاص فيتامين B12 ومغنيسيوم' },
    ],
  },
  'q-L06-019-06': {
    vignette: { en: 'Bloody diarrhoea with cramps after recent travel abroad.', ar: 'إسهال دموي مع مغص بعد سفر حديث خارجاً.' },
    optionRationales: [
      { en: 'Correct — avoid antidiarrhoeals, report for assessment and stool testing', ar: 'صحيح — تجنب مضادات إسهال وأبلغ تقييماً وفحص براز' },
      { en: 'loperamide slows bowel and may trap invasive toxin', ar: 'لوبيراميد يبطئ أمعاء وقد يحبس سماً غازياً' },
      { en: 'stimulant laxative worsens cramps and fluid loss further', ar: 'ملين منبه يفاقم مغصاً وفقد سوائل أكثر' },
      { en: 'restricting fluids worsens dehydration from bloody diarrhoea losses', ar: 'تقييد سوائل يفاقم جفافاً من فقد إسهال دموي' },
    ],
  },
  'q-L06-019-07': {
    vignette: { en: 'Constipated patient has distension, vomiting and absent bowel sounds.', ar: 'مريض إمساك انتفاخ وقيء وأصوات أمعاء غائبة.' },
    optionRationales: [
      { en: 'hair colour gives no information about bowel safety', ar: 'لون شعر لا يعطي معلومة سلامة أمعاء' },
      { en: 'Correct — check bowel sounds and possible obstruction before laxative', ar: 'صحيح — افحص أصوات أمعاء وانسداداً محتملاً قبل ملين' },
      { en: 'room temperature does not assess obstruction or ileus', ar: 'حرارة غرفة لا تقيم انسداداً أو علوصاً' },
      { en: 'visiting hours are irrelevant to laxative safety assessment', ar: 'ساعات زيارة غير مهمة لتقييم سلامة ملين' },
    ],
  },
  'q-L06-019-08': {
    vignette: { en: 'Confused cirrhosis patient needs ammonia lowering bowel regimen.', ar: 'مريض تشمع مرتبك يحتاج نظام أمعاء خافض أمونيا.' },
    optionRationales: [
      { en: 'bulk former alone does not trap ammonia adequately', ar: 'عامل كتلي وحده لا يحبس أمونيا كفاية' },
      { en: 'antidiarrhoeal retains ammonia-producing stool, worsening encephalopathy risk', ar: 'مضاد إسهال يحتفظ برازاً منتج أمونيا فيفاقم خطر اعتلال' },
      { en: 'Correct — lactulose acidifies colon, trapping ammonia in stool', ar: 'صحيح — لاكتولوز يحمض قولوناً فيحبس أمونيا ببراز' },
      { en: 'antacid alone does not lower ammonia absorption meaningfully', ar: 'مضاد حموضة وحده لا يخفض امتصاص أمونيا مهماً' },
    ],
  },
  'q-L06-019-09': {
    vignette: { en: 'Sucralfate coats ulcer but other medicines lose effect.', ar: 'سوكرالفات يغطي قرحة لكن أدوية أخرى تفقد تأثيراً.' },
    optionRationales: [
      { en: 'giving together lets coating bind and block absorption', ar: 'إعطاء معاً يسمح غطاء يرتبط ويحصر امتصاصاً' },
      { en: 'night-only timing ignores separation from other medicines need', ar: 'توقيت ليلي فقط يتجاهل حاجة فصل أدوية أخرى' },
      { en: 'antacids interfere with sucralfate coating action in stomach', ar: 'مضادات حموضة تتداخل فعل غطاء سوكرالفات بمعدة' },
      { en: 'Correct — time sucralfate apart from other medicines to protect absorption', ar: 'صحيح — وقت سوكرالفات بعيداً أدوية أخرى لحماية امتصاص' },
    ],
  },
  'q-L06-019-10': {
    vignette: { en: 'Opioid treated patient has chronic constipation and straining.', ar: 'مريض معالج أفيوني إمساك مزمن وحزق لديه.' },
    optionRationales: [
      { en: 'Correct — preventive bowel regimen, fluids, fibre, laxative and opioid review', ar: 'صحيح — نظام أمعاء وقائي وسوائل وألياف وملين ومراجعة أفيوني' },
      { en: 'as-needed only waits for predictable constipation to establish', ar: 'عند حاجة فقط ينتظر إمساكاً متوقعاً يترسخ' },
      { en: 'antidiarrhoeal worsens opioid slowed gut motility problem further', ar: 'مضاد إسهال يفاقم مشكلة حركة أمعاء بطيئة أفيونياً' },
      { en: 'no intervention risks impaction, pain and bowel obstruction', ar: 'لا تدخل يخاطر انحشاراً وألماً وانسداد أمعاء' },
    ],
  },
  'q-L06-019-11': {
    vignette: { en: 'Repeated vomiting patient becomes drowsy and dry mouthed.', ar: 'مريض قيء متكرر ينعس ويجف فمه.' },
    optionRationales: [
      { en: 'antiemetic alone misses dehydration and electrolyte loss danger', ar: 'مضاد قيء وحده يفوت خطر جفاف وفقد كهارل' },
      { en: 'Correct — assess electrolytes and fluid balance, escalate promptly', ar: 'صحيح — قيم كهارل وتوازن سوائل وصعّد سريعاً' },
      { en: 'oral fluids may not stay down or correct electrolytes', ar: 'سوائل فموية قد لا تبقى أو تصحح كهارل' },
      { en: 'ignoring drowsiness risks aspiration and worsening electrolyte disturbance', ar: 'تجاهل نعاس يخاطر شفطاً وتفاقم اضطراب كهارل' },
    ],
  },
  'q-L06-019-12': {
    vignette: { en: 'Several oral medicines plus antacid on same prescription chart.', ar: 'أدوية فموية عدة مع مضاد حموضة بمخطط وصفة نفسه.' },
    optionRationales: [
      { en: 'taking together maximises binding and lost drug effect', ar: 'أخذ معاً يعظم ارتباطاً وفقد تأثير دواء' },
      { en: 'stopping other drugs sacrifices needed treatment without review', ar: 'إيقاف أدوية أخرى يضحي علاجاً لازماً دون مراجعة' },
      { en: 'Correct — separate antacid by advised interval from other drugs', ar: 'صحيح — افصل مضاد حموضة بفاصل منصح عن أدوية أخرى' },
      { en: 'doubling antacid increases binding interaction, not protects absorption', ar: 'مضاعفة مضاد حموضة تزيد تفاعل ارتباط لا تحمي امتصاصاً' },
    ],
  },
  // quiz-NV-L06-020 — High-Alert Medications: Recognition and Safeguards
  'q-L06-020-01': {
    vignette: { en: 'Insulin and potassium carry extra safeguards on ward.', ar: 'أنسولين وبوتاسيوم يحملان ضمانات إضافية بجناح.' },
    optionRationales: [
      { en: 'Correct — heightened risk of significant harm when used in error', ar: 'صحيح — خطر مرتفع ضرر مهم عند استخدام خطأ' },
      { en: 'correct use is therapeutic; danger lies in errors', ar: 'استخدام صحيح علاجي وخطر يكمن بأخطاء' },
      { en: 'high-alert drugs are used in hospitals with safeguards', ar: 'أدوية تنبيه عالٍ تستخدم مستشفيات بضمانات' },
      { en: 'age group does not define high-alert medication status', ar: 'فئة عمر لا تعرف حالة دواء تنبيه عالٍ' },
    ],
  },
  'q-L06-020-02': {
    vignette: { en: 'Concentrated electrolyte ampoules stored separately from general stock.', ar: 'أمبولات كهارل مركزة مخزنة منفصلة مخزون عام.' },
    optionRationales: [
      { en: 'paracetamol is important but not classic high-alert concentrate', ar: 'باراسيتامول مهم لكن ليس مركز تنبيه عالٍ كلاسيكياً' },
      { en: 'Correct — concentrated potassium chloride bolus can cause fatal arrhythmia', ar: 'صحيح — دفعة كلوريد بوتاسيوم مركز قد تسبب اضطراباً قاتلاً' },
      { en: 'saline nasal spray carries minimal systemic harm risk', ar: 'بخاخ ملحي أنفي يحمل خطر ضرر جهازي ضئيل' },
      { en: 'vitamin tablet errors rarely cause immediate significant harm', ar: 'أخطاء قرص فيتامين نادراً تسبب ضرراً مهماً فورياً' },
    ],
  },
  'q-L06-020-03': {
    vignette: { en: 'Two nurses prepare insulin dose at medication trolley together.', ar: 'ممرضتان تحضران جرعة أنسولين بعربة أدوية معاً.' },
    optionRationales: [
      { en: 'agreeing aloud creates confirmation bias, not independent verification', ar: 'موافقة بصوت تخلق انحياز تأكيد لا تحققاً مستقلاً' },
      { en: 'same nurse twice repeats own blind spots unchecked', ar: 'ممرضة نفسها مرتين تكرر نقاط عماها دون فحص' },
      { en: 'Correct — each calculates separately, then results are compared', ar: 'صحيح — كل تحسب منفصلة ثم تقارن نتائج' },
      { en: 'later signature cannot prevent error before administration occurs', ar: 'توقيع لاحق لا يمنع خطأ قبل حدوث إعطاء' },
    ],
  },
  'q-L06-020-04': {
    vignette: { en: 'Paralysing agents kept apart from routine ward medicines.', ar: 'عوامل شل تبقى بعيدة أدوية جناح روتينية.' },
    optionRationales: [
      { en: 'cost has nothing to do with separate storage', ar: 'تكلفة لا علاقة لها تخزين منفصل' },
      { en: 'expiry management is general, not reason for segregation', ar: 'إدارة انتهاء عامة ليست سبب فصل تخزين' },
      { en: 'refrigeration alone does not explain locked separate storage', ar: 'تبريد وحده لا يفسر تخزيناً منفصلاً مقفلاً' },
      { en: 'Correct — accidental dose paralyses breathing in conscious patient', ar: 'صحيح — جرعة عرضية تشل تنفساً بمريض واعٍ' },
    ],
  },
  'q-L06-020-05': {
    vignette: { en: 'Double check calculations disagree at medication preparation bench.', ar: 'حسابات فحص مزدوج تختلف بمنضدة تحضير أدوية.' },
    optionRationales: [
      { en: 'Correct — stop and resolve discrepancy before giving anything', ar: 'صحيح — توقف وحل اختلافاً قبل إعطاء أي شيء' },
      { en: 'giving disputed calculation gambles patient safety on guesswork', ar: 'إعطاء حساب متنازع يقامر سلامة مريض بتخمين' },
      { en: 'half dose is arbitrary compromise, not verified calculation', ar: 'نصف جرعة تسوية اعتباطية لا حساب متحقق' },
      { en: 'patient cannot arbitrate professional dose calculation discrepancy', ar: 'مريض لا يحكم اختلاف حساب جرعة مهني' },
    ],
  },
  'q-L06-020-06': {
    vignette: { en: 'Potassium infusion prepared for patient with low level.', ar: 'تسريب بوتاسيوم حضر لمريض مستوى منخفض.' },
    optionRationales: [
      { en: 'bolus concentrated potassium can arrest heart immediately', ar: 'دفعة بوتاسيوم مركز قد توقف قلباً فوراً' },
      { en: 'Correct — dilute and infuse at controlled rate with monitoring', ar: 'صحيح — خفف وسرب بمعدل مضبوط مع مراقبة' },
      { en: 'intramuscular route causes tissue injury and erratic absorption', ar: 'طريق عضلي يسبب إصابة نسيج وامتصاصاً متقلباً' },
      { en: 'undiluted slowly still exposes vein and heart dangerously', ar: 'غير مخفف ببطء يعرض وريداً وقلباً خطيراً أيضاً' },
    ],
  },
  'q-L06-020-07': {
    vignette: { en: 'Smart pump alarms when programmed rate exceeds library limit.', ar: 'مضخة ذكية تنذر عندما معدل مبرمج يتجاوز حد مكتبة.' },
    optionRationales: [
      { en: 'pump is barrier layer; checks remain essential always', ar: 'مضخة طبقة حاجز وفحوص تبقى أساسية دائماً' },
      { en: 'diagnosis remains clinician responsibility, not pump library function', ar: 'تشخيص مسؤولية سريري لا وظيفة مكتبة مضخة' },
      { en: 'Correct — drug library warns doses and rates outside limits', ar: 'صحيح — مكتبة دواء تحذر جرعات ومعدلات خارج حدود' },
      { en: 'staffing needs are unchanged by smart pump technology', ar: 'حاجات طاقم لا تتغير تقنية مضخة ذكية' },
    ],
  },
  'q-L06-020-08': {
    vignette: { en: 'Opioid infusion patient drowsy with slow shallow breathing.', ar: 'مريض تسريب أفيوني نعسان تنفس بطيء ضحل.' },
    optionRationales: [
      { en: 'increasing rate deepens respiratory depression toward apnoea', ar: 'زيادة معدل تعمق تثبيط تنفس نحو انقطاعه' },
      { en: 'stimulant does not reverse opioid receptor respiratory depression', ar: 'منبه لا يعكس تثبيط تنفس مستقبل أفيوني' },
      { en: 'documenting and waiting allows hypoxia to worsen unchecked', ar: 'توثيق وانتظار يسمحان نقص أكسجة يتفاقم دون فحص' },
      { en: 'Correct — stop or reduce infusion, support breathing, escalate reversal', ar: 'صحيح — أوقف أو قلل تسريباً وادعم تنفساً وصعّد عكساً' },
    ],
  },
  'q-L06-020-09': {
    vignette: { en: 'Similar ampoules sit adjacent in emergency drug cupboard.', ar: 'أمبولات متشابهة تجلس متجاورة خزانة أدوية طوارئ.' },
    optionRationales: [
      { en: 'Correct — look-alike labelling invites wrong drug selection error', ar: 'صحيح — ملصقات متشابهة تدعو خطأ اختيار دواء خطأ' },
      { en: 'sunlight fading is minor beside selection error risk', ar: 'بهتان شمس ثانوي بجانب خطر خطأ اختيار' },
      { en: 'expense does not explain danger of similar packaging', ar: 'كلفة لا تفسر خطر تغليف متشابه' },
      { en: 'ward nurses selecting drugs are equally at risk', ar: 'ممرضات جناح يخترن أدوية بخطر مساوٍ أيضاً' },
    ],
  },
  'q-L06-020-10': {
    vignette: { en: 'Infusion running far faster than ordered rate discovered.', ar: 'تسريب يعمل أسرع بكثير معدل موصوف اكتشف.' },
    optionRationales: [
      { en: 'paperwork first delays stopping ongoing patient harm exposure', ar: 'أوراق أولاً تؤخر إيقاف تعرض ضرر مريض مستمر' },
      { en: 'Correct — stop infusion and assess patient before documentation', ar: 'صحيح — أوقف تسريباً وقيم مريضاً قبل توثيق' },
      { en: 'quiet word delays escalation and patient assessment needed', ar: 'كلمة هادئة تؤخر تصعيداً وتقييم مريض لازماً' },
      { en: 'waiting shift change leaves overdose running into patient', ar: 'انتظار تبديل وردية يترك جرعة زائدة تعمل بمريض' },
    ],
  },
  'q-L06-020-11': {
    vignette: { en: 'Unit reviews culture after high-alert near miss incident.', ar: 'وحدة تراجع ثقافة بعد حادثة تنبيه عالٍ وشيكة.' },
    optionRationales: [
      { en: 'punishment drives reporting underground and errors stay hidden', ar: 'عقاب يدفع إبلاغاً تحت أرض وأخطاء تبقى مخفية' },
      { en: 'memory reliance fails under workload, interruption and fatigue', ar: 'اعتماد ذاكرة يفشل تحت عبء ومقاطعة وتعب' },
      { en: 'Correct — non-punitive reporting, standard concentrations, consistent double checks', ar: 'صحيح — إبلاغ غير عقابي وتراكيز قياسية وفحص مزدوج ثابت' },
      { en: 'removing checks saves minutes but multiplies serious errors', ar: 'إزالة فحوص توفر دقائق لكن تضاعف أخطاء خطيرة' },
    ],
  },
  'q-L06-020-12': {
    vignette: { en: 'Patient watches two nurses check insulin before injection.', ar: 'مريض يراقب ممرضتين تفحصان أنسولين قبل حقنة.' },
    optionRationales: [
      { en: 'distrust framing undermines teamwork and patient confidence unnecessarily', ar: 'إطار عدم ثقة يقوض عمل فريق وثقة مريض' },
      { en: 'paperwork explanation misses safety reason patient asked about', ar: 'تفسير أوراق يفوت سبب سلامة سأل عنه مريض' },
      { en: 'double checking is slower; speed is not purpose', ar: 'فحص مزدوج أبطأ وسرعة ليست غرضاً' },
      { en: 'Correct — small insulin error can cause serious harm, checked together', ar: 'صحيح — خطأ أنسولين صغير قد يسبب ضرراً خطيراً فيفحص معاً' },
    ],
  },
  // quiz-NV-L06-021 — The Rights of Medication Administration
  'q-L06-021-01': {
    vignette: { en: 'Nurse identifies patient before giving morning oral medicines.', ar: 'ممرضة تعرف مريضاً قبل إعطاء أدوية فموية صباحية.' },
    optionRationales: [
      { en: 'full name is acceptable identifier when checked properly', ar: 'اسم كامل معرف مقبول عندما يفحص صحيحاً' },
      { en: 'Correct — bed number changes and is not patient-specific', ar: 'صحيح — رقم سرير يتغير وليس نوعياً مريض' },
      { en: 'date of birth is standard second identifier used', ar: 'تاريخ ميلاد معرف ثانٍ قياسي مستخدم' },
      { en: 'hospital number uniquely identifies patient across bed moves', ar: 'رقم مستشفى يعرف مريضاً فريداً عبر نقل سرير' },
    ],
  },
  'q-L06-021-02': {
    vignette: { en: 'Rights checked from cupboard removal through bedside administration.', ar: 'حقوق فحصت من إزالة خزانة حتى إعطاء سرير.' },
    optionRationales: [
      { en: 'bedside only misses selection and preparation errors earlier', ar: 'سرير فقط يفوت أخطاء اختيار وتحضير مبكرة' },
      { en: 'pharmacy only cannot verify right patient at administration', ar: 'صيدلية فقط لا تتحقق مريضاً صحيحاً عند إعطاء' },
      { en: 'Correct — removal, preparation and bedside each catch different errors', ar: 'صحيح — إزالة وتحضير وسرير كل يلتقط أخطاء مختلفة' },
      { en: 'end of shift checking is after harm could occur', ar: 'فحص نهاية وردية بعد ضرر قد يحدث' },
    ],
  },
  'q-L06-021-03': {
    vignette: { en: 'Modified-release tablet prescribed for patient with swallowing difficulty.', ar: 'قرص إطلاق معدل وصف لمريض صعوبة بلع.' },
    optionRationales: [
      { en: 'crushing destroys release coating causing dangerous drug surge', ar: 'سحق يدمر غطاء إطلاق فيسبب اندفاع دواء خطيراً' },
      { en: 'dissolving similarly destroys modified-release mechanism and dose control', ar: 'إذابة تدمر آلية إطلاق معدل وضبط جرعة أيضاً' },
      { en: 'chewing breaks matrix releasing whole dose at once', ar: 'مضغ يكسر مصفوفة فيطلق جرعة كاملة دفعة' },
      { en: 'Correct — swallow whole as instructed, never crush modified-release tablets', ar: 'صحيح — ابلع كاملاً كما أرشد ولا تسحق إطلاقاً معدلاً' },
    ],
  },
  'q-L06-021-04': {
    vignette: { en: 'Competent patient declines prescribed tablet after explanation given.', ar: 'مريض كفء يرفض قرصاً موصوفاً بعد شرح معطى.' },
    optionRationales: [
      { en: 'Correct — explain, document refusal and inform prescriber promptly', ar: 'صحيح — اشرح ووثق رفضاً وأعلم واصفاً سريعاً' },
      { en: 'giving anyway violates competent patient autonomy and consent', ar: 'إعطاء رغم ذلك ينتهك استقلالية مريض كفء وموافقة' },
      { en: 'hiding in food is covert medication without consent', ar: 'إخفاء بطعام دواء سري دون موافقة مريض' },
      { en: 'threatening coerces patient and destroys therapeutic trust relationship', ar: 'تهديد يكره مريضاً ويدمر علاقة ثقة علاجية' },
    ],
  },
  'q-L06-021-05': {
    vignette: { en: 'Handwritten order drug name cannot be read confidently.', ar: 'اسم دواء أمر مكتوب لا يقرأ بثقة.' },
    optionRationales: [
      { en: 'guessing likely drug risks wrong medicine reaching patient', ar: 'تخمين دواء مرجح يخاطر دواء خطأ يصل مريضاً' },
      { en: 'Correct — clarify illegible order with prescriber before giving', ar: 'صحيح — استوضح أمراً غير مقروء مع واصف قبل إعطاء' },
      { en: 'usual dose assumption ignores patient-specific prescribing intent entirely', ar: 'افتراض جرعة معتادة يتجاهل قصد وصف نوعي مريض' },
      { en: 'another patient cannot interpret prescription order safely ever', ar: 'مريض آخر لا يفسر أمر وصفة آمناً أبداً' },
    ],
  },
  'q-L06-021-06': {
    vignette: { en: 'Two ward patients share same surname on drug round.', ar: 'مريضا جناح يتشاركان لقباً نفسه بجولة أدوية.' },
    optionRationales: [
      { en: 'bed number changes when patients move between beds', ar: 'رقم سرير يتغير عندما ينتقل مرضى بين أسرة' },
      { en: 'age similarity or difference is unreliable identification method', ar: 'تشابه عمر أو اختلافه طريقة تعريف غير موثوقة' },
      { en: 'Correct — use two identifiers including hospital identification number', ar: 'صحيح — استخدم معرفين شاملين رقم تعريف مستشفى' },
      { en: 'visitor may misidentify patient and cannot verify prescription', ar: 'زائر قد يخطئ تعريف مريض ولا يتحقق وصفة' },
    ],
  },
  'q-L06-021-07': {
    vignette: { en: 'Meal tray arriving while insulin dose is due.', ar: 'صينية وجبة تصل بينما جرعة أنسولين مستحقة.' },
    optionRationales: [
      { en: 'vitamin timing is flexible within day for most patients', ar: 'توقيت فيتامين مرن بيوم لمعظم مرضى عادة' },
      { en: 'stool softener timing rarely affects immediate clinical outcome', ar: 'توقيت ملين براز نادراً يؤثر نتيجة سريرية فورية' },
      { en: 'calcium supplement window is wider than meal insulin', ar: 'نافذة مكمل كالسيوم أوسع أنسولين وجبة' },
      { en: 'Correct — insulin before meal must match food and glucose', ar: 'صحيح — أنسولين قبل وجبة يجب يطابق طعاماً وسكراً' },
    ],
  },
  'q-L06-021-08': {
    vignette: { en: 'Dose omitted because patient was away for scan.', ar: 'جرعة حذفت لأن مريض كان بعيداً فحصاً.' },
    optionRationales: [
      { en: 'Correct — document reason dose was not given', ar: 'صحيح — وثق سبب عدم إعطاء جرعة' },
      { en: 'no explanation leaves continuity and review impossible later', ar: 'لا تفسير يترك استمرارية ومراجعة مستحيلتين لاحقاً' },
      { en: 'next nurse name does not explain omission reason', ar: 'اسم ممرضة تالية لا يفسر سبب حذف' },
      { en: 'signature alone records who, not why omitted', ar: 'توقيع وحده يسجل من لا لماذا حذف' },
    ],
  },
  'q-L06-021-09': {
    vignette: { en: 'Nurse unsure prescribed dose is safe for renal function.', ar: 'ممرضة غير متأكدة جرعة موصوفة آمنة وظيفة كلوية.' },
    optionRationales: [
      { en: 'giving and watching exposes patient before safety verified', ar: 'إعطاء ومراقبة يعرضان مريضاً قبل تحقق سلامة' },
      { en: 'Correct — verify reference and clarify before giving dose', ar: 'صحيح — تحقق مرجعاً واستوضح قبل إعطاء جرعة' },
      { en: 'half dose guesses safety and may under-treat condition', ar: 'نصف جرعة يخمن سلامة وقد يعالج حالة ناقصاً' },
      { en: 'silent skipping omits treatment and hides safety concern', ar: 'تخطي صامت يحذف علاجاً ويخفي قلق سلامة' },
    ],
  },
  'q-L06-021-10': {
    vignette: { en: 'Patient says tablet looks different from usual one.', ar: 'مريض يقول قرص يبدو مختلفاً معتاداً لديه.' },
    optionRationales: [
      { en: 'reassuring and giving dismisses valuable patient safety observation', ar: 'طمأنة وإعطاء يستخفان ملاحظة سلامة مريض قيمة' },
      { en: 'giving two doubles unknown drug exposure without checking', ar: 'إعطاء اثنين يضاعف تعرض دواء مجهول دون فحص' },
      { en: 'Correct — stop, recheck drug and label against prescription, clarify', ar: 'صحيح — توقف وأعد فحص دواء وملصق مقابل وصفة واستوضح' },
      { en: 'silent discard hides possible dispensing error from system', ar: 'تخلص صامت يخفي خطأ صرف محتملاً عن نظام' },
    ],
  },
  'q-L06-021-11': {
    vignette: { en: 'Drug round reaches patient who moved beds overnight.', ar: 'جولة أدوية تصل مريضاً انتقل سريراً ليلاً.' },
    optionRationales: [
      { en: 'shift-start check cannot cover later bed moves safely', ar: 'فحص بدء وردية لا يغطي نقل سرير لاحقاً آمناً' },
      { en: 'bed number follows bed, not patient who moved', ar: 'رقم سرير يتبع سريراً لا مريضاً انتقل' },
      { en: 'relative identification is informal and error prone method', ar: 'تعريف قريب غير رسمي وطريقة عرضة خطأ' },
      { en: 'Correct — two identifiers at bedside against wristband every time', ar: 'صحيح — معرفان بجانب سرير مقابل سوار كل مرة' },
    ],
  },
  'q-L06-021-12': {
    vignette: { en: 'Prescribed drug appears contraindicated by patient allergy record.', ar: 'دواء موصوف يبدو ممنوعاً بسجل حساسية مريض.' },
    optionRationales: [
      { en: 'Correct — raise concern and escalate rather than give it', ar: 'صحيح — اثير قلقاً وصعّد بدل إعطائه' },
      { en: 'giving then documenting exposes patient to preventable harm', ar: 'إعطاء ثم توثيق يعرض مريضاً ضرراً قابل منع' },
      { en: 'half dose still triggers allergy or contraindication harm', ar: 'نصف جرعة يحفز حساسية أو ضرر مانع أيضاً' },
      { en: 'patient decision cannot override professional contraindication safety duty', ar: 'قرار مريض لا يتجاوز واجب سلامة مانع مهني' },
    ],
  },
  // quiz-NV-L06-022 — Reading and Interpreting Medication Orders
  'q-L06-022-01': {
    vignette: { en: 'Prescription missing route and frequency reaches medication trolley.', ar: 'وصفة تفتقر طريقاً وتكراراً تصل عربة أدوية.' },
    optionRationales: [
      { en: 'drug name alone leaves dose, route and timing ambiguous', ar: 'اسم دواء وحده يترك جرعة وطريقاً وتوقيتاً غامضاً' },
      { en: 'diagnosis alone gives no administration instruction to follow', ar: 'تشخيص وحده لا يعطي تعليمات إعطاء تتبع' },
      { en: 'Correct — drug, dose with units, route, frequency and signature required', ar: 'صحيح — دواء وجرعة بوحدات وطريق وتكرار وتوقيع مطلوبة' },
      { en: 'pharmacy name does not make order clinically complete', ar: 'اسم صيدلية لا يجعل أمراً كاملاً سريرياً' },
    ],
  },
  'q-L06-022-02': {
    vignette: { en: 'Abbreviation on insulin order could be misread dangerously.', ar: 'اختصار أمر أنسولين قد يقرأ خطأ خطيراً.' },
    optionRationales: [
      { en: 'standard unit abbreviation is accepted when written clearly', ar: 'اختصار وحدة قياسي مقبول عندما يكتب بوضوح' },
      { en: 'volume abbreviation is standard and unambiguous in orders', ar: 'اختصار حجم قياسي وغير غامض بأوامر' },
      { en: 'oral route abbreviation is recognised standard prescribing shorthand', ar: 'اختصار طريق فموي اختزال وصف قياسي معروف' },
      { en: 'Correct — single letter for units misreads as extra digit', ar: 'صحيح — حرف واحد وحدات يقرأ رقماً إضافياً خطأ' },
    ],
  },
  'q-L06-022-03': {
    vignette: { en: 'Trailing zero after decimal point on handwritten order.', ar: 'صفر لاحق بعد علامة عشرية بأمر مكتوب يدوياً.' },
    optionRationales: [
      { en: 'Correct — missed decimal point invites tenfold dose misreading', ar: 'صحيح — علامة عشرية فائتة تدعو قراءة جرعة عشرة أضعاف' },
      { en: 'size itself is not danger; notation invites error', ar: 'حجم نفسه ليس خطراً وترميز يدعو خطأ' },
      { en: 'measurability is fine; readability is safety problem', ar: 'قابلية قياس جيدة وقابلية قراءة مشكلة سلامة' },
      { en: 'dose is real; trailing zero makes it dangerous', ar: 'جرعة حقيقية وصفر لاحق يجعلها خطيرة' },
    ],
  },
  'q-L06-022-04': {
    vignette: { en: 'Illegible handwriting on new medication order chart entry.', ar: 'خط يد غير مقروء بمدخل مخطط أمر دواء جديد.' },
    optionRationales: [
      { en: 'context guessing risks wrong drug, dose or route', ar: 'تخمين سياق يخاطر دواء أو جرعة أو طريق خطأ' },
      { en: 'Correct — clarify illegible order with prescriber before giving', ar: 'صحيح — استوضح أمراً غير مقروء مع واصف قبل إعطاء' },
      { en: 'usual dose assumption replaces prescriber intent with guesswork', ar: 'افتراض جرعة معتادة يستبدل قصد واصف تخميناً' },
      { en: 'ignoring order omits treatment and hides communication failure', ar: 'تجاهل أمر يحذف علاجاً ويخفي فشل تواصل' },
    ],
  },
  'q-L06-022-05': {
    vignette: { en: 'Telephone verbal order received during emergency ward situation.', ar: 'أمر شفهي هاتفي استلم أثناء حالة جناح طارئة.' },
    optionRationales: [
      { en: 'unwritten order leaves no record or verification trail', ar: 'أمر غير مكتوب يترك لا سجل أو تحقق' },
      { en: 'colleague memory is unreliable and not documented order', ar: 'ذاكرة زميل غير موثوقة وليست أمراً موثقاً' },
      { en: 'Correct — write down, read back fully, then obtain signature', ar: 'صحيح — اكتب واقرأ عائداً كاملاً ثم احصل توقيعاً' },
      { en: 'waiting round delays urgent treatment verbal order intended', ar: 'انتظار جولة يؤخر علاجاً عاجلاً قصده أمر شفهي' },
    ],
  },
  'q-L06-022-06': {
    vignette: { en: 'As-needed order lacks maximum dose and frequency limits.', ar: 'أمر عند حاجة يفتقر حدود جرعة قصوى وتكرار.' },
    optionRationales: [
      { en: 'unlimited as-needed giving risks cumulative toxicity without boundary', ar: 'إعطاء غير محدود عند حاجة يخاطر سمية متراكمة' },
      { en: 'once only may under-treat and still lacks clarification', ar: 'مرة فقط قد تعالج ناقصاً وتفتقر استيضاحاً أيضاً' },
      { en: 'hourly invented frequency has no prescriber authority behind it', ar: 'تكرار ساعي مخترع لا سلطة واصف خلفه' },
      { en: 'Correct — clarify maximum dose and frequency before giving', ar: 'صحيح — استوضح جرعة قصوى وتكراراً قبل إعطاء' },
    ],
  },
  'q-L06-022-07': {
    vignette: { en: 'Nurse spots error in prescribed medication order details.', ar: 'ممرضة تلاحظ خطأ تفاصيل أمر دواء موصوف.' },
    optionRationales: [
      { en: 'Correct — prescriber corrects order; nurse reports and clarifies', ar: 'صحيح — واصف يصحح أمراً وممرضة تبلغ وتستوضح' },
      { en: 'nurse editing order exceeds prescribing authority and accountability', ar: 'تحرير ممرضة أمراً يتجاوز سلطة وصف ومساءلة' },
      { en: 'pharmacist advises and queries, prescriber authorises order change', ar: 'صيدلي ينصح ويستفسر وواصف يأذن تغيير أمر' },
      { en: 'patient cannot amend prescription order legally or safely', ar: 'مريض لا يعدل أمر وصفة قانونياً أو آمناً' },
    ],
  },
  'q-L06-022-08': {
    vignette: { en: 'Nurse-led protocol criteria checked before supplying treatment independently.', ar: 'معايير بروتوكول تقوده ممرضة فحصت قبل توريد علاج مستقلاً.' },
    optionRationales: [
      { en: 'acting before reading risks treating excluded unsafe patient', ar: 'فعل قبل قراءة يخاطر علاج مريض مستبعد غير آمن' },
      { en: 'Correct — read criteria and exclusions before acting under protocol', ar: 'صحيح — اقرأ معايير واستبعادات قبل فعل ببروتوكول' },
      { en: 'patient preference does not replace protocol exclusion screening', ar: 'تفضيل مريض لا يستبدل فحص استبعاد بروتوكول' },
      { en: 'ignoring exclusions removes safety boundary protocol depends on', ar: 'تجاهل استبعادات يزيل حد سلامة يعتمد بروتوكول عليه' },
    ],
  },
  'q-L06-022-09': {
    vignette: { en: 'Ordered antibiotic matches documented patient allergy band warning.', ar: 'مضاد موصوف يطابق تحذير سوار حساسية مريض موثقة.' },
    optionRationales: [
      { en: 'giving and observing risks anaphylaxis from known allergy', ar: 'إعطاء ومراقبة يخاطران صدمة تحسسية حساسية معروفة' },
      { en: 'half dose still exposes allergic patient to trigger', ar: 'نصف جرعة يعرض مريضاً حساساً محفزاً أيضاً' },
      { en: 'Correct — withhold allergic drug and escalate to prescriber', ar: 'صحيح — احجب دواء حساساً وصعّد لواصف' },
      { en: 'family cannot override documented allergy safety record', ar: 'عائلة لا تتجاوز سجل سلامة حساسية موثقاً' },
    ],
  },
  'q-L06-022-10': {
    vignette: { en: 'Electronic prescription opened under neighbouring patient profile accidentally.', ar: 'وصفة إلكترونية فتحت ملف مريض مجاور عرضياً.' },
    optionRationales: [
      { en: 'system display does not override bedside identity verification', ar: 'عرض نظام لا يتجاوز تحقق هوية جانب سرير' },
      { en: 'giving both doubles wrong-patient error to two people', ar: 'إعطاء كليهما يضاعف خطأ مريض خطأ شخصين' },
      { en: 'discarding silently hides selection error and omitted treatment', ar: 'تخلص صامت يخفي خطأ اختيار وعلاجاً محذوفاً' },
      { en: 'Correct — stop, verify identity and clarify before giving', ar: 'صحيح — توقف وتحقق هوية واستوضح قبل إعطاء' },
    ],
  },
  'q-L06-022-11': {
    vignette: { en: 'Transcribed order ready, original prescription available for comparison.', ar: 'أمر منسوخ جاهز ووصفة أصلية متاحة مقارنة.' },
    optionRationales: [
      { en: 'Correct — independently check transcription against original order first', ar: 'صحيح — افحص نسخاً مستقلاً مقابل أمر أصلي أولاً' },
      { en: 'trusting transcription lets copy errors reach patient unchecked', ar: 'ثقة نسخ تسمح أخطاء نسخ تصل مريضاً دون فحص' },
      { en: 'smaller dose guesses error direction without verifying original', ar: 'جرعة أصغر تخمن اتجاه خطأ دون تحقق أصلي' },
      { en: 'checking later is after patient already received dose', ar: 'فحص لاحقاً بعد مريض استلم جرعة أصلاً' },
    ],
  },
  'q-L06-022-12': {
    vignette: { en: 'Tenfold dose error spotted before administration to patient.', ar: 'خطأ جرعة عشرة أضعاف لوحظ قبل إعطاء مريض.' },
    optionRationales: [
      { en: 'giving and monitoring exposes patient to known overdose', ar: 'إعطاء ومراقبة يعرضان مريضاً جرعة زائدة معروفة' },
      { en: 'Correct — hold dose, clarify prescriber, report through incident system', ar: 'صحيح — احجب جرعة واستوضح واصفاً وأبلغ نظام حوادث' },
      { en: 'keeping quiet leaves system cause free to recur', ar: 'سكوت يترك سبب نظام حراً يتكرر' },
      { en: 'quarter dose invents correction without prescriber order authority', ar: 'ربع جرعة يخترع تصحيحاً دون سلطة أمر واصف' },
    ],
  },
  // quiz-NV-L06-023 — Medication Calculations: Dosage and Tablets
  'q-L06-023-01': {
    vignette: { en: 'Liquid medicine volume calculated from ordered amount and stock strength.', ar: 'حجم دواء سائل حسب من كمية موصوفة وقوة مخزون.' },
    optionRationales: [
      { en: 'whole stock volume would give double ordered amount here', ar: 'حجم مخزون كامل يعطي ضعف كمية موصوفة هنا' },
      { en: 'that volume multiplies error far beyond ordered amount', ar: 'ذلك حجم يضاعف خطأ بعيداً فوق كمية موصوفة' },
      { en: 'that volume gives only quarter of ordered amount', ar: 'ذلك حجم يعطي ربع كمية موصوفة فقط' },
      { en: 'Correct — ordered over stock, times stock volume, gives half', ar: 'صحيح — موصوف على مخزون مضروباً حجم مخزون يعطي نصفاً' },
    ],
  },
  'q-L06-023-02': {
    vignette: { en: 'Unit conversion checked before calculating tablet dose amount.', ar: 'تحويل وحدة فحص قبل حساب كمية جرعة قرص.' },
    optionRationales: [
      { en: 'Correct — gram to smaller unit step is thousandfold metric conversion', ar: 'صحيح — خطوة غرام لوحدة أصغر تحويل متري ألف ضعف' },
      { en: 'hundredfold step understates conversion and underdoses patient greatly', ar: 'خطوة مئة ضعف تقلل تحويلاً وتنقص جرعة مريض كثيراً' },
      { en: 'tenfold step confuses metric prefixes and dose calculation', ar: 'خطوة عشرة أضعاف تشوش بادئات مترية وحساب جرعة' },
      { en: 'that step overstates conversion tenfold beyond metric definition', ar: 'تلك خطوة تبالغ تحويلاً عشرة أضعاف فوق تعريف متري' },
    ],
  },
  'q-L06-023-03': {
    vignette: { en: 'Percentage solution label interpreted before drawing up medicine.', ar: 'ملصق محلول مئوي فسر قبل سحب دواء.' },
    optionRationales: [
      { en: 'that reading understates percentage strength by thousandfold factor', ar: 'تلك قراءة تقلل قوة مئوية عامل ألف ضعف' },
      { en: 'Correct — percentage means grams of solute per hundred volume', ar: 'صحيح — مئوية تعني غرامات مذاب لكل مئة حجم' },
      { en: 'that reading concentrates solution hundredfold beyond label meaning', ar: 'تلك قراءة تركز محلولاً مئة ضعف فوق معنى ملصق' },
      { en: 'that reading describes tenfold stronger percentage solution instead', ar: 'تلك قراءة تصف محلولاً مئوياً أقوى عشرة أضعاف بدلاً' },
    ],
  },
  'q-L06-023-04': {
    vignette: { en: 'Nurse estimates expected volume before using calculator result.', ar: 'ممرضة تقدر حجماً متوقعاً قبل استخدام نتيجة آلة حاسبة.' },
    optionRationales: [
      { en: 'rounding stock first introduces error before calculation begins', ar: 'تقريب مخزون أولاً يدخل خطأ قبل بدء حساب' },
      { en: 'skipping units invites conversion and decimal place errors', ar: 'تخطي وحدات يدعو أخطاء تحويل ومنزلة عشرية' },
      { en: 'Correct — estimate first catches tenfold errors in calculated answer', ar: 'صحيح — تقدير أولاً يلتقط أخطاء عشرة أضعاف إجابة محسوبة' },
      { en: 'patient cannot verify professional dose calculation expected magnitude', ar: 'مريض لا يتحقق مقدار متوقع حساب جرعة مهني' },
    ],
  },
  'q-L06-023-05': {
    vignette: { en: 'Small ordered amount drawn from stronger stock solution vial.', ar: 'كمية موصوفة صغيرة سحبت قارورة محلول مخزون أقوى.' },
    optionRationales: [
      { en: 'that volume gives several times ordered amount instead', ar: 'ذلك حجم يعطي مرات عدة كمية موصوفة بدلاً' },
      { en: 'that volume vastly exceeds ordered fraction of stock', ar: 'ذلك حجم يتجاوز كثيراً جزء موصوف من مخزون' },
      { en: 'matching numerals ignores different units and stock strength', ar: 'مطابقة أرقام تتجاهل وحدات مختلفة وقوة مخزون' },
      { en: 'Correct — ordered is one fifth of stock strength volume', ar: 'صحيح — موصوف خمس حجم قوة مخزون' },
    ],
  },
  'q-L06-023-06': {
    vignette: { en: 'Weight-based prescription needs current measured patient weight documented.', ar: 'وصفة حسب وزن تحتاج وزن مريض مقاس حالياً موثقاً.' },
    optionRationales: [
      { en: 'Correct — weigh patient, use weight type protocol specifies', ar: 'صحيح — زن مريضاً واستخدم نوع وزن يحدده بروتوكول' },
      { en: 'estimated weight can shift calculated dose dangerously wrong', ar: 'وزن مقدر قد يحول جرعة محسوبة خطأ خطيراً' },
      { en: 'previous patient weight is wrong-patient data entirely here', ar: 'وزن مريض سابق بيانات مريض خطأ كلياً هنا' },
      { en: 'rounded guess ignores actual versus adjusted weight distinction', ar: 'تخمين مقرب يتجاهل تمييز وزن فعلي مقابل معدل' },
    ],
  },
  'q-L06-023-07': {
    vignette: { en: 'Calculated volume exceeds contents of single available vial.', ar: 'حجم محسوب يتجاوز محتويات قارورة متاحة واحدة.' },
    optionRationales: [
      { en: 'giving what fits underdoses without resolving calculation error', ar: 'إعطاء ما يتسع ينقص جرعة دون حل خطأ حساب' },
      { en: 'Correct — impossible volume signals error; stop and recheck order', ar: 'صحيح — حجم مستحيل يشير خطأ توقف وأعد فحص أمر' },
      { en: 'half volume guesses correction without finding error source', ar: 'نصف حجم يخمن تصحيحاً دون إيجاد مصدر خطأ' },
      { en: 'different drug substitution exceeds nursing authority and indication', ar: 'استبدال دواء مختلف يتجاوز سلطة تمريض واستطباباً' },
    ],
  },
  'q-L06-023-08': {
    vignette: { en: 'Oral liquid medicine measured for child on ward.', ar: 'دواء سائل فموي قيس لطفل بجناح.' },
    optionRationales: [
      { en: 'household teaspoons vary widely and dose inaccurately each time', ar: 'ملاعق شاي منزلية تختلف كثيراً وتجرع غير دقيق' },
      { en: 'soup spoon volume is larger and unstandardised measure', ar: 'حجم ملعقة حساء أكبر ومقياس غير قياسي' },
      { en: 'Correct — oral syringe or graduated cup measures accurately', ar: 'صحيح — محقنة فموية أو كوب مدرج يقيس بدقة' },
      { en: 'eye estimate cannot deliver prescribed volume reliably enough', ar: 'تقدير عين لا يوصل حجماً موصوفاً موثوقاً كفاية' },
    ],
  },
  'q-L06-023-09': {
    vignette: { en: 'Ratio solution label read before emergency drug preparation.', ar: 'ملصق محلول نسبة قرئ قبل تحضير دواء طارئ.' },
    optionRationales: [
      { en: 'that ratio describes tenfold stronger solution than label', ar: 'تلك نسبة تصف محلولاً أقوى عشرة أضعاف ملصق' },
      { en: 'that reading understates ratio strength by thousandfold factor', ar: 'تلك قراءة تقلل قوة نسبة عامل ألف ضعف' },
      { en: 'that ratio is hundredfold stronger than stated label', ar: 'تلك نسبة أقوى مئة ضعف ملصق مذكور' },
      { en: 'Correct — ratio is weight of solute in stated total volume', ar: 'صحيح — نسبة وزن مذاب بحجم كلي مذكور' },
    ],
  },
  'q-L06-023-10': {
    vignette: { en: 'Two nurses calculate different volumes for same prescription order.', ar: 'ممرضتان تحسبان حجمين مختلفين لأمر وصفة نفسه.' },
    optionRationales: [
      { en: 'Correct — recalculate together, check stock, clarify before giving', ar: 'صحيح — أعد حساباً معاً وافحص مخزوناً واستوضح قبل إعطاء' },
      { en: 'larger value may be overdose; size proves nothing', ar: 'قيمة أكبر قد تكون جرعة زائدة وحجم لا يثبت شيئاً' },
      { en: 'smaller value may underdose; discrepancy remains unresolved still', ar: 'قيمة أصغر قد تنقص جرعة واختلاف يبقى غير محلول' },
      { en: 'averaging two calculations invents third unverified dose amount', ar: 'متوسط حسابين يخترع كمية جرعة ثالثة غير متحقق' },
    ],
  },
  'q-L06-023-11': {
    vignette: { en: 'Ordered dose exceeds maximum stated in drug reference.', ar: 'جرعة موصوفة تتجاوز أقصى مذكور مرجع دواء.' },
    optionRationales: [
      { en: 'ordered status does not override maximum safety boundary', ar: 'حالة موصوف لا تتجاوز حد سلامة أقصى' },
      { en: 'Correct — hold dose and clarify with prescriber before giving', ar: 'صحيح — احجب جرعة واستوضح مع واصف قبل إعطاء' },
      { en: 'fractional reduction invents dose without prescriber order authority', ar: 'تقليل جزئي يخترع جرعة دون سلطة أمر واصف' },
      { en: 'monitoring after overdose does not prevent toxic exposure', ar: 'مراقبة بعد جرعة زائدة لا تمنع تعرضاً ساماً' },
    ],
  },
  'q-L06-023-12': {
    vignette: { en: 'Decimal dose written clearly to prevent tenfold misreading.', ar: 'جرعة عشرية كتبت بوضوح لمنع قراءة عشرة أضعاف.' },
    optionRationales: [
      { en: 'rounding before calculating changes dose and hides decimal errors', ar: 'تقريب قبل حساب يغير جرعة ويخفي أخطاء عشرية' },
      { en: 'working without units invites conversion and magnitude mistakes', ar: 'عمل دون وحدات يدعو أخطاء تحويل ومقدار' },
      { en: 'Correct — leading zero always, trailing zero never in decimals', ar: 'صحيح — صفر بادئ دائماً وصفر لاحق أبداً بعشريات' },
      { en: 'calculator alone cannot catch misread decimal point input', ar: 'آلة حاسبة وحدها لا تلتقط إدخال علامة عشرية مقروء خطأ' },
    ],
  },
  // quiz-NV-L06-024 — Medication Calculations: IV Drip Rates
  'q-L06-024-01': {
    vignette: { en: 'Pump rate calculated from total volume and infusion duration.', ar: 'معدل مضخة حسب من حجم كلي ومدة تسريب.' },
    optionRationales: [
      { en: 'Correct — total volume divided by hours gives hourly rate', ar: 'صحيح — حجم كلي مقسوم ساعات يعطي معدلاً ساعياً' },
      { en: 'that rate under-infuses volume over prescribed duration period', ar: 'ذلك معدل ينقص تسريب حجم عبر مدة موصوفة' },
      { en: 'that rate finishes early and overloads patient faster', ar: 'ذلك معدل ينهي مبكراً ويحمل مريضاً أسرع' },
      { en: 'that rate doubles intended hourly volume delivery rate', ar: 'ذلك معدل يضاعف معدل توصيل حجم ساعي مقصود' },
    ],
  },
  'q-L06-024-02': {
    vignette: { en: 'Micro drip set chosen for small volume infusion accuracy.', ar: 'طقم تنقيط دقيق اختير دقة تسريب حجم صغير.' },
    optionRationales: [
      { en: 'that drop factor describes macro set delivery instead', ar: 'عامل قطرة ذلك يصف توصيل طقم كبير بدلاً' },
      { en: 'Correct — micro set delivers many small drops per volume', ar: 'صحيح — طقم دقيق يوصل قطرات صغيرة كثيرة لكل حجم' },
      { en: 'that drop factor is macro set, too coarse here', ar: 'عامل قطرة ذلك طقم كبير خشن جداً هنا' },
      { en: 'that drop factor also belongs macro gravity sets', ar: 'عامل قطرة ذلك يخص أطقم جاذبية كبيرة أيضاً' },
    ],
  },
  'q-L06-024-03': {
    vignette: { en: 'Flushing and headache during rapidly running intravenous infusion.', ar: 'احمرار وصداع أثناء تسريب وريدي سريع جارٍ.' },
    optionRationales: [
      { en: 'slow infusion under-delivers; speed shock needs rapid delivery', ar: 'تسريب بطيء ينقص توصيلاً وصدمة سرعة تحتاج توصيلاً سريعاً' },
      { en: 'cold fluid alone does not cause speed shock syndrome', ar: 'سائل بارد وحده لا يسبب متلازمة صدمة سرعة' },
      { en: 'Correct — infusion too fast overwhelms circulation with concentrated drug', ar: 'صحيح — تسريب سريع جداً يرهق دورة دواء مركز' },
      { en: 'small volume given slowly is usually well tolerated', ar: 'حجم صغير معطى ببطء يتحمل جيداً عادة' },
    ],
  },
  'q-L06-024-04': {
    vignette: { en: 'Infusion site swells, cools and becomes painful during fluids.', ar: 'موقع تسريب يتورم ويبرد ويؤلم أثناء سوائل.' },
    optionRationales: [
      { en: 'fever alone suggests infection, not fluid leaking tissue', ar: 'حمى وحدها تقترح عدوى لا تسرب سائل نسيج' },
      { en: 'chest rash points allergy rather than site infiltration', ar: 'طفح صدر يشير حساسية لا ارتشاح موقع' },
      { en: 'bradycardia is systemic sign unrelated to local infiltration', ar: 'بطء قلب علامة جهازية لا علاقة ارتشاح محلي' },
      { en: 'Correct — pain, swelling and coolness mean fluid entering tissue', ar: 'صحيح — ألم وتورم وبرودة تعني سائلاً يدخل نسيجاً' },
    ],
  },
  'q-L06-024-05': {
    vignette: { en: 'Pump programmed from prescribed volume over several hours.', ar: 'مضخة برمجت حجم موصوف عبر ساعات عدة.' },
    optionRationales: [
      { en: 'Correct — volume divided by hours equals prescribed hourly rate', ar: 'صحيح — حجم مقسوم ساعات يساوي معدلاً ساعياً موصوفاً' },
      { en: 'that rate delivers volume faster than prescription intends', ar: 'ذلك معدل يوصل حجماً أسرع قصد وصفة' },
      { en: 'that rate leaves infusion unfinished at prescribed time', ar: 'ذلك معدل يترك تسريباً غير منتهٍ بوقت موصوف' },
      { en: 'that rate doubles intended hourly delivery to patient', ar: 'ذلك معدل يضاعف توصيلاً ساعياً مقصوداً لمريض' },
    ],
  },
  'q-L06-024-06': {
    vignette: { en: 'Infusion behind schedule after pump occlusion alarm delay.', ar: 'تسريب متأخر جدول بعد تأخر إنذار انسداد مضخة.' },
    optionRationales: [
      { en: 'doubling rate to catch up risks circulatory overload', ar: 'مضاعفة معدل لحاق تخاطر حمل دورة زائداً' },
      { en: 'Correct — continue prescribed rate and report delay to team', ar: 'صحيح — استمر معدلاً موصوفاً وأبلغ تأخراً فريقاً' },
      { en: 'stopping infusion abandons prescribed fluid or drug therapy', ar: 'إيقاف تسريب يهجر علاج سائل أو دواء موصوفاً' },
      { en: 'bolus catch-up floods circulation without prescriber order authority', ar: 'دفعة لحاق تغمر دورة دون سلطة أمر واصف' },
    ],
  },
  'q-L06-024-07': {
    vignette: { en: 'Breathlessness monitored closely during intravenous fluid infusion therapy.', ar: 'ضيق نفس راقب وثيقاً أثناء علاج تسريب سائل وريدي.' },
    optionRationales: [
      { en: 'young athlete heart tolerates fluid load comparatively well', ar: 'قلب رياضي شاب يتحمل حمل سائل جيداً مقارنة' },
      { en: 'healed fracture does not limit cardiac fluid tolerance', ar: 'كسر ملتئم لا يحد تحمل قلب سائلاً' },
      { en: 'Correct — heart failure limits reserve; overload precipitates pulmonary oedema', ar: 'صحيح — فشل قلب يحد احتياطياً وحمل زائد يعجل وذمة رئة' },
      { en: 'mild eczema has no bearing on fluid overload risk', ar: 'إكزيما خفيفة لا علاقة خطر حمل سائل زائد' },
    ],
  },
  'q-L06-024-08': {
    vignette: { en: 'High-alert drug infusion prepared with pump drug library.', ar: 'تسريب دواء تنبيه عالٍ حضر مكتبة دواء مضخة.' },
    optionRationales: [
      { en: 'checking alone removes independent barrier against programming error', ar: 'فحص وحده يزيل حاجزاً مستقلاً مقابل خطأ برمجة' },
      { en: 'gravity set lacks precise rate control high-alert drugs need', ar: 'طقم جاذبية يفتقر ضبط معدل دقيق تحتاجه أدوية تنبيه' },
      { en: 'skipping library disables dose and rate limit warnings', ar: 'تخطي مكتبة يعطل تحذيرات حدود جرعة ومعدل' },
      { en: 'Correct — independent double check rate and concentration before starting', ar: 'صحيح — فحص مزدوج مستقل معدل وتركيز قبل بدء' },
    ],
  },
  'q-L06-024-09': {
    vignette: { en: 'Vesicant chemotherapy leaks into tissue around cannula site.', ar: 'علاج كيميائي منفط يتسرب نسيجاً حول موقع قنية.' },
    optionRationales: [
      { en: 'Correct — stop infusion, escalate for antidote and specialist review', ar: 'صحيح — أوقف تسريباً وصعّد ترياقاً ومراجعة اختصاصي' },
      { en: 'continuing slower still delivers vesicant into damaged tissue', ar: 'استمرار أبطأ يوصل منفطاً نسيجاً متضرراً أيضاً' },
      { en: 'massaging spreads vesicant through tissue planes worsening necrosis', ar: 'تدليك ينشر منفطاً عبر مستويات نسيج فيفاقم نخراً' },
      { en: 'heat alone is drug-specific and never replaces escalation', ar: 'حرارة وحدها نوعية دواء ولا تستبدل تصعيداً أبداً' },
    ],
  },
  'q-L06-024-10': {
    vignette: { en: 'Pump delivered volume lags expected amount for elapsed time.', ar: 'حجم مضخة موصل يتأخر كمية متوقعة وقت منقضٍ.' },
    optionRationales: [
      { en: 'increasing rate masks occlusion or infiltration cause unresolved', ar: 'زيادة معدل تقنع سبب انسداد أو ارتشاح غير محلول' },
      { en: 'Correct — check line, site and pump, report discrepancy', ar: 'صحيح — افحص خطاً وموقعاً ومضخة وأبلغ اختلافاً' },
      { en: 'ignoring drift leaves patient under-infused without investigation record', ar: 'تجاهل انحراف يترك مريضاً ناقص تسريب دون تحقيق' },
      { en: 'restarting alone may repeat fault without finding cause', ar: 'إعادة بدء وحدها قد تكرر عطلاً دون إيجاد سبب' },
    ],
  },
  'q-L06-024-11': {
    vignette: { en: 'Short small-volume infusion needs accurate controlled delivery device.', ar: 'تسريب قصير حجم صغير يحتاج جهاز توصيل مضبوط دقيق.' },
    optionRationales: [
      { en: 'full-open macro set delivers uncontrolled rapid volume surge', ar: 'طقم كبير مفتوح كاملاً يوصل اندفاع حجم سريع غير مضبوط' },
      { en: 'blood set filter and bore suit transfusion, not accuracy', ar: 'مرشح وتجويف طقم دم يناسبان نقلاً لا دقة' },
      { en: 'Correct — pump or micro set gives accurate short-volume delivery', ar: 'صحيح — مضخة أو طقم دقيق يعطي توصيل حجم قصير دقيقاً' },
      { en: 'intravenous infusion always needs sterile controlled delivery set', ar: 'تسريب وريدي يحتاج طقم توصيل معقم مضبوط دائماً' },
    ],
  },
  'q-L06-024-12': {
    vignette: { en: 'Pump programming compared with prescription before infusion starts.', ar: 'برمجة مضخة قورنت وصفة قبل بدء تسريب.' },
    optionRationales: [
      { en: 'memory setting invites wrong rate from previous patient', ar: 'ضبط ذاكرة يدعو معدلاً خطأ مريض سابق' },
      { en: 'fast start exposes patient before error is caught', ar: 'بدء سريع يعرض مريضاً قبل التقاط خطأ' },
      { en: 'previous settings belong different patient, drug and prescription', ar: 'ضبطات سابقة تخص مريضاً ودواء ووصفة مختلفة' },
      { en: 'Correct — compare programmed rate with written order before starting', ar: 'صحيح — قارن معدلاً مبرمجاً أمراً مكتوباً قبل بدء' },
    ],
  },
};
