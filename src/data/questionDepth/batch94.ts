/**
 * Phase 94 question depth, batch 94 — quiz-NV-L11-030 (Childhood Cancer: An Introduction to Nursing Care — Practice Questions), quiz-NV-L11-031 (Paediatric Surgical Care: Preoperative and Postoperative Nursing — Practice Questions), quiz-NV-L11-032 (Communicating with Children at Different Developmental Stages — Practice Questions), quiz-NV-L11-033 (Play as Therapy: Supporting Development in Hospital — Practice Questions), quiz-NV-L11-034 (The Dying Child: Palliative Care and Family Support — Practice Questions), quiz-NV-L11-035 (Accidental Injury Prevention in Childhood — Practice Questions).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH94_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L11-030 — Childhood Cancer: An Introduction to Nursing Care — Practice Questions
  'q-L11-030-01': {
    vignette: { en: 'Parents ask which cancers most commonly affect children rather than adults.', ar: 'والدان يسألان أي سرطانات تؤثر أطفالاً غالباً بدل بالغين بعيادة أورام أطفال.' },
    optionRationales: [
      { en: 'Lung cancer is an adult disease and rare in childhood overall.', ar: 'سرطان رئة مرض بالغين ونادر طفولة عموماً عند أطفال صغار مرضى.' },
      { en: 'Colorectal cancer overwhelmingly affects adults, not young children in practice.', ar: 'سرطان قولون ومستقيم يؤثر بالغين غالباً لا أطفالاً صغاراً ممارسةً سريرية يومية.' },
      { en: 'Correct — acute lymphoblastic leukaemia is the commonest childhood cancer overall.', ar: 'صحيح — ابيضاض دم لمفاوي حاد أشيع سرطان طفولة عموماً عند أطفال.' },
      { en: 'Melanoma occurs in children but far less often than leukaemia.', ar: 'ورم ميلانيني يحدث أطفالاً لكن أقل غالباً ابيضاض دم عند صغار.' },
    ],
  },
  'q-L11-030-02': {
    vignette: { en: 'Fever develops during chemotherapy when neutrophils are known to be low.', ar: 'حمى تتطور أثناء علاج كيميائي عندما عدلات معروفة منخفضة عند طفل.' },
    optionRationales: [
      { en: 'Waiting a day in febrile neutropenia risks fatal sepsis developing rapidly.', ar: 'انتظار يوم حمى نقص عدلات يخاطر إنتاناً قاتلاً يتطور بسرعة طفلاً.' },
      { en: 'Three days delay would be dangerously negligent in febrile neutropenia.', ar: 'تأخير ثلاثة أيام إهمال خطير حمى نقص عدلات عند طفل مريض.' },
      { en: 'A week without antibiotics could easily prove fatal in neutropenia.', ar: 'أسبوع دون مضادات حيوية قد يثبت قاتلاً بسهولة نقص عدلات طفلاً.' },
      { en: 'Correct — antibiotics within one hour are the febrile neutropenia standard.', ar: 'صحيح — مضادات حيوية خلال ساعة معيار حمى نقص عدلات عند طفل.' },
    ],
  },
  'q-L11-030-03': {
    vignette: { en: 'Morning headaches with vomiting wake a child repeatedly at home.', ar: 'صداع صباحي بقيء يوقظ طفلاً مراراً بالبيت أسابيع متتالية دون تحسن واضح.' },
    optionRationales: [
      { en: 'Correct — morning vomiting and waking headache suggest raised intracranial pressure.', ar: 'صحيح — قيء صباحي وصداع موقظ يشيران ضغطاً داخل جمجمة مرتفعاً طفلاً.' },
      { en: 'A runny nose indicates coryzal illness, not an intracranial tumour.', ar: 'سيلان أنف يشير مرض زكام لا ورماً داخل جمجمة عند طفل.' },
      { en: 'One vomit is common and nonspecific in childhood illness generally.', ar: 'قيء واحد شائع وغير محدد مرض طفولة عموماً عند أطفال صغار.' },
      { en: 'Mild fatigue alone lacks the pressure pattern of brain tumours.', ar: 'تعب بسيط وحده يفتقد نمط ضغط أورام دماغ عند طفل مريض.' },
    ],
  },
  'q-L11-030-04': {
    vignette: { en: 'Blood counts fall after chemotherapy suppresses the bone marrow function.', ar: 'تعدادات دم تنخفض بعد علاج كيميائي يكبت وظيفة نخاع عظم طفل.' },
    optionRationales: [
      { en: 'Chemotherapy more often causes hair loss than new hair growth.', ar: 'علاج كيميائي غالباً يسبب تساقط شعر أكثر نمو شعر جديد عند طفل.' },
      { en: 'Correct — marrow suppression lowers red cells, white cells and platelets together.', ar: 'صحيح — كبت نخاع يخفض كريات حمراء وبيضاء وصفائح معاً عند طفل.' },
      { en: 'Weight change may occur, but cytopenias define myelosuppression clinically here.', ar: 'تغير وزن قد يحدث لكن نقص خلايا يعرف كبت نخاع سريرياً.' },
      { en: 'Hypertension is not the defining consequence of marrow suppression itself.', ar: 'ارتفاع ضغط ليس نتيجة معرفة كبت نخاع نفسه عند طفل مريض.' },
    ],
  },
  'q-L11-030-05': {
    vignette: { en: 'Tingling and constipation develop during vincristine treatment for childhood leukaemia.', ar: 'وخز وإمساك يتطوران أثناء علاج فينكريستين ابيضاض دم طفولة عند طفل.' },
    optionRationales: [
      { en: 'Cardiotoxicity is associated with anthracyclines rather than vincristine treatment effects.', ar: 'سمية قلبية مرتبطة أنثراسيكلينات بدل آثار علاج فينكريستين عند طفل مريض.' },
      { en: 'Pulmonary fibrosis links to other agents such as bleomycin therapy.', ar: 'تليف رئوي يرتبط عوامل أخرى كبليوميسين علاجاً عند مرضى سرطان أطفال.' },
      { en: 'Correct — vincristine causes neurotoxicity including peripheral neuropathy and constipation together.', ar: 'صحيح — فينكريستين يسبب سمية عصبية تشمل اعتلال أعصاب طرفية وإمساكاً معاً.' },
      { en: 'Cataracts are associated with steroids and radiotherapy, not vincristine primarily.', ar: 'ساد مرتبط ستيرويدات وعلاج إشعاعي لا فينكريستين أساساً عند طفل مريض.' },
    ],
  },
  'q-L11-030-06': {
    vignette: { en: 'A vesicant infusion leaks into tissues around the cannula site.', ar: 'تسريب مهيج يتسرب أنسجة حول موقع قنية عند طفل يتلقى علاجاً.' },
    optionRationales: [
      { en: 'Extravasation is never routine; tissue necrosis can follow vesicant leakage.', ar: 'تسرب خارج وعاء ليس روتينياً أبداً ونخر أنسجة قد يتبع تسرب مهيج.' },
      { en: 'Vesicants blister and destroy tissue when they escape the vein.', ar: 'مهيجات تنفط وتدمر أنسجة عندما تهرب وريداً عند طفل يعالج كيميائياً.' },
      { en: 'Damage can be deep and functional, far بعد cosmetic concerns.', ar: 'ضرر قد يكون عميقاً ووظيفياً بعيداً قلقاً تجميلياً عند طفل مصاب.' },
      { en: 'Correct — stop, aspirate, escalate and follow extravasation protocol immediately today.', ar: 'صحيح — أوقف واسحب وصعّد واتبع بروتوكول تسرب فوراً اليوم عند طفل.' },
    ],
  },
  'q-L11-030-07': {
    vignette: { en: 'Visitors arrive to see a neutropenic child on the oncology ward.', ar: 'زوار يصلون رؤية طفل نقص عدلات جناح أورام أطفال مزدحم اليوم.' },
    optionRationales: [
      { en: 'Correct — hand hygiene for everyone is the cornerstone of neutropenic precautions.', ar: 'صحيح — نظافة يدين للجميع حجر أساس احتياطات نقص عدلات عند طفل.' },
      { en: 'Fresh flowers harbour organisms dangerous to a neutropenic child immunity.', ar: 'زهور طازجة تؤوي كائنات خطيرة مناعة طفل نقص عدلات ضعيفة جداً.' },
      { en: 'Crowded playrooms multiply exposure to respiratory and contact infections daily.', ar: 'غرف لعب مزدحمة تضاعف تعرضاً عدوى تنفسية وتماسية يومياً عند طفل.' },
      { en: 'Uncleaned shared toys transfer pathogens between vulnerable children on wards.', ar: 'ألعاب مشتركة غير منظفة تنقل ممرضات بين أطفال ضعفاء أجنحة مستشفى.' },
    ],
  },
  'q-L11-030-08': {
    vignette: { en: 'Chemotherapy with high emetic risk is prepared for a child.', ar: 'علاج كيميائي بخطر قيء عالٍ يجهز لطفل جناح أورام أطفال اليوم.' },
    optionRationales: [
      { en: 'Waiting for vomiting makes nausea far harder to control afterwards.', ar: 'انتظار قيء يجعل غثياناً أصعب ضبطاً بكثير بعداً عند طفل يعالج.' },
      { en: 'Correct — antiemetics given beforehand prevent chemotherapy induced nausea and vomiting.', ar: 'صحيح — مضادات قيء تعطى مسبقاً تمنع غثياناً وقيئاً محدثين علاجاً كيميائياً.' },
      { en: 'Weekly dosing misses the emetic window around each chemotherapy administration.', ar: 'جرعات أسبوعية تفوت نافذة قيء حول كل إعطاء علاج كيميائي طفلاً.' },
      { en: 'Children should not need to ask before preventive antiemetics given.', ar: 'أطفال لا يحتاجون سؤالاً قبل مضادات قيء وقائية تعطى لهم بالمستشفى.' },
    ],
  },
  'q-L11-030-09': {
    vignette: { en: 'Treatment planning includes late effects for a teenager with cancer.', ar: 'تخطيط علاج يشمل آثاراً متأخرة لمراهق بسرطان يراجع عيادة أورام أطفال.' },
    optionRationales: [
      { en: 'Future fertility matters greatly to survivors reaching adult life afterwards.', ar: 'خصوبة مستقبلية تهم كثيراً ناجين يصلون حياة بالغة بعداً من سرطان.' },
      { en: 'Discussion cannot wait until adulthood when preservation windows have closed.', ar: 'مناقشة لا تنتظر بلوغاً عندما نوافذ حفظ أغلقت عند ناجي سرطان.' },
      { en: 'Correct — treatment may impair fertility and preservation options need early discussion.', ar: 'صحيح — علاج قد يضعف خصوبة وخيارات حفظ تحتاج مناقشة مبكرة عائلة.' },
      { en: 'Cost reduction is not the reason fertility is discussed early.', ar: 'خفض كلفة ليس سبب مناقشة خصوبة مبكراً عند مراهق بسرطان خطير.' },
    ],
  },
  'q-L11-030-10': {
    vignette: { en: 'Fever with very low neutrophils presents during chemotherapy treatment today.', ar: 'حمى بعدلات منخفضة جداً تظهر أثناء علاج كيميائي اليوم عند طفل.' },
    optionRationales: [
      { en: 'Paracetamol masks fever while sepsis advances in a neutropenic child.', ar: 'باراسيتامول يخفي حمى بينما إنتان يتقدم طفلاً نقص عدلات خطير جداً.' },
      { en: 'Ward rounds are far too slow for febrile neutropenia management.', ar: 'جولات جناح بطيئة جداً تدبير حمى نقص عدلات عند طفل مريض.' },
      { en: 'Home is unsafe with fever and profound neutropenia needing antibiotics.', ar: 'بيت غير آمن بحمى ونقص عدلات عميق يحتاج مضادات حيوية عاجلة.' },
      { en: 'Correct — cultures then intravenous antibiotics within an hour treat febrile neutropenia.', ar: 'صحيح — مزارع ثم مضادات حيوية وريدية خلال ساعة تعالج حمى نقص عدلات.' },
    ],
  },
  'q-L11-030-11': {
    vignette: { en: 'Painful mouth ulcers stop a child eating during chemotherapy treatment.', ar: 'قرح فم مؤلمة توقف طفلاً أكلاً أثناء علاج كيميائي جناح أورام.' },
    optionRationales: [
      { en: 'Correct — oral care, topical and systemic analgesia plus nutrition support together.', ar: 'صحيح — عناية فم وتسكين موضعي وجهازي بدعم تغذية معاً عند طفل.' },
      { en: 'Indefinite starvation worsens healing and malnutrition during cancer treatment greatly.', ar: 'تجويع غير محدد يسوء التئاماً وسوء تغذية أثناء علاج سرطان كثيراً.' },
      { en: 'Cold drinks soothe briefly but cannot manage mucositis pain alone.', ar: 'مشروبات باردة تهدئ قصيراً لكن لا تدبر ألم التهاب مخاطية وحدها.' },
      { en: 'Antibiotics alone ignore pain, oral hygiene and nutritional needs together.', ar: 'مضادات حيوية وحدها تتجاهل ألماً ونظافة فم واحتياجات تغذية معاً طفلاً.' },
    ],
  },
  'q-L11-030-12': {
    vignette: { en: 'Palliative care is introduced to a family at cancer diagnosis.', ar: 'رعاية تلطيفية تقدم عائلة تشخيص سرطان طفلها بعيادة أورام أطفال متخصصة.' },
    optionRationales: [
      { en: 'Palliative care complements chemotherapy rather than automatically stopping it altogether.', ar: 'رعاية تلطيفية تكمل علاجاً كيميائياً بدل إيقافه تلقائياً تماماً عند طفل.' },
      { en: 'Correct — early palliative care alongside curative treatment improves quality of life.', ar: 'صحيح — رعاية تلطيفية مبكرة بجانب علاج شافٍ تحسن جودة حياة طفل.' },
      { en: 'Waiting until the final week wastes months of symptom support.', ar: 'انتظار أسبوع أخير يهدر أشهر دعم أعراض عند طفل بسرطان خطير.' },
      { en: 'Family support is central to paediatric palliative care philosophy always.', ar: 'دعم عائلة مركزي فلسفة رعاية تلطيفية أطفال دائماً بمرض خطير طويل.' },
    ],
  },
  // quiz-NV-L11-031 — Paediatric Surgical Care: Preoperative and Postoperative Nursing — Practice Questions
  'q-L11-031-01': {
    vignette: { en: 'Fasting instructions are given before a child morning operation list.', ar: 'تعليمات صيام تعطى قبل قائمة عمليات صباحية طفلاً بمستشفى جراحة أطفال.' },
    optionRationales: [
      { en: 'That long clear fluid fast is outdated and dehydrates children.', ar: 'صيام سائل صافٍ طويل ذاك قديم ويجفف أطفالاً قبل تخدير عام.' },
      { en: 'Half a day without fluids risks hypoglycaemia and distress preoperatively.', ar: 'نصف يوم دون سوائل يخاطر نقص سكر وضيقاً قبل عملية طفل.' },
      { en: 'Some clear fluid is encouraged until close to anaesthesia time.', ar: 'بعض سائل صافٍ يشجع حتى قرب وقت تخدير عند طفل جراحي.' },
      { en: 'Correct — clear fluids are allowed until two hours before anaesthesia.', ar: 'صحيح — سوائل صافية مسموحة حتى ساعتين قبل تخدير طفل لعملية جراحية.' },
    ],
  },
  'q-L11-031-02': {
    vignette: { en: 'Recovery observations follow tonsillectomy in a young child this afternoon.', ar: 'ملاحظات إفاقة تتبع استئصال لوزتين طفلاً صغيراً بعد ظهر اليوم بالمستشفى.' },
    optionRationales: [
      { en: 'Correct — frequent swallowing with fresh blood vomiting signals post tonsillectomy bleeding.', ar: 'صحيح — بلع متكرر بقيء دم طازج يشير نزيفاً بعد استئصال لوزتين.' },
      { en: 'Mild sore throat is expected after tonsil surgery in children.', ar: 'ألم حلق بسيط متوقع بعد جراحة لوزتين عند أطفال صغار عادة.' },
      { en: 'Sleeping after anaesthesia is normal if observations remain stable overall.', ar: 'نوم بعد تخدير طبيعي إن ملاحظات بقيت مستقرة عموماً عند طفل.' },
      { en: 'Hoarseness can follow intubation and does not indicate bleeding itself.', ar: 'بحة قد تتبع تنبيباً ولا تشير نزيفاً نفسه بعد استئصال لوزتين طفلاً.' },
    ],
  },
  'q-L11-031-03': {
    vignette: { en: 'A hungry young infant vomits forcefully after every feed repeatedly.', ar: 'رضيع صغير جائع يتقيأ بقوة بعد كل رضعة مراراً بالبيت يومياً.' },
    optionRationales: [
      { en: 'Bilious vomiting suggests bowel obstruction بعد the stomach outlet level.', ar: 'قيء صفراوي يشير انسداد أمعاء بعد مستوى مخرج معدة عند رضيع.' },
      { en: 'Correct — projectile non-bilious vomiting in early weeks is classic pyloric stenosis.', ar: 'صحيح — قيء قذفي غير صفراوي أسابيع مبكرة تضيق بواب كلاسيكي رضيعاً.' },
      { en: 'Bloody diarrhoea points to colitis or intussusception, not pyloric stenosis.', ar: 'إسهال دموي يشير التهاب قولون أو انغلافاً لا تضيق بواب رضيع.' },
      { en: 'Constipation does not produce forceful vomiting after every single feed.', ar: 'إمساك لا ينتج قيئاً قوياً بعد كل رضعة وحيدة عند رضيع.' },
    ],
  },
  'q-L11-031-04': {
    vignette: { en: 'A small child shivers in recovery after general anaesthesia today.', ar: 'طفل صغير يرتجف إفاقةً بعد تخدير عام اليوم بقسم جراحة أطفال.' },
    optionRationales: [
      { en: 'Cold fluids lower body temperature further in a recovering child.', ar: 'سوائل باردة تخفض حرارة جسم أكثر طفلاً يتعافى تخديراً عاماً بالمستشفى.' },
      { en: 'Open windows increase heat loss from a small anaesthetised child.', ar: 'نوافذ مفتوحة تزيد فقد حرارة طفلاً صغيراً مخدراً بقسم إفاقة بارد.' },
      { en: 'Correct — active warming with covering prevents post anaesthesia hypothermia effectively.', ar: 'صحيح — تدفئة نشيطة بتغطية تمنع انخفاض حرارة بعد تخدير بفعالية طفلاً.' },
      { en: 'Ice packs cool further and worsen shivering and discomfort postoperatively.', ar: 'كمادات ثلج تبرد أكثر وتسوء ارتجافاً وانزعاجاً بعد عملية عند طفل.' },
    ],
  },
  'q-L11-031-05': {
    vignette: { en: 'A child cannot pass urine after lower limb surgery today.', ar: 'طفل لا يستطيع تمرير بول بعد جراحة طرف سفلي اليوم بالمستشفى.' },
    optionRationales: [
      { en: 'Simple oral analgesia does not block bladder emptying in children.', ar: 'مسكن فموي بسيط لا يسد إفراغ مثانة عند أطفال بعد جراحة.' },
      { en: 'Dressing changes have no effect on bladder nerve supply function.', ar: 'تغييرات ضماد لا أثر لها وظيفة إمداد عصب مثانة عند طفل.' },
      { en: 'Imaging does not cause urinary retention after paediatric surgery procedures.', ar: 'تصوير لا يسبب احتباس بول بعد إجراءات جراحة أطفال بالمستشفى عادة أبداً.' },
      { en: 'Correct — caudal or spinal analgesia commonly causes temporary urinary retention postoperatively.', ar: 'صحيح — تسكين ذيلي أو شوكي عادة يسبب احتباس بول مؤقتاً بعد عملية.' },
    ],
  },
  'q-L11-031-06': {
    vignette: { en: 'Day case discharge planning begins before a child operation starts.', ar: 'تخطيط خروج حالة يومية يبدأ قبل بدء عملية طفل جراحية صغيرة.' },
    optionRationales: [
      { en: 'Correct — a responsible adult with transport is required for safe discharge.', ar: 'صحيح — بالغ مسؤول بنقل مطلوب خروجاً آمناً بعد جراحة يومية طفلاً.' },
      { en: 'A taxi alone provides no supervision if complications develop en route.', ar: 'سيارة أجرة وحدها لا توفر إشرافاً إن مضاعفات تطورت طريقاً بيتاً.' },
      { en: 'Children cannot be discharged unsupervised after general anaesthesia for surgery.', ar: 'أطفال لا يخرجون دون إشراف بعد تخدير عام جراحةً بالمستشفى أبداً.' },
      { en: 'Day case pathways avoid overnight stays when discharge criteria met.', ar: 'مسارات حالة يومية تتجنب إقامات ليلية عندما معايير خروج تتحقق طفلاً.' },
    ],
  },
  'q-L11-031-07': {
    vignette: { en: 'Recovery after appendicectomy is reviewed on the surgical ward round.', ar: 'تعافٍ بعد استئصال زائدة يراجع جولة جناح جراحي أطفال اليوم صباحاً.' },
    optionRationales: [
      { en: 'Mild first day wound tenderness is expected after appendicectomy surgery.', ar: 'إيلام جرح يوم أول بسيط متوقع بعد جراحة استئصال زائدة طفلاً.' },
      { en: 'Correct — rising fever with increasing pain suggests infection needing review.', ar: 'صحيح — حمى متصاعدة بألم متزايد تشير عدوى تحتاج مراجعة جراحية عاجلة.' },
      { en: 'Returning hunger usually signals recovering gut function after abdominal surgery.', ar: 'جوع عائد عادة يشير وظيفة أمعاء متعافية بعد جراحة بطن طفلاً.' },
      { en: 'Sleepiness soon after anaesthesia is expected and monitored routinely postoperatively.', ar: 'نعاس بعد تخدير بقليل متوقع ويراقب روتينياً بعد عملية عند طفل.' },
    ],
  },
  'q-L11-031-08': {
    vignette: { en: 'An operation list delay extends a child fast بعد guidance.', ar: 'تأخير قائمة عمليات يمد صيام طفل بعد إرشاد قبل تخدير عام.' },
    optionRationales: [
      { en: 'Prolonged fasting disturbs sleep through hunger and thirst in children.', ar: 'صيام مطول يعطل نوماً جوعاً وعطشاً عند أطفال قبل عملية جراحية.' },
      { en: 'Fasting does not prevent surgical site infection in paediatric patients.', ar: 'صيام لا يمنع عدوى موقع جراحي عند مرضى أطفال قبل عملية.' },
      { en: 'Correct — unnecessary fasting dehydrates children and complicates anaesthetic induction significantly.', ar: 'صحيح — صيام غير ضروري يجفف أطفالاً ويعقد تحريض تخدير كثيراً قبل عملية.' },
      { en: 'Pain after surgery is unrelated to preoperative fasting duration length.', ar: 'ألم بعد جراحة غير مرتبط مدة صيام قبل عملية عند طفل.' },
    ],
  },
  'q-L11-031-09': {
    vignette: { en: 'Discharge teaching follows day surgery for a young child today.', ar: 'تعليم خروج يتبع جراحة يومية لطفل صغير اليوم بقسم جراحة أطفال.' },
    optionRationales: [
      { en: 'Single explanations are easily forgotten under stress after child surgery.', ar: 'شروح وحيدة تنسى بسهولة تحت إجهاد بعد جراحة طفل بالمستشفى اليوم.' },
      { en: 'Leaflets alone cannot confirm parents understood wound care instructions given.', ar: 'منشورات وحدها لا تؤكد والدين فهما تعليمات عناية جرح معطاة لهما.' },
      { en: 'Later phone calls miss misunderstandings present at discharge time today.', ar: 'مكالمات هاتف لاحقة تفوت سوء فهم حاضراً وقت خروج اليوم بيتاً.' },
      { en: 'Correct — teach-back with written information confirms genuine parental understanding exists.', ar: 'صحيح — إعادة شرح بمعلومات مكتوبة تؤكد فهماً والدين حقيقياً موجوداً فعلاً.' },
    ],
  },
  'q-L11-031-10': {
    vignette: { en: 'Fresh blood vomiting with pallor follows tonsillectomy by several hours.', ar: 'قيء دم طازج بشحوب يتبع استئصال لوزتين ساعات عدة عند طفل.' },
    optionRationales: [
      { en: 'Correct — urgent surgical help with resuscitation preparation treats post tonsillectomy haemorrhage.', ar: 'صحيح — مساعدة جراحية عاجلة بتجهيز إنعاش تعالج نزيفاً بعد استئصال لوزتين.' },
      { en: 'Oral fluids risk aspiration and delay theatre for bleeding control.', ar: 'سوائل فموية تخاطر استنشاقاً وتؤخر غرفة عمليات ضبط نزيف عند طفل.' },
      { en: 'Sending home with active bleeding could prove fatal within hours.', ar: 'إرسال بيتاً بنزيف نشيط قد يثبت قاتلاً خلال ساعات عند طفل.' },
      { en: 'Reassurance alone ignores tachycardia and pallor signalling significant blood loss.', ar: 'طمأنة وحدها تتجاهل تسرع قلب وشحوباً يشيران فقد دم كبيراً طفلاً.' },
    ],
  },
  'q-L11-031-11': {
    vignette: { en: 'Forceful non-bilious vomiting dehydrates a young infant needing surgery assessment.', ar: 'قيء قوي غير صفراوي يجفف رضيعاً صغيراً يحتاج تقييم جراحة عاجلاً اليوم.' },
    optionRationales: [
      { en: 'More feeding worsens vomiting and aspiration risk in gastric obstruction.', ar: 'رضاعة أكثر تسوء قيئاً وخطر استنشاق انسداداً معدياً عند رضيع صغير.' },
      { en: 'Correct — correct hydration and electrolytes before surgery for pyloric stenosis.', ar: 'صحيح — صحح ترطيباً وشوارد قبل جراحة تضيق بواب عند رضيع مجفف.' },
      { en: 'Antibiotics do not treat mechanical gastric outlet obstruction in infants.', ar: 'مضادات حيوية لا تعالج انسداد مخرج معدة ميكانيكياً عند رضع صغار.' },
      { en: 'Discharge risks severe dehydration and electrolyte collapse at home untreated.', ar: 'خروج يخاطر جفافاً شديداً وانهيار شوارد بالبيت دون علاج عند رضيع.' },
    ],
  },
  'q-L11-031-12': {
    vignette: { en: 'Discharge criteria are checked after day case surgery this evening.', ar: 'معايير خروج تفحص بعد جراحة حالة يومية مساء اليوم عند طفل.' },
    optionRationales: [
      { en: 'Playing happily suggests recovery is progressing well after day surgery.', ar: 'لعب بسعادة يشير تعافياً يتقدم جيداً بعد جراحة يومية عند طفل.' },
      { en: 'Controlled mild pain is compatible with discharge home after surgery.', ar: 'ألم بسيط مضبوط متوافق خروجاً بيتاً بعد جراحة يومية عند طفل.' },
      { en: 'Correct — not drinking or passing urine fails day case discharge criteria.', ar: 'صحيح — عدم شرب أو تمرير بول يفشل معايير خروج حالة يومية.' },
      { en: 'Eating after surgery is a reassuring sign supporting discharge home.', ar: 'أكل بعد جراحة علامة مطمئنة تدعم خروجاً بيتاً عند طفل متعافٍ.' },
    ],
  },
  // quiz-NV-L11-032 — Communicating with Children at Different Developmental Stages — Practice Questions
  'q-L11-032-01': {
    vignette: { en: 'A toddler needs an explanation before a dressing change today.', ar: 'طفل صغير يحتاج شرحاً قبل تغيير ضماد اليوم بجناح أطفال عام.' },
    optionRationales: [
      { en: 'Correct — short concrete messages, one idea at a time, suit toddlers.', ar: 'صحيح — رسائل قصيرة ملموسة فكرة واحدة وقتاً تناسب أطفالاً صغاراً جداً.' },
      { en: 'Long detailed explanations overwhelm toddler attention and memory very quickly.', ar: 'شروح طويلة مفصلة ترهق انتباه طفل صغير وذاكرته بسرعة كبيرة جداً.' },
      { en: 'Abstract metaphors confuse toddlers who think in concrete terms only.', ar: 'استعارات مجردة تربك صغاراً يفكرون مصطلحات ملموسة فقط بمرحلة تطورهم الحالية.' },
      { en: 'Written information means nothing to a pre-reading toddler in hospital.', ar: 'معلومات مكتوبة لا تعني شيئاً طفلاً قبل قراءة بالمستشفى اليوم أبداً.' },
    ],
  },
  'q-L11-032-02': {
    vignette: { en: 'A frustrated adult threatens a needle if behaviour continues badly.', ar: 'بالغ محبط يهدد إبرة إن سلوك استمر سيئاً عند طفل خائف.' },
    optionRationales: [
      { en: 'Fear based compliance damages future cooperation with healthcare staff badly.', ar: 'امتثال معتمد خوفاً يدمر تعاوناً مستقبلياً موظفي رعاية صحية بشدة كبيرة.' },
      { en: 'Correct — threatening needles destroys trust in care and in staff.', ar: 'صحيح — تهديد إبر يدمر ثقة رعاية وموظفين عند طفل مريض خائف.' },
      { en: 'No guidance recommends threats as a child communication technique ever.', ar: 'لا إرشاد يوصي تهديدات تقنية تواصل طفل أبداً بممارسة تمريض أطفال.' },
      { en: 'Threats leave lasting fear of procedures and hospital visits afterwards.', ar: 'تهديدات تترك خوفاً دائماً إجراءات وزيارات مستشفى بعداً عند طفل صغير.' },
    ],
  },
  'q-L11-032-03': {
    vignette: { en: 'A preschooler whispers that illness happened because of being naughty.', ar: 'طفل ما قبل مدرسة يهمس مرضاً حدث بسبب كونه شقياً بالبيت.' },
    optionRationales: [
      { en: 'Germ theory understanding develops later than preschool magical thinking stage.', ar: 'فهم نظرية جراثيم يتطور لاحقاً مرحلة تفكير سحري ما قبل مدرسة.' },
      { en: 'Genetic inheritance is far beyond preschool causal reasoning ability developmentally.', ar: 'وراثة جينية بعيدة جداً قدرة استدلال سببي ما قبل مدرسة تطورياً.' },
      { en: 'Correct — preschool magical thinking often frames illness as punishment for behaviour.', ar: 'صحيح — تفكير سحري ما قبل مدرسة غالباً يؤطر مرضاً عقاباً سلوكاً.' },
      { en: 'Preschoolers actively construct explanations, often blaming themselves for illness happening.', ar: 'أطفال ما قبل مدرسة يبنون تفسيرات بنشاط غالباً لومين أنفسهم مرضاً حدث.' },
    ],
  },
  'q-L11-032-04': {
    vignette: { en: 'A school-age child asks detailed questions about an upcoming operation.', ar: 'طفل عمر مدرسة يسأل أسئلة مفصلة عملية قادمة بجناح جراحة أطفال.' },
    optionRationales: [
      { en: 'Baby talk insults school-age children and undermines trust in staff.', ar: 'كلام رضيع يهين أطفال عمر مدرسة ويقوض ثقة موظفين عندهم بالمستشفى.' },
      { en: 'Withholding information fuels frightening fantasies in school-age children awaiting procedures.', ar: 'حجب معلومات يغذي خيالات مخيفة أطفال عمر مدرسة ينتظرون إجراءات طبية.' },
      { en: 'Speaking only to parents excludes the child from own care.', ar: 'تحدث والدين فقط يستبعد طفلاً رعايته نفسه بجناح أطفال مزدحم اليوم.' },
      { en: 'Correct — simple how and why explanations match school-age cause effect thinking.', ar: 'صحيح — شروح كيف ولماذا بسيطة تطابق تفكير سبب أثر عمر مدرسة.' },
    ],
  },
  'q-L11-032-05': {
    vignette: { en: 'A teenager attends clinic with a parent answering every question.', ar: 'مراهق يراجع عيادة بوالد يجيب كل سؤال عنه أمام طبيب معالج.' },
    optionRationales: [
      { en: 'Correct — speaking directly with privacy respects adolescent autonomy and trust.', ar: 'صحيح — تحدث مباشرة بخصوصية يحترم استقلال مراهق وثقته بفريق رعاية صحية.' },
      { en: 'Talking about teenagers in front of them feels dismissive and alienating.', ar: 'تحدث مراهقين أمامهم يبدو رافضاً ومنفراً لهم عيادةً صحة شباب محلية.' },
      { en: 'Denying information breaches adolescent involvement in decisions about own health.', ar: 'إنكار معلومات يخرق مشاركة مراهق قرارات صحته نفسه بعيادة شباب محلية.' },
      { en: 'Confidentiality limits must be explained before sensitive discussion begins together.', ar: 'حدود سرية يجب شرحها قبل مناقشة حساسة تبدأ معاً عند مراهق.' },
    ],
  },
  'q-L11-032-06': {
    vignette: { en: 'Toy medical equipment is offered after a frightening hospital procedure.', ar: 'معدات طبية لعبة تعرض بعد إجراء مستشفى مخيف عند طفل صغير.' },
    optionRationales: [
      { en: 'Medical play serves the child, not staff distraction or amusement.', ar: 'لعب طبي يخدم طفلاً لا تشتيت موظفين أو تسليتهم بجناح أطفال.' },
      { en: 'Correct — medical play helps children process healthcare experiences through play.', ar: 'صحيح — لعب طبي يساعد أطفالاً معالجة تجارب رعاية صحية عبر لعب.' },
      { en: 'Play never replaces consent processes for procedures in children legally.', ar: 'لعب لا يستبدل أبداً عمليات موافقة إجراءات أطفالاً قانونياً بممارسة صحية حديثة.' },
      { en: 'Intelligence testing is unrelated to therapeutic medical play purposes clinically.', ar: 'اختبار ذكاء غير مرتبط أغراض لعب طبي علاجي سريرياً عند أطفال.' },
    ],
  },
  'q-L11-032-07': {
    vignette: { en: 'Words are chosen carefully before a blood test for a child.', ar: 'كلمات تختار بعناية قبل فحص دم لطفل خائف بجناح أطفال عام.' },
    optionRationales: [
      { en: 'Medicine is a neutral familiar word for most children today.', ar: 'دواء كلمة محايدة مألوفة معظم أطفال اليوم ببيوتهم ومدارسهم الابتدائية المحلية.' },
      { en: 'Sleep can confuse anaesthesia with death for young children sometimes.', ar: 'نوم قد يربك تخديراً موتاً أطفالاً صغاراً أحياناً بجناح جراحة أطفال.' },
      { en: 'Correct — avoiding the word needle reduces fear before procedures significantly.', ar: 'صحيح — تجنب كلمة إبرة يقلل خوفاً قبل إجراءات كثيراً عند طفل.' },
      { en: 'Plaster is a comforting familiar word after minor procedures finish.', ar: 'لاصق كلمة مريحة مألوفة بعد إجراءات بسيطة تنتهي عند طفل صغير.' },
    ],
  },
  'q-L11-032-08': {
    vignette: { en: 'Preparation timing is planned for a young child facing cannulation.', ar: 'توقيت تجهيز يخطط لطفل صغير يواجه قنية وريدية بجناح أطفال مزدحم.' },
    optionRationales: [
      { en: 'Days of detailed warning prolong anxiety in young children greatly.', ar: 'أيام تحذير مفصل تطيل قلقاً أطفالاً صغاراً كثيراً قبل إجراء طبي.' },
      { en: 'No preparation leaves children shocked and betrayed during procedures themselves.', ar: 'لا تجهيز يترك أطفالاً مصدومين ومخدوعين أثناء إجراءات نفسها بجناح مستشفى.' },
      { en: 'Another child cannot prepare peers accurately or reassuringly for procedures.', ar: 'طفل آخر لا يجهز أقراناً بدقة أو طمأنينة إجراءات طبية قادمة.' },
      { en: 'Correct — shortly before, with honest simple words, prepares young children best.', ar: 'صحيح — قبل بقليل بكلمات صادقة بسيطة يجهز أطفالاً صغاراً أفضل تجهيز.' },
    ],
  },
  'q-L11-032-09': {
    vignette: { en: 'Understanding is checked after explaining an inhaler to a child.', ar: 'فهم يفحص بعد شرح منشقة لطفل بعيادة ربو أطفال محلية اليوم.' },
    optionRationales: [
      { en: 'Correct — explaining back reveals real understanding and any gaps remaining.', ar: 'صحيح — شرح عائد يكشف فهماً حقيقياً وأي فجوات باقية عند طفل.' },
      { en: 'Children often say yes automatically to please adults asking questions.', ar: 'أطفال غالباً يقولون نعم تلقائياً إرضاء بالغين يسألون أسئلة عيادةً مزدحمة.' },
      { en: 'Reading a leaflet does not prove the child understood instructions.', ar: 'قراءة منشور لا تثبت طفلاً فهم تعليمات معطاة له بالعيادة اليوم.' },
      { en: 'Parental understanding does not guarantee the child understood the explanation.', ar: 'فهم والدين لا يضمن طفلاً فهم شرحاً قدم له بعيادة أطفال.' },
    ],
  },
  'q-L11-032-10': {
    vignette: { en: 'A young child believes hospital is punishment for being naughty.', ar: 'طفل صغير يعتقد مستشفى عقاباً كونه شقياً بالبيت قبل مرضه الحالي.' },
    optionRationales: [
      { en: 'Agreeing confirms harmful self-blame in a frightened young child unnecessarily.', ar: 'موافقة تؤكد لوم ذات مؤذياً طفلاً صغيراً خائفاً دون ضرورة سريرية أبداً.' },
      { en: 'Correct — clearly correcting self-blame and reassuring relieves unnecessary guilt distress.', ar: 'صحيح — تصحيح لوم ذات بوضوح وطمأنة يخففان ضيق ذنب غير ضروري.' },
      { en: 'Ignoring the belief leaves guilt festering throughout the hospital admission.', ar: 'تجاهل اعتقاد يترك ذنباً يتقيح طوال قبول مستشفى عند طفل صغير.' },
      { en: 'Telling her to be good reinforces the punishment explanation further.', ar: 'قولها كوني جيدة يعزز تفسير عقاب أكثر عند طفلة صغيرة خائفة.' },
    ],
  },
  'q-L11-032-11': {
    vignette: { en: 'A teenager refuses dressing change until asked permission first today.', ar: 'مراهق يرفض تغيير ضماد حتى يسأل إذناً أولاً اليوم بجناح جراحي.' },
    optionRationales: [
      { en: 'Restraint destroys dignity and trust and may constitute unlawful force.', ar: 'تقييد يدمر كرامة وثقة وقد يشكل قوة غير قانونية عند مراهق.' },
      { en: 'Parental insistence bypasses the adolescent autonomy being asserted here today.', ar: 'إصرار والدين يتجاوز استقلال مراهق يؤكد هنا اليوم بجناح جراحة أطفال.' },
      { en: 'Correct — negotiating, explaining and giving control respects autonomy while ensuring care.', ar: 'صحيح — تفاوض وشرح وإعطاء ضبط يحترم استقلالاً ضامناً رعاية عند مراهق.' },
      { en: 'Skipping dressings indefinitely risks wound infection and delayed healing complications.', ar: 'تخطي ضمادات غير محدد يخاطر عدوى جرح ومضاعفات التئام مؤخر عند مراهق.' },
    ],
  },
  'q-L11-032-12': {
    vignette: { en: 'A parent answers everything while the teenager stays silent throughout.', ar: 'والد يجيب كل شيء بينما مراهق يبقى صامتاً طوال موعد عيادة.' },
    optionRationales: [
      { en: 'Accepting silence misses the adolescent own account and concerns entirely.', ar: 'قبول صمت يفوت رواية مراهق نفسه وقلقه تماماً بعيادة صحة شباب.' },
      { en: 'Stopping consultation abandons care instead of restructuring the conversation helpfully.', ar: 'إيقاف استشارة يهجر رعاية بدل إعادة هيكلة محادثة بمساعدة عند مراهق.' },
      { en: 'Permanent exclusion damages family partnership and is rarely necessary clinically.', ar: 'استبعاد دائم يدمر شراكة عائلة ونادراً ضروري سريرياً عند مراهق مريض.' },
      { en: 'Correct — asking for time alone allows honest adolescent answers safely.', ar: 'صحيح — طلب وقت وحيد يتيح إجابات مراهق صادقة بأمان عيادةً محلية.' },
    ],
  },
  // quiz-NV-L11-033 — Play as Therapy: Supporting Development in Hospital — Practice Questions
  'q-L11-033-01': {
    vignette: { en: 'Play provision is defended in a busy children ward budget meeting.', ar: 'توفير لعب يدافع عنه اجتماع ميزانية جناح أطفال مزدحم بالمستشفى اليوم.' },
    optionRationales: [
      { en: 'Play is a right and therapy, not a behaviour reward.', ar: 'لعب حق وعلاج لا مكافأة سلوك عند أطفال مرضى بالمستشفى أبداً.' },
      { en: 'Correct — play is a therapeutic and developmental necessity in hospital.', ar: 'صحيح — لعب ضرورة علاجية وتطورية مستشفى عند أطفال مرضى صغار وكبار.' },
      { en: 'Play work prevents distress that costs staff far more time.', ar: 'عمل لعب يمنع ضيقاً يكلف موظفين وقتاً أكثر بكثير لاحقاً بالجناح.' },
      { en: 'All ages need play adapted to their developmental stage appropriately.', ar: 'كل أعمار تحتاج لعباً مكيفاً مرحلة تطورها بمناسبة عند أطفال مرضى.' },
    ],
  },
  'q-L11-033-02': {
    vignette: { en: 'A child is threatened with losing playroom time for crying.', ar: 'طفل يهدد فقد وقت غرفة لعب بكاءً بجناح أطفال مزدحم اليوم.' },
    optionRationales: [
      { en: 'No guidance recommends withdrawing play as punishment in hospital care.', ar: 'لا إرشاد يوصي سحب لعب عقاباً رعاية مستشفى عند أطفال مرضى.' },
      { en: 'Punitive withdrawal harms coping without teaching useful behaviour change effectively.', ar: 'سحب عقابي يؤذي تكيفاً دون تعليم تغيير سلوك مفيد بفعالية طفلاً.' },
      { en: 'Correct — withdrawing play as punishment is never acceptable in hospital.', ar: 'صحيح — سحب لعب عقاباً غير مقبول أبداً مستشفى عند أطفال مرضى.' },
      { en: 'Infection control adapts play materials; it never bans play punitively.', ar: 'ضبط عدوى يكيف مواد لعب ولا يحظر لعباً عقابياً أبداً أطفالاً.' },
    ],
  },
  'q-L11-033-03': {
    vignette: { en: 'A play specialist sets out toy syringes and bandages today.', ar: 'اختصاصي لعب يضع محاقن وضمادات لعبة اليوم جناح أطفال عام مزدحم.' },
    optionRationales: [
      { en: 'Staff led instruction limits the child own therapeutic exploration process.', ar: 'تعليم بقيادة موظفين يحد عملية استكشاف طفل علاجية نفسه بلعب طبي.' },
      { en: 'Written tests have no place in therapeutic medical play sessions.', ar: 'اختبارات مكتوبة لا مكان لها جلسات لعب طبي علاجي عند أطفال.' },
      { en: 'Silent observation alone misses active child-led processing through equipment play.', ar: 'ملاحظة صامتة وحدها تفوت معالجة نشيطة بقيادة طفل عبر لعب معدات.' },
      { en: 'Correct — real or toy equipment with child-led exploration characterises medical play.', ar: 'صحيح — معدات حقيقية أو لعبة باستكشاف بقيادة طفل تميز لعباً طبياً.' },
    ],
  },
  'q-L11-033-04': {
    vignette: { en: 'Toys are selected for a neutropenic child in protective isolation.', ar: 'ألعاب تختار لطفل نقص عدلات عزلاً واقياً بجناح أورام أطفال متخصص.' },
    optionRationales: [
      { en: 'Correct — latex balloons and soft toys harbour pathogens and resist cleaning.', ar: 'صحيح — بالونات لاتكس وألعاب لينة تؤوي ممرضات وتقاوم تنظيفاً عند طفل.' },
      { en: 'Washable plastic toys can be cleaned safely between uses daily.', ar: 'ألعاب بلاستيك قابلة غسل يمكن تنظيفها بأمان بين استعمالات يومية متكررة.' },
      { en: 'Books are generally acceptable with routine hygiene precautions in isolation.', ar: 'كتب عموماً مقبولة احتياطات نظافة روتينية عزلاً عند طفل نقص عدلات.' },
      { en: 'Crayons are single patient items posing minimal infection risk overall.', ar: 'أقلام تلوين أشياء مريض وحيد تشكل خطر عدوى أدنى عموماً بالعزل.' },
    ],
  },
  'q-L11-033-05': {
    vignette: { en: 'Teenagers complain the ward feels designed only for small children.', ar: 'مراهقون يشكون جناحاً يبدو مصمماً أطفالاً صغاراً فقط بالمستشفى العام المحلي.' },
    optionRationales: [
      { en: 'Toddler toys insult teenagers and worsen disengagement from hospital care.', ar: 'ألعاب صغار تهين مراهقين وتسوء انفصالاً رعاية مستشفى عند شباب مرضى.' },
      { en: 'Correct — non-childish space with privacy supports adolescent dignity and coping.', ar: 'صحيح — مساحة غير طفولية بخصوصية تدعم كرامة مراهق وتكيفه بالمستشفى العام.' },
      { en: 'No activities breed boredom, low mood and conflict on wards.', ar: 'لا أنشطة تولد مللاً ومزاجاً منخفضاً ونزاعاً أجنحة أطفال مراهقين مرضى.' },
      { en: 'Constant supervision undermines normal adolescent independence and peer socialising opportunities.', ar: 'إشراف دائم يقوض استقلال مراهقة طبيعياً وفرص اجتماع أقران بالمستشفى العام.' },
    ],
  },
  'q-L11-033-06': {
    vignette: { en: 'A doll with a cannula is used before a procedure.', ar: 'دمية بقنية تستعمل قبل إجراء طبي عند طفل خائف جناح أطفال.' },
    optionRationales: [
      { en: 'False promises destroy trust when pain is felt during procedures.', ar: 'وعود كاذبة تدمر ثقة عندما ألم يشعر أثناء إجراءات عند طفل.' },
      { en: 'Skipping preparation increases shock and distress during the procedure itself.', ar: 'تخطي تجهيز يزيد صدمة وضيقاً أثناء إجراء نفسه عند طفل خائف.' },
      { en: 'Correct — practising on a doll familiarises children with procedures safely beforehand.', ar: 'صحيح — تدرب دمية يعرف أطفالاً إجراءات بأمان مسبقاً قبل حدوثها لهم.' },
      { en: 'Quiet restraint without preparation is traumatic, not therapeutic play practice.', ar: 'تقييد هادئ دون تجهيز صادم لا ممارسة لعب علاجي عند طفل.' },
    ],
  },
  'q-L11-033-07': {
    vignette: { en: 'A child re-enacts a dressing change on a teddy bear.', ar: 'طفل يعيد تمثيل تغيير ضماد دباً لعبة بعد إجراء مؤلم صعب.' },
    optionRationales: [
      { en: 'Stopping play removes the child main way of processing distress.', ar: 'إيقاف لعب يزيل طريقة طفل رئيسة معالجة ضيق بعد إجراء صعب.' },
      { en: 'Punishing replay behaviour misunderstands normal therapeutic processing in young children.', ar: 'معاقبة سلوك إعادة لعب تسيء فهم معالجة علاجية طبيعية أطفالاً صغاراً.' },
      { en: 'Ignoring replay misses insight into fears needing gentle support afterwards.', ar: 'تجاهل إعادة لعب يفوت بصيرة مخاوف تحتاج دعماً لطيفاً بعداً طفلاً.' },
      { en: 'Correct — replaying events through play restores mastery after distressing procedures.', ar: 'صحيح — إعادة أحداث عبر لعب تستعيد إتقاناً بعد إجراءات مزعجة طفلاً.' },
    ],
  },
  'q-L11-033-08': {
    vignette: { en: 'Play themes are observed during a long hospital admission stay.', ar: 'موضوعات لعب تلاحظ أثناء قبول مستشفى طويل عند طفل مريض مزمن.' },
    optionRationales: [
      { en: 'Correct — persistent fear or aggression themes may signal significant distress.', ar: 'صحيح — موضوعات خوف أو عدوان مستمرة قد تشير ضيقاً كبيراً طفلاً.' },
      { en: 'Tower building is ordinary constructive play for young children generally.', ar: 'بناء برج لعب بنائي عادي أطفالاً صغاراً عموماً بجناح مستشفى عام.' },
      { en: 'Drawing houses is a typical neutral theme in childhood play.', ar: 'رسم بيوت موضوع محايد نموذجي لعب طفولة عند أطفال أصحاء ومرضى.' },
      { en: 'Car play is developmentally normal and not a distress signal.', ar: 'لعب سيارات طبيعي تطورياً وليس إشارة ضيق عند طفل بالمستشفى العام.' },
    ],
  },
  'q-L11-033-09': {
    vignette: { en: 'Isolation precautions continue for a child needing play every day.', ar: 'احتياطات عزل تستمر لطفل يحتاج لعباً كل يوم بجناح أطفال متخصص.' },
    optionRationales: [
      { en: 'Shared playroom toys breach isolation and spread infection between children.', ar: 'ألعاب غرفة لعب مشتركة تخرق عزلاً وتنشر عدوى بين أطفال مرضى.' },
      { en: 'Correct — washable items brought to the room enable safe isolation play.', ar: 'صحيح — أشياء قابلة غسل تجلب غرفة تمكن لعب عزل آمناً طفلاً.' },
      { en: 'Group play contradicts the purpose of protective isolation precautions entirely.', ar: 'لعب جماعي يناقض غرض احتياطات عزل واقٍ تماماً عند طفل ضعيف.' },
      { en: 'Banning play harms development and coping during long isolation admissions.', ar: 'حظر لعب يؤذي تطوراً وتكيفاً أثناء قبولات عزل طويلة عند طفل.' },
    ],
  },
  'q-L11-033-10': {
    vignette: { en: 'Dressing changes provoke screaming in a frightened preschool child daily.', ar: 'تغييرات ضماد تثير صراخاً طفل ما قبل مدرسة خائفاً يومياً بالمستشفى.' },
    optionRationales: [
      { en: 'Holding down without explanation adds trauma and escalates future fear.', ar: 'تثبيت دون شرح يضيف صدمة ويصعد خوفاً مستقبلياً عند طفل صغير.' },
      { en: 'Skipping dressings risks wound infection and delayed healing in children.', ar: 'تخطي ضمادات يخاطر عدوى جرح والتئاماً مؤخراً عند أطفال مرضى صغار.' },
      { en: 'Correct — play preparation, a job and distraction reduce procedural distress.', ar: 'صحيح — تجهيز لعب ووظيفة وتشتيت تقلل ضيقاً إجرائياً عند طفل خائف.' },
      { en: 'Routine sedation carries risks and teaches no coping skills whatsoever.', ar: 'تهدئة روتينية تحمل مخاطر ولا تعلم مهارات تكيف إطلاقاً عند طفل.' },
    ],
  },
  'q-L11-033-11': {
    vignette: { en: 'A child avoids touching a doll fitted with a cannula.', ar: 'طفل يتجنب لمس دمية مجهزة قنية وريدية بجناح أطفال عام مزدحم.' },
    optionRationales: [
      { en: 'Avoidance is meaningful communication about fear, not nothing at all.', ar: 'تجنب تواصل ذو معنى خوفاً لا لا شيء إطلاقاً عند طفل.' },
      { en: 'Avoidance signals fear rather than aggression toward staff or equipment.', ar: 'تجنب يشير خوفاً بدل عدوان موظفين أو معدات عند طفل خائف.' },
      { en: 'Discipline for fear behaviour worsens distress and damages trust badly.', ar: 'انضباط سلوك خوف يسوء ضيقاً ويدمر ثقة بشدة عند طفل صغير.' },
      { en: 'Correct — avoidance suggests fear needing exploration through gentle play support.', ar: 'صحيح — تجنب يشير خوفاً يحتاج استكشافاً عبر دعم لعب لطيف متدرج.' },
    ],
  },
  'q-L11-033-12': {
    vignette: { en: 'Hospital school sessions continue during a long admission for treatment.', ar: 'جلسات مدرسة مستشفى تستمر أثناء قبول طويل علاجاً عند طفل مريض.' },
    optionRationales: [
      { en: 'Correct — school work maintains identity, normality and peer connection during admission.', ar: 'صحيح — عمل مدرسة يحفظ هوية وطبيعية واتصال أقران أثناء قبول مستشفى.' },
      { en: 'Time filling undersells the developmental value of continuing education daily.', ar: 'ملء وقت يقلل قيمة تطورية استمرار تعليم يومياً عند طفل مقبول.' },
      { en: 'Legal requirements vary; identity and normality are the therapeutic reasons.', ar: 'متطلبات قانونية تتغير وهوية وطبيعية أسباب علاجية عند طفل بالمستشفى العام.' },
      { en: 'School complements play; neither should replace the other in hospital.', ar: 'مدرسة تكمل لعباً ولا أيهما يستبدل آخراً مستشفى عند طفل مريض.' },
    ],
  },
  // quiz-NV-L11-034 — The Dying Child: Palliative Care and Family Support — Practice Questions
  'q-L11-034-01': {
    vignette: { en: 'A life limiting diagnosis is given to a young child family.', ar: 'تشخيص محدد حياة يعطى عائلة طفل صغير بعيادة تخصصية أطفال اليوم.' },
    optionRationales: [
      { en: 'Waiting until final days wastes years of family support opportunity.', ar: 'انتظار أيام أخيرة يهدر سنوات فرصة دعم عائلة طفل مريض خطير.' },
      { en: 'Palliative support runs alongside curative treatment from diagnosis onwards together.', ar: 'دعم تلطيفي يسير بجانب علاج شافٍ منذ تشخيص فصاعداً معاً عائلة.' },
      { en: 'Correct — palliative care begins at diagnosis of life limiting conditions.', ar: 'صحيح — رعاية تلطيفية تبدأ تشخيص حالات محددة حياة عند أطفال مرضى.' },
      { en: 'Home and hospice settings deliver much children palliative care daily.', ar: 'بيئات بيت ورعاية محتضرين توصل رعاية تلطيفية أطفال كثيرة يومياً بالمجتمع.' },
    ],
  },
  'q-L11-034-02': {
    vignette: { en: 'Goals of care are discussed with parents of a dying child.', ar: 'أهداف رعاية تناقش والدين طفل يحتضر بجناح رعاية تلطيفية أطفال متخصص.' },
    optionRationales: [
      { en: 'Prolonging life at all costs can increase suffering without benefit.', ar: 'إطالة حياة أي كلفة قد تزيد معاناة دون فائدة طفلاً محتضراً.' },
      { en: 'Palliative care neither hastens nor postpones death by intention ever.', ar: 'رعاية تلطيفية لا تعجل ولا تؤجل موتاً نيةً أبداً عند طفل.' },
      { en: 'Cost reduction is never the stated goal of palliative care.', ar: 'خفض كلفة ليس أبداً هدفاً مذكوراً رعاية تلطيفية أطفال محتضرين بالمستشفى.' },
      { en: 'Correct — comfort and quality of life guide palliative care decisions.', ar: 'صحيح — راحة وجودة حياة توجهان قرارات رعاية تلطيفية طفلاً محتضراً وأسرته.' },
    ],
  },
  'q-L11-034-03': {
    vignette: { en: 'Noisy pooled secretions distress parents at the end of life.', ar: 'إفرازات متجمعة صاخبة تزعج والدين نهاية حياة طفلهما المحتضر بالمستشفى اليوم.' },
    optionRationales: [
      { en: 'Correct — repositioning and medication ease noisy secretions without distressing suction.', ar: 'صحيح — إعادة وضع ودواء يخففان إفرازات صاخبة دون شفط مزعج طفلاً.' },
      { en: 'Deep suction distresses dying children and rarely clears pooled secretions.', ar: 'شفط عميق يزعج أطفالاً محتضرين ونادراً يزيل إفرازات متجمعة مجاري هواء.' },
      { en: 'Nebulised water alone does not manage pooled end of life secretions.', ar: 'ماء مبخر وحده لا يدبر إفرازات نهاية حياة متجمعة عند طفل.' },
      { en: 'Ignoring secretions abandons parents distressed by the rattling breathing sound.', ar: 'تجاهل إفرازات يهجر والدين مزعجين صوت تنفس خشخشة طفلهما المحتضر اليوم.' },
    ],
  },
  'q-L11-034-04': {
    vignette: { en: 'A dying child asks whether they are going to die.', ar: 'طفل يحتضر يسأل هل سيموت قريباً أمام والدين حزينين بجناح تلطيفي.' },
    optionRationales: [
      { en: 'False recovery promises destroy trust when deterioration becomes obvious later.', ar: 'وعود تعافٍ كاذبة تدمر ثقة عندما تدهور يصبح واضحاً لاحقاً طفلاً.' },
      { en: 'Correct — honest answers at the child level preserve trust and reduce fear.', ar: 'صحيح — إجابات صادقة مستوى طفل تحفظ ثقة وتقلل خوفاً عنده كثيراً.' },
      { en: 'Avoidance leaves children alone with frightening unspoken fears and fantasies.', ar: 'تجنب يترك أطفالاً وحدهم مخاوف وخيالات مخيفة غير منطوقة بجناح تلطيفي.' },
      { en: 'Guessing alone is lonelier and scarier than gentle honest explanation.', ar: 'تخمين وحيداً أكثر وحدة وخوفاً شرح صادق لطيف عند طفل محتضر.' },
    ],
  },
  'q-L11-034-05': {
    vignette: { en: 'Siblings ask questions about their brother life limiting illness today.', ar: 'أشقاء يسألون أسئلة مرض أخيهم محدد حياة اليوم ببيت عائلة حزينة.' },
    optionRationales: [
      { en: 'Exclusion increases sibling fear, guilt and later bereavement difficulties significantly.', ar: 'استبعاد يزيد خوف شقيق وذنبه وصعوبات حداد لاحقة كثيراً عند أطفال.' },
      { en: 'Silence lets siblings imagine worse explanations than honest age appropriate truth.', ar: 'صمت يتيح أشقاء تخيل تفسيرات أسوأ حقيقة صادقة مناسبة عمراً لهم.' },
      { en: 'Correct — honest explanation with inclusion supports siblings through illness and grief.', ar: 'صحيح — شرح صادق بإشراك يدعم أشقاء عبر مرض وحزن عائلة كاملة.' },
      { en: 'Punishing questions silences grief and damages trust in adults around.', ar: 'معاقبة أسئلة تسكت حزناً وتدمر ثقة بالغين حول أشقاء طفل محتضر.' },
    ],
  },
  'q-L11-034-06': {
    vignette: { en: 'Handprints and photographs are made with a dying child family.', ar: 'بصمات يد وصور تصنع عائلة طفل يحتضر بجناح رعاية تلطيفية أطفال.' },
    optionRationales: [
      { en: 'Memory making centres the child rather than distracting from them.', ar: 'صنع ذكريات يركز طفلاً بدل تشتيت عنه بجناح رعاية تلطيفية أطفال.' },
      { en: 'Keepsakes complement bereavement support; they never replace professional grief care.', ar: 'تذكارات تكمل دعم حداد ولا تستبدل أبداً رعاية حزن مهنية عائلة.' },
      { en: 'Discharge speed is irrelevant to the purpose of memory making.', ar: 'سرعة خروج غير مرتبطة غرض صنع ذكريات عائلة طفل محتضر حزينة.' },
      { en: 'Correct — tangible memories give families something to hold after death.', ar: 'صحيح — ذكريات ملموسة تعطي عائلات شيئاً إمساكه بعد موت طفلها الحبيب.' },
    ],
  },
  'q-L11-034-07': {
    vignette: { en: 'Parents are prepared for changes as death approaches their child.', ar: 'والدان يجهزان تغييرات عندما موت يقترب طفلهما بجناح رعاية تلطيفية أطفال.' },
    optionRationales: [
      { en: 'Correct — breathing, colour and consciousness changes should be explained beforehand gently.', ar: 'صحيح — تغييرات تنفس ولون ووعي يجب شرحها مسبقاً بلطف لوالدين حزينين.' },
      { en: 'No preparation leaves parents shocked by normal dying process changes.', ar: 'لا تجهيز يترك والدين مصدومين تغييرات عملية احتضار طبيعية عند طفلهما.' },
      { en: 'False recovery hope increases distress when death occurs as expected.', ar: 'أمل تعافٍ كاذب يزيد ضيقاً عندما موت يحدث كما متوقع.' },
      { en: 'Pain is managed; many other changes also need explaining beforehand.', ar: 'ألم يدبر وتغييرات أخرى كثيرة أيضاً تحتاج شرحاً مسبقاً لوالدين حزينين.' },
    ],
  },
  'q-L11-034-08': {
    vignette: { en: 'Follow up support is arranged after a child death occurs.', ar: 'دعم متابعة يرتب بعد حدوث موت طفل بجناح رعاية تلطيفية أطفال.' },
    optionRationales: [
      { en: 'Porters have no bereavement support role for grieving families afterwards.', ar: 'حمالون لا دور دعم حداد لهم عائلات حزينة بعداً موت طفل.' },
      { en: 'Correct — multidisciplinary team including bereavement services supports families after death.', ar: 'صحيح — فريق متعدد تخصصات يشمل خدمات حداد يدعم عائلات بعد موت.' },
      { en: 'Finance offices handle accounts, not grief support for bereaved parents.', ar: 'مكاتب مالية تدبر حسابات لا دعم حزن والدين ثكلى بعد موت.' },
      { en: 'Abandoning families after death compounds grief and isolation very badly.', ar: 'هجر عائلات بعد موت يضاعف حزناً وعزلة بشدة كبيرة عند والدين.' },
    ],
  },
  'q-L11-034-09': {
    vignette: { en: 'An opioid infusion is adjusted for a dying child comfort.', ar: 'تسريب أفيوني يضبط راحة طفل يحتضر بجناح رعاية تلطيفية أطفال متخصص.' },
    optionRationales: [
      { en: 'Fixed ceilings ignore individual symptom needs at end of life.', ar: 'سقوف ثابتة تتجاهل احتياجات أعراض فردية نهاية حياة عند طفل محتضر.' },
      { en: 'Consciousness level alone is not the titration target for opioids.', ar: 'مستوى وعي وحده ليس هدف معايرة أفيونات راحةً طفلاً محتضراً متألماً.' },
      { en: 'Correct — infusions are titrated to comfort and symptom relief individually.', ar: 'صحيح — تسريبات تعاير راحة وتخفيف أعراض فردياً عند طفل محتضر متألم.' },
      { en: 'Blood pressure targets belong to resuscitation, not end of life comfort.', ar: 'أهداف ضغط دم تنتمي إنعاشاً لا راحة نهاية حياة طفل محتضر.' },
    ],
  },
  'q-L11-034-10': {
    vignette: { en: 'A father fears telling his dying son the full diagnosis.', ar: 'أب يخاف إخبار ابنه المحتضر تشخيصاً كاملاً بجناح رعاية تلطيفية أطفال.' },
    optionRationales: [
      { en: 'Immediate disclosure against family wishes may shatter trust and coping.', ar: 'إفصاح فوري ضد رغبات عائلة قد يحطم ثقة وتكيفاً عند أب.' },
      { en: 'Agreeing permanently ignores the child own questions and understanding needs.', ar: 'موافقة دائمة تتجاهل أسئلة طفل نفسه واحتياجات فهمه بمرض محدد حياة.' },
      { en: 'Deflecting to father abandons both parent and child communication needs.', ar: 'تحويل أباً يهجر احتياجات تواصل والد وطفل معاً بجناح تلطيفي صعب.' },
      { en: 'Correct — exploring family fears and child questions guides disclosure decisions sensitively.', ar: 'صحيح — استكشاف مخاوف عائلة وأسئلة طفل يوجه قرارات إفصاح بحساسية كبيرة.' },
    ],
  },
  'q-L11-034-11': {
    vignette: { en: 'Severe breathlessness with panic overwhelms a child with advanced illness.', ar: 'ضيق نفس شديد بهلع يرهق طفلاً بمرض متقدم جناح رعاية تلطيفية.' },
    optionRationales: [
      { en: 'Correct — positioning, fan, oxygen if hypoxic, opioid and anxiolytic together help.', ar: 'صحيح — وضع ومروحة وأكسجين إن نقص وأفيون ومضاد قلق معاً تساعد.' },
      { en: 'Oxygen alone misses panic and air hunger perception in breathlessness.', ar: 'أكسجين وحده يفوت هلعاً وإدراك جوع هواء ضيق نفس عند طفل.' },
      { en: 'Sedation first skips reversible comfort measures and symptom targeted treatment.', ar: 'تهدئة أولاً تتخطى إجراءات راحة عكوسة وعلاجاً مستهدف أعراض عند طفل.' },
      { en: 'Reassurance alone cannot relieve severe physiological breathlessness and panic together.', ar: 'طمأنة وحدها لا تخفف ضيق نفس فسيولوجياً شديداً وهلعاً معاً طفلاً.' },
    ],
  },
  'q-L11-034-12': {
    vignette: { en: 'Staff cared for a child who died during the night.', ar: 'موظفون اعتنوا طفلاً مات أثناء ليل بجناح رعاية تلطيفية أطفال متخصص.' },
    optionRationales: [
      { en: 'Ignoring death leaves staff grief unprocessed and practice lessons unlearned.', ar: 'تجاهل موت يترك حزن موظفين غير معالج ودروس ممارسة غير متعلمة.' },
      { en: 'Correct — structured debrief with access to support helps staff process grief.', ar: 'صحيح — استخلاص منظم بوصول دعم يساعد موظفين معالجة حزن بعد موت.' },
      { en: 'Immediate refill without pause signals staff feelings do not matter.', ar: 'إعادة ملء فورية دون توقف تشير مشاعر موظفين لا تهم إدارة.' },
      { en: 'Blame culture worsens distress and prevents honest learning after death.', ar: 'ثقافة لوم تسوء ضيقاً وتمنع تعلماً صادقاً بعد موت طفل مريض.' },
    ],
  },
  // quiz-NV-L11-035 — Accidental Injury Prevention in Childhood — Practice Questions
  'q-L11-035-01': {
    vignette: { en: 'Injury prevention strategies are compared at a community health meeting.', ar: 'استراتيجيات منع إصابة تقارن اجتماع صحة مجتمع محلي عند عائلات أطفال.' },
    optionRationales: [
      { en: 'Education alone depends on memory and behaviour every single day.', ar: 'تعليم وحده يعتمد ذاكرة وسلوكاً كل يوم وحيد عند عائلات أطفال.' },
      { en: 'Warning labels are easily missed and cannot physically prevent injuries.', ar: 'ملصقات تحذير تفوت بسهولة ولا تمنع جسدياً إصابات عند أطفال صغار.' },
      { en: 'Parental memory fails under tiredness, stress and distraction at home.', ar: 'ذاكرة والدين تفشل تحت تعب وإجهاد وتشتيت بالبيت عند أطفال صغار.' },
      { en: 'Correct — engineering and legislation with education create reliably safer environments.', ar: 'صحيح — هندسة وتشريع بتعليم يخلقان بيئات أكثر أماناً بموثوقية لأطفال صغار.' },
    ],
  },
  'q-L11-035-02': {
    vignette: { en: 'Home hazards are reviewed for a newborn baby first months.', ar: 'مخاطر بيت تراجع لرضيع مولود جديد أشهراً أولى بزيارة صحية منزلية.' },
    optionRationales: [
      { en: 'Correct — suffocation and falls dominate injury risk during early infancy.', ar: 'صحيح — اختناق وسقوط يهيمنان خطر إصابة أثناء رضاعة مبكرة عند مواليد.' },
      { en: 'Babies are passengers, never drivers, in road traffic injury patterns.', ar: 'رضع ركاب لا سائقون أبداً أنماط إصابة مرور طريق عند أطفال.' },
      { en: 'Occupational injury belongs to working age groups, not young infants.', ar: 'إصابة مهنية تنتمي فئات عمر عاملة لا رضعاً صغاراً بالبيت أبداً.' },
      { en: 'Organised sport comes years after infancy developmental stage passes completely.', ar: 'رياضة منظمة تأتي سنوات بعد مرحلة رضاعة تطورية تمر تماماً عند طفل.' },
    ],
  },
  'q-L11-035-03': {
    vignette: { en: 'Medicines are stored where a curious toddler explores kitchen cupboards.', ar: 'أدوية تخزن حيث طفل صغير فضولي يستكشف خزائن مطبخ بالبيت يومياً.' },
    optionRationales: [
      { en: 'Toddlers cannot reliably obey verbal prohibitions about attractive medicine bottles.', ar: 'صغار لا يطيعون بموثوقية محظورات لفظية زجاجات دواء جذابة بالبيت أبداً.' },
      { en: 'Correct — locked storage out of reach physically prevents toddler poisoning access.', ar: 'صحيح — تخزين مقفل بعيد متناول يمنع جسدياً وصول تسمم طفل صغير.' },
      { en: 'Handbags are explored by toddlers and often contain medicines inside.', ar: 'حقائب يد تستكشف صغاراً وغالباً تحوي أدوية داخلها ببيت عائلة مشغولة.' },
      { en: 'Low cupboards invite toddler exploration of dangerous household substances daily.', ar: 'خزائن منخفضة تدعو استكشاف صغير مواد بيتية خطيرة يومياً دون إشراف كافٍ.' },
    ],
  },
  'q-L11-035-04': {
    vignette: { en: 'Safe sleep is discussed at a newborn home visit today.', ar: 'نوم آمن يناقش زيارة بيت مولود جديد اليوم بعناية صحية مجتمعية.' },
    optionRationales: [
      { en: 'Side sleeping with pillows increases suffocation and sudden death risk.', ar: 'نوم جانب بوسائد يزيد خطر اختناق وموت مفاجئ عند رضيع صغير.' },
      { en: 'Front sleeping under duvets is a recognised sudden death risk.', ar: 'نوم أمام تحت ألحفة خطر موت مفاجئ معروف عند رضع صغار.' },
      { en: 'Correct — back sleeping on firm surface without soft items is safest.', ar: 'صحيح — نوم ظهر سطحاً صلباً دون أشياء لينة أكثر أماناً رضيعاً.' },
      { en: 'Adult beds risk overlaying and entrapment for young babies sleeping.', ar: 'أسرة بالغين تخاطر انطباقاً واحتجازاً رضعاً صغاراً نائمين بجانب والدين متعبين.' },
    ],
  },
  'q-L11-035-05': {
    vignette: { en: 'An upstairs window opens wide above a toddler bedroom floor.', ar: 'نافذة علوية تفتح واسعاً فوق أرض غرفة نوم طفل صغير بالبيت.' },
    optionRationales: [
      { en: 'Open windows are exactly the fall hazard needing physical restriction.', ar: 'نوافذ مفتوحة خطر سقوط نفسه يحتاج تقييداً جسدياً عند طفل صغير.' },
      { en: 'Beds beside windows give toddlers climbing access to open windows.', ar: 'أسرة بجانب نوافذ تعطي صغاراً وصول تسلق نوافذ مفتوحة خطيرة جداً.' },
      { en: 'Curtains offer no physical barrier against a falling toddler body.', ar: 'ستائر لا تقدم حاجزاً جسدياً ضد جسم طفل صغير ساقط أبداً.' },
      { en: 'Correct — window restrictors limit opening and physically prevent toddler falls.', ar: 'صحيح — مقيدات نافذة تحد فتحاً وتمنع جسدياً سقوط صغار من نوافذ.' },
    ],
  },
  'q-L11-035-06': {
    vignette: { en: 'Bath time is prepared for a baby at home tonight.', ar: 'وقت حمام يجهز لرضيع بالبيت الليلة بعناية والدين جدد قلقين جداً.' },
    optionRationales: [
      { en: 'Correct — checking with elbow or thermometer beforehand prevents scald injuries.', ar: 'صحيح — فحص بمرفق أو ميزان حرارة مسبقاً يمنع إصابات حرق رضيعاً.' },
      { en: 'Checking after entry means scalding may already have occurred suddenly.', ar: 'فحص بعد دخول يعني حرقاً قد حدث أصلاً فجأة عند رضيع.' },
      { en: 'Unchecked bath water is a classic cause of childhood scalds.', ar: 'ماء حمام غير مفحوص سبب كلاسيكي حروق طفولة عند رضع صغار.' },
      { en: 'Babies cannot judge water temperature or escape hot baths alone.', ar: 'رضع لا يحكمون حرارة ماء أو يهربون حمامات ساخنة وحدهم أبداً.' },
    ],
  },
  'q-L11-035-07': {
    vignette: { en: 'Road safety priorities differ across childhood age groups in statistics.', ar: 'أولويات سلامة طريق تختلف عبر فئات عمر طفولة إحصاءات إصابة حديثة.' },
    optionRationales: [
      { en: 'Newborns travel restrained with adults and face lower exposure risk.', ar: 'مواليد يسافرون مقيدين بالغين ويواجهون خطر تعرض أقل طريقاً عاماً مزدحماً.' },
      { en: 'Correct — adolescents face highest road traffic risk through inexperience and risk-taking.', ar: 'صحيح — مراهقون يواجهون أعلى خطر مرور طريق عبر قلة خبرة ومخاطرة.' },
      { en: 'Preschoolers are supervised closely and less independently exposed to traffic.', ar: 'أطفال ما قبل مدرسة يشرف عليهم قريباً وأقل تعرضاً مستقلاً مروراً.' },
      { en: 'Risk varies strongly by age, exposure and developmental stage together.', ar: 'خطر يتغير بقوة عمراً وتعرضاً ومرحلة تطور معاً عند أطفال ومراهقين.' },
    ],
  },
  'q-L11-035-08': {
    vignette: { en: 'A leaflet campaign alone fails to reduce childhood injury rates.', ar: 'حملة منشورات وحدها تفشل خفض معدلات إصابة طفولة بمجتمع محلي فقير.' },
    optionRationales: [
      { en: 'Parents care deeply; knowledge alone rarely changes home environments sufficiently.', ar: 'والدان يهتمان بعمق ومعرفة وحدها نادراً تغير بيئات بيت كفاية أطفالاً.' },
      { en: 'Blaming children ignores design that makes safe behaviour easy daily.', ar: 'لوم أطفال يتجاهل تصميماً يجعل سلوكاً آمناً سهلاً يومياً ببيوت عائلات.' },
      { en: 'Correct — behaviour changes with specific repeated advice plus environmental design.', ar: 'صحيح — سلوك يتغير نصيحة محددة متكررة بتصميم بيئي عند عائلات أطفال.' },
      { en: 'Leaflets are cheap; weak effect comes from behaviour dependence instead.', ar: 'منشورات رخيصة وأثر ضعيف يأتي اعتماد سلوك بدلاً منه عند عائلات.' },
    ],
  },
  'q-L11-035-09': {
    vignette: { en: 'An injury story is compared with the child developmental abilities.', ar: 'قصة إصابة تقارن قدرات طفل تطورية بقسم طوارئ أطفال مزدحم اليوم.' },
    optionRationales: [
      { en: 'Falls while learning to walk are developmentally expected minor injuries.', ar: 'سقوط أثناء تعلم مشي إصابات بسيطة متوقعة تطورياً عند أطفال صغار.' },
      { en: 'Grazed knees fit normal active play in mobile young children.', ar: 'ركب مخدوشة تناسب لعباً نشيطاً طبيعياً أطفالاً صغاراً متحركين بالبيت والحديقة.' },
      { en: 'Hot drink burns are common accidental scalds in toddler homes.', ar: 'حروق مشروب ساخن حروق عرضية شائعة بيوت صغار فضوليين يستكشفون مطابخ يومياً.' },
      { en: 'Correct — injury inconsistent with developmental stage suggests non-accidental harm possibility.', ar: 'صحيح — إصابة غير متوافقة مرحلة تطورية تشير إمكانية أذى غير عرضي.' },
    ],
  },
  'q-L11-035-10': {
    vignette: { en: 'Car seat cost blocks a family travelling with their baby.', ar: 'كلفة مقعد سيارة تسد عائلة تسافر رضيعها بسيارة عائلية قديمة يومياً.' },
    optionRationales: [
      { en: 'Correct — practical help and local schemes solve affordability without unsafe travel.', ar: 'صحيح — مساعدة عملية ومخططات محلية تحل قدرة تحمل دون سفر غير آمن.' },
      { en: 'Holding babies in cars offers no crash protection whatsoever legally.', ar: 'إمساك رضع سيارات لا يقدم حماية حادث إطلاقاً قانونياً أو جسدياً أبداً.' },
      { en: 'Banning travel isolates families instead of solving equipment access problems.', ar: 'حظر سفر يعزل عائلات بدل حل مشكلات وصول معدات سلامة أطفال.' },
      { en: 'Ignoring cost leaves the baby travelling unrestrained and at risk.', ar: 'تجاهل كلفة يترك رضيعاً يسافر غير مقيد وبخطر حادث سيارة خطير.' },
    ],
  },
  'q-L11-035-11': {
    vignette: { en: 'A ashamed parent presents after a toddler poisoning episode today.', ar: 'والد خجلان يراجع بعد نوبة تسمم طفل صغير اليوم بقسم طوارئ.' },
    optionRationales: [
      { en: 'Scolding reduces honesty and future help seeking after injury episodes.', ar: 'توبيخ يقلل صدقاً وطلب مساعدة مستقبلياً بعد نوبات إصابة عند عائلات.' },
      { en: 'Correct — teaching without blame plus equipment improves future home safety.', ar: 'صحيح — تعليم دون لوم بمعدات يحسن سلامة بيت مستقبلية عند عائلة.' },
      { en: 'Police reporting accidental poisoning punishes rather than prevents recurrence effectively.', ar: 'إبلاغ شرطة تسمماً عرضياً يعاقب بدل منع تكرار بفعالية عند عائلات.' },
      { en: 'Ignoring cause leaves the same poisoning hazard accessible at home.', ar: 'تجاهل سبب يترك خطر تسمم نفسه متاحاً بالبيت لطفل صغير فضولي.' },
    ],
  },
  'q-L11-035-12': {
    vignette: { en: 'A garden pond and buckets worry parents of a toddler.', ar: 'بركة حديقة ودلاء تقلق والدين طفل صغير يستكشف بيتاً وحديقة يومياً.' },
    optionRationales: [
      { en: 'Lessons alone cannot protect toddlers who fall into water unsupervised.', ar: 'دروس وحدها لا تحمي صغاراً يسقطون ماءً دون إشراف بالغ قريب.' },
      { en: 'Toddlers cannot read or obey warning signs around water hazards.', ar: 'صغار لا يقرؤون أو يطيعون علامات تحذير حول مخاطر ماء بالبيت.' },
      { en: 'Correct — fencing, emptying buckets and constant supervision together prevent toddler drowning.', ar: 'صحيح — سياج وإفراغ دلاء وإشراف دائم معاً تمنع غرق صغار ماءً.' },
      { en: 'Phone distraction is a recognised supervision failure around toddler water.', ar: 'تشتيت هاتف فشل إشراف معروف حول ماء صغار ببيوت وحدائق عائلات.' },
    ],
  },
};
