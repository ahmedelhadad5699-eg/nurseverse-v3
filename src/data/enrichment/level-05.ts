// Phase 13 enrichment — level 5 gaps (docs/audit-phase13/gaps-level-05.json).
// Study material awaiting human clinical review; no question/answer touched.
import type { EnrichmentMap } from './types';

export const LEVEL_05_ENRICHMENT: EnrichmentMap = {
"NV-L04-001": { caseStudy: {
  patient: "Mr Adel, 62, says his chief complaint is 'a tight band when I climb stairs'; his allergy band just says 'penicillin'.",
  patientAr: "يقول السيد عادل، ٦٢ سنة، إن شكواه الرئيسية «رباط ضاغط عندما أصعد السلالم»؛ وسوار حساسيته يقول «بنسلين» فقط.",
  vitals: [{label:"Blood pressure",labelAr:"ضغط الدم",value:"142/84 mmHg"},{label:"Pulse",labelAr:"النبض",value:"88/min"},{label:"Pain now",labelAr:"الألم الآن",value:"0/10 at rest"}],
  reasoningEn: "The history is subjective data only the patient can supply, so record the chief complaint in his exact words. An allergy entry needs the reaction, not only the drug name. Open-ended questions first, closed questions to confirm detail; reflection and clarification test meaning instead of assuming it.",
  reasoningAr: "التاريخ بيانات ذاتية لا يقدمها إلا المريض، فسجّل الشكوى الرئيسية بكلماته الدقيقة. إدخال الحساسية يحتاج التفاعل لا اسم الدواء فقط. أسئلة مفتوحة أولاً ومغلقة لتأكيد التفاصيل؛ والانعكاس والتوضيح يختبران المعنى بدل افتراضه.",
  steps: [
   {en:"1. Open with 'Tell me about the tight band' and let him finish without interrupting.",ar:"١. ابدأ بـ«حدثني عن الرباط الضاغط» ودعه ينهي دون مقاطعة."},
   {en:"2. Clarify onset, triggers, radiation, associated symptoms and what relieves it.",ar:"٢. وضّح البداية والمحفزات والانتشار والأعراض المصاحبة وما يخففه."},
   {en:"3. Ask exactly what happened with penicillin and update the allergy record with the reaction.",ar:"٣. اسأل ما حدث بالضبط مع البنسلين وحدّث سجل الحساسية بالتفاعل."},
   {en:"4. Summarise back, invite corrections, document, and protect privacy throughout.",ar:"٤. لخّص راجعاً وادعُ للتصحيح ووثّق واحمِ الخصوصية طوال الوقت."}],
  mistakes: [
   {en:"Leading questions: 'The pain is crushing and goes to your arm, right?'",ar:"أسئلة موجهة: «الألم ساحق ويذهب لذراعك، صحيح؟»"},
   {en:"Accusatory questions about smoking or missed medicines that distort answers.",ar:"أسئلة اتهامية عن التدخين أو أدوية فائتة تشوّه الإجابات."},
   {en:"Recording your interpretation instead of his exact words.",ar:"تسجيل تفسيرك بدل كلماته الدقيقة."}],
  escalate: [
   {en:"Chest tightness present now, at rest, or with breathlessness and sweating.",ar:"ضيق صدر موجود الآن أو عند الراحة أو مع ضيق نفس وتعرق."},
   {en:"A past allergy reaction involving airway swelling or collapse.",ar:"تفاعل حساسية سابق شمل تورم مجرى هواء أو انهياراً."},
   {en:"He cannot give a history and no family or records are available.",ar:"لا يستطيع إعطاء تاريخ ولا أسرة أو سجلات متاحة."}],
  selfCheck: [
   {q:"Why record the chief complaint in exact words?",qAr:"لماذا تسجّل الشكوى الرئيسية بكلمات دقيقة؟",a:"It is subjective data only the patient can supply; your paraphrase can change its meaning.",aAr:"بيانات ذاتية لا يقدمها إلا المريض؛ وإعادة صياغتك قد تغيّر معناها."},
   {q:"What must an allergy entry contain besides the drug name?",qAr:"ما الذي يجب أن يحتويه إدخال حساسية بجانب اسم الدواء؟",a:"The reaction that occurred.",aAr:"التفاعل الذي حدث."}]}},
"NV-L04-002": { caseStudy: {
  patient: "Mrs Rania, 58, reports fatigue; a full review also finds weight loss, night sweats, a changed bowel habit and walking distance halved.",
  patientAr: "السيدة رانيا، ٥٨ سنة، تشكو إرهاقاً؛ ومراجعة كاملة تجد أيضاً فقدان وزن وتعرقاً ليلياً وتغيّر عادة أمعاء ومسافة مشي منقوصة للنصف.",
  vitals: [{label:"Temperature",labelAr:"الحرارة",value:"37.7 °C"},{label:"Pulse",labelAr:"النبض",value:"96/min"},{label:"Weight",labelAr:"الوزن",value:"Down from last visit"}],
  reasoningEn: "The review of systems screens symptoms by system; it is not an examination. Cross-system patterns are the most useful output — constitutional symptoms often point to serious systemic illness. Every positive earns a focused follow-up, and function, like walking distance, matters as much as sensation.",
  reasoningAr: "مراجعة الأجهزة تفحص الأعراض بحسب الجهاز؛ وليست فحصاً. الأنماط عبر الأجهزة أنفع مخرج — الأعراض الدستورية تشير غالباً لمرض جهازي خطير. كل إيجابي يستحق متابعة مركزة، والوظيفة كمسافة المشي تهم كالإحساس.",
  steps: [
   {en:"1. Work through systems in fixed order so nothing is skipped under time pressure.",ar:"١. اعمل عبر الأجهزة بترتيب ثابت لئلا يُتخطى شيء تحت ضغط الوقت."},
   {en:"2. Follow every positive with onset, severity, triggers and effect on daily function.",ar:"٢. تابع كل إيجابي بالبداية والشدة والمحفزات والأثر على الوظيفة اليومية."},
   {en:"3. Cluster constitutional, bowel and function changes and escalate the pattern, not single items.",ar:"٣. جمّع تغيّرات دستورية وأمعاء ووظيفة وصعّد النمط لا عناصر منفردة."},
   {en:"4. Record positives and pertinent negatives and hand them over clearly.",ar:"٤. سجّل الإيجابيات والسلبيات ذات الصلة وسلّمها بوضوح."}],
  mistakes: [
   {en:"Asking only about the presenting system and missing the pattern.",ar:"السؤال عن الجهاز المقدم فقط وفوات النمط."},
   {en:"Recording 'review unremarkable' when positives were never followed up.",ar:"تسجيل «مراجعة غير ملحوظة» بينما إيجابيات لم تُتابع أبداً."},
   {en:"Asking about pain but never about what she can no longer do.",ar:"السؤال عن الألم دون ما لم تعد تستطيع فعله أبداً."}],
  escalate: [
   {en:"Unexplained weight loss with night sweats and persistent fever.",ar:"فقدان وزن غير مفسّر مع تعرق ليلي وحمى مستمرة."},
   {en:"Blood in stool, vomiting blood, or a new lump.",ar:"دم في براز أو قيء دم أو كتلة جديدة."},
   {en:"Rapidly falling exercise tolerance or breathlessness at rest.",ar:"تحمل جهد هابط بسرعة أو ضيق نفس عند الراحة."}],
  selfCheck: [
   {q:"Is the review of systems an examination?",qAr:"هل مراجعة الأجهزة فحص؟",a:"No — it screens for symptoms by system through questions.",aAr:"لا — تفحص الأعراض بحسب الجهاز بالأسئلة."},
   {q:"What is its most useful output?",qAr:"ما أنفع مخرج لها؟",a:"Cross-system patterns that point to systemic illness.",aAr:"أنماط عبر الأجهزة تشير لمرض جهازي."}]}},
"NV-L04-003": { caseStudy: {
  patient: "A student palpates Mr George’s tender abdomen deeply first; he guards, and the rest of the examination becomes unreliable.",
  patientAr: "طالب يجس بطن السيد جورج المؤلم بعمق أولاً؛ فيحرس، ويصبح باقي الفحص غير موثوق.",
  vitals: [{label:"Temperature",labelAr:"الحرارة",value:"37.8 °C"},{label:"Pulse",labelAr:"النبض",value:"98/min"},{label:"Abdomen",labelAr:"البطن",value:"Tender, guarding"}],
  reasoningEn: "Look before you touch, with good light and side-to-side comparison; asymmetry is more reliable than an absolute value, and smell belongs to inspection. Palpation uses finger pads and warm hands, light before deep, tender area last while watching the face. Deep palpation of a pulsating abdominal mass is unsafe.",
  reasoningAr: "انظر قبل أن تلمس، بإضاءة جيدة ومقارنة جانب بجانب؛ عدم التماثل أوثق من قيمة مطلقة، والشم جزء من المعاينة. الجس بأطراف الأصابع ويدين دافئتين، خفيف قبل عميق، والمنطقة المؤلمة أخيراً مع مراقبة الوجه. الجس العميق لكتلة بطنية نابضة غير آمن.",
  steps: [
   {en:"1. Inspect first: contour, movement with breathing, skin, and any smell suggesting ketones or infection.",ar:"١. عاين أولاً: الشكل والحركة مع التنفس والجلد وأي رائحة توحي بكيتونات أو عدوى."},
   {en:"2. Warm hands, finger pads, light palpation everywhere, tender area last, watching his face.",ar:"٢. يدين دافئتين وأطراف أصابع وجس خفيف في كل مكان والمنطقة المؤلمة أخيراً مراقباً وجهه."},
   {en:"3. Percuss to turn sound into information about air, fluid and solid organs.",ar:"٣. اقرع لتحويل الصوت لمعلومة عن هواء وسائل وأعضاء صلبة."},
   {en:"4. Auscultate with the right piece: diaphragm for high-pitched, bell for low-pitched sounds.",ar:"٤. اسمَع بالقطعة الصحيحة: غشاء للأصوات عالية الحدة وجرس للمنخفضة."}],
  mistakes: [
   {en:"Deep palpation first on a tender abdomen.",ar:"جس عميق أولاً على بطن مؤلم."},
   {en:"Cold hands and long nails that make the patient guard.",ar:"يدان باردتان وأظافر طويلة تجعل المريض يحرس."},
   {en:"Deep palpation of a pulsating abdominal mass.",ar:"جس عميق لكتلة بطنية نابضة."}],
  escalate: [
   {en:"Rigid abdomen, severe pain, or pain with rebound tenderness.",ar:"بطن متصلب أو ألم شديد أو ألم مع إيلام ارتدادي."},
   {en:"A pulsating abdominal mass with back pain or collapse.",ar:"كتلة بطنية نابضة مع ألم ظهر أو انهيار."},
   {en:"Vomiting blood, black stool, or rapidly increasing distension.",ar:"قيء دم أو براز أسود أو انتفاخ متزايد بسرعة."}],
  selfCheck: [
   {q:"Why inspect before touching?",qAr:"لماذا المعاينة قبل اللمس؟",a:"It costs nothing, shows asymmetry and movement, and touch changes findings.",aAr:"لا تكلف شيئاً وتُظهر عدم التماثل والحركة، واللمس يغيّر النتائج."},
   {q:"Which area is palpated last, and why watch the face?",qAr:"أي منطقة تُجس أخيراً، ولماذا مراقبة الوجه؟",a:"The tender area last; the face shows pain before words do.",aAr:"المنطقة المؤلمة أخيراً؛ والوجه يُظهر الألم قبل الكلمات."}]}},
"NV-L04-004": { caseStudy: {
  patient: "Mrs Mona, 70, just drank hot tea; her oral temperature reads low, pulse is irregular, and the cuff is too small for her arm.",
  patientAr: "السيدة منى، ٧٠ سنة، شربت شاياً ساخناً للتو؛ حرارة فمها تقرأ منخفضة ونبضها غير منتظم والكفة صغيرة جداً على ذراعها.",
  vitals: [{label:"Oral temperature",labelAr:"حرارة الفم",value:"36.4 °C after hot drink"},{label:"Pulse",labelAr:"النبض",value:"Irregular"},{label:"Cuff",labelAr:"الكفة",value:"Too small"}],
  reasoningEn: "Route and recent drinks change the oral reading, and fever is 38.0 °C or above orally; tympanic and temporal readings fall in shock. Resting adult pulse is 60 to 100 per minute — compare apical and radial for a full minute when irregular, because a rising pulse may be the earliest sign of hypovolaemia.",
  reasoningAr: "الطريق والمشروبات الحديثة تغيّر قراءة الفم، والحمى ٣٨٫٠ درجة أو أعلى فموياً؛ وقراءات الأذن والصدغ تهبط في الصدمة. نبض البالغ عند الراحة ٦٠ إلى ١٠٠ بالدقيقة — قارن القمي والكعبري لدقيقة كاملة عند عدم الانتظام، لأن نبضاً صاعداً قد يكون أبكر علامة نقص حجم الدم.",
  steps: [
   {en:"1. Wait after the drink or choose another route, and record route with the value.",ar:"١. انتظر بعد المشروب أو اختر طريقاً آخر وسجّل الطريق مع القيمة."},
   {en:"2. Count apical and radial pulses together for a full minute and note any deficit.",ar:"٢. عدّ النبضين القمي والكعبري معاً لدقيقة كاملة ولاحظ أي عجز."},
   {en:"3. Count respirations unobtrusively and check saturation with a good signal.",ar:"٣. عدّ التنفس دون لفت انتباه وتحقق من التشبع بإشارة جيدة."},
   {en:"4. Use the correct cuff size, arm supported at heart level, after rest, and repeat if doubtful.",ar:"٤. استخدم مقاس كفة صحيحاً وذراعاً مدعومة بمستوى القلب بعد راحة وكرر عند الشك."}],
  mistakes: [
   {en:"Recording a temperature without its route.",ar:"تسجيل حرارة دون طريقها."},
   {en:"Counting an irregular pulse for 15 seconds and multiplying.",ar:"عدّ نبض غير منتظم ١٥ ثانية والضرب."},
   {en:"Trusting a blood pressure from a too-small cuff.",ar:"الوثوق بضغط دم من كفة صغيرة جداً."}],
  escalate: [
   {en:"Fever with rigors, confusion, or rapid breathing.",ar:"حمى مع رعشة أو تشوش أو تنفس سريع."},
   {en:"A large pulse deficit, chest pain, or breathlessness.",ar:"عجز نبض كبير أو ألم صدر أو ضيق نفس."},
   {en:"Saturation falling or respiratory rate rising from baseline.",ar:"تشبع هابط أو معدل تنفس صاعد عن خط الأساس."}],
  selfCheck: [
   {q:"What oral temperature counts as fever?",qAr:"أي حرارة فم تعد حمى؟",a:"38.0 °C or above by oral measurement.",aAr:"٣٨٫٠ درجة مئوية أو أعلى بقياس الفم."},
   {q:"How do you assess an irregular pulse properly?",qAr:"كيف تقيّم نبضاً غير منتظم بطريقة صحيحة؟",a:"Compare apical and radial together for a full minute.",aAr:"قارن القمي والكعبري معاً لدقيقة كاملة."}]}},
"NV-L04-005": { caseStudy: {
  patient: "Mr Ibrahim’s observations are all 'within range', but his respiratory rate has crept up each hour and urine output has halved.",
  patientAr: "ملاحظات السيد إبراهيم كلها «ضمن النطاق»، لكن معدل تنفسه زحف صاعداً كل ساعة وكمية بوله انقسمت للنصف.",
  vitals: [{label:"Respiratory rate",labelAr:"معدل التنفس",value:"16 → 20 → 24/min"},{label:"Blood pressure",labelAr:"ضغط الدم",value:"Still near baseline"},{label:"Urine output",labelAr:"كمية البول",value:"Falling"}],
  reasoningEn: "Reference ranges describe populations, not individuals; judge every reading against his admission baseline. Respiratory rate rises before saturation falls, falling blood pressure is late, and urine output below 0.5 mL/kg/hour signals poor renal perfusion — the trend is deteriorating while single numbers look acceptable.",
  reasoningAr: "النطاقات المرجعية تصف مجموعات لا أفراداً؛ احكم على كل قراءة مقابل خط أساس دخوله. معدل التنفس يرتفع قبل هبوط التشبع، وهبوط ضغط الدم متأخر، وبول أقل من ٠٫٥ مل/كغ/ساعة يشير لتروية كلوية ضعيفة — الاتجاه يتدهور بينما أرقام منفردة تبدو مقبولة.",
  steps: [
   {en:"1. Plot the trend against baseline and recheck technique to exclude measurement error.",ar:"١. ارسم الاتجاه مقابل خط الأساس وأعد فحص الأسلوب لاستبعاد خطأ قياس."},
   {en:"2. Assess breathing effort, mental state, skin, pain and fluid balance now.",ar:"٢. قيّم جهد التنفس والحالة العقلية والجلد والألم وتوازن السوائل الآن."},
   {en:"3. Escalate the trend with numbers over time, not a single value.",ar:"٣. صعّد الاتجاه بأرقام عبر الزمن لا قيمة واحدة."},
   {en:"4. Increase observation frequency and document response to any intervention.",ar:"٤. زد تكرار الملاحظة ووثّق الاستجابة لأي تدخل."}],
  mistakes: [
   {en:"Reassuring yourself because each value is inside the printed range.",ar:"طمأنة نفسك لأن كل قيمة داخل النطاق المطبوع."},
   {en:"Waiting for blood pressure to fall before acting.",ar:"انتظار هبوط ضغط الدم قبل التصرف."},
   {en:"Blaming the monitor repeatedly without assessing the patient.",ar:"لوم المراقب مراراً دون تقييم المريض."}],
  escalate: [
   {en:"Respiratory rate continuing to rise or oxygen need appearing.",ar:"معدل تنفس مستمر صعوداً أو ظهور حاجة أكسجين."},
   {en:"New confusion, agitation, or unusual drowsiness.",ar:"تشوش جديد أو هياج أو نعاس غير عادي."},
   {en:"Urine output staying very low or blood pressure dropping.",ar:"بول باقٍ منخفضاً جداً أو ضغط دم هابط."}],
  selfCheck: [
   {q:"Which vital sign usually changes first in deterioration?",qAr:"أي علامة حيوية تتغير عادة أولاً في التدهور؟",a:"Respiratory rate rises before saturation falls.",aAr:"معدل التنفس يرتفع قبل هبوط التشبع."},
   {q:"What urine output signals poor renal perfusion?",qAr:"أي كمية بول تشير لتروية كلوية ضعيفة؟",a:"Below 0.5 mL/kg/hour.",aAr:"أقل من ٠٫٥ مل/كغ/ساعة."}]}},
"NV-L04-006": { caseStudy: {
  patient: "Mrs Salwa describes chest pain only as 'bad'; a structured PQRST history reveals exertional pressure radiating to the jaw, eased by rest.",
  patientAr: "تصف السيدة سلوى ألم الصدر بـ«سيئ» فقط؛ وتاريخ PQRST منظم يكشف ضغطاً مع الجهد ينتشر للفك ويخف بالراحة.",
  vitals: [{label:"Pulse",labelAr:"النبض",value:"92/min"},{label:"Blood pressure",labelAr:"ضغط الدم",value:"146/86 mmHg"},{label:"Pain now",labelAr:"الألم الآن",value:"2/10 at rest"}],
  reasoningEn: "Self-report is the most reliable measure of pain, and a repeatable structure makes it usable by others; untreated pain causes atelectasis, immobility and delayed healing. P is provocation and palliation, Q the patient’s own descriptive words, R region and radiation, S severity, T timing including night waking.",
  reasoningAr: "التقرير الذاتي أوثق قياس للألم، وبنية قابلة للتكرار تجعله قابلاً لاستخدام الآخرين؛ والألم غير المعالج يسبب انخماصاً وعدم حركة وتأخر شفاء. P الاستثارة والتخفيف، Q كلمات المريضة الوصفية، R المنطقة والانتشار، S الشدة، T التوقيت بما فيه إيقاظ الليل.",
  steps: [
   {en:"1. Ask PQRST in order and record her own words for quality.",ar:"١. اسأل PQRST بالترتيب وسجّل كلماتها للنوعية."},
   {en:"2. Ask what PQRST leaves out: effect on sleep, mood, function and what she fears it is.",ar:"٢. اسأل ما يتركه PQRST: الأثر على النوم والمزاج والوظيفة وما تخشى أن يكون."},
   {en:"3. Escalate exertional radiating chest pain promptly with vital signs and ECG as directed.",ar:"٣. صعّد ألم صدر جهدياً منتشراً بسرعة مع علامات حيوية وتخطيط كما وُجّه."},
   {en:"4. Reassess after any intervention using the same structure and document change.",ar:"٤. أعد التقييم بعد أي تدخل بالبنية نفسها ووثّق التغيّر."}],
  mistakes: [
   {en:"Recording 'pain bad' with no structure for the next nurse.",ar:"تسجيل «ألم سيئ» دون بنية للممرضة التالية."},
   {en:"Supplying descriptive words instead of using hers.",ar:"تقديم كلمات وصفية بدل استخدام كلماتها."},
   {en:"Asking severity only and missing provocation and timing.",ar:"سؤال الشدة فقط وفوات الاستثارة والتوقيت."}],
  escalate: [
   {en:"Pain at rest, prolonged, or with sweating, nausea or breathlessness.",ar:"ألم عند الراحة أو مطوّل أو مع تعرق وغثيان أو ضيق نفس."},
   {en:"Pain waking her at night or rapidly increasing frequency.",ar:"ألم يوقظها ليلاً أو تكرار متزايد بسرعة."},
   {en:"New radiation to arm or jaw with exertion.",ar:"انتشار جديد لذراع أو فك مع الجهد."}],
  selfCheck: [
   {q:"What do P, Q and T stand for?",qAr:"ماذا تعني P وQ وT؟",a:"Provocation/palliation, quality in her words, and timing.",aAr:"الاستثارة/التخفيف، النوعية بكلماتها، والتوقيت."},
   {q:"What is the most reliable measure of pain?",qAr:"ما أوثق قياس للألم؟",a:"The patient’s self-report.",aAr:"تقرير المريض الذاتي."}]}},
"NV-L04-007": { caseStudy: {
  patient: "A 4-year-old, a man with advanced dementia, and a verbal adult all need pain scores on the same ward round.",
  patientAr: "طفل بعمر ٤ سنوات ورجل بخرف متقدم وبالغ ناطق يحتاجون درجات ألم في جولة العنبر نفسها.",
  vitals: [{label:"Child",labelAr:"الطفل",value:"Points to a face"},{label:"Man with dementia",labelAr:"رجل الخرف",value:"Grimacing, guarding"},{label:"Adult",labelAr:"البالغ",value:"Reports 6/10"}],
  reasoningEn: "Numeric 0 to 10 is the default for adults who can use numbers, FACES suits children from about three years, and FLACC and PAINAD score behaviour when self-report is impossible. Record the scale name with the score; about two points is meaningful change, and vital signs never replace a pain report.",
  reasoningAr: "الرقمي ٠ إلى ١٠ افتراضي لبالغين يستطيعون الأرقام، وFACES يناسب أطفالاً من نحو ثلاث سنوات، وFLACC وPAINAD يقيّمان السلوك عندما يستحيل التقرير الذاتي. سجّل اسم المقياس مع الدرجة؛ ونحو نقطتين تغيّر ذو معنى، والعلامات الحيوية لا تحل محل تقرير ألم أبداً.",
  steps: [
   {en:"1. Choose the tool per patient: FACES, PAINAD or FLACC, and numeric scale.",ar:"١. اختر الأداة لكل مريض: FACES أو PAINAD أو FLACC والمقياس الرقمي."},
   {en:"2. Score at rest and on movement, recording scale name with every score.",ar:"٢. قيّم عند الراحة والحركة مسجلاً اسم المقياس مع كل درجة."},
   {en:"3. Treat as prescribed and reassess with the same scale after intervention.",ar:"٣. عالج كما وُصف وأعد التقييم بالمقياس نفسه بعد التدخل."},
   {en:"4. Ask family what pain behaviour looks like for the man with dementia.",ar:"٤. اسأل الأسرة كيف يبدو سلوك الألم عند رجل الخرف."}],
  mistakes: [
   {en:"Using a numeric scale for a child who cannot use numbers.",ar:"استخدام مقياس رقمي لطفل لا يستطيع الأرقام."},
   {en:"Recording 'pain 6' without naming the scale.",ar:"تسجيل «ألم ٦» دون تسمية المقياس."},
   {en:"Dismissing pain because vital signs are normal.",ar:"رفض ألم لأن العلامات الحيوية طبيعية."}],
  escalate: [
   {en:"Pain uncontrolled despite prescribed treatment.",ar:"ألم غير مسيطر عليه رغم علاج موصوف."},
   {en:"New severe pain, guarding, or behaviour change suggesting a new cause.",ar:"ألم شديد جديد أو حراسة أو تغيّر سلوك يوحي بسبب جديد."},
   {en:"Sedation, slow breathing or vomiting after pain treatment.",ar:"تخدير أو تنفس بطيء أو قيء بعد علاج ألم."}],
  selfCheck: [
   {q:"Which scales score behaviour when self-report is impossible?",qAr:"أي مقاييس تقيّم السلوك عندما يستحيل التقرير الذاتي؟",a:"FLACC and PAINAD.",aAr:"FLACC وPAINAD."},
   {q:"How much change on a numeric scale is meaningful?",qAr:"كم تغيّر على مقياس رقمي ذو معنى؟",a:"About two points.",aAr:"نحو نقطتين."}]}},
"NV-L04-008": { caseStudy: {
  patient: "Mr Fathy returns from theatre after neck surgery; a quick head-to-toe finds hoarseness, drooling and a swelling neck.",
  patientAr: "يعود السيد فتحي من غرفة العمليات بعد جراحة رقبة؛ وفحص رأس لقدم سريع يجد بحة وسيلان لعاب ورقبة متورمة.",
  vitals: [{label:"Respiratory rate",labelAr:"معدل التنفس",value:"22/min"},{label:"Oxygen saturation",labelAr:"تشبع الأكسجين",value:"95% on air"},{label:"Voice",labelAr:"الصوت",value:"Hoarse, drooling"}],
  reasoningEn: "Fixed order — general, head, neck, chest, heart, abdomen, limbs, neuro, skin, back — takes five to ten minutes once practised, done on admission, at shift start for unstable patients, and on any reported change. General survey comes before hands-on examination; pupil size, equality and reaction are recorded together.",
  reasoningAr: "ترتيب ثابت — عام، رأس، رقبة، صدر، قلب، بطن، أطراف، أعصاب، جلد، ظهر — يأخذ خمساً إلى عشر دقائق بعد الممارسة، ويُجرى عند الدخول وبدء وردية لغير المستقرين وعند أي تغيّر مبلغ. المسح العام قبل الفحص اليدوي؛ وحجم الحدقة وتساويها وتفاعلها تُسجّل معاً.",
  steps: [
   {en:"1. General survey first: appearance, breathing, speech, distress — hoarseness and drooling threaten airway.",ar:"١. مسح عام أولاً: مظهر وتنفس وكلام وضائقة — البحة وسيلان اللعاب يهددان مجرى الهواء."},
   {en:"2. Escalate neck swelling immediately while continuing chest, heart and abdomen checks.",ar:"٢. صعّد تورم الرقبة فوراً مع متابعة فحوص صدر وقلب وبطن."},
   {en:"3. Check limbs, pupils and neurology, skin and back, in the same fixed order.",ar:"٣. افحص الأطراف والحدقتين والأعصاب والجلد والظهر بالترتيب الثابت نفسه."},
   {en:"4. Record findings systematically and repeat after any intervention.",ar:"٤. سجّل النتائج بانتظام وكرر بعد أي تدخل."}],
  mistakes: [
   {en:"Starting at the wound and never completing the sequence.",ar:"البدء عند الجرح وعدم إكمال التسلسل أبداً."},
   {en:"Recording pupils as 'fine' without size, equality and reaction.",ar:"تسجيل الحدقتين «جيدة» دون حجم وتساوٍ وتفاعل."},
   {en:"Skipping the back and pressure areas on a postoperative patient.",ar:"تخطي الظهر ومناطق الضغط عند مريض بعد جراحة."}],
  escalate: [
   {en:"Stridor, drooling, expanding neck swelling or falling saturation.",ar:"صرير أو سيلان لعاب أو تورم رقبة متسع أو تشبع هابط."},
   {en:"New weakness, unequal pupils, or falling consciousness.",ar:"ضعف جديد أو حدقتان غير متساويتين أو وعي هابط."},
   {en:"Bleeding, severe pain, or a cold pale limb.",ar:"نزيف أو ألم شديد أو طرف بارد شاحب."}],
  selfCheck: [
   {q:"When is a head-to-toe assessment done?",qAr:"متى يُجرى فحص رأس لقدم؟",a:"On admission, at shift start for unstable patients, and on any reported change.",aAr:"عند الدخول وبدء وردية لغير المستقرين وعند أي تغيّر مبلغ."},
   {q:"Why does hoarseness after neck surgery matter?",qAr:"لماذا تهم البحة بعد جراحة رقبة؟",a:"With drooling it threatens the airway and needs immediate escalation.",aAr:"مع سيلان اللعاب تهدد مجرى الهواء وتحتاج تصعيداً فورياً."}]}},
"NV-L04-009": { caseStudy: {
  patient: "Mrs Hala, 72, now sleeps on three pillows, wakes gasping at night, and has pitting ankle oedema and a raised jugular venous pressure.",
  patientAr: "السيدة هالة، ٧٢ سنة، تنام الآن على ثلاث وسائد وتستيقظ لاهثة ليلاً ولديها وذمة كاحل غائرة وضغط وريدي وداجي مرتفع.",
  vitals: [{label:"Respiratory rate",labelAr:"معدل التنفس",value:"24/min"},{label:"Oxygen saturation",labelAr:"تشبع الأكسجين",value:"93% on air"},{label:"Pulse",labelAr:"النبض",value:"104/min"}],
  reasoningEn: "Ask about orthopnoea, night-time gasping and exercise tolerance — what she can no longer do measures cardiac reserve. Record hypertension, diabetes, smoking and kidney disease as risk modifiers. Jugular venous pressure is measured at 45 degrees, a displaced apical impulse suggests enlargement, and oedema needs grade and extent.",
  reasoningAr: "اسأل عن ضيق النفس الاضطجاعي واللهاث الليلي وتحمل الجهد — ما لم تعد تستطيع فعله يقيس احتياطي القلب. سجّل ارتفاع الضغط والسكري والتدخين ومرض الكلى معدّلات خطر. الضغط الوريدي الوداجي يُقاس عند ٤٥ درجة، ونبضة قمية منزاحة توحي بتضخم، والوذمة تحتاج درجة ومدى.",
  steps: [
   {en:"1. Sit her up, assess breathing, saturation, pulse, blood pressure and chest sounds.",ar:"١. أجلسها وقيّم التنفس والتشبع والنبض وضغط الدم وأصوات الصدر."},
   {en:"2. Measure jugular venous pressure at 45 degrees and locate the apical impulse.",ar:"٢. قِس الضغط الوريدي الوداجي عند ٤٥ درجة وحدد النبضة القمية."},
   {en:"3. Grade and record oedema extent, daily weight, intake and urine output.",ar:"٣. درّج وسجّل مدى الوذمة والوزن اليومي والداخل وكمية البول."},
   {en:"4. Escalate breathlessness and give prescribed oxygen and therapy as directed.",ar:"٤. صعّد ضيق النفس وأعطِ الأكسجين والعلاج الموصوف كما وُجّه."}],
  mistakes: [
   {en:"Recording 'oedema present' with no grade or extent.",ar:"تسجيل «وذمة موجودة» دون درجة أو مدى."},
   {en:"Measuring jugular venous pressure flat and calling it raised.",ar:"قياس الضغط الوريدي الوداجي مسطحاً وتسميته مرتفعاً."},
   {en:"Asking about chest pain but never exercise tolerance.",ar:"السؤال عن ألم صدر دون تحمل جهد أبداً."}],
  escalate: [
   {en:"Breathlessness at rest, pink frothy sputum, or falling saturation.",ar:"ضيق نفس عند الراحة أو بلغم وردي رغوي أو تشبع هابط."},
   {en:"Chest pain, severe palpitations, or fainting.",ar:"ألم صدر أو خفقان شديد أو إغماء."},
   {en:"Rapid weight gain, falling urine output, or worsening oedema.",ar:"زيادة وزن سريعة أو نقص بول أو وذمة متفاقمة."}],
  selfCheck: [
   {q:"At what angle is jugular venous pressure measured?",qAr:"عند أي زاوية يُقاس الضغط الوريدي الوداجي؟",a:"45 degrees.",aAr:"٤٥ درجة."},
   {q:"What does a displaced apical impulse suggest?",qAr:"بمَ توحي نبضة قمية منزاحة؟",a:"Cardiac enlargement.",aAr:"تضخم القلب."}]}},
"NV-L04-010": { caseStudy: {
  patient: "A student listens only at the apex of Mr Samy’s chest and reports 'heart sounds normal' without identifying S1 and S2.",
  patientAr: "طالبة تستمع فقط عند قمة صدر السيد سامي وتبلغ «أصوات قلب طبيعية» دون تحديد S1 وS2.",
  vitals: [{label:"Pulse",labelAr:"النبض",value:"82/min regular"},{label:"Blood pressure",labelAr:"ضغط الدم",value:"128/78 mmHg"}],
  reasoningEn: "Aortic is right second space, pulmonic left second, mitral fifth space at the midclavicular line — same order every time so change stands out. S1 is atrioventricular valve closure, loudest at the apex; S2 is semilunar closure, loudest at the base, and a physiological split of S2 widens on inspiration.",
  reasoningAr: "الأبهري مسافة ثانية يمنى والرئوي ثانية يسرى والتاجي خامسة عند خط منتصف الترقوة — ترتيب نفسه كل مرة ليبرز التغيّر. S1 إغلاق صمامات أذينية بطينية، أعلاه عند القمة؛ وS2 إغلاق هلالية، أعلاه عند القاعدة، وانقسام S2 الفسيولوجي يتسع مع الشهيق.",
  steps: [
   {en:"1. Position, expose respectfully, quiet room, and listen in the same order every time.",ar:"١. ضع المريض واكشف باحترام وغرفة هادئة واستمع بالترتيب نفسه كل مرة."},
   {en:"2. Identify S1 at the apex and S2 at the base before judging extra sounds.",ar:"٢. حدد S1 عند القمة وS2 عند القاعدة قبل الحكم على أصوات إضافية."},
   {en:"3. Use diaphragm for high-pitched and bell lightly for low-pitched sounds.",ar:"٣. استخدم الغشاء لعالية الحدة والجرس بخفة للمنخفضة."},
   {en:"4. Record rate, rhythm, S1/S2, any murmur timing and where it is loudest.",ar:"٤. سجّل المعدل والإيقاع وS1/S2 وتوقيت أي نفخة وأين أعلاها."}],
  mistakes: [
   {en:"Listening through clothing in a noisy bay.",ar:"الاستماع عبر ملابس في عنبر صاخب."},
   {en:"Calling every split S2 abnormal without checking inspiration.",ar:"تسمية كل انقسام S2 غير طبيعي دون فحص الشهيق."},
   {en:"Reporting 'normal' without identifying the two sounds.",ar:"الإبلاغ «طبيعي» دون تحديد الصوتين."}],
  escalate: [
   {en:"New murmur with fever, breathlessness or chest pain.",ar:"نفخة جديدة مع حمى أو ضيق نفس أو ألم صدر."},
   {en:"Irregular rhythm with dizziness or collapse.",ar:"إيقاع غير منتظم مع دوخة أو انهيار."},
   {en:"Extra sounds with signs of heart failure.",ar:"أصوات إضافية مع علامات فشل قلب."}],
  selfCheck: [
   {q:"Where are S1 and S2 loudest, and what closes for each?",qAr:"أين أعلى S1 وS2، وما ينغلق لكل؟",a:"S1 atrioventricular closure at the apex; S2 semilunar closure at the base.",aAr:"S1 إغلاق أذيني بطيني عند القمة؛ وS2 إغلاق هلالي عند القاعدة."},
   {q:"Where is the mitral area?",qAr:"أين المنطقة التاجية؟",a:"Fifth intercostal space at the midclavicular line.",aAr:"المسافة الوربية الخامسة عند خط منتصف الترقوة."}]}},
"cardio-01": {
 caseStudy: {
  patient: "Mrs Nadia, 66, has a weak, thready radial pulse on the left and a stronger pulse on the right after a procedure on her left arm.",
  patientAr: "السيدة نادية، ٦٦ سنة، لديها نبض كعبري ضعيف خيطي أيسر ونبض أقوى أيمن بعد إجراء على ذراعها اليسرى.",
  vitals: [{label:"Pulse right",labelAr:"نبض أيمن",value:"2+ regular"},{label:"Pulse left",labelAr:"نبض أيسر",value:"1+ weak"},{label:"Hand left",labelAr:"يد يسرى",value:"Cooler, paler"}],
  reasoningEn: "S1 is AV valves closing in systole, S2 semilunar valves closing in diastole; listen at the apex for S1 and base for S2 across five areas — aortic, pulmonic, Erb’s point, tricuspid, mitral — patient at 30 to 45 degrees in a quiet room. Grade pulses 0 absent to 4+ bounding and compare sides.",
  reasoningAr: "S1 إغلاق صمامات أذينية بطينية في الانقباض وS2 هلالية في الانبساط؛ استمع عند القمة لـS1 والقاعدة لـS2 عبر خمس مناطق — أبهري، رئوي، نقطة إرب، ثلاثي الشرفات، تاجي — والمريض عند ٣٠ إلى ٤٥ درجة في غرفة هادئة. درّج النبض ٠ غائب إلى ٤+ نابض بقوة وقارن الجانبين.",
  steps: [
   {en:"1. Sit her at 30 to 45 degrees, quiet room, diaphragm for high-pitched and bell for low-pitched sounds.",ar:"١. أجلسها عند ٣٠ إلى ٤٥ درجة وغرفة هادئة وغشاء لعالية الحدة وجرس للمنخفضة."},
   {en:"2. Listen systematically through all five areas, identifying S1 and S2.",ar:"٢. استمع بانتظام عبر المناطق الخمس محدداً S1 وS2."},
   {en:"3. Palpate peripheral pulses bilaterally, grade 0 to 4+, and compare colour, warmth and capillary refill.",ar:"٣. اجس النبض المحيطي ثنائياً ودرّج ٠ إلى ٤+ وقارن اللون والدفء وإعادة امتلاء الشعيرات."},
   {en:"4. Escalate the asymmetric weak pulse and cool pale hand promptly.",ar:"٤. صعّد النبض الضعيف غير المتماثل واليد الباردة الشاحبة بسرعة."}],
  mistakes: [
   {en:"Grading pulses without recording site or side.",ar:"تدريج نبض دون تسجيل موقع أو جانب."},
   {en:"Listening in one area only and missing a murmur elsewhere.",ar:"الاستماع في منطقة واحدة فقط وفوات نفخة في مكان آخر."},
   {en:"Using your thumb to feel a pulse and counting your own.",ar:"استخدام إبهامك لجس نبض وعدّ نبضك."}],
  escalate: [
   {en:"Absent pulse with a cold, pale, painful limb.",ar:"نبض غائب مع طرف بارد شاحب مؤلم."},
   {en:"New murmur with fever, chest pain or breathlessness.",ar:"نفخة جديدة مع حمى أو ألم صدر أو ضيق نفس."},
   {en:"Bounding pulses with severe breathlessness or confusion.",ar:"نبض نابض بقوة مع ضيق نفس شديد أو تشوش."}],
  selfCheck: [
   {q:"What do S1 and S2 represent?",qAr:"ماذا يمثل S1 وS2؟",a:"S1 AV valves close in systole; S2 semilunar valves close in diastole.",aAr:"S1 إغلاق أذيني بطيني في الانقباض؛ وS2 هلالي في الانبساط."},
   {q:"How are pulses graded?",qAr:"كيف يُدرّج النبض؟",a:"0 absent to 4+ bounding, recorded with site and side.",aAr:"٠ غائب إلى ٤+ نابض بقوة، مسجلاً مع الموقع والجانب."}]},
 learningObjectives: ["Identify S1 and S2 and where each is loudest","Listen systematically through the five cardiac areas","Palpate and grade peripheral pulses 0 to 4+","Recognise and escalate cardiac red flags"],
 summary: "S1 marks AV valve closure in systole and S2 semilunar closure in diastole, heard best at apex and base respectively across five areas with the patient at 30 to 45 degrees. Pulses are graded 0 to 4+ and compared side to side, because asymmetry is a red flag.",
 references: ["Jarvis Physical Examination and Health Assessment","Brunner & Suddarth’s Textbook of Medical-Surgical Nursing","Lewis’s Medical-Surgical Nursing"]},
"cardio-02": {
 caseStudy: {
  patient: "Mr Omar, 71, feels palpitations and light-headedness; the monitor shows an irregularly irregular rhythm with no distinct P waves.",
  patientAr: "السيد عمر، ٧١ سنة، يشعر بخفقان وخفة رأس؛ والمراقب يُظهر إيقاعاً غير منتظم بغير انتظام دون موجات P مميزة.",
  vitals: [{label:"Pulse",labelAr:"النبض",value:"132/min irregular"},{label:"Blood pressure",labelAr:"ضغط الدم",value:"104/68 mmHg"},{label:"Symptoms",labelAr:"الأعراض",value:"Palpitations, light-headed"}],
  reasoningEn: "Read in order: rate, rhythm, P wave, PR interval, QRS, ST segment, T wave — normal is regular, P before every QRS, narrow QRS. Irregularly irregular with no distinct P waves fits atrial fibrillation. Always compare the tracing with the patient; potassium disturbance also changes the ECG.",
  reasoningAr: "اقرأ بالترتيب: معدل، إيقاع، موجة P، فترة PR، QRS، قطعة ST، موجة T — الطبيعي منتظم وP قبل كل QRS وQRS ضيق. غير منتظم بغير انتظام دون P مميزة يناسب رجفاناً أذينياً. قارن التخطيط بالمريض دائماً؛ واضطراب البوتاسيوم يغيّر التخطيط أيضاً.",
  steps: [
   {en:"1. Assess the patient first: airway, breathing, circulation, chest pain, consciousness.",ar:"١. قيّم المريض أولاً: مجرى هواء وتنفس ودورة وألم صدر ووعي."},
   {en:"2. Obtain a 12-lead ECG as directed and read it in the six-step order.",ar:"٢. احصل على تخطيط ١٢ مسرى كما وُجّه واقرأه بترتيب الخطوات الست."},
   {en:"3. Escalate fast irregular rhythm with symptoms and monitor continuously.",ar:"٣. صعّد إيقاعاً سريعاً غير منتظم مع أعراض وراقب باستمرار."},
   {en:"4. Check prescribed blood tests including potassium and document rhythm and symptoms together.",ar:"٤. تحقق من تحاليل دم موصوفة بما فيها البوتاسيوم ووثّق الإيقاع والأعراض معاً."}],
  mistakes: [
   {en:"Treating the monitor while ignoring a symptomatic patient.",ar:"علاج المراقب مع تجاهل مريض بأعراض."},
   {en:"Calling every irregular rhythm atrial fibrillation without checking P waves and QRS width.",ar:"تسمية كل إيقاع غير منتظم رجفاناً أذينياً دون فحص P وعرض QRS."},
   {en:"Missing ST changes because you stopped at rate and rhythm.",ar:"فوات تغيّرات ST لأنك توقفت عند المعدل والإيقاع."}],
  escalate: [
   {en:"Fast wide-complex rhythm — possible ventricular tachycardia, can collapse the patient.",ar:"إيقاع سريع واسع المركب — تسرع بطيني محتمل قد ينهار بالمريض."},
   {en:"P waves and QRS marching independently — complete heart block.",ar:"موجات P وQRS تسير مستقلة — حصار قلب كامل."},
   {en:"ST elevation or depression with chest pain, or falling blood pressure.",ar:"ارتفاع أو هبوط ST مع ألم صدر أو هبوط ضغط دم."}],
  selfCheck: [
   {q:"State the systematic ECG reading order.",qAr:"اذكر ترتيب قراءة التخطيط المنتظم.",a:"Rate, rhythm, P wave, PR interval, QRS, ST segment, T wave.",aAr:"معدل، إيقاع، موجة P، فترة PR، QRS، قطعة ST، موجة T."},
   {q:"What pattern suggests atrial fibrillation?",qAr:"أي نمط يوحي برجفان أذيني؟",a:"Irregularly irregular rhythm with no distinct P waves.",aAr:"إيقاع غير منتظم بغير انتظام دون موجات P مميزة."}]},
 learningObjectives: ["Read an ECG strip systematically in six steps","Recognise atrial fibrillation, ventricular tachycardia and complete heart block","Relate potassium disturbance to ECG changes","Escalate ST changes and unstable rhythms promptly"],
 summary: "A systematic read — rate, rhythm, P, PR, QRS, ST, T — separates normal sinus rhythm from atrial fibrillation, wide-complex ventricular tachycardia and complete heart block. The tracing is always compared with the patient, and ST changes or instability are escalated immediately.",
 references: ["Lewis’s Medical-Surgical Nursing","Brunner & Suddarth’s Textbook of Medical-Surgical Nursing","Jarvis Physical Examination and Health Assessment"]},
"NV-L04-011": { caseStudy: {
  patient: "Mrs Dina, 64, with pneumonia, is using neck muscles to breathe; an hour later she looks quieter but is drowsy and barely moving air.",
  patientAr: "السيدة دينا، ٦٤ سنة، بالتهاب رئوي، تستخدم عضلات رقبة للتنفس؛ وبعد ساعة تبدو أهدأ لكنها نعسانة وتحرّك هواء بالكاد.",
  vitals: [{label:"Respiratory rate",labelAr:"معدل التنفس",value:"30/min then 14/min shallow"},{label:"Oxygen saturation",labelAr:"تشبع الأكسجين",value:"91% on oxygen"},{label:"Mental state",labelAr:"الحالة العقلية",value:"Drowsy"}],
  reasoningEn: "Count for a full minute before touching the patient. Accessory muscle use, retractions and nasal flaring mean increased work — and loss of accessory muscle use in exhaustion is deterioration, not improvement. Fremitus rises over consolidation and falls over fluid or air; tracheal deviation is a red flag.",
  reasoningAr: "عدّ لدقيقة كاملة قبل لمس المريضة. استخدام عضلات مساعدة وانكماشات وتوهج أنف يعني عملاً متزايداً — وفقدان استخدام العضلات المساعدة في الإنهاك تدهور لا تحسن. الاهتزاز اللمسي يرتفع فوق تصلب وينخفض فوق سائل أو هواء؛ وانحراف القصبة علامة حمراء.",
  steps: [
   {en:"1. Count rate for a full minute, assess effort, depth, colour, speech and mental state.",ar:"١. عدّ المعدل لدقيقة كاملة وقيّم الجهد والعمق واللون والكلام والحالة العقلية."},
   {en:"2. Inspect and palpate chest expansion, trachea position and fremitus side to side.",ar:"٢. عاين واجس توسع الصدر وموضع القصبة والاهتزاز جانباً لجانب."},
   {en:"3. Ask about cough and sputum: amount, colour, blood, and what triggers it.",ar:"٣. اسأل عن السعال والبلغم: كمية ولون ودم وما يحفزه."},
   {en:"4. Escalate exhaustion and drowsiness immediately; sit up and give prescribed oxygen.",ar:"٤. صعّد الإنهاك والنعاس فوراً؛ أجلسها وأعطِ أكسجيناً موصوفاً."}],
  mistakes: [
   {en:"Calling a quieter exhausted patient 'settled'.",ar:"تسمية مريضة منهكة أهدأ «مستقرة»."},
   {en:"Counting respirations while talking to the patient, changing the rate.",ar:"عدّ التنفس أثناء الحديث مع المريضة مغيراً المعدل."},
   {en:"Recording saturation without rate, effort or mental state.",ar:"تسجيل تشبع دون معدل أو جهد أو حالة عقلية."}],
  escalate: [
   {en:"Exhaustion, drowsiness, cyanosis, or inability to speak in sentences.",ar:"إنهاك أو نعاس أو زرقة أو عجز عن كلام بجمل."},
   {en:"Tracheal deviation, absent breath sounds one side, or severe chest pain.",ar:"انحراف قصبة أو غياب أصوات تنفس جانباً أو ألم صدر شديد."},
   {en:"Coughing blood or saturation falling despite oxygen.",ar:"سعال دم أو تشبع هابط رغم الأكسجين."}],
  selfCheck: [
   {q:"Why is loss of accessory muscle use dangerous?",qAr:"لماذا فقدان استخدام العضلات المساعدة خطير؟",a:"In exhaustion it signals deterioration, not improvement.",aAr:"في الإنهاك يشير لتدهور لا تحسن."},
   {q:"How does fremitus change over consolidation versus fluid?",qAr:"كيف يتغير الاهتزاز اللمسي فوق تصلب مقابل سائل؟",a:"It rises over consolidation and falls over fluid or air.",aAr:"يرتفع فوق تصلب وينخفض فوق سائل أو هواء."}]}},
"NV-L04-012": { caseStudy: {
  patient: "A student listens to Mr Adel’s chest through his gown, front only, and reports 'lungs clear' while crackles sit at both bases behind.",
  patientAr: "طالبة تستمع لصدر السيد عادل عبر ثوبه من الأمام فقط وتبلغ «رئتين صافيتين» بينما فرقعات عند القاعدتين خلفاً.",
  vitals: [{label:"Respiratory rate",labelAr:"معدل التنفس",value:"22/min"},{label:"Oxygen saturation",labelAr:"تشبع الأكسجين",value:"94% on air"}],
  reasoningEn: "Apices to bases, anterior then posterior, always side to side, one full inspiration and expiration at every site, mouth breathing for clarity. Vesicular sounds fill most of the lung with longer inspiration; bronchovesicular sit near sternum and between scapulae; bronchial sounds peripherally mean consolidated lung.",
  reasoningAr: "قمم لقواعد وأمامي ثم خلفي ودائماً جانب لجانب وشهيق وزفير كاملان عند كل موقع وتنفس فم للوضوح. الأصوات الحويصلية تملأ معظم الرئة بشهيق أطول؛ والقصبية الحويصلية قرب القص وبين لوحي الكتف؛ والقصبية محيطياً تعني رئة متصلبة.",
  steps: [
   {en:"1. Sit him up, expose respectfully, warm the diaphragm, and ask for mouth breathing.",ar:"١. أجلسه واكشف باحترام ودفّئ الغشاء واطلب تنفس فم."},
   {en:"2. Listen apices to bases, anterior then posterior, comparing side to side at each level.",ar:"٢. استمع قمماً لقواعد وأمامياً ثم خلفياً مقارناً جانباً لجانب عند كل مستوى."},
   {en:"3. Hear one full breath cycle per site and name sounds by type and location.",ar:"٣. اسمع دورة تنفس كاملة لكل موقع وسمِّ الأصوات بنوع وموقع."},
   {en:"4. Record, repeat after treatment or position change, and escalate new crackles with breathlessness.",ar:"٤. سجّل وكرر بعد علاج أو تغيّر وضعية وصعّد فرقعات جديدة مع ضيق نفس."}],
  mistakes: [
   {en:"Listening through clothing or only anteriorly.",ar:"الاستماع عبر ملابس أو أمامياً فقط."},
   {en:"Moving on mid-breath and missing end-inspiratory crackles.",ar:"الانتقال منتصف تنفس وفوات فرقعات نهاية الشهيق."},
   {en:"Calling bronchial sounds at the periphery normal.",ar:"تسمية أصوات قصبية محيطية طبيعية."}],
  escalate: [
   {en:"New crackles with breathlessness, pink froth, or falling saturation.",ar:"فرقعات جديدة مع ضيق نفس أو رغوة وردية أو تشبع هابط."},
   {en:"Absent breath sounds on one side with distress.",ar:"غياب أصوات تنفس جانباً مع ضائقة."},
   {en:"Wheeze with inability to speak or exhaustion.",ar:"صفير مع عجز عن كلام أو إنهاك."}],
  selfCheck: [
   {q:"What listening routine do you repeat exactly?",qAr:"أي روتين استماع تكرره بالضبط؟",a:"Apices to bases, anterior then posterior, side to side, full breath each site.",aAr:"قمم لقواعد وأمامي ثم خلفي وجانب لجانب وتنفس كامل كل موقع."},
   {q:"What do peripheral bronchial sounds mean?",qAr:"ماذا تعني أصوات قصبية محيطية؟",a:"Consolidated lung transmitting central sounds outward.",aAr:"رئة متصلبة تنقل أصواتاً مركزية للخارج."}]}},
"NV-L04-013": { caseStudy: {
  patient: "Mr George, 58, after a head injury, was conversing an hour ago; now he opens eyes to voice, mutters words, and withdraws from pain.",
  patientAr: "السيد جورج، ٥٨ سنة، بعد إصابة رأس، كان يتحادث قبل ساعة؛ الآن يفتح عينيه للصوت ويتمتم كلمات وينسحب من الألم.",
  vitals: [{label:"Eyes",labelAr:"العينان",value:"Opens to voice"},{label:"Verbal",labelAr:"اللفظي",value:"Inappropriate words"},{label:"Motor",labelAr:"الحركي",value:"Withdraws from pain"}],
  reasoningEn: "Consciousness changes before other neurological signs, and new confusion is deterioration until proven otherwise. Score eyes 4 to 1, verbal 5 to 1, motor 6 to 1, recording components with the total always; an intubated patient scores verbal 1T. Assess voice, then pain, then no response in order.",
  reasoningAr: "الوعي يتغير قبل علامات عصبية أخرى، والتشوش الجديد تدهور حتى يثبت العكس. قيّم عينين ٤ إلى ١ ولفظي ٥ إلى ١ وحركي ٦ إلى ١ مسجلاً المكونات مع المجموع دائماً؛ ومريض منبّب لفظي 1T. قيّم صوتاً ثم ألماً ثم لا استجابة بالترتيب.",
  steps: [
   {en:"1. Assess airway and breathing, then score each GCS component separately and total it.",ar:"١. قيّم مجرى الهواء والتنفس ثم قيّم كل مكوّن GCS منفصلاً واجمعه."},
   {en:"2. Check pupils size, equality and reaction, limb power and glucose as directed.",ar:"٢. افحص حجم الحدقتين وتساويهما وتفاعلهما وقوة الأطراف والسكر كما وُجّه."},
   {en:"3. Escalate the fall from conversing immediately with component scores and trend.",ar:"٣. صعّد الهبوط من التحادث فوراً بدرجات مكونات واتجاه."},
   {en:"4. Repeat observations frequently and document exact responses, not just a total.",ar:"٤. كرر الملاحظات بتكرار ووثّق استجابات دقيقة لا مجموعاً فقط."}],
  mistakes: [
   {en:"Recording only a total with no components.",ar:"تسجيل مجموع فقط دون مكونات."},
   {en:"Scoring verbal normally for an intubated patient instead of 1T.",ar:"تقييم لفظي طبيعياً لمريض منبّب بدل 1T."},
   {en:"Attributing new confusion to tiredness without escalation.",ar:"عزو تشوش جديد لتعب دون تصعيد."}],
  escalate: [
   {en:"Any fall in GCS, unequal or unreactive pupils, or seizure.",ar:"أي هبوط GCS أو حدقتان غير متساويتين أو غير متفاعلتين أو نوبة."},
   {en:"Vomiting, severe headache, clear fluid from nose or ear.",ar:"قيء أو صداع شديد أو سائل صافٍ من أنف أو أذن."},
   {en:"Weakness one side, slurred speech, or facial droop.",ar:"ضعف جانب أو كلام متعثر أو تدلي وجه."}],
  selfCheck: [
   {q:"What are the GCS component ranges?",qAr:"ما نطاقات مكونات GCS؟",a:"Eyes 4 to 1, verbal 5 to 1, motor 6 to 1.",aAr:"عينان ٤ إلى ١ ولفظي ٥ إلى ١ وحركي ٦ إلى ١."},
   {q:"How is verbal scored when intubated?",qAr:"كيف يُقيّم اللفظي عند التنبيب؟",a:"Verbal 1T, recorded with the other components.",aAr:"لفظي 1T مسجلاً مع المكونات الأخرى."}]}},
"NV-L04-014": { caseStudy: {
  patient: "Mrs Mona, 63, has a drooping left eyelid, the eye turned outward and down, and double vision; facial feeling is normal.",
  patientAr: "السيدة منى، ٦٣ سنة، لديها تدلي جفن أيسر وعين منحرفة للخارج والأسفل ورؤية مزدوجة؛ وإحساس الوجه طبيعي.",
  vitals: [{label:"Eye",labelAr:"العين",value:"Ptosis, down and out"},{label:"Vision",labelAr:"الرؤية",value:"Double"},{label:"Face sensation",labelAr:"إحساس الوجه",value:"Intact"}],
  reasoningEn: "Each of twelve nerves can be screened with a simple request: III, IV and VI move the eye, V and VII serve the face, and sensory, motor or mixed tells you what to test. H-pattern movement screens III, IV and VI together; a drooping lid with outward-downward eye suggests III palsy.",
  reasoningAr: "كل عصب من اثني عشر يمكن فحصه بطلب بسيط: III وIV وVI تحرك العين، وV وVII يخدمان الوجه، وحسي أو حركي أو مختلط يخبرك ما تختبر. حركة نمط H تفحص III وIV وVI معاً؛ وتدلي جفن مع عين للخارج والأسفل يوحي بشلل III.",
  steps: [
   {en:"1. Screen vision, pupils and H-pattern eye movements, noting diplopia direction.",ar:"١. افحص الرؤية والحدقتين وحركات عين نمط H ملاحظاً اتجاه الازدواج."},
   {en:"2. Test facial sensation over all three divisions of V and facial movement for VII.",ar:"٢. اختبر إحساس وجه عبر أقسام V الثلاثة وحركة وجه لـVII."},
   {en:"3. Continue VII to XII: hearing, swallow, gag as appropriate, shoulder shrug, tongue movement.",ar:"٣. تابع VII إلى XII: سمع وبلع ومنعكس قيء كما يناسب ورفع كتف وحركة لسان."},
   {en:"4. Escalate new III palsy findings and protect her from falls with double vision.",ar:"٤. صعّد نتائج شلل III جديد واحمِها من سقوط مع رؤية مزدوجة."}],
  mistakes: [
   {en:"Testing eye movement in one direction only.",ar:"اختبار حركة عين في اتجاه واحد فقط."},
   {en:"Checking facial movement but not sensation in all three V divisions.",ar:"فحص حركة وجه دون إحساس في أقسام V الثلاثة."},
   {en:"Recording 'cranial nerves intact' after testing only pupils.",ar:"تسجيل «أعصاب قحفية سليمة» بعد فحص حدقتين فقط."}],
  escalate: [
   {en:"New ptosis with a dilated pupil, severe headache, or vomiting.",ar:"تدلي جديد مع حدقة متسعة أو صداع شديد أو قيء."},
   {en:"Facial droop with limb weakness or speech change.",ar:"تدلي وجه مع ضعف طرف أو تغيّر كلام."},
   {en:"Choking, drooling, or weak cough suggesting swallow failure.",ar:"اختناق أو سيلان لعاب أو سعال ضعيف يوحي بفشل بلع."}],
  selfCheck: [
   {q:"Which nerves move the eye, and how are they screened together?",qAr:"أي أعصاب تحرك العين، وكيف تُفحص معاً؟",a:"III, IV and VI, screened by H-pattern eye movement.",aAr:"III وIV وVI تُفحص بحركة عين نمط H."},
   {q:"What suggests a III nerve palsy?",qAr:"ما يوحي بشلل عصب III؟",a:"Drooping lid with the eye turned outward and downward.",aAr:"تدلي جفن مع عين منحرفة للخارج والأسفل."}]}},
"NV-L04-015": { caseStudy: {
  patient: "A student palpates Mr Ibrahim’s distended abdomen first, then auscultates and hears almost nothing, while he lies flat and tense.",
  patientAr: "طالب يجس بطن السيد إبراهيم المنتفخ أولاً ثم يستمع فيسمع بالكاد شيئاً، بينما هو مستلقٍ مسطح ومتوتر.",
  vitals: [{label:"Pulse",labelAr:"النبض",value:"104/min"},{label:"Abdomen",labelAr:"البطن",value:"Distended, tense"},{label:"Pain",labelAr:"الألم",value:"6/10"}],
  reasoningEn: "Abdomen changes the usual order: inspect, auscultate, percuss, palpate — hearing before touching, because palpation alters bowel sounds. Supine with knees bent relaxes the wall, same quadrant order every time. A rigid abdomen not moving with breathing suggests peritonitis; cough reveals a hernia.",
  reasoningAr: "البطن يغيّر الترتيب المعتاد: عاين واستمع واقرع واجس — السمع قبل اللمس لأن الجس يغيّر أصوات الأمعاء. استلقاء مع ركب مثنية يرخي الجدار وترتيب أرباع نفسه كل مرة. بطن متصلب لا يتحرك مع التنفس يوحي بالتهاب صفاق؛ والسعال يكشف فتقاً.",
  steps: [
   {en:"1. Position supine, knees bent, bladder emptied, warm hands, explain each step.",ar:"١. ضعه مستلقياً وركب مثنية ومثانة فارغة ويدين دافئتين واشرح كل خطوة."},
   {en:"2. Inspect contour, movement, veins and scars; note direction of flow in dilated veins.",ar:"٢. عاين الشكل والحركة والأوردة والندوب؛ ولاحظ اتجاه تدفق في أوردة متسعة."},
   {en:"3. Auscultate bowel sounds and bruits before percussion and light-then-deep palpation, tender area last.",ar:"٣. استمع لأصوات أمعاء ونفخات قبل قرع وجس خفيف ثم عميق والمنطقة المؤلمة أخيراً."},
   {en:"4. Ask him to cough for hernia, record quadrant findings, and escalate rigidity.",ar:"٤. اطلب سعالاً لفتق وسجّل نتائج أرباع وصعّد التصلب."}],
  mistakes: [
   {en:"Palpating before auscultating and altering bowel sounds.",ar:"الجس قبل الاستماع وتغيير أصوات الأمعاء."},
   {en:"Examining with legs straight and a full bladder.",ar:"الفحص بساقين مستقيمتين ومثانة ممتلئة."},
   {en:"Deep palpation of the tender area first.",ar:"جس عميق للمنطقة المؤلمة أولاً."}],
  escalate: [
   {en:"Rigid abdomen, rebound tenderness, or severe increasing pain.",ar:"بطن متصلب أو إيلام ارتدادي أو ألم شديد متزايد."},
   {en:"Vomiting blood, black stool, or no stool/flatus with distension.",ar:"قيء دم أو براز أسود أو لا براز/غاز مع انتفاخ."},
   {en:"Fever, rapid pulse, confusion, or falling blood pressure.",ar:"حمى أو نبض سريع أو تشوش أو هبوط ضغط دم."}],
  selfCheck: [
   {q:"What is the abdominal assessment order and why?",qAr:"ما ترتيب تقييم البطن ولماذا؟",a:"Inspect, auscultate, percuss, palpate — hearing before touching alters sounds.",aAr:"عاين واستمع واقرع واجس — السمع قبل لمس يغيّر الأصوات."},
   {q:"What suggests peritonitis on inspection?",qAr:"ما يوحي بالتهاب صفاق عند المعاينة؟",a:"A rigid abdomen that does not move with breathing.",aAr:"بطن متصلب لا يتحرك مع التنفس."}]}},
"NV-L04-016": { caseStudy: {
  patient: "Mrs Amal, 70, after knee surgery, lifts her leg against gravity but not against resistance, and pain limits her bending.",
  patientAr: "السيدة أمل، ٧٠ سنة، بعد جراحة ركبة، ترفع ساقها ضد الجاذبية لا ضد مقاومة، والألم يحد ثنيها.",
  vitals: [{label:"Strength",labelAr:"القوة",value:"Antigravity only"},{label:"Pain",labelAr:"الألم",value:"5/10 on movement"},{label:"Swelling",labelAr:"التورم",value:"Operated knee greater"}],
  reasoningEn: "Inspect, palpate, then active before passive movement, comparing sides for swelling and wasting; function at home is the outcome that matters. Strength grades zero to five, three means antigravity only. Passive greater than active points to tendon or muscle; record pain-limited movement as pain-limited, not weak.",
  reasoningAr: "عاين واجس ثم نشط قبل سلبي مقارناً جانبين لتورم وهزال؛ والوظيفة بالبيت النتيجة المهمة. القوة درجات صفر لخمسة وثلاثة تعني ضد جاذبية فقط. سلبي أكبر من نشط يشير لوتر أو عضلة؛ وسجّل حركة محدودة بالألم كذلك لا ضعيفة.",
  steps: [
   {en:"1. Inspect and palpate both legs for swelling, wasting, warmth and alignment.",ar:"١. عاين واجس الساقين لتورم وهزال ودفء ومحاذاة."},
   {en:"2. Test active range first, then passive, grading strength zero to five.",ar:"٢. اختبر مدى نشطاً أولاً ثم سلبياً مدرجاً قوة صفر لخمسة."},
   {en:"3. Record pain-limited movement honestly and assess gait and falls risk before mobilising.",ar:"٣. سجّل حركة محدودة بالألم بصدق وقيّم مشية وخطر سقوط قبل تحريك."},
   {en:"4. Ask what she must do at home — stairs, toilet, cooking — and plan toward that.",ar:"٤. اسأل ما يجب أن تفعله بالبيت — سلالم ومرحاض وطبخ — وخطط لذلك."}],
  mistakes: [
   {en:"Recording pain-limited movement as weakness.",ar:"تسجيل حركة محدودة بالألم كضعف."},
   {en:"Testing passive movement only and missing tendon problems.",ar:"اختبار حركة سلبية فقط وفوات مشكلات وتر."},
   {en:"Mobilising without assessing gait and falls risk.",ar:"تحريك دون تقييم مشية وخطر سقوط."}],
  escalate: [
   {en:"Hot, red, severely painful joint with fever.",ar:"مفصل ساخن أحمر مؤلم بشدة مع حمى."},
   {en:"Calf swelling and pain, chest pain, or breathlessness.",ar:"تورم وألم ربلة أو ألم صدر أو ضيق نفس."},
   {en:"New inability to move a limb or foot drop.",ar:"عجز جديد عن تحريك طرف أو سقوط قدم."}],
  selfCheck: [
   {q:"What does strength grade three mean?",qAr:"ماذا تعني قوة درجة ثلاثة؟",a:"Movement against gravity only, not resistance.",aAr:"حركة ضد الجاذبية فقط لا مقاومة."},
   {q:"Passive range greater than active points to what?",qAr:"مدى سلبي أكبر من نشط يشير لماذا؟",a:"A tendon or muscle problem rather than the joint itself.",aAr:"مشكلة وتر أو عضلة لا المفصل نفسه."}]}},
"NV-L04-017": { caseStudy: {
  patient: "Mr Wael, 78, bedbound and incontinent, has redness over the sacrum and moisture damage in the groin folds.",
  patientAr: "السيد وائل، ٧٨ سنة، طريح فراش وسلس، لديه احمرار فوق العجز وضرر رطوبة في ثنيات الأربية.",
  vitals: [{label:"Skin",labelAr:"الجلد",value:"Sacral redness; fold moisture"},{label:"Risk score",labelAr:"درجة الخطر",value:"Recorded as high"},{label:"Continence",labelAr:"التحكم",value:"Incontinent"}],
  reasoningEn: "Undress, good light, compare sides, examine every pressure area; moisture damage starts in skin folds. Describe lesions by size in centimetres, shape, colour, border and distribution — a vesicle is small and fluid-filled, a pustule contains pus — recording primary lesion and secondary change together with a validated risk score.",
  reasoningAr: "اخلع الملابس وإضاءة جيدة وقارن جانبين وافحص كل منطقة ضغط؛ ضرر الرطوبة يبدأ في ثنيات الجلد. صف آفات بحجم سنتيمترات وشكل ولون وحد وتوزيع — حويصلة صغيرة مملوءة سائل وبثرة تحتوي صديداً — مسجلاً آفة أولية وتغيّراً ثانوياً معاً مع درجة خطر معتمدة.",
  steps: [
   {en:"1. Inspect whole skin including sacrum, heels, folds and under devices, with consent and privacy.",ar:"١. افحص الجلد كله بما فيه عجز وكعبان وثنيات وتحت أجهزة بموافقة وخصوصية."},
   {en:"2. Measure and describe each lesion precisely and score pressure-injury risk.",ar:"٢. قِس وصف كل آفة بدقة ودرّج خطر إصابة ضغط."},
   {en:"3. Relieve pressure, manage moisture, protect skin, and plan repositioning.",ar:"٣. خفف ضغطاً وعالج رطوبة واحمِ جلداً وخطط إعادة وضعية."},
   {en:"4. Document, photograph only per policy and consent, and hand over skin status.",ar:"٤. وثّق وصوّر فقط بالسياسة والموافقة وسلّم حالة جلد."}],
  mistakes: [
   {en:"Inspecting only visible skin and missing sacrum and heels.",ar:"فحص جلد ظاهر فقط وفوات عجز وكعبين."},
   {en:"Calling moisture damage a pressure injury, or the reverse, without looking at distribution.",ar:"تسمية ضرر رطوبة إصابة ضغط أو العكس دون نظر توزيع."},
   {en:"Recording 'red area' with no size, colour or border.",ar:"تسجيل «منطقة حمراء» دون حجم أو لون أو حد."}],
  escalate: [
   {en:"Broken skin, blistering, black tissue, or rapidly spreading redness.",ar:"جلد مكسور أو فقاعات أو نسيج أسود أو احمرار سريع انتشار."},
   {en:"Pain, pus, odour, or fever suggesting infection.",ar:"ألم أو صديد أو رائحة أو حمى توحي بعدوى."},
   {en:"A new rash with blistering, mouth sores, or eye involvement.",ar:"طفح جديد بفقاعات أو قرح فم أو إصابة عين."}],
  selfCheck: [
   {q:"How do vesicle and pustule differ?",qAr:"كيف تختلف حويصلة وبثرة؟",a:"A vesicle is small and fluid-filled; a pustule contains pus.",aAr:"حويصلة صغيرة مملوءة سائل؛ وبثرة تحتوي صديداً."},
   {q:"Where does moisture damage start?",qAr:"أين يبدأ ضرر الرطوبة؟",a:"In skin folds.",aAr:"في ثنيات الجلد."}]}},
"NV-L04-018": { caseStudy: {
  patient: "Mrs Rania has one swollen, painful calf after a long journey; the other leg is normal and pedal pulses are hard to feel through oedema.",
  patientAr: "السيدة رانيا لديها ربلة واحدة متورمة مؤلمة بعد رحلة طويلة؛ والساق الأخرى طبيعية ونبض القدم صعب الإحساس عبر وذمة.",
  vitals: [{label:"Calf",labelAr:"الربلة",value:"Left larger, tender"},{label:"Pedal pulse",labelAr:"نبض قدم",value:"Hard to feel"},{label:"Oedema",labelAr:"الوذمة",value:"Pitting, left leg"}],
  reasoningEn: "Grade pulses 0 to 4+ with site recorded; asymmetry matters more than absolute grade, and use Doppler before concluding a pulse is absent. Oedema grades 1+ to 4+ by depth and pit duration — press over bone five seconds, record site and extent; bedbound patients collect oedema over the sacrum.",
  reasoningAr: "درّج نبضاً ٠ إلى ٤+ مع تسجيل موقع؛ عدم التماثل يهم أكثر من درجة مطلقة واستخدم دوبلر قبل استنتاج غياب نبض. الوذمة درجات ١+ إلى ٤+ بعمق ومدة حفرة — اضغط فوق عظم خمس ثوانٍ وسجّل موقعاً ومدى؛ وطريحو الفراش يجمعون وذمة فوق العجز.",
  steps: [
   {en:"1. Compare both legs: size, colour, warmth, pain, pulses graded with sites.",ar:"١. قارن الساقين: حجم ولون ودفء وألم ونبض مدرج بمواقع."},
   {en:"2. Use Doppler before calling a pedal pulse absent through oedema.",ar:"٢. استخدم دوبلر قبل تسمية نبض قدم غائباً عبر وذمة."},
   {en:"3. Grade oedema pressing over bone five seconds; record depth, site and extent.",ar:"٣. درّج وذمة ضاغطاً فوق عظم خمس ثوانٍ؛ وسجّل عمقاً وموقعاً ومدى."},
   {en:"4. Escalate one-sided swelling promptly; do not massage the calf.",ar:"٤. صعّد تورماً أحادي الجانب بسرعة؛ لا تدلّك الربلة."}],
  mistakes: [
   {en:"Massaging a possibly thrombosed calf.",ar:"تدليك ربلة محتملة تجلط."},
   {en:"Calling a pulse absent without Doppler through oedema.",ar:"تسمية نبض غائباً دون دوبلر عبر وذمة."},
   {en:"Checking ankles only in a bedbound patient whose oedema is sacral.",ar:"فحص كاحلين فقط عند طريح فراش وذمته عجزية."}],
  escalate: [
   {en:"Chest pain, breathlessness, coughing blood, or collapse.",ar:"ألم صدر أو ضيق نفس أو سعال دم أو انهيار."},
   {en:"Cold, pale, pulseless, severely painful leg.",ar:"ساق باردة شاحبة بلا نبض مؤلمة بشدة."},
   {en:"Rapidly increasing swelling, redness, or fever.",ar:"تورم متزايد بسرعة أو احمرار أو حمى."}],
  selfCheck: [
   {q:"How is oedema graded consistently?",qAr:"كيف تُدرّج الوذمة باتساق؟",a:"Press over bone five seconds; grade 1+ to 4+ by depth and pit duration, with site and extent.",aAr:"اضغط فوق عظم خمس ثوانٍ؛ درّج ١+ إلى ٤+ بعمق ومدة حفرة مع موقع ومدى."},
   {q:"Why is one swollen leg different from two?",qAr:"لماذا ساق متورمة واحدة مختلفة عن اثنتين؟",a:"One-sided suggests a local cause like thrombosis; two-sided more often systemic.",aAr:"أحادية توحي بسبب محلي كتجلط؛ وثنائية غالباً جهازية."}]}},
"NV-L04-019": { caseStudy: {
  patient: "Mr Adel arrives with chest pain; a student begins a full comprehensive assessment while he is sweating and breathless.",
  patientAr: "يصل السيد عادل بألم صدر؛ وطالب يبدأ تقييماً شاملاً كاملاً بينما هو يتعرق وضيق النفس.",
  vitals: [{label:"Pulse",labelAr:"النبض",value:"108/min"},{label:"Respiratory rate",labelAr:"معدل التنفس",value:"24/min"},{label:"Pain",labelAr:"الألم",value:"8/10 chest"}],
  reasoningEn: "Comprehensive on admission and when unstable in scope, focused deep on one system, emergency covers ABC and disability only. Match depth to presentation, setting and time: chest pain needs focused cardiac assessment now, comprehensive when stable. A focused assessment still sees the whole patient.",
  reasoningAr: "شامل عند دخول وعند عدم استقرار بنطاقه، ومركز عميق على جهاز واحد، وطارئ يغطي ABC وإعاقة فقط. طابق عمقاً مع عرض ومكان ووقت: ألم صدر يحتاج تقييم قلب مركزاً الآن وشاملاً عند استقرار. تقييم مركز ما زال يرى المريض كله.",
  steps: [
   {en:"1. Emergency ABC first, focused cardiac history, vital signs, ECG as directed, escalate.",ar:"١. ABC طارئ أولاً وتاريخ قلب مركز وعلامات حيوية وتخطيط كما وُجّه وصعّد."},
   {en:"2. Keep whole-patient awareness: breathing, colour, consciousness, pain radiation.",ar:"٢. حافظ على وعي بالمريض كله: تنفس ولون ووعي وانتشار ألم."},
   {en:"3. Complete comprehensive assessment once stable and record the scope done.",ar:"٣. أكمل تقييماً شاملاً عند استقرار وسجّل النطاق المنجز."},
   {en:"4. Switch upwards immediately if he deteriorates at any point.",ar:"٤. بدّل لأعلى فوراً إذا تدهور في أي نقطة."}],
  mistakes: [
   {en:"Completing paperwork while an unstable patient waits.",ar:"إكمال أوراق بينما مريض غير مستقر ينتظر."},
   {en:"Focused assessment so narrow you miss breathing failure.",ar:"تقييم مركز ضيق جداً تفوت معه فشل تنفس."},
   {en:"Never returning to comprehensive assessment after stabilising.",ar:"عدم عودة لتقييم شامل بعد استقرار أبداً."}],
  escalate: [
   {en:"Pain worsening, breathlessness, sweating, vomiting, or collapse.",ar:"ألم متفاقم أو ضيق نفس أو تعرق أو قيء أو انهيار."},
   {en:"Irregular pulse, falling blood pressure, or confusion.",ar:"نبض غير منتظم أو هبوط ضغط دم أو تشوش."},
   {en:"Postoperative return with any immediate-risk finding.",ar:"عودة بعد جراحة مع أي نتيجة خطر فوري."}],
  selfCheck: [
   {q:"What does an emergency assessment cover?",qAr:"ماذا يغطي تقييم طارئ؟",a:"ABC and disability only.",aAr:"ABC والإعاقة فقط."},
   {q:"Chest pain: focused or comprehensive first?",qAr:"ألم صدر: مركز أم شامل أولاً؟",a:"Focused cardiac now; comprehensive when stable.",aAr:"قلب مركز الآن؛ وشامل عند استقرار."}]}},
"NV-L04-020": { caseStudy: {
  patient: "Mrs Fatma, 86, is newly confused and off her food with a normal temperature; her family say she was sharp last week.",
  patientAr: "السيدة فاطمة، ٨٦ سنة، متشوشة جديداً وعازفة عن طعامها بحرارة طبيعية؛ وأسرتها تقول إنها كانت حادة الأسبوع الماضي.",
  vitals: [{label:"Temperature",labelAr:"الحرارة",value:"36.9 °C"},{label:"Pulse",labelAr:"النبض",value:"98/min"},{label:"Mental state",labelAr:"الحالة العقلية",value:"Fluctuating confusion"}],
  reasoningEn: "Thirst and fever responses are blunted with age, so a normal temperature is less reassuring; reduced clearance makes drug effects last longer. Geriatric syndromes replace classic symptoms: delirium fluctuates over hours and signals an acute cause, while dementia is chronic and progressive.",
  reasoningAr: "استجابات عطش وحمى بليدة مع سن، فحرارة طبيعية أقل طمأنة؛ وتصفية منخفضة تجعل آثار أدوية تدوم أطول. متلازمات شيخوخة تحل محل أعراض كلاسيكية: هذيان يتقلب عبر ساعات ويشير لسبب حاد، بينما خرف مزمن متقدم.",
  steps: [
   {en:"1. Assess ABCs, glucose, hydration, pain, bladder, bowels, medicines and recent changes.",ar:"١. قيّم ABC وسكراً وترطيباً وألماً ومثانة وأمعاء وأدوية وتغيّرات حديثة."},
   {en:"2. Ask family her baseline, adapt technique: glasses, hearing aids, quiet room, unhurried pace.",ar:"٢. اسأل أسرة عن خط أساسها وكيّف أسلوباً: نظارات وسماعات وغرفة هادئة وإيقاع غير متعجل."},
   {en:"3. Screen frailty, falls, nutrition and what she wants from care.",ar:"٣. افحص هشاشة وسقوطاً وتغذية وما تريده من رعاية."},
   {en:"4. Escalate acute confusion as delirium until proven otherwise.",ar:"٤. صعّد تشوشاً حاداً كهذيان حتى يثبت العكس."}],
  mistakes: [
   {en:"Calling acute confusion 'just her age' or dementia.",ar:"تسمية تشوش حاد «سنها فقط» أو خرفاً."},
   {en:"Reassuring yourself with a normal temperature.",ar:"طمأنة نفسك بحرارة طبيعية."},
   {en:"Assessing without glasses or hearing aids in place.",ar:"تقييم دون نظارات أو سماعات في مكانها."}],
  escalate: [
   {en:"Falling consciousness, fever, breathlessness, or no urine output.",ar:"وعي هابط أو حمى أو ضيق نفس أو لا بول."},
   {en:"New weakness, speech change, fall, or head injury.",ar:"ضعف جديد أو تغيّر كلام أو سقوط أو إصابة رأس."},
   {en:"Severe dehydration, vomiting, or inability to swallow.",ar:"جفاف شديد أو قيء أو عجز عن بلع."}],
  selfCheck: [
   {q:"How do delirium and dementia differ in onset?",qAr:"كيف يختلف هذيان وخرف في بداية؟",a:"Delirium is acute and fluctuating; dementia chronic and progressive.",aAr:"هذيان حاد متقلب؛ وخرف مزمن متقدم."},
   {q:"Why is normal temperature less reassuring in older adults?",qAr:"لماذا حرارة طبيعية أقل طمأنة عند مسنين؟",a:"Fever responses are blunted with age.",aAr:"استجابات حمى بليدة مع سن."}]}},
"NV-L04-021": { caseStudy: {
  patient: "Mr Samy is breathless, anxious and cannot lie flat; a nurse jumps straight to interventions with no diagnosis or goal recorded.",
  patientAr: "السيد سامي ضيق النفس قلق ولا يستطيع الاستلقاء مسطحاً؛ وممرضة تقفز مباشرة لتدخلات دون تشخيص أو هدف مسجل.",
  vitals: [{label:"Respiratory rate",labelAr:"معدل التنفس",value:"26/min"},{label:"Oxygen saturation",labelAr:"تشبع الأكسجين",value:"92% on air"},{label:"Position",labelAr:"الوضعية",value:"Sitting upright"}],
  reasoningEn: "Assessment, diagnosis, planning, implementation, evaluation — the cycle loops back whenever data or outcomes change, each step producing something the next can use. Cluster cues before naming a diagnosis, name the human response not the medical disease, and choose a diagnosis treatable by nursing interventions.",
  reasoningAr: "تقييم وتشخيص وتخطيط وتنفيذ وتقويم — دورة تعود كلما تغيّرت بيانات أو نتائج، وكل خطوة تنتج ما تستخدمه التالية. جمّع إشارات قبل تسمية تشخيص وسمِّ استجابة إنسانية لا مرضاً طبياً واختر تشخيصاً قابلاً لعلاج بتدخلات تمريضية.",
  steps: [
   {en:"1. Assess breathing, saturation, chest, oedema, anxiety and what positions help.",ar:"١. قيّم تنفساً وتشبعاً وصدراً ووذمة وقلقاً وأي وضعيات تساعد."},
   {en:"2. Cluster cues into a nursing diagnosis about his breathing response.",ar:"٢. جمّع إشارات في تشخيص تمريضي عن استجابة تنفسه."},
   {en:"3. Plan measurable goals with him, implement positioning and prescribed therapy.",ar:"٣. خطط أهدافاً قابلة قياس معه ونفّذ وضعية وعلاجاً موصوفاً."},
   {en:"4. Evaluate against the goal and loop back if breathlessness persists.",ar:"٤. قوّم مقابل هدف وعد للدورة إذا استمر ضيق نفس."}],
  mistakes: [
   {en:"Intervening with no assessed cues, diagnosis or goal.",ar:"تدخل دون إشارات مقيمة أو تشخيص أو هدف."},
   {en:"Naming the medical disease as the nursing diagnosis.",ar:"تسمية مرض طبي تشخيصاً تمريضياً."},
   {en:"Never evaluating, so the plan never changes.",ar:"عدم تقويم أبداً فلا تتغير خطة."}],
  escalate: [
   {en:"Breathlessness worsening, falling saturation, or exhaustion.",ar:"ضيق نفس متفاقم أو تشبع هابط أو إنهاك."},
   {en:"Chest pain, pink frothy sputum, or confusion.",ar:"ألم صدر أو بلغم وردي رغوي أو تشوش."},
   {en:"Goals unmet despite implementation — reassess and escalate.",ar:"أهداف غير محققة رغم تنفيذ — أعد تقييم وصعّد."}],
  selfCheck: [
   {q:"List the five nursing-process steps.",qAr:"اذكر خطوات عملية تمريض الخمس.",a:"Assessment, diagnosis, planning, implementation, evaluation.",aAr:"تقييم وتشخيص وتخطيط وتنفيذ وتقويم."},
   {q:"What does a nursing diagnosis name?",qAr:"ماذا يسمي تشخيص تمريضي؟",a:"The human response, treatable by nursing interventions — not the medical disease.",aAr:"استجابة إنسانية قابلة علاج بتدخلات تمريضية — لا مرضاً طبياً."}]}},
"NV-L04-022": { caseStudy: {
  patient: "A student writes 'Risk for falls related to falling as evidenced by a fall yesterday' and 'Ineffective breathing related to pneumonia'.",
  patientAr: "طالبة تكتب «خطر سقوط مرتبط بسقوط كما يدل سقوط أمس» و«تنفس غير فعال مرتبط بالتهاب رئوي».",
  vitals: [{label:"Patient",labelAr:"المريض",value:"Older adult, unsteady"},{label:"Breathing",labelAr:"التنفس",value:"Rapid, shallow"}],
  reasoningEn: "A nursing diagnosis names a response, not a disease, using standardised NANDA labels so the plan travels between nurses. Three parts: problem, related factor, defining characteristics. Risk diagnoses have two parts and no as-evidenced-by; health-promotion diagnoses state readiness.",
  reasoningAr: "تشخيص تمريضي يسمي استجابة لا مرضاً مستخدماً عناوين NANDA معيارية لتنتقل خطة بين ممرضين. ثلاثة أجزاء: مشكلة وعامل مرتبط وخصائص معرفة. تشخيصات خطر جزآن دون «كما يدل»؛ وتشخيصات تعزيز صحة تذكر استعداداً.",
  steps: [
   {en:"1. Rewrite falls as risk diagnosis: problem plus related factors, no evidence clause.",ar:"١. أعد كتابة سقوط كتشخيص خطر: مشكلة زائد عوامل مرتبطة دون عبارة دليل."},
   {en:"2. Rewrite breathing with related factor nursing can influence and defining characteristics observed.",ar:"٢. أعد كتابة تنفس بعامل مرتبط يستطيع تمريض التأثير فيه وخصائص معرفة ملاحظة."},
   {en:"3. Test each statement: does it drive interventions and a measurable goal?",ar:"٣. اختبر كل عبارة: هل تقود تدخلات وهدفاً قابل قياس؟"},
   {en:"4. Prioritise diagnoses and record them where the team will use them.",ar:"٤. رتّب تشخيصات أولوية وسجّلها حيث يستخدمها فريق."}],
  mistakes: [
   {en:"Adding 'as evidenced by' to a risk diagnosis.",ar:"إضافة «كما يدل» لتشخيص خطر."},
   {en:"Using a medical disease as the related factor nursing cannot treat.",ar:"استخدام مرض طبي عاملاً مرتبطاً لا يستطيع تمريض علاجه."},
   {en:"Inventing labels instead of NANDA taxonomy terms.",ar:"اختراع عناوين بدل مصطلحات تصنيف NANDA."}],
  escalate: [
   {en:"A diagnosis that hides an emergency needing medical escalation.",ar:"تشخيص يخفي طارئاً يحتاج تصعيداً طبياً."},
   {en:"Breathing worsening despite nursing interventions.",ar:"تنفس متفاقم رغم تدخلات تمريضية."},
   {en:"A fall occurring under a risk plan that was never implemented.",ar:"حدوث سقوط تحت خطة خطر لم تُنفّذ أبداً."}],
  selfCheck: [
   {q:"What are the three parts of an actual nursing diagnosis?",qAr:"ما أجزاء تشخيص تمريضي فعلي الثلاثة؟",a:"Problem, related factor, defining characteristics.",aAr:"مشكلة وعامل مرتبط وخصائص معرفة."},
   {q:"How many parts does a risk diagnosis have?",qAr:"كم جزءاً لتشخيص خطر؟",a:"Two — problem and related factors, no as-evidenced-by.",aAr:"جزآن — مشكلة وعوامل مرتبطة دون «كما يدل»."}]}},
"NV-L04-023": { caseStudy: {
  patient: "A care plan goal reads 'Mrs Hala will feel better soon'; nobody can tell at handover whether it was met.",
  patientAr: "هدف خطة رعاية يقول «ستشعر السيدة هالة بتحسن قريباً»؛ ولا أحد يستطيع عند تسليم معرفة هل تحقق.",
  vitals: [{label:"Pain",labelAr:"الألم",value:"6/10"},{label:"Mobility",labelAr:"الحركة",value:"Bed to chair with help"}],
  reasoningEn: "A measurable goal can be judged by anyone and carries patient priorities into the plan; a goal is an outcome, not an action. SMART is specific, measurable, achievable, relevant, time-bound — measurable needs a number, threshold or observable state, and a vague goal cannot be evaluated.",
  reasoningAr: "هدف قابل قياس يستطيع أي شخص الحكم عليه ويحمل أولويات مريضة لخطة؛ وهدف نتيجة لا إجراء. SMART محدد وقابل قياس وقابل تحقيق وذو صلة ومحدد زمن — وقابل قياس يحتاج رقماً أو عتبة أو حالة ملاحظة، وهدف غامض لا يمكن تقويمه.",
  steps: [
   {en:"1. Ask Mrs Hala what 'better' means to her: pain level, walking distance, sleep.",ar:"١. اسأل السيدة هالة ماذا يعني «تحسن» لها: مستوى ألم ومسافة مشي ونوم."},
   {en:"2. Rewrite SMART: pain score, distance and timeframe she agrees is achievable.",ar:"٢. أعد كتابة SMART: درجة ألم ومسافة وإطار زمن توافق أنه قابل تحقيق."},
   {en:"3. Stage goals realistically so early success builds confidence.",ar:"٣. درّج أهدافاً بواقعية ليبني نجاح مبكر ثقة."},
   {en:"4. Evaluate at the stated time and revise honestly with her.",ar:"٤. قوّم عند وقت مذكور وراجع بصدق معها."}],
  mistakes: [
   {en:"Writing an action ('walk her twice') as the goal.",ar:"كتابة إجراء («مشّها مرتين») كهدف."},
   {en:"No number, threshold or observable state to judge by.",ar:"لا رقم أو عتبة أو حالة ملاحظة للحكم بها."},
   {en:"Setting a goal she never agreed to or cannot achieve.",ar:"وضع هدف لم توافق عليه أو لا تستطيع تحقيقه."}],
  escalate: [
   {en:"Pain or breathlessness preventing any progress toward the goal.",ar:"ألم أو ضيق نفس يمنع أي تقدم نحو هدف."},
   {en:"A fall or injury during goal-directed mobilisation.",ar:"سقوط أو إصابة أثناء تحريك موجه لهدف."},
   {en:"Goal repeatedly unmet — reassess diagnosis and plan with the team.",ar:"هدف غير محقق مراراً — أعد تقييم تشخيص وخطة مع فريق."}],
  selfCheck: [
   {q:"What does SMART stand for?",qAr:"ماذا يعني SMART؟",a:"Specific, measurable, achievable, relevant, time-bound.",aAr:"محدد وقابل قياس وقابل تحقيق وذو صلة ومحدد زمن."},
   {q:"Goal or action: 'pain 3/10 or less by tomorrow'?",qAr:"هدف أم إجراء: «ألم ٣/١٠ أو أقل بحلول غداً»؟",a:"A goal — an outcome with a number and timeframe.",aAr:"هدف — نتيجة برقم وإطار زمن."}]}},
"NV-L04-024": { caseStudy: {
  patient: "Mr Adel, diabetic with a foot ulcer and no family nearby, receives a copied care plan that assumes daily family dressing changes.",
  patientAr: "السيد عادل، مصاب سكري بقرحة قدم وبلا أسرة قريبة، يتلقى خطة رعاية منسوخة تفترض تغيير ضمادة أسرياً يومياً.",
  vitals: [{label:"Foot",labelAr:"القدم",value:"Ulcer, moderate exudate"},{label:"Glucose",labelAr:"السكر",value:"Recorded high"},{label:"Support",labelAr:"الدعم",value:"Lives alone"}],
  reasoningEn: "A care plan holds diagnoses, goals, interventions with rationale, and evaluation criteria; format varies but content does not, and its purpose is continuity between shifts. Every diagnosis traces back to cues and forward to a goal, individualising means fitting his real circumstances, and recording what he agreed to.",
  reasoningAr: "خطة رعاية تحمل تشخيصات وأهدافاً وتدخلات بمبرر ومعايير تقويم؛ شكل يختلف ومحتوى لا، وغرضها استمرارية بين ورديات. كل تشخيص يعود لإشارات ويتقدم لهدف، وتفريد يعني ملاءمة ظروفه الحقيقية وتسجيل ما وافق عليه.",
  steps: [
   {en:"1. Rebuild the plan from his cues: ulcer, glucose, living alone, transport limits.",ar:"١. أعد بناء خطة من إشاراته: قرحة وسكر وعيش وحده وحدود نقل."},
   {en:"2. Set goals he agrees to and interventions with rationale he can actually follow.",ar:"٢. ضع أهدافاً يوافق عليها وتدخلات بمبرر يستطيع اتباعها فعلاً."},
   {en:"3. Arrange realistic dressing and review support instead of assumed family care.",ar:"٣. رتّب دعم ضمادة ومراجعة واقعياً بدل رعاية أسرية مفترضة."},
   {en:"4. Write evaluation criteria and keep the plan alive at every handover.",ar:"٤. اكتب معايير تقويم وأبقِ خطة حية عند كل تسليم."}],
  mistakes: [
   {en:"Copying another patient’s plan without individualising.",ar:"نسخ خطة مريض آخر دون تفريد."},
   {en:"Interventions with no rationale or evaluation criteria.",ar:"تدخلات دون مبرر أو معايير تقويم."},
   {en:"Planning care he never agreed to.",ar:"تخطيط رعاية لم يوافق عليها أبداً."}],
  escalate: [
   {en:"Ulcer spreading, pus, fever, or a cold pale foot.",ar:"قرحة منتشرة أو صديد أو حمى أو قدم باردة شاحبة."},
   {en:"Glucose persistently uncontrolled or symptoms of infection.",ar:"سكر غير مسيطر مستمراً أو أعراض عدوى."},
   {en:"He cannot manage the plan at home — urgent support review.",ar:"لا يستطيع إدارة خطة بالبيت — مراجعة دعم عاجلة."}],
  selfCheck: [
   {q:"What four elements make a care plan?",qAr:"ما عناصر خطة رعاية الأربعة؟",a:"Diagnoses, goals, interventions with rationale, evaluation criteria.",aAr:"تشخيصات وأهداف وتدخلات بمبرر ومعايير تقويم."},
   {q:"What does individualising mean in practice?",qAr:"ماذا يعني تفريد عملياً؟",a:"Fitting the plan to the patient’s real circumstances and agreement.",aAr:"ملاءمة خطة لظروف مريض حقيقية وموافقته."}]}},
"NV-L04-025": { caseStudy: {
  patient: "Mrs Mona is found slumped, gurgling, breathing shallowly with a weak pulse; a student reaches first for the blood-pressure cuff.",
  patientAr: "وُجدت السيدة منى منحنية وتغرغر وتتنفس بضحالة بنبض ضعيف؛ وطالب يمد يده أولاً لكفة ضغط دم.",
  vitals: [{label:"Airway",labelAr:"مجرى هواء",value:"Gurgling"},{label:"Breathing",labelAr:"التنفس",value:"Shallow, slow"},{label:"Pulse",labelAr:"النبض",value:"Weak"}],
  reasoningEn: "Airway obstruction kills within minutes, so it comes first; ABCDE is a sequence of actions, not a checklist, repeated after each intervention. Inability to speak in a sentence signals severe breathing difficulty; sit up and give oxygen to the prescribed target, and falling saturation on oxygen needs immediate help.",
  reasoningAr: "انسداد مجرى هواء يقتل خلال دقائق فيأتي أولاً؛ وABCDE تسلسل إجراءات لا قائمة فحص يُكرر بعد كل تدخل. عجز عن كلام بجملة يشير لصعوبة تنفس شديدة؛ أجلس وأعطِ أكسجيناً لهدف موصوف، وتشبع هابط على أكسجين يحتاج مساعدة فورية.",
  steps: [
   {en:"1. Airway: call for help, position, clear obstruction as trained, reassess.",ar:"١. مجرى هواء: اطلب مساعدة وضع وأزل انسداداً كما دُرّبت وأعد تقييم."},
   {en:"2. Breathing: rate, effort, saturation, chest sounds; oxygen to prescribed target.",ar:"٢. تنفس: معدل وجهد وتشبع وأصوات صدر؛ أكسجين لهدف موصوف."},
   {en:"3. Circulation: pulse, blood pressure, capillary refill, bleeding check.",ar:"٣. دورة: نبض وضغط دم وإعادة امتلاء شعيرات وفحص نزيف."},
   {en:"4. Disability and exposure: consciousness, pupils, glucose, full inspection; then repeat ABCDE.",ar:"٤. إعاقة وكشف: وعي وحدقتان وسكر ومعاينة كاملة؛ ثم كرر ABCDE."}],
  mistakes: [
   {en:"Measuring blood pressure before clearing a gurgling airway.",ar:"قياس ضغط دم قبل إزالة مجرى هواء يغرغر."},
   {en:"Treating ABCDE as a one-time checklist.",ar:"معاملة ABCDE كقائمة فحص مرة واحدة."},
   {en:"Leaving to fetch equipment alone instead of calling for help.",ar:"مغادرة لجلب معدات وحدك بدل طلب مساعدة."}],
  escalate: [
   {en:"Airway not clearing, apnoea, or saturation falling on oxygen.",ar:"مجرى هواء لا يصفو أو توقف تنفس أو تشبع هابط على أكسجين."},
   {en:"No pulse, severe bleeding, or falling consciousness.",ar:"لا نبض أو نزيف شديد أو وعي هابط."},
   {en:"Any ABCDE step worsening after intervention.",ar:"أي خطوة ABCDE متفاقمة بعد تدخل."}],
  selfCheck: [
   {q:"Why does airway come first?",qAr:"لماذا مجرى هواء أولاً؟",a:"Airway obstruction kills within minutes.",aAr:"انسداد مجرى هواء يقتل خلال دقائق."},
   {q:"When do you repeat ABCDE?",qAr:"متى تكرر ABCDE؟",a:"After each intervention and whenever the patient changes.",aAr:"بعد كل تدخل وكلما تغيّر مريض."}]}},
"NV-L04-026": { caseStudy: {
  patient: "A breathless, frightened man is scheduled for discharge teaching while his pain is uncontrolled and he has not slept.",
  patientAr: "رجل ضيق النفس خائف مجدول لتعليم خروج بينما ألمه غير مسيطر ولم ينم.",
  vitals: [{label:"Respiratory rate",labelAr:"معدل التنفس",value:"24/min"},{label:"Pain",labelAr:"الألم",value:"7/10"},{label:"Sleep",labelAr:"النوم",value:"None overnight"}],
  reasoningEn: "Physiological needs sit at the base, safety includes infection and injury prevention, and a patient in physiological distress cannot engage in higher-level teaching. Pain is physiological and ranks high, not last; safety risks come after physiological needs, and ranking first does not mean ignoring the rest.",
  reasoningAr: "احتياجات فسيولوجية عند قاعدة، وسلامة تشمل منع عدوى وإصابة، ومريض بضائقة فسيولوجية لا يستطيع انخراطاً بتعليم أعلى مستوى. ألم فسيولوجي ويرتب عالياً لا أخيراً؛ ومخاطر سلامة بعد احتياجات فسيولوجية، وترتيب أول لا يعني تجاهل باقٍ.",
  steps: [
   {en:"1. Treat breathing and pain first: position, prescribed therapy, reassess.",ar:"١. عالج تنفساً وألماً أولاً: وضعية وعلاج موصوف وأعد تقييم."},
   {en:"2. Address safety: falls risk, infection precautions, call bell in reach.",ar:"٢. عالج سلامة: خطر سقوط واحتياطات عدوى وجرس نداء بمتناول."},
   {en:"3. Support rest, then belonging and esteem: family contact, choices, dignity.",ar:"٣. ادعم راحة ثم انتماء وتقديراً: تماس أسرة وخيارات وكرامة."},
   {en:"4. Teach discharge content only when he can breathe, focus and ask questions.",ar:"٤. علّم محتوى خروج فقط عندما يستطيع تنفساً وتركيزاً وسؤالاً."}],
  mistakes: [
   {en:"Teaching through uncontrolled pain and breathlessness.",ar:"تعليم عبر ألم وضيق نفس غير مسيطرين."},
   {en:"Ranking pain last as a comfort issue.",ar:"ترتيب ألم أخيراً كقضية راحة."},
   {en:"Ignoring anxiety and family needs once physiology improves.",ar:"تجاهل قلق واحتياجات أسرة عند تحسن فسيولوجيا."}],
  escalate: [
   {en:"Breathlessness or pain worsening despite treatment.",ar:"ضيق نفس أو ألم متفاقم رغم علاج."},
   {en:"Panic, confusion, or attempts to leave unsafely.",ar:"ذعر أو تشوش أو محاولات مغادرة بغير أمان."},
   {en:"Safety risks you cannot control on the ward.",ar:"مخاطر سلامة لا تستطيع سيطرتها بالعنبر."}],
  selfCheck: [
   {q:"Where do physiological needs and pain rank?",qAr:"أين ترتب احتياجات فسيولوجية وألم؟",a:"At the base; pain is physiological and ranks high.",aAr:"عند قاعدة؛ وألم فسيولوجي ويرتب عالياً."},
   {q:"Why delay teaching in physiological distress?",qAr:"لماذا تأخير تعليم بضائقة فسيولوجية؟",a:"The patient cannot engage in higher-level learning until base needs are met.",aAr:"مريض لا يستطيع انخراطاً بتعلم أعلى حتى تُلبى احتياجات قاعدة."}]}},
"NV-L04-027": { caseStudy: {
  patient: "Nurse Dina notices Mr Adel is 'not himself' on rounds, interprets it against his baseline, acts, then reflects with her mentor.",
  patientAr: "تلاحظ ممرضة دينا أن سيد عادل «ليس نفسه» بجولات وتفسره مقابل خط أساسه وتتصرف ثم تتأمل مع مرشدتها.",
  vitals: [{label:"Respiratory rate",labelAr:"معدل التنفس",value:"22/min, baseline 16"},{label:"Mental state",labelAr:"حالة عقلية",value:"Quiet, withdrawn"},{label:"Urine",labelAr:"بول",value:"Less than usual"}],
  reasoningEn: "Tanner: noticing, interpreting, responding, reflecting, repeating through every shift; one weak phase spoils the decision. Noticing depends on knowledge and experience, a documented baseline makes change visible, and deliberate rounding widens noticing beyond alarms.",
  reasoningAr: "تانر: ملاحظة وتفسير واستجابة وتأمل تتكرر عبر كل وردية؛ ومرحلة ضعيفة واحدة تفسد قراراً. ملاحظة تعتمد معرفة وخبرة وخط أساس موثق يجعل تغيّراً ظاهراً وجولات مقصودة توسع ملاحظة تتجاوز الإنذارات.",
  steps: [
   {en:"1. Notice deliberately: compare breathing, mentation and urine with baseline.",ar:"١. لاحظ بقصد: قارن تنفساً وعقلاً وبولاً بخط أساس."},
   {en:"2. Interpret with analytical, intuitive and narrative reasoning together.",ar:"٢. فسّر بتفكير تحليلي وحدسي وسردي معاً."},
   {en:"3. Respond: full reassessment, escalate trend, monitor response.",ar:"٣. استجب: إعادة تقييم كاملة وصعّد اتجاهاً وراقب استجابة."},
   {en:"4. Reflect in action and on action with mentor; document learning.",ar:"٤. تأمل أثناء فعل وبعده مع مرشدة؛ ووثّق تعلماً."}],
  mistakes: [
   {en:"Noticing change but never interpreting or acting.",ar:"ملاحظة تغيّر دون تفسير أو فعل أبداً."},
   {en:"No baseline, so 'not himself' cannot be evidenced.",ar:"لا خط أساس فلا يمكن إثبات «ليس نفسه»."},
   {en:"Skipping reflection so the same miss repeats.",ar:"تخطي تأمل فيتكرر فوات نفسه."}],
  escalate: [
   {en:"Interpretation suggests deterioration — escalate before certainty.",ar:"تفسير يوحي بتدهور — صعّد قبل يقين."},
   {en:"Response produces no improvement within expected time.",ar:"استجابة لا تنتج تحسناً بوقت متوقع."},
   {en:"Repeated noticing failures on a unit needing review.",ar:"فشل ملاحظة متكرر بوحدة تحتاج مراجعة."}],
  selfCheck: [
   {q:"Name Tanner’s four phases.",qAr:"سمِّ مراحل تانر الأربع.",a:"Noticing, interpreting, responding, reflecting.",aAr:"ملاحظة وتفسير واستجابة وتأمل."},
   {q:"What makes change visible in noticing?",qAr:"ما يجعل تغيّراً ظاهراً بملاحظة؟",a:"Knowledge, experience and a documented baseline.",aAr:"معرفة وخبرة وخط أساس موثق."}]}},
"NV-L04-028": { caseStudy: {
  patient: "In a case study, a postoperative patient has rising pulse, falling urine, new confusion — among many normal findings also listed.",
  patientAr: "بدراسة حالة، مريض بعد جراحة لديه نبض صاعد وبول هابط وتشوش جديد — بين نتائج طبيعية كثيرة مذكورة أيضاً.",
  vitals: [{label:"Pulse",labelAr:"النبض",value:"118/min"},{label:"Urine",labelAr:"بول",value:"Falling"},{label:"Mental state",labelAr:"حالة عقلية",value:"New confusion"}],
  reasoningEn: "NCSBN skills: recognise cues, analyse cues, prioritise hypotheses, generate solutions, take action, evaluate outcomes. Filter relevant cues from background, link cues to each other and conditions, rank hypotheses by danger and likelihood — a failure in one skill spoils the outcome.",
  reasoningAr: "مهارات NCSBN: تعرف إشارات وحلل إشارات ورتّب فرضيات أولوية وولّد حلولاً واتخذ إجراء وقوّم نتائج. صفِّ إشارات ذات صلة من خلفية واربط إشارات ببعضها وحالات ورتّب فرضيات بخطر واحتمال — فشل بمهارة واحدة يفسد نتيجة.",
  steps: [
   {en:"1. Recognise and analyse: cluster pulse, urine and confusion; set normal findings aside.",ar:"١. تعرف وحلل: جمّع نبضاً وبولاً وتشوشاً؛ وضع نتائج طبيعية جانباً."},
   {en:"2. Prioritise hypotheses by danger first, then likelihood.",ar:"٢. رتّب فرضيات أولوية بخطر أولاً ثم احتمال."},
   {en:"3. Generate solutions, take the safest urgent actions, escalate.",ar:"٣. ولّد حلولاً واتخذ إجراءات عاجلة أكثر أماناً وصعّد."},
   {en:"4. Evaluate outcomes against expected change and revise hypothesis if needed.",ar:"٤. قوّم نتائج مقابل تغيّر متوقع وراجع فرضية عند حاجة."}],
  mistakes: [
   {en:"Treating every listed finding as equally important.",ar:"معاملة كل نتيجة مذكورة بأهمية متساوية."},
   {en:"Jumping to action before analysing and prioritising.",ar:"قفز لإجراء قبل تحليل وترتيب أولوية."},
   {en:"Never evaluating whether the action worked.",ar:"عدم تقويم هل نجح إجراء أبداً."}],
  escalate: [
   {en:"Hypothesis is life-threatening — act and escalate immediately.",ar:"فرضية مهددة حياة — تصرف وصعّد فوراً."},
   {en:"Outcomes worsening despite generated solutions.",ar:"نتائج متفاقمة رغم حلول مولدة."},
   {en:"Cues conflict and you cannot prioritise safely alone.",ar:"إشارات متعارضة ولا تستطيع ترتيب أولوية بأمان وحدك."}],
  selfCheck: [
   {q:"List the six clinical-judgment skills.",qAr:"اذكر مهارات حكم سريري الست.",a:"Recognise, analyse, prioritise, generate, act, evaluate.",aAr:"تعرف وحلل ورتّب أولوية وولّد وتصرف وقوّم."},
   {q:"How are hypotheses ranked?",qAr:"كيف تُرتّب فرضيات؟",a:"By danger and likelihood.",aAr:"بخطر واحتمال."}]}},
"NV-L04-029": { caseStudy: {
  patient: "Mrs Salwa stops pressing her call bell and seems 'easier' — but her breathing is faster, she needs oxygen now, and she is newly muddled.",
  patientAr: "تتوقف سيدة سلوى عن ضغط جرس ندائها وتبدو «أسهل» — لكن تنفسها أسرع وتحتاج أكسجيناً الآن ومتشوشة جديداً.",
  vitals: [{label:"Respiratory rate",labelAr:"معدل تنفس",value:"26/min"},{label:"Oxygen",labelAr:"أكسجين",value:"New requirement"},{label:"Mental state",labelAr:"حالة عقلية",value:"Muddled"}],
  reasoningEn: "Compensation keeps familiar numbers normal while the patient worsens; respiratory rate rises first and earliest signs are easiest to dismiss. Rising rate, oxygen need, confusion and oliguria are core early signs, a patient who stops complaining may be exhausted, and intuition is a valid reason to reassess fully.",
  reasoningAr: "تعويض يُبقي أرقاماً مألوفة طبيعية بينما مريضة تسوء؛ معدل تنفس يرتفع أولاً وأبكر علامات أسهل رفضاً. معدل صاعد وحاجة أكسجين وتشوش وقلة بول علامات مبكرة أساسية، ومريضة تتوقف عن شكوى قد تكون منهكة، وحدس سبب صالح لإعادة تقييم كاملة.",
  steps: [
   {en:"1. Reassess fully now: ABCDE, trend versus baseline, urine output, pain, medicines.",ar:"١. أعد تقييماً كاملاً الآن: ABCDE واتجاه مقابل خط أساس وكمية بول وألم وأدوية."},
   {en:"2. Escalate the pattern early; do not wait for blood pressure to fall.",ar:"٢. صعّد نمطاً مبكراً؛ لا تنتظر هبوط ضغط دم."},
   {en:"3. Increase observations, sit up, oxygen as prescribed, keep her supervised.",ar:"٣. زد ملاحظات وأجلسها وأكسجين كما وُصف وأبقِها مراقبة."},
   {en:"4. Document trend and response, hand over concern explicitly.",ar:"٤. وثّق اتجاهاً واستجابة وسلّم قلقاً صراحة."}],
  mistakes: [
   {en:"Calling an exhausted quiet patient improved.",ar:"تسمية مريضة هادئة منهكة محسنة."},
   {en:"Dismissing intuition because numbers look familiar.",ar:"رفض حدس لأن أرقاماً تبدو مألوفة."},
   {en:"Waiting for dramatic signs before escalating.",ar:"انتظار علامات صارخة قبل تصعيد."}],
  escalate: [
   {en:"Oxygen need rising, confusion deepening, or urine stopping.",ar:"حاجة أكسجين صاعدة أو تشوش متعمق أو توقف بول."},
   {en:"Exhaustion, cyanosis, or falling consciousness.",ar:"إنهاك أو زرقة أو وعي هابط."},
   {en:"Any rapid change from her baseline.",ar:"أي تغيّر سريع عن خط أساسها."}],
  selfCheck: [
   {q:"Name the core early deterioration signs.",qAr:"سمِّ علامات تدهور مبكرة أساسية.",a:"Rising respiratory rate, oxygen need, confusion and oliguria.",aAr:"معدل تنفس صاعد وحاجة أكسجين وتشوش وقلة بول."},
   {q:"Why can normal numbers mislead?",qAr:"لماذا قد تضلل أرقام طبيعية؟",a:"Compensation keeps familiar numbers normal while the patient worsens.",aAr:"تعويض يُبقي أرقاماً مألوفة طبيعية بينما مريض يسوء."}]}},
"NV-L04-030": { caseStudy: {
  patient: "Mr George’s early warning score climbs across three observation rounds, driven mainly by respiratory rate and new confusion.",
  patientAr: "درجة إنذار مبكر لسيد جورج تصعد عبر ثلاث جولات ملاحظة مدفوعة أساساً بمعدل تنفس وتشوش جديد.",
  vitals: [{label:"Score trend",labelAr:"اتجاه درجة",value:"Rising each round"},{label:"Respiratory rate",labelAr:"معدل تنفس",value:"26/min"},{label:"Mental state",labelAr:"حالة عقلية",value:"New confusion"}],
  reasoningEn: "One number from routine observations, points rising with distance from normal, standardising who responds and how fast; bands map to graded observation and review, and single parameters can trigger action alone. The response is agreed before the emergency — but the score cannot replace assessing the patient.",
  reasoningAr: "رقم واحد من ملاحظات روتينية ونقاط تصعد ببعد عن طبيعي موحدة من يستجيب وكم سرعة؛ ونطاقات ترسم لملاحظة ومراجعة مدرجة، ومعلمات منفردة قد تحفز إجراء وحدها. استجابة متفق عليها قبل طارئ — لكن درجة لا تحل محل تقييم مريض.",
  steps: [
   {en:"1. Verify observations, assess the patient, and act on the band response immediately.",ar:"١. تحقق ملاحظات وقيّم مريضاً وتصرف باستجابة نطاق فوراً."},
   {en:"2. Escalate with score, trend, single-parameter triggers and your assessment.",ar:"٢. صعّد بدرجة واتجاه ومحفزات معلمة منفردة وتقييمك."},
   {en:"3. Increase observation frequency as the band directs and document response.",ar:"٣. زد تكرار ملاحظة كما يوجه نطاق ووثّق استجابة."},
   {en:"4. Re-score after intervention and keep escalating if the trend rises.",ar:"٤. أعد تقييم درجة بعد تدخل وتابع تصعيداً إذا صعد اتجاه."}],
  mistakes: [
   {en:"Recording a high score and continuing routine rounds.",ar:"تسجيل درجة عالية ومتابعة جولات روتينية."},
   {en:"Letting a low total override a single dangerous parameter.",ar:"ترك مجموع منخفض يتجاوز معلمة خطيرة واحدة."},
   {en:"Scoring without assessing why the score rose.",ar:"تقييم درجة دون تقييم لماذا صعدت."}],
  escalate: [
   {en:"Score entering a higher band or rising despite intervention.",ar:"درجة تدخل نطاقاً أعلى أو تصعد رغم تدخل."},
   {en:"New confusion, oxygen need, or oliguria at any score.",ar:"تشوش جديد أو حاجة أكسجين أو قلة بول عند أي درجة."},
   {en:"Responder unavailable within the agreed timeframe.",ar:"مستجيب غير متاح بإطار زمن متفق."}],
  selfCheck: [
   {q:"What does an early warning score standardise?",qAr:"ماذا توحد درجة إنذار مبكر؟",a:"Who responds and how fast, by observation bands.",aAr:"من يستجيب وكم سرعة بنطاقات ملاحظة."},
   {q:"Can a single parameter trigger action alone?",qAr:"هل تستطيع معلمة واحدة تحفيز إجراء وحدها؟",a:"Yes — single parameters can trigger action on their own.",aAr:"نعم — معلمات منفردة قد تحفز إجراء وحدها."}]}},
"cardio-03": {
 caseStudy: {
  patient: "Mr Fathy, 68, clutching his chest, describes crushing pain radiating to his jaw and arm, sweating and nauseated, while walking to the bathroom.",
  patientAr: "السيد فتحي، ٦٨ سنة، ممسك بصدره يصف ألماً ساحقاً ينتشر لفكه وذراعه متعرقاً وغثياناً أثناء مشيه للحمام.",
  vitals: [{label:"Pulse",labelAr:"النبض",value:"110/min"},{label:"Blood pressure",labelAr:"ضغط الدم",value:"150/90 mmHg"},{label:"Pain",labelAr:"الألم",value:"9/10 crushing"}],
  reasoningEn: "Crushing chest pain with radiation to jaw or arm plus sweating or nausea means possible myocardial infarction until proven otherwise. Stop activity, sit him down, assess ABCs and vital signs, obtain a 12-lead ECG and notify the physician immediately. Heart failure hallmarks — orthopnoea, paroxysmal nocturnal dyspnoea, ankle oedema, raised JVP — are the other pattern to separate.",
  reasoningAr: "ألم صدر ساحق بانتشار لفك أو ذراع زائد تعرق أو غثيان يعني احتشاء عضلة قلب محتملاً حتى يثبت العكس. أوقف نشاطاً وأجلسه وقيّم ABC وعلامات حيوية واحصل على تخطيط ١٢ مسرى وأبلغ طبيباً فوراً. علامات فشل قلب — ضيق اضطجاعي وضيق ليلي انتيابي ووذمة كاحل وضغط وداجي مرتفع — نمط آخر للفصل.",
  steps: [
   {en:"1. Stop activity, sit him down, call for help, assess ABCs and vital signs.",ar:"١. أوقف نشاطاً وأجلسه واطلب مساعدة وقيّم ABC وعلامات حيوية."},
   {en:"2. Obtain a 12-lead ECG immediately and notify the physician.",ar:"٢. احصل على تخطيط ١٢ مسرى فوراً وأبلغ طبيباً."},
   {en:"3. Give prescribed oxygen and medicines only as directed; monitor continuously.",ar:"٣. أعطِ أكسجيناً وأدوية موصوفة فقط كما وُجّه؛ وراقب باستمرار."},
   {en:"4. Document pain character, radiation, timing, associated symptoms and response.",ar:"٤. وثّق طبيعة ألم وانتشاراً وتوقيتاً وأعراضاً مصاحبة واستجابة."}],
  mistakes: [
   {en:"Walking him back to bed to 'rest properly' before assessing.",ar:"مشيه عودة لسرير «ليرتاح جيداً» قبل تقييم."},
   {en:"Attributing crushing radiating pain to indigestion without ECG and escalation.",ar:"عزو ألم ساحق منتشر لعسر هضم دون تخطيط وتصعيد."},
   {en:"Delaying ECG while completing routine paperwork.",ar:"تأخير تخطيط أثناء إكمال أوراق روتينية."}],
  escalate: [
   {en:"Pain persisting, breathlessness, collapse, or irregular pulse.",ar:"ألم مستمر أو ضيق نفس أو انهيار أو نبض غير منتظم."},
   {en:"Sudden weight gain of 2 kg in 2 days in heart failure — fluid retention, report it.",ar:"زيادة وزن مفاجئة ٢ كغ بيومين بفشل قلب — احتباس سائل أبلغ عنه."},
   {en:"Pink frothy sputum, inability to lie flat, or falling saturation.",ar:"بلغم وردي رغوي أو عجز استلقاء مسطح أو تشبع هابط."}],
  selfCheck: [
   {q:"What pain pattern suggests possible MI?",qAr:"أي نمط ألم يوحي باحتشاء محتمل؟",a:"Crushing pain radiating to jaw or arm with sweating or nausea.",aAr:"ألم ساحق ينتشر لفك أو ذراع مع تعرق أو غثيان."},
   {q:"What weight change signals fluid retention in heart failure?",qAr:"أي تغيّر وزن يشير لاحتباس سائل بفشل قلب؟",a:"Sudden gain of 2 kg in 2 days — report it.",aAr:"زيادة مفاجئة ٢ كغ بيومين — أبلغ عنها."}]},
 learningObjectives: ["Recognise chest pain that may be myocardial infarction","Act first: stop activity, sit, ABCs, vital signs, ECG, notify","Recognise heart-failure hallmarks including orthopnoea and raised JVP","Report sudden weight gain as fluid retention"],
 summary: "Crushing radiating chest pain with sweating or nausea is possible MI: stop activity, sit the patient, assess ABCs and vital signs, obtain a 12-lead ECG and notify the physician immediately. Heart failure shows orthopnoea, paroxysmal nocturnal dyspnoea, ankle oedema and raised JVP, and sudden weight gain means fluid retention.",
 references: ["Lewis’s Medical-Surgical Nursing","Brunner & Suddarth’s Textbook of Medical-Surgical Nursing","Jarvis Physical Examination and Health Assessment"],
 extraSection: {
  title: "Separating chest pain from heart failure at the bedside", titleAr: "فصل ألم الصدر عن فشل القلب بجانب السرير",
  bodyEn: "Two cardiac emergencies can look similar at first glance because both make a patient breathless, anxious and sweaty, yet your first questions separate them. Ask about pain: crushing central pain radiating to jaw or arm with nausea points toward myocardial infarction and demands stopping activity, sitting the patient down, ABCs, vital signs, a 12-lead ECG and immediate physician notification. Ask about lying flat and the night: orthopnoea, waking gasping, ankle oedema, raised jugular venous pressure, fatigue and a persistent cough point toward heart failure, where daily weights matter because a sudden gain of two kilograms in two days means fluid retention that must be reported. The patterns can coexist — infarction can precipitate failure — so reassess after every intervention and never let a familiar heart-failure label explain away new crushing pain. Document character, radiation, timing, triggers, associated symptoms, position tolerance, oedema grade, weight trend and response, because that record is what lets the next clinician see which pattern is winning. Speed matters in both, but the sequence differs: ECG and escalation first for pain, positioning, oxygen as prescribed and fluid assessment first for failure, with continuous monitoring either way.",
  bodyAr: "طارئان قلبيان قد يبدوان متشابهين أول نظرة لأن كليهما يجعل مريضاً ضيق النفس قلقاً متعرقاً، لكن أسئلتك الأولى تفصلهما. اسأل عن ألم: ألم مركزي ساحق ينتشر لفك أو ذراع مع غثيان يشير لاحتشاء عضلة قلب ويتطلب إيقاف نشاط وإجلاس مريض وABC وعلامات حيوية وتخطيط ١٢ مسرى وإبلاغ طبيب فوراً. اسأل عن استلقاء مسطح وليل: ضيق اضطجاعي واستيقاظ لاهث ووذمة كاحل وضغط وداجي مرتفع وإرهاق وسعال مستمر يشير لفشل قلب، حيث أوزان يومية تهم لأن زيادة مفاجئة كيلوغرامين بيومين تعني احتباس سائل يجب الإبلاغ عنه. نمطان قد يتعايشان — احتشاء قد يعجّل فشلاً — فأعد تقييماً بعد كل تدخل ولا تدع عنوان فشل قلب مألوفاً يفسّر ألماً ساحقاً جديداً. وثّق طبيعة وانتشاراً وتوقيتاً ومحفزات وأعراضاً مصاحبة وتحمل وضعية ودرجة وذمة واتجاه وزن واستجابة.",
  keyPoints: ["Crushing radiating pain: stop, sit, ABCs, ECG, notify immediately","Orthopnoea, night gasping, oedema and raised JVP point to heart failure","Sudden 2 kg gain in 2 days means fluid retention — report it"],
  keyPointsAr: ["ألم ساحق منتشر: أوقف وأجلس وABC وتخطيط وأبلغ فوراً","ضيق اضطجاعي ولهاث ليلي ووذمة وضغط وداجي مرتفع يشير لفشل قلب","زيادة مفاجئة ٢ كغ بيومين تعني احتباس سائل — أبلغ عنها"]}},
"NV-L04-031": { caseStudy: {
  patient: "Nurse Karim phones about Mrs Hala’s rising respiratory rate but starts with her full history since 2019; the doctor asks 'what do you need?'",
  patientAr: "يتصل ممرض كريم عن معدل تنفس صاعد لسيدة هالة لكن يبدأ بتاريخها الكامل منذ ٢٠١٩؛ ويسأل طبيب «ماذا تحتاج؟»",
  vitals: [{label:"Respiratory rate",labelAr:"معدل تنفس",value:"28/min, was 18"},{label:"Oxygen saturation",labelAr:"تشبع أكسجين",value:"92% on oxygen"},{label:"Mental state",labelAr:"حالة عقلية",value:"Newly confused"}],
  reasoningEn: "SBAR: situation first because the reason for the call matters most, background limited to what interprets the situation, assessment with current values, trend and your interpretation, recommendation a specific request. It ends with what you need and by when.",
  reasoningAr: "SBAR: موقف أولاً لأن سبب اتصال يهم أكثر، وخلفية محدودة بما يفسر موقفاً، وتقييم بقيم حالية واتجاه وتفسيرك، وتوصية طلب محدد. ينتهي بما تحتاج وبحلول متى.",
  steps: [
   {en:"1. Situation: one sentence — who, where, immediate problem.",ar:"١. موقف: جملة واحدة — من وأين ومشكلة فورية."},
   {en:"2. Background: only admission reason and relevant history that interprets now.",ar:"٢. خلفية: سبب دخول وتاريخ ذو صلة يفسر الآن فقط."},
   {en:"3. Assessment: current values, trend from baseline, and your interpretation.",ar:"٣. تقييم: قيم حالية واتجاه عن خط أساس وتفسيرك."},
   {en:"4. Recommendation: specific request with timeframe; confirm and record the plan.",ar:"٤. توصية: طلب محدد بإطار زمن؛ أكد وسجّل خطة."}],
  mistakes: [
   {en:"Long background before stating the problem.",ar:"خلفية طويلة قبل ذكر مشكلة."},
   {en:"Values with no trend or interpretation.",ar:"قيم دون اتجاه أو تفسير."},
   {en:"Ending with 'just letting you know' and no request.",ar:"انتهاء بـ«أعلمك فقط» دون طلب."}],
  escalate: [
   {en:"No response within the timeframe the situation needs — escalate further.",ar:"لا استجابة بإطار زمن تحتاجه حالة — صعّد أكثر."},
   {en:"Patient deteriorates during the call — call emergency help.",ar:"مريضة تتدهور أثناء اتصال — اطلب مساعدة طارئة."},
   {en:"Plan unclear after read-back — clarify before hanging up.",ar:"خطة غير واضحة بعد إعادة قراءة — وضّح قبل إغلاق."}],
  selfCheck: [
   {q:"Why does situation come first?",qAr:"لماذا موقف أولاً؟",a:"The reason for the call matters most to the receiver.",aAr:"سبب اتصال يهم مستقبِلاً أكثر."},
   {q:"What must recommendation contain?",qAr:"ماذا يجب أن تحتوي توصية؟",a:"A specific request: what you need and by when.",aAr:"طلب محدد: ما تحتاج وبحلول متى."}]}},
"NV-L04-032": { caseStudy: {
  patient: "A note reads 'patient fine, obs ok, doctor aware' after a night of rising respiratory rate that nobody can reconstruct later.",
  patientAr: "ملاحظة تقول «مريض جيد وملاحظات حسنة وطبيب يعلم» بعد ليلة معدل تنفس صاعد لا يستطيع أحد إعادة بناءها لاحقاً.",
  vitals: [{label:"Recorded",labelAr:"مسجل",value:"No values or times"},{label:"Actual trend",labelAr:"اتجاه فعلي",value:"Rate rising overnight"}],
  reasoningEn: "A record is communication, legal record and quality data at once; write for a reader who was not present, because care is incomplete until recorded. Objective findings with times, quote the patient when words matter, avoid vague terms and ambiguous abbreviations.",
  reasoningAr: "سجل تواصل وسجل قانوني وبيانات جودة معاً؛ اكتب لقارئ لم يكن حاضراً لأن رعاية غير مكتملة حتى تُسجّل. نتائج موضوعية بأوقات واقتبس مريضاً عندما تهم كلمات وتجنّب مصطلحات غامضة واختصارات ملتبسة.",
  steps: [
   {en:"1. Record objective findings with values, times, trend and patient’s own words where relevant.",ar:"١. سجّل نتائج موضوعية بقيم وأوقات واتجاه وكلمات مريض حيث تهم."},
   {en:"2. Document who was informed, when, their response and the agreed plan.",ar:"٢. وثّق من أُبلغ ومتى واستجابته وخطة متفق عليها."},
   {en:"3. Correct errors transparently per policy, never rewriting history.",ar:"٣. صحح أخطاء بشفافية بالسياسة دون إعادة كتابة تاريخ أبداً."},
   {en:"4. Re-read as an absent reader: could they reconstruct the night?",ar:"٤. أعد قراءة كقارئ غائب: هل يستطيع إعادة بناء ليلة؟"}],
  mistakes: [
   {en:"Vague terms: 'fine', 'ok', 'settled' with no evidence.",ar:"مصطلحات غامضة: «جيد» و«حسن» و«مستقر» دون دليل."},
   {en:"Ambiguous abbreviations another clinician may misread.",ar:"اختصارات ملتبسة قد يسيء طبيب آخر قراءتها."},
   {en:"Opinions recorded as facts without findings.",ar:"آراء مسجلة كحقائق دون نتائج."}],
  escalate: [
   {en:"A record gap hiding deterioration — inform senior and document now.",ar:"فجوة سجل تخفي تدهوراً — أبلغ كبيراً ووثّق الآن."},
   {en:"Conflicting entries about the same event.",ar:"إدخالات متعارضة عن حدث نفسه."},
   {en:"Missing allergy, escalation or consent documentation.",ar:"توثيق حساسية أو تصعيد أو موافقة مفقود."}],
  selfCheck: [
   {q:"What three jobs does a record do?",qAr:"ما وظائف سجل الثلاث؟",a:"Communication, legal record and quality data.",aAr:"تواصل وسجل قانوني وبيانات جودة."},
   {q:"When do you quote the patient?",qAr:"متى تقتبس مريضاً؟",a:"When their exact words matter to meaning or safety.",aAr:"عندما تهم كلماتهم الدقيقة لمعنى أو سلامة."}]}},
"NV-L04-033": { caseStudy: {
  patient: "Mrs Dina says 'the pain is crushing, 8 out of 10'; her pulse is 104 and she is sweating. A student records only the numbers.",
  patientAr: "تقول سيدة دينا «ألم ساحق ٨ من ١٠»؛ ونبضها ١٠٤ وتتعرق. وطالبة تسجّل أرقاماً فقط.",
  vitals: [{label:"Pulse",labelAr:"نبض",value:"104/min"},{label:"Skin",labelAr:"جلد",value:"Sweating"},{label:"Pain report",labelAr:"تقرير ألم",value:"Crushing, 8/10"}],
  reasoningEn: "Subjective data comes from the patient and is authoritative for symptoms; objective data is measurable and verifiable by another person. Both are needed, neither replaces the other; mixing them corrupts record and reasoning, subjective-only diagnoses are unverified, objective-only can miss her actual problem.",
  reasoningAr: "بيانات ذاتية تأتي من مريضة وموثوقة لأعراض؛ وموضوعية قابلة قياس وتحقق بشخص آخر. كلاهما لازم ولا يحل أحدهما محل آخر؛ وخلطهما يفسد سجلاً وتفكيراً، وتشخيصات ذاتية فقط غير موثقة، وموضوعية فقط قد تفوت مشكلتها الفعلية.",
  steps: [
   {en:"1. Record her words and score as subjective data, quoted accurately.",ar:"١. سجّل كلماتها ودرجتها بيانات ذاتية مقتبسة بدقة."},
   {en:"2. Record pulse, sweating, breathing and examination as objective data.",ar:"٢. سجّل نبضاً وتعرقاً وتنفساً وفحصاً بيانات موضوعية."},
   {en:"3. Cluster both kinds before naming a problem or escalating.",ar:"٣. جمّع نوعين قبل تسمية مشكلة أو تصعيد."},
   {en:"4. Reassess both after intervention: report and measurements.",ar:"٤. أعد تقييم كليهما بعد تدخل: تقرير وقياسات."}],
  mistakes: [
   {en:"Recording 'patient anxious' as objective fact.",ar:"تسجيل «مريضة قلقة» كحقيقة موضوعية."},
   {en:"Dismissing reported pain because numbers look acceptable.",ar:"رفض ألم مبلغ لأن أرقاماً تبدو مقبولة."},
   {en:"Building a diagnosis on symptoms alone with no examination.",ar:"بناء تشخيص على أعراض وحدها دون فحص."}],
  escalate: [
   {en:"Subjective crushing pain with objective sweating and tachycardia.",ar:"ألم ساحق ذاتي مع تعرق وتسرع قلب موضوعيين."},
   {en:"Objective deterioration the patient does not feel or report.",ar:"تدهور موضوعي لا تشعر به مريضة أو تبلغه."},
   {en:"Conflict between report and findings you cannot explain.",ar:"تعارض بين تقرير ونتائج لا تستطيع تفسيره."}],
  selfCheck: [
   {q:"Which data type is authoritative for pain?",qAr:"أي نوع بيانات موثوق لألم؟",a:"Subjective self-report from the patient.",aAr:"تقرير ذاتي من مريض."},
   {q:"What corrupts reasoning when data types mix?",qAr:"ما يفسد تفكيراً عند خلط أنواع بيانات؟",a:"Both the record and the reasoning built on it.",aAr:"سجل وتفكير مبني عليه معاً."}]}},
"NV-L04-034": { caseStudy: {
  patient: "Mr Ibrahim has fever, fast pulse, low urine and confusion; a student treats fever alone with a fan and moves on.",
  patientAr: "سيد إبراهيم لديه حمى ونبض سريع وبول منخفض وتشوش؛ وطالب يعالج حمى وحدها بمروحة وينتقل.",
  vitals: [{label:"Temperature",labelAr:"حرارة",value:"38.8 °C"},{label:"Pulse",labelAr:"نبض",value:"118/min"},{label:"Urine",labelAr:"بول",value:"Low"}],
  reasoningEn: "One abnormal value has many causes; cluster findings sharing an underlying process and the cluster narrows the differential. Look across systems for supporting cues, treat conflicting cues as information not noise, and keep supporting evidence so reasoning can be followed.",
  reasoningAr: "قيمة غير طبيعية واحدة لها أسباب كثيرة؛ جمّع نتائج تشارك عملية كامنة وتجمع يضيّق تفريقاً. انظر عبر أجهزة لإشارات داعمة وعامل إشارات متعارضة كمعلومة لا ضوضاء واحتفظ بدليل داعم ليُتبع تفكير.",
  steps: [
   {en:"1. List all cues across systems before acting on any single value.",ar:"١. اذكر كل إشارات عبر أجهزة قبل تصرف بقيمة واحدة."},
   {en:"2. Cluster fever, tachycardia, oliguria and confusion into a hypothesis.",ar:"٢. جمّع حمى وتسرع قلب وقلة بول وتشوشاً بفرضية."},
   {en:"3. Seek supporting and conflicting cues: source, breathing, blood pressure, medicines.",ar:"٣. ابحث إشارات داعمة ومتعارضة: مصدر وتنفس وضغط دم وأدوية."},
   {en:"4. Escalate the cluster, validate with response, and revise if cues change.",ar:"٤. صعّد تجمعاً وتحقق باستجابة وراجع إذا تغيّرت إشارات."}],
  mistakes: [
   {en:"Treating one number while ignoring its cluster.",ar:"علاج رقم واحد مع تجاهل تجمعه."},
   {en:"Discarding conflicting cues as noise.",ar:"رمي إشارات متعارضة كضوضاء."},
   {en:"No recorded evidence trail for the hypothesis.",ar:"لا مسار دليل مسجل لفرضية."}],
  escalate: [
   {en:"Cluster suggests sepsis or shock — urgent escalation.",ar:"تجمع يوحي بإنتان أو صدمة — تصعيد عاجل."},
   {en:"New cues that break the current hypothesis.",ar:"إشارات جديدة تكسر فرضية حالية."},
   {en:"Deterioration while validating the cluster.",ar:"تدهور أثناء تحقق تجمع."}],
  selfCheck: [
   {q:"Why cluster findings?",qAr:"لماذا تجميع نتائج؟",a:"Shared-process clusters narrow the differential beyond one value.",aAr:"تجمعات عملية مشتركة تضيّق تفريقاً يتجاوز قيمة واحدة."},
   {q:"How should conflicting cues be treated?",qAr:"كيف تُعامل إشارات متعارضة؟",a:"As information, not noise.",aAr:"كمعلومة لا ضوضاء."}]}},
"NV-L04-035": { caseStudy: {
  patient: "Goal: walk to the bathroom independently by Friday. Mrs Amal walks halfway with one helper on Friday; the chart says 'goal met'.",
  patientAr: "هدف: مشي لحمام مستقلة بحلول جمعة. تمشي سيدة أمل نصف طريق بمساعد واحد جمعة؛ ويقول ملف «هدف محقق».",
  vitals: [{label:"Mobility",labelAr:"حركة",value:"Halfway, one helper"},{label:"Pain",labelAr:"ألم",value:"4/10"}],
  reasoningEn: "Evaluation compares actual outcome with the goal at the stated time: met, partially met, or unmet, each needing evidence. Partial achievement is commonest, an honest unmet goal informs the next shift, and you judge against the criterion, not against effort.",
  reasoningAr: "تقويم يقارن نتيجة فعلية بهدف عند وقت مذكور: محقق أو جزئياً أو غير محقق وكل يحتاج دليلاً. إنجاز جزئي أشيع وهدف غير محقق صادق يعلم وردية تالية وتحكم مقابل معيار لا جهد.",
  steps: [
   {en:"1. Compare Friday outcome with the exact goal criterion and time.",ar:"١. قارن نتيجة جمعة بمعيار هدف دقيق ووقت."},
   {en:"2. Judge partially met, with distance and help level as evidence.",ar:"٢. احكم جزئياً محققاً بمسافة ومستوى مساعدة دليلاً."},
   {en:"3. Analyse why: pain, strength, fear, staffing, or unrealistic goal.",ar:"٣. حلل لماذا: ألم أو قوة أو خوف أو طاقم أو هدف غير واقعي."},
   {en:"4. Record, carry forward a revised staged goal, and hand over honestly.",ar:"٤. سجّل واحمل هدفاً مدرجاً مراجعاً وسلّم بصدق."}],
  mistakes: [
   {en:"Marking met to please the team or the patient.",ar:"وضع محقق إرضاء لفريق أو مريضة."},
   {en:"Judging effort instead of the criterion.",ar:"حكم جهد بدل معيار."},
   {en:"No analysis, so the same goal fails again.",ar:"لا تحليل فيفشل هدف نفسه مجدداً."}],
  escalate: [
   {en:"Regression or new symptoms preventing progress.",ar:"تراجع أو أعراض جديدة تمنع تقدماً."},
   {en:"Fall or injury during goal attempts.",ar:"سقوط أو إصابة أثناء محاولات هدف."},
   {en:"Repeated unmet goals needing multidisciplinary review.",ar:"أهداف غير محققة متكررة تحتاج مراجعة متعددة تخصصات."}],
  selfCheck: [
   {q:"What three judgments can evaluation make?",qAr:"ما أحكام تقويم الثلاثة؟",a:"Met, partially met, unmet — each with evidence.",aAr:"محقق وجزئياً محقق وغير محقق — كل بدليل."},
   {q:"Against what do you judge, effort or criterion?",qAr:"مقابل ماذا تحكم جهد أم معيار؟",a:"The stated criterion at the stated time.",aAr:"معيار مذكور عند وقت مذكور."}]}},
"NV-L04-036": { caseStudy: {
  patient: "A nurse assumes Mr Adel’s normal-range blood pressure means he is fine, although his usual pressure is far higher and he is newly dizzy.",
  patientAr: "ممرضة تفترض أن ضغط دم سيد عادل ضمن نطاق طبيعي يعني أنه جيد رغم أن ضغطه المعتاد أعلى بكثير وهو دائخ جديداً.",
  vitals: [{label:"Blood pressure now",labelAr:"ضغط دم الآن",value:"118/70 mmHg"},{label:"Usual",labelAr:"معتاد",value:"Much higher per record"},{label:"Symptoms",labelAr:"أعراض",value:"Dizziness"}],
  reasoningEn: "Critical thinking is practised habits, not personality: small everyday checks, not acting on the first explanation, verifying assumptions that carry risk. A normal-range value may be abnormal for this patient, and tradition is not evidence.",
  reasoningAr: "تفكير ناقد عادات ممارسة لا شخصية: فحوص يومية صغيرة وعدم تصرف بتفسير أول وتحقق افتراضات تحمل خطراً. قيمة ضمن نطاق طبيعي قد تكون غير طبيعية لهذا مريض وتقليد ليس دليلاً.",
  steps: [
   {en:"1. Question the assumption: compare with his baseline and symptoms.",ar:"١. شكك افتراضاً: قارن بخط أساسه وأعراضه."},
   {en:"2. Gather evidence: repeat measurement correctly, pulse, medicines, fluids, bleeding.",ar:"٢. اجمع دليلاً: كرر قياساً بطريقة صحيحة ونبضاً وأدوية وسوائل ونزيفاً."},
   {en:"3. Consider alternatives before settling on one explanation.",ar:"٣. اعتبر بدائل قبل استقرار على تفسير واحد."},
   {en:"4. Escalate dizziness with a relative pressure fall and reflect on the near miss.",ar:"٤. صعّد دوخة مع هبوط ضغط نسبي وتأمل شبه فوات."}],
  mistakes: [
   {en:"Acting on the first explanation that fits.",ar:"تصرف بتفسير أول يناسب."},
   {en:"'We always do it this way' as justification.",ar:"«نفعل دائماً هكذا» كتبرير."},
   {en:"Ignoring baseline because a value is in range.",ar:"تجاهل خط أساس لأن قيمة بنطاق."}],
  escalate: [
   {en:"Fainting, chest pain, confusion, or falling pressure trend.",ar:"إغماء أو ألم صدر أو تشوش أو اتجاه ضغط هابط."},
   {en:"Evidence of bleeding or dehydration.",ar:"دليل نزيف أو جفاف."},
   {en:"Assumptions in a protocol that endanger patients — raise through governance.",ar:"افتراضات ببروتوكول تعرض مرضى لخطر — ارفع عبر حوكمة."}],
  selfCheck: [
   {q:"Is critical thinking a personality trait?",qAr:"هل تفكير ناقد سمة شخصية؟",a:"No — a set of practised habits shown in everyday checks.",aAr:"لا — مجموعة عادات ممارسة تظهر بفحوص يومية."},
   {q:"Why verify assumptions that carry risk?",qAr:"لماذا تحقق افتراضات تحمل خطراً؟",a:"A wrong assumption, like in-range equals fine, harms this patient.",aAr:"افتراض خاطئ كضمن نطاق يساوي جيداً يؤذي هذا مريضاً."}]}},
"NV-L04-037": { caseStudy: {
  patient: "Mid-shift, one patient deteriorates while routine medicines, a discharge and a dressing are due; a support worker offers to 'assess' the sick patient.",
  patientAr: "منتصف وردية يتدهور مريض بينما أدوية روتينية وخروج وضمادة مستحقة؛ ويعرض عامل دعم «تقييم» مريض مريض.",
  vitals: [{label:"Deteriorating patient",labelAr:"مريض متدهور",value:"Rate and pulse rising"},{label:"Tasks due",labelAr:"مهام مستحقة",value:"Medicines, discharge, dressing"}],
  reasoningEn: "Sort by threat, then time sensitivity, then preference; a deteriorating patient outranks scheduled tasks, and you write the order down and rewrite it when things change. Delegation needs the task within scope, right person, direction, supervision — accountability stays with the delegating nurse.",
  reasoningAr: "رتّب بتهديد ثم حساسية وقت ثم تفضيل؛ مريض متدهور يفوق مهام مجدولة وتكتب ترتيباً وتعيد كتابته عند تغيّر أشياء. تفويض يحتاج مهمة ضمن نطاق وشخصاً صحيحاً وتوجيهاً وإشرافاً — ومساءلة تبقى مع ممرضة مفوضة.",
  steps: [
   {en:"1. Go to the deteriorating patient, assess, escalate, and rewrite the priority list.",ar:"١. اذهب لمريض متدهور وقيّم وصعّد وأعد كتابة قائمة أولوية."},
   {en:"2. Delegate only in-scope tasks with clear direction and reporting-back instructions.",ar:"٢. فوّض مهام ضمن نطاق فقط بتوجيه واضح وتعليمات إبلاغ راجع."},
   {en:"3. Never delegate assessment, clinical judgment, or evaluation of an unstable patient.",ar:"٣. لا تفوّض تقييماً أو حكماً سريرياً أو تقويم مريض غير مستقر أبداً."},
   {en:"4. Supervise, check completed work, and reprioritise as the shift changes.",ar:"٤. أشرف وتحقق عملاً مكتملاً وأعد ترتيب أولوية مع تغيّر وردية."}],
  mistakes: [
   {en:"Delegating assessment of an unstable patient.",ar:"تفويض تقييم مريض غير مستقر."},
   {en:"Delegating with no supervision or report-back.",ar:"تفويض دون إشراف أو إبلاغ راجع."},
   {en:"Finishing routine tasks before seeing the deteriorating patient.",ar:"إنهاء مهام روتينية قبل رؤية مريض متدهور."}],
  escalate: [
   {en:"Deterioration beyond your capacity — emergency help and senior nurse.",ar:"تدهور يتجاوز قدرتك — مساعدة طارئة وممرضة كبيرة."},
   {en:"Unsafe staffing for the acuity present.",ar:"طاقم غير آمن لحدة موجودة."},
   {en:"A delegated task done wrongly or not at all.",ar:"مهمة مفوضة منجزة خطأ أو غير منجزة أصلاً."}],
  selfCheck: [
   {q:"How do you sort competing tasks?",qAr:"كيف ترتّب مهام متنافسة؟",a:"By threat, then time sensitivity, then preference.",aAr:"بتهديد ثم حساسية وقت ثم تفضيل."},
   {q:"Who stays accountable after delegation?",qAr:"من يبقى مسؤولاً بعد تفويض؟",a:"The delegating nurse.",aAr:"ممرضة مفوضة."}]}},
"NV-L04-038": { caseStudy: {
  patient: "Mrs Nadia, 74, with a urinary infection, is breathing fast, newly confused, mottled, and passing little urine; temperature is low, not high.",
  patientAr: "سيدة نادية، ٧٤ سنة، بعدوى بولية تتنفس بسرعة ومتشوشة جديداً ومرقشة وتمرر بولاً قليلاً؛ وحرارة منخفضة لا عالية.",
  vitals: [{label:"Respiratory rate",labelAr:"معدل تنفس",value:"28/min"},{label:"Temperature",labelAr:"حرارة",value:"35.8 °C"},{label:"Urine",labelAr:"بول",value:"Very low"}],
  reasoningEn: "Sepsis is organ dysfunction from a dysregulated infection response, and delay in antibiotics increases mortality in septic shock; the nurse usually recognises the pattern first. Respiratory rate, mental state and blood pressure are key screening signs, fever may be absent, and oliguria and mottled skin show organ dysfunction.",
  reasoningAr: "إنتان خلل عضو من استجابة عدوى مختلة تنظيم وتأخير مضادات يزيد وفيات بصدمة إنتانية؛ وممرضة تتعرف نمطاً أولاً عادة. معدل تنفس وحالة عقلية وضغط دم علامات فحص أساسية وحمى قد تغيب وقلة بول وجلد مرقش يظهران خلل عضو.",
  steps: [
   {en:"1. Escalate immediately as possible sepsis; assess ABCDE and vital-sign trend.",ar:"١. صعّد فوراً كإنتان محتمل؛ وقيّم ABCDE واتجاه علامات حيوية."},
   {en:"2. Take prescribed cultures and blood tests before antibiotics, without delaying them.",ar:"٢. خذ مزارع وتحاليل دم موصوفة قبل مضادات دون تأخيرها."},
   {en:"3. Give prescribed antibiotics, fluids and oxygen promptly; monitor urine output hourly.",ar:"٣. أعطِ مضادات وسوائل وأكسجيناً موصوفة بسرعة؛ وراقب كمية بول ساعياً."},
   {en:"4. Reassess after the first hour and keep escalating if signs persist.",ar:"٤. أعد تقييماً بعد ساعة أولى وتابع تصعيداً إذا استمرت علامات."}],
  mistakes: [
   {en:"Waiting for fever before considering sepsis.",ar:"انتظار حمى قبل اعتبار إنتان."},
   {en:"Delaying prescribed antibiotics for non-urgent tasks.",ar:"تأخير مضادات موصوفة لمهام غير عاجلة."},
   {en:"Treating confusion as a urine-infection quirk in an older adult.",ar:"معاملة تشوش كغرابة عدوى بول عند مسنة."}],
  escalate: [
   {en:"Falling blood pressure, rising oxygen need, or deepening confusion.",ar:"هبوط ضغط دم أو حاجة أكسجين صاعدة أو تشوش متعمق."},
   {en:"No urine, mottling spreading, or severe breathlessness.",ar:"لا بول أو ترقش منتشر أو ضيق نفس شديد."},
   {en:"No improvement after first-hour actions.",ar:"لا تحسن بعد إجراءات ساعة أولى."}],
  selfCheck: [
   {q:"What is sepsis?",qAr:"ما إنتان؟",a:"Organ dysfunction from a dysregulated response to infection.",aAr:"خلل عضو من استجابة مختلة تنظيم لعدوى."},
   {q:"Which three signs screen best at the bedside?",qAr:"أي ثلاث علامات تفحص أفضل بجانب سرير؟",a:"Respiratory rate, mental state and blood pressure.",aAr:"معدل تنفس وحالة عقلية وضغط دم."}]}},
"NV-L04-039": { caseStudy: {
  patient: "Mr George, 82, on a sedative and diuretic, with poor vision and urgency, tries to reach the toilet alone at night past a cluttered floor.",
  patientAr: "سيد جورج، ٨٢ سنة، على مهدئ ومدر بول برؤية ضعيفة وإلحاح يحاول وصول مرحاض وحده ليلاً عبر أرض مزدحمة.",
  vitals: [{label:"Gait",labelAr:"مشية",value:"Unsteady"},{label:"Vision",labelAr:"رؤية",value:"Poor without glasses"},{label:"Medicines",labelAr:"أدوية",value:"Sedative, diuretic"}],
  reasoningEn: "Assess on admission and after any change, scoring falls history, confusion, medicines, vision, continence and gait, and look for environmental hazards the tool cannot see. Sedatives, diuretics and postural hypotension commonly contribute, most falls have several causes, so prevention must be multifactorial.",
  reasoningAr: "قيّم عند دخول وبعد أي تغيّر مدرجاً تاريخ سقوط وتشوشاً وأدوية ورؤية وتحكماً ومشية وانظر مخاطر بيئية لا تراها أداة. مهدئات ومدرات وهبوط ضغط وضعي تساهم عادة ومعظم سقوط له أسباب عدة فمنع يجب أن يكون متعدد عوامل.",
  steps: [
   {en:"1. Complete falls assessment and inspect environment: lighting, clutter, footwear, call bell.",ar:"١. أكمل تقييم سقوط وافحص بيئة: إضاءة وازدحام وأحذية وجرس نداء."},
   {en:"2. Match prevention to risks: supervised toileting, glasses on, night lighting, clear path.",ar:"٢. طابق منعاً مع مخاطر: مرحاض مراقب ونظارات وإضاءة ليل ومسار صافٍ."},
   {en:"3. Review sedative and diuretic timing and postural blood pressure with the team.",ar:"٣. راجع توقيت مهدئ ومدر وضغط دم وضعياً مع فريق."},
   {en:"4. Reassess after any change and document the multifactorial plan.",ar:"٤. أعد تقييماً بعد أي تغيّر ووثّق خطة متعددة عوامل."}],
  mistakes: [
   {en:"A risk score with no environmental check or actions.",ar:"درجة خطر دون فحص بيئي أو إجراءات."},
   {en:"Bed rails as the whole prevention plan.",ar:"حواجز سرير كخطة منع كاملة."},
   {en:"Assessing once on admission and never after changes.",ar:"تقييم مرة عند دخول وعدم بعد تغيّرات أبداً."}],
  escalate: [
   {en:"A fall with head injury, pain, deformity, or anticoagulant use.",ar:"سقوط بإصابة رأس أو ألم أو تشوه أو استخدام مضاد تجلط."},
   {en:"Repeated near-falls despite the plan.",ar:"شبه سقوط متكرر رغم خطة."},
   {en:"New confusion, dizziness, or postural drop.",ar:"تشوش جديد أو دوخة أو هبوط وضعي."}],
  selfCheck: [
   {q:"When is falls risk assessed?",qAr:"متى يُقيّم خطر سقوط؟",a:"On admission and after any change.",aAr:"عند دخول وبعد أي تغيّر."},
   {q:"Why must prevention be multifactorial?",qAr:"لماذا يجب منع متعدد عوامل؟",a:"Most falls have several causes at once.",aAr:"معظم سقوط له أسباب عدة معاً."}]}},
"NV-L04-040": { caseStudy: {
  patient: "At bedside handover Mrs Amal corrects the team: the allergy mentioned is not hers, and her pain plan was changed an hour ago.",
  patientAr: "عند تسليم بجانب سرير تصحح سيدة أمل فريقاً: حساسية مذكورة ليست لها وخطة ألمها تغيّرت قبل ساعة.",
  vitals: [{label:"Pain",labelAr:"ألم",value:"5/10"},{label:"Handover",labelAr:"تسليم",value:"Bedside, patient present"}],
  reasoningEn: "The patient hears the plan and can correct errors, and meeting the patient beats reading about them; privacy risk makes structure essential. Introduce, explain, use SBAR, invite corrections, and end with safety checks needing a second pair of eyes.",
  reasoningAr: "مريضة تسمع خطة وتستطيع تصحيح أخطاء ومقابلة مريضة تفوق قراءة عنها؛ وخطر خصوصية يجعل بنية أساسية. عرّف واشرح واستخدم SBAR وادعُ تصحيحات واختم بفحوص سلامة تحتاج زوج عيون ثانياً.",
  steps: [
   {en:"1. Introduce the incoming nurse, explain handover, gain consent for bedside discussion.",ar:"١. عرّف ممرضة واردة واشرح تسليماً واحصل موافقة نقاش بجانب سرير."},
   {en:"2. Hand over with SBAR, inviting her to correct anything disputed.",ar:"٢. سلّم بـSBAR داعياً إياها تصحيح أي متنازع."},
   {en:"3. Protect privacy: curtains, low voices, sensitive items away from the bay.",ar:"٣. احمِ خصوصية: ستائر وأصوات منخفضة وعناصر حساسة بعيداً عن عنبر."},
   {en:"4. End with joint safety checks: lines, medicines, call bell, falls plan.",ar:"٤. اختم بفحوص سلامة مشتركة: خطوط وأدوية وجرس نداء وخطة سقوط."}],
  mistakes: [
   {en:"Talking over the patient as if she were absent.",ar:"حديث فوق مريضة كأنها غائبة."},
   {en:"Discussing sensitive details loudly at an open bedside.",ar:"نقاش تفاصيل حساسة بصوت عالٍ بجانب سرير مفتوح."},
   {en:"Dismissing her correction without checking the record.",ar:"رفض تصحيحها دون فحص سجل."}],
  escalate: [
   {en:"A correction revealing a dangerous allergy or medicine error.",ar:"تصحيح يكشف حساسية خطيرة أو خطأ دواء."},
   {en:"Patient too unwell or distressed to take part — adapt and document.",ar:"مريضة مريضة أو مضطربة جداً لمشاركة — كيّف ووثّق."},
   {en:"Disagreement about the plan needing senior resolution.",ar:"خلاف عن خطة يحتاج حلاً كبيراً."}],
  selfCheck: [
   {q:"What does bedside handover change?",qAr:"ماذا يغيّر تسليم بجانب سرير؟",a:"The patient hears the plan and can correct errors.",aAr:"مريضة تسمع خطة وتستطيع تصحيح أخطاء."},
   {q:"How does bedside handover end?",qAr:"كيف ينتهي تسليم بجانب سرير؟",a:"Safety checks that need a second pair of eyes.",aAr:"فحوص سلامة تحتاج زوج عيون ثانياً."}]}},
"NV-L04-041": { caseStudy: {
  patient: "A patient has breathlessness, ankle oedema, weight gain and night gasping — but also a fever and productive cough that do not fit neatly.",
  patientAr: "مريض لديه ضيق نفس ووذمة كاحل وزيادة وزن ولهاث ليلي — لكن أيضاً حمى وسعال منتج لا يناسبان بترتيب.",
  vitals: [{label:"Respiratory rate",labelAr:"معدل تنفس",value:"24/min"},{label:"Temperature",labelAr:"حرارة",value:"38.2 °C"},{label:"Weight",labelAr:"وزن",value:"Up this week"}],
  reasoningEn: "Group findings sharing a cause; a pattern tells you what to check next, and synthesis drives priority, not paperwork. Forward reasoning builds a hypothesis from findings, backward reasoning checks findings that should be there, and you must be willing to drop a hypothesis when a discriminating detail appears.",
  reasoningAr: "جمّع نتائج تشارك سبباً؛ نمط يخبرك ما تفحص تالياً وتوليف يقود أولوية لا أوراقاً. تفكير أمامي يبني فرضية من نتائج وخلفي يفحص نتائج يجب وجودها ويجب استعداد إسقاط فرضية عند ظهور تفصيل مميز.",
  steps: [
   {en:"1. Cluster cardiac-pattern findings and infection-pattern findings separately.",ar:"١. جمّع نتائج نمط قلب ونتائج نمط عدوى منفصلاً."},
   {en:"2. Reason backward: what should each hypothesis show, and what is missing?",ar:"٢. فكّر خلفياً: ماذا يجب كل فرضية إظهاره وما ينقص؟"},
   {en:"3. Find the discriminating detail: sputum, chest sounds, JVP, weight trend, fever pattern.",ar:"٣. جد تفصيلاً مميزاً: بلغم وأصوات صدر وضغط وداجي واتجاه وزن ونمط حمى."},
   {en:"4. Present synthesis with priorities and escalate breathlessness meanwhile.",ar:"٤. قدّم توليفاً بأولويات وصعّد ضيق نفس أثناء ذلك."}],
  mistakes: [
   {en:"Forcing every finding into one tidy diagnosis.",ar:"فرض كل نتيجة بتشخيص مرتب واحد."},
   {en:"Never checking for findings that should be present.",ar:"عدم فحص نتائج يجب وجودها أبداً."},
   {en:"Synthesis as paperwork with no priority change.",ar:"توليف كأوراق دون تغيّر أولوية."}],
  escalate: [
   {en:"Breathlessness worsening, falling saturation, or exhaustion.",ar:"ضيق نفس متفاقم أو تشبع هابط أو إنهاك."},
   {en:"Discriminating detail suggesting a life-threatening cause.",ar:"تفصيل مميز يوحي بسبب مهدد حياة."},
   {en:"Two patterns both progressing despite treatment.",ar:"نمطان يتقدمان معاً رغم علاج."}],
  selfCheck: [
   {q:"Forward versus backward reasoning?",qAr:"تفكير أمامي مقابل خلفي؟",a:"Forward builds hypothesis from findings; backward checks findings that should be there.",aAr:"أمامي يبني فرضية من نتائج؛ وخلفي يفحص نتائج يجب وجودها."},
   {q:"What does synthesis drive?",qAr:"ماذا يقود توليف؟",a:"Priority, not paperwork.",aAr:"أولوية لا أوراقاً."}]}},
"NV-L04-042": { caseStudy: {
  patient: "Before an exam, a student keeps reversing abdominal order and ABC priorities, and only revises topics she already likes.",
  patientAr: "قبل امتحان طالبة تعكس ترتيب بطن وأولويات ABC وتراجع مواضيع تحبها فقط.",
  vitals: [{label:"Revision",labelAr:"مراجعة",value:"Comfort topics only"},{label:"Sequences",labelAr:"تسلسلات",value:"Reversed under pressure"}],
  reasoningEn: "Close notes and write sequences from memory, space systems over days, and test comfortable topics hardest. Airway, breathing, circulation come first; abdomen is inspect, auscultate, percuss, palpate — write out sequences you tend to reverse until they hold under pressure.",
  reasoningAr: "أغلق ملاحظات واكتب تسلسلات من ذاكرة وباعد أجهزة عبر أيام واختبر مواضيع مريحة بأشد صورة. مجرى هواء وتنفس ودورة أولاً؛ وبطن عاين واستمع واقرع واجس — اكتب تسلسلات تميل عكسها حتى تثبت تحت ضغط.",
  steps: [
   {en:"1. Write ABCDE, abdominal order, five moments and GCS from memory; check and correct.",ar:"١. اكتب ABCDE وترتيب بطن ولحظات خمس وGCS من ذاكرة؛ تحقق وصحح."},
   {en:"2. Space systems over days with timed case questions, weakest first.",ar:"٢. باعد أجهزة عبر أيام بأسئلة حالة موقوتة وأضعف أولاً."},
   {en:"3. Answer assessment questions by safety priority before detail.",ar:"٣. أجب أسئلة تقييم بأولوية سلامة قبل تفصيل."},
   {en:"4. Finish with a safety synthesis: deterioration signs and escalation triggers.",ar:"٤. اختم بتوليف سلامة: علامات تدهور ومحفزات تصعيد."}],
  mistakes: [
   {en:"Re-reading notes passively without recall practice.",ar:"إعادة قراءة ملاحظات سلبياً دون ممارسة استدعاء."},
   {en:"Revising only comfortable topics.",ar:"مراجعة مواضيع مريحة فقط."},
   {en:"Choosing a detailed answer over a safe priority answer.",ar:"اختيار إجابة مفصلة على إجابة أولوية آمنة."}],
  escalate: [
   {en:"In practice, any sequence confusion delaying emergency action — call for help.",ar:"بممارسة أي خلط تسلسل يؤخر إجراء طارئاً — اطلب مساعدة."},
   {en:"Repeated reversal of a safety-critical order despite practice.",ar:"عكس متكرر ترتيب حرج سلامة رغم ممارسة."},
   {en:"Exam anxiety preventing safe performance — seek support early.",ar:"قلق امتحان يمنع أداء آمناً — اطلب دعماً مبكراً."}],
  selfCheck: [
   {q:"What comes first in any assessment question?",qAr:"ما يأتي أولاً بأي سؤال تقييم؟",a:"Airway, breathing, circulation.",aAr:"مجرى هواء وتنفس ودورة."},
   {q:"State the abdominal sequence.",qAr:"اذكر تسلسل بطن.",a:"Inspect, auscultate, percuss, palpate.",aAr:"عاين واستمع واقرع واجس."}]}},
};
