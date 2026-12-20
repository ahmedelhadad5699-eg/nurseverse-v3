/**
 * Phase 120 question depth, batch 120 — quiz-NV-L03-009 (How Pathogens Cause Disease), quiz-NV-L03-010 (Bacterial Toxins and Their Effects on the Body), quiz-NV-L03-011 (Antimicrobial Agents), quiz-NV-L03-012 (Specimen Collection and Laboratory Identification of Pathogens), quiz-NV-L03-013 (The Chain of Infection and Breaking the Links), quiz-NV-L03-014 (Modes of Transmission of Infectious Disease).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH120_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L03-009 — How Pathogens Cause Disease
  'q-L03-009-01': {
    vignette: { en: 'Nasal swab positive but patient entirely well no inflammation.', ar: 'مسحة أنف إيجابية لكن مريض سليم تماماً دون التهاب.' },
    optionRationales: [
      { en: 'colonisation silent, fever suggests invasion inflammatory response instead', ar: 'استعمار صامت حمى تقترح غزواً استجابة التهابية بدلاً' },
      { en: 'Correct — presence without damage versus invasion with response', ar: 'صحيح — وجود دون ضرر مقابل غزو مع استجابة' },
      { en: 'infection can involve blood lung gut, not skin', ar: 'عدوى تشمل دماً رئة أمعاء لا جلداً فقط' },
      { en: 'distinction decides antibiotics versus precautions decolonisation management approach', ar: 'تمييز يقرر مضادات مقابل احتياطات إزالة استعمار إدارة' },
    ],
  },
  'q-L03-009-02': {
    vignette: { en: 'Well colonised patient shares bay vulnerable postoperative neighbours nearby.', ar: 'مريض مستعمر سليم يشارك عنبراً جيران جراحة ضعفاء قريبين.' },
    optionRationales: [
      { en: 'discharge not required; precautions manage transmission risk safely', ar: 'خروج غير لازم؛ احتياطات تدير خطر انتقال بأمان' },
      { en: 'colonisation does not confer immunity all infections whatsoever', ar: 'استعمار لا يمنح مناعة كل عدوى إطلاقاً أبداً' },
      { en: 'examination safe with hand hygiene appropriate contact precautions', ar: 'فحص آمن نظافة يد احتياطات تماس مناسبة صحيحة' },
      { en: 'Correct — silent reservoir sheds organism transmitting others unknowingly', ar: 'صحيح — مستودع صامت يطرح كائناً ينقل آخرين دون علم' },
    ],
  },
  'q-L03-009-03': {
    vignette: { en: 'Exposed contact monitored days before first symptoms appear eventually.', ar: 'مخالط معرض يراقب أياماً قبل ظهور أول أعراض أخيراً.' },
    optionRationales: [
      { en: 'Correct — exposure until first symptom defines incubation period', ar: 'صحيح — تعرض حتى أول عرض يعرف فترة حضانة' },
      { en: 'symptom recovery interval is illness course, not incubation', ar: 'فاصل عرض شفاء مسار مرض لا حضانة عدوى' },
      { en: 'surface survival persistence, not host incubation period timing', ar: 'بقاء سطح استمرارية لا توقيت حضانة مضيف مصاب' },
      { en: 'antibiotic onset unrelated exposure symptom interval definition here', ar: 'بدء مضاد لا يرتبط تعريف فاصل تعرض عرض' },
    ],
  },
  'q-L03-009-04': {
    vignette: { en: 'Profuse secretory diarrhoea organism remains bowel surface secreting toxin.', ar: 'إسهال إفرازي غزير كائن يبقى سطح أمعاء مفرزاً سماً.' },
    optionRationales: [
      { en: 'tuberculosis invades tissue macrophages causing granulomatous disease damage', ar: 'سل يغزو نسيج بلعميات مسبباً ضرر مرض حبيبي' },
      { en: 'Correct — cholera toxin drives secretion without tissue invasion', ar: 'صحيح — سم كوليرا يقود إفرازاً دون غزو نسيج' },
      { en: 'cellulitis spreading tissue invasion inflammation skin subcutaneous layers', ar: 'التهاب خلوي غزو نسيج منتشر التهاب جلد تحت جلد' },
      { en: 'bacteraemia organisms circulating blood, invasive infection state clearly', ar: 'تجرثم كائنات دائرة دم حالة عدوى غازية بوضوح' },
    ],
  },
  'q-L03-009-05': {
    vignette: { en: 'Adult immune hepatitis despite never recalling being ill childhood.', ar: 'بالغ منيع التهاب كبد رغم عدم تذكر مرض طفولة.' },
    optionRationales: [
      { en: 'Correct — contained infection without symptoms still develops immunity', ar: 'صحيح — عدوى محتواة دون أعراض تطور مناعة رغم' },
      { en: 'hiding symptoms is not definition subclinical infection state', ar: 'إخفاء أعراض ليس تعريف عدوى دون سريرية حالة' },
      { en: 'organism was present; host contained cleared it silently', ar: 'كائن كان موجوداً؛ مضيف احتواه أزاله صامتاً تماماً' },
      { en: 'subclinical infections usually mild, certainly not always fatal', ar: 'عدوى دون سريرية خفيفة عادة ليست قاتلة دائماً' },
    ],
  },
  'q-L03-009-06': {
    vignette: { en: 'MRSA nasal swab positive no fever redness normal counts.', ar: 'مسحة أنف MRSA إيجابية لا حمى احمرار تعداد طبيعي.' },
    optionRationales: [
      { en: 'ignoring result risks transmission vulnerable neighbouring patients ward', ar: 'تجاهل نتيجة يخاطر انتقال مرضى جيران ضعفاء عنبر' },
      { en: 'intravenous antibiotic treats infection, colonisation needs no vancomycin', ar: 'مضاد وريدي يعالج عدوى استعمار لا يحتاج فانكوميسين' },
      { en: 'Correct — decolonisation contact precautions, no antibiotics colonisation alone', ar: 'صحيح — إزالة استعمار احتياطات تماس لا مضادات استعمار' },
      { en: 'discharge without informing spreads risk receiving teams settings', ar: 'خروج دون إبلاغ ينشر خطر فرق أماكن مستقبلة' },
    ],
  },
  'q-L03-009-07': {
    vignette: { en: 'Skin colonisation threatens bloodstream through device low neutrophils patient.', ar: 'استعمار جلد يهدد مجرى دم جهاز نقص عدلات مريض.' },
    optionRationales: [
      { en: 'mild hypertension intact defences, low invasive progression risk', ar: 'ارتفاع ضغط خفيف دفاعات سليمة خطر تقدم غازي منخفض' },
      { en: 'healthy teenager intact skin barriers resist invasive progression', ar: 'مراهق سليم حواجز جلد سليمة تقاوم تقدماً غازياً' },
      { en: 'Correct — neutropenia plus central line direct bloodstream route', ar: 'صحيح — نقص عدلات خط مركزي طريق مجرى دم مباشر' },
      { en: 'sprained wrist no device immune defect progression pathway', ar: 'التواء معصم لا جهاز عيب مناعة طريق تقدم' },
    ],
  },
  'q-L03-009-08': {
    vignette: { en: 'Older patient newly confused breathing faster, temperature normal.', ar: 'مريض مسن مرتبك جديداً يتنفس أسرع حرارة طبيعية تماماً.' },
    optionRationales: [
      { en: 'platelet rise not earliest sepsis sign older adults', ar: 'ارتفاع صفائح ليس علامة إنتان مبكرة مسنين عادة' },
      { en: 'older patients may mount no fever sepsis presentation', ar: 'مسنون قد لا يظهرون حمى عرض إنتان أبداً' },
      { en: 'Correct — new confusion rising respiratory rate early sepsis clues', ar: 'صحيح — ارتباك جديد معدل تنفس مرتفع دلائل إنتان مبكرة' },
      { en: 'localised itching points skin allergy, not systemic sepsis', ar: 'حكة موضعية تشير حساسية جلد لا إنتان جهازي' },
    ],
  },
  'q-L03-009-09': {
    vignette: { en: 'Chickenpox exposed patient admitted before rash has appeared yet.', ar: 'مريض معرض جدري ماء يدخل قبل ظهور طفح بعد.' },
    optionRationales: [
      { en: 'Correct — infectious before rash, isolate immediately on exposure', ar: 'صحيح — معد قبل طفح اعزل فوراً عند تعرض' },
      { en: 'waiting rash misses pre-rash infectious period transmission risk', ar: 'انتظار طفح يفوت فترة عدوى قبل طفح انتقال' },
      { en: 'fever absence does not exclude infectious varicella incubation', ar: 'غياب حمى لا يستبعد حضانة حماق معدية أبداً' },
      { en: 'isolation after incubation far too late prevent spread', ar: 'عزل بعد حضانة متأخر جداً منع انتشار عدوى' },
    ],
  },
  'q-L03-009-10': {
    vignette: { en: 'Septic patient cultures taken promptly alongside first antibiotics given.', ar: 'مريض إنتان مزارع تؤخذ فوراً جانب أول مضادات معطاة.' },
    optionRationales: [
      { en: 'later cultures still useful if patient deteriorates clinically', ar: 'مزارع لاحقة مفيدة إذا تدهور مريض سريرياً لاحقاً' },
      { en: 'culture identifies organism; drugs fluids treat infection itself', ar: 'مزرعة تعرف كائناً؛ أدوية سوائل تعالج عدوى نفسها' },
      { en: 'targeting reduces resistance pressure, cannot prevent all immediately', ar: 'استهداف يقلل ضغط مقاومة لا يمنع كلها فوراً' },
      { en: 'Correct — identification allows narrowing targeting therapy improving outcomes', ar: 'صحيح — تعريف يسمح تضييق استهداف علاج تحسين نتائج' },
    ],
  },
  'q-L03-009-11': {
    vignette: { en: 'Infection balance weighs organism virulence against host defence factors.', ar: 'توازن عدوى يزن ضراوة كائن ضد عوامل دفاع مضيف.' },
    optionRationales: [
      { en: 'capsule organism virulence factor, not host side balance', ar: 'كبسولة عامل ضراوة كائن لا جانب مضيف توازن' },
      { en: 'Correct — malnutrition immunosuppression weaken host defence side balance', ar: 'صحيح — سوء تغذية كبت مناعة يضعفان جانب دفاع مضيف' },
      { en: 'toxin produced organism property, not host defence factor', ar: 'سم منتج خاصية كائن لا عامل دفاع مضيف' },
      { en: 'generation time organism growth property, not host factor', ar: 'زمن جيل خاصية نمو كائن لا عامل مضيف' },
    ],
  },
  'q-L03-009-12': {
    vignette: { en: 'Recovered typhoid patient sheds organism months after clinical recovery.', ar: 'مريض تيفوئيد متعاف يطرح كائناً شهوراً بعد شفاء سريري.' },
    optionRationales: [
      { en: 'carrier state clinical shedding, not contaminated laboratory media', ar: 'حالة حامل طرح سريري لا أوساط مخبر ملوثة' },
      { en: 'immunity without infection describes vaccination, not carrier shedding', ar: 'مناعة دون عدوى تصف تلقيحاً لا طرح حامل' },
      { en: 'colonised device differs person shedding after recovery months', ar: 'جهاز مستعمر يختلف شخصاً يطرح بعد شفاء شهوراً' },
      { en: 'Correct — prolonged shedding after recovery defines carrier state', ar: 'صحيح — طرح مطول بعد شفاء يعرف حالة حامل' },
    ],
  },
  // quiz-NV-L03-010 — Bacterial Toxins and Their Effects on the Body
  'q-L03-010-01': {
    vignette: { en: 'Gram-negative sepsis shock driven lipopolysaccharide released dying bacteria cells.', ar: 'صدمة إنتان سالب يقودها عديد سكاريد دهني مطلق بكتيريا ميتة.' },
    optionRationales: [
      { en: 'Correct — endotoxin lipopolysaccharide gram-negative outer membrane component structure', ar: 'صحيح — سم داخلي عديد سكاريد دهني غشاء سالب خارجي' },
      { en: 'gram-positive wall lacks outer membrane endotoxin source structure', ar: 'جدار موجب يفتقر غشاء خارجياً مصدر سم داخلي' },
      { en: 'capsule immune evasion structure, not endotoxin source itself', ar: 'كبسولة بنية هروب مناعة لا مصدر سم داخلي' },
      { en: 'flagellum motility structure, not lipopolysaccharide endotoxin reservoir source', ar: 'سوط بنية حركة لا مستودع سم داخلي دهني' },
    ],
  },
  'q-L03-010-02': {
    vignette: { en: 'Gram-negative bacteria killed antibiotics transiently worsen inflammatory shock response.', ar: 'بكتيريا سالبة مقتولة مضادات تفاقم عابراً استجابة صدمة التهابية.' },
    optionRationales: [
      { en: 'sporulation gram-positive survival process, not endotoxin release mechanism', ar: 'تبوغ عملية بقاء موجبة لا آلية إطلاق سم' },
      { en: 'endotoxin structural, not actively secreted living bacteria product', ar: 'سم داخلي بنيوي لا منتج مفرز نشطاً بكتيريا حية' },
      { en: 'release follows wall breakdown regardless antibiotic presence absence', ar: 'إطلاق يتبع انهيار جدار بغض مضاد وجود غياب' },
      { en: 'Correct — cell death division frees structural endotoxin wall', ar: 'صحيح — موت انقسام خلية يحرر سم جدار بنيوي' },
    ],
  },
  'q-L03-010-03': {
    vignette: { en: 'Descending flaccid paralysis after home-canned food exposure illness.', ar: 'شلل رخو نازل بعد تعرض طعام معلب منزلي مرض.' },
    optionRationales: [
      { en: 'tetanospasmin blocks inhibition causing rigidity spasms, opposite paralysis', ar: 'سم كزاز يحجب تثبيطاً مسبباً تيبس تشنجات عكس شلل' },
      { en: 'Correct — botulinum blocks acetylcholine release neuromuscular junction muscles', ar: 'صحيح — بوتولينوم يحجب إطلاق أسيتيل كولين وصل عضلي عصبي' },
      { en: 'cholera toxin drives intestinal secretion, not flaccid paralysis', ar: 'سم كوليرا يقود إفراز أمعاء لا شلل رخو' },
      { en: 'diphtheria toxin damages heart nerves, not junction blockade', ar: 'سم خناق يضر قلب أعصاب لا حجب وصل' },
    ],
  },
  'q-L03-010-04': {
    vignette: { en: 'Picnic vomiting few hours eating, nobody develops fever afterwards.', ar: 'قيء نزهة ساعات قليلة أكل لا أحد حمى بعدها.' },
    optionRationales: [
      { en: 'staphylococcal toxin bacterial product, not viral infection cause', ar: 'سم عنقودي منتج بكتيري لا سبب عدوى فيروسية' },
      { en: 'symptoms too rapid bacterial multiplication stomach days explanation', ar: 'أعراض سريعة جداً تفسير تكاثر بكتيريا معدة أياماً' },
      { en: 'preformed toxin acts directly, not delayed immune reaction', ar: 'سم مشكل مسبقاً يعمل مباشرة لا تفاعل مناعة متأخر' },
      { en: 'Correct — toxin preformed food, infection unnecessary vomiting illness', ar: 'صحيح — سم مشكل طعام عدوى غير لازمة مرض قيء' },
    ],
  },
  'q-L03-010-05': {
    vignette: { en: 'Fever sunburn rash hypotension multi-organ dysfunction retained tampon patient.', ar: 'حمى طفح حرق شمس هبوط ضغط خلل أعضاء سدادة محتجزة.' },
    optionRationales: [
      { en: 'Correct — superantigen toxic shock fever rash shock organ involvement', ar: 'صحيح — صدمة سمية مستضد فائق حمى طفح صدمة أعضاء' },
      { en: 'localised itching alone lacks shock systemic toxin features', ar: 'حكة موضعية وحدها تفتقر صدمة سمات سم جهازي' },
      { en: 'toxic shock abrupt, not slow two-week onset course', ar: 'صدمة سمية مفاجئة لا بدء بطيء أسبوعين مسار' },
      { en: 'isolated joint pain lacks rash hypotension organ dysfunction', ar: 'ألم مفصل منعزل يفتقر طفح هبوط خلل أعضاء' },
    ],
  },
  'q-L03-010-06': {
    vignette: { en: 'Tetanus vaccine contains inactivated toxin stimulating protective antibody production.', ar: 'لقاح كزاز يحتوي سماً معطلاً يحفز إنتاج ضد واقي.' },
    optionRationales: [
      { en: 'toxoid antigen preparation, not antibiotic given vaccine form', ar: 'ذيفان تحضير مستضد لا مضاد يعطى شكل لقاح' },
      { en: 'live weakened bacterium describes live attenuated bacterial vaccine', ar: 'بكتيريا حية ضعيفة تصف لقاح بكتيري حي موهن' },
      { en: 'killed whole virus different vaccine platform entirely here', ar: 'فيروس كامل مقتول منصة لقاح مختلفة تماماً هنا' },
      { en: 'Correct — chemically inactivated toxin retains antibody-producing shape safely', ar: 'صحيح — سم معطل كيميائياً يحتفظ شكل منتج ضد بأمان' },
    ],
  },
  'q-L03-010-07': {
    vignette: { en: 'Rice-water stools litres lost rapid hypovolaemic shock develops.', ar: 'براز ماء أرز لترات مفقودة صدمة نقص حجم سريعة.' },
    optionRationales: [
      { en: 'tetanus rigidity spasms, not secretory rice-water diarrhoea illness', ar: 'كزاز تيبس تشنجات لا مرض إسهال إفرازي أرز' },
      { en: 'diphtheria throat membrane toxin heart nerve damage pattern', ar: 'خناق غشاء حلق سم ضرر قلب أعصاب نمط' },
      { en: 'Correct — cholera toxin massive intestinal chloride water secretion', ar: 'صحيح — سم كوليرا إفراز أمعاء كلوريد ماء ضخم' },
      { en: 'staphylococcal food poisoning vomiting short, not massive diarrhoea', ar: 'تسمم عنقودي قيء قصير لا إسهال ضخم صدمة' },
    ],
  },
  'q-L03-010-08': {
    vignette: { en: 'Gram-negative sepsis transiently worsens after first antibiotic dose given.', ar: 'إنتان سالب يتفاقم عابراً بعد أول جرعة مضاد معطاة.' },
    optionRationales: [
      { en: 'gram reaction wall structure unchanged antibiotic killing bacteria cells', ar: 'تفاعل غرام بنية جدار ثابت قتل مضاد بكتيريا' },
      { en: 'worsening explained endotoxin release, not direct cardiac toxicity', ar: 'تفاقم يفسر إطلاق سم لا سمية قلب مباشرة' },
      { en: 'Correct — dying cells release endotoxin triggering inflammation shock', ar: 'صحيح — خلايا ميتة تطلق سماً محفزاً التهاب صدمة' },
      { en: 'shock lowers blood pressure, antibiotics not raising it', ar: 'صدمة تخفض ضغط دم مضادات لا ترفعه هنا' },
    ],
  },
  'q-L03-010-09': {
    vignette: { en: 'Deep wound rigidity sardonic grin spasms threaten airway patency.', ar: 'جرح عميق تيبس ابتسامة ساخرة تشنجات تهدد مجرى هواء.' },
    optionRationales: [
      { en: 'oral analgesic discharge ignores airway spasm tetanus emergency', ar: 'مسكن فموي خروج يتجاهل تشنج هواء طارئ كزاز' },
      { en: 'Correct — protect airway control spasms antitoxin antibiotics ordered', ar: 'صحيح — احم هواء سيطر تشنجات مضاد سم مضادات موصوفة' },
      { en: 'warm compress jaw cannot treat systemic tetanus toxin', ar: 'كمادة دافئة فك لا تعالج سم كزاز جهازي' },
      { en: 'oral fluids mobility provoke spasms risk aspiration airway', ar: 'سوائل فم حركة تستفز تشنجات خطر شفط هواء' },
    ],
  },
  'q-L03-010-10': {
    vignette: { en: 'Throat infection improves then arrhythmia nerve paralysis weeks later.', ar: 'عدوى حلق تتحسن ثم اضطراب نظم شلل أعصاب أسابيع لاحقاً.' },
    optionRationales: [
      { en: 'cholera toxin gut secretion, not delayed heart nerve', ar: 'سم كوليرا إفراز أمعاء لا قلب أعصاب متأخر' },
      { en: 'Correct — diphtheria toxin circulates damaging myocardium nerves delayed', ar: 'صحيح — سم خناق يدور يضر عضلة قلب أعصاب متأخراً' },
      { en: 'botulinum junction paralysis acute, not delayed myocarditis pattern', ar: 'بوتولينوم شلل وصل حاد لا نمط التهاب عضلة متأخر' },
      { en: 'toxic shock superantigen acute shock rash, not delayed', ar: 'صدمة سمية مستضد فائق صدمة طفح حاد لا متأخر' },
    ],
  },
  'q-L03-010-11': {
    vignette: { en: 'Protein toxin secreted living bacteria destroyed heat chemical treatment.', ar: 'سم بروتيني مفرز بكتيريا حية يدمره حرارة علاج كيميائي.' },
    optionRationales: [
      { en: 'heat-stable autoclave survival describes endotoxin, not exotoxin proteins', ar: 'بقاء حرارة تعقيم يصف سماً داخلياً لا خارجياً بروتينياً' },
      { en: 'lipopolysaccharide death release endotoxin definition, opposite exotoxin secretion', ar: 'عديد دهني إطلاق موت تعريف داخلي عكس إفراز خارجي' },
      { en: 'Correct — exotoxins secreted proteins usually heat labile living bacteria', ar: 'صحيح — سموم خارجية بروتينات مفرزة حساسة حرارة بكتيريا حية' },
      { en: 'gram-positive bacteria produce many classic exotoxins as well', ar: 'بكتيريا موجبة تنتج سموم خارجية كلاسيكية كثيرة أيضاً' },
    ],
  },
  'q-L03-010-12': {
    vignette: { en: 'Family vomiting six hours rice left overnight unrefrigerated kitchen.', ar: 'عائلة قيء ست ساعات أرز متروك ليلاً مطبخ غير مبرد.' },
    optionRationales: [
      { en: 'Correct — replace fluids seek dehydration signs usually short illness', ar: 'صحيح — عوض سوائل اطلب علامات جفاف مرض قصير عادة' },
      { en: 'preformed toxin illness antibiotics whole family unnecessary harmful', ar: 'مرض سم مشكل مضادات عائلة كلها غير لازمة ضارة' },
      { en: 'antidiarrhoeal does not remove toxin vomiting fluid losses', ar: 'مضاد إسهال لا يزيل سم قيء خسائر سوائل' },
      { en: 'reheating may not destroy preformed heat-stable toxin food', ar: 'إعادة تسخين قد لا تدمر سماً مشكلاً ثابت حرارة' },
    ],
  },
  // quiz-NV-L03-011 — Antimicrobial Agents
  'q-L03-011-01': {
    vignette: { en: 'Beta-lactam treated bacteria lyse osmotic pressure weakened cell wall.', ar: 'بكتيريا معالجة بيتا لاكتام تنحل ضغط أسموزي جدار ضعيف.' },
    optionRationales: [
      { en: 'DNA gyrase fluoroquinolone target, not beta-lactam wall action', ar: 'جيراز DNA هدف فلوروكينولون لا فعل بيتا جدار' },
      { en: 'ribosome protein synthesis target aminoglycosides macrolides other classes', ar: 'ريبوسوم تصنيع بروتين هدف أمينوغليكوزيد ماكروليد أصناف أخرى' },
      { en: 'Correct — blocks peptidoglycan cross-linking enzymes weakening bacterial wall', ar: 'صحيح — يحجب إنزيمات ربط ببتيدوغليكان مضعفاً جدار بكتيريا' },
      { en: 'capsule immune shield, beta-lactams attack wall synthesis machinery', ar: 'كبسولة درع مناعة بيتا لاكتام تهاجم آلات تصنيع جدار' },
    ],
  },
  'q-L03-011-02': {
    vignette: { en: 'Antibiotic causes ribosome misreading genetic code protein synthesis stops.', ar: 'مضاد يسبب قراءة ريبوسوم خاطئة شيفرة وراثية تصنيع بروتين يتوقف.' },
    optionRationales: [
      { en: 'sulfonamides block folate synthesis, not ribosome binding action', ar: 'سلفوناميدات تحجب تصنيع فولات لا ارتباط ريبوسوم فعلاً' },
      { en: 'beta-lactams wall cross-linking, not ribosomal protein synthesis inhibition', ar: 'بيتا لاكتام ربط جدار لا تثبيط تصنيع بروتين ريبوسومي' },
      { en: 'fluoroquinolones DNA enzymes, not ribosome protein synthesis target', ar: 'فلوروكينولون إنزيمات DNA لا هدف تصنيع بروتين ريبوسوم' },
      { en: 'Correct — aminoglycosides bind ribosomal subunit causing code misreading', ar: 'صحيح — أمينوغليكوزيد ترتبط وحدة ريبوسوم مسببة قراءة شيفرة خاطئة' },
    ],
  },
  'q-L03-011-03': {
    vignette: { en: 'Valve vegetation bacteria shielded phagocytes poor host defence penetration.', ar: 'بكتيريا نابتة صمام محمية بلعميات اختراق دفاع مضيف ضعيف.' },
    optionRationales: [
      { en: 'endocarditis bacterial vegetations classic, not always viral disease', ar: 'التهاب شغاف نابتات بكتيرية كلاسيكية لا مرض فيروسي دائماً' },
      { en: 'bacteriostatic drugs reach blood; killing needed valve vegetation', ar: 'أدوية مثبطة تصل دماً؛ قتل لازم نابتة صمام' },
      { en: 'Correct — defences reach vegetation poorly drug must kill', ar: 'صحيح — دفاعات تصل نابتة ضعيفاً دواء يجب يقتل' },
      { en: 'valve tissue limited supply vegetation avascular, statement absolute wrong', ar: 'نسيج صمام إمداد محدود نابتة لا وعائية عبارة مطلقة خطأ' },
    ],
  },
  'q-L03-011-04': {
    vignette: { en: 'Aminoglycoside schedule uses high peak then drug-free interval recovery.', ar: 'جدول أمينوغليكوزيد يستعمل ذروة عالية ثم فاصل خال دواء تعاف.' },
    optionRationales: [
      { en: 'frequent dosing not destroy drug; toxicity accumulation concern', ar: 'جرعات متكررة لا تدمر دواء؛ قلق تراكم سمية' },
      { en: 'Correct — concentration-dependent killing favours high peak concentration exposure', ar: 'صحيح — قتل معتمد تركيز يفضل تعرض ذروة تركيز عالية' },
      { en: 'timing day night irrelevant concentration peak killing principle', ar: 'توقيت نهار ليل غير مهم مبدأ قتل ذروة' },
      { en: 'resistance concern secondary; peak killing toxicity interval rationale', ar: 'قلق مقاومة ثانوي؛ مبرر قتل ذروة فاصل سمية' },
    ],
  },
  'q-L03-011-05': {
    vignette: { en: 'MRSA keeps building wall despite beta-lactam antibiotic exposure treatment.', ar: 'MRSA تستمر بناء جدار رغم تعرض علاج مضاد بيتا لاكتام.' },
    optionRationales: [
      { en: 'capsule evades phagocytes, not beta-lactam binding resistance mechanism', ar: 'كبسولة تهرب بلعميات لا آلية مقاومة ارتباط بيتا' },
      { en: 'Correct — altered penicillin-binding protein mecA evades beta-lactam attachment', ar: 'صحيح — بروتين رابط بنسلين متغير mecA يهرب ارتباط بيتا' },
      { en: 'MRSA retains wall; altered target protein confers resistance', ar: 'MRSA تحتفظ جدار؛ بروتين هدف متغير يمنح مقاومة' },
      { en: 'oxygen use unrelated beta-lactam target alteration resistance mechanism', ar: 'استعمال أكسجين لا يرتبط آلية مقاومة تغير هدف' },
    ],
  },
  'q-L03-011-06': {
    vignette: { en: 'Childhood penicillin rash history before cephalosporin dose due now.', ar: 'تاريخ طفح بنسلين طفولة قبل جرعة سيفالوسبورين مستحقة الآن.' },
    optionRationales: [
      { en: 'giving without clarifying reaction risks serious allergy harm', ar: 'إعطاء دون توضيح تفاعل يخاطر ضرر حساسية خطيرة' },
      { en: 'Correct — clarify exact reaction confirm prescriber before administration', ar: 'صحيح — وضح تفاعلاً دقيقاً أكد واصفاً قبل إعطاء دواء' },
      { en: 'benign rash differs anaphylaxis; blanket refusal may harm', ar: 'طفح حميد يختلف تأقاً؛ رفض شامل قد يضر' },
      { en: 'double dose test dangerous never assess allergy tolerance', ar: 'جرعة مضاعفة اختبار خطيرة لا تقيم تحمل حساسية أبداً' },
    ],
  },
  'q-L03-011-07': {
    vignette: { en: 'Vancomycin therapy creatinine rising infusion flushing observed nursing monitoring.', ar: 'علاج فانكوميسين كرياتينين مرتفع احمرار تسريب ملاحظ مراقبة تمريض.' },
    optionRationales: [
      { en: 'platelets alone miss nephrotoxicity drug exposure monitoring needs', ar: 'صفائح وحدها تفوت سمية كلى احتياجات مراقبة تعرض' },
      { en: 'glucose alone irrelevant vancomycin renal clearance toxicity monitoring', ar: 'غلوكوز وحده غير مهم تصفية كلى سمية فانكوميسين' },
      { en: 'daily chest imaging does not monitor drug toxicity', ar: 'تصوير صدر يومي لا يراقب سمية دواء فانكوميسين' },
      { en: 'Correct — renal function drug levels guide safe vancomycin dosing', ar: 'صحيح — وظيفة كلى مستويات دواء توجه جرعة فانكوميسين آمنة' },
    ],
  },
  'q-L03-011-08': {
    vignette: { en: 'Beta-lactam dose missed level falls below inhibitory concentration interval.', ar: 'جرعة بيتا لاكتام فائتة مستوى ينخفض دون تركيز مثبط فاصل.' },
    optionRationales: [
      { en: 'Correct — time above inhibitory concentration drives beta-lactam killing', ar: 'صحيح — زمن فوق تركيز مثبط يقود قتل بيتا لاكتام' },
      { en: 'beta-lactams have half-lives; levels fall between doses', ar: 'بيتا لاكتام لها أنصاف عمر؛ مستويات تنخفض جرعات' },
      { en: 'missed dose risks regrowth resistance, not drug toxicity', ar: 'جرعة فائتة تخاطر إعادة نمو مقاومة لا سمية' },
      { en: 'irregular dosing allows regrowth selects resistant organisms clinically', ar: 'جرعات غير منتظمة تسمح إعادة نمو تنتقي كائنات مقاومة' },
    ],
  },
  'q-L03-011-09': {
    vignette: { en: 'Improving patient eating absorbing suitable oral antibiotic option available.', ar: 'مريض متحسن يأكل يمتص خيار مضاد فموي مناسب متاح.' },
    optionRationales: [
      { en: 'oral switch reduces line infection stay when appropriate', ar: 'تبديل فموي يقلل عدوى خط إقامة عندما مناسب' },
      { en: 'fever dip alone insufficient absorption clinical improvement criteria', ar: 'انخفاض حمى وحده غير كاف معايير امتصاص تحسن' },
      { en: 'switch can occur inpatient before discharge planning safely', ar: 'تبديل يحدث داخل مستشفى قبل تخطيط خروج بأمان' },
      { en: 'Correct — improving absorbing suitable oral option enables switch', ar: 'صحيح — تحسن امتصاص خيار فموي مناسب يمكن تبديلاً' },
    ],
  },
  'q-L03-011-10': {
    vignette: { en: 'Unstable sepsis broad cover cultures pending organism unknown yet.', ar: 'إنتان غير مستقر تغطية واسعة مزارع معلقة كائن مجهول بعد.' },
    optionRationales: [
      { en: 'Correct — broad pending cultures then narrow organism known', ar: 'صحيح — واسع مزارع معلقة ثم ضيق كائن معروف' },
      { en: 'broad drugs more flora harm resistance than narrow', ar: 'أدوية واسعة ضرر فلورا مقاومة أكثر من ضيقة' },
      { en: 'broad exposure strongly selects resistant organisms gut flora', ar: 'تعرض واسع ينتقي بقوة كائنات مقاومة فلورا أمعاء' },
      { en: 'viral illness no antibiotic indication broad narrow either', ar: 'مرض فيروسي لا استطباب مضاد واسع ضيق أياً' },
    ],
  },
  'q-L03-011-11': {
    vignette: { en: 'Severe watery diarrhoea antibiotics possible difficile toxin colitis developing.', ar: 'إسهال مائي شديد مضادات التهاب قولون سم صعبة محتمل متطور.' },
    optionRationales: [
      { en: 'Correct — avoid loperamide toxin retention toxic megacolon risk', ar: 'صحيح — تجنب لوبيراميد احتجاز سم خطر تضخم قولون سمي' },
      { en: 'oral rehydration replaces losses, essential supportive diarrhoea care', ar: 'إماهة فموية تعوض خسائر رعاية إسهال داعمة أساسية' },
      { en: 'paracetamol fever symptom relief, not bowel slowing danger', ar: 'باراسيتامول تخفيف عرض حمى لا خطر إبطاء أمعاء' },
      { en: 'probiotic caution immunocompromised, not main avoided drug here', ar: 'حذر بروبيوتيك منقوص مناعة لا دواء متجنب رئيسي' },
    ],
  },
  'q-L03-011-12': {
    vignette: { en: 'Tuberculosis large bacterial population treatment uses several drugs months.', ar: 'سل مجتمع بكتيري كبير علاج يستعمل أدوية عدة شهوراً طويلة.' },
    optionRationales: [
      { en: 'cost not rationale combination preventing resistance mutant selection', ar: 'تكلفة ليست مبرر تركيبة منع انتقاء طفرة مقاومة' },
      { en: 'drugs absorbed; resistance mutants drive combination therapy need', ar: 'أدوية تمتص؛ طفرات مقاومة تقود حاجة علاج مركب' },
      { en: 'Correct — mutants resistant single drug selected unless combination covers', ar: 'صحيح — طفرات مقاومة دواء مفرد تنتقى ما لم تركيبة' },
      { en: 'one organism tuberculosis; multiple drugs target resistance prevention', ar: 'كائن واحد سل؛ أدوية متعددة تستهدف منع مقاومة' },
    ],
  },
  // quiz-NV-L03-012 — Specimen Collection and Laboratory Identification of Pathogens
  'q-L03-012-01': {
    vignette: { en: 'Pneumonia sputum pot contains mostly saliva oral secretions sample.', ar: 'وعاء بلغم التهاب رئة يحتوي لعاب إفرازات فم عينة أساساً.' },
    optionRationales: [
      { en: 'deep sample still needs prompt transport laboratory processing', ar: 'عينة عميقة تحتاج نقلاً فورياً معالجة مخبر رغم' },
      { en: 'labelling ease irrelevant specimen representing infection site quality', ar: 'سهولة وسم غير مهمة جودة عينة تمثل موقع' },
      { en: 'saliva problem oral flora, not excess white cells', ar: 'مشكلة لعاب فلورا فم لا كريات بيضاء زائدة' },
      { en: 'Correct — deep cough represents lower respiratory tract infection site', ar: 'صحيح — سعال عميق يمثل موقع عدوى تنفس سفلي' },
    ],
  },
  'q-L03-012-02': {
    vignette: { en: 'Catheterised patient urine culture needed suspected urinary infection symptoms.', ar: 'مريض قسطرة مزرعة بول لازمة أعراض عدوى بولية مشتبهة.' },
    optionRationales: [
      { en: 'bag urine sat grown organisms not bladder representative', ar: 'بول كيس بقي نمت كائنات لا يمثل مثانة' },
      { en: 'Correct — disinfect sampling port collect urine aseptically there', ar: 'صحيح — طهر منفذ عينة اجمع بولاً معقماً هناك' },
      { en: 'prolonged clamping unnecessary harmful retention infection risk practice', ar: 'إغلاق مطول غير لازم احتباس ضار خطر عدوى' },
      { en: 'tubing urine stagnant colonised, port designed sampling safely', ar: 'بول أنبوب راكد مستعمر منفذ مصمم عينة بأمان' },
    ],
  },
  'q-L03-012-03': {
    vignette: { en: 'Suspected sepsis blood cultures before antibiotics adequate volume bottles.', ar: 'اشتباه إنتان مزارع دم قبل مضادات حجم قوارير كاف.' },
    optionRationales: [
      { en: 'one bottle low volume detection contamination interpretation poor', ar: 'قارورة واحدة حجم منخفض كشف تفسير تلوث ضعيف' },
      { en: 'line-only set risks colonisation false positive result interpretation', ar: 'مجموعة خط فقط تخاطر استعمار نتيجة إيجابية كاذبة تفسير' },
      { en: 'same-site sets cannot distinguish contamination separate sites help', ar: 'مجموعات موقع واحد لا تميز تلوثاً مواقع منفصلة تساعد' },
      { en: 'Correct — at least two sets separate sites improve detection', ar: 'صحيح — مجموعتان على الأقل مواقع منفصلة تحسنان كشفاً' },
    ],
  },
  'q-L03-012-04': {
    vignette: { en: 'Meningitis cerebrospinal fluid hand-carried laboratory immediately kept warm.', ar: 'سائل دماغي شوكي سحايا يحمل يدوياً مخبر فوراً دافئاً.' },
    optionRationales: [
      { en: 'fragile organisms dying main issue, not white cells', ar: 'كائنات هشة تموت قضية رئيسية لا كريات بيضاء' },
      { en: 'warmth preserves fastidious organisms, unrelated labelling ease task', ar: 'دفء يحفظ كائنات صعبة لا يرتبط سهولة وسم' },
      { en: 'Correct — meningococci pneumococci die quickly delay cold exposure', ar: 'صحيح — مكورات سحائية رئوية تموت بسرعة تأخير تعرض برد' },
      { en: 'freezing kills fastidious bacteria culture becomes falsely sterile', ar: 'تجميد يقتل بكتيريا صعبة مزرعة تصبح معقمة كاذباً' },
    ],
  },
  'q-L03-012-05': {
    vignette: { en: 'Specimen pot label checked before sending laboratory for culture.', ar: 'ملصق وعاء عينة يفحص قبل إرسال مخبر لأجل مزرعة.' },
    optionRationales: [
      { en: 'room number alone unsafe patient identification specimen attribution', ar: 'رقم غرفة وحده تعريف مريض غير آمن نسبة عينة' },
      { en: 'diagnosis alone cannot identify patient specimen safely reliably', ar: 'تشخيص وحده لا يعرف عينة مريض بأمان موثوق' },
      { en: 'antibiotic information useful but not identifier label essentials', ar: 'معلومة مضاد مفيدة لكن ليست أساسيات ملصق تعريف' },
      { en: 'Correct — two identifiers site date time collector required', ar: 'صحيح — معرفان موقع تاريخ وقت جامع مطلوبة ملصق' },
    ],
  },
  'q-L03-012-06': {
    vignette: { en: 'Surface crust swab mixed flora deep wound still discharging.', ar: 'مسحة قشرة سطح فلورا مختلطة جرح عميق ما زال مفرزاً.' },
    optionRationales: [
      { en: 'Correct — cleaned deep tissue specimen identifies invading organism', ar: 'صحيح — عينة نسيج عميق منظف تعرف كائناً غازياً' },
      { en: 'broad treatment surface colonisers misleads therapy resistance harm', ar: 'علاج واسع مستعمرات سطح يضلل علاج ضرر مقاومة' },
      { en: 'repeating surface swab reproduces colonising flora misleading result', ar: 'تكرار مسحة سطح يعيد فلورا مستعمرة نتيجة مضللة' },
      { en: 'discharging deep wound needs assessment specimen proper management', ar: 'جرح عميق مفرز يحتاج تقييم عينة إدارة صحيحة' },
    ],
  },
  'q-L03-012-07': {
    vignette: { en: 'Unlabelled blood sample arrives laboratory identity cannot verified safely.', ar: 'عينة دم غير موسومة تصل مخبر هوية لا تتحقق بأمان.' },
    optionRationales: [
      { en: 'unlabelled does not automatically mean specimen contaminated microbiologically', ar: 'غير موسومة لا تعني تلقائياً عينة ملوثة ميكروبيولوجياً' },
      { en: 'Correct — result cannot safely attributed right patient identity', ar: 'صحيح — نتيجة لا تنسب بأمان هوية مريض صحيح' },
      { en: 'rejection safety identity rule, not laboratory time shortage', ar: 'رفض قاعدة سلامة هوية لا نقص وقت مخبر' },
      { en: 'label outside container does not affect culture medium', ar: 'ملصق خارج وعاء لا يؤثر وسط مزرعة داخلي' },
    ],
  },
  'q-L03-012-08': {
    vignette: { en: 'Positive blood culture Gram stain phoned hours before sensitivities.', ar: 'صبغة غرام مزرعة دم إيجابية تتصل ساعات قبل حساسية نهائية.' },
    optionRationales: [
      { en: 'convalescent titre retrospective weeks, not rapid therapy guidance', ar: 'عيار نقاهة استرجاعي أسابيع لا توجيه علاج سريع' },
      { en: 'final sensitivity panel arrives days after Gram stain', ar: 'لوحة حساسية نهائية تصل أياماً بعد صبغة غرام' },
      { en: 'Correct — Gram shape staining quickly narrows antibiotic adjustment', ar: 'صحيح — شكل صبغة غرام يضيق تعديل مضاد بسرعة' },
      { en: 'colony count later slower than positive culture Gram', ar: 'عدد مستعمرات لاحق أبطأ غرام مزرعة إيجابية سريعة' },
    ],
  },
  'q-L03-012-09': {
    vignette: { en: 'Routine blood culture drawn existing central line hub instead vein.', ar: 'مزرعة دم روتينية تسحب محور خط مركزي موجود بدل وريد.' },
    optionRationales: [
      { en: 'paired line cultures used suspected line infection specifically', ar: 'مزارع خط مزدوجة تستعمل اشتباه عدوى خط تحديداً' },
      { en: 'Correct — colonised line produces false positive culture result', ar: 'صحيح — خط مستعمر ينتج نتيجة مزرعة إيجابية كاذبة' },
      { en: 'pain not main reason peripheral sampling preferred practice', ar: 'ألم ليس سبباً رئيسياً تفضيل عينة طرفية ممارسة' },
      { en: 'blood does not clot immediately line sampling routinely', ar: 'دم لا يتجلط فوراً عينة خط روتينياً عادة' },
    ],
  },
  'q-L03-012-10': {
    vignette: { en: 'Specimen container leaking fluid inside transport bag ward corridor.', ar: 'وعاء عينة يسرب سائلاً داخل كيس نقل ممر جناح.' },
    optionRationales: [
      { en: 'Correct — secondary leak-proof bag inform laboratory handle safely', ar: 'صحيح — كيس ثانوي مانع تسرب أبلغ مخبر تعامل بأمان' },
      { en: 'paper bag wiping spreads contamination staff other samples', ar: 'كيس ورق مسح ينشر تلوثاً طاقم عينات أخرى' },
      { en: 'opening leaking container increases exposure contamination risk unnecessarily', ar: 'فتح وعاء مسرب يزيد تعرض خطر تلوث غير لازم' },
      { en: 'discarding silently loses specimen laboratory unaware repeat needed', ar: 'تخلص صامت يفقد عينة مخبر غير عالم تكرار لازم' },
    ],
  },
  'q-L03-012-11': {
    vignette: { en: 'Cultures collected after antibiotics started return negative suspected infection.', ar: 'مزارع جمعت بعد بدء مضادات تعود سلبية عدوى مشتبهة.' },
    optionRationales: [
      { en: 'Correct — yield falls collect before first dose possible', ar: 'صحيح — عائد ينخفض اجمع قبل أول جرعة ممكن' },
      { en: 'weakened bacteria less viable culture detection falls instead', ar: 'بكتيريا ضعيفة أقل حيوية كشف مزرعة ينخفض بدلاً' },
      { en: 'antibiotics reduce viable organisms culture yield clearly falls', ar: 'مضادات تقلل كائنات حية عائد مزرعة ينخفض بوضوح' },
      { en: 'bacterial cultures principally affected antibiotics circulating blood tissues', ar: 'مزارع بكتيرية تتأثر أساساً مضادات دائرة دم أنسجة' },
    ],
  },
  'q-L03-012-12': {
    vignette: { en: 'Phoned positive blood culture critical result received busy ward.', ar: 'نتيجة حرجة مزرعة دم إيجابية هاتفية تستلم جناح مشغول.' },
    optionRationales: [
      { en: 'end shift documentation delays urgent clinician treatment decisions', ar: 'توثيق نهاية وردية يؤخر قرارات علاج طبيب عاجلة' },
      { en: 'waiting written report delays sepsis therapy adjustment unnecessarily', ar: 'انتظار تقرير مكتوب يؤخر تعديل علاج إنتان غير لازم' },
      { en: 'Correct — write read back inform responsible clinician promptly', ar: 'صحيح — اكتب أعد قراءة أبلغ طبيب مسؤول فوراً' },
      { en: 'repeat culture before informing delays action critical result', ar: 'تكرار مزرعة قبل إبلاغ يؤخر فعل نتيجة حرجة' },
    ],
  },
  // quiz-NV-L03-013 — The Chain of Infection and Breaking the Links
  'q-L03-013-01': {
    vignette: { en: 'Chain diagram agent reservoir exit transmission entry susceptible host.', ar: 'رسم سلسلة عامل مستودع خروج انتقال دخول مضيف قابل.' },
    optionRationales: [
      { en: 'antibiotic class treatment choice, not transmission chain link', ar: 'صنف مضاد اختيار علاج لا حلقة سلسلة انتقال' },
      { en: 'Correct — portal exit one six infection chain links', ar: 'صحيح — بوابة خروج إحدى ست حلقات سلسلة عدوى' },
      { en: 'Gram stain laboratory description, not chain transmission link', ar: 'صبغة غرام وصف مخبر لا حلقة انتقال سلسلة' },
      { en: 'incubation timing process, not link chain infection framework', ar: 'توقيت حضانة عملية لا حلقة إطار سلسلة عدوى' },
    ],
  },
  'q-L03-013-02': {
    vignette: { en: 'Hand hygiene alone prevents many ward infections despite reservoirs present.', ar: 'نظافة يد وحدها تمنع عدوى جناح كثيرة رغم مستودعات موجودة.' },
    optionRationales: [
      { en: 'Correct — breaking any single link stops series chain', ar: 'صحيح — كسر أي حلقة واحدة يوقف سلسلة متسلسلة' },
      { en: 'all six unnecessary; one interruption blocks transmission pathway', ar: 'ست كلها غير لازمة؛ مقاطعة واحدة تحجب طريق انتقال' },
      { en: 'three not required; single broken link suffices prevention', ar: 'ثلاث غير مطلوبة؛ حلقة مكسورة واحدة تكفي وقاية' },
      { en: 'hand hygiene devices vaccination demonstrably break chain links', ar: 'نظافة يد أجهزة تلقيح تكسر حلقات سلسلة بوضوح' },
    ],
  },
  'q-L03-013-03': {
    vignette: { en: 'Catheter insertion aseptic technique protects broken body barrier point.', ar: 'تقنية معقمة إدخال قسطرة تحمي نقطة حاجز جسم مكسور.' },
    optionRationales: [
      { en: 'Correct — asepsis guards portal entry catheter insertion site', ar: 'صحيح — تعقيم يحرس بوابة دخول موقع إدخال قسطرة' },
      { en: 'covering cough controls portal exit respiratory secretions spread', ar: 'تغطية سعال تسيطر بوابة خروج انتشار إفرازات تنفس' },
      { en: 'vaccination strengthens susceptible host link, not entry portal', ar: 'تلقيح يقوي حلقة مضيف قابل لا بوابة دخول' },
      { en: 'floor cleaning reservoir transmission environment, not entry point', ar: 'تنظيف أرض مستودع انتقال بيئة لا نقطة دخول' },
    ],
  },
  'q-L03-013-04': {
    vignette: { en: 'Hands carry organisms patient patient equipment surfaces ward rounds.', ar: 'أيدي تحمل كائنات مريض مريض معدات أسطح جولات جناح.' },
    optionRationales: [
      { en: 'Correct — hand hygiene interrupts mode transmission between patients', ar: 'صحيح — نظافة يد تقاطع طريقة انتقال بين مرضى' },
      { en: 'exit secretions source; hands vehicle onward transmission route', ar: 'إفرازات خروج مصدر؛ أيدي وسيلة طريق انتقال لاحق' },
      { en: 'host susceptibility unchanged washing hands between patient contacts', ar: 'قابلية مضيف ثابتة غسل أيدي بين تماس مرضى' },
      { en: 'agent still exists reservoir; transmission interrupted hand hygiene', ar: 'عامل موجود مستودع؛ انتقال يقاطع نظافة يد فعالة' },
    ],
  },
  'q-L03-013-05': {
    vignette: { en: 'Difficile diarrhoea side room spores survive alcohol gel cleaning.', ar: 'إسهال صعبة غرفة جانبية أبواغ تنجو جل كحول تنظيف.' },
    optionRationales: [
      { en: 'window dilution does not remove resistant spores surfaces', ar: 'تخفيف نافذة لا يزيل أبواغ مقاومة أسطح ملوثة' },
      { en: 'alcohol ordinary cleaning fail spores difficile transmission control', ar: 'كحول تنظيف عادي يفشل أبواغ سيطرة انتقال صعبة' },
      { en: 'mask visitors irrelevant faecal spore contact transmission route', ar: 'قناع زوار غير مهم طريق انتقال تماس أبواغ برازية' },
      { en: 'Correct — soap water washing sporicidal cleaning remove kill spores', ar: 'صحيح — غسل صابون ماء تنظيف مبيد أبواغ يزيل يقتل' },
    ],
  },
  'q-L03-013-06': {
    vignette: { en: 'Staff influenza vaccination raises own resistance infection illness season.', ar: 'تلقيح إنفلونزا طاقم يرفع مقاومة ذاتية عدوى مرض موسم.' },
    optionRationales: [
      { en: 'gloves barrier transmission contact, not host resistance immunity', ar: 'قفازات حاجز انتقال تماس لا مقاومة مناعة مضيف' },
      { en: 'Correct — vaccination acts susceptible host strengthening immune resistance', ar: 'صحيح — تلقيح يعمل مضيف قابل تقوية مقاومة مناعية' },
      { en: 'bedpan disinfection reservoir equipment link, not host susceptibility', ar: 'تطهير مبولة حلقة مستودع معدات لا قابلية مضيف' },
      { en: 'wound covering exit entry barrier, not host immunity', ar: 'تغطية جرح حاجز خروج دخول لا مناعة مضيف' },
    ],
  },
  'q-L03-013-07': {
    vignette: { en: 'Daily catheter review removes unnecessary urinary device patient ward.', ar: 'مراجعة قسطرة يومية تزيل جهاز بولي غير لازم مريض جناح.' },
    optionRationales: [
      { en: 'review prompts removal; hand hygiene separate transmission intervention', ar: 'مراجعة تحفز إزالة؛ نظافة يد تدخل انتقال منفصل' },
      { en: 'removal restores barrier, does not sterilise bladder urine', ar: 'إزالة تستعيد حاجزاً لا تعقم بول مثانة مريض' },
      { en: 'Correct — device removal eliminates portal entry infection route', ar: 'صحيح — إزالة جهاز تلغي طريق عدوى بوابة دخول' },
      { en: 'catheter review no vaccine immune effect patient whatsoever', ar: 'مراجعة قسطرة لا أثر لقاح مناعي مريض إطلاقاً' },
    ],
  },
  'q-L03-013-08': {
    vignette: { en: 'Outbreak cases share device staff member ward location pattern.', ar: 'حالات تفش تشارك جهاز عضو طاقم نمط موقع جناح.' },
    optionRationales: [
      { en: 'genetic sequencing may help but framework identifies links', ar: 'تسلسل وراثي قد يساعد إطار يعرف حلقات انتقال' },
      { en: 'antibiotic choice treatment, chain identifies source route transmission', ar: 'اختيار مضاد علاج سلسلة تعرف مصدر طريق انتقال' },
      { en: 'blood group irrelevant common source outbreak investigation framework', ar: 'فصيلة دم غير مهمة إطار تحقيق تفش مصدر مشترك' },
      { en: 'Correct — common reservoir route transmission focus outbreak control', ar: 'صحيح — مستودع طريق انتقال مشترك تركيز سيطرة تفش' },
    ],
  },
  'q-L03-013-09': {
    vignette: { en: 'Droplet organism coughing patient bay neighbouring beds close proximity.', ar: 'كائن رذاذ مريض سعال عنبر أسرة مجاورة قرب شديد.' },
    optionRationales: [
      { en: 'gloves gown contact barrier misses respiratory droplet inhalation', ar: 'قفازات رداء حاجز تماس يفوت استنشاق رذاذ تنفسي' },
      { en: 'respirator negative pressure airborne nuclei, droplets heavier short-range', ar: 'كمامة ضغط سلبي نوى هوائية رذاذ أثقل قصير مدى' },
      { en: 'Correct — surgical mask hand hygiene spatial separation droplet precautions', ar: 'صحيح — قناع جراحي نظافة يد فصل مكاني احتياطات رذاذ' },
      { en: 'afebrile droplet patient still infectious coughing secretions spread', ar: 'مريض رذاذ بلا حمى معد إفرازات سعال منتشرة' },
    ],
  },
  'q-L03-013-10': {
    vignette: { en: 'Skin mucosa intact careful device care protects first barrier.', ar: 'جلد مخاطية سليمان عناية جهاز حذرة تحمي حاجز أول.' },
    optionRationales: [
      { en: 'alcohol wounds damages tissue barrier healing defence mechanisms', ar: 'كحول جروح يضر نسيج حاجز آليات دفاع شفاء' },
      { en: 'prophylactic antibiotics every procedure resistance flora harm unnecessary', ar: 'مضادات وقائية كل إجراء مقاومة ضرر فلورا غير لازم' },
      { en: 'visitor restriction transmission reduction, not direct barrier protection', ar: 'تقييد زوار تقليل انتقال لا حماية حاجز مباشرة' },
      { en: 'Correct — clean dry intact skin careful device care barrier', ar: 'صحيح — جلد نظيف جاف سليم عناية جهاز حاجز' },
    ],
  },
  'q-L03-013-11': {
    vignette: { en: 'Same organism contact ward device bloodstream different clinical settings.', ar: 'كائن نفسه تماس جناح جهاز مجرى دم أماكن سريرية مختلفة.' },
    optionRationales: [
      { en: 'organisms often multiple routes depending setting device exposure', ar: 'كائنات طرق متعددة غالباً حسب مكان تعرض جهاز' },
      { en: 'Correct — route assessed situation organism uses different pathways', ar: 'صحيح — طريق يقيم موقف كائن يستعمل مسارات مختلفة' },
      { en: 'reservoirs water soil equipment animals, not always human', ar: 'مستودعات ماء تربة معدات حيوانات لا بشر دائماً' },
      { en: 'vaccination nutrition device removal protect susceptible host effectively', ar: 'تلقيح تغذية إزالة جهاز تحمي مضيف قابل بفعالية' },
    ],
  },
  'q-L03-013-12': {
    vignette: { en: 'Ward device infections rise longer catheters lines remain inserted.', ar: 'عدوى أجهزة جناح ترتفع قساطر خطوط تبقى مدخلة أطول.' },
    optionRationales: [
      { en: 'antibiotics all device patients resistance harm no prevention', ar: 'مضادات كل مرضى أجهزة مقاومة ضرر لا وقاية' },
      { en: 'routine daily changing insertion trauma infection risk unnecessary', ar: 'تغيير يومي روتيني صدمة إدخال خطر عدوى غير لازم' },
      { en: 'Correct — daily need review prompt removal reduces duration risk', ar: 'صحيح — مراجعة حاجة يومية إزالة فورية تقلل خطر مدة' },
      { en: 'visible soiling only misses invisible colonisation device surfaces', ar: 'اتساخ ظاهر فقط يفوت استعماراً غير مرئي أسطح أجهزة' },
    ],
  },
  // quiz-NV-L03-014 — Modes of Transmission of Infectious Disease
  'q-L03-014-01': {
    vignette: { en: 'Hands shared equipment move organisms between hospital patients constantly.', ar: 'أيدي معدات مشتركة تنقل كائنات بين مرضى مستشفى باستمرار.' },
    optionRationales: [
      { en: 'transfusion screened uncommon route healthcare infection overall burden', ar: 'نقل دم مفحوص طريق غير شائع عبء عدوى رعاية' },
      { en: 'airborne important specific organisms, not commonest overall route', ar: 'هوائي مهم كائنات محددة لا طريق أشيع إجمالاً' },
      { en: 'vector transmission community specific, uncommon hospital infection route', ar: 'انتقال ناقل مجتمع محدد غير شائع عدوى مستشفى' },
      { en: 'Correct — contact hands shared equipment commonest healthcare transmission', ar: 'صحيح — تماس أيدي معدات مشتركة أشيع انتقال رعاية صحية' },
    ],
  },
  'q-L03-014-02': {
    vignette: { en: 'Heavy respiratory droplets fall nearby coughing patient bed area.', ar: 'رذاذ تنفسي ثقيل يسقط قرب منطقة سرير مريض سعال.' },
    optionRationales: [
      { en: 'building-length travel airborne nuclei, not heavy droplets settling', ar: 'سفر طول مبنى نوى هوائية لا رذاذ ثقيل مستقر' },
      { en: 'ten metres exceeds usual droplet settling distance range', ar: 'عشرة أمتار تتجاوز مسافة استقرار رذاذ معتادة نطاق' },
      { en: 'Correct — droplets settle roughly one two metres distance', ar: 'صحيح — رذاذ يستقر تقريباً متر مترين مسافة قصيرة' },
      { en: 'droplets gravity settle surfaces nearby, never remain suspended', ar: 'رذاذ جاذبية يستقر أسطح قريبة لا يبقى معلقاً أبداً' },
    ],
  },
  'q-L03-014-03': {
    vignette: { en: 'Suspended droplet nuclei require fitted respirator negative pressure room.', ar: 'نوى رذاذ معلقة تتطلب كمامة محكمة غرفة ضغط سلبي.' },
    optionRationales: [
      { en: 'Correct — pulmonary tuberculosis airborne nuclei remain suspended air', ar: 'صحيح — سل رئوي نوى هوائية تبقى معلقة هواء' },
      { en: 'influenza mainly droplet precautions surgical mask separation distance', ar: 'إنفلونزا احتياطات رذاذ أساساً قناع جراحي مسافة فصل' },
      { en: 'scabies prolonged skin contact bedding clothing transmission route', ar: 'جرب تماس جلد مطول فراش ملابس طريق انتقال' },
      { en: 'cholera water food vehicle faecal oral transmission route', ar: 'كوليرا ماء طعام وسيلة طريق انتقال برازي فموي' },
    ],
  },
  'q-L03-014-04': {
    vignette: { en: 'Meningococcal disease close contacts prophylaxis mask separation ward precautions.', ar: 'مرض مكورات سحائية مخالطون قرب وقاية قناع فصل احتياطات جناح.' },
    optionRationales: [
      { en: 'contact only misses respiratory droplet exposure close range', ar: 'تماس فقط يفوت تعرض رذاذ تنفسي مدى قريب' },
      { en: 'negative pressure airborne unnecessary meningococcal droplet transmission precautions', ar: 'ضغط سلبي هوائي غير لازم احتياطات انتقال رذاذ سحائي' },
      { en: 'Correct — droplet precautions surgical mask spatial separation meningococcus', ar: 'صحيح — احتياطات رذاذ قناع جراحي فصل مكاني مكورات سحائية' },
      { en: 'precautions duration policy antibiotics; statement blanket unsafe assumption', ar: 'مدة احتياطات سياسة مضادات؛ عبارة شاملة افتراض غير آمن' },
    ],
  },
  'q-L03-014-05': {
    vignette: { en: 'Measles case infects susceptible people elsewhere building hours later.', ar: 'حالة حصبة تعدي أشخاص قابلين مكان آخر مبنى ساعات لاحقاً.' },
    optionRationales: [
      { en: 'Correct — airborne nuclei infectious hours travel air currents building', ar: 'صحيح — نوى هوائية معدية ساعات تسافر تيارات هواء مبنى' },
      { en: 'surface survival years not measles outbreak mechanism explanation', ar: 'بقاء سطح سنوات ليس تفسير آلية تفش حصبة' },
      { en: 'mosquitoes do not transmit measles respiratory airborne virus', ar: 'بعوض لا ينقل حصبة فيروس تنفسي هوائي أبداً' },
      { en: 'susceptible unimmunised people risk, immunised generally protected population', ar: 'قابلون غير ملقحين خطر ملقحون محميون عموماً سكان' },
    ],
  },
  'q-L03-014-06': {
    vignette: { en: 'MRSA survives stethoscopes cuffs rails shared ward equipment surfaces.', ar: 'MRSA تنجو سماعات أكمام قضبان أسطح معدات جناح مشتركة.' },
    optionRationales: [
      { en: 'cholera waterborne vehicle, not shared equipment indirect contact', ar: 'كوليرا وسيلة ماء لا تماس غير مباشر معدات' },
      { en: 'measles airborne nuclei, not equipment surface indirect contact', ar: 'حصبة نوى هوائية لا تماس غير مباشر سطح معدات' },
      { en: 'falciparum mosquito vector, not shared hospital equipment transmission', ar: 'منجلية ناقل بعوض لا انتقال معدات مستشفى مشتركة' },
      { en: 'Correct — MRSA indirect contact hands shared equipment surfaces', ar: 'صحيح — MRSA تماس غير مباشر أيدي أسطح معدات مشتركة' },
    ],
  },
  'q-L03-014-07': {
    vignette: { en: 'Procedure sharps blood exposure prevention sterile single-use equipment handling.', ar: 'إجراء أدوات حادة تعرض دم وقاية معدات معقمة استعمال واحد.' },
    optionRationales: [
      { en: 'net mosquito vector prevention, irrelevant bloodborne procedure transmission', ar: 'ناموسية وقاية ناقل بعوض غير مهمة انتقال إجراء دموي' },
      { en: 'patient mask respiratory source control, not sharps blood', ar: 'قناع مريض سيطرة مصدر تنفسي لا أدوات دم' },
      { en: 'Correct — safe sharps sterile single-use prevents bloodborne transmission', ar: 'صحيح — أدوات آمنة معقمة استعمال واحد تمنع انتقال دموي' },
      { en: 'boiling water enteric vehicle prevention, not blood exposure', ar: 'غلي ماء وقاية وسيلة معوية لا تعرض دم' },
    ],
  },
  'q-L03-014-08': {
    vignette: { en: 'Suspected pulmonary tuberculosis transfer another department urgent scan needed.', ar: 'اشتباه سل رئوي نقل قسم آخر فحص عاجل لازم.' },
    optionRationales: [
      { en: 'unmasked patient staff gloves only airborne exposure uncontrolled', ar: 'مريض بلا قناع قفازات طاقم فقط تعرض هوائي غير مسيطر' },
      { en: 'Correct — patient surgical mask staff fitted respirators avoid waiting', ar: 'صحيح — مريض قناع جراحي طاقم كمامات محكمة تجنب انتظار' },
      { en: 'crowded corridors increase susceptible contacts airborne exposure risk', ar: 'ممرات مزدحمة تزيد مخالطين قابلين خطر تعرض هوائي' },
      { en: 'needed care proceeds precautions, culture delay unsafe refusal', ar: 'رعاية لازمة تستمر احتياطات تأخير مزرعة رفض غير آمن' },
    ],
  },
  'q-L03-014-09': {
    vignette: { en: 'Malaria vector control targets specific mosquito species endemic area.', ar: 'سيطرة ناقل ملاريا تستهدف نوع بعوض محدد منطقة موبوءة.' },
    optionRationales: [
      { en: 'Correct — female anopheles mosquito transmits plasmodium malaria parasites', ar: 'صحيح — أنثى بعوض أنوفيلس تنقل طفيليات متصورة ملاريا' },
      { en: 'ticks Lyme other diseases, not malaria plasmodium transmission', ar: 'قراد لايم أمراض أخرى لا انتقال متصورة ملاريا' },
      { en: 'fleas plague transmission, not malaria mosquito-borne parasite cycle', ar: 'براغيث انتقال طاعون لا دورة طفيلي ملاريا بعوض' },
      { en: 'sandflies leishmaniasis transmission, not malaria plasmodium vector species', ar: 'ذباب رمل انتقال ليشمانيا لا نوع ناقل متصورة' },
    ],
  },
  'q-L03-014-10': {
    vignette: { en: 'Airborne infection private room door left open corridor exposure.', ar: 'عدوى هوائية غرفة خاصة باب مفتوح تعرض ممر مستشفى.' },
    optionRationales: [
      { en: 'room size secondary containment airflow door closure requirements', ar: 'حجم غرفة ثانوي احتواء تدفق هواء إغلاق باب' },
      { en: 'Correct — nuclei escape corridor reach other susceptible patients', ar: 'صحيح — نوى تهرب ممر تصل مرضى قابلين آخرين' },
      { en: 'temperature comfort irrelevant airborne containment infection control purpose', ar: 'راحة حرارة غير مهمة احتواء هوائي سيطرة عدوى' },
      { en: 'privacy alone insufficient airborne precautions negative pressure needed', ar: 'خصوصية وحدها غير كافية احتياطات هوائية ضغط سلبي لازم' },
    ],
  },
  'q-L03-014-11': {
    vignette: { en: 'Scabies admission prolonged skin contact bedding clothing mite spread.', ar: 'دخول جرب تماس جلد مطول فراش ملابس انتشار عث.' },
    optionRationales: [
      { en: 'precautions needed contact spread contacts treatment linen handling', ar: 'احتياطات لازمة انتشار تماس مخالطون علاج تعامل بياضات' },
      { en: 'airborne two weeks wrong route duration scabies precautions', ar: 'هوائي أسبوعان طريق مدة خاطئان احتياطات جرب' },
      { en: 'droplet only misses skin bedding clothing contact transmission', ar: 'رذاذ فقط يفوت انتقال تماس جلد فراش ملابس' },
      { en: 'Correct — contact precautions until scabies treatment complete effective', ar: 'صحيح — احتياطات تماس حتى علاج جرب كامل فعال' },
    ],
  },
  'q-L03-014-12': {
    vignette: { en: 'Hepatitis A outbreak contaminated food water hands community setting.', ar: 'تفش التهاب كبد A طعام ماء أيدي ملوثة مكان مجتمع.' },
    optionRationales: [
      { en: 'airborne nuclei hepatitis A route incorrect faecal shedding', ar: 'نوى هوائية طريق التهاب A خطأ طرح برازي' },
      { en: 'Correct — faecal oral contaminated food water hands transmission', ar: 'صحيح — برازي فموي طعام ماء أيدي ملوثة انتقال' },
      { en: 'transfusion bloodborne hepatitis B C pattern, not A', ar: 'نقل دم نمط التهاب B C لا A' },
      { en: 'mosquito bite vector diseases, not hepatitis A transmission', ar: 'لدغ بعوض أمراض ناقل لا انتقال التهاب A' },
    ],
  },
};
