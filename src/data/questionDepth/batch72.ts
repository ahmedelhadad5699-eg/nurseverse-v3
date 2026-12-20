/**
 * Handwritten question depth, batch 72 — quiz-NV-L08-010 (Infective Endocarditis: Recognition and Care),
 * quiz-NV-L08-014 (Chronic Obstructive Pulmonary Disease: Assessment and Care),
 * quiz-NV-L08-017 (Tuberculosis: Assessment, Isolation and Treatment),
 * quiz-NV-L08-018 (Pleural Effusion: Assessment and Nursing Care),
 * quiz-NV-L08-022 (Ischemic Stroke: Assessment and Nursing Care),
 * quiz-NV-L08-023 (Hemorrhagic Stroke: Assessment and Nursing Care).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH72_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L08-010 — Infective Endocarditis: Recognition and Care
  'q-L08-010-01': {
    vignette: { en: 'A febrile man who injects drugs develops a new heart murmur.', ar: 'رجل محموم يحقن مخدرات يصاب بنفخة قلب جديدة.' },
    optionRationales: [
      { en: 'Candida can infect valves but rarely causes acute presentation.', ar: 'مبيضة قد تصيب صمامات لكن نادراً تسبب عرضاً حاداً.' },
      { en: 'Clostridium is not a typical acute endocarditis organism.', ar: 'كلوستريديوم ليس كائن التهاب شغاف حاد نموذجياً.' },
      { en: 'Correct — Staphylococcus aureus aggressively infects valves, especially with intravenous drug use.', ar: 'صحيح — مكورات عنقودية ذهبية تصيب صمامات بعدوانية خاصة مع مخدرات وريدية.' },
      { en: 'Influenza is viral and does not form bacterial vegetations.', ar: 'إنفلونزا فيروسية ولا تشكل تنبتات بكتيرية.' },
    ],
  },
  'q-L08-010-02': {
    vignette: { en: 'Mrs Dunn spikes fever; antibiotics are prescribed but not yet given.', ar: 'ترتفع حمى السيدة دان؛ مضادات موصوفة لكن لم تعط بعد.' },
    optionRationales: [
      { en: 'After antibiotics, cultures may sterilise and hide causative organism.', ar: 'بعد مضادات، قد تتعقم مزارع وتخفي كائناً مسبباً.' },
      { en: 'Night timing has no diagnostic advantage for bacteraemia detection.', ar: 'توقيت ليل لا ميزة تشخيصية لكشف تجرثم دم.' },
      { en: 'One set risks contamination ambiguity and misses intermittent bacteraemia.', ar: 'مجموعة واحدة تخاطر بغموض تلوث وتفوت تجرثماً متقطعاً.' },
      { en: 'Correct — draw blood cultures before antibiotics to identify organism and sensitivities.', ar: 'صحيح — اسحب مزارع دم قبل مضادات لتحديد كائن وحساسيات.' },
    ],
  },
  'q-L08-010-03': {
    vignette: { en: 'Mr Osei\'s prosthetic valve history is flagged on his admission chart.', ar: 'يبرز تاريخ صمام السيد أوسي الصناعي على مخطط دخوله.' },
    optionRationales: [
      { en: 'Correct — prosthetic material offers foreign surface bacteria readily colonise during bacteraemia.', ar: 'صحيح — مادة صناعية تقدم سطحاً غريباً تستعمره بكتيريا بسهولة أثناء تجرثم.' },
      { en: 'Seasonal allergy does not seed heart valves with bacteria.', ar: 'حساسية موسمية لا تبذر صمامات قلب ببكتيريا.' },
      { en: 'Mild headache alone is not an endocarditis risk factor.', ar: 'صداع خفيف وحده ليس عامل خطر التهاب شغاف.' },
      { en: 'Normal valves resist infection better than damaged prosthetic surfaces.', ar: 'صمامات طبيعية تقاوم عدوى أفضل من أسطح صناعية متضررة.' },
    ],
  },
  'q-L08-010-04': {
    vignette: { en: 'Mrs Lane asks why intravenous antibiotics continue for many weeks.', ar: 'تسأل السيدة لين لماذا تستمر مضادات وريدية أسابيع كثيرة.' },
    optionRationales: [
      { en: 'One day cannot penetrate vegetations or sterilise infected valve.', ar: 'يوم واحد لا يخترق تنبتات أو يعقم صماماً مصاباً.' },
      { en: 'Correct — vegetations shelter bacteria, needing prolonged intravenous therapy over weeks.', ar: 'صحيح — تنبتات تأوي بكتيريا فتحتاج علاجاً وريدياً مطولاً عبر أسابيع.' },
      { en: 'Three days risks relapse from surviving organisms within vegetations.', ar: 'ثلاثة أيام تخاطر بانتكاس من كائنات باقية داخل تنبتات.' },
      { en: 'One hour is grossly inadequate for endovascular infection eradication.', ar: 'ساعة واحدة غير كافية جداً لاستئصال عدوى داخل وعائية.' },
    ],
  },
  'q-L08-010-05': {
    vignette: { en: 'Painful red nodules appear on Mr Bell\'s fingertips during fever.', ar: 'تظهر عقيدات حمراء مؤلمة على أطراف أصابع السيد بيل أثناء حمى.' },
    optionRationales: [
      { en: 'Wheeze reflects airways narrowing, not immune endocarditis phenomena.', ar: 'أزيز يعكس تضيق مجاري، لا ظواهر التهاب شغاف مناعية.' },
      { en: 'Goitre is thyroid enlargement unrelated to valve infection.', ar: 'تضخم درقية لا علاقة له بعدوى صمام.' },
      { en: 'Correct — Osler nodes are painful fingertip nodules from immune complex deposition.', ar: 'صحيح — عقد أوسلر عقيدات أطراف أصابع مؤلمة من ترسب معقدات مناعية.' },
      { en: 'Ascites signals fluid retention, not fingertip immune lesions.', ar: 'استسقاء يشير لاحتباس سائل، لا آفات أصابع مناعية.' },
    ],
  },
  'q-L08-010-06': {
    vignette: { en: 'Mrs Ford suddenly slurs speech and her left arm drops limply.', ar: 'تلعثم السيدة فورد فجأة ويسقط ذراعها الأيسر مترهلاً.' },
    optionRationales: [
      { en: 'Anxiety does not cause focal weakness with slurred speech.', ar: 'قلق لا يسبب ضعفاً بؤرياً مع كلام متلعثم.' },
      { en: 'Hypoglycaemia can mimic stroke but focal signs demand embolic consideration.', ar: 'نقص سكر قد يحاكي سكتة لكن علامات بؤرية تتطلب اعتبار صمة.' },
      { en: 'Migraine aura rarely explains this abrupt persistent focal deficit.', ar: 'هالة شقيقة نادراً تفسر عجزاً بؤرياً مفاجئاً مستمراً هذا.' },
      { en: 'Correct — vegetation fragments embolise to brain causing sudden ischaemic stroke.', ar: 'صحيح — شظايا تنبتات تنصم لدماغ مسببة سكتة إقفارية مفاجئة.' },
    ],
  },
  'q-L08-010-07': {
    vignette: { en: 'A dentist asks which patient needs prophylaxis before extraction today.', ar: 'يسأل طبيب أسنان أي مريض يحتاج وقاية قبل خلع اليوم.' },
    optionRationales: [
      { en: 'Correct — prosthetic valve patients are highest risk and receive dental prophylaxis.', ar: 'صحيح — مرضى صمام صناعي أعلى خطر ويتلقون وقاية أسنان.' },
      { en: 'Healed atrial septal defect without prosthesis is lower risk.', ar: 'عيب حاجز أذيني ملتئم دون صناعي أقل خطراً.' },
      { en: 'Hypertension alone does not mandate antibiotic prophylaxis before dentistry.', ar: 'ارتفاع ضغط وحده لا يفرض وقاية مضاد قبل طب أسنان.' },
      { en: 'Mild asthma is not a cardiac prophylaxis indication.', ar: 'ربو خفيف ليس استطباب وقاية قلبية.' },
    ],
  },
  'q-L08-010-08': {
    vignette: { en: 'Mr Grant\'s valve leaflet perforates and breathlessness worsens overnight.', ar: 'تنثقب وريقة صمام السيد غرانت ويتفاقم ضيق نفس ليلاً.' },
    optionRationales: [
      { en: 'Hair growth tells nothing about valve destruction progressing.', ar: 'نمو شعر لا يخبر شيئاً عن تقدم تدمير صمام.' },
      { en: 'Correct — watch for heart failure as regurgitation overwhelms cardiac compensation.', ar: 'صحيح — راقب فشل قلب بينما قلس يغلب تعويضاً قلبياً.' },
      { en: 'Taste changes do not warn of acute valvular failure.', ar: 'تغيرات تذوق لا تحذر من فشل صمامي حاد.' },
      { en: 'Sleep position is comfort, not priority monitoring here.', ar: 'وضع نوم راحة، لا مراقبة أولوية هنا.' },
    ],
  },
  'q-L08-010-09': {
    vignette: { en: 'A man who injects drugs prepares discharge after endocarditis treatment.', ar: 'رجل يحقن مخدرات يستعد لخروج بعد علاج التهاب شغاف.' },
    optionRationales: [
      { en: 'Encouraging continued injecting invites recurrent bacteraemia and valve reinfection.', ar: 'تشجيع حقن مستمر يدعو تجرثماً متكرراً وإعادة عدوى صمام.' },
      { en: 'Stopping antibiotics early risks relapse from residual vegetations.', ar: 'إيقاف مضادات مبكراً يخاطر بانتكاس من تنبتات متبقية.' },
      { en: 'Correct — link support services and teach reinfection and fever warning signs.', ar: 'صحيح — اربط خدمات دعم وعلم إعادة عدوى وعلامات حمى تحذيرية.' },
      { en: 'Ignoring fever delays detection of relapsing endocarditis dangerously.', ar: 'تجاهل حمى يؤخر كشف التهاب شغاف منتكس خطيراً.' },
    ],
  },
  'q-L08-010-10': {
    vignette: { en: 'Mrs Iqbal develops pulmonary oedema from a destroyed mitral valve.', ar: 'تصاب السيدة إقبال بوذمة رئوية من صمام تاجي مدمر.' },
    optionRationales: [
      { en: 'Mild fever alone is managed medically, not urgent surgery.', ar: 'حمى خفيفة وحدها تعالج طبياً، لا جراحة عاجلة.' },
      { en: 'Fatigue is nonspecific and does not mandate valve surgery.', ar: 'إرهاق غير نوعي ولا يفرض جراحة صمام.' },
      { en: 'Nausea alone never indicates emergency cardiac operation.', ar: 'غثيان وحده لا يشير أبداً لعملية قلب طارئة.' },
      { en: 'Correct — acute heart failure from valve destruction needs urgent surgical intervention.', ar: 'صحيح — فشل قلب حاد من تدمير صمام يحتاج تدخلاً جراحياً عاجلاً.' },
    ],
  },
  'q-L08-010-11': {
    vignette: { en: 'Mr Webb\'s ECG shows lengthening PR interval during aortic endocarditis.', ar: 'يظهر تخطيط السيد ويب فاصل PR يطول أثناء التهاب شغاف أورطي.' },
    optionRationales: [
      { en: 'Correct — aortic root abscess extends toward conduction tissue causing heart block.', ar: 'صحيح — خراج جذر أورطي يمتد نحو نسيج توصيل مسبباً حصار قلب.' },
      { en: 'Lengthening PR is deterioration, not improvement in infection.', ar: 'إطالة PR تدهور، لا تحسن في عدوى.' },
      { en: 'Dehydration does not selectively prolong AV conduction here.', ar: 'جفاف لا يطيل توصيلاً أذينياً بطينياً انتقائياً هنا.' },
      { en: 'New PR prolongation in endocarditis is never dismissed normal.', ar: 'إطالة PR جديدة في التهاب شغاف لا ترفض طبيعية أبداً.' },
    ],
  },
  'q-L08-010-12': {
    vignette: { en: 'Nurse Ana collects cultures from separate sites before first antibiotic dose.', ar: 'تجمع الممرضة آنا مزارع من مواقع منفصلة قبل جرعة مضاد أولى.' },
    optionRationales: [
      { en: 'All from one line risks line contamination masquerading bacteraemia.', ar: 'كلها من خط واحد تخاطر بتلوث خط يتنكر تجرثماً.' },
      { en: 'Correct — separate venepunctures with asepsis prove persistent bacteraemia and limit contamination.', ar: 'صحيح — بزل وريدي منفصل بتعقيم يثبت تجرثماً مستمراً ويحد تلوثاً.' },
      { en: 'After antibiotics, organism recovery falls and diagnosis may vanish.', ar: 'بعد مضادات، استرداد كائن ينخفض وقد يختفي تشخيص.' },
      { en: 'Non-sterile gloves contaminate bottles and skin flora results.', ar: 'قفازات غير معقمة تلوث قارورات ونتائج فلورا جلد.' },
    ],
  },
  // quiz-NV-L08-014 — Chronic Obstructive Pulmonary Disease: Assessment and Care
  'q-L08-014-01': {
    vignette: { en: 'Mr Nash smoked heavily for decades and now wheezes climbing stairs.', ar: 'دخن السيد ناش بشدة عقوداً والآن يزيز بصعود درج.' },
    optionRationales: [
      { en: 'Alcohol injures liver and brain, not primarily airways obstruction.', ar: 'كحول يصيب كبداً ودماغاً، لا انسداد مجاري أساساً.' },
      { en: 'Obesity worsens breathlessness but does not cause COPD itself.', ar: 'سمنة تفاقم ضيق نفس لكن لا تسبب COPD نفسه.' },
      { en: 'Correct — tobacco smoke chronically inflames and destroys airways and alveoli.', ar: 'صحيح — دخان تبغ يلهب ويدمر مجاري وحويصلات مزمناً.' },
      { en: 'Diabetes damages vessels and nerves, not airflow limitation directly.', ar: 'سكري يضر أوعية وأعصاباً، لا تحديد تدفق هواء مباشرة.' },
    ],
  },
  'q-L08-014-02': {
    vignette: { en: 'Mrs Shah blows into a spirometer to confirm obstructive lung disease.', ar: 'تنفخ السيدة شاه في مقياس تنفس لتأكيد مرض رئة انسدادي.' },
    optionRationales: [
      { en: 'Chest X-ray may show hyperinflation but cannot diagnose obstruction.', ar: 'أشعة صدر قد تظهر فرط انتفاخ لكن لا تشخص انسداداً.' },
      { en: 'ECG records cardiac electricity, not expiratory airflow limitation.', ar: 'تخطيط يسجل كهرباء قلب، لا تحديد تدفق زفيري.' },
      { en: 'Sputum stain identifies organisms, not persistent airflow obstruction.', ar: 'صبغة بلغم تحدد كائنات، لا انسداد تدفق مستمراً.' },
      { en: 'Correct — spirometry demonstrates persistent airflow obstruction after bronchodilator testing.', ar: 'صحيح — قياس تنفس يظهر انسداد تدفق مستمراً بعد اختبار موسع قصبي.' },
    ],
  },
  'q-L08-014-03': {
    vignette: { en: 'Mr Doyle still smokes despite worsening COPD breathlessness each winter.', ar: 'ما يزال السيد دويل يدخن رغم تفاقم ضيق COPD كل شتاء.' },
    optionRationales: [
      { en: 'Correct — stopping smoking most effectively slows further lung function decline.', ar: 'صحيح — إيقاف تدخين يبطئ بفعالية أكبر تدهور وظيفة رئة إضافياً.' },
      { en: 'Bed rest deconditions muscles and worsens exertional breathlessness.', ar: 'راحة سرير تضعف عضلات وتفاقم ضيق جهد.' },
      { en: 'High-salt diet retains fluid without protecting damaged airways.', ar: 'حمية عالية ملح تحتبس سائلاً دون حماية مجاري متضررة.' },
      { en: 'Steroids for all cause harm without slowing underlying progression.', ar: 'ستيرويدات للجميع تسبب ضرراً دون إبطاء تقدم كامن.' },
    ],
  },
  'q-L08-014-04': {
    vignette: { en: 'Mrs Cole exhales slowly through pursed lips during a breathless episode.', ar: 'تزفر السيدة كول ببطء عبر شفاه مضمومة أثناء نوبة ضيق.' },
    optionRationales: [
      { en: 'Faster breathing traps more air and worsens dynamic hyperinflation.', ar: 'تنفس أسرع يحبس هواء أكثر ويفاقم فرط انتفاخ ديناميكياً.' },
      { en: 'Correct — pursed lips create back pressure splinting airways open during exhalation.', ar: 'صحيح — شفاه مضمومة تخلق ضغطاً خلفياً يدعم مجاري مفتوحة أثناء زفير.' },
      { en: 'Technique improves ventilation efficiency rather than reducing oxygen deliberately.', ar: 'تقنية تحسن كفاءة تهوية بدل تقليل أكسجين عمداً.' },
      { en: 'Coughing may clear sputum but is not technique purpose.', ar: 'سعال قد يصفي بلغماً لكن ليس غرض تقنية.' },
    ],
  },
  'q-L08-014-05': {
    vignette: { en: 'A COPD patient prone to carbon dioxide retention receives controlled oxygen.', ar: 'مريض COPD عرضة لاحتباس ثاني أكسيد كربون يتلقى أكسجيناً متحكماً.' },
    optionRationales: [
      { en: 'Higher saturation targets risk worsening hypercapnia in retainers.', ar: 'أهداف تشبع أعلى تخاطر بتفاقم فرط كربون في محتبسين.' },
      { en: 'Full saturation with uncontrolled oxygen can suppress ventilatory drive.', ar: 'تشبع كامل بأكسجين غير متحكم قد يكبت دافع تهوية.' },
      { en: 'Correct — eighty-eight to ninety-two per cent balances hypoxia against carbon dioxide retention.', ar: 'صحيح — ثمانية وثمانون لاثنين وتسعين بالمئة يوازن نقص أكسجين مقابل احتباس كربون.' },
      { en: 'Seventy to eighty leaves tissues dangerously hypoxic without benefit.', ar: 'سبعون لثمانين يترك أنسجة ناقصة أكسجين خطيراً دون فائدة.' },
    ],
  },
  'q-L08-014-06': {
    vignette: { en: 'Nurse Tom selects a mask delivering a fixed oxygen concentration.', ar: 'يختار الممرض توم قناعاً يوصل تركيز أكسجين ثابتاً.' },
    optionRationales: [
      { en: 'Simple masks vary concentration with breathing pattern and flow.', ar: 'أقنعة بسيطة تغير تركيزاً مع نمط تنفس وتدفق.' },
      { en: 'Non-rebreathers deliver high uncontrolled concentrations unsuitable for retainers.', ar: 'أقنعة عدم إعادة تنفس توصل تركيزات عالية غير متحكمة غير مناسبة لمحتبسين.' },
      { en: 'Nasal cannula concentration varies and high flow is uncontrolled.', ar: 'تركيز قنية أنفية يتغير وتدفق عالٍ غير متحكم.' },
      { en: 'Correct — Venturi mask entrains air precisely to deliver fixed inspired oxygen.', ar: 'صحيح — قناع فنتوري يسحب هواء بدقة لتوصيل أكسجين مستنشق ثابت.' },
    ],
  },
  'q-L08-014-07': {
    vignette: { en: 'Mrs Hart books autumn vaccination to avoid COPD exacerbations this winter.', ar: 'تحجز السيدة هارت تطعيم خريف لتجنب تفاقمات COPD هذا شتاء.' },
    optionRationales: [
      { en: 'Correct — influenza vaccination prevents viral infections triggering COPD exacerbations.', ar: 'صحيح — تطعيم إنفلونزا يمنع عدوى فيروسية تثير تفاقمات COPD.' },
      { en: 'Rabies vaccine prevents bite-transmitted virus, not respiratory exacerbations.', ar: 'لقاح داء كلب يمنع فيروس عض، لا تفاقمات تنفسية.' },
      { en: 'Typhoid vaccination targets foodborne bacterial infection, not airways.', ar: 'تطعيم تيفوئيد يستهدف عدوى بكتيرية غذائية، لا مجاري.' },
      { en: 'Hepatitis A protection does not reduce respiratory exacerbation risk.', ar: 'حماية التهاب كبد A لا تقلل خطر تفاقم تنفسي.' },
    ],
  },
  'q-L08-014-08': {
    vignette: { en: 'Mr Price coughs green sputum and needs his inhaler far more.', ar: 'يسعل السيد برايس بلغماً أخضر ويحتاج منشقه أكثر بكثير.' },
    optionRationales: [
      { en: 'Better sleep suggests stability, not an exacerbation beginning.', ar: 'نوم أفضل يوحي باستقرار، لا بدء تفاقم.' },
      { en: 'Correct — purulent sputum with increased breathlessness signals infective COPD exacerbation.', ar: 'صحيح — بلغم قيحي مع ضيق متزايد يشير لتفاقم COPD عدوي.' },
      { en: 'Clear sputum without worsening symptoms is usually baseline.', ar: 'بلغم صافٍ دون تفاقم أعراض أساسي عادة.' },
      { en: 'Weight gain alone points fluid or nutrition, not exacerbation.', ar: 'اكتساب وزن وحده يشير لسائل أو تغذية، لا تفاقم.' },
    ],
  },
  'q-L08-014-09': {
    vignette: { en: 'A breathless COPD patient reaches for reliever therapy in clinic.', ar: 'مريض COPD ضيق نفس يمد يده لعلاج مسكن في عيادة.' },
    optionRationales: [
      { en: 'Antibiotics help only when infective exacerbation features present.', ar: 'مضادات تساعد فقط عندما ملامح تفاقم عدوي موجودة.' },
      { en: 'Opioids sedate and depress ventilation without opening airways.', ar: 'أفيونات تهدئ وتكبت تهوية دون فتح مجاري.' },
      { en: 'Correct — short-acting bronchodilators rapidly relax airway smooth muscle relieving obstruction.', ar: 'صحيح — موسعات قصبية قصيرة فعل ترخي عضلة مجرى بسرعة مخففة انسداداً.' },
      { en: 'Antihistamines treat allergy, not COPD airflow obstruction symptoms.', ar: 'مضادات هيستامين تعالج حساسية، لا أعراض انسداد COPD.' },
    ],
  },
  'q-L08-014-10': {
    vignette: { en: 'On high-flow oxygen, Mrs Gray grows drowsy with flapping tremor.', ar: 'على أكسجين عالي تدفق، تصبح السيدة غراي نعسانة برعاش رفرفي.' },
    optionRationales: [
      { en: 'Pain does not explain drowsiness with asterixis after oxygen.', ar: 'ألم لا يفسر نعاساً مع رعاش بعد أكسجين.' },
      { en: 'Anxiety causes alert agitation, not depressed consciousness here.', ar: 'قلق يسبب هياجاً يقظاً، لا وعياً منخفضاً هنا.' },
      { en: 'Hypoglycaemia remains possible but tremor pattern points elsewhere.', ar: 'نقص سكر يبقى محتملاً لكن نمط رعاش يشير لمكان آخر.' },
      { en: 'Correct — uncontrolled oxygen worsened carbon dioxide retention causing drowsiness and asterixis.', ar: 'صحيح — أكسجين غير متحكم فاقم احتباس ثاني أكسيد كربون مسبباً نعاساً ورعاشاً.' },
    ],
  },
  'q-L08-014-11': {
    vignette: { en: 'An arterial gas shows acidaemia with raised carbon dioxide in COPD.', ar: 'يظهر غاز شرياني حمض دم مع ثاني أكسيد كربون مرتفع في COPD.' },
    optionRationales: [
      { en: 'Correct — low pH with high carbon dioxide defines acute respiratory acidosis.', ar: 'صحيح — pH منخفض مع ثاني أكسيد كربون مرتفع يعرف حماضاً تنفسياً حاداً.' },
      { en: 'Normal pH and carbon dioxide exclude respiratory acidosis entirely.', ar: 'pH وثاني أكسيد طبيعيان يستبعدان حماضاً تنفسياً كلياً.' },
      { en: 'Alkalaemia with low carbon dioxide is respiratory alkalosis instead.', ar: 'قلوية دم مع ثاني أكسيد منخفض قلاء تنفسي بدلاً.' },
      { en: 'Borderline normal values do not show acute acidotic decompensation.', ar: 'قيم طبيعية حدية لا تظهر تدهوراً حماضياً حاداً.' },
    ],
  },
  'q-L08-014-12': {
    vignette: { en: 'End-stage COPD leaves Mrs Reed housebound; she wishes remain home.', ar: 'COPD نهائي يترك السيدة ريد حبيسة منزل؛ تتمنى بقاء منزل.' },
    optionRationales: [
      { en: 'Immediate transfer contradicts her goals without addressing symptom burden.', ar: 'نقل فوري يناقض أهدافها دون معالجة عبء أعراض.' },
      { en: 'Correct — palliative and community respiratory support controls symptoms respecting home preference.', ar: 'صحيح — دعم تلطيفي وتنفسي مجتمعي يتحكم أعراضاً محترماً تفضيل منزل.' },
      { en: 'Bed rest alone accelerates deconditioning and breathlessness spirals.', ar: 'راحة سرير وحدها تسرع ضعفاً ودوامات ضيق نفس.' },
      { en: 'No follow-up abandons symptom crises and carer support needs.', ar: 'لا متابعة تهجر أزمات أعراض واحتياجات دعم مقدم رعاية.' },
    ],
  },
  // quiz-NV-L08-017 — Tuberculosis: Assessment, Isolation and Treatment
  'q-L08-017-01': {
    vignette: { en: 'Mr Hale coughs for weeks in a crowded waiting room today.', ar: 'يسعل السيد هيل أسابيع في غرفة انتظار مزدحمة اليوم.' },
    optionRationales: [
      { en: 'Contaminated food spreads enteric pathogens, not pulmonary tuberculosis mainly.', ar: 'طعام ملوث ينشر ممرضات معوية، لا سلاً رئوياً أساساً.' },
      { en: 'Correct — airborne droplet nuclei from coughing remain suspended and inhaled.', ar: 'صحيح — نوى قطيرات هوائية من سعال تبقى معلقة وتستنشق.' },
      { en: 'Blood transfusion is not tuberculosis transmission route ordinarily.', ar: 'نقل دم ليس طريق انتقال سل عادة.' },
      { en: 'Insect bites do not transmit Mycobacterium tuberculosis between people.', ar: 'لدغات حشرات لا تنقل متفطرة سلية بين أشخاص.' },
    ],
  },
  'q-L08-017-02': {
    vignette: { en: 'Suspected pulmonary tuberculosis arrives coughing blood-streaked sputum at triage.', ar: 'سل رئوي مشتبه يصل يسعل بلغماً مخططاً بدم عند فرز.' },
    optionRationales: [
      { en: 'Open ward exposes vulnerable patients to airborne infectious particles.', ar: 'جناح مفتوح يعرض مرضى ضعفاء لجسيمات عدوية هوائية.' },
      { en: 'Shared room multiplies contacts breathing contaminated shared air.', ar: 'غرفة مشتركة تضاعف مخالطين يتنفسون هواء مشتركاً ملوثاً.' },
      { en: 'Correct — negative-pressure single room contains airborne droplet nuclei safely.', ar: 'صحيح — غرفة مفردة ضغط سلبي تحتوي نوى قطيرات هوائية بأمان.' },
      { en: 'Corridor bed spreads aerosols along busy thoroughfare uncontrolled.', ar: 'سرير ممر ينشر رذاذاً على طريق مزدحم دون تحكم.' },
    ],
  },
  'q-L08-017-03': {
    vignette: { en: 'Nurse Priya prepares enter tuberculosis isolation room for sputum collection.', ar: 'تستعد الممرضة بريا لدخول غرفة عزل سل لجمع بلغم.' },
    optionRationales: [
      { en: 'Surgical masks leak around edges and poorly filter nuclei.', ar: 'أقنعة جراحية تسرب حول حواف وترشح نوى ضعيفاً.' },
      { en: 'Cloth masks lack fit and filtration for airborne tuberculosis.', ar: 'أقنعة قماش تفتقر ملاءمة وترشيحاً لسل هوائي.' },
      { en: 'No mask leaves lungs directly exposed to infectious aerosols.', ar: 'لا قناع يترك رئتين مكشوفتين مباشرة لرذاذ عدوي.' },
      { en: 'Correct — fitted N95 or FFP3 respirator filters airborne droplet nuclei.', ar: 'صحيح — جهاز تنفس N95 أو FFP3 ملائم يرشح نوى قطيرات هوائية.' },
    ],
  },
  'q-L08-017-04': {
    vignette: { en: 'Mrs Fox panics seeing orange urine after starting tuberculosis treatment.', ar: 'تفزع السيدة فوكس ترى بولاً برتقالياً بعد بدء علاج سل.' },
    optionRationales: [
      { en: 'Correct — rifampicin harmlessly colours urine, tears and sweat orange.', ar: 'صحيح — ريفامبيسين يلون بولاً ودموعاً وعرقاً برتقالياً بلا ضرر.' },
      { en: 'Blue skin is not a rifampicin effect patients expect.', ar: 'جلد أزرق ليس أثر ريفامبيسين يتوقعه مرضى.' },
      { en: 'Hair growth is unrelated to rifampicin therapy effects.', ar: 'نمو شعر لا علاقة له بآثار علاج ريفامبيسين.' },
      { en: 'Hearing loss points aminoglycosides, not rifampicin orange fluids.', ar: 'فقد سمع يشير لأمينوغليكوزيدات، لا سوائل ريفامبيسين برتقالية.' },
    ],
  },
  'q-L08-017-05': {
    vignette: { en: 'Mr Cole sweats through sheets nightly and clothes hang loosely.', ar: 'يعرق السيد كول عبر ملاءات ليلياً وملابس تتدلى فضفاضة.' },
    optionRationales: [
      { en: 'Rash is not a classic systemic tuberculosis feature.', ar: 'طفح ليس ملمح سل جهازي كلاسيكياً.' },
      { en: 'Correct — night sweats with weight loss typify active tuberculosis systemic illness.', ar: 'صحيح — تعرق ليلي مع فقد وزن يميز مرض سل نشط جهازي.' },
      { en: 'Constipation points bowel or medicines, not tuberculosis presentation.', ar: 'إمساك يشير لأمعاء أو أدوية، لا عرض سل.' },
      { en: 'Hearing loss is not typical tuberculosis symptom pattern.', ar: 'فقد سمع ليس نمط أعراض سل نموذجياً.' },
    ],
  },
  'q-L08-017-06': {
    vignette: { en: 'Pyridoxine is added beside isoniazid on Mrs Dunn\'s drug chart.', ar: 'يضاف بيريدوكسين بجانب أيزونيازيد على مخطط أدوية السيدة دان.' },
    optionRationales: [
      { en: 'Orange urine comes from rifampicin, not pyridoxine deficiency prevention.', ar: 'بول برتقالي من ريفامبيسين، لا منع نقص بيريدوكسين.' },
      { en: 'Raising INR is not pyridoxine purpose with isoniazid.', ar: 'رفع INR ليس غرض بيريدوكسين مع أيزونيازيد.' },
      { en: 'Correct — pyridoxine replaces vitamin B6 isoniazid depletes, preventing peripheral neuropathy.', ar: 'صحيح — بيريدوكسين يعوض فيتامين B6 يستنزفه أيزونيازيد فيمنع اعتلال أعصاب محيطية.' },
      { en: 'Cough suppression is not achieved by pyridoxine supplementation.', ar: 'كبت سعال لا يحقق بمكمل بيريدوكسين.' },
    ],
  },
  'q-L08-017-07': {
    vignette: { en: 'A positive skin test follows contact tracing at Mr Osei\'s workplace.', ar: 'اختبار جلد إيجابي يتبع تتبع مخالطين في عمل السيد أوسي.' },
    optionRationales: [
      { en: 'Sputum culture proves active organisms being expectorated currently.', ar: 'مزرعة بلغم تثبت كائنات نشطة تخرج حالياً.' },
      { en: 'Xpert detects tuberculosis DNA in sputum indicating disease.', ar: 'Xpert يكشف DNA سل في بلغم مشيراً لمرض.' },
      { en: 'Chest CT images structural disease rather than infection alone.', ar: 'تصوير صدر مقطعي يصور مرضاً بنيوياً لا عدوى وحدها.' },
      { en: 'Correct — tuberculin skin test shows immune exposure without distinguishing latent activity.', ar: 'صحيح — اختبار جلد سلين يظهر تعرضاً مناعياً دون تمييز نشاط كامن.' },
    ],
  },
  'q-L08-017-08': {
    vignette: { en: 'Blood tests are scheduled throughout Mrs Lane\'s tuberculosis drug course.', ar: 'تجدول فحوص دم طوال دورة أدوية سل السيدة لين.' },
    optionRationales: [
      { en: 'Correct — isoniazid, rifampicin and pyrazinamide can injure liver; monitor enzymes.', ar: 'صحيح — أيزونيازيد وريفامبيسين وبيرازيناميد قد تصيب كبداً؛ راقب إنزيمات.' },
      { en: 'Thyroid scanning does not monitor tuberculosis drug hepatotoxicity.', ar: 'مسح درقية لا يراقب سمية أدوية سل كبدية.' },
      { en: 'Bone density is irrelevant to acute drug safety monitoring.', ar: 'كثافة عظم لا علاقة لها بمراقبة سلامة دواء حادة.' },
      { en: 'Lipids alone miss hepatitis developing during treatment course.', ar: 'دهون وحدها تفوت التهاب كبد يتطور أثناء دورة علاج.' },
    ],
  },
  'q-L08-017-09': {
    vignette: { en: 'Mr Bell starts ethambutol and attends baseline eye assessment clinic.', ar: 'يبدأ السيد بيل إيثامبوتول ويحضر عيادة تقييم عين أساسي.' },
    optionRationales: [
      { en: 'Hearing monitoring suits aminoglycosides, not ethambutol optic toxicity.', ar: 'مراقبة سمع تناسب أمينوغليكوزيدات، لا سمية إيثامبوتول بصرية.' },
      { en: 'Correct — ethambutol can cause optic neuritis affecting acuity and colour vision.', ar: 'صحيح — إيثامبوتول قد يسبب التهاب عصب بصري يؤثر حدة ورؤية ألوان.' },
      { en: 'Taste testing does not detect ethambutol eye injury.', ar: 'اختبار تذوق لا يكشف إصابة عين إيثامبوتول.' },
      { en: 'Smell assessment misses visual pathway toxicity entirely here.', ar: 'تقييم شم يفوت سمية مسار بصري كلياً هنا.' },
    ],
  },
  'q-L08-017-10': {
    vignette: { en: 'Feeling better, Mr Grant stops tuberculosis tablets after six weeks.', ar: 'شاعراً بتحسن، يوقف السيد غرانت أقراص سل بعد ستة أسابيع.' },
    optionRationales: [
      { en: 'Hair loss is not principal danger of incomplete therapy.', ar: 'فقد شعر ليس خطر علاج ناقص رئيسياً.' },
      { en: 'Weight gain may reflect recovery, not treatment failure risk.', ar: 'اكتساب وزن قد يعكس تعافياً، لا خطر فشل علاج.' },
      { en: 'Correct — surviving bacilli relapse and may acquire drug resistance without completion.', ar: 'صحيح — عصيات باقية تنتكس وقد تكتسب مقاومة دواء دون إكمال.' },
      { en: 'Allergy does not explain danger from stopping early voluntarily.', ar: 'حساسية لا تفسر خطر إيقاف مبكر طوعاً.' },
    ],
  },
  'q-L08-017-11': {
    vignette: { en: 'Fit-tested Nurse Ana dons her respirator outside tuberculosis room door.', ar: 'ترتدي الممرضة آنا المختبرة ملاءمة جهازها خارج باب غرفة سل.' },
    optionRationales: [
      { en: 'Surgical mask substitution defeats airborne precautions for tuberculosis care.', ar: 'استبدال قناع جراحي يهزم احتياطات هوائية لرعاية سل.' },
      { en: 'Skipping check risks unnoticed leak around respirator seal.', ar: 'تخطي فحص يخاطر بتسرب غير ملحوظ حول ختم جهاز.' },
      { en: 'Two cloth masks still lack fit-tested airborne filtration.', ar: 'قناعا قماش ما يزالان يفتقران ترشيحاً هوائياً مختبر ملاءمة.' },
      { en: 'Correct — user seal check confirms respirator seals before every entry.', ar: 'صحيح — فحص ختم مستخدم يؤكد ختم جهاز قبل كل دخول.' },
    ],
  },
  'q-L08-017-12': {
    vignette: { en: 'Four coughing patients await isolation beds on respiratory ward tonight.', ar: 'أربعة مرضى سعال ينتظرون أسرة عزل في جناح تنفسي الليلة.' },
    optionRationales: [
      { en: 'Correct — weeks productive cough, night sweats and cavitation mean highly infectious tuberculosis.', ar: 'صحيح — أسابيع سعال منتج وتعرق ليلي وتكهف تعني سلاً شديد عدوى.' },
      { en: 'Two-day cough is more likely viral without systemic features.', ar: 'سعال يومين فيروسي محتمل أكثر دون ملامح جهازية.' },
      { en: 'Positive skin test with normal X-ray suggests latent infection.', ar: 'اختبار جلد إيجابي مع أشعة طبيعية يوحي بعدوى كامنة.' },
      { en: 'Seasonal cold lacks cavitation and prolonged systemic illness pattern.', ar: 'برد موسمي يفتقر تكهفاً ونمط مرض جهازي مطولاً.' },
    ],
  },
  // quiz-NV-L08-018 — Pleural Effusion: Assessment and Nursing Care
  'q-L08-018-01': {
    vignette: { en: 'Mrs Hart with heart failure develops bilateral pleural effusions gradually.', ar: 'تصاب السيدة هارت بفشل قلب بانصبابات جنبية ثنائية تدريجياً.' },
    optionRationales: [
      { en: 'Pneumonia inflames pleura producing exudative parapneumonic effusion instead.', ar: 'التهاب رئة يلهب جنبة منتجاً انصباباً نضحياً مجاوراً بدلاً.' },
      { en: 'Lung cancer causes malignant exudate through pleural invasion.', ar: 'سرطان رئة يسبب نضحاً خبيثاً عبر غزو جنبة.' },
      { en: 'Correct — raised hydrostatic pressure in heart failure produces transudative effusion.', ar: 'صحيح — ضغط هيدروستاتيكي مرتفع في فشل قلب ينتج انصباباً رشحياً.' },
      { en: 'Tuberculosis causes inflammatory exudate, not simple transudate physiology.', ar: 'سل يسبب نضحاً التهابياً، لا فيزيولوجيا رشح بسيطة.' },
    ],
  },
  'q-L08-018-02': {
    vignette: { en: 'Nurse Tom percusses Mr Reid\'s chest over a known effusion.', ar: 'يقرع الممرض توم صدر السيد ريد فوق انصباب معروف.' },
    optionRationales: [
      { en: 'Resonant note comes from air-filled lung, not pleural fluid.', ar: 'صوت رنين من رئة مملوءة هواء، لا سائل جنبي.' },
      { en: 'Hyperresonance suggests excess air such as pneumothorax instead.', ar: 'فرط رنين يوحي بهواء زائد كاسترواح صدر بدلاً.' },
      { en: 'Tympanic note belongs over hollow viscus containing gas.', ar: 'صوت طبلي فوق أحشاء مجوفة تحتوي غازاً.' },
      { en: 'Correct — pleural fluid dampens percussion, producing a dull note.', ar: 'صحيح — سائل جنبي يخمد قرعاً منتجاً صوتاً أصم.' },
    ],
  },
  'q-L08-018-03': {
    vignette: { en: 'Thick pus drains from Mrs Fox\'s infected pleural space collection.', ar: 'يتصرف قيح سميك من تجمع مساحة جنبية مصابة للسيدة فوكس.' },
    optionRationales: [
      { en: 'Correct — empyema is pus accumulated within pleural space requiring drainage.', ar: 'صحيح — دبيلة قيح متراكم داخل مساحة جنبية يحتاج تصريفاً.' },
      { en: 'Haemothorax is blood filling pleural cavity after trauma.', ar: 'تدمي صدر دم يملأ تجويفاً جنبياً بعد رضح.' },
      { en: 'Pneumothorax is air separating pleural layers collapsing lung.', ar: 'استرواح صدر هواء يفصل طبقات جنبية منهدماً رئة.' },
      { en: 'Atelectasis is collapsed alveoli, not infected pleural pus.', ar: 'انخماص حويصلات منهدمة، لا قيح جنبي مصاب.' },
    ],
  },
  'q-L08-018-04': {
    vignette: { en: 'Mr Cole sits leaning over a table for thoracentesis procedure.', ar: 'يجلس السيد كول منحنياً على طاولة لإجراء بزل صدر.' },
    optionRationales: [
      { en: 'Lying flat lets fluid spread posteriorly and narrows access.', ar: 'استلقاء مسطح يترك سائلاً ينتشر خلفياً ويضيق وصولاً.' },
      { en: 'Correct — sitting leaning forward widens intercostal spaces and pools fluid basally.', ar: 'صحيح — جلوس منحنياً أماماً يوسع مسافات ضلعية ويجمع سائلاً قاعدياً.' },
      { en: 'Head-down positioning worsens breathlessness and procedural access safety.', ar: 'وضع رأس لأسفل يفاقم ضيقاً وسلامة وصول إجرائي.' },
      { en: 'Prone positioning obscures posterior pleural access landmarks badly.', ar: 'وضع انبطاح يحجب معالم وصول جنبي خلفي بشدة.' },
    ],
  },
  'q-L08-018-05': {
    vignette: { en: 'A large effusion drains; the team watches volume and symptoms closely.', ar: 'يتصرف انصباب كبير؛ يراقب فريق حجماً وأعراضاً عن قرب.' },
    optionRationales: [
      { en: 'Five litres at once risks re-expansion pulmonary oedema severely.', ar: 'خمسة لترات دفعة تخاطر بوذمة رئوية إعادة توسع بشدة.' },
      { en: 'Three litres exceeds commonly recommended single-session drainage limit.', ar: 'ثلاثة لترات تتجاوز حد تصريف جلسة واحدة موصى عادة.' },
      { en: 'Correct — about one and a half litres maximum limits re-expansion oedema risk.', ar: 'صحيح — نحو لتر ونصف حد أقصى يحد خطر وذمة إعادة توسع.' },
      { en: 'Unlimited drainage invites hypotension and re-expansion lung injury.', ar: 'تصريف غير محدود يدعو انخفاض ضغط وإصابة رئة إعادة توسع.' },
    ],
  },
  'q-L08-018-06': {
    vignette: { en: 'Minutes after thoracentesis, Mrs Gray gasps with sharp chest pain.', ar: 'بعد دقائق بزل صدر، تلهث السيدة غراي بألم صدر حاد.' },
    optionRationales: [
      { en: 'Sudden dyspnoea with pain is not normal recovery pattern.', ar: 'ضيق مفاجئ مع ألم ليس نمط تعافٍ طبيعياً.' },
      { en: 'Anxiety alone cannot explain abrupt post-procedure pleuritic breathlessness.', ar: 'قلق وحده لا يفسر ضيقاً جنبياً مفاجئاً بعد إجراء.' },
      { en: 'Reflux causes burning discomfort, not sudden breathlessness after needle.', ar: 'ارتجاع يسبب انزعاجاً حارقاً، لا ضيقاً مفاجئاً بعد إبرة.' },
      { en: 'Correct — needle lung injury can cause pneumothorax with sudden dyspnoea pain.', ar: 'صحيح — إصابة رئة بإبرة قد تسبب استرواح صدر بضيق وألم مفاجئين.' },
    ],
  },
  'q-L08-018-07': {
    vignette: { en: 'Pleural fluid samples travel to laboratory beside serum blood tests.', ar: 'تسافر عينات سائل جنبي لمختبر بجانب فحوص دم مصل.' },
    optionRationales: [
      { en: 'Correct — Light criteria compare pleural protein and LDH against serum values.', ar: 'صحيح — معايير لايت تقارن بروتين وLDH جنبيين بقيم مصل.' },
      { en: 'Urinalysis cannot classify pleural fluid as exudate transudate.', ar: 'تحليل بول لا يصنف سائلاً جنبياً نضحاً رشحاً.' },
      { en: 'Blood glucose does not distinguish pleural fluid mechanisms.', ar: 'سكر دم لا يميز آليات سائل جنبي.' },
      { en: 'ECG records heart electricity unrelated to pleural chemistry.', ar: 'تخطيط يسجل كهرباء قلب لا علاقة لها بكيمياء جنبة.' },
    ],
  },
  'q-L08-018-08': {
    vignette: { en: 'Mrs Shah\'s chest X-ray shows fluid obscuring one lung base.', ar: 'تظهر أشعة صدر السيدة شاه سائلاً يحجب قاعدة رئة واحدة.' },
    optionRationales: [
      { en: 'Widened mediastinum suggests aortic or mass pathology instead.', ar: 'منصف متسع يوحي بمرض أورطي أو كتلة بدلاً.' },
      { en: 'Correct — fluid blunts costophrenic angle where pleural space is lowest.', ar: 'صحيح — سائل يطمس زاوية ضلعية حجابية حيث مساحة جنبية أخفض.' },
      { en: 'Rib fracture alone does not produce basal fluid opacity.', ar: 'كسر ضلع وحده لا ينتج عتامة سائل قاعدية.' },
      { en: 'Normal angles argue against significant pleural effusion presence.', ar: 'زوايا طبيعية تعارض وجود انصباب جنبي مهم.' },
    ],
  },
  'q-L08-018-09': {
    vignette: { en: 'Before thoracentesis, Nurse Ana checks consent form and blood results.', ar: 'قبل بزل صدر، تفحص الممرضة آنا نموذج موافقة ونتائج دم.' },
    optionRationales: [
      { en: 'Visual acuity does not affect pleural needle bleeding safety.', ar: 'حدة بصر لا تؤثر سلامة نزف إبرة جنبية.' },
      { en: 'Blood group alone misses clotting function before invasive drainage.', ar: 'فصيلة دم وحدها تفوت وظيفة تخثر قبل تصريف غازٍ.' },
      { en: 'Correct — coagulation results and informed consent prevent bleeding and legal complications.', ar: 'صحيح — نتائج تخثر وموافقة مستنيرة تمنعان نزفاً ومضاعفات قانونية.' },
      { en: 'Stool chart has no bearing on thoracentesis procedural safety.', ar: 'مخطط براز لا أثر له على سلامة إجراء بزل صدر.' },
    ],
  },
  'q-L08-018-10': {
    vignette: { en: 'Malignant effusion keeps returning despite repeated therapeutic drainage procedures.', ar: 'انصباب خبيث يواصل عودة رغم إجراءات تصريف علاجية متكررة.' },
    optionRationales: [
      { en: 'Oral antibiotics do not stop malignant pleural fluid production.', ar: 'مضادات فموية لا توقف إنتاج سائل جنبي خبيث.' },
      { en: 'Fluid restriction alone cannot obliterate malignant pleural space.', ar: 'تقييد سائل وحده لا يطمس مساحة جنبية خبيثة.' },
      { en: 'Bed rest does not prevent effusion reaccumulating after drainage.', ar: 'راحة سرير لا تمنع انصباباً يعاود تراكم بعد تصريف.' },
      { en: 'Correct — pleurodesis fuses pleural layers, obliterating space where fluid reaccumulates.', ar: 'صحيح — إيثاق جنبي يدمج طبقات جنبية طامساً مساحة يعاود سائل تراكمها.' },
    ],
  },
  'q-L08-018-11': {
    vignette: { en: 'During drainage, Mr Nash coughs persistently and chest feels tight.', ar: 'أثناء تصريف، يسعل السيد ناش باستمرار ويشعر صدر بضيق.' },
    optionRationales: [
      { en: 'Correct — stop drainage and assess; symptoms warn re-expansion complications developing.', ar: 'صحيح — أوقف تصريفاً وقيم؛ أعراض تحذر مضاعفات إعادة توسع تتطور.' },
      { en: 'Continuing faster intensifies lung re-expansion stress and symptoms.', ar: 'استمرار أسرع يكثف إجهاد إعادة توسع رئة وأعراضاً.' },
      { en: 'Leaving room abandons patient during possible procedural deterioration.', ar: 'مغادرة غرفة تهجر مريضاً أثناء تدهور إجرائي محتمل.' },
      { en: 'Cough suppressant masks warning signs without assessing cause.', ar: 'مثبط سعال يخفي علامات تحذير دون تقييم سبب.' },
    ],
  },
  'q-L08-018-12': {
    vignette: { en: 'Empyema is confirmed; Mrs Reed remains febrile with pleural pus.', ar: 'تؤكد دبيلة؛ تبقى السيدة ريد محمومة بقيح جنبي.' },
    optionRationales: [
      { en: 'Diuretics remove body fluid but cannot drain infected pus.', ar: 'مدرات تزيل سائل جسم لكن لا تصرف قيحاً مصاباً.' },
      { en: 'Correct — empyema requires drainage plus intravenous antibiotics to control infection.', ar: 'صحيح — دبيلة تتطلب تصريفاً مع مضادات وريدية لتحكم عدوى.' },
      { en: 'Steroids alone suppress immunity while pus remains undrained.', ar: 'ستيرويدات وحدها تكبت مناعة بينما قيح يبقى غير مصرف.' },
      { en: 'Observation lets sepsis and pleural organisation progress unchecked.', ar: 'مراقبة تترك إنتاناً وتنظيماً جنبياً يتقدمان دون كبح.' },
    ],
  },
  // quiz-NV-L08-022 — Ischemic Stroke: Assessment and Nursing Care
  'q-L08-022-01': {
    vignette: { en: 'A bystander notices face droop, arm weakness and garbled speech.', ar: 'يلاحظ مار تدلي وجه وضعف ذراع وكلاماً مشوشاً.' },
    optionRationales: [
      { en: 'Fever and tremor are not FAST stroke recognition elements.', ar: 'حمى ورعاش ليستا عناصر تعرف سكتة FAST.' },
      { en: 'Fatigue and thirst do not identify acute focal stroke.', ar: 'إرهاق وعطش لا يحددان سكتة بؤرية حادة.' },
      { en: 'Correct — Face, Arm, Speech and Time prompts emergency stroke response.', ar: 'صحيح — وجه وذراع وكلام ووقت تحث استجابة سكتة طارئة.' },
      { en: 'Fluid and salt belong resuscitation, not FAST mnemonic.', ar: 'سائل وملح يخصان إنعاشاً، لا اختصار FAST.' },
    ],
  },
  'q-L08-022-02': {
    vignette: { en: 'Suspected stroke arrives; imaging must exclude bleeding before thrombolysis decisions.', ar: 'سكتة مشتبهة تصل؛ تصوير يجب يستبعد نزفاً قبل قرارات إذابة جلطة.' },
    optionRationales: [
      { en: 'Chest X-ray cannot show intracranial haemorrhage or infarction.', ar: 'أشعة صدر لا تظهر نزفاً داخل قحف أو احتشاءً.' },
      { en: 'Abdominal ultrasound images organs far from brain pathology.', ar: 'موجات بطن تصور أعضاء بعيدة عن مرض دماغ.' },
      { en: 'Bone scan detects skeletal turnover, not acute stroke.', ar: 'مسح عظم يكشف دوران هيكل، لا سكتة حادة.' },
      { en: 'Correct — non-contrast CT head rapidly excludes haemorrhage guiding reperfusion eligibility.', ar: 'صحيح — تصوير مقطعي رأس دون تباين يستبعد نزفاً سريعاً موجهاً أهلية إعادة تروية.' },
    ],
  },
  'q-L08-022-03': {
    vignette: { en: 'Mrs Ford with new stroke coughs weakly and cannot swallow safely.', ar: 'السيدة فورد بسكتة جديدة تسعل ضعيفاً ولا تبلع بأمان.' },
    optionRationales: [
      { en: 'Correct — nil by mouth until swallow screened prevents aspiration pneumonia.', ar: 'صحيح — لا شيء فموياً حتى فحص بلع يمنع التهاب رئة شفطي.' },
      { en: 'A drink could enter airway through impaired swallow reflexes.', ar: 'شراب قد يدخل مجرى هواء عبر منعكسات بلع ضعيفة.' },
      { en: 'Oral tablets risk choking and aspiration before swallow assessment.', ar: 'أقراص فموية تخاطر باختناق وشفط قبل تقييم بلع.' },
      { en: 'A meal multiplies aspiration risk in unscreened dysphagia.', ar: 'وجبة تضاعف خطر شفط في عسر بلع غير مفحوص.' },
    ],
  },
  'q-L08-022-04': {
    vignette: { en: 'Family recall Mr Grant speaking normally at breakfast before collapse.', ar: 'تتذكر عائلة السيد غرانت يتحدث طبيعياً عند فطور قبل انهيار.' },
    optionRationales: [
      { en: 'Arrival time alone cannot determine thrombolysis window eligibility.', ar: 'وقت وصول وحده لا يحدد أهلية نافذة إذابة جلطة.' },
      { en: 'Correct — time last known well anchors onset for reperfusion decisions.', ar: 'صحيح — وقت آخر معروف سليماً يرسخ بدءاً لقرارات إعادة تروية.' },
      { en: 'Lunch time is irrelevant unless it marks last wellness.', ar: 'وقت غداء لا صلة له إلا إذا ميز آخر سلامة.' },
      { en: 'Discharge time lies future and cannot guide acute treatment.', ar: 'وقت خروج مستقبل ولا يوجه علاجاً حاداً.' },
    ],
  },
  'q-L08-022-05': {
    vignette: { en: 'Thrombolysis team checks onset time against treatment window carefully.', ar: 'يفحص فريق إذابة جلطة وقت بدء مقابل نافذة علاج بعناية.' },
    optionRationales: [
      { en: 'Twelve hours exceeds usual intravenous thrombolysis window substantially.', ar: 'اثنتا عشرة ساعة تتجاوز نافذة إذابة وريدية معتادة كثيراً.' },
      { en: 'A full day delay makes thrombolysis bleeding risk unacceptable.', ar: 'تأخير يوم كامل يجعل خطر نزف إذابة غير مقبول.' },
      { en: 'Correct — intravenous thrombolysis usually within four and a half hours onset.', ar: 'صحيح — إذابة وريدية عادة خلال أربع ساعات ونصف من بدء.' },
      { en: 'Two days later infarcted tissue cannot benefit safely.', ar: 'بعد يومين نسيج محتشٍ لا يستفيد بأمان.' },
    ],
  },
  'q-L08-022-06': {
    vignette: { en: 'CT images are reviewed before thrombolysis drug is prepared bedside.', ar: 'تراجع صور مقطعية قبل تحضير دواء إذابة بجانب سرير.' },
    optionRationales: [
      { en: 'Sinusitis does not contraindicate cerebral thrombolysis treatment decisions.', ar: 'التهاب جيوب لا يمنع قرارات علاج إذابة دماغية.' },
      { en: 'Leg fracture may affect mobility, not intracranial bleeding risk.', ar: 'كسر ساق قد يؤثر حركة، لا خطر نزف قحفي.' },
      { en: 'Gallstones are abdominal pathology unrelated thrombolysis safety screening.', ar: 'حصى مرارة مرض بطني لا علاقة له بفحص سلامة إذابة.' },
      { en: 'Correct — intracranial haemorrhage must be excluded; thrombolysing bleed can kill.', ar: 'صحيح — نزف داخل قحف يجب استبعاده؛ إذابة نزف قد تقتل.' },
    ],
  },
  'q-L08-022-07': {
    vignette: { en: 'Mrs Iqbal\'s irregular pulse precedes sudden embolic stroke symptoms today.', ar: 'نبض السيدة إقبال غير المنتظم يسبق أعراض سكتة صمية مفاجئة اليوم.' },
    optionRationales: [
      { en: 'Correct — atrial fibrillation stagnates atrial blood forming clots embolising brain.', ar: 'صحيح — رجفان أذيني يركد دم أذين مشكلاً جلطات تنصم لدماغ.' },
      { en: 'Asthma narrows airways without generating cardiac emboli typically.', ar: 'ربو يضيق مجاري دون توليد صمات قلبية عادة.' },
      { en: 'Anaemia reduces oxygen carriage but not cardioembolic source.', ar: 'فقر دم يقلل حمل أكسجين لكن ليس مصدراً قلبياً صمياً.' },
      { en: 'Hypothyroidism slows metabolism, not atrial clot formation directly.', ar: 'قصور درقية يبطئ استقلاباً، لا تشكل جلطة أذينية مباشرة.' },
    ],
  },
  'q-L08-022-08': {
    vignette: { en: 'After thrombolysis, Mr Webb develops severe headache and drowsiness rapidly.', ar: 'بعد إذابة جلطة، يصاب السيد ويب بصداع شديد ونعاس سريعاً.' },
    optionRationales: [
      { en: 'Mild hunger is benign beside post-thrombolysis neurological monitoring priorities.', ar: 'جوع خفيف حميد بجانب أولويات مراقبة عصبية بعد إذابة.' },
      { en: 'Correct — severe headache with falling consciousness signals intracranial haemorrhage until proven otherwise.', ar: 'صحيح — صداع شديد مع وعي هابط يشير لنزف قحفي حتى يثبت عكس.' },
      { en: 'Normal speech reassures but does not need immediate action.', ar: 'كلام طبيعي يطمئن لكن لا يحتاج إجراء فورياً.' },
      { en: 'Warm hands indicate perfusion, not a thrombolysis complication.', ar: 'يدان دافئتان تشيران لتروية، لا مضاعفة إذابة.' },
    ],
  },
  'q-L08-022-09': {
    vignette: { en: 'Right-sided weakness leaves Mrs Shah\'s shoulder vulnerable during transfers.', ar: 'ضعف أيمن يترك كتف السيدة شاه عرضة أثناء نقل.' },
    optionRationales: [
      { en: 'Pulling weak arm can sublux shoulder and cause pain.', ar: 'سحب ذراع ضعيفة قد يخلع كتفاً جزئياً ويسبب ألماً.' },
      { en: 'Leaving unattended risks falls from unrecognised spatial neglect.', ar: 'ترك دون مراقبة يخاطر بسقوط من إهمال مكاني غير معروف.' },
      { en: 'Correct — positioning and protecting weak side prevents shoulder injury pressure damage.', ar: 'صحيح — وضع وحماية جانب ضعيف يمنعان إصابة كتف وضرر ضغط.' },
      { en: 'Independent walking is unsafe until strength balance assessed formally.', ar: 'مشي مستقل غير آمن حتى تقييم قوة وتوازن رسمياً.' },
    ],
  },
  'q-L08-022-10': {
    vignette: { en: 'Non-thrombolysed stroke patient remains markedly hypertensive on ward observations.', ar: 'مريض سكتة غير مذاب يبقى مرتفع ضغط ملحوظاً في ملاحظات جناح.' },
    optionRationales: [
      { en: 'Rapid BP dropping can extend infarction by reducing perfusion.', ar: 'خفض ضغط سريع قد يوسع احتشاءً بتقليل تروية.' },
      { en: 'Large boluses risk cerebral oedema and cardiac strain.', ar: 'جرعات كبيرة تخاطر بوذمة دماغية وإجهاد قلبي.' },
      { en: 'Sedatives mask neurology without treating perfusion pressure needs.', ar: 'مهدئات تخفي عصبية دون علاج احتياجات ضغط تروية.' },
      { en: 'Correct — avoid aggressive lowering; cerebral perfusion depends pressure after infarction.', ar: 'صحيح — تجنب خفضاً عدوانياً؛ تروية دماغية تعتمد ضغطاً بعد احتشاء.' },
    ],
  },
  'q-L08-022-11': {
    vignette: { en: 'A stroke-like patient is sweaty with very low glucose reading.', ar: 'مريض شبيه سكتة متعرق بقراءة سكر منخفضة جداً.' },
    optionRationales: [
      { en: 'Correct — treat hypoglycaemia urgently; it mimics stroke and injures brain.', ar: 'صحيح — عالج نقص سكر عاجلاً؛ يحاكي سكتة ويصيب دماغاً.' },
      { en: 'Ignoring low glucose prolongs neuroglycopenia and focal deficits.', ar: 'تجاهل سكر منخفض يطيل نقص سكر عصبي وعجزاً بؤرياً.' },
      { en: 'Insulin would deepen hypoglycaemia catastrophically in this patient.', ar: 'إنسولين يعمق نقص سكر كارثياً في هذا مريض.' },
      { en: 'Waiting risks seizure, coma and permanent brain injury.', ar: 'انتظار يخاطر بنوبة وغيبوبة وإصابة دماغ دائمة.' },
    ],
  },
  'q-L08-022-12': {
    vignette: { en: 'Swallow screen fails; Mrs Cole coughs on sips of water.', ar: 'يفشل فحص بلع؛ تسعل السيدة كول على رشفات ماء.' },
    optionRationales: [
      { en: 'Thin fluids aspirate easiest through unsafe swallow mechanisms.', ar: 'سوائل رقيقة تشفط أسهل عبر آليات بلع غير آمنة.' },
      { en: 'Correct — keep nil by mouth and refer speech therapy assessment.', ar: 'صحيح — أبق لا شيء فموياً وحول لتقييم علاج نطق.' },
      { en: 'Crushed tablets orally still risk aspiration and choking.', ar: 'أقراص مسحوقة فموياً ما تزال تخاطر بشفط واختناق.' },
      { en: 'Feeding quickly overwhelms impaired swallow coordination dangerously.', ar: 'إطعام سريع يغلب تنسيق بلع ضعيفاً خطيراً.' },
    ],
  },
  // quiz-NV-L08-023 — Hemorrhagic Stroke: Assessment and Nursing Care
  'q-L08-023-01': {
    vignette: { en: 'Mrs Dunn clutches head describing worst sudden headache of life.', ar: 'تمسك السيدة دان رأسها تصف أسوأ صداع مفاجئ في حياة.' },
    optionRationales: [
      { en: 'Gradual cough belongs respiratory infection, not subarachnoid haemorrhage.', ar: 'سعال تدريجي يخص عدوى تنفسية، لا نزفاً تحت عنكبوتية.' },
      { en: 'Mild back pain lacks thunderclap intracranial bleeding character entirely.', ar: 'ألم ظهر خفيف يفتقر طابع نزف قحفي رعدي كلياً.' },
      { en: 'Slow weight loss suggests chronic systemic disease instead.', ar: 'فقد وزن بطيء يوحي بمرض جهازي مزمن بدلاً.' },
      { en: 'Correct — sudden thunderclap headache hallmarks subarachnoid haemorrhage until proven otherwise.', ar: 'صحيح — صداع رعدي مفاجئ يميز نزفاً تحت عنكبوتية حتى يثبت عكس.' },
    ],
  },
  'q-L08-023-02': {
    vignette: { en: 'Haemorrhagic stroke confirmed; drug chart is reviewed for dangerous medicines.', ar: 'سكتة نزفية مؤكدة؛ يراجع مخطط أدوية لأدوية خطيرة.' },
    optionRationales: [
      { en: 'Correct — aspirin and thrombolytics worsen intracranial bleeding and haematoma expansion.', ar: 'صحيح — أسبرين ومذيبات جلطة تفاقم نزفاً قحفياً وتوسع ورم دموي.' },
      { en: 'Analgesics relieve pain and straining without dissolving clots.', ar: 'مسكنات تخفف ألماً وحزقاً دون إذابة جلطات.' },
      { en: 'Antiemetics prevent vomiting spikes in intracranial pressure safely.', ar: 'مضادات قيء تمنع قفزات ضغط قحفي من قيء بأمان.' },
      { en: 'Nimodipine is used after subarachnoid haemorrhage, not avoided.', ar: 'نيموديبين يستخدم بعد نزف تحت عنكبوتية، لا يتجنب.' },
    ],
  },
  'q-L08-023-03': {
    vignette: { en: 'Nurse Tom raises head of bed for haemorrhagic stroke patient.', ar: 'يرفع الممرض توم رأس سرير لمريض سكتة نزفية.' },
    optionRationales: [
      { en: 'Flat positioning impedes cerebral venous drainage raising intracranial pressure.', ar: 'وضع مسطح يعيق تصريفاً وريدياً دماغياً رافعاً ضغطاً قحفياً.' },
      { en: 'Correct — about thirty degrees promotes venous drainage and lowers intracranial pressure.', ar: 'صحيح — نحو ثلاثين درجة يعزز تصريفاً وريدياً ويخفض ضغطاً قحفياً.' },
      { en: 'Head-down positioning dangerously increases cerebral venous congestion pressure.', ar: 'وضع رأس لأسفل يزيد احتقاناً وريدياً دماغياً خطيراً.' },
      { en: 'Ninety degrees always may compromise cerebral perfusion pressure excessively.', ar: 'تسعون درجة دائماً قد تضعف ضغط تروية دماغية مفرطاً.' },
    ],
  },
  'q-L08-023-04': {
    vignette: { en: 'Thunderclap headache patient arrives needing imaging exclude subarachnoid blood.', ar: 'مريض صداع رعدي يصل يحتاج تصويراً يستبعد دماً تحت عنكبوتية.' },
    optionRationales: [
      { en: 'Chest X-ray cannot image subarachnoid blood within skull.', ar: 'أشعة صدر لا تصور دماً تحت عنكبوتية داخل جمجمة.' },
      { en: 'Bone scan shows skeletal activity, not acute intracranial haemorrhage.', ar: 'مسح عظم يظهر نشاط هيكل، لا نزفاً قحفياً حاداً.' },
      { en: 'Correct — non-contrast CT head rapidly detects acute intracranial blood.', ar: 'صحيح — تصوير مقطعي رأس دون تباين يكشف دماً قحفياً حاداً سريعاً.' },
      { en: 'Abdominal ultrasound cannot assess brain haemorrhage through skull.', ar: 'موجات بطن لا تقيم نزف دماغ عبر جمجمة.' },
    ],
  },
  'q-L08-023-05': {
    vignette: { en: 'Nimodipine continues after aneurysmal subarachnoid haemorrhage on neurosurgical ward.', ar: 'يستمر نيموديبين بعد نزف تحت عنكبوتية أم دم في جناح جراحة أعصاب.' },
    optionRationales: [
      { en: 'Headache relief alone is not nimodipine therapeutic purpose.', ar: 'تخفيف صداع وحده ليس غرض نيموديبين علاجياً.' },
      { en: 'Blood sugar lowering is insulin or hypoglycaemic drug territory.', ar: 'خفض سكر دم مجال إنسولين أو دواء خافض سكر.' },
      { en: 'Antibiotics treat infection; nimodipine has no antimicrobial action.', ar: 'مضادات تعالج عدوى؛ نيموديبين لا فعل مضاد ميكروبات له.' },
      { en: 'Correct — nimodipine reduces delayed cerebral ischaemia after subarachnoid haemorrhage.', ar: 'صحيح — نيموديبين يقلل إقفاراً دماغياً متأخراً بعد نزف تحت عنكبوتية.' },
    ],
  },
  'q-L08-023-06': {
    vignette: { en: 'Warfarin-treated patient bleeds into brain; reversal is prepared urgently.', ar: 'مريض معالج وارفارين ينزف في دماغ؛ يحضر عكس عاجلاً.' },
    optionRationales: [
      { en: 'Correct — prothrombin complex concentrate plus vitamin K rapidly reverses warfarin anticoagulation.', ar: 'صحيح — مركز مركب بروثرومبين مع فيتامين K يعكس مضاد تخثر وارفارين سريعاً.' },
      { en: 'Aspirin adds platelet inhibition worsening intracerebral bleeding expansion.', ar: 'أسبرين يضيف تثبيط صفائح مفاقماً توسع نزف دماغي.' },
      { en: 'Heparin anticoagulates further, opposite reversal needed during haemorrhage.', ar: 'هيبارين يضاد تخثر أكثر، عكس عكس لازم أثناء نزف.' },
      { en: 'Alteplase dissolves clots and could catastrophically expand haematoma.', ar: 'ألتيبلاز يذيب جلطات وقد يوسع ورماً دموياً كارثياً.' },
    ],
  },
  'q-L08-023-07': {
    vignette: { en: 'Mrs Hart strains on bedpan after subarachnoid haemorrhage diagnosis today.', ar: 'تحزق السيدة هارت على مبولة بعد تشخيص نزف تحت عنكبوتية اليوم.' },
    optionRationales: [
      { en: 'Resting quietly protects aneurysm from pressure surges and rebleeding.', ar: 'راحة هادئة تحمي أم دم من قفزات ضغط وإعادة نزف.' },
      { en: 'Correct — straining Valsalva spikes intracranial pressure risking aneurysm rebleed.', ar: 'صحيح — حزق فالسالفا يقفز ضغطاً قحفياً مخاطراً بإعادة نزف أم دم.' },
      { en: 'Quiet room reduces stimulation and blood pressure surges.', ar: 'غرفة هادئة تقلل تحفيزاً وقفزات ضغط دم.' },
      { en: 'Analgesia prevents pain-driven hypertension and restless straining episodes.', ar: 'مسكن يمنع ارتفاع ضغط مدفوع ألم ونوبات حزق مضطربة.' },
    ],
  },
  'q-L08-023-08': {
    vignette: { en: 'One pupil dilates and stops reacting after intracerebral haemorrhage expansion.', ar: 'يتسع حدقة واحدة وتتوقف استجابة بعد توسع نزف دماغي.' },
    optionRationales: [
      { en: 'Normal variation never explains new fixed dilated pupil.', ar: 'تباين طبيعي لا يفسر أبداً حدقة متسعة ثابتة جديدة.' },
      { en: 'Dehydration does not compress oculomotor nerve unilaterally suddenly.', ar: 'جفاف لا يضغط عصباً محرك عين أحادياً فجأة.' },
      { en: 'Correct — herniation compresses oculomotor nerve from raised intracranial pressure emergency.', ar: 'صحيح — انفتاق يضغط عصباً محرك عين من ضغط قحفي مرتفع طارئ.' },
      { en: 'Pain usually constricts pupils or causes symmetric responses.', ar: 'ألم يضيق حدقات عادة أو يسبب استجابات متناظرة.' },
    ],
  },
  'q-L08-023-09': {
    vignette: { en: 'Daily bloods track sodium after Mrs Gray subarachnoid haemorrhage admission.', ar: 'فحوص يومية تتتبع صوديوماً بعد دخول السيدة غراي نزف تحت عنكبوتية.' },
    optionRationales: [
      { en: 'Iron relates anaemia stores, not cerebral salt wasting monitoring.', ar: 'حديد يتعلق بمخازن فقر دم، لا مراقبة هدر ملح دماغي.' },
      { en: 'Copper deficiency is rare and not routine SAH monitoring.', ar: 'نقص نحاس نادر وليس مراقبة SAH روتينية.' },
      { en: 'Zinc levels do not guide subarachnoid haemorrhage fluid management.', ar: 'مستويات زنك لا توجه إدارة سوائل نزف تحت عنكبوتية.' },
      { en: 'Correct — sodium falls from cerebral salt wasting or SIADH after SAH.', ar: 'صحيح — صوديوم ينخفض من هدر ملح دماغي أو SIADH بعد SAH.' },
    ],
  },
  'q-L08-023-10': {
    vignette: { en: 'GCS falls sharply over an hour in intracerebral haemorrhage patient.', ar: 'ينخفض GCS بشدة خلال ساعة في مريض نزف دماغي.' },
    optionRationales: [
      { en: 'Correct — escalate immediately; falling GCS suggests expansion or raised pressure.', ar: 'صحيح — صعد فوراً؛ GCS هابط يوحي بتوسع أو ضغط مرتفع.' },
      { en: 'Hourly observation alone delays airway and neurosurgical intervention dangerously.', ar: 'مراقبة ساعية وحدها تؤخر تدخل مجرى وجراحة أعصاب خطيراً.' },
      { en: 'Sedatives depress consciousness masking deterioration and airway reflexes.', ar: 'مهدئات تخفض وعياً حاجبة تدهوراً ومنعكسات مجرى.' },
      { en: 'Laying flat raises intracranial pressure worsening cerebral herniation risk.', ar: 'استلقاء مسطح يرفع ضغطاً قحفياً مفاقماً خطر انفتاق دماغي.' },
    ],
  },
  'q-L08-023-11': {
    vignette: { en: 'Blood pressure remains high after intracerebral haemorrhage; team sets target.', ar: 'يبقى ضغط دم مرتفعاً بعد نزف دماغي؛ يضع فريق هدفاً.' },
    optionRationales: [
      { en: 'Ignoring hypertension permits continued haematoma expansion and rebleeding.', ar: 'تجاهل ارتفاع ضغط يسمح بتوسع ورم دموي وإعادة نزف مستمرين.' },
      { en: 'Correct — controlled reduction to team target limits growth preserving cerebral perfusion.', ar: 'صحيح — خفض متحكم لهدف فريق يحد نمواً حافظاً تروية دماغية.' },
      { en: 'Crashing pressure very low causes cerebral ischaemia around haematoma.', ar: 'تحطيم ضغط منخفضاً جداً يسبب إقفاراً دماغياً حول ورم دموي.' },
      { en: 'Driving pressure very high fuels bleeding expansion and oedema.', ar: 'دفع ضغط عالياً جداً يغذي توسع نزف ووذمة.' },
    ],
  },
  'q-L08-023-12': {
    vignette: { en: 'Five days after clipping, Mrs Reed develops new arm weakness.', ar: 'بعد خمسة أيام تثبيت، تصاب السيدة ريد بضعف ذراع جديد.' },
    optionRationales: [
      { en: 'Normal recovery does not produce delayed new focal weakness.', ar: 'تعافٍ طبيعي لا ينتج ضعفاً بؤرياً جديداً متأخراً.' },
      { en: 'Dehydration causes global symptoms, not delayed focal deficit pattern.', ar: 'جفاف يسبب أعراضاً شاملة، لا نمط عجز بؤري متأخراً.' },
      { en: 'Correct — vasospasm peaks days later causing delayed cerebral ischaemia weakness.', ar: 'صحيح — تشنج وعائي يبلغ ذروة بعد أيام مسبباً ضعف إقفار دماغي متأخر.' },
      { en: 'Anxiety cannot explain objective new motor weakness post-haemorrhage.', ar: 'قلق لا يفسر ضعفاً حركياً موضوعياً جديداً بعد نزف.' },
    ],
  },
};
