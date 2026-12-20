/**
 * Phase 124 question depth, batch 124 — quiz-NV-L03-033 (Hypersensitivity Reactions — Practice Questions), quiz-NV-L03-034 (Immunodeficiency and Autoimmune Disorders — Practice Questions), quiz-NV-L03-035 (Clinical Integration and Case Synthesis in Microbiology and Infection Prevention — Practice Questions), quiz-NV-L03-036 (Microbiology and Immunology Review, Exam Preparation and Safety Synthesis — Practice Questions), quiz-NV-L04-001 (Conducting the Health History Interview — Practice Questions), quiz-NV-L04-002 (Review of Systems Across Body Systems — Practice Questions).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH124_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L03-033 — Hypersensitivity Reactions — Practice Questions
  'q-L03-033-01': {
    vignette: { en: 'A student labels mast cells on an allergy diagram in class.', ar: 'طالب يسمي الخلايا البدينة على رسم حساسية في الفصل.' },
    optionRationales: [
      { en: 'Correct — IgE sits on mast cells and triggers immediate mediator release', ar: 'صحيح — يرتبط IgE بالخلايا البدينة ويطلق الوسائط فوراً عند التعرض' },
      { en: 'IgG is mainly for longer term protection, not immediate allergy', ar: 'IgG أساساً للحماية طويلة المدى لا للحساسية الفورية' },
      { en: 'IgM appears early in infection, not in immediate allergy', ar: 'يظهر IgM مبكراً في العدوى لا في الحساسية الفورية' },
      { en: 'IgA guards mucosal surfaces rather than driving anaphylaxis', ar: 'يحمي IgA الأسطح المخاطية ولا يقود الحساسية المفرطة' },
    ],
  },
  'q-L03-033-02': {
    vignette: { en: 'Minutes into a transfusion a man has fever, back pain and dark urine.', ar: 'بعد دقائق من نقل الدم أصيب رجل بحمى وألم ظهر وبول داكن.' },
    optionRationales: [
      { en: 'serum sickness is delayed days, not minutes after transfusion', ar: 'داء المصل يتأخر أياماً لا دقائق بعد نقل الدم' },
      { en: 'contact reactions are delayed skin responses, not haemolysis', ar: 'تفاعلات التماس جلدية متأخرة وليست انحلال دم' },
      { en: 'Correct — antibody lyses incompatible donor red cells, causing these signs', ar: 'صحيح — الأجسام المضادة تحلل كريات المتبرع غير المتوافقة فتسبب العلامات' },
      { en: 'rhinitis does not cause back pain or dark urine', ar: 'التهاب الأنف التحسسي لا يسبب ألم ظهر أو بولاً داكناً' },
    ],
  },
  'q-L03-033-03': {
    vignette: { en: 'A woman develops an itchy rash two days after wearing new earrings.', ar: 'ظهر طفح حاك لامرأة بعد يومين من لبس أقراط جديدة.' },
    optionRationales: [
      { en: 'Correct — nickel contact dermatitis is delayed T cell hypersensitivity', ar: 'صحيح — التهاب الجلد بالنيكل حساسية متأخرة بالخلايا التائية' },
      { en: 'peanut urticaria within minutes is type one, IgE driven', ar: 'شرى الفول السوداني خلال دقائق نوع أول يقوده IgE' },
      { en: 'transfusion haemolysis is antibody mediated type two', ar: 'انحلال الدم بعد النقل نوع ثانٍ بالأجسام المضادة' },
      { en: 'serum sickness is immune complex type three reaction', ar: 'داء المصل تفاعل معقدات مناعية من النوع الثالث' },
    ],
  },
  'q-L03-033-04': {
    vignette: { en: 'A patient collapses with wheeze and swelling after an antibiotic dose.', ar: 'انهار مريض مع صفير وتورم بعد جرعة مضاد حيوي.' },
    optionRationales: [
      { en: 'prone positioning worsens airway and breathing in anaphylaxis', ar: 'الوضع على البطن يزيد سوء مجرى الهواء والتنفس في الحساسية' },
      { en: 'oral antihistamine is too slow and does not reverse shock', ar: 'مضاد الهيستامين الفموي بطيء ولا يعكس الصدمة' },
      { en: 'steroids act slowly and must never delay adrenaline', ar: 'الستيرويدات بطيئة ويجب ألا تؤخر الأدرينالين أبداً' },
      { en: 'Correct — stopping trigger, calling help and intramuscular adrenaline save life', ar: 'صحيح — إيقاف السبب وطلب المساعدة والأدرينالين العضلي ينقذ الحياة' },
    ],
  },
  'q-L03-033-05': {
    vignette: { en: 'A nurse prepares adrenaline while a colleague calls the emergency team.', ar: 'ممرضة تحضر الأدرينالين بينما زميلها ينادي فريق الطوارئ.' },
    optionRationales: [
      { en: 'Correct — outer thigh muscle gives rapid absorption even through clothing', ar: 'صحيح — عضلة الفخذ الخارجية تعطي امتصاصاً سريعاً حتى عبر الملابس' },
      { en: 'subcutaneous abdominal injection absorbs too slowly for shock', ar: 'الحقن تحت جلد البطن يمتص ببطء شديد للصدمة' },
      { en: 'intravenous bolus needs specialist monitoring, not ward first route', ar: 'الجرعة الوريدية تحتاج مراقبة متخصصة وليست أول طريق بالعنبر' },
      { en: 'oral adrenaline is destroyed and useless in anaphylaxis', ar: 'الأدرينالين الفموي يتحطم ولا يفيد في الحساسية المفرطة' },
    ],
  },
  'q-L03-033-06': {
    vignette: { en: 'A recovered anaphylaxis patient asks why she must stay for observation.', ar: 'مريضة تعافت من الحساسية تسأل لماذا تبقى للملاحظة.' },
    optionRationales: [
      { en: 'antibiotic course length is unrelated to post reaction observation', ar: 'مدة المضاد الحيوي لا علاقة لها بملاحظة ما بعد التفاعل' },
      { en: 'adrenaline works within minutes, not after several hours', ar: 'الأدرينالين يعمل خلال دقائق لا بعد ساعات عدة' },
      { en: 'Correct — biphasic reaction can recur hours later without new exposure', ar: 'صحيح — التفاعل ثنائي الطور قد يعود بعد ساعات دون تعرض جديد' },
      { en: 'antihistamines do not cause hypoglycaemia needing observation', ar: 'مضادات الهيستامين لا تسبب نقص سكر يحتاج ملاحظة' },
    ],
  },
  'q-L03-033-07': {
    vignette: { en: 'A vasculitis biopsy shows complexes lodged in small vessel walls.', ar: 'خزعة التهاب أوعية تظهر معقدات عالقة بجدران أوعية صغيرة.' },
    optionRationales: [
      { en: 'T cell killing of infected cells is cell mediated immunity', ar: 'قتل الخلايا التائية للخلايا المصابة مناعة خلوية' },
      { en: 'IgE mast cell histamine release is type one mechanism', ar: 'إطلاق الهيستامين بـ IgE آلية النوع الأول' },
      { en: 'antibody on red cell surface antigen is type two', ar: 'الجسم المضاد على مستضد كرية حمراء نوع ثانٍ' },
      { en: 'Correct — deposited immune complexes activate complement and damage vessels', ar: 'صحيح — المعقدات المناعية المترسبة تنشط المتممة وتتلف الأوعية' },
    ],
  },
  'q-L03-033-08': {
    vignette: { en: 'After a drug dose a man has lip swelling and a hoarse voice.', ar: 'بعد جرعة دواء أصيب رجل بتورم شفاه وصوت أجش.' },
    optionRationales: [
      { en: 'waiting an hour risks complete airway obstruction from oedema', ar: 'انتظار ساعة يخاطر بانسداد كامل لمجرى الهواء بالوذمة' },
      { en: 'Correct — hoarseness signals laryngeal oedema threatening the airway now', ar: 'صحيح — البحة تعني وذمة حنجرة تهدد مجرى الهواء الآن' },
      { en: 'oral antihistamine and discharge ignore a threatened airway', ar: 'مضاد هيستامين فموي وخروج يتجاهلان تهديد مجرى الهواء' },
      { en: 'cold compress cannot treat internal laryngeal swelling', ar: 'الكمادة الباردة لا تعالج تورم الحنجرة الداخلي' },
    ],
  },
  'q-L03-033-09': {
    vignette: { en: 'A ward audit lists triggers of sudden collapse after drug rounds.', ar: 'تدقيق عنبر يسرد أسباب انهيار مفاجئ بعد جولات الأدوية.' },
    optionRationales: [
      { en: 'cold air is not a common hospital anaphylaxis trigger', ar: 'الهواء البارد ليس سبباً شائعاً للحساسية بالمستشفى' },
      { en: 'nickel causes delayed contact dermatitis, not anaphylaxis', ar: 'النيكل يسبب التهاب جلد متأخراً لا حساسية مفرطة' },
      { en: 'Correct — penicillin and latex are classic hospital anaphylaxis triggers', ar: 'صحيح — البنسلين واللاتكس أسباب كلاسيكية للحساسية بالمستشفى' },
      { en: 'distilled water does not trigger IgE mediated anaphylaxis', ar: 'الماء المقطر لا يثير حساسية يقودها IgE أبداً' },
    ],
  },
  'q-L03-033-10': {
    vignette: { en: 'A patient ready for discharge after anaphylaxis asks about prevention.', ar: 'مريض جاهز للخروج بعد الحساسية يسأل عن الوقاية.' },
    optionRationales: [
      { en: 'avoiding all antibiotics for life is neither needed nor safe', ar: 'تجنب كل المضادات مدى الحياة غير لازم وغير آمن' },
      { en: 'antihistamines alone cannot treat a future severe reaction', ar: 'مضادات الهيستامين وحدها لا تعالج تفاعلاً شديداً مستقبلياً' },
      { en: 'follow up is essential because re-exposure can happen', ar: 'المتابعة ضرورية لأن إعادة التعرض قد تحدث' },
      { en: 'Correct — auto injector, allergy record and action advice protect her', ar: 'صحيح — الحاقن الذاتي وسجل الحساسية ونصائح التصرف تحميها' },
    ],
  },
  'q-L03-033-11': {
    vignette: { en: 'A student reaches for antihistamine first during anaphylaxis simulation.', ar: 'طالب يمد يده لمضاد الهيستامين أولاً في محاكاة حساسية.' },
    optionRationales: [
      { en: 'antihistamines are supportive, never first line in anaphylaxis', ar: 'مضادات الهيستامين داعمة وليست خطاً أول أبداً' },
      { en: 'Correct — they ease skin symptoms but not airway or circulation', ar: 'صحيح — تخفف أعراض الجلد لا مجرى الهواء أو الدورة الدموية' },
      { en: 'children also need adrenaline, not antihistamine replacement', ar: 'الأطفال أيضاً يحتاجون أدرينالين لا بديل مضاد هيستامين' },
      { en: 'they cannot completely prevent biphasic reactions occurring', ar: 'لا تستطيع منع التفاعلات ثنائية الطور تماماً أبداً' },
    ],
  },
  'q-L03-033-12': {
    vignette: { en: 'A tuberculin test site is checked at a return clinic visit.', ar: 'يفحص موضع اختبار السل في زيارة عيادة لاحقة.' },
    optionRationales: [
      { en: 'needle mark fading does not determine reading time', ar: 'اختفاء علامة الإبرة لا يحدد وقت القراءة' },
      { en: 'Correct — delayed T cell migration takes one to three days', ar: 'صحيح — هجرة الخلايا التائية المتأخرة تأخذ يوماً لثلاثة أيام' },
      { en: 'this test measures cellular response, not antibody appearance', ar: 'هذا الاختبار يقيس الاستجابة الخلوية لا ظهور الأجسام' },
      { en: 'complement levels are not measured by skin induration', ar: 'مستويات المتممة لا تقاس بتصلب الجلد هذا' },
    ],
  },
  // quiz-NV-L03-034 — Immunodeficiency and Autoimmune Disorders — Practice Questions
  'q-L03-034-01': {
    vignette: { en: 'A toddler has repeated ear infections and is not gaining weight.', ar: 'طفل صغير لديه التهابات أذن متكررة ولا يزداد وزنه.' },
    optionRationales: [
      { en: 'one winter cold is normal and not a warning sign', ar: 'نزلة برد واحدة بالشتاء طبيعية وليست علامة تحذير' },
      { en: 'Correct — frequent ear infections with poor growth suggest immunodeficiency', ar: 'صحيح — التهابات أذن متكررة مع نمو ضعيف توحي بنقص مناعة' },
      { en: 'single gastroenteritis episode is common in healthy children', ar: 'نوبة التهاب معدة واحدة شائعة عند الأطفال الأصحاء' },
      { en: 'mild viral rash alone does not indicate immune defect', ar: 'طفح فيروسي خفيف وحده لا يدل على خلل مناعي' },
    ],
  },
  'q-L03-034-02': {
    vignette: { en: 'A malnourished community clinic reviews infection rates in children.', ar: 'عيادة مجتمع تعاني سوء تغذية تراجع معدلات عدوى الأطفال.' },
    optionRationales: [
      { en: 'Correct — protein energy malnutrition weakens cells, complement and antibody', ar: 'صحيح — سوء تغذية البروتين والطاقة يضعف الخلايا والمتممة والأجسام' },
      { en: 'splenectomy raises risk but is not commonest worldwide cause', ar: 'استئصال الطحال يرفع الخطر لكنه ليس الأشيع عالمياً' },
      { en: 'radiotherapy affects treated patients, not whole populations', ar: 'العلاج الإشعاعي يؤثر مرضى معالجين لا سكاناً كاملين' },
      { en: 'congenital defects are primary, not secondary immunodeficiency', ar: 'العيوب الخلقية نقص مناعة أولي لا ثانوي أبداً' },
    ],
  },
  'q-L03-034-03': {
    vignette: { en: 'A severely immunodeficient child is offered a live vaccine at clinic.', ar: 'طفل نقص مناعة شديد يعرض عليه لقاح حي بالعيادة.' },
    optionRationales: [
      { en: 'allergy in everyone is not the reason to avoid', ar: 'الحساسية عند الجميع ليست سبب التجنب هنا' },
      { en: 'antibiotic content is not the danger of live vaccines', ar: 'محتوى المضاد الحيوي ليس خطر اللقاحات الحية' },
      { en: 'Correct — weakened organism can replicate unchecked and cause disease', ar: 'صحيح — الكائن المضعف قد يتكاثر بلا ضبط ويسبب مرضاً' },
      { en: 'expiry is a storage issue, not an immunity issue', ar: 'انتهاء الصلاحية مشكلة تخزين لا مشكلة مناعة' },
    ],
  },
  'q-L03-034-04': {
    vignette: { en: 'A woman with antibody deficiency keeps getting sinus and chest infections.', ar: 'امرأة بنقص أجسام مضادة تصاب بعدوى جيوب وصدر متكررة.' },
    optionRationales: [
      { en: 'routine steroids would further suppress her immune defence', ar: 'الستيرويدات الروتينية تزيد كبت دفاعها المناعي أكثر' },
      { en: 'antihistamines do not replace missing protective antibody', ar: 'مضادات الهيستامين لا تعوض الجسم المضاد الواقي المفقود' },
      { en: 'Correct — immunoglobulin replacement reduces infections and lung damage', ar: 'صحيح — تعويض الغلوبولين المناعي يقلل العدوى وتلف الرئة' },
      { en: 'effective replacement treatment does exist for antibody deficiency', ar: 'علاج تعويضي فعال موجود فعلاً لنقص الأجسام المضادة' },
    ],
  },
  'q-L03-034-05': {
    vignette: { en: 'A lupus patient develops a rash and joint pain after a beach holiday.', ar: 'مريضة ذئبة أصيبت بطفح وألم مفاصل بعد عطلة شاطئ.' },
    optionRationales: [
      { en: 'drinking water does not trigger autoimmune flares', ar: 'شرب الماء لا يثير نوبات أمراض المناعة الذاتية' },
      { en: 'Correct — ultraviolet sunlight exposes antigens and flares lupus', ar: 'صحيح — ضوء الشمس فوق البنفسجي يكشف المستضدات ويثير الذئبة' },
      { en: 'adequate sleep supports health rather than triggering flare', ar: 'النوم الكافي يدعم الصحة ولا يثير النوبة' },
      { en: 'wearing glasses has no link to autoimmune flare', ar: 'لبس النظارة لا علاقة له بنوبة المناعة الذاتية' },
    ],
  },
  'q-L03-034-06': {
    vignette: { en: 'A rheumatoid patient wants to stop disease modifying drugs suddenly.', ar: 'مريض روماتويد يريد إيقاف أدوية تعديل المرض فجأة.' },
    optionRationales: [
      { en: 'stopping reduces drug effect, it does not increase it', ar: 'الإيقاف يقلل تأثير الدواء ولا يزيده أبداً' },
      { en: 'expiry relates to storage, not to stopping treatment', ar: 'انتهاء الصلاحية يخص التخزين لا إيقاف العلاج' },
      { en: 'allergy is not the usual consequence of stopping', ar: 'الحساسية ليست النتيجة المعتادة لإيقاف هذه الأدوية' },
      { en: 'Correct — sudden withdrawal releases inflammation causing severe flare', ar: 'صحيح — السحب المفاجئ يحرر الالتهاب مسبباً نوبة شديدة' },
    ],
  },
  'q-L03-034-07': {
    vignette: { en: 'A nurse prepares a patient starting immunosuppressive therapy next week.', ar: 'ممرضة تجهز مريضاً سيبدأ علاجاً كابتاً للمناعة الأسبوع القادم.' },
    optionRationales: [
      { en: 'hiding infections removes information needed for safe care', ar: 'إخفاء العدوى يزيل معلومات لازمة لرعاية آمنة' },
      { en: 'teaching delayed until symptoms appear is too late', ar: 'تأخير التعليم حتى ظهور الأعراض متأخر جداً' },
      { en: 'stopping hand hygiene greatly increases infection risk', ar: 'إيقاف نظافة اليدين يزيد خطر العدوى كثيراً' },
      { en: 'Correct — vaccination check and latent infection screening come first', ar: 'صحيح — فحص التطعيم والعدوى الكامنة يأتي أولاً قبل البدء' },
    ],
  },
  'q-L03-034-08': {
    vignette: { en: 'A woman has drooping eyelids and weakness worsening through the day.', ar: 'امرأة لديها تدلي جفون وضعف يزداد خلال اليوم.' },
    optionRationales: [
      { en: 'Correct — antibody blocks acetylcholine receptors in myasthenia gravis', ar: 'صحيح — الجسم المضاد يحجب مستقبلات الأسيتيل كولين بالوهن العضلي' },
      { en: 'type one diabetes destroys insulin producing beta cells', ar: 'سكري النوع الأول يدمر خلايا بيتا المنتجة للأنسولين' },
      { en: 'contact dermatitis is delayed T cell skin reaction', ar: 'التهاب الجلد التماسي تفاعل جلدي متأخر بالخلايا التائية' },
      { en: 'hereditary angioedema is complement regulator deficiency', ar: 'الوذمة الوعائية الوراثية نقص منظم المتممة أساساً' },
    ],
  },
  'q-L03-034-09': {
    vignette: { en: 'A patient with advanced HIV attends for routine nursing review.', ar: 'مريض إيدز متقدم يحضر لمراجعة تمريض روتينية.' },
    optionRationales: [
      { en: 'Correct — opportunistic infection prophylaxis and adherence support are priorities', ar: 'صحيح — وقاية العدوى الانتهازية ودعم الالتزام أولويات أساسية' },
      { en: 'stopping medication accelerates immune decline and viral rebound', ar: 'إيقاف الدواء يسرع تدهور المناعة وعودة الفيروس' },
      { en: 'sick visitors expose him to infections he cannot fight', ar: 'الزوار المرضى يعرضونه لعدوى لا يستطيع مقاومتها' },
      { en: 'food safety teaching prevents serious gastrointestinal infections', ar: 'تعليم سلامة الغذاء يمنع عدوى معوية خطيرة محتملة' },
    ],
  },
  'q-L03-034-10': {
    vignette: { en: 'Two clinic patients have immune defects from very different causes.', ar: 'مريضا عيادة لديهما خلل مناعي لأسباب مختلفة جداً.' },
    optionRationales: [
      { en: 'genetic inheritance defines primary, not secondary deficiency', ar: 'الوراثة الجينية تعرف النقص الأولي لا الثانوي' },
      { en: 'severity varies in both and neither is always fatal', ar: 'الشدة تتفاوت بكليهما ولا أحد قاتل دائماً' },
      { en: 'primary defects usually present in childhood, not only adults', ar: 'العيوب الأولية تظهر بالطفولة غالباً لا البالغين فقط' },
      { en: 'Correct — primary is inherited, secondary acquired from disease or treatment', ar: 'صحيح — الأولي موروث والثانوي مكتسب من مرض أو علاج' },
    ],
  },
  'q-L03-034-11': {
    vignette: { en: 'A patient on methotrexate attends for regular blood monitoring visits.', ar: 'مريض على ميثوتريكسات يحضر زيارات مراقبة دم منتظمة.' },
    optionRationales: [
      { en: 'food antibody testing is not purpose of routine monitoring', ar: 'فحص أجسام الطعام ليس هدف المراقبة الروتينية' },
      { en: 'diagnosis does not need reconfirming at every visit', ar: 'التشخيص لا يحتاج تأكيداً في كل زيارة' },
      { en: 'Correct — monitoring catches marrow, liver, kidney toxicity and organ disease', ar: 'صحيح — المراقبة تكشف سمية نخاع وكبد وكلى ومرض أعضاء' },
      { en: 'blood tests detect problems, they do not cure disease', ar: 'فحوص الدم تكشف المشاكل ولا تشفي المرض نفسه' },
    ],
  },
  'q-L03-034-12': {
    vignette: { en: 'An immunodeficient man asks when he should seek help for fever.', ar: 'رجل ناقص مناعة يسأل متى يطلب مساعدة للحمى.' },
    optionRationales: [
      { en: 'waiting for very high fever delays life saving treatment', ar: 'انتظار حمى عالية جداً يؤخر علاجاً منقذاً للحياة' },
      { en: 'Correct — any fever needs prompt reporting with hygiene precautions', ar: 'صحيح — أي حمى تحتاج إبلاغاً فورياً مع احتياطات نظافة' },
      { en: 'inactivated vaccines are usually safe and useful for him', ar: 'اللقاحات المعطلة آمنة ومفيدة له عادة فعلاً' },
      { en: 'sharing towels spreads organisms to vulnerable skin and mucosa', ar: 'مشاركة المناشف تنشر الكائنات لجلد ومخاطية ضعيفة' },
    ],
  },
  // quiz-NV-L03-035 — Clinical Integration and Case Synthesis in Microbiology and Infection Prevention — Practice Questions
  'q-L03-035-01': {
    vignette: { en: 'A nurse reviews a wound infection case before the ward round.', ar: 'ممرضة تراجع حالة عدوى جرح قبل جولة العنبر.' },
    optionRationales: [
      { en: 'blood group rarely directs infection assessment or action', ar: 'فصيلة الدم نادراً توجه تقييم العدوى أو التصرف' },
      { en: 'Correct — route of transmission and care gaps complete the framework', ar: 'صحيح — طريق الانتقال وفجوات الرعاية يكملان إطار الحالة' },
      { en: 'bed numbers do not explain how infection spread', ar: 'أعداد الأسرة لا تفسر كيفية انتشار العدوى' },
      { en: 'shift pattern alone does not complete case reasoning', ar: 'نمط الوردية وحده لا يكمل استدلال الحالة السريرية' },
    ],
  },
  'q-L03-035-02': {
    vignette: { en: 'A postoperative wound is red, spreading, with pus and fever.', ar: 'جرح بعد عملية أحمر منتشر مع صديد وحمى.' },
    optionRationales: [
      { en: 'prescribing ward antibiotics is outside nursing role here', ar: 'وصف مضادات العنبر خارج دور التمريض هنا' },
      { en: 'Correct — assess, observe, culture correctly and escalate the findings', ar: 'صحيح — قيم ولاحظ وخذ مزرعة صحيحة وصعد النتائج فوراً' },
      { en: 'thick dressing hides spreading infection from view', ar: 'الضمادة السميكة تخفي انتشار العدوى عن النظر' },
      { en: 'waiting for round delays treatment of worsening infection', ar: 'انتظار الجولة يؤخر علاج عدوى متفاقمة خطيرة' },
    ],
  },
  'q-L03-035-03': {
    vignette: { en: 'A patient with C difficile diarrhoea needs hand hygiene teaching.', ar: 'مريض إسهال المطثية العسيرة يحتاج تعليم نظافة يدين.' },
    optionRationales: [
      { en: 'soap does not kill all bacteria, it removes them', ar: 'الصابون لا يقتل كل البكتيريا بل يزيلها ميكانيكياً' },
      { en: 'cost is not reason alcohol rub is unsuitable', ar: 'التكلفة ليست سبب عدم ملاءمة فرك الكحول' },
      { en: 'Correct — alcohol cannot kill spores, washing removes them physically', ar: 'صحيح — الكحول لا يقتل الأبواغ والغسل يزيلها فيزيائياً' },
      { en: 'resistance is not main issue with spore survival', ar: 'المقاومة ليست المشكلة الرئيسية مع بقاء الأبواغ' },
    ],
  },
  'q-L03-035-04': {
    vignette: { en: 'Three patients in one bay develop diarrhoea within two days.', ar: 'ثلاثة مرضى بخليج واحد أصيبوا بإسهال خلال يومين.' },
    optionRationales: [
      { en: 'chronic condition alone does not suggest an outbreak cluster', ar: 'حالة مزمنة وحدها لا توحي بتجمع تفشٍ وبائي' },
      { en: 'single case may be isolated, not yet a cluster', ar: 'حالة واحدة قد تكون معزولة لا تجمعاً بعد' },
      { en: 'different organisms in different units argue against cluster', ar: 'كائنات مختلفة بوحدات مختلفة تنفي التجمع المشترك' },
      { en: 'Correct — same symptom, place and time suggests shared transmission', ar: 'صحيح — نفس العرض والمكان والوقت يوحي بانتقال مشترك' },
    ],
  },
  'q-L03-035-05': {
    vignette: { en: 'A neutropenic patient rigors while his central line is flushed.', ar: 'مريض نقص عدلات يرتعش أثناء غسل خطه المركزي.' },
    optionRationales: [
      { en: 'Correct — stop flush, assess observations and escalate urgently now', ar: 'صحيح — أوقف الغسل وقيم العلامات وصعد عاجلاً الآن' },
      { en: 'flushing faster pushes organisms into bloodstream worsening sepsis', ar: 'الغسل الأسرع يدفع الكائنات لمجرى الدم مفاقماً الإنتان' },
      { en: 'removing line without orders may lose needed access', ar: 'إزالة الخط دون أوامر قد تفقد منفذاً لازماً' },
      { en: 'antipyretic masks fever while bacteraemia continues untreated', ar: 'خافض الحرارة يخفي الحمى بينما تجرثم الدم يستمر' },
    ],
  },
  'q-L03-035-06': {
    vignette: { en: 'A febrile patient has rigors but a clean looking line site.', ar: 'مريض محموم يرتعش لكن موضع خطه يبدو نظيفاً.' },
    optionRationales: [
      { en: 'Correct — hub contamination infects lumen without local site signs', ar: 'صحيح — تلوث المحور يصيب التجويف دون علامات موضعية' },
      { en: 'clean site cannot exclude intraluminal line infection', ar: 'موضع نظيف لا يستبعد عدوى تجويف الخط' },
      { en: 'fever with rigors fits line infection until proven otherwise', ar: 'حمى مع رعشة تناسب عدوى خط حتى يثبت العكس' },
      { en: 'cultures are essential to identify bloodstream organism', ar: 'المزارع ضرورية لتحديد كائن مجرى الدم المسبب' },
    ],
  },
  'q-L03-035-07': {
    vignette: { en: 'The wound infection patient has poorly controlled diabetes mellitus.', ar: 'مريض عدوى الجرح لديه سكري سيئ الضبط جداً.' },
    optionRationales: [
      { en: 'male sex alone weakly affects wound infection risk', ar: 'الجنس الذكري وحده يؤثر ضعيفاً بخطر عدوى الجرح' },
      { en: 'Correct — hyperglycaemia impairs neutrophils and wound perfusion badly', ar: 'صحيح — ارتفاع السكر يضعف العدلات وتروية الجرح بشدة' },
      { en: 'age alone matters less than modifiable glycaemic control', ar: 'العمر وحده أقل أهمية من ضبط سكر قابل للتعديل' },
      { en: 'previous surgery is exposure, not strongest host factor', ar: 'جراحة سابقة تعرض لا أقوى عامل مضيف' },
    ],
  },
  'q-L03-035-08': {
    vignette: { en: 'A nurse prepares to swab an infected surgical wound base.', ar: 'ممرضة تستعد لمسح قاعدة جرح جراحي مصاب.' },
    optionRationales: [
      { en: 'intact surrounding skin grows normal colonising flora only', ar: 'جلد محيط سليم ينمي فلورا مستعمرة طبيعية فقط' },
      { en: 'edge crust contains dead material misleading culture results', ar: 'قشرة الحافة تحوي مادة ميتة تضلل نتائج المزرعة' },
      { en: 'old dressing organisms do not prove wound infection cause', ar: 'كائنات ضمادة قديمة لا تثبت سبب عدوى الجرح' },
      { en: 'Correct — viable base tissue after cleaning yields true pathogen', ar: 'صحيح — نسيج قاعدة حي بعد تنظيف يعطي الممرض الحقيقي' },
    ],
  },
  'q-L03-035-09': {
    vignette: { en: 'A C difficile patient remains on a broad spectrum antibiotic.', ar: 'مريض مطثية عسيرة ما زال على مضاد واسع الطيف.' },
    optionRationales: [
      { en: 'Correct — disrupted gut flora lets C difficile persist and flourish', ar: 'صحيح — فلورا أمعاء مضطربة تسمح للمطثية بالبقاء والازدهار' },
      { en: 'fixed two week stop rule does not exist here', ar: 'قاعدة إيقاف أسبوعين ثابتة غير موجودة هنا' },
      { en: 'allergy is not reason for antibiotic review here', ar: 'الحساسية ليست سبب مراجعة المضاد الحيوي هنا' },
      { en: 'antibiotics do not improve hydration in diarrhoea', ar: 'المضادات لا تحسن الترطيب في حالات الإسهال' },
    ],
  },
  'q-L03-035-10': {
    vignette: { en: 'A central line has been in place for many days now.', ar: 'خط مركزي موجود منذ أيام كثيرة الآن فعلاً.' },
    optionRationales: [
      { en: 'antibiotic locks are not routine prevention for everyone', ar: 'أقفال المضاد ليست وقاية روتينية لكل مريض' },
      { en: 'routine weekly line change increases insertion risks needlessly', ar: 'تغيير خط أسبوعي روتيني يزيد مخاطر إدخال بلا داعٍ' },
      { en: 'Correct — scrub hub every access and review line necessity daily', ar: 'صحيح — افرك المحور كل دخول وراجع ضرورة الخط يومياً' },
      { en: 'month old dressing allows contamination at insertion site', ar: 'ضمادة عمرها شهر تسمح تلوث موضع الإدخال' },
    ],
  },
  'q-L03-035-11': {
    vignette: { en: 'A diarrhoeal patient shares a commode with two bay neighbours.', ar: 'مريض إسهال يشارك كرسي حمام مع جارين بالخليج.' },
    optionRationales: [
      { en: 'cleaning only at shift end leaves transmission continuing', ar: 'تنظيف نهاية الوردية فقط يترك الانتقال مستمراً' },
      { en: 'waiting for culture lets organisms spread meanwhile unchecked', ar: 'انتظار المزرعة يسمح انتشار كائنات بلا ضبط' },
      { en: 'moving others from hospital is disproportionate and impractical', ar: 'نقل الآخرين من المستشفى مفرط وغير عملي' },
      { en: 'Correct — dedicated commode and contact precautions start on suspicion', ar: 'صحيح — كرسي مخصص واحتياطات تماس تبدأ عند الاشتباه' },
    ],
  },
  'q-L03-035-12': {
    vignette: { en: 'Three different infection cases are reviewed together in teaching.', ar: 'ثلاث حالات عدوى مختلفة تراجع معاً في التعليم.' },
    optionRationales: [
      { en: 'cases involve bacteria and devices, not all viral', ar: 'الحالات بكتيريا وأجهزة لا كلها فيروسية أبداً' },
      { en: 'different organisms need different targeted antibiotic choices', ar: 'كائنات مختلفة تحتاج خيارات مضاد موجهة مختلفة' },
      { en: 'Correct — pathogen host route and gaps reasoning links them', ar: 'صحيح — استدلال ممرض ومضيف وطريق وفجوات يربطها' },
      { en: 'most device and wound infections avoid surgery initially', ar: 'معظم عدوى أجهزة وجروح تتجنب جراحة ابتداءً' },
    ],
  },
  // quiz-NV-L03-036 — Microbiology and Immunology Review, Exam Preparation and Safety Synthesis — Practice Questions
  'q-L03-036-01': {
    vignette: { en: 'An exam question asks which drug inhibits bacterial cell walls.', ar: 'سؤال امتحان يسأل أي دواء يثبط جدران خلايا بكتيرية.' },
    optionRationales: [
      { en: 'beta lactams genuinely inhibit bacterial cell wall synthesis', ar: 'بيتا لاكتام تثبط فعلاً بناء جدار خلية بكتيرية' },
      { en: 'Correct — viruses have no cell wall for antivirals to target', ar: 'صحيح — الفيروسات بلا جدار خلية تستهدفه مضادات الفيروسات' },
      { en: 'glycopeptides genuinely block bacterial cell wall building', ar: 'غليكوببتيدات تحجب فعلاً بناء جدار خلية بكتيرية' },
      { en: 'penicillins are beta lactams acting on cell walls', ar: 'البنسلينات بيتا لاكتام تعمل على جدران الخلايا' },
    ],
  },
  'q-L03-036-02': {
    vignette: { en: 'Blood results are reviewed after a recent febrile illness.', ar: 'تراجع نتائج دم بعد مرض حموي حديث نسبياً.' },
    optionRationales: [
      { en: 'Correct — IgM rises first and marks recent infection clearly', ar: 'صحيح — IgM يرتفع أولاً ويدل عدوى حديثة بوضوح' },
      { en: 'IgG persists marking past infection or immunity instead', ar: 'IgG يبقى دالاً عدوى سابقة أو مناعة بدلاً' },
      { en: 'IgA mainly protects mucosal surfaces from organisms', ar: 'IgA يحمي أساساً أسطح مخاطية من الكائنات' },
      { en: 'IgE drives allergy rather than recent infection timing', ar: 'IgE يقود حساسية لا توقيت عدوى حديثة' },
    ],
  },
  'q-L03-036-03': {
    vignette: { en: 'A cytotoxic cell recognises infected cells displaying internal fragments.', ar: 'خلية سامة تتعرف خلايا مصابة تعرض شظايا داخلية.' },
    optionRationales: [
      { en: 'B cells make antibody, they do not kill via MHC one', ar: 'خلايا B تصنع أجساماً ولا تقتل عبر MHC واحد' },
      { en: 'CD4 helpers read class two and coordinate responses', ar: 'مساعدات CD4 تقرأ صنفاً ثانياً وتنسق استجابات' },
      { en: 'Correct — CD8 cytotoxic cells read class one and kill', ar: 'صحيح — خلايا CD8 السامة تقرأ صنفاً أول وتقتل' },
      { en: 'neutrophils phagocytose rather than read MHC class one', ar: 'العدلات تبلع ولا تقرأ MHC صنفاً أول' },
    ],
  },
  'q-L03-036-04': {
    vignette: { en: 'A coughing patient with pulmonary tuberculosis is admitted to isolation.', ar: 'مريض سعال بسل رئوي يدخل غرفة عزل خاصة.' },
    optionRationales: [
      { en: 'droplet precautions insufficient for fine airborne droplet nuclei', ar: 'احتياطات قطيرات غير كافية لنوى قطيرات هوائية دقيقة' },
      { en: 'contact gloves do not stop inhaled tuberculosis organisms', ar: 'قفازات تماس لا توقف كائنات سل مستنشقة' },
      { en: 'Correct — airborne room and fitted respirator match tuberculosis spread', ar: 'صحيح — غرفة هوائية وجهاز تنفس ملائم يناسبان انتشار سل' },
      { en: 'standard precautions alone leave airborne route unprotected', ar: 'احتياطات قياسية وحدها تترك طريقاً هوائياً بلا حماية' },
    ],
  },
  'q-L03-036-05': {
    vignette: { en: 'A nurse removes protective equipment after leaving an isolation room.', ar: 'ممرضة تنزع معدات حماية بعد مغادرة غرفة عزل.' },
    optionRationales: [
      { en: 'eye protection before gloves spreads contamination to face', ar: 'حماية عين قبل قفازات تنشر تلوثاً للوجه' },
      { en: 'mask removal early exposes airway to contaminated hands', ar: 'نزع كمامة مبكراً يعرض مجرى هواء لأيدٍ ملوثة' },
      { en: 'gown before gloves leaves contaminated gloves touching mask', ar: 'عباءة قبل قفازات تترك قفازات ملوثة تلمس كمامة' },
      { en: 'Correct — gloves gown eye protection then mask last outside', ar: 'صحيح — قفازات عباءة حماية عين ثم كمامة أخيراً خارجاً' },
    ],
  },
  'q-L03-036-06': {
    vignette: { en: 'A child returns two months late for next vaccine dose.', ar: 'طفل يعود متأخراً شهرين لجرعة لقاح تالية مجدولة.' },
    optionRationales: [
      { en: 'all doses today adds no benefit and risks reactions', ar: 'كل جرعات اليوم بلا فائدة وتخاطر بتفاعلات' },
      { en: 'restarting wastes previous doses and delays full protection', ar: 'إعادة البدء تهدر جرعات سابقة وتؤخر حماية كاملة' },
      { en: 'Correct — resume series where left off without restarting again', ar: 'صحيح — استأنف سلسلة حيث توقفت دون إعادة بدء' },
      { en: 'abandoning series leaves child unprotected against disease', ar: 'ترك سلسلة يترك طفلاً بلا حماية ضد مرض' },
    ],
  },
  'q-L03-036-07': {
    vignette: { en: 'Blood cultures are due before first antibiotic dose is given.', ar: 'مزارع دم مستحقة قبل إعطاء أول جرعة مضاد.' },
    optionRationales: [
      { en: 'Correct — antibiotics before cultures suppress growth causing false negatives', ar: 'صحيح — مضادات قبل مزارع تكبت نمواً مسببة سلبيات كاذبة' },
      { en: 'cultures before antibiotics preserve chance to identify organism', ar: 'مزارع قبل مضادات تحفظ فرصة تحديد الكائن' },
      { en: 'documenting collection time aids interpretation, harms nothing', ar: 'توثيق وقت جمع يساعد تفسيراً ولا يضر شيئاً' },
      { en: 'bedside labelling prevents specimen mix ups and errors', ar: 'تسمية بجانب سرير تمنع خلط عينات وأخطاء' },
    ],
  },
  'q-L03-036-08': {
    vignette: { en: 'Alcohol rub stations stand outside a spore organism isolation room.', ar: 'محطات فرك كحول تقف خارج غرفة عزل كائن أبواغ.' },
    optionRationales: [
      { en: 'absorption speed is irrelevant to spore killing ability', ar: 'سرعة امتصاص لا علاقة لها بقدرة قتل أبواغ' },
      { en: 'Correct — spores survive alcohol, soap washing removes them mechanically', ar: 'صحيح — أبواغ تنجو كحولاً وغسل صابون يزيلها ميكانيكياً' },
      { en: 'spores are bacterial survival forms, not viruses', ar: 'أبواغ أشكال بقاء بكتيرية وليست فيروسات أبداً' },
      { en: 'price does not determine correct hand hygiene method', ar: 'سعر لا يحدد طريقة نظافة يدين صحيحة' },
    ],
  },
  'q-L03-036-09': {
    vignette: { en: 'A student keeps same gloves between two patient contacts.', ar: 'طالب يبقي نفس قفازات بين تماسين مع مريضين.' },
    optionRationales: [
      { en: 'gloves never replace hand hygiene between patient contacts', ar: 'قفازات لا تعوض نظافة يدين بين تماس مرضى أبداً' },
      { en: 'Correct — hand hygiene still needed and needles penetrate gloves', ar: 'صحيح — نظافة يدين ما زالت لازمة وإبر تخترق قفازات' },
      { en: 'needles easily pierce glove material during sharps injury', ar: 'إبر تثقب مادة قفاز بسهولة أثناء إصابة حادة' },
      { en: 'wearing gloves between patients spreads organisms directly', ar: 'لبس قفازات بين مرضى ينشر كائنات مباشرة' },
    ],
  },
  'q-L03-036-10': {
    vignette: { en: 'A collapsed patient has airway swelling and severe hypotension suddenly.', ar: 'مريض منهار لديه تورم مجرى هواء وانخفاض ضغط شديد.' },
    optionRationales: [
      { en: 'oral steroid acts far too slowly for anaphylaxis', ar: 'ستيرويد فموي يعمل ببطء شديد للحساسية المفرطة' },
      { en: 'oral antihistamine cannot reverse shock or airway oedema', ar: 'مضاد هيستامين فموي لا يعكس صدمة أو وذمة' },
      { en: 'nebulised saline does nothing for anaphylactic shock physiology', ar: 'محلول ملحي مستنشق لا يفعل شيئاً لفيزيولوجيا صدمة' },
      { en: 'Correct — intramuscular adrenaline reverses airway oedema and shock fast', ar: 'صحيح — أدرينالين عضلي يعكس وذمة مجرى هواء وصدمة بسرعة' },
    ],
  },
  'q-L03-036-11': {
    vignette: { en: 'A sterile dressing pack is opened at the patient bedside.', ar: 'تفتح حزمة ضمادة معقمة بجانب سرير المريض.' },
    optionRationales: [
      { en: 'Correct — sight waist height and dryness keep field sterile', ar: 'صحيح — نظر وارتفاع خصر وجفاف تبقي مجالاً معقماً' },
      { en: 'unwatched field cannot be assumed sterile on return', ar: 'مجال غير مراقب لا يفترض معقماً عند عودة' },
      { en: 'below waist items are considered contaminated by rule', ar: 'أشياء تحت خصر تعتبر ملوثة حسب قاعدة' },
      { en: 'wet drape wicks organisms through to sterile field', ar: 'غطاء مبلل يسحب كائنات عبره لمجال معقم' },
    ],
  },
  'q-L03-036-12': {
    vignette: { en: 'A catheter remains because staff fear needing another later.', ar: 'قسطرة تبقى لأن طاقماً يخشى احتياج أخرى لاحقاً.' },
    optionRationales: [
      { en: 'documenting insertion dates supports timely device review safely', ar: 'توثيق تواريخ إدخال يدعم مراجعة جهاز بوقتها' },
      { en: 'daily necessity review reduces device infection risk greatly', ar: 'مراجعة ضرورة يومية تقلل خطر عدوى جهاز كثيراً' },
      { en: 'removing unneeded catheter removes infection entry route', ar: 'إزالة قسطرة غير لازمة تزيل طريق دخول عدوى' },
      { en: 'Correct — keeping device for convenience adds infection risk daily', ar: 'صحيح — إبقاء جهاز للراحة يضيف خطر عدوى يومياً' },
    ],
  },
  // quiz-NV-L04-001 — Conducting the Health History Interview — Practice Questions
  'q-L04-001-01': {
    vignette: { en: 'A nurse begins an admission interview with a new patient.', ar: 'ممرضة تبدأ مقابلة دخول مع مريض جديد بالمستشفى.' },
    optionRationales: [
      { en: 'sharp or dull forces a choice between two', ar: 'حاد أو باهت يجبر اختياراً بين اثنين' },
      { en: 'Correct — invites patient describe problem in own words freely', ar: 'صحيح — يدعو مريضاً وصف مشكلة بكلماته بحرية كاملة' },
      { en: 'yes no surgery question is closed ended format', ar: 'سؤال جراحة بنعم لا صيغة مغلقة النهاية' },
      { en: 'medicine question expects short factual answer only here', ar: 'سؤال أدوية يتوقع إجابة واقعية قصيرة فقط' },
    ],
  },
  'q-L04-001-02': {
    vignette: { en: 'A chief complaint is quoted exactly in admission notes today.', ar: 'شكوى رئيسية تقتبس حرفياً بملاحظات دخول اليوم.' },
    optionRationales: [
      { en: 'verbatim quote may be longer, brevity is not purpose', ar: 'اقتباس حرفي قد يطول وإيجاز ليس هدفاً' },
      { en: 'objective data still documented separately alongside complaint', ar: 'بيانات موضوعية توثق منفصلة بجانب شكوى أيضاً' },
      { en: 'Correct — patient wording preserves intended meaning and emphasis exactly', ar: 'صحيح — صياغة مريض تحفظ معنى مقصوداً وتأكيداً حرفياً' },
      { en: 'pharmacy needs do not drive chief complaint recording', ar: 'احتياجات صيدلية لا تقود تسجيل شكوى رئيسية' },
    ],
  },
  'q-L04-001-03': {
    vignette: { en: 'A patient only says she feels awful this morning.', ar: 'مريضة تقول فقط إنها تشعر بسوء هذا الصباح.' },
    optionRationales: [
      { en: 'criticising word choice shuts down patient account badly', ar: 'انتقاد اختيار كلمة يغلق رواية مريضة بشدة' },
      { en: 'last meal question jumps away from her concern', ar: 'سؤال آخر وجبة يقفز بعيداً عن قلقها' },
      { en: 'calling doctor before exploring may miss key details', ar: 'مناداة طبيب قبل استكشاف قد يفوت تفاصيل مهمة' },
      { en: 'Correct — open prompt lets her define awful in detail', ar: 'صحيح — محفز مفتوح يدعها تعرف سوءاً بتفصيل كامل' },
    ],
  },
  'q-L04-001-04': {
    vignette: { en: 'An allergy band is checked before giving a new medicine.', ar: 'يفحص سوار حساسية قبل إعطاء دواء جديد للمريض.' },
    optionRationales: [
      { en: 'Correct — reaction type separates allergy from intolerance guiding alternatives', ar: 'صحيح — نوع تفاعل يفصل حساسية عن عدم تحمل موجهاً بدائل' },
      { en: 'name alone cannot judge severity or safe alternatives', ar: 'اسم وحده لا يحكم شدة أو بدائل آمنة' },
      { en: 'dispensing pharmacy irrelevant to allergy safety decision', ar: 'صيدلية صرف لا علاقة لها بقرار سلامة حساسية' },
      { en: 'prescription expiry date irrelevant to reaction risk assessment', ar: 'تاريخ انتهاء وصفة لا علاقة له بتقييم خطر' },
    ],
  },
  'q-L04-001-05': {
    vignette: { en: 'An interpreter joins history taking for a patient with limited English.', ar: 'مترجم ينضم لأخذ تاريخ مريض إنجليزيته محدودة جداً.' },
    optionRationales: [
      { en: 'judging reliability is not interpreter role in interview', ar: 'حكم موثوقية ليس دور مترجم بالمقابلة أبداً' },
      { en: 'Correct — speaking directly preserves relationship accuracy and patient dignity', ar: 'صحيح — حديث مباشر يحفظ علاقة ودقة وكرامة مريض' },
      { en: 'young child interpreting risks errors and safeguarding harm', ar: 'ترجمة طفل صغير تخاطر بأخطاء وضرر حماية' },
      { en: 'third person remarks exclude patient from own history', ar: 'ملاحظات شخص ثالث تستبعد مريضاً من تاريخه' },
    ],
  },
  'q-L04-001-06': {
    vignette: { en: 'A postoperative patient in severe pain cannot finish full history.', ar: 'مريض بعد عملية بألم شديد لا يكمل تاريخاً كاملاً.' },
    optionRationales: [
      { en: 'postponing everything till discharge misses urgent safety information', ar: 'تأجيل كل شيء للخروج يفوت معلومات سلامة عاجلة' },
      { en: 'labelling uncooperative is unfair when pain prevents answers', ar: 'وصم بعدم تعاون ظالم حين ألم يمنع إجابات' },
      { en: 'Correct — essential items now, remainder after analgesia works well', ar: 'صحيح — أساسيات الآن وباقي بعد مسكن يعمل جيداً' },
      { en: 'relative answers may be inaccurate and breach autonomy', ar: 'إجابات قريب قد تخطئ وتنتهك استقلالية مريض' },
    ],
  },
  'q-L04-001-07': {
    vignette: { en: 'A nurse reviews interview questions for leading wording problems.', ar: 'ممرضة تراجع أسئلة مقابلة لمشاكل صياغة موجهة للإجابة.' },
    optionRationales: [
      { en: 'exact location question leaves answer completely open ended', ar: 'سؤال موضع دقيق يترك إجابة مفتوحة تماماً' },
      { en: 'aggravating factors question invites patient own description', ar: 'سؤال عوامل مفاقمة يدعو وصف مريض نفسه' },
      { en: 'duration question asks fact without suggesting answer', ar: 'سؤال مدة يسأل حقيقة دون اقتراح إجابة' },
      { en: 'Correct — suggests expected no answer inside question wording itself', ar: 'صحيح — يقترح إجابة لا متوقعة داخل صياغة سؤال' },
    ],
  },
  'q-L04-001-08': {
    vignette: { en: 'An older man with hearing loss answers questions at random.', ar: 'رجل مسن بفقد سمع يجيب أسئلة عشوائياً تماماً.' },
    optionRationales: [
      { en: 'Correct — facing him clear normal volume aids lip reading', ar: 'صحيح — مواجهته بصوت واضح طبيعي تساعد قراءة شفاه' },
      { en: 'shouting distorts speech and reduces intelligibility further still', ar: 'صراخ يشوه كلاماً ويقلل وضوحاً أكثر أيضاً' },
      { en: 'family only history loses patient voice and accuracy', ar: 'تاريخ عائلة فقط يفقد صوت مريض ودقته' },
      { en: 'invented answers create dangerous false clinical record entries', ar: 'إجابات مخترعة تخلق قيود سجل سريري كاذبة خطيرة' },
    ],
  },
  'q-L04-001-09': {
    vignette: { en: 'A woman reports dizziness whenever she stands up quickly.', ar: 'امرأة تبلغ دوخة كلما وقفت بسرعة من سريرها.' },
    optionRationales: [
      { en: 'room temperature preference does not explain postural dizziness', ar: 'تفضيل حرارة غرفة لا يفسر دوخة وضعية' },
      { en: 'Correct — falls medicines and timing reveal cause and risk', ar: 'صحيح — سقوط وأدوية وتوقيت تكشف سبباً وخطراً حقيقياً' },
      { en: 'supplying pharmacy does not change immediate assessment plan', ar: 'صيدلية موردة لا تغير خطة تقييم فورية' },
      { en: 'pillow count unrelated to standing dizziness episodes here', ar: 'عدد وسائد لا علاقة له بنوبات دوخة وقوف' },
    ],
  },
  'q-L04-001-10': {
    vignette: { en: 'A patient quietly discloses her partner hit her yesterday.', ar: 'مريضة تكشف بهدوء أن شريكها ضربها أمس بالمنزل.' },
    optionRationales: [
      { en: 'absolute secrecy promise cannot be kept safely ever', ar: 'وعد سرية مطلقة لا يمكن حفظه بأمان' },
      { en: 'phoning partner alerts alleged abuser increasing danger greatly', ar: 'اتصال بشريك ينبه معتدياً مزعوماً مزيداً خطراً كثيراً' },
      { en: 'Correct — acknowledge ask privately and follow safeguarding pathway properly', ar: 'صحيح — اعترف واسأل بخصوصية واتبع مسار حماية صحيحاً' },
      { en: 'corridor notes breach confidentiality and endanger patient safety', ar: 'ملاحظات ممر تنتهك سرية وتعرض سلامة مريضة' },
    ],
  },
  'q-L04-001-11': {
    vignette: { en: 'A patient cries recalling recent bereavement during family history.', ar: 'مريضة تبكي متذكرة وفاة حديثة أثناء تاريخ عائلة.' },
    optionRationales: [
      { en: 'rushing onward damages trust and history accuracy badly', ar: 'إسراع لاحقاً يضر ثقة ودقة تاريخ بشدة' },
      { en: 'telling her crying unnecessary dismisses genuine grief feelings', ar: 'قول بكاء غير لازم يرفض مشاعر حزن حقيقية' },
      { en: 'leaving unexplained abandons distressed patient without support', ar: 'مغادرة بلا تفسير تترك مريضة متألمة بلا دعم' },
      { en: 'Correct — pause acknowledge feeling offer continue when ready herself', ar: 'صحيح — توقف واعترف شعوراً واعرض متابعة حين تستعد' },
    ],
  },
  'q-L04-001-12': {
    vignette: { en: 'Neither patient nor family can recall regular medicine list.', ar: 'لا مريض ولا عائلة يتذكرون قائمة أدوية منتظمة.' },
    optionRationales: [
      { en: 'Correct — own list bottles or pharmacy record verify safely', ar: 'صحيح — قائمته وزجاجات أو سجل صيدلية تتحقق بأمان' },
      { en: 'recording none risks omitting anticoagulant insulin cardiac drugs', ar: 'تسجيل لا شيء يخاطر حذف مضاد تخثر وأنسولين' },
      { en: 'estimating doses creates dangerous prescribing error risk immediately', ar: 'تقدير جرعات يخلق خطر خطأ وصف خطير فورياً' },
      { en: 'unchecked family memory is unreliable for high risk medicines', ar: 'ذاكرة عائلة غير مفحوصة غير موثوقة لأدوية خطيرة' },
    ],
  },
  // quiz-NV-L04-002 — Review of Systems Across Body Systems — Practice Questions
  'q-L04-002-01': {
    vignette: { en: 'A structured symptom screen is completed system by system today.', ar: 'فحص أعراض منظم يكمل نظاماً بنظام اليوم بالمقابلة.' },
    optionRationales: [
      { en: 'physical examination obtains signs, review collects reported symptoms', ar: 'فحص بدني يحصل علامات ومراجعة تجمع أعراضاً مبلغة' },
      { en: 'laboratory panel is medical workup not symptom screen', ar: 'لوحة مختبر عمل طبي لا فحص أعراض' },
      { en: 'Correct — structured screen across systems defines review of systems', ar: 'صحيح — فحص منظم عبر أنظمة يعرف مراجعة أنظمة' },
      { en: 'discharge summary records episode, not screening interview process', ar: 'ملخص خروج يسجل نوبة لا عملية مقابلة فحص' },
    ],
  },
  'q-L04-002-02': {
    vignette: { en: 'Admission notes separate reported symptoms from measured examination findings.', ar: 'ملاحظات دخول تفصل أعراضاً مبلغة عن نتائج فحص مقاسة.' },
    optionRationales: [
      { en: 'temperature measurement is objective examination finding obtained by nurse', ar: 'قياس حرارة نتيجة فحص موضوعية تحصلها ممرضة' },
      { en: 'crackles heard on auscultation are examination findings too', ar: 'خراخر مسموعة بتسمع نتائج فحص أيضاً كذلك' },
      { en: 'blood pressure measurement is objective sign not symptom', ar: 'قياس ضغط دم علامة موضوعية لا عرض' },
      { en: 'Correct — night sweats reported by patient belong review systems', ar: 'صحيح — تعرق ليلي مبلغ من مريض ينتمي مراجعة أنظمة' },
    ],
  },
  'q-L04-002-03': {
    vignette: { en: 'A patient denies cough sputum and breathlessness during respiratory review.', ar: 'مريض ينفي سعالاً وبلغماً وضيق نفس أثناء مراجعة تنفسية.' },
    optionRationales: [
      { en: 'Correct — denied relevant symptoms are pertinent negatives recorded properly', ar: 'صحيح — أعراض ذات صلة منفية سلبيات مهمة تسجل صحيحاً' },
      { en: 'explicit denials are valuable information not an omission', ar: 'نفي صريح معلومات قيمة لا إغفال أبداً' },
      { en: 'symptom denial cannot replace chest imaging findings ever', ar: 'نفي أعراض لا يعوض نتائج تصوير صدر' },
      { en: 'negative respiratory answers do not end whole interview', ar: 'إجابات تنفسية سلبية لا تنهي مقابلة كاملة' },
    ],
  },
  'q-L04-002-04': {
    vignette: { en: 'A nurse screens urinary symptoms during review of systems interview.', ar: 'ممرضة تفحص أعراضاً بولية أثناء مقابلة مراجعة أنظمة.' },
    optionRationales: [
      { en: 'hearing change screens ears not genitourinary system function', ar: 'تغير سمع يفحص أذنين لا وظيفة جهاز بولي تناسلي' },
      { en: 'Correct — burning passing urine is classic genitourinary screening symptom', ar: 'صحيح — حرقان تمرير بول عرض فحص بولي تناسلي كلاسيكي' },
      { en: 'morning joint stiffness screens musculoskeletal system instead here', ar: 'تيبس مفاصل صباحي يفحص جهازاً عضلياً هيكلياً بدلاً' },
      { en: 'sleep hours screen general wellbeing not urinary tract', ar: 'ساعات نوم تفحص عافية عامة لا مسلكاً بولياً' },
    ],
  },
  'q-L04-002-05': {
    vignette: { en: 'A man reports losing much weight unintentionally over three months.', ar: 'رجل يبلغ فقدان وزن كبير غير مقصود بثلاثة أشهر.' },
    optionRationales: [
      { en: 'recording and moving on misses possible serious cause', ar: 'تسجيل ومتابعة يفوت سبباً خطيراً محتملاً جداً' },
      { en: 'assuming diet effect without asking risks missed malignancy', ar: 'افتراض تأثير غذاء دون سؤال يخاطر ورماً فائتاً' },
      { en: 'Correct — appetite bowel fever sweats characterise loss before interpretation', ar: 'صحيح — شهية وأمعاء وحمى وتعرق تصف فقداناً قبل تفسير' },
      { en: 'imaging before history may target wrong body system', ar: 'تصوير قبل تاريخ قد يستهدف نظام جسم خاطئاً' },
    ],
  },
  'q-L04-002-06': {
    vignette: { en: 'Several reported symptoms point toward one physiological problem together.', ar: 'أعراض مبلغة عدة تشير لمشكلة فيزيولوجية واحدة معاً.' },
    optionRationales: [
      { en: 'throat knee headache cluster lacks shared mechanism story', ar: 'عنقود حلق وركبة وصداع يفتقد آلية مشتركة' },
      { en: 'hair teeth vision symptoms arise unrelated local causes', ar: 'أعراض شعر وأسنان وبصر تنشأ أسباباً موضعية منفصلة' },
      { en: 'scalp wax constipation share no single underlying process', ar: 'فروة وشمع وإمساك لا تشارك عملية أساسية' },
      { en: 'Correct — exertional breathlessness orthopnoea ankle swelling indicate congestion', ar: 'صحيح — ضيق جهد واستلقاء وتورم كاحل يدل احتقاناً' },
    ],
  },
  'q-L04-002-07': {
    vignette: { en: 'An older woman reports new dizziness at clinic review today.', ar: 'امرأة مسنة تبلغ دوخة جديدة بمراجعة عيادة اليوم.' },
    optionRationales: [
      { en: 'Correct — postural onset palpitation focal weakness change triage urgency', ar: 'صحيح — بدء وضعي وخفقان وضعف بؤري يغير إلحاح فرز' },
      { en: 'room warmth preference rarely explains dangerous dizziness causes', ar: 'تفضيل دفء غرفة نادراً يفسر أسباب دوخة خطيرة' },
      { en: 'dispensing pharmacy detail does not stratify dizziness risk', ar: 'تفصيل صيدلية صرف لا يصنف خطر دوخة' },
      { en: 'pillow preference irrelevant unless orthopnoea is present', ar: 'تفضيل وسادة غير ذي صلة إلا بضيق استلقاء' },
    ],
  },
  'q-L04-002-08': {
    vignette: { en: 'A daughter answers every question for her confused mother.', ar: 'ابنة تجيب كل سؤال عن أمها المشوشة ذهنياً.' },
    optionRationales: [
      { en: 'accepting silently misattributes source and excludes patient voice', ar: 'قبول صامت ينسب مصدراً خطأ ويستبعد صوت مريضة' },
      { en: 'Correct — collateral history labelled source while addressing mother directly', ar: 'صحيح — تاريخ جانبي مسمى مصدر مع مخاطبة أم مباشرة' },
      { en: 'excluding daughter loses useful collateral information entirely here', ar: 'استبعاد ابنة يفقد معلومات جانبية مفيدة تماماً' },
      { en: 'recording as mother words falsifies history source attribution', ar: 'تسجيل كلمات أم يزيف نسبة مصدر تاريخ' },
    ],
  },
  'q-L04-002-09': {
    vignette: { en: 'Long standing back pain changes character over recent days.', ar: 'ألم ظهر طويل الأمد يتغير طابعه بأيام حديثة.' },
    optionRationales: [
      { en: 'gardening aggravation fits mechanical musculoskeletal back pain pattern', ar: 'تفاقم بستنة يناسب نمط ألم ظهر ميكانيكي' },
      { en: 'rest easing pain also fits mechanical back pain', ar: 'راحة تخفف ألماً تناسب أيضاً ألم ظهر ميكانيكي' },
      { en: 'Correct — saddle numbness urinary difficulty suggest cauda equina emergency', ar: 'صحيح — خدر سرج وصعوبة بول يوحيان طارئة ذيل فرس' },
      { en: 'occasional morning stiffness fits chronic mechanical pattern usually', ar: 'تيبس صباحي أحياناً يناسب نمطاً ميكانيكياً مزمناً' },
    ],
  },
  'q-L04-002-10': {
    vignette: { en: 'Palpitations and exertional breathlessness occur without chest pain reported.', ar: 'خفقان وضيق نفس جهدي يحدثان دون ألم صدر مبلغ.' },
    optionRationales: [
      { en: 'absent chest pain does not exclude cardiac disease', ar: 'غياب ألم صدر لا يستبعد مرض قلب أبداً' },
      { en: 'recording palpitations alone misses associated cardiac risk symptoms', ar: 'تسجيل خفقان وحده يفوت أعراض خطر قلب مصاحبة' },
      { en: 'waiting routine review delays potentially serious cardiac assessment', ar: 'انتظار مراجعة روتينية يؤخر تقييم قلب خطير محتمل' },
      { en: 'Correct — probe syncope discomfort tolerance trigger focused cardiac assessment', ar: 'صحيح — اسأل إغماء وانزعاجاً وتحملاً وابدأ تقييم قلب مركزاً' },
    ],
  },
  'q-L04-002-11': {
    vignette: { en: 'A patient mentions one episode of blood streaked sputum yesterday.', ar: 'مريض يذكر نوبة بلغم مخطط دم واحدة أمس.' },
    optionRationales: [
      { en: 'Correct — characterise amount frequency fever weight loss then escalate', ar: 'صحيح — صف كمية وتكراراً وحمى وفقد وزن ثم صعد' },
      { en: 'single episode still counts as haemoptysis needing followup', ar: 'نوبة واحدة ما زالت نفث دم يحتاج متابعة' },
      { en: 'extra fluids do not evaluate potentially serious haemoptysis', ar: 'سوائل إضافية لا تقيم نفث دم خطير محتمل' },
      { en: 'delaying till next visit risks missing serious cause', ar: 'تأخير لزيارة تالية يخاطر تفويت سبب خطير' },
    ],
  },
  'q-L04-002-12': {
    vignette: { en: 'Two reported symptoms share a classic metabolic cause together.', ar: 'عرضان مبلغين يشاركان سبباً أيضياً كلاسيكياً معاً فعلاً.' },
    optionRationales: [
      { en: 'tinnitus ankle swelling lack common physiological mechanism together', ar: 'طنين وتورم كاحل يفتقدان آلية فيزيولوجية مشتركة' },
      { en: 'Correct — polyuria excessive thirst classic hyperglycaemia symptom pairing together', ar: 'صحيح — كثرة بول وعطش مفرط ثنائية ارتفاع سكر كلاسيكية' },
      { en: 'constipation blurred distance vision usually separate local causes', ar: 'إمساك وبصر بعيد ضبابي أسباب موضعية منفصلة' },
      { en: 'rash hearing loss share no typical single mechanism', ar: 'طفح وفقد سمع لا يشاركان آلية واحدة نموذجية' },
    ],
  },
};
