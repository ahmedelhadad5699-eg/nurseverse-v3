/**
 * Phase 123 question depth, batch 123 — quiz-NV-L03-027 (Phagocytes, Natural Killer Cells and the Complement System), quiz-NV-L03-028 (Adaptive Immunity), quiz-NV-L03-029 (Antigens, Antibodies and the Humoral Immune Response), quiz-NV-L03-030 (Cell-Mediated Immunity and the Role of T Lymphocytes), quiz-NV-L03-031 (Vaccines), quiz-NV-L03-032 (Vaccine Safety Storage and Nurse Role in Immunisation).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH123_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L03-027 — Phagocytes, Natural Killer Cells and the Complement System
  'q-L03-027-01': {
    vignette: { en: 'Antibody complement fragments coat organism phagocyte receptors grip surface handles.', ar: 'شظايا ضد متممة تغطي كائناً مستقبلات بلعمية تمسك مقابض سطح.' },
    optionRationales: [
      { en: 'chemotaxis attraction movement opsonisation coating ingestion grip enhancement', ar: 'انجذاب كيميائي حركة طهاية تغطية تعزيز مسك ابتلاع' },
      { en: 'acid killing phagosome after ingestion opsonisation surface coating', ar: 'قتل حمض جسيم بلعمي بعد ابتلاع طهاية تغطية سطح' },
      { en: 'Correct — coating organism phagocyte grips ingests more easily', ar: 'صحيح — تغطية كائن بلعمية تمسك تبتلع بسهولة أكبر' },
      { en: 'antibody production B plasma cells opsonisation effector coating function', ar: 'إنتاج ضد خلايا بلازما B طهاية وظيفة تغطية مؤثرة' },
    ],
  },
  'q-L03-027-02': {
    vignette: { en: 'Infected wound pus neutrophils organisms tissue debris fluid accumulation.', ar: 'قيح جرح مصاب عدلات كائنات حطام نسيج تراكم سائل موقع.' },
    optionRationales: [
      { en: 'platelet plugs haemostasis clot not purulent wound drainage', ar: 'سدادات صفائح إرقاء جلطة لا تصريف جرح قيحي' },
      { en: 'red cells blood haemorrhage pus white neutrophil debris', ar: 'كريات حمراء دم نزف قيح حطام عدلات بيضاء' },
      { en: 'collagen fibres repair scar matrix not pus composition', ar: 'ألياف كولاجين إصلاح مصفوفة ندبة لا تركيب قيح' },
      { en: 'Correct — dead neutrophils organisms tissue debris form pus', ar: 'صحيح — عدلات ميتة كائنات حطام نسيج تكون قيحاً' },
    ],
  },
  'q-L03-027-03': {
    vignette: { en: 'Virus-infected tumour cell loses normal self marker surface display.', ar: 'خلية ورم مصابة فيروس تفقد علامة ذات طبيعية عرض سطح.' },
    optionRationales: [
      { en: 'specific bacterial antigen adaptive T recognition NK missing-self', ar: 'مستضد بكتيري محدد تعرف T تكيفي NK فقد ذات' },
      { en: 'Correct — lost self marker releases natural killer kill signal', ar: 'صحيح — علامة ذات مفقودة تطلق إشارة قتل قاتلة طبيعية' },
      { en: 'nucleus normal nucleated cells self marker status decides', ar: 'نواة خلايا منواة طبيعية حالة علامة ذات تقرر' },
      { en: 'large size tumour morphology missing-self marker loss mechanism', ar: 'حجم كبير شكل ورم آلية فقد علامة ذات' },
    ],
  },
  'q-L03-027-04': {
    vignette: { en: 'Complement proteins coat attract lyse organisms antibody B cells.', ar: 'بروتينات متممة تغطي تجذب تحل كائنات ضد خلايا B بلازما.' },
    optionRationales: [
      { en: 'opsonisation complement fragments phagocyte receptor grip organism coating', ar: 'طهاية شظايا متممة مسك مستقبل بلعمية تغطية كائن' },
      { en: 'Correct — specific antibody produced B plasma cells not complement', ar: 'صحيح — ضد محدد تنتجه خلايا بلازما B لا متممة' },
      { en: 'complement fragments chemotaxis neutrophil attraction inflammatory site recruitment', ar: 'شظايا متممة انجذاب جذب عدلات تجنيد موقع التهابي' },
      { en: 'membrane attack complex punctures organism membrane lysis effect', ar: 'معقد هجوم غشاء يثقب غشاء كائن أثر انحلال' },
    ],
  },
  'q-L03-027-05': {
    vignette: { en: 'Profound neutropenia fever patient cannot localise bacterial infection containment.', ar: 'نقص عدلات عميق حمى مريض لا يحتوي عدوى بكتيرية موضعياً.' },
    optionRationales: [
      { en: 'tomorrow repeat delay neutropenic sepsis emergency cultures antibiotics', ar: 'تكرار غد تأخير طارئ إنتان نقص عدلات مزارع مضادات' },
      { en: 'Correct — neutropenic sepsis escalate immediately cultures antibiotics urgent', ar: 'صحيح — إنتان نقص عدلات صعد فوراً مزارع مضادات عاجلة' },
      { en: 'antipyretic reassessment delay fever masking neutropenic sepsis deterioration', ar: 'إعادة تقييم خافض تأخير إخفاء حمى تدهور إنتان نقص' },
      { en: 'cough waiting localising signs absent neutropenia infection progression', ar: 'انتظار سعال علامات موضعية غائبة نقص عدلات تقدم عدوى' },
    ],
  },
  'q-L03-027-06': {
    vignette: { en: 'Blood count immature neutrophils circulating marrow demand acute bacterial infection.', ar: 'تعداد دم عدلات غير ناضجة دائرة طلب نخاع عدوى بكتيرية حادة.' },
    optionRationales: [
      { en: 'eosinophils allergy parasites left shift immature neutrophil forms', ar: 'حمضات حساسية طفيليات انحراف يسار أشكال عدلات غير ناضجة' },
      { en: 'tube position wordplay marrow release immature neutrophils circulation', ar: 'موضع أنبوب لعب كلمات إطلاق نخاع عدلات غير ناضجة دورة' },
      { en: 'platelet fall consumption bleeding left shift neutrophil maturity', ar: 'انخفاض صفائح استهلاك نزف انحراف يسار نضج عدلات' },
      { en: 'Correct — immature neutrophils circulating high demand left shift', ar: 'صحيح — عدلات غير ناضجة دائرة طلب عال انحراف يسار' },
    ],
  },
  'q-L03-027-07': {
    vignette: { en: 'Tissue macrophage months debris clearance antigen presentation T cells.', ar: 'بلعمية نسيج شهور إزالة حطام عرض مستضد خلايا T مناعة.' },
    optionRationales: [
      { en: 'Correct — macrophage long-lived tissue antigen-presenting phagocyte cell type', ar: 'صحيح — بلعمية طويلة عمر نسيج نوع خلية بلعمية عارضة' },
      { en: 'neutrophil short-lived acute pus antigen presentation tissue residence', ar: 'عدلة قصيرة عمر قيح حاد عرض مستضد إقامة نسيج' },
      { en: 'erythrocyte oxygen transport no nucleus antigen presentation function', ar: 'كرية حمراء نقل أكسجين لا نواة وظيفة عرض مستضد' },
      { en: 'platelet haemostasis fragments antigen presentation macrophage tissue role', ar: 'صفائح إرقاء شظايا عرض مستضد دور بلعمية نسيج' },
    ],
  },
  'q-L03-027-08': {
    vignette: { en: 'Frail older pneumonia normal white count confusion hypoxia deterioration.', ar: 'التهاب رئة مسن هش تعداد أبيض طبيعي ارتباك نقص أكسجين تدهور.' },
    optionRationales: [
      { en: 'normal count viral certainty bacterial pneumonia older blunted response', ar: 'تعداد طبيعي يقين فيروسي التهاب بكتيري استجابة مسن مثلمة' },
      { en: 'clinical pneumonia signs infection count response age weakening', ar: 'علامات التهاب سريرية عدوى استجابة تعداد ضعف عمر' },
      { en: 'Correct — serious infection possible immune response weakens age', ar: 'صحيح — عدوى خطيرة ممكنة استجابة مناعة تضعف عمراً' },
      { en: 'laboratory error assumption clinical assessment deterioration signs priority', ar: 'افتراض خطأ مخبر تقييم سريري علامات تدهور أولوية' },
    ],
  },
  'q-L03-027-09': {
    vignette: { en: 'Allergy parasitic infection eosinophil granules parasite damage allergic inflammation.', ar: 'حساسية عدوى طفيلية حبيبات حمضات ضرر طفيلي التهاب تحسسي أنسجة.' },
    optionRationales: [
      { en: 'Correct — eosinophils rise allergy parasitic infection granule release', ar: 'صحيح — حمضات ترتفع حساسية عدوى طفيلية إطلاق حبيبات' },
      { en: 'neutrophils bacterial acute inflammation pus eosinophil parasite allergy', ar: 'عدلات التهاب بكتيري حاد قيح حمضات طفيلي حساسية' },
      { en: 'basophils histamine allergy eosinophils parasites allergic inflammation rise', ar: 'قعدات هيستامين حساسية حمضات طفيليات التهاب تحسسي ارتفاع' },
      { en: 'platelets haemostasis inflammation mediators eosinophil count allergy parasites', ar: 'صفائح إرقاء وسطاء التهاب تعداد حمضات حساسية طفيليات' },
    ],
  },
  'q-L03-027-10': {
    vignette: { en: 'Neutrophil absence bacterial multiplication hours lymphocyte loss longer timescale.', ar: 'غياب عدلات تكاثر بكتيري ساعات فقد لمفاويات مدى زمني أطول.' },
    optionRationales: [
      { en: 'Correct — neutrophils immediate bacterial invasion defence urgent absence', ar: 'صحيح — عدلات دفاع فوري غزو بكتيري غياب عاجل' },
      { en: 'lymphocytes adaptive viral intracellular defence memory specific responses', ar: 'لمفاويات دفاع تكيفي فيروسي داخل خلية ذاكرة استجابات محددة' },
      { en: 'antibody plasma B cells neutrophil phagocytic bacterial killing', ar: 'ضد خلايا بلازما B قتل بكتيري بلعمي عدلات' },
      { en: 'adult lymphocytes adaptive immunity lifelong memory cell populations', ar: 'لمفاويات بالغ مناعة تكيفية مجموعات خلايا ذاكرة مدى حياة' },
    ],
  },
  'q-L03-027-11': {
    vignette: { en: 'Phagocyte directed movement chemical gradient organism damaged tissue complement.', ar: 'حركة بلعمية موجهة تدرج كيميائي كائن نسيج متضرر متممة موقع.' },
    optionRationales: [
      { en: 'histamine mast vasodilation permeability chemotaxis cell movement gradient', ar: 'هيستامين بدينة توسع نفاذية انجذاب حركة خلية تدرج' },
      { en: 'complement lysis membrane attack chemotaxis directed cell migration', ar: 'انحلال متممة هجوم غشاء انجذاب هجرة خلية موجهة' },
      { en: 'antibody toxin neutralisation chemotaxis phagocyte gradient movement response', ar: 'تحييد ضد سم انجذاب استجابة حركة تدرج بلعمية' },
      { en: 'Correct — directed cell movement toward chemical signal gradient', ar: 'صحيح — حركة خلية موجهة نحو تدرج إشارة كيميائية' },
    ],
  },
  'q-L03-027-12': {
    vignette: { en: 'Complement inhibitor proteins cascade host tissue damage inflammation regulation.', ar: 'بروتينات مثبطة متممة سلسلة ضرر نسيج مضيف تنظيم التهاب مناعة.' },
    optionRationales: [
      { en: 'regulators blood tissue surfaces liver synthesis complement proteins', ar: 'منظمات دم أسطح نسيج تصنيع كبد بروتينات متممة' },
      { en: 'uncontrolled cascade host lysis inflammation regulator deficiency disease', ar: 'سلسلة غير مسيطر انحلال مضيف التهاب مرض نقص منظم' },
      { en: 'Correct — inhibitor proteins prevent cascade damaging host tissue', ar: 'صحيح — بروتينات مثبطة تمنع سلسلة إضرار نسيج مضيف' },
      { en: 'inhibitors restrain activation cascade amplification host protection regulation', ar: 'مثبطات تكبح تنشيط تضخيم سلسلة حماية مضيف تنظيم' },
    ],
  },
  // quiz-NV-L03-028 — Adaptive Immunity
  'q-L03-028-01': {
    vignette: { en: 'B lymphocyte antigen encounter plasma cell antibody secretion response.', ar: 'لمفاوية B لقاء مستضد خلية بلازما إفراز ضد استجابة مناعية.' },
    optionRationales: [
      { en: 'neutrophil phagocytosis pus antibody secretion plasma B lineage', ar: 'بلعمة عدلة قيح إفراز ضد سلالة بلازما B' },
      { en: 'cytotoxic T infected-cell killing antibody production B plasma', ar: 'T سامة قتل خلية مصابة إنتاج ضد بلازما B' },
      { en: 'Correct — plasma cells B lymphocytes produce secrete antibodies', ar: 'صحيح — خلايا بلازما لمفاويات B تنتج تفرز أضداداً' },
      { en: 'natural killer missing-self killing antibody secretion plasma cells', ar: 'قاتلة طبيعية قتل فقد ذات إفراز ضد بلازما' },
    ],
  },
  'q-L03-028-02': {
    vignette: { en: 'Helper T cytokines activate B cytotoxic macrophage immune coordination.', ar: 'T مساعدة سيتوكينات تنشط B سامة بلعمية تنسيق مناعة استجابة.' },
    optionRationales: [
      { en: 'direct infected-cell killing cytotoxic T effector function role', ar: 'قتل خلية مصابة مباشر وظيفة T سامة مؤثرة دور' },
      { en: 'Correct — helper T coordinates response cytokine activation signals', ar: 'صحيح — T مساعدة تنسق استجابة إشارات تنشيط سيتوكين' },
      { en: 'complement liver plasma proteins helper T cytokine coordination', ar: 'متممة بروتينات بلازما كبد تنسيق سيتوكين T مساعدة' },
      { en: 'bacteria engulfment phagocytes helper T cytokine activation macrophages', ar: 'ابتلاع بكتيريا بلعميات تنشيط سيتوكين T مساعدة بلعميات' },
    ],
  },
  'q-L03-028-03': {
    vignette: { en: 'Second antigen exposure memory cells rapid antibody response days.', ar: 'تعرض مستضد ثان خلايا ذاكرة استجابة ضد سريعة أيام قليلة.' },
    optionRationales: [
      { en: 'antigen strength unchanged memory recognition response speed explanation', ar: 'قوة مستضد ثابتة تعرف ذاكرة تفسير سرعة استجابة' },
      { en: 'Correct — memory cells present expand quickly second exposure', ar: 'صحيح — خلايا ذاكرة موجودة تتوسع بسرعة تعرض ثان' },
      { en: 'neutrophil innate nonspecific permanent multiplication memory adaptive response', ar: 'عدلة فطرية غير محددة تكاثر دائم استجابة ذاكرة تكيفية' },
      { en: 'complement consumption innate proteins memory lymphocyte expansion mechanism', ar: 'استهلاك متممة بروتينات فطرية آلية توسع لمفاوية ذاكرة' },
    ],
  },
  'q-L03-028-04': {
    vignette: { en: 'Spleen filters blood encapsulated organisms lymph nodes filter lymph.', ar: 'طحال يرشح دم كائنات مكبسلة عقد لمفية ترشح لمفاً.' },
    optionRationales: [
      { en: 'tonsil mucosal lymphoid tissue blood filtration spleen function', ar: 'لوزة نسيج لمفي مخاطي ترشيح دم وظيفة طحال' },
      { en: 'neck node lymph drainage region blood screening spleen', ar: 'عقدة رقبة تصريف لمف منطقة فحص دم طحال' },
      { en: 'thymus T-cell maturation blood organism filtration spleen role', ar: 'غدة زعترية نضج T ترشيح كائن دم دور طحال' },
      { en: 'Correct — spleen screens blood circulating encapsulated organisms clearance', ar: 'صحيح — طحال يفحص دم كائنات مكبسلة دائرة إزالة' },
    ],
  },
  'q-L03-028-05': {
    vignette: { en: 'Splenectomy fever encapsulated bacteria overwhelming infection hours urgent assessment.', ar: 'استئصال طحال حمى بكتيريا مكبسلة عدوى ساحقة ساعات تقييم عاجل.' },
    optionRationales: [
      { en: 'vaccination especially important asplenic encapsulated organism protection schedule', ar: 'تلقيح مهم خصوصاً حماية كائن مكبسل بلا طحال جدول' },
      { en: 'marrow white-cell production spleen blood filtration clearance loss', ar: 'إنتاج نخاع كريات بيضاء فقد ترشيح إزالة دم طحال' },
      { en: 'fever asplenic emergency overwhelming infection risk prompt antibiotics', ar: 'حمى بلا طحال طارئ خطر عدوى ساحقة مضادات فورية' },
      { en: 'Correct — impaired encapsulated clearance overwhelming infection progression risk', ar: 'صحيح — إزالة مكبسلة ضعيفة خطر تقدم عدوى ساحقة' },
    ],
  },
  'q-L03-028-06': {
    vignette: { en: 'Virus replicating inside cell antibody cannot reach infected cell.', ar: 'فيروس يتكاثر داخل خلية ضد لا يصل خلية مصابة داخلياً.' },
    optionRationales: [
      { en: 'complement extracellular organisms membranes intracellular virus infected-cell killing', ar: 'متممة كائنات خارج خلية أغشية قتل خلية فيروس داخلي' },
      { en: 'antibody neutralises extracellular virus intracellular replication cytotoxic T', ar: 'ضد يحيد فيروس خارج خلية تكاثر داخلي T سامة' },
      { en: 'Correct — cytotoxic T kills infected cell stops viral production', ar: 'صحيح — T سامة تقتل خلية مصابة توقف إنتاج فيروس' },
      { en: 'neutrophil extracellular bacteria pus intracellular virus specific killing', ar: 'عدلة بكتيريا خارج خلية قيح قتل محدد فيروس داخلي' },
    ],
  },
  'q-L03-028-07': {
    vignette: { en: 'Transplant immunosuppressants rejection prevention adaptive immunity infection precautions exposure.', ar: 'كابتات مناعة زرع منع رفض مناعة تكيفية احتياطات عدوى تعرض.' },
    optionRationales: [
      { en: 'Correct — immunosuppressants deliberately reduce adaptive immunity rejection prevention', ar: 'صحيح — كابتات تقلل عمداً مناعة تكيفية منع رفض عضو' },
      { en: 'graft oxygen perfusion function infection precaution immune suppression', ar: 'إرواء أكسجين طعم وظيفة احتياط عدوى كبت مناعة' },
      { en: 'neutrophils may persist adaptive T B suppression transplant', ar: 'عدلات قد تستمر كبت T B تكيفي زرع' },
      { en: 'skin incision heals immune suppression systemic infection susceptibility', ar: 'شق جلد يشفى كبت مناعة قابلية عدوى جهازية' },
    ],
  },
  'q-L03-028-08': {
    vignette: { en: 'Enlarged tender node draining infected finger lymphocyte antigen multiplication.', ar: 'عقدة متضخمة مؤلمة تصرف إصبعاً مصاباً تكاثر لمفاويات مستضد.' },
    optionRationales: [
      { en: 'reactive node infection drainage cancer persistence assessment context', ar: 'عقدة تفاعلية تصريف عدوى سرطان استمرار تقييم سياق' },
      { en: 'Correct — draining node active immune response lymphocyte multiplication', ar: 'صحيح — عقدة مصرفة استجابة مناعة نشطة تكاثر لمفاويات' },
      { en: 'artery blockage ischaemia pain node lymph immune swelling', ar: 'انسداد شريان إقفار ألم عقدة تورم مناعة لمف' },
      { en: 'tender enlargement response meaning infection drainage immune activation', ar: 'تضخم مؤلم معنى استجابة تصريف عدوى تنشيط مناعة' },
    ],
  },
  'q-L03-028-09': {
    vignette: { en: 'Documented drug allergy adaptive response re-exposure anaphylaxis checking doses.', ar: 'حساسية دواء موثقة استجابة تكيفية إعادة تعرض تأق فحص جرعات.' },
    optionRationales: [
      { en: 'Correct — real adaptive allergy check record patient every dose', ar: 'صحيح — حساسية تكيفية حقيقية افحص سجل مريض كل جرعة' },
      { en: 'prior tolerance sensitisation reaction severity re-exposure unpredictable risk', ar: 'تحمل سابق تحسس شدة تفاعل إعادة تعرض خطر غير متوقع' },
      { en: 'adult drug allergy anaphylaxis checking age-independent medication safety', ar: 'حساسية دواء بالغ تأق فحص سلامة دواء مستقل عمر' },
      { en: 'immune memory allergy persistence week automatic fading false', ar: 'ذاكرة مناعة استمرار حساسية أسبوع تلاش تلقائي خطأ' },
    ],
  },
  'q-L03-028-10': {
    vignette: { en: 'Cytokine-blocking biologic latent tuberculosis granuloma reactivation screening treatment start.', ar: 'بيولوجي حاجب سيتوكين سل كامن إعادة تنشيط حبيبوم فحص بدء علاج.' },
    optionRationales: [
      { en: 'common cold transient viral screening latent granuloma reactivation', ar: 'برد شائع فيروسي عابر فحص إعادة تنشيط حبيبوم كامن' },
      { en: 'athlete foot dermatophyte skin cytokine granuloma tuberculosis screening', ar: 'قدم رياضي فطر جلد سيتوكين حبيبوم فحص سل' },
      { en: 'Correct — cytokine blockade weakens granulomas latent tuberculosis reactivates', ar: 'صحيح — حجب سيتوكين يضعف حبيبومات سل كامن يعيد تنشيط' },
      { en: 'urinary infection symptoms assessment latent tuberculosis screening biologic', ar: 'أعراض عدوى بولية تقييم فحص سل كامن بيولوجي' },
    ],
  },
  'q-L03-028-11': {
    vignette: { en: 'Adaptive specificity memory innate speed pattern recognition defence systems.', ar: 'خصوصية تكيفية ذاكرة سرعة فطرية تعرف نمط أنظمة دفاع مناعة.' },
    optionRationales: [
      { en: 'antigen contact clonal selection adaptive response initiation requirement', ar: 'تماس مستضد انتقاء نسيلي متطلب بدء استجابة تكيفية' },
      { en: 'minutes innate barrier phagocyte response adaptive expansion days', ar: 'دقائق حاجز فطري استجابة بلعمية توسع تكيفي أيام' },
      { en: 'lymphocytes plasma cells cellular adaptive immunity humoral cell-mediated', ar: 'لمفاويات خلايا بلازما مناعة تكيفية خلوية خلطية خلوية' },
      { en: 'Correct — specific antigen recognition immunological memory adaptive immunity', ar: 'صحيح — تعرف مستضد محدد ذاكرة مناعية مناعة تكيفية' },
    ],
  },
  'q-L03-028-12': {
    vignette: { en: 'Immunosuppressed fever only sign pus redness localising inflammation reduced.', ar: 'منقوص مناعة حمى علامة وحيدة قيح احمرار التهاب موضعي منخفض.' },
    optionRationales: [
      { en: 'Correct — reduced white cells inflammatory signs fever alone', ar: 'صحيح — كريات بيضاء منخفضة علامات التهابية حمى وحدها' },
      { en: 'fever cytokine infection inflammation signal immunosuppressed sepsis warning', ar: 'حمى سيتوكين إشارة عدوى التهاب تحذير إنتان منقوص' },
      { en: 'skin redness vasodilation inflammatory cell response blunted immunosuppression', ar: 'احمرار جلد توسع وعائي استجابة خلية التهابية مثلمة كبت' },
      { en: 'pain perception may persist localising signs pus reduced', ar: 'إدراك ألم قد يستمر علامات موضعية قيح منخفض' },
    ],
  },
  // quiz-NV-L03-029 — Antigens, Antibodies and the Humoral Immune Response
  'q-L03-029-01': {
    vignette: { en: 'Antibody variable tips antigen binding specificity constant region function.', ar: 'أطراف ضد متغيرة ارتباط مستضد خصوصية منطقة ثابتة وظيفة فئة.' },
    optionRationales: [
      { en: 'disulphide bonds chain structure specificity variable antigen-binding site', ar: 'روابط ثنائي كبريت بنية سلسلة خصوصية موقع ارتباط متغير' },
      { en: 'constant region class effector function shared antibody specificity', ar: 'منطقة ثابتة فئة وظيفة مؤثرة مشتركة خصوصية ضد' },
      { en: 'carbohydrate chain modification specificity variable region antigen recognition', ar: 'سلسلة كربوهيدرات تعديل خصوصية منطقة متغيرة تعرف مستضد' },
      { en: 'Correct — variable region tips determine antigen binding specificity', ar: 'صحيح — أطراف منطقة متغيرة تحدد خصوصية ارتباط مستضد' },
    ],
  },
  'q-L03-029-02': {
    vignette: { en: 'New infection early immunoglobulin recent marker later persistent class.', ar: 'عدوى جديدة غلوبولين مناعي مبكر علامة حديثة فئة مستمرة لاحقاً.' },
    optionRationales: [
      { en: 'IgE allergy mast cells early infection class response', ar: 'IgE حساسية خلايا بدينة فئة عدوى مبكرة استجابة' },
      { en: 'IgG later persistent past exposure immunity antibody class', ar: 'IgG لاحق مستمر تعرض سابق مناعة فئة ضد' },
      { en: 'IgA mucosal secretions early systemic infection marker class', ar: 'IgA إفرازات مخاطية علامة عدوى جهازية مبكرة فئة' },
      { en: 'Correct — IgM first new infection recent current marker', ar: 'صحيح — IgM أول عدوى جديدة علامة حديثة حالية' },
    ],
  },
  'q-L03-029-03': {
    vignette: { en: 'Placental transfer newborn passive protection months immunoglobulin class size.', ar: 'نقل مشيمي حماية سلبية مولود شهور فئة غلوبولين مناعي حجم.' },
    optionRationales: [
      { en: 'IgM large molecule placenta transfer newborn passive protection', ar: 'IgM جزيء كبير نقل مشيمة حماية سلبية مولود' },
      { en: 'Correct — IgG crosses placenta newborn passive protection months', ar: 'صحيح — IgG يعبر مشيمة حماية سلبية مولود شهور' },
      { en: 'IgA breast milk mucosal secretion placental transfer class', ar: 'IgA حليب أم إفراز مخاطي فئة نقل مشيمي' },
      { en: 'IgE allergy mast cell placental newborn protection class', ar: 'IgE حساسية خلية بدينة فئة حماية مولود مشيمية' },
    ],
  },
  'q-L03-029-04': {
    vignette: { en: 'Tears saliva breast milk gut secretions mucosal antibody attachment.', ar: 'دموع لعاب حليب أم إفرازات أمعاء ضد مخاطي ارتباط كائنات.' },
    optionRationales: [
      { en: 'IgM early blood infection mucosal secretion main class', ar: 'IgM عدوى دم مبكرة إفراز مخاطي فئة رئيسية' },
      { en: 'IgG blood placenta systemic antibody mucosal secretion predominance', ar: 'IgG دم مشيمة ضد جهازي هيمنة إفراز مخاطي' },
      { en: 'Correct — IgA main mucosal antibody blocks organism attachment', ar: 'صحيح — IgA ضد مخاطي رئيسي يحجب ارتباط كائن' },
      { en: 'IgD B-cell receptor surface mucosal secretion antibody class', ar: 'IgD مستقبل خلية B سطح فئة ضد إفراز مخاطي' },
    ],
  },
  'q-L03-029-05': {
    vignette: { en: 'Antibody covers toxin virus binding site receptor cell entry.', ar: 'ضد يغطي موقع ارتباط سم فيروس مستقبل دخول خلية مضيف.' },
    optionRationales: [
      { en: 'Correct — neutralisation blocks toxin virus target binding entry', ar: 'صحيح — تحييد يحجب ارتباط سم فيروس هدف دخول' },
      { en: 'enzyme digestion phagolysosome antibody binding neutralisation surface blockade', ar: 'هضم إنزيم جسيم بلعمي ارتباط ضد تحييد حجب سطح' },
      { en: 'clumping agglutination organisms antibody cross-linking neutralisation binding blockade', ar: 'تكتل تراص كائنات ربط ضد تحييد حجب ارتباط' },
      { en: 'membrane puncture complement lysis antibody neutralisation receptor blockade', ar: 'ثقب غشاء انحلال متممة تحييد ضد حجب مستقبل' },
    ],
  },
  'q-L03-029-06': {
    vignette: { en: 'High viral IgG absent IgM past exposure vaccination immunity.', ar: 'IgG فيروسي عال غياب IgM تعرض سابق تلقيح مناعة مكتسبة.' },
    optionRationales: [
      { en: 'IgG presence exposure immunity antibody memory response evidence', ar: 'وجود IgG تعرض مناعة دليل استجابة ذاكرة ضد' },
      { en: 'acute today IgM early marker paired rising titre', ar: 'حاد اليوم IgM علامة مبكرة عيار صاعد مزدوج' },
      { en: 'Correct — IgG without IgM past infection immunity likely', ar: 'صحيح — IgG دون IgM عدوى سابقة مناعة محتملة' },
      { en: 'pattern expected serology timing clinical context laboratory interpretation', ar: 'نمط مصل متوقع توقيت سياق سريري تفسير مخبر' },
    ],
  },
  'q-L03-029-07': {
    vignette: { en: 'Small drug molecule body protein binding new antigenic structure allergy.', ar: 'جزيء دواء صغير ارتباط بروتين جسم بنية مستضدية جديدة حساسية.' },
    optionRationales: [
      { en: 'whole bacterium complete antigen hapten small molecule carrier', ar: 'بكتيريا كاملة مستضد كامل هابتن جزيء صغير حامل' },
      { en: 'Correct — hapten immunogenic only bound body carrier protein', ar: 'صحيح — هابتن مناعي فقط مرتبط بروتين حامل جسم' },
      { en: 'antibody class immunoglobulin hapten antigenic small molecule definition', ar: 'فئة ضد غلوبولين هابتن تعريف جزيء صغير مستضدي' },
      { en: 'white cell leukocyte hapten drug protein antigenic complex', ar: 'كرية بيضاء كرية بيضاء هابتن معقد دواء بروتين مستضدي' },
    ],
  },
  'q-L03-029-08': {
    vignette: { en: 'Rh-negative mother anti-D fetal red cells sensitisation future pregnancy.', ar: 'أم سالبة ريسوس ضد D كريات جنين تحسس حمل مستقبلي خطر.' },
    optionRationales: [
      { en: 'baby marrow suppression maternal anti-D fetal cell clearance', ar: 'كبت نخاع طفل ضد D أم إزالة خلية جنين' },
      { en: 'blood group genetics anti-D clearance sensitisation prevention mechanism', ar: 'وراثة فصيلة دم إزالة ضد D آلية منع تحسس' },
      { en: 'Correct — clears fetal red cells before maternal sensitisation', ar: 'صحيح — يزيل كريات جنين حمراء قبل تحسس أم' },
      { en: 'mother red-cell replacement transfusion anti-D passive antibody clearance', ar: 'استبدال كريات أم نقل ضد D إزالة ضد سلبي' },
    ],
  },
  'q-L03-029-09': {
    vignette: { en: 'Mast-cell bound immunoglobulin antigen cross-link histamine anaphylaxis allergic reaction.', ar: 'غلوبولين مرتبط خلية بدينة ربط مستضد هيستامين تأق تفاعل تحسسي.' },
    optionRationales: [
      { en: 'Correct — IgE mast cells degranulation histamine allergic reactions', ar: 'صحيح — IgE خلايا بدينة إزالة حبيبات هيستامين تفاعلات حساسية' },
      { en: 'IgM circulation early infection mast-cell allergy class mechanism', ar: 'IgM دورة عدوى مبكرة آلية فئة حساسية خلية بدينة' },
      { en: 'IgA secretions mucosal defence mast-cell anaphylaxis antibody class', ar: 'IgA إفرازات دفاع مخاطي فئة ضد تأق خلية بدينة' },
      { en: 'IgG placenta passive newborn mast-cell allergic reaction class', ar: 'IgG مشيمة مولود سلبي فئة تفاعل حساسية خلية بدينة' },
    ],
  },
  'q-L03-029-10': {
    vignette: { en: 'Transferred antibody immediate temporary protection patient memory production absent.', ar: 'ضد منقول حماية فورية مؤقتة غياب إنتاج ذاكرة مريض مناعة.' },
    optionRationales: [
      { en: 'vaccination active immunity patient antibody memory production response', ar: 'تلقيح مناعة نشطة إنتاج ضد ذاكرة مريض استجابة' },
      { en: 'Correct — transferred antibody immediate temporary passive immunity protection', ar: 'صحيح — ضد منقول حماية مناعة سلبية فورية مؤقتة' },
      { en: 'illness active immunity memory cells patient own response', ar: 'مرض مناعة نشطة خلايا ذاكرة استجابة مريض ذاتية' },
      { en: 'transferred antibody decays weeks no patient replenishment memory', ar: 'ضد منقول يضمحل أسابيع لا تجديد ذاكرة مريض' },
    ],
  },
  'q-L03-029-11': {
    vignette: { en: 'Acute convalescent serum rising antibody titre recent infection evidence.', ar: 'مصل حاد نقاهة عيار ضد صاعد دليل عدوى حديثة نشطة.' },
    optionRationales: [
      { en: 'Correct — rising paired titre shows recent active infection', ar: 'صحيح — عيار مزدوج صاعد يظهر عدوى نشطة حديثة' },
      { en: 'two samples cost timing interpretation recent infection evidence', ar: 'عينتان تكلفة توقيت تفسير دليل عدوى حديثة' },
      { en: 'serology complement culture organism identification treatment sensitivity decisions', ar: 'مصل يكمل مزرعة تعريف كائن قرارات حساسية علاج' },
      { en: 'serum blood antibody urine testing paired sample purpose', ar: 'مصل دم ضد فحص بول غرض عينة مزدوجة' },
    ],
  },
  'q-L03-029-12': {
    vignette: { en: 'Pollen peanut harmless substances strongly antigenic allergy immune response.', ar: 'حبوب لقاح فول سوداني مواد غير ضارة مستضدية بقوة استجابة حساسية.' },
    optionRationales: [
      { en: 'polysaccharide antigens capsule vaccines protein-only antigenicity statement false', ar: 'مستضدات عديد سكاريد لقاحات كبسولة عبارة بروتين فقط خاطئة' },
      { en: 'food pollen drug antigens pathogens only antigenic false', ar: 'مستضدات طعام لقاح دواء ممرضات فقط مستضدية خاطئة' },
      { en: 'antigen recognition immunity tolerance allergy disease outcomes vary', ar: 'تعرف مستضد مناعة تحمل حساسية نتائج مرض تختلف' },
      { en: 'Correct — harmless substance strongly antigenic allergy immune recognition', ar: 'صحيح — مادة غير ضارة مستضدية بقوة تعرف مناعة حساسية' },
    ],
  },
  // quiz-NV-L03-030 — Cell-Mediated Immunity and the Role of T Lymphocytes
  'q-L03-030-01': {
    vignette: { en: 'Nucleated cell internal fragments display cytotoxic T viral tumour detection.', ar: 'خلية منواة شظايا داخلية عرض T سامة كشف فيروس ورم.' },
    optionRationales: [
      { en: 'Correct — MHC class I internal antigen cytotoxic T presentation', ar: 'صحيح — MHC فئة أولى مستضد داخلي عرض T سامة' },
      { en: 'class II antigen-presenting cells helper T external antigen', ar: 'فئة ثانية خلايا عارضة T مساعدة مستضد خارجي' },
      { en: 'IgE mast allergy antigen presentation cytotoxic T molecule', ar: 'IgE حساسية بدينة عرض مستضد جزيء T سامة' },
      { en: 'complement C3 opsonisation inflammation MHC internal presentation molecule', ar: 'متممة C3 طهاية التهاب جزيء عرض داخلي MHC' },
    ],
  },
  'q-L03-030-02': {
    vignette: { en: 'Cytotoxic T perforin pores granzyme apoptosis infected cell death.', ar: 'T سامة بيرفورين ثقوب غرانزيم موت مبرمج موت خلية مصابة.' },
    optionRationales: [
      { en: 'histamine leukotrienes mast allergy cytotoxic granule killing mediators', ar: 'هيستامين لوكوترين حساسية بدينة وسطاء قتل حبيبات سامة' },
      { en: 'Correct — perforin pores granzymes trigger target apoptosis death', ar: 'صحيح — بيرفورين ثقوب غرانزيم تحفز موت هدف مبرمج' },
      { en: 'complement plasma cascade cytotoxic T granule perforin mechanism', ar: 'سلسلة بلازما متممة آلية بيرفورين حبيبات T سامة' },
      { en: 'antibody B plasma cytotoxic T cell-mediated killing mechanism', ar: 'ضد بلازما B آلية قتل خلوي T سامة' },
    ],
  },
  'q-L03-030-03': {
    vignette: { en: 'Regulatory T response suppression self harmless antigen tolerance maintenance.', ar: 'T منظمة كبت استجابة تحمل مستضد ذات غير ضار صيانة مناعة.' },
    optionRationales: [
      { en: 'bacteria engulfment phagocyte macrophage neutrophil regulatory T function', ar: 'ابتلاع بكتيريا بلعمية بلعمية عدلة وظيفة T منظمة' },
      { en: 'antibody production plasma B regulatory T suppression tolerance', ar: 'إنتاج ضد بلازما B كبت T منظمة تحمل' },
      { en: 'infected-cell killing cytotoxic T regulatory suppression tolerance role', ar: 'قتل خلية مصابة T سامة دور كبت منظم تحمل' },
      { en: 'Correct — regulatory T suppress responses maintain immune tolerance', ar: 'صحيح — T منظمة تكبت استجابات تحافظ تحمل مناعة' },
    ],
  },
  'q-L03-030-04': {
    vignette: { en: 'Active tuberculosis tuberculin test memory T response weak suppression.', ar: 'سل نشط اختبار توبركولين استجابة T ذاكرة ضعف كبت مناعة.' },
    optionRationales: [
      { en: 'Correct — weak cell-mediated immunity false-negative tuberculin skin response', ar: 'صحيح — مناعة خلوية ضعيفة استجابة جلد توبركولين سلبية كاذبة' },
      { en: 'adult testing latent tuberculosis memory T response assessment', ar: 'فحص بالغ سل كامن تقييم استجابة T ذاكرة' },
      { en: 'tuberculosis antigens T-cell recognition skin test delayed response', ar: 'مستضدات سل تعرف T اختبار جلد استجابة متأخرة' },
      { en: 'skin induration T-cell delayed hypersensitivity antibody measurement test', ar: 'تصلب جلد فرط حساسية T متأخر اختبار قياس ضد' },
    ],
  },
  'q-L03-030-05': {
    vignette: { en: 'Marrow graft donor T cells skin gut liver attack.', ar: 'طعم نخاع خلايا T مانح هجوم جلد أمعاء كبد مضيف.' },
    optionRationales: [
      { en: 'recipient rejection graft donor immune cells host attack', ar: 'رفض مستقبل طعم خلايا مناعة مانح هجوم مضيف' },
      { en: 'Correct — donor T cells attack recipient tissues graft-versus-host', ar: 'صحيح — خلايا T مانح تهاجم أنسجة مستقبل طعم ضد مضيف' },
      { en: 'antibody red-cell haemolysis donor T tissue attack disease', ar: 'ضد انحلال كريات هجوم نسيج T مانح مرض' },
      { en: 'graft infection complication donor T recipient tissue recognition', ar: 'عدوى طعم مضاعفة تعرف T مانح نسيج مستقبل' },
    ],
  },
  'q-L03-030-06': {
    vignette: { en: 'Contact dermatitis delayed T-cell rash day two exposure identification.', ar: 'التهاب جلد تماس طفح T متأخر يوم ثان تعرف تعرض مسبب.' },
    optionRationales: [
      { en: 'weeks chronic exposure delayed hypersensitivity rash timing days', ar: 'أسابيع تعرض مزمن فرط حساسية متأخر توقيت طفح أيام' },
      { en: 'minutes immediate IgE mast allergy contact T delayed', ar: 'دقائق IgE بدينة حساسية فورية تماس T متأخر' },
      { en: 'Correct — delayed T reaction rash one two days later', ar: 'صحيح — تفاعل T متأخر طفح يوم يومين لاحقاً' },
      { en: 'immediate contact irritant immediate allergy delayed T-cell dermatitis', ar: 'تماس فوري مهيج حساسية فورية التهاب T متأخر' },
    ],
  },
  'q-L03-030-07': {
    vignette: { en: 'Checkpoint immunotherapy T brakes tumour self tissue autoimmune effects.', ar: 'علاج مناعي نقطة تفتيش فرامل T ورم نسيج ذات آثار ذاتية.' },
    optionRationales: [
      { en: 'Correct — releasing T brakes self-reactivity autoimmune side effects', ar: 'صحيح — إطلاق فرامل T تفاعل ذاتي آثار جانبية ذاتية' },
      { en: 'white-cell depletion chemotherapy checkpoint T activation mechanism treatment', ar: 'استنفاد كريات بيضاء كيميائي آلية تنشيط T نقطة علاج' },
      { en: 'antibody removal plasma exchange checkpoint inhibitor T activation', ar: 'إزالة ضد تبادل بلازما تنشيط T مثبط نقطة' },
      { en: 'MHC genetics unchanged checkpoint T-cell activity disinhibition treatment', ar: 'وراثة MHC ثابتة إزالة تثبيط نشاط T علاج نقطة' },
    ],
  },
  'q-L03-030-08': {
    vignette: { en: 'Antigen-presenting cell MHC class II helper T cytokine activation.', ar: 'خلية عارضة مستضد MHC فئة ثانية T مساعدة تنشيط سيتوكين.' },
    optionRationales: [
      { en: 'B cell antibody antigen presentation class II helper recognition', ar: 'خلية B ضد عرض مستضد فئة ثانية تعرف مساعد' },
      { en: 'CD8 cytotoxic class I internal antigen infected-cell killing', ar: 'CD8 سامة فئة أولى مستضد داخلي قتل خلية مصابة' },
      { en: 'Correct — CD4 helper reads MHC class II antigen', ar: 'صحيح — CD4 مساعدة تقرأ مستضد MHC فئة ثانية' },
      { en: 'neutrophil phagocyte innate killing helper T class recognition', ar: 'عدلة بلعمية قتل فطري تعرف فئة T مساعدة' },
    ],
  },
  'q-L03-030-09': {
    vignette: { en: 'Virus suppresses MHC class I infected cell missing-self defence.', ar: 'فيروس يكبت MHC فئة أولى خلية مصابة دفاع فقد ذات مناعة.' },
    optionRationales: [
      { en: 'complement extracellular coating lysis missing-self infected-cell killing defence', ar: 'متممة تغطية خارج خلية انحلال دفاع قتل فقد ذات' },
      { en: 'plasma antibody extracellular virus MHC-hidden infected cell killing', ar: 'ضد بلازما فيروس خارج خلية قتل خلية مخفية MHC' },
      { en: 'Correct — natural killer missing-self kills class-I-lost infected cells', ar: 'صحيح — قاتلة طبيعية فقد ذات تقتل خلايا فاقدة فئة أولى' },
      { en: 'eosinophil parasite allergy granules missing-self viral infected-cell defence', ar: 'حمضة طفيلي حساسية حبيبات دفاع خلية فيروس فقد ذات' },
    ],
  },
  'q-L03-030-10': {
    vignette: { en: 'HIV CD4 decline opportunistic infection thresholds prophylaxis monitoring schedule.', ar: 'نقص مناعة انخفاض CD4 عتبات عدوى انتهازية وقاية جدول مراقبة.' },
    optionRationales: [
      { en: 'blood group genetics CD4 immune status HIV monitoring', ar: 'وراثة فصيلة دم حالة مناعة CD4 مراقبة نقص' },
      { en: 'viral load RNA measurement CD4 helper-cell count distinction', ar: 'قياس حمل فيروسي RNA تمييز تعداد خلية مساعدة CD4' },
      { en: 'kidney creatinine function CD4 opportunistic infection risk marker', ar: 'وظيفة كرياتينين كلى علامة خطر عدوى انتهازية CD4' },
      { en: 'Correct — CD4 guides opportunistic infection prophylaxis monitoring thresholds', ar: 'صحيح — CD4 يوجه وقاية عدوى انتهازية عتبات مراقبة' },
    ],
  },
  'q-L03-030-11': {
    vignette: { en: 'Healthy thymus strongly self-reactive T deletion release tolerance escapees regulation.', ar: 'زعترية سليمة حذف T قوية تفاعل ذات إطلاق تحمل هاربات تنظيم.' },
    optionRationales: [
      { en: 'circulating self-reactive clones autoimmunity thymic deletion prevention mechanism', ar: 'نسخ تفاعل ذات دائرة مناعة ذاتية آلية منع حذف زعتري' },
      { en: 'Correct — strongly self-reactive T deleted before thymic release', ar: 'صحيح — T قوية تفاعل ذات تحذف قبل إطلاق زعتري' },
      { en: 'plasma B antibody lineage T thymic selection deletion', ar: 'بلازما B سلالة ضد انتقاء زعتري T حذف' },
      { en: 'complement liver proteins thymic T-cell selection self tolerance', ar: 'بروتينات كبد متممة انتقاء T زعتري تحمل ذات' },
    ],
  },
  'q-L03-030-12': {
    vignette: { en: 'Transplant rising creatinine fever graft tenderness rejection function deterioration.', ar: 'زرع كرياتينين صاعد حمى ألم طعم رفض تدهور وظيفة عضو.' },
    optionRationales: [
      { en: 'stable urine graft function reassuring rejection deterioration sign', ar: 'بول مستقر وظيفة طعم مطمئنة علامة تدهور رفض' },
      { en: 'healed incision wound recovery graft function rejection assessment', ar: 'شق ملتئم شفاء جرح تقييم وظيفة طعم رفض' },
      { en: 'day-one fatigue surgery recovery graft tenderness function trend', ar: 'تعب يوم أول شفاء جراحة ألم طعم اتجاه وظيفة' },
      { en: 'Correct — creatinine fever tenderness suggest transplant rejection deterioration', ar: 'صحيح — كرياتينين حمى ألم تقترح رفض زرع تدهور' },
    ],
  },
  // quiz-NV-L03-031 — Vaccines
  'q-L03-031-01': {
    vignette: { en: 'Severe immunosuppression live vaccine replication disease risk contraindication assessment.', ar: 'كبت مناعة شديد لقاح حي تكاثر خطر مرض تقييم مانع استعمال.' },
    optionRationales: [
      { en: 'subunit antigen nonreplicating severe immunosuppression vaccine safety profile', ar: 'وحدة فرعية مستضد غير متكاثر ملف سلامة لقاح كبت' },
      { en: 'inactivated organism nonreplicating immunosuppression vaccine contraindication live distinction', ar: 'كائن معطل غير متكاثر كبت مانع لقاح تمييز حي' },
      { en: 'toxoid inactivated toxin nonreplicating immunosuppression vaccine safety type', ar: 'ذيفان سم معطل غير متكاثر نوع سلامة لقاح كبت' },
      { en: 'Correct — live attenuated replication severe immunosuppression disease contraindication', ar: 'صحيح — حي موهن تكاثر مرض كبت شديد مانع استعمال' },
    ],
  },
  'q-L03-031-02': {
    vignette: { en: 'Inactivated vaccine antigen load repeated doses clone antibody duration.', ar: 'لقاح معطل حمل مستضد جرعات متكررة نسخ ضد مدة حماية.' },
    optionRationales: [
      { en: 'Correct — nonreplicating repeated exposure builds strong durable response', ar: 'صحيح — غير متكاثر تعرض متكرر يبني استجابة قوية دائمة' },
      { en: 'injection vaccine stomach acid oral live vaccine issue', ar: 'لقاح حقن حمض معدة قضية لقاح حي فموي' },
      { en: 'inactivated killed organism replication live vaccine dose rationale', ar: 'معطل كائن مقتول تكاثر مبرر جرعة لقاح حي' },
      { en: 'adult infant schedules inactivated response replication antigen load', ar: 'جداول بالغ رضيع استجابة معطل تكاثر حمل مستضد' },
    ],
  },
  'q-L03-031-03': {
    vignette: { en: 'Child missed second vaccine series dose schedule resume protection.', ar: 'طفل فوت جرعة ثانية سلسلة لقاح جدول استئناف حماية مناعة.' },
    optionRationales: [
      { en: 'Correct — resume interrupted series where stopped no restart', ar: 'صحيح — استأنف سلسلة متقطعة حيث توقفت لا إعادة' },
      { en: 'restart extra doses delay protection memory already primed', ar: 'إعادة جرعات زائدة تأخير حماية ذاكرة محضرة أصلاً' },
      { en: 'skipping dose incomplete series protection schedule catch-up requirement', ar: 'تخطي جرعة حماية سلسلة غير كاملة متطلب استدراك جدول' },
      { en: 'same-day remaining doses spacing immune response safety schedule', ar: 'جرعات متبقية يوم نفسه تباعد استجابة مناعة سلامة جدول' },
    ],
  },
  'q-L03-031-04': {
    vignette: { en: 'Measles extremely transmissible herd coverage outbreaks modest gaps population.', ar: 'حصبة شديدة انتقال تغطية قطيع تفشيات فجوات متواضعة سكان مجتمع.' },
    optionRationales: [
      { en: 'half coverage susceptible accumulation measles outbreak transmission chains', ar: 'تغطية نصف تراكم قابلين سلاسل انتقال تفش حصبة' },
      { en: 'low coverage measles herd threshold highly transmissible airborne', ar: 'تغطية منخفضة عتبة قطيع حصبة هوائية شديدة انتقال' },
      { en: 'Correct — very high coverage measles herd immunity threshold', ar: 'صحيح — تغطية عالية جداً عتبة مناعة قطيع حصبة' },
      { en: 'moderate coverage gaps measles outbreaks susceptible people accumulate', ar: 'تغطية متوسطة فجوات تفشيات حصبة أشخاص قابلون يتراكمون' },
    ],
  },
  'q-L03-031-05': {
    vignette: { en: 'Newborn chemotherapy patient cannot vaccination herd surrounding immunity protection.', ar: 'مولود مريض كيميائي لا تلقيح حماية مناعة قطيع محيطة مجتمع.' },
    optionRationales: [
      { en: 'healthy vaccinated adult own active immunity herd dependence', ar: 'بالغ سليم ملقح مناعة نشطة ذاتية اعتماد قطيع' },
      { en: 'Correct — newborn chemotherapy depend surrounding herd immunity protection', ar: 'صحيح — مولود كيميائي يعتمدان حماية مناعة قطيع محيطة' },
      { en: 'prior illness own immune memory herd protection dependence', ar: 'مرض سابق ذاكرة مناعة ذاتية اعتماد حماية قطيع' },
      { en: 'vaccinated teenager own active response herd vulnerable distinction', ar: 'مراهق ملقح استجابة نشطة ذاتية تمييز قطيع ضعيف' },
    ],
  },
  'q-L03-031-06': {
    vignette: { en: 'Tetanus diphtheria inactivated toxin antibody toxin organism distinction vaccine.', ar: 'كزاز خناق سم معطل ضد سم تمييز كائن لقاح ذيفان.' },
    optionRationales: [
      { en: 'Correct — tetanus toxoid inactivated toxin antibody response vaccine', ar: 'صحيح — ذيفان كزاز سم معطل استجابة ضد لقاح' },
      { en: 'measles live attenuated virus vaccine toxoid bacterial toxin', ar: 'حصبة لقاح فيروس حي موهن ذيفان سم بكتيري' },
      { en: 'BCG live attenuated bacterial vaccine toxoid inactivated toxin', ar: 'BCG لقاح بكتيري حي موهن ذيفان سم معطل' },
      { en: 'oral polio live attenuated virus toxoid toxin vaccine', ar: 'شلل فموي لقاح فيروس حي موهن ذيفان سم' },
    ],
  },
  'q-L03-031-07': {
    vignette: { en: 'Vaccine hesitant parent specific worry trust conversation nurse listening.', ar: 'والد متردد لقاح قلق محدد ثقة محادثة إصغاء ممرضة تثقيف.' },
    optionRationales: [
      { en: 'risk blame defensiveness trust specific concern unexplored conversation', ar: 'لوم خطر دفاعية ثقة قلق محدد محادثة غير مستكشفة' },
      { en: 'statistics repetition worry unknown information overload trust listening', ar: 'تكرار إحصاء قلق مجهول حمل معلومة ثقة إصغاء' },
      { en: 'Correct — ask specific worry tailored answer trust building', ar: 'صحيح — اسأل قلقاً محدداً جواب مخصص بناء ثقة' },
      { en: 'ending conversation concern unresolved vaccination decision support lost', ar: 'إنهاء محادثة قلق غير محلول دعم قرار تلقيح يفقد' },
    ],
  },
  'q-L03-031-08': {
    vignette: { en: 'Infant polysaccharide poor response protein conjugate T-cell help memory.', ar: 'رضيع عديد سكاريد استجابة ضعيفة اقتران بروتين مساعدة T ذاكرة.' },
    optionRationales: [
      { en: 'antigen polysaccharide protein conjugate infant immune response component', ar: 'مستضد عديد سكاريد اقتران بروتين مكون استجابة مناعة رضيع' },
      { en: 'conjugate nonlive polysaccharide protein T help infant response', ar: 'مقترن عديد سكاريد بروتين غير حي مساعدة T رضيع' },
      { en: 'injection route immune mechanism protein conjugation T help', ar: 'طريق حقن آلية مناعة اقتران بروتين مساعدة T' },
      { en: 'Correct — polysaccharide protein link recruits T help memory', ar: 'صحيح — رابط عديد سكاريد بروتين يجند مساعدة T ذاكرة' },
    ],
  },
  'q-L03-031-09': {
    vignette: { en: 'Vaccine anaphylaxis minutes adrenaline oxygen fluids adverse event reporting.', ar: 'تأق لقاح دقائق أدرينالين أكسجين سوائل إبلاغ حدث ضار خطير.' },
    optionRationales: [
      { en: 'mild soreness expected local reaction serious adverse reporting', ar: 'ألم خفيف تفاعل موضعي متوقع إبلاغ ضار خطير' },
      { en: 'Correct — anaphylaxis serious adverse event emergency treatment reporting', ar: 'صحيح — تأق حدث ضار خطير علاج طارئ إبلاغ' },
      { en: 'low fever day expected systemic immune response reaction', ar: 'حمى منخفضة يوم تفاعل استجابة مناعة جهازية متوقع' },
      { en: 'sleepiness hours expected mild systemic vaccine reaction observation', ar: 'نعاس ساعات تفاعل لقاح جهازي خفيف متوقع مراقبة' },
    ],
  },
  'q-L03-031-10': {
    vignette: { en: 'Maternal passive antibody infant vaccine antigen neutralisation response blunting schedule.', ar: 'ضد أم سلبي مستضد لقاح رضيع تحييد إضعاف استجابة جدول توقيت.' },
    optionRationales: [
      { en: 'allergy vaccine component maternal antibody antigen neutralisation mechanism', ar: 'حساسية مكون لقاح آلية تحييد مستضد ضد أم' },
      { en: 'Correct — maternal antibody neutralises antigen blunts infant response', ar: 'صحيح — ضد أم يحيد مستضداً يضعف استجابة رضيع' },
      { en: 'toxicity vaccine maternal protection passive antibody schedule timing', ar: 'سمية لقاح حماية أم ضد سلبي توقيت جدول' },
      { en: 'injection access maternal antibody immune antigen binding interference', ar: 'وصول حقن تداخل ارتباط مستضد مناعة ضد أم' },
    ],
  },
  'q-L03-031-11': {
    vignette: { en: 'Vaccination coverage falls susceptible accumulation outbreaks unvaccinated multiplicative spread.', ar: 'تغطية تلقيح تنخفض تراكم قابلين تفشيات غير ملقحين انتشار مضاعف.' },
    optionRationales: [
      { en: 'organism virulence coverage susceptible host transmission outbreak mechanism', ar: 'ضراوة كائن تغطية مضيف قابل آلية تفش انتقال' },
      { en: 'coverage threshold herd protection susceptible accumulation outbreak risk', ar: 'عتبة تغطية حماية قطيع تراكم قابلين خطر تفش' },
      { en: 'children vulnerable adults transmission outbreak age distribution spread', ar: 'أطفال ضعفاء بالغون انتقال تفش توزيع عمر انتشار' },
      { en: 'Correct — outbreaks rise first among unvaccinated susceptible people', ar: 'صحيح — تفشيات ترتفع أولاً بين غير ملقحين قابلين' },
    ],
  },
  'q-L03-031-12': {
    vignette: { en: 'Vaccine antigen exposure memory natural disease risks booster protection.', ar: 'تعرض مستضد لقاح ذاكرة مخاطر مرض طبيعي حماية جرعة معززة.' },
    optionRationales: [
      { en: 'booster doses raise extend vaccine memory protection duration', ar: 'جرعات معززة ترفع تمدد مدة حماية ذاكرة لقاح' },
      { en: 'disease-specific comparison natural risks vaccine memory safety benefit', ar: 'مقارنة مرض محدد مخاطر طبيعية فائدة سلامة ذاكرة لقاح' },
      { en: 'Correct — memory created without natural disease risks exposure', ar: 'صحيح — ذاكرة تخلق دون مخاطر تعرض مرض طبيعي' },
      { en: 'naive immune system vaccine priming memory response development', ar: 'جهاز مناعة ساذج تحضير لقاح تطور استجابة ذاكرة' },
    ],
  },
  // quiz-NV-L03-032 — Vaccine Safety Storage and Nurse Role in Immunisation
  'q-L03-032-01': {
    vignette: { en: 'Routine vaccine refrigerator temperature record potency frozen overheated damage.', ar: 'لقاح روتيني ثلاجة سجل حرارة قوة ضرر تجميد فرط حرارة.' },
    optionRationales: [
      { en: 'body temperature storage potency loss routine vaccine refrigerator', ar: 'حرارة جسم تخزين فقد قوة ثلاجة لقاح روتيني' },
      { en: 'freezer storage specific products routine refrigerator range damage', ar: 'تخزين مجمد منتجات محددة ضرر نطاق ثلاجة روتيني' },
      { en: 'room temperature potency degradation routine vaccine cold chain', ar: 'حرارة غرفة تدهور قوة سلسلة برد لقاح روتيني' },
      { en: 'Correct — refrigerated cold-chain range routine vaccine potency storage', ar: 'صحيح — نطاق سلسلة برد مبردة تخزين قوة لقاح روتيني' },
    ],
  },
  'q-L03-032-02': {
    vignette: { en: 'Accidentally frozen vaccine vial adjuvant damage invisible quarantine advice.', ar: 'قارورة لقاح مجمدة صدفة ضرر مساعد غير مرئي حجر نصيحة مختص.' },
    optionRationales: [
      { en: 'shaking frozen adjuvant damage potency restoration visible inspection', ar: 'هز ضرر مساعد مجمد استعادة قوة فحص ظاهر' },
      { en: 'normal appearance frozen vaccine potency damage invisible risk', ar: 'مظهر طبيعي ضرر قوة لقاح مجمد خطر غير مرئي' },
      { en: 'hot water warming further potency damage manufacturer advice', ar: 'تسخين ماء ساخن ضرر قوة إضافي نصيحة مصنع' },
      { en: 'Correct — quarantine frozen vial seek pharmacist manufacturer advice', ar: 'صحيح — احجر قارورة مجمدة اطلب نصيحة صيدلي مصنع' },
    ],
  },
  'q-L03-032-03': {
    vignette: { en: 'Infant intramuscular vaccine anterolateral thigh muscle sciatic nerve avoidance.', ar: 'لقاح رضيع عضلي فخذ أمامي جانبي عضلة تجنب عصب وركي.' },
    optionRationales: [
      { en: 'dorsogluteal sciatic nerve infant muscle mass injection risk', ar: 'ألوي ظهري عصب وركي كتلة عضلة رضيع خطر حقن' },
      { en: 'deltoid older child adult muscle infant thigh preference', ar: 'دالية طفل أكبر بالغ عضلة تفضيل فخذ رضيع' },
      { en: 'Correct — anterolateral thigh adequate infant muscle safe site', ar: 'صحيح — فخذ أمامي جانبي عضلة رضيع كافية موقع آمن' },
      { en: 'forearm small muscle intramuscular vaccine absorption site unsuitable', ar: 'ساعد عضلة صغيرة موقع امتصاص لقاح عضلي غير مناسب' },
    ],
  },
  'q-L03-032-04': {
    vignette: { en: 'Two vaccine injections different limbs local reaction attribution identification.', ar: 'حقنتا لقاح أطراف مختلفة نسبة تفاعل موضعي تعريف لقاح مسبب.' },
    optionRationales: [
      { en: 'Correct — separate limbs attribute local reaction right vaccine', ar: 'صحيح — أطراف منفصلة نسبة تفاعل موضعي لقاح صحيح' },
      { en: 'immune response antigen dose sites reaction attribution purpose', ar: 'استجابة مناعة جرعة مستضد مواقع غرض نسبة تفاعل' },
      { en: 'vaccines separate limbs local identification interaction destruction myth', ar: 'لقاحات أطراف منفصلة تعريف موضعي أسطورة تدمير تفاعل' },
      { en: 'two injections needles sites reaction attribution safety documentation', ar: 'حقنتان إبر مواقع نسبة تفاعل توثيق سلامة لقاح' },
    ],
  },
  'q-L03-032-05': {
    vignette: { en: 'Post-vaccination anaphylaxis intramuscular adrenaline outer thigh airway circulation treatment.', ar: 'تأق بعد تلقيح أدرينالين عضلي فخذ خارجي علاج هواء دورة.' },
    optionRationales: [
      { en: 'Correct — intramuscular adrenaline first anaphylaxis bronchospasm hypotension reversal', ar: 'صحيح — أدرينالين عضلي أول تأق عكس تشنج قصبي هبوط' },
      { en: 'oral antihistamine adjunct slow airway circulation anaphylaxis treatment', ar: 'مضاد هيستامين فموي مساعد بطيء علاج هواء دورة تأق' },
      { en: 'intravenous steroid adjunct delayed airway hypotension anaphylaxis reversal', ar: 'ستيرويد وريدي مساعد مؤجل عكس هواء هبوط تأق' },
      { en: 'paracetamol fever pain anaphylaxis airway circulation emergency treatment', ar: 'باراسيتامول حمى ألم علاج طارئ هواء دورة تأق' },
    ],
  },
  'q-L03-032-06': {
    vignette: { en: 'Vaccination observation immediate anaphylaxis syncope clinic prompt treatment period.', ar: 'مراقبة تلقيح تأق إغماء فوري عيادة علاج فوري فترة ملاحظة.' },
    optionRationales: [
      { en: 'Correct — brief clinic observation immediate reactions prompt treatment', ar: 'صحيح — مراقبة عيادة قصيرة تفاعلات فورية علاج فوري' },
      { en: 'seconds observation anaphylaxis syncope onset treatment window missed', ar: 'مراقبة ثوان تأق إغماء بدء نافذة علاج فائتة' },
      { en: 'hours observation routine immediate reaction period clinic burden', ar: 'مراقبة ساعات فترة تفاعل فوري روتيني عبء عيادة' },
      { en: 'no observation anaphylaxis syncope delayed emergency treatment risk', ar: 'لا مراقبة تأق إغماء خطر تأخير علاج طارئ' },
    ],
  },
  'q-L03-032-07': {
    vignette: { en: 'Vaccine batch number production lot recall patient identification documentation.', ar: 'رقم دفعة لقاح كمية إنتاج استدعاء تعريف مريض توثيق سجل.' },
    optionRationales: [
      { en: 'cap colour manufacturer presentation batch lot recall traceability', ar: 'لون غطاء عرض مصنع تتبع استدعاء كمية دفعة' },
      { en: 'patient weight dosing assessment batch recall identification record', ar: 'وزن مريض تقييم جرعة سجل تعريف استدعاء دفعة' },
      { en: 'Correct — batch number links lot recipients vaccine recall', ar: 'صحيح — رقم دفعة يربط كمية مستقبلين استدعاء لقاح' },
      { en: 'syringe brand equipment recall vaccine lot patient traceability', ar: 'علامة محقنة استدعاء معدات تتبع مريض كمية لقاح' },
    ],
  },
  'q-L03-032-08': {
    vignette: { en: 'Low fever day vaccination expected response comfort warning signs parent.', ar: 'حمى منخفضة يوم تلقيح استجابة متوقعة راحة علامات إنذار والد.' },
    optionRationales: [
      { en: 'fever immune response vaccine failure protection assessment conclusion', ar: 'حمى استجابة مناعة فشل لقاح استنتاج تقييم حماية' },
      { en: 'Correct — reassure expected explain comfort measures warning signs', ar: 'صحيح — طمئن متوقع اشرح إجراءات راحة علامات إنذار' },
      { en: 'future vaccines stopping expected fever benefit risk schedule', ar: 'إيقاف لقاحات مستقبلية حمى متوقعة فائدة خطر جدول' },
      { en: 'urgent admission low fever well child warning signs', ar: 'دخول عاجل حمى منخفضة طفل سليم علامات إنذار' },
    ],
  },
  'q-L03-032-09': {
    vignette: { en: 'Intramuscular vaccine aspiration pain prolongation large vessels recommended sites.', ar: 'شفط لقاح عضلي ألم إطالة أوعية كبيرة مواقع موصى حقن.' },
    optionRationales: [
      { en: 'antigen stability aspiration needle tissue vaccine composition effect', ar: 'ثبات مستضد شفط إبرة نسيج أثر تركيب لقاح' },
      { en: 'needle damage aspiration technique pain procedure duration benefit', ar: 'ضرر إبرة تقنية شفط ألم مدة إجراء فائدة' },
      { en: 'vaccine leakage injection site aspiration blood vessel check', ar: 'تسرب لقاح موقع حقن شفط فحص وعاء دم' },
      { en: 'Correct — aspiration unnecessary prolongs pain no safety benefit', ar: 'صحيح — شفط غير لازم يطيل ألماً لا فائدة سلامة' },
    ],
  },
  'q-L03-032-10': {
    vignette: { en: 'Breathing difficulty facial swelling vaccination anaphylaxis angioedema urgent review.', ar: 'صعوبة تنفس تورم وجه تلقيح تأق وذمة وعائية مراجعة عاجلة.' },
    optionRationales: [
      { en: 'site soreness expected local inflammatory vaccine reaction observation', ar: 'ألم موقع تفاعل لقاح التهابي موضعي متوقع مراقبة' },
      { en: 'Correct — breathing difficulty facial swelling emergency anaphylaxis review', ar: 'صحيح — صعوبة تنفس تورم وجه مراجعة تأق طارئة' },
      { en: 'mild tiredness expected systemic response warning emergency sign', ar: 'تعب خفيف استجابة جهازية متوقعة علامة إنذار طارئة' },
      { en: 'small red bump local reaction breathing facial swelling', ar: 'نتوء أحمر صغير تفاعل موضعي تنفس تورم وجه' },
    ],
  },
  'q-L03-032-11': {
    vignette: { en: 'Vaccine vial expiry appearance opened use window dose drawing check.', ar: 'قارورة لقاح انتهاء مظهر نافذة استعمال مفتوحة فحص سحب جرعة.' },
    optionRationales: [
      { en: 'blood group recipient transfusion vaccine vial safety check', ar: 'فصيلة دم مستقبل نقل فحص سلامة قارورة لقاح' },
      { en: 'Correct — expiry appearance opened-vial window check before drawing', ar: 'صحيح — انتهاء مظهر نافذة قارورة مفتوحة فحص قبل سحب' },
      { en: 'label colour product identification expiry appearance contamination checks', ar: 'لون ملصق تعريف منتج فحوص انتهاء مظهر تلوث' },
      { en: 'manufacturer country traceability batch expiry appearance vial checks', ar: 'بلد مصنع تتبع دفعة فحوص انتهاء مظهر قارورة' },
    ],
  },
  'q-L03-032-12': {
    vignette: { en: 'Serious rare adverse event reporting post-marketing signal detection trials limits.', ar: 'إبلاغ حدث ضار خطير نادر كشف إشارة بعد تسويق حدود تجارب.' },
    optionRationales: [
      { en: 'legal protection secondary safety signal detection reporting purpose', ar: 'حماية قانونية ثانوية غرض إبلاغ كشف إشارة سلامة' },
      { en: 'punishment vaccinator reporting culture safety learning signal detection', ar: 'عقاب ملقح ثقافة إبلاغ تعلم سلامة كشف إشارة' },
      { en: 'Correct — reporting detects rare problems trials cannot find', ar: 'صحيح — إبلاغ يكشف مشاكل نادرة تجارب لا تجدها' },
      { en: 'clinic vaccination stopping signal assessment proportionate safety action', ar: 'إيقاف تلقيح عيادة تقييم إشارة فعل سلامة متناسب' },
    ],
  },
};
