/**
 * Phase 143 question depth, batch 143 — quiz-NV-L06-031 (Adverse Drug Reactions: Recognition and Response), quiz-NV-L06-032 (Drug Allergies: Assessment and Prevention), quiz-NV-L06-033 (Controlled Drugs: Storage and Administration), quiz-NV-L06-034 (Medication Errors: Causes and Reporting), quiz-NV-L06-035 (Patient Teaching About Medications), quiz-NV-L06-036 (Safe Handling of Chemotherapy Basics).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH143_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L06-031 — Adverse Drug Reactions: Recognition and Response
  'q-L06-031-01': {
    vignette: { en: 'Sedation increases predictably as sedative dose is increased.', ar: 'تهدئة تزيد متوقعاً مع زيادة جرعة مهدئ.' },
    optionRationales: [
      { en: 'unpredictable unrelated pattern describes type B reaction instead', ar: 'نمط غير متوقع لا علاقة يصف تفاعل نوع B بدلاً' },
      { en: 'type A follows pharmacology, not immune allergy mechanism', ar: 'نوع A يتبع دوائية لا آلية حساسية مناعية' },
      { en: 'type A reactions are usually manageable, not always fatal', ar: 'تفاعلات نوع A تدار عادة لا قاتلة دائماً' },
      { en: 'Correct — predictable and dose related extension of known pharmacology', ar: 'صحيح — متوقع مرتبط جرعة امتداد دوائية معروفة' },
    ],
  },
  'q-L06-031-02': {
    vignette: { en: 'Anticoagulated patient bleeds from gums after dose increase.', ar: 'مريض مضاد تخثر ينزف لثة بعد زيادة جرعة.' },
    optionRationales: [
      { en: 'Correct — bleeding exaggerates intended anticoagulant effect, type A', ar: 'صحيح — نزيف يبالغ تأثير مضاد تخثر مقصود نوع A' },
      { en: 'type B is unpredictable, bleeding is known pharmacology', ar: 'نوع B غير متوقع ونزيف دوائية معروفة' },
      { en: 'bleeding can occur correct prescribing, not error only', ar: 'نزيف قد يحدث وصفاً صحيحاً لا خطأ فقط' },
      { en: 'placebo effect does not cause anticoagulant gum bleeding', ar: 'تأثير وهمي لا يسبب نزيف لثة مضاد تخثر' },
    ],
  },
  'q-L06-031-03': {
    vignette: { en: 'Black stools during anti-inflammatory drug treatment for arthritis.', ar: 'براز أسود أثناء علاج دواء مضاد التهاب مفاصل.' },
    optionRationales: [
      { en: 'constipation does not turn stool black like digested blood', ar: 'إمساك لا يحول برازاً أسود كدم مهضوم' },
      { en: 'Correct — black stool suggests gastrointestinal bleeding from NSAID injury', ar: 'صحيح — براز أسود يقترح نزيفاً معدياً معوياً إصابة مضاد التهاب' },
      { en: 'melaena is never dismissed normal variant on NSAID', ar: 'براز أسود لا يستخف متغيراً طبيعياً مضاد التهاب' },
      { en: 'dehydration darkens urine, not tarry black stool appearance', ar: 'جفاف يغمق بولاً لا مظهر براز أسود قطراني' },
    ],
  },
  'q-L06-031-04': {
    vignette: { en: 'Serious unexpected reaction follows newly marketed drug therapy.', ar: 'تفاعل خطير غير متوقع يتبع علاج دواء جديد تسويقاً.' },
    optionRationales: [
      { en: 'known documented mild effect adds little safety signal', ar: 'تأثير خفيف موثق معروف يضيف إشارة سلامة قليلة' },
      { en: 'patient preference is not adverse reaction reporting matter', ar: 'تفضيل مريض ليس مسألة إبلاغ تفاعل ضار' },
      { en: 'Correct — report serious unexpected reaction even if link uncertain', ar: 'صحيح — أبلغ تفاعلاً خطيراً غير متوقع حتى رابط غير مؤكد' },
      { en: 'missed dose is error report, not reaction signal', ar: 'جرعة فائتة تقرير خطأ لا إشارة تفاعل' },
    ],
  },
  'q-L06-031-05': {
    vignette: { en: 'Diarrhoea starts days after new antibiotic course begins.', ar: 'إسهال يبدأ أياماً بعد بدء كورس مضاد جديد.' },
    optionRationales: [
      { en: 'ignoring diarrhoea misses C. difficile and dehydration risks', ar: 'تجاهل إسهال يفوت مخاطر مطثية عسيرة وجفاف' },
      { en: 'antidiarrhoeal may trap toxin and mask worsening colitis', ar: 'مضاد إسهال قد يحبس سماً ويقنع التهاب قولون متفاقماً' },
      { en: 'doubling antibiotic worsens flora disruption and diarrhoea cause', ar: 'مضاعفة مضاد تفاقم اضطراب نبيت وسبب إسهال' },
      { en: 'Correct — assess severity, consider drug cause, report reaction', ar: 'صحيح — قيم شدة واعتبر سبب دواء وأبلغ تفاعلاً' },
    ],
  },
  'q-L06-031-06': {
    vignette: { en: 'Slow pulse and dizziness on beta-blocker therapy today.', ar: 'نبض بطيء ودوخة علاج حاصر بيتا اليوم.' },
    optionRationales: [
      { en: 'Correct — assess symptoms, withhold dose and escalate bradycardia', ar: 'صحيح — قيم أعراضاً واحجب جرعة وصعّد بطء قلب' },
      { en: 'giving dose deepens bradycardia and dizziness fall risk', ar: 'إعطاء جرعة يعمق بطء قلب وخطر سقوط دوخة' },
      { en: 'double dose dangerously suppresses sinoatrial node pacemaker activity', ar: 'جرعة مضاعفة تكبت نشاط منظم عقدة جيبية خطيراً' },
      { en: 'ignoring slow pulse misses dose-related adverse drug effect', ar: 'تجاهل نبض بطيء يفوت تأثير دواء ضار مرتبط جرعة' },
    ],
  },
  'q-L06-031-07': {
    vignette: { en: 'Long-term steroid patient wants stop tablets suddenly today.', ar: 'مريض ستيرويد طويل أمد يريد إيقاف أقراص فجأة اليوم.' },
    optionRationales: [
      { en: 'vitamin stopping abruptly causes no adrenal crisis risk', ar: 'إيقاف فيتامين فجأة لا يسبب خطر أزمة كظر' },
      { en: 'Correct — abrupt long-term steroid withdrawal can cause adrenal crisis', ar: 'صحيح — سحب ستيرويد طويل أمد فجأة قد يسبب أزمة كظر' },
      { en: 'saline spray stopping causes rebound congestion at most', ar: 'إيقاف بخاخ ملحي يسبب احتقاناً ارتدادياً الأكثر' },
      { en: 'as-needed antacid has no dependence withdrawal syndrome risk', ar: 'مضاد حموضة عند حاجة لا خطر متلازمة سحب اعتماد' },
    ],
  },
  'q-L06-031-08': {
    vignette: { en: 'Older patient newly confused after sedative dose given.', ar: 'مريض مسن مرتبك جديداً بعد جرعة مهدئ معطاة.' },
    optionRationales: [
      { en: 'assuming dementia misses reversible drug-induced confusion cause entirely', ar: 'افتراض خرف يفوت سبب ارتباك دوائي قابل عكس كلياً' },
      { en: 'another sedative deepens confusion and fall injury risk', ar: 'مهدئ آخر يعمق ارتباكاً وخطر إصابة سقوط' },
      { en: 'Correct — consider sedative cause and report new confusion', ar: 'صحيح — اعتبر سبب مهدئ وأبلغ ارتباكاً جديداً' },
      { en: 'ignoring confusion risks falls, aspiration and missed delirium', ar: 'تجاهل ارتباك يخاطر سقوطاً وشفطاً وهذياناً فائتاً' },
    ],
  },
  'q-L06-031-09': {
    vignette: { en: 'Reaction review examines every medicine patient currently takes.', ar: 'مراجعة تفاعل تفحص كل دواء يأخذه مريض حالياً.' },
    optionRationales: [
      { en: 'paperwork reduction is not clinical reason reviewing list', ar: 'تقليل أوراق ليس سبباً سريرياً مراجعة قائمة' },
      { en: 'cheaper drugs are secondary to finding reaction cause', ar: 'أدوية أرخص ثانوية إيجاد سبب تفاعل' },
      { en: 'route change alone does not explain interaction reaction', ar: 'تغيير طريق وحده لا يفسر تفاعل تداخل' },
      { en: 'Correct — cause may be interaction rather than single drug', ar: 'صحيح — سبب قد يكون تداخلاً لا دواء واحداً' },
    ],
  },
  'q-L06-031-10': {
    vignette: { en: 'Rash, fever and facial swelling after new drug started.', ar: 'طفح وحمى وتورم وجه بعد بدء دواء جديد.' },
    optionRationales: [
      { en: 'Correct — stop drug, assess urgently, escalate possible severe reaction', ar: 'صحيح — أوقف دواء وقيم عاجلاً وصعّد تفاعلاً خطيراً محتملاً' },
      { en: 'continuing observation lets severe systemic reaction progress unchecked', ar: 'استمرار ملاحظة يسمح تفاعلاً جهازياً خطيراً يتقدم دون فحص' },
      { en: 'next dose re-exposes patient to suspected severe trigger', ar: 'جرعة تالية تعيد تعريض مريض محفزاً خطيراً مشتبهاً' },
      { en: 'cream only treats skin, misses systemic reaction danger', ar: 'كريم فقط يعالج جلداً ويفوت خطر تفاعل جهازي' },
    ],
  },
  'q-L06-031-11': {
    vignette: { en: 'Safety reporting culture reviewed after serious drug reaction.', ar: 'ثقافة إبلاغ سلامة روجعت بعد تفاعل دواء خطير.' },
    optionRationales: [
      { en: 'certainty-only reporting delays signals rare serious reactions need', ar: 'إبلاغ يقين فقط يؤخر إشارات تحتاجها تفاعلات خطيرة نادرة' },
      { en: 'Correct — report serious unexpected reactions with full clinical detail', ar: 'صحيح — أبلغ تفاعلات خطيرة غير متوقعة تفصيل سريري كامل' },
      { en: 'deaths only reporting misses preventable harm patterns earlier', ar: 'إبلاغ وفيات فقط يفوت أنماط ضرر قابل منع مبكراً' },
      { en: 'avoiding blame through silence leaves future patients exposed', ar: 'تجنب لوم صمتاً يترك مرضى مستقبليين معرضين' },
    ],
  },
  'q-L06-031-12': {
    vignette: { en: 'Reaction buried notes, absent allergy alert field record.', ar: 'تفاعل مدفون ملاحظات غائب سجل حقل تنبيه حساسية.' },
    optionRationales: [
      { en: 'longer record is trivial beside re-exposure patient risk', ar: 'سجل أطول تافه بجانب خطر إعادة تعرض مريض' },
      { en: 'drug price unaffected by alert field documentation quality', ar: 'سعر دواء لا يتأثر جودة توثيق حقل تنبيه' },
      { en: 'Correct — next clinician may miss buried note and re-expose', ar: 'صحيح — سريري تالٍ قد يفوت ملاحظة مدفونة ويعيد تعريضاً' },
      { en: 'alert fields trigger prescribing checks; absence removes protection', ar: 'حقول تنبيه تحفز فحوص وصف وغيابها يزيل حماية' },
    ],
  },
  // quiz-NV-L06-032 — Drug Allergies: Assessment and Prevention
  'q-L06-032-01': {
    vignette: { en: 'Swelling and wheeze minutes after antibiotic dose given.', ar: 'تورم وصفير دقائق بعد جرعة مضاد معطاة.' },
    optionRationales: [
      { en: 'Correct — allergy is immune mediated, can escalate re-exposure', ar: 'صحيح — حساسية مناعية الوساطة وقد تتصاعد إعادة تعرض' },
      { en: 'allergy ranges mild to fatal anaphylaxis severity spectrum', ar: 'حساسية تتراوح خفيفة صدمة قاتلة طيف شدة' },
      { en: 'dose related predictable effect describes side effect instead', ar: 'تأثير متوقع مرتبط جرعة يصف أثراً جانبياً بدلاً' },
      { en: 'allergy must be recorded prominently allergy alert field', ar: 'حساسية يجب تسجيلها بارزاً حقل تنبيه حساسية' },
    ],
  },
  'q-L06-032-02': {
    vignette: { en: 'Nausea labelled penicillin allergy in patient record history.', ar: 'غثيان موسوم حساسية بنسلين تاريخ سجل مريض.' },
    optionRationales: [
      { en: 'wrong label has major future antibiotic choice consequences', ar: 'وسم خطأ عواقب اختيار مضاد مستقبلي كبيرة' },
      { en: 'Correct — false allergy label removes useful penicillin options unnecessarily', ar: 'صحيح — وسم حساسية كاذب يزيل خيارات بنسلين مفيدة دون ضرورة' },
      { en: 'inaccurate label harms safety by forcing broader alternatives', ar: 'وسم غير دقيق يضر سلامة فرض بدائل أوسع' },
      { en: 'law requires accurate record, not false allergy labelling', ar: 'قانون يتطلب سجلاً دقيقاً لا وسم حساسية كاذباً' },
    ],
  },
  'q-L06-032-03': {
    vignette: { en: 'Anaphylaxis airway swelling and hypotension after drug exposure.', ar: 'تورم مجرى صدمة وانخفاض ضغط بعد تعرض دواء.' },
    optionRationales: [
      { en: 'oral steroid acts hours later, not immediate anaphylaxis', ar: 'ستيرويد فموي يعمل ساعات لاحقاً لا صدمة فورية' },
      { en: 'antihistamine tablet is adjunct, never first anaphylaxis drug', ar: 'قرص مضاد هيستامين مساعد لا دواء صدمة أول أبداً' },
      { en: 'Correct — intramuscular adrenaline immediately reverses vasodilation and bronchoconstriction', ar: 'صحيح — أدرينالين عضلي فوراً يعكس توسع أوعية وتضيق قصبات' },
      { en: 'bronchodilator alone misses circulatory collapse and airway swelling', ar: 'موسع قصبات وحده يفوت انهيار دورة وتورم مجرى' },
    ],
  },
  'q-L06-032-04': {
    vignette: { en: 'Blistering rash and fever after new drug therapy.', ar: 'طفح متقرح وحمى بعد علاج دواء جديد.' },
    optionRationales: [
      { en: 'continuing drug progresses severe cutaneous reaction toward skin loss', ar: 'استمرار دواء يقدم تفاعلاً جلدياً خطيراً نحو فقد جلد' },
      { en: 'topical cream only misses systemic severe reaction danger', ar: 'كريم موضعي فقط يفوت خطر تفاعل جهازي خطير' },
      { en: 'larger dose intensifies immune skin injury and fever', ar: 'جرعة أكبر تكثف إصابة جلد مناعية وحمى' },
      { en: 'Correct — stop drug and seek urgent specialist review immediately', ar: 'صحيح — أوقف دواء واطلب مراجعة اختصاصي عاجلة فوراً' },
    ],
  },
  'q-L06-032-05': {
    vignette: { en: 'Patient reports antibiotic allergy but describes vomiting only.', ar: 'مريض يبلغ حساسية مضاد لكن يصف قيئاً فقط.' },
    optionRationales: [
      { en: 'Correct — record intolerance accurately, clarify with prescriber before labelling', ar: 'صحيح — سجل عدم تحمل بدقة واستوضح واصفاً قبل وسم' },
      { en: 'severe allergy label removes useful antibiotic class unnecessarily', ar: 'وسم حساسية خطيرة يزيل فئة مضاد مفيدة دون ضرورة' },
      { en: 'ignoring history loses intolerance information guiding future choices', ar: 'تجاهل تاريخ يفقد معلومة عدم تحمل توجه خيارات مستقبلية' },
      { en: 'giving without noting risks repeat vomiting and confusion', ar: 'إعطاء دون ملاحظة يخاطر قيئاً متكرراً والتباساً' },
    ],
  },
  'q-L06-032-06': {
    vignette: { en: 'Allergy history asks timing, symptoms and treatment needed.', ar: 'تاريخ حساسية يسأل توقيتاً وأعراضاً وعلاجاً لازماً.' },
    optionRationales: [
      { en: 'detailed history takes longer but improves risk assessment', ar: 'تاريخ مفصل يستغرق أطول لكن يحسن تقييم خطر' },
      { en: 'Correct — severity and timing distinguish allergy from intolerance risk', ar: 'صحيح — شدة وتوقيت يميزان حساسية خطر عدم تحمل' },
      { en: 'paperwork avoidance sacrifices accurate allergy record future safety', ar: 'تجنب أوراق يضحي سجل حساسية دقيق سلامة مستقبلية' },
      { en: 'dose decision follows risk assessment, not history purpose', ar: 'قرار جرعة يتبع تقييم خطر لا غرض تاريخ' },
    ],
  },
  'q-L06-032-07': {
    vignette: { en: 'Lip and tongue swelling, blood pressure currently normal.', ar: 'تورم شفة ولسان وضغط دم طبيعي حالياً.' },
    optionRationales: [
      { en: 'angioedema can obstruct airway rapidly despite normal pressure', ar: 'وذمة وعائية قد تسد مجرى سريعاً رغم ضغط طبيعي' },
      { en: 'antihistamine only insufficient airway swelling progression monitoring need', ar: 'مضاد هيستامين فقط غير كافٍ حاجة مراقبة تقدم تورم' },
      { en: 'Correct — urgent assessment and close airway monitoring required', ar: 'صحيح — تقييم عاجل ومراقبة مجرى وثيقة مطلوبة' },
      { en: 'discharge risks airway obstruction without observation or treatment', ar: 'خروج يخاطر انسداد مجرى دون ملاحظة أو علاج' },
    ],
  },
  'q-L06-032-08': {
    vignette: { en: 'Hypotensive anaphylaxis patient positioned while adrenaline given intramuscularly.', ar: 'مريض صدمة منخفض ضغط وضع بينما أدرينالين أعطي عضلياً.' },
    optionRationales: [
      { en: 'upright always worsens venous return in hypotensive anaphylaxis', ar: 'منتصب دائماً يفاقم عوداً وريدياً صدمة منخفضة ضغط' },
      { en: 'prone position compromises airway assessment and breathing support', ar: 'وضع انبطاح يعرض تقييم مجرى ودعم تنفس' },
      { en: 'head down bowl delays adrenaline and airway management', ar: 'رأس أسفل وعاء يؤخر أدرينالين وإدارة مجرى' },
      { en: 'Correct — lying flat legs raised supports venous return pressure', ar: 'صحيح — استلقاء مسطح ساقان مرفوعتان يدعم عوداً وريدياً ضغطاً' },
    ],
  },
  'q-L06-032-09': {
    vignette: { en: 'Vague rash allergy entry lacks drug timing severity.', ar: 'مدخل حساسية طفح غامض يفتقر دواء توقيتاً شدة.' },
    optionRationales: [
      { en: 'Correct — clarify details and document allergy accurately complete', ar: 'صحيح — استوضح تفاصيل ووثق حساسية بدقة كاملة' },
      { en: 'deleting entry removes warning future prescribers need seeing', ar: 'حذف مدخل يزيل تحذيراً يحتاج واصفون مستقبليون رؤيته' },
      { en: 'ignoring vague entry leaves re-exposure risk assessment impossible', ar: 'تجاهل مدخل غامض يترك تقييم خطر إعادة تعرض مستحيلاً' },
      { en: 'assuming mild may miss severe reaction history details', ar: 'افتراض خفيف قد يفوت تفاصيل تاريخ تفاعل خطير' },
    ],
  },
  'q-L06-032-10': {
    vignette: { en: 'Unconscious patient needs urgent drug, allergy status unknown.', ar: 'مريض فاقد وعي يحتاج دواء عاجلاً وحالة حساسية مجهولة.' },
    optionRationales: [
      { en: 'withholding all drugs lets untreated emergency worsen dangerously', ar: 'حجب كل أدوية يسمح طارئاً غير معالج يتفاقم خطيراً' },
      { en: 'Correct — give needed prescribed drug, document unknown allergy status', ar: 'صحيح — أعط دواء موصوفاً لازماً ووثق حالة حساسية مجهولة' },
      { en: 'waiting family delays urgent treatment unconscious patient needs', ar: 'انتظار عائلة يؤخر علاجاً عاجلاً يحتاجه فاقد وعي' },
      { en: 'homeopathic dose provides no therapeutic effect emergency condition', ar: 'جرعة مثلية لا تعطي تأثيراً علاجياً حالة طارئة' },
    ],
  },
  'q-L06-032-11': {
    vignette: { en: 'True allergy patient taught declaring allergy every setting.', ar: 'مريض حساسية حقيقية علم إعلان حساسية كل إعداد.' },
    optionRationales: [
      { en: 'telling hospital once fails records not following patient', ar: 'إخبار مستشفى مرة يفشل سجلات لا تتبع مريضاً' },
      { en: 'keeping private guarantees accidental re-exposure somewhere eventually', ar: 'إبقاء خاص يضمن إعادة تعرض عرضية مكاناً أخيراً' },
      { en: 'Correct — declare every prescription, pharmacy and dental visit', ar: 'صحيح — أعلن كل وصفة وصيدلية وزيارة أسنان' },
      { en: 'record alone has gaps between services and settings', ar: 'سجل وحده فجوات بين خدمات وإعدادات' },
    ],
  },
  'q-L06-032-12': {
    vignette: { en: 'Swelling within hour first dose new antibiotic therapy.', ar: 'تورم خلال ساعة جرعة أولى علاج مضاد جديد.' },
    optionRationales: [
      { en: 'intolerance label understates rapid immune swelling reaction risk', ar: 'وسم عدم تحمل يقلل خطر تفاعل تورم مناعي سريع' },
      { en: 'side effect label misses immune allergy re-exposure danger', ar: 'وسم أثر جانبي يفوت خطر إعادة تعرض حساسية مناعية' },
      { en: 'unrecorded allergy guarantees future clinician may re-expose patient', ar: 'حساسية غير مسجلة تضمن سريرياً مستقبلياً قد يعيد تعريضاً' },
      { en: 'Correct — record allergy with drug, timing and reaction described', ar: 'صحيح — سجل حساسية دواء وتوقيتاً وتفاعلاً موصوفاً' },
    ],
  },
  // quiz-NV-L06-033 — Controlled Drugs: Storage and Administration
  'q-L06-033-01': {
    vignette: { en: 'Opioid stock locked separately with register accountability checks.', ar: 'مخزون أفيوني مقفل منفصلاً فحوص مساءلة سجل.' },
    optionRationales: [
      { en: 'allergy potential does not define controlled drug legal status', ar: 'إمكان حساسية لا تعرف حالة قانونية دواء مراقب' },
      { en: 'Correct — dependence, misuse or diversion potential triggers legal control', ar: 'صحيح — إمكان اعتماد أو إساءة أو تحويل يحفز ضبطاً قانونياً' },
      { en: 'kidney injury alone does not make drug controlled', ar: 'إصابة كلية وحدها لا تجعل دواء مراقباً' },
      { en: 'photosensitivity is adverse effect, not controlled drug criterion', ar: 'حساسية ضوء أثر ضار لا معيار دواء مراقب' },
    ],
  },
  'q-L06-033-02': {
    vignette: { en: 'Controlled drug count at nursing shift handover time.', ar: 'عد دواء مراقب وقت تسليم وردية تمريض.' },
    optionRationales: [
      { en: 'weekly single count lets diversion hide days unchecked', ar: 'عد أسبوعي واحد يسمح تحويلاً يختبئ أياماً دون فحص' },
      { en: 'pharmacy only cannot account ward stock each shift', ar: 'صيدلية فقط لا تحاسب مخزون جناح كل وردية' },
      { en: 'Correct — count every shift change with two people independently', ar: 'صحيح — عد كل تبديل وردية شخصين مستقلاً' },
      { en: 'suspected-only counting misses diversion before discrepancy is noticed', ar: 'عد اشتباه فقط يفوت تحويلاً قبل ملاحظة اختلاف' },
    ],
  },
  'q-L06-033-03': {
    vignette: { en: 'Register count discrepancy found during shift handover check.', ar: 'اختلاف عد سجل وجد أثناء فحص تسليم وردية.' },
    optionRationales: [
      { en: 'note for later allows diversion continue and evidence fade', ar: 'ملاحظة لاحقاً تسمح تحويلاً يستمر ودليلاً يتلاشى' },
      { en: 'small discrepancy may signal diversion pattern needing investigation', ar: 'اختلاف صغير قد يشير نمط تحويل يحتاج تحقيقاً' },
      { en: 'adding stock falsifies register and hides missing drugs', ar: 'إضافة مخزون تزور سجلاً وتخفي أدوية مفقودة' },
      { en: 'Correct — report discrepancy immediately after witnessed recount and register check', ar: 'صحيح — أبلغ اختلافاً فوراً بعد إعادة عد شاهد وفحص سجل' },
    ],
  },
  'q-L06-033-04': {
    vignette: { en: 'Part controlled dose wasted after patient dose prepared.', ar: 'جزء جرعة مراقبة أهدر بعد تحضير جرعة مريض.' },
    optionRationales: [
      { en: 'Correct — witnessed wastage and documentation prevent false wastage diversion', ar: 'صحيح — إهدار شاهد وتوثيق يمنعان تحويل إهدار كاذب' },
      { en: 'nothing required leaves missing amount completely unaccounted register', ar: 'لا شيء مطلوب يترك كمية مفقودة غير محسوبة سجلاً' },
      { en: 'verbal note alone cannot verify wastage actually occurred', ar: 'ملاحظة شفهية وحدها لا تتحقق إهداراً حدث فعلاً' },
      { en: 'patient approval does not replace professional witness documentation', ar: 'موافقة مريض لا تستبدل توثيق شاهد مهني' },
    ],
  },
  'q-L06-033-05': {
    vignette: { en: 'Opioid supply short one patient, extra another patient.', ar: 'إمداد أفيوني قصير مريض وإضافي مريض آخر.' },
    optionRationales: [
      { en: 'borrowing violates patient-specific prescription and controlled tracking accountability', ar: 'استعارة تنتهك وصفة نوعية مريض ومساءلة تتبع مراقب' },
      { en: 'Correct — never transfer between patients, report shortage immediately', ar: 'صحيح — لا تنقل بين مرضى أبداً وأبلغ نقصاً فوراً' },
      { en: 'splitting dose underdoses both and falsifies controlled records', ar: 'تقسيم جرعة ينقص كليهما ويزور سجلات مراقبة' },
      { en: 'silent non-opioid substitution leaves pain and shortage unaddressed', ar: 'استبدال غير أفيوني صامت يترك ألماً ونقصاً دون معالجة' },
    ],
  },
  'q-L06-033-06': {
    vignette: { en: 'Severe pain patient prescribed opioid analgesia on ward.', ar: 'مريض ألم شديد وصف مسكن أفيوني جناحاً.' },
    optionRationales: [
      { en: 'smallest possible dose under-treats severe pain without assessment', ar: 'أصغر جرعة ممكنة تعالج ألماً شديداً ناقصاً دون تقييم' },
      { en: 'withholding addiction fear abandons severe pain untreated harmfully', ar: 'حجب خوف إدمان يهجر ألماً شديداً دون علاج ضاراً' },
      { en: 'Correct — adequate analgesia with effect and side-effect monitoring', ar: 'صحيح — مسكن كافٍ مراقبة تأثير وآثار جانبية' },
      { en: 'placebo deceives patient and leaves severe pain untreated', ar: 'وهمي يخدع مريضاً ويترك ألماً شديداً دون علاج' },
    ],
  },
  'q-L06-033-07': {
    vignette: { en: 'Controlled administration recorded immediately after dose given patient.', ar: 'إعطاء مراقب سجل فوراً بعد جرعة معطاة مريضاً.' },
    optionRationales: [
      { en: 'time saving is incidental, accuracy is real reason', ar: 'توفير وقت عرضي ودقة سبب حقيقي' },
      { en: 'patient request does not drive controlled register legal requirement', ar: 'طلب مريض لا يدفع متطلب سجل مراقب قانوني' },
      { en: 'immediate recording is mandatory, never optional controlled practice', ar: 'تسجيل فوري إلزامي لا ممارسة مراقبة اختيارية أبداً' },
      { en: 'Correct — register and patient record stay accurate and reconciled', ar: 'صحيح — سجل وسجل مريض يبقيان دقيقين ومتطابقين' },
    ],
  },
  'q-L06-033-08': {
    vignette: { en: 'Colleague repeatedly signs controlled doses not actually given.', ar: 'زميل يوقع متكرراً جرعات مراقبة غير معطاة فعلاً.' },
    optionRationales: [
      { en: 'Correct — report through proper channel protecting patients and staff', ar: 'صحيح — أبلغ قناة مناسبة حماية مرضى وطاقم' },
      { en: 'public confrontation alerts diversion and harms investigation process', ar: 'مواجهة علنية تنبه تحويلاً وتضر عملية تحقيق' },
      { en: 'copying falsification compounds diversion and patient pain harm', ar: 'نسخ تزوير يضاعف تحويلاً وضرر ألم مريض' },
      { en: 'silence enables diversion and untreated patient pain continuing', ar: 'صمت يمكن تحويلاً وألم مريض غير معالج مستمراً' },
    ],
  },
  'q-L06-033-09': {
    vignette: { en: 'Patient brings own controlled medicines into hospital admission.', ar: 'مريض يجلب أدويته مراقبة خاصة دخول مستشفى.' },
    optionRationales: [
      { en: 'drawer storage risks diversion, overdose and unrecorded self-administration', ar: 'تخزين درج يخاطر تحويلاً وجرعة زائدة وإعطاء ذاتياً غير مسجل' },
      { en: 'Correct — document and store according to controlled drug policy', ar: 'صحيح — وثق وخزن حسب سياسة دواء مراقب' },
      { en: 'discarding patient property without policy process breaches accountability', ar: 'تخلص ملكية مريض دون عملية سياسة يخرق مساءلة' },
      { en: 'using other patients violates patient-specific prescription and tracking', ar: 'استخدام مرضى آخرين ينتهك وصفة نوعية وتتبعاً' },
    ],
  },
  'q-L06-033-10': {
    vignette: { en: 'Count mismatch, outgoing nurse hurrying leave shift handover.', ar: 'عدم تطابق عد وممرضة مغادرة تستعجل ترك تسليم.' },
    optionRationales: [
      { en: 'signing avoid delay falsely certifies inaccurate controlled count', ar: 'توقيع تجنب تأخر يشهد كاذباً عداً مراقباً غير دقيق' },
      { en: 'signing later loses witness accountability and discrepancy evidence', ar: 'توقيع لاحقاً يفقد مساءلة شاهد ودليل اختلاف' },
      { en: 'Correct — complete count, report discrepancy before signing handover', ar: 'صحيح — أكمل عداً وأبلغ اختلافاً قبل توقيع تسليم' },
      { en: 'adjusting register hides missing controlled drugs from investigation', ar: 'تعديل سجل يخفي أدوية مراقبة مفقودة تحقيقاً' },
    ],
  },
  'q-L06-033-11': {
    vignette: { en: 'Colleague substance use problem suspected controlled drug access.', ar: 'مشكلة استخدام مواد زميل مشتبه وصول دواء مراقب.' },
    optionRationales: [
      { en: 'covering enables diversion and delays colleague getting help', ar: 'تغطية تمكن تحويلاً وتؤخر زميلاً يحصل مساعدة' },
      { en: 'borrowing balance count falsifies register and hides diversion', ar: 'استعارة توازن عد تزور سجلاً وتخفي تحويلاً' },
      { en: 'ignoring problem risks patient harm and colleague deterioration', ar: 'تجاهل مشكلة يخاطر ضرر مريض وتدهور زميل' },
      { en: 'Correct — raise confidential support process protecting patients and nurse', ar: 'صحيح — اثير عملية دعم سرية حماية مرضى وممرضة' },
    ],
  },
  'q-L06-033-12': {
    vignette: { en: 'Controlled drug accountability audited across ward medication rounds.', ar: 'مساءلة دواء مراقب دققت عبر جولات أدوية جناح.' },
    optionRationales: [
      { en: 'Correct — every dose accounted, every movement witnessed and recorded', ar: 'صحيح — كل جرعة محسوبة وكل حركة شاهدة ومسجلة' },
      { en: 'minimising recording destroys accountability controlled drugs legally require', ar: 'تقليل تسجيل يدمر مساءلة تتطلبها أدوية مراقبة قانونياً' },
      { en: 'trust never replaces counting in controlled drug practice', ar: 'ثقة لا تستبدل عداً ممارسة دواء مراقب أبداً' },
      { en: 'hospital stock accountability remains professional staff responsibility always', ar: 'مساءلة مخزون مستشفى تبقى مسؤولية طاقم مهني دائماً' },
    ],
  },
  // quiz-NV-L06-034 — Medication Errors: Causes and Reporting
  'q-L06-034-01': {
    vignette: { en: 'Error traced prescribing, dispensing, administration and monitoring chain.', ar: 'خطأ تتبع سلسلة وصف وصرف وإعطاء ومراقبة.' },
    optionRationales: [
      { en: 'administration only ignores prescribing and dispensing error sources', ar: 'إعطاء فقط يتجاهل مصادر خطأ وصف وصرف' },
      { en: 'pharmacy only misses ward administration and monitoring failures', ar: 'صيدلية فقط تفوت فشل إعطاء جناح ومراقبة' },
      { en: 'Correct — any stage prescribing to monitoring can fail', ar: 'صحيح — أي مرحلة وصف مراقبة قد تفشل' },
      { en: 'prescribing only ignores transcription, selection and administration errors', ar: 'وصف فقط يتجاهل أخطاء نسخ واختيار وإعطاء' },
    ],
  },
  'q-L06-034-02': {
    vignette: { en: 'Wrong tablet caught during final bedside identity check.', ar: 'قرص خطأ التقط أثناء فحص هوية سرير أخير.' },
    optionRationales: [
      { en: 'harmed patient error is incident, not near miss', ar: 'خطأ مريض متضرر حادثة لا وشيك' },
      { en: 'missed dose reached patient as omission error occurred', ar: 'جرعة فائتة وصلت مريضاً خطأ حذف حدث' },
      { en: 'wrong route given reached patient, not intercepted beforehand', ar: 'طريق خطأ معطى وصل مريضاً لا اعترض قبلاً' },
      { en: 'Correct — error caught before reaching patient is near miss', ar: 'صحيح — خطأ التقط قبل وصول مريض وشيك' },
    ],
  },
  'q-L06-034-03': {
    vignette: { en: 'Medication error discovered, patient needs immediate safety assessment.', ar: 'خطأ دواء اكتشف ومريض يحتاج تقييم سلامة فورياً.' },
    optionRationales: [
      { en: 'Correct — assess patient first before documentation or reporting', ar: 'صحيح — قيم مريضاً أولاً قبل توثيق أو إبلاغ' },
      { en: 'incident form first delays treating adverse effect developing', ar: 'نموذج حادثة أولاً يؤخر علاج أثر ضار نامٍ' },
      { en: 'family disclosure follows assessment and team plan preparation', ar: 'إفصاح عائلة يتبع تقييماً وتحضير خطة فريق' },
      { en: 'notes writing before assessment leaves patient unexamined meanwhile', ar: 'كتابة ملاحظات قبل تقييم تترك مريضاً غير مفحوص' },
    ],
  },
  'q-L06-034-04': {
    vignette: { en: 'Constant interruptions during drug preparation at medication trolley.', ar: 'مقاطعات ثابتة أثناء تحضير دواء عربة أدوية.' },
    optionRationales: [
      { en: 'allergy is immune reaction, not interruption slip mechanism', ar: 'حساسية تفاعل مناعي لا آلية انزلاق مقاطعة' },
      { en: 'Correct — distraction breaks check sequence causing wrong selection slips', ar: 'صحيح — تشتيت يكسر تسلسل فحص فيسبب انزلاقات اختيار خطأ' },
      { en: 'expired stock is storage system failure, not interruption', ar: 'مخزون منتهٍ فشل نظام تخزين لا مقاطعة' },
      { en: 'interactions are pharmacological, not caused by preparation interruptions', ar: 'تداخلات دوائية لا تسببها مقاطعات تحضير' },
    ],
  },
  'q-L06-034-05': {
    vignette: { en: 'Dose given wrong patient discovered during drug round.', ar: 'جرعة أعطيت مريضاً خطأ اكتشفت أثناء جولة أدوية.' },
    optionRationales: [
      { en: 'silence leaves both patients unmonitored and error hidden', ar: 'صمت يترك مريضين غير مراقبين وخطأ مخفياً' },
      { en: 'false record compounds error and misleads future care', ar: 'سجل كاذب يضاعف خطأ ويضلل رعاية مستقبلية' },
      { en: 'Correct — assess patient, inform prescriber and report error honestly', ar: 'صحيح — قيم مريضاً وأعلم واصفاً وأبلغ خطأ بصدق' },
      { en: 'double correct patient overdoses second patient without assessment', ar: 'مضاعفة مريض صحيح تفرط جرعة مريض ثانٍ دون تقييم' },
    ],
  },
  'q-L06-034-06': {
    vignette: { en: 'Incident report filed after medication error ward event.', ar: 'تقرير حادثة قدم بعد حدث خطأ دواء جناح.' },
    optionRationales: [
      { en: 'clinical notes only misses system safety review process', ar: 'ملاحظات سريرية فقط تفوت عملية مراجعة سلامة نظام' },
      { en: 'discharge letter is summary, not incident reporting route', ar: 'خطاب خروج ملخص لا طريق إبلاغ حوادث' },
      { en: 'drug chart records administration, not incident system review', ar: 'مخطط دواء يسجل إعطاء لا مراجعة نظام حوادث' },
      { en: 'Correct — incident system, alongside clinical notes not instead', ar: 'صحيح — نظام حوادث بجانب ملاحظات سريرية لا بدلاً' },
    ],
  },
  'q-L06-034-07': {
    vignette: { en: 'Antibiotic dose omitted during busy ward medication round.', ar: 'جرعة مضاد حذفت أثناء جولة أدوية جناح مزدحمة.' },
    optionRationales: [
      { en: 'Correct — assess, inform prescriber, document omission and report', ar: 'صحيح — قيم وأعلم واصفاً ووثق حذفاً وأبلغ' },
      { en: 'two doses next time risks toxicity without prescriber advice', ar: 'جرعتان مرة تالية تخاطران سمية دون نصيحة واصف' },
      { en: 'ignoring omission risks treatment failure and resistance development', ar: 'تجاهل حذف يخاطر فشل علاج وتطور مقاومة' },
      { en: 'changing record falsifies administration history and hides omission', ar: 'تغيير سجل يزور تاريخ إعطاء ويخفي حذفاً' },
    ],
  },
  'q-L06-034-08': {
    vignette: { en: 'Near miss reported though no patient harm occurred.', ar: 'وشيك أبلغ رغم لا ضرر مريض حدث.' },
    optionRationales: [
      { en: 'reporting purpose is learning, not punishing nurse involved', ar: 'غرض إبلاغ تعلم لا عقاب ممرضة معنية' },
      { en: 'Correct — reveals system weakness without harm, enabling prevention', ar: 'صحيح — يكشف ضعف نظام دون ضرر فيمكن منعاً' },
      { en: 'near misses matter before deaths, not only after', ar: 'وشيكات تهم قبل وفيات لا بعدها فقط' },
      { en: 'incident report complements, never replaces, clinical record documentation', ar: 'تقرير حادثة يكمل لا يستبدل توثيق سجل سريري أبداً' },
    ],
  },
  'q-L06-034-09': {
    vignette: { en: 'Colleague interrupted constantly preparing medicines medication room.', ar: 'زميل يقاطع ثابتاً تحضير أدوية غرفة أدوية.' },
    optionRationales: [
      { en: 'be careful reminder does not fix interruption system', ar: 'تذكير كن حذراً لا يصلح نظام مقاطعة' },
      { en: 'reducing checks removes barrier interruptions already weaken further', ar: 'تقليل فحوص يزيل حاجزاً تضعفه مقاطعات أصلاً أكثر' },
      { en: 'Correct — interruption-free preparation area or protected time system change', ar: 'صحيح — منطقة تحضير دون مقاطعة أو وقت محمي تغيير نظام' },
      { en: 'preparing all shift drugs early risks labelling storage errors', ar: 'تحضير كل أدوية وردية مبكراً يخاطر أخطاء وسم تخزين' },
    ],
  },
  'q-L06-034-10': {
    vignette: { en: 'Stable patient received overdose, disclosure discussion planned team.', ar: 'مريض ثابت استلم جرعة زائدة ونقاش إفصاح خطط فريقاً.' },
    optionRationales: [
      { en: 'avoiding mention breaches honest disclosure duty and trust', ar: 'تجنب ذكر يخرق واجب إفصاح صادق وثقة' },
      { en: 'false drug explanation deceives patient about own treatment', ar: 'تفسير دواء كاذب يخدع مريضاً علاج نفسه' },
      { en: 'waiting discharge delays apology, monitoring explanation and learning', ar: 'انتظار خروج يؤخر اعتذاراً وشرح مراقبة وتعلماً' },
      { en: 'Correct — support honest disclosure patient together with team', ar: 'صحيح — ادعم إفصاحاً صادقاً مريضاً مع فريق' },
    ],
  },
  'q-L06-034-11': {
    vignette: { en: 'Ward culture review after repeated medication error incidents.', ar: 'مراجعة ثقافة جناح بعد حوادث خطأ دواء متكررة.' },
    optionRationales: [
      { en: 'Correct — non-punitive reporting, system fixes, near miss review', ar: 'صحيح — إبلاغ غير عقابي وإصلاحات نظام ومراجعة وشيك' },
      { en: 'punishing every error drives reporting underground hiding causes', ar: 'عقاب كل خطأ يدفع إبلاغاً تحت أرض إخفاء أسباب' },
      { en: 'removing double checks increases errors reaching patients directly', ar: 'إزالة فحص مزدوج تزيد أخطاء تصل مرضى مباشرة' },
      { en: 'individual vigilance fails fatigue interruption workload human factors', ar: 'يقظة فردية تفشل تعباً مقاطعة عبء عوامل بشرية' },
    ],
  },
  'q-L06-034-12': {
    vignette: { en: 'Wrong-route error review redesigns storage and labelling system.', ar: 'مراجعة خطأ طريق خطأ تعيد تصميم نظام تخزين ووسم.' },
    optionRationales: [
      { en: 'memo alone rarely changes behaviour at selection moment', ar: 'مذكرة وحدها نادراً تغير سلوكاً لحظة اختيار' },
      { en: 'Correct — separate storage, distinct labelling easily confused routes', ar: 'صحيح — تخزين منفصل ووسم مميز طرقاً سهلة التباس' },
      { en: 'verbal reminder fades and misses new staff completely', ar: 'تذكير شفهي يتلاشى ويفوت طاقماً جديداً كلياً' },
      { en: 'removing drug entirely may deny needed treatment route', ar: 'إزالة دواء كلياً قد تحرم طريق علاج لازماً' },
    ],
  },
  // quiz-NV-L06-035 — Patient Teaching About Medications
  'q-L06-035-01': {
    vignette: { en: 'Patient explains medicine plan back nurse own words.', ar: 'مريض يشرح خطة دواء عائداً ممرضة كلماته خاصة.' },
    optionRationales: [
      { en: 'repeating name proves memory, not understanding administration plan', ar: 'تكرار اسم يثبت ذاكرة لا فهم خطة إعطاء' },
      { en: 'signing form records attendance, not verified patient understanding', ar: 'توقيع نموذج يسجل حضوراً لا فهم مريض متحققاً' },
      { en: 'reading leaflet alone may hide misunderstanding practical steps', ar: 'قراءة نشرة وحدها قد تخفي سوء فهم خطوات عملية' },
      { en: 'Correct — explain own words what they will do', ar: 'صحيح — اشرح كلمات خاصة ماذا سيفعل' },
    ],
  },
  'q-L06-035-02': {
    vignette: { en: 'Medicine teaching rewritten without clinical jargon terms used.', ar: 'تعليم دواء أعيد كتابته دون مصطلحات سريرية مستخدمة.' },
    optionRationales: [
      { en: 'Correct — avoid clinical terms, use plain everyday language', ar: 'صحيح — تجنب مصطلحات سريرية واستخدم لغة يومية بسيطة' },
      { en: 'abbreviations confuse patients and invite administration errors home', ar: 'اختصارات تشوش مرضى وتدعو أخطاء إعطاء منزلاً' },
      { en: 'speaking quickly reduces comprehension and questions patient asks', ar: 'تحدث سريعاً يقلل فهماً وأسئلة يسألها مريض' },
      { en: 'long leaflets only overwhelm without verbal plain explanation', ar: 'نشـرات طويلة فقط ترهق دون شرح شفهي بسيط' },
    ],
  },
  'q-L06-035-03': {
    vignette: { en: 'Patient feels better halfway antibiotic course at home.', ar: 'مريض يشعر تحسناً منتصف كورس مضاد منزلاً.' },
    optionRationales: [
      { en: 'expiry date does not explain completing prescribed course', ar: 'تاريخ انتهاء لا يفسر إكمال كورس موصوف' },
      { en: 'Correct — stopping early risks relapse and bacterial resistance', ar: 'صحيح — إيقاف مبكر يخاطر انتكاساً ومقاومة بكتيرية' },
      { en: 'taste later is irrelevant treatment completion clinical reason', ar: 'طعم لاحقاً غير مهم سبب إكمال علاج سريري' },
      { en: 'legal requirement framing false; clinical completion reason matters', ar: 'إطار متطلب قانوني كاذب وسبب إكمال سريري مهم' },
    ],
  },
  'q-L06-035-04': {
    vignette: { en: 'Many medicines organised by day and time compartments.', ar: 'أدوية كثيرة منظمة مقصورات يوم ووقت.' },
    optionRationales: [
      { en: 'bigger bag does not organise timing or prevent duplicates', ar: 'حقيبة أكبر لا تنظم توقيتاً أو تمنع مكررات' },
      { en: 'second pharmacy fragments records and interaction checking safety', ar: 'صيدلية ثانية تجزئ سجلات وسلامة فحص تداخل' },
      { en: 'Correct — pharmacist blister pack organises doses by time', ar: 'صحيح — عبوة فقاعية صيدلي تنظم جرعات وقتاً' },
      { en: 'no schedule guarantees missed and duplicated doses home', ar: 'لا جدول يضمن جرعات فائتة ومكررة منزلاً' },
    ],
  },
  'q-L06-035-05': {
    vignette: { en: 'Patient admits skipping doses because side effects troublesome.', ar: 'مريض يعترف تخطي جرعات لأن آثاراً جانبية مزعجة.' },
    optionRationales: [
      { en: 'warning only scolds barrier without solving side effects', ar: 'تحذير فقط يوبخ حاجزاً دون حل آثار جانبية' },
      { en: 'increasing dose worsens side effects causing skipped doses', ar: 'زيادة جرعة تفاقم آثاراً جانبية مسببة جرعات متخطاة' },
      { en: 'criticism label damages trust and hides adherence barriers', ar: 'وسم نقد يضر ثقة ويخفي حواجز التزام' },
      { en: 'Correct — explore without judgement, discuss options with prescriber', ar: 'صحيح — استكشف دون حكم وناقش خيارات مع واصف' },
    ],
  },
  'q-L06-035-06': {
    vignette: { en: 'Patient cannot read medicine label text at home.', ar: 'مريض لا يقرأ نص ملصق دواء منزلاً.' },
    optionRationales: [
      { en: 'Correct — pictures, verbal teaching, agreed carer support plan', ar: 'صحيح — صور وتعليم شفهي وخطة دعم مقدم رعاية متفق' },
      { en: 'leaflet anyway gives information patient cannot access independently', ar: 'نشرة رغم ذلك تعطي معلومة لا يصلها مريض مستقلاً' },
      { en: 'assuming impossible abandons teaching adapted ability methods available', ar: 'افتراض مستحيل يهجر تعليماً طرق قدرة مكيفة متاحة' },
      { en: 'increasing dose has no relation label reading ability', ar: 'زيادة جرعة لا علاقة قدرة قراءة ملصق' },
    ],
  },
  'q-L06-035-07': {
    vignette: { en: 'All medicines brought review including over-counter herbal products.', ar: 'كل أدوية جلبت مراجعة شاملة منتجات دون وصفة عشبية.' },
    optionRationales: [
      { en: 'bag checking is means, finding risks is purpose', ar: 'فحص حقيبة وسيلة وإيجاد مخاطر غرض' },
      { en: 'Correct — find duplicates, interactions and expired medicine items', ar: 'صحيح — جد مكررات وتداخلات وأصناف دواء منتهية' },
      { en: 'pharmacy stock reduction is not patient review purpose', ar: 'تقليل مخزون صيدلية ليس غرض مراجعة مريض' },
      { en: 'saving time secondary to uncovering hidden medicine risks', ar: 'توفير وقت ثانوي كشف مخاطر دواء خفية' },
    ],
  },
  'q-L06-035-08': {
    vignette: { en: 'Missed dose advice written specific prescribed medicine chart.', ar: 'نصيحة جرعة فائتة كتبت نوعية مخطط دواء موصوف.' },
    optionRationales: [
      { en: 'same advice all drugs ignores half-life hypoglycaemia differences', ar: 'نصيحة نفسها كل أدوية تتجاهل اختلافات عمر نصف هبوط سكر' },
      { en: 'always doubling risks overdose depending drug class taken', ar: 'مضاعفة دائماً تخاطر جرعة زائدة حسب فئة دواء' },
      { en: 'Correct — missed-dose instruction specific to that medicine always', ar: 'صحيح — تعليمات جرعة فائتة نوعية ذلك دواء دائماً' },
      { en: 'stopping drug loses treatment effect without prescriber advice', ar: 'إيقاف دواء يفقد تأثير علاج دون نصيحة واصف' },
    ],
  },
  'q-L06-035-09': {
    vignette: { en: 'Carer administers daily medicines patient home each morning.', ar: 'مقدم رعاية يعطي أدوية يومية منزل مريض كل صباح.' },
    optionRationales: [
      { en: 'patient only teaching misses person actually giving doses', ar: 'تعليم مريض فقط يفوت شخصاً يعطي جرعات فعلاً' },
      { en: 'ignoring carer leaves administration errors and duplication risk', ar: 'تجاهل مقدم رعاية يترك أخطاء إعطاء وخطر تكرار' },
      { en: 'no written information leaves carer relying memory alone', ar: 'لا معلومة مكتوبة تترك مقدم رعاية يعتمد ذاكرة وحدها' },
      { en: 'Correct — teach carer, record who is responsible medicines', ar: 'صحيح — علم مقدم رعاية وسجل من مسؤول أدوية' },
    ],
  },
  'q-L06-035-10': {
    vignette: { en: 'Patient skipping tablets because prescription cost too high.', ar: 'مريض يتخطى أقراصاً لأن تكلفة وصفة عالية جداً.' },
    optionRationales: [
      { en: 'Correct — discuss affordable alternatives prescriber and pharmacist together', ar: 'صحيح — ناقش بدائل ميسورة واصفاً وصيدلياً معاً' },
      { en: 'half dose under-treats condition and may cause relapse', ar: 'نصف جرعة يعالج حالة ناقصاً وقد يسبب انتكاساً' },
      { en: 'cost is clinical adherence barrier requiring practical solution', ar: 'تكلفة حاجز التزام سريري يتطلب حلاً عملياً' },
      { en: 'stopping drug abandons treatment without alternative explored first', ar: 'إيقاف دواء يهجر علاجاً دون بديل مستكشف أولاً' },
    ],
  },
  'q-L06-035-11': {
    vignette: { en: 'Teaching plan uses short sessions and written backup.', ar: 'خطة تعليم تستخدم جلسات قصيرة ودعماً مكتوباً.' },
    optionRationales: [
      { en: 'one long leaflet session overwhelms retention and understanding', ar: 'جلسة نشرة طويلة واحدة ترهق احتفاظاً وفهماً' },
      { en: 'Correct — short sessions, plain words, written backup, teach back', ar: 'صحيح — جلسات قصيرة وكلمات بسيطة ودعم مكتوب وتعليم عائد' },
      { en: 'verbal only leaves no reference forgotten details later', ar: 'شفهي فقط يترك لا مرجع تفاصيل منسية لاحقاً' },
      { en: 'family without patient excludes person taking medicines daily', ar: 'عائلة دون مريض تستبعد شخصاً يأخذ أدوية يومياً' },
    ],
  },
  'q-L06-035-12': {
    vignette: { en: 'Warfarin diet teaching covers greens and bleeding signs.', ar: 'تعليم غذاء وارفارين يغطي خضراً وعلامات نزيف.' },
    optionRationales: [
      { en: 'avoiding greens causes INR swings when intake changes', ar: 'تجنب خضر يسبب تأرجحات INR عندما يتغير تناول' },
      { en: 'daily grapefruit may interact destabilise anticoagulant control further', ar: 'جريب فروت يومي قد يتفاعل يزعزع ضبط مضاد تخثر' },
      { en: 'Correct — consistent vitamin K intake, report bleeding signs promptly', ar: 'صحيح — تناول فيتامين K ثابت وأبلغ علامات نزيف سريعاً' },
      { en: 'doubling missed meal dose risks bleeding without advice', ar: 'مضاعفة جرعة وجبة فائتة تخاطر نزيفاً دون نصيحة' },
    ],
  },
  // quiz-NV-L06-036 — Safe Handling of Chemotherapy Basics
  'q-L06-036-01': {
    vignette: { en: 'Staff handle cytotoxic drugs repeatedly occupational exposure setting.', ar: 'طاقم يتعامل أدوية سامة خلايا متكرراً إعداد تعرض مهني.' },
    optionRationales: [
      { en: 'Correct — exposure linked reproductive harm and later cancer risk', ar: 'صحيح — تعرض مرتبط ضرر إنجابي وخطر سرطان لاحق' },
      { en: 'rash only understates systemic reproductive and carcinogenic hazards', ar: 'طفح فقط يقلل مخاطر جهازية إنجابية ومسرطنة' },
      { en: 'deafness is ototoxic drug effect, not cytotoxic occupational hazard', ar: 'صمم تأثير دواء سام أذن لا خطر مهني سام خلايا' },
      { en: 'therapeutic patient doses still hazardous repeated staff exposure', ar: 'جرعات مريض علاجية خطيرة تعرض طاقم متكرراً أيضاً' },
    ],
  },
  'q-L06-036-02': {
    vignette: { en: 'Chemotherapy gloves donned before handling hazardous drug infusion.', ar: 'قفازات علاج كيميائي لبست قبل تعامل تسريب دواء خطر.' },
    optionRationales: [
      { en: 'single vinyl gloves permeable and inadequate hazardous drug protection', ar: 'قفازات فينيل واحدة نفاذة وحماية دواء خطر غير كافية' },
      { en: 'Correct — two pairs chemotherapy gloves standard hazardous handling', ar: 'صحيح — زوجا قفازات علاج كيميائي قياس تعامل خطر' },
      { en: 'careful bare hands still absorb cytotoxic drug contamination', ar: 'يدان عاريتان حذرتان تمتصان تلوث دواء سام خلايا أيضاً' },
      { en: 'cloth mask alone protects neither skin nor inhalation adequately', ar: 'قناع قماش وحده لا يحمي جلداً أو استنشاقاً كفاية' },
    ],
  },
  'q-L06-036-03': {
    vignette: { en: 'Cytotoxic waste bag sealed designated container ward area.', ar: 'كيس نفايات سامة خلايا ختم حاوية مخصصة منطقة جناح.' },
    optionRationales: [
      { en: 'general waste exposes handlers cytotoxic contamination downstream process', ar: 'نفايات عامة تعرض متعاملين تلوثاً سام خلايا عملية لاحقة' },
      { en: 'paper bag leaks and lacks hazardous waste labelling protection', ar: 'كيس ورقي يسرب ويفتقر حماية وسم نفايات خطرة' },
      { en: 'Correct — designated cytotoxic container hazardous waste disposal route', ar: 'صحيح — حاوية سامة خلايا مخصصة طريق تخلص نفايات خطرة' },
      { en: 'patient bin mixes cytotoxic waste ordinary ward rubbish', ar: 'سلة مريض تخلط نفايات سامة خلايا قمامة جناح عادية' },
    ],
  },
  'q-L06-036-04': {
    vignette: { en: 'Vesicant chemotherapy leaks tissue cannula site during infusion.', ar: 'علاج كيميائي منفط يتسرب نسيج موقع قنية أثناء تسريب.' },
    optionRationales: [
      { en: 'routine finding dismissal allows tissue necrosis progress unchecked', ar: 'استخفاف نتيجة روتينية يسمح نخر نسيج يتقدم دون فحص' },
      { en: 'vigorous flushing pushes vesicant deeper tissue planes further', ar: 'غسل قوي يدفع منفطاً أعمق مستويات نسيج أكثر' },
      { en: 'vesicant extravasation destroys tissue, never harmless finding clinically', ar: 'تسرب منفط يدمر نسيجاً لا نتيجة غير ضارة سريرياً أبداً' },
      { en: 'Correct — emergency immediate action stop aspirate directed escalate', ar: 'صحيح — طارئ فعل فوري أوقف واشفط موجهاً وصعّد' },
    ],
  },
  'q-L06-036-05': {
    vignette: { en: 'Hazardous drug prepared designated area closed system device.', ar: 'دواء خطر حضر منطقة مخصصة جهاز نظام مغلق.' },
    optionRationales: [
      { en: 'Correct — closed system, protective equipment, designated preparation area', ar: 'صحيح — نظام مغلق ومعدات حماية ومنطقة تحضير مخصصة' },
      { en: 'bedside preparation contaminates patient area aerosols surfaces staff', ar: 'تحضير جانب سرير يلوث منطقة مريض رذاذاً أسطح طاقم' },
      { en: 'priming air aerosolises cytotoxic drug into breathing zone', ar: 'تحضير هواء يرذذ دواء سام خلايا منطقة تنفس' },
      { en: 'gloves only leave eyes skin inhalation exposure unprotected', ar: 'قفازات فقط تترك عيوناً جلداً استنشاقاً تعرضاً غير محمي' },
    ],
  },
  'q-L06-036-06': {
    vignette: { en: 'Hazardous drug spill spreads across treatment room floor.', ar: 'انسكاب دواء خطر ينتشر أرضية غرفة علاج.' },
    optionRationales: [
      { en: 'paper towels spread contamination and expose hands skin', ar: 'مناشف ورقية تنشر تلوثاً وتعرض يدي جلد' },
      { en: 'Correct — spill kit, protective equipment, follow protocol containment', ar: 'صحيح — طقم انسكاب ومعدات حماية واتبع احتواء بروتوكول' },
      { en: 'drying spill leaves cytotoxic residue contaminating surfaces later', ar: 'تجفيف انسكاب يترك بقايا سامة خلايا تلوث أسطح لاحقاً' },
      { en: 'mop only spreads hazardous drug wider floor area', ar: 'ممسحة فقط تنشر دواء خطراً منطقة أرضية أوسع' },
    ],
  },
  'q-L06-036-07': {
    vignette: { en: 'Low white cells chemotherapy patient taught infection precautions.', ar: 'خلايا بيضاء منخفضة مريض علاج كيميائي علم احتياطات عدوى.' },
    optionRationales: [
      { en: 'stopping fluids worsens dehydration without infection protection benefit', ar: 'إيقاف سوائل يفاقم جفافاً دون فائدة حماية عدوى' },
      { en: 'forever visitor avoidance isolates without proportionate infection teaching', ar: 'تجنب زوار أبداً يعزل دون تعليم عدوى متناسب' },
      { en: 'Correct — infection precautions and urgent help fever signs', ar: 'صحيح — احتياطات عدوى ومساعدة عاجلة علامات حمى' },
      { en: 'doubling dose deepens neutropenia and infection risk further', ar: 'مضاعفة جرعة تعمق نقص عدلات وخطر عدوى أكثر' },
    ],
  },
  'q-L06-036-08': {
    vignette: { en: 'Pregnant staff reassigned away cytotoxic drug handling duties.', ar: 'طاقم حامل أعيد تعيينه بعيداً واجبات تعامل دواء سام.' },
    optionRationales: [
      { en: 'lifting bags is manual handling, not cytotoxic reassignment reason', ar: 'رفع أكياس مناولة يدوية لا سبب إعادة تعيين سام' },
      { en: 'gloves fit pregnant staff; exposure risk drives policy', ar: 'قفازات تناسب طاقماً حاملاً وخطر تعرض يدفع سياسة' },
      { en: 'preference understates documented reproductive hazard evidence staff exposure', ar: 'تفضيل يقلل دليل خطر إنجابي موثق تعرض طاقم' },
      { en: 'Correct — exposure linked reproductive harm including fetal effects', ar: 'صحيح — تعرض مرتبط ضرر إنجابي شاملاً تأثيرات جنينية' },
    ],
  },
  'q-L06-036-09': {
    vignette: { en: 'Urine and faeces handled days after chemotherapy treatment.', ar: 'بول وبراز تعوملا أياماً بعد علاج كيميائي.' },
    optionRationales: [
      { en: 'Correct — gloves and careful hygiene, active drug excreted days', ar: 'صحيح — قفازات ونظافة حذرة ودواء فعال يفرز أياماً' },
      { en: 'no protection exposes skin active drug metabolites excreta', ar: 'لا حماية تعرض جلداً مستقلبات دواء فعال إفرازات' },
      { en: 'week delay impractical; precautions needed immediate days after', ar: 'تأخر أسبوع غير عملي واحتياطات لازمة أيام فورية بعد' },
      { en: 'family only transfers exposure without training protective equipment', ar: 'عائلة فقط تنقل تعرضاً دون تدريب معدات حماية' },
    ],
  },
  'q-L06-036-10': {
    vignette: { en: 'Parent worries chemotherapy makes contact child dangerous home.', ar: 'والد يقلق علاج كيميائي يجعل تماس طفل خطيراً منزلاً.' },
    optionRationales: [
      { en: 'avoiding child entirely isolates family without evidence need', ar: 'تجنب طفل كلياً يعزل عائلة دون حاجة دليل' },
      { en: 'Correct — simple hygiene reassurance, normal contact safe care', ar: 'صحيح — طمأنة نظافة بسيطة وتماس عادي آمن رعاية' },
      { en: 'saying nothing leaves fear and unsafe guesses home', ar: 'عدم قول شيء يترك خوفاً وتخمينات غير آمنة منزلاً' },
      { en: 'harmless claim false; body fluid precautions still needed', ar: 'ادعاء غير ضار كاذب واحتياطات سوائل جسم لازمة أيضاً' },
    ],
  },
  'q-L06-036-11': {
    vignette: { en: 'Occupational exposure reduction programme chemotherapy preparation unit reviewed.', ar: 'برنامج تقليل تعرض مهني وحدة تحضير علاج كيميائي روجع.' },
    optionRationales: [
      { en: 'working faster increases spills aerosols and handling errors', ar: 'عمل أسرع يزيد انسكابات رذاذاً وأخطاء تعامل' },
      { en: 'single gloves inadequate permeation protection hazardous drug handling', ar: 'قفازات واحدة حماية نفاذ غير كافية تعامل دواء خطر' },
      { en: 'Correct — closed transfer devices, training and spill readiness together', ar: 'صحيح — أجهزة نقل مغلقة وتدريب وجاهزية انسكاب معاً' },
      { en: 'bedside preparation contaminates area and exposes nearby people', ar: 'تحضير جانب سرير يلوث منطقة ويعرض أشخاصاً قريبين' },
    ],
  },
  'q-L06-036-12': {
    vignette: { en: 'Needlestick injury disposing chemotherapy line sharps container ward.', ar: 'إصابة وخز إبرة تخلص خط علاج كيميائي حاوية حادة جناح.' },
    optionRationales: [
      { en: 'finishing task first delays washing exposure protocol assessment', ar: 'إنهاء مهمة أولاً يؤخر غسل تقييم بروتوكول تعرض' },
      { en: 'end shift reporting delays follow-up and exposure documentation', ar: 'إبلاغ نهاية وردية يؤخر متابعة وتوثيق تعرض' },
      { en: 'ignoring needlestick misses drug exposure and infection follow-up', ar: 'تجاهل وخز يفوت تعرض دواء ومتابعة عدوى' },
      { en: 'Correct — wash area, follow exposure protocol immediately now', ar: 'صحيح — اغسل منطقة واتبع بروتوكول تعرض فوراً الآن' },
    ],
  },
};
