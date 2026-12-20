/**
 * Phase 128 question depth, batch 128 — quiz-NV-L04-021 (The Nursing Process: Assessment, Diagnosis, Planning, Implementation and Evaluation — Practice Questions), quiz-NV-L04-022 (Formulating NANDA Nursing Diagnoses — Practice Questions), quiz-NV-L04-023 (Writing SMART Goals for Patient Care — Practice Questions), quiz-NV-L04-024 (Developing an Individualised Care Plan — Practice Questions), quiz-NV-L04-025 (Prioritising Care with the ABCDE Framework — Practice Questions), quiz-NV-L04-026 (Applying Maslow Hierarchy to Care Priorities — Practice Questions).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH128_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L04-021 — The Nursing Process: Assessment, Diagnosis, Planning, Implementation and Evaluation — Practice Questions
  'q-L04-021-01': {
    vignette: { en: 'Nursing process steps order student revision care planning session.', ar: 'ترتيب خطوات عملية تمريض مراجعة طالب جلسة تخطيط رعاية.' },
    optionRationales: [
      { en: 'diagnosis before assessment names response without data collected', ar: 'تشخيص قبل تقييم يسمي استجابة دون بيانات مجموعة' },
      { en: 'Correct — assessment diagnosis planning implementation evaluation correct process sequence', ar: 'صحيح — تقييم تشخيص تخطيط تنفيذ تقويم تسلسل عملية صحيح' },
      { en: 'planning before assessment diagnosis goals without patient data', ar: 'تخطيط قبل تقييم تشخيص أهداف دون بيانات مريض' },
      { en: 'planning diagnosis evaluation implementation order scrambles process logic', ar: 'تخطيط تشخيص تقويم تنفيذ ترتيب يخلط منطق عملية' },
    ],
  },
  'q-L04-021-02': {
    vignette: { en: 'Nursing diagnosis statement patient response health problem care plan.', ar: 'عبارة تشخيص تمريضي استجابة مريض مشكلة صحية خطة رعاية.' },
    optionRationales: [
      { en: 'medical disease process doctor diagnosis not nursing response', ar: 'عملية مرض طبية تشخيص طبيب لا استجابة تمريضية' },
      { en: 'prescribed treatment intervention order not patient response diagnosis', ar: 'علاج موصوف أمر تدخل لا تشخيص استجابة مريض' },
      { en: 'Correct — patient response health problem nursing interventions can address', ar: 'صحيح — استجابة مريض مشكلة صحية تدخلات تمريض تستطيع معالجة' },
      { en: 'equipment use resource description not human response diagnosis', ar: 'استخدام معدات وصف مورد لا تشخيص استجابة إنسانية' },
    ],
  },
  'q-L04-021-03': {
    vignette: { en: 'Dependent independent nursing interventions prescriber orders scope practice teaching.', ar: 'تدخلات تمريض تابعة مستقلة أوامر واصف نطاق ممارسة تعليم.' },
    optionRationales: [
      { en: 'independent nurse initiated action no prescriber order needed', ar: 'فعل مستقل تبدأه ممرضة لا أمر واصف لازم' },
      { en: 'collaborative physiotherapist intervention shared professional care planning activity', ar: 'تدخل تعاوني معالج طبيعي نشاط تخطيط رعاية مهنية مشتركة' },
      { en: 'family teaching education intervention independent nursing scope activity', ar: 'تعليم عائلة تدخل تثقيفي نشاط نطاق تمريض مستقل' },
      { en: 'Correct — dependent intervention requires prescriber order authorisation before action', ar: 'صحيح — تدخل تابع يتطلب أمر واصف تصريحاً قبل فعل' },
    ],
  },
  'q-L04-021-04': {
    vignette: { en: 'Outcome goal comparison nursing process step evaluation judgement timeframe.', ar: 'مقارنة نتيجة هدف خطوة عملية تمريض حكم تقويم إطار زمني.' },
    optionRationales: [
      { en: 'Correct — evaluation compares outcome goal achieved stated time judgement', ar: 'صحيح — تقويم يقارن نتيجة هدفاً محققاً وقتاً مذكوراً حكماً' },
      { en: 'assessment collects baseline data before diagnosis goal setting', ar: 'تقييم يجمع بيانات أساس قبل تشخيص وضع هدف' },
      { en: 'planning sets goals interventions evaluation criteria future outcome', ar: 'تخطيط يضع أهدافاً تدخلات معايير تقويم نتيجة مستقبلية' },
      { en: 'implementation carries interventions actions not outcome goal judgement', ar: 'تنفيذ ينفذ تدخلات أفعالاً لا حكم نتيجة هدف' },
    ],
  },
  'q-L04-021-05': {
    vignette: { en: 'Walking bathroom unaided goal day three one assistant needed.', ar: 'هدف مشي حمام دون مساعدة يوم ثلاثة مساعد واحد لازم.' },
    optionRationales: [
      { en: 'met requires unaided criterion assistant means not fully', ar: 'محقق يتطلب معيار دون مساعدة مساعد يعني ليس كاملاً' },
      { en: 'Correct — partially met progress assistant still needed plan review', ar: 'صحيح — محقق جزئياً تقدم مساعد ما زال لازماً مراجعة خطة' },
      { en: 'unmet no change ignores progress revision goal intervention', ar: 'غير محقق لا تغيير يتجاهل تقدماً مراجعة هدف تدخل' },
      { en: 'applicable mobility goal progress evaluation criterion clearly stated', ar: 'هدف تحرك قابل تطبيق تقدم معيار تقويم مذكور بوضوح' },
    ],
  },
  'q-L04-021-06': {
    vignette: { en: 'Finding cluster single nursing diagnosis impaired gas exchange cues.', ar: 'عنقود نتائج تشخيص تمريضي واحد دلائل تبادل غاز مضطرب.' },
    optionRationales: [
      { en: 'healed scar appetite pulse unrelated normal findings cluster', ar: 'ندبة ملتئمة شهية نبض نتائج طبيعية غير مرتبطة عنقود' },
      { en: 'television programme mood preference no physiological diagnosis cues', ar: 'برنامج تلفاز مزاج تفضيل لا دلائل تشخيص فيزيولوجي' },
      { en: 'Correct — tachypnoea accessory muscles low saturation impaired gas exchange', ar: 'صحيح — تسارع تنفس عضلات مساعدة تشبع منخفض تبادل غاز مضطرب' },
      { en: 'family visit newspaper request social preferences not diagnosis', ar: 'زيارة عائلة طلب صحيفة تفضيلات اجتماعية لا تشخيص' },
    ],
  },
  'q-L04-021-07': {
    vignette: { en: 'Nursing diagnosis statements medical disease response distinction care plan.', ar: 'عبارات تشخيص تمريضي تمييز مرض طبي استجابة خطة رعاية.' },
    optionRationales: [
      { en: 'impaired gas exchange secretions patient response nursing diagnosis', ar: 'تبادل غاز مضطرب إفرازات استجابة مريض تشخيص تمريضي' },
      { en: 'falls risk sedating medication patient vulnerability nursing diagnosis', ar: 'خطر سقوط دواء مهدئ قابلية مريض تشخيص تمريضي' },
      { en: 'acute pain surgical incision patient response nursing diagnosis', ar: 'ألم حاد شق جراحي استجابة مريض تشخيص تمريضي' },
      { en: 'Correct — pneumonia bacterial infection medical diagnosis disease not response', ar: 'صحيح — التهاب رئة عدوى بكتيرية تشخيص طبي مرض لا استجابة' },
    ],
  },
  'q-L04-021-08': {
    vignette: { en: 'Goal unmet intervention implemented plan revision first question review.', ar: 'هدف غير محقق تدخل منفذ مراجعة خطة سؤال أول مراجعة.' },
    optionRationales: [
      { en: 'Correct — diagnosis accuracy goal realism intervention evidence revision first', ar: 'صحيح — دقة تشخيص واقعية هدف دليل تدخل مراجعة أولاً' },
      { en: 'blame failure defensive culture no patient plan improvement', ar: 'لوم فشل ثقافة دفاعية لا تحسين خطة مريض' },
      { en: 'changing documentation falsifies evaluation outcome record integrity harm', ar: 'تغيير توثيق يزيف تقويم نتيجة سلامة سجل ضرر' },
      { en: 'removing goal hides unmet outcome problem unresolved patient', ar: 'إزالة هدف تخفي نتيجة غير محققة مشكلة مريض غير محلولة' },
    ],
  },
  'q-L04-021-09': {
    vignette: { en: 'Implementation planning actions inhaler teaching goals ranking interventions distinction.', ar: 'أفعال تنفيذ تخطيط تعليم بخاخ أهداف ترتيب تدخلات تمييز.' },
    optionRationales: [
      { en: 'measurable goal writing planning step before patient action', ar: 'كتابة هدف قابل قياس خطوة تخطيط قبل فعل مريض' },
      { en: 'Correct — teaching inhaler patient implementation carried out care action', ar: 'صحيح — تعليم بخاخ مريضاً تنفيذ فعل رعاية منجز فعلاً' },
      { en: 'selecting intervention rationale planning decision before implementation action', ar: 'اختيار تدخل مبرر قرار تخطيط قبل فعل تنفيذ' },
      { en: 'ranking diagnoses prioritisation planning step care plan sequence', ar: 'ترتيب تشخيصات أولوية خطوة تخطيط تسلسل خطة رعاية' },
    ],
  },
  'q-L04-021-10': {
    vignette: { en: 'New breathlessness implementation current plan obsolete assessment escalation cycle.', ar: 'ضيق نفس جديد تنفيذ خطة حالية متقادمة دورة تقييم تصعيد.' },
    optionRationales: [
      { en: 'completing tasks first delays breathlessness assessment urgent escalation', ar: 'إكمال مهام أولاً يؤخر تقييم ضيق تصعيداً عاجلاً' },
      { en: 'next shift recording new breathlessness deterioration unassessed danger', ar: 'تسجيل وردية تالية ضيق جديد تدهور غير مقيم خطر' },
      { en: 'Correct — return assessment gather data escalate cycle restarts plan', ar: 'صحيح — عد تقييماً اجمع بيانات صعد دورة تعيد خطة' },
      { en: 'increasing existing intervention unassessed breathlessness cause unknown harm', ar: 'زيادة تدخل موجود ضيق غير مقيم سبب مجهول ضرر' },
    ],
  },
  'q-L04-021-11': {
    vignette: { en: 'Risk infection diagnosis related factor hand hygiene staff behaviour.', ar: 'تشخيص خطر عدوى عامل مرتبط نظافة يدين سلوك طاقم.' },
    optionRationales: [
      { en: 'risk diagnoses valid vulnerability problem not yet occurred', ar: 'تشخيصات خطر صالحة قابلية مشكلة لم تحدث بعد' },
      { en: 'risk diagnosis no evidenced clause defining characteristics absent', ar: 'تشخيص خطر لا عبارة دليل خصائص معرفة غائبة' },
      { en: 'medical diagnosis replacement response nursing diagnosis principle violated', ar: 'تعويض تشخيص طبي مبدأ تشخيص تمريض استجابة منتهك' },
      { en: 'Correct — related factor staff behaviour plan intervention patient vulnerability', ar: 'صحيح — عامل مرتبط سلوك طاقم تدخل خطة قابلية مريض' },
    ],
  },
  'q-L04-021-12': {
    vignette: { en: 'New colostomy pouch management fear self care teaching plan.', ar: 'فغر قولون جديد إدارة كيس خوف خطة تعليم رعاية ذاتية.' },
    optionRationales: [
      { en: 'Correct — assess knowledge fears small goal teach steps capability', ar: 'صحيح — قيم معرفة مخاوف هدفاً صغيراً علم خطوات قدرة' },
      { en: 'taking over pouch noncompliance dependence fear unaddressed learning', ar: 'تولي كيس عدم امتثال اعتماد خوف تعلم غير معالج' },
      { en: 'independent tomorrow unrealistic goal failure confidence damage patient', ar: 'مستقل غداً هدف غير واقعي فشل ضرر ثقة مريض' },
      { en: 'surgeon referral ending nursing stoma education support abandonment', ar: 'إحالة جراح إنهاء تعليم تمريض فغر دعم ترك' },
    ],
  },
  // quiz-NV-L04-022 — Formulating NANDA Nursing Diagnoses — Practice Questions
  'q-L04-022-01': {
    vignette: { en: 'NANDA nursing diagnosis label patient response nursing treatment focus.', ar: 'تسمية تشخيص تمريضي NANDA استجابة مريض تركيز علاج تمريض.' },
    optionRationales: [
      { en: 'disease process medical diagnosis label not nursing response', ar: 'عملية مرض تسمية تشخيص طبي لا استجابة تمريضية' },
      { en: 'medical treatment intervention order not patient response label', ar: 'علاج طبي أمر تدخل لا تسمية استجابة مريض' },
      { en: 'Correct — patient response nursing can treat diagnosis label definition', ar: 'صحيح — استجابة مريض تمريض يستطيع علاج تعريف تسمية تشخيص' },
      { en: 'nursing intervention action plan response problem treated label', ar: 'تدخل تمريضي فعل خطة مشكلة استجابة معالجة تسمية' },
    ],
  },
  'q-L04-022-02': {
    vignette: { en: 'Complete nursing diagnosis three parts problem cause evidence statement.', ar: 'تشخيص تمريضي كامل ثلاثة أجزاء مشكلة سبب عبارة دليل.' },
    optionRationales: [
      { en: 'problem goal intervention care plan elements not diagnosis', ar: 'مشكلة هدف تدخل عناصر خطة رعاية لا تشخيص' },
      { en: 'diagnosis treatment evaluation process steps not statement parts', ar: 'تشخيص علاج تقويم خطوات عملية لا أجزاء عبارة' },
      { en: 'assessment planning evaluation nursing process phases not parts', ar: 'تقييم تخطيط تقويم مراحل عملية تمريض لا أجزاء' },
      { en: 'Correct — problem related factor defining characteristics complete diagnosis statement', ar: 'صحيح — مشكلة عامل مرتبط خصائص معرفة عبارة تشخيص كاملة' },
    ],
  },
  'q-L04-022-03': {
    vignette: { en: 'Risk nursing diagnosis format parts defining characteristics problem absent.', ar: 'صيغة تشخيص تمريض خطر أجزاء خصائص معرفة مشكلة غائبة.' },
    optionRationales: [
      { en: 'Correct — two parts risk related factors no defining characteristics', ar: 'صحيح — جزءان خطر عوامل مرتبطة لا خصائص معرفة موجودة' },
      { en: 'three evidenced characteristics problem occurred actual diagnosis format', ar: 'ثلاثة دليل خصائص مشكلة حدثت صيغة تشخيص فعلي' },
      { en: 'one part label alone related vulnerability factors omitted', ar: 'جزء واحد تسمية وحدها عوامل قابلية مرتبطة محذوفة' },
      { en: 'four goal care plan element not diagnosis statement', ar: 'أربعة هدف عنصر خطة رعاية لا عبارة تشخيص' },
    ],
  },
  'q-L04-022-04': {
    vignette: { en: 'Defining characteristics phrase nursing diagnosis evidence cues statement format.', ar: 'عبارة خصائص معرفة دلائل دليل تشخيص تمريضي صيغة عبارة.' },
    optionRationales: [
      { en: 'related to introduces cause factor not evidence cues', ar: 'مرتبط بـ يقدم عامل سبب لا دلائل دليل' },
      { en: 'Correct — as evidenced by introduces defining characteristics cues evidence', ar: 'صحيح — كما يتضح من يقدم خصائص معرفة دلائل دليل' },
      { en: 'secondary to medical cause phrase not defining characteristics', ar: 'ثانوي لـ عبارة سبب طبي لا خصائص معرفة' },
      { en: 'in order to goal purpose phrase not evidence', ar: 'من أجل عبارة هدف غرض لا دليل تشخيص' },
    ],
  },
  'q-L04-022-05': {
    vignette: { en: 'Related factor nursing diagnosis immobility disease treatment environment distinction.', ar: 'عامل مرتبط تشخيص تمريضي عدم تحرك تمييز مرض علاج بيئة.' },
    optionRationales: [
      { en: 'pneumonia medical disease related factor nursing cannot change', ar: 'التهاب رئة مرض طبي عامل مرتبط تمريض لا يغير' },
      { en: 'prescribed antibiotic treatment order not patient vulnerability factor', ar: 'مضاد موصوف أمر علاج لا عامل قابلية مريض' },
      { en: 'Correct — immobility factor nursing influence mobilisation pressure prevention interventions', ar: 'صحيح — عدم تحرك عامل تأثير تمريض تحريك وقاية ضغط تدخلات' },
      { en: 'ward layout environment system factor not patient response', ar: 'تخطيط عنبر بيئة عامل نظام لا استجابة مريض' },
    ],
  },
  'q-L04-022-06': {
    vignette: { en: 'Postoperative guarding pain score refuses move diagnosis statement cues.', ar: 'حماية بعد عملية درجة ألم رفض حركة دلائل عبارة تشخيص.' },
    optionRationales: [
      { en: 'risk pain pain already present actual problem cues', ar: 'خطر ألم ألم حاضر أصلاً دلائل مشكلة فعلية' },
      { en: 'mobility ward routine cause pain guarding primary response', ar: 'تحرك روتين عنبر سبب ألم حماية استجابة أساسية' },
      { en: 'anxiety anxious circular cause no pain cues addressed', ar: 'قلق قلق سبب دائري لا دلائل ألم معالجة' },
      { en: 'Correct — acute pain incision guarding score evidenced defining characteristics', ar: 'صحيح — ألم حاد شق حماية درجة دليل خصائص معرفة' },
    ],
  },
  'q-L04-022-07': {
    vignette: { en: 'Circular nursing diagnosis anxiety cause statement intervention target teaching.', ar: 'تشخيص تمريضي دائري قلق عبارة سبب هدف تدخل تعليم.' },
    optionRationales: [
      { en: 'Correct — anxiety naming itself as cause explains nothing, no intervention target', ar: 'صحيح — قلق يسمي نفسه سبباً يفسر لا شيء بلا هدف تدخل' },
      { en: 'uncertainty about biopsy result names a specific external trigger, not circular', ar: 'عدم يقين نتيجة خزعة يسمي محفزاً خارجياً محدداً لا دائرياً' },
      { en: 'fear pending surgery specific situational cause intervention target', ar: 'خوف جراحة معلقة سبب موقفي محدد هدف تدخل' },
      { en: 'ineffective coping new diagnosis specific stressor cause statement', ar: 'تكيف غير فعال تشخيص جديد ضاغط محدد عبارة سبب' },
    ],
  },
  'q-L04-022-08': {
    vignette: { en: 'New ileostomy anxiety pouch self care skin intact diagnosis.', ar: 'فغر لفائفي جديد قلق كيس رعاية ذاتية جلد سليم تشخيص.' },
    optionRationales: [
      { en: 'risk skin evidenced anxiety format error no breakdown', ar: 'خطر جلد دليل قلق خطأ صيغة لا انهيار' },
      { en: 'Correct — anxiety unfamiliar self care questions avoidance evidenced cues', ar: 'صحيح — قلق رعاية ذاتية غير مألوفة أسئلة تجنب دلائل دليل' },
      { en: 'body image healed abdomen cues anxiety pouch management', ar: 'صورة جسم بطن ملتئم دلائل قلق إدارة كيس' },
      { en: 'ineffective coping hospital vague cause anxiety self care', ar: 'تكيف غير فعال مستشفى سبب غامض قلق رعاية ذاتية' },
    ],
  },
  'q-L04-022-09': {
    vignette: { en: 'Nursing diagnosis accuracy review data change resolved retirement plan.', ar: 'دقة تشخيص تمريضي مراجعة تغير بيانات حل إحالة خطة.' },
    optionRationales: [
      { en: 'keeping discharge continuity stale diagnosis unnecessary interventions alive', ar: 'إبقاء خروج استمرارية تشخيص قديم تدخلات غير لازمة حية' },
      { en: 'new diagnosis each shift duplication data unmatched labels', ar: 'تشخيص جديد كل وردية تكرار بيانات تسميات غير مطابقة' },
      { en: 'Correct — review data change retire resolved diagnosis accurate plan', ar: 'صحيح — راجع تغير بيانات أحل تشخيصاً محلولاً خطة دقيقة' },
      { en: 'medical diagnosis replacement nursing response label principle lost', ar: 'تعويض تشخيص طبي مبدأ تسمية استجابة تمريض مفقود' },
    ],
  },
  'q-L04-022-10': {
    vignette: { en: 'Bed rest low albumin Braden low pressure injury risk.', ar: 'راحة سرير ألبومين منخفض برادن منخفض خطر إصابة ضغط.' },
    optionRationales: [
      { en: 'impaired skin score risk tool no breakdown evidenced', ar: 'جلد مضطرب درجة أداة خطر لا انهيار دليل' },
      { en: 'infection bed rest cues pressure risk stronger supported', ar: 'عدوى راحة سرير دلائل خطر ضغط مدعوم أقوى' },
      { en: 'mobility low albumin evidence mismatch immobility defining characteristic', ar: 'تحرك ألبومين منخفض عدم تطابق دليل عدم تحرك خاصية' },
      { en: 'Correct — pressure injury risk immobility malnutrition no breakdown yet', ar: 'صحيح — خطر إصابة ضغط عدم تحرك سوء تغذية لا انهيار بعد' },
    ],
  },
  'q-L04-022-11': {
    vignette: { en: 'Ineffective airway clearance related pneumonia statement problem related factor.', ar: 'تصفية مجرى هواء غير فعالة مرتبطة التهاب رئة مشكلة عامل مرتبط.' },
    optionRationales: [
      { en: 'Correct — medical diagnosis related factor nursing change retained secretions', ar: 'صحيح — تشخيص طبي عامل مرتبط تغيير تمريض إفرازات محتبسة' },
      { en: 'third part evidence completeness main related factor flaw', ar: 'جزء ثالث اكتمال دليل عيب عامل مرتبط أساسي' },
      { en: 'NANDA label appropriate response problem statement format element', ar: 'تسمية NANDA مناسبة مشكلة استجابة عنصر صيغة عبارة' },
      { en: 'defining characteristics absence secondary medical related factor problem', ar: 'غياب خصائص معرفة ثانوي مشكلة عامل مرتبط طبي' },
    ],
  },
  'q-L04-022-12': {
    vignette: { en: 'Severe lung disease stairs home activity limitation patient statement.', ar: 'مرض رئة شديد سلالم منزل قيد نشاط عبارة مريض.' },
    optionRationales: [
      { en: 'infection risk chronic lung statement activity limitation unsupported', ar: 'خطر عدوى رئة مزمنة عبارة قيد نشاط غير مدعوم' },
      { en: 'Correct — activity intolerance oxygen supply demand imbalance stairs limitation', ar: 'صحيح — عدم تحمل نشاط اختلال إمداد طلب أكسجين قيد سلالم' },
      { en: 'ineffective coping chronic illness limitation physiological activity response', ar: 'تكيف غير فعال مرض مزمن قيد استجابة نشاط فيزيولوجية' },
      { en: 'memory hypoxia no cognition cues statement stairs limitation', ar: 'ذاكرة نقص أكسجة لا دلائل إدراك عبارة قيد سلالم' },
    ],
  },
  // quiz-NV-L04-023 — Writing SMART Goals for Patient Care — Practice Questions
  'q-L04-023-01': {
    vignette: { en: 'Measurable mobility goal distance assistance date care plan evaluation.', ar: 'هدف تحرك قابل قياس مسافة مساعدة تاريخ تقويم خطة رعاية.' },
    optionRationales: [
      { en: 'feel better soon vague outcome no measure date', ar: 'شعور أفضل قريباً نتيجة غامضة لا قياس تاريخ' },
      { en: 'improve mobility unspecified distance assistance timeframe evaluation criterion', ar: 'تحسين تحرك مسافة مساعدة إطار زمني معيار تقويم غير محدد' },
      { en: 'encouraged mobilise nurse action intervention not patient outcome', ar: 'تشجيع تحرك فعل تدخل ممرضة لا نتيجة مريض' },
      { en: 'Correct — walk distance assistant day three measurable goal judgement', ar: 'صحيح — مشي مسافة مساعد يوم ثلاثة حكم هدف قابل قياس' },
    ],
  },
  'q-L04-023-02': {
    vignette: { en: 'Intervention goal distinction repositioning outcome skin pain walking statements.', ar: 'تمييز تدخل هدف إعادة وضع نتيجة جلد ألم عبارات مشي.' },
    optionRationales: [
      { en: 'Correct — repositioning schedule nurse action intervention not patient outcome', ar: 'صحيح — جدول إعادة وضع فعل تدخل ممرضة لا نتيجة مريض' },
      { en: 'skin intact sacrum outcome goal pressure prevention evaluation', ar: 'جلد سليم عجز هدف نتيجة تقويم وقاية ضغط' },
      { en: 'pain score report patient outcome goal analgesia evaluation', ar: 'تقرير درجة ألم هدف نتيجة مريض تقويم مسكن' },
      { en: 'walking bathroom unaided mobility outcome goal patient achievement', ar: 'مشي حمام دون مساعدة هدف نتيجة تحرك إنجاز مريض' },
    ],
  },
  'q-L04-023-03': {
    vignette: { en: 'SMART goal T letter timeframe evaluation deadline care planning.', ar: 'حرف T هدف SMART إطار زمني موعد تقويم تخطيط رعاية.' },
    optionRationales: [
      { en: 'transferable handover quality not SMART goal letter meaning', ar: 'قابل نقل جودة تسليم لا معنى حرف هدف SMART' },
      { en: 'Correct — time bound evaluation deadline written goal judgement date', ar: 'صحيح — محدد وقت موعد تقويم مكتوب تاريخ حكم هدف' },
      { en: 'tested evidence intervention quality not SMART T meaning', ar: 'مختبر دليل جودة تدخل لا معنى T SMART' },
      { en: 'tolerated patient acceptability achievable relevant goal considerations separately', ar: 'محتمل قبول مريض قابل تحقيق ذو صلة اعتبارات هدف' },
    ],
  },
  'q-L04-023-04': {
    vignette: { en: 'Long term goal discharge recovery outcome short term progress steps.', ar: 'هدف طويل مدى خروج تعافٍ نتيجة خطوات تقدم قصيرة.' },
    optionRationales: [
      { en: 'medicine round immediate task short term care action', ar: 'جولة دواء مهمة فورية فعل رعاية قصير مدى' },
      { en: 'this shift action intervention short term progress step', ar: 'فعل وردية هذه تدخل خطوة تقدم قصيرة مدى' },
      { en: 'Correct — discharge recovery outcome destination long term goal definition', ar: 'صحيح — خروج تعافٍ نتيجة وجهة تعريف هدف طويل مدى' },
      { en: 'equipment resource requirement plan logistics not outcome goal', ar: 'معدات متطلب مورد لوجستيات خطة لا هدف نتيجة' },
    ],
  },
  'q-L04-023-05': {
    vignette: { en: 'Below knee amputation independent walking day two goal realism.', ar: 'بتر تحت ركبة مشي مستقل يوم اثنان واقعية هدف.' },
    optionRationales: [
      { en: 'distance independence date measurable criterion clearly stated goal', ar: 'مسافة استقلال تاريخ معيار قابل قياس مذكور بوضوح' },
      { en: 'walking independence specific activity assistance level goal statement', ar: 'مشي استقلال نشاط محدد مستوى مساعدة عبارة هدف' },
      { en: 'mobility recovery relevant amputation rehabilitation patient goal priority', ar: 'تحرك تعافٍ ذو صلة تأهيل بتر أولوية هدف مريض' },
      { en: 'Correct — not achievable timeframe prosthesis wound healing independent walking', ar: 'صحيح — غير قابل تحقيق إطار زمني طرف اصطناعي شفاء جرح مشي' },
    ],
  },
  'q-L04-023-06': {
    vignette: { en: 'Patient centred dressing goal choice technique date outcome statement.', ar: 'هدف ضمادة متمركز مريض اختيار تقنية تاريخ عبارة نتيجة.' },
    optionRationales: [
      { en: 'Correct — patient chosen technique dressing outcome date choice centred', ar: 'صحيح — تقنية مختارة مريض نتيجة ضمادة تاريخ اختيار متمركز' },
      { en: 'nurse dressing frequency intervention task not patient outcome', ar: 'تكرار ضمادة ممرضة مهمة تدخل لا نتيجة مريض' },
      { en: 'wound clean vague outcome no patient choice measure', ar: 'جرح نظيف نتيجة غامضة لا اختيار مريض قياس' },
      { en: 'comply instructions obedience goal patient values choice absent', ar: 'امتثال تعليمات هدف طاعة قيم مريض اختيار غائب' },
    ],
  },
  'q-L04-023-07': {
    vignette: { en: 'Goal partially achieved stated time evaluation plan revision recording.', ar: 'هدف محقق جزئياً وقت مذكور تقويم مراجعة خطة تسجيل.' },
    optionRationales: [
      { en: 'met full criterion partial achievement inaccurate evaluation record', ar: 'محقق معيار كامل إنجاز جزئي سجل تقويم غير دقيق' },
      { en: 'Correct — partially met revise goal intervention plan evaluation judgement', ar: 'صحيح — محقق جزئياً راجع هدفاً تدخلاً خطة حكم تقويم' },
      { en: 'unmet no comment progress partial achievement revision missed', ar: 'غير محقق لا تعليق تقدم إنجاز جزئي مراجعة فائتة' },
      { en: 'applicable goal partial outcome evaluation criterion stated time', ar: 'هدف قابل تطبيق نتيجة جزئية معيار تقويم وقت مذكور' },
    ],
  },
  'q-L04-023-08': {
    vignette: { en: 'Patient participation goal setting ownership valued outcome achievement engagement.', ar: 'مشاركة مريض وضع هدف ملكية نتيجة مقدرة إنجاز انخراط.' },
    optionRationales: [
      { en: 'documentation shortening administrative convenience not patient goal ownership', ar: 'تقصير توثيق راحة إدارية لا ملكية هدف مريض' },
      { en: 'evaluation still required outcome goal time judgement process', ar: 'تقويم ما زال مطلوباً نتيجة هدف وقت عملية حكم' },
      { en: 'Correct — valued goal ownership engagement achievement likelihood patient centred', ar: 'صحيح — هدف مقدر ملكية انخراط احتمالية إنجاز متمركز مريض' },
      { en: 'responsibility transfer nurse accountability support goal partnership remains', ar: 'نقل مسؤولية مساءلة ممرضة دعم شراكة هدف باقية' },
    ],
  },
  'q-L04-023-09': {
    vignette: { en: 'Diagnosis goal timeframe acute pain measurable report analgesia timing.', ar: 'تشخيص هدف إطار زمني ألم حاد تقرير قابل قياس توقيت مسكن.' },
    optionRationales: [
      { en: 'receive analgesia intervention action not pain outcome goal', ar: 'تلقي مسكن فعل تدخل لا هدف نتيجة ألم' },
      { en: 'comfortable eventually vague outcome no timeframe measurable score', ar: 'مرتاح أخيراً نتيجة غامضة لا إطار درجة قابلة قياس' },
      { en: 'nurse reassess intervention action not patient pain outcome', ar: 'إعادة تقييم ممرضة فعل تدخل لا نتيجة ألم مريض' },
      { en: 'Correct — pain below threshold within hour analgesia measurable timeframe', ar: 'صحيح — ألم تحت عتبة خلال ساعة مسكن إطار قابل قياس' },
    ],
  },
  'q-L04-023-10': {
    vignette: { en: 'District nurse unavailable daily dressing goal resources discharge planning flaw.', ar: 'ممرضة منطقة غير متاحة هدف ضمادة يومية موارد عيب تخطيط خروج.' },
    optionRationales: [
      { en: 'Correct — assumes nonexistent resources achievable plan discharge failure setup', ar: 'صحيح — يفترض موارد غير موجودة خطة قابلة تحقيق إعداد فشل خروج' },
      { en: 'daily dressing frequency measurable outcome criterion stated clearly enough', ar: 'تكرار ضمادة يومية معيار نتيجة قابل قياس مذكور بوضوح' },
      { en: 'dressing change provider specific activity goal statement detail', ar: 'تغيير ضمادة مقدم نشاط محدد تفصيل عبارة هدف' },
      { en: 'daily timeframe frequency stated evaluation schedule goal element', ar: 'إطار يومي تكرار مذكور جدول تقويم عنصر هدف' },
    ],
  },
  'q-L04-023-11': {
    vignette: { en: 'Goal copied unchanged five days evaluation outcome judgement absence.', ar: 'هدف منسوخ بلا تغير خمسة أيام غياب حكم تقويم نتيجة.' },
    optionRationales: [
      { en: 'slow improvement evaluated progress goal revision dates expected', ar: 'تحسن بطيء تقدم مقيم تواريخ مراجعة هدف متوقعة' },
      { en: 'Correct — nobody evaluated outcome goal met partial unmet judgement', ar: 'صحيح — لا أحد قيم نتيجة هدف محقق جزئي غير محقق' },
      { en: 'long term goal interim evaluation review dates still', ar: 'هدف طويل مدى تقويم مرحلي تواريخ مراجعة ما زالت' },
      { en: 'independent interventions evaluation outcome goal judgement still required', ar: 'تدخلات مستقلة تقويم نتيجة حكم هدف ما زال مطلوباً' },
    ],
  },
  'q-L04-023-12': {
    vignette: { en: 'No falls admission goal revision observable transfer assistance date.', ar: 'لا سقوط دخول مراجعة هدف انتقال ملاحظ مساعدة تاريخ.' },
    optionRationales: [
      { en: 'bed rails hourly nurse intervention check not outcome', ar: 'قضبان سرير ساعياً فحص تدخل ممرضة لا نتيجة' },
      { en: 'safe all times vague unmeasurable outcome goal statement', ar: 'آمن كل أوقات عبارة هدف نتيجة غامضة غير قابلة قياس' },
      { en: 'Correct — transfers assistant no falls day two observable outcome', ar: 'صحيح — انتقالات مساعد لا سقوط يوم اثنان نتيجة ملاحظة' },
      { en: 'not fall negative vague assistance timeframe evaluation absent', ar: 'لا سقوط سلبي غامض مساعدة إطار تقويم غائب' },
    ],
  },
  // quiz-NV-L04-024 — Developing an Individualised Care Plan — Practice Questions
  'q-L04-024-01': {
    vignette: { en: 'Individualised care plan contents diagnoses goals interventions evaluation criteria.', ar: 'محتويات خطة رعاية فردية تشخيصات أهداف تدخلات معايير تقويم.' },
    optionRationales: [
      { en: 'Correct — diagnoses goals interventions evaluation criteria usable care plan', ar: 'صحيح — تشخيصات أهداف تدخلات معايير تقويم خطة رعاية قابلة استخدام' },
      { en: 'medical orders only nursing diagnoses goals evaluation missing', ar: 'أوامر طبية فقط تشخيصات تمريض أهداف تقويم مفقودة' },
      { en: 'shift tasks list goals evaluation criteria plan missing', ar: 'قائمة مهام وردية أهداف معايير تقويم خطة مفقودة' },
      { en: 'financial details administration billing not clinical care plan', ar: 'تفاصيل مالية إدارة فوترة لا خطة رعاية سريرية' },
    ],
  },
  'q-L04-024-02': {
    vignette: { en: 'Written care plan purpose continuity nurses shifts handover communication.', ar: 'هدف خطة رعاية مكتوبة استمرارية ممرضات ورديات تواصل تسليم.' },
    optionRationales: [
      { en: 'legal protection secondary documentation benefit not main purpose', ar: 'حماية قانونية فائدة توثيق ثانوية لا هدف أساسي' },
      { en: 'Correct — continuity nurses shifts next clinician continues plan understanding', ar: 'صحيح — استمرارية ممرضات ورديات طبيب تالٍ يتابع فهم خطة' },
      { en: 'pharmacy satisfaction medication supply not care plan purpose', ar: 'رضا صيدلية إمداد دواء لا هدف خطة رعاية' },
      { en: 'billing diagnosis recording administration not continuity care purpose', ar: 'تسجيل تشخيص فوترة إدارة لا هدف استمرارية رعاية' },
    ],
  },
  'q-L04-024-03': {
    vignette: { en: 'Evaluation criterion pain outcome timeframe analgesia care plan element.', ar: 'معيار تقويم نتيجة ألم إطار زمني مسكن عنصر خطة رعاية.' },
    optionRationales: [
      { en: 'give analgesia prescribed intervention action not outcome criterion', ar: 'إعطاء مسكن موصوف فعل تدخل لا معيار نتيجة' },
      { en: 'assess pain schedule monitoring intervention not outcome judgement', ar: 'تقييم ألم جدول مراقبة تدخل لا حكم نتيجة' },
      { en: 'Correct — pain below threshold hour analgesia outcome timeframe criterion', ar: 'صحيح — ألم تحت عتبة ساعة مسكن معيار نتيجة إطار زمني' },
      { en: 'back pain history assessment data not evaluation criterion', ar: 'تاريخ ألم ظهر بيانات تقييم لا معيار تقويم' },
    ],
  },
  'q-L04-024-04': {
    vignette: { en: 'Standardised care plan individualisation patient specific adaptation needs assessment.', ar: 'خطة رعاية معيارية فردنة تكيف خاص مريض احتياجات تقييم.' },
    optionRationales: [
      { en: 'goals required standard plan individualised outcome evaluation direction', ar: 'أهداف مطلوبة خطة معيارية اتجاه تقويم نتيجة فردية' },
      { en: 'evaluation required outcome judgement standard plan review dates', ar: 'تقويم مطلوب حكم نتيجة تواريخ مراجعة خطة معيارية' },
      { en: 'medical orders replacement nursing diagnoses goals interventions lost', ar: 'تعويض أوامر طبية تشخيصات تمريض أهداف تدخلات مفقودة' },
      { en: 'Correct — individualisation patient front standard starting point adaptation assessment', ar: 'صحيح — فردنة مريض أمام نقطة بدء معيارية تكيف تقييم' },
    ],
  },
  'q-L04-024-05': {
    vignette: { en: 'Intervention selection evidence scope feasibility patient acceptability criteria planning.', ar: 'اختيار تدخل دليل نطاق جدوى قبول مريض معايير تخطيط.' },
    optionRationales: [
      { en: 'Correct — evidence scope feasible acceptable safe likely carried intervention', ar: 'صحيح — دليل نطاق مجدٍ مقبول آمن محتمل تنفيذ تدخل' },
      { en: 'least time convenience effectiveness safety acceptability criteria ignored', ar: 'أقل وقت راحة فعالية سلامة معايير قبول متجاهلة' },
      { en: 'previous patient intervention individual assessment diagnosis goals mismatch', ar: 'تدخل مريض سابق تقييم فردي تشخيص أهداف عدم تطابق' },
      { en: 'family request evidence scope safety patient acceptability overridden', ar: 'طلب عائلة دليل نطاق سلامة قبول مريض متجاوز' },
    ],
  },
  'q-L04-024-06': {
    vignette: { en: 'Fourth floor no lift stairs inability discharge mobilisation teaching plan.', ar: 'طابق رابع لا مصعد سلالم عدم قدرة خطة تعليم تحريك خروج.' },
    optionRationales: [
      { en: 'ignoring home discharge environment plan failure stairs access', ar: 'تجاهل منزل بيئة خروج فشل خطة وصول سلالم' },
      { en: 'Correct — adapt mobilisation discharge teaching real home stairs situation', ar: 'صحيح — كيف تحريكاً تعليم خروج حالة سلالم منزل حقيقية' },
      { en: 'same goals other patients individual environment ability ignored', ar: 'نفس أهداف مرضى آخرين بيئة فردية قدرة متجاهلة' },
      { en: 'social worker record only nursing mobilisation teaching adaptation', ar: 'سجل أخصائي اجتماعي فقط تكيف تعليم تحريك تمريض' },
    ],
  },
  'q-L04-024-07': {
    vignette: { en: 'Teaching intervention documentation method demonstrated understanding evaluation learning check.', ar: 'توثيق تدخل تعليم طريقة فهم مبرهن تقويم فحص تعلم.' },
    optionRationales: [
      { en: 'advised statement understanding unchecked teaching evaluation impossible record', ar: 'عبارة نصح فهم غير مفحوص تقويم تعليم سجل مستحيل' },
      { en: 'leaflet number materials given learning understanding not demonstrated', ar: 'عدد نشرات مواد معطاة تعلم فهم غير مبرهن' },
      { en: 'Correct — method demonstrated understanding teaching documented evaluated learning outcome', ar: 'صحيح — طريقة فهم مبرهن تعليم موثق نتيجة تعلم مقيمة' },
      { en: 'time spent duration effort learning understanding outcome unknown', ar: 'وقت منفق مدة جهد نتيجة تعلم فهم مجهولة' },
    ],
  },
  'q-L04-024-08': {
    vignette: { en: 'Care plan handover current state met changed next actions.', ar: 'تسليم خطة رعاية حالة حالية محقق متغير أفعال تالية.' },
    optionRationales: [
      { en: 'reading every line handover focus current priorities buried', ar: 'قراءة كل سطر تسليم تركيز أولويات حالية مدفونة' },
      { en: 'unchanged admission stale plan evaluation changes omitted handover', ar: 'بلا تغير دخول خطة قديمة تغيرات تقويم محذوفة تسليم' },
      { en: 'doctor plan only nursing diagnoses goals interventions omitted', ar: 'خطة طبيب فقط تشخيصات تمريض أهداف تدخلات محذوفة' },
      { en: 'Correct — current state met changed next live handover focus', ar: 'صحيح — حالة حالية محقق متغير تالٍ تركيز تسليم حي' },
    ],
  },
  'q-L04-024-09': {
    vignette: { en: 'Care plan diagnoses interventions no dates missing evaluation review.', ar: 'خطة رعاية تشخيصات تدخلات لا تواريخ تقويم مراجعة مفقودان.' },
    optionRationales: [
      { en: 'Correct — evaluation criteria review dates outcome judgement currency missing', ar: 'صحيح — معايير تقويم تواريخ مراجعة حكم نتيجة حداثة مفقودة' },
      { en: 'diagnoses listed plan element present missing dates issue', ar: 'تشخيصات مدرجة عنصر خطة حاضر مشكلة تواريخ مفقودة' },
      { en: 'interventions listed actions present evaluation dates missing element', ar: 'تدخلات مدرجة أفعال حاضرة تواريخ تقويم عنصر مفقود' },
      { en: 'identifiers record administration dates evaluation criteria missing plan', ar: 'معرفات إدارة سجل تواريخ معايير تقويم خطة مفقودة' },
    ],
  },
  'q-L04-024-10': {
    vignette: { en: 'Mobility plan refusal walking pain renegotiate smaller goal agreement.', ar: 'رفض خطة تحرك مشي ألم إعادة تفاوض هدف أصغر اتفاق.' },
    optionRationales: [
      { en: 'continuing written noncompliance pain obstacle engagement plan failure', ar: 'متابعة مكتوب عدم امتثال عائق ألم فشل خطة انخراط' },
      { en: 'Correct — treat pain renegotiate smaller goal document agreement engagement', ar: 'صحيح — عالج ألماً أعد تفاوض هدف أصغر وثق اتفاق انخراط' },
      { en: 'removing goal mobility recovery progress plan direction lost', ar: 'إزالة هدف تحرك تعافٍ تقدم اتجاه خطة مفقود' },
      { en: 'family insistence autonomy pain obstacle coercion engagement damage', ar: 'إصرار عائلة استقلالية عائق ألم إكراه ضرر انخراط' },
    ],
  },
  'q-L04-024-11': {
    vignette: { en: 'Resolved acute pain diagnosis plan two days stale interventions consequence.', ar: 'تشخيص ألم حاد محلول خطة يومان نتيجة تدخلات قديمة.' },
    optionRationales: [
      { en: 'legal invalidity exaggeration stale plan clinical usefulness consequence', ar: 'بطلان قانوني مبالغة خطة قديمة نتيجة فائدة سريرية' },
      { en: 'medical diagnosis transformation nursing label stale data issue', ar: 'تحول تشخيص طبي تسمية تمريض مشكلة بيانات قديمة' },
      { en: 'Correct — interventions continue resolved problem current problem hidden unnecessary', ar: 'صحيح — تدخلات تستمر مشكلة محلولة مشكلة حالية مخفية غير لازمة' },
      { en: 'automatic goal update evaluation review human judgement required', ar: 'تحديث هدف تلقائي تقويم مراجعة حكم إنساني مطلوب' },
    ],
  },
  'q-L04-024-12': {
    vignette: { en: 'Nursing medical fluid restriction plans conflict prescriber clarification records.', ar: 'تعارض خطط تقييد سائل تمريض طبية توضيح واصف سجلات.' },
    optionRationales: [
      { en: 'newer nursing plan conflict safety prescriber reconciliation required', ar: 'خطة تمريض أحدث تعارض سلامة مصالحة واصف مطلوبة' },
      { en: 'easier patient plan fluid overload dehydration safety risk', ar: 'خطة أسهل مريض حمل سائل جفاف خطر سلامة' },
      { en: 'ignoring both review fluid management uncontrolled patient harm', ar: 'تجاهل كلتيهما مراجعة إدارة سائل غير مضبوطة ضرر مريض' },
      { en: 'Correct — clarify prescriber discrepancy update both records reconciled plan', ar: 'صحيح — وضح واصفاً تناقضاً حدث سجلين خطة مصالحة موحدة' },
    ],
  },
  // quiz-NV-L04-025 — Prioritising Care with the ABCDE Framework — Practice Questions
  'q-L04-025-01': {
    vignette: { en: 'ABCDE approach first step airway obstruction hypoxia arrest sequence.', ar: 'نهج ABCDE خطوة أولى انسداد مجرى نقص أكسجة تسلسل توقف.' },
    optionRationales: [
      { en: 'circulation after airway breathing ABCDE emergency assessment sequence', ar: 'دورة بعد مجرى تنفس تسلسل تقييم طارئة ABCDE' },
      { en: 'Correct — airway first obstructed airway hypoxia arrest fastest threat', ar: 'صحيح — مجرى أولاً مجرى مسدود نقص أكسجة توقف أسرع تهديد' },
      { en: 'disability consciousness glucose after airway breathing circulation steps', ar: 'إعاقة وعي غلوكوز بعد خطوات مجرى تنفس دورة' },
      { en: 'exposure whole body examination last ABCDE sequence step', ar: 'كشف فحص جسم كامل آخر خطوة تسلسل ABCDE' },
    ],
  },
  'q-L04-025-02': {
    vignette: { en: 'ABCDE D disability consciousness pupils glucose neurological assessment component.', ar: 'ABCDE D إعاقة وعي حدقتان غلوكوز مكون تقييم عصبي.' },
    optionRationales: [
      { en: 'wound drainage exposure examination finding not disability component', ar: 'تصريف جرح نتيجة فحص كشف لا مكون إعاقة' },
      { en: 'documentation record keeping assessment process not D component', ar: 'توثيق حفظ سجل عملية تقييم لا مكون D' },
      { en: 'Correct — disability consciousness pupils glucose neurological status ABCDE component', ar: 'صحيح — إعاقة وعي حدقتان غلوكوز حالة عصبية مكون ABCDE' },
      { en: 'drug administration treatment intervention not disability assessment component', ar: 'إعطاء دواء تدخل علاج لا مكون تقييم إعاقة' },
    ],
  },
  'q-L04-025-03': {
    vignette: { en: 'Airway management priority stridor drooling upper airway obstruction patient.', ar: 'أولوية إدارة مجرى صرير سيلان لعاب انسداد مجرى علوي مريض.' },
    optionRationales: [
      { en: 'moderate pressure circulation observation not immediate airway threat', ar: 'ضغط معتدل ملاحظة دورة لا تهديد مجرى فوري' },
      { en: 'painful ankle musculoskeletal injury airway breathing stable priority', ar: 'كاحل مؤلم إصابة عضلية هيكلية مجرى تنفس مستقر أولوية' },
      { en: 'mild nausea comfort symptom airway obstruction signs absent', ar: 'غثيان خفيف عرض راحة علامات انسداد مجرى غائبة' },
      { en: 'Correct — stridor drooling upper airway obstruction life minutes threat', ar: 'صحيح — صرير سيلان لعاب انسداد مجرى علوي تهديد حياة دقائق' },
    ],
  },
  'q-L04-025-04': {
    vignette: { en: 'ABCDE exposure whole body hidden injury bleeding warmth dignity.', ar: 'ABCDE كشف جسم كامل إصابة مخفية نزيف دفء كرامة.' },
    optionRationales: [
      { en: 'Correct — whole body hidden problems warmth dignity exposure examination', ar: 'صحيح — جسم كامل مشاكل مخفية دفء كرامة فحص كشف' },
      { en: 'removing clothing leaving off hypothermia dignity harm exposure', ar: 'إزالة ملابس تركها انخفاض حرارة ضرر كرامة كشف' },
      { en: 'light photographs documentation not ABCDE exposure clinical examination', ar: 'صور ضوء توثيق لا فحص سريري كشف ABCDE' },
      { en: 'telling diagnosis communication not physical exposure examination step', ar: 'قول تشخيص تواصل لا خطوة فحص كشف بدني' },
    ],
  },
  'q-L04-025-05': {
    vignette: { en: 'Severe respiratory distress rate saturation speech sentence priority oxygen help.', ar: 'ضيق تنفس شديد معدل تشبع كلام جملة أولوية أكسجين مساعدة.' },
    optionRationales: [
      { en: 'full history first severe breathlessness oxygen help delayed', ar: 'تاريخ كامل أولاً ضيق شديد أكسجين مساعدة متأخران' },
      { en: 'Correct — sit up oxygen target urgent help respiratory distress', ar: 'صحيح — اجلس أكسجين هدف مساعدة عاجلة ضيق تنفس شديد' },
      { en: 'oral fluids breathless aspiration delay oxygen urgent assessment', ar: 'سوائل فموية ضيق استنشاق تأخير أكسجين تقييم عاجل' },
      { en: 'record reassess hour severe distress deterioration unobserved danger', ar: 'سجل أعد تقييم ساعة ضيق شديد تدهور غير ملاحظ خطر' },
    ],
  },
  'q-L04-025-06': {
    vignette: { en: 'Confusion hypoglycaemic episode ABCDE disability consciousness glucose assessment step.', ar: 'تشوش نوبة نقص سكر ABCDE إعاقة وعي غلوكوز خطوة تقييم.' },
    optionRationales: [
      { en: 'airway patency obstruction sounds first step not confusion', ar: 'سالكية مجرى أصوات انسداد خطوة أولى لا تشوش' },
      { en: 'breathing rate saturation chest movement second step assessment', ar: 'معدل تنفس تشبع حركة صدر خطوة تقييم ثانية' },
      { en: 'Correct — disability consciousness glucose confusion hypoglycaemia ABCDE assessment component', ar: 'صحيح — إعاقة وعي غلوكوز تشوش نقص سكر مكون تقييم ABCDE' },
      { en: 'exposure body injury skin examination last sequence step', ar: 'كشف إصابة جسم فحص جلد آخر خطوة تسلسل' },
    ],
  },
  'q-L04-025-07': {
    vignette: { en: 'Circulation assessment concealed abdominal bleeding easiest miss internal haemorrhage.', ar: 'تقييم دورة نزيف بطن مخفي أسهل تفويت نزيف داخلي.' },
    optionRationales: [
      { en: 'visible arm cut obvious bleeding source circulation assessment', ar: 'قطع ذراع مرئي مصدر نزيف واضح تقييم دورة' },
      { en: 'shin bruise visible surface injury bleeding amount apparent', ar: 'كدمة ساق إصابة سطح مرئية كمية نزيف ظاهرة' },
      { en: 'bloodstained dressing visible external bleeding clue circulation assessment', ar: 'ضمادة ملطخة دم دليل نزيف خارجي مرئي تقييم دورة' },
      { en: 'Correct — concealed abdomen bleeding tachycardia pressure distension indirect signs', ar: 'صحيح — نزيف بطن مخفي تسارع قلب ضغط انتفاخ علامات غير مباشرة' },
    ],
  },
  'q-L04-025-08': {
    vignette: { en: 'Fluid bolus remains hypotensive ABCDE repeat senior review escalation.', ar: 'جرعة سائل يبقى منخفض ضغط ABCDE تكرار مراجعة عليا تصعيد.' },
    optionRationales: [
      { en: 'Correct — repeat ABCDE escalate senior nonresponse cause inadequate treatment', ar: 'صحيح — كرر ABCDE صعد علياً لا استجابة سبب علاج غير كافٍ' },
      { en: 'waiting scheduled observation persistent hypotension deterioration unobserved risk', ar: 'انتظار ملاحظة مجدولة انخفاض ضغط مستمر خطر تدهور غير ملاحظ' },
      { en: 'assuming fluid enough hypotension evidence treatment response inadequate', ar: 'افتراض سائل كافٍ دليل انخفاض ضغط استجابة علاج غير كافية' },
      { en: 'oral fluids hypotensive shock absorption aspiration inadequate resuscitation', ar: 'سوائل فموية صدمة انخفاض ضغط امتصاص استنشاق إنعاش غير كافٍ' },
    ],
  },
  'q-L04-025-09': {
    vignette: { en: 'ABCDE sequence repeated intervention treatment findings next problem unmasked.', ar: 'تسلسل ABCDE مكرر تدخل علاج نتائج مشكلة تالية مكشوفة.' },
    optionRationales: [
      { en: 'record repetition documentation requirement not clinical reassessment reason', ar: 'تكرار سجل متطلب توثيق لا سبب إعادة تقييم سريري' },
      { en: 'Correct — treatment changes findings reveals next problem sequence restart', ar: 'صحيح — علاج يغير نتائج يكشف مشكلة تالية إعادة تسلسل' },
      { en: 'equal step time sequence priority life threat order', ar: 'وقت خطوة متساوٍ تسلسل أولوية ترتيب تهديد حياة' },
      { en: 'patient expectation satisfaction not emergency reassessment clinical rationale', ar: 'توقع مريض رضا لا مبرر سريري إعادة تقييم طارئة' },
    ],
  },
  'q-L04-025-10': {
    vignette: { en: 'New tracheostomy noisy breathing saturation falling airway obstruction secretions displacement.', ar: 'فغر رغامى جديد تنفس صاخب تشبع هابط انسداد مجرى إفرازات إزاحة.' },
    optionRationales: [
      { en: 'face mask oxygen tracheostomy obstruction bypassed airway source', ar: 'أكسجين قناع وجه انسداد فغر مصدر مجرى متجاوز' },
      { en: 'document reassess minutes obstructed tracheostomy hypoxia deterioration danger', ar: 'وثق أعد تقييم دقائق فغر مسدود نقص أكسجة خطر تدهور' },
      { en: 'Correct — assess clear airway suction urgent help tracheostomy obstruction', ar: 'صحيح — قيم نظف مجرى شفط مساعدة عاجلة انسداد فغر رغامى' },
      { en: 'nebuliser waiting secretions displaced tube obstruction untreated hypoxia', ar: 'بخاخ انتظار إفرازات أنبوب مزاح انسداد نقص أكسجة غير معالج' },
    ],
  },
  'q-L04-025-11': {
    vignette: { en: 'Hypotension tachycardia rigid abdomen fall internal bleeding circulation priority.', ar: 'انخفاض ضغط تسارع قلب بطن صلب سقوط نزيف داخلي أولوية دورة.' },
    optionRationales: [
      { en: 'exposure bruises later circulation shock internal bleeding first', ar: 'كشف كدمات لاحقاً دورة صدمة نزيف داخلي أولاً' },
      { en: 'full fall history delays shock circulation urgent escalation', ar: 'تاريخ سقوط كامل يؤخر صدمة دورة تصعيداً عاجلاً' },
      { en: 'pain relief before assessment shock cause bleeding unaddressed', ar: 'تخفيف ألم قبل تقييم سبب صدمة نزيف غير معالج' },
      { en: 'Correct — circulation urgent escalation suspected internal bleeding rigid abdomen', ar: 'صحيح — دورة تصعيد عاجل نزيف داخلي مشتبه بطن صلب' },
    ],
  },
  'q-L04-025-12': {
    vignette: { en: 'Stridor neck injury saturation moderate airway emergency definitive management help.', ar: 'صرير إصابة رقبة تشبع معتدل طارئة مجرى إدارة نهائية مساعدة.' },
    optionRationales: [
      { en: 'Correct — airway emergency urgent definitive management stridor neck trauma', ar: 'صحيح — طارئة مجرى إدارة نهائية عاجلة صرير صدمة رقبة' },
      { en: 'oxygen waiting saturation fall obstructed airway arrest risk', ar: 'أكسجين انتظار هبوط تشبع مجرى مسدود خطر توقف' },
      { en: 'neck full flexion trauma airway worsens spinal injury', ar: 'رقبة ثني كامل صدمة مجرى يفاقم إصابة عمود' },
      { en: 'record reassess minutes stridor airway compromise deterioration danger', ar: 'سجل أعد تقييم دقائق صرير مساومة مجرى خطر تدهور' },
    ],
  },
  // quiz-NV-L04-026 — Applying Maslow Hierarchy to Care Priorities — Practice Questions
  'q-L04-026-01': {
    vignette: { en: 'Maslow hierarchy base physiological oxygen fluid balance survival needs.', ar: 'قاعدة هرم ماسلو فيزيولوجية أكسجين توازن سائل احتياجات بقاء.' },
    optionRationales: [
      { en: 'self esteem higher hierarchy respect achievement need level', ar: 'تقدير ذات هرم أعلى مستوى حاجة احترام إنجاز' },
      { en: 'belonging love social level above physiological safety needs', ar: 'انتماء حب مستوى اجتماعي فوق احتياجات فيزيولوجية سلامة' },
      { en: 'Correct — oxygen fluid balance physiological base survival hierarchy needs', ar: 'صحيح — أكسجين توازن سائل قاعدة فيزيولوجية احتياجات بقاء هرم' },
      { en: 'self actualisation highest growth potential hierarchy need level', ar: 'تحقيق ذات أعلى مستوى حاجة هرم إمكان نمو' },
    ],
  },
  'q-L04-026-02': {
    vignette: { en: 'Maslow safety needs falls infection prevention physical security hierarchy.', ar: 'احتياجات سلامة ماسلو سقوط وقاية عدوى أمن بدني هرم.' },
    optionRationales: [
      { en: 'personal potential self actualisation highest growth need level', ar: 'إمكان شخصي تحقيق ذات أعلى مستوى حاجة نمو' },
      { en: 'peer respect esteem level above safety belonging needs', ar: 'احترام أقران مستوى تقدير فوق احتياجات سلامة انتماء' },
      { en: 'group belonging love social level above safety needs', ar: 'انتماء مجموعة حب مستوى اجتماعي فوق احتياجات سلامة' },
      { en: 'Correct — falls infection prevention physical security safety hierarchy needs', ar: 'صحيح — سقوط وقاية عدوى أمن بدني احتياجات هرم سلامة' },
    ],
  },
  'q-L04-026-03': {
    vignette: { en: 'Highest hierarchy diagnosis spiritual wellbeing growth physiological safety comparison.', ar: 'أعلى تشخيص هرم عافية روحية نمو مقارنة فيزيولوجي سلامة.' },
    optionRationales: [
      { en: 'Correct — spiritual wellbeing readiness growth oriented highest hierarchy diagnosis', ar: 'صحيح — عافية روحية جاهزية موجه نمو أعلى تشخيص هرم' },
      { en: 'acute pain physiological need base hierarchy priority diagnosis', ar: 'ألم حاد حاجة فيزيولوجية قاعدة هرم تشخيص أولوية' },
      { en: 'impaired gas exchange physiological oxygen survival base need', ar: 'تبادل غاز مضطرب أكسجين فيزيولوجي بقاء حاجة قاعدة' },
      { en: 'falls risk safety need second hierarchy level diagnosis', ar: 'خطر سقوط حاجة سلامة مستوى هرم ثانٍ تشخيص' },
    ],
  },
  'q-L04-026-04': {
    vignette: { en: 'Breathless patient discharge video attention physiological needs dominate teaching.', ar: 'مريض ضيق نفس فيديو خروج انتباه احتياجات فيزيولوجية تهيمن تعليماً.' },
    optionRationales: [
      { en: 'unmotivated blame breathlessness physiological distress attention explanation missed', ar: 'لوم غير متحفز ضيق ضيق فيزيولوجي تفسير انتباه فائت' },
      { en: 'Correct — unmet physiological breathing needs dominate attention teaching waits', ar: 'صحيح — احتياجات تنفس فيزيولوجية غير ملباة تهيمن انتباهاً تعليم ينتظر' },
      { en: 'video length secondary breathlessness attention capacity physiological priority', ar: 'طول فيديو ثانوي ضيق قدرة انتباه أولوية فيزيولوجية' },
      { en: 'discharge teaching necessary timing breathing comfort learning readiness', ar: 'تعليم خروج ضروري توقيت راحة تنفس جاهزية تعلم' },
    ],
  },
  'q-L04-026-05': {
    vignette: { en: 'Maslow ranking gas exchange falls anxiety body image hierarchy.', ar: 'ترتيب ماسلو تبادل غاز سقوط قلق صورة جسم هرم.' },
    optionRationales: [
      { en: 'anxiety first psychosocial before physiological gas exchange safety', ar: 'قلق أولاً نفسي اجتماعي قبل فيزيولوجي تبادل غاز سلامة' },
      { en: 'falls safety anxiety psychosocial gas physiological order reversed', ar: 'سقوط سلامة قلق نفسي اجتماعي غاز فيزيولوجي ترتيب معكوس' },
      { en: 'Correct — gas physiological falls safety anxiety psychosocial hierarchy ranking', ar: 'صحيح — غاز فيزيولوجي سقوط سلامة قلق نفسي اجتماعي ترتيب هرم' },
      { en: 'body image anxiety psychosocial before physiological safety needs', ar: 'صورة جسم قلق نفسي اجتماعي قبل احتياجات فيزيولوجية سلامة' },
    ],
  },
  'q-L04-026-06': {
    vignette: { en: 'Severe postoperative pain refuses walk physiological priority movement breathing sleep.', ar: 'ألم شديد بعد عملية رفض مشي أولوية فيزيولوجية حركة تنفس نوم.' },
    optionRationales: [
      { en: 'psychological need classification pain physiological sensation function blocking', ar: 'تصنيف حاجة نفسية ألم إحساس فيزيولوجي حجب وظيفة' },
      { en: 'discharge timing pain recovery mobilisation breathing complications prevention', ar: 'توقيت خروج ألم تعافٍ تحريك تنفس وقاية مضاعفات' },
      { en: 'comfort low priority unrelieved pain blocks recovery activities', ar: 'راحة أولوية منخفضة ألم غير مخفف يحجب أنشطة تعافٍ' },
      { en: 'Correct — physiological pain blocks movement sleep breathing complication prevention', ar: 'صحيح — ألم فيزيولوجي يحجب حركة نوم تنفس وقاية مضاعفات' },
    ],
  },
  'q-L04-026-07': {
    vignette: { en: 'Refuses analgesia alert family visit informed choice risks alternatives.', ar: 'رفض مسكن يقظة زيارة عائلة اختيار مستنير مخاطر بدائل.' },
    optionRationales: [
      { en: 'Correct — explain risks alternatives respect informed choice patient autonomy', ar: 'صحيح — اشرح مخاطر بدائل احترم اختياراً مستنيراً استقلالية مريض' },
      { en: 'giving anyway refusal capacity consent violation autonomy harm', ar: 'إعطاء رغم رفض قدرة موافقة انتهاك ضرر استقلالية' },
      { en: 'noncompliance leave risks alternatives discussion support abandoned patient', ar: 'عدم امتثال مغادرة مخاطر بدائل نقاش دعم مريض متروك' },
      { en: 'cancelling visit punishment family support informed choice ignored', ar: 'إلغاء زيارة عقاب دعم عائلة اختيار مستنير متجاهل' },
    ],
  },
  'q-L04-026-08': {
    vignette: { en: 'Overlooked high hierarchy need fear anxiety diagnosis psychosocial assessment planning.', ar: 'حاجة هرم عالية مهملة خوف قلق تشخيص تقييم تخطيط نفسي اجتماعي.' },
    optionRationales: [
      { en: 'airway patency physiological base emergency need rarely overlooked', ar: 'سالكية مجرى قاعدة فيزيولوجية حاجة طارئة نادراً مهملة' },
      { en: 'Correct — fear anxiety diagnosis psychosocial higher hierarchy overlooked planning', ar: 'صحيح — خوف قلق تشخيص نفسي اجتماعي هرم أعلى تخطيط مهمل' },
      { en: 'fluid balance physiological base survival need assessment priority', ar: 'توازن سائل قاعدة فيزيولوجية حاجة بقاء أولوية تقييم' },
      { en: 'pain control physiological priority movement breathing sleep function', ar: 'ضبط ألم أولوية فيزيولوجية حركة تنفس نوم وظيفة' },
    ],
  },
  'q-L04-026-09': {
    vignette: { en: 'ABCDE Maslow hierarchy emergency precedence life threats plan guidance.', ar: 'ABCDE هرم ماسلو أسبقية طارئة تهديدات حياة توجيه خطة.' },
    optionRationales: [
      { en: 'hierarchy overrides ABCDE emergency airway breathing circulation delay', ar: 'هرم يتجاوز ABCDE طارئة مجرى تنفس دورة تأخير' },
      { en: 'identical frameworks ABCDE sequence Maslow needs levels differ', ar: 'أطر متماثلة تسلسل ABCDE مستويات احتياجات ماسلو تختلف' },
      { en: 'Correct — ABCDE emergency precedence hierarchy guides remaining care plan', ar: 'صحيح — ABCDE أسبقية طارئة هرم يوجه خطة رعاية باقية' },
      { en: 'children only ABCDE adult emergency assessment framework universal', ar: 'أطفال فقط ABCDE إطار تقييم طارئة بالغ عالمي' },
    ],
  },
  'q-L04-026-10': {
    vignette: { en: 'New stoma learning readiness physiological safety teaching agreed time.', ar: 'فغر جديد جاهزية تعلم فيزيولوجي سلامة تعليم وقت متفق.' },
    optionRationales: [
      { en: 'insist teaching discharge soon readiness distress learning ineffective', ar: 'إصرار تعليم خروج قريباً جاهزية ضيق تعلم غير فعال' },
      { en: 'postpone stoma care indefinite safety skin pouch complications', ar: 'تأجيل رعاية فغر غير محدد سلامة جلد كيس مضاعفات' },
      { en: 'family takeover care patient autonomy capability learning excluded', ar: 'تولي عائلة رعاية استقلالية مريض قدرة تعلم مستبعدة' },
      { en: 'Correct — physiological safety now teaching agreed readiness time plan', ar: 'صحيح — فيزيولوجي سلامة الآن تعليم جاهزية متفق وقت خطة' },
    ],
  },
  'q-L04-026-11': {
    vignette: { en: 'Respiratory distress test results question breathing stabilise discussion promise.', ar: 'ضيق تنفس سؤال نتائج فحص تثبيت تنفس وعد نقاش.' },
    optionRationales: [
      { en: 'Correct — stabilise breathing promise results discussion comfortable safety respect', ar: 'صحيح — ثبت تنفساً عد نقاش نتائج مريح سلامة احترام' },
      { en: 'detailed explanation immediately distress attention breathing priority delayed', ar: 'شرح مفصل فوراً ضيق انتباه أولوية تنفس متأخرة' },
      { en: 'results unavailable dishonesty trust patient need know ignored', ar: 'نتائج غير متاحة عدم صدق ثقة حاجة مريض معرفة متجاهلة' },
      { en: 'defer doctor explanation breathing crisis patient question dismissed', ar: 'تأجيل طبيب شرح أزمة تنفس سؤال مريض مرفوض' },
    ],
  },
  'q-L04-026-12': {
    vignette: { en: 'Dying patient home wish stable breathing no carer support planning.', ar: 'مريض محتضر رغبة منزل تنفس مستقر لا دعم مقدم رعاية تخطيط.' },
    optionRationales: [
      { en: 'immediate discharge wish safety carer support absent harm', ar: 'خروج فوري رغبة سلامة دعم مقدم غائب ضرر' },
      { en: 'Correct — comfort safety first discharge support safe wish achievable', ar: 'صحيح — راحة سلامة أولاً دعم خروج آمن رغبة قابلة تحقيق' },
      { en: 'refuse discussion autonomy goals home wish ignored planning', ar: 'رفض نقاش استقلالية أهداف رغبة منزل متجاهلة تخطيط' },
      { en: 'medical treatment only comfort safety home goals ignored', ar: 'علاج طبي فقط راحة سلامة أهداف منزل متجاهلة' },
    ],
  },
};
